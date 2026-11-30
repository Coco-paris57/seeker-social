# Competitor positioning: WEST + HERTS (D = 2026-11-30)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything was read-only. PriceLabs: **6 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 28-30 Nov) for 3064856, 3090701 and 3547481: **7 new entries, all Reyhan, 29 Nov 21:25:04-21:27:03Z** (after yesterday's pull), each copied from 3064856 to 3090701:
   - **7 Dec: -5% min 3** (was -7% min 2);
   - **8-9 Dec: min 2, no price** (the -7% is removed);
   - **19-21 Dec: min 2, no price** (was min 3 from the 28 Nov override);
   - **P20 3547481, 1-31 Jan: -7% min 3** (was -5%).
2. `get_listing_date_overrides` 3064856 (30 Nov-31 Jan): matches the log. Everything else is unchanged from 29 Nov: 30 Nov -1%; **1 Dec +25% min 1**; 2-6 Dec -3%; 10-12 and 22-26 Dec -2%; 13-18 Dec min 3 only; 27 Dec-1 Jan -3% min 4-7; 2-31 Jan -8% min 3.
3. `get_listing_date_overrides` 3547481: only Jan changed (-7%). 5 Dec and 26 Dec +100% min 1; 1-20 Dec 0% min 3; 21-25 Dec -5% are unchanged.
4. `get_neighbourhood_data` (detail) 3547481: 2 BR median **252** (n=147, unchanged).
5. `get_neighbourhood_data` (detail) 3064856: 2 BR median **214** (n=115; 29 Nov 215 / 114).
6. `get_listing_date_overrides` 3090701 (7-21 Dec): identical to 3064856.

**The evening refresh on P13/P20 was edit-triggered.** `listings.csv` last push: twins **29 Nov 21:25:42Z**, P20 **21:27:20Z**. That is 21-38 s after Reyhan's edits.

**Own prices** (`prices.csv`, `raw/prices_*.json`, 30 Nov). Every overnight move on these three listings is explained by the 29 Nov 21:25-21:27Z edits:
- 3064856 7/8/9 Dec: 193/188/189 -> **198/203/203** (= /0.93 x 0.95 on the 7th, /0.93 on the 8th and 9th).
- 3090701 7/8/9 Dec: 176/172/172 -> **180/185/185**.
- P20 3-28 Jan: -1.6% to -2.4% on every night (e.g. 3 Jan 227 -> 222 = x 0.93/0.95).
- 13-21 Dec and January on the twins: unchanged to the pound.

**Bookings** (`reservations.csv`, 30 Nov): no new, changed or cancelled row for P13 or P20. The last P13 booking was made on 16 Nov (14 days ago).

**Occupancy for `recommend`** (`pl_kpis.csv`, 30 Nov): P13 30 d **57% vs 46% (+11 pts)**; P20 30 d **80% vs 39% (+41 pts)**. Both are unchanged.

**OTAs:**
- **Airbnb:**
  - Listing pages fetched **2026-11-30 07:22:25-07:23:09Z** (26 pages, all HTTP 200).
  - Searches ran **07:23:41-07:38:04Z** with plain `curl`, using the same scripts, boxes, comp ids and 4-adult search as 18-29 Nov.
  - 0 HTTP failures and no bot check.
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 8-10 Dec) at 07:24:56Z returned the AWS WAF challenge (HTTP 202). I did not retry or bypass it.

**Method** (unchanged):
- **Price** = Airbnb all-in total / nights, after any offer shown. It includes **£150 cleaning** plus any Airbnb guest fee. Taxes are not shown separately.
- **Line** = comp median x (1 + `quality_premium`).
  - Twins: `quality_premium(4.36, 4.78)` = `quality_premium(4.31, 4.78)` = **-0.15** (the cap).
  - P20: `quality_premium(5.0, 4.80)` = +0.08. I keep a judgement line of median x 0.85 because 3 reviews prove nothing yet.
- **Factor** = (Airbnb total - £150) / sum of PriceLabs `price`. It is 0.765-0.768 on 2-4 night stays 28 days out or less, **0.810** on 5-night stays (the extra "Long stay" layer the channel section found), and 0.901-0.902 beyond 28 days. The rule behind it is NOT CHECKED.

