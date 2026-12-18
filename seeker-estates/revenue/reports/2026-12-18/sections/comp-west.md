# Competitor positioning: WEST + HERTS (D = 2026-12-18)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything was read-only: no update, delete, accept, refresh or sync tool was called. PriceLabs: **7 read calls, one per message**, all HTTP 200:
1. `get_user_logs` (listing, 17-18 Dec) for 3547481, 3064856, 3090701 and 2999946: **2 entries, both Reyhan, both P20, 17 Dec, from two different IP addresses on one login**:
   - **16:37:40Z: P20 18 Dec: the +5% price override removed, min 2 kept.**
   - **16:38:02Z: P20 3-7 Jan: now -3%, min 2** (was -6% min 3 on 3-4 Jan and -5% min 2 on 5-7 Jan). This partly undoes the January cuts that yesterday's evidence did not support.
   - Nothing for P13 (either twin) or P02.
2. `get_listing_date_overrides` 3547481 (P20). 3. `get_listing_date_overrides` 3064856 (P13).
4-7. `get_neighbourhood_data` (detail): P20 (2 BR n=147, median 252), P13 (2 BR n=114, median 216), P02 (1 BR n=213, median 194), P03 Channex (3 BR n=28, P50 464; daily percentiles mix all bedroom counts).

**This run is on a new container.** Stored comp history before today (`data/snapshots/2026-12-17/comps.csv` and older) is **not available**. Day-over-day comparisons below use the prices in yesterday's committed section (`reports/2026-12-17/sections/comp-west.md`), not stored rows. `data/snapshots/2026-12-18/comps.csv` did not exist; I created it with the 11-column schema and wrote today's rows fresh.

**OTAs:**
- **Airbnb:** 27 listing pages (23 comps, our 3, retired 1684834789445533643) fetched **2026-12-18 06:58:26-06:58:47Z**, all HTTP 200. Map-box searches (same centres as before: P13 51.50882, -0.23425; P20 51.49601, -0.01586; about ±1 km) ran **06:58:19-06:58:45Z**: 26 searches (13 stays x 2 areas), all pages fetched, **0 failed requests**. The search scripts were rebuilt today (the old ones were on the previous container), with the same parameters: 4 adults (search parameter, not a guest count), entire home, 2+ bedrooms, GBP.
  - **0 results came back for other dates** today (yesterday 49 were dropped). The check reads Airbnb's per-result date override; a spot check of 15-17 Jan (the stay that had drops yesterday) also showed none.
  - Default stays (today is Friday): **18-20 Dec** (Fri-Sun, arriving today), **22-24 Dec** (Tue-Thu), **17-19 Jan** (30 days out). Also priced: 18-19 Dec, 26-27 Dec, 3-6, 5-7, 8-10, 10-13, 15-18, 16-19, 21-24 and 28-31 Jan.
- **Booking.com: NOT CHECKED** (behind a bot check since 10 Dec; not tried, not bypassed).

**Method** (same as before):
- Price = Airbnb displayed total divided by nights, after any offer shown. It **includes cleaning** and any Airbnb guest fee. Taxes are not shown separately.
- The quality line is comp median x (1 + `quality_premium`):
  - P13 3064856: 4.21 (14), q = **-0.15** (cap).
  - P13 3090701: 4.42 (12), q = **-0.14** against the median of the comps returned today (4.77). Against all 11 ids (page ratings, 4.75) it is -0.132.
  - P20: 5.0 from **5 reviews (was 4)**. The tool gives q = +0.078; I keep my own judgement line of x0.85, because 5 reviews prove little.
- `recommend` inputs (`kpi_pack` 18 Dec, `pricelabs_occ_next_30_incl_blocks` / `market_occ_30`): **P13 57% vs 35% (+22 pts)**, **P20 73% vs 32% (+41 pts)**.

