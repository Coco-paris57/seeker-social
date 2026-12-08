# Competitor positioning: WEST + HERTS (D = 2026-12-08)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only. PriceLabs: **10 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 6-8 Dec) for 3064856, 3090701, 3547481 and 2999946: **0 entries.** The last edits are still Reyhan's 2 Dec entries, so every overnight move below came from the engine.
2. `get_listing_prices` reason=true, 3064856, 15 Dec.
3. `get_listing_prices` reason=true, 3064856, 4 Jan.
4. `get_listing_prices` reason=true, 3090701, 15 Dec.
5. `get_listing_prices` reason=true, 3090701, 7 Jan.
6. `get_neighbourhood_data` (detail) 3064856: 2 BR median **216** (n=114; 7 Dec 219).
7. `get_neighbourhood_data` (detail) 3547481: 2 BR median **252** (n=148; 7 Dec n=149).
8. `get_listing_prices` reason=true, 3547481, 7 Jan.
9. `get_neighbourhood_data` (detail) 2999946 (P02): Nearby Listings, 1 BR, n=211, median 192.
10. `get_neighbourhood_data` (detail) P03 Channex listing: Nearby Listings, all bedroom counts 0-5 (compset size 328); 3 BR category n=29, median 425.

**Market did not move.** Market P50, 7 Dec -> 8 Dec, moved by at most **±2.4%** (P13) and **±4.2%** (P20: 24 Jan 192 -> 184, 25 Jan 195 -> 188, 31 Jan 199 -> 193) on every date to 31 Jan.

**OTAs:**
- **Airbnb:** I fetched 26 listing pages at **2026-12-08 07:05:37-07:06:14Z** (all HTTP 200). Searches ran **07:06:39-07:19:29Z** with the same scripts, search boxes, comp ids and 4-adult search parameter as 18 Nov-7 Dec; 0 failed requests. Default stays today (Tuesday): **11-13 Dec** (next Fri-Sun), **15-17 Dec** (Tue-Thu) and **7-9 Jan** (30 days out). I kept every 7 Dec stay that has not started, and added 9-11 Dec, 23-25 / 23-27 Dec (P13), 23-25 Dec (P20), 6-8 / 7-10 Jan.
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 15-17 Dec, 4-adult search parameter) at 07:09:29Z returned the AWS WAF challenge (HTTP 202, `awsWafCookieDomainList`). Not retried, not bypassed.

**Method** (unchanged): price = Airbnb all-in total / nights, after any offer shown; it **includes the £150 cleaning** plus any Airbnb guest fee; taxes are not shown separately. Line = comp median x (1 + `quality_premium`). `quality_premium(4.36, 4.79)` and `(4.31, 4.79)` both give **-0.15** (cap). For P20 the tool gives +0.08 (5.0 vs 4.80); I keep the judgement line x0.85 because 3 reviews prove nothing. `recommend` inputs from kpi_pack 8 Dec (`pricelabs_occ_next_30_incl_blocks` / `market_occ_30`): **P13 53% vs 46%** (7 Dec 57% / 46%; **lead now +7 pts, below the tool's 10-pt raise threshold**) and **P20 67% vs 38%** (7 Dec 70% / 39%). Airbnb factor = (Airbnb total - £150) / sum of today's PriceLabs `price`: **0.765-0.767** at 28 days or less, **0.810-0.811** on 5-night stays and 4-7 Jan, **0.854-0.857** on stays straddling day 28, **0.900-0.902** beyond.

**Comp sets: the same ids as 18 Nov-7 Dec. None replaced; all 23 active** (every comp returned on at least 2 priced stays today, e.g. 1761224847419174970 on 14-17 / 15-17 Dec).

**Ratings and reviews** (listing pages 8 Dec 07:05-07:06Z). One comp changed: 1014671215040555613 4.78 (18) -> **4.79 (19)**. Ours unchanged: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3). Comp medians: P13 **4.79 / 14** (was 4.78 / 14), P20 **4.80 / 18**. Review gap vs comp median: 3090701 **-3**, 3064856 **-1**, P20 **-15**.

**P20 Airbnb capacity: still 6 (20th day).** Our page shows `personCapacity` **6** at 07:06Z; policy `listing_facts.P20.max_guests` says 4 ("do not propose raising it"). It stays **confirm or revert** for Corentin; I propose nothing. Searches use the 4-adult parameter and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 7 Dec (Airbnb):**
- **P13:** 85 comp pairs, all within **±10.6%**. **The plain 18-24 Dec comp 1014671215040555613 fell again on 21-23 Dec £226 -> £202 (-10.6%) and 22-24 Dec £252 -> £229 (-9.1%)** (third day of cuts); it held on 18-21 (£181.33 -> £182) and 19-21 (£207.50 -> £208.50). 1435433076956934058 (lift/skyline) fell 3.6-4.1% on 15-20 Dec. Everything else within ±3.3%. **Ours: 3064856 +4.4% to +6.0% on every 13-22 Dec stay; -3.7% to -13.5% on every January stay that includes 3-6 Jan.** 3090701 within ±1% on December; 3-6 / 4-7 Jan -6.0% to -6.2%, 6-9 Jan +3.0%.
- **P20:** 154 pairs, all within ±14.1%. **Four comps rose 9-11% on 14-19 Dec** (27538942 £380 -> £422, 51380799 £330 -> £365, 757342335233586120 £188 -> £206, 790672189611831800 £196 -> £215 on 14-18 Dec), 1684834789445533643 fell 4% on every December stay, **1516006875488990547 rose 8.6-14.1% on 4-9 Jan**. 1568001017881493647 11-13 Dec -7.3%. Ours: 14-19 Dec -1.5% to -2.2%, 26 Dec -0.3% (£596 -> £594), 3-6 Jan -5.6%, 4-7 Jan -4.6%, 6-9 Jan +4.2%, 10-21 Jan 0% to -0.8%.

