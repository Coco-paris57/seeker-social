# Competitor positioning: WEST + HERTS (D = 2026-12-21)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (as on 20 Dec).

## Sources and method

**Policy.** I read `data/policy.json` first and raise nothing it settles: the P02/P03 blocks, P13 as one flat listed twice, the 15% weekly / 20% monthly stay discounts, and the Booking.com booster. Every access was read-only. No update, delete, accept, refresh or sync tool was called.

**PriceLabs: 7 read calls, one per message, all HTTP 200.**
1. **`get_user_logs`** (listing, 20-21 Dec; 3064856, 3090701, 3547481, 2999946) returned **4 entries, all Reyhan, all on P13**:
   - **21 Dec 00:15:57Z: 3-7 Jan DSO -5% -> -8%, min 2**, on 3064856, copied to 3090701 as a child.
   - **21 Dec 00:16:02Z: 10-14 Jan DSO -5% -> -8%, min 2**, on both twins.
   - The two saves came from **two different IP addresses on one login**.
   - **Consequence: the P13 push at 00:16 in the brief's "nightly wave" was this manual save, not the nightly sync.** (3064856 refreshed 00:16:36Z; KPI pack last push 00:16:37Z.)
   - There was **no edit on P20 or P02**.
2. **`get_listing_date_overrides` 3064856 (P13):** confirms the two edits above. Everything else is unchanged:
   - 21 Dec +5% min 2;
   - 22-26 Dec -2% min 3;
   - 27 Dec-1 Jan -3% (min 7/5/4);
   - 2, 8-9 and 15-31 Jan -5% min 3;
   - 1-19 Feb -5%.
3. **`get_listing_date_overrides` 3547481 (P20),** which I did not pull yesterday:
   - 21-25 Dec -5% (booked);
   - **26 Dec +100% min 1**;
   - 27-31 Dec min stays only;
   - 1-2 Jan -5% min 3;
   - **3-7 Jan -5% min 2** (Reyhan, 19 Dec);
   - 8-9 Jan -5% min 3, 10-14 Jan -6% min 3 (booked), **15-27 Jan -5% min 3**;
   - 28-30 Jan min 2 (no price change); 31 Jan -5% min 3;
   - 1-19 Feb -2% min 4.
4. **`get_listing_prices` 3064856, 5 Jan, `reason=true`** (refreshed 00:16:36Z). The price is 185, made up of: base 270; seasonality -18%; demand -4% (= 212); **Occupancy Based Adjustment -5%** (= 201); DSO -8% (= 185).
   - Yesterday 5 Jan was 162 at a -5% DSO, which implies an OBA of about -20% (inferred from 162 / 0.95 / 212).
   - So the engine's OBA swing on 5 Jan (about -20% -> -5%) **outweighed Reyhan's extra -3%**. Our 5 Jan rose 162 -> 185 (3064856) and 162 -> 202 (3090701).
5-7. **`get_neighbourhood_data` (detail)**, 2-bedroom set unless stated:
   - P13: 2 BR n=115, **P25 180 / P50 216 / P75 258 / P90 359** (yesterday 114 listings; 182 / 217 / 263).
   - P20: 2 BR n=147, P25 208 / **P50 250** / P75 321 / P90 415 (P50 unchanged).
   - P02: 1 BR n=212, P25 159 / **P50 190** (yesterday 161 / 191).
   - P03: 3 BR n=29, P25 356 / **P50 433** / P75 532 / P90 676 (yesterday n=28, P50 465).
   - Not called: `get_listing_date_overrides` for P02/P03 and `get_user_logs` for P03.

