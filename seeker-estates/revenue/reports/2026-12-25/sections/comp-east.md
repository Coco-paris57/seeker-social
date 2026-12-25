# Competitor positioning: EAST batch (D = 2026-12-25, Friday, Christmas Day)

Batch: P04 (plus 1455, its unsynced Airbnb copy) and P12, with numbers only for P07, P09 and P15.
- **P01:** comp set retired (P01 left management, last night 20 Dec). No P01 search and no P01 row.
- **Not priced here:** Scott Ellis Gardens and Eagle Wharf 13/19 (comp-central covers them). No SEG or EW rows from comp-east.
- **P07** is blocked on purpose (policy). **P09** is handed back. **P15** has no listing in this account (t-unmapped). Numbers only; nothing proposed.
- **P12:** `handbacks.P12` (last night 13 Dec) still stands, but Airbnb still sells P12 (a-p12-handback-0412, **day 22**). Reyhan saved two more P12 overrides on 24 Dec (details below). P12 is shown two ways: handback-aware (nothing proposed) and continuing.

**Method (same as 24 Dec)**
- **Comp ids:** the stored set, unchanged. **No comp replaced today.** All 31 stored and own room pages are live (read 07:06:30-07:07:15Z).
  - Unpriced, and not replaced because we have no inventory there: P09 49956451 and 52679401 (0 of 10 stays, fifth day), P15 1528442618668335413 (0 of 10).
- **Stays** (the same for comps and for ours; `date` in `comps.csv` = check-in):
  - Core, every ref: tonight 25-26 Dec; this Fri-Sun 25-27 Dec; midweek Tue-Thu 29-31 Dec; NYE 31 Dec-2 Jan; **next Fri-Sun 1-3 Jan (new)**; 19-21, 21-24, 22-25 and 23-25 Jan (for day-over-day comparison); **30 days out 24-26 Jan (new)**.
  - January weekends 8-11, 15-18 and 29 Jan-1 Feb (22-25 Jan is in the core list). Half-term weekend 12-15 Feb.
  - P04 extras: 2-4, 2-5 and 3-5 Jan (the 1455 checks); 4-7 and 12-15 Jan; **18-21 Jan (new: first arrival after the new booking)**; 25-28 Jan; 5-9 and 16-20 Feb.
  - P12 extras: 25-28 Dec; **26-28 Dec (new)**; 6-9, 10-13 and 18-21 Jan; 5-8 Feb. Dropped because they are now in the past: 24-25, 24-27 and 24-28 Dec.
- **Access (public Airbnb pages only, 0 failures):**
  - 12 targeted 1455/1657 searches in a 0.15 km box, 06:58:43-06:59:01Z.
  - 73 wide map searches, paginated to the end, 06:59:07-07:06:22Z.
  - 297 rechecks in a 0.3 km box (0.15 km for our own listings), 07:07:15-07:14:31Z, with 23 hits.
  - 292 listing pages (31 stored or ours, 261 band), 07:06:30-07:20:58Z.
  - **Booking.com and Vrbo: NOT CHECKED.** No bot-check bypass was tried, and the proxy refuses Vrbo. Cancellation policy: NOT CHECKED.
- **Price basis:**
  - Airbnb = search-card total / nights, after visible discounts, with cleaning and the Airbnb fee **included**; taxes are not shown separately.
  - PriceLabs room = `prices.csv` of 25 Dec (room only, cleaning **excluded**). The P12 night of 25 Dec comes from `get_listing_prices` (£212).
  - Band = every Airbnb listing in the same searches with the same bedrooms, 10+ reviews, inside the radius.
- **Supported range:** from comp median x (1 + `quality_premium`) up to the comp median, converted to a room price with that stay's card/room ratio. It needs comp n of 3 or more; otherwise the band median is used (labelled).
- **Market:** `get_listing_neighborhood_market`, 2BR category (Nearby Listings, Airbnb). P04 has 92 active listings, P12 126. **This is the same tool and series as 24 Dec, so day-over-day market percentiles are like-for-like from today.**
- **PriceLabs (read-only; 6 calls, each sent alone in its own message; all returned status 200):**
  1. `get_listing_neighborhood_market` P04
  2. `get_listing_neighborhood_market` P12
  3. `get_listing_date_overrides` P04 (25 Dec-23 Feb)
  4. `get_listing_date_overrides` P12 (same window)
  5. `get_user_logs` (listing log, P04 + P12, 24-25 Dec)
  6. `get_listing_prices` P12, 25-28 Dec
- **Data written:** `data/snapshots/2026-12-25/comps.csv`. Other agents had already written 5,106 lines, header identical. Under `flock data/snapshots/2026-12-25/.comps.csv.lock` I appended **1,306 rows**, giving 6,412 lines, all with 11 columns:
  - 431 `comp-east`: every stored comp x stay; NOT RETURNED rows are kept with a blank price; 29297702 is excluded as placeholder-like (over £1,000/n).
  - 718 `east-refband`.
  - 157 `east-ours`: Airbnb cards incl. 1455, PriceLabs room rows, and 24 targeted-check rows.

