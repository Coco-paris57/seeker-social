# Competitor positioning: WEST + HERTS (D = 2026-12-19)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything was read-only: no update, delete, accept, refresh or sync tool was called. PriceLabs: **7 read calls, one per message**, all HTTP 200:
1. `get_user_logs` (listing, 18-19 Dec) for 3547481, 3064856, 3090701 and 2999946: **0 entries**. No edit on P20, either P13 twin or P02 since yesterday's run.
2. `get_listing_date_overrides` 3547481 (P20): unchanged; the newest edit is still Reyhan's of 17 Dec 16:38:02Z.
3. `get_listing_date_overrides` 3064856 (P13): unchanged; the newest edit is still Reyhan's of 16 Dec 21:42Z.
4-7. `get_neighbourhood_data` (detail): P20 (2 BR n=147, median 250, was 252), P13 (2 BR n=114, median 217, was 216), P02 (1 BR n=213, median 194), P03 Channex (3 BR n=28, P50 465; the daily percentiles mix all bedroom counts).

**Day-over-day uses stored rows this time:** `data/snapshots/2026-12-18/comps.csv` (tag comp-west, 140 matching id-stay pairs). Our PriceLabs prices come from `data/snapshots/2026-12-18|19/prices.csv`. `data/snapshots/2026-12-19/comps.csv` did not exist; I created it with the 11-column header and appended **1,240 rows** under `flock` on `.comps.csv.lock`:
- kept comps: P13 70, P20 86;
- ours: `P13:ours` 11, `P20:ours` 6;
- wider 2-bed sample: `P13:wide` 461, `P20:wide` 606.

**OTAs:**
- **Airbnb:** 30 map-box searches (15 stays x 2 areas; same centres, about ±1 km; 4 adults (search parameter, not a guest count), entire home, 2+ bedrooms, GBP) ran **2026-12-19 06:57:03-06:57:31Z**, all pages fetched, **0 failed requests, 0 results for other dates**.
  - 27 listing pages were fetched 06:57:44-06:58:20Z, all HTTP 200 (one needed a retry after a timeout).
  - Replacement checks: 3 extra searches (07:00:27-07:00:39Z) and 19 candidate pages (07:00:54Z onwards).
  - Today is Saturday, so the default stays are **25-27 Dec** (next Fri-Sun), **22-24 Dec** (Tue-Thu) and **18-20 Jan** (30 days out). I also priced tonight (19-20 Dec, 19-21 Dec), 26-27 Dec, and the ten January stays shared with yesterday.
- **Booking.com: NOT CHECKED** (behind a bot check since 10 Dec; not tried, not bypassed).

**Method** (same as before):
- Price = Airbnb displayed total divided by nights, after any offer shown. It **includes cleaning** and any Airbnb guest fee; taxes are not shown separately.
- The quality line is comp median x (1 + `quality_premium`):
  - P13 3064856: 4.21 (14), q = **-0.15** (cap).
  - P13 3090701: 4.42 (12), q = **-0.132**. The comp median rating is 4.75 from the 11 ids (page ratings).
  - P20: 5.0 (5). The tool gives q = +0.078, but I keep a judgement line of x0.85, because 5 reviews prove little.
- `recommend` inputs (`kpi_pack` 19 Dec):
  - P13: next 30 days **53% vs a 35% market (+18 pts; yesterday +22)**; next 60 days 23.7% vs 24%.
  - P20: next 30 days **73% vs 32% (+41 pts)**; next 60 days 47.5% vs 22%.

**Comp sets: P20 keeps the same 12 ids. P13 has one replacement (11 ids):**
- **1016465248942791796 is retired today.** It was not returned on any of 15 stays today, 13 yesterday or 29 on 17 Dec. It was also missing from a 7-night (10-17 Jan), a 31-night (4 Jan-4 Feb) and a February (5-8 Feb) search, so it is not bookable in the next 60 days (inferred from search; its page is still live at 4.61 (84)).
- **Replacement: [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016)**: 2 BR, sleeps 6, 4.47 (51), 0.79 km, 1.5 bath, "newly refurbished", returned on 5 January stays.
  - 15 nearer candidates all sleep 4 (outside ±1 of our 6).
  - Two candidates that sleep 7 (1548204700508857653, 1271610559140476284) are priced to the pound like existing comps 1201539290247676065 and 1598588327559113265 (£425 for 3-6 Jan, £305 for 5-7 Jan). That looks like the same host's units, so I did not add them.