**Comp sets: same ids as 17 Dec, none replaced.** P13 has 11 ids and P20 has 12.
- **P13 1016465248942791796 was not returned on any of 13 stays today, nor on any of 29 yesterday.** Its page is live: 4.61 (84). Whether it is still bookable is NOT CHECKED. It is a replacement candidate if it is still missing tomorrow. It adds no price to any median.
- 1684834789445533643 (retired from P20 on 11 Dec) is live at 4.48 (21); the replacement stays.

**Ratings** (listing pages 18 Dec): no comp rating or review count changed except **18518346: 129 -> 130 reviews** (4.64). **Ours: P20 now 5.0 (5), was 5.0 (4)**; P13 twins unchanged at 4.42 (12) and 4.21 (14). Comp medians:
- P13: **4.75 / 16** (11 ids).
- P20: **4.805 / 18.5**.
- Review gaps: 3090701 **-4**, 3064856 **-2**, P20 **-13.5**.

**P20 Airbnb capacity: still 6 (30th day)**: `personCapacity` is 6 on the page at 06:58:47Z, but policy `listing_facts.P20` says max guests stays 4. Confirm or revert, for Corentin. The numbers are not affected (4-adult searches; the comps sleep 4-5).

**Same comps vs 17 Dec (Airbnb, 105 id-stay pairs on the 10 overlapping stays):**
- **Max comp move 2.0%**: 1435433076956934058 (P13, lift/skyline view) went from 439.33 to 448.33 on 15-18 Jan.
- Every other comp moved by ±0.7% or less. **The comps held.**
- 1568189670839493789 is still on its 16 Dec January price (3-6 Jan £177.33, 10-13 Jan £174.33): third day.
- Comps not returned today that were priced yesterday (booked or min stay, inferred):
  - P13: 18518346 (15-18 and 28-31 Jan); 1599999559812004118 (5-7 and 28-31 Jan); 1014671215040555613 (21-24 Jan); 1205241472054931937 (28-31 Jan); both lift/view comps on 18-20 Dec.
  - P20: 757342335233586120 (3-6, 21-24 and 28-31 Jan); 1568001017881493647 and 813089760121939738 (28-31 Jan).
- **Ours:**
  - P20: 3-6 Jan **+1.9%** (228.67 -> 233.00), 5-7 Jan +0.8%, 16-19 Jan **+2.8%**, 26 Dec +2.9%; 21-24 and 28-31 Jan within ±0.6%.
  - P13: 3-6 Jan +0.4%, 10-13 Jan 0.0%, 21-24 Jan within +0.6%. **15-18 Jan: 3064856 -5.2% (206.33 -> 195.67) and 3090701 -3.5% (200.00 -> 193.00), with no logged edit**, so this is the engine (inferred; `reason` not pulled).

**Rows written:** **1,106 rows** appended to `data/snapshots/2026-12-18/comps.csv` under `flock` on `.comps.csv.lock` (file created by me with the header):
- kept comps: P13 58, P20 76;
- ours: `P13:ours` 13, `P20:ours` 6;
- wider 2-bed sample: `P13:wide` 424, `P20:wide` 529.

Each row's `date` is the check-in. `source` holds the stay (`ci..co`), the nights, the displayed total (with any strikethrough), "cleaning fee INCLUDED" and the check time. Filter `source` on "comp-west" and on the stay string.

