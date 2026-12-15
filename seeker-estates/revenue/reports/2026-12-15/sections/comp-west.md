# Competitor positioning: WEST + HERTS (D = 2026-12-15)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything was read-only. I called no update, delete, accept, refresh or sync tool. PriceLabs: **9 read calls, strictly one per message**, all 200:
1. `get_user_logs` (listing, 14-15 Dec) for 3064856, 3090701, 3547481 and 2999946: **3 entries, all Reyhan, 14 Dec**:
   - 18:39:23Z: P13 **14 Dec +50%, min 1** on 3064856 (copied to 3090701). That night has now passed.
   - 18:41:59Z: P20 **14-16 Dec -5%, min 3**. This replaces the 13 Dec -2%.
   - **No entry for any January date on P13 or P20, and none for P02.**
2. `get_listing_date_overrides` 3547481 (P20).
3. `get_listing_prices` reason=true, 3547481, 3 Jan.
4. `get_listing_date_overrides` 3064856 (P13; its DSOs are copied to 3090701).
5. `get_listing_prices` reason=true, 3064856, 13 Jan.
6. `get_neighbourhood_data` (detail), 2999946 (P02): 1 BR, n=211, median 193.
7. `get_neighbourhood_data` (detail), P03 Channex: compset mixes bedroom counts. 3 BR category n=28: P25 360 / **P50 465** / P75 538 / P90 676.
8. `get_user_logs` for P03 (14-15 Dec): **0 entries**. P03's 14 Dec 16:50:54Z push has no logged edit.
9. `get_listing_prices` 3547481, 15 Dec: `price` 253, `user_price` 240, min 3, bookable.
- P13 and P20 market percentiles come from the market agent's verbatim `get_neighbourhood_data` files this morning (`scratchpad/m15/neigh_3064856.json`, `neigh_3547481.json`). I did not call them again.

**OTAs:**
- **Airbnb:** 28 listing pages (23 comps, our 3, the retired 1684834789445533643 and 1761224847419174970) fetched **2026-12-15 07:05-07:06:24Z**, all HTTP 200.
  - Searches ran **07:06:41-07:13:01Z** with the same scripts, search boxes and 4-adult search parameter as 18 Nov-14 Dec. Two workers per area ran from both ends of the stay list. Once every stay was covered I stopped those four processes (my own, by PID).
  - **NEW today:** 30 search pages came back with no prices in them (HTTP 200, listings present, every price null). I re-fetched all 30 at **07:14:03-07:15:02Z** and all 30 then had prices. This affected 1 of our P20 stays (8-11 Jan) and 24 comp or wide cells. Whether earlier days had the same problem is NOT CHECKED.
  - Today is Tuesday, so the default stays are **18-20 Dec** (Fri-Sun), **15-17 Dec** (Tue-Thu, same-day) and **14-16 Jan** (30 days out).
  - P13 has 24 stays (January 3-14 grid plus 14-31 Jan). P20 has 28 stays, including **16-18 Dec**, 16-19, 15-18 and 15-19 Dec, 26 Dec, the January grid and **31 Jan-7 Feb**.
- **Booking.com: NOT CHECKED** (AWS WAF since 10 Dec; not tried, not bypassed).

**Method** (unchanged):
- Price = Airbnb total / nights after any offer shown. It **includes the £150 cleaning** and any Airbnb guest fee. Taxes are not shown separately.
- **Date-badge exclusion kept:** results shown for other dates (for example a "25-27 Dec" badge) are dropped. Today that removed 6 P13 results and 11 P20 results, among them kept comp 1516006875488990547 on 18-20 Dec. None of ours were badged.
- Quality line = comp median x (1 + `quality_premium`):
  - P13 3064856: `quality_premium(4.31, 4.75)` = **-0.15** (cap).
  - P13 3090701: **4.42 (12), NEW review** (was 4.36 (11)), so q = **-0.132**.
  - P20: the tool gives +0.074 (5.0 vs 4.815). My judgement line stays at x0.85 because 4 reviews prove little.
- `recommend` inputs (kpi_pack 15 Dec, `pricelabs_occ_next_30_incl_blocks` / `market_occ_30`):
  - **P13 63% vs 37% (lead +26 pts).** The lead comes from sold December nights, not January pickup.
  - **P20 47% vs 34% (+13).**
- Airbnb factor = (total - £150) / sum of PriceLabs `price`:
  - **0.765-0.767** on stays 28 days out or less;
  - 0.811-0.813 on 11-14 Jan and on 5-night stays;
  - 0.857 on 12-15 Jan;
  - 0.900-0.901 from 14 Jan;
  - **0.850-0.851 on P20's same-day 15-18 / 15-19 Dec** (same as yesterday's same-day stays; cause not checked).

**Comp sets: same ids as 14 Dec, none replaced.** P13 has 11 ids including **18518346**. P20 has 12 including **813089760121939738**.
- **1684834789445533643 is still inactive:** it was not returned on any of the 28 P20 stays in the wide 1.3 km box or the 0.2 km probes. Its page is live, 4.48 (21). The replacement stays.

**Ratings** (listing pages 15 Dec):
- **3090701 4.36 (11) -> 4.42 (12).**
- 1568001017881493647: the "Guest favourite" text is back on its page.
- Everything else is unchanged.
- Comp medians: P13 **4.75 / 16**; P20 **4.815 / 18.5**.
- Review gaps: 3090701 **-4**, 3064856 **-3**, P20 **-14.5**.

**P20 Airbnb capacity: still 6 (27th day).** `personCapacity` is 6 on our page at 07:06Z, against max 4 in policy `listing_facts.P20`. This stays **confirm or revert** for Corentin. The numbers are unaffected (4-adult searches; comps sleep 4-5).

