# Competitor positioning: WEST + HERTS (D = 2026-12-11)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only. PriceLabs: **7 read calls, one per message**, all returned 200:
1. `get_user_logs` (listing, 9-11 Dec) for 3064856, 3090701, 3547481 and 2999946: 9 entries, all Reyhan. **One new save since yesterday's report: 10 Dec 18:35:40Z, 3064856 + 3090701 (copied from parent), 13-18 Dec DSO +1% -> -2%, min 2.** That save is what pushed both twins at 18:40Z. No new edit on P20 or P02; **P20 1-31 Jan -5% (9 Dec 15:32:10Z) is still the latest entry, and the 9 Jan breakdown still shows it.**
2. `get_listing_prices` reason=true, 3064856, 31 Dec.
3. `get_listing_prices` reason=true, 3064856, 8-9 Jan.
4. `get_listing_prices` reason=true, 3090701, 9 Jan.
5. `get_listing_prices` reason=true, 3547481, 9 Jan.
6. `get_listing_prices` reason=true, 3547481, 26 Dec.
7. `get_neighbourhood_data` (detail) 2999946 (P02): 1 BR median 194 (n=212).
8. `get_neighbourhood_data` (detail) P03 Channex listing: Nearby Listings, all bedroom counts; 3 BR category n=29, median 430.
- P13 and P20 market percentiles come from the market agent's verbatim `get_neighbourhood_data` files of this morning (3064856 07:05Z: 2 BR median 219, n=114; 3547481 07:07Z: 2 BR median 255, n=148). I did not call them again.

**OTAs:**
- **Airbnb:** I fetched the listing pages for all 26 ids (the 23 comps, 1761224847419174970 and our 3) and 18518346 between **2026-12-11 07:06:15 and 07:07:07Z**. All returned HTTP 200. Searches ran **07:08:06-07:15:19Z** with the same scripts, search boxes and 4-adult search parameter as 18 Nov-10 Dec, with 0 failed requests. Default stays today (Friday): **18-20 Dec** (next Fri-Sun), **15-17 Dec** (Tue-Thu) and **10-12 Jan** (30 days out). I kept every 10 Dec stay that has not started. For P13 I added 12-13, 12-14, 25-27 Dec, **30 Dec-1 Jan, 31 Dec-1 Jan, 31 Dec-2 Jan (NYE)**, 8-11 and 10-13 Jan. For P20 I added 9-12 Jan. 11-13 Dec and 11-18 Dec were dropped because they have started.
- **Booking.com: NOT CHECKED.** Yesterday's plain search hit the AWS WAF challenge (HTTP 202) and the brief says not to bypass it, so I did not try again today.

**Method change: results shown for other dates are now excluded.** Airbnb sometimes returns a listing with a date badge, for example "19-21 Dec", and a price for *those* dates. That means the listing is not available for the dates I searched. Today this happened 4 times in probes and 12 times in the wider P13 sample, and 0 times on 10 Dec. The cases were: our 3090701 on 12-14 Dec (badge "19-21 Dec", £496 = its 19-21 Dec price); comps 1201539290247676065 and 1598588327559113265 on 19-21 Dec (badge "2-4 Jan"); and 1598588327559113265 on 26-27 Dec (badge "2-3 Jan"). All of these are dropped and flagged in `source`.

**Method** (unchanged otherwise): price = Airbnb total / nights after any offer shown. It **includes the £150 cleaning** and any Airbnb guest fee; taxes are not shown separately. The quality line is comp median x (1 + `quality_premium`). P13: `quality_premium(4.31, 4.74)` and `quality_premium(4.36, 4.74)` = **-0.15** (cap). P20: the tool gives +0.078 (5.0 vs 4.805), but I keep the judgement line at x0.85 because 4 reviews prove little. `recommend` inputs come from kpi_pack 11 Dec (`pricelabs_occ_next_30_incl_blocks` / `market_occ_30`): **P13 50% vs 43%** (lead +7 pts) and **P20 60% vs 36%** (lead +24 pts). Airbnb factor = (total - £150) / sum of today's PriceLabs `price`: **0.765-0.767** at 28 days or less, 0.810-0.812 on 5-night stays and 7-10 Jan, 0.852-0.857 on 8-11 Jan, **0.900-0.901** beyond. It fits today's `price` and not the `user_price` field, which gives 0.741-0.759. So **Reyhan's 10 Dec -2% is live on Airbnb**. For P20 this also means **9 Jan 225 and 26 Dec 556 are live**, even though `user_price` still shows 208 / 562 and the last push is 10 Dec 08:01Z.

**Comp sets: same ids as yesterday, with ONE replacement (P20).**
- **P13:** I kept the same 11 ids, including **18518346** (in the set since 10 Dec, replacing 1761224847419174970, which shows sleeps 4 again today). All 11 are active: each was priced on 5-30 of today's 36 stays.
- **P20:** I replaced **1684834789445533643** (lift/balcony, 12th-floor skyline, 4.45 from 20 reviews) because it went **inactive**. It was not returned on any of today's 27 stays (14 Dec-7 Feb). Seven more probes 07:15:48-07:16:06Z also missed it: a 0.2 km box with 2 or 4 adults on 21-24 Dec, 12-15 Jan, 19-22 Jan, 25-28 Jan and 1-4 Feb, and a ~70 m box with 1 adult on 12-15 Jan and 25-27 Jan. Its listing page is still live (HTTP 200, sleeps 4). Yesterday it was priced on 21 of 27 stays. The replacement is **813089760121939738**: 0.59 km, 2 bed, sleeps 4, 4.33 from 21 reviews, lift, balcony and paid parking. It has a similar profile and distance to the comp it replaces (0.56 km, 4.45 from 20). It priced at £206.25-£212.50 a night on 14-18 Dec stays, £223.00-£233.00 on January stays and £201.57 on 31 Jan-7 Feb. I checked 12 other nearby 2-beds and rejected them: 6 sleep 6 (1477358965087450663, 41905186, 1735654819087369781, 1582139467294532399, 1629179343663356763, 1430994043668466599); 1797122586859643513 and 1090562016185626181 have 7 and 5 reviews; 1668240766698693666, 968752762175738149, 1439222085860877494 and 1685056866796470494 qualify but are rated 4.79-5.0 with 17-101 reviews, so they are less like the comp they would replace. 813089760121939738 was priced on 18 of the 27 stays: 15 from the wide search and 3 from 0.2 km box probes at 07:17:08-07:17:24Z. The exact times are in `source`. With the replacement, the **P20 January comp median is £269.33 on 5 of 11 January stays** (yesterday 6, before the replacement). On the same 11 kept ids it would be £281.00 on those stays.

**Ratings and reviews** (listing pages 11 Dec). Comps: 1016465248942791796 4.61 -> 4.60 (82 -> 83); 1568001017881493647 4.87 -> 4.88 (23 -> 24); 757342335233586120 4.85 -> 4.86 (13 -> 14). **Ours are unchanged: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (4).** Comp medians: P13 **4.74 / 15**, P20 **4.80 / 18**. Review gaps: 3090701 **-4**, 3064856 **-2**, P20 **-14**.

