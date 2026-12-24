# Competitor positioning: EAST batch (D = 2026-12-24, Thursday, Christmas Eve)

Batch: P04 (plus 1455, its unsynced Airbnb copy) and P12, with numbers only for P07, P09 and P15.
- **P01:** comp set retired (P01 left management, last night 20 Dec). No P01 search and no P01 row.
- **Not priced here:** Scott Ellis Gardens and Eagle Wharf 13/19 (comp-central). No SEG or EW rows from comp-east.
- **P07** is blocked on purpose (policy). **P09** is handed back. **P15** has no listing in this account (t-unmapped). Numbers only, nothing proposed.
- **P12:** `handbacks.P12` (last night 13 Dec) still stands. Airbnb still sells it (a-p12-handback-0412, **day 21**), and a person edited its Christmas prices yesterday (below). Shown two ways: handback-aware (nothing proposed) and continuing.

**Method (same as 23 Dec, except the market source)**
- **Comp ids:** the stored set, unchanged. **No comp replaced today.** All 31 stored and own room pages are live (read 07:04:23-07:05:10Z). Every P04 and P12 comp is priced on at least 1 stay. Still unpriced and not replaced (no inventory of ours): P09 49956451 and 52679401 (0 of 8 stays, fourth day), P15 1528442618668335413 (0 of 8).
- **Stays** (the same for comps and for ours; `date` in `comps.csv` = check-in):
  - Core, every ref: tonight 24-25 Dec; next Fri-Sun 25-27 Dec; midweek Tue-Thu 29-31 Dec; NYE 31 Dec-2 Jan; 19-21 and 21-24 Jan (day-over-day); 22-25 Jan; **30 days out 23-25 Jan (new)**.
  - January weekends 8-11, 15-18 and 29 Jan-1 Feb. **Half-term weekend 12-15 Feb (new, P04 and P12)**.
  - P04 extras: the 1455 check stays 2-4, 2-5, 3-5 Jan; 4-7, 12-15, 25-28 Jan; 5-9 and 16-20 Feb.
  - P12 extras: 24-27, 25-28 and **24-28 Dec (the Christmas gap, was 23-28)**; 6-9, 10-13, 18-21 Jan; 5-8 Feb. Dropped (past): 23-24, 23-26, 23-28 Dec.
- **Access (public Airbnb pages only, 0 failures):** 63 wide map searches 06:57:28-07:03:44Z, paginated to the end; 6 targeted 1455 searches 06:58:55-06:59:03Z; 256 rechecks in a 0.3 km box (0.15 km for ours) 07:05:10-07:11:22Z, 23 hits; 289 listing pages (31 stored or ours, 258 band) 07:04:23-07:17:58Z. **Booking.com and Vrbo: NOT CHECKED** (no bot-check bypass tried; Vrbo not reachable). Cancellation policy: NOT CHECKED.
- **Price basis:** Airbnb = search-card total / nights after visible discounts, cleaning and Airbnb fee **included**, taxes not shown separately. PriceLabs room = `prices.csv` 24 Dec (room only, cleaning **excluded**); P12 24 Dec night from `get_listing_prices` (£233). Band = every Airbnb listing in the same searches, same bedrooms, 10+ reviews, inside the radius.
- **Supported range:** comp median x (1 + `quality_premium`) up to the comp median, converted to room with that stay's card/room ratio; comp n 3+ or the band median (labelled).
- **Market (TOOL CHANGE):** `get_neighbourhood_data` is gone. Daily percentiles now come from `get_listing_neighborhood_market` "Future Percentile Prices", 2BR category (Nearby Listings, Airbnb source; P04 93 active, P12 127). **The daily series differs from 23 Dec's** (e.g. P04 24 Dec P25 £156.9 vs 23 Dec's £133 on the old series), so day-over-day market percentiles are **not like-for-like**; the base summary table is comparable (below).
- **PriceLabs (read-only, 6 calls, each sent alone in its own message, all status 200):** 1 `get_listing_neighborhood_market` P04; 2 the same P12; 3 `get_listing_date_overrides` P04 (24 Dec-22 Feb); 4 the same P12; 5 `get_user_logs` (listing: P04 + P12, 23-24 Dec); 6 `get_listing_prices` P12 24-25 Dec.
- **Data written:** `data/snapshots/2026-12-24/comps.csv` (4,621 lines from other agents before mine, header identical). Under `flock data/snapshots/2026-12-24/.comps.csv.lock` I appended **1,121 rows** -> 5,742 lines, all 11 columns: 377 `comp-east` (every stored comp x stay; NOT RETURNED kept with a blank price; 29297702 excluded as placeholder-like, over £1,000/n), 625 `east-refband`, 119 `east-ours` (Airbnb cards incl. 1455, plus PriceLabs room rows).

## What changed since 23 Dec (this batch)
1. **P12: three PriceLabs saves by Reyhan on 23 Dec (listing log), on a flat that policy says is handed back:**
   - 10:38:41Z: DSO 23-25 Dec +2% -> **-5%**, min 3;
   - 21:01:39Z: 23-25 Dec -5% -> **-12%**, min 3;
   - 21:01:50Z: **26-27 Dec -3%, min 2** (new DSO).
   - The 10:38Z save and the 21:01Z saves came from **two different IP addresses on one login** (question already open in a-reyhan-2112).
   - So the 23 Dec **21:02:10Z P12 push (wave b) had a save behind it**, 31 s earlier. Room: 24 Dec £233 (user price £252), 25 Dec 266 -> **232**, 26 Dec 281 -> 276, 27 Dec 290 -> 286.