**Stays (same dates for comps and us):**
- Defaults: next Fri-Sun = **4-6 Dec**; midweek Tue-Thu = **1-3 Dec**; 30 days out = **30 Dec-1 Jan** (moved on one day from 29-31 Dec). All three are booked or blocked for us on both properties, so these rows are comps only.
- P13:
  - **8-10 Dec** is new (8-9 Dec now £203). 7-9 Dec is kept for comps only, because ours now needs min 3 from the 7th.
  - **19-21 and 20-22 Dec** are new (min 2 now).
  - **14-19 Dec and 3-8 Jan** are new: these are yesterday's "not offered" stays.
  - 3-6 Jan is added. 1-2 Dec is dropped (tomorrow; ours is still open at £206/£187).
- P20:
  - **14-18, 15-18 and 15-19 Dec** are new: these test yesterday's "not offered".
  - The rest is the same as 29 Nov.

**Comp sets: same ids as 18-29 Nov (`comps.json`). None replaced; all 23 are active.** P13 1761224847419174970 was returned on 1 priced stay only (14-17 Dec, £246.33; 29 Nov £288.33). Every other kept comp was returned on 3 or more stays.

**Ratings and reviews** (listing pages 30 Nov 07:22-07:23Z):
- The only change on the 26 pages: P20 comp **1684834789445533643 went from 4.42 (19) to 4.45 (20)**.
- Ours: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3).
- Comp medians: P13 **4.78** / **14** reviews; P20 **4.80** / **18**.
- Review gap vs comp median: 3090701 **-3**, 3064856 **-1**, P20 **-15**.

**P20 Airbnb capacity: still 6 guests (12th day).** Our page shows `personCapacity` 6 (30 Nov 07:23Z), against policy `listing_facts.P20.max_guests` 4.
- This stays **confirm or revert** for Corentin, and I propose nothing.
- Searches use 4 adults and the comps sleep 4-5, so the numbers are unaffected.
- Booking.com capacity is NOT CHECKED (WAF).

**Yesterday's "not offered on Airbnb" (`t-airbnb-notoffered-2911`): all three are offered in search today.**
- **P20 14-18 Dec** (4 n): **£1,061 total, £265.25/n**, checked 07:34:06Z. Factor 0.766 on PriceLabs 284/299/295/312.
  - 14-19 Dec (5 n): £1,312, unchanged.
  - 15-18 and 15-19 Dec: £844 and £1,094.
- **P13 3064856 14-19 Dec**: **£1,085** (strike £1,189), checked 07:37:39Z. 3090701: £965.
- **P13 3090701 3-8 Jan**: **£833** (strike £909), checked 07:38:04Z. 3064856: £806.
- Why they were missing on 29 Nov is still NOT CHECKED. The PriceLabs prices on those nights did not change overnight.

**Same comps vs 29 Nov (Airbnb):**
- **P13:** 59 comp pairs were priced both days. All but one are within **±5.5%**. The exception is **1761224847419174970 on 14-17 Dec: 288.33 -> 246.33 (-14.6%)**.
- **P20:** 71 pairs, all within **±6.1%**.
- **Ours on Airbnb:**
  - Twins 7-10 Dec +4.2% / +4.4% (190.33 / 204.33).
  - 13-22 Dec and January: unchanged to the penny.
  - P20 January -1.6% / -1.7%.
  - P20 December, including 26 Dec at £575: unchanged.

**Rows written:**
- **1,646 rows** appended to `data/snapshots/2026-11-30/comps.csv` under `flock` on `.comps.csv.lock`. The file had already been copied forward by another agent and held 0 comp-west rows for 30 Nov.
  - Kept comps: P13 231 (11 x 21 stays), P20 168 (12 x 14).
  - Ours: `P13:ours` 42, `P20:ours` 14.
  - Wider 2-bed sample: `P13:wide` 691, `P20:wide` 500.
  - A blank price with "NOT RETURNED" in `source` means the comp was not returned for that stay.
- **44 rows** appended to `channel_checks.csv` (our Airbnb displayed prices) under `.channel_checks.csv.lock`.
- To find them, filter `source` on "comp-west", "checked 2026-11-30" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-11-30')` + `positioning.comp_summary`, filtered by stay, matches the tables:
- P13 8-10 Dec: n=6, median 236.50, 3090701 P33 -8.2%, 3064856 P33 -2.5%.
- P13 7-10 Dec: n=6, 219.17, P17 -13.2%.
- P13 15-18 Dec: n=6, 248.00, 3090701 P0 -18.1%.
- P13 16-19 Dec: n=5, 254.00, P0 -17.5%.
- P13 5-8 Jan: n=8, 211.33, P38 -4.6%.
- P20 14-18 Dec: n=8, 287.63, P38 -7.8%.
- P20 26 Dec: n=1, 437.00, P100 +31.6%.
- P20 14-17 Jan: n=11, 281.00, P27 -13.0%.

