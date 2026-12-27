# Competitor positioning: WEST + HERTS (D = 2026-12-27)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (carried, as on 25-26 Dec).

## Headline
- **New P13 saves, 26 Dec 19:56:12-19:56:16Z (Reyhan, one IP address on one login): DSO -8% min 3 on 8-9 Jan and on 15-31 Jan, saved on 3064856 and copied from parent to 3090701 (and to the Vrbo copy 12037152).** They explain the P13 pushes at 19:56:36Z / 19:56:37Z. Live overrides re-read on 3064856: 15-31 Jan and 8-9 Jan now -8% min 3 (updated 26 Dec 19:56:16Z / 19:56:12Z); 10-14 Jan still -8% min 2 (21 Dec); 3-7 Jan -8% min 2 (21 Dec); 28 Dec-2 Jan -3% / -5% (Oct / Dec, sold or blocked).
  - Effect in prices.csv 26 -> 27 Dec (both twins identical on 15-24 Jan): 15-24 Jan -£4-6 a night (15 Jan 169 -> 164); 25 Jan 178 -> 162; 26-31 Jan -£5; 8-9 Jan 167 / 165 -> 152 / 151 on 3064856.
  - The previous level was **not read**. The price ratios (0.97 on 15-24 and 26-31 Jan, 0.91 on 25 Jan and 8-9 Jan) fit **-5% -> -8%** and **0% -> -8%**: an inference.
  - **No P02, P03 or P20 save.** Listing logs (all listings, 26-27 Dec) show 11 entries: the 4 P13 entries above plus their Vrbo copies, P05 4-9 and 12-31 Jan -10%, P06 26 Dec +15% and P12 27 Dec +15%. Group and account logs: 0 entries. So the P02 push at 27 Dec 00:11:54Z and the P03 Channex push at 05:16:47Z had **no logged save** behind them. P20 overrides were not re-pulled (no log entry).