**Recompute check:** `snapshot.load('2026-12-18')` + `positioning.comp_summary` (filtered to each stay) reproduces the tables. For example:
- P13 3-6 Jan: n 9, median 186.00, ours 176.67, P33, -5.0%.
- P20 3-6 Jan: n 10, median 287.67, ours 233.00, P20, -19.0%.
- P20 16-19 Jan: n 8, median 287.83, ours 244.67, P25, -15.0%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-18)
- **Platform:** Airbnb. **Check date:** 2026-12-18 (per-stay times are in the last row and in `source`). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the comp was not returned for that stay (booked, min stay, or not offered).
- For our listings, "P__, ±%" is our percentile and our gap vs the comp median. Strikethrough text is what Airbnb displayed.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 18 Dec-19 Dec | 18 Dec-20 Dec | 22 Dec-24 Dec | 26 Dec-27 Dec | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 17 Jan-19 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  | 347.67 |  |  | 347.67 |  | 347.67 |  | 347.67 |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  |  | 207.0 |  | 235.67 |  |  | 235.67 | 235.67 | 235.67 | 244.0 | 235.67 |  |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | no | Free parking; garden; free cancellation |  |  |  |  | 169.67 |  |  | 169.67 | 183.0 | 176.33 |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | no | Private back garden; Jan cut (16 Dec) still in place |  |  |  |  | 177.33 | 201.5 | 200.0 | 174.33 | 180.33 | 177.0 | 200.0 | 184.67 | 188.0 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (54) | yes | Superhost; 2 bath |  |  |  |  | 186.0 | 205.5 |  | 172.67 |  |  |  | 206.67 | 204.33 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  | 208.67 | 233.5 | 233.5 | 208.67 | 208.67 | 208.67 | 233.5 |  | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  | 444.67 | 459.0 | 477.0 | 444.67 | 448.33 | 434.0 | 433.5 | 430.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (84) | no | Paid parking; NOT RETURNED on any stay 17 or 18 Dec (replacement candidate) |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  | 269.0 | 254.33 |  |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | no | Paid parking; garden |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  | 161.67 |
| **Comp median (n)** | | | | | | - (0) | - (0) | **207.00** (1) | - (0) | **186.00** (9) | **203.50** (6) | **200.00** (5) | **174.33** (9) | **208.67** (5) | **222.17** (6) | **244.00** (5) | **245.00** (6) | **196.17** (6) |
| Wider 2-bed sample median (n) | | | | | | 402.50 (6) | 294.50 (9) | 225.00 (19) | 276.00 (1) | 234.67 (51) | 223.50 (43) | 240.00 (41) | 220.17 (60) | 224.50 (52) | 238.17 (50) | 233.50 (39) | 228.83 (56) | 225.00 (55) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.42 (12)** | | 6 | | no | | not returned | not returned | not returned | not returned | **176.67** P33, -5.0% | **200.50** P33, -1.5% | not returned | **171.33** P33, -1.7% [£514 total, originally £578] | **193.00** P40, -7.5% | **200.33** P33, -9.8% | not returned | **206.00** P17, -15.9% | **206.67** P67, +5.4% |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | **176.67** P33, -5.0% | **200.50** P33, -1.5% | not returned | **171.33** P33, -1.7% [£514 total, originally £578] | **195.67** P40, -6.2% | **206.00** P33, -7.3% | not returned | **215.00** P33, -12.2% | not returned |
| Check time (UTC, 18 Dec) | | | | | | 06:58:20Z-06:58:20Z | 06:58:20Z-06:58:20Z | 06:58:20Z-06:58:21Z | 06:58:19Z-06:58:19Z | 06:58:20Z-06:58:24Z | 06:58:21Z-06:58:23Z | 06:58:21Z-06:58:24Z | 06:58:22Z-06:58:26Z | 06:58:24Z-06:58:28Z | 06:58:25Z-06:58:29Z | 06:58:25Z-06:58:27Z | 06:58:27Z-06:58:31Z | 06:58:28Z-06:58:33Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 18 Dec-19 Dec | 18 Dec-20 Dec | 22 Dec-24 Dec | 26 Dec-27 Dec | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 17 Jan-19 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  | 281.0 |  |  | 281.0 | 281.0 | 281.0 |  | 281.0 | 281.0 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (25) | no | Terrace; free parking; free cancellation |  |  | 322.5 |  | 257.67 | 288.5 | 288.5 | 257.67 | 257.67 | 257.67 | 288.5 | 257.67 |  |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  |  | 294.67 | 304.5 | 304.5 | 294.67 | 294.67 | 294.67 | 304.5 | 294.67 | 294.67 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  |  | 289.67 |  |  | 267.33 |  |  |  |  |  |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  | 382.67 |  |  | 382.67 | 382.67 | 382.67 |  | 382.67 | 382.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  | 244.5 |  |  | 247.0 | 247.0 | 227.0 |  |  | 247.0 | 227.0 | 227.0 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  | 333.33 |  |  | 333.33 | 333.33 | 333.33 |  | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | no | Lift/paid parking/balcony |  |  |  |  | 285.67 |  |  | 200.33 |  |  |  | 211.33 |  |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | yes | Lift/Thames view; Superhost; free cancellation |  |  | 188.0 |  | 174.67 | 188.0 | 188.0 | 174.67 | 172.33 | 170.0 | 181.0 | 181.0 | 179.67 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | no | Paid parking; townhouse; not returned on most Jan stays (booked, inferred) |  |  |  |  |  | 264.0 | 264.0 |  |  |  |  |  |  |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 335.0 | 390.0 |  | 298.33 | 310.0 | 335.0 |  |  | 306.67 | 322.5 | 306.67 | 306.67 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking; since 11 Dec |  |  |  |  | 229.0 | 231.5 | 231.5 | 229.0 | 229.0 | 229.0 |  | 229.0 |  |
| **Comp median (n)** | | | | | | - (0) | **335.00** (1) | **283.50** (4) | - (0) | **287.67** (10) | **264.00** (7) | **264.00** (7) | **262.50** (10) | **281.00** (7) | **287.84** (8) | **288.50** (5) | **269.34** (10) | **294.67** (7) |
| Wider 2-bed sample median (n) | | | | | | 401.00 (15) | 395.00 (15) | 325.25 (32) | 412.00 (16) | 262.17 (62) | 262.75 (50) | 271.00 (44) | 237.00 (71) | 259.66 (70) | 275.00 (65) | 259.25 (42) | 272.34 (64) | 274.67 (59) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (5)** | | 6 | | no | | not returned | not returned | not returned | **563.00** [£563 total, originally £636] | **233.00** P20, -19.0% [£699 total, originally £796] | **256.00** P43, -3.0% [£512 total, originally £575] | not returned | not returned | not returned | **244.67** P25, -15.0% [£734 total, originally £808] | not returned | **254.00** P40, -5.7% [£762 total, originally £853] | **255.67** P29, -13.2% [£767 total, originally £922] |
| Check time (UTC, 18 Dec) | | | | | | 06:58:30Z-06:58:30Z | 06:58:28Z-06:58:29Z | 06:58:30Z-06:58:31Z | 06:58:31Z-06:58:32Z | 06:58:32Z-06:58:37Z | 06:58:32Z-06:58:36Z | 06:58:33Z-06:58:35Z | 06:58:34Z-06:58:38Z | 06:58:36Z-06:58:41Z | 06:58:36Z-06:58:41Z | 06:58:37Z-06:58:40Z | 06:58:39Z-06:58:43Z | 06:58:40Z-06:58:45Z |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

