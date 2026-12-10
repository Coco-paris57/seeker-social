# Competitor positioning: WEST + HERTS (D = 2026-12-10)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only. PriceLabs: **9 read calls, one per message**, all returned 200:
1. `get_user_logs` (listing, 8-10 Dec) for 3064856, 3090701, 3547481 and 2999946: **7 entries, all Reyhan, 9 Dec 15:30:47-15:32:10Z** (listed below). These came after yesterday's morning run, so yesterday's report did not see them, and they explain most of today's P13/P20 moves.
2. `get_listing_prices` reason=true, 3547481, 24-26 Dec.
3. `get_listing_prices` reason=true, 3547481, 8-9 Jan.
4. `get_listing_prices` reason=true, 3064856, 9 Jan.
5. `get_neighbourhood_data` (detail) 3064856: 2 BR median **214** (n=114, unchanged).
6. `get_neighbourhood_data` (detail) 3547481: 2 BR median **251** (n=148; 9 Dec 252).
7. `get_neighbourhood_data` (detail) 2999946 (P02): 1 BR median 192 (n=212).
8. `get_neighbourhood_data` (detail) P03 Channex listing: Nearby Listings, all bedroom counts; 3 BR category n=29, median 427.
9. `get_listing_prices` reason=true, 3064856, 15 Dec.

**Reyhan's edits, 9 Dec 15:30-15:32Z (get_user_logs):**
| Time (Z) | Listing | Dates | DSO | Min stay | Previous (from 9 Dec breakdowns) |
|---|---|---|---|---|---|
| 15:30:47 | 3064856 + 3090701 (copied from parent) | 13-18 Dec | **+1%** | 2 | +3% (15 Dec breakdown 9 Dec) |
| 15:30:54 | 3064856 + 3090701 (copied) | 2-31 Jan | **-5%** | 3 | -2% (7 Jan breakdown 9 Dec) |
| 15:31:02 | 3064856 + 3090701 (copied) | 1-28 Feb | **-5%** | - | NOT CHECKED (Feb prices fell ~3%, consistent with -2% -> -5%) |
| 15:32:10 | 3547481 (P20) | 1-31 Jan | **-5%** | 3 | -2% (10 Jan breakdown 9 Dec) |
These saves also explain the P13/P20 push time (9 Dec ~15:31-15:32Z = `last_refreshed_at` 15:31:25Z / 15:32:29Z). They are Reyhan's edits, not standing decisions, so I list them as **confirm or revert** with the comp evidence below; I propose nothing new on top.

**Market did not move.** Market P50, 9 -> 10 Dec, moved at most **±1.5%** (P13), **±3.1%** (P20, 26 Jan only), ±1.1% (P02), ±1.5% (P03) on every date to 31 Jan.

**OTAs:**
- **Airbnb:** listing pages for all 26 ids fetched **2026-12-10 07:07-07:07:50Z** (all HTTP 200), plus 16 candidate pages 07:07:55-07:08:33Z for the P13 replacement. Searches ran **07:09:16-07:15:49Z** with the same scripts, search boxes and 4-adult search parameter as 18 Nov-9 Dec; 0 failed requests. Default stays today (Thursday): **11-13 Dec** (next Fri-Sun), **15-17 Dec** (Tue-Thu) and **9-11 Jan** (30 days out). Kept every 9 Dec stay that has not started; added 26-27 Dec, 8-10 Jan, 9-12 Jan, 28-31 Jan (P13) and 11-18 Dec, 24-26 Dec, 8-11 Jan (P20).
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 15-17 Dec, 4-adult parameter) at 07:10:57Z returned the AWS WAF challenge (HTTP 202). Not retried, not bypassed.

**Method** (unchanged): price = Airbnb all-in total / nights after any offer shown; **includes the £150 cleaning** and any Airbnb guest fee; taxes not shown separately. Line = comp median x (1 + `quality_premium`). P13: `quality_premium(4.36, 4.74)` and `(4.31, 4.74)` = **-0.15** (cap). P20: the tool gives +0.078 (5.0 vs 4.805); I keep the judgement line x0.85 because 4 reviews prove little. `recommend` inputs (kpi_pack 10 Dec `pricelabs_occ_next_30_incl_blocks` / `market_occ_30`): **P13 50% vs 45%** (lead +5 pts), **P20 63% vs 36%** (lead +27 pts). Airbnb factor = (total - £150) / sum of **today's** PriceLabs `price`: **0.765-0.767** at 28 days or less, 0.810-0.813 on 5-night stays and 5-8/6-9 Jan, 0.853-0.857 straddling day 28, **0.900-0.902** beyond. It fits today's `price`, so **Reyhan's 9 Dec 15:30Z edits are live on Airbnb**.
- **Correction:** yesterday's "wider 2-bed sample" medians in the tables included our own listing when it was returned (comps.csv `:wide` rows never did). From today the wider figures exclude ours. Material only on P20 26 Dec (9 Dec: 465.00 n=16 incl. ours; 395.00 n=15 excl. ours).

