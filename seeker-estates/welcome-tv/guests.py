"""Who is staying right now, from Smoobu (read-only).

Only what the screen shows leaves this module: first name, language, departure
date, check-out time and the guest's ChargeAutomation check-in page link. Surnames, emails and
phone numbers are never returned.
"""
import re
import sys
import threading
import time
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

LONDON = ZoneInfo("Europe/London")
DEFAULT_CHECKOUT = "11:00"
REFRESH_SECONDS = 600          # ask Smoobu at most every 10 minutes
STALE_SECONDS = 6 * 3600       # after 6 hours without Smoobu, stop showing a name


def _hhmm(value, fallback):
    try:
        h, m = str(value).split(":")[:2]
        return int(h), int(m)
    except (ValueError, AttributeError):
        h, m = fallback.split(":")
        return int(h), int(m)


def checkin_link(notice):
    """The guest's ChargeAutomation online check-in page, which ChargeAutomation writes into the
    Smoobu booking note ("CA_PRE_ARRIVAL_LINK : https://app.chargeautomation.com/securelink/...")."""
    m = re.search(r"https://app\.chargeautomation\.com/[A-Za-z0-9/_-]+", str(notice or ""))
    return m.group(0) if m else ""


def current_stay(bookings, apartment_id, now, default_checkout=DEFAULT_CHECKOUT):
    """Pick the booking whose guest is in the flat at `now` (London time).

    `apartment_id` is one Smoobu apartment id, or a list when a flat is listed twice.

    On a changeover day the departing guest stays on screen until their
    check-out time, then the arriving guest takes over.
    """
    ids = {str(i) for i in (apartment_id if isinstance(apartment_id, (list, tuple)) else [apartment_id])}
    today = now.date()
    staying, leaving, arriving = [], [], []
    for b in bookings:
        if str((b.get("apartment") or {}).get("id")) not in ids:
            continue
        if b.get("is-blocked-booking"):
            continue
        if str(b.get("type") or "reservation").lower() not in ("reservation", "modification of booking"):
            continue                              # cancellations and enquiries are not stays
        try:
            arrival = date.fromisoformat(b.get("arrival") or "")
            departure = date.fromisoformat(b.get("departure") or "")
        except ValueError:
            continue
        if not arrival <= today <= departure:
            continue
        if departure == today:
            h, m = _hhmm(b.get("check-out"), default_checkout)
            if (now.hour, now.minute) < (h, m):
                leaving.append(b)
        elif arrival == today:
            arriving.append(b)
        else:
            staying.append(b)
    for group in (staying, leaving, arriving):
        if group:
            b = group[0]
            h, m = _hhmm(b.get("check-out"), default_checkout)
            first = (b.get("firstname") or "").strip() or (b.get("guest-name") or "").strip().split(" ")[0]
            return {
                "first_name": first.title() if first.isupper() or first.islower() else first,
                "language": (b.get("language") or "").lower()[:2],
                "arrival": b.get("arrival"),
                "departure": b.get("departure"),
                "checkout_time": f"{h:02d}:{m:02d}",
                "guide_url": checkin_link(b.get("notice")),
            }
    return None


class GuestSource:
    """Cached Smoobu lookup shared by every screen."""

    def __init__(self, fetch=None):
        self._fetch = fetch or self._fetch_smoobu
        self._lock = threading.Lock()
        self._bookings = []
        self._fetched = 0.0      # last attempt
        self._good = 0.0         # last success
        self.error = None

    @staticmethod
    def _fetch_smoobu():
        sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "revenue"))
        from rm.smoobu import Smoobu
        today = datetime.now(LONDON).date()
        return Smoobu().reservations(str(today - timedelta(days=1)), str(today + timedelta(days=1)))

    def bookings(self):
        with self._lock:
            if time.time() - self._fetched > REFRESH_SECONDS:
                self._fetched = time.time()
                try:
                    self._bookings = self._fetch()
                    self._good = time.time()
                    self.error = None
                except Exception as e:           # keep the screen up whatever Smoobu does
                    self.error = f"{type(e).__name__}: {e}"[:200]
            if time.time() - self._good > STALE_SECONDS:
                return []
            return self._bookings

    def stay(self, apartment_id, default_checkout=DEFAULT_CHECKOUT, now=None):
        if not apartment_id:
            return None
        return current_stay(self.bookings(), apartment_id, now or datetime.now(LONDON), default_checkout)
