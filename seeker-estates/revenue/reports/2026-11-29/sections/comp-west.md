# Competitor positioning: WEST + HERTS (D = 2026-11-29)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything was read-only. PriceLabs: **7 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 27-29 Nov) for 3064856, 3090701 and 3547481: **2 entries**, both from Reyhan on **28 Nov 08:55:03Z**, after yesterday's pull:
   - "Added Date Specific Override" on 3064856 for 13-21 Dec;
   - the same override copied from parent to 3090701.
   - The override is min stay 3 with no price. It replaced the -2% (13-19 Dec) and the 14-16 Dec min 2 that were confirm-or-revert yesterday.
   - No entry on P20.
2. `get_listing_date_overrides` 3064856, then 3. the same for 3090701 (29 Nov-31 Jan). Both twins are identical:
   - 30 Nov -1% min 2;
   - **1 Dec +25% min 1** (policy says +50%);
   - 2-6 Dec -3%;
   - **7-9 Dec -7% min 2** (last updated 5 Nov);
   - 10-12 and 22-26 Dec -2%;
   - **13-21 Dec min 3, no price** (28 Nov 08:55Z);
   - 27 Dec-1 Jan -3% with min 4-7;
   - 2-31 Jan -8% min 3.
   - **No override changed overnight.**
4. `get_listing_date_overrides` 3547481: **unchanged** (5 Dec and 26 Dec +100% min 1; 14-20 Dec 0% min 3; 21-25 Dec -5%; 1-31 Jan -5% min 3).
5. `get_neighbourhood_data` (detail, future prices + occupancy) 3547481. Nearby Listings 1-3 BR; 2 BR median **252** (n=147; 28 Nov 253).
6. `get_neighbourhood_data` (detail) 3064856. 2 BR median **215** (n=114, unchanged).
7. `get_customizations` 3064856: **unchanged** (Aggressive occupancy table, seasonality moderately conservative, last-minute 0%, far-out +30% after 150 d, booking recency default, demand factor conservative). I did not re-read 3090701's customizations today (it was unchanged on 28 Nov).

Saved in `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/cw29/`: `nb_3547481.json`, `nb_3064856.json`, `mkt_P13.json`, `mkt_P20.json`, `rooms.json`, `res2_P13.json`, `res2_P20.json`, `rows.json`, `tbl_P13.md`, `tbl_P20.md`. The scripts are in `.../scratchpad/cw29bin/`.

**Own prices** come from `raw/prices_*.json` and `prices.csv` (29 Nov). Last push: twins **06:52:29Z**, P20 **06:08:27Z** (`listings.csv`).

**Bookings** (`reservations.csv`, 29 Nov):
- P13: the Booking.com 7-10 Dec stay (3 n, £485.20, made 7 Nov) is **cancelled**.
- **Both twin calendars reopened 7, 8 and 9 Dec** (`prices.csv` available=True, min 2 on 3064856 and on 3090701).
- The last P13 booking was made on 16 Nov, 13 days ago, so the 15-day booking-recency discount has not triggered yet.
- P20: no new, changed or cancelled row.

**Occupancy for `recommend`** (`pl_kpis.csv`, 29 Nov):
- P13 30 d **57% vs 46% (+11 pts)**; 28 Nov 63%, down 6 pts after the cancellation.
- P20 30 d **80% vs 39% (+41 pts)**; 60 d 48% vs 28%.

**OTAs:**
- **Airbnb:**
  - Listing pages fetched **2026-11-29 07:21:40-07:22:19Z** (26 pages, all HTTP 200).
  - Searches ran **07:22:49-07:32:27Z** with plain `curl`, using the same scripts, boxes, comp ids and 4-adult search as 18-28 Nov.
  - 0 HTTP failures and no bot check.
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 7-10 Dec) at 07:22:36Z returned the AWS WAF challenge (HTTP 202). I did not retry or bypass it.

**Method** (unchanged from 28 Nov):
- **Price** = Airbnb all-in total / nights, after any offer shown. It includes **£150 cleaning** plus any Airbnb guest fee. Taxes are not shown separately.
- **Line** = comp median x (1 + `quality_premium`).
  - Twins: `quality_premium(4.36, 4.78)` = `quality_premium(4.31, 4.78)` = **-0.15** (the cap).
  - P20: `quality_premium(5.0, 4.80)` = +0.08. I keep a judgement line of median x 0.85 because 3 reviews prove nothing yet. Both lines are shown.