**Comp sets: same ids as 18 Nov-9 Dec, with ONE replacement.** P13 comp **1761224847419174970 still shows `personCapacity` 4 today** (second day; P13 sleeps 6, rule ±1). As flagged yesterday, I replaced it with **18518346** (sleeps 5, 2 bed, 0.89 km, 4.64 from 129 reviews, Superhost, patio; returned on 16 of 30 stays yesterday). Candidates checked first and rejected (sleeps 4): 1134852333471640679, 768687314653233392, 1268702815422544087, 736995810762857268, 913647446625291638, 1032370704290378624, 15371045, 1102130919093738499, 1394972976596679830, 1125197096731630886, 1010921312360806163, 1427356510827612998, 1478174281612395963, 574959; 1296326734823651681 sleeps 6 but has 4 reviews. 1761224847419174970 is still active, so it was replaced for the sleeps rule, not for inactivity. **The new comp is pricey (£295-£348 most stays, £522 on 24-27 Dec), so it lifts medians where it is returned**; for the trend I also show the same-10 median (yesterday's ids minus 1761224847419174970). All 23 comps are active (each priced on 5-26 stays today).

**Ratings and reviews** (listing pages 10 Dec): no comp changed. **Ours: P20 5.0 from 3 -> 4 reviews.** 3090701 4.36 (11), 3064856 4.31 (13). Comp medians: P13 **4.74 / 15** (with 18518346), P20 **4.80 / 18**. Review gap: 3090701 **-4**, 3064856 **-2**, P20 **-14**.

**P20 Airbnb capacity: still 6 (22nd day).** Our page shows `personCapacity` **6** at 07:07Z; policy `listing_facts.P20` max 4. It stays **confirm or revert** for Corentin; nothing proposed. Searches use the 4-adult parameter and comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 9 Dec (Airbnb):**
- **P13:** 111 comp pairs. **1205241472054931937 (lift/panoramic, 5.0) cut 25-26% on every 15-20 Dec stay** (15-17 Dec £378.50 -> £283.50; 15-18 / 16-19 / 17-20 Dec £363.67 -> £268.67) and left 7-10, 8-10 and 14-17 Jan. **The plain comp 1014671215040555613 cut Christmas for the fifth day: 23-25 Dec £235.00 -> £208.00 (-11.5%), 24-27 Dec £242.67 -> £223.33 (-8.0%).** 1435433076956934058 -6.0% to +5.7%; 1568189670839493789 +3.3% on 8-10 Jan; 1436773605049626293 not returned on 18-21 Dec (was £236); everything else 0%. **Ours: 13-18 Dec stays -1.0% to -1.8% (both twins; Reyhan +3% -> +1%); 19-22 Dec 0%; January -2.0% to -6.6%** (Reyhan -2% -> -5%; 5-8 / 6-9 / 7-10 Jan -6.0% to -6.6% because they also cross day 28).
- **P20:** 182 pairs, all within ±10.8%: 27538942 +10.8% and 51380799 +10.6% on 16-19 Dec; 1516006875488990547 (Thames view) -4.3% to -6.5% on 14-17 / 20-23 Dec / 3-7 Jan; 1316210326145130709 +3.3% on 7-10 Jan; the rest 0%. **Ours: December -1.2% to -1.7%; 26 Dec £594 -> £580 (-2.4%); January -1.6% to -6.7%** (Reyhan -2% -> -5%).

**Rows written:** appended **2,763 rows** to `data/snapshots/2026-12-10/comps.csv` under `flock` on `.comps.csv.lock`. The file did not exist, so `append.py` first copied 9 Dec's file forward under the same lock (92,409 lines); it now has 95,172 lines. Breakdown: kept comps P13 341 (11 x 31 stays) and P20 324 (12 x 27); ours `P13:ours` 62 and `P20:ours` 27; wider sample `P13:wide` 967 and `P20:wide` 1,042. 18518346 rows carry "REPLACEMENT from 10 Dec for 1761224847419174970" in `source`. A blank price with "NOT RETURNED" means the comp was not returned for that stay. Also appended **63 rows** (our Airbnb displayed prices) to `channel_checks.csv` under `.channel_checks.csv.lock` (now 1,763 lines). Filter `source` on "comp-west", "checked 2026-12-10" and "stay <ci> to <co>". "adults 4" is the search parameter, not a reservation guest count.

**Recompute check:** `snapshot.load('2026-12-10')` + `positioning.comp_summary`, filtered on stay, matches the tables:
- P13 15-17 Dec (3064856 £215.50): n=7, median 207.00, P57, +4.1%.
- P13 16-19 Dec (£197.00): n=6, median 234.00, P33, -15.8%.
- P13 7-10 Jan (£198.00): n=8, median 216.67, P38, -8.6%.
- P13 9-12 Jan (£203.33): n=9, median 208.67, P44, -2.6%.
- P20 14-18 Dec (£251.00): n=8, median 275.50, P25, -8.9%.
- P20 8-11 Jan (£240.33): n=12, median 269.33, P33, -10.8%.
- P20 31 Jan-7 Feb (booked, £139.34): n=11, median 254.00, P0, -45.1%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-10 07:09-07:16Z)
- Blank = comp not returned for that stay (booked or min stay). "Not returned" for us = booked/blocked, min stay not met, or unbookable.
- Strikethroughs are Airbnb's own display; cause NOT CHECKED. Cleaning INCLUDED in every cell.
- Platform Airbnb; check date 2026-12-10. P13 box centre 51.50882, -0.23425; P20 51.49601, -0.01586. Exact per-stay check times are in `source`.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 9 Jan-11 Jan | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 21 Dec-23 Dec | 14 Dec-19 Dec | 22 Dec-24 Dec | 23 Dec-25 Dec | 24 Dec-27 Dec | 26 Dec-27 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-10 Jan | 9 Jan-12 Jan | 3 Jan-8 Jan | 14 Jan-17 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (129) | Patio; Superhost; NEW 10 Dec (replaces 1761224847419174970, sleeps 4) |  |  |  |  | 312.33 | 312.33 | 312.33 | 322 | 331.33 |  | 340.67 |  | 340.67 |  |  | 295.4 |  |  | 521.67 |  | 347.67 | 347.67 | 347.67 | 347.67 | 347.67 |  | 347.67 | 325 | 347.67 | 347.67 | 347.67 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | Paid parking; Guest favourite; free cancellation |  | 207 | 244 | 207 | 198.67 | 198.67 | 198.67 | 199.33 |  |  |  |  |  |  |  | 192.4 |  |  |  |  | 235.67 | 235.67 | 235.67 | 235.67 | 235.67 | 244 | 235.67 | 229 | 235.67 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  |  | 206 |  |  |  |  | 189 |  |  |  |  |  |  |  |  |  |  |  |  | 188.67 | 188.67 | 188.67 | 188.67 |  |  | 188.67 | 174.8 |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 239 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 230 | 230 | 230 | 230 | 224.67 | 247 | 214 | 210 | 225.33 | 229.67 | 234 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 182.67 | 184.33 | 186.67 | 196.33 |  | 185 | 168.2 | 201 | 206.67 | 205.67 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  | 162.5 | 161 |  |  | 151.67 |  |  |  |  |  |  |  | 162.5 | 162.5 |  | 162.5 |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 159.33 | 179 | 145.33 | 133 | 154.67 |  | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | none listed |  | 202 | 233.5 |  |  |  | 177 | 177 | 178.67 | 205 | 178.67 | 205 | 178.67 | 202 | 202 |  | 202.5 | 208 | 223.33 |  | 208.67 | 208.67 | 208.67 | 208.67 | 208.67 | 233.5 | 208.67 | 188.4 | 208.67 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5.0 (10) | Lift; skyline view |  | 431 | 442 |  |  |  | 416.67 | 422 | 404 | 423 |  |  |  |  |  |  |  |  |  |  | 444.67 | 444.67 | 444.67 | 450.67 | 447.67 | 463.5 | 425 | 433.2 | 430.33 | 430.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 258 |  | 234.5 | 230.33 | 246 | 254 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5.0 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  | 283.5 |  |  |  |  | 268.67 | 268.67 | 268.67 | 283.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 316.67 | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.73 (15) | Paid parking; garden |  | 162.5 | 167.5 |  |  | 151.67 |  |  |  |  |  |  |  | 162.5 | 162.5 |  | 162.5 |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 151.67 | 133 | 161.67 |  | 161.67 |
| **Comp median (n)** | | | 4.74 (15) | | - (0) | **207.00** (7) | **233.50** (7) | **220.75** (2) | **230.33** (3) | **198.67** (5) | **261.33** (6) | **234.00** (6) | **300.00** (4) | **283.50** (3) | **259.67** (2) | **205.00** (1) | **259.67** (2) | **162.50** (3) | **162.50** (3) | **243.90** (2) | **162.50** (3) | **208.00** (1) | **372.50** (2) | - (0) | **219.33** (8) | **208.67** (9) | **208.67** (9) | **208.67** (9) | **216.67** (8) | **238.75** (6) | **208.67** (9) | **188.40** (9) | **217.00** (8) | **235.67** (7) | **234.00** (9) |
| Wider 2-bed sample median (n) | | | | | 284.25 (16) | 228.00 (43) | 220.00 (49) | 250.00 (36) | 236.67 (37) | 214.00 (43) | 231.50 (40) | 241.00 (41) | 255.67 (29) | 300.00 (19) | 264.33 (29) | 293.75 (14) | 280.83 (30) | 250.00 (25) | 254.50 (29) | 242.20 (39) | 259.50 (25) | 306.00 (19) | 293.50 (24) | 451.50 (4) | 224.67 (48) | 216.33 (43) | 217.83 (46) | 209.00 (42) | 230.83 (46) | 243.00 (45) | 210.17 (42) | 206.00 (37) | 211.83 (44) | 223.67 (45) | 220.17 (46) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | **226.50** | not returned | **232.50** (strike £520 -> £465) | **205.33** | **202.33** | **203.00** | **208.33** | **218.33** | **249.00** | **222.67** | **251.00** | **226.00** | **248.50** | not returned | **195.20** (strike £1,068 -> £976) | not returned | not returned | not returned | not returned | **207.33** (strike £705 -> £622) | **207.33** | **206.33** (strike £702 -> £619) | **215.00** (strike £699 -> £645) | **214.33** | not returned | **200.67** | **195.80** (strike £1,071 -> £979) | **206.00** | **212.00** | **213.67** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | **215.50** (strike £481 -> £431) | not returned | **220.50** | **193.67** | **191.33** | **192.33** (strike £652 -> £577) | **197.00** (strike £669 -> £591) | **206.00** (strike £700 -> £618) | **236.50** | **210.00** | **238.00** | **213.00** (strike £726 -> £639) | **236.00** (strike £528 -> £472) | not returned | **183.40** (strike £1,002 -> £917) | not returned | not returned | not returned | not returned | **177.67** (strike £600 -> £533) | **177.67** (strike £600 -> £533) | **177.00** (strike £599 -> £531) | **188.00** | **198.00** | not returned | **203.33** | **164.80** (strike £898 -> £824) | **209.33** | **215.67** | **217.33** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 9 Jan-11 Jan | 11 Dec-18 Dec | 14 Dec-17 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-19 Dec | 14 Dec-19 Dec | 20 Dec-23 Dec | 23 Dec-25 Dec | 24 Dec-26 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 27 Dec-29 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-11 Jan | 8 Jan-13 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan | 31 Jan-7 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 254 | 281 | 279 | 281 | 281 |  | 277.8 | 281 |  |  |  | 290.25 |  | 281 | 281 | 281 | 281 | 281 | 281 | 277.8 | 281 | 281 | 281 | 254 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation | 317 |  | 288.5 |  |  |  |  |  |  |  |  |  | 321.5 |  |  |  | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 233 | 257.67 | 257.67 | 257.67 | 202.86 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  | 353 | 304.5 |  |  |  |  |  |  |  |  | 403.5 |  |  |  | 403.5 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 286.6 | 294.67 | 294.67 | 294.67 | 322.29 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.85 (59) | Lift; 2 bath |  |  |  | 257 | 273.33 | 272 | 283.33 | 300.67 |  | 274.6 | 305 |  |  |  |  |  | 318.67 | 314.67 | 309.67 | 305.33 | 296.33 | 285.67 | 267.2 | 278 | 290.33 | 290.33 | 275.14 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.60 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 377 | 424 | 421.5 | 424 | 424 |  | 420 | 382.67 |  |  |  | 380.25 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 378.6 | 382.67 | 382.67 | 382.67 | 339.71 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  | 272 | 232 |  | 272 | 272 | 272 | 278.33 | 281.5 | 275.8 | 287.33 | 280.5 |  |  |  |  | 212 | 212 | 212 | 218.67 | 225.33 | 232 | 232 | 232 | 239.67 | 232 | 231.43 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 244.5 | 247 |  | 224.33 | 214.5 | 224.33 |  |  |  | 206 | 253.5 | 292.5 |  |  | 281.5 |  | 227 | 227 | 227 | 227 | 227 | 211.2 | 227 |  | 227 | 233.57 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 325.43 | 368.67 | 365.25 | 368.67 | 368.67 |  | 363.2 | 333.33 |  |  |  | 329.75 |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 327.8 | 333.33 | 333.33 | 333.33 | 293.43 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 208.33 | 209 | 209 | 206.33 | 208.67 | 206.67 | 200.8 | 200.33 |  | 209.33 | 199.86 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  | 190 | 181 |  | 176 |  |  |  |  |  | 215 | 237 | 227.5 |  |  |  | 174.67 | 174.67 | 174.67 | 174.67 | 172.33 | 170 | 159 | 168.67 | 170.67 | 172 |  |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 227 | 264 |  | 212.67 | 205.75 | 212.67 |  |  |  | 194.33 |  |  |  |  |  | 250 | 250 | 250 | 250 | 250 | 250 | 238.4 | 250 | 250 | 250 | 222.43 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Guest favourite | 310 | 326 | 335 | 276.29 | 306 | 296 | 306 | 309 | 330.5 | 291.8 | 348.67 | 390 | 390 |  | 360 | 390 | 298.33 | 290 | 290 | 298.33 | 306.67 | 315 | 289 | 298.33 | 306.67 | 290 | 277.86 |
| **Comp median (n)** | | | 4.80 (18.0) | | **313.50** (2) | **258.25** (6) | **264.00** (7) | **276.29** (5) | **273.33** (9) | **275.50** (8) | **282.17** (8) | **304.83** (6) | **306.00** (2) | **284.80** (6) | **287.33** (9) | **280.50** (5) | **307.00** (4) | - (0) | **344.88** (4) | **390.00** (3) | **281.00** (11) | **269.33** (12) | **269.33** (12) | **269.33** (12) | **269.33** (12) | **269.33** (12) | **252.80** (12) | **267.83** (12) | **285.67** (10) | **269.33** (12) | **254.00** (11) |
| Wider 2-bed sample median (n) | | | | | 395.00 (25) | 276.00 (46) | 290.75 (48) | 332.50 (32) | 267.33 (50) | 268.00 (52) | 267.83 (48) | 302.17 (52) | 314.00 (39) | 292.00 (53) | 305.67 (43) | 367.00 (37) | 392.50 (32) | 380.00 (14) | 401.25 (32) | 392.50 (30) | 235.17 (48) | 222.00 (55) | 229.83 (50) | 232.33 (45) | 242.00 (51) | 244.67 (53) | 232.20 (54) | 236.67 (48) | 254.83 (54) | 231.50 (46) | 214.71 (51) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5.0 (4)** | | 6 | | | not returned | not returned | not returned | not returned | **255.67** | **251.00** (strike £1,155 -> £1,004) | **266.00** (strike £912 -> £798) | **278.67** | **318.00** | **250.60** (strike £1,447 -> £1,253) | not returned | not returned | not returned | **580.00** (strike £656 -> £580) | not returned | not returned | **238.67** | **237.33** | **232.33** | **240.00** | **241.00** | **240.33** (strike £803 -> £721) | **219.80** (strike £1,244 -> £1,099) | **234.00** (strike £804 -> £702) | **242.00** (strike £830 -> £726) | **242.33** (strike £843 -> £727) | not returned |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight, and why: Reyhan's two DSO saves (no engine step above 3.5%)
PriceLabs `price`, 9 Dec -> 10 Dec (raw price files). No night moved more than 5% on either twin.
| Nights | 3064856 | 3090701 | Cause | Status |
|---|---|---|---|---|
| 11-12 Dec | 218/221 (0%) | 236/238 (0%) | - | 3090701 Booked (Airbnb 10-13 Dec) / 3064856 Blocked |
| **13-18 Dec** | 197/191/186/188/194/206 -> **193/187/183/184/190/202** (-1.6% to -2.1%) | 213/206/201/202/210/222 -> 209/202/197/198/205/217 (-1.9% to -2.4%) | **DSO +3% -> +1%** (Reyhan 15:30:47Z) | open, min 2 |
| 19-21 Dec | 219/206/214 (0%) | 237/222/231 (0%) | - | open, min 2 |
| 22 Dec-1 Jan | 0% (24 Dec 202, 25 Dec 214, 26 Dec 217) | 0% to +0.3% | - | sold (Booking.com 22-27 Dec on 3064856; Airbnb 27 Dec-3 Jan on 3090701) |
| **2 Jan-7 Feb** | -2.0% to -3.5% (**9 Jan 181 -> 175**, 3-7 Jan 171/172/172/171/170 -> 166/167/167/166/165) | -2.7% to -3.4% (8 Jan 210 -> 203, 9 Jan 177 -> 172) | **DSO -2% -> -5%** (Jan, 15:30:54Z) and Feb -5% (15:31:02Z) | open, min 3-4 |

