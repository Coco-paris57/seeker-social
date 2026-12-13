# Market & demand calendar: run D = 2026-12-13 (window 13 Dec 2026 – 12 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07, P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. P03 (Bayswater, intentional block; all nights `available=False`), P06 (policy block, but selling) and P12 (policy handback after 13 Dec, but open and re-priced) are **numbers only**; no opportunity is counted for them.
- **PriceLabs calls today** (read-only, strictly one per message, 07:06–07:15Z; no write, sync or refresh tool):
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3064196 (P11), 3064856 (P13), 2699998 (P12), 3593000 (N1), 3588993 (Scott Ellis), 3166592 (P05), 3562176 (P04), 3547481 (P20), 3288517 (P06), 3320302 (P01) and **new today: P03 Bayswater (channex `518457d0…`)**. Each: listing_id matches, `all_operations_ok=true`, source NL, 540 stay dates from 16 Jun 2026. Saved as `scratchpad/m13/neigh_<id>.json` (P03 as `neigh_P03.json`).
  - `get_user_logs` (listing, 11–13 Dec): **14 entries, all Reyhan.** 5 are the 11 Dec NYE edits already reported; **9 are new, 13 Dec 01:31:36–01:44:02Z** (§3f).
  - `get_listing_prices reason=true`: P04 4 Jan; P13 twin 3090701 4 Jan; P05 4 Jan and 21 Jan; P12 27 Dec.
