# Competitor positioning: WEST + HERTS (D = 2026-12-03)

Batch: P02, P03, P10, P13, P16, P18, P19 and P20 Waterford Court.

**Sources.** I read `data/policy.json` first. Everything here was read-only. PriceLabs: **4 read calls, strictly one per message**, all returned 200:
1. `get_user_logs` (listing, 1-3 Dec) for 3064856, 3090701 and 3547481: **26 entries, all Reyhan, 2 Dec** (12:53-12:54Z, then 19:03-20:43Z). Details are under P13 and P20 below. Who changed the P13 base: **Reyhan, 2 Dec 19:05:39Z, 250 -> 270, on 3064856 and copied to 3090701** (source "reviewPrices").
2. `get_listing_date_overrides` 3064856 (3 Dec-28 Feb): 10-12 Dec **+4%** (min 3); 13-18 Dec **+3% (min 2)**; 19-21 Dec **+5% (min 2)**; 2-31 Jan **-2%** (was -8%) (min 3); 1-28 Feb -2%. Unchanged: 3-6 Dec -3%; 7 Dec -5% min 3; 8-9 Dec min 2; 22-26 Dec -2%; 27 Dec-1 Jan -3% min 4-7. 3090701 copies these from its parent (logs).
3. `get_neighbourhood_data` (detail, future prices + occupancy) 3547481: 2 BR median **253** (n=147, unchanged).
4. `get_neighbourhood_data` (detail) 3064856: 2 BR median **214** (n=113; 2 Dec 216).