**Breakdowns (reason=true, today):**
- **3064856, 15 Dec (183):** base 270 x seasonality -1% x demand -9% = 244 -> OBA **-20%** (unchanged) -> 195 -> booking recency **-7%** (custom, unchanged) -> 181 -> **DSO +1%** -> **183** (9 Dec: DSO +3% -> 186).
- **3064856, 9 Jan (175):** 270 x seasonality -18% x demand -2% = 217 -> OBA **-15%** -> 185 -> **DSO -5%** -> **175**. No booking-recency factor on this night. 181 -> 175 is the DSO change alone (185 x 0.98 = 181).
- 3090701 was not broken down. Its moves equal the parent's DSO change (copied from parent).

### Market position by period (PriceLabs `price` today vs Nearby Listings 2 BR, n=114)
| Period | Market P50 avg (occ) | 3064856 avg (9 Dec) / vs P50 / band | 3090701 avg (9 Dec) / vs P50 / band | Status |
|---|---|---|---|---|
| 11-12 Dec | 229.5 (68%) | 219.5 (219.5) / -4.4% / P25-P50 | 237.0 (237.0) / +3.3% / P50-P75 | sold |
| 13-21 Dec | 229.6 (46%) | 197.6 (200.1) / **-13.9%** / P25-P50 | 213.1 (216.0) / -7.2% / P25-P50 | open |
| 22-23 Dec | 253.5 (58%) | 208.0 (208.0) / -17.9% / P25-P50 | 224.5 (224.5) / -11.4% / P25-P50 | sold |
| 24-26 Dec | 272.0 (61%) | 211.0 (211.0) / -22.4% / 24 Dec below P25 | 249.7 (249.7) / -8.2% / P25-P50 | sold |
| 27 Dec-2 Jan | 283.6 (60%) | 239.9 (240.9) / -15.4% | 295.4 (296.4) / +4.2% | sold |
| 3-7 Jan | 198.6 (22%) | 166.2 (171.2) / **-16.3%** / P25-P50 | 204.6 (211.0) / +3.0% / P50-P75 | open |
| 8-31 Jan | 198.2 (14%) | 178.2 (183.8) / -10.1% / P25-P50 | 175.6 (181.2) / -11.4% / P25-P75 | open |
- **9 Jan (30-day boundary):** 3064856 **175** vs market P25 160 / **P50 200** / P75 256: **P25-P50, -12.5%**. 3090701 172: -14.0%.

