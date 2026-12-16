# Competitor positioning: WEST + HERTS (D = 2026-12-16)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything was read-only; I called no update, delete, accept, refresh or sync tool. PriceLabs: **11 read calls, strictly one per message**, all 200:
1. `get_user_logs` (listing, 15-16 Dec) for 3064856, 3090701, 3547481 and 2999946: **7 entries, all Reyhan, 15 Dec 23:50:58-23:53:18Z** (from two different IP addresses again):
   - P20 **15-17 Dec: price override removed, min 2** (was -5% on 15-16 Dec and +5% on 17 Dec).
   - P20 **5-7 Jan: price override removed (-6% gone), min 2.**
   - P20 **28-30 Jan: price override removed (-5% gone), min 2.**
   - P13 3064856 (copied to 3090701) **3-7 Jan and 10-14 Jan: -6% -> -2%, min 3 -> 2.**
   - Nothing for P02.
2. `get_listing_date_overrides` 3547481 (P20).
3. `get_listing_prices` reason=true, 3547481, 3 Jan.
4. `get_listing_date_overrides` 3064856 (P13; copied to 3090701).
5. `get_neighbourhood_data` (detail) 2999946 (P02): 1 BR n=211, median 195.
6. `get_neighbourhood_data` (detail) P03 Channex: 3 BR category n=28, P25 361 / **P50 465** / P75 539 / P90 677 (all bedroom counts mixed in the daily percentiles).
7. `get_neighbourhood_data` (detail) 3547481 (P20): 2 BR n=148, median 254. Market P50 moved at most 1.8% vs 15 Dec (to 31 Jan).
8. `get_neighbourhood_data` (detail) 3064856 (P13): 2 BR n=113, median 215. Market P50 moved at most 2.5%.
9. `get_listing_prices` reason=true, 3090701, 3 Jan.
10. `get_user_logs` P03, 15-16 Dec: **0 entries**.
11. `get_listing_prices` 3547481, 16 Dec: `price` 249, `user_price` 200, min 2, bookable.
- Call order: 1, 2, 3, 4 (P13 overrides), then 5-11.

**So the "min 3->2" steps on P13 3-7/10-14 Jan and P20 5-7 and 28-30 Jan are Reyhan's 15 Dec edits, not a lead-time rule.**

