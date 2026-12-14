# Competitor positioning: WEST + HERTS (D = 2026-12-14)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only; no update, delete, accept, refresh or sync tool was called. PriceLabs: **10 read calls, strictly one per message**, all 200:
1. `get_user_logs` (listing, 12-14 Dec) for 3064856, 3090701 and 3547481: 11 entries. **NEW: Reyhan, 13 Dec 16:32:16-16:34:29Z, 9 DSO saves** (listed under P13 and P20 below). Their timing matches the 16:30-16:37Z push wave for P13 (16:33Z) and P20 (16:34Z). That the saves triggered the push is an inference; the other flats in that wave are outside my batch.
2. `get_listing_date_overrides` 3064856 (P13; DSOs are copied to 3090701 as its child).
3. `get_listing_prices` reason=true, 3090701, 3 Jan.
4. `get_listing_prices` reason=true, 3064856, 22 Dec.
5. `get_listing_date_overrides` 3547481 (P20).
6. `get_neighbourhood_data` (detail) 2999946 (P02): 1 BR median 193 (n=212).
7. `get_neighbourhood_data` (detail) P03 Channex listing. The compset mixes bedroom counts: best category 1 BR (n=186); 3 BR category n=28, median 462.
8. `get_user_logs` for P03 and P02 (12-14 Dec): **0 entries**. P03's 13 Dec 15:52Z push has no logged edit.
9. `get_listing_prices` 3064856, 14 Dec: 188, min 3, **unbookable=1**.
10. `get_listing_prices` 3547481, 14 Dec: 261, min 3, bookable.
- P13 and P20 market percentiles come from the market agent's verbatim `get_neighbourhood_data` files this morning (3064856 07:06:07Z: 2 BR median 217, n=112; 3547481 07:07:42Z). I did not call them again.

**OTAs:**
- **Airbnb:** 28 listing pages (23 comps, our 3, the retired 1684834789445533643 and 1761224847419174970) fetched **2026-12-14 07:06:33-07:07:19Z**, all HTTP 200. Searches ran **07:07:49-07:14:46Z** with the same scripts, search boxes and 4-adult search parameter as 18 Nov-13 Dec, with 0 failed requests.
  - Today is Monday, so the default stays are **18-20 Dec** (Fri-Sun), **15-17 Dec** (Tue-Thu) and **13-15 Jan** (30 days out).
  - Added stays: **P13 15-22 Dec** (the new booking) and 13-15 Jan for both flats.
  - P13 dropped the 14-xx stays. For P20 I kept **14-17, 14-18 and 14-19 Dec as same-day check-ins**, because you asked for 14-18 Dec.
  - Four search workers ran from both ends of the stay list. Once every stay was covered I stopped those four processes (my own, by PID) and kept the first result per stay.
- **Booking.com: NOT CHECKED** (AWS WAF since 10 Dec; not tried, not bypassed).

**Method** (unchanged):
- Price = Airbnb total / nights after any offer shown. It **includes the £150 cleaning** and any Airbnb guest fee. Taxes are not shown separately.
- **Date-badge exclusion kept:** results for other dates (badge such as "8-10 Jan") are dropped. Today that removed 21 P13 results and 4 P20 results, among them the kept comps 1598588327559113265 (19-21 Dec), 1201539290247676065 and 1014671215040555613 (25-27 Dec). None of ours were badged.
- Quality line = comp median x (1 + `quality_premium`). P13: `quality_premium(4.36 / 4.31, 4.75)` = **-0.15** (cap). P20: the tool gives **+0.074** (5.0 vs 4.815); my judgement line stays at x0.85 because 4 reviews prove little.
- `recommend` inputs (kpi_pack 14 Dec, `pricelabs_occ_next_30_incl_blocks` / `market_occ_30`):
  - **P13 63% vs 39% (lead +24 pts; was 0 yesterday).** The jump is the 15-22 Dec booking plus the twin blocks, so "raise +10%" overstates January demand.
  - **P20 50% vs 33% (+17).**
- Airbnb factor = (total - £150) / sum of PriceLabs `price`:
  - **0.765-0.767** on stays 28 days out or less;
  - 0.810-0.813 on 5-night stays and on 10-13 Jan;
  - 0.900-0.901 from 14 Jan;
  - **0.850-0.851 on P20's same-day 14-xx Dec stays** (observed; cause not checked).

**Comp sets: same ids as 13 Dec, none replaced.** P13 has 11 ids incl. **18518346**; P20 has 12 incl. **813089760121939738**.
- **1684834789445533643 is still inactive:** not returned on any of 30 P20 stays, nor on 5 probes in a 0.2 km box (07:09:51-07:09:58Z; 22-25 Dec, 12-15 Jan, 19-22 Jan with the 4-adult search parameter, 25-28 Jan, 1-4 Feb). Its page is live, 4.48 (21). The replacement stays.

**Ratings** (listing pages 14 Dec):
- 1016465248942791796: 4.6 (83) -> **4.61 (84)**.
- 1436773605049626293: the "Guest favourite" text is no longer found on its page (page-text check, not a confirmed delisting).
- **Ours unchanged: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (4).**
- Comp medians: P13 **4.75 / 16**; P20 **4.815 / 18.5**. Review gaps: 3090701 **-5**, 3064856 **-3**, P20 **-14.5**.

**P20 Airbnb capacity: still 6 (26th day).** `personCapacity` is 6 on our page at 07:07Z, against max 4 in policy `listing_facts.P20`. This stays **confirm or revert** for Corentin. The numbers are unaffected (4-adult searches; comps sleep 4-5).

**Same comps vs 13 Dec (Airbnb):**
- **P13: 164 pairs.**
  - **1205241472054931937** (lift/balcony/view) went **+16.9% to +35.4%** on 15-20 Dec.
  - 1436773605049626293 fell **-4.5% to -8.8%** on 3-13 Jan and was not returned on 9-14 Jan.
  - 1411449348357673454 fell -7.3% to -8.6% on 9-13 Jan.
  - Everything else is within ±3.3%.