### 11-13 Dec: sold; numbers only
- **Booked:** 3090701 Airbnb 10-13 Dec (confirmed, made 15 Nov); 3064856 Blocked (linked twin).
- **Airbnb:** like-for-like **n=0** on 11-13 Dec (second day); wider 2-bed sample **n=16, median £284.25**. Ours not returned (booked).
- **Percentile, PriceLabs only:** 3064856 219.5 = P25-P50, -4.4% vs market P50 229.5; 3090701 237.0 = P50-P75, +3.3% (68% market occupancy).
- **Supported: no action (0%).** One-line reason: sold; the price only matters if it cancels.

### Default stays
| Default stay | Ours | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| 11-13 Dec (Fri-Sun) | booked (3090701) / blocked twin | none returned (0) | (16, 284.25) |
| **15-17 Dec (Tue-Thu)** | **3064856 £215.50 (strike £481 -> £431): P57, +4.1%; 3090701 £226.50: P57, +9.4%** | **207.00 (7)** (18518346 not returned) | (43, 228.00): P35 / P44 |
| 9-11 Jan (30 days out) | not returned: min 3 (PriceLabs 175/166; 172/163) | **233.50 (7)** | (49, 220.00) |

### 13-22 Dec: hold (0%), range 0% to +3%. Reyhan's +3% -> +1% is within the supported range; reverting it is also supported
| Stay | Ours 3064856 / 3090701 (9 Dec) | Comp median (n) [same-10 median (n)] | Pctl / vs median: 3064856; 3090701 | 3064856 vs line x0.85 | Wider pctl 3064856 / 3090701 (n, median) | PL avg 3064856 vs mkt P50 (occ) | `recommend` 3064856 |
|---|---|---|---|---|---|---|---|
| 13-15 Dec | 220.50 / 232.50 (223.50 / 235.50) | 220.75 (2) [same] | P50 -0.1%; P50 +5.3% | +17.5% | P22 / P42 (36, 250.00) | 190.0 vs 210.5 (44%) | hold |
| **13-16 Dec** | **193.67 / 205.33** (196.67 / 208.33) | 230.33 (3) [214.50 (2)] | **P0 -15.9%**; P33 -10.9% | -1.1% | P14 / P22 (37, 236.67) | 187.7 vs 211.7 (41%) | raise +5% |
| **14-17 Dec** | **191.33 / 202.33** (194.33 / 205.33) | 198.67 (5) [175.17 (4)] | **P40 -3.7%**; P60 +1.8% | +13.3% | P26 / P42 (43, 214.00) | 184.7 vs 213.3 (35%) | raise +5% |
| **15-17 Dec (default)** | **215.50 / 226.50** (218.50 / 229.50) | **207.00 (7)** [same] | **P57 +4.1%**; P57 +9.4% | +22.5% | P35 / P44 (43, 228.00) | 183.5 vs 216.0 (33%) | hold |
| 15-18 Dec | 192.33 / 203.00 (195.00 / 206.33) | 261.33 (6) [254.00 (5); 2 lift/skyline comps] | P17 -26.4%; P33 -22.3% | -13.4% | P15 / P30 (40, 231.50) | 185.7 vs 219.3 (36%) | raise +5% |
| **16-19 Dec** | **197.00 / 208.33** (200.00 / 212.00) | 234.00 (6) [199.33 (5)] | **P33 -15.8%**; P50 -11.0% | -1.0% | P7 / P22 (41, 241.00) | 192.0 vs 227.7 (41%) | raise +5% |
| 14-19 Dec (5 n) | 183.40 / 195.20 (186.40 / 198.80) | 243.90 (2) [192.40 (1)] | P0 -24.8%; P50 -20.0% | -11.5% | P3 / P15 (39, 242.20) | 189.2 vs 221.0 (39%) | raise +5% |
| 17-20 Dec | 206.00 / 218.33 (208.00 / 220.67) | 300.00 (4; skewed) [268.67 (3)] | P25; P25 | skewed | P7 / P14 (29, 255.67) | 203.7 vs 238.3 (49%) | raise +5% |
| 18-20 Dec | 236.50 / 249.00 (238.00 / 251.00) | 283.50 (3; skewed) | P33; P33 | skewed | P5 / P21 (19, 300.00) | 210.5 vs 244.5 (54%) | raise +5% |
| 18-21 Dec | 210.00 / 222.67 (211.00 / 223.67) | 259.67 (2) [178.67 (1)] | P50 -19.1%; P50 -14.2% | -4.9% | P7 / P17 (29, 264.33) | 209.0 vs 245.7 (55%) | hold |
| 19-21 Dec (min 2) | 238.00 / 251.00 (same) | 205.00 (1) | P100 +16.1%; P100 +22.4% | +36.6% | P7 / P29 (14, 293.75) | 212.5 vs 249.0 (57%) | hold |
| 19-22 Dec | 213.00 / 226.00 (same) | 259.67 (2) [178.67 (1)] | P50 -18.0%; P50 -13.0% | -3.5% | P7 / P17 (30, 280.83) | 213.0 vs 249.3 (56%) | hold |
| 20-22 Dec | 236.00 / 248.50 (same) | 162.50 (3) | P100 +45.2%; P100 +52.9% | +70.9% | P32 / P48 (25, 250.00) | 210.0 vs 249.0 (55%) | hold |

