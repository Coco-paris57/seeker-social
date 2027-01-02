# Competitor positioning: WEST + HERTS (D = 2027-01-02)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (carried, as asked).

## Headline
- **New save wave on 1 Jan: 62 listing entries at 20:09:05-20:17:25Z, all from Reyhan, one IP address on one login (web).** Group and account logs for 1-2 Jan are empty (0 / 0). The listing read was not empty, so the group and account reads serve as the control reads. **The wave explains the 1 Jan 20:09-20:18Z push wave.** The pushes follow the saves: P13 saves end 20:11:02Z, push 20:11:30Z, PriceLabs refresh 20:11:29Z. P20 saves end 20:14:07Z, push 20:14:31Z, refresh 20:14:30Z. The P13 Vrbo push was 20:17:27Z. **There was no save on P02 or P03.** Their pushes (P02 2 Jan 00:09Z, P03 Channex 04:02Z) were engine-only.
- **P13: most of the 31 Dec -15% rows are undone. Reyhan saved -8% min 3 on 3-7, 10-14, 17-21 and 24-28 Jan, and then -5% min 3 on 31 Jan-28 Feb** (3064856 20:10:34-20:11:02Z). Each row was copied to 3090701 and the Vrbo child in the same second. On 31 Jan-4 Feb, a -8% row was saved first and the -5% row replaced it, so -5% is what stands.
  - Compared with yesterday's calls: **3-14 Jan -8% and 24-28 Jan -8% match them. 31 Jan-4 Feb and February (-5%) go further up than the call** (-10% and hold -8%). Both moves are supported: February now sits at P50-P71.
  - **Not undone:** the Fri/Sat -10% rows of 29 Dec (8-9, 15-16, 22-23 and 29-30 Jan); 17-21 Jan at -8% (call -4% / -5%); 21-23 Jan at -8% / -10% (call 0% / -1%); and min 3 everywhere.
  - **21-24 Jan is still P0 / -31.3% on both twins (£505 / £505, n 6). 15-18 and 16-19 Jan are P17-P20 / -22% to -27%.**
  - `recommend` (next_60 3% vs market 19%, lead -16 points) says **fix-listing (0%) on every stay**. It never says lower.
- **The P13 twins are still identical (t-p13-parent-2712 not done; 18 more copy-from-parent rows on 1 Jan).** The DSO rows of 3064856 and 3090701 match on every date from 2 Jan to 28 Feb. **16 open nights carry the same PriceLabs price: 17-31 Jan plus 3 Mar** (yesterday: 16-30 Jan plus 2 Mar). The Airbnb cards are identical on 6 stays: 21-24, 24-27, 25-28, 26-29, 27-30 and 28-31 Jan (e.g. 21-24 Jan £505 / £505). **The cause is inference:** the twins differ only where OBA differs. On 16 Jan, 3064856 fell 154 -> 131 with no DSO change. The reason read: seasonality -19% (218), demand +1% (222), **OBA -30%** (155), Booking Recency -6% (145), DSO -10% (131). 3090701 fell 154 -> 149 on the same date.
- **P20: the 1 Jan saves softened three of the 31 Dec rows, but not to the calls.** 3-5 Jan went -15% -> -10% min 3, 24-28 Jan -15% -> -10%, 7-11 Feb -15% -> -10% min 3, and 12-17 Feb -8% -> -5% min 4 (20:13:47-20:14:07Z).
  - **24-27 Jan is still P0 / -23.6% (£600 vs £261.67, n 9), and all five stays from 24 to 31 Jan are P0.** 3-6 Jan (check-in tomorrow) is P12 / -10.2%.
  - **February slid without any DSO change.** PriceLabs 18-21 Feb fell 263-276 -> 242-263 (-5% to -7%). The 18 Feb reason: seasonality -23% (254), demand +9% (276), **OBA -5%** (263). Yesterday's price was 276, equal to today's market-adjusted price, which fits OBA turning on (inference; yesterday's factors NOT CHECKED). So 7-11 Feb rose only 0-1% despite -15% -> -10%, and 12-17 Feb fell 1-2% despite -8% -> -5%.
  - `recommend` (47% vs 17%, +30 points) says **raise +18.4%**.
- **Comp sets: no replacement today.** All 23 kept comps and our 3 listings returned HTTP 200 (06:59:12-06:59:29Z). No rating, review count, capacity, Superhost or bedroom field changed. Every kept comp was returned on 6-38 of 42 stays.
- **The same-id market is flat for P20** (37 of 39 stays; 8-10 Jan +2.3%, 10-13 Jan -0.3%). **For P13 it is flat to slightly softer** (22 of 39 flat). The falls are in early and mid January: 5-7 Jan -2.8%, 6-8 Jan -4.7%, 16-19 Jan -5.2%, and 15-17 Jan -8.2% (n 3). Late January moved -0.2% to -1.8%, and February 0% to +1.7%. No same-id median rose by more than 2.3%.

## Sources and method
- **Policy read first** (`data/policy.json`). I do not raise:
  - the P02 / P03 blocks;
  - P13 as one flat listed twice;
  - the 15% / 20% stay discounts;
  - Booking.com promotions or the Booster;
  - which twin is cheaper.
  - I only report that the twins are identical, which breaks `twin_listings` ("never making them identical").
- **Read-only PriceLabs: 12 get_* calls, one per message, all HTTP 200.** No update, delete, accept, refresh or sync call.
  1. `get_user_logs` listing, 1-2 Jan: **62 entries** (1 Jan 20:09:05-20:17:25Z).
  2. `get_user_logs` group, 1-2 Jan: 0 entries.
  3. `get_user_logs` account, 1-2 Jan: 0 entries.
  4. `get_listing_date_overrides` 3064856, 2 Jan-3 Mar.
  5. `get_listing_date_overrides` 3090701, 2 Jan-3 Mar.
  6. `get_listing_date_overrides` 3547481, 2 Jan-3 Mar.
  7. `get_listing_neighborhood_market` P13 2-BR (n 118): **181 / 216 / 260 / 354** (1 Jan: 181 / 215 / 261 / 355).
  8. `get_listing_neighborhood_market` P20 2-BR (n 151): **205 / 243 / 322 / 401** (unchanged).
  9. `get_listing_neighborhood_market` P02 1-BR (n 212).
  10. `get_listing_neighborhood_market` P03 3-BR (n 28).
  11. `get_listing_prices` 3064856, 16 Jan, reason=true.
  12. `get_listing_prices` 3547481, 18 Feb, reason=true.
- **Airbnb live searches:** 84 map-box searches (42 stays x 2 areas), 2027-01-02 06:59:30-07:00:50Z, 408 result pages, **0 failed pages**. The set-up is the same as since 18 Dec: same centres, about ±1 km, 4 adults (search parameter), entire home, 2+ bedrooms, GBP. Listing pages: 26 of 26 HTTP 200.
- **Stays (today is Saturday 2 Jan):**
  - **2-4 Jan** (check-in today), 3-5 Jan and 3-6 Jan;
  - **5-7 Jan (Tue-Thu midweek)** and 6-8 Jan;
  - **8-10 Jan (next Fri-Sun)**;
  - January weekends and 3-night stays through January, plus 16-17 Jan (1 night);
  - **1-3 Feb and 1-4 Feb (D+30, new)**;
  - February: 5-7 Feb; 7-10, 8-11 and 9-11 Feb; 12-14 Feb; **13-15 Feb (Six Nations weekend)**; **half term 15-18 and 15-19 Feb**; 19-21 and 20-22 Feb (Six Nations weekend); 22-25 and 22-28 Feb.
  - Dropped: 1-3 Jan (now past).
- **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed).
- **Method (unchanged):** price = Airbnb displayed total / nights, **cleaning included**. Taxes are not shown separately.
  - Quality line = comp median x (1 + `quality_premium`). 3090701 4.46 (13) gives -0.116. 3064856 4.21 (14) gives -0.15 (the cap).
  - P20 5.0 (6): the tool gives +0.084, but I keep the x0.85 line because there are only 6 reviews (a-p20-conversion).
  - `recommend` uses next-60 occupancy from `pl_kpis.csv` (2 Jan): **P13 3% vs 19% (-16 points; was -14)** and **P20 47% vs 17% (+30; was +31)**. next_30: P13 7% (was 10%), P20 50% (53%). Both moves are window roll only; there was no booking change on P13 or P20.
- **Card model: 49 of 49 of our cards fit.** Room = PriceLabs x 0.765 on nights up to D+28 (30 Jan) and x 0.900 beyond, plus £150 cleaning. Example: P20 24-27 Jan (195 + 199 + 194) x 0.765 + 150 = £599.8 (seen £600). Stays that cross 30 Jan fit the per-night split: P13 29 Jan-1 Feb 0.813, 30 Jan-2 Feb 0.859.
  - **That layer also explains P20 29-31 Jan falling £270.00 -> £252.50 (-6.5%) with PriceLabs nearly flat** (233 / 235 -> 231 / 233): 30 Jan moved inside 28 days, into the 0.765 step (inference from the fit).
