# Competitor positioning: WEST + HERTS (D = 2026-12-01)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything was read-only. PriceLabs: **6 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 29 Nov-1 Dec) for 3064856, 3090701 and 3547481: **1 new entry since yesterday's run: P20 3547481 Minimum Price 200 -> 180, Reyhan, 30 Nov 23:44:29Z.** No entry on either P13 twin since 29 Nov 21:25:21Z.
2. `get_listing_date_overrides` 3064856 (1 Dec-31 Jan): **unchanged** from 30 Nov (1 Dec +25% min 1; 2-6 Dec -3%; 7 Dec -5% min 3; 8-9 Dec min 2; 10-12 and 22-26 Dec -2%; 13-18 Dec min 3; 19-21 Dec min 2; 27 Dec-1 Jan -3% min 4-7; 2-31 Jan -8% min 3).
3. `get_listing_date_overrides` 3547481: **unchanged** (5 Dec and 26 Dec +100% min 1; 1-20 Dec 0% min 3; 21-25 Dec -5%; 1-31 Jan -7% min 3).
4. `get_neighbourhood_data` (detail) 3547481: 2 BR median **253** (n=147; 30 Nov 252).
5. `get_neighbourhood_data` (detail) 3064856: 2 BR median **215** (n=114; 30 Nov 214 / 115).
6. `get_customizations` 3064856 (last-minute, occupancy-based, booking recency; incl. switched-off): last-minute "No Discount (Gradual)"; **occupancy-based ON, "Aggressive"** (0-15 days out: -20% at 30-40% occupancy; 16-30 days: -10%/-15%); **booking recency ON, default: "-5% after 15 days without a booking, up to -15% at 45 days, on the next 30 days"**.

**P20's late refresh was edit-triggered.** `listings.csv` last push P20 **30 Nov 23:44:57Z**, 28 s after Reyhan's min-price edit (23:44:29Z). P13 twins pushed 1 Dec 06:42:07-08Z with no edit.

**OTAs:**
- **Airbnb:** listing pages fetched **2026-12-01 07:19-07:20:38Z** (26 pages, all HTTP 200). Searches ran **07:20:54-07:28:16Z** with plain `curl`, same scripts, boxes, comp ids and 4-adult search as 18-30 Nov. 0 HTTP failures, no bot check.
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 8-10 Dec) at 07:22:32Z returned the AWS WAF challenge (HTTP 202). Not retried, not bypassed.

**Method** (unchanged): price = Airbnb all-in total / nights after any offer shown, **£150 cleaning INCLUDED** plus any Airbnb guest fee; taxes not shown separately. Line = comp median x (1 + `quality_premium`): twins `quality_premium(4.36, 4.78)` = `quality_premium(4.31, 4.78)` = **-0.15** (cap); P20 tool value +0.08 (5.0 vs 4.80) but I keep a judgement line of x0.85 because 3 reviews prove nothing. Factor = (Airbnb total - £150) / sum of PriceLabs `price`: **0.765-0.767** at 28 days or less, **0.811** on 5-night stays, **0.900-0.902** beyond 28 days. The factors are computed against `price`, not `user_price`; that confirms the channel follows `price` (see P20 January).

**Stays (same dates for comps and us):** defaults next Fri-Sun **4-6 Dec**, midweek Tue-Thu **8-10 Dec**, 30 days out **31 Dec-2 Jan** (both properties booked/blocked on 4-6 Dec and 31 Dec-2 Jan; P20 also on 8-10 Dec). P13 adds 7-9, 7-10, 13-16 ... 20-22, 13-22, 14-19 Dec and 3-6, 3-8, 5-8, 14-17 Jan. P20 adds 14-17, 14-18, 14-19, 15-18, 15-19, 16-19, 26-27, 26-30 Dec and 3-6, 5-8, **10-13 (new)**, 14-17, **18-21 Jan (new)** - the two new January stays contain the nights now under £200 after the min cut.

**Comp sets: same ids as 18-30 Nov. None replaced; all 23 active** (every comp returned on at least one priced stay; P13 1761224847419174970 on 1 stay only: 14-17 Dec £238.00, 30 Nov £246.33).

**Ratings and reviews** (listing pages 1 Dec 07:19-07:20Z): **no change on any of the 26 pages.** Ours: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3). Comp medians: P13 **4.78** / **14** reviews; P20 **4.80** / **18**. Review gap vs comp median: 3090701 **-3**, 3064856 **-1**, P20 **-15**.