**What the evidence supports:**
- **3064856 on the clean 13-19 Dec stays (n of 3 or more): P0-P57, -26.4% to +4.1%, median of the five stays -15.8%** with the new comp in the set (same-10 basis: -24.3% to +9.2%, median -1.2%, i.e. about where it was yesterday less Reyhan's 2%). It is within about 1% of the x0.85 line or above it on every stay except 15-18 Dec (-13.4%), where two lift/skyline comps and 18518346 skew the median. 3090701 sits at P33-P60, -22.3% to +9.4%.
- **Supported: hold (0%), range 0% to +3%.** Reyhan's DSO +3% -> +1% on 13-18 Dec (Airbnb -1.0% to -1.8%) falls inside the range I supported yesterday (-3% to +3%), so the comps do not require reverting it. Reverting to +3% is supported too: 3064856 is at or below the median on 4 of 5 clean stays, and the comps held or rose except 1205241472054931937 (-25%). **Confirm or revert**; no new proposal.
- `recommend` gives raise +5% where 3064856 is under P50. With a 0.43-star gap and a 15-review median against our 13, I do not support +5% on top.
- **18-22 Dec: hold (0%).** Thin (n=1-3); 3064856 sits -18% to +45% depending on which 1-3 comps are free, and P5-P32 of the wider set.
- **One-line reason:** we sit between the like-for-like median and the x0.85 quality line, so neither a cut nor a rise beyond restoring the 2% has comp support.

**t-p13-recency-0512 (closed 9 Dec as done by the engine): still done; no change.** 3064856's 15 Dec breakdown still shows OBA -20% (equal to the twin) plus its own booking-recency -7%. The twins are now 183 vs 197 on 15 Dec (gap 7.1%; 9 Dec 186 vs 201, 7.5%). Reyhan's +1% applies to both, so the gap and the twin rule are unaffected.

### 24-27 Dec and 26-27 Dec: sold; numbers only
- **Booked:** Booking.com 22-27 Dec on 3064856 (confirmed, made 16 Nov, £840.75); Airbnb 27 Dec-3 Jan on 3090701 (made 26 Oct). Linked twin blocked on both.
- **26-27 Dec (1 night):** like-for-like **n=0**; wider 2-bed sample n=4, median £451.50 (£229-£675). PriceLabs 3064856 217 = **-23.6% vs market P50 284**; 3090701 267 = -6.0% (64% market occupancy).
- **24-27 Dec:** n=2: 1014671215040555613 **£223.33** (-8.0% vs 9 Dec) and the new 18518346 £521.67 (median £372.50); wider n=24, median £293.50. Market: 24 Dec P50 263 -> 3064856 202 below P25.
- **Supported: no action (0%).** One-line reason: every night 22 Dec-2 Jan is sold on one twin or the other, so prices there change nothing we earn.

### January (a-p13-base-0312: base 270 vs recommended 250): hold today's level. Base 250 is now supported only as a swap for Reyhan's new -5%, not on top of it
| Stay | Ours 3064856 / 3090701 (9 Dec) | Comp median (n) [same-10] | Pctl / vs median: 3064856; 3090701 | vs line x0.85 (3064856; 3090701) | Wider pctl (n, median) | PL avg 3064856 / 3090701 vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| 9-11 Jan (default) | not returned (min 3) | 233.50 (7) | | | (49, 220.00) | 170.5 / 167.5 vs 200.5 (14%) |
| 8-10 Jan | not returned (min 3) | 238.75 (6) | | | (45, 243.00) | 176.5 / 187.5 vs 201.0 (17%) |
| 3-6 Jan | **177.67** / 207.33 (181.33 / 212.00) | 219.33 (8) [208.67 (7)] | **P25 -19.0%**; P38 -5.5% | -4.7%; +11.2% | P23 / P35 (48, 224.67) | 166.7 / 205.3 vs 198.7 (23%) |
| 4-7 Jan | **177.67** / 207.33 (181.33 / 212.00) | 208.67 (9) [198.67 (8)] | **P22 -14.9%**; P44 -0.6% | +0.2%; +16.9% | P30 / P44 (43, 216.33) | 166.7 / 205.3 vs 198.0 (22%) |
| 5-8 Jan | 177.00 / 206.33 (188.67 / 221.00) | 208.67 (9) [198.67 (8)] | P22 -15.2%; P44 -1.1% | -0.2%; +16.3% | P33 / P43 (46, 217.83) | 166.0 / 204.3 vs 198.3 (22%) |
| 6-9 Jan | 188.00 / 215.00 (200.00 / 230.00) | 208.67 (9) [198.67 (8)] | P33 -9.9%; P56 +3.0% | +6.0%; +21.2% | P36 / P55 (42, 209.00) | 169.7 / 203.3 vs 199.7 (20%) |
| **7-10 Jan** | **198.00 / 214.33** (210.67 / 229.33) | 216.67 (8) [208.67 (7)] | **P38 -8.6%; P50 -1.1%** | +7.5%; +16.4% | P28 / P43 (46, 230.83) | 172.7 / 192.7 vs 200.3 (18%) |
| **9-12 Jan (new)** | **203.33 / 200.67** | 208.67 (9) [198.67 (8)] | **P44 -2.6%; P44 -3.8%** | +14.6%; +13.1% | P48 / P48 (42, 210.17) | 170.3 / 167.3 vs 200.0 (13%) |
| 3-8 Jan (5 n) | 164.80 / 195.80 (168.80 / 201.00) | 188.40 (9) [181.60 (8)] | P22 -12.5%; P56 +3.9% | +2.9%; +22.3% | P30 / P43 (37, 206.00) | 166.2 / 204.6 vs 198.6 (22%) |
| 14-17 Jan | 209.33 / 206.00 (214.67 / 211.00) | 217.00 (8) [208.67 (7)] | P50 -3.5%; P38 -5.1% | +13.5%; +11.7% | P45 / P43 (44, 211.83) | 177.0 / 173.0 vs 201.0 (13%) |
| 21-24 Jan | 215.67 / 212.00 (221.00 / 217.33) | 235.67 (7) [232.67 (6)] | P29 -8.5%; P29 -10.0% | +7.7%; +5.8% | P42 / P40 (45, 223.67) | 184.0 / 180.0 vs 195.7 (13%) |
| 28-31 Jan (new) | 217.33 / 213.67 | 234.00 (9) [221.33 (8)] | P44 -7.1%; P44 -8.7% | +9.3%; +7.4% | P50 / P43 (46, 220.17) | 185.7 / 181.7 vs 200.7 (14%) |

- **Today (base 270, DSO -5%):** 3064856 **P22-P50, -19.0% to -2.6%, centre about -9%**; 3090701 **P29-P56, -10.0% to +3.9%, centre about -3%**; the flat about -6% (same-10 basis: 3064856 about -5%, 3090701 about +1%). 3090701 is above the x0.85 line on every stay; 3064856 is under it on 3-6 Jan (-4.7%) and 5-8 Jan (-0.2%). Market occupancy 13-23%; comps unchanged overnight except the lift comp leaving three stays.
- **What changed since yesterday:** on 9 Dec the evidence supported base 250, mainly for 3090701 (then about +7%; about +1% at 250). Reyhan's -2% -> -5% has since taken January about 3% lower on both, and 3090701 is now about -3% (same-10 about +1%), i.e. where base 250 was estimated to put it.
- **Supported: hold January at today's level (0%, range -3% to 0%).** For **a-p13-base-0312**, base 250 is supported only as a **swap**: base 250 with the January DSO back to 0% is about 2.5% under today (250 / (270 x 0.95) = 0.975), flat about -8%. **Base 250 on top of the -5% DSO** is about -7.4% further: 3064856 about -16%, under its x0.85 line on 3-8 Jan, and not supported. Both the base (Reyhan 2 Dec) and the -5% (Reyhan 9 Dec) stay **confirm or revert**. If base goes to 250, scale the December DSOs x 270/250 as before.
- **One-line reason:** with a 0.38-0.43-star gap and 13-23% market occupancy, the flat about 6% under the like-for-like median is the supported spot, and today's prices already sit there.
- Note: from 9 Jan the lower-rated 3064856 (4.31) is priced 1-2% above 3090701 (4.36) on Airbnb (9-12 Jan £203.33 vs £200.67; 28-31 Jan £217.33 vs £213.67). This is consistent with the twin rule (prices differ) and is noted only.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 4 reviews; Airbnb capacity 6)

