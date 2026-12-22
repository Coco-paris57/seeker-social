# Competitor positioning: WEST + HERTS (D = 2026-12-22)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (as on 21 Dec).

## Sources and method

**Policy.** I read `data/policy.json` first and raise nothing it settles: the P02/P03 blocks, P13 as one flat listed twice, the 15% weekly / 20% monthly stay discounts, and the Booking.com booster. Every access was read-only. No update, delete, accept, refresh or sync tool was called. Open actions are referred to by id; no closed action is reopened.

**PriceLabs: 6 read calls, one per message, all HTTP 200.**
1. **`get_user_logs`** (listing, 21-22 Dec; 3064856, 3090701, 3547481, 2999946): 4 entries. All are Reyhan's 21 Dec 00:15:57Z / 00:16:02Z P13 saves that were already reported yesterday (3-7 and 10-14 Jan DSO -8% min 2, copied to 3090701; two different IP addresses on one login).
   - **There was no logged edit on P13, P20 or P02 after 21 Dec 00:16:02Z.** So the 22 Dec 00:29Z P13 push (3064856 refreshed 00:29:18Z) and the 00:12Z P02 push were not saves by a person on these listings.
   - Because of that I did not re-pull the date overrides. They are taken as unchanged from yesterday's pulls.
2-5. **`get_neighbourhood_data` (detail)**:
   - P13: 2 BR n=116, P25 181 / **P50 217** / P75 259 / P90 358 (yesterday n=115; 180 / 216 / 258 / 359);
   - P20: 2 BR n=148, P25 209 / **P50 249** / P75 321 / P90 413 (yesterday n=147; P50 250);
   - P02: 1 BR n=211, P25 161 / **P50 191** (yesterday n=212; 159 / 190);
   - P03: 3 BR n=29, P25 356 / **P50 433** / P75 532 / P90 676 (unchanged).
6. **`get_listing_prices` 3064856, 5-6 Jan, `reason=true`** (refreshed 00:29:18Z). Both nights are 175, built as: base 270; seasonality -19%; demand -4% (= 212 / 211); **Occupancy Based Adjustment -10%** (= 190); DSO -8% (= 175).
   - Yesterday the OBA was -5% on 5 Jan (reason pull). On 6 Jan it was about -20%, inferred from 155 at a -8% DSO.
   - So 5 Jan fell 185 -> 175 and **6 Jan rose 155 -> 175 (+12.9%)**, with no human edit. The engine's OBA is still moving these nights more than Reyhan's DSO does.

