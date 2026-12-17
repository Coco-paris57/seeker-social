# Competitor positioning: WEST + HERTS (D = 2026-12-17)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything was read-only; I called no update, delete, accept, refresh or sync tool. PriceLabs: **9 read calls, strictly one per message**, all 200:
1. `get_user_logs` (listing, 16-17 Dec) for 3547481, 3064856, 3090701 and 2999946: **6 entries, all Reyhan, 16 Dec 21:42:20-21:43:13Z, from 2 different IP addresses** (the same evening wave as the 21:42-21:43Z pushes):
   - **P13 3064856 (copied to 3090701): 3-7 Jan and 10-14 Jan -2% -> -5%, min 2** (21:42:20Z / 21:42:30Z).
   - **P20 5-7 Jan: -5% added back, min 2** (21:43:13Z). Yesterday's evidence supported 0% on these nights.
   - P20 16-17 Dec: -5%, min 2 (21:43:05Z; same-day, now past).
   - Nothing for P02.
2. `get_listing_date_overrides` 3547481 (P20).
3. `get_listing_date_overrides` 3064856 (P13, January).
4. `get_neighbourhood_data` (detail) 3547481 (P20): 2 BR n=147, median 253. Market P50 moved at most 1.3% vs 16 Dec.
5. `get_neighbourhood_data` (detail) 3064856 (P13): 2 BR n=114, median 216. Market P50 moved at most 1.0%.
6. `get_neighbourhood_data` (detail) 2999946 (P02): 1 BR n=212, median 195. Market P50 moved at most 1.7%.
7. `get_neighbourhood_data` (detail) P03 Channex: 3 BR n=28, P25 362 / **P50 466** / P75 542 / P90 681. Market P50 moved at most 1.3%.
8. `get_listing_prices` reason=true, 3064856, 15 Jan.
9. `get_user_logs` P03 Channex, 16-17 Dec: **0 entries**.

**So both of Reyhan's 16 Dec 21:42-21:43Z edits cut prices the comps did not support:** P13 3-7 / 10-14 Jan went back from -2% to -5% and P20 5-7 Jan got its -5% back. This is the "5 Jan -5%" (P20) and part of today's P13 January fall. P13 3064856 15 Jan -6% (178 -> 168) is **not** an edit: its -5% DSO dates from 9 Dec; the `reason` breakdown today is base 270, seasonality -19% -> 219, demand +1% -> 221, **occupancy-based adjustment -20%** -> 177, DSO -5% -> **168** (PriceLabs `optimal_price` 205). Yesterday's 15 Jan breakdown was not pulled, so which step moved is NOT CHECKED. 3090701 15 Jan did not move (168).

**OTAs:**
- **Airbnb:** 28 listing pages (23 comps, our 3, retired 1684834789445533643 and 1761224847419174970) fetched **2026-12-17 07:06:26-07:07:08Z**, all HTTP 200.
  - Searches ran **07:07:47-07:13:22Z** with the same scripts, search boxes and 4-adult search parameter as 18 Nov-16 Dec; 0 failed requests. Two workers per area from both ends of the stay list; once every stay was covered I stopped those four processes (my own, by PID).
  - **Price-less page check: 0 of 955 search pages came back without prices, so 0 were re-fetched.** 11 pages had no listings at all; all 11 are past-the-end page cursors, not errors.
  - Today is Thursday, so the default stays are **18-20 Dec** (Fri-Sun), **22-24 Dec** (Tue-Thu) and **16-18 Jan** (30 days out).
  - P13 has 29 stays (adds 15-18 Jan and 16-18 Jan). P20 has 26 stays: adds **18-19 Dec** (the asked 18 Dec night), **3-7 Jan**, **24-27 Jan**, **28-31 Jan** and 16-18 Jan; 16-18 / 16-19 / 17-19 Dec are gone (past).
- **Booking.com: NOT CHECKED** (AWS WAF since 10 Dec; not tried, not bypassed).

**Method** (unchanged):
- Price = Airbnb total / nights after any offer shown. It **includes the £150 cleaning** and any Airbnb guest fee. Taxes are not shown separately.
- **Date-badge exclusion kept:** results Airbnb shows for other dates are dropped. Today that removed 28 P13 results (incl. kept comps 1201539290247676065 and 1598588327559113265 on 15-18 Jan) and 21 P20 results (incl. ours on 8-11 and 15-17 Jan, booked, and 757342335233586120 on 15-17 Jan).
- Quality line = comp median x (1 + `quality_premium`):
  - P13 3064856: 4.21 (14); `quality_premium(4.21, 4.75)` = **-0.15** (cap).
  - P13 3090701: 4.42 (12), q = **-0.132**.
  - P20: tool +0.078 (5.0 vs 4.805); my judgement line stays x0.85 (4 reviews).
- `recommend` inputs (kpi_pack 17 Dec, `pricelabs_occ_next_30_incl_blocks` / `market_occ_30`): **P13 60% vs 35% (+25 pts)**, **P20 70% vs 32% (+38 pts)**.
- Airbnb factor = (total - £150) / sum of PriceLabs `price`: **0.765-0.768** on stays up to 28 days out; 0.810 on the 5-night 3-8 Jan; 0.834-0.858 on 13-17 Jan; 0.900-0.902 from 15 Jan arrivals.

**Comp sets: same ids as 16 Dec, none replaced.** P13 11 ids incl. **18518346**; P20 12 incl. **813089760121939738**. 1684834789445533643 still not returned on any of 26 P20 stays (page live, 4.48 (21)); the replacement stays.

**Ratings** (listing pages 17 Dec): no rating or review-count change on any comp or on ours. Guest favourite text flipped on three pages (1436773605049626293 and 1205241472054931937 on, 1568001017881493647 off). Comp medians: P13 **4.75 / 16**, P20 **4.805 / 18.5**. Review gaps: 3090701 **-4**, 3064856 **-2**, P20 **-14.5**.

**P20 Airbnb capacity: still 6 (29th day)** (`personCapacity` 6 at 07:07Z vs max 4 in policy `listing_facts.P20`). Confirm or revert for Corentin. Numbers unaffected (4-adult searches; comps sleep 4-5).

