# Competitor positioning: WEST + HERTS (D = 2026-12-30)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (carried, as asked).

## Headline
- **The 29 Dec 22:05-22:11Z evening wave was a save, not the automatic job.** The listing log from 29 Dec shows **31 entries, all Reyhan, 22:05:25-22:11:34Z, one IP address on one login** (group log 0, account log 0). The pushes follow the saves by under a minute: P13 3064856 saved 22:05:25-22:05:46Z, pushed 22:06:03Z; 3090701 (copied from parent) pushed 22:06:08Z; P20 saved 22:08:27-22:08:55Z, pushed 22:09:17Z; the P13 Vrbo copy pushed 22:09:33Z. No save on P02 or P03: their pushes (30 Dec 00:12Z, 05:08Z Channex) were engine-only.
- **P13 saves (all on 3064856 and copied to 3090701 and the Vrbo copy, "Copied from parent listing"):**
  - 22:05:25Z 3-7 Jan -10% min 2, then 22:05:37Z **3-31 Jan -10% min 3** (this overwrote 3-7 Jan; live rows read 3-31 Jan -10% min 3);
  - 22:05:46Z **1-28 Feb -8% min 3** (was min 4; the previous February price value was not re-read, NOT CHECKED).
  - Before: 3-7 / 10-14 Jan -8% (21 Dec), 8-9 / 15-31 Jan -8% (26 Dec). So January went -8% -> -10% and every night became min 3 (3-14 Jan were min 2).
- **P13 twins: still identical (t-p13-parent-2712 not done; the save made the copy fresh again).** 3090701's rows are again an exact copy of 3064856's: same values and `updated_at` 29 Dec 22:05:37Z (3-31 Jan) / 22:05:45-46Z (Feb). **16 open nights at the same PriceLabs price, now 14-28 Jan plus 28 Feb** (yesterday 13-27 Jan plus 27 Feb). Airbnb cards are identical on 5 stays (15-18, 16-19, 21-24, 24-27, 26-29 Jan; e.g. 21-24 Jan £508 / £508).
- **P13 fell more than the DSO change.** 15 Jan went 164 -> 153 (-6.7%) on a -8% -> -10% move (-2.2%). The reason read for 3064856 15 Jan: 224 after seasonality -18% / demand +2%, **Occupancy Based Adjustment -20%** -> 180, **Booking Recency -5%** -> 170, DSO -10% -> 153. So the engine part fell about 4.6% as well (about 178 -> 170 before the DSO). Which factor moved is NOT CHECKED (no 29 Dec reason read). OBA -20% on P13 adds to t-pl-1819dec-0412 (SEG, P11, P04).
- **P13 3-31 Jan calls (confirm or revert the 29 Dec saves; a-reyhan-2712 / a-reyhan-1612):**
  - **3-14 Jan: 3064856 -10% -> -8%; 3090701 hold -10%; min 3 -> 2 (pre-save).** 3064856 is P33 / -13.6% (3-6 Jan) and P33 / -8.2% (10-13 Jan); 3090701 is P33 / -2.1% and P56 / +4.0%. Giving the twins different rows also starts t-p13-parent-2712. Min 3 now shuts out the 5-7 Jan Tue-Thu stay on both.
  - **15-20 Jan: -10% -> -4% (3064856) / -5% (3090701).** 15-18 Jan both £167.00 = **P50 / -10.4%** vs £186.33 (n 4; one comp at -52%); 16-19 Jan P50 / -16.7%, 2.0% / 5.8% under the lines.
  - **21-24 Jan: -10% -> 0% / -1%.** Both £169.33 = **P0 / -23.8%** vs £222.17 (n 6, same-id flat), 10.3% / 13.8% under the lines.
  - **24-31 Jan: -10% -> -8% (back to the 26 Dec level).** 24-27 Jan P20 / -15.8%; 25-31 Jan P33-P62 (-5.5% to +1.9%).
  - EV £24 (estimate; yesterday £16).
- **P20 saves 22:08:27-22:08:55Z (against a-p20-dec-0212):** 3-5 Jan -10% min 2 -> **-15% min 3**; 17-27 Jan -8% -> **-10%** min 3; 1-17 Feb -2% -> **-8%** min 4; 20-21 Feb min 3 -> **min 2** (no price). 6-7 Jan -10% min 2 and 16 Jan +50% min 1 are unchanged.
  - **3-6 Jan is now £201.67 = P0 / -28.2%** vs £281.00 (n 9, same-id flat), 15.6% under the x0.85 line. Call: **3-5 Jan -15% -> 0% and min 3 -> 2** (at 0% about £228.20, P33 / -18.8%, still 4.5% under the line).
  - **24-27 Jan £213.00 P20 / -13.2%; 25-28 Jan £216.00 P0 / -17.5%.** Call: **22-27 Jan -10% -> -4%** (range -4% to 0%).
  - **February: -8% -> -2% (revert).** Half term 15-18 Feb is not offered (min 4); its card estimate is £257.00, P45 / -1.8% vs £261.67 (n 11). P20 is 33 points ahead of the market on next-60 occupancy.
  - **16 Jan:** £380 all-in for 1 night (originally £420) = **P33** of the wider 1-night sample (n 12, median £453). Hold +50% min 1.
  - EV £161 (estimate, upper bound; yesterday £70).
- **No booking changed in this batch** (P02, P03, P10, P13, P20: identical row sets in reservations.csv 29 vs 30 Dec).
- **Comp market:** P20 same-id medians flat on 25 of 28 stays. P13 flat on 11 of 27, down 2-7.5% on 3-19 and 24-29 Jan, mostly one comp: 1568189670839493789 cut 4-12% and its rating fell 4.0 -> 3.77 (13 reviews). PriceLabs 2-BR summary P50: P13 £213 (yesterday 214), P20 £248 (249).
- **Process breach (mine):** my first two PriceLabs calls (`get_user_logs` listing and group) went out in one message, against the one-call-per-message rule. Both were read-only and returned HTTP 200. Every later call went out on its own.

