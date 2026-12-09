# Competitor positioning: WEST + HERTS (D = 2026-12-09)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only. PriceLabs: **7 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 7-9 Dec) for 3064856, 3090701, 3547481 and 2999946: **0 entries.** Every overnight move below came from the engine.
2. `get_listing_prices` reason=true, 3064856, 15 Dec.
3. `get_listing_prices` reason=true, 3064856, 7 Jan.
4. `get_listing_prices` reason=true, 3547481, 10 Jan.
5. `get_neighbourhood_data` (detail) 3064856: 2 BR median **214** (n=114; 8 Dec 216).
6. `get_neighbourhood_data` (detail) 3547481: 2 BR median **252** (n=148).
7. `get_neighbourhood_data` (detail) 2999946 (P02): 1 BR, n=211, median 192. Plus P03 Channex listing: Nearby Listings, all bedroom counts 0-5 (compset size 328); 3 BR category **n=28** (8 Dec 29), median 426.

**Market did not move.** Market P50, 8 Dec -> 9 Dec, moved at most **±1.8%** (P13), **±1.6%** (P20), ±2.3% (P02), ±2.0% (P03) on every date to 31 Jan.

**OTAs:**
- **Airbnb:** I fetched 26 listing pages at **2026-12-09 07:06-07:07:24Z** (all HTTP 200). Searches ran **07:07:13-07:18:04Z** with the same scripts, search boxes, comp ids and 4-adult search parameter as 18 Nov-8 Dec; 0 failed requests. Default stays today (Wednesday): **11-13 Dec** (next Fri-Sun), **15-17 Dec** (Tue-Thu) and **8-10 Jan** (30 days out). I kept every 8 Dec stay that has not started and added 10-13 Dec and 24-27 Dec (P13), 8-13 Jan and **31 Jan-7 Feb** (P20), 21-24 Jan (P13).
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 15-17 Dec, 4-adult search parameter) at 07:09:21Z returned the AWS WAF challenge (HTTP 202, `awsWafCookieDomainList`). Not retried, not bypassed.

**Method** (unchanged): price = Airbnb all-in total / nights, after any offer shown; it **includes the £150 cleaning** plus any Airbnb guest fee; taxes are not shown separately. Line = comp median x (1 + `quality_premium`). `quality_premium(4.36, 4.77)` and `(4.31, 4.77)` both give **-0.15** (cap). For P20 the tool gives +0.08 (5.0 vs 4.81); I keep the judgement line x0.85 because 3 reviews prove nothing. `recommend` inputs from kpi_pack 9 Dec (`pricelabs_occ_next_30_incl_blocks` / `market_occ_30`): **P13 50% vs 45%** (8 Dec 53% / 46%; lead +5 pts) and **P20 67% vs 37%**. Airbnb factor = (Airbnb total - £150) / sum of **today's** PriceLabs `price`: **0.765-0.767** at 28 days or less, **0.809-0.811** on 5-night stays and 5-8 Jan, **0.853-0.857** straddling day 28, **0.900-0.902** beyond. The factor holds against today's `price` (not `user_price`) on every stay for both twins and P20, so **today's PriceLabs moves are already live on Airbnb** (3064856 Dec: factor 0.765-0.767 vs price, 0.811-0.815 vs `user_price`; P20 10-21 Jan: 0.900 vs price, 0.95 vs `user_price`).

**Comp sets: same ids as 18 Nov-8 Dec; none replaced; all 23 active** (each returned on at least 2 priced stays today, except as noted). **One comp now fails the sleeps rule: 1761224847419174970 shows `personCapacity` 4 on its page today (8 Dec: 6).** P13 sleeps 6, so 4 is outside ±1. I keep its id and rows in `comps.csv` for the trend (labelled) but **exclude it from the P13 median from today**; it was returned only on 15-17 Dec (£233.50) and 14-17 Dec (£216.67). It is still bookable, so it is not replaced; with it out the P13 set is 10 comps. If it is still 4 tomorrow, replace it with a 6-sleeper from the wide sample.

**Ratings and reviews** (listing pages 9 Dec 07:06-07:07Z). One comp changed: 1598588327559113265 4.71 (14) -> **4.73 (15)**. Ours unchanged: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3). Comp medians: P13 **4.77 / 14.5** (excluding 1761224847419174970; 4.79 / 14 with it), P20 **4.81 / 18**. Review gap vs comp median: 3090701 **-3.5**, 3064856 **-1.5**, P20 **-15**.

**P20 Airbnb capacity: still 6 (21st day).** Our page shows `personCapacity` **6** at 07:06Z; policy `listing_facts.P20.max_guests` says 4 ("do not propose raising it"). It stays **confirm or revert** for Corentin; I propose nothing. Searches use the 4-adult parameter and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 8 Dec (Airbnb):**
- **P13:** 105 comp pairs, all within **±10.9%**. **The plain comp 1014671215040555613 cut its Christmas stays for the fourth day: 22-24 Dec £229.00 -> £204.00 (-10.9%), 23-25 Dec £260.50 -> £235.00 (-9.8%), 23-27 Dec £228.00 -> £214.75 (-5.8%).** Lift/skyline 1435433076956934058 moved -5.7% to +5.7%; 1205241472054931937 +4.9% to +7.1% on 7-9 / 7-10 Jan; everything else within ±4.5%. **Ours: 3064856 +3.9% to +5.3% on every 13-22 Dec stay; -3.4% to -10.2% on every January stay up to 10 Jan.** 3090701 within ±0.3% on December; 4-7 / 5-8 Jan -5.3% to -5.6%, 7-10 Jan +3.8%.
- **P20:** 169 pairs, all within ±18.0%. On 14-19 Dec, **1316210326145130709 (lift, 2 bath) cut 7.8-8.6%** and 1684834789445533643 -4%, while 27538942, 51380799, 790672189611831800, 757342335233586120 and 789954794593691037 rose 8-11% on 15-17 / 15-18 Dec. **1516006875488990547 (Thames view, Superhost) cut 11.8-18.0% on 3-8 Jan** (after +9-14% yesterday). Ours: December unchanged (±0.1%), 26 Dec 0% (£594), 4-7 / 5-8 / 6-9 Jan -2.9% to -4.4% (the stays cross day 28, factor 0.81 -> 0.77), **7-21 Jan +3.0% to +4.6%** (the +6% PriceLabs rise).