**Same comps vs 16 Dec (Airbnb):**
- **P13: 189 pairs, max move 6.6%.** **1568189670839493789 did NOT undo its cut: 0.0% change on all 25 paired January stays** (3-6 Jan £177.33, 10-13 Jan £174.33 both days). **1411449348357673454 (Superhost, 4.74 (54)) rose +4.3% to +5.9% on every January stay** (3-6 Jan 176.33 -> 185.33). 1205241472054931937 -6.6% on 18-20 Dec. Everything else within ±3%; no comp appeared or vanished.
  - That one rise lifts the 3-6 Jan median from 177.33 to **185.33**. Without 1568189670839493789 the 3-6 Jan median of the other 8 is 197.00 (192.50 yesterday).
- **Ours (P13): both twins -0.6% to -3.5% on stays ending by 14 Jan, and -4.8% to -8.0% on stays ending 15-17 Jan** (Reyhan's -2% -> -5% plus the engine). **The twins are now priced identically on Airbnb on every 3-14 Jan stay** (e.g. 3-6 Jan £528 total each); they differ only from 14 Jan.
- **P20: 169 pairs, max move 5.8%** (6488364 -3.8% to -5.8% on 18-24 Jan and 31 Jan-7 Feb). 757342335233586120 disappeared on the four stays touching 13-19 Jan (booked, inferred); 1568001017881493647 reappeared on 22-24 Dec at £322.50.
- **Ours (P20): 3-8 Jan -1.2% to -3.8%** (Reyhan's 5-7 Jan -5%; 3-4 Jan unchanged at -6%); 16-28 Jan within ±0.5%; 26 Dec +0.4%.

**Rows written:**
- **2,876 rows** appended to `data/snapshots/2026-12-17/comps.csv` under `flock` on `.comps.csv.lock` (the file had already been copied forward from 16 Dec by another agent; I only appended; 157,199 lines now):
  - kept comps: P13 319 (11 x 29), P20 312 (12 x 26); ours `P13:ours` 58, `P20:ours` 26;
  - wider sample `P13:wide` 1,099, `P20:wide` 1,060;
  - `P20:ours-paid` 2 (8-16 Jan and 31 Jan-7 Feb; all-in per night from Smoobu amounts in the 17 Dec snapshot, no guest fields or ids).
- **62 rows** appended to `channel_checks.csv` under `.channel_checks.csv.lock` (our Airbnb displayed prices).
- Filter `source` on "comp-west" and "checked 2026-12-17". "adults 4" is the search parameter, not a reservation guest count.

**Recompute check:** `snapshot.load('2026-12-17')` + `positioning.comp_summary` (filtered to each stay) gives the same results as the tables:

| Listing, stay | Ours | n | Comp median | Percentile | vs median |
|---|---|---|---|---|---|
| P13 (both twins), 3-6 Jan | £176.00 | 9 | 185.33 | P33 | -5.0% |
| P13 (both twins), 10-13 Jan | £171.33 | 9 | 174.33 | P33 | -1.7% |
| P20, 3-6 Jan | £228.67 | 10 | 286.00 | P10 | -20.0% |
| P20, 5-7 Jan | £254.00 | 7 | 264.00 | P43 | -3.8% |
| P20, 16-19 Jan | £238.00 | 8 | 287.83 | P25 | -17.3% |

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-17 07:07-07:13Z)
- **Platform:** Airbnb. **Check date:** 2026-12-17. Search box centres: P13 51.50882, -0.23425; P20 51.49601, -0.01586. Per-stay check times are in `source`.
- A blank cell means the comp was not returned for that stay (booked, min stay, or only offered for other dates). Cleaning is INCLUDED in every cell.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 31 Dec-2 Jan | 3 Jan-5 Jan | 3 Jan-6 Jan | 3 Jan-8 Jan | 4 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 10 Jan-12 Jan | 10 Jan-13 Jan | 11 Jan-13 Jan | 11 Jan-14 Jan | 12 Jan-14 Jan | 12 Jan-15 Jan | 13 Jan-15 Jan | 14 Jan-16 Jan | 14 Jan-17 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-18 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (129) | Patio; Superhost; since 10 Dec (replaced 1761224847419174970, sleeps 4); kept 17 Dec |  |  |  |  | 347.67 | 325 |  | 347.67 |  | 347.67 |  | 347.67 | 347.67 | 347.67 | 347.67 |  | 347.67 |  | 347.67 |  | 347.67 |  |  | 347.67 |  | 347.67 |  | 347.67 | 347.67 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | Paid parking; free cancellation; Guest favourite text on page 16-17 Dec |  | 207 |  | 244 | 235.67 | 229 | 244 | 235.67 | 244 | 235.67 | 244 | 235.67 | 235.67 | 235.67 | 235.67 | 244 | 235.67 | 244 | 235.67 | 244 | 235.67 | 244 | 244 | 235.67 | 244 | 235.67 | 244 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | Free parking; garden; free cancellation; Guest favourite flag back on page 17 Dec |  |  | 386.5 |  | 169.67 | 155.8 |  | 169.67 |  | 169.67 |  | 176.33 |  | 183 | 176.33 |  | 169.67 |  | 169.67 |  | 169.67 |  |  |  |  | 183 |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden; 16 Dec January cut (17-26%) PERSISTED 17 Dec: 0.0% on all 25 paired stays |  |  |  | 202.5 | 177.33 | 156.4 | 203.5 | 177.33 | 201.5 | 176 | 200 | 175 | 175 | 175 | 174.67 | 199.5 | 174.33 | 199 | 174 | 199 | 176 | 202 | 207 | 181.67 | 207.5 | 180.33 | 203.5 | 184.67 | 188 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (54) | Superhost; 2 bath; +4-6% on every January stay 17 Dec |  |  |  |  | 185.33 | 172.2 | 206 | 187 | 204.5 | 189 | 209.5 | 192.67 | 199.33 | 190 | 182 | 188 | 172.67 | 194 | 178 | 199 |  |  |  |  |  |  |  | 206.67 | 204.33 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  |  | 152.5 | 141.67 | 133 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 151.67 | 161.67 | 161.67 | 151.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 167.5 | 159.33 | 179 |  |  |  | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | none listed |  |  |  | 233.5 | 208.67 | 188.4 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 | 208.67 | 208.67 | 208.67 | 208.67 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5.0 (10) | Lift; skyline view | 447 |  |  |  | 444.67 | 433.2 | 459 | 444.67 | 459 | 444.67 | 459 | 450.67 | 456.67 | 456.67 | 450.67 | 459 | 444.67 | 459 | 444.67 | 459 | 444.67 | 459 | 468 | 447.67 | 463.5 | 439.33 | 442 | 430.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (84) | Paid parking; 4.61 (84) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5.0 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation | 331.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 254.33 | 254.33 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | Paid parking; garden |  |  |  | 152.5 | 141.67 | 133 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 151.67 | 161.67 | 161.67 | 151.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 141.67 | 152.5 | 167.5 | 161.67 | 182.5 |  |  |  | 161.67 |
| **Comp median (n)** | | | 4.75 (16) | | **389.25** (2) | **207.00** (1) | **386.50** (1) | **202.50** (5) | **185.33** (9) | **172.20** (9) | **206.00** (7) | **187.00** (9) | **204.50** (7) | **189.00** (9) | **209.50** (7) | **192.67** (9) | **204.00** (8) | **190.00** (9) | **182.00** (9) | **199.50** (7) | **174.33** (9) | **199.00** (7) | **178.00** (9) | **199.00** (7) | **192.33** (8) | **217.75** (6) | **220.25** (6) | **208.67** (7) | **220.50** (6) | **222.17** (6) | **238.75** (4) | **235.67** (7) | **208.67** (9) |
| Wider 2-bed sample median (n) | | | | | 249.50 (17) | 243.50 (24) | 391.00 (15) | 240.75 (48) | 207.00 (44) | 183.30 (40) | 216.25 (42) | 193.00 (41) | 212.00 (36) | 208.67 (45) | 218.25 (42) | 212.17 (44) | 215.67 (45) | 205.00 (50) | 208.00 (48) | 212.00 (41) | 198.67 (40) | 204.00 (45) | 183.67 (45) | 204.00 (43) | 188.50 (44) | 203.00 (46) | 230.00 (51) | 221.00 (46) | 238.50 (49) | 224.33 (51) | 236.00 (48) | 221.00 (43) | 210.33 (47) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.42 (12)** | | 6 | | | not returned | not returned | not returned | **201.00** | **176.00** (strike £594 -> £528) | **163.20** (strike £890 -> £816) | **200.50** | **175.33** | **200.50** | **176.00** | **201.00** | **176.33** (strike £596 -> £529) | **176.67** (strike £597 -> £530) | **174.00** | **171.67** (strike £580 -> £515) | **195.00** | **171.33** (strike £578 -> £514) | **197.50** | **173.33** (strike £585 -> £520) | **199.50** | **174.67** | **200.00** | **213.00** | **192.67** | not returned | **200.00** | not returned | **204.67** | **205.67** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | | not returned | not returned | not returned | **201.00** (strike £447 -> £402) | **176.00** | **163.20** (strike £890 -> £816) | **200.50** (strike £446 -> £401) | **175.33** | **200.50** (strike £445 -> £401) | **176.00** (strike £594 -> £528) | **201.00** | **176.33** (strike £596 -> £529) | **176.67** | **174.00** | **171.67** | **195.00** (strike £432 -> £390) | **171.33** (strike £578 -> £514) | **197.50** | **173.33** (strike £585 -> £520) | **199.50** (strike £443 -> £399) | **174.67** (strike £590 -> £524) | **200.00** | **213.00** | **195.67** | not returned | **206.33** | not returned | **214.67** | **215.00** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-19 Dec | 18 Dec-20 Dec | 22 Dec-24 Dec | 26 Dec-27 Dec | 3 Jan-5 Jan | 3 Jan-6 Jan | 3 Jan-7 Jan | 3 Jan-8 Jan | 4 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-8 Jan | 8 Jan-11 Jan | 8 Jan-16 Jan | 11 Jan-14 Jan | 13 Jan-16 Jan | 15 Jan-17 Jan | 16 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-21 Jan | 21 Jan-24 Jan | 24 Jan-27 Jan | 25 Jan-28 Jan | 28 Jan-31 Jan | 31 Jan-7 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Guest favourite |  |  |  |  |  | 281 | 279 | 277.8 |  | 281 |  | 281 |  | 281 | 253.5 | 281 | 281 |  |  | 281 | 281 | 281 | 281 | 281 | 281 | 254 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (25) | Terrace; free parking; Guest favourite flag off page 17 Dec; free cancellation |  |  | 322.5 |  | 288.5 | 257.67 | 242.25 | 233 | 288.5 | 257.67 | 288.5 | 257.67 | 288.5 | 257.67 | 199.62 | 257.67 | 257.67 | 288.5 | 288.5 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 202.86 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  |  |  | 304.5 | 294.67 | 289.5 | 286.6 | 304.5 | 294.67 | 304.5 | 294.67 | 304.5 | 294.67 | 282 | 294.67 | 294.67 | 304.5 | 304.5 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 322.29 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | Lift; 2 bath |  |  |  |  |  | 291 | 278.75 | 271 |  | 289 |  | 285.67 |  | 273 |  | 272.33 |  |  |  |  |  |  |  |  |  | 307.86 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  | 382.67 | 380.25 | 378.6 |  | 382.67 |  | 382.67 |  | 382.67 | 339.12 | 382.67 | 382.67 |  |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 339.71 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  |  | 244.5 |  |  |  |  |  | 247 | 227 | 247 | 227 | 247 | 227 |  | 227 |  |  |  |  | 227 | 227 | 227 | 227 | 227 | 233.57 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  |  |  | 333.33 | 329.75 | 327.8 |  | 333.33 |  | 333.33 |  | 333.33 | 292.75 | 333.33 | 333.33 |  |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 293.43 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  |  |  |  |  |  | 213.67 |  | 202 |  |  |  |  | 203 | 210.33 |  |  |  | 193.57 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | Lift/Thames view; Superhost; free cancellation |  |  | 188 |  | 188 | 174.67 | 168 | 164 | 188 | 174.67 | 188 | 174.67 | 188 | 174.67 | 150.62 | 174.67 | 174.67 | 188.5 | 184.5 | 170 | 171.67 | 179.67 | 173.67 | 178.67 | 181 |  |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | Paid parking; townhouse; not returned 13-19 Jan stays 17 Dec (likely booked) |  |  |  |  | 264 | 250 | 242.75 | 238.4 | 264 | 250 | 264 | 250 | 264 | 250 |  | 250 |  |  |  |  | 250 | 250 | 250 | 250 | 250 | 222.43 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Guest favourite |  | 335 | 390 |  | 322.5 | 298.33 | 286.25 | 279 | 310 | 290 | 310 | 290 | 310 | 315 | 277.5 | 290 | 298.33 | 335 | 335 | 306.67 | 290 | 306.67 | 298.33 | 290 | 306.67 | 277.86 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | Lift/balcony/paid parking; since 11 Dec (replaces 1684834789445533643, still not returned on any of 26 P20 stays 17 Dec) |  |  |  |  | 231.5 | 229 | 225.25 | 223 | 231.5 | 229 | 231.5 | 229 | 231.5 | 229 | 199.75 | 229 | 229 | 231.5 | 231.5 | 229 | 229 | 229 | 229 | 229 | 229 | 200.57 |
| **Comp median (n)** | | | 4.80 (18.5) | | - (0) | **335.00** (1) | **283.50** (4) | - (0) | **276.25** (6) | **286.00** (10) | **278.88** (10) | **274.40** (10) | **264.00** (7) | **281.00** (11) | **264.00** (7) | **281.00** (11) | **264.00** (7) | **265.33** (12) | **265.50** (8) | **265.00** (12) | **287.83** (8) | **288.50** (5) | **288.50** (5) | **287.83** (8) | **257.67** (11) | **257.67** (11) | **269.33** (10) | **269.33** (10) | **269.33** (10) | **254.00** (11) |
| Wider 2-bed sample median (n) | | | | | 398.00 (18) | 401.50 (26) | 347.50 (44) | 451.00 (18) | 277.00 (50) | 232.00 (48) | 215.12 (48) | 222.60 (49) | 247.50 (48) | 230.00 (54) | 250.50 (43) | 233.00 (51) | 255.00 (50) | 237.00 (52) | 205.88 (59) | 225.33 (51) | 243.00 (48) | 295.00 (51) | 292.50 (45) | 237.33 (47) | 233.00 (54) | 244.67 (50) | 233.00 (49) | 239.00 (48) | 257.00 (46) | 210.00 (42) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5.0 (4)** | | 6 | | | not returned | not returned | not returned | **547.00** | not returned | **228.67** (strike £780 -> £686) | **215.50** | **207.20** | not returned | **229.33** (strike £783 -> £688) | **254.00** (strike £571 -> £508) | **227.00** (strike £775 -> £681) | **250.00** (strike £562 -> £500) | not returned | not returned | not returned | not returned | not returned | not returned | **238.00** (strike £812 -> £714) | **241.33** (strike £826 -> £724) | **254.33** (strike £855 -> £763) | **240.33** (strike £867 -> £721) | **244.33** (strike £896 -> £733) | **257.33** (strike £923 -> £772) | not returned |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### Overrides live today (`get_listing_date_overrides` 3064856)
- **3-7 Jan and 10-14 Jan: -5%, min 2** (Reyhan 16 Dec 21:42:20Z / 21:42:30Z, copied to 3090701). Yesterday these were -2%.
- Unchanged: 1 Jan -3% min 4; 2, 8-9 and 15-31 Jan -5% min 3 (Reyhan 9 Dec).
- PriceLabs `price` 16 -> 17 Dec on 3-14 Jan: **0% to -4.7%** on 3064856 (e.g. 5 Jan 172 -> 164, 10 Jan 160 -> 155; 8-9 Jan unchanged) and 0% to -5.2% on 3090701. 15 Jan: 3064856 **178 -> 168 (-5.6%)**, 3090701 unchanged (168).

### Sold 15 Dec-2 Jan: where it sits (no action)
| Stay | Status | Kept comps median (n) | Wider 2-bed median (n) | PL market P50 (occ) |
|---|---|---|---|---|
| 18-20 Dec (Fri-Sun default) | sold (3090701 booked, 3064856 linked block) | 389.25 (2: lift/view comps) | 249.50 (17) | 242.5 (67%) |
| 22-24 Dec (Tue-Thu default) | sold (Booking.com 22-27 Dec) | 207.00 (1) | 243.50 (24) | 253.5 (60%) |
| 31 Dec-2 Jan | sold (Airbnb 27 Dec-3 Jan) | 386.50 (1) | 391.00 (15) | 282.0 (59%) |

- **Supported: 0% (sold).**

### January 3-14 Jan: percentile vs like-for-like comps (Airbnb all-in, checked 07:09-07:13Z)
Both twins show the same Airbnb price on every stay below, so one column covers both; the quality line differs (3064856 x0.85, 3090701 x0.868).

| Stay | Ours today (yday 3064856 / 3090701) | Comp median (n) (yday) | Pctl / vs median | vs line 3064856 / 3090701 | Wider pctl (n, median) | PL avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **176.00** (180.33 / 181.33) | 185.33 (9) (177.33) | **P33 / -5.0%** (yday P56 / +1.7%) | +11.7% / +9.4% | P30 (44, 207.00) | 164.3 vs 201.0 (23%) |
| 4-7 Jan | 175.33 (181.00 / 181.67) | 187.00 (9) | P33 / -6.2% | +10.3% / +8.0% | P32 | 163.7 vs 200.0 (21%) |
| 5-8 Jan | 176.00 (181.33 / 182.00) | 189.00 (9) | P33 / -6.9% | +9.6% / +7.3% | P29 | 164.3 vs 200.3 (21%) |
| 6-9 Jan | 176.33 (179.67 / 180.33) | 192.67 (9) | P33 / -8.5% | +7.7% / +5.4% | P25 | 165.0 vs 202.3 (20%) |
| **7-10 Jan** | 176.67 (178.33 / 179.00) | 204.00 (8) | **P38 / -13.4%** | +1.9% / -0.2% | P27 | 165.3 vs 202.7 (19%) |
| 8-11 Jan | 174.00 (175.00 / 176.00) | 190.00 (9) | P22 / -8.4% | +7.7% / +5.5% | P24 | 161.7 vs 203.3 (16%) |
| 9-12 Jan | 171.67 (174.33 / 175.00) | 182.00 (9) | P22 / -5.7% | +11.0% / +8.7% | P29 | 159.0 vs 202.0 (14%) |
| **10-13 Jan** | **171.33** (175.33 / 176.00) | 174.33 (9) (174.33) | **P33 / -1.7%** (yday P56 / +0.6%) | +15.6% / +13.2% | P40 | 158.3 vs 202.3 (13%) |
| 11-14 Jan | 173.33 (177.67 / 178.33) | 178.00 (9) | P33 / -2.6% | +14.6% / +12.2% | P44 | 161.0 vs 202.3 (13%) |
| 12-15 Jan | 174.67 (186.67 / 187.67) | 192.33 (8) | P38 / -9.2% | +6.8% / +4.6% | P41 | 162.7 vs 202.7 (13%) |
| 3-8 Jan (5 n) | 163.20 (168.20 / 169.00) | 172.20 (9) | P44 / -5.2% | +11.5% / +9.2% | P33 | 164.4 vs 201.0 (22%) |
| 2-night: 3-5 / 4-6 / 5-7 / 6-8 Jan | 201.00 / 200.50 / 200.50 / 201.00 | 202.50 (5) / 206.00 (7) / 204.50 (7) / 209.50 (7) | P40 / P29 / P29 / P43; -0.7% to -4.1% | +12% to +17% | | |
| 2-night: 10-12 / 11-13 / 12-14 / 13-15 Jan | 195.00 / 197.50 / 199.50 / 200.00 | 199.50 (7) / 199.00 (7) / 199.00 (7) / 217.75 (6) | P43 / P43 / P57 / P33; -2.3% / -0.8% / +0.3% / -8.2% | +6% to +18% | | |

- **Market percentiles (PriceLabs only, 2 BR n=114):** both twins are **P25-P50 on 3-14 Jan** except **10 Jan 155 = exactly the market P25 (155)**; market P50 199-205, occupancy 13-25%.
- **Reading the medians carefully:** 10 of 11 comps held within ±3% on every January stay; one Superhost comp rose ~5% and the 3-6 Jan median rose from 177.33 to 185.33. We fell about 3%. So the move from P56 to P33 is mostly our cut (Reyhan's -2% -> -5%), partly one comp's rise.
- **Supported: +3% on 3-7 and 10-14 Jan (back to -2%; Reyhan's 16 Dec edit is "confirm or revert"), range 0% to +3%.** Not more than that: the ratings (4.21 / 4.42 vs 4.75) put the quality line 13-15% under the median, and every stay is already above that line.
  - At -2% (estimate, room part scaled): 3064856 3-6 Jan **£179.98 (P44, -2.9%)**; 4-7 Jan £179.29 (P44, -4.1%); 7-10 Jan £178.01 (P38, -12.7%); 10-13 Jan £175.16 (P56, +0.5%); 11-14 Jan £177.23 (P44, -0.4%); 3-5 Jan £204.98 (P60, +1.2%).
  - `recommend` (60% vs 35%, q -0.15) says "raise +10%". I do not follow it: the +25 pt lead is December (sold), January market occupancy is 13-25%, and the quality line is under us.
- **One-line reason:** comps held (one rose 5%) while Reyhan's 16 Dec -2% -> -5% took both twins from P56 to P22-P38 on 3-14 Jan, so the evidence supports undoing that step (+3%) but not more, because both twins already sit above their review-discounted line.

### 15 Jan -6% (3064856, engine) and the 30-day default
| Stay | 3064856 | 3090701 | Comp median (n) | 3064856 pctl / vs median / vs line | 3090701 pctl / vs median / vs line |
|---|---|---|---|---|---|
| 14-17 Jan | 195.67 (yday 208.00) | 192.67 (202.33) | 208.67 (7) | P43 / -6.2% / +10.3% | P43 / -7.7% / +6.4% |
| 14-16 Jan (2 n) | 213.00 (231.50) | 213.00 (227.50) | 220.25 (6) | P50 / -3.3% / +13.8% | P50 / -3.3% / +11.4% |
| **15-18 Jan (NEW)** | **206.33** | 200.00 | 222.17 (6) | **P33 / -7.1% / +9.3%** | P33 / -10.0% / +3.7% |
| 15-17 Jan | not returned (min 3) | not returned | 220.50 (6) | PL 173.5 vs mkt P50 206.5 (15%) | PL 168.0 |
| **16-18 Jan (30-day default)** | not returned (16 Jan min 3) | not returned | 238.75 (4) | PL 176.5 vs mkt P50 200.0 (15%) | PL 166.0 |

- 15 Jan PriceLabs 168 is **P25-P50** (market P25 162, P50 209; occupancy 15%).
- **Supported: 0% on 15 Jan (hold), range 0% to +3%.** One-line reason: the -6% came from the engine's occupancy-based step (not an edit) and leaves 15-18 Jan at P33, -7% vs a 6-comp median but still 9% above the review-discounted line, so there is no comp case to cut further and only a small one to raise.
- 21-24 Jan: 3064856 214.67 (P43, -8.9%), 3090701 204.67 (P14, -13.2%, line +0.1%); 28-31 Jan: 215.00 (P56, +3.0%) / 205.67 (P44, -1.4%). Comps flat. Hold.

### Comp 1568189670839493789: the 17-26% cut persisted
- Same price on all 25 paired January stays (0.0%): 3-6 Jan £177.33, 7-10 Jan £175.00, 10-13 Jan £174.33, 28-31 Jan £188.00. It is also priced on the new 15-18 Jan (£180.33) and 16-18 Jan (£203.50). Why it cut: NOT CHECKED.
- It still sits just under the January median on most stays; without it the 3-6 Jan median of the other 8 is **197.00** and 10-13 Jan **190.67** (both twins would be P25-P38 there, -10% to -11%).

### a-p13-base-0312 (base 270 vs PriceLabs recommended 250): keep 270, seventh day
- At base 250 (x0.926), 3064856 would be: 3-6 Jan **£166.67 (P22, -10.1%, line +5.8%)**; 7-10 Jan £167.28 (P25, -18.0%, line -3.5%); 10-13 Jan £162.35 (P22, -6.9%); 12-15 Jan £165.43 (P25, -14.0%); 15-18 Jan £194.75 (P33, -12.3%).
- **Not supported.** One-line reason: after today's -5% the twins are already at P22-P38 in January, and a base cut would put them at P22-P25 with comps steady (one up 5%, the cheap garden comp unchanged), which gives away price without comp support. PriceLabs' own `optimal_price` on 15 Jan is 205 vs 168 charged.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 4 reviews; Airbnb capacity 6)

**Overrides live today** (`get_listing_date_overrides`):
- 18 Dec **+5%, min 2**; 19-20 Dec 0% min 3 (booked). 21-25 Dec -5% (booked). **26 Dec +100%, min 1.** 27-31 Dec min 5-6 (booked).
- 1-2 Jan -5% (booked). **3-4 Jan -6%, min 3 (Reyhan 13 Dec), still on.** **5-7 Jan -5%, min 2 (Reyhan 16 Dec 21:43:13Z; removed 15 Dec, re-added 16 Dec).** 8-9 Jan -5%, 10-14 Jan -6% (booked).
- **15-27 and 31 Jan -5% (Reyhan 9 Dec), still on.** 15 Jan and 31 Jan are booked. 28-30 Jan no price override, min 2. 1-15 Feb -2%, min 4.
- PriceLabs `price` 16 -> 17 Dec: **5 Jan 250 -> 237 (-5.2%), 6 Jan 241 -> 230 (-4.6%), 7 Jan 238 -> 227 (-4.6%)** = Reyhan's -5%. 3-4 Jan +0.4% to +0.9%. 16-31 Jan within ±1.4%.

| Stay | Ours today (yday) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **18 Dec (1 n, 18-19 Dec)** | **not returned**: 18 Dec min 2 and 19 Dec booked, so the night cannot be booked | **n=0** | comps only | | (18, **398.00**) | 311 vs 223, P75-P90 (45%) |
| 18-20 Dec (Fri-Sun default) | not returned (19 Dec booked) | 335.00 (1) | comps only | | (26, 401.50) | |
| 22-24 Dec (Tue-Thu default) | not returned (booked) | 283.50 (4) | comps only | | (44, 347.50) | |
| **26 Dec (1 n)** | **547.00** (545.00) | **none returned (0), 13th day** | n=0 | | **P56** (18, **451.00**) | 518 vs 239, above P90 417 (44%) |
| **3-6 Jan** | **228.67** (231.33) | 286.00 (10) | **P10 / -20.0%** | **-5.9%** | P46 (48, 232.00) | 233.3 vs 187.7 (23%) |
| 4-7 Jan | 229.33 (235.33) | 281.00 (11) | P27 / -18.4% | -4.0% | P50 | 234.3 vs 185.0 (21%) |
| 5-8 Jan | 227.00 (236.00) | 281.00 (11) | P9 / -19.2% | -5.0% | P43 | 231.3 vs 186.0 (18%) |
| **3-7 Jan (4 n, NEW)** | **215.50** | 278.88 (10) | **P10 / -22.7%** | -9.1% | P50 | 232.5 vs 187.0 (22%) |
| 3-8 Jan (5 n) | 207.20 (212.00) | 274.40 (10) | P10 / -24.5% | -11.2% | P41 | 231.4 vs 187.2 (21%) |
| **5-7 Jan (2 n)** | **254.00** (263.00) | 264.00 (7) | **P43 / -3.8%** (yday -0.4%) | +13.2% | P56 | 233.5 vs 185.0 (19%) |
| 6-8 Jan (2 n) | 250.00 (258.50) | 264.00 (7) | P43 / -5.3% | +11.4% | P44 | 228.5 vs 186.5 (17%) |
| 3-5 / 4-6 Jan (2 n) | not returned (3-4 Jan min 3) | 276.25 (6) / 264.00 (7) | comps only | | | |
| 8-16 Jan (Airbnb booking, made 15 Dec) | paid £161.23 all-in | 265.50 (8) | P12 / -39.3% | -28.6% | P22 (59, 205.88) | 223.4 vs 187.6 (16%) |
| 16-18 Jan (30-day default) | not returned (16 Jan min 3) | 288.50 (5) | comps only | | (45, 292.50) | 212.0 vs 189.0 (17%) |
| **16-19 Jan** | **238.00** (238.33) | 287.83 (8) | **P25 / -17.3%** | **-2.7%** | P51 | 208.7 vs 188.3 (16%) |
| 18-21 Jan | 241.33 (242.00) | 257.67 (11) | P36 / -6.3% | +10.2% | P59 | 212.3 vs 188.0 (15%) |
| 21-24 Jan | 254.33 (254.00) | 257.67 (11) | P45 / -1.3% | +16.1% | P56 | 227.0 vs 193.3 (15%) |
| 24-27 Jan (NEW) | 240.33 | 269.33 (10) | P30 / -10.8% | +5.0% | P53 | 211.3 vs 187.3 (11%) |
| 25-28 Jan | 244.33 (245.67) | 269.33 (10) | P30 / -9.3% | +6.7% | P50 | 215.7 vs 188.3 (11%) |
| 28-31 Jan (NEW; no price override) | 257.33 | 269.33 (10) | P40 / -4.5% | +12.4% | P50 | 230.3 vs 193.7 (11%) |
| 31 Jan-7 Feb (booked 8 Dec) | paid £160.77 all-in | 254.00 (11) | P0 / -36.7% | -25.5% | P21 (42, 210.00) | 216.7 vs 197.9 (8%) |

- PriceLabs-only market percentiles (2 BR n=147; the daily set mixes 1-3 BR): **3-7 Jan 227-237 is P50-P75** (P50 185-193, P75 250-259); 16-27 Jan 202-233 P50-P75; 18 Dec P75-P90; 26 Dec above P90.
- `recommend` (lead +38 pts, tool quality +0.078) says "raise +17.8%" everywhere. I use the x0.85 line because 4 reviews prove little.

### January 3-7 Jan: +6.4% on 3-4 Jan and +5.3% on 5-7 Jan (both are Reyhan's DSOs; confirm or revert)
- **Today:** the 3-, 4- and 5-night stays (3-6 / 4-7 / 5-8 / 3-7 / 3-8 Jan) are **P9-P27, -18% to -25% vs median and 4-11% under the x0.85 line**. The 2-night stays 5-7 / 6-8 Jan are **P43, -3.8% / -5.3%** (were -0.4% / -2.1%). Comps did not move (max 5.8% anywhere; no comp moved more than ±3% on any 3-8 Jan stay).
- **Reyhan's 16 Dec re-add of -5% on 5-7 Jan went against yesterday's evidence (0% supported) and moved every 5-7 Jan stay down 3.3-3.8% on Airbnb.**
- **Supported: +6.4% on 3-4 Jan (remove the 13 Dec -6%) and +5.3% on 5-7 Jan (remove the 16 Dec -5%), range 0% to +10%.** Estimates (room part scaled): 3-6 Jan **£239.39 (P20, -16.3%, line -1.5%)**; 4-7 Jan £239.45 (P27, -14.8%, line +0.2%); 5-8 Jan £236.32 (P27, -15.9%, line -1.1%); 3-7 Jan £225.86 (P20, -19.0%); 5-7 Jan £263.42 (P43, -0.2%); 6-8 Jan £259.21 (P43, -1.8%).
- **One-line reason:** comps held, and every 3-5-night stay on 3-8 Jan sits at P9-P27 and 4-11% under even the review-discounted line, so both remaining January DSOs cut price the comps do not support; after removing them the 2-night stays would sit at the median, not above it.

### 16-27 Jan and 31 Jan: +5% on 16-27 Jan (remove the 9 Dec -5%); 31 Jan is booked
- Today: 16-19 Jan P25 (-17.3%, line -2.7%); 18-21 Jan P36 (-6.3%); 21-24 Jan P45 (-1.3%); 24-27 Jan P30 (-10.8%); 25-28 Jan P30 (-9.3%). At +5.3%: 16-19 Jan £247.89 (P25, -13.9%); 18-21 Jan £251.40 (P45, -2.4%); 21-24 Jan £265.09 (P55, +2.9%); 24-27 Jan £250.35 (P40, -7.0%); 25-28 Jan £254.56 (P40, -5.5%).
- **31 Jan is booked** (Airbnb 31 Jan-7 Feb, made 8 Dec), so its -5% has no effect now; nothing to change there. 28-30 Jan (no override) are P40, -4.5%: hold.
- **One-line reason:** comps flat (6488364 -4% to -6% is the only move) and every late-January stay is at or under the median, the cheapest (16-19 Jan) under the line; +5% keeps all of them at or under the median except 21-24 Jan (+2.9%).

### 18 Dec and 26 Dec
- **18 Dec (open, PriceLabs 311, +5% DSO, min 2):** 19 Dec is booked, so **18 Dec is a one-night gap that cannot be booked under min 2**; Airbnb did not return us on the 18-19 Dec search. Like-for-like comps n=0 for that night; the wider one-night 2-bed sample is n=18, median £398.00 (lowest £302). PriceLabs 311 is P75-P90 of the market (P75 284, P90 359). **Price supported: hold (0%); the lever is min stay 1 on 18 Dec, not price** (an orphan-night setting: confirm or not, for Corentin). The 18 Dec +5% is moot while the night cannot sell.
- **26 Dec (518, +100% DSO, min 1):** Airbnb £547. Like-for-like comps **n=0 (13th day)**; wider one-night 2-bed sample **P56** (n=18, median £451.00). **Supported: hold (0%), range -5% to 0%, low confidence.** The +100% itself stays confirm or revert.

### 8-16 Jan and 31 Jan-7 Feb (sold): no action
- 8-16 Jan paid £161.23/n all-in = **P12 of 8 comps, -39.3%** (median £265.50; 757342335233586120 dropped out today), 28.6% under the line; 31 Jan-7 Feb £160.77/n = **P0 of 11, -36.7%**. Both sold below comps because of the Airbnb discount stack and the January DSOs, not because comps were cheap. Hidden Airbnb layers: a-airbnb-rules, NOT CHECKED here.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); all nights 18 Dec-15 Feb `Blocked`. No logged edit 16-17 Dec. Last push 17 Dec 00:10:57Z (Dispatcher).
- PriceLabs `price` 16 -> 17 Dec: range **-8.3% to +1.4%**; moves of 4% or more: **1 Jan 204 -> 187 (-8.3%)**, **16 Jan 159 -> 146 (-8.2%)**.
- **Percentile, PriceLabs only** (Nearby Listings 1 BR, n=212, median 195; market P50 moved at most 1.7%):

  | Date | Price (16 Dec) | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 18 Dec | 121 (123) | 158 / 191 (246 / 277) | below P25 | -37% | 57% |
  | 22 Dec | 119 (121) | 156 / 188 (236 / 277) | below P25 | -37% | 42% |
  | 24 Dec | 129 (130) | 163 / 199 (247 / 296) | below P25 | -35% | 40% |
  | 26 Dec | 142 (144) | 171 / 208 (252 / 301) | below P25 | -32% | 47% |
  | 27 Dec | 173 (174) | 171 / 214 (258 / 305) | P25-P50 | -19% | 49% |
  | 29 Dec | 206 (208) | 180 / 229 (268 / 345) | P25-P50 | -10% | 71% |
  | 31 Dec | 209 (211) | 181 / 221 (270 / 348) | P25-P50 | -5% | 71% |
  | 1 Jan | 187 (204) | 171 / 202 (240 / 304) | P25-P50 | -7% | 61% |
  | 2 Jan | 201 (200) | 158 / 184 (223 / 268) | P50-P75 | +9% | 44% |
  | 8 Jan | 139 (140) | 142 / 176 (216 / 264) | below P25 | -21% | 16% |
  | 10 Jan | 133 (134) | 136 / 169 (215 / 249) | below P25 | -21% | 14% |
  | 15 Jan | 144 (143) | 141 / 176 (217 / 257) | P25-P50 | -18% | 14% |
  | 16 Jan | 146 (159) | 138 / 170 (215 / 252) | P25-P50 | -14% | 17% |
  | 7 Feb | 165 (165) | 143 / 168 (221 / 261) | P25-P50 | -2% | 17% |
  | 9 Feb | 162 (162) | 143 / 170 (219 / 261) | P25-P50 | -5% | 17% |
- **Supported: none (0%).** One-line reason: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); the PriceLabs Channex calendar shows the nights open, so the block is on the channel side. Last push 17 Dec 03:41:43Z (Dispatcher). **`get_user_logs` 16-17 Dec: 0 entries**, so no logged edit explains today's moves (engine is an inference).
- PriceLabs `price` 16 -> 17 Dec: range **-15.0% to +15.0%**. **Every night 18 Dec-1 Jan fell 4.3% to 15.0%**: 18 Dec 249 -> 224 (-10.0%), 19 Dec -8.5%, 20 Dec -7.5%, 21 Dec -8.3%, 22 Dec -6.4%, 23 Dec -7.5%, 24 Dec -5.1%, 25 Dec -6.9%, 26 Dec 336 -> 308 (-8.3%), 27 Dec -6.6%, 28 Dec -5.6%, 29 Dec -4.3%, 30 Dec -7.0%, **31 Dec 532 -> 452 (-15.0%)**, **1 Jan 458 -> 402 (-12.2%)**. Also 16 Jan -4.5%, 14 Feb 260 -> 299 (+15.0%, 60-day edge).
- **Percentile, PriceLabs only, NOT like-for-like** (all bedroom counts; market P50 moved at most 1.3%):

  | Date | Price (16 Dec) | All-bedroom P25 / P50 (P75 / P90) | Band | vs P50 | Market occ | vs 3 BR P50 466 (n=28, not date-specific) |
  |---|---|---|---|---|---|---|
  | 18 Dec | 224 (249) | 196 / 262 (336 / 408) | P25-P50 | -15% | 61% | -52% (below 3 BR P25 362) |
  | 22 Dec | 219 (234) | 209 / 273 (338 / 423) | P25-P50 | -20% | 50% | -53% (below P25) |
  | 24 Dec | 260 (274) | 208 / 279 (348 / 450) | P25-P50 | -7% | 50% | -44% (below P25) |
  | 26 Dec | 308 (336) | 247 / 308 (400 / 498) | P50-P75 | 0% | 61% | -34% (below P25) |
  | 27 Dec | 382 (409) | 244 / 313 (404 / 510) | P50-P75 | +22% | 64% | -18% (P25-P50) |
  | 29 Dec | 444 (464) | 264 / 343 (421 / 520) | P75-P90 | +29% | 70% | -5% (P25-P50) |
  | 31 Dec | 452 (532) | 256 / 324 (418 / 518) | P75-P90 | +40% | 75% | -3% (P25-P50) |
  | 1 Jan | 402 (458) | 232 / 289 (356 / 455) | P75-P90 | +39% | 61% | -14% (P25-P50) |
  | 2 Jan | 421 (435) | 202 / 246 (301 / 367) | above P90 | +71% | 50% | -10% (P25-P50) |
  | 8 Jan | 266 (268) | 159 / 197 (245 / 296) | P75-P90 | +35% | 28% | -43% |
  | 10 Jan | 234 (237) | 143 / 179 (228 / 285) | P75-P90 | +31% | 20% | -50% |
  | 15 Jan | 285 (293) | 161 / 200 (246 / 305) | P75-P90 | +43% | 30% | -39% |
  | 16 Jan | 279 (292) | 159 / 196 (238 / 300) | P75-P90 | +42% | 29% | -40% |
  | 7 Feb | 302 (305) | 161 / 200 (250 / 319) | P75-P90 | +51% | 23% | -35% |
  | 9 Feb | 279 (277) | 163 / 193 (245 / 292) | P75-P90 | +45% | 21% | -40% |