- **Ours on Airbnb:** both twins **are not returned on any 15-22 Dec stay (sold)**; 3064856 is no longer offered on 15-21 Dec. Both twins went **+5.6% to +6.8% on 3-11 Jan stays**, +1.7% on 9-12 Jan, -0.7% on 10-13 Jan, and 0% from 14 Jan.
- **P20: 205 pairs, within ±10.8%.** 27538942 / 51380799 / 790672189611831800 rose +9% to +11% on 20-23 Dec; the rest are within ±3.9%. 51380799 and 790672189611831800 are not returned on the same-day 14-xx stays.
- **Ours (P20):** same-day 14-17 / 14-18 / 14-19 Dec are **+9.1% / +9.1% / +9.2%** (factor 0.85 vs 0.765). 15-19 Dec stays are -0.3% to -1.3%. **9-12 Jan -4.8%, 10-13 Jan -5.2%, 8-13 Jan -3.5%** (Reyhan's new -6%). 3-8 Jan -0.3% to -1.1%. 26 Dec unchanged at £541.

**Rows written:**
- **3,073 rows** appended to `data/snapshots/2026-12-14/comps.csv` under `flock` on `.comps.csv.lock`. Another agent had already copied the file forward from 13 Dec, so I only appended; it now has 132,429 lines.
  - kept comps: P13 385 (11 x 35 stays), P20 360 (12 x 30);
  - ours: `P13:ours` 70, `P20:ours` 30;
  - wider sample: `P13:wide` 1,058, `P20:wide` 1,163;
  - `P20:probe` 5;
  - **NEW `P13:ours-paid` / `P20:ours-paid` 1 each**: the two paid Airbnb stays, all-in per night, Smoobu amounts, no guest fields or ids.
- **42 rows** appended to `channel_checks.csv` under `.channel_checks.csv.lock`: our Airbnb displayed prices.
- To find my rows, filter `source` on "comp-west" and "checked 2026-12-14". "adults 4" is the search parameter, not a reservation guest count.

**Recompute check:** `snapshot.load('2026-12-14')` + `positioning.comp_summary` gives the same results as the tables:

| Listing, stay | Ours | n | Comp median | Percentile | vs median |
|---|---|---|---|---|---|
| P13 15-22 Dec, paid all-in | £131.87 | 1 | 280.00 | P0 | -52.9% |
| P13 3064856, 4-7 Jan | £176.67 | 9 | 208.67 | P33 | -15.3% |
| P20, 15-18 Dec | £255.67 | 8 | 264.83 | P50 | -3.5% |
| P20, 6-9 Jan | £207.33 | 11 | 281.00 | P9 | -26.2% |
| P20, 31 Jan-7 Feb, paid all-in | £160.77 | 11 | 254.00 | P0 | -36.7% |

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-14 07:07-07:15Z)
- **Platform:** Airbnb. **Check date:** 2026-12-14. Search box centres: P13 51.50882, -0.23425; P20 51.49601, -0.01586. Per-stay check times are in `source`.
- A blank cell means the comp was not returned for that stay (booked, min stay, or only offered for other dates). Cleaning is INCLUDED in every cell.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 15 Dec-17 Dec | 13 Jan-15 Jan | 15 Dec-22 Dec | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 12 Jan-14 Jan | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 23 Dec-25 Dec | 24 Dec-27 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 30 Dec-1 Jan | 31 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 10 Jan-13 Jan | 3 Jan-8 Jan | 14 Jan-17 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (129) | Patio; Superhost; since 10 Dec (replaced 1761224847419174970, sleeps 4); kept 14 Dec |  |  |  | 280 |  |  |  |  | 312.33 | 312.33 | 312.33 | 312.33 |  | 312.33 |  |  | 488.67 |  |  |  |  |  | 347.67 | 347.67 | 347.67 | 347.67 | 347.67 |  | 347.67 | 347.67 | 347.67 | 325 | 347.67 | 347.67 | 347.67 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | Paid parking; Guest favourite; free cancellation |  | 207 | 244 |  | 244 | 244 | 244 | 244 | 198.67 |  |  |  |  |  | 207 | 207 |  |  |  |  |  |  | 235.67 | 235.67 | 235.67 | 235.67 | 235.67 | 244 | 235.67 | 235.67 | 235.67 | 229 | 235.67 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | Free parking; garden; free cancellation; Guest favourite flag not found on page 14 Dec |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 467 |  | 392.5 | 169.67 | 169.67 | 169.67 | 176.33 |  |  | 183 | 176.33 | 169.67 | 155.8 |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 243.5 |  | 255 | 255 | 255 | 247 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 230 | 230 | 230 | 230 | 230 | 255 | 230 | 230 | 230 | 210 | 225.33 | 229.67 | 234 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  |  |  |  | 203.5 | 180.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 179 | 180.33 | 184 | 189.33 |  | 181 | 173 | 165 | 163.4 | 200 | 206.67 | 202 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  | 162.5 | 146.5 |  | 152.5 | 152.5 | 167.5 | 149.5 |  |  |  |  |  |  | 162.5 |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 161.67 | 151.67 | 141.67 | 133 | 154.67 |  | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | none listed |  | 216 | 233.5 |  | 233.5 | 233.5 | 233.5 | 233.5 | 191 |  |  |  |  |  |  |  |  |  |  |  |  |  | 208.67 | 208.67 | 208.67 | 208.67 | 208.67 | 233.5 | 208.67 | 208.67 | 208.67 | 188.4 | 208.67 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5.0 (10) | Lift; skyline view | 447 | 431 | 433.5 |  | 459 | 459 | 468 | 446.5 | 416.67 | 422 | 427.33 |  |  |  |  |  |  |  |  |  |  |  | 444.67 | 444.67 | 444.67 | 450.67 | 456.67 | 477 | 456.67 | 450.67 | 444.67 | 433.2 | 430.33 | 430.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (84) | Paid parking; 4.61 (84) on 14 Dec |  | 236.5 |  |  |  |  |  |  | 230 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5.0 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation | 283.5 | 331.5 |  |  |  |  |  |  | 332.33 | 348 | 363.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 316.67 | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | Paid parking; garden |  | 159.5 | 152.5 |  | 152.5 | 152.5 | 167.5 | 152.5 |  |  |  |  |  |  | 162.5 |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 161.67 | 151.67 | 141.67 | 133 | 161.67 |  | 161.67 |
| **Comp median (n)** | | | 4.75 (16) | | **365.25** (2) | **216.00** (7) | **238.50** (6) | **280.00** (1) | **233.50** (7) | **233.50** (7) | **238.75** (6) | **238.75** (6) | **271.17** (6) | **348.00** (3) | **363.67** (3) | **312.33** (1) | - (0) | **312.33** (1) | **162.50** (3) | **207.00** (1) | **488.67** (1) | - (0) | - (0) | **467.00** (1) | - (0) | **392.50** (1) | **219.33** (8) | **208.67** (9) | **208.67** (9) | **208.67** (9) | **219.33** (8) | **238.75** (6) | **208.67** (9) | **208.67** (9) | **208.67** (9) | **188.40** (9) | **217.00** (8) | **235.67** (7) | **234.00** (9) |
| Wider 2-bed sample median (n) | | | | | 294.50 (19) | 225.00 (43) | 218.25 (50) | 233.57 (19) | 212.00 (43) | 217.00 (48) | 214.00 (42) | 204.00 (41) | 226.50 (38) | 266.33 (34) | 307.67 (26) | 253.33 (25) | 287.50 (13) | 287.33 (26) | 245.00 (21) | 298.00 (21) | 280.67 (25) | 322.00 (13) | 444.00 (4) | 497.00 (7) | 745.00 (3) | 412.50 (11) | 216.83 (44) | 207.00 (46) | 207.00 (42) | 217.00 (50) | 221.00 (41) | 243.50 (46) | 202.67 (49) | 216.00 (47) | 183.67 (41) | 188.40 (45) | 215.83 (50) | 231.33 (53) | 220.17 (50) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **181.33** | **182.33** (strike £617 -> £547) | **182.33** | **182.67** | **182.67** (strike £618 -> £548) | not returned | **179.33** | **176.00** (strike £595 -> £528) | **183.00** | **169.40** (strike £924 -> £847) | **201.33** | **208.00** | **208.00** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **176.00** | **176.67** (strike £597 -> £530) | **176.67** (strike £597 -> £530) | **177.00** (strike £598 -> £531) | **176.67** | not returned | **173.33** | **170.67** (strike £575 -> £512) | **177.33** (strike £573 -> £532) | **163.60** (strike £892 -> £818) | **209.33** | **217.00** | **217.00** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 15 Dec-17 Dec | 13 Jan-15 Jan | 14 Dec-18 Dec | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-19 Dec | 14 Dec-19 Dec | 20 Dec-23 Dec | 23 Dec-25 Dec | 24 Dec-26 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 27 Dec-29 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 8 Jan-13 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan | 31 Jan-7 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 279 |  |  |  | 281 | 281 | 281 |  | 277.8 | 281 |  |  |  | 279 |  | 281 | 281 | 281 | 281 | 281 | 281 | 281 | 277.8 | 281 | 281 | 281 | 254 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (25) | Terrace; free parking; Guest favourite; free cancellation |  |  | 288.5 |  | 288.5 | 288.5 | 288.5 |  |  |  |  |  |  |  |  |  |  |  | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 233 | 257.67 | 257.67 | 257.67 | 202.86 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  | 304.5 |  | 304.5 | 304.5 | 304.5 |  |  |  |  |  |  | 326.5 |  |  |  |  | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 286.6 | 294.67 | 294.67 | 294.67 | 322.29 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.85 (59) | Lift; 2 bath |  | 250.5 |  |  |  |  |  |  | 248.67 | 271 |  |  | 285.33 |  |  |  |  |  | 309.33 | 308 | 302.67 | 298.33 | 294.67 | 288.33 | 284.33 | 271.6 | 284.67 |  |  | 267.57 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 390.5 |  |  |  | 382.67 | 396.67 | 410.33 |  | 395.2 | 424 |  |  |  | 380.25 |  | 382.67 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 378.6 | 382.67 | 382.67 | 382.67 | 339.71 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 244.5 |  |  | 247 | 247 | 247 |  | 224.33 |  |  |  | 224.33 | 253.5 | 292.5 |  |  | 281.5 |  | 227 | 227 | 227 | 227 | 227 | 227 | 211.2 | 227 |  | 227 | 233.57 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  | 345 | 357 |  |  | 368.67 |  |  |  | 329.75 |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 327.8 | 333.33 | 333.33 | 333.33 | 293.43 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 587 |  |  |  |  |  | 215.67 | 206.67 | 206.6 | 201 |  | 213.33 | 202.29 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | Lift/Thames view; Superhost; free cancellation |  | 188 | 183.5 |  | 187.5 | 188 | 188 | 174.67 |  |  |  |  | 174.67 |  |  |  |  |  | 175.33 | 175.33 | 175.33 | 174.67 | 174.67 | 174.67 | 174.67 | 164 | 174.67 | 171 | 170.67 |  |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | Paid parking; townhouse |  | 227 | 264 |  | 264 | 264 | 264 |  | 212.67 |  |  |  |  |  |  |  |  |  | 250 | 250 | 250 | 250 | 250 | 250 | 250 | 238.4 | 250 | 250 | 250 | 222.43 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Guest favourite | 335 | 326 | 310 | 296 | 310 | 310 | 322.5 | 306 | 306 | 309 | 330.5 | 291.8 | 348.67 | 390 | 390 |  | 360 | 390 | 298.33 | 290 | 290 | 298.33 | 306.67 | 315 | 306.67 | 289 | 298.33 | 306.67 | 290 | 277.86 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | Lift/balcony/paid parking; since 11 Dec (replaces 1684834789445533643, still not bookable 14 Dec) |  | 192.5 | 231.5 | 186.25 | 231.5 | 231.5 | 231.5 | 190 | 190 |  |  |  |  |  |  |  |  | 250.5 | 229 | 229 | 229 | 229 | 229 | 229 | 229 | 223 | 229 | 229 | 229 | 203.14 |
| **Comp median (n)** | | | 4.81 (18.5) | | **335.00** (1) | **235.75** (6) | **276.25** (6) | **287.50** (4) | **264.00** (7) | **264.00** (7) | **264.00** (7) | **281.00** (5) | **264.83** (8) | **309.00** (5) | **330.50** (1) | **291.80** (3) | **285.33** (7) | **326.50** (3) | **341.25** (2) | - (0) | **344.88** (4) | **335.75** (4) | **287.83** (10) | **269.33** (10) | **281.00** (11) | **281.00** (11) | **281.00** (11) | **269.33** (12) | **269.33** (12) | **255.00** (12) | **269.33** (12) | **281.00** (9) | **257.67** (11) | **254.00** (11) |
| Wider 2-bed sample median (n) | | | | | 395.00 (27) | 285.50 (47) | 262.75 (50) | 286.50 (37) | 252.75 (46) | 247.00 (43) | 250.50 (47) | 274.00 (41) | 267.83 (48) | 304.33 (49) | 327.00 (39) | 297.40 (43) | 321.67 (41) | 355.00 (35) | 391.50 (30) | 451.00 (14) | 394.75 (30) | 378.75 (26) | 233.00 (53) | 232.00 (48) | 236.33 (49) | 234.67 (52) | 250.00 (55) | 241.67 (49) | 237.00 (53) | 230.00 (57) | 233.00 (51) | 253.83 (56) | 233.00 (47) | 210.00 (48) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5.0 (4)** | | 6 | | | not returned | not returned | not returned | **264.25** (strike £1,217 -> £1,057) | not returned | not returned | not returned | **267.00** (strike £915 -> £801) | **255.67** | **269.33** | **310.50** | **264.60** | not returned | not returned | not returned | **541.00** (strike £609 -> £541) | not returned | not returned | **214.67** | **215.00** (strike £733 -> £645) | **211.00** (strike £718 -> £633) | **207.33** | **206.33** (strike £701 -> £619) | **201.00** (strike £683 -> £603) | **199.00** (strike £676 -> £597) | **186.60** (strike £1,040 -> £933) | **207.00** (strike £672 -> £621) | **244.00** (strike £828 -> £732) | **242.00** (strike £835 -> £726) | not returned |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### Reyhan's 13 Dec edits (new; from `get_user_logs` and the override list)
All were saved on 3064856 and copied to 3090701:
- **13-16 Dec -5%, min 3** (16:32:16Z). This replaces the 10 Dec -2% / min 2.
- **17-18 Dec: price override removed, min 2** (16:32:23Z).
- **3-7 Jan -6%, min 3** (16:32:34Z).
- **10-14 Jan -6%, min 3** (16:32:45Z).