## Sources and method
- **Policy read** (`data/policy.json`). Not raised: P02 / P03 blocks, P13 as one flat listed twice (`linked_listings`), the 15% / 20% stay discounts, Booking.com promotions and the Booster. I do not raise which twin is cheaper (`deprioritised.p13_twin_price_order`), only that they are identical.
- **Read-only PriceLabs: 11 get_* calls, all HTTP 200. No update, delete, accept, refresh or sync call.**
  1. and 2. `get_user_logs` listing and group, 29-30 Dec: 31 entries / 0. **Sent in one message (breach, above).**
  3. `get_user_logs` account, 29-30 Dec: 0.
  4. `get_listing_date_overrides` 3064856, 30 Dec-28 Feb.
  5. `get_listing_date_overrides` 3090701, 30 Dec-28 Feb.
  6. `get_listing_date_overrides` P20 3547481, 30 Dec-28 Feb.
  7. `get_listing_prices` 3064856, 15 Jan, reason=true.
  8. `get_listing_neighborhood_market` P13 2-BR (n 117): 180 / **213** / 259 / 355 (29 Dec 180 / 214 / 258 / 356).
  9. `get_listing_neighborhood_market` P20 2-BR (n 154): 205 / **248** / 321 / 404 (29 Dec 204 / 249 / 319 / 402).
  10. `get_listing_neighborhood_market` P02 1-BR (n 211): 157 / 191 / 231 / 269 (29 Dec 156 / 190 / 229 / 269).
  11. `get_listing_neighborhood_market` P03 3-BR (n 28): 356 / 435 / 520 / 656 (29 Dec 355 / 434 / 518 / 662).