**P20 Airbnb capacity: still 6 guests (13th day).** Our page shows `personCapacity` 6 (1 Dec 07:20Z) vs policy `listing_facts.P20.max_guests` 4. Stays **confirm or revert** for Corentin; I propose nothing. Searches use 4 adults and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity NOT CHECKED (WAF).

**Same comps vs 30 Nov (Airbnb):** P13 **83 pairs, all within ±5.8%** (largest: 1599999559812004118 13-16 Dec -5.8%; 1014671215040555613 / 1599999559812004118 -5.1% to -5.5% on 13-18 Dec). P20 **88 pairs, all within ±4.1%**. One presence change: P20 1684834789445533643 not returned on 14-17 Jan today.

**Rows written:** **1,691 rows** appended to `data/snapshots/2026-12-01/comps.csv` under `flock` on `.comps.csv.lock` (the file had already been copied forward; it held 0 comp-west rows for 1 Dec): kept comps P13 220 (11 x 20 stays), P20 192 (12 x 16); ours `P13:ours` 40, `P20:ours` 16; wider 2-bed sample `P13:wide` 630, `P20:wide` 593. Blank price + "NOT RETURNED" in `source` = comp not returned for that stay. **46 rows** appended to `channel_checks.csv` (our Airbnb displayed prices) under `.channel_checks.csv.lock`. Filter `source` on "comp-west", "checked 2026-12-01" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-12-01')` + `positioning.comp_summary`, filtered by stay, matches the tables: P13 8-10 Dec n=6, median 231.50, P33, -6.3%; 7-10 Dec n=6, 214.33, P17, -11.4%; 15-18 Dec n=6, 241.33, 3090701 P0, -18.1%; 16-19 Dec n=5, 252.67, P20, -16.6%; 14-17 Jan n=8, 217.00, P25, -9.1%. P20 14-18 Dec n=8, 287.50, P38, -7.0%; 26 Dec n=1, 437.00, P100, +36.4%; 10-13 Jan n=12, 269.33, P17, -16.7%; 14-17 Jan n=10, 286.83, P20, -19.6%.