**OTAs:**
- **Airbnb:** 28 listing pages (23 comps, our 3, retired 1684834789445533643 and 1761224847419174970) fetched **2026-12-16 07:07:15-07:08:00Z**, all HTTP 200.
  - Searches ran **07:08:10-07:14:29Z** with the same scripts, search boxes and 4-adult search parameter as 18 Nov-15 Dec; 0 failed requests. Two workers per area from both ends of the stay list; once every stay was covered I stopped those four processes (my own, by PID).
  - **Price-less page check (new since yesterday): 0 of 871 search pages came back without prices, so 0 were re-fetched.** (4 pages had no listings at all; all four are last-page cursors past the end of the results, not errors.)
  - Today is Wednesday, so the default stays are **18-20 Dec** (Fri-Sun), **22-24 Dec** (Tue-Thu) and **15-17 Jan** (30 days out).
  - P13 has 27 stays (January grid incl. the new 2-night stays now that min is 2). P20 has 24 stays, incl. **16-18 Dec**, 26 Dec, the 3-8 Jan grid, **8-16 Jan (the new booking's dates)** and 31 Jan-7 Feb.
- **Booking.com: NOT CHECKED** (AWS WAF since 10 Dec; not tried, not bypassed).

**Method** (unchanged):
- Price = Airbnb total / nights after any offer shown. It **includes the £150 cleaning** and any Airbnb guest fee. Taxes are not shown separately.
- **Date-badge exclusion kept:** results Airbnb shows for other dates are dropped. Today that removed 18 P13 results (18-20 Dec, 8-11 Jan, 15-17 Jan; no kept comp) and 5 P20 results (8-11 Jan, including ours, which is booked those nights).
- Quality line = comp median x (1 + `quality_premium`):
  - P13 3064856: **4.21 (14), NEW review (was 4.31 (13))**; `quality_premium(4.21, 4.75)` = **-0.15** (cap).
  - P13 3090701: 4.42 (12), q = **-0.132**.
  - P20: tool +0.078 (5.0 vs 4.805); my judgement line stays x0.85 (4 reviews).
- `recommend` inputs (kpi_pack 16 Dec, `pricelabs_occ_next_30_incl_blocks` / `market_occ_30`): **P13 63% vs 36% (+27 pts)**, **P20 67% vs 33% (+34 pts; was 47%, the 8-16 Jan booking)**.
- Airbnb factor = (total - £150) / sum of PriceLabs `price`: **0.765-0.768** on stays up to 28 days out (it fits `price`, not `user_price`: P20 3-8 Jan gives 0.97-1.01 against `user_price`); 0.810-0.811 on 5-night and 12-15 Jan; 0.834 on 13-15 Jan; 0.900-0.902 from 14 Jan; **0.850 on P20's same-day 16-18 / 16-19 Dec** (as on 14-15 Dec; cause not checked).

**Comp sets: same ids as 15 Dec, none replaced.** P13 11 ids incl. **18518346**; P20 12 incl. **813089760121939738**. 1684834789445533643 still not returned on any of 24 P20 stays (page live, 4.48 (21)); the replacement stays.

**Ratings** (listing pages 16 Dec): **3064856 4.31 (13) -> 4.21 (14)**; 1411449348357673454 53 -> 54 reviews; 1316210326145130709 4.85 (59) -> 4.83 (60); 6488364 4.53 (17) -> 4.56 (18). Comp medians: P13 **4.75 / 16**, P20 **4.805 / 18.5**. Review gaps: 3090701 **-4**, 3064856 **-2**, P20 **-14.5**.

**P20 Airbnb capacity: still 6 (28th day)** (`personCapacity` 6 at 07:08Z vs max 4 in policy `listing_facts.P20`). Confirm or revert for Corentin. Numbers unaffected (4-adult searches; comps sleep 4-5).

**Same comps vs 15 Dec (Airbnb):**
- **P13: 157 pairs. 1568189670839493789 (private back garden, 4.27 (11)) cut -17.5% to -25.5% on every January stay** (3-6 Jan 230.00 -> 177.33). 1205241472054931937 -6.2% on 18-20 Dec; 1411449348357673454 -8.9% on 12-14 Jan; everything else within ±3%.
  - **That one cut moves the 3-14 Jan medians from 208.67 to 174-184** (it sat just above the gap between £177 and £208). Without it the 3-6 Jan median of the other 8 is 192.50.
- **Ours (P13):** 3064856 +0.9% to +2.9% and 3090701 -0.6% to +1.3% on 3-10 Jan (Reyhan's -6% -> -2%); 11-15 Jan -1.3% to -2.8%.
- **P20: 117 pairs, all within ±8.6%** (6488364 -8.6% on 16-18 Dec; the rest within ±3.5%). The comps held.
- **Ours (P20): 3-6 Jan +12.8%, 4-7 Jan +14.4%, 5-8 Jan +16.6%**; 16-19 Dec +7.4%; 17-19 Dec -3.2%; 26 Dec -0.4%; 18-28 Jan ±0.3%.

**Rows written:**
- **2,608 rows** appended to `data/snapshots/2026-12-16/comps.csv` under `flock` on `.comps.csv.lock` (another agent had copied the file forward from 15 Dec; I only appended; 147,121 lines now):
  - kept comps: P13 297 (11 x 27), P20 288 (12 x 24); ours `P13:ours` 54, `P20:ours` 24;
  - wider sample `P13:wide` 1,006, `P20:wide` 937;
  - `P20:ours-paid` 2 (8-16 Jan and 31 Jan-7 Feb; all-in per night from Smoobu amounts, no guest fields or ids).
- **60 rows** appended to `channel_checks.csv` under `.channel_checks.csv.lock` (our Airbnb displayed prices).
- Filter `source` on "comp-west" and "checked 2026-12-16". "adults 4" is the search parameter, not a reservation guest count.

**Recompute check:** `snapshot.load('2026-12-16')` + `positioning.comp_summary` (filtered to each stay) gives the same results as the tables:

| Listing, stay | Ours | n | Comp median | Percentile | vs median |
|---|---|---|---|---|---|
| P13 3064856, 3-6 Jan | £180.33 | 9 | 177.33 | P56 | +1.7% |
| P13 3064856, 10-13 Jan | £175.33 | 9 | 174.33 | P56 | +0.6% |
| P20, 3-6 Jan | £231.33 | 10 | 286.33 | P20 | -19.2% |
| P20, 5-7 Jan | £263.00 | 7 | 264.00 | P43 | -0.4% |
| P20, 16-18 Dec | £302.50 | 4 | 279.25 | P50 | +8.3% |
| P20, 8-16 Jan, paid all-in | £161.23 | 9 | 253.50 | P11 | -36.4% |

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-16 07:08-07:14Z)
- **Platform:** Airbnb. **Check date:** 2026-12-16. Search box centres: P13 51.50882, -0.23425; P20 51.49601, -0.01586. Per-stay check times are in `source`.
- A blank cell means the comp was not returned for that stay (booked, min stay, or only offered for other dates). Cleaning is INCLUDED in every cell.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 31 Dec-2 Jan | 3 Jan-5 Jan | 3 Jan-6 Jan | 3 Jan-8 Jan | 4 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 10 Jan-12 Jan | 10 Jan-13 Jan | 11 Jan-13 Jan | 11 Jan-14 Jan | 12 Jan-14 Jan | 12 Jan-15 Jan | 13 Jan-15 Jan | 14 Jan-16 Jan | 14 Jan-17 Jan | 15 Jan-17 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (129) | Patio; Superhost; since 10 Dec (replaced 1761224847419174970, sleeps 4); kept 16 Dec |  |  |  |  | 347.67 | 325 |  | 347.67 |  | 347.67 |  | 347.67 | 347.67 | 347.67 | 347.67 |  | 347.67 |  | 347.67 |  | 347.67 |  |  | 347.67 |  | 347.67 | 347.67 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | Paid parking; free cancellation; Guest favourite text back on page 16 Dec |  | 207 |  | 244 | 235.67 | 229 | 244 | 235.67 | 244 | 235.67 | 244 | 235.67 | 235.67 | 235.67 | 235.67 | 244 | 235.67 | 244 | 235.67 | 244 | 235.67 | 244 | 244 | 235.67 | 244 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | Free parking; garden; free cancellation; Guest favourite flag not on page 14-16 Dec |  |  | 387 |  | 169.67 | 155.8 |  | 169.67 |  | 169.67 |  | 176.33 |  | 183 | 176.33 |  | 169.67 |  | 169.67 |  | 169.67 |  |  |  |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden; CUT 17-26% on every January stay 16 Dec |  |  |  | 202.5 | 177.33 | 156.4 | 203.5 | 177.33 | 201.5 | 176 | 200 | 175 | 175 | 175 | 174.67 | 199.5 | 174.33 | 199 | 174 | 199 | 176 | 202 | 207 | 181.67 | 207.5 | 184.67 | 188 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (54) | Superhost; 2 bath |  |  |  |  | 176.33 | 163 | 197.5 | 178.67 | 196 | 180 | 200 | 184 | 189.33 | 180.67 | 172 | 179 | 163 | 184 | 168.67 | 190 |  |  |  |  |  | 204.67 | 201.67 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  |  | 152.5 | 141.67 | 133 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 151.67 | 161.67 | 161.67 | 151.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 164 | 156.67 | 175 |  | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | none listed |  |  |  | 233.5 | 208.67 | 188.4 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 | 208.67 | 208.67 | 208.67 | 208.67 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5.0 (10) | Lift; skyline view | 447 |  |  |  | 444.67 | 433.2 | 459 | 444.67 | 459 | 444.67 | 459 | 450.67 | 456.67 | 456.67 | 450.67 | 459 | 444.67 | 459 | 444.67 | 459 | 444.67 | 459 | 454.5 | 438.67 | 450 | 430.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (84) | Paid parking; 4.61 (84) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5.0 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation | 355 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 254.33 | 254.33 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | Paid parking; garden |  |  |  | 152.5 | 141.67 | 133 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 151.67 | 161.67 | 161.67 | 151.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 167.5 | 161.67 | 182.5 |  | 161.67 |
| **Comp median (n)** | | | 4.75 (16) | | **401.00** (2) | **207.00** (1) | **387.00** (1) | **202.50** (5) | **177.33** (9) | **163.00** (9) | **203.50** (7) | **178.67** (9) | **201.50** (7) | **180.00** (9) | **200.00** (7) | **184.00** (9) | **199.00** (8) | **183.00** (9) | **176.33** (9) | **199.50** (7) | **174.33** (9) | **199.00** (7) | **174.00** (9) | **199.00** (7) | **192.33** (8) | **217.75** (6) | **220.25** (6) | **208.67** (7) | **220.50** (6) | **235.67** (7) | **208.67** (9) |
| Wider 2-bed sample median (n) | | | | | 291.00 (19) | 251.00 (23) | 394.00 (14) | 228.00 (43) | 207.00 (42) | 183.60 (40) | 216.25 (48) | 202.00 (43) | 216.50 (41) | 203.67 (37) | 210.25 (40) | 204.67 (41) | 209.00 (46) | 205.33 (51) | 195.50 (46) | 199.50 (43) | 193.00 (47) | 194.00 (44) | 184.00 (43) | 204.00 (43) | 203.33 (46) | 214.25 (44) | 226.00 (45) | 208.00 (45) | 240.75 (48) | 221.33 (46) | 210.33 (47) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.42 (12)** | | 6 | | | not returned | not returned | not returned | **205.50** (strike £457 -> £411) | **181.33** | **169.00** (strike £923 -> £845) | **207.00** | **181.67** (strike £615 -> £545) | **207.00** | **182.00** (strike £616 -> £546) | **207.00** | **180.33** | **179.00** (strike £605 -> £537) | **176.00** | **175.00** (strike £591 -> £525) | **199.50** (strike £443 -> £399) | **176.00** (strike £595 -> £528) | **202.50** (strike £450 -> £405) | **178.33** | **205.00** | **187.67** | **217.00** | **227.50** | **202.33** | not returned | **206.00** | **206.67** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | | not returned | not returned | not returned | **205.00** (strike £456 -> £410) | **180.33** (strike £610 -> £541) | **168.20** (strike £918 -> £841) | **206.50** (strike £459 -> £413) | **181.00** | **206.00** | **181.33** (strike £613 -> £544) | **206.00** (strike £458 -> £412) | **179.67** | **178.33** (strike £602 -> £535) | **175.00** (strike £591 -> £525) | **174.33** | **199.00** (strike £441 -> £398) | **175.33** (strike £592 -> £526) | **202.00** | **177.67** (strike £600 -> £533) | **204.00** (strike £454 -> £408) | **186.67** (strike £606 -> £560) | **216.00** | **231.50** | **208.00** | not returned | **215.33** | **216.33** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 16 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-19 Dec | 18 Dec-20 Dec | 22 Dec-24 Dec | 26 Dec-27 Dec | 3 Jan-5 Jan | 3 Jan-6 Jan | 3 Jan-8 Jan | 4 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-8 Jan | 8 Jan-11 Jan | 8 Jan-16 Jan | 11 Jan-14 Jan | 13 Jan-16 Jan | 15 Jan-17 Jan | 16 Jan-19 Jan | 18 Jan-21 Jan | 21 Jan-24 Jan | 25 Jan-28 Jan | 31 Jan-7 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Guest favourite |  | 281 |  |  |  |  |  | 281 | 277.8 |  | 281 |  | 281 |  | 281 | 253.5 | 281 | 281 |  | 281 | 281 | 281 | 281 | 254 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (25) | Terrace; free parking; Guest favourite (flag on page 15-16 Dec); free cancellation |  |  |  |  |  |  | 288.5 | 257.67 | 233 | 288.5 | 257.67 | 288.5 | 257.67 | 288.5 | 257.67 | 199.62 | 257.67 | 257.67 | 288.5 | 257.67 | 257.67 | 257.67 | 257.67 | 202.86 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  |  |  |  |  | 304.5 | 294.67 | 286.6 | 304.5 | 294.67 | 304.5 | 294.67 | 304.5 | 294.67 | 282 | 294.67 | 294.67 | 304.5 | 294.67 | 294.67 | 294.67 | 294.67 | 322.29 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | Lift; 2 bath |  |  |  |  |  |  |  | 291.67 | 271.6 |  | 290 |  | 286.33 |  | 274 |  | 274.67 |  |  |  |  |  |  | 311 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  | 382.67 |  |  |  |  |  | 382.67 | 378.6 |  | 382.67 |  | 382.67 |  | 382.67 | 339.12 | 382.67 | 382.67 |  | 382.67 | 382.67 | 382.67 | 382.67 | 339.71 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking | 244.5 |  |  |  | 244.5 |  |  |  |  | 247 | 227 | 247 | 227 | 247 | 227 |  | 227 |  |  |  | 227 | 227 | 227 | 233.57 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  |  |  |  |  | 333.33 | 327.8 |  | 333.33 |  | 333.33 |  | 333.33 | 292.75 | 333.33 | 333.33 |  | 333.33 | 333.33 | 333.33 | 333.33 | 293.43 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | Lift/paid parking/balcony | 314 |  |  |  |  |  |  |  |  |  |  |  |  |  | 208 |  | 200.33 |  |  |  | 211.67 | 223.33 |  | 201.14 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | Lift/Thames view; Superhost; free cancellation |  |  |  |  | 188 |  | 188 | 174.67 | 164 | 188 | 174.67 | 188 | 174.67 | 188 | 174.67 | 151.25 | 174.67 | 174 | 187.5 | 170.33 | 171.67 | 180.33 | 178.67 |  |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | Paid parking; townhouse | 227 |  |  |  |  |  | 264 | 250 | 238.4 | 264 | 250 | 264 | 250 | 264 | 250 | 221 | 250 | 250 | 264 | 250 | 250 | 250 | 250 | 222.43 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Guest favourite | 326 | 309 | 330.5 | 335 | 390 |  | 322.5 | 298.33 | 279 | 310 | 290 | 310 | 290 | 310 | 315 | 277.5 | 290 | 298.33 | 335 | 306.67 | 290 | 306.67 | 290 | 277.86 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | Lift/balcony/paid parking; since 11 Dec (replaces 1684834789445533643, still not returned 16 Dec) |  |  |  |  |  |  | 231.5 | 229 | 223 | 231.5 | 229 | 231.5 | 229 | 231.5 | 233 | 202.88 | 233 | 231.67 | 231.5 | 229 | 229 | 229 | 229 | 200.57 |
| **Comp median (n)** | | | 4.80 (18.5) | | **279.25** (4) | **309.00** (3) | **330.50** (1) | **335.00** (1) | **244.50** (3) | - (0) | **276.25** (6) | **286.33** (10) | **274.70** (10) | **264.00** (7) | **281.00** (11) | **264.00** (7) | **281.00** (11) | **264.00** (7) | **265.83** (12) | **253.50** (9) | **266.17** (12) | **281.00** (9) | **276.25** (6) | **281.00** (9) | **257.67** (11) | **257.67** (11) | **269.33** (10) | **254.00** (11) |
| Wider 2-bed sample median (n) | | | | | 273.75 (36) | 283.67 (38) | 291.00 (37) | 362.50 (24) | 372.50 (40) | 451.00 (14) | 264.00 (47) | 237.00 (47) | 223.50 (48) | 240.50 (42) | 221.67 (47) | 247.00 (42) | 230.17 (52) | 252.00 (44) | 239.33 (55) | 205.62 (52) | 216.00 (47) | 250.00 (45) | 292.75 (48) | 250.33 (48) | 233.17 (44) | 237.00 (53) | 230.17 (48) | 218.14 (47) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5.0 (4)** | | 6 | | | **302.50** (strike £685 -> £605) | **290.33** (strike £998 -> £871) | **304.50** (strike £690 -> £609) | not returned | not returned | **545.00** (strike £615 -> £545) | not returned | **231.33** (strike £789 -> £694) | **212.00** (strike £1,221 -> £1,060) | not returned | **235.33** | **263.00** | **236.00** (strike £807 -> £708) | **258.50** | not returned | not returned | not returned | not returned | not returned | **238.33** (strike £814 -> £715) | **242.00** (strike £825 -> £726) | **254.00** (strike £853 -> £762) | **245.67** (strike £893 -> £737) | not returned |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### Overrides live today (`get_listing_date_overrides` 3064856)
- **Reyhan's 13 Dec -6% is now -2% on 3-7 Jan and 10-14 Jan, min 2** (edited 15 Dec 23:53:14Z / 23:53:18Z, copied to 3090701). So the -6% is NOT still on; -2% is.
- Unchanged: 16 Dec -5% min 3; 17-18 Dec min 2; 19-21 Dec +5%; 22-26 Dec -2%; 27 Dec-1 Jan -3%; 2, 8-9 and 15-31 Jan -5% (Reyhan 9 Dec); 1-28 Feb -5%.
- Effect: 3064856 3-13 Jan +3.1% to +4.6% in PriceLabs (consistent with 0.98/0.94 = +4.3%); 3090701 only +1.2% to +2.4%. `reason` 3090701 3 Jan: base 270, seasonality -14% -> 232, demand -7% -> 214, **OBA -19%** -> 173, DSO -2% -> **169**. Yesterday's 167 at -6% implies about 178 before the DSO, so its demand/OBA steps took back about 2.6%.
- 14 Jan 3064856 -2.3% (173 -> 169) with the DSO up; breakdown not pulled.

### Sold 15 Dec-2 Jan: where it sits (no action)
| Stay | Status | Kept comps median (n) | Wider 2-bed median (n) | PL market P50 (occ) |
|---|---|---|---|---|
| 18-20 Dec (Fri-Sun default) | sold (3090701 booked, 3064856 linked block) | 401.00 (2: lift/view comps) | 291.00 (19) | 241.5 (65%) |
| 22-24 Dec (Tue-Thu default) | sold (Booking.com 22-27 Dec) | 207.00 (1) | 251.00 (23) | 253.0 (58%) |
| 31 Dec-2 Jan | sold (Airbnb 27 Dec-3 Jan) | 387.00 (1) | 394.00 (14) | 283.5 (59%) |

- **Supported: 0% (sold).**

### January 3-14 Jan: percentile vs like-for-like comps (Airbnb all-in, checked 07:10-07:14Z)
| Stay | 3064856 (yday) | 3090701 (yday) | Comp median (n) | 3064856 pctl / vs med / vs line (x0.85) | 3090701 pctl / vs med / vs line (x0.868) |
|---|---|---|---|---|---|
| 3-6 Jan | 180.33 (176.00) | 181.33 (179.33) | 177.33 (9) | **P56 / +1.7% / +19.6%** | P56 / +2.3% / +17.8% |
| 4-7 Jan | 181.00 (176.00) | 181.67 (179.67) | 178.67 (9) | P56 / +1.3% / +19.2% | P56 / +1.7% / +17.1% |
| 5-8 Jan | 181.33 (176.33) | 182.00 (179.67) | 180.00 (9) | P56 / +0.7% / +18.5% | P56 / +1.1% / +16.5% |
| 6-9 Jan | 179.67 (176.67) | 180.33 (180.00) | 184.00 (9) | P44 / -2.4% / +14.9% | P44 / -2.0% / +12.9% |
| **7-10 Jan** | 178.33 (176.67) | 179.00 (180.00) | 199.00 (8) | **P38 / -10.4% / +5.4%** | P38 / -10.1% / +3.6% |
| 8-11 Jan | 175.00 (173.33) | 176.00 (177.00) | 183.00 (9) | P22 / -4.4% / +12.5% | P33 / -3.8% / +10.8% |
| 9-12 Jan | 174.33 (171.00) | 175.00 (174.33) | 176.33 (9) | P33 / -1.1% / +16.3% | P44 / -0.8% / +14.3% |
| 10-13 Jan | 175.33 (170.33) | 176.00 (173.67) | 174.33 (9) | P56 / +0.6% / +18.3% | P56 / +1.0% / +16.3% |
| 11-14 Jan | 177.67 (180.00) | 178.33 (183.33) | 174.00 (9) | P56 / +2.1% / +20.1% | P56 / +2.5% / +18.1% |
| 12-15 Jan | 186.67 (192.00) | 187.67 (191.33) | 192.33 (8) | P50 / -2.9% / +14.2% | P50 / -2.4% / +12.4% |
| 3-8 Jan (5 n) | 168.20 (163.40) | 169.00 (167.00) | 163.00 (9) | P56 / +3.2% / +21.4% | P56 / +3.7% / +19.4% |
| 2-night, NEW (min 2): 3-5 / 4-6 / 5-7 / 6-8 Jan | 205.00 / 206.50 / 206.00 / 206.00 | 205.50 / 207.00 / 207.00 / 207.00 | 202.50 (5) / 203.50 (7) / 201.50 (7) / 200.00 (7) | P57-P60 / +1.2% to +3.0% | P57-P60 / +1.5% to +3.5% |
| 2-night: 10-12 / 11-13 / 12-14 / 13-15 / 14-16 Jan | 199.00 / 202.00 / 204.00 / 216.00 / 231.50 | 199.50 / 202.50 / 205.00 / 217.00 / 227.50 | 199.50 (7) / 199.00 (7) / 199.00 (7) / 217.75 (6) / 220.25 (6) | P43 / P57 / P57 / P50 / P50; -0.8% to +5.1% | P43-P57; -0.3% to +3.3% |
| **15-17 Jan (30-day default)** | not returned (15 Jan min 3) | not returned | 220.50 (6) | PL 178.5 / 168.5 vs mkt P50 205.0 (14%) | |
| 14-17 / 21-24 / 28-31 Jan | 208.00 / 215.33 / 216.33 | 202.33 / 206.00 / 206.67 | 208.67 (7) / 235.67 (7) / 208.67 (9) | P43 -0.3% / P43 -8.6% / P56 +3.7% | P43 -3.0% / P29 -12.6% / P44 -1.0% |

- **Market percentiles (PriceLabs only, 2 BR n=113):** both twins are **P25-P50 on every 3-17 Jan night** (3064856 160-179 vs P25 150-164, P50 196-208; market occupancy 11-24%). 10 Jan 3064856 160 is now just above P25 158 (yesterday below).
- **Twin gap:** 3090701 is £0.50-£1.00/n dearer on 3-15 Jan on Airbnb (0.3-0.6%); 3064856 is dearer from 14 Jan. They still differ, as policy `listing_facts.P13.twin_listings` requires, but the January gap is now very small.
- **Reading the median move carefully:** 8 of 9 comps did not move; one comp cut 23% and the median fell from 208.67 to 177.33. On the other 8 alone, the 3-6 Jan median is 192.50 and 3064856 would sit at -6.3%.
- **Supported: hold today's level (0%); range 0% to +2% (removing Reyhan's remaining -2% on 3-7 / 10-14 Jan is "confirm or revert").** Hold 8-9 Jan and 15-31 Jan at 0%.
  - At +2% (estimate, room part scaled): 3064856 3-6 Jan £182.99 (P56, +3.2%); 7-10 Jan £180.95 (P38, -9.1%); 10-13 Jan £177.89 (P56, +2.0%).
  - `recommend` (63% vs 36%, q -0.15) says "raise +10%". I do not follow it: the +27 pt lead is December, January market occupancy is 11-24%, and both twins already sit at P44-P60 on most January stays.