- Because the new comp shifts some P13 medians, I show both: **the 11-id median (today's set)** and **the 10 continuing ids (the trend)**.

**Ratings** (listing pages 19 Dec): no comp or own rating or review count changed vs 18 Dec. Ours: P20 5.0 (5); P13 4.42 (12) and 4.21 (14). Comp medians:
- P13: **4.75 / 16**.
- P20: **4.805 / 18.5**.
- Review gaps: 3090701 **-4**, 3064856 **-2**, P20 **-13.5**.

**P20 Airbnb capacity: still 6 (31st day)**: `personCapacity` is 6 on the page at 06:58:16Z, but policy `listing_facts.P20` says max guests stays 4. Confirm or revert, for Corentin.

**Same comps vs 18 Dec (140 id-stay pairs):**
- **One large comp move: P20 6488364 (lift/balcony, 4.56 (18)) cut 3-6 Jan by 28.8% (£285.67 -> £203.33).** Its 10-13 Jan (£200.33) and 21-24 Jan (£207.00, -2.1%) prices are in line with that. The 3-6 Jan median only moves 287.67 -> 285.17 (-0.9%).
- Every other comp moved by 3.0% or less. The biggest of those are 1435433076956934058 (lift/skyline) +1.9% to +3.0% on 15-19 Jan, 1411449348357673454 -2.2% on 5-7 Jan and 1516006875488990547 +1.4% to +1.9% mid-January.
- **Comps not returned yesterday reappeared**, which weakens yesterday's "not returned = booked" inference:
  - P20: 757342335233586120 on 3-6, 17-19, 21-24 and 28-31 Jan, now at **£250/n (was £264)**; 1568001017881493647 on 28-31 Jan.
  - P13: 18518346 on 15-18 and 28-31 Jan; 1599999559812004118 on 5-7, 8-10 and 28-31 Jan; 1014671215040555613 on 21-24 Jan.
- Comps that were priced yesterday but not returned today:
  - P13: 1201539290247676065 on 5-7 Jan; 1599999559812004118 on 17-19 and 21-24 Jan; 1014671215040555613 on 28-31 Jan.
  - P20: 813089760121939738 on 3-6, 10-13 and 21-24 Jan; 1316210326145130709 and 789954794593691037 on 10-13 Jan.
- **Ours:**
  - P13: **15-18 Jan -5.3% (3064856, £195.67 -> £185.33) and -4.0% (3090701, £193.00 -> £185.33); 16-19 Jan 3090701 -3.7% (£200.33 -> £193.00)**, with no logged edit. Everything else is within ±0.8%.
  - P20: 26 Dec -2.3% (£563 -> £550); January stays within ±1.4% (3-6 Jan -0.7%, 5-7 Jan -0.8%, 16-19 Jan -1.4%).
  - Twin visibility rotates. Today 3064856 is not returned on 10-13 and 16-19 Jan, and 3090701 is not returned on 28-31 Jan (yesterday it was the other way round). PriceLabs shows those nights open with a minimum stay we meet. The cause is NOT CHECKED (ranking or duplicate filtering).

**P13 Airbnb vs PriceLabs: a last-minute rule appears to be still at -15% within 28 days (inferred from an exact fit).** Airbnb room price = displayed total minus the £150 cleaning fee, against the sum of the PriceLabs nightly prices (`prices.csv`, 19 Dec):

| Stay | Days out | PriceLabs sum | Airbnb total / room | Room / PriceLabs |
|---|---|---|---|---|
| 3-6 Jan (both twins) | 15 | 493 | 528 / 378 | **0.767** |
| 5-7 Jan (both) | 17 | 325 | 399 / 249 | **0.766** |
| 10-13 Jan (3090701) | 22 | 475 | 514 / 364 | **0.766** |
| 15-18 Jan (both) | 27 | 501 | 556 / 406 | 0.810 (2 nights inside 28 days, 1 outside) |
| 16-19 Jan (3090701) | 28 | 502 | 579 / 429 | 0.855 (1 night inside) |
| 21-24 Jan (both) | 33 | 525 / 550 | 623 / 473; 645 / 495 | **0.90** |
| 28-31 Jan (3064856) | 40 | 551 | 646 / 496 | **0.90** |

- Every stay fits nights more than 28 days out at **0.90 x PriceLabs** and nights 28 days out or less at **0.90 x 0.85**. Per night on 15-18 Jan: (168 + 170) x 0.765 + 163 x 0.90 = £405.3, against £406 seen.
- That is the **old** Smoobu Airbnb rule ("Last-minute -15% within 28 days", policy `airbnb_smoobu_settings_21oct`). Policy records it as changed on 21 Oct to **-10% within 14 days** on both Shepherd's Bush listings.
- The 15-18 Jan drop is this window rolling forward (15 and 16 Jan entered the 28 days), plus the engine's -1.8% (17 Jan 173 -> 163).
- The remaining 0.90 base factor is not explained by any setting in policy.
- Per policy `channel_pricing.airbnb_discount`, this is an **unexplained Airbnb gap**. For Corentin: check Smoobu -> Channel Manager -> Airbnb pricing rules on both P13 listings.
- No discount is shown to guests (no strikethrough) on four of the five P13 stays. Only 10-13 Jan shows one (£578 -> £514).
- **Both twins show identical Airbnb totals on 3-6 Jan, 5-7 Jan and 15-18 Jan.** Their PriceLabs prices are identical up to 17 Jan. Policy `listing_facts.P13.twin_listings`: the twins must keep slightly different prices or Airbnb blocks them as duplicates.

**Recompute check:** `snapshot.load('2026-12-19')` + `positioning.comp_summary` (rows filtered on "comp-west" and the stay string in `source`) reproduces the tables:
- P13 3-6 Jan: n 9, median 183.67, ours 176.00, P33, -4.2%.
- P13 15-18 Jan: n 7, median 235.67, ours 185.33, P29, -21.4%.
- P20 3-6 Jan: n 10, median 285.17, ours 231.33, P20, -18.9%.
- P20 16-19 Jan: n 8, median 287.84, ours 241.33, P25, -16.2%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-19)
- **Platform:** Airbnb. **Check date:** 2026-12-19 (per-stay times are in the last row and in `source`). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the comp was not returned for that stay (booked, min stay, or not offered).
- For our listings, "P__, ±%" is our percentile and our gap vs the 11/12-id comp median. Strikethrough text is what Airbnb displayed.


