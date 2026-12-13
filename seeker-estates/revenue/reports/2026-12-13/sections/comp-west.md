# Competitor positioning: WEST + HERTS (D = 2026-12-13)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only; no update, delete, accept, refresh or sync tool was called. PriceLabs: **9 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 10-13 Dec) for 3064856, 3090701, 3547481 and 2999946: 3 entries. **NEW: Reyhan, 13 Dec 01:32:41Z, P20 (3547481) DSO 14-16 Dec -2%, min stay 3.** The other two are the known 10 Dec 18:35:40Z P13 13-18 Dec -2% (min 2) on 3064856, copied to 3090701 as its child. **Nothing was logged on 3090701 itself**, so its overnight cut is the engine, not an edit.
2. `get_listing_prices` reason=true, 3090701, 14 Dec.
3. `get_listing_prices` reason=true, 3090701, 10 Jan.
4. `get_listing_prices` reason=true, 3064856, 10-11 Jan.
5. `get_listing_prices` reason=true, 3547481, 15 Dec.
6. `get_listing_prices` reason=true, 3547481, 3 Jan.
7. `get_neighbourhood_data` (detail) 2999946 (P02): 1 BR median 192 (n=212).
8. `get_neighbourhood_data` (detail) P03 Channex listing: compset mixes all bedroom counts; 3 BR category n=28, median 463.
9. `get_customizations` 3090701 (occupancy_based_adjustment, booking_factor).
- P13 and P20 market percentiles come from the market agent's verbatim `get_neighbourhood_data` files of this morning (3064856 07:06:47Z: 2 BR median 217, n=112; 3547481 07:08:16Z: 2 BR median 251, n=148). I did not call them again.

**OTAs:**
- **Airbnb:** 28 listing pages (23 comps, our 3, the retired 1684834789445533643 and 1761224847419174970) fetched **2026-12-13 07:06:43-07:07:28Z**, all HTTP 200. Searches ran **07:08:03-07:15:06Z** with the same scripts, search boxes and 4-adult search parameter as 18 Nov-12 Dec, 0 failed requests. Today is Sunday, so the default stays are **18-20 Dec** (next Fri-Sun), **15-17 Dec** (Tue-Thu) and **12-14 Jan** (30 days out). I kept every 12 Dec stay that has not started (13-15 and 13-16 Dec dropped) and added 12-14 Jan for both. Four search workers ran from both ends of the stay list; once every stay was covered I stopped those four processes (my own, by PID) and kept the first result per stay.
- **Booking.com: NOT CHECKED** (AWS WAF challenge since 10 Dec; not tried today, not bypassed).

**Method** (unchanged): price = Airbnb total / nights after any offer shown; it **includes the £150 cleaning** and any Airbnb guest fee. Taxes are not shown separately. **Date-badge exclusion kept:** results Airbnb returns for other dates (a badge such as "8-10 Jan") are dropped. **26 were dropped today, all on P13**: 3 kept-comp probes (1014671215040555613 on 19-21 Dec; 1201539290247676065 on 25-27 Dec; 1598588327559113265 on 26-27 Dec) plus 23 wide-sample results. None of ours were badged. Quality line = comp median x (1 + `quality_premium`). P13: `quality_premium(4.31 or 4.36, 4.75)` = **-0.15** (cap). P20: the tool gives **+0.074** (5.0 vs 4.815); I keep the judgement line at x0.85, because 4 reviews prove little. `recommend` inputs are kpi_pack 13 Dec (`pricelabs_occ_next_30_incl_blocks` / `market_occ_30`): **P13 40% vs 40%** (lead 0 pts; 12 Dec +4) and **P20 50% vs 34%** (lead +16; 12 Dec +17). For P13 I pass the real quality term (-0.15), so `recommend` raises only below P35. Airbnb factor = (total - £150) / sum of today's PriceLabs `price`: **0.765-0.767** at 28 days or less, **0.810-0.811** on 5-night stays and 9-12 Jan, **0.857-0.859** straddling day 28, **0.900-0.901** beyond. It fits `price`, not `user_price` (3090701 3-9 Jan: 0.766 on price, 0.741 on user_price), so **the 13 Dec 06:45Z twin push and P20's 01:33Z push are already what Airbnb guests see.**

**Comp sets: same ids as 12 Dec, none replaced.** P13: 11 ids, incl. **18518346** (since 10 Dec). P20: 12 ids, incl. **813089760121939738** (since 11 Dec). **Re-check of 1684834789445533643: still inactive.** It was not returned on any of today's 29 P20 stays (14 Dec-7 Feb), nor on 5 probes in a 0.2 km box at 07:10:13-07:10:20Z (21-24 Dec, 12-15 Jan, 25-28 Jan and 1-4 Feb with the 2-adult search parameter; 19-22 Jan with the 4-adult parameter). Its page is live (HTTP 200, sleeps 4) and shows **one new review (4.45 from 20 -> 4.48 from 21)**, so it hosted someone recently, but it is still not bookable on any date we probe. The replacement stays. All 23 kept comps were priced on at least one stay today.

**Ratings and reviews** (listing pages, 13 Dec):
- Three comps changed: 1598588327559113265 4.73 (15) -> **4.75 (16)**; 1568001017881493647 4.88 (24 -> 25); 1516006875488990547 4.76 (17) -> **4.78 (18)**.
- **Ours unchanged: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (4).**
- Comp medians: P13 **4.75 / 16**; P20 **4.815 / 18.5**.
- Review gaps: 3090701 **-5**, 3064856 **-3**, P20 **-14.5**.

**P20 Airbnb capacity: still 6 (25th day).** Our page shows `personCapacity` **6** at 07:07Z, against max 4 in policy `listing_facts.P20`. This stays **confirm or revert** for Corentin; I propose nothing. Searches use the 4-adult parameter and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 12 Dec (Airbnb):**
- **P13:** 166 comp pairs, all within **±5.7%**: 1411449348357673454 -5.7% on 8-11 Jan; 1568189670839493789 +3.2/+3.3% on 10-13 Jan; everything else within ±3%. **Two comps stopped being returned on the week before Christmas:**
  - 1599999559812004118 (4.86, paid parking) on every 14-22 Dec stay except 15-17 / 15-18 Dec.
  - 1014671215040555613 on 16-27 Dec.
  - They were neither badged nor repriced, so they were probably booked (inference).
- **Ours (P13):**
  - **3090701: -6.6% to -8.3% on every December stay, -11.3% to -14.8% on 3-11 Jan**, -8.7% on 10-13 Jan, -1.3% to -1.6% on 14-31 Jan.
  - 3064856: -0.9% to -1.8% in December, -0.4% to -0.6% on 3-8 Jan, **-6.5% / -10.0% / -10.8% on 8-11 / 9-12 / 10-13 Jan**.
- **P20:** 204 pairs, within ±19.1%. 789954794593691037 -19.1% on 23-25 Dec. 1316210326145130709 (lift, 2 bath) -7.1% to -8.3% on 15-23 Dec. 1516006875488990547 -7.5% on 20-23 Dec. 27538942 and 51380799 -3.2% / -3.4% on 14-18 Dec. The rest within ±3%. **Not returned today** (probably booked; inference):
  - 6488364 on 3-10 Jan;
  - 27538942 on 3-7 Jan;
  - 757342335233586120 on 14-18 Dec.
