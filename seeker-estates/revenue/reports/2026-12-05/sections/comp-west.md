# Competitor positioning: WEST + HERTS (D = 2026-12-05)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only. PriceLabs: **9 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 2-5 Dec) for 3064856, 3090701 and 3547481: **the same 26 entries as on 3 and 4 Dec, all Reyhan, all on 2 Dec (last one 20:43:14Z). Nothing new.** Every overnight move on P13 and P20 came from the engine, not an edit.
2. `get_listing_prices` reason=true, 3064856, 13 Dec.
3. `get_listing_prices` reason=true, 3090701, 13 Dec.
4. `get_listing_prices` reason=true, 3547481, 26 Dec.
5. `get_neighbourhood_data` (detail) 3064856: 2 BR median **214** (n=113, unchanged).
6. `get_neighbourhood_data` (detail) 3547481: 2 BR median **253** (n=149; 4 Dec 254).
7. `get_listing_date_overrides` 3064856 (5 Dec-28 Feb): **unchanged vs 4 Dec.** The latest `updated_at` is 2 Dec 20:43Z.
8. `get_listing_prices` reason=true, 3064856, 20 Dec.
9. `get_listing_prices` reason=true, 3064856, 14 Jan.

**Market did not move.** Market P50, 4 Dec -> 5 Dec, moved by at most ±2% on every date to 31 Jan, on both compsets. For example, P13 13 Dec 214 -> 211 and 20 Dec 247 -> 247; P20 20 Dec 221 -> 220 and 26 Dec 252 -> 250.

**OTAs:**
- **Airbnb:** I fetched 26 listing pages at **2026-12-05 07:07:22-07:08:00Z** (all HTTP 200). Searches ran **07:05:38-07:13:23Z** with plain `curl`, using the same scripts, search boxes, comp ids and 4-adult search parameter as 18 Nov-4 Dec. Default stays today (Saturday): **11-13 Dec** (next Fri-Sun), **8-10 Dec** (Tue-Thu) and **4-6 Jan** (30 days out). I kept yesterday's stays for the trend, and added P20 **20-23 Dec** and **27-29 Dec** (context for the 20-29 Dec cut).
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 15-18 Dec, 4-adult search parameter) at 07:08:10Z returned the AWS WAF challenge (HTTP 202, `awsWafCookieDomainList`). I did not retry or bypass it.

**Method** (unchanged): price = Airbnb all-in total / nights, after any offer shown. It **includes the £150 cleaning** plus any Airbnb guest fee; taxes are not shown separately. Line = comp median x (1 + `quality_premium`). For the twins, `quality_premium(4.36, 4.78)` and `quality_premium(4.31, 4.78)` both give **-0.15** (the cap). For P20 the tool gives +0.08 (5.0 vs 4.80), but I keep a judgement line of x0.85 because 3 reviews prove nothing. `recommend` inputs: P13 occupancy 63% vs market 49%; P20 77% vs 42% (kpi_pack 5 Dec `pricelabs_occ_next_30_incl_blocks` / `market_occ_30`). Airbnb factor = (Airbnb total - £150) / sum of **today's** PriceLabs `price`: **0.765-0.766** at 28 days or less, **0.810** on 5-night stays, **0.900-0.901** beyond 28 days. These are unchanged. **Airbnb follows today's `price`, so the overnight cuts are live.** For example, 3064856 13-16 Dec is now £570 = (188+183+178) x 0.765 + 150 (4 Dec £626). Using `user_price` (which equals yesterday's `price` on the open nights) would give 0.62-0.68.

**Comp sets: same ids as 18 Nov-4 Dec. None replaced; all 23 are active.** Every comp was returned on at least one priced stay today. 1761224847419174970 appears only on 14-17 Dec (£210). 6488364 appears only on 27-29 Dec and in January.

**Ratings and reviews** (listing pages, 5 Dec 07:07-07:08Z): one change. **1316210326145130709 is now 4.85 from 59 reviews** (was 4.84 from 58). Ours: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3). Comp medians: P13 **4.78** / **14** reviews; P20 **4.80** / **18**. Review gap vs comp median: 3090701 **-3**, 3064856 **-1**, P20 **-15**.

**P20 Airbnb capacity: still 6 (17th day).** Our page shows `personCapacity` 6 (5 Dec 07:08Z), while policy `listing_facts.P20.max_guests` says 4. It stays **confirm or revert** for Corentin; I propose nothing. Searches use the 4-adult parameter and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 4 Dec (Airbnb):**
- **P13:** 64 pairs, all within **±9.4%**. The comps softened on 14-22 Dec: 1014671215040555613 fell 4-9% on 17-22 Dec (18-20 Dec £245.50 -> £222.50), 1761224847419174970 fell 7.4% (14-17 Dec), and 1436773605049626293 fell 5-7% (8-10 Dec, 16-19 Dec, January). Presence change: 1411449348357673454 (Superhost, 2 bath) is gone from 8-10 and 9-10 Dec (likely booked). **Ours: 3064856 fell 8.1-9.7% on 13-20 Dec stays and 13-16% on stays that include 20 Dec. 3090701 fell 0.5-1.3% on 13-20 Dec, and 7-10% only on stays that include 20 Dec.** In January we moved -0.6% to +5.5% (3-6 Jan, see 4 Jan below).
- **P20:** 113 pairs, all within **±13.4%**. **1316210326145130709 (lift, 2 bath) fell 12.5-13.4% on every 14-19 Dec stay** (£358-£390 -> £311-£340). 6488364 (£234-£252) is gone from all 14-19 Dec stays. 1516006875488990547 rose 9.3% on 3-6 Jan. Ours moved -1.0% to +0.2% on 14-19 Dec, **-3.8% on 26 Dec** and +3.0% on 3-6 Jan. On 14-18 Dec the median is **£295.62 (n=8)**, against £295.25 (n=9) on 4 Dec.