#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 19 Dec-20 Dec | 19 Dec-21 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 17 Jan-19 Jan | 18 Jan-20 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  | 347.67 |  |  | 347.67 | 347.67 | 347.67 |  |  | 347.67 | 347.67 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  |  | 207.0 | 207.0 |  | 235.67 | 244.0 | 244.0 | 235.67 | 235.67 | 235.67 |  |  |  | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | no | Free parking; garden; free cancellation |  |  |  |  |  | 169.67 |  |  | 169.67 | 183.0 | 176.33 |  |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | no | Private back garden |  |  |  |  |  | 177.33 | 201.5 | 200.0 | 174.33 | 180.33 | 177.0 | 200.0 |  | 184.67 | 188.0 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (54) | yes | Superhost; 2 bath |  |  |  |  |  | 183.67 | 201.0 |  | 172.67 |  |  | 219.0 |  | 208.0 | 203.0 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  |  | 141.67 |  | 182.5 | 141.67 |  |  |  |  |  | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  |  | 208.67 | 233.5 | 233.5 | 208.67 | 208.67 | 208.67 | 233.5 | 233.5 | 208.67 |  |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  |  | 444.67 | 459.0 | 477.0 | 444.67 | 456.67 | 442.33 | 446.5 | 433.5 | 430.33 | 430.33 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.47 (51) | no | NEW 19 Dec (replaces 1016465248942791796); 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  | 245.33 | 245.33 | 203.67 |  |  | 143.67 | 150.33 |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 254.33 |  |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | no | Paid parking; garden |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  | 161.67 |
| **Comp median (n)** | | | | | | - (0) | - (0) | **207.00** (1) | **207.00** (1) | - (0) | **183.67** (9) | **217.50** (6) | **216.75** (6) | **191.50** (10) | **235.67** (7) | **208.67** (7) | **233.50** (5) | **269.00** (3) | **208.67** (7) | **195.50** (8) |
| Wider 2-bed sample median (n) | | | | | | 435.00 (2) | 281.25 (6) | 221.50 (18) | 273.75 (12) | 248.00 (1) | 219.83 (50) | 224.25 (40) | 236.75 (44) | 219.00 (61) | 234.00 (52) | 238.17 (52) | 229.25 (38) | 229.25 (38) | 220.50 (58) | 216.67 (59) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.42 (12)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | **176.00** P33, -4.2% | **199.50** P17, -8.3% | not returned | **171.33** P30, -10.5% [£514 total, originally £578] | **185.33** P29, -21.4% | **193.00** P29, -7.5% | not returned | not returned | **207.67** P29, -0.5% | not returned |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | **176.00** P33, -4.2% | **199.50** P17, -8.3% | not returned | not returned | **185.33** P29, -21.4% | not returned | not returned | not returned | **215.00** P57, +3.0% | **215.33** P62, +10.1% |
| Check time (UTC, 19 Dec) | | | | | | 06:57:03Z-06:57:03Z | 06:57:03Z-06:57:03Z | 06:57:03Z-06:57:04Z | 06:57:03Z-06:57:04Z | 06:57:03Z-06:57:03Z | 06:57:04Z-06:57:07Z | 06:57:04Z-06:57:08Z | 06:57:05Z-06:57:08Z | 06:57:05Z-06:57:10Z | 06:57:08Z-06:57:12Z | 06:57:09Z-06:57:13Z | 06:57:09Z-06:57:11Z | 06:57:11Z-06:57:14Z | 06:57:12Z-06:57:17Z | 06:57:13Z-06:57:17Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 19 Dec-20 Dec | 19 Dec-21 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 17 Jan-19 Jan | 18 Jan-20 Jan | 21 Jan-24 Jan | 28 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  |  | 281.0 |  |  | 281.0 | 281.0 | 281.0 |  |  | 281.0 | 281.0 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (25) | no | Terrace; free parking; free cancellation |  |  | 317.0 |  |  | 257.67 | 288.5 | 288.5 | 257.67 | 257.67 | 257.67 | 288.5 | 288.5 | 257.67 | 257.67 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  | 444.5 |  | 294.67 | 304.5 | 304.5 |  | 294.67 | 294.67 | 304.5 |  | 294.67 | 294.67 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  |  |  | 289.33 |  |  |  |  |  |  |  |  |  |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  | 382.67 |  |  | 382.67 | 382.67 | 382.67 |  |  | 382.67 | 382.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  | 244.5 | 281.0 |  |  | 247.0 | 247.0 | 227.0 |  |  | 247.0 | 247.0 | 227.0 | 227.0 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  | 333.33 |  |  | 333.33 | 333.33 | 333.33 |  |  | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | no | Lift/paid parking/balcony; 3-6 Jan cut -28.8% on 19 Dec |  |  |  |  |  | 203.33 |  |  | 200.33 |  |  |  |  | 207.0 |  |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | yes | Lift/Thames view; Superhost; free cancellation |  |  | 188.0 |  |  | 174.67 | 188.0 | 188.0 | 174.67 | 174.67 | 172.33 | 184.5 | 183.0 | 181.0 | 178.67 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | no | Paid parking; townhouse; back on 4 Jan stays at £250/n (was 264) |  |  |  |  |  | 250.0 | 264.0 | 264.0 |  |  |  | 264.0 |  | 250.0 | 250.0 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 330.5 | 390.0 | 390.0 |  | 298.33 | 310.0 | 335.0 | 298.33 | 315.0 | 306.67 | 322.5 | 310.0 | 306.67 | 306.67 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking; since 11 Dec |  |  |  |  |  |  | 231.5 | 231.5 |  | 229.0 | 229.0 | 231.5 |  |  |  |
| **Comp median (n)** | | | | | | - (0) | **330.50** (1) | **280.75** (4) | **390.00** (3) | - (0) | **285.16** (10) | **264.00** (7) | **264.00** (7) | **269.34** (8) | **287.84** (8) | **287.84** (8) | **264.00** (7) | **267.75** (4) | **269.34** (10) | **281.00** (9) |
| Wider 2-bed sample median (n) | | | | | | 549.00 (9) | 330.50 (13) | 325.00 (30) | 416.50 (22) | 395.00 (15) | 264.33 (67) | 251.50 (49) | 265.25 (48) | 243.67 (74) | 264.33 (72) | 259.66 (70) | 261.50 (45) | 284.50 (39) | 257.67 (71) | 268.17 (68) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (5)** | | 6 | | no | | not returned | not returned | not returned | not returned | **550.00** [£550 total, originally £620] | **231.33** P20, -18.9% [£694 total, originally £790] | **254.00** P43, -3.8% | not returned | not returned | not returned | **241.33** P25, -16.2% | not returned | not returned | **254.00** P40, -5.7% [£762 total, originally £847] | **256.67** P33, -8.7% [£770 total, originally £911] |
| Check time (UTC, 19 Dec) | | | | | | 06:57:13Z-06:57:13Z | 06:57:14Z-06:57:15Z | 06:57:15Z-06:57:16Z | 06:57:16Z-06:57:17Z | 06:57:17Z-06:57:18Z | 06:57:17Z-06:57:22Z | 06:57:18Z-06:57:21Z | 06:57:18Z-06:57:21Z | 06:57:19Z-06:57:24Z | 06:57:21Z-06:57:25Z | 06:57:22Z-06:57:27Z | 06:57:23Z-06:57:25Z | 06:57:25Z-06:57:27Z | 06:57:26Z-06:57:31Z | 06:57:26Z-06:57:30Z |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

