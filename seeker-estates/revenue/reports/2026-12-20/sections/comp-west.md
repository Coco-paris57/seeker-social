# Competitor positioning: WEST + HERTS (D = 2026-12-20)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, and P20 Waterford Court (covered yesterday, so included).

## Sources and method

**Policy.** I read `data/policy.json` first. All access was read-only: no update, delete, accept, refresh or sync tool was called.

**PriceLabs: 7 read calls, one per message, all HTTP 200.**
1. `get_user_logs` (listing, 19-20 Dec) for 3064856, 3090701, 3547481 and 2999946 returned **1 entry**: **Reyhan, 19 Dec 21:07:18Z, P20 3547481, 3-7 Jan DSO -5%, min 2** (was -3% from 17 Dec). This is the P20 push in the 19 Dec 21:06-21:09Z wave, so for P20 that wave was a manual edit. There was no edit on either P13 twin or on P02.
2. `get_listing_date_overrides` 3064856 (P13): unchanged. The newest edit is still 16 Dec 21:42Z: 3-7 and 10-14 Jan -5% min 2; 2, 8-9 and 15-31 Jan -5% min 3; 1-18 Feb -5%.
3. `get_listing_prices` 3090701, 3-4 Jan, `reason=true` (refreshed 20 Dec 06:29:53Z). This explains the overnight P13 rise; see the P13 section.
4-7. `get_neighbourhood_data` (detail):
   - P20: 2 BR n=147, median 250.
   - P13: 2 BR n=114, median 217 (yesterday 217; P25 182, P75 263).
   - P02: 1 BR n=211, median 191 (yesterday 194).
   - P03 (Channex): 3 BR n=28, P50 465. Its daily bands mix all bedroom counts.

**Day-over-day comparison** uses the stored rows in `data/snapshots/2026-12-19/comps.csv` (comp-west; 154 matching id-stay pairs) and `prices.csv` for 19 and 20 Dec.

