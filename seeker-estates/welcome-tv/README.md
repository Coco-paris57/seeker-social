# Seeker Estates — welcome screen for the TV

Our own guest welcome screen: the guest's first name in their language, stay dates and
check-out time, Wi-Fi with a scan-to-join code, house notes, nearby places, a code for their
Smoobu guide, clock and weather. One small web app serves a page per flat; the TV just opens
that page full-screen.

## Pieces
| File | What it does |
|---|---|
| `server.py` | The web app (Python standard library + `segno` for QR codes) |
| `guests.py` | Finds who is in the flat now, from Smoobu (read-only, first name only) |
| `screen.html` | The screen layout, in the website's colours and fonts (green, ivory, clay; Fraunces, Plus Jakarta Sans) |
| `logo-reversed.svg` | The website logo for dark grounds (copied from seekerestates.com, 30 Dec 2026) |
| `properties.json` | One entry per flat: Wi-Fi, check-out time, notes, nearby |
| `test_guests.py` | Tests for the "who is staying" rules |

## Preview
```bash
pip install -r requirements.txt
```
```bash
python3 server.py --demo
```
Open `http://localhost:8787/tv/demo` (sample content, no Smoobu needed).

## Fill in a flat
Edit its entry in `properties.json`. Anything left empty does not show.
- `wifi.ssid`, `wifi.password` — shown with a scan-to-join code
- `checkout_time` — only used when Smoobu has no time on the booking (default 11:00)
- `essentials` — short house notes, shown one at a time, 12 seconds each
- `nearby` — up to three places (the station is added automatically)
- `contact` — one line at the bottom, e.g. a WhatsApp number
- `guide_url` — a fixed guide link; otherwise the guest's own Smoobu guide link is used
- `smoobu` — Smoobu apartment id; `null` means no guest name (P03, P15–P19 today)

## Put it online
Any host that runs Python works (Render, Railway, Fly, a small VPS).
- Build: `pip install -r seeker-estates/welcome-tv/requirements.txt`
- Start: `python3 seeker-estates/welcome-tv/server.py`
- Environment: `SMOOBU_API_KEY`, `SMOOBU_API_SECRET` (same keys as the revenue run) and
  `WELCOME_TV_SECRET` (any long random text; the screen addresses are derived from it)
- Health check: `/healthz`

Then list every flat's address:
```bash
WELCOME_TV_SECRET=your-secret WELCOME_TV_BASE_URL=https://your-host python3 server.py --urls
```

## Put it on the TV
Open the flat's address in a full-screen browser that starts with the TV:
- Fire TV / Android TV / Google TV: Fully Kiosk Browser, start URL = the flat's address, "launch on boot" on
- Samsung / LG: the built-in browser works but does not start by itself; a Fire TV Stick is the reliable route

## How it behaves
- The departing guest stays on screen until their check-out time; then the arriving guest appears.
- No guest, or Smoobu unreachable for 6 hours: a general "Welcome to <area>" screen.
- Smoobu is asked at most every 10 minutes; each screen refreshes every 2 minutes.
- The clock uses London time from the server, so the TV's own time zone does not matter.
- Addresses are unguessable (`/tv/<key>`), pages are marked no-index, and keys are kept out of logs.
  Nothing secret is stored in this folder; changing `WELCOME_TV_SECRET` retires every address.

## Tests
```bash
python3 -m unittest test_guests
```