## Comp tables (Airbnb all-in £/night, 4 adults, checked 2026-12-01 07:21-07:28Z)
- Blank = comp not returned for that stay (booked or min stay). Ours "not returned" = booked/blocked, or min stay not met (P13 7-9 Dec: 7 Dec needs 3 nights).
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED. Cleaning INCLUDED in every cell. Platform Airbnb; check date 2026-12-01.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 4 Dec-6 Dec | 8 Dec-10 Dec | 31 Dec-2 Jan | 7 Dec-9 Dec | 7 Dec-10 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 13 Dec-22 Dec | 14 Dec-19 Dec | 3 Jan-6 Jan | 3 Jan-8 Jan | 5 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 6 | 4.85 (13) | Garden view/balcony; Guest favourite; free cancellation |  |  |  |  |  |  | 238 |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.85 (13) | Paid parking; Guest favourite; free cancellation |  | 207 |  | 207 | 198.67 | 198.67 | 211 | 228.67 | 252.67 |  |  |  |  |  |  | 224.4 | 235.67 | 229 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  | 236 | 412 | 236 | 218.67 | 218.67 | 218.67 | 218.67 | 218.67 |  | 221.33 | 240 |  |  |  | 204.8 | 218.67 | 204.8 | 218.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 214 | 194 | 214 | 225.33 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  | 227 |  | 231 | 210 |  |  |  |  |  |  |  |  |  |  |  |  | 177.8 | 194.33 | 202 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  |  |  |  |  | 151.67 |  |  |  |  |  |  |  |  |  | 135.67 | 127 | 135.67 | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.78 (18) | none listed |  | 202 | 274.5 | 202 | 177 | 177 | 187.33 | 198 | 209.67 | 213.67 | 213.67 | 239.5 | 212.67 | 234 | 160.89 | 176.6 | 208.67 | 188.4 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | Lift; skyline view |  |  |  |  |  |  |  | 444.67 | 450.67 | 456.67 |  |  |  |  |  |  | 419.33 | 408 | 419.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 250.5 |  | 242 | 237.67 | 230.33 | 246 | 254 |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  | 308.5 |  | 309 | 294 |  |  | 363.67 | 363.67 | 363.67 |  |  |  |  |  |  |  |  |  | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.71 (14) | Paid parking; garden |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 133 | 141.67 | 161.67 |
| **Comp median (n)** | | | 4.78 (14) | | - (0) | **231.50** (6) | **343.25** (2) | **233.50** (6) | **214.33** (6) | **208.67** (4) | **214.83** (6) | **241.33** (6) | **252.67** (5) | **363.67** (3) | **217.50** (2) | **239.75** (2) | **212.67** (1) | **234.00** (1) | **160.89** (1) | **204.80** (3) | **214.00** (7) | **191.20** (8) | **211.33** (8) | **217.00** (8) |
| Wider 2-bed sample median (n) | | | | | 523.25 (6) | 254.25 (48) | 412.00 (13) | 239.25 (36) | 237.67 (44) | 233.17 (42) | 224.00 (44) | 240.67 (53) | 252.67 (43) | 265.00 (38) | 262.67 (32) | 299.50 (17) | 289.67 (32) | 265.50 (25) | 253.89 (27) | 233.00 (41) | 212.17 (44) | 205.40 (42) | 219.33 (48) | 216.00 (51) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | **217.00** | not returned | not returned | **190.00** (strike £645 -> £570) | **189.00** | **188.33** (strike £638 -> £565) | **197.67** (strike £672 -> £593) | **210.67** (strike £717 -> £632) | **224.00** | **225.33** (strike £769 -> £676) | **251.00** (strike £564 -> £502) | **225.00** (strike £767 -> £675) | **247.50** | **174.78** (strike £1,824 -> £1,573) | **190.40** (strike £1,041 -> £952) | **199.00** | **164.00** (strike £894 -> £820) | **199.00** | **197.33** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | **217.00** (strike £484 -> £434) | not returned | not returned | **190.00** (strike £645 -> £570) | **189.00** | **188.33** (strike £638 -> £565) | **203.00** | **221.00** | **240.00** | **241.33** (strike £825 -> £724) | **267.00** (strike £601 -> £534) | **241.00** | **263.50** | **183.56** (strike £1,917 -> £1,652) | **197.00** (strike £1,077 -> £985) | **197.00** | **162.20** (strike £884 -> £811) | **197.00** | **195.00** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 4 Dec-6 Dec | 8 Dec-10 Dec | 31 Dec-2 Jan | 14 Dec-17 Dec | 14 Dec-19 Dec | 16 Dec-19 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 15 Dec-19 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 3 Jan-6 Jan | 5 Jan-8 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.91 (54) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 281 | 277.8 | 281 | 279 | 281 | 279 |  | 285.25 | 281 | 281 | 281 | 281 | 281.67 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation |  | 321.5 |  |  |  |  |  |  |  |  | 344.25 | 257.67 | 257.67 | 257.67 | 257.67 | 261.33 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  | 403.5 |  |  |  |  |  |  |  |  |  | 393.33 | 393.33 | 393.33 | 393.33 | 393.33 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.84 (58) | Lift; 2 bath |  |  |  |  |  |  |  |  |  |  | 399.25 | 301 | 298.33 | 287.67 | 292.67 | 296.67 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 382.67 | 378.6 | 382.67 | 380.25 | 382.67 | 380.25 |  | 380.25 | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  |  |  | 301 | 307.6 | 312 | 301 | 301 | 309.25 | 437 | 369 | 212 | 212 | 232 |  |  |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 281.5 |  | 261.67 | 249.8 | 268.67 | 251.5 | 261.67 | 257 |  |  |  | 227 | 227 |  | 227 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 333.33 | 327.8 | 333.33 | 329.75 | 333.33 | 329.75 |  | 329.75 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  | 238.33 | 249 | 260 | 241.75 | 243.33 | 252 |  |  | 218 | 221.67 | 202.33 | 226.67 | 205.67 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  |  |  | 195 |  |  |  |  |  |  |  | 185 | 184 | 176 | 179 | 180.67 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 264 |  | 250 |  |  | 242.75 | 250 |  |  |  | 250 | 250 | 250 | 250 | 250 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | Balcony; Superhost; Guest favourite | 310 | 290 | 390 | 306 | 291.8 | 309 | 296 | 306 | 298.25 |  | 360 | 298.33 | 290 | 298.33 | 306.67 | 290 |
| **Comp median (n)** | | | 4.80 (18.0) | | **310.00** (1) | **290.00** (5) | **390.00** (1) | **281.00** (9) | **291.80** (7) | **309.00** (7) | **287.50** (8) | **291.00** (8) | **298.25** (7) | **437.00** (1) | **360.00** (7) | **281.00** (11) | **269.33** (12) | **269.33** (12) | **286.83** (10) | **281.67** (11) |
| Wider 2-bed sample median (n) | | | | | 770.00 (15) | 360.00 (41) | 729.00 (22) | 272.00 (53) | 293.20 (54) | 306.50 (50) | 255.75 (48) | 269.67 (51) | 297.50 (52) | 501.50 (18) | 423.62 (36) | 239.83 (56) | 235.83 (46) | 227.17 (44) | 257.67 (55) | 231.00 (55) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (3)** | | 6 | | | not returned | not returned | not returned | **276.00** | **264.40** (strike £1,528 -> £1,322) | **295.00** | **267.50** | **285.00** | **276.75** (strike £1,275 -> £1,107) | **596.00** (strike £674 -> £596) | not returned | **240.00** (strike £884 -> £720) | **235.33** (strike £834 -> £706) | **224.33** (strike £825 -> £673) | **230.67** (strike £847 -> £692) | **225.00** (strike £864 -> £675) |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight: engine only (no log entry, no override change), and the twins are now IDENTICAL on 7-16 Dec
PriceLabs `price` (= Smoobu price), 30 Nov -> 1 Dec, open nights only:

| Night | 3064856 | 3090701 | Twin gap today |
|---|---|---|---|
| 7 Dec | 198 -> **178** (-10.1%) | 180 -> **178** | **0%** |
| 8 Dec | 203 -> **187** (-7.9%) | 185 -> **187** | **0%** |
| 9 Dec | 203 -> **184** (-9.4%) | 185 -> **184** | **0%** |
| 13 Dec | 208 -> **185** (-11.1%) | 190 -> **185** | **0%** |
| 14 Dec | 204 -> **182** (-10.8%) | 186 -> **182** | **0%** |
| 15 Dec | 225 -> **178** (-20.9%) | 194 -> **178** (-8.2%) | **0%** |
| 16 Dec | 230 -> **182** (-20.9%) | 198 -> **182** (-8.1%) | **0%** |
| 17-21 Dec | 239/256/261/244/245 -> 239/249/256/245/247 | 207/221/225/210/211 -> **219/228/235/224/226** (+5% to +7%) | +8.9% to +9.4% (was +15.5% to +16.2%) |
| 3-29 Jan | -3% to +3% (29 Jan 203 -> 168) | -1% to -3% (29 Jan 203 -> 171) | about -1% to +3% |

- **2-6 Dec (the "-8% to -10%" in the pull notes) are booked nights:** 3064856 is Booked 2-7 Dec (Airbnb stay booked 16 Oct) and 3090701 is blocked by the link. The price drop there (200/203/214/221/203 -> 183/184/195/201/186) changes nothing sold. Of 2-7 Dec only **7 Dec** is open (198 -> 178, min 3).
- **Cause:** no user log on either twin since 29 Nov 21:25Z and the overrides are unchanged (calls 1-2), and market P50 moved by at most £1 on these nights (e.g. 15 Dec 216 -> 217, 16 Dec 221 -> 222; occupancy 28.6% -> 28.9%). So it is PriceLabs' own engine. Two switched-on customizations fit the timing: **booking recency** (-5% after 15 days without a booking; the last P13 booking was made **16 Nov**, 15 days ago) and **occupancy-based "Aggressive"** (-20% in the 0-15-day band at 30-40% occupancy vs -10%/-15% at 16-30 days). Which one drove which night (and why 3090701 17-21 Dec rose 5-7%) is NOT CHECKED.
- `user_price` no longer equals `price` on several nights (e.g. 3064856 15-16 Dec `price` 178/182, `user_price` 190/229). Airbnb follows `price` (factor 0.765 on `price`, 0.68-0.74 on `user_price`), so `price` is what is live.
- **Twin rule (`listing_facts.P13.twin_listings`: "slightly different ... never identical"): broken by the engine on 7 open nights.** On Airbnb the twins show the **same total** on 8-10 Dec (£434), 7-10 Dec (£570), 13-16 Dec (£567) and 14-17 Dec (£565). On 17-21 Dec the gap narrowed to ~9% (Airbnb 6-7%), which is now "slightly different".

### 7-10 Dec (7 Dec £178 min 3; 8-9 Dec £187/£184 min 2): both twins at -6% to -11% vs median. Supported: +3% on 3090701 only, for the twin rule
| Stay | Ours 3090701 / 3064856 (30 Nov) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d 57% vs 47%) |
|---|---|---|---|---|---|---|---|---|
| **8-10 Dec (Tue-Thu default)** | **217.00 / 217.00** (217.00 / 230.50) | 231.50 (**6**) | P33 / -6.3% (both) | +10.3% | P23 (48, 254.25) | 185.5 vs 210.5 (34%) | 0.765 | raise +5% |
| **7-10 Dec** | **190.00 / 190.00** (190.33 / 204.33) | 214.33 (**6**) | P17 / -11.4% (both) | +4.3% | P14 (44, 237.67) | 183.0 vs 212.0 (37%) | 0.765 | raise +5% |
| 7-9 Dec (ours needs min 3) | not returned | 233.50 (6) | comps only | | (36, 239.25) | 182.5 vs 210.5 (40%) | | |
| 4-6 Dec (Fri-Sun default) | booked/blocked | none returned | comps only | | (6, 523.25) | | | |
| 31 Dec-2 Jan (30-day default) | booked/blocked | 343.25 (2) | comps only | | (13, 412.00) | | | |