## What changed since 24 Dec (this batch)
1. **P04 sold 15-18 Jan** (Airbnb, booked on 24 Dec, 22 days' lead).
   - The sale went to the synced listing 1657. On 24 Dec at 06:58Z its card for that exact stay was **£426 (£142/n, strike £475)**: P33 vs comps, -28.6% vs the comp median £199 (n 3), with all three nights under market P25.
   - Today 1657 is not returned on any stay that touches 15-17 Jan. It is returned on 18-21 Jan (£428).
   - The unsynced 1455 asked £544 for the same stay on both days.
   - **PriceLabs has not seen the booking.** The P04 `last_refreshed_at` is 24 Dec 07:17:50Z, and 15-17 Jan still show open at £126/£126/£123. So `occupancy_next_30` of **37% (was 40%) is window roll and excludes the sale.** With it, the next 30 nights are 14 of 30 = **47%** vs market 21% (inference from Smoobu reservations + the PriceLabs calendar).
   - Brief's question on `total_gbp`: £286.87 (incl. £142 cleaning; commission £66.48) is far below the £426 card. What `total_gbp` holds is **NOT CHECKED** here; it is not called a leak (see a-airbnb-rules / a-extra-guest).
2. **1455 still sells 2-5 Jan (day 56), and now also sells over the new 15-17 Jan stay** (table below).
3. **P12: two new saves by Reyhan on 24 Dec** (listing log; same user id 209350 as the read-only connector, see the brief):
   - **14:57:30Z:** 24-25 Dec -12% -> **-20%, min 3**. Room on 25 Dec £232 -> **£212**. The night is unsold (`occupancy` 0), and min 3 still makes tonight unbookable as a 1-2 night stay.
   - **14:57:41Z:** 2-9 Jan -5% -> **-10%**. 2-5 Jan are booked, so only 6-9 Jan is affected: 6 Jan 211 -> 196, 7 Jan 210 -> 198, 8 Jan 196 -> 204 (engine), 9 Jan 190 -> 181.
   - The P12 push of 24 Dec 14:58:03Z (wave b) came **22 s after the 14:57:41Z save**, so that push had a save behind it (for the pricelabs auditor).
4. **P04: no save.** `get_user_logs` has 0 entries for 3562176 and the overrides are identical (latest edit 20 Dec 11:22:09Z). The P04 push of 24 Dec 07:17:51Z (wave a) has no P04 save in the listing log.
   - Engine moves with no save: **8 Jan 116 -> 138 (+£22)**; 9 Jan-22 Feb mostly +£1-2; 23 Jan 137 -> 130; 22 Feb 168 -> 144. Cause NOT CHECKED (no `reason` call).
5. **Comps:**
   - **P04:** 1193087690344044898 raised every January/February stay by £9-25/n (12-15 Jan 236 -> 261; now £256-261 flat). 1387112821878102742 raised 8-11 Jan 172.67 -> 184. 1733027244747346716 fell £2-5.
   - **P12:** **1670196516322802487 cut to £210 flat on every January stay** (was £220-230; 29 Jan-1 Feb £218.33). **1098554019818216597 cut 25-28 Dec £359.33 -> £292.33** (-£67/n). 1077363497194834681 fell £3-10 on 6-13 Jan.
   - **P09:** 1501211872839579235 is no longer returned on 29-31 Dec or NYE (sold or closed, NOT VERIFIED).
   - **P15:** 1617544963466664181 fell on 23-25 Jan (203 -> 183) and 22-25 Jan (189.67 -> 176.33).
   - Reviews: 1387112821878102742 31 -> 32; 1670196516322802487 4.79 (24) -> 4.80 (25); 1034861651385070287 25 -> 26.
6. **Market:**
   - Base summary: P04 2BR 143/174/217/273 (n 92; 24 Dec the same, n 93). P12 2BR 161/205/240/300 (n 126; 24 Dec 162/206/245/300, n 127).
   - Daily (like-for-like): P04 4-18 Jan occupancy 10.4% vs STLY 13.5% (unchanged); 19-31 Jan 8.8% vs 12.0%; **half term 12-20 Feb 15.2% vs STLY 10.1%** (up from 14.3%).
   - P12: Christmas 25-27 Dec 53.1% vs STLY 69.5%; 6-18 Jan 16.7% vs 28.9%; February 12.9% vs 12.8%. P50 is flat on both (±£1).
7. **Tonight (25 Dec):** P04 is booked (24-27 Dec stay). P12 is open at £212 with min 3: unsold, and not bookable as a 1-2 night stay. In the 0.15 km recheck at 07:11:42Z it was not returned for 25-26 Dec.

## Priority 1: P04 Barking (in management)
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). 1657 has 4.33 from 12 reviews; the comp median is 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **`recommend`** (median stored-comp percentile **P27**, n 10):
  - 30 days, PriceLabs 37% vs 21%: **raise +10%** ("booked +16% vs market but priced at P27: under-priced").
  - With the 15-18 Jan sale (47%, inference): also **raise +10%**.
  - 60 days, 18% vs 14%: **raise +5%** ("in line with market but priced below what quality supports (P27)").
- **Booked:** 21 Dec-4 Jan, so Christmas, 29-31 Dec, NYE and 1-3 Jan are all sold. Also **15-18 Jan (new)**.
- **60-day market position** (room vs the 2BR series):
  - 4-18 Jan: **10 of 15 PriceLabs-open nights strictly under P25**, or 7 of the 12 truly open nights (9-14 and 18 Jan). Our median is £125 vs market P50 £155.6.
  - 19-31 Jan: 4 of 13 under P25.
  - 1-20 Feb: 0 of 20 (our median £144 vs P50 £164.4).