**Rows written:** **1,914 rows** appended to `data/snapshots/2026-12-05/comps.csv` under `flock` on `.comps.csv.lock`. Another agent had already copied the file forward from 4 Dec (58,288 lines, no 5 Dec comp-west rows); it now has 60,202 lines. Breakdown: kept comps P13 231 (11 x 21 stays) and P20 228 (12 x 19); ours `P13:ours` 42 and `P20:ours` 19; wider 2-bed sample `P13:wide` 668 and `P20:wide` 726. A blank price with "NOT RETURNED" in `source` means the comp was not returned for that stay. I also appended **47 rows** (our Airbnb displayed prices) to `channel_checks.csv` under `.channel_checks.csv.lock` (1,163 -> 1,210 lines). To find these rows, filter `source` on "comp-west", "checked 2026-12-05" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-12-05')` + `positioning.comp_summary`, filtered by stay, gives the same numbers as the tables:
- P13 13-16 Dec (3064856 £190.00): n=2, median 214.50, P0, -11.4%.
- P13 14-17 Dec (3064856 £188.00): n=4, median 204.33, P25, -8.0%.
- P13 18-21 Dec (3064856 £204.33): n=1, median 202.33, P100, +1.0%.
- P13 14-17 Jan (3064856 £216.00): n=8, median 217.00, P50, -0.5%.
- P20 14-18 Dec (£259.25): n=8, median 295.62, P25, -12.3%.
- P20 14-17 Jan (£237.33): n=11, median 281.00, P18, -15.5%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-05 07:05-07:13Z)
- A blank cell means the comp was not returned for that stay (booked or min stay). "Not returned" for us means booked or blocked, the min stay was not met, or the night is unbookable.
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED. Cleaning is INCLUDED in every cell. Platform: Airbnb; check date: 2026-12-05. P13 search box centre 51.50882, -0.23425; P20 51.49601, -0.01586. P13 searches ran 07:05:38-07:13:23Z and P20 searches 07:05:42-07:12:55Z; exact per-stay times are in `source`.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 4 Jan-6 Jan | 9 Dec-10 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 13 Dec-15 Dec | 13 Dec-22 Dec | 14 Dec-19 Dec | 18 Dec-20 Dec | 3 Jan-6 Jan | 3 Jan-8 Jan | 5 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 6 | 4.86 (14) | Garden view/balcony; Guest favourite; free cancellation |  |  |  |  |  | 210 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.85 (13) | Paid parking; Guest favourite; free cancellation |  |  | 244 |  | 198.67 | 198.67 | 198.67 | 203.33 |  |  |  |  |  | 207 |  | 194.6 |  | 235.67 | 229 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  | 206 | 206.5 |  |  |  |  | 189.67 |  |  |  |  |  |  |  |  |  | 189 | 175 | 188.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 239 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 219.33 | 197.2 | 214 | 225.33 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 175 | 193.67 | 201.67 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  | 146.5 |  |  | 151.67 |  |  |  |  |  |  |  |  |  |  |  | 137.67 | 128.2 | 135.67 | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.78 (18) | none listed |  | 216 | 233.5 |  |  |  | 177 | 182 | 190.67 | 202.33 | 232 | 216.33 | 248.5 |  |  |  | 222.5 | 208.67 | 188.4 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | Lift; skyline view |  |  | 433.5 |  |  |  | 444.67 | 450.67 | 456.67 |  |  |  |  |  |  |  | 477 | 428 | 413.2 | 419.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 221 |  |  | 230.33 | 246 | 254 |  |  |  |  |  |  | 234.5 |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  | 308.5 |  |  |  |  | 363.67 | 363.67 | 363.67 |  |  |  |  |  |  |  | 378.5 |  |  |  | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.71 (14) | Paid parking; garden |  |  | 152.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 133 | 141.67 | 161.67 |
| **Comp median (n)** | | | 4.78 (14) | | - (0) | **218.50** (4) | **233.50** (7) | - (0) | **214.50** (2) | **204.33** (4) | **254.00** (5) | **203.33** (5) | **363.67** (3) | **202.33** (1) | **232.00** (1) | **216.33** (1) | **248.50** (1) | **220.75** (2) | - (0) | **194.60** (1) | **378.50** (3) | **208.67** (7) | **181.70** (8) | **201.17** (8) | **217.00** (8) |
| Wider 2-bed sample median (n) | | | | | 302.00 (17) | 252.00 (47) | 239.00 (39) | 354.00 (18) | 233.17 (46) | 219.00 (48) | 239.67 (43) | 240.67 (43) | 244.33 (33) | 262.00 (32) | 285.00 (15) | 263.50 (32) | 277.00 (23) | 254.75 (34) | 244.83 (34) | 227.00 (38) | 294.50 (21) | 225.50 (48) | 203.30 (44) | 216.00 (45) | 216.50 (48) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | not returned | not returned | not returned | **209.67** (strike £713 -> £629) | **207.33** | **207.67** | **213.00** | **221.33** (strike £754 -> £664) | **225.67** (strike £770 -> £677) | **253.00** | **245.33** (strike £840 -> £736) | **277.00** | **236.50** (strike £530 -> £473) | **189.22** (strike £1,977 -> £1,703) | **200.00** (strike £1,095 -> £1,000) | **251.50** (strike £565 -> £503) | **243.67** | **194.00** (strike £1,061 -> £970) | **215.67** | **214.33** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | not returned | not returned | not returned | **190.00** (strike £645 -> £570) | **188.00** (strike £637 -> £564) | **188.67** (strike £639 -> £566) | **193.33** (strike £655 -> £580) | **200.67** (strike £681 -> £602) | **204.33** (strike £695 -> £613) | **231.50** (strike £519 -> £463) | **223.67** (strike £762 -> £671) | **255.50** (strike £574 -> £511) | **217.00** (strike £484 -> £434) | **168.89** (strike £1,761 -> £1,520) | **179.40** (strike £980 -> £897) | **230.00** | **234.67** | **189.80** (strike £1,038 -> £949) | **217.67** | **216.00** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 4 Jan-6 Jan | 14 Dec-17 Dec | 14 Dec-19 Dec | 16 Dec-19 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 15 Dec-19 Dec | 17 Dec-19 Dec | 20 Dec-23 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 27 Dec-29 Dec | 3 Jan-6 Jan | 5 Jan-8 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.91 (54) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 281 | 277.8 | 281 | 279 | 281 | 279 |  | 281 |  | 284.25 |  | 281 | 281 | 281 | 281 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation |  | 287 | 288.5 |  |  |  |  |  |  |  |  |  | 299.75 |  | 257.67 | 257.67 | 257.67 | 257.67 | 258.33 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  | 403.5 |  |  |  |  |  |  |  |  |  |  |  | 393.33 | 393.33 | 393.33 | 393.33 | 393.33 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.85 (59) | Lift; 2 bath |  |  |  | 312.33 | 312.6 | 339.67 | 311.5 | 323.33 | 321.75 |  | 334 |  |  |  | 295.33 | 289.33 | 283.67 | 289 | 289.67 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 382.67 | 378.6 | 382.67 | 380.25 | 382.67 | 380.25 |  | 382.67 |  | 380.25 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  |  | 212 | 295.33 | 299.2 | 302 | 295.25 | 295.33 | 300.25 | 305.5 | 312 |  |  |  | 212 | 212 | 232 | 239.67 | 232 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 244.5 | 247 | 206 |  |  | 196.25 | 206 |  |  | 206 |  |  | 281.5 |  | 227 | 227 |  | 227 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 333.33 | 327.8 | 333.33 | 329.75 | 333.33 | 329.75 |  | 333.33 |  | 329.75 |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  |  |  |  |  |  | 374 |  | 214.67 | 201.67 | 217.67 | 205 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  | 188 | 190 | 199.67 |  |  |  |  |  |  |  |  |  |  | 192.67 | 172.67 | 169.33 | 171.33 | 172.33 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 227 | 264 | 194.33 |  |  | 187.5 | 194.33 |  |  | 194.33 |  |  |  | 250 | 250 | 250 | 250 | 250 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | Balcony; Superhost; Guest favourite | 310 | 290 | 310 | 306 | 291.8 | 309 | 296 | 306 | 298.25 | 330.5 | 348.67 |  | 360 | 390 | 298.33 | 290 | 298.33 | 306.67 | 290 |
| **Comp median (n)** | | | 4.80 (18.0) | | **310.00** (1) | **244.50** (5) | **264.00** (7) | **295.33** (9) | **305.90** (6) | **321.17** (6) | **295.62** (8) | **300.67** (8) | **311.00** (6) | **318.00** (2) | **322.67** (8) | - (0) | **329.75** (5) | **374.00** (3) | **288.17** (10) | **269.33** (12) | **269.33** (12) | **281.00** (11) | **269.67** (12) |
| Wider 2-bed sample median (n) | | | | | 444.50 (32) | 290.00 (39) | 235.50 (49) | 263.17 (52) | 300.00 (51) | 309.00 (49) | 285.25 (49) | 274.33 (51) | 300.25 (53) | 313.50 (41) | 334.00 (45) | 400.00 (15) | 391.25 (38) | 364.50 (28) | 233.00 (53) | 233.00 (53) | 231.00 (41) | 245.00 (52) | 231.50 (52) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (3)** | | 6 | | | not returned | not returned | not returned | **263.67** (strike £904 -> £791) | **259.20** | **289.67** | **259.25** (strike £1,194 -> £1,037) | **274.33** | **270.25** | **327.50** (strike £744 -> £655) | not returned | **611.00** | not returned | not returned | **277.33** | **237.67** (strike £832 -> £713) | **232.00** (strike £820 -> £696) | **237.33** (strike £841 -> £712) | **236.00** (strike £859 -> £708) |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight: listing-level PriceLabs discounts on 3064856, not an edit and not the market
PriceLabs `price`, 4 Dec -> 5 Dec (raw price files). Open nights only matter:

