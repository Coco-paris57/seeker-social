## Channel parity

Run date D = 2026-12-21 (Monday, GMT). I read `data/policy.json` first. I do not re-raise what it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), the Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block), P14 (special setup) and P12 (handback) are numbers only.

**Sources (all read-only)**
- **Smoobu GET** (amounts, dates, types and field names only; no guest fields, no reservation ids):
  - `/api/rates`, 18 apartments, 21 Dec-22 Feb, **2026-12-21T06:56:46Z**; EW13/EW19 9 Feb-22 Mar, **07:00:15Z**;
  - `/api/reservations` `modifiedFrom` 20 Dec, **06:56:47Z**: 5 records;
  - all reservations Sep 2026-Jun 2027 (338), **06:56:47Z**; price elements for Scott Ellis / EW records created from 20 Nov.
- **PriceLabs**: one call, `get_user_logs` (listing 3562176, 20-21 Dec): **3 entries, all Reyhan's, 20 Dec 11:21:56Z-11:22:09Z, from two different IP addresses on one login**.
- **Live Airbnb**: public airbnb.co.uk map searches (curl), **06:58:40Z-06:59:59Z**, 29 searches. One JSON per search with URL, dates, search guests and timestamp. "Room" = first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: I created `data/snapshots/2026-12-21/channel_checks.csv` with **27 Airbnb rows** (under `flock .channel_checks.csv.lock`). Date = check-in; nightly = room after visible discounts / nights (guest side, incl. Airbnb-funded monthly savings); source = URL + timestamp + stay + search guests + card lines + Smoobu stay total. The 1455 row includes cleaning (fee NOT CHECKED); all other rows exclude it.
- **Booking.com live: NOT CHECKED.** One plain search at **07:00:56Z** returned an **AWS WAF challenge** (HTTP 202). No retry, no other route.
- **Vrbo: NOT CHECKED** (session proxy refused www.vrbo.com, 403, 07:00:56Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/s/091863761857/scratchpad/channel21/` (`air/*.json`, `smoobu_*.json`, `calc_rows.json`, `run1.txt`, `bk/`). Scripts: `/tmp/claude-0/s/091863761857/scratchpad/channel21s/`.)

**What changed since 20 Dec**
- **New P04 Airbnb booking 21-24 Dec, created 20 Dec 13:49, room £343.48 (£114.49/n) = exactly 0.765 x the Smoobu rate at booking (£449)** (§1). It came 2 h 27 m after Reyhan deepened 20-21 Dec to -12% and 22-23 Dec to -10% (20 Dec 11:21:56-11:22:09Z), which explains the 20 Dec 11:22Z P04 push. Ledger +£105.52.
- **New Reyhan save, confirm or revert: P04 1-28 Feb -5% min 4** (20 Dec 11:22:09Z).
- **Three Smoobu blocks created on 20 Dec** (actor not in the data): P04 20-21 Dec (13:50, one minute after the booking; 20 Dec was a dead night anyway), **P20 26-27 Dec (12:17; the +100% min 1 orphan night is now closed, Airbnb does not offer it, 06:59:22Z)**, P11 25-26 Dec (created 12:16, cancelled 12:18; no net change).
- One P13 3064856 Booking.com record (22-27 Dec) was modified 20 Dec 22:56; price, dates and type unchanged.
- **20 Dec passed unsold on Scott Ellis, EW13, EW19 and P12.** EW19 21 Dec is now min 1 (gap fill applied) and on Airbnb tonight at £160.00 room (0.80).
- **New evidence on the EW 0.68 (§3): EW 28-night cards at lead 50 and 63 are 0.800 host side** (Special offer 20%, no extra 15%). The extra layer is lead-dependent.
- **1455 still sells 2-5 Jan at £599.41, identical to yesterday: 2-3 Jan is NOT closed (day 52)** (§5).
- `booked_price` moved again overnight on **166 of 212 booked nights** (11 listings): still a moving reference.

### 1. New P04 Airbnb booking 21-24 Dec (3 n)

| Item | Value |
|---|---|
| Created (Smoobu) | 20 Dec 13:49 (record modified 15:36:40; what changed is not visible: no earlier pull) |
| Lead at booking | 1 day |
| Smoobu price | £485.48 = room £343.48 + cleaning £142 |
| Commission | £75.25 = 15.5% of £485.48 |
| **Room per night** | **£114.49** (PriceLabs `booked_adr` 114.49 agrees) |
| Smoobu rate at booking | 148 / 150 / 151 = **£449** (stored rate; set by the 11:22Z push, no P04 push since, so it was the live rate at 13:49; inference) |
| Policy expectation (3 n, no stay discount) | **£449** |
| Paid / expected | **0.765** (449 x 0.765 = £343.485) |
| Gap vs policy | **-£105.52 (-23.5%)**: hidden 0.9 x last-minute 15%, the same layer as every synced card at lead 1-28 (a-airbnb-rules) |
| Rate on 20 Dec 06:57Z, before Reyhan's saves | 153 / 157 / 160 = £470 (room at 0.765 would be £359.55) |
| Cost of Reyhan's 11:22Z saves on this stay | -£21 list / **-£16.07 room** (whether the cut caused the sale: NOT KNOWN) |

- P04 is now sold 21 Dec-4 Jan (24-27 and 27 Dec-4 Jan were already booked). The 20-23 Dec part of a-p04-dec-0912 is moot: it sold at -12% / -10% instead of the proposed +2%.
- Reyhan's 20 Dec saves (two different IP addresses on one login): 22-23 Dec -7% -> **-10%** min 2 (11:21:56Z); 20-21 Dec -10% -> **-12%** min 3 (11:22:02Z); **1-28 Feb -5% min 4** (11:22:09Z; February was -2% under a-reyhan-2011). The February save is live and unreviewed: confirm or revert.

### 2. Hidden Airbnb layers (a-airbnb-rules), day 53

- **Ledger: £5,887.34 -> £5,992.86 confirmed / £8,486.20 -> £8,591.72 incl. estimates** (strict £5,753.80 -> £5,859.32 / £8,591.72), adding P04 21-24 Dec -£105.52. **11 of 12 Airbnb bookings made after 21 Oct are below PriceLabs minus policy stay discounts.**
- Today's cards, same pattern as 20 Dec:
  - **Lead 1-28: 0.765** on P04 1657, P05, P06, P12, P13 (both), P20 (line "Last-minute discount" shown on some cards, not others; ratio identical).
  - **Lead 0: 0.850** (P05 21-22 Dec, P12 21-24 Dec; no line).
  - Lead 29-57 / 58+: not re-tested on synced flats today (20 Dec: 0.90 / Early booking 5.4%).
  - **28+ nights: no hidden 0.9 on any flat** (P13 3-31 Jan at lead 13, EW at lead 50 / 63 are 1.000 before the visible discount).
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules: remove the hidden -10% and the 15% last-minute within 28 days; keep visible discounts. Read first: 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. Change nothing until read.

### 3. Eagle Wharf 0.68 long stays (t-ew-longstay-1812) and the floor

- No new long stay. EW13 4 Jan-8 Feb (35 n, £4,251.36 room) and EW19 31 Dec-21 Feb (52 n, £6,704.80 room) unchanged (commission £682.21 / £1,062.50). **Leak vs policy unchanged: -£750.24 exact (18 Dec reference) / -£1,183.20 estimate.**
- **New (live 06:59:08Z / 06:59:11Z):** EW 28-night cards:
  - EW13 / EW19 22 Feb-22 Mar (lead 63): Smoobu £6,456, card room before £6,456 (1.000), **Special offer -£1,291.20 (20.0%)**, no Monthly line, Airbnb-funded savings -£164.76 -> **host side 0.800 = policy**.
  - EW13 9 Feb-9 Mar (lead 50): Smoobu £6,358, room £6,358 (1.000), Special offer -£1,271.60 (20.0%) -> **0.800**.
  - So far out, a 28-night EW stay pays policy. The booked stays (lead 14 / 18) paid 0.68 = 0.80 x 0.85: **the extra 15% only bites inside ~28 days** - most likely the EW last-minute 15% (within 28 days) applying to 28+ night stays, which the synced P13 28-night card does not get (estimate; no open EW 28-night run inside 28 days to test).
- Short EW cards: **0.72** at lead 3-13 (hidden 0.9 x Special offer 20%); **0.80** at lead 0.
  - **EW13 3-4 Jan (min 1): Smoobu rose £151 -> £184 overnight, card room £132.48: still £17.52 under the £150 floor.**
  - EW13 24-27 Dec £160.56/n; EW19 30-31 Dec £240.48; EW19 21-22 Dec (tonight) £160.00.
- Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ night stays; Airbnb 1830618525454456201 / 1831296715867275872 > Pricing > Discounts: Special offer (Corentin's call, see §4). Raising the PriceLabs floor does not help (layers apply after it).

### 4. Scott Ellis Special offer (t-scott-ellis-2011), day 30

Search guests 4, 06:58:40Z-06:58:51Z. Every card = hidden 0.9 x Special offer 20% = **0.720**. Cleaning £165 (t-seg-fee-1312, day 9).

| Stay | Smoobu 21 Dec (20 Dec) | Room after | Gap vs Smoobu |
|---|---|---|---|
| **29 Dec-3 Jan** | £3,205 (£3,190) | **£2,307.60** | **-£897.40** |
| 29 Dec-2 Jan | £2,697 (£2,647) | £1,941.84 | -£755.16 |
| 30 Dec-3 Jan | £2,512 (£2,496) | £1,808.64 | -£703.36 |
| 31 Dec-3 Jan | £1,835 (£1,843) | £1,321.20 | -£513.80 |
| 1-3 Jan | £1,121 (£1,097) | £807.12 | -£313.88 |

- Engine overnight: 29 / 30 / 31 Dec / 1 / 2 Jan 694/653/746/554/543 -> **693/677/714/613/508** (NYE -£32).
- No Scott Ellis Airbnb booking for **22 days** (last 29 Nov). 20 Dec passed unsold (orphan at min 2; the min 1 advice was not applied).
- Setting: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer: Corentin confirm or revert (offer is his separate call; do not stack with the NYE DSO). Booking.com NYE test (Standard = ceil x 1.15: £797 / £779 / £822 / £705 = £3,103): NOT CHECKED (WAF 07:00:56Z).

### 5. Unsynced P04 copy 1455 (t-p04-doublebook), day 52: 2-3 Jan is NOT closed

- **06:59:44Z: 1455 offers 2-5 Jan, 3 x £228.07 = £684.20, Last-minute -£84.79, £599.41 incl. cleaning** - identical to 18, 19 and 20 Dec. Smoobu has P04 booked 27 Dec-4 Jan (2, 3 Jan booked). **A guest can still book 2-4 Jan on top of a confirmed stay.**
- 2-4 Jan and 3-5 Jan searches did not return 1455 (06:59:47Z / 06:59:50Z): search miss or a min stay; cause NOT CHECKED. 29 Dec-1 Jan not returned (closed 20 Dec-1 Jan since 25 Nov, search miss only).
- Setting: Airbnb listing 1455876748739910219 > Calendar: block 2-4 Jan now, then 24 Dec-4 Jan, then unlist or map to 3562176.

### 6. Other open cards

- **P05** (6 search guests): 21-22 Dec (tonight, min 1, +300%) Smoobu £1,952, room £1,659.20 (0.85); 29-30 Dec (min 1) £2,217 -> £1,696.00 (0.765); 4-7 Jan £1,163 -> £889.69 (0.765).
- **P20**: 26-27 Dec **not offered** (Smoobu block 20 Dec 12:17; a-reyhan-0912's "hold £514" is moot while blocked: who blocked and why NOT CHECKED); 3-6 Jan £694 -> £530.90; 3-7 Jan £917 -> £701.49 (0.765).
- **P13**: 3064856 3-31 Jan Monthly **-£1,199.50 = 25.0% of £4,798 (-£239.90 vs policy 20%)** (t-p13-monthly25-0512); 3090701 -£948.40 = 20.0% of £4,742. 3-6 Jan £571 -> £436.80 / £622 -> £475.83 (0.765).
- **P04 1657**: 4-7 Jan £376 -> £287.63 (£95.88/n, 0.765).
- **P12** (post-handback, numbers only): 21-24 Dec £688 -> £584.80 (0.85); 24-27 Dec £807 -> £617.34; 10-13 Jan £549 -> £419.98 (0.765).
- **P06** (policy block, numbers only): 24-27 Dec Smoobu £1,092 (was £1,142) -> £835.37 (0.765).

### 7. Discount stacking seen (21 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, lead 1-28 | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P04 1657, P05, P06, P12, P13 x2, P20) |
| Airbnb synced, lead 0 | Last-minute 15%, no hidden 0.9 | 0.850 (P05, P12) |
| Airbnb P13 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb-funded savings | 0.750 / 0.800 host side |
| Airbnb SEG / EW, lead 1-28 | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb EW, lead 0 | Special offer 20% | 0.800 |
| Airbnb EW 28 n, lead 50 / 63 | Special offer 20% (no Monthly line) + Airbnb-funded savings | 0.800 host side |
| Airbnb paid, EW long stays (lead 14 / 18) | 20% + extra 15% (estimate) | **0.680** |
| Airbnb paid, P04 21-24 Dec (lead 1) | hidden 0.9 + Last-minute 15% | **0.765** |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF) |

### 8. Parity table

Expected = Smoobu x (1 + channel markup) x (1 - channel discount) x policy stay discount (Airbnb 0%; Booking.com Standard ceil x 1.15). Displayed = room after visible discounts, before taxes, excluding cleaning, host side. Source = matching row in `data/snapshots/2026-12-21/channel_checks.csv` (URL + timestamp).

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **Scott Ellis** | Airbnb | 29 Dec-3 Jan / 29 Dec-2 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan / 1-3 Jan (8-11) | 4 | £3,205 / £2,697 / £2,512 / £1,835 / £1,121 | same | £2,307.60 / £1,941.84 / £1,808.64 / £1,321.20 / £807.12 | -28.0% x5 | FLAG | se4_* 06:58:40Z-06:58:51Z |
| Scott Ellis | Booking.com | 29 Dec-2 Jan | 2 | £2,697 | Standard £3,103 | NOT CHECKED: AWS WAF challenge 07:00:56Z | - | - | Smoobu rates 06:56:46Z |
| **P04 paid** | Airbnb | 21-24 Dec (booked lead 1) | - | £449 | £449 | £343.48 | **-23.5%** | FLAG | Smoobu reservations 06:56:47Z |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 (18 Dec ref.) | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu price elements 06:56:47Z |
| EW13 / EW19 | Airbnb | 22 Feb-22 Mar, 28 n (63) | 2 | £6,456 | £5,164.80 | £5,164.80 host side | 0.0% | OK | ew28t_02-22_03-22 06:59:08Z |
| EW13 | Airbnb | 9 Feb-9 Mar, 28 n (50) | 2 | £6,358 | £5,086.40 | £5,086.40 host side | 0.0% | OK | ew28t_02-09_03-09 06:59:11Z |
| **EW13** | Airbnb | 3-4 Jan (13), 1 n | 2 | £184 | £184 | **£132.48** (< £150 floor) | -28.0% | FLAG | ew2_01-03_01-04 06:59:05Z |
| EW13 | Airbnb | 24-27 Dec (3) | 2 | £669 | same | £481.68 | -28.0% | FLAG | ew2_12-24_12-27 06:59:00Z |
| EW19 | Airbnb | 21-22 Dec (0) / 30-31 Dec (9) | 2 | £200 / £334 | same | £160.00 / £240.48 | -20.0% / -28.0% | FLAG | ew2_12-21_12-22 06:58:54Z, ew2_12-30_12-31 06:59:02Z |
| EW13 | Airbnb | 21-23 Dec (0), 2 n | 2 | £354 (min 3) | not for sale | not offered | - | OK (min 3) | ew2_12-21_12-23 06:58:57Z |
| **P05** | Airbnb | 21-22 Dec (0) / 29-30 Dec (8) / 4-7 Jan (14) | 6 | £1,952 / £2,217 / £1,163 | same | £1,659.20 / £1,696.00 / £889.69 | -15.0% / -23.5% / -23.5% | FLAG | p05_* 06:59:36Z-06:59:42Z |
| **P20** | Airbnb | 3-6 Jan / 3-7 Jan (13) | 2 | £694 / £917 | same | £530.90 / £701.49 | -23.5% x2 | FLAG | p20_01-03_* 06:59:25Z / 06:59:28Z |
| P20 | Airbnb | 26-27 Dec | 2 | £503 (blocked 20 Dec 12:17) | not for sale | not offered | - | OK (blocked) | p20_12-26_12-27 06:59:22Z |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (13) | 4 | £4,798 | £3,838.40 | £3,598.50 host side | **-6.25% (-£239.90)** | FLAG | p13n_01-03_01-31 06:59:31Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £4,742 | £3,793.60 | £3,793.60 host side | 0.0% | OK | p13n_01-03_01-31 06:59:31Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 Jan (13) | 4 | £571 / £622 | same | £436.80 / £475.83 | -23.5% x2 | FLAG | p13n_01-03_01-06 06:59:33Z |
| P04 1657 | Airbnb | 4-7 Jan (14) | 2 | £376 | same | £287.63 | -23.5% | FLAG | p04w_01-04_01-07 06:59:56Z |
| **P04 unsynced 1455** | Airbnb | **2-5 Jan** | 2 | **2-3 Jan booked** (£482 stored) | not for sale | **£599.41 incl. cleaning** | n/a | **FLAG (double-booking)** | p04w_01-02_01-05 06:59:44Z |
| P12 | Airbnb | 21-24 Dec (0) / 24-27 Dec (3) / 10-13 Jan (20) | 2 | £688 / £807 / £549 | post-handback; policy same | £584.80 / £617.34 / £419.98 | -15.0% / -23.5% / -23.5% | FLAG (+ post-handback) | p12_* 06:59:14Z-06:59:20Z |
| P06 | Airbnb | 24-27 Dec (3) | 2 | £1,092 | (policy block) | £835.37 | -23.5% | numbers only | p06w_12-24_12-27 06:59:59Z |
| P11 | Booking.com | 23-25 Dec | - | £230 / £229 / £236 | Standard £265 / £264 / £272 | NOT CHECKED: AWS WAF challenge | - | - | Smoobu rates 06:56:46Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:00:56Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403) / not tried / no URL | - | - | - |

Open-card gaps overlap; do not add them up. Largest open gaps: Scott Ellis 29 Dec-3 Jan £897.40; P05 29-30 Dec £521.00; P05 21-22 Dec £292.80; P13 3064856 monthly £239.90 vs policy; P06 £256.63 (numbers only); P20 3-7 Jan £215.51. **Realised today: P04 -£105.52.**

### 9. Net to owner per £100 Smoobu base (`channel_economics`) and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.850 / 0.800 / 0.765 / 0.720 | £85.00 / £80.00 / £76.50 / £72.00 | £71.83 / £67.60 / £64.64 / £60.84 |
| Airbnb EW long stays paid (0.680) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` identical to 20 Dec; `warnings` empty. **Booking.com nets more than Airbnb** in the model and in every observed Airbnb case.
- **"Direct is the cheapest guest price" fails against Airbnb**: every Airbnb card today (0.72-0.85) is below the Direct model (0.90). Same-date ordering vs Booking.com / Vrbo / Direct: NOT CHECKED.

`rate_leak_next_30` (pack; expected = today's `booked_price`, moving: 166 of 212 booked nights changed overnight; top level still null; P13 still omits 3090701):

| Flat | 20 Dec | 21 Dec | After 15/20% (20 -> 21 Dec) | Why it moved |
|---|---|---|---|---|
| P04 | -30.0% (9 n) | **-28.0% (11 n)** | -20.5% -> -19.9% | new 21-24 Dec booking adds 22-23 Dec at £114.49 (0.765) |
| P05 | -13.7% (16 n) | -13.7% (17 n) | -3.4% -> -3.2% | window roll |
| P06 | -50.6% (10 n) | -42.8% (9 n) | -41.9% -> -32.7% | policy block, numbers only |
| P11 | -22.4% (9 n) | **-26.1% (8 n)** | -11.3% -> -14.4% | Booking.com (promotions, policy); reference +£16/n |
| P13 | -47.0% (4 n) | -44.0% (4 n) | -44.0% | reference moved |
| P20 | -36.7% (18 n) | -37.2% (17 n) | -25.5% -> -26.1% | window roll |

Only P04 reflects a new booking; the rest is window roll and the moving reference.

### 10. Fees and min stay

- Cleaning on today's cards reconciles: P04 1657 £142 (3 n); P05 £195; P06 £129; P12 £150 (3 n); P13 / P20 / EW £150; **Scott Ellis £165 (+£15 vs Smoobu / Booking.com £150, day 9)**. 1455 and all Booking.com fees: NOT CHECKED.
- Min stay as displayed matches Smoobu on every tested date: EW13 21-22 Dec min 3 (2-night stay not offered); **EW19 21 Dec min 1 (gap fill now applied, on sale tonight)**; EW13 3 Jan and EW19 30 Dec min 1; P05 21 / 29 Dec min 1; Scott Ellis 1-2 Jan min 2 (1-3 Jan offered). Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED.

### 11. Airbnb bookings made 7-20 Dec vs 23 Nov-6 Dec

Basis: Smoobu, channel Airbnb, by created date, room (base price before cleaning), confirmed only (no Airbnb cancellation was created in either window). Mapped from `reservations.csv`; Scott Ellis / EW from Smoobu price elements. 1455 excluded (NOT CHECKED).

| Ref | Last 14 (7-20 Dec): bookings / nights / £ / £ per night | Prior 14 (23 Nov-6 Dec) |
|---|---|---|
| P04 | **1 / 3 / £343.48 / £114.49** | 3 / 10 / £1,161.26 / £116.13 |
| P05 | 1 / 9 / £1,917.74 / £213.08 | 1 / 5 / £1,487.14 / £297.43 |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.63 | 1 / 4 / £948.60 / £237.15 |
| P13 | 1 / 7 / £773.06 / £110.44 | 0 |
| P20 | 2 / 15 / £2,115.20 / £141.01 | 1 / 1 / £426.00 / £426.00 |
| **Portfolio (mapped)** | **6 / 42 / £7,234.48 / £172.25** | **6 / 20 / £4,023.00 / £201.15** |
| Scott Ellis | **0** | 1 / 3 / £1,180.80 / £393.60 |
| EW13 + EW19 | 3 / 90 / £11,434.24 / £127.05 | 4 / 26 / £4,102.20 / £157.78 |
| All incl. Scott Ellis + EW | 9 / 132 / £18,668.72 / £141.43 | 11 / 49 / £9,306.00 / £189.92 |

- Mapped count level (6 v 6), nights up, paid per night **-14.4%**; EW -19.5% per night (both long stays below the £150 floor). The P04 booking is the first Airbnb booking since 17 Dec.
- **Paid vs PriceLabs after stay discounts (Airbnb bookings made after 21 Oct):** new P04 21-24 Dec 0.765 (-£105.52, confirmed on the stored rate). Carried: EW13 0.850 of expected (-£750.24), EW19 0.850 (-£1,183.20, estimate), P20 8-16 Jan 0.854 (-£195.51). **11 of 12 below policy.**

### 12. Booking.com: unchanged

No Booking.com booking created since 15 Dec (6 days; that one was the cancelled P12 stay); last on a mapped in-management flat 8 Dec (13 days). Since 24 Oct 35 / 18 / 17 continuing. t-bcom-markup-2511 still 0 of 5 (WAF). For a screenshot, Standard = ceil(Smoobu x 1.15): Scott Ellis 29 / 30 / 31 Dec / 1 Jan £797 / £779 / £822 / £705; P11 23 / 24 / 25 Dec £265 / £264 / £272.

### Issues ordered by £ impact

1. **High: Scott Ellis Special offer 20% over NYE, day 30 (t-scott-ellis-2011).** 29 Dec-3 Jan £2,307.60 vs Smoobu £3,205 (-£897.40); 29 Dec-2 Jan -£755.16; 22 days without an Airbnb booking. Setting: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer: Corentin confirm or revert.
2. **Critical: hidden Airbnb layers, day 53 (a-airbnb-rules).** New realised loss P04 21-24 Dec -£105.52 (0.765 exact); ledger £5,992.86 confirmed / £8,591.72 incl. estimates; 11 of 12 post-21 Oct bookings below policy. Open: P05 29-30 Dec -£521.00, P20 3-7 Jan -£215.51 and every synced card. Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules (remove hidden -10% and 15% within 28 days; keep visible discounts).
3. **High: EW long stays at 0.68 (t-ew-longstay-1812).** -£750.24 exact / -£1,183.20 estimate carried. New: EW 28-night cards at lead 50 / 63 pay policy (0.800), so the extra 15% is the inside-28-days layer on 28+ nights (estimate). EW13 3-4 Jan £132.48, £17.52 under the floor. Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ nights.
4. **High: P13 3064856 Monthly 25% vs policy 20%: -£239.90 on 3-31 Jan** (t-p13-monthly25-0512). Setting: Airbnb 1571600691689064213 > Pricing > Discounts > Monthly 20%.
5. **Critical: unsynced 1455 still sells booked P04 2-5 Jan at £599.41, day 52 (t-p04-doublebook).** 2-3 Jan is not closed. Setting: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan now, then 24 Dec-4 Jan; then unlist or map to 3562176.
6. **High: Reyhan's 20 Dec 11:21:56-11:22:09Z saves on P04, confirm or revert** (two different IP addresses on one login): 20-21 Dec -12% / 22-23 Dec -10% (now sold, -£16.07 room on the stay), **1-28 Feb -5% min 4 (live)**.
7. **Medium: P20 26-27 Dec blocked in Smoobu (20 Dec 12:17), actor unknown.** The +100% min 1 orphan night is off sale; confirm intended (owner use / clean) or reopen; a-reyhan-0912 "hold £514" moot while blocked.
8. **Medium: Airbnb monitoring.** Mapped 6 v 6 bookings, £172.25 v £201.15 per night; Scott Ellis 0 v 1; EW 3 v 4 at £127.05 v £157.78.

```json
{"findings":[
{"ref":"3588993","severity":"high","finding":"Scott Ellis Airbnb Special offer 20% still on every card (day 30): 29 Dec-3 Jan room £2,307.60 vs Smoobu £3,205 (-£897.40, 0.720); 29 Dec-2 Jan -£755.16; no Scott Ellis Airbnb booking for 22 days","source":"live airbnb.co.uk se4_* 2026-12-21T06:58:40Z-06:58:51Z; Smoobu rates 06:56:46Z; data/snapshots/2026-12-21/channel_checks.csv"},
{"ref":"P04","severity":"critical","finding":"New P04 Airbnb 21-24 Dec (created 20 Dec 13:49, lead 1): room £343.48 (£114.49/n) = exactly 0.765 x Smoobu rate at booking £449; -£105.52 vs policy; a-airbnb-rules ledger now £5,992.86 confirmed / £8,591.72 incl. estimates; 11 of 12 post-21 Oct Airbnb bookings below policy","source":"Smoobu reservations + price fields 2026-12-21T06:56:47Z; Smoobu rates 06:56:46Z and 2026-12-20T06:57:25Z"},
{"ref":"P04","severity":"high","finding":"Reyhan 20 Dec 11:21:56-11:22:09Z (two different IP addresses on one login): P04 20-21 Dec -12% min 3, 22-23 Dec -10% min 2 (sold 2 h 27 m later; -£16.07 room vs the 06:57Z rate), 1-28 Feb -5% min 4 (live): confirm or revert","source":"PriceLabs get_user_logs listing 3562176, 20-21 Dec"},
{"ref":"EW13 EW19","severity":"high","finding":"EW 28-night Airbnb cards at lead 50 / 63 are 0.800 host side (Special offer 20%, no extra layer), so the 0.68 on the booked long stays is an inside-28-days layer on 28+ nights (estimate); leak unchanged -£750.24 exact / -£1,183.20 estimate; EW13 3-4 Jan card £132.48 under the £150 floor","source":"live airbnb.co.uk ew28t_02-22_03-22 06:59:08Z, ew28t_02-09_03-09 06:59:11Z, ew2_01-03_01-04 06:59:05Z; Smoobu rates 07:00:15Z"},
{"ref":"P04","severity":"critical","finding":"Unsynced 1455 still offers 2-5 Jan at £599.41 incl. cleaning over the booked 27 Dec-4 Jan stay: 2-3 Jan is NOT closed (day 52)","source":"live airbnb.co.uk p04w_01-02_01-05 2026-12-21T06:59:44Z; Smoobu rates 06:56:46Z"},
{"ref":"P13","severity":"high","finding":"3064856 Airbnb Monthly 25% still live: 3-31 Jan -£1,199.50 = 25.0% of £4,798, -£239.90 vs policy 20% (3090701 at 20%)","source":"live airbnb.co.uk p13n_01-03_01-31 06:59:31Z"},
{"ref":"P20","severity":"medium","finding":"P20 26-27 Dec blocked in Smoobu 20 Dec 12:17 (actor not in data); Airbnb no longer offers the +100% min 1 orphan night; confirm intended or reopen","source":"Smoobu reservations modifiedFrom 20 Dec 06:56:47Z; live airbnb p20_12-26_12-27 06:59:22Z"},
{"ref":"Portfolio","severity":"medium","finding":"Airbnb bookings made 7-20 Dec vs 23 Nov-6 Dec: mapped 6/42 n/£7,234.48 (£172.25/n) vs 6/20/£4,023.00 (£201.15/n); Scott Ellis 0 vs 1; EW 3/90/£127.05 vs 4/26/£157.78; every synced Airbnb card 0.765 at lead 1-28, 0.85 at lead 0","source":"Smoobu all reservations 06:56:47Z; data/snapshots/2026-12-21/reservations.csv; channel_checks.csv"}
],
"gaps":["Booking.com live NOT CHECKED (AWS WAF 07:00:56Z)","Vrbo NOT CHECKED (proxy 403), Agoda not tried, Direct no URL; Vrbo +8% / Direct -10% unconfirmed defaults","PriceLabs booked_price moves daily (166 of 212 booked nights)","No open EW 28-night run inside 28 days to test the 0.68 live","Who created the P04 20 Dec and P20 26 Dec Smoobu blocks","What changed on the P04 21-24 Dec record at 15:36 and on P13 22-27 Dec at 22:56","1455 fees, min stay and why 2-4 / 3-5 Jan were not returned"]}
```

Data gaps:
1. Booking.com live: NOT CHECKED (AWS WAF challenge 07:00:56Z; no retry, no other route). This covers Scott Ellis NYE bookability, Standard vs Smoobu x1.15, promotions in force, plan minimums and fees.
2. Vrbo (proxy refused, 403), Agoda (not tried), Direct (no URL): NOT CHECKED, so same-date ordering cannot be tested. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed.
3. PriceLabs `booked_price` is not a booking-time price (166 of 212 booked nights changed overnight). The P04 21-24 Dec reference is the stored Smoobu rate, inferred to be the live rate at 13:49 (no push between 11:22Z and the booking).
4. No open EW 28-night run inside 28 days, so the 0.68 layer cannot be reproduced live. Airbnb's own breakdowns of the EW stays have not been seen, and Smoobu channel pricing rules cannot be read through the API.
5. Who created the P04 20-21 Dec and P20 26-27 Dec Smoobu blocks: not in the data.
6. What changed on the P04 21-24 Dec record (13:49 -> 15:36) and on the P13 22-27 Dec Booking.com record (22:56): no earlier pull.
7. 1455: fees, min stay and why the 2-4 and 3-5 Jan searches did not return it: NOT CHECKED. 1455 is excluded from Airbnb monitoring.
8. The pack's P13 rate-leak line omits 3090701, and the top-level `rate_leak_next_30` is null.