**Overrides live today** (`get_listing_date_overrides` 3064856; no edit since 16 Dec):
- 19-21 Dec +5% (booked / linked block). 22-26 Dec -2% (booked). 27 Dec-1 Jan -3%, min 4-7 (booked).
- **3-7 Jan and 10-14 Jan: -5%, min 2** (Reyhan, 16 Dec 21:42Z), in place for a third day.
- 2, 8-9 and 15-31 Jan: -5%, min 3 (Reyhan, 9 Dec). 1-16 Feb: -5%.

### Default stays and tonight
| Stay | Status | Comp median (n) | Wider 2-bed median (n) | PriceLabs ours / market P50 (occ) |
|---|---|---|---|---|
| 19-20 / 19-21 Dec (tonight) | sold (3090701 booked; 3064856 linked block) | - (0) | 435.00 (2) / 281.25 (6) | 296 / 253 (75%) |
| **22-24 Dec (Tue-Thu)** | sold (22-27 Dec) | 207.00 (1) | 221.50 (18) | 256 / 246 (62%) |
| **25-27 Dec (Fri-Sun)** | sold | 207.00 (1) | 273.75 (12) | 261 / 267 (61%) |
| **18-20 Jan (30 days out)** | open, but **not returned on Airbnb** (18 Jan min 3; 2-night stay) | 269.00 (3) | 229.25 (38) | 177 / 191 (16%) |