- **Factor** = (Airbnb total - £150) / sum of PriceLabs `price`. It is 0.765-0.770 on stays 28 days out or less and 0.900-0.901 beyond, on both properties (the rule behind it is NOT CHECKED).

**Stays (same dates for comps and us):**
- Defaults: next Fri-Sun = **4-6 Dec**; midweek Tue-Thu = **1-3 Dec**; 30 days out = **29-31 Dec**. All three are booked or blocked for us on both properties, so these are comps only.
- P13: 1-2 Dec (single night), **7-9 and 7-10 Dec (reopened)**, 13-16, 14-17, 15-18, 16-19, 17-20, 18-21, 19-22 and 13-22 Dec, 5-8 and 14-17 Jan.
  - Changed vs 28 Nov: 13-15, 14-16, 19-21 and 20-22 Dec are dropped because min stay is 3 on every night now. 14-17 and 15-18 Dec are added.
- P20: 14-17, 14-19 and 16-19 Dec, 26 Dec, 26-30 Dec (context), 3-6 Jan (new), 5-8 and 14-17 Jan.

**Comp sets: same ids as 18-28 Nov (`comps.json`). None replaced; all 23 are active.**
- **P13 1761224847419174970 is priced again**: 14-17 Dec at **£288.33** (checked 07:25:18Z), after 2 days of not being returned on priced stays. No probe was needed.
- Every other kept comp was returned on 2 or more stays.

**Ratings and reviews** (listing pages 29 Nov 07:21-07:22Z):
- The only change on the 26 pages: P20 comp **1684834789445533643 went from 4.39 (18) to 4.42 (19)**.
- Ours: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3).
- Comp medians: P13 **4.78** / **14** reviews; P20 **4.80** / **18** (28 Nov 17.5).
- Review gap vs comp median: 3090701 **-3**, 3064856 **-1**, P20 **-15**.

**P20 Airbnb capacity: still 6 guests (11th day).** Our page shows `personCapacity` 6 (29 Nov 07:22Z), against policy `listing_facts.P20.max_guests` 4 ("do not propose raising it").
- This stays **confirm or revert** for Corentin, and I propose nothing.
- Searches ran at 4 adults and the comps sleep 4-5, so the numbers are unaffected.
- Booking.com capacity is NOT CHECKED (WAF).

**Same comps vs 28 Nov (Airbnb):**
- **P13:** 35 comp pairs were priced both days, all within **±5.9%**. The largest moves are on 13-16 Dec: 1014671215040555613 210.67 -> 198.33 and 1599999559812004118 235.67 -> 223.33. Comps did not move like our -10% / +12%.
- **P20:** 59 pairs, all within **±3.3%**. 1684834789445533643 held at £437 on 26 Dec.
- **Ours on Airbnb:**
  - 3090701 13-16 Dec -2.7%, 16-19 to 19-22 Dec +3.2% to +4.5%.
  - **3064856 16-19 to 19-22 Dec +9.0% to +10.3%**.
  - January ±1.3% on both twins.
  - P20 -0.4% to -1.5% on every stay (26 Dec £583 -> **£575**).

**Rows written:**
- **1,262 rows** appended to `data/snapshots/2026-11-29/comps.csv` under `flock` on `.comps.csv.lock`. Another agent had copied the file forward at 07:21Z; I checked it held 0 comp-west rows for 29 Nov before appending.
  - Kept comps: P13 176 (11 x 16 stays), P20 132 (12 x 11).
  - Ours: `P13:ours` 32, `P20:ours` 11.
  - Wider 2-bed sample: `P13:wide` 541, `P20:wide` 370.
  - A blank price with "NOT RETURNED" in `source` means the comp was not returned for that stay.
- **33 rows** appended to `channel_checks.csv` (our Airbnb displayed prices) under `.channel_checks.csv.lock`.
- To find them, filter `source` on "comp-west", "checked 2026-11-29" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-11-29')` + `comp_summary`, filtered by stay, matches the tables:
- P13 7-10 Dec: n=6, median 221.17, 3090701 P17, -17.4%.
- P13 15-18 Dec: n=6, 247.50, 3090701 P0, -18.0%.
- P13 16-19 Dec: n=5, 256.67, 3064856 P40, -8.4%.
- P13 5-8 Jan: n=8, 211.33, 3090701 P38, -4.6%.
- P20 14-19 Dec: n=7, 291.80, P29, -10.1%.
- P20 26 Dec: n=1, 437.00, P100, +31.6%.
- P20 5-8 Jan: n=12, 270.00, P33, -7.8%.