- **Airbnb live searches:** 60 map-box searches (30 stays x 2 areas), 2026-12-30 06:58:04-06:58:59Z, plus a P20 1-night search for 16-17 Jan at 06:58:59Z. **0 failed pages.** Same set-up as since 18 Dec: same centres, about ±1 km, 4 adults (search parameter), entire home, 2+ bedrooms, GBP.
- **Listing pages:** 26 (23 comps + 3 of ours), 06:59:06-06:59:20Z. **26 of 26 HTTP 200.**
- **Stays (today is Wednesday):** tonight 30-31 Dec; New Year 30 Dec-1 Jan and 31 Dec-2 Jan; **1-3 Jan (next Fri-Sun)**; 3-6 Jan; **5-7 Jan (next Tue-Thu)**; January weekends 8-10, 15-17, 22-24, 29-31 Jan and 3-night stays across January; **29 Jan-1 Feb (D+30, new)**; February 5-7, 12-14, half term 15-18 Feb, 19-21, 22-25 and 22-28 Feb. Dropped: 29-30 and 29-31 Dec (past).
- **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed).
- **Method (unchanged):** price = Airbnb displayed total / nights, **cleaning included**; taxes not shown separately. Quality line = comp median x (1 + `quality_premium`): 3090701 4.46 (13) gives -0.116; 3064856 4.21 (14) gives -0.15 (cap). P20 5.0 (6): the tool gives +0.118, but I keep the x0.85 line because there are only 6 reviews (a-p20-conversion). `recommend` uses next-60 occupancy from `listing_data` 30 Dec: **P13 8% vs 20% (lead -12 points; was -11)**; **P20 50% vs 17% (+33; was +32)**.
- **Card model: 34 of 34 of our cards fit within £1.50.** A card = PriceLabs x 0.765 per night up to 28 days out (to 27 Jan) and x 0.900 beyond, plus £150. Example: P13 21-24 Jan (155 + 156 + 156) x 0.765 + 150 = £507.26 (seen £508).
- **Day-over-day:** against the 29 Dec comp-west rows in `data/snapshots/2026-12-29/comps.csv`, **352 id-stay pairs match**.
- **comps.csv:** `data/snapshots/2026-12-30/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 29 Dec 11-column header and appended **2,834 rows**: kept comps P13 174, P20 210; ours `P13:ours` 27, `P20:ours` 7; wider 2-bed sample `P13:wide` 1,150, `P20:wide` 1,266 (including the 16-17 Jan 1-night search).
- **Recompute check** (`snapshot.load('2026-12-30')` + `positioning.comp_summary`): P13 15-18 Jan n 4, median 186.335, ours 167.00, P50, -10.4%; P13 21-24 Jan n 6, 222.17, 169.33, P0, -23.8%; P20 3-6 Jan n 9, 281.0, 201.67, P0, -28.2%; P20 24-27 Jan n 10, 245.335, 213.00, P20, -13.2%.

## Comp sets
- **No replacement today (t-comps).** All 23 kept comps answered HTTP 200 and were returned on at least 5 stays (lowest: 1316210326145130709 and 6488364 on 5, P20; 1546299047990791016 on 6, P13). P13 keeps 11 ids and P20 keeps 12.
- **Ratings:** two comps changed. 1568189670839493789 4.0 (12) -> **3.77 (13)**; 1014671215040555613 4.79 (19) -> 4.75 (20). Ours unchanged: P13 3090701 4.46 (13), 3064856 4.21 (14); P20 5.0 (6).
  - Comp medians: **P13 4.75 from 17 reviews** (was 4.76); P20 4.705 from 20.
  - Review gaps: P13 -4 / -3; P20 -14.
- **Promotion to note:** 1546299047990791016 (4.45 from 53 reviews, 0.79 km) still shows £361 "originally £753" on 10-13 and 15-18 Jan (-52%), about -20% on 25-29 Jan and -16% on 15-18 Feb. It is a real guest-facing price, so it stays in the set, but it pulls the 10-19 Jan medians down.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)
**Moves 29 -> 30 Dec (Reyhan's 29 Dec 22:05Z saves plus the engine; pushed 22:06:03Z / 22:06:08Z):**
- 3064856: 3-12 Jan -£9-11 (e.g. 3 Jan 139 -> 129); 13 Jan 159 -> 130; 14-28 Jan -£11-13 (15 Jan 164 -> 153); 29 Jan-26 Feb -£3-7; 27 Feb 219 -> 178 (the lead-time step at about 60 days).
- 3090701: 3-12 Jan -£12-14 (3 Jan 167 -> 154); 13 Jan 159 -> 156; 14-28 Jan the same as 3064856; 29 Jan-26 Feb -£1-5; 27 Feb 219 -> 176.
- Min stay: 3-14 Jan 2 -> 3; the February dates that were 4 are now 3. 30 Dec-2 Jan booked on 3090701 / blocked on 3064856 (one booking).
- Twins: 16 identical open nights (14-28 Jan, 28 Feb). They are £25-26 apart on 3-13 Jan and £2-3 apart from 29 Jan.
- next_30 20% -> 17%, next_60 10% -> 8% (window roll; no booking change). Market next_60 20%.

| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n); same-id | Pctl / vs median | vs quality line | Wider median (n) | 2-BR mkt P50 avg; mkt occ |
|---|---|---|---|---|---|---|
| 30-31 Dec / NY 30 Dec-1 Jan / 31 Dec-2 Jan | sold / blocked | - (0) / 467.00 (1) / 372.00 (1) | | | 260.50 (2) / 497.75 (2) / 315.75 (6) | 294 / 290 / 262; 77/75/66% |
| **1-3 Jan (Fri-Sun)** | 1-2 Jan sold | - (0) | | | 251.00 (14) | 220; 66/51% |
| **3-6 Jan** | **147.67 / 167.33** (- / 177.33) | 171.00 (6); same-id -2.0% | **P33 / -13.6%; P33 / -2.1%** | +1.6% / +10.7% | 203.67 (46) | 181.4; 35/33/32% (3 Jan STLY 42%) |
| **5-7 Jan (Tue-Thu)** | **not offered (min 3 since 22:05Z)** (181.00 / 202.00) | 188.00 (7); same-id -6.7% | | | 203.50 (47) | 178.7; 32/29% |
| 8-10 Jan | not offered (min 3) | 192.25 (6); -4.4% | | | 205.50 (44) | |
| **10-13 Jan** | **146.33 / 165.67** (154.00 / 175.67) | 159.33 (9); same-id -6.1% | **P33 / -8.2%; P56 / +4.0%** | +8.0% / +17.6% | 198.67 (63) | 181.7; 23/21/21% |
| 15-17 Jan | not offered (min 3) | 238.75 (4); flat | | | 236.00 (38) | |
| **15-18 Jan** | **167.00 / 167.00** (175.33 / 175.33) | **186.33 (4)**; same-id -4.2% | **P50 / -10.4%** (was P25 / -9.9%) | +5.4% / +1.4% | 208.00 (49) | 178.0; 25/30/27% (15 Jan STLY 16%) |
| 16-19 Jan | 166.33 / 166.33 (175.00 / 175.00) | 199.67 (4); same-id -7.5% | P50 / -16.7% | -2.0% / -5.8% | 216.00 (45) | 175.6 |
| 18-20 / 19-21 / 20-22 / 21-23 Jan | not offered (min 3) | 238.75 (6) / 244.00 (5) / 233.50 (5) / 244.00 (5); flat | | | 224-238 | |
| **21-24 Jan** | **169.33 / 169.33** (179.33 / -) | 222.17 (6); same-id flat | **P0 / -23.8%** | **-10.3% / -13.8%** | 215.83 (58) | 180.5; 23/20/23% (21 Jan STLY 11%) |
| 22-24 Jan | not offered (min 3) | 244.00 (5); flat | | | 240.00 (45) | |
| 24-27 Jan | 165.33 / 165.33 (- / 174.33) | 196.33 (10); same-id -4.9% | P20 / -15.8% | -0.9% / -4.7% | 215.67 (63) | 174.4; 17% |
| 25-28 Jan | not returned / 166.33 (183.00 / -) | 176.00 (9); same-id -4.3% | 3090701 P33 / -5.5% | +6.9% | 213.33 (59) | 175.3; 17% |
| 26-29 Jan | 177.33 / 177.33 (194.67 / -) | 180.00 (9); same-id -2.5% | P44 / -1.5% | +15.9% / +11.4% | 213.33 (61) | 175.8 |
| 27-30 Jan | 191.67 / 191.00 (206.67 / 204.00) | 199.67 (8); same-id +0.3% | P50 / -4.0%; P50 / -4.3% | +12.9% / +8.2% | 217.83 (54) | 177.4 |
| 28-31 Jan | 206.00 / 204.67 (211.33 / 207.33) | 205.17 (8); same-id +0.3% | P50 / +0.4%; P50 / -0.2% | +18.1% / +12.8% | 215.17 (54) | 179.5 |
| **29 Jan-1 Feb (D+30, new)** | **207.33 / 205.67** | 202.83 (8) | **P50 / +2.2%; P50 / +1.4%** | +20.3% / +14.7% | 215.00 (54) | 179.0; 19/20/17% (29 Jan STLY 6%) |
| 29-31 Jan / 5-7 / 12-14 / 19-21 Feb | not offered (min 3) | 233.50 (7) / 244.00 (5) / 244.00 (5) / 235.50 (7) | | | | |
| **15-18 Feb (half term)** | **209.33 / 207.33** (214.67 / 211.00) | 204.00 (8); same-id -1.6% | **P62 / +2.6%; P50 / +1.6%** | +20.7% / +15.0% | 227.17 (62) | 188.3; 19/16/11% (15 Feb STLY 15%) |
| 22-25 Feb | 210.33 / 208.67 (217.00 / -) | 207.00 (8); same-id -2.3% | P62 / +1.6%; P50 / +0.8% | +19.5% / +14.0% | 214.33 (57) | 185.0; 6-12% |
| 22-28 Feb (6 n) | 186.00 / 184.17 (not returned) | 208.92 (8); same-id flat | P38 / -11.0%; P38 / -11.8% | +4.7% / -0.3% | 239.33 (65) | 189.0 |

**`recommend`** (lead -12 points): **fix-listing (0%) on every priced stay** ("behind market while already at P__: conversion/visibility problem, not price"). It gives no "lower" call.

**Supported positioning (P13). These are confirm-or-revert calls on Reyhan's 29 Dec 22:05Z saves (a-reyhan-2712 / a-reyhan-1612); Corentin decides:**
- **3-14 Jan: 3064856 -10% -> -8% (+2.2%); 3090701 hold -10%; min 3 -> 2 (the 21 Dec rows).** 3064856 3-6 Jan would be about £149.84 (P33 / -12.4%, +3.1% over its line) and 10-13 Jan £148.27 (P33 / -6.9%). 3090701 is already P33-P56, 10-18% over its line. Reason: the cheaper twin does not need -10% to sit under the median. The split gives 3090701 its own rows (t-p13-parent-2712). Min 3 blocks 2-night stays such as 5-7 Jan in a market at 22-35% occupancy.
- **15-20 Jan: -10% -> -4% on 3064856 (+6.7%) and -5% on 3090701 (+5.6%). Same target as yesterday, now from -10%.** 15-18 Jan would be £174.58 (P50 / -6.3%, +10.2% over the line) and £173.28 (P50 / -7.0%, +5.2%). 16-19 Jan £174.03 / £172.74 (P50, +2.5% / -2.1% vs the lines). Reason: we are under the median, and the n 4 set includes a -52% promotion.
- **21-24 Jan: -10% -> 0% on 3064856 (+11.1%) and -1% on 3090701 (+10.0%). Unchanged target.** At 0% about £182.32: P17 / -17.9%, still 3.5% under the 3064856 line. Reason: P0 on a flat same-id set (£222.17, n 6).
- **24-31 Jan: -10% -> -8% (back to the 26 Dec rows, +2.2%).** 24-27 Jan would be £167.56 (P20 / -14.7%); 25-31 Jan P33-P62. Reason: yesterday -8% sat at P36-P57. Only one comp moved down (1568189670839493789, now rated 3.77), so nothing supports the extra -2%.
- **February (-8% min 3, new): no comp case for a deeper cut, and only room for a small raise.** We sit at P50-P62, +0.8% to +2.6%, 14-21% over the lines, after the cut. Restore the pre-save February rows (value NOT CHECKED) or hold -8%. The half-term +5% on 15-16 Feb (t-feb-compression-2312) on today's rows gives 3090701 £212.44 (P62 / +4.1%) and 3064856 £214.61 (P62 / +5.2%). Still supported.
- **a-p13-base-0312: keep base 270** (rec 254 / 258, unchanged).
- **Sizing (estimate; one flat, so sized on 3064856; next_30 17%):** 3-14 Jan +£23.9 paid x 0.17 = **£4**; 15-20 Jan +£54.5 x 0.17 = **£9**; 21-24 Jan +£39.7 x 0.17 = **£7**; 24-31 Jan +£24.0 x 0.17 = **£4**. Total **£24** (yesterday £16). Paid = list change x 0.765 (to 27 Jan) or x 0.900.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6)
**Moves 29 -> 30 Dec (Reyhan's 29 Dec 22:08Z saves plus the engine; pushed 22:09:17Z):**
- Overrides read today:
  - **3-5 Jan -15% min 3** (22:08:27Z; was -10% min 2)
  - 6-7 Jan -10% min 2 (23 Dec, unchanged)
  - 15 Jan -8% min 3 (23 Dec)
  - 16 Jan +50% min 1 (27 Dec)
  - **17-27 Jan -10% min 3** (22:08:38Z; was -8%)
  - **1-17 Feb -8% min 4** (22:08:45Z; was -2%)
  - 18-19 Feb min 3 (27 Dec)
  - **20-21 Feb min 2, no price** (22:08:55Z; was min 3)
  - 22-28 Feb -2% min 4 (2 Dec)
- Prices:
  - 3-5 Jan 215 / 214 / 204 -> 205 / 197 / 192
  - 6-7 Jan 202 / 196 -> 206 / 206 (engine)
  - 24-27 Jan -£4-9; 28-31 Jan +£6-9 (engine)
  - 1-17 Feb only -£2-6 (the -8% offset by an engine rise)
  - 18-26 Feb +£13-19 with no save (engine; 22-28 Feb is sold)
- No P20 booking new or changed. next_30 63% -> 60%; next_60 50% vs market 17%.

| Stay | Ours today (yday) | Comp median (n); same-id | Pctl / vs median | vs line x0.85 | Wider median (n) | 2-BR mkt P50 avg; mkt occ (STLY) |
|---|---|---|---|---|---|---|
| 30 Dec-3 Jan | sold (27 Dec-3 Jan) | 331.00 (2) / 334.25 (2) / 304.75 (2) | | | 357-647 | 77-82% |
| **3-6 Jan** | **201.67** (211.67) | 281.00 (9); same-id flat | **P0 / -28.2%** (was P20 / -22.1%) | **-15.6%** | 241.67 (63) | 208.2; 37/30/26% (3 Jan STLY 27%) |
| **5-7 Jan (Tue-Thu)** | **not offered (5 Jan min 3 since 22:08Z)** (230.50) | 243.50 (5); same-id +4.5% (n 2) | | | 258.00 (51) | 203.8; 26/21% |
| 8-16 Jan | sold | | | | | |
| **16-17 Jan (1 n)** | **£380 total**, strike £420 (£379) | no kept comp offers 1 night | wider 1-night **P33** (n 12, median £453) | | 453.00 (12) | 205.0; 15% (15%) |
| 17-22 Jan | sold | | | | | |
| 22-24 Jan | not offered (min 3; 21 Jan sold); hypothetical card 256.31 | 245.25 (8); flat | hypothetical P62 / +4.5% | +23.0% | 275.75 (40) | |
| **24-27 Jan** | **213.00**, strike £726 -> £639 (217.33) | 245.34 (10); same-id flat 229.00 | **P20 / -13.2%** | +2.1% | 240.50 (72) | 205.3; 7-10% (24 Jan STLY 11%) |
| 25-28 Jan | 216.00 (232.00) | 261.67 (9); same-id flat 255.00 | **P0 / -17.5%** | -2.9% | 241.67 (67) | 208.9; 9-10% |
| 26-29 Jan | 231.33 (243.33) | 261.67 (9); same-id flat | P44 / -11.6% | +4.0% | 241.67 (67) | 210.4 |
| 27-30 Jan | 253.33 (261.67) | 247.67 (8); same-id flat | P50 / +2.3% | +20.3% | 255.00 (60) | 211.9 |
| **28-31 Jan (D+30 for P20)** | **271.67** (265.33) | 241.67 (7); same-id flat | **P71 / +12.4%** | +32.3% | 253.83 (56) | 212.7; 10/11/12% |
| 29-31 Jan (weekend) | 301.50 (296.00) | 251.25 (6); flat | P83 / +20.0% | +41.2% | 276.25 (34) | |
| 29 Jan-1 Feb | not offered (31 Jan-7 Feb sold) | 274.00 (8) | | | 260.33 (59) | |
| 12-14 Feb / **15-18 Feb (half term)** | not offered (min 4); card estimates 302.25 / 257.00 | 251.00 (5) / 261.67 (11), same-id flat | estimates P60 / +20.4% and **P45 / -1.8%** | +41.7% / +15.5% | 307.50 (33) / 278.33 (71) | 15 Feb 6.7% (11.3%) |
| 19-21 Feb | not offered (19 Feb min 3); card estimate 318.45 | 303.50 (5); flat | estimate P60 / +4.9% | +23.4% | 308.75 (30) | 11-13% |
| 22-28 Feb | sold (Booking.com, made 27 Dec) | 262.42 (12); same-id -5.0% | | | 257.59 (76) | 5-10% |

**`recommend`** (lead +33 points, tool quality +0.118): **"raise +21.8%"** on every priced stay below P75, and "raise +5%" on 29-31 Jan (P83). I keep the x0.85 line (a-p20-conversion).

**Supported positioning (P20, a-p20-dec-0212). These are confirm-or-revert calls on Reyhan's 29 Dec 22:08Z saves (a-reyhan-1912); Corentin decides:**
- **3-5 Jan: -15% -> 0% (+17.6%) and min 3 -> 2; range -10% (pre-save) to 0%.** 3-6 Jan would be about £228.20 (P33 / -18.8%, still 4.5% under the line); at -10% it would be £210.38 (P11 / -25.1%). Reason: we are 28% under a flat 9-comp median, and the 3 Jan market is at 37% vs 27% STLY. Min 3 shuts out 4-6 and 5-7 Jan inside a 5-night gap that starts in 4 days.
- **6-7 Jan: -10% -> -5% (unchanged).** There is no card of ours today (5-7 Jan is not offered); the 5-7 Jan median is £243.50 (n 5).
- **22-27 Jan: -10% -> -4% (+6.7%); range -4% to 0%.** 24-27 Jan would be £223.81 (P20 / -8.8%, +7.3% over the line); 25-28 Jan £226.80 (P11 / -13.3%, +2.0%). Reason: P0-P20 while P20 is 33 points ahead of the market. I keep -4% rather than 0% because the higher medians come from which comps were returned (same-id flat).
- **February: 1-17 Feb -8% -> -2% (revert).** 15-18 Feb (estimate) would move from P45 / -1.8% to £270.50, P55 / +3.4%; 12-14 Feb from P60 to P80. Reason: no comp gap asks for the extra -6%, and the listing is booked well ahead. Min 4 still blocks 12-14 and 15-18 Feb (t-p20-minstay-2711).
- **16 Jan: hold +50% min 1** (P33 of a mostly unrated 1-night sample).
- **28-31 Jan and 29-31 Jan: hold (0%)** (P71 / P83).
- **20-21 Feb min 2: recognised** (no price change).
- **Sizing (estimate; next_30 60%, next_60 50%):**
  - 3-5 Jan: +£80.2 paid x 0.60 = **£48**
  - 6-7 Jan: +£17.5 x 0.60 = **£11**
  - 22-27 Jan: +£68.1 x 0.50 = **£34**
  - 8-17 Feb: +£136.8 x 0.50 = **£68** (upper bound: min 4 limits what can sell)
  - Total **£161** (yesterday £70; most of the rise comes from the deeper 29 Dec cuts).

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); 0 of 60 nights open. No logged save; the 30 Dec 00:12Z push was engine-only.
- PriceLabs Nearby Listings, 1-BR daily bands (n 211). **Below P25 on 15 of 60 dates (unchanged).**

| Date | Price today (yday) | 1-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 31 Dec | 150 (152) | 176.3 / 217.2 (270.8 / 348) | below P25 | -31% | 82% (74%) |
| 1 Jan | 144 (145) | 165.5 / 199.1 (240.2 / 301.6) | below P25 | -28% | 69% (58%) |
| 8 Jan | 114 (117) | 130.4 / 168.1 (209.9 / 246.1) | below P25 | -32% | 22% (38%) |
| 10 Jan | 114 (116) | 128 / 161.8 (208.9 / 241.5) | below P25 | -30% | 21% (34%) |
| 15 Jan | 144 (143) | 130 / 170.5 (209.3 / 243.5) | P25-P50 | -16% | 23% (36%) |
| 22 Jan | 148 (147) | 133.5 / 171.6 (207.6 / 248.6) | P25-P50 | -14% | 25% (28%) |
| 29 Jan (D+30) | 152 (166) | 134.7 / 174.4 (210.1 / 248.7) | P25-P50 | -13% | 22% (23%) |
| 5 Feb | 172 (171) | 141.8 / 168.9 (211.7 / 256.1) | P50-P75 | +2% | 25% (18%) |
| 12 Feb | 169 (168) | 145.7 / 175.2 (217.6 / 256.4) | P25-P50 | -4% | 22% (17%) |
| 16 Feb (half term) | 162 (161) | 141 / 168.9 (223.1 / 256.7) | P25-P50 | -4% | 20% (18%) |
| 19 Feb | 172 (171) | 148.3 / 176.7 (223.7 / 260.4) | P25-P50 | -3% | 20% (15%) |

- Engine moves: 31 Dec-13 Jan -£1-5; 14 Jan 139 -> 127 and 29 Jan 166 -> 152 (lead-time steps); +£1-2 elsewhere.
- **Supported: none (0%), because of the intentional block.**

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`); 0 of 60 open. Pushed 30 Dec 05:08Z with no logged save.
- 3-BR daily bands (n 28): **below P25 on 58 of 60 dates** (yesterday 57).

