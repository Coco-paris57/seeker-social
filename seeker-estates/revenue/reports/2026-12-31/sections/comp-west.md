# Competitor positioning: WEST + HERTS (D = 2026-12-31)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (carried, as asked).

## Headline
- **There have been no saves since the 29 Dec wave.** `get_user_logs` for 30-31 Dec returned **0 listing, 0 group and 0 account entries**. A control read for 29-31 Dec returned 31 listing entries, which is the 29 Dec 22:05-22:11Z wave, so the empty result is real.
  - **The 30 Dec 08:32-08:55Z pushes were therefore the automatic job, not saves.** This covers P20 08:32:26Z, P13 3064856 08:36:54Z, 3090701 08:36:58Z and the P13 Vrbo copy 08:54:30Z. The P20 24 Jan reason shows `last_refreshed_at` 30 Dec 08:32:25Z.
  - P02 (31 Dec 00:10Z) and P03 Channex (31 Dec 04:37Z) also pushed with no logged save.
- **The automatic 08:32Z refresh cut P20 by 7-12% on 14-29 Jan, with no save.** Examples: 16 Jan 300 -> 267, 22 Jan 235 -> 210, 24 Jan 212 -> 192, 29 Jan 253 -> 228.
  - The 24 Jan reason reads: uncustomized 236 (seasonality -27%, demand -2%), then **Occupancy Based Adjustment -10%** -> 213, then DSO -10% -> **192**. Base is 330 and min is 180.
  - The OBA value before the refresh was not read (NOT CHECKED). The 16-30-day "Aggressive" OBA band (t-pl-1819dec-0412) fits the dates, but that is inference.
  - **Airbnb already shows the cut:** 24-27 Jan £596 (yesterday £639), 16-17 Jan £355 (yesterday £380). So Reyhan's -10% on 17-27 Jan now stacks with OBA -10%.
- **The P13 twins are still identical (t-p13-parent-2712 not done).** The DSO rows of 3064856 and 3090701 are the same on every date 31 Dec-28 Feb. They carry the same values and `updated_at` 29 Dec 22:05:37Z (3-31 Jan -10% min 3) and 22:05:45Z / 22:05:46Z (1-28 Feb -8% min 3).
  - **16 open nights have the same PriceLabs price:** 15-29 Jan plus 1 Mar. Yesterday it was 14-28 Jan plus 28 Feb, so the window rolled.
  - The Airbnb cards are identical on 5 stays (15-18, 16-19, 21-24, 24-27, 27-30 Jan). Example: 21-24 Jan £507 / £507.
- **Reyhan's DSOs on P13 and P20 are unchanged since 29 Dec**, so yesterday's confirm-or-revert calls stand (a-reyhan-3012). The comp market is flat on the same comp ids: P13 is flat on 19 of 27 stays, P20 on 27 of 28. Most of the move in today's medians comes from which comps were returned.
  - **P13 (calls unchanged):**
    - 3-14 Jan: 3064856 -10% -> -8%, 3090701 hold, min 3 -> 2.
    - 15-20 Jan: -10% -> -4% / -5%.
    - 21-24 Jan: -10% -> 0% / -1%.
    - 24-31 Jan: -10% -> -8%.
    - February: no deeper cut.
    - EV £18 (estimate; next_30 13%).
  - **P20 (22-27 Jan strengthened):**
    - 3-5 Jan: -15% -> 0%, min 3 -> 2.
    - 6-7 Jan: -10% -> -5%.
    - **22-27 Jan: -10% -> 0%** (was -4%). At 0% we are still P0-P22, 12-17% under the median.
    - February: -8% -> -2%.
    - 16 Jan: hold +50% min 1.
    - EV £190 (estimate, upper bound).
- **One P20 comp is gone:** 813089760121939738 returns HTTP 410 (delisted). It was replaced by **1400776055994877540**: 2-bed, sleeps 4, 4.79 from 14 reviews, Superhost, lift / balcony / skyline view, 0.82 km, returned on 27 of 33 stays. P20 keeps 12 comps and P13 keeps 11.
- **No booking changed in this batch.** The reservation rows for P02, P03, P10, P13 and P20 are identical on 30 and 31 Dec (253 rows). **New Year's Eve: no unsold night in this batch.** P13 and P20 are occupied, and P02 / P03 are intentional blocks.

## Sources and method
- **I read the policy first** (`data/policy.json`). I do not raise:
  - the P02 / P03 blocks;
  - P13 as one flat listed twice;
  - the 15% / 20% stay discounts;
  - Booking.com promotions or the Booster;
  - which twin is cheaper. I only report that the twins are identical.
- **Read-only PriceLabs: 12 get_* calls, one per message, all HTTP 200.** No update, delete, accept, refresh or sync call.
  1. `get_user_logs` listing, 30-31 Dec: 0 entries.
  2. `get_user_logs` group, 30-31 Dec: 0 entries.
  3. `get_user_logs` account, 30-31 Dec: 0 entries.
  4. `get_user_logs` listing, 29-31 Dec (control): total 31, all from 29 Dec 22:05-22:11Z.
  5. `get_listing_date_overrides` 3064856, 31 Dec-1 Mar.
  6. `get_listing_date_overrides` 3090701, 31 Dec-1 Mar.
  7. `get_listing_date_overrides` 3547481, 31 Dec-1 Mar.
  8. `get_listing_neighborhood_market` P13 2-BR (n 117): 181 / **215** / 261 / 355 (30 Dec: 180 / 213 / 259 / 355).
  9. `get_listing_neighborhood_market` P20 2-BR (n 152): 205 / **249** / 322 / 405 (30 Dec: 205 / 248 / 321 / 404).
  10. `get_listing_neighborhood_market` P02 1-BR (n 212): 157 / 191 / 232 / 270.
  11. `get_listing_neighborhood_market` P03 3-BR (n 28): 358 / 436 / 522 / 658.
  12. `get_listing_prices` 3547481, 24 Jan, reason=true.