- **Supported: none (0%).** One-line reason: intentional block; the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (`id_map.json`: no listing). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Booking.com: NOT CHECKED** (AWS WAF since 10 Dec; not tried, not bypassed): Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **Thin like-for-like sets:** n=0 on P20 26 Dec (13th day) and 18-19 Dec; n=1 on P20 18-20 Dec and P13 22-24 Dec / 31 Dec-2 Jan; n=2 on P13 18-20 Dec; n=4 on P20 22-24 Dec and P13 16-18 Jan; n=5 on P20 16-18 Jan.
3. **P13 January median is sensitive to two comps:** 1568189670839493789 (cut 17-26% on 16 Dec, held today) and 1411449348357673454 (+5% today). Why either moved is NOT CHECKED.
4. **Not pulled with reason=true:** 3064856 15 Jan yesterday (so which engine step took 178 -> 168 is NOT CHECKED), P20 any date today.
5. **P20 18 Dec orphan night:** whether Airbnb would accept a 1-night booking under a different min-stay rule, and what we would show for it, is NOT CHECKED (not returned).
6. **Comps not returned:** reading them as booked is an inference (757342335233586120 on 13-19 Jan today).
7. P20 Airbnb capacity 6 vs 4 in policy (29th day); who changed it NOT CHECKED. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
8. Supported-move figures are **estimates** that scale the room part of today's Airbnb total per night.
9. P02 and P03 percentiles are PriceLabs only; P03's daily percentiles mix bedroom counts. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