| Nights | 3064856 | 3090701 | Status |
|---|---|---|---|
| 6-8, 10-12 Dec | -11% to -12% | -0.5% to -1.5% | booked or blocked: **no revenue effect** |
| **9 Dec** (orphan) | 162 -> **143** (-11.7%) | 164 -> **163** (-0.6%) | open, `unbookable` 1, min 2 |
| **13-19 Dec** | 212/208/202/205/212/224/239 -> **188/183/178/180/185/196/209 (-11.3% to -12.7%)** | 215/210/205/208/214/227/242 -> **214/208/203/205/210/223/238 (-0.5% to -1.9%)** | open, min 2 |
| **20 Dec** | 287 -> **200 (-30.3%)** | 298 -> **227 (-23.8%)** | open, min 2 |
| 21 Dec | 289 -> 271 (-6.2%) | 300 -> 301 (+0.3%) | open, min 2 |
| 22 Dec-2 Jan | -1.7% to -6.8% | 0% to +4.8% | booked or blocked: no revenue effect |
| **4 Jan** | 188 -> **221 (+17.6%)** | 187 -> **230 (+23.0%)** | open, min 3 |
| 5-31 Jan | -1.1% to +1.6% | -1.6% to +1.1% | open, min 3 |

**Cause, from the price breakdown (reason=true):**
- **13 Dec, 3064856 = 188:** market 259 (base 270, seasonality -1%, demand -3%) x **occupancy-based adjustment -25%** x **booking recency factor (custom) -6%** x override +3%.
- **13 Dec, 3090701 = 214:** the same market 259 x **occupancy-based adjustment -20%** x override +3%. **No booking-recency factor.**
- 4 Dec check: 259 x 0.80 x 1.03 = 213, against 3064856's 212 on 4 Dec. So overnight 3064856 picked up **the next occupancy step (-20% -> -25%) and the -6% recency factor**. 0.9375 x 0.94 = 0.881, which matches the -12% seen on all 26 nights.
- **The twins diverge because PriceLabs prices each listing on its own calendar.** It treats them as two flats, each seeing only part of the bookings. On 3064856, 10-12 Dec shows as Blocked (3090701 holds the booking) and 22-26 Dec shows as Booked. On 3090701 it is the other way round. Policy (`linked_listings.P13`) says these blocks are bookings, but PriceLabs' occupancy and recency inputs treat them separately. Exactly which threshold 3064856 crossed overnight is NOT CHECKED: its last booking-made date per listing is not in `reservations.csv` (`pricelabs_id` is blank), and the last P13 booking made on either twin was 16 Nov.
- **20 Dec (common drop):** 3064856 = 270 (seasonality +2%, demand -2%) x **occupancy -25%** x recency -6% x override +5% = 200. Yesterday 20 Dec was 16 days out; today it is 15 days out, so it has entered the 0-15-day band of the "Aggressive" profile (16-30 days: 0%). That is the same mechanism as yesterday's 18-19 Dec drop: **each day one more night falls into the band.** 3090701 20 Dec (-23.8%) fits -20% occupancy with no recency; its breakdown was not pulled (inference).
- **4 Jan (+18% / +23%):** 4 Jan is now 30 days out. This is the same jump 3 Jan showed yesterday, and is consistent with leaving the 31-60-day band (-10% to -15% at low occupancy). That is an inference.
- **January (14 Jan, 3064856 = 183):** 270 x seasonality -18% x demand -1% = 219, then occupancy -15% and override -2%. **No recency factor in January.**