- **Ours (P20):** 14-19 Dec -0.2% to -3.4%; 26 Dec £547 -> £541 (-1.1%); 3-10 Jan +0.3% to +1.1%; 8-13 Jan -2.1% to -3.5%; 14-21 Jan 0% to +1.2%.

**Rows written:** I appended **3,019 rows** to `data/snapshots/2026-12-13/comps.csv` under `flock` on `.comps.csv.lock`. Another agent had already copied the file forward from 12 Dec, so I only appended; it now has 123,052 lines. My rows:
- kept comps: P13 385 (11 x 35 stays), P20 348 (12 x 29);
- ours: `P13:ours` 70, `P20:ours` 29;
- wider sample: `P13:wide` 1,050, `P20:wide` 1,132;
- `P20:probe` 5 (blank-price re-checks of 1684834789445533643).

I also appended **64 rows** (our Airbnb displayed prices) to `channel_checks.csv` under `.channel_checks.csv.lock` (now 2,110 lines). To find my rows, filter `source` on "comp-west", "checked 2026-12-13" and "stay <ci> to <co>". In those rows:
- "adults 4" is the search parameter, not a reservation guest count;
- a blank price with "NOT RETURNED" means the comp was not returned for that stay;
- "ALTERNATIVE-DATES" marks the badge case.