## Comp tables (Airbnb all-in £/night, 4 adults, checked 2026-11-30 07:23-07:38Z)
- Blank = comp not returned for that stay (booked or min stay).
- Ours "not returned" = booked or blocked (or min stay not met: P13 7-9 Dec).
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED.
- Cleaning is INCLUDED in every cell. Platform Airbnb; check date 2026-11-30.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 4 Dec-6 Dec | 1 Dec-3 Dec | 30 Dec-1 Jan | 7 Dec-9 Dec | 8 Dec-10 Dec | 7 Dec-10 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 13 Dec-22 Dec | 3 Jan-6 Jan | 5 Jan-8 Jan | 14 Jan-17 Jan | 14 Dec-19 Dec | 3 Jan-8 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 6 | 4.85 (13) | Garden view/balcony; Guest favourite; free cancellation |  |  |  |  |  |  |  | 246.33 |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.85 (13) | Paid parking; Guest favourite; free cancellation |  |  |  | 207 | 207 | 198.67 | 211 | 223.33 | 242 | 254 |  |  |  |  |  |  | 235.67 | 235.67 | 235.67 | 232.6 | 229 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  |  | 477.5 | 236 | 236 | 218.67 | 218.67 | 218.67 | 218.67 | 220.67 |  | 225 | 242.5 |  |  |  | 218.67 | 218.67 |  | 206 | 204.8 |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  | 227.5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 214 | 214 | 225.33 |  | 194 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  | 213.5 |  | 238 | 237 | 219.67 |  |  |  |  |  |  |  |  |  |  |  | 192.67 | 198.33 |  | 177.6 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  |  |  |  |  |  | 151.67 |  |  |  |  |  |  |  |  | 135.67 | 135.67 | 154.67 |  | 127 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.78 (18) | none listed |  |  | 298.5 | 202 | 202 | 177 | 187.33 | 198 | 208.67 | 210.67 | 215 | 215 | 240.5 | 213 | 233.5 | 161.22 | 208.67 | 208.67 | 208.67 | 183.4 | 188.4 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | Lift; skyline view |  |  |  |  |  |  |  |  | 444.67 | 450.67 | 456.67 |  |  |  |  |  | 419.33 | 419.33 | 430.33 |  | 408 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 232 |  | 242 | 250.5 | 237.67 | 230.33 | 246 | 254 |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  |  |  | 309 | 308.5 | 294 |  |  | 363.67 | 363.67 | 363.67 |  |  |  |  |  |  |  | 316.67 |  |  |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.71 (14) | Paid parking; garden |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 161.67 |  | 133 |
| **Comp median (n)** | | | 4.78 (14) | | - (0) | **227.50** (3) | **388.00** (2) | **237.00** (6) | **236.50** (6) | **219.17** (6) | **214.83** (4) | **221.00** (6) | **248.00** (6) | **254.00** (5) | **363.67** (3) | **220.00** (2) | **241.50** (2) | **213.00** (1) | **233.50** (1) | **161.22** (1) | **214.00** (7) | **211.33** (8) | **217.00** (8) | **206.00** (3) | **191.20** (8) |
| Wider 2-bed sample median (n) | | | | | 516.50 (6) | 238.00 (35) | 477.50 (11) | 244.25 (34) | 257.00 (53) | 237.67 (47) | 240.67 (48) | 225.67 (48) | 241.67 (49) | 253.33 (44) | 258.00 (39) | 268.83 (36) | 293.50 (18) | 287.33 (31) | 268.50 (25) | 255.78 (32) | 216.00 (49) | 219.67 (47) | 227.83 (48) | 237.00 (48) | 206.00 (43) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | not returned | not returned | not returned | **217.00** | **190.33** (strike £645 -> £571) | **195.67** | **197.67** | **203.00** (strike £690 -> £609) | **209.67** | **216.67** (strike £738 -> £650) | **217.33** (strike £741 -> £652) | **241.50** | **215.00** | **236.50** | **173.33** (strike £1,808 -> £1,560) | **202.67** | **201.67** | **199.00** | **193.00** (strike £1,056 -> £965) | **166.60** (strike £909 -> £833) |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | not returned | not returned | not returned | **230.50** | **204.33** (strike £694 -> £613) | **212.67** (strike £724 -> £638) | **218.33** (strike £744 -> £655) | **227.00** | **235.00** (strike £803 -> £705) | **243.00** (strike £831 -> £729) | **244.33** | **268.50** (strike £605 -> £537) | **241.33** | **262.50** | **196.22** (strike £2,051 -> £1,766) | **196.67** | **195.67** | **193.33** | **217.00** (strike £1,189 -> £1,085) | **161.20** (strike £879 -> £806) |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 4 Dec-6 Dec | 1 Dec-3 Dec | 30 Dec-1 Jan | 14 Dec-17 Dec | 14 Dec-19 Dec | 16 Dec-19 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 15 Dec-19 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 3 Jan-6 Jan | 5 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.91 (54) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 281 | 278 | 281.33 | 279.25 | 281.33 | 279.25 |  | 284.5 | 281.33 | 281 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation |  |  |  |  |  |  |  |  |  |  | 359 | 258.33 | 258.33 | 257.67 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  |  |  |  |  |  |  |  |  |  | 393.33 | 393.33 | 393.33 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.84 (58) | Lift; 2 bath |  | 318 |  |  |  |  |  |  |  |  | 399.5 | 301.67 | 296.67 | 290.67 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 382.67 | 378.6 | 382.67 | 380.25 | 382.67 | 380.25 |  | 380.25 | 382.67 | 382.67 | 382.67 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  | 299.5 |  | 301 | 307.6 | 312 | 301 | 301 | 309.25 | 437 | 369 | 212 | 212 | 239.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  |  |  | 261.67 | 249.8 | 268.67 | 251.5 | 261.67 | 257 |  |  |  | 227 |  |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 333.33 | 327.8 | 333.33 | 329.75 | 333.33 | 329.75 |  | 329.75 | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  | 239.33 | 246.4 | 255 | 241 | 241.33 | 247.75 |  |  | 217.33 | 218 | 217.67 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  | 188 |  | 197 |  |  |  |  |  |  |  | 185 | 184.33 | 180 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 288.5 |  | 250 |  |  | 242.75 | 250 |  |  |  | 250 | 250 | 250 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | Balcony; Superhost; Guest favourite | 310 | 290 | 390 | 306 | 291.8 | 309 | 296 | 306 | 298.25 |  | 360 | 298.33 | 290 | 306.67 |
| **Comp median (n)** | | | 4.80 (18.0) | | **310.00** (1) | **290.00** (5) | **390.00** (1) | **281.00** (9) | **291.80** (7) | **309.00** (7) | **287.62** (8) | **291.17** (8) | **298.25** (7) | **437.00** (1) | **360.00** (7) | **281.33** (11) | **269.67** (12) | **281.00** (11) |
| Wider 2-bed sample median (n) | | | | | 760.75 (16) | 311.00 (36) | 694.50 (22) | 274.00 (49) | 286.60 (54) | 306.50 (56) | 267.62 (54) | 269.50 (50) | 296.75 (51) | 501.50 (18) | 397.25 (34) | 238.83 (50) | 228.00 (44) | 250.00 (51) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (3)** | | 6 | | | not returned | not returned | not returned | **274.00** (strike £941 -> £822) | **262.40** | **288.67** | **265.25** | **281.33** | **273.50** | **575.00** (strike £650 -> £575) | not returned | **252.67** (strike £878 -> £758) | **244.67** (strike £829 -> £734) | **244.33** (strike £840 -> £733) |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight: only 7-9 Dec, and Reyhan's 29 Nov 21:25Z edits explain all of it
- **8-9 Dec** (-7% removed): 3064856 188/189 -> **203/203**; 3090701 172/172 -> **185/185**.
- **7 Dec** (-7% min 2 -> -5% min 3): 3064856 193 -> 198; 3090701 176 -> 180.
- **19-21 Dec**: min 3 -> **min 2**, no price change (3064856 261/244/245; 3090701 225/210/211).
- Nothing else moved on either twin through 28 Jan (`prices.csv` 29 vs 30 Nov).
- The removal of the -7% on 8-9 Dec goes in Corentin's direction (cut PriceLabs discounts). On 29 Nov I reported that the comps supported that removal on 3090701 only.
- The new 7 Dec -5% and the 19-21 Dec min 2 are Reyhan edits not settled by policy, so they are **confirm or revert** for Corentin.
- **1 Dec (+25%, min 1)** is still open on both twins (3064856 £206, 3090701 £187). No booking. It lapses tonight.