**P20 Airbnb capacity: still 6 (23rd day).** Our page shows `personCapacity` **6** at 07:07Z, against max 4 in policy `listing_facts.P20`. It stays **confirm or revert** for Corentin; I propose nothing. Searches use the 4-adult parameter and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 10 Dec (Airbnb):**
- **P13:** 139 comp pairs, all within ±9.0%. **1014671215040555613** cut 24-27 Dec again (-9.0%, £223.33 -> £203.33; sixth day running) but **raised 15-17 Dec +6.9% and 15-18 Dec +7.9%**. 1435433076956934058 rose +5.8% on 17-20 Dec. 1411449348357673454 fell 3.1-3.6% on 7-10 / 9-12 Jan, and 1568189670839493789 rose +3.2% on 8-10 Jan. The rest moved 0%. **Ours: 13-22 Dec -1.2% to -3.8% on both twins (Reyhan's +1% -> -2%). 3064856 3-10 Jan -4.5% to -10.5%; 3090701 -1.0% to -5.3%.**
- **P20:** 170 pairs, all within ±8.2%. 1316210326145130709 (lift, 2 bath) fell 7.5-8.2% on 15-23 Dec; the rest stayed within ±4.5%. **Ours: 14-19 Dec +0.9% to +2.0%; 26 Dec £580 -> £576 (-0.7%); January -1.3% to -6.8% (6-9 Jan -6.8% as it crossed into the 28-day band), 14-17 / 18-21 Jan +1.0% / +3.9%.**

**Rows written:** I appended **2,927 rows** to `data/snapshots/2026-12-11/comps.csv` under `flock` on `.comps.csv.lock`. Another agent had already copied the file forward from 10 Dec; it now has 105,779 lines. Breakdown:
- Kept comps: P13 396 (11 x 36 stays), P20 324 (12 x 27).
- Ours: `P13:ours` 72 and `P20:ours` 27.
- Wider sample: `P13:wide` 1,029 and `P20:wide` 1,074.
- `P20:probe` 5: the activity probes of 1684834789445533643, with blank prices.

813089760121939738 rows carry "REPLACEMENT from 11 Dec for 1684834789445533643 (INACTIVE ...)" in `source`. A blank price with "NOT RETURNED" means the comp was not returned for that stay. "ALTERNATIVE-DATES" marks the badge cases. I also appended **68 rows** (our Airbnb displayed prices) to `channel_checks.csv` under `.channel_checks.csv.lock`; it now has 1,874 lines. To filter, use `source` contains "comp-west", "checked 2026-12-11" and "stay <ci> to <co>". "adults 4" is the search parameter, not a reservation guest count.

**Recompute check:** `snapshot.load('2026-12-11')` + `positioning.comp_summary`, filtered on stay, matches the tables:
- P13 15-17 Dec (3064856 £209.00): n=7, median 216.00, P43, -3.2%.
- P13 16-19 Dec (£190.00): n=5, median 268.67, P20, -29.3%.
- P13 18-20 Dec (£230.00): n=4, median 250.25, P50, -8.1%.
- P13 4-7 Jan (£169.33): n=9, median 208.67, P22, -18.9%.
- P13 9-12 Jan (£200.00): n=9, median 208.67, P44, -4.2%.
- P20 14-18 Dec (£255.25): n=7, median 279.00, P43, -8.5%.
- P20 6-9 Jan (£223.67): n=12, median 269.34, P17, -17.0%.
- P20 9-12 Jan (£234.33): n=12, median 266.00, P33, -11.9%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-11 07:08-07:18Z)
- Blank = comp not returned for that stay (booked, min stay, or only offered for other dates). "Not returned" for us = booked/blocked, min stay not met, or unbookable.
- Strikethroughs are Airbnb's own display; on our listings the search card labels them "Last-minute discount". Cleaning is INCLUDED in every cell.
- Platform Airbnb; check date 2026-12-11. Search box centres: P13 51.50882, -0.23425; P20 51.49601, -0.01586. Exact per-stay check times are in `source`.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 15 Dec-17 Dec | 10 Jan-12 Jan | 12 Dec-13 Dec | 12 Dec-14 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 14 Dec-19 Dec | 23 Dec-25 Dec | 24 Dec-27 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 30 Dec-1 Jan | 31 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 10 Jan-13 Jan | 3 Jan-8 Jan | 14 Jan-17 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (129) | Patio; Superhost; since 10 Dec (replaced 1761224847419174970, sleeps 4) |  |  |  |  |  |  | 312.33 | 312.33 | 312.33 | 312.33 | 322 | 331.33 |  | 340.67 |  | 289.6 |  | 521.67 |  |  |  |  |  | 347.67 | 347.67 | 347.67 | 347.67 | 347.67 |  | 347.67 | 347.67 | 347.67 | 325 | 347.67 | 347.67 | 347.67 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | Paid parking; Guest favourite; free cancellation | 217 | 207 | 244 |  |  | 207 | 198.67 | 198.67 | 198.67 | 199.33 | 205.33 | 205.33 | 215.5 | 205 | 208 | 192.4 | 230 | 232.33 | 249 |  |  |  |  | 235.67 | 235.67 | 235.67 | 235.67 | 235.67 | 244 | 235.67 | 235.67 | 235.67 | 229 | 235.67 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  |  | 206 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 477.5 |  | 413 | 188.67 | 188.67 | 188.67 | 188.67 |  |  | 188.67 | 188.67 | 188.67 | 174.8 |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 239 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 230 | 230 | 230 | 230 | 230 | 255 | 224.67 | 219.33 | 214 | 210 | 225.33 | 229.67 | 234 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 181 | 182.67 | 184 | 190.33 |  | 183 | 178.33 | 172.67 | 166.2 | 201.67 | 204.67 | 203.67 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  | 162.5 | 146.5 |  |  |  |  | 151.67 |  |  |  |  |  |  | 162.5 |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 159.67 | 147.67 | 135.67 | 133 | 154.67 |  | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | none listed | 205.5 | 216 | 233.5 |  |  |  |  |  | 191 | 177 | 179.33 | 179.33 | 205.5 | 179.33 | 202 |  | 208 | 203.33 | 238.5 |  |  |  |  | 208.67 | 208.67 | 208.67 | 208.67 | 208.67 | 233.5 | 208.67 | 208.67 | 208.67 | 188.4 | 208.67 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5.0 (10) | Lift; skyline view | 423 | 431 | 433.5 |  |  |  |  |  | 416.67 | 422 | 427.33 |  |  |  |  |  |  |  |  |  |  |  |  | 444.67 | 444.67 | 444.67 | 450.67 | 456.67 | 477 | 448.33 | 434 | 419.33 | 433.2 | 430.33 | 430.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.6 (83) | Paid parking |  | 258 |  |  |  | 234.5 | 230.33 | 246 | 254 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5.0 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation | 283.5 | 283.5 |  |  |  |  |  |  | 268.67 | 268.67 | 268.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 316.67 | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.73 (15) | Paid parking; garden |  | 162.5 | 152.5 |  |  |  |  | 151.67 |  |  |  |  |  |  | 162.5 |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 161.67 | 151.67 | 141.67 | 133 | 161.67 |  | 161.67 |
| **Comp median (n)** | | | 4.74 (15) | | **250.25** (4) | **216.00** (7) | **233.50** (7) | - (0) | - (0) | **220.75** (2) | **230.33** (3) | **198.67** (5) | **261.33** (6) | **268.67** (5) | **268.67** (5) | **205.33** (3) | **210.50** (2) | **205.00** (3) | **182.25** (4) | **241.00** (2) | **219.00** (2) | **232.33** (3) | **243.75** (2) | - (0) | **477.50** (1) | - (0) | **413.00** (1) | **219.33** (8) | **208.67** (9) | **208.67** (9) | **208.67** (9) | **219.33** (8) | **238.75** (6) | **208.67** (9) | **208.67** (9) | **208.67** (9) | **188.40** (9) | **217.00** (8) | **235.67** (7) | **234.00** (9) |
| Wider 2-bed sample median (n) | | | | | 300.00 (19) | 227.00 (46) | 213.00 (45) | 390.00 (3) | 290.00 (19) | 257.50 (36) | 229.00 (38) | 214.33 (45) | 229.50 (48) | 249.50 (38) | 255.67 (29) | 272.67 (29) | 300.00 (15) | 292.00 (31) | 264.00 (24) | 243.40 (37) | 277.75 (22) | 291.33 (29) | 318.25 (16) | 451.50 (4) | 498.50 (7) | 835.00 (2) | 457.50 (9) | 221.67 (41) | 224.33 (39) | 210.33 (39) | 219.67 (40) | 230.33 (45) | 244.00 (43) | 213.00 (42) | 216.00 (47) | 200.50 (46) | 207.90 (44) | 215.67 (49) | 223.00 (41) | 215.83 (42) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | **243.00** | **220.00** | not returned | not returned | not returned | **226.50** | **199.00** (strike £676 -> £597) | **196.33** | **197.00** | **202.00** (strike £686 -> £606) | **212.67** (strike £724 -> £638) | **218.00** (strike £743 -> £654) | **248.00** | **222.33** (strike £758 -> £667) | **244.50** (strike £549 -> £489) | **188.60** (strike £1,031 -> £943) | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **204.00** (strike £693 -> £612) | **204.33** (strike £695 -> £613) | **204.33** (strike £694 -> £613) | **203.67** (strike £692 -> £611) | **211.67** (strike £689 -> £635) | not returned | **209.00** | **207.33** | **199.00** | **193.00** (strike £1,055 -> £965) | **206.67** | **212.33** | **212.00** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | **230.00** | **209.00** | not returned | not returned | not returned | **215.00** (strike £480 -> £430) | **188.00** (strike £636 -> £564) | **185.33** (strike £627 -> £556) | **185.67** (strike £629 -> £557) | **190.00** (strike £645 -> £570) | **200.00** | **205.00** (strike £697 -> £615) | **234.50** | **209.00** | **231.50** | **176.40** (strike £963 -> £882) | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **168.67** | **169.33** | **169.00** | **168.33** (strike £568 -> £505) | **178.00** (strike £576 -> £534) | not returned | **188.33** | **200.00** | **203.00** | **155.60** (strike £848 -> £778) | **211.33** | **217.00** | **217.00** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 15 Dec-17 Dec | 10 Jan-12 Jan | 14 Dec-17 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-19 Dec | 14 Dec-19 Dec | 20 Dec-23 Dec | 23 Dec-25 Dec | 24 Dec-26 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 27 Dec-29 Dec | 3 Jan-6 Jan | 4 Jan-7 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 8 Jan-13 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan | 31 Jan-7 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 281 | 279 | 281 | 281 |  | 277.8 | 281 |  |  |  | 279.25 |  | 281 | 281 | 281 | 281 | 281 | 281 | 281 | 277.8 | 281 | 281 | 281 | 254 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | Terrace; free parking; Guest favourite; free cancellation |  |  | 288.5 |  |  |  |  |  |  |  |  |  |  |  |  | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 257.67 | 233 | 257.67 | 257.67 | 257.67 | 203.57 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  | 353 | 304.5 |  |  |  |  |  |  |  | 403.5 |  |  |  | 403.5 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 294.67 | 286.6 | 294.67 | 294.67 | 294.67 | 322.29 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.85 (59) | Lift; 2 bath |  |  |  |  |  | 260 | 277.67 |  |  | 282 |  |  |  |  |  | 310.67 | 306.67 | 301 | 295.67 | 293.33 | 283 | 274.33 | 262.4 | 270 | 289 | 291 | 273 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 424 | 421.5 | 424 | 424 |  | 420 | 382.67 |  |  |  | 380.25 |  | 382.67 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 | 378.6 | 382.67 | 382.67 | 382.67 | 339.71 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 244.5 | 247 | 224.33 | 214.5 | 224.33 |  |  |  | 206 | 253.5 | 292.5 |  |  | 281.5 |  | 227 | 227 | 227 | 227 | 227 | 227 | 211.2 | 227 |  | 227 | 233.57 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 368.67 | 365.25 | 368.67 | 368.67 |  | 363.2 | 333.33 |  |  |  | 329.75 |  | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 | 327.8 | 333.33 | 333.33 | 333.33 | 293.43 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 204.67 | 204.67 | 204 | 201.67 | 201.67 | 201 | 200.33 | 197.4 | 200.33 |  | 207.67 | 195.14 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  | 188 | 181 | 174.67 |  |  |  |  |  | 206.67 |  |  |  |  |  | 176.67 | 176.67 | 176.33 | 174.67 | 174.67 | 172.33 | 170 | 160.8 | 169.33 | 178.33 | 173.67 |  |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | Paid parking; townhouse |  | 227 | 264 | 212.67 | 205.75 | 212.67 |  |  |  |  |  |  |  |  |  | 250 | 250 | 250 | 250 | 250 | 250 | 250 | 238.4 | 250 | 250 | 250 | 222.43 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Guest favourite | 335 | 326 | 322.5 | 306 | 296 | 306 | 309 | 330.5 | 291.8 | 348.67 | 390 | 390 |  | 360 | 390 | 298.33 | 290 | 290 | 298.33 | 306.67 | 315 | 306.67 | 289 | 298.33 | 306.67 | 290 | 277.86 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | Lift/balcony/paid parking; NEW 11 Dec (replaces 1684834789445533643, not bookable on any probed date) |  | 212.5 | 231.5 | 210 | 206.25 | 210 |  |  |  |  |  |  |  |  | 257.5 | 233 | 233 | 233 | 231.67 | 230.33 | 229 | 229 | 223 | 229 | 229 | 229 | 201.57 |
| **Comp median (n)** | | | 4.80 (18.0) | | **335.00** (1) | **235.75** (6) | **264.00** (7) | **252.67** (8) | **279.00** (7) | **270.50** (8) | **309.00** (5) | **330.50** (1) | **327.50** (4) | **282.00** (7) | **390.00** (3) | **341.25** (2) | - (0) | **344.88** (4) | **335.75** (4) | **281.00** (11) | **257.67** (11) | **269.33** (12) | **269.33** (12) | **269.33** (12) | **269.33** (12) | **266.00** (12) | **250.40** (12) | **263.83** (12) | **285.00** (10) | **269.33** (12) | **254.00** (11) |
| Wider 2-bed sample median (n) | | | | | 417.50 (23) | 289.50 (50) | 250.50 (45) | 258.33 (49) | 261.38 (48) | 269.00 (45) | 306.00 (50) | 333.75 (38) | 315.40 (55) | 333.33 (41) | 390.00 (33) | 412.00 (30) | 451.00 (14) | 397.00 (32) | 397.00 (28) | 237.00 (53) | 225.17 (50) | 228.67 (49) | 239.50 (50) | 250.50 (58) | 244.33 (57) | 236.67 (54) | 225.00 (53) | 229.00 (49) | 252.00 (57) | 233.00 (56) | 210.00 (50) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5.0 (4)** | | 6 | | | not returned | not returned | not returned | **260.67** (strike £894 -> £782) | **255.25** (strike £1,175 -> £1,021) | **269.33** (strike £924 -> £808) | **281.33** (strike £967 -> £844) | **321.00** | **254.80** | not returned | not returned | not returned | **576.00** (strike £651 -> £576) | not returned | not returned | **235.67** (strike £805 -> £707) | **234.00** (strike £799 -> £702) | **228.00** | **223.67** (strike £763 -> £671) | **232.00** (strike £757 -> £696) | **231.00** | **234.33** (strike £800 -> £703) | **212.40** | **229.33** (strike £807 -> £688) | **244.33** (strike £835 -> £733) | **251.67** (strike £846 -> £755) | not returned |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight, and why
These are the PriceLabs `price` changes from 10 Dec to 11 Dec (raw price files). Both twins were pushed at 10 Dec 18:40:16Z and were not refreshed in the nightly run.