**comps.csv.** `data/snapshots/2026-12-20/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 11-column header from 19 Dec and appended **1,613 rows**:
- kept comps: P13 96, P20 115;
- ours: `P13:ours` 11, `P20:ours` 7;
- wider 2-bed sample: `P13:wide` 618, `P20:wide` 766.

Recompute check: `snapshot.load('2026-12-20')` + `positioning.comp_summary` on the rows whose `source` contains "comp-west" and "2027-01-03..2027-01-06" gives:
- P20: n 10, median 287.835, ours 226.00, P20, -21.5%.
- P13: n 7, median 178.67, ours 191.33, P71, +7.1%.

**Airbnb live searches**
- 42 map-box searches (21 stays x 2 areas) ran **2026-12-20 06:57:35-06:58:10Z**. Same centres as before, about ±1 km; 4 adults (a search parameter, not a guest count); entire home; 2+ bedrooms; GBP. All pages were fetched, with **0 failed requests**.
- 26 listing pages (23 comps + 3 ours) were fetched 06:58:16-06:58:32Z, all HTTP 200.
- Today is Sunday, so the default stays are **25-27 Dec** (next Fri-Sun), **22-24 Dec** (Tue-Thu) and **19-21 Jan** (30 days out).
- I also priced: tonight (20-21 and 20-22 Dec), 26-27 Dec, **NYE 30 Dec-1 Jan and 31 Dec-2 Jan**, the January weekends **8-10, 15-17, 22-24 and 29-31 Jan**, and yesterday's January stays (3-6, 5-7, 10-13, 15-18, 16-19, 17-19, 18-20, 21-24, 28-31 Jan).

**Booking.com: NOT CHECKED** (bot check since 10 Dec; not tried, not bypassed).

**Price and quality method** (unchanged):
- Price = the Airbnb displayed total divided by nights. It **includes cleaning** and any Airbnb fee; taxes are not shown separately.
- The quality line is comp median x (1 + `quality_premium`):
  - P13 3064856: 4.21 (14), q = -0.15 (cap).
  - P13 3090701: 4.42 (12), q = -0.132.
  - P20: 5.0 (5), kept at a judgement line of x0.85 (the tool gives +0.078).
- `recommend` uses 60-day occupancy (`kpi_pack` 20 Dec):
  - P13: 22.0% vs a market of 23% (-1 pt).
  - P20: 45.8% vs 22% (+24 pts).
  - Next 30 days: P13 44.8% vs 34%; P20 69% vs 33%.

## Comp sets

**Same ids, no replacement today.** P13 keeps 11 ids and P20 keeps 12. Every kept comp was returned on at least 3 of 21 stays (P13: 4-15; P20: 3-18), so all are active. 1546299047990791016 (added yesterday) was returned on 4 stays.

**Ratings changed on two comps** (listing pages, 20 Dec):
- P13 comp **1568189670839493789: 4.27 (11) -> 4.0 (12)**, a new low review.
- P20 comp **1568001017881493647: reviews 25 -> 24**, rating 4.88 (a review was removed).
- Comp medians are unchanged: **P13 4.75 / 16**, **P20 4.805 / 18.5**.
- Ours are unchanged: P13 4.42 (12) and 4.21 (14), so the review gaps are -4 and -2; **P20 5.0 (5)**, gap -13.5.
- **P20 Airbnb capacity is still 6** (`personCapacity`, page 06:58:32Z) vs policy max 4: day 32 of t-p20-guests-1911.

**Comp prices held.** Over 154 id-stay pairs, no comp moved more than 5.3%. The largest moves:
- 3-6 Jan: 1599999559812004118 -5.2%, 1436773605049626293 +5.3% and 1316210326145130709 +4.1%.
- 1435433076956934058 rose 1.9-3.0% in mid-January.
- 6488364 fell 3.1% on 21-24 Jan.

Medians that moved did so through **composition** (comps came and went), not price:
- P13 28-31 Jan: 195.50 (8) -> 174.83 (6), because 18518346 and 1599999559812004118 were not returned.
- P13 21-24 Jan: 208.67 -> 235.67, because 1411449348357673454 was out and 1599999559812004118 was back.
- P20 16-19 Jan: 287.84 -> 294.67.

Consistent with yesterday's warning, "not returned" is not proof of booked.

**Airbnb card vs PriceLabs, now fitted on both areas** (inferred from exact fits; settings not seen). Card = sum over nights of PriceLabs x **0.765** (lead ≤ 28 days) or **0.900** (lead 29+), + **£150** cleaning:

| Stay (listing) | PriceLabs nights | Fit | Seen |
|---|---|---|---|
| P13 3-6 Jan (3064856) | 197/194/162 | 553 x 0.765 + 150 = 573.0 | £574 |
| P13 15-18 Jan (both) | 169/171/164 | 504 x 0.765 + 150 = 535.6 | £536 |
| P13 16-19 Jan (3090701) | 171/164/168 | (171+164) x 0.765 + 168 x 0.9 + 150 = 557.5 | £558 |
| P13 21-24 Jan (3064856) | 182/183/186 | 551 x 0.9 + 150 = 645.9 | £646 |
| P20 3-6 Jan | 227/234/229 | 690 x 0.765 + 150 = 677.9 | £678 |
| P20 5-7 Jan | 229/223 | 452 x 0.765 + 150 = 495.8 | £496 |
| P20 16-19 Jan | 245/227/227 | (245+227) x 0.765 + 227 x 0.9 + 150 = 715.4 | £716 |
| P20 21-24 / 28-31 Jan | 683 | 683 x 0.9 + 150 = 764.7 | £765 / £765 |
| P20 26 Dec | 514 | 514 x 0.765 + 150 = 543.2 | £544 |

- What is new for P20: yesterday its ratio was NOT CHECKED. The same 0.765 / 0.900 layer fits exactly with a **£150 Airbnb cleaning fee**. That fee is inferred, not in policy.
- This adds evidence to **a-airbnb-rules**; nothing new to decide there.
- Effect today: P13 15-18 Jan **fell -3.6%** although PriceLabs rose 501 -> 504, because 17 Jan entered the 28-day window (room/PL 0.810 -> 0.766). P20 16-19 Jan fell -1.1% although PriceLabs rose 674 -> 699 (the 17-18 Jan engine rise was pushed in the 19 Dec 21:07Z push), because 17 Jan crossed into the window.
- Airbnb strikethroughs today:
  - P20 3-6 Jan no longer shows one (yesterday £790 -> £694).
  - P20 21-24, 28-31 and 29-31 Jan show them.
  - P13 5-7 and 15-18 Jan show them.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

**What moved overnight: our 3-4 Jan rose because of the engine, not an edit.**

| Night | 3064856 | 3090701 |
|---|---|---|
| 3 Jan | 167 -> **197** | 167 -> **228** |
| 4 Jan | 163 -> **194** | 163 -> **225** |

- There is no log entry and the DSO is unchanged (-5%, 16 Dec).
- The 3090701 reason pull shows: base 270, seasonality -13% / -18%, demand -7% / -3%, **Occupancy Based Adjustment +10%** (the summary says "Occupancy Based Adjustment is pulling prices up (+10%)"), DSO -5%.
- Why the OBA turned positive on those two nights only (5 Jan is unchanged at 162) is **NOT CHECKED**. A likely reason is that they entered the nearest OBA lead window while December is sold (inferred).
- Side effect: the twins now differ on 3-4 Jan (+16% on 3090701), which suits policy `listing_facts.P13.twin_listings`. They are still identical on 5-19 Jan.
- On Airbnb the cheaper card (3064856) is the one that sells.

### Default stays, tonight, Christmas and NYE
| Stay | Status | Comp median (n) | Wider 2-bed median (n) | PriceLabs ours / market P50 (occ) |
|---|---|---|---|---|
| 20-21 / 20-22 Dec (tonight) | sold (3090701 booked, 3064856 linked block) | 195.00 (3) / 207.00 (1) | 195.00 (7) / 233.00 (12) | 21 Dec 265 / 307 vs 246 (65%) |
| **22-24 Dec (Tue-Thu)** | sold (22-27 Dec) | 207.00 (1) | 221.75 (18) | 244-247 vs 246-255 (62%) |
| **25-27 Dec (Fri-Sun)** | sold | 207.00 (1) | 269.00 (11) | 248-258 vs 267-281 (61-68%) |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | sold (3090701 27 Dec-3 Jan) | 467.00 (1) / 404.50 (1) | 384.00 (5) / 381.25 (10) | 3064856 306-307 vs 299-315 (67-71%) |
| **19-21 Jan (30 days out)** | open, but **not returned** (min 3 on 19-20 Jan) | 244.00 (5) | 240.75 (40) | 171 / 181 vs 193 / 193 (14-15%) |

- Supported: 0% on Christmas and NYE (sold). There is nothing to price on the 2-night 19-21 Jan stay because min 3 blocks it. 16-19 Jan below covers 19 Jan's neighbours.

### January: our percentile vs the 11 kept comps
| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n) (yday) | Pctl / vs median | vs quality line 3064856 / 3090701 | Wider median (n) | PriceLabs avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **191.33 / 207.00** (176.00 both) | 178.67 (7) (183.67 (9)) | **P71 / +7.1%; P71 / +15.9%** | +26.0% / +33.5% | 222.00 (40) | 184.3 / 205.0 vs 198.3 (19-24%) |
| 5-7 Jan (2 n) | 199.00 both, strike £441 -> £398 (199.50) | 216.75 (6) (217.50) | P33 / -8.2% | +8.0% / +5.8% | 222.00 (41) | 161.5 vs 197.5 (17-19%) |
| 8-10 Jan (weekend) | not offered (min 3) | 216.75 (6) | | | 233.50 (41) | 164.5 vs 203 (16-19%) |
| **10-13 Jan** | **171.33** / not returned (not returned / 171.33) | 174.33 (9) (191.50 (10)) | **P33 / -1.7%** | +15.6% | 215.67 (62) | 158.3 vs 201.7 (12%) |
| 15-17 Jan (weekend) | not offered (min 3) | 207.50 (5) | | | 236.75 (42) | 170 vs 201 (15-16%) |
| **15-18 Jan** | **178.67 / 178.67**, strike £604 -> £536 (185.33 / 185.33) | 235.67 (7) (235.67) | **P0 / -24.2%** | **-10.8% / -12.7%** | 235.67 (51) | 168.0 vs 197.3 (15%) |
| 16-19 Jan | not returned / 186.00 (not returned / 193.00) | 222.17 (6) (208.67 (7)) | P33 / -16.3% | 3090701 -3.5% | 235.67 (49) | 167.7 vs 192.3 (15%) |
| 21-24 Jan | 215.33 / 207.67 (215.00 / 207.67) | 235.67 (7) (208.67 (7)) | P43 / -8.6%; P29 / -11.9% | +7.5% / +1.5% | 235.67 (58) | 183.7 / 175.0 vs 198.3 (13-15%) |
| 22-24 Jan (weekend) | not offered (min 3) | 244.00 (5) | | | 240.00 (43) | |
| 28-31 Jan | 214.00 / not returned (215.33 / not returned) | 174.83 (6) (195.50 (8)) | 3064856 P83 / +22.4% | +44.0% | 221.67 (54) | 182.0 vs 197.7 (11-14%) |
| 29-31 Jan (weekend) | not offered (min 3) | 233.50 (7) | | | 226.50 (45) | |

**What moved since yesterday:**
- **3-6 Jan went from P33 to P71** through the engine rise above. 5-7 Jan and 10-13 Jan are unchanged on our side.
- **15-18 Jan fell another 3.6% to P0**, entirely from the Airbnb last-minute layer.
- The 21-24 and 28-31 Jan medians moved through composition only.
- **Twin visibility rotated again**: today 3064856 is returned on 10-13 Jan and 3090701 is not; 3090701 is still missing on 28-31 Jan, and 3064856 on 16-19 Jan. Why is NOT CHECKED (a-amenities).
- On January weekends (8-10, 15-17, 22-24, 29-31 Jan) **P13 is not offered** because min 3 is set on those Fri-Sat nights (Reyhan 9 Dec). Comp medians there are £207.50-244.00 (n 5-7). This is reported, not proposed: weekend min stays are a policy/owner call.

**`recommend`** (60-day lead -1 pt):
- "raise +5%" at P0-P33: 5-7, 10-13, 15-18 and 16-19 Jan; and 21-24 Jan on 3090701.
- "hold" at P43-P83: 3-6 Jan, 3064856 on 21-24 Jan, and 28-31 Jan.

**Supported positioning (Reyhan's 16 Dec and 9 Dec DSOs are still live; a-reyhan-1612 and a-p13-base-0312):**
- **3-4 Jan: hold (0%), range -5% to 0%. This changes yesterday's +3%.**
  - One-line reason: the engine's OBA +10% overnight did more than the +3% we asked for, so 3-6 Jan now sits at P71 and +26% above the quality line.
  - Leave the -5% DSO on 3-4 Jan as it is.
- **5-7 Jan and 10-14 Jan: +3% (DSO -5% -> -2%), range 0% to +3%; unchanged.**
  - Estimates: 5-7 Jan about £202/n (P50, -6.6%); 10-13 Jan about £175/n (P56, +0.4%).
  - One-line reason: comps held for a fourth day while these stays sit at P33, so undoing the 16 Dec step is supported, but not more.
- **15-20 Jan: +5% (remove the 9 Dec -5%), range 0% to +10%; unchanged.**
  - Estimate: 15-18 Jan about £185/n, still P29, -7.5% vs the line.
  - One-line reason: the stay is P0, -24% vs median and 11-13% under the review-discounted line with flat comps.
  - The bigger lever is the channel layer: at 0.90 instead of 0.765, 15-18 Jan would be about £201/n, on the line (a-airbnb-rules / t-p13-los5).
- **21-27 Jan: hold (0%), range 0% to +5%.**
  - One-line reason: P29-P43, and +1.5% to +7.5% above the line; the median move is composition only.
- **28-31 Jan: hold (0%), range -5% to 0%, low confidence.**
  - One-line reason: P83 against a 6-id median that lost two dearer comps today; market occupancy is 11-14%.
- **a-p13-base-0312: keep base 270 (tenth day).**
  - At x0.926 (base 250), 10-13 Jan would be about £162/n (P22, -7.0%) and 5-7 Jan about £189/n (P33, -12.6%), with the comps steady.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 5 reviews; Airbnb capacity 6)

**Edit since yesterday:** Reyhan, 19 Dec 21:07:18Z, **3-7 Jan DSO -3% -> -5%, min 2**.
- Yesterday's supported move was the opposite: complete to 0% (a-p20-dec-0212, a-reyhan-1712 "complete to 0%").
- PriceLabs 3-7 Jan: 232/242/237/230/230 -> **227/234/229/223/222** (-2.1% to -3.5%).

**Other overrides** (from logs and prices; `get_listing_date_overrides` for P20 not pulled today):
- 26 Dec +100% min 1 (open).
- 16-27 Jan -5% min 3; 28-30 Jan min 2; 1-16 Feb -2% min 4.
- PriceLabs 18 Jan rose 204 -> 227 (engine; already pushed).

### Default stays, tonight, Christmas and NYE
| Stay | Ours | Comp median (n) | Wider 2-bed median (n) / our pctl | PriceLabs vs market |
|---|---|---|---|---|
| 20-21 / 20-22 Dec (tonight) | sold | - (0) / 301.25 (2) | 535.00 (13) / 340.00 (23) | 21 Dec 276 vs P50 219 (49%) |
| **22-24 Dec (Tue-Thu)** | sold | 293.00 (5) | 330.75 (32) | 270 / 285 vs P50 218 / 222 (43-46%) |
| **25-27 Dec (Fri-Sun)** | not offered (25 Dec booked, 27 Dec booked) | 356.25 (4) | 403.00 (23) | |
| **26 Dec (1 n)** | **544.00** (550.00), no strike today | - (0), 16th day | 429.00 (13) / **P54** | 514 (522) vs P90 409: above P90 (43%) |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | booked 27 Dec-3 Jan; **not returned on either stay** | 390.00 (1) / 390.00 (1) | 667.00 (15) / 682.50 (15) | 472 / 472 / 409 vs P50 253 / 250 / 237 (57-64%) |
| **19-21 Jan (30 days out)** | open, **not returned** (min 3) | 264.00 (7) | 269.25 (42) | 215 / 223 vs P50 188 / 186 (17%) |

- **NYE / t-p20-cxltext-1912:** P20 is absent from both NYE searches, which fits the 27 Dec-3 Jan stay still holding the Airbnb calendar. This is **not proof** that the stay is live (a block would look the same).
  - If it were cancelled and reopened at today's PriceLabs, the card would be about £436/n (30 Dec-1 Jan; estimate). That is P20 of the wider sample (median £667, n 15) and above the one kept comp (£390).
  - The like-for-like n is 1, so no NYE price call is made.
- **26 Dec: hold (0%), range -5% to 0%, low confidence.**
  - One-line reason: no like-for-like comp has been offered for 16 days; we are P54 of the wider one-night sample (n 13). The +100% stays confirm or revert (a-reyhan-0912).

### January: our percentile vs the 12 kept comps
| Stay | Ours today (yday) | Comp median (n) (yday) | Pctl / vs median | vs line x0.85 | Wider median (n) | PriceLabs avg vs mkt P50 (occ) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **226.00** (231.33), no strike (yday £790 -> £694) | 287.84 (10) (285.17) | **P20 / -21.5%** | **-7.6%** | 252.33 (66) | 230.0 vs 188.3 (21-29%) |
| 5-7 Jan (2 n) | 248.00 (254.00) | 276.25 (6) (264.00 (7)) | P33 / -10.2% | +5.6% | 262.75 (50) | 226.0 vs 185.5 (18-21%) |
| 8-10 Jan (weekend) | sold (8-15 Jan) | 264.00 (7) | | | 274.00 (44) | |
| 15-17 Jan (weekend) | not offered (15 Jan booked) | 296.50 (4) | | | 281.75 (38) | |
| **16-19 Jan** | **238.67** (241.33) | 294.67 (7) (287.84 (8)) | **P29 / -19.0%** | **-4.7%** | 266.67 (71) | 233.0 vs 186.0 (15-21%) |
| 21-24 Jan | 255.00, strike £839 -> £765 (254.00) | 265.50 (6) (269.34 (10)) | P50 / -4.0% | +13.0% | 270.00 (63) | 227.7 vs 189.0 (17-18%) |
| 22-24 Jan (weekend) | not offered (min 3) | 264.00 (7) | | | 290.00 (35) | |
| 28-31 Jan | 255.00, strike £896 -> £765 (256.67) | 287.84 (8) (281.00 (9)) | P25 / -11.4% | +4.2% | 262.17 (68) | 227.7 vs 191.7 (11-13%) |
| 29-31 Jan (weekend) | **283.00**, strike £651 -> £566 | 264.00 (7) | P57 / +7.2% | +26.1% | 281.75 (36) | 231.0 vs 193.0 (11-12%) |

**What moved since yesterday:**
- On our side: 3-6 Jan -2.3%, 5-7 Jan -2.4% (Reyhan's -5%); 16-19 Jan -1.1% (the 28-day window); 26 Dec -1.1% (engine 522 -> 514); 21-24 and 28-31 Jan within ±0.7%.
- Comps held. 6488364 kept its 19 Dec cut on 3-6 Jan (£200.33) and fell 3.1% on 21-24 Jan.

**`recommend`** (60-day lead +24 pts, tool quality +0.078) says "raise +17.8%" on every stay. I keep the x0.85 line, because 5 reviews prove little.

**Supported positioning:**
- **3-7 Jan: +5.3% (DSO -5% -> 0%), range 0% to +10%. Reyhan's 19 Dec 21:07Z edit: revert (for Corentin, confirm or revert).**
  - Estimates: 3-6 Jan about £235/n (P30, -18.3%, line -3.9%); 5-7 Jan about £257/n (P33, -7.0%).
  - One-line reason: 3-6 Jan was already P20 and under the review-discounted line with steady comps, and the extra -2% pushed it to -7.6% under the line, so no cut is supported.
- **16-27 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +5%; unchanged.**
  - Estimates: 16-19 Jan about £248/n (P29, -15.7%, on the line); 21-24 Jan about £266/n (P50, +0.1%).
  - One-line reason: 16-19 Jan is P29 and 4.7% under the line, while 21-24 Jan would land on the median.
- **28-30 Jan: hold (0%), range 0% to +5%.** One-line reason: P25-P57 across the two stays, and above the line.
- 8-15 Jan and 31 Jan-7 Feb are sold: no action.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). No logged edit 19-20 Dec.
- **Percentile, PriceLabs only** (Nearby Listings 1 BR, n=211; P25 161 / median 191; yesterday 160 / 194):

  | Date | Price (19 Dec) | Market P25 / P50 (P75 / P90) | Band | vs P50 | Market occ |
  |---|---|---|---|---|---|
  | 20 Dec | 115 (123 for 19 Dec) | 156 / 188 (237 / 274) | below P25 | -39% | 59% |
  | 22 Dec | 111 (115) | 151 / 186 (235 / 277) | below P25 | -40% | 44% |
  | 24 Dec | 120 (124) | 158 / 195 (240 / 286) | below P25 | -38% | 43% |
  | 26 Dec | 131 (136) | 168 / 204 (249 / 301) | below P25 | -36% | 48% |
  | 31 Dec | 190 (200) | 180 / 218 (270 / 348) | P25-P50 | -13% | 70% |
  | 1 Jan | 188 (198) | 169 / 200 (240 / 304) | P25-P50 | -6% | 60% |
  | 8 Jan | 139 (140) | 139 / 172 (210 / 255) | at P25 | -19% | 18% |
  | 10 Jan | 135 (135) | 129 / 167 (210 / 246) | P25-P50 | -19% | 17% |
  | 15 Jan | 144 (145) | 140 / 174 (211 / 247) | P25-P50 | -17% | 16% |
  | 19 Jan | 142 (156) | 128 / 168 (207 / 249) | P25-P50 | -15% | 20% |
  | 7 Feb | 160 (165) | 135 / 164 (216 / 254) | P25-P50 | -2% | 17% |
- The largest moves vs yesterday: 28 Dec 183 -> 165 (-9.8%), 4 Jan 136 -> 123 (-9.6%), 19 Jan 156 -> 142 (-9.0%), 29 Dec -7.1%, 27 Dec -6.7%, 31 Dec and 1 Jan -5.0%.
- **Supported: none (0%).** One-line reason: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). PriceLabs pushed it at 03:09Z. `get_user_logs` for P03 was not pulled.
- **Percentile, PriceLabs only, NOT like-for-like** (the daily bands mix all bedroom counts; 3 BR n=28: P25 362 / **P50 465** / P75 537 / P90 682, not date-specific):

  | Date | Price (19 Dec) | All-bedroom P25 / P50 (P75 / P90) | Band | vs P50 | Market occ | vs 3 BR P50 465 |
  |---|---|---|---|---|---|---|
  | 21 Dec | 198 (204) | 208 / 265 (332 / 399) | below P25 | -25% | 61% | -57% |
  | 22 Dec | 199 (203) | 201 / 269 (334 / 424) | below P25 | -26% | 55% | -57% |
  | 24 Dec | 236 (243) | 205 / 270 (347 / 447) | P25-P50 | -13% | 54% | -49% |
  | 26 Dec | 276 (287) | 247 / 308 (395 / 502) | P25-P50 | -10% | 63% | -41% |
  | 31 Dec | 429 (445) | 258 / 328 (421 / 515) | P75-P90 | +31% | 75% | -8% |
  | 1 Jan | 387 (395) | 231 / 288 (354 / 435) | P75-P90 | +34% | 61% | -17% |
  | 8 Jan | 266 (263) | 158 / 193 (243 / 300) | P75-P90 | +38% | 30% | -43% |
  | 15 Jan | 282 (283) | 161 / 200 (241 / 307) | P75-P90 | +41% | 31% | -39% |
  | 19 Jan | 252 (263) | 152 / 184 (224 / 293) | P75-P90 | +37% | 27% | -46% |
  | 7 Feb | 303 (301) | 161 / 199 (248 / 318) | P75-P90 | +52% | 23% | -35% |
- **Supported: none (0%).** One-line reason: intentional block, and the only 3-bed benchmark is not date-specific.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
These are not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-20)
- **Platform:** Airbnb. **Check date:** 2026-12-20 (per-stay times are in the last row and in `source`). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the comp was not returned for that stay (booked, min stay, or not offered).
- For our listings, "P__, ±%" is our percentile and our gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 20 Dec-21 Dec | 20 Dec-22 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 17 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  |  |  | 347.67 |  |  |  |  | 347.67 | 347.67 |  |  |  | 347.67 |  |  |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  | 207.0 | 207.0 | 207.0 |  |  |  | 223.33 | 244.0 | 244.0 | 235.67 |  | 235.67 | 235.67 | 244.0 | 244.0 | 244.0 | 235.67 | 244.0 |  | 244.0 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.86 (14) | no | Free parking; garden; free cancellation |  |  |  |  |  | 467.0 | 404.5 | 178.67 |  |  | 169.67 |  | 183.0 | 176.33 |  |  |  |  |  |  |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4 (12) | no | Private back garden; rating 4.27 (11) -> 4.0 (12) on 20 Dec |  |  |  |  |  |  |  | 177.33 |  | 200.0 | 174.33 | 207.5 | 180.33 | 177.0 | 200.0 | 201.5 | 203.5 | 184.67 | 212.0 | 188.0 | 215.0 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.74 (54) | yes | Superhost; 2 bath | 225.0 |  |  |  |  |  |  | 183.0 | 200.0 |  | 174.0 |  |  |  | 216.0 | 224.5 |  |  |  | 201.0 |  |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden | 195.0 |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 | 182.5 |  |  |  |  |  |  |  | 154.67 | 175.0 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  |  |  |  |  | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 | 208.67 | 233.5 | 233.5 | 233.5 | 208.67 | 233.5 |  | 233.5 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  |  |  |  |  | 459.0 | 477.0 | 444.67 | 477.0 | 456.67 | 450.67 | 459.0 | 446.5 | 433.5 | 430.33 | 450.0 | 430.33 | 450.0 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.47 (51) | no | Since 19 Dec (replaced 1016465248942791796); 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  |  |  | 245.33 |  | 245.33 |  |  |  |  | 143.67 |  | 150.33 |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 |  | 269.0 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | no | Paid parking; garden | 189.0 |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 | 182.5 |  |  |  |  |  |  |  | 161.67 | 182.5 |
| **Comp median (n)** | | | | | | **195.00** (3) | **207.00** (1) | **207.00** (1) | **207.00** (1) | - (0) | **467.00** (1) | **404.50** (1) | **178.67** (7) | **216.75** (6) | **216.75** (6) | **174.33** (9) | **207.50** (5) | **235.67** (7) | **222.17** (6) | **238.75** (6) | **238.75** (6) | **244.00** (5) | **235.67** (7) | **244.00** (5) | **174.83** (6) | **233.50** (7) |
| Wider 2-bed sample median (n) | | | | | | 195.00 (7) | 233.00 (12) | 221.75 (18) | 269.00 (11) | 248.00 (1) | 384.00 (5) | 381.25 (10) | 222.00 (40) | 222.00 (41) | 233.50 (41) | 215.67 (62) | 236.75 (42) | 235.67 (51) | 235.67 (49) | 233.50 (43) | 238.50 (41) | 240.75 (40) | 235.67 (58) | 240.00 (43) | 221.67 (54) | 226.50 (45) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.42 (12)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **207.00** P71, +15.9% | **199.00** P33, -8.2% [£398 total, originally £441] | not returned | not returned | not returned | **178.67** P0, -24.2% [£536 total, originally £604] | **186.00** P33, -16.3% | not returned | not returned | not returned | **207.67** P29, -11.9% | not returned | not returned | not returned |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **191.33** P71, +7.1% | **199.00** P33, -8.2% [£398 total, originally £441] | not returned | **171.33** P33, -1.7% | not returned | **178.67** P0, -24.2% [£536 total, originally £604] | not returned | not returned | not returned | not returned | **215.33** P43, -8.6% | not returned | **214.00** P83, +22.4% | not returned |
| Check time (UTC, 20 Dec) | | | | | | 06:57:35Z-06:57:35Z | 06:57:35Z-06:57:35Z | 06:57:35Z-06:57:36Z | 06:57:35Z-06:57:36Z | 06:57:36Z-06:57:36Z | 06:57:36Z-06:57:36Z | 06:57:37Z-06:57:37Z | 06:57:37Z-06:57:41Z | 06:57:37Z-06:57:39Z | 06:57:37Z-06:57:40Z | 06:57:38Z-06:57:43Z | 06:57:40Z-06:57:43Z | 06:57:41Z-06:57:45Z | 06:57:42Z-06:57:45Z | 06:57:44Z-06:57:46Z | 06:57:44Z-06:57:47Z | 06:57:46Z-06:57:48Z | 06:57:46Z-06:57:51Z | 06:57:47Z-06:57:50Z | 06:57:48Z-06:57:52Z | 06:57:49Z-06:57:52Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 20 Dec-21 Dec | 20 Dec-22 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 17 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  |  |  |  | 281.0 |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  | 281.0 |  | 281.0 |  |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | no | Terrace; free parking; free cancellation; reviews 25 -> 24 |  |  | 311.0 | 322.5 |  |  |  |  | 288.5 | 288.5 | 257.67 | 288.5 | 257.67 |  | 288.5 | 288.5 | 288.5 |  | 288.5 | 257.67 | 288.5 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  | 444.5 |  |  |  | 294.67 | 304.5 | 304.5 | 294.67 | 304.5 | 294.67 | 294.67 | 304.5 | 304.5 | 304.5 | 294.67 | 304.5 | 294.67 | 304.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  | 293.0 |  |  |  |  | 301.33 |  |  | 279.0 |  |  |  |  |  |  |  |  |  |  |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  |  | 382.67 |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  |  |  | 382.67 |  |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  | 244.5 | 244.5 | 281.0 |  |  |  |  | 247.0 | 247.0 | 227.0 |  |  |  | 247.0 | 247.0 | 247.0 | 227.0 | 247.0 | 227.0 | 247.0 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 333.33 |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  |  | 333.33 |  |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | no | Lift/paid parking/balcony; 3-6 Jan cut -28.8% on 19 Dec, held |  |  |  |  |  |  |  | 200.33 |  |  | 200.33 |  |  |  |  |  |  | 200.67 |  |  |  |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | yes | Lift/Thames view; Superhost; free cancellation |  |  | 188.0 |  |  |  |  | 178.33 |  | 188.0 | 174.67 | 188.0 | 174.67 | 174.67 | 188.0 | 185.5 | 187.0 |  | 198.0 | 179.0 | 195.0 |
| [757342335233586120](https://www.airbnb.co.uk/rooms/757342335233586120) | 0.7 | 4 | 4.86 (14) | no | Paid parking; townhouse |  |  |  |  |  |  |  | 250.0 | 264.0 | 264.0 | 250.0 |  |  |  | 264.0 | 264.0 | 264.0 | 250.0 | 264.0 |  | 264.0 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 358.0 | 390.0 | 390.0 |  | 390.0 | 390.0 | 298.33 | 310.0 | 335.0 |  | 335.0 | 315.0 | 306.67 | 322.5 | 310.0 | 310.0 | 306.67 | 335.0 | 306.67 | 335.0 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking; since 11 Dec |  |  |  |  |  |  |  | 229.0 | 231.5 | 231.5 | 229.0 |  | 229.0 | 229.0 | 231.5 | 231.5 | 231.5 |  | 231.5 |  | 231.5 |
| **Comp median (n)** | | | | | | - (0) | **301.25** (2) | **293.00** (5) | **356.25** (4) | - (0) | **390.00** (1) | **390.00** (1) | **287.84** (10) | **276.25** (6) | **264.00** (7) | **257.67** (11) | **296.50** (4) | **287.84** (8) | **294.67** (7) | **264.00** (7) | **264.00** (7) | **264.00** (7) | **265.50** (6) | **264.00** (7) | **287.84** (8) | **264.00** (7) |
| Wider 2-bed sample median (n) | | | | | | 535.00 (13) | 340.00 (23) | 330.75 (32) | 403.00 (23) | 429.00 (13) | 667.00 (15) | 682.50 (15) | 252.33 (66) | 262.75 (50) | 274.00 (44) | 243.67 (72) | 281.75 (38) | 255.33 (70) | 266.67 (71) | 260.25 (52) | 269.50 (40) | 269.25 (42) | 270.00 (63) | 290.00 (35) | 262.17 (68) | 281.75 (36) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (5)** | | 6 | | no | | not returned | not returned | not returned | not returned | **544.00** | not returned | not returned | **226.00** P20, -21.5% | **248.00** P33, -10.2% | not returned | not returned | not returned | not returned | **238.67** P29, -19.0% | not returned | not returned | not returned | **255.00** P50, -4.0% [£765 total, originally £839] | not returned | **255.00** P25, -11.4% [£765 total, originally £896] | **283.00** P57, +7.2% [£566 total, originally £651] |
| Check time (UTC, 20 Dec) | | | | | | 06:57:51Z-06:57:51Z | 06:57:52Z-06:57:52Z | 06:57:52Z-06:57:54Z | 06:57:52Z-06:57:53Z | 06:57:53Z-06:57:54Z | 06:57:53Z-06:57:54Z | 06:57:54Z-06:57:55Z | 06:57:54Z-06:57:59Z | 06:57:55Z-06:57:58Z | 06:57:55Z-06:57:57Z | 06:57:55Z-06:58:01Z | 06:57:58Z-06:58:01Z | 06:57:59Z-06:58:03Z | 06:58:00Z-06:58:04Z | 06:58:01Z-06:58:04Z | 06:58:02Z-06:58:05Z | 06:58:04Z-06:58:07Z | 06:58:05Z-06:58:09Z | 06:58:05Z-06:58:08Z | 06:58:06Z-06:58:10Z | 06:58:07Z-06:58:10Z |

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **Thin like-for-like sets:**
   - n=0: P20 tonight and 26 Dec (16th day).
   - n=1: P13 20-22, 22-24 and 25-27 Dec and both NYE stays; P20 both NYE stays.
   - n=2-5: P13 tonight (3), 15-17 / 19-21 / 22-24 Jan (5); P20 20-22 Dec (2), 25-27 Dec / 15-17 Jan (4), 22-24 Dec (5).
   - The 1-2 night holiday stays have no usable like-for-like median.
3. **The Airbnb layer (0.765 within 28 days, 0.900 beyond) and P20's £150 Airbnb cleaning fee are inferred from exact numeric fits**, not seen. Smoobu Airbnb pricing rules and the Airbnb price breakdowns are NOT CHECKED (a-airbnb-rules).
4. **The cause of the P13 OBA +10% on 3-4 Jan** (why only those nights) is NOT CHECKED; the "nearest OBA lead window" explanation is an inference. `reason=true` was pulled for 3090701 only; the smaller 3064856 rise (197/194) was not broken down.
5. **"Not returned = booked" is weak** (comps come and go day to day). The P20 absence on NYE stays does not prove the 27 Dec-3 Jan stay is live (t-p20-cxltext-1912). Why our P13 twins alternate in search results is NOT CHECKED.
6. P20 `get_listing_date_overrides` was not pulled today; P20 overrides other than 3-7 Jan are carried from yesterday plus the log (one entry). `get_user_logs` for P03 was not pulled.
7. P20 Airbnb capacity is 6 vs 4 in policy (day 32); who changed it is NOT CHECKED. 3090701's Airbnb mapping is still "likely" (policy `listing_facts.P13.ids`).
8. **Supported-move figures are estimates** using the fitted card model (PriceLabs x 0.765 / 0.900 + £150), with the DSO change applied to every night of the stay.
9. P02 and P03 percentiles are PriceLabs only, and P03's daily bands mix bedroom counts. P16, P18 and P19 have no data (second account). P02, P03 and P10 have no sellable nights.
