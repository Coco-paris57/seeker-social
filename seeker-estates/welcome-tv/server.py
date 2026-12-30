"""Seeker Estates welcome screen for the TV in each flat.

    python3 server.py            # real screens, guest names from Smoobu
    python3 server.py --demo     # adds /tv/demo with sample content, no Smoobu needed
    python3 server.py --urls     # print each property's screen address

Each property has its own unguessable address, /tv/<key>, derived from the
WELCOME_TV_SECRET environment variable (any long random text; changing it retires
every address).
Needs SMOOBU_API_KEY and SMOOBU_API_SECRET for guest names; without them the
screen still runs and shows a general welcome.
"""
import base64
import hashlib
import hmac
import html
import json
import os
import re
import sys
import threading
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import segno

from chargeautomation import WifiSource
from guests import LONDON, GuestSource
from pairing import Pairing, team_pin

HERE = Path(__file__).resolve().parent
LOGO = HERE / "logo-reversed.svg"
LOGO_DARK = HERE / "logo.svg"
WEATHER_SECONDS = 1800

DEMO = {
    "ref": "DEMO", "key": "demo", "name": "Canary Wharf", "smoobu": None,
    "lat": 51.5, "lon": -0.02, "station": "Canary Wharf (Jubilee / Elizabeth)",
    "wifi": {"ssid": "Seeker-Guest", "password": "sample-password"},
    "checkout_time": "11:00",
    "essentials": ["Sample text: heating is on the wall panel in the hallway.",
                   "Sample text: bins are in the store by the lift, ground floor.",
                   "Sample text: please keep noise down after 22:00."],
    "nearby": ["Sample place · 4 min walk", "Sample cafe · 6 min walk", "Sample market · 10 min walk"],
    "contact": "Sample: WhatsApp 07000 000000", "guide_url": "",
}
DEMO_STAY = {"first_name": "Alex", "language": "en", "arrival": "", "departure": "",
             "checkout_time": "11:00", "guide_url": "https://seekerestates.myweb.smoobu.com"}


def load_config(demo=False):
    cfg = json.loads((HERE / "properties.json").read_text())
    secret = os.environ.get("WELCOME_TV_SECRET", "")
    props = {}
    if secret:                       # no secret, no real screens: addresses must not be guessable
        for p in cfg["properties"]:
            p["key"] = screen_key(secret, p["ref"])
            props[p["key"]] = p
    if demo:
        props["demo"] = DEMO
    return cfg, props


def screen_key(secret, ref):
    """The secret part of a flat's address, derived so that nothing secret lives in the repository."""
    digest = hmac.new(secret.encode(), ref.encode(), hashlib.sha256).digest()
    return base64.b32encode(digest)[:10].decode().lower()      # lower-case letters and digits: typeable on a TV remote


def qr_svg(text):
    """Inline SVG QR code, brand green on ivory, sized by CSS."""
    svg = segno.make(text, error="m").svg_inline(scale=1, border=2, dark="#0F3D2E", light="#F6F1E7", omitsize=True)
    return svg


def wifi_payload(ssid, password):
    def esc(s):
        return re.sub(r'([\\;,:"])', r"\\\1", s)
    if password:
        return f"WIFI:T:WPA;S:{esc(ssid)};P:{esc(password)};;"
    return f"WIFI:T:nopass;S:{esc(ssid)};;"


class Weather:
    """Current temperature and today's range from Open-Meteo (free, no key)."""

    def __init__(self):
        self._cache = {}
        self._lock = threading.Lock()

    def get(self, lat, lon):
        if lat is None or lon is None:
            return None
        k = (lat, lon)
        with self._lock:
            hit = self._cache.get(k)
            if hit and time.time() - hit[0] < WEATHER_SECONDS:
                return hit[1]
            value = hit[1] if hit else None
            try:
                q = urllib.parse.urlencode({
                    "latitude": lat, "longitude": lon, "timezone": "Europe/London", "forecast_days": 1,
                    "current": "temperature_2m,weather_code",
                    "daily": "temperature_2m_max,temperature_2m_min"})
                with urllib.request.urlopen(f"https://api.open-meteo.com/v1/forecast?{q}", timeout=10) as r:
                    d = json.loads(r.read())
                value = {"temp": round(d["current"]["temperature_2m"]),
                         "code": int(d["current"]["weather_code"]),
                         "high": round(d["daily"]["temperature_2m_max"][0]),
                         "low": round(d["daily"]["temperature_2m_min"][0])}
            except Exception:
                pass                              # no weather is fine; the tile hides
            self._cache[k] = (time.time(), value)
            return value


