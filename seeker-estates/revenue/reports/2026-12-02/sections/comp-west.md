# Competitor positioning: WEST + HERTS (D = 2026-12-02)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only. PriceLabs: **6 read calls**, all returned 200. **Process slip:** calls 1 and 2 went out in the same message, not one per message as the brief requires. Both were reads, both returned 200, and nothing was written. Calls 3-6 were made one at a time.
1. `get_user_logs` (listing, 30 Nov-2 Dec) for 3064856, 3090701 and 3547481: **no new entry since yesterday.** The only entry is the one already reported: P20 Minimum Price 200 -> 180 (Reyhan, 30 Nov 23:44:29Z).
2. `get_listing_date_overrides` 3064856 (2 Dec-31 Jan): **unchanged** from 1 Dec (2-6 Dec -3%; 7 Dec -5% min 3; 8-9 Dec min 2; 10-12 and 22-26 Dec -2%; 13-18 Dec min 3; 19-21 Dec min 2; 27 Dec-1 Jan -3% min 4-7; 2-31 Jan -8% min 3).
3. `get_listing_date_overrides` 3547481: **unchanged** (5 Dec and 26 Dec +100% min 1; 2-20 Dec 0% min 3; 21-25 Dec -5%; 1-31 Jan -7% min 3; 27-31 Dec min 5-6).
4. `get_neighbourhood_data` (detail) 3547481: 2 BR median **253** (n=147, unchanged).
5. `get_neighbourhood_data` (detail) 3064856: 2 BR median **216** (n=114; 1 Dec 215).
6. `get_customizations` 3547481 (last-minute, occupancy-based, booking recency, far-out; switched-off settings included): last-minute "No Discount (Gradual)". **Occupancy-based is ON at "Aggressive":** 0-15 days out it applies -20% at 30-40% occupancy; 16-30 days out it applies -10% to -15%. Booking recency is ON at the default ("-5% after 15 days without a booking, up to -15% at 45 days"). Far-out premium is +30% after 150 days.

**OTAs:**
- **Airbnb:** I fetched 26 listing pages at **2026-12-02 07:22:48-07:23:31Z** (all HTTP 200). Searches ran **07:23:52-07:32:07Z** with plain `curl`, using the same scripts, search boxes, comp ids and 4-adult search as 18 Nov-1 Dec. There were 0 HTTP failures and no bot check. I added one new 30-day default stay, **1-3 Jan**.
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 15-18 Dec) at 07:25:44Z returned the AWS WAF challenge (HTTP 202, `challenge.js`). I did not retry or bypass it.

**Method** (unchanged): price = Airbnb all-in total / nights, after any offer shown. It **includes the £150 cleaning** plus any Airbnb guest fee; taxes are not shown separately. Line = comp median x (1 + `quality_premium`). For the twins, `quality_premium(4.36, 4.78)` and `quality_premium(4.31, 4.78)` both give **-0.15** (the cap). For P20 the tool gives +0.08 (5.0 vs 4.80), but I keep a judgement line of x0.85 because 3 reviews prove nothing. `recommend` inputs: P13 occupancy 63% vs market 48%; P20 80% vs 40% (kpi_pack `pricelabs_occ_next_30_incl_blocks` / `market_occ_30`). Airbnb factor = (Airbnb total - £150) / sum of PriceLabs `price`: **0.765-0.767** at 28 days or less, **0.810-0.811** on 5-night stays, **0.900-0.902** beyond 28 days. These are the same as yesterday on every priced stay.

**Which price Airbnb shows (the brief asks because P13 Smoobu may be stale):** Airbnb follows **today's PriceLabs `price`**, not the Smoobu value in `prices.csv`. Example: 3064856 on 17 Dec has PriceLabs 239 and Smoobu 203. On 15-18 Dec Airbnb shows £626, which matches PriceLabs ((626-150)/621 = 0.767). Against Smoobu the factor would be 0.811, which breaks the 0.765 pattern on every other stay. 16-19 Dec gives the same result (£671, 0.765). On 13-16 Dec Smoobu and PriceLabs agree within £1-2, so the 1 Dec 21:33Z push reached Airbnb. 3090701 has no `smoobu_price` in `prices.csv`; its Airbnb factor (0.765-0.766) also fits PriceLabs `price`.

**Comp sets: same ids as 18 Nov-1 Dec. None replaced; all 23 are active** (every comp was returned on at least one priced stay today; P13 1761224847419174970 only on 14-17 Dec at £226.67).

**Ratings and reviews** (listing pages, 2 Dec 07:22-07:23Z): **no change on any of the 26 pages.** Ours: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3). Comp medians: P13 **4.78** / **14** reviews; P20 **4.80** / **18**. Review gap vs comp median: 3090701 **-3**, 3064856 **-1**, P20 **-15**.