| Nights | 3064856 | 3090701 | Cause | Status |
|---|---|---|---|---|
| 12 Dec | 221 -> 219 | 238 -> 237 | - | sold (3090701 Airbnb 10-13 Dec) / twin Blocked |
| **13-18 Dec** | 193/187/183/184/190/202 -> **186/180/174/176/182/191** (-3.6% to -5.4%) | 209/202/197/198/205/217 -> 201/195/188/190/198/207 (-3.4% to -4.6%) | **Reyhan DSO +1% -> -2%, 10 Dec 18:35:40Z** (both twins, min 2) | open, min 2 |
| 19-21 Dec | 219/206/214 -> 214/202/207 (-1.9% to -3.3%) | 237/222/231 -> 232/219/224 | no logged edit; engine | open, min 2 |
| 22 Dec | 213 -> 207 | 230 -> 224 | engine | sold (Booking.com 22-27 Dec on 3064856) |
| **23 Dec** | **203 -> 215** (+5.9%) | **219 -> 233** | engine | sold / twin Blocked |
| **25 Dec** | 214 -> 197 (-7.9%) | **264 -> 214 (-18.9%)** | engine | sold / twin Blocked |
| 24, 26 Dec | 202 -> 197; 217 -> 200 | 218 -> 213; 267 -> 260 | engine | sold / twin Blocked |
| **27 Dec-2 Jan** | -7.1% to -8.8% (**31 Dec 252 -> 231**; 1 Jan 239 -> 220) | -2.3% to -3.9% (31 Dec 310 -> 300) | 3064856: Booking Recency -8% (see below) | sold (Airbnb 27 Dec-3 Jan on 3090701) / 3064856 Blocked |
| **3-7 Jan** | 166/167/167/166/165 -> **153/156/156/155/155** (-6.1% to -7.8%) | 204/206/206/204/203 -> 199/202/202/201/201 (-1.0% to -2.5%) | 3064856: Booking Recency -8% now reaches these nights | open, min 3 |
| **8 Jan** | **178 -> 154 (-13.5%)** | 203 -> 200 | 3064856: OBA -15% -> -20% plus Booking Recency -8% | open |
| **9 Jan** | **175 -> 164 (-6.3%)** | **172 -> 197 (+14.5%)** | 3064856 OBA -15% -> -20%; 3090701 OBA -> -4% | open |
| 10-31 Jan | -1% to +3% | -1% to +3% | window roll | open |