### Twins: the gap is still ~16% on 15-21 Dec and ~10% on 7-9 Dec
PriceLabs `price`, 3064856 over 3090701:
- **15-21 Dec: +15.5% to +16.2%**, unchanged. Per night: 225/194, 230/198, 239/207, 256/221, 261/225, 244/210, 245/211.
- **7-9 Dec: +10.0% / +9.7% / +9.7%.**
- 13-14 Dec +9.5% / +9.7%.
- January: 3090701 is +4% over 3064856.
- On Airbnb, 3064856 is over 3090701 by **+6.2% on 8-10 Dec**, +7.4% on 7-10 Dec, and **+10.5% to +12.4% on 14-17 to 20-22 Dec**.
- Twin rule (`listing_facts.P13`: slightly different, never identical): **16% is still not "slightly"**.

### 8-10 Dec (8-9 Dec now £203 / £185): hold both (0%). Supported position about -15% vs comp median
| Stay | Ours 3090701 / 3064856 | Comp median (n) | Pctl / vs median (3090701; 3064856) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d, +11 pts) |
|---|---|---|---|---|---|---|---|---|
| **8-10 Dec (2 n, min 2)** (new) | **217.00 / 230.50** | 236.50 (**6**) | P33 -8.2%; P33 -2.5% | **+7.9%; +14.7%** | P23 / P28 (53, 257.00) | 185.0 / 203.0 vs 210.0 (34%) | 0.768 / 0.766 | raise +10% |
| **7-10 Dec (3 n, min 3 from the 7th)** | **190.33 / 204.33** (29 Nov 182.67 / 195.67) | 219.17 (**6**) | P17 -13.2%; P33 -6.8% | **+2.2%; +9.7%** | P13 / P23 (47, 237.67) | 183.3 / 201.3 vs 211.7 (37%) | 0.765 / 0.767 | raise +10% |
| 7-9 Dec (comps only; ours needs min 3) | not returned | 237.00 (6) | | | (34, 244.25) | 182.5 / 200.5 vs 210.5 (40%) | | |

