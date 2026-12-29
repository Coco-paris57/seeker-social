## Channel parity

Run date D = 2026-12-29 (Tuesday, GMT). I read `data/policy.json` first. This section does not re-raise anything policy settles: 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, P02/P03/P06/P07 blocks, P14 setup. P06, P12 and P14 get numbers only.

**Sources (all read-only)**
- **Smoobu GET** at **2026-12-29T06:57:41Z-06:57:42Z**:
  - `/api/rates` for 18 apartments, 29 Dec 2026-10 May 2027.
  - `/api/reservations` `modifiedFrom` 28 Dec (2 records).
  - All reservations Sep 2026-Jun 2027 (348).
  - I used amounts, dates and types only. No guest fields, ids or guest counts.
- **PriceLabs**, one call: `get_listing_prices` 3588993 (SEG), 2-23 Jan, last_refreshed_at **2026-12-28T08:16:14Z**. Everything else comes from `data/snapshots/2026-12-29/` (prices.csv, raw/prices_*.json) and the 28 Dec files for day-over-day.
- **Live Airbnb**: 69 public airbnb.co.uk map searches (curl), **06:58:16Z-07:03:51Z**. None were blocked. I also loaded two room pages at **07:01:38Z / 07:01:41Z**. "Room" means the first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: I created `data/snapshots/2026-12-29/channel_checks.csv` with **54 Airbnb rows**, written under `flock .channel_checks.csv.lock`. Date = check-in. The source column holds the URL, timestamp, stay, search guests, card lines and Smoobu stay total. Cleaning is excluded, except on 1455 rows (fee NOT CHECKED, so included).
- **Booking.com live: NOT CHECKED.** One plain search (Maida Vale, 3-7 Jan, 2 adults) at **07:01:58Z** returned an AWS WAF challenge (HTTP 202). I did not retry and tried no other route.
- **Vrbo: NOT CHECKED** (the session proxy refused www.vrbo.com with 403 at 07:01:58Z). **Agoda: NOT CHECKED** (not live, a-agoda-0112). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