**Breakdowns (reason=true, today):**
- **3064856, 31 Dec (231, Blocked):** base 270, seasonality -5% -> 256, demand +26% -> 323. Then **OBA -20%** -> 258, **Booking Recency (custom) -8%** -> 239, **DSO -3%** -> **231**. 258 x 0.97 = 250 is about yesterday's 252. So the step is the **Booking Recency -8% now applying to the 27 Dec-8 Jan nights** (inference: yesterday's 31 Dec breakdown was not pulled).
- **3064856, 8 Jan (154):** 270, seasonality -17%, demand -1% -> 220. Then **OBA -20%** -> 176, **Booking Recency -8%** -> 162, **DSO -5%** -> 154. Yesterday 178 is about 220 x 0.85 x 0.95, i.e. OBA -15% and no recency factor (inference).
- **3064856, 9 Jan (164):** 216 -> **OBA -20%** -> 173 -> DSO -5% -> 164. There is no recency factor on this night. Yesterday: OBA -15% -> 185 -> 175.
- **3090701, 9 Jan (197):** 216 -> **OBA -4%** -> 207 -> DSO -5% -> 197. The two twins share the same market price (216) and DSO; **only the OBA tier differs (-20% vs -4%)**. That is why 9 Jan is 164 vs 197, a 17% gap.
- **Reyhan's January -5% is still on** both twins (8 and 9 Jan breakdowns), and the 25 Dec-9 Jan re-pricing is engine-driven, not a new edit (get_user_logs).

### Market position by period (PriceLabs `price` today vs Nearby Listings 2 BR, n=114)
| Period | Market P50 avg (occ) | 3064856 avg (10 Dec) / vs P50 / band | 3090701 avg (10 Dec) / vs P50 / band | Status |
|---|---|---|---|---|
| 12 Dec | 228 (69%) | 219 (221) / -3.9% / P25-P50 | 237 (238) / +3.9% / P50-P75 | sold |
| 13-18 Dec | 221.5 (42%) | 181.5 (189.8) / **-18.1%** / P25-P50 | 196.5 (204.7) / -11.3% / P25-P50 | open |
| 19-21 Dec | 252.3 (56%) | 207.7 (213.0) / -17.7% / P25-P50 | 225.0 (230.0) / -10.8% / P25-P50 | open |
| 22-23 Dec | 257.0 (56%) | 211.0 (208.0) / -17.9% | 228.5 (224.5) / -11.1% | sold |
| 24-26 Dec | 280.7 (62%) | 198.0 (211.0) / **-29.5% / below P25** | 229.0 (249.7) / -18.4% / P25-P50 | sold |
| 27-30 Dec | 307.0 (68%) | 223.8 (244.0) / -27.1% / below P25 | 290.2 (300.5) / -5.5% / P25-P50 | sold |
| **31 Dec** | 308 (68%) (P25 236, P75 375, P90 458) | **231 (252) / -25.0% / below P25** | **300 (310) / -2.6% / P25-P50** | sold |
| 1-2 Jan | 247.0 (46%) | 208.5 (225.5) / -15.6% | 270.0 (278.0) / +9.3% / P50-P75 | sold |
| **3-7 Jan** | 201.2 (22%) | **155.0 (166.2) / -23.0% / below P25** | 201.0 (204.6) / -0.1% / P25-P50 | open |
| 8 Jan | 205 (18%) (P25 163) | **154 (178) / -24.9% / below P25** | 200 (203) / -2.4% | open |
| 9 Jan | 203 (15%) (P25 161, P75 259) | 164 (175) / -19.2% / P25-P50 | 197 (172) / -3.0% / P25-P50 | open |
| 10-31 Jan | 201.6 (13%) | 179.7 (178.3) / -10.9% / P25-P50 | 174.8 (174.5) / -13.3% / P25-P50 | open |

### 12-13 Dec and 12-14 Dec: sold; numbers only
- **Booked:** 3090701 Airbnb 10-13 Dec (confirmed, made 15 Nov); 3064856 Blocked (linked twin). 13 Dec is open (min 2).
- **Airbnb:** like-for-like **n=0** on 12-13 Dec (all 11 comps booked or min stay). The wider 2-bed sample has n=3, median £390.00 (£293-£528). On 12-14 Dec like-for-like is also n=0; wider n=19, median £290.00. We were not returned on either: our 1587576514709814818 appeared only with the badge "19-21 Dec", so it is closed for these dates, as it should be.
- **Percentile, PriceLabs only:** 3064856 219 = P25-P50, -3.9% vs market P50 228 (P25 196 / P75 298 / P90 353); 3090701 237 = P50-P75, +3.9% (market occupancy 69%).
- **Supported: no action (0%).** One-line reason: sold, so the price only matters if the stay cancels.

### Default stays
| Default stay | Ours | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| **18-20 Dec (Fri-Sun)** | **3064856 £230.00: P50, -8.1%; 3090701 £243.00: P50, -2.9%** | **250.25 (4)** (two lift/view comps at £283.50 / £423) | (19, 300.00): P11 / P16 |
| **15-17 Dec (Tue-Thu)** | **3064856 £209.00: P43, -3.2%; 3090701 £220.00: P57, +1.9%** | **216.00 (7)** (1014671215040555613 +6.9%) | (46, 227.00): P33 / P43 |
| 10-12 Jan (30 days out) | not returned: min 3 (PriceLabs 166/170; 162/165) | **233.50 (7)** | (45, 213.00) |

### 13-22 Dec: +3% supported (revert Reyhan's 10 Dec -2% to +1%), range 0% to +5%
| Stay | Ours 3064856 / 3090701 (10 Dec) | Comp median (n) [same-10 median (n)] | Pctl / vs median: 3064856; 3090701 | 3064856 vs line x0.85 | Wider pctl 3064856 / 3090701 (n, median) | PL avg 3064856 vs mkt P50 (occ) | `recommend` 3064856 |
|---|---|---|---|---|---|---|---|
| 13-15 Dec | 215.00 (strike £480 -> £430) / 226.50 (220.50 / 232.50) | 220.75 (2) [same] | P50 -2.6%; P50 +2.6% | +14.6% | P19 / P33 (36, 257.50) | 183.0 vs 213.0 (45%) | hold |
| **13-16 Dec** | **188.00** (strike £636 -> £564) / 199.00 (193.67 / 205.33) | 230.33 (3) [214.50 (2)] | **P0 -18.4%**; P33 -13.6% | **-4.0%** | P13 / P18 (38, 229.00) | 180.0 vs 212.0 (41%) | raise +5% |
| 14-17 Dec | 185.33 (strike £627 -> £556) / 196.33 (191.33 / 202.33) | 198.67 (5) [175.17 (4)] | P40 -6.7%; P40 -1.2% | +9.8% | P27 / P31 (45, 214.33) | 176.7 vs 213.7 (36%) | hold |
| **15-17 Dec (default)** | **209.00 / 220.00** (215.50 / 226.50) | **216.00 (7)** [same] | **P43 -3.2%**; P57 +1.9% | +13.8% | P33 / P43 (46, 227.00) | 175.0 vs 215.5 (35%) | hold |
| **15-18 Dec** | **185.67** (strike £629 -> £557) / 197.00 (192.33 / 203.00) | 261.33 (6) [254.00 (5)] | **P0 -29.0%**; P17 -24.6% | **-16.4%** | P12 / P17 (48, 229.50) | 177.3 vs 220.3 (37%) | raise +5% |
| **16-19 Dec** | **190.00** (strike £645 -> £570) / 202.00 (197.00 / 208.33) | 268.67 (5) [234.00 (4)] | **P20 -29.3%**; P40 -24.8% | **-16.8%** | P8 / P21 (38, 249.50) | 183.0 vs 231.0 (43%) | raise +5% |
| **17-20 Dec** | **200.00** / 212.67 (strike £724 -> £638) (206.00 / 218.33) | 268.67 (5) [237.00 (4)] | **P20 -25.6%**; P40 -20.8% | **-12.4%** | P7 / P10 (29, 255.67) | 195.7 vs 242.0 (51%) | raise +5% |
| **18-20 Dec (default)** | **230.00 / 243.00** (236.50 / 249.00) | 250.25 (4) [same] | P50 -8.1%; P50 -2.9% | +8.1% | P11 / P16 (19, 300.00) | 202.5 vs 248.0 (56%) | hold |
| 18-21 Dec | 205.00 (strike £697 -> £615) / 218.00 (210.00 / 222.67) | 205.33 (3) [192.33 (2)] | P33 -0.2%; P67 +6.2% | +17.5% | P7 / P10 (29, 272.67) | 202.3 vs 249.3 (55%) | raise +5% |
| 19-21 Dec (min 2) | 234.50 / 248.00 (238.00 / 251.00) | 210.50 (2) | P100 +11.4%; P100 +17.8% | +31.1% | P13 / P33 (15, 300.00) | 208.0 vs 253.0 (57%) | hold |
| 19-22 Dec | 209.00 / 222.33 (213.00 / 226.00) | 205.00 (3) [192.17 (2)] | P67 +2.0%; P67 +8.5% | +19.9% | P10 / P19 (31, 292.00) | 207.7 vs 252.3 (56%) | hold |
| 20-22 Dec | 231.50 / 244.50 (236.00 / 248.50) | 182.25 (4) | P100 +27.0%; P100 +34.2% | +49.4% | P33 / P38 (24, 264.00) | 204.5 vs 251.5 (53%) | hold |
| 14-19 Dec (5 n) | 176.40 (strike £963 -> £882) / 188.60 (183.40 / 195.20) | 241.00 (2) [192.40 (1)] | P0 -26.8%; P0 -21.7% | -13.9% | P5 / P14 (37, 243.40) | 180.6 vs 222.6 (40%) | raise +5% |

