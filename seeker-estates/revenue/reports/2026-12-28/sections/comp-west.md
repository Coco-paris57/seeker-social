# Competitor positioning: WEST + HERTS (D = 2026-12-28)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (carried; new Booking.com booking 22-28 Feb).

## Headline
- **No P13, P02 or P03 save since 27 Dec 06:00Z.** The listing log has 12 entries in the window, all on 27 Dec between 19:59:07Z and 20:03:06Z (Reyhan, one IP address on one login): P05 x4, P06 x2, P20 x3, SEG x1, EW13 x2. The group and account logs have 0 entries.
  - The P13 pushes at 27 Dec 08:10:35Z / 08:10:37Z had no save behind them. Both twins fell on 3-11 Jan: 3064856 £9-20 a night (3 Jan 149 -> 138, 11 Jan 155 -> 135) and 3090701 about 5% (3 Jan 179 -> 170). That is the engine.
  - The P02 push (28 Dec 00:12:39Z) and the P03 Channex push (04:59:43Z) had no save behind them either: engine moves only.
- **P13 twins: still identical.** 16 open nights, 12-26 Jan, carry the same PriceLabs price on both listings (e.g. 15 Jan £163 / £163). Yesterday it was also 16 nights (11-25 Jan).
  - 3090701's overrides re-read today are still the copy of 3064856: same values and same `updated_at` (26 Dec 19:56:12Z / 19:56:16Z on 8-9 and 15-31 Jan). So **t-p13-parent-2712 is not done.**
  - Outside 12-26 Jan the twins now differ more: 3-11 Jan £31-32 apart (3064856 cheaper), and 27-31 Jan £6-7 apart (3064856 dearer).
- **P13 10-31 Jan calls:**
  - **15-18 Jan: P0 for a twelfth day.** Both twins £175.00 vs a comp median of £235.67 (n 5, same-id flat): **P0 / -25.7%**, 12.6% (3064856) and 15.6% (3090701) under the quality lines. **Supported, unchanged: 15-20 Jan -8% -> 0% on 3064856 and -8% -> -1% on 3090701.**
  - **21-24 Jan: now P14 / -24.2%** vs £235.67 (n 7). The same-id median is flat (£231.50, n 6); the median rose on composition (1568189670839493789 at £184.67 not returned). The twins are 10.8% / 13.8% under their lines, and at -5% they would still be 8.8% under. **The call is raised from -8% -> -5% to -8% -> 0% / -1%.**
  - **10-14 Jan: the call is withdrawn; hold -8%.** The median fell from £198.83 to £174.67 (n 9) because 18518346 (£347.67) dropped out; the same-id median is +0.2%. On that set 3064856 is at £158.67, P22 / -9.2%, and 3090701 at £174.67, P44 / 0.0%. Both are 7-14% above their quality lines.
  - **25-31 Jan: hold.** The twins sit P44-P60, -2.7% to +11.8%.
- **P20 Booking.com 22-28 Feb (made 27 Dec): room £1,047.20 = £174.53 a night.**
  - That is **0.726 of PriceLabs today** (£1,442: 227 / 229 / 231 / 237 / 257 / 261, with the -2% DSO in it), 0.753 of the PriceLabs "Your Price" (£1,390), and about 0.630 of the Booking.com Standard estimated as ceil(Smoobu x 1.15) per night on today's prices (about £1,662; estimate, not seen).
  - Against comps it is **P0 / -36.7% room only**, or **P8 / -27.6%** with an assumed £150 cleaning (£199.53 a night). That is 14.8% under the x0.85 line, vs a comp median of £275.59 (n 12, all-in).
  - Our Airbnb card for the same 6 nights would have been about £241.30 a night (P42 / -12.4%; estimate).
  - **Explanation:** policy says Booking.com promotions stack, so this is a promotion stack. Its size is about -£615 vs Standard (estimate). The stack's breakdown is NOT CHECKED. 6 nights is not a Weekly-plan stay.
  - **Demand context:** market occupancy for 22-27 Feb is 6.0% (STLY 7.7%), so selling 57 days out is a good result in demand terms. PriceLabs registered the booking: ADR £145.44 = £1,047.20 / 1.200, for the PriceLabs auditor.
  - **Commission:** £179.58 = 17.1% of room. Whether the Booster covers P20 in February is NOT CHECKED (ask; do not assume).
- **P20 saves, 27 Dec 20:01Z (Reyhan): 16 Jan +25%, then +50% 12 s later, with min 1. 18-21 Feb -2% min 4 -> no price DSO, min 3.**
  - **16 Jan:** £303 list, and the Airbnb card shows £382 total for 16-17 Jan, one night all-in on the 4-adult search (seen 07:00:29Z; it fits 303 x 0.765 + 150). No kept comp offers 1 night. In the wider 1-night 2-bed sample ours is **P33** (n 12, median £453; most of the sample is new or unrated). The +50% is **not contradicted**. Yesterday's "16 Jan min 1 and 0%" is half applied (min 1). The 0% part is withdrawn; hold.
  - **18-21 Feb:** 19-21 Feb card about £303.15 = P40 / -0.1% vs £303.50 (n 5). Supported (hold).
- **Comp market: flat on same ids.** Same-id medians are 0.0% on 18 of 23 P13 stays and 25 of 26 P20 stays. The biggest move: four P20 comps raised 3-6 Jan by 9-11% (27538942, 51380799, 789954794593691037, 6488364). On the same ids the 3-6 Jan median is only +0.4%.
  - 1 rating change: 1546299047990791016 4.46 (52) -> 4.45 (53). PriceLabs 2-BR daily P50 is +0.05% (P13) and +0.15% (P20) vs 27 Dec.