**Edits:** Reyhan **1-31 Jan DSO -2% -> -5%, min 3** (9 Dec 15:32:10Z). Base 330, min 180, max 1800 unchanged. PriceLabs `price`, 9 Dec -> 10 Dec: 11-18 Dec -0.3% to -3.0% (14-18 Dec 277/276/269/316/329 -> **270/275/261/310/325**; no December edit in the log; cause NOT CHECKED); **24 Dec 323 -> 304**; **26 Dec 580 -> 562**; 3-7 Jan -2.3% to -3.9%; **8 Jan 218 -> 233 (+6.9%)**; 9-30 Jan -3.2% to -5.2%; 7 Feb 266 -> 241.

**Breakdowns (reason=true, today):**
- **24 Dec (304, booked):** 330 x seasonality -2% x demand +4% = 337 -> OBA -5% -> 320 -> DSO -5% -> **304** (uncustomised 367). Booked (Airbnb 19-26 Dec, made 6 Nov, £1,428): no revenue effect. The 9 Dec breakdown of 24 Dec was not pulled, so which factor moved is NOT CHECKED.
- **26 Dec (562, open, min 1):** 330 x seasonality -4% x demand +11% = 351 -> **orphan-day factor -20%** -> 281 -> OBA 0% -> **DSO +100%** -> **562** (uncustomised 342). 9 Dec's 580 is consistent with 290 x 2 (inference; 9 Dec breakdown not pulled). The DSO +100% / min 1 is Reyhan's; it stays **confirm or revert**.
- **8 Jan (233):** 330 x seasonality -23% x demand -3% = 246 -> **OBA 0%** -> DSO -5% -> **233**. **9 Jan (208):** 243 -> **OBA -10%** -> 219 -> DSO -5% -> 208. So 8 Jan's +6.9% is the OBA dropping out at 29 days (-10% -> 0%), partly offset by the new -5% (9 Dec 218 = 246 x 0.90 x 0.98, inference). 9 Jan and later fell by the DSO change alone.