**Same comps vs 14 Dec (Airbnb):**
- **P13: 136 pairs.**
  - **1205241472054931937** (lift/balcony/view): **+33.5%** on 18-20 Dec (283.50 -> 378.50) and **-19.7%** on 21-24 and 28-31 Jan (316.67 -> 254.33).
  - 1411449348357673454: -9.3% on 11-13 Jan.
  - Everything else is within ±3.3%.
- **Ours (P13):** both twins moved -1.5% to +0.2% on 3-12 Jan. **10-13 Jan fell -5.1% (3090701) / -3.9% (3064856)**, which is the 13 Jan step (below).
- **P20: 159 pairs.**
  - 1316210326145130709 fell **-3.8% to -4.9%** on 3-13 Jan stays and rose +16.1% on 31 Jan-7 Feb.
  - Everything else is within ±4.2%.
- **Ours (P20): 3-13 Jan stays fell -2.8% to -7.1%** (3-6 Jan 214.67 -> 205.00; 10-13 Jan 207.00 -> 192.33). 14-21 Jan 0%. 26 Dec 541 -> 547 (+1.1%). Same-day 15-18 Dec 255.67 -> 276.00 (+8.0%; factor 0.851 vs 0.765).

**Rows written:**
- **2,620 rows** appended to `data/snapshots/2026-12-15/comps.csv` under `flock` on `.comps.csv.lock`. Another agent had already copied the file forward from 14 Dec, so I only appended; it now has 138,141 lines.
  - kept comps: P13 264 (11 x 24 stays), P20 336 (12 x 28);
  - ours: `P13:ours` 48, `P20:ours` 28;
  - wider sample: `P13:wide` 846, `P20:wide` 1,096;
  - `P13:ours-paid` / `P20:ours-paid`: 1 each. These are all-in per night from Smoobu amounts, with no guest fields or ids.
- **48 rows** appended to `channel_checks.csv` under `.channel_checks.csv.lock`: our Airbnb displayed prices.
- To find my rows, filter `source` on "comp-west" and "checked 2026-12-15". "adults 4" is the search parameter, not a reservation guest count.

**Recompute check:** `snapshot.load('2026-12-15')` + `positioning.comp_summary` (filtered to each stay) gives the same results as the tables:

