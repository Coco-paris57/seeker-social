## Channel parity

Run date D = 2026-12-25 (Friday, Christmas Day, GMT). I read `data/policy.json` first. I do not re-raise what it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), the Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block), P14 (special setup) and P12 (handback) are reported as numbers only.

**Sources (all read-only)**
- **Smoobu GET**: `/api/rates` for 18 apartments, 25 Dec 2026-10 May 2027, at **2026-12-25T06:58:05Z**. `/api/reservations` `modifiedFrom` 24 Dec at **06:58:06Z** returned 5 records. All reservations Sep 2026-Jun 2027 (341) at **06:58:06Z**, diffed against the 24 Dec pull. I also read `priceElements` for the two new bookings. I used amounts, dates, types and field names only: no guest fields, no reservation ids, no guest counts.
- **PriceLabs**: two calls, one at a time.
  - `get_listing_prices` for 3166592, 28 Apr-8 May 2027: `last_refreshed_at` 24 Dec 07:24:08Z.
  - `get_user_logs` (listing) for 3588993, 3288517, 3593000, 3562176, 3166592, 3064856 and 3090701, 24-25 Dec: **4 entries, all Reyhan, 24 Dec 14:58:54Z-15:01:59Z, from one IP address.**
  - Push times come from `data/snapshots/2026-12-25/raw/listing_data.json`; P04 and P05 prices from `raw/prices_3562176.json`.