**Rows written:** I appended **2,595 rows** to `data/snapshots/2026-12-08/comps.csv` under `flock` on `.comps.csv.lock` (the file was already present - another agent had copied it forward - so I only appended; it now has 81,883 lines). Breakdown: kept comps P13 319 (11 x 29 stays) and P20 300 (12 x 25); ours `P13:ours` 58 and `P20:ours` 25; wider 2-bed sample `P13:wide` 916 and `P20:wide` 977. A blank price with "NOT RETURNED" in `source` means the comp was not returned for that stay. I also appended **55 rows** (our Airbnb displayed prices) to `channel_checks.csv` under `.channel_checks.csv.lock` (now 1,551 lines). Filter `source` on "comp-west", "checked 2026-12-08" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-12-08')` + `positioning.comp_summary`, filtered by stay, gives the same numbers as the tables:
- P13 15-17 Dec (3064856 £210.00): n=8, median 215.25, P50, -2.4%.
- P13 13-16 Dec (£188.00): n=2, median 214.50, P0, -12.4%.
- P13 14-17 Dec (£185.67): n=4, median 204.33, P25, -9.1%.
- P13 6-9 Jan (£218.33): n=8, median 200.67, P62, +8.8%.
- P20 14-18 Dec (£255.50): n=8, median 289.25, P25, -11.7%.
- P20 7-10 Jan (£243.67): n=12, median 269.33, P33, -9.5%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-08 07:06-07:19Z)
- A blank cell means the comp was not returned for that stay (booked or min stay). "Not returned" for us means booked/blocked, min stay not met, or unbookable.
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED. Cleaning is INCLUDED in every cell.
- Platform: Airbnb; check date: 2026-12-08. P13 search box centre 51.50882, -0.23425; P20 51.49601, -0.01586. Exact per-stay check times are in `source`.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 7 Jan-9 Jan | 9 Dec-10 Dec | 9 Dec-11 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 21 Dec-23 Dec | 22 Dec-24 Dec | 23 Dec-25 Dec | 23 Dec-27 Dec | 14 Dec-19 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 3 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 6 | 4.86 (14) | Garden view/balcony; Guest favourite; free cancellation |  | 223.5 |  |  |  |  |  | 210 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | Paid parking; Guest favourite; free cancellation |  | 207 | 244 |  |  | 207 | 198.67 | 198.67 | 198.67 | 203 |  |  |  |  |  |  |  |  |  |  | 194.6 | 235.67 | 235.67 | 235.67 | 244 | 235.67 | 235.67 | 229 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  |  | 207.5 |  |  |  |  |  |  | 190 |  |  | 236.67 |  |  |  |  |  |  |  |  | 190.67 | 190.67 | 191.33 | 207 | 189.67 |  | 176.4 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 239 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 230 | 230 | 224.67 | 247 | 219.33 | 214 | 206.8 | 225.33 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 182.67 | 187.33 |  | 192.67 | 202 | 170.4 | 200.67 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  | 162.5 | 161 |  |  |  |  | 151.67 |  |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 139.67 | 149.5 | 147.33 | 154.67 | 131.8 | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | none listed |  | 202 | 233.5 |  |  |  |  |  | 177 | 178 | 182 | 210 | 182 | 208.5 | 181.33 | 202 | 202 | 229 | 260.5 | 228 |  | 208.67 | 208.67 | 208.67 | 233.5 | 208.67 | 208.67 | 188.4 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5.0 (10) | Lift; skyline view |  | 408.5 | 442 |  |  |  |  |  | 394.33 | 417 | 440 | 477 |  |  |  |  |  |  |  |  |  | 444.67 | 444.67 | 436.33 | 446.5 | 433.33 | 430.33 | 428.2 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 258 |  |  | 221 | 234.5 | 230.33 | 246 | 254 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5.0 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  | 378.5 | 331.5 |  | 308.5 |  |  |  | 363.67 | 363.67 | 363.67 | 378.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 316.67 |  | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.71 (14) | Paid parking; garden |  | 162.5 | 167.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 152.5 | 151.67 | 161.67 | 133 | 161.67 |
| **Comp median (n)** | | | 4.79 (14) | | - (0) | **215.25** (8) | **236.25** (8) | - (0) | **264.75** (2) | **220.75** (2) | **214.50** (2) | **204.33** (4) | **254.00** (5) | **203.00** (5) | **363.67** (3) | **378.50** (3) | **209.33** (2) | **208.50** (1) | **181.33** (1) | **202.00** (1) | **202.00** (1) | **229.00** (1) | **260.50** (1) | **228.00** (1) | **194.60** (1) | **208.67** (7) | **199.67** (8) | **200.00** (8) | **233.50** (7) | **200.67** (8) | **211.33** (8) | **182.40** (8) | **217.00** (8) |
| Wider 2-bed sample median (n) | | | | | 288.50 (26) | 230.00 (49) | 241.50 (42) | 338.00 (14) | 258.50 (29) | 252.75 (40) | 232.67 (45) | 219.00 (41) | 236.00 (49) | 240.67 (37) | 255.67 (29) | 297.75 (26) | 260.00 (35) | 287.50 (15) | 256.50 (28) | 264.00 (22) | 267.50 (26) | 279.25 (22) | 278.50 (18) | 313.00 (37) | 227.60 (37) | 214.67 (46) | 226.67 (47) | 231.67 (41) | 237.00 (44) | 225.83 (46) | 230.33 (47) | 207.30 (46) | 215.67 (47) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | **230.00** (strike £514 -> £460) | not returned | not returned | not returned | **236.00** (strike £528 -> £472) | **208.67** | **206.00** | **206.33** (strike £701 -> £619) | **211.67** | **220.67** | **251.00** | **224.33** (strike £765 -> £673) | **251.50** | **226.67** | **249.00** | not returned | not returned | not returned | not returned | **198.80** (strike £1,087 -> £994) | **215.00** (strike £733 -> £645) | **224.67** | **233.33** | not returned | **232.33** | **221.00** | **204.00** (strike £1,117 -> £1,020) | **212.00** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | **210.00** (strike £467 -> £420) | not returned | not returned | not returned | **215.00** | **188.00** (strike £637 -> £564) | **185.67** (strike £629 -> £557) | **186.33** | **191.00** | **198.67** (strike £674 -> £596) | **228.00** (strike £510 -> £456) | **202.00** | **229.00** (strike £512 -> £458) | **204.00** (strike £693 -> £612) | **226.50** (strike £507 -> £453) | not returned | not returned | not returned | not returned | **177.00** (strike £967 -> £885) | **190.00** | **198.00** (strike £644 -> £594) | **210.00** | not returned | **218.33** | **218.00** | **180.00** (strike £983 -> £900) | **215.33** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 7 Jan-9 Jan | 14 Dec-17 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-19 Dec | 14 Dec-19 Dec | 20 Dec-23 Dec | 22 Dec-25 Dec | 23 Dec-25 Dec | 21 Dec-22 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 27 Dec-29 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 281 | 279 | 281 | 281 |  | 277.8 | 281 | 281 |  |  |  | 290.25 |  | 281 | 281 | 281 |  | 281 | 281 | 281 | 281 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation | 299 |  | 288.5 |  |  |  |  |  |  |  |  |  |  |  |  |  | 257.67 | 257.67 | 257.67 | 288.5 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  | 321 | 304.5 |  |  |  |  |  |  |  | 393.33 | 403.5 |  |  |  | 403.5 | 294.67 | 294.67 | 294.67 | 304.5 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.85 (59) | Lift; 2 bath |  |  |  | 294.67 | 295.25 | 307.67 | 328.67 |  | 299 | 325.33 | 370.67 |  |  |  |  |  | 320 | 315 | 302.33 |  | 291 | 282 | 280 | 291 | 290.33 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.60 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 424 | 421.5 | 382.67 | 382.67 |  | 420 | 382.67 | 382.67 |  |  |  | 380.25 |  | 382.67 | 382.67 | 382.67 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  | 283.5 | 222 | 283.33 | 283.25 | 283.33 | 289.67 | 293 | 287.2 | 299.33 | 294.67 | 292 | 374 |  |  |  | 212 | 212 | 212 | 212 | 218.67 | 225.33 | 232 | 239.67 | 232 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 226.5 | 247 | 224.33 | 214.5 | 206 |  |  |  | 206 | 224.67 | 253.5 |  |  |  | 281.5 |  | 227 | 227 | 247 | 227 | 227 | 227 |  | 227 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 368.67 | 365.25 | 333.33 | 333.33 |  | 363.2 | 333.33 | 333.33 |  |  |  | 329.75 |  | 333.33 | 333.33 | 333.33 |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  |  |  |  |  | 504 |  |  |  | 219.67 | 219.67 | 219.33 |  | 217 | 216.67 | 200.33 | 215.67 | 206.33 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  |  | 181 | 185 |  |  |  |  |  | 209 | 248 |  |  |  |  |  | 222.67 | 222.33 | 204 | 206.5 | 184.67 | 167.33 | 167.33 | 169 | 172 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 209 | 264 | 212.67 | 205.75 | 194.33 |  |  |  | 194.33 |  |  |  |  |  |  | 250 | 250 | 250 | 264 | 250 | 250 | 250 | 250 | 250 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Guest favourite | 310 | 326 | 322.5 | 306 | 296 | 306 | 309 | 330.5 | 291.8 | 348.67 | 370 | 390 |  |  | 360 | 390 | 298.33 | 290 | 290 | 310 | 298.33 | 306.67 | 298.33 | 306.67 | 290 |
| **Comp median (n)** | | | 4.80 (18.0) | | **304.50** (2) | **283.50** (5) | **264.00** (7) | **283.33** (9) | **289.25** (8) | **294.67** (8) | **318.83** (6) | **311.75** (2) | **295.40** (6) | **299.33** (9) | **333.33** (9) | **341.00** (4) | **439.00** (2) | - (0) | **344.88** (4) | **390.00** (3) | **281.00** (11) | **269.33** (12) | **269.33** (12) | **264.00** (7) | **269.33** (12) | **269.33** (12) | **268.83** (12) | **281.00** (11) | **269.33** (12) |
| Wider 2-bed sample median (n) | | | | | 394.00 (29) | 279.25 (52) | 261.00 (47) | 260.00 (53) | 271.50 (52) | 269.67 (47) | 309.00 (51) | 314.00 (41) | 288.10 (56) | 347.33 (45) | 344.17 (48) | 355.00 (37) | 416.50 (16) | 395.00 (17) | 421.50 (36) | 385.25 (28) | 234.00 (59) | 222.00 (49) | 232.67 (49) | 249.50 (48) | 236.67 (50) | 241.67 (56) | 232.00 (53) | 244.67 (62) | 232.50 (54) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5.0 (3)** | | 6 | | | not returned | not returned | not returned | **260.00** | **255.50** (strike £1,176 -> £1,022) | **269.67** (strike £925 -> £809) | **283.33** | **322.00** | **254.80** (strike £1,472 -> £1,274) | not returned | not returned | not returned | not returned | **594.00** | not returned | not returned | **245.33** (strike £840 -> £736) | **255.67** | **260.00** | not returned | **256.67** | **243.67** (strike £808 -> £731) | **231.67** (strike £813 -> £695) | **238.33** (strike £837 -> £715) | **240.00** (strike £852 -> £720) |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight, and why: 3064856's occupancy adjustment re-tiered in both directions; no edit
PriceLabs `price`, 7 Dec -> 8 Dec (raw price files; status from today's file):

| Nights | 3064856 | 3090701 | Status |
|---|---|---|---|
| **9 Dec** (orphan) | 130 -> **139** (+6.9%) | 159 -> **160** | open, `unbookable` 1, min 2 |
| 10-12 Dec | +6.7% to +7.9% | +0% to +1.4% | 3090701 Booked (Airbnb 10-13 Dec) / 3064856 Blocked (twin): no revenue effect |
| **13-21 Dec** | 174/168/163/165/170/179/192/183/185 -> **186/180/175/177/182/193/207/195/201** (+6.6% to +8.6%) | 213/205/200/202/208/219/235/225/226 -> **213/207/201/203/208/222/238/223/231** (-0.9% to +2.2%) | open, min 2 |
| 22 Dec | 175 -> 187 (+6.9%) | 215 -> 214 | 3064856 **Booked (Check-In)**; twin Blocked |
| **23 Dec** | **255 -> 190 (-25.5%)** | **275 -> 217 (-21.1%)** | **3064856 Booked; twin Blocked** |
| 24-26 Dec | 253/255/258 -> 228/228/231 (-9.9% to -10.6%) | -2.2% to -2.5% | Booked / Blocked |
| 27 Dec-2 Jan | -9.2% to -10.8% | -0.9% to -3.1% | 3090701 Booked (Airbnb 27 Dec-3 Jan) / 3064856 Blocked |
| **3-5 Jan** | 203/205/204 -> **182/183/183** (-10.3% to -10.7%) | 220/222/221 -> 215/216/216 (-2.3% to -2.7%) | open, min 3 |
| **6 Jan** | 218 -> **182 (-16.5%)** | 220 -> 214 (-2.7%) | open, min 3 |
| **7 Jan** | 184 -> **195 (+6.0%)** | 182 -> **213 (+17.0%)** | open, min 3 |
| 8-31 Jan | -1.1% to +1.1% | -1.7% to +0.6% | open, min 3 |

**Breakdowns today (reason=true):**
- **3064856, 15 Dec (175):** base 270 x seasonality -1% x demand -9% = 244 -> **occupancy-based adjustment (OBA) -25%** -> 183 -> **booking recency -7%** (custom) -> 170 -> DSO +3% -> **175**. On 6 Dec the same night had OBA **-30%** and recency -6%. So **the +7% on 9-22 Dec is the OBA moving from -30% to -25%** (0.75 / 0.70 = +7.1%).
- **3064856, 4 Jan (183):** 270 x seasonality -17% x demand 0% = 224 -> **OBA -10%** -> 201 -> recency -7% -> 187 -> DSO -2% -> **183**. Yesterday's 205 = 224 x 0.93 x 0.98 exactly, i.e. **OBA 0% yesterday** (inference from the arithmetic; the 7 Dec breakdown was not pulled). So **the -10% on 24 Dec-6 Jan is the OBA moving from 0% to -10%** in the band beyond about 15 days.
- **3090701, 15 Dec (201):** 244 -> **OBA -20%** -> 195 -> DSO +3% -> **201. No recency factor** (as on 6 Dec). Unchanged, which is why the twin is flat.
- **3090701, 7 Jan (213):** 270 x seasonality -18% x demand -1% = 221 -> **OBA -1%** -> 217 -> DSO -2% -> **213**. Yesterday's 182 = 221 x 0.84 x 0.98, i.e. OBA about -16% when 7 Jan was 31 days out (inference). **7 Jan is now 30 days out: the same boundary step as 6 Jan yesterday and 5 Jan the day before.** 3064856's 7 Jan rose only +6% because its own OBA in that band is now negative (195 is consistent with 221 x OBA ~-3% x 0.93 x 0.98; breakdown not pulled - inference).
- **Why 3064856's OBA re-tiered is NOT CHECKED.** No log entry, no base/min change, no new P13 reservation (reservations.csv unchanged for P13). The twins' PriceLabs occupancy next 30 went 57% -> 53% overnight (Dispatcher); whether that drives the step is NOT CHECKED. Only 3064856 (Aggressive OBA profile per 6 Dec) moved; 3090701 (Market Driven) did not.

### 23-27 Dec: all sold. 23 Dec 255 -> 190 has no revenue effect
- **Booked: yes.** reservations.csv: Booking.com **22-27 Dec on 3064856, confirmed, made 16 Nov, £840.75** (5 nights; £168.15/night as paid). 3090701 is Blocked on those nights (linked twin). 27 Dec-3 Jan is the Airbnb stay on 3090701 (confirmed, made 26 Oct); 3064856 Blocked.
- **Percentile, PriceLabs market (2 BR Nearby, n=114):** 23 Dec P25 203 / **P50 256** / P75 333 / P90 424. **3064856 190 = below P25, -26% vs P50; 3090701 217 = P25-P50, -15%.** 24-26 Dec: 3064856 228-231 = P25-P50, -13% to -19%; twin 268-272 = P25-P75, -5% to +2%.
- **Airbnb like-for-like:** only the plain comp 1014671215040555613 is returned: **23-25 Dec £260.50, 23-27 Dec £228.00** (n=1; wider sample medians £278.50, n=18 and £313.00, n=37). Ours not returned (booked). **Estimate if open** (factor 0.766 + £150): 23-27 Dec **3064856 £205.45 (-9.9% vs the one comp; wider P3) / 3090701 £233.98 (+2.6%; wider P19)**.
- **Supported: no action (0%).** One-line reason: every night 22 Dec-2 Jan is sold on one twin or the other, so the engine's cuts there change nothing we earn; they matter only if a stay cancels, and then the 7 Dec level (about at the one comp) is the evidence-backed one.

### Default stays
| Default stay | Ours | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| 11-13 Dec (Fri-Sun) | booked (3090701, Airbnb 10-13 Dec) / blocked twin | none returned (0) | (26, 288.50) |
| **15-17 Dec (Tue-Thu)** | **3064856 £210.00 (strike £467 -> £420): P50, -2.4%; 3090701 £230.00 (strike £514 -> £460): P62, +6.9%** | **215.25 (8)** | (49, 230.00): P27 / P49 |
| 7-9 Jan (30 days out) | not returned: min 3 (PriceLabs 195/184; 213/180) | **236.25** (8) | (42, 241.50) |

### 9-13 Dec and the 9 Dec orphan: hold (0%). The blocker is min 2, not price
- **9 Dec:** PriceLabs **139 / 160** (from 130 / 159; the OBA step), `unbookable` 1, min 2 (Reyhan's 29 Nov override; **confirm or revert**). 10-12 Dec is booked (3090701, Airbnb 10-13 Dec) and blocked on the twin, so 9 Dec can only sell as one night. 13 Dec reopens (min 2).
- **Comps, 9-10 Dec (1 night):** like-for-like **n=0** (fourth day). Wider 1-night 2-bed sample **n=14, median £338.00** (lowest £225). 9-11 Dec: n=2 (£221.00 / £308.50), median £264.75.
- **Estimate** if 9 Dec sold as 1 night (0.766 + £150): **£256.47 (3064856) / £272.56 (3090701) = P7 / P14 of the wider sample, -24% / -19% vs its median.** Market (PriceLabs) 9 Dec P25 176 / P50 214: 139 / 160 are **below P25 (-35% / -25%)** at 41% market occupancy.
- **Supported: hold (0%).** One-line reason: one night is already near the bottom of the wider set, so price is not what keeps it empty; it sells only if min stay is 1, and today is the last day it can sell.

### 13-21 Dec
Cheaper twin (3064856) first. Values today, 7 Dec in brackets.

| Stay | Ours 3064856 / 3090701 (7 Dec) | Comp median (n) | Pctl / vs median (3064856; 3090701) | vs line x0.85 (3064856) | Wider pctl 3064856 / 3090701 (n, median) | PL avg 3064856 vs mkt P50 (mkt occ) | `recommend` (53% vs 46%) 3064856 |
|---|---|---|---|---|---|---|---|
| 13-15 Dec | 215.00 / 236.00 (206.00 / 235.00) | 220.75 (2) | P50 -2.6%; P100 +6.9% | +14.6% | P15 / P33 (40, 252.75) | 183.0 vs 214.5 (39%) | hold |
| **13-16 Dec** | **188.00** / 208.67 (179.00 / 207.67) | 214.50 (2) | **P0 -12.4%**; P50 -2.7% | +3.1% | P7 / P24 (45, 232.67) | 180.3 vs 215.0 (36%) | raise +5% |
| **14-17 Dec** | **185.67** / 206.00 (176.67 / 205.00) | 204.33 (4) | **P25 -9.1%**; P50 +0.8% | +6.9% | P20 / P39 (41, 219.00) | 177.3 vs 215.7 (31%) | raise +5% |
| **15-17 Dec (default)** | **210.00** / 230.00 (new) | **215.25 (8)** | **P50 -2.4%**; P62 +6.9% | +14.8% | P27 / P49 (49, 230.00) | 176.0 vs 217.5 (31%) | hold |
| 15-18 Dec | 186.33 / 206.33 (177.00 / 205.67) | 254.00 (5; 2 lift/skyline comps £394 / £364) | P20 -26.6%; P40 -18.8% | skewed | P10 / P20 (49, 236.00) | 178.0 vs 221.0 (33%) | raise +5% |
| **16-19 Dec** | **191.00** / 211.67 (181.33 / 210.67) | 203.00 (5) | **P40 -5.9%**; P60 +4.3% | +10.7% | P5 / P19 (37, 240.67) | 184.0 vs 229.0 (38%) | raise +5% |
| 14-19 Dec (5 n) | 177.00 / 198.80 (167.00 / 197.60) | 194.60 (1) | P0 -9.0%; P100 +2.2% | +7.0% | P0 / P19 (37, 227.60) | 181.4 vs 223.0 (35%) | raise +5% |
| 17-20 Dec | 198.67 / 220.67 (188.00 / 219.00) | 363.67 (3; skewed) | P33; P33 | skewed | P3 / P21 (29, 255.67) | 194.0 vs 239.7 (47%) | raise +5% |
| 18-20 Dec | 228.00 / 251.00 (217.00 / 249.00) | 378.50 (3; skewed) | P33; P33 | skewed | P12 / P27 (26, 297.75) | 200.0 vs 245.5 (52%) | raise +5% |
| **18-21 Dec** | **202.00** / 224.33 (191.33 / 223.33) | 209.33 (2: £236.67 / £182.00) | **P50 -3.5%**; P50 +7.2% | +13.5% | **P6 / P17** (35, 260.00) | 198.3 vs 247.0 (53%) | hold |
| **19-21 Dec (min 2)** | **229.00** / 251.50 (218.50 / 251.00) | **208.50 (1)** | **P100 +9.8%**; P100 +20.6% | +29.2% | P7 / P33 (15, 287.50) | 201.0 vs 250.5 (56%) | hold |
| 19-22 Dec | 204.00 / 226.67 (193.00 / 225.00) | 181.33 (1) | P100 +12.5%; P100 +25.0% | +32.4% | P7 / P21 (28, 256.50) | 201.0 vs 250.7 (55%) | hold |
| 20-22 Dec | 226.50 / 249.00 (216.00 / 248.00) | 202.00 (1) | P100 +12.1%; P100 +23.3% | +31.9% | P9 / P32 (22, 264.00) | 198.0 vs 250.5 (54%) | hold |

Correction to 7 Dec gap 4: 19-22 and 20-22 Dec **check out on 22 Dec**, so they do not include the booked 22 Dec night; Airbnb returning them is correct.

**What the evidence supports:**
- **13-19 Dec: 3064856 about -3% vs comp median (range -6% to 0%), i.e. a further +3% to +7% on 3064856's open 13-19 Dec nights only; 3090701 unchanged.** The engine already delivered about +7% overnight (OBA -30% -> -25%; Airbnb all-in +4.4% to +6.0%), which is roughly half of the +10-15% supported on 7 Dec. 3064856 now sits at **P0-P50, -2.4% to -12.4%** on the clean stays (13-16, 14-17, 15-17, 16-19 Dec; n=2-8; centre about -6%), +3% to +15% over the x0.85 line, P5-P27 of the wider set and **16-20% under market P50**. The twin sits **P50-P62, -2.7% to +6.9%**. With the occupancy lead down to +7 pts, `recommend` gives raise +5% only where 3064856 is under P50, hold elsewhere.
- **t-p13-recency-0512 (resized):** do **one** of the two levers, not both. Removing 3064856's -7% recency factor = **+7.5%** (top of the range); matching its OBA profile to the twin's (-25% -> -20%) = **+6.7%**; a DSO step of +5% on 13-19 Dec = the centre. Doing both (yesterday's ~+14%) would now put 3064856 at the twin's level (175 x 1.147 = 201 vs 201), which breaks the "slightly different prices" twin rule. Corentin's call. **Upper-bound value:** 3064856 13-19 Dec PriceLabs sum £1,300; +5% = +£65 x 0.766 x 0.53 = **about £26** (estimate; elasticity unmeasured).
- **18-22 Dec: hold today's engine level (0%), range -5% to 0%. No rise.** The engine added +6.6% to +8.6% on 18-21 Dec too; 3064856 is now **P50 / -3.5% on 18-21 Dec (n=2) and +9.8% to +12.5% over the one plain comp on 19-22 Dec** (which cut 21-24 Dec again by 9-11%). It is still P6-P9 of the wider set and 20% under market P50, so no cut either. Reyhan's +5% on 19-21 Dec stays **confirm or revert** (no new proposal).
- **One-line reason:** the comps did not move on 13-19 Dec while 3064856 rose 7%, which closes about half the gap found on 7 Dec; the rest (about +5%) is what a 0.45-star rating gap and a +7-pt occupancy lead still support.

### January twins (a-p13-base-0312: base 270 vs 250; PriceLabs `recommended_base` **250 / 250**, unchanged)
| Stay | Ours 3064856 / 3090701 (7 Dec) | Comp median (n) | Pctl / vs median (3064856; 3090701) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | **Estimate at base 250** (3064856 / 3090701; pctl; vs median) |
|---|---|---|---|---|---|---|---|
| 7-9 Jan (default) | not returned (min 3) | 236.25 (8) | | | (42, 241.50) | 189.5 / 196.5 vs 202.0 (19%) | |
| 6-8 Jan | not returned (min 3) | 233.50 (7) | | | (44, 237.00) | | |
| 3-6 Jan | **190.00** / 215.00 (215.33 / 229.33) | 208.67 (7) | **P29 -8.9%**; P57 +3.0% | +7%; +21% | P37 / P50 (46, 214.67) | 182.7 / 215.7 vs 200.3 (22%) | 179.56 / 202.96; P29 / P43; -13.9% / -2.7% |
| 4-7 Jan | **198.00** / 224.67 (229.00 / 239.00) | 199.67 (8) | **P50 -0.8%**; P62 +12.5% | +17%; +32% | P40 / P49 (47, 226.67) | 182.7 / 215.3 vs 199.3 (21%) | 187.00 / 211.50; P38 / P62; -6.3% / +5.9% |
| 5-8 Jan | 210.00 / 233.33 (232.00 / 237.00) | 200.00 (8) | P62 +5.0%; P75 +16.7% | +23%; +37% | P39 / P51 (41, 231.67) | 186.7 / 214.3 vs 199.3 (21%) | 197.95 / 219.88; P50 / P62; -1.0% / +9.9% |
| 6-9 Jan | 218.33 / 232.33 (226.67 / 225.67) | 200.67 (8) | P62 +8.8%; P75 +15.8% | +28%; +36% | P41 / P54 (46, 225.83) | 187.0 / 202.3 vs 201.0 (19%) | 206.01 / 218.80; P50 / P62; +2.7% / +9.0% |
| **7-10 Jan** | **218.00 / 221.00** (new) | 211.33 (8) | **P62 +3.2%; P62 +4.6%** | +21%; +23% | P49 / P49 (47, 230.33) | 186.3 / 189.7 vs 202.0 (18%) | 205.62 / 208.41; P38; -2.7% / -1.4% |
| 3-8 Jan (5 n) | 180.00 / 204.00 (194.40 / 202.60) | 182.40 (8) | P50 -1.3%; P62 +11.8% | +16%; +32% | P37 / P46 (46, 207.30) | 185.0 / 214.8 vs 200.0 (22%) | 168.92 / 191.30; P25 / P62; -7.4% / +4.9% |
| 14-17 Jan | 215.33 / 212.00 (217.00 / 214.33) | 217.00 (8) | P50 -0.8%; P50 -2.3% | +17%; +15% | P49 / P45 (47, 215.67) | 183.7 / 179.7 vs 202.7 (12%) | 203.23 / 199.89; P38 / P25; -6.3% / -7.9% |

- **7 Jan (+6% / +17%):** the 30-day boundary step (3090701 OBA about -16% -> -1%, breakdown above). Stays including it: **7-10 Jan P62, +3.2% / +4.6%**; 6-9 Jan P62 / P75. Market 7 Jan P50 200: 3064856 195 = P25-P50 (-3%), 3090701 213 = P50-P75 (+6%).
- **Today at base 270:** 3064856 **P29-P62, -8.9% to +8.8% (centre about -1%)** after its -10% OBA step; 3090701 **P50-P75, -2.3% to +16.7% (centre about +12%)**. n=7-8 comps rated 4.27-5.0 (median 4.79); every January comp moved within ±3.3% overnight. Market occupancy 12-22%.
- **Base 250 (estimate: today's price x 250/270, same Airbnb factor + £150):** 3064856 **P25-P50, -13.9% to +2.7% (centre about -6%)**; 3090701 **P25-P62, -7.9% to +9.9% (centre about +5%)**; the flat averages about the median.
- **Supported: base 250 (about -7% from 270), no new discount on top; the flat about -5% to 0% vs median.** One-line reason: with a 0.43-0.48-star gap, 12-22% market occupancy and the twin still at P50-P75 (+12% centre), nothing supports 270; 3064856's overnight -10% is an engine band step that can reverse, so it does not change the base case, though it makes the case weaker than on 7 Dec (3064856 would sit about -6%, still above its x0.85 line). Base 270 is Reyhan's 2 Dec edit, so a-p13-base-0312 stays **confirm or revert; the evidence supports 250**. If base goes to 250, scale the December DSOs x 270/250, or 13-19 Dec on 3064856 falls a further 7.4%, undoing the overnight gain.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb capacity 6)

**No edits since 2 Dec** (`get_user_logs` 6-8 Dec: 0 entries). Base 330, min 180, max 1800 unchanged (listings.csv 8 Dec; `recommended_base` 334). PriceLabs `price`, 7 Dec -> 8 Dec:
- **14-18 Dec (open): -1.1% to -2.9%** (281/281/277/324/338 -> 278/276/269/316/329).
- **23 Dec: 319 -> 298 (-6.6%). Booked:** inside the Airbnb stay 19-26 Dec (confirmed, made 6 Nov; PriceLabs `booking_status` Booked). **No revenue effect.** 19-25 Dec moved -0.7% to -1.5% (also booked).
- **26 Dec (open, min 1): 583 -> 580 (-0.5%).** 27 Dec-2 Jan booked (Airbnb 27 Dec-3 Jan).
- **3-6 Jan: 258/263/257/246 -> 251/260/255/247** (-2.7% to +0.4%). **7 Jan: 201 -> 236 (+17.4%).** 8-31 Jan within -2.3% to +2.0%. Lowest January night 190 (10 Jan): **min 180 not binding**.
- **Why 7 Jan rose (reason=true):** base 330 x **seasonality -22%** = 256, x demand -6% = 241, x **OBA +0%**, x Reyhan's DSO -2% = **236**. Yesterday's 201 = 241 x 0.85 x 0.98, i.e. OBA about -15% when 7 Jan was 31 days out (inference). **The same 30-day boundary step as 6 Jan yesterday.**

| Stay | Ours 8 Dec (7 Dec) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (67% vs 38%) |
|---|---|---|---|---|---|---|---|---|
| 11-13 Dec (Fri-Sun default) | booked (Airbnb 6-14 Dec) | 304.50 (2) | comps only | | (29, 394.00) | | | |
| 15-17 Dec (Tue-Thu default) | not returned (min 3; PriceLabs 276/269) | **283.50** (5) | comps only | | (52, 279.25) | 272.5 vs 211.0 (35%) | | |
| 7-9 Jan (30-day default) | not returned (min 3; PriceLabs 236/205) | **264.00** (7) | comps only | | (47, 261.00) | 220.5 vs 192.0 (16%) | | |
| 14-17 Dec | 260.00 (264.00) | 283.33 (9) | P33 / -8.2% | +8.0% | P49 (53, 260.00) | 274.3 vs 211.0 (36%) | 0.765 | raise +10% |
| **14-18 Dec (4 n)** | **255.50** (strike £1,176 -> £1,022; 260.00) | 289.25 (8) | **P25 / -11.7%** | **+3.9%** | P42 (52, 271.50) | 284.8 vs 212.8 (37%) | 0.766 | raise +10% |
| 15-18 Dec | 269.67 (strike £925 -> £809; 275.00) | 294.67 (8) | P25 / -8.5% | +7.7% | P49 (47, 269.67) | 287.0 vs 213.3 (36%) | 0.765 | raise +10% |
| 16-19 Dec | 283.33 (289.67) | 318.83 (6) | P17 / -11.1% | +4.5% | P37 (51, 309.00) | 304.7 vs 218.0 (38%) | 0.766 | raise +10% |
| 17-19 Dec (min 2) | 322.00 (328.50) | 311.75 (2) | P50 / +3.3% | +21.5% | P51 (41, 314.00) | 322.5 vs 221.0 (39%) | 0.766 | raise +10% |
| 14-19 Dec (5 open nights) | 254.80 (strike £1,472 -> £1,274; 259.80) | 295.40 (6) | P0 / -13.7% | +1.5% | P36 (56, 288.10) | 293.6 vs 215.0 (38%) | 0.766 | raise +10% |
| 20-23 Dec (context) | booked | 299.33 (9) | comps only | | (45, 347.33) | | | |
| **22-25 Dec (booked; estimate if open)** | **est. 281.08** | 333.33 (9) | **P33 / -15.7%** | -0.8% | P35 (48, 344.17) | 301.7 vs 228.0 (39%) | 0.766 (assumed) | n/a (booked) |
| **23-25 Dec (booked; estimate if open)** | **est. 312.46** | **341.00 (4)** | **P50 / -8.4%** | +7.8% | P46 (37, 355.00) | 310.0 vs 232.0 (39%) | 0.766 (assumed) | n/a (booked) |
| 21-22 Dec (context) | booked | 439.00 (2) | comps only | | (16, 416.50) | | | |
| **26 Dec (1 n)** | **594.00** (596.00) | **none returned (0)** | n=0 | | **P65** (17, 395.00) | **580** vs P50 242, P75 316, **P90 430** (42%) | 0.766 | (n=0) |
| 26-30 Dec (context) | 27 Dec booked | 344.88 (4) | comps only | | (36, 421.50) | | | |
| 27-29 Dec (context) | booked | 390.00 (3) | comps only | | (28, 385.25) | | | |
| 3-6 Jan | 245.33 (strike £840 -> £736; 260.00) | 281.00 (11) | P27 / -12.7% | +2.7% | P58 (59, 234.00) | 255.3 vs 193.7 (22%) | 0.765 | raise +10% |
| 4-7 Jan | 255.67 (268.00) | 269.33 (12) | P42 / -5.1% | +11.7% | P69 (49, 222.00) | 254.0 vs 190.3 (20%) | 0.810 | raise +10% |
| 5-8 Jan | 260.00 (261.33) | 269.33 (12) | P50 / -3.5% | +13.6% | P69 (49, 232.67) | 246.0 vs 189.7 (18%) | 0.854 | raise +10% |
| 6-9 Jan | 256.67 (246.33) | 269.33 (12) | P42 / -4.7% | +12.1% | P64 (50, 236.67) | 229.3 vs 190.7 (17%) | 0.901 | raise +10% |
| **7-10 Jan** | **243.67** (strike £808 -> £731; new) | 269.33 (12) | **P33 / -9.5%** | +6.4% | P54 (56, 241.67) | 215.0 vs 192.0 (16%) | 0.901 | raise +10% |
| 10-13 Jan | 231.67 (strike £813 -> £695; 231.67) | 268.83 (12) | P25 / -13.8% | +1.4% | P47 (53, 232.00) | 201.7 vs 187.0 (15%) | 0.901 | raise +10% |
| 14-17 Jan | 238.33 (strike £837 -> £715; 240.33) | 281.00 (11) | P18 / -15.2% | -0.2% | P40 (62, 244.67) | 209.0 vs 192.3 (16%) | 0.901 | raise +10% |
| 18-21 Jan | 240.00 (strike £852 -> £720; 240.00) | 269.33 (12) | P33 / -10.9% | +4.8% | P57 (54, 232.50) | 211.0 vs 189.7 (15%) | 0.900 | raise +10% |

Line = comp median x 0.85 (judgement; the tool gives x1.08). Market percentiles from the Nearby Listings compset (2 BR median 252, n=148). Booked-stay estimates = (sum of today's PriceLabs x 0.766 + £150) / nights; estimates only.

### 14-18 Dec: hold (0%), range 0% to +5%. About -8% to -14% vs comp median, on the x0.85 line
- **Today:** Airbnb 14-18 Dec **£1,022 (£255.50/n), P25, -11.7%** (n=8), +3.9% over the line. 14-17 Dec P33 / -8.2%; 15-18 Dec P25 / -8.5%; 16-19 Dec P17 / -11.1%; 14-19 Dec P0 / -13.7%. We fell 1.5-2.2% overnight (engine) while four comps rose 9-11% on 14-19 Dec; the medians moved little because the set returned differs by stay.
- **One-line reason:** with 3 reviews against 4.80 / 18, about -10% vs the like-for-like median is the supported spot; we are there and 1.5-8% over the x0.85 line, so a cut is not supported and the comp rises allow at most a small step (0% to +5%). `recommend` says +10% because it ignores the review gap.

### 23 Dec (319 -> 298): no action, booked
- Sold (Airbnb 19-26 Dec, made 6 Nov), so the cut changes nothing we earn. **Percentile:** PriceLabs market 23 Dec P25 192 / P50 227 / P75 296 / P90 401: **298 = P75-P90, +31% vs P50**. Airbnb like-for-like **if it were open (estimate):** 23-25 Dec **£312.46 = P50, -8.4%** vs n=4 (£403.50 / £390.00 / £292.00 / £253.50); 22-25 Dec £281.08 = P33, -15.7% (n=9).
- **Supported: no action (0%).** One-line reason: booked; the price matters only on cancellation, and then -8% vs median is already where a 3-review listing should sit.

### 26 Dec (Reyhan +100%, min 1; £580): hold, range -10% to 0%. No rise. The +100% stays confirm or revert
- Airbnb shows **£594** (was £596; no strikethrough today). Room equivalent about **£444** (580 x 0.766), above market **P90 430** (PriceLabs 580 = +35% over P90).
- **Like-for-like: n=0** (fourth day). Wider set: **P65** of 17 one-night 2-beds (median £395.00, from £467.50 on 7 Dec; range £206-£1,050).
- **Booking.com:** about 580 x 1.15 = **£667** room at the +15% markup; computed from policy and **NOT CHECKED** live (WAF).
- **One-line reason:** one orphan night, no priced like-for-like comp, already above market P90 on a room basis; the wider one-night median fell 16% overnight, so a further rise is not supported, and a cut is only worth testing if it is still unsold nearer the date.

### January (7 Jan 201 -> 236): hold (0%), range 0% to +3%
- **Today:** P18-P50, **-3.5% to -15.2%** vs median (n=11-12), on or above the x0.85 line (-0.2% to +13.6%). Wider set P40-P69. PriceLabs is 8-34% over market P50 at 15-22% market occupancy.
- **7 Jan at 236** (engine, 30-day boundary): stays including it are **5-8 Jan P50 / -3.5%, 6-9 Jan P42 / -4.7%, 7-10 Jan P33 / -9.5%**; the 7-9 Jan default comp median is £264.00 (n=7). On PriceLabs' market 236 = **P50-P75 (+24% vs P50 190)**. Within the comp range, so not a cut case.
- **Comp move:** 1516006875488990547 (Thames view, Superhost) rose 8.6-14.1% on 4-9 Jan; 1316210326145130709 +3%. Medians unchanged (£269.33).
- **One-line reason:** the comps held or rose slightly, we sit on the 3-review line, and at 15-22% market occupancy there is no case for more this week. Min 180 (Reyhan, 30 Nov) stays **confirm or revert**; not binding.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). Every night 9 Dec-6 Feb is `Blocked` in PriceLabs and `available` False in prices.csv, so **no move has a revenue effect** and I propose nothing.
- PriceLabs `price` 7 Dec -> 8 Dec: **23 Dec 168 -> 152 (-9.5%)**, **7 Jan 150 -> 139 (-7.3%)**; every other night to 20 Jan within -2.3% to +3.9% (28 Dec 206 -> 214).
- **Percentile, PriceLabs only** (Nearby Listings, 1 BR, n=211, median 192; market P50 moved at most 2.4% overnight):
  - 23 Dec: P25 160 / P50 195 / P75 247 / P90 283 -> **152 is below P25, -22% vs P50**.
  - 7 Jan: P25 138 / P50 172 / P75 214 / P90 253 -> **139 is P25-P50, -19% vs P50**.
- **Supported: none (0%).** One-line reason: intentional block, so there is no demand to price against.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); 22 and 27 Dec are `available` False in prices.csv. No revenue effect; nothing proposed.
- PriceLabs `price` 7 Dec -> 8 Dec: **22 Dec 348 -> 310 (-10.9%)**, **27 Dec 424 -> 456 (+7.5%)**, 21 Dec 323 -> 314 (-2.8%); no other night to 12 Jan moved more than 5%.
- **Percentile, PriceLabs only and not like-for-like** (compset = Nearby Listings, all bedroom counts 0-5, compset size 328 (7 Dec 327); market P50 moved at most 2.9%):
  - 22 Dec: P25 214 / P50 276 / P75 345 / P90 430 -> **310 is P50-P75, +12% vs P50**.
  - 27 Dec: P25 245 / P50 319 / P75 405 / P90 491 -> **456 is P75-P90, +43% vs P50**.
  - Against the compset's **3 BR category** (n=29; summary, not date-specific: P25 352 / P50 425 / P75 529 / P90 638): **22 Dec 310 is below P25 (-27% vs 425); 27 Dec 456 is P50-P75 (+7%)**.
- **Supported: none (0%).** One-line reason: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (no rows in `listings.csv` for 8 Dec). Our price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge, 8 Dec 07:09:29Z; not retried or bypassed): Booking.com comps, our Booking.com prices (incl. the computed ~£667 on P20 26 Dec), P20's Booking.com capacity and the twins on Booking.com.
2. **Why 3064856's OBA moved (-30% -> -25% inside ~15 days, 0% -> -10% beyond) is NOT CHECKED.** The 7 Dec values are inferred from yesterday's prices (only 6 Dec and 8 Dec breakdowns exist); 7 Jan on 3064856 was not broken down. Why 3090701 has no recency factor is still NOT CHECKED.
3. **P13 9 Dec orphan:** whether 8 Dec is still blocked tonight is outside the price window (starts 9 Dec) and NOT CHECKED today; 9 Dec stays `unbookable` under min 2.
4. **Thin like-for-like coverage:** P13 n=0-2 on 11-13, 9-10, 9-11, 13-15, 13-16, 18-21 Dec and n=1 on 19-27 Dec (only 1014671215040555613); P20 n=0-2 on 11-13, 17-19, 21-22 and **26 Dec (n=0, fourth day)**. Only unsold comps can be priced, which biases peak medians. P13 15-20 Dec medians are skewed by the 2 lift/skyline comps.
5. Airbnb factors (0.765-0.767 / 0.810-0.811 / 0.854-0.857 / 0.900-0.902) and strikethroughs are inferred from prices; the rule behind them is NOT CHECKED. The base-250 January figures, the 9 Dec figures, the P13 23-27 Dec and P20 22-25 / 23-25 Dec figures and the +3% to +7% sizing are estimates using these factors.
6. P20 Airbnb capacity 6 vs policy 4 (20th day); who changed it is NOT CHECKED.
7. P02 and P03 percentiles are PriceLabs only; P03's compset mixes all bedroom counts and its 3 BR figures are not date-specific. No OTA comps exist for either.
8. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
9. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