## Comp tables (Airbnb all-in £/night, 4 adults, checked 2026-11-29 07:22-07:32Z)
- Blank = comp not returned for that stay (booked or min stay).
- Ours "not returned" = booked or blocked: P13 4-6 Dec, 1-3 Dec and 29-31 Dec; P20 4-6 Dec, 1-3 Dec and 29-31 Dec. P20 26-30 Dec runs into the 27 Dec booking.
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED.
- Cleaning is INCLUDED in every cell. Platform Airbnb; check date 2026-11-29.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 4 Dec-6 Dec | 1 Dec-3 Dec | 29 Dec-31 Dec | 1 Dec-2 Dec | 7 Dec-9 Dec | 7 Dec-10 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 13 Dec-22 Dec | 5 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 6 | 4.85 (13) | Garden view/balcony; Guest favourite; free cancellation |  |  |  |  |  |  |  | 288.33 |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.85 (13) | Paid parking; Guest favourite; free cancellation |  |  |  |  | 207 | 198.67 | 223.33 | 235.67 | 241 | 256.67 |  |  |  |  | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  |  | 347 |  | 236 | 218.67 | 218.67 | 218.67 | 218.67 | 220.67 |  | 225 |  |  | 218.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  | 227.5 |  |  |  |  |  |  |  |  |  |  |  |  | 214 | 225.33 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  | 213.5 |  | 259 | 244 | 223.67 |  |  |  |  |  |  |  |  | 194 | 201.33 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  |  |  |  |  |  | 151.67 |  |  |  |  |  |  | 135.67 | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.78 (18) | none listed |  |  | 302 |  | 202 | 177 | 198.33 | 208.67 | 208.67 | 210.67 | 214.67 | 214.67 | 212.33 | 161.22 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | Lift; skyline view |  |  |  |  |  |  |  |  | 444.67 | 450.67 | 456.67 |  |  |  | 419.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 232 |  |  | 242 | 237.67 | 230.33 | 246 | 254 |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  |  |  |  | 309 | 294 |  |  | 363.67 | 363.67 | 363.67 |  |  |  |  | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.71 (14) | Paid parking; garden |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 161.67 |
| **Comp median (n)** | | | 4.78 (14) | | - (0) | **227.50** (3) | **324.50** (2) | **259.00** (1) | **239.00** (6) | **221.17** (6) | **221.00** (4) | **227.17** (6) | **247.50** (6) | **256.67** (5) | **363.67** (3) | **219.83** (2) | **212.33** (1) | **161.22** (1) | **211.33** (8) | **217.00** (8) |
| Wider 2-bed sample median (n) | | | | | 435.50 (11) | 238.00 (41) | 349.00 (18) | 290.50 (22) | 242.00 (41) | 237.67 (44) | 240.67 (50) | 231.33 (47) | 240.67 (52) | 247.83 (46) | 265.67 (39) | 272.50 (38) | 289.67 (34) | 253.89 (33) | 220.00 (51) | 214.83 (50) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | not returned | not returned | **294.00** | **208.50** (strike £464 -> £417) | **182.67** | **195.67** (strike £663 -> £587) | **197.67** | **203.00** (strike £690 -> £609) | **209.67** (strike £714 -> £629) | **216.67** | **217.33** | **215.00** | **173.33** (strike £1,808 -> £1,560) | **201.67** | **199.00** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | not returned | not returned | **308.00** (strike £336 -> £308) | **221.00** (strike £493 -> £442) | **195.67** | **212.67** (strike £724 -> £638) | **218.33** (strike £744 -> £655) | **227.00** (strike £775 -> £681) | **235.00** (strike £803 -> £705) | **243.00** | **244.33** (strike £835 -> £733) | **241.33** | **196.22** (strike £2,051 -> £1,766) | **195.67** | **193.33** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 4 Dec-6 Dec | 1 Dec-3 Dec | 29 Dec-31 Dec | 14 Dec-17 Dec | 14 Dec-19 Dec | 16 Dec-19 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 3 Jan-6 Jan | 5 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.91 (54) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 281 | 278.6 | 282.33 |  | 281.5 | 281 | 281.67 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation |  |  |  |  |  |  |  | 374.75 | 258.33 | 258.33 | 257.67 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  |  |  |  |  |  |  | 393.33 | 393.33 | 393.33 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.84 (58) | Lift; 2 bath |  | 326 |  |  |  |  |  | 425.5 | 303 | 297 | 294.67 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 382.67 | 378.6 | 382.67 |  | 380.25 | 382.67 | 382.67 | 382.67 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.42 (19) | Lift/balcony; 12th-floor skyline |  | 299.5 | 375.5 | 301 | 307.6 | 312 | 437 | 369 | 212 | 212 | 239.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 306 |  | 261.67 | 249.8 | 268.67 |  |  |  | 227 |  |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 333.33 | 327.8 | 333.33 |  | 329.75 | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  | 241.67 | 255.2 | 269.33 |  |  | 220 | 221 | 213.33 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  | 188 |  | 205.67 |  |  |  |  | 188.67 | 186.67 | 183 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 288.5 |  | 250 |  |  |  |  | 250 | 250 | 250 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | Balcony; Superhost; Guest favourite | 310 | 290 | 390 | 306 | 291.8 | 309 |  | 360 | 298.33 | 290 | 306.67 |
| **Comp median (n)** | | | 4.80 (18.0) | | **310.00** (1) | **294.75** (6) | **382.75** (2) | **281.00** (9) | **291.80** (7) | **309.00** (7) | **437.00** (1) | **369.00** (7) | **281.00** (11) | **270.00** (12) | **281.00** (11) |
| Wider 2-bed sample median (n) | | | | | 740.25 (16) | 314.50 (36) | 647.00 (22) | 269.50 (52) | 294.60 (53) | 306.50 (52) | 507.50 (20) | 410.25 (38) | 238.83 (52) | 236.67 (46) | 250.00 (51) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (3)** | | 6 | | | not returned | not returned | not returned | **274.00** | **262.40** (strike £1,517 -> £1,312) | **288.67** (strike £992 -> £866) | **575.00** (strike £650 -> £575) | not returned | **257.00** (strike £878 -> £771) | **249.00** (strike £828 -> £747) | **248.33** (strike £840 -> £745) |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### The overnight move is not "-10% on 29 nights": 14 nights fell and 15 rose, split exactly at the occupancy-table windows
3064856 Smoobu = PriceLabs `price`, 30 Nov-31 Dec: **29 nights moved more than 5%. 14 fell and 15 rose.** 3090701 has no Smoobu price in `prices.csv`, so its numbers below are PriceLabs `price`.
- **30 Nov-13 Dec (days 1-14), down:**
  - 3064856 £3,212 -> £2,867, **-10.7%** (e.g. 30 Nov 229 -> 204, 1 Dec 233 -> 206, 5 Dec 247 -> 221, 13 Dec 228 -> 208).
  - 3090701 £3,100 -> £2,613, **-15.7%**.
  - Reopened **7-9 Dec**: 3064856 **193/188/189** (28 Nov 217/215/209 while booked); 3090701 **176/172/172** (209/207/202).