- **One-line reason:** after Reyhan's -6% -> -2% both twins are at P56 and within ±3% of the like-for-like median on 3-6 and 10-14 Jan (7-10 Jan is the exception at -10%, P38), and 3064856's rating fell to 4.21, so the evidence no longer supports the +6.4% proposed yesterday; it supports holding.

### a-p13-base-0312 (base 270 vs PriceLabs recommended 250): keep 270, sixth day
- At base 250 (x0.926), 3064856 would be: 3-6 Jan **£170.68 (P33, -3.8%)**; 7-10 Jan £168.83 (P25, -15.2%, line -0.2%); 10-13 Jan £166.05 (P33, -4.8%); 11-14 Jan £168.21 (P22, -3.3%).
- **Not supported.** One-line reason: the cut would drop both twins from P56 to P22-P33 in January when 8 of 9 comps held their prices, so it gives away price without comp support (the only comp that fell is one 4.27-rated garden flat).

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 4 reviews; Airbnb capacity 6)

**Overrides live today** (`get_listing_date_overrides`):
- **16-17 Dec: no price override, min 2** (Reyhan 15 Dec 23:50:58Z; the 16 Dec -5% and 17 Dec +5% are gone). 18 Dec +5% min 2. 19-20 Dec 0% min 3 (booked).
- 21-25 Dec -5% (booked). **26 Dec +100%, min 1.** 27-31 Dec min 5-6 (booked).
- 1-2 Jan -5% (booked). **3-4 Jan -6%, min 3 (Reyhan 13 Dec), still on.** **5-7 Jan: -6% removed, min 2 (Reyhan 15 Dec).** 8-9 Jan -5% and 10-14 Jan -6% (now booked).
- 15-27 and 31 Jan -5% (Reyhan 9 Dec), still on. **28-30 Jan: -5% removed, min 2 (Reyhan 15 Dec).** 1-28 Feb -2%, min 4.
- Last refresh 15 Dec 23:52:11Z.