| Stay | 1657 card £/n | Room avg | Comp median (n), ours vs, pctl | Band median (n) | Supported -> room | Market pctl |
|---|---|---|---|---|---|---|
| **1-3 Jan** (next Fri-Sun) | booked | 166.00 | 211.50 (1) | 196 (3) | n/a | P42 |
| 4-7 Jan | 154.00 (24 Dec 155) | 139.33 | 196.17 (4), -21.5%, P25 | 203.67 (13) | **+8% to +27%** -> 151-177 | P37 |
| **8-11 Jan** (Fri-Mon) | 142.67 (136.33) | 124.33 | 193.33 (7), -26.2%, P29 | 187.5 (18) | **+15% to +36%** -> 143-168 | at or below P25 |
| 12-15 Jan | 141.33 | 122.67 | 204.50 (4), -30.9%, P25 | 197.83 (14) | **+23% to +45%** -> 151-177 | at or below P25 |
| **15-18 Jan** (Fri-Mon) | **SOLD** (24 Dec card 142.00) | 125.00 (PriceLabs still open) | 199.00 (3); sold at -28.6%, P33 | 197.83 (12) | n/a | at or below P25 |
| 18-21 Jan (new) | 142.67 | 124.33 | 161.67 (5), -11.8%, P40 | 196.67 (15) | -4% to +13% -> 120-141 (inside) | at or below P25 |
| 21-24 Jan | 152.00 (158.67) | 129.00 | 199.00 (3), -23.6%, P33 | 199 (11) | +11% to +31% -> 144-169 | at or below P25 |
| **22-25 Jan** (Fri-Mon) | 159.33 (166) | 130.67 | 203.67 (4), -21.8%, P25 | 203.67 (14) | +9% to +28% -> 142-167 | at or below P25 |
| 23-25 / **24-26 Jan** (30 days out) | not bookable (min 3) | 131.50 / 133.00 | 203.50 (4) / 199.00 (5) | 208.5 (12) / 210 (15) | n/a | P27 / P31 |
| 25-28 Jan | 166.33 (164.33) | 132.00 | 185.33 (7), -10.3%, P43 | 197.83 (16) | -5% to +11% -> 125-147 (inside) | P31 |
| **29 Jan-1 Feb** (Fri-Mon) | 168.33 (167.33) | 134.33 | 193.33 (7), -12.9%, P29 | 196.67 (17) | -2% to +15% -> 131-154 (inside, low end) | P28 |
| 5-9 Feb (4 n) | 166.00 | 144.75 | 188.50 (5), -11.9%, P20 | 190 (15) | -4% to +14% -> 140-164 (inside, low end) | P34 |
| **12-15 Feb** (half-term weekend) | not bookable (min 4) | 148.67 | 205.67 (4) | 218.67 (14) | n/a | P36 |
| **16-20 Feb** (4 n, half term) | 177.75 (177.5) | 158.00 | 256.25 (1) THIN | 229 (13), -22.4%, P31 | **+10% to +29%** (band) -> 173-204 | P40 |

**What the 15-18 Jan booking does to the P04 January call: it strengthens it and shrinks it by three nights. It does not withdraw it.**
- The stay sold at the bottom of the comp range: P33, -28.6% vs median, under market P25. It sold on the cheaper of our two Barking listings (£426 vs £544 on 1455 for the same stay). That fits a price that is low enough to sell, not one that is too high.
- It lifts P04's next-30 lead over market from +16 to **+26 points** (47% vs 21%). `recommend` stays "raise +10%" either way.
- The market is still soft (January occupancy 2.7-3.2 points under STLY). That is why the stated override cap (+5% / 0%) is kept, not the full +10%.
- **Reyhan's -10% on 4-31 Jan is still not supported** (a-p04-dec-0912 / a-reyhan-1912). Re-sized on today's prices with 15-17 Jan removed:
  - **4-14 Jan and 18 Jan: -10% -> +5%.** 12 open nights, £1,537 -> £1,792, **+£255** list (24 Dec: 15 nights, +£314).
  - **19-31 Jan: -10% -> 0%.** 13 nights, £1,701 -> £1,890, **+£189** list (24 Dec +£187).
  - Upper bound at the 47% booked rate: (£255 + £189) x 0.47 = **about £209** (estimate, list prices before the Airbnb layer).
- 18-21 Jan now sits inside its range (the comp n rose to 5 with the cheap 1561622457725657732). A +5% on 18 Jan alone (£122 -> about £142) is still inside the 120-141 range at the top end. Keep 18 Jan in the block or leave it at -10%; it is one night (about £20).
- **February: the 20 Dec -5% min 4 is still not supported** (a-reyhan-2012):
  - 5-9 Feb is at P20, -11.9%, and its range starts at -4%. 1-17 Feb -5% -> -2%: £2,441 -> £2,518 (**+£77**).
  - **Half term: 18-20 Feb -5% -> +5%**, £511 -> £565 (**+£54**). Evidence: 16-20 Feb -22.4% vs band (n 13); half-term market occupancy 15.2% vs STLY 10.1%.
  - min 4 -> 3 as in a-reyhan-2012. With min 4, 12-15 Feb (comps £205.67, n 4) cannot be sold as a Fri-Mon.
- PriceLabs still holds 15-17 Jan as open nights. The calendar refresh is PriceLabs' job, not a price action; it goes to a-tidy and the PriceLabs auditor.

### Unsynced Airbnb 1455876748739910219: does it still sell 2-5 Jan, and 15-18 Jan? (t-p04-doublebook, day 56)
Own nights (Smoobu reservations and `prices.csv` of 25 Dec):
- **2-3 Jan BOOKED** (Airbnb 27 Dec-4 Jan); 4 Jan open (min 3).
- **15, 16 and 17 Jan BOOKED** (Airbnb 15-18 Jan, made 24 Dec). PriceLabs still shows these open.