**P20 Airbnb capacity: still 6 guests (14th day).** Our page shows `personCapacity` 6 (2 Dec 07:23Z), while policy `listing_facts.P20.max_guests` says 4. It stays **confirm or revert** for Corentin; I propose nothing. Searches use 4 adults and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 1 Dec (Airbnb):**
- **P13:** 77 pairs, all within **±9.8%**. Comps mostly fell. 1436773605049626293 (free parking, garden) was -8.5% to -9.8% on every stay (e.g. £218.67 -> £198.67). 1599999559812004118 was -4.8% to -7.7% on 14-19 Dec. 1014671215040555613 rose +4.6% to +7.8% on 17-22 Dec.
- **P20:** 115 pairs. Two comps cut hard on 8-19 Dec: **790672189611831800** -13% to -24% (e.g. 14-17 Dec £261.67 -> £206.00) and **757342335233586120** -14% to -23% (£250 -> £194.33). Every other P20 comp moved within ±6%, except 789954794593691037 at +10.2% on 8-10 Dec. The P20 medians held: 14-18 Dec £287.50 -> £287.12; 14-17 Dec £281.00 both days.
- **Presence changes:** P13 1599999559812004118 was not returned on 7-10 Dec, and 1014671215040555613 not on 13-19 Dec or 31 Dec-2 Jan (booked or min stay). P20 944872208662374170 was not returned on 26-30 Dec, and 6488364 not on 3-6 Jan. 1684834789445533643 came back on 14-21 Jan, and 1516006875488990547 on 8-10 Dec.

**Rows written:** **1,759 rows** appended to `data/snapshots/2026-12-02/comps.csv` under `flock` on `.comps.csv.lock`. The file had already been copied forward and held 0 rows checked on 2 Dec. Breakdown: kept comps P13 231 (11 x 21 stays) and P20 204 (12 x 17); ours `P13:ours` 42 and `P20:ours` 17; wider 2-bed sample `P13:wide` 652 and `P20:wide` 613. A blank price with "NOT RETURNED" in `source` means the comp was not returned for that stay. `channel_checks.csv` was missing, so I copied it forward from 1 Dec and then appended **42 rows** (our Airbnb displayed prices) under `.channel_checks.csv.lock`. To find these rows, filter `source` on "comp-west", "checked 2026-12-02" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-12-02')` + `positioning.comp_summary`, filtered by stay, gives the same numbers as the tables:
- P13 15-18 Dec: n=6, median 232.50, P17, -14.6%.
- P13 16-19 Dec: n=5, median 234.67, P40, -9.9%.
- P13 14-17 Jan: n=8, median 217.00, P25, -9.1%.
- P20 14-18 Dec: n=8, median 287.12, P38, -13.6%.
- P20 26 Dec: n=1, median 411.00, P100, +48.2%.
- P20 10-13 Jan: n=12, median 269.33, P17, -16.7%.
- P20 14-17 Jan: n=11, median 281.00, P18, -18.3%.