- **Supported: 3064856 hold (0%); 3090701 +3% on 7-9 Dec (range +2% to +4%).** Position about -15% vs median (rating cap) is the target; both sit at -6% to -11%, i.e. 4-10% over the rating line, so the comps do not ask for a rise on price grounds.
- **One-line reason:** the only reason to move is the twin rule; the smallest step that makes the twins differ is on 3090701 (better rating 4.36 vs 4.31, policy `ids`: higher conversion), and +3% keeps it at about P17-P33 (est. 7-10 Dec ~£195/n, 8-10 Dec ~£221/n). A cut on 3064856 would also break the tie and fits the comps slightly better (+10% over line on 8-10 Dec), but it is a new PriceLabs discount, so it is reported as an option only.
- 3064856 on Airbnb fell from £230.50 to £217 on 8-10 Dec (-5.9%) with no comp moving more than ±4.4% (1411449348357673454 -4.2%).

### 13-21 Dec: the +4% on 3090701 15-18 Dec is still supported (and now also needed for the twin rule); extend to 13-14 Dec at +3%; 3064856 hold
| Stay | Ours 3090701 / 3064856 (30 Nov) | Comp median (n) | Pctl / vs median (3090701; 3064856) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | `recommend` |
|---|---|---|---|---|---|---|---|
| **13-16 Dec** | **189.00 / 189.00** (195.67 / 212.67) | 208.67 (4) | P25 -9.4% (both) | +6.6% | P12 (42, 233.17) | 181.7 vs 214.7 (35%) | raise +5% |
| **14-17 Dec** | **188.33 / 188.33** (197.67 / 218.33) | 214.83 (**6**) | P33 -12.3% (both) | +3.1% | P23 (44, 224.00) | 180.7 vs 217.3 (31%) | raise +5% |
| **15-18 Dec** | **197.67 / 203.00** (203.00 / 227.00) | 241.33 (**6**) | **P0 -18.1%**; P17 -15.9% | **-3.6%**; -1.0% | P15 / P21 (53, 240.67) | 193.0 / 199.7 vs 224.0 (33%) | raise +5% |
| **16-19 Dec** | **210.67 / 221.00** (209.67 / 235.00) | 252.67 (5) | **P20 -16.6%**; P40 -12.5% | **-1.9%**; +2.9% | P14 / P21 (43, 252.67) | 209.7 / 223.3 vs 232.3 (39%) | raise +5% |
| 14-19 Dec (5 n) | 190.40 / 197.00 (193.00 / 217.00) | 204.80 (3) | P33 -7.0%; P33 -3.8% | +9.4%; +13.2% | P10 / P15 (41, 233.00) | 197.8 / 206.0 vs 225.4 (36%) | raise +5% |
| 17-20 Dec | 224.00 / 240.00 (216.67 / 243.00) | 363.67 (3; skewed by the 2 lift/skyline comps) | P33 | skewed | P16 / P24 (38, 265.00) | 227.3 / 248.0 vs 242.0 (46%) | raise +5% |
| 18-21 Dec | 225.33 / 241.33 (217.33 / 244.33) | 217.50 (2) | P100 +3.6%; P100 +11.0% | +21.9%; +30.5% | P19 / P28 (32, 262.67) | 229.0 / 250.0 vs 246.3 (50%) | hold |
| 19-21 Dec (min 2) | 251.00 / 267.00 (241.50 / 268.50) | 239.75 (2) | P100 +4.7%; P100 +11.4% | +23.2%; +31.0% | P18 / P29 (17, 299.50) | 229.5 / 250.5 vs 248.5 (53%) | hold |
| 19-22 Dec | 225.00 / 241.00 | 212.67 (1) | n=1 | | P9 / P16 (32, 289.67) | 228.3 / 249.3 vs 249.0 (53%) | hold |
| 20-22 Dec | 247.50 / 263.50 | 234.00 (1) | n=1 | | P24 / P44 (25, 265.50) | 225.0 / 246.0 vs 248.0 (52%) | hold |
| 13-22 Dec (9 n, weekly -15%) | 174.78 / 183.56 | 160.89 (1) | n=1 | | P7 / P15 (27, 253.89) | 206.6 / 218.1 vs 232.0 (42%) | numbers only |