| Listing, stay | Ours | n | Comp median | Percentile | vs median |
|---|---|---|---|---|---|
| P13 3064856, 3-6 Jan | £176.00 | 9 | 208.67 | P33 | -15.7% |
| P13 3064856, 10-13 Jan | £170.33 | 9 | 208.67 | P44 | -18.4% |
| P20, 16-19 Dec | £270.33 | 4 | 327.00 | P0 | -17.3% |
| P20, 3-6 Jan | £205.00 | 10 | 287.83 | P10 | -28.8% |
| P20, 31 Jan-7 Feb, paid all-in | £160.77 | 11 | 254.00 | P0 | -36.7% |

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-15 07:07-07:15Z)
- **Platform:** Airbnb. **Check date:** 2026-12-15. Search box centres: P13 51.50882, -0.23425; P20 51.49601, -0.01586. Per-stay check times are in `source`.
- Stays are in date order. A blank cell means the comp was not returned for that stay (booked, min stay, or only offered for other dates). Cleaning is INCLUDED in every cell.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 15 Dec-17 Dec | 15 Dec-22 Dec | 18 Dec-20 Dec | 22 Dec-24 Dec | 31 Dec-2 Jan | 3 Jan-6 Jan | 3 Jan-8 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 10 Jan-12 Jan | 10 Jan-13 Jan | 11 Jan-13 Jan | 11 Jan-14 Jan | 12 Jan-14 Jan | 12 Jan-15 Jan | 13 Jan-15 Jan | 14 Jan-16 Jan | 14 Jan-17 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (129) | Patio; Superhost; since 10 Dec (replaced 1761224847419174970, sleeps 4); kept 15 Dec |  | 280 |  |  |  | 347.67 | 325 | 347.67 | 347.67 | 347.67 | 347.67 | 347.67 | 347.67 |  | 347.67 |  | 347.67 |  | 347.67 |  |  | 347.67 | 347.67 | 347.67 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | Paid parking; Guest favourite; free cancellation | 207 |  |  | 207 |  | 235.67 | 229 | 235.67 | 235.67 | 235.67 | 235.67 | 235.67 | 235.67 | 244 | 235.67 | 244 | 235.67 | 244 | 235.67 | 244 | 244 | 235.67 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | Free parking; garden; free cancellation; Guest favourite flag not on page 14-15 Dec |  |  |  |  | 390 | 169.67 | 155.8 | 169.67 | 169.67 | 176.33 |  | 183 | 176.33 |  | 169.67 |  | 169.67 |  | 169.67 |  |  |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  |  |  |  | 230 | 210 | 230 | 230 | 230 | 230 | 230 | 230 | 255 | 230 | 255 | 230 | 255 | 227.67 | 251.5 | 251 | 225.33 | 229.67 | 234 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  |  |  |  |  | 177.33 | 163.6 | 179 | 180.33 | 183.33 | 189 | 180.33 | 172.33 | 179.5 | 163.67 | 184.5 | 169.33 | 208.5 |  |  |  |  | 205.33 | 202.33 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden | 162.5 |  |  |  |  | 141.67 | 133 | 141.67 | 141.67 | 151.67 | 161.67 | 161.67 | 151.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 139.67 | 149.5 | 161 | 154.67 |  | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | none listed |  |  |  |  |  | 208.67 | 188.4 | 208.67 | 208.67 | 208.67 | 208.67 | 208.67 | 208.67 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 | 233.5 | 208.67 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5.0 (10) | Lift; skyline view |  |  | 447 |  |  | 444.67 | 433.2 | 444.67 | 444.67 | 450.67 | 456.67 | 456.67 | 450.67 | 459 | 444.67 | 459 | 444.67 | 459 | 436.33 | 446.5 | 442 | 430.33 | 430.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (84) | Paid parking; 4.61 (84) | 236.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5.0 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  |  | 378.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 254.33 | 254.33 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | Paid parking; garden | 156 |  |  |  |  | 141.67 | 133 | 141.67 | 141.67 | 151.67 | 161.67 | 161.67 | 151.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 167.5 | 161.67 |  | 161.67 |
| **Comp median (n)** | | | 4.75 (16) | | **184.75** (4) | **280.00** (1) | **412.75** (2) | **207.00** (1) | **390.00** (1) | **208.67** (9) | **188.40** (9) | **208.67** (9) | **208.67** (9) | **208.67** (9) | **219.33** (8) | **208.67** (9) | **208.67** (9) | **233.50** (7) | **208.67** (9) | **233.50** (7) | **208.67** (9) | **233.50** (7) | **218.17** (8) | **238.75** (6) | **238.75** (6) | **225.33** (7) | **235.67** (7) | **234.00** (9) |
| Wider 2-bed sample median (n) | | | | | 211.00 (39) | 273.43 (17) | 261.00 (21) | 238.25 (24) | 401.00 (14) | 220.67 (41) | 187.80 (40) | 204.67 (37) | 215.67 (35) | 214.00 (44) | 216.67 (44) | 209.00 (39) | 205.00 (50) | 192.00 (41) | 194.00 (45) | 208.00 (40) | 174.33 (39) | 210.25 (40) | 215.17 (44) | 204.00 (45) | 231.00 (53) | 215.83 (50) | 221.33 (46) | 221.33 (46) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.42 (12)** | | 6 | | | not returned | not returned | not returned | not returned | not returned | **179.33** | **167.00** (strike £911 -> £835) | **179.67** (strike £608 -> £539) | **179.67** | **180.00** (strike £609 -> £540) | **180.00** (strike £609 -> £540) | **177.00** (strike £598 -> £531) | **174.33** (strike £589 -> £523) | not returned | **173.67** (strike £586 -> £521) | not returned | **183.33** | not returned | **191.33** | not returned | not returned | **200.33** | **206.67** | **207.33** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | not returned | not returned | not returned | not returned | **176.00** (strike £594 -> £528) | **163.40** (strike £891 -> £817) | **176.00** | **176.33** | **176.67** | **176.67** | **173.33** (strike £585 -> £520) | **171.00** (strike £577 -> £513) | not returned | **170.33** | not returned | **180.00** (strike £583 -> £540) | not returned | **192.00** | not returned | not returned | **209.67** | **216.00** | **216.67** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 15 Dec-17 Dec | 15 Dec-18 Dec | 15 Dec-19 Dec | 16 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-19 Dec | 18 Dec-20 Dec | 20 Dec-23 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 27 Dec-29 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-11 Jan | 8 Jan-13 Jan | 9 Jan-12 Jan | 10 Jan-13 Jan | 11 Jan-14 Jan | 13 Jan-16 Jan | 14 Jan-16 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan | 21 Jan-24 Jan | 25 Jan-28 Jan | 31 Jan-7 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Guest favourite |  | 281 | 279 |  | 281 |  |  | 281 |  | 279 |  | 281 | 281 | 281 | 281 | 281 | 281 | 277.8 | 281 | 281 | 281 | 281 |  | 281 | 281 | 281 | 281 | 254 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (25) | Terrace; free parking; Guest favourite (flag back on page 15 Dec); free cancellation |  |  |  |  |  |  |  |  |  |  |  | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 233 | 257.67 | 257.67 | 257.67 | 257.67 | 288.5 | 257.67 | 257.67 | 257.67 | 257.67 | 202.86 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  |  |  |  |  |  |  |  |  |  | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 286.6 | 294.67 | 294.67 | 294.67 | 294.67 | 304.5 | 294.67 | 294.67 | 294.67 | 294.67 | 322.29 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.85 (59) | Lift; 2 bath |  |  |  |  |  |  |  |  |  |  |  | 294.67 | 294.67 | 290.67 | 287 | 282.67 | 276 | 258.4 | 271.33 | 271.33 | 278 |  |  |  |  |  |  | 310.71 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  | 382.67 | 390.5 |  | 396.67 |  |  | 424 |  | 380.25 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 378.6 | 382.67 | 382.67 | 382.67 | 382.67 |  | 382.67 | 382.67 | 382.67 | 382.67 | 339.71 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  |  |  | 244.5 |  |  |  | 224.33 |  |  | 281.5 |  | 227 | 227 | 227 | 227 | 227 | 211.2 | 227 | 227 | 227 |  |  |  | 227 | 227 | 227 | 233.57 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  |  | 345 |  |  | 368.67 |  | 329.75 |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 327.8 | 333.33 | 333.33 | 333.33 | 333.33 |  | 333.33 | 333.33 | 333.33 | 333.33 | 293.43 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  | 343.5 |  |  |  |  |  |  | 601 |  |  |  |  |  | 209 | 202.2 | 203.33 | 200.33 | 200.67 |  |  |  | 213 | 227 |  | 202 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | Lift/Thames view; Superhost; free cancellation | 188 |  |  |  |  |  |  | 174.67 |  |  |  | 174.67 | 174.67 | 174.67 | 174.67 | 174.67 | 174.67 | 164 | 174.67 | 174.67 | 174.67 | 171.67 | 183.5 | 172.67 | 171 | 179.33 | 177.33 |  |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | Paid parking; townhouse | 227 | 212.67 |  | 227 |  |  |  |  |  |  |  | 250 | 250 | 250 | 250 | 250 | 250 | 238.4 | 250 | 250 | 250 | 250 | 264 | 250 | 250 | 250 | 250 | 222.43 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Guest favourite | 326 | 306 | 298.25 | 326 | 309 | 330.5 | 335 | 348.67 |  | 360 | 390 | 298.33 | 290 | 290 | 298.33 | 306.67 | 315 | 289 | 306.67 | 298.33 | 290 | 298.33 | 322.5 | 306.67 | 290 | 306.67 | 290 | 277.86 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | Lift/balcony/paid parking; since 11 Dec (replaces 1684834789445533643, still not returned 15 Dec) |  |  |  |  |  |  |  |  |  |  | 261 | 229 | 229 | 229 | 230.33 | 231.67 | 233 | 227 | 233 | 233 | 233 | 231.67 | 233.5 | 230.33 | 229 | 229 | 229 | 200.57 |
| **Comp median (n)** | | | 4.81 (18.5) | | **227.00** (3) | **293.50** (4) | **298.25** (3) | **285.25** (4) | **327.00** (4) | **330.50** (1) | **335.00** (1) | **314.83** (6) | - (0) | **344.88** (4) | **335.75** (4) | **287.83** (10) | **281.00** (11) | **281.00** (11) | **281.00** (11) | **281.00** (11) | **266.83** (12) | **248.40** (12) | **264.50** (12) | **264.50** (12) | **267.83** (12) | **281.00** (9) | **276.25** (6) | **281.00** (9) | **257.67** (11) | **257.67** (11) | **269.33** (10) | **254.00** (11) |
| Wider 2-bed sample median (n) | | | | | 276.75 (36) | 285.33 (36) | 299.75 (38) | 297.50 (42) | 316.67 (41) | 325.00 (35) | 400.50 (25) | 351.83 (38) | 395.00 (13) | 414.38 (30) | 384.00 (26) | 236.33 (47) | 233.00 (53) | 230.00 (50) | 234.67 (50) | 241.67 (55) | 238.00 (52) | 227.00 (51) | 234.67 (52) | 228.17 (50) | 233.00 (49) | 250.33 (49) | 283.50 (47) | 254.67 (56) | 231.00 (52) | 245.33 (57) | 242.00 (51) | 221.00 (52) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5.0 (4)** | | 6 | | | not returned | **276.00** | **274.75** | not returned | **270.33** | **314.50** | not returned | not returned | **547.00** (strike £617 -> £547) | not returned | not returned | **205.00** (strike £697 -> £615) | **205.67** (strike £699 -> £617) | **202.33** (strike £688 -> £607) | **200.00** | **198.67** (strike £675 -> £596) | **195.33** | **175.00** | **193.33** (strike £655 -> £580) | **192.33** (strike £653 -> £577) | **206.33** (strike £670 -> £619) | **237.33** (strike £816 -> £712) | not returned | **244.00** (strike £830 -> £732) | **242.00** (strike £830 -> £726) | **254.67** (strike £857 -> £764) | **245.00** (strike £905 -> £735) | not returned |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### Overrides live today (`get_listing_date_overrides` 3064856)
- **Reyhan's 13 Dec -6% is STILL ON for 3-7 Jan and 10-14 Jan (min 3).** It was saved 16:32:34Z / 16:32:45Z on 13 Dec, and there has been no edit since.
- Other overrides unchanged:
  - 15-16 Dec -5%;
  - 17-18 Dec min 2 only;
  - 19-21 Dec +5%;
  - 22-26 Dec -2%;
  - 27 Dec-1 Jan -3%;
  - 2, 8-9 and 15-31 Jan -5% (Reyhan, 9 Dec);
  - 1-28 Feb -5%.
