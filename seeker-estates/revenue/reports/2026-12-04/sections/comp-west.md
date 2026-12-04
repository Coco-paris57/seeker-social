# Competitor positioning: WEST + HERTS (D = 2026-12-04)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only. PriceLabs: **5 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 2-4 Dec) for 3064856, 3090701 and 3547481: **26 entries, all Reyhan, all on 2 Dec (last one 20:43:14Z). Nothing new since then** (same 26 as yesterday). So every overnight price move on P13 and P20 came from the engine, not an edit.
2. `get_listing_date_overrides` 3064856 (4 Dec-28 Feb): **unchanged vs 3 Dec**. 4-6 Dec -3% (min 3); 7 Dec -5% (min 3); 8-9 Dec min 2 (no price); 10-12 Dec +4% (min 3); 13-18 Dec +3% (min 2); 19-21 Dec +5% (min 2); 22-26 Dec -2%; 27 Dec-1 Jan -3% (min 7/5/4); 2-31 Jan -2% (min 3); Feb -2%.
3. `get_neighbourhood_data` (detail) 3547481: 2 BR median **254** (n=148; 3 Dec 253).
4. `get_neighbourhood_data` (detail) 3064856: 2 BR median **214** (n=113; unchanged). Market P50 on 5 Dec-19 Jan moved only +0 to +5 (for example 18 Dec 240 -> 244), so **the market did not fall on 18-19 Dec**.
5. `get_customizations` 3547481 and 3064856 (last-minute, occupancy-based, booking factor, demand factor): both use the **"Aggressive" occupancy profile**. In the 0-15-day band it is -5% at 70-80% occupancy and down to -20% at 30-40%. In the 16-30-day band it is 0% at 50-70% and +5% at 80%. Last-minute is "No Discount (Gradual)" (dfd 15 / 14). Booking-recency factor is on (default: -5% after 15 days with no booking, up to -15% after 45 days).

**OTAs:**
- **Airbnb:** I fetched 26 listing pages at **2026-12-04 07:21:46-07:22:35Z** (all HTTP 200). The page markup changed, so I added a fallback parser for the "Rated x out of 5 from n reviews" text. Every value matches 3 Dec. Searches ran **07:23:07-07:30:53Z** with plain `curl`, using the same scripts, search boxes, comp ids and 4-adult search parameter as 18 Nov-3 Dec. Default stays today: **11-13 Dec** (next Fri-Sun; today is Friday), **8-10 Dec** (Tue-Thu) and **3-5 Jan** (30 days out). I also kept yesterday's stays for the trend (minus 4-6 Dec and 2-4 Jan) and added **P13 18-20 Dec** (the 18-19 Dec drop).
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 15-18 Dec) at 07:32:57Z returned the AWS WAF challenge (HTTP 202, `awsWafCookieDomainList`). I did not retry or bypass it.

**Method** (unchanged): price = Airbnb all-in total / nights, after any offer shown. It **includes the £150 cleaning** plus any Airbnb guest fee; taxes are not shown separately. Line = comp median x (1 + `quality_premium`). For the twins, `quality_premium(4.36, 4.78)` and `quality_premium(4.31, 4.78)` both give **-0.15** (the cap). For P20 the tool gives +0.08 (5.0 vs 4.80), but I keep a judgement line of x0.85 because 3 reviews prove nothing. `recommend` inputs: P13 occupancy 67% vs market 49%; P20 80% vs 41% (kpi_pack `pricelabs_occ_next_30_incl_blocks` / `market_occ_30`, unchanged). Airbnb factor = (Airbnb total - £150) / sum of **today's** PriceLabs `price`: **0.765-0.767** at 28 days or less, **0.810-0.811** on 5-night stays, **0.900-0.902** beyond 28 days. These match the last 16 days. Airbnb **already shows today's PriceLabs `price`**: P13 13-16 Dec is £626 = (212+208+202) x 0.765 + 150, not yesterday's 657. It does not follow `user_price`, which differs on 19 Dec (3064856 `price` 239 vs `user_price` 299; 3090701 242 vs 313). With `user_price` the factor drops to 0.66-0.71 on any stay that includes 19 Dec.

**Comp sets: same ids as 18 Nov-3 Dec. None replaced; all 23 are active.** Every comp was returned on at least one priced stay today. P13 1761224847419174970 again appears only on 14-17 Dec (£226.67, unchanged).

**Ratings and reviews** (listing pages, 4 Dec 07:21-07:22Z): **no change on any of the 26 pages**. Ours: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3). Comp medians: P13 **4.78** / **14** reviews; P20 **4.80** / **18**. Review gap vs comp median: 3090701 **-3**, 3064856 **-1**, P20 **-15**.