These were saved **after** the 15-22 Dec booking was made on 13 Dec. The booking's time of day is NOT CHECKED. Still live from earlier edits:
- 19-21 Dec +5%;
- 22-26 Dec -2%;
- 27 Dec-1 Jan -3%;
- 2, 8-9 and 15-31 Jan -5% (Reyhan, 9 Dec);
- 1-12 Feb -5%.

The 14-16 Dec -5% now has no sellable night to act on. 15-21 Dec is sold, and 14 Dec is `unbookable=1` because min 3 runs into the 15 Dec check-in. So **tonight (14 Dec) is unsold and cannot sell** under min 3.

### NEW stay 15-22 Dec (Airbnb, booked 13 Dec): where the paid rate sits
Smoobu figures, per the coordinator's live read and `prices.csv` booked_adr 110.44:
- room £773.06 = **£110.44/night**;
- cleaning £150 on top;
- total **£923.06 = £131.87/night all-in**;
- Airbnb host fee £143.08 = exactly 15.5% of £923.06.

Comp cells include cleaning, so the like-for-like figure is **£131.87**.

| Benchmark, 15-22 Dec (7 n) | n | Median | Ours all-in £131.87 | Ours room £110.44 |
|---|---|---|---|---|
| **Kept comps, same 7 nights** | **1** (only 18518346 returned, £280.00) | 280.00 | **P0, -52.9%** | -60.6% |
| Wider 2-bed sample, same 7 nights (1.3 km box) | 19 | **233.57** (lowest £165.71) | **P0, -43.5%** (£33.84 under the cheapest) | -52.7% |
| Kept comps, sub-stays today: 15-17 / 15-18 / 16-19 Dec | 7 / 6 / 3 | 216.00 / 271.17 / 348.00 | -39% / -51% / -62% | |
| Quality line (median 233.57 x 0.85) | | 198.53 | **-33.6% under the line** | |
| PriceLabs market (2 BR, 15-21 Dec) | 112 | P25 avg 189.0 / P50 avg 232.9 (38-64% occ) | | **below P25; -52.6% vs P50** |