2. **P04: no save** (`get_user_logs` 0 entries for 3562176; overrides identical, latest edit still 20 Dec 11:22:09Z). So the 23 Dec 08:01:27Z P04 push (wave a) has no P04 save in the listing log (for the pricelabs auditor). Engine moves with no save: 7 Jan 117 -> 140 (+£23), 4-6 Jan -£7-8 each, 22 Jan 135 -> 127, **21 Feb 182 -> 152 (-£30)**, 18-20 Feb -£2; cause NOT CHECKED (no `reason` call).
3. **1455 still sells 2-5 Jan over the booked 27 Dec-4 Jan Airbnb stay (day 55): same three stays, same totals as 23 Dec** (details and timestamps below).
4. **Airbnb strikethroughs are not a reliable discount signal.** With the total unchanged, the strike flipped on several of our own cards overnight: 1455 2-4 Jan £452 (23 Dec strike £511, today none); 1455 8-11 / 12-15 Jan (strike gone, total same); 1657 15-18 Jan £426 (no strike yesterday, £475 today); P12 19-21 Jan £418 (strike £469 today). **This withdraws yesterday's reading that P12 Christmas "lost a visible discount"** (a-p12-hold). The 23 Dec card rise is better explained by the price itself.
5. **Lead-time layer (a-airbnb-rules), as 21 Jan crossed 28 days:** 1657 21-24 Jan £167 -> £158.67 (-5.0%, room -2.0%); P12 21-24 Jan £232.67 -> £223.33 (-4.0%, room flat); **1455 21-24 Jan £208.33 -> £200 (-4.0%) although it is unsynced**, so the layer sits on the Airbnb side, not only in what Smoobu pushes (inference).
6. **P12 Christmas cards:** 25-28 Dec £263.67 -> £252.67 (-4.2%, room -5.1%), so it followed the -12%. **24-27 Dec £258 -> £260 although the room fell 9.1% (271.67 -> 247).** 24-28 Dec (£1,023, 4 n) minus 25-28 Dec (£758) puts the 24 Dec night at about £265 on the card vs £233 room: tonight's Airbnb rate looks un-updated or carries a same-day rule (inference, NOT VERIFIED). Tonight (24-25 Dec) is still not bookable: the 21:01:39Z save kept min 3.
7. **Comps:**
   - P04: 1601606251010507286 (29-31 Dec £227, NYE £233) and 1577633201778145138 (NYE £243.50) are no longer returned on those stays (sold or closed, NOT VERIFIED), so P04 comp n on 29 Dec-2 Jan is 0. 1601606251010507286 rating 4.95 (20) -> 4.90 (21); 1733027244747346716 33 -> 34 reviews.
   - P12: **1098554019818216597 cut Christmas a third day by £12/n** (24-27 Dec £350.67 -> £338.67; 25-28 Dec £371.33 -> £359.33). 1383544079404594066 now priced 29-31 Dec (£288). 1120913156789373408 -£2-3 on 29 Jan-8 Feb, +£3 15-18 Jan.
   - P15 1617544963466664181 cut 21-25 Jan by £15/n. P09 1501211872839579235 29-31 Dec £243.50 -> £238.50.
   - All other stored comps: same prices (±£1), ratings and review counts.
8. **Market (PriceLabs base summary, comparable):** P04 2BR 143/174/217/272 (n 93; 23 Dec 142/172/217/273, n 92). P12 2BR 162/206/245/300 (n 127; 162/205/243/299, n 124). Booked next 30/60 (`pl_kpis` 24 Dec): **P04 40%/20% vs 21%/14%** (23 Dec 43%/22%); P12 30%/15% vs 34%/24% (market 60 d 25% -> 24%). Market occupancy (new series): P04 4-18 Jan 10.4% vs STLY 13.3%, 19-31 Jan 8.4% vs 12.0%; **P12 24-27 Dec 49.2% vs STLY 64.9%**, 6-18 Jan 16.2% vs 28.9%.

## Priority 1: P04 Barking (in management)
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). 1657 4.33 from 12 reviews; comp median 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **`recommend`** (median stored-comp percentile **P27**, n 10): 30 days **raise +10%** ("booked +19% vs market but priced at P27: under-priced"); 60 days **raise +5%** ("in line with market but priced below what quality supports (P27)").
- **Booked 21 Dec-3 Jan** (Christmas, 29-31 Dec, NYE all sold; tonight booked, `occupancy_next_7` 100%). Comps on 29 Dec-2 Jan: n 0 today.
- **60-day market position** (room vs new 2BR series): 4-18 Jan **11 of 15 nights strictly under P25** (our median £122 vs market P50 £156); 19-31 Jan 4 of 13 under P25; 1-20 Feb 0 of 20 (our median £143.50 vs P50 £165).