| Date | Price today (yday) | 3-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 31 Dec | 296 (303) | 388.8 / 619.7 (804.3 / 1027.1) | below P25 | -52% | 76% (77%) |
| 1 Jan | 286 (295) | 387.2 / 498.8 (640.2 / 842.7) | below P25 | -43% | 68% (43%) |
| 8 Jan | 207 (212) | 316.4 / 340.9 (374.5 / 437.1) | below P25 | -39% | 19% (23%) |
| 10 Jan | 192 (199) | 251.4 / 299.7 (360.5 / 418.3) | below P25 | -36% | 12% (23%) |
| 15 Jan | 273 (273) | 311.1 / 344 (408.5 / 457.5) | below P25 | -21% | 28% (23%) |
| 22 Jan | 288 (288) | 302.4 / 335.4 (399 / 482.7) | below P25 | -14% | 27% (29%) |
| 29 Jan (D+30) | 288 (303) | 344 / 373.1 (422.6 / 486.4) | below P25 | -23% | 20% (6%) |
| 5 Feb | 307 (309) | 339.3 / 372.7 (462.3 / 520) | below P25 | -18% | 27% (6%) |
| 12 Feb | 338 (337) | 335.4 / 372.3 (454.8 / 520.3) | P25-P50 | -9% | 37% (13%) |
| 16 Feb (half term) | 270 (270) | 320.5 / 344 (417.1 / 475.4) | below P25 | -22% | 4% (0%) |
| 19 Feb | 318 (317) | 335 / 372.3 (475.2 / 537.1) | below P25 | -15% | 19% (7%) |