| Stay | Ours 10 Dec (9 Dec) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (63% vs 36%) |
|---|---|---|---|---|---|---|---|---|
| 11-13 Dec (Fri-Sun default) | booked (Airbnb 6-14 Dec) | 313.50 (2) | comps only | | (25, 395.00) | | | |
| **11-18 Dec (requested)** | booked to 14 Dec; not returned | **276.29 (5)** | comps only | | (32, 332.50) | 290.7 vs 213.3 (47%) | | |
| 15-17 Dec (Tue-Thu default) | not returned (min 3; PL 275/261) | **258.25 (6)** | comps only | | (46, 276.00) | 268.0 vs 210.0 (38%) | | |
| 14-17 Dec | 255.67 (259.67) | 273.33 (9) | P33 / -6.5% | +10.0% | P44 (50, 267.33) | 268.7 vs 209.7 (39%) | 0.766 | raise +10% |
| **14-18 Dec (4 n)** | **251.00** (strike £1,155 -> £1,004; 255.25) | 275.50 (8) | **P25 / -8.9%** | **+7.2%** | P42 (52, 268.00) | 279.0 vs 211.5 (40%) | 0.765 | raise +10% |
| 15-18 Dec | 266.00 (strike £912 -> £798; 269.67) | 282.17 (8) | P25 / -5.7% | +10.9% | P48 (48, 267.83) | 282.0 vs 212.3 (39%) | 0.766 | raise +10% |
| 16-19 Dec | 278.67 (283.33) | 304.83 (6) | P17 / -8.6% | +7.5% | P42 (52, 302.17) | 298.7 vs 216.7 (40%) | 0.766 | raise +10% |
| 17-19 Dec (min 2) | 318.00 (322.00) | 306.00 (2) | P50 / +3.9% | +22.3% | P51 (39, 314.00) | 317.5 vs 220.0 (42%) | 0.765 | raise +10% |
| 14-19 Dec (5 n) | 250.60 (strike £1,447 -> £1,253; 254.60) | 284.80 (6) | P0 / -12.0% | +3.5% | P30 (53, 292.00) | 288.2 vs 213.8 (40%) | 0.765 | raise +10% |
| 20-23 Dec (context) | booked | 287.33 (9) | comps only | | (43, 305.67) | | | |
| 23-25 Dec | booked | 280.50 (5) | comps only | | (37, 367.00) | | | |
| **24-26 Dec (24 Dec 304)** | booked (Airbnb 19-26 Dec) | **307.00 (4)** | comps only | | (32, 392.50) | 315.0 vs 236.5 (42%) | | |
| **26 Dec (1 n)** | **580.00** (strike £656 -> £580; 594.00) | **none returned (0)** | n=0 | | **P64** (14, **380.00**) | **562** vs P50 238, P75 309, **P90 427** (41%) | 0.765 | (n=0) |
| 26-30 / 27-29 Dec (context) | 27 Dec booked | 344.88 (4) / 390.00 (3) | comps only | | (32, 401.25) / (30, 392.50) | | | |
| 3-6 Jan | 238.67 (245.33) | 281.00 (11) | P27 / -15.1% | -0.1% | P54 (48, 235.17) | 246.3 vs 191.7 (22%) | 0.766 | raise +10% |
| 4-7 Jan | 237.33 (244.33) | 269.33 (12) | P33 / -11.9% | +3.7% | P60 (55, 222.00) | 244.7 vs 187.7 (19%) | 0.766 | raise +10% |
| 5-8 Jan | 232.33 (249.00) | 269.33 (12) | P33 / -13.7% | +1.5% | P52 (50, 229.83) | 238.3 vs 187.7 (18%) | 0.765 | raise +10% |
| 6-9 Jan | 240.00 (249.33) | 269.33 (12) | P33 / -10.9% | +4.8% | P56 (45, 232.33) | 234.3 vs 188.3 (17%) | 0.811 | raise +10% |
| 7-10 Jan | 241.00 (251.00) | 269.33 (12) | P33 / -10.5% | +5.3% | P43 (51, 242.00) | 223.7 vs 189.7 (17%) | 0.854 | raise +10% |
| **8-11 Jan (new; 8 Jan 233)** | **240.33** (strike £803 -> £721) | **269.33 (12)** | **P33 / -10.8%** | +5.0% | P43 (53, 244.67) | 211.3 vs 188.0 (16%) | 0.901 | raise +10% |
| 8-13 Jan (5 n) | 219.80 (strike £1,244 -> £1,099; 223.40) | 252.80 (12) | P25 / -13.1% | +2.3% | P41 (54, 232.20) | 210.8 vs 185.2 (16%) | 0.900 | raise +10% |
| 9-11 Jan (30-day default) | not returned (min 3; PL 208/193) | **264.00 (7)** | comps only | | (48, 290.75) | 200.5 vs 186.5 (15%) | | |
| 10-13 Jan | 234.00 (strike £804 -> £702; 242.00) | 267.83 (12) | P33 / -12.6% | +2.8% | P48 (48, 236.67) | 204.3 vs 182.0 (15%) | 0.900 | raise +10% |
| 14-17 Jan | 242.00 (strike £830 -> £726; 248.67) | 285.67 (10) | P20 / -15.3% | -0.3% | P41 (54, 254.83) | 213.3 vs 191.7 (17%) | 0.900 | raise +10% |
| 18-21 Jan | 242.33 (strike £843 -> £727; 251.00) | 269.33 (12) | P33 / -10.0% | +5.9% | P63 (46, 231.50) | 213.7 vs 186.0 (15%) | 0.900 | raise +10% |
| **31 Jan-7 Feb (booked, Airbnb, made 8 Dec)** | **139.34** (Smoobu £975.36 / 7, cleaning £150 included) | **254.00 (11)** | **P0 / -45.1%** (lowest comp £199.86) | -35.5% | **P6** (51, 214.71) | 223.9 today vs 197.9 (8%) | 0.550 vs PL at booking | n/a (booked) |

Line = comp median x 0.85 (judgement; the tool gives x1.078). Market percentiles: Nearby Listings, 2 BR median 251, n=148.

### 11-18 Dec: hold (0%), range 0% to +5%
- **11-13 Dec sold** (Airbnb 6-14 Dec). On the 11-18 Dec week the comps' median is £276.29 (n=5); we are not returned (booked to 14 Dec).
- **Open 14-18 Dec:** Airbnb £1,004 (**£251.00/n), P25, -8.9%** (n=8), +7.2% over the line; 14-17 P33 / -6.5%; 15-18 P25 / -5.7%; 16-19 P17 / -8.6%; 14-19 P0 / -12.0%. We fell 1.2-1.7% (PriceLabs -0.3% to -3.0%, no logged edit); the comps were flat except +10.6-10.8% on two lift/balcony comps on 16-19 Dec.
- **One-line reason:** with 4 reviews against 4.80 / 18, about -10% vs the like-for-like median is the supported spot; we are at -6% to -12%, above the x0.85 line, so neither a cut nor more than +5% has support. `recommend` says +10% because it ignores the review gap.

### 24 Dec (323 -> 304): booked, no revenue effect
- Booked night (Airbnb 19-26 Dec). 304 = market **P75-P90** (P50 234, P75 293, P90 392), +29.9% vs P50; comps on 24-26 Dec £307.00 (n=4), 23-25 Dec £280.50 (n=5). **Supported: none (0%).**

### 26 Dec (£562, min 1, uncustomised £342): -10% supported (range -20% to 0%), low confidence (n=0 like-for-like)
- Airbnb shows **£580** all-in (strike £656 -> £580; 9 Dec £594). Room equivalent about **£430** (562 x 0.765), just above market **P90 427** (PriceLabs 562 = +136% over P50 238, +32% over P90).
- **Like-for-like: n=0 (sixth day).** Wider one-night 2-beds (our listing excluded): **n=14, median £380.00; ours P64**. On the same basis 9 Dec was n=15, median £395.00, ours P73. The upper half of the wider set is £566-£1,050; the lower half is £210-£395.
- **Uncustomised (£342):** Airbnb about 342 x 0.765 + 150 = **£412 (estimate) = P57 of the wider set**, +8% over its median. 562 is +64% over the engine's own price.
- **Booking.com:** about 562 x 1.15 = **£646** room at the +15% markup; computed from policy, **NOT CHECKED** live (WAF).
- **Supported: about -10% (562 -> about 506; Airbnb about £537 = P57 of the wider set), range -20% to 0%.** One-line reason: one orphan night 16 days out, no priced like-for-like comp for six days, already above market P90 on a room basis, and the wider set's lower half sits under £400. Going down to the engine's £342 (Airbnb about £412) is outside the range: no like-for-like comp supports a cut that size. The +100% stays **confirm or revert**; the size is my estimate from the wider set only.

### January (8 Jan 218 -> 233; Reyhan -2% -> -5%): +3% to +5% supported (i.e. back to -2% or 0%)
- **Today:** **P20-P33, -10.0% to -15.3%** vs median (n=10-12) on every January stay. On 3-6 and 14-17 Jan we are on the x0.85 line (-0.1%, -0.3%); elsewhere +1.5% to +5.9%. Wider set P41-P63. PriceLabs is 11-30% over market P50 at 15-22% market occupancy.
- **8 Jan 233:** market P50 191 / P75 247: **P50-P75, +22%**. In the stay: **8-11 Jan £240.33 = P33, -10.8%** (n=12), +5.0% over the line; 8-13 Jan £219.80 = P25, -13.1%.
- **What changed:** yesterday (DSO -2%) January sat -6.8% to -12.7%, and I supported hold (0% to +3%); the daily report proposed -2% -> 0% (a-p20-dec-0212). Reyhan's -5% moved Airbnb January 1.6-6.7% lower, so we are now at the x0.85 line on two stays, while the comps held (182 pairs within ±10.8%, January ±4.4%).
- **Supported: +3% to +5% on 3-31 Jan, i.e. revert the -5% to -2% or 0%** (confirm or revert). One-line reason: a 4-review listing belongs about 10% under the like-for-like median, and -5% puts us 11-15% under, touching the quality line with no comp moving down. `recommend` says +10% (lead +27 pts) but ignores the review gap.

