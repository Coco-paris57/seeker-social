# Competitor positioning: WEST + HERTS (D = 2026-12-07)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only. PriceLabs: **6 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 5-7 Dec) for 3064856, 3090701, 3547481 and 2999946: **0 entries.** The last edits are still Reyhan's 2 Dec entries, so every overnight move below came from the engine.
2. `get_neighbourhood_data` (detail) 3064856: 2 BR median **219** (n=114; 6 Dec 215).
3. `get_neighbourhood_data` (detail) 3547481: 2 BR median **252** (n=149; 6 Dec 252, n=150).
4. `get_neighbourhood_data` (detail) 2999946 (P02): Nearby Listings, 1 BR, n=211, median 192.
5. `get_neighbourhood_data` (detail) P03 Channex listing: Nearby Listings, **all bedroom counts 0-5** (n=327). The 3 BR category is n=29, median 428.
6. `get_listing_prices` reason=true, 3547481, 6 Jan.

**Market did not move.** Market P50, 6 Dec -> 7 Dec, moved by at most ±3% on every date to 31 Jan on both compsets. The largest moves were P13 22 Dec 260 -> 254 and 23 Dec 263 -> 257, and P20 26 Jan 194 -> 198 and 26 Dec 249 -> 244.

**OTAs:**
- **Airbnb:** I fetched 26 listing pages at **2026-12-07 ~07:06:30-07:06:55Z** (all HTTP 200). Searches ran **07:07:27-07:16:15Z** with the same scripts, search boxes, comp ids and 4-adult search parameter as 18 Nov-6 Dec. There were 0 failed requests. Default stays today (Monday) are **11-13 Dec** (next Fri-Sun), **8-10 Dec** (Tue-Thu) and **6-8 Jan** (30 days out). I kept yesterday's stays for the trend and added the stays the brief asks about: P13 21-23 / 22-24 Dec, 4-7 / 6-9 Jan; P20 22-25 Dec, 4-7 / 6-9 Jan.
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 14-17 Dec, 4-adult search parameter) at 07:08:53Z returned the AWS WAF challenge (HTTP 202, `awsWafCookieDomainList`). I did not retry it or try to get around it.

**Method** (unchanged): price = Airbnb all-in total / nights, after any offer shown. It **includes the £150 cleaning** plus any Airbnb guest fee; taxes are not shown separately. The line is comp median x (1 + `quality_premium`). `quality_premium(4.36, 4.78)` and `(4.31, 4.78)` both give **-0.15** (the cap). For P20 the tool gives +0.08 (5.0 vs 4.80), but I keep a judgement line of x0.85 because 3 reviews prove nothing. `recommend` inputs come from kpi_pack 7 Dec (`pricelabs_occ_next_30_incl_blocks` / `market_occ_30`): **P13 57% vs 46%** (6 Dec 60% / 49%) and **P20 70% vs 39%** (6 Dec 73% / 41%). The Airbnb factor is (Airbnb total - £150) / sum of **today's** PriceLabs `price`: **0.765-0.767** at 28 days or less, **0.810-0.811** on 5-night stays, **0.854-0.856** on the stays that straddle day 28, and **0.900-0.901** beyond. Airbnb already shows today's `price`. The raw `user_price` column still holds yesterday's value; on 6 Jan, for example, `user_price` is 208 while `price` is 246.

**Comp sets: the same ids as 18 Nov-6 Dec. None replaced; all 23 are active.** Every comp was returned on at least one priced stay today. For example, 1761224847419174970 was returned on 14-17 Dec at £210 and 1411449348357673454 on 4-7 / 6-9 Jan.

**Ratings and reviews** (listing pages, 7 Dec ~07:06Z). Two comps changed: 1599999559812004118 4.85 (13) -> **4.86 (14)** and 944872208662374170 4.91 (54) -> **4.89 (55)**. Ours are unchanged: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3). Comp medians are unchanged: P13 **4.78 / 14** reviews and P20 **4.80 / 18**. Review gap vs comp median: 3090701 **-3**, 3064856 **-1**, P20 **-15**.

**P20 Airbnb capacity: still 6 (19th day).** Our page shows `personCapacity` **6** at 07:06Z on 7 Dec; policy `listing_facts.P20.max_guests` says 4. It stays **confirm or revert** for Corentin, and I propose nothing. Searches use the 4-adult parameter and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 6 Dec (Airbnb):**
- **P13:** 63 pairs, all within **±10.2%**. **The only plain 18-22 Dec comp, 1014671215040555613, fell again: 19-22 Dec £198.67 -> £180.67 (-9.1%) and 20-22 Dec £225.50 -> £202.50 (-10.2%)**, after -8% to -9% on 6 Dec. 1435433076956934058 (lift/skyline) fell about 4% on 15-19 Dec. Everything else stayed within ±3%. 1436773605049626293 and 1598588327559113265 came back on 19-21 Dec (£236 / £167.50). **Ours: 13-21 Dec within ±0.6% on both twins.** 3-6 Jan fell 6.4-6.5% and 5-8 Jan rose 2.4-3.9% (the 6 Jan boundary jump; see below).
- **P20:** 119 pairs, all within ±9.4% except **789954794593691037, which cut every January stay 25.1% (£393.33 -> £294.67)**. 1516006875488990547 rose 7-9% on 3-8 Jan, and 1316210326145130709 fell 3.4% on 20-23 Dec. Ours: 14-19 Dec moved +0.4% to +0.9%, 26 Dec **-3.6%** (£618 -> £596), 3-6 Jan -7.5% and 5-8 Jan +3.6%.