## Sources and method
- **Policy read** (`data/policy.json`). Nothing it settles is raised: P02 / P03 blocks, P13 as one flat listed twice (twin prices must stay slightly different, never identical), 15% / 20% stay discounts, Booking.com stacked promotions and booster.
- **Read-only. 10 PriceLabs get_* calls, one per message, all HTTP 200. No update, delete, accept, refresh or sync call.**
  1. `get_user_logs` listing, all listings, 27-28 Dec: 12 entries (none on P02, P03 or P13).
  2. `get_user_logs` group: 0 entries.
  3. `get_user_logs` account: 0 entries.
  4. `get_listing_date_overrides` P20 3547481, 28 Dec-28 Feb.
  5. `get_listing_date_overrides` P13 3090701, 28 Dec-26 Feb.
  6. `get_listing_neighborhood_market` P13 2-BR (n 116): 179 / **213** / 258 / 355 (27 Dec 179 / 214 / 258 / 355).
  7. `get_listing_neighborhood_market` P20 2-BR (n 153): 204 / **251** / 318 / 402 (27 Dec 204 / 251 / 318 / 401).
  8. `get_listing_neighborhood_market` P02 1-BR (n 210): 157 / 190 / 231 / 269.
  9. `get_listing_neighborhood_market` P03 3-BR (n 28): 354 / 434 / 521 / 660.
  10. `get_listing_prices` P20, 15-28 Feb.
- **Airbnb live searches:** 60 map-box searches (30 stays x 2 areas), 2026-12-28 06:56:48-06:57:38Z, plus one P20 1-night search for 16-17 Jan at 07:00:29Z. **0 failed pages.** Same setup as 18-27 Dec: same centres, about ±1 km, 4 adults (search parameter), entire home, 2+ bedrooms, GBP.
- **Listing pages:** 26 (23 comps + 3 of ours), 06:58:08-06:58:23Z; **26 of 26 HTTP 200**.
- **Stays (today is Monday):**
  - Tonight 28-29 Dec and 28-30 Dec; **29-31 Dec (Tue-Thu)**; NYE 30 Dec-1 Jan and 31 Dec-2 Jan; **1-3 Jan (next Fri-Sun)**.
  - January: **27-30 Jan (new: D+30)**; weekends 8-10, 15-17, 22-24 and 29-31 Jan, plus the carried January stays.
  - February: **half-term 15-18 Feb**; 5-7, 12-14 and 19-21 Feb; **new: 22-25 and 22-28 Feb** (the P20 booking).
  - Dropped: 27-28 and 27-29 Dec (past).
- **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed).
- **Method (unchanged).**
  - Price = Airbnb displayed total / nights, **cleaning included**; taxes are not shown separately.
  - Quality line = comp median x (1 + `quality_premium`): 3090701 4.46 (13) -> -0.12; 3064856 4.21 (14) -> -0.15 (cap). P20 is 5.0 (6): the tool gives +0.118, but I keep the judgement line x0.85 (6 reviews; a-p20-conversion).
  - `recommend` uses 60-day occupancy from `pl_kpis.csv` 28 Dec: **P13 12% vs 22% (lead -10 pts; was -9)**, **P20 50% vs 18% (+32; was +19)**.