**Recompute check:** I loaded `snapshot.load('2026-12-13')`, filtered on stay, and ran `positioning.comp_summary`. It matches the tables:
| Listing, stay | Ours | n | Median | Percentile | vs median |
|---|---|---|---|---|---|
| P13 3064856, 15-17 Dec | £207.50 | 7 | 216.00 | P43 | -3.9% |
| P13 3090701, 4-7 Jan | £172.33 | 9 | 208.67 | P22 | -17.4% |
| P13 3064856, 8-11 Jan | £163.33 | 9 | 208.67 | P22 | -21.7% |
| P20, 14-18 Dec | £242.25 | 6 | 287.50 | P33 | -15.7% |
| P20, 6-9 Jan | £208.00 | 11 | 281.00 | P9 | -26.0% |
| P20, 31 Jan-7 Feb | £139.34 | 11 | 254.00 | P0 | -45.1% |

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-13 07:08-07:15Z)
- A blank cell means the comp was not returned for that stay (booked, min stay, or only offered for other dates). "Not returned" for us means booked/blocked, min stay not met, or unbookable.
- Strikethroughs are Airbnb's own display ("Last-minute discount" on our cards). Cleaning is INCLUDED in every cell.
- Platform: Airbnb. Check date: 2026-12-13. Search box centres: P13 51.50882, -0.23425; P20 51.49601, -0.01586. Exact per-stay check times are in `source`.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 15 Dec-17 Dec | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 12 Jan-14 Jan | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 14 Dec-19 Dec | 23 Dec-25 Dec | 24 Dec-27 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 30 Dec-1 Jan | 31 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 10 Jan-13 Jan | 3 Jan-8 Jan | 14 Jan-17 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (129) | Patio; Superhost; since 10 Dec (replaced 1761224847419174970, sleeps 4) |  |  |  |  |  |  | 312.33 | 312.33 | 312.33 | 312.33 | 312.33 |  | 322 |  | 289.6 |  | 488.67 |  |  |  |  |  | 347.67 | 347.67 | 347.67 | 347.67 | 347.67 |  | 347.67 | 347.67 | 347.67 | 325 | 347.67 | 347.67 | 347.67 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | Paid parking; Guest favourite; free cancellation |  | 207 | 244 | 244 | 244 | 244 | 198.67 | 198.67 |  |  |  |  |  | 207 |  | 207 |  |  |  |  |  |  | 235.67 | 235.67 | 235.67 | 235.67 | 235.67 | 244 | 235.67 | 235.67 | 235.67 | 229 | 235.67 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | Free parking; garden; free cancellation |  |  | 202 | 202 | 202 | 202 |  |  |  |  |  |  |  |  |  |  |  |  |  | 467 |  | 399.5 | 184.67 | 184.67 | 184.67 | 184.67 |  |  | 184.67 | 184.67 | 184.67 | 170.8 |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 247 | 255 | 255 | 239 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 230 | 230 | 230 | 230 | 230 | 255 | 230 | 230 | 224.67 | 210 | 225.33 | 229.67 | 234 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  |  |  | 197.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 180 | 181.33 | 185.33 | 192 |  | 183.67 | 186.67 | 180 | 167 | 203.33 | 207.33 | 204 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  | 162.5 | 149.5 | 152.5 | 167.5 | 146.5 | 151.67 |  |  |  |  |  |  | 162.5 |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 161.67 | 151.67 | 139.67 | 133 | 154.67 |  | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | none listed |  | 216 | 233.5 | 233.5 | 233.5 | 233.5 |  | 191 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 208.67 | 208.67 | 208.67 | 208.67 | 208.67 | 233.5 | 208.67 | 208.67 | 208.67 | 188.4 | 208.67 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5.0 (10) | Lift; skyline view | 447 | 431 | 446.5 | 459 | 468 | 433.5 |  | 416.67 | 422 | 427.33 |  |  |  |  |  |  |  |  |  |  |  |  | 444.67 | 444.67 | 444.67 | 450.67 | 456.67 | 477 | 456.67 | 450.67 | 436.33 | 433.2 | 430.33 | 430.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.6 (83) | Paid parking |  | 236.5 |  |  |  |  | 226.67 | 230 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5.0 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation | 283.5 | 283.5 |  |  |  |  |  | 268.67 | 268.67 | 268.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 316.67 | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | Paid parking; garden |  | 162.5 | 152.5 | 152.5 | 167.5 | 152.5 | 149.67 |  |  |  |  |  |  | 162.5 |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 161.67 | 151.67 | 141.67 | 133 | 161.67 |  | 161.67 |
| **Comp median (n)** | | | 4.75 (16) | | **365.25** (2) | **216.00** (7) | **233.50** (7) | **217.75** (8) | **233.50** (7) | **233.50** (7) | **198.67** (5) | **249.33** (6) | **312.33** (3) | **312.33** (3) | **312.33** (1) | - (0) | **322.00** (1) | **162.50** (3) | **289.60** (1) | **207.00** (1) | **488.67** (1) | - (0) | - (0) | **467.00** (1) | - (0) | **399.50** (1) | **219.33** (8) | **208.67** (9) | **208.67** (9) | **208.67** (9) | **219.33** (8) | **238.75** (6) | **208.67** (9) | **208.67** (9) | **208.67** (9) | **188.40** (9) | **217.00** (8) | **235.67** (7) | **234.00** (9) |
| Wider 2-bed sample median (n) | | | | | 289.00 (18) | 228.00 (45) | 197.50 (41) | 220.00 (41) | 216.00 (43) | 206.00 (41) | 205.67 (43) | 224.17 (48) | 241.33 (32) | 262.17 (26) | 258.33 (27) | 287.50 (15) | 271.33 (24) | 258.75 (24) | 276.80 (31) | 290.00 (20) | 314.50 (22) | 354.75 (14) | 444.00 (4) | 496.75 (8) | 745.00 (3) | 452.25 (12) | 221.17 (46) | 205.33 (41) | 218.00 (45) | 220.50 (46) | 215.67 (43) | 230.75 (42) | 209.33 (46) | 215.67 (41) | 204.33 (44) | 205.40 (43) | 205.83 (44) | 230.33 (48) | 217.17 (46) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | **228.00** (strike £510 -> £456) | **207.50** (strike £462 -> £415) | not returned | not returned | not returned | not returned | **183.67** (strike £621 -> £551) | **184.33** | **188.67** (strike £639 -> £566) | **198.00** (strike £672 -> £594) | **202.67** | **231.50** (strike £519 -> £463) | **204.67** | **226.50** | **174.60** (strike £953 -> £873) | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **171.67** (strike £579 -> £515) | **172.33** | **172.33** | **172.00** (strike £581 -> £516) | **171.33** (strike £578 -> £514) | not returned | **168.33** | **173.00** (strike £560 -> £519) | **184.33** | **158.80** (strike £866 -> £794) | **201.67** | **208.00** | **208.00** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | **228.00** | **207.50** (strike £462 -> £415) | not returned | not returned | not returned | not returned | **183.67** | **184.33** (strike £624 -> £553) | **188.67** (strike £639 -> £566) | **198.00** (strike £672 -> £594) | **202.67** | **231.50** | **204.67** (strike £696 -> £614) | **226.50** | **174.60** (strike £953 -> £873) | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **166.33** (strike £560 -> £499) | **167.00** (strike £563 -> £501) | **167.00** (strike £563 -> £501) | **167.00** | **166.33** (strike £560 -> £499) | not returned | **163.33** | **167.67** (strike £542 -> £503) | **178.33** | **153.20** (strike £834 -> £766) | **210.00** | **217.00** | **217.00** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 15 Dec-17 Dec | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 14 Dec-17 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-19 Dec | 14 Dec-19 Dec | 20 Dec-23 Dec | 23 Dec-25 Dec | 24 Dec-26 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 27 Dec-29 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 8 Jan-13 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan | 31 Jan-7 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Guest favourite |  |  |  |  |  | 281 | 279 | 281 | 281 |  | 277.8 | 281 |  |  |  | 279 |  | 281 | 281 | 281 | 281 | 281 | 281 | 281 | 277.8 | 281 | 281 | 281 | 254 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (25) | Terrace; free parking; Guest favourite; free cancellation |  |  | 288.5 | 288.5 | 288.5 |  |  |  |  |  |  |  |  |  |  |  |  | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 233 | 257.67 | 257.67 | 257.67 | 202.86 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  | 353 | 304.5 | 304.5 | 304.5 |  |  |  |  |  |  |  | 326.5 |  |  |  |  | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 286.6 | 294.67 | 294.67 | 294.67 | 322.29 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.85 (59) | Lift; 2 bath |  | 260 |  |  |  |  |  | 258 | 279.33 |  |  | 286.67 |  |  |  |  |  | 311.67 | 307.33 | 300.33 | 295.33 | 292.67 | 287 | 282.67 | 267.2 | 278.33 | 285 | 285.67 | 270.71 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  | 396.67 | 401 | 410.33 | 424 |  | 403.6 | 382.67 |  |  |  | 380.25 |  |  |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 378.6 | 382.67 | 382.67 | 382.67 | 339.71 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 244.5 | 247 | 247 | 247 | 224.33 | 214.5 | 224.33 |  |  |  | 206 | 253.5 | 292.5 |  |  | 281.5 |  | 227 | 227 | 227 | 227 | 227 | 227 | 211.2 | 227 |  | 227 | 233.57 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  |  |  | 345 | 347.5 | 357 | 368.67 |  | 349 | 333.33 |  |  |  | 329.75 |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 327.8 | 333.33 | 333.33 | 333.33 | 293.43 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 583.5 |  |  |  |  |  | 207.67 | 202.33 | 202 | 201.67 |  | 212.33 | 203.29 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | Lift/Thames view; Superhost; free cancellation |  | 188 | 184.5 | 185.5 | 188 | 174.67 |  |  |  |  |  | 179.67 | 202.5 | 206 |  |  |  | 175 | 175 | 175 | 174.67 | 174.67 | 174.67 | 174.67 | 163 | 173 | 172 | 169.67 |  |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | Paid parking; townhouse |  | 227 | 264 | 264 | 264 |  |  | 212.67 |  |  |  |  |  |  |  |  |  | 250 | 250 | 250 | 250 | 250 | 250 | 250 | 238.4 | 250 | 250 | 250 | 222.43 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Guest favourite | 335 | 326 | 310 | 310 | 322.5 | 306 | 296 | 306 | 309 | 330.5 | 291.8 | 348.67 | 390 | 390 |  | 360 | 390 | 298.33 | 290 | 290 | 298.33 | 306.67 | 315 | 306.67 | 289 | 298.33 | 306.67 | 290 | 277.86 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | Lift/balcony/paid parking; since 11 Dec (replaces 1684834789445533643, still not bookable 13 Dec) |  | 192.5 | 231.5 | 231.5 | 231.5 | 190 | 186.25 | 190 |  |  |  |  |  |  |  |  | 250.5 | 229 | 229 | 229 | 229 | 229 | 229 | 229 | 223 | 229 | 229 | 229 | 203.14 |
| **Comp median (n)** | | | 4.81 (18.5) | | **335.00** (1) | **244.50** (7) | **264.00** (7) | **264.00** (7) | **264.00** (7) | **281.00** (7) | **287.50** (6) | **269.50** (8) | **309.00** (5) | **330.50** (1) | **320.40** (4) | **286.67** (7) | **290.00** (4) | **292.50** (3) | - (0) | **344.88** (4) | **335.75** (4) | **281.00** (9) | **269.33** (10) | **281.00** (11) | **281.00** (11) | **281.00** (11) | **269.33** (12) | **269.33** (12) | **252.80** (12) | **268.00** (12) | **283.00** (10) | **269.33** (12) | **254.00** (11) |
| Wider 2-bed sample median (n) | | | | | 399.75 (28) | 290.00 (50) | 256.50 (46) | 247.00 (49) | 248.75 (46) | 290.83 (46) | 290.25 (43) | 271.17 (46) | 292.50 (44) | 327.75 (40) | 309.50 (50) | 317.83 (46) | 329.00 (37) | 345.00 (28) | 358.00 (14) | 394.50 (23) | 378.75 (24) | 236.67 (56) | 229.00 (49) | 236.67 (54) | 239.50 (52) | 243.67 (54) | 243.17 (52) | 247.00 (51) | 225.00 (57) | 236.33 (51) | 263.83 (56) | 228.00 (50) | 211.29 (47) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5.0 (4)** | | 6 | | | not returned | not returned | not returned | not returned | not returned | **244.67** | **242.25** | **256.33** | **271.67** (strike £933 -> £815) | **314.50** (strike £713 -> £629) | **242.40** | not returned | not returned | not returned | **541.00** | not returned | not returned | **216.67** (strike £738 -> £650) | **217.33** (strike £740 -> £652) | **212.33** | **208.00** | **206.00** | **201.67** | **209.00** (strike £680 -> £627) | **193.40** | **218.33** | **244.00** (strike £827 -> £732) | **242.67** (strike £834 -> £728) | not returned |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight, and why
PriceLabs `price`, 12 Dec -> 13 Dec (raw price files). Both twins were refreshed and pushed **13 Dec 06:45:20/22Z** (the last refresh was 11 Dec 07:50Z). No edit is logged on either listing after 10 Dec 18:35:40Z.