**What the evidence supports:**
- **3064856 on the 10 stays with n of 3 or more is at P0-P100, -29.3% to +27.0%, median about -7%.** Yesterday the median was about -16% with fewer stays. The 13-20 Dec midweek block has worsened: **13-16, 15-18, 16-19 and 17-20 Dec are now at P0-P20 and 4.0-16.8% under the x0.85 line.** Yesterday only 15-18 Dec was clearly under it (-13.4%), with 13-16 and 16-19 at about -1%. The comps held (139 pairs, ±9%, mostly 0%), and 1014671215040555613 rose 7-8% on 15-17 and 15-18 Dec. The 13-18 Dec market is at 42% occupancy, with P50 221.5 against our 181.5 (-18.1%).
- **Supported: +3% on 13-18 Dec, i.e. revert Reyhan's 10 Dec 18:35Z DSO -2% back to +1%. Range 0% to +5%.** Above +5% is not supported: 15-17, 18-21 and 19-22 Dec already sit at or just under the median, with too few comps to say more. **Confirm or revert** (Reyhan's edit, not a standing decision). On 19-22 Dec, hold.
- `recommend` gives raise +5% where 3064856 is under P35. That is the top of my range, not more, because of the 0.38-0.43-star gap and a 15-review median against our 13.
- **One-line reason:** after the second cut in two days, the cheaper twin is under its quality line on 4 of the 13-20 Dec stays while comps held or rose, so the -2% has no comp support.

### 23-27 Dec (23 Dec 203 -> 215; 25 Dec 214 -> 197, twin 264 -> 214): sold; numbers only
- **Booked:** Booking.com 22-27 Dec on 3064856 (confirmed, made 16 Nov, £840.75); 3090701 Blocked (linked twin). These moves change nothing we earn.
- **Comps:** 23-25 Dec n=2, median £219.00 (1599999559812004118 £230, 1014671215040555613 £208); 25-27 Dec n=2, median £243.75; 24-27 Dec n=3, median £232.33 (18518346 £521.67 is the high one). Wider medians: £277.75 (22), £318.25 (16), £291.33 (29).
- **26-27 Dec (1 night):** like-for-like **n=0**. 1598588327559113265 was shown only for "2-3 Jan" and is excluded. Wider sample n=4, median £451.50 (£229-£675).
- **PriceLabs only:** 25 Dec 3064856 **197** vs P25 215 / P50 285 / P75 342 = **below P25, -30.9%**; 3090701 214 = **below P25, -24.9%**. 26 Dec 3064856 200 vs P25 220 / P50 290 / P75 356 / P90 442 = **below P25, -31.0%**; 3090701 260 = P25-P50, -10.3%. 23 Dec: 3064856 215 / 3090701 233 vs P25 203 / P50 257 (P25-P50, -16.3% / -9.3%).
- **Supported: no action (0%).** One-line reason: every night 22 Dec-2 Jan is sold on one twin or the other.

### NYE (30 Dec-2 Jan; 31 Dec 252 -> 231): sold; numbers only
- **Booked:** Airbnb 27 Dec-3 Jan on 3090701 (made 26 Oct, £1,766); 3064856 Blocked (linked twin).
- **Comps:** 30 Dec-1 Jan **n=1** (1436773605049626293 £477.50); 31 Dec-1 Jan **n=0** (wider n=2: £745 / £925); 31 Dec-2 Jan **n=1** (1436773605049626293 £413.00; wider n=9, median £457.50). The other 10 comps are booked or under min stay.
- **PriceLabs only:** 31 Dec 3064856 **231 = below P25 236, -25.0% vs P50 308**; 3090701 **300 = P25-P50, -2.6%** (market occupancy 68%, P75 375, P90 458).
- **Supported: no action (0%).** One-line reason: sold at £1,766 for 7 nights. 3064856's 231 is a blocked twin's price, not a sale.

### January (a-p13-base-0312: base 270 vs recommended 250)
| Stay | Ours 3064856 / 3090701 (10 Dec) | Comp median (n) [same-10] | Pctl / vs median: 3064856; 3090701 | vs line x0.85 (3064856; 3090701) | Wider pctl (n, median) | PL avg 3064856 / 3090701 vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| 10-12 Jan (default) | not returned (min 3) | 233.50 (7) | | | (45, 213.00) | 168.0 / 163.5 vs 204.0 (13%) |
| 8-10 Jan | not returned (min 3) | 238.75 (6) | | | (43, 244.00) | 159.0 / 198.5 vs 204.0 (17%) |
| **3-6 Jan** | **168.67** / 204.00 (177.67 / 207.33) | 219.33 (8) [208.67 (7)] | **P25 -23.1%**; P38 -7.0% | **-9.5%**; +9.4% | P20 / P34 (41, 221.67) | 155.0 / 201.0 vs 201.7 (23%) |
| **4-7 Jan** | **169.33** / 204.33 (177.67 / 207.33) | 208.67 (9) [198.67 (8)] | **P22 -18.8%**; P44 -2.1% | **-4.5%**; +15.2% | P23 / P41 (39, 224.33) | 155.7 / 201.7 vs 200.3 (22%) |
| **5-8 Jan** | **169.00** / 204.33 (177.00 / 206.33) | 208.67 (9) [198.67 (8)] | **P22 -19.0%**; P44 -2.1% | **-4.7%**; +15.2% | P26 / P49 (39, 210.33) | 155.3 / 201.3 vs 200.3 (22%) |
| **6-9 Jan** | **168.33** (strike £568 -> £505) / 203.67 (188.00 / 215.00) | 208.67 (9) [198.67 (8)] | **P22 -19.3%**; P44 -2.4% | **-5.1%**; +14.8% | P20 / P45 (40, 219.67) | 154.7 / 200.7 vs 202.0 (20%) |
| **7-10 Jan** | **178.00** (strike £576 -> £534) / 211.67 (198.00 / 214.33) | 219.33 (8) [208.67 (7)] | **P25 -18.8%**; P50 -3.5% | **-4.5%**; +13.5% | P22 / P42 (45, 230.33) | 157.7 / 199.3 vs 203.0 (18%) |
| 8-11 Jan (new) | 188.33 / 209.00 | 208.67 (9) [198.67 (8)] | P33 -9.7%; P56 +0.2% | +6.2%; +17.8% | P31 / P48 (42, 213.00) | 161.3 / 186.3 vs 204.7 (15%) |
| 9-12 Jan | 200.00 / 207.33 (203.33 / 200.67) | 208.67 (9) [198.67 (8)] | P44 -4.2%; P44 -0.6% | +12.8%; +16.9% | P38 / P40 (47, 216.00) | 166.7 / 174.7 vs 203.7 (13%) |
| 10-13 Jan (new) | 203.00 / 199.00 | 208.67 (9) [198.67 (8)] | P44 -2.7%; P44 -4.6% | +14.5%; +12.2% | P50 / P50 (46, 200.50) | 170.0 / 165.3 vs 203.7 (13%) |
| 3-8 Jan (5 n) | 155.60 (strike £848 -> £778) / 193.00 (164.80 / 195.80) | 188.40 (9) [181.60 (8)] | P22 -17.4%; P56 +2.4% | -2.8%; +20.5% | P20 / P41 (44, 207.90) | 155.0 / 201.0 vs 201.2 (22%) |
| 14-17 Jan | 211.33 / 206.67 (209.33 / 206.00) | 217.00 (8) [208.67 (7)] | P50 -2.6%; P38 -4.8% | +14.6%; +12.0% | P49 / P45 (49, 215.67) | 179.0 / 174.0 vs 205.3 (13%) |
| 21-24 Jan | 217.00 / 212.33 (215.67 / 212.00) | 235.67 (7) [232.67 (6)] | P29 -7.9%; P29 -9.9% | +8.3%; +6.0% | P46 / P44 (41, 223.00) | 185.3 / 180.3 vs 200.7 (13%) |
| 28-31 Jan | 217.00 / 212.00 (217.33 / 213.67) | 234.00 (9) [221.33 (8)] | P44 -7.3%; P44 -9.4% | +9.1%; +6.6% | P52 / P48 (42, 215.83) | 185.3 / 180.0 vs 203.7 (14%) |