- Reyhan's only new P13 edit (14 Dec 18:39Z) was **14 Dec +50%, min 1**. 14 Dec is now past, and it did not sell: 14 Dec is not in the reservations. That PriceLabs pushed it to the channel is inferred from the log entry plus the 18:40:15Z push, not checked.

### 13 Jan -5% overnight (172 -> 163): the engine, not an edit
- `reason` 13 Jan (3064856): base 270, seasonality -18% -> 221, demand -2% -> 216, **OBA -20%** -> 173, DSO -6% -> **163**. There is no Booking Recency factor.
- Yesterday's 172 = 216 x 0.85 x 0.94, so **OBA was -15% and stepped to -20% when 13 Jan came within 30 days**. This is inferred from the arithmetic, because yesterday's 13 Jan `reason` was not pulled.
- 3090701 13 Jan moved +2.5% (163 -> 167). Its breakdown was not pulled.

### Sold 15 Dec-2 Jan: where it sits (no action)
| Stay | Status | Kept comps median (n) | Wider 2-bed median (n) | Ours |
|---|---|---|---|---|
| 15-22 Dec (Airbnb stay, booked 13 Dec) | sold | 280.00 (1: 18518346) | **273.43 (17)**, lowest £164.71 | **paid £131.87 all-in** (room £773.06 = £110.44/n + £150): **P0 on both**; -52.9% vs kept, **-51.8% vs wider**, £32.84 under the cheapest |
| 15-17 Dec (Tue-Thu default) | sold | 184.75 (4) | 211.00 (39) | not returned |
| 18-20 Dec (Fri-Sun default) | sold | 412.75 (2: view/lift comps) | 261.00 (21) | not returned |
| 22-24 Dec | sold (Booking.com 22-27 Dec) | 207.00 (1) | 238.25 (24) | not returned |
| 31 Dec-2 Jan | sold (Airbnb 27 Dec-3 Jan) | 390.00 (1) | 401.00 (14) | not returned |

- PriceLabs market (market agent file): 16 Dec P25 172 / P50 220 at 41% market occupancy.
- **Supported: 0% (sold).** One-line reason: comps priced these nights at £156-447 all-in. The 15-22 Dec rate shows how that stay was discounted (t-p13-special-offer), not where the market is.