| Nights | 3064856 | 3090701 | Cause (reason=true today) | Status |
|---|---|---|---|---|
| 14-21 Dec | 179/176/179/184/191/214/201/200 -> **177/172/174/180/189/211/198/197** (-1.0% to -2.8%) | **195/192/195/200/208/233/219/218 -> 177/172/174/180/189/211/198/197 (-9.1% to -10.8%)** | 3090701: **Booking Recency (custom) -9%** now applies, on top of OBA -20% and Reyhan's DSO -2% | open, min 2 |
| 22-26 Dec | -1.0% to -5.9% | -9.2% to -13.1% | engine | sold (Booking.com 22-27 Dec on 3064856) |
| 27 Dec-2 Jan | -1.4% to -4.0%; 2 Jan +6.7% | -8.9% to -20.6% (31 Dec 292 -> 240) | engine | sold (Airbnb 27 Dec-3 Jan on 3090701) |
| 3-9 Jan | -0.6% to -1.3% (149-153) | **185-189 -> 156-160 (-14.9% to -15.7%)** | 3090701: recency -9% plus a deeper OBA (-16% on 10 Jan, against -10% on 3 Jan yesterday) | open, min 3 |
| **10 Jan** | **156 -> 142 (-9.0%)** | **175 -> 148 (-15.4%)** | **both: Booking Recency -9% now reaches 10 Jan** | open, min 3 |
| **11 Jan** | **169 -> 144 (-14.8%)** | 163 -> 151 (-7.4%) | **3064856: recency -9% now reaches 11 Jan** | open, min 3 |
| 12 Jan | 174 -> 162 (-6.9%) | 168 -> 170 | engine | open |
| 13-31 Jan | -1.1% to +0.5% | -1.1% to -2.9% | window roll | open |

**Breakdowns (reason=true, today):**
- **3090701, 14 Dec (177):** base 270, seasonality -5% -> 255, demand -3% -> 247. Then **OBA -20%** -> 198, **Booking Recency (custom) -9%** -> 180, **DSO -2%** -> **177**. Uncustomised 247; PriceLabs "optimal" 251.
- **3090701, 10 Jan (148):** 270, seasonality -18% -> 221, demand -8% -> 204. Then **OBA -16%** -> 171, **recency -9%** -> 156, **DSO -5%** -> **148**. Yesterday's 3 Jan breakdown on this listing had **OBA -10% and no recency factor**. So the uniform -9% to -11% is **the Booking Recency factor switching on for the twin**, and on 3-10 Jan a deeper OBA step on top. The OBA step is inferred: today's 3 Jan breakdown was not pulled.
- **3064856, 10 Jan (142) / 11 Jan (144):** 221 / 221, demand -8% / -6% -> 204 / 208. Then **OBA -20%** -> 163 / 166, **recency -9%** -> 149 / 152, **DSO -5%** -> **142 / 144**. Yesterday its recency factor was **-8% and stopped at 9 Jan**. Today it is -9% and reaches 10-11 Jan (both 28-29 days out). Uncustomised 204 / 208.
- **Settings (get_customizations 3090701):** OBA on, type "recommended" (shown as **Market Driven**). Booking Recency on, **default**: "Gradual discount from 5% (no bookings in the last 15 days) up to 15% (no bookings in the last 45 days), affecting prices for the next 30 days". No log entry, so this is the default factor deepening as booking-free days accumulate (the fourth quiet day running), not a new setting. Reyhan's 13-18 Dec -2% and January -5% are both still on.

### Finding: the twins are now priced IDENTICALLY on 14-21 Dec
- PriceLabs: 3064856 and 3090701 are **the same on every night 14-21 Dec** (177/172/174/180/189/211/198/197). On Airbnb, **all 10 priced December stays have the same total on both listings**: 15-17 Dec £415 / £415; 16-19 Dec £566 / £566; 14-19 Dec £873 / £873; 18-20 Dec £456 / £456. Only the strikethrough display differs.
- Yesterday 3090701 was 6-7% dearer on these stays. Policy `listing_facts.P13.twin_listings`: "keep slightly different photos and prices or Airbnb blocks them as duplicates; ... never making them identical."
- **Supported: restore a gap by undoing the recency factor on 3090701 (see below). Do not lift the two by the same amount.**

### Default stays
| Default stay | Ours (both twins) | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| **18-20 Dec (Fri-Sun)** | **£228.00** (3090701 strike £510 -> £456): P0, -37.6% | **365.25 (2)**: only the lift/view comps 1435433076956934058 £447 and 1205241472054931937 £283.50 returned | (18, 289.00): P17 |
| **15-17 Dec (Tue-Thu)** | **£207.50** (both strike £462 -> £415): **P43, -3.9%** | **216.00 (7)** | (45, 228.00): P29 |
| **12-14 Jan (30 days out)** | not returned: min 3 (PriceLabs 162/174; 170/165) | **233.50 (7)** | (41, 206.00) |

### 14-18 Dec (Reyhan -2%, still live): +3% on 3064856 supported (revert to +1%), range 0% to +5%; +10% on 3090701 14-21 Dec
| Stay | Ours (both, 12 Dec 3064856 / 3090701) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (occ) | `recommend` (q -0.15) |
|---|---|---|---|---|---|---|---|
| 14-17 Dec | 183.67 (186.33 / 198.67) | 198.67 (5) | P40 / -7.6% | +8.8% | P28 (43, 205.67) | 174.3 vs 213.0 (38%) | hold |
| **15-17 Dec (default)** | **207.50** (211.00 / 223.50) | **216.00 (7)** | **P43 / -3.9%** | +13.0% | P29 (45, 228.00) | 173.0 vs 214.5 (37%) | hold |
| **15-18 Dec** | **184.33** (187.67 / 200.00) | 249.33 (6) | **P0 / -26.1%** | **-13.0%** | P10 (48, 224.17) | 175.3 vs 217.3 (39%) | raise +5% |
| **16-19 Dec** | **188.67** (strike £639 -> £566) (191.33 / 204.00) | 312.33 (3) | **P0 / -39.6%** | **-28.9%** | P12 (32, 241.33) | 181.0 vs 225.3 (45%) | raise +5% |
| **17-20 Dec** | **198.00** (200.33 / 213.67) | 312.33 (3) | **P0 / -36.6%** | **-25.4%** | P0 (26, 262.17) | 193.3 vs 235.0 (53%) | raise +5% |
| 18-20 Dec (default) | 228.00 (230.00 / 244.00) | 365.25 (2) | P0 / -37.6% | -26.6% | P17 (18, 289.00) | 200.0 vs 241.0 (58%) | raise +5% |
| 14-19 Dec (5 n) | 174.60 (177.40 / 190.40) | 289.60 (1) | P0 / -39.7% | -29.1% | P3 (31, 276.80) | 178.4 vs 219.2 (43%) | raise +5% |
| 18-21 / 19-22 Dec | 202.67 / 204.67 | 312.33 (1) / 322.00 (1) | P0 | | P11 / P12 | 199.3 / 202.0 vs 242.7 / 247.7 | raise +5% |
| 19-21 Dec | 231.50 | - (0) | | | P20 (15, 287.50) | 204.5 vs 247.0 (58%) | |
| 20-22 Dec | 226.50 | 162.50 (3) | P100 / +39.4% | +64.0% | P33 (24, 258.75) | 197.5 vs 247.5 (53%) | hold |

