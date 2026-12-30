"""Wi-Fi details per flat, from ChargeAutomation (read-only).

The team keeps each flat's Wi-Fi in ChargeAutomation, so the screen reads it from there
instead of keeping passwords in this repository. Only the Wi-Fi field is used: access
codes and the free-text fields are never read into the screen.

Needs CHARGEAUTOMATION_CLIENT_ID and CHARGEAUTOMATION_CLIENT_SECRET (ChargeAutomation >
Settings > API > New OAuth Credential). Without them the Wi-Fi card just stays hidden
unless properties.json has the details.
"""
import html
import json
import os
import re
import threading
import time
import urllib.error
import urllib.request

HOST = "https://api.chargeautomation.com"
REFRESH_SECONDS = 6 * 3600
RETRY_SECONDS = 600
USER_AGENT = "SeekerWelcomeTV/1.0"     # the service refuses Python's default client name (403)

_LABEL = r"[ \t]*(?:name|details?)?[ \t]*(?:is\b|[:=–-])[ \t]*"
_SSID = re.compile(r"(?i)\b(?:wi-?fi(?:[ \t]+network)?|network|ssid|name)" + _LABEL + r"(.+?)(?=[ \t]*(?:[,;/|\n]|\band\b|\bpass(?:word|code)?\b|\bpwd\b|\bkey\b|$))")
_PASS = re.compile(r"(?i)\b(?:pass(?:word|code)?|pwd|key)" + _LABEL + r"(\S+)")


def html_to_text(value):
    s = re.sub(r"(?i)<br\s*/?>|</p>|</div>|</li>", "\n", str(value or ""))
    s = html.unescape(re.sub(r"<[^>]+>", "", s)).replace("\xa0", " ")
    return "\n".join(line.strip() for line in s.splitlines() if line.strip())


def parse_wifi(value):
    """{'ssid', 'password', 'text'}: network and password when the text names them, else the text as written."""
    text = html_to_text(value)
    if not text:
        return None
    ssid, pwd = _SSID.search(text), _PASS.search(text)
    if ssid and pwd and ssid.group(1).strip():
        return {"ssid": ssid.group(1).strip(), "password": pwd.group(1).strip(), "text": ""}
    return {"ssid": "", "password": "", "text": "\n".join(text.splitlines()[:4])[:240]}


class WifiSource:
    def __init__(self, client_id=None, client_secret=None, opener=urllib.request.urlopen):
        self.client_id = client_id or os.environ.get("CHARGEAUTOMATION_CLIENT_ID", "")
        self.client_secret = client_secret or os.environ.get("CHARGEAUTOMATION_CLIENT_SECRET", "")
        self.configured = bool(self.client_id and self.client_secret)
        self._open = opener
        self._token, self._token_expires = None, 0.0
        self._cache = {}
        self._lock = threading.Lock()
        self.error = None

    def _json(self, req):
        with self._open(req, timeout=30) as r:
            return json.loads(r.read() or b"{}")

    def _access_token(self):
        if self._token and time.time() < self._token_expires:
            return self._token
        body = json.dumps({"client_id": self.client_id, "client_secret": self.client_secret}).encode()
        answer = self._json(urllib.request.Request(
            f"{HOST}/api/v1/oauth/token", data=body, method="POST",
            headers={"Content-Type": "application/json", "Accept": "application/json", "User-Agent": USER_AGENT}))
        data = answer.get("data") or {}
        if not data.get("access_token"):          # wrong credentials come back as a normal page
            raise RuntimeError(f"sign-in failed: {str(answer.get('message') or 'no token')[:80]}")
        self._token = data["access_token"]
        self._token_expires = time.time() + max(60, int(data.get("expires_in") or 3600) - 600)
        return self._token

    def _property(self, pms_id):
        req = urllib.request.Request(f"{HOST}/api/v1/property/{pms_id}", headers={
            "Authorization": f"Bearer {self._access_token()}", "Accept": "application/json",
            "User-Agent": USER_AGENT})
        try:
            data = self._json(req).get("data")
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None
            if e.code == 401:
                self._token = None
            raise
        p = data[0] if isinstance(data, list) and data else data
        return p if isinstance(p, dict) else None

    def wifi(self, smoobu_ids):
        """Wi-Fi for a flat, looked up by its Smoobu apartment id(s). None when unknown."""
        if not self.configured or not smoobu_ids:
            return None
        key = tuple(smoobu_ids)
        with self._lock:
            hit = self._cache.get(key)
            if hit and time.time() < hit[0]:
                return hit[1]
            value, ttl = (hit[1] if hit else None), RETRY_SECONDS
            try:
                for pms_id in smoobu_ids:
                    found = parse_wifi((self._property(pms_id) or {}).get("wifi_details"))
                    if found:
                        value = found
                        break
                ttl, self.error = REFRESH_SECONDS, None
            except Exception as e:                # keep the last good answer and try again later
                self.error = f"{type(e).__name__}: {e}"[:160]
            self._cache[key] = (time.time() + ttl, value)
            return value