- **Against our own price:** PriceLabs `booked_price` on 3090701 for 15-21 Dec was 172/174/180/189/211/198/197 = £1,321 (£188.71/n, about market P25). The room paid is **0.585x** that.
  - Policy expectation (weekly -15% only): £1,122.85. Paid is **31.2% under** it, so the gap beyond the 15% weekly discount is a leak.
  - Adding the hidden Airbnb layers (x0.765, a-airbnb-rules) then the weekly -15% (x0.650) gives £858.65. Paid is still **10.0% under** that.
- Yesterday, at 07:08Z before the booking, Airbnb showed **3090701 at £184.33/n for 15-18 Dec and £202.67 for 18-21 Dec** (all-in), and the comps were P0-P43 around us. The 7-night all-in rate of £131.87 is 28-35% under our own displayed 3-night rates.
- **Finding:** the stay sold **at P0, 43.5% under the 7-night wider median and 52.9% under the only kept comp, and below every 2-bed listing priced for those nights.** The comps were nowhere near that low. A special offer, a stacked discount, or a weekly/monthly mix are all possible; which one applies is NOT CHECKED here (t-p13-special-offer).
- **Supported: no price change (stay sold).** One-line reason: comps priced these nights at £165-458 all-in, so this rate reflects how the stay was discounted, not the market.

### The overnight moves: what caused them, and are they supported?
Verified (reason=true):
- **3064856, 22 Dec (Booked): 187 -> 256.** Base 270, seasonality 0%, demand -3% -> 261, **OBA +0%** (it was -20%), **no Booking Recency factor** (it was -9%), DSO -2% -> 256.
- **3090701, 3 Jan: 156 -> 169.** 270, seasonality -14% -> 232, demand -7% -> 215, **OBA -16%** -> 180, **DSO -6% (Reyhan, new)** -> 169. **No Booking Recency factor.** On 13 Dec this listing carried recency -9%.