- **Today:** the two-night midweek stays (14-17, 15-17 Dec) are **P40-P43, -3.9% to -7.6%**, above the x0.85 line. Every stay that touches 18-19 Dec is **P0, -26% to -40%, and under the line (-13% to -29%)**, but those medians come from only 1-3 comps: 18518346 (£312, 129 reviews), 1435433076956934058 (lift/skyline, £416-447) and 1205241472054931937 (lift/balcony/view, £268.67). Those are differentiators we lack. Comps were flat (±5.7%), and two of the plain comps (1599999559812004118, 1014671215040555613) are no longer offered on 16-22 Dec. We fell another 1-2% on 3064856 and 7-8% on 3090701. Market 14-18 Dec: P50 219.2 at 42% occupancy; both twins average 178.4 (-18.6%, P25-P50).
- **Supported, 3064856: +3% on 14-18 Dec**, i.e. revert Reyhan's 10 Dec 18:35Z DSO -2% to +1% (**confirm or revert**). Range 0% to +5%. Estimates at +3% ((total - 150) x 1.03 + 150): 15-17 Dec £211.47 (P43, -2.1%); 14-17 Dec £187.68 (-5.5%); 15-18 Dec £188.36 (-24.5%, line -11.1%). At +5%, 15-17 Dec reaches £214.12 (-0.9%), which is the ceiling given a 0.44-star gap.
- **Supported, 3090701: +10% on 14 Dec-11 Jan.** That undoes the -9% recency (x1/0.91); range +5% to +10%. Lever: switch **Booking Recency off on 3090701** (fits Corentin's "cut PriceLabs discounts"). Estimates: 15-17 Dec £220.60 (P56, +2.1%); 14-17 Dec £196.89 (-0.9%); 15-18 Dec £197.62 (-20.7%). The twin gap comes back to about 6-7% in December (3064856 at +3%), which keeps them different, as policy asks.
- **One-line reason:** the comps held or sold out while our December prices fell, so neither the -2% nor the twin's new -9% has comp support. The 0.44-star / 3-5-review gap is why 3064856 stays at +5% or below.
- **18-22 Dec: hold 3064856 (0% beyond the +3% on 18 Dec).** The deep gaps there rest on n=1-3 view/lift comps. 20-22 Dec is already P100 (n=3).

### 22 Dec-2 Jan: sold; numbers only
- **Booked:** Booking.com 22-27 Dec on 3064856 (3090701 Blocked as the linked twin); Airbnb 27 Dec-3 Jan on 3090701 (3064856 Blocked). Every night is sold; the twin's -9% to -21% here changes nothing we earn unless a stay cancels.
- **Comps:**

  | Stay | n | Median | Wider set |
  |---|---|---|---|
  | 23-25 Dec | 1 | £207.00 | |
  | 24-27 Dec | 1 | £488.67 | |
  | 25-27 Dec | 0 | | n=14, £354.75 |
  | 26-27 Dec | 0 | | n=4, £444 |
  | 30 Dec-1 Jan | 1 | £467.00 | |
  | 31 Dec-1 Jan | 0 | | n=3, £745 |
  | 31 Dec-2 Jan | 1 | £399.50 | |
- **PriceLabs only:**
  - 26 Dec: both 197, **below P25 219** (-29.1% vs P50 278).
  - 31 Dec: 3064856 229 is **below P25 233** (-23.7%); 3090701 240 is P25-P50 (-20.0%; occupancy 66%).
- **Supported: no action (0%).** One-line reason: sold.

### January (a-p13-base-0312: base 270 vs recommended 250)
| Stay | 3064856 (12 Dec) | 3090701 (12 Dec) | Comp median (n) | Pctl / vs median: 3064856; 3090701 | vs line x0.85: 3064856; 3090701 | PL avg 3064856 / 3090701 vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| 12-14 Jan (default) / 11-13 / 10-12 / 9-11 / 8-10 Jan | not returned (min 3) | not returned | 233.50 (7) / 233.50 (7) / 217.75 (8) / 233.50 (7) / 238.75 (6) | | | 10 Jan **142 / 148 vs P25 156, P50 206**; 11 Jan **144 / 151 vs P25 160, P50 201** (both below P25; occ 12-13%) |
| **3-6 Jan** | **166.33** (167.33) | **171.67** (193.67) | 219.33 (8) | **P25 -24.2%**; P25 -21.7% | **-10.8%; -7.9%** | 151.7 / 158.7 vs 200.7 (23%) |
| **4-7 Jan** | **167.00** (167.67) | **172.33** (194.33) | 208.67 (9) | **P22 -20.0%**; P22 -17.4% | **-5.8%; -2.8%** | 152.7 / 159.7 vs 199.3 (22%) |
| **5-8 Jan** | 167.00 (167.67) | 172.33 (194.33) | 208.67 (9) | P22 -20.0%; P22 -17.4% | -5.8%; -2.8% | 152.7 / 159.7 vs 199.7 (21%) |
| **6-9 Jan** | 167.00 (167.67) | 172.00 (194.00) | 208.67 (9) | P22 -20.0%; P22 -17.6% | -5.8%; -3.0% | 152.7 / 159.3 vs 201.7 (20%) |
| **7-10 Jan** | 166.33 (167.33) | 171.33 (193.33) | 219.33 (8) | P25 -24.2%; P25 -21.9% | -10.8%; -8.1% | 151.7 / 158.3 vs 202.7 (19%) |
| **8-11 Jan** | **163.33** (174.67) | **168.33** (197.67) | 208.67 (9) | **P22 -21.7%**; P22 -19.3% | **-7.9%; -5.1%** | 148.0 / 154.3 vs 204.3 (16%) |
| **9-12 Jan** | **167.67** (186.33) | **173.00** (198.67) | 208.67 (9) | **P22 -19.6%**; P22 -17.1% | **-5.5%; -2.5%** | 145.0 / 151.7 vs 203.0 (14%) |
| **10-13 Jan** | **178.33** (200.00) | 184.33 (202.00) | 208.67 (9) | **P22 -14.5%**; P33 -11.7% | +0.5%; +3.9% | 149.3 / 156.3 vs 203.0 (13%) |
| 3-8 Jan (5 n) | 153.20 (154.20) | 158.80 (182.20) | 188.40 (9) | P22 -18.7%; P22 -15.7% | -4.3%; -0.8% | 152.0 / 159.0 vs 200.4 (22%) |
| 14-17 Jan | 210.00 (210.67) | 201.67 (205.00) | 217.00 (8) | P50 -3.2%; P25 -7.1% | +13.9%; +9.3% | 177.7 / 168.3 vs 204.7 (14%) |
| 21-24 Jan | 217.00 (216.67) | 208.00 (210.67) | 235.67 (7) | P29 -7.9%; P14 -11.7% | +8.3%; +3.8% | 185.3 / 175.3 vs 199.3 (14%) |
| 28-31 Jan | 217.00 (217.00) | 208.00 (211.33) | 234.00 (9) | P44 -7.3%; P33 -11.1% | +9.1%; +4.6% | 185.3 / 175.3 vs 203.7 (15%) |

- **3064856 (10 Jan 156 -> 142, 11 Jan 169 -> 144):** on all 7 stays from 3-6 to 9-12 Jan it is **P22-P25, -19.6% to -24.2%, and under the x0.85 line on every one (-5.5% to -10.8%)**. Yesterday 9-12 Jan was P33 (-10.7%) and 10-13 Jan P44 (-4.2%). Today both are P22, because the recency factor now reaches 10-11 Jan. Comps held (1411449348357673454 -5.7% on 8-11 Jan is the only move above 3.3%). In PriceLabs terms **3-11 Jan is below market P25 on every night** at 12-23% market occupancy.
- **Supported, 3064856: +10% on 2-11 Jan.** Yesterday this covered 2-9 Jan; today 10-11 Jan join it because the recency -9% reaches them. Range +10% to +15%. Estimates at +10% (room part): 8-11 Jan £174.67 (-16.3%, line -1.5%); 9-12 Jan £179.43 (-14.0%, +1.2%); 10-13 Jan £191.17 (P44, -8.4%); 3-6 / 7-10 Jan £177.97 (-18.9%, still -4.5% under the line). At +15%, 3-6 Jan is £183.78 (-1.4% vs line). **Hold 12-31 Jan (0%):** 14-31 Jan is P29-P50, -3.2% to -7.9%, above the line. Lever: 3064856's Booking Recency factor (now -9%) and OBA -20%, not a listing DSO (a DSO on 3064856 is copied to 3090701).
- **Twin 3090701 (3-11 Jan, -15%):** now **P22-P25, -17.1% to -21.9%, under its line on all 7 stays (-2.5% to -8.1%)**. Yesterday it was P38-P44 and above the line on every stay (+3.7% to +13.8%). **The cut is not supported.** Supported: +10% (recency off), giving 3-6 Jan £183.70 (P25, -16.2%, line -1.5%), 9-12 Jan £185.16 (-11.3%, +4.4%), 4-7 Jan £184.43 (+4.0%). With +10% on both, the January gap stays about 3% (3090701 dearer): different, not identical.
- **a-p13-base-0312 (update): keep base 270; base 250 is not supported (third day).** On top of the -5% (x 250/270 = 0.926), 3064856 would be: 3-6 Jan £157.72 (**-28.1%**, -15.4% under the line); 9-12 Jan £158.95 (-23.8%); 10-13 Jan £168.83 (-19.1%). As a swap (250 with the January DSO back to 0%, net x0.975): 3-6 Jan £163.39 (-25.5%); 9-12 Jan £164.68 (-21.1%). Both push the flat further under its line.
- **One-line reason:** the comps held while the recency and OBA discounts took both twins to P22-P25 and under the quality line on every 3-11 Jan stay; undoing those discounts is supported, cutting the base is not.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 4 reviews; Airbnb capacity 6)

