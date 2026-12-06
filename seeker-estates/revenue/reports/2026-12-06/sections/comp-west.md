# Competitor positioning: WEST + HERTS (D = 2026-12-06)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only. PriceLabs: **9 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 3-6 Dec) for 3064856, 3090701 and 3547481: **0 entries.** The last edits on these listings are still Reyhan's 2 Dec entries. Every overnight move on P13 and P20 came from the engine.
2. `get_listing_prices` reason=true, 3064856, 13 Dec.
3. `get_listing_prices` reason=true, 3090701, 21 Dec.
4. `get_customizations` 3064856 (booking_factor, occupancy_based_adjustment, last_minute_prices; toggled_on=false).
5. `get_customizations` 3090701 (same keys).
6. `get_neighbourhood_data` (detail) 3064856: 2 BR median **215** (n=113; 5 Dec 214).
7. `get_neighbourhood_data` (detail) 3547481: 2 BR median **252** (n=150; 5 Dec 253).
8. `get_listing_prices` reason=true, 3064856, 21 Dec.
9. `get_listing_prices` reason=true, 3547481, 21 Dec.

**Market did not move.** Market P50 moved by at most ±3% on every date from 6 Dec to 31 Jan, 5 Dec -> 6 Dec, on both compsets (largest moves: P13 6 Dec 227 -> 232, P20 28 Jan 201 -> 195). Examples: P13 13 Dec 212, 21 Dec 251, 14 Jan 200; P20 14 Dec 211, 21 Dec 221, 26 Dec 249 (P90 412).

**OTAs:**
- **Airbnb:** I fetched 26 listing pages at **2026-12-06 07:04:55-07:05:32Z** (all HTTP 200). Searches ran **07:05:54-07:13:58Z** with plain `curl`. I used the same scripts, search boxes, comp ids and 4-adult search parameter as 18 Nov-5 Dec, with 0 failed requests. Default stays today (Sunday): **11-13 Dec** (next Fri-Sun), **8-10 Dec** (Tue-Thu) and **5-7 Jan** (30 days out). I kept yesterday's stays for the trend, including 4-6 Jan, and added P20 **21-22 Dec** (context for 21 Dec 312 -> 282).
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 15-18 Dec, 4-adult search parameter) at 07:06:31Z returned the AWS WAF challenge (HTTP 202, `awsWafCookieDomainList`). I did not retry or bypass it.

**Method** (unchanged): price = Airbnb all-in total / nights, after any offer shown. It **includes the £150 cleaning** plus any Airbnb guest fee; taxes are not shown separately. Line = comp median x (1 + `quality_premium`). For the twins, `quality_premium(4.36, 4.78)` and `quality_premium(4.31, 4.78)` both give **-0.15** (the cap). For P20 the tool gives +0.08 (5.0 vs 4.80), but I keep a judgement line of x0.85 because 3 reviews prove nothing. `recommend` inputs, from kpi_pack 6 Dec (`pricelabs_occ_next_30_incl_blocks` / `market_occ_30`): **P13 60% vs 49%** (5 Dec 63%) and **P20 73% vs 41%** (5 Dec 77% / 42%). Airbnb factor = (Airbnb total - £150) / sum of **today's** PriceLabs `price`. It is **0.765-0.767** at 28 days or less, **0.810-0.811** on 5-night stays and **0.900-0.901** beyond 28 days, all unchanged. **Airbnb follows today's `price`, so the overnight cuts are live.** For example, 3064856 13-16 Dec is £538 = (174+168+164) x 0.767 + 150 (5 Dec £570).

**Comp sets: same ids as 18 Nov-5 Dec. None replaced; all 23 are active.** Every comp was returned on at least one priced stay today. 1761224847419174970 appears only on 14-17 Dec (£210, unchanged). 1411449348357673454 is back on 4-6 Jan (£224).

**Ratings and reviews** (listing pages, 6 Dec 07:04:55-07:05:32Z): **no change** on any of the 26 pages. Ours: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3). Comp medians: P13 **4.78** / **14** reviews; P20 **4.80** / **18**. Review gap vs comp median: 3090701 **-3**, 3064856 **-1**, P20 **-15**.

**P20 Airbnb capacity: still 6 (18th day).** Our page shows `personCapacity` 6 (6 Dec 07:05:32Z), while policy `listing_facts.P20.max_guests` says 4. It stays **confirm or revert** for Corentin; I propose nothing. Searches use the 4-adult parameter and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 5 Dec (Airbnb):**
- **P13:** 71 pairs, all within **±9.3%**. **The only plain 18-22 Dec comp, 1014671215040555613, fell 8-9%** on 18-21 / 19-21 / 19-22 / 20-22 Dec (for example 20-22 Dec £248.50 -> £225.50), and 3.4% on 18-20 Dec. 1435433076956934058 fell 3.7% on 15-18 Dec. 1568189670839493789 rose 3.3% on 4-6 Jan. Everything else was within ±3%. **Ours: 3064856 fell 5.1-6.6% on every 13-20 Dec stay and 10-15% on stays that include 21 Dec. 3090701 fell 0.8-1.2% on 13-20 Dec and 4-10.5% on stays that include 21 Dec. January: 5-8 Jan +4% / +6% (5 Jan +17% / +23%), 14-17 Jan flat.**
- **P20:** 131 pairs, all within **±12.6%**. 1516006875488990547 rose 8-13% on 3-6 / 4-6 Jan and fell 4% on 14-17 Dec. 1316210326145130709 rose 5% on 20-23 Dec and 3-6 Jan. Ours moved -0.8% to +0.1% on 14-19 Dec, +1.1% on 26 Dec, +6.2% on 5-8 Jan and +0.3% to +1.3% elsewhere in January. On 14-18 Dec the median is **£295.62 (n=8)**, the same as on 5 Dec.