So January's **+8% to +10% is the Booking Recency factor dropping out** (x1/0.91 = +9.9%), because a booking now exists within the last 15 days. Reyhan's -5% -> -6% takes about 1% back. It is not an OBA change: OBA is still -16%. Nobody switched the factor off; there is no log entry, and the 13 Dec proposal t-p13-recency-0512 was not actioned.

| Move | Nights' status | Supported? |
|---|---|---|
| 3064856 15-21 Dec +33% to +40% (229-289) | **not sellable** (`available` False; the linked twin holds the 15-22 Dec stay) | **Moot: 0 revenue effect.** For 3064856 these are inferred to be the same two factors (recency gone, OBA off); not pulled. If the stay cancelled, the reopened 15-17 Dec would show about (229+231) x 0.765 + 150 = **£250.95/n (estimate), +16.2% over the 216.00 comp median (n=7)**. That is not supported for a 4.31 listing (line £183.60). 18-21 Dec would sit inside the view/lift comps (312-447). |
| 3064856 22 Dec-2 Jan +10% to +37% | Booked (Booking.com 22-27 Dec) / Blocked (twin's Airbnb stay 27 Dec-3 Jan) | Moot (sold). Cause verified on 22 Dec. |
| **3090701 22-28 Dec +50%/+51%** (22 Dec 187 -> 282) | Blocked (twin's Booking.com stay) / Booked 27-28 Dec | Moot (sold). The +50% is about 10% more than 3064856's +37% on the same nights; that extra is NOT CHECKED (3090701 22 Dec breakdown not pulled). |
| **Both twins 3-11 Jan +8% to +10%** (3064856 3 Jan 149 -> 162; 3090701 156 -> 169) | open, min 3 | **Supported, and still short on 3064856** (table below). |

**Today, 3-13 Jan:**

| Stay | 3064856 Airbnb (13 Dec) | 3090701 Airbnb (13 Dec) | Comp median (n) | 3064856 pctl / vs med / vs line | 3090701 pctl / vs med / vs line | PL avg 3064856 / 3090701 vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| 3-6 Jan | 176.00 (166.33) | 181.33 (171.67) | 219.33 (8) | P38 / -19.8% / **-5.6%** | P38 / -17.3% / -2.7% | 164.7 / 171.7 vs 200.0 (23%) |
| 4-7 Jan | 176.67 (167.00) | 182.33 (172.33) | 208.67 (9) | P33 / -15.3% / -0.4% | P44 / -12.6% / +2.8% | 165.3 / 172.7 vs 198.7 (22%) |
| 5-8 Jan | 176.67 (167.00) | 182.33 (172.33) | 208.67 (9) | P33 / -15.3% / -0.4% | P44 / -12.6% / +2.8% | 165.3 / 172.7 vs 199.0 (21%) |
| 6-9 Jan | 177.00 (167.00) | 182.67 (172.00) | 208.67 (9) | P33 / -15.2% / -0.2% | P33 / -12.5% / +3.0% | 165.7 / 173.3 vs 201.0 (20%) |
| 7-10 Jan | 176.67 (166.33) | 182.67 (171.33) | 219.33 (8) | P25 / -19.5% / **-5.2%** | P25 / -16.7% / -2.0% | 165.3 / 173.0 vs 202.0 (19%) |
| 8-11 Jan | 173.33 (163.33) | 179.33 (168.33) | 208.67 (9) | P22 / -16.9% / -2.3% | P22 / -14.1% / +1.1% | 161.0 / 168.7 vs 202.7 (16%) |
| 9-12 Jan | 170.67 (167.67) | 176.00 (173.00) | 208.67 (9) | P22 / -18.2% / **-3.8%** | P33 / -15.7% / -0.8% | 157.3 / 164.7 vs 201.7 (14%) |
| 10-13 Jan | 177.33 (178.33) | 183.00 (184.33) | 208.67 (9) | P44 / -15.0% / 0.0% | P44 / -12.3% / +3.2% | 156.7 / 163.7 vs 201.3 (13%) |
| 3-8 Jan (5 n) | 163.60 (153.20) | 169.40 (158.80) | 188.40 (9) | P44 / -13.2% / +2.2% | P44 / -10.1% / +5.8% | 164.8 / 172.0 vs 199.8 (22%) |
| 8-10 / 9-11 / 10-12 / 11-13 / 12-14 / **13-15 Jan (default)** | not returned (min 3) | not returned | 238.75 (6) / 238.75 (6) / 233.50 (7) / 233.50 (7) / 238.75 (6) / **238.50 (6)** | | | 13-15 Jan PL 172.5 / 163.5 vs P50 201 (13%) |
| 14-17 / 21-24 / 28-31 Jan | 209.33 / 217.00 / 217.00 | 201.33 / 208.00 / 208.00 | 217.00 (8) / 235.67 (7) / 234.00 (9) | P50 -3.5% / P29 -7.9% / P44 -7.3% (all above line) | P38 -7.2% / P14 -11.7% / P33 -11.1% | |

- **Market percentiles (PriceLabs only):**
  - 3064856 3-9 Jan 162-167 vs market P25 155-161: **now P25-P50** (it was below P25 yesterday).
  - **10-11 Jan 153 / 156 are still below P25** (156 / 158).
  - 3090701 3-9 Jan 169-175 is P25-P50.
- **Supported:**
  - **Keep the +8% to +10% from the recency drop-out.**
  - **Revert Reyhan's new 13 Dec -6% on 3-7 and 10-14 Jan (confirm or revert), i.e. about +6.4% on those nights. Range 0% to +10% for 3064856; 0% to +6.4% for 3090701.**
  - Estimates at +6.4% (room part scaled):
    - 3064856: 3-6 Jan £184.04 (-16.1%, line -1.3%); 4-7 Jan £184.75 (-11.5%, +4.2%); 9-12 Jan £178.37 (-14.5%, +0.6%); 10-13 Jan £185.46 (-11.1%, +4.6%).
    - 3090701: 3-6 Jan £189.72 (-13.5%, +1.8%); 4-7 Jan £190.78 (-8.6%, +7.6%).
  - The twin gap stays about 3% (3090701 dearer in January): different, not identical, as policy `listing_facts.P13.twin_listings` asks.
  - **Hold 14-31 Jan (0%):** P29-P50 on 3064856 and above the line.
  - `recommend` (63% vs 39%, q -0.15) gives "raise +10%" on every January stay. I cap it at the revert, because the +24 pt lead comes from sold December nights, not January pickup (market occupancy is 13-23%).
- **One-line reason:** comps held (3 cut 4-9%) while both twins sit at P22-P44 and 3064856 sits at or under its quality line on all 8 stays from 3-6 to 10-13 Jan (0.0% to -5.6%), so Reyhan's extra -6% has no comp support. The recency drop-out only took the flat back to where comps put it.

### a-p13-base-0312 (base 270 vs PriceLabs recommended 250): keep 270, fourth day
At base 250 (x0.926), 3064856 would be: 3-6 Jan **£166.67 (-24.0%, -10.6% under the line)**; 4-7 Jan £167.28 (-19.8%, -5.7%); 9-12 Jan £161.73 (-22.5%, -8.8%). The cut is not supported. One-line reason: 3064856 is already at or under its line on 3-12 Jan at base 270, and comps did not fall.

### December default stays (all sold)
- **18-20 Dec (Fri-Sun):** comps 365.25 (n=2; lift/view comps only); wider set 294.50 (n=19).
- **15-17 Dec (Tue-Thu):** 216.00 (n=7); wider 225.00 (n=43).
- Both twins not returned on either stay (sold).
- Peak dates: n=0-1 kept comps on 19-21, 23-27 Dec and NYE.
- **Supported: no action (0%).**

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 4 reviews; Airbnb capacity 6)

**Overrides live today** (`get_listing_date_overrides`):
- **14-16 Dec -2%, min 3** (Reyhan 13 Dec 01:32Z: still on).
- 17-18 Dec +5%, min 2.
- 19-20 Dec 0%, min 3.
- 21-25 Dec -5% (booked nights).
- **26 Dec +100%, min 1 (still on).**
- 27-31 Dec min 5-6 (no price change).
- **Reyhan's -5% (9 Dec) is still on for 1-2, 8-9 and 15-31 Jan.** **NEW (Reyhan 13 Dec 16:34:20Z / 16:34:29Z): 3-7 Jan and 10-14 Jan deepened to -6%, min 3.**
- 1-12 Feb -2%, min 4.
- Last refresh/push 13 Dec 16:34:45Z.

PriceLabs `price` 13 -> 14 Dec: 15-18 Dec +0.8% / 0% / -1.6% / -1.6%; 26 Dec 510 -> 510; **3-9 Jan -1.4% to +1.0% (207/220/218/209/204/203/205)**; 10-13 Jan -1.4% to -1.6%. Tonight (14 Dec) is 261, min 3, bookable.

| Stay | Ours today (13 Dec) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (occ) | `recommend` |
|---|---|---|---|---|---|---|---|
| **18-20 Dec (Fri-Sun default)** | not returned (19 Dec booked) | 335.00 (1) | comps only | | (27, 395.00) | 308.0 vs 224.5 (46%) | |
| **15-17 Dec (Tue-Thu default)** | not returned (min 3; PL 260/244) | **235.75 (6)** | comps only | | (47, 285.50) | 252.0 vs 211.5 (39%) | |
| **13-15 Jan (30-day default)** | not returned (min 3; PL 210/208) | **276.25 (6)** | comps only | | (50, 262.75) | 209.0 vs 185.5 (15%) | |
| 14-17 Dec (same-day) | 267.00 (244.67) | 281.00 (5) | P40 / -5.0% | +11.8% | P44 | 255.0 vs 211.7 (41%) | raise +17.4% |
| **14-18 Dec (same-day, 4 n)** | **264.25** (strike £1,217 -> £1,057; 242.25) | **287.50 (4)** | **P25 / -8.1%** | **+8.1%** | P38 (37, 286.50) | 266.8 vs 212.8 (41%) | raise +17.4% |
| **15-18 Dec** | **255.67** (256.33) | **264.83 (8)** | **P50 / -3.5%** | **+13.6%** | P46 (48, 267.83) | 268.7 vs 213.0 (40%) | raise +17.4% |
| 16-19 Dec | 269.33 (271.67) | 309.00 (5) | P0 / -12.8% | +2.5% | P41 | 286.3 vs 217.0 (40%) | raise |
| 17-19 Dec (min 2) | 310.50 (314.50) | 330.50 (1) | P0 / -6.1% | +10.5% | P44 | 307.5 vs 219.5 (42%) | raise |
| 14-19 Dec (5 n) | 264.60 (242.40) | 291.80 (3) | P0 / -9.3% | +6.7% | P28 | 276.0 vs 214.8 (41%) | raise |
| **26 Dec (1 n)** | **541.00** (strike £609; 541.00) | **none returned (0)** | n=0 | | **P57** (14, **451.00**) | **510** vs P50 239 (43%) | (n=0) |
| **3-6 Jan** | 214.67 (216.67) | 287.83 (10) | **P10 / -25.4%** | **-12.3%** | P36 (53, 233.00) | 215.0 vs 191.7 (24%) | raise +17.4% |
| **4-7 Jan** | 215.00 (strike £733 -> £645; 217.33) | 269.33 (10) | **P10 / -20.2%** | **-6.1%** | P44 | 215.7 vs 187.7 (21%) | raise |
| **5-8 Jan** | 211.00 (212.33) | 281.00 (11) | **P9 / -24.9%** | **-11.7%** | P35 | 210.3 vs 187.0 (19%) | raise |
| **6-9 Jan** | 207.33 (208.00) | 281.00 (11) | **P9 / -26.2%** | **-13.2%** | P27 | 205.3 vs 189.0 (18%) | raise |
| **7-10 Jan** | 206.33 (206.00) | 281.00 (11) | **P9 / -26.6%** | **-13.6%** | P25 | 204.0 vs 190.0 (18%) | raise |
| 8-11 Jan | 201.00 (201.67) | 269.33 (12) | P8 / -25.4% | -12.2% | P27 | 197.3 vs 189.3 (16%) | raise |
| 9-12 Jan | 199.00 (209.00) | 269.33 (12) | P8 / -26.1% | -13.1% | P28 | 194.7 vs 185.0 (15%) | raise |
| 10-13 Jan | 207.00 (218.33) | 269.33 (12) | P17 / -23.1% | -9.6% | P35 | 193.3 vs 182.3 (15%) | raise |
| 8-13 Jan (5 n) | 186.60 (193.40) | 255.00 (12) | P8 / -26.8% | -13.9% | P26 | 197.6 vs 185.8 (16%) | raise |
| 14-17 Jan | 244.00 (244.00) | 281.00 (9) | P22 / -13.2% | +2.2% | P45 | 215.3 vs 192.7 (17%) | raise |
| 18-21 Jan | 242.00 (242.67) | 257.67 (11) | P36 / -6.1% | +10.5% | P53 | 213.0 vs 187.0 (14%) | raise |
| **31 Jan-7 Feb (booked, Airbnb, made 8 Dec)** | **paid £160.77 all-in** (room £975.36 + £150 cleaning = £1,125.36 / 7; room £139.34/n) | **254.00 (11)**, range 202.29-339.71 | **P0 / -36.7%** (room only -45.1%) | -25.5% | **P21** (48, 210.00) | 218.9 vs 195.0 (8%) | n/a (booked) |

The line is comp median x 0.85 (my judgement; the tool gives x1.074). `recommend` (lead +17 pts) gives raise +17.4% everywhere because it uses the +0.074 quality term, which ignores the 14.5-review gap.

### 14-18 Dec (Reyhan's -2% on 14-16 Dec): hold, 0% to +2%
- **Airbnb now shows £264.25/n for 14-18 Dec (P25, -8.1%, +8.1% over the line)** and £255.67 for 15-18 Dec (P50, -3.5%, +13.6%). Comps were flat to -3.7%. Same-day stays price at factor 0.85 instead of 0.765, which is why 14-xx is +9% on yesterday; the 15-xx stays did not move.
- **Supported: hold (0%); reverting the -2% (+2%, confirm or revert) is within range but no longer needed.** Estimates at +2%: 14-18 Dec £268.78 (-6.5%); 15-18 Dec £259.78 (-1.9%, +15.4% over the line).
- **One-line reason:** at P25-P50 and 8-14% above its line, a 4-review flat 0-4 days out sits where the comps put it. Yesterday it sat on the line.

### 26 Dec (510, +100% DSO, min 1): hold at 510 (0%), range -5% to 0%; low confidence
- Airbnb shows £541 (unchanged). Room equivalent about £391.
- Like-for-like comps: **n=0 (tenth day).**
- Wider one-night 2-beds: n=14, median **£451.00** (13 Dec £358.00); **ours P57**. Lower half £210-£395; upper half £507-£846.
- Booking.com about £587 room at the +15% markup, computed from policy; **NOT CHECKED** live.
- **One-line reason:** we sit mid-pack in the only one-night sample, and there is no like-for-like comp to justify a cut. The +100% itself stays **confirm or revert**.

### January: Reyhan's -5% is still on; NEW -6% on 3-7 and 10-14 Jan. Supported: +15% on 3-9 Jan, +10% on 10-14 Jan, +5% on 15-31 Jan
- **Today:** every stay from 3-6 to 10-13 Jan is **P8-P17, -20.2% to -26.6% vs median (n=10-12), and under the x0.85 line on all 9 (-6.1% to -13.9%)**. Comps were flat, and 27538942 (£382.67) returned on 3-6 Jan. We **fell 3.5-5.2% on 9-13 Jan** with Reyhan's -6%. In PriceLabs terms we are 4-15% over market P50, but at 15-24% market occupancy, and PriceLabs' market set mixes bedroom counts.
- **Supported:**
  - **+15% on the 3-9 Jan nights** (range +15% to +20%). This is unchanged from yesterday. Even at +15% four of seven stays stay 1.5-3.8% under the line. Estimates:
    - 3-6 Jan £239.37 (-16.8%, line -2.2%);
    - 4-7 Jan £239.75 (-11.0%, +4.7%);
    - 6-9 Jan £230.93 (-17.8%, -3.3%);
    - 9-12 Jan £221.35 (-17.8%, -3.3%).
  - **+10% on 10-14 Jan:** revert the -6% plus about 4%. Estimate: 10-13 Jan £222.70 (-17.3%, line -2.7%).
  - **+5% on 15-31 Jan:** revert -5%. Estimates: 14-17 Jan £253.70 (-9.7%, +6.2%); 18-21 Jan £251.60 (-2.4%).
  - Reyhan's 13 Dec -6% edits are **confirm or revert**.
- **One-line reason:** comps held while a 5.0-rated flat sits 20-27% under its like-for-like median and below even a review-discounted line on every early-January stay. Reyhan's -6% pushed it further down with no comp support.

### 31 Jan-7 Feb Airbnb booking (made 8 Dec): sold well below every comp. Correction to yesterday's figure
- The Smoobu total **£975.36 is the room only; cleaning £150 is on top** (host fee £174.43 = exactly 15.5% of £1,125.36, the same pattern as P13's stay). Yesterday I treated £975.36 as cleaning-inclusive (£139.34/n). **The like-for-like all-in figure is £160.77/n.**
- Against comps (checked 07:07:57Z): **P0, -36.7% vs median £254.00 (n=11)**, and £41.52 under the cheapest kept comp (£202.29). Wider 2-bed sample: **P21** (n=48, median £210.00). Market P50 195.0 at **8% market occupancy**.
- **Supported: no change (booked).** One-line reason: the finding is the Airbnb discount stack (a-airbnb-rules), not demand.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). All 60 nights 15 Dec-12 Feb are `Blocked`; nothing proposed. No logged edit 12-14 Dec. Last push 14 Dec 00:13Z (nightly).
- PriceLabs `price` 13 -> 14 Dec: range **-8.6% to +10.4%**. Moves of 4% or more:
  - **27 Dec 164 -> 181 (+10.4%)**;
  - **29 Dec 234 -> 215 (-8.1%)**;
  - **13 Jan 151 -> 138 (-8.6%)**;
  - 20 Dec 138 -> 130 (-5.8%);
  - 22 Dec 131 -> 125 (-4.6%).
- **Percentile, PriceLabs only** (Nearby Listings, 1 BR, n=212, median 193; my call today):

  | Date | Price (13 Dec) | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 24 Dec | 136 (139) | 161 / 199 (247 / 292) | below P25 | -32% | 41% |
  | 25 Dec | 142 (145) | 162 / 203 (248 / 293) | below P25 | -30% | 41% |
  | 26 Dec | 151 (153) | 169 / 207 (257 / 297) | below P25 | -27% | 48% |
  | 27 Dec | 181 (164) | 171 / 211 (262 / 300) | P25-P50 | -14% | 50% |
  | 28 Dec | 201 (204) | 175 / 218 (265 / 299) | P25-P50 | -8% | 65% |
  | 29 Dec | 215 (234) | 177 / 228 (271 / 341) | P25-P50 | -6% | 72% |
  | 31 Dec | 235 (232) | 177 / 221 (267 / 344) | P50-P75 | +6% | 71% |
  | 1 Jan | 208 (207) | 170 / 200 (240 / 300) | P50-P75 | +4% | 61% |
  | 2 Jan | 203 (204) | 156 / 185 (221 / 270) | P50-P75 | +10% | 43% |
  | 8 Jan | 141 (142) | 141 / 174 (213 / 260) | P25-P50 | -19% | 16% |
  | 9 Jan | 139 (140) | 138 / 171 (212 / 254) | P25-P50 | -19% | 15% |
  | 10 Jan | 134 (135) | 138 / 166 (213 / 246) | below P25 | -19% | 14% |
  | 7 Feb | 165 (166) | 141 / 172 (219 / 252) | P25-P50 | -4% | 16% |
  | 9 Feb | 161 (161) | 141 / 173 (218 / 254) | P25-P50 | -7% | 16% |
- **Supported: none (0%).** One-line reason: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); `available` False on all 60 nights. Nothing proposed.
- Last refresh/push **13 Dec 15:52:04Z** (daytime), and **no edit is logged** on the listing for 12-14 Dec. Today's moves come from that refresh. That it was an engine/manual refresh rather than an edit is an inference from the empty log.
- PriceLabs `price` 13 -> 14 Dec: range **-10.3% to +14.9%**.
  - **28 Dec 524 -> 470 (-10.3%)**;
  - **1 Jan 526 -> 479 (-8.9%)**;
  - **2 Jan 411 -> 454 (+10.5%)**;
  - 19 Dec -8.0%; 20 Dec -5.9%; 15-18 Dec -4.0% to -4.7%; 27 Dec 417 -> 397 (-4.8%);
  - **11 Feb 249 -> 286 (+14.9%; min stay 4 -> 3)**.