**OTAs:**
- **Airbnb:** I fetched 26 listing pages at **2026-12-03 07:21:56-07:22:38Z** (all HTTP 200). Searches ran **07:22:51-07:30:59Z** with plain `curl`, using the same scripts, search boxes, comp ids and 4-adult search parameter as 18 Nov-2 Dec. Default stays today: **4-6 Dec** (Fri-Sun), **8-10 Dec** (Tue-Thu) and **2-4 Jan** (30 days out). New today: **9-10 Dec** (the P13 orphan), **13-15 Dec** (P13 is now min 2) and **17-19 Dec** (P20 is now min 2). Dropped: 7-9 and 7-10 Dec (P13 7-8 Dec still blocked), and 31 Dec-2 Jan and 1-3 Jan.
- **Booking.com: NOT CHECKED.** One plain search (Shepherd's Bush, 15-18 Dec) at 07:24:06Z returned the AWS WAF challenge (HTTP 202, `awsWafCookieDomainList`). I did not retry or bypass it.

**Method** (unchanged): price = Airbnb all-in total / nights, after any offer shown. It **includes the £150 cleaning** plus any Airbnb guest fee; taxes are not shown separately. Line = comp median x (1 + `quality_premium`). For the twins, `quality_premium(4.36, 4.78)` and `quality_premium(4.31, 4.78)` both give **-0.15** (the cap). For P20 the tool gives +0.08 (5.0 vs 4.80), but I keep a judgement line of x0.85 because 3 reviews prove nothing. `recommend` inputs: P13 occupancy 67% vs market 49%; P20 80% vs 41% (kpi_pack `pricelabs_occ_next_30_incl_blocks` / `market_occ_30`). Airbnb factor = (Airbnb total - £150) / sum of PriceLabs `price`: **0.765-0.767** at 28 days or less, **0.810-0.811** on 5-night stays, **0.900-0.901** beyond 28 days. These are the same as yesterday. **Airbnb still follows today's PriceLabs `price`** (pushed 2 Dec 20:45Z), so the base rise has reached Airbnb.

**Comp sets: same ids as 18 Nov-2 Dec. None replaced; all 23 are active** (every comp was returned on at least one priced stay today; P13 1761224847419174970 only on 14-17 Dec at £226.67).

**Ratings and reviews** (listing pages, 3 Dec 07:21-07:22Z): one change. 1761224847419174970 went from 4.85 (13) to **4.86 (14)**. Ours are unchanged: 3090701 4.36 (11), 3064856 4.31 (13), P20 5.0 (3). Comp medians: P13 **4.78** / **14** reviews; P20 **4.80** / **18**. Review gap vs comp median: 3090701 **-3**, 3064856 **-1**, P20 **-15**.

**P20 Airbnb capacity: still 6 (15th day).** Our page shows `personCapacity` 6 (3 Dec 07:22Z), while policy `listing_facts.P20.max_guests` says 4. It stays **confirm or revert** for Corentin; I propose nothing. Searches use the 4-adult parameter and the comps sleep 4-5, so the numbers are unaffected. Booking.com capacity: NOT CHECKED (WAF).

**Same comps vs 2 Dec (Airbnb):**
- **P13:** 60 pairs, all within **±8.2%** (the largest is 1411449348357673454 on 8-10 Dec, £233.00 -> £214.00). 1599999559812004118 and 1014671215040555613 fell 4-6% on 15-20 Dec. **Ours rose +4.6% to +17.6% on every December stay and +10.6% to +12.2% in January** (the base rise plus Reyhan's overrides).
- **P20:** 112 pairs, all within **±5.2%**. Ours rose +0.3% to +4.2%.
- **Presence changes:** P13 1436773605049626293 (the cheapest comp, free parking) was **not returned on any 13-21 Dec stay** (booked or min stay). That is why the 15-18 Dec median rose (£232.50 -> £254.00). P20 790672189611831800 was not returned on 14-19, 15-19 and 16-19 Dec; 789954794593691037 not on 8-10 Dec; and 1684834789445533643 not on 26-30 Dec. 944872208662374170 came back on 26-30 Dec.

**Rows written:** **1,793 rows** appended to `data/snapshots/2026-12-03/comps.csv` under `flock` on `.comps.csv.lock`. The file had already been copied forward from 2 Dec (47,740 lines) with no 3 Dec rows. Breakdown: kept comps P13 220 (11 x 20 stays) and P20 204 (12 x 17); ours `P13:ours` 40 and `P20:ours` 17; wider 2-bed sample `P13:wide` 652 and `P20:wide` 660. A blank price with "NOT RETURNED" in `source` means the comp was not returned for that stay. I also appended **45 rows** (our Airbnb displayed prices) to `channel_checks.csv` under `.channel_checks.csv.lock`; the file already existed for 3 Dec. To find these rows, filter `source` on "comp-west", "checked 2026-12-03" and "stay <ci> to <co>". No reservation guest counts are written; "adults 4" is the search parameter.

**Recompute check:** `snapshot.load('2026-12-03')` + `positioning.comp_summary`, filtered by stay, gives the same numbers as the tables:
- P13 13-16 Dec: n=2, median 214.50, P50, -0.2%.
- P13 15-18 Dec: n=5, median 254.00, P40, -15.6%.
- P13 14-17 Jan: n=8, median 217.00, P50, +0.6%.
- P20 14-18 Dec: n=8, median 287.12, P38, -12.1%.
- P20 26 Dec: n=1, median 411.00, P100, +52.8%.
- P20 10-13 Jan: n=12, median 269.33, P25, -15.0%.
- P20 14-17 Jan: n=11, median 281.00, P18, -14.9%.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-03 07:23-07:31Z)
- A blank cell means the comp was not returned for that stay (booked or min stay). "Not returned" for us means booked or blocked, or the min stay was not met.
- Strikethroughs are Airbnb's own display; their cause is NOT CHECKED. Cleaning is INCLUDED in every cell. Platform: Airbnb; check date: 2026-12-03.

#### P13
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 4 Dec-6 Dec | 8 Dec-10 Dec | 2 Jan-4 Jan | 9 Dec-10 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 19 Dec-22 Dec | 20 Dec-22 Dec | 13 Dec-15 Dec | 13 Dec-22 Dec | 14 Dec-19 Dec | 3 Jan-6 Jan | 3 Jan-8 Jan | 5 Jan-8 Jan | 14 Jan-17 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1761224847419174970](https://www.airbnb.co.uk/rooms/1761224847419174970) | 0.12 | 6 | 4.86 (14) | Garden view/balcony; Guest favourite; free cancellation |  |  |  |  |  | 226.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.85 (13) | Paid parking; Guest favourite; free cancellation |  |  |  |  | 198.67 | 198.67 | 198.67 | 224.67 |  |  |  |  |  | 207 |  | 207.6 | 235.67 | 229 | 235.67 | 235.67 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.85 (13) | Free parking; garden; free cancellation |  | 216 | 248.5 |  |  |  |  | 203.67 |  |  |  |  |  |  |  |  | 198.67 | 184.8 | 198.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4.27 (11) | Private back garden |  |  | 276 |  |  |  |  |  |  |  |  |  |  |  |  |  | 214 | 194 | 214 | 225.33 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (53) | Superhost; 2 bath |  | 214 |  | 265 |  |  |  |  |  |  |  |  |  |  |  |  |  | 178.4 | 194.33 | 202.67 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | Garden |  |  | 161 |  |  | 151.67 |  |  |  |  |  |  |  |  |  |  | 135.67 | 127 | 135.67 | 154.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.78 (18) | none listed |  | 202 | 246.5 |  |  |  | 178.33 | 195.67 | 219.67 | 229 | 254 | 228.33 | 243.5 |  |  |  | 208.67 | 188.4 | 208.67 | 208.67 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | Lift; skyline view |  |  |  |  |  |  | 444.67 | 450.67 | 456.67 |  |  |  |  |  |  |  | 419.33 | 408 | 419.33 | 430.33 |
| [1016465248942791796](https://www.airbnb.co.uk/rooms/1016465248942791796) | 0.9 | 5 | 4.61 (82) | Paid parking |  | 250.5 |  |  | 230.33 | 246 | 254 |  |  |  |  |  |  | 234.5 |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | Lift/paid parking/balcony/panoramic view; Guest favourite; free cancellation |  | 308.5 |  |  |  |  | 363.67 | 363.67 | 363.67 |  |  |  |  |  |  |  |  |  |  | 316.67 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.71 (14) | Paid parking; garden |  |  | 167.5 |  |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 133 | 141.67 | 161.67 |
| **Comp median (n)** | | | 4.78 (14) | | - (0) | **216.00** (5) | **246.50** (5) | **265.00** (1) | **214.50** (2) | **212.67** (4) | **254.00** (5) | **224.67** (5) | **363.67** (3) | **229.00** (1) | **254.00** (1) | **228.33** (1) | **243.50** (1) | **220.75** (2) | - (0) | **207.60** (1) | **208.67** (7) | **186.60** (8) | **203.67** (8) | **217.00** (8) |
| Wider 2-bed sample median (n) | | | | | 645.00 (2) | 245.50 (48) | 248.50 (39) | 311.00 (19) | 231.33 (44) | 220.67 (48) | 228.00 (47) | 240.67 (43) | 255.33 (33) | 263.00 (29) | 294.25 (14) | 279.83 (28) | 278.75 (22) | 255.00 (37) | 234.50 (34) | 226.50 (38) | 216.00 (53) | 202.00 (50) | 219.00 (47) | 219.17 (56) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.36 (11)** | | 6 | | | not returned | not returned | not returned | not returned | **214.00** | **212.33** (strike £723 -> £637) | **214.33** | **230.33** (strike £787 -> £691) | **249.33** (strike £853 -> £748) | **263.00** | **290.50** | **264.67** | **287.00** | **241.00** | **202.89** (strike £2,121 -> £1,826) | **213.20** (strike £1,167 -> £1,066) | **221.33** | **183.60** (strike £1,004 -> £918) | **220.33** | **218.33** |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.31 (13)** | | 6 | | | not returned | not returned | not returned | not returned | **217.67** (strike £742 -> £653) | **216.33** (strike £736 -> £649) | **218.33** (strike £744 -> £655) | **235.33** (strike £804 -> £706) | **255.33** (strike £875 -> £766) | **270.33** | **298.00** (strike £675 -> £596) | **272.33** (strike £934 -> £817) | **295.00** (strike £667 -> £590) | **244.50** (strike £549 -> £489) | **208.33** (strike £2,179 -> £1,875) | **217.80** (strike £1,194 -> £1,089) | **219.33** | **181.80** (strike £993 -> £909) | **218.00** | **216.67** |

#### P20
| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 4 Dec-6 Dec | 8 Dec-10 Dec | 2 Jan-4 Jan | 14 Dec-17 Dec | 14 Dec-19 Dec | 16 Dec-19 Dec | 14 Dec-18 Dec | 15 Dec-18 Dec | 15 Dec-19 Dec | 17 Dec-19 Dec | 26 Dec-27 Dec | 26 Dec-30 Dec | 3 Jan-6 Jan | 5 Jan-8 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.91 (54) | Houseboat, marina view; Superhost; Guest favourite |  |  |  | 281 | 277.8 | 281 | 279 | 281 | 279 |  |  | 282.75 | 281 | 281 | 281 | 281 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.87 (23) | Terrace; free parking; Guest favourite; free cancellation |  | 311 | 324.5 |  |  |  |  |  |  |  |  | 335.25 | 257.67 | 257.67 | 257.67 | 257.67 | 259.67 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking |  |  |  |  |  |  |  |  |  |  |  |  | 393.33 | 393.33 | 393.33 | 393.33 | 393.33 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.84 (58) | Lift; 2 bath |  |  |  |  |  |  |  |  |  |  |  | 417.25 | 298 | 289.33 | 281 | 290 | 290.67 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 382.67 | 378.6 | 382.67 | 380.25 | 382.67 | 380.25 |  |  | 380.25 | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.56 | 4 | 4.45 (20) | Lift/balcony; 12th-floor skyline |  |  |  | 295.33 | 299.2 | 302 | 295.25 | 295.33 | 300.25 | 305.5 | 411 |  | 212 | 212 | 232 | 239.67 | 232 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | Paid parking |  | 244.5 |  | 206 |  |  | 196.25 | 206 |  |  |  |  |  | 227 | 227 |  | 227 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony |  |  |  | 333.33 | 327.8 | 333.33 | 329.75 | 333.33 | 329.75 |  |  | 329.75 | 333.33 | 333.33 | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.53 (17) | Lift/paid parking/balcony |  |  |  | 241 | 252.6 | 263.67 | 244.75 | 245.67 | 255.25 |  |  |  |  | 214.33 | 201 | 219 | 206 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.76 (17) | Lift/Thames view; Superhost; free cancellation |  | 193 | 223.5 | 191.67 |  |  |  |  |  |  |  |  | 176.67 | 173.33 | 170 | 173.33 | 174 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.85 (13) | Paid parking; townhouse |  | 227 | 264 | 194.33 |  |  | 187.5 | 194.33 |  |  |  |  | 250 | 250 | 250 | 250 | 250 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | Balcony; Superhost; Guest favourite | 310 | 290 | 335 | 306 | 291.8 | 309 | 296 | 306 | 298.25 | 330.5 |  | 360 | 298.33 | 290 | 298.33 | 306.67 | 290 |
| **Comp median (n)** | | | 4.80 (18.0) | | **310.00** (1) | **244.50** (5) | **294.25** (4) | **281.00** (9) | **295.50** (6) | **305.50** (6) | **287.12** (8) | **288.17** (8) | **299.25** (6) | **318.00** (2) | **411.00** (1) | **347.62** (6) | **289.50** (10) | **269.33** (12) | **269.33** (12) | **281.00** (11) | **270.33** (12) |
| Wider 2-bed sample median (n) | | | | | 760.75 (12) | 299.00 (45) | 335.00 (39) | 260.00 (55) | 297.20 (53) | 302.00 (55) | 259.50 (51) | 267.00 (50) | 298.25 (55) | 330.50 (41) | 405.50 (16) | 391.00 (34) | 245.33 (53) | 233.67 (53) | 229.00 (55) | 244.67 (57) | 224.00 (48) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (3)** | | 6 | | | not returned | not returned | not returned | **257.67** | **259.20** (strike £1,498 -> £1,296) | **292.67** (strike £1,006 -> £878) | **252.25** (strike £1,160 -> £1,009) | **267.33** | **272.25** | **336.50** | **628.00** | not returned | **247.00** (strike £883 -> £741) | **238.33** (strike £833 -> £715) | **229.00** (strike £824 -> £687) | **239.00** (strike £844 -> £717) | **241.33** (strike £859 -> £724) |

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

### What moved overnight: Reyhan raised the base (250 -> 270) and re-set the overrides (2 Dec 12:53-20:43Z)
Sequence on 3064856, copied to 3090701 by the parent link (`get_user_logs`):
- 12:53Z: 13-18 Dec -2% (min 3); 19-21 Dec -2% (min 2).
- 19:03-19:04Z: 10-18 Dec 0%, then **+4%** (min 3); 19-21 Dec +2%, then **+5%** (min 2); 2-31 Jan **-8% -> -2%**; Feb -2%.
- 19:05Z: **base 250 -> 270**.
- 20:43Z: **13-18 Dec +3%, min 3 -> 2**. Net result: 10-12 Dec +4% (booked or blocked nights), 13-18 Dec +3%, 19-21 Dec +5%.

PriceLabs `price` on open nights, 2 Dec -> 3 Dec:

| Nights | 3064856 | 3090701 |
|---|---|---|
| 9 Dec | 156 -> **170** (+9.0%) | 149 -> **166** (+11.4%) |
| 13-16 Dec | +13.0% to +13.7% (224/219/214/218) | +15.8% to +17.1% (219/214/209/213) |
| 17 Dec | 239 -> 227 (**-5.0%**) | 219 -> 222 (+1.4%) |
| 18-21 Dec | +12.9% to +16.7% (281/297/286/288) | +18.8% to +23.2% (272/287/276/278) |
| 3-30 Jan | **+13.3% to +18.8%** (average +14.5%) | +12.7% to +19.2% (average +14.3%) |
| 31 Jan | 184 -> 181 | 184 -> 183 (**no longer identical**) |

- **This is bigger than "+9-11%".** On open nights it is +13-23% in December and +13-19% in January: the base +8% times the January override moving -8% -> -2% (+6.5%), plus the December overrides. The ~9-11% figure fits the booked or blocked nights (e.g. 4 Dec 207 -> 228). On Airbnb (cleaning dilutes it), ours rose **+4.6% to +17.6% on December stays and +10.6% to +12.2% in January.**
- PriceLabs' own `recommended_base` is **245 / 242** (listings.csv), so 270 is 10-12% above it.
- **Twins:** in PriceLabs, 3090701 is 2-3% under 3064856 on 13-21 Dec and 1% over in January. On Airbnb: 13-16 Dec £214.00 vs £217.67 (-1.7%); 15-18 Dec -1.8%; 18-21 Dec -2.7%; January +0.6% to +1.0%. They are not identical on any priced stay, and 31 Jan is no longer identical either. The twin rule is met, so there is no twin action.
- Yesterday this section said "hold, withdraw +3%/+4%". Reyhan's edits go the other way. They are not settled by policy, so they go to Corentin as **confirm or revert** (below), not as new proposals.

### Default stays
| Default stay | Ours | Comp median (n) | Wider (n, median) |
|---|---|---|---|
| 4-6 Dec (Fri-Sun) | booked (3064856) / blocked twin | none returned (0) | (2, 645.00) |
| 8-10 Dec (Tue-Thu) | 8 Dec blocked + 9 Dec unbookable | 216.00 (5) | (48, 245.50) |
| 2-4 Jan (30 days out) | 2 Jan booked / blocked twin; 3 Jan min 3 | 246.50 (5) | (39, 248.50) |

### 9 Dec orphan: the price is fine; the blocker is min stay and the 7-8 Dec block
- 7-8 Dec are **still Blocked on both twins** (no reservation, no log entry; cause NOT CHECKED, day 2). 9 Dec stays `unbookable` 1: there is an **override of min 2 on 8-9 Dec (Reyhan, 29 Nov)**, and the night sits between the block and the 10-13 Dec Airbnb booking. PriceLabs is now **170 / 166** (was 156 / 149).
- **Comps, 9-10 Dec (1 night):** like-for-like n=1, 1411449348357673454 (Superhost, 2 bath) at **£265**. Wider 1-night 2-bed sample: **n=19, median £311** (range £211-£496).
- **Estimate** (factor 0.766 + £150 cleaning) if 9 Dec were sellable for 1 night: **£277 (3090701) / £280 (3064856)**. That is +4.6% / +5.7% vs the one comp, and **P26 of the wider sample (-11% vs its median)**. Market P50 for 9 Dec is 214 (32% market occupancy).
- **Supported: price hold (0%).** One-line reason: the base rise already lifted 9 Dec +9-11% to about P26 of the wider 1-night set. The night only sells if the min 2 drops to 1 or 8 Dec reopens. Both are with Corentin: the min 2 is **Reyhan's 29 Nov edit (confirm or revert)**, and the block cause is NOT CHECKED.

### 13-21 Dec: 13-17 Dec at the comp median (hold); 18-21 Dec above the few comps (the +5% is not supported)
| Stay | Ours 3090701 / 3064856 (2 Dec) | Comp median (n) | Pctl / vs median (3090701; 3064856) | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d 67% vs 49%) |
|---|---|---|---|---|---|---|---|---|
| **13-15 Dec** (new, min 2) | 241.00 / 244.50 (not sellable at min 3) | 220.75 (2) | P100 +9.2%; P100 +10.8% | +28.4%; +30.3% | P30 / P38 (37, 255.00) | 216.5 / 221.5 vs 211.5 (38%) | 0.767 / 0.765 | raise +5% |
| **13-16 Dec** | **214.00 / 217.67** (190.67 / 197.67) | 214.50 (2) | P50 -0.2%; P50 +1.5% | +17.4%; +19.4% | P25 / P27 (44, 231.33) | 214.0 / 219.0 vs 212.7 (36%) | 0.766 | raise +10% |
| **14-17 Dec** | **212.33 / 216.33** (190.00 / 196.67) | 212.67 (4) | P50 -0.2%; P50 +1.7% | +17.5%; +19.7% | P29 / P38 (48, 220.67) | 212.0 / 217.0 vs 216.0 (32%) | 0.766 / 0.767 | raise +10% |
| **15-18 Dec** | **214.33 / 218.33** (198.67 / 208.67) | 254.00 (5; 2 lift/skyline comps at £364/£445) | P40 -15.6%; P40 -14.0% | -0.7%; +1.1% | P28 / P34 (47, 228.00) | 214.7 / 219.7 vs 222.0 (34%) | 0.766 | raise +10% |
| **16-19 Dec** | **230.33 / 235.33** (211.33 / 223.67) | 224.67 (5) | P60 +2.5%; P60 +4.7% | +20.6%; +23.2% | P33 / P40 (43, 240.67) | 235.7 / 242.0 vs 230.3 (40%) | 0.765 / 0.766 | raise +10% |
| 14-19 Dec (5 n) | 213.20 / 217.80 (191.40 / 202.40) | 207.60 (1) | n=1 | | P21 / P26 (38, 226.50) | 226.0 / 231.8 vs 223.6 (37%) | 0.811 / 0.810 | |
| 17-20 Dec | 249.33 / 255.33 (224.33 / 240.00) | 363.67 (3; skewed by the 2 lift/skyline comps) | P33; P33 | skewed | P42 / P48 (33, 255.33) | 260.3 / 268.3 vs 240.0 (48%) | 0.766 / 0.765 | raise +10% |
| **18-21 Dec** | **263.00 / 270.33** (225.67 / 241.33) | 229.00 (1) | P100 +14.8%; P100 +18.0% | +35.1%; +38.9% | P48 / P52 (29, 263.00) | 278.3 / 288.0 vs 245.0 (53%) | 0.765 | raise +5% |
| 19-21 Dec (min 2) | 290.50 / 298.00 (251.00 / 267.00) | 254.00 (1) | P100 +14.4%; P100 +17.3% | | P43 / P50 (14, 294.25) | 281.5 / 291.5 vs 247.5 (55%) | 0.766 / 0.765 | raise +5% |
| 19-22 Dec | 264.67 / 272.33 (225.00 / 241.00) | 228.33 (1) | P100 +15.9%; P100 +19.3% | | P39 / P46 (28, 279.83) | 280.3 / 290.3 vs 248.7 (55%) | 0.766 | raise +5% |
| 20-22 Dec | 287.00 / 295.00 (247.50 / 263.50) | 243.50 (1) | P100 +17.9%; P100 +21.1% | | P59 / P64 (22, 278.75) | 277.0 / 287.0 vs 248.0 (54%) | 0.765 / 0.767 | raise +5% |
| 13-22 Dec (9 n, weekly -15%) | 202.89 / 208.33 (175.44 / 187.44) | none (0) | n=0 | | P26 / P35 (34, 234.50) | 243.3 / 250.4 vs 230.6 (44%) | 0.765 | numbers only |

The only like-for-like comp left on 18-22 Dec is 1014671215040555613 (4.78, 18 reviews, no listed extras). 1436773605049626293 was not returned on any 13-21 Dec stay today.

**What the evidence supports:**
- **13-17 Dec: hold (0%), range -5% to 0%. About 0% vs comp median, no further rise.** Both twins now sit **at the median** (P50, -0.2% to +1.7%, n=2-5) and **17-20% over the rating line**. They are P25-P40 of the wider set and within ±3% of market P50 at 32-38% market occupancy. The +18-pt 30-day lead justifies sitting above the line; it does not justify going past the median with 4.31/4.36 vs 4.78. 15-18 Dec looks like -15%, but that median depends on the 2 lift/skyline comps. Without them, the 3 plain comps are £178-£254 and we are mid-range.
- **18-21 Dec: hold to -5% (range -5% to 0%). The +5% on 19-21 Dec is not supported by comps.** We are **P100 vs the one comp returned (+14.8% to +21.1%)**, PriceLabs is +13.6% to +17.8% over market P50 (53-55% market occupancy), and we are P39-P64 of the wider set. Only the wider set (n=14-29) and the occupancy lead support the current level. The +5% (Reyhan, 2 Dec 19:04Z) goes to Corentin as **confirm or revert**.
- **Position: about 0% vs comp median on 13-17 Dec, +15-20% on 18-22 Dec (n=1)**, against a rating-justified -15% (cap).
- **One-line reason:** comps were flat (±8%) and the base rise alone moved us from -5% to -15% under the median to at the median, which already uses all of the occupancy lead against a 0.4-0.5-star rating gap.
- `recommend` says +5% to +10% (lead +18 pts). It ignores the rating cap, and part of the lead is the unexplained 7-8 Dec block counted as occupied. I do not follow it.

### January twins: now 0% to +8% vs median and 15-27% over the line. Supported **about -5% vs median (range -10% to 0%), i.e. roughly -8% on January prices**
| Stay | Ours 3090701 / 3064856 (2 Dec) | Comp median (n) | Pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` |
|---|---|---|---|---|---|---|---|---|
| **3-6 Jan** | **221.33 / 219.33** (199.00 / 197.00) | 208.67 (7) | **P71 +6.1%; P71 +5.1%** | +24.8%; +23.7% | P53 / P53 (53, 216.00) | 190.3 / 188.0 vs 198.3 (22%) | 0.900 / 0.901 | raise +10% |
| **3-8 Jan (5 n)** | 183.60 / 181.80 (164.00 / 162.00) | 186.60 (8) | P38 -1.6%; P38 -2.6% | +15.8%; +14.6% | P36 / P34 (50, 202.00) | 189.6 / 187.2 vs 198.6 (22%) | 0.810 / 0.811 | raise +10% |
| **5-8 Jan** | **220.33 / 218.00** (199.00 / 197.00) | 203.67 (8) | **P75 +8.2%; P75 +7.0%** | +27.3%; +25.9% | P51 / P49 (47, 219.00) | 189.0 / 186.7 vs 198.7 (21%) | 0.901 / 0.900 | raise +5% |
| **14-17 Jan** | **218.33 / 216.67** (197.33 / 195.00) | 217.00 (8) | P50 +0.6%; P50 -0.2% | +18.4%; +17.5% | P50 / P50 (56, 219.17) | 187.0 / 185.0 vs 198.3 (14%) | 0.900 / 0.901 | raise +10% |

- **One-line reason:** comps did not move (±4%), we rose 11-12%, and we now sit at P50-P75 of 8 like-for-like comps rated 4.74-4.85, at 14-22% market occupancy with no 60-day lead (forward 60 d 30.5% vs market 32%). The rating gap supports sitting under the median, not on or above it.
- **Estimate** (factor 0.900, +£150 cleaning): about -8% on January PriceLabs prices (for example 188 -> 173) puts Airbnb 3-6 Jan at about £206-208/n (-0.4% to -1.4% vs median) and 14-17 Jan at about £203-205/n (-6%). That is still 10-17% over the rating line.
- The January rise comes from two Reyhan edits (base 250 -> 270, and January -8% -> -2%). The evidence supports **reverting about half of the combined +15%**. These go to Corentin as **confirm or revert**. Corentin's direction is to cut PriceLabs discounts, so if a January cut is wanted, the base (not a new discount) is the lever to revisit.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 3 reviews; Airbnb capacity 6)

**Reyhan's 2 Dec edits** (`get_user_logs` and `get_listing_date_overrides`; base 330, min 180 and max 1800 unchanged):
- 12:54Z: 14-16 Dec -2% (min 3); 17-18 Dec -2% (min 2).
- 19:08Z: **14-16 Dec +2% (min 3)**; **17-18 Dec +5% (min 2)**; **1-31 Jan -7% -> -2% (min 3)**; 1-28 Feb -2% (min 4).
- So yesterday's supported moves were **largely applied**: January +5% (via -7% -> -2%), and 14-17 Dec partly (+2% on 14-16, +5% on 17-18 instead of +5% on 14-17).

**Open nights** (PriceLabs `price`, 2 Dec -> 3 Dec):
- **14-18 Dec:** 270/276/268/**308**/**375** (was 263/277/271/289/354). On 14-16 Dec the +2% was **absorbed by the engine** (+2.7%, -0.4%, -1.1%; 11-13 days out, inside the occupancy-based "Aggressive" 0-15-day band seen 2 Dec). 17-18 Dec rose +6.6% / +5.9%.
- **26 Dec** (min 1, +100%): **624** (was 599, +4.2%).
- **January:** +3.5% on average (range -0.9% to +6.6%), not the full +5.4%, so the engine offset part of it. The lowest January night is 188 (10 Jan), so **min 180 is not binding**.
- PriceLabs 18 Dec is 375, but kpi_pack `sync_issues` shows Smoobu 328 (-£47). The Airbnb factor on 16-19 Dec (0.766 on PriceLabs `price`) says Airbnb shows the PriceLabs value. The same-minute check belongs to the PriceLabs section.

Line = comp median x 0.85 (judgement; the tool gives x1.08). Market percentiles come from the Nearby Listings 1-3 BR compset (2 BR median 253).

| Stay | Ours 3 Dec (2 Dec) | Comp median (n) | Comp pctl / vs median | vs line x0.85 | Wider pctl (n, median) | PL avg vs mkt P50 (mkt occ) | Factor | `recommend` (30 d 80% vs 41%) |
|---|---|---|---|---|---|---|---|---|
| 4-6 Dec (Fri-Sun default) | booked | 310.00 (1) | comps only | | (12, 760.75) | | | |
| 8-10 Dec (Tue-Thu default) | booked | 244.50 (5) | comps only | | (45, 299.00) | | | |
| 2-4 Jan (30-day default) | 2 Jan booked | 294.25 (4) | comps only | | (39, 335.00) | | | |
| 14-17 Dec | 257.67 (257.00) | 281.00 (9) | P44 / -8.3% | +7.9% | P44 (55, 260.00) | 271.3 vs 216.0 (33%) | 0.765 | raise +10% |
| **14-18 Dec (4 n)** | **252.25** (strike £1,160 -> £1,009; 248.00) | 287.12 (**8**) | **P38 / -12.1%** | **+3.4%** | P43 (51, 259.50) | 280.5 vs 217.8 (34%) | 0.766 | raise +10% |
| **14-19 Dec (all 5 open nights)** | **259.20** (strike £1,498 -> £1,296; 252.60) | 295.50 (6) | **P17 / -12.3%** | **+3.2%** | P34 (53, 297.20) | 299.4 vs 219.6 (35%) | 0.766 | raise +10% |
| 15-18 Dec | 267.33 (263.67) | 288.17 (8) | P38 / -7.2% | +9.1% | P50 (50, 267.00) | 284.0 vs 218.7 (34%) | 0.765 | raise +10% |
| 15-19 Dec | 272.25 (265.50) | 299.25 (6) | P17 / -9.0% | +7.0% | P40 (55, 298.25) | 306.8 vs 220.8 (35%) | 0.765 | raise +10% |
| 16-19 Dec | 292.67 (strike £1,006 -> £878; 283.33) | 305.50 (6) | P33 / -4.2% | +12.7% | P40 (55, 302.00) | 317.0 vs 222.7 (35%) | 0.766 | raise +10% |
| 17-19 Dec (new, min 2) | 336.50 | 318.00 (2) | P100 / +5.8% | +24.5% | P51 (41, 330.50) | 341.5 vs 225.0 (36%) | 0.766 | raise +5% |
| **26 Dec (1 n)** | **628.00** (609.00) | **411.00 (1)** | **P100 / +52.8%** | +79.8% | **P62** (16, 405.50) | **624** vs P50 252, P75 317, **P90 432** (40%) | 0.766 | raise +5% |
| 26-30 Dec (context) | 27 Dec booked | 347.62 (6) | comps only | | (34, 391.00) | | | |
| **3-6 Jan** | **247.00** (strike £883 -> £741; 237.00) | 289.50 (10) | **P20 / -14.7%** | **+0.4%** | P51 (53, 245.33) | 218.7 vs 196.0 (23%) | 0.901 | raise +10% |
| **5-8 Jan** | 238.33 (strike £833 -> £715; 230.67) | 269.33 (**12**) | P33 / -11.5% | +4.1% | P53 (53, 233.67) | 209.0 vs 191.7 (18%) | 0.901 | raise +10% |
| **10-13 Jan** | **229.00** (strike £824 -> £687; 224.33) | 269.33 (**12**) | **P25 / -15.0%** | **+0.0%** | P49 (55, 229.00) | 198.7 vs 190.7 (14%) | 0.901 | raise +10% |
| **14-17 Jan** | **239.00** (strike £844 -> £717; 229.67) | 281.00 (11) | **P18 / -14.9%** | **+0.1%** | P42 (57, 244.67) | 209.7 vs 195.3 (16%) | 0.901 | raise +10% |
| **18-21 Jan** | 241.33 (strike £859 -> £724; 232.00) | 270.33 (**12**) | P33 / -10.7% | +5.0% | P62 (48, 224.00) | 212.3 vs 192.7 (15%) | 0.901 | raise +10% |

### 14-18 Dec: supported **about +3% on 14-16 Dec (range 0% to +5%)**, 17-18 Dec hold. Target about -10% vs comp median
- **Today:** Airbnb 14-18 Dec **£1,009 (£252.25/n), P38, -12.1%** (n=8), +1.7% overnight. 14-19 Dec is P17, -12.3%. Both sit just over the x0.85 line (+3.4% / +3.2%). The comps moved within ±5%; the median held at £287.12. The 8 comps returned on 14-18 Dec range £187.50-£380.25.
- **Estimate (factor 0.766):** +3% on 14-16 Dec (270/276/268 -> about 278/284/276) gives Airbnb 14-18 Dec about **£257/n, -10.5% vs median, P38**, and 14-17 Dec about £264/n (-6.1%, P44).
- 17-18 Dec: the new min 2 opens 17-19 Dec at **£336.50, P100 (+5.8%, n=2)**, P51 of the wider set. **Hold**; no more on top of Reyhan's +5%.
- **One-line reason:** yesterday's +5% target was met on 17-18 Dec but not on 14-16 Dec, where the engine's 0-15-day occupancy cut absorbed Reyhan's +2%. We are still on the x0.85 floor with a +39-pt occupancy lead.
- This would raise the existing 14-16 Dec override from +2% to about +5%. It is Reyhan's override, so it goes to Corentin as confirm or adjust.

### 26 Dec (Reyhan +100%, min 1; now £624): hold, range -10% to 0%. No rise. The +100% stays confirm or revert
- Airbnb **£628**, +3.1% overnight. Room equivalent is about **£478** (624 x 0.766), above market **P90 432**. PriceLabs 624 is +44% over P90.
- **Like-for-like:** only 1684834789445533643 (lift/balcony, 12th-floor skyline, 4.45 from 20) was returned, at **£411** (unchanged). We are **+52.8%** (P100, n=1). Wider set: **P62** of 16 one-night 2-beds (median £405.50).
- **Booking.com:** about 624 x 1.15 = **£718** room at the +15% markup. This is computed from policy and **NOT CHECKED** live (WAF).
- **One-line reason:** one night, n=1 like-for-like (flat), already above market P90, and the price drifted up another 4.2% from the engine.

### January: yesterday's +5% is in place (Airbnb +2.1% to +4.2%). **Hold (0%), range 0% to +3%**
- **Today:** P18-P33 (n=10-12), **-10.7% to -15.0%** vs median, and exactly on or just over the x0.85 line (+0.0% to +5.0%). Wider set **P42-P62**. PriceLabs is 4-12% over market P50 at 14-23% market occupancy.
- **One-line reason:** the comps held (±4%), we are now on the 3-review floor, and with market occupancy at 14-16% and the wider set at its median there is no case for more this week. The remaining 4-5 pts to -10% vs median can wait for January pickup.
- Min 180 (Reyhan, 30 Nov) stays **confirm or revert**; it is not binding today.

## P10 Hanger Lane, 1-bed (3318177)
Handed back: last night 18 Nov (policy `handbacks.P10`). No positioning.

## P02 Ladbroke Grove, P03 Bayswater
Blocked on purpose (policy `intentional_blocks`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in PriceLabs or Smoobu: there are no rows in `listings.csv` or `prices.csv` for 3 Dec, and kpi_pack shows "No priced PriceLabs listing mapped". Our price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Data gaps:
1. **Booking.com NOT CHECKED** (AWS WAF challenge, 3 Dec 07:24:06Z; not retried or bypassed). This covers Booking.com comps, our Booking.com prices (including the computed ~£718 Standard on P20 26 Dec), P20's Booking.com capacity, and the twins on Booking.com.
2. **P13 7-8 Dec block on both twins (day 2):** the cause is NOT CHECKED. There is no reservation and no log entry. It keeps 9 Dec unbookable together with the min 2 override.
3. **Thin like-for-like coverage:** P13 n=0-2 on 4-6 Dec, 9-10 Dec, 13-15, 13-16, 13-22, 14-19 and 18-22 Dec (only 1014671215040555613 returned on 18-22 Dec). P20 n=1-2 on 4-6 Dec, 17-19 Dec and 26 Dec. Only unsold comps can be priced, which biases peak medians. P13 15-18 and 17-20 Dec medians are skewed by the 2 lift/skyline comps.
4. Which PriceLabs factor absorbed P20's +2% on 14-16 Dec is NOT CHECKED (the occupancy-based 0-15-day band fits; I did not call `get_customizations` today).
5. The P13 "+9-11%" figure in the brief fits booked nights. On open nights PriceLabs moved +13-23% in December and +13-19% in January (raw price files, 2 vs 3 Dec).
6. Airbnb factors (0.765-0.767 / 0.810-0.811 / 0.900-0.901) and strikethroughs are inferred from prices; the rule behind them is NOT CHECKED. Post-move prices above are estimates using these factors.
7. P20 Airbnb capacity is 6 vs policy 4 (15th day). Who changed it is NOT CHECKED.
8. 3090701 Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
9. P16, P18 and P19 have no data; P02, P03 and P10 have no sellable nights.
