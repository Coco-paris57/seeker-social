# Competitor positioning: WEST + HERTS (D = 2027-01-01)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (carried, as asked).

## Headline
- **There was a new save wave on 31 Dec: 45 listing entries at 16:43:53-16:50:12Z, all from Reyhan, on one login from one IP address.** Group and account logs for 31 Dec-1 Jan are empty (0 / 0). No control read was needed because the listing read was not empty. The wave covers P12, P11, P13, a Marylebone 2-bed (3288517), P20, P04 and SEG. **It explains the 31 Dec 16:44-16:50Z pushes**: P13 3064856 / 3090701 16:47:01Z, P20 16:48:41Z, P13 Vrbo 16:53:16Z. **There was no save on P02 or P03.** Their pushes (P02 1 Jan 00:12Z, P03 Channex 04:10Z) were engine-only.
- **P13: every Sunday-Thursday night from 3 Jan to 4 Feb is now -15% min 3** (3064856 saved 16:46:14-43Z and copied to 3090701 and the Vrbo child in the same second). That is 3-7, 10-14, 17-21 and 24-28 Jan and 31 Jan-4 Feb. Fri/Sat stay at the 29 Dec -10%, and 5-28 Feb at -8%. 1-4 Feb went from -8% to -15%.
  - **The cut goes the wrong way on the evidence.** The same-id comp market is flat or up: 21 of 29 P13 stays are flat, 7 moved +1% to +4%, and one fell (15-18 Jan -2.1%, n 4). We are now **P0-P50 on every stay starting in January, and 20 of 23 cards are 10-44% under the median**. **3064856 3-6 Jan is £141.67 = P0 / -25.8%**, and 21-24 Jan is £165.33 on both twins = P0 / -29.8%.
  - `recommend` (next_60 5% vs market 19%, lead -14 points) says **fix-listing (0%) on every stay**. It never says lower.
- **The P13 twins are still identical (t-p13-parent-2712 not done, and now deeper).** The 31 Dec rows were written with "copy to children" again, so the DSO rows of 3064856 and 3090701 match on every date 1 Jan-28 Feb. **16 open nights carry the same PriceLabs price (16-30 Jan plus 2 Mar)**; yesterday it was 15-29 Jan plus 1 Mar. The Airbnb cards are identical on 5 stays (16-19, 21-24, 25-28, 26-29 and 27-30 Jan; e.g. 21-24 Jan £496 / £496).
  - **New: the twins split on 15 Jan only because of OBA.** 3064856 132 (yesterday 152) vs 3090701 151. The reasons read: seasonality -19%, demand +2% -> 224 on both. Then **OBA -30% on 3064856 vs -20% on 3090701**, Booking Recency -6%, and DSO -10%. Base 270, min 110.
- **P20: 24-28 Jan -10% -> -15% (28 Jan had no DSO) and 7-11 Feb -8% min 4 -> -15% min 3** (16:48:12Z / 16:48:23Z).
  - 24-27 Jan is now **£191.33 = P0 / -26.9%** vs £261.67 (n 9; same-id flat). 25-28 and 26-29 Jan are P0 / -26%.
  - The 24 Jan reason: uncustomized 239 (seasonality -25%, demand -3%), then **OBA -10%** -> 215, then **DSO -15% -> 183, £3 above the £180 minimum**.
  - `recommend` (48% vs 17%, +31 points) says **raise +18.4%**.
  - The min 4 -> 3 on 7-11 Feb is the one part the evidence supports: 7-10 and 8-11 Feb are now bookable (t-p20-minstay-2711).
- **Comp sets: no replacement today.** All 23 kept comps and our 3 listings returned HTTP 200 (06:58:46-06:59:00Z). No comp rating, review count or capacity changed. All kept comps were returned in the searches.

## Sources and method
- **I read the policy first** (`data/policy.json`). I do not raise:
  - the P02 / P03 blocks;
  - P13 as one flat listed twice;
  - the 15% / 20% stay discounts;
  - Booking.com promotions or the Booster;
  - which twin is cheaper. I only report that the twins are identical.
- **Read-only PriceLabs: 13 get_* calls, one per message, all HTTP 200.** No update, delete, accept, refresh or sync call.
  1. `get_user_logs` listing, 31 Dec-1 Jan: **45 entries** (31 Dec 16:43:53-16:50:12Z).
  2. `get_user_logs` group, same window: 0 entries.
  3. `get_user_logs` account, same window: 0 entries.
  4. `get_listing_date_overrides` 3064856, 1 Jan-2 Mar.
  5. `get_listing_date_overrides` 3090701, 1 Jan-2 Mar.
  6. `get_listing_date_overrides` 3547481, 1 Jan-2 Mar.
  7. `get_listing_neighborhood_market` P13 2-BR (n 118): 181 / **215** / 261 / 355 (31 Dec: n 117, same values).
  8. `get_listing_neighborhood_market` P20 2-BR (n 151): 206 / **243** / 322 / 401 (31 Dec: 205 / 249 / 322 / 405).
  9. `get_listing_prices` 3064856, 15 Jan, reason=true.
  10. `get_listing_prices` 3090701, 15 Jan, reason=true.
  11. `get_listing_prices` 3547481, 24 Jan, reason=true.
  12. `get_listing_neighborhood_market` P02 1-BR (n 212).
  13. `get_listing_neighborhood_market` P03 3-BR (n 28).
- **Airbnb live searches:** 82 map-box searches (41 stays x 2 areas), 2027-01-01 06:57:19-06:58:26Z, plus 6 searches for 7-11 Feb at 07:00:29-07:00:37Z. **0 failed pages.** The set-up is the same as since 18 Dec: same centres, about ±1 km, 4 adults (search parameter), entire home, 2+ bedrooms, GBP.
- **Stays (today is Friday, New Year's Day):**
  - **1-3 Jan (this Fri-Sun)**, 2-4 and 3-5 Jan (the 2-night stays the min 3 rows shut out), and 3-6 Jan.
  - **5-7 Jan (Tue-Thu)**, 6-8 Jan, and **8-10 Jan (next Fri-Sun)**.
  - January weekends and 3-night stays through January, plus 16-17 Jan (1 night).
  - **31 Jan-2 Feb and 31 Jan-3 Feb (D+30, new)**.
  - February: 5-7 Feb; **7-10, 8-11 and 9-11 Feb (new, the P20 7-11 Feb save)**; 12-14 Feb; **13-15 Feb (Six Nations, Eng v Fra Sun 14 Feb)**; **half term 15-18 and 15-19 Feb**; 19-21 and 20-22 Feb (Eng v Ita Sat 20 Feb); 22-25 and 22-28 Feb.
  - Dropped: 31 Dec-1 Jan and 31 Dec-2 Jan (now past).
- **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed).
- **Method (unchanged):** price = Airbnb displayed total / nights, **cleaning included**. Taxes are not shown separately.
  - Quality line = comp median x (1 + `quality_premium`). 3090701 4.46 (13) gives -0.116. 3064856 4.21 (14) gives -0.15 (the cap).
  - P20 5.0 (6): the tool gives +0.084, but I keep the x0.85 line because there are only 6 reviews (a-p20-conversion).
  - `recommend` uses next-60 occupancy from `pl_kpis.csv` 1 Jan: **P13 5% vs 19% (-14 points; was -13)** and **P20 48% vs 17% (+31; was +33)**. next_30: P13 10% (13%), P20 53% (57%).