**Twins on Airbnb now:** 3064856 is **7.8-9.5% under 3090701 on every 13-22 Dec stay** (13-16 Dec £190.00 vs £209.67). Yesterday 3064856 was 1.0-2.9% under. In January they are within ±4%. The twin rule (keep them different) is met. **Guests see both listings, so the cheaper twin sets the flat's effective price.** That means the flat itself was cut about 9% on Airbnb for 13-22 Dec.

### Default stays
| Default stay | Ours | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| 11-13 Dec (Fri-Sun) | booked (3090701) / blocked twin | none returned (0) | (17, 302.00) |
| 8-10 Dec (Tue-Thu) | 8 Dec blocked + 9 Dec unbookable | 218.50 (4) | (47, 252.00) |
| 4-6 Jan (30 days out) | not returned: min 3 (PriceLabs 221/187, 230/185) | 233.50 (7) | (39, 239.00) |

### 6-13 Dec and the 9 Dec orphan: hold (0%). Price is fine; the blocker is min 2 plus the 7-8 Dec block
- 6 Dec is booked (stay 2-7 Dec). **7-8 Dec is still Blocked on both twins (day 4)**; there is no reservation and no log entry, and the cause is NOT CHECKED. A Booking.com 7-10 Dec stay (booked 7 Nov) is cancelled in `reservations.csv`; whether it is related is NOT CHECKED. 10-12 Dec is booked (3090701; blocked on the twin).
- 9 Dec: PriceLabs **143 / 163**, `unbookable` 1, min 2 (Reyhan's 29 Nov override; **confirm or revert**). It cannot sell between the 7-8 Dec block and the 10 Dec check-in.
- **Comps, 9-10 Dec (1 night):** like-for-like **n=0 today**. 1411449348357673454 (£270 yesterday) has gone, likely booked. Wider 1-night 2-bed sample: **n=18, median £354** (range £215-£450).
- **Estimate** (factor 0.766 + £150 cleaning) if 9 Dec were sellable for 1 night: **£260 (3064856) / £275 (3090701)**. That is **P11 of the wider sample (-27% / -22% vs its median)**. Market P50 is 214 (38% market occupancy).
- **Supported: hold (0%).** One-line reason: a 1-night price at P11 of the wider set is already low enough for a 4.3-star flat; the night sells only if min 2 drops to 1 or 8 Dec reopens, not through price.

### 13-21 Dec
Cheaper twin (3064856) first, because it sets the flat's price.
| Stay | Ours 3064856 / 3090701 (4 Dec) | Comp median (n) | Pctl / vs median (3064856; 3090701) | vs line x0.85 (3064856) | Wider pctl 3064856 / 3090701 (n, median) | PL avg 3064856 vs mkt P50 (mkt occ) | Factor | `recommend` (63% vs 49%) |
|---|---|---|---|---|---|---|---|---|
| 13-15 Dec (min 2) | **217.00** / 236.50 (236.00 / 238.00) | 220.75 (2) | P50 -1.7%; P100 +7.1% | +15.6% | P15 / P35 (34, 254.75) | 185.5 vs 211.0 (40%) | 0.765 | raise +10% |
| **13-16 Dec** | **190.00** / 209.67 (208.67 / 210.67) | 214.50 (2) | **P0 -11.4%**; P50 -2.3% | +4.2% | P2 / P17 (46, 233.17) | 183.0 vs 212.7 (37%) | 0.765 | raise +10% |
| **14-17 Dec** | **188.00** / 207.33 (207.00 / 209.00) | 204.33 (4) | **P25 -8.0%**; P50 +1.5% | +8.2% | P17 / P29 (48, 219.00) | 180.3 vs 215.7 (32%) | 0.765 | raise +10% |
| 15-18 Dec | 188.67 / 207.67 (208.00 / 210.00) | 254.00 (5; 2 lift/skyline comps at £364/£445) | P20 -25.7%; P40 -18.2% | skewed | P9 / P19 (43, 239.67) | 181.0 vs 221.0 (33%) | 0.766 | raise +10% |
| **16-19 Dec** | **193.33** / 213.00 (213.67 / 215.67) | 203.33 (5) | **P40 -4.9%**; P60 +4.8% | +11.9% | P7 / P19 (43, 240.67) | 187.0 vs 230.7 (39%) | 0.766 | raise +10% |
| 14-19 Dec (5 n) | 179.40 / 200.00 (200.40 / 202.40) | 194.60 (1) | P0 -7.8%; P100 +2.8% | | P0 / P18 (38, 227.00) | 184.4 vs 223.8 (36%) | 0.810 | |
| 17-20 Dec | 200.67 / 221.33 (222.33 / 224.33) | 363.67 (3; skewed by the 2 lift/skyline comps) | P33; P33 | skewed | P9 / P21 (33, 244.33) | 196.7 vs 241.3 (48%) | 0.766 | |
| **18-20 Dec** | **230.00** / 251.50 (252.50 / 254.50) | 378.50 (3; 2 lift/skyline at £379/£477; **plain comp 1014671215040555613 £222.50**) | P33; P33 (**+3.4% / +13.0% vs the plain comp**) | skewed | **P10 / P29** (21, 294.50) | 202.5 vs 248.5 (53%) | 0.765 | |
| **18-21 Dec** | **204.33** / 225.67 (241.33 / 245.67) | 202.33 (1) | P100 **+1.0%**; P100 +11.5% | +18.8% | **P6 / P9** (32, 262.00) | 201.7 vs 248.0 (54%) | 0.765 | raise +5% |
| 19-21 Dec (min 2) | 231.50 / 253.00 (276.50 / 282.00) | 232.00 (1) | P0 -0.2%; P100 +9.1% | +17.4% | P0 / P13 (15, 285.00) | 204.5 vs 249.5 (57%) | 0.765 | |
| 19-22 Dec | 223.67 / 245.33 (258.00 / 264.33) | 216.33 (1) | P100 +3.4%; P100 +13.4% | | P6 / P28 (32, 263.50) | 226.7 vs 250.0 (56%) | 0.766 | |
| 20-22 Dec | 255.50 / 277.00 (295.50 / 304.00) | 248.50 (1) | P100 +2.8%; P100 +11.5% | | P13 / P48 (23, 277.00) | 235.5 vs 249.0 (56%) | 0.766 | |
| 13-22 Dec (9 n, weekly -15%) | 168.89 / 189.22 (193.33 / 196.89) | none (0) | n=0 | | P3 / P12 (34, 244.83) | 198.9 vs 231.1 (44%) | 0.765 | numbers only |

**What the evidence supports:**
- **13-17 Dec: about -3% vs comp median (range -5% to 0%). That means about +5% to +8% on 3064856's open 13-19 Dec nights, leaving 3090701 as it is.** 3064856 (the flat's effective price) has dropped from the median (P50, -2.7%, 4 Dec) to **P0-P25, -8% to -11%** (n=2-4). 3090701 sits at P50 (-2.3% to +1.5%). Both are P2-P29 of the wider set, and PriceLabs on 3064856 is now 14-19% under market P50, while the flat leads market occupancy by 14 pts (63% vs 49%). The comps moved -7% to 0% on these stays, the market P50 ±2%. Undoing roughly the -6% recency factor on 3064856 would put it about 3-4% under 3090701. That keeps the twins different (policy) and fits Corentin's "cut PriceLabs discounts".
- **18-22 Dec: hold today's engine level on 3064856 (0%), range 0% to +5%.** 3064856 is now level with the only plain like-for-like comp (18-20 Dec +3.4% vs £222.50; 18-21 Dec +1.0%; 19-21 Dec -0.2%; 20-22 Dec +2.8%, n=1 each) and P0-P13 of the wider set. **Yesterday's "+5% on 20-21 Dec not supported" no longer applies**: the 0-15-day band cut 20 Dec by 24-30%. Reyhan's +5% on 19-21 Dec stays **confirm or revert** (no new proposal).
- **One-line reason:** the comps and market barely moved (comps -9% to 0%, P50 ±2%). The -12% came from PriceLabs discounts computed on half the flat's calendar, and the 3064856 listing now underprices the flat by 8-11% vs like-for-like on 13-17 Dec. That is more than a 0.4-0.5-star gap justifies, given a 14-pt occupancy lead.
- `recommend` says +5% to +10% (lead +14 pts). It ignores the rating cap, and part of the lead is the unexplained 7-8 Dec block counted as occupied. I follow it only as far as the supported +5% to +8% on 3064856.