- **Airbnb live searches:** 66 map-box searches (33 stays x 2 areas), 2026-12-31 06:57:56-06:58:53Z. **0 failed pages.** The set-up is the same as since 18 Dec: same centres, about ±1 km, 4 adults (search parameter), entire home, 2+ bedrooms, GBP. The 16-17 Jan 1-night stay is now part of the main run.
- **Listing pages:** 26 kept comps and our listings, 06:58:53-06:59:07Z. **25 of 26 returned HTTP 200; 813089760121939738 returned HTTP 410.** I also checked 5 replacement candidates at 06:59:30-06:59:33Z (all HTTP 200).
- **Stays (today is Thursday, New Year's Eve):**
  - Tonight 31 Dec-1 Jan, and 31 Dec-2 Jan.
  - **1-3 Jan (next Fri-Sun).**
  - 3-6 Jan.
  - **5-7 Jan (next Tue-Thu).**
  - January weekends 8-10, 15-17, 22-24 and 29-31 Jan; 3-night stays across January; 16-17 Jan (1 night).
  - **30 Jan-1 Feb and 30 Jan-2 Feb (D+30, new).**
  - February: 5-7 and 12-14 Feb; **13-15 Feb (Six Nations, England v France Sun 14 Feb, new)**; **half term 15-18 Feb**; 19-21 Feb (England v Italy Sat 20 Feb); 22-25 and 22-28 Feb.
  - Dropped: 30-31 Dec and 30 Dec-1 Jan (now past).
- **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed).
- **Method (unchanged):** price = Airbnb displayed total / nights, **cleaning included**. Taxes are not shown separately.
  - Quality line = comp median x (1 + `quality_premium`). 3090701 4.46 (13) gives -0.116. 3064856 4.21 (14) gives -0.15 (the cap).
  - P20 5.0 (6): the tool gives +0.084, but I keep the x0.85 line because there are only 6 reviews (a-p20-conversion).
  - `recommend` uses next-60 occupancy from `pl_kpis.csv` 31 Dec: **P13 7% vs 20% (lead -13 points; was -12)** and **P20 50% vs 17% (+33)**. next_30: P13 13% (17%), P20 57% (60%).