- Supported: 0% (sold). On 18-20 Jan we have no price to compare, because min 3 blocks a 2-night stay. The 3-night 16-19 Jan stay below covers those nights.

### January: our percentile vs like-for-like comps
| Stay | Ours 3064856 / 3090701 (yday) | Comp median 11 ids (n) / 10 continuing ids (n) (yday) | Pctl / vs median (11 ids; continuing) | vs line 3064856 / 3090701 | Wider pctl (n, median) | PriceLabs avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **176.00** both (176.67) | 183.67 (9) / same (186.00) | **P33 / -4.2%** | +12.7% / +10.4% | P22 (50, 219.83) | 164.3 vs 198.3, P25-P50 (21-25%) |
| 5-7 Jan (2 n) | 199.50 both (200.50) | 217.50 (6) / same (203.50) | P17 / -8.3% | +7.9% / +5.7% | P28 | 162.5 vs 196 (5 Jan) |
| **10-13 Jan** | not returned / **171.33** (171.33) | 191.50 (10) / 174.33 (9) (174.33) | **P30 / -10.5%; P33 / -1.7%** | 3090701 +3.1% vs 11 ids, +13.2% vs 10 | P20 (61, 219.00) | 158.3 vs 200; **10 Jan 155 vs P25 153, 11 Jan 158 = P25** (12%) |
| **15-18 Jan** | **185.33 / 185.33** (195.67 / 193.00) | 235.67 (7) / 222.17 (6) (208.67 (5)) | **P29 / -21.4%; P33 / -16.6%** | **-7.5% / -9.4%** (vs 10 ids: -1.8% / -3.9%) | P27 (52, 234.00) | 167.0 vs 201.3, P25-P50 (15-16%) |
| 16-19 Jan | not returned / 193.00 (206.00 / 200.33) | 208.67 (7) / 222.17 (6) (222.17) | P29 / -7.5%; P33 / -13.1% | 3090701 +6.6% | P19 (52, 238.17) | 170.0 vs 195.7 |
| 21-24 Jan | 215.00 / 207.67 (215.00 / 206.00) | 208.67 (7) / 231.50 (6) (245.00) | P57 / +3.0% and P29 / -0.5% | +21.2% / +14.7% | P47 / P40 | 3064856 183.3 vs 196.3 (13-14%) |
| 28-31 Jan | 215.33 / not returned (not returned / 206.67) | 195.50 (8) / 203.00 (7) (196.17) | 3064856 P62 / +10.1%; P57 / +6.1% | 3064856 +29.6% | P46 | 183.7 vs 198.7 (12-14%) |

- **What moved:** comps held (no move above 3% except 6488364, which is a P20 comp). Our 3-14 Jan Airbnb prices are unchanged, so we stay at P30-P33.
  - **15-18 Jan fell another 4-5% with no logged edit.** That stay is now P29 / -21% vs 11 ids (-17% vs the 10 continuing ids) and, for the first time, **under the quality line** (-7.5% / -9.4%; -1.8% / -3.9% vs the 10 continuing ids).
  - The cause is the Airbnb last-minute window above, which reached 15-16 Jan, plus the engine's 17 Jan 173 -> 163.
  - Medians on 5-7 Jan (+7%) and 21-24 Jan (-15%) moved because comps came and went (1201539290247676065 £152.50 gone on 5-7 Jan; the new comp at £143.67 on 21-24 Jan), not because any comp changed price.