| Stay (adults 4) | Targeted 0.15 km search (UTC, total) | Wide search (UTC, total) | 24 Dec | Overlap with booked nights |
|---|---|---|---|---|
| **2-4 Jan** (2 n) | **bookable**, 2026-12-25 06:58:43-06:58:44Z, **£452 (£226/n), strike £511** | bookable, 07:01:58Z, £452 | £452 | 2 and 3 Jan |
| **2-5 Jan** (3 n) | **bookable**, 06:58:44-06:58:46Z, **£600 (£200/n), strike £685** | bookable, 07:02:03Z, £600 | £600 | 2 and 3 Jan |
| **3-5 Jan** (2 n) | **bookable**, 06:58:46-06:58:47Z, **£420 (£210/n)** | bookable, 07:02:09Z, £420 | £420 | 3 Jan |
| 2-3 Jan (1 n) | not returned, 06:58:47-06:58:49Z | – | not returned | (min stay or closed, NOT VERIFIED) |
| **15-18 Jan** (3 n) | **bookable**, 06:58:49-06:58:50Z, **£544 (£181.33/n), strike £619** | bookable, 07:02:59Z, £544 | £544 (strike £619) | **15, 16, 17 Jan (new booking)** |
| 15-17 Jan (2 n) | **bookable**, 06:58:50-06:58:52Z, £403 (strike £453) | – | – | 15, 16 Jan |
| 16-18 Jan (2 n) | **bookable**, 06:58:52-06:58:54Z, £405 (strike £455) | – | – | 16, 17 Jan |
| 14-17 Jan (3 n) | **bookable**, 06:58:54-06:58:55Z, £543 | – | – | 15, 16 Jan |
| 16-19 Jan (3 n) | **bookable**, 06:58:55-06:58:56Z, £544 (strike £619) | – | – | 16, 17 Jan |
| 17-20 Jan (3 n) | **bookable**, 06:58:56-06:58:58Z, £540 (strike £614) | – | – | 17 Jan |
| 29-31 Dec, 31 Dec-2 Jan | not returned, 06:58:58-06:59:01Z | not returned | not returned | booked |

- **Answer:**
  - **Yes on 2-5 Jan.** On 25 Dec at 06:58:43-06:58:47Z, 1455 was bookable on three stays covering the booked 2-3 Jan, at the same totals as on 22, 23 and 24 Dec (£452 / £600 / £420). Day 56.
  - **Yes on 15-18 Jan.** At 06:58:49-06:58:58Z it was bookable on six stays covering the newly booked 15-17 Jan (£403-£544). The synced 1657 is correctly closed on all of them (not returned in the same searches and in the 07:09:02Z recheck).
  - **1455 now overlaps two confirmed stays.**
- **Close 2-3 Jan and 15-17 Jan on 1455 now.** Then close everything booked on 3562176, then unlist or block it and map it to 3562176, as in t-p04-doublebook.
- It still accepts **2-night stays** (2-4, 3-5, 15-17, 16-18 Jan), which breaks `listing_facts.P04.min_stay_rule` (never under 3).
- Price, for the record: `quality_premium(4.69, 4.83)` = -0.056. 1455 asks +19% to +29% over 1657 on the same stays (15-18 Jan £181.33 vs £142; 8-11 Jan £180.33 vs £142.67). The action is closing nights, not price.

## Priority 2: P12 Mile End (handback unconfirmed, day 22)
- **Still on Airbnb? Yes.** Listing 1414703602412646285, 4.27 (15), is bookable on 13 of 20 stays.
  - Not bookable: tonight 25-26 and 25-27 Dec (min 3); 29-31 Dec, NYE and 1-3 Jan (booked 28 Dec-6 Jan); 23-25 and 24-26 Jan (min 3).
- **Quality:** `quality_premium(4.27, 4.80)` = **-0.15** (cap). The comp median is 4.80 from 25 reviews (gap -10).
- **`recommend`** (median stored-comp percentile **P29**, n 12):
  - 30 days: **raise +5%** ("in line with market but priced below what quality supports (P29)").
  - 60 days: **fix-listing** ("behind market -9% while already at P29: conversion/visibility problem, not price").
- **60-day market position:** 25-27 Dec median £276 vs P50 £227.9 (P43-P76). January P56-P65; February P63-P68. **No night under P25.**

| Stay | Card £/n | Room avg | Comp median (n), vs, pctl | Band median (n), vs, pctl | Supported (basis) -> room | Market | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **25-26 Dec** (tonight) | not bookable (min 3) | 212.00 (24 Dec 232) | none | 256.5 (4) | n/a | P43 | min 3 blocks tonight; unsold |
| 25-27 Dec (Fri-Sun) | not bookable (min 3) | 244.00 | none | 251.5 (4) | n/a | P59 | min 3 |
| **25-28 Dec** | **268.00 (24 Dec 252.67), strike £919 total** | 256.33 (264.67) | 292.33 (1) THIN | 246 (6), +8.9%, P67 | -22% to -8% (band) -> 200-235 | P67 | card above band; see note |
| 26-28 Dec (new) | 276.00 | 278.50 | none | 313.75 (4), -12.0%, P50 | -3% to +14% (band) -> 269-317 | P76 | inside: hold |
| 29 Dec-3 Jan | booked | 319.5 / 317.5 / 275 | – | 280 (5) / 402 (3) / 306.5 (8) | n/a | P79-P83 | sold |
| **6-9 Jan** | 202.67 (207.33) | 199.33 (205.67) | 253.50 (4), **-20.1%, P0** | 226.5 (20) | **+6% to +25%** -> 212-249 | P62 | **Reyhan's -10% goes against the comps** |
| **8-11 Jan** (Fri-Mon) | 195.33 (195.67) | 189.67 | 253.50 (4), -22.9%, P0 | 225 (23) | **+10% to +30%** -> 209-246 | P57 | same DSO |
| 10-13 Jan | 190.33 (191.67) | 183.33 | 217.50 (6), -12.5%, P33 | 199.83 (22) | -3% to +14% -> 178-210 | P56 | inside, low end |
| **15-18 Jan** (Fri-Mon) | 198.67 (200.67) | 194.33 | 225.00 (5), -11.7%, P20 | 222 (21) | -4% to +13% -> 187-220 | P59 | inside, low end |
| 18-21 Jan | 192.33 (194.33) | 186.00 | 217.50 (6), -11.6%, P33 | 211.67 (25) | -4% to +13% -> 179-210 | P58 | inside |
| 19-21 Jan | 207.00 (209) | 188.50 | 223.75 (4), -7.5%, P25 | 208.25 (14) | -8% to +8% -> 173-204 | P60 | inside |
| 21-24 Jan | 210.00 (223.33) | 197.00 | 225.00 (5), -6.7%, P20 | 213.17 (22) | -9% to +7% -> 179-211 | P61 | inside |
| **22-25 Jan** (Fri-Mon) | 222.00 (235.33) | 201.00 | 225.00 (5), -1.3%, P40 | 224 (23) | -14% to +1% -> 173-204 | P63 | inside |
| 23-25 / **24-26 Jan** (30 days out) | not bookable (min 3) | 201.5 / 198 | 210 (3) / 223.75 (4) | 227.5 (17) / 196 (20) | n/a | P65 / P64 | – |
| **29 Jan-1 Feb** (Fri-Mon) | 233.00 | 203.00 | 225.00 (5), +3.6%, P60 | 224 (25) | -18% to -3% -> 167-196 | P63 | hold room (28-day layer) |
| 5-8 Feb | 240.00 (241.67) | 211.00 | 253.50 (4), -5.3%, P50 | 236.5 (24) | -10% to +6% -> 189-223 | P65 | inside: hold |
| **12-15 Feb** (half-term weekend) | 247.67 (249) | 219.33 | 282.00 (3), -12.2%, P33 | 236.67 (19) | -3% to +14% -> 212-250 | P68 | inside: hold |

