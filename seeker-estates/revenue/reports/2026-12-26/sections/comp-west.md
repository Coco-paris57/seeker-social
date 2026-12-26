# Competitor positioning: WEST + HERTS (D = 2026-12-26)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (as on 25 Dec).

## Headline
- **No PriceLabs save since 25 Dec 07:00Z.** `get_user_logs` for 25-26 Dec returns **0 entries** at listing level (3547481, 3064856, 3090701, 2999946), at group level and at account level. So the P13 pushes at 07:31:28Z / 07:31:30Z and the P20 push at 08:02:15Z (wave a, 25 Dec), P02 at 00:11:44Z and P03 at 05:29:02Z (26 Dec) had **no logged save** behind them. P20 overrides re-pulled: the newest `updated_at` is still 23 Dec 21:02:52Z (Reyhan's DSOs), so nothing changed there either.
- **P20: a new engine cut of 9-10% on 9-23 Jan, with no save. It is Occupancy Based Adjustment.** prices.csv 25 -> 26 Dec: 16-23 Jan -£19-23 a night (e.g. 16 Jan 239 -> 217). The 16-21 Jan open total went from £1,373 to **£1,248 (-£125)**. 9-15 Jan (booked) moved the same way. 24 Jan onwards went up £1-5.
  - The 16 Jan reason pull shows base 330, seasonality -26%, demand +7% (262), **OBA -10% (235)**, DSO -8% -> **217** (`last_refreshed_at` 25 Dec 08:02:14Z, one second before the push).
  - Yesterday's 239 is 262 x 0.92 to within £2, so OBA was about 0% before. That is an **inference**: I only reason-pulled today.
  - P20 next_30 fell 60% -> 57% from the window roll (25 Dec booked rolls out, 25 Jan open rolls in). No booking or cancellation.
- **P20 16-19 Jan is now P25 / -28.4%, 15.8% under the x0.85 line** (was P25 / -22.8%, -9.1%). Same-id comps are flat. **21-24 Jan fell from P62 / +6.8% to P25 / -13.8%.** OBA explains 22-23 Jan. The other cause is 23 Jan moving inside the 28-day Airbnb layer (x0.765).
- **The comps support more on P20 than yesterday:**
  - 16-21 Jan: DSO -8% -> 0% is now the **minimum** supported (+8.7%, £1,248 -> about £1,357). Offsetting the new OBA as well is also supported (+20.8% in total, about £1,507): even with both removed, 16-19 Jan is still 2.7% under the line.
  - 22-23 Jan: -8% -> 0% (was -4%).
  - 24-27 Jan: -8% -> -4% (unchanged).
  - 3-7 Jan: -10% -> 0% (unchanged).
- **P13: the twins' OBA gap is narrowing. 3090701's 3 Jan OBA went -6% -> -10%** (demand +2% -> -2%, seasonality -18% -> -19%; reason pull, refreshed 26 Dec 06:58:59Z: 178 pending vs 185 pushed). Card 3-6 Jan: 3090701 191.33 (P67) and 3064856 171.67 (P33). Both are 14-23% over their quality lines: **hold**.
- **P13 21-24 Jan fell 4.7% on both twins (191.33 -> 182.33, P25 -> P12) with no PriceLabs cut.** PriceLabs moved only -£1-2. The fall is 23 Jan entering the Airbnb 28-day last-minute layer, so this belongs to a-airbnb-rules, not PriceLabs. P13 15-18 Jan is **P0 for a tenth day**.
- **Comp market: flat.** The same-id medians are 0.0% on 17 of 21 P13 stays and 20 of 22 P20 stays. 0 rating or review changes on the 23 comps. No comp moved more than 12%. The biggest was 1436773605049626293 at -12.2% on 3-6 Jan.

## Sources and method
- **Policy read** (`data/policy.json`). Nothing it settles is raised: the P02/P03 blocks, P13 as one flat listed twice, the 15% / 20% stay discounts and the Booking.com booster. The P13 twin OBA note is about the engine, not the twin setup.
- **Read-only. 10 PriceLabs get_* calls**, one per message, all HTTP 200. No update, delete, accept, refresh or sync call.
  1. `get_user_logs` listing (3547481, 3064856, 3090701, 2999946; 25-26 Dec): 0 entries.
  2. `get_user_logs` group: 0 entries.
  3. `get_user_logs` account: 0 entries.
  4. `get_listing_date_overrides` P20, 26 Dec-24 Feb: unchanged since 23 Dec. It still shows 3-7 Jan -10% min 2, 8-9 Jan -5%, 10-14 Jan -6%, 15-27 Jan -8% min 3, 28-30 Jan min 2, 31 Jan -5%, 1-24 Feb -2% min 4, and 26 Dec +100% min 1.
  5. `get_listing_prices` P20 16 Jan, reason=true.
  6. `get_listing_neighborhood_market` P13 2-BR (n 116): 179 / **213** / 259 / 356 (25 Dec 180 / 211 / 259 / 356). The daily P50 is +0.3% on average over 60 dates.
  7. `get_listing_neighborhood_market` P20 2-BR (n 151): 206 / **252** / 319 / 410 (25 Dec 207 / 251 / 319 / 409). The daily P50 is -0.3% on average; average market occupancy is 19.2% (19.5%).
  8. `get_listing_neighborhood_market` P02 1-BR (n 210).
  9. `get_listing_neighborhood_market` P03 3-BR (n 28).
  10. `get_listing_prices` 3090701 3 Jan, reason=true.
- **Airbnb live searches:**
  - 54 map-box searches (27 stays x 2 areas), run 2026-12-26 06:57:2x-06:58:09Z.
  - 0 failed pages, 3,413 result cards, every one with a price line.
  - Same setup as 18-25 Dec: same centres, a box of about ±1 km, 4 adults (a search parameter), entire home, 2+ bedrooms, GBP.
- **Listing pages:** 26 (23 comps + 3 of ours), fetched 06:58:17-06:58:37Z. **26 of 26 returned HTTP 200.**
- **Stays.** Today is Saturday.
  - Tonight 26-27 Dec; 26-28 Dec (this weekend); 27-29 Dec.
  - **29-31 Dec** (next Tue-Thu); NYE 30 Dec-1 Jan and 31 Dec-2 Jan; **1-3 Jan** (next Fri-Sun).
  - **25-28 Jan (new: 30 days out, 25 Jan = D+30)**.
  - January weekends 8-10, 15-17, 22-24 and 29-31 Jan, plus the carried January stays.
  - **Half-term 15-18 Feb**; 5-7, 12-14 and 19-21 Feb.
  - 25-26 and 25-27 Dec were dropped (past).
- **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed).
- **Method (unchanged).**
  - Price = Airbnb displayed total / nights. It **includes cleaning**; taxes are not shown separately.
  - Quality line = comp median x (1 + `quality_premium`): P13 3090701 4.46 (13) gives q = -0.12; 3064856 4.21 (14) gives -0.15 (cap). P20 5.0 (6): the tool gives +0.118, but I keep the judgement line x0.85 (6 reviews; a-p20-conversion).
  - `recommend` uses 60-day occupancy from `pl_kpis.csv` 26 Dec: **P13 15% vs 23% (lead -8 pts; was -6)** and **P20 40% vs 18% (+22)**.
  - Day-over-day uses the 25 Dec comp-west rows in `data/snapshots/2026-12-25/comps.csv`: **248 matching id-stay pairs**, with same-id medians.