**Rows written:** I appended **2,146 rows** to `data/snapshots/2026-12-07/comps.csv` under `flock` on `.comps.csv.lock`. The file was already present (another agent had copied it forward), so I only appended; it now has 74,636 lines. Breakdown: kept comps P13 264 (11 x 24 stays) and P20 264 (12 x 22); ours `P13:ours` 48 and `P20:ours` 22; wider 2-bed sample `P13:wide` 728 and `P20:wide` 820. A blank price with "NOT RETURNED" in `source` means the comp was not returned for that stay. I also appended **50 rows** (our Airbnb displayed prices) to `channel_checks.csv` under `.channel_checks.csv.lock` (now 1,442 lines). To find these rows, filter `source` on "comp-west", "checked 2026-12-07" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-12-07')` + `positioning.comp_summary`, filtered by stay, gives the same numbers as the tables:
- P13 14-17 Dec (3064856 £176.67): n=4, median 204.33, P25, -13.5%.
- P13 13-16 Dec (£179.00): n=2, median 214.50, P0, -16.6%.
- P13 6-9 Jan (£226.67): n=8, median 200.67, P75, +13.0%.
- P20 14-18 Dec (£260.00): n=8, median 295.62, P25, -12.1%.
- P20 6-9 Jan (£246.33): n=12, median 269.33, P33, -8.5%.
- P20 22-25 Dec (estimate £288.74): n=8, median 351.67, P25, -17.9%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-07 07:07-07:16Z)
- A blank cell means the comp was not returned for that stay (booked or min stay). "Not returned" for us means the stay is booked or blocked, the min stay was not met, or the night is unbookable.
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED. Cleaning is INCLUDED in every cell.
- Platform: Airbnb; check date: 2026-12-07. P13 search box centre 51.50882, -0.23425; P20 51.49601, -0.01586. The exact per-stay check times are in `source`.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 6 Jan-8 Jan | 9 Dec-10 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 21 Dec-23 Dec | 22 Dec-24 Dec | 14 Dec-19 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 3 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 6 | 4.86 (14) | Garden view/balcony; Guest favourite; free cancellation |  |  |  |  |  |  | 210 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | Paid parking; Guest favourite; free cancellation |  |  | 244 |  | 207 | 198.67 | 198.67 | 198.67 | 203.33 |  |  |  |  |  |  |  |  | 194.6 | 235.67 | 235.67 | 235.67 | 235.67 | 229 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  |  | 206 |  |  |  |  |  | 188.67 |  |  |  | 236 |  |  |  |  |  | 188.67 | 188.67 | 188.67 | 188.67 | 174.8 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 239 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 230 | 224.67 | 219.33 | 214 | 203.6 | 225.33 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 182.67 | 187.33 | 192.67 | 170.2 | 201.33 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  | 146.5 |  |  |  | 151.67 |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 139.67 | 137.67 | 145.33 | 130.6 | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.78 (18) | none listed |  | 216 | 233.5 |  |  |  |  | 177 | 177.67 | 181.33 | 208.5 | 181.33 | 207.5 | 180.67 | 202.5 | 226 | 252 |  | 208.67 | 208.67 | 208.67 | 208.67 | 188.4 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5.0 (10) | Lift; skyline view |  |  | 433.5 |  |  |  |  | 411 | 434 | 456.67 | 477 |  |  |  |  |  |  |  | 444.67 | 436.33 | 428 | 425 | 423.2 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 221 |  |  | 234.5 | 230.33 | 246 | 254 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5.0 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  | 308.5 |  |  |  |  |  | 363.67 | 363.67 | 363.67 | 378.5 |  |  |  |  |  |  |  |  |  |  |  |  | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.71 (14) | Paid parking; garden |  |  | 152.5 |  |  |  |  |  |  |  |  |  | 167.5 |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 133 | 161.67 |
| **Comp median (n)** | | | 4.78 (14) | | - (0) | **221.00** (3) | **233.50** (7) | - (0) | **220.75** (2) | **214.50** (2) | **204.33** (4) | **254.00** (5) | **203.33** (5) | **363.67** (3) | **378.50** (3) | **181.33** (1) | **207.50** (3) | **180.67** (1) | **202.50** (1) | **226.00** (1) | **252.00** (1) | **194.60** (1) | **208.67** (7) | **198.67** (8) | **198.67** (8) | **200.67** (8) | **181.60** (8) | **217.00** (8) |
| Wider 2-bed sample median (n) | | | | | 317.25 (18) | 243.50 (34) | 240.00 (46) | 380.50 (16) | 250.00 (35) | 229.00 (35) | 219.67 (48) | 229.67 (45) | 236.67 (39) | 245.17 (32) | 297.25 (20) | 257.83 (30) | 257.50 (18) | 259.50 (30) | 262.50 (21) | 272.50 (23) | 283.50 (20) | 227.60 (37) | 227.33 (41) | 216.00 (43) | 220.00 (49) | 225.00 (49) | 207.70 (44) | 216.00 (45) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | not returned | not returned | not returned | **235.00** | **207.67** (strike £707 -> £623) | **205.00** (strike £697 -> £615) | **205.67** | **210.67** (strike £717 -> £632) | **219.00** (strike £746 -> £657) | **249.00** | **223.33** | **251.00** | **225.00** (strike £768 -> £675) | **248.00** (strike £556 -> £496) | not returned | not returned | **197.60** (strike £1,081 -> £988) | **229.33** (strike £747 -> £688) | **239.00** | **237.00** | **225.67** | **202.60** (strike £1,109 -> £1,013) | **214.33** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | not returned | not returned | not returned | **206.00** (strike £458 -> £412) | **179.00** (strike £605 -> £537) | **176.67** (strike £597 -> £530) | **177.00** | **181.33** | **188.00** | **217.00** (strike £484 -> £434) | **191.33** (strike £649 -> £574) | **218.50** | **193.00** (strike £654 -> £579) | **216.00** | not returned | not returned | **167.00** (strike £911 -> £835) | **215.33** (strike £701 -> £646) | **229.00** | **232.00** | **226.67** | **194.40** (strike £1,063 -> £972) | **217.00** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 6 Jan-8 Jan | 14 Dec-17 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-19 Dec | 14 Dec-19 Dec | 20 Dec-23 Dec | 22 Dec-25 Dec | 21 Dec-22 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 27 Dec-29 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 281 | 279 | 281 | 281 |  | 277.8 | 281 | 281 |  |  | 282 |  | 281 | 281 | 281 | 281 | 281 | 281 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation | 322.5 | 282 | 288.5 |  |  |  |  |  |  |  |  |  |  |  |  | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  | 304.5 |  |  |  |  |  |  |  | 393.33 |  |  |  |  | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.85 (59) | Lift; 2 bath |  |  |  | 297.67 | 298.75 | 311.67 | 333.67 |  | 302.8 | 340 | 389.67 |  |  |  |  | 317 | 305.67 | 292 | 281.33 | 281.33 | 289 | 291.33 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.60 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 382.67 | 380.25 | 382.67 | 382.67 |  | 378.6 | 382.67 | 382.67 |  |  | 380.25 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  |  | 212 | 295.33 | 295.25 | 295.33 | 302 | 305.5 | 299.2 | 312 | 307 | 390 |  |  |  | 212 | 212 | 212 | 218.67 | 232 | 239.67 | 232 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 244.5 | 247 | 206 | 196.25 | 206 |  |  |  | 206 | 224.67 |  |  |  | 281.5 |  | 227 | 227 | 227 | 227 |  | 227 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 333.33 | 329.75 | 333.33 | 333.33 |  | 327.8 | 333.33 | 333.33 |  |  | 329.75 |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  |  |  |  | 501 |  |  | 370 | 228.33 | 224.33 | 220.33 | 215.33 | 200.67 | 214.33 | 207.33 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  | 188 | 181 | 184.67 |  |  |  |  |  |  |  |  |  |  |  | 222.33 | 204.67 | 186.67 | 167.33 | 167.67 | 168 | 170 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 227 | 264 | 194.33 | 187.5 | 194.33 |  |  |  | 194.33 |  |  |  |  |  | 250 | 250 | 250 | 250 | 250 | 250 | 250 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Guest favourite | 310 | 290 | 310 | 306 | 296 | 306 | 309 | 330.5 | 291.8 | 348.67 | 370 |  |  | 360 | 390 | 298.33 | 290 | 290 | 298.33 | 298.33 | 306.67 | 290 |
| **Comp median (n)** | | | 4.80 (18.0) | | **316.25** (2) | **244.50** (5) | **264.00** (7) | **295.33** (9) | **295.62** (8) | **300.67** (8) | **321.17** (6) | **318.00** (2) | **301.00** (6) | **322.67** (8) | **351.67** (8) | **445.50** (2) | - (0) | **344.88** (4) | **370.00** (3) | **281.00** (11) | **269.33** (12) | **269.33** (12) | **269.33** (12) | **269.33** (12) | **281.00** (11) | **269.33** (12) |
| Wider 2-bed sample median (n) | | | | | 395.00 (31) | 282.00 (39) | 257.50 (42) | 266.50 (54) | 274.25 (48) | 271.17 (50) | 302.00 (51) | 328.50 (41) | 292.70 (54) | 347.33 (45) | 389.67 (45) | 412.00 (17) | 467.50 (16) | 497.25 (36) | 390.00 (29) | 237.00 (54) | 223.00 (50) | 232.67 (49) | 237.00 (51) | 231.33 (48) | 244.67 (49) | 232.00 (53) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5.0 (3)** | | 6 | | | not returned | not returned | not returned | **264.00** | **260.00** | **275.00** (strike £944 -> £825) | **289.67** | **328.50** | **259.80** | not returned | not returned | not returned | **596.00** (strike £675 -> £596) | not returned | not returned | **260.00** (strike £851 -> £780) | **268.00** | **261.33** | **246.33** | **231.67** (strike £816 -> £695) | **240.33** (strike £839 -> £721) | **240.00** (strike £855 -> £720) |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight: 22 Dec (a sold night) and the 6 Jan boundary. Nothing moved on open December nights, and there was no edit
PriceLabs `price`, 6 Dec -> 7 Dec (raw price files):

