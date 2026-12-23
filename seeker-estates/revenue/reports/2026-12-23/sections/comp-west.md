# Competitor positioning: WEST + HERTS (D = 2026-12-23)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (as on 22 Dec).

## Sources and method

**Policy.** I read `data/policy.json` first and raise nothing it settles: the P02/P03 blocks, P13 as one flat listed twice, the 15% weekly / 20% monthly stay discounts, and the Booking.com booster. Every access was read-only. No update, delete, accept, refresh or sync tool was called. Open actions are referred to by id; no closed action is reopened.

**PriceLabs: 5 read calls, one per message, all HTTP 200.**
1. **`get_user_logs`** (listing, 22-23 Dec; 3064856, 3090701, 3547481, 2999946): **0 entries.** So the evening pushes in the brief (P20 3547481 22 Dec 18:41:01Z, P13 3064856 18:44Z / 3090701 18:45Z) and the P02 00:11:55Z push were **not logged saves on these listings**. Whether the 18:38-18:52Z wave was a person (bulk refresh) is for the pricelabs auditor; on these four listings there is no save behind it. Date overrides were therefore not re-pulled (no save since 21 Dec 00:16:02Z on P13, 19 Dec 21:07:18Z on P20).
2-5. **`get_neighbourhood_data` (detail)**:
   - P13: 2 BR n=116, P25 181 / **P50 216** / P75 260 / P90 357 (22 Dec: 181 / 217 / 259 / 358);
   - P20: 2 BR n=150, P25 204 / **P50 250** / P75 320 / P90 410 (22 Dec n=148; 209 / 249 / 321 / 413);
   - P02: 1 BR n=211, P25 160 / **P50 191** (22 Dec 161 / 191);
   - P03: 3 BR n=28, P25 354 / **P50 430** / P75 522 / P90 660 (22 Dec n=29; 356 / 433 / 532 / 676).