**Why January rose +14% to +23% overnight (3 Jan 196 -> 225): mostly the engine.** `reason` 3 Jan: base 330, seasonality -19% -> 267, demand -10% -> 239, **OBA +0%** (was -15% on 15 Dec) -> 239, DSO -6% -> **225**. The 8-16 Jan booking lifted the listing's occupancy, so the occupancy-based adjustment went from -15% to 0%; this is also why booked 8-14 Jan nights rose 10-17%. On 5-7 Jan the removal of Reyhan's -6% adds about +6.4% on top (+21% to +23%). The OBA reading is inferred from the two breakdowns (15 and 16 Dec), and it will step back down if occupancy changes.

| Stay | Ours today (yday) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **16-18 Dec (asked; same-day)** | **302.50** (not returned) | **279.25 (4)** | **P50 / +8.3%** | +27.4% | P64 (36, 273.75) | 267.5 vs 215.5 (41%) |
| 16-19 Dec | 290.33 (270.33) | 309.00 (3) | P33 / -6.0% | +10.5% | P53 | 282.7 vs 217.7 (42%) |
| 17-19 Dec | 304.50 (314.50) | 330.50 (1) | P0 / -7.9% | +8.4% | P54 | 299.5 vs 220.0 (43%) |
| 18-20 Dec (Fri-Sun default) | not returned (19 Dec booked) | 335.00 (1) | comps only | | (24, 362.50) | |
| 22-24 Dec (Tue-Thu default) | not returned (booked) | 244.50 (3) | comps only | | (40, 372.50) | |
| **26 Dec (1 n)** | **545.00** (547.00) | **none returned (0)** | n=0 | | **P57** (14, **451.00**) | 516 vs 238 (44%) |
| **3-6 Jan** | **231.33** (205.00) | 286.33 (10) | **P20 / -19.2%** | **-5.0%** | P43 (47, 237.00) | 236.7 vs 187.7 (23%) |
| 4-7 Jan | 235.33 (205.67) | 281.00 (11) | P27 / -16.3% | -1.5% | P60 | 242.0 vs 184.3 (20%) |
| 5-8 Jan | 236.00 (202.33) | 281.00 (11) | P27 / -16.0% | -1.2% | P54 | 243.0 vs 185.0 (18%) |
| **5-7 Jan (2 n, NEW min 2)** | **263.00** | 264.00 (7) | **P43 / -0.4%** | +17.2% | P60 | 245.5 vs 184.0 (19%) |
| 6-8 Jan (2 n) | 258.50 | 264.00 (7) | P43 / -2.1% | +15.2% | P52 | 239.5 vs 185.5 (17%) |
| 3-8 Jan (5 n) | 212.00 | 274.70 (10) | P10 / -22.8% | -9.2% | P38 | 237.8 vs 186.8 (21%) |
| 3-5 / 4-6 Jan (2 n) | not returned (3-4 Jan min 3) | 276.25 (6) / 264.00 (7) | comps only | | | |
| **8-16 Jan (NEW Airbnb booking, made 15 Dec)** | **paid £161.23 all-in** (room £1,139.84 = £142.48/n + £150 cleaning) | **253.50 (9)**, range 151.25-339.12 | **P11 / -36.4%** | **-25.2%** | **P27** (52, 205.62) | 220.5 vs 187.0 (15%) |
| 15-17 Jan (30-day default) | not returned (15 Jan booked) | 276.25 (6) | comps only | | (48, 292.75) | |
| 16-19 Jan | 238.33 | 281.00 (9) | P22 / -15.2% | -0.2% | P44 | 209.0 vs 189.3 (16%) |
| 18-21 Jan | 242.00 (242.00) | 257.67 (11) | P36 / -6.1% | +10.5% | P57 | 213.3 vs 187.7 (15%) |
| 21-24 Jan | 254.00 (254.67) | 257.67 (11) | P45 / -1.4% | +16.0% | P60 | 226.7 vs 192.7 (16%) |
| 25-28 Jan | 245.67 (245.00) | 269.33 (10) | P30 / -8.8% | +7.3% | P60 | 217.3 vs 187.7 (12%) |
| 31 Jan-7 Feb (booked 8 Dec) | paid £160.77 all-in | 254.00 (11) | P0 / -36.7% | -25.5% | | 218.4 vs 196.4 (8%) |