- **14 Dec, flat** (3064856 201 -> 204; 3090701 186 -> 186).
- **15-29 Dec (days 16-30), up:**
  - 3064856 £3,359 -> £3,760, **+11.9%** (15 Dec 200 -> 225, 18 Dec 226 -> 256, 21 Dec 221 -> 245, 29 Dec 248 -> 290).
  - 3090701 £3,140 -> £3,246, +3.4% (open 15-21 Dec +4.6% to +5.9%).
- **January (3-27 Jan), not down:** 3064856 -0.2%; 3090701 -1.5%.
- **Cause:**
  - No override changed overnight (calls 2-3). The only edit is Reyhan's 28 Nov 08:55Z 13-21 Dec min-3-only override, which removed a -2%: that explains about +2% on 13-19 Dec, no more.
  - Customizations are unchanged (call 7).
  - **Inference, NOT CHECKED:** the break points match the 3064856 occupancy-adjustment windows exactly (0-15 days = 30 Nov-13 Dec; 16-30 days = 15-29 Dec). The cancellation reopened 3 nights in the 0-15-day window. `uncustomized_price` moved the same way (3064856 13 Dec 209, 15 Dec 189 vs `price` 225).
  - `price` now runs above `user_price` on 3064856 15-21 Dec (225 vs 204 on 15 Dec). Smoobu follows `price`.
