## Channel parity

Run date D = 2027-01-02 (Saturday, GMT). I read `data/policy.json` first. This section does not re-raise anything policy settles: 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), Visibility Booster, the +15% Booking.com markup and derived plans, P13 = one flat, P02/P03/P06/P07 blocks, P14 setup. P11 is Booking.com only (policy `listing_facts.P11`), so a missing P11 Airbnb card is expected.

**Sources (all read-only)**
- **Smoobu GET** at **2027-01-02T06:57:31Z-06:57:32Z**:
  - `/api/rates` for 18 apartments, 2 Jan-10 May 2027.
  - `/api/reservations` `modifiedFrom` 1 Jan, with cancellations (4 records).
  - All reservations Sep 2026-Jun 2027 (**355**, was 353), diffed against the 1 Jan pull: **2 new records, 0 gone, 0 value changes** (3 records only had `modifiedAt` touched: SEG Booking.com 29 Dec-2 Jan, EW13 Airbnb 4 Jan-8 Feb, EW19 Airbnb 22-30 Dec).
  - I used amounts, dates, fees, types and timestamps only. No guest fields, booking numbers or guest counts.
- **PriceLabs**, one call: `get_listing_prices` for the **P11 Vrbo copy** (`_units_0001_7fd3a4c7-...`, vrbo), 2-15 Jan. Everything else comes from `data/snapshots/2027-01-02/` (raw prices refreshed 1 Jan 20:09Z-20:18Z, after both new bookings) and the 1 Jan files.
- **Smoobu = PriceLabs on every open night of all 18 Smoobu apartments** (Smoobu rates 06:57:31Z vs raw prices). There is no push gap anywhere.
- **Live Airbnb**: 38 public airbnb.co.uk map searches (curl), **07:00:37Z-07:02:16Z**, all parsed, none blocked. Two room pages, **07:02:59Z-07:03:01Z**. "Room" means the first price line minus cleaning, after visible discounts, before taxes. "Host side" leaves out the "Airbnb monthly stay savings" line, which Airbnb funds.
- **`channel_checks.csv`**: I created `data/snapshots/2027-01-02/channel_checks.csv` with **33 Airbnb rows**, written under `flock .channel_checks.csv.lock`. Date = check-in. The source column holds the URL, timestamp, stay, search guests, card lines and the Smoobu stay total. Cleaning is excluded, except on 1455 rows (fee NOT CHECKED, so included).
- **Booking.com live: NOT CHECKED.** One plain search (Mile End, 4-7 Feb, 2 adults) at **07:03:13Z** returned an AWS WAF challenge (HTTP 202). I did not retry and tried no other route.
- **Vrbo: NOT CHECKED** (the session proxy refused www.vrbo.com with 403 at 07:03:13Z). **Agoda: NOT CHECKED** (not live, a-agoda-0112). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

**What changed since 1 Jan**
1. **P12 Booking.com 7 Jan-4 Feb (28 n), made 1 Jan 19:19 (Smoobu clock).** It paid **£2,809.76 room incl. VAT = 0.598 of Smoobu (£4,701) and 0.518 of Standard.** That fits the documented P12 Booking.com stack to within £10.79. It is **not** the rate the cancelled 20 Jan-20 Feb stay got (0.416 of Standard) (§1).
2. **SEG Airbnb 6-14 Feb (8 n, 6-13 Feb), made 1 Jan 10:06 (Smoobu clock).** Room **£1,579.00 = exactly 0.720 of Smoobu (£2,193)**. That is **-£285.05 against policy** (weekly 15%) and -£175.40 beyond the kept Special offer. There is no second 0.9 this time. Ledger +£285.05 (§2).
3. **P11 3-10 Jan is now closed in PriceLabs' Vrbo copy** (occupancy 1, "Unavailable", refresh 1 Jan 20:14:36Z). Yesterday's gap is closed in PriceLabs. Vrbo live is still NOT CHECKED (§3).
4. **P04: 1657 is still HTTP 410 (day 6). Unsynced 1455 is still on sale over tonight (2-3 Jan), 15-17 Jan and 21-25 Jan.** 2-4 Jan now costs **£488.75** (was £451.77); every other stay is identical to the penny (§4).
5. **P12 / P13 Airbnb Monthly still 25%.** The **P12 Weekly line is now 18.0%** (15.0% yesterday) (§5, §6).

### 1. P12 Booking.com 7 Jan-4 Feb (28 nights): paid vs Smoobu / PriceLabs / policy

**Smoobu record**
- Channel **Booking.com**. Arrival 7 Jan, departure 4 Feb (**28 nights, 7 Jan-3 Feb**). Created **1 Jan 19:19** (Smoobu clock; 18:19Z if Smoobu is UTC+1). Lead 6 days.
- Price **£2,959.76** = room **£2,809.76** + **£150** cleaning. The price details also show **"VAT - GBP 468.29"**, which is exactly 1/6 of the room. So **the room is VAT-inclusive**, and the room **ex VAT is £2,341.47 = £83.62/n**. That equals PriceLabs' `ADR` 83.62 on every booked night, which confirms PriceLabs stores Booking.com revenue ex VAT.
- Commission **£443.96 = 15.0% of £2,959.76** (room + cleaning). This is a P12 stay, not Camden, so there is no Booster question.

**Paid vs price (28 nights)**

| Basis | 7 Jan-3 Feb | Paid incl. VAT £2,809.76 | Paid ex VAT £2,341.47 |
|---|---|---|---|
| **Smoobu at booking** (1 Jan 06:57:17Z = PriceLabs pushed price; next P12 push 20:09:43Z, after the booking) | **£4,701** | **0.598 (-£1,891.24)** | 0.498 |
| PriceLabs `booked_price` today | £4,673 | 0.601 (-£1,863.24, -39.9%) | 0.501 (-49.9%) |
| Booking.com Standard = ceil(Smoobu x 1.15) per night | £5,422 | 0.518 | 0.432 |
| **Policy: Monthly plan = Standard x 0.80** | **£4,337.60** | **-£1,527.84 (-35.2%)** | - |
| **Monthly plan with the P12 promotions we keep** (Last Minute 15% x Mobile 10% x Genius 15%, per night) | **£2,820.55** | **-£10.79 (-0.4%)** | - |

- **The Booking.com discounts we keep explain the whole gap except £10.79.** Against policy, the stay is -£1,527.84 on the Monthly plan. £1,517.05 of that is the kept stack (0.8 x 0.85 x 0.9 x 0.85 = 0.520 of Standard). The remaining £10.79 is within one push of Smoobu moving; it is not a finding.
  - This is the closest fit. The rate plan name and the promotion lines are NOT CHECKED (extranet, t-bcom-breakdown-1511). Adding the documented 5% occupancy step gives £2,679.5, which is too low. So this stay does **not** carry that step.
- **Is it the same plan and markup as earlier P12 Booking.com stays? Commission yes; effective rate no.**