**Overrides live today** (`get_listing_date_overrides` 3064856, copied to 3090701; no edit since 16 Dec):
- 18 Dec min 2. 19-21 Dec +5% (booked). 22-26 Dec -2% (booked). 27 Dec-1 Jan -3%, min 4-7 (booked).
- **3-7 Jan and 10-14 Jan: -5%, min 2** (Reyhan, 16 Dec 21:42Z): second day in place.
- 2, 8-9 and 15-31 Jan: -5%, min 3 (Reyhan, 9 Dec). 1-16 Feb: -5%.

### Default stays
| Stay | Status | Kept comps median (n) | Wider 2-bed median (n) | PriceLabs market P50 (occ) |
|---|---|---|---|---|
| 18-20 Dec (Fri-Sun, arriving today) | sold (3090701 booked 19-21 Dec; 3064856 linked block) | - (0): both lift/view comps gone | 294.50 (9) | 237 (66%) |
| 22-24 Dec (Tue-Thu) | sold (22-27 Dec) | 207.00 (1) | 225.00 (19) | 247 (61%) |
| **17-19 Jan (30 days out)** | open, but **not returned on Airbnb** (17 Jan min 3) | **244.00 (5)** | 233.50 (39) | 194 (16%) |

- Supported: 0% (sold). On 17-19 Jan there is no price of ours to compare: a 2-night stay cannot be booked under min 3.