- **Day-over-day:** against the 1 Jan comp-west rows in `data/snapshots/2027-01-01/comps.csv`, **528 id-stay pairs match** (kept comps and ours).
- **comps.csv:** `data/snapshots/2027-01-02/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 1 Jan 11-column header and appended **4,164 rows**:
  - kept comps: P13 265, P20 303;
  - ours: `P13:ours` 36, `P20:ours` 13;
  - wider 2-bed sample: `P13:wide` 1,757, `P20:wide` 1,790.
- **Recompute check** (`snapshot.load('2027-01-02')` + `positioning.comp_summary`):

| Stay | n | Median | Ours | Pctl | vs median |
|---|---|---|---|---|---|
| P13 3-6 Jan (3064856) | 9 | 191.0 | 149.00 | P11 | -22.0% |
| P13 21-24 Jan | 6 | 245.0 | 168.33 | P0 | -31.3% |
| P20 3-6 Jan | 8 | 236.5 | 212.33 | P12 | -10.2% |
| P20 24-27 Jan | 9 | 261.67 | 200.00 | P0 | -23.6% |

## Comp sets
- **There is no replacement today (t-comps).** P13 keeps 11 comps and P20 keeps 12, the same ids as 31 Dec and 1 Jan.
  - Every kept comp answered HTTP 200.
  - 1546299047990791016 (P13) was returned on only 6 of 42 stays, but it is active (page 200, priced on 10-13 Jan, 15-18 Jan and half term).
  - The `t-comps` question of agreeing one P20 replacement with comp-east is still open.
- **Ratings: no change.** Comp medians: **P13 4.75 from 17 reviews; P20 4.79 from 19.** Ours: P13 3090701 4.46 (13), 3064856 4.21 (14); P20 5.0 (6). Review gaps: P13 -4 / -3; P20 -13.
- **Comps that left stays since yesterday** (61 id-stay cells incl. ours, listed in scratch `dod.out`). The main ones are P13 1014671215040555613 (10 stays, incl. 20-22 Jan and 28 Jan-2 Feb), 1205241472054931937 (7) and 1201539290247676065 (6), and P20 1568001017881493647 (4).
  - These could be bookings, a minimum-stay change or ranking. This method cannot tell them apart, so comp pickup is NOT CHECKED.
- **Composition:** medians where n < 5 are indicative only. These are P13 2-4 Jan, 15-17 Jan, 20-22 Jan, 22-24 Jan, 28-31 Jan, 1-3 Feb, 5-7 Feb and 13-15 Feb; and P20 3-5 Jan and 9-11 Feb.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)
**DSOs now (identical on both twins; from `get_listing_date_overrides`, 2 Jan):**

| Nights | 31 Dec-1 Jan | Now (saved) |
|---|---|---|
| 2 Jan | -5% m3 | -5% m3 (9 Dec) |
| 3-7 Jan | -15% m3 | **-8% m3** (1 Jan 20:10:34Z) |
| 8-9 Jan | -10% m3 | -10% m3 (29 Dec) |
| 10-14 Jan | -15% m3 | **-8% m3** (20:10:38Z) |
| 15-16 Jan | -10% m3 | -10% m3 (29 Dec) |
| 17-21 Jan | -15% m3 | **-8% m3** (20:10:46Z) |
| 22-23 Jan | -10% m3 | -10% m3 (29 Dec) |
| 24-28 Jan | -15% m3 | **-8% m3** (20:10:50Z) |
| 29-30 Jan | -10% m3 | -10% m3 (29 Dec) |
| 31 Jan-4 Feb | -15% m3 | **-5% m3** (-8% at 20:10:55Z, then replaced by -5% at 20:11:02Z) |
| 5-28 Feb | -8% m3 | **-5% m3** (20:11:02Z) |
| 1-3 Mar | none | none |

**PriceLabs moves (1 Jan -> 2 Jan file):**
- The re-saved nights rose 7-9%: 3 Jan 120 -> 129 and 138 -> 148; 10 Jan 116 -> 125; 21 Jan 144 -> 155; 24 Jan 138 -> 150.
- 31 Jan-4 Feb rose 4-13%: 1 Feb 161 -> 180 and 158 -> 178. 5-28 Feb rose 4-6% (e.g. 15 Feb 173 -> 182).
- **Down with no DSO change:**
  - 3064856 16 Jan 154 -> 131. The reason read is in the Headline: OBA -30% on base 270, min 110.
  - 3090701 16 Jan 154 -> 149.
  - 29-30 Jan 155 / 165 -> 153 / 153. These fit the 28-day step seen on 28-29 Jan yesterday; the cause is NOT CHECKED.
  - 2 Mar 224 -> 191 / 189 (the about-60-day step).
- Min stay is still 3 on every date, so **2-4 Jan, 5-7 Jan (Tue-Thu), 8-10 Jan (Fri-Sun) and every 2-night weekend are not offered.**
- next_30 10% -> 7% and next_60 5% -> 3% (window roll; no P13 booking change). The market next_60 is 19%.

**Market bands (PriceLabs 2-BR, n 118):**
- 3 Jan: P50 182.6, occupancy 36% (STLY 50%).
- 8 Jan: 183.0, 29% (22%).
- 15 Jan: 183.8, 26% (18%).
- 24 Jan: 172.8, 18% (13%).
- 1 Feb: 177.5, 16% (2%).
- 14 Feb: 175.1, 19% (14%).
- 15 Feb: 177.5, 20% (15%).

Positions per stay, all Airbnb all-in £/night. "(yday)" is 1 Jan. The quality line is median x 0.850 (3064856) / x 0.884 (3090701).

| Stay | Ours 3064856 / 3090701 (yday) | Kept median (n); same-id d/d | Pctl / vs median | vs quality line | Wider 2-bed median (n) |
|---|---|---|---|---|---|
| 2 Jan-4 Jan | not returned / not returned | 167.50 (3); same-id +0.0% |  |  | 196.00 (20) |
| 3 Jan-5 Jan | not returned / not returned | 171.00 (5); same-id -1.5% |  |  | 190.00 (32) |
| 3 Jan-6 Jan | 149.00 (141.67) / 163.33 (155.33) | 191.00 (9); same-id +0.0% | P11 / -22.0%; P33 / -14.5% | -8.2%; -3.3% | 188.33 (42) |
| 5 Jan-7 Jan | not returned / not returned | 192.50 (8); same-id -2.8% |  |  | 203.75 (40) |
| 6 Jan-8 Jan | not returned / not returned | 193.75 (8); same-id -4.7% |  |  | 203.75 (44) |
| 8 Jan-10 Jan | not returned / not returned | 207.00 (5); same-id +0.0% |  |  | 207.00 (41) |
| 10 Jan-13 Jan | 147.00 / not returned (152.67) | 173.33 (6); same-id +0.0% | P17 / -15.2% | -0.2% | 192.67 (61) |
| 15 Jan-17 Jan | not returned / not returned | 204.50 (4); same-id -8.2% |  |  | 209.50 (34) |
| 15 Jan-18 Jan | 154.33 (158.67) / 163.67 (163.67) | 211.00 (5); same-id -2.2% | P20 / -26.9%; P20 / -22.4% | -14.0%; -12.3% | 211.00 (49) |
| 16 Jan-17 Jan | not returned / not returned | - (0) |  |  | 278.50 (8) |
| 16 Jan-19 Jan | 159.00 (161.33) / 163.67 (161.33) | 210.67 (6); same-id -5.2% | P17 / -24.5%; P17 / -22.3% | -11.2%; -12.1% | 213.33 (51) |
| 18 Jan-20 Jan | not returned / not returned | 233.50 (5); same-id +0.0% |  |  | 222.25 (44) |
| 19 Jan-21 Jan | not returned / not returned | 244.00 (5); same-id +0.0% |  |  | 227.75 (42) |
| 20 Jan-22 Jan | not returned / not returned | 214.00 (3); same-id +0.0% |  |  | 224.25 (42) |
| 21 Jan-23 Jan | not returned / not returned | 244.00 (5); same-id +0.0% |  |  | 230.50 (40) |
| 21 Jan-24 Jan | 168.33 (165.33) / 168.33 (165.33) | 245.00 (6); same-id +0.0% | P0 / -31.3%; P0 / -31.3% | -19.2%; -22.3% | 216.67 (57) |
| 22 Jan-24 Jan | not returned / not returned | 251.25 (4); same-id +0.0% |  |  | 236.00 (38) |
| 24 Jan-27 Jan | 165.33 / 165.33 (156.33) | 179.00 (9); same-id -0.2% | P22 / -7.6%; P22 / -7.6% | +8.7%; +4.5% | 210.33 (63) |
| 25 Jan-28 Jan | 166.00 (157.33) / 166.00 (157.33) | 181.67 (11); same-id -0.3% | P27 / -8.6%; P27 / -8.6% | +7.5%; +3.4% | 206.17 (60) |
| 26 Jan-29 Jan | 167.00 (158.67) / 167.00 (158.67) | 185.00 (11); same-id -0.6% | P27 / -9.7%; P27 / -9.7% | +6.2%; +2.1% | 216.00 (61) |
| 27 Jan-30 Jan | 167.33 (162.33) / 167.33 (162.33) | 200.00 (10); same-id -0.8% | P20 / -16.3%; P20 / -16.3% | -1.6%; -5.4% | 213.00 (62) |
| 28 Jan-31 Jan | 167.33 (175.67) / 167.33 | 226.67 (4); same-id -1.8% | P25 / -26.2%; P25 / -26.2% | -13.1%; -16.5% | 216.00 (49) |
| 29 Jan-31 Jan | not returned / not returned | 238.75 (6); same-id +0.0% |  |  | 240.00 (45) |
| 29 Jan-1 Feb | 177.67 (186.67) / not returned (186.00) | 183.00 (7); same-id -1.4% | P29 / -2.9% | +14.2% | 213.33 (51) |
| 30 Jan-1 Feb | not returned / not returned | 233.50 (7); same-id +0.0% |  |  | 228.50 (44) |
| 30 Jan-2 Feb | 192.67 (195.33) / not returned (194.00) | 196.67 (8); same-id -1.6% | P50 / -2.0% | +15.3% | 216.00 (53) |
| 31 Jan-2 Feb | not returned / not returned | 208.50 (5); same-id +0.0% |  |  | 212.00 (45) |
| 31 Jan-3 Feb | not returned (194.33) / 207.00 (192.33) | 193.83 (6); same-id -1.6% | P50 / +6.8% | +20.8% | 212.50 (60) |
| 1 Feb-3 Feb | not returned / not returned | 251.25 (4) |  |  | 230.00 (40) |
| 1 Feb-4 Feb | 214.00 / 212.00 | 222.17 (8) | P50 / -3.7%; P50 / -4.6% | +13.3%; +7.9% | 235.67 (58) |
| 5 Feb-7 Feb | not returned / not returned | 244.00 (3); same-id +0.0% |  |  | 243.50 (40) |
| 7 Feb-10 Feb | 212.00 / 210.67 (203.00) | 198.67 (9); same-id +1.7% | P56 / +6.7%; P56 / +6.0% | +25.5%; +20.0% | 235.67 (61) |
| 8 Feb-11 Feb | 213.00 (206.67) / 211.67 (204.00) | 201.67 (9); same-id +0.4% | P67 / +5.6%; P67 / +5.0% | +24.3%; +18.7% | 215.67 (59) |
| 9 Feb-11 Feb | not returned / not returned | 233.50 (7); same-id +0.0% |  |  | 230.00 (48) |
| 12 Feb-14 Feb | not returned / not returned | 244.00 (5); same-id +0.0% |  |  | 243.50 (42) |
| 13 Feb-15 Feb | not returned / not returned | 256.50 (4); same-id +0.0% |  |  | 244.00 (39) |
| 15 Feb-18 Feb | 215.00 (207.00) / 213.00 (204.33) | 208.67 (9); same-id +0.0% | P56 / +3.0%; P56 / +2.1% | +21.2%; +15.5% | 235.67 (59) |
| 15 Feb-19 Feb | 202.00 (194.75) / 200.50 | 196.00 (7); same-id +0.0% | P71 / +3.1%; P71 / +2.3% | +21.2%; +15.7% | 228.25 (64) |
| 19 Feb-21 Feb | not returned / not returned | 235.50 (7); same-id +0.0% |  |  | 241.50 (46) |
| 20 Feb-22 Feb | not returned / not returned | 233.25 (6); same-id +0.0% |  |  | 238.50 (43) |
| 22 Feb-25 Feb | 214.00 (208.00) / 212.33 (205.33) | 205.83 (8); same-id -0.2% | P62 / +4.0%; P62 / +3.2% | +22.3%; +16.7% | 215.83 (66) |
| 22 Feb-28 Feb | 190.33 (184.00) / 189.00 (181.33) | 205.42 (8); same-id +0.0% | P50 / -7.3%; P50 / -8.0% | +9.0%; +4.1% | 227.33 (79) |


**`recommend`** (lead -16 points): **fix-listing (0%) on every priced stay** ("behind market while already at P__: conversion/visibility problem, not price").

**Supported positioning (P13).** These are confirm-or-revert calls on Reyhan's rows (a-reyhan-3012 / a-reyhan-1612 / a-reyhan-0101); Corentin decides. The 1 Jan saves already took 3-14 and 24-28 Jan to the call and February above it. What is left:

| Nights | 3064856 now -> call | 3090701 now -> call | Position at the call (estimate) |
|---|---|---|---|
| 3-7 / 10-14 Jan | **hold -8%** (applied) | **hold -8%** | 3-6 Jan P11 / -22.0% and P33 / -15.8%; 10-13 Jan P17 / -15.3% (at the quality line, -0.2%) |
| 8-9 Jan (Fri-Sat) | -10% -> -8% | -10% -> -8% | 8-10 Jan (est.) P0 / -15.6% and P40 / -8.8%; needs min 2 |
| 15-16 Jan | -10% -> **-4%** | -10% -> **-5%** | 15-18 Jan P20 / -24.0% and P40 / -19.9% |
| 17-20 Jan | -8% -> -4% | -8% -> -5% | 16-19 Jan P33 / -22.0% and P33 / -20.2% |
| 21-23 Jan | -8% / -10% -> **0%** | -8% / -10% -> **-1%** | 21-24 Jan P17 / -26.4% and P17 / -27.0%: still low, but not P0 |
| 24-28 Jan | -8% -> -7% | **hold -8%** | 24-27 Jan P22 / -7.1%; 27-30 Jan P20 / -15.3% |
| 29-30 Jan (Fri-Sat) | -10% -> -7% | -10% -> -8% | 28-31 Jan P25 / -24.9% and P25 / -25.4% (n 4) |
| 31 Jan-28 Feb | **accept -5%** (applied) | **accept -5%** | P50-P71, -8% to +7%, +8% to +25% over the quality lines; do not deepen |

- **Min 3 -> 2 on 3-14 Jan (unchanged call).** 2-4, 3-5, 5-7, 6-8 and 8-10 Jan are all shut out now. The same-id median fell on 5-7 Jan (-2.8%) and 6-8 Jan (-4.7%), which makes the open 2-night stays more useful, not a deeper cut.
- **The 1-point splits on 24-30 Jan and 15-23 Jan exist only so the twins are not identical** (`twin_listings`: "propose narrowing the price gap, never making them identical"). Where a split is needed, the call raises one twin rather than cutting the other.
- **Six Nations 13-15 Feb:** +5% on 14-15 Feb is still supported (t-feb-compression-2312). The kept median is £256.50 (n 4); the flat is not offered for 2 nights.
- **a-p13-base-0312: keep base 270.** The 16 Jan reason confirms base 270 and min 110.
- **OBA -30% on 3064856** now also hits 16 Jan (yesterday it was seen on 15 Jan only). This is for t-pl-1819dec-0412: ask PriceLabs, or set the same OBA on both twins.
- **Sizing (estimate; one flat, so sized on 3064856; next_30 7%):**

| Dates | Paid change | x 0.07 |
|---|---|---|
| 8-9 Jan | +£4.3 | £0 |
| 15-20 Jan | +£33.3 | £2 |
| 21-23 Jan | +£36.5 | £3 |
| 24-30 Jan | +£14.1 | £1 |
| **Total** | +£88.3 | **£6** |

Yesterday's EV was £29; the 1 Jan saves took most of it.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6)
**What is new in the DSOs (1 Jan 20:13:47-20:14:07Z):**
- 3-5 Jan: -15% -> **-10%** min 3.
- 24-28 Jan: -15% -> **-10%** min 3.
- 7-11 Feb: -15% -> **-10%** min 3.
- 12-17 Feb: -8% -> **-5%** min 4.
- Unchanged:
  - 6-7 Jan -10% min 2;
  - 8-9 Jan -5%; 10-14 Jan -6%; 15 Jan -8%;
  - 16 Jan +50% min 1;
  - 17-23 Jan -10% min 3;
  - 29-30 Jan min 2; 31 Jan -5%;
  - 1-6 Feb -8% min 4;
  - 18-19 Feb min 3; 20-21 Feb min 2;
  - 22-28 Feb -2% min 4.

**PriceLabs moves:**
- 3-5 Jan 202 / 198 / 198 -> 216 / 212 / 208.
- 24-28 Jan 183 / 186 / 184 / 194 / 189 -> 195 / 199 / 194 / 203 / 198.
- **7-11 Feb only +0-1%** (216 -> 217, 208 -> 209, 202 -> 203), and **12-17 Feb -1% to -2%** (247 -> 242, 258 -> 254), despite the softer rows.
- **18-21 Feb -5% to -7% and 28 Feb-2 Mar -5% with no DSO change** (18 Feb 276 -> 263, 21 Feb 259 -> 242, 1 Mar 237 -> 226).
  - The 18 Feb reason: seasonality -23% (254), demand +9% (276), **OBA -5%** (263). PriceLabs also flags an event on that date.
  - Reading the whole February slide as OBA (Aggressive profile) turning on at this lead time is inference. Only 18 Feb was read.
- 16 Jan 269 -> 285 under the same +50% row (cause NOT CHECKED; no reason read for 16 Jan).

**Bookings:** no P20 booking is new or changed. next_30 53% -> 50% and next_60 48% -> 47% (window roll) vs a market of 17%.

**Market bands (PriceLabs 2-BR, n 151):**
- 3 Jan: P50 207.5, occupancy 42% (STLY 29%).
- 8 Jan: 201.2, 23% (28%).
- 16 Jan: 201.9, 20% (18%).
- 24 Jan: 197.2, 11% (11%).
- 1 Feb: 200.4, 10% (13%).
- 8 Feb: 209.8, 11% (8%).
- 14 Feb: 200.4, 7% (12%).
- 15 Feb: 205.9, 7% (11%).

Positions per stay, all Airbnb all-in £/night. The line is median x 0.85.

| Stay | Ours 3547481 (yday) | Kept median (n); same-id d/d | Pctl / vs median | vs quality line | Wider 2-bed median (n) |
|---|---|---|---|---|---|
| 2 Jan-4 Jan | not returned | 234.00 (5); same-id +0.0% |  |  | 290.50 (25) |
| 3 Jan-5 Jan | not returned | 247.75 (4); same-id +0.0% |  |  | 242.75 (40) |
| 3 Jan-6 Jan | 212.33 (202.67) | 236.50 (8); same-id +0.0% | P12 / -10.2% | +5.6% | 243.17 (54) |
| 5 Jan-7 Jan | not returned | 261.50 (5); same-id +0.0% |  |  | 251.75 (46) |
| 6 Jan-8 Jan | 232.50 (233.50) | 264.50 (6); same-id +0.0% | P17 / -12.1% | +3.4% | 253.50 (45) |
| 8 Jan-10 Jan | not returned | 267.50 (5); same-id +2.3% |  |  | 262.50 (46) |
| 10 Jan-13 Jan | not returned | 252.67 (7); same-id -0.3% |  |  | 240.50 (60) |
| 15 Jan-17 Jan | not returned | 252.50 (6); same-id +0.0% |  |  | 267.50 (47) |
| 15 Jan-18 Jan | not returned | 261.67 (9); same-id +0.0% |  |  | 241.67 (71) |
| 16 Jan-17 Jan | 369.00 (356.00) | - (0) |  |  | 429.00 (12) |
| 16 Jan-19 Jan | not returned | 271.34 (8); same-id +0.0% |  |  | 244.83 (62) |
| 18 Jan-20 Jan | not returned | 261.50 (7); same-id +0.0% |  |  | 253.50 (45) |
| 19 Jan-21 Jan | not returned | 261.50 (7); same-id +0.0% |  |  | 261.00 (45) |
| 20 Jan-22 Jan | not returned | 261.50 (7); same-id +0.0% |  |  | 267.50 (43) |
| 21 Jan-23 Jan | not returned | 262.75 (6); same-id +0.0% |  |  | 269.50 (40) |
| 21 Jan-24 Jan | not returned | 261.67 (9); same-id +0.0% |  |  | 266.67 (61) |
| 22 Jan-24 Jan | not returned | 261.50 (7); same-id +0.0% |  |  | 269.50 (36) |
| 24 Jan-27 Jan | 200.00 (191.33) | 261.67 (9); same-id +0.0% | P0 / -23.6% | -10.1% | 241.67 (64) |
| 25 Jan-28 Jan | 202.00 (194.00) | 253.50 (8); same-id +0.0% | P0 / -20.3% | -6.3% | 235.17 (64) |
| 26 Jan-29 Jan | 202.00 (194.67) | 261.67 (9); same-id +0.0% | P0 / -22.8% | -9.2% | 241.17 (56) |
| 27 Jan-30 Jan | 211.33 (207.33) | 263.33 (9); same-id +0.0% | P0 / -19.7% | -5.6% | 250.00 (61) |
| 28 Jan-31 Jan | 219.00 (228.33) | 265.33 (9); same-id +0.0% | P0 / -17.5% | -2.9% | 261.83 (60) |
| 29 Jan-31 Jan | 252.50 (270.00) | 258.50 (6); same-id +0.0% | P33 / -2.3% | +14.9% | 277.50 (39) |
| 29 Jan-1 Feb | not returned | 274.00 (8); same-id +0.0% |  |  | 268.00 (59) |
| 30 Jan-1 Feb | not returned | 254.25 (6); same-id +0.0% |  |  | 288.50 (38) |
| 30 Jan-2 Feb | not returned | 274.00 (10); same-id +0.0% |  |  | 267.00 (59) |
| 31 Jan-2 Feb | not returned | 262.75 (6); same-id +0.0% |  |  | 278.50 (40) |
| 31 Jan-3 Feb | not returned | 258.50 (10); same-id +0.0% |  |  | 251.17 (62) |
| 1 Feb-3 Feb | not returned | 269.50 (6) |  |  | 279.50 (42) |
| 1 Feb-4 Feb | not returned | 264.34 (12) |  |  | 264.34 (64) |
| 5 Feb-7 Feb | not returned | 277.50 (5); same-id +0.0% |  |  | 290.50 (36) |
| 7 Feb-10 Feb | 246.33 (245.67) | 271.34 (10); same-id +0.0% | P40 / -9.2% | +6.8% | 278.33 (67) |
| 8 Feb-11 Feb | 243.33 (243.00) | 281.00 (7); same-id +0.0% | P29 / -13.4% | +1.9% | 268.67 (57) |
| 9 Feb-11 Feb | not returned | 251.75 (4); same-id +0.0% |  |  | 296.75 (38) |
| 12 Feb-14 Feb | not returned | 261.50 (5); same-id +0.0% |  |  | 306.00 (35) |
| 13 Feb-15 Feb | not returned | 277.00 (6); same-id +0.0% |  |  | 307.50 (34) |
| 15 Feb-18 Feb | not returned | 271.34 (12); same-id +0.0% |  |  | 279.50 (74) |
| 15 Feb-19 Feb | 250.50 (254.50) | 279.50 (10); same-id +0.0% | P30 / -10.4% | +5.4% | 279.50 (64) |
| 19 Feb-21 Feb | not returned | 303.50 (5); same-id +0.0% |  |  | 309.50 (28) |
| 20 Feb-22 Feb | 296.50 (310.00) | 277.00 (6); same-id +0.0% | P67 / +7.0% | +25.9% | 310.00 (29) |
| 22 Feb-25 Feb | not returned | 245.33 (9); same-id +0.0% |  |  | 278.33 (67) |
| 22 Feb-28 Feb | not returned | 262.92 (10); same-id +0.0% |  |  | 254.25 (78) |

- **16-17 Jan (1 night):** £369 total (strike £407) vs a wider 1-night sample median of £429 (n 12) = **P42** (5 of 12 below; yesterday £356 = P38). No kept comp offers 1 night.
- Stays we are not offered (estimates): 3-5 Jan P50 / -3.6% (min 3); 5-7 Jan P20 / -11.2% (5 Jan min 3); 22-24 Jan P14 / -8.9% (min 3); 12-14 Feb P60 / +14.0% and 13-15 Feb P50 / +5.4% (min 4); 15-18 Feb P42 / -6.1% (min 4).

**`recommend`** (lead +30 points, tool quality +0.084): **"raise +18.4%"** on every priced stay below P75, and "raise +5%" at P75 or above. I keep the x0.85 line (a-p20-conversion).

**Supported positioning (P20, a-p20-dec-0212).** These are confirm-or-revert calls on Reyhan's 29 Dec / 31 Dec / 1 Jan rows (a-reyhan-3012 / a-reyhan-0101); Corentin decides. The calls are the same as yesterday; the 1 Jan saves moved only part of the way:
- **3-5 Jan: -10% -> 0% and min 3 -> 2 (range -5% to 0%).** At 0%, 3-6 Jan would be about £230.20: P50 / -2.7%, 14% over the line. The check-in is tomorrow: this is the last chance. The 3 Jan market is at 42% vs 29% STLY.
- **6-7 Jan: -10% -> -5%.** 6-8 Jan would be about £240.94: P17 / -8.9%.
- **16 Jan: hold +50% min 1.** £369 sits at P42 of the 1-night sample (median £429).
- **22-28 Jan: -10% -> 0% (range -4% to 0%).**
  - At 0%: 24-27 Jan £216.60 (P11 / -17.2%), 25-28 Jan £218.87 (P0 / -13.7%), 22-24 Jan £256.48 (P43 / -1.9%).
  - Reason: the same-id market is flat at £261.67, OBA -10% already applies, and all five stays from 24 to 31 Jan are P0 today.
- **29-31 Jan: hold (0%).** It fell to P33 / -2.3% only because of the Airbnb layer step.
- **7-11 Feb: -10% -> -2%, keeping min 3.** 7-10 Feb would be £263.64 (P50 / -2.8%) and 8-11 Feb £260.37 (P43 / -7.3%). Reason: OBA -5% is already taking part of the price down.
- **12-17 Feb: -5% -> -2%.** Half term 15-19 Feb would be about £255.20 (P40 / -8.7%). Six Nations 12-14 Feb would be about P80 / +16.7% (est.), which `recommend` allows at +30 points ("test a further step up"). Min 4 still blocks 12-14, 13-15 and 15-18 Feb (t-p20-minstay-2711).
- **Sizing (estimate):**

| Dates | Paid change | Factor | EV |
|---|---|---|---|
| 3-5 Jan | +£54.1 | x 0.50 | **£27** |
| 6-7 Jan | +£17.5 | x 0.50 | **£9** |
| 22-28 Jan | +£120.4 | x 0.50 | **£60** |
| 7-17 Feb | +£125.1 | x 0.47 | **£59** (upper bound; min 4 on 12-17 Feb limits what can sell) |
| **Total** | | | **£155** (yesterday £248) |

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); 0 of 60 nights open. No logged save; the 2 Jan 00:09Z push was engine-only.
- 1-BR bands (n 212; summary 157 / 191 / 232 / 271): **below P25 on 15 of 60 dates (unchanged).**

| Date | Price today (yday) | 1-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 3 Jan | 99 (102) | 136.9 / 168.8 (216.9 / 255.7) | below P25 | -41% | 37% (43%) |
| 8 Jan | 107 (110) | 131.5 / 168.8 (210.0 / 247.1) | below P25 | -37% | 22% (42%) |
| 15 Jan | 125 (128) | 130.8 / 170.0 (209.8 / 243.8) | below P25 | -26% | 23% (37%) |
| 22 Jan | 149 (149) | 135.9 / 172.4 (209.8 / 249.7) | P25-P50 | -14% | 26% (27%) |
| 1 Feb (D+30) | 145 (159) | 133.3 / 171.2 (209.8 / 246.9) | P25-P50 | -15% | 24% (17%) |
| 5 Feb | 170 (172) | 142.0 / 172.0 (210.4 / 254.2) | P25-P50 | -1% | 24% (18%) |
| 14 Feb (Six Nations) | 163 (164) | 141.8 / 171.6 (216.9 / 254.4) | P25-P50 | -5% | 21% (14%) |
| 16 Feb (half term) | 165 (164) | 140.4 / 172.8 (223.2 / 252.4) | P25-P50 | -5% | 20% (18%) |
| 20 Feb (Six Nations) | 169 (171) | 146.9 / 176.7 (222.3 / 258.8) | P25-P50 | -4% | 20% (16%) |

- **Supported: none (0%), because of the intentional block.**

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); 0 of 60 open. The 2 Jan 04:02Z push had no logged save.
- 3-BR bands (n 28; summary 359 / 437 / 525 / 661): **below P25 on 56 of 60 dates (yesterday 58; window roll).**

| Date | Price today (yday) | 3-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 3 Jan | 168 (171) | 322.1 / 353.4 (452.2 / 521.4) | below P25 | -52% | 54% (50%) |
| 8 Jan | 191 (198) | 304.1 / 345.1 (376.9 / 439.0) | below P25 | -45% | 19% (46%) |
| 15 Jan | 240 (246) | 299.0 / 340.8 (410.2 / 459.4) | below P25 | -30% | 28% (23%) |
| 22 Jan | 289 (289) | 302.1 / 323.8 (400.7 / 484.8) | below P25 | -11% | 27% (29%) |
| 1 Feb (D+30) | 241 (253) | 293.3 / 336.4 (371.9 / 495.8) | below P25 | -28% | 15% (7%) |
| 5 Feb | 311 (309) | 344.9 / 375.1 (464.2 / 522.2) | below P25 | -17% | 27% (6%) |
| 14 Feb | 292 (293) | 333.7 / 350.3 (397.6 / 475.8) | below P25 | -17% | 20% (27%) |
| 16 Feb (half term) | 276 (279) | 318.7 / 344.7 (406.3 / 477.4) | below P25 | -20% | 11% (0%) |
| 20 Feb | 321 (323) | 336.4 / 353.4 (437.0 / 474.9) | below P25 | -9% | 19% (7%) |

- **Supported: none (0%), because of the intentional block.** With n = 28 the bands are indicative only.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`); fully blocked. No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
These are not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2027-01-02)
- **Platform:** Airbnb. **Check date:** 2027-01-02 (per-stay times are in the last row and in the `source` column of comps.csv). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the listing was not returned for that stay (booked, min stay, or not offered).
- For our rows, "P__, ±%" is our percentile and our gap vs the kept-comp median.