| Nights | 3064856 | 3090701 | Status |
|---|---|---|---|
| 8, 10-12 Dec | -0.6% to 0% | -0.5% to +0.4% | blocked / booked: no revenue effect |
| **9 Dec** (orphan) | 131 -> **130** | 159 -> **159** | open, `unbookable` 1, min 2 |
| **13-21 Dec** | 174/168/164/166/171/180/192/184/187 -> **174/168/163/165/170/179/192/183/185** (-1.1% to 0%) | 212/205/200/203/208/220/234/224/228 -> **213/205/200/202/208/219/235/225/226** (-0.9% to +0.5%) | open, min 2 |
| **22 Dec** | **254 -> 175 (-31.1%)** | **283 -> 215 (-24.0%)** | **3064856 Booked (Check-In); 3090701 Blocked (linked twin): no revenue effect** |
| 23-26 Dec | -0.8% to -1.2% | -3.5% to -4.2% | booked / blocked |
| 3-5 Jan | 205/206/219 -> 203/205/**204** | 228/229/228 -> 220/222/221 (-3.1% to -3.5%) | open, min 3 |
| **6 Jan** | **185 -> 218 (+17.8%)** | **183 -> 220 (+20.2%)** | open, min 3 |
| 7-31 Jan | within ±1.6% | within ±1.1% | open, min 3 |

- **22 Dec is a sold night.** reservations.csv has a Booking.com stay 22-27 Dec on 3064856, made 16 Nov. It was already booked on 6 Dec, so the -31% / -24% **changes nothing we earn**. 22 Dec is 15 days out today, so it has entered the 0-15-day band. That is the same daily step as 18-21 Dec over the previous four days (inference; no 22 Dec breakdown was pulled today). For t-pl-1819dec-0412: the forecast drop did happen, but on a booked night.
- **6 Jan +18% / +20%:** 6 Jan is now 30 days out. This is the same boundary jump that 5 Jan made yesterday and 3-4 Jan made on 4-5 Dec (inference from the pattern; for P20 the breakdown below shows the occupancy adjustment at +0%).
- I did not re-pull the occupancy and booking-recency factors today. The open 13-21 Dec prices moved by ≤1.1%, so the 6 Dec breakdown (3064856: OBA -30% on the Aggressive profile plus recency -6%; 3090701: OBA -20% on Market Driven, no recency) is assumed to still hold. That assumption is NOT CHECKED today.

### Price percentile vs like-for-like comps, 22 Dec
| Listing | PriceLabs 22 Dec | PriceLabs market (2 BR Nearby, n=114) 22 Dec | Airbnb like-for-like | Status |
|---|---|---|---|---|
| 3064856 | **175** (from 254) | P25 205 / **P50 254** / P75 329 / P90 405 -> **below P25, -31% vs P50** (6 Dec: 254 at P50 260, -2%) | Only 1014671215040555613 is returned: 21-23 Dec **£226.00**, 22-24 Dec **£252.00** (n=1; wider sample 21-23 Dec median £272.50, n=23). Ours not returned (booked). | Booked (Check-In) |
| 3090701 | **215** (from 283) | **between P25 and P50, -15% vs P50** (6 Dec +9%) | as above; ours not returned (blocked) | Blocked (twin booked) |

**Supported: no action (0%).** The night is sold; one-line reason: the engine's cut on a booked night has no revenue effect, and there is nothing to position.

### Default stays
| Default stay | Ours | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| 11-13 Dec (Fri-Sun) | booked (3090701, Airbnb 10-13 Dec) / blocked twin | none returned (0) | (18, 317.25) |
| 8-10 Dec (Tue-Thu) | 8 Dec blocked + 9 Dec unbookable | **221.00** (3: £216 / £221 / £308.50) | (34, 243.50) |
| 6-8 Jan (30 days out) | not returned: min 3 (PriceLabs 218/184; 220/182) | **233.50** (7) | (46, 240.00) |

### 8-13 Dec and the 9 Dec orphan: hold (0%). The blocker is min 2 plus the 8 Dec block, not price
- **8 Dec is still Blocked on both twins (day 6; 7 Dec has now passed).** There is no reservation and no log entry, so the cause is NOT CHECKED. 10-12 Dec is booked (3090701, Airbnb 10-13 Dec) and blocked on the twin.
- **9 Dec:** PriceLabs **130 / 159**, `unbookable` 1, min 2 (Reyhan's 29 Nov override; **confirm or revert**). It cannot sell between the 8 Dec block and the 10 Dec check-in.
- **Comps, 9-10 Dec (1 night):** like-for-like **n=0** (third day). Wider 1-night 2-bed sample: **n=16, median £380.50** (lowest £225).
- **Estimate** if 9 Dec sold as 1 night (factor 0.766 + £150 cleaning): **£249.58 (3064856) / £271.79 (3090701)**. That is **P6 of the wider sample, -34% / -29% vs its median**. Market P50 is 214 at 39% market occupancy.
- **Supported: hold (0%).** One-line reason: the 1-night price is already P6 of the wider set, so price is not what keeps 9 Dec empty. It sells only if 8 Dec reopens or min 2 drops to 1, and today is the last day 8 Dec can sell.

### 13-21 Dec
Cheaper twin (3064856) first, because guests see both listings and it sets the flat's price. Values are today's, with 6 Dec in brackets.

| Stay | Ours 3064856 / 3090701 (6 Dec) | Comp median (n) | Pctl / vs median (3064856; 3090701) | vs line x0.85 (3064856) | Wider pctl 3064856 / 3090701 (n, median) | PL avg 3064856 vs mkt P50 (mkt occ) | `recommend` (57% vs 46%) |
|---|---|---|---|---|---|---|---|
| 13-15 Dec (min 2) | **206.00** / 235.00 (206.00 / 234.50) | 220.75 (2) | P0 -6.7%; P100 +6.5% | +9.8% | P11 / P40 (35, 250.00) | 171.0 vs 214.5 (40%) | raise +10% |
| **13-16 Dec** | **179.00** / 207.67 (179.33 / 207.33) | 214.50 (2) | **P0 -16.6%**; P50 -3.2% | -1.8% | P3 / P29 (35, 229.00) | 168.3 vs 215.0 (37%) | raise +10% |
| **14-17 Dec** | **176.67** / 205.00 (177.00 / 205.33) | 204.33 (4) | **P25 -13.5%**; P50 +0.3% | +1.7% | P17 / P33 (48, 219.67) | 165.3 vs 216.0 (31%) | raise +10% |
| 15-18 Dec | 177.00 / 205.67 (178.00 / 206.00) | 254.00 (5; 2 lift/skyline comps at £364 / £411) | P0 -30.3%; P40 -19.0% | skewed | P9 / P24 (45, 229.67) | 166.0 vs 221.0 (33%) | raise +10% |
| **16-19 Dec** | **181.33** / 210.67 (182.00 / 211.00) | 203.33 (5) | **P20 -10.8%**; P60 +3.6% | +4.9% | P5 / P21 (39, 236.67) | 171.3 vs 229.0 (38%) | raise +10% |
| 14-19 Dec (5 n) | 167.00 / 197.60 (167.60 / 198.00) | 194.60 (1) | P0 -14.2%; P100 +1.5% | +1.0% | P0 / P16 (37, 227.60) | 169.0 vs 223.2 (36%) | raise +10% |
| 17-20 Dec | 188.00 / 219.00 (188.67 / 219.00) | 363.67 (3; skewed by 2 lift/skyline comps) | P33; P33 | skewed | P6 / P16 (32, 245.17) | 180.3 vs 239.7 (47%) | raise +10% |
| 18-20 Dec | 217.00 / 249.00 (217.50 / 249.00) | 378.50 (3; skewed) | P33; P33 | skewed | P10 / P30 (20, 297.25) | 185.5 vs 245.5 (52%) | raise +10% |
| **18-21 Dec** | **191.33** / 223.33 (192.00 / 223.00) | 181.33 (1) | P100 **+5.5%**; P100 +23.2% | +24.1% | **P3 / P20** (30, 257.83) | 184.7 vs 247.0 (53%) | raise +5% |
| **19-21 Dec (min 2)** | **218.50** / 251.00 (219.00 / 250.50) | **207.50 (3: £236 / £207.50 / £167.50)** | **P67 +5.3%**; P100 +21.0% | +23.9% | P11 / P44 (18, 257.50) | 187.5 vs 250.5 (56%) | raise +10% |
| 19-22 Dec | ours incl. 22 Dec: **193.00** / 225.00 (Airbnb still returns both) | 180.67 (1) | P100 +6.8%; P100 +24.5% | +25.7% | P3 / P20 (30, 259.50) | 186.7 vs 250.7 (55%) | raise +5% |
| 20-22 Dec | 216.00 / 248.00 (217.00 / 248.00) | 202.50 (1) | P100 +6.7%; P100 +22.5% | +25.5% | P5 / P33 (21, 262.50) | 184.0 vs 250.5 (54%) | raise +5% |

Note: Airbnb still returned both twins for 19-22 and 20-22 Dec even though PriceLabs shows 22 Dec as Booked / Blocked. Whether those stays can actually be completed is NOT CHECKED. This repeats yesterday.

**What the evidence supports:**
- **13-19 Dec: the flat at about -6% vs comp median (range -9% to -3%). In price terms that is +10% to +15% on 3064856's open 13-19 Dec nights only, with 3090701 left as it is.** This is unchanged from 6 Dec because nothing moved overnight. 3064856 sits at **P0-P25, -10.8% to -16.6%** on the clean stays (13-16, 14-17 and 16-19 Dec, n=2-5), on the x0.85 line (-1.8% to +4.9%). It is P3-P17 of the wider set and **21-25% under market P50**, while the flat leads market occupancy by 11 pts. 3090701 sits at **P50-P60, -3.2% to +3.6%**. +10-15% on 3064856 keeps it 6-10% under its twin, so the twin rule is met.
- **t-p13-recency-0512:** the sizing is unchanged from yesterday. A DSO on 13-19 Dec of +3% -> about **+16%** on 3064856, or matching its occupancy profile to the twin's (Market Driven), lifts it by about +14%. Both are Corentin's call. The recency factor was not re-pulled today (NOT CHECKED); prices held to within 1.1%. **Upper-bound value:** 3064856 13-19 Dec PriceLabs sum £1,211, so +13% = +£157 x 0.766 x 0.57 = **about £69** (estimate; elasticity unmeasured).
- **18-21 Dec (21 Dec 185 / 226): hold today's engine level (0%), range -3% to +3%. No rise.** The plain comp 1014671215040555613 fell another 9-10% overnight, and 3064856 is now **+5% to +7% over it** (n=1; 19-21 Dec n=3 gives P67, +5.3%). 3064856 is P3-P11 of the wider set; 3090701 is 21-25% over the like-for-like median. Reyhan's +5% on 19-21 Dec stays **confirm or revert** (no new proposal).
- **One-line reason:** on 13-19 Dec the comps and the market did not move, while 3064856's engine discounts (computed on half the flat's calendar) keep the flat's effective price 11-17% under like-for-like. That is more than a 0.4-0.5-star gap justifies at an 11-pt occupancy lead. On 18-21 Dec the one plain comp keeps falling, so we already sit at or above it.
- `recommend` says +5% to +10%. It ignores the rating cap, and part of the occupancy lead is the unexplained 8 Dec block counted as occupied. I follow it only as far as +10% to +15% on 3064856 on 13-19 Dec.

### January twins (a-p13-base-0312: base 270 -> 250; PriceLabs `recommended_base` now **250 / 250**, was 245 / 242): base 250 supported, about +3% vs median (range -7% to +13%)
| Stay | Ours 3064856 / 3090701 (6 Dec) | Comp median (n) | Pctl / vs median (3064856; 3090701) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | **Estimate at base 250** (3064856 / 3090701; pctl; vs median) |
|---|---|---|---|---|---|---|---|
| 6-8 Jan (default) | not returned (min 3) | 233.50 (7) | | | (46, 240.00) | 201 / 201 vs 199.5 (20%) | |
| 3-6 Jan | 215.33 / 229.33 (230.00 / 245.33) | 208.67 (7) | P57 +3.2%; P57 +9.9% | +21%; +29% | P37 / P51 (41, 227.33) | 204.0 / 221.0 vs 200.3 (22%) | 203.09 / 216.05; P43 / P57; -2.7% / +3.5% |
| **4-7 Jan** | **229.00 / 239.00** (new) | 198.67 (8) | **P75 +15.3%; P88 +20.3%** | +36%; +42% | P60 / P67 (43, 216.00) | 209.0 / 221.0 vs 199.3 (21%) | 215.74 / 225.00; P62 / P75; +8.6% / +13.3% |
| **5-8 Jan** | **232.00 / 237.00** (226.67 / 228.00) | 198.67 (8) | **P75 +16.8%; P88 +19.3%** | +37%; +40% | P59 / P61 (49, 220.00) | 202.0 / 207.7 vs 199.3 (21%) | 218.52 / 223.15; P62 / P75; +10.0% / +12.3% |
| **6-9 Jan** | **226.67 / 225.67** (new) | 200.67 (8) | **P75 +13.0%; P75 +12.5%** | +33%; +32% | P53 / P51 (49, 225.00) | 196.0 / 195.0 vs 201.0 (19%) | 213.58 / 212.65; P62; +6.4% / +6.0% |
| 3-8 Jan (5 n) | 194.40 / 202.60 (192.00 / 200.20) | 181.60 (8) | P62 +7.0%; P62 +11.6% | +26%; +31% | P43 / P48 (44, 207.70) | 202.8 / 213.0 vs 200.0 (22%) | 182.22 / 189.81; P50 / P62; +0.3% / +4.5% |
| **14-17 Jan** | **217.00 / 214.33** (215.33 / 213.33) | 217.00 (8) | P50 0.0%; P50 -1.2% | +18%; +16% | P53 / P47 (45, 216.00) | 185.3 / 182.3 vs 201.3 (12%) | **204.63 / 202.16; P38; -5.7% / -6.8%** |

- **Today:** P50-P88, **-1.2% to +20.3% vs median** (n=7-8, comps rated 4.27-5.0, median 4.78), **16-42% over the rating line**. Market occupancy is 12-22%. Stays that include 6 Jan rose because 6 Jan jumped +18% / +20% (engine, 30-day boundary), so **4-9 Jan now sits at P75-P88, +12.5% to +20.3%**. The comps barely moved: every January comp pair is within ±3% of 6 Dec.
- **Base 250 (estimate):** today's price scaled by 250/270, then the same Airbnb factor + £150. It lands at **P38-P75, -6.8% to +13.3%**, centre about +3%. The 4-9 Jan stays stay at +6% to +13% because of the 6 Jan jump; 14-17 Jan drops to P38 (-6%).
- **One-line reason:** at base 270 the twins sit at P50-P88 in a 12-22%-occupancy month with a 0.4-0.5-star rating gap. Base 250, which PriceLabs now recommends itself (250 / 250), brings them to about the median, and nothing in the comps supports staying at 270. Base 270 is Reyhan's 2 Dec edit, so a-p13-base-0312 goes to Corentin as **confirm or revert**: the evidence supports reverting to 250, with no new discount on top. If base goes to 250, the December DSOs need scaling by 270/250, or 13-19 Dec on 3064856 falls a further 7.4% (on top of the -11% to -17% above).

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb capacity 6)

**No edits since 2 Dec** (`get_user_logs` 5-7 Dec: 0 entries). Base 330, min 180 and max 1800 are unchanged (listings.csv 7 Dec; `recommended_base` 334). PriceLabs `price`, 6 Dec -> 7 Dec:
- **14-18 Dec (open): 0% to +1.6%** (281/281/276/319/335 -> 281/281/277/324/338).
- **22-25 Dec: 321/338/345/354 -> 289/319/327/335 (-10.0%, -5.6%, -5.2%, -5.4%). All four are booked nights** inside the Airbnb stay 19-26 Dec (made 6 Nov; PriceLabs `booking_status` Booked). **No revenue effect.** 19-21 Dec rose 1.9-3.2% (also booked).
- **26 Dec (open, min 1): 611 -> 583 (-4.6%).** 27 Dec-2 Jan is booked (-3.9% to -4.6%, no effect).
- **3-5 Jan: 269/274/267 -> 258/263/257 (-3.7% to -4.1%). 6 Jan: 208 -> 246 (+18.3%).** 7-31 Jan moved -1.0% to +1.4%. The lowest January night is 189 (10 Jan), so **min 180 is not binding**.
- **Why 6 Jan rose (reason=true, 6 Jan):** base 330 x **seasonality -21%** = 260, x demand -3% = 251, x **occupancy-based adjustment +0%**, x Reyhan's DSO -2% = **246**. PriceLabs summary: "Seasonality is pushing prices down (-21%)". 6 Jan is now 30 days out. Yesterday's 208 equals 246 x 0.846, which suggests an OBA of about -15% in the band 6 Jan has just left (inference; the 6 Dec breakdown was not pulled). This is the same boundary jump as on P13.

| Stay | Ours 7 Dec (6 Dec) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (70% vs 39%) |
|---|---|---|---|---|---|---|---|---|
| 11-13 Dec (Fri-Sun default) | booked | 316.25 (2) | comps only | | (31, 395.00) | | | |
| 8-10 Dec (Tue-Thu default) | booked | 244.50 (5) | comps only | | (39, 282.00) | | | |
| 6-8 Jan (30-day default) | not returned (min 3; PriceLabs 246/201) | **264.00** (7) | comps only | | (42, 257.50) | 223.5 vs 190.5 (17%) | | |
| 14-17 Dec | 264.00 (264.00) | 295.33 (9) | P33 / -10.6% | +5.2% | P48 (54, 266.50) | 279.7 vs 211.3 (36%) | 0.765 | raise +10% |
| **14-18 Dec (4 n)** | **260.00** (259.00) | 295.62 (8) | **P25 / -12.1%** | **+3.5%** | P42 (48, 274.25) | 290.8 vs 213.5 (37%) | 0.765 | raise +10% |
| 15-18 Dec | 275.00 (strike £944 -> £825; 273.67) | 300.67 (8) | P25 / -8.5% | +7.6% | P52 (50, 271.17) | 294.0 vs 214.7 (36%) | 0.765 | raise +10% |
| 16-19 Dec | 289.67 (287.33) | 321.17 (6) | P17 / -9.8% | +6.1% | P39 (51, 302.00) | 313.0 vs 219.7 (38%) | 0.766 | raise +10% |
| 17-19 Dec (min 2) | 328.50 (325.50) | 318.00 (2) | P50 / +3.3% | +21.5% | P49 (41, 328.50) | 331.0 vs 223.0 (39%) | 0.766 | raise +10% |
| 14-19 Dec (5 open nights) | 259.80 (258.40) | 301.00 (6) | P0 / -13.7% | +1.5% | P37 (54, 292.70) | 300.2 vs 216.0 (37%) | 0.765 | raise +10% |
| 20-23 Dec (context) | booked | 322.67 (8) | comps only | | (45, 347.33) | | | |
| **22-25 Dec (booked; estimate if open)** | **est. 288.74** (est. 306.35 at 6 Dec prices) | **351.67 (8)** | **P25 / -17.9%** (6 Dec prices: P25 / -12.9%) | -3.4% | P27 (45, 389.67) | 311.7 vs 229.3 (38%); PriceLabs 289-335 ≈ market P75 (292-309) | 0.766 (assumed) | n/a (booked) |
| 21-22 Dec (context) | booked | 445.50 (2) | comps only | | (17, 412.00) | | | |
| **26 Dec (1 n)** | **596.00** (strike £675 -> £596; 618.00) | **none returned (0)** | n=0 | | **P62** (16, 467.50) | **583** vs P50 244, P75 316, **P90 433** (40%) | 0.765 | |
| 26-30 Dec (context) | 27 Dec booked | 344.88 (4) | comps only | | (36, 497.25) | | | |
| 27-29 Dec (context) | booked | 370.00 (3) | comps only | | (29, 390.00) | | | |
| 3-6 Jan | 260.00 (strike £851 -> £780; 281.00) | 281.00 (11) | P45 / -7.5% | +8.9% | P65 (54, 237.00) | 259.3 vs 195.3 (22%) | 0.810 | raise +10% |
| **4-7 Jan** | **268.00** (new) | 269.33 (12) | **P50 / -0.5%** | +17.1% | P78 (50, 223.00) | 255.3 vs 192.3 (20%) | 0.854 | raise +10% |
| 5-8 Jan | 261.33 (252.33) | 269.33 (12) | P50 / -3.0% | +14.2% | P67 (49, 232.67) | 234.7 vs 191.3 (18%) | 0.901 | raise +10% |
| **6-9 Jan** | **246.33** (new) | 269.33 (12) | **P33 / -8.5%** | +7.6% | P55 (51, 237.00) | 218.0 vs 191.3 (17%) | 0.901 | raise +10% |
| 10-13 Jan | 231.67 (strike £816 -> £695; 232.67) | 269.33 (12) | P25 / -14.0% | +1.2% | P50 (48, 231.33) | 201.7 vs 189.3 (15%) | 0.901 | raise +10% |
| **14-17 Jan** | **240.33** (strike £839 -> £721; 238.67) | 281.00 (11) | **P27 / -14.5%** | +0.6% | P45 (49, 244.67) | 211.3 vs 194.0 (16%) | 0.901 | raise +10% |
| 18-21 Jan | 240.00 (strike £855 -> £720; 239.00) | 269.33 (12) | P33 / -10.9% | +4.8% | P57 (53, 232.00) | 211.0 vs 192.0 (15%) | 0.901 | raise +10% |

Line = comp median x 0.85 (judgement; the tool gives x1.08). Market percentiles come from the Nearby Listings compset (2 BR median 252, n=149). The 22-25 Dec estimate is (sum of today's PriceLabs 935 x 0.766 + £150) / 3, an estimate, because the stay is booked and Airbnb cannot show it.

### 14-18 Dec: hold (0%), range 0% to +3%. About -9% to -12% vs comp median, on the x0.85 line
- **Today:** Airbnb 14-18 Dec **£1,040 (£260.00/n), P25, -12.1%** (n=8), +3.5% over the line. 14-17 Dec is P33, -10.6%; 15-18 Dec P25, -8.5%; 16-19 Dec P17, -9.8%. Overnight the comps were flat (median £295.62, unchanged) and we were up 0.4-0.9%.
- **One-line reason:** with 3 reviews against 4.8 / 18, we should sit about 10% under the like-for-like median. We are there (-9% to -12%) and on the x0.85 line, so neither a rise nor a cut is supported. `recommend` says +10% because it ignores the review gap.

### 22-25 Dec (cut 5-10%): no action, booked
- All four nights are sold (Airbnb 19-26 Dec, made 6 Nov), so the engine's cut changes nothing we earn. **Percentile, labelled as an estimate:** if the nights were open, today's prices would show on Airbnb at about **£288.74/n = P25, -17.9%** vs 8 like-for-like comps (median £351.67: 281 / 393.33 / 389.67 / 382.67 / 307 / 224.67 / 333.33 / 370). At 6 Dec prices that would have been P25, -12.9%. On PriceLabs' own market, 289-335 sits at about **P75** (P50 222-245, P75 292-309).
- **Supported: no action (0%).** One-line reason: it is a booked stay, and the price only matters if the stay cancels. In that case the evidence supports the 6 Dec level (about -13% vs median, near the x0.85 line) rather than today's -18%.

### 26 Dec (Reyhan +100%, min 1; now £583): hold, range -10% to 0%. No rise. The +100% stays confirm or revert
- Airbnb shows **£596** (was £618; strikethrough £675 -> £596, cause NOT CHECKED). The room equivalent is about **£446** (583 x 0.765), above market **P90 433**. PriceLabs 583 is +35% over P90.
- **Like-for-like: n=0** (third day). Wider set: **P62** of 16 one-night 2-beds (median £467.50, up from £400 on 6 Dec).
- **Booking.com:** about 583 x 1.15 = **£670** room at the +15% markup. This is computed from policy and **NOT CHECKED** live (WAF).
- **One-line reason:** it is one orphan night with no priced like-for-like comp, and the price is already above market P90 on a room basis. The wider set rising 17% supports holding, not cutting further.

### January (6 Jan 208 -> 246): hold (0%), range 0% to +3%
- **Today:** P25-P50, **-0.5% to -14.5%** vs median (n=11-12), on or above the x0.85 line (+0.6% to +17.1%). Wider set **P45-P78**. PriceLabs is 7-33% over market P50 at 15-22% market occupancy.
- **6 Jan at 246** (engine, 30-day boundary): the stays that include it are **4-7 Jan P50 / -0.5%** and **6-9 Jan P33 / -8.5%**, and the 6-8 Jan default comp median is £264.00 (n=7). On PriceLabs' market, 246 = **P75** for 6 Jan (P50 190, P75 246, P90 331). It is still within the comp range, so it is not a cut case.
- **Comp move:** 789954794593691037 (paid parking, 4.89 / 19) cut every January stay by 25.1% (£393.33 -> £294.67). The medians held because it sits at the top of the set.
- **One-line reason:** the comps held, we sit on the 3-review line, and at 15-22% market occupancy there is no case for more this week. 3-5 Jan fell 4% overnight and 6 Jan rose 18%, which roughly offset each other on 3-8 Jan.
- Min 180 (Reyhan, 30 Nov) stays **confirm or revert**; it is not binding today.

## P02 Ladbroke Grove, 1-bed: 22 Dec 164 -> 148
- **Blocked on purpose** (policy `intentional_blocks`). 22 Dec is `Blocked`, as are every night from 8 Dec to 18 Jan, so **the move has no revenue effect**, and I propose nothing.
- **Percentile, PriceLabs only (no Airbnb comp set exists for P02, and none was built because it has no sellable nights):** Nearby Listings 1 BR (n=211), 22 Dec P25 156 / P50 191 / P75 246 / P90 280. **148 is below P25, -22.5% vs P50** (6 Dec 164: between P25 and P50, -14% vs today's P50). 21 Dec 148 vs P25 153 is also below P25.
- **Supported: none (0%).** One-line reason: it is an intentional block, so there is no demand to price against.

## P03 Bayswater, 3-bed: 21 Dec 352 -> 323
- **Blocked on purpose** (policy `intentional_blocks`). 21 Dec has `available` False (Channex listing, not in Smoobu), so **the move has no revenue effect**, and I propose nothing.
- **Percentile, PriceLabs only and not like-for-like:** the listing's PriceLabs compset is Nearby Listings with **all bedroom counts 0-5** (n=327). On it, 21 Dec P25 215 / P50 273 / P75 343 / P90 410, so **323 sits between P50 and P75 (+18% vs P50)**. Against the compset's **3 BR category** (n=29; a summary, not date-specific: P25 353 / P50 428 / P75 530), **323 is below P25, -25% vs the 3 BR median**. No Airbnb comp set was built.
- **Supported: none (0%).** One-line reason: it is an intentional block, and the only 3-bed benchmark available is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
These are not in PriceLabs or Smoobu: there are no rows in `listings.csv` for 7 Dec. Our price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge, 7 Dec 07:08:53Z; not retried or bypassed). This covers Booking.com comps, our Booking.com prices (including the computed ~£670 Standard on P20 26 Dec), P20's Booking.com capacity and the twins on Booking.com.
2. **P13 occupancy and recency factors were not re-pulled today.** That the 6 Dec breakdown still holds (3064856 OBA -30% Aggressive + recency -6%; 3090701 OBA -20%, no recency) is inferred from prices moving ≤1.1%. Why 3090701 has no recency factor is still NOT CHECKED. The cause of the 22 Dec and 6 Jan steps on P13 and of P20's 22-25 Dec cut is inferred from the band pattern; no breakdown was pulled for those nights.
3. **P13 8 Dec block on both twins (day 6):** the cause is NOT CHECKED. There is no reservation and no log entry. With min 2 it keeps 9 Dec unbookable.
4. **Airbnb returned 19-22 and 20-22 Dec for both twins although 22 Dec is Booked/Blocked in PriceLabs.** Whether those stays can be booked is NOT CHECKED.
5. **Thin like-for-like coverage:** P13 n=0-3 on 11-13, 8-10, 9-10, 13-15, 13-16, 14-19 and 18-24 Dec (only 1014671215040555613 is returned on 18-24 Dec). P20 n=0-2 on 11-13, 17-19, 21-22 and **26 Dec (n=0)**. Only unsold comps can be priced, which biases peak medians. The P13 15-20 Dec medians are skewed by the 2 lift/skyline comps.
6. Airbnb factors (0.765-0.767 / 0.810-0.811 / 0.854-0.856 / 0.900-0.901) and strikethroughs are inferred from prices; the rule behind them is NOT CHECKED. The base-250 January figures, the 9 Dec figures, the P20 22-25 Dec figures and the +10% to +15% effect on 3064856 are estimates using these factors.
7. P20 Airbnb capacity is 6 vs policy 4 (19th day). Who changed it is NOT CHECKED.
8. P02 and P03 percentiles are from PriceLabs only. P03's compset mixes all bedroom counts, and its 3 BR figures are not date-specific. No OTA comps exist for either.
9. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
10. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