## Comp tables (Airbnb all-in £/night, 4 adults, checked 2026-12-02 07:24-07:32Z)
- A blank cell means the comp was not returned for that stay (booked or min stay). "Not returned" for us means booked or blocked, or the min stay was not met.
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED. Cleaning is INCLUDED in every cell. Platform: Airbnb; check date: 2026-12-02.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 4 Dec-6 Dec | 8 Dec-10 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 7 Dec-9 Dec | 7 Dec-10 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 13 Dec-22 Dec | 14 Dec-19 Dec | 3 Jan-6 Jan | 3 Jan-8 Jan | 5 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 6 | 4.85 (13) | Garden view/balcony; Guest favourite; free cancellation |  |  |  |  |  |  |  | 226.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.85 (13) | Paid parking; Guest favourite; free cancellation |  |  |  |  |  |  | 198.67 | 198.67 | 211 | 234.67 |  |  |  |  |  |  | 213.6 | 235.67 | 229 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  | 216 | 410 |  | 216 | 198.67 | 198.67 | 198.67 | 198.67 | 202 |  | 210.33 | 228.5 |  |  |  | 186.8 | 198.67 | 184.8 | 198.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 214 | 194 | 214 | 225.33 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  | 233 |  |  | 234.5 | 214 |  |  |  |  |  |  |  |  |  |  |  |  | 178.2 | 195 | 201.67 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  |  |  |  |  |  | 151.67 |  |  |  |  |  |  |  |  |  | 135.67 | 127 | 135.67 | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.78 (18) | none listed |  | 202 |  |  | 202 | 177 |  |  | 190.33 | 208.67 | 230.33 | 227.33 | 250.5 | 223.33 | 239 |  |  | 208.67 | 188.4 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | Lift; skyline view |  |  |  |  |  |  |  |  | 444.67 | 450.67 | 456.67 |  |  |  |  |  |  | 419.33 | 408 | 419.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 250.5 |  |  | 242 | 237.67 | 230.33 | 246 | 254 |  |  |  |  |  |  |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  | 308.5 |  |  | 309 | 294 |  |  | 363.67 | 363.67 | 363.67 |  |  |  |  |  |  |  |  |  | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.71 (14) | Paid parking; garden |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 133 | 141.67 | 161.67 |
| **Comp median (n)** | | | 4.78 (14) | | - (0) | **233.00** (5) | **410.00** (1) | - (0) | **234.50** (5) | **214.00** (5) | **198.67** (3) | **198.67** (5) | **232.50** (6) | **234.67** (5) | **363.67** (3) | **218.83** (2) | **239.50** (2) | **223.33** (1) | **239.00** (1) | - (0) | **200.20** (2) | **208.67** (7) | **186.60** (8) | **203.67** (8) | **217.00** (8) |
| Wider 2-bed sample median (n) | | | | | 635.50 (3) | 258.00 (49) | 433.75 (10) | 318.75 (22) | 245.00 (35) | 237.67 (44) | 237.33 (44) | 219.00 (41) | 240.67 (47) | 240.67 (44) | 255.67 (35) | 262.67 (32) | 280.75 (14) | 287.33 (31) | 276.50 (21) | 253.89 (33) | 231.70 (44) | 214.00 (51) | 210.30 (42) | 219.00 (47) | 224.33 (49) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | not returned | not returned | not returned | not returned | not returned | **190.67** | **190.00** (strike £644 -> £570) | **198.67** (strike £675 -> £596) | **211.33** | **224.33** | **225.67** (strike £770 -> £677) | **251.00** | **225.00** | **247.50** | **175.44** (strike £1,832 -> £1,579) | **191.40** (strike £1,047 -> £957) | **199.00** | **164.00** (strike £894 -> £820) | **199.00** | **197.33** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | not returned | not returned | not returned | not returned | not returned | **197.67** (strike £672 -> £593) | **196.67** | **208.67** | **223.67** | **240.00** (strike £820 -> £720) | **241.33** (strike £825 -> £724) | **267.00** (strike £601 -> £534) | **241.00** (strike £824 -> £723) | **263.50** | **187.44** (strike £1,958 -> £1,687) | **202.40** (strike £1,107 -> £1,012) | **197.00** | **162.00** (strike £883 -> £810) | **197.00** | **195.00** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 4 Dec-6 Dec | 8 Dec-10 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 14 Dec-17 Dec | 14 Dec-19 Dec | 16 Dec-19 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 15 Dec-19 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 3 Jan-6 Jan | 5 Jan-8 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.91 (54) | Houseboat, marina view; Superhost; Guest favourite |  |  |  |  | 281 | 277.8 | 281 | 279 | 281 | 279 |  |  | 281 | 281 | 281 | 281 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation |  | 327.5 |  | 358 |  |  |  |  |  |  |  | 327.5 | 257.67 | 257.67 | 257.67 | 257.67 | 261.33 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  | 444.5 |  |  |  |  |  |  |  |  |  |  | 393.33 | 393.33 | 393.33 | 393.33 | 393.33 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.84 (58) | Lift; 2 bath |  |  |  |  |  |  |  |  |  |  |  | 396.75 | 300.67 | 297.67 | 287.67 | 289.67 | 289.67 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  | 382.67 | 378.6 | 382.67 | 380.25 | 382.67 | 380.25 |  | 380.25 | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  |  |  |  | 295.33 | 299.2 | 302 | 295.25 | 295.33 | 300.25 | 411 | 347 | 212 | 212 | 232 | 239.67 | 232 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 244.5 |  |  | 206 | 190 | 206 | 196.25 | 206 | 196.25 |  |  |  | 227 | 227 |  | 227 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  |  | 333.33 | 327.8 | 333.33 | 329.75 | 333.33 | 329.75 |  | 329.75 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  |  | 241.67 | 250.8 | 262.67 | 244.5 | 246.33 | 253.75 |  |  |  | 221.67 | 203 | 228 | 206 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  | 202 |  |  | 199.33 |  |  |  |  |  |  |  | 178.67 | 176.67 | 172.33 | 173.67 | 177.33 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 227 |  |  | 194.33 |  |  | 187.5 | 194.33 |  |  |  | 250 | 250 | 250 | 250 | 250 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | Balcony; Superhost; Guest favourite | 310 | 290 | 390 | 362.5 | 306 | 291.8 | 309 | 296 | 306 | 298.25 |  | 360 | 298.33 | 290 | 298.33 | 306.67 | 290 |
| **Comp median (n)** | | | 4.80 (18.0) | | **310.00** (1) | **267.25** (6) | **390.00** (1) | **360.25** (2) | **281.00** (9) | **291.80** (7) | **302.00** (7) | **287.12** (8) | **288.17** (8) | **298.25** (7) | **411.00** (1) | **353.50** (6) | **289.67** (10) | **269.33** (12) | **269.33** (12) | **281.00** (11) | **271.17** (12) |
| Wider 2-bed sample median (n) | | | | | 760.75 (12) | 360.00 (43) | 676.25 (22) | 556.00 (33) | 269.33 (51) | 280.70 (50) | 303.00 (52) | 259.50 (47) | 269.50 (52) | 291.12 (54) | 488.50 (18) | 422.38 (36) | 230.50 (50) | 234.17 (48) | 226.67 (48) | 243.00 (53) | 221.00 (45) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (3)** | | 6 | | | not returned | not returned | not returned | not returned | **257.00** (strike £880 -> £771) | **252.60** (strike £1,459 -> £1,263) | **283.33** | **248.00** | **263.67** | **265.50** | **609.00** (strike £690 -> £609) | not returned | **237.00** (strike £886 -> £711) | **230.67** (strike £836 -> £692) | **224.33** (strike £825 -> £673) | **229.67** (strike £847 -> £689) | **232.00** (strike £862 -> £696) |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight: the engine raised 3064856 about 6% on 3-16 Dec, so the twins are no longer identical
PriceLabs `price` on open nights, 1 Dec -> 2 Dec. There is no log entry since 29 Nov 21:25Z and the overrides are unchanged (calls 1-2), so this is the engine:

| Night | 3064856 | 3090701 | Twin gap (3090701 vs 3064856) today (1 Dec) |
|---|---|---|---|
| 13 Dec | 185 -> **197** (+6.5%) | 185 -> **187** (+1.1%) | **-5.1%** (0%) |
| 14 Dec | 182 -> **193** (+6.0%) | 182 -> **184** | **-4.7%** (0%) |
| 15 Dec | 178 -> **189** (+6.2%) | 178 -> **180** | **-4.8%** (0%) |
| 16 Dec | 182 -> **193** (+6.0%) | 182 -> **184** | **-4.7%** (0%) |
| 17-21 Dec | 239/249/256/245/247 (unchanged) | 219/229/235/224/226 (unchanged, ±£1) | -8.0% to -8.6% (same) |
| 3-30 Jan | 0 to ±1 | 0 to ±1 | +1.2% to +2.0% (same) |
| **31 Jan** (new in window) | 184 | 184 | **0% - identical** |

- **Twins on Airbnb (the cards, 07:26-07:28Z): not identical on any priced stay.** 13-16 Dec £572 vs £593 (+3.7%); 14-17 Dec £570 vs £590 (+3.5%); 15-18 Dec £596 vs £626 (+5.0%); January £597 vs £591 (1.0%). Yesterday they were identical on 8-10, 7-10, 13-16 and 14-17 Dec. The twin rule (`listing_facts.P13.twin_listings`) is now met on every open December night, by the engine. **The one exception is 31 Jan, which is identical in PriceLabs at 184/184** (Smoobu 3064856 shows 157; not checked on Airbnb).
- 3064856's `user_price` on 13-16 Dec stays 185/182/178/182; only `price` rose. Airbnb follows `price`, as noted above. Which factor raised 3064856 and not 3090701 is NOT CHECKED. Market P50 for 13-16 Dec is flat (214-222).

### 7-9 Dec: NOT SELLABLE today. 7-8 Dec are newly Blocked on both twins and 9 Dec is an orphan night
- **New since 1 Dec:** 7 and 8 Dec are **Blocked** on 3064856 and on 3090701; both were open yesterday. There is no `booked_date`, no new P13 row in `reservations.csv` (the 7-10 Dec Booking.com stay made 7 Nov is still `cancelled`), and no PriceLabs log entry. **The cause (Smoobu block, owner, or a booking not yet in Smoobu) is NOT CHECKED.** P13 is not in `intentional_blocks`. Because of this block, `kpi_pack` shows P13 `blocked_next_30` at 6.9%.
- **9 Dec** is open but `unbookable` 1: min 2 sits between the 8 Dec block and the 10-13 Dec Airbnb booking (made 15 Nov). PriceLabs is 156 / 149, down 15-19% from 184.
- **Comps (Airbnb, same stays):** 7-9 Dec median **234.50** (n=5); 7-10 Dec **214.00** (n=5); 8-10 Dec (Tue-Thu default) **233.00** (n=5). Both twins were not returned on all three.
- **Yesterday's +3% on 3090701 for 7-9 Dec is moot**, because the nights are not for sale. If 7-8 Dec reopen at today's PriceLabs price (estimate, factor 0.765): 3090701 ~£216.50/n (P40, -7.7%) and 3064856 ~£223.40/n (P40, -4.7%). Both would sit over the x0.85 line, so the evidence supports **hold (0%)**.