**P20 Airbnb capacity: still 6 (16th day).** Our page shows `personCapacity` 6 (4 Dec 07:22Z), while policy `listing_facts.P20.max_guests` says 4. It stays **confirm or revert** for Corentin; I propose nothing. Searches use the 4-adult parameter and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 3 Dec (Airbnb):**
- **P13:** 63 pairs, all within **±11.8%**. The largest moves are 1016465248942791796 on 8-10 Dec (£250.50 -> £221.00) and 1599999559812004118 on 16-19 Dec (-8.8%). 1014671215040555613 fell 5-6% on 16-21 Dec and rose 6.9% on 8-10 Dec. **Ours fell on every December stay: -1.2% to -4.7% on 13-18 Dec and -2.9% to -12.9% on stays that include 18-19 Dec.** 20-22 Dec was flat to +5.9%. In January we moved -1.8% to +4.6% (3-6 Jan +4.4% / +4.6%, see 3 Jan below). No presence changes.
- **P20:** 114 pairs, all within **±5.7%**. Ours moved -2.8% to +3.7% in December, +1.1% on 26 Dec, and **+9.0% on 3-6 Jan**. Presence change: **1316210326145130709 (lift, 2 bath, 4.84 from 58) is back on all 14-19 Dec stays** at £358-£390. It is the main reason the 14-18 Dec median rose from £287.12 to £295.25. On yesterday's 8 comps the median is unchanged at **£287.12**.