- **Supported: hold both (0%), about -15% vs median.** 3090701 is at -8% / -13% and 3064856 at -2.5% / -7%.
- **One-line reason:** with the -7% gone, 3064856 at £203 sits 10-15% over what a 4.31 rating supports (line £201 / £186). 3090701 sits 2-8% over its line. A rise is not supported at P17-P33.
- **Option on 3064856 only (reported, not proposed):** the comp evidence would support about **-7% to -10% on 3064856 8-9 Dec**, which means putting back roughly the -7% that was just removed. That would be a PriceLabs discount, against Corentin's direction, so it stays an option. Removing the -7% on 3090701 is supported; it now sits at +2% to +8% over its line.

### 13-21 Dec: supported position about -15% vs comp median (rating cap). +4% on 3090701 15-18 Dec is still supported; 3064856 hold
| Stay | Ours 3090701 / 3064856 (29 Nov) | Comp median (n) | Pctl / vs median (3090701; 3064856) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | `recommend` |
|---|---|---|---|---|---|---|---|
| **13-16 Dec** | **195.67 / 212.67** (same) | 214.83 (4) | P25 -8.9%; P50 -1.0% | +7.2%; **+16.5%** | P12 / P31 (48, 240.67) | 190.0 / 212.3 vs 214.3 (34%) | raise +10% |
| **14-17 Dec** | **197.67 / 218.33** (same) | 221.00 (**6**) | P17 -10.6%; P33 -1.2% | +5.2%; **+16.2%** | P23 / P40 (48, 225.67) | 192.7 / 219.7 vs 216.7 (30%) | raise +10% |
| **15-18 Dec** | **203.00 / 227.00** (same) | 248.00 (**6**) | **P0 -18.1%**; P33 -8.5% | **-3.7%**; +7.7% | P18 / P35 (49, 241.67) | 199.7 / 231.3 vs 223.0 (33%) | raise +10% |
| **16-19 Dec** | **209.67 / 235.00** (same) | 254.00 (5) | **P0 -17.5%**; P40 -7.5% | **-2.9%**; +8.8% | P11 / P27 (44, 253.33) | 208.7 / 241.7 vs 231.3 (38%) | raise +10% |
| **14-19 Dec (5 n)** (new; "not offered" 29 Nov) | **193.00** (strike £1,056 -> £965) / **217.00** (strike £1,189 -> £1,085) | 206.00 (3) | P33 -6.3%; P67 +5.3% | +10.2%; +23.9% | P8 / P21 (48, 237.00) | 201.2 / 230.8 vs 224.6 (35%) | raise +10% |
| 17-20 Dec | 216.67 / 243.00 (same) | 363.67 (3; skewed: 2 of 3 are the lift/skyline comps) | P33 -40.4%; P33 -33.2% | skewed | P15 / P33 (39, 258.00) | 217.7 / 252.0 vs 240.7 (46%) | raise +10% |
| 18-21 Dec | 217.33 / 244.33 (same) | 220.00 (2) | P50 -1.2%; P100 +11.1% | +16.2%; +30.7% | P14 / P31 (36, 268.83) | 218.7 / 253.7 vs 244.7 (50%) | raise +10% / +5% |
| **19-21 Dec (2 n, min 2 new)** | **241.50 / 268.50** (strike £605 -> £537) | 241.50 (2) | P50 0.0%; P100 +11.2% | +17.6%; +30.8% | P11 / P33 (18, 293.50) | 217.5 / 252.5 vs 246.5 (52%) | raise +10% / +5% |
| 20-22 Dec (2 n, new) | 236.50 / 262.50 | 233.50 (1) | n=1 | | P24 / P40 (25, 268.50) | 210.5 / 244.5 vs 246.5 (52%) | raise +5% |
| 19-22 Dec | 215.00 / 241.33 (same) | 213.00 (1) | n=1 | | P10 / P16 (31, 287.33) | 215.3 / 250.0 vs 247.3 (52%) | raise +5% |
| 13-22 Dec (9 n, weekly -15%) | 173.33 (strike £1,808 -> £1,560) / 196.22 (strike £2,051 -> £1,766) | 161.22 (1) | n=1 | | P9 / P16 (32, 255.78) | 204.7 / 234.7 vs 231.0 (42%) | numbers only |
| 4-6 Dec (Fri-Sun default) | booked/blocked | none returned | comps only | | (6, 516.50) | | |
| 1-3 Dec (midweek default) | booked/blocked | 227.50 (3) | comps only | | (35, 238.00) | | |
| 30 Dec-1 Jan (30-day default) | booked/blocked | 388.00 (2) | comps only | | (11, 477.50) | | |