- **Note on 25-28 Dec:** the card rose 6% overnight (£758 -> £804 total) while the room fell (£794 -> £769). Card 25-28 Dec minus card 26-28 Dec gives about **£252 on the card for the 25 Dec night vs £212 room**. As on 24 Dec (about £265 vs £233), the same-day Airbnb night looks un-updated, or carries a same-day rule (inference, NOT VERIFIED; a-airbnb-rules).
- **Continuing case (updates a-p12-hold):**
  - **6-9 Jan: Reyhan's -10% (24 Dec 14:57:41Z) is not supported.** P12 is at P0 vs comps (-20.1%), and the range starts at +6%. Back to 0%: 4 open nights, £779 -> £866, **+£87** list (replaces the 24 Dec "-5% -> 0%, +£42").
  - **10-14 Jan -5% -> 0%:** £922 -> £972 (**+£50**), unchanged.
  - 15 Jan onwards: hold (inside the range).
  - Christmas: 26-28 Dec is inside: hold. 25 Dec lapses tonight: the -20% / min 3 (14:57:30Z) left it unsold. No proposal for a night that has already started.
- **Handback-aware view:** under policy none of these nights is ours, so nothing is proposed. **Reyhan's two 24 Dec saves on P12 join the three 23 Dec saves (a-reyhan-2312) for Corentin, as "confirm or revert".** This sits with a-p12-handback-0412 (day 22): confirm the handback and close P12, or record that P12 continues.

## Numbers only: P01 (retired), P07, P09, P15
- **P01:** comp set retired. Nothing searched.
- **P07 Woolwich** (blocked on purpose): 1BR band only (no stored comps).
  - Band medians: 25-26 Dec £191 (n 3); 25-27 Dec £191 (5); 29-31 Dec £232.50 (2); NYE £222 (1); 1-3 Jan £176.50 (5); 19-21 Jan £172 (5); 21-24 Jan £169 (7); 22-25 Jan £184.67 (5); 23-25 Jan £179 (6); 24-26 Jan £174.25 (6).
  - Nothing proposed (policy).
- **P09 Greenwich** (handed back):
  - Comp medians: 19-21 Jan £172 (n 2); 21-24 / 22-25 Jan £196.67 (3); 23-25 Jan £200.50 (1); 24-26 Jan £172 (2); none on 25 Dec-3 Jan.
  - Ours 5.0 (5) vs comp median 4.545 (25.5 reviews): `quality_premium` +0.15. Ours is not returned on any stay.
  - 49956451 and 52679401 are unpriced on every stay (fifth day). Not replaced (no inventory of ours).
- **P15 Devons Road** (second account):
  - Comp medians: 25-26 Dec £191 (n 1); 1-3 Jan £160 (1); 19-21 Jan £170.50 (5); 21-24 Jan £169 (6); 22-25 Jan £168 (6); 23-25 / 24-26 Jan £167.50 (5).
  - Comp median rating 4.84 (14 reviews). 1528442618668335413 is unpriced on 10 of 10 stays.