### January twins (base 270 under review, a-p13-base-0312): base about 250 supported, about -3% vs median (range -7% to 0%)
| Stay | Ours 3064856 / 3090701 (4 Dec) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | **Estimate at base 250** (3064856 / 3090701; pctl; vs median) |
|---|---|---|---|---|---|---|---|
| 4-6 Jan (default) | not returned (min 3) | 233.50 (7) | | | (39, 239.00) | 221/187 ; 230/185 vs 198 (21%) | |
| 3-6 Jan | 234.67 / 243.67 (229.33 / 231.00) | 208.67 (7) | P71 +12.5%; P86 +16.8% | +32%; +37% | P54 / P71 (48, 225.50) | 205.0 / 215.0 vs 199.0 (22%) | 221.02 / 229.37; P71; +5.9% / +9.9% |
| 3-8 Jan (5 n) | 189.80 / 194.00 (187.00 / 187.40) | 181.70 (8) | P62 +4.5%; P62 +6.8% | +23%; +26% | P41 / P43 (44, 203.30) | 197.2 / 202.4 vs 199.2 (22%) | 177.90 / 181.80; P50; -2.1% / +0.1% |
| **5-8 Jan** | **217.67 / 215.67** (218.00 / 216.33) | 201.17 (8) | **P75 +8.2%; P75 +7.2%** | +27%; +26% | P51 / P47 (45, 216.00) | 186.0 / 184.0 vs 199.0 (20%) | **205.17 / 203.50; P50; +2.0% / +1.2%** |
| **14-17 Jan** | **216.00 / 214.33** (216.67 / 215.67) | 217.00 (8) | P50 -0.5%; P50 -1.2% | +17%; +16% | P46 / P44 (48, 216.50) | 184.3 / 182.3 vs 200.3 (13%) | **203.78 / 202.11; P38; -6.1% / -6.9%** |