**Airbnb live searches:**
- **50 map-box searches** (25 stays x 2 areas), run **2026-12-22 06:56:58-06:57:38Z**, with **0 failed pages**.
- Setup is the same as on 18-21 Dec: same centres, about ±1 km box, 4 adults (a search parameter, not a guest count), entire home, 2+ bedrooms, GBP.
- **26 listing pages** (23 comps and 3 of ours) were fetched 06:57:49-06:58:06Z, all HTTP 200.
- Today is Tuesday. The default stays are:
  - **22-24 Dec** (today's Tue-Thu);
  - **29-31 Dec** (next Tue-Thu, new);
  - **25-27 Dec** (next Fri-Sun);
  - **21-23 Jan** (30 days out, new).
- I also priced:
  - tonight (22-23 Dec) and 26-27 Dec;
  - **NYE: 30 Dec-1 Jan and 31 Dec-2 Jan**;
  - **January weekends: 8-10, 15-17, 22-24 and 29-31 Jan**;
  - the January stays carried from yesterday: 3-6, 5-7, 10-13, 15-18, 16-19, 18-20, 19-21, 20-22, 21-24 and 28-31 Jan;
  - **5-7 Feb, 12-14 Feb (Valentine's) and 19-21 Feb (new; closes the 60-day window)**.

**Booking.com: NOT CHECKED** (bot check since 10 Dec; not tried, not bypassed).

**Method** (unchanged):
- **Price** = Airbnb displayed total / nights. It **includes cleaning** and any Airbnb fee; taxes are not shown separately.
- **Quality line** = comp median x (1 + `quality_premium`):
  - P13 3090701: 4.42 (12), q = -0.132.
  - P13 3064856: 4.21 (14), q = -0.15 (cap).
  - P20: 5.0 (5). I keep the judgement line of x0.85; the tool gives +0.078, but 5 reviews prove little (a-p20-conversion).
- **`recommend`** uses 60-day occupancy from `pl_kpis.csv` 22 Dec:
  - P13: 20% vs a market of 22% (was 22% vs 23%);
  - P20: 47% vs 22%.
- **Day-over-day** is measured against `data/snapshots/2026-12-21/comps.csv` (comp-west rows) over **209 matching id-stay pairs**, and against `prices.csv` for 21 and 22 Dec.

**comps.csv.** `data/snapshots/2026-12-22/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 11-column header from 21 Dec and appended **1,930 rows**:
- kept comps: P13 104, P20 142;
- ours: `P13:ours` 9, `P20:ours` 6;
- wider 2-bed sample: `P13:wide` 750, `P20:wide` 919.

Recompute check: `snapshot.load('2026-12-22')` + `positioning.comp_summary` on the comp-west rows for "2027-01-03..2027-01-06" gives:
- **P20:** n 10, median 276.17, ours 226.67, P20, -17.9%;
- **P13:** n 6, median 183.33, ours (3064856) 189.00, P67, +3.1%.

## Comp sets

**Same ids; no comp replaced** (t-comps).
- Every kept comp was returned on at least one of today's 25 stays, and every listing page is live (HTTP 200).
- P13 keeps 11 ids and P20 keeps 12.

**Ratings:**
- One comp changed: 1411449348357673454 went from 4.75 (55) to **4.75 (56)**.
- **Comp medians are unchanged: P13 4.75 / 16, P20 4.805 / 18.5.**
- Ours are unchanged: P13 3090701 4.42 (12) and 3064856 4.21 (14), review gaps -4 / -2; **P20 5.0 (5), gap -13.5**.
- **P20 Airbnb capacity is still 6** (`personCapacity`, 06:58:06Z) vs a policy maximum of 4: day 34 of t-p20-guests-1911.

**Comp prices: P20 held completely; P13 had three small early-January cuts.**
- Across 209 id-stay pairs, the moves above 3% were:
  - **1599999559812004118: 5-7 Jan -7.6% (244 -> 225.50) and 3-6 Jan -5.8% (211 -> 198.67);**
  - **1014671215040555613: 5-7 Jan -6.6% (233.50 -> 218);**
  - 1411449348357673454: 10-13 Jan -4.0% (173.33 -> 166.33) and 3-6 Jan +2.7%;
  - 1435433076956934058: +2.8% to +3.0% on 19-22 Jan.
- **Same-id medians:**
  - **P20 is identical on all 19 overlapping stays.**
  - P13: 3-6 Jan 182.67 -> 187.67 (+2.7%), **5-7 Jan 216.75 -> 209.00 (-3.6%)**, **10-13 Jan 173.33 -> 169.67 (-2.1%)**; identical on every other stay.
- Other median moves are composition (which comps were returned), not price. "Not returned" is not proof of booked.

**The Airbnb card model fits all 15 of our cards today:** PriceLabs x **0.765** (lead up to 28 days) or **0.900** (29+ days), + **£150** cleaning. Examples:
- P13 3-6 Jan 3064856: 544 x 0.765 + 150 = 566.2 (seen £567);
- P13 3-6 Jan 3090701: 584 -> 596.8 (seen £597);
- P13 10-13 Jan: 458 -> 500.4 (seen £501);
- P13 21-24 Jan 3090701 (lead 30): 518 x 0.9 + 150 = 616.2 (seen £617);
- P20 3-6 Jan: 692 -> 679.4 (seen £680);
- P20 16-19 Jan: 681 -> 671.0 (seen £671);
- P20 29-31 Jan: 464 x 0.9 + 150 = 567.6 (seen £568).

The layer is inferred from these fits, not seen as a setting. It is further evidence for **a-airbnb-rules**; there is nothing new to decide there. 19 Jan entered the 28-day window today.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

**No edit since Reyhan's 21 Dec 00:15:57Z / 00:16:02Z saves** (logs). Overnight, the engine moved our open January nights:

| Nights | 3064856 (21 -> 22 Dec) | 3090701 | Cause |
|---|---|---|---|
| 3-5 Jan | 199/187/185 -> 188/181/175 | 216/204/202 -> 202/194/188 | engine (5 Jan: OBA -5% -> -10%, reason pull) |
| **6 Jan** | **155 -> 175 (+12.9%)** | **155 -> 188 (+21.3%)** | OBA about -20% -> -10% (6 Jan reason pull; yesterday's OBA inferred) |
| 21 Jan | 182 -> 170 | 171 -> 170 | engine |
| other open Jan-Feb nights | ±£2 | ±£2 | engine |
| 23 Dec-2 Jan (all sold) | -4% to -14% | -6% to -15% | engine; moot |

The twins are identical on 7-21 Jan. They still differ on 3-6 Jan (3090701 is dearer) and from 22 Jan (3064856 is dearer).

### Default stays, tonight, Christmas and NYE
| Stay | Status | Comp median (n) | Wider 2-bed median (n) | PriceLabs ours / market P50 (occ) |
|---|---|---|---|---|
| 22-23 Dec (tonight) | sold (Booking.com 22-27 Dec) | 232.00 (1) | 244.50 (6) | 3064856 230 vs 243 (65%) |
| **22-24 Dec (Tue-Thu)** | sold | 207.00 (1) | 208.50 (13) | 230/237 vs 243-251 (63-65%) |
| **25-27 Dec (Fri-Sun)** | sold | - (0) | 250.75 (10) | 245/248 vs 268 (64-71%) |
| **29-31 Dec (next Tue-Thu, new)** | sold (Airbnb 27 Dec-3 Jan on 3090701) | - (0) | 321.75 (4) | 3090701 276/283 vs 309.5 (72-78%) |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | sold | 467.00 (1) / 404.50 (1) | 378.50 (5) / 361.50 (10) | 3090701 283-291 vs 278-300 (57-72%) |
| **21-23 Jan (30 days out, new)** | open, **not offered** (min 3) | 251.25 (4) | 233.50 (37) | 170/173 vs 198 (15-16%) |

**Supported: 0% on Christmas and NYE (all sold through 3 Jan).** No call on 21-23 Jan, because min 3 blocks the 2-night stay; the 21-24 Jan stay is covered below.

### January and February: our percentile vs the 11 kept comps
| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n) (yday); same-id | Pctl / vs median | vs quality line | Wider median (n) | PriceLabs avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **189.00 / 199.00**, strike £640 -> £567 on 3064856 (195.67 / 208.67) | 183.33 (6) (185.00 (8)); same-id +2.7% | **P67 / +3.1%; P83 / +8.5%** | +21.3% / +25.1% | 204.67 (45) | 181.3 / 194.7 vs 196.3 (22-27%) |
| **5-7 Jan** (2 n) | not returned / **219.00**, strike £489 -> £438 (205.50 / 212.00) | 209.00 (6) (216.75 (6)); **same-id -3.6%** | **P67 / +4.8%** (3090701) | +20.7% | 225.00 (41) | 175 / 188 vs 194 (20-22%) |
| 8-10 Jan (weekend) | not offered (min 3) | 216.75 (6) (238.75 (4)); same-id flat | | | 243.50 (44) | 165 vs 201 (17-20%) |
| **10-13 Jan** | **167.00** / not returned (166.33 / 166.33) | 174.33 (9) (204.50 (8)); **same-id 169.67 (-2.1%)** | **P33 / -4.2%** (-1.6% vs same-id) | +12.7% | 215.83 (60) | 152.7 vs 199 (13-14%) |
| 15-17 Jan (weekend) | not offered (min 3) | 238.75 (4) (207.50 (5)) | | | 243.50 (40) | 168.5 vs 200 (16%) |
| **15-18 Jan** | **177.67 / 177.67**, strike £600 -> £533 (178.33 both) | 227.00 (6) (235.67 (5)); same-id flat | **P0 / -21.7%** | **-7.9% / -9.8%** | 218.33 (51) | 166.7 vs 197 (16-17%) |
| 16-19 Jan | **177.00** / not returned (178.33 / 178.33) | 208.67 (7) (208.67 (5)); flat | **P14 / -15.2%** | -0.2% | 230.33 (50) | 166 vs 193.3 (17%) |
| 18-20 / 19-21 / 20-22 Jan | not offered (min 3) | 238.75 (6) / 269.00 (3) / 251.25 (4); flat | | | 227.00 / 243.50 / 240.75 | 166-170 vs 189-191 (16-17%) |
| 21-24 Jan | not returned / **205.67** (215.67 / 206.00) | 222.33 (8) (235.67 (7)); same-id flat | **P25 / -7.5%** (3090701) | +6.6% | 218.50 (60) | 179.3 / 172.7 vs 197.3 (15-17%) |
| 22-24 Jan (weekend) | not offered (min 3) | 244.00 (5); flat | | | 241.50 (42) | 184 / 174 vs 199.5 (15-17%) |
| 28-31 Jan | not returned / **203.33** (213.33 / not returned) | 194.50 (6) (208.67 (7)); same-id +0.2% | **P67 / +4.5%** (3090701) | +20.4% | 219.00 (56) | 179.3 / 170.3 vs 197 (12-14%) |
| 29-31 Jan (weekend) | not offered (min 3) | 233.50 (7); flat | | | 230.00 (46) | 181.5 / 171 vs 198.5 (13-14%) |
| 5-7 Feb (weekend) | not offered (min 4) | 244.00 (5) (256.50 (4)); flat | | | 244.00 (40) | 187.5 / 176.5 vs 198.5 (17%) |
| 12-14 Feb (Valentine's) | not offered (min 4) | 241.75 (4); flat | | | 243.50 (40) | 187 / 176 vs 208.5 (14-15%) |
| 19-21 Feb (new) | not offered (min 4) | 248.75 (4) | | | 251.00 (41) | 189 / 177.5 vs 210 (13%) |

**What moved since yesterday:**
- **3-6 Jan went from P62 to P67 / P83, although we fell 3.4% / 4.6%.** That is composition:
  - 18518346 (£347.67), 1014671215040555613 and 1201539290247676065 were not returned;
  - 1568189670839493789 (£177.33) joined;
  - 1599999559812004118 cut to £198.67.
- **5-7 Jan went from P50 to P67** (3090701 +3.3%, from the 5-6 Jan OBA) while two comps cut 6.6-7.6%.
- **10-13 Jan went from P25 to P33.** We are flat; the median fell back to 174.33 through composition, and the same-id median fell -2.1% (1411449348357673454 -4.0%).
- 15-18 Jan is still P0 (sixth day). 16-19 Jan went from P40 to P14 on composition (same-id flat).
- 21-24 Jan on 3090701 went from P14 to P25 (composition). 28-31 Jan: 3090701 is back (P67), 3064856 is missing.
- **Twin rotation continues (a-amenities).** Today 3064856 was missing on 5-7, 21-24 and 28-31 Jan, and 3090701 on 10-13 and 16-19 Jan. Why is NOT CHECKED.
- **Weekends are still not offered**, at min 3 on January Fri-Sat and min 4 in February. At today's PriceLabs the cards would be about:
  - 5-7 Feb: £244/n (estimate, x0.900 + £150) vs a median of £244.00;
  - 19-21 Feb: £245/n vs £248.75.
  - This is reported, not proposed: weekend minimums are an owner call.

**`recommend`** (60-day lead -2 pts):
- "raise +5%" at P0-P33: 10-13, 15-18 and 16-19 Jan, and 21-24 Jan on 3090701.
- "hold" at P67-P83: 3-6, 5-7 and 28-31 Jan.

**Supported positioning:**
- **3-7 Jan: hold (0%) on both twins, range -3% to 0%. CHANGED from yesterday (0% to +3.3%).**
  - Reyhan's -8% here is now supported: recognise it under **a-reyhan-2012**.
  - "3090701 to -5%" is not supported: estimate 3-6 Jan £203.78/n = P83 / +11.1%.
  - One-line reason: after the OBA moves and two comp cuts on 5-7 Jan, both twins sit at P67-P83 and 21-25% over the review line, so no rise is supported.
- **10-14 Jan: +3.3% (DSO -8% -> -5%), range 0% to +5.4%. Narrowed from yesterday's +5.4%.**
  - Estimate: 10-13 Jan about £170.60/n (P44, -2.1%).
  - One-line reason: P33 / -4.2% on a fifth day of near-flat comps (same-id -2.1%) and already 12.7% over the line, so undo only Reyhan's extra -3 points. The tool's +5% is at the threshold (P33 vs 0.35).
- **15-20 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +10%. Unchanged (a-reyhan-1612).**
  - Estimates: 15-18 Jan about £184.21/n (P33, -18.8%, still about 5% under the line); 16-19 Jan about £183.67/n (P29, -12.0%).
  - One-line reason: P0-P14 and 8-10% under the line on 15-18 Jan, with flat comps for a sixth day.
- **21-27 Jan: hold (0%), range 0% to +5%.** One-line reason: 3090701 is P25 but +6.6% over its line with same-id comps flat; the tool's +5% marks the top of the range.
- **28-31 Jan: hold (0%), range -5% to 0%.** One-line reason: P67 and +20% over the line in a 12-14% occupancy market.
- **a-p13-base-0312 (day 12): keep base 270.**

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 5 reviews; Airbnb capacity 6)

**No edit since 19 Dec 21:07:18Z** (logs). The brief says P20 has not pushed since 21 Dec 08:07Z. Even so, every Airbnb card I could see fits today's PriceLabs exactly (3-6 Jan £680 = 692 x 0.765 + 150).

**Engine moves overnight:**
- **26 Dec 503 -> 600, status now Blocked** (yesterday open, available);
- 3 Jan 230 -> 247 (+7.4%); 4-5 Jan 235/229 -> 227/218;
- **16 Jan 247 -> 234 (-5.3%)**; **20 Jan 222 -> 246 (+10.8%)**;
- **19 Feb 270 -> 242 (-10.4%)**; 16 Feb 231 -> 222;
- booked holiday nights fell 4-13%;
- everything else moved within ±£4.

### Default stays, tonight, Christmas and NYE
| Stay | Ours | Comp median (n) | Wider 2-bed median (n) | PriceLabs vs market |
|---|---|---|---|---|
| 22-23 Dec (tonight) | sold | - (0) | 504.00 (13) | 262 vs P50 217 (47%) |
| **22-24 Dec (Tue-Thu)** | sold | 277.75 (4) | 311.00 (27) | 262/271 vs 217-223 (43-47%) |
| **25-27 Dec (Fri-Sun)** | not offered (25 and 27 Dec booked) | 390.00 (3) | 437.25 (24) | |
| **26 Dec (1 n)** | **Blocked in PriceLabs today (600, min 1)**, matching the Smoobu block of 20 Dec 12:17; not returned on Airbnb (second day) | - (0), 18th day | 429.00 (15) | 600 vs P50 239 (46%) |
| **29-31 Dec (next Tue-Thu, new)** | booked (27 Dec-3 Jan) | 390.00 (1) | 644.00 (15) | 380/410 vs 252 (62-63%) |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | booked | 390.00 (1) / 390.00 (1) | 665.00 (15) / 682.50 (15) | 410/443/375 vs 246-253 (58-65%) |
| **21-23 Jan (30 days out, new)** | open, **not offered** (min 3) | 264.00 (7) | 281.75 (42) | 221/226 vs 190.5 (16-17%) |

**26 Dec, changed since yesterday.** PriceLabs now shows the night as Blocked, so yesterday's "open in PriceLabs at £503" no longer holds. The block is synced and the night is not on sale anywhere I can see.
- What is left is the question already in **a-reyhan-0912 / a-p20-dec-0212**: is the block intended?
- **No price call:** there has been no like-for-like comp for 18 days. If it reopens, the wider one-night sample median is £429 (n 15).

### January and February: our percentile vs the 12 kept comps
| Stay | Ours today (yday) | Comp median (n) (yday); same-id | Pctl / vs median | vs line x0.85 | Wider median (n) | PriceLabs avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **226.67** (227.00), no strike | 276.17 (10) (276.17 (8)); flat | **P20 / -17.9%** | **-3.4%** | 250.00 (73) | 230.7 vs 188.7 (21-30%) |
| 5-7 Jan (2 n) | 244.50 (248.00) | 264.00 (7) (264.00 (5)); flat | P29 / -7.4% | +9.0% | 261.50 (51) | 221 vs 185 (19-21%) |
| 8-10 / 10-13 / 15-17 Jan | sold (8-16 Jan) | 264.00 (7) / 287.84 (10) / 288.50 (5) | | | | |
| **16-19 Jan** | **223.67** (229.00) | 287.84 (8); flat | **P12 / -22.3%** | **-8.6%** | 256.00 (71) | 227 vs 186.7 (15-21%) |
| 18-20 / 19-21 / 20-22 Jan | not offered (min 3) | 264.00 (7) / 255.50 (6) / 264.00 (7); flat | | | 252.00 / 260.75 / 274.00 | 222-246 vs 186.5-188.5 (15-16%) |
| 21-24 Jan | 254.00, strike £839 -> £762 (254.00) | 257.67 (11) (269.34 (10)); same-id flat | P45 / -1.4% | +16.0% | 256.67 (67) | 226.3 vs 191 (16-17%) |
| 22-24 Jan (weekend) | not offered (min 3) | 264.00 (7); flat | | | 281.00 (38) | 229 vs 192 (16-17%) |
| 28-31 Jan | 256.00, strike £895 -> £768 (257.00) | 269.34 (10) (281.00 (9)); flat | P40 / -5.0% | +11.8% | 258.33 (69) | 228.7 vs 192.3 (11-13%) |
| **29-31 Jan (weekend)** | **284.00**, strike £650 -> £568 (285.50) | 276.25 (6) (264.00 (7)); flat | **P50 / +2.8%** | +20.9% | 284.00 (38) | 232 vs 193.5 (11-13%) |
| 5-7 Feb | sold (31 Jan-7 Feb) | 303.50 (5); flat | | | 304.25 (38) | |
| 12-14 Feb (Valentine's) | not offered (min 4) | 264.00 (5); flat | | | 319.25 (34) | 246.5 vs 201.5 (8-10%) |
| 19-21 Feb (new) | not offered (min 4) | 309.50 (6) | | | 332.75 (36) | 252.5 vs 204.5 (10%) |

**What moved since yesterday:**
- 3-6 Jan went from P12 to P20. We were flat (-0.1%), and two comps rejoined (1516006875488990547 at £182.00, 1316210326145130709 at £296.67). The median is unchanged.
- 5-7 Jan went from P40 to P29 (-1.4%; 5 Jan engine).
- **16-19 Jan stayed at P12 but fell -2.3%** (16 Jan engine).
- 21-24 Jan went from P40 to P45, 28-31 Jan from P33 to P40, and 29-31 Jan from P56 to P50. All of these are composition; same-id medians are identical on all 19 overlapping stays.

**`recommend`** (60-day lead +25 pts, tool quality +0.078) says "raise +17.8%" on every stay. I keep the x0.85 line because 5 reviews prove little (a-p20-conversion).

**Supported positioning (unchanged, a-p20-dec-0212):**
- **3-7 Jan: +5.3% (Reyhan's 19 Dec DSO -5% -> 0%), range 0% to +10%.**
  - Estimates: 3-6 Jan about £235.75/n (P30, -14.6%, +0.4% vs the line); 5-7 Jan about £252.96/n (P43, -4.2%).
  - One-line reason: P20 and under the line on comps flat for a fourth day, so no cut is supported.
- **16-27 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +5.3%.**
  - Estimates: 16-19 Jan about £232.79/n (P25, -19.1%, -4.8% vs the line); 21-24 Jan about £264.42/n (P55, +2.6%).
  - One-line reason: 16-19 Jan is P12 and 8.6% under the line, and lifting it still lands below the median.
- **28-30 Jan: hold (0%), range 0% to +5%.** One-line reason: P40-P50 and 12-21% above the line.
- **12-14 and 19-21 Feb: no call** (min 4). If offered, the cards would be about £297/n vs a median of £264, and £302/n vs £309.50 (estimates, x0.900 + £150).
- 8-16 Jan and 31 Jan-7 Feb are sold: no action.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). No logged edit 21-22 Dec. It was pushed at 00:12Z (brief); that was not a save by a person.
- **Percentile, PriceLabs only** (Nearby Listings 1 BR, n=211; P25 161 / P50 191):

  | Date | Price today (yday) | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 22 Dec | 107 (109) | 150 / 186 (233 / 277) | below P25 | -42% | 46% |
  | 24 Dec | 115 (117) | 153 / 191 (241 / 279) | below P25 | -40% | 44% |
  | 26 Dec | 126 (128) | 166 / 202 (248 / 300) | below P25 | -38% | 48% |
  | 31 Dec | **174 (185)** | 177 / 217 (270 / 346) | **below P25 (was P25-P50)** | -20% | 70% |
  | 1 Jan | 172 (183) | 169 / 200 (240 / 304) | P25-P50 | -14% | 62% |
  | 8 Jan | 141 (141) | 138 / 171 (210 / 256) | P25-P50 | -18% | 18% |
  | 10 Jan | 133 (135) | 128 / 167 (209 / 247) | P25-P50 | -20% | 16% |
  | 15 Jan | 143 (142) | 138 / 169 (211 / 247) | P25-P50 | -15% | 17% |
  | 21 Jan | 147 (161) | 130 / 167 (210 / 261) | P25-P50 | -12% | 20% |
  | 5 Feb | 166 (166) | 139 / 170 (213 / 262) | P25-P50 | -2% | 17% |
  | 12 Feb | 167 (167) | 144 / 174 (221 / 261) | P25-P50 | -4% | 18% |
  | 19 Feb | 171 (169) | 150 / 178 (228 / 264) | P25-P50 | -4% | 17% |
- 48 nights moved overnight (engine). The largest moves:
  - 30 Dec 179 -> 162 (-9.5%);
  - 6 Jan 140 -> 127 (-9.3%);
  - 21 Jan 161 -> 147 (-8.7%);
  - 31 Dec-2 Jan -6%.
- **Supported: none (0%).** One-line reason: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). PriceLabs pushed it at 02:59Z (brief).
- **Percentile, PriceLabs only, NOT like-for-like:** the daily bands mix all bedroom counts. The 3 BR set (n=29) is P25 356 / **P50 433** / P75 532 / P90 676; it is not date-specific.

  | Date | Price today (yday) | All-bedroom P25 / P50 (P75 / P90) | Band | vs P50 | Market occ | vs 3 BR P50 433 |
  |---|---|---|---|---|---|---|
  | 22 Dec | 198 (197) | 201 / 262 (330 / 421) | below P25 | -24% | 59% | -54% |
  | 24 Dec | 218 (232) | 204 / 264 (335 / 441) | P25-P50 | -17% | 56% | -50% |
  | 26 Dec | 261 (270) | 246 / 306 (390 / 488) | P25-P50 | -15% | 67% | -40% |
  | 31 Dec | **374 (418)** | 257 / 328 (429 / 530) | P50-P75 | +14% | 74% | -14% |
  | 1 Jan | 344 (374) | 229 / 287 (352 / 426) | P50-P75 (was P75-P90) | +20% | 64% | -21% |
  | 8 Jan | 267 (267) | 155 / 195 (243 / 297) | P75-P90 | +37% | 32% | -38% |
  | 10 Jan | 236 (236) | 140 / 178 (226 / 284) | P75-P90 | +33% | 24% | -45% |
  | 15 Jan | 285 (284) | 158 / 201 (242 / 304) | P75-P90 | +42% | 33% | -34% |
  | 21 Jan | 263 (277) | 152 / 193 (232 / 298) | P75-P90 | +36% | 29% | -39% |
  | 5 Feb | 311 (315) | 171 / 214 (263 / 324) | P75-P90 | +45% | 29% | -28% |
  | 12 Feb | 347 (353) | 173 / 217 (261 / 322) | above P90 | +60% | 27% | -20% |
  | 19 Feb | 325 (324) | 174 / 212 (267 / 321) | above P90 | +53% | 22% | -25% |
- **Supported: none (0%).** One-line reason: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
These are not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-22)
- **Platform:** Airbnb. **Check date:** 2026-12-22 (per-stay times are in the last row and in `source`). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the comp was not returned for that stay (booked, min stay, or not offered).
- For our listings, "P__, ±%" is our percentile and our gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 22 Dec-23 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  |  |  |  |  |  |  |  | 347.67 | 347.67 |  |  |  |  | 347.67 |  | 347.67 |  |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation | 232.0 | 207.0 |  |  |  |  |  | 198.67 | 225.5 | 244.0 | 235.67 | 244.0 |  | 235.67 | 244.0 |  |  |  | 235.67 | 244.0 |  | 244.0 | 244.0 | 244.0 | 244.0 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | no | Free parking; garden; free cancellation |  |  |  |  |  | 467.0 | 404.5 | 179.0 |  |  | 169.67 |  | 183.0 | 176.33 |  |  |  |  |  |  |  |  |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4 (12) | no | Private back garden; 4.0 since 20 Dec |  |  |  |  |  |  |  | 177.33 |  | 200.0 | 174.33 | 207.5 | 180.33 | 177.0 | 201.5 | 203.5 | 205.0 | 208.5 | 184.67 | 212.0 | 188.0 | 215.0 | 227.0 | 239.5 | 246.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 55 -> 56 reviews on 22 Dec |  |  |  |  |  |  |  | 187.67 | 200.0 |  | 166.33 |  |  |  | 202.0 |  |  |  | 209.0 |  | 201.0 |  |  |  |  |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  |  |  |  |  | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 154.67 | 175.0 |  |  |  |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  |  |  |  |  | 218.0 | 233.5 | 208.67 | 233.5 | 208.67 | 208.67 | 233.5 |  | 233.5 | 233.5 | 208.67 | 233.5 |  | 233.5 | 233.5 | 233.5 | 251.0 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  |  |  |  | 444.67 | 459.0 | 477.0 | 444.67 | 477.0 | 456.67 | 450.67 | 459.0 | 459.0 | 446.5 | 442.0 | 430.33 | 450.0 | 430.33 | 450.0 | 450.0 |  |  |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.47 (51) | no | Since 19 Dec (replaced 1016465248942791796); 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  |  |  | 245.33 |  | 245.33 | 203.67 |  |  |  |  | 139.67 |  |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 |  | 269.0 | 269.0 | 269.0 | 269.0 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | no | Paid parking; garden |  |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 161.67 | 182.5 |  |  |  |
| **Comp median (n)** | | | | | | **232.00** (1) | **207.00** (1) | - (0) | - (0) | - (0) | **467.00** (1) | **404.50** (1) | **183.33** (6) | **209.00** (6) | **216.75** (6) | **174.33** (9) | **238.75** (4) | **227.00** (6) | **208.67** (7) | **238.75** (6) | **269.00** (3) | **251.25** (4) | **251.25** (4) | **222.33** (8) | **244.00** (5) | **194.50** (6) | **233.50** (7) | **244.00** (5) | **241.75** (4) | **248.75** (4) |
| Wider 2-bed sample median (n) | | | | | | 244.50 (6) | 208.50 (13) | 250.75 (10) | 248.00 (1) | 321.75 (4) | 378.50 (5) | 361.50 (10) | 204.67 (45) | 225.00 (41) | 243.50 (44) | 215.83 (60) | 243.50 (40) | 218.33 (51) | 230.33 (50) | 227.00 (36) | 243.50 (34) | 240.75 (42) | 233.50 (37) | 218.50 (60) | 241.50 (42) | 219.00 (56) | 230.00 (46) | 244.00 (40) | 243.50 (40) | 251.00 (41) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.42 (12)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **199.00** P83, +8.5% | **219.00** P67, +4.8% [£438 total, originally £489] | not returned | not returned | not returned | **177.67** P0, -21.7% [£533 total, originally £600] | not returned | not returned | not returned | not returned | not returned | **205.67** P25, -7.5% | not returned | **203.33** P67, +4.5% | not returned | not returned | not returned | not returned |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **189.00** P67, +3.1% [£567 total, originally £640] | not returned | not returned | **167.00** P33, -4.2% | not returned | **177.67** P0, -21.7% [£533 total, originally £600] | **177.00** P14, -15.2% [£531 total, originally £599] | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned |
| Check time (UTC, 22 Dec) | | | | | | 06:56:58Z-06:56:58Z | 06:56:58Z-06:56:58Z | 06:56:59Z-06:56:59Z | 06:56:58Z-06:56:58Z | 06:56:59Z-06:56:59Z | 06:56:59Z-06:56:59Z | 06:56:59Z-06:56:59Z | 06:57:00Z-06:57:03Z | 06:57:00Z-06:57:03Z | 06:57:00Z-06:57:03Z | 06:57:00Z-06:57:04Z | 06:57:04Z-06:57:06Z | 06:57:04Z-06:57:08Z | 06:57:04Z-06:57:08Z | 06:57:05Z-06:57:08Z | 06:57:07Z-06:57:10Z | 06:57:08Z-06:57:11Z | 06:57:09Z-06:57:11Z | 06:57:09Z-06:57:13Z | 06:57:11Z-06:57:14Z | 06:57:12Z-06:57:16Z | 06:57:12Z-06:57:15Z | 06:57:14Z-06:57:16Z | 06:57:14Z-06:57:17Z | 06:57:16Z-06:57:18Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 22 Dec-23 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  |  |  |  |  |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  |  | 281.0 |  | 281.0 |  |  |  |  |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | no | Terrace; free parking; free cancellation |  | 311.0 | 317.0 |  |  |  |  | 257.67 | 288.5 | 288.5 | 257.67 | 288.5 | 257.67 | 257.67 | 288.5 |  | 288.5 | 288.5 | 257.67 | 288.5 | 257.67 | 288.5 |  |  |  |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  | 444.5 |  |  |  |  | 294.67 | 304.5 | 304.5 | 294.67 | 304.5 | 294.67 | 294.67 | 304.5 | 304.5 | 304.5 | 304.5 | 294.67 | 304.5 | 294.67 | 304.5 | 359.5 |  | 396.0 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  |  |  |  |  | 296.67 |  |  | 303.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  |  | 382.67 |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  |  | 382.67 |  | 382.67 |  |  |  |  |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  | 244.5 |  |  |  |  |  |  | 247.0 | 247.0 | 227.0 |  |  |  | 247.0 | 247.0 | 247.0 | 247.0 | 227.0 | 247.0 | 227.0 | 247.0 | 303.5 | 303.5 | 330.5 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 333.33 |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  | 333.33 |  | 333.33 |  |  |  |  |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | no | Lift/paid parking/balcony; 3-6 Jan cut -28.8% on 19 Dec, held 22 Dec |  |  |  |  |  |  |  | 201.67 |  |  |  |  |  |  |  |  |  |  | 204.0 |  |  |  |  |  |  |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | yes | Lift/Thames view; Superhost; free cancellation |  | 188.0 |  |  |  |  |  | 182.0 | 188.5 | 188.0 | 174.67 | 188.0 | 174.67 | 174.67 | 188.0 | 188.0 | 188.0 | 191.5 | 182.0 | 199.5 | 178.33 | 193.5 |  | 200.5 | 220.5 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | no | Paid parking; townhouse |  |  |  |  |  |  |  | 250.0 | 264.0 | 264.0 | 250.0 |  |  |  | 264.0 | 264.0 | 264.0 | 264.0 | 250.0 | 264.0 | 250.0 | 264.0 | 264.0 | 264.0 | 288.5 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 390.0 | 390.0 |  | 390.0 | 390.0 | 390.0 | 298.33 | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 | 306.67 | 310.0 | 310.0 | 310.0 | 322.5 | 306.67 | 335.0 | 306.67 | 335.0 | 335.0 | 335.0 | 335.0 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking; since 11 Dec |  |  |  |  |  |  |  | 229.0 | 231.5 | 231.5 |  | 231.5 | 229.0 | 229.0 | 231.5 | 231.5 | 231.5 | 231.5 | 229.0 | 231.5 | 229.0 |  | 231.5 | 231.5 | 231.5 |
| **Comp median (n)** | | | | | | - (0) | **277.75** (4) | **390.00** (3) | - (0) | **390.00** (1) | **390.00** (1) | **390.00** (1) | **276.17** (10) | **264.00** (7) | **264.00** (7) | **287.84** (10) | **288.50** (5) | **287.84** (8) | **287.84** (8) | **264.00** (7) | **255.50** (6) | **264.00** (7) | **264.00** (7) | **257.67** (11) | **264.00** (7) | **269.34** (10) | **276.25** (6) | **303.50** (5) | **264.00** (5) | **309.50** (6) |
| Wider 2-bed sample median (n) | | | | | | 504.00 (13) | 311.00 (27) | 437.25 (24) | 429.00 (15) | 644.00 (15) | 665.00 (15) | 682.50 (15) | 250.00 (73) | 261.50 (51) | 263.50 (47) | 241.67 (75) | 271.50 (43) | 259.00 (72) | 256.00 (71) | 252.00 (52) | 260.75 (48) | 274.00 (43) | 281.75 (42) | 256.67 (67) | 281.00 (38) | 258.33 (69) | 284.00 (38) | 304.25 (38) | 319.25 (34) | 332.75 (36) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (5)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **226.67** P20, -17.9% | **244.50** P29, -7.4% | not returned | not returned | not returned | not returned | **223.67** P12, -22.3% | not returned | not returned | not returned | not returned | **254.00** P45, -1.4% [£762 total, originally £839] | not returned | **256.00** P40, -5.0% [£768 total, originally £895] | **284.00** P50, +2.8% [£568 total, originally £650] | not returned | not returned | not returned |
| Check time (UTC, 22 Dec) | | | | | | 06:57:18Z-06:57:18Z | 06:57:17Z-06:57:18Z | 06:57:18Z-06:57:19Z | 06:57:18Z-06:57:19Z | 06:57:19Z-06:57:19Z | 06:57:19Z-06:57:20Z | 06:57:20Z-06:57:20Z | 06:57:20Z-06:57:24Z | 06:57:20Z-06:57:23Z | 06:57:21Z-06:57:23Z | 06:57:21Z-06:57:26Z | 06:57:24Z-06:57:26Z | 06:57:24Z-06:57:28Z | 06:57:25Z-06:57:29Z | 06:57:27Z-06:57:30Z | 06:57:27Z-06:57:29Z | 06:57:29Z-06:57:31Z | 06:57:30Z-06:57:32Z | 06:57:30Z-06:57:35Z | 06:57:31Z-06:57:33Z | 06:57:32Z-06:57:36Z | 06:57:33Z-06:57:36Z | 06:57:34Z-06:57:36Z | 06:57:35Z-06:57:38Z | 06:57:37Z-06:57:38Z |

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **P20 26 Dec:** PriceLabs and Smoobu both show it blocked. Who set the 20 Dec 12:17 Smoobu block, and whether it is intended, is NOT CHECKED. There is still no like-for-like comp (18th day).
3. **Thin like-for-like sets:**
   - n=0: P13 25-27, 26-27 and 29-31 Dec; P20 22-23 Dec and 26-27 Dec.
   - n=1: P13 22-23 and 22-24 Dec and both NYE stays; P20 29-31 Dec and both NYE stays.
   - n=3-5: P13 15-17, 19-21, 20-22 and 21-23 Jan and 12-14 / 19-21 Feb (3-4); P20 22-24 Dec (4), 25-27 Dec (3), 15-17 Jan and 5-7 / 12-14 Feb (5).
   - All of ours are sold, blocked or not offered on those holiday stays.
4. **Inferred, not seen:** the Airbnb layer (0.765 up to 28 days, 0.900 beyond) and the £150 Airbnb cleaning fee come from exact numeric fits (15 of 15 cards today). Smoobu Airbnb rules and Airbnb breakdowns are NOT CHECKED (a-airbnb-rules).
5. **The 6 Jan OBA of about -20% yesterday is inferred** (only today's breakdown was pulled). Why the OBA changes day to day is NOT CHECKED.
6. **"Not returned = booked" is weak.** Why the P13 twins alternate in search is NOT CHECKED. Most median moves are composition; same-id medians are reported alongside.
7. Date overrides were not re-pulled today. They are taken as unchanged because the logs show no save on P13, P20 or P02 after 21 Dec 00:16:02Z.
8. P20 Airbnb capacity is 6 vs 4 in policy (day 34); who set it is NOT CHECKED. 3090701's Airbnb mapping is still "likely".
9. **Supported-move figures are estimates** from the fitted card model (PriceLabs x 0.765 / 0.900 + £150), with the DSO change applied to every night of the stay.
10. P02 and P03 percentiles are PriceLabs only, and P03's daily bands mix bedroom counts. P16, P18 and P19 have no data (second account). P02, P03 and P10 have no sellable nights.