- **Card model: 46 of 46 of our cards fit.** Room = PriceLabs x 0.765 on nights up to D+28 (29 Jan) and x 0.900 beyond, plus £150 cleaning. Example: P20 24-27 Jan (183 + 186 + 184) x 0.765 + 150 = £573.0 (seen £574). Stays that cross 29 Jan fit the per-night split: 28-31 Jan 0.813, 29 Jan-1 Feb 0.857.
- **Day-over-day:** against the 31 Dec comp-west rows in `data/snapshots/2026-12-31/comps.csv`, **390 id-stay pairs match**. The same-id medians are flat on 21 of 29 P13 stays and 29 of 30 P20 stays. Seven P13 stays moved +1% to +4% (5-7 Jan +2.8%, 27-30 Jan +4.1%, 22-28 Feb +4.3%); one fell (15-18 Jan -2.1%, n 4). P20 10-13 Jan moved +0.6%. **No same-id median fell by more than 2.1%.**
- **comps.csv:** `data/snapshots/2027-01-01/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 31 Dec 11-column header and appended **4,015 rows**:
  - kept comps: P13 263, P20 281;
  - ours: `P13:ours` 33, `P20:ours` 13;
  - wider 2-bed sample: `P13:wide` 1,721, `P20:wide` 1,704.
- **Recompute check** (`snapshot.load('2027-01-01')` + `positioning.comp_summary`):

| Stay | n | Median | Ours | Pctl | vs median |
|---|---|---|---|---|---|
| P13 3-6 Jan (3064856) | 9 | 191.0 | 141.67 | P0 | -25.8% |
| P13 21-24 Jan | 5 | 235.67 | 165.33 | P0 | -29.8% |
| P20 3-6 Jan | 8 | 236.5 | 202.67 | P0 | -14.3% |
| P20 24-27 Jan | 9 | 261.67 | 191.33 | P0 | -26.9% |

## Comp sets
- **There is no replacement today (t-comps).** P13 keeps 11 comps and P20 keeps 12, the same ids as 31 Dec.
  - Every kept comp answered HTTP 200 and was returned on 7-37 of 41 stays.
  - 1400776055994877540 (added 31 Dec) was returned on 34 of 41 stays.
  - The `t-comps` question of agreeing one replacement with comp-east is still open.
- **Ratings: no change.** Comp medians: **P13 4.75 from 17 reviews; P20 4.79 from 19.** Ours: P13 3090701 4.46 (13), 3064856 4.21 (14); P20 5.0 (6). Review gaps: P13 -4 / -3; P20 -13.
- **1546299047990791016 is still discounted** (10-13 Jan £113, was £116.67). It stays in the set.
- **Composition:** the "not returned" cells are mostly booked dates or stays under a comp's minimum. Medians where n < 5 (P13 15-17 / 15-18 / 22-24 Jan, 12-14 Feb; P20 3-5 Jan, 9-11 Feb) are indicative only.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)
**What is new in the DSOs (all from the 31 Dec 16:46Z saves, identical on both twins):**

| Nights | 30-31 Dec | Now |
|---|---|---|
| 3-7 Jan | -10% m3 | **-15% m3** |
| 8-9 Jan | -10% m3 | -10% m3 |
| 10-14 Jan | -10% m3 | **-15% m3** |
| 15-16 Jan | -10% m3 | -10% m3 |
| 17-21 Jan | -10% m3 | **-15% m3** |
| 22-23 Jan | -10% m3 | -10% m3 |
| 24-28 Jan | -10% m3 | **-15% m3** |
| 29-30 Jan | -10% m3 | -10% m3 |
| 31 Jan | -10% m3 | **-15% m3** |
| 1-4 Feb | -8% m3 | **-15% m3** |
| 5-28 Feb | -8% m3 | -8% m3 |

- **The -15% nights fell 5-8% in PriceLabs.** Examples: 3 Jan 128 -> 120 and 149 -> 138; 21 Jan 154 -> 144; 1 Feb 174 -> 161 and 172 -> 158.
- **29-30 Jan also fell about 6%, with no DSO change** (166 -> 155, 177 -> 165). These dates crossed into 28 days out, the same step as 28-29 Jan yesterday; the cause is NOT CHECKED.
- **3064856 15 Jan fell 152 -> 132** because of OBA -30% (3090701 is at -20%).
- **1 Mar fell 221 -> 188 / 185** (the step at about 60 days).
- Min stay is still 3 everywhere, so the **5-7 Jan Tue-Thu, 8-10 Jan and every 2-night weekend are not offered**.
- next_30 fell 13% -> 10% and next_60 7% -> 5% with no booking change. The market next_60 is 19%.
- **Market bands (PriceLabs 2-BR):**
  - 3 Jan: P50 182.7, occupancy 36% (STLY 48%).
  - 15 Jan: 184.7, 26% (16%).
  - 24 Jan: 175.2, 18% (13%).
  - 31 Jan: 177.6, 16% (4%).
  - 14 Feb: 175.2, 19% (14%).
  - 15 Feb: 180.7, 20% (15%).

| Stay | Ours 3064856 / 3090701 (yday) | Kept median (n); same-id | Pctl / vs median | vs quality line | Wider median (n) |
|---|---|---|---|---|---|
| **1-3 Jan (Fri-Sun)** | 1-2 Jan booked / blocked | - (0) | | | 242.00 (10) |
| 2-4 / 3-5 Jan | not offered (min 3) | 198.00 (5) / 176.50 (6) | est. 3064856 P40 / P33 | | 211.25 / 190.00 |
| **3-6 Jan** | **141.67 / 155.33** (147.33 / 163.00) | 191.00 (9) | **P0 / -25.8%; P22 / -18.7%** | -12.7% / -8.0% | 191.00 (49) |
| **5-7 Jan (Tue-Thu)** | **not offered (min 3)** | 198.00 (8); same-id +2.8% | est. P25 / P38 | | 202.75 (42) |
| 6-8 Jan | not offered (min 3) | 187.25 (6) | | | 204.00 (43) |
| **8-10 Jan (next Fri-Sun)** | not offered (min 3) | 182.50 (5) | | | 202.75 (44) |
| 10-13 Jan | not returned / **152.67** (146.00 / -) | 156.33 (7); flat | 3090701 P43 / -2.3% | +10.5% | 198.67 (61) |
| 15-18 Jan | 158.67 / 163.67 (166.33 / 166.33) | 285.50 (4); same-id -2.1% | P25 / -44% / -43% | -35% | 209.00 (52) |
| 16-19 Jan | **161.33 / 161.33** (166.33 / 166.33) | 222.17 (6) | **P17 / -27.4%** | -14.6% / -17.9% | 213.33 (51) |
| 18-20 / 19-21 / 20-22 / 21-23 Jan | not offered (min 3) | 244.00 / 238.75 / 238.75 / 244.00 | | | 225-233 |
| **21-24 Jan** | **165.33 / 165.33** (169.00 / 169.00) | 235.67 (5) | **P0 / -29.8%** | -17.5% / -20.6% | 221.67 (53) |
| 24-27 Jan | not returned / 156.33 (164.33 / 164.33) | 208.67 (9); same-id +1.3% | P22 / -25.1% | -15.3% | 214.50 (66) |
| 25-28 Jan | 157.33 / 157.33 (- / 165.67) | 195.83 (10) | P30 / -19.7% | -5.5% / -9.1% | 209.50 (66) |
| 26-29 Jan | 158.67 / 158.67 | 181.50 (8); same-id +2.3% | P25 / -12.6% | +2.8% / -1.1% | 210.33 (55) |
| 27-30 Jan | 162.33 / 162.33 (178.33 / 178.33) | 201.67 (10); same-id +4.1% | P20 / -19.5% | -5.3% / -8.9% | 213.33 (59) |
| 28-31 Jan | 175.67 / not returned (192.33 / 191.33) | 205.67 (8) | P25 / -14.6% | +0.5% | 213.33 (59) |
| 29 Jan-1 Feb | 186.67 / 186.00 (203.33 / 202.00) | 208.67 (9); same-id +1.0% | P33 / -10.5%; -10.9% | +5.2% / +0.8% | 217.00 (58) |
| 30 Jan-2 Feb | 195.33 / 194.00 (206.00 / 203.67) | 235.67 (7); same-id +1.1% | P43 / -17.1%; -17.7% | -2.5% / -6.9% | 227.17 (54) |
| **31 Jan-3 Feb (D+30, new)** | **194.33 / 192.33** | 196.50 (6) | **P50 / -1.1%; -2.1%** | +16.3% / +10.7% | 235.67 (57) |
| 5-7 Feb / 12-14 Feb | not offered (min 3) | 244.00 (5) / 347.00 (2) | | | 243 / 244 |
| 7-10 Feb | not returned / 203.00 | 202.00 (10) | P50 / +0.5% | +13.7% | 225.00 (69) |
| 8-11 Feb | 206.67 / 204.00 | 200.00 (9) | P56 / +3.3%; +2.0% | +21.6% / +15.4% | 227.17 (56) |
| **13-15 Feb (Six Nations)** | not offered (min 3); PL 180 / 176 and 177 / 173 | 244.00 (5) | | | 244.00 (38) |
| **15-18 Feb (half term)** | **207.00 / 204.33** (208.67 / 206.00) | 208.67 (9) | **P44 / -0.8%; -2.1%** | +16.7% / +10.8% | 216.00 (62) |
| 15-19 Feb | 194.75 / not returned | 196.00 (8) | P38 / -0.6% | +16.9% | 225.00 (59) |
| 19-21 / 20-22 Feb | not offered (min 3) | 235.50 (7) / 233.25 (6) | | | 243 / 241 |
| 22-25 Feb | 208.00 / 205.33 (209.00 / 206.33) | 208.00 (10) | P50 / 0.0%; P30 / -1.3% | +17.6% / +11.7% | 216.00 (71) |
| 22-28 Feb | 184.00 / 181.33 (185.17 / -) | 191.50 (8); same-id +4.3% | P50 / -3.9%; P25 / -5.3% | +13.0% / +7.1% | 216.67 (67) |

**`recommend`** (lead -14 points): **fix-listing (0%) on every priced stay** ("behind market while already at P__: conversion/visibility problem, not price").

**Supported positioning (P13).** These are confirm-or-revert calls on Reyhan's saves: the 29 Dec 22:05Z rows (a-reyhan-3012 / a-reyhan-1612) and the **new 31 Dec 16:46Z rows**. Corentin decides. The sizes are yesterday's calls, because the market did not move; the 31 Dec -15% is the first thing to undo:

| Nights | 3064856 now -> call | 3090701 now -> call | Position at the call (estimate) |
|---|---|---|---|
| 3-7 Jan | -15% -> **-8%** | -15% -> **-10%** | 3-6 Jan £149.08 P22 / -21.9% and £161.24 P22 / -15.6% |
| 8-9 Jan | -10% -> -8% | hold -10% | |
| 10-14 Jan | -15% -> -8% | -15% -> -10% | 10-13 Jan £147.43 P43 / -5.7% and £158.54 P57 / +1.4% |
| 15-16 Jan | -10% -> -4% | -10% -> -5% | 16-19 Jan £173.10 / £171.82 P33 / -22% |
| 17-20 Jan | -15% -> -4% | -15% -> -5% | |
| 21-23 Jan | -15% / -10% -> 0% | -15% / -10% -> -1% | 21-24 Jan £180.47 / £179.16, still P0 / -24% |
| 24-30 Jan | -15% / -10% -> -8% | -15% / -10% -> -8% | 24-27 Jan £164.82 P22 / -21.0%; 27-30 Jan £169.06 P20 / -16.2% |
| 31 Jan-4 Feb | -15% -> **-10%** | -15% -> **-10%** | 31 Jan-3 Feb £202.79 / £200.56 P50 / +3.2% / +2.1% |

- **Min 3 -> 2 on 3-14 Jan.** 2-4, 3-5, 5-7, 6-8 and 8-10 Jan are all shut out now. The estimated 3064856 cards at 2 nights would be P25-P40.
- **31 Jan-4 Feb: -10%, not the pre-save -8%.** At -15% the flat is already at P50 / -1%, 11-16% over its quality lines (Feb nights carry the 0.900 Airbnb layer, not 0.765). -10% matches the Jan rows (range -10% to -8%).
- **February (5-28 Feb -8% min 3): hold.** We sit at P38-P56, -6% to +3%, 7-22% over the lines (7-11 Feb, half term, 22-28 Feb). There is no case for a deeper cut.
  - **Six Nations 13-15 Feb:** +5% on 14-15 Feb is still supported (t-feb-compression-2312). The kept median is £244 (n 5), but we are not offered for 2 nights.
- **a-p13-base-0312: keep base 270.** The 15 Jan reason confirms base 270 and min 110.
- **OBA -30% on 3064856** (15 Jan) vs -20% on 3090701 is a PriceLabs setting for t-pl-1819dec-0412. It now costs 3064856 £19 on that night (152 -> 132). Ask PriceLabs, or set the OBA the same on both.
- **Sizing (estimate; one flat, so sized on 3064856; next_30 10%):**

| Dates | Paid change | x 0.10 |
|---|---|---|
| 3-9 Jan | +£42.1 | £4 |
| 10-14 Jan | +£37.7 | £4 |
| 15-20 Jan | +£71.1 | £7 |
| 21-23 Jan | +£45.6 | £5 |
| 24-30 Jan | +£50.1 | £5 |
| 31 Jan-4 Feb | +£42.8 | £4 |
| **Total** | +£289.4 | **£29** |

Yesterday's EV was £18; it is higher today because the 31 Dec -15% rows widened the gap.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6)
**What is new in the DSOs (31 Dec 16:48Z saves):**
- 24-27 Jan: -10% -> **-15%**; 28 Jan: no DSO -> **-15%**; all min 3.
- 7-11 Feb: -8% min 4 -> **-15% min 3**.
- Unchanged:
  - 3-5 Jan -15% min 3;
  - 6-7 Jan -10% min 2;
  - 15 Jan -8%;
  - 16 Jan +50% min 1;
  - 17-23 Jan -10% min 3;
  - 29-30 Jan min 2;
  - 1-6 and 12-17 Feb -8% min 4;
  - 18-19 Feb min 3;
  - 20-21 Feb min 2;
  - 22-28 Feb -2% min 4.

**PriceLabs moves:**
- 24-27 Jan 192 / 197 / 193 / 203 -> 183 / 186 / 184 / 194.
- **28 Jan 215 -> 189.**
- 7-11 Feb fell 7-9% (e.g. 9 Feb 227 -> 208).
- 30 Jan 250 -> 235 with no DSO change (NOT CHECKED).
- 3-7 Jan moved -1% to +4%.

**Bookings:** no P20 booking is new or changed. next_30 57% -> 53% and next_60 50% -> 48% (window roll) vs a market of 17%.

**Market bands (PriceLabs 2-BR):**
- 3 Jan: P50 207.6, occupancy 39% (STLY 29%).
- 16 Jan: 201.6, 17% (18%).
- 24 Jan: 196.5, 11% (11%).
- 8 Feb: 209.9, 9% (8%).
- 14 Feb: 200.5, 7% (12%).
- 15 Feb: 206.0, 7% (11%).

| Stay | Ours today (yday) | Kept median (n); same-id | Pctl / vs median | vs line x0.85 | Wider median (n) |
|---|---|---|---|---|---|
| **1-3 Jan (Fri-Sun)** | occupied (to 3 Jan) | 362.50 (1) | | | 353.50 (17) |
| 3-5 Jan | not offered (min 3) | 247.75 (4) | est. P25 / -8.0% | | 245.50 (42) |
| **3-6 Jan** | **202.67** (201.67), card £608 | 236.50 (8) | **P0 / -14.3%** | +0.8% | 242.33 (56) |
| **5-7 Jan (Tue-Thu)** | not offered (5 Jan min 3) | 267.50 (5) | est. P20 / -14.2% | | 261.50 (47) |
| 6-8 Jan (new) | **233.50**, card £467 | 267.50 (5) | P20 / -12.7% | +2.7% | 267.25 (44) |
| 8-16 Jan | booked | | | | |
| **16-17 Jan (1 n)** | **£356 total** (£355), now shown with strike £393 | no kept comp offers 1 night | wider 1-night **P38** (n 13, median £443) | | 443.00 (13) |
| 17-22 Jan | booked | | | | |
| 22-24 Jan | not offered (min 3) | 261.50 (7) | est. P14 / -8.9% | | 290.25 (38) |
| **24-27 Jan** | **191.33** (198.67), card £574 vs strike £648 | 261.67 (9); same-id flat | **P0 / -26.9%** | **-14.0%** | 244.17 (68) |
| 25-28 Jan | 194.00 (201.33) | 261.67 (9) | P0 / -25.9% | -12.8% | 241.67 (75) |
| 26-29 Jan | 194.67 (206.00) | 261.67 (9) | P0 / -25.6% | -12.5% | 245.17 (68) |
| 27-30 Jan | 207.33 (225.00) | 245.33 (5) | P0 / -15.5% | -0.6% | 245.33 (55) |
| 28-31 Jan | 228.33 (248.33) | 273.16 (8) | P25 / -16.4% | -1.7% | 265.33 (59) |
| 29-31 Jan (weekend) | 270.00 (290.50) | 255.50 (5) | P80 / +5.7% | +24.3% | 280.25 (40) |
| **31 Jan-2 Feb / 31 Jan-3 Feb (D+30)** | booked (31 Jan-7 Feb) | 262.75 (6) / 267.00 (11) | | | 263.75 / 248.33 |
| **7-10 Feb (new)** | **245.67**, card £737 vs strike £807 | 271.34 (10) | **P40 / -9.5%** | +6.5% | 279.66 (60) |
| 8-11 Feb (new) | 243.00, £729 | 271.34 (10) | P30 / -10.4% | +5.4% | 257.17 (64) |
| 12-14 / **13-15 Feb (Six Nations)** | not offered (min 4) | 261.50 (5) / 277.00 (6) | est. P60 / P67 | | 306.50 / 308.50 |
| **15-18 Feb (half term)** | not offered (min 4) | 271.34 (10) | est. P40 / -5.5% | | 287.67 (61) |
| 15-19 Feb (half term, 4 n) | **254.50**, £1,018 | 265.75 (8) | **P50 / -4.2%** | +12.7% | 280.00 (62) |
| 19-21 Feb | not offered (19 Feb min 3) | 303.50 (5) | | | 310.00 (29) |
| 20-22 Feb (new) | 310.00, £620 | 277.00 (6) | P67 / +11.9% | +31.7% | 310.00 (29) |
| 22-28 Feb | booked (Booking.com) | 277.00 (11) | | | 254.25 (82) |

**`recommend`** (lead +31 points, tool quality +0.084): **"raise +18.4%"** on every priced stay below P75, and "raise +5%" on 29-31 Jan (P80). I keep the x0.85 line (a-p20-conversion).

**Supported positioning (P20, a-p20-dec-0212).** These are confirm-or-revert calls on Reyhan's 29 Dec and **31 Dec** saves (a-reyhan-3012 / a-reyhan-1912); Corentin decides:
- **3-5 Jan: -15% -> 0% and min 3 -> 2 (range -10% to 0%).**
  - At 0%, 3-6 Jan would be about £229.40: P50 / -3.0%, 14% over the line.
  - Reason: P0 today, and the 3 Jan market is at 39% vs 29% STLY. This is the last chance: the check-in is in 2 days.
- **6-7 Jan: -10% -> -5%.** 6-8 Jan would be about £242.15: P20 / -9.5%.
- **16 Jan: hold +50% min 1.** £356 sits at P38 of the 1-night sample (median £443).
- **22-28 Jan: -10% / -15% -> 0% (range -4% to 0%).**
  - At 0%: 24-27 Jan £215.90 (P11 / -17.5%), 25-28 Jan £219.20 (P0 / -16.2%), 22-24 Jan £256.48 (P43 / -1.9%).
  - Reason: the same-id market is flat at £261.67, OBA -10% already applies, and the 31 Dec -15% takes 24 Jan to £3 over the £180 floor.
- **29-31 Jan: hold (0%)** (P80).
- **7-11 Feb: -15% -> -2%, and keep the new min 3.**
  - At -2%: 7-10 Feb £275.52 (P50 / +1.5%), 8-11 Feb £272.40 (P50 / +0.4%).
  - Reason: the min 3 opens the stay; the -15% is not needed.
- **12-17 Feb: -8% -> -2% (unchanged call).** Half term 15-19 Feb would be about £264.50 (P50 / -0.5%). Six Nations 13-15 Feb is already above the median (est. P67). Min 4 still blocks 12-14, 13-15 and 15-18 Feb (t-p20-minstay-2711).
- **Sizing (estimate):**

| Dates | Paid change | Factor | EV |
|---|---|---|---|
| 3-5 Jan | +£80.7 | x 0.53 | **£43** |
| 6-7 Jan | +£17.6 | x 0.53 | **£9** |
| 22-28 Jan | +£162.7 | x 0.53 | **£86** |
| 7-17 Feb | +£229.7 | x 0.48 | **£110** (upper bound; min 4 on 12-17 Feb limits what can sell) |
| **Total** | | | **£248** (yesterday £190) |

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); 0 of 60 nights open. No logged save; the 1 Jan 00:12Z push was engine-only.
- 1-BR daily bands (n 212): **below P25 on 15 of 60 dates (unchanged).**

| Date | Price today (yday) | 1-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 2 Jan | 125 (125) | 147.8 / 174.4 (224.9 / 268.2) | below P25 | -28% | 49% (49%) |
| 8 Jan | 110 (112) | 131.6 / 168.9 (209.9 / 247.3) | below P25 | -35% | 22% (41%) |
| 15 Jan | 128 (130) | 130.8 / 171.3 (209.9 / 243.9) | below P25 | -25% | 22% (37%) |
| 22 Jan | 149 (149) | 135.9 / 172.8 (209.9 / 249.8) | P25-P50 | -14% | 26% (27%) |
| 31 Jan (D+30) | 148 (161) | 129.4 / 168.1 (207.2 / 242.8) | P25-P50 | -12% | 21% (15%) |
| 5 Feb | 172 (172) | 142.1 / 172.1 (212.3 / 254.3) | P25-P50 | -0% | 24% (18%) |
| 14 Feb (Six Nations) | 164 (161) | 142.5 / 172.1 (216.2 / 254.9) | P25-P50 | -5% | 21% (14%) |
| 16 Feb (half term) | 164 (162) | 142.3 / 173.6 (223.5 / 253.3) | P25-P50 | -6% | 20% (18%) |
| 20 Feb (Six Nations) | 171 (167) | 147.6 / 176.8 (223.4 / 259.8) | P25-P50 | -3% | 20% (16%) |

- **Supported: none (0%), because of the intentional block.**

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); 0 of 60 open. Pushed 1 Jan 04:10Z with no logged save.
- 3-BR daily bands (n 28): **below P25 on 58 of 60 dates (unchanged).**

| Date | Price today (yday) | 3-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 2 Jan | 244 (255) | 350.4 / 393.8 (510.6 / 609) | below P25 | -38% | 60% (53%) |
| 8 Jan | 198 (205) | 312.9 / 344.1 (376.3 / 439.2) | below P25 | -42% | 19% (46%) |
| 15 Jan | 246 (251) | 312.5 / 340.9 (410.4 / 459.6) | below P25 | -28% | 28% (23%) |
| 22 Jan | 289 (293) | 303.9 / 326.7 (400.9 / 485) | below P25 | -12% | 27% (29%) |
| 31 Jan (D+30) | 250 (261) | 295.6 / 342.5 (379.2 / 469.6) | below P25 | -27% | 15% (7%) |
| 5 Feb | 309 (312) | 340.9 / 375.3 (464.5 / 522.5) | below P25 | -18% | 27% (6%) |
| 14 Feb | 293 (292) | 333.8 / 350.4 (403.3 / 476.1) | below P25 | -16% | 20% (27%) |
| 16 Feb (half term) | 279 (279) | 321.6 / 345.7 (419.1 / 477.6) | below P25 | -19% | 11% (0%) |
| 20 Feb | 323 (320) | 336.6 / 353.6 (430.5 / 472.3) | below P25 | -9% | 19% (7%) |

- **Supported: none (0%), because of the intentional block.** With n = 28 the bands are indicative only.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
These are not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2027-01-01)
- **Platform:** Airbnb. **Check date:** 2027-01-01 (per-stay times are in the last row and in the `source` column of comps.csv). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the listing was not returned for that stay (booked, min stay, or not offered).
- For our rows, "P__, ±%" is our percentile and our gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 1 Jan-3 Jan | 2 Jan-4 Jan | 3 Jan-5 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 6 Jan-8 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-17 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 24 Jan-27 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 27 Jan-30 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 30 Jan-1 Feb | 30 Jan-2 Feb | 31 Jan-2 Feb | 31 Jan-3 Feb | 5 Feb-7 Feb | 7 Feb-10 Feb | 8 Feb-11 Feb | 9 Feb-11 Feb | 12 Feb-14 Feb | 13 Feb-15 Feb | 15 Feb-18 Feb | 15 Feb-19 Feb | 19 Feb-21 Feb | 20 Feb-22 Feb | 22 Feb-25 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  | 318.67 |  |  |  |  |  | 347.67 |  | 347.67 |  |  |  |  |  |  | 347.67 | 347.67 | 347.67 | 347.67 | 347.67 |  | 347.67 |  | 347.67 |  |  |  | 347.67 | 347.67 |  |  |  | 347.67 |  |  |  | 347.67 | 319.33 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  |  | 207.0 | 198.67 | 207.0 |  | 207.0 | 198.67 | 225.5 | 223.33 |  | 235.67 | 244.0 | 244.0 | 244.0 | 244.0 | 235.67 |  | 235.67 | 235.67 | 235.67 | 235.67 | 235.67 | 244.0 | 235.67 | 244.0 | 235.67 | 244.0 |  | 244.0 | 235.67 | 235.67 | 244.0 | 244.0 | 244.0 | 235.67 | 231.5 | 244.0 |  | 235.67 |  |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.87 (15) | no | Free parking; garden; free cancellation |  |  |  | 169.67 |  |  |  | 169.67 |  |  |  |  |  |  |  |  |  |  |  |  | 170.33 | 177.0 |  |  | 183.0 |  |  |  | 169.67 |  | 169.67 | 169.67 |  |  |  | 169.67 | 161.0 |  |  | 169.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 3.77 (13) | no | Private back garden; rating 3.77 (was 4.0) |  | 198.0 | 177.0 |  | 176.5 | 176.5 | 176.5 | 156.33 | 191.0 |  |  | 163.67 | 193.5 | 196.0 | 197.0 | 200.0 |  | 203.0 | 174.67 | 175.33 | 176.0 | 177.67 | 179.0 | 205.5 |  | 201.5 | 178.0 | 201.5 | 179.0 | 217.5 | 190.67 | 192.33 | 217.5 |  | 228.5 | 196.67 | 185.25 | 235.5 | 233.0 | 205.33 | 181.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 2 bath |  |  | 176.0 | 162.33 | 189.0 | 198.0 |  |  |  |  |  |  |  | 212.0 | 214.0 |  | 207.67 |  | 180.0 | 183.0 | 187.0 | 194.67 | 202.67 |  | 198.0 |  | 191.33 |  | 184.33 |  | 195.33 | 200.0 |  |  |  | 202.33 | 196.0 |  |  | 207.33 | 199.5 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  | 167.5 | 152.5 | 141.67 | 152.5 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 |  | 151.67 | 161.67 | 182.5 | 159.67 | 164.5 |  | 151.5 |  |  | 145.33 | 145.33 |  |  |  |  |  | 175.0 | 165.5 | 145.33 | 140.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.75 (20) | no | none listed |  | 216.0 | 216.0 | 191.0 | 216.0 |  |  |  |  |  |  | 208.67 | 233.5 | 233.5 | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 | 208.67 |  | 208.67 | 208.67 | 233.5 | 208.67 | 233.5 |  | 233.5 | 208.67 | 233.5 | 208.67 | 208.67 | 233.5 |  | 233.5 | 208.67 | 196.0 | 233.5 | 233.5 | 208.67 | 183.5 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  | 416.67 | 431.0 | 431.0 | 423.0 | 428.0 | 477.0 | 456.67 |  | 450.67 | 459.0 | 459.0 | 459.0 | 468.0 | 456.67 | 477.0 | 444.67 | 444.67 | 444.67 | 450.67 | 456.67 | 477.0 | 448.33 | 455.5 | 434.0 | 433.5 | 419.33 | 450.0 | 419.33 | 419.33 | 433.5 | 450.0 | 442.0 | 419.33 | 412.25 | 450.0 | 442.0 | 419.33 | 410.67 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.45 (53) | no | 1.5 bath; newly refurbished |  |  |  |  |  |  |  | 113.0 |  | 120.33 |  | 120.33 |  |  |  |  |  |  |  | 120.67 | 120.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 158.33 | 143.0 |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  | 315.5 |  | 300.67 | 347.0 | 378.5 |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 | 254.33 | 254.33 |  | 254.33 |  | 269.0 | 254.33 | 269.0 | 254.33 | 269.0 | 254.33 | 269.0 | 254.33 |  | 269.0 |  | 269.0 | 254.33 | 246.75 | 269.0 | 269.0 | 254.33 | 239.33 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.76 (17) | no | Paid parking; garden |  | 164.0 | 152.5 | 141.67 | 152.5 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 161.67 | 167.5 | 155.0 | 157.5 |  |  | 151.67 | 151.67 | 162.5 |  |  |  |  | 182.5 | 172.5 | 151.67 | 147.5 |
| **Comp median (n)** | | | | | | - (0) | **198.00** (5) | **176.50** (6) | **191.00** (9) | **198.00** (8) | **187.25** (6) | **182.50** (5) | **156.33** (7) | **225.50** (3) | **285.50** (4) | - (0) | **222.17** (6) | **244.00** (5) | **238.75** (6) | **238.75** (6) | **244.00** (5) | **235.67** (5) | **251.25** (4) | **208.67** (9) | **195.83** (10) | **181.50** (8) | **201.67** (10) | **205.67** (8) | **233.50** (7) | **208.67** (9) | **233.50** (7) | **235.67** (7) | **233.50** (7) | **196.50** (6) | **244.00** (5) | **202.00** (10) | **200.00** (9) | **238.75** (6) | **347.00** (2) | **244.00** (5) | **208.67** (9) | **196.00** (8) | **235.50** (7) | **233.25** (6) | **208.00** (10) | **191.50** (8) |
| Wider 2-bed sample median (n) | | | | | | 242.00 (10) | 211.25 (28) | 190.00 (31) | 191.00 (49) | 202.75 (42) | 204.00 (43) | 202.75 (44) | 198.67 (61) | 212.50 (40) | 209.00 (52) | 278.50 (8) | 213.33 (51) | 225.00 (43) | 224.75 (48) | 230.50 (46) | 232.75 (46) | 221.67 (53) | 233.50 (41) | 214.50 (66) | 209.50 (66) | 210.33 (55) | 213.33 (59) | 213.33 (59) | 228.50 (50) | 217.00 (58) | 232.00 (47) | 227.17 (54) | 224.25 (50) | 235.67 (57) | 243.00 (37) | 225.00 (69) | 227.17 (56) | 233.50 (47) | 244.00 (36) | 244.00 (38) | 216.00 (62) | 225.00 (59) | 243.00 (41) | 240.75 (44) | 216.00 (71) | 216.67 (67) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.46 (13)** | | 6 | | no | | not returned | not returned | not returned | **155.33** P22, -18.7% [£466 total, originally £521] | not returned | not returned | not returned | **152.67** P43, -2.3% | not returned | **163.67** P25, -42.7% [£491 total, originally £551] | not returned | **161.33** P17, -27.4% [£484 total, originally £543] | not returned | not returned | not returned | not returned | **165.33** P0, -29.8% [£496 total, originally £557] | not returned | **156.33** P22, -25.1% | **157.33** P30, -19.7% [£472 total, originally £528] | **158.67** P25, -12.6% | **162.33** P20, -19.5% | not returned | not returned | **186.00** P33, -10.9% | not returned | **194.00** P43, -17.7% [£582 total, originally £636] | not returned | **192.33** P50, -2.1% [£577 total, originally £630] | not returned | **203.00** P50, +0.5% | **204.00** P56, +2.0% | not returned | not returned | not returned | **204.33** P44, -2.1% | not returned | not returned | not returned | **205.33** P30, -1.3% | **181.33** P25, -5.3% |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | **141.67** P0, -25.8% [£425 total, originally £474] | not returned | not returned | not returned | not returned | not returned | **158.67** P25, -44.4% | not returned | **161.33** P17, -27.4% [£484 total, originally £543] | not returned | not returned | not returned | not returned | **165.33** P0, -29.8% [£496 total, originally £557] | not returned | not returned | **157.33** P30, -19.7% [£472 total, originally £528] | **158.67** P25, -12.6% | **162.33** P20, -19.5% [£487 total, originally £546] | **175.67** P25, -14.6% [£527 total, originally £567] | not returned | **186.67** P33, -10.5% | not returned | **195.33** P43, -17.1% [£586 total, originally £646] | not returned | **194.33** P50, -1.1% [£583 total, originally £640] | not returned | not returned | **206.67** P56, +3.3% | not returned | not returned | not returned | **207.00** P44, -0.8% | **194.75** P38, -0.6% | not returned | not returned | **208.00** P50, +0.0% | **184.00** P50, -3.9% |
| Check time (UTC, 1 Jan) | | | | | | 06:57:19Z-06:57:19Z | 06:57:19Z-06:57:20Z | 06:57:19Z-06:57:20Z | 06:57:19Z-06:57:22Z | 06:57:19Z-06:57:21Z | 06:57:21Z-06:57:23Z | 06:57:21Z-06:57:23Z | 06:57:22Z-06:57:26Z | 06:57:23Z-06:57:25Z | 06:57:24Z-06:57:27Z | 06:57:24Z-06:57:24Z | 06:57:25Z-06:57:28Z | 06:57:25Z-06:57:28Z | 06:57:27Z-06:57:29Z | 06:57:28Z-06:57:31Z | 06:57:29Z-06:57:31Z | 06:57:29Z-06:57:33Z | 06:57:30Z-06:57:32Z | 06:57:31Z-06:57:36Z | 06:57:32Z-06:57:37Z | 06:57:33Z-06:57:37Z | 06:57:33Z-06:57:37Z | 06:57:36Z-06:57:39Z | 06:57:37Z-06:57:40Z | 06:57:37Z-06:57:41Z | 06:57:38Z-06:57:40Z | 06:57:40Z-06:57:44Z | 06:57:41Z-06:57:43Z | 06:57:41Z-06:57:44Z | 06:57:42Z-06:57:44Z | 07:00:29Z-07:00:32Z | 07:00:29Z-07:00:33Z | 07:00:29Z-07:00:32Z | 06:57:44Z-06:57:46Z | 06:57:44Z-06:57:47Z | 06:57:45Z-06:57:49Z | 06:57:45Z-06:57:50Z | 06:57:47Z-06:57:49Z | 06:57:47Z-06:57:50Z | 06:57:49Z-06:57:53Z | 06:57:50Z-06:57:54Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 1 Jan-3 Jan | 2 Jan-4 Jan | 3 Jan-5 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 6 Jan-8 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-17 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 24 Jan-27 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 27 Jan-30 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 30 Jan-1 Feb | 30 Jan-2 Feb | 31 Jan-2 Feb | 31 Jan-3 Feb | 5 Feb-7 Feb | 7 Feb-10 Feb | 8 Feb-11 Feb | 9 Feb-11 Feb | 12 Feb-14 Feb | 13 Feb-15 Feb | 15 Feb-18 Feb | 15 Feb-19 Feb | 19 Feb-21 Feb | 20 Feb-22 Feb | 22 Feb-25 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  | 281.0 |  |  |  | 281.0 |  | 281.0 |  | 281.0 |  |  |  |  | 281.0 |  | 281.0 | 281.0 | 281.0 |  | 281.0 |  | 281.0 |  | 281.0 |  | 281.0 |  | 281.0 | 281.0 |  |  |  | 281.0 |  |  |  |  | 277.0 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (25) | no | Terrace; free parking; free cancellation |  | 234.0 | 234.0 | 221.33 |  | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 |  | 227.67 | 243.5 | 243.5 | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 227.67 |  | 227.67 | 243.5 | 227.67 | 243.5 | 227.67 | 243.5 | 227.67 |  | 227.67 | 227.67 |  |  |  | 227.67 | 219.75 |  |  | 227.67 | 211.83 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  |  | 298.0 | 298.0 | 271.5 | 261.67 | 271.5 | 261.67 |  | 261.67 |  | 271.5 | 271.5 | 271.5 | 261.67 | 271.5 | 261.67 | 261.67 | 261.67 | 263.33 | 265.33 | 277.5 | 267.0 | 277.5 | 267.0 | 277.5 | 267.0 | 277.5 |  |  |  |  | 359.5 | 349.67 | 344.5 | 359.5 | 359.5 | 349.67 | 339.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  | 227.67 |  |  |  | 253.33 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 285.33 |  | 298.67 | 294.33 |  |  |  | 289.0 | 281.5 |  |  |  | 282.67 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  |  | 382.67 |  | 382.67 |  | 382.67 |  |  |  |  | 382.67 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |  | 382.67 |  | 382.67 |  | 382.67 |  | 382.67 | 382.67 |  |  |  | 382.67 |  |  |  | 382.67 | 377.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  |  |  | 267.5 | 267.5 | 247.0 | 227.0 |  |  |  |  | 264.0 | 281.5 | 281.5 | 264.0 | 238.33 | 247.0 | 227.0 | 227.0 | 227.0 | 227.0 | 227.0 | 247.0 | 227.0 | 247.0 | 238.33 | 264.0 | 250.0 | 303.5 | 261.67 | 261.67 |  | 303.5 | 292.5 | 261.67 | 251.5 | 303.5 | 292.5 | 261.67 | 248.83 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  | 357.0 |  |  |  | 333.33 |  | 333.33 |  | 333.33 |  |  |  |  | 333.33 |  | 333.33 | 333.33 | 333.33 |  | 333.33 |  | 333.33 |  | 333.33 |  | 333.33 |  | 333.33 | 333.33 |  |  |  | 333.33 | 329.75 |  |  | 333.33 | 326.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | no | Lift/paid parking/balcony |  |  |  | 219.33 |  |  |  |  |  |  |  |  |  |  |  |  |  | 477.0 |  |  |  |  |  |  |  |  |  |  | 203.33 |  | 218.0 | 214.33 |  |  |  | 201.0 | 203.75 |  |  | 202.33 | 209.67 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | yes | Lift/Thames view; Superhost; free cancellation |  | 194.0 |  |  |  |  |  |  | 207.0 | 187.33 |  | 176.33 |  | 191.5 | 192.5 |  |  |  |  |  |  |  |  |  |  |  |  |  | 167.33 |  |  |  | 189.0 | 197.0 | 193.0 | 172.33 |  | 202.0 | 196.0 |  | 169.67 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.28 | 5 | 4.58 (78) | no | Parking (title); kept since 23 Dec |  | 220.0 | 206.5 | 202.67 | 206.5 | 206.5 | 238.5 | 200.33 | 222.5 | 210.33 |  |  | 198.0 | 198.0 | 198.0 | 210.5 | 210.33 | 222.5 | 212.67 | 222.0 | 222.0 | 232.0 | 241.67 | 255.5 | 241.67 | 241.0 | 230.67 | 224.0 |  | 251.0 | 218.0 | 218.0 | 222.0 | 251.0 | 236.5 | 218.0 |  |  | 236.5 | 218.0 | 223.67 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost | 362.5 | 335.0 | 322.5 | 298.33 | 310.0 | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 |  | 306.67 |  | 310.0 | 310.0 | 322.5 | 306.67 | 335.0 | 298.33 | 290.0 | 290.0 |  | 306.67 |  | 315.0 | 335.0 | 306.67 | 322.5 | 298.33 | 335.0 | 298.33 | 290.0 | 310.0 | 335.0 | 335.0 |  | 280.0 | 335.0 | 335.0 | 290.0 | 278.33 |
| [1400776055994877540](https://www.airbnb.co.uk/rooms/1400776055994877540) | 0.82 | 4 | 4.79 (14) | yes | Lift/balcony/skyline view; Superhost; added 31 Dec (replaced 813089760121939738) |  | 261.5 | 261.5 | 245.33 | 261.5 |  | 261.5 | 245.33 | 261.5 | 245.33 |  | 245.33 | 261.5 | 261.5 | 261.5 | 261.5 | 245.33 | 261.5 | 245.33 | 245.33 | 245.33 | 245.33 |  | 261.5 |  | 261.5 | 245.33 | 261.5 | 245.33 | 261.5 | 245.33 | 245.33 | 261.5 | 261.5 | 261.5 |  | 237.25 | 261.5 | 261.5 | 245.33 |  |
| **Comp median (n)** | | | | | | **362.50** (1) | **234.00** (5) | **247.75** (4) | **236.50** (8) | **267.50** (5) | **267.50** (5) | **254.25** (6) | **257.50** (10) | **252.50** (6) | **261.67** (9) | - (0) | **271.34** (8) | **252.50** (4) | **261.50** (7) | **261.50** (7) | **262.75** (6) | **261.67** (9) | **261.50** (7) | **261.67** (9) | **261.67** (9) | **261.67** (9) | **245.33** (5) | **273.16** (8) | **255.50** (5) | **274.00** (8) | **254.25** (6) | **267.00** (9) | **262.75** (6) | **267.00** (11) | **277.50** (5) | **271.34** (10) | **271.34** (10) | **241.75** (4) | **261.50** (5) | **277.00** (6) | **271.34** (10) | **265.75** (8) | **303.50** (5) | **277.00** (6) | **261.67** (9) | **277.00** (11) |
| Wider 2-bed sample median (n) | | | | | | 353.50 (17) | 275.00 (31) | 245.50 (42) | 242.33 (56) | 261.50 (47) | 267.25 (44) | 259.75 (44) | 243.33 (67) | 271.75 (40) | 243.50 (60) | 443.00 (13) | 243.50 (62) | 258.00 (39) | 261.50 (45) | 269.50 (44) | 269.50 (40) | 270.67 (56) | 290.25 (38) | 244.17 (68) | 241.67 (75) | 245.17 (68) | 245.33 (55) | 265.33 (59) | 280.25 (40) | 266.67 (61) | 304.50 (35) | 261.33 (55) | 263.75 (38) | 248.33 (64) | 290.50 (36) | 279.66 (60) | 257.17 (64) | 293.50 (35) | 306.50 (33) | 308.50 (33) | 287.67 (61) | 280.00 (62) | 310.00 (29) | 310.00 (29) | 270.00 (58) | 254.25 (82) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (6)** | | 6 | | no | | not returned | not returned | not returned | **202.67** P0, -14.3% | not returned | **233.50** P20, -12.7% | not returned | not returned | not returned | not returned | **356.00** [£356 total, originally £393] | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **191.33** P0, -26.9% [£574 total, originally £648] | **194.00** P0, -25.9% | **194.67** P0, -25.6% [£584 total, originally £661] | **207.33** P0, -15.5% | **228.33** P25, -16.4% | **270.00** P80, +5.7% | not returned | not returned | not returned | not returned | not returned | not returned | **245.67** P40, -9.5% [£737 total, originally £807] | **243.00** P30, -10.4% [£729 total, originally £802] | not returned | not returned | not returned | not returned | **254.50** P50, -4.2% | not returned | **310.00** P67, +11.9% | not returned | not returned |
| Check time (UTC, 1 Jan) | | | | | | 06:57:50Z-06:57:51Z | 06:57:50Z-06:57:52Z | 06:57:51Z-06:57:54Z | 06:57:52Z-06:57:55Z | 06:57:54Z-06:57:57Z | 06:57:54Z-06:57:57Z | 06:57:55Z-06:57:57Z | 06:57:56Z-06:57:59Z | 06:57:57Z-06:57:59Z | 06:57:58Z-06:58:02Z | 06:57:58Z-06:57:59Z | 06:57:59Z-06:58:03Z | 06:58:00Z-06:58:02Z | 06:58:00Z-06:58:02Z | 06:58:02Z-06:58:04Z | 06:58:02Z-06:58:04Z | 06:58:03Z-06:58:06Z | 06:58:04Z-06:58:06Z | 06:58:05Z-06:58:09Z | 06:58:05Z-06:58:08Z | 06:58:07Z-06:58:10Z | 06:58:07Z-06:58:10Z | 06:58:09Z-06:58:13Z | 06:58:10Z-06:58:12Z | 06:58:11Z-06:58:14Z | 06:58:11Z-06:58:14Z | 06:58:13Z-06:58:16Z | 06:58:14Z-06:58:16Z | 06:58:14Z-06:58:18Z | 06:58:15Z-06:58:17Z | 07:00:29Z-07:00:32Z | 07:00:32Z-07:00:37Z | 07:00:33Z-07:00:35Z | 06:58:16Z-06:58:19Z | 06:58:16Z-06:58:18Z | 06:58:18Z-06:58:22Z | 06:58:19Z-06:58:22Z | 06:58:19Z-06:58:21Z | 06:58:19Z-06:58:21Z | 06:58:21Z-06:58:25Z | 06:58:22Z-06:58:26Z |

## Findings
```json
{"findings":[
{"ref":"P13","severity":"critical","finding":"Reyhan saved 45 listing DSOs on 31 Dec 16:43:53-16:50:12Z (one login, one IP address; group / account logs empty). On P13 3064856 (copied to 3090701 and the Vrbo child in the same second) every Sun-Thu night from 3 Jan to 4 Feb is now -15% min 3: 3-7, 10-14, 17-21 and 24-28 Jan and 31 Jan-4 Feb (was -10%; 1-4 Feb was -8%). Fri/Sat stay at -10%, and 5-28 Feb at -8%. PriceLabs fell 5-8% on those nights (3 Jan 128 -> 120, 21 Jan 154 -> 144). The comps reject it: the same-id market is flat or up (21 of 29 stays flat, 7 +1% to +4%, one -2.1%). 20 of 23 January cards are now 10-44% under the median: 3064856 3-6 Jan £141.67 = P0 / -25.8% (n 9); both twins 21-24 Jan £165.33 = P0 / -29.8%; 24-27 Jan P22 / -25.1%. recommend (next_60 5% vs 19%) = fix-listing 0% everywhere, never lower. Calls: 3-14 Jan -> -8% (3064856) / -10% (3090701) with min 3 -> 2; 15-20 Jan -> -4% / -5%; 21-23 Jan -> 0% / -1%; 24-30 Jan -> -8%; 31 Jan-4 Feb -15% -> -10%; February hold -8%. EV £29 (estimate, next_30 10%). Confirm or revert (a-reyhan-3012 / a-reyhan-1612)","source":"get_user_logs listing / group / account 31 Dec-1 Jan; get_listing_date_overrides 3064856 / 3090701; prices.csv 31 Dec / 1 Jan; pl_kpis.csv 1 Jan; Airbnb searches 1 Jan 06:57-07:00Z; comps.csv 1 Jan"},
{"ref":"P13","severity":"high","finding":"The twins are still identical, and the 31 Dec saves made it worse (t-p13-parent-2712 not done): the new rows were copied from 3064856 to 3090701 again (add_custom_pricing_from_parent), so the DSO rows match on every date 1 Jan-28 Feb. 16 open nights carry the same PriceLabs price (16-30 Jan plus 2 Mar), and the Airbnb cards are identical on 5 stays (16-19, 21-24, 25-28, 26-29, 27-30 Jan; e.g. 21-24 Jan £496 / £496). The only split is OBA: on 15 Jan, 3064856 has OBA -30% and 3090701 -20% (both seasonality -19%, demand +2%, Booking Recency -6%, DSO -10%, base 270, min 110), giving 132 vs 151. 3064856 fell 152 -> 132 overnight","source":"get_user_logs listing 31 Dec; get_listing_date_overrides 3064856 / 3090701; get_listing_prices 3064856 and 3090701 2027-01-15 reason=true; prices.csv 1 Jan; Airbnb searches 1 Jan"},
{"ref":"P20","severity":"high","finding":"31 Dec 16:48Z saves on P20: 24-28 Jan -10% (28 Jan none) -> -15% min 3, and 7-11 Feb -8% min 4 -> -15% min 3. The 24 Jan reason: uncustomized 239 (seasonality -25%, demand -3%), then OBA -10% -> 215, then DSO -15% -> 183, £3 over the £180 minimum (base 330). Airbnb 24-27 Jan £574 = P0 / -26.9% vs £261.67 (n 9, same-id flat); 25-28 and 26-29 Jan P0 / -26%. 7-10 Feb £245.67 = P40 / -9.5%. recommend (48% vs 17%) = raise +18.4%. Calls: 3-5 Jan -15% -> 0% min 3 -> 2 (3-6 Jan P0 / -14.3% -> about P50 / -3.0%; check-in in 2 days); 6-7 Jan -10% -> -5%; 22-28 Jan -> 0% (24-27 Jan still P11 / -17.5% at 0%); 7-11 Feb -15% -> -2%, keeping the new min 3 (7-10 Feb P50 / +1.5%); 12-17 Feb -8% -> -2%; hold 16 Jan +50% min 1 (£356, P38 of the 1-night sample, median £443) and 29-31 Jan (P80). EV £248 (estimate, upper bound). Confirm or revert (a-reyhan-3012 / a-p20-dec-0212)","source":"get_user_logs listing 31 Dec; get_listing_date_overrides 3547481; get_listing_prices 3547481 2027-01-24 reason=true; prices.csv 31 Dec / 1 Jan; pl_kpis.csv 1 Jan; Airbnb searches 1 Jan; comps.csv 1 Jan"},
{"ref":"P13 P20","severity":"medium","finding":"The comp sets are stable: all 23 kept comps and our 3 listings returned HTTP 200 (06:58:46-06:59:00Z), with no rating, review-count or capacity change. Each comp was returned on 7-37 of 41 stays. No replacement today. 1400776055994877540 (added 31 Dec) was returned on 34 of 41 stays. Comp medians: P13 4.75 from 17 reviews (ours 4.46 (13) / 4.21 (14)); P20 4.79 from 19 (ours 5.0 (6))","source":"Airbnb listing pages and searches 1 Jan"},
{"ref":"P02 P03","severity":"medium","finding":"There was no save on P02 or P03 since 31 Dec 06:00Z. Their pushes (P02 1 Jan 00:12Z, P03 04:10Z) were engine-only. P02 is below the 1-BR P25 on 15 of 60 dates, and P03 below the 3-BR P25 on 58 of 60 (n 28). Both are intentional blocks (0 of 60 open). Numbers only, no move","source":"get_user_logs 31 Dec-1 Jan; get_listing_neighborhood_market P02 / P03; prices.csv 1 Jan"}
],
"gaps":["Booking.com NOT CHECKED (bot check, not bypassed)","Why OBA is -30% on 3064856 and -20% on 3090701 for 15 Jan: NOT CHECKED (only the 15 Jan reasons read); the lead-time band explanation is inference","P13 29-30 Jan and P20 30 Jan fell about 6% with no DSO change: cause NOT CHECKED (no reason read; fits the 28-day step)","Stays we are not offered (P13 all 2-night stays and 13-15 Feb; P20 3-5, 5-7, 22-24 Jan, 12-18 Feb) use card-model estimates","Thin kept sets: n 0-1 on 1-3 Jan; n 2-4 on P13 15-17 / 15-18 / 22-24 Jan and 12-14 Feb, and on P20 3-5 Jan and 9-11 Feb","P20 16 Jan compared with a wider 1-night sample (n 13)","Supported-move figures and EVs are card-model estimates; Smoobu Airbnb rules NOT CHECKED (a-airbnb-rules)","P16 / P18 / P19: no data (second account)"]}
```

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps and our Booking.com prices.
2. **The OBA split on the P13 twins.** 15 Jan reads OBA -30% on 3064856 and -20% on 3090701. Why they differ, and on which other dates, is NOT CHECKED (only 15 Jan was read). A lead-time band is inference.
3. **Engine moves without a save:** P13 29-30 Jan (-6%), P13 1 Mar (-15%) and P20 30 Jan (-6%). The causes are NOT CHECKED. They fit the 28-day and 60-day steps.
4. **Stays we are not offered:** P13 every 2-night stay (min 3), including 5-7 Jan Tue-Thu, 8-10 Jan and Six Nations 13-15 Feb; P20 3-5, 5-7 and 22-24 Jan and 12-18 Feb (min 3-4). Positions there are card-model estimates.
5. **Thin like-for-like sets:** n = 0-1 on 1-3 Jan in both areas; n = 2-4 on P13 15-17 / 15-18 / 22-24 Jan and 12-14 Feb, and on P20 3-5 Jan and 9-11 Feb.
6. **P20 16 Jan:** no kept comp offers 1 night. The wider 1-night sample (n 13) is mostly new or unrated listings.
7. **Inferred, not seen:** the Airbnb layer (0.765 on nights to D+28, 0.900 beyond) and the £150 cleaning. 46 of 46 cards fit, but the Smoobu Airbnb rules themselves are NOT CHECKED (a-airbnb-rules). EVs use next_30 (P13 10%, P20 53%) and next_60 (P20 48%).
8. **Coverage:** P02 and P03 are PriceLabs only (n = 28 for P03). P16, P18 and P19 have no data (second account). P02, P03 and P10 have no sellable nights.
