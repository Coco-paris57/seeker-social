"""Set up a TV without typing its long address.

The TV opens the plain site address and shows a short code and a QR code. A team member
scans it with a phone, enters the team PIN once, and taps the flat. The TV then opens that
flat's screen and remembers it.

Codes live in memory for ten minutes; nothing is stored.
"""
import hashlib
import hmac
import secrets
import threading
import time

ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"      # no 0/O/1/I/L: read off a TV, typed on a phone
CODE_SECONDS = 600
MAX_WRONG_PINS = 5                                # then every PIN is refused for the lock time
LOCK_SECONDS = 900
MAX_OPEN_CODES = 200


def team_pin(secret):
    """Six digits derived from the server secret, so there is nothing extra to configure."""
    n = int.from_bytes(hmac.new(secret.encode(), b"team-pin", hashlib.sha256).digest()[:8], "big")
    return f"{n % 1_000_000:06d}"


class Pairing:
    def __init__(self, pin, clock=time.time):
        self.pin = pin
        self._clock = clock
        self._lock = threading.Lock()
        self._codes = {}             # code -> [expires, screen key or None]
        self._wrong = []             # times of recent wrong PINs

    def new_code(self):
        with self._lock:
            now = self._clock()
            self._codes = {c: v for c, v in self._codes.items() if v[0] > now}
            if len(self._codes) >= MAX_OPEN_CODES:
                return None
            code = "".join(secrets.choice(ALPHABET) for _ in range(6))
            self._codes[code] = [now + CODE_SECONDS, None]
            return code

    def pin_ok(self, pin):
        """True, False, or 'locked' after too many wrong tries."""
        with self._lock:
            now = self._clock()
            self._wrong = [t for t in self._wrong if now - t < LOCK_SECONDS]
            if not self.pin or len(self._wrong) >= MAX_WRONG_PINS:
                return "locked"
            if hmac.compare_digest(str(pin or "").strip().encode(), self.pin.encode()):
                return True
            self._wrong.append(now)
            return False

    def assign(self, code, key):
        with self._lock:
            entry = self._codes.get(str(code or "").strip().upper())
            if not entry or entry[0] <= self._clock():
                return False
            entry[1] = key
            return True

    def status(self, code):
        """'waiting', 'expired', or the screen key (handed over once)."""
        with self._lock:
            entry = self._codes.get(str(code or "").strip().upper())
            if not entry or entry[0] <= self._clock():
                return "expired"
            if entry[1] is None:
                return "waiting"
            del self._codes[str(code).strip().upper()]
            return entry[1]