### January: our percentile vs like-for-like comps
Both twins show the same Airbnb price up to 14 Jan; they differ from 15 Jan.

| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n) (yday) | Pctl / vs median | vs line 3064856 / 3090701 | Wider pctl (n, median) | PriceLabs avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **176.67** both (176.00) | 186.00 (9) (185.33) | **P33 / -5.0%** | +11.7% / +10.4% | P25 (51, 234.67) | 165.3 vs 200.7, P25-P50 (21-26%) |
| 5-7 Jan (2 n) | 200.50 both (200.50) | 203.50 (6) (204.50) | P33 / -1.5% | +15.9% / +14.6% | P28 | 164.0 vs 198.5 |
| **10-13 Jan** | **171.33** both (171.33) | 174.33 (9) (174.33) | **P33 / -1.7%** | +15.6% / +14.3% | P23 (60, 220.17) | 158.3 vs 200.3; **10 Jan 155 at P25 154, 11 Jan 158 under P25 159** (13%) |
| 15-18 Jan | **195.67 / 193.00** (206.33 / 200.00) | 208.67 (5) (222.17 (6)) | P40 / -6.2% and -7.5% | +10.3% / +7.5% | P31 / P29 | 170.0 vs 201.3, P25-P50 (15-16%) |
| 16-19 Jan | 206.00 / 200.33 (new) | 222.17 (6) | P33 / -7.3% and -9.8% | +9.1% / +4.8% | P32 / P28 | |
| 21-24 Jan | 215.00 / 206.00 (214.67 / 204.67) | 245.00 (6) (235.67 (7)) | P33 / P17; -12.2% / -15.9% | +3.2% / -2.2% | P45 / P36 | 3064856 183.3 vs 196.7 (13-15%) |
| 28-31 Jan | not returned / 206.67 (215.00 / 205.67) | 196.17 (6) (208.67 (9)) | 3090701 P67 / +5.4% | 3090701 +22.5% | P35 | 183.7 vs 198.7 (13-16%) |

- **What moved:** comps held (no move above 2%). Our 3-14 Jan prices are unchanged since yesterday, so we stay at P33 there, -2% to -5% vs the median and 10-16% above the review-discounted line.
- The 21-24 Jan and 28-31 Jan medians moved only because cheaper or dearer comps dropped out (n 7 -> 6 and 9 -> 6), not because any comp changed price.
- 3064856 was not returned on 28-31 Jan although PriceLabs shows those nights open (min 3). Why is NOT CHECKED (ranking or availability).
- **15-18 Jan fell 3.5-5.2% with no logged edit.** The PriceLabs price on 16-17 Jan went from 176.5 to 171.0 on 3064856 (engine, inferred). It now sits at P40, -6% to -8%, still 7.5-10% above the line.
- `recommend` (lead +22 pts, P33, q -0.15) says "raise +10%" on every January stay. I do not follow it: the +22 pt lead is December, which is sold; January market occupancy is 13-26%; and every stay already sits above the quality line.