| Stay | 1657 card £/n | Room avg | Comp median (n), ours vs, pctl | Band median (n) | Supported -> room | Market pctl (new series) |
|---|---|---|---|---|---|---|
| **4-7 Jan** | 155.00 (23 Dec 160.33) | 140.33 | 196.17 (4), -21.0%, P25 | 196.67 (13) | **+8% to +27%** -> 151-178 | P38 |
| **8-11 Jan** (Fri-Mon) | 136.33 | 116.33 | 193.33 (7), -29.5%, P29 | 173.33 (17) | **+21% to +42%** -> 140-165 | at or below P25 |
| 12-15 Jan | 140.67 | 122.00 | 204.50 (4), -31.2%, P25 | 199 (15) | **+24% to +45%** -> 151-177 | at or below P25 |
| **15-18 Jan** (Fri-Mon) | 142.00 | 123.33 | 199.00 (3), -28.6%, P33 | 225.33 (10) | **+19% to +40%** -> 147-173 | at or below P25 |
| 19-21 Jan | not bookable (min 3) | 123.00 | 170.50 (3) | 176 (9) | n/a | at or below P25 |
| 21-24 Jan | 158.67 (23 Dec 167) | 130.00 | 199.00 (3), -20.3%, P33 | 199.33 (11) | +7% to +25% -> 139-163 | at or below P25 |
| 22-25 Jan | 166.00 (168) | 131.67 | 203.67 (4), -18.5%, P25 | 208.33 (11) | +4% to +23% -> 137-162 | at or below P25 |
| **23-25 Jan** (30 days out, new) | not bookable (min 3) | 134.00 | 203.50 (4) | 212 (14) | n/a | P28 |
| 25-28 Jan | 164.33 | 130.00 | 185.33 (7), -11.3%, P43 | 197.17 (16) | -4% to +13% -> 125-147 | P29 |
| **29 Jan-1 Feb** (Fri-Mon) | 167.33 | 133.33 | 193.33 (7), -13.4%, P29 | 199 (17) | -2% to +16% -> 131-154 | P27 |
| 5-9 Feb (4 n) | 166.00 | 144.75 | 188.50 (5), -11.9%, P20 | 190 (19) | -4% to +14% -> 140-164 | P34 |
| **12-15 Feb** (half-term weekend, new) | not bookable (min 4) | 148.00 | 205.67 (4) | 212.33 (13) | n/a | P35 |
| 16-20 Feb (4 n, half term) | 177.50 (178.50) | 157.75 | 237.50 (1) THIN | 229 (13), -22.5%, P31 | +10% to +29% (band) -> 173-204 | P39 |