| Default stay | Ours | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| 4-6 Dec (Fri-Sun) | booked / blocked | none returned (0) | (3, 635.50) |
| 8-10 Dec (Tue-Thu) | blocked 8 Dec + 9 Dec unbookable | 233.00 (5) | (49, 258.00) |
| 1-3 Jan (30 days out) | booked / blocked | none returned (0) | (22, 318.75) |
| 31 Dec-2 Jan (yesterday's 30-day) | booked / blocked | 410.00 (1) | (10, 433.75) |

### 13-21 Dec: both twins hold (0%). **Yesterday's +3% (13-14 Dec) and +4% (15-18 Dec) on 3090701 are no longer supported; withdraw them**
| Stay | Ours 3090701 / 3064856 (1 Dec) | Comp median (n) | Pctl / vs median (3090701; 3064856) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d 63% vs 48%) |
|---|---|---|---|---|---|---|---|---|
| **13-16 Dec** | **190.67 / 197.67** (189.00 / 189.00) | 198.67 (3) | P0 -4.0%; P0 -0.5% | +12.9%; +17.1% | P5 / P11 (44, 237.33) | 183.7 / 193.0 vs 215.0 (35%) | 0.766 / 0.765 | raise +10% |
| **14-17 Dec** | **190.00 / 196.67** (188.33 / 188.33) | 198.67 (5) | P20 -4.4%; P20 -1.0% | +12.5%; +16.5% | P24 / P29 (41, 219.00) | 182.7 / 191.7 vs 217.7 (31%) | 0.766 / 0.765 | raise +10% |
| **15-18 Dec** | **198.67 / 208.67** (197.67 / 203.00) | 232.50 (**6**) | **P17 -14.6%**; P33 -10.3% | **+0.5%**; +5.6% | P17 / P23 (47, 240.67) | 194.3 / 207.0 vs 224.0 (33%) | 0.765 / 0.767 | raise +10% |
| **16-19 Dec** | **211.33 / 223.67** (210.67 / 221.00) | 234.67 (5) | P40 -9.9%; P40 -4.7% | +5.9%; +12.1% | P18 / P23 (44, 240.67) | 210.7 / 227.0 vs 232.3 (39%) | 0.766 / 0.765 | raise +10% |
| 14-19 Dec (5 n) | 191.40 / 202.40 (190.40 / 197.00) | 200.20 (2) | P50 -4.4%; P50 +1.1% | +12.5%; +18.9% | P9 / P18 (44, 231.70) | 199.2 / 212.6 vs 225.6 (36%) | 0.810 / 0.811 | raise +10% |
| 17-20 Dec | 224.33 / 240.00 (224.00 / 240.00) | 363.67 (3; skewed by the 2 lift/skyline comps) | P0; P33 | skewed | P9 / P20 (35, 255.67) | 227.7 / 248.0 vs 242.0 (47%) | 0.766 | raise +10% |
| 18-21 Dec | 225.67 / 241.33 (225.33 / 241.33) | 218.83 (2) | P50 +3.1%; P100 +10.3% | +21.3%; +29.7% | P9 / P22 (32, 262.67) | 229.3 / 250.0 vs 246.3 (51%) | 0.766 / 0.765 | raise +10% / +5% |
| 19-21 Dec (min 2) | 251.00 / 267.00 (same) | 239.50 (2) | P100 +4.8%; P100 +11.5% | +23.3%; +31.2% | P14 / P29 (14, 280.75) | 229.5 / 250.5 vs 248.5 (53%) | 0.767 / 0.766 | raise +5% |
| 19-22 Dec | 225.00 / 241.00 (same) | 223.33 (1) | n=1 | | P10 / P16 (31, 287.33) | 228.3 / 249.3 vs 249.3 (53%) | 0.766 | raise +5% |
| 20-22 Dec | 247.50 / 263.50 (same) | 239.00 (1) | n=1 | | P14 / P38 (21, 276.50) | 225.0 / 246.0 vs 248.5 (52%) | 0.767 / 0.766 | raise +5% |
| 13-22 Dec (9 n, weekly -15%) | 175.44 / 187.44 (174.78 / 183.56) | none (0) | n=0 | | P9 / P15 (33, 253.89) | 207.6 / 223.1 vs 232.2 (42%) | 0.765 | numbers only |

**What the evidence supports:**
- **3090701: hold (0%) on 13-21 Dec, range 0 to +2%. This withdraws yesterday's +3% on 13-14 Dec and +4% on 15-18 Dec.**
  - 13-14 Dec: the +3% was only there for the twin rule, which the engine has now met (Airbnb +3.5% to +3.7% apart). On price, 3090701 sits 12.5-12.9% over its rating line (n=3-5).
  - 15-18 Dec: 3090701 is now **on** its line (+0.5%, P17, -14.6%). Yesterday it was 3.6% under (P0, -18.1%). The change came from the comps, not from us: the median fell £241.33 -> £232.50 (1436773605049626293 -9.1%, 1599999559812004118 -7.7%), while 3090701 moved +0.5%. On 16-19 Dec it is 5.9% over the line.
  - For reference only (estimate): +4% now would put 15-18 Dec at about £204.50/n, -12% vs median and +3.5% over the line.
