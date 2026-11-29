# Keyhole Escape Party

Online escape game for 2 to 10 players. One player creates a party and shares the
5-character code; everyone else joins with it, takes a selfie for their avatar and
picks their own level (Beginner, Medium or Hard).

Story included: **The Blue Meridian** (4 acts, 45–60 minutes).

## Run it

```bash
node server.js
```

Open http://localhost:3000 on every device (set `PORT` to change the port). The
server has no dependencies; deploy it to any Node host and share the URL. Camera
access needs HTTPS (or localhost).

## How a game works

- Every player gets a role (Detective, Hacker, Navigator…) with a specialty and a perk.
- Each act gives every player 2–4 different tasks: web research, ciphers, camera
  colour scans, CCTV clips, torch search, memory broadcasts, map routes, signal
  tuning, and paired tasks where one player sees the device and another holds the manual.
- When everyone is done the wheel picks a Key Holder, who must enter the lock code
  from the pieces the other players hold.
- Between acts a plot twist promotes someone, swaps roles, or adds/removes time.
- Bottom right: live team tracker (progress, radio chat, time log).
  Bottom left: hints, paid with credits from the store.

## Languages and photos

- Each player picks their own language (English, French, Spanish, German, Italian) on the
  home screen or in the lobby. Puzzles are identical in every language; only the words change.
  To add a language, add an entry to `LANGS` in `i18n.js` and a dictionary in `lang-data.js`.
- Profile photos are live only: taken with the camera at that moment, no uploads.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Markup and styles (a page fragment; `server.js` wraps it) |
| `i18n.js`, `lang-data.js` | Language layer and the French, Spanish, German and Italian texts |
| `story.js` | Story text, roles, seeded task generators, vaults, twists |
| `game.js` | Sync transport, lobby, referee, screens, tracker, hints/store |
| `server.js` | Static files + party sync (REST + server-sent events, in memory) |

## Not done yet

- **Payments**: the credit store is in test mode. Tapping a price adds credits
  without charging. Wire `PACKS` in `game.js` to Stripe / in-app purchases and
  keep the balance server-side before selling anything.
- **Persistence**: parties live in server memory and are lost on restart.
- **More stories**: add another story object and task pools in `story.js`.