### January 3-14 Jan: percentile vs like-for-like comps (Airbnb all-in, checked 07:08-07:13Z)
| Stay | 3064856 (yday) | 3090701 (yday) | Comp median (n) | 3064856 pctl / vs med / vs line | 3090701 pctl / vs med / vs line | PL 3064856 / 3090701 vs mkt P25 / P50 (occ) |
|---|---|---|---|---|---|---|
| 3-6 Jan | 176.00 (176.00) | 179.33 (181.33) | 208.67 (9) | **P33 / -15.7% / -0.8%** | P44 / -14.1% / -1.0% | 164.3 / 169.0 vs 158 / 204 (23%) |
| 4-7 Jan | 176.00 (176.67) | 179.67 (182.33) | 208.67 (9) | P33 / -15.7% / -0.8% | P44 / -13.9% / -0.8% | |
| 5-8 Jan | 176.33 (176.67) | 179.67 (182.33) | 208.67 (9) | P33 / -15.5% / -0.6% | P33 / -13.9% / -0.8% | |
| 6-9 Jan | 176.67 (177.00) | 180.00 (182.67) | 208.67 (9) | P33 / -15.3% / -0.4% | P33 / -13.7% / -0.6% | |
| 7-10 Jan | 176.67 (176.67) | 180.00 (182.67) | 219.33 (8) | **P25 / -19.5% / -5.2%** | P25 / -17.9% / -5.5% | |
| 8-11 Jan | 173.33 (173.33) | 177.00 (179.33) | 208.67 (9) | P22 / -16.9% / -2.3% | P22 / -15.2% / -2.3% | |
| 9-12 Jan | 171.00 (170.67) | 174.33 (176.00) | 208.67 (9) | P22 / -18.1% / -3.6% | P33 / -16.5% / -3.7% | |
| **10-13 Jan** | **170.33 (177.33)** | **173.67 (183.00)** | 208.67 (9) | **P44 / -18.4% / -4.0%** | P44 / -16.8% / -4.1% | 10-11 Jan 153 / 157 **below P25** (157 / 158) |
| 11-14 Jan | 180.00 | 183.33 | 208.67 (9) | P44 / -13.7% / +1.5% | P44 / -12.1% / +1.2% | |
| 12-15 Jan | 192.00 | 191.33 | 218.17 (8) | P38 / -12.0% / +3.5% | P38 / -12.3% / +1.0% | |
| 3-8 Jan (5 n) | 163.40 | 167.00 | 188.40 (9) | P33 / -13.3% / +2.0% | P44 / -11.4% / +2.1% | |
| 10-12 / 11-13 / 12-14 / 13-15 / **14-16 Jan (default)** | not returned (min 3) | not returned | 233.50 (7) / 233.50 (7) / 233.50 (7) / 238.75 (6) / **238.75 (6)** | | | 14-16 Jan PL 176.0 / 166.0 vs P50 205.5 (13%) |
| 14-17 / 21-24 / 28-31 Jan | 209.67 / 216.00 / 216.67 | 200.33 / 206.67 / 207.33 | 225.33 (7) / 235.67 (7) / 234.00 (9) | P43 -7.0% / P29 -8.3% / P44 -7.4% (all above line) | P29 -11.1% / P14 -12.3% / P33 -11.4% | |

- **Market percentiles (PriceLabs only):** 3064856 3-9 Jan 163-166 is **P25-P50** (P25 156-162). **10-11 Jan 153 / 157 are below P25.** 3090701 is P25-P50 on all 3-14 Jan nights.
- **Twin gap:** 3090701 is 1.6-2.1% dearer on 3-13 Jan on Airbnb, and 3064856 is dearer from 14 Jan. They differ, as policy `listing_facts.P13.twin_listings` requires.
- **Supported: revert Reyhan's -6% on 3-7 and 10-14 Jan (confirm or revert), i.e. about +6.4% on those nights. Range 0% to +10% (3064856), 0% to +6.4% (3090701). Hold 8-9 Jan and 15-31 Jan at 0%.**
  - Estimates at +6.4% (room part scaled per night):
    - 3064856: 3-6 Jan **£184.04 (P44, -11.8%, line +3.8%)**; 7-10 Jan £179.37 (P25, -18.2%, -3.8%); 9-12 Jan £176.05 (P33, -15.6%, -0.7%); **10-13 Jan £178.01 (P44, -14.7%, +0.4%)**; 11-14 Jan £188.30 (P44, -9.8%, +6.2%).
    - 3090701: 3-6 Jan £187.59 (P44, -10.1%, +3.6%); 10-13 Jan £181.56 (P44, -13.0%, +0.2%).
  - `recommend` (63% vs 37%, q -0.15) says "raise +10%" on every January stay. I cap it at the revert, because the +26 pt lead is December, and January market occupancy is 13-23%.
- **One-line reason:** comps held (1 of 9 cut 9%) while both twins sit at P22-P44 and 0.4-5.5% under their quality lines on every 3-10 Jan stay. Reyhan's -6% and the 13 Jan OBA step (-5%) took 10-13 Jan further under (-4.0%) with no comp support.

### a-p13-base-0312 (base 270 vs PriceLabs recommended 250): keep 270, fifth day
- At base 250 (x0.926), 3064856 would be:
  - 3-6 Jan **£166.67 (P22, -20.1%, line -6.0%)**;
  - 10-13 Jan £161.42 (P22, -22.6%, -9.0%);
  - 11-14 Jan £170.37 (P44, -18.4%, -3.9%).
- The cut is not supported. One-line reason: at base 270, 3064856 is already at or under its line on every 3-10 Jan stay, and the comps did not fall.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 4 reviews; Airbnb capacity 6)

**Overrides live today** (`get_listing_date_overrides`):
- **15-16 Dec -5%, min 3** (Reyhan 14 Dec 18:41:59Z; was -2%).
- 17-18 Dec +5%, min 2.
- 19-20 Dec 0%, min 3.
- 21-25 Dec -5% (booked).
- **26 Dec +100%, min 1.**
- 27-31 Dec min 5-6.
- 1-2, 8-9 and 15-31 Jan -5% (Reyhan 9 Dec).
- **3-7 and 10-14 Jan -6%, min 3 (Reyhan 13 Dec), still on.**
- 1-28 Feb -2%, min 4.
- Last refresh 14 Dec 18:42:47Z.