class App:
    def __init__(self, demo=False, guests=None, weather=None, wifi=None):
        self.cfg, self.props = load_config(demo)
        self.guests = guests or GuestSource()
        self.weather = weather or Weather()
        self.wifi = wifi or WifiSource()
        self.template = (HERE / "screen.html").read_text()
        self.started = str(int(time.time()))
        secret = os.environ.get("WELCOME_TV_SECRET", "")
        self.pairing = Pairing(os.environ.get("WELCOME_TV_PIN") or (team_pin(secret) if secret else ""))
        self.by_ref = {p["ref"]: p for p in self.props.values() if p["key"] != "demo"}

    def stay(self, prop):
        if prop["key"] == "demo":
            leaves = datetime.now(LONDON).date() + timedelta(days=3)
            return dict(DEMO_STAY, departure=str(leaves))
        return self.guests.stay(prop.get("smoobu"), prop.get("checkout_time") or "11:00")

    def state(self, prop):
        stay = self.stay(prop)
        guest = None
        if stay:
            guest = {k: stay[k] for k in ("first_name", "language", "departure", "checkout_time")}
            guest["guide_qr"] = qr_svg(stay["guide_url"]) if stay.get("guide_url") else ""
        return {"guest": guest, "weather": self.weather.get(prop.get("lat"), prop.get("lon")),
                "now": datetime.now(LONDON).strftime("%Y-%m-%dT%H:%M:%S"),
                "build": self.started + "-" + self.static_rev(prop)}

    def wifi_for(self, prop):
        """Wi-Fi from properties.json when filled in there, otherwise from ChargeAutomation."""
        own = prop.get("wifi") or {}
        if own.get("ssid"):
            return {"ssid": own["ssid"], "password": own.get("password", ""), "text": ""}
        if prop["key"] == "demo":
            return None
        ids = prop.get("smoobu") or []
        return self.wifi.wifi(ids if isinstance(ids, list) else [ids])

    def static_rev(self, prop):
        """Changes when the flat's Wi-Fi changes, so open screens reload themselves."""
        return hashlib.sha256(json.dumps(self.wifi_for(prop), sort_keys=True).encode()).hexdigest()[:8]

    def page(self, prop):
        wifi = self.wifi_for(prop) or {"ssid": "", "password": "", "text": ""}
        booking = self.cfg.get("booking_url", "")
        chat = prop.get("concierge_url") or self.cfg.get("concierge_url", "")
        static = {
            "name": prop.get("name", ""), "station": prop.get("station", ""),
            "wifi": {"ssid": wifi["ssid"], "password": wifi["password"], "text": wifi["text"],
                     "qr": qr_svg(wifi_payload(wifi["ssid"], wifi["password"])) if wifi["ssid"] else ""},
            "checkout_time": prop.get("checkout_time", ""),
            "essentials": prop.get("essentials") or [],
            "nearby": prop.get("nearby") or [],
            "contact": prop.get("contact") or self.cfg.get("contact", ""),
            "guide_qr": qr_svg(prop["guide_url"]) if prop.get("guide_url") else "",
            "booking_qr": qr_svg(booking) if booking else "",
            "chat_qr": qr_svg(chat) if chat else "",
            "booking_note": self.cfg.get("booking_note", ""),
            "tagline": self.cfg.get("tagline", ""),
        }
        data = json.dumps({"static": static, "state": self.state(prop)}).replace("</", "<\\/")
        return (self.template.replace("__TITLE__", html.escape(prop.get("name", "Welcome")))
                .replace("__DATA__", data))