**Supported positioning:**
- **3-7 Jan and 10-14 Jan: +3% (back to -2%; Reyhan's 16 Dec -2% -> -5% is "confirm or revert"), range 0% to +3%.**
  - Upper-bound estimate (whole all-in figure scaled by 1.0316): 3-6 Jan £182.25 (P44, -2.0%); 10-13 Jan £176.75 (P56, +1.4%).
  - One-line reason: comps held for a second day while both twins stay at P33 after the 16 Dec cut, so undoing that step is supported, but not more, because the 4.21 / 4.42 ratings put the line 14-15% under the median and we are already above it.
- **15-31 Jan: hold (0%), range 0% to +3%.**
  - One-line reason: P33-P40 at -6% to -10% vs thin sets (n 5-6), and still above the line except 3090701 on 21-24 Jan (-2.2%). There is no comp case to cut, and only a small one to raise.
- a-p13-base-0312 (base 270 vs recommended 250): **not supported**, eighth day. A x0.926 cut would put 3-6 Jan at about £163.6 (P22, -12%) with the comps steady.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 5 reviews; Airbnb capacity 6)

**Overrides live today** (`get_listing_date_overrides`):
- **18 Dec: no price override now (the +5% was removed 17 Dec 16:37:40Z), min 2.** 19-20 Dec 0%, min 3 (booked). 21-25 Dec -5% (booked).
- **26 Dec +100%, min 1** (open).
- **3-7 Jan: -3%, min 2** (Reyhan 17 Dec 16:38:02Z; was -6% min 3 on 3-4 Jan and -5% min 2 on 5-7 Jan).
- 8-9 Jan -5% and 10-14 Jan -6% (booked; 8-15 Jan sold).
- **16-27 Jan and 31 Jan: -5%, min 3** (Reyhan 9 Dec). 31 Jan is booked.
- 28-30 Jan: min 2, no price override. 1-16 Feb: -2%, min 4.
- PriceLabs `price` today: 3-7 Jan 233 / 244 / 240 / 232 / 230 (P50-P75 of the market: P50 184-193, P75 247-254); 16-18 Jan 244 / 202 / 202.

### Default stays and Christmas nights
| Stay | Ours | Comp median (n) | Wider 2-bed median (n) / our pctl | PriceLabs vs market |
|---|---|---|---|---|
| **18-20 Dec (Fri-Sun, arriving today)** | not returned (19 Dec booked) | 335.00 (1) | 395.00 (15) | |
| **18 Dec (1 n)** | **not returned: min 2 and 19 Dec booked, so the night cannot be sold** | - (0) | 401.00 (15), lowest 247 | PriceLabs 245 (was 311), P50-P75 (P50 222, P75 282; occ 48%) |
| 22-24 Dec (Tue-Thu) | not returned (booked) | 283.50 (4) | 325.25 (32) | |
| **26 Dec (1 n)** | **563.00** (547.00), strike £636 -> £563 | - (0), 14th day | 412.00 (16) / **P56** | 539 vs P90 410: above P90 (43%) |
| **17-19 Jan (30 days out)** | not returned (17 Jan min 3) | 288.50 (5) | 259.25 (42) | 202 vs P50 186 (15-17%) |

- **18 Dec (today):** removing the +5% does not make the night sellable; the binding constraint is min 2 next to a booked 19 Dec. Like yesterday, **price supported: hold; the lever would have been min stay 1 (orphan night)**, and today that is moot for anything but same-day bookings. Lost night if unsold: £245 at the PriceLabs price (estimate).
  - The 311 -> 245 drop (-21%) is more than the 5% removed. The rest is the engine's same-day logic (inferred; `reason` not pulled).
- **26 Dec:** Airbnb shows a strikethrough (£636 -> £563, about 11.5% off the total), consistent with the 15% last-minute discount (0-14 days) applied to the room part.
  - **Supported: hold (0%), range -5% to 0%, low confidence.** No like-for-like comp is offered that night; on the wider one-night sample we are P56. The +100% itself stays confirm or revert.