**3-13 Jan -2% to -6% overnight (3 Jan 207 -> 196): the engine, not an edit.** There is no January log entry, and the DSO values are unchanged.
- `reason` 3 Jan: base **330**, seasonality -18% -> 272, demand -10% -> 245, **OBA -15%** -> 208, DSO -6% -> **196**.
- Yesterday's 207 = 245 x 0.90 x 0.94, so **OBA was about -10% and deepened to -15%**. This is inferred from the arithmetic (the market agent reads it the same way). It is not a Booking Recency factor.
- The base of 330 against policy's 350 is a carried item (t-p20 base), not re-raised here.

| Stay | Ours today (yday) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (occ) | `recommend` |
|---|---|---|---|---|---|---|---|
| **18-20 Dec (Fri-Sun default)** | not returned (19 Dec booked) | 335.00 (1) | comps only | | (25, 400.50) | 319.0 vs 223.0 (46%) | |
| **15-17 Dec (Tue-Thu default, same-day)** | not returned (min 3) | 227.00 (3) | comps only | | (36, 276.75) | 245.5 vs 213.0 (40%) | |
| **16-18 Dec (asked)** | **not returned** (16 Dec min 3; PL 238 / 306) | **285.25 (4)** | comps only. PL room avg 272 is 4.6% under the median before cleaning | | (42, 297.50) | 272.0 vs 215.0 (39%) | |
| **16-19 Dec** | **270.33** (269.33) | **327.00 (4)** | **P0 / -17.3%** | **-2.7%** | P34 (41, 316.67) | 287.7 vs 217.3 (40%) | raise +17.4% |
| 15-18 Dec (same-day) | 276.00 (255.67) | 293.50 (4) | P25 / -6.0% | +10.6% | P44 | 265.7 vs 214.3 | raise |
| 15-19 Dec (same-day) | 274.75 | 298.25 (3) | P0 / -7.9% | +8.4% | P34 | 279.0 vs 216.2 | raise |
| 17-19 Dec (min 2) | 314.50 (310.50) | 330.50 (1) | P0 / -4.8% | +12.0% | P49 | 312.5 vs 219.5 (42%) | raise |
| **26 Dec (1 n)** | **547.00** (strike £617; 541.00) | **none returned (0)** | n=0 | | **P62** (13, **395.00**) | **518** vs P50 238 (42%) | (n=0) |
| **3-6 Jan** | **205.00** (214.67) | 287.83 (10) | **P10 / -28.8%** | **-16.2%** | P34 (47, 236.33) | 202.3 vs 190.7 (23%) | raise +17.4% |
| 4-7 Jan | 205.67 (215.00) | 281.00 (11) | P9 / -26.8% | -13.9% | P38 | 203.3 vs 187.0 (20%) | raise |
| 5-8 Jan | 202.33 (211.00) | 281.00 (11) | P9 / -28.0% | -15.3% | P32 | 199.0 vs 187.3 (18%) | raise |
| 6-9 Jan | 200.00 (207.33) | 281.00 (11) | P9 / -28.8% | -16.3% | P24 | 195.7 vs 189.7 (17%) | raise |
| 7-10 Jan | 198.67 (206.33) | 281.00 (11) | P9 / -29.3% | -16.8% | P27 | 194.3 vs 190.3 (16%) | raise |
| 8-11 Jan | 195.33 (201.00) | 266.83 (12) | P8 / -26.8% | -13.9% | P29 | 189.7 vs 188.7 (15%) | raise |
| 9-12 Jan | 193.33 (199.00) | 264.50 (12) | P8 / -26.9% | -14.0% | P27 | 187.0 vs 185.0 (14%) | raise |
| 10-13 Jan | 192.33 (207.00) | 264.50 (12) | P8 / -27.3% | -14.5% | P30 | 186.0 vs 184.0 (14%) | raise |
| 11-14 Jan | 206.33 | 267.83 (12) | P17 / -23.0% | -9.4% | P39 | 192.3 vs 184.7 (14%) | raise |
| 8-13 Jan (5 n) | 175.00 (186.60) | 248.40 (12) | P8 / -29.5% | -17.1% | P24 | 189.4 vs 186.8 (15%) | raise |
| 13-16 Jan | 237.33 | 281.00 (9) | P22 / -15.5% | -0.6% | P37 | 208.0 vs 191.3 (15%) | raise |
| **14-16 Jan (30-day default)** | not returned (min 3) | **276.25 (6)** | comps only | | (47, 283.50) | 212.5 vs 194.0 (16%) | |
| 14-17 Jan | 244.00 (244.00) | 281.00 (9) | P22 / -13.2% | +2.2% | P45 | 215.3 vs 194.7 (17%) | raise |
| 18-21 Jan | 242.00 (242.00) | 257.67 (11) | P36 / -6.1% | +10.5% | P60 | 213.3 vs 189.0 (14%) | raise |
| 21-24 Jan | 254.67 | 257.67 (11) | P45 / -1.2% | +16.3% | P54 | 227.3 vs 194.0 (14%) | raise |
| 25-28 Jan | 245.00 | 269.33 (10) | P30 / -9.0% | +7.0% | P51 | 216.3 vs 190.3 (11%) | raise |
| **31 Jan-7 Feb (booked, Airbnb, made 8 Dec)** | **paid £160.77 all-in** (room £975.36 + £150 cleaning = £1,125.36 / 7) | **254.00 (11)**, range 200.57-339.71 | **P0 / -36.7%** | -25.5% | **P19** (52, 221.00) | 218.3 vs 197.4 (8%) | n/a (booked) |

- PriceLabs-only market percentiles: P20 3 Jan 196 is P25-P50 (P25 164 / P50 197). 4-14 Jan sits **P50-P75** (P50 183-194), except 10 Jan (P25-P50). PriceLabs' market set mixes bedroom counts, and market occupancy is 14-25%.
- The line is comp median x 0.85 (my judgement; the tool gives x1.074). `recommend` (lead +13 pts) says raise +17.4% everywhere because it uses the +0.074 quality term, which ignores the 14.5-review gap.