**Rows written:** **1,825 rows** appended to `data/snapshots/2026-12-04/comps.csv` under `flock` on `.comps.csv.lock`. The file had already been copied forward from 3 Dec (52,775 lines) with no 4 Dec rows; it now has 54,600 lines. Breakdown: kept comps P13 231 (11 x 21 stays) and P20 204 (12 x 17); ours `P13:ours` 42 and `P20:ours` 17; wider 2-bed sample `P13:wide` 668 and `P20:wide` 663. A blank price with "NOT RETURNED" in `source` means the comp was not returned for that stay. I also appended **47 rows** (our Airbnb displayed prices) to `channel_checks.csv` under `.channel_checks.csv.lock`; the file already existed for 4 Dec. To find these rows, filter `source` on "comp-west", "checked 2026-12-04" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-12-04')` + `positioning.comp_summary`, filtered by stay, gives the same numbers as the tables:
- P13 13-16 Dec: n=2, median 214.50, P50, -1.8%.
- P13 16-19 Dec: n=5, median 205.00, P60, +5.2%.
- P13 18-21 Dec: n=1, median 217.00, P100, +13.2%.
- P13 3-6 Jan: n=7, median 208.67, P71, +10.7%.
- P13 14-17 Jan: n=8, median 217.00, P50, -0.6%.
- P20 14-18 Dec: n=9, median 295.25, P33, -11.4%.
- P20 26 Dec: n=1, median 411.00, P100, +54.5%.
- P20 10-13 Jan: n=12, median 269.34, P33, -12.9%.
- P20 14-17 Jan: n=11, median 281.00, P18, -15.1%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-04 07:23-07:31Z)
- A blank cell means the comp was not returned for that stay (booked or min stay). "Not returned" for us means booked or blocked, or the min stay was not met.
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED. Cleaning is INCLUDED in every cell. Platform: Airbnb; check date: 2026-12-04. P13 search box centre 51.50882, -0.23425; P20 51.49601, -0.01586 (P13 searches ran 07:23:07-07:30:53Z, P20 07:23:07-07:29:39Z; exact per-stay times are in `source`).

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 3 Jan-5 Jan | 9 Dec-10 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 13 Dec-15 Dec | 13 Dec-22 Dec | 14 Dec-19 Dec | 18 Dec-20 Dec | 3 Jan-6 Jan | 3 Jan-8 Jan | 5 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 6 | 4.86 (14) | Garden view/balcony; Guest favourite; free cancellation |  |  |  |  |  | 226.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.85 (13) | Paid parking; Guest favourite; free cancellation |  |  | 244 |  | 198.67 | 198.67 | 198.67 | 205 |  |  |  |  |  | 207 |  | 195.6 |  | 235.67 | 229 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  | 216 | 216 |  |  |  |  | 203.67 |  |  |  |  |  |  |  |  |  | 198.67 | 184.8 | 198.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 239 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 214 | 194 | 214 | 225.33 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  | 219 |  | 270 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 178.2 | 193.67 | 201.67 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  | 146.5 |  |  | 151.67 |  |  |  |  |  |  |  |  |  |  |  | 135.67 | 127 | 135.67 | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.78 (18) | none listed |  | 216 | 233.5 |  |  |  | 177 | 184.67 | 206 | 217 | 250.5 | 226 | 244 |  |  |  | 245.5 | 208.67 | 188.4 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | Lift; skyline view |  |  |  |  |  |  | 444.67 | 450.67 | 456.67 |  |  |  |  |  |  |  | 477 | 419.33 | 408 | 419.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 221 |  |  | 230.33 | 246 | 254 |  |  |  |  |  |  | 234.5 |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  | 308.5 |  |  |  |  | 363.67 | 363.67 | 363.67 |  |  |  |  |  |  |  | 378.5 |  |  |  | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.71 (14) | Paid parking; garden |  |  | 152.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 133 | 141.67 | 161.67 |
| **Comp median (n)** | | | 4.78 (14) | | - (0) | **219.00** (5) | **224.75** (6) | **270.00** (1) | **214.50** (2) | **212.67** (4) | **254.00** (5) | **205.00** (5) | **363.67** (3) | **217.00** (1) | **250.50** (1) | **226.00** (1) | **244.00** (1) | **220.75** (2) | - (0) | **195.60** (1) | **378.50** (3) | **208.67** (7) | **186.60** (8) | **203.67** (8) | **217.00** (8) |
| Wider 2-bed sample median (n) | | | | | 295.25 (16) | 248.50 (48) | 238.50 (47) | 311.00 (19) | 233.17 (42) | 219.50 (46) | 229.67 (45) | 240.17 (42) | 250.00 (33) | 260.67 (30) | 285.00 (15) | 264.33 (29) | 282.75 (22) | 254.75 (36) | 245.89 (31) | 232.50 (42) | 294.00 (20) | 220.17 (44) | 214.80 (43) | 219.83 (46) | 222.00 (53) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | not returned | not returned | not returned | **210.67** | **209.00** (strike £711 -> £627) | **210.00** (strike £715 -> £630) | **215.67** | **224.33** (strike £765 -> £673) | **245.67** (strike £841 -> £737) | **282.00** | **264.33** | **304.00** (strike £689 -> £608) | **238.00** (strike £533 -> £476) | **196.89** (strike £2,058 -> £1,772) | **202.40** (strike £1,108 -> £1,012) | **254.50** (strike £573 -> £509) | **231.00** | **187.40** (strike £1,024 -> £937) | **216.33** | **215.67** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | not returned | not returned | not returned | **208.67** (strike £710 -> £626) | **207.00** (strike £704 -> £621) | **208.00** | **213.67** | **222.33** (strike £758 -> £667) | **241.33** (strike £825 -> £724) | **276.50** | **258.00** (strike £884 -> £774) | **295.50** | **236.00** | **193.33** (strike £2,021 -> £1,740) | **200.40** (strike £1,096 -> £1,002) | **252.50** | **229.33** | **187.00** (strike £1,022 -> £935) | **218.00** | **216.67** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 3 Jan-5 Jan | 14 Dec-17 Dec | 14 Dec-19 Dec | 16 Dec-19 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 15 Dec-19 Dec | 17 Dec-19 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 3 Jan-6 Jan | 5 Jan-8 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.91 (54) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 281 | 277.8 | 281 | 279 | 281 | 279 |  |  | 285 | 281 | 281 | 281 | 281 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation | 345.5 | 302.5 | 288.5 |  |  |  |  |  |  |  |  | 323 | 257.67 | 257.67 | 257.67 | 257.67 | 258.33 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  | 403.5 |  |  |  |  |  |  |  |  |  | 393.33 | 393.33 | 393.33 | 393.33 | 393.33 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.84 (58) | Lift; 2 bath |  |  |  | 358.67 | 360.8 | 389.67 | 358 | 369.67 | 370.25 |  |  | 418.75 | 298.67 | 290 | 283.33 | 287.67 | 289 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 382.67 | 378.6 | 382.67 | 380.25 | 382.67 | 380.25 |  |  | 380.25 | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  |  | 212 | 295.33 | 299.2 | 302 | 295.25 | 295.33 | 300.25 | 305.5 | 411 |  | 212 | 212 | 232 | 239.67 | 232 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking | 226.5 | 244.5 |  | 206 |  |  | 196.25 | 206 |  |  |  |  |  | 227 | 227 |  | 227 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 333.33 | 327.8 | 333.33 | 329.75 | 333.33 | 329.75 |  |  | 329.75 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  | 233.67 | 242.6 | 252 | 235.75 | 236.33 | 244.5 |  |  |  |  | 215.67 | 201.33 | 217.33 | 205 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  | 192 | 188 | 202.67 |  |  |  |  |  |  |  |  | 176.33 | 173.33 | 171.33 | 172.33 | 173.33 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 227 | 264 | 194.33 |  |  | 187.5 | 194.33 |  |  |  |  | 250 | 250 | 250 | 250 | 250 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | Balcony; Superhost; Guest favourite | 310 | 290 | 322.5 | 306 | 291.8 | 309 | 296 | 306 | 298.25 | 330.5 |  | 360 | 298.33 | 290 | 298.33 | 306.67 | 290 |
| **Comp median (n)** | | | 4.80 (18.0) | | **310.00** (3) | **244.50** (5) | **276.25** (6) | **288.17** (10) | **299.20** (7) | **309.00** (7) | **295.25** (9) | **295.33** (9) | **300.25** (7) | **318.00** (2) | **411.00** (1) | **344.88** (6) | **289.67** (10) | **269.33** (12) | **269.33** (12) | **281.00** (11) | **269.67** (12) |
| Wider 2-bed sample median (n) | | | | | 425.50 (24) | 290.00 (39) | 261.25 (52) | 266.33 (47) | 291.80 (55) | 300.83 (54) | 261.50 (47) | 264.17 (52) | 285.25 (51) | 313.75 (38) | 405.50 (16) | 395.00 (39) | 236.00 (55) | 236.00 (44) | 230.00 (54) | 244.67 (56) | 231.00 (53) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (3)** | | 6 | | | not returned | not returned | not returned | **266.33** (strike £914 -> £799) | **260.60** (strike £1,506 -> £1,303) | **289.33** | **261.50** (strike £1,204 -> £1,046) | **276.33** (strike £949 -> £829) | **271.25** (strike £1,250 -> £1,085) | **327.00** | **635.00** | not returned | **269.33** | **239.00** (strike £834 -> £717) | **234.67** (strike £822 -> £704) | **238.67** (strike £844 -> £716) | **238.00** (strike £860 -> £714) |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight: the engine, not an edit
There were no log entries after 2 Dec 20:43Z, and the overrides are unchanged. PriceLabs `price`, 3 Dec -> 4 Dec (raw price files):