**Rows written:** I appended **2,665 rows** to `data/snapshots/2026-12-09/comps.csv` under `flock` on `.comps.csv.lock` (the file was already present - another agent had copied it forward - so I only appended; it now has 89,744 lines). Breakdown: kept comps P13 330 (11 x 30 stays) and P20 300 (12 x 25); ours `P13:ours` 60 and `P20:ours` 25; wider 2-bed sample `P13:wide` 965 and `P20:wide` 985. 1761224847419174970's rows carry "SLEEPS 4 ... EXCLUDED from P13 median" in `source`. A blank price with "NOT RETURNED" in `source` means the comp was not returned for that stay. I also appended **58 rows** (our Airbnb displayed prices) to `channel_checks.csv` under `.channel_checks.csv.lock` (now 1,656 lines). Filter `source` on "comp-west", "checked 2026-12-09" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-12-09')` + `positioning.comp_summary`, filtered by stay and excluding 1761224847419174970, gives the same numbers as the tables:
- P13 15-17 Dec (3064856 £218.50): n=7, median 207.00, P57, +5.6%.
- P13 16-19 Dec (£200.00): n=5, median 201.67, P40, -0.8%.
- P13 7-10 Jan (£210.67): n=8, median 214.00, P50, -1.6%.
- P20 14-18 Dec (£255.25): n=8, median 275.50, P25, -7.4%.
- P20 8-13 Jan (£223.40): n=12, median 250.60, P25, -10.9%.
- P20 31 Jan-7 Feb (booked stay £139.34): n=11, median 254.00, P0, -45.1%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-09 07:07-07:18Z)
- A blank cell means the comp was not returned for that stay (booked or min stay). "Not returned" for us means booked/blocked, min stay not met, or unbookable.
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED. Cleaning is INCLUDED in every cell.
- Platform: Airbnb; check date: 2026-12-09. P13 search box centre 51.50882, -0.23425; P20 51.49601, -0.01586. Exact per-stay check times are in `source`.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 10 Dec-13 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 21 Dec-23 Dec | 22 Dec-24 Dec | 23 Dec-25 Dec | 23 Dec-27 Dec | 24 Dec-27 Dec | 14 Dec-19 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 7 Jan-9 Jan | 3 Jan-8 Jan | 14 Jan-17 Jan | 21 Jan-24 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 4 | 4.86 (14) | Garden view/balcony; Guest favourite; free cancellation **SLEEPS 4 since 9 Dec: excluded from median** |  | 233.5 |  |  |  |  | 216.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | Paid parking; Guest favourite; free cancellation |  | 207 | 244 |  | 207 | 198.67 | 198.67 | 198.67 | 201.67 |  |  |  |  |  |  |  |  |  |  |  | 193.6 | 235.67 | 235.67 | 235.67 | 235.67 | 235.67 | 244 | 229 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  |  |  |  |  |  |  |  | 190.67 |  |  | 236 |  |  |  |  |  |  |  |  |  | 188.67 | 188.67 | 188.67 | 188.67 |  | 206 | 174.8 |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 239 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 230 | 230 | 230 | 224.67 | 219.33 | 247 | 210 | 225.33 | 229.67 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 182.33 | 184 | 189 | 197.67 |  | 168 | 200 | 206 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  | 162.5 | 175 |  |  |  | 151.67 |  |  |  |  |  |  |  | 162.5 | 162.5 | 162.5 |  |  |  |  | 141.67 | 141.67 | 141.67 | 149.33 | 156.67 | 164 | 133 | 154.67 |  |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | none listed |  | 202 | 233.5 |  |  |  |  | 177 | 177.67 | 181.67 | 209 | 181.67 | 208 | 184 | 206.5 | 206.5 | 204 | 235 | 214.75 | 242.67 |  | 208.67 | 208.67 | 208.67 | 208.67 | 208.67 | 233.5 | 188.4 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5.0 (10) | Lift; skyline view |  | 431 | 450 |  |  |  |  | 416.67 | 399.33 | 422 | 450 |  |  |  |  |  |  |  |  |  |  | 444.67 | 444.67 | 444.67 | 441.67 | 438.67 | 454.5 | 433.2 | 430.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 258 |  |  | 234.5 | 230.33 | 246 | 254 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5.0 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  | 378.5 | 331.5 |  |  |  |  | 363.67 | 363.67 | 363.67 | 378.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 332.33 | 355 |  | 316.67 | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.73 (15) | Paid parking; garden |  | 162.5 | 182.5 |  |  |  | 151.67 |  |  |  |  |  |  |  | 162.5 | 162.5 | 162.5 |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 167.5 | 133 | 161.67 |  |
| **Comp median (n)** (excl. 1761224847419174970) | | | 4.77 (14.5) | | - (0) | **207.00** (7) | **239.00** (7) | - (0) | **220.75** (2) | **214.50** (2) | **175.17** (4) | **254.00** (5) | **201.67** (5) | **363.67** (3) | **378.50** (3) | **208.83** (2) | **208.00** (1) | **184.00** (1) | **162.50** (3) | **162.50** (3) | **162.50** (3) | **235.00** (1) | **214.75** (1) | **242.67** (1) | **193.60** (1) | **208.67** (7) | **198.67** (8) | **198.67** (8) | **198.83** (8) | **214.00** (8) | **238.75** (8) | **181.60** (8) | **217.00** (8) | **232.67** (6) |
| Wider 2-bed sample median (n) | | | | | 280.00 (21) | 229.50 (45) | 239.50 (44) | 251.67 (25) | 257.50 (38) | 223.00 (38) | 215.00 (42) | 227.33 (49) | 247.67 (42) | 260.00 (33) | 300.00 (21) | 259.67 (35) | 268.00 (14) | 252.67 (27) | 248.50 (27) | 254.50 (29) | 259.50 (25) | 278.50 (20) | 304.50 (33) | 310.67 (29) | 226.30 (38) | 217.67 (45) | 228.33 (47) | 214.67 (42) | 228.83 (52) | 226.67 (47) | 240.00 (47) | 212.00 (41) | 213.00 (49) | 224.33 (45) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | **229.50** | not returned | not returned | **235.50** | **208.33** | **205.33** (strike £699 -> £616) | **206.33** | **212.00** (strike £721 -> £636) | **220.67** | **251.00** (strike £564 -> £502) | **223.67** | **251.00** (strike £564 -> £502) | **226.00** (strike £771 -> £678) | **248.50** (strike £558 -> £497) | not returned | not returned | not returned | not returned | not returned | **198.80** (strike £1,087 -> £994) | **212.00** | **212.00** (strike £722 -> £636) | **221.00** (strike £720 -> £663) | **230.00** | **229.33** | not returned | **201.00** (strike £1,100 -> £1,005) | **211.00** | **217.33** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | **218.50** | not returned | not returned | **223.50** | **196.67** (strike £667 -> £590) | **194.33** (strike £659 -> £583) | **195.00** | **200.00** | **208.00** | **238.00** (strike £533 -> £476) | **211.00** | **238.00** (strike £533 -> £476) | **213.00** | **236.00** (strike £528 -> £472) | not returned | not returned | not returned | not returned | not returned | **186.40** (strike £1,019 -> £932) | **181.33** | **181.33** | **188.67** | **200.00** | **210.67** | not returned | **168.80** (strike £921 -> £844) | **214.67** | **221.00** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 14 Dec-17 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-19 Dec | 14 Dec-19 Dec | 20 Dec-23 Dec | 22 Dec-25 Dec | 23 Dec-25 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 27 Dec-29 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-13 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan | 31 Jan-7 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 281 | 279 | 281 | 281 |  | 277.8 | 281 | 281 |  |  | 290.25 |  | 281 | 281 | 281 | 281 | 281 | 277.8 | 281 | 281 | 281 | 254 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation | 311 |  | 288.5 |  |  |  |  |  |  |  |  |  |  |  |  | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 233 | 257.67 | 257.67 | 257.67 | 202.86 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  | 353 | 304.5 |  |  |  |  |  |  |  | 393.33 | 403.5 |  |  | 403.5 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 286.6 | 294.67 | 294.67 | 294.67 | 322.29 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.85 (59) | Lift; 2 bath |  |  |  | 271.67 | 271 | 282.33 | 300.67 |  | 273.4 | 304 | 342.33 |  |  |  |  | 316.33 | 313.33 | 307 | 296.33 | 287 | 262.8 | 278.67 | 288.33 | 292.33 | 277.86 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.60 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 424 | 421.5 | 424 | 382.67 |  | 420 | 382.67 | 382.67 |  |  | 380.25 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 378.6 | 382.67 | 382.67 | 382.67 | 339.71 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  | 272 | 232 | 272 | 272 | 272 | 278.33 | 281.5 | 275.8 | 287.33 | 282.67 | 280.5 |  |  |  | 212 | 212 | 212 | 218.67 | 225.33 | 232 | 232 | 239.67 | 232 | 231.43 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 244.5 | 247 | 224.33 | 214.5 | 224.33 |  |  |  | 206 | 224.67 | 253.5 |  |  | 281.5 |  | 227 | 227 | 227 | 227 | 211.2 | 227 |  | 227 | 233.57 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 368.67 | 365.25 | 368.67 | 333.33 |  | 363.2 | 333.33 | 333.33 |  |  | 329.75 |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 327.8 | 333.33 | 333.33 | 333.33 | 293.43 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 208.67 | 209 | 208.67 | 210.33 | 213.67 | 203.8 | 200.67 | 215.33 | 205.67 | 201.43 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  |  | 181 | 188.33 |  |  |  |  |  | 224.67 | 223.33 |  |  | 252.75 |  | 182.67 | 182.67 | 180 | 174 | 170 | 157 | 168 | 169.67 | 173 |  |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 227 | 264 | 212.67 | 205.75 | 212.67 |  |  |  | 194.33 |  |  |  |  |  | 250 | 250 | 250 | 250 | 250 | 238.4 | 250 | 250 | 250 | 222.43 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Guest favourite | 310 | 326 | 335 | 306 | 296 | 306 | 309 | 330.5 | 291.8 | 348.67 | 370 | 390 |  | 360 | 390 | 298.33 | 290 | 290 | 298.33 | 306.67 | 289 | 298.33 | 306.67 | 290 | 277.86 |
| **Comp median (n)** | | | 4.80 (18.0) | | **310.50** (2) | **272.00** (5) | **264.00** (7) | **272.00** (9) | **275.50** (8) | **281.67** (8) | **304.83** (6) | **306.00** (2) | **284.80** (6) | **287.33** (9) | **333.33** (9) | **335.25** (4) | - (0) | **329.75** (5) | **390.00** (3) | **281.00** (11) | **269.33** (12) | **269.33** (12) | **269.33** (12) | **269.33** (12) | **250.60** (12) | **268.17** (12) | **281.00** (11) | **269.33** (12) | **254.00** (11) |
| Wider 2-bed sample median (n) | | | | | 397.00 (26) | 275.50 (50) | 271.25 (50) | 259.67 (55) | 261.75 (47) | 266.67 (47) | 300.00 (51) | 318.00 (40) | 275.80 (53) | 320.00 (45) | 334.50 (48) | 355.00 (37) | 465.00 (16) | 395.00 (35) | 395.00 (29) | 234.00 (59) | 214.00 (45) | 234.67 (50) | 236.33 (51) | 243.00 (51) | 231.00 (59) | 232.50 (52) | 242.33 (57) | 218.67 (45) | 211.29 (49) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5.0 (3)** | | 6 | | | not returned | not returned | not returned | **259.67** (strike £890 -> £779) | **255.25** | **269.67** | **283.33** (strike £973 -> £850) | **322.00** (strike £731 -> £644) | **254.60** (strike £1,471 -> £1,273) | not returned | not returned | not returned | **594.00** (strike £672 -> £594) | not returned | not returned | **245.33** | **244.33** (strike £835 -> £733) | **249.00** (strike £815 -> £747) | **249.33** | **251.00** | **223.40** (strike £1,252 -> £1,117) | **242.00** (strike £809 -> £726) | **248.67** (strike £833 -> £746) | **251.00** (strike £847 -> £753) | not returned |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight, and why: 3064856's occupancy adjustment re-tiered again, both directions; no edit
PriceLabs `price`, 8 Dec -> 9 Dec (raw price files):

| Nights | 3064856 | 3090701 | Status |
|---|---|---|---|
| 10-12 Dec | 192/206/208 -> 205/218/221 (+5.8% to +6.8%) | 221/236/239 -> 221/236/238 | 3090701 Booked (Airbnb 10-13 Dec, made 15 Nov) / 3064856 Blocked: no revenue effect |
| **13-21 Dec** | 186/180/175/177/182/193/207/195/201 -> **197/191/186/188/194/206/219/206/214** (+5.6% to +6.7%) | 213/207/201/203/208/222/238/223/231 -> 213/206/201/202/210/222/237/222/231 (-0.5% to +1.0%) | open, min 2 |
| 22-23 Dec | 187/190 -> **213/203** (+13.9% / +6.8%) | **214 -> 230** / 217 -> 219 | 3064856 Booked (Booking.com 22-27 Dec, made 16 Nov); twin Blocked |
| **24-26 Dec** | 228/228/231 -> **202/214/217** (-6.1% to -11.4%) | **268 -> 218** / 269 -> 264 / 272 -> 267 | Booked / Blocked: no revenue effect |
| 27 Dec-2 Jan | -5.9% to -7.2% | -1.8% to -2.9% | 3090701 Booked (Airbnb 27 Dec-3 Jan) / 3064856 Blocked |
| **3-7 Jan** | 182/183/183/182/195 -> **171/172/172/171/170** (-6.0% to -12.8%) | 215/216/216/214/213 -> 210/212/212/211/210 (-1.4% to -2.3%) | open, min 3 |
| **8 Jan** | 184 -> 184 | **180 -> 210 (+16.7%)** | open, min 3 |
| 9 Jan-6 Feb | -2.2% to +1.6% | -1.7% to +1.6% | open, min 3-4 |

**Breakdowns today (reason=true):**
- **3064856, 15 Dec (186):** base 270 x seasonality -1% x demand -9% = 244 -> **OBA -20%** -> 195 -> **booking recency -7%** (custom) -> 181 -> DSO +3% -> **186**. Yesterday the same night had **OBA -25%** (and -30% on 6 Dec). So **the +6-7% on 10-23 Dec is the OBA moving from -25% to -20%** (0.80 / 0.75 = +6.7%). **3064856's OBA on these nights now equals the twin's (-20% on 8 Dec)**; the remaining difference is the -7% recency factor, which only 3064856 has.
- **3064856, 7 Jan (170):** 270 x seasonality -18% x demand 0% = 221 -> **OBA -15%** -> 188 -> recency -7% -> 174 -> DSO -2% -> **170**. On 8 Dec the 4 Jan breakdown showed OBA **-10%** in this band; so **the -6% to -7% on 24 Dec-6 Jan is OBA -10% -> -15%**. 7 Jan's -12.8% is that step plus losing its 30-day uplift (it is now 29 days out; 8 Jan, now 30 days out, held at 184).
- **3090701:** not pulled today. 8 Jan 180 -> 210 is the same 30-day boundary step seen on 5, 6 and 7 Jan on previous days (inference from the pattern; 8 Dec breakdown of 7 Jan showed OBA about -16% -> -1% at the boundary). 22 Dec +7.5% and 24 Dec -18.7% are on booked/blocked nights.
- **Why 3064856's OBA re-tiered is NOT CHECKED.** No log entry, no base/min change, no new P13 reservation. P13 PriceLabs occupancy next 30 went 53% -> 50% (Dispatcher); whether that drives the step is NOT CHECKED.

### Market position by period (PriceLabs `price` today vs Nearby Listings 2 BR, n=114)
| Period | Market P50 avg (occ) | 3064856 avg (8 Dec) / vs P50 / band | 3090701 avg (8 Dec) / vs P50 / band | Status |
|---|---|---|---|---|
| 10-12 Dec | 227.7 (62%) | 214.7 (202.0) / -5.7% / P25-P50 | 231.7 (232.0) / +1.8% / P25-P75 | sold (3090701) |
| 13-21 Dec | 230.7 (45%) | 200.1 (188.4) / **-13.2%** / P25-P50 | 216.0 (216.2) / -6.4% / P25-P50 | open |
| 22-23 Dec | 254.5 (57%) | 208.0 (188.5) / -18.3% / P25-P50 | 224.5 (215.5) / -11.8% / P25-P50 | sold (3064856) |
| **24-26 Dec** | 273.0 (61%) | **211.0 (229.0) / -22.7% / 24 Dec below P25 (202 vs 205), 25-26 P25-P50** | **249.7 (269.7) / -8.5% / P25-P50** | sold (3064856) |
| 3-7 Jan | 199.8 (22%) | 171.2 (185.0) / **-14.3%** / P25-P50 | 211.0 (214.8) / +5.6% / P50-P75 | open |
| 8-31 Jan | 199.4 (13%) | 183.8 (183.8) / -7.8% / P25-P50 | 181.2 (179.8) / -9.2% / P25-P75 | open |

### 10-13 Dec: sold; numbers only
- **Booked:** 3090701 Airbnb 10-13 Dec (confirmed, made 15 Nov); 3064856 Blocked (linked twin). No revenue effect from 3064856's +6% on 10-12 Dec.
- **Airbnb:** like-for-like **n=0** on 10-13 Dec and 11-13 Dec (all 11 comps booked or min stay); wider 2-bed sample **n=25, median £251.67** (10-13) and **n=21, £280.00** (11-13 Dec default). Ours not returned (booked).
- **Percentile, PriceLabs only:** 3064856 214.7 = P25-P50, -5.7% vs market P50 227.7; 3090701 231.7 = P25-P75, +1.8% (62% market occupancy).
- **Supported: no action (0%).** One-line reason: sold; the price matters only if it cancels.

### Default stays
| Default stay | Ours | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| 11-13 Dec (Fri-Sun) | booked (3090701) / blocked twin | none returned (0) | (21, 280.00) |
| **15-17 Dec (Tue-Thu)** | **3064856 £218.50: P57, +5.6%; 3090701 £229.50: P57, +10.9%** | **207.00 (7)** (220.25 (8) with 1761224847419174970) | (45, 229.50): P40 / P49 |
| 8-10 Jan (30 days out) | not returned: min 3 (PriceLabs 184/181; 210/177) | **239.00 (7)** | (44, 239.50) |

### 13-22 Dec (t-p13-recency-0512): the extra rise is now DONE by the engine. Hold (0%), range -3% to +3%
| Stay | Ours 3064856 / 3090701 (8 Dec) | Comp median (n) | Pctl / vs median (3064856; 3090701) | vs line x0.85 (3064856) | Wider pctl 3064856 / 3090701 (n, median) | PL avg 3064856 vs mkt P50 (mkt occ) | `recommend` (50% vs 45%) 3064856 |
|---|---|---|---|---|---|---|---|
| 13-15 Dec | 223.50 / 235.50 (215.00 / 236.00) | 220.75 (2) | P50 +1.2%; P100 +6.7% | +19.1% | P24 / P37 (38, 257.50) | 194.0 vs 213.0 (42%) | hold |
| **13-16 Dec** | **196.67** (strike £667 -> £590) / 208.33 (188.00 / 208.67) | 214.50 (2) | **P0 -8.3%**; P50 -2.9% | +7.9% | P13 / P29 (38, 223.00) | 191.3 vs 213.7 (38%) | raise +5% |
| **14-17 Dec** | **194.33** / 205.33 (185.67 / 206.00) | 175.17 (4; 198.67 (5) with 1761224847419174970) | **P50 +10.9%**; P75 +17.2% | +30.5% | P26 / P40 (42, 215.00) | 188.3 vs 214.3 (32%) | hold |
| **15-17 Dec (default)** | **218.50** / 229.50 (210.00 / 230.00) | **207.00 (7)** | **P57 +5.6%**; P57 +10.9% | +24.2% | P40 / P49 (45, 229.50) | 187.0 vs 216.5 (31%) | hold |
| 15-18 Dec | 195.00 / 206.33 (186.33 / 206.33) | 254.00 (5; 2 lift/skyline comps £417 / £364) | P20 -23.2%; P40 -18.8% | skewed | P12 / P22 (49, 227.33) | 189.3 vs 220.0 (34%) | raise +5% |
| **16-19 Dec** | **200.00** / 212.00 (191.00 / 211.67) | 201.67 (5) | **P40 -0.8%**; P60 +5.1% | +16.7% | P10 / P26 (42, 247.67) | 196.0 vs 228.3 (40%) | raise +5% |
| 14-19 Dec (5 n) | 186.40 / 198.80 (177.00 / 198.80) | 193.60 (1) | P0 -3.7%; P100 +2.7% | +13.3% | P5 / P26 (38, 226.30) | 193.0 vs 222.0 (37%) | raise +5% |
| 17-20 Dec | 208.00 / 220.67 (198.67 / 220.67) | 363.67 (3; skewed) | P33; P33 | skewed | P6 / P24 (33, 260.00) | 206.3 vs 239.3 (48%) | raise +5% |
| 18-20 Dec | 238.00 / 251.00 (228.00 / 251.00) | 378.50 (3; skewed) | P33; P33 | skewed | P5 / P24 (21, 300.00) | 212.5 vs 245.5 (54%) | raise +5% |
| **18-21 Dec** | **211.00** / 223.67 (202.00 / 224.33) | 208.83 (2: £236.00 / £181.67) | **P50 +1.0%**; P50 +7.1% | +18.9% | P6 / P17 (35, 259.67) | 210.3 vs 246.7 (54%) | hold |
| 19-21 Dec (min 2) | 238.00 / 251.00 (229.00 / 251.50) | 208.00 (1) | P100 +14.4%; P100 +20.7% | +34.6% | P7 / P36 (14, 268.00) | 212.5 vs 250.0 (57%) | hold |
| 19-22 Dec | 213.00 / 226.00 (204.00 / 226.67) | 184.00 (1) | P100 +15.8%; P100 +22.8% | +36.2% | P7 / P22 (27, 252.67) | 213.0 vs 250.0 (56%) | hold |
| 20-22 Dec | 236.00 / 248.50 (226.50 / 249.00) | 162.50 (3) | P100 +45.2%; P100 +52.9% | +70.9% | P30 / P48 (27, 248.50) | 210.0 vs 249.5 (55%) | hold |

**What the evidence supports:**
- **The +3% to +7% supported yesterday on 3064856's 13-19 Dec nights has been delivered by the engine overnight (PriceLabs +5.6% to +6.7%; Airbnb all-in +3.9% to +5.3%). No further rise is supported: hold 3064856 at today's level (0%, range -3% to +3%); 3090701 unchanged (0%).** On the clean 13-19 Dec stays 3064856 now sits **P0-P57, -8.3% to +10.9% vs median, centre about +1%** (13-16 -8.3% n=2; 14-17 +10.9% n=4; 15-17 +5.6% n=7; 16-19 -0.8% n=5), +8% to +31% over the x0.85 line. The twin is **P50-P75, -2.9% to +17.2%**. `recommend` gives raise +5% only where 3064856 is under P50 (13-16, 16-19, 14-19) and hold elsewhere; with a 0.46-star gap and a +5-pt occupancy lead the tool's +5% is not supported against a median we already meet.
- **t-p13-recency-0512 can close as "done by the engine".** The lever it described (match 3064856's OBA to the twin, +6.7%) happened on its own: both are now at OBA -20%. Removing 3064856's -7% recency factor now would put it at 186 / 0.93 = **200 vs the twin's 201 on 15 Dec**, i.e. the same price, which the twin rule (`listing_facts.P13.twin_listings`) forbids. The 7.5% gap between the twins (186 vs 201) is now the recency factor alone.
- **18-22 Dec: hold (0%), range -5% to 0%.** 3064856 is **P50 / +1.0% on 18-21 Dec (n=2)** and +14% to +45% over the 1-3 comps returned on 19-22 / 20-22 Dec (the plain comp 1014671215040555613 and two £162.50 garden flats), but still P5-P30 of the wider set and 15% under market P50. Reyhan's +5% on 19-21 Dec stays **confirm or revert** (no new proposal).
- **One-line reason:** the comps held on 13-19 Dec while 3064856 rose 4-5% on Airbnb, which closes the remaining gap; 3064856 now sits about at the like-for-like median, which is the most a 0.46-star rating gap supports.

### 24-27 Dec: sold; 24 Dec 228 -> 202 has no revenue effect
- **Booked: yes.** reservations.csv: Booking.com **22-27 Dec on 3064856, confirmed, made 16 Nov, £840.75** (5 nights; £168.15/night as paid). 3090701 is Blocked (linked twin). 27 Dec-3 Jan is the Airbnb stay on 3090701 (made 26 Oct).
- **Percentile, PriceLabs market:** 24 Dec P25 205 / **P50 263** / P75 330 / P90 428: **3064856 202 = below P25, -23% vs P50; 3090701 218 = P25-P50, -17%.** 25-26 Dec: 3064856 214/217 = P25-P50 (-21% / -24%); twin 264/267 = P25-P50 (-3% / -6%).
- **Airbnb like-for-like:** only the plain comp 1014671215040555613 is returned: **24-27 Dec £242.67, 23-27 Dec £214.75, 23-25 Dec £235.00** (n=1; wider medians £310.67 n=29, £304.50 n=33, £278.50 n=20). Ours not returned (booked). **Estimate if open** (factor 0.766 + £150): 24-27 Dec **3064856 £211.62 (-12.8% vs the one comp) / 3090701 £241.25 (-0.6%)**.
- **Supported: no action (0%).** One-line reason: every night 22 Dec-2 Jan is sold on one twin or the other, so the engine's cuts there change nothing we earn.

### January twins (a-p13-base-0312: base 270 vs 250; PriceLabs `recommended_base` 250 / 250, unchanged)
| Stay | Ours 3064856 / 3090701 (8 Dec) | Comp median (n) | Pctl / vs median (3064856; 3090701) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | **Estimate at base 250** (3064856 / 3090701; pctl; vs median) |
|---|---|---|---|---|---|---|---|
| 8-10 Jan (default) | not returned (min 3) | 239.00 (7) | | | (44, 239.50) | 182.5 / 193.5 vs 202.5 (17%) | |
| 7-9 Jan | not returned (min 3) | 238.75 (8) | | | (47, 240.00) | 177.0 / 210.0 vs 202.0 (20%) | |
| 3-6 Jan | **181.33** / 212.00 (190.00 / 215.00) | 208.67 (7) | **P29 -13.1%**; P57 +1.6% | +2%; +20% | P33 / P42 (45, 217.67) | 171.7 / 211.3 vs 200.0 (23%) | 171.60 / 200.00; P29 / P43; -17.8% / -4.2% |
| 4-7 Jan | **181.33** / 212.00 (198.00 / 224.67) | 198.67 (8) | **P25 -8.7%**; P62 +6.7% | +7%; +26% | P30 / P45 (47, 228.33) | 171.7 / 211.7 vs 199.0 (22%) | 171.60 / 200.00; P25 / P50; -13.6% / +0.7% |
| 5-8 Jan | 188.67 / 221.00 (210.00 / 233.33) | 198.67 (8) | P38 -5.0%; P62 +11.2% | +12%; +31% | P38 / P55 (42, 214.67) | 171.0 / 211.0 vs 199.3 (21%) | 178.40 / 208.33; P25 / P50; -10.2% / +4.9% |
| 6-9 Jan | 200.00 / 230.00 (218.33 / 232.33) | 198.83 (8) | P50 +0.6%; P75 +15.7% | +18%; +36% | P37 / P52 (52, 228.83) | 175.0 / 210.3 vs 201.0 (20%) | 188.89 / 216.67; P38 / P62; -5.0% / +9.0% |
| **7-10 Jan** | **210.67 / 229.33** (218.00 / 221.00) | 214.00 (8) | **P50 -1.6%; P62 +7.2%** | +16%; +26% | P38 / P51 (47, 226.67) | 178.3 / 199.0 vs 201.7 (18%) | 198.77 / 216.05; P38 / P50; -7.1% / +1.0% |
| 3-8 Jan (5 n) | 168.80 / 201.00 (180.00 / 204.00) | 181.60 (8) | P38 -7.0%; P62 +10.7% | +9%; +30% | P22 / P37 (41, 212.00) | 171.2 / 211.0 vs 199.8 (22%) | 158.52 / 188.33; P25 / P50; -12.7% / +3.7% |
| 14-17 Jan | 214.67 / 211.00 (215.33 / 212.00) | 217.00 (8) | P50 -1.1%; P50 -2.8% | +16%; +14% | P51 / P47 (49, 213.00) | 182.7 / 178.7 vs 202.0 (13%) | 202.47 / 199.07; P38 / P25; -6.7% / -8.3% |
| 21-24 Jan (new) | 221.00 / 217.33 | 232.67 (6) | P33 -5.0%; P33 -6.6% | +12%; +10% | P49 / P49 (45, 224.33) | 189.7 / 185.7 vs 197.7 (12%) | 208.33 / 204.94; P17 / P0; -10.5% / -11.9% |

- **8 Jan (twin 180 -> 210):** the 30-day boundary step. Stays including it: **7-10 Jan 3090701 P62, +7.2%** (from +4.6%); 6-9 Jan P75 +15.7%. On market, 210 = P50-P75 (+3% vs P50 204). 3064856 8 Jan 184 = P25-P50 (-10%).
- **Today at base 270:** 3064856 **P25-P50, -13.1% to +0.6% (centre about -5%)** after its OBA -10% -> -15% step; 3090701 **P33-P75, -6.6% to +15.7% (centre about +7%)**; the flat averages about +1%. n=6-8 comps rated 4.27-5.0; January comps moved within ±7.1% overnight (1205241472054931937 +4.9% / +7.1% on 7-10 / 7-9 Jan, the rest ±3.3%). Market occupancy 12-23%.
- **Base 250 (estimate: today's price x 250/270, same Airbnb factor + £150):** 3064856 **P17-P38, -5.0% to -17.8% (centre about -11%, around its x0.85 line)**; 3090701 **P0-P62, -11.9% to +9.0% (centre about +1%)**; the flat averages about -5%.
- **Supported: base 250 on 3090701 (about -7%; brings it from about +7% to about +1% vs median). On 3064856 the engine has already done most of it: today it sits about -5% at base 270, and 250 would put it about -11%, on the x0.85 line. So for the flat the evidence still supports 250 (flat about -5% vs median), but no further January discount on top, and the case for 3064856 alone is weaker than on 8 Dec.** One-line reason: with a 0.41-0.46-star gap and 12-23% market occupancy, 270 is not supported on the twin; 3064856's -6 to -13% overnight is an engine band step that can reverse. Base 270 is Reyhan's 2 Dec edit, so **a-p13-base-0312 stays confirm or revert; the evidence supports 250**. If base goes to 250, scale the December DSOs x 270/250, or 13-21 Dec on 3064856 falls a further 7.4% and undoes today's rise.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb capacity 6)

**No edits** (`get_user_logs` 7-9 Dec: 0 entries). Base 330, min 180, max 1800 unchanged. PriceLabs `price`, 8 Dec -> 9 Dec: **10 Dec-7 Jan within -0.4% to +0.7%** (14-18 Dec 277/276/269/316/329; 26 Dec 580; 3-7 Jan 251/259/255/247/236). **8 Jan-6 Feb +5.2% to +6.3%** (8-12 Jan 205/204/190/206/209 -> 218/216/202/218/220).
- **Why (reason=true, 10 Jan 202):** base 330 x seasonality -22% = 256 x demand -11% = 228 -> **OBA -10%** -> 206 -> Reyhan's DSO -2% -> **202**. Yesterday's 190 = 228 x 0.85 x 0.98, i.e. **OBA -15% -> -10%** (inference from the arithmetic; the 8 Dec breakdown of 10 Jan was not pulled). Consistent with the new Airbnb 31 Jan-7 Feb booking lifting P20's occupancy (next 60 33% -> 43%, Dispatcher); the cause is NOT CHECKED.
- **It is live on Airbnb.** PriceLabs `last_refreshed_at` for 3547481 is **8 Dec 17:16:39Z**, and today's Airbnb totals match today's `price` (factor 0.900 on 7-21 Jan) and not `user_price` (0.95): the rise was computed and pushed in that 17:16Z refresh, after the 8 Dec morning snapshot. Airbnb all-in on 7-21 Jan stays rose **+3.0% to +4.6%** overnight.

| Stay | Ours 9 Dec (8 Dec) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (67% vs 37%) |
|---|---|---|---|---|---|---|---|---|
| 11-13 Dec (Fri-Sun default) | booked (Airbnb 6-14 Dec) | 310.50 (2) | comps only | | (26, 397.00) | | | |
| 15-17 Dec (Tue-Thu default) | not returned (min 3; PriceLabs 276/269) | **272.00** (5) | comps only | | (50, 275.50) | 272.5 vs 210.5 (36%) | | |
| 8-10 Jan (30-day default) | not returned (min 3; PriceLabs 218/216) | **264.00** (7) | comps only | | (50, 271.25) | 217.0 vs 191.0 (16%) | | |
| 14-17 Dec | 259.67 (strike £890 -> £779; 260.00) | 272.00 (9) | P33 / -4.5% | +12.3% | P49 (55, 259.67) | 274.0 vs 210.3 (38%) | 0.765 | raise +10% |
| **14-18 Dec (4 n)** | **255.25** (255.50) | 275.50 (8) | **P25 / -7.4%** | **+9.0%** | P47 (47, 261.75) | 284.5 vs 212.2 (38%) | 0.765 | raise +10% |
| 15-18 Dec | 269.67 (269.67) | 281.67 (8) | P25 / -4.3% | +12.6% | P53 (47, 266.67) | 287.0 vs 213.0 (37%) | 0.765 | raise +10% |
| 16-19 Dec | 283.33 (strike £973 -> £850; 283.33) | 304.83 (6) | P33 / -7.1% | +9.3% | P45 (51, 300.00) | 304.7 vs 218.0 (39%) | 0.766 | raise +10% |
| 17-19 Dec (min 2) | 322.00 (322.00) | 306.00 (2) | P50 / +5.2% | +23.8% | P50 (40, 318.00) | 322.5 vs 221.5 (41%) | 0.766 | raise +10% |
| 14-19 Dec (5 open nights) | 254.60 (strike £1,471 -> £1,273; 254.80) | 284.80 (6) | P0 / -10.6% | +5.2% | P42 (53, 275.80) | 293.4 vs 214.8 (39%) | 0.766 | raise +10% |
| 20-23 / 22-25 / 23-25 Dec (context) | booked (Airbnb 19-26 Dec) | 287.33 (9) / 333.33 (9) / 335.25 (4) | comps only | | (45, 320.00) / (48, 334.50) / (37, 355.00) | | | |
| **26 Dec (1 n)** | **594.00** (strike £672 -> £594; 594.00) | **none returned (0)** | n=0 | | **P69** (16, 465.00) | **580** vs P50 239, P75 310, **P90 428** (41%) | 0.766 | (n=0) |
| 26-30 / 27-29 Dec (context) | 27 Dec booked | 329.75 (5) / 390.00 (3) | comps only | | (35, 395.00) / (29, 395.00) | | | |
| 3-6 Jan | 245.33 (245.33) | 281.00 (11) | P27 / -12.7% | +2.7% | P58 (59, 234.00) | 255.0 vs 191.3 (22%) | 0.766 | raise +10% |
| 4-7 Jan | 244.33 (strike £835 -> £733; 255.67) | 269.33 (12) | P33 / -9.3% | +6.7% | P67 (45, 214.00) | 253.7 vs 187.7 (20%) | 0.766 | raise +10% |
| 5-8 Jan | 249.00 (strike £815 -> £747; 260.00) | 269.33 (12) | P33 / -7.5% | +8.8% | P60 (50, 234.67) | 246.0 vs 187.7 (18%) | 0.809 | raise +10% |
| 6-9 Jan | 249.33 (256.67) | 269.33 (12) | P33 / -7.4% | +8.9% | P57 (51, 236.33) | 233.7 vs 189.0 (17%) | 0.853 | raise +10% |
| 7-10 Jan | 251.00 (243.67) | 269.33 (12) | P42 / -6.8% | +9.6% | P59 (51, 243.00) | 223.3 vs 190.3 (17%) | 0.900 | raise +10% |
| **8-13 Jan (5 n, new)** | **223.40** (strike £1,252 -> £1,117) | **250.60 (12)** | **P25 / -10.9%** | **+4.9%** | P42 (59, 231.00) | 214.8 vs 187.0 (16%) | 0.900 | raise +10% |
| 10-13 Jan | 242.00 (strike £809 -> £726; 231.67) | 268.17 (12) | P33 / -9.8% | +6.2% | P58 (52, 232.50) | 213.3 vs 184.3 (15%) | 0.900 | raise +10% |
| 14-17 Jan | 248.67 (strike £833 -> £746; 238.33) | 281.00 (11) | P27 / -11.5% | +4.1% | P54 (57, 242.33) | 220.7 vs 192.7 (17%) | 0.900 | raise +10% |
| 18-21 Jan | 251.00 (strike £847 -> £753; 240.00) | 269.33 (12) | P42 / -6.8% | +9.6% | P67 (45, 218.67) | 223.3 vs 187.7 (15%) | 0.900 | raise +10% |
| **31 Jan-7 Feb (booked, Airbnb, made 8 Dec)** | **139.34** (Smoobu total £975.36 / 7, cleaning £150 included) | **254.00 (11)** | **P0 / -45.1%** (lowest comp £201.43) | -35.5% | **P8** (49, 211.29) | 227.1 today; **214.3 at booking** vs 198.7 (7%) | 0.550 vs PL at booking | n/a (booked) |

Line = comp median x 0.85 (judgement; the tool gives x1.08). Market percentiles from the Nearby Listings compset (2 BR median 252, n=148).

### 14-18 Dec: hold (0%), range 0% to +5%. About -4% to -11% vs comp median, above the x0.85 line
- **Today:** Airbnb 14-18 Dec **£1,021 (£255.25/n), P25, -7.4%** (n=8), +9.0% over the line. 14-17 P33 / -4.5%; 15-18 P25 / -4.3%; 16-19 P33 / -7.1%; 14-19 P0 / -10.6%. We did not move; the median fell (289.25 -> 275.50) because 1316210326145130709 (lift, 2 bath) cut 8% and 1684834789445533643 4%, while five others rose 8-11% on 15-18 Dec.
- **One-line reason:** with 3 reviews against 4.81 / 18, about -10% vs the like-for-like median is the supported spot; we are at -4% to -11% and 5-13% over the x0.85 line, so a cut is not supported and the mixed comp moves allow at most a small step (0% to +5%). `recommend` says +10% because it ignores the review gap.

### 26 Dec (Reyhan +100%, min 1; £580): hold, range -10% to 0%. No rise. The +100% stays confirm or revert
- Airbnb shows **£594** with a **strikethrough £672 -> £594** today (none on 8 Dec; cause NOT CHECKED). Room equivalent about **£444** (580 x 0.766), above market **P90 428** (PriceLabs 580 = +36% over P90, +143% over P50 239).
- **Like-for-like: n=0** (fifth day). Wider set: **P69** of 16 one-night 2-beds (median £465.00, from £395.00 on 8 Dec; range £210-£1,050).
- **Booking.com:** about 580 x 1.15 = **£667** room at the +15% markup; computed from policy and **NOT CHECKED** live (WAF).
- **One-line reason:** one orphan night, no priced like-for-like comp, already above market P90 on a room basis; the wider one-night median rose back 18% overnight, so a cut is not needed yet, and a rise has no like-for-like evidence.

### January (8-13 Jan +6%): hold (0%), range 0% to +3%. The rise is supported
- **Today:** P25-P42, **-6.8% to -12.7%** vs median (n=11-12), +2.7% to +9.6% over the x0.85 line; wider set P42-P67. PriceLabs is 14-36% over market P50 at 15-22% market occupancy.
- **8-13 Jan (requested): £223.40/n = P25, -10.9% vs £250.60 (n=12)**, +4.9% over the line, wider P42 (n=59, median £231.00). Single nights 8-12 Jan 218/216/202/218/220 = market P50-P75 (8 Jan P50 192 / P75 248; 10 Jan P50 185 / P75 249). **The +6% leaves us about -10% vs like-for-like, which is where a 3-review listing should sit; supported, no further rise.**
- **Comp moves:** 1516006875488990547 (Thames view, Superhost) cut 11.8-18.0% on 3-8 Jan; 6488364 -3% to -5%; medians unchanged (£269.33).
- **One-line reason:** we rose 3-5% on Airbnb while the comps held or fell, which closes part of the gap but leaves us at about -10%, on the review-gap line, at 15-22% market occupancy. Min 180 (Reyhan, 30 Nov) stays **confirm or revert**; not binding (lowest January night 202).

### 31 Jan-7 Feb Airbnb booking (made 8 Dec, £975.36, £139.34/n): sold well below every comp
- **Comps for the same stay (Airbnb all-in, checked 07:18:04Z):** median **£254.00** (n=11; £201.43-£339.71); wider 2-bed sample median £211.29 (n=49, lowest £121.14).
- **Ours paid £139.34/n (cleaning included) = P0 of like-for-like, -45.1% vs median; P8 of the wider set (-34.1%).** If the Smoobu total is net of Airbnb's host fee and the £174.43 commission is added back, it is £164.26/n: still P0, -35.3% (wider P20). Which of the two Airbnb shows the guest is NOT CHECKED.
- **What our listing would have shown (estimate):** PriceLabs at booking (8 Dec file) for 31 Jan-6 Feb = 216/204/203/212/208/226/231 = £1,500 (avg 214.3; today 227.1 after the +6%). At the factor seen beyond 28 days (0.900) and the 15% weekly discount, plus £150 cleaning: **(1,500 x 0.900 x 0.85 + 150) / 7 = £185.36/n = P0, -27.0% vs the comp median (wider P31)**. The booking paid **0.550x** PriceLabs room price (room £117.91/n vs 214.3), **0.647x after the 15% weekly** (policy `length_of_stay_discounts`). The gap beyond Weekly is a channel question (Airbnb layer / ×0.85 / monthly or other rule), for the channel section; I do not size it here.
- **Market context:** market P50 for 31 Jan-6 Feb averages 198.7 at **7% market occupancy**; PriceLabs at booking was +8% over that.
- **Supported: no change to the stay (booked).** One-line reason: the stay sold 45% under the like-for-like median and 27% under what our own listing should display, so the price leak (not demand) is the finding; future 7+ night stays should be checked against the same comps once the channel section explains the gap.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). Every night 10 Dec-7 Feb is `Blocked` in PriceLabs and `available` False in prices.csv (60/60), so **no move has a revenue effect** and I propose nothing.
- PriceLabs `price` 8 Dec -> 9 Dec: **24 Dec 171 -> 155 (-9.4%)** (the 15-day step), **8 Jan 156 -> 142 (-9.0%)**; every other night within -3.2% to +1.3%.
- **Percentile, PriceLabs only** (Nearby Listings, 1 BR, n=211, median 192; market P50 moved at most 2.3% overnight):
  - 24 Dec: P25 161 / P50 204 / P75 248 / P90 292 -> **155 is below P25, -24% vs P50**.
  - 8 Jan: P25 141 / P50 173 / P75 214 / P90 263 -> **142 is P25-P50, -18% vs P50**.
- **Supported: none (0%).** One-line reason: intentional block, so there is no demand to price against.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); all 60 nights 10 Dec-7 Feb are `available` False in prices.csv (PriceLabs status shows none as booked). No revenue effect; nothing proposed. Last PriceLabs refresh 8 Dec 17:57:41Z.
- PriceLabs `price` 8 Dec -> 9 Dec: **23 Dec 364 -> 328 (-9.9%)**, 22 Dec -4.5%, 7 Jan -4.2%, **6 Feb 280 -> 327 (+16.8%)**; every other night within ±4.1% (24 Dec 365 -> 361, 8 Jan 279 -> 276).
- **Percentile, PriceLabs only and not like-for-like** (compset = Nearby Listings, all bedroom counts 0-5, compset size 328; market P50 moved at most 2.0%):
  - 23 Dec: P25 208 / P50 271 / P75 342 / P90 442 -> **328 is P50-P75, +21% vs P50**.
  - 24 Dec: P25 214 / P50 280 / P75 349 / P90 447 -> **361 is P75-P90, +29%**.
  - 8 Jan: P25 157 / P50 198 / P75 246 / P90 283 -> **276 is P75-P90, +39%**.
  - 6 Feb: P25 170 / P50 212 / P75 257 / P90 321 -> **327 is above P90, +54%**.
  - Against the compset's **3 BR category** (n=28; summary, not date-specific: P25 355 / P50 426 / P75 532 / P90 639): **23 Dec 328 -23%, 24 Dec 361 -15%, 8 Jan 276 -35%, 6 Feb 327 -23%, all below P25.**
- **Supported: none (0%).** One-line reason: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (no rows in `listings.csv` for 9 Dec). Our price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge, 9 Dec 07:09:21Z; not retried or bypassed): Booking.com comps, our Booking.com prices (incl. the computed ~£667 on P20 26 Dec), P20's Booking.com capacity and the twins on Booking.com.
2. **P13 comp 1761224847419174970 now sleeps 4** (page 9 Dec; 6 on 8 Dec). Excluded from the P13 median from today; not replaced (still active). It changes the 15-17 Dec median (207.00 without, 220.25 with) and 14-17 Dec (175.17 vs 198.67). Replace tomorrow if still 4.
3. **Why 3064856's OBA moved again (-25% -> -20% inside ~15 days, -10% -> -15% in the 16-29-day band) is NOT CHECKED**; 3090701 was not broken down today (8 Jan step and 24 Dec cut inferred from the pattern). P20's OBA -15% -> -10% is inferred from yesterday's arithmetic; the link to the 31 Jan booking is NOT CHECKED.
4. **Thin like-for-like coverage:** P13 n=0 on 10-13 and 11-13 Dec, n=1-3 on 18-27 Dec (mostly 1014671215040555613); P20 n=0 on **26 Dec (fifth day)** and n=2 on 11-13 and 17-19 Dec. Only unsold comps can be priced, which biases peak medians. P13 15-20 Dec medians are skewed by the 2 lift/skyline comps.
5. Airbnb factors (0.765-0.767 / 0.809-0.811 / 0.853-0.857 / 0.900-0.902) and strikethroughs are inferred from prices; the rule behind them is NOT CHECKED. The base-250 January figures, the P13 24-27 Dec "if open" figures and the P20 31 Jan-7 Feb "would have shown" £185.36 are estimates using these factors.
6. **P20 31 Jan-7 Feb:** whether Smoobu's £975.36 is the guest total or the host payout, and what Airbnb displayed at booking, are NOT CHECKED; the 0.550x / 0.647x-after-Weekly gap is left to the channel section.
7. P20 Airbnb capacity 6 vs policy 4 (21st day); who changed it is NOT CHECKED.
8. P13 9 Dec orphan (tonight): outside today's price window (starts 10 Dec); NOT CHECKED here.
9. P02 and P03 percentiles are PriceLabs only; P03's compset mixes all bedroom counts and its 3 BR figures are not date-specific. No OTA comps exist for either.
10. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
11. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