- **Card model: 33 of 33 of our cards fit.** Room = PriceLabs x 0.765 per night up to 28 Jan and x 0.900 beyond, plus £150 cleaning. Example: P20 24-27 Jan (192 + 197 + 193) x 0.765 + 150 = £595.2 (seen £596).
- **Day-over-day:** against the 30 Dec comp-west rows in `data/snapshots/2026-12-30/comps.csv`, **346 id-stay pairs match**.
- **comps.csv:** `data/snapshots/2026-12-31/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 30 Dec 11-column header and appended **3,042 rows**:
  - kept comps: P13 187, P20 216;
  - ours: `P13:ours` 25, `P20:ours` 8;
  - wider 2-bed sample: `P13:wide` 1,266, `P20:wide` 1,340.
- **Recompute check** (`snapshot.load('2026-12-31')` + `positioning.comp_summary`):

| Stay | n | Median | Ours | Pctl | vs median |
|---|---|---|---|---|---|
| P13 15-18 Jan | 6 | 222.17 | 166.33 | P33 | -25.1% |
| P13 21-24 Jan | 6 | 245.0 | 169.00 | P0 | -31.0% |
| P20 3-6 Jan | 6 | 236.5 | 201.67 | P0 | -14.7% |
| P20 24-27 Jan | 8 | 253.5 | 198.67 | P0 | -21.6% |

## Comp sets
- **One replacement today (t-comps).**
  - **P20:** 813089760121939738 is delisted (HTTP 410, not returned in any search). It is replaced by **1400776055994877540** (Canary Wharf 2BR, sleeps 4, 4.79 (14), Superhost, lift / balcony / skyline view, 0.82 km).
  - I chose it from the 2-bed candidates with at least 10 reviews within about 1 km. It was returned on 27 of 33 stays and its sleeps (4) match the rest of the set. Its prices: 3-6 Jan £245.33, 5-7 / 8-10 Jan £261.50.
  - Every other kept comp answered HTTP 200.
- **Ratings:** no comp rating changed. 1568001017881493647 went from 24 to 25 reviews (4.88). Ours are unchanged: P13 3090701 4.46 (13), 3064856 4.21 (14); P20 5.0 (6).
  - Comp medians: **P13 4.75 from 17 reviews; P20 4.79 from 19** (was 4.705 from 20, before the swap).
  - Review gaps: P13 -4 / -3; P20 -13.
- **Promotion still live:** 1546299047990791016 (4.45 from 53 reviews) is still £120-122 per night on 10-13, 15-18, 16-19 and 24-29 Jan (the -52% card). It stays in the set.
- **Composition note:** the P13 15-24 Jan medians rose (15-18 Jan £186.33 -> £222.17, n 4 -> 6; 21-24 Jan £222.17 -> £245.00). This is because the Superhost comp 18518346 (£347.67) and 1599999559812004118 were returned, not because any comp raised its price: the same-id medians are flat. I quote both figures.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)
**Moves 30 -> 31 Dec (automatic 08:36Z refresh; no save):**
- 3090701 fell £5-6 on 1-13 Jan (3 Jan 154 -> 149). So the twins' 3-13 Jan gap narrowed from £25 to about £21.
- Both twins:
  - 14 Jan: 3064856 150 -> 131; 3090701 150 -> 152.
  - 15-27 Jan: £0-1 lower.
  - **28-29 Jan: -£9 to -£11** (28 Jan 164 -> 154, 29 Jan 177 -> 166). These dates crossed into 28 days out.
  - February: ±£1-2.
  - **28 Feb: 197 -> 166 / 164** (the step at about 60 days).
- The DSOs and min 3 are unchanged. next_30 17% -> 13% and next_60 8% -> 7% (window roll, no booking change). Market next_60 is 20%.

| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n); same-id | Pctl / vs median | vs quality line | Wider median (n) | 2-BR mkt P50 avg; mkt occ |
|---|---|---|---|---|---|---|
| 31 Dec-1 Jan / 31 Dec-2 Jan / **1-3 Jan (Fri-Sun)** | occupied | - (0) / 369.50 (1) / - (0) | | | 490.00 (1) / 362.25 (4) / 243.00 (11) | 287 / 262 / 220; 75 / 66 / 51% |
| **3-6 Jan** | **147.33 / 163.00** (147.67 / 167.33) | 165.50 (8); same-id -4.9% | **P25 / -11.0%; P50 / -1.5%** | +4.7% / +11.4% | 191.00 (47) | 180.8; 35/33/32% |
| **5-7 Jan (Tue-Thu)** | **not offered (min 3)** | 177.75 (6); same-id -2.5% | | | 203.75 (42) | 177.8; 32/29% |
| 8-10 Jan | not offered (min 3) | 192.25 (6); flat | | | 205.50 (42) | |
| **10-13 Jan** | **146.00** / not returned (146.33 / 165.67) | 169.67 (9); same-id flat | **P33 / -14.0%** | +1.2% | 198.67 (51) | 181.1; 22-24% |
| 15-17 Jan | not offered (min 3) | 233.50 (3); flat | | | 232.00 (39) | |
| **15-18 Jan** | **166.33 / 166.33** (167.00 / 167.00) | **222.17 (6)**; same-id 186.33 (n 4) flat | **P33 / -25.1%** (same-id set: -10.7%) | **-11.9% / -15.3%** | 210.33 (53) | 178.8; 25-30% (15 Jan STLY 16%) |
| 16-19 Jan | 166.33 / 166.33 (166.33 / 166.33) | 291.67 (4); same-id 235.67 (n 3) flat | P25 / -43.0% | -32.9% / -35.5% | 227.17 (46) | 177.2 |
| 18-20 / 19-21 / 20-22 / 21-23 Jan | not offered (min 3) | 238.75 (6) / 244.00 (5) / 238.75 (6) / 251.25 (4); flat | | | 225-239 | |
| **21-24 Jan** | **169.00 / 169.00** (169.33 / 169.33) | 245.00 (6); same-id 235.67 (n 5) flat | **P0 / -31.0%** | **-18.8% / -22.0%** | 219.17 (58) | 181.0; 20-23% (21 Jan STLY 11%) |
| 22-24 Jan | not offered (min 3) | 244.00 (5); flat | | | 240.00 (41) | |
| 24-27 Jan | 164.33 / 164.33 (165.33 / 165.33) | 176.00 (9); same-id -4.3% | P22 / -6.6% | +9.8% / +5.6% | 213.33 (61) | 174.9; 17% |
| 25-28 Jan | not returned / 165.67 (- / 166.33) | 175.33 (8); flat | 3090701 P38 / -5.5% | +6.9% | 219.17 (54) | 175.9 |
| 27-30 Jan | 178.33 / 178.33 (191.67 / 191.00) | 187.00 (9); same-id -1.9% | P33 / -4.6% | +12.2% / +7.9% | 213.33 (63) | 178.1 |
| 28-31 Jan | 192.33 / 191.33 (206.00 / 204.67) | 222.17 (6); flat | **P17 / -13.4%; P17 / -13.9%** | +1.8% / -2.6% | 213.33 (55) | 180.2 |
| 29 Jan-1 Feb | 203.33 / 202.00 (207.33 / 205.67) | 223.83 (6); same-id -0.8% | P50 / -9.2%; P50 / -9.8% | +6.9% / +2.1% | 216.00 (55) | 179.9; 16-19% |
| **30 Jan-2 Feb (D+30, new)** | **206.00 / 203.67** | 197.50 (8) | **P50 / +4.3%; P50 / +3.1%** | +22.7% / +16.7% | 216.00 (55) | 178.2; 15-19% (30 Jan STLY 4%) |
| 29-31 Jan / 30 Jan-1 Feb / 5-7 Feb / 12-14 Feb | not offered (min 3) | 233.50 (7) / 233.50 (7) / 238.75 (4) / 244.00 (5) | | | | |
| **13-15 Feb (Six Nations, Eng v Fra Sun 14 Feb)** | **not offered (min 3)**; PL 179 / 176 (3064856), 177 / 174 (3090701) | 244.00 (5) (new stay) | | | 255.75 (38) | 181.6; 18-19% (14 Feb STLY 14%) |
| **15-18 Feb (half term)** | **208.67 / 206.00** (209.33 / 207.33) | 208.67 (9); same-id -0.5% | **P44 / 0.0%; P44 / -1.3%** | +17.6% / +11.7% | 234.50 (56) | 184.0; 10-19% (15 Feb STLY 15%) |
| 19-21 Feb (Eng v Ita Sat 20 Feb) | not offered (min 3) | 235.50 (7); flat | | | 244.00 (41) | 183.7; 10-11% (20 Feb STLY 16%) |
| 22-25 Feb | 209.00 / 206.33 (210.33 / 208.67) | 222.17 (8); flat | P50 / -5.9%; P38 / -7.1% | +10.7% / +5.1% | 220.50 (64) | 182.4; 6-10% |
| 22-28 Feb (6 n) | 185.17 / not returned (186.00 / 184.17) | 209.33 (6); flat | P33 / -11.5% | +4.1% | 216.67 (63) | 186.1 |

**`recommend`** (lead -13 points): **fix-listing (0%) on every priced stay** ("behind market while already at P__: conversion/visibility problem, not price"). It never gives "lower".

**Supported positioning (P13).** These are confirm-or-revert calls on Reyhan's 29 Dec 22:05Z saves (a-reyhan-3012 / a-reyhan-1612); Corentin decides. No save since, and the same-id market is flat, so yesterday's calls stand:
- **3-14 Jan: 3064856 -10% -> -8% (+2.2%); 3090701 hold -10%; min 3 -> 2.**
  - 3064856 3-6 Jan would be about £149.31 (P25 / -9.8%) and 10-13 Jan £148.01 (P33 / -12.8%). Both stay over its line.
  - 3090701 is already at P50 / -1.5%, 11% over its line.
  - **Min 3 still shuts out the 5-7 Jan Tue-Thu stay**, which is now 5 days out, in a market at 29-35% occupancy.
  - Giving the twins different rows also starts t-p13-parent-2712.
- **15-20 Jan: -10% -> -4% on 3064856 and -5% on 3090701.**
  - 15-18 Jan would be £174.03 / £172.74 (P33, -21.7% vs today's n 6; about -7% vs the flat same-id £186.33).
  - Reason: we are under both medians and 12-15% under the quality lines.
- **21-24 Jan: -10% -> 0% on 3064856 (+11.1%) and -1% on 3090701.**
  - At 0% it would be about £182.03: P0 / -25.7% (same-id -22.8%), still under the 3064856 line.
  - Reason: P0 on every comp set.
- **24-31 Jan: -10% -> -8%.**
  - 24-27 Jan would be £166.78 (P22 / -5.2%) and 28-31 Jan £195.33 (P17 / -12.1%).
  - The engine already took £10-11 off 28-29 Jan overnight. Nothing in the comps supports the extra -2%.
- **February (-8% min 3): no comp case for a deeper cut.**
  - We sit at P44-P50, -1.3% to +4.3%, 12-23% over the lines (30 Jan-2 Feb and half term).
  - The call is to hold -8%, or restore the pre-save February value (NOT CHECKED).
  - Six Nations 13-15 Feb: the kept median is £244 (n 5), but we are not offered for 2 nights (min 3). The +5% from t-feb-compression-2312 is still supported. On today's rows, +5% on 15-16 Feb gives 15-18 Feb £213.66 on 3064856 (P56 / +2.4%) and £211.19 on 3090701 (P56 / +1.2%; estimates).
- **a-p13-base-0312: keep base 270** (no new reason read).
- **Sizing (estimate; one flat, so sized on 3064856; next_30 13%):**

| Dates | Paid change | x 0.13 |
|---|---|---|
| 3-14 Jan | +£26.1 | **£3** |
| 15-20 Jan | +£46.7 | **£6** |
| 21-23 Jan | +£39.6 | **£5** |
| 24-31 Jan | +£23.1 | **£3** |
| **Total** | | **£18** (yesterday £24; lower because the occupancy factor fell) |

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6)
**Moves 30 -> 31 Dec (automatic 08:32Z refresh; no save):**
- **14-29 Jan fell £15-33 (-7% to -12%):**
  - 16 Jan 300 -> 267;
  - 22-23 Jan 235 / 239 -> 210 / 216;
  - 24-27 Jan 212 / 216 / 211 / 223 -> 192 / 197 / 193 / 203;
  - 28-29 Jan 235 / 253 -> 215 / 228 (no DSO on those dates);
  - booked 14-21 Jan moved the same way.
- 3-7 Jan and February moved ±£1-3.
- The 24 Jan reason: OBA -10%, DSO -10%, min 180, base 330 (a-reyhan-1312: 330 vs 350 still open).
- **The DSOs are unchanged since 29 Dec:**
  - 3-5 Jan -15% min 3;
  - 6-7 Jan -10% min 2;
  - 15 Jan -8%;
  - 16 Jan +50% min 1;
  - 17-27 Jan -10% min 3;
  - 1-17 Feb -8% min 4;
  - 18-19 Feb min 3;
  - 20-21 Feb min 2;
  - 22-28 Feb -2% min 4.
- No P20 booking is new or changed. next_30 is 60% -> 57%; next_60 is 50% vs a market of 17%.

| Stay | Ours today (yday) | Comp median (n); same-id | Pctl / vs median | vs line x0.85 | Wider median (n) | 2-BR mkt P50 avg; mkt occ (STLY) |
|---|---|---|---|---|---|---|
| 31 Dec-3 Jan | occupied (27 Dec-3 Jan) | - (0) / 390.00 (1) / 362.50 (1) | | | 809.50 (6) / 609.25 (8) / 355.00 (23) | 82 / 67 / 50% |
| **3-6 Jan** | **201.67** (201.67), card £605 vs strike £685 | 236.50 (6); same-id 227.67 (n 5, one comp -12%) | **P0 / -14.7%** | +0.3% | 235.17 (50) | 207.1; 38/32/27% (3 Jan STLY 27%) |
| **5-7 Jan (Tue-Thu)** | **not offered (5 Jan min 3)** | 264.50 (6); same-id flat | | | 253.50 (47) | 203.1; 27/22% |
| 8-16 Jan | booked | | | | | |
| **16-17 Jan (1 n)** | **£355 total** (£380) | no kept comp offers 1 night | wider 1-night **P25** (n 12, median £453) | | 453.00 (12) | 200.8; 17% (17%) |
| 17-22 Jan | booked | | | | | |
| 22-24 Jan | not offered (min 3) | 261.50 (7); flat | | | 276.75 (38) | |
| **24-27 Jan** | **198.67** (213.00), card £596 vs strike £674 | 253.50 (8); same-id 261.67 (n 7) flat | **P0 / -21.6%** (was P20 / -13.2%) | **-7.8%** | 237.00 (73) | 200.2; 9-11% (24 Jan STLY 11%) |
| 25-28 Jan | 201.33 (216.00) | 263.17 (8); same-id flat | **P0 / -23.5%** | **-10.0%** | 240.50 (74) | 203.7; 11% |
| 26-29 Jan | 206.00 (231.33) | 261.67 (7); flat | **P0 / -21.3%** | -7.4% | 241.67 (61) | 206.8 |
| 27-30 Jan | 225.00 (253.33) | 263.33 (9); flat | P0 / -14.6% | +0.5% | 254.84 (62) | 209.2 |
| 28-31 Jan | 248.33 (271.67) | 245.33 (7); flat | P57 / +1.2% | +19.1% | 261.00 (61) | 209.2; 12-14% |
| 29-31 Jan (weekend) | 290.50 (301.50) | 258.50 (6); flat | P83 / +12.4% | +32.2% | 294.50 (36) | |
| 29 Jan-1 Feb / **30 Jan-1 Feb / 30 Jan-2 Feb (D+30)** | not offered (31 Jan-7 Feb booked) | 274.00 (10) / 254.25 (6) / 281.00 (9) | | | 268.67 / 276.25 / 275.00 | 207; 9-14% |
| 12-14 Feb / **13-15 Feb (Six Nations)** / **15-18 Feb (half term)** | not offered (min 4); card estimates 303.15 / 294.60 / 256.70 | 261.50 (5) / 277.00 (6) / 281.00 (11), same-id flat | estimates P60 / P67 / **P36 / -8.6%** | +36% / +25% / +7.5% | 305.50 / 310.25 / 278.33 | 15 Feb 6.8% (11.3%) |
| 19-21 Feb | not offered (19 Feb min 3) | 303.50 (5); flat | | | 335.00 (29) | 11-13% |
| 22-28 Feb | booked (Booking.com) | 248.83 (9); flat | | | 262.59 (70) | 6-11% |

**`recommend`** (lead +33 points, tool quality +0.084): **"raise +18.4%"** on every priced stay below P75, and "raise +5%" on 29-31 Jan (P83). I keep the x0.85 line (a-p20-conversion).

**Supported positioning (P20, a-p20-dec-0212).** These are confirm-or-revert calls on Reyhan's 29 Dec 22:08Z saves (a-reyhan-3012 / a-reyhan-1912); Corentin decides:
- **3-5 Jan: -15% -> 0% (+17.6%) and min 3 -> 2. The range is -10% (pre-save) to 0%.**
  - At 0%, 3-6 Jan would be about £228.20: P50 / -3.5% (about level with the same-id £227.67), 13.5% over the line. At -10% it would be £210.38 (P17 / -11.0%).
  - Reason: P0 today, and the 3 Jan market is at 38% vs 27% STLY. Min 3 still shuts out 4-6 and 5-7 Jan inside a 5-night gap that starts in 3 days.
- **6-7 Jan: -10% -> -5% (unchanged).** We have no card (5-7 Jan is not offered). The kept 5-7 Jan median is £264.50 (n 6).
- **22-27 Jan: -10% -> 0% (+11.1%; yesterday -4%).** The range is -4% to 0%.
  - At 0% we would still be P0-P22: 24-27 Jan £214.90 (P12 / -15.2%), 25-28 Jan £218.02 (P0 / -17.2%), 27-30 Jan £230.74 (P22 / -12.4%).
  - Reason: the overnight OBA -10% now stacks on the -10% DSO. The same-id market is flat at £261-281, and P20 is 33 points ahead of the market on bookings.
- **February: 1-17 Feb -8% -> -2% (revert).**
  - Half term 15-18 Feb (estimate) would move from P36 / -8.6% to about £270.18, P45 / -3.9%.
  - Six Nations 13-15 Feb is already above the median (P67), so there is no case for the -8%.
  - Min 4 still blocks 12-14, 13-15 and 15-18 Feb (t-p20-minstay-2711).
- **16 Jan: hold +50% min 1.** It is £355, P25 of the 1-night sample (median £453), after the engine fell 300 -> 267 under the +50%.
- **28-31 Jan and 29-31 Jan: hold (0%)** (P57 / P83).
- **Sizing (estimate; next_30 57%, next_60 50%):**

| Dates | Paid change | Factor | EV |
|---|---|---|---|
| 3-5 Jan | +£80.2 | x 0.57 | **£46** |
| 6-7 Jan | +£17.4 | x 0.57 | **£10** |
| 22-27 Jan | +£102.9 | x 0.57 | **£59** |
| 7-17 Feb | +£150.7 | x 0.50 | **£75** (upper bound: min 4 limits what can sell) |
| **Total** | | | **£190** (yesterday £161) |

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); 0 of 60 nights open (1 Jan-1 Mar). No logged save; the 31 Dec 00:10Z push was engine-only.
- PriceLabs Nearby Listings, 1-BR daily bands (n 212). **Below P25 on 15 of 60 dates (unchanged).**

| Date | Price today (yday) | 1-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 1 Jan | 142 (144) | 165.3 / 199.2 (240.9 / 302.8) | below P25 | -29% | 69% (57%) |
| 8 Jan | 112 (114) | 131.3 / 168.5 (209.4 / 246.7) | below P25 | -34% | 22% (40%) |
| 15 Jan | 130 (144) | 132.5 / 170.9 (209.4 / 243.3) | below P25 | -24% | 22% (37%) |
| 22 Jan | 149 (148) | 133.9 / 172.4 (209.4 / 249.2) | P25-P50 | -14% | 25% (27%) |
| 30 Jan (D+30) | 153 (166) | 133.5 / 170.9 (209.4 / 245.2) | P25-P50 | -10% | 22% (21%) |
| 5 Feb | 172 (172) | 141.7 / 171.3 (212.6 / 253.7) | P50-P75 | +0% | 24% (18%) |
| 14 Feb (Six Nations) | 161 (161) | 141.7 / 171.6 (216.5 / 254.3) | P25-P50 | -6% | 21% (14%) |
| 16 Feb (half term) | 162 (162) | 141.9 / 173.2 (223.6 / 252.7) | P25-P50 | -6% | 20% (18%) |
| 20 Feb (Six Nations) | 167 (167) | 147.2 / 177.2 (223.6 / 259.2) | P25-P50 | -6% | 18% (16%) |

- **Supported: none (0%), because of the intentional block.**

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); 0 of 60 open. Pushed 31 Dec 04:37Z with no logged save.
- 3-BR daily bands (n 28): **below P25 on 58 of 60 dates (unchanged).**

| Date | Price today (yday) | 3-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 1 Jan | 283 (286) | 388.2 / 500 (641.7 / 844.7) | below P25 | -43% | 76% (43%) |
| 8 Jan | 205 (207) | 312.2 / 343.3 (375.4 / 438.2) | below P25 | -40% | 19% (23%) |
| 15 Jan | 251 (273) | 311.8 / 340.1 (409.4 / 458.6) | below P25 | -26% | 28% (23%) |
| 22 Jan | 293 (288) | 303.1 / 326 (400 / 483.8) | below P25 | -10% | 27% (29%) |
| 30 Jan (D+30) | 299 (308) | 309.4 / 345.7 (379.3 / 468.5) | below P25 | -14% | 15% (13%) |
| 5 Feb | 312 (307) | 340.1 / 374.4 (463.4 / 521.2) | below P25 | -17% | 27% (6%) |
| 14 Feb | 292 (288) | 333.1 / 349.6 (402.3 / 474.9) | below P25 | -16% | 20% (27%) |
| 16 Feb (half term) | 279 (270) | 321.2 / 344.9 (418.1 / 476.5) | below P25 | -19% | 7% (0%) |
| 20 Feb | 320 (317) | 335.8 / 352.7 (429.5 / 471.2) | below P25 | -9% | 15% (7%) |

- **Supported: none (0%), because of the intentional block.** With n = 28 the bands are indicative only.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
These are not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-31)
- **Platform:** Airbnb. **Check date:** 2026-12-31 (per-stay times are in the last row and in the `source` column of comps.csv). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the listing was not returned for that stay (booked, min stay, or not offered).
- For our rows, "P__, ±%" is our percentile and our gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 31 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-17 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 24 Jan-27 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 27 Jan-30 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 30 Jan-1 Feb | 30 Jan-2 Feb | 5 Feb-7 Feb | 12 Feb-14 Feb | 13 Feb-15 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb | 22 Feb-25 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  |  | 347.67 |  | 347.67 |  | 347.67 |  |  |  |  | 347.67 |  | 347.67 | 347.67 | 347.67 |  |  |  | 347.67 |  | 347.67 |  |  |  | 347.67 |  | 347.67 |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  |  |  | 198.67 | 207.0 | 207.0 | 198.67 |  | 235.67 |  | 235.67 | 244.0 | 244.0 | 244.0 |  | 235.67 | 244.0 | 235.67 |  |  | 235.67 | 235.67 | 244.0 |  | 244.0 |  | 244.0 | 244.0 | 244.0 | 235.67 | 244.0 | 235.67 | 227.33 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.87 (15) | no | Free parking; garden; free cancellation |  | 369.5 |  | 169.67 |  |  | 169.67 |  |  |  |  |  |  |  |  |  |  | 176.0 | 175.33 |  | 181.33 |  |  | 183.0 |  | 176.33 |  |  |  | 169.67 |  | 169.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 3.77 (13) | no | Private back garden; rating 3.77 (was 4.0) |  |  |  | 151.67 | 176.5 | 176.5 | 156.33 | 191.0 | 164.0 |  |  | 193.5 | 196.0 | 197.0 | 200.0 |  | 203.0 | 174.67 | 175.33 | 176.0 | 177.67 |  | 205.5 |  | 201.5 | 178.0 | 217.5 | 229.5 | 228.5 | 196.67 | 235.5 |  |  |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 2 bath |  |  |  | 161.33 | 179.0 |  |  |  |  |  |  | 202.0 | 204.5 | 206.0 |  | 199.0 |  | 172.67 | 175.67 | 179.0 | 187.0 | 197.67 |  | 193.33 |  | 186.33 |  |  |  | 197.33 |  | 199.33 | 191.33 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 |  | 151.67 |  | 179.0 |  | 161.0 |  |  |  |  |  | 175.0 |  |  |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.75 (20) | no | none listed |  |  |  | 191.0 |  | 202.0 | 177.0 | 233.5 | 208.67 |  |  | 233.5 |  | 233.5 | 233.5 | 208.67 | 233.5 |  |  | 208.67 | 208.67 | 208.67 | 233.5 |  | 233.5 | 208.67 | 233.5 | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 | 183.5 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  | 416.67 | 431.0 | 423.0 | 444.67 | 477.0 | 456.67 |  | 450.67 | 459.0 | 459.0 | 459.0 | 468.0 | 456.67 | 477.0 | 444.67 | 444.67 | 444.67 | 450.67 | 447.67 | 463.5 | 439.33 | 442.0 | 425.0 | 450.0 | 450.0 | 442.0 | 419.33 | 450.0 | 419.33 | 410.67 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.45 (53) | no | 1.5 bath; newly refurbished |  |  |  |  |  |  | 116.67 |  | 120.33 |  | 120.33 |  |  |  |  |  |  |  | 121.0 | 121.0 |  |  |  |  |  |  |  |  |  | 158.33 |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 | 254.33 |  | 254.33 | 254.33 | 254.33 | 269.0 | 254.33 | 269.0 | 254.33 |  | 269.0 | 269.0 | 254.33 | 269.0 | 254.33 | 239.33 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.76 (17) | no | Paid parking; garden |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 161.67 | 167.5 | 155.0 |  |  |  |  | 182.5 | 151.67 | 147.5 |
| **Comp median (n)** | | | | | | - (0) | **369.50** (1) | - (0) | **165.50** (8) | **177.75** (6) | **192.25** (6) | **169.67** (9) | **233.50** (3) | **222.17** (6) | - (0) | **291.67** (4) | **238.75** (6) | **244.00** (5) | **238.75** (6) | **251.25** (4) | **245.00** (6) | **244.00** (5) | **176.00** (9) | **175.33** (8) | **193.83** (8) | **187.00** (9) | **222.17** (6) | **233.50** (7) | **223.83** (6) | **233.50** (7) | **197.50** (8) | **238.75** (4) | **244.00** (5) | **244.00** (5) | **208.67** (9) | **235.50** (7) | **222.17** (8) | **209.33** (6) |
| Wider 2-bed sample median (n) | | | | | | 490.00 (1) | 362.25 (4) | 243.00 (11) | 191.00 (47) | 203.75 (42) | 205.50 (42) | 198.67 (51) | 232.00 (39) | 210.33 (53) | 300.00 (7) | 227.17 (46) | 229.00 (45) | 225.00 (45) | 230.50 (48) | 238.50 (41) | 219.17 (58) | 240.00 (41) | 213.33 (61) | 219.17 (54) | 211.00 (60) | 213.33 (63) | 213.33 (55) | 225.00 (45) | 216.00 (55) | 233.50 (45) | 216.00 (55) | 242.00 (36) | 244.00 (41) | 255.75 (38) | 234.50 (56) | 244.00 (41) | 220.50 (64) | 216.67 (63) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.46 (13)** | | 6 | | no | | not returned | not returned | not returned | **163.00** P50, -1.5% | not returned | not returned | not returned | not returned | **166.33** P33, -25.1% | not returned | **166.33** P25, -43.0% [£499 total, originally £560] | not returned | not returned | not returned | not returned | **169.00** P0, -31.0% | not returned | **164.33** P22, -6.6% [£493 total, originally £554] | **165.67** P38, -5.5% [£497 total, originally £558] | not returned | **178.33** P33, -4.6% [£535 total, originally £576] | **191.33** P17, -13.9% | not returned | **202.00** P50, -9.8% | not returned | **203.67** P50, +3.1% | not returned | not returned | not returned | **206.00** P44, -1.3% | not returned | **206.33** P38, -7.1% | not returned |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | **147.33** P25, -11.0% | not returned | not returned | **146.00** P33, -14.0% [£438 total, originally £489] | not returned | **166.33** P33, -25.1% | not returned | **166.33** P25, -43.0% | not returned | not returned | not returned | not returned | **169.00** P0, -31.0% | not returned | **164.33** P22, -6.6% | not returned | not returned | **178.33** P33, -4.6% [£535 total, originally £576] | **192.33** P17, -13.4% | not returned | **203.33** P50, -9.2% | not returned | **206.00** P50, +4.3% | not returned | not returned | not returned | **208.67** P44, +0.0% | not returned | **209.00** P50, -5.9% | **185.17** P33, -11.5% |
| Check time (UTC, 31 Dec) | | | | | | 06:57:56Z-06:57:56Z | 06:57:56Z-06:57:56Z | 06:57:56Z-06:57:57Z | 06:57:56Z-06:58:00Z | 06:57:56Z-06:57:59Z | 06:57:57Z-06:57:59Z | 06:57:57Z-06:58:01Z | 06:58:00Z-06:58:02Z | 06:58:00Z-06:58:04Z | 06:58:01Z-06:58:01Z | 06:58:01Z-06:58:04Z | 06:58:02Z-06:58:05Z | 06:58:03Z-06:58:05Z | 06:58:05Z-06:58:08Z | 06:58:05Z-06:58:08Z | 06:58:06Z-06:58:10Z | 06:58:06Z-06:58:09Z | 06:58:08Z-06:58:13Z | 06:58:09Z-06:58:13Z | 06:58:09Z-06:58:14Z | 06:58:11Z-06:58:14Z | 06:58:14Z-06:58:17Z | 06:58:14Z-06:58:17Z | 06:58:15Z-06:58:18Z | 06:58:15Z-06:58:17Z | 06:58:17Z-06:58:21Z | 06:58:18Z-06:58:20Z | 06:58:18Z-06:58:20Z | 06:58:19Z-06:58:21Z | 06:58:20Z-06:58:24Z | 06:58:21Z-06:58:23Z | 06:58:22Z-06:58:26Z | 06:58:22Z-06:58:26Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 31 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-17 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 24 Jan-27 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 27 Jan-30 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 30 Jan-1 Feb | 30 Jan-2 Feb | 5 Feb-7 Feb | 12 Feb-14 Feb | 13 Feb-15 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb | 22 Feb-25 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  | 281.0 |  |  | 286.0 |  | 281.0 |  | 281.0 |  |  |  |  | 281.0 |  |  | 281.0 | 281.0 | 281.0 | 281.0 |  | 281.0 |  | 281.0 |  |  |  | 281.0 |  | 281.0 |  |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (25) | no | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec (not re-checked 31 Dec) |  |  |  |  | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 |  | 227.67 |  | 243.5 | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 227.67 | 227.67 | 227.67 | 243.5 | 227.67 | 243.5 |  |  |  |  | 227.67 |  | 227.67 | 211.83 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  |  | 298.0 | 271.5 | 261.67 | 271.5 | 261.67 |  | 261.67 | 271.5 | 271.5 | 271.5 | 271.5 | 261.67 | 271.5 | 261.67 |  | 261.67 | 263.33 |  | 277.5 | 267.0 | 277.5 | 267.0 | 277.5 |  | 359.5 | 349.67 | 359.5 |  |  |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  | 227.67 |  |  | 250.33 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 317.67 |  | 281.0 |  |  |  | 291.0 |  | 303.67 | 280.83 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  | 424.0 |  |  | 382.67 |  | 382.67 |  | 382.67 |  |  |  |  | 382.67 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |  | 382.67 |  | 382.67 |  |  |  | 382.67 |  | 382.67 | 377.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  |  |  | 267.5 | 247.0 | 227.0 |  |  |  |  | 264.0 | 281.5 | 281.5 | 264.0 | 238.33 | 247.0 | 227.0 | 227.0 | 227.0 | 227.0 | 227.0 | 247.0 | 227.0 | 247.0 | 238.33 | 303.5 | 303.5 | 292.5 | 261.67 | 303.5 | 261.67 | 248.83 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  |  | 333.33 |  | 333.33 |  | 333.33 |  |  |  |  | 333.33 |  | 333.33 | 333.33 | 333.33 | 333.33 |  |  | 333.33 |  | 333.33 |  |  |  | 333.33 |  | 333.33 | 326.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | no | Lift/paid parking/balcony |  |  |  | 219.33 |  |  |  |  |  |  |  |  |  |  |  |  | 477.0 |  |  |  |  |  |  |  |  |  |  |  |  | 202.0 |  | 200.67 | 205.67 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | yes | Lift/Thames view; Superhost; free cancellation |  |  |  |  |  |  |  | 188.0 | 174.67 |  | 174.67 | 188.0 | 188.0 | 188.0 |  |  |  |  |  |  |  |  |  |  |  |  |  | 197.5 | 193.5 | 173.33 | 201.0 | 178.33 | 168.5 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.28 | 5 | 4.58 (78) | no | Parking (title); kept since 23 Dec |  |  |  | 202.67 | 206.5 | 244.5 | 200.33 | 222.5 | 210.33 |  | 202.33 | 198.0 | 198.0 | 198.0 | 210.5 | 210.33 | 222.5 | 212.67 | 222.0 |  | 232.0 | 241.67 | 255.5 | 241.67 | 241.0 | 230.67 | 251.0 | 251.0 | 236.5 |  |  | 218.0 | 223.67 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 390.0 | 362.5 |  | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 |  | 306.67 | 310.0 | 310.0 |  | 322.5 | 306.67 | 335.0 | 298.33 | 290.0 |  | 298.33 | 306.67 | 335.0 | 315.0 | 335.0 | 306.67 | 335.0 | 335.0 | 335.0 | 290.0 | 335.0 | 290.0 | 278.33 |
| [1400776055994877540](https://www.airbnb.co.uk/rooms/1400776055994877540) | 0.82 | 4 | 4.79 (14) | yes | Lift/balcony/skyline view; Superhost; NEW 31 Dec (replaces 813089760121939738, HTTP 410) |  |  |  | 245.33 | 261.5 | 261.5 | 245.33 | 261.5 | 245.33 |  | 245.33 | 261.5 | 261.5 | 261.5 | 261.5 | 245.33 | 261.5 | 245.33 | 245.33 | 245.33 | 245.33 | 245.33 | 261.5 | 245.33 | 261.5 | 245.33 |  | 261.5 | 261.5 | 245.33 | 261.5 | 245.33 |  |
| **Comp median (n)** | | | | | | - (0) | **390.00** (1) | **362.50** (1) | **236.50** (6) | **264.50** (6) | **254.25** (6) | **256.00** (10) | **252.50** (6) | **261.67** (9) | - (0) | **261.67** (9) | **262.75** (6) | **261.50** (7) | **252.50** (6) | **262.75** (6) | **261.67** (9) | **261.50** (7) | **253.50** (8) | **263.17** (8) | **261.67** (7) | **263.33** (9) | **245.33** (7) | **258.50** (6) | **274.00** (10) | **254.25** (6) | **281.00** (9) | **290.50** (4) | **261.50** (5) | **277.00** (6) | **281.00** (11) | **303.50** (5) | **261.67** (11) | **248.83** (9) |
| Wider 2-bed sample median (n) | | | | | | 809.50 (6) | 609.25 (8) | 355.00 (23) | 235.17 (50) | 253.50 (47) | 258.00 (43) | 239.33 (69) | 271.50 (39) | 245.33 (67) | 453.00 (12) | 240.50 (68) | 259.50 (43) | 259.50 (45) | 266.50 (44) | 271.50 (39) | 266.67 (57) | 276.75 (38) | 237.00 (73) | 240.50 (74) | 241.67 (61) | 254.84 (62) | 261.00 (61) | 294.50 (36) | 268.67 (65) | 276.25 (32) | 275.00 (57) | 286.25 (36) | 305.50 (33) | 310.25 (32) | 278.33 (67) | 335.00 (29) | 268.34 (70) | 262.59 (70) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (6)** | | 6 | | no | | not returned | not returned | not returned | **201.67** P0, -14.7% [£605 total, originally £685] | not returned | not returned | not returned | not returned | not returned | **355.00** | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **198.67** P0, -21.6% [£596 total, originally £674] | **201.33** P0, -23.5% [£604 total, originally £684] | **206.00** P0, -21.3% | **225.00** P0, -14.6% | **248.33** P57, +1.2% | **290.50** P83, +12.4% | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned |
| Check time (UTC, 31 Dec) | | | | | | 06:58:23Z-06:58:23Z | 06:58:24Z-06:58:24Z | 06:58:25Z-06:58:25Z | 06:58:25Z-06:58:28Z | 06:58:26Z-06:58:29Z | 06:58:27Z-06:58:29Z | 06:58:27Z-06:58:30Z | 06:58:29Z-06:58:30Z | 06:58:29Z-06:58:33Z | 06:58:30Z-06:58:31Z | 06:58:31Z-06:58:35Z | 06:58:31Z-06:58:33Z | 06:58:32Z-06:58:34Z | 06:58:33Z-06:58:35Z | 06:58:34Z-06:58:36Z | 06:58:35Z-06:58:37Z | 06:58:35Z-06:58:37Z | 06:58:36Z-06:58:39Z | 06:58:38Z-06:58:42Z | 06:58:38Z-06:58:42Z | 06:58:38Z-06:58:41Z | 06:58:40Z-06:58:43Z | 06:58:42Z-06:58:44Z | 06:58:43Z-06:58:45Z | 06:58:43Z-06:58:45Z | 06:58:44Z-06:58:47Z | 06:58:44Z-06:58:46Z | 06:58:45Z-06:58:48Z | 06:58:46Z-06:58:47Z | 06:58:46Z-06:58:50Z | 06:58:48Z-06:58:49Z | 06:58:48Z-06:58:51Z | 06:58:48Z-06:58:53Z |

## Findings
```json
{"findings":[
{"ref":"P20","severity":"high","finding":"The 30 Dec 08:32Z P20 push was the automatic job, with no save (get_user_logs 30-31 Dec: 0 listing / group / account entries; a control read of 29-31 Dec still returns the 31 entries of 29 Dec). It cut 14-29 Jan by 7-12% (16 Jan 300 -> 267, 22 Jan 235 -> 210, 24 Jan 212 -> 192, 29 Jan 253 -> 228). The 24 Jan reason: uncustomized 236, OBA -10% -> 213, DSO -10% -> 192 (base 330, min 180). Airbnb already shows it: 24-27 Jan £596 (was £639) = P0 / -21.6% vs £253.50 (n 8, same-id flat £261.67); 25-28 P0 / -23.5%; 26-29 P0 / -21.3%. Even with the DSO at 0%, 22-27 Jan sits at P0-P22, 12-17% under the median. Call strengthened: 22-27 Jan -10% -> 0% (was -4%). The other calls stand: 3-5 Jan -15% -> 0% and min 3 -> 2 (3-6 Jan £201.67 = P0 / -14.7%; at 0% £228.20 = P50); 6-7 Jan -10% -> -5%; 1-17 Feb -8% -> -2% (half term estimate P36 -> P45); hold 16 Jan +50% min 1 (£355, P25 of the 1-night sample). EV £190 (estimate, upper bound). Confirm or revert (a-reyhan-3012 / a-p20-dec-0212)","source":"get_user_logs listing / group / account 30-31 Dec and listing 29-31 Dec; get_listing_prices 3547481 2027-01-24 reason=true; get_listing_date_overrides 3547481; prices.csv 30 / 31 Dec; Airbnb searches 31 Dec 06:58Z; comps.csv 31 Dec"},
{"ref":"P13","severity":"high","finding":"The twins are still identical (t-p13-parent-2712 not done): the DSO rows of 3064856 and 3090701 match on every date 31 Dec-28 Feb (updated_at 29 Dec 22:05:37Z / 22:05:45-46Z). 16 open nights carry the same PriceLabs price (15-29 Jan plus 1 Mar), and the Airbnb cards are identical on 5 stays (15-18, 16-19, 21-24, 24-27, 27-30 Jan; e.g. 21-24 Jan £507 / £507). No new save on either twin","source":"get_listing_date_overrides 3064856 and 3090701 (31 Dec-1 Mar); get_user_logs 30-31 Dec; prices.csv 31 Dec; Airbnb searches 31 Dec"},
{"ref":"P13","severity":"high","finding":"Reyhan's 29 Dec P13 rows (3-31 Jan -10% min 3; 1-28 Feb -8% min 3) are unchanged, and the same-id comp market is flat (19 of 27 stays). The calls stand: 3-14 Jan 3064856 -10% -> -8%, 3090701 hold, min 3 -> 2 (5-7 Jan Tue-Thu is still not offered, now 5 days out); 15-20 Jan -10% -> -4% / -5% (15-18 Jan both £166.33 = P33 / -25.1% vs £222.17 n 6, or -10.7% vs the flat same-id £186.33; 12-15% under the lines); 21-24 Jan -10% -> 0% / -1% (both £169.00 = P0 / -31.0%, same-id -28%); 24-31 Jan -10% -> -8% (28-31 Jan P17 / -13.4% after the engine took £10-11 off 28-29 Jan); February no deeper cut (P44-P50, -1.3% to +4.3%). Six Nations 13-15 Feb is not offered (min 3; kept median £244, n 5). EV £18 (estimate; next_30 13%). Confirm or revert (a-reyhan-3012 / a-reyhan-1612)","source":"get_listing_date_overrides 3064856 / 3090701; prices.csv 30 / 31 Dec; pl_kpis.csv 31 Dec; Airbnb searches 31 Dec; comps.csv 31 Dec"},
{"ref":"P20","severity":"medium","finding":"Comp replaced: P20 comp 813089760121939738 is delisted (HTTP 410, not returned in any search). It is replaced by 1400776055994877540 (2-bed, sleeps 4, 4.79 from 14 reviews, Superhost, lift / balcony / skyline view, 0.82 km, returned on 27 of 33 stays). P20 keeps 12 comps and P13 keeps 11; all other kept comps returned HTTP 200","source":"Airbnb listing pages 31 Dec 06:58:53-06:59:33Z; Airbnb searches 31 Dec"},
{"ref":"P02 P03 P13 P20","severity":"medium","finding":"No booking was new, changed or cancelled in this batch (reservation rows for P02 / P03 / P10 / P13 / P20 are identical on 30 and 31 Dec). No unsold New Year's Eve night: P13 and P20 are occupied, and P02 / P03 are intentional blocks. P02 is below the 1-BR P25 on 15 of 60 dates and P03 below the 3-BR P25 on 58 of 60 (n 28); their 31 Dec 00:10Z / 04:37Z pushes were engine-only. Numbers only, no move","source":"reservations.csv 30 / 31 Dec; get_user_logs; get_listing_neighborhood_market P02 / P03; prices.csv 31 Dec"}
],
"gaps":["Booking.com NOT CHECKED (bot check, not bypassed)","P20 OBA value before the 30 Dec 08:32Z refresh NOT CHECKED (only today's 24 Jan reason read); the OBA band explanation is inference","P13 28-29 Jan -£10-11 engine step: cause NOT CHECKED (no reason read)","P13 pre-save February DSO value NOT CHECKED","P13 15-24 Jan medians changed only because different comps were returned; n 4-6","P20 Feb and 22-24 Jan positions are card estimates (stays not offered)","P20 16 Jan compared with a mostly unrated 1-night sample (n 12)","P16 / P18 / P19 no data (second account)","Thin sets n 0-1 on 31 Dec-3 Jan","Supported-move figures are card-model estimates; Smoobu Airbnb rules NOT CHECKED (a-airbnb-rules)"]}
```

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps and our Booking.com prices.
2. **P20 engine move:** the 24 Jan reason shows OBA -10% after the 08:32Z refresh. The OBA value before the refresh was not read, so "OBA caused the 7-12% fall" is inference that fits the 16-30-day Aggressive band (t-pl-1819dec-0412). Other dates' reasons are NOT CHECKED.
3. **P13 engine move:** the cause of the £10-11 fall on 28-29 Jan (both twins, no DSO change) is NOT CHECKED. It fits the move into 28 days out.
4. **P13 February:** the DSO value before the 29 Dec 22:05:46Z save was not re-read, so "restore the pre-save rows" has no number (NOT CHECKED).
5. **Comp-set composition:** the P13 15-24 Jan and P20 3-6 Jan medians moved because different comps were returned, not because prices changed (same-id flat or one comp -12%). The calls rest on n = 4-9. 1546299047990791016 is still at -52%.
6. **Stays we are not offered:** P20 22-24 Jan, 12-14 / 13-15 / 15-18 / 19-21 Feb; P13 5-7, 8-10 Jan, all 2-night weekends and 13-15 Feb (Six Nations). Positions there are card estimates or none. P20 6-8 Jan and 20-22 Feb (2-night openings) were not searched.
7. **P20 16 Jan:** no kept comp offers 1 night. The wider 1-night sample (n 12) is mostly new or unrated listings.
8. **Thin like-for-like sets:** n = 0-1 on every stay from 31 Dec to 3 Jan (both areas).
9. **Inferred, not seen:** the Airbnb layer (0.765 to 28 days, 0.900 beyond) and the £150 cleaning. 33 of 33 cards fit within £1.50, but the Smoobu Airbnb rules themselves are NOT CHECKED (a-airbnb-rules). EVs use next_30 (P13 13%, P20 57%) and next_60 (P20 50%).
10. **Coverage:** P02 and P03 are PriceLabs only (n = 28 for P03), with no 31 Dec row in prices.csv (the file starts 1 Jan). P16, P18 and P19 have no data (second account). P02, P03 and P10 have no sellable nights.