- **1 Dec (Reyhan +25%, min 1):** 3090701 **187**, 3064856 **206** (= `uncustomized_price` 165 x 1.25). The +25% survived; policy `intentional_overrides.P13` says **+50%**, so this stays **confirm or revert** (no new proposal).

### Twins: the gap is no longer ~8%. It is about 16% on 15-21 Dec and about 10% on 7-9 Dec
PriceLabs `price`, 3064856 over 3090701:
- **7-9 Dec: +9.3% to +9.9%** (28 Nov +3.7%).
- **13-14 Dec: +9.5% / +9.7%.**
- **15-21 Dec: +15.5% to +16.2%** (28 Nov +7.9% to +8.4%). Total 13-21 Dec £2,112 vs £1,842 = **+14.7%** (28 Nov +7.6%).
- January: 3090701 is +4.0% over 3064856 (28 Nov +5.2%).
- On Airbnb, 3064856 is over 3090701 by **+6.0% / +7.1%** on 7-9 / 7-10 Dec, +8.7% on 13-16 Dec, and **+10.5% to +12.4% on 14-17 to 19-22 Dec** (28 Nov +4.8% to +6.8%).
- Twin rule (`listing_facts.P13`: slightly different, never identical): **16% is no longer "slightly"**. Yesterday's 8% came from PriceLabs, and so did today's 16%.

### 7-9 / 7-10 Dec (reopened by the Booking.com cancellation): hold (0%). Supported position about -15% vs comp median, and both twins are on it
| Stay | Ours 3090701 / 3064856 | Comp median (n) | Pctl / vs median (3090701; 3064856) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d, +11 pts) |
|---|---|---|---|---|---|---|---|---|
| **7-9 Dec (2 n, min 2)** | **208.50** (strike £464 -> £417) / **221.00** (strike £493 -> £442) | 239.00 (**6**) | P33 -12.8%; P33 -7.5% | **+2.6%; +8.8%** | P20 / P32 (41, 242.00) | 174.0 / 190.5 vs 210.0 (41%) | 0.767 / 0.766 | raise +10% |
| **7-10 Dec (3 n)** | **182.67 / 195.67** | 221.17 (**6**) | P17 -17.4%; P17 -11.5% | **-2.8%; +4.1%** | P9 / P18 (44, 237.67) | 173.3 / 190.0 vs 211.3 (38%) | 0.765 / 0.767 | raise +10% |