- **Today:** **3064856 on 3-10 Jan is P22-P25, -18.8% to -23.1%, and under the x0.85 line on every one of those stays (-2.8% to -9.5%).** Yesterday these stays were at -8.6% to -19.0%, under the line only on 3-6 Jan (-4.7%) and 5-8 Jan (-0.2%). On 3-10 Jan 3090701 is P38-P56, -7.0% to +2.4%, and above its line. From 8 Jan both twins are P29-P56, -9.9% to +0.2%. Comps were flat (1411449348357673454 -3%). Market occupancy is 13-23%.
- **Twin gap 3-8 Jan:** Airbnb **£168.67 vs £204.00 (-17%)**; PriceLabs 155 vs 201 (-23%; yesterday 166 vs 205, -19%). The cause is the engine's OBA tier (-20% vs -4% on 9 Jan) and Booking Recency -8% on 3064856 only. For one flat listed twice, the cheaper card is the flat's effective price on Airbnb, so the flat now sells early January at P22-P25.
- **Supported: +10% on 3064856 only, 2-8 Jan, range +8% to +15%.** At +10%, 3064856's 3-10 Jan stays come to about -13% to -18% vs median, which is about on the x0.85 line (-3.2% to +2.2%). The twin gap narrows to about -11% to -12%, still not identical, per policy `listing_facts.P13.twin_listings`. These are estimates: (total - 150) x 1.10 + 150 on the nights up to 8 Jan. +8% leaves 3-6 and 7-10 Jan still under the line. +15% is about the size of the overnight engine cut (Booking Recency -8% and OBA -15% -> -20%) and keeps us under the median. **Hold 9-31 Jan (0%)**: the flat is at -9.9% to +0.2% there, the supported spot. Lever: 3064856's Booking Recency Factor (custom) and OBA, because a listing DSO on 3064856 is copied to 3090701 as its parent. That fits Corentin's "cut PriceLabs discounts". Not quantified.
- **a-p13-base-0312 (update): keep base 270. Base 250 is no longer supported, either on top of the -5% or as a swap.**
  - **On top of the -5%** (x 250/270 = 0.926): 3064856 3-6 Jan about £160 (-27%), 9-12 Jan about £189 (-9%).
  - **As a swap** (250 with January DSO back to 0%, net x0.975): 3064856 3-6 Jan about £166 (-24%, still under its line); 9-12 Jan about £196 (-6%).
  - The engine has already taken 3064856 lower on its own than base 250 would have done on 9 Dec. Yesterday the swap was supported mainly for 3090701; today 3090701 sits at -9.9% to +0.2% from 8 Jan, so it does not need it. Both the base (Reyhan 2 Dec) and the -5% (Reyhan 9 Dec, recognised yesterday) stay as recorded. Estimates scale the room part of the Airbnb total.
- **One-line reason:** comps did not move, but 3064856's January engine discounts did (-6% to -14% overnight on 3-9 Jan). The supported fix is to undo that on the cheaper twin, not to cut the base.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 4 reviews; Airbnb capacity 6)

**Edits:** none since 9 Dec 15:32:10Z (get_user_logs). Reyhan's **1-31 Jan DSO -5%, min 3 is still on**: the 9 Jan breakdown shows "Date Override (Listing) -5%". Base 330, min 180, max 1800 unchanged; recommended base 334 -> 328. Last PriceLabs refresh/push 10 Dec 08:01:07Z, which was after yesterday's 07:04Z snapshot, so today's file shows that refresh. `user_price` still equals 10 Dec's `price` on every January night (for example 9 Jan 208, 26 Dec 562). Airbnb fits `price`, not `user_price`: 6-9 Jan factor 0.765 on `price` vs 0.741 on `user_price`; 26 Dec 0.766 vs 0.758. So **9 Jan 225 and 26 Dec 556 are what guests see.**

PriceLabs `price`, 10 Dec -> 11 Dec:
- 14-18 Dec 270/275/261/310/325 -> **278/283/265/312/330** (+0.6% to +3.0%).
- **19 Dec 317 -> 333** (+5.0%).
- 24 Dec 304 -> 299; 25 Dec 326 -> 307.
- **26 Dec 562 -> 556**.
- 3-8 Jan -0.8% to -3.4%; **9 Jan 208 -> 225 (+8.2%)**; 10-12 Jan -1.4% to -3.3%; 15-21 Jan +1.5% to +5.9%; 24-30 Jan -1.4% to -3.1%.

**Breakdowns (reason=true, today):**
- **9 Jan (225):** 330, seasonality -22% -> 256, demand -8% -> 237. Then **OBA +0%** -> 237, **DSO -5%** -> **225**. Yesterday it was 243 -> OBA -10% -> 219 -> DSO -5% -> 208. So the +8.2% is **the OBA -10% dropping out at 29 days** (as forecast yesterday). The -5% is still applied.
- **26 Dec (556, open, min 1):** 330, seasonality -4% -> 317, demand +10% -> 347. Then **orphan-day factor -20%** -> 278, OBA 0%, **DSO +100%** -> **556** (uncustomised 331). Demand was +11% yesterday (351 -> 562), so the change is engine demand only. The +100% / min 1 is Reyhan's and stays **confirm or revert**.