- PriceLabs-only market percentiles (2 BR n=148, but the daily set mixes 1-3 BR): 3-7 Jan 225-250 is **P50-P75** (5 Jan 250 is P75-P90); 16-17 Jan P50-P75; 16-18 Dec P75-P90; 26 Dec above P90.
- `recommend` (lead +34 pts, tool quality +0.078) says "raise +17.8%" everywhere. I use the x0.85 line because 4 reviews prove little.

### January 3-7 Jan after today's +14/+23%: supported. Further +6.4% on 3-4 Jan only (revert Reyhan's -6%), 0% on 5-7 Jan
- **Today:** 3-night stays 3-6 / 4-7 / 5-8 Jan are **P20-P27, -16% to -19% vs median, and 1.2-5.0% under the x0.85 line** (yesterday P9-P10, -27% to -29%, 13.9-16.3% under). The new 2-night stays 5-7 / 6-8 Jan are **P43, -0.4% / -2.1%**. The comps did not move.
- Yesterday's supported +15% on 3-9 Jan has happened (by the engine OBA step plus Reyhan's 5-7 Jan revert), and the evidence still holds it up: no stay is above the median.
- **Supported: +6.4% on 3-4 Jan (revert Reyhan's remaining -6%; confirm or revert), range 0% to +10%; 0% on 5-7 Jan.** Estimates (room part scaled): 3-6 Jan **£238.85 (P20, -16.6%, line -1.9%)**; 4-7 Jan £239.17 (P27, -14.9%, line +0.1%); 3-8 Jan £216.51 (P10, -21.2%, line -7.3%).
- Caveat: about 15 points of today's rise is the OBA step, which depends on listing occupancy and can step down again without anyone editing.
- **One-line reason:** comps held (all within ±8.6%) and even after today's rise the 3-night January stays sit at P20-P27 and up to 5% under a review-discounted line; the 2-night stays are already at the median, so only 3-4 Jan has room.

### NEW 8-16 Jan Airbnb stay (£142.48/n room + £150 cleaning): sold at P11 of like-for-like comps
- All-in £161.23/n is **P11 of 9 comps, -36.4% vs the median £253.50**, £9.98 above the cheapest (1516006875488990547, Thames view, £151.25) and **25.2% under the x0.85 line**. In the wider 2-bed sample it is **P27** (n=52, median £205.62).
- Room alone (£142.48/n) is **below PriceLabs market P25 on every night** (P25 152-158, P50 182-193; market occupancy 13-17%).
- What the comps would have supported: PriceLabs at booking time (£1,571) less the policy weekly -15% plus cleaning is £185.67/n all-in (**P11, -26.8%**); today's PriceLabs total x0.85 would be £206.17/n (**P33, -18.7%, line -4.3%**). Paid 0.726x vs 0.85x expected; today's ≤28-day 3-5-night Airbnb factor is 0.765. The rest of the gap is a-airbnb-rules (hidden Airbnb layers), NOT CHECKED here.
- **Supported: no change (booked).** One-line reason: the stay was sold below all but one comp because of the Airbnb discount stack and the -5/-6% January DSOs on those nights, not because comps were cheap (they held).

### 16-18 Dec, 26 Dec
- **16-18 Dec (today, same-day):** £302.50, **P50 of 4, +8.3% vs £279.25**, 27% over the line. Reyhan removed the 16 Dec -5% and set min 2, so the stay is now bookable (it was not returned yesterday). **Supported: 0% (hold).** One-line reason: we are at the median of a thin 4-comp set on the night itself; the 3-night 16-19 Dec is P33 (-6.0%, n=3), so there is no case to cut either.
- **26 Dec (518 -> 516, +100% DSO, min 1):** Airbnb £545. Like-for-like comps **n=0 (12th day)**; wider one-night 2-bed sample **P57** (n=14, median £451.00, was £395.00 with n=13). **Supported: hold (0%), range -5% to 0%, low confidence.** The +100% itself stays confirm or revert.

### 16-31 Jan: +5% on 16-27 Jan and 31 Jan (revert the 9 Dec -5%), unchanged
- 16-19 Jan P22 (-15.2%, line -0.2%); 18-21 Jan P36 (-6.1%); 21-24 Jan P45 (-1.4%); 25-28 Jan P30 (-8.8%). At +5%: 16-19 Jan £247.75 (P22, -11.8%); 18-21 Jan £251.60 (P45, -2.4%); 21-24 Jan £264.20 (P55, +2.5%); 25-28 Jan £255.45 (P40, -5.2%). Reyhan already removed it on 28-30 Jan.
- **One-line reason:** comps flat, and every late-January stay is at or under the median.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); all 60 nights 17 Dec-14 Feb `Blocked`. No logged edit 15-16 Dec. Last push 16 Dec 00:11:37Z.
- PriceLabs `price` 15 -> 16 Dec: range **-9.8% to +2.5%**; moves of 4% or more: **31 Dec 234 -> 211 (-9.8%)**, **15 Jan 157 -> 143 (-8.9%)**.
- **Percentile, PriceLabs only** (Nearby Listings 1 BR, n=211, median 195; market P50 moved at most 1.8%):

  | Date | Price (15 Dec) | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 18 Dec | 123 (124) | 158 / 191 (243 / 276) | below P25 | -36% | 56% |
  | 24 Dec | 130 (132) | 163 / 199 (246 / 294) | below P25 | -35% | 40% |
  | 26 Dec | 144 (146) | 171 / 207 (251 / 299) | below P25 | -30% | 46% |
  | 27 Dec | 174 (175) | 172 / 213 (257 / 303) | P25-P50 | -18% | 49% |
  | 29 Dec | 208 (209) | 178 / 231 (267 / 342) | P25-P50 | -10% | 71% |
  | 31 Dec | 211 (234) | 180 / 222 (268 / 346) | P25-P50 | -5% | 70% |
  | 1 Jan | 204 (204) | 171 / 201 (238 / 302) | P50-P75 | +1% | 61% |
  | 2 Jan | 200 (200) | 158 / 185 (222 / 266) | P50-P75 | +8% | 44% |
  | 8 Jan | 140 (140) | 142 / 174 (214 / 263) | below P25 | -20% | 16% |
  | 10 Jan | 134 (133) | 139 / 168 (214 / 248) | below P25 | -20% | 14% |
  | 15 Jan | 143 (157) | 140 / 175 (216 / 256) | P25-P50 | -18% | 14% |
  | 7 Feb | 165 (161) | 142 / 168 (220 / 260) | P25-P50 | -2% | 17% |
  | 9 Feb | 162 (159) | 142 / 172 (218 / 260) | P25-P50 | -6% | 17% |