- **`market.csv`:** `data/snapshots/2026-12-13/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 12 Dec (first 245 lines md5 = 12 Dec file, `a69fb69e…`) and appended **12 rows** (the same 9 compsets + N1 1 BR / 2 BR + **P03 3 BR**, new) → **257 lines** (`scratchpad/m13/wmarket13.py`).
- **Prices:** `prices.csv` 13 Dec, column `pricelabs_price`, covers **14 Dec – 10 Feb**. "yday" = the 12 Dec `prices.csv`. After 10 Feb the figure is PriceLabs `final_price` from neighbourhood data (labelled).
- **Refresh times** (`last_refreshed_at`, raw price files): P11 00:46Z; P05 01:32Z; P06 01:32Z; P20 01:33Z; P04 01:36Z; 13 EW 01:44:45Z (41 s after Reyhan's last 16 Dec edit); **P12, P13 + twin 06:45:20–06:45:28Z** (first since 11 Dec 07:50Z); **Scott Ellis and 19 EW 12 Dec 08:01Z** (not refreshed tonight). Scott Ellis/19 EW moves vs yesterday's file come from that 12 Dec 08:01Z refresh, which ran after yesterday's pull.
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). **[pull]** = occupancy change vs the 12 Dec pull. Compression ≥ +5, soft ≤ −2.
- **est. matched** = mixed daily P50 × (bedroom summary P50 ÷ mean mixed P50 13 Dec – 3 Jan) (`fac10.py`): P04 1.02, P13 0.85, P11 1.05, P05 1.14, P20 1.11, P12 0.91, Scott Ellis 0.94, P06 0.97, P01 1.10, N1 1 BR 0.88, **P03 3 BR 1.69 (n = 28; weak)**. **These are estimates.**
- **Fortnight method unchanged** (`analyse13.py` = `analyse11.py` with the cut-off moved to 14 Dec, the first date in today's `prices.csv`; `cmp13.py`). Output `scratchpad/m13/out13.txt`. Other runs: `gen.py` → `gen13.txt`, `ew10.py`, `steps.py`, `sums.py`, `q3.py`, `d13.py`.

## 1. Submarket table
Prices are P25 / **P50 / P75** (n) from the 13 Dec `market.csv` rows (`p25`–`p75`, PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ is `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 13 Dec `market_occupancy_next_30/60`). Our occ is `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (12 Dec) | P25 / **P50 / P75** £ (n) | P50 12 Dec | Our occ 30/60 (12 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 46 / 33% (47 / 33) | 140 / **173 / 211** (186) | 173 | 13 EW 37 / 18% (30 / 15); 19 EW 33 / 17% (37 / 18) |
| Camden | P11 | 2 | 42 / 29% (unch.) | 234 / **295 / 327** (176) | 296 | 43 / 22% (47 / 23) |
| Shepherd's Bush | P13 | 2 | 40 / 27% (43 / 28) | 186 / **217 / 261** (112) | 217 | 40 / 20% (47 / 23) |
| St John's Wood | P05 | 4 | 46 / 33% (47 / 33) | 446 / **568 / 688** (95) | 571 | 60 / 60% (67 / 60) |
| NW8 | 3588993 Scott Ellis | 3 | 42 / 27% (44 / 28) | 309 / **376 / 480** (145) | 379 | 70 / 57% (70 / 58) |
| Barking | P04 | 2 | 25 / 16% (26 / 16) | 142 / **172 / 213** (91) | 173 | 50 / 25% (53 / 27) |
| Canary Wharf | P20 | 2 | 34 / 23% (36 / 24) | 210 / **251 / 312** (148) | 253 | 50 / 37% (53 / 38) |
| Canary Wharf (handback) | P01 | 2 | 35 / 23% (36 / 24) | 214 / **262 / 320** (145) | 262 | 100%* |
| Mile End (numbers only) | P12 | 2 | 37 / 26% (39 / 27) | 161 / **204 / 245** (119) | 206 | 37 / 18% (43 / 22) |
| Marylebone (numbers only) | P06 | 2 | 43 / 30% (45 / 31) | 324 / **417 / 527** (217) | 416 | 77 / 88%* |
| Bayswater (numbers only; new row) | P03 | 3 | 50 / 36% | 358 / **463 / 532** (28) | – | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 38 / 27% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 44/31, 26/18, 46/32, 36/23, 32/20 | no row | – | 100%* |

\* Handback or block. P15–P19 are not in PriceLabs.

**Market overnight:** bedroom P50s flat to slightly down (−£3 to +£1: P05 −3, P11 −1, P04 −1, P20 −2, P12 −2, Scott Ellis −3, P06 +1, others 0). Market occ 30 fell 0 to −3 points (window roll: the busy 12–13 Dec nights left the 30-day window). **No submarket moved enough to explain any of tonight's price changes** (§3).

### Demand by submarket and period (13 Dec pull)
Mean market occ, (mean Δ vs STLY), mean mixed P50, [occ change vs the 12 Dec pull]. `q3.py`. The first period now starts 13 Dec (yesterday 12 Dec).

| Submarket (ref) | 13–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 56.1% (+4.3), £189 [+0.9] | 57.6% (−2.3), £212 [+0.4] | 24.9% (−1.1), £170 [+0.9] | 14.8% (**−7.1**), £177 [+0.4] | 11.0% (−5.7), £195 [−0.1] |
| Camden (P11) | 45.5% (−2.0), £255 [**+1.8**] | 58.5% (−2.9), £329 [+0.9] | 20.4% (+3.1), £197 [+0.3] | 16.3% (+6.8), £221 [+0.1] | 16.3% (+13.1), £240 [+0.8] |
| Shepherd's Bush (P13) | 50.4% (−2.4), £235 [**+1.7**] | **64.6% (+5.6)**, £292 [+0.2] | 16.0% (+0.9), £202 [−0.1] | 10.7% (+3.1), £209 [+0.1] | 11.2% (+8.2), £215 [+0.5] |
| St John's Wood 3–5 BR (P05) | 51.2% (−0.5), £462 [+0.1] | 65.0% (−0.4), £583 [−0.4] | 24.5% (**+6.2**), £341 [+0.2] | 17.1% (+5.7), £359 [0.0] | 13.4% (+8.9), £386 [−0.4] |
| NW8 2–4 BR (Scott Ellis) | 47.5% (+3.0), £370 [+0.5] | 63.1% (+0.6), £460 [+1.4] | 19.9% (+4.9), £281 [+0.7] | 13.3% (+3.5), £291 [+0.1] | 9.4% (+5.9), £316 [0.0] |
| Barking (P04) | 33.6% (**+6.4**), £165 [**+2.0**] | 45.4% (**+9.0**), £175 [+0.4] | 8.3% (+1.9), £153 [+0.3] | 5.7% (+1.5), £160 [+0.3] | 3.4% (+1.9), £160 [+0.5] |
| Canary Wharf (P20) | 41.1% (**−9.1**), £217 [+0.7] | 50.0% (+0.8), £243 [−0.3] | 15.6% (+3.8), £190 [+0.5] | 8.4% (+2.3), £205 [+0.2] | 4.6% (−2.5), £211 [0.0] |
| Canary Wharf (P01 compset) | 42.0% (−9.3), £228 [+0.8] | 50.9% (−0.3), £256 [−0.6] | 15.4% (+3.4), £201 [+0.1] | 8.3% (+1.5), £217 [−0.1] | 4.6% (−4.5), £220 [0.0] |
| Mile End (P12) | 36.8% (**−10.6**), £215 [+1.5] | 40.9% (**−24.1**), £243 [+0.5] | 15.7% (−6.9), £186 [+0.1] | 11.5% (−0.9), £194 [−0.1] | 8.3% (−0.2), £206 [−1.2] |
| Marylebone (P06) | 51.3% (+0.6), £407 [+0.8] | 58.8% (−2.8), £481 [+0.6] | 20.3% (+1.8), £311 [+0.2] | 12.7% (+1.8), £332 [0.0] | 10.6% (+6.1), £353 [+0.2] |
| Bayswater mixed 0–5 BR (P03, new) | 13 Dec–3 Jan mean P50 £275 | 27 Dec: occ 63.5% (−4.6) | – | – | – |

**Change vs yesterday:** every submarket and period moved **−1.2 to +2.0 points** against the 12 Dec pull, so the market is close to unchanged. The moves are small and mostly firming in the near term: Barking +2.0, Camden +1.8, Shepherd's Bush +1.7 and Mile End +1.5 for 13–24 Dec, NW8 +1.4 for Christmas–NYE. Mile End March −1.2 is the only softening above 1 point. The pattern is unchanged: Barking and Shepherd's Bush lead Christmas, St John's Wood/NW8/Canary Wharf lead January, Mile End is weakest (Christmas–NYE Δ −24.1).

## 2. 27 Dec has stepped. Where each sits vs market percentiles; 28 Dec and 13 Jan forecasts (estimates)
**Market on 27 Dec vs the 12 Dec pull:** occupancy +1.1 (N1), Mile End/Bayswater small; P50 unchanged on every compset (N1 206 = 206; Mile End 235; NW8 467). **The cuts come from the engine, not the market.** P12 `reason` 27 Dec (refreshed 06:45:28Z): base 299, seasonality −13%, demand **+11%** → 290, **OBA −15%** → 246, DSO +5% → **259**. Yesterday's 307 ≈ 290 × 1.05 with OBA ≈ 0% (back-calculated, an inference). 27 Dec is 14 days out, so this is the 0–15-day OBA band.

| Ref | 27 Dec now (yday) | Status | P25 / **P50** / P75 / P90 (mixed) | est. matched P50 | Where now | Yesterday's forecast |
|---|---|---|---|---|---|---|
| P12 (numbers only) | **259** (307) | open, min 2 | 198 / **235** / 290 / 375 | 214 | +£24 over P50, −£31 under P75; Mile End Δ −33.8 | ≈ £278: **came in £19 lower** (the rest of P12 December was also cut, §3d) |
| 13 EW | **228** (254) | open, min 2 | 165 / **206** / 248 / 316 | 181 | +£22 over P50, −£20 under P75; N1 Δ −7.7 | ≈ £226 ✓ (+£2) |
| P03 (numbers only; intentional block, `available=False`) | **417** (463) | unavailable | 248 / **317** / 406 / 507 (0–5 BR) | ≈ 535 (3 BR, n = 28) | over mixed P75 (+£11) but ≈ £118 under the est. 3 BR P50; Bayswater Δ −4.6 | not forecast yesterday |

- Also on 27 Dec: Scott Ellis (Booked) 616 → 573; P06 (Booked check-in) 509 → 419; P13 twin (Booked) 256 → 206. Booked nights have no revenue effect.
- **13 EW 27 and 28 Dec moved together (both ×0.898) at the 01:44Z refresh.** That refresh came seconds after Reyhan's 16 Dec edits and 13 EW's own occupancy changed (15 Dec Blocked, 17–19 Dec Booked). So the 0–15-day step looks already applied to 28 Dec on 13 EW (inference).

**28 Dec (enters the 15-day band at the next refresh).** Open on 28 Dec: **only 13 EW** (263, min 6). P12 (Booked check-in 274), P04, P05, P06, P11, P20, Scott Ellis, 19 EW and the P13 twin are Booked; 3064856 is twin-blocked. P03 is unavailable at 524 (yday 547).
- **13 EW: estimate ≈ £263 (no further step) to ≈ £236 (if the band steps again, ×0.898).** Market 169 / **212** / 271 / 335 (Δ +1.2), so it sits between P50 and P75 either way.

**13 Jan (30 days out at the next refresh).** Estimate = today's price × the step each listing showed on 12 Jan today. Yesterday's 12 Jan forecasts: P12 ≈ 206 → **206 ✓**; P11 ≈ 160 → **163**; 13 EW ≈ 185 → **183**; P20 flat → **204 ✓**; **P04 ≈ 163 → 145 (missed: the new OBA −10%, §3d)**; 19 EW not refreshed (174); P13 3064856 162, twin 170.

| Ref | 13 Jan now | 12 Jan step today | Forecast (estimate) | Market P25 / **P50** / P75 | Read |
|---|---|---|---|---|---|
| P12 (numbers only) | 202 | ×1.056 | ≈ £213 | 150 / **179** / 236 | over P50 |
| P11 | 161 | ×1.072 | ≈ £173 | 158 / **189** / 243 | still ≈ £16 under P50 |
| P04 | 140 | ×1.051 | ≈ £147 | 120 / **151** / 190 | ≈ at P50 (EAG Expo night, §4) |
| 13 EW | 178 | ×1.058 | ≈ £188 | 128 / **168** / 208 | ≈ £20 over P50 |
| 19 EW | 178 | not refreshed | ≈ £178–188 | as 13 EW | – |
| P13 3064856 / twin | 174 / 165 | ×0.931 / ×1.012 | ≈ £162 / ≈ £167 | 161 / **201** / 247 | both stay under P50 |
| P20 | 213 | ×0.995 | ≈ £212 | 152 / **182** / 252 | over P50 |

**Caveat:** Scott Ellis and 19 EW were not refreshed tonight. If a listing is not refreshed, its step does not land.

## 3. Existing units

### 3a. P11 Camden darts (14–18 Dec, starts tomorrow): +£11 to £957, still under the Camden P50 on 5 of 5
- **Market:** Camden 14–18 Dec pull **+3.8 / +3.1 / +3.1 / +2.7 / +0.9** (firming again). P50 −£1 to −£6. Δ STLY −5.4 to −0.6.
- **Ours:** 175 / 178 / 184 / 194 / 226 = **£957** (yday £946, **+£11**). P11 was refreshed at 00:46Z. There is no user log entry for P11.

| Nights (open) | Ours today (yday) | Mixed P25 / **P50** / P75; est. 2 BR (×1.05) | Read |
|---|---|---|---|
| **Darts R1 14–18 Dec** | **£957** (£946) | 930 / **1,184** / 1,479; ≈ 1,243 | **−£227 vs P50** (yday −£254). 5 of 5 under P50. **Now over P25 on 5 of 5** (yesterday 3 under P25) |
| 23–25 Dec (darts only 23 Dec; no play 24–26 Dec per the PDC schedule) | 224 / 214 / 237 = £675 | P50 271 / 279 / 289 = £839 | 3 of 3 under P50 |
| 3 Jan (darts final) | 155 (156) | 172 / **210** / 269 | −£55 vs P50; **under P25** (−£17) |

`policy.json` `price_changes` (21 Oct): "P11 Camden darts nights 13-17 Dec raised (Corentin); average above £300/night". **14–17 Dec now averages £182.75** (£731 for 4 nights; yesterday £179.50). This stays a confirm-or-revert item for Corentin. The first darts night is tomorrow.

### 3b. Scott Ellis NW8 NYE (Reyhan's +20%/+30%, min 4): over P90 on 3 of 3, unchanged in substance
The DSOs are unchanged (`get_user_logs`: only the 11 Dec 22:43Z entries). The listing was refreshed 12 Dec 08:01Z, after yesterday's pull, and has not been refreshed since.

| Scott Ellis open nights | Ours today (yday) | Mixed P25 / **P50** / P75 / P90 | est. 3 BR (×0.94) | Δ STLY / pull | Where now |
|---|---|---|---|---|---|
| 17–20 Dec (4 n) | 424 / 452 / 505 / 438 = **£1,819** (£1,802) | 1,176 / **1,527** / 1,966 / 2,812 | 1,435 | +1.9 to +8.7 / −0.1 to +0.5 | between P50 and P75 (+£292 over P50); 19 Dec over P75 |
| **29–31 Dec (3 n, min 4)** | **900 / 867 / 939 = £2,706** (£2,691) | 1,056 / **1,441** / 1,796 / 2,395 | 1,355 | −3.1 / −4.9 / +5.3; pull +2.4 / +0.4 / +0.4 | **over P90 on 3 of 3**; **1.88× P50**, +£910 over P75 |
| 1–2 Jan (min 2) | 689 / 541 = £1,230 (£1,201) | 576 / **767** / 975 / 1,428 | 721 | +12.5 / +9.8 | 1 Jan over P75 (+£177); 2 Jan over P75 (+£78) |

A 4-night stay 29 Dec – 1 Jan now costs **£3,395** (yday £3,352) vs mixed P50 **£1,857** (est. 3 BR ≈ £1,746). NW8 firmed slightly on these nights (pull +0.3 to +2.4), but 29–30 Dec are still below STLY. **Reyhan's edit, not engine or market.** It goes to Corentin as confirm or revert.

### 3c. 19 EW 30–31 Dec (Reyhan's +20%/+30%, min 4)
| 19 EW | Ours (yday) | N1 P25 / **P50** / P75 / P90 | est. 1 BR (×0.88) | Where |
|---|---|---|---|---|
| 30 Dec | **341** (350) | 182 / **221** / 297 / 372 | 194 | +£44 over P75, £31 under P90 |
| 31 Dec | **370** (379) | 181 / **220** / 289 / 374 | 194 | £4 **under** P90 (yday +£5 over); 1.68× P50 |
| 30–31 Dec | **£711** (£729) | 363 / **441** / 586 / 746 | 388 | +£125 over P75; ≈ 1.8× est. 1 BR P50 |
| 1–2 Jan (min 4) | 259 / 231 (249 / 232) | 166 / **209** / 265 and 156 / **193** / 232 | – | between P50 and P75 |

The −£9 on 30–31 Dec comes from the 12 Dec 08:01Z refresh (engine), with N1 pull 0.0 on both nights. The DSOs are unchanged. **13 EW is Booked 29–31 Dec.** Confirm or revert stays with Corentin.

### 3d. January cuts: engine customisations in every case. The market was flat
| Listing, nights | Ours today (yday) | Market pull / P50 change | Cause (evidence) | Where vs market now |
|---|---|---|---|---|
| **P13 twin 3090701 14 Dec – 11 Jan** (17 open) | **£2,907** (£3,310, **−£403, −12%**) | Shepherd's Bush pull −0.7 to +3.7 (14–21 Dec firming; Jan −0.7 to −0.6); P50 ≈ unch. | `reason` 4 Jan (refreshed 06:45:22Z): base 270, seasonality −18%, demand −1% → 220, **OBA −16%** → 184, **Booking Recency (custom) −9%** → 168, DSO −5% → **160** (yday 189). The ratio 160/189 = 0.847 equals 0.84 × 0.91 / 0.90, which fits OBA −10% → −16% plus Booking Recency newly at −9% (**inference**: yesterday's `reason` was not pulled). **No P13 entry in `get_user_logs`.** This was the first refresh in 47 h | **17 of 17 under P50**, 9 under P25. Est. 2 BR P50 £3,107. 3–11 Jan £1,409 vs P25 £1,436 / P50 £1,816 |
| P13 3064856 same nights | £2,846 (£2,920, −£74) | as above | small engine moves; 10–11 Jan −9% / −15% | 17 of 17 under P50, **13 under P25** |
| **P04 4–11 Jan** (8 open) | **£1,138** (£1,266, −10.1%) | Barking pull −0.1 to 0.0; P50 unch. | `reason` 4 Jan (01:36Z): base 200, seasonality −6%, demand −8% → 172, **OBA −10%** → 155, DSO −5% → **147**. Yesterday 164 = 173 × 0.95, so **OBA was 0%** before (inference). Own occ next 30 53 → 50% | **8 of 8 under P50** (−£73); over P25 on 8. Est. 2 BR P50 £1,235 |
| **P05 4–11 Jan** (8 open) | **£3,134** (£3,318, −5.5%) | St John's Wood pull −0.1 to +0.9 | `reason` 4 Jan: **base 580**, seasonality −20%, demand −3% → 451, **OBA −10%** → 406, DSO −2% → **398** (yday 426). The base rise (+5.5%) is outweighed by an OBA of −10% inside 30 days (yesterday ≈ 0%, inferred) | ≈ at est. 4 BR P50 (£3,134 vs £3,091); between mixed P50 £2,711 and P75 £3,765 |
| **P12 15–27 Dec** (13 open, numbers only) | **£3,017** (£3,260, −£243) | Mile End pull **+0.2 to +4.2** (firmer); Δ STLY −1.6 to −33.8 | Raw `uncustomized_price` fell 2–10% on 15–26 Dec and 27% on 27 Dec, so the engine's demand factor was recalculated at the first refresh in 47 h. On 27 Dec the OBA −15% band added to it (`reason`). **No P12 log entry.** Not a market move on the day. The level is consistent with Mile End being far below STLY | over P50 on 12 of 13 (+£136); est. 2 BR P50 £2,622. Over P75 on none |
| P11 January (29 open) | £4,891 (£4,873, +£18) | +0.0 to +1.3 | engine; 12 Jan +7% at the 30-day line | **29 of 29 under P50** (−£767), 3 under P25 |
| P20 3–31 Jan | £5,964 (£5,914) | −0.5 to +1.7 | steady | over P50 on 28 of 28; ≈ est. 2 BR P50 (£5,864) |

**Note on P13:** the cut on the twin **closes most of the gap between the two halves**. On 14–21 Dec both price identically (177 / 172 / 174 / 180 / 189 / 211 / 198 / 197). On 3–9 Jan the gap is now **£6–7 a night** (twin 156–160 vs 3064856 149–153), against £31–35 yesterday. Both halves of the flat are now under P50 on every open January night.

### 3e. P05 after the base rise (550 → 580): St John's Wood / NW8
- **Who:** `get_user_logs`: **Reyhan, 13 Dec 01:31:36Z, "Base Price Updated" 550 → 580, source `reviewPrices`.** Rec base stays 536.
- **21 Jan – 5 Feb** (12 open): **£5,251** (yday £4,953, +6.0%) vs mixed P25 £3,186 / **P50 £4,121** / P75 £5,580. Est. 4 BR P50 **£4,698**, so **+12% over the matched median and under mixed P75 on every night**. `reason` 21 Jan: 580, seasonality −24%, demand +3% → 454, **OBA 0%**, DSO −2% → **444**. Yesterday 419 × 580/550 = 442, so **the rise is the base change alone.** Market pull −0.4 to +0.6, P50 flat.
- **4–11 Jan** (8 open): **−5.5%** despite the base rise, because of OBA −10% (§3d). Now ≈ at the est. 4 BR P50.
- **NW8 3 BR (Scott Ellis compset) for comparison:** January mean mixed P50 £281 (Δ +4.9). St John's Wood January Δ **+6.2** is the strongest January demand signal in our set, which supports a higher base on the market side. This is a description of where the price now sits, not a proposal.
- **Orphans (numbers only):** 21 Dec **1,991** (1,947) and 29 Dec **2,232** (2,407, `reason` not pulled) vs mixed P90 £909 / £997. Still 2.2× P90.

### 3f. New user edits, 13 Dec 01:31–01:44Z (`get_user_logs`, all Reyhan)
| Time (Z) | Listing | Edit | Market on those nights | Read |
|---|---|---|---|---|
| 01:31:36 | P05 | base 550 → 580 | §3e | user edit; Jan/Feb now over the matched P50 |
| 01:32:07 / 01:32:13 | P06 (numbers only) | DSO 12–13 Dec +5%; **14–16 Dec +5% min 2** | Marylebone 14–16 Dec P50 ≈ 410 | prices barely moved (289 → 290, 296 → 299): the +5% offsets an engine fall (raw 234 → 208). Still under P50 |
| 01:32:41 | P20 | **14–16 Dec −2%, min 3** | Canary Wharf Δ −10.5 to −13.8 (soft) | 14–16 Dec 261 / 258 / 244 (yday 270 / 272 / 255); still over P75 on 14 Dec (263) |
| 01:35:50 | P04 | **22–23 Dec +2%, min 2** | Barking 22–23 Dec Δ +0 to +11.5 | **`policy.json` (24 Oct): P04 "Minimum stay stays 3 nights: never open for fewer than 3".** This goes to Corentin as **confirm or revert** |
| 01:43:16 → 01:44:02 | 13 EW | 16 Dec DSO +50% → +80% → +100% → **fixed £400, min 1** | N1 16 Dec P25 144 / **P50 182** / P75 224 / **P90 279**; Δ +11.4 | **£400 = 2.2× P50, 1.43× P90.** It is the one open night between 15 Dec (Blocked) and 17–19 Dec (Booked). The raw file shows `user_price` 165 against `price` 400. Which figure is live on the channels is NOT CHECKED (13 EW is unmapped in Smoobu). Confirm or revert |

### 3g. P06, P20, P14 (short)
- **P06 (numbers only)** 24–26 Dec 379 / 406 / 410 (yday 357 / 381 / 386) vs P50 459 / 467 / 478: still **under P50 on 3 of 3**, over P25. Raw `uncustomized_price` +1–2%, so the +6% is in the customisations (OBA, inferred from the booked 17–22 Dec moving the same way). No P06 log entry for these dates.
- **P20** 26 Dec **510** (518) vs P90 407: still over P90 (+100% DSO, Reyhan 9 Dec).
- **P14 (numbers only):** open at £565 throughout.

## 4. Demand calendar, next 90 days (13 Dec – 12 Mar)
**Re-checked today (13 Dec 2026 ~07:20Z)** by WebSearch restricted to official domains. These are search summaries, not page reads: `www.theo2.co.uk` and `www.pdc.tv` did not resolve for WebFetch, so both hosts have to be allowed in the session's network settings. Other rows are carried from the 11 Dec check and labelled. No source stated an attendance figure.

| Event | Dates | Sources (checked) |
|---|---|---|
| **The O2 arena (re-checked 13 Dec)** | **Don Toliver Tue 15 Dec** (rescheduled; doors 17:30; O2 help-centre article "Don Toliver - 15th December 2026"); The Darkness **Wed 16 Dec** (doors 18:30); **Greg Davies Thu 17 Dec** (doors 18:30); **Kasabian Fri 18 Dec**; **Amr Diab Sun 20 Dec** (doors 18:00); **Disney On Ice 24 Dec – 3 Jan**, performances 24, 26–31 Dec and 2–3 Jan (none on 25 Dec or 1 Jan) | [O2 arena](https://www.theo2.co.uk/events/venue/the-o2-arena), [Don Toliver](https://www.theo2.co.uk/events/detail/don-toliver-2026), [Darkness](https://www.theo2.co.uk/events/detail/the-darkness-2026), [Greg Davies](https://www.theo2.co.uk/events/detail/greg-davies), [Kasabian](https://www.theo2.co.uk/events/detail/kasabian-2026), [Amr Diab](https://www.theo2.co.uk/events/detail/amr-diab), [Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic), [calendar](https://www.theo2.co.uk/events/calendar) |
| O2 conflicts: status | **Davies 17 / Kasabian 18: day names now given (Thu 17, Fri 18), consistent.** **Amr Diab: an older venue page shows 19 Dec. The main event page, calendar and ticket PDF show 20 Dec, so 20 Dec is used.** **Disney On Ice: the event page now lists 3 Jan performances, which settles yesterday's 2 vs 3 Jan conflict.** All from summaries, not page reads | as above |
| **World Darts Championship, Alexandra Palace (re-checked 13 Dec)** | R1 11–19 Dec; **R2 20–23 Dec**; R3–R4 27–30 Dec; QF Fri 1 Jan; SF Sat 2 Jan 19:30; final Sun 3 Jan 20:00. No play 24–26 Dec | [PDC R1 schedule](https://www.pdc.tv/news/2026/december/01/2026-27-paddy-power-world-darts-championship-round-one-schedule/), [PDC session times](https://www.pdc.tv/wcfaq/session-times), [Ally Pally](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/) |
| **Arsenal v Man Utd, Emirates (re-checked 13 Dec)** | **Sun 20 Dec 16:30** (moved from Sat 19 Dec; an older disabled-supporters notice still says 19 Dec, which is superseded) | [residents' timings](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents), [hospitality](https://hospitality.arsenal.com/upcoming-events/manchester-united) |
| Other Arsenal home (11 Dec) | Ipswich Sat 2 Jan 15:00; Brentford Tue 5 Jan 19:30; Newcastle Sat 23 Jan 17:30; Sabah (UCL) Wed 27 Jan 20:00 | [festive](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl), [January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr) |
| London International Horse Show, ExCeL (11 Dec) | Thu 17 – Mon 21 Dec | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show) |
| NYE fireworks (11 Dec) | Thu 31 Dec 20:00 – 1 Jan 00:30; ticketed | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| ExCeL (11 Dec) | EAG Expo 12–14 Jan; MegaCon 23–24 Jan; Festival of Genomics 27–28 Jan; **Cisco Live EMEA 8–12 Feb** (whole venue) | [EAG](https://www.excel.london/whats-on/eag-expo-2026), [MegaCon](https://www.excel.london/visitor/whats-on/megacon-live), [Genomics](https://www.excel.london/whats-on/the-festival-of-genomics-biodata-2027), [Cisco](https://www.ciscolive.com/emea/attend.html) |
| London Art Fair, BDC N1 (11 Dec) | 19–24 Jan | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/) |
| Six Nations, Allianz Stadium (11 Dec) | England v France Sun 14 Feb (KO "approximate"); England v Italy Sat 20 Feb 16:40 | [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027), [Six Nations](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up) |
| UNVERIFIED (not counted) | ExCeL late-Feb shows (24–28 Feb); BDC Adventure Travel Show 9–10 Jan; BDC Garden Press 16 Feb / Workspace Design 24–25 Feb; West Ham; Winter Wonderland; Arsenal Women | – |

**VENUES** (`seeker-estates/build/properties.py`, unchanged): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06; Emirates → P08. P20, P12, Scott Ellis and Eagle Wharf are not in VENUES and are mapped by proximity. P01/P07/P08/P09/P10/P02/P03 have no open nights.

| Nights | Event | Venue | Open properties | Effect (Δ) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| **14–18 Dec** | **Darts R1**; Darkness 16, Davies 17, Kasabian 18 | Ally Pally / O2 | P11; P20 | P11 −5.4 to −0.6 (**pull +0.9 to +3.8**); P20 −15.4 to −5.8 (soft) | **P11 175 / 178 / 184 / 194 vs 220.8**; 18 Dec 226; **P20 16 Dec 244 vs 279.9**; 17 / 18 Dec 307 / 318 | **P11 14–17 no**; 18 Dec yes; **P20 16 Dec no**; 17/18 yes |
| 15 Dec | **Don Toliver (rescheduled)** | O2 | P04; P20 (proximity) | Barking 0.0; P20 −10.5 (soft) | P04 154 vs 156.0 (n = 1); **P20 258 vs 280.2** | P04 no (−£2, n = 1, unreliable); **P20 no (−£22.2; yday −£10.5)**: not in the headline set. Reyhan's −2% DSO is part of it |
| 17–21 Dec | Horse Show | ExCeL | P20 17–18; P04 20–21 (16–19 Booked) | P20 soft; Barking +11.5 (20 Dec) | P04 20 Dec 168 vs 155.0 (n = 2) | yes |
| **20 Dec** | **Arsenal v Man Utd (16:30)**; **Amr Diab** | Emirates / O2 | 13 EW, 19 EW; P04 | N1 **+7.8**; Barking **+11.5** | **13 EW 200 vs 228.9** (vs 209.9 if the £400 16 Dec night is left out); **19 EW 211 vs 217.9**; P04 168 vs 155.0 | **EW no** (13 EW −£28.9, or −£9.9 without 16 Dec; 19 EW −£6.9); P04 yes (+£13) |
| 23–25 Dec | Darts R2 (23 Dec only); Christmas; Disney On Ice from 24 | Ally Pally / O2 | P11; 13 EW; P06; P12 | P11 0.0 / −2.6 / −13.1 | **P11 224 / 214 / 237 vs 220.8** | P11 23 Dec yes (+£3.2); **24 Dec no (−£6.8), but no darts that night**; 25 yes |
| 26 Dec | Disney On Ice | O2 | P20; P06; 13 EW; P12 | P20 −5.4 | P20 510 vs 285.7; P06 410 vs 362.1; 13 EW 231 vs 201.8; P12 255 vs 228.3 | yes (all; P20 over P90) |
| 27 Dec – 3 Jan | Darts R3–final; NYE; Disney On Ice | Ally Pally / central / O2 | 13 EW 27–28; 19 EW 30 Dec – 2 Jan; Scott Ellis 29 Dec – 2 Jan | N1 −7.7 to +3.4; NW8 −4.9 to +12.5 | 13 EW 228 / 263 vs 201.8; 19 EW 30–31 £711 vs P75 £586; Scott Ellis 29–31 £2,706 vs P90 £2,395 | yes (over P75 / P90; by DSO on Scott Ellis and 19 EW) |
| 3 Jan | Darts final; Disney On Ice last day | Ally Pally / O2 | P11 | −1.2 | **155 vs 170.7** | **no (−£15.7)** |
| 5 Jan | Arsenal v Brentford | Emirates | 13 EW, 19 EW | −2.6 | 191 vs 185.0; 170 vs 167.7 | yes |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 +4.3 / +3.5 / +5.9 | P20 204 / 213 / 209 vs 209.7; P04 145 / 140 / 143 vs 141.2 | **P20 12, 14 no (−£5.7 / −£0.7)**; P04 13 no (−£1.2), 12 and 14 yes. P04's fortnight fell because of the OBA −10% |
| 19–24 Jan | London Art Fair | BDC N1 | 13 EW, 19 EW | soft (−7.1 to +0.2) | 186–199 vs 183.4; 24 Jan 181 / 180 | yes, except 24 Jan (−£2.4 / −£0.8) |
| 23–24 Jan | MegaCon; Arsenal v Newcastle 23 | ExCeL / Emirates | P20, P04; EW | P20 +5.0 / +3.9 | P20 236 / 214 vs 215.6; P04 145 / 139 vs 139.9; EW 199 vs 185.6 / 183.2 | 23 yes; **24 no (P20 −£1.6; P04 −£0.9)** |
| 27 Jan | Arsenal v Sabah (UCL); Genomics 27–28 | Emirates / ExCeL | EW | N1 +6.0 | 189 / 187 vs 184.6 / 180.6 | yes |
| **8–12 Feb** | **Cisco Live** | ExCeL | P20, P04 | P20 +7.3 / +5.2 / +4.7 / +3.8; Barking +6.6 | **P20 243 / 227 / 229 / 230 vs 241.8**; **P04 153 / 152 / 152 / 151 vs 162.0** (11 Feb now in `prices.csv`); 12 Feb `final_price` over | **9–11 Feb no: P20 −£14.8 / −£12.8 / −£11.8; P04 8–11 −£9.0 / −£10.0 / −£10.0 / −£11.0**; P20 8 Feb yes (+£1.2, was −£16.1); 12 yes |
| 14 Feb | Valentine's / England v France | – / Twickenham | P05; P13; EW | P05 +0.2; SB −1.3; N1 −5.8 | P05 449 vs 461.8; P13 219 vs 205.0; EW 222 vs 214.2 (`final_price`) | P05 no (−£12.8, base effect on the fortnight); P13 yes; EW yes |
| 20 Feb | England v Italy | Twickenham | P13 | +6.5 | 224 vs 219.5 (`final_price`) | yes (+£4.5) |

## 5. Missed compression (same method and 17 Nov event set, nights 14 Dec – 17 Jan)
`analyse13.py` (cut-off 14 Dec); `cmp13.py` on `m12/out12.txt` vs `m13/out13.txt`. All 7 nights bookable (`available=True`).

| Ref | Night | Event | Ours 13 Dec (12 Dec) | Fortnight (12 Dec) | Gap £ (12 Dec) |
|---|---|---|---|---|---|
| **P11** | **14 Dec** | Darts R1 | 175 (172) | 220.8 (213.7) | **45.8** (41.7) |
| **P11** | **15 Dec** | Darts R1 | 178 (174) | 220.8 (213.7) | **42.8** (39.7) |
| **P11** | **16 Dec** | Darts R1 | 184 (180) | 220.8 (213.7) | **36.8** (33.7) |
| **P11** | **17 Dec** | Darts R1 | 194 (192) | 220.8 (213.7) | **26.8** (21.7) |
| **P20** | **16 Dec** | Darkness O2 / Horse Show block | 244 (255) | 279.9 (282.9) | **35.9** (27.9) |
| P11 | 24 Dec | "Darts" block 23–25 Dec (no play on 24 Dec) | 214 (213) | 220.8 (218.2) | 6.8 (5.2) |
| P11 | 3 Jan | Darts final | 155 (156) | 170.7 (171.0) | 15.7 (15.0) |
| | | **Total, same event set** | | | **7 nights / £210.6** (12 Dec **7 / £184.9**) |
| | | Verified venue-event nights only (excl. P11 24 Dec) | | | **6 / £203.8** (12 Dec 6 / £179.7) |

**Change vs yesterday: same 7 nights, +£25.7 (venue-event only +£24.1).** Decomposition (`cmp13.py`):
- **Our prices: net +£2 against us.** P11 rose £13 on its six nights (14–17 Dec +3 / +4 / +4 / +2, 24 Dec +1, 3 Jan −1). P20 16 Dec fell £11 (255 → 244), and Reyhan's −2% DSO on 14–16 Dec explains ≈ £5 of that.
- **Fortnights: +£27.7.** P11's darts fortnight rose 213.7 → 220.8 because 13 Dec (£191) left the window and the **Booked** reference nights 20–22 Dec were repriced +£5 / +£5 / +£6. Booked nights have no revenue effect. P20's fortnight fell 282.9 → 279.9.
- **Against the market, P11 improved slightly:** 14–18 Dec is **£227 under the Camden P50** (yesterday £254) and is now over P25 on all 5 nights. Camden firmed +0.9 to +3.8.

**Not counted** (outside the 17 Nov set or after 17 Jan):
- **EW 20 Dec Arsenal v Man Utd / Amr Diab (N1 Δ +7.8):** 13 EW £28.9 (yday £6.8). The jump is mainly Reyhan's £400 on 16 Dec entering the reference set; without it the gap is £9.9. 19 EW £6.9 (yday £5.0).
- **P20 15 Dec Don Toliver: £22.2** (yday £10.5). P04 15 Dec £2.0 (n = 1).
- P20 EAG 12 / 14 Jan £5.7 / £0.7; P04 EAG 13 Jan £1.2.
- MegaCon 24 Jan: P20 £1.6 / P04 £0.9.
- **Cisco 8–11 Feb: P20 9–11 Feb £14.8 / £12.8 / £11.8 (8 Feb now priced +£1.2); P04 8–11 Feb £9.0 / £10.0 / £10.0 / £11.0.**
- EW Art Fair 24 Jan £2.4 / £0.8. P05 14 Feb £12.8 (`final_price`).

**Larger under-market items outside the headline:**
- P11 January: −£767 vs P50 (29 of 29 under).
- **P13 both halves: 14 Dec – 11 Jan under P50 on 17 of 17.** The twin is now under P25 on 9 nights and 3064856 on 13, after the twin's −12% engine cut.
- P04 4–11 Jan: 8 of 8 under P50 (−£73) after the new OBA −10%.
- P06 24–26 Dec under P50 on 3 of 3 (numbers only).

**Priced above the market:**
- Scott Ellis 29–31 Dec over P90 on 3 of 3 (Reyhan's DSOs).
- 19 EW 30 Dec over P75; 31 Dec at P90 (Reyhan's DSOs).
- **13 EW 16 Dec £400 = 1.43× P90** (Reyhan's 13 Dec edit).
- P20 26 Dec over P90 (+100% DSO).
- P05 orphans 21 / 29 Dec at ≈ 2.2× P90 (1,991 vs 909; 2,232 vs 997).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). Daily percentiles mix bedroom counts (Camden 1–3, SB 2–3, Mile End 2–3, P05 3–5, N1 1–2, NW8 2–4, P06 1–3, **P03 0–5**), so all est. matched figures are estimates. The P03 3 BR row has n = 28. Percentiles are list prices. No Market Dashboard or Competitor Listings pulled. Not pulled: 3593001 (same compset as 3593000), 3090701 (same as 3064856), P14, P09, P02/P07/P08/P10, P15–P19.
2. **Causes:** `reason` pulled for P04 4 Jan, P13 twin 4 Jan, P05 4 / 21 Jan and P12 27 Dec only. The "previous" factors (P04 OBA 0%, twin OBA −10% / no Booking Recency, P05 4 Jan OBA ≈ 0%, P12 27 Dec OBA ≈ 0%) are **back-calculated**, because yesterday's `reason` for those dates was not pulled. 3064856's January factors were not pulled. The 28 Dec and 13 Jan figures are **forecasts** and assume each listing is refreshed. Scott Ellis and 19 EW were not refreshed tonight; who or what triggered their 12 Dec 08:01Z refresh is NOT CHECKED (no matching log entry).
3. **13 EW 16 Dec:** the raw file has `price` 400 and `user_price` 165. Which figure reached Airbnb/Booking.com is NOT CHECKED (unmapped in Smoobu).
4. **Policy and confirm-or-revert items, not market findings:** P04 22–23 Dec min 2 (Reyhan, 13 Dec) against the 24 Oct "never fewer than 3"; 13 EW 16 Dec £400 min 1; Scott Ellis and 19 EW NYE +20% / +30% min 4 (11 Dec); the P11 darts average (£182.75 vs "above £300", 21 Oct); P05 base 580 vs rec base 536. P06 block status and P12 handback are unresolved (Corentin).
5. **Events:** today's O2, PDC/Ally Pally and Arsenal re-checks are domain-restricted search summaries. `www.theo2.co.uk` and `www.pdc.tv` did not resolve for WebFetch, so no page was read. Horse Show, NYE, ExCeL, BDC, Six Nations and the other Arsenal fixtures were **not re-checked today** (checked 11 Dec). England v France KO is "approximate". Late-Feb ExCeL, BDC Adventure Travel / Garden Press / Workspace Design, West Ham, Winter Wonderland and Arsenal Women are UNVERIFIED. No attendance figures.