### January: our percentile vs like-for-like comps
| Stay | Ours today (yday) | Comp median (n) (yday) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PriceLabs avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **233.00** (228.67), strike £796 -> £699 | 287.67 (10) (286.00) | **P20 / -19.0%** (yday P10 / -20.0%) | **-4.7%** | P29 (62, 262.17) | 239.0 vs 187.3, P50-P75 (21-27%) |
| **5-7 Jan (2 n)** | **256.00** (254.00), strike £575 -> £512 | 264.00 (7) (264.00) | **P43 / -3.0%** | +14.1% | P48 | 236.0 vs 184.0 (18-21%) |
| 16-19 Jan | 244.67 (238.00), strike £808 -> £734 | 287.83 (8) (287.83) | P25 / -15.0% | **0.0%** | P37 (65, 275.00) | 216.0 vs 188.0 (14-19%) |
| 21-24 Jan | 254.00 (254.33), strike £853 -> £762 | 269.33 (10) (257.67 (11)) | P40 / -5.7% | +10.9% | P45 | 226.7 vs 191.7 (16%) |
| 28-31 Jan | 255.67 (257.33), strike £922 -> £767 | 294.67 (7) (269.33 (10)) | P29 / -13.2% | +2.1% | P44 | 228.3 vs 194.3 (10-13%) |

- **What moved:**
  - Reyhan's 17 Dec -3% on 3-7 Jan lifted us +1.9% on 3-6 Jan and +0.8% on 5-7 Jan (PriceLabs 3-6 Jan avg 233.3 -> 239.0).
  - Comps held (max ±0.7% on P20 stays).
  - The 28-31 Jan median rose to 294.67 because three cheaper comps (757342335233586120, 1568001017881493647 and 813089760121939738) were not returned. That is consistent with those comps being booked (inferred), which is a demand signal, not a comp price rise.
- `recommend` (lead +41 pts, tool quality +0.078) says "raise +17.8%" everywhere. I use the x0.85 line because 5 reviews prove little.

**Supported positioning:**
- **3-7 Jan: +3.1% (remove the remaining -3%; Reyhan's 17 Dec edit is half of yesterday's supported move: confirm or complete), range 0% to +10%.**
  - Upper-bound estimate (whole all-in figure scaled): 3-6 Jan £240.2 (P20, -16.5%, line -1.8%); 5-7 Jan £263.9 (P43, 0.0%).
  - One-line reason: comps held and the 3-night 3-6 Jan stay is still at P20 and under even the review-discounted line, while the 2-night 5-7 Jan would only reach the median, so a full removal is supported and is not a premium.
- **16-27 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +5%.**
  - Upper-bound estimates: 16-19 Jan £257.6 (P25, -10.5%); 21-24 Jan £267.5 (P50, -0.7%).
  - One-line reason: 16-19 Jan sits exactly on the line at P25, and 21-24 Jan would land at the median, with no comp moving.
- **28-30 Jan: hold (0%)** (no override, P29 / -13% but on a median lifted by booked-out comps, n=7).
- **18 Dec: hold price; min 1 was the lever.** **26 Dec: hold.**
- 8-16 Jan and 31 Jan-7 Feb are sold; no action.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). No logged edit 17-18 Dec.
- **Percentile, PriceLabs only** (Nearby Listings 1 BR, n=213, median 194):

  | Date | Price (17 Dec) | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 18 Dec | 119 (121) | 158 / 191 (247 / 278) | below P25 | -38% | 59% |
  | 22 Dec | 118 (119) | 156 / 188 (235 / 277) | below P25 | -37% | 42% |
  | 24 Dec | 126 (129) | 163 / 199 (246 / 295) | below P25 | -37% | 40% |
  | 26 Dec | 140 (142) | 171 / 207 (251 / 300) | below P25 | -32% | 47% |
  | 31 Dec | 208 (209) | 181 / 220 (269 / 347) | P25-P50 | -5% | 70% |
  | 1 Jan | 189 (187) | 170 / 202 (239 / 303) | P25-P50 | -6% | 60% |
  | 8 Jan | 140 (139) | 142 / 175 (215 / 263) | below P25 | -20% | 17% |
  | 10 Jan | 133 (133) | 134 / 168 (212 / 246) | below P25 | -21% | 14% |
  | 15 Jan | 143 (144) | 141 / 175 (215 / 252) | P25-P50 | -18% | 15% |
  | 17 Jan | 141 (n/a) | 130 / 168 (212 / 241) | P25-P50 | -16% | 18% |
  | 7 Feb | 166 (165) | 140 / 167 (220 / 255) | P25-P50 | -1% | 17% |