**Edits:**
- **NEW: Reyhan, 13 Dec 01:32:41Z, DSO 14-16 Dec -2%, min stay 3.**
- **Reyhan's 1-31 Jan DSO -5% (min 3, 9 Dec) is still on:** the 3 Jan breakdown shows "Date Override (Listing) -5%".
- The 26 Dec +100% / min 1 is not re-pulled today. The price (510, min 1) is consistent with it still being on.
- Base 330, min 180, max 1800. Last refresh/push 13 Dec 01:33:12Z. Airbnb already shows it (factor 0.765-0.767 on `price`).

PriceLabs `price`, 12 Dec -> 13 Dec:
- 14-16 Dec 270/272/255 -> **261/258/244** (-3.3% / **-5.1%** / -4.3%); 17-18 Dec 0% / -0.6%.
- 19-25 Dec (booked) -1.1% to +1.0%.
- **26 Dec 518 -> 510 (-1.5%)**.
- 27 Dec-2 Jan (booked) -1.5% to +4.0%.
- **3-9 Jan -0.5% to +1.9% (209/223/221/211/204/204/203)**.
- 10-31 Jan -0.9% to +3.8%.

**Breakdowns (reason=true, today):**
- **15 Dec (258; 12 Dec 272):** base 330, seasonality -6% -> 309, demand -10% -> 277. Then **OBA -5%** -> 264, **DSO -2% (Reyhan, new)** -> **258**. Uncustomised 277; "optimal" 290. Yesterday's 272 implies OBA about -2% and no DSO (inference: yesterday's 15 Dec breakdown was not pulled). So 272 -> 258 is the OBA step plus Reyhan's new -2%.
- **3 Jan (209):** 330, seasonality -17% -> 275, demand -11% -> 245. Then **OBA -10%** -> 220, **DSO -5%** -> **209**. This is the same structure as yesterday (210).