**Rows written:** **2,020 rows** appended to `data/snapshots/2026-12-06/comps.csv` under `flock` on `.comps.csv.lock`. The file was absent, so I copied it forward from 5 Dec (64,179 lines) inside the lock; it now has 66,199 lines. Breakdown: kept comps P13 242 (11 x 22 stays) and P20 252 (12 x 21); ours `P13:ours` 44 and `P20:ours` 21; wider 2-bed sample `P13:wide` 690 and `P20:wide` 771. A blank price with "NOT RETURNED" in `source` means the comp was not returned for that stay. I also appended **47 rows** (our Airbnb displayed prices) to `channel_checks.csv` under `.channel_checks.csv.lock` (1,276 -> 1,323 lines). To find these rows, filter `source` on "comp-west", "checked 2026-12-06" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-12-06')` + `positioning.comp_summary`, filtered by stay, gives the same numbers as the tables:
- P13 13-16 Dec (3064856 £179.33): n=2, median 214.50, P0, -16.4%.
- P13 14-17 Dec (£177.00): n=4, median 204.33, P25, -13.4%.
- P13 16-19 Dec (£182.00): n=5, median 203.33, P20, -10.5%.
- P13 19-22 Dec (£193.67): n=1, median 198.67, P0, -2.5%.
- P13 5-8 Jan (£226.67): n=8, median 200.00, P75, +13.3%.
- P13 14-17 Jan (£215.33): n=8, median 217.00, P50, -0.8%.
- P20 14-18 Dec (£259.00): n=8, median 295.62, P25, -12.4%.
- P20 14-17 Jan (£238.67): n=11, median 281.00, P18, -15.1%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-06 07:05-07:14Z)
- A blank cell means the comp was not returned for that stay (booked or min stay). "Not returned" for us means booked or blocked, the min stay was not met, or the night is unbookable.
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED. Cleaning is INCLUDED in every cell. Platform: Airbnb; check date: 2026-12-06. P13 search box centre 51.50882, -0.23425; P20 51.49601, -0.01586. P13 searches ran 07:05:54-07:13:58Z and P20 searches 07:05:56-07:13:42Z; exact per-stay times are in `source`.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 5 Jan-7 Jan | 4 Jan-6 Jan | 9 Dec-10 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 13 Dec-15 Dec | 13 Dec-22 Dec | 14 Dec-19 Dec | 18 Dec-20 Dec | 3 Jan-6 Jan | 3 Jan-8 Jan | 5 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 6 | 4.86 (14) | Garden view/balcony; Guest favourite; free cancellation |  |  |  |  |  |  | 210 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.85 (13) | Paid parking; Guest favourite; free cancellation |  |  | 244 | 244 |  | 198.67 | 198.67 | 198.67 | 203.33 |  |  |  |  |  | 207 |  | 194.6 |  | 235.67 | 229 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  | 206 | 206 | 206.5 |  |  |  |  | 189.33 |  |  |  |  |  |  |  |  |  | 189 | 175 | 188.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 239 | 247 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 224.67 | 200.4 | 214 | 225.33 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  |  |  | 224 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 173 | 191.33 | 201.33 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  | 146.5 | 149.5 |  |  | 151.67 |  |  |  |  |  |  |  |  |  |  |  | 139.67 | 129.4 | 135.67 | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.78 (18) | none listed |  | 216 | 233.5 | 233.5 |  |  |  | 177 | 179.67 | 185.67 | 185.67 | 211 | 198.67 | 225.5 |  |  |  | 215 | 208.67 | 188.4 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | Lift; skyline view |  |  | 433.5 | 446.5 |  |  |  | 428 | 450.67 | 456.67 |  |  |  |  |  |  |  | 477 | 436.33 | 418.2 | 419.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 221 |  |  |  | 230.33 | 246 | 254 |  |  |  |  |  |  | 234.5 |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  | 308.5 |  |  |  |  |  | 363.67 | 363.67 | 363.67 |  |  |  |  |  |  |  | 378.5 |  |  |  | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.71 (14) | Paid parking; garden |  |  | 152.5 | 152.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 133 | 141.67 | 161.67 |
| **Comp median (n)** | | | 4.78 (14) | | - (0) | **218.50** (4) | **233.50** (7) | **228.75** (8) | - (0) | **214.50** (2) | **204.33** (4) | **254.00** (5) | **203.33** (5) | **363.67** (3) | **185.67** (1) | **211.00** (1) | **198.67** (1) | **225.50** (1) | **220.75** (2) | - (0) | **194.60** (1) | **378.50** (3) | **208.67** (7) | **181.70** (8) | **200.00** (8) | **217.00** (8) |
| Wider 2-bed sample median (n) | | | | | 317.25 (18) | 259.50 (37) | 239.50 (44) | 238.25 (44) | 372.00 (17) | 234.00 (47) | 219.00 (43) | 235.00 (48) | 246.67 (40) | 248.50 (34) | 256.33 (29) | 287.50 (15) | 254.83 (28) | 270.50 (22) | 245.75 (34) | 253.89 (31) | 225.50 (34) | 294.50 (19) | 224.33 (49) | 209.60 (49) | 216.00 (51) | 213.00 (46) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | not returned | not returned | not returned | not returned | **207.33** | **205.33** | **206.00** (strike £700 -> £618) | **211.00** (strike £718 -> £633) | **219.00** (strike £746 -> £657) | **223.00** | **250.50** (strike £563 -> £501) | **225.00** | **248.00** | **234.50** (strike £526 -> £469) | **181.11** (strike £1,891 -> £1,630) | **198.00** (strike £1,083 -> £990) | **249.00** (strike £559 -> £498) | **245.33** | **200.20** (strike £1,095 -> £1,001) | **228.00** | **213.33** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | not returned | not returned | not returned | not returned | **179.33** (strike £606 -> £538) | **177.00** (strike £599 -> £531) | **178.00** | **182.00** | **188.67** | **192.00** (strike £651 -> £576) | **219.00** (strike £489 -> £438) | **193.67** (strike £657 -> £581) | **217.00** (strike £484 -> £434) | **206.00** | **151.56** (strike £1,578 -> £1,364) | **167.60** (strike £915 -> £838) | **217.50** (strike £485 -> £435) | **230.00** | **192.00** (strike £1,050 -> £960) | **226.67** | **215.33** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 5 Jan-7 Jan | 4 Jan-6 Jan | 14 Dec-17 Dec | 14 Dec-19 Dec | 16 Dec-19 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 15 Dec-19 Dec | 17 Dec-19 Dec | 20 Dec-23 Dec | 21 Dec-22 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 27 Dec-29 Dec | 3 Jan-6 Jan | 5 Jan-8 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.91 (54) | Houseboat, marina view; Superhost; Guest favourite |  |  |  |  | 281 | 277.8 | 281 | 279 | 281 | 279 |  | 281 |  |  | 282 |  | 281 | 281 | 281 | 281 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation |  | 282 | 288.5 | 288.5 |  |  |  |  |  |  |  |  |  |  | 292.75 |  | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  | 403.5 | 403.5 |  |  |  |  |  |  |  |  |  |  |  |  | 393.33 | 393.33 | 393.33 | 393.33 | 393.33 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.85 (59) | Lift; 2 bath |  |  |  |  | 305.33 | 308.6 | 338.33 | 306 | 319 | 319 |  | 352 |  |  |  |  | 309.67 | 287 | 282 | 289.67 | 288 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  | 382.67 | 378.6 | 382.67 | 380.25 | 382.67 | 380.25 |  | 382.67 |  |  | 380.25 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  |  | 212 | 212 | 295.33 | 299.2 | 302 | 295.25 | 295.33 | 300.25 | 305.5 | 312 | 390 |  |  |  | 212 | 212 | 232 | 239.67 | 232 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 244.5 | 247 | 247 | 206 |  |  | 196.25 | 206 |  |  | 206 |  |  |  | 281.5 |  | 227 | 227 |  | 227 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  |  | 333.33 | 327.8 | 333.33 | 329.75 | 333.33 | 329.75 |  | 333.33 |  |  | 329.75 |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  |  |  |  |  | 511 |  |  | 371 |  | 218 | 200.67 | 217 | 204.67 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  | 188 | 185.5 | 214 | 191.33 |  |  |  |  |  |  |  |  |  |  |  | 208 | 170.67 | 168 | 169 | 170.67 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 227 | 264 | 264 | 194.33 |  |  | 187.5 | 194.33 |  |  | 194.33 |  |  |  |  | 250 | 250 | 250 | 250 | 250 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | Balcony; Superhost; Guest favourite | 310 | 290 | 310 | 310 | 306 | 291.8 | 309 | 296 | 306 | 298.25 | 330.5 | 348.67 |  |  | 360 | 390 | 298.33 | 290 | 298.33 | 306.67 | 290 |
| **Comp median (n)** | | | 4.80 (18.0) | | **310.00** (1) | **244.50** (5) | **264.00** (7) | **264.00** (7) | **295.33** (9) | **303.90** (6) | **321.17** (6) | **295.62** (8) | **300.67** (8) | **309.62** (6) | **318.00** (2) | **322.67** (8) | **450.50** (2) | - (0) | **329.75** (5) | **371.00** (3) | **289.67** (10) | **269.33** (12) | **269.33** (12) | **281.00** (11) | **269.33** (12) |
| Wider 2-bed sample median (n) | | | | | 408.00 (29) | 286.00 (38) | 253.00 (43) | 244.00 (41) | 280.67 (53) | 299.60 (56) | 312.33 (52) | 265.25 (47) | 273.67 (49) | 300.00 (51) | 325.25 (38) | 350.33 (42) | 434.50 (16) | 400.00 (15) | 395.00 (37) | 363.00 (28) | 234.00 (52) | 233.00 (49) | 231.00 (54) | 245.33 (51) | 231.00 (55) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (3)** | | 6 | | | not returned | not returned | not returned | not returned | **264.00** | **258.40** | **287.33** (strike £987 -> £862) | **259.00** | **273.67** | **269.25** (strike £1,240 -> £1,077) | **325.50** (strike £739 -> £651) | not returned | not returned | **618.00** (strike £700 -> £618) | not returned | not returned | **281.00** | **252.33** | **232.67** (strike £818 -> £698) | **238.67** (strike £840 -> £716) | **239.00** (strike £857 -> £717) |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight: a deeper occupancy step on 3064856 and the 0-15-day band reaching 21 Dec. No edit, no market move
PriceLabs `price`, 5 Dec -> 6 Dec (raw price files). Only open nights matter:

| Nights | 3064856 | 3090701 | Status |
|---|---|---|---|
| 7-8, 10-12 Dec | -6.5% to -8.4% | -0.4% to -2.0% | booked or blocked: **no revenue effect** |
| **9 Dec** (orphan) | 143 -> **131** (-8.4%) | 163 -> **159** (-2.5%) | open, `unbookable` 1, min 2 |
| **13-20 Dec** | 188/183/178/180/185/196/209/200 -> **174/168/164/166/171/180/192/184 (-7.4% to -8.2%)** | 214/208/203/205/210/223/238/227 -> **212/205/200/203/208/220/234/224 (-0.9% to -1.7%)** | open, min 2 |
| **21 Dec** | 271 -> **187 (-31.0%)** | 301 -> **228 (-24.3%)** | open, min 2 |
| 22 Dec-2 Jan | -1.9% to +1.4% | -1.0% to +1.5% | booked or blocked: no revenue effect |
| 3-4 Jan | 207 -> 205; 221 -> 206 (-6.8%) | 230 -> 228; 230 -> 229 | open, min 3 |
| **5 Jan** | 187 -> **219 (+17.1%)** | 185 -> **228 (+23.2%)** | open, min 3 |
| 6-31 Jan | within ±1.1% | within ±1.1% | open, min 3 |