### 31 Jan-7 Feb Airbnb booking (made 8 Dec, £975.36, £139.34/n): sold well below every comp
- **Comps for the same stay (Airbnb all-in, checked 07:09:25Z):** median **£254.00** (n=11, £199.86-£339.71; unchanged from 9 Dec); wider 2-bed sample median £214.71 (n=51, lowest £118.00).
- **Ours paid £139.34/n (cleaning included) = P0, -45.1% vs median; P6 of the wider set.** If the Smoobu total is net of Airbnb's host fee and the £174.43 commission is added back, it is £164.26/n: still P0, -35.3% (wider P16). Which of the two the guest saw is NOT CHECKED.
- **What our listing would have shown (estimate, unchanged method):** (PriceLabs at booking 1,500 x 0.900 x 0.85 + 150) / 7 = **£185.36/n = P0, -27.0%** (wider P25). The booking paid 0.550x the PriceLabs room price, 0.647x after the 15% weekly discount (policy). The gap beyond Weekly is for the channel section; I do not size it here.
- **Market:** P50 for 31 Jan-6 Feb averages 197.9 at **8% market occupancy**; PriceLabs today 223.9 (+13%).
- **Supported: no change (booked).** One-line reason: the stay sold 45% under the like-for-like median and 27% under what our listing should display, so the price leak (not demand) is the finding.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). All 60 nights 11 Dec-8 Feb are `Blocked` in PriceLabs and `available` False in prices.csv, so no move has a revenue effect and I propose nothing. Last PriceLabs refresh 10 Dec 00:12:58Z.
- PriceLabs `price` 9 Dec -> 10 Dec: range **-11.5% to +7.3%**. Moves of 4% or more: **25 Dec 174 -> 154 (-11.5%; the 15-day step)**, **9 Jan 156 -> 141 (-9.6%; the 30-day boundary)**, 11 Dec -5.9%, 23 Dec -5.3%, 12/14/19/20/22 Dec -4.1% to -4.9%, **29-31 Dec +5.0% to +7.3%** (218/221/221 -> 234/234/232). 24 Dec 155 -> 149.
- **Percentile, PriceLabs only** (Nearby Listings, 1 BR, n=212, median 192; market P50 moved at most 1.1%):
  - 24 Dec: P25 160 / P50 204 / P75 246 / P90 289 -> **149 below P25, -27% vs P50**.
  - 25 Dec: P25 161 / P50 204 / P75 251 / P90 294 -> **154 below P25, -25%**.
  - 8 Jan: P25 140 / P50 172 / P75 212 -> **142 P25-P50, -17%**.
  - 9 Jan: P25 137 / P50 170 / P75 212 -> **141 P25-P50, -17%**.
- **Supported: none (0%).** One-line reason: intentional block, so there is no demand to price against.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); all 60 nights 11 Dec-8 Feb are `available` False in prices.csv. No revenue effect; nothing proposed. Last PriceLabs refresh 9 Dec 19:00:29Z.
- PriceLabs `price` 9 Dec -> 10 Dec: range -8.6% to +14.5%. **24 Dec 361 -> 330 (-8.6%)**, **7 Feb 262 -> 300 (+14.5%)**, 11/12/13/21 Dec -4.1% to -4.6%; the rest within ±4% (25 Dec 378, 8 Jan 276 -> 269, 6 Feb 327 -> 323).
- **Percentile, PriceLabs only, not like-for-like** (compset = Nearby Listings, all bedroom counts; market P50 moved at most 1.5%):
  - 24 Dec: P25 215 / P50 280 / P75 350 / P90 447 -> **330 P50-P75, +18% vs P50**.
  - 8 Jan: P25 157 / P50 198 / P75 245 / P90 284 -> **269 P75-P90, +36%**.
  - 7 Feb: P25 160 / P50 201 / P75 248 / P90 308 -> **300 P75-P90, +49%**.
  - Against the compset's **3 BR category** (n=29; summary, not date-specific: P25 355 / P50 427 / P75 528 / P90 637): **24 Dec 330 -23%, 8 Jan 269 -37%, 7 Feb 300 -30%, all below P25.**
- **Supported: none (0%).** One-line reason: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (`id_map.json`: no matching listing; no rows in `listings.csv`). Our price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge, 10 Dec 07:10:57Z; not retried or bypassed): Booking.com comps, our Booking.com prices (including the computed ~£646 on P20 26 Dec), P20's Booking.com capacity and the twins on Booking.com.
2. **P13 comp replaced:** 1761224847419174970 (sleeps 4 on 9 and 10 Dec) -> 18518346 (sleeps 5, 129 reviews, £295-£522). The 11-comp medians are higher than the 9 Dec medians on stays where 18518346 is returned; the same-10 median is shown for the trend.
3. **Reyhan's previous DSO values** (+3% on 13-18 Dec, -2% in January) come from the 9 Dec breakdowns. The previous February value is NOT CHECKED. Why P20 14-18 Dec fell 0.3-3.0% with no logged edit is NOT CHECKED (December not broken down). The 9 Dec breakdowns of P20 24 and 26 Dec were not pulled, so which factor moved there is inferred.
4. **Thin like-for-like coverage:** P13 n=0 on 11-13 and 26-27 Dec, n=1-3 on 18-27 Dec; P20 n=0 on **26 Dec (sixth day)** and n=2 on 11-13 / 17-19 Dec. Only unsold comps can be priced, which biases peak medians. The P20 26 Dec -10% is sized from the wider set only (estimate).
5. Airbnb factors (0.765-0.767 / 0.810-0.813 / 0.853-0.857 / 0.900-0.902) and strikethroughs are inferred from prices; the rule behind them is NOT CHECKED. The base-250 January figures, the P20 26 Dec uncustomised £412 and the 31 Jan-7 Feb "would have shown" £185.36 are estimates.
6. **P20 31 Jan-7 Feb:** whether £975.36 is the guest total or the host payout, and what Airbnb displayed at booking, are NOT CHECKED. PriceLabs `booking_pickup_past_30` 11 -> 18 is not reconciled with Smoobu (no new booking): left to the occupancy/pricelabs sections.
7. P20 Airbnb capacity 6 vs policy 4 (22nd day); who changed it is NOT CHECKED.
8. Wider-sample medians before 10 Dec included our own listing when it was returned (comps.csv `:wide` rows did not). Corrected from today; material only for P20 26 Dec.
9. P02 and P03 percentiles are PriceLabs only; P03's compset mixes all bedroom counts and its 3 BR figures are not date-specific. No OTA comps for either.
10. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
11. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