- **Percentile, PriceLabs only, NOT like-for-like** (compset = Nearby Listings, all bedroom counts):

  | Date | Price (13 Dec) | All-bedroom P25 / P50 (P75 / P90) | Band | vs P50 | Market occ | vs 3 BR category P50 462 (n=28, not date-specific) |
  |---|---|---|---|---|---|---|
  | 24 Dec | 292 (299) | 208 / 280 (351 / 459) | P50-P75 | +4% | 47% | -37% (below P25 358) |
  | 26 Dec | 348 (356) | 246 / 308 (405 / 495) | P50-P75 | +13% | 60% | -25% (below P25) |
  | 27 Dec | 397 (417) | 242 / 318 (406 / 505) | P50-P75 | +25% | 63% | -14% (P25-P50) |
  | **28 Dec** | **470 (524)** | 254 / 337 (410 / 492) | **P75-P90** | **+39%** | 68% | **+2% (P50-P75)** |
  | 31 Dec | 549 (553) | 256 / 322 (412 / 514) | above P90 | +70% | 72% | +19% (P75-P90) |
  | **1 Jan** | **479 (526)** | 234 / 285 (354 / 452) | **above P90** | **+68%** | 59% | **+4% (P50-P75)** |
  | **2 Jan** | **454 (411)** | 200 / 250 (304 / 374) | **above P90** | **+82%** | 47% | **-2% (P25-P50)** |
  | 8 Jan | 269 (264) | 157 / 199 (248 / 295) | P75-P90 | +35% | 28% | -42% |
  | 10 Jan | 230 (231) | 142 / 180 (226 / 289) | P75-P90 | +28% | 20% | -50% |
  | 7 Feb | 302 (305) | 159 / 198 (248 / 320) | P75-P90 | +53% | 21% | -35% |
  | 9 Feb | 277 (275) | 162 / 194 (245 / 295) | P75-P90 | +43% | 19% | -40% |