**Cause, from the price breakdowns (reason=true) and settings:**
- **13 Dec, 3064856 = 174:** market 257 (base 270, seasonality -2%, demand -3%) x **occupancy-based adjustment -30%** (5 Dec -25%) x **booking recency -6%** x override +3%. Summary: "Occupancy Based Adjustment is pushing prices down (-30%)".
- **21 Dec, 3064856 = 187:** 272 (seasonality +2%, demand -1%) x **OBA -30%** x **recency -6%** x override +5% (Reyhan's 19-21 Dec). **21 Dec, 3090701 = 228:** the same 272 x **OBA -20%** x override +5%, with no recency factor. 21 Dec is 15 days out today, so it has entered the 0-15-day band. That is the same daily mechanism as 18-19 Dec (4 Dec) and 20 Dec (5 Dec): **one more night falls into the band each day.**
- **Settings (get_customizations):** **3064856 uses a custom "Aggressive" occupancy profile.** Its 0-15-day band is -30% at 10% occupancy or less, -25% at 20% and -20% at 30-40%. **3090701 uses "Market Driven" (recommended).** Booking Recency is the **same default on both**: "gradual discount from 5% (no bookings in the last 15 days) up to 15% (no bookings in the last 45 days), affecting prices for the next 30 days". Last-minute: no discount on both.
- **Why 3064856 went from -25% to -30% (inference):** under the Aggressive table, 3064856's own 0-15-day occupancy fell from the 10-20% band to 10% or less. That fits the 6 Dec booked night rolling out of the window. 10-12 Dec counts as Blocked on 3064856, not Booked, because 3090701 holds that booking.
- **Why only 3064856 has a recency factor: NOT CHECKED.** From reservations.csv and the PriceLabs statuses, 3064856's last booking was made 16 Nov (Booking.com 22-27 Dec). 20 days without a booking gives about 6.7% on the default curve, which matches the -6%. But 3090701's last booking was made 15 Nov (Airbnb 10-13 Dec) and it shows **no** recency factor. The settings are identical, so booking-made dates alone do not explain the gap.
- **5 Jan +17% / +23%:** 5 Jan is now 30 days out. This is the same boundary jump that 3 Jan showed on 4 Dec and 4 Jan showed on 5 Dec (inference: leaving the 31-60-day band).

**Twins on Airbnb now:** 3064856 is **12.2-15.4% under 3090701 on every 13-20 Dec stay** (13-16 Dec £179.33 vs £207.33). It was 7.8-9.5% under on 5 Dec and 1-3% under on 4 Dec. In January the twins are within ±4%. **Guests see both listings, so the cheaper twin sets the flat's price. That price has now been cut about 14% in two days (13-16 Dec £208.67 on 4 Dec -> £179.33) on 13-20 Dec, with no market or comp move.**

### Default stays
| Default stay | Ours | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| 11-13 Dec (Fri-Sun) | booked (3090701, Airbnb 10-13 Dec) / blocked twin | none returned (0) | (18, 317.25) |
| 8-10 Dec (Tue-Thu) | 8 Dec blocked + 9 Dec unbookable | 218.50 (4) | (37, 259.50) |
| 5-7 Jan (30 days out) | not returned: min 3 (PriceLabs 219/185; 228/183) | 233.50 (7) | (44, 239.50) |

### 7-13 Dec and the 9 Dec orphan: hold price (0%). The blocker is min 2 plus the 7-8 Dec block, not the price
- **7-8 Dec: still Blocked on both twins (day 5).** There is no reservation and no log entry; the cause is NOT CHECKED. A Booking.com 7-10 Dec stay (made 7 Nov) is cancelled in reservations.csv; whether it is related is NOT CHECKED. 10-12 Dec is booked (3090701, Airbnb 10-13 Dec; blocked on the twin).
- **9 Dec:** PriceLabs **131 / 159**, `unbookable` 1, min 2 (Reyhan's 29 Nov override; **confirm or revert**). It cannot sell between the 7-8 Dec block and the 10 Dec check-in.
- **Comps, 9-10 Dec (1 night):** like-for-like **n=0** (second day). Wider 1-night 2-bed sample: **n=17, median £372** (lowest £225).
- **Estimate** if 9 Dec sold as 1 night (factor 0.766 + £150 cleaning): **£250 (3064856) / £272 (3090701)**. That is **P6 of the wider sample, -33% / -27% vs its median**. Market P50 is 214 at 37% market occupancy.
- **Supported: hold (0%).** The 1-night price is already P6 of the wider set, so price is not what keeps 9 Dec empty. It sells only if 8 Dec reopens or min 2 drops to 1.

### 13-21 Dec
Cheaper twin (3064856) first, because it sets the flat's price.
| Stay | Ours 3064856 / 3090701 (5 Dec) | Comp median (n) | Pctl / vs median (3064856; 3090701) | vs line x0.85 (3064856) | Wider pctl 3064856 / 3090701 (n, median) | PL avg 3064856 vs mkt P50 (mkt occ) | `recommend` (60% vs 49%) |
|---|---|---|---|---|---|---|---|
| 13-15 Dec (min 2) | **206.00** / 234.50 (217.00 / 236.50) | 220.75 (2) | P0 -6.7%; P50 +6.2% | +9.8% | P9 / P38 (34, 245.75) | 171.0 vs 211.5 (39%) | raise +10% |
| **13-16 Dec** | **179.33** / 207.33 (190.00 / 209.67) | 214.50 (2) | **P0 -16.4%**; P50 -3.3% | -1.6% | P2 / P21 (47, 234.00) | 168.7 vs 213.0 (36%) | raise +10% |
| **14-17 Dec** | **177.00** / 205.33 (188.00 / 207.33) | 204.33 (4) | **P25 -13.4%**; P50 +0.5% | +1.9% | P16 / P33 (43, 219.00) | 166.0 vs 215.7 (30%) | raise +10% |
| 15-18 Dec | 178.00 / 206.00 (188.67 / 207.67) | 254.00 (5; 2 lift/skyline comps at £364/£428) | P20 -29.9%; P40 -18.9% | skewed | P10 / P21 (48, 235.00) | 167.0 vs 221.7 (31%) | raise +10% |
| **16-19 Dec** | **182.00** / 211.00 (193.33 / 213.00) | 203.33 (5) | **P20 -10.5%**; P60 +3.8% | +5.3% | P5 / P20 (40, 246.67) | 172.3 vs 230.7 (37%) | raise +10% |
| 14-19 Dec (5 n) | 167.60 / 198.00 (179.40 / 200.00) | 194.60 (1) | P0 -13.9%; P100 +1.7% | +1.3% | P0 / P12 (34, 225.50) | 169.8 vs 223.8 (34%) | raise +10% |
| 17-20 Dec | 188.67 / 219.00 (200.67 / 221.33) | 363.67 (3; skewed by the 2 lift/skyline comps) | P33; P33 | skewed | P6 / P18 (34, 248.50) | 181.0 vs 241.3 (46%) | raise +10% |
| 18-20 Dec | 217.50 / 249.00 (230.00 / 251.50) | 378.50 (3; **plain comp 1014671215040555613 £215.00**) | P33; P33 (**+1.2% / +15.8% vs the plain comp**) | skewed | P11 / P37 (19, 294.50) | 186.0 vs 247.5 (51%) | raise +10% |
| **18-21 Dec** | **192.00** / 223.00 (204.33 / 225.67) | 185.67 (1) | P100 **+3.4%**; P100 +20.1% | +21.7% | **P3 / P21** (29, 256.33) | 185.3 vs 248.0 (52%) | raise +5% |
| 19-21 Dec (min 2) | 219.00 / 250.50 (231.50 / 253.00) | 211.00 (1) | P100 +3.8%; P100 +18.7% | +22.1% | P7 / P33 (15, 287.50) | 188.0 vs 250.5 (55%) | raise +5% |
| **19-22 Dec** | **193.67** / 225.00 (223.67 / 245.33) | 198.67 (1) | P0 **-2.5%**; P100 +13.3% | +14.7% | P0 / P14 (28, 254.83) | 187.7 vs 250.7 (54%) | raise +10% |
| **20-22 Dec** | **217.00** / 248.00 (255.50 / 277.00) | 225.50 (1) | P0 **-3.8%**; P100 +10.0% | +13.2% | P0 / P23 (22, 270.50) | 185.5 vs 250.0 (54%) | raise +10% |
| 13-22 Dec (9 n, weekly -15%) | 151.56 / 181.11 (168.89 / 189.22) | none (0) | n=0 | | P0 / P13 (31, 253.89) | 176.2 vs 231.4 (42%) | numbers only |

**What the evidence supports:**
- **13-19 Dec: about -6% vs comp median for the flat (range -9% to -3%). In price terms that is +10% to +15% on 3064856's open 13-19 Dec nights only, leaving 3090701 as it is.** Today 3064856 sits at **P0-P25, -10.5% to -16.4%** on the clean stays (13-16, 14-17 and 16-19 Dec, n=2-5), around the x0.85 rating line (-1.6% to +5.3%). It is P2-P16 of the wider set and **21-25% under market P50**, while the flat leads market occupancy by 11 pts. 3090701 sits at **P50-P60, -3.3% to +3.8%**. Lifting 3064856's PriceLabs price by 10-15% puts it at about -9% to -3% vs the median on these stays, still 6-10% under its twin (twin rule met). An override would be DSO 13-19 Dec +3% -> about **+16%**. Matching 3064856's occupancy profile to its twin (Market Driven: -20% instead of -30% here) would lift it by about the same **+14%** and is the systemic fix. Both are Corentin's call.
- **t-p13-recency-0512 update:** yesterday's sizing (DSO 13-18 Dec +3% -> +9%) was set against OBA -25%. Overnight the OBA stepped to -30%, which took another 7-8% off. **+9% is now too small: it would leave 3064856 at about -9% to -15% vs median.** The recency factor itself is unchanged at -6% (default setting, same on both twins). Why the twin has none is NOT CHECKED (see above). **Upper-bound value:** 3064856 13-19 Dec PriceLabs sum £1,215, so +13% = +£158 x 0.765 x 0.60 = **about £72** (estimate; elasticity unmeasured).
- **18-22 Dec (incl. 21 Dec 301 -> 228 / 271 -> 187): hold today's engine level (0%), range -3% to +3%. No rise.** The only plain like-for-like comp (1014671215040555613) fell 8-9% overnight. 3064856 is level with it (18-21 Dec +3.4%, 19-21 Dec +3.8%, 19-22 Dec -2.5%, 20-22 Dec -3.8%, n=1 each) and sits at P0-P7 of the wider set. 3090701 is 10-20% over that comp and P14-P33 of the wider set. Reyhan's +5% on 19-21 Dec stays **confirm or revert** (no new proposal).
- **One-line reason:** on 13-19 Dec the comps and market did not move, while the engine cut 3064856 twice (-12%, then -8%) using occupancy computed on half the flat's calendar. That leaves the flat's effective price 10-16% under like-for-like, more than a 0.4-0.5-star gap justifies at an 11-pt occupancy lead. On 18-22 Dec the one plain comp fell with us, so we are already at its level.
- `recommend` says +5% to +10% (lead +11 pts). It ignores the rating cap, and part of the lead is the unexplained 7-8 Dec block counted as occupied. I follow it only as far as the supported +10% to +15% on 3064856 on 13-19 Dec.

### January twins (base 270 under review, a-p13-base-0312): base about 250 supported, about -2% vs median (range -7% to +3%)
| Stay | Ours 3064856 / 3090701 (5 Dec) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | **Estimate at base 250** (3064856 / 3090701; pctl; vs median) |
|---|---|---|---|---|---|---|---|
| 5-7 Jan (default) | not returned (min 3) | 233.50 (7) | | | (44, 239.50) | 202 / 205.5 vs 199 (20%) | |
| 4-6 Jan | not returned (min 3) | 228.75 (8) | | | (44, 238.25) | 212.5 / 228.5 vs 199 (21%) | |
| 3-6 Jan | 230.00 / 245.33 (234.67 / 243.67) | 208.67 (7) | P71 +10.2%; P86 +17.6% | +30%; +38% | P53 / P73 (49, 224.33) | 210.0 / 228.3 vs 200.0 (22%) | 216.67 / 230.86; P57 / P71; +3.8% / +10.6% |
| 3-8 Jan (5 n) | 192.00 / 200.20 (189.80 / 194.00) | 181.70 (8) | P62 +5.7%; P62 +10.2% | +24%; +30% | P39 / P43 (49, 209.60) | 199.8 / 210.0 vs 199.8 (21%) | 180.00 / 187.59; P50; -0.9% / +3.2% |
| **5-8 Jan** | **226.67 / 228.00** (217.67 / 215.67) | 200.00 (8) | **P75 +13.3%; P75 +14.0%** | +33%; +34% | P57 / P59 (51, 216.00) | 196.0 / 197.7 vs 199.3 (20%) | **213.58 / 214.81; P62 / P75; +6.8% / +7.4%** |
| **14-17 Jan** | **215.33 / 213.33** (216.00 / 214.33) | 217.00 (8) | P50 -0.8%; P50 -1.7% | +17%; +16% | P50 / P50 (46, 213.00) | 183.7 / 181.3 vs 200.7 (12%) | **203.09 / 201.23; P38 / P25; -6.4% / -7.3%** |

- **Today:** P50-P86, **-1.7% to +17.6% vs median** (n=7-8, comps rated 4.27-5.0, median 4.78), **16-38% over the rating line**. Market occupancy is 12-22% and there is no recency factor in January. 5-8 Jan rose 4-6% overnight because 5 Jan jumped +17% / +23% (engine, 30-day boundary). The comps barely moved (1568189670839493789 +3%; all others within ±2%).
- **Base 250 (estimate):** price scaled by 250/270, then the same Airbnb factor + £150. **3-8 Jan lands at P50 (-0.9% / +3.2%), 14-17 Jan at P25-P38 (-6% / -7%), 5-8 Jan at P62-P75 (+7%), still lifted by the 5 Jan boundary jump.** PriceLabs' own `recommended_base` is **245 / 242** (listings.csv 6 Dec, unchanged).
- **One-line reason:** at base 270 the twins sit at or above the median (P50-P86) in a 12-22%-occupancy month with a 0.4-0.5-star rating gap. Base 250 brings them to about the median (P25-P75, centre about -2%), which the evidence supports. Base 270 is Reyhan's 2 Dec edit, so a-p13-base-0312 goes to Corentin as **confirm or revert**. Today's evidence repeats yesterday's: revert to about 250, without adding any new discount. If base goes to 250, the December DSOs need scaling by 270/250, or 13-19 Dec on 3064856 falls a further 7.4% (on top of the -15% above).

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb capacity 6)

**No edits since 2 Dec** (`get_user_logs` 3-6 Dec: 0 entries). Base 330, min 180 and max 1800 are unchanged (listings.csv 6 Dec; `recommended_base` 334). PriceLabs `price`, 5 Dec -> 6 Dec:
- **14-18 Dec (open): -1.1% to +1.1%** (280/278/279/322/338 -> 281/281/276/319/335).
- **21 Dec 312 -> 282 (-9.6%) is a booked night: no revenue effect.** It sits inside the Airbnb stay 19-26 Dec (made 6 Nov; PriceLabs `booking_status` Booked). Breakdown today: 330 x seasonality +1% x **demand factor -7%** = 312, x **OBA -5%** x override -5% = 282, min 3. Unlike P13, the cut on P20 21 Dec comes mainly from the demand factor and the OBA on a booked night. Its 5 Dec breakdown was not pulled, so which factor moved is NOT CHECKED. Context: comps on 21-22 Dec (1 night) ask **£450.50 (n=2: 1684834789445533643 £390, 6488364 £511)**; wider P50 £434.50 (n=16).
- 19-25 and 27 Dec-2 Jan: booked. 26 Dec: 602 -> **611 (+1.5%)**, min 1. 5 Jan: 216 -> **267 (+23.6%)** (30-day boundary, as on P13; inference). 6-31 Jan: -2.2% to +2.5%. The lowest January night is 190 (10 Jan), so **min 180 is not binding**.

| Stay | Ours 6 Dec (5 Dec) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (73% vs 41%) |
|---|---|---|---|---|---|---|---|---|
| 11-13 Dec (Fri-Sun default) | booked | 310.00 (1) | comps only | | (29, 408.00) | | | |
| 8-10 Dec (Tue-Thu default) | booked | 244.50 (5) | comps only | | (38, 286.00) | | | |
| 5-7 Jan (30-day default) | not returned (min 3; PriceLabs 267/208) | 264.00 (7) | comps only | | (43, 253.00) | 237.5 vs 191.5 (18%) | | |
| 14-17 Dec | 264.00 (263.67) | 295.33 (9) | P33 / -10.6% | +5.2% | P43 (53, 280.67) | 279.3 vs 212.3 (35%) | 0.766 | raise +10% |
| **14-18 Dec (4 n)** | **259.00** (259.25) | 295.62 (8) | **P25 / -12.4%** | **+3.1%** | P45 (47, 265.25) | 289.2 vs 214.8 (36%) | 0.766 | raise +10% |
| 14-19 Dec (5 open nights) | 258.40 (259.20) | 303.90 (6) | P0 / -15.0% | 0.0% | P34 (56, 299.60) | 298.4 vs 217.2 (37%) | 0.765 | raise +10% |
| 15-18 Dec | 273.67 (274.33) | 300.67 (8) | P25 / -9.0% | +7.1% | P49 (49, 273.67) | 292.0 vs 216.0 (36%) | 0.766 | raise +10% |
| 16-19 Dec | 287.33 (strike £987 -> £862; 289.67) | 321.17 (6) | P17 / -10.5% | +5.3% | P35 (52, 312.33) | 310.0 vs 221.0 (37%) | 0.766 | raise +10% |
| 17-19 Dec (min 2) | 325.50 (strike £739 -> £651; 327.50) | 318.00 (2) | P50 / +2.4% | +20.4% | P50 (38, 325.25) | 327.0 vs 224.5 (38%) | 0.766 | raise +5% |
| 20-23 Dec (context) | booked | 322.67 (8) | comps only | | (42, 350.33) | | | |
| **21-22 Dec (context, 312 -> 282)** | **booked** | 450.50 (2) | comps only | | (16, 434.50) | 282 vs 221 (37%) | | |
| **26 Dec (1 n)** | **618.00** (strike £700 -> £618; 611.00) | **none returned (0)** | n=0 | | **P60** (15, 400.00) | **611** vs P50 249, P75 317, **P90 412** (41%) | 0.766 | |
| 26-30 Dec (context) | 27 Dec booked | 329.75 (5) | comps only | | (37, 395.00) | | | |
| 27-29 Dec (context) | booked | 371.00 (3) | comps only | | (28, 363.00) | | | |
| 3-6 Jan | 281.00 (277.33) | 289.67 (10) | P40 / -3.0% | +14.1% | P73 (52, 234.00) | 270.0 vs 196.0 (22%) | 0.856 | raise +10% |
| 5-8 Jan | 252.33 (237.67) | 269.33 (12) | P42 / -6.3% | +10.2% | P59 (49, 233.00) | 224.7 vs 191.7 (17%) | 0.901 | raise +10% |
| **10-13 Jan** | **232.67** (strike £818 -> £698; 232.00) | 269.33 (12) | **P33 / -13.6%** | +1.6% | P54 (54, 231.00) | 202.7 vs 189.3 (15%) | 0.901 | raise +10% |
| **14-17 Jan** | **238.67** (strike £840 -> £716; 237.33) | 281.00 (11) | **P18 / -15.1%** | **-0.1%** | P35 (51, 245.33) | 209.3 vs 195.3 (15%) | 0.901 | raise +10% |
| 18-21 Jan | 239.00 (strike £857 -> £717; 236.00) | 269.33 (12) | P33 / -11.3% | +4.4% | P56 (55, 231.00) | 209.7 vs 192.3 (14%) | 0.901 | raise +10% |

Line = comp median x 0.85 (judgement; the tool gives x1.08). Market percentiles come from the Nearby Listings compset (2 BR median 252, n=150).

### 14-18 Dec: hold (0%), range 0% to +3%. About -10% to -12% vs comp median, on the x0.85 line
- **Today:** Airbnb 14-18 Dec **£1,036 (£259.00/n), P25, -12.4%** (n=8), +3.1% over the line. 14-17 Dec is P33, -10.6%; 15-18 Dec P25, -9.0%. Both the comps and we were flat overnight (median £295.62, the same as 5 Dec).
- **One-line reason:** with 3 reviews against 4.8 / 18, we should sit about 10% under the like-for-like median. We are there (-9% to -12%) and on the x0.85 line, so neither a rise nor a cut is supported. `recommend` says +10% because it ignores the review gap.

### 21 Dec (312 -> 282): no action, booked
- The night is sold (Airbnb 19-26 Dec, made 6 Nov), so the engine's cut changes nothing we earn. Comps ask £450.50 (n=2) for that single night.

### 26 Dec (Reyhan +100%, min 1; now £611): hold, range -10% to 0%. No rise. The +100% stays confirm or revert
- Airbnb **£618** (+1.1% overnight; Airbnb now shows a strikethrough £700 -> £618, cause NOT CHECKED). The room equivalent is about **£468** (611 x 0.766), above market **P90 412**. PriceLabs 611 is +48% over P90.
- **Like-for-like: n=0** (second day). Wider set: **P60** of 15 one-night 2-beds (median £400).
- **Booking.com:** about 611 x 1.15 = **£703** room at the +15% markup. This is computed from policy and **NOT CHECKED** live (WAF).
- **One-line reason:** it is one orphan night with no priced like-for-like comp, and the price is already above market P90 on a room basis.

### January: hold (0%), range 0% to +3%
- **Today:** P18-P42 (n=10-12), **-3.0% to -15.1%** vs median, on or just over the x0.85 line (-0.1% to +14.1%). Wider set **P35-P73**. PriceLabs is 7-38% over market P50 at 14-22% market occupancy.
- 5-8 Jan rose 6.2% because 5 Jan jumped 216 -> 267 (engine, 30-day boundary). It is P42 / -6.3%, and 3-5 Jan at 269/274/267 is +34-41% over market P50. Watch it. Not a proposal.
- **One-line reason:** the comps held (within ±5.4% except 1516006875488990547, +8% to +13% on 3-6 Jan), we sit on the 3-review floor, and with market occupancy at 14-17% there is no case for more this week.
- Min 180 (Reyhan, 30 Nov) stays **confirm or revert**; it is not binding today.

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P02 Ladbroke Grove, P03 Bayswater
Blocked on purpose (policy `intentional_blocks`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu: no rows in `listings.csv` for 6 Dec. Our price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge, 6 Dec 07:06:31Z; not retried or bypassed). This covers Booking.com comps, our Booking.com prices (including the computed ~£703 Standard on P20 26 Dec), P20's Booking.com capacity, and the twins on Booking.com.
2. **Why 3090701 has no booking-recency factor while 3064856 has -6% is NOT CHECKED.** Both use the same default setting, and by reservations.csv 3090701's last booking (made 15 Nov) is older than 3064856's (16 Nov). The -25% -> -30% OBA step on 3064856 is attributed to the 6 Dec booked night leaving the window by inference only.
3. P20 21 Dec: which factor moved 312 -> 282 is NOT CHECKED (no 5 Dec breakdown). It is a booked night, so this has no revenue effect. The 5 Jan +17% to +24% jumps are inferred from the 30-day band pattern.
4. **P13 7-8 Dec block on both twins (day 5):** the cause is NOT CHECKED. There is no reservation and no log entry. Together with the min 2 override, it keeps 9 Dec unbookable.
5. **Thin like-for-like coverage:** P13 n=0-2 on 11-13, 9-10, 13-15, 13-16, 13-22, 14-19 and 18-22 Dec (only 1014671215040555613 is returned on 18-22 Dec). P20 n=0-2 on 11-13, 17-19, 21-22 and **26 Dec (n=0)**. Only unsold comps can be priced, which biases peak medians. The P13 15-18, 17-20 and 18-20 Dec medians are skewed by the 2 lift/skyline comps.
6. Airbnb factors (0.765-0.767 / 0.810-0.811 / 0.900-0.901) and strikethroughs are inferred from prices; the rule behind them is NOT CHECKED. The base-250 January figures, the 9 Dec figures and the +10% to +15% effect on 3064856 are estimates using these factors.
7. P20 Airbnb capacity is 6 vs policy 4 (18th day). Who changed it is NOT CHECKED.
8. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
9. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