- `recommend`:
  - 30-day lead +18 pts (December, sold): "raise +10%" on every January stay. I do not follow it, because the lead comes from sold December nights.
  - 60-day lead -0.3 pts at P17-P33 with q -0.15: **"raise +5%"** (in line with market, priced below what quality supports). At P57-P62 (21-24 and 28-31 Jan): "hold". I use the 60-day reading because January market occupancy is 12-25%.

**Supported positioning:**
- **3-7 Jan and 10-14 Jan: +3% (back to -2%), range 0% to +3%.** Reyhan's 16 Dec -2% -> -5% is "confirm or revert".
  - Upper-bound estimate (whole all-in figure scaled by 1.0316): 3-6 Jan £181.6 (P44, -1.1%); 10-13 Jan £176.7 (P50 vs 11 ids, -7.7%).
  - One-line reason: comps held for a third day while both twins sit at P30-P33 and 3-13% above the quality line, so undoing the 16 Dec step is supported, but not more.
- **15-20 Jan: +5% (remove the 9 Dec -5% on 15-20 Jan), range 0% to +8%. This is new today (yesterday: hold).**
  - Upper-bound estimate: 15-18 Jan £195.1 (P29, -17.2% vs 11 ids; -2.6% vs the line); 16-19 Jan £203.2 (P29, -2.6%).
  - One-line reason: the stay fell 4-5% overnight with flat comps and now sits under the review-discounted line at P29, so the evidence supports reversing the override. +8% would only reach the 11-id line.
- **21-27 Jan: hold (0%), range 0% to +3%.**
  - One-line reason: P29-P57 within ±3% of the median and 15-21% above the line.
- **28-31 Jan: hold (0%), range -5% to 0%, low confidence.**
  - One-line reason: this is the only stay above the median (P62, +10%; +6% vs the 10 continuing ids), but n=8 includes two cheap garden flats and market occupancy is 12-14%. I see no case to raise; a trim is possible, not yet proven.
- **Channel, not price: the Airbnb rule (0.85 within 28 days on top of 0.90) moves every P13 stay inside 28 days by -15%.** If it is a leftover, fixing it would move 3-13 Jan to about P50-P56 (estimate, 3-6 Jan about £198). In that case the PriceLabs +3% on 3-14 Jan would not be needed. Check the rule first, then size the PriceLabs moves.
- a-p13-base-0312 (base 270 vs recommended 250): **not supported** (ninth day). A x0.926 cut would put 3-6 Jan at about £163 (P22, -11%), with the comps steady.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 5 reviews; Airbnb capacity 6)

**Overrides live today** (`get_listing_date_overrides`, unchanged since 17 Dec 16:38:02Z):
- 19-20 Dec 0%, min 3 (booked). 21-25 Dec -5% (booked). **26 Dec +100%, min 1** (open). 27 Dec min 6, 28 Dec min 6, 29-31 Dec min 5.
- **3-7 Jan: -3%, min 2** (Reyhan 17 Dec). 8-9 Jan -5% and 10-14 Jan -6% (booked; 8-15 Jan sold).
- **16-27 Jan and 31 Jan: -5%, min 3** (Reyhan 9 Dec). 28-30 Jan: min 2, no price override. 1-16 Feb: -2%, min 4.
- PriceLabs `price` today:
  - 3-6 Jan: 232 / 242 / 237 (yesterday 233 / 244 / 240).
  - **16-18 Jan: 244 / 226 / 204 (yesterday 244 / 202 / 202: 17 Jan +11.9%)**.
  - 21-23 Jan: 223 / 226 / 231.
- **The last push for P20 was 18 Dec 08:19Z**, so today's Airbnb prices predate the 17 Jan rise (inferred). Once pushed, 16-19 Jan should rise about +4% on the room part (648 -> 674).

### Default stays, tonight and Christmas
| Stay | Ours | Comp median (n) | Wider 2-bed median (n) / our pctl | PriceLabs vs market |
|---|---|---|---|---|
| 19-20 / 19-21 Dec (tonight) | sold | - (0) / 330.50 (1) | 549.00 (9) / 330.50 (13) | 330 vs P50 226 (56%) |
| **22-24 Dec (Tue-Thu)** | sold | 280.75 (4) | 325.00 (30) | 267-280 vs P50 217-220 |
| **25-27 Dec (Fri-Sun)** | not offered (25 Dec booked; 27 Dec min 6) | 390.00 (3) | 416.50 (22) | |
| **26 Dec (1 n)** | **550.00** (563.00), strike £620 -> £550 | - (0), 15th day | 395.00 (15) / **P60** | 522 (539) vs P90 412: above P90 (43%) |
| **18-20 Jan (30 days out)** | not returned (18 Jan min 3) | 267.75 (4) | 284.50 (39) | 204-215 vs P50 184-189 (14-16%) |