| Nights | 3064856 | 3090701 | Status |
|---|---|---|---|
| 5-8, 10-12 Dec | -2% to -5% (e.g. 5 Dec 237 -> 222) | -1% to -2% | booked or blocked: **no revenue effect** |
| **9 Dec** (orphan) | 170 -> **162** (-4.7%) | 166 -> **164** (-1.2%) | open, `unbookable` 1 |
| 13-17 Dec | 224/219/214/218/227 -> **212/208/202/205/212** (-5.0% to -6.6%) | 219/214/209/213/222 -> **215/210/205/208/214** (-1.8% to -3.6%) | open, min 2 |
| **18-19 Dec** | 281/297 -> **224/239 (-20.3% / -19.5%)** | 272/287 -> **227/242 (-16.5% / -15.7%)** | open, min 2 |
| 20-21 Dec | 286/288 -> 287/289 (flat) | 276/278 -> **298/300 (+8%)** | open, min 2 |
| **3 Jan** | 188 -> **221 (+17.6%)** | 190 -> **230 (+21.1%)** | open, min 3 |
| 4-31 Jan | average 0.0% | average -2.0% | open, min 3 |

- **The "~5% down on 5-13 Dec" is mostly on booked or blocked nights.** The only open night in that range is 9 Dec, which can't be booked. The move that matters is 13-17 Dec (-2% to -7%), plus **18-19 Dec at -16% to -20%**.
- **Cause: NOT CHECKED** (I did not call `reason=true`). Market P50 rose on 18-19 Dec (240 -> 244, 250 -> 252), so the market did not cause it. The likely trigger is 18-19 Dec entering the 0-15-day band of the "Aggressive" occupancy profile (16-30 days: 0%; 0-15 days: -5% to -20%), with the booking-recency factor on top (pickup_7d = 0). That is an inference. The 3 Jan jump fits the same mechanism at 30 days (the 31-60-day band at low occupancy is -10% to -15%) and the night after a booked or blocked run. Also an inference.
- **Twins:** 3090701 is now **above** 3064856 in December: on Airbnb +1.0% to +2.9% on 13-22 Dec (yesterday it was 1.7-2.7% under). In January the gap is -0.8% to +0.7%. Only one stay is identical to the pound (3-8 Jan £187.40 vs £187.00, a 0.2% gap). The twin rule is met, so there is no twin action.
- **7-8 Dec is still Blocked on both twins (day 3).** There is no reservation and no log entry; the cause is NOT CHECKED.

### Default stays
| Default stay | Ours | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| 11-13 Dec (Fri-Sun) | booked (3090701) / blocked twin | none returned (0) | (16, 295.25) |
| 8-10 Dec (Tue-Thu) | 8 Dec blocked + 9 Dec unbookable | 219.00 (5) | (48, 248.50) |
| 3-5 Jan (30 days out) | not returned: min 3 (PriceLabs 221/188, 230/187) | 224.75 (6) | (47, 238.50) |

### 9 Dec orphan: hold (0%). Price is fine; the blocker is min 2 + the 7-8 Dec block
- PriceLabs **162 / 164**, `unbookable` 1. The min 2 on 8-9 Dec (Reyhan, 29 Nov) means the night can't sell between the 7-8 Dec block and the 10-12 Dec booking.
- **Comps, 9-10 Dec (1 night):** like-for-like n=1, 1411449348357673454 (Superhost, 2 bath) at **£270** (3 Dec £265). Wider 1-night 2-bed sample: **n=19, median £311** (range £222-£432).
- **Estimate** (factor 0.766 + £150 cleaning) if 9 Dec were sellable for 1 night: **£274 (3064856) / £276 (3090701)**. That is +1.5% / +2.1% vs the one comp and **P21 of the wider sample (-12% vs its median)**. Market P50 is 215 (34% market occupancy).
- **Supported: hold (0%).** One-line reason: a 1-night price at P21 of the wider set and level with the only like-for-like comp is right for a 4.3-star flat; the night only sells if the min 2 drops to 1 or 8 Dec reopens. The min 2 is Reyhan's 29 Nov edit (**confirm or revert**); the block cause is NOT CHECKED.