- **Airbnb card model: 24 of 24 of our cards fit within £1.** The model is PriceLabs x 0.765 per night inside 28 days (to 23 Jan) and x 0.900 beyond, + £150. Examples:
  - P20 16-19 Jan: (217 + 198 + 196) x 0.765 + 150 = 617.4 (seen £618).
  - P20 25-28 Jan: 611 x 0.900 + 150 = 699.9 (seen £700).
  - P13 21-24 Jan: 518 x 0.765 + 150 = 546.3 (seen £547).
- **comps.csv:** `data/snapshots/2026-12-26/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 25 Dec 11-column header and appended **2,155 rows**:
  - kept comps: P13 130, P20 148;
  - ours: `P13:ours` 17, `P20:ours` 7;
  - wider 2-bed sample: `P13:wide` 866, `P20:wide` 987.
- **Recompute check** (`snapshot.load('2026-12-26')` + `positioning.comp_summary`):
  - 3-6 Jan, P20: n 9, median 281.00, ours 217.33, P22, -22.7%.
  - 3-6 Jan, P13: n 9, median 177.33, ours 171.67, P33, -3.2%.
  - 16-19 Jan, P20: n 8, median 287.84, ours 206.00, P25, -28.4%.

## Comp sets
- **No replacement today (t-comps).** All 23 kept comps were returned on at least 3 stays (active), and all pages answered HTTP 200. P13 keeps 11 ids and P20 keeps 12.
- **Ratings unchanged on all 26 pages.**
  - Ours: P13 3090701 4.46 (13), 3064856 4.21 (14); P20 5.0 (6).
  - Comp medians: P13 4.76 / 17; P20 4.705 / 20.
  - Review gaps: P13 -4 / -3; P20 -14.
- **Kept in the medians, not moved today:**
  - P20 comp 1568001017881493647 (the -£90 per stay since 24 Dec) did not move.
  - The P20 6488364 outlier (£455.50 on 22-24 Jan) was not returned today. The 22-24 Jan median is 243.50 (n 7).

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)
**Engine moves only (prices.csv 25 -> 26 Dec; no save):**
- 3064856, 3 Jan: 167 -> 160. 3090701, 3 Jan: 195 -> 185, now 178 pending (OBA -10%).
- 3-7 Jan open: 3064856 £802 -> £794; 3090701 £939 -> £922.
- 3090701, 9 Jan: 165 -> 192 (moot: inside 8-10 Jan, min 3).
- 24 Jan: -£10 / -£3. 23 Feb: -£33 / -£38 (lead 59).
- Other nights ±£1-4.

The twins are identical on 10-24 Jan.

| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n); same-id | Pctl / vs median | vs quality line | Wider median (n) | PL avg vs 2-BR mkt P50; mkt occ |
|---|---|---|---|---|---|---|
| 26-27 Dec (tonight) | sold (22-27 Dec) | - (0) | | | - (0) | 266.0; 78% (78%) |
| 26-28 / 27-29 Dec | sold | - (0) | | | 265.00 (4) / 252.25 (2) | |
| **29-31 Dec (Tue-Thu)** | sold (27 Dec-3 Jan) | - (0) | | | 302.50 (4) | 290.6; 79/72% |
| NYE 30 Dec-1 Jan / 31 Dec-2 Jan | sold | 467.00 (1) / 376.00 (1); same-id 0.0% / **-7.0%** (1436773605049626293) | | | 422.75 (4) / 376.00 (7) | 31 Dec 71% (68%), 1 Jan 59% (49%) |
| **1-3 Jan (Fri-Sun)** | sold | - (0) | | | 261.50 (18) | 222.3; 59/45% |
| **3-6 Jan** | **171.67** / **191.33** (173.67 / 194.67) | 177.33 (9); same-id -3.0% | **P33 / -3.2%; P67 / +7.9%** | +13.9% / +22.6% | 213.33 (47) | 158.7 / 184.3 vs 184.4; 29/28/26% (3 Jan STLY 40%) |
| 5-7 Jan | **195.50** / **215.00** | 201.75 (6); same-id 0.0% | P33 / -3.1%; P83 / +6.6% | +14.0% / +21.1% | 212.00 (39) | 182.8; 26/23% |
| 8-10 Jan (wknd) | not offered (min 3) | 202.00 (5); **same-id -7.3%** | | | 221.75 (42) | 190.1 |
| **10-13 Jan** | **168.33** / not returned (168.67) | 208.67 (9); flat | **P22 / -19.3%** | **-5.1%** | 213.33 (61) | 184.3; 18/16/16% |
| **15-18 Jan** | **179.33 / 179.33** (same) | 240.50 (6); same-id flat 245.33 | **P0 / -25.4%, tenth day at P0** | **-12.3% / -15.3%** | 225.00 (49) | 180.2; 18-24% |
| 16-19 Jan | 179.00 / 179.00 | 222.17 (6); same-id flat 208.67 | P17 / -19.4% (composition: 18518346 at 347.67 returned) | -5.2% / -8.4% | 230.33 (42) | 177.6 |
| **21-24 Jan** | **182.33 / 182.33** (191.33 / 191.33) | 222.17 (8); flat | **P12 / -17.9%** (was P25) | **-3.4% / -6.7%** (was +1.3% / -2.1%) | 227.17 (62) | 182.8; 17-20% |
| 22-24 Jan (wknd) | not offered (min 3) | 244.00 (5); flat | | | 244.00 (46) | 183.2 |
| **25-28 Jan (D+30, new)** | **212.00** / **207.00** | 184.33 (11) | **P64 / +15.0%; P55 / +12.3%** | +35.3% / +27.6% | 218.00 (65) | 174.2; 14% (STLY 6%) |
| 28-31 Jan | 215.33 / 210.33 (215.00 / 209.00) | 222.17 (8); same-id +0.9% | P50 / -3.1%; P50 / -5.3% | +14.0% / +7.6% | 216.67 (59) | 183.1; 14-17% |
| 29-31 Jan / 5-7 Feb / 12-14 Feb / 19-21 Feb | not offered (min 3-4) | 233.50 (7) / 244.00 (5) / 244.00 (5) / 246.50 (5); flat | | | | |
| **15-18 Feb (half-term)** | **213.00 / 208.33** (215.00 / 208.67) | 207.33 (8); flat | P62 / +2.7%; P50 / +0.5% | +20.9% / +14.2% | 225.00 (63) | 192.3; 18/15/10% (STLY 12%) |

**`recommend`** (lead -8 pts): **fix-listing (0%) on every priced stay.** The one exception is **"lower -7%" on 3090701 5-7 Jan** (P83). I do not support it: the same flat is on sale at P33 through 3064856 on that stay (one flat, two listings), so a cut would only undercut our own twin.

**Supported positioning (P13):**
- **3-7 Jan: hold (0%), range -3% to 0%.** Both twins are 14-23% over their lines.
- **10-14 Jan: +3.3% (DSO -8% -> -5%), range 0% to +5% (a-reyhan-2012), unchanged.** About £172.18/n = P33 / -17.5%, still 2.9% under the line. Undo only Reyhan's extra 3 points.
- **15-20 Jan: +5.3% on 3064856 (-5% -> 0%) and +4.2% on 3090701 (-5% -> -1%), range 0% to +5% (a-reyhan-1612), unchanged.** 15-18 Jan would be about £185.82/n = P33 / -22.7%, still 9.1% under the line. P0 for ten days on flat comps.
- **21-24 Jan: hold in PriceLabs (0%), range 0% to +3%.** It is now 3-7% under the line, but the cause is the Airbnb last-minute layer reaching 23 Jan, not a PriceLabs cut. The fix is a-airbnb-rules. With fix-listing and a -8 pt lead, no PriceLabs rise is supported.
- **25-28 Jan (new) and 28-31 Jan: hold (0%), range -3% to 0%.** P50-P64 and 8-35% over the line in a 14-17% market.
- **15-18 Feb: hold. t-feb-compression-2312's +5% on 15-16 Feb is not contradicted.** It would put 3090701 at about P62. The market is 18% on 15 Feb vs 12% STLY.
- **a-p13-base-0312: keep base 270.** At it, 10-13 Jan is P22 and 15-18 Jan P0.
- **Sizing (estimate):**
  - a-reyhan-1612: £54 x 0.765 x 0.30 = **£12** (P13 next_30 30%).
  - 10-14 Jan: £26 x 0.765 x 0.30 = **£6**.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6)
**Engine moves only (no save; overrides unchanged since 23 Dec 21:02:52Z):**
- **9-23 Jan: -£19-23 a night (OBA -10%, seen on 16 Jan).** Open 16-21 Jan £1,373 -> **£1,248**; 22-23 Jan £492 -> £452.
- 24-30 Jan: +£1-5. 3-7 Jan: £1,056 -> **£1,063** (+£7; the -10% DSO is still in place).
- 23 Feb: -£23 (lead 59).
- **26 Dec (tonight): still Blocked** (576, +100% min 1 DSO, last updated 18 Nov). Sixth day off Airbnb; tonight is the last night it matters (a-reyhan-0912).

| Stay | Ours today (yday) | Comp median (n); same-id | Pctl / vs median | vs line x0.85 | Wider median (n) | PL avg vs 2-BR mkt P50; mkt occ (STLY) |
|---|---|---|---|---|---|---|
| **26-27 Dec (tonight)** | **Blocked** (576, min 1) | - (0) | | | 392.50 (14) | 268.8; 58% (72%) |
| 26-28 / 27-29 Dec | 26 blocked; from 27 Dec sold | 301.50 (2) / 435.75 (2) | | | 497.75 (16) / 520.25 (18) | 270-273 |
| **29-31 Dec (Tue-Thu)** | sold (27 Dec-3 Jan) | 390.00 (1); flat | | | 585.50 (13) | 277.9; 73/72% |
| NYE 30 Dec-1 Jan / 31 Dec-2 Jan | sold | 390.00 (1) / 390.00 (1) | | | 644.00 (17) / 682.50 (17) | 31 Dec 74% (71%), 1 Jan 64% (52%) |
| **1-3 Jan (Fri-Sun)** | sold | 362.50 (1); flat | | | 373.75 (26) | 249.6; 64/47% |
| **3-6 Jan** | **217.33**, £652 (218.00) | 281.00 (9); same-id flat 281.00 | **P22 / -22.7%** (was P14 on composition) | **-9.0%** | 266.67 (59) | 218.7 vs 205.1; 34/29/24% (3 Jan STLY 25%) |
| 5-7 Jan | 231.50, strike £519 -> £463 (229.50) | 245.25 (6); same-id flat | P17 / -5.6% | +11.1% | 256.25 (44) | 204.5 vs 199.0 |
| 8-16 Jan | sold (8-16 Jan) | 244.50 (5) / 287.84 (10) / 239.50 (6) / 281.00 (9) | | | | |
| **16-19 Jan** | **206.00**, strike £700 -> £618 (222.33) | 287.84 (8); same-id flat 294.67 | **P25 / -28.4%** | **-15.8%** (was -9.1%) | 245.00 (65) | 203.7 vs 201.0; 13-19% (16 Jan STLY 13%) |
| 18-20 / 19-21 / 20-22 / 21-23 Jan | not offered (min 3) | 243.50 (5) / 245.25 (6) / 245.25 (6) / 243.50 (5); flat | | | 249-265 | |
| **21-24 Jan** (all 3 nights inside 28 days now) | **220.33**, £661 (247.00) | 255.67 (8); same-id -2.0% | **P25 / -13.8%** (was P62) | +1.4% | 266.67 (66) | 222.3 vs 210.4; 16-17% |
| 22-24 Jan (wknd) | not offered (min 3) | 243.50 (7); flat | | | 261.50 (39) | |
| **25-28 Jan (D+30, new)** | **233.33**, strike £815 -> £700 | 229.00 (9) | **P56 / +1.9%** | +19.9% | 245.33 (71) | 203.7 vs 209.6; 12% (10%) |
| 28-31 Jan | 258.67 (255.33) | 241.67 (9); same-id -0.6% | P56 / +7.0% | +25.9% | 261.33 (63) | 231.7 vs 214.2; 11-13% |
| **29-31 Jan (wknd)** | **288.00** (285.50) | 245.25 (6); flat | **P83 / +17.4%** | +38.2% | 287.25 (32) | |
| 5-7 Feb | sold (31 Jan-7 Feb) | 303.50 (5); flat | | | 300.00 (35) | |
| 12-14 Feb / **15-18 Feb (half-term)** / 19-21 Feb | not offered (min 4) | 251.00 (5) / **281.00 (11)**, same-id flat 261.67 / 303.50 (5) | | | 303.50 / 275.00 (73) / 319.25 | 15 Feb 6.9% (STLY 12.5%) |

**`recommend`** (lead +22 pts, tool quality +0.118): **"raise +21.8%"** on every priced stay below P75, and "raise +5%" on 29-31 Jan (P83). I keep the x0.85 line (a-p20-conversion).

**Supported positioning (a-p20-dec-0212; against Reyhan's 23 Dec saves, confirm or revert under a-reyhan-2312):**
- **3-7 Jan: +11.1% (DSO -10% -> 0%), range +5.6% to +11.1%, unchanged.** £1,063 -> about £1,181. 3-6 Jan would be about £235.87/n = P33 / -16.1%, still 1.2% under the line. Same-id comps are flat and the 3 Jan market is 34% vs 25% STLY.
- **16-21 Jan: at least +8.7% (DSO -8% -> 0%), range +8.7% to +20.8% (also offsetting the new OBA -10%). Strengthened.**
  - DSO 0%: £1,248 -> about £1,357; 16-19 Jan about £219.35/n = P25 / -23.8%, 10.3% under the line.
  - With the OBA offset as well (about £1,507): 16-19 Jan about £238.17/n = P38 / -17.3%, still 2.7% under the line.
  - The OBA is a listing customization. Either a DSO of about +11% on 16-23 Jan or a change to the OBA setting would offset it. That choice is Corentin's: it is a PriceLabs discount the comps reject (top-5 item 5). I have changed nothing.
- **22-23 Jan: -8% -> 0% (was -4%), range -4% to 0%.** OBA took another 10% off these two nights. At 0% on 21-23 Jan, 21-24 Jan would be about £234.88/n = P50 / -8.1%, +8.1% over the line.
- **24-27 Jan: -8% -> -4%, range -8% to 0%, unchanged.** No OBA here. 25-28 Jan at -8% is P56 / +1.9%; at 0% it would be P56 / +8.8%, so half is clearly unsupported and the rest rests on our +22 pt lead.
- **28-30 Jan: hold (0%), range 0% to +5%.** P56-P83 and 26-38% over the line.
- **February: no call** (min 4, t-p20-minstay-2711; half-term 15-18 Feb not offered, comp median 281.00 (n 11), same-id flat).
- **Sizing (estimate; next_30 57%, next_60 40%):**
  - Core: (£118 + £109 + £39) x 0.765 x 0.57 + £35 x 0.900 x 0.40 = **£129** (yesterday £130).
  - The OBA offset on 16-23 Jan adds about £205 list x 0.765 x 0.57 = **£89**, for an upper bound of **£218**.

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). No logged save 25-26 Dec, so the 26 Dec 00:11:44Z push had no save behind it.
- PriceLabs only (Nearby Listings, 1-BR daily bands, n 210):

| Date | Price today (yday) | 1-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 27 Dec | 125 (128) | 164.9 / 200.0 (257.8 / 302.2) | below P25 | -38% | 54% (71%) |
| 31 Dec | 159 (161) | 176.2 / 216.4 (269.5 / 346.0) | below P25 | -27% | 73% (70%) |
| 1 Jan | 150 (155) | 167.2 / 197.7 (239.1 / 303.8) | below P25 | -24% | 64% (54%) |
| 8 Jan | 123 (126) | 136.7 / 171.1 (210.6 / 250.3) | below P25 | -28% | 19% (37%) |
| 10 Jan | 121 (133) | 127.5 / 167.2 (209.4 / 248.1) | below P25 | -28% | 18% (32%) |
| 15 Jan | 144 (144) | 135.7 / 169.9 (209.4 / 251.3) | P25-P50 | -15% | 20% (37%) |
| 22 Jan | 151 (151) | 135.2 / 173.4 (209.4 / 250.3) | P25-P50 | -13% | 23% (26%) |
| 25 Jan (D+30) | 141 (154) | 124.2 / 163.3 (200.0 / 247.7) | P25-P50 | -14% | 19% (23%) |
| 5 Feb | 168 (168) | 139.5 / 169.1 (210.9 / 258.2) | P25-P50 | -1% | 22% (18%) |
| 12 Feb | 170 (170) | 144.5 / 175.0 (217.2 / 258.6) | P25-P50 | -3% | 22% (17%) |
| 16 Feb (half-term) | 161 (161) | 137.7 / 173.8 (222.7 / 256.7) | P25-P50 | -7% | 19% (18%) |
| 19 Feb | 171 (171) | 149.2 / 178.9 (227.4 / 263.0) | P25-P50 | -4% | 19% (15%) |

- Engine moves: 25 Jan -£13 and 10 Jan -£12; other nights ±£1-7.
- **Supported: none (0%), because of the intentional block.**

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). Pushed 26 Dec 05:29:02Z (brief). Channex is outside my listing filter; the account and group logs show 0 entries.
- 3-BR daily bands (n 28): **below P25 on 11 of 12 dates** (P25-P50 on 12 Feb):

| Date | Price today (yday) | 3-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
|---|---|---|---|---|---|
| 27 Dec | 241 (243) | 454.7 / 588.3 (836.0 / 888.3) | below P25 | -59% | 84% (75%) |
| 31 Dec | 334 (345) | 386.7 / 616.4 (800.0 / 1021.6) | below P25 | -46% | 72% (77%) |
| 1 Jan | 326 (339) | 385.2 / 496.1 (636.7 / 838.2) | below P25 | -34% | 60% (43%) |
| 8 Jan | 231 (238) | 331.3 / 347.3 (389.7 / 443.0) | below P25 | -33% | 19% (23%) |
| 10 Jan | 218 (242) | 268.2 / 318.8 (358.8 / 446.5) | below P25 | -32% | 12% (15%) |
| 15 Jan | 279 (280) | 320.3 / 343.8 (406.3 / 455.0) | below P25 | -19% | 24% (23%) |
| 22 Jan | 289 (288) | 312.9 / 338.7 (396.9 / 471.5) | below P25 | -15% | 27% (21%) |
| 25 Jan (D+30) | 255 (263) | 277.4 / 310.2 (372.3 / 458.2) | below P25 | -18% | 12% (7%) |
| 5 Feb | 315 (316) | 337.9 / 375.8 (463.3 / 532.8) | below P25 | -16% | 27% (6%) |
| 12 Feb | 347 (345) | 339.9 / 378.1 (450.4 / 562.8) | P25-P50 | -8% | 22% (13%) |
| 16 Feb (half-term) | 277 (275) | 316.4 / 347.7 (414.9 / 533.9) | below P25 | -20% | 0% (0%) |
| 19 Feb | 319 (317) | 339.9 / 378.1 (464.1 / 553.5) | below P25 | -16% | 15% (7%) |

- **Supported: none (0%), because of the intentional block.** n = 28, so the bands are indicative only.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
These are not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**, and no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-26)
- **Platform:** Airbnb. **Check date:** 2026-12-26 (per-stay times in the last row and in the `source` column of comps.csv). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** A blank cell means the listing was not returned for that stay (booked, min stay, or not offered).
- For our rows, "P__, ±%" is our percentile and our gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 26 Dec-27 Dec | 26 Dec-28 Dec | 27 Dec-29 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  |  |  | 347.67 |  |  | 347.67 |  | 347.67 | 347.67 |  |  |  |  | 347.67 |  | 347.67 | 347.67 |  |  |  | 347.67 |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  |  |  |  |  |  |  | 198.67 | 207.0 | 207.0 | 235.67 | 244.0 | 235.67 | 235.67 | 244.0 | 244.0 | 244.0 | 244.0 | 235.67 | 244.0 | 235.67 | 235.67 | 244.0 | 244.0 | 244.0 | 235.67 | 244.0 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.87 (15) | no | Free parking; garden; free cancellation |  |  |  |  | 467.0 | 376.0 |  | 169.67 |  |  | 169.67 |  | 183.0 | 176.33 |  |  |  |  |  |  | 169.67 |  |  |  |  | 169.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4 (12) | no | Private back garden; rating 4.0 |  |  |  |  |  |  |  | 177.33 | 201.5 | 200.0 | 174.33 | 207.5 | 180.33 |  | 201.5 | 203.5 | 205.0 | 208.5 | 184.67 | 212.0 | 184.0 |  | 215.0 | 227.0 | 239.5 | 206.0 | 246.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 2 bath |  |  |  |  |  |  |  | 185.33 | 194.0 |  | 164.67 |  |  |  | 202.0 | 203.5 | 205.5 |  | 201.0 |  | 184.33 | 202.0 |  |  |  | 200.0 |  |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  |  |  |  | 141.67 |  |  |  |  |  |  |  |  |  |  |  |  | 135.67 | 154.67 | 175.0 |  |  |  |  |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  |  |  |  | 177.0 | 202.0 | 202.0 | 208.67 | 233.5 |  | 208.67 |  |  | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 | 208.67 | 233.5 | 233.5 | 233.5 | 208.67 | 233.5 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  |  |  |  | 411.0 | 459.0 | 477.0 | 444.67 | 477.0 | 456.67 | 450.67 | 459.0 | 459.0 | 459.0 | 468.0 | 456.67 | 477.0 | 419.33 | 430.33 | 450.0 | 450.0 | 450.0 | 419.33 | 450.0 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.46 (52) | no | 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  |  |  | 245.33 |  | 245.33 | 203.67 |  |  |  |  | 136.33 |  | 125.33 |  |  |  |  | 162.67 |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 | 254.33 | 254.33 | 269.0 | 269.0 | 269.0 |  | 269.0 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.76 (17) | no | Paid parking; garden |  |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 141.67 | 161.67 | 182.5 |  |  |  |  |
| **Comp median (n)** | | | | | | - (0) | - (0) | - (0) | - (0) | **467.00** (1) | **376.00** (1) | - (0) | **177.33** (9) | **201.75** (6) | **202.00** (5) | **208.67** (9) | **238.75** (4) | **240.50** (6) | **222.17** (6) | **244.00** (5) | **244.00** (5) | **238.75** (6) | **244.00** (5) | **222.17** (8) | **244.00** (5) | **184.33** (11) | **222.17** (8) | **233.50** (7) | **244.00** (5) | **244.00** (5) | **207.33** (8) | **246.50** (5) |
| Wider 2-bed sample median (n) | | | | | | - (0) | 265.00 (4) | 252.25 (2) | 302.50 (4) | 422.75 (4) | 376.00 (7) | 261.50 (18) | 213.33 (47) | 212.00 (39) | 221.75 (42) | 213.33 (61) | 240.00 (39) | 225.00 (49) | 230.33 (42) | 229.00 (43) | 244.00 (41) | 241.25 (44) | 244.00 (43) | 227.17 (62) | 244.00 (46) | 218.00 (65) | 216.67 (59) | 239.25 (50) | 253.00 (41) | 253.00 (41) | 225.00 (63) | 245.25 (40) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.46 (13)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **191.33** P67, +7.9% [£574 total, originally £648] | **215.00** P83, +6.6% [£430 total, originally £479] | not returned | not returned | not returned | **179.33** P0, -25.4% [£538 total, originally £606] | **179.00** P17, -19.4% | not returned | not returned | not returned | not returned | **182.33** P12, -17.9% [£547 total, originally £617] | not returned | **207.00** P55, +12.3% | **210.33** P50, -5.3% | not returned | not returned | not returned | **208.33** P50, +0.5% | not returned |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **171.67** P33, -3.2% | **195.50** P33, -3.1% | not returned | **168.33** P22, -19.3% [£505 total, originally £568] | not returned | **179.33** P0, -25.4% | **179.00** P17, -19.4% [£537 total, originally £605] | not returned | not returned | not returned | not returned | **182.33** P12, -17.9% | not returned | **212.00** P64, +15.0% | **215.33** P50, -3.1% | not returned | not returned | not returned | **213.00** P62, +2.7% | not returned |
| Check time (UTC, 26 Dec) | | | | | | 06:57:23Z-06:57:23Z | 06:57:23Z-06:57:23Z | 06:57:23Z-06:57:23Z | 06:57:22Z-06:57:22Z | 06:57:23Z-06:57:23Z | 06:57:24Z-06:57:24Z | 06:57:24Z-06:57:24Z | 06:57:23Z-06:57:27Z | 06:57:24Z-06:57:27Z | 06:57:25Z-06:57:27Z | 06:57:25Z-06:57:30Z | 06:57:27Z-06:57:30Z | 06:57:28Z-06:57:32Z | 06:57:28Z-06:57:32Z | 06:57:31Z-06:57:35Z | 06:57:31Z-06:57:33Z | 06:57:33Z-06:57:36Z | 06:57:33Z-06:57:36Z | 06:57:34Z-06:57:38Z | 06:57:36Z-06:57:39Z | 06:57:37Z-06:57:42Z | 06:57:37Z-06:57:41Z | 06:57:39Z-06:57:41Z | 06:57:40Z-06:57:42Z | 06:57:42Z-06:57:45Z | 06:57:42Z-06:57:46Z | 06:57:43Z-06:57:45Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 26 Dec-27 Dec | 26 Dec-28 Dec | 27 Dec-29 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  |  |  |  | 281.0 |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  | 281.0 |  |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | no | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec (held) |  | 213.0 |  |  |  |  |  |  | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 243.5 | 243.5 | 243.5 | 243.5 |  | 243.5 | 227.67 | 227.67 | 243.5 |  |  | 227.67 |  |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  |  |  |  |  | 294.67 | 304.5 |  | 294.67 | 304.5 | 294.67 | 294.67 |  | 304.5 | 304.5 | 304.5 | 294.67 | 304.5 | 294.67 |  |  | 359.5 |  | 349.67 | 359.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  |  |  |  |  | 276.33 |  |  | 319.33 |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 303.0 |  |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  |  | 382.67 |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  | 382.67 |  |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  |  |  |  |  |  |  | 247.0 | 247.0 | 227.0 |  |  |  | 247.0 | 247.0 | 247.0 |  | 227.0 | 247.0 | 227.0 | 227.0 | 247.0 | 303.5 | 303.5 | 261.67 | 303.5 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 333.33 |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  | 333.33 |  |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | no | Lift/paid parking/balcony |  |  | 481.5 |  |  |  |  | 200.33 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 202.0 |  |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | yes | Lift/Thames view; Superhost; free cancellation |  |  |  |  |  |  |  |  |  | 188.0 |  | 188.0 | 174.67 | 174.67 |  | 188.0 |  | 188.5 | 178.0 | 193.0 | 169.67 | 172.67 | 189.0 |  | 197.5 | 169.0 | 197.5 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.28 | 5 | 4.57 (77) | no | Parking (title); kept since 23 Dec |  |  |  |  |  |  |  | 212.33 | 216.5 | 244.5 | 203.33 | 222.5 | 210.33 | 202.33 | 198.0 | 198.0 | 198.0 | 210.5 | 210.33 | 222.5 | 222.0 | 241.67 | 255.5 | 251.0 | 251.0 |  |  |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 390.0 | 390.0 | 390.0 | 390.0 | 390.0 | 362.5 | 298.33 | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 | 306.67 | 310.0 | 310.0 | 310.0 | 322.5 |  | 335.0 |  | 306.67 | 335.0 | 335.0 | 335.0 | 290.0 | 335.0 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking |  |  |  |  |  |  |  | 229.0 | 231.5 |  | 229.0 | 235.5 | 233.0 |  | 235.5 |  | 235.5 |  | 230.33 | 231.5 | 229.0 | 229.0 | 231.5 | 231.5 | 231.5 | 229.0 | 231.5 |
| **Comp median (n)** | | | | | | - (0) | **301.50** (2) | **435.75** (2) | **390.00** (1) | **390.00** (1) | **390.00** (1) | **362.50** (1) | **281.00** (9) | **245.25** (6) | **244.50** (5) | **287.84** (10) | **239.50** (6) | **281.00** (9) | **287.84** (8) | **243.50** (5) | **245.25** (6) | **245.25** (6) | **243.50** (5) | **255.67** (8) | **243.50** (7) | **229.00** (9) | **241.67** (9) | **245.25** (6) | **303.50** (5) | **251.00** (5) | **281.00** (11) | **303.50** (5) |
| Wider 2-bed sample median (n) | | | | | | 392.50 (14) | 497.75 (16) | 520.25 (18) | 585.50 (13) | 644.00 (17) | 682.50 (17) | 373.75 (26) | 266.67 (59) | 256.25 (44) | 262.00 (46) | 241.67 (71) | 260.00 (43) | 241.67 (69) | 245.00 (65) | 249.25 (44) | 253.25 (44) | 259.50 (43) | 265.25 (40) | 266.67 (66) | 261.50 (39) | 245.33 (71) | 261.33 (63) | 287.25 (32) | 300.00 (35) | 303.50 (35) | 275.00 (73) | 319.25 (32) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (6)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **217.33** P22, -22.7% | **231.50** P17, -5.6% [£463 total, originally £519] | not returned | not returned | not returned | not returned | **206.00** P25, -28.4% [£618 total, originally £700] | not returned | not returned | not returned | not returned | **220.33** P25, -13.8% | not returned | **233.33** P56, +1.9% [£700 total, originally £815] | **258.67** P56, +7.0% | **288.00** P83, +17.4% | not returned | not returned | not returned | not returned |
| Check time (UTC, 26 Dec) | | | | | | 06:57:43Z-06:57:44Z | 06:57:45Z-06:57:45Z | 06:57:45Z-06:57:46Z | 06:57:46Z-06:57:47Z | 06:57:46Z-06:57:47Z | 06:57:47Z-06:57:48Z | 06:57:47Z-06:57:48Z | 06:57:47Z-06:57:51Z | 06:57:48Z-06:57:51Z | 06:57:48Z-06:57:51Z | 06:57:49Z-06:57:54Z | 06:57:52Z-06:57:54Z | 06:57:52Z-06:57:56Z | 06:57:53Z-06:57:57Z | 06:57:55Z-06:57:57Z | 06:57:55Z-06:57:58Z | 06:57:57Z-06:57:59Z | 06:57:57Z-06:58:00Z | 06:57:58Z-06:58:02Z | 06:57:58Z-06:58:01Z | 06:58:00Z-06:58:04Z | 06:58:01Z-06:58:05Z | 06:58:01Z-06:58:04Z | 06:58:03Z-06:58:05Z | 06:58:04Z-06:58:07Z | 06:58:04Z-06:58:09Z | 06:58:06Z-06:58:07Z |

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **P20 OBA:** -10% is seen on 16 Jan only. That 9-23 Jan carries the same -10%, and that OBA was about 0% yesterday, are **inferences** from the uniform -9% move and from 262 x 0.92 = 241 vs 239. PriceLabs gives no occupancy basis for OBA.
3. **P13 3090701, 3 Jan:** the reason pull shows 178, refreshed 26 Dec 06:58:59Z, vs 185 pushed. That refresh is newer than the last push in the brief. Whether it has been pushed is for the PriceLabs auditor; I did not read `get_listing_data`.
4. **P20 26 Dec:** who set the block and whether it is intended are NOT CHECKED (a-reyhan-0912). There is no like-for-like comp tonight.
5. **Thin like-for-like sets:**
   - n = 0: P13 26-27, 26-28, 27-29 and 29-31 Dec and 1-3 Jan; P20 26-27 Dec.
   - n = 1-2: P13 both NYE stays; P20 26-28 and 27-29 Dec, 29-31 Dec, both NYE stays and 1-3 Jan.
   - n = 4-5: several January and February weekends (see the tables).
6. **Inferred, not seen:** the Airbnb layer (0.765 inside 28 days, 0.900 beyond) and the £150 cleaning come from exact fits (24 of 24 cards). The Smoobu Airbnb rules and the Airbnb breakdowns are NOT CHECKED (a-airbnb-rules).
7. **"Not returned = booked" is weak.** 20 kept-comp id-stays from yesterday were not returned today, and the cause of the twin rotation is NOT CHECKED. Same-id medians are given alongside every full median.
8. **Supported-move figures are estimates** from the card model, with the DSO change applied to every night of the stay. The P13 10-20 Jan DSO percentages are carried from earlier pulls; P13 overrides were not re-pulled today (no save logged).
9. **Review texts NOT READ** (P20's sixth review; P13). 3090701's Airbnb mapping is still "likely".
10. **Coverage:** P02 and P03 are PriceLabs only. P16, P18 and P19 have no data (second account). P02, P03 and P10 have no sellable nights.