**What changed since 28 Dec**
1. **No new, changed or cancelled reservation.** `modifiedFrom` 28 Dec returns only the two records already read yesterday: P20 17-22 Jan (touched 28 Dec 01:49:14, no change) and P05 18-24 Apr (03:08:28). Both have the same price as yesterday. The full pull has 348 records, with no new id, none gone and no changed field. `reservations.csv` lost one row only because the window moved (P13 Booking.com 26-28 Dec 2025).
2. **Smoobu: no availability change on any flat** (every date 29 Dec-1 Mar, 18 apartments). The only min-stay changes are at the far end (26 Feb-27 Apr, for example 26 Feb 5 -> 4). Price moves follow the PriceLabs pushes (see ctx).
   - P04 3562176 fell **£7-£10 a night on 29 Dec-12 Jan** (pushed 29 Dec 06:24Z).
   - SEG 2-23 Jan fell **£5,490 -> £5,303** (pushed 28 Dec 08:16:15Z, after yesterday's 06:56Z read).
3. **So the `listing_data` next_7 / next_30 moves are window roll, not calendar changes.** Smoobu availability did not change on any date I can compare. I did not trace each PriceLabs occupancy figure night by night.
4. **EW13 28 Dec did not sell.** There is no reservation for it, so the night is lost (£229 list, min 2).
5. **P04: synced 1657 is still gone, and unsynced 1455 is unchanged to the penny** (§3).

### 1. `rate_leak_next_30` (pack): no line moved because of a booking

- Expected = today's `booked_price`, which moves daily.
- The 29 Dec prices file starts 30 Dec, so the window is now 30 Dec-27 Jan.

| Flat | 28 Dec | 29 Dec | Why it moved |
|---|---|---|---|
| P04 | -9.5% (8 n) | -9.7% (7 n) | Window roll: 29 Dec left (£144 / ADR £134.59). `booked_price` moved -£2 / -£2 / -£1 on 30 Dec / 1 Jan / 2 Jan and +£1 on 17 Jan. No booking. |
| P05 | -12.5% (12 n) | -12.5% (12 n) | 29 Dec is blocked, so it was never counted. `booked_price` moved -£1 on 31 Dec and 18 Jan. |
| P06 | -45.4% (13 n) | -45.5% (12 n) | Roll only (numbers only, policy). |
| **P11** | -23.6% (5 n) | **-19.7% (4 n)** | **Looks better, but it is not a gain.** 29 Dec left the window, and PriceLabs lowered `booked_price` on nights already sold: 30 Dec 318 -> 307, 31 Dec 326 -> 317, 1 Jan 312 -> 298, 2 Jan 256 -> 243 (-£47). ADR is unchanged at £233.84. |
| P20 | -29.4% (16 n) | -29.3% (15 n) | Roll (29 Dec) plus +£4 net reference moves. |

### 2. SEG (3588993, unmapped) 2-23 Jan: open on each channel, and at what price

- **Nothing sold into SEG 2-25 Jan.** No SEG record in `modifiedFrom` 28 Dec. The New Year Booking.com stay (29 Dec-2 Jan) arrives today, as planned.
- **Smoobu: open on all 21 nights 2-22 Jan** (06:57:41Z), £226-£378 a night, min 3 on every night.
  - The 2-23 Jan stay is **£5,303** (was £5,490). 3-24 Jan is £5,202 (was £5,362).
  - 2 Jan is still min 3 (the min-1 ask is withdrawn, t-seg-cancel-2712).
- **PriceLabs: open.** `booking_status` is "" on every night (refresh 28 Dec 08:16:14Z).
  - `price` = Smoobu on all 21 nights (£5,303).
  - `user_price` = `booked_price` = **£5,490**, which is yesterday's Smoobu figure. `uncustomized_price` = £5,344.
  - So the pushed price on 2-11 Jan sits below the uncustomized price, for example 2 Jan £378 vs £341 uncustomized and £404 user_price. The pricelabs section covers why `price` and `user_price` differ.
- **Airbnb: open at exactly 0.720** (Special offer 20% on top of the hidden 0.9) on all 10 test stays, 4 guests (06:58:16Z-07:01:15Z):

  | Stay | Room (after offer) | Smoobu | 28 Dec room |
  |---|---|---|---|
  | 2-6 Jan | £838.80 | £1,165 | £900.72 |
  | 3-7 Jan | £750.24 | £1,042 | £814.32 |
  | 3-10 Jan | £1,283.76 | £1,783 | £1,379.52 |
  | 9-13 Jan | £668.16 | £928 | £693.36 |
  | 10-16 Jan | £1,024.56 | £1,423 | £1,039.68 |
  | 17-24 Jan | £1,249.92 | £1,736 | £1,251.36 |
  | 19-23 Jan | £721.44 | £1,002 | £721.44 |
  | 24-28 Jan | £655.92 | £911 | £653.76 |
  | **2-23 Jan (21 n)** | **£3,818.16** | **£5,303** | £3,952.80 |
  | **3-24 Jan (21 n)** | **£3,745.44** | £5,202 | - |

  - **The 3-24 Jan card is now £83.24 BELOW the cancelled 3-24 Jan booking's room (£3,828.68).** Yesterday it was £124.12 above it. Reyhan's 27 Dec -5% (t-seg-cancel-2712, a-reyhan-2812) reached Smoobu at 08:16Z and now prices the flat under what the cancelled guest had agreed to pay.
  - No weekly line shows on the 7- and 21-night cards (the Special offer replaces it). 2-4 Jan is not offered (min 3, 07:00:37Z).
- **Booking.com: NOT CHECKED** (AWS WAF, HTTP 202, 07:01:58Z). Expected Standard = ceil(Smoobu x 1.15):
  - 3-6 Jan **£311 / £304 / £291 / £294** (t-bcom-markup-2511's £333 / £329 / £313 / £327 are now stale).
  - 3-7 Jan £1,200; 2-23 Jan £6,106.
- **Vrbo: NOT CHECKED** (proxy 403). **Agoda / Direct: NOT CHECKED.** SEG cancellation fee or payout: NOT CHECKED.

### 3. P04 (critical): the synced listing 1657 is still gone; unsynced 1455 still sells booked 2-3 Jan and 15-17 Jan (t-p04-1657gone-2812, t-p04-doublebook, day 60)

- **1657859794156786222 still returns HTTP 410** ("404 Page Not Found - Airbnb") at **07:01:38Z**. That is the second day running.
  - It was in **none of today's 28 P04 searches**: 5 wide-box (2-5, 4-7, 12-15, 15-18, 19-22 Jan) and 23 tight-box.
  - Smoobu 3562176 is open on 4-14 Jan at £114-£123. No Airbnb listing synced to Smoobu sells these nights.
- **1455876748739910219 returns HTTP 200** ("Fantastic 2 bed Flat with amazing view in Barking", 07:01:41Z). It is still P04's only live Airbnb listing.
- **1455 is still on sale over both booked windows.** Every price is the same to the penny as on 22-28 Dec, at both 2 and 4 guests. Prices include cleaning (fee NOT CHECKED):

  | Stay | 4 guests | 2 guests | 28 Dec | Smoobu 3562176 |
  |---|---|---|---|---|
  | **2-5 Jan** | £599.41 (06:59:19Z) | £599.41 (06:59:47Z) | £599.41 | 2-3 Jan booked |
  | **2-4 Jan** | £451.77 (06:59:22Z) | £451.77 (06:59:49Z) | £451.77 | booked |
  | **3-5 Jan** | £419.64 (06:59:24Z) | £419.64 (06:59:52Z) | £419.64 | 3 Jan booked |
  | **15-18 Jan** | £543.57 (06:59:27Z) | £543.57 (06:59:55Z) | £543.57 | booked |
  | **14-17 Jan** | £542.80 (06:59:30Z) | £542.80 (06:59:57Z) | £542.80 | 15-16 Jan booked |
  | **15-17 Jan** | £402.81 (06:59:33Z) | £402.81 (07:00:00Z) | £402.81 | booked |
  | **16-18 Jan** | £404.34 (06:59:36Z) | £404.34 (07:00:03Z) | £404.34 | booked |
  | **17-20 Jan** | £539.75 (06:59:38Z) | £539.75 (07:00:05Z) | £539.75 | 17 Jan booked |
  | 4-7 Jan (open) | £561.16 (06:59:41Z) | £561.16 (07:00:08Z) | £561.16 | £343 |
  | 12-15 Jan (open) | £545.10 (06:59:44Z) | £545.10 (07:00:11Z) | £545.10 | £361 |

- **Correction to the brief's wording.** In Smoobu, booked 2-3 Jan are the last two nights of the Airbnb stay that runs **27 Dec-4 Jan**, and that guest is already in residence. They are not a separate arrival. If 1455 sells 2-4 Jan, two parties are booked into the flat on the night of 2 Jan, **4 days from now**.
  - 1455 does not offer 30 Dec-2 Jan, 31 Dec-3 Jan or 1-4 Jan (not returned, 07:03:45Z-07:03:51Z), so it is closed up to 1 Jan and open from 2 Jan. Why it is closed up to 1 Jan: NOT CHECKED.
- **Checkout: NOT RUN, so NOT VERIFIED.** The evidence is search-card availability plus a room page that loads (HTTP 200). The room page HTML carries no price or availability data (it loads client-side).
- 1455 still sells **2-night stays** against the P04 minimum of 3 (policy: never fewer than 3).
- Settings (unchanged):
  1. Airbnb 1455876748739910219 > Calendar: block 2-4 Jan and 15-18 Jan today.
  2. Airbnb hosting dashboard > Listings: find out why 1657859794156786222 is gone. If it was unlisted by mistake, relist it and confirm the Smoobu Channel Manager link to 3562176.
  3. Then unlist 1455 or map it to 3562176.

### 4. Hidden Airbnb layers (a-airbnb-rules), day 61: ledger unchanged

- No new booking, so the ledger stays at **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16 post-21 Oct Airbnb bookings below policy.**
- Today's cards (ratio = room after visible discounts / Smoobu) show the same pattern as on 27-28 Dec:
  - **All nights within 28 days: 0.765.** P05 4-7 / 24-27 Jan; P06 4-7 / 9-13 / 21-24 Jan; P12 10-13 Jan; P13 both 3-6 Jan; P20 3-6 / 3-7 / 22-25 Jan.
  - Some cards show a "Last-minute discount" line and some do not. Both land on 0.765.
  - **Straddling 28 days:** P13 both 25-28 Jan 0.811; P20 25-28 Jan 0.812; P05 24-28 Jan (4 guests) 0.800.
  - **Lead 29+: 0.900**: P06 27-30 Jan; P20 15-19 / 18-22 Feb.
  - **Special offer flats: 0.720**: SEG (all 10 stays), EW19 30-31 Dec.
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules.
  - Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%. Keep the visible weekly and monthly discounts.
  - P05 long-stay 10% from 5 nights (t-p05-los): keep and record, or 0%.
  - **Read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns first. Change nothing until they are read.**

### 5. Eagle Wharf 0.68 long stays (t-ew-longstay-1812)

- No new EW booking. Both stays are unchanged and their payouts are fixed:
  - EW13 4 Jan-8 Feb (35 n, £4,251.36 room): **-£750.24 exact**.
  - EW19 31 Dec-21 Feb (52 n, £6,704.80): **-£1,183.20 estimate**.
- **EW19 arrives in 2 days and EW13 in 6.** No action changes these two stays now. The rule matters only for the next long stay.
- EW19 30 Dec, the orphan night before the long stay: open at min 1, £338 in Smoobu, Airbnb **£243.36 (0.720)** (06:58:36Z, 07:01:07Z).
- EW13 3 Jan is still blocked (not returned, 06:58:33Z; Smoobu unavailable). EW13 28 Dec: lost (§ "What changed", item 4).
- Settings: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules (no last-minute layer on 28+ night stays). PriceLabs 3593000 / 3593001 minimum 150 -> 165.

### 6. P13 Monthly 25% on both listings (t-p13-monthly25-0512), ninth day on 3090701

| Listing | Stay (lead) | Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|---|
| 3064856 (1571600691689064213) | 3-31 Jan (5) | £4,383 | -£1,095.75 (25.0%) | £3,287.25 (0.750) | **-£219.15** |
| 3090701 (1587576514709814818) | 3-31 Jan (5) | £4,654 | -£1,163.50 (25.0%) | £3,490.50 (0.750) | **-£232.70** |
| 3064856 | 4 Jan-1 Feb (6) | £4,416 | -£1,104.00 (25.0%) | £3,312.00 | -£220.80 |
| 3090701 | 4 Jan-1 Feb (6) | £4,655 | -£1,163.75 (25.0%) | £3,491.25 | -£232.75 |

- Airbnb also funds "monthly stay savings" on the guest side (-£106.55 / -£112.86 on 3-31 Jan). Sources: p13n_01-03_01-31 at 06:58:58Z and p13n_01-04_02-01 at 07:01:04Z.
- P13 is one flat, so the cost is about £219-£233 per 28-night stay. None is on the books.
- Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 25% -> 20%.
- **Related (t-p13-parent-2712, twin rule in policy): 17 open nights in 13-27 Jan and 27-28 Feb carry the same Smoobu price on both twins** (18 yesterday). Airbnb now shows **identical cards on both listings for 25-28 Jan: £548.79 (3 x £182.93)** (06:59:03Z). Yesterday they were distinct (£500 / £493). Policy warns that Airbnb blocks twins with identical prices as duplicates. Give 3090701 its own DSO rows, slightly apart.

### 7. Discount stacking seen (29 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, all nights within 28 days | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P05, P06, P12, P13 x2, P20) |
| Airbnb synced, straddling 28 days | hidden 0.9 + 15% on nights at lead 28 or less | 0.800-0.812 |
| Airbnb synced, lead 29+ | hidden 0.9 (no line) | **0.900** (P06, P20) |
| Airbnb P13, 28 n | **Monthly 25% on both**, plus Airbnb-funded savings | 0.750 host side |
| Airbnb SEG / EW19 | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb paid, P05 18-24 Apr (carried) | 0.9 x 0.85 (layers NOT CHECKED) | 0.765 |
| Airbnb paid, EW long stays (carried) | 20% + extra 15% (estimate) | 0.680 |
| Airbnb 1455 (unsynced) | own static prices; Last-minute line on some stays | not comparable (includes cleaning) |
| Booking.com paid, P20 22-28 Feb / SEG 29 Dec-2 Jan / P06 13-21 Jan / P11 1-7 Feb (carried) | +15% markup, then stacked promotions (which: NOT CHECKED) | 0.754 / 0.713 / 0.642 / 0.844 |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF 07:01:58Z) |

### 8. Parity table

- Expected = Smoobu x (1 + markup) x (1 - channel discount) x policy stay discount. Airbnb markup is 0%. Booking.com Standard = ceil(Smoobu x 1.15).
- Displayed = room after visible discounts, before taxes, excluding cleaning, host side.
- Source = the matching row in `data/snapshots/2026-12-29/channel_checks.csv` (URL + timestamp) unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **SEG** | Airbnb | **2-23 Jan, 21 n (4)** | 4 | £5,303 | £5,303 (weekly not shown) | **£3,818.16** | -28.0% | FLAG | se4_01-02_01-23 07:00:42Z |
| **SEG** | Airbnb | 3-24 Jan, 21 n (5) | 4 | £5,202 | £5,202 | £3,745.44 | -28.0% | FLAG (below cancelled £3,828.68) | se4_01-03_01-24 07:01:15Z |
| SEG | Airbnb | 2-6 / 3-7 / 3-10 / 9-13 / 10-16 / 17-24 / 19-23 / 24-28 Jan | 4 | £1,165 / £1,042 / £1,783 / £928 / £1,423 / £1,736 / £1,002 / £911 | same | £838.80 / £750.24 / £1,283.76 / £668.16 / £1,024.56 / £1,249.92 / £721.44 / £655.92 | -28.0% x8 | FLAG | se4_* 06:58:16Z-07:00:45Z |
| SEG | Airbnb | 2-4 Jan | 4 | min 3 | not for sale | not returned | - | OK (min stay as set) | se4_01-02_01-04 07:00:37Z |
| SEG | Booking.com | 3-7 Jan | 2 | £1,042 | Standard £1,200 | NOT CHECKED: AWS WAF challenge 07:01:58Z | - | - | - |
| **P04 synced 1657** | Airbnb | 2-5 / 4-7 / 12-15 / 15-18 / 19-22 Jan | 2 | £364 booked / £343 / £361 / booked / open | same | **not returned; room page HTTP 410** | - | **FLAG: listing gone (day 2)** | p04x_* 06:59:11Z-07:01:12Z; room page 07:01:38Z |
| **P04 unsynced 1455** | Airbnb | **2-5 / 2-4 / 3-5 Jan** | 2 and 4 | **booked** (£364 / £250 / £237) | not for sale | **£599.41 / £451.77 / £419.64 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 06:59:19Z-06:59:52Z |
| **P04 unsynced 1455** | Airbnb | **15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan** | 2 and 4 | **booked 15-17 Jan** | not for sale | **£543.57 / £542.80 / £402.81 / £404.34 / £539.75 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 06:59:27Z-07:00:05Z |
| P04 unsynced 1455 | Airbnb | 4-7 / 12-15 Jan | 2 and 4 | £343 / £361 | not synced | £561.16 / £545.10 incl. cleaning | n/a | FLAG (only live P04 listing) | p04t*_01-04_01-07, p04t*_01-12_01-15 |
| P04 unsynced 1455 | Airbnb | 30 Dec-2 Jan / 31 Dec-3 Jan / 1-4 Jan | 2 | booked | not for sale | not returned | - | OK | p04t2_12-30_01-02 etc. 07:03:45Z-07:03:51Z |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (5) | 4 | £4,383 | £3,506.40 | £3,287.25 host side | **-6.25% (-£219.15)** | FLAG | p13n_01-03_01-31 06:58:58Z |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (5) | 4 | £4,654 | £3,723.20 | £3,490.50 host side | **-6.25% (-£232.70)** | FLAG | p13n_01-03_01-31 06:58:58Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 Jan (5) | 4 | £415 / £499 | same | £317.47 / £381.73 | -23.5% x2 | FLAG | p13n_01-03_01-06 06:59:00Z |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (27) | 4 | £492 / £492 | same | £398.79 / £398.79 | -18.9% x2 | FLAG (+ identical twins) | p13n_01-25_01-28 06:59:03Z |
| P20 | Airbnb | 3-6 / 3-7 / 22-25 Jan / 25-28 Jan | 2 | £633 / £835 / £695 / £672 | same | £484.24 / £638.77 / £531.68 / £545.39 | -23.5% x3 / -18.8% | FLAG | p20_* 06:58:47Z-06:58:55Z |
| P20 | Airbnb | 15-19 / 18-22 Feb (48 / 51) | 2 | £953 / £999 | same | £857.70 / £899.10 | -10.0% x2 | FLAG | p20_02-15_02-19, p20_02-18_02-22 07:00:51Z / 07:00:54Z |
| P20 | Airbnb | 17-22 Jan / 16-19 Jan / 22-28 Feb | 2 | booked / 17 Jan booked / booked | not for sale | not returned | - | OK (closed) | p20_01-17_01-22, p20_01-16_01-19, p20_02-22_02-28 |
| P05 | Airbnb | 4-7 Jan (6) / 24-27 Jan (26) | 6 | £924 / £1,039 | same | £706.85 / £794.82 | -23.5% x2 | FLAG | p05_01-04_01-07 06:59:06Z, p05_01-24_01-27 06:59:08Z |
| P05 | Airbnb | 24-28 Jan (26) | 4 | £1,397 | same | £1,117.02 | -20.0% | FLAG | se4_01-24_01-28 06:58:30Z |
| P05 | Airbnb | 14-18 / 18-24 / 24-28 Apr | 6 | min 5 / booked / min 5 | not for sale | not returned | - | OK | p05_04-* 07:00:56Z-07:01:01Z |
| EW19 | Airbnb | 30-31 Dec (1) | 2 | £338 (min 1) | same | £243.36 | -28.0% | FLAG | ew2_12-30_12-31 06:58:36Z |
| EW13 | Airbnb | 3-4 Jan | 2 | blocked | not for sale | not returned | - | OK (blocked 27 Dec) | ew2_01-03_01-04 06:58:33Z |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu reservations 06:57:42Z |
| P06 | Airbnb | 4-7 / 9-13 / 21-24 Jan / 27-30 Jan | 2 | £644 / £829 / £815 / £704 | (policy block) | £492.65 / £634.18 / £623.47 / £633.60 | -23.5% x3 / -10.0% | numbers only | p06w_* 07:00:14Z-07:00:34Z |
| P06 | Airbnb | 13-21 / 13-16 / 15-19 / 18-21 Jan | 2 | booked | not for sale | not returned | - | OK (closed) | p06w_01-13_* / 01-15_* / 01-18_* |
| P12 | Airbnb | 10-13 Jan (12) | 2 | £593 | numbers only (a-p12-handback-0412) | £453.63 | -23.5% | numbers only | p12_01-10_01-13 06:58:38Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:01:58Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403, 07:01:58Z) / not live / no URL | - | - | - |