- Moves vs yesterday are within ±2.3% on these dates. **Supported: none (0%).** One-line reason: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); the channel-side block is not visible in PriceLabs. `get_user_logs` for P03 was not pulled today (it had 0 entries 16-17 Dec).
- **Percentile, PriceLabs only, NOT like-for-like** (daily bands mix all bedroom counts; 3 BR n=28: P25 361 / **P50 464** / P75 541 / P90 680, not date-specific):

  | Date | Price (17 Dec) | All-bedroom P25 / P50 (P75 / P90) | Band | vs P50 | Market occ | vs 3 BR P50 464 |
  |---|---|---|---|---|---|---|
  | 18 Dec | 218 (224) | 194 / 260 (336 / 408) | P25-P50 | -16% | 63% | -53% |
  | 22 Dec | 213 (219) | 208 / 271 (337 / 422) | P25-P50 | -21% | 51% | -54% |
  | 26 Dec | 299 (308) | 246 / 307 (400 / 497) | P25-P50 | -3% | 63% | -36% |
  | 31 Dec | **487 (452), +7.7%** | 254 / 324 (417 / 516) | P75-P90 | +50% | 75% | +5% |
  | 1 Jan | 411 (402) | 232 / 287 (355 / 456) | P75-P90 | +43% | 61% | -11% |
  | 8 Jan | 266 (266) | 157 / 193 (243 / 296) | P75-P90 | +38% | 28% | -43% |
  | 15 Jan | 287 (285) | 160 / 198 (245 / 304) | P75-P90 | +45% | 30% | -38% |
  | 17 Jan | 242 (n/a) | 148 / 187 (230 / 290) | P75-P90 | +29% | 24% | -48% |
  | 7 Feb | 299 (302) | 160 / 199 (247 / 318) | P75-P90 | +50% | 22% | -36% |
- **Supported: none (0%).** One-line reason: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (`id_map.json`: no listing). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Stored comp history before today is not available** (new container: `data/snapshots/2026-12-17` and older are absent). Day-over-day moves use yesterday's committed section tables, not stored rows. Today's `comps.csv` was created fresh.
2. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed): Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
3. **Thin like-for-like sets:**
   - n=0: P20 26 Dec (14th day), P20 18 Dec, P13 18-20 Dec.
   - n=1: P20 18-20 Dec and P13 22-24 Dec.
   - n=4-5: P20 22-24 Dec, 17-19 Jan; P13 15-18 and 17-19 Jan.
   - n=6: P13 21-24 and 28-31 Jan.
4. **P13 1016465248942791796 has not been returned on any stay for two days.** Whether it is bookable is NOT CHECKED; it is a replacement candidate tomorrow.
5. **Not returned = booked is an inference** (P20 757342335233586120 on most January stays; three P20 comps on 28-31 Jan). Why 3064856 was not returned on 28-31 Jan is NOT CHECKED.
6. **`reason=true` not pulled today.** Which engine step moved P13 15-18 Jan (-3.5% to -5.2%) and P20 18 Dec (311 -> 245) is NOT CHECKED.
7. P20 Airbnb capacity is 6 vs 4 in policy (30th day); who changed it is NOT CHECKED. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
8. Supported-move figures are **upper-bound estimates**: they scale the whole all-in Airbnb figure, cleaning included.
9. P02 and P03 percentiles are PriceLabs only; P03's daily bands mix bedroom counts. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