**Supported:**
- **3090701: +4% on the 15, 16, 17 and 18 Dec nights** (range 0 to +4%). This is unchanged from yesterday's proposal. At n=6 / 5 it is still P0, 17.5-18.1% under the median and 2.9-3.7% under the rating line, and no comp moved more than ±5.5% on those stays. **Hold 13-14 and 19-21 Dec.**
- **3064856: hold (0%).** It is +7.7% to +16.5% over the rating line on every stay with n of 4 or more. The comps would support about **-5% to -7% on 15-21 Dec**, which would also bring the twin gap back to about 8%. That would be a new PriceLabs discount, so I report it as an option, not a proposal.
- **Twins after +4% on 3090701 only:** the gap on 15-18 Dec falls from about 16% to **about 11%** (225/230/239/256 vs 202/206/215/230).
- **Both: about -15% vs comp median** (rating cap: 4.36 / 4.31 vs 4.78).
- **19-21 Dec min 2 (Reyhan, 29 Nov):** at £241.50 / £268.50 the twins are at or above the comp median (n=2), and at P11 / P33 of 18 wider 2-night 2-beds. This is no argument for a price move. The min-stay change itself is confirm or revert.
- **One-line reason:** on the n=5-6 stays 15-19 Dec, 3090701 is the cheapest of the set and below what its rating supports, while 3064856 is 8-9% over its line. The comps did not move overnight.
- `recommend`'s +10% comes from the +11-pt 30-day lead alone and ignores the rating cap.