| Stay | Ours 13 Dec (12 Dec) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (50% vs 34%) |
|---|---|---|---|---|---|---|---|---|
| **18-20 Dec (Fri-Sun default)** | not returned (19 Dec booked) | 335.00 (1) | comps only | | (28, 399.75) | 318.0 vs 225.0 (45%) | | |
| **15-17 Dec (Tue-Thu default)** | not returned (min 3; PL 258/244) | **244.50 (7)** | comps only | | (50, 290.00) | 251.0 vs 211.5 (38%) | | |
| 14-17 Dec | 244.67 (253.33) | 281.00 (7) | P43 / -12.9% | +2.4% | P30 (46, 290.83) | 254.3 vs 211.3 (40%) | 0.765 | raise |
| **14-18 Dec (4 n)** | **242.25** (248.75) | **287.50 (6)** | **P33 / -15.7%** | **-0.9%** | P30 (43, 290.25) | 267.5 vs 212.5 (40%) | 0.765 | raise |
| 15-18 Dec | 256.33 (262.67) | 269.50 (8) | P38 / -4.9% | +11.9% | P39 (46, 271.17) | 269.7 vs 213.0 (39%) | 0.765 | raise |
| 16-19 Dec | 271.67 (strike £933 -> £815; 275.00) | 309.00 (5) | P0 / -12.1% | +3.4% | P41 (44, 292.50) | 289.7 vs 217.3 (40%) | 0.765 | raise |
| 17-19 Dec (min 2) | 314.50 (strike £713 -> £629; 315.00) | 330.50 (1) | P0 / -4.8% | +12.0% | P47 (40, 327.75) | 312.5 vs 220.0 (42%) | 0.766 | raise |
| 14-19 Dec (5 n) | 242.40 (248.00) | 320.40 (4) | P0 / -24.3% | -11.0% | P26 (50, 309.50) | 277.6 vs 214.8 (41%) | 0.765 | raise |
| 20-23 / 23-25 / 24-26 Dec (context) | booked | 286.67 (7) / 290.00 (4) / 292.50 (3) | comps only | | (46, 317.83) / (37, 329.00) / (28, 345.00) | | | |
| **26 Dec (1 n)** | **541.00** (547.00) | **none returned (0)** | n=0 | | **P64** (14, **358.00**) | **510** vs P50 238, P75 311, **P90 407** (41%) | 0.767 | (n=0) |
| 26-30 / 27-29 Dec (context) | 27 Dec booked | 344.88 (4) / 335.75 (4) | comps only | | (23, 394.50) / (24, 378.75) | | | |
| **3-6 Jan** | **216.67** (strike £738 -> £650; 216.00) | 281.00 (9) | **P11 / -22.9%** | **-9.3%** | P34 (56, 236.67) | 217.7 vs 192.7 (23%) | 0.766 | raise |
| **4-7 Jan** | **217.33** (strike £740 -> £652; 215.00) | 269.33 (10) | **P10 / -19.3%** | **-5.1%** | P47 (49, 229.00) | 218.3 vs 188.3 (21%) | 0.766 | raise |
| **5-8 Jan** | **212.33** (210.33) | 281.00 (11) | **P9 / -24.4%** | **-11.1%** | P33 (54, 236.67) | 212.0 vs 187.3 (19%) | 0.766 | raise |
| **6-9 Jan** | **208.00** (206.33) | 281.00 (11) | **P9 / -26.0%** | **-12.9%** | P29 (52, 239.50) | 206.3 vs 189.0 (18%) | 0.766 | raise |
| **7-10 Jan** | **206.00** (204.67) | 281.00 (11) | **P9 / -26.7%** | **-13.8%** | P26 (54, 243.67) | 203.7 vs 189.7 (17%) | 0.766 | raise |
| **8-11 Jan** | **201.67** (208.67) | 269.33 (12) | **P8 / -25.1%** | **-11.9%** | P27 (52, 243.17) | 198.0 vs 188.3 (16%) | 0.766 | raise |
| **9-12 Jan** | **209.00** (strike £680 -> £627; 215.67) | 269.33 (12) | **P17 / -22.4%** | **-8.7%** | P31 (51, 247.00) | 196.0 vs 184.3 (15%) | 0.811 | raise |
| 8-13 Jan (5 n) | 193.40 (197.60) | 252.80 (12) | P8 / -23.5% | -10.0% | P30 (57, 225.00) | 199.2 vs 185.4 (16%) | 0.820 | raise |
| 10-13 Jan | 218.33 (226.33) | 268.00 (12) | P17 / -18.5% | -4.2% | P43 (51, 236.33) | 196.3 vs 182.0 (15%) | 0.857 | raise |
| 10-12 / 11-13 / **12-14 Jan (30-day default)** | not returned (min 3; PL 187/198; 198/204; 204/213) | 264.00 (7) each | comps only | | (46, 248.75) / (49, 247.00) / (46, 256.50) | 192.5 / 201.0 / 208.5 vs 182.5 / 181.0 / 181.5 | | |
| 14-17 Jan | 244.00 (strike £827 -> £732; 241.00) | 283.00 (10) | P20 / -13.8% | +1.4% | P41 (56, 263.83) | 215.3 vs 193.0 (17%) | 0.901 | raise |
| 18-21 Jan | 242.67 (strike £834 -> £728; 242.67) | 269.33 (12) | P33 / -9.9% | +6.0% | P62 (50, 228.00) | 214.0 vs 186.7 (14%) | 0.900 | raise |
| **31 Jan-7 Feb (booked, Airbnb, made 8 Dec)** | **139.34** (Smoobu £975.36 / 7, cleaning included) | **254.00 (11)** | **P0 / -45.1%** (lowest comp £202.86) | -35.5% | **P11** (47, 211.29) | 219.4 today vs 195.6 (8%) | n/a | n/a (booked) |

The line is comp median x 0.85 (my judgement; the tool gives x1.074). Market percentiles: Nearby Listings, 2 BR median 251, n=148. `recommend` (lead +16 pts, P0-P43) gives **raise +17.4%** on every priced stay, using the tool's +0.074 quality term. That ignores the 14.5-review gap.

### 14-18 Dec (Reyhan's new -2% on 14-16 Dec): revert to 0% supported (+2%), range 0% to +5%
- **Open 14-18 Dec:** Airbnb £969 (**£242.25/n**): **P33, -15.7%** vs median (n=6), -0.9% vs the line. 14-17 Dec P43 / -12.9% (+2.4%); 15-18 P38 / -4.9%; 16-19 P0 / -12.1%. We fell another 0.2-3.4% on Airbnb (OBA step plus the new -2%). Comps were flat to slightly down: 1316210326145130709 -8%, 27538942 / 51380799 -3%, and 757342335233586120 was not returned. PriceLabs is 20-27% over market P50 at 39-40% market occupancy.
- **Supported: revert the new 14-16 Dec -2% (confirm or revert), i.e. +2%; range 0% to +5%.** Estimates at +2%: 14-17 Dec £248.64 (P43, -11.5%, +4.1% vs line); 14-18 Dec £246.43 (P33, -14.3%, +0.8%); 15-18 Dec £260.54 (P50, -3.3%).
- **One-line reason:** a 4-review listing belongs about 10-15% under the like-for-like median, and 14-18 Dec was already there (at the x0.85 line) before the -2%, while comps did not cut, so the extra discount 1-3 days out has no comp support.

### 26 Dec (510, min 1; uncustomised 341 on 12 Dec): hold at 510 (0%), range -5% to 0%; low confidence (n=0 like-for-like)
- Airbnb shows **£541** all-in (12 Dec £547). Room equivalent is about **£391** (510 x 0.767), under market **P90 407** (P75 311). PriceLabs 510 is +114.3% over P50 238.
- **Like-for-like: n=0 (ninth day).** Wider one-night 2-beds (ours excluded): **n=14, median £358.00, ours P64** (12 Dec n=15, £395.00, P60). Lower half £210-£361; upper half £507-£846.
- **Booking.com:** about 510 x 1.15 = **£587** room at the +15% markup. This is computed from policy and **NOT CHECKED** live (WAF).
- **Supported: hold at 510 (0%), range -5% to 0%.** One-line reason: the engine already took it down 8% over two days. At £541 it is P64 of the wider one-night set with the room price under market P90, and there is still no priced like-for-like comp to justify lower. The +100% stays **confirm or revert**.