| Stay | Ours 11 Dec (10 Dec) | Comp median (n) [same-11 kept ids] | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (60% vs 36%) |
|---|---|---|---|---|---|---|---|---|
| **18-20 Dec (Fri-Sun default)** | not returned (19 Dec booked) | 335.00 (1) | comps only | | (23, 417.50) | 331.5 vs 226.5 (45%) | | |
| **15-17 Dec (Tue-Thu default)** | not returned (min 3; PL 283/265) | **235.75 (6)** [244.50 (5)] | comps only | | (50, 289.50) | 274.0 vs 211.5 (38%) | | |
| 14-17 Dec | 260.67 (strike £894 -> £782; 255.67) | 252.67 (8) [281.00 (7)] | P50 / +3.2% (same-11 -7.2%) | +21.4% | P51 (49, 258.33) | 275.3 vs 211.7 (39%) | 0.765 | raise |
| **14-18 Dec (4 n)** | **255.25** (strike £1,175 -> £1,021; 251.00) | **279.00 (7)** [287.50 (6)] | **P43 / -8.5%** | **+7.6%** | P46 (48, 261.38) | 284.5 vs 213.5 (39%) | 0.765 | raise |
| 15-18 Dec | 269.33 (strike £924 -> £808; 266.00) | 270.50 (8) [281.00 (7)] | P50 / -0.4% | +17.1% | P51 (45, 269.00) | 286.7 vs 214.0 (38%) | 0.765 | raise |
| 16-19 Dec | 281.33 (strike £967 -> £844; 278.67) | 309.00 (5) | P40 / -9.0% | +7.1% | P44 (50, 306.00) | 302.3 vs 218.3 (39%) | 0.765 | raise |
| 17-19 Dec (min 2) | 321.00 (318.00) | 330.50 (1) | P0 / -2.9% | +14.3% | P39 (38, 333.75) | 321.0 vs 222.0 (41%) | 0.766 | raise |
| 14-19 Dec (5 n) | 254.80 (250.60) | 327.50 (4) | P0 / -22.2% | -8.5% | P31 (55, 315.40) | 293.6 vs 215.8 (40%) | 0.766 | raise |
| 20-23 Dec (context) | booked | 282.00 (7) | comps only | | (41, 333.33) | | | |
| 23-25 / 24-26 Dec | booked | 390.00 (3) / 341.25 (2) | comps only | | (33, 390.00) / (30, 412.00) | | | |
| **26 Dec (1 n)** | **576.00** (strike £651 -> £576; 580.00) | **none returned (0)** | n=0 | | **P64** (14, **451.00**) | **556** vs P50 239, P75 312, **P90 431** (42%) | 0.766 | (n=0) |
| 26-30 / 27-29 Dec (context) | 27 Dec booked | 344.88 (4) / 335.75 (4) | comps only | | (32, 397.00) / (28, 397.00) | | | |
| 3-6 Jan | 235.67 (strike £805 -> £707; 238.67) | 281.00 (11) [287.83 (10)] | P27 / -16.1% | -1.3% | P47 (53, 237.00) | 242.3 vs 193.7 (23%) | 0.766 | raise |
| 4-7 Jan | 234.00 (strike £799 -> £702; 237.33) | 257.67 (11) [269.33 (10)] | P36 / -9.2% | +6.8% | P54 (50, 225.17) | 240.3 vs 190.0 (20%) | 0.766 | raise |
| 5-8 Jan | 228.00 (232.33) | 269.33 (12) [281.00 (11)] | P25 / -15.3% | -0.4% | P49 (49, 228.67) | 232.7 vs 189.7 (18%) | 0.765 | raise |
| 6-9 Jan | 223.67 (strike £763 -> £671; 240.00) | 269.33 (12) [281.00 (11)] | **P17 / -17.0%** | -2.3% | P36 (50, 239.50) | 227.0 vs 190.3 (17%) | 0.765 | raise |
| 7-10 Jan | 232.00 (strike £757 -> £696; 241.00) | 269.33 (12) | P33 / -13.9% | +1.3% | P34 (58, 250.50) | 224.7 vs 191.3 (17%) | 0.810 | raise |
| 8-11 Jan | 231.00 (240.33) | 269.33 (12) | P33 / -14.2% | +0.9% | P37 (57, 244.33) | 212.3 vs 190.0 (16%) | 0.852 | raise |
| **9-12 Jan (new; 9 Jan 225)** | **234.33** (strike £800 -> £703) | **266.00 (12)** [274.33 (11)] | **P33 / -11.9%** | +3.6% | P46 (54, 236.67) | 204.7 vs 187.0 (15%) | 0.901 | raise |
| 10-12 Jan (30-day default) | not returned (min 3; PL 187/202) | **264.00 (7)** | comps only | | (45, 250.50) | 194.5 vs 185.0 (14%) | | |
| 8-13 Jan (5 n) | 212.40 (219.80) | 250.40 (12) | P25 / -15.2% | -0.2% | P43 (53, 225.00) | 209.4 vs 187.6 (16%) | 0.871 | raise |
| 10-13 Jan | 229.33 (strike £807 -> £688; 234.00) | 263.83 (12) | P33 / -13.1% | +2.3% | P51 (49, 229.00) | 199.0 vs 184.7 (15%) | 0.901 | raise |
| 14-17 Jan | 244.33 (strike £835 -> £733; 242.00) | 285.00 (10) | P20 / -14.3% | +0.9% | P46 (57, 252.00) | 215.7 vs 194.0 (18%) | 0.901 | raise |
| 18-21 Jan | 251.67 (strike £846 -> £755; 242.33) | 269.33 (12) | P42 / -6.6% | +9.9% | P64 (56, 233.00) | 224.0 vs 189.3 (14%) | 0.900 | raise |
| **31 Jan-7 Feb (booked, Airbnb, made 8 Dec)** | **139.34** (Smoobu £975.36 / 7, cleaning £150 included) | **254.00 (11)** [263.50 (10)] | **P0 / -45.1%** (lowest comp £195.14) | -35.5% | **P10** (50, 210.00) | 221.4 today vs 198.1 (9%) | 0.550 vs PL at booking | n/a (booked) |

The line is comp median x 0.85 (my judgement; the tool gives x1.078). Market percentiles: Nearby Listings, 2 BR median 255, n=148. `recommend` with the tool's own +0.078 gives raise +17.8% (lead +24 pts, P33). It ignores the 14-review gap.

### 14-18 Dec (and 19 Dec 317 -> 333): hold (0%), range 0% to +5%
- **Open 14-18 Dec:** Airbnb £1,021 (**£255.25/n**): **P43, -8.5%** vs median (n=7), +7.6% over the line; same-11 basis -11.2%. 14-17 Dec P50 / +3.2% (same-11 -7.2%); 15-18 P50 / -0.4%; 16-19 P40 / -9.0%; 14-19 P0 / -22.2% (n=4). We rose 0.9-2.0% overnight (engine, no edit). The comps were flat except 1316210326145130709 (-7.6% to -8.2%). 1684834789445533643 left the set, and the replacement (£206-£212) lowers 14-18 Dec medians by 3-10%.
- **19 Dec 333: booked** (check-in of the Airbnb 19-26 Dec stay, made 6 Nov, £1,428), so there is no revenue effect. 333 vs market P25 194 / P50 228 / P75 294 / P90 360 = **P75-P90, +46%**. On 18-20 Dec (Fri-Sun default) one comp is free at £335.00; we are not returned.
- **Supported: hold (0%), range 0% to +5%.** One-line reason: a 4-review listing belongs about 10% under the like-for-like median, and we are at -0.4% to -9.0% on the clean stays, above the x0.85 line.

### 26 Dec (£556, min 1, uncustomised £331): about -5% supported (range -10% to 0%), low confidence (n=0 like-for-like)
- Airbnb shows **£576** all-in (strike £651 -> £576; 10 Dec £580). The room equivalent is about **£426** (556 x 0.766), just **under market P90 431** (P90 was 427 yesterday). PriceLabs 556 = +133% over P50 239.
- **Like-for-like: n=0 (seventh day).** Wider one-night 2-beds (our listing excluded): **n=14, median £451.00, ours P64**. That is the same rank as yesterday, but the wider median rose from £380 to £451. The lower half is £210-£395; the upper half £507-£846.
- **Uncustomised (£331):** Airbnb about 331 x 0.766 + 150 = **£404 (estimate) = P50 of the wider set**.
- **Booking.com:** about 556 x 1.15 = **£639** room at the +15% markup. This is computed from policy and **NOT CHECKED** live (WAF).
- **Supported: about -5% (556 -> about 528; Airbnb about £555 = P57 of the wider set), range -10% to 0%.** One-line reason: still no priced like-for-like comp and only 15 days out, but the wider one-night set has firmed (+19% median) and our room price is back under market P90, so the case for a cut is weaker than yesterday's -10%. The +100% stays **confirm or revert**; the size is my estimate from the wider set only.