- **26 Dec: hold (0%), range -5% to 0%, low confidence.**
  - One-line reason: no like-for-like comp is offered that night for the 15th day; we are P60 of the wider one-night sample, and the engine has already eased 539 -> 522. The +100% itself stays confirm or revert.
- 25-27 Dec cannot be sold as a weekend: 25 Dec is booked and 27 Dec needs 6 nights. Nothing to price.

### January: our percentile vs like-for-like comps
| Stay | Ours today (yday) | Comp median (n) (yday) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PriceLabs avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **231.33** (233.00), strike £790 -> £694 | 285.17 (10) (287.67) | **P20 / -18.9%** | **-4.6%** | P33 (67, 264.33) | 237.0 vs 188.3, P50-P75 (24-27%) |
| 5-7 Jan (2 n) | 254.00 (256.00), no strike today (yday £575 -> £512) | 264.00 (7) (264.00) | P43 / -3.8% | +13.2% | P53 | 233.5 vs 185.0 (17-20%) |
| **16-19 Jan** | **241.33** (244.67), no strike today (yday £808 -> £734) | 287.84 (8) (287.84) | **P25 / -16.2%** | **-1.4%** | P40 (70, 259.66) | 224.7 vs 188.0 (14-19%) |
| 21-24 Jan | 254.00 (254.00), strike £847 -> £762 | 269.34 (10) (269.34) | P40 / -5.7% | +10.9% | P49 | 226.7 vs 189.7 (16-17%) |
| 28-31 Jan | 256.67 (255.67), strike £911 -> £770 | 281.00 (9) (294.67 (7)) | P33 / -8.7% | +7.5% | P44 | 229.3 vs 193.3 (10-12%) |

- **What moved:** our January prices moved within ±1.4%.
  - Comps held except 6488364, which cut 3-6 Jan by 28.8%. 757342335233586120 came back at £250 (was £264).
  - The 28-31 Jan median fell back to 281.00 (n 7 -> 9) because 1568001017881493647 and 757342335233586120 reappeared. Yesterday's "booked" reading of their absence was wrong, or they reopened.
  - Airbnb no longer shows a strikethrough on 5-7 Jan or 16-19 Jan (it still does on 3-6, 21-24 and 28-31 Jan). Why is NOT CHECKED.
- `recommend` (30-day lead +41 pts; 60-day +25.5 pts; tool quality +0.078) says "raise +17.8%" on every stay. I use the x0.85 line because 5 reviews prove little.

**Supported positioning (unchanged from yesterday; comps held):**
- **3-7 Jan: +3.1% (remove the remaining -3%), range 0% to +10%.** Reyhan's 17 Dec edit was half of the supported move: confirm or complete.
  - Upper-bound estimate: 3-6 Jan £238.5 (P20, -16.4%, line -1.6%); 5-7 Jan £261.9 (P43, -0.8%).
  - One-line reason: the 3-night stay is still P20 and under even the review-discounted line, with only one comp cutting, so removal is supported and is not a premium.
- **16-27 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +5%.**
  - Upper-bound estimates: 16-19 Jan £254.1 (P25, -11.7%); 21-24 Jan £267.4 (P50, -0.7%).
  - Part of the 16-19 Jan gap closes by itself once the engine's 17 Jan rise is pushed (inferred).
  - One-line reason: 16-19 Jan sits on the line at P25, and 21-24 Jan would land at the median, with the comps flat.
- **28-30 Jan: hold (0%)** (P33 / -9%, 7% above the line, no override).
- **26 Dec: hold.** 8-15 Jan and 31 Jan-7 Feb are sold; no action.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). No logged edit 18-19 Dec.
- **Percentile, PriceLabs only** (Nearby Listings 1 BR, n=213, P25 160 / median 194):

  | Date | Price (18 Dec) | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 19 Dec | 123 (126) | 160 / 192 (247 / 277) | below P25 | -36% | 66% |
  | 22 Dec | 115 (118) | 154 / 188 (234 / 277) | below P25 | -39% | 43% |
  | 24 Dec | 124 (126) | 159 / 199 (247 / 295) | below P25 | -38% | 42% |
  | 26 Dec | 136 (140) | 171 / 206 (251 / 300) | below P25 | -34% | 47% |
  | 31 Dec | 200 (208) | 181 / 219 (270 / 348) | P25-P50 | -9% | 70% |
  | 1 Jan | 198 (189) | 170 / 200 (240 / 304) | P25-P50 | -1% | 60% |
  | 8 Jan | 140 (140) | 141 / 174 (213 / 264) | below P25 | -20% | 18% |
  | 10 Jan | 135 (133) | 130 / 168 (211 / 246) | P25-P50 | -20% | 17% |
  | 15 Jan | 145 (143) | 141 / 175 (214 / 248) | P25-P50 | -17% | 16% |
  | 18 Jan | 140 (152) | 128 / 168 (208 / 246) | P25-P50 | -17% | 19% |
  | 7 Feb | 165 (166) | 139 / 168 (217 / 253) | P25-P50 | -2% | 17% |