### 16-18 Dec (Reyhan's -5% on 15-16 Dec): hold to +5%, low confidence
- Ours is not returned for 16-18 Dec, because 16 Dec has min 3. Comps for 16-18 Dec: n=4, median £285.25.
- 16-19 Dec is **P0, -17.3% vs £327.00 (n=4), 2.7% under the line**. Same-day 15-18 Dec is £276.00 (P25, -6.0%, +10.6% over the line).
- **Supported: 0% to +5.3%. Reverting Reyhan's 14 Dec -5% on 16 Dec is confirm or revert.** Estimate at +5.3% on 16 Dec: 16-19 Dec £273.53 (P0, -16.4%, line -1.6%).
- **One-line reason:** comps did not cut (-3.4% to 0%), and the 3-night stay sits at the bottom of a 4-comp set. But the 15-17 Dec comps are cheap (median £227.00, n=3) and it is 1 day out, so the evidence for a bigger move is thin.

### 26 Dec (518, +100% DSO, min 1): hold (0%), range -5% to 0%; low confidence
- Airbnb shows £547 (yesterday £541). Like-for-like comps: **n=0 (eleventh day)**.
- In the wider one-night 2-bed sample (n=13, median £395.00), **ours is P62**. The lower half runs £210-372.
- Booking.com is **NOT CHECKED**.
- **One-line reason:** we sit just above the middle of the only one-night sample, and there is no like-for-like comp to justify a cut. The +100% itself stays **confirm or revert**.

### January: Reyhan's -5%/-6% still on, plus an engine OBA step of about -5%. Supported: +15% on 3-14 Jan nights, +5% on 15-31 Jan
- **Today:** every stay from 3-6 to 10-13 Jan is **P8-P10, -26.8% to -29.3% vs median (n=10-12)**, and **13.9-17.1% under the x0.85 line on all 9 stays** (yesterday 6.1-13.9% under).
  - The comps were flat. The only mover, 1316210326145130709, went -4% to -5%, and the medians held.
  - We fell another 2.8-7.1% (OBA step).
- **Supported:**
  - **+15% on 3-9 Jan nights (range +15% to +20%)**, unchanged.
  - **+15% on 10-14 Jan (was +10%)**: the extra -5% from OBA leaves +10% short of the line.
  - **+5% on 15-31 Jan (revert the -5%)**, unchanged.
  - Estimates (room part scaled):

    | Stay | Today | At +15% / +15% / +5% | At +20% on 3-9 Jan |
    |---|---|---|---|
    | 3-6 Jan | £205.00 | **£228.25** (P10, -20.7%, line -6.7%) | £236.00 (P20, -18.0%, line -3.5%) |
    | 4-7 Jan | £205.67 | £229.02 (P27, -18.5%, -4.1%) | |
    | 7-10 Jan | £198.67 | £220.97 (P9, -21.4%, -7.5%) | £228.40 (-18.7%, -4.4%) |
    | 10-13 Jan | £192.33 | **£213.68** (P17, -19.2%, -5.0%). At +10%: £206.57 (-21.9%, -8.1%) | |
    | 11-14 Jan | £206.33 | £229.78 (P25, -14.2%, +0.9%) | |
    | 14-17 Jan | £244.00 | £259.95 (P44, -7.5%, +8.8%) | |
    | 18-21 Jan | £242.00 | £251.60 (P45, -2.4%) | |
    | 21-24 Jan | £254.67 | £264.90 (P55, +2.8%) | |

  - Reyhan's 13 Dec -6% (3-7, 10-14 Jan) and 9 Dec -5% are **confirm or revert**.
- **One-line reason:** the comps held while a 5.0-rated flat fell to 27-29% under its like-for-like median and 14-17% under even a review-discounted line on every early-January stay. Even +15% leaves most of those stays 4-8% under the line.

### 31 Jan-7 Feb Airbnb booking (made 8 Dec): sold below every comp
- Paid room £975.36 + £150 cleaning = **£160.77/n all-in** (room £139.34/n).
- Against comps (checked 07:07:10Z): **P0, -36.7% vs median £254.00 (n=11)**, and £39.80 under the cheapest kept comp (£200.57).
- Wider 2-bed sample: **P19** (n=52, median £221.00). Market P50 197.4 at 8% market occupancy.
- **Supported: no change (booked).** One-line reason: the gap comes from the Airbnb discount stack (a-airbnb-rules), not demand.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). All 60 nights 16 Dec-13 Feb are `Blocked`, so nothing is proposed. No logged edit 14-15 Dec. Last push 15 Dec 00:12:57Z (nightly).
- PriceLabs `price` 14 -> 15 Dec: range **-10.6% to +1.0%**. Moves of 4% or more:
  - **30 Dec 235 -> 210 (-10.6%)**;
  - **14 Jan 153 -> 139 (-9.2%)**;
  - 16 Dec -4.3%, 17 Dec -4.1%, 21 Dec -4.0%.