- **Supported: none (0%).** One-line reason: intentional block; the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (`id_map.json`: no listing; no rows in `listings.csv`). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Booking.com: NOT CHECKED** (AWS WAF since 10 Dec; not tried, not bypassed). This covers Booking.com comps, our Booking.com prices, P20's Booking.com capacity and the P20 26 Dec ~£587 figure, which is computed, not seen.
2. **P13 15-22 Dec: how the £110.44/n room rate was produced is NOT CHECKED here** (special offer / stacked discounts; see t-p13-special-offer). Like-for-like coverage is thin: n=1 kept comp for the full 7 nights; the wider set (n=19) carries the percentile. The booking's time of day vs Reyhan's 16:32Z edits is NOT CHECKED.
3. **Not pulled with reason=true:**
   - 3064856 15-21 Dec and 3 Jan;
   - 3090701 22 Dec (the extra ~10% over 3064856);
   - P20 any date (structure taken from the override list).

   The causes on those dates are inferred from the two breakdowns I did pull.
4. **P20 same-day factor 0.85** (vs 0.765) on 14-xx Dec stays is observed, not explained. Same-day comp sets are thinner (n=3-5) because two comps do not take same-day stays.
5. **P20 26 Dec:** n=0 like-for-like for the tenth day.
6. **Comps not returned:** the reading that they were booked is inference. 1436773605049626293 lost the "Guest favourite" text on its page (page-text check only).
7. **P20 31 Jan-7 Feb:** I now read the Smoobu total as room-only (cleaning on top, from the 15.5% host-fee arithmetic and the coordinator's P13 correction). This corrects yesterday's £139.34 all-in to £160.77 all-in. The guest's exact Airbnb total is NOT CHECKED.
8. P20 Airbnb capacity 6 vs 4 in policy (26th day): who changed it is NOT CHECKED. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
9. Supported-move figures are estimates that scale the room part of the Airbnb total. They treat 8-9 Jan (-5% DSO) like the -6% nights.
10. P02 and P03 percentiles are PriceLabs only. P03's compset mixes bedroom counts, and its 3 BR figures are not date-specific. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