**Airbnb live searches:**
- **50 map-box searches** (25 stays x 2 areas), run **2026-12-23 06:58:50-06:59:31Z**, **0 failed pages**, 2,982 result cards (all priced).
- Same setup as 18-22 Dec: same centres, about ±1 km box, 4 adults (a search parameter, not a guest count), entire home, 2+ bedrooms, GBP.
- **26 listing pages** (23 comps + 3 of ours) fetched 06:59:44-07:00:02Z: 25 HTTP 200, **1 HTTP 410** (P20 comp 757342335233586120; re-checked 07:00:23Z, 410 again). 4 candidate pages 07:00:30-07:00:32Z, all 200.
- Today is Wednesday. Default stays:
  - **25-27 Dec** (next Fri-Sun);
  - **29-31 Dec** (next Tue-Thu);
  - **22-24 Jan** (30 days out, a Fri-Sun);
  - plus tonight **23-24 Dec** and **24-26 Dec (Christmas, new)**, 26-27 Dec;
  - **NYE: 30 Dec-1 Jan and 31 Dec-2 Jan**;
  - **January weekends: 8-10, 15-17, 22-24 and 29-31 Jan**;
  - carried January stays: 3-6, 5-7, 10-13, 15-18, 16-19, 18-20, 19-21, 20-22, 21-23, 21-24, 28-31 Jan;
  - **5-7 Feb, 12-14 Feb (Valentine's), 19-21 Feb** (closes the 60-day window, last priced date 21 Feb).
  - 22-23 and 22-24 Dec were dropped (past).

**Booking.com: NOT CHECKED** (bot check since 10 Dec; not tried, not bypassed).

**Method** (unchanged):
- **Price** = Airbnb displayed total / nights. It **includes cleaning** and any Airbnb fee; taxes are not shown separately.
- **Quality line** = comp median x (1 + `quality_premium`):
  - P13 3090701: **4.46 (13)** (new review since yesterday), q = **-0.116** (was -0.132).
  - P13 3064856: 4.21 (14), q = -0.15 (cap).
  - P20: 5.0 (5). I keep the judgement line x0.85; the tool now gives +0.120 (comp median rating fell to 4.70 with the replacement), but 5 reviews prove little (a-p20-conversion).
- **`recommend`** uses 60-day occupancy from `pl_kpis.csv` 23 Dec: **P13 20% vs 23%** (lead -3 pts; was -2); **P20 45% vs 20%** (+25 pts; was 47% vs 22%).
- **Day-over-day** is measured against `data/snapshots/2026-12-22/comps.csv` (comp-west rows) over **215 matching id-stay pairs**, with same-id medians, and against `prices.csv` 22 Dec.

**comps.csv.** `data/snapshots/2026-12-23/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 11-column header from 22 Dec and appended **1,894 rows**: kept comps P13 103, P20 140; ours `P13:ours` 13, `P20:ours` 6; wider 2-bed sample `P13:wide` 744, `P20:wide` 888.

Recompute check: `snapshot.load('2026-12-23')` + `positioning.comp_summary` on the comp-west rows for "2027-01-03..2027-01-06" gives **P20:** n 11, median 281.00, ours 232.33, P36, -17.3%; **P13:** n 8, median 177.17, ours (3064856) 190.00, P75, +7.2%.

## Comp sets

**One replacement (t-comps): P20 757342335233586120 (townhouse, 4.86 from 14, 0.70 km) returned HTTP 410 twice and is retired.** Replaced by **1452860543390941869**: 2-bed, sleeps 5, 0.28 km, 4.57 from 77, parking in the title, returned on 16 of 25 stays today. Chosen as the nearest qualifying 2-bed with sleeps within ±1 and 10+ reviews. No other change: P13 keeps 11 ids, P20 keeps 12.

**Ratings:**
- **Ours: P13 3090701 4.42 (12) -> 4.46 (13)** (one new review; text NOT READ; t-p13-review-2311). 3064856 4.21 (14), unchanged. P20 5.0 (5), unchanged.
- **Comp medians: P13 4.75 / 16 (unchanged); P20 4.70 / 20 (was 4.805 / 18.5, replacement only).**
- Review gaps: P13 3090701 -3, 3064856 -2; **P20 -15**.
- **P20 Airbnb capacity is still 6** (`personCapacity`, 07:00:02Z) vs a policy maximum of 4: day 35 of t-p20-guests-1911.

**Comp prices: mostly held; February 19-21 cuts on P20.** Moves above 3% across 215 id-stay pairs:
- **P20 19-21 Feb: 789954794593691037 -9.2% (396.00 -> 359.50), 790672189611831800 -8.2% (330.50 -> 303.50), 1516006875488990547 -7.3% (220.50 -> 204.50); same-id median -8.2% (330.50 -> 303.50, n 5).**
- P20 3-6 Jan: 1316210326145130709 -3.7% (296.67 -> 285.67); same-id median -3.1% (294.67 -> 285.67, n 9).
- **P13 5-7 Jan: 1599999559812004118 -8.2% (225.50 -> 207.00)**; same-id -2.0%.
- P13 19-21 Feb: 1014671215040555613 -7.0% (251.00 -> 233.50); same-id -1.0%.
- Every other same-id median is within ±2%, and **flat on 15 of 20 P13 stays and 19 of 22 P20 stays**. Other median moves are composition (which comps were returned), not price. "Not returned" is not proof of booked.

**The Airbnb card model fits all 17 of our cards today** (11 P13, 6 P20): PriceLabs x **0.765** (lead up to 28 days) or **0.900** (29+ days) + **£150**:
- P13 3-6 Jan 3064856: 548 x 0.765 + 150 = 569.2 (seen £570); 3090701: 591 -> 602.1 (seen £603);
- P13 21-24 Jan 3090701 (lead 29): 521 x 0.9 + 150 = 618.9 (seen £619);
- P20 3-6 Jan: 714 x 0.765 + 150 = 696.2 (seen £697); P20 16-19 Jan: 698 -> 684.0 (seen £684); P20 21-24 Jan (lead 29): 699 x 0.9 + 150 = 779.1 (seen £780).
- **21 Jan crossed into lead 29 today and still shows 0.900; 19-20 Jan are inside 28 days.** The layer is inferred from fits, not seen as a setting: further evidence for **a-airbnb-rules**, nothing new to decide.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

**No edit since Reyhan's 21 Dec 00:15:57Z / 00:16:02Z saves** (logs, 0 entries 22-23 Dec). Overnight the engine raised **every open night on both twins by £1-2** (e.g. 5-6 Jan 175 -> 177 on 3064856, 188 -> 191 / 190 on 3090701); no larger move. The twins are identical on 7-21 Jan, differ on 3-6 Jan (3090701 dearer) and from 22 Jan (3064856 dearer).

### Tonight, Christmas, NYE and the default stays
| Stay | Status | Comp median (n) | Wider 2-bed median (n) | PriceLabs ours / market P50 |
|---|---|---|---|---|
| 23-24 Dec (tonight) | sold (Booking.com 22-27 Dec) | 232.00 (1) | 228.50 (8) | 3064856 230 |
| **24-26 Dec (Christmas, new)** | sold | 207.00 (1) | 243.00 (13) | 238/235 vs 261.5 |
| **25-27 Dec (Fri-Sun)** | sold | - (0) | 252.75 (10) | 235/247 vs 268 |
| **29-31 Dec (Tue-Thu)** | sold (Airbnb 27 Dec-3 Jan on 3090701) | - (0) | 310.50 (5) | 3090701 278/286 vs 309.5 |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | sold | 467.00 (1) / 396.50 (1) | 398.25 (6) / 332.50 (9) | 3090701 286-294 vs 276.5-299.5 |
| **22-24 Jan (30 days out, Fri-Sun)** | open, **not offered** (min 3) | 244.00 (3) | 239.25 (36) | 174/176 (3090701), 183/186 (3064856) vs 199 |

**Supported: 0% on Christmas and NYE (all sold 22 Dec-3 Jan).** No call on 22-24 Jan (min 3 blocks the 2-night weekend; 21-24 Jan below covers it).

### January and February: our percentile vs the 11 kept comps
| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n) (yday); same-id | Pctl / vs median | vs quality line | Wider median (n) | PriceLabs avg vs mkt P50 |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **190.00 / 201.00**, strike £644 -> £570 / £682 -> £603 (189.00 / 199.00) | 177.17 (8) (183.33 (6)); same-id -0.9% | **P75 / +7.2%; P88 / +13.5%** | +26.2% / +28.3% | 203.67 (49) | 182.7 / 197.0 vs 196.0 |
| **5-7 Jan** | **210.50 / 221.00** (not returned / 219.00) | 198.75 (6) (209.00 (6)); **same-id -2.0%** | **P83 / +5.9%; P83 / +11.2%** | +24.6% / +25.8% | 211.00 (40) | 177 / 190.5 vs 194 |
| 8-10 Jan (weekend) | not offered (min 3) | 200.00 (5) (216.75 (6)); same-id flat | | | 244.00 (41) | 166 vs 200 |
| **10-13 Jan** | not returned / **167.33** (167.00 / not returned) | 172.00 (8) (174.33 (9)); same-id flat 169.67 | **P38 / -2.7%** (3090701) | +10.1% | 214.50 (60) | 153 vs 198.7 |
| 15-17 Jan (weekend) | not offered (min 3) | 238.75 (4); flat | | | 243.50 (38) | 169.5 vs 200 |
| **15-18 Jan** | **178.33 / 178.33**, strike £603 -> £535 on 3090701 (177.67 both) | 240.50 (6) (227.00 (6)); same-id flat 245.33 | **P0 / -25.9%** (seventh day at P0) | **-12.8% / -16.1%** | 220.34 (46) | 167.7 vs 196.7 |
| **16-19 Jan** | **178.00 / 178.00** (177.00 / not returned) | 235.67 (5) (208.67 (7)); same-id flat | **P20 / -24.5%** | **-11.1% / -14.6%** | 232.00 (42) | 167 vs 193 |
| 18-20 / 19-21 / 20-22 Jan | not offered (min 3) | 251.25 (4) / 238.75 (6) / 238.75 (6); flat | | | 236.00 / 229.00 / 236.00 | 169-171 vs 188.5-191 |
| **21-24 Jan** (lead 29) | **212.00 / 206.33** (not returned / 205.67) | 222.17 (6) (222.33 (8)); same-id flat | **P50 / -4.6%; P17 / -7.1%** | +12.3% / +5.1% | 221.00 (51) | 180 / 173.7 vs 197 |
| 22-24 Jan (weekend) | not offered (min 3) | 244.00 (3); flat | | | 239.25 (36) | 184.5 / 175 vs 199 |
| **28-31 Jan** | **213.33 / 205.00** (not returned / 203.33) | 217.34 (8) (194.50 (6)); **same-id 193.50 (-0.5%)** | **P50 / -1.8%; P50 / -5.7%** | +15.5% / +6.7% | 225.00 (57) | 181.3 / 172 vs 196.3 |
| 29-31 Jan (weekend) | not offered (min 3) | 233.50 (7); flat | | | 236.00 (46) | 182 / 172.5 vs 197.5 |
| 5-7 Feb (weekend) | not offered (min 4) | 256.50 (4) (244.00 (5)); same-id flat | | | 243.00 (41) | 188.5 / 178.5 vs 198 |
| 12-14 Feb (Valentine's) | not offered (min 4) | 256.50 (4) (241.75 (4)); same-id flat | | | 246.00 (40) | 187 / 177 vs 208.5 |
| 19-21 Feb | not offered (min 4) | 245.25 (4) (248.75 (4)); same-id -1.0% | | | 243.50 (40) | 189 / 179 vs 209.5 |

**What moved since yesterday:**
- **3-6 Jan P67 / P83 -> P75 / P88**: we rose £1 (+0.5% / +1.0%, engine); the median fell to 177.17 on composition (18518346 £347.67, 1201539290247676065 and 1014671215040555613 rejoined; 1435433076956934058 £444.67 not returned), same-id -0.9%.
- **5-7 Jan: 3064856 returned at P83; 3090701 P67 -> P83**: 1599999559812004118 cut 8.2% (to £207.00), same-id -2.0%.
- 10-13 Jan P33 -> P38 (median 174.33 -> 172.00 on composition; same-id flat).
- **15-18 Jan stays P0 for a seventh day** and the gap widened to -25.9% on composition (1436773605049626293 £183.00 not returned); same-id flat at 245.33.
- 16-19 Jan P14 -> P20 (3090701 returned; both twins at P20).
- 21-24 Jan: 3090701 P25 -> P17 (composition); 3064856 returned at P50.
- **28-31 Jan P67 -> P50** on composition (n 6 -> 8; same-id -0.5%). Against the same ids we are still +5.9% / +10.2%.
- **Twin rotation is milder today (a-amenities):** only 3064856 was missing (10-13 Jan). Why is NOT CHECKED.
- Weekends still not offered (min 3 January Fri-Sat, min 4 February). If offered, cards would be about £244/n on 5-7 Feb vs £256.50 and £245/n on 19-21 Feb vs £245.25 (estimates, x0.900 + £150, 3064856). Reported, not proposed.

**`recommend`** (60-day lead -3 pts): "raise +5%" at P0-P38 (10-13, 15-18, 16-19 Jan; 21-24 Jan on 3090701); "hold" at P50-P88 (3-6, 5-7, 28-31 Jan; 21-24 Jan on 3064856).

**Supported positioning:**
- **3-7 Jan: hold (0%) on both twins, range -3% to 0%. Unchanged.** Reyhan's -8% is supported: recognise it under **a-reyhan-2012**. One line: P75-P88 and 25-28% over the review line after a further comp cut on 5-7 Jan, so no rise is supported.
- **10-14 Jan: +3.3% (DSO -8% -> -5%), range 0% to +5%. Unchanged.** Estimate 10-13 Jan about £170.86/n (P50, -0.7%); 3064856 open 10-14 Jan £775 -> about £800 list. One line: P38 / -2.7% with same-id comps flat for a sixth day; undo only Reyhan's extra 3 points, since we already sit 10% over the line.
- **15-20 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +10%. Unchanged (a-reyhan-1612): 3064856 -> 0% (£1,012 -> about £1,065), 3090701 -> -1% (about £1,055).** Estimates: 15-18 Jan about £185.02/n (P17, -23.1%, still 9.5-13.0% under the line); 16-19 Jan about £184.48/n (P20, -21.7%). One line: P0-P20 and 11-16% under the line on same-id comps flat for a seventh day.
- **21-27 Jan: hold (0%), range 0% to +5%. Unchanged.** One line: 3090701 P17 but +5.1% over its line, 3064856 P50 and +12.3% over; same-id flat.
- **28-31 Jan: hold (0%), range now -3% to +3% (was -5% to 0%).** One line: P50 on the full set but +6-10% over the same-id comps and 7-16% over the line, in a 12-14% occupancy market.
- **a-p13-base-0312 (day 13): keep base 270.** 10-13 Jan at P38 and 15-18 Jan at P0 with today's base and DSOs leave no room for 250.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 5 reviews; Airbnb capacity 6)

**No edit since 19 Dec 21:07:18Z** (logs, 0 entries 22-23 Dec), although PriceLabs pushed P20 at 22 Dec 18:41:01Z (brief). Every Airbnb card fits today's PriceLabs exactly, so the engine prices are live.

**Engine moves overnight (no save):**
- **4 Jan 227 -> 245 (+7.9%)**, 3 Jan 247 -> 251, **6 Jan 224 -> 213 (-4.9%)**;
- **16 Jan 234 -> 247 (+5.6%)**; **21 Jan 221 -> 242 (+9.5%)**; 19-20 Jan -£2-3;
- 29-30 Jan +£4-6;
- **20 Feb 263 -> 232 (-11.8%)**; other February open nights -£1-4;
- booked holiday nights: 30 Dec 410 -> 380, 31 Dec 443 -> 397, 1 Jan 375 -> 348 (moot, booked);
- **26 Dec 600 -> 598, still Blocked** (PriceLabs and Smoobu).

### Tonight, Christmas, NYE and the default stays
| Stay | Ours | Comp median (n) | Wider 2-bed median (n) | PriceLabs vs market P50 |
|---|---|---|---|---|
| 23-24 Dec (tonight) | sold | - (0) | 628.00 (11) | 262 (22 Dec file) |
| **24-26 Dec (Christmas, new)** | 24-25 booked, 26 blocked | 311.00 (5) | 402.00 (27) | 260/270 vs 234.5 |
| **25-27 Dec (Fri-Sun)** | not offered (25 and 27 Dec booked) | 390.00 (3) | 437.25 (24) | |
| **26 Dec (1 n)** | **Blocked (598, min 1)**, third day not on Airbnb | - (0), 19th day | 479.00 (14) | 598 vs 240 |
| **29-31 Dec (Tue-Thu)** | booked (27 Dec-3 Jan) | 390.00 (1) | 656.00 (16) | 382/380 vs 252.5 |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | booked | 390.00 (1) / 390.00 (1) | 665.00 (13) / 682.50 (15) | 380/397/348 vs 245-252.5 |
| **22-24 Jan (30 days out, Fri-Sun)** | open, **not offered** (min 3) | 267.75 (6) | 288.50 (37) | 226/231 vs 190.5 |

**26 Dec:** no change in substance. The question stays in **a-reyhan-0912 / a-p20-dec-0212** (is the block intended?). No price call: 19 days without a like-for-like comp; wider one-night median £479 (n 14).

### January and February: our percentile vs the 12 kept comps
| Stay | Ours today (yday) | Comp median (n) (yday); same-id | Pctl / vs median | vs line x0.85 | Wider median (n) | PriceLabs avg vs mkt P50 |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **232.33**, strike £793 -> £697 (226.67) | 281.00 (11) (276.17 (10)); **same-id -3.1%** | **P36 / -17.3%** | **-2.7%** | 247.33 (67) | 238 vs 190.3 |
| 5-7 Jan (2 n) | 240.00 (244.50) | 239.25 (6) (264.00 (7)); same-id flat 247.00 | P50 / +0.3% | +18.0% | 251.00 (51) | 215.5 vs 187 |
| 8-10 / 10-13 / 15-17 / 15-18 Jan | sold (8-16 Jan) | 288.50 (5) / 287.84 (10) / 260.00 (6) / 281.00 (9) | | | | |
| **16-19 Jan** | **228.00** (223.67) | 287.84 (8) (287.84 (8)); same-id flat | **P25 / -20.8%** | **-6.8%** | 245.00 (73) | 232.7 vs 187.7 |
| 18-20 / 19-21 / 20-22 / 21-23 Jan | not offered (min 3) | 247.00 (7) each (264.00 / 255.50 / 264.00 / 264.00); same-id flat | | | 251.00 / 251.00 / 270.50 / 273.50 | 229.5-242.5 vs 187-190 |
| **21-24 Jan** (lead 29) | 260.00 (254.00) | 257.67 (9) (257.67 (11)); same-id flat | **P56 / +0.9%** | +18.7% | 262.17 (64) | 233 vs 190 |
| 22-24 Jan (weekend) | not offered (min 3) | 267.75 (6) (264.00 (7)); flat | | | 288.50 (37) | 228.5 vs 190.5 |
| 28-31 Jan | 259.33, strike £854 -> £778 (256.00) | 284.33 (9) (269.34 (10)); same-id +1.2% | P44 / -8.8% | +7.3% | 269.34 (60) | 232.3 vs 192.7 |
| **29-31 Jan (weekend)** | **288.50** (284.00) | 255.50 (7) (276.25 (6)); flat | **P57 / +12.9%** | +32.8% | 277.25 (36) | 237 vs 194 |
| 5-7 Feb | sold (31 Jan-7 Feb) | 303.50 (5); flat | | | 302.50 (39) | |
| 12-14 Feb (Valentine's) | not offered (min 4) | 251.00 (5) (264.00 (5)); flat | | | 308.50 (33) | 245 vs 200 |
| 19-21 Feb | not offered (min 4) | 303.50 (5) (309.50 (6)); **same-id -8.2%** | | | 303.50 (35) | 235.5 vs 202.5 |

**What moved since yesterday:**
- **3-6 Jan P20 -> P36**: we rose 2.5% (4 Jan engine +7.9%) and the set changed (757342335233586120 retired; 944872208662374170 £281.00 and the new 1452860543390941869 £212.33 joined); same-id -3.1% (1316210326145130709 -3.7%).
- 5-7 Jan P29 -> P50: we fell 1.8% (6 Jan engine), the median fell to 239.25 on composition (789954794593691037 £304.50 not returned; replacement £216.50 joined); same-id flat.
- **16-19 Jan P12 -> P25**: we rose 1.9% (16 Jan engine +5.6%); comps flat.
- 21-24 Jan P45 -> P56 (+2.4%, 21 Jan engine +9.5%); 28-31 Jan P40 -> P44; 29-31 Jan P50 -> P57 (composition).
- **19-21 Feb: three comps cut 7-9%** (same-id -8.2%) while our 20 Feb fell 11.8%: both sides moved down; not offered (min 4).

**`recommend`** (60-day lead +25 pts, tool quality +0.120) says "raise +22%" on every stay. I keep the x0.85 line because 5 reviews prove little (a-p20-conversion).

**Supported positioning (a-p20-dec-0212; unchanged in direction):**
- **3-7 Jan: +5.3% (Reyhan's 19 Dec DSO -5% -> 0%), range 0% to +10%.** Open 3-7 Jan £1,151 -> about £1,212 list (yesterday £1,139 -> £1,199; the engine added £12). Estimates: 3-6 Jan about £241.65/n (P36, -14.0%, +1.2% vs the line); 5-7 Jan about £248.53/n (P67, +3.9%). One line: P36 and 2.7% under the line, with same-id comps -3.1% only on one stay, so no cut is supported.
- **16-27 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +5.3%.** Open 16-27 Jan (12 n) £2,712 -> about £2,855 list (yesterday £2,685 -> £2,827). Estimates: 16-19 Jan about £237.36/n (P25, -17.5%, -3.0% vs the line); 21-24 Jan about £270.74/n (P56, +5.1%). One line: 16-19 Jan is P25 and under the line; after the engine's +9.5% on 21 Jan, the 21-27 Jan part of the move now lands at +5% over the median, the top of the range.
- **28-30 Jan: hold (0%), range 0% to +5%. Unchanged.** One line: P44-P57 and 7-33% above the line.
- **12-14 and 19-21 Feb: no call** (min 4). If offered, about £295/n vs £251.00 and £287/n vs £303.50 (estimates, x0.900 + £150).
- 8-16 Jan and 31 Jan-7 Feb are sold: no action.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). No logged edit 22-23 Dec; the 00:11:55Z push was not a save on this listing.
- **Percentile, PriceLabs only** (Nearby Listings 1 BR, n=211; P25 160 / P50 191):

  | Date | Price today (yday) | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 24 Dec | 113 (115) | 154 / 190 (240 / 279) | below P25 | -41% | 44% |
  | 25 Dec | 118 (120) | 158 / 191 (246 / 295) | below P25 | -38% | 42% |
  | 26 Dec | 124 (126) | 164 / 198 (246 / 299) | below P25 | -37% | 49% |
  | 31 Dec | **163 (174)** | 177 / 215 (269 / 345) | below P25 | -24% | 71% |
  | 1 Jan | **158 (172)** | 167 / 198 (240 / 303) | **below P25 (was P25-P50)** | -20% | 63% |
  | 8 Jan | 140 (141) | 139 / 171 (209 / 258) | P25-P50 | -18% | 18% |
  | 10 Jan | 133 (133) | 128 / 166 (210 / 248) | P25-P50 | -20% | 18% |
  | 15 Jan | 144 (143) | 139 / 170 (210 / 250) | P25-P50 | -15% | 20% |
  | 21 Jan | 148 (147) | 130 / 166 (209 / 259) | P25-P50 | -11% | 22% |
  | 22 Jan | **150 (164)** | 134 / 171 (209 / 254) | P25-P50 | -12% | 22% |
  | 5 Feb | 167 (166) | 140 / 170 (212 / 261) | P25-P50 | -2% | 19% |
  | 12 Feb | 169 (167) | 144 / 174 (217 / 262) | P25-P50 | -3% | 20% |
  | 19 Feb | 172 (171) | 150 / 179 (227 / 263) | P25-P50 | -4% | 17% |
- 46 nights moved overnight (engine): largest 2 Jan 163 -> 148 (-9.2%), 7 Jan 137 -> 124 (-9.5%), 22 Jan 164 -> 150 (-8.5%), 1 Jan -8.1%, 31 Dec -6.3%.
- **Supported: none (0%).** One line: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). PriceLabs pushed it at 06:35:49Z (brief); not a save I can see (Channex logs not pulled).
- **Percentile, PriceLabs only, NOT like-for-like:** daily bands mix all bedroom counts. The 3 BR set (n=28) is P25 354 / **P50 430** / P75 522 / P90 660; not date-specific.

  | Date | Price today (yday) | All-bedroom P25 / P50 (P75 / P90) | Band | vs P50 | Market occ | vs 3 BR P50 430 |
  |---|---|---|---|---|---|---|
  | 24 Dec | 212 (218) | 203 / 261 (333 / 439) | P25-P50 | -19% | 58% | -51% |
  | 25 Dec | 226 (230) | 218 / 273 (347 / 450) | P25-P50 | -17% | 60% | -47% |
  | 26 Dec | 253 (261) | 245 / 303 (387 / 479) | P25-P50 | -17% | 69% | -41% |
  | 31 Dec | **349 (374)** | 259 / 328 (425 / 527) | P50-P75 | +6% | 75% | -19% |
  | 1 Jan | **360 (344)** | 230 / 286 (349 / 422) | **P75-P90 (was P50-P75)** | +26% | 65% | -16% |
  | 8 Jan | 266 (267) | 155 / 196 (239 / 294) | P75-P90 | +36% | 33% | -38% |
  | 10 Jan | 236 (236) | 139 / 176 (223 / 279) | P75-P90 | +34% | 25% | -45% |
  | 15 Jan | 282 (285) | 158 / 201 (241 / 302) | P75-P90 | +40% | 34% | -34% |
  | 21 Jan | 263 (263) | 152 / 190 (232 / 295) | P75-P90 | +38% | 30% | -39% |
  | 22 Jan | **283 (299)** | 158 / 201 (243 / 303) | P75-P90 | +41% | 28% | -34% |
  | 5 Feb | 311 (311) | 170 / 214 (260 / 321) | P75-P90 | +45% | 30% | -28% |
  | 12 Feb | 349 (347) | 174 / 218 (260 / 319) | above P90 | +60% | 28% | -19% |
  | 19 Feb | 318 (325) | 174 / 212 (264 / 319) | P75-P90 (was above P90) | +50% | 22% | -26% |
- **Supported: none (0%).** One line: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-23)
- **Platform:** Airbnb. **Check date:** 2026-12-23 (per-stay times in the last row and in `source`). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** Blank = not returned for that stay (booked, min stay, or not offered).
- For ours, "P__, ±%" is our percentile and gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 23 Dec-24 Dec | 24 Dec-26 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  |  |  | 347.67 |  |  | 347.67 |  | 347.67 | 347.67 |  |  |  |  |  |  | 347.67 |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation | 232.0 | 207.0 |  |  |  |  |  | 198.67 | 207.0 | 244.0 | 235.67 | 244.0 | 235.67 | 235.67 |  | 244.0 | 244.0 | 244.0 | 235.67 | 244.0 | 235.67 | 244.0 | 244.0 | 244.0 | 244.0 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | no | Free parking; garden; free cancellation |  |  |  |  |  | 467.0 | 396.5 | 176.33 |  |  | 169.67 |  |  | 176.33 |  |  |  |  |  |  |  |  |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4 (12) | no | Private back garden; 4.0 since 20 Dec |  |  |  |  |  |  |  | 177.33 | 201.5 | 200.0 | 174.33 | 207.5 | 180.33 |  |  | 203.5 | 205.0 | 208.5 |  | 212.0 | 188.0 | 215.0 | 227.0 | 239.5 | 246.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 2 bath |  |  |  |  |  |  |  | 189.67 | 196.0 |  | 167.0 |  |  |  | 202.0 | 203.5 | 224.0 |  | 206.33 |  | 199.0 |  |  |  |  |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 154.67 | 175.0 |  |  |  |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  |  |  |  | 177.0 |  |  |  | 233.5 | 208.67 |  | 233.5 | 233.5 | 233.5 | 233.5 | 208.67 |  |  | 233.5 |  |  | 233.5 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  |  |  |  |  | 459.0 | 477.0 | 444.67 | 477.0 | 456.67 | 450.67 | 459.0 | 459.0 | 459.0 | 454.5 | 438.67 | 450.0 | 430.33 | 450.0 | 450.0 | 450.0 | 450.0 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.47 (51) | no | 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  |  |  |  |  | 245.33 | 203.67 |  |  |  |  | 138.33 |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 269.0 | 254.33 |  | 254.33 | 269.0 | 269.0 | 269.0 |  |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | no | Paid parking; garden |  |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 161.67 | 182.5 |  |  |  |
| **Comp median (n)** | | | | | | **232.00** (1) | **207.00** (1) | - (0) | - (0) | - (0) | **467.00** (1) | **396.50** (1) | **177.17** (8) | **198.75** (6) | **200.00** (5) | **172.00** (8) | **238.75** (4) | **240.50** (6) | **235.67** (5) | **251.25** (4) | **238.75** (6) | **238.75** (6) | **244.00** (5) | **222.17** (6) | **244.00** (3) | **217.33** (8) | **233.50** (7) | **256.50** (4) | **256.50** (4) | **245.25** (4) |
| Wider 2-bed sample median (n) | | | | | | 228.50 (8) | 243.00 (13) | 252.75 (10) | - (0) | 310.50 (5) | 398.25 (6) | 332.50 (9) | 203.67 (49) | 211.00 (40) | 244.00 (41) | 214.50 (60) | 243.50 (38) | 220.33 (46) | 232.00 (42) | 236.00 (42) | 229.00 (43) | 236.00 (46) | 236.00 (38) | 221.00 (51) | 239.25 (36) | 225.00 (57) | 236.00 (46) | 243.00 (41) | 246.00 (40) | 243.50 (40) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.46 (13)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **201.00** P88, +13.5% [£603 total, originally £682] | **221.00** P83, +11.2% [£442 total, originally £493] | not returned | **167.33** P38, -2.7% | not returned | **178.33** P0, -25.9% [£535 total, originally £603] | **178.00** P20, -24.5% | not returned | not returned | not returned | not returned | **206.33** P17, -7.1% | not returned | **205.00** P50, -5.7% | not returned | not returned | not returned | not returned |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **190.00** P75, +7.2% [£570 total, originally £644] | **210.50** P83, +5.9% | not returned | not returned | not returned | **178.33** P0, -25.9% | **178.00** P20, -24.5% [£534 total, originally £601] | not returned | not returned | not returned | not returned | **212.00** P50, -4.6% | not returned | **213.33** P50, -1.8% | not returned | not returned | not returned | not returned |
| Check time (UTC, 23 Dec) | | | | | | 06:58:50Z-06:58:50Z | 06:58:50Z-06:58:51Z | 06:58:50Z-06:58:50Z | 06:58:50Z-06:58:50Z | 06:58:51Z-06:58:51Z | 06:58:51Z-06:58:51Z | 06:58:51Z-06:58:51Z | 06:58:52Z-06:58:55Z | 06:58:52Z-06:58:54Z | 06:58:52Z-06:58:54Z | 06:58:52Z-06:58:57Z | 06:58:55Z-06:58:58Z | 06:58:55Z-06:58:59Z | 06:58:56Z-06:59:00Z | 06:58:58Z-06:59:01Z | 06:58:58Z-06:59:01Z | 06:59:00Z-06:59:04Z | 06:59:01Z-06:59:04Z | 06:59:02Z-06:59:07Z | 06:59:02Z-06:59:04Z | 06:59:05Z-06:59:09Z | 06:59:05Z-06:59:08Z | 06:59:06Z-06:59:08Z | 06:59:08Z-06:59:10Z | 06:59:09Z-06:59:11Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 23 Dec-24 Dec | 24 Dec-26 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  |  |  |  | 281.0 |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  |  | 281.0 |  | 284.33 |  |  |  |  |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | no | Terrace; free parking; free cancellation |  | 311.0 | 311.0 |  |  |  |  | 257.67 | 288.5 | 288.5 | 257.67 | 288.5 | 257.67 | 257.67 | 288.5 | 288.5 | 288.5 | 288.5 | 257.67 | 288.5 | 257.67 | 288.5 |  |  |  |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  | 402.0 | 444.5 |  |  |  |  | 294.67 |  | 304.5 | 294.67 | 304.5 | 294.67 | 294.67 | 304.5 | 304.5 | 304.5 | 304.5 | 294.67 | 304.5 | 294.67 | 304.5 | 359.5 |  | 359.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  | 273.5 |  |  |  |  |  | 285.67 |  |  | 300.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  |  | 382.67 |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  |  |  |  | 382.67 |  |  |  |  |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  | 281.0 |  |  |  |  |  |  | 247.0 |  | 227.0 |  |  |  | 247.0 | 247.0 | 247.0 | 247.0 | 227.0 | 247.0 | 227.0 | 247.0 | 303.5 | 303.5 | 303.5 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 333.33 |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  | 333.33 |  | 333.33 |  |  |  |  |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 201.67 |  |  |  |  |  |  |  |  |  |  | 205.0 |  |  |  |  |  |  |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | yes | Lift/Thames view; Superhost; free cancellation |  |  |  |  |  |  |  | 185.0 | 188.5 | 188.0 | 174.67 | 188.0 | 174.67 | 174.67 | 188.0 | 188.0 | 188.0 | 190.0 |  | 195.5 | 177.0 | 192.5 |  | 197.5 | 204.5 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.28 | 5 | 4.57 (77) | no | Parking (title); since 23 Dec (replaced 757342335233586120, HTTP 410) |  |  |  |  |  |  |  | 212.33 | 216.5 | 255.5 | 203.33 | 222.5 | 210.33 | 202.33 | 198.0 | 198.0 | 198.0 | 210.5 | 210.33 | 222.5 |  | 255.5 | 251.0 | 251.0 |  |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 390.0 | 390.0 |  | 390.0 | 390.0 | 390.0 | 298.33 | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 | 306.67 | 310.0 | 310.0 | 310.0 | 322.5 | 306.67 | 335.0 | 306.67 | 335.0 | 335.0 | 335.0 | 335.0 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking |  |  |  |  |  |  |  | 229.0 | 231.5 |  |  | 231.5 | 229.0 |  | 231.5 | 231.5 | 231.5 | 231.5 | 229.0 |  | 229.0 | 231.5 | 231.5 | 231.5 | 231.5 |
| **Comp median (n)** | | | | | | - (0) | **311.00** (5) | **390.00** (3) | - (0) | **390.00** (1) | **390.00** (1) | **390.00** (1) | **281.00** (11) | **239.25** (6) | **288.50** (5) | **287.84** (10) | **260.00** (6) | **281.00** (9) | **287.84** (8) | **247.00** (7) | **247.00** (7) | **247.00** (7) | **247.00** (7) | **257.67** (9) | **267.75** (6) | **284.33** (9) | **255.50** (7) | **303.50** (5) | **251.00** (5) | **303.50** (5) |
| Wider 2-bed sample median (n) | | | | | | 628.00 (11) | 402.00 (27) | 437.25 (24) | 479.00 (14) | 656.00 (16) | 665.00 (13) | 682.50 (15) | 247.33 (67) | 251.00 (51) | 259.50 (46) | 239.33 (75) | 261.50 (45) | 249.00 (70) | 245.00 (73) | 251.00 (49) | 251.00 (45) | 270.50 (45) | 273.50 (38) | 262.17 (64) | 288.50 (37) | 269.34 (60) | 277.25 (36) | 302.50 (39) | 308.50 (33) | 303.50 (35) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (5)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **232.33** P36, -17.3% [£697 total, originally £793] | **240.00** P50, +0.3% | not returned | not returned | not returned | not returned | **228.00** P25, -20.8% | not returned | not returned | not returned | not returned | **260.00** P56, +0.9% | not returned | **259.33** P44, -8.8% [£778 total, originally £854] | **288.50** P57, +12.9% | not returned | not returned | not returned |
| Check time (UTC, 23 Dec) | | | | | | 06:59:10Z-06:59:10Z | 06:59:10Z-06:59:13Z | 06:59:11Z-06:59:11Z | 06:59:11Z-06:59:12Z | 06:59:12Z-06:59:13Z | 06:59:12Z-06:59:13Z | 06:59:12Z-06:59:13Z | 06:59:13Z-06:59:17Z | 06:59:14Z-06:59:17Z | 06:59:14Z-06:59:17Z | 06:59:14Z-06:59:19Z | 06:59:17Z-06:59:20Z | 06:59:18Z-06:59:22Z | 06:59:18Z-06:59:23Z | 06:59:20Z-06:59:23Z | 06:59:21Z-06:59:24Z | 06:59:23Z-06:59:25Z | 06:59:23Z-06:59:26Z | 06:59:23Z-06:59:28Z | 06:59:24Z-06:59:27Z | 06:59:26Z-06:59:30Z | 06:59:27Z-06:59:29Z | 06:59:28Z-06:59:30Z | 06:59:29Z-06:59:30Z | 06:59:30Z-06:59:31Z |

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed): Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **P20 26 Dec:** blocked in PriceLabs (598) and Smoobu; who set the 20 Dec 12:17 Smoobu block and whether it is intended is NOT CHECKED. No like-for-like comp for 19 days.
3. **Thin like-for-like sets:** n=0: P13 25-27, 26-27, 29-31 Dec; P20 23-24 and 26-27 Dec. n=1: P13 23-24 and 24-26 Dec and both NYE stays; P20 29-31 Dec and both NYE stays. n=3-5: P13 15-17, 18-20, 21-23, 22-24 Jan and all three February weekends; P20 24-26 Dec (5), 25-27 Dec (3), 8-10 Jan and all three February weekends (5). Ours are sold, blocked or not offered on all of these.
4. **Inferred, not seen:** the Airbnb layer (0.765 up to 28 days, 0.900 from 29) and the £150 cleaning come from exact fits (17 of 17 cards). Smoobu Airbnb rules and Airbnb breakdowns NOT CHECKED (a-airbnb-rules).
5. **The 18:41-18:45Z 22 Dec pushes on P20 and P13:** no logged save on these listings (0 log entries); whether a person triggered a bulk refresh is NOT CHECKED here (pricelabs auditor).
6. **Replacement comp 1452860543390941869** has no history before today, so its day-over-day is not available; lift / balcony / view NOT CHECKED (parking from the title only).
7. **New 3090701 review text NOT READ** (4.42 (12) -> 4.46 (13)). 3090701's Airbnb mapping is still "likely".
8. **"Not returned = booked" is weak;** twin rotation cause NOT CHECKED. Most median moves are composition; same-id medians are given alongside.
9. Date overrides were not re-pulled (no save after 21 Dec 00:16:02Z on P13 or 19 Dec 21:07:18Z on P20). The DSO percentages quoted (P20 3-7 Jan -5%, 16-27 Jan -5%; P13 10-14 Jan -8%, 15-20 Jan -5%) are carried from earlier pulls.
10. **Supported-move figures are estimates** from the fitted card model with the DSO change applied to every night of the stay.
11. P02 and P03 are PriceLabs only; P03's daily bands mix bedroom counts. P16, P18, P19: no data (second account). P02, P03, P10 have no sellable nights.
12. P20 Airbnb capacity 6 vs policy 4 (day 35); who set it NOT CHECKED.