### January (3-9 Jan flat overnight; Reyhan's -5% still on): +15% on 3-9 Jan and +5% on 10-31 Jan supported (unchanged)
- **Today:** 3-12 Jan is **P8-P17, -18.5% to -26.7%** vs median (n=9-12), and **under the x0.85 line on all 9 stays (-4.2% to -13.8%)**. Yesterday it was P8-P18, -14.8% to -24.0%. We did not move (+0.3% to +1.1% on 3-10 Jan). The medians rose to £269.33-£281.00 because 6488364 (£202-206) dropped out on 3-10 Jan. 27538942 (£382.67) also dropped out on 3-7 Jan, so the rise is partly composition. 14-17 Jan is at the line (+1.4%); 18-21 Jan is +6.0%. The wider set ranks us P26-P47. PriceLabs is 5-16% over market P50, but at 15-23% market occupancy.
- **Supported: +15% on 3-9 Jan nights (range +10% to +17%) and +5% on 10-31 Jan (revert Reyhan's -5% to 0%: confirm or revert).** Estimates at +15% (room part scaled):
  - 3-6 Jan £241.67 (P22, -14.0%, +1.2% vs line);
  - 4-7 Jan £242.43 (P30, -10.0%, +5.9%);
  - 6-9 Jan £231.70 (P27, -17.5%, -3.0%);
  - 7-10 Jan £229.40 (P27, -18.4%, -4.0%);
  - 9-12 Jan £232.85 (P33, -13.5%, +1.7%).

  At +10%, 6 of the 7 stays on 3-9 Jan nights stay under the line. +17% = undoing the -5% DSO and the OBA -10% (x1/(0.95 x 0.90)). At +5% on 10-31 Jan: 10-13 Jan £227.19 (P25, -15.2%, line -0.3%); 14-17 Jan £254.21 (-10.2%, +5.7%).
- **One-line reason:** comps held or sold out while a 5.0-rated flat sits 19-27% under its like-for-like median and below its own quality line on every early-January stay, at P8-P17.

### 31 Jan-7 Feb Airbnb booking (made 8 Dec, £975.36, £139.34/n): sold well below every comp
- **Comps for the same stay** (checked 07:08:09Z): median **£254.00** (n=11, £202.86-£339.71). Wider 2-bed sample: median £211.29 (n=47, lowest £116.57).
- **We were paid £139.34/n (cleaning included): P0, -45.1% vs the median, P11 of the wider set.** If the Smoobu total is net of Airbnb's host fee, adding back the £174.43 commission gives £164.26/n: still P0, -35.3%. Which of the two the guest saw is NOT CHECKED.
- **Market:** P50 for 31 Jan-6 Feb averages 195.6 at **8% market occupancy**; PriceLabs today is 219.4.
- **Supported: no change (booked).** One-line reason: the finding is the price leak (a-airbnb-rules), not demand.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). All 60 nights 14 Dec-11 Feb are `Blocked`; nothing proposed. Last PriceLabs push 13 Dec 00:12:46Z (nightly run).
- PriceLabs `price` 12 Dec -> 13 Dec: range **-8.9% to +11.5%**. Moves of 4% or more: **28 Dec 224 -> 204 (-8.9%)**, **1 Jan 219 -> 207 (-5.5%)**, **2 Jan 183 -> 204 (+11.5%)**, **12 Jan 148 -> 135 (-8.8%)**.
- **Percentile, PriceLabs only** (Nearby Listings, 1 BR, n=212, median 192; my call today):

  | Date | Price | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 24 Dec | 139 | 162 / 203 | below P25 | -32% | |
  | 25 Dec | 145 | 162 / 205 | below P25 | -29% | |
  | 26 Dec | 153 | 169 / 207 | below P25 | -26% | |
  | 27 Dec | 164 | 172 / 213 | below P25 | -23% | |
  | 31 Dec | 232 | 177 / 220 (267 / 344) | P50-P75 | +5% | 68% |
  | 1 Jan | 207 | 170 / 200 | P50-P75 | +3% | |
  | 8 Jan | 142 | 141 / 174 | P25-P50 | -18% | |
  | 9 Jan | 140 | 138 / 172 | P25-P50 | -19% | |
  | 10 Jan | 135 | 137 / 167 | below P25 | -19% | 14% |
  | 7 Feb | 166 | 141 / 172 | P25-P50 | -3% | |
  | 9 Feb | 161 | 141 / 174 | P25-P50 | -7% | |
- **Supported: none (0%).** One-line reason: intentional block, so there is no demand to price against.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); `available` False on all 60 nights in prices.csv. Nothing proposed. Last PriceLabs refresh **12 Dec 16:53:59Z** (daytime, after yesterday's snapshot; not in the nightly run), so today's moves come from that refresh.
- PriceLabs `price` 12 Dec -> 13 Dec: range **-9.9% to +16.6%**. **27 Dec 463 -> 417 (-9.9%)**, 25 Dec 332 -> 317 (-4.5%), 28 Dec 547 -> 524 (-4.2%); up: **1 Jan 495 -> 526 (+6.3%)**, 10 Feb 235 -> 274 (+16.6%; 60-day edge).
- **Percentile, PriceLabs only, not like-for-like** (compset = Nearby Listings, all bedroom counts; my call today):

  | Date | Price | All-bedroom P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 24 Dec | 299 | 280 (351) | P50-P75 | +7% | |
  | 25 Dec | 317 | 286 | P50-P75 | +11% | |
  | 26 Dec | 356 | 309 | P50-P75 | +15% | |
  | **27 Dec** | **417** | 317 (406 / 507) | **P75-P90** | **+32%** | 64% |
  | 31 Dec | 553 | 322 (529 P90) | above P90 | +72% | 72% |
  | **1 Jan** | **526** | 284 (451 P90) | **above P90** | **+85%** | 59% |
  | 8 Jan | 264 | 197 | P75-P90 | +34% | |
  | 9 Jan | 271 | 193 | P75-P90 | +40% | |
  | 10 Jan | 231 | 179 | P75-P90 | +29% | |
  | 7 Feb | 305 | 198 | P75-P90 | +54% | |
  | 9 Feb | 275 | 194 | P75-P90 | +42% | |
  - Against the compset's **3 BR category** (n=28; summary, not date-specific: P25 358 / P50 463 / P75 532 / P90 648): **27 Dec 417 -10% (P25-P50); 1 Jan 526 +14% (P50-P75)**; 31 Dec 553 +19%; 24 Dec 299 -35%; 8 Jan 264 -43%; 7 Feb 305 -34% (below P25 except the three holiday dates).
- **Supported: none (0%).** One-line reason: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (`id_map.json`: no matching listing; no rows in `listings.csv`). Our price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Booking.com: NOT CHECKED** (AWS WAF since 10 Dec; not tried today, not bypassed). This covers Booking.com comps, our Booking.com prices (incl. the computed ~£587 on P20 26 Dec), P20's Booking.com capacity and the twins on Booking.com.
2. **Inferred causes:** the deeper OBA on 3090701 3-9 Jan (-10% -> about -16%) and P20's 15 Dec OBA step (about -2% -> -5%) are inferred from today's breakdowns against yesterday's prices. Today's 3090701 3 Jan and 3064856 14 Dec breakdowns were not pulled, nor yesterday's P20 15 Dec. That 3064856 equals 3090701 on 14-21 Dec is observed in prices, not explained factor by factor. Whether the Booking Recency factor was on for 3090701 before today is NOT CHECKED (no settings history); no log entry exists.
3. **P20 26 Dec +100%:** not re-pulled with reason=true today; still live by inference (510, min 1).
4. **Comps not returned:** the reading that 1599999559812004118 / 1014671215040555613 (P13, 16-27 Dec) and 6488364 / 27538942 / 757342335233586120 (P20) were booked is inference. They were not badged, but min-stay or blocks would look the same.
5. **Thin like-for-like coverage:**
   - P13: n=0 on 19-21, 25-27 and 26-27 Dec and NYE; n=1-3 on every stay that touches 18-19 Dec (all view/lift comps) and on 23-27 Dec; 18-20 Dec default n=2.
   - P20: n=0 on **26 Dec (ninth day)**; n=1 on 17-19 / 18-20 Dec.
   - Only unsold comps can be priced, which biases peak medians.
6. **P20 comp 1684834789445533643:** not returned on 29 stays + 5 probes today. Its page shows a new review (21), so it is hosting somewhere; kept retired.
7. **Market compset settings:** the market agent's files are summary "2 BR" medians (217 / 251). The daily future-price percentiles may mix bedroom counts (2-3 BR on 3064856, 1-3 BR on 3547481 as of yesterday). Not changed by me.
8. Airbnb factors and the "Last-minute discount" strikethroughs are inferred from prices. All supported-move figures are estimates that scale the room part of the Airbnb total.
9. **P20 31 Jan-7 Feb:** whether £975.36 is the guest total or the host payout is NOT CHECKED. P20 Airbnb capacity 6 vs 4 in policy (25th day): who changed it is NOT CHECKED.
10. P02 and P03 percentiles are PriceLabs only. P03's compset mixes all bedroom counts and its 3 BR figures are not date-specific. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`). P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