- **P13 10-20 Jan call: 15-18 Jan is P0 for an eleventh day and now further under the line.** Both twins 175.33 (yday 179.33) vs comp median 240.50 (n 6, same-id flat 245.33): **P0 / -27.1%, 14.3% (3064856) / 17.2% (3090701) under the quality line.** 10-13 Jan: 3064856 167.00 P25 / -16.0% (-1.2% vs line); 3090701 174.33 P38 / -12.3%. The comps do not support the 26 Dec deepening. Supported: **15-20 Jan -8% -> 0% on 3064856 and -8% -> -1% on 3090701; 10-14 Jan -8% -> -5% / -6%.** That keeps the twins distinct and undoes only PriceLabs cuts.
- **P20 sold 17-22 Jan (Airbnb, made 26 Dec): room £868.70 = £173.74 a night; £203.74 a night with the £150 cleaning.** That is **P29-P40 / -16.3% to -16.9%** vs the overlapping 2-night comp medians (18-20, 19-21, 20-22 Jan: 243.50 / 243.50 / 245.25), **1.6-2.3% under the x0.85 line**.
  - Room = **0.843 of PriceLabs** at 26 Dec (17-21 Jan 198 + 196 + 207 + 215 + 215 = £1,031, with Reyhan's -8% DSO and the OBA -10% in it), and 0.775 of the same nights without the DSO.
  - It does **not** fit the card model: inside 28 days the model predicts 0.765 (£788.72 room). The Airbnb breakdown is NOT CHECKED (a-airbnb-rules).
  - Without the -8% DSO the list would have been about £89.65 higher (1,031 / 0.92). At 0.843 that is **about £76 of room** (estimate, and only if it would still have sold).
  - **16 Jan is now a 1-night orphan** (8-16 Jan checks out on the 16th, 17-22 Jan arrives on the 17th): open at £213 with min 3, so it cannot sell. Numbers only, for t-gapfill-2012.
  - 16-19 and 21-24 Jan are no longer priced (sold). Only 3-7 Jan and 22-30 Jan are open inside the 30 days.
- **Comp market: flat.** The same-id medians are 0.0% on 20 of 22 P13 stays and 23 of 25 P20 stays (P13 10-13 Jan -3.0% and 31 Dec-2 Jan -1.6%; P20 27-29 Dec -5.0% and 15-17 Jan -0.8%). Biggest single move: 6488364 -9.1% on 27-29 Dec. 2 rating changes, both on P20 comps: 6488364 4.56 (18) -> 4.58 (19) and 1452860543390941869 4.57 (77) -> 4.58 (78). PriceLabs 2-BR daily P50 averages -0.4% (P13) and -0.9% (P20) vs 26 Dec.

## Sources and method
- **Policy read** (`data/policy.json`). Nothing it settles is raised: P02 / P03 blocks, P13 as one flat listed twice (twin prices must stay slightly different, never identical), 15% / 20% stay discounts, Booking.com booster.
- **Read-only. 9 PriceLabs get_* calls, one per message, all HTTP 200. No update, delete, accept, refresh or sync call.**
  1. `get_user_logs` listing (3064856, 3090701, 2999946, 3547481; 26-27 Dec): 4 entries (P13).
  2. `get_user_logs` group: 0 entries.
  3. `get_user_logs` account: 0 entries.
  4. `get_user_logs` listing, all listings (to catch a P03 Channex save): 11 entries, none on P02 / P03 / P20.
  5. `get_listing_date_overrides` 3064856, 27 Dec-25 Feb.
  6. `get_listing_neighborhood_market` P13 2-BR (n 116): 179 / **214** / 258 / 355 (26 Dec 179 / 213 / 259 / 356).
  7. `get_listing_neighborhood_market` P20 2-BR (n 153): 204 / **251** / 318 / 401 (26 Dec 206 / 252 / 319 / 410). Market occupancy is 18.1% on average over 60 dates (26 Dec 19.2%).
  8. `get_listing_neighborhood_market` P02 1-BR (n 210): 156 / 190 / 230 / 268.
  9. `get_listing_neighborhood_market` P03 3-BR (n 28): 355 / 433 / 520 / 659.
- **Airbnb live searches:** 56 map-box searches (28 stays x 2 areas), 2026-12-27 06:57:08-06:57:57Z; **0 failed pages**; every result card had a price line. Same setup as 18-26 Dec: same centres, about ±1 km, 4 adults (search parameter), entire home, 2+ bedrooms, GBP.
- **Listing pages:** 26 (23 comps + 3 of ours), 06:58:38-06:58:56Z; **26 of 26 HTTP 200**.
- **Stays (today is Sunday):** tonight 27-28 Dec, 27-29 and 28-30 Dec; **29-31 Dec (next Tue-Thu)**; NYE 30 Dec-1 Jan and 31 Dec-2 Jan; **1-3 Jan (next Fri-Sun)**; **26-29 Jan (new: D+30)**, 25-28 Jan kept; January weekends 8-10, 15-17, 22-24, 29-31 Jan plus the carried January stays; **half-term 15-18 Feb**; 5-7, 12-14, 19-21 Feb. 26-27 and 26-28 Dec dropped (past).
- **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed).
- **Method (unchanged).** Price = Airbnb displayed total / nights, **cleaning included**, taxes not shown separately. Quality line = comp median x (1 + `quality_premium`): 3090701 4.46 (13) -> -0.12; 3064856 4.21 (14) -> -0.15 (cap). P20 5.0 (6): the tool gives +0.118, but I keep the judgement line x0.85 (6 reviews; a-p20-conversion). `recommend` uses 60-day occupancy from `pl_kpis.csv` 27 Dec: **P13 13% vs 22% (lead -9 pts; was -8)**, **P20 38% vs 19% (+19; was +22)**.
- **Card model: 22 of 22 of our cards fit within £1.50**: PriceLabs x 0.765 per night inside 28 days (to 24 Jan) and x 0.900 beyond, + £150. Example: P13 15-18 Jan (164 + 167 + 160) x 0.765 + 150 = 525.6 (seen £526); P20 26-29 Jan 629 x 0.900 + 150 = 716.1 (seen £717).
- **Day-over-day** against the 26 Dec comp-west rows in `data/snapshots/2026-12-26/comps.csv`: **266 matching id-stay pairs**.
- **comps.csv:** `data/snapshots/2026-12-27/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 26 Dec 11-column header and appended **2,262 rows**: kept comps P13 131, P20 160; ours `P13:ours` 16, `P20:ours` 6; wider 2-bed sample `P13:wide` 910, `P20:wide` 1,039.
- **Recompute check** (`snapshot.load('2026-12-27')` + `positioning.comp_summary`): P20 3-6 Jan n 10, median 274.335, ours 214.67, P30, -21.7%; P13 15-18 Jan n 6, median 240.50, ours 175.33, P0, -27.1%; P13 10-13 Jan n 8, median 198.83, ours 167.00, P25, -16.0%.

## Comp sets
- **No replacement today (t-comps).** All 23 kept comps were returned on at least 3 stays, and all pages answered HTTP 200. P13 keeps 11 ids, P20 keeps 12. Three kept-comp id-stays from yesterday were not returned (P13 1014671215040555613 on 10-13 Jan; 1436773605049626293 on 15-18 and 16-19 Jan).
- **Ratings.** Ours unchanged: P13 3090701 4.46 (13), 3064856 4.21 (14); P20 5.0 (6). Comp medians: P13 4.76 / 17 reviews; P20 4.705 / 20. Review gaps: P13 -4 / -3; P20 -14.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)
**Moves 26 -> 27 Dec:** the saves above on 8-9 and 15-31 Jan. Also engine moves with no save: 3-7 Jan -£9-11 on 3064856 (3 Jan 160 -> 149) and -£6 on 3090701 (185 -> 179, which matches yesterday's pending 178 being pushed at 19:56:36Z); 3090701 10 Jan 153 -> 174; 24 Feb -£34 / -£40 (lead-time step). PriceLabs prices are identical on both twins on 11-24 Jan (and 15-24 Jan carry the same copied DSO): policy wants them slightly different.

| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n); same-id | Pctl / vs median | vs quality line | Wider median (n) | PL avg vs 2-BR mkt P50; mkt occ |
|---|---|---|---|---|---|---|
| 27-28 Dec (tonight) / 27-29 / 28-30 Dec | sold / blocked (to 2 Jan) | - (0) | | | 276.00 (1) / 239.25 (4) / 284.75 (4) | 279; 79-82% |
| **29-31 Dec (Tue-Thu)** | sold | - (0) | | | 299.25 (4) | 287.7; 81/73% |
| NYE 30 Dec-1 Jan / 31 Dec-2 Jan | sold | 467.00 (1) / 370.00 (1); same-id 0.0% / -1.6% | | | 467.00 (3) / 351.25 (6) | 74% / 62% |
| **1-3 Jan (Fri-Sun)** | sold | - (0) | | | 249.75 (16) | 220.7; 62/44% |
| **3-6 Jan** | **163.67** / **186.33** (171.67 / 191.33) | 177.33 (9); same-id flat | **P22 / -7.7%; P67 / +5.1%** | +8.6% / +19.4% | 208.00 (46) | 148.3 / 178.0 vs 183.3; 28/28/25% (3 Jan STLY 40%) |
| 5-7 Jan | 188.00 / 210.50 (195.50 / 215.00) | 201.50 (7); same-id flat | P29 / -6.7%; P86 / +4.5% | +9.8% / +18.7% | 205.50 (44) | 182.6; 25/22% |
| 8-10 Jan (wknd) | not offered (min 3) | 201.00 (6); flat | | | 214.75 (42) | 189.7 |
| **10-13 Jan** | **167.00** / **174.33** (168.33 / not returned) | 198.83 (8); same-id -3.0% | **P25 / -16.0%; P38 / -12.3%** | **-1.2% / -0.4%** | 207.33 (59) | 182.9; 19/17/17% (10 Jan STLY 16%) |
| **15-18 Jan** | **175.33 / 175.33** (179.33 / 179.33) | 240.50 (6); same-id flat 245.33 | **P0 / -27.1%, eleventh day at P0** | **-14.3% / -17.2%** | 225.00 (55) | 178.6; 18/24/21% (15 Jan STLY 16%) |
| 16-19 Jan | not returned / 175.00 (179.00 / 179.00) | 235.67 (5); same-id flat 291.67 (n 4) | P0 / -25.7% | -15.6% (3090701) | 228.33 (45) | 175.5 |
| **21-24 Jan** | **179.33 / 179.33** (182.33 / 182.33) | 208.67 (7); flat | **P14 / -14.1%** (was P12) | +1.1% / -2.3% | 216.00 (57) | 181.1; 19/16/19% (21 Jan STLY 9%) |
| 22-24 Jan (wknd) | not offered (min 3) | 244.00 (5); flat | | | 244.00 (43) | |
| 25-28 Jan | 204.33 / 200.67 (212.00 / 207.00) | 208.67 (7); flat | **P43 / -2.1%; P43 / -3.8%** (was P64 / P55) | +15.2% / +9.3% | 214.50 (62) | 173.7; 13% |
| **26-29 Jan (D+30, new)** | **209.00 / 203.67** | 187.67 (11) | **P64 / +11.4%; P55 / +8.5%** | +31.0% / +23.3% | 211.67 (64) | 174.5; 13% (26 Jan STLY 4%) |
| 28-31 Jan | 211.33 / not returned (215.33 / 210.33) | 218.00 (8); same-id flat 235.67 | P50 / -3.1% | +14.0% | 215.67 (59) | 179.8; 13-16% |
| 29-31 Jan / 5-7 / 12-14 / 19-21 Feb | not offered (min 3-4) | 233.50 (5) / 238.75 (4) / 244.00 (5) / 246.50 (5); flat | | | | |
| **15-18 Feb (half-term)** | **not returned on either twin** (213.00 / 208.33) | 208.67 (7); same-id flat 207.33 | | | 225.83 (64) | 193.0; 18/15/10% (15 Feb STLY 12%) |

**`recommend`** (lead -9 pts): **fix-listing (0%) on every priced stay**, with the reason "behind market while already at P0: conversion/visibility problem, not price". The one exception is "lower -7%" on 3090701 5-7 Jan (P86). I do not support it: the same flat is on sale at P29 through 3064856 on that stay, so a cut would only undercut our own twin.

**Supported positioning (P13):**
- **10-14 Jan: +3.3% (DSO -8% -> -5% on 3064856, -6% on 3090701), range 0% to +5% (a-reyhan-2012), unchanged.** 10-13 Jan at -5% is about £170.60 a night: P38 / -14.2%, +0.9% over the line. Reason: 10-13 Jan is at the line with flat comps; undo only the extra cut.
- **15-20 Jan: +8.7% on 3064856 (-8% -> 0%) and +7.6% on 3090701 (-8% -> -1%), range +3% to +9% (a-reyhan-1612, now against the 26 Dec 19:56Z save: confirm or revert).** 15-18 Jan would be about £186.09 a night: P17 / -22.6%, still 9.0% under the line. Reason: P0 on flat comps for eleven days, and the deeper cut only moved us further under the line. It also keeps the twins distinct.
- **21-24 Jan: -8% -> -5% (undo the 26 Dec deepening), range -5% to 0%.** At -5% it is about £183.24 a night: P14 / -12.2%, +3.3% over the 3064856 line. Reason: it was P12-P25 before the save, and the comps are flat.
- **25-31 Jan: hold at -8%, range -8% to -5%.** 25-28 Jan P43 and 26-29 Jan P55-P64, 9-31% over the lines, with a -9 pt lead. The cut is not contradicted. Do not deepen it.
- **8-9 Jan (0% -> -8%, inference): no call.** It is not sellable alone (min 3). At -8%, 8-10 Jan would be about £190.90 a night, 5% under the 201.00 median and +11.7% over the line.
- **3-7 Jan: hold (0%).** The twins sit at P22 / P67 and are 9-19% over their lines.
- **15-18 Feb half-term:** neither twin was returned today (yesterday P62 / P50). Cause NOT CHECKED (the rotation, as in a-amenities). Comp median 208.67 (n 7). t-feb-compression-2312's +5% on 15-16 Feb is not contradicted.
- **a-p13-base-0312: keep base 270.**
- **Sizing (estimate, P13 next_30 27%):** 15-20 Jan +£86 list (3064856, 988 / 0.92) x 0.765 x 0.27 = **£18**; 10-14 Jan +£25 x 0.765 x 0.27 = **£5**; 21-24 Jan +£22 x 0.765 x 0.27 = **£4**. Total **£27** (one flat: sized on one twin only).

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6)
**Moves 26 -> 27 Dec (no save; overrides last read 26 Dec, unchanged since 23 Dec 21:02:52Z):** engine only, ±£1-7 on most nights. 3-7 Jan: £1,063 -> **£1,053**. 24 Feb 232 -> 215 (lead-time step). 26 Dec Blocked night has passed. PriceLabs prices.csv still shows **17-22 Jan open** (available True; push 26 Dec 07:25:21Z came before the booking), so PriceLabs had not registered the sale at the snapshot (for the PriceLabs auditor).

| Stay | Ours today (yday) | Comp median (n); same-id | Pctl / vs median | vs line x0.85 | Wider median (n) | PL avg vs 2-BR mkt P50; mkt occ (STLY) |
|---|---|---|---|---|---|---|
| 27-28 Dec (tonight) to 1-3 Jan | sold (27 Dec-3 Jan) | 413.75 (2) / 390.00 (1) x4 / 362.50 (1) | | | 500.00 (9) to 611.00 (11) | 68-77% |
| **3-6 Jan** | **214.67**, strike £731 -> £644 (217.33) | 274.34 (10); same-id flat 281.00 | **P30 / -21.7%** | **-7.9%** | 247.33 (63) | 215.0 vs 204.3; 35/29/25% (3 Jan STLY 27%) |
| 5-7 Jan | 231.50, strike £519 -> £463 (231.50) | 243.50 (7); flat | P29 / -4.9% | +11.8% | 253.00 (49) | 204.5 vs 197.9 |
| 8-16 Jan | sold | | | | | |
| 16-17 Jan | **1-night orphan**, £213, min 3 (unsellable) | not searched | | | | 16 Jan 16% (13%) |
| **17-22 Jan (sold 26 Dec)** | **£203.74 all-in a night** (room £173.74 + £30 cleaning share) | 243.50 (7) / 243.50 (5) / 245.25 (6) on 18-20 / 19-21 / 20-22 Jan | **P29-P40 / -16.3% to -16.9%** | **-1.6% to -2.3%** | 253-272 | 11-14% |
| 22-24 Jan (wknd) | not offered (min 3) | 243.50 (7); flat | | | 279.50 (40) | 208.6 |
| **25-28 Jan** | 233.33, strike £813 -> £700 (233.33) | 255.00 (10); same-id flat 229.00 (n 9) | **P50 / -8.5%** (was P56 / +1.9% on composition) | +7.6% | 248.50 (76) | 203.7 vs 205.4; 9-10% (10%) |
| **26-29 Jan (D+30, new)** | **239.00**, strike £824 -> £717 | 281.00 (9) | **P44 / -14.9%** | +0.1% | 245.17 (70) | 209.7 vs 206.0; 9-10% (26 Jan STLY 10%) |
| 28-31 Jan | 256.33 (258.67) | 228.33 (6); flat | P83 / +12.3% | +32.1% | 245.67 (61) | 229.0 vs 211.2 |
| **29-31 Jan (wknd)** | **285.50** (288.00) | 245.25 (6); flat | **P83 / +16.4%** | +37.0% | 287.25 (34) | |
| 5-7 Feb | sold (31 Jan-7 Feb) | 303.50 (5) | | | 300.00 (37) | |
| 12-14 Feb / **15-18 Feb (half-term)** / 19-21 Feb | not offered (min 4) | 251.00 (5) / **271.34 (12)**, same-id flat 281.00 / 303.50 (5) | | | 301.25 / 278.33 (71) / 319.25 | 15 Feb 7.5% (12.5%) |

**`recommend`** (lead +19 pts, tool quality +0.118): **"raise +21.8%"** on every priced stay below P75 ("booked +19% vs market but priced at P30: under-priced"), and "raise +5%" on 28-31 Jan (P83). I keep the x0.85 line (a-p20-conversion).

**Supported positioning (a-p20-dec-0212; against Reyhan's 23 Dec saves, confirm or revert under a-reyhan-2312):**
- **3-7 Jan: +11.1% (DSO -10% -> 0%), range +5.6% to +11.1%, unchanged.** £1,053 -> about £1,170. 3-6 Jan would be about £232.75 a night: P30 / -15.2%, 0.2% under the line. Reason: 8% under the line, same-id comps flat, and the 3 Jan market is 35% vs 27% STLY.
- **16-21 Jan: moot.** Sold 17-22 Jan at the cut price (above). 16 Jan orphan: numbers only (t-gapfill-2012).
- **22-23 Jan: -8% -> 0%, range -4% to 0%, unchanged.** No priced stay of ours today (min 3). Card estimate for 22-25 Jan at today's level: (222 + 226 + 199) x 0.765 + 150 = £644.96, so £214.99 a night. That is 11.7% under the 22-24 Jan median (243.50, n 7), 3.9% above the x0.85 line.
- **24-27 Jan: -8% -> -4%, range -8% to 0%, unchanged.** 25-28 Jan at -4% would be about £241.27 a night: P50 / -5.4% (+5.4% vs the same-id 229.00). 26-29 Jan today sits just on the line (+0.1%) against a median of 281.00 (n 9).
- **28-30 Jan: hold (0%), range 0% to +5%.** P83 and 32-37% over the line.
- **February: no call** (min 4, t-p20-minstay-2711). Half-term 15-18 Feb is not offered; comp median 271.34 (n 12), same-id flat.
- **Sizing (estimate; next_30 53%, next_60 38%):** 3-7 Jan +£117 x 0.765 x 0.53 = **£47**; 22-23 Jan +£39 x 0.765 x 0.53 = **£16**; 24-27 Jan +£35 list (24 Jan x 0.765, 25-27 Jan x 0.900) x 0.38 = **£12**. Total **£75** (yesterday £129 plus an £89 OBA offset). The 16-21 Jan part (£109) is gone: those nights sold at the cut.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). No logged save 26-27 Dec, so the 27 Dec 00:11:54Z push had no save behind it.
- PriceLabs only (Nearby Listings, 1-BR daily bands, n 210):

| Date | Price today (yday) | 1-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 28 Dec | 137 (137) | 169.7 / 206.3 (259.8 / 299.2) | below P25 | -34% | 72% (71%) |
| 31 Dec | 157 (159) | 173.8 / 213.3 (269.2 / 346.0) | below P25 | -26% | 77% (71%) |
| 1 Jan | 149 (150) | 166.4 / 196.9 (239.1 / 300.5) | below P25 | -24% | 65% (55%) |
| 8 Jan | 121 (123) | 134.4 / 169.5 (209.4 / 247.2) | below P25 | -29% | 22% (37%) |
| 10 Jan | 119 (121) | 127.5 / 166.4 (209.0 / 244.9) | below P25 | -28% | 20% (33%) |
| 15 Jan | 144 (144) | 132.8 / 169.5 (209.4 / 243.0) | P25-P50 | -15% | 20% (37%) |
| 22 Jan | 150 (151) | 135.2 / 171.1 (207.8 / 247.7) | P25-P50 | -12% | 23% (26%) |
| 26 Jan (D+30) | 140 (155) | 126.6 / 163.3 (200.6 / 248.1) | P25-P50 | -14% | 19% (20%) |
| 5 Feb | 166 (168) | 138.5 / 168.4 (210.6 / 255.0) | P25-P50 | -1% | 22% (18%) |
| 12 Feb | 170 (170) | 144.5 / 174.2 (216.4 / 255.3) | P25-P50 | -2% | 22% (17%) |
| 16 Feb (half-term) | 161 (161) | 137.7 / 170.3 (222.5 / 255.5) | P25-P50 | -5% | 19% (18%) |
| 19 Feb | 172 (171) | 147.7 / 178.1 (222.7 / 260.6) | P25-P50 | -3% | 19% (15%) |

- Engine moves: 11 Jan 135 -> 123 and 26 Jan 155 -> 140 (the lead-time step), other nights ±£1-3.
- **Supported: none (0%), because of the intentional block.**

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). Pushed 27 Dec 05:16:47Z with no logged save (the all-listing, group and account logs have no P03 entry).
- 3-BR daily bands (n 28): **below P25 on 56 of 60 dates.**

| Date | Price today (yday) | 3-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 28 Dec | 303 (294) | 443.8 / 739.5 (835.8 / 905.8) | below P25 | -59% | 75% (77%) |
| 31 Dec | 332 (334) | 386.7 / 616.4 (800.0 / 1021.6) | below P25 | -46% | 76% (77%) |
| 1 Jan | 316 (326) | 385.2 / 496.1 (636.7 / 838.2) | below P25 | -36% | 64% (43%) |
| 8 Jan | 224 (231) | 331.3 / 345.3 (378.1 / 434.8) | below P25 | -35% | 19% (23%) |
| 10 Jan | 212 (218) | 261.7 / 304.3 (358.8 / 416.0) | below P25 | -30% | 12% (15%) |
| 15 Jan | 277 (279) | 320.3 / 343.8 (406.3 / 455.0) | below P25 | -19% | 24% (23%) |
| 22 Jan | 291 (289) | 310.8 / 341.8 (396.9 / 471.5) | below P25 | -15% | 27% (21%) |
| 26 Jan (D+30) | 252 (262) | 272.7 / 315.6 (378.1 / 452.8) | below P25 | -20% | 16% (0%) |
| 5 Feb | 316 (315) | 337.9 / 375.8 (459.8 / 532.8) | below P25 | -16% | 27% (6%) |
| 12 Feb | 348 (347) | 339.9 / 370.3 (451.6 / 562.8) | P25-P50 | -6% | 33% (13%) |
| 16 Feb (half-term) | 276 (277) | 316.8 / 346.9 (414.9 / 499.7) | below P25 | -20% | 0% (0%) |
| 19 Feb | 319 (319) | 339.9 / 370.3 (464.1 / 553.5) | below P25 | -14% | 15% (7%) |

- **Supported: none (0%), because of the intentional block.** n = 28, so the bands are indicative only.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-27)
- **Platform:** Airbnb. **Check date:** 2026-12-27 (per-stay times in the last row and in the `source` column of comps.csv). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the listing was not returned for that stay (booked, min stay, or not offered).
- For our rows, "P__, ±%" is our percentile and our gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 27 Dec-28 Dec | 27 Dec-29 Dec | 28 Dec-30 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  |  |  | 338.0 |  |  | 347.67 |  | 347.67 | 347.67 |  |  |  |  | 347.67 |  | 347.67 | 347.67 | 347.67 |  |  |  | 347.67 |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  |  |  |  |  |  |  | 198.67 | 207.0 | 207.0 | 223.33 | 244.0 | 235.67 | 235.67 | 244.0 | 244.0 | 244.0 | 244.0 |  | 244.0 |  | 235.67 | 235.67 |  | 244.0 | 244.0 | 235.67 | 244.0 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.87 (15) | no | Free parking; garden; free cancellation |  |  |  |  | 467.0 | 370.0 |  | 169.67 |  |  | 169.67 |  |  |  |  |  |  |  |  |  |  | 169.67 |  |  |  |  | 169.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4 (12) | no | Private back garden; rating 4.0 |  |  |  |  |  |  |  | 177.33 | 201.5 | 200.0 | 174.33 | 207.5 | 180.33 | 177.0 | 201.5 |  | 205.0 | 208.5 | 184.67 | 212.0 | 184.0 | 184.67 | 188.0 | 215.0 | 227.0 | 239.5 | 206.0 | 246.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 2 bath |  |  |  |  |  |  |  | 183.67 | 194.0 |  | 163.67 |  |  |  | 202.5 | 203.5 | 205.5 |  | 199.67 |  |  | 187.67 | 200.33 |  |  |  |  |  |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 |  |  |  |  |  |  |  |  |  |  |  | 135.67 | 154.67 |  |  |  |  |  |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  |  |  |  | 177.0 | 202.0 | 202.0 |  | 233.5 | 208.67 |  | 233.5 | 233.5 | 233.5 |  | 208.67 | 233.5 | 208.67 | 208.67 |  | 233.5 | 233.5 | 233.5 | 208.67 | 233.5 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  |  |  |  | 394.33 | 433.5 | 477.0 | 444.67 | 477.0 | 456.67 | 450.67 | 459.0 | 459.0 | 459.0 | 468.0 | 456.67 | 477.0 | 428.0 | 419.33 | 430.33 | 450.0 |  | 450.0 |  | 450.0 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.46 (52) | no | 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  |  |  | 245.33 |  | 245.33 | 203.67 |  |  |  |  | 136.0 |  | 125.0 | 125.0 |  |  |  |  | 162.67 |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 |  | 254.33 | 269.0 | 254.33 | 254.33 | 254.33 | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.76 (17) | no | Paid parking; garden |  |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 161.67 | 182.5 |  |  |  |  |
| **Comp median (n)** | | | | | | - (0) | - (0) | - (0) | - (0) | **467.00** (1) | **370.00** (1) | - (0) | **177.33** (9) | **201.50** (7) | **201.00** (6) | **198.83** (8) | **238.75** (4) | **240.50** (6) | **235.67** (5) | **238.75** (6) | **244.00** (5) | **238.75** (6) | **244.00** (3) | **208.67** (7) | **244.00** (5) | **208.67** (7) | **187.67** (11) | **218.00** (8) | **233.50** (5) | **238.75** (4) | **244.00** (5) | **208.67** (7) | **246.50** (5) |
| Wider 2-bed sample median (n) | | | | | | 276.00 (1) | 239.25 (4) | 284.75 (4) | 299.25 (4) | 467.00 (3) | 351.25 (6) | 249.75 (16) | 208.00 (46) | 205.50 (44) | 214.75 (42) | 207.33 (59) | 239.25 (42) | 225.00 (55) | 228.33 (45) | 238.50 (41) | 243.00 (39) | 231.25 (42) | 244.00 (39) | 216.00 (57) | 244.00 (43) | 214.50 (62) | 211.67 (64) | 215.67 (59) | 233.50 (41) | 244.00 (41) | 254.00 (36) | 225.83 (64) | 245.25 (42) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.46 (13)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **186.33** P67, +5.1% [£559 total, originally £631] | **210.50** P86, +4.5% [£421 total, originally £469] | not returned | **174.33** P38, -12.3% | not returned | **175.33** P0, -27.1% | **175.00** P0, -25.7% [£525 total, originally £591] | not returned | not returned | not returned | not returned | **179.33** P14, -14.1% | not returned | **200.67** P43, -3.8% | **203.67** P55, +8.5% | not returned | not returned | not returned | not returned | not returned | not returned |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **163.67** P22, -7.7% | **188.00** P29, -6.7% | not returned | **167.00** P25, -16.0% [£501 total, originally £563] | not returned | **175.33** P0, -27.1% [£526 total, originally £592] | not returned | not returned | not returned | not returned | not returned | **179.33** P14, -14.1% [£538 total, originally £606] | not returned | **204.33** P43, -2.1% | **209.00** P64, +11.4% | **211.33** P50, -3.1% | not returned | not returned | not returned | not returned | not returned |
| Check time (UTC, 27 Dec) | | | | | | 06:57:08Z-06:57:08Z | 06:57:09Z-06:57:09Z | 06:57:09Z-06:57:09Z | 06:57:08Z-06:57:08Z | 06:57:09Z-06:57:09Z | 06:57:09Z-06:57:09Z | 06:57:09Z-06:57:10Z | 06:57:10Z-06:57:13Z | 06:57:10Z-06:57:13Z | 06:57:10Z-06:57:13Z | 06:57:11Z-06:57:16Z | 06:57:14Z-06:57:16Z | 06:57:14Z-06:57:18Z | 06:57:14Z-06:57:19Z | 06:57:17Z-06:57:20Z | 06:57:17Z-06:57:19Z | 06:57:19Z-06:57:22Z | 06:57:20Z-06:57:22Z | 06:57:20Z-06:57:25Z | 06:57:20Z-06:57:23Z | 06:57:23Z-06:57:28Z | 06:57:23Z-06:57:28Z | 06:57:24Z-06:57:28Z | 06:57:26Z-06:57:29Z | 06:57:29Z-06:57:31Z | 06:57:29Z-06:57:32Z | 06:57:29Z-06:57:33Z | 06:57:29Z-06:57:32Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 27 Dec-28 Dec | 27 Dec-29 Dec | 28 Dec-30 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  |  |  |  | 281.0 |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  |  | 281.0 |  |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | no | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec (held) |  |  |  |  |  |  |  |  | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 243.5 | 243.5 | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 227.67 | 243.5 |  |  | 227.67 |  |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  |  |  |  |  | 294.67 | 304.5 | 304.5 | 294.67 | 304.5 | 294.67 | 294.67 | 304.5 |  | 304.5 | 304.5 | 294.67 | 304.5 | 294.67 | 294.67 |  |  | 359.5 |  | 349.67 | 359.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  |  |  |  |  | 267.67 |  |  | 298.0 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 290.67 |  |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  |  | 382.67 |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  |  | 382.67 |  | 382.67 | 382.67 | 382.67 |  |  |  | 382.67 |  |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  |  |  |  |  |  |  | 247.0 |  | 227.0 |  |  |  | 247.0 | 247.0 | 247.0 | 247.0 | 227.0 |  | 227.0 | 227.0 | 227.0 | 247.0 | 303.5 | 303.5 | 261.67 | 303.5 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 333.33 |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  | 333.33 |  |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | no | Lift/paid parking/balcony |  | 437.5 |  |  |  |  |  | 200.33 |  |  |  |  |  |  |  |  |  |  |  | 460.5 |  |  |  |  |  |  | 202.0 |  |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | yes | Lift/Thames view; Superhost; free cancellation |  |  |  |  |  |  |  | 174.67 | 188.0 | 188.0 | 174.67 | 188.0 | 174.67 | 174.67 | 188.0 | 188.0 | 188.0 | 189.0 | 178.33 | 193.5 | 172.0 | 170.0 | 172.67 | 188.5 |  | 196.5 | 169.67 | 198.5 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.28 | 5 | 4.58 (78) | no | Parking (title); kept since 23 Dec |  |  |  |  |  |  |  | 209.0 | 216.5 | 244.5 | 200.33 | 222.5 | 210.33 | 202.33 | 198.0 | 198.0 | 198.0 | 210.5 |  | 222.5 | 222.0 | 222.0 | 241.67 | 255.5 | 251.0 | 251.0 | 218.0 |  |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 390.0 | 390.0 | 390.0 | 390.0 | 390.0 | 362.5 | 298.33 | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 |  | 310.0 | 310.0 | 310.0 | 322.5 | 306.67 | 335.0 | 290.0 | 290.0 |  | 335.0 | 335.0 | 335.0 | 290.0 | 335.0 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking |  |  |  |  |  |  |  | 238.0 | 240.5 |  | 229.0 | 231.5 |  | 229.0 | 231.5 |  |  |  | 229.0 | 231.5 | 229.0 |  | 229.0 | 231.5 | 231.5 | 231.5 | 229.0 | 231.5 |
| **Comp median (n)** | | | | | | - (0) | **413.75** (2) | **390.00** (1) | **390.00** (1) | **390.00** (1) | **390.00** (1) | **362.50** (1) | **274.34** (10) | **243.50** (7) | **244.50** (5) | **281.00** (11) | **237.50** (6) | **287.84** (8) | **255.00** (8) | **243.50** (7) | **243.50** (5) | **245.25** (6) | **245.25** (6) | **281.00** (9) | **243.50** (7) | **255.00** (10) | **281.00** (9) | **228.33** (6) | **245.25** (6) | **303.50** (5) | **251.00** (5) | **271.34** (12) | **303.50** (5) |
| Wider 2-bed sample median (n) | | | | | | 500.00 (9) | 410.00 (13) | 438.50 (10) | 465.00 (10) | 594.75 (12) | 611.00 (11) | 360.00 (25) | 247.33 (63) | 253.00 (49) | 264.00 (49) | 239.33 (74) | 264.00 (42) | 245.17 (68) | 243.33 (64) | 253.25 (50) | 259.75 (46) | 272.00 (46) | 265.25 (40) | 268.67 (65) | 279.50 (40) | 248.50 (76) | 245.17 (70) | 245.67 (61) | 287.25 (34) | 300.00 (37) | 301.25 (32) | 278.33 (71) | 319.25 (32) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (6)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **214.67** P30, -21.7% [£644 total, originally £731] | **231.50** P29, -4.9% [£463 total, originally £519] | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **233.33** P50, -8.5% [£700 total, originally £813] | **239.00** P44, -14.9% [£717 total, originally £824] | **256.33** P83, +12.3% | **285.50** P83, +16.4% | not returned | not returned | not returned | not returned |
| Check time (UTC, 27 Dec) | | | | | | 06:57:32Z-06:57:32Z | 06:57:33Z-06:57:33Z | 06:57:33Z-06:57:33Z | 06:57:33Z-06:57:33Z | 06:57:34Z-06:57:34Z | 06:57:34Z-06:57:34Z | 06:57:34Z-06:57:35Z | 06:57:34Z-06:57:38Z | 06:57:35Z-06:57:38Z | 06:57:35Z-06:57:38Z | 06:57:36Z-06:57:40Z | 06:57:39Z-06:57:42Z | 06:57:39Z-06:57:43Z | 06:57:39Z-06:57:43Z | 06:57:41Z-06:57:44Z | 06:57:43Z-06:57:45Z | 06:57:44Z-06:57:46Z | 06:57:44Z-06:57:47Z | 06:57:45Z-06:57:49Z | 06:57:46Z-06:57:48Z | 06:57:47Z-06:57:51Z | 06:57:48Z-06:57:52Z | 06:57:49Z-06:57:53Z | 06:57:50Z-06:57:52Z | 06:57:52Z-06:57:55Z | 06:57:52Z-06:57:54Z | 06:57:53Z-06:57:57Z | 06:57:54Z-06:57:56Z |

## Findings
```json
{"findings":[
{"ref":"P13","severity":"high","finding":"New saves 26 Dec 19:56:12-19:56:16Z (Reyhan): DSO -8% min 3 on 8-9 Jan and 15-31 Jan on 3064856, copied to 3090701 and the Vrbo copy. Previous level inferred -5% (15-24, 26-31 Jan) and 0% (25 Jan, 8-9 Jan) from price ratios. 15-18 Jan now 175.33 on both twins = P0 / -27.1% vs 240.50 (n 6, same-id flat), 14.3% / 17.2% under the quality lines, eleventh day at P0. Supported (confirm or revert): 15-20 Jan 3064856 -8% -> 0%, 3090701 -8% -> -1%; 10-14 Jan -8% -> -5% / -6%; 21-24 Jan -8% -> -5%; 25-31 Jan hold. Expected £18 + £5 + £4 = £27 (estimate)","source":"get_user_logs listing 26-27 Dec; get_listing_date_overrides 3064856; prices.csv 26/27 Dec; Airbnb searches 27 Dec 06:57Z; comps.csv 27 Dec"},
{"ref":"P20","severity":"high","finding":"17-22 Jan sold on Airbnb 26 Dec: room £868.70 (£173.74/n), £203.74/n incl. £150 cleaning = P29-P40 / -16.3% to -16.9% vs overlapping comp medians 243.50-245.25, 1.6-2.3% under the x0.85 line. Room = 0.843 of PriceLabs 26 Dec (£1,031 with the -8% DSO and OBA -10%); does not fit the 0.765 card model (breakdown NOT CHECKED, a-airbnb-rules). The -8% DSO cost about £89.65 list, about £76 room (estimate). PriceLabs prices.csv still shows 17-22 Jan open","source":"reservations.csv 27 Dec; prices.csv 26/27 Dec; Airbnb searches 27 Dec"},
{"ref":"P20","severity":"high","finding":"a-p20-dec-0212 updated: 3-7 Jan -10% -> 0% (3-6 Jan P30 / -21.7%, 7.9% under line; at 0% about 232.75 = P30 / -15.2%); 22-23 Jan -8% -> 0%; 24-27 Jan -8% -> -4%; 16-21 Jan moot (sold). Expected £47 + £16 + £12 = £75 (was £129)","source":"Airbnb searches 27 Dec; prices.csv 27 Dec; PriceLabs 2-BR market n 153"},
{"ref":"P20","severity":"medium","finding":"16 Jan is a 1-night orphan between the 8-16 and 17-22 Jan stays: open at £213 with min 3, unsellable (numbers only, t-gapfill-2012)","source":"reservations.csv / prices.csv 27 Dec"},
{"ref":"P13","severity":"medium","finding":"Copy-from-parent makes the twins' DSOs identical on 8-9 and 15-31 Jan; PriceLabs prices identical on 11-24 Jan. Policy: keep prices slightly different (proposal 3064856 0% / 3090701 -1% keeps them distinct). Half-term 15-18 Feb: neither twin returned today (yesterday P62 / P50); cause NOT CHECKED","source":"get_user_logs; prices.csv 27 Dec; Airbnb searches 27 Dec"},
{"ref":"P02 P03","severity":"medium","finding":"Pushes 27 Dec 00:11:54Z (P02) and 05:16:47Z (P03) had no logged save. Intentional blocks: P02 28 Dec-10 Jan below 1-BR P25 (-24% to -34% vs P50); P03 below 3-BR P25 on 56 of 60 dates (n 28). Numbers only, no move","source":"get_user_logs listing/group/account; get_listing_neighborhood_market P02, P03"}
],
"gaps":["Booking.com NOT CHECKED (bot check, not bypassed)","P13 previous DSO levels on 8-9 and 15-31 Jan inferred from price ratios, not read","P20 17-22 Jan Airbnb breakdown NOT CHECKED (0.843 does not fit the card model)","3090701 overrides not re-read (logs say copied from parent)","P20 overrides not re-pulled (no log entry)","P16 / P18 / P19 no data (second account)","P13 half-term not returned: cause NOT CHECKED","Thin sets n 0-2 on 27 Dec-3 Jan","Supported-move figures are card-model estimates"]}
```

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps and our Booking.com prices.
2. **P13 pre-save DSO levels** on 8-9 and 15-31 Jan were not read. The logs give only the new value. "-5% -> -8%" and "0% -> -8%" are inferences from price ratios. 3090701's overrides were not re-read: the logs say they were copied from 3064856.
3. **P20 17-22 Jan:** the Airbnb guest breakdown is NOT CHECKED. Room/PriceLabs is 0.843, against the 0.765 card model. Whether PriceLabs has registered the booking is left to the PriceLabs auditor: prices.csv still shows those nights open. P20 overrides were not re-pulled today (no log entry).
4. **The P13 twin rotation is NOT CHECKED:** neither twin was returned on 15-18 Feb, and 3090701 was not returned on 28-31 Jan or 10-13 Jan yesterday.
5. **Thin like-for-like sets:**
   - n = 0: P13 27-28, 27-29, 28-30, 29-31 Dec and 1-3 Jan; P20 27-28 Dec.
   - n = 1-2: both NYE stays (P13 and P20), and P20 27-29, 28-30, 29-31 Dec and 1-3 Jan.
   - n = 3-5: several January and February weekends.
6. **Inferred, not seen:** the Airbnb layer (0.765 inside 28 days, 0.900 beyond) and the £150 cleaning (22 of 22 cards fit). The Smoobu Airbnb rules are NOT CHECKED (a-airbnb-rules).
7. **"Not returned = booked" is weak.** 3 kept-comp id-stays dropped out today. Same-id medians are given alongside every full median.
8. **Supported-move figures are estimates** from the card model, with the DSO change applied to every night of the stay. The probabilities are next_30 (P13 27%, P20 53%) and next_60 (P20 38%).
9. **P20 16 Jan orphan:** no 1-night comp search was run.
10. **Coverage:** P02 and P03 are PriceLabs only, and n = 28 for P03. P16, P18 and P19 have no data (second account). P02, P03 and P10 have no sellable nights.