- Engine moves: 31 Dec-13 Jan -£1-9; 14 Jan 247 -> 225 and 29 Jan 303 -> 288 (lead-time steps); ±£1-5 elsewhere.
- **Supported: none (0%), because of the intentional block.** With n = 28 the bands are indicative only.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
These are not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-30)
- **Platform:** Airbnb. **Check date:** 2026-12-30 (per-stay times are in the last row and in the `source` column of comps.csv). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the listing was not returned for that stay (booked, min stay, or not offered).
- For our rows, "P__, ±%" is our percentile and our gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 30 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 24 Jan-27 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 27 Jan-30 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb | 22 Feb-25 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  | 318.67 |  |  |  |  |  |  |  |  |  |  | 347.67 |  | 347.67 | 347.67 | 347.67 | 347.67 |  |  | 347.67 |  |  | 347.67 |  |  | 319.33 |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  |  |  |  |  | 207.0 | 207.0 | 198.67 | 244.0 |  | 235.67 | 244.0 | 244.0 |  | 244.0 | 235.67 | 244.0 | 235.67 | 235.67 |  | 235.67 | 235.67 | 244.0 |  | 244.0 | 244.0 | 235.67 | 244.0 | 235.67 | 227.33 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.87 (15) | no | Free parking; garden; free cancellation |  | 467.0 | 372.0 |  | 169.67 |  |  | 169.67 |  |  |  |  |  |  |  |  |  | 184.0 |  |  | 187.0 |  |  | 183.0 |  |  | 169.67 |  | 169.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 3.77 (13) | no | Private back garden; rating 3.77 (was 4.0) |  |  |  |  |  | 176.5 | 176.5 | 156.33 | 191.0 | 164.0 | 163.67 | 193.5 | 196.0 | 197.0 | 200.0 | 176.0 | 203.0 | 174.67 | 175.33 | 176.0 | 177.67 | 179.0 | 205.5 | 178.0 | 217.5 | 229.5 | 196.67 | 235.5 | 205.33 | 181.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 2 bath |  |  |  |  | 172.33 | 188.0 |  | 159.33 |  |  |  | 203.5 | 206.0 | 206.0 |  | 198.0 |  | 172.33 | 176.0 | 180.0 | 190.67 | 201.67 |  | 197.0 |  |  | 199.33 |  | 200.33 | 190.5 |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 |  | 156.67 | 175.0 |  |  |  |  | 175.0 |  | 140.67 |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.75 (20) | no | none listed |  |  |  |  |  | 202.0 | 202.0 | 177.0 | 233.5 | 208.67 |  | 233.5 |  | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 |  | 208.67 | 208.67 | 208.67 | 233.5 | 208.67 | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 |  |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  | 416.67 | 431.0 | 450.0 | 444.67 | 477.0 | 456.67 | 450.67 | 459.0 | 459.0 | 459.0 | 468.0 | 456.67 | 477.0 | 444.67 | 444.67 | 444.67 | 441.67 | 438.67 | 450.0 | 430.33 | 450.0 | 450.0 |  | 450.0 | 419.33 | 410.67 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.45 (53) | no | 1.5 bath; newly refurbished |  |  |  |  |  |  |  | 120.33 |  | 120.33 | 120.33 |  |  |  |  |  |  |  | 122.33 | 122.33 |  |  |  |  |  |  | 159.0 |  |  |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 269.0 |  | 269.0 | 254.33 | 254.33 | 254.33 |  | 254.33 | 269.0 | 254.33 | 269.0 | 269.0 | 254.33 | 269.0 | 254.33 | 239.33 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.76 (17) | no | Paid parking; garden |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 141.67 | 141.67 | 141.67 | 151.67 | 161.67 | 182.5 | 161.67 |  |  |  | 182.5 | 151.67 | 147.5 |
| **Comp median (n)** | | | | | | - (0) | **467.00** (1) | **372.00** (1) | - (0) | **171.00** (6) | **188.00** (7) | **192.25** (6) | **159.33** (9) | **238.75** (4) | **186.33** (4) | **199.67** (4) | **238.75** (6) | **244.00** (5) | **233.50** (5) | **244.00** (5) | **222.17** (6) | **244.00** (5) | **196.33** (10) | **176.00** (9) | **180.00** (9) | **199.67** (8) | **205.17** (8) | **233.50** (7) | **202.83** (8) | **244.00** (5) | **244.00** (5) | **204.00** (8) | **235.50** (7) | **207.00** (8) | **208.92** (8) |
| Wider 2-bed sample median (n) | | | | | | 260.50 (2) | 497.75 (2) | 315.75 (6) | 251.00 (14) | 203.67 (46) | 203.50 (47) | 205.50 (44) | 198.67 (63) | 236.00 (38) | 208.00 (49) | 216.00 (45) | 232.00 (39) | 224.25 (42) | 230.50 (42) | 238.25 (40) | 215.83 (58) | 240.00 (45) | 215.67 (63) | 213.33 (59) | 213.33 (61) | 217.83 (54) | 215.17 (54) | 232.75 (50) | 215.00 (54) | 261.25 (38) | 246.00 (42) | 227.17 (62) | 244.00 (43) | 214.33 (57) | 239.33 (65) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.46 (13)** | | 6 | | no | | not returned | not returned | not returned | not returned | **167.33** P33, -2.1% | not returned | not returned | **165.67** P56, +4.0% | not returned | **167.00** P50, -10.4% [£501 total, originally £563] | **166.33** P50, -16.7% [£499 total, originally £561] | not returned | not returned | not returned | not returned | **169.33** P0, -23.8% | not returned | **165.33** P20, -15.8% | **166.33** P33, -5.5% [£499 total, originally £561] | **177.33** P44, -1.5% | **191.00** P50, -4.3% | **204.67** P50, -0.2% | not returned | **205.67** P50, +1.4% | not returned | not returned | **207.33** P50, +1.6% | not returned | **208.67** P50, +0.8% | **184.17** P38, -11.8% |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | **147.67** P33, -13.6% [£443 total, originally £495] | not returned | not returned | **146.33** P33, -8.2% | not returned | **167.00** P50, -10.4% | **166.33** P50, -16.7% | not returned | not returned | not returned | not returned | **169.33** P0, -23.8% [£508 total, originally £571] | not returned | **165.33** P20, -15.8% [£496 total, originally £556] | not returned | **177.33** P44, -1.5% | **191.67** P50, -4.0% | **206.00** P50, +0.4% | not returned | **207.33** P50, +2.2% | not returned | not returned | **209.33** P62, +2.6% | not returned | **210.33** P62, +1.6% | **186.00** P38, -11.0% |
| Check time (UTC, 30 Dec) | | | | | | 06:58:05Z-06:58:05Z | 06:58:04Z-06:58:04Z | 06:58:04Z-06:58:04Z | 06:58:04Z-06:58:05Z | 06:58:05Z-06:58:08Z | 06:58:05Z-06:58:08Z | 06:58:05Z-06:58:08Z | 06:58:06Z-06:58:10Z | 06:58:08Z-06:58:11Z | 06:58:09Z-06:58:12Z | 06:58:09Z-06:58:13Z | 06:58:10Z-06:58:13Z | 06:58:11Z-06:58:14Z | 06:58:13Z-06:58:16Z | 06:58:13Z-06:58:16Z | 06:58:14Z-06:58:19Z | 06:58:15Z-06:58:18Z | 06:58:16Z-06:58:21Z | 06:58:16Z-06:58:21Z | 06:58:18Z-06:58:23Z | 06:58:20Z-06:58:24Z | 06:58:22Z-06:58:26Z | 06:58:22Z-06:58:24Z | 06:58:24Z-06:58:27Z | 06:58:25Z-06:58:27Z | 06:58:25Z-06:58:27Z | 06:58:27Z-06:58:31Z | 06:58:28Z-06:58:30Z | 06:58:28Z-06:58:32Z | 06:58:28Z-06:58:32Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 30 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 24 Jan-27 Jan | 25 Jan-28 Jan | 26 Jan-29 Jan | 27 Jan-30 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb | 22 Feb-25 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  | 281.0 |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  |  | 281.0 |  | 281.0 | 281.0 | 281.0 | 281.0 |  |  | 281.0 |  |  |  |  |  | 277.0 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | no | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec (held) |  |  |  |  | 227.67 | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 |  | 243.5 | 243.5 | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 227.67 | 227.67 | 227.67 | 243.5 | 227.67 |  |  | 227.67 |  | 227.67 | 211.83 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  |  | 288.33 | 298.0 | 271.5 | 261.67 | 271.5 | 261.67 | 261.67 | 271.5 | 271.5 | 271.5 | 271.5 | 261.67 | 271.5 | 261.67 | 261.67 | 261.67 | 263.33 | 265.33 | 277.5 | 267.0 | 277.5 |  | 349.67 | 359.5 | 349.67 | 339.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  |  | 260.0 |  |  | 251.67 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 290.67 |  | 294.67 | 276.0 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  | 424.0 |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  |  | 382.67 |  | 382.67 | 382.67 | 382.67 | 382.67 | 382.67 |  | 382.67 |  |  | 382.67 |  | 382.67 | 377.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  |  |  |  |  | 247.0 | 227.0 |  |  |  | 264.0 | 281.5 | 281.5 | 264.0 | 238.33 | 247.0 | 227.0 | 227.0 | 227.0 | 227.0 | 227.0 | 247.0 | 227.0 | 303.5 | 303.5 | 261.67 | 303.5 | 261.67 | 248.83 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  | 368.67 |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  | 333.33 |  | 333.33 | 333.33 | 333.33 |  |  |  | 333.33 |  |  | 333.33 |  | 333.33 | 326.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | no | Lift/paid parking/balcony |  |  |  |  | 219.33 |  |  |  |  |  |  |  |  |  |  |  | 443.0 |  |  |  |  |  |  |  |  |  | 201.67 |  | 200.33 | 204.83 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | yes | Lift/Thames view; Superhost; free cancellation |  |  |  |  |  | 188.0 | 188.0 | 174.67 | 188.0 | 174.67 | 174.67 | 188.0 | 188.0 | 188.0 | 188.0 | 176.33 | 190.5 | 174.67 |  | 174.67 |  |  |  |  |  | 202.5 | 175.67 | 204.0 | 179.0 | 168.5 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.28 | 5 | 4.58 (78) | no | Parking (title); kept since 23 Dec |  |  |  |  | 202.67 | 206.5 | 244.5 | 200.33 | 222.5 | 210.33 | 202.33 | 198.0 | 198.0 | 198.0 | 210.5 | 210.33 | 222.5 | 212.67 | 222.0 | 222.0 | 232.0 | 241.67 | 255.5 | 241.67 | 251.0 | 251.0 | 218.0 |  | 218.0 | 223.67 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 390.0 | 390.0 | 362.5 | 298.33 | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 | 306.67 | 310.0 | 310.0 | 310.0 | 322.5 | 306.67 | 335.0 | 298.33 | 290.0 | 290.0 | 298.33 | 306.67 | 335.0 | 315.0 | 335.0 | 335.0 | 290.0 | 335.0 | 290.0 | 278.33 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking |  | 272.0 | 278.5 | 247.0 |  |  | 231.5 | 229.0 | 231.5 |  | 229.0 | 231.5 | 231.5 | 231.5 | 231.5 |  | 231.5 | 229.0 | 229.0 |  | 229.0 | 229.0 | 231.5 |  | 231.5 | 231.5 | 229.0 | 231.5 |  | 221.5 |
| **Comp median (n)** | | | | | | - (0) | **331.00** (2) | **334.25** (2) | **304.75** (2) | **281.00** (9) | **243.50** (5) | **244.50** (7) | **251.67** (11) | **237.50** (6) | **271.34** (8) | **271.34** (8) | **243.50** (7) | **243.50** (7) | **243.50** (7) | **243.50** (7) | **261.67** (9) | **245.25** (8) | **245.34** (10) | **261.67** (9) | **261.67** (9) | **247.66** (8) | **241.67** (7) | **251.25** (6) | **274.00** (8) | **277.50** (5) | **251.00** (5) | **261.67** (11) | **303.50** (5) | **275.84** (10) | **262.42** (12) |
| Wider 2-bed sample median (n) | | | | | | 548.00 (10) | 611.00 (9) | 646.75 (10) | 357.00 (26) | 241.67 (63) | 258.00 (51) | 265.00 (44) | 239.33 (70) | 264.25 (42) | 243.50 (70) | 241.67 (63) | 253.25 (52) | 258.00 (49) | 259.50 (47) | 259.50 (39) | 253.67 (64) | 275.75 (40) | 240.50 (72) | 241.67 (67) | 241.67 (67) | 255.00 (60) | 253.83 (56) | 276.25 (34) | 260.33 (59) | 277.50 (37) | 307.50 (33) | 278.33 (71) | 308.75 (30) | 278.33 (65) | 257.58 (76) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (6)** | | 6 | | no | | not returned | not returned | not returned | not returned | **201.67** P0, -28.2% | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **213.00** P20, -13.2% [£639 total, originally £726] | **216.00** P0, -17.5% | **231.33** P44, -11.6% | **253.33** P50, +2.3% | **271.67** P71, +12.4% | **301.50** P83, +20.0% | not returned | not returned | not returned | not returned | not returned | not returned | not returned |
| Check time (UTC, 30 Dec) | | | | | | 06:58:31Z-06:58:31Z | 06:58:32Z-06:58:32Z | 06:58:32Z-06:58:32Z | 06:58:32Z-06:58:33Z | 06:58:32Z-06:58:36Z | 06:58:33Z-06:58:36Z | 06:58:33Z-06:58:35Z | 06:58:34Z-06:58:37Z | 06:58:36Z-06:58:38Z | 06:58:37Z-06:58:41Z | 06:58:37Z-06:58:41Z | 06:58:38Z-06:58:41Z | 06:58:39Z-06:58:41Z | 06:58:41Z-06:58:43Z | 06:58:42Z-06:58:44Z | 06:58:42Z-06:58:46Z | 06:58:42Z-06:58:44Z | 06:58:44Z-06:58:48Z | 06:58:45Z-06:58:49Z | 06:58:45Z-06:58:48Z | 06:58:46Z-06:58:49Z | 06:58:48Z-06:58:51Z | 06:58:49Z-06:58:50Z | 06:58:50Z-06:58:53Z | 06:58:50Z-06:58:52Z | 06:58:51Z-06:58:53Z | 06:58:52Z-06:58:55Z | 06:58:53Z-06:58:54Z | 06:58:53Z-06:58:57Z | 06:58:54Z-06:58:59Z |