| P12 Booking.com stay | Nights | Room incl. VAT | x Smoobu at booking | x Standard | Commission |
|---|---|---|---|---|---|
| 28 Dec-6 Jan (made 3 Dec) | 9 | £1,853.07 | 0.743 | 0.645 | 15.0% of room + cleaning |
| 20 Jan-20 Feb (made 29 Dec, **cancelled**) | 31 | £3,051.13 | 0.480 | 0.416 (£569 below the documented stack) | 15.0% |
| **7 Jan-4 Feb (new, made 1 Jan)** | **28** | **£2,809.76** | **0.598** | **0.518 (documented stack, no occupancy step)** | **15.0%** |

  - The +15% markup is the same on all three; Smoobu = PriceLabs at each booking.
  - The new stay paid **£100.35 incl. VAT per night, against £98.42 on the cancelled one**. Its nights overlap 20 Jan-3 Feb, so on the overlap it is slightly better than the booking it replaces.
- **Against PriceLabs on the same nights:** these are the nights where Reyhan saved -15% rows on 31 Dec (pricelabs section, a-reyhan-0101), plus the reopened cancelled nights. Smoobu at booking (£4,701) already carried those cuts.
- **Net to owner:** £2,809.76 x 0.85 = **£2,388.30**, which is **£50.80 per £100 Smoobu** (ex VAT £42.34).
  - The same 28 nights on Airbnb at today's P12 monthly card (0.750 host side) would net **£63.38 per £100 (about £2,979, +£591)**. At policy 20% it would be £67.60.
  - **Booking.com nets less than Airbnb here**, which breaks the rule that Booking.com must net at least what Airbnb nets.
- **Calendars:** Smoobu 7 Jan-3 Feb is closed. PriceLabs 7 Jan-3 Feb is Booked (listing_data next_30 97%). **PriceLabs' P12 Vrbo copy shows next_30 97%**, so the Vrbo calendar has the stay (pushed 1 Jan 20:14:15Z).
- **What it decides:** P12 is now committed to **4 Feb**. a-p12-handback-0412 can only be about nights from 4 Feb on.
  - `data/policy.json` `handbacks.P12` (last night 13 Dec) is now wrong in practice. It also makes `rm/analyse.py` drop P12 from the pack, so P12 has `rate_leak_next_30: null`. Manually, over the 28 booked nights in the 2-31 Jan window (3-5 Jan plus 7-31 Jan, all Booking.com), it is **-44.1% ex VAT / -32.9% incl. VAT**.
  - Setting: Corentin to update `policy.json` `handbacks.P12` (record: managed to at least 3 Feb).

### 2. SEG (3588993, unmapped) 6-14 Feb: the 7th Smoobu record (a-airbnb-rules day 65)

**Smoobu record**
- Channel **Airbnb**. Type "modification of booking" (the label on every Airbnb record, not a change). Arrival 6 Feb, departure 14 Feb (**8 nights, 6-13 Feb**).
- Created **1 Jan 10:06** (Smoobu clock; 09:06Z if UTC+1). Lead 36 days.
- Price **£1,744.00** = host fee £270.32 (**15.5%**) + payout £1,473.68. Not yet paid.
- Price details list no linen line this time. PriceLabs `ADR` 197.38 x 8 = **room £1,579.00**, which leaves **£165 in fees** (the £150 cleaning plus, by inference, the £15 linen pass-through; t-seg-linen-0101).
- The brief said "about 6-11 Feb". PriceLabs and Smoobu both show **6-13 Feb** closed (8 nights).

**Paid vs price**

| Basis | 6-13 Feb (8 n) | Ratio | Gap |
|---|---|---|---|
| Smoobu at booking (1 Jan 06:57:17Z; 290/276/260/259/260/264/289/295) | £2,193 | **0.7200** (= 0.9 x 0.8 exactly) | - |
| PriceLabs `booked_price` today | £2,186 | 0.7223 | - |
| **Policy (8 nights: weekly 15%)** | **£1,864.05** | - | **-£285.05 (-15.3%)** |
| Policy with the 20% Special offer we keep (replaces the weekly) | £1,754.40 | - | **-£175.40 (hidden 0.9 layer)** |