### 13-21 Dec
| Stay | Ours 3090701 / 3064856 (3 Dec) | Comp median (n) | Pctl / vs median (3090701; 3064856) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d 67% vs 49%) |
|---|---|---|---|---|---|---|---|---|
| 13-15 Dec (min 2) | 238.00 / 236.00 (241.00 / 244.50) | 220.75 (2) | P100 +7.8%; P100 +6.9% | +26.8%; +25.8% | P33 / P28 (36, 254.75) | 212.5 / 210.0 vs 214.0 (39%) | 0.767 | raise +5% |
| **13-16 Dec** | **210.67 / 208.67** (214.00 / 217.67) | 214.50 (2) | P50 -1.8%; P50 -2.7% | +15.5%; +14.4% | P21 / P14 (42, 233.17) | 210.0 / 207.3 vs 215.0 (36%) | 0.765 | raise +10% |
| **14-17 Dec** | **209.00 / 207.00** (212.33 / 216.33) | 212.67 (4) | P50 -1.7%; P50 -2.7% | +15.6%; +14.5% | P28 / P26 (46, 219.50) | 207.7 / 205.0 vs 217.7 (32%) | 0.766 | raise +10% |
| **15-18 Dec** | **210.00 / 208.00** (214.33 / 218.33) | 254.00 (5; 2 lift/skyline comps at £364/£445) | P40 -17.3%; P40 -18.1% | -2.7%; -3.7% | P20 / P20 (45, 229.67) | 209.0 / 206.3 vs 223.3 (34%) | 0.766 | raise +10% |
| **16-19 Dec** | **215.67 / 213.67** (230.33 / 235.33) | 205.00 (5) | P60 +5.2%; P60 +4.2% | +23.8%; +22.6% | P19 / P17 (42, 240.17) | 216.3 / 213.7 vs 232.3 (39%) | 0.766 | raise +10% |
| 14-19 Dec (5 n) | 202.40 / 200.40 (213.20 / 217.80) | 195.60 (1) | P100 +3.5%; +2.5% | | P17 / P12 (42, 232.50) | 212.8 / 210.2 vs 225.6 (36%) | 0.810 / 0.811 | |
| 17-20 Dec | 224.33 / 222.33 (249.33 / 255.33) | 363.67 (3; skewed by the 2 lift/skyline comps) | P33; P33 | skewed | P12 / P9 (33, 250.00) | 227.7 / 225.0 vs 242.3 (47%) | 0.766 | raise +10% |
| **18-20 Dec** (new) | **254.50 / 252.50** | 378.50 (3; 2 lift/skyline comps at £379/£477; plain comp 1014671215040555613 £245.50) | P33; P33 (+3.7% / +2.9% vs the plain comp) | skewed | **P15 / P10** (20, 294.00) | 234.5 / 231.5 vs 248.0 (52%) | 0.765 / 0.767 | raise +10% |
| **18-21 Dec** | **245.67 / 241.33** (263.00 / 270.33) | 217.00 (1) | P100 +13.2%; P100 +11.2% | +33.2%; +30.8% | P37 / P30 (30, 260.67) | 255.7 / 250.0 vs 247.7 (53%) | 0.765 | raise +5% |
| 19-21 Dec (min 2) | 282.00 / 276.50 (290.50 / 298.00) | 250.50 (1) | P100 +12.6%; +10.4% | | P40 / P13 (15, 285.00) | 270.0 / 263.0 vs 249.5 (55%) | 0.767 / 0.766 | raise +5% |
| 19-22 Dec | 264.33 / 258.00 (264.67 / 272.33) | 226.00 (1) | P100 +17.0%; +14.2% | | P48 / P38 (29, 264.33) | 280.0 / 271.7 vs 250.7 (55%) | 0.765 / 0.766 | raise +5% |
| 20-22 Dec | 304.00 / 295.50 (287.00 / 295.00) | 244.00 (1) | P100 +24.6%; +21.1% | | P68 / P59 (22, 282.75) | 299.0 / 288.0 vs 250.0 (55%) | 0.766 | raise +5% |
| 13-22 Dec (9 n, weekly -15%) | 196.89 / 193.33 (202.89 / 208.33) | none (0) | n=0 | | P19 / P10 (31, 245.89) | 235.4 / 230.9 vs 232.7 (44%) | 0.765 | numbers only |