**Supported:**
- **3090701: +4% on 15-18 Dec (unchanged proposal; range 0 to +4%) and +3% on 13-14 Dec.** On the n=5-6 stays 15-19 Dec it is P0-P20, 16.6-18.1% under the median and 1.9-3.6% under even the rating line; on 13-17 Dec it is P25-P33 and only 3-7% over the line, so +3% there is a twin-rule step the comps tolerate. Note the base under the proposal changed: 3090701 15/16/17/18 Dec are now 178/182/219/228 (were 194/198/207/221), so +4% gives about 185/189/228/237.
- **3064856: hold (0%).** The engine already did what yesterday's "-5% to -7% option" described: it is now -1.0% / +2.9% vs its line on 15-19 Dec (was +7.7% / +8.8%). The option is withdrawn.
- **19-22 Dec: hold both.** n=1-2 and both twins at or above the few comps returned; 3090701 rose 3.4-4.7% on Airbnb by the engine. The 19-21 Dec min 2 (Reyhan, 29 Nov) stays confirm or revert.
- **Position: about -15% vs comp median** for both (rating cap 4.36 / 4.31 vs 4.78).
- **One-line reason:** with the comps steady (±5.8%), the engine's cut put 3090701 at the bottom of the set on 15-19 Dec and made the twins identical on 13-16 Dec; a small 3090701-only rise fixes both, while 3064856 now sits on its line.
- `recommend`'s +5% (lead +10 pts, was +11) ignores the rating cap.