- **Supported: none (0%).** One-line reason: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); the PriceLabs Channex calendar shows the nights open, so the block is on the channel side. Last push **15 Dec 18:59:55Z** (third day with a daytime push); **`get_user_logs` 15-16 Dec: 0 entries**, so no logged edit explains it (engine or manual refresh is an inference).
- PriceLabs `price` 15 -> 16 Dec: range **-11.9% to +15.0%**: **30 Dec 548 -> 483 (-11.9%)**, 28 Dec 440 -> 465 (+5.7%), 14 Jan -4.9%, 13 Feb 301 -> 346 (+15.0%, 60-day edge).
- **Percentile, PriceLabs only, NOT like-for-like** (all bedroom counts; market P50 moved at most 1.6%):

  | Date | Price (15 Dec) | All-bedroom P25 / P50 (P75 / P90) | Band | vs P50 | Market occ | vs 3 BR P50 465 (n=28, not date-specific) |
  |---|---|---|---|---|---|---|
  | 18 Dec | 249 (256) | 197 / 261 (335 / 406) | P25-P50 | -5% | 60% | -46% (below 3 BR P25 361) |
  | 24 Dec | 274 (284) | 208 / 280 (347 / 461) | P25-P50 | -2% | 49% | -41% |
  | 26 Dec | 336 (349) | 246 / 307 (406 / 495) | P50-P75 | +9% | 61% | -28% (below P25) |
  | 27 Dec | 409 (425) | 243 / 317 (407 / 507) | P75-P90 | +29% | 64% | -12% (P25-P50) |
  | 29 Dec | 464 (468) | 264 / 343 (421 / 524) | P75-P90 | +35% | 70% | 0% (P25-P50) |
  | 31 Dec | 532 (547) | 255 / 324 (415 / 514) | above P90 | +64% | 74% | +14% (P50-P75) |
  | 1 Jan | 458 (470) | 232 / 287 (355 / 453) | above P90 | +60% | 61% | -2% (P25-P50) |
  | 2 Jan | 435 (445) | 201 / 249 (301 / 365) | above P90 | +75% | 50% | -6% |
  | 8 Jan | 268 (269) | 157 / 196 (246 / 294) | P75-P90 | +37% | 28% | -42% |
  | 10 Jan | 237 (233) | 142 / 178 (227 / 290) | P75-P90 | +33% | 21% | -49% |
  | 15 Jan | 293 (294) | 160 / 199 (245 / 306) | P75-P90 | +47% | 30% | -37% |
  | 7 Feb | 305 (304) | 160 / 199 (251 / 322) | P75-P90 | +53% | 23% | -34% |
  | 9 Feb | 277 (276) | 162 / 194 (245 / 295) | P75-P90 | +43% | 21% | -40% |