- **3064856: hold (0%).** It is 0.5-17% over its line on every stay with n of 3 or more.
- **19-22 Dec: hold both.** n=1-2, and both twins are at or above the few comps returned. Reyhan's 19-21 Dec min 2 (29 Nov) stays **confirm or revert**.
- **Position: about -15% vs comp median for both twins** (rating cap: 4.36 / 4.31 vs 4.78).
- **One-line reason:** the comps cut 5-10% overnight and the engine already broke the twin tie, so there is no longer a price case or a twin-rule case for raising 3090701.
- `recommend` now says +10% (lead +15 pts, up from +10 pts because the 7-8 Dec block counts as occupied in `pricelabs_occ_next_30_incl_blocks`). It ignores the rating cap, and part of the lead is the unexplained block. I do not follow it.

### January twins: hold (0%), about -15% vs median. Reyhan's -8% (2-31 Jan) stays confirm or revert
| Stay | Ours 3090701 / 3064856 (1 Dec) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` |
|---|---|---|---|---|---|---|---|---|
| **3-6 Jan** | 199.00 / 197.00 (199.00 / 197.00) | 208.67 (7) | P43 -4.6%; P29 -5.6% | +12.2%; +11.1% | P37 / P35 (51, 214.00) | 165.3 / 163.0 vs 198.7 (22%) | 0.901 / 0.902 | raise +10% |
| **3-8 Jan (5 n)** | 164.00 / 162.00 (164.00 / 162.20) | 186.60 (8) | P25 -12.1%; P25 -13.2% | +3.4%; +2.1% | P24 / P21 (42, 210.30) | 165.2 / 162.8 vs 199.0 (21%) | 0.811 | raise +10% |
| **5-8 Jan** | 199.00 / 197.00 (same) | 203.67 (8) | P50 -2.3%; P38 -3.3% | +15.0%; +13.8% | P40 / P34 (47, 219.00) | 165.3 / 163.0 vs 199.3 (20%) | 0.901 / 0.902 | raise +10% |
| **14-17 Jan** | 197.33 / 195.00 (same) | 217.00 (8) | P25 -9.1%; P25 -10.1% | +7.0%; +5.7% | P24 / P22 (49, 224.33) | 163.7 / 161.0 vs 200.0 (14%) | 0.900 / 0.901 | raise +10% |

- **One-line reason:** our Airbnb prices did not move (0 to -0.1%); the comp medians fell 2.4-3.6% on 3-8 Jan (14-17 Jan unchanged) (1436773605049626293 -9.1% to -9.8%); both twins are 2-15% over the rating line at 14-22% market occupancy. That supports no rise and no cut.
- The January twin gap is 1% on Airbnb (3090701 higher), so there is no twin-rule action. 31 Jan is identical in PriceLabs (above).

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb shows 6 guests)

**Open nights and overnight moves (PriceLabs `price`, no log entry, overrides unchanged):**
- **14-18 Dec** (5 n, min 3): 263/277/271/289/**354** = **£1,454**. On 1 Dec it was 281/290/315/316/329 = £1,531, so **-5.0%**: 14-17 Dec fell 4.5-14.0% and 18 Dec rose 7.6%. 14-17 Dec are now 12-15 days out, inside the occupancy-based "Aggressive" 0-15-day band (-20% at 30-40% occupancy, vs -10%/-15% at 16-30 days; call 6). That fits, but 16 Dec was already 15 days out yesterday, so which factor did it is NOT CHECKED. The last P20 booking was made 26 Nov (6 days ago), so booking recency is not active yet. `user_price` is 284/297/295/327/325.
- **26 Dec** (min 1, override +100%): **599** (1 Dec 582, +2.9%).
- **January** (-7%, min 3): -2.5% to +7.0% vs 1 Dec. 18-19 Jan rose 186/193 -> 199/201; 30 Jan fell 269 -> 228. **Min 180 is not binding on any night** (lowest January night 184 on 10 Jan; `kpi_pack` `at_min_share` 0.0).

Line = comp median x 0.85 (judgement; the tool gives x1.08). Market percentiles come from the Nearby Listings 1-3 BR compset (2 BR median 253).

| Stay | Ours 2 Dec (1 Dec) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d 80% vs 40%) |
|---|---|---|---|---|---|---|---|---|
| 4-6 Dec (Fri-Sun default) | booked | 310.00 (1) | comps only | | (12, 760.75) | | | |
| 8-10 Dec (Tue-Thu default) | booked | 267.25 (6) | comps only | | (43, 360.00) | | | |
| 1-3 Jan (30-day default) | booked | 360.25 (2) | comps only | | (33, 556.00) | | | |
| 14-17 Dec | 257.00 (strike £880 -> £771; 276.00) | 281.00 (9) | P44 / -8.5% | +7.6% | P41 (51, 269.33) | 270.3 vs 216.3 (32%) | 0.766 | raise +10% |
| **14-18 Dec (4 n)** | **248.00** (£992; 267.50 / £1,070) | 287.12 (**8**) | **P38 / -13.6%** | **+1.6%** | P38 (47, 259.50) | 275.0 vs 217.8 (32%) | 0.765 | raise +10% |
| **14-19 Dec (all 5 open nights)** | **252.60** (strike £1,459 -> £1,263; 264.40) | 291.80 (7) | **P29 / -13.4%** | **+1.8%** | P34 (50, 280.70) | 290.8 vs 219.6 (33%) | 0.765 | raise +10% |
| 15-18 Dec | 263.67 (285.00) | 288.17 (8) | P38 / -8.5% | +7.6% | P44 (52, 269.50) | 279.0 vs 219.0 (32%) | 0.766 | raise +10% |
| 15-19 Dec | 265.50 (276.75) | 298.25 (7) | P29 / -11.0% | +4.7% | P41 (54, 291.12) | 297.8 vs 221.0 (33%) | 0.766 | raise +10% |
| 16-19 Dec | 283.33 (295.00) | 302.00 (7) | P43 / -6.2% | +10.4% | P38 (52, 303.00) | 304.7 vs 222.7 (33%) | 0.766 | raise +10% |
| **26 Dec (1 n)** | **609.00** (strike £690 -> £609; 596.00) | **411.00 (1)** | **P100 / +48.2%** | +74.3% | **P56** (18, 488.50) | **599** vs P50 251, P75 317, **P90 431** (40%) | 0.766 | raise +5% |
| 26-30 Dec (context) | 27 Dec booked | 353.50 (6) | comps only | | (36, 422.38) | | | |
| **3-6 Jan** | **237.00** (strike £886 -> £711; 240.00) | 289.67 (10) | **P20 / -18.2%** | **-3.7%** | P54 (50, 230.50) | 207.7 vs 196.3 (22%) | 0.900 | raise +10% |
| **5-8 Jan** | **230.67** (strike £836 -> £692; 235.33) | 269.33 (**12**) | P33 / -14.4% | +0.8% | P44 (48, 234.17) | 200.7 vs 192.0 (17%) | 0.900 | raise +10% |
| **10-13 Jan** | **224.33** (strike £825 -> £673; 224.33) | 269.33 (**12**) | **P17 / -16.7%** | **-2.0%** | P40 (48, 226.67) | 193.7 vs 190.3 (14%) | 0.900 | raise +10% |
| **14-17 Jan** | **229.67** (strike £847 -> £689; 230.67) | 281.00 (11) | **P18 / -18.3%** | **-3.8%** | P42 (53, 243.00) | 199.3 vs 195.0 (16%) | 0.901 | raise +10% |
| **18-21 Jan** | **232.00** (strike £862 -> £696; 225.00) | 271.17 (**12**) | P25 / -14.4% | +0.7% | P58 (45, 221.00) | 202.0 vs 192.7 (15%) | 0.901 | raise +10% |

### 14-18 Dec: supported **about +5% on 14-17 Dec (range +3% to +8%)**, 18 Dec hold. Yesterday's position (-5% to -10% vs median) still holds; the engine pushed us below it
- **Today:** Airbnb 14-18 Dec **£992 (£248.00/n), P38, -13.6%** (n=8). On 1 Dec it was £1,070, -7.0%. 14-19 Dec is P29 -13.4%. Both sit on the x0.85 line (+1.6% / +1.8%). The 3-night stays are P29-P44, -6.2% to -11.0%.
- **Comps:** two cheaper comps cut 21-24% (790672189611831800 £261.67 -> £206.00; 757342335233586120 £250.00 -> £194.33). The median held (£287.50 -> £287.12), and every other comp moved within ±6%.
- **Estimate (factor 0.765):** +5% on 14-17 Dec (263/277/271/289 -> about 276/291/285/303) gives Airbnb 14-18 Dec about **£258/n, -10% vs median, about P38**. 18 Dec (354, +7.6% overnight) stays as is.
- **One-line reason:** with 3 reviews the x0.85 line is our floor, not our target. We reached it purely through the engine's cut while the median held, and the +40-pt occupancy lead does not argue for sitting there. The two comps that cut set the lower end of the range (+3%).
- This would be a new PriceLabs override (+5%, replacing today's 0% on 14-17 Dec). It is not a Reyhan conflict, and it removes a PriceLabs cut, in line with Corentin's direction.

### 26 Dec (Reyhan +100%, min 1; now £599): hold on Airbnb, no rise. The +100% stays confirm or revert
- Airbnb **£609** (strike £690), +2.2% overnight. Room equivalent is about **£459** (599 x 0.766), just above market **P90 431**. PriceLabs 599 is +39% over P90.
- **Like-for-like:** the only kept comp returned is 1684834789445533643 (lift/balcony, 12th-floor skyline, 4.45 from 20), now **£411** (was £437, -5.9%). We are **+48.2%** (P100, n=1). Wider set: **P56** of 18 one-night 2-beds (median £488.50).
- **Booking.com:** at the +15% markup it would be about 599 x 1.15 = **£689** room. This is computed from policy and **NOT CHECKED** live (WAF).
- **Supported: 0% on Airbnb (range -10% to 0%); no rise.** One-line reason: one night, n=1 like-for-like (which fell 5.9%), already at P90 of the market and P56 of the wider 1-night sample.

### January: still under or on the judgement line on 3-21 Jan. Supported: **about +5% on 1-31 Jan (range +3% to +8%)**, the same as yesterday
- **Today:** P17-P33 (n=10-12), **-14.4% to -18.3%** vs median. On the x0.85 line: 3-6 Jan -3.7%, 5-8 Jan +0.8%, 10-13 Jan -2.0%, 14-17 Jan -3.8%, 18-21 Jan +0.7%.
- **Overnight:** our Airbnb prices moved -2.0% to +3.1%. Comps moved within ±4%, except that the 3-6 Jan median rose to £289.67 because 6488364 was not returned.
- **Market:** PriceLabs 194-208 is within 2-6% of market P50 (190-196) at 14-22% market occupancy. With a +40-pt lead the comps do not support sitting at P50 of the market.
- **Min 180 is not binding today.** Restoring min 200 would lift only 10/11/13/14/18 Jan (184/197/197/191/199 -> 200; +£37 over 5 nights in PriceLabs). Taking January back from -7% to -5% (+2.2%) does most of the work. Together with a small base step, that is about +5% on the January average. Estimate: about 3-4% under the median on Airbnb, i.e. back over the line.
- **One-line reason:** with 3 reviews we should sit just under the comp median, at about the 0.85 line. On 3-6, 10-13 and 14-17 Jan we are 2-4% below even that line, after two Reyhan edits (29 Nov -5% -> -7%; 30 Nov min 200 -> 180) and no comp move larger than ±4%.
- Both edits are Reyhan's and not settled by policy, so they go to Corentin as **confirm or revert**, not as new proposals. Both are PriceLabs discounts, against Corentin's direction.

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P02 Ladbroke Grove, P03 Bayswater
Blocked on purpose (policy `intentional_blocks`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu: there are no rows in `listings.csv` or `prices.csv` for 2 Dec. Our price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge, 2 Dec 07:25:44Z; not retried or bypassed). This covers Booking.com comps, our Booking.com prices (including the computed ~£689 Standard on P20 26 Dec), P20's Booking.com capacity, and whether the twins differ on Booking.com.
2. **P13 7-8 Dec block on both twins:** the cause is NOT CHECKED. There is no reservation, log or `booked_date`. If it is a booking, it is missing from Smoobu's reservation pull; if it is a block, it is not in `intentional_blocks`.
3. **Which PriceLabs factor** raised 3064856 by about 6% on 3-16 Dec while 3090701 moved +1%, and which one cut P20 14-17 Dec by 4.5-14%: NOT CHECKED. Also NOT CHECKED: why `user_price` diverges from `price` (P13 13-16 Dec, P20 Dec/Jan).
4. P13 31 Jan: twins are identical in PriceLabs (184/184); Airbnb was not checked for 31 Jan. Smoobu shows 157 on 3064856, so the PriceLabs-vs-Smoobu mismatch is a sync item for the PriceLabs section.
5. 3090701 has no `smoobu_price` in `prices.csv` (PriceLabs `price` used). Its Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
6. Airbnb factors (0.765-0.767 / 0.810-0.811 / 0.900-0.902) and strikethroughs are inferred from prices; the rule behind them is NOT CHECKED. Post-move prices above are estimates using these factors.
7. P20 Airbnb capacity is 6 vs policy 4 (14th day). Who changed it is NOT CHECKED.
8. **Thin comp coverage:** P13 n=0-3 on 4-6 Dec, 1-3 Jan, 31 Dec-2 Jan, 13-16, 17-20 (skewed), 18-21, 19-21, 19-22, 20-22, 13-22 and 14-19 Dec. P20 n=1-2 on 4-6 Dec, 26 Dec, 31 Dec-2 Jan and 1-3 Jan. Only unsold comps can be priced, which biases peak medians.
9. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
10. **Process:** PriceLabs calls 1-2 (user logs and P13 overrides) were sent in one message, against the one-at-a-time rule. Both were read-only GETs and both returned 200.