#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 2 Jan-4 Jan | 3 Jan-5 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 6 Jan-8 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-17 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 24 Jan-27 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 27 Jan-30 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 30 Jan-1 Feb | 30 Jan-2 Feb | 31 Jan-2 Feb | 31 Jan-3 Feb | 1 Feb-3 Feb | 1 Feb-4 Feb | 5 Feb-7 Feb | 7 Feb-10 Feb | 8 Feb-11 Feb | 9 Feb-11 Feb | 12 Feb-14 Feb | 13 Feb-15 Feb | 15 Feb-18 Feb | 15 Feb-19 Feb | 19 Feb-21 Feb | 20 Feb-22 Feb | 22 Feb-25 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  | 318.67 |  |  |  |  |  | 347.67 |  | 347.67 |  |  |  |  | 347.67 |  | 347.67 | 347.67 | 347.67 | 347.67 | 347.67 |  | 347.67 |  |  |  | 347.67 |  | 347.67 |  | 347.67 | 347.67 |  |  |  | 347.67 | 333.5 |  |  | 347.67 | 319.33 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  | 207.0 | 198.67 | 207.0 | 207.0 | 207.0 | 198.67 | 207.0 | 211.0 |  | 223.33 | 244.0 | 244.0 |  | 244.0 | 235.67 |  | 235.67 | 235.67 | 235.67 | 235.67 |  | 244.0 |  | 244.0 | 235.67 | 244.0 | 235.67 |  | 235.67 | 244.0 | 235.67 |  | 244.0 | 244.0 | 244.0 | 235.67 |  | 244.0 |  | 235.67 | 227.33 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.87 (15) | no | Free parking; garden; free cancellation |  |  | 169.67 |  |  |  | 169.67 |  |  |  |  |  |  |  |  |  |  | 169.67 | 169.67 | 169.67 | 176.33 |  |  | 183.0 |  | 176.33 |  | 169.67 |  | 169.67 |  | 169.67 | 169.67 |  |  |  | 169.67 | 161.0 |  |  | 169.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 3.77 (13) | no | Private back garden; rating 3.77 (was 4.0) | 198.0 |  | 151.67 | 176.5 | 176.5 | 176.5 | 156.33 | 191.0 | 164.0 |  | 163.67 | 193.5 | 196.0 | 197.0 | 200.0 | 176.0 | 203.0 | 174.67 | 175.33 | 176.0 | 177.67 |  | 205.5 | 178.0 | 201.5 | 178.0 | 201.5 | 179.0 | 207.5 | 183.33 | 217.5 | 190.67 | 192.33 | 217.5 | 229.5 |  | 196.67 | 185.25 | 235.5 | 233.0 | 205.33 | 181.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 2 bath |  | 171.0 | 156.67 | 178.0 | 180.5 | 221.5 |  |  |  |  |  | 209.5 |  | 214.0 |  |  |  | 179.0 | 181.67 | 185.0 | 191.33 | 199.0 |  | 192.67 |  | 184.67 | 208.5 | 178.67 |  | 187.33 |  | 198.67 | 201.67 |  |  |  | 204.33 | 197.75 |  |  | 206.33 |  |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden | 167.5 | 152.5 |  | 152.5 | 152.5 |  |  |  |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 |  |  | 161.67 | 167.5 |  |  |  |  |  |  | 145.33 | 145.33 | 156.0 |  |  |  |  | 175.0 | 165.5 | 145.33 | 140.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.75 (20) | no | none listed |  |  | 191.0 | 216.0 | 216.0 |  | 177.0 | 202.0 |  |  | 198.0 | 233.5 | 233.5 |  | 233.5 | 208.67 | 233.5 |  | 208.67 | 208.67 | 208.67 |  | 233.5 |  | 233.5 | 208.67 |  | 208.67 | 233.5 | 208.67 |  |  | 208.67 | 233.5 | 233.5 | 233.5 | 208.67 | 196.0 | 233.5 | 233.5 |  | 183.5 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  | 416.67 | 431.0 | 431.0 | 447.0 | 411.0 | 477.0 | 456.67 |  | 450.67 | 459.0 | 459.0 | 459.0 | 468.0 | 456.67 | 477.0 | 444.67 | 444.67 | 444.67 | 450.67 |  | 477.0 |  | 468.0 | 442.33 | 446.5 |  | 433.5 | 419.33 | 450.0 | 419.33 | 419.33 | 433.5 | 450.0 | 442.0 | 419.33 |  | 450.0 | 442.0 | 419.33 | 410.67 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.45 (53) | no | 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  | 120.33 |  | 120.33 |  |  |  |  |  |  |  | 120.67 | 120.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 158.33 | 143.0 |  |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  | 315.5 | 300.67 | 315.5 | 347.0 |  |  |  |  |  |  |  | 269.0 |  | 269.0 | 254.33 | 269.0 | 254.33 | 254.33 | 254.33 | 254.33 | 254.33 | 269.0 | 254.33 | 269.0 | 254.33 |  |  | 269.0 | 254.33 |  | 254.33 | 254.33 | 269.0 | 269.0 | 269.0 | 254.33 | 246.75 | 269.0 | 269.0 |  | 239.33 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.76 (17) | no | Paid parking; garden | 161.0 | 149.5 | 139.67 | 152.5 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 161.67 | 167.5 | 155.0 | 157.5 |  |  |  |  | 151.67 | 151.67 | 162.5 |  |  |  |  | 182.5 | 172.5 | 151.67 | 147.5 |
| **Comp median (n)** | | | | | | **167.50** (3) | **171.00** (5) | **191.00** (9) | **192.50** (8) | **193.75** (8) | **207.00** (5) | **173.33** (6) | **204.50** (4) | **211.00** (5) | - (0) | **210.67** (6) | **233.50** (5) | **244.00** (5) | **214.00** (3) | **244.00** (5) | **245.00** (6) | **251.25** (4) | **179.00** (9) | **181.67** (11) | **185.00** (11) | **200.00** (10) | **226.67** (4) | **238.75** (6) | **183.00** (7) | **233.50** (7) | **196.67** (8) | **208.50** (5) | **193.83** (6) | **251.25** (4) | **222.17** (8) | **244.00** (3) | **198.67** (9) | **201.67** (9) | **233.50** (7) | **244.00** (5) | **256.50** (4) | **208.67** (9) | **196.00** (7) | **235.50** (7) | **233.25** (6) | **205.83** (8) | **205.42** (8) |
| Wider 2-bed sample median (n) | | | | | | 196.00 (20) | 190.00 (32) | 188.33 (42) | 203.75 (40) | 203.75 (44) | 207.00 (41) | 192.67 (61) | 209.50 (34) | 211.00 (49) | 278.50 (8) | 213.33 (51) | 222.25 (44) | 227.75 (42) | 224.25 (42) | 230.50 (40) | 216.67 (57) | 236.00 (38) | 210.33 (63) | 206.17 (60) | 216.00 (61) | 213.00 (62) | 216.00 (49) | 240.00 (45) | 213.33 (51) | 228.50 (44) | 216.00 (53) | 212.00 (45) | 212.50 (60) | 230.00 (40) | 235.67 (58) | 243.50 (40) | 235.67 (61) | 215.67 (59) | 230.00 (48) | 243.50 (42) | 244.00 (39) | 235.67 (59) | 228.25 (64) | 241.50 (46) | 238.50 (43) | 215.83 (66) | 227.33 (79) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.46 (13)** | | 6 | | no | | not returned | not returned | **163.33** P33, -14.5% | not returned | not returned | not returned | not returned | not returned | **163.67** P20, -22.4% [£491 total, originally £551] | not returned | **163.67** P17, -22.3% [£491 total, originally £551] | not returned | not returned | not returned | not returned | **168.33** P0, -31.3% [£505 total, originally £567] | not returned | **165.33** P22, -7.6% | **166.00** P27, -8.6% [£498 total, originally £559] | **167.00** P27, -9.7% | **167.33** P20, -16.3% | **167.33** P25, -26.2% | not returned | not returned | not returned | not returned | not returned | **207.00** P50, +6.8% | not returned | **212.00** P50, -4.6% | not returned | **210.67** P56, +6.0% | **211.67** P67, +5.0% | not returned | not returned | not returned | **213.00** P56, +2.1% | **200.50** P71, +2.3% | not returned | not returned | **212.33** P62, +3.2% | **189.00** P50, -8.0% |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | **149.00** P11, -22.0% [£447 total, originally £499] | not returned | not returned | not returned | **147.00** P17, -15.2% | not returned | **154.33** P20, -26.9% [£463 total, originally £519] | not returned | **159.00** P17, -24.5% | not returned | not returned | not returned | not returned | **168.33** P0, -31.3% [£505 total, originally £567] | not returned | **165.33** P22, -7.6% [£496 total, originally £556] | **166.00** P27, -8.6% [£498 total, originally £559] | **167.00** P27, -9.7% [£501 total, originally £563] | **167.33** P20, -16.3% [£502 total, originally £564] | **167.33** P25, -26.2% [£502 total, originally £564] | not returned | **177.67** P29, -2.9% [£533 total, originally £574] | not returned | **192.67** P50, -2.0% | not returned | not returned | not returned | **214.00** P50, -3.7% | not returned | **212.00** P56, +6.7% | **213.00** P67, +5.6% | not returned | not returned | not returned | **215.00** P56, +3.0% | **202.00** P71, +3.1% | not returned | not returned | **214.00** P62, +4.0% | **190.33** P50, -7.3% |
| Check time (UTC, 2 Jan) | | | | | | 06:59:30Z-06:59:31Z | 06:59:30Z-06:59:32Z | 06:59:30Z-06:59:32Z | 06:59:30Z-06:59:32Z | 06:59:32Z-06:59:34Z | 06:59:32Z-06:59:34Z | 06:59:33Z-06:59:37Z | 06:59:33Z-06:59:35Z | 06:59:34Z-06:59:38Z | 06:59:35Z-06:59:35Z | 06:59:36Z-06:59:38Z | 06:59:36Z-06:59:38Z | 06:59:38Z-06:59:40Z | 06:59:39Z-06:59:42Z | 06:59:39Z-06:59:41Z | 06:59:39Z-06:59:43Z | 06:59:40Z-06:59:42Z | 06:59:42Z-06:59:46Z | 06:59:42Z-06:59:47Z | 06:59:43Z-06:59:47Z | 06:59:43Z-06:59:47Z | 06:59:47Z-06:59:51Z | 06:59:48Z-06:59:50Z | 06:59:48Z-06:59:53Z | 06:59:49Z-06:59:52Z | 06:59:51Z-06:59:55Z | 06:59:51Z-06:59:55Z | 06:59:53Z-06:59:56Z | 06:59:53Z-06:59:55Z | 06:59:55Z-06:59:59Z | 06:59:56Z-06:59:58Z | 06:59:56Z-07:00:00Z | 06:59:57Z-07:00:01Z | 06:59:58Z-07:00:02Z | 06:59:59Z-07:00:02Z | 07:00:01Z-07:00:03Z | 07:00:02Z-07:00:05Z | 07:00:03Z-07:00:08Z | 07:00:03Z-07:00:05Z | 07:00:04Z-07:00:06Z | 07:00:06Z-07:00:11Z | 07:00:06Z-07:00:11Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 2 Jan-4 Jan | 3 Jan-5 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 6 Jan-8 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-17 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 24 Jan-27 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 27 Jan-30 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 30 Jan-1 Feb | 30 Jan-2 Feb | 31 Jan-2 Feb | 31 Jan-3 Feb | 1 Feb-3 Feb | 1 Feb-4 Feb | 5 Feb-7 Feb | 7 Feb-10 Feb | 8 Feb-11 Feb | 9 Feb-11 Feb | 12 Feb-14 Feb | 13 Feb-15 Feb | 15 Feb-18 Feb | 15 Feb-19 Feb | 19 Feb-21 Feb | 20 Feb-22 Feb | 22 Feb-25 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  | 281.0 |  |  |  | 281.0 |  | 281.0 |  | 281.0 |  |  |  |  | 281.0 |  | 281.0 | 281.0 | 281.0 | 281.0 | 281.0 |  | 281.0 |  | 281.0 |  | 281.0 |  | 281.0 |  | 281.0 | 281.0 |  |  |  | 281.0 | 279.0 |  |  | 281.0 | 277.0 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (25) | no | Terrace; free parking; free cancellation | 234.0 | 234.0 | 218.0 | 239.0 | 243.5 |  |  | 243.5 | 227.67 |  | 227.67 | 243.5 | 243.5 | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 227.67 | 227.67 | 227.67 | 243.5 | 227.67 | 243.5 | 227.67 | 243.5 | 227.67 |  | 227.67 |  | 227.67 |  |  |  |  | 227.67 |  |  |  | 227.67 | 211.83 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  |  | 298.0 | 298.0 | 261.67 | 271.5 | 261.67 |  | 261.67 | 271.5 | 271.5 | 271.5 | 271.5 | 261.67 | 271.5 | 261.67 | 261.67 | 261.67 | 263.33 | 265.33 | 277.5 | 267.0 | 277.5 | 267.0 | 277.5 | 267.0 | 277.5 | 267.0 | 277.5 |  |  |  |  | 359.5 | 349.67 | 344.5 | 359.5 | 359.5 | 349.67 |  |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  | 227.67 |  |  |  | 252.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 335.0 |  | 309.0 |  | 290.67 |  | 296.33 | 292.33 |  |  |  | 290.67 | 282.25 |  |  | 299.33 | 280.83 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  |  |  | 382.67 |  | 382.67 |  |  |  |  | 382.67 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |  | 382.67 |  | 382.67 |  | 382.67 |  | 382.67 |  | 382.67 | 382.67 |  |  |  | 382.67 | 380.25 |  |  |  | 377.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  |  | 267.5 | 267.5 | 267.5 | 227.0 |  |  |  |  | 264.0 | 281.5 | 281.5 | 264.0 | 238.33 | 247.0 | 227.0 | 227.0 | 227.0 | 227.0 | 227.0 | 247.0 | 227.0 | 247.0 | 238.33 | 264.0 | 250.0 | 281.5 | 261.67 | 303.5 | 261.67 |  | 281.5 | 303.5 | 292.5 | 261.67 | 251.5 | 303.5 | 292.5 | 261.67 | 248.83 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  | 345.0 |  |  |  |  |  | 333.33 |  | 333.33 |  |  |  |  | 333.33 |  | 333.33 |  | 333.33 | 333.33 | 333.33 |  | 333.33 |  | 333.33 |  | 333.33 |  | 333.33 |  | 333.33 | 333.33 |  |  |  | 333.33 | 329.75 |  |  |  | 326.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | no | Lift/paid parking/balcony |  |  | 219.33 |  |  |  |  |  |  |  |  |  |  |  |  |  | 465.0 |  |  |  |  |  |  |  |  |  |  | 210.67 |  | 210.0 |  | 217.33 | 214.33 |  |  |  | 207.33 | 208.5 |  |  | 202.33 | 210.67 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | yes | Lift/Thames view; Superhost; free cancellation | 188.0 |  |  |  |  |  |  | 220.5 | 196.33 |  |  | 188.0 | 192.5 | 194.5 |  |  |  |  |  |  |  |  |  |  |  |  |  | 170.67 | 181.5 | 167.67 |  |  |  | 189.0 | 197.5 | 194.0 | 174.0 | 170.25 | 202.5 | 196.5 | 180.0 | 169.83 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.28 | 5 | 4.58 (78) | no | Parking (title); kept since 23 Dec | 220.0 | 206.5 | 202.67 | 206.5 | 206.5 | 233.0 | 200.33 | 222.5 | 210.33 |  | 202.33 | 198.0 | 198.0 | 198.0 | 210.5 | 210.33 | 222.5 | 212.67 | 222.0 | 222.0 | 232.0 | 241.67 | 255.5 | 241.67 | 241.0 | 230.67 | 224.0 |  | 222.0 | 218.0 | 251.0 | 218.0 | 218.0 | 222.0 | 251.0 | 236.5 | 218.0 |  |  | 236.5 | 218.0 | 223.67 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost | 335.0 | 322.5 | 298.33 | 310.0 | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 |  | 306.67 | 310.0 | 310.0 | 310.0 | 322.5 | 306.67 | 335.0 | 298.33 | 290.0 | 290.0 | 298.33 | 306.67 | 335.0 | 315.0 | 335.0 | 306.67 | 322.5 |  | 310.0 | 290.0 | 335.0 | 298.33 |  | 310.0 | 335.0 | 335.0 | 290.0 | 280.0 | 335.0 | 335.0 |  | 278.33 |
| [1400776055994877540](https://www.airbnb.co.uk/rooms/1400776055994877540) | 0.82 | 4 | 4.79 (14) | yes | Lift/balcony/skyline view; Superhost; added 31 Dec (replaced 813089760121939738) | 261.5 | 261.5 | 245.33 | 261.5 | 261.5 | 261.5 | 245.33 | 261.5 | 245.33 |  | 245.33 | 261.5 | 261.5 | 261.5 | 261.5 | 245.33 | 261.5 | 245.33 | 245.33 | 245.33 | 245.33 | 245.33 | 261.5 |  | 261.5 | 245.33 | 261.5 | 245.33 | 261.5 | 245.33 | 261.5 | 245.33 | 245.33 |  | 261.5 | 261.5 | 245.33 | 237.25 | 261.5 | 261.5 | 245.33 |  |
| **Comp median (n)** | | | | | | **234.00** (5) | **247.75** (4) | **236.50** (8) | **261.50** (5) | **264.50** (6) | **267.50** (5) | **252.67** (7) | **252.50** (6) | **261.67** (9) | - (0) | **271.34** (8) | **261.50** (7) | **261.50** (7) | **261.50** (7) | **262.75** (6) | **261.67** (9) | **261.50** (7) | **261.67** (9) | **253.50** (8) | **261.67** (9) | **263.33** (9) | **265.33** (9) | **258.50** (6) | **274.00** (8) | **254.25** (6) | **274.00** (10) | **262.75** (6) | **258.50** (10) | **269.50** (6) | **264.34** (12) | **277.50** (5) | **271.34** (10) | **281.00** (7) | **251.75** (4) | **261.50** (5) | **277.00** (6) | **271.34** (12) | **279.50** (10) | **303.50** (5) | **277.00** (6) | **245.33** (9) | **262.92** (10) |
| Wider 2-bed sample median (n) | | | | | | 290.50 (25) | 242.75 (40) | 243.17 (54) | 251.75 (46) | 253.50 (45) | 262.50 (46) | 240.50 (60) | 267.50 (47) | 241.67 (71) | 429.00 (12) | 244.83 (62) | 253.50 (45) | 261.00 (45) | 267.50 (43) | 269.50 (40) | 266.67 (61) | 269.50 (36) | 241.67 (64) | 235.17 (64) | 241.17 (56) | 250.00 (61) | 261.83 (60) | 277.50 (39) | 268.00 (59) | 288.50 (38) | 267.00 (59) | 278.50 (40) | 251.17 (62) | 279.50 (42) | 264.34 (64) | 290.50 (36) | 278.33 (67) | 268.67 (57) | 296.75 (38) | 306.00 (35) | 307.50 (34) | 279.50 (74) | 279.50 (64) | 309.50 (28) | 310.00 (29) | 278.33 (67) | 254.25 (78) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (6)** | | 6 | | no | | not returned | not returned | **212.33** P12, -10.2% [£637 total, originally £723] | not returned | **232.50** P17, -12.1% [£465 total, originally £520] | not returned | not returned | not returned | not returned | **369.00** [£369 total, originally £407] | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **200.00** P0, -23.6% [£600 total, originally £680] | **202.00** P0, -20.3% [£606 total, originally £687] | **202.00** P0, -22.8% | **211.33** P0, -19.7% | **219.00** P0, -17.5% [£657 total, originally £746] | **252.50** P33, -2.3% [£505 total, originally £568] | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **246.33** P40, -9.2% | **243.33** P29, -13.4% | not returned | not returned | not returned | not returned | **250.50** P30, -10.4% | not returned | **296.50** P67, +7.0% | not returned | not returned |
| Check time (UTC, 2 Jan) | | | | | | 07:00:07Z-07:00:08Z | 07:00:09Z-07:00:11Z | 07:00:09Z-07:00:12Z | 07:00:12Z-07:00:15Z | 07:00:12Z-07:00:14Z | 07:00:12Z-07:00:14Z | 07:00:13Z-07:00:17Z | 07:00:15Z-07:00:17Z | 07:00:15Z-07:00:18Z | 07:00:16Z-07:00:17Z | 07:00:18Z-07:00:21Z | 07:00:18Z-07:00:20Z | 07:00:18Z-07:00:20Z | 07:00:19Z-07:00:21Z | 07:00:21Z-07:00:23Z | 07:00:21Z-07:00:24Z | 07:00:22Z-07:00:24Z | 07:00:22Z-07:00:27Z | 07:00:24Z-07:00:28Z | 07:00:25Z-07:00:29Z | 07:00:25Z-07:00:28Z | 07:00:28Z-07:00:32Z | 07:00:29Z-07:00:32Z | 07:00:29Z-07:00:33Z | 07:00:30Z-07:00:32Z | 07:00:32Z-07:00:36Z | 07:00:33Z-07:00:36Z | 07:00:33Z-07:00:37Z | 07:00:34Z-07:00:37Z | 07:00:37Z-07:00:41Z | 07:00:37Z-07:00:39Z | 07:00:37Z-07:00:41Z | 07:00:38Z-07:00:41Z | 07:00:39Z-07:00:41Z | 07:00:41Z-07:00:43Z | 07:00:42Z-07:00:44Z | 07:00:42Z-07:00:45Z | 07:00:42Z-07:00:46Z | 07:00:44Z-07:00:46Z | 07:00:45Z-07:00:46Z | 07:00:46Z-07:00:50Z | 07:00:46Z-07:00:50Z |

## Findings
```json
{"findings":[
{"ref":"P13","severity":"critical","finding":"Reyhan saved new P13 rows on 1 Jan 20:10:34-20:11:02Z (62-entry wave 20:09:05-20:17:25Z, one IP address on one login; group / account logs empty). 3064856 went -15% -> -8% min 3 on 3-7, 10-14, 17-21 and 24-28 Jan, and to -5% min 3 on 31 Jan-28 Feb (31 Jan-4 Feb was -15%, Feb -8%). Each row was copied to 3090701 and the Vrbo child. This explains the 20:11:30Z push. PriceLabs rose 7-9% on those January nights (3 Jan 120 -> 129) and 4-13% in February. Still open: the Fri/Sat -10% rows (8-9, 15-16, 22-23, 29-30 Jan), 17-23 Jan at -8% / -10%, and min 3 everywhere. 21-24 Jan is still P0 / -31.3% on both twins (£505, n 6); 15-18 and 16-19 Jan are P17-P20 / -22% to -27%; February is P50-P71 (-8% to +7%). recommend (next_60 3% vs 19%) = fix-listing 0% everywhere. Calls: hold -8% on 3-14 Jan with min 3 -> 2; 8-9 Jan -> -8%; 15-20 Jan -> -4% (3064856) / -5% (3090701); 21-23 Jan -> 0% / -1%; 24-30 Jan -> -7% / -8%; accept -5% for 31 Jan-28 Feb; Six Nations 14-15 Feb +5%. EV £6 (estimate, next_30 7%). Confirm or revert (a-reyhan-0101 / a-reyhan-3012 / a-reyhan-1612)","source":"get_user_logs listing / group / account 2027-01-01..02; get_listing_date_overrides 3064856 / 3090701; prices.csv 1 Jan / 2 Jan; pl_kpis.csv 2 Jan; Airbnb searches 2 Jan 06:59:30-07:00:50Z; comps.csv 2 Jan"},
{"ref":"P13","severity":"high","finding":"The twins are still identical (t-p13-parent-2712 not done): the 1 Jan rows were copied from parent again (add_custom_pricing_from_parent), so the DSO rows of 3064856 and 3090701 match on every date 2 Jan-28 Feb. 16 open nights carry the same PriceLabs price (17-31 Jan plus 3 Mar), and the Airbnb cards are identical on 6 stays (21-24, 24-27, 25-28, 26-29, 27-30, 28-31 Jan; e.g. 21-24 Jan £505 / £505). This breaks policy twin_listings. The twins differ only where OBA differs: on 16 Jan, 3064856 fell 154 -> 131 with no DSO change (seasonality -19% 218, demand +1% 222, OBA -30% 155, Booking Recency -6% 145, DSO -10% 131; base 270, min 110), while 3090701 went 154 -> 149","source":"get_user_logs listing 1 Jan; get_listing_date_overrides 3064856 / 3090701; get_listing_prices 3064856 2027-01-16 reason=true; prices.csv 2 Jan; Airbnb searches 2 Jan"},
{"ref":"P20","severity":"high","finding":"1 Jan 20:13:47-20:14:07Z saves on P20: 3-5 Jan -15% -> -10% min 3; 24-28 Jan -15% -> -10%; 7-11 Feb -15% -> -10% min 3; 12-17 Feb -8% -> -5% min 4. These explain the 20:14:31Z push. Still below the evidence: 24-27 Jan £600 = P0 / -23.6% vs £261.67 (n 9, same-id flat), and all five stays from 24 to 31 Jan are P0; 3-6 Jan (check-in tomorrow) is P12 / -10.2%. February slid with no DSO change: 18-21 Feb -5% to -7% (the 18 Feb reason shows seasonality -23% 254, demand +9% 276, OBA -5% 263; reading this as OBA turning on is inference), so 7-11 Feb rose only 0-1%. recommend (47% vs 17%) = raise +18.4%. Calls: 3-5 Jan -> 0% min 2 (3-6 Jan about P50 / -2.7%); 6-7 Jan -> -5%; 22-28 Jan -> 0% (24-27 Jan P11 / -17.2%); 7-11 Feb -> -2% (7-10 Feb P50 / -2.8%); 12-17 Feb -> -2%; hold 16 Jan +50% min 1 (£369, P42 of the 1-night sample, median £429) and 29-31 Jan. EV £155 (estimate, upper bound). Confirm or revert (a-p20-dec-0212 / a-reyhan-0101)","source":"get_user_logs listing 1 Jan; get_listing_date_overrides 3547481; get_listing_prices 3547481 2027-02-18 reason=true; prices.csv 1 / 2 Jan; pl_kpis.csv 2 Jan; Airbnb searches 2 Jan; comps.csv 2 Jan"},
{"ref":"P13 P20","severity":"medium","finding":"The comp sets are stable: all 23 kept comps and our 3 listings returned HTTP 200 (06:59:12-06:59:29Z), with no change in rating, review count, capacity, Superhost or bedrooms. Each comp was returned on 6-38 of 42 stays; no replacement today. The same-id market is flat for P20 (37 of 39 stays; 8-10 Jan +2.3%). For P13 it is flat to softer in January (22 of 39 flat; 5-7 Jan -2.8%, 6-8 Jan -4.7%, 16-19 Jan -5.2%, 15-17 Jan -8.2% n 3). Comp medians: P13 4.75 from 17 reviews (ours 4.46 (13) / 4.21 (14)); P20 4.79 from 19 (ours 5.0 (6))","source":"Airbnb listing pages and searches 2 Jan; comps.csv 1 Jan vs 2 Jan (528 id-stay pairs)"},
{"ref":"P02 P03","severity":"medium","finding":"There was no save on P02 or P03 since 1 Jan. Their pushes (P02 2 Jan 00:09Z, P03 04:02Z) were engine-only. P02 is below the 1-BR P25 on 15 of 60 dates (3 Jan £99 vs P25 136.9), and P03 below the 3-BR P25 on 56 of 60 (n 28; was 58, window roll). Both are intentional blocks (0 of 60 open). Numbers only, no move","source":"get_user_logs 1-2 Jan; get_listing_neighborhood_market P02 / P03; prices.csv 2 Jan"}
],
"gaps":["Booking.com NOT CHECKED (bot check, not bypassed)","P20 February slide (18-21 Feb, 28 Feb-2 Mar -5% to -7%): only 18 Feb read (OBA -5%); yesterday's factors NOT CHECKED, so OBA as the cause is inference","Why OBA is -30% on 3064856 but milder on 3090701 (15-16 Jan): NOT CHECKED; P13 29-30 Jan and 2 Mar steps and P20 16 Jan 269 -> 285: causes NOT CHECKED","Stays we are not offered (P13 all 2-night stays and 13-15 Feb; P20 3-5, 5-7, 22-24 Jan, 12-18 Feb) use card-model estimates","Thin kept sets (n < 5): P13 2-4, 15-17, 20-22, 22-24, 28-31 Jan, 1-3, 5-7, 13-15 Feb; P20 3-5 Jan, 9-11 Feb","Comps missing from stays since yesterday (61 cells) cannot be split into bookings, min-stay changes or ranking: comp pickup NOT CHECKED","Supported-move figures and EVs are card-model estimates; Smoobu Airbnb rules NOT CHECKED (a-airbnb-rules)","P16 / P18 / P19: no data (second account)"]}
```

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps and our Booking.com prices.
2. **The P20 February slide.** 18-21 Feb and 28 Feb-2 Mar fell 5-7% with no DSO change. Only 18 Feb was read (OBA -5%). Yesterday's factors are NOT CHECKED, so OBA as the cause is inference.
3. **OBA on the P13 twins.** -30% on 3064856 (15-16 Jan) vs a milder step on 3090701: why they differ is NOT CHECKED. The engine steps without a save are also NOT CHECKED: P13 29-30 Jan, P13 2 Mar and P20 16 Jan (269 -> 285).
4. **Stays we are not offered:** P13 every 2-night stay (min 3), including 5-7 Jan Tue-Thu, 8-10 Jan and Six Nations 13-15 Feb; P20 3-5, 5-7 and 22-24 Jan and 12-18 Feb (min 3-4). Positions there are card-model estimates.
5. **Thin like-for-like sets (n < 5):** P13 2-4, 15-17, 20-22, 22-24 and 28-31 Jan, and 1-3, 5-7 and 13-15 Feb; P20 3-5 Jan and 9-11 Feb. No kept comp offers P20 16-17 Jan (1 night); I used the wider 1-night sample (n 12).
6. **Comp pickup: NOT CHECKED.** 61 comp-stay cells that were there yesterday are missing today. The search cannot tell bookings from min-stay changes or ranking.
7. **Inferred, not seen:** the Airbnb layer (0.765 on nights to D+28, 0.900 beyond) and the £150 cleaning. 49 of 49 cards fit, but the Smoobu Airbnb rules themselves are NOT CHECKED (a-airbnb-rules). EVs use next_30 (P13 7%, P20 50%) and next_60 (P20 47%).
8. **Coverage:** P02 and P03 are PriceLabs only (n = 28 for P03). P16, P18 and P19 have no data (second account). P02, P03 and P10 have no sellable nights.