- **Card model: 22 of 22 of our cards fit within £1.50.** It is PriceLabs x 0.765 per night inside 28 days (to 25 Jan) and x 0.900 beyond, + £150. Example: P20 26-29 Jan (217 + 217 + 227) x 0.900 + 150 = 744.9 (seen £745).
- **Day-over-day** against the 27 Dec comp-west rows in `data/snapshots/2026-12-27/comps.csv`: **276 matching id-stay pairs**.
- **comps.csv:** `data/snapshots/2026-12-28/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 27 Dec 11-column header and appended **2,546 rows**:
  - kept comps: P13 157, P20 180;
  - ours: `P13:ours` 22, `P20:ours` 7;
  - wider 2-bed sample: `P13:wide` 997, `P20:wide` 1,183 (including the 16-17 Jan 1-night search).
- **Recompute check** (`snapshot.load('2026-12-28')` + `positioning.comp_summary`):
  - P13 15-18 Jan: n 5, median 235.67, ours 175.00, P0, -25.7%.
  - P20 3-6 Jan: n 8, median 282.165, ours 212.67, P25, -24.6%.
  - P20 22-28 Feb: n 12, median 275.585, ours 199.53 (paid room + £150 assumed), P8, -27.6%.

## Comp sets
- **No replacement today (t-comps).** All 23 kept comps answered HTTP 200 and were returned on at least 4 stays. P13 keeps 11 ids and P20 keeps 12.
  - 18518346 (P13, Superhost, £347.67) was not returned on 6 of the January stays it had yesterday (10-31 Jan). It is still returned on 6 stays, so it is booked or restricted, not inactive.
- **Ratings.** Ours are unchanged: P13 3090701 4.46 (13) and 3064856 4.21 (14); P20 5.0 (6).
  - Comp medians: P13 4.76 from 17 reviews; P20 4.705 from 20.
  - Review gaps: P13 -4 / -3; P20 -14.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)
**Moves 27 -> 28 Dec (no save; push 27 Dec 08:10Z):**
- 3064856 moved on 49 nights: 29 Dec-11 Jan -£9-20 (3 Jan 149 -> 138, 11 Jan 155 -> 135); 26 Jan 175 -> 163; 25 Feb 219 -> 186 (lead-time step); ±£1 elsewhere.
- 3090701 fell about 5% on 3-11 Jan (179 -> 170 on 3 Jan).
- 12-26 Jan is identical on both twins (above).

| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n); same-id | Pctl / vs median | vs quality line | Wider median (n) | PL avg vs 2-BR mkt P50; mkt occ |
|---|---|---|---|---|---|---|
| 28-29 / 28-30 / 29-31 Dec | sold / blocked | - (0) | | | - / 330.75 (2) / 279.00 (1) | 280-288; 73-85% |
| NYE 30 Dec-1 Jan / 31 Dec-2 Jan | sold | 467.00 (1) / 375.00 (1); same-id 0.0% / +1.4% | | | 522.75 (2) / 393.75 (6) | 73% / 64% |
| **1-3 Jan (Fri-Sun)** | sold | - (0) | | | 254.00 (14) | 220.9; 64/47% |
| **3-6 Jan** | not returned / **179.33** (163.67 / 186.33) | 180.17 (8); same-id -0.2% | 3090701 **P50 / -0.5%** | +13.1% | 198.67 (43) | 137 / 169 vs 182.3; 32/31/29% (3 Jan STLY 40%) |
| 5-7 Jan | 179.50 / 204.00 (188.00 / 210.50) | 198.75 (6); +0.4% | P33 / -9.7%; P67 / +2.6% | +6.3% / +16.6% | 204.00 (41) | 182.0; 29/27% |
| 8-10 Jan (wknd) | not offered (min 3) | 202.00 (5); flat | | | 214.75 (34) | 186.2 |
| **10-13 Jan** | **158.67** / **174.67** (167.00 / 174.33) | 174.67 (9); same-id +0.2% (yday 198.83 on composition) | **P22 / -9.2%; P44 / 0.0%** | **+6.9% / +13.6%** | 203.67 (55) | 142 / 163 vs 182.0; 21/19/19% (10 Jan STLY 16%) |
| **15-18 Jan** | **175.00 / 175.00** (175.33 / 175.33) | 235.67 (5); same-id flat | **P0 / -25.7%, twelfth day at P0** | **-12.6% / -15.6%** | 218.33 (49) | 163.3 vs 178.6; 20/25/22% (15 Jan STLY 16%) |
| 16-19 Jan | 175.00 / 175.00 (not returned / 175.00) | 208.67 (5); same-id flat 219.67 (n 4) | P0 / -16.1% | -1.3% / -4.7% | 220.00 (46) | 176.4 |
| 18-20 / 19-21 / 20-22 Jan | not offered (min 3) | 238.75 (6) each; flat | | | 224-233 | 176-177; 20-21% |
| **21-24 Jan** | **178.67 / 178.67** (179.33 / 179.33) | 235.67 (7); same-id flat 231.50 (n 6) | **P14 / -24.2%** | **-10.8% / -13.8%** | 216.33 (58) | 168.0 vs 178.7; 20/17/20% (21 Jan STLY 9%) |
| 22-24 Jan (wknd) | not offered (min 3) | 244.00 (5); flat | | | 244.00 (40) | |
| 25-28 Jan | 193.00 / 190.67 (204.33 / 200.67) | 184.67 (9); same-id flat 208.67 (n 5) | P56 / +4.5%; P56 / +3.2% | +23.0% / +17.3% | 213.33 (55) | 175.1; 14% |
| 26-29 Jan | 204.67 / not returned (209.00 / 203.67) | 183.00 (10); same-id -1.7% | P60 / +11.8% | +31.6% | 204.67 (57) | 175.3; 14% |
| **27-30 Jan (D+30, new)** | **209.00 / 203.00** | 208.67 (9) | **P56 / +0.2%; P44 / -2.7%** | +17.8% / +10.5% | 213.33 (61) | 176.7 / 169.7 vs 177.0; 14/14/16% (27 Jan STLY 6%) |
| 28-31 Jan | not returned / 204.00 (211.33 / not returned) | 204.50 (8); same-id flat 200.33 | 3090701 P50 / -0.2% | +13.4% | 214.33 (57) | 178.9 |
| 29-31 Jan / 5-7 / 12-14 / 19-21 Feb | not offered (min 3-4) | 233.50 (7) / 244.00 (5) / 244.00 (5) / 246.50 (5); flat | | | | |
| **15-18 Feb (half-term)** | not returned / **206.00** (not returned on either) | 208.67 (9); same-id flat (n 7) | 3090701 **P33 / -1.3%** | +12.2% | 228.50 (64) | 192.4; 18/15/10% (15 Feb STLY 12%) |
| 22-25 Feb (new) | 216.33 / 210.33 | 234.67 (6) | P50 / -7.8%; P33 / -10.4% | +8.5% / +1.9% | 233.33 (59) | 186.1; 6-13% |
| 22-28 Feb (6 n, new; LOS 5+ rule in the card) | 202.17 / 198.17 | 221.00 (6) | P33 / -8.5%; P33 / -10.3% | | 244.00 (62) | |

**`recommend`** (lead -10 pts): **fix-listing (0%) on every priced stay** ("behind market while already at P__: conversion/visibility problem, not price"). No stay of ours is above P75, so it gives no "lower" call today.

**Supported positioning (P13; against Reyhan's 26 Dec 19:56Z saves, confirm or revert under a-reyhan-2712 / a-reyhan-1612):**
- **15-20 Jan: +8.7% on 3064856 (-8% -> 0%) and +7.6% on 3090701 (-8% -> -1%), range +3% to +9%. Unchanged.** 15-18 Jan would be about £185.82 / £184.46 a night: P20 / -21.2%, still 7.2% / 11.1% under the lines. Reason: twelve days at P0 on flat comps, and it also makes the twins distinct.
- **21-24 Jan: +8.7% / +7.6% (-8% -> 0% on 3064856, -1% on 3090701), range +3% to +9%. Raised from -5%.** 21-24 Jan at 0% is about £189.70 a night: P14 / -19.5%, still 5.3% under the 3064856 line. Reason: under both lines on a flat same-id set, so -5% leaves us 8.8% under.
- **10-14 Jan: hold at -8% (withdrawn).** On today's set the twins are P22 / P44 and 7-14% above their lines. Yesterday's -1.2% was a composition effect (a £347.67 Superhost comp in the set).
- **25-31 Jan: hold at -8%**, range -8% to -5%. P44-P60 and 10-32% over the lines.
- **3-9 Jan: hold.** 3090701 is P50-P67; 3064856 P33 on 5-7 Jan, +6.3% over its line. The engine already cut both twins about 5-8% overnight.
- **Half-term 15-18 Feb:** 3090701 is back in the results at P33 / -1.3%. t-feb-compression-2312's +5% on 15-16 Feb gives about £211.19: P56 / +1.2%, +15.0% over the line. Supported.
- **a-p13-base-0312: keep base 270.**
- **Sizing (estimate, P13 next_30 23%):** 15-20 Jan +£85.65 list (3064856, 985 / 0.92) x 0.765 x 0.23 = **£15**; 21-24 Jan +£57.83 x 0.765 x 0.23 = **£10**. Total **£25** (yesterday £27). One flat, so it is sized on one twin only.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6)
**Moves 27 -> 28 Dec:** the push at 27 Dec 20:01:46Z follows Reyhan's 20:01:02-20:01:25Z saves.
- PriceLabs has registered **17-22 Jan** (Booked, ADR £173.74) and **22-27 Feb** (Booked, ADR £145.44).
- The engine raised most open nights from 11 Jan to 21 Feb by £7-21 (e.g. 22 Jan 222 -> 241, 15 Feb 216 -> 231): occupancy-driven, after the sales.
- 3-10 Jan: ±£1-6.
- Overrides re-read: 3-7 Jan -10% min 2, and 15 + 17-27 Jan -8% min 3, are still there (23 Dec 21:02Z). 16 Jan +50% min 1 (27 Dec 20:01:14Z). 1-17 and 22-28 Feb -2% min 4. 18-21 Feb min 3 with no price (27 Dec 20:01:25Z).

| Stay | Ours today (yday) | Comp median (n); same-id | Pctl / vs median | vs line x0.85 | Wider median (n) | PL avg vs 2-BR mkt P50; mkt occ (STLY) |
|---|---|---|---|---|---|---|
| 28-29 Dec to 1-3 Jan | sold (27 Dec-3 Jan) | 390.00 (1) x4 / 362.50 (1) | | | 361-631 | 69-78% |
| **3-6 Jan** | **212.67**, strike £724 -> £638 (214.67) | 282.16 (8); same-id +0.4% | **P25 / -24.6%** | **-11.3%** | 245.33 (57) | 212.3 vs 204.5; 35/29/25% (3 Jan STLY 27%) |
| 5-7 Jan | 232.50, strike £520 -> £465 (231.50) | 243.50 (7); flat | P29 / -4.5% | +12.3% | 259.50 (43) | 205.5 vs 198.1 |
| 8-16 Jan | sold | | | | | |
| **16-17 Jan (1 n)** | **£382 total** (card; +50% min 1, saved 27 Dec) | no kept comp offers 1 night | wider 1-night P33 | | 453.00 (12) | 303 vs 203.4; 16% (15%) |
| 17-22 Jan | sold (26 Dec) | | | | | |
| 21-24 Jan / 22-24 Jan (wknd) | not offered (min 3; 21 Jan sold) | 228.33 (8) / 245.25 (8); flat | | | 242.17 / 272.00 | 243 vs 205.7; 13-14% (20%) |
| **25-28 Jan** | 237.00 (233.33) | 281.00 (7); same-id flat | **P43 / -15.7%** | -0.8% | 247.33 (70) | 218.7 vs 205.6; 9-10% |
| 26-29 Jan | 248.33, strike £819 -> £745 (239.00) | 258.83 (8); flat | P50 / -4.1% | +12.9% | 245.00 (65) | 220.3 vs 206.2 |
| **27-30 Jan (D+30, new)** | **257.00** | 281.00 (7) | **P43 / -8.5%** | +7.6% | 248.50 (56) | 229.7 vs 209.1; 10-12% (27 Jan STLY 10%) |
| 28-31 Jan | 265.33 (256.33) | 261.33 (8); same-id flat 229.00 | P50 / +1.5% | +19.4% | 256.00 (62) | 239.0 vs 211.4 |
| 29-31 Jan (wknd) | 295.50 (285.50) | 247.00 (5); flat | P80 / +19.6% | +40.7% | 287.25 (34) | |
| 5-7 Feb | sold (31 Jan-7 Feb) | 303.50 (5) | | | 297.00 (38) | |
| 12-14 Feb / **15-18 Feb (half-term)** | not offered (min 4) | 251.00 (5) / **281.00 (11)**, same-id flat | card estimate 15-18 Feb £260.30: P36 / -7.4% | +9.0% | 301.25 / 261.67 (71) | 15 Feb 7.5% (12.5%) |
| 19-21 Feb | not offered (min 3 from 18 Feb; the stay starts the 19th) | 303.50 (5); flat | card estimate £303.15: P40 / -0.1% | +17.5% | 308.75 (32) | |
| **22-28 Feb (Booking.com, made 27 Dec)** | **paid room £174.53/n; £199.53/n with an assumed £150 cleaning** | **275.59 (12)** | **P0 / -36.7% room only; P8 / -27.6% with cleaning** | **-14.8%** (with cleaning) | 267.67 (84) | 240.3 vs 214.0; 4-9% (STLY 3-14%) |

**22-28 Feb booking detail** (`get_listing_prices` 15-28 Feb; reservations.csv 28 Dec):
- PriceLabs `price` 227 / 229 / 231 / 237 / 257 / 261 = £1,442; "Your Price" (`booked_price`) 215 / 216 / 219 / 224 / 256 / 260 = £1,390; uncustomised £1,522.
- Room paid £1,047.20 = 0.726 of £1,442; 0.753 of £1,390; about 0.630 of the estimated Standard (ceil x 1.15 per night, £1,662).
- The -2% DSO on these nights (2 Dec 19:08Z) cost about £29 list, or about £21 of room at 0.726 (estimate).
- The 6-night stay sits inside the 1-17 / 22-28 Feb min 4 block. No 28 Feb night was sold: 28 Feb is open at £238, min 4, which starts a new block.

**`recommend`** (lead +32 pts, tool quality +0.118): **"raise +21.8%"** on every priced stay below P75 ("booked +32% vs market but priced at P__: under-priced"), and "raise +5%" on 29-31 Jan (P80). I keep the x0.85 line (a-p20-conversion).

**Supported positioning (a-p20-dec-0212; against Reyhan's 23 Dec saves, confirm or revert under a-reyhan-2312 / a-reyhan-1912):**
- **3-7 Jan: +11.1% (DSO -10% -> 0%), range +5.6% to +11.1%. Unchanged.** £1,047 -> about £1,163 list. 3-6 Jan would be about £230.48 a night: P38 / -18.3%, still 3.9% under the line. 5-7 Jan would be about £249.68: P71 / +2.5%. Reason: 11% under the line, same-id comps flat, and the 3 Jan market is 35% vs 27% STLY.
- **22-23 Jan: hold at -8% (withdrawn), range -8% to 0%.** The engine raised 22-23 Jan £19-20 overnight. A 22-24 Jan card at today's level would be about £260.89: P62 / +6.4%, +25% over the line. It is not offered alone (min 3), so there is no comp case for undoing the DSO now.
- **24-27 Jan: -8% -> -4%, range -8% to 0%. Unchanged.** 25-28 Jan at -4% is about £244.93: P43 / -12.8%, +2.5% over the line. Today it is 0.9% under the line.
- **16 Jan: hold Reyhan's +50% min 1** (numbers above; not contradicted; t-gapfill-2012).
- **18-21 Feb: hold** Reyhan's min 3 / 0%.
- **28-31 Jan: hold (0%)**, range 0% to +5%. P50-P80.
- **Half-term 15-17 Feb (min 4 to 21 Feb): no call.** The card estimate is P36 / -7.4%; t-p20-minstay-2711 stands.
- **Sizing (estimate; next_30 67%, next_60 50%):** 3-7 Jan +£116 x 0.765 x 0.67 = **£60**; 24-27 Jan +£38 list (24-25 Jan x 0.765, 26-27 Jan x 0.900) x 0.50 = **£16**. Total **£76** (yesterday £75). The 22-23 Jan part (£16) is withdrawn; the 3-7 Jan part grew with next_30.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). 0 of 60 nights available.
- No logged save since 27 Dec 06:00Z, so the 28 Dec 00:12:39Z push had no save behind it.
- PriceLabs only (Nearby Listings, 1-BR daily bands, n 210). **Below P25 on 15 of 60 dates.**

| Date | Price today (yday) | 1-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 29 Dec | 148 (153) | 175.2 / 217.4 (263.6 / 342.7) | below P25 | -32% | 77% (76%) |
| 31 Dec | 154 (157) | 175.6 / 213.9 (269.6 / 346.6) | below P25 | -28% | 78% (72%) |
| 1 Jan | 148 (149) | 166.6 / 197.1 (239.3 / 300.8) | below P25 | -25% | 65% (56%) |
| 8 Jan | 120 (121) | 132.2 / 171.3 (209.6 / 245.3) | below P25 | -30% | 22% (37%) |
| 10 Jan | 118 (119) | 126.9 / 166.6 (208 / 240.7) | below P25 | -29% | 20% (33%) |
| 15 Jan | 143 (144) | 130.4 / 170.1 (209.6 / 243.2) | P25-P50 | -16% | 20% (36%) |
| 22 Jan | 149 (150) | 135.3 / 173.6 (208 / 247.9) | P25-P50 | -14% | 24% (27%) |
| 27 Jan (D+30) | 147 (160) | 128.7 / 166.6 (204.5 / 244.8) | P25-P50 | -12% | 23% (22%) |
| 5 Feb | 167 (166) | 141 / 169.3 (210.2 / 255.3) | P25-P50 | -1% | 23% (18%) |
| 12 Feb | 170 (170) | 146.3 / 174.4 (216.6 / 255.6) | P25-P50 | -3% | 22% (17%) |
| 16 Feb (half-term) | 162 (161) | 139.2 / 169.7 (222.1 / 255.8) | P25-P50 | -5% | 19% (18%) |
| 19 Feb | 171 (172) | 147.8 / 178.3 (222.1 / 259.5) | P25-P50 | -4% | 19% (15%) |

- Engine moves: 12 Jan 136 -> 125 and 27 Jan 160 -> 147 (the lead-time step); other nights ±£1-5.
- **Supported: none (0%), because of the intentional block.**

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). 0 of 60 nights available.
- Pushed 28 Dec 04:59:43Z with no logged save (the all-listing, group and account logs have no P03 entry).
- 3-BR daily bands (n 28): **below P25 on 56 of 60 dates.**

| Date | Price today (yday) | 3-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 29 Dec | 316 (326) | 449.7 / 705.5 (858 / 937.6) | below P25 | -55% | 78% (77%) |
| 31 Dec | 316 (332) | 387.2 / 617.1 (800.9 / 1022.7) | below P25 | -49% | 76% (77%) |
| 1 Jan | 304 (316) | 385.6 / 496.6 (637.4 / 839.1) | below P25 | -39% | 64% (43%) |
| 8 Jan | 221 (224) | 331.6 / 343.4 (378.5 / 435.3) | below P25 | -36% | 19% (23%) |
| 10 Jan | 203 (212) | 262 / 304.6 (359 / 416.5) | below P25 | -33% | 12% (23%) |
| 15 Jan | 279 (277) | 320.7 / 342.6 (406.7 / 455.5) | below P25 | -19% | 24% (23%) |
| 22 Jan | 295 (291) | 311.1 / 341.4 (397.3 / 472) | below P25 | -14% | 27% (29%) |
| 27 Jan (D+30) | 264 (276) | 287 / 337.1 (378.5 / 453.3) | below P25 | -22% | 16% (7%) |
| 5 Feb | 313 (316) | 337.9 / 376.2 (460.3 / 533.4) | below P25 | -17% | 27% (6%) |
| 12 Feb | 341 (348) | 339.4 / 370.7 (452.1 / 563.4) | P25-P50 | -8% | 33% (13%) |
| 16 Feb (half-term) | 273 (276) | 317.2 / 344.9 (415.3 / 500.2) | below P25 | -21% | 0% (0%) |
| 19 Feb | 321 (319) | 339.4 / 370.7 (464.6 / 554.1) | below P25 | -13% | 15% (7%) |

- Engine moves: 29 Dec-2 Jan -£10-16; 12 Jan 238 -> 215; 27 Jan 276 -> 264; ±£1-9 elsewhere.
- **Supported: none (0%), because of the intentional block.** With n = 28 the bands are indicative only.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
These are not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-28)
- **Platform:** Airbnb. **Check date:** 2026-12-28 (per-stay times are in the last row and in the `source` column of comps.csv). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the listing was not returned for that stay (booked, min stay, or not offered).
- For our rows, "P__, ±%" is our percentile and our gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 28 Dec-29 Dec | 28 Dec-30 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 27 Jan-30 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb | 22 Feb-25 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  |  | 328.33 |  |  |  |  |  |  |  |  |  |  | 347.67 |  |  |  | 347.67 |  |  |  |  | 347.67 |  | 347.67 | 319.33 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  |  |  |  |  |  | 198.67 | 207.0 | 207.0 | 211.0 | 244.0 | 235.67 | 235.67 | 244.0 | 244.0 | 244.0 | 244.0 | 235.67 | 244.0 | 235.67 | 235.67 | 235.67 | 235.67 | 244.0 | 244.0 | 244.0 | 235.67 | 244.0 |  |  |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.87 (15) | no | Free parking; garden; free cancellation |  |  |  | 467.0 | 375.0 |  | 169.67 |  |  | 174.67 |  |  |  |  |  |  |  |  |  | 184.67 | 177.33 | 176.33 |  |  |  |  | 169.67 |  | 169.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4 (12) | no | Private back garden; rating 4.0 |  |  |  |  |  |  | 177.33 |  | 200.0 | 174.33 | 207.5 | 180.33 | 177.0 | 201.5 | 203.5 | 205.0 | 208.5 |  | 212.0 |  | 184.67 | 186.67 | 188.0 | 215.0 | 227.0 | 239.5 | 206.0 | 246.5 | 215.0 | 191.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 2 bath |  |  |  |  |  |  | 183.0 | 195.5 |  | 158.67 |  |  |  | 202.0 | 203.0 | 204.5 |  | 198.33 |  | 175.67 | 181.33 | 191.0 | 200.33 |  |  |  | 196.67 |  | 201.0 | 194.67 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  |  |  | 141.67 | 152.5 |  | 141.67 |  |  |  |  |  |  |  |  |  | 139.67 | 137.67 |  | 154.67 | 175.0 |  |  |  |  |  |  |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  |  |  |  | 202.0 | 202.0 | 187.33 |  | 208.67 | 208.67 | 233.5 | 233.5 | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 | 208.67 | 208.67 | 208.67 | 233.5 | 233.5 | 233.5 | 208.67 | 233.5 |  | 202.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  |  |  | 416.67 | 408.5 | 477.0 | 444.67 | 477.0 | 456.67 | 450.67 | 459.0 | 459.0 | 459.0 | 468.0 | 456.67 | 477.0 | 436.33 | 428.0 | 425.0 | 430.33 | 450.0 | 450.0 | 450.0 | 419.33 | 450.0 | 419.33 | 436.33 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.45 (53) | no | 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  |  | 245.33 |  | 245.33 | 203.67 |  |  |  |  | 135.67 |  | 124.67 | 124.67 |  |  |  |  |  | 162.67 |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 | 254.33 | 254.33 | 254.33 | 254.33 | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 | 254.33 | 239.33 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.76 (17) | no | Paid parking; garden |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 |  |  |  |  |  |  |
| **Comp median (n)** | | | | | | - (0) | - (0) | - (0) | **467.00** (1) | **375.00** (1) | - (0) | **180.17** (8) | **198.75** (6) | **202.00** (5) | **174.67** (9) | **244.00** (3) | **235.67** (5) | **208.67** (5) | **238.75** (6) | **238.75** (6) | **238.75** (6) | **244.00** (5) | **235.67** (7) | **244.00** (5) | **184.67** (9) | **183.00** (10) | **208.67** (9) | **204.50** (8) | **233.50** (7) | **244.00** (5) | **244.00** (5) | **208.67** (9) | **246.50** (5) | **234.67** (6) | **221.00** (6) |
| Wider 2-bed sample median (n) | | | | | | - (0) | 330.75 (2) | 279.00 (1) | 522.75 (2) | 393.75 (6) | 254.00 (14) | 198.67 (43) | 204.00 (41) | 214.75 (34) | 203.67 (55) | 238.50 (37) | 218.33 (49) | 220.00 (46) | 224.25 (36) | 232.75 (40) | 232.75 (42) | 232.00 (35) | 216.33 (58) | 244.00 (40) | 213.33 (55) | 204.67 (57) | 213.33 (61) | 214.33 (57) | 233.50 (45) | 243.50 (36) | 260.75 (38) | 228.50 (64) | 253.00 (39) | 233.33 (59) | 244.00 (62) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.46 (13)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | **179.33** P50, -0.5% | **204.00** P67, +2.6% [£408 total, originally £453] | not returned | **174.67** P44, +0.0% [£524 total, originally £590] | not returned | **175.00** P0, -25.7% | **175.00** P0, -16.1% [£525 total, originally £591] | not returned | not returned | not returned | not returned | **178.67** P14, -24.2% | not returned | **190.67** P56, +3.2% | not returned | **203.00** P44, -2.7% | **204.00** P50, -0.2% | not returned | not returned | not returned | **206.00** P33, -1.3% | not returned | **210.33** P33, -10.4% | **198.17** P33, -10.3% [£1,189 total, originally £1,304] |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **179.50** P33, -9.7% [£359 total, originally £396] | not returned | **158.67** P22, -9.2% | not returned | **175.00** P0, -25.7% [£525 total, originally £591] | **175.00** P0, -16.1% [£525 total, originally £591] | not returned | not returned | not returned | not returned | **178.67** P14, -24.2% | not returned | **193.00** P56, +4.5% | **204.67** P60, +11.8% | **209.00** P56, +0.2% | not returned | not returned | not returned | not returned | not returned | not returned | **216.33** P50, -7.8% | **202.17** P33, -8.5% [£1,213 total, originally £1,331] |
| Check time (UTC, 28 Dec) | | | | | | 06:56:48Z-06:56:48Z | 06:56:48Z-06:56:48Z | 06:56:48Z-06:56:48Z | 06:56:48Z-06:56:48Z | 06:56:49Z-06:56:49Z | 06:56:49Z-06:56:49Z | 06:56:49Z-06:56:51Z | 06:56:48Z-06:56:51Z | 06:56:50Z-06:56:52Z | 06:56:50Z-06:56:54Z | 06:56:52Z-06:56:54Z | 06:56:52Z-06:56:55Z | 06:56:52Z-06:56:55Z | 06:56:55Z-06:56:57Z | 06:56:55Z-06:56:57Z | 06:56:56Z-06:56:58Z | 06:56:57Z-06:56:59Z | 06:56:58Z-06:57:01Z | 06:56:58Z-06:57:01Z | 06:56:59Z-06:57:03Z | 06:57:00Z-06:57:05Z | 06:57:01Z-06:57:05Z | 06:57:02Z-06:57:05Z | 06:57:04Z-06:57:06Z | 06:57:06Z-06:57:09Z | 06:57:06Z-06:57:08Z | 06:57:06Z-06:57:10Z | 06:57:07Z-06:57:09Z | 06:57:09Z-06:57:13Z | 06:57:09Z-06:57:14Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 28 Dec-29 Dec | 28 Dec-30 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 27 Jan-30 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb | 22 Feb-25 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  |  |  |  |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  |  | 281.0 |  | 281.0 |  | 281.0 | 281.0 |  |  |  | 281.0 |  | 281.0 | 277.0 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | no | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec (held) |  |  |  |  |  |  |  | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 |  | 243.5 | 243.5 |  | 227.67 | 243.5 | 227.67 | 227.67 |  | 227.67 | 243.5 |  |  | 227.67 |  | 227.67 | 221.33 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  |  |  |  | 325.0 | 304.5 | 304.5 | 294.67 | 304.5 |  |  | 304.5 |  | 304.5 | 304.5 | 294.67 | 304.5 |  | 294.67 |  |  |  | 359.5 |  | 349.67 | 359.5 | 349.67 | 376.0 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  |  |  |  | 266.0 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 291.33 |  | 290.33 | 290.33 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  | 424.0 |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  |  |  |  | 382.67 | 382.67 | 382.67 | 382.67 |  |  |  | 382.67 |  | 382.67 | 419.0 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  |  |  |  |  |  | 247.0 | 247.0 | 227.0 |  |  |  | 247.0 | 247.0 | 247.0 |  | 227.0 | 247.0 | 227.0 | 227.0 | 227.0 | 227.0 | 247.0 | 303.5 | 303.5 | 261.67 | 303.5 | 261.67 | 274.17 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  |  | 368.67 |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  |  |  | 333.33 | 333.33 | 333.33 | 333.33 |  |  |  | 333.33 |  |  | 361.83 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | no | Lift/paid parking/balcony |  |  |  |  |  |  | 219.33 |  |  |  |  |  |  |  |  |  |  |  | 453.5 |  |  |  |  |  |  |  | 202.33 |  | 200.33 | 228.67 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | yes | Lift/Thames view; Superhost; free cancellation |  |  |  |  |  |  | 174.67 | 188.0 | 188.0 |  | 188.0 | 174.67 |  | 188.0 | 188.0 | 188.0 | 188.0 | 176.67 | 191.0 |  | 175.33 |  |  |  |  | 202.5 | 178.33 | 206.0 | 178.0 | 177.17 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.28 | 5 | 4.58 (78) | no | Parking (title); kept since 23 Dec |  |  |  |  |  |  | 205.67 | 216.5 | 244.5 | 200.33 | 222.5 | 210.33 | 202.33 | 198.0 | 198.0 | 198.0 | 210.5 | 210.33 | 222.5 |  | 222.0 | 232.0 | 241.67 | 255.5 | 251.0 | 251.0 | 218.0 |  | 218.0 | 223.67 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 390.0 | 390.0 | 390.0 | 390.0 | 362.5 | 298.33 | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 | 306.67 | 310.0 | 310.0 | 310.0 | 322.5 | 306.67 | 335.0 | 290.0 | 290.0 | 298.33 | 306.67 | 335.0 | 335.0 | 335.0 | 290.0 | 335.0 | 290.0 | 278.33 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking |  |  |  |  |  |  |  | 240.5 | 231.5 | 229.0 | 231.5 | 229.0 |  | 231.5 | 231.5 | 231.5 | 231.5 | 229.0 | 231.5 | 229.0 |  | 229.0 | 229.0 | 231.5 | 231.5 | 231.5 |  | 231.5 | 229.0 | 221.5 |
| **Comp median (n)** | | | | | | - (0) | **390.00** (1) | **390.00** (1) | **390.00** (1) | **390.00** (1) | **362.50** (1) | **282.16** (8) | **243.50** (7) | **244.50** (7) | **281.00** (9) | **237.50** (6) | **255.00** (8) | **293.84** (6) | **239.25** (6) | **237.50** (6) | **243.50** (7) | **231.50** (5) | **228.33** (8) | **245.25** (8) | **281.00** (7) | **258.83** (8) | **281.00** (7) | **261.33** (8) | **247.00** (5) | **303.50** (5) | **251.00** (5) | **281.00** (11) | **303.50** (5) | **261.67** (11) | **275.59** (12) |
| Wider 2-bed sample median (n) | | | | | | 537.50 (8) | 372.50 (8) | 420.00 (10) | 577.75 (12) | 630.50 (12) | 361.25 (24) | 245.33 (57) | 259.50 (43) | 260.75 (46) | 237.00 (71) | 264.00 (44) | 245.00 (69) | 240.50 (66) | 255.75 (48) | 258.75 (48) | 258.75 (46) | 269.00 (43) | 242.17 (50) | 272.00 (44) | 247.33 (70) | 245.00 (65) | 248.50 (56) | 256.00 (62) | 287.25 (34) | 297.00 (38) | 301.25 (32) | 261.67 (71) | 308.75 (32) | 258.34 (70) | 267.66 (84) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (6)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | **212.67** P25, -24.6% [£638 total, originally £724] | **232.50** P29, -4.5% [£465 total, originally £520] | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **237.00** P43, -15.7% | **248.33** P50, -4.1% [£745 total, originally £819] | **257.00** P43, -8.5% | **265.33** P50, +1.5% | **295.50** P80, +19.6% | not returned | not returned | not returned | not returned | not returned | not returned |
| Check time (UTC, 28 Dec) | | | | | | 06:57:10Z-06:57:10Z | 06:57:10Z-06:57:10Z | 06:57:11Z-06:57:11Z | 06:57:11Z-06:57:12Z | 06:57:12Z-06:57:12Z | 06:57:12Z-06:57:13Z | 06:57:13Z-06:57:17Z | 06:57:14Z-06:57:17Z | 06:57:14Z-06:57:16Z | 06:57:15Z-06:57:19Z | 06:57:17Z-06:57:19Z | 06:57:18Z-06:57:21Z | 06:57:18Z-06:57:22Z | 06:57:20Z-06:57:22Z | 06:57:20Z-06:57:22Z | 06:57:22Z-06:57:25Z | 06:57:23Z-06:57:25Z | 06:57:23Z-06:57:27Z | 06:57:23Z-06:57:25Z | 06:57:25Z-06:57:29Z | 06:57:26Z-06:57:30Z | 06:57:26Z-06:57:29Z | 06:57:27Z-06:57:31Z | 06:57:30Z-06:57:31Z | 06:57:30Z-06:57:32Z | 06:57:30Z-06:57:32Z | 06:57:31Z-06:57:35Z | 06:57:32Z-06:57:34Z | 06:57:33Z-06:57:36Z | 06:57:33Z-06:57:38Z |

## Findings
```json
{"findings":[
{"ref":"P13","severity":"high","finding":"No P13 save since 27 Dec 06:00Z; the 27 Dec 08:10Z pushes were engine-only (3-11 Jan -£9-20 on 3064856, about -5% on 3090701). 15-18 Jan both twins £175.00 = P0 / -25.7% vs £235.67 (n 5, same-id flat), 12.6% / 15.6% under the quality lines, twelfth day at P0. 21-24 Jan £178.67 = P14 / -24.2% vs £235.67 (n 7, same-id flat), 10.8% / 13.8% under the lines. Supported (confirm or revert the 26 Dec saves): 15-24 Jan -8% -> 0% on 3064856 and -1% on 3090701 (21-24 Jan raised from -5%); 10-14 Jan call withdrawn (hold -8%: the twins are P22 / P44, 7-14% over the lines once a £347.67 comp dropped out); 25-31 Jan hold. EV £15 + £10 = £25 (estimate)","source":"get_user_logs listing/group/account 27-28 Dec; prices.csv 27/28 Dec; Airbnb searches 28 Dec 06:56-06:57Z; comps.csv 28 Dec"},
{"ref":"P13","severity":"high","finding":"Twins still identical: 16 open nights 12-26 Jan carry the same PriceLabs price (e.g. 15 Jan £163 / £163). 3090701's overrides are still the copy of 3064856 (same values and updated_at 26 Dec 19:56:12Z / 19:56:16Z), so t-p13-parent-2712 is not done. The proposed 0% / -1% split keeps the twins distinct","source":"get_listing_date_overrides 3090701; prices.csv 28 Dec"},
{"ref":"P20","severity":"high","finding":"Booking.com 22-28 Feb (made 27 Dec): room £1,047.20 = £174.53/n = 0.726 of PriceLabs £1,442 (with the -2% DSO), 0.753 of Your Price £1,390, about 0.630 of the estimated Standard (£1,662, estimate). Vs comps: P0 / -36.7% room only, P8 / -27.6% with an assumed £150 cleaning, vs a median of £275.59 (n 12); Airbnb card equivalent about £241.30 (P42). Policy: stacked Booking.com promotions explain it; size about -£615 vs Standard; breakdown NOT CHECKED. Market occupancy 22-27 Feb 6.0% (STLY 7.7%). Commission 17.1% of room: Booster scope for P20 in February NOT CHECKED (ask). PriceLabs ADR £145.44 = room / 1.200","source":"reservations.csv 28 Dec; get_listing_prices P20 15-28 Feb; Airbnb searches 22-28 Feb; get_listing_neighborhood_market P20"},
{"ref":"P20","severity":"high","finding":"Reyhan's saves 27 Dec 20:01Z: 16 Jan +25% then +50% min 1 (£303 list; Airbnb card £382 for the 1 night = P33 of the wider 1-night sample, n 12, median £453; no kept comp offers 1 night): not contradicted, hold (yesterday's 0% part withdrawn; min 1 applied). 18-21 Feb -2% min 4 -> 0% min 3: 19-21 Feb card about £303.15 = P40 / -0.1%, hold. a-p20-dec-0212: 3-7 Jan -10% -> 0% still supported (3-6 Jan P25 / -24.6%, 11.3% under the line); 24-27 Jan -8% -> -4% unchanged; 22-23 Jan withdrawn (the engine raised it £19-20; card P62). EV £60 + £16 = £76 (estimate)","source":"get_user_logs listing; get_listing_date_overrides P20; Airbnb searches 28 Dec incl. 16-17 Jan 07:00Z; prices.csv 28 Dec"},
{"ref":"P02 P03","severity":"medium","finding":"No save since 27 Dec 06:00Z; pushes 28 Dec 00:12:39Z (P02) and 04:59:43Z (P03) were engine-only. Intentional blocks (0 of 60 open). P02 below 1-BR P25 on 15 of 60 dates (29 Dec-10 Jan -25% to -32% vs P50); P03 below 3-BR P25 on 56 of 60 (n 28). Numbers only, no move","source":"get_user_logs; get_listing_neighborhood_market P02, P03; prices.csv 28 Dec"}
],
"gaps":["Booking.com NOT CHECKED (bot check, not bypassed): no Booking.com comps or our Booking.com prices","P20 22-28 Feb Booking.com promotion breakdown, the cleaning charged and the Standard at booking time NOT CHECKED (0.630 is an estimate on today's prices)","P20 Visibility Booster scope in February NOT CHECKED (17.1% commission)","PriceLabs ADR £145.44 = room / 1.200 for P20 22-28 Feb: cause NOT CHECKED","P20 16 Jan 1-night comparison uses a wider sample that is mostly new or unrated listings","P16 / P18 / P19 no data (second account)","Thin sets: n 0-1 on 28 Dec-3 Jan","Supported-move figures are card-model estimates","3064856 overrides not re-read today (no log entry; 3090701 read as its copy)"]}
```

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps and our Booking.com prices.
2. **P20 22-28 Feb Booking.com stay:** the promotion breakdown, the cleaning charged and the Standard rate at booking time are NOT CHECKED. 0.630 of Standard is an estimate on today's PriceLabs prices x 1.15. The comp comparison with cleaning assumes £150. Whether the Visibility Booster covers P20 in February (17.1% commission) is NOT CHECKED: ask, do not assume. PriceLabs records ADR £145.44 = room / 1.200: the cause is NOT CHECKED (for the PriceLabs auditor).
3. **P20 16 Jan:** no kept comp offers 1 night. The wider 1-night sample (n 12) is mostly new or unrated listings, so P33 is weak evidence.
4. **P13 3064856 overrides** were not re-read today (no log entry since 27 Dec 06:00Z). 3090701 was read and is still the copy.
5. **Thin like-for-like sets:**
   - n = 0: P13 28-29, 28-30, 29-31 Dec and 1-3 Jan; P20 28-29 Dec.
   - n = 1: both NYE stays (P13 and P20), and P20 28-30 and 29-31 Dec and 1-3 Jan.
   - n = 3-5: several January and February weekends.
6. **Composition swings:** P13 10-13 Jan (198.83 -> 174.67) and 21-24 Jan (208.67 -> 235.67) moved on which comps were returned, not on comp prices (same-id +0.2% / flat). "Not returned = booked" is weak; the same-id medians are given alongside.
7. **Inferred, not seen:** the Airbnb layer (0.765 inside 28 days, 0.900 beyond) and the £150 cleaning (22 of 22 cards fit). The Smoobu Airbnb rules are NOT CHECKED (a-airbnb-rules).
8. **Supported-move figures are estimates** from the card model, with the DSO change applied to every night of the stay. The probabilities are next_30 (P13 23%, P20 67%) and next_60 (P20 50%).
9. **Coverage:** P02 and P03 are PriceLabs only, and n = 28 for P03. P16, P18 and P19 have no data (second account). P02, P03 and P10 have no sellable nights.