## Summary per property
| Ref | Ours (Airbnb card £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P04 (1657) | 4-7 Jan 154; 8-11 Jan 142.67; 12-15 Jan 141.33; 15-18 Jan **sold at 142**; 22-25 Jan 159.33; 29 Jan-1 Feb 168.33; 5-9 Feb 166; 16-20 Feb 177.75 | 161.67-204.50 (n 3-7) | comps P20-P43 (median P27); market: 10 of 15 PriceLabs-open nights 4-18 Jan under P25 | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | PriceLabs 37%/18% vs 21%/14% (with 15-18 Jan: 47%, inference) | raise +10% / raise +5% | **-15% to 0% vs median; today -10% to -31%. 4-14 and 18 Jan -10% -> +5% (+£255); 19-31 Jan -10% -> 0% (+£189); 1-17 Feb -5% -> -2% (+£77); 18-20 Feb +5% (band, +£54)** |
| P04 1455 (unsynced) | 180.33-227; sells over booked 2-3 Jan (£200-226/n) and **booked 15-17 Jan (£180-202.50/n)** | same | -18% to +18% vs comp median | 4.69 | 26 | -0.056 | | | **Close 2-3 Jan and 15-17 Jan now (day 56); never under 3 nights** |
| P12 | 25-28 Dec 268; 26-28 Dec 276; 6-9 Jan 202.67; 8-11 Jan 195.33; 15-18 Jan 198.67; 22-25 Jan 222; 12-15 Feb 247.67 | 210-292.33 (n 1-6) | comps P0-P60 (median P29); market P43-P83 | 4.27 vs 4.80 | 15 vs 25 (-10) | -0.15 | 30%/15% vs 34%/24% | raise +5% / fix-listing | **Handback-aware: nothing; Reyhan's 24 Dec saves (25 Dec -20% min 3; 2-9 Jan -10%) go to Corentin (confirm or revert). Continuing: 6-9 Jan -10% -> 0% (+£87); 10-14 Jan -5% -> 0% (+£50); 26-28 Dec and from 15 Jan hold** |
| P01 | retired | n/a | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired |
| P07 | blocked on purpose | none (band £169-232.50) | n/a | n/a | n/a | n/a | n/a | n/a | nothing (policy) |
| P09 | handed back | 172-200.50 (n 1-3) | n/a | 5.0 vs 4.545 | 5 vs 25.5 | +0.15 | n/a | n/a | nothing to sell |
| P15 | second account | 160-191 (n 1-6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 25 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 56), and now wider.** On 25 Dec at 06:58:43-06:58:47Z, 1455 sold 2-4 Jan £452, 2-5 Jan £600 and 3-5 Jan £420 over the booked 27 Dec-4 Jan stay. At 06:58:49-06:58:58Z it also sold 15-18 Jan £544 (and 5 other stays, £403-£544) over the new 15-18 Jan stay. It still takes 2-night stays. |
| **a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012 (P04)** | No P04 save since 20 Dec 11:22:09Z (0 log entries). The 15-18 Jan sale at P33 / -28.6% supports the raise. Re-sized: +£255 (4-14 and 18 Jan) / +£189 (19-31 Jan) / +£77 (1-17 Feb) / +£54 (18-20 Feb) list. |
| **a-p12-handback-0412 / a-p12-hold / a-reyhan-2312** | Day 22, unconfirmed. **New: Reyhan saved 24-25 Dec -20% min 3 (14:57:30Z) and 2-9 Jan -10% (14:57:41Z).** Continuing: 6-9 Jan to 0% (+£87), 10-14 Jan to 0% (+£50). The 24 Dec min-stay step for tonight lapsed (min 3 re-saved; tonight unsold). |
| **a-airbnb-rules** | The P12 same-day night again reads above room on the card (about £252 vs £212; inference). 21-24 Jan cards fell again: 1657 £158.67 -> £152 (room £130 -> £129), P12 £223.33 -> £210 (room £202 -> £197), 1455 £200 -> £191.67. |
| **t-pl-push-1811 (P04/P12 part)** | The P12 push of 24 Dec 14:58:03Z came 22 s after Reyhan's 14:57:41Z save. The P04 push of 07:17:51Z has no P04 save. PriceLabs P04 last refreshed 24 Dec 07:17:50Z, before the 15-18 Jan booking showed up. Smoobu = PriceLabs on every P04 and P12 night in `prices.csv`. |
| **a-tidy** | New: PriceLabs P04 calendar does not hold the 15-18 Jan booking (15-17 Jan open, `occupancy_next_30` 37% understated). |
| **t-comps** | No comp replaced; all 31 pages live. P09 49956451 / 52679401 (fifth day) and P15 1528442618668335413 unpriced; not replaced (no inventory of ours). PriceLabs Competitor Listings not enabled, so RGI cannot be measured. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-25 06:58:43-07:14:31Z.
- "(24 Dec x)" = the same comp and stay on 24 Dec, where it differs by more than £1.
- `*` = found by the 0.3 km recheck (0.15 km for ours). "–" = not returned (booked, unavailable or min stay).
- Differentiators are carried from listing-page reads (25 Oct-15 Nov). Superhost, Guest favourite, rating, reviews and capacity were read today.
- Full source per row (platform, URL, stay dates, search party, displayed total, cleaning included, check time): `data/snapshots/2026-12-25/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Cancellation policy: NOT CHECKED.

### P04 Barking 2BR, sleeps 6 (ours: synced 1657859794156786222, 4.33 (12); unsynced 1455876748739910219, 4.69 (26)); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 25 Dec-26 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 2 Jan-4 Jan | 2 Jan-5 Jan | 3 Jan-5 Jan | 4 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-28 Jan | 29 Jan-1 Feb | 5 Feb-9 Feb | 12 Feb-15 Feb | 16 Feb-20 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | – | – | – | – | – | – | – | 261 (24 Dec 252.33) | 261 (24 Dec 236) | 261* (24 Dec 252.33) | 261* | – | 261* (24 Dec 252.33) | 261 (24 Dec 252.33) | – | – | 261* (24 Dec 236) | 261 (24 Dec 252.33) | 256.25* (24 Dec 243.5) | 260 (24 Dec 251.33) | 256.25 (24 Dec 237.5) |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (13) | added 21 Dec (replaced 985683261536682900); differentiators NOT READ; - | – | – | – | – | – | – | 121 | – | 115* | 118.67 | 110.33 | 114.67 | 109.33* | 119 | 115.33 | 115.67 | 124 | 120.5 | 111.67 | 118.67 | 112.5* | 121.67 | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (34) | Free parking; Superhost/Guest fav | – | – | – | – | – | 128.5 (24 Dec 130.5) | – | – | – | 125.67 (24 Dec 130.33) | – | – | 140.67 | – | – | – | – | – | 137.67 | 143.67 | – | – | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.74 (43) | Free parking; Superhost | – | – | – | – | 211.5 | 211.5 | 210 | 211.5 | 210 | 210* | 210 | – | – | – | – | 208.33 | 210 | 210 | 208.33 | 208.33 | 188.5 | 212.33 | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | – | – | – | – | – | – | – | 207 | 207 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | – |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (32) | Parking (in name); Guest fav (24 Dec 4.84 (31)) | – | – | – | – | – | – | – | – | – | 184 (24 Dec 172.67) | – | – | 161.67 | 170.5 | – | – | – | 170.5 | 161.67 | 172.67 | 168.5 | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.9 (21) | Free street parking; Superhost | – | – | – | – | – | 214.5 | 193.67 | 202 | 185.33 | 193.33 | – | – | – | – | – | – | 208 | 202 | 185.33 | 193.33 | – | – | – |
| **Ours 1657859794156786222 (synced)** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **154** | **142.67** (24 Dec 136.33) | **141.33** | not returned | **142.67** | not returned | **152** (24 Dec 158.67) | **159.33** (24 Dec 166) | not returned | not returned | **166.33** (24 Dec 164.33) | **168.33** | **166** | not returned | **177.75** |
| Room (PriceLabs), avg/n | | | | | – | – | 171.5 | 173.5 | 166 | 157 | 151.67 | 148 | 139.33 | 124.33 | 122.67 | 125 | 124.33 | 125.5 | 129 | 130.67 | 131.5 | 133 | 132 | 134.33 | 144.75 | 148.67 | 158 |
| **1455876748739910219 (unsynced, ours)** | | | | | not returned | not returned | not returned | not returned | not returned | **226** | **200** | **210** | **187.33** | **180.33** | **182** | **181.33** | **180.67*** | **201.5** | **191.67** (24 Dec 200) | **199.33** (24 Dec 207.67) | **227** | **224.5** | **206*** | **209*** | **205.25** | **215.33** | **211** |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **211.5** (1) | **211.5** (3) | **193.67** (3) | **207** (3) | **196.17** (4) | **193.33** (7) | **204.5** (4) | **199** (3) | **161.67** (5) | **170.5** (3) | **199** (3) | **203.67** (4) | **203.5** (4) | **199** (5) | **185.33** (7) | **193.33** (7) | **188.5** (5) | **205.67** (4) | **256.25** (1) |
| **Band median (n)** | | | | | – (0) | – (0) | 263.5 (1) | 196.5 (1) | 196 (3) | 184.5 (8) | 187.17 (6) | 185.5 (7) | 203.67 (13) | 187.5 (18) | 197.83 (14) | 197.83 (12) | 196.67 (15) | 176 (9) | 199 (11) | 203.67 (14) | 208.5 (12) | 210 (15) | 197.83 (16) | 196.67 (17) | 190 (15) | 218.67 (14) | 229 (13) |
| **Pctl vs comps (vs median)** | | | | | – | – | – | – | – | – | – | – | P25 (-21.5%) | P29 (-26.2%) | P25 (-30.9%) | – | P40 (-11.8%) | – | P33 (-23.6%) | P25 (-21.8%) | – | – | P43 (-10.3%) | P29 (-12.9%) | P20 (-11.9%) | – | P0 (-30.6%) |
| PriceLabs market pctl (room) | | | | | – | – | P39 | P41 | P42 | P45 | P43 | P45 | P37 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P27 | P31 | P31 | P28 | P34 | P36 | P40 |
| **Pctl vs comps (vs median) 1455** | | | | | – | – | – | – | – | P100 (+6.9%) | P67 (+3.3%) | P67 (+1.4%) | P50 (-4.5%) | P29 (-6.7%) | P25 (-11.0%) | P33 (-8.9%) | P60 (+11.8%) | P100 (+18.2%) | P33 (-3.7%) | P50 (-2.1%) | P100 (+11.5%) | P100 (+12.8%) | P71 (+11.2%) | P86 (+8.1%) | P80 (+8.9%) | P75 (+4.7%) | P0 (-17.7%) |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 25 Dec-26 Dec | 25 Dec-27 Dec | 25 Dec-28 Dec | 26 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb | 12 Feb-15 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | – | – | – | – | – | – | – | 225 (24 Dec 228.33) | 225 (24 Dec 235) | 225 (24 Dec 235) | 225* | 225 | 237.5 | 225 | 225 | 237.5 | 237.5 | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | – | – | 292.33 (24 Dec 359.33) | – | – | – | – | 283.33 | 293.33 | 280 | 293.33 | 276.67 | – | 290 | 293.33 | – | – | 293.33 | 358.67 | 358.67* |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.87 (82) | none listed; Superhost | – | – | – | – | – | – | – | – | – | 145 (24 Dec 143.67) | 161 | 149 | – | – | – | – | – | 143 | 159.67 (24 Dec 155) | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.8 (25) | none listed; Superhost (24 Dec 4.79 (24)) | – | – | – | – | – | – | – | 210* (24 Dec 225) | 210 (24 Dec 230) | 210 (24 Dec 220) | 210 (24 Dec 230) | 210 (24 Dec 220) | 210 | 210 (24 Dec 230) | 210* (24 Dec 230) | 210 | 210 | 218.33 (24 Dec 230) | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | – | – | – | 1035 (excl.) | 1035 (excl.) | 1035 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - | – | – | – | – | – | – | – | 282 | 282 | 282* | 282 | 282 | 282* | 282 | 282 | – | 282 | 282 | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | – | – | – | – | – | – | – | – | 185.67 | – | 185.67 | 195.5 | 199.67 | 199.67 | 206 | 195.5 | – | – | – |
| **Ours 1414703602412646285** | | | | | not returned | not returned | **268** (24 Dec 252.67) | **276** | not returned | not returned | not returned | **202.67** (24 Dec 207.33) | **195.33** | **190.33** (24 Dec 191.67) | **198.67** (24 Dec 200.67) | **192.33** (24 Dec 194.33) | **207** (24 Dec 209) | **210** (24 Dec 223.33) | **222** (24 Dec 235.33) | not returned | not returned | **233** | **240** (24 Dec 241.67) | **247.67** (24 Dec 249) |
| Room (PriceLabs), avg/n | | | | | 212 | 244 | 256.33 | 278.5 | 319.5 | 317.5 | 275 | 199.33 | 189.67 | 183.33 | 194.33 | 186 | 188.5 | 197 | 201 | 201.5 | 198 | 203 | 211 | 219.33 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **292.33** (1) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **253.5** (4) | **253.5** (4) | **217.5** (6) | **225** (5) | **217.5** (6) | **223.75** (4) | **225** (5) | **225** (5) | **210** (3) | **223.75** (4) | **225** (5) | **253.5** (4) | **282** (3) |
| **Band median (n)** | | | | | 256.5 (4) | 251.5 (4) | 246 (6) | 313.75 (4) | 280 (5) | 402 (3) | 306.5 (8) | 226.5 (20) | 225 (23) | 199.83 (22) | 222 (21) | 211.67 (25) | 208.25 (14) | 213.17 (22) | 224 (23) | 227.5 (17) | 196 (20) | 224 (25) | 236.5 (24) | 236.67 (19) |
| **Pctl vs comps (vs median)** | | | | | – | – | P0 (-8.3%) | – | – | – | – | P0 (-20.1%) | P0 (-22.9%) | P33 (-12.5%) | P20 (-11.7%) | P33 (-11.6%) | P25 (-7.5%) | P20 (-6.7%) | P40 (-1.3%) | – | – | P60 (+3.6%) | P50 (-5.3%) | P33 (-12.2%) |
| PriceLabs market pctl (room) | | | | | P43 | P59 | P67 | P76 | P80 | P83 | P79 | P62 | P57 | P56 | P59 | P58 | P60 | P61 | P63 | P65 | P64 | P63 | P65 | P68 |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (5); handed back); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 25 Dec-26 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | – | – | – | – | 143.5 | 131.67 | 131.67 | – | 143.5 |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | – | – | – | – | – | 200.5 | 196.67 | 196.67 | 200.5 | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.29 (24) | none listed; - | – | – | – | – | – | – | – | – | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | – | – | – | – | – | 242.67* | 242.67* | – | – |
| **Ours 1681417771483132994** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | | – | – | 174 | 195 | 178.5 | 143.5 | 144 | 137 | 133.5 | 122.5 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **172** (2) | **196.67** (3) | **196.67** (3) | **200.5** (1) | **172** (2) |
| **Band median (n)** | | | | | 179 (1) | 140 (1) | – (0) | – (0) | 179 (2) | 174.5 (13) | 146 (17) | 150.5 (16) | 184.75 (14) | 174.5 (13) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no stored comps, band only); 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 25 Dec-26 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Room (PriceLabs, Blocked), avg/n | | | | | – | – | 208.5 | 218.5 | 210.5 | 214.5 | 223 | 220.33 | 219 | 209.5 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) |
| **Band median (n)** | | | | | 191 (3) | 191 (5) | 232.5 (2) | 222 (1) | 176.5 (5) | 172 (5) | 169 (7) | 184.67 (5) | 179 (6) | 174.25 (6) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 25 Dec-26 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - | – | – | – | – | – | 170.5 | 176.33 | 176.33 (24 Dec 189.67) | 183* (24 Dec 203) | 190 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; Superhost/Guest fav | – | – | – | – | – | – | 179* | 179 | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.87 (15) | Paid parking; Superhost | – | – | – | – | 160 | 135 | 151.67 | 151.67 | 147.5 | 135 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | 191 | – | – | – | – | 173.5 (24 Dec 167.5) | 161.67 (24 Dec 159.67) | 159.67 | 167.5 | 167.5 |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (26) | Free parking; Guest fav (24 Dec 4.92 (25)) | – | – | – | – | – | 181 | 181* | 181 | 181 | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | – | – | – | – | 122.5 | 115.67 | 116.67 | 125.5 | 124 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **191** (1) | **–** (0) | **–** (0) | **–** (0) | **160** (1) | **170.5** (5) | **169** (6) | **168** (6) | **167.5** (5) | **167.5** (5) |
| **Band median (n)** | | | | | 208 (2) | 175 (1) | – (0) | – (0) | 160 (3) | 154 (11) | 152.83 (8) | 159.67 (11) | 147.5 (7) | 133.5 (10) |

Data gaps:
- **Booking.com and Vrbo, all refs: NOT CHECKED.** This includes whether P12's nights and 1455's booked nights are on sale there. No bot-check bypass was tried; the proxy refuses Vrbo.
- **What P04 15-18 Jan `total_gbp` (£286.87) holds** vs the £426 public card: NOT CHECKED. Not called a leak. The stay's own Airbnb breakdown was not read.
- **PriceLabs has not refreshed P04 since 24 Dec 07:17:50Z.** That the 15-18 Jan booking is missing from PriceLabs is read from `last_refreshed_at` and the open calendar; the 47% next-30 figure is an inference.
- **1455 calendar:** only the searched stays were tested. Whether the 2-3 Jan one-night miss is min stay or closed: NOT VERIFIED.
- **P12 same-day Airbnb rate:** the card implies about £252 for 25 Dec vs £212 room, NOT VERIFIED (same pattern as 24 Dec).
- **Engine moves** (P04 8 Jan +£22, 23 Jan -£7, 22 Feb -£24; P12 8 Jan +£8, 23 Jan -£13): cause NOT CHECKED (no `reason` call).
- **Cancellation policy and listing-page differentiators** (view, balcony, lift, parking, floor): NOT CHECKED today; carried from 25 Oct-15 Nov. The differentiators of P04 comp 1561622457725657732 were never read.
- **Thin samples:**
  - P04: Christmas, NYE and 1-3 Jan comp n 0-1; 16-20 Feb comp n 1 (band n 13 used, labelled).
  - P12: Christmas comp n 0-1 (decisions rest on the band, n 4-6).
  - P09 and P15: n 0-6. P07: band only.
- A not-returned row can mean booked, unavailable or min stay; which one is NOT VERIFIED (297 rechecks run).
- Market percentiles for P07, P09 and P15: NOT CHECKED (no call; nothing to sell).
- Supported ranges convert all-in medians to room prices with our own card/room ratio per stay, so they are approximate. Sized deltas are list prices, before Airbnb's layers.