**What the evidence supports:**
- **13-17 Dec: hold (0%), range -5% to 0%. About -2% vs comp median.** Both twins are **at the median** (P50, -1.7% to -2.7%, n=2-4) and 14-16% over the rating line. They are P14-P28 of the wider set and 2-6% under market P50 at 32-39% market occupancy. The engine's -2% to -7% overnight took us from just above the median to just under it. That is where a 0.4-0.5-star gap belongs, with the occupancy lead keeping us above the line. 15-18 Dec looks like -17%, but that median depends on the 2 lift/skyline comps.
- **18-21 Dec: hold today's engine level (0%), range 0% to +5% on 18-19 Dec only. Do not add the 18-19 Dec cut back with an override.** Yesterday I said the +5% on 19-21 Dec was not supported (P100, +15-21% vs n=1). The engine has now cut 18-19 Dec 16-20%. On the new 18-20 Dec stay we are **+3% vs the only plain comp (£245.50)** and **P10-P15 of the wider set (n=20)**. 18-21 Dec is +11-13% vs n=1 but P30-P37 wider, and PriceLabs is +1-3% vs market P50 at 53% market occupancy. 20-22 Dec (not touched by the drop) is still P100 vs n=1, +21-25%, P59-P68 wider: **the +5% on 20-21 Dec stays not supported**. Reyhan's +5% on 19-21 Dec stays **confirm or revert**.
- **Position: about -2% vs comp median on 13-17 Dec; on 18-20 Dec about level with the plain like-for-like comp and below the wider median.** That is against a rating line of -15% (the cap).
- **One-line reason:** comps were flat (±12%, mostly ±6%), the engine cut us 2-20%, and we now sit on the like-for-like median on 13-17 Dec and at the plain comp on 18-20 Dec. That uses the occupancy lead without pricing a 4.3-star flat above 4.8-star comps.
- `recommend` says +5% to +10% (lead +18 pts). It ignores the rating cap, and part of the lead is the unexplained 7-8 Dec block counted as occupied. I do not follow it.

