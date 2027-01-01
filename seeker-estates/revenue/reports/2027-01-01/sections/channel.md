## Channel parity

Run date D = 2027-01-01 (Friday, New Year's Day, GMT). I read `data/policy.json` first. This section does not re-raise anything policy settles: 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, P02/P03/P06/P07 blocks, P14 setup. P06 and P14 get numbers only.

**Sources (all read-only)**
- **Smoobu GET** at **2027-01-01T06:57:17Z-06:57:18Z**:
  - `/api/rates` for 18 apartments, 1 Jan-10 May 2027.
  - `/api/reservations` `modifiedFrom` 31 Dec, with cancellations (2 records).
  - All reservations Sep 2026-Jun 2027 (**353**, was 351), diffed against the 31 Dec pull: 2 new records, 0 changed, 0 gone.
  - I used amounts, dates, fees, types and timestamps only. No guest fields, booking numbers or guest counts.
- **PriceLabs**, one call: `get_listing_prices` for the **P11 Vrbo copy** (`_units_0001_7fd3a4c7-…`, vrbo), 2-15 Jan. Everything else comes from `data/snapshots/2027-01-01/` (raw prices refreshed 31 Dec 16:44:59Z-1 Jan 06:39:06Z) and the 31 Dec files. The 31 Dec 16:43:53Z-16:50:12Z saves are in the pricelabs section; I do not repeat them.
- **Live Airbnb**: 62 public airbnb.co.uk map searches (curl), **07:00:13Z-07:02:58Z**. None were blocked. I also loaded three room pages, **07:03:11Z-07:03:20Z**. "Room" means the first price line minus cleaning, after visible discounts, before taxes. "Host side" leaves out the "Airbnb monthly stay savings" line, which Airbnb funds.
- **`channel_checks.csv`**: I created `data/snapshots/2027-01-01/channel_checks.csv` with **54 Airbnb rows**, written under `flock .channel_checks.csv.lock`. Date = check-in. The source column holds the URL, timestamp, stay, search guests, card lines and Smoobu stay total. Cleaning is excluded, except on 1455 rows (fee NOT CHECKED, so included).
- **Booking.com live: NOT CHECKED.** One plain search (Camden, 3-6 Jan, 2 adults) at **07:03:29Z** returned an AWS WAF challenge (HTTP 202). I did not retry and tried no other route.
- **Vrbo: NOT CHECKED** (the session proxy refused www.vrbo.com with 403 at 07:03:29Z). **Agoda: NOT CHECKED** (not live, a-agoda-0112). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

**What changed since 31 Dec**
1. **New SEG Airbnb booking 17-23 Jan (6 nights, 17-22 Jan)**, created 31 Dec 17:37 (Smoobu clock). Room **£903.96 (£150.66/n) = 0.648 of PriceLabs `booked_price` £1,395**, which is exactly 0.9 x 0.8 x 0.9. It is **-£491.04 against policy**, and -£212.04 even after the 20% Special offer we keep. Ledger +£491.04 (§1).
2. **P11 3-10 Jan is a Smoobu "Blocked channel" block** created 31 Dec 17:39 (Smoobu clock). It is not a booking. **But PriceLabs' P11 Vrbo copy still shows 3-10 Jan open at £135-£155** (§3).
3. **P04: 1657 still returns HTTP 410 (day 5). Unsynced 1455 still sells all three booked windows at prices identical to the penny, including 2-4 Jan, which starts TOMORROW** (§2).
4. **P12: PriceLabs has re-read the cancellation** (t-p12-plcal-3112 fixed). 20 Jan-19 Feb is open in PriceLabs and Smoobu at the same **£5,928** (was £7,017). The Airbnb Monthly discount is still **25%** (§4).
5. **Eagle Wharf 28-night windows are now tested: 0.800 host side, exactly policy.** The 0.68 layer does not appear on new long stays (§6).
6. **t-seg-fee-1312 explained:** the extra £15 on the SEG Airbnb card is a **"PASS_THROUGH_LINEN_FEE - GBP 15"** line in the new booking's Smoobu price details (§1).
7. **Smoobu = PriceLabs on every open night of all 18 Smoobu apartments** (raw prices vs Smoobu rates, 1 Jan). So there is no push gap anywhere.

### 1. SEG (3588993, unmapped) 17-22 Jan: the 6th Smoobu record

**Smoobu record**
- Channel **Airbnb**. Type "modification of booking". Arrival 17 Jan, departure 23 Jan (**6 nights**).
- Created **31 Dec 17:37**, modified 18:42:20 (Smoobu clock; if Smoobu is UTC+1, that is 16:37Z). Lead 17 days.
- Price **£1,068.96** = "Cancellation Host Fee" £165.69 + "Cancellation Payout" £903.27. These are the labels Airbnb puts on every Airbnb record in Smoobu (121 confirmed bookings carry them), so this is **not a cancellation**.
- Price details also show **"PASS_THROUGH_LINEN_FEE - GBP 15"**.
- **Room = £1,068.96 - £150 cleaning - £15 linen = £903.96 = £150.66/n.** That matches PriceLabs ADR 150.66 on 17-22 Jan exactly. Not yet paid ("price-paid" No).

**Paid vs price**

| Basis | 17-22 Jan (6 n) | Paid ratio | Gap |
|---|---|---|---|
| PriceLabs `booked_price` (214/217/220/224/256/264) | £1,395 | **0.6480** (= 0.9 x 0.8 x 0.9 exactly) | - |
| Smoobu at 31 Dec 06:57Z (217/219/221/225/255/263) | £1,400 | 0.6457 | - |
| **Policy (6 nights: no stay discount)** | **£1,395.00** | - | **-£491.04 (-35.2%)** |
| Policy with the 20% Special offer we keep | £1,116.00 | - | **-£212.04** (hidden layers) |
| SEG card pattern 0.720 (yesterday's 17-24 Jan card) | £1,004.40 | - | -£100.44 |

- **Layers.** 0.8 is the visible Special offer and the first 0.9 is the hidden layer seen on every SEG card. The **second 0.9 is new.** It did not show on yesterday's 7-night 17-24 Jan card (0.720).
  - It fits a Smoobu Airbnb 5+ night -10% rule (the Shepherd's Bush "listing B" pattern in policy). That is an inference: SEG's Smoobu rule screen and the Airbnb breakdown are NOT CHECKED.
  - Not the last-minute 15%: 0.85 does not fit.
- **Commission:** host fee £165.69 = **15.5% of £1,068.96**, so it is charged on room, cleaning and linen. Payout £903.27.
  - Net on the room about **£763.85, which is £54.76 per £100 of PriceLabs price**.
- **Timing:** SEG was saved 16:49:40-16:50:12Z (17-21 Jan skipped; pricelabs section), refreshed 16:50:28Z and pushed 16:50:29Z, all after this booking was made. The booking is not the trigger for that wave.
  - After the refresh, SEG 16 Jan went £250 -> £320 and 23-30 Jan rose £39-£75 a night. 3-7 and 10-14 Jan dropped £12-£19 (the new -15% DSOs).
- **Ledger (a-airbnb-rules, day 64): +£491.04 -> £8,277.52 confirmed / £10,876.38 including estimates; 16 of 17 post-21 Oct Airbnb bookings below policy.** Of that £491.04, £279.00 is the Special offer, a visible discount we keep, and £212.04 is the hidden layers.
- Settings:
  - Smoobu > Channel Manager > Airbnb > SEG > Default pricing rules: read and remove the hidden -10% and any 5+ night -10%.
  - Read this booking's Airbnb price breakdown first (Airbnb > Reservations > this stay > price details).

**SEG cards today (4 search guests), all 0.720 again; 28 nights 0.800**

| Stay (lead) | Smoobu | Room after offer | Ratio |
|---|---|---|---|
| 2-6 Jan (1) | £1,078 | £776.16 | 0.720 |
| 3-7 Jan (2) | £925 | £666.00 | 0.720 |
| 3-10 Jan (2) | £1,635 | £1,177.20 | 0.720 |
| 9-13 Jan (8) | £843 | £606.96 | 0.720 |
| 10-17 Jan (9) | £1,598 | £1,150.56 | 0.720 |
| 23-27 Jan (22) | £1,124 | £809.28 | 0.720 |
| 24-28 Jan (23) | £1,059 | £762.48 | 0.720 |
| **24 Jan-21 Feb, 28 n (23)** | £7,575 | **£6,060.00 host side** (Special offer only; Airbnb adds -£192.98) | **0.800 = policy** |
| 17-20 / 20-23 Jan | booked | not returned (07:01:14Z / 07:01:17Z) | closed correctly |

- Card cleaning is Smoobu + £165 = £150 + the £15 linen pass-through.
- Booking.com: **NOT CHECKED** (WAF 07:03:29Z). Expected Standard = ceil(Smoobu x 1.15): 3-6 Jan **£280 / £270 / £258** (t-bcom-markup-2511; was £302 / £291 / £280); 3-7 Jan £1,066; 23-27 Jan £1,294.
- SEG Booking.com 3-24 Jan cancellation fee or payout: NOT CHECKED (extranet).

### 2. P04 (critical): 1657 still gone; unsynced 1455 still on sale over booked nights, starting tomorrow (t-p04-1657gone-2812 day 5, t-p04-doublebook day 63)

- **1657859794156786222: HTTP 410** ("404 Page Not Found - Airbnb") at **07:03:11Z**, the fifth day running. It is in none of today's 23 P04 searches (3 wide-box, 20 tight-box).
- **1455876748739910219: HTTP 200** at 07:03:13Z ("Fantastic 2 bed Flat with amazing view in Barking"). It is still P04's only live Airbnb listing.
- Smoobu 3562176 at 06:57:17Z: 1-3 Jan, 15-17 Jan and 21-25 Jan closed.

**1455 prices include cleaning (fee NOT CHECKED). Every stay is identical to the penny to 31 Dec and 30 Dec.**

| Stay | 2 search guests | 4 search guests | Smoobu 3562176 |
|---|---|---|---|
| **2-4 Jan (check-in TOMORROW)** | **£451.77 (07:00:15Z)** | £451.77 (07:00:55Z) | **2-3 Jan booked (in-house stay to 4 Jan)** |
| **2-5 Jan** | £599.41 (07:00:13Z) | £599.41 (07:00:58Z) | 2-3 Jan booked |
| **3-5 Jan** | £419.64 (07:00:18Z) | - | 3 Jan booked |
| **15-18 / 14-17 / 15-17 / 16-18 Jan** | £543.57 / £542.80 / £402.81 / £404.34 (07:00:21Z-07:00:29Z) | 15-17 £402.81 (07:01:00Z) | 15-17 Jan booked |
| **21-26 Jan (Booking.com stay)** | **£828.90 (07:00:31Z)** | £828.90 (07:01:03Z) | booked |
| 21-24 / 22-25 / 23-26 / 24-27 Jan | £548.92 / £547.39 / £543.56 / £541.27 (07:00:34Z-07:00:42Z) | - | booked |
| 4-7 / 18-21 / 26-29 Jan (open) | £561.16 / £541.28 / £542.80 | - | £291 / £453 / £429 |
| 1-4 Jan | not returned (07:00:53Z) | - | booked |

**What is at risk**
- **A 1455 sale of 2-4 Jan would check in tomorrow** while the in-house stay runs to 4 Jan. 15-17 Jan (Airbnb) and 21-25 Jan (Booking.com) can also be double-booked.
- **Checkout: NOT RUN, so NOT VERIFIED.** The evidence is search-card availability plus a room page that loads.
- 1455 still sells 2-night stays (2-4, 3-5, 15-17, 16-18 Jan) against the P04 minimum of 3.

**Settings, unchanged since 28 Dec, none done**
1. **Airbnb 1455876748739910219 > Calendar: block 2-4 Jan now, then 14-20 Jan and 21-26 Jan.**
2. Airbnb > Listings: find out why 1657859794156786222 is gone. Relist it and confirm its Smoobu link to 3562176.
3. Then unlist 1455 or map it.

**P04 18-20 Jan is still min 2** in Smoobu (£150 / £150 / £153; 31 Dec £158 / £158 / £162), against policy `listing_facts.P04` min 3. Reyhan re-saved 18-20 Jan -10% min 2 on 31 Dec (pricelabs section), so it goes to Corentin as "confirm or revert" (a-reyhan-3012). Booking.com display: NOT CHECKED (WAF).

### 3. P11 3-10 Jan block: closed in Smoobu and PriceLabs, open in PriceLabs' Vrbo copy

- **Smoobu:** new record, channel **"Blocked channel"**, `is-blocked-booking` true, arrival 3 Jan / departure 11 Jan (nights **3-10 Jan**), price £0. Created 31 Dec **17:39** (Smoobu clock; 16:39Z if UTC+1).
  - **Who made it and why** (owner stay, handback or repair): **NOT CHECKED.** Smoobu does not record it.
  - Smoobu rates 3-10 Jan are `available` 0.
  - 11-14 Jan stay open at £133-£143, now min 3 (was min 2).
- **PriceLabs Smoobu listing 3064196:** 3-10 Jan "Blocked" (brief; listing_data next_7 100%).
- **PriceLabs Vrbo copy (`_units_0001_7fd3a4c7-…`):** `get_listing_prices` today shows **3-10 Jan open** (occupancy 0, `demand_desc` Normal Demand). The nightly prices are **£140 / £135 / £145 / £140 / £150 / £150 / £155 / £140 (£1,155)**, min 2-3. It was last refreshed **31 Dec 16:46:29Z**, about 7 minutes after the block, and pushed 16:47:27Z.
  - PriceLabs reads the Vrbo calendar from Vrbo, so either Vrbo has not received the Smoobu block or Vrbo is not fed by Smoobu.
  - **Whether Vrbo actually sells 3-10 Jan: NOT CHECKED** (proxy 403). The Vrbo copy's listing_data next_30 is 20%, against 47% on the Smoobu listing.
- **Airbnb:** P11's Airbnb listing id is not confirmed. The only candidate on file (1571116366722196727, "Central Camden 2-Bed by the Station") returns **HTTP 410** (07:03:20Z). No P11 card appeared in 5 Camden searches (07:01:41Z-07:01:52Z), including open 11-14 Jan. So **P11 on Airbnb: NOT CHECKED**.
- **Booking.com** (P11's main channel): NOT CHECKED (WAF).
- **Answer: closed in Smoobu and PriceLabs (Smoobu listing). Not shown closed in PriceLabs' Vrbo copy. Booking.com, Airbnb and Vrbo display: NOT CHECKED.**
- Settings:
  - Vrbo > P11 > Calendar: confirm 3-10 Jan are blocked. If they are not, block them there, and check Smoobu > Channel Manager > Vrbo connection for P11.
  - Record who made the block and why (t-p11-block2029-2311: is Camden handed back?).

### 4. P12: reopened 20 Jan-19 Feb (t-p12-plcal-3112, t-p12-monthly25-3112)

- **PriceLabs re-read:** the raw prices (refresh 31 Dec 16:44:59Z) show 20 Jan-19 Feb with empty `booking_status` (open). `rate_leak` no longer counts the cancelled nights (P12 dropped from 14 to 4 booked nights in prices.csv, all the 2-5 Jan Booking.com stay). **t-p12-plcal-3112 can be closed.**
- **Smoobu = PriceLabs: £5,928 for 20 Jan-19 Feb (31 n), £153-£231, min 3** (was £7,017 with min 2 on 20-21 Jan). The £1,089 cut came from the re-read plus the 31 Dec saves (pricelabs section).
- **Nothing blocks P12 after 6 Jan.** 6-19 Jan are open at £147-£194, so the handback decision (a-p12-handback-0412, day 29) is still open.

| Airbnb 1414703602412646285 | Stay (lead) | Smoobu | Card | Host side / ratio | vs policy |
|---|---|---|---|---|---|
| 20-23 Jan (19) | 3 n | £488 | Last-minute line | £373.31 (0.765) | -23.5% |
| 24-27 Jan (23) | 3 n | £463 | Last-minute line | £354.19 (0.765) | -23.5% |
| 10-13 Jan (9) | 3 n | £482 | Last-minute line | £368.72 (0.765) | -23.5% |
| 1-8 Feb (31) | 7 n | £1,342 | hidden 0.9 + Weekly 15% | £1,026.61 (0.765) | -10.0% vs £1,140.70 |
| **20 Jan-20 Feb (19)** | **31 n** | **£5,928** | **Monthly stay discount -£1,482.00 = 25.0%** (Airbnb adds -£142.48) | **£4,446.00 (0.750)** | **-£296.40 vs £4,742.40** |
| 20 Jan-17 Feb (19) | 28 n | £5,252 | Monthly -£1,313.00 = 25.0% | £3,939.00 (0.750) | -£262.60 vs £4,201.60 |
| 10-13 Feb | 3 n | £- (open) | not returned (07:02:09Z; second day, cause NOT CHECKED) | - | - |

- **Monthly is still 25% (t-p12-monthly25-3112).** Setting, if P12 continues: Airbnb 1414703602412646285 > Pricing > Discounts > Monthly 25% -> 20% (+£296.40 on a 31-night stay at today's price).
- If P12 is handed back: block 6 Jan onwards in Smoobu on all channels, including the P12 Vrbo copy (pushed 31 Dec 16:46:03Z).
- Booking.com 20 Jan-20 Feb: NOT CHECKED (WAF). Expected Standard = ceil(Smoobu x 1.15); the Monthly plan is Std x 0.80.

### 5. P13 (one flat): Monthly 25% on both listings; twins identical again (t-p13-monthly25-0512 day 12 on 3090701, t-p13-parent-2712)

| Listing | Stay (lead) | Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|---|
| 3064856 (1571600691689064213) | 3-31 Jan (2) | £3,782 | -£945.50 (25.0%) | £2,836.50 (0.750) | **-£189.10** |
| 3090701 (1587576514709814818) | 3-31 Jan (2) | £4,010 | -£1,002.50 (25.0%) | £3,007.50 (0.750) | **-£200.50** |
| 3064856 | 4 Jan-1 Feb (3) | £3,820 | -£955.00 (25.0%) | £2,865.00 | -£191.00 |
| 3090701 | 4 Jan-1 Feb (3) | £4,028 | -£1,007.00 (25.0%) | £3,021.00 | -£201.40 |

- Smoobu monthly totals fell £230-£249 since 31 Dec, because of the 3-7 / 10-14 / 17-21 / 24-28 Jan -15% saves on 31 Dec (pricelabs section).
- Short stays: 4-7 Jan £273.86 / £313.65 (0.765 both).
- **Twins: identical Airbnb cards 25-28 Jan, £471.30 each (3 x £157.10), fourth day** (07:02:23Z). Smoobu has **85 open nights priced the same on both twins**: 16-30 Jan (15) and 70 from 1 Mar.
  - The 31 Dec saves were copied to 3090701 (pricelabs section), which keeps the twins identical.
- Settings:
  - Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 25% -> 20%.
  - PriceLabs 3064856 > untick "copy to children" and give 3090701 its own DSO rows.

### 6. Eagle Wharf long stays (t-ew-longstay-1812): the next 28-night windows land on policy

| Listing | Stay (lead) | Search guests | Smoobu | Card | Host side | vs policy (x0.80) |
|---|---|---|---|---|---|---|
| EW13 | 8 Feb-8 Mar (38) | 1 | £5,577 | Special offer -£1,115.40 (20%); Airbnb adds -£142.96 | **£4,461.60 (0.800)** | **0.0%** |
| EW13 | 9 Feb-9 Mar (39) | 2 | £5,600 | Special offer -£1,120.00 | £4,480.00 (0.800) | 0.0% |
| EW13 | 21 Feb-21 Mar (51) | 1 | £6,050 | Special offer -£1,210.00 | £4,840.00 (0.800) | 0.0% |
| EW19 | 21 Feb-21 Mar (51) | 1 | £6,193 | Special offer -£1,238.60 | £4,954.40 (0.800) | 0.0% |

- The 2-search-guest searches for 8 Feb and 21 Feb did not return either flat (07:02:44Z / 07:02:47Z). The 1-guest tight-box searches (07:02:55Z / 07:02:58Z) and 9 Feb with 2 guests did. So the guest counts differ between rows; cleaning is £150 in every card.
- **No 0.68 layer on these new long stays.** The booked EW losses stand: EW13 -£750.24 exact, EW19 -£1,183.20 estimate.
- Nothing to change on Airbnb for 28+ night EW stays. Still open: PriceLabs 3593000 / 3593001 minimum 150 -> 165 (a-eaglewharf-0212).
- EW13 3-4 Jan is still not returned (07:02:52Z; blocked since 27 Dec).

### 7. `rate_leak_next_30` (pack): no real change; every move is the roll or a `booked_price` move

- Window: 1-30 Jan. Expected = today's `booked_price`, which moves daily.
- Paid = `booked_adr`, **ex VAT on Booking.com**. "Incl. VAT" grosses Booking.com nights up by 1.2.

| Flat | 31 Dec | 1 Jan | Why it moved | Incl. VAT |
|---|---|---|---|---|
| P04 | -29.5% (9 n) | **-31.8% (8 n)** | **Not real (no booking).** The roll dropped 1 Jan, a night close to reference (£134.59 vs £134); `booked_price` -£21 in total | **-26.5%** |
| P05 | -15.2% (11 n) | -18.4% (11 n) | **Not real.** The roll dropped 1 Jan (paid £637.74 vs £471) and added 30 Jan (£330.10 vs £406); `booked_price` -£147 (14-15 Jan -£58 each) | n/a (Airbnb) |
| P06 | -46.3% (10 n) | -43.0% (9 n) | **"Improvement" with no booking.** `booked_price` -£198 on 14-20 Jan (31 Dec saves); numbers only (policy) | -36.3% |
| P11 | -22.1% (4 n) | -22.2% (3 n) | Roll (1 Jan dropped). All Booking.com | **-6.6%** |
| P20 | -27.0% (13 n) | -23.8% (12 n) | **"Improvement" with no booking.** `booked_price` -£113 (14-15 / 18-21 Jan); roll dropped 1 Jan | unchanged (Airbnb) |
| P12 | not in pack | not in pack | The cancelled nights are gone from prices.csv. The 4 remaining nights (2-5 Jan Booking.com) are +12.7% incl. VAT | - |

- Setting (pipeline, t-rateleak-vat-3012): in `rm/audit.py` `rate_leak`, gross up Booking.com `booked_adr` by 1.2, and freeze the reference at the price on the booking date. SEG / EW13 / EW19 are not in the pack (not in id_map).

### 8. Discount stacking seen (1 Jan)

| Channel / flat | Active discounts seen | Effective vs Smoobu / PriceLabs |
|---|---|---|
| Airbnb synced, all nights within 28 days | hidden 0.9 + Last-minute 15% (the line shows on some cards and not on others) | **0.765** (P05 x3, P06 x2, P12 x3, P13 x4, P20 x2) |
| Airbnb synced, lead 29+ | hidden 0.9 | **0.900** (P20 15-19 Feb) |
| Airbnb synced, lead 31, 7 n | hidden 0.9 + visible Weekly 15% | 0.765 (P12 1-8 Feb) |
| Airbnb 28+ n, P13 x2 and P12 | **Monthly 25%**, no hidden layer | **0.750** host side |
| Airbnb SEG short / 7 n cards | hidden 0.9 + Special offer 20% | **0.720** |
| **Airbnb SEG paid 17-22 Jan (new)** | hidden 0.9 + Special offer 20% + a further 0.9 | **0.648** |
| Airbnb SEG / EW13 / EW19 28 n | Special offer 20% only | 0.800 (= policy) |
| Airbnb 1455 (unsynced) | own static prices; Last-minute line on some stays | not comparable (includes cleaning) |
| Booking.com paid, P11 15-18 Jan / P04 21-26 Jan (carried) | +15%, then stacked layers | 0.756 / 0.711 |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF 07:03:29Z) |

### 9. Parity table

- Expected = Smoobu x (1 + markup) x (1 - channel discount) x the policy stay discount where one applies. Airbnb markup is 0%. Booking.com Standard = ceil(Smoobu x 1.15).
- Displayed = room after visible discounts, before taxes, excluding cleaning; host side on monthly cards.
- Source = the matching row in `data/snapshots/2027-01-01/channel_checks.csv` (URL + timestamp) unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **SEG** | Airbnb paid (new) | **17-22 Jan, 6 n (17)** | - | PL £1,395 (Smoobu £1,400 at 31 Dec 06:57Z) | £1,395.00 | **£903.96** | **-35.2% (-£491.04)** | **FLAG** | Smoobu reservations 06:57:18Z; raw/prices_3588993.json |
| SEG | Airbnb | 2-6 / 3-7 / 3-10 / 9-13 / 10-17 / 23-27 / 24-28 Jan | 4 | £1,078 / £925 / £1,635 / £843 / £1,598 / £1,124 / £1,059 | same | £776.16 / £666.00 / £1,177.20 / £606.96 / £1,150.56 / £809.28 / £762.48 | -28.0% x7 | FLAG | se4_* 07:01:19Z-07:01:38Z |
| SEG | Airbnb | 24 Jan-21 Feb, 28 n | 4 | £7,575 | £6,060.00 | £6,060.00 host side | 0.0% | OK | se4_01-24_02-21 07:01:36Z |
| SEG | Airbnb | 17-20 / 20-23 Jan | 4 | booked | not for sale | not returned | - | OK | se4_01-17_01-20 07:01:14Z, se4_01-20_01-23 07:01:17Z |
| SEG | Booking.com | 3-7 Jan | 2 | £925 | Standard £1,066 | NOT CHECKED: AWS WAF challenge 07:03:29Z | - | - | - |
| **P04 synced 1657** | Airbnb | 2-5 / 4-7 / 26-29 Jan | 2 | booked / £291 / £429 | same | **not returned; room page HTTP 410** | - | **FLAG: listing gone (day 5)** | p04x_* 07:01:06Z-07:01:11Z; room page 07:03:11Z |
| **P04 unsynced 1455** | Airbnb | **2-4 / 2-5 / 3-5 Jan** | 2 and 4 | **booked** | not for sale | **£451.77 / £599.41 / £419.64 incl. cleaning** | n/a | **FLAG: booked nights on sale (check-in tomorrow)** | p04t2_* / p04t4_* 07:00:13Z-07:00:58Z |
| **P04 unsynced 1455** | Airbnb | **15-18 / 14-17 / 15-17 / 16-18 Jan** | 2 and 4 | **booked 15-17 Jan** | not for sale | **£543.57 / £542.80 / £402.81 / £404.34 incl. cleaning** | n/a | **FLAG** | p04t2_* 07:00:21Z-07:00:29Z, p04t4_01-15_01-17 07:01:00Z |
| **P04 unsynced 1455** | Airbnb | **21-26 / 21-24 / 22-25 / 23-26 / 24-27 Jan** | 2 and 4 | **booked (Booking.com stay)** | not for sale | **£828.90 / £548.92 / £547.39 / £543.56 / £541.27 incl. cleaning** | n/a | **FLAG** | p04t2_* 07:00:31Z-07:00:42Z, p04t4_01-21_01-26 07:01:03Z |
| P04 unsynced 1455 | Airbnb | 4-7 / 18-21 / 26-29 Jan (open) | 2 | £291 / £453 / £429 | not synced | £561.16 / £541.28 / £542.80 incl. cleaning | n/a | FLAG (only live P04 listing) | p04t2_01-04_01-07, 01-18_01-21, 01-26_01-29 |
| P04 | Airbnb 1455 | 1-4 Jan | 2 | booked | not for sale | not returned | - | OK | p04t2_01-01_01-04 07:00:53Z |
| **P11** | Vrbo (PriceLabs copy) | **3-10 Jan** | - | **blocked in Smoobu** | not for sale | **open in PriceLabs' Vrbo calendar, £1,155 (8 n)** | n/a | **FLAG** | get_listing_prices Vrbo copy (refresh 31 Dec 16:46:29Z) |
| P11 | Vrbo live / Airbnb / Booking.com | 3-10 Jan | 2 | blocked | not for sale | NOT CHECKED: proxy 403 / Airbnb id unconfirmed (candidate HTTP 410, 07:03:20Z) / WAF 07:03:29Z | - | - | p11_* 07:01:41Z-07:01:52Z |
| **P12** | Airbnb | **20 Jan-20 Feb, 31 n (19)** | 2 | £5,928 | £4,742.40 (20%) | **£4,446.00 host side (Monthly 25%)** | **-6.25% (-£296.40)** | **FLAG** | p12_01-20_02-20 07:02:01Z |
| P12 | Airbnb | 20 Jan-17 Feb, 28 n (19) | 2 | £5,252 | £4,201.60 | £3,939.00 host side | -6.25% (-£262.60) | FLAG | p12_01-20_02-17 07:02:04Z |
| P12 | Airbnb | 10-13 / 20-23 / 24-27 Jan | 2 | £482 / £488 / £463 | same | £368.72 / £373.31 / £354.19 | -23.5% x3 | FLAG | p12_* 07:01:55Z-07:02:12Z |
| P12 | Airbnb | 1-8 Feb, 7 n (31) | 2 | £1,342 | £1,140.70 (15%) | £1,026.61 | -10.0% | FLAG | p12_02-01_02-08 07:02:06Z |
| P12 | Airbnb | 10-13 Feb | 2 | open | - | not returned (cause NOT CHECKED) | - | - | p12_02-10_02-13 07:02:09Z |
| P12 | Booking.com | 20 Jan-20 Feb | 2 | £5,928 | Std ceil(x1.15) / Monthly Std x0.80 | NOT CHECKED: AWS WAF 07:03:29Z | - | - | - |
| **P13 3064856** | Airbnb | 3-31 Jan, 28 n (2) | 4 | £3,782 | £3,025.60 | £2,836.50 host side | **-6.25% (-£189.10)** | FLAG | p13n_01-03_01-31 07:02:15Z |
| **P13 3090701** | Airbnb | 3-31 Jan, 28 n (2) | 4 | £4,010 | £3,208.00 | £3,007.50 host side | **-6.25% (-£200.50)** | FLAG | p13n_01-03_01-31 07:02:15Z |
| P13 3064856 / 3090701 | Airbnb | 4-7 Jan (3) | 4 | £358 / £410 | same | £273.86 / £313.65 | -23.5% x2 | FLAG | p13n_01-04_01-07 07:02:20Z |
| P13 3064856 / 3090701 | Airbnb | 25-28 Jan (24) | 4 | £420 / £420 | same | £321.30 / £321.30 | -23.5% x2 | FLAG (+ identical twins) | p13n_01-25_01-28 07:02:23Z |
| P20 | Airbnb | 3-6 / 22-25 Jan | 2 | £598 / £610 | same | £457.47 / £466.64 | -23.5% x2 | FLAG | p20_* 07:02:26Z-07:02:28Z |
| P20 | Airbnb | 15-19 Feb (45) | 2 | £964 | same | £867.60 | -10.0% | FLAG | p20_02-15_02-19 07:02:31Z |
| P05 | Airbnb | 4-7 / 24-27 Jan | 6 | £861 / £967 | same | £658.65 / £739.74 | -23.5% x2 | FLAG | p05_* 07:02:34Z-07:02:36Z |
| P05 | Airbnb | 23-27 / 24-28 Jan | 4 | £1,327 / £1,303 | same | £1,015.14 / £996.78 | -23.5% x2 | FLAG | se4_01-23_01-27 07:01:19Z, se4_01-24_01-28 07:01:22Z |
| EW13 / EW19 | Airbnb | 8 Feb-8 Mar / 21 Feb-21 Mar, 28 n | 1 | £5,577 / £6,050 / £6,193 | x0.80 | £4,461.60 / £4,840.00 / £4,954.40 host side | 0.0% | OK | ew1t_* 07:02:55Z-07:02:58Z |
| EW13 | Airbnb | 9 Feb-9 Mar, 28 n | 2 | £5,600 | £4,480.00 | £4,480.00 host side | 0.0% | OK | ew2_02-09_03-09 07:02:50Z |
| EW13 | Airbnb | 3-4 Jan | 2 | blocked | not for sale | not returned | - | OK | ew2_01-03_01-04 07:02:52Z |
| P06 | Airbnb | 4-7 / 21-24 Jan | 2 | £564 / £708 | (policy block) | £431.45 / £541.61 | -23.5% x2 | numbers only | p06w_* 07:02:39Z-07:02:42Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:03:29Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403, 07:03:29Z) / not live / no URL | - | - | - |

**Realised since yesterday:** SEG 17-22 Jan -£491.04 against policy (-£212.04 beyond the kept Special offer). Nothing else was sold or cancelled.

The open-card gaps overlap, so do not add them. The largest are:
- P12 31-night monthly £296.40
- SEG 3-10 Jan £457.80 and 10-17 Jan £447.44 (against Smoobu)
- P05 23-27 Jan £311.86
- P13 monthly about £189-£201 (one flat)

### 10. Net to owner per £100 Smoobu / PriceLabs base (`channel_economics`)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Booking.com paid, P11 15-18 Jan / P04 21-26 Jan (carried) | £75.58 / £71.12 | £64.24 / £60.45 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.765 / 0.750 / 0.720 (today's cards) | £90.00 / £76.50 / £75.00 / £72.00 | £76.05 / £64.64 / £63.38 / £60.84 |
| **Airbnb paid, SEG 17-22 Jan (new, 0.648)** | **£64.80** | **£54.76** |
| Airbnb SEG / EW 28 n cards (0.800) | £80.00 | £67.60 |
| Airbnb paid, EW long stays (0.680, carried) | £68.00 | £57.46 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- Airbnb net = room x 0.845 (host fee 15.5%, confirmed again on the SEG record). Booking.com net = room x 0.85. Both commissions also fall on cleaning; that cost is not in this table.
- `channel_economics` is identical to 31 Dec and `warnings` is empty. In the model, Booking.com nets more than Airbnb (£97.75 vs £84.50).
- **In paid data the gap is small.** Booking.com nets £60.45-£64.24; Airbnb nets £54.76 (SEG, new) to £64.64.
- **"Direct is the cheapest guest price" fails.** Every Airbnb card (0.720-0.900) and every paid Booking.com stay is at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct: NOT CHECKED.

### 11. Fees and min stay

- **Cleaning reconciles on every card:** P05 £195; P06 £129; P12 / P13 / P20 / EW £150.
  - **SEG £165 = £150 cleaning + £15 "PASS_THROUGH_LINEN_FEE"** (Smoobu price details on the new booking). That explains t-seg-fee-1312. Whether the £15 is intended is for Corentin to confirm; if not, remove it at Airbnb > SEG > Pricing > Fees (linen / pass-through).
  - 1455 fee: NOT CHECKED.
- **Displayed min stay matches Smoobu on every date tested.** Exceptions:
  - 1455 sells 2-night stays against the P04 minimum of 3.
  - Smoobu holds P04 18-20 Jan at min 2 (§2).
- Min-stay changes in Smoobu since 31 Dec:
  - P12 10-14 / 17 Jan 2 -> 3; P11 11-14 Jan 2 -> 3; P20 28 Jan 2 -> 3 and 7-11 Feb 4 -> 3; SEG 31 Jan 4 -> 3.
  - Several 31 Mar / 30 Apr / 2 Mar month-end minimums eased by 1-2 nights (PriceLabs rolling rule).
- Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED (WAF).

### 12. Airbnb bookings made 19 Dec-1 Jan vs 5-18 Dec

- Basis: Smoobu, channel Airbnb, by created date. Room = `total_gbp` (`basePrice`) for mapped flats.
- Unmapped = Smoobu price minus £150 cleaning, the extra-guest fee and the SEG £15 linen fee.
- No Airbnb cancellation in either window. 1455 is excluded because its bookings are not in Smoobu (NOT CHECKED).

| Ref | Last 14 (19 Dec-1 Jan): bookings / nights / £ / £ per night | Prior 14 (5-18 Dec) |
|---|---|---|
| P04 | 2 / 6 / £630.35 / £105.06 | 0 |
| **P05** | **2 / 15 / £6,677.91 / £445.19** | 1 / 9 / £1,917.74 / £213.08 |
| P06 (policy block) | 0 | 1 / 8 / £2,085.00 / £260.62 |
| P13 | 0 | 1 / 7 / £773.06 / £110.44 |
| P20 | 1 / 5 / £868.70 / £173.74 | 2 / 15 / £2,115.20 / £141.01 |
| **Portfolio (mapped)** | **5 / 26 / £8,176.96 / £314.50** | **5 / 39 / £6,891.00 / £176.69** |
| Mapped excl. P05 | 3 / 11 / £1,499.05 / £136.28 | 4 / 30 / £4,973.26 / £165.78 |
| **SEG (new)** | **1 / 6 / £903.96 / £150.66** | 0 |
| EW13 + EW19 | 0 | 4 / 98 / £12,767.32 / £130.28 |
| **All incl. unmapped** | **6 / 32 / £9,080.92 / £283.78** | **9 / 137 / £19,658.32 / £143.49** |

- **Mapped: count 5 vs 5, nights 26 vs 39 (-33.3%), paid per night +78.0%.** The per-night rise is mix: two April P05 stays.
- **Excluding P05: -17.8% per night.** The prior window lost the 4 Dec P05 booking and the 4 Dec EW13 booking to the roll; that is not a change in demand.
- SEG is the first Airbnb booking since 28 Dec (P05 18-24 Apr).
- Paid vs policy, last 14 days:
  - P05 18-24 Apr -£878.21
  - P05 29 Apr-8 May -£673.98
  - **SEG 17-22 Jan -£491.04 (new)**
  - P20 17-22 Jan -£153.30
  - P04 21-24 Dec -£105.52
  - P04 15-18 Jan -£88.13
- **a-airbnb-rules ledger, day 64: £8,277.52 confirmed / £10,876.38 including estimates; 16 of 17.**

### Issues ordered by £ impact

1. **Critical: hidden Airbnb layers, day 64 (a-airbnb-rules).** New realised loss **SEG 17-22 Jan -£491.04** (0.648 = 0.9 x 0.8 x 0.9; -£212.04 beyond the kept Special offer). Ledger **£8,277.52 confirmed / £10,876.38 including estimates; 16 of 17 below policy.** Every synced card today is still 0.765 within 28 days and 0.900 beyond.
   - Setting: Smoobu > Channel Manager > Airbnb > each flat (SEG included) > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days, the 60+ day early-bird 15% and any 5+ night -10%. Keep the visible weekly / monthly discounts and the SEG Special offer.
   - Read the SEG 17-22 Jan, P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns first.
2. **Critical: P04 (t-p04-doublebook day 63, t-p04-1657gone-2812 day 5).** Unsynced 1455 (HTTP 200) sells **2-4 Jan (£451.77; check-in tomorrow, in-house stay to 4 Jan)**, 2-5 / 3-5 Jan, 15-17 Jan and the Booking.com 21-25 Jan stay, all at prices identical to the penny to 31 Dec (07:00:13Z-07:01:03Z). 1657 is still HTTP 410 (07:03:11Z). Checkout: NOT VERIFIED.
   - Settings: Airbnb 1455876748739910219 > Calendar: **block 2-4 Jan now**, then 14-20 and 21-26 Jan. Then relist 1657859794156786222 and confirm its Smoobu link, and unlist or map 1455.
3. **High: P11 3-10 Jan block not shown on PriceLabs' Vrbo copy.** The copy shows 3-10 Jan open at £1,155 (8 n; refresh 31 Dec 16:46:29Z). Vrbo live is NOT CHECKED. Who made the block and why: NOT CHECKED.
   - Setting: Vrbo > P11 > Calendar: block 3-10 Jan if open; check the Smoobu > Vrbo connection for P11.
4. **High: P12 open again from 6 Jan at £5,928 for 20 Jan-19 Feb (PriceLabs = Smoobu; t-p12-plcal-3112 fixed); the Airbnb Monthly is still 25%** (-£296.40 on the 31-night card).
   - Setting: decide a-p12-handback-0412 (day 29). If continuing: Airbnb 1414703602412646285 > Pricing > Discounts > Monthly 20%. If handing back: block from 6 Jan on all channels, including the Vrbo copy.
5. **High: SEG January open on Airbnb at 0.720** (3-10 Jan £1,177.20 vs Smoobu £1,635). 28-night cards are on policy. Booking.com: NOT CHECKED.
   - Setting: the 31 Dec SEG -15% DSOs are in the pricelabs section ("confirm or revert" to Corentin); keep the Special offer; add nothing.
6. **High: P13 Airbnb Monthly 25% on both listings** (-£189.10 / -£200.50 per 3-31 Jan stay, one flat). Identical twin cards for the fourth day; 85 identical open nights.
   - Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%; PriceLabs 3064856 untick copy to children.
7. **High (policy rule): P04 18-20 Jan min 2** (re-saved 31 Dec). Send to Corentin as "confirm or revert" (min 3).
8. **Medium: SEG £15 linen pass-through on Airbnb** explains the £165 card (t-seg-fee-1312). Confirm it is intended, or remove it in the Airbnb SEG fees.
9. **Medium: `rate_leak_next_30` moves are all roll or `booked_price` moves** (P04 -31.8%, -26.5% incl. VAT; P06 / P20 "improve" with no booking).
   - Setting: `rm/audit.py` `rate_leak`: gross up Booking.com by 1.2 and freeze the reference at the booking date.
10. **Resolved / closable:** t-p12-plcal-3112 (PriceLabs re-read). The untested part of t-ew-longstay-1812 is now tested: new EW 28-night windows are at policy 0.800.

```json
{"findings":[
{"ref":"SEG (3588993, unmapped)","severity":"critical","finding":"New Airbnb booking 17-23 Jan (6 n, 17-22 Jan), created 31 Dec 17:37 Smoobu clock (lead 17): Smoobu price £1,068.96 = host fee £165.69 (15.5%, on room + cleaning + linen) + payout £903.27, incl. £150 cleaning and a £15 PASS_THROUGH_LINEN_FEE; room £903.96 (£150.66/n = PriceLabs ADR) = 0.648 of PriceLabs booked_price £1,395 = 0.9 x 0.8 x 0.9 exactly; -£491.04 vs policy (6 n, no stay discount), -£212.04 beyond the kept 20% Special offer, -£100.44 vs the 0.720 card pattern; the second 0.9 fits a Smoobu 5+ night -10% rule (inference; breakdown NOT CHECKED). a-airbnb-rules ledger day 64: £8,277.52 confirmed / £10,876.38 incl. estimates; 16 of 17 post-21 Oct Airbnb bookings below policy","source":"Smoobu reservations modifiedFrom 31 Dec and all-reservations diff 2027-01-01T06:57:18Z; data/snapshots/2027-01-01/raw/prices_3588993.json (refresh 31 Dec 16:50:28Z); data/snapshots/2026-12-31 Smoobu rates 06:57:56Z"},
{"ref":"P04","severity":"critical","finding":"Unsynced Airbnb 1455876748739910219 (HTTP 200 07:03:13Z) still sells booked nights at prices identical to the penny to 31 Dec, incl. cleaning, 2 and 4 search guests: 2-4 Jan £451.77 (check-in TOMORROW while the in-house stay runs to 4 Jan), 2-5 £599.41, 3-5 £419.64, 15-18 £543.57, 14-17 £542.80, 15-17 £402.81, 16-18 £404.34, Booking.com 21-26 £828.90, 21-24 £548.92, 22-25 £547.39, 23-26 £543.56, 24-27 £541.27; still sells 2-night stays vs min 3; checkout not run = NOT VERIFIED. Synced 1657859794156786222 still HTTP 410 (07:03:11Z, day 5) and in 0 of 23 P04 searches. Block 2-4 Jan on 1455 now, then 14-20 and 21-26 Jan","source":"airbnb.co.uk p04t2_*/p04t4_* 2027-01-01T07:00:13Z-07:01:03Z, p04x_* 07:01:06Z-07:01:11Z; /rooms/1657859794156786222 HTTP 410 07:03:11Z; /rooms/1455876748739910219 HTTP 200 07:03:13Z; Smoobu rates 06:57:17Z; data/snapshots/2027-01-01/channel_checks.csv"},
{"ref":"P11","severity":"high","finding":"3-10 Jan is a Smoobu 'Blocked channel' block (arrival 3 Jan, departure 11 Jan, £0), created 31 Dec 17:39 Smoobu clock; who/why NOT CHECKED. Closed in Smoobu rates and in PriceLabs 3064196, but PriceLabs' P11 Vrbo copy shows 3-10 Jan open (occupancy 0) at £140/£135/£145/£140/£150/£150/£155/£140 (£1,155), refreshed 31 Dec 16:46:29Z and pushed 16:47:27Z; Vrbo live NOT CHECKED (proxy 403); Airbnb id unconfirmed (candidate 1571116366722196727 HTTP 410); Booking.com NOT CHECKED (WAF). Confirm/block 3-10 Jan on Vrbo","source":"Smoobu reservations modifiedFrom 31 Dec 2027-01-01T06:57:18Z; Smoobu rates 06:57:17Z; PriceLabs get_listing_prices _units_0001_7fd3a4c7-bb3d-42f3-8f6c-8571115a102f (vrbo) 2-15 Jan; airbnb.co.uk p11_* 07:01:41Z-07:01:52Z, /rooms/1571116366722196727 HTTP 410 07:03:20Z"},
{"ref":"P12","severity":"high","finding":"PriceLabs re-read the cancellation (t-p12-plcal-3112 fixed): 20 Jan-19 Feb open, PriceLabs = Smoobu £5,928 (was £7,017), £153-£231, min 3; nothing blocks P12 after 6 Jan (handback day 29). Airbnb 1414703602412646285 still applies Monthly 25.0%: 20 Jan-20 Feb -£1,482.00 on £5,928, host side £4,446.00 vs policy £4,742.40 (-£296.40); 28 n -£262.60; short cards 0.765; 1-8 Feb 0.765 with Weekly 15%; Booking.com NOT CHECKED (WAF)","source":"data/snapshots/2027-01-01/raw/prices_2699998.json (refresh 31 Dec 16:44:59Z); Smoobu rates 2027-01-01T06:57:17Z; airbnb.co.uk p12_* 07:01:55Z-07:02:12Z"},
{"ref":"P13","severity":"high","finding":"Both Airbnb listings still Monthly 25% (day 12 on 3090701): 3-31 Jan host side £2,836.50 (3064856, -£189.10) / £3,007.50 (3090701, -£200.50) vs policy 20%; identical cards 25-28 Jan £471.30 each (fourth day); 85 open Smoobu nights priced identically on both twins (16-30 Jan and 70 from 1 Mar)","source":"airbnb.co.uk p13n_01-03_01-31 2027-01-01T07:02:15Z, p13n_01-04_02-01 07:02:17Z, p13n_01-25_01-28 07:02:23Z; Smoobu rates 06:57:17Z"},
{"ref":"SEG (3588993, unmapped)","severity":"high","finding":"January short / 7-night Airbnb cards still exactly 0.720 of Smoobu (3-10 Jan £1,177.20 vs £1,635; 10-17 Jan £1,150.56 vs £1,598; 23-27 Jan £809.28 vs £1,124); 24 Jan-21 Feb (28 n) host side £6,060.00 = policy 0.800; 17-20 / 20-23 Jan correctly not returned; after the 31 Dec 16:50:29Z push 16 Jan rose £250->£320 and 23-30 Jan +£39-£75; Booking.com expected Standard 3-6 Jan £280/£270/£258 NOT CHECKED (WAF)","source":"airbnb.co.uk se4_* 2027-01-01T07:01:14Z-07:01:38Z; Smoobu rates 06:57:17Z vs 2026-12-31T06:57:56Z"},
{"ref":"EW13 / EW19 (unmapped)","severity":"medium","finding":"Next 28-night windows now tested: EW13 8 Feb-8 Mar £4,461.60, 9 Feb-9 Mar £4,480.00, 21 Feb-21 Mar £4,840.00 and EW19 21 Feb-21 Mar £4,954.40 host side = exactly 0.800 of Smoobu (Special offer 20% only; Airbnb adds its own savings): no 0.68 layer on new long stays; booked losses EW13 -£750.24 exact / EW19 -£1,183.20 est. stand; 2-guest searches for 8 and 21 Feb did not return the flats, 1-guest searches did","source":"airbnb.co.uk ew1t_* 2027-01-01T07:02:55Z-07:02:58Z, ew2_02-09_03-09 07:02:50Z; Smoobu rates 06:57:17Z"},
{"ref":"P04 (min stay)","severity":"high","finding":"18-20 Jan still min 2 in Smoobu at £150/£150/£153 (31 Dec £158/£158/£162), re-saved 31 Dec as -10% min 2, against policy P04 min 3; confirm or revert to Corentin","source":"Smoobu rates 2027-01-01T06:57:17Z; reports/2027-01-01/sections/pricelabs.md"},
{"ref":"SEG (fee)","severity":"medium","finding":"t-seg-fee-1312 explained: the extra £15 on the SEG Airbnb card (£165 vs £150 cleaning) is a 'PASS_THROUGH_LINEN_FEE - GBP 15' line in the new booking's Smoobu price details; confirm it is intended or remove it in Airbnb SEG fees","source":"Smoobu reservations 2027-01-01T06:57:18Z; airbnb.co.uk se4_* cards (Smoobu + £165)"},
{"ref":"Portfolio (rate_leak_next_30)","severity":"medium","finding":"No real change: P04 -29.5% -> -31.8% (roll dropped 1 Jan near parity; booked_price -£21; -26.5% incl. VAT); P05 -15.2% -> -18.4% (roll: 1 Jan out, 30 Jan in; booked_price -£147); P06 -46.3% -> -43.0% and P20 -27.0% -> -23.8% 'improve' only because booked_price fell (-£198 / -£113) with no booking; P11 -22.2% (-6.6% incl. VAT); P12 cancelled nights now gone from prices.csv","source":"reports/2026-12-31 and 2027-01-01 kpi_pack.json; data/snapshots/2026-12-31 and 2027-01-01 prices.csv and reservations.csv"},
{"ref":"Portfolio (Airbnb bookings 14 d)","severity":"medium","finding":"Made 19 Dec-1 Jan vs 5-18 Dec: mapped 5 / 26 n / £8,176.96 / £314.50 per night vs 5 / 39 / £6,891.00 / £176.69 (nights -33.3%, per night +78.0% from P05 April mix; excl. P05 £136.28 vs £165.78, -17.8%); SEG +1 / 6 / £903.96 / £150.66; all incl. unmapped 6 / 32 / £9,080.92 vs 9 / 137 / £19,658.32; prior window lost 4 Dec P05 and EW13 bookings to the roll","source":"data/snapshots/2027-01-01/reservations.csv; Smoobu all reservations 2027-01-01T06:57:18Z"},
{"ref":"Portfolio (channel_economics)","severity":"medium","finding":"Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100; warnings empty); paid Airbnb SEG nets £54.76 per £100 PriceLabs, paid Booking.com £60.45-£64.24; Direct not the cheapest; Smoobu = PriceLabs on every open night of all 18 apartments; Vrbo +8% / Direct -10% unconfirmed defaults","source":"reports/2027-01-01/kpi_pack.json; rm/config.py CHANNELS; Smoobu rates 2027-01-01T06:57:17Z vs data/snapshots/2027-01-01/raw/prices_*.json"}
],
"gaps":["Booking.com displayed prices, plan minimums and promotion stacks (SEG, P11 3-10 Jan, P12 reopened nights, P04 18-20 Jan): NOT CHECKED (AWS WAF HTTP 202, 2027-01-01T07:03:29Z)","Vrbo live: NOT CHECKED (proxy 403, 07:03:29Z), incl. whether P11 3-10 Jan is open on Vrbo; Agoda not live; Direct no URL; same-date ordering untested","Vrbo +8% / Direct -10% unconfirmed defaults","P11 block: who made it and why NOT CHECKED; P11 Airbnb listing id unconfirmed (candidate HTTP 410)","SEG 17-22 Jan Airbnb price breakdown and SEG Smoobu Airbnb rule screen NOT CHECKED (second 0.9 layer is inference)","Why 1657859794156786222 returns 410: NOT CHECKED; 1455 checkout, cleaning fee and bookings NOT VERIFIED / not in Smoobu","P12 Airbnb 10-13 Feb not returned (cause NOT CHECKED)","Airbnb breakdowns of P05 18-24 Apr and P20 17-22 Jan: NOT CHECKED","SEG 3-24 Jan and P12 20 Jan-20 Feb Booking.com cancellation fee / payout: NOT CHECKED","Smoobu clock offset unresolved (SEG 17:37 / P11 17:39 are Smoobu time)","EW19 long-stay leak is an estimate; EW 28-night cards compared at 1 search guest (2-guest searches for 8 and 21 Feb did not return them)"]}
```

Data gaps:
- Booking.com displayed prices, plan minimums and promotion stacks (SEG, P11 3-10 Jan, P12's reopened nights, P04 18-20 Jan min 2): NOT CHECKED (AWS WAF challenge, HTTP 202, 07:03:29Z).
- Vrbo: NOT CHECKED (proxy 403, 07:03:29Z). That includes whether P11 3-10 Jan is actually bookable on Vrbo, where PriceLabs' Vrbo copy shows it open. Agoda: not live. Direct: no URL. So the same-date ordering (direct cheapest) cannot be tested.
- Vrbo +8% and Direct -10% markups are config defaults that Corentin has not confirmed.
- P11 block: who made it and why: NOT CHECKED. P11's Airbnb listing id is unconfirmed (the candidate returns 410).
- SEG 17-22 Jan: the Airbnb price breakdown and SEG's Smoobu Airbnb rule screen are NOT CHECKED. The second 0.9 layer is an inference.
- Why Airbnb 1657859794156786222 returns 410 (unlisted, snoozed or removed, and by whom): NOT CHECKED. 1455: checkout and cleaning fee NOT VERIFIED (not run). Its bookings are not in Smoobu.
- P12 Airbnb 10-13 Feb was open in Smoobu but not returned (cause NOT CHECKED).
- Airbnb price breakdowns of P05 18-24 Apr and P20 17-22 Jan: NOT CHECKED.
- SEG 3-24 Jan and P12 20 Jan-20 Feb Booking.com cancellation fee or payout: NOT CHECKED (extranet).
- Smoobu clock offset unresolved, so the 17:37 / 17:39 times are Smoobu time.
- The EW19 long-stay leak is an estimate. The EW 28-night cards were read at 1 search guest, because the 2-guest searches for 8 and 21 Feb did not return them.