### January twins: hold (0%), about -15% vs median; Reyhan's -8% (2-31 Jan) stays confirm or revert
| Stay | Ours 3090701 / 3064856 (30 Nov) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` |
|---|---|---|---|---|---|---|---|---|
| **3-6 Jan** | 199.00 / 197.00 (202.67 / 196.67) | 214.00 (7) | P29 -7.0%; P29 -7.9% | +9.4%; +8.3% | P39 / P36 (44, 212.17) | 165.3 / 163.3 vs 199.0 (22%) | 0.901 | raise +5% |
| **3-8 Jan (5 n)** | 164.00 / 162.20 (166.60 / 161.20) | 191.20 (8) | P25 -14.2%; P25 -15.2% | +0.9%; -0.2% | P26 (42, 205.40) | 165.2 / 163.0 vs 199.0 (21%) | 0.811 | raise +5% |
| **5-8 Jan** | 199.00 / 197.00 (201.67 / 195.67) | 211.33 (8) | P38 -5.8%; P38 -6.8% | +10.8%; +9.7% | P38 / P35 (48, 219.33) | 165.3 / 163.0 vs 199.0 (20%) | 0.901 | raise +5% |
| **14-17 Jan** | 197.33 / 195.00 (199.00 / 193.33) | 217.00 (8) | P25 -9.1%; P25 -10.1% | +7.0%; +5.7% | P29 / P25 (51, 216.00) | 163.7 / 161.0 vs 200.0 (14%) | 0.900 | raise +5% |

- **One-line reason:** on 3-night stays both twins are 6-11% over the rating line, the 5-night stay sits on it, and market occupancy is 14-22%: no rise, no cut. Overnight moves were -1.8% to +0.9%.
- January twin gap: 3090701 is +1% to +2% over 3064856 on Airbnb (not identical), so no twin-rule action.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb shows 6 guests)

**Open nights:** **14-18 Dec** (5 n, min 3): 281/290/315/316/329 = **£1,531** (30 Nov 284/299/295/312/328 = £1,518; engine). **26 Dec** (min 1): **582** (was 555; +4.9%, engine; override +100% unchanged). **3 Jan onwards** (-7% min 3): today -3% to -9% vs 30 Nov (3 Jan 222 -> 208, 10 Jan 200 -> 184, 14 Jan 202 -> 190, 18 Jan 200 -> 186). The **min 200 -> 180** edit (Reyhan, 30 Nov 23:44:29Z) released the nights that were held at £200 (10, 11, 12, 13, 14, 18, 19 Jan now 184-199); the rest of the January drop (e.g. 3-8 Jan -4% to -7%) has no log entry and market P50 is flat (3 Jan 203 -> 202, 5 Jan 193 -> 193), so it is the engine (NOT CHECKED which factor). `user_price` still shows 200 on those nights; Airbnb follows `price` (factor 0.900 on `price`, 0.87 on `user_price`).

Line = comp median x 0.85 (judgement; tool x1.08). Market percentiles from the Nearby Listings 1-3 BR compset (2 BR median 253).

| Stay | Ours 1 Dec (30 Nov) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d 80% vs 39%) |
|---|---|---|---|---|---|---|---|---|
| 4-6 Dec (Fri-Sun default) | booked | 310.00 (1) | comps only | | (15, 770.00) | | | |
| 8-10 Dec (Tue-Thu default) | booked | 290.00 (5) | comps only | | (41, 360.00) | | | |
| 31 Dec-2 Jan (30-day default) | booked | 390.00 (1) | comps only | | (22, 729.00) | | | |
| 14-17 Dec | 276.00 (274.00) | 281.00 (9) | P44 / -1.8% | +15.6% | P51 (53, 272.00) | 295.3 vs 215.7 (32%) | 0.765 | raise +10% |
| **14-18 Dec (4 n)** | **267.50** (£1,070; 265.25) | 287.50 (**8**) | **P38 / -7.0%** | +9.5% | P54 (48, 255.75) | 300.5 vs 217.5 (33%) | 0.765 | raise +10% |
| **14-19 Dec (all 5 open nights)** | **264.40** (strike £1,528 -> £1,322; 262.40) | 291.80 (7) | **P29 / -9.4%** | +6.6% | P37 (54, 293.20) | 306.2 vs 219.6 (33%) | 0.766 | raise +10% |
| 15-18 Dec | 285.00 (281.33) | 291.00 (8) | P50 / -2.1% | +15.2% | P59 (51, 269.67) | 307.0 vs 219.0 (33%) | 0.765 | raise +10% |
| 15-19 Dec | 276.75 (273.50) | 298.25 (7) | P29 / -7.2% | +9.2% | P42 (52, 297.50) | 312.5 vs 221.2 (33%) | 0.766 | raise +10% |
| 16-19 Dec | 295.00 (288.67) | 309.00 (7) | P43 / -4.5% | +12.3% | P40 (50, 306.50) | 320.0 vs 223.0 (33%) | 0.766 | raise +10% |
| **26 Dec (1 n)** | **596.00** (strike £674 -> £596; 575.00) | **437.00 (1)** | **P100 / +36.4%** | +60.5% | **P56** (18, 501.50) | **582** vs P50 249, P75 316, **P90 437** (39%) | 0.766 | raise +5% |
| 26-30 Dec (context) | 27 Dec booked | 360.00 (7) | comps only | | (36, 423.62) | | | |
| **3-6 Jan** | **240.00** (strike £884 -> £720; 252.67) | 281.00 (**11**) | P27 / -14.6% | +0.5% | P50 (56, 239.83) | 211.0 vs 196.0 (22%) | 0.900 | raise +10% |
| **5-8 Jan** | **235.33** (strike £834 -> £706; 244.67) | 269.33 (**12**) | P33 / -12.6% | +2.8% | P48 (46, 235.83) | 205.7 vs 191.7 (17%) | 0.901 | raise +10% |
| **10-13 Jan** (new) | **224.33** (strike £825 -> £673) | 269.33 (**12**) | **P17 / -16.7%** | **-2.0%** | P39 (44, 227.17) | 193.7 vs 190.3 (14%) | 0.900 | raise +10% |
| **14-17 Jan** | **230.67** (strike £847 -> £692; 244.33) | 286.83 (**10**) | **P20 / -19.6%** | **-5.4%** | P33 (55, 257.67) | 200.7 vs 195.7 (16%) | 0.900 | raise +10% |
| **18-21 Jan** (new) | **225.00** (strike £864 -> £675) | 281.67 (**11**) | **P18 / -20.1%** | **-6.0%** | P44 (55, 231.00) | 194.3 vs 192.3 (13%) | 0.901 | raise +10% |

### 14-18 Dec (£1,531, min 3): hold (0%). Supported position about -5% to -10% vs comp median, and we are there
- Airbnb 14-18 Dec **£1,070 (£267.50/n)**, checked 07:24:05Z: **P38, -7.0%** (n=8); 14-19 Dec P29 -9.4%; 14-17 / 15-18 / 16-19 Dec P43-P50, -1.8% to -4.5%. All 6.6-15.6% over the 0.85 line and below the tool's x1.08 line.
- PriceLabs 300-320 average is between market P75 (264-295) and P90 (357-375) at 32-35% market occupancy; our Airbnb price moved +0.7% to +2.2%, comps ±4.1%.
- **One-line reason:** a rise needs the 5.0 rating to count, and 3 reviews (gap -15) do not prove it; a cut is not argued at 2-9% under the median with a +41-pt lead.

### 26 Dec (Reyhan +100%, min 1; now £582): hold on Airbnb, no rise; the +100% stays confirm or revert
- Airbnb **£596** (582 x 0.766 + 150), +3.7% overnight. Room equivalent **£446**, about market **P90 437**; PriceLabs 582 is +33% over P90.
- Like-for-like: the only kept comp returned, 1684834789445533643 (lift/balcony, 12th-floor skyline, 4.45 from 20), unchanged at **£437**: we are **+36.4%** (P100, n=1). Wider: **P56** of 18 one-night 2-beds (median £501.50).
- Booking.com at the +15% markup would be about 582 x 1.15 = **£669** room: computed from policy, **NOT CHECKED** live (WAF).
- **Supported: 0% on Airbnb (range -10% to 0%); no rise.** A cut is argued only if Booking.com is seen live near £669. One-line reason: one night, n=1 like-for-like, already at P90 of the market and P56 of the wider 1-night sample.

### January: today's level is under even the judgement line on 10-21 Jan. Supported: about +5% on 1-31 Jan (range +3% to +8%), i.e. undo the min 180 and the extra -2%
- **Today:** P17-P33 (n=10-12), **-12.6% to -20.1%** vs median; 3-8 Jan sit on the 0.85 line (+0.5% / +2.8%), **10-21 Jan are 2.0-6.0% under it**. Yesterday (min 200, -7%): P27-P36, -9.3% to -13.0%.
- PriceLabs 194-211 is now within 1-8% of market P50 (190-196) at 13-22% market occupancy; with a +41-pt lead the comps do not support sitting at P50 of the market.
- **What the evidence supports:** restoring min 200 alone lifts 10-13 Jan to about £230/n on Airbnb (est., +0.5% over line), 14-17 Jan to ~£234 and 18-21 Jan to ~£231 (still ~3-4% under the line); taking January back from -7% to -5% (yesterday's supported +2%) closes most of the rest. Together that is about +5% on the January average.
- **One-line reason:** with 3 reviews we should sit just under the comp median at about the 0.85 line; today we are below that line on 10-21 Jan, after two Reyhan edits (29 Nov -5% -> -7%; 30 Nov min 200 -> 180) and no comp moving more than ±4.1%.
- Both edits are Reyhan's and not settled by policy: they go to Corentin as **confirm or revert**, not as new proposals. Both are PriceLabs discounts, against Corentin's direction.

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P02 Ladbroke Grove, P03 Bayswater
Blocked on purpose (policy `intentional_blocks`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu (no rows in `listings.csv` or `prices.csv` for 1 Dec; KPI summary "No priced PriceLabs listing mapped"). Own price, percentile, rating gap and premium are **NOT CHECKED**. No comps built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge, 1 Dec 07:22:32Z; not retried or bypassed): Booking.com comps and our Booking.com prices (incl. the computed ~£669 Standard on P20 26 Dec), P20's Booking.com capacity, and whether the twins are also identical on Booking.com.
2. **Which PriceLabs factor cut the twins 8-21% on 7-16 Dec** (booking recency vs occupancy-based) and why 3090701 17-21 Dec rose 5-7%: NOT CHECKED. Also why `user_price` diverges from `price` (P13 and P20 January).
3. P20 January drop beyond the min-price effect (3-8 Jan -4% to -7%): engine, factor NOT CHECKED.
4. 3090701 has no `smoobu_price` in `prices.csv` (PriceLabs `price` used); its Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
5. Airbnb factors (0.765-0.767 / 0.811 / 0.900) and strikethroughs are inferred from prices; the rule is NOT CHECKED. Estimated post-move Airbnb prices above are estimates using these factors.
6. P20 Airbnb capacity 6 vs policy 4 (13th day): who changed it NOT CHECKED.
7. Thin comp coverage: P13 n=0-4 on 4-6 Dec, 31 Dec-2 Jan, 13-16, 14-19, 17-20 (skewed), 18-21, 19-21, 19-22, 20-22 and 13-22 Dec; P20 n=1 on 4-6 Dec, 26 Dec and 31 Dec-2 Jan. Only unsold comps can be priced, which biases peak medians.
8. P13 1 Dec (tonight) was not re-priced here: the override reads +25% min 1 while policy `intentional_overrides.P13` says +50%; whether it sells today is for the occupancy section.
9. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