- **Layers:** the visible Special offer 20% plus the hidden 0.9 seen on every SEG card (0.720, the same as today's cards).
  - **No second 0.9, and no weekly 15% line.** The 17-22 Jan stay (0.648) had an extra 0.9 that this 8-night stay lacks, so yesterday's "5+ night -10%" inference is not supported on a 7+ night stay. The SEG rule screen is NOT CHECKED.
- **Net** about £1,334.26 on the room = **£60.84 per £100 Smoobu**.
- **Ledger (a-airbnb-rules, day 65): +£285.05 -> £8,562.57 confirmed / £11,161.43 including estimates; 17 of 18 post-21 Oct Airbnb bookings below policy.** Of the £285.05, £109.65 is the Special offer beyond the weekly (a visible discount we keep) and £175.40 is the hidden layer.
- **Timing:** SEG was pushed 1 Jan 20:18:11Z, after this booking. PriceLabs next_60 went 13% -> 25%.
- Settings:
  - Smoobu > Channel Manager > Airbnb > SEG > Default pricing rules: remove the hidden -10%. Keep the Special offer.
  - Read this booking's Airbnb price breakdown first (Airbnb > Reservations > this stay > price details).

### 3. P11 3-10 Jan block: closed in Smoobu, PriceLabs and now PriceLabs' Vrbo copy (t-p11-block-0101)

- **Smoobu:** the "Blocked channel" record (arrival 3 Jan, departure 11 Jan, £0, created 31 Dec 17:39 Smoobu clock) is unchanged. Rates 3-10 Jan are `available` 0.
- **PriceLabs 3064196:** 3-10 Jan closed (listing_data next_7 100%).
- **PriceLabs Vrbo copy:** today `get_listing_prices` shows **3-10 Jan occupancy 1, `demand_desc` "Unavailable", `user_price` -1** (refresh **1 Jan 20:14:36Z**, pushed 20:15:13Z). listing_data next_7 is 100% (was 20% next_30 yesterday, now 43%).
  - **So the Vrbo calendar that PriceLabs reads now has 3-10 Jan closed.** Yesterday's flag is resolved in PriceLabs. Vrbo live is NOT CHECKED (proxy 403).
  - 11-14 Jan are open on the Vrbo copy at £150 / £160 / £155 / £160.
- **Booking.com** (P11's only channel): NOT CHECKED (WAF).
- **Still open:** who made the block and why (t-p11-block2029-2311).
- P11 11-14 Jan in Smoobu: £142 / £149 / £157 / £159, min 3 / 3 / **2 / 2** (13-14 Jan 3 -> 2 today). The a-discount-cut ask (-5%, min 2) is not done.

### 4. P04 (critical): 1657 still gone; unsynced 1455 still on sale over booked nights, tonight included (t-p04-1657gone-2812 day 6, t-p04-doublebook day 64)

- **1657859794156786222: HTTP 410** ("404 Page Not Found - Airbnb") at **07:02:59Z**, the **sixth day**. It is in none of today's 19 P04 searches (2 wide-box at 07:01:22Z / 07:01:25Z, 17 tight-box).
- **1455876748739910219: HTTP 200** at **07:03:01Z**. It is still P04's only live Airbnb listing.
- Smoobu 3562176 at 06:57:31Z: 2-3 Jan, 15-17 Jan and 21-25 Jan closed. The in-house Airbnb stay runs 27 Dec-4 Jan.

**1455 prices include cleaning (fee NOT CHECKED).**

| Stay | 2 search guests | 4 search guests | Smoobu 3562176 | vs 1 Jan |
|---|---|---|---|---|
| **2-4 Jan (check-in TODAY, tonight)** | **£488.75 (07:00:37Z)**, no discount line | £488.75 (07:01:14Z) | **booked (in-house stay)** | **+£36.98** (was £510.50 - £58.73 Last-minute = £451.77) |
| **2-5 Jan** | **£652.80 (07:00:40Z)** (£747.00 - £94.20 Last-minute) | - | 2-3 Jan booked | +£53.39 (was £599.41) |
| **3-5 / 3-6 Jan** | £419.64 / £566.52 (07:00:42Z / 07:00:45Z) | - | 3 Jan booked | 3-5 identical |
| **15-18 / 14-17 / 15-17 / 16-18 Jan** | £543.57 / £542.80 / £402.81 / £404.34 (07:00:48Z-07:00:56Z) | 15-17 £402.81 (07:01:17Z) | 15-17 Jan booked | identical |
| **21-26 Jan (Booking.com stay)** | **£828.90 (07:00:58Z)** | £828.90 (07:01:20Z) | booked | identical |
| 21-24 / 23-26 / 24-27 Jan | £548.92 / £543.56 / £541.27 (07:01:01Z-07:01:07Z) | - | booked | identical |
| 4-7 / 26-29 Jan (open) | £561.16 / £542.80 | - | £325 / £402 | identical |

- **Tonight (2-3 Jan) is still for sale on 1455** at 07:00:37Z and 07:01:14Z while the in-house stay runs to 4 Jan. **No 2-4 Jan collision is visible:** 1455 still offers those nights, so it has not been booked through 1455 as of 07:01:14Z. 1455's own bookings are not in Smoobu (NOT VERIFIED).
- **Checkout: NOT RUN, so NOT VERIFIED.** The evidence is search-card availability plus a room page that loads.
- 1455 still sells 2-night stays (2-4, 3-5, 15-17, 16-18 Jan) against the P04 minimum of 3.
- **Block status on 1455, yesterday's top item 1: not done** (2-4, 14-20 and 21-26 Jan all still offered).

**Settings, unchanged since 28 Dec, none done**
1. **Airbnb 1455876748739910219 > Calendar: block 2-4 Jan now (tonight), then 14-20 Jan and 21-26 Jan.**
2. Airbnb > Listings: find out why 1657859794156786222 is gone. Relist it and confirm its Smoobu link to 3562176.
3. Then unlist 1455 or map it.

**P04 min stay against policy (min 3, never fewer):**
- 18-20 Jan is still min 2 (£133 / £133 / £136).
- **13-14 Jan went 3 -> 2 today** (£115 / £117).
- Both go to Corentin as "confirm or revert" (a-reyhan-0101 / a-reyhan-3012).
- Feb 1-12 went 4 -> 3. That matches a-p04-dec-0912's Feb min 3 ask; who made the change is NOT CHECKED.
- Booking.com display: NOT CHECKED (WAF).

### 5. P12: what is left open after the new stay (t-p12-monthly25-3112)

- **Open in Smoobu: 97 nights = 6 Jan (1 night, £281, min 1) and every night from 4 Feb to 10 May.** 4 Feb-3 Mar is 28 nights at £6,044, min 3.
- 6 Jan was min 3 -> 1 (orphan night between the two Booking.com stays).

| Airbnb 1414703602412646285 | Stay (lead) | Smoobu | Card | Displayed room | vs expected |
|---|---|---|---|---|---|
| 6-7 Jan (4) | 1 n | £281 | hidden 0.9 + Last-minute -£37.94 | £214.96 (0.765; 1-night cleaning taken as £125, NOT CHECKED) | -23.5% |
| **4 Feb-4 Mar (33)** | **28 n** | **£6,044** | **Monthly stay discount -£1,511.00 = 25.0%** (Airbnb adds -£145.17) | **£4,533.00 host side (0.750)** | **-£302.20 vs £4,835.20** |
| **4-11 Feb (33)** | 7 n | £1,444 | hidden 0.9 + **Weekly stay discount -£233.93 = 18.0%** | £1,065.67 (0.738) | **-13.2% (-£161.73) vs £1,227.40** |
| 10-13 Feb (39) | 3 n | £633 | hidden 0.9 only | £569.70 (0.900) | -10.0% |
| 4-7 Feb (33) | 3 n | £625 (open, min 3) | **not returned** (07:01:36Z; cause NOT CHECKED) | - | - |
| 7-10 Jan / 20-23 Jan | - | booked | not returned (07:01:30Z / 07:01:33Z) | - | closed correctly |

- **Monthly is still 25%.** Setting: Airbnb 1414703602412646285 > Pricing > Discounts > Monthly 25% -> 20% (+£302.20 on the 4 Feb-4 Mar card).
- **New: the Weekly line is 18.0%.** Yesterday's 1-8 Feb card showed £181.19 on £1,207.80 = 15.0%.
  - Setting: Airbnb 1414703602412646285 > Pricing > Discounts > Weekly 18% -> 15% (policy). If the Airbnb screen still says 15%, check Smoobu > Channel Manager > Airbnb > P12 length-of-stay rules.
- Booking.com 4-7 Feb expected Standard = £233 + £240 + £248 = **£721**. NOT CHECKED (WAF).

### 6. P13 (one flat): Monthly 25% on both listings (t-p13-monthly25-0512 day 13 on 3090701)

| Listing | Stay (lead) | Smoobu | Monthly line | Host side | vs policy 20% |
|---|---|---|---|---|---|
| 3064856 (1571600691689064213) | 4 Jan-1 Feb (2) | £3,969 | -£992.25 (25.0%) | £2,976.75 (0.750) | **-£198.45** |
| 3090701 (1587576514709814818) | 4 Jan-1 Feb (2) | £4,209 | -£1,052.25 (25.0%) | £3,156.75 (0.750) | **-£210.45** |
| 3064856 | 5 Jan-2 Feb (3) | £4,019 | -£1,004.75 (25.0%) | £3,014.25 | -£200.95 |
| 3090701 | 5 Jan-2 Feb (3) | £4,238 | -£1,059.50 (25.0%) | £3,178.50 | -£211.90 |

- Short stays: 5-8 Jan £295.28 / £338.12 (0.765 both).
- **Twins:** Smoobu has **84 open nights priced identically on both**: 17-31 Jan (15; 16 Jan no longer identical) and 69 from 1 Mar (t-p13-parent-2712).
- Settings:
  - Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 25% -> 20%.
  - PriceLabs 3064856 > untick "copy to children".

### 7. `rate_leak_next_30` (pack): no real change; every move is the roll or a `booked_price` move

- Window: 2-31 Jan. Expected = today's `booked_price`, which moves daily.
- Paid = `booked_adr`, **ex VAT on Booking.com**. "Incl. VAT" grosses Booking.com nights up by 1.2.

| Flat | 1 Jan | 2 Jan | Why it moved | Incl. VAT |
|---|---|---|---|---|
| P04 | -31.8% (8 n) | **-28.7% (7 n)** | **"Improvement" with no booking.** The roll dropped 2 Jan (£134.59 vs £124, above reference); `booked_price` -£113 (16-17 Jan -£32 / -£17, 22-25 Jan -£15 to -£16 each) | **-21.9%** (4 Booking.com n) |
| P05 | -18.4% (11 n) | **-23.3% (11 n)** | **Not real.** The roll dropped 2 Jan (£637.74 vs £434) and added 31 Jan (£330.10 vs £378); `booked_price` -£83 (16 Jan -£61) | n/a (Airbnb) |
| P06 | -43.0% (9 n) | -43.5% (8 n) | Roll (2 Jan dropped); `booked_price` -£64 (16-20 Jan); numbers only (policy) | -35.2% |
| P11 | -22.2% (3 n) | **-36.9% (2 n)** | **Roll only.** 2 Jan (£233.84 vs £246) left; 16-17 Jan remain. All Booking.com | **-24.3%** |
| P20 | -23.8% (12 n) | -25.8% (11 n) | Roll (2 Jan, -12%, dropped); `booked_price` +£15 | unchanged (Airbnb) |
| **P12** | not in pack | **not in pack (handback exclusion)** | **Real: new 28-night Booking.com stay** at £83.62 ex VAT vs avg `booked_price` £166.46 | **-32.9%** (manual, 28 n incl. 3-5 Jan) |

- Only P12's move comes from a booking, and the pack cannot see it.
- Settings (pipeline):
  - t-rateleak-vat-3012: in `rm/audit.py` `rate_leak`, gross up Booking.com by 1.2 and freeze the reference at the booking date.
  - Today's prices.csv also drops `booked_price` on P12's check-in night, 7 Jan (raw has 166).
- SEG / EW13 / EW19 are not in the pack (not in id_map).

### 8. Discount stacking seen (2 Jan)

| Channel / flat | Active discounts seen | Effective vs Smoobu / PriceLabs |
|---|---|---|
| Airbnb synced, within 28 days | hidden 0.9 + Last-minute 15% | **0.765** (P05, P12, P13 x2, P20) |
| Airbnb synced, lead 29+ | hidden 0.9 | **0.900** (P05 14-18 Feb, P12 10-13 Feb) |
| Airbnb P12, 7 n, lead 33 | hidden 0.9 + **Weekly 18%** (new) | **0.738** |
| Airbnb 28+ n, P13 x2 and P12 | **Monthly 25%**, no hidden layer | **0.750** host side (0.726 with Airbnb-funded savings) |
| Airbnb SEG cards (4 n) | hidden 0.9 + Special offer 20% | **0.720** (3-7 Jan, 24-28 Jan, 14-18 Feb) |
| **Airbnb SEG paid 6-13 Feb (new, 8 n)** | hidden 0.9 + Special offer 20%; no weekly line; no second 0.9 | **0.720** |
| Airbnb SEG paid 17-22 Jan (1 Jan report) | hidden 0.9 + Special offer 20% + a further 0.9 | 0.648 |
| Airbnb 1455 (unsynced) | own static prices; Last-minute line on some stays | not comparable (includes cleaning) |
| **Booking.com paid, P12 7 Jan-4 Feb (new)** | +15%, Monthly 20% + Last Minute 15% + Mobile 10% + Genius 15% (best fit, £10.79 off; lines NOT CHECKED) | **0.598 of Smoobu (0.518 of Standard)** |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED (WAF 07:03:13Z) |

### 9. Parity table

- Expected = Smoobu x (1 + markup) x (1 - channel discount) x the policy stay discount where one applies. Airbnb markup is 0%. Booking.com Standard = ceil(Smoobu x 1.15).
- Displayed = room after visible discounts, before taxes, excluding cleaning; host side on monthly cards.
- Source = the matching row in `data/snapshots/2027-01-02/channel_checks.csv` (URL + timestamp) unless stated.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P12** | Booking.com paid (new) | **7 Jan-4 Feb, 28 n (6)** | - | £4,701 at booking | Monthly £4,337.60 (kept promos £2,820.55) | **£2,809.76 incl. VAT** | **-35.2% vs Monthly (-£1,527.84); -0.4% vs kept stack** | **FLAG (size; nets below Airbnb)** | Smoobu reservations 06:57:32Z; Smoobu rates 1 Jan 06:57:17Z; raw/prices_2699998.json |
| **SEG** | Airbnb paid (new) | **6-14 Feb, 8 n (36)** | - | £2,193 at booking | £1,864.05 (weekly 15%) | **£1,579.00** | **-15.3% (-£285.05)** | **FLAG** | Smoobu reservations 06:57:32Z; raw/prices_3588993.json |
| SEG | Airbnb | 3-7 / 24-28 Jan / 14-18 Feb | 4 | £978 / £1,124 / £1,193 | same | £704.16 / £809.28 / £858.96 | -28.0% x3 | FLAG | se4_* 07:02:00Z-07:02:05Z |
| SEG | Airbnb | 6-9 / 8-11 Feb | 4 | booked | not for sale | not returned | - | OK | se4_02-06_02-09 07:01:54Z, se4_02-08_02-11 07:01:57Z |
| **P04 synced 1657** | Airbnb | 4-7 / 26-29 Jan | 2 | £325 / £402 | same | **not returned; room page HTTP 410** | - | **FLAG: listing gone (day 6)** | p04x_* 07:01:22Z-07:01:25Z; room page 07:02:59Z |
| **P04 unsynced 1455** | Airbnb | **2-4 / 2-5 / 3-5 / 3-6 Jan** | 2 and 4 | **booked** | not for sale | **£488.75 / £652.80 / £419.64 / £566.52 incl. cleaning** | n/a | **FLAG: booked nights on sale (tonight)** | p04t2_* / p04t4_01-02_01-04 07:00:37Z-07:01:14Z |
| **P04 unsynced 1455** | Airbnb | **15-18 / 14-17 / 15-17 / 16-18 Jan** | 2 and 4 | **booked 15-17 Jan** | not for sale | **£543.57 / £542.80 / £402.81 / £404.34 incl. cleaning** | n/a | **FLAG** | p04t2_* 07:00:48Z-07:00:56Z, p04t4_01-15_01-17 07:01:17Z |
| **P04 unsynced 1455** | Airbnb | **21-26 / 21-24 / 23-26 / 24-27 Jan** | 2 and 4 | **booked (Booking.com stay)** | not for sale | **£828.90 / £548.92 / £543.56 / £541.27 incl. cleaning** | n/a | **FLAG** | p04t2_* 07:00:58Z-07:01:07Z, p04t4_01-21_01-26 07:01:20Z |
| P04 unsynced 1455 | Airbnb | 4-7 / 26-29 Jan (open) | 2 | £325 / £402 | not synced | £561.16 / £542.80 incl. cleaning | n/a | FLAG (only live P04 listing) | p04t2_01-04_01-07, p04t2_01-26_01-29 |
| P11 | Vrbo (PriceLabs copy) | 3-10 Jan | - | blocked | not for sale | **Unavailable (occupancy 1)** | - | **OK (fixed since 1 Jan)** | get_listing_prices Vrbo copy (refresh 1 Jan 20:14:36Z) |
| P11 | Vrbo live / Booking.com | 3-10 Jan | 2 | blocked | not for sale | NOT CHECKED: proxy 403 / AWS WAF 07:03:13Z | - | - | - |
| **P12** | Airbnb | **4 Feb-4 Mar, 28 n (33)** | 2 | £6,044 | £4,835.20 (20%) | **£4,533.00 host side (Monthly 25%)** | **-6.25% (-£302.20)** | **FLAG** | p12_02-04_03-04 07:01:38Z |
| **P12** | Airbnb | **4-11 Feb, 7 n (33)** | 2 | £1,444 | £1,227.40 (15%) | **£1,065.67 (Weekly 18%)** | **-13.2% (-£161.73)** | **FLAG** | p12_02-04_02-11 07:01:41Z |
| P12 | Airbnb | 6-7 Jan, 1 n (4) | 2 | £281 | same | £214.96 | -23.5% | FLAG | p12_01-06_01-07 07:01:27Z |
| P12 | Airbnb | 10-13 Feb (39) | 2 | £633 | same | £569.70 | -10.0% | FLAG | p12_02-10_02-13 07:01:44Z |
| P12 | Airbnb | 4-7 Feb (33) | 2 | £625 (open) | same | not returned (cause NOT CHECKED) | - | - | p12_02-04_02-07 07:01:36Z |
| P12 | Booking.com | 4-7 Feb | 2 | £625 | Standard £721 | NOT CHECKED: AWS WAF 07:03:13Z | - | - | - |
| **P13 3064856** | Airbnb | 4 Jan-1 Feb, 28 n (2) | 4 | £3,969 | £3,175.20 | £2,976.75 host side | **-6.25% (-£198.45)** | FLAG | p13n_01-04_02-01 07:01:46Z |
| **P13 3090701** | Airbnb | 4 Jan-1 Feb, 28 n (2) | 4 | £4,209 | £3,367.20 | £3,156.75 host side | **-6.25% (-£210.45)** | FLAG | p13n_01-04_02-01 07:01:46Z |
| P13 3064856 / 3090701 | Airbnb | 5 Jan-2 Feb, 28 n (3) | 4 | £4,019 / £4,238 | £3,215.20 / £3,390.40 | £3,014.25 / £3,178.50 | -6.25% x2 | FLAG | p13n_01-05_02-02 07:01:49Z |
| P13 3064856 / 3090701 | Airbnb | 5-8 Jan (3) | 4 | £386 / £442 | same | £295.28 / £338.12 | -23.5% x2 | FLAG | p13n_01-05_01-08 07:01:52Z |
| P20 | Airbnb | 22-25 Jan (20) | 2 | £622 | same | £475.82 | -23.5% | FLAG | p20_01-22_01-25 07:02:16Z |
| P20 | Airbnb | 6-9 Jan | 2 | 8-9 Jan booked | not for sale | not returned | - | OK | p20_01-06_01-09 07:02:14Z |
| P05 | Airbnb | 24-28 Jan (22) / 14-18 Feb (43) | 4 | £1,438 / £1,540 | same | £1,100.06 / £1,386.00 | -23.5% / -10.0% | FLAG | se4_01-24_01-28 07:02:05Z, se4_02-14_02-18 07:02:00Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF challenge 07:03:13Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (403, 07:03:13Z) / not live / no URL | - | - | - |

**Realised since yesterday:**
- P12 Booking.com 7 Jan-4 Feb: +28 nights, +£2,809.76 room incl. VAT (£2,341.47 ex VAT). It is -£1,527.84 against the Monthly plan, and all but £10.79 of that is kept Booking.com promotions.
- SEG 6-13 Feb: +8 nights, +£1,579.00. It is -£285.05 against policy, of which £175.40 is hidden.

The open-card gaps overlap, so do not add them. The largest are:
- P05 24-28 Jan £337.94
- SEG 14-18 Feb £334.04 and 24-28 Jan £314.72
- P12 28-night monthly £302.20
- P13 monthly about £198-£212 (one flat)

### 10. Net to owner per £100 Smoobu / PriceLabs base (`channel_economics`)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| **Booking.com paid, P12 7 Jan-4 Feb (new)** | **£59.77 incl. VAT** | **£50.80** (ex VAT £42.34) |
| Booking.com paid, P11 15-18 Jan / P04 21-26 Jan (carried) | £75.58 / £71.12 | £64.24 / £60.45 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.765 / 0.750 / 0.738 / 0.720 (today's cards) | £90.00 / £76.50 / £75.00 / £73.80 / £72.00 | £76.05 / £64.64 / £63.38 / £62.36 / £60.84 |
| **Airbnb paid, SEG 6-13 Feb (new, 0.720)** | **£72.00** | **£60.84** |
| Airbnb paid, SEG 17-22 Jan (0.648) | £64.80 | £54.76 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- Airbnb net = room x 0.845 (host fee 15.5%, confirmed again on the SEG record). Booking.com net = room x 0.85 (15.0% on room + cleaning, confirmed on the P12 record).
- `channel_economics` is identical to 1 Jan and `warnings` is empty. In the model, Booking.com nets more than Airbnb (£97.75 vs £84.50).
- **In paid data the order reverses.** The new P12 Booking.com stay nets **£50.80**, below every Airbnb outcome seen (£54.76-£76.05) and below what the same 28 nights would net on the P12 Airbnb monthly card (£63.38).
- **"Direct is the cheapest guest price" fails.** Every Airbnb card (0.720-0.900) and every paid Booking.com stay is at or below the Direct model (0.90). Same-date ordering against displayed Booking.com, Vrbo and Direct: NOT CHECKED.

### 11. Fees and min stay

- **Cleaning reconciles on every card:** P05 £195; P12 / P13 / P20 £150; SEG £165 (£150 + £15 linen).
  - The P12 1-night card was read at £125 (same as 2 nights). That gives exactly 0.9 / 0.765, but it is NOT CHECKED.
  - 1455 fee: NOT CHECKED.
- **The new SEG record shows no PASS_THROUGH_LINEN_FEE line.** PriceLabs ADR implies £165 of fees anyway (t-seg-linen-0101 stays open).
- **Displayed min stay matches Smoobu on every date tested.** Exceptions:
  - 1455 sells 2-night stays against the P04 minimum of 3.
  - Smoobu P04 is min 2 on 13-14 Jan (new) and 18-20 Jan, against policy.
- Min-stay changes in Smoobu since 1 Jan:
  - P04 13-14 Jan 3 -> 2 and 1-12 Feb 4 -> 3.
  - P11 13-14 Jan 3 -> 2.
  - P12 6 Jan 3 -> 1.
  - SEG 15-16 Jan 3 -> 2, 4 Feb 3 -> 2 and 5 Feb 4 -> 2 (gaps either side of the new stay).
  - P06 29-30 Jan 3 -> 2 (numbers only).
  - 31 Mar / 1 Apr / 1 May month-end minimums eased by 1-2 nights on several flats (PriceLabs rolling rule).
  - P05 1-13 Apr 5 -> 4.
- Booking.com plan minimums (t-bcom-minstay-1811): NOT CHECKED (WAF).

### 12. Airbnb bookings made 20 Dec-2 Jan vs 6-19 Dec

- Basis: Smoobu, channel Airbnb, by created date. Room = `total_gbp` (`basePrice`) for mapped flats.
- Unmapped = Smoobu price minus £150 cleaning and the extra-guest fee; SEG also minus the £15 linen fee (room matches PriceLabs ADR).
- No Airbnb cancellation in either window. 1455 is excluded because its bookings are not in Smoobu (NOT CHECKED).

| Ref | Last 14 (20 Dec-2 Jan): bookings / nights / £ / £ per night | Prior 14 (6-19 Dec) |
|---|---|---|
| P04 | 2 / 6 / £630.35 / £105.06 | 0 |
| **P05** | **2 / 15 / £6,677.91 / £445.19** | 1 / 9 / £1,917.74 / £213.08 |
| P06 (policy block) | 0 | 1 / 8 / £2,085.00 / £260.62 |
| P13 | 0 | 1 / 7 / £773.06 / £110.44 |
| P20 | 1 / 5 / £868.70 / £173.74 | 2 / 15 / £2,115.20 / £141.01 |
| **Portfolio (mapped)** | **5 / 26 / £8,176.96 / £314.50** | **5 / 39 / £6,891.00 / £176.69** |
| Mapped excl. P05 | 3 / 11 / £1,499.05 / £136.28 | 4 / 30 / £4,973.26 / £165.78 |
| **SEG** | **2 / 14 / £2,482.96 / £177.35** (17-22 Jan + **6-13 Feb new**) | 0 |
| EW13 + EW19 | 0 | 4 / 98 / £12,767.32 / £130.28 |
| **All incl. unmapped** | **7 / 40 / £10,659.92 / £266.50** | **9 / 137 / £19,658.32 / £143.49** |

- **Mapped: count 5 vs 5, nights 26 vs 39 (-33.3%), paid per night +78.0%.** The per-night rise is mix (two April P05 stays).
- **Excluding P05: -17.8% per night.**
- Nothing rolled out of either window today. The only change against 1 Jan is the new SEG booking.
- There has been **no new mapped Airbnb booking since 28 Dec**.
- Paid vs policy, last 14 days:
  - P05 18-24 Apr -£878.21
  - P05 29 Apr-8 May -£673.98
  - SEG 17-22 Jan -£491.04
  - **SEG 6-13 Feb -£285.05 (new)**
  - P20 17-22 Jan -£153.30
  - P04 21-24 Dec -£105.52
  - P04 15-18 Jan -£88.13
- **a-airbnb-rules ledger, day 65: £8,562.57 confirmed / £11,161.43 including estimates; 17 of 18.**

### Issues ordered by £ impact

1. **Critical: hidden Airbnb layers, day 65 (a-airbnb-rules).** New realised loss **SEG 6-13 Feb -£285.05** against policy (0.720 = 0.9 x 0.8; -£175.40 beyond the kept Special offer). Ledger **£8,562.57 confirmed / £11,161.43 including estimates; 17 of 18 below policy.** Every synced card today is still 0.765 within 28 days and 0.900 beyond.
   - Setting: Smoobu > Channel Manager > Airbnb > each flat (SEG included) > Default pricing rules. Remove the hidden -10%, the Last-minute 15% within 28 days and any 5+ night -10%. Keep the visible weekly / monthly discounts and the SEG Special offer.
   - Read the SEG 6-13 Feb and 17-22 Jan breakdowns first.
2. **Critical: P04 (t-p04-doublebook day 64, t-p04-1657gone-2812 day 6).** Unsynced 1455 (HTTP 200, 07:03:01Z) sells **tonight: 2-4 Jan £488.75** (up £36.98 since yesterday) and 2-5 Jan £652.80 while the in-house stay runs to 4 Jan. It also still sells 15-17 Jan and the Booking.com 21-25 Jan stay at prices identical to the penny (07:00:37Z-07:01:20Z). 1657 is still HTTP 410 (07:02:59Z). Checkout: NOT VERIFIED.
   - Settings: Airbnb 1455876748739910219 > Calendar: **block 2-4 Jan now**, then 14-20 and 21-26 Jan. Then relist 1657859794156786222, confirm its Smoobu link, and unlist or map 1455.
3. **High: P12 Booking.com 7 Jan-4 Feb paid £2,809.76 incl. VAT = 0.598 of Smoobu.** This is -£1,527.84 against the Monthly plan. The kept promotions (Monthly + Last Minute 15% + Mobile + Genius 15%) explain all but £10.79, so it is not unexplained.
   - **But it nets £50.80 per £100, below Airbnb (£63.38 on today's monthly card; about £591 less over the stay).** Commission is 15.0%, the same as earlier P12 stays. The effective rate is better than the cancelled stay (0.518 vs 0.416 of Standard).
   - Settings, for Corentin to decide (Booking.com discounts are kept by policy):
     - Booking.com extranet > P12 (Mile End) > Promotions: whether Last Minute 15% should apply to 28+ night stays, and Genius Level 2&3 (15%; Camden and Shepherd's Bush were set to Level 1 on 21 Oct).
     - Record P12 as managed to at least 3 Feb in `policy.json` `handbacks`.
4. **High: P12 Airbnb Monthly still 25% (t-p12-monthly25-3112) and Weekly now 18%.**
   - 4 Feb-4 Mar host side £4,533.00 vs £4,835.20 (-£302.20).
   - 4-11 Feb £1,065.67 vs £1,227.40 (-£161.73).
   - Setting: Airbnb 1414703602412646285 > Pricing > Discounts > Monthly 20%, Weekly 15%.
5. **High: SEG open cards at 0.720** (14-18 Feb £858.96 vs £1,193; 24-28 Jan £809.28 vs £1,124). Covered by item 1; keep the Special offer.
6. **High: P13 Airbnb Monthly 25% on both listings** (-£198.45 / -£210.45 per 4 Jan-1 Feb stay, one flat). 84 identical open nights.
   - Setting: Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly 20%; PriceLabs 3064856 untick copy to children.
7. **High (policy rule): P04 min 2 on 13-14 Jan (new today) and 18-20 Jan.** Send to Corentin as "confirm or revert" (min 3).
8. **Medium: `rate_leak_next_30` moves are roll or `booked_price` moves** (P04 "improves" to -28.7% with no booking; P11 -36.9% is the roll). The only real move, P12, is hidden by the handback exclusion.
   - Setting: `rm/audit.py` `rate_leak`: gross up Booking.com by 1.2 and freeze the reference (t-rateleak-vat-3012); update `policy.json` `handbacks.P12`.
9. **Resolved / closable:** the P11 Vrbo-copy part of t-p11-block-0101. PriceLabs' Vrbo copy now shows 3-10 Jan unavailable (refresh 1 Jan 20:14:36Z). Vrbo live and block author/reason are still NOT CHECKED.

```json
{"findings":[
{"ref":"SEG (3588993, unmapped)","severity":"critical","finding":"New Airbnb booking 6-14 Feb (8 n, 6-13 Feb), created 1 Jan 10:06 Smoobu clock (lead 36): Smoobu price £1,744.00 = host fee £270.32 (15.5%) + payout £1,473.68; room £1,579.00 (PriceLabs ADR 197.38 x 8; £165 fees, no linen line itemised) = exactly 0.720 of Smoobu at booking £2,193 (0.9 hidden x 0.8 Special offer; no weekly line, no second 0.9); -£285.05 vs policy (weekly 15%, £1,864.05), -£175.40 beyond the kept Special offer. a-airbnb-rules ledger day 65: £8,562.57 confirmed / £11,161.43 incl. estimates; 17 of 18 post-21 Oct Airbnb bookings below policy","source":"Smoobu reservations modifiedFrom 1 Jan and all-reservations diff 2027-01-02T06:57:32Z; Smoobu rates 2027-01-01T06:57:17Z; data/snapshots/2027-01-02/raw/prices_3588993.json (refresh 1 Jan 20:18:10Z)"},
{"ref":"P04","severity":"critical","finding":"Unsynced Airbnb 1455876748739910219 (HTTP 200 07:03:01Z) still sells booked nights incl. TONIGHT, prices incl. cleaning, 2 and 4 search guests: 2-4 Jan £488.75 (was £451.77; in-house stay to 4 Jan), 2-5 £652.80 (was £599.41), 3-5 £419.64, 3-6 £566.52, 15-18 £543.57, 14-17 £542.80, 15-17 £402.81, 16-18 £404.34, Booking.com 21-26 £828.90, 21-24 £548.92, 23-26 £543.56, 24-27 £541.27 (all but 2-4/2-5 identical to the penny); still sells 2-night stays vs min 3; no 2-4 Jan 1455 sale visible (still offered at 07:01:14Z); checkout not run = NOT VERIFIED. Synced 1657859794156786222 HTTP 410 (07:02:59Z, day 6), in 0 of 19 P04 searches. None of yesterday's blocks done","source":"airbnb.co.uk p04t2_*/p04t4_* 2027-01-02T07:00:37Z-07:01:20Z, p04x_* 07:01:22Z-07:01:25Z; /rooms/1657859794156786222 HTTP 410 07:02:59Z; /rooms/1455876748739910219 HTTP 200 07:03:01Z; Smoobu rates 06:57:31Z; data/snapshots/2027-01-02/channel_checks.csv"},
{"ref":"P12","severity":"high","finding":"New Booking.com 7 Jan-4 Feb (28 n), created 1 Jan 19:19 Smoobu clock: room £2,809.76 incl. VAT (VAT £468.29 = 1/6; ex VAT £2,341.47 = £83.62/n = PriceLabs ADR) + £150 cleaning; commission £443.96 = 15.0% of room + cleaning. 0.598 of Smoobu at booking £4,701 (0.601 of booked_price £4,673; -49.9% ex VAT), 0.518 of Standard £5,422; -£1,527.84 vs Monthly plan £4,337.60, of which the kept P12 stack Monthly x Last Minute 15% x Mobile 10% x Genius 15% explains all but £10.79 (best fit, lines NOT CHECKED; no occupancy step). Same +15% markup and 15.0% commission as earlier P12 stays but a different effective rate: 0.645 (28 Dec-6 Jan) / 0.416 (cancelled 20 Jan-20 Feb) / 0.518 of Standard. Nets £50.80 per £100 Smoobu vs £63.38 on today's P12 Airbnb 28-night card (about -£591 over the stay): Booking.com nets below Airbnb. P12 committed to 3 Feb; policy.json handbacks.P12 (13 Dec) now excludes P12 from the pack","source":"Smoobu reservations 2027-01-02T06:57:32Z; Smoobu rates 2027-01-01T06:57:17Z; data/snapshots/2027-01-02/raw/prices_2699998.json (refresh 1 Jan 20:09:42Z); rm/analyse.py handback filter; reports/2026-12-30 and 2026-12-31 sections/channel.md"},
{"ref":"P12 (Airbnb)","severity":"high","finding":"Left open after the new stay: 6 Jan (1 n, £281, min 1) and every night 4 Feb-10 May (4 Feb-3 Mar 28 n £6,044). Airbnb 1414703602412646285 Monthly still 25.0%: 4 Feb-4 Mar -£1,511.00, host side £4,533.00 vs £4,835.20 (-£302.20); NEW Weekly line 18.0% (4-11 Feb -£233.93 on £1,299.60; 15.0% on 1 Jan): £1,065.67 vs £1,227.40 (-£161.73); 6-7 Jan 0.765; 10-13 Feb 0.900; 4-7 Feb open but not returned (cause NOT CHECKED); Vrbo copy next_30 97% (stay reached Vrbo calendar)","source":"airbnb.co.uk p12_* 2027-01-02T07:01:27Z-07:01:44Z; airbnb.co.uk p12_02-01_02-08 2027-01-01T07:02:06Z; Smoobu rates 06:57:31Z; raw/listing_data.json"},
{"ref":"P13","severity":"high","finding":"Both Airbnb listings still Monthly 25% (day 13 on 3090701): 4 Jan-1 Feb host side £2,976.75 (3064856, -£198.45) / £3,156.75 (3090701, -£210.45) vs policy 20%; 5 Jan-2 Feb -£200.95 / -£211.90; short stays 0.765; 84 open Smoobu nights identical on both twins (17-31 Jan and 69 from 1 Mar)","source":"airbnb.co.uk p13n_* 2027-01-02T07:01:46Z-07:01:52Z; Smoobu rates 06:57:31Z"},
{"ref":"P04 (min stay)","severity":"high","finding":"Smoobu P04 13-14 Jan went min 3 -> 2 today (£115/£117) and 18-20 Jan stays min 2 (£133/£133/£136), against policy P04 min 3: confirm or revert to Corentin; 1-12 Feb 4 -> 3 matches a-p04-dec-0912 (author NOT CHECKED)","source":"Smoobu rates 2027-01-02T06:57:31Z vs 2027-01-01T06:57:17Z"},
{"ref":"P11","severity":"medium","finding":"3-10 Jan block now closed in PriceLabs' Vrbo copy too (occupancy 1, Unavailable, user_price -1; refresh 1 Jan 20:14:36Z, push 20:15:13Z; listing_data next_7 100%) - the 1 Jan flag is resolved in PriceLabs; Smoobu block unchanged (created 31 Dec 17:39 Smoobu clock); Vrbo live and Booking.com NOT CHECKED; block author/reason NOT CHECKED; 11-14 Jan £142-£159, min 3/3/2/2","source":"PriceLabs get_listing_prices _units_0001_7fd3a4c7-bb3d-42f3-8f6c-8571115a102f (vrbo) 2-15 Jan; Smoobu reservations and rates 2027-01-02T06:57:31Z-06:57:32Z"},
{"ref":"SEG (3588993, unmapped)","severity":"high","finding":"Open Airbnb cards still exactly 0.720 of Smoobu (3-7 Jan £704.16 vs £978; 24-28 Jan £809.28 vs £1,124; 14-18 Feb £858.96 vs £1,193); 6-9 / 8-11 Feb correctly not returned; card fees £165 (£150 + £15 linen) though the new record lists no linen line (t-seg-linen-0101)","source":"airbnb.co.uk se4_* 2027-01-02T07:01:54Z-07:02:05Z; Smoobu rates 06:57:31Z"},
{"ref":"Portfolio (rate_leak_next_30)","severity":"medium","finding":"No real move except P12, which the pack cannot see: P04 -31.8% -> -28.7% (roll dropped 2 Jan above reference; booked_price -£113; -21.9% incl. VAT); P05 -18.4% -> -23.3% (roll: 2 Jan £637.74 out, 31 Jan £330.10 in; booked_price -£83); P06 -43.5% (-35.2% incl. VAT); P11 -22.2% -> -36.9% (roll only; -24.3% incl. VAT); P20 -25.8% (roll); P12 null because policy handback 13 Dec filters it: manual -44.1% ex VAT / -32.9% incl. VAT on 28 n; prices.csv drops booked_price on P12 7 Jan","source":"reports/2027-01-01 and 2027-01-02 kpi_pack.json; data/snapshots/2027-01-01 and 2027-01-02 prices.csv and reservations.csv; rm/analyse.py"},
{"ref":"Portfolio (Airbnb bookings 14 d)","severity":"medium","finding":"Made 20 Dec-2 Jan vs 6-19 Dec: mapped 5 / 26 n / £8,176.96 / £314.50 per night vs 5 / 39 / £6,891.00 / £176.69 (nights -33.3%, per night +78.0% from P05 April mix; excl. P05 £136.28 vs £165.78, -17.8%); SEG 2 / 14 / £2,482.96 / £177.35 (new 6-13 Feb); all incl. unmapped 7 / 40 / £10,659.92 / £266.50 vs 9 / 137 / £19,658.32 / £143.49; no mapped Airbnb booking since 28 Dec","source":"data/snapshots/2027-01-02/reservations.csv; Smoobu all reservations 2027-01-02T06:57:32Z"},
{"ref":"Portfolio (channel_economics)","severity":"medium","finding":"Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100; warnings empty) but paid data reverses it: P12 Booking.com nets £50.80 per £100 Smoobu (ex VAT £42.34) vs Airbnb paid £54.76-£60.84 and cards £60.84-£76.05; Direct not the cheapest; Smoobu = PriceLabs on every open night of all 18 apartments; Vrbo +8% / Direct -10% unconfirmed defaults","source":"reports/2027-01-02/kpi_pack.json; rm/config.py CHANNELS; Smoobu rates 2027-01-02T06:57:31Z vs data/snapshots/2027-01-02/raw/prices_*.json"}
],
"gaps":["Booking.com displayed prices, promotion lines, rate plan of the P12 7 Jan-4 Feb stay and plan minimums: NOT CHECKED (AWS WAF HTTP 202, 2027-01-02T07:03:13Z; extranet not accessible)","Vrbo live: NOT CHECKED (proxy 403, 07:03:13Z); Agoda not live; Direct no URL; same-date ordering untested","Vrbo +8% / Direct -10% unconfirmed defaults","SEG 6-13 Feb and 17-22 Jan Airbnb price breakdowns and SEG Smoobu Airbnb rule screen NOT CHECKED; whether the £15 linen fee was charged on 6-13 Feb is inferred from PriceLabs ADR","P12 Airbnb Weekly 18%: whether set on Airbnb or in Smoobu NOT CHECKED; P12 4-7 Feb not returned (cause NOT CHECKED); P12 1-night cleaning fee assumed £125","Why 1657859794156786222 returns 410: NOT CHECKED; 1455 checkout, cleaning fee and bookings NOT VERIFIED / not in Smoobu","P11 block author and reason NOT CHECKED; Vrbo live closure NOT CHECKED","Who changed P04 13-14 Jan to min 2 and 1-12 Feb to min 3: NOT CHECKED (pricelabs section / logs)","Smoobu clock offset unresolved (10:06 / 19:19 are Smoobu time)","P12 / SEG Booking.com cancellation fee or payout on the earlier cancellations (a-bcom-cancel): NOT CHECKED"]}
```

Data gaps:
- Booking.com: displayed prices, promotion lines, the rate plan of the P12 7 Jan-4 Feb stay and plan minimums were NOT CHECKED (AWS WAF challenge, HTTP 202, 07:03:13Z). The stack fit in §1 is an inference.
- Vrbo: NOT CHECKED (proxy 403, 07:03:13Z). Agoda: not live. Direct: no URL. So the same-date ordering (direct cheapest) cannot be tested.
- Vrbo +8% and Direct -10% markups are config defaults that Corentin has not confirmed.
- SEG 6-13 Feb and 17-22 Jan: the Airbnb breakdowns and SEG's Smoobu rule screen are NOT CHECKED. The linen fee on 6-13 Feb is inferred from the PriceLabs ADR.
- P12 Airbnb Weekly 18%: where it is set is NOT CHECKED. P12 4-7 Feb open but not returned (cause NOT CHECKED). The P12 1-night cleaning fee was taken as £125.
- Why Airbnb 1657859794156786222 returns 410: NOT CHECKED. 1455: checkout and cleaning fee NOT VERIFIED (not run). Its bookings are not in Smoobu.
- P11 block: author and reason NOT CHECKED. Vrbo live closure NOT CHECKED.
- Who set P04 13-14 Jan min 2 and 1-12 Feb min 3: NOT CHECKED.
- Smoobu clock offset unresolved, so 10:06 / 19:19 are Smoobu time.
- Cancellation fee or payout on the earlier P12 / SEG Booking.com cancellations (a-bcom-cancel): NOT CHECKED.