**What the evidence supports (24 Dec; same call as 21-23 Dec, sized on today's prices):**
- **January: Reyhan's 19 Dec -10% on 4-31 Jan is still not supported** (a-p04-dec-0912 / a-reyhan-1912). 1657 sits at P25-P43 vs comps, -11% to -31% under the comp median; every 4-24 Jan range starts at +4% or higher; 11 of 15 nights 4-18 Jan are under market P25; P04 is booked 19 points over market on the next 30 days. Within the stated override cap:
  - **4-18 Jan -10% -> +5%:** 15 nights, £1,883 -> £2,197, **+£314** list;
  - **19-31 Jan -10% -> 0%:** 13 nights, £1,687 -> £1,874, **+£187** list.
  - List-price deltas, not expected values. Upper bound at the 40% next-30 booked rate: (£314 + £187) x 0.40 = **about £200** (estimate).
- **February: the 20 Dec -5% min 4 is still not supported** (a-reyhan-2012): 5-9 Feb P20 / -11.9%, range starts at -4%. Back to -2% on 1-17 Feb: £2,430 -> £2,507 (+£77); **18-20 Feb -5% -> +5%** (band, 16-20 Feb -22.5% vs band n 13; comp n 1): £509 -> £563 (+£54); min 4 -> 3 as in a-reyhan-2012. The engine cut 21 Feb by £30 overnight (182 -> 152), cause NOT CHECKED.
- 12-15 Feb is not bookable as a Fri-Mon on 1657 (min 4); the comps price it at £205.67 (n 4). Covered by the min 4 -> 3 item above.

### Unsynced Airbnb 1455876748739910219: does it still sell 2-5 Jan? (t-p04-doublebook, day 55)
Own nights (`prices.csv` 24 Dec, Smoobu reservations): **2 and 3 Jan BOOKED** (Airbnb 27 Dec-4 Jan, confirmed); 4 Jan open (min 3).

| Stay (adults 4) | Wide search (timestamp UTC, total) | Targeted 0.15 km search (timestamp UTC, total) | 23 Dec | Overlap with booked nights |
|---|---|---|---|---|
| **2-4 Jan** (2 n) | **bookable**, 2026-12-24 06:58:05-06:58:10Z, **£452 (£226/n), no strikethrough** | **bookable**, 06:58:55-06:58:56Z, £452 | £452 (strike £511) | 2 and 3 Jan |
| **2-5 Jan** (3 n) | **bookable**, 06:58:10-06:58:16Z, **£600 (£200/n), strike £685** | **bookable**, 06:58:56-06:58:57Z, £600 (strike £685) | £600 | 2 and 3 Jan |
| **3-5 Jan** (2 n) | **bookable**, 06:58:16-06:58:20Z, **£420 (£210/n), strike £473** | **bookable**, 06:58:57-06:58:59Z, £420, no strike | £420 | 3 Jan |
| 2-3 Jan (1 n) | not searched wide | not returned, 06:58:59-06:59:00Z | – | (1-night: min stay or closed, NOT VERIFIED) |
| 29-31 Dec, 31 Dec-2 Jan | not returned (07:05:48Z / 07:06:01Z rechecks) | not returned, 06:59:00-06:59:03Z | not returned | booked on 1657 |

- **Answer: yes. On 24 Dec 06:58:05-06:58:59Z, 1455 was bookable on three stays covering 2-3 Jan, at the same totals as 22 and 23 Dec (£452 / £600 / £420), over the booked 27 Dec-4 Jan stay. Day 55. Close 2-3 Jan on 1455 now** (then 24 Dec-4 Jan, then unlist or block and map to 3562176, as in t-p04-doublebook).
- It still accepts **2-night stays** (2-4, 3-5, 19-21, 23-25 Jan), under `listing_facts.P04.min_stay_rule` (never under 3).
- Price for the record: `quality_premium(4.69, 4.83)` = -0.056. 1455 is above the comp median on 11 of 16 priced stays (-11% to +18%) and asks +19% to +32% over 1657 on the same stays (8-11 Jan £180.33 vs £136.33). The action is closing nights, not price.

## Priority 2: P12 Mile End (handback unconfirmed, day 21)
- **Still on Airbnb? Yes.** 1414703602412646285, 4.27 (15), bookable on 14 of 19 stays. Misses: tonight 24-25 Dec (min 3), 25-27 Dec (min 3 on 25 Dec), 29-31 Dec and NYE (booked 28 Dec-5 Jan), 23-25 Jan (min 3).
- **Quality:** `quality_premium(4.27, 4.79)` = **-0.15** (cap); comp median 4.79 from 24 reviews (gap -9).
- **`recommend`** (median stored-comp percentile **P27**, n 14): 30 days **raise +5%** ("in line with market but priced below what quality supports (P27)"); 60 days **fix-listing** ("behind market -9% while already at P27: conversion/visibility problem, not price").
- **60-day market position** (room vs new series): 24-27 Dec median £254.50 vs market P50 £227 (P57-P71); 6-18 Jan P56-P64; 19-31 Jan P59-P68; Feb P62-P69; **no night under P25.**

| Stay | Card £/n | Room avg | Comp median (n), vs, pctl | Band median (n), vs, pctl | Supported (basis) -> room | Market | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **24-25 Dec** (tonight) | not bookable (min 3) | 233.00 | none | 306.50 (4) | n/a | P57 | min 3 blocks tonight |
| **24-27 Dec** | 260.00 (23 Dec 258) | 247.00 (271.67) | 338.67 (1) THIN | 276.84 (6), -6.1%, P50 | -15% to 0% (band) -> 224-263 | P62 | **inside the range: hold** |
| 24-28 Dec (gap) | 255.75 (strike £1,177) | 256.75 | 341.50 (1) THIN | 275.25 (6), -7.1%, P50 | -15% to 0% (band) -> 235-276 | P67 | inside: hold |
| **25-27 Dec** (Fri-Sun) | not bookable (min 3) | 254.00 | none | 315.50 (5) | n/a | P66 | min 3 on 25 Dec |
| 25-28 Dec | 252.67 (263.67) | 264.67 | 359.33 (1) THIN | 266.33 (7), -5.1%, P43 | -15% to 0% -> 237-279 | P71 | inside: hold |
| 29-31 Dec / **NYE** | booked | 321.50 / 313.50 | 288 (1) / none | 312.75 (6) / 402 (3) | n/a | P80 / P82 | sold |
| 6-9 Jan | 207.33 | 205.67 | 255.17 (4), -18.7%, P0 | 225 (19) | **+5% to +23%** -> 215-253 | P64 | 6-9 Jan -5% -> 0%: £807 -> £849 (+£42) |
| **8-11 Jan** (Fri-Mon) | 195.67 | 190.33 | 258.50 (4), -24.3%, P0 | 232.67 (19) | **+12% to +32%** -> 214-251 | P57 | same DSO removal |
| 10-13 Jan | 191.67 | 185.00 | 227.50 (6), -15.7%, P33 | 204.33 (24) | +1% to +19% -> 187-220 | P56 | 10-14 Jan -5% -> 0%: £933 -> £982 (+£49) |
| **15-18 Jan** (Fri-Mon) | 200.67 | 196.67 | 230.00 (5), -12.8%, P20 | 222 (21) | -3% to +15% -> 192-225 | P60 | inside, low end; 15-16 Jan 0% optional (+£21) |
| 18-21 Jan | 194.33 | 188.67 | 222.50 (6), -12.7%, P33 | 206.67 (24) | -3% to +15% -> 184-216 | P59 | hold |
| 19-21 Jan | 209.00 | 191.00 | 237.50 (3), -12.0%, P33 | 222.5 (17) | -3% to +14% -> 184-217 | P60 | hold |
| 21-24 Jan | 223.33 (232.67) | 202.00 | 230.00 (5), -2.9%, P20 | 224 (23) | -13% to +3% -> 177-208 | P63 | inside: hold (card -4.0%, layer) |
| 22-25 Jan | 235.33 | 205.67 | 230.00 (5), +2.3%, P60 | 224.17 (22) | -17% to -2% -> 171-201 | P66 | hold room (layer) |
| **23-25 Jan** (30 days out, new) | not bookable (min 3) | 208.00 | 221.75 (2) | 232.5 (14) | n/a | P68 | – |
| **29 Jan-1 Feb** (Fri-Mon) | 233.00 | 203.33 | 230.00 (5), +1.3%, P60 | 226.5 (22) | -16% to -1% -> 171-201 | P62 | hold room (layer) |
| 5-8 Feb | 241.67 | 212.67 | 253.50 (4), -4.7%, P50 | 236.33 (21) | -11% to +5% -> 190-223 | P65 | inside: hold |
| **12-15 Feb** (half-term weekend, new) | 249.00 | 221.00 | 282.00 (3), -11.7%, P33 | 241.17 (18) | -4% to +13% -> 213-250 | P69 | inside: hold |

- **Continuing case (updates a-p12-hold):**
  - **Christmas: Reyhan's -12% on 23-25 Dec (21:01:39Z) and -3% on 26-27 Dec put every bookable Christmas stay inside the band range** (24-27 Dec room £247 in £224-263; 25-28 Dec £264.67 in £237-279). The market is soft (24-27 Dec occupancy 49.2% vs STLY 64.9%), so **hold; no further cut.** Yesterday's "restore the visible strikethrough first" step is withdrawn: the strike display flips with no price change (change 4 above). Putting 24-25 Dec back to +2% would be +£74 list but sits above the band on thin evidence; not proposed.
  - **Min stay is the remaining blocker:** min 3 on 24 and 25 Dec makes tonight and 25-27 Dec unsellable. Continuing: 24 Dec min 1, 25 Dec min 2 (same-day; not quantified).
  - January unchanged: 6-9 Jan -5% -> 0% (+£42); 10-14 Jan -5% -> 0% (+£49); 15-16 Jan 0% optional (+£21); from 18 Jan hold the room (28-day layer).
- **Handback-aware view:** under policy none of these nights is ours, so nothing is proposed. **Reyhan's three 23 Dec saves on P12 conflict with `handbacks.P12`: to Corentin as "confirm or revert"**, together with a-p12-handback-0412 (day 21): confirm the handback and close P12, or record that P12 continues.

## Numbers only: P01 (retired), P07, P09, P15
- **P01:** comp set retired (left management after 20 Dec). Nothing searched.
- **P07 Woolwich** (blocked on purpose): 1BR band 24-25 Dec £172 (n 3); 25-27 Dec £191 (5); 29-31 Dec £232.75 (2); NYE none; 19-21 Jan £172 (5); 21-24 / 22-25 Jan £176.83 (8 / 6); 23-25 Jan £179 (6). Room (Blocked) 174.5 / 212.5 / 225.5 / 208 / 216.67 / 215 / 214.5. Nothing proposed (policy).
- **P09 Greenwich** (handed back): comp medians 29-31 Dec £238.50 (n 1; 23 Dec £243.50); NYE £210 (1); 19-21 Jan £172 (2); 21-24 / 22-25 Jan £196.67 (3); 23-25 Jan £200.50 (1). Ours 5.0 (5) vs 4.545 (25.5): `quality_premium` +0.15. Not returned on any stay. 49956451 / 52679401 unpriced on all stays (fourth day), not replaced (no inventory of ours).
- **P15 Devons Road** (second account): comp medians 24-25 Dec £191 (n 1); 19-21 Jan £167.50 (5); 21-24 Jan £168 (6; 23 Dec £169.33); 22-25 Jan £169.33 (6); 23-25 Jan £167.50 (5). Comp median rating 4.84 (14). 1528442618668335413 unpriced on 8 of 8 stays.

## Summary per property
| Ref | Ours (Airbnb card £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P04 (1657) | 4-7 Jan 155; 8-11 Jan 136.33; 15-18 Jan 142; 22-25 Jan 166; 29 Jan-1 Feb 167.33; 5-9 Feb 166; 16-20 Feb 177.5 | 185.33-204.50 (n 3-7) | comps P20-P43 (median P27); market: 11 of 15 nights 4-18 Jan under P25 | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 40%/20% vs 21%/14% | raise +10% / raise +5% | **-15% to 0% vs median; today -11% to -31%. 4-18 Jan -10% -> +5% (+£314); 19-31 Jan -10% -> 0% (+£187); 1-17 Feb -5% -> -2% (+£77); 18-20 Feb +5% (band, +£54)** |
| P04 1455 (unsynced) | 180.33-227; 2-4 Jan 226, 2-5 Jan 200, 3-5 Jan 210 over booked nights; 2-night stays accepted | same | -11% to +18% vs comp median | 4.69 | 26 | -0.056 | | | **Close 2-3 Jan now (day 55); never under 3 nights** |
| P12 | 24-27 Dec 260; 24-28 Dec 255.75; 25-28 Dec 252.67; 6-9 Jan 207.33; 8-11 Jan 195.67; 22-25 Jan 235.33; 12-15 Feb 249 | 221.75-359.33 (n 1-6) | comps P0-P60 (median P27); market P56-P82 | 4.27 vs 4.79 | 15 vs 24 (-9) | -0.15 | 30%/15% vs 34%/24% | raise +5% / fix-listing | **Handback-aware: nothing; Reyhan's 23 Dec saves go to Corentin (confirm or revert). Continuing: Christmas now inside the band range, hold; min 1 tonight / min 2 on 25 Dec; 6-9 Jan to 0% (+£42); 10-14 Jan to 0% (+£49); from 18 Jan hold** |
| P01 | retired | n/a | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired |
| P07 | blocked on purpose | none (band £172-233) | n/a | n/a | n/a | n/a | n/a | n/a | nothing (policy) |
| P09 | handed back | 172-238.50 (n 1-3) | n/a | 5.0 vs 4.545 | 5 vs 25.5 | +0.15 | n/a | n/a | nothing to sell |
| P15 | second account | 167.50-191 (n 1-6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 24 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 55).** 1455 sells 2-4 Jan £452, 2-5 Jan £600 and 3-5 Jan £420 over the booked 27 Dec-4 Jan stay (24 Dec 06:58:05-06:58:59Z), the same totals as 22 and 23 Dec. It still takes 2-night stays. |
| **a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012 (P04)** | No change since 20 Dec 11:22:09Z (0 log entries). January -10% and February -5% still not supported (+£314 / +£187 / +£77 list; 18-20 Feb +£54). |
| **a-p12-handback-0412 / a-p12-hold** | Day 21, unconfirmed. **New: Reyhan saved 23-25 Dec -5% (10:38:41Z), then -12% (21:01:39Z), and 26-27 Dec -3% min 2 (21:01:50Z).** Continuing: Christmas now inside the range, hold; the strikethrough step is withdrawn; min stay (24 Dec min 1, 25 Dec min 2) is the remaining lever. Handback-aware: confirm or revert. |
| **a-airbnb-rules** | 21-24 Jan cards fell 4-5% on 1657, P12 **and the unsynced 1455** as 21 Jan crossed 28 days with rooms flat or -2% (layer on the Airbnb side, inference). |
| **t-pl-push-1811 (P04/P12 part)** | P12 21:02:10Z push = Reyhan's 21:01:39-21:01:50Z saves. The P04 08:01:27Z push has no P04 save in the listing log. Smoobu = PriceLabs on every open P04 and P12 night in `prices.csv`. |
| **t-comps** | No comp replaced. P09 49956451 / 52679401 (fourth day) and P15 1528442618668335413 unpriced; not replaced (no inventory of ours). PriceLabs Competitor Listings not enabled, so RGI cannot be measured. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-24 06:57:28-07:11:22Z.
- "(23 Dec x)" = the same comp and stay on 23 Dec, where it differs by more than £1.
- `*` = found by the 0.3 km recheck (0.15 km for ours). "–" = not returned (booked, unavailable or min stay).
- Differentiators are carried from listing-page reads (25 Oct-15 Nov). Superhost, Guest favourite, rating, reviews and capacity were read today.
- Market percentiles come from the new `get_listing_neighborhood_market` series and are not like-for-like with 23 Dec.
- Full source per row (platform, URL, stay dates, search party, displayed total, cleaning included, check time): `data/snapshots/2026-12-24/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Cancellation policy: NOT CHECKED.

### P04 Barking 2BR, sleeps 6 (ours: synced 1657859794156786222, 4.33 (12); unsynced 1455876748739910219, 4.69 (26)); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 24 Dec-25 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 2 Jan-4 Jan | 2 Jan-5 Jan | 3 Jan-5 Jan | 4 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 25 Jan-28 Jan | 29 Jan-1 Feb | 5 Feb-9 Feb | 12 Feb-15 Feb | 16 Feb-20 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | – | – | – | – | – | – | 252.33 | 236 | 252.33* | – | 252.33 | 252.33 | – | 236* | 252.33 | 243.5 | 251.33 | 237.5 |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (13) | added 21 Dec (replaced 985683261536682900); differentiators NOT READ; - | – | – | – | – | – | 121.33 | – | 115.33 | 118.33 | 111.33 | 115.67 | 120 | 116 | 116.33 | 125 | 112 | 118.67 | 112 | 122 | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (34) | Free parking; Superhost/Guest fav (23 Dec 4.97 (33)) | – | – | – | – | 130.5 | – | – | – | 130.33 | – | – | – | – | – | – | 138.67 | 144.67 (23 Dec 143.33) | – | – | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.74 (43) | Free parking; Superhost | – | – | – | – | 211.5 | 210 | 211.5 | 210 | 210* | 210 | – | – | – | 208.33 | 210 | 208.33 | 208.33 | 188.5 | 212.33 | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | – | – | – | – | – | – | 207 | 207 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | – |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (31) | Parking (in name); - | – | – | – | – | – | – | – | – | 172.67 | – | – | 170.5 | – | – | – | 161.67 | 172.67 | 168.5 | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.9 (21) | Free street parking; Superhost/Guest fav (23 Dec 4.95 (20)) | – | – | – | – | 214.5 | 193.67 | 202 | 185.33 | 193.33 | – | – | – | – | – | 208 | 185.33 | 193.33 | – | – | – |
| **Ours 1657859794156786222 (synced)** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **155** (23 Dec 160.33) | **136.33** | **140.67** | **142** | not returned | **158.67** (23 Dec 167) | **166** (23 Dec 168) | not returned | **164.33** | **167.33** | **166** | not returned | **177.5** |
| Room (PriceLabs), avg/n | | | | | – | 165.5 | 180.5 | 181 | 163 | 155.67 | 148.5 | 140.33 | 116.33 | 122 | 123.33 | 123 | 130 | 131.67 | 134 | 130 | 133.33 | 144.75 | 148 | 157.75 |
| **1455876748739910219 (unsynced, ours)** | | | | | not returned | not returned | not returned | not returned | **226** | **200** | **210** | **187.33** | **180.33*** | **182** | **181.33** | **201.5** | **200** (23 Dec 208.33) | **207.67** | **227** | **206** | **209** | **205.25*** | **215.33** | **211** |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **211.5** (3) | **193.67** (3) | **207** (3) | **196.17** (4) | **193.33** (7) | **204.5** (4) | **199** (3) | **170.5** (3) | **199** (3) | **203.67** (4) | **203.5** (4) | **185.33** (7) | **193.33** (7) | **188.5** (5) | **205.67** (4) | **237.5** (1) |
| **Band median (n)** | | | | | 240 (3) | – (0) | 265 (1) | – (0) | 181.5 (7) | 171 (7) | 185.5 (7) | 196.67 (13) | 173.33 (17) | 199 (15) | 225.33 (10) | 176 (9) | 199.33 (11) | 208.33 (11) | 212 (14) | 197.17 (16) | 199 (17) | 190 (19) | 212.33 (13) | 229 (13) |
| **Pctl vs comps (vs median)** | | | | | – | – | – | – | – | – | – | P25 (-21.0%) | P29 (-29.5%) | P25 (-31.2%) | P33 (-28.6%) | – | P33 (-20.3%) | P25 (-18.5%) | – | P43 (-11.3%) | P29 (-13.4%) | P20 (-11.9%) | – | P0 (-25.3%) |
| PriceLabs market pctl (room) | | | | | – | P29 | P45 | P45 | P50 | P46 | P45 | P38 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P28 | P29 | P27 | P34 | P35 | P39 |
| **Pctl vs comps (vs median) 1455** | | | | | – | – | – | – | P100 (+6.9%) | P67 (+3.3%) | P67 (+1.4%) | P50 (-4.5%) | P43 (-6.7%) | P25 (-11.0%) | P33 (-8.9%) | P100 (+18.2%) | P67 (+0.5%) | P50 (+2.0%) | P100 (+11.5%) | P71 (+11.2%) | P86 (+8.1%) | P80 (+8.9%) | P75 (+4.7%) | P0 (-11.2%) |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 24 Dec-25 Dec | 24 Dec-27 Dec | 24 Dec-28 Dec | 25 Dec-27 Dec | 25 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb | 12 Feb-15 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | – | – | – | – | – | – | – | 228.33 | 235 | 235 | 225 | 225 | 237.5 | 225 | 225 | 237.5 | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | – | 338.67 (23 Dec 350.67) | 341.5 | – | 359.33 (23 Dec 371.33) | – | – | 283.33 | 293.33 | 280 | 293.33 | 276.67* | – | 290 | 293.33 | – | 293.33 | 358.67 | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.87 (82) | none listed; Superhost | – | – | – | – | – | – | – | – | – | 143.67 | 161.33 (23 Dec 158.33) | 149.67 | – | – | – | – | 142 (23 Dec 144) | 155 (23 Dec 158) | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.79 (24) | none listed; Superhost | – | – | – | – | – | – | – | 225 | 230 | 220 | 230* | 220* | – | 230 | 230 | – | 230 | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | – | – | – | 1035 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33* (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - | – | – | – | – | – | 288 | – | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | – | 282 | 282* | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | – | – | – | – | – | – | – | – | 185.67 | – | 185.67 | 195.5 | 199.67 | 199.67 | 206 | – | – | – |
| **Ours 1414703602412646285** | | | | | not returned | **260** (23 Dec 258) | **255.75** | not returned | **252.67** (23 Dec 263.67) | not returned | not returned | **207.33** | **195.67** | **191.67*** | **200.67** | **194.33** | **209** | **223.33** (23 Dec 232.67) | **235.33** | not returned | **233** | **241.67*** | **249** |
| Room (PriceLabs), avg/n | | | | | 233 | 247 | 256.75 | 254 | 264.67 | 321.5 | 313.5 | 205.67 | 190.33 | 185 | 196.67 | 188.67 | 191 | 202 | 205.67 | 208 | 203.33 | 212.67 | 221 |
| **Comp median (n)** | | | | | **–** (0) | **338.67** (1) | **341.5** (1) | **–** (0) | **359.33** (1) | **288** (1) | **–** (0) | **255.17** (4) | **258.5** (4) | **227.5** (6) | **230** (5) | **222.5** (6) | **237.5** (3) | **230** (5) | **230** (5) | **221.75** (2) | **230** (5) | **253.5** (4) | **282** (3) |
| **Band median (n)** | | | | | 306.5 (4) | 276.84 (6) | 275.25 (6) | 315.5 (5) | 266.33 (7) | 312.75 (6) | 402 (3) | 225 (19) | 232.67 (19) | 204.33 (24) | 222 (21) | 206.67 (24) | 222.5 (17) | 224 (23) | 224.17 (22) | 232.5 (14) | 226.5 (22) | 236.33 (21) | 241.17 (18) |
| **Pctl vs comps (vs median)** | | | | | – | P0 (-23.2%) | P0 (-25.1%) | – | P0 (-29.7%) | – | – | P0 (-18.7%) | P0 (-24.3%) | P33 (-15.7%) | P20 (-12.8%) | P33 (-12.7%) | P33 (-12.0%) | P20 (-2.9%) | P60 (+2.3%) | – | P60 (+1.3%) | P50 (-4.7%) | P33 (-11.7%) |
| PriceLabs market pctl (room) | | | | | P57 | P62 | P67 | P66 | P71 | P80 | P82 | P64 | P57 | P56 | P60 | P59 | P60 | P63 | P66 | P68 | P62 | P65 | P69 |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (5); handed back); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 24 Dec-25 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | – | – | – | 143.5 | 131.67 | 131.67* | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | – | – | – | – | 200.5 | 196.67 | 196.67* | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.29 (24) | none listed; - | – | – | 238.5 (23 Dec 243.5) | 210 | – | – | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | – | – | – | – | 242.67* | 242.67* | – |
| **Ours 1681417771483132994** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | | – | 134.5 | 185 | 193 | 140 | 143.33 | 136.33 | 132.5 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **238.5** (1) | **210** (1) | **172** (2) | **196.67** (3) | **196.67** (3) | **200.5** (1) |
| **Band median (n)** | | | | | 206 (3) | 172.5 (1) | 238.5 (1) | 210 (1) | 189 (11) | 148.5 (18) | 148 (18) | 184.75 (14) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no stored comps, band only); 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 24 Dec-25 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Room (PriceLabs, Blocked), avg/n | | | | | – | 174.5 | 212.5 | 225.5 | 208 | 216.67 | 215 | 214.5 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) |
| **Band median (n)** | | | | | 172 (3) | 191 (5) | 232.75 (2) | – (0) | 172 (5) | 176.83 (8) | 176.83 (6) | 179 (6) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 24 Dec-25 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - | – | – | – | – | 170.5 | 176.33 (23 Dec 191.33) | 189.67* (23 Dec 204.67) | 203 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; Superhost/Guest fav | – | – | – | – | – | 179 | 179 | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.87 (15) | Paid parking; Superhost | – | – | – | – | 135* | 151.67 | 151.67* | 147.5 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | 191 | – | – | – | 167.5 | 159.67 | 159.67* | 167.5* |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (25) | Free parking; Guest fav | – | – | – | – | 181* | 181 | 181 | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | – | – | – | 122.5* | 115.67 | 116.67 | 125.5 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **191** (1) | **–** (0) | **–** (0) | **–** (0) | **167.5** (5) | **168** (6) | **169.33** (6) | **167.5** (5) |
| **Band median (n)** | | | | | 191 (3) | 175 (3) | – (0) | 217.5 (1) | 141.5 (8) | 159.67 (11) | 179.5 (6) | 147.5 (7) |

Data gaps:
- **Booking.com and Vrbo, all refs: NOT CHECKED**, including whether P12 and 1455's nights are on sale there. No bot-check bypass was tried; Vrbo is not reachable from this session.
- **Market source change:** `get_neighbourhood_data` is gone. Today's daily percentiles (`get_listing_neighborhood_market`) are a different series, so market percentiles and "nights under P25" are not like-for-like with 23 Dec. Our `final_price` per night is not in the new tool, so `prices.csv` room prices are used (P12 24 Dec from `get_listing_prices`).
- **Cancellation policy and listing-page differentiators** (view, balcony, lift, parking, floor): NOT CHECKED today, carried from 25 Oct-15 Nov. P04 comp 1561622457725657732's differentiators were never read. The badge reader may be unreliable (NOT VERIFIED).
- **1455 calendar:** only the searched stays were tested. That 20 Dec-1 Jan is closed rests on search misses (NOT VERIFIED). Whether the 2-3 Jan one-night miss is min stay or closed: NOT VERIFIED.
- **P12 24 Dec on Airbnb:** whether tonight's Airbnb rate took the -12% (the card implies about £265 vs £233 room): NOT VERIFIED.
- **Engine moves:** P04 7 Jan +£23, 21 Feb -£30, 22 Jan -£8: cause NOT CHECKED (no `reason` call).
- **Comps sold or closed** (P04 1601606251010507286 on 29 Dec-2 Jan, 1577633201778145138 on NYE): which one, NOT VERIFIED.
- The 28-day lead-time layer is inferred from cards; the Airbnb/Smoobu rule itself was not read (a-airbnb-rules).
- **Thin samples:** P04 Christmas/NYE comp n 0; P04 16-20 Feb comp n 1 (band n 13 used, labelled); P12 Christmas comp n 0-1 (decisions rest on the band, n 4-7); P09 and P15 n 0-6; P07 band only.
- A not-returned row can be booked, unavailable or min stay; which one is NOT VERIFIED (256 rechecks run).
- Market percentiles for P07, P09 and P15: NOT CHECKED (no call; nothing to sell).
- Supported ranges convert all-in medians to room prices with our own card/room ratio per stay. They are approximate.