**Airbnb live searches:**
- **48 map-box searches** (24 stays x 2 areas), run **2026-12-21 06:56:52-06:57:32Z**, with **0 failed pages**.
- Search setup is the same as before: same centres, about ±1 km box, 4 adults (a search parameter, not a guest count), entire home, 2+ bedrooms, GBP.
- **26 listing pages** (23 comps and 3 of ours) were fetched 06:57:53-06:58:11Z, all HTTP 200.
- Today is Monday, so the default stays are **25-27 Dec** (next Fri-Sun), **22-24 Dec** (Tue-Thu) and **20-22 Jan** (30 days out).
- I also priced:
  - tonight (21-22 and 21-23 Dec), 26-27 Dec;
  - **NYE: 30 Dec-1 Jan and 31 Dec-2 Jan**;
  - **January weekends: 8-10, 15-17, 22-24 and 29-31 Jan**;
  - yesterday's January stays: 3-6, 5-7, 10-13, 15-18, 16-19, 17-19, 18-20, 19-21, 21-24 and 28-31 Jan;
  - two new February weekends to cover the 60 days: **5-7 Feb and 12-14 Feb (Valentine's)**.
- Three extra P20 checks for 26-27 Dec ran at 06:59:18-06:59:19Z: a narrow box with 2 adults, a narrow box with 4 adults, and the listing page.

**Booking.com: NOT CHECKED** (bot check since 10 Dec; not tried, not bypassed).

**Method** (unchanged from yesterday):
- **Price** = Airbnb displayed total / nights. It **includes cleaning** and any Airbnb fee; taxes are not shown separately.
- **Quality line** = comp median x (1 + `quality_premium`):
  - P13 3090701: 4.42 (12), q = -0.132.
  - P13 3064856: 4.21 (14), q = -0.15 (cap).
  - P20: 5.0 (5). I keep a judgement line of x0.85; the tool gives +0.078, but 5 reviews prove little.
- **`recommend`** uses 60-day occupancy from `pl_kpis.csv` 21 Dec:
  - P13: 22% vs a market of 23%;
  - P20: 47% vs 22% (was 45.8%).
- **Day-over-day** is measured against `data/snapshots/2026-12-20/comps.csv` (comp-west rows) over **197 matching id-stay pairs**, and against `prices.csv` for 20 and 21 Dec.

**comps.csv.** `data/snapshots/2026-12-21/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 11-column header from 20 Dec and appended **1,853 rows**:
- kept comps: P13 101, P20 128;
- ours: `P13:ours` 13, `P20:ours` 6;
- wider 2-bed sample: `P13:wide` 722, `P20:wide` 883.

Recompute check: `snapshot.load('2026-12-21')` + `positioning.comp_summary` on the comp-west rows for "2027-01-03..2027-01-06" gives:
- **P20:** n 8, median 276.17, ours 227.00, P12, -17.8%;
- **P13:** n 8, median 185.00, ours (3064856) 195.67, P62, +5.8%.

## Comp sets

**Same ids; no comp replaced** (t-comps).
- Every kept comp was returned on at least one of today's 24 stays, and every listing page is live (HTTP 200).
- P13 keeps 11 ids and P20 keeps 12.

**Ratings:**
- One comp changed: **1411449348357673454 went from 4.74 (54) to 4.75 (55)**.
- **Comp medians are unchanged: P13 4.75 / 16, P20 4.805 / 18.5.**
- Ours are unchanged: P13 3090701 4.42 (12) and 3064856 4.21 (14), review gaps -4 / -2; **P20 5.0 (5), gap -13.5**.
- **P20 Airbnb capacity is still 6** (`personCapacity`, 06:58:11Z) vs a policy maximum of 4: day 33 of t-p20-guests-1911.

**Comp prices held.**
- Across 197 id-stay pairs, one comp moved more than 5.5%: **1411449348357673454 on 17-19 Jan, -8.8%** (216 -> 197).
- Next largest: 1599999559812004118 on 3-6 Jan -5.5%, and 1316210326145130709 on 22-24 Dec -4.8%.
- **Same-id medians are flat on every stay I checked**:
  - P13: 3-6 Jan 180.83 -> 179.83; 10-13 Jan 174.00 -> 173.33; 5-7, 15-18 and 21-24 Jan identical.
  - P20: 3-6, 16-19, 21-24 and 28-31 Jan identical.
- **Every move in a kept-comp median today is composition** (which comps were returned), not price. Two cases:
  - **P13 10-13 Jan: 174.33 (9) -> 204.50 (8).** 18518346 (£347.67) joined, and 1568189670839493789 and 1014671215040555613 dropped out. Against the same-id median (173.33) we sit at -4.0%, not -18.7%.
  - **P13 28-31 Jan: 174.83 (6) -> 208.67 (7).**
- "Not returned" is not proof of booked.

**The Airbnb card model fits again on every stay we were returned on:** PriceLabs x **0.765** (lead up to 28 days) or **0.900** (lead 29+ days), + **£150** cleaning. Examples:
- P13 3-6 Jan 3064856: 571 x 0.765 + 150 = 586.8 (seen £587);
- P13 3-6 Jan 3090701: 622 -> 625.8 (seen £626);
- P13 10-13 Jan: 456 -> 498.8 (seen £499);
- P20 3-6 Jan: 694 -> 680.9 (seen £681);
- P20 16-19 Jan: 701 -> 686.3 (seen £687);
- P20 21-24 Jan: 679 x 0.9 + 150 = 761.1 (seen £762).

The layer is inferred from these fits, not seen as a setting. It is evidence for **a-airbnb-rules**; nothing new to decide there.
- **18 Jan entered the 28-day window today.** That alone took 16-19 Jan down about 4% on both areas, with PriceLabs flat.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

**Overnight edit (Reyhan, 21 Dec 00:15:57Z / 00:16:02Z): DSO -5% -> -8%, min 2, on 3-7 Jan and 10-14 Jan, both twins.**
- It goes against yesterday's supported move:
  - 3-4 Jan: hold at -5%;
  - 5-7 Jan and 10-14 Jan: -5% -> -2%.
- It also goes against **a-reyhan-1612**, which proposed undoing the 16 Dec -5% on these dates.
- This is **new and not in any open action.** For Corentin: **confirm or revert**. I suggest it is filed under a-reyhan-1612.

**What PriceLabs did (3064856 / 3090701, 20 Dec -> 21 Dec):**

| Nights | 3064856 | 3090701 | Cause |
|---|---|---|---|
| 3 Jan | 197 -> 199 | 228 -> 216 | DSO -8% plus engine |
| 4 Jan | 194 -> 187 | 225 -> 204 | DSO -8% plus engine |
| **5 Jan** | **162 -> 185** | **162 -> 202** | OBA about -20% -> -5% outweighed the DSO (reason pull) |
| 6-7 Jan | 161/164 -> 155/158 | same | DSO -8% (-3.7%) |
| 10-14 Jan | 156-165 -> 150-159 | same | DSO -8% (-3.7% to -3.8%) |

- **10 Jan is now 150**, which is £40 above the £110 minimum.
- The twins still differ on 3-5 Jan (3090701 is dearer) and from 21 Jan (3064856 is dearer). They are identical on 6-19 Jan.

### Default stays, tonight, Christmas and NYE
| Stay | Status | Comp median (n) | Wider 2-bed median (n) | PriceLabs ours / market P50 (occ) |
|---|---|---|---|---|
| 21-22 / 21-23 Dec (tonight) | sold (Airbnb 15-22 Dec, then Booking.com 22-27 Dec) | 232.00 (1) / 207.00 (1) | 257.00 (7) / 212.00 (16) | 22 Dec 242 / 263 vs 243 (63-65%) |
| **22-24 Dec (Tue-Thu)** | sold | 207.00 (1) | 213.25 (16) | 242-245 / 263-266 vs 243-254 (62-63%) |
| **25-27 Dec (Fri-Sun)** | sold | - (0) | 263.25 (10) | 247-257 / 269-279 vs 266-277 (63-69%) |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | sold (Airbnb 27 Dec-3 Jan) | 467.00 (1) / 404.50 (1) | 378.50 (5) / 371.50 (10) | 3064856 293-301 vs 266-314 (56-71%) |
| **20-22 Jan (30 days out)** | open, **not returned** (min 3 on 20-21 Jan) | 244.00 (5) | 229.25 (42) | 171 / 171-182 vs 188-203 (15-16%) |

**Supported: 0% on Christmas and NYE (all sold through 3 Jan).** No call is possible on 20-22 Jan, because min 3 blocks the 2-night stay. The nearby 3-night stays are covered below.

### January and February: our percentile vs the 11 kept comps
| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n) (yday) | Pctl / vs median | vs quality line 3064856 / 3090701 | Wider median (n) | PriceLabs avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **195.67 / 208.67** (191.33 / 207.00) | 185.00 (8) (178.67 (7); same-id flat) | **P62 / +5.8%; P62 / +12.8%** | +24.4% / +29.9% | 205.67 (49) | 190.3 / 207.3 vs 197.0 (21-26%) |
| 5-7 Jan (2 n) | 205.50 / 212.00, strike £456 -> £411 / £472 -> £424 (199.00 both) | 216.75 (6) (216.75) | **P50** / -5.2%; -2.2% | +11.5% / +12.7% | 224.25 (42) | 170 / 178.5 vs 194.5 (19-21%) |
| 8-10 Jan (weekend) | not offered (min 3) | 238.75 (4) (216.75 (6)) | | | 243.50 (40) | 164.5 vs 201 (17-20%) |
| **10-13 Jan** | **166.33 / 166.33**, strike £561 -> £499 (171.33 / not returned) | 204.50 (8) (174.33 (9)); **same-id 173.33 (7)** | **P25 / -18.7%** (-4.0% vs same-id) | **-4.3% / -6.3%** | 216.00 (57) | 152 vs 199 (13-14%) |
| 15-17 Jan (weekend) | not offered (min 3) | 207.50 (5) | | | 240.00 (43) | 169.5 vs 200 (16-17%) |
| **15-18 Jan** | **178.33 / 178.33**, strike on 3090701 £603 -> £535 (178.67 both) | 235.67 (5) (235.67 (7)) | **P0 / -24.3%** | **-11.0% / -12.8%** | 236.00 (50) | 167.7 vs 196.3 (16-17%) |
| 16-19 Jan | 178.33 / 178.33 (not returned / 186.00) | 208.67 (5) (222.17 (6)) | P40 / -14.5% | +0.5% / -1.5% | 232.00 (46) | 167.3 vs 192 (15-17%) |
| 21-24 Jan | 215.67 / 206.00 (215.33 / 207.67) | 235.67 (7) (235.67 (7)) | P43 / -8.5%; **P14 / -12.6%** | +7.7% / +0.7% | 221.00 (55) | 184 / 173 vs 197.3 (15-17%) |
| 22-24 Jan (weekend) | not offered (min 3) | 244.00 (5) | | | 241.50 (42) | 185 / 174 vs 199.5 (15-17%) |
| 28-31 Jan | 213.33 / not returned (214.00 / not returned) | 208.67 (7) (174.83 (6)) | P57 / +2.2% | +20.3% | 219.17 (58) | 181.3 / 170.3 vs 197 (12-14%) |
| 29-31 Jan (weekend) | not offered (min 3) | 233.50 (7) | | | 233.50 (47) | 182 / 171 vs 198.5 (13-14%) |
| 5-7 Feb (weekend, new) | not offered (min 4) | 256.50 (4) | | | 244.00 (38) | 187.5 / 176.5 vs 198.5 (17%) |
| 12-14 Feb (Valentine's, new) | not offered (min 4) | 241.75 (4) | | | 243.50 (36) | 187 / 175.5 vs 209 (14-15%) |

**What moved since yesterday:**
- **3-6 Jan went from P71 to P62.** We rose 1-2% (engine on 3 and 5 Jan, net of Reyhan's -8%), while the median rose through composition only.
- **5-7 Jan went from P33 to P50** (+3.3% / +6.5%), because of the 5 Jan OBA swing.
- **10-13 Jan went from P33 to P25** (-2.9% on 3064856), from Reyhan's -8%. 3090701 is returned again today.
- 15-18 Jan stayed at P0. 16-19 Jan went from P33 to P40: 3090701 fell -4.1% because 18 Jan entered the 28-day Airbnb window.
- **21-24 Jan on 3090701 went from P29 to P14.** We moved -0.8%; 1411449348357673454 (£209.67) was returned and ranks above us.
- 28-31 Jan went from P83 to P57 through composition.
- Twin visibility rotation continues (a-amenities): 3064856 was not returned on 16-19 Jan yesterday and is today; 3090701 is still missing on 28-31 Jan. Why is NOT CHECKED.
- **Weekends are still not offered.** On every January weekend (min 3 on Fri-Sat, Reyhan 9 Dec) and on 5-7 / 12-14 Feb (min 4), P13 is not offered.
  - Comp medians there are £207.50-256.50 (n 4-7).
  - If 5-7 Feb were offered at today's PriceLabs, the card would be about £244/n (estimate, x0.900 layer + £150), under the 4-comp median of £256.50.
  - This is reported, not proposed: weekend minimum stays are an owner call.

**`recommend`** (60-day lead -1 pt):
- "raise +5%" at P0-P25: 10-13 and 15-18 Jan, and 21-24 Jan on 3090701.
- "hold" at P40-P62: 3-6, 5-7, 16-19 and 28-31 Jan, and 21-24 Jan on 3064856.

**Supported positioning:**
- **3-7 Jan: hold today's level (0%), range 0% to +3.3% (+3.3% = Reyhan's -8% back to -5%). Reyhan's edit: confirm or revert.**
  - Estimate at -5%: 3-6 Jan about £200/n (P62, +8.3%).
  - One-line reason: same-id comps are flat (-0.6%), so the -8% cut has no comp support, but the engine's OBA swing already put 3-6 Jan at P62 and 5-7 Jan at P50, so more than undoing the cut is not supported either.
- **10-14 Jan: +5.4% (DSO -8% -> -3%), range +3.3% to +5.4%. Reyhan's edit: revert.**
  - Estimate: about £173/n (P38, -0.4% vs same-id median, -0.7% vs the line).
  - One-line reason: the stay was already P25-P33 and under the review-discounted line with flat comps, and the -8% deepened it.
  - The -8% is not supported.
- **15-20 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +10%. Unchanged (a-reyhan-1612).**
  - Estimate: 15-18 Jan about £185/n (P40, -21.5%, -7.6% vs the line).
  - One-line reason: P0, -24% vs median and 11-13% under the line on a fifth day of flat comps.
- **21-27 Jan: hold (0%), range 0% to +5%.**
  - One-line reason: 3064856 P43 / +7.7% over the line; 3090701 P14 but only +0.7% over its line.
- **28-31 Jan: hold (0%), range -5% to 0%.** One-line reason: P57 and +20% over the line in a 12-14% occupancy market.
- **a-p13-base-0312 (day 11): keep base 270.** With Reyhan's -8% on top, 10 Jan is already at 150.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 5 reviews; Airbnb capacity 6)

**No edit since 19 Dec 21:07:18Z** (logs). PriceLabs has not pushed since 20 Dec 08:36Z (brief); the Airbnb cards fit today's PriceLabs on every stay I could check.

**Engine moves overnight:**
- **26 Dec 514 -> 503**;
- **19 Jan 215 -> 240 (+11.6%)**;
- 28-29 Dec 435 / 472 -> 387 / 419 (booked);
- 18 Feb 262 -> 235;
- everything else within ±£4.

**Smoobu** shows 19-26 Dec, 27 Dec-3 Jan, 8-16 Jan and 31 Jan-7 Feb as Airbnb confirmed.

### Default stays, tonight, Christmas and NYE
| Stay | Ours | Comp median (n) | Wider 2-bed median (n) / our pctl | PriceLabs vs market |
|---|---|---|---|---|
| 21-22 / 21-23 Dec (tonight) | sold | 428.00 (2) / 188.00 (1) | 431.00 (14) / 330.50 (23) | 22 Dec 273 vs P50 217 (47%) |
| **22-24 Dec (Tue-Thu)** | sold | 279.00 (5) | 325.00 (32) | 273 / 281 vs 217-222 (44-47%) |
| **25-27 Dec (Fri-Sun)** | not offered (25 and 27 Dec booked) | 390.00 (3) | 437.25 (24) | |
| **26 Dec (1 n)** | **open in PriceLabs and Smoobu at £503, min 1, but NOT returned on Airbnb** (yesterday £544) | - (0), 17th day | 412.00 (16); an estimated card of £535 would be P56 | 503 vs P50 238 / P90 408 (45%) |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | booked (27 Dec-3 Jan, Smoobu confirmed) | 390.00 (1) / 390.00 (1) | 667.00 (13) / 682.50 (15) | 467 / 469 / 405 vs 239-253 (58-65%) |
| **20-22 Jan (30 days out)** | open, **not returned** (min 3) | 288.50 (3) | 288.50 (35) | 222 / 222 vs 185-187 (16%) |

**NEW: P20 26 Dec is missing on Airbnb.**
- I ran 3 searches at 06:57-06:59Z: the standard box with 4 adults, a narrow box with 4 adults, and a narrow box with 2 adults. All returned 16-21 other listings, but not ours. Yesterday the same search returned it at £544.
- PriceLabs shows it open (503, min 1, no booking status). Smoobu shows it available at £503, and no Smoobu reservation covers 26 Dec.
- The listing page does not render the calendar server-side, so availability there is **NOT CHECKED**.
- Possible causes, none verified: an Airbnb-side block or availability rule (preparation time / advance notice after the 19-26 Dec check-out), or a booking not yet in Smoobu.
- **Check the Airbnb calendar for 26 Dec today.** If it is closed on Airbnb, the +100% / "-5% if unsold on 23 Dec" plan in **a-reyhan-0912 / a-p20-dec-0212** is moot on Airbnb.
- Price: hold (0%), range -5% to 0%, low confidence. The wider one-night sample would put the card at P56 (n 16); there has been no like-for-like comp for 17 days.

### January and February: our percentile vs the 12 kept comps
| Stay | Ours today (yday) | Comp median (n) (yday) | Pctl / vs median | vs line x0.85 | Wider median (n) | PriceLabs avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **227.00** (226.00), no strike | 276.17 (8) (287.84 (10); same-id 294.67 flat) | **P12 / -17.8%** | **-3.3%** | 257.67 (65) | 231.3 vs 188.7 (21-30%) |
| 5-7 Jan (2 n) | 248.00, strike £557 -> £496 (248.00) | 264.00 (5) (276.25 (6)) | P40 / -6.1% | +10.5% | 255.00 (50) | 226 vs 185.5 (18-21%) |
| 8-10 Jan (weekend) | sold (8-16 Jan) | 264.00 (7) | | | 263.00 (50) | |
| 15-17 Jan (weekend) | sold (15 Jan inside 8-16 Jan) | 288.50 (5) | | | 288.50 (43) | |
| **16-19 Jan** | **229.00** (238.67) | 287.84 (8) (294.67 (7)) | **P12 / -20.4%** | **-6.4%** | 257.34 (74) | 233.7 vs 187.3 (15-21%) |
| 21-24 Jan | 254.00, strike £839 -> £762 (255.00) | 269.34 (10) (265.50 (6)) | P40 / -5.7% | +10.9% | 257.67 (67) | 226.3 vs 189 (16-17%) |
| 22-24 Jan (weekend) | not offered (min 3) | 264.00 (7) | | | 281.00 (38) | 228.5 vs 190 (16-17%) |
| 28-31 Jan | 257.00, strike £895 -> £771 (255.00) | 281.00 (9) (287.84 (8)) | P33 / -8.5% | +7.6% | 266.67 (61) | 229.7 vs 192.3 (10-12%) |
| **29-31 Jan (weekend)** | **285.50**, strike £650 -> £571 (283.00) | 264.00 (7) | **P56 / +8.1%** | +27.2% | 289.25 (36) | 233.5 vs 193.5 (10-12%) |
| 5-7 Feb (new) | sold (31 Jan-7 Feb) | 303.50 (5) | | | 305.50 (39) | |
| 12-14 Feb (Valentine's, new) | not offered (min 4) | 264.00 (5) | | | 330.00 (35) | 245.5 vs 202 (9-11%) |

**What moved since yesterday:**
- 3-6 Jan went from P20 to P12. We rose +0.4% (engine), while the median fell through composition: 944872208662374170, 1316210326145130709 and 1516006875488990547 were not returned, and 1568001017881493647 was.
- **16-19 Jan fell -4.1% to P12**, entirely from 18 Jan entering the 28-day layer.
- 21-24, 28-31 and 29-31 Jan moved within ±1%.
- Comps held (same-id medians identical); 6488364 is still at its 19 Dec cut.

**`recommend`** (60-day lead +25 pts, tool quality +0.078) says "raise +17.8%" on every stay. I keep the x0.85 line because 5 reviews prove little (a-p20-conversion).

**Supported positioning (unchanged from yesterday, a-p20-dec-0212):**
- **3-7 Jan: +5.3% (Reyhan's 19 Dec DSO -5% -> 0%), range 0% to +10%.**
  - Estimates: 3-6 Jan about £236/n (P25, -14.4%, +0.7% vs the line); 5-7 Jan about £257/n (P40, -2.7%).
  - One-line reason: P12 and under the line on flat comps, so no cut is supported.
- **16-27 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +5.3%.**
  - Estimates: 16-19 Jan about £238/n (P25, -2.7% vs the line); 21-24 Jan about £264/n (P50, -1.8%).
  - One-line reason: 16-19 Jan is P12 and 6.4% under the line, and lifting it still lands below the median.
- **28-30 Jan: hold (0%), range 0% to +5%.** One-line reason: P33-P56 and above the line.
- **12-14 Feb: no call.** It is not offered at min 4. If it were, the card would be about £296/n (estimate, x0.900 + £150) vs a 5-comp median of £264.
- 8-16 Jan and 31 Jan-7 Feb are sold: no action.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). No logged edit 20-21 Dec.
- **Percentile, PriceLabs only** (Nearby Listings 1 BR, n=212; P25 159 / P50 190):

  | Date | Price today (20 Dec) | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 22 Dec | 109 (111) | 150 / 186 (234 / 277) | below P25 | -41% | 45% |
  | 24 Dec | 117 (120) | 154 / 191 (241 / 278) | below P25 | -39% | 44% |
  | 26 Dec | 128 (131) | 167 / 203 (249 / 300) | below P25 | -37% | 48% |
  | 31 Dec | 185 (190) | 178 / 217 (270 / 348) | P25-P50 | -15% | 71% |
  | 1 Jan | 183 (188) | 169 / 200 (239 / 303) | P25-P50 | -9% | 62% |
  | 8 Jan | 141 (139) | 138 / 170 (210 / 254) | P25-P50 | -17% | 17% |
  | 10 Jan | 135 (135) | 129 / 167 (209 / 246) | P25-P50 | -19% | 16% |
  | 15 Jan | 142 (144) | 138 / 169 (211 / 246) | P25-P50 | -16% | 16% |
  | 20 Jan | 145 (158) | 128 / 167 (208 / 248) | P25-P50 | -13% | 19% |
  | 5 Feb | 166 (166) | 140 / 170 (211 / 263) | P25-P50 | -2% | 17% |
  | 12 Feb | 167 (166) | 145 / 174 (222 / 261) | P25-P50 | -4% | 18% |
- 45 nights moved overnight (engine). The largest moves: 29 Dec 182 -> 164 (-9.9%), 2 Jan -5.4%, 28 Dec -6.1%, 5 Jan 136 -> 125, 20 Jan 158 -> 145 (-8.2%).
- **Supported: none (0%).** One-line reason: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). PriceLabs pushed it at 03:02Z (brief).
- **Percentile, PriceLabs only, NOT like-for-like:** the daily bands mix all bedroom counts. The 3 BR set (n=29) is P25 356 / **P50 433** / P75 532 / P90 676; it is not date-specific.

  | Date | Price today (20 Dec) | All-bedroom P25 / P50 (P75 / P90) | Band | vs P50 | Market occ | vs 3 BR P50 433 |
  |---|---|---|---|---|---|---|
  | 21 Dec | 196 (198) | 206 / 260 (327 / 398) | below P25 | -25% | 64% | -55% |
  | 22 Dec | 197 (199) | 202 / 265 (334 / 423) | below P25 | -26% | 57% | -55% |
  | 24 Dec | 232 (236) | 204 / 267 (344 / 450) | P25-P50 | -13% | 55% | -46% |
  | 26 Dec | 270 (276) | 246 / 308 (395 / 501) | P25-P50 | -12% | 65% | -38% |
  | 31 Dec | 418 (429) | 258 / 328 (430 / 525) | P50-P75 | +27% | 74% | -3% |
  | 1 Jan | 374 (387) | 230 / 288 (353 / 432) | P75-P90 | +30% | 62% | -14% |
  | 8 Jan | 267 (266) | 156 / 195 (244 / 300) | P75-P90 | +37% | 31% | -38% |
  | 15 Jan | 284 (282) | 159 / 202 (242 / 308) | P75-P90 | +41% | 31% | -34% |
  | 20 Jan | 261 (272) | 150 / 187 (228 / 297) | P75-P90 | +40% | 26% | -40% |
  | 5 Feb | 315 (314) | 172 / 214 (265 / 330) | P75-P90 | +47% | 28% | -27% |
  | 12 Feb | 353 (353) | 172 / 216 (261 / 323) | above P90 | +63% | 26% | -18% |
- **Supported: none (0%).** One-line reason: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
These are not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-21)
- **Platform:** Airbnb. **Check date:** 2026-12-21 (per-stay times are in the last row and in `source`). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the comp was not returned for that stay (booked, min stay, or not offered).
- For our listings, "P__, ±%" is our percentile and our gap vs the kept-comp median.


#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 21 Dec-22 Dec | 21 Dec-23 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 17 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  |  |  | 347.67 |  |  | 347.67 |  |  |  |  |  |  |  | 347.67 |  | 347.67 |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation | 232.0 | 207.0 | 207.0 |  |  |  |  | 211.0 | 244.0 | 244.0 | 235.67 | 244.0 | 235.67 | 235.67 | 244.0 | 244.0 | 244.0 | 244.0 | 235.67 | 244.0 | 235.67 | 244.0 | 244.0 | 244.0 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | no | Free parking; garden; free cancellation |  |  |  |  |  | 467.0 | 404.5 | 177.0 |  |  | 169.67 |  | 183.0 | 176.33 |  |  |  |  |  |  |  |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4 (12) | no | Private back garden; 4.0 since 20 Dec |  |  |  |  |  |  |  |  |  |  |  | 207.5 | 180.33 | 177.0 | 200.0 | 201.5 | 203.5 | 205.0 |  | 212.0 |  | 215.0 | 227.0 | 239.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (55) | yes | Superhost; 2 bath; 4.74 (54) -> 4.75 (55) on 21 Dec |  |  |  |  |  |  |  | 182.67 | 200.0 |  | 173.33 |  |  |  | 197.0 |  |  |  | 209.67 |  | 200.67 |  |  |  |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  |  |  |  | 141.67 | 152.5 |  | 141.67 | 182.5 |  |  |  |  |  |  |  |  | 154.67 | 175.0 |  |  |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  |  |  |  | 187.33 | 233.5 | 233.5 |  |  |  | 208.67 | 233.5 | 233.5 | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 |  | 233.5 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  |  |  |  | 444.67 | 459.0 | 477.0 | 444.67 | 477.0 | 456.67 | 450.67 | 459.0 | 459.0 | 446.5 | 433.5 | 430.33 | 450.0 | 430.33 | 450.0 | 450.0 |  |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.47 (51) | no | Since 19 Dec (replaced 1016465248942791796); 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  |  |  | 245.33 |  | 245.33 |  |  |  |  |  | 143.67 |  |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 |  | 269.0 | 269.0 | 269.0 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | no | Paid parking; garden |  |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 | 182.5 |  |  |  |  |  |  |  |  | 161.67 | 182.5 |  |  |
| **Comp median (n)** | | | | | | **232.00** (1) | **207.00** (1) | **207.00** (1) | - (0) | - (0) | **467.00** (1) | **404.50** (1) | **185.00** (8) | **216.75** (6) | **238.75** (4) | **204.50** (8) | **207.50** (5) | **235.67** (5) | **208.67** (5) | **238.75** (6) | **244.00** (5) | **244.00** (5) | **244.00** (5) | **235.67** (7) | **244.00** (5) | **208.67** (7) | **233.50** (7) | **256.50** (4) | **241.75** (4) |
| Wider 2-bed sample median (n) | | | | | | 257.00 (7) | 212.00 (16) | 213.25 (16) | 263.25 (10) | 248.00 (1) | 378.50 (5) | 371.50 (10) | 205.67 (49) | 224.25 (42) | 243.50 (40) | 216.00 (57) | 240.00 (43) | 236.00 (50) | 232.00 (46) | 236.00 (42) | 238.25 (34) | 238.50 (37) | 229.25 (42) | 221.00 (55) | 241.50 (42) | 219.17 (58) | 233.50 (47) | 244.00 (38) | 243.50 (36) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.42 (12)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **208.67** P62, +12.8% | **212.00** P50, -2.2% [£424 total, originally £472] | not returned | **166.33** P25, -18.7% [£499 total, originally £561] | not returned | **178.33** P0, -24.3% [£535 total, originally £603] | **178.33** P40, -14.5% | not returned | not returned | not returned | not returned | **206.00** P14, -12.6% | not returned | not returned | not returned | not returned | not returned |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **195.67** P62, +5.8% | **205.50** P50, -5.2% [£411 total, originally £456] | not returned | **166.33** P25, -18.7% [£499 total, originally £561] | not returned | **178.33** P0, -24.3% | **178.33** P40, -14.5% [£535 total, originally £602] | not returned | not returned | not returned | not returned | **215.67** P43, -8.5% | not returned | **213.33** P57, +2.2% | not returned | not returned | not returned |
| Check time (UTC, 21 Dec) | | | | | | 06:56:52Z-06:56:52Z | 06:56:52Z-06:56:53Z | 06:56:52Z-06:56:53Z | 06:56:52Z-06:56:53Z | 06:56:53Z-06:56:53Z | 06:56:54Z-06:56:54Z | 06:56:54Z-06:56:54Z | 06:56:54Z-06:56:57Z | 06:56:54Z-06:56:57Z | 06:56:55Z-06:56:57Z | 06:56:55Z-06:56:59Z | 06:56:57Z-06:57:01Z | 06:56:58Z-06:57:02Z | 06:56:58Z-06:57:02Z | 06:57:00Z-06:57:03Z | 06:57:01Z-06:57:05Z | 06:57:03Z-06:57:06Z | 06:57:03Z-06:57:06Z | 06:57:04Z-06:57:08Z | 06:57:06Z-06:57:08Z | 06:57:07Z-06:57:11Z | 06:57:07Z-06:57:09Z | 06:57:09Z-06:57:11Z | 06:57:09Z-06:57:12Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 21 Dec-22 Dec | 21 Dec-23 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 17 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  |  |  |  |  |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  |  | 281.0 |  | 281.0 |  |  |  |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | no | Terrace; free parking; free cancellation |  |  | 311.0 | 322.5 |  |  |  | 257.67 |  | 288.5 | 257.67 | 288.5 | 257.67 | 257.67 | 288.5 | 288.5 | 288.5 | 288.5 | 257.67 | 288.5 | 257.67 | 288.5 |  |  |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking | 389.0 |  |  | 444.5 |  |  |  | 294.67 | 304.5 | 304.5 |  | 304.5 | 294.67 | 294.67 | 304.5 | 304.5 | 304.5 |  | 294.67 | 304.5 | 294.67 | 304.5 | 359.5 |  |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  | 279.0 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  |  | 382.67 |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  |  | 382.67 |  | 382.67 |  |  |  |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  | 244.5 |  |  |  |  |  | 247.0 | 247.0 | 227.0 |  |  |  | 247.0 | 247.0 | 247.0 |  | 227.0 | 247.0 | 227.0 | 247.0 | 303.5 | 303.5 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 333.33 |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  | 333.33 |  | 333.33 |  |  |  |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | no | Lift/paid parking/balcony; 3-6 Jan cut -28.8% on 19 Dec, held 21 Dec | 467.0 |  |  |  |  |  |  | 200.33 |  |  |  |  |  |  |  |  |  |  | 201.67 |  |  |  |  |  |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | yes | Lift/Thames view; Superhost; free cancellation |  | 188.0 | 188.0 |  |  |  |  |  | 188.0 | 188.0 |  | 188.0 | 174.67 | 174.67 | 188.0 |  | 190.0 | 189.5 | 181.0 | 198.0 | 178.0 | 193.5 |  | 200.5 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | no | Paid parking; townhouse |  |  |  |  |  |  |  | 250.0 | 264.0 | 264.0 | 250.0 |  |  |  | 264.0 | 264.0 | 264.0 |  | 250.0 | 264.0 |  | 264.0 | 264.0 | 264.0 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  |  | 390.0 | 390.0 |  | 390.0 | 390.0 | 298.33 | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 | 306.67 | 322.5 | 310.0 | 310.0 | 310.0 | 306.67 | 335.0 | 306.67 | 335.0 | 335.0 | 335.0 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking; since 11 Dec |  |  |  |  |  |  |  | 229.0 |  | 231.5 | 229.0 | 231.5 | 229.0 | 229.0 | 231.5 | 231.5 | 231.5 |  |  | 231.5 | 229.0 | 231.5 | 231.5 | 231.5 |
| **Comp median (n)** | | | | | | **428.00** (2) | **188.00** (1) | **279.00** (5) | **390.00** (3) | - (0) | **390.00** (1) | **390.00** (1) | **276.17** (8) | **264.00** (5) | **264.00** (7) | **269.34** (8) | **288.50** (5) | **287.84** (8) | **287.84** (8) | **264.00** (7) | **276.25** (6) | **264.00** (7) | **288.50** (3) | **269.34** (10) | **264.00** (7) | **281.00** (9) | **264.00** (7) | **303.50** (5) | **264.00** (5) |
| Wider 2-bed sample median (n) | | | | | | 431.00 (14) | 330.50 (23) | 325.00 (32) | 437.25 (24) | 412.00 (16) | 667.00 (13) | 682.50 (15) | 257.67 (65) | 255.00 (50) | 263.00 (50) | 243.33 (71) | 288.50 (43) | 245.50 (68) | 257.34 (74) | 253.00 (53) | 267.25 (48) | 274.50 (41) | 288.50 (35) | 257.67 (67) | 281.00 (38) | 266.67 (61) | 289.25 (36) | 305.50 (39) | 330.00 (35) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (5)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **227.00** P12, -17.8% | **248.00** P40, -6.1% [£496 total, originally £557] | not returned | not returned | not returned | not returned | **229.00** P12, -20.4% | not returned | not returned | not returned | not returned | **254.00** P40, -5.7% [£762 total, originally £839] | not returned | **257.00** P33, -8.5% [£771 total, originally £895] | **285.50** P57, +8.1% [£571 total, originally £650] | not returned | not returned |
| Check time (UTC, 21 Dec) | | | | | | 06:57:10Z-06:57:11Z | 06:57:11Z-06:57:12Z | 06:57:12Z-06:57:13Z | 06:57:12Z-06:57:13Z | 06:57:12Z-06:57:13Z | 06:57:13Z-06:57:13Z | 06:57:14Z-06:57:15Z | 06:57:14Z-06:57:18Z | 06:57:14Z-06:57:17Z | 06:57:14Z-06:57:16Z | 06:57:16Z-06:57:21Z | 06:57:17Z-06:57:20Z | 06:57:18Z-06:57:23Z | 06:57:19Z-06:57:23Z | 06:57:21Z-06:57:24Z | 06:57:21Z-06:57:24Z | 06:57:24Z-06:57:26Z | 06:57:24Z-06:57:26Z | 06:57:25Z-06:57:29Z | 06:57:25Z-06:57:27Z | 06:57:27Z-06:57:31Z | 06:57:27Z-06:57:30Z | 06:57:28Z-06:57:30Z | 06:57:30Z-06:57:32Z |

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **P20 26 Dec Airbnb availability: NOT CHECKED.** It is missing from 3 searches although it is open in PriceLabs and Smoobu. The listing page calendar is not server-rendered, and the cause is unknown.
3. **Thin like-for-like sets:**
   - n=0: P13 25-27 / 26-27 Dec; P20 26 Dec (17th day).
   - n=1: P13 21-22, 21-23 and 22-24 Dec and both NYE stays; P20 21-23 Dec and both NYE stays.
   - n=2-5: P20 tonight (2), 25-27 Dec (3), 20-22 Jan (3); P13 8-10 Jan, 5-7 Feb and 12-14 Feb (4).
   - The holiday 1-2 night stays have no usable median, and all of ours are sold or not offered there anyway.
4. **Inferred, not seen:** the Airbnb layer (0.765 up to 28 days, 0.900 beyond) and the £150 Airbnb cleaning fee come from exact numeric fits. Smoobu Airbnb rules and Airbnb breakdowns are NOT CHECKED (a-airbnb-rules).
5. The P13 OBA move on 5 Jan (about -20% -> -5%) is inferred from yesterday's 162 at -5% DSO; only today's breakdown was pulled. Why the OBA changed is NOT CHECKED.
6. **"Not returned = booked" is weak.** Why the P13 twins alternate in search is NOT CHECKED. Median moves today are composition (same-id medians flat).
7. P20 Airbnb capacity is 6 vs 4 in policy (day 33); who set it is NOT CHECKED. 3090701's Airbnb mapping is still "likely".
8. **Supported-move figures are estimates** from the fitted card model (PriceLabs x 0.765 / 0.900 + £150), with the DSO change applied to every night of the stay.
9. P02 and P03 percentiles are PriceLabs only; P03's daily bands mix bedroom counts. P02 / P03 overrides and P03 logs were not pulled. P16, P18 and P19 have no data (second account). P02, P03 and P10 have no sellable nights.