- **Today:** P50-P86, **-1.2% to +16.8% vs median** (n=7-8, comps rated 4.27-5.0, median 4.78), **16-37% over the rating line**. Market occupancy is 13-22%; there is no recency factor in January. 3-6 Jan rose again (+2% / +5.5%) because 4 Jan jumped +18-23% (engine, 30-day boundary). The comps barely moved (1436773605049626293 -5%; all others within ±2%).
- **Base 250 (estimate):** price scaled by 250/270, then the same Airbnb factor + £150. I checked the "now" estimates against today's Airbnb totals to within about £1. **5-8 Jan and 14-17 Jan land at P38-P50, -6.9% to +2.0% vs median; 3-8 Jan at P50, -2.1% to +0.1%.** 3-6 Jan is still +6-10% because of the 3-4 Jan boundary jumps. PriceLabs' own `recommended_base` is **245 / 242** (listings.csv 5 Dec).
- **One-line reason:** at base 270, the twins sit at or above the median (P50-P75 on clean stays) in a 13-22%-occupancy month, with a 0.4-0.5-star rating gap. Base 250 brings them to about the median (P38-P50), which the evidence supports. Base 270 is Reyhan's 2 Dec edit, so it goes to Corentin as **confirm or revert** (a-p13-base-0312). Today's evidence is the same as yesterday's: revert to about 250, without adding any new discount.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb capacity 6)