- **Live Airbnb**: public airbnb.co.uk map searches (curl), **07:00:33Z-07:03:12Z**, 58 searches, none blocked. I also loaded two public room pages for 1455 (2-5 and 15-18 Jan, 2 adults) at **07:04:27Z / 07:04:30Z**. "Room" means the first price line minus cleaning, after visible discounts, before taxes.
- **`channel_checks.csv`**: I created `data/snapshots/2026-12-25/channel_checks.csv` with **57 Airbnb rows** (under `flock .channel_checks.csv.lock`). Date = check-in. Each source holds the URL, timestamp, stay, search guests, card lines and the Smoobu stay total. Cleaning is excluded on every row except 1455, whose fee is NOT CHECKED, so its rows include cleaning.
- **Booking.com live: NOT CHECKED.** One plain search at **07:04:19Z** returned an AWS WAF challenge (HTTP 202). I did not retry and used no other route.
- **Vrbo: NOT CHECKED** (the session proxy refused www.vrbo.com with a 403 at 07:04:19Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/s/091863761857/scratchpad/channel25/` (`air/*.json`, `room/*.html`, `smoobu_*.json`, `calc_rows.json`, `run1.txt`). Scripts: `/tmp/claude-0/s/091863761857/scratchpad/channel25s/`.)

**What changed since 24 Dec**
- **Two new Airbnb bookings, both created 24 Dec. They are the first bookings since 21 Dec.**
  - P04 15-18 Jan: created 11:42 Smoobu clock.
  - P05 29 Apr-8 May: created 14:13.
  - **Both are below PriceLabs minus the policy stay discounts** (§1): P04 0.765 (-£88.13) and P05 0.7225 (-£673.98).
  - No cancellation. The other three modified records (P04 24-27 Dec, P06 27 Dec-4 Jan, P20 8-16 Jan) have a new `modifiedAt` and unchanged prices.
  - No new record on Scott Ellis, EW13 or EW19.
- **`total_gbp` is the room only.** In `reservations.csv` it is Smoobu `basePrice`. For P04, the Smoobu `price` of £428.87 = room £286.87 + cleaning £142.00, and the commission of £66.48 is 15.5% of £428.87. The P04 room is therefore **£95.62 per night**, not about £145. It is a leak, and it is sized in §1.
- **1455 still sells booked 2-3 Jan (day 56), and now also sells the new booked 15-17 Jan** (§5).
- **Reyhan's 24 Dec saves** (PriceLabs log), each followed by a push in wave (b) 18-27 s later. So wave (b) had a save behind P06, SEG and EW13.
  - 14:58:54Z: P06 24-25 Dec -10% -> **-18%**, min 2.
  - 15:00:19Z / 15:00:26Z: SEG 29 Dec -5% -> **-8%** (min 4) and 30 Dec -5% -> **-8%** (min 3).
  - 15:01:59Z: EW13 24-26 Dec -8% -> **-12%, min 3 kept** (the fourth min-3 save; the ask was min 2).
- **Scott Ellis Smoobu 29 Dec-2 Jan: £2,821 -> £2,738**, nightly 608/599/579/525/510 -> 580/527/592/526/513. The Special offer 20% is still on: the card is **£1,971.36, -£766.64 vs Smoobu** (day 34).
- **P06 4-30 Jan is now priced by PriceLabs, and cut.**
  - PriceLabs shows those nights open (occupancy 0, not booked) and 31 Jan Blocked.
  - The Smoobu list fell **£7,738 -> £5,642 (-£2,096, 27 n)**. 12 of the 27 nights sit at the £200 minimum.
  - There is no January save in the log, so this is the engine reacting to the calendar change.
  - Airbnb 4-30 Jan (26 n) shows **£4,127.92 room (0.765)**. Numbers only (policy block).
- **Hidden layers re-confirmed on every synced card (§1).** The new data point is the **P05 long-lead booking at 0.7225**: the hidden 0.9 is not in it, and a second 15% is.
- **P13 Monthly is still 25% on both listings** (fifth day on 3090701). There is no P13 save in the log.
- **`rate_leak_next_30` "improved" on P04, P06 and P11 with no booking in the window** (§9). PriceLabs lowered `booked_price` on already-booked nights (45 of 51 window nights moved). PriceLabs has **not yet registered the new P04 15-17 Jan booking** (`booking_status` blank), so that booking is not in the leak line.

### 1. Hidden Airbnb layers (a-airbnb-rules), day 57: the two new bookings

| Booking (lead at booking) | Smoobu / PriceLabs at booking | Policy stay discount | Expected room | Paid room (`basePrice`) | Paid / Smoobu | vs policy |
|---|---|---|---|---|---|---|
| **P04 3562176 15-18 Jan, 3 n (22)** | £375 (126 / 126 / 123) | 0% | £375.00 | **£286.87** (£95.62/n) | **0.7650** | **-£88.13 (-23.5%)** |
| **P05 3166592 29 Apr-8 May, 9 n (126)** | £5,286 (546 / 599 / 602 / 596 / 554 / 562 / 588 / 599 / 640) | 15% weekly | £4,493.10 | **£3,819.12** (£424.35/n) | **0.7225** | **-£673.98 (-15.0%)** |

- **Price at booking.** P04 was last pushed 24 Dec 07:17:51Z and P05 at 07:24:09Z, both before their bookings (11:42 and 14:13), and neither has been pushed since. So today's Smoobu rates (06:58:05Z) are the rates in force when each booking was made.
  - For P05 this is confirmed by `get_listing_prices`: `price` equals Smoobu on all 9 nights, `last_refreshed_at` 07:24:08Z.
  - For P04, our 24 Dec 06:57Z read showed 124/124/122, before the 07:17:51Z push.
- **P04 hidden layers.** 0.765 = the hidden 0.9 x Last-minute 15% (all nights inside 28 days): 375 x 0.765 = £286.875. This is the same factor as every P04 1657 card today (4-7, 12-15 and 19-22 Jan, all 0.765).
  - Reyhan's January -10% DSO (a-p04-dec-0912) is already inside the £375. PriceLabs `uncustomized_price` for the stay was £440 (149 / 149 / 142).
  - Paid vs uncustomized is 0.652. Of that, the -10% DSO is a PriceLabs decision; the 0.765 is the Smoobu hidden layer.
- **P05 hidden layers.** 0.7225 = 0.85 x 0.85: 5,286 x 0.7225 = £3,819.135 against £3,819.12 paid, so it matches to within per-night rounding.
  - One 15% is the policy weekly discount. **The second 15% at lead 126 is not in policy.** It fits the Smoobu "Early bird -15% at 60+ days" rule on the listing-B rule set (policy `airbnb_smoobu_settings_21oct`).
  - It does not fit the visible 12% early booking (0.85 x 0.88 = 0.748, a-p05-earlybird), the hidden 0.9 (0.85 x 0.9 = 0.765), or the 10% from 5 nights (t-p05-los).
  - Which rule produced it: NOT CHECKED (needs the Airbnb breakdown).
- **Ledger: £5,992.86 -> £6,754.97 confirmed (+£762.11) / £8,591.72 -> £9,353.83 incl. estimates.**
- **Count: 11 of 12 -> 13 of 14 Airbnb bookings made after 21 Oct are below PriceLabs minus the policy stay discounts.**
- Today's cards (ratio = room after visible discounts / Smoobu):
  - **Lead 1-28, all nights inside 28 days: 0.765.** P04 1657 (4-7, 12-15, 19-22 Jan), P05 (29-30 Dec, 4-7 Jan), P06 (4-7 Jan, and 4-30 Jan via the Weekly line), P12 10-13 Jan, P13 both 3-6 Jan, P20 3-6 / 3-7 Jan.
  - **Straddling 28 days: 0.852** on P05 22-25 Jan (lead 28-30). There is no line on the card. 15% applies on the lead-28 night only.
  - **Lead 29+: 0.900.** P05 24-27 Jan, P06 25-28 / 27-30 / 28-31 Jan, P13 both 25-28 Jan, P20 25-28 Jan. There is no line on the card.
  - **Lead 0: 0.850.** P12 25-28 Dec (visible Last-minute line) and P06 25-27 Dec (no line today; yesterday it showed one).
  - **28+ nights: no hidden 0.9, no last-minute** (P13 3-31 Jan, before = 1.000; §4).
  - **26 nights (P06 4-30 Jan): 0.765** = hidden 0.9 x Weekly 15% (visible -£728.48). The Last-minute line is not there, so the guest gets weekly plus hidden, and policy expects only the weekly.
  - **Long lead (126): 0.7225** (P05 booking above). This is the first evidence that past 60 days the hidden 0.9 is replaced by a 15% layer.
- Setting (unchanged): Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%, and keep the visible weekly/monthly discounts.
  - Read these flats first: 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701.
  - Change nothing until they are read.
  - Open the P05 29 Apr-8 May Airbnb breakdown to name the second 15%.

### 2. Eagle Wharf 0.68 long stays (t-ew-longstay-1812)

- There is no new EW booking. EW13 4 Jan-8 Feb (35 n, £4,251.36 room) and EW19 31 Dec-21 Feb (52 n, £6,704.80 room) are unchanged.
- **The leak vs policy is unchanged: -£750.24 exact / -£1,183.20 estimate.** EW19 arrives in 6 days and EW13 in 10, so both payouts are fixed.
- The short EW cards still show no Last-minute line:
  - **0.720** (hidden 0.9 x Special offer 20%) on EW13 27-29 Dec and 3-4 Jan and EW19 30-31 Dec;
  - **0.800** on EW13 25-28 Dec (lead 0).
- The extra 0.85 on the long stays is still not reproduced live (there is no open EW 28-night run). The P05 long-lead booking (§1) shows that the rules do add a second 15% layer, but that is a different rule. **"Last-minute 15% on 28+ nights" stays an estimate.**
- **EW13 3-4 Jan (min 1): Smoobu £204 (was £193), card £146.88: £3.12 under the £150 floor** (yesterday £11.04 under).
- **EW13 Christmas (a-reyhan-2112 / a-eaglewharf-0212).**
  - 24 Dec lapsed unsold and tonight (25 Dec, £205) is unsold.
  - 25-26, 25-27 and 26-28 Dec are not offered (25 and 26 Dec are still min 3).
  - 28-29 Dec is not offered (28 Dec is still min 2).
  - Only 25-28 Dec is offered: £529.60 (0.800).
  - The 15:01:59Z save deepened the cut to -12% and kept min 3.
- Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ nights; open both breakdowns. PriceLabs 3593000: 25-26 Dec min 2, 28 Dec min 1. The -12% goes to Corentin as confirm or revert.

### 3. Scott Ellis Special offer (t-scott-ellis-2011), day 34, and the NYE card

Search guests 4, 07:00:33Z-07:00:44Z. Every card is hidden 0.9 x Special offer 20% = **0.720**. Cleaning is £165 (t-seg-fee-1312, day 13).

| Stay (lead) | Smoobu 25 Dec (24 Dec) | Room after | Gap vs Smoobu (24 Dec) |
|---|---|---|---|
| **29 Dec-3 Jan (4)** | **£2,738 (£2,821)** | **£1,971.36** | **-£766.64** (-£789.88) |
| 29 Dec-2 Jan (4) | £2,225 (£2,311) | £1,602.00 | -£623.00 |
| 30 Dec-3 Jan (5) | £2,158 (£2,213) | £1,553.76 | -£604.24 |
| **NYE 31 Dec-3 Jan (6)** | £1,631 (£1,614) | **£1,174.32** | -£456.68 |
| 1-3 Jan (7) | £1,039 (£1,035) | £748.08 | -£290.92 |

- **The guest pays £59.76 less for 29 Dec-3 Jan than yesterday (£2,031.12 -> £1,971.36), and £219.60 less than on 23 Dec.**
  - 29-30 Dec went -5% -> -8% (15:00Z). 30 Dec fell from £599 to £527.
  - 31 Dec rose £13 with no save (engine).
- There has still been **no Scott Ellis Airbnb booking for 26 days** (last created 29 Nov). The open run starts in 4 days.
- The DSOs and the offer are stacked: a 23 Dec cut and a 24 Dec cut sit on top of the 20% offer. That is the opposite of the open recommendation.
- **To Corentin: confirm or revert** Reyhan's 23 Dec and 24 Dec Scott Ellis DSOs. Revert = t-scott-ellis-2011's one call: 31 Dec +5%, 1 Jan -3%, hold 29-30 Dec and 2 Jan; about £2,879 on the 24 Dec engine (estimate).
- Separately, decide the offer: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer. Do not run a price cut and the offer together.
- Booking.com NYE: NOT CHECKED (WAF 07:04:19Z). For a screenshot, Standard = ceil(Smoobu x 1.15): 29 / 30 / 31 Dec / 1 Jan = **£667 / £607 / £681 / £605** (yesterday £700 / £689 / £666 / £604).

### 4. P13 Monthly discount 25% on both listings (t-p13-monthly25-0512)

| Listing | 3-31 Jan Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|
| 3064856 (1571600691689064213) | £4,720 (was £4,787) | -£1,180.00 (25.0%) | £3,540.00 (0.750) | **-£236.00** |
| 3090701 (1587576514709814818) | £4,838 (was £4,842) | -£1,209.50 (25.0%) | £3,628.50 (0.750) | **-£241.90** |

- The Airbnb-funded "monthly stay savings" (-£114.39 / -£117.13) come on top, on the guest side only.
- P13 is one flat, so this is one exposure of about £240 per 28-night stay, and none is on the books.
- There is no P13 save in the 24-25 Dec log, and who changed 3090701 is not in the data.
- Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.

### 5. Unsynced P04 copy 1455 (t-p04-doublebook), day 56: both booked windows are open on 1455

- Smoobu (06:58:05Z) has P04 3562176 booked 24 Dec-3 Jan, plus the **new booking 15-17 Jan** (nights 15, 16 and 17 unavailable). PriceLabs has not yet registered the 15-17 Jan nights as booked.
- Stay-specific searches centred on 1455 (51.5334, 0.0723; Entire home; 2+ bedrooms; 2 and 4 guests) returned 1455 for both booked windows. Prices include cleaning (fee NOT CHECKED).
  - **2-5 Jan £599.41** (07:01:55Z / 07:02:25Z), **2-4 Jan £451.77** (07:01:57Z / 07:02:27Z) and **3-5 Jan £419.64** (07:02:00Z / 07:02:30Z). These are identical to 22 and 24 Dec, so they do not follow Smoobu. 1-4 Jan was not returned (why: NOT CHECKED).
  - **New booked nights 15-17 Jan:** 15-18 Jan **£543.57** (07:02:06Z / 07:02:35Z); 14-17 Jan **£542.80** (07:02:08Z / 07:02:38Z); 15-17 Jan **£402.81** (07:02:11Z / 07:02:41Z); 16-18 Jan **£404.34** (07:02:13Z / 07:02:43Z); 17-20 Jan **£539.75** (07:02:16Z / 07:02:46Z).
  - **So the 24 Dec Airbnb booking on 1657 did not close 1455.** The same three nights are for sale on the second Barking listing.
- On open dates Barking is listed twice at two prices: 4-7 Jan 1455 £561.16 vs 1657 £461.76, and 12-15 Jan £545.10 vs £423.51 (incl. cleaning, same search).
- 1455 accepts 2-night stays (2-4, 3-5, 15-17 and 16-18 Jan) against the P04 minimum of 3.
- **Bookability through checkout: NOT VERIFIED.** The room pages for 2-5 Jan and 15-18 Jan returned HTTP 200 (07:04:27Z / 07:04:30Z). The 15-18 Jan page source carries "Save £74 with a last-minute discount", but the booking widget renders on the client, so the checkout step was not run.
- Setting: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan and 15-18 Jan today. Then unlist 1455 or map it to 3562176 in Smoobu, so Barking has one calendar.

### 6. P06 4-30 Jan on Airbnb (a-p06-reopen-0912), numbers only

- **Live.**
  - 4-7 Jan: Smoobu £631 -> £482.71 (0.765; yesterday £776 -> £593.64).
  - **4-30 Jan, 26 n: £5,396 -> £4,127.92** (Weekly -£728.48 plus hidden 0.9).
  - 25-28 Jan: £627 -> £564.30 (0.900).
  - 27-30 Jan: £669 -> £602.10.
  - 28-31 Jan: £706 -> £635.40.
  - 10-13 Jan is not offered (10 Jan min 4).
  - Tonight: 25-27 Dec £537 -> £456.45 (0.850, after Reyhan's -18%).
- Smoobu now has 31 Jan Blocked, and PriceLabs now prices 4-30 Jan as open: £5,642 for 27 n, 12 nights at £200. The PriceLabs calendar part of a-p06-reopen-0912 is fixed. Confirming the opening is still open.
- 29-30 Jan are min 4 against the block on 31 Jan, so arrivals on those nights are unsellable.

### 7. Discount stacking seen (25 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb synced, all nights within 28 days | hidden 0.9 + Last-minute 15% (line on some cards) | **0.765** (P04 1657, P05, P06, P12, P13 x2, P20; P04 booking 15-18 Jan) |
| Airbnb synced, 7-27 n within 28 days | hidden 0.9 + Weekly 15% (no Last-minute) | **0.765** (P06 4-30 Jan) |
| Airbnb synced, stay straddling 28 days | hidden 0.9 + 15% on nights at lead 28 or less | **0.852** (P05 22-25 Jan) |
| Airbnb synced, lead 29-60 | hidden 0.9 (no line) | **0.900** (P05, P06 x3, P13 x2, P20) |
| **Airbnb paid, lead 126, 9 n** | Weekly 15% + a second 15% (early bird 60+, inference) | **0.7225** (P05 29 Apr-8 May) |
| Airbnb synced, lead 0 | Last-minute 15% | **0.850** (P06, P12) |
| Airbnb P13 28 n (lead 9) | **Monthly 25% on both** + Airbnb-funded savings | 0.750 host side |
| Airbnb Scott Ellis / EW, lead 2-9 | hidden 0.9 + Special offer 20% (+ Scott Ellis DSOs -8% / -8% / -8% inside Smoobu) | **0.720** |
| Airbnb EW, lead 0 | Special offer 20% | 0.800 |
| Airbnb paid, EW long stays | 20% + extra 15% (estimate) | **0.680** (carried) |
| Airbnb 1455 (unsynced) | own prices; Last-minute line on some stays | 0.98-1.11 x Smoobu incl. cleaning (not comparable) |
| Booking.com paid, P11 1-7 Feb | +15% markup, then stacked promotions (NOT CHECKED which) | **0.844** (0.733 of Standard), carried |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF 07:04:19Z) |

### 8. Parity table

Expected = Smoobu x (1 + channel markup) x (1 - channel discount) x the policy stay discount. Airbnb markup is 0%; Booking.com Standard = ceil(Smoobu x 1.15). Displayed = room after visible discounts, before taxes, excluding cleaning, host side. Source = the matching row in `data/snapshots/2026-12-25/channel_checks.csv` (URL + timestamp), unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P04 booking** | Airbnb paid | 15-18 Jan (22) | - | £375 | £375.00 | **£286.87** | **-23.5%** | FLAG | Smoobu priceElements 06:58Z; raw/prices_3562176.json |
| **P05 booking** | Airbnb paid | 29 Apr-8 May (126) | - | £5,286 | £4,493.10 (weekly) | **£3,819.12** | **-15.0%** | FLAG | Smoobu priceElements; PriceLabs get_listing_prices (refreshed 07:24:08Z) |
| **Scott Ellis** | Airbnb | 29 Dec-3 Jan / 29 Dec-2 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan / 1-3 Jan (4-7) | 4 | £2,738 / £2,225 / £2,158 / £1,631 / £1,039 | same | £1,971.36 / £1,602.00 / £1,553.76 / £1,174.32 / £748.08 | -28.0% x5 | FLAG | se4_* 07:00:33Z-07:00:44Z |
| Scott Ellis | Booking.com | 29 Dec-2 Jan | 2 | £2,225 | Standard £2,560 | NOT CHECKED: AWS WAF challenge 07:04:19Z | - | - | Smoobu rates 06:58:05Z |
| EW13 / EW19 paid | Airbnb | 4 Jan-8 Feb / 31 Dec-21 Feb | - | PL £6,252 / ~£9,860 (18 Dec ref.) | £5,001.60 / ~£7,888.00 | £4,251.36 / £6,704.80 | -15.0% / -15.0% (est.) | FLAG (carried) | Smoobu reservations 06:58:06Z |
| **EW13** | Airbnb | 3-4 Jan (9), 1 n | 2 | £204 | £204 | **£146.88** (< £150 floor) | -28.0% | FLAG | ew2_01-03_01-04 07:01:04Z |
| EW13 | Airbnb | 25-28 Dec (0) / 27-29 Dec (2) | 2 | £662 / £538 | same | £529.60 / £387.36 | -20.0% / -28.0% | FLAG | ew2_12-25_12-28 07:00:53Z, ew2_12-27_12-29 07:00:59Z |
| EW13 | Airbnb | 25-26 / 25-27 / 26-28 / 28-29 Dec | 2 | min 3 / 3 / 3 / 2 | not for sale | not offered | - | OK (min stay as set) | ew2_* 07:00:47Z-07:01:02Z |
| EW19 | Airbnb | 30-31 Dec (5) | 2 | £327 | same | £235.44 | -28.0% | FLAG | ew2_12-30_12-31 07:01:07Z |
| **P05** | Airbnb | 29-30 Dec (4) / 4-7 Jan (10) / 22-25 Jan (28) / 24-27 Jan (30) | 6 | £2,154 / £1,160 / £1,149 / £1,003 | same | £1,647.81 / £887.39 / £979.29 / £902.70 | -23.5% / -23.5% / -14.8% / -10.0% | FLAG | p05_* 07:01:35Z-07:01:44Z |
| **P20** | Airbnb | 3-6 / 3-7 Jan (9) / 25-28 Jan (31) | 2 | £658 / £859 / £598 | same | £503.36 / £657.12 / £538.20 | -23.5% x2 / -10.0% | FLAG | p20_* 07:01:19Z-07:01:25Z |
| P20 | Airbnb | 26-27 Dec | 2 | £576 (blocked) | not for sale | not offered | - | OK (blocked; a-reyhan-0912) | p20_12-26_12-27 07:01:16Z |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (9) | 4 | £4,720 | £3,776.00 | £3,540.00 host side | **-6.25% (-£236.00)** | FLAG | p13n_01-03_01-31 07:01:27Z |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (9) | 4 | £4,838 | £3,870.40 | £3,628.50 host side | **-6.25% (-£241.90)** | FLAG | p13n_01-03_01-31 07:01:27Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 Jan (9) | 4 | £484 / £567 | same | £370.25 / £433.75 | -23.5% x2 | FLAG | p13n_01-03_01-06 07:01:30Z |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (31) | 4 | £537 / £517 | same | £483.30 / £465.30 | -10.0% x2 | FLAG | p13n_01-25_01-28 07:01:33Z |
| P04 1657 | Airbnb | 4-7 / 12-15 / 19-22 Jan (10 / 18 / 25) | 2 and 4 | £418 / £368 / £379 | same | £319.76 / £281.51 / £289.93 | -23.5% x3 | FLAG | p04x_*, p04t*_01-04_01-07, p04t*_01-12_01-15 07:01:46Z-07:02:52Z |
| **P04 unsynced 1455** | Airbnb | **2-5 / 2-4 / 3-5 Jan** | 2 and 4 | **booked** (£455 / £314 / £296) | not for sale | **£599.41 / £451.77 / £419.64 incl. cleaning** | n/a | **FLAG: booked nights on sale** | p04t4_* / p04t2_* 07:01:55Z-07:02:30Z |
| **P04 unsynced 1455** | Airbnb | **15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan** | 2 and 4 | **booked 15-17 Jan** (£375 / £377 / £252 / £249 / £369) | not for sale | **£543.57 / £542.80 / £402.81 / £404.34 / £539.75 incl. cleaning** | n/a | **FLAG: new booking's nights on sale** | p04t4_* / p04t2_* 07:02:06Z-07:02:46Z |
| P04 unsynced 1455 | Airbnb | 4-7 / 12-15 Jan | 2 and 4 | £418 / £368 | not synced | £561.16 / £545.10 incl. cleaning | n/a (fee NOT CHECKED) | FLAG (duplicate listing) | p04t*_01-04_01-07, p04t*_01-12_01-15 |
| P12 | Airbnb | 25-28 Dec (0) / 10-13 Jan (16) | 2 | £769 / £550 | post-handback; policy same | £653.65 / £420.75 | -15.0% / -23.5% | FLAG (+ post-handback) | p12_* 07:01:10Z / 07:01:13Z |
| P06 | Airbnb | 25-27 Dec (0) / 4-7 Jan (10) / 4-30 Jan 26 n (10) / 25-28, 27-30, 28-31 Jan (31-34) | 2 | £537 / £631 / £5,396 / £627, £669, £706 | (policy block) | £456.45 / £482.71 / £4,127.92 / £564.30, £602.10, £635.40 | -15.0% / -23.5% / -10.0% vs weekly / -10.0% x3 | numbers only | p06w_* 07:02:54Z-07:03:12Z |
| P11 | Booking.com | 25 Dec | 2 | £169 | Standard £195 | NOT CHECKED: AWS WAF challenge 07:04:19Z | - | - | Smoobu rates 06:58:05Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:04:19Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403) / not tried / no URL | - | - | - |

**Realised today (bookings made 24 Dec): -£762.11 vs policy** (P04 -£88.13, P05 -£673.98).

The open-card gaps overlap, so do not add them up. The largest are:
- Scott Ellis 29 Dec-3 Jan £766.64;
- P05 29-30 Dec £506.19;
- P06 4-30 Jan £458.68 vs the weekly-only expectation (numbers only);
- P05 4-7 Jan £272.61;
- P13 monthly about £240 vs policy (one flat);
- P20 3-7 Jan £201.88.

### 9. Net to owner per £100 Smoobu base (`channel_economics`) and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Booking.com paid, P11 1-7 Feb (carried) | £84.38 | £71.72 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.852 / 0.850 / 0.800 / 0.765 / 0.720 | £90.00 / £85.20 / £85.00 / £80.00 / £76.50 / £72.00 | £76.05 / £71.99 / £71.83 / £67.60 / £64.64 / £60.84 |
| **Airbnb paid, P05 long lead (0.7225)** | £72.25 | **£61.05** |
| Airbnb EW long stays paid (0.680) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics` is identical to 24 Dec and `warnings` is empty. Booking.com nets more than Airbnb in the model (£97.75 vs £84.50), so the rule "Booking.com nets at least Airbnb" holds in the model. On paid stays, the P11 Booking.com stay (£71.72) beats both new Airbnb bookings (£64.64 and £61.05).
- **"Direct is the cheapest guest price" fails.** Every Airbnb card and booking today (0.72-0.90 of Smoobu) is at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct prices: NOT CHECKED.

`rate_leak_next_30` comes from the pack. Expected = today's `booked_price`, which moves daily: **45 of 51 window nights changed overnight (106 of 132 booked nights across the files).** The top-level field is null, and the P13 line still leaves out 3090701.

| Flat | 24 Dec | 25 Dec | After 15/20% (24 -> 25 Dec) | Why it moved |
|---|---|---|---|---|
| P04 | -29.9% (9 n) | **-23.9% (8 n)** | -20.5% -> -12.3% | PriceLabs lowered `booked_price` on the 8 booked nights by **£111** (e.g. 31 Dec 202 -> 181); 25 Dec left the window. **The new 15-17 Jan booking (inside the window) is not counted**: PriceLabs has not marked those nights booked. Counting it gives about -23.6% (estimate) |
| P05 | -10.4% (16 n) | -10.9% (15 n) | +0.5% -> -0.4% | window roll (25 Dec £646.85 left); reference -£101 |
| P06 | -41.5% (7 n) | **-31.4% (7 n)** | -31.2% -> -19.3% | PriceLabs cut the 7 booked nights by **£459** (28 Dec 486 -> 410); policy block, numbers only |
| P11 | -22.5% (7 n) | **-18.4% (7 n)** | -8.8% -> -4.0% | reference -£104 on booked nights (29 Dec 323 -> 287); Booking.com promotions (policy) |
| P13 | -41.9% (2 n) | -40.1% (1 n) | -41.9% -> -40.1% | window roll |
| P20 | -30.4% (14 n) | -31.0% (13 n) | -18.1% -> -18.8% | window roll (25 Dec left) |

**No line improved because of a booking.** The P04, P06 and P11 "improvements" (6.0, 10.1 and 4.1 points) come from PriceLabs re-pricing nights that are already sold. The one booking that does fall in the window (P04 15-17 Jan, 0.765) is missing from the line.

### 10. Fees and min stay

- **Cleaning** on today's cards reconciles with Smoobu: every ratio lands exactly on 0.720 / 0.765 / 0.800 / 0.850 / 0.852 / 0.900.
  - P04 1657 £142 (3 n); P05 £195; P06 £129; P12 £150 (3 n); P13 / P20 / EW £150.
  - The new bookings carry £142 (P04) and £195 (P05) in Smoobu `cleaningFee`.
  - **Scott Ellis is £165 (+£15 vs Smoobu / Booking.com £150; t-seg-fee-1312, day 13).**
  - Fees for 1455 and all displayed Booking.com fees: NOT CHECKED.
- **Min stay as displayed matches Smoobu on every tested date.**
  - EW13: 25 and 26 Dec min 3 (25-26, 25-27 and 26-28 not offered; 25-28 offered); 28 Dec min 2 (28-29 not offered); 3 Jan min 1 offered.
  - P06: 25 Dec min 2 (25-27 offered); 10 Jan min 4 (10-13 not offered).
  - Scott Ellis: 29 Dec min 4, 30-31 Dec min 3, 1 Jan min 2, all offered.
  - P05 29 Dec min 1 offered; P04 1657 min 3 offered.
- **The exception is 1455**: it sells 2-night stays (2-4, 3-5, 15-17 and 16-18 Jan) against the P04 minimum of 3.
- Yesterday's asks, checked in today's Smoobu data:
  - EW13 24-26 Dec min 2: **not done** (re-saved at min 3, 15:01:59Z).
  - EW13 28 Dec min 1: **not done** (still min 2).
  - P11 30 / 31 Jan: **min 3 / min 3**, not the asked min 2 / min 1.
- Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED.
- **Tonight (25 Dec), as of 06:58:05Z, nothing sold anywhere it was open:**
  - P06 £233 min 2;
  - P11 £169 min 2;
  - P14 £565 min 4;
  - EW13 £205 min 3;
  - P12 £212 min 3 (post-handback).

### 11. Airbnb bookings made 11-24 Dec vs 27 Nov-10 Dec

Basis: Smoobu, channel Airbnb, by created date. Room = `basePrice`, before cleaning and extra-guest fees. No Airbnb cancellation was created in either window. Mapped flats come from `reservations.csv`. Scott Ellis and EW come from Smoobu reservations, with room = price - £150 cleaning - extra-guest fee; their booking sets are unchanged from 24 Dec, so the room totals are carried. 1455 is excluded (its bookings are not in Smoobu: NOT CHECKED).

| Ref | Last 14 (11-24 Dec): bookings / nights / £ / £ per night | Prior 14 (27 Nov-10 Dec) |
|---|---|---|
| P04 | **2 / 6 / £630.35 / £105.06** | 3 / 10 / £1,161.26 / £116.13 |
| P05 | **1 / 9 / £3,819.12 / £424.35** | 2 / 14 / £3,404.88 / £243.21 |
| P06 (policy block) | 0 | 2 / 12 / £3,033.60 / £252.80 |
| P13 | 1 / 7 / £773.06 / £110.44 | 0 |
| P20 | 1 / 8 / £1,139.84 / £142.48 | 1 / 7 / £975.36 / £139.34 |
| **Portfolio (mapped)** | **5 / 30 / £6,362.37 / £212.08** | **8 / 43 / £8,575.10 / £199.42** |
| Mapped excl. P05 | 4 / 21 / £2,543.25 / £121.11 | 6 / 29 / £5,170.22 / £178.28 |
| Scott Ellis | 0 | 1 / 3 / £1,180.80 / £393.60 |
| EW13 + EW19 | 3 / 90 / £11,434.24 / £127.05 | 4 / 26 / £4,102.20 / £157.78 |
| All incl. Scott Ellis + EW | 8 / 120 / £17,796.61 / £148.31 | 13 / 72 / £13,858.10 / £192.47 |

- **Mapped: count 5 vs 8, nights 30 vs 43, paid per night +6.3%.** The rise is mix: one 9-night April P05 stay at £424/n. **Excluding P05, paid per night is -32.1% (£121.11 vs £178.28).**
- The P04 per night fell to £105.06, and the new 15-18 Jan stay is the lowest at £95.62.
- The prior window lost one P20 booking created 26 Nov.
- **Paid vs PriceLabs after stay discounts:**
  - P04 15-18 Jan 0.765 (-£88.13) and P05 29 Apr-8 May 0.850 of expected (-£673.98) are new.
  - Carried: P04 21-24 Dec 0.765 (-£105.52), EW13 -£750.24, EW19 -£1,183.20 (estimate), P20 8-16 Jan 0.854 (-£195.51).
  - **13 of 14 are below policy.**

### 12. Booking.com

- No new Booking.com booking. P11 1-7 Feb (0.844 x Smoobu, 0.733 x Standard, £71.72 net per £100) is carried under a-p11-bcom-stack. Promotions are policy, so I report their size only.
- t-bcom-markup-2511 is still 0 of 5 (WAF 07:04:19Z). For a screenshot, Standard = ceil(Smoobu x 1.15) on today's rates:
  - Scott Ellis 29 / 30 / 31 Dec / 1 Jan: **£667 / £607 / £681 / £605**;
  - P11 25 Dec: **£195** (yesterday £248).

### Issues ordered by £ impact

1. **Critical: hidden Airbnb layers, day 57 (a-airbnb-rules). Two new bookings leaked £762.11.**
   - P04 15-18 Jan paid £286.87 vs £375 (0.765).
   - P05 29 Apr-8 May paid £3,819.12 vs £4,493.10 after the weekly discount (0.7225 = weekly 15% x a second 15% at lead 126).
   - Ledger **£6,754.97 confirmed / £9,353.83 incl. estimates; 13 of 14** post-21 Oct Airbnb bookings are below policy.
   - Open cards today: P05 29-30 Dec -£506.19, P06 4-30 Jan -£458.68 (numbers only), P05 4-7 Jan -£272.61, P20 3-7 Jan -£201.88.
   - Setting: Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%; keep the visible weekly/monthly. Read the P05 29 Apr-8 May breakdown first.
2. **High: Scott Ellis NYE, offer still on and DSOs cut again (t-scott-ellis-2011, day 34).**
   - The 29 Dec-3 Jan card is £1,971.36 vs Smoobu £2,738 (-£766.64).
   - Smoobu fell another £83 after Reyhan's 24 Dec 15:00Z saves (29-30 Dec -5% -> -8%), on top of the 23 Dec cuts (-£305 vs 22 Dec in total).
   - NYE 31 Dec-3 Jan card £1,174.32. No booking for 26 days, arrival in 4 days.
   - Setting: PriceLabs 3588993 DSOs 29 Dec-2 Jan go to Corentin as **confirm or revert** (revert = 31 Dec +5%, 1 Jan -3%, hold 29-30 Dec / 2 Jan). Airbnb 1823298025501355473 > Pricing > Discounts > Special offer: keep or end it, not both.
3. **High: EW long stays at 0.68 (t-ew-longstay-1812).**
   - -£750.24 exact / -£1,183.20 estimate, carried; both arrivals are fixed.
   - EW13 3-4 Jan £146.88 is £3.12 under the floor.
   - Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules: no last-minute rule on 28+ nights.
4. **Critical: unsynced 1455 sells two booked windows, day 56 (t-p04-doublebook).**
   - 2-3 Jan: £599.41 / £451.77 / £419.64.
   - **New: 15-17 Jan**, booked on 1657 on 24 Dec, is returned on 1455 at £543.57 (15-18), £542.80 (14-17), £402.81 (15-17), £404.34 (16-18) and £539.75 (17-20).
   - That is a double-booking risk on two paid stays. Checkout: NOT VERIFIED.
   - Setting: Airbnb 1455876748739910219 > Calendar: block 2-4 Jan and 15-18 Jan today; then unlist it or map it to 3562176.
5. **High: P13 Monthly 25% on both listings (t-p13-monthly25-0512).** -£236.00 / -£241.90 per 3-31 Jan stay vs policy 20% (one flat). Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%.
6. **Medium: EW13 Christmas cut again, still min 3 (a-reyhan-2112 / a-eaglewharf-0212).**
   - 24 Dec lapsed; 25 Dec unsold; 2-night stays are not offered.
   - 24 Dec 15:01:59Z -8% -> -12% with min 3.
   - Corentin: confirm or revert the -12%. PriceLabs 3593000: 25-26 Dec min 2, 28 Dec min 1.
7. **Medium (numbers only): P06 4-30 Jan live and engine-cut £2,096** (£7,738 -> £5,642; 12 nights at £200). The Airbnb 26-night card is £4,127.92. PriceLabs now prices these nights. Confirm the opening under a-p06-reopen-0912, or revert.
8. **Medium: `rate_leak_next_30` moves are not gains.** P04 -29.9% -> -23.9%, P06 -41.5% -> -31.4% and P11 -22.5% -> -18.4% come from PriceLabs lowering `booked_price` on sold nights (-£111 / -£459 / -£104), and the new P04 15-17 Jan booking is not yet in PriceLabs (a-tidy).

```json
{"findings":[
{"ref":"P04 P05","severity":"critical","finding":"Two new Airbnb bookings made 24 Dec both below PriceLabs minus policy stay discounts: P04 15-18 Jan room £286.87 (basePrice; cleaning £142 separate) vs Smoobu/PriceLabs £375 = 0.765 (hidden 0.9 x Last-minute 15%), -£88.13; P05 29 Apr-8 May room £3,819.12 vs £5,286 = 0.7225 (weekly 15% x a second 15% at lead 126, fits Smoobu early-bird 60+ rule, inference) vs policy £4,493.10, -£673.98; a-airbnb-rules day 57 ledger £6,754.97 confirmed / £9,353.83 incl. estimates; 13 of 14 post-21 Oct Airbnb bookings below policy","source":"Smoobu reservations + priceElements 2026-12-25T06:58:06Z; Smoobu rates 06:58:05Z; PriceLabs listing_data last_date_pushed 3562176 07:17:51Z / 3166592 07:24:09Z; get_listing_prices 3166592 (refreshed 2026-12-24T07:24:08Z); raw/prices_3562176.json"},
{"ref":"P04","severity":"critical","finding":"Unsynced 1455 on sale over both booked windows: 2-5 Jan £599.41, 2-4 Jan £451.77, 3-5 Jan £419.64 (unchanged since 22 Dec) and the new 24 Dec booking's nights 15-17 Jan: 15-18 Jan £543.57, 14-17 £542.80, 15-17 £402.81, 16-18 £404.34, 17-20 £539.75 (incl. cleaning, 2 and 4 guests); accepts 2-night stays; checkout not run = NOT VERIFIED; day 56","source":"live airbnb.co.uk p04t4_*/p04t2_* 2026-12-25T07:01:55Z-07:02:46Z; airbnb.co.uk/rooms/1455876748739910219 07:04:27Z/07:04:30Z; Smoobu rates 06:58:05Z"},
{"ref":"3588993","severity":"high","finding":"Scott Ellis Special offer 20% still on (day 34) and Reyhan cut again 24 Dec 15:00:19-26Z (29-30 Dec -5% -> -8%): Smoobu 29 Dec-2 Jan £2,821 -> £2,738; Airbnb card £1,971.36 (0.720), -£766.64 vs Smoobu; NYE 31 Dec-3 Jan card £1,174.32; no Scott Ellis Airbnb booking for 26 days, arrival in 4; Corentin to confirm or revert","source":"live airbnb.co.uk se4_* 2026-12-25T07:00:33Z-07:00:44Z; Smoobu rates 06:58:05Z; PriceLabs get_user_logs 24 Dec"},
{"ref":"EW13 EW19","severity":"high","finding":"EW long stays 0.68 unchanged (-£750.24 exact / -£1,183.20 estimate), payouts fixed; short EW cards 0.720 / 0.800; EW13 3-4 Jan card £146.88, £3.12 under the £150 floor","source":"live airbnb.co.uk ew2_* 2026-12-25T07:00:47Z-07:01:07Z; Smoobu reservations and rates 06:58Z"},
{"ref":"P13","severity":"high","finding":"Airbnb Monthly still 25% on both P13 listings: 3-31 Jan -£1,180.00 (3064856) / -£1,209.50 (3090701) = -£236.00 / -£241.90 vs policy 20% (one flat)","source":"live airbnb.co.uk p13n_01-03_01-31 2026-12-25T07:01:27Z; Smoobu rates 06:58:05Z"},
{"ref":"EW13","severity":"medium","finding":"EW13 24 Dec lapsed and 25 Dec unsold; Reyhan 24 Dec 15:01:59Z deepened 24-26 Dec to -12% and kept min 3 (fourth min-3 save), so 25-26/25-27/26-28 Dec not offered; 28 Dec still min 2; only 25-28 Dec offered at £529.60 (0.800)","source":"PriceLabs get_user_logs 3593000 24 Dec; Smoobu rates 06:58:05Z; live airbnb ew2_12-25_* 07:00:47Z-07:00:56Z"},
{"ref":"P06","severity":"medium","finding":"P06 4-30 Jan now priced by PriceLabs as open and engine-cut £7,738 -> £5,642 (12 of 27 nights at £200, no January save); live on Airbnb 4-7 Jan £482.71 (0.765), 4-30 Jan 26 n £4,127.92 (hidden 0.9 x Weekly 15%); 24-25 Dec DSO -10% -> -18% (24 Dec 14:58:54Z); policy block, numbers only (a-p06-reopen-0912)","source":"Smoobu rates 2026-12-25T06:58:05Z vs 24 Dec; raw/prices_3288517.json; live airbnb p06w_* 07:02:54Z-07:03:12Z; PriceLabs get_user_logs"},
{"ref":"Portfolio","severity":"medium","finding":"Airbnb bookings made 11-24 Dec vs 27 Nov-10 Dec: mapped 5 / 30 n / £6,362.37 (£212.08/n) vs 8 / 43 / £8,575.10 (£199.42/n); excl. P05 April stay £121.11 vs £178.28 (-32.1%); all incl. SEG+EW 8 / 120 / £148.31 vs 13 / 72 / £192.47; nothing sold tonight on P06, P11, P14, EW13, P12","source":"data/snapshots/2026-12-25/reservations.csv; Smoobu all reservations and rates 2026-12-25T06:58Z"},
{"ref":"P04 P06 P11","severity":"medium","finding":"rate_leak_next_30 'improvements' are not gains: P04 -29.9% -> -23.9%, P06 -41.5% -> -31.4%, P11 -22.5% -> -18.4% from PriceLabs lowering booked_price on sold nights (-£111 / -£459 / -£104; 45 of 51 window nights moved); the new P04 15-17 Jan booking is not yet marked booked in PriceLabs so is missing from the line","source":"reports/2026-12-25/kpi_pack.json vs 2026-12-24; data/snapshots/2026-12-24 and 2026-12-25 prices.csv; raw/prices_3562176.json"}
],
"gaps":["Booking.com live NOT CHECKED (AWS WAF 07:04:19Z): promotions behind P11 0.733, Scott Ellis NYE, Standard vs ceil x1.15, plan minimums, fees","Vrbo NOT CHECKED (proxy 403 07:04:19Z), Agoda not tried, Direct no URL; Vrbo +8% / Direct -10% unconfirmed defaults","1455: checkout not run (widget client-side) = NOT VERIFIED; its fees, its own bookings and why 1-4 Jan is not returned NOT CHECKED","P05 29 Apr-8 May second 15% layer: which Smoobu/Airbnb rule NOT CHECKED (needs Airbnb breakdown)","No open EW 28-night run to reproduce 0.68","PriceLabs has not registered P04 15-17 Jan as booked; booked_price moves daily","Who changed 3090701 Monthly to 25%, who created the P20 26 Dec block","P06 25-27 Dec card showed no Last-minute line today (yesterday it did): cause NOT CHECKED"]}
```

Data gaps:
1. Booking.com live: NOT CHECKED (AWS WAF challenge 07:04:19Z; no retry, no other route). This covers the promotions behind P11 0.733 of Standard, Scott Ellis NYE bookability (t-seg-bcom-1812), Standard vs Smoobu x1.15, plan minimums and fees.
2. Vrbo (proxy refused, 403), Agoda (not tried) and Direct (no URL): NOT CHECKED, so same-date ordering cannot be tested. Vrbo +8% and Direct -10% are unconfirmed defaults.
3. 1455: returned as available over booked 2-3 Jan and 15-17 Jan, but checkout was not run (the widget is client-side), so it is NOT VERIFIED. Its cleaning fee, its own bookings (not in Smoobu) and why 1-4 Jan is not returned: NOT CHECKED.
4. P05 29 Apr-8 May: the second 15% fits the Smoobu early-bird 60+ rule (inference). The Airbnb breakdown has not been read.
5. No open EW 28-night run to reproduce the 0.68. The Smoobu Airbnb pricing rules and the Airbnb breakdowns cannot be read through the API.
6. PriceLabs has not yet registered P04 15-17 Jan as booked. `booked_price` moves daily (45 of 51 window nights). The P13 rate-leak line still leaves out 3090701.
7. Who changed 3090701 Monthly to 25%, and who created the P20 26-27 Dec block: not in the data.
8. P06 25-27 Dec card had no visible Last-minute line today at the same 0.850 ratio: cause NOT CHECKED.