- The largest moves vs yesterday: 3 Jan 145 -> 132 (-9.0%), 18 Jan 152 -> 140 (-7.9%), 31 Dec -3.8%, 1 Jan +4.8%. **Supported: none (0%).** One-line reason: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); the channel-side block is not visible in PriceLabs. `get_user_logs` for P03 was not pulled today.
- **Percentile, PriceLabs only, NOT like-for-like** (daily bands mix all bedroom counts; 3 BR n=28: P25 362 / **P50 465** / P75 543 / P90 681, not date-specific):

  | Date | Price (18 Dec) | All-bedroom P25 / P50 (P75 / P90) | Band | vs P50 | Market occ | vs 3 BR P50 465 |
  |---|---|---|---|---|---|---|
  | 19 Dec | 241 (250) | 215 / 279 (358 / 428) | P25-P50 | -14% | 74% | -48% |
  | 22 Dec | 203 (213) | 202 / 270 (337 / 421) | P25-P50 | -25% | 53% | -56% |
  | 26 Dec | 287 (299) | 245 / 307 (395 / 500) | P25-P50 | -7% | 63% | -38% |
  | 31 Dec | **445 (487), -8.6%** | 257 / 326 (419 / 521) | P75-P90 | +37% | 74% | -4% |
  | 1 Jan | 395 (411) | 231 / 287 (352 / 443) | P75-P90 | +38% | 61% | -15% |
  | 8 Jan | 263 (266) | 158 / 196 (243 / 302) | P75-P90 | +34% | 28% | -43% |
  | 15 Jan | 283 (287) | 161 / 200 (244 / 308) | P75-P90 | +42% | 30% | -39% |
  | 18 Jan | 257 (269) | 149 / 185 (226 / 295) | P75-P90 | +39% | 28% | -45% |
  | 7 Feb | 301 (299) | 160 / 200 (247 / 319) | P75-P90 | +51% | 23% | -35% |
- **Supported: none (0%).** One-line reason: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (`id_map.json`: no listing). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps built.

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **Thin like-for-like sets:**
   - n=0: P13 tonight and 26 Dec; P20 tonight and 26 Dec (15th day).
   - n=1: P13 22-24 and 25-27 Dec; P20 19-21 Dec.
   - n=3-5: P13 18-20 Jan (3) and 17-19 Jan (5); P20 25-27 Dec (3) and 22-24 Dec / 18-20 Jan (4).
3. **P13 Airbnb rule (0.90 base, -15% within 28 days) is inferred from an exact numeric fit**, not seen. Smoobu Airbnb pricing rules and the Airbnb price breakdown are NOT CHECKED. P20's Airbnb-vs-PriceLabs ratio is NOT CHECKED (its Airbnb cleaning fee is not in policy).
4. **P13 comp replaced today** (1016465248942791796 -> 1546299047990791016). "Not bookable" is inferred from 60 searches over 3 days; its calendar was not readable from the page. P13 medians that include the new comp are not comparable with yesterday's; the 10 continuing ids are shown for the trend.
5. **Not returned = booked is weak**: several comps absent yesterday reappeared today. Why our twins alternate in search results (3064856 missing on 10-13 and 16-19 Jan; 3090701 on 28-31 Jan) is NOT CHECKED.
6. **`reason=true` not pulled.** The engine step behind P20 17 Jan 202 -> 226 and P13 17 Jan 173 -> 163 is NOT CHECKED. That today's P20 prices are not yet on Airbnb is inferred from the 18 Dec 08:19Z last push.
7. P20 Airbnb capacity is 6 vs 4 in policy (31st day); who changed it is NOT CHECKED. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
8. Supported-move figures are **upper-bound estimates**: they scale the whole all-in Airbnb figure, cleaning included.
9. P02 and P03 percentiles are PriceLabs only; P03's daily bands mix bedroom counts. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