def make_handler(app):
    class Handler(BaseHTTPRequestHandler):
        def _send(self, code, body, ctype, cache="no-store"):
            body = body if isinstance(body, bytes) else body.encode()
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", cache)
            self.send_header("X-Robots-Tag", "noindex, nofollow")
            self.send_header("Referrer-Policy", "no-referrer")
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)

        def do_GET(self):
            path = urllib.parse.urlsplit(self.path).path.rstrip("/")
            if path == "/healthz":           # also says whether Smoobu answers; no guest data
                n = len(app.guests.bookings())
                smoobu = f"error - {app.guests.error[:160]}" if app.guests.error else f"ok ({n} bookings in window)"
                w = app.wifi
                ca = "not set up" if not w.configured else (f"error - {w.error}" if w.error else "ok")
                lines = [f"ok\nsmoobu: {smoobu}\nchargeautomation: {ca}"]
                for p in app.props.values():      # what each screen has, never the details themselves
                    if p["key"] == "demo":
                        continue
                    wf, st = app.wifi_for(p), app.stay(p)
                    wifi = "none found" if not wf else ("network + password" if wf["ssid"] else "shown as written")
                    guest = "no guest now" if not st else ("guest, check-in page linked" if st["guide_url"] else "guest, no check-in page link")
                    lines.append(f'{p["ref"]}: wifi {wifi}; {guest}')
                return self._send(200, "\n".join(lines) + "\n", "text/plain")
            if path == "":                   # the short address: a TV opens this and is paired by phone
                return self._send(200, (HERE / "pair_tv.html").read_bytes(), "text/html; charset=utf-8")
            if path == "/pair":
                return self._send(200, (HERE / "pair_phone.html").read_bytes(), "text/html; charset=utf-8")
            if path == "/pair/status":
                code = urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query).get("c", [""])[0]
                st = app.pairing.status(code)
                return self._json({"status": st} if st in ("waiting", "expired") else {"status": "paired", "key": st})
            if path == "/static/logo-dark.svg":
                return self._send(200, LOGO_DARK.read_bytes(), "image/svg+xml", "public, max-age=86400")
            if path == "/static/logo.svg":
                return self._send(200, LOGO.read_bytes(), "image/svg+xml", "public, max-age=86400")
            m = re.fullmatch(r"/tv/([A-Za-z0-9_-]+)(/state\.json)?", path)
            prop = app.props.get(m.group(1)) if m else None
            if not prop:
                return self._send(404, "Not found", "text/plain")
            if m.group(2):
                return self._send(200, json.dumps(app.state(prop)), "application/json")
            return self._send(200, app.page(prop), "text/html; charset=utf-8")

        do_HEAD = do_GET

        def _json(self, data, code=200):
            return self._send(code, json.dumps(data), "application/json")

        def do_POST(self):
            path = urllib.parse.urlsplit(self.path).path.rstrip("/")
            try:
                length = int(self.headers.get("Content-Length") or 0)
                body = json.loads(self.rfile.read(length)) if 0 < length <= 2000 else {}
                body = body if isinstance(body, dict) else {}
            except ValueError:
                body = {}
            if path == "/pair/new":
                code = app.pairing.new_code()
                if not code or not app.pairing.pin:
                    return self._json({"error": "Not available"}, 503)
                host = self.headers.get("Host") or "localhost"
                scheme = "http" if host.split(":")[0] in ("localhost", "127.0.0.1") else "https"
                return self._json({"code": code, "where": f"{host}/pair",
                                   "qr": qr_svg(f"{scheme}://{host}/pair?c={code}")})
            if path in ("/pair/flats", "/pair/assign"):
                ok = app.pairing.pin_ok(body.get("pin"))
                if ok == "locked":
                    return self._json({"error": "Too many wrong PINs. Try again in 15 minutes."}, 429)
                if not ok:
                    return self._json({"error": "Wrong PIN."}, 403)
                if path == "/pair/flats":
                    return self._json({"flats": [{"ref": r, "flat": p.get("flat") or p.get("name", "")}
                                                 for r, p in app.by_ref.items()]})
                prop = app.by_ref.get(str(body.get("ref") or ""))
                if not prop or not app.pairing.assign(body.get("code"), prop["key"]):
                    return self._json({"error": "That code has expired or is not right. Check the TV and try again."}, 404)
                return self._json({"ok": True})
            return self._send(404, "Not found", "text/plain")

        def log_message(self, fmt, *args):       # keep screen keys out of the logs
            pass
    return Handler


def main():
    demo = "--demo" in sys.argv
    app = App(demo=demo)
    if not os.environ.get("WELCOME_TV_SECRET"):
        print("WELCOME_TV_SECRET is not set: only the demo screen is available.", flush=True)
    if "--urls" in sys.argv:
        base = os.environ.get("WELCOME_TV_BASE_URL", "https://<your-host>").rstrip("/")
        for p in app.props.values():
            print(f'{p["ref"]:5} {p.get("flat") or p.get("name", ""):52.52} {base}/tv/{p["key"]}')
        return
    port = int(os.environ.get("PORT", "8787"))
    if app.props:                    # shown once in the host's private log, so the addresses can be copied
        print(f"Team PIN for setting up a TV from a phone: {app.pairing.pin}", flush=True)
        print("Screen addresses (add them after the site address):", flush=True)
        for p in app.props.values():
            print(f'  {p["ref"]:5} {p.get("flat") or p.get("name", ""):52.52} /tv/{p["key"]}', flush=True)
    print(f"Welcome TV on port {port}" + (" — demo screen at /tv/demo" if demo else ""), flush=True)
    ThreadingHTTPServer(("0.0.0.0", port), make_handler(app)).serve_forever()


if __name__ == "__main__":
    main()