### January (9 Jan 208 -> 225; Reyhan's -5% still on): +5% supported (revert -5% to 0%), range +5% to +8%
- **Today:** **P17-P42, -6.6% to -17.0%** vs median (n=10-12) on every January stay. **We are under the x0.85 line on 4 stays: 3-6 Jan (-1.3%), 5-8 (-0.4%), 6-9 (-2.3%) and 8-13 (-0.2%).** Yesterday 2 stays were at the line, -0.1% and -0.3%. The wider set ranks us P34-P64. PriceLabs is 8-25% over market P50 at 14-23% market occupancy.
- **What changed:** the comps held. The 12-comp median is £269.33 on 5 January stays (6 yesterday) even with the replacement; on the same 11 kept ids it is £281.00. Ours fell 1.3-6.8% on 3-13 Jan (the 10 Dec 08:01Z refresh; 6-9 Jan also crossed into the 28-day band, factor 0.811 -> 0.765). 14-21 Jan rose 1-4%.
- **9 Jan 225:** market P25 156 / P50 191 / P75 248 = **P50-P75, +17.8%**. In the stay, **9-12 Jan £234.33 = P33, -11.9%** (n=12), +3.6% over the line.
- **Supported: +5% on 1-31 Jan, i.e. revert Reyhan's -5% to 0% (confirm or revert), range +5% to +8%.** One-line reason: a 4-review listing belongs about 10% under the like-for-like median, and with the -5% we are 12-17% under on most stays and under the quality line on four, with no comp moving down. At 0% we come to about -3% to -14% (most stays -8% to -14%), and every stay is back above the line (+1.7% to +14.6%). These are estimates: (total - 150) / 0.95 + 150. `recommend` says +10% to +17.8% but ignores the review gap.

### 31 Jan-7 Feb Airbnb booking (made 8 Dec, £975.36, £139.34/n): sold well below every comp
- **Comps for the same stay** (Airbnb all-in, checked 07:08:15Z): median **£254.00** (n=11, £195.14-£339.71; same-10 basis £263.50). The new 813089760121939738 is at £201.57. Wider 2-bed sample: median £210.00 (n=50, lowest £117.29).
- **Ours paid £139.34/n (cleaning included) = P0, -45.1% vs median; P10 of the wider set.** If the Smoobu total is net of Airbnb's host fee and the £174.43 commission is added back, it is £164.26/n: still P0, -35.3% (wider P20). Which of the two the guest saw is NOT CHECKED.
- **Market:** P50 for 31 Jan-6 Feb averages 198.1 at **9% market occupancy**; PriceLabs today 221.4 (+12%).
- **Supported: no change (booked).** One-line reason: the stay sold 45% under the like-for-like median, so the finding is the price leak (a-airbnb-rules), not demand.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). All 60 nights 12 Dec-9 Feb are `Blocked` in PriceLabs; no move has a revenue effect and I propose nothing. Last PriceLabs refresh 11 Dec 00:10:00Z (nightly run).
- PriceLabs `price` 10 Dec -> 11 Dec: range **-9.1% to +4.4%**. Moves of 4% or more: **26 Dec 175 -> 159 (-9.1%; the 15-day step)**, **10 Jan 146 -> 135 (-7.5%; the 30-day boundary)**, 12 Dec 137 -> 127 (-7.3%), **1 Jan 204 -> 213 (+4.4%)**.
- **Percentile, PriceLabs only** (Nearby Listings, 1 BR, n=212, median 194; get_neighbourhood_data detail pulled 11 Dec by me):
  - 24 Dec 146: P25 162 / P50 206 / P75 249 / P90 292 -> **below P25, -29% vs P50**.
  - 25 Dec 151: P25 163 / P50 206 / P75 254 -> **below P25, -27%**.
  - 31 Dec 235: P25 180 / P50 222 / P75 267 / P90 344 -> **P50-P75, +6%** (market occupancy 67%).
  - 8 Jan 143: P25 141 / P50 174 / P75 215 -> **P25-P50, -18%**.
  - 9 Jan 143: P25 139 / P50 172 -> **P25-P50, -17%**.
  - 10 Jan 135: P25 138 / P50 168 -> **below P25, -20%**.
- **Supported: none (0%).** One-line reason: intentional block, so there is no demand to price against.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); all 60 nights 12 Dec-9 Feb are `available` False in prices.csv. No revenue effect; nothing proposed. Last PriceLabs refresh 10 Dec 19:54:59Z (daytime push; not in the nightly run).
- PriceLabs `price` 10 Dec -> 11 Dec: range **-11.4% to +15.4%**. **12-22 Dec -4.6% to -7.9% on every night** (12 Dec 292 -> 271, 19 Dec 355 -> 336), **25 Dec 378 -> 335 (-11.4%)**, 9 Jan 285 -> 268 (-6.0%), 6 Jan -4.0%; up: **29 Dec 519 -> 550 (+6.0%)**, **8 Feb 247 -> 285 (+15.4%)**.
- **Percentile, PriceLabs only, not like-for-like** (compset = Nearby Listings, all bedroom counts):
  - 24 Dec 317: P25 214 / P50 281 / P75 352 / P90 447 -> **P50-P75, +13% vs P50**.
  - 25 Dec 335: P25 230 / P50 286 / P75 364 -> **P50-P75, +17%**.
  - 31 Dec 552: P25 257 / P50 325 / P75 420 / P90 533 -> **above P90, +70%**.
  - 8 Jan 264: P50 198 / P75 247 / P90 286 -> **P75-P90, +33%**. 9 Jan 268: P50 197 / P90 278 -> **P75-P90, +36%**.
  - 7 Feb 304: P50 200 / P75 252 / P90 311 -> **P75-P90, +52%**.
  - Against the compset's **3 BR category** (n=29; summary, not date-specific: P25 361 / P50 430 / P75 533 / P90 645): **24 Dec 317 -26%, 31 Dec 552 +28% (P75-P90), 8 Jan 264 -39%, 7 Feb 304 -29%; all below P25 except NYE.**
- **Supported: none (0%).** One-line reason: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (`id_map.json`: no matching listing; no rows in `listings.csv`). Our price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Booking.com: NOT CHECKED** (AWS WAF challenge on 10 Dec; not retried or bypassed). That covers Booking.com comps, our Booking.com prices (including the computed ~£639 on P20 26 Dec), P20's Booking.com capacity and the twins on Booking.com.
2. **P20 comp replaced:** 1684834789445533643 was not returned on any of 34 searches today (27 stays plus 7 probes), but its page is live. I treated it as inactive. If it reappears, its 11 Dec rows are blank, so the trend is unaffected. The replacement 813089760121939738 (£201-£258) lowers 14-18 Dec medians by 3-10% and January medians by 0-4%. Same-11 medians are shown for the trend.
3. **New exclusion rule:** 16 search results offered for other dates (date badge) were dropped today, 0 yesterday. Earlier days were not re-checked for this artefact; 10 Dec's raw search data has 0 probes with a date badge.
4. **Why the engine stepped on 3064856** (Booking Recency -8% reaching 27 Dec-8 Jan; OBA -15% -> -20% on 8-9 Jan) is inferred from today's breakdowns against yesterday's prices. Yesterday's 31 Dec and 8 Jan breakdowns were not pulled. The 3090701 3-8 Jan breakdowns were not pulled either; its OBA -4% is from 9 Jan only.
5. **P20 `user_price`** still equals 10 Dec's `price` on every January night and on 26 Dec, while Airbnb fits `price`. What the field means is NOT CHECKED.
6. **Thin like-for-like coverage:** P13 n=0 on 12-13, 12-14, 26-27 Dec and 31 Dec-1 Jan; n=1-3 on 13-16, 18-22 Dec, 23-27 Dec and NYE. P20 n=0 on **26 Dec (seventh day)** and n=1 on 17-19 / 18-20 Dec. Only unsold comps can be priced, which biases peak medians. The P20 26 Dec -5% is sized from the wider set only (estimate).
7. Airbnb factors (0.765-0.767 / 0.810-0.812 / 0.852-0.857 / 0.900-0.901) and strikethroughs ("Last-minute discount" on our cards) are inferred from prices; the rule behind them is NOT CHECKED. The +10% (P13 3064856 2-8 Jan), base-250, P20 0% January and 26 Dec figures are estimates that scale the room part of the Airbnb total.
8. **P20 31 Jan-7 Feb:** whether £975.36 is the guest total or the host payout is NOT CHECKED.
9. P20 Airbnb capacity is 6 vs 4 in policy (23rd day); who changed it is NOT CHECKED.
10. P02 and P03 percentiles are PriceLabs only. P03's compset mixes all bedroom counts and its 3 BR figures are not date-specific. No OTA comps for either.
11. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`). Today's badge case (1587576514709814818 closed on 12-14 Dec, when 3090701 is booked 10-13 Dec) is consistent with it.
12. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