### January twins (base 270 under review, a-p13-base-0312): supported **about -5% vs median (range -10% to 0%)**, i.e. **reverting the base to about 250 (estimate)**
| Stay | Ours 3090701 / 3064856 (3 Dec) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` |
|---|---|---|---|---|---|---|---|---|
| 3-5 Jan (default) | not returned (min 3) | 224.75 (6) | | | (47, 238.50) | 230/187 ; 221/188 vs 199.5 (24%) | | |
| **3-6 Jan** | **231.00 / 229.33** (221.33 / 219.33) | 208.67 (7) | **P71 +10.7%; P71 +9.9%** | +30.2%; +29.3% | P55 / P55 (44, 220.17) | 201.0 / 199.0 vs 199.3 (22%) | 0.900 / 0.901 | raise +10% |
| 3-8 Jan (5 n) | 187.40 / 187.00 (183.60 / 181.80) | 186.60 (8) | P50 +0.4%; P50 +0.2% | +18.2%; +17.9% | P33 / P33 (43, 214.80) | 194.2 / 193.6 vs 199.6 (22%) | 0.811 | raise +10% |
| **5-8 Jan** | **216.33 / 218.00** (220.33 / 218.00) | 203.67 (8) | **P75 +6.2%; P75 +7.0%** | +25.0%; +25.9% | P46 / P46 (46, 219.83) | 184.7 / 186.3 vs 199.7 (20%) | 0.901 / 0.902 | raise +5% |
| **14-17 Jan** | **215.67 / 216.67** (218.33 / 216.67) | 217.00 (8) | P50 -0.6%; P50 -0.2% | +16.9%; +17.5% | P43 / P49 (53, 222.00) | 184.0 / 185.0 vs 199.7 (14%) | 0.900 / 0.901 | raise +10% |

- **Today:** P50-P75, **-0.6% to +10.7% vs median** (n=7-8, comps rated 4.27-5.0, median 4.78), **17-30% over the rating line**, P33-P55 of the wider set. Market occupancy is 14-24%, our forward 60 days are 28.8% vs market 32% (no lead). The comps did not move (all January pairs within ±2%). Our 3-6 Jan rose because 3 Jan jumped +18-21% (engine; see above).
- **Base 270 vs evidence:** PriceLabs' own `recommended_base` is still **245 / 242** (listings.csv 4 Dec), 10-12% under 270. **Estimate:** a -5% vs median target means about £198-206 Airbnb per night. At factor 0.900 + £150, that is about **-6% on 14-17 Jan, -14% on 5-8 Jan and -18% on 3-6 Jan** PriceLabs prices. 3-6 Jan is inflated by the 3 Jan jump. Excluding 3 Jan, the typical January cut is **-6% to -8%, about the same as base 270 -> 250**.
- **One-line reason:** the base rise took the twins from under the median to on or above it in a 14-24%-occupancy month with no forward lead and a 0.4-0.5-star rating gap. The evidence supports sitting about 5% under the median, which roughly means undoing the 250 -> 270 rise (not adding a discount, per Corentin's "cut PriceLabs discounts"). Base 270 is Reyhan's 2 Dec edit, so it goes to Corentin as **confirm or revert** (a-p13-base-0312).

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb capacity 6)

**No edits since 2 Dec 19:08Z** (`get_user_logs`). Base 330, min 180 and max 1800 are unchanged (listings.csv). PriceLabs `price`, 3 Dec -> 4 Dec, open nights:
- **14-16 Dec: 270/276/268 -> 284/284/280 (+5.2% / +2.9% / +4.5%).** That is the engine. It now delivers yesterday's supported "+3% on 14-16 Dec" without any edit.
- 17 Dec: 308 -> 323 (+4.9%).
- **18 Dec: 375 -> 335 (-10.7%).** 19 Dec was already booked (check-in) on 3 Dec, so 18 Dec is now a 1-night gap after 17 Dec. Market P50 for 18 Dec is 227 -> 228 and P90 is 377, so the market did not fall. **Cause: NOT CHECKED.** The likely trigger is 18 Dec moving from the 16-30-day band (+5% at 80% occupancy) into the 0-15-day band (-5% at 70-80%) of the "Aggressive" profile. 0.95 / 1.05 = -9.5%, close to the -10.7% seen. That is an inference; I did not call `reason=true`. The same pattern hit P04/P05/P06/P03 on 18-19 Dec (Dispatcher pull notes).
- 26 Dec: 624 -> **633** (+1.4%).
- **3 Jan: 218 -> 287 (+31.7%).** 4-31 Jan averages -0.3%; the lowest January night is 193 (10 Jan), so **min 180 is not binding**.

| Stay | Ours 4 Dec (3 Dec) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d 80% vs 41%) |
|---|---|---|---|---|---|---|---|---|
| 11-13 Dec (Fri-Sun default) | booked | 310.00 (3) | comps only | | (24, 425.50) | | | |
| 8-10 Dec (Tue-Thu default) | booked | 244.50 (5) | comps only | | (39, 290.00) | | | |
| 3-5 Jan (30-day default) | not returned (min 3; PriceLabs 287/226) | 276.25 (6) | comps only | | (52, 261.25) | 256.5 vs 198.0 (26%) | | |
| 14-17 Dec | 266.33 (strike £914 -> £799; 257.67) | 288.17 (10) | P40 / -7.6% | +8.7% | P49 (47, 266.33) | 282.7 vs 214.7 (36%) | 0.765 | raise +10% |
| **14-18 Dec (4 n)** | **261.50** (strike £1,204 -> £1,046; 252.25) | 295.25 (9) [same 8 as 3 Dec: 287.12] | **P33 / -11.4%** [-8.9%] | **+4.2%** | P49 (47, 261.50) | 292.8 vs 216.8 (37%) | 0.765 | raise +10% |
| **14-19 Dec (5 open nights)** | **260.60** (strike £1,506 -> £1,303; 259.20) | 299.20 (7) | **P14 / -12.9%** | **+2.5%** | P38 (55, 291.80) | 301.2 vs 219.0 (37%) | 0.766 | raise +10% |
| 15-18 Dec | 276.33 (strike £949 -> £829; 267.33) | 295.33 (9) | P33 / -6.4% | +10.1% | P54 (52, 264.17) | 295.7 vs 217.7 (36%) | 0.766 | raise +10% |
| 15-19 Dec | 271.25 (strike £1,250 -> £1,085; 272.25) | 300.25 (7) | P14 / -9.7% | +6.3% | P43 (51, 285.25) | 305.5 vs 220.2 (37%) | 0.765 | raise +10% |
| 16-19 Dec | 289.33 (292.67) | 309.00 (7) | P29 / -6.4% | +10.2% | P43 (54, 300.83) | 312.7 vs 222.3 (38%) | 0.765 | raise +10% |
| **17-19 Dec (min 2; includes 18 Dec)** | **327.00** (336.50) | 318.00 (2) | P50 / +2.8% | +21.0% | P55 (38, 313.75) | 329.0 vs 225.5 (39%) | 0.766 | raise +10% |
| **26 Dec (1 n)** | **635.00** (628.00) | **411.00 (1)** | **P100 / +54.5%** | +81.8% | **P75** (16, 405.50) | **633** vs P50 252, P75 319, **P90 424** (41%) | 0.766 | raise +5% |
| 26-30 Dec (context) | 27 Dec booked | 344.88 (6) | comps only | | (39, 395.00) | | | |
| **3-6 Jan** | **269.33** (247.00) | 289.67 (10) | **P40 / -7.0%** | +9.4% | P71 (55, 236.00) | 243.7 vs 196.7 (24%) | 0.900 | raise +10% |
| 5-8 Jan | 239.00 (strike £834 -> £717; 238.33) | 269.33 (12) | P33 / -11.3% | +4.4% | P50 (44, 236.00) | 210.0 vs 193.0 (18%) | 0.900 | raise +10% |
| **10-13 Jan** | **234.67** (strike £822 -> £704; 229.00) | 269.33 (12) | **P33 / -12.9%** | +2.5% | P57 (54, 230.00) | 205.0 vs 190.7 (15%) | 0.901 | raise +10% |
| **14-17 Jan** | **238.67** (strike £844 -> £716; 239.00) | 281.00 (11) | **P18 / -15.1%** | **-0.1%** | P41 (56, 244.67) | 209.3 vs 196.0 (17%) | 0.901 | raise +10% |
| 18-21 Jan | 238.00 (strike £860 -> £714; 241.33) | 269.67 (12) | P33 / -11.7% | +3.8% | P57 (53, 231.00) | 208.7 vs 193.0 (16%) | 0.901 | raise +10% |

Line = comp median x 0.85 (judgement; the tool gives x1.08). Market percentiles come from the Nearby Listings 1-3 BR compset (2 BR median 254, n=148).

### 14-18 Dec: hold (0%), range 0% to +3%. Target about -10% vs comp median, now reached on the like-for-like set
- **Today:** Airbnb 14-18 Dec **£1,046 (£261.50/n), P33, -11.4%** (n=9). On yesterday's 8 comps it is **-8.9%**; the median only rose because 1316210326145130709 (lift, 2 bath) came back at £358. 14-17 Dec is P40, -7.6%. The line is +4.2% / +8.7% over x0.85. The comps moved within ±5.7%.
- **One-line reason:** the engine's +3-5% on 14-16 Dec hit yesterday's target (-10% vs median, about £257/n) without an edit. With 3 reviews against 4.8 / 18 we should not price above that. So Reyhan's +2% on 14-16 Dec can stay as it is; there is nothing to raise.

### 18 Dec drop (-10.7%): hold (0%). The drop is consistent with the comps
- 18 Dec now only sells with 17 Dec (min 2; 19 Dec booked). **17-19 Dec: £327, P50, +2.8% vs median (n=2)**, P55 of the wider set (n=38, median £313.75). PriceLabs 335 is +47% over market P50 228 and just under P90 377.
- **One-line reason:** even after the cut, the only stay that uses 18 Dec is at the like-for-like median and above the wider median for a 3-review listing, so the evidence does not support reversing the drop. It does not support cutting further either.

### 26 Dec (Reyhan +100%, min 1; now £633): hold, range -10% to 0%. No rise. The +100% stays confirm or revert
- Airbnb **£635**, +1.1% overnight. Room equivalent is about **£485** (633 x 0.766), above market **P90 424**. PriceLabs 633 is +49% over P90.
- **Like-for-like:** only 1684834789445533643 (lift/balcony, 12th-floor skyline, 4.45 from 20) was returned, at **£411** (unchanged 3 days running). We are **+54.5%** (P100, n=1). Wider set: **P75** of 16 one-night 2-beds (median £405.50).
- **Booking.com:** about 633 x 1.15 = **£728** room at the +15% markup. This is computed from policy and **NOT CHECKED** live (WAF).
- **One-line reason:** one night, n=1 like-for-like (flat), already about 14% above market P90 on a room basis, and the engine keeps drifting it up (+1-4% a day).

### January: hold (0%), range 0% to +3%
- **Today:** P18-P40 (n=10-12), **-7.0% to -15.1%** vs median, on or just over the x0.85 line (-0.1% to +9.4%). Wider set **P41-P71**. PriceLabs is 7-24% over market P50 at 15-24% market occupancy.
- 3-6 Jan rose +9.0% because 3 Jan jumped 218 -> 287 (engine). It is still P40 / -7.0%, so there is no case to undo it on comps alone. But 3 Jan at 287 is +42% over market P50 202 (P75 261, P90 339) at 27% market occupancy. Watch it. Not a proposal.
- **One-line reason:** the comps held (±4%), we sit on the 3-review floor, and with market occupancy at 15-18% there is no case for more this week. The remaining 2-5 pts to -10% vs median can wait for January pickup.
- Min 180 (Reyhan, 30 Nov) stays **confirm or revert**; it is not binding today.

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P02 Ladbroke Grove, P03 Bayswater
Blocked on purpose (policy `intentional_blocks`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu: no rows in `listings.csv` for 4 Dec. Our price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge, 4 Dec 07:32:57Z; not retried or bypassed). This covers Booking.com comps, our Booking.com prices (including the computed ~£728 Standard on P20 26 Dec), P20's Booking.com capacity, and the twins on Booking.com.
2. **What caused the overnight engine moves is NOT CHECKED** (P13 18-19 Dec -16% to -20%, P20 18 Dec -10.7%, 3 Jan +18-32% on both). The occupancy-band explanation is an inference from `get_customizations`; I did not call `reason=true`.
3. PriceLabs `user_price` differs from `price` on P13 19 Dec (299 vs 239; 313 vs 242). Airbnb follows `price`. What `user_price` represents there is NOT CHECKED.
4. **P13 7-8 Dec block on both twins (day 3):** the cause is NOT CHECKED. There is no reservation and no log entry. Together with the min 2 override, it keeps 9 Dec unbookable.
5. **Thin like-for-like coverage:** P13 n=0-2 on 11-13 Dec, 9-10 Dec, 13-15, 13-16, 13-22, 14-19 Dec and 18-22 Dec (only 1014671215040555613 is returned on 18-22 Dec). P20 n=1-3 on 11-13 Dec, 17-19 Dec and 26 Dec. Only unsold comps can be priced, which biases peak medians. The P13 15-18, 17-20 and 18-20 Dec medians are skewed by the 2 lift/skyline comps.
6. Airbnb factors (0.765-0.767 / 0.810-0.811 / 0.900-0.902) and strikethroughs are inferred from prices; the rule behind them is NOT CHECKED. Post-move prices above are estimates using these factors.
7. P20 Airbnb capacity is 6 vs policy 4 (16th day). Who changed it is NOT CHECKED.
8. 3090701 Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
9. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
10. The Airbnb listing-page markup changed today; ratings and reviews came from the fallback parser. All 26 match 3 Dec.