- **Supported: hold both (0%), about -15% vs median** (3090701 -13% / -17%; 3064856 -8% / -12%).
- **One-line reason:** the overnight drop has put both twins on the rating line (-2.8% to +8.8%) for nights 8-10 days out, with Airbnb's ~0.77 short-lead factor already applied. A cut would go below what a 4.31-4.36 rating supports. A rise is not supported at P17-P33 with only n=6.
- The -7% override on 7-9 Dec (last updated 5 Nov) is not settled by policy and is a PriceLabs discount (Corentin's direction is to cut those). Estimate without it (`price` / 0.93 at the same Airbnb factor): 3064856 about +14% / +10% over the line on 7-9 / 7-10 Dec, and 3090701 about +8% / +3%. The comps support removing it only on 3090701. Reported for Corentin, not proposed as new.

### 13-21 Dec: supported position about -15% vs comp median (rating cap). 3090701 sits under the line on 15-19 Dec; 3064856 sits 8-13% over it
| Stay | Ours 3090701 / 3064856 (28 Nov) | Comp median (n) | Pctl / vs median (3090701; 3064856) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | `recommend` |
|---|---|---|---|---|---|---|---|
| **13-16 Dec** | **195.67 / 212.67** (201.00 / 210.67) | 221.00 (4) | P0 -11.5%; P25 -3.8% | +4.2%; **+13.2%** | P10 / P28 (50, 240.67) | 190.0 / 212.3 vs 212.7 (34%) | raise +10% |
| **14-17 Dec** (new) | **197.67 / 218.33** | 227.17 (**6**) | P17 -13.0%; P33 -3.9% | +2.4%; **+13.1%** | P23 / P40 (47, 231.33) | 192.7 / 219.7 vs 215.3 (30%) | raise +10% |
| **15-18 Dec** (new) | **203.00 / 227.00** | 247.50 (**6**) | **P0 -18.0%**; P33 -8.3% | **-3.5%**; +7.9% | P17 / P40 (52, 240.67) | 199.7 / 231.3 vs 221.7 (33%) | raise +10% |
| **16-19 Dec** | **209.67 / 235.00** (201.33 / 213.67) | 256.67 (5) | **P0 -18.3%**; P40 -8.4% | **-3.9%**; +7.7% | P11 / P30 (46, 247.83) | 208.7 / 241.7 vs 230.0 (39%) | raise +10% |
| 17-20 Dec | 216.67 / 243.00 (207.33 / 220.33) | 363.67 (3; skewed: 2 of 3 are the lift/skyline comps) | P33 -40.4%; P33 -33.2% | skewed | P13 / P31 (39, 265.67) | 217.7 / 252.0 vs 239.0 (46%) | raise +10% |
| 18-21 Dec | 217.33 / 244.33 (209.67 / 222.67) | 219.83 (2) | P50 -1.1%; P100 +11.1% | +16.3%; +30.8% | P16 / P32 (38, 272.50) | 218.7 / 253.7 vs 242.7 (50%) | raise +10% / +5% |
| 19-22 Dec | 215.00 / 241.33 (208.33 / 221.33) | 212.33 (1) | n=1 | | P9 / P18 (34, 289.67) | 215.3 / 250.0 vs 245.3 (53%) | raise +5% |
| 13-22 Dec (9 n, weekly -15%) | 173.33 (strike £1,808 -> £1,560) / 196.22 (strike £2,051 -> £1,766) | 161.22 (1) | n=1 | | P9 / P15 (33, 253.89) | 204.7 / 234.7 vs 229.3 (42%) | numbers only |
| 1-2 Dec (1 n, Reyhan +25%) | 294.00 / 308.00 (strike £336) | 259.00 (1) | n=1 | | P55 / P60 of 1-night 2-beds (20 excl. ours, median £284.50) | 187 / 206 vs 213 (48%) | numbers only |
| 4-6 Dec (Fri-Sun default) | booked/blocked | none returned | comps only | | (11, 435.50) | | |
| 1-3 Dec (midweek default) | booked/blocked | 227.50 (3) | comps only | | (41, 238.00) | | |
| 29-31 Dec (30-day default) | booked/blocked | 324.50 (2) | comps only | | (18, 349.00) | | |

**Supported:**
- **3090701: about +4% on the 15, 16, 17 and 18 Dec nights** (range 0 to +4%). That takes it from -3.5% / -3.9% under the line to the line. **Hold 13-14 and 19-21 Dec.** (28 Nov: +5% on 16-18 Dec.)
- **3064856: hold (0%) on the comp evidence alone.** It is +7.7% to +13.2% over the rating line on every stay with n of 4 or more, so no rise is argued. The comps would support about **-5% to -7% on 15-21 Dec**, and that would also bring the twin gap back to about 8%. But that is a new PriceLabs discount, which goes against Corentin's direction, so I report it as an option rather than a proposal.
- **Twins after +4% on 3090701 only:** the gap on 15-18 Dec falls from about 16% to **about 11%** (3064856 225/230/239/256 vs 202/206/215/230).
- **Both: about -15% vs comp median** (rating cap: 4.36 / 4.31 vs 4.78).
- **One-line reason:** on the n=5-6 stays 15-19 Dec, 3090701 is at P0, 18% under the median and about 4% under the rating line, while 3064856 is about 8% over it. The overnight +12% on 3064856 widened the twin gap to 16% without any comp moving (comps ±5.9%).
- `recommend`'s +10% comes from the +11-pt 30-day lead alone and ignores the rating cap.
- Reyhan's 28 Nov 08:55Z edit (13-21 Dec min 3, no price) is fact, not a proposal. It removed the -2% and the 14-16 Dec min 2 that were confirm-or-revert. The remaining -2% on 10-12 and 22-26 Dec covers nights that are booked or blocked on both twins.

### January twins: hold (0%), about -15% vs median; Reyhan's -8% (2-31 Jan) stays confirm or revert
| Stay | Ours 3090701 / 3064856 (28 Nov) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` |
|---|---|---|---|---|---|---|---|---|
| **5-8 Jan** | **201.67 / 195.67** (203.67 / 195.67) | 211.33 (8) | P38 -4.6%; P38 -7.4% | +12.3%; +8.9% | P37 / P33 (51, 220.00) | 168.3 / 161.7 vs 197.0 (**17%**) | 0.901 | raise +10% |
| **14-17 Jan** | **199.00 / 193.33** (201.67 / 194.00) | 217.00 (8) | P25 -8.3%; P25 -10.9% | +7.9%; +4.8% | P34 / P26 (50, 214.83) | 165.3 / 159.0 vs 198.7 (**13%**) | 0.901 | raise +10% |

- **One-line reason:** both twins are 5-12% over the rating line, so no rise. At P25-P38 with a +11-pt lead, no cut either. Market occupancy is 13-17%, so unsold comps (£136-430) are the only price evidence.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb shows 6 guests)

No edit (call 1), overrides unchanged (call 4), no new booking.

**Open nights:**
- **14-18 Dec** (5 n, min 3): **284/299/295/312/328 = £1,518** (28 Nov £1,545, -1.7%; 17 Dec 333 -> 312, 18 Dec 318 -> 328; engine, no edit).
- **26 Dec** (min 1): **555** (565; `uncustomized_price` 381).
- **3 Jan onwards** (-5%, min 3).
- 30 Nov-13 Dec, 19-25 Dec and 27 Dec-2 Jan are all booked, so there are **no other open nights** before 3 Jan.

"Line" = comp median x 0.85 (judgement); the tool's x1.08 line is also shown. Market percentiles use the Nearby Listings 1-3 BR compset (2 BR summary median 252).

| Stay | Ours 29 Nov (28 Nov) | Comp median (n) | Comp pctl / vs median | vs line x0.85 / x1.08 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d, +41 pts) |
|---|---|---|---|---|---|---|---|---|
| 4-6 Dec (Fri-Sun default) | booked | 310.00 (1) | comps only | | (16, 740.25) | | | |
| 1-3 Dec (midweek default) | booked | 294.75 (6) | comps only | | (36, 314.50) | | | |
| 29-31 Dec (30-day default) | booked | 382.75 (2) | comps only | | (22, 647.00) | | | |
| 14-17 Dec | 274.00 (278.00) | 281.00 (9) | P44 / -2.5% | +14.7% / -9.7% | P52 (52, 269.50) | 292.7 vs 215.0 (31%) | 0.765 | raise +10% |
| **14-19 Dec (all 5 open nights)** | **262.40** (strike £1,517 -> £1,312) (266.40) | 291.80 (7) | **P29 / -10.1%** | **+5.8% / -16.7%** | P34 (53, 294.60) | 303.6 vs 219.0 (32%) | 0.765 | raise +10% |
| 16-19 Dec | 288.67 (strike £992 -> £866) (292.67) | 309.00 (7) | P43 / -6.6% | +9.9% / -13.5% | P40 (52, 306.50) | 311.7 vs 222.3 (32%) | 0.766 | raise +10% |
| **26 Dec (orphan, 1 n)** | **575.00** (strike £650 -> £575) (583.00) | **437.00 (1)** | **P100 / +31.6%** | +54.8% / +21.8% | **P58** of 1-night 2-beds (19 excl. ours, median £449, range £206-1,180) | **555** vs P50 248, P75 316, **P90 434** (38%) | 0.766 | raise +5% |
| 26-30 Dec (context) | 27 Dec booked | 369.00 (7) | comps only | | (38, 410.25) | | | |
| **3-6 Jan** (new) | **257.00** (strike £878 -> £771) | 281.00 (**11**) | P36 / -8.5% | +7.6% / -15.3% | P58 (52, 238.83) | 230.0 vs 197.3 (21%) | 0.900 | raise +10% |
| **5-8 Jan** | **249.00** (strike £828 -> £747) (251.00) | 270.00 (**12**) | **P33 / -7.8%** | +8.5% / -14.6% | P54 (46, 236.67) | 221.0 vs 192.3 (16%) | 0.900 | raise +10% |
| **14-17 Jan** | **248.33** (strike £840 -> £745) (249.33) | 281.00 (**11**) | **P27 / -11.6%** | +4.0% / -18.2% | P45 (51, 250.00) | 220.3 vs 197.0 (16%) | 0.900 | raise +10% |

### 14-18 Dec: hold (0%). Supported position about -5% to -10% vs comp median (judgement), and we are there
- P29-P44 of comps (n=7-9), -2.5% to -10.1% vs median. That is +5.8% to +14.7% over the 0.85 line and 9.7% to 16.7% under the tool's x1.08 line.
- PriceLabs averages 293-312, above market P75 for those dates, at 31-32% market occupancy.
- **One-line reason:** a rise needs the 5.0 rating to count, and 3 reviews (gap -15) are too few. A cut is not argued at 3-10% under the comp median with a +41-pt lead.

### 26 Dec (Reyhan +100%, min 1): hold on Airbnb; the only case for a cut is Booking.com (NOT CHECKED). Confirm or revert stays
- Airbnb **£575** (PriceLabs 555 x 0.766 + 150). The room equivalent is **£425**, just under market **P90 434**, and the 5 Dec orphan sold at £426 room.
- **Like-for-like:** the only kept comp returned, 1684834789445533643 (lift/balcony, 12th-floor skyline, now 4.42 from 19), is unchanged at **£437**. We are **+31.6%** above it (P100, n=1).
- **Wider sample:** P58 of 19 one-night 2-beds (median £449).
- **Booking.com:** at the +15% markup the Standard Rate would be about 555 x 1.15 = **£638** room. That is computed from policy and **NOT CHECKED** live (WAF); it would be 1.47x market P90.
- **Supported:**
  - **0% on Airbnb.**
  - Range 0% to -23% applies to the Booking.com price only, and only if Booking.com is seen live at about £638.
  - No rise is supported.
  - The +100% is not settled by policy: **confirm or revert** for Corentin, no new proposal.

### January (3 Jan onwards): hold (0%), about -8% to -12% vs comp median
- P27-P36 (n=11-12), -7.8% to -11.6%. That is +4% to +9% over the 0.85 line and 15-18% under x1.08.
- PriceLabs 220-230 is 12-17% above market P50 at 16-21% market occupancy.
- **One-line reason:** like-for-like, we sit just under the median, where a 3-review listing should, and thin January demand argues against a rise. The -5% Jan override stays as set (not settled by policy, not proposed).

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P02 Ladbroke Grove, P03 Bayswater
Blocked on purpose (policy `intentional_blocks`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (no rows in `listings.csv` or `prices.csv` for 29 Nov). Own price, percentile, rating gap and premium are **NOT CHECKED**. No comps built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge at 29 Nov 07:22:36Z; not retried or bypassed). This covers Booking.com comps, our Booking.com prices (including the computed ~£638 Standard on P20 26 Dec and the reopened P13 7-9 Dec), P20's Booking.com capacity and the twins' Booking.com gap. Comp cancellation terms come only from Airbnb pills.
2. **Cause of the P13 split move** (-10.7% / -15.7% on 30 Nov-13 Dec, +11.9% / +3.4% on 15-29 Dec): NOT CHECKED. No override, log or customization explains it beyond Reyhan's ~2%. The 0-15 / 16-30-day occupancy windows are an inference. The brief's "~-10% on 29 nights" is wrong in direction for 15 of them.
3. 3090701 has no `smoobu_price` in `prices.csv` (PriceLabs `price` used). Its Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
4. **Airbnb factors** (0.765-0.770 at 28 days or less, 0.90 beyond) and the strikethroughs are inferred from prices; the rule is NOT CHECKED.
5. **P20 Airbnb capacity 6 vs policy 4** (11th day): who changed it is NOT CHECKED.
6. **Thin comp coverage:** P13 n=0-4 on 4-6 Dec, 1-3, 1-2, 29-31, 13-16, 17-20 (skewed), 18-21, 19-22 and 13-22 Dec. P20 n=1-2 on 4-6 Dec, 26 Dec and 29-31 Dec. Only unsold comps can be priced, which biases peak medians.
7. P20 market percentiles use the 1-3 BR compset. With 3 reviews the 0.85 line is judgement (the tool says x1.08). I did not re-read 3090701's customizations today.
8. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