### January twins: hold (0%), about -15% vs median; Reyhan's -8% (2-31 Jan) stays confirm or revert
| Stay | Ours 3090701 / 3064856 (29 Nov) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` |
|---|---|---|---|---|---|---|---|---|
| **3-6 Jan** (new) | **202.67 / 196.67** | 214.00 (7) | P29 -5.3%; P29 -8.1% | +11.4%; +8.1% | P33 / P33 (49, 216.00) | 169.3 / 162.7 vs 198.7 (20%) | 0.902 | raise +10% |
| **3-8 Jan (5 n)** (new; "not offered" 29 Nov) | **166.60** (strike £909 -> £833) / **161.20** (strike £879 -> £806) | 191.20 (8) | P25 -12.9%; P25 -15.7% | +2.5%; **-0.8%** | P23 / P23 (43, 206.00) | 168.6 / 161.8 vs 198.8 (19%) | 0.810 | raise +10% |
| **5-8 Jan** | **201.67 / 195.67** (same) | 211.33 (8) | P38 -4.6%; P38 -7.4% | +12.3%; +8.9% | P40 / P36 (47, 219.67) | 168.3 / 161.7 vs 198.7 (18%) | 0.901 | raise +10% |
| **14-17 Jan** | **199.00 / 193.33** (same) | 217.00 (8) | P38 -8.3%; P25 -10.9% | +7.9%; +4.8% | P29 / P21 (48, 227.83) | 165.3 / 159.0 vs 200.0 (13%) | 0.901 | raise +10% |

- **One-line reason:** on 3-night stays both twins are 5-12% over the rating line, so no rise. On the 5-night 3-8 Jan stay the 0.81 layer already puts them on the line (-0.8% / +2.5%). At P25-P38 with a +11-pt lead, no cut either. Market occupancy is 13-20%.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb shows 6 guests)

No booking and no December change. **Reyhan deepened January from -5% to -7% (29 Nov 21:27:03Z).**

**Open nights:**
- **14-18 Dec** (5 n, min 3): **284/299/295/312/328 = £1,518**, unchanged.
- **26 Dec** (min 1): **555**, unchanged.
- **3 Jan onwards** (now -7%, min 3): 3-28 Jan -1.6% to -2.4%.
- There are no other open nights before 3 Jan.

"Line" = comp median x 0.85 (judgement); the tool's x1.08 line is also shown. Market percentiles use the Nearby Listings 1-3 BR compset (2 BR median 252).

| Stay | Ours 30 Nov (29 Nov) | Comp median (n) | Comp pctl / vs median | vs line x0.85 / x1.08 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d, +41 pts) |
|---|---|---|---|---|---|---|---|---|
| 4-6 Dec (Fri-Sun default) | booked | 310.00 (1) | comps only | | (16, 760.75) | | | |
| 1-3 Dec (midweek default) | booked | 290.00 (5) | comps only | | (36, 311.00) | | | |
| 30 Dec-1 Jan (30-day default) | booked | 390.00 (1) | comps only | | (22, 694.50) | | | |
| 14-17 Dec | 274.00 (274.00) | 281.00 (9) | P44 / -2.5% | +14.7% / -9.7% | P49 (49, 274.00) | 292.7 vs 215.3 (31%) | 0.765 | raise +10% |
| **14-18 Dec (4 n)** (new; "not offered" 29 Nov) | **265.25** (£1,061) | 287.62 (8) | **P38 / -7.8%** | +8.5% / -14.6% | P48 (54, 267.62) | 297.5 vs 217.0 (32%) | 0.766 | raise +10% |
| **14-19 Dec (all 5 open nights)** | **262.40** (262.40) | 291.80 (7) | **P29 / -10.1%** | +5.8% / -16.7% | P37 (54, 286.60) | 303.6 vs 219.2 (32%) | 0.765 | raise +10% |
| 15-18 Dec (new) | 281.33 | 291.17 (8) | P38 / -3.4% | +13.7% / -10.6% | P56 (50, 269.50) | 302.0 vs 218.3 (32%) | 0.766 | raise +10% |
| 15-19 Dec (new) | 273.50 | 298.25 (7) | P29 / -8.3% | +7.9% / -15.1% | P39 (51, 296.75) | 308.5 vs 220.8 (32%) | 0.765 | raise +10% |
| 16-19 Dec | 288.67 (288.67) | 309.00 (7) | P43 / -6.6% | +9.9% / -13.5% | P41 (56, 306.50) | 311.7 vs 222.7 (33%) | 0.766 | raise +10% |
| **26 Dec (orphan, 1 n)** | **575.00** (strike £650 -> £575) (575.00) | **437.00 (1)** | **P100 / +31.6%** | +54.8% / +21.8% | **P56** of 1-night 2-beds (18, median £501.50) | **555** vs P50 248, P75 315, **P90 434** (39%) | 0.766 | raise +5% |
| 26-30 Dec (context) | 27 Dec booked | 360.00 (7) | comps only | | (34, 397.25) | | | |
| **3-6 Jan** | **252.67** (strike £878 -> £758) (257.00) | 281.33 (**11**) | P36 / -10.2% | +5.7% / -16.8% | P56 (50, 238.83) | 225.0 vs 196.3 (21%) | 0.901 | raise +10% |
| **5-8 Jan** | **244.67** (strike £829 -> £734) (249.00) | 269.67 (**12**) | **P33 / -9.3%** | +6.7% / -16.0% | P59 (44, 228.00) | 216.0 vs 192.0 (16%) | 0.901 | raise +10% |
| **14-17 Jan** | **244.33** (strike £840 -> £733) (248.33) | 281.00 (**11**) | **P27 / -13.0%** | +2.3% / -19.5% | P41 (51, 250.00) | 215.7 vs 196.0 (15%) | 0.901 | raise +10% |

### 14-18 Dec: offered on Airbnb today; hold (0%). Supported position about -5% to -10% vs comp median, and we are there
- **Offered:** 14-18 Dec returned in search at **£1,061 (£265.25/n)**, 07:34:06Z. 15-18 and 15-19 Dec are also offered.
- P29-P44 of comps (n=7-9), -2.5% to -10.1% vs median. That is +5.8% to +14.7% over the 0.85 line and 9.7% to 16.7% under the tool's x1.08 line.
- PriceLabs averages 293-312, between market P75 (263-292) and P90 (367-385), at 31-34% market occupancy.
- **One-line reason:** a rise needs the 5.0 rating to count, and 3 reviews (gap -15) are too few. A cut is not argued at 3-10% under the comp median with a +41-pt lead and no comp moving more than ±6%.

### 26 Dec (Reyhan +100%, min 1): hold on Airbnb; the only case for a cut is Booking.com (NOT CHECKED). Confirm or revert stays
- Airbnb **£575** (PriceLabs 555 x 0.766 + 150). The room equivalent is **£425**, just under market **P90 434**.
- **Like-for-like:** the only kept comp returned, 1684834789445533643 (lift/balcony, 12th-floor skyline, now 4.45 from 20), is unchanged at **£437**. We are **+31.6%** above it (P100, n=1).
- **Wider sample:** P56 of 18 one-night 2-beds (median £501.50).
- **Booking.com:** at the +15% markup the Standard Rate would be about 555 x 1.15 = **£638** room. This is computed from policy and **NOT CHECKED** live (WAF).
- **Supported:**
  - **0% on Airbnb.**
  - A range of 0% to -23% applies to the Booking.com price only, and only if Booking.com is seen live at about £638.
  - No rise is supported.
  - The +100% stays **confirm or revert** for Corentin.

### January (3 Jan onwards): the new -7% is not supported; evidence supports the previous -5% (about +2%), about -8% to -12% vs comp median
- **Today:** P27-P36 (n=11-12), **-9.3% to -13.0%** vs median. Over the 0.85 line by only +2.3% to +6.7%.
- **Yesterday, at -5%:** -7.8% to -11.6%.
- PriceLabs 216-225 is still 10-15% above market P50 at 15-21% market occupancy.
- **Supported: about +2% on 1-31 Jan**, i.e. back to the -5% level. The range is 0 to +2%.
- **One-line reason:** with 3 reviews we should sit just under the comp median, and we already did at -5%. The extra -2% moved us further under the median with no comp moving (P20 comps ±6.1%), and it is a deeper PriceLabs discount, against Corentin's direction.
- Reyhan's -5% -> -7% edit (29 Nov 21:27:03Z) is not settled by policy: it goes to Corentin as **confirm or revert**, not as a new proposal.

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P02 Ladbroke Grove, P03 Bayswater
Blocked on purpose (policy `intentional_blocks`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (no rows in `listings.csv` or `prices.csv` for 30 Nov). Own price, percentile, rating gap and premium are **NOT CHECKED**. No comps built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge at 30 Nov 07:24:56Z; not retried or bypassed). This covers:
   - Booking.com comps and our Booking.com prices, including the computed ~£638 Standard on P20 26 Dec and the twins on 8-10 Dec;
   - P20's Booking.com capacity;
   - the twins' Booking.com gap.
   Comp cancellation terms come only from Airbnb pills.
2. **Why P20 14-18 Dec, P13 3064856 14-19 Dec and 3090701 3-8 Jan were not offered on 29 Nov:** NOT CHECKED. All three are offered in search today with unchanged PriceLabs prices. My 29 Nov run also returned P20 14-17 / 14-19 Dec, so this may be a probe or date-specific effect.
3. 3090701 has no `smoobu_price` in `prices.csv` (PriceLabs `price` is used). Its Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
4. **Airbnb factors** (0.765-0.768 at 28 days or less, 0.810 on 5-night stays, 0.90 beyond) and the strikethroughs are inferred from prices. The rule is NOT CHECKED.
5. **P20 Airbnb capacity 6 vs policy 4** (12th day): who changed it is NOT CHECKED.
6. **Thin comp coverage:**
   - P13: n=0-4 on 4-6 Dec, 1-3 Dec, 30 Dec-1 Jan, 13-16, 14-19, 17-20 (skewed), 18-21, 19-21, 19-22, 20-22 and 13-22 Dec.
   - P20: n=1 on 4-6 Dec, 26 Dec and 30 Dec-1 Jan.
   - Only unsold comps can be priced, which biases peak medians.
7. P20 market percentiles use the 1-3 BR compset. With 3 reviews the 0.85 line is judgement (the tool says x1.08).
8. I did not re-read customizations today. No log entry touched them.
9. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