- **Percentile, PriceLabs only** (Nearby Listings, 1 BR, n=211, median 193; my call today):

  | Date | Price (14 Dec) | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 16 Dec | 111 (116) | 144 / 184 (226 / 268) | below P25 | -40% | 54% |
  | 18 Dec | 124 (129) | 157 / 191 (246 / 275) | below P25 | -35% | 55% |
  | 24 Dec | 132 (136) | 162 / 199 (248 / 294) | below P25 | -34% | 42% |
  | 26 Dec | 146 (151) | 170 / 207 (257 / 299) | below P25 | -29% | 48% |
  | 27 Dec | 175 (181) | 172 / 212 (258 / 302) | P25-P50 | -17% | 50% |
  | 29 Dec | 209 (215) | 178 / 230 (271 / 343) | P25-P50 | -9% | 71% |
  | 31 Dec | 234 (235) | 178 / 222 (268 / 346) | P50-P75 | +5% | 71% |
  | 1 Jan | 204 (208) | 170 / 201 (238 / 302) | P50-P75 | +1% | 62% |
  | 2 Jan | 200 (203) | 157 / 186 (222 / 272) | P50-P75 | +8% | 44% |
  | 8 Jan | 140 (141) | 141 / 174 (214 / 262) | below P25 | -20% | 16% |
  | 10 Jan | 133 (134) | 139 / 167 (212 / 248) | below P25 | -20% | 14% |
  | 14 Jan | 139 (153) | 141 / 174 (214 / 253) | below P25 | -20% | 15% |
  | 7 Feb | 161 (165) | 142 / 167 (216 / 257) | P25-P50 | -4% | 16% |
  | 9 Feb | 159 (161) | 142 / 172 (214 / 257) | P25-P50 | -8% | 16% |
- **Supported: none (0%).** One-line reason: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`), so nothing is proposed. The PriceLabs Channex calendar shows no booking status on these nights; the block is on the channel side.
- Last push **14 Dec 16:50:54Z** (daytime). **No edit is logged** for 14-15 Dec, so today's moves come from that refresh. That it was an engine or manual refresh rather than an edit is an inference from the empty log.
- PriceLabs `price` 14 -> 15 Dec: range **-14.3% to +15.4%**.
  - **29 Dec 546 -> 468 (-14.3%)**;
  - 28 Dec 470 -> 440 (-6.4%);
  - 27 Dec 397 -> 425 (+7.1%);
  - 3 Jan 265 -> 282 (+6.4%);
  - 13 Jan -4.3%; 20 Dec -4.0%;
  - **12 Feb 298 -> 344 (+15.4%; min stay 4 -> 3)**.
- **Percentile, PriceLabs only, NOT like-for-like** (compset = Nearby Listings, all bedroom counts):

  | Date | Price (14 Dec) | All-bedroom P25 / P50 (P75 / P90) | Band | vs P50 | Market occ | vs 3 BR category P50 465 (n=28, not date-specific) |
  |---|---|---|---|---|---|---|
  | 18 Dec | 256 (265) | 198 / 260 (335 / 406) | P25-P50 | -2% | 60% | -45% (below P25 360) |
  | 24 Dec | 284 (292) | 209 / 280 (351 / 461) | P50-P75 | +1% | 48% | -39% (below P25) |
  | 26 Dec | 349 (348) | 247 / 308 (408 / 495) | P50-P75 | +13% | 61% | -25% (below P25) |
  | 27 Dec | 425 (397) | 243 / 320 (408 / 506) | P75-P90 | +33% | 64% | -9% (P25-P50) |
  | 28 Dec | 440 (470) | 255 / 339 (412 / 494) | P75-P90 | +30% | 68% | -5% (P25-P50) |
  | **29 Dec** | **468 (546)** | 264 / 343 (420 / 523) | P75-P90 | +36% | 70% | **+1% (P50-P75)** |
  | 31 Dec | 547 (549) | 255 / 324 (415 / 518) | above P90 | +69% | 73% | +18% (P75-P90) |
  | 1 Jan | 470 (479) | 233 / 286 (355 / 455) | above P90 | +64% | 60% | +1% (P50-P75) |
  | 2 Jan | 445 (454) | 200 / 246 (304 / 376) | above P90 | +81% | 48% | -4% (P25-P50) |
  | 8 Jan | 269 (269) | 158 / 196 (248 / 297) | P75-P90 | +37% | 28% | -42% |
  | 10 Jan | 233 (230) | 143 / 178 (227 / 290) | P75-P90 | +31% | 21% | -50% |
  | 14 Jan | 266 (263) | 153 / 190 (240 / 297) | P75-P90 | +40% | 27% | -43% |
  | 7 Feb | 304 (302) | 160 / 199 (249 / 322) | P75-P90 | +53% | 22% | -35% |
  | 9 Feb | 276 (277) | 162 / 194 (244 / 296) | P75-P90 | +42% | 20% | -41% |
- **Supported: none (0%).** One-line reason: intentional block; the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (`id_map.json`: no listing; no rows in `listings.csv`). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Booking.com: NOT CHECKED** (AWS WAF since 10 Dec; not tried, not bypassed). This covers Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **NEW: 30 Airbnb search pages came back without prices** (HTTP 200). I re-fetched them at 07:14-07:15Z, and all then had prices. Earlier days' runs were not audited for the same problem, so some of yesterday's "not returned" cells may be this artefact rather than booked dates (NOT CHECKED).
3. **Thin like-for-like sets:** n=0 on P20 26 Dec (eleventh day); n=1 on P20 18-20 Dec and 17-19 Dec and on P13 15-22 Dec, 22-24 Dec and 31 Dec-2 Jan; n=3-4 on P20 15-19 Dec stays.
4. **Not pulled with reason=true:** 3090701 (any date; its 13 Jan +2.5% is unexplained) and the 14 Dec breakdowns. So the OBA steps (P13 13 Jan -15% -> -20%; P20 3-13 Jan about -10% -> -15%) are inferred from arithmetic.
5. P20 16 Dec: `price` 238 vs `user_price` 225. Which one Smoobu holds is NOT CHECKED here; the Airbnb factor fits 238.
6. **Comps not returned:** reading them as booked is an inference.
7. P13 15-22 Dec: how the £110.44/n room rate was produced is NOT CHECKED (t-p13-special-offer).
8. P20 Airbnb capacity is 6 vs 4 in policy (27th day); who changed it is NOT CHECKED. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
9. Supported-move figures are **estimates** that scale the room part of today's Airbnb total per night.
10. P02 and P03 percentiles are PriceLabs only. P03's compset mixes bedroom counts, and its 3 BR figures are not date-specific. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