**No edits since 2 Dec 19:08Z** (`get_user_logs`). Base 330, min 180 and max 1800 are unchanged (listings.csv 5 Dec; `recommended_base` 334). PriceLabs `price`, 4 Dec -> 5 Dec:
- 14-18 Dec (open): **-2.1% to +0.9%** (284/284/280/323/335 -> 280/278/279/322/338).
- **20-29 Dec: every night except 26 Dec is booked** (stays 19-26 Dec and 27 Dec-3 Jan, both Airbnb, booked 6 Nov and 15 Nov). 20 Dec 336 -> 285 (-15.2%), 21-25 Dec -5.9% to -8.8%, and 27-31 Dec -4.8% to -7.1% are all on **booked nights: no revenue effect.** 20 Dec fits entering the 0-15-day band (as on P13); the 21-31 Dec moves are NOT CHECKED (no breakdown pulled for a booked night).
- **26 Dec (the only open night): 633 -> 602 (-4.9%).** Breakdown today: 359 (base 330, seasonality -1%, **demand +10%**) x **orphan-day factor -20%** x occupancy +5% x **override +100%** (Reyhan) = 602, min 1. 26 Dec is a 1-night orphan between the two bookings. Yesterday's breakdown was not pulled, so which factor moved by 5% is NOT CHECKED. Market P50 on 26 Dec only went 252 -> 250.
- **4 Jan: 226 -> 273 (+20.8%)** (30-day boundary, same as P13 and yesterday's 3 Jan; inference). 5-31 Jan moved -4.1% to +0.5%. The lowest January night is 191 (10 Jan), so **min 180 is not binding**.

| Stay | Ours 5 Dec (4 Dec) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (77% vs 42%) |
|---|---|---|---|---|---|---|---|---|
| 11-13 Dec (Fri-Sun default) | booked | 310.00 (1) | comps only | | (32, 444.50) | | | |
| 8-10 Dec (Tue-Thu default) | booked | 244.50 (5) | comps only | | (39, 290.00) | | | |
| 4-6 Jan (30-day default) | not returned (min 3; PriceLabs 273/216) | 264.00 (7) | comps only | | (49, 235.50) | 244.5 vs 194.0 (21%) | | |
| 14-17 Dec | 263.67 (strike £904 -> £791; 266.33) | 295.33 (9) | P33 / -10.7% | +5.0% | P50 (52, 263.17) | 279.0 vs 213.0 (36%) | 0.766 | raise +10% |
| **14-18 Dec (4 n)** | **259.25** (strike £1,194 -> £1,037; 261.50) | 295.62 (8) | **P25 / -12.3%** | **+3.2%** | P39 (49, 285.25) | 289.8 vs 215.5 (37%) | 0.765 | raise +10% |
| 14-19 Dec (5 open nights) | 259.20 (260.60) | 305.90 (6) | P0 / -15.3% | -0.3% | P29 (51, 300.00) | 299.4 vs 218.0 (38%) | 0.766 | raise +10% |
| 15-18 Dec | 274.33 (276.33) | 300.67 (8) | P25 / -8.8% | +7.3% | P49 (51, 274.33) | 293.0 vs 216.3 (37%) | 0.766 | raise +10% |
| 16-19 Dec | 289.67 (289.33) | 321.17 (6) | P17 / -9.8% | +6.1% | P35 (49, 309.00) | 313.0 vs 221.7 (38%) | 0.766 | raise +10% |
| **17-19 Dec (min 2; includes 18 Dec)** | **327.50** (strike £744 -> £655; 327.00) | 318.00 (2) | P50 / +3.0% | +21.2% | P54 (41, 313.50) | 330.0 vs 225.5 (40%) | 0.765 | raise +10% |
| 20-23 Dec (context) | booked | 322.67 (8) | comps only | | (45, 334.00) | | | |
| **26 Dec (1 n)** | **611.00** (635.00) | **none returned (0)**; 1684834789445533643 (£411 on 4 Dec) gone | n=0 | | **P60** (15, 400.00) | **602** vs P50 250, P75 318, **P90 421** (40%) | 0.766 | |
| 26-30 Dec (context) | 27 Dec booked | 329.75 (5) | comps only | | (38, 391.25) | | | |
| 27-29 Dec (context) | booked | 374.00 (3) | comps only | | (28, 364.50) | | | |
| 3-6 Jan | 277.33 (269.33) | 288.17 (10) | P40 / -3.8% | +13.2% | P75 (53, 233.00) | 252.3 vs 196.7 (22%) | 0.901 | raise +10% |
| 5-8 Jan | 237.67 (strike £832 -> £713; 239.00) | 269.33 (12) | P33 / -11.8% | +3.8% | P53 (53, 233.00) | 208.3 vs 192.7 (17%) | 0.901 | raise +10% |
| **10-13 Jan** | **232.00** (strike £820 -> £696; 234.67) | 269.33 (12) | **P25 / -13.9%** | +1.3% | P51 (41, 231.00) | 202.0 vs 190.0 (14%) | 0.901 | raise +10% |
| **14-17 Jan** | **237.33** (strike £841 -> £712; 238.67) | 281.00 (11) | **P18 / -15.5%** | **-0.6%** | P38 (52, 245.00) | 208.0 vs 195.7 (15%) | 0.901 | raise +10% |
| 18-21 Jan | 236.00 (strike £859 -> £708; 238.00) | 269.67 (12) | P33 / -12.5% | +3.0% | P54 (52, 231.50) | 206.7 vs 192.3 (14%) | 0.900 | raise +10% |

Line = comp median x 0.85 (judgement; the tool gives x1.08). Market percentiles come from the Nearby Listings compset (2 BR median 253, n=149).

### 14-18 Dec: hold (0%), range 0% to +3%. About -10% to -12% vs comp median, on the x0.85 line
- **Today:** Airbnb 14-18 Dec **£1,037 (£259.25/n), P25, -12.3%** (n=8), +3.2% over the line. 14-17 Dec is P33, -10.7%. The comps fell on the top end (1316210326145130709 -13%), and the cheap 6488364 is gone (likely booked), so the median is flat (295.25 -> 295.62). We moved -0.4% to -1.0%.
- **One-line reason:** with 3 reviews against 4.8 / 18, we should sit about 10% under the like-for-like median. We are there (-9% to -12%) and on the x0.85 line, so neither a rise nor a cut is supported.

### 20-29 Dec (cut -5% to -15% overnight): no revenue effect, except 26 Dec
- Every night except 26 Dec is booked, so the PriceLabs cut changes nothing we sell. Context only: the comps ask £322.67 (20-23 Dec, n=8) and £374.00 (27-29 Dec, n=3) all-in.

### 26 Dec (Reyhan +100%, min 1; now £602): hold, range -10% to 0%. No rise. The +100% stays confirm or revert
- Airbnb **£611** (-3.8% overnight). The room equivalent is about **£461** (602 x 0.766), above market **P90 421**. PriceLabs 602 is +43% over P90.
- **Like-for-like: n=0 today.** The only comp returned on 4 Dec (1684834789445533643, £411) is gone, likely booked. Wider set: **P60** of 15 one-night 2-beds (median £400).
- **Booking.com:** about 602 x 1.15 = **£692** room at the +15% markup. This is computed from policy and **NOT CHECKED** live (WAF).
- **One-line reason:** it is one orphan night, now with no priced like-for-like comp, and the price is already about 10% above market P90 on a room basis. The engine's -5% today is not a reason to add anything back.

### January: hold (0%), range 0% to +3%
- **Today:** P18-P40 (n=10-12), **-3.8% to -15.5%** vs median, on or just over the x0.85 line (-0.6% to +13.2%). Wider set **P38-P75**. PriceLabs is 6-28% over market P50 at 14-22% market occupancy.
- 3-6 Jan rose +3.0% because 4 Jan jumped 226 -> 273 (engine). It is P40 / -3.8%, and 3-4 Jan at 268/273 is +33% / +41% over market P50 (202 / 194). Watch it. Not a proposal.
- **One-line reason:** the comps held (±2% except one +9%), we sit on the 3-review floor, and with market occupancy at 14-17% there is no case for more this week.
- Min 180 (Reyhan, 30 Nov) stays **confirm or revert**; it is not binding today.

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P02 Ladbroke Grove, P03 Bayswater
Blocked on purpose (policy `intentional_blocks`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu: no rows in `listings.csv` for 5 Dec. Our price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge, 5 Dec 07:08:10Z; not retried or bypassed). This covers Booking.com comps, our Booking.com prices (including the computed ~£692 Standard on P20 26 Dec), P20's Booking.com capacity, and the twins on Booking.com.
2. **Which threshold turned on 3064856's -6% booking-recency factor and its -25% occupancy step overnight is NOT CHECKED.** The factors themselves are verified (reason=true, 13 and 20 Dec). Per-twin booking-made dates are not in `reservations.csv` (`pricelabs_id` blank), and the recency settings ("custom") were not re-read today.
3. 3090701 20 Dec, P20 20-25 / 27-31 Dec and the 4 Jan +18-23% jumps: causes are inferred from the band pattern (no breakdown pulled). For P20 26 Dec, which factor moved by 5% is NOT CHECKED (yesterday's breakdown was not pulled).
4. **P13 7-8 Dec block on both twins (day 4):** the cause is NOT CHECKED. There is no reservation and no log entry. Together with the min 2 override, it keeps 9 Dec unbookable.
5. **Thin like-for-like coverage:** P13 n=0-2 on 11-13 Dec, 9-10 Dec, 13-15, 13-16, 13-22, 14-19 and 18-22 Dec (only 1014671215040555613 is returned on 18-22 Dec). P20 n=0-2 on 11-13 Dec, 17-19 Dec and **26 Dec (n=0)**. Only unsold comps can be priced, which biases peak medians. The P13 15-18, 17-20 and 18-20 Dec medians are skewed by the 2 lift/skyline comps.
6. Airbnb factors (0.765-0.766 / 0.810 / 0.900-0.901) and strikethroughs are inferred from prices; the rule behind them is NOT CHECKED. The base-250 January figures and the 9 Dec figures are estimates using these factors.
7. P20 Airbnb capacity is 6 vs policy 4 (17th day). Who changed it is NOT CHECKED.
8. 3090701 Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
9. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