**Realised since yesterday:**
- **EW13 28 Dec: one night lost** (£229 list, unsellable at min 2).
- No booking, so the ledger is unchanged.

The open-card gaps overlap, so do not add them. The largest are:
- SEG 2-23 Jan £1,484.84 (21 n)
- SEG 3-10 Jan £499.24
- P13 monthly about £219-£233 (one flat)
- P20 3-7 Jan £196.23
- P06 9-13 Jan £194.82 (numbers only)

### 9. Net to owner per £100 Smoobu base (`channel_economics`)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Booking.com paid, P20 22-28 Feb / SEG 29 Dec-2 Jan / P06 13-21 Jan / P11 1-7 Feb (carried) | £75.45 / £71.33 / £64.19 / £84.38 | £64.13 / £60.63 / £52.64 / £71.72 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.765 / 0.720 (today's cards) | £90.00 / £76.50 / £72.00 | £76.05 / £64.64 / £60.84 |
| Airbnb paid, EW long stays (0.680, carried) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` is identical to 28 Dec and `warnings` is empty. In the model, Booking.com nets more than Airbnb (£97.75 vs £84.50).
- **In paid data it does not.** The latest Booking.com stay (P20 22-28 Feb) nets £64.13 against £76.05 on today's Airbnb 0.900 card for the same lead. No new Booking.com booking, so this is unchanged.
- **"Direct is the cheapest guest price" fails.** Every Airbnb card (0.720-0.900) and every paid Booking.com stay (0.642-0.844) is at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct: NOT CHECKED.

### 10. Fees and min stay

- **Cleaning reconciles on every card**: P05 £195; P06 £129; P12 £150; P13 / P20 / EW £150. With those fees the ratios land exactly on 0.720 / 0.765 / 0.900.
  - **SEG Airbnb is still £165 (+£15; t-seg-fee-1312, day 17).**
  - 1455 fee and displayed Booking.com fees: NOT CHECKED.
- **Displayed min stay matches Smoobu on every date tested.**
  - SEG 2 Jan min 3: 2-4 not offered, 2-6 offered.
  - P05 14 Apr and 24 Apr min 5: 4-night stays not offered.
  - EW19 30 Dec min 1: offered.
  - **Exception: 1455 sells 2-night stays** against the P04 minimum of 3.
- P20 16 Jan: min 1 at **£299** (was £303), still above both neighbours (15 Jan £230 booked, 17 Jan £213 booked). Who set it and why: pricelabs section.
- Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED (WAF).

### 11. Airbnb bookings made 16-29 Dec vs 2-15 Dec

- Basis: Smoobu, channel Airbnb, by created date. Room = `total_gbp` (`basePrice`). There was no Airbnb cancellation in either window.
- Mapped flats come from `reservations.csv`. EW comes from Smoobu: price minus £150 cleaning minus extra-guest fee (EW19 22-30 Dec £240).
- 1455 is excluded because its bookings are not in Smoobu (NOT CHECKED).

| Ref | Last 14 (16-29 Dec): bookings / nights / £ / £ per night | Prior 14 (2-15 Dec) |
|---|---|---|
| P04 | 2 / 6 / £630.35 / £105.06 | 0 |
| **P05** | **2 / 15 / £6,677.91 / £445.19** | 2 / 14 / £3,404.88 / £243.21 |
| P06 (policy block) | 0 | 1 / 8 / £2,085.00 / £260.63 |
| P13 | 0 | 1 / 7 / £773.06 / £110.44 |
| P20 | 1 / 5 / £868.70 / £173.74 | 2 / 15 / £2,115.20 / £141.01 |
| **Portfolio (mapped)** | **5 / 26 / £8,176.96 / £314.50** | **6 / 44 / £8,378.14 / £190.41** |
| Mapped excl. P05 | 3 / 11 / £1,499.05 / £136.28 | 4 / 30 / £4,973.26 / £165.78 |
| SEG | 0 | 0 |
| EW13 + EW19 | 2 / 87 / £10,956.16 / £125.93 | 4 / 24 / £3,696.12 / £154.01 |
| All incl. EW | 7 / 113 / £19,133.12 / £169.32 | 10 / 68 / £12,074.26 / £177.56 |

- **No new booking, so every move comes from the windows rolling one day:**
  - P20 8-16 Jan (made 15 Dec) moved from the last window into the prior one.
  - The prior window lost EW13 29 Dec-3 Jan (made 1 Dec).
- **Mapped: count 5 vs 6, nights 26 vs 44 (-40.9%), paid per night +65.2%.** The per-night rise is all mix: two April P05 stays.
- **Excluding P05: -17.8% per night (£136.28 vs £165.78).** All flats including EW: -4.6% per night.
- Paid vs policy, last 14 days: every booking is below policy (unchanged list):
  - P05 18-24 Apr -£878.21
  - P05 29 Apr-8 May -£673.98
  - P20 17-22 Jan -£153.30
  - P04 21-24 Dec -£105.52
  - P04 15-18 Jan -£88.13
  - EW13 -£750.24
  - EW19 -£1,183.20 (est.)
- a-airbnb-rules ledger, day 61: **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16** (same as yesterday).

### Issues ordered by £ impact

1. **Critical: hidden Airbnb layers, day 61 (a-airbnb-rules).** Ledger **£7,786.48 confirmed / £10,385.34 including estimates; 15 of 16 below policy** (no new booking). Every synced card today is still 0.765 within 28 days and 0.900 beyond.
   - Settings: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%.
   - Read the P05 18-24 Apr and P20 17-22 Jan breakdowns first.
2. **Critical: P04 (t-p04-1657gone-2812, t-p04-doublebook, day 60).** Synced 1657 still returns HTTP 410 (07:01:38Z) and is in none of 28 P04 searches. Unsynced 1455 (HTTP 200) still sells booked 2-3 Jan and 15-17 Jan at unchanged prices: £599.41 / £451.77 / £419.64 and £543.57 / £542.80 / £402.81 / £404.34 / £539.75 (06:59:19Z-07:00:05Z).
   - Booked 2-3 Jan are the last nights of the in-house 27 Dec-4 Jan stay. A 1455 sale would collide with it on the night of 2 Jan, in 4 days.
   - Checkout: NOT VERIFIED (not run).
   - Settings: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan and 15-18 Jan today. Then Airbnb > Listings: why is 1657859794156786222 gone? Relist it and confirm its Smoobu link to 3562176. Then unlist 1455 or map it.
3. **High: SEG 2-23 Jan is open on Airbnb at 0.720, and the card is now below the cancelled booking.** The 21-night card is £3,818.16 on Smoobu £5,303. The 3-24 Jan card is £3,745.44, which is £83.24 below the cancelled stay's £3,828.68 room.
   - Smoobu and PriceLabs `price` = £5,303, down from £5,490, after Reyhan's 27 Dec -5% reached Smoobu at 08:16Z on 28 Dec.
   - Setting: PriceLabs 3588993 > Date-specific overrides 2-30 Jan: revert to the pre-save DSOs (t-seg-cancel-2712 / a-reyhan-2812, "confirm or revert" to Corentin). Keep the Airbnb 20% Special offer (as asked). Add nothing.
   - Booking.com / Vrbo: NOT CHECKED.
4. **High: EW long stays at 0.68 (t-ew-longstay-1812)**: -£750.24 exact / -£1,183.20 estimate, fixed; EW19 arrives in 2 days, EW13 in 6.
   - **EW13 28 Dec was lost** (unsellable at min 2).
   - Settings: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules; PriceLabs 3593000 / 3593001 minimum 150 -> 165.
5. **High: P13 Monthly 25% on both (t-p13-monthly25-0512), ninth day on 3090701**: -£219.15 / -£232.70 per 3-31 Jan stay (one flat).
   - Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.
   - Also: **the twins now show identical Airbnb cards (25-28 Jan £548.79 each)**, and 17 open nights carry identical Smoobu prices (t-p13-parent-2712). Give 3090701 its own DSOs.
6. **Medium: Booking.com nets below Airbnb in paid data** (P20 22-28 Feb £64.13 vs £76.05 per £100; carried). Numbers only (policy keeps the promotions). Open the reservation in the extranet to see the stack (a-p11-bcom-stack).
7. **Medium: `rate_leak_next_30` P11 -23.6% -> -19.7% is not a gain.** It comes from the window roll plus a -£47 PriceLabs `booked_price` cut on nights already sold (30 Dec-2 Jan). No line moved because of a booking.

```json
{"findings":[
{"ref":"Portfolio (a-airbnb-rules)","severity":"critical","finding":"Day 61: no new Airbnb booking, so the ledger is unchanged at £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy. Today's synced cards are still 0.765 of Smoobu within 28 days (P05, P06, P12, P13 x2, P20), 0.800-0.812 straddling and 0.900 at lead 29+; remove the hidden -10%, last-minute 15% and early-bird 15% in Smoobu Airbnb Default pricing rules after reading the P05 18-24 Apr and P20 17-22 Jan breakdowns","source":"data/snapshots/2026-12-29/channel_checks.csv (airbnb.co.uk searches 2026-12-29T06:58:16Z-07:01:15Z); Smoobu rates 06:57:41Z; Smoobu reservations modifiedFrom 28 Dec (2 records, both unchanged)"},
{"ref":"P04","severity":"critical","finding":"Synced Airbnb 1657859794156786222 still HTTP 410 (second day) and in 0 of 28 P04 searches; unsynced 1455876748739910219 (HTTP 200) still on sale over booked 2-3 Jan (2-5 £599.41, 2-4 £451.77, 3-5 £419.64) and 15-17 Jan (15-18 £543.57, 14-17 £542.80, 15-17 £402.81, 16-18 £404.34, 17-20 £539.75), incl. cleaning, 2 and 4 guests, unchanged to the penny since 22 Dec; 2-3 Jan are the last nights of the in-house 27 Dec-4 Jan stay, so a sale collides on the night of 2 Jan (4 days); 1455 closed 30 Dec-1 Jan; sells 2-night stays vs P04 min 3; checkout not run = NOT VERIFIED","source":"airbnb.co.uk/rooms/1657859794156786222 HTTP 410 2026-12-29T07:01:38Z; /rooms/1455876748739910219 HTTP 200 07:01:41Z; searches p04t4_*/p04t2_* 06:59:19Z-07:00:11Z, p04x_* 06:59:11Z-07:01:12Z, p04t2_12-30/12-31/01-01 07:03:45Z-07:03:51Z; Smoobu reservations 06:57:42Z"},
{"ref":"SEG (3588993)","severity":"high","finding":"2-23 Jan unsold and open: Smoobu = PriceLabs price £5,303 (was £5,490; user_price still £5,490, uncustomized £5,344), min 3; Airbnb 0.720 on all 10 stays, 21-night card £3,818.16; 3-24 Jan card £3,745.44 is now £83.24 below the cancelled stay's £3,828.68 room, after Reyhan's 27 Dec -5% reached Smoobu (28 Dec 08:16Z): revert to pre-save DSOs (confirm or revert); Booking.com expected Standard 3-6 Jan £311/£304/£291/£294 NOT CHECKED (WAF)","source":"PriceLabs get_listing_prices 3588993 refresh 2026-12-28T08:16:14Z; Smoobu rates 2026-12-29T06:57:41Z; se4_* 06:58:16Z-07:01:15Z"},
{"ref":"EW13 / EW19 (unmapped)","severity":"high","finding":"Long stays fixed at 0.68: EW13 -£750.24 exact (arrives in 6 days), EW19 -£1,183.20 est. (arrives in 2 days); EW13 28 Dec lost unsold at min 2; EW19 30 Dec orphan open min 1 at £243.36 (0.720 of £338)","source":"Smoobu reservations 2026-12-29T06:57:42Z; ew2_12-30_12-31 06:58:36Z"},
{"ref":"P13","severity":"high","finding":"Airbnb Monthly 25% on both listings (ninth day on 3090701): 3-31 Jan -£219.15 (3064856) / -£232.70 (3090701) vs policy 20%; twins now show identical Airbnb cards 25-28 Jan (£548.79 each) and 17 open nights carry identical Smoobu prices (duplicate risk per policy)","source":"p13n_01-03_01-31 2026-12-29T06:58:58Z, p13n_01-04_02-01 07:01:04Z, p13n_01-25_01-28 06:59:03Z; Smoobu rates 06:57:41Z"},
{"ref":"P11 (rate_leak_next_30)","severity":"medium","finding":"rate_leak -23.6% -> -19.7% is not a gain: window roll plus PriceLabs cutting booked_price on sold nights 30 Dec-2 Jan by £47; no booking. P04 -9.7%, P05 -12.5%, P06 -45.5%, P20 -29.3% are roll / reference moves only","source":"reports/2026-12-29/kpi_pack.json; data/snapshots/2026-12-28 and 2026-12-29 prices.csv"},
{"ref":"Portfolio (channel_economics)","severity":"medium","finding":"Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100; warnings empty); in paid data Booking.com nets below Airbnb (P20 22-28 Feb £64.13 vs £76.05 Airbnb 0.900 card) and Direct is not the cheapest; Vrbo +8% / Direct -10% are unconfirmed defaults","source":"reports/2026-12-29/kpi_pack.json; rm/config.py CHANNELS; Smoobu reservations"}
],
"gaps":["Booking.com displayed prices, plan minimums and promotion stacks: NOT CHECKED (AWS WAF HTTP 202, 2026-12-29T07:01:58Z)","Vrbo: NOT CHECKED (proxy 403, 07:01:58Z); Agoda not live; Direct no URL; same-date ordering untested","Vrbo +8% / Direct -10% unconfirmed defaults","Why 1657859794156786222 returns 410: NOT CHECKED","1455 checkout, cleaning fee and bookings: NOT VERIFIED / not in Smoobu","Why 1455 is closed 30 Dec-1 Jan but open 2-3 Jan: NOT CHECKED","Airbnb breakdowns of P05 18-24 Apr and P20 17-22 Jan: NOT CHECKED","SEG 3-24 Jan cancellation fee or payout: NOT CHECKED","EW19 long-stay leak is an estimate"]}
```

Data gaps:
- Booking.com displayed prices, plan minimums and promotion stacks (SEG 2-23 Jan, P20 22-28 Feb): NOT CHECKED (AWS WAF challenge, HTTP 202, 07:01:58Z).
- Vrbo: NOT CHECKED (proxy 403, 07:01:58Z). Agoda: not live. Direct: no URL. So the same-date ordering (direct cheapest) cannot be tested.
- Vrbo +8% and Direct -10% markups are config defaults that Corentin has not confirmed.
- Why Airbnb 1657859794156786222 returns 410 (unlisted, snoozed or removed, and by whom): NOT CHECKED.
- 1455: checkout and cleaning fee NOT VERIFIED (not run). Its bookings are not in Smoobu. Why it is closed 30 Dec-1 Jan but open from 2 Jan: NOT CHECKED.
- Airbnb price breakdowns of P05 18-24 Apr and P20 17-22 Jan: NOT CHECKED.
- SEG 3-24 Jan cancellation fee or payout: NOT CHECKED.
- Why PriceLabs SEG `user_price` (£5,490) differs from the pushed `price` (£5,303): left to the pricelabs section.
- EW19 long-stay leak is an estimate (no PriceLabs price at booking).