## Findings
```json
{"findings":[
{"ref":"P13","severity":"high","finding":"The 29 Dec 22:05-22:06Z P13 push followed Reyhan's saves (one IP address on one login): 3064856 3-31 Jan -10% min 3 (was -8%; 3-14 Jan were min 2) and 1-28 Feb -8% min 3 (was min 4), each copied to 3090701 and the Vrbo copy. Confirm or revert. Comps support: 3-14 Jan 3064856 -10% -> -8% (P33 / -13.6% and -8.2%), 3090701 hold -10% (P33-P56), min 3 -> 2 (5-7 Jan Tue-Thu is not offered now); 15-20 Jan -10% -> -4% / -5% (15-18 Jan both £167.00 = P50 / -10.4% vs £186.33, n 4); 21-24 Jan -10% -> 0% / -1% (both £169.33 = P0 / -23.8% vs £222.17, n 6, same-id flat; 10-14% under the lines); 24-31 Jan -10% -> -8%; February no deeper cut (P50-P62, +0.8% to +2.6%). The engine also fell about 4.6% (15 Jan reason: OBA -20%, Booking Recency -5%). EV £24 (estimate)","source":"get_user_logs listing 29-30 Dec; get_listing_date_overrides 3064856 / 3090701; get_listing_prices 3064856 15 Jan reason; prices.csv 29/30 Dec; Airbnb searches 30 Dec 06:58Z; comps.csv 30 Dec"},
{"ref":"P13","severity":"high","finding":"Twins still identical, and the save made the copy fresh: 3090701's rows are again an exact copy of 3064856's (updated_at 29 Dec 22:05:37Z / 22:05:45-46Z, 'Copied from parent listing'). There are 16 open nights at the same PriceLabs price, 14-28 Jan plus 28 Feb (yesterday 13-27 Jan plus 27 Feb), and 5 identical Airbnb cards (15-18, 16-19, 21-24, 24-27, 26-29 Jan; e.g. 21-24 Jan £508 / £508). t-p13-parent-2712 not done. Saving with copy-to-children undoes it every time","source":"get_user_logs listing; get_listing_date_overrides 3064856 and 3090701 (30 Dec-28 Feb); prices.csv 30 Dec; Airbnb searches 30 Dec"},
{"ref":"P20","severity":"high","finding":"Reyhan's 29 Dec 22:08Z saves cut P20 further, against a-p20-dec-0212: 3-5 Jan -10% min 2 -> -15% min 3; 17-27 Jan -8% -> -10%; 1-17 Feb -2% -> -8% (min 4); 20-21 Feb min 3 -> 2. Confirm or revert. 3-6 Jan is now £201.67 = P0 / -28.2% vs £281.00 (n 9, same-id flat), 15.6% under the x0.85 line: comps support -15% -> 0% and min 3 -> 2 (at 0% about £228.20, P33). 24-27 Jan £213.00 = P20 / -13.2%; 25-28 Jan £216.00 = P0 / -17.5%: comps support -10% -> -4%. Feb -8% -> -2% (15-18 Feb card estimate P45 / -1.8%; booked 50% vs market 17%). 6-7 Jan -10% -> -5% unchanged. 16 Jan hold +50% min 1 (£380, P33 of the 1-night sample). EV £161 (estimate, upper bound)","source":"get_user_logs listing; get_listing_date_overrides 3547481; prices.csv 29/30 Dec; listing_data 30 Dec; Airbnb searches 30 Dec incl. 16-17 Jan 06:58:59Z; comps.csv 30 Dec"},
{"ref":"P13","severity":"medium","finding":"P13 3064856 15 Jan reason read: Occupancy Based Adjustment -20% and Booking Recency -5% (custom) are live on P13, on top of seasonality -18%. This adds P13 to the OBA -20% list in t-pl-1819dec-0412 (SEG, P11, P04). Which factor moved overnight is NOT CHECKED (no 29 Dec reason read)","source":"get_listing_prices 3064856 2027-01-15 reason=true"},
{"ref":"P02 P03","severity":"medium","finding":"No save on P02 or P03; the pushes on 30 Dec at 00:12Z (P02) and 05:08Z (P03 Channex) were engine-only. Both are intentional blocks (0 of 60 open). P02 is below the 1-BR P25 on 15 of 60 dates; P03 is below the 3-BR P25 on 58 of 60 (n 28). Numbers only, no move","source":"get_user_logs; get_listing_neighborhood_market P02, P03; prices.csv 30 Dec"},
{"ref":"P13 P20","severity":"medium","finding":"Process: my first two read-only PriceLabs calls (get_user_logs listing and group) went out in one message, against the one-call-per-message rule; both returned HTTP 200 and nothing was changed. All later calls went out one per message","source":"this run"}
],
"gaps":["Booking.com NOT CHECKED (bot check, not bypassed)","P13 previous February DSO value not re-read (NOT CHECKED)","Which engine factor cut P13 about 4.6% overnight NOT CHECKED","P13 15-19 Jan median rests on n 4 with one comp at -52%","P20 Jan medians moved on which comps were returned (same-id flat)","P20 16 Jan 1-night comparison uses a mostly unrated wider sample","P20 February and 22-24 Jan positions are card estimates (stays not offered)","P16 / P18 / P19 no data (second account)","Thin sets: n 0-2 on 30 Dec-3 Jan","Supported-move figures are card-model estimates"]}
```

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps and our Booking.com prices.
2. **P13 February:** the DSO value before the 22:05:46Z save was not re-read, so "restore the pre-save rows" has no number (NOT CHECKED).
3. **P13 engine move:** 15 Jan fell about 4.6% beyond the DSO change. The 30 Dec reason shows OBA -20% and Booking Recency -5%, but there is no 29 Dec reason, so which factor moved is NOT CHECKED.
4. **P13 15-19 Jan:** the median rests on n = 4. One of those comps (1546299047990791016) is at -52% (£361, originally £753).
5. **P20 composition:** the 24-28 Jan medians (£245-£262) are above the same-id medians (£229 / £255) because of which comps were returned. The calls rest on n = 9-10.
6. **P20 stays not offered:** 22-24 Jan, 12-14 Feb, 15-18 Feb and 19-21 Feb are card estimates, not seen prices. 5-7 Jan is not offered on either listing since the min-3 saves.
7. **P20 16 Jan:** no kept comp offers 1 night. The wider 1-night sample (n 12) is mostly new or unrated listings.
8. **Thin like-for-like sets:** n = 0-2 on every stay from 30 Dec to 3 Jan (both areas).
9. **Inferred, not seen:** the Airbnb layer (0.765 within 28 days, 0.900 beyond) and the £150 cleaning. 34 of 34 cards fit, but the Smoobu Airbnb rules themselves are NOT CHECKED (a-airbnb-rules). Supported-move figures are estimates on next_30 (P13 17%, P20 60%) and next_60 (P20 50%).
10. **Coverage:** P02 and P03 are PriceLabs only (n = 28 for P03). P16, P18 and P19 have no data (second account). P02, P03 and P10 have no sellable nights.
11. **Process:** one message carried two PriceLabs read calls (rule breach, disclosed above). No data was changed.