- **Supported: none (0%).** One-line reason: intentional block; the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (`id_map.json`: no listing). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Booking.com: NOT CHECKED** (AWS WAF since 10 Dec; not tried, not bypassed): Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **Thin like-for-like sets:** n=0 on P20 26 Dec (12th day); n=1 on P20 17-19 / 18-20 Dec and P13 22-24 Dec / 31 Dec-2 Jan; n=2 on P13 18-20 Dec; n=3-4 on P20 16-19 Dec, 16-18 Dec, 22-24 Dec.
3. **P13 January median is fragile:** one comp (1568189670839493789) cutting 23% moved it from 208.67 to 177.33; why that comp cut is NOT CHECKED.
4. **Not pulled with reason=true:** 3064856 (any date; its 14 Jan -2.3% is unexplained) and P20 5-7 Jan. The P20 OBA -15% -> 0% reading rests on the 15 and 16 Dec 3 Jan breakdowns only.
5. P20 8-16 Jan: why the stay paid 0.726x PriceLabs (vs 0.765 Airbnb factor on short stays today and 0.85 policy weekly) is NOT CHECKED (a-airbnb-rules).
6. **Comps not returned:** reading them as booked is an inference. Price-less page audit: 0 today; earlier days (before 15 Dec) were not audited.
7. P20 Airbnb capacity 6 vs 4 in policy (28th day); who changed it NOT CHECKED. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
8. Supported-move figures are **estimates** that scale the room part of today's Airbnb total per night.
9. P02 and P03 percentiles are PriceLabs only; P03's daily percentiles mix bedroom counts. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
