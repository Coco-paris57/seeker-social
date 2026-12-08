# Market & demand calendar: run D = 2026-12-08 (window 8 Dec 2026 – 8 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07 (numbers only), P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. P12: policy still says last managed night 13 Dec; shown both ways.
- **PriceLabs calls today** (read-only, strictly one per message, 07:05–07:20Z; no write, sync or refresh tool):
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3064196 (P11), 3064856 (P13), 2699998 (P12), 3593000 (N1), 3588993, 3166592 (P05), 3562176 (P04), 3547481 (P20), 3288517 (P06), 3320302 (P01). Each: listing_id matches, `all_operations_ok=true`, source NL, 540 stay dates from 11 Jun 2026. Saved as `scratchpad/m08/neigh_<id>.json`.
  - `get_user_logs` (listing, 7–8 Dec): **22 entries, all Reyhan, 7 Dec 09:48–09:57Z, all Date Specific Overrides** (none on 8 Dec; no `push_price` / sync entry). Relevant here: **P11** 17–18 Dec override with no % (min 2), 23 Dec +2% (min 3), 24–25 Dec +2% (min 2), 2 Jan – 28 Feb −5% (min 3); **P04** 7–26 Dec −5% (min 3), 2–31 Jan −2% (min 3); **P12** 21–25 Dec +2% (min 3); **3588993** 4 Jan – 28 Feb −4%; **13 EW** 24–26 Dec +10% (min 3), 3–31 Jan −2%; **19 EW** 21–22 Dec min 2 (no %); **P05** min-stay-only overrides 7–8 / 13–14 Dec, 3–5 Feb (3 Feb −2%), 15–18 Mar; **P06** 7 Dec +10% min 1. Vrbo copies mirrored. **No entry for P13 (3064856 / 3090701), P20, 19 EW prices.**
  - `get_listing_prices reason=true` (one date range per call): P13 3064856 15 Dec, 23–24 Dec, 6–7 Jan; P11 23 Dec and 15 Dec; 19 EW 31 Dec; P05 7 Jan.
- **`market.csv`:** `data/snapshots/2026-12-08/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 7 Dec (md5 of first 190 lines = 7 Dec file, `0b48506b…`) and appended **11 rows** (same 9 compsets + N1 1 BR / 2 BR) → **201 lines** (`scratchpad/m08/wmarket08.py`).
- **Prices:** `prices.csv` 8 Dec, column `pricelabs_price`, covers **9 Dec – 6 Feb**; "yday" = 7 Dec `prices.csv` (pulled 00:2x–06:3xZ on 7 Dec, i.e. **before** Reyhan's 09:48Z edits). PriceLabs = Smoobu within £2 on open nights (pull notes).
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). **[pull]** = occupancy change vs the 7 Dec pull. Compression ≥ +5, soft ≤ −2.
- **est. matched** = mixed daily P50 × (bedroom summary P50 ÷ mean mixed P50 8 Dec – 3 Jan) (`fac08.txt`): P04 1.04, P13 0.87, P11 1.06, P05 1.15, P20 1.12, P12 0.90, 3588993 0.96, P06 0.98, P01 1.12, N1 1 BR 0.88. **All est. matched values are estimates.**
- **Fortnight method unchanged** (`analyse08.py`, `cmp08.py` = the 7 Dec scripts with cut-off moved to 9 Dec, the first date in `prices.csv`). Outputs in `scratchpad/m08/`: `out08.txt`, `q1.txt`, `q3.txt`, `p11.txt`, `p13.txt`, `ew.txt`, `ew08.txt`, `p05.txt`, `blocks.txt`, `extra08.txt`, `fac08.txt`.

## 1. Submarket table
Price columns P25 / **P50 / P75** (n) from the 8 Dec `market.csv` rows (`p25`–`p75`, PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ = `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 8 Dec `market_occupancy_next_30/60`). Our occ = `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (7 Dec) | P25 / **P50 / P75** £ (n) | P50 7 Dec | Our occ 30/60 (7 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 50 / 34% (51 / 34) | 139 / **172 / 210** (186) | 173 | 13 EW 40 / 20% (40 / 20); 19 EW 43 / 22% (43 / 22) |
| Camden | P11 | 2 | 46 / 31% (47 / 31) | 234 / **294 / 326** (177) | 294 | **50 / 25%** (43 / 22) |
| Shepherd's Bush | P13 | 2 | 46 / 29% (46 / 30) | 186 / **216 / 268** (114) | 219 | **53 / 27%** (57 / 28) |
| St John's Wood | P05 | 4 | 49 / 33% (51 / 34) | 448 / **565 / 694** (96) | 566 | 73 / **58%** (73 / 43) |
| NW8 | 3588993 Scott Ellis | 3 | 46 / 28% (47 / 29) | 306 / **374 / 474** (142) | 378 | 43 / 22% (47 / 23) |
| Barking | P04 | 2 | 28 / 17% (28 / 17) | 140 / **172 / 211** (92) | 172 | 60 / 30% (60 / 30) |
| Canary Wharf | P20 | 2 | 38 / 25% (39 / 25) | 214 / **252 / 312** (148) | 252 | 67 / 33% (70 / 35) |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 39 / 25% (40 / 25) | 219 / **263 / 328** (145) | 262 | 100%* |
| Mile End | P12 | 2 | 42 / 28% (43 / 29) | 161 / **203 / 237** (122) | 205 | 53 / 27% (57 / 28) |
| Marylebone (numbers only) | P06 | 2 | 47 / 32% (49 / 33) | 322 / **416 / 531** (213) | 417 | 97 / 98%* |
| Primrose Hill (numbers only) | P14 | 1 | 43 / 28% (`pl_kpis` only) | no row | – | 0 / 0% |
| Bayswater / Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P03 / P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 55/38, 49/32, 28/18, 50/34, 40/25, 33/22 | no row | – | * |

\* Handback or block. P15–P19 not in PriceLabs.

**Markets flat overnight:** bedroom P50s −£4 to +£1 (NW8 378 → 374, SB 219 → 216); market occ 30 down 0–2 points everywhere (window rolled off 8 Dec). Own-occupancy moves: P11 43 → 50%, P05 next 60 43 → 58% (new 12–21 Jan stay), P13 57 → 53%, P12 57 → 53%, P20 70 → 67%, 3588993 47 → 43%.

### Demand by submarket and period (8 Dec pull)
Mean market occ, (mean Δ vs STLY), mean mixed P50, [occ change vs 7 Dec pull].

| Submarket (ref) | 9–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 0–2 BR (Eagle Wharf) | 58.5% (+4.3), £190 [+1.3] | 56.1% (−2.3), £211 [+1.7] | 23.3% (−0.6), £170 [+0.3] | 14.0% (**−5.4**), £173 [+0.4] | 10.8% (−3.0), £186 |
| Camden (P11) | 45.2% (−3.0), £258 [+1.2] | 54.1% (−3.4), £327 [+1.0] | 19.6% (+3.5), £199 [+0.2] | 14.7% (+5.8), £220 | 14.4% (+12.1), £237 |
| Shepherd's Bush (P13) | 48.6% (−2.8), £235 [+0.2] | **62.7% (+4.8)**, £292 [0.0] | 15.0% (+0.3), £201 [+0.1] | 10.3% (+3.0), £208 | 9.9% (+8.2), £216 |
| St John's Wood 3–5 BR (P05) | 51.5% (+0.9), £460 [+0.3] | 62.9% (+1.5), £585 [+1.0] | 22.6% (**+5.6**), £342 [+0.8] | 16.1% (+6.0), £363 | 13.1% (+9.1), £391 |
| NW8 2–4 BR (3588993) | 47.3% (**+5.0**), £367 [+0.8] | 58.8% (+0.8), £458 [+1.8] | 17.6% (+4.1), £281 [+0.3] | 11.6% (+3.1), £292 | 9.8% (+6.9), £317 |
| Barking (P04) | 29.3% (+3.2), £162 [−0.2] | 42.3% (**+9.9**), £174 [−0.1] | 6.4% (+0.3), £151 [−0.5] | 4.1% (0.0), £157 | 2.9% (+1.3), £156 |
| Canary Wharf (P20) | 43.6% (−4.8), £219 [+0.5] | 47.4% (+1.6), £244 [+1.7] | 15.4% (**+5.7**), £192 [+0.3] | 8.2% (+3.3), £208 [+1.0] | 4.4% (−1.7), £212 |
| Canary Wharf (P01 compset) | 42.6% (−5.5), £226 [+0.5] | 49.3% (+2.0), £257 | 15.6% (+5.6), £203 | 8.4% (+2.7), £218 | 4.4% (−3.8), £218 |
| Mile End (P12) | 40.4% (−3.9), £218 [+0.8] | 39.7% (**−22.2**), £245 [**−1.7**] | 14.8% (**−7.1**), £190 | 10.9% (−1.1), £199 | 9.3% (+1.1), £207 |
| Marylebone (P06) | 52.2% (+4.3), £410 [+1.0] | 54.9% (−3.1), £483 [+1.8] | 18.2% (+1.1), £310 | 12.9% (+3.4), £336 | 10.6% (+5.9), £352 |

Shape unchanged for the fourth day: Mile End weakest for Christmas/NYE and January (and slipping again over Christmas, −1.7); Barking and Shepherd's Bush lead Christmas; Canary Wharf, St John's Wood and NW8 lead January. Every period moved ≤ 1.8 points vs the 7 Dec pull. Camden pre-Christmas is now −3.0 vs STLY (was −1.7): no darts lift visible.

## 2. 23 Dec drop and the 7 Jan rise: market demand did NOT change — engine 15-day / 30-day steps
**23 Dec market vs 7 Dec pull, all 10 compsets: occupancy −0.4 to +1.5 points; mixed P50 −£7 to +£2. 7 Jan: occupancy −0.3 to +0.8; P50 −£7 to +£2** (`q1.txt`). Neither move is in the market data.

**Mechanism (verified with `reason`, refresh 06:48Z):**
- **P13 3064856 23 Dec** (15 days out): Occupancy Based Adjustment **−25%**, Booking Recency −7%, DSO −2% → 190 (`last_price` 255). **24 Dec** (16 days): OBA **−10%** → 228 (`last_price` 253). Back-calculation from `last_price`: yesterday's OBA on 24 Dec ≈ 0% (estimate). So the 0–15-day band is −25% and the 16–30-day band moved 0% → −10% (P13 own occ next 30 fell 57 → 53%).
- **P11 23 Dec** (open): OBA **−15%**, DSO +2% (Reyhan 7 Dec), demand +5% → **238** (`last_price` **283**, i.e. after Reyhan's +2% yesterday the pushed price was 283, not the 272 in the 7 Dec snapshot).
- **P13 7 Jan** (30 days): OBA −10%, **no Booking Recency factor** (6 Jan, 29 days, has recency −7%) → 195 (`last_price` 184). The recency factor stops at the 30-day boundary; that alone is ≈ +7%.
- **P05 7 Jan**: OBA **+0%**, DSO −2% → 415 (`last_price` 372 ⇒ yesterday's OBA ≈ −10%, estimate). The new 12–21 Jan booking lifted own occupancy (next 60 43 → 58%), so 7–20 Jan moved up one OBA band.

**23 Dec, open nights hit (PriceLabs 7 Dec snapshot → today):**

| Ref | 23 Dec | Δ STLY [pull] | Mixed P25 / P50 / P75 | Read |
|---|---|---|---|---|
| **P11** | **272 (283 pushed after 09:48Z) → 238** | −0.7 [+0.4] | 208 / **274** / 356; est. 2 BR 290 | now **−£36 vs P50**; still +£10 over its darts fortnight (228.2) |
| **P04** | **201 → 157 (−22%)** | **+4.4** [−0.4] | 134 / **168** / 215; est. 2 BR 175 | −£11 vs P50 on a compression-leaning night; also carries Reyhan's −5% (7–26 Dec) |
| P12 | 304 → 277 (despite Reyhan +2% 21–25 Dec) | **−23.8** [0.0] | 184 / 230 / **285** | still +£47 over P50 in the softest Christmas market (cause not re-pulled) |
| 13 EW | 232 → 219 | +0.4 [+1.2] | 154 / 194 / 239 | +£25 over P50 |
| P14 | 565 (flat) | – | no row | numbers only |

Booked/blocked on 23 Dec (no revenue effect): P13 255 → 190 (booked 22–27 Dec, Booking.com, made 16 Nov) and twin 275 → 217 (linked block); 19 EW 269 → 230 (now booked from 22 Dec); P05 640 → 580; 3588993 442 → 372; P20 319 → 298; P06 416 → 358, P02 168 → 152 (policy blocks).

**7 Jan rises** (open on all): P11 160 → 192 (Δ +1.8; P50 201), P04 132 → 166 (Δ −0.8; P50 148 / P75 184), P20 201 → 236 (Δ +1.9; P50 190 / P75 247), P13 184 → 195 and twin 182 → 213 (Δ +1.2; P50 200), P05 372 → 415 (Δ +4.2; P50 342), 3588993 276 → 295 (Δ +3.0; P50 284), 19 EW 181 → 191, 13 EW 182 → 187 (Δ −5.7; P50 170), P12 207 → 218 (Δ −5.9; P50 195). Like yesterday's 6 Jan, it removes a dip (P11 6/7/8 Jan 189/192/174; P04 166/166/134) rather than creating a premium. **Forecast to check, not a fact: 24 Dec moves into the 0–15 band tomorrow (P11 262, 13 EW 256 open) and 8 Jan loses its recency factor.**

## 3. Existing units

### 3a. P11 Camden: 9–21 Dec, darts, 23–25 Dec, January
- **9–11 Dec now Booked** in PriceLabs (217 / 221 / 257). **9–21 Dec +5–12%**: `reason` 15 Dec = OBA **−15%**, demand −18%, no price DSO (`last_price` 180). The 7 Dec 00:27Z snapshot (170) predates both the rebook-driven OBA step (own occ 43 → 50%) and Reyhan's 09:48Z edits; the extra +5% on 17–18 Dec (178 → 198, 215 → 240) matches Reyhan's 17–18 Dec override logged with **no %** (the earlier −5% appears removed; inference from the log, % not shown).

| Nights (open) | Ours today (yday) | Mixed P25 / **P50** / P75; est. 2 BR (×1.06) | Δ STLY; [pull] | Read |
|---|---|---|---|---|
| 12–13 Dec (min 3) | 254 / 198 = **£452** (£437) | 411 / **500** / 608; ≈ 530 | −3.6 / +0.4; [+0.8] | −£48 vs P50, above P25 |
| **Darts 14–18 Dec** | 176 / 179 / 185 / 198 / 240 = **£978** (£906, +£72) | 954 / **1,199** / 1,506; ≈ 1,271 | −8.1 / −7.0 / −5.5 / −4.8 / −3.0 | **−£221 vs P50**; under P25 only on 14 Dec (176 vs 179); Camden still 3–8 points under STLY on darts nights |
| 12–18 Dec run (7 n) | **£1,430** (£1,343) | 1,365 / **1,699** / 2,114 | | 7 of 7 under P50 (−£269); 1 under P25 |
| 23–25 Dec | 238 / 262 / 270 = £770 (£782) | 670 / **851** / 1,137 | −0.7 / −2.6 / −12.5 | −£81 vs P50 |
| 3 Jan darts final | 180 (174) | 170 / 217 / 271 | +0.5 | vs fortnight 181.7: −£1.7 |
| **January 4–31** (28 open; DSO now −5%, was −8%) | **£4,805** (£4,636, +£169) | 4,536 / **5,493** / 7,025; ≈ 5,823 | avg +3.5 | **28 of 28 under P50 (−£688); 3 under P25** |
| Feb 1–6 | £1,003 | 1,055 / 1,266 / 1,603 | avg +4.2 | 5 of 6 under P25 |

Where P11 should sit (market evidence; levers for the pricelabs agent / Corentin): darts 14–18 Dec — Camden is below STLY, so **P25 (£954) to P50 (£1,199)** is supported, P75 is not; today's £978 is just above P25. January — Camden +3.5 vs STLY; at least the P50 is supported (≈ +£688).

### 3b. P12 Mile End (handback-aware and continuing)
- Policy: last managed night 13 Dec. `prices.csv`: 9–14 Dec Booked (Booking.com 7–15 Dec, made 4 Dec, per `reservations.csv`), **15–27 Dec open (13 n)**. **Reyhan set +2% on 21–25 Dec on 7 Dec 09:48Z** — a pricing edit on nights the policy treats as handed back (confirm-or-revert item for Corentin, not a new proposal).
- **Handback-aware:** no opportunity counted. **Continuing view, 15–27 Dec:** **£3,611** (£3,705) vs mixed P50 £2,917 / **P75 £3,607 (+£4 over P75 in total; over P75 on 6 of 13)**, est. 2 BR £2,625; **Δ avg −15.0**, 24–27 Dec **−24.2 / −31.1 / −30.6 / −32.6 and slipping [−1.2 to −2.2]**. 21–25 Dec £1,396 (£1,476) vs P50 £1,148 / P75 £1,424.
- January 6–31: £5,428 (£5,419) vs P50 £4,894 / P75 £6,177; Δ avg −7.0.

### 3c. P13 Shepherd's Bush — 3064856 +7% (9–22 Dec) and −10% (24 Dec – 6 Jan)
**Cause (`reason`, no P13 edit in the logs):** 15 Dec OBA **−25%** (yesterday −30%, per the 7 Dec breakdown), recency −7%, DSO +3%; 24 Dec / 6 Jan OBA **−10%** (yesterday ≈ 0%, back-calculated). Own occupancy next 30 fell 57 → 53%, which moved the 16–30-day band down a step while the 0–15-day band eased. Engine, not market: SB occupancy vs 7 Dec pull −0.9 to +1.6 on every one of these nights.

| 3064856 nights | Status | Ours today (yday) | Mixed P25 / **P50** / P75 | Δ STLY | Where it sits |
|---|---|---|---|---|---|
| 9 Dec (tomorrow) | open | 139 (130) | 176 / 214 / 271 | −13.0 | **−£37 under P25** |
| 13–17 Dec (5 n) | open | 186 / 180 / 175 / 177 / 182 = **£900** (£840) | 917 / **1,092** / 1,379 | −4.7 to **−19.9** (soft) | under P25 on 3 of 5 (−£17 total); −£192 vs P50 |
| 18–21 Dec (4 n) | open | 193 / 207 / 195 / 201 = **£796** (£739) | 807 / **992** / 1,262 | +0.9 / +3.2 / **+7.7** / +1.5 | under P25 on 2 of 4 (−£14 total); **−£196 vs P50**; est. 2 BR £863 |
| 10–12, 22–26 Dec | Booked / linked block | – | – | – | no revenue effect |
| **24 Dec – 2 Jan** (the −10% nights) | **all Booked (22–27 Dec) or linked-Blocked (twin booked 27 Dec – 3 Jan)** | e.g. 31 Dec 302 → 270 | – | – | **no revenue effect** |
| **3–6 Jan** (only open −10% nights) | open | 182 / 183 / 183 / 182 = **£730** (£830, −£100) | 653 / **800** / 1,003; est. 2 BR £696 | −11.4 / −3.1 / −1.2 / −1.8 (soft) | between P25 and P50 on 4 of 4 (−£70 vs P50, +£34 vs est. 2 BR) |

- Open 9–21 Dec (10 n): **£1,835** (£1,709, +£126) vs mixed P25 £1,900 (under P25 on 6 of 10), P50 £2,298 (−£463). Twin 3090701 9–21 Dec £2,106 (flat, +£14), under P25 on 1.
- January 3–31: £5,337 (£5,448) vs P50 £5,803, 29 of 29 under P50 (−£466), never under P25. Base 270 (`reason`) vs recommended 250.
- 14 Feb England v France: 226 (`final_price`) vs fortnight 225.5 — priced (+£0.5).

### 3d. Eagle Wharf N1 (unmapped; base 295, min 165)
**19 EW (3593001): now Booked 22–29 Dec** (check-in moved/extended to 22 Dec; record count unchanged). **23 Dec – 6 Jan −10%**: `reason` 31 Dec = demand **+33%**, seasonality −14%, **OBA −10%** (yesterday 0%), DSO +5% → **316** (`last_price` **349**, `user_price` 349 — so yesterday's 348 / 349 **was** pushed; this closes yesterday's NOT CHECKED). Market did not fall: N1 30 Dec – 2 Jan occupancy **+1.6 to +2.3** vs 7 Dec pull, Δ STLY −0.9 to +4.9.

| 19 EW open 30 Dec – 6 Jan | Ours today (yday) | N1 mixed P25 / **P50** / P75 | est. 1 BR (×0.88) | Δ STLY |
|---|---|---|---|---|
| 30–31 Dec, 1–2 Jan (min 4) | 314 / 316 / 285 / 268 = **£1,183** (£1,310) | 695 / **836** / 1,081 | 736 | −0.9 / +4.9 / +3.7 / +3.8 |
| 3–6 Jan (min 3) | 194 / 186 / 195 / 192 = **£767** (£857) | 541 / **685** / 855 | 603 | −0.3 / −3.6 / −2.2 / −2.1 |
| **All 8** | **£1,950** (£2,167, −£217) | 1,236 / **1,521** / 1,936 | **1,338** | avg +0.4 |

- **Still at the N1 mixed P75 in total (+£14); over P75 on 4 of 8 (30 Dec – 2 Jan), between P50 and P75 on 3–6 Jan.** Yesterday +£231 over P75. Paid evidence in this building: 13 EW NYE `booked_adr` £176.83, 19 EW Christmas `booked_adr` £168.58 (7 Dec section).
- 19 EW 13–21 Dec (9 open): £1,969 (£1,868, +£101) vs P50 £1,688 / P75 £2,011; Δ avg +5.7 (compression 16–21 Dec). 7–31 Jan £4,707 (flat) vs P50 £4,217 / P75 £5,282.

**13 EW (3593000):** 18–22 Dec (5 open) **£1,127** (£1,143) vs P50 £965 / P75 £1,150; Δ +5.2 to +11.2. **23–28 Dec £1,556 (£1,511) vs P75 £1,511 — over P75 on 5 of 6 (+£45 total)**; 24–26 Dec 256 / 259 / 264 (yday 243 / 245 / 238) = Reyhan's **+10% DSO** (7 Dec 09:56Z), now over P75 on 3 of 3 while N1 Δ is +3.9 / −3.1 / **−8.9**. 23 Dec 232 → 219 (band). 29 Dec – 2 Jan booked. 3–31 Jan £5,363 (£5,486, Reyhan −2%) vs P50 £4,902 / P75 £6,137. 13 and 19 EW identical on 23 of 60 dates (10 yesterday).

### 3e. P05, Scott Ellis NYE, P20, P14 (numbers only)
- **P05 new stay 12–21 Jan (Airbnb, 9 n, made 8 Dec): total £1,917.74 (£213.08/n), of which cleaning £195 in `reservations.csv` → room £1,722.74 (£191.42/n) if the total includes cleaning (not verified).** PriceLabs/Smoobu for those nights in the 7 Dec snapshot: 358 / 362 / 369 / 384 / 391 / 357 / 350 / 350 / 356 = **£3,277**; × 0.85 (policy Weekly) = **£2,785.45**; × 0.85 × 0.9 (hidden layer) = £2,506.91. **Total paid = 0.585 × PriceLabs, 0.688 × after Weekly, 0.765 × after Weekly and 0.9**; room-only 0.618 × after Weekly. Market on the 9 nights: St John's Wood mixed P25 £2,294 / **P50 £3,002** / P75 £4,116, est. 4 BR £3,452; Δ −4.2 to +5.1 (avg +1.7), occ 20.2%. **Paid total −£376 vs mixed P25, −£1,084 vs P50; even P50 × 0.85 = £2,551.70 is £634 above what was paid** (paid vs list, not like-for-like). Today PriceLabs shows those booked nights at £3,658 (+11%).
- **P05 7–11 Jan +11%** (OBA ≈ −10% → 0% after the booking, `reason` 7 Jan): 415 / 431 / 438 / 406 / 399 = **£2,089** (£1,877) vs mixed P50 £1,690 / **P75 £2,325**, est. 4 BR £1,943; Δ +4.2 / +6.3 / +9.6 / +6.2 / −1.7. Supported: above P50 and est. 4 BR, under P75, in a submarket +5.6 vs STLY for January. January open (16 n) £6,650 vs P50 £5,436; 0 under P50; Δ avg +6.7. Orphans 21 Dec **1,993** (1,918) and 29 Dec **2,435** (2,507), min 1, vs mixed P75 679 / 805.
- **3588993 Scott Ellis NYE 29 Dec – 3 Jan: 630 / 602 / 603 / 486 / 452 / 322 = £3,095** (yday £3,176, **−£81**; 29 Dec +£10, 30 Dec – 3 Jan −2% to −5%) vs NW8 mixed P25 £1,863 / **P50 £2,495** / P75 £3,167 (**−£72 under P75 in total**; over P75 on 29 Dec 630 vs 608 and 31 Dec 603 vs 571), est. 3 BR £2,395. Δ −4.5 / −3.1 / +3.8 / **+12.3 / +9.4** / +6.1; [pull +0.2 to +1.9]. 9–20 Dec (8 open) £2,715 (flat) vs P50 £2,869 (7 of 8 under P50; Δ avg +6.8). January 4–31 **£7,647** (£7,859, −£212 = Reyhan −4% from 4 Jan) vs P50 £7,782 (17 of 28 under P50); Δ avg +3.8.
- **P20:** own occ 30 70 → 67%. Open Dec: 14–18 Dec 278 / 276 / 269 / 316 / 329 = £1,468 vs mixed P75 £1,348 (Δ −3.0 to −9.8, soft); 26 Dec orphan **580** (583; P75 316). 3–31 Jan £6,352 (£6,337) vs P50 £5,541 / P75 £7,224 / est. £6,206; Δ avg +5.5. EAG 12–14 Jan 209 / 213 / 208 (Δ +7.3 / +6.5 / +8.8).
- **P14:** 60 of 60 nights (9 Dec – 6 Feb) open at **565 every night**, sum £33,900; min 3 (34 n) / 4 (26 n). `pl_kpis`: own occ 0 / 0%; market 43 / 28%.
- P06 (numbers only): one open night, 12 Dec **532** (536), Δ +4.2.
- P04: 9 Dec 118 now `available=False` with no booking status (new block or gap; not verified). 13–15 Dec 146 / 143 / 143 (Δ +6.6 / +2.2 / 0.0) vs P50 158–159. 20–23 Dec 155 / 156 / 155 / 157 vs P50 161–168 (Δ +10.2 / +3.2 / +1.4 / +4.4). January 2–31 £4,059 (£3,962) vs P50 £4,208 (24 of 28 under), market occ 5.4%.

## 4. Demand calendar, next 90 days (8 Dec – 8 Mar)
**Re-checked 8 Dec 2026 ~07:20Z by WebSearch restricted to venue / organiser / official domains** (search summaries, not full page reads). No attendance figure stated in today's results.

| Event | Dates (checked 8 Dec) | Sources |
|---|---|---|
| World Darts Championship, Alexandra Palace (Great Hall) | **Fri 11 Dec – Sun 3 Jan**: R1 11–19 Dec, R2 20–23 Dec, R3/R4 27–30 Dec, QF 1 Jan, SF Sat 2 Jan 19:30, final Sun 3 Jan 20:00 | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC R1](https://www.pdc.tv/news/2026/december/01/2026-27-paddy-power-world-darts-championship-round-one-schedule/) |
| London International Horse Show, ExCeL | **Thu 17 – Mon 21 Dec** (FEI schedule 16–21) | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [FEI PDF](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) |
| Arsenal home, Emirates | Real Madrid (UCL) **Wed 9 Dec 20:00**; Bournemouth **Sun 13 Dec 14:00**; Man Utd **Sun 20 Dec 16:30**; Ipswich **Sat 2 Jan 15:00**; Brentford **Tue 5 Jan 19:30**; Newcastle **Sat 23 Jan** (15:00 vs 17:30 conflict); Sabah (UCL) **Wed 27 Jan 20:00** | [rearranged](https://www.arsenal.com/news/four-premier-league-games-in-december-rearranged-aEZa13B0GnMw), [festive](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl), [residents](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents), [hospitality](https://hospitality.arsenal.com/upcoming-events) |
| The O2 arena | Ocean Colour Scene 9 (one page 10); Pete Tong 11–12; RnB Winter Ball 13; McLaren LIVE 14; Don Toliver 15 (one listing 16); The Darkness 16; Greg Davies 17 (some 18); Kasabian 18 (some 19); Culture Club / Amr Diab 19–20 (some listings only); **Disney On Ice 24 Dec – 3 Jan** | [O2 arena](https://www.theo2.co.uk/events/venue/the-o2-arena) |
| NYE fireworks | **Thu 31 Dec 20:00 – Fri 1 Jan 00:30**; Ticketmaster only; final batch on sale | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| EAG Expo / EAG360, ExCeL | **Tue 12 – Thu 14 Jan** | [ExCeL](https://www.excel.london/whats-on/eag-expo-2026), [eagexpo.com](https://www.eagexpo.com/) |
| London Art Fair, BDC N1 | **19–24 Jan** (preview Tue 19; public 20–24) | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [opening hours](https://www.londonartfair.co.uk/opening-hours/) |
| MegaCon Live, ExCeL | **Sat 23 – Sun 24 Jan** | [ExCeL](https://www.excel.london/whats-on/megacon-live) |
| Cisco Live EMEA, ExCeL | **8–12 Feb** (ExCeL page 7–12) | [Cisco](https://www.ciscolive.com/emea.html), [ExCeL](https://www.excel.london/visitor/whats-on/cisco-live-2027) |
| England v France, Allianz Stadium | **Sun 14 Feb 15:10** (one lineups page "venue TBC") | [Six Nations](https://www.sixnationsrugby.com/en/news/1215782/everything-you-need-to-know-about-the-2027-guinness-mens-six-nations), [England Rugby debenture](https://help.englandrugby.com/support/solutions/articles/103000348730-when-can-i-buy-my-debenture-seats-for-the-guinness-six-nations-2027-) |
| Not re-checked today (UNVERIFIED) | West Ham home games; Winter Wonderland (P03/P06 blocked anyway); BDC droidcon 10–11 Dec, Adventure Travel Show 9–10 Jan, Garden Press 16 Feb, Workspace Design Show 24–25 Feb; Kehlani O2 | – |

**VENUES** (`seeker-estates/build/properties.py`, md5 `f739399a…`, unchanged): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06; Emirates → P08. P20, P12, 3588993 and Eagle Wharf are not in VENUES (mapped by proximity).

| Nights | Event | Venue | Open properties | Effect (Δ) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| 9 Dec | Arsenal v Real Madrid 20:00; OCS O2 | Emirates / O2 | none open (13 / 19 EW booked; P04 unavailable 118) | N1 0.0 | – | n/a |
| 12–13 Dec | Darts R1; Pete Tong 12, RnB Winter Ball 13 | Ally Pally / O2 | P11; P04 13 | P11 −3.6 / +0.4; P04 +6.6 | P11 £452 vs P50 £500; **P04 146 vs 137.0** | P11 under P50; P04 yes (+£9.0) |
| 13 Dec | Arsenal v Bournemouth 14:00 | Emirates | 19 EW | −0.3 normal | 212 vs 228.4 | no (−£16.4), normal demand |
| 14–17 Dec | Darts R1; McLaren 14, Don Toliver 15, Darkness 16, Greg Davies 17 | Ally Pally / O2 | P11; P20 14–17 | P11 −8.1 / −7.0 / −5.5 / −4.8; P20 −7.9 / −7.9 / −9.1 / −9.8 **soft** | **P11 176 / 179 / 185 / 198 vs 228.8**; **P20 16 Dec 269 vs 301.3**; 17 Dec 316 | **P11 no; P20 16 Dec no**; P20 17 Dec yes |
| 17–21 Dec | Horse Show; Kasabian 18 | ExCeL / O2 | P20 17–18; P04 20–21 | P20 −9.8 / −3.0; **P04 +10.2 / +3.2** | P20 316 / 329 vs 301.3; **P04 155 / 156 vs 160.2** | P20 yes; **P04 no (−£5.2 / −£4.2)** |
| 18–21 Dec | pre-Christmas weekend; Darts R1/R2 | – | P13, 3588993, P12, EW | SB +0.9 / +3.2 / +7.7 / +1.5; NW8 +4.9 / +10.8 / +3.9 | P13 193 / 207 / 195 / 201 vs 192.6 (18–21 fortnight) | yes vs fortnight now (gap −0.4 to −14.4) but under P50 4 of 4 |
| **20 Dec** | **Arsenal v Man Utd 16:30**; Darts R2 | Emirates / Ally Pally | 13 EW, 19 EW | **+11.2** | 13 EW 221 vs 225.4; 19 EW 221 vs 224.3 | **no (−£4.4 / −£3.3)** |
| 22–23 Dec | Darts R2 to 23; engine band step | Ally Pally | P04, P12, 13 EW; P11 23 | P04 +1.4 / +4.4; P12 −18.0 / −23.8; N1 +5.2 / +0.4 | P04 155 / 157 vs 160.2; P11 238 vs 228.2 | P04 no (−£5.2 / −£3.2); P11 yes (+£9.8) |
| 15–27 Dec | (P12 open if continuing) | – | P12 | Δ avg −15.0 | £3,611 vs P50 £2,917 / P75 £3,607 | over-priced vs a soft market |
| 23–25 Dec | Darts R2 23; Disney On Ice from 24 | Ally Pally / O2 | P11; 13 EW | P11 −0.7 / −2.6 / −12.5 | P11 238 / 262 / 270 vs 228.2 | yes (+£10 to +£42) |
| 26 Dec | Disney On Ice | O2 | P20 | −2.0 | 580 vs 304.6 | yes (orphan) |
| 27 Dec – 3 Jan | Darts R3–final; NYE 31 Dec; Disney On Ice | Ally Pally / Embankment / O2 | 19 EW 30 Dec – 6 Jan; 3588993 29 Dec – 3 Jan; P05 29 Dec | N1 −0.9 to +4.9; NW8 −4.5 to +12.3 | 19 EW £1,950 vs P75 £1,936; 3588993 £3,095 vs P75 £3,167 | yes (both at ≈ P75) |
| 2 Jan | Arsenal v Ipswich 15:00; Darts SF | Emirates / Ally Pally | 19 EW | +3.8 | 268 (P75 234) | yes |
| 3 Jan | Darts final | Ally Pally | P11 | +0.5 normal | 180 vs 181.7 | **no (−£1.7)** |
| 5 Jan | Arsenal v Brentford 19:30 | Emirates | 13 EW, 19 EW | −2.2 | 191 vs 182.4; 195 vs 186.3 | yes |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 **+7.3 / +6.5 / +8.8**; P04 −2.4 / −0.3 / +4.6 | P20 209 / 213 / 208 vs 215.4; P04 141 / 142 / 144 vs 145.3 | **P20 no (−£6.4 / −£2.4 / −£7.4)**; P04 no (−£4.3 / −£3.3 / −£1.3) |
| 19–24 Jan | London Art Fair | BDC N1 | 13 EW, 19 EW | −6.0 to +0.9 soft | 182–201 vs 184.2 / 187.8 | yes except 24 Jan (−£2.2 / −£1.8) |
| 23 Jan | Arsenal v Newcastle | Emirates | EW | −0.9 | 197 / 201 vs 186.6 / 190.4 | yes |
| 23–24 Jan | MegaCon Live | ExCeL | P20 | +7.1 / +4.0 (7 Dec pull) | 239 / 212 vs 214.9 | 23 yes; 24 no (−£2.9) |
| 27 Jan | Arsenal v Sabah (UCL) | Emirates | EW | +6.6 | 192 / 196 vs 185.8 / 188.3 | yes |
| 8–12 Feb | Cisco Live | ExCeL | P20, P04 | – | P20 253–287 vs 242.9; P04 168–181 vs 159.9 (`final_price`) | yes |
| **14 Feb** | **Valentine's (Sun) / England v France 15:10** | – / Twickenham | P05; P13; EW | N1 −5.0 | P05 428 vs 438.6; P13 226 vs 225.5; EW 222 vs 230.2 (`final_price`) | **P05 no (−£10.6)**; P13 yes; EW no (−£8.2, soft) |

## 5. Missed compression (same method and 17 Nov event set, nights 9 Dec – 17 Jan)
`analyse08.py`; `cmp08.py` on `m07/out07.txt` vs `m08/out08.txt`. All 10 nights bookable (`available=True`), PriceLabs = Smoobu.

| Ref | Night | Event | Ours 8 Dec (7 Dec) | Fortnight (7 Dec) | Gap £ (7 Dec) |
|---|---|---|---|---|---|
| **P11** | **14 Dec** | Darts R1 | 176 (168) | 228.8 (213.7) | **52.8** (45.7) |
| **P11** | **15 Dec** | Darts R1 | 179 (170) | 228.8 (213.7) | **49.8** (43.7) |
| **P11** | **16 Dec** | Darts R1 | 185 (175) | 228.8 (213.7) | **43.8** (38.7) |
| **P11** | **17 Dec** | Darts R1 | 198 (178) | 228.8 (213.7) | **30.8** (35.7) |
| **P20** | **16 Dec** | Darkness / Horse Show block | 269 (277) | 301.3 (307.7) | **32.3** (30.7) |
| P04 | 20 Dec | Christmas block (Horse Show ExCeL) | 155 (161) | 160.2 (155.9) | 5.2 (priced, −5.1) |
| P04 | 21 Dec | Christmas block (Horse Show ExCeL) | 156 (163) | 160.2 (155.9) | 4.2 (priced, −7.1) |
| P04 | 22 Dec | Christmas block (no venue event) | 155 (162) | 160.2 (155.9) | 5.2 (priced, −6.1) |
| P04 | 23 Dec | Christmas block (no venue event) | 157 (201) | 160.2 (155.9) | 3.2 (priced, −45.1) |
| P11 | 3 Jan | Darts final | 180 (174) | 181.7 (172.9) | 1.7 (priced, −1.1) |
| | | **Total, same event set** | | | **10 nights / £229.0** (7 Dec **6 / £194.7**) |
| | | Verified venue-event nights only (excl. P04 22–23 Dec) | | | 8 / £220.6 |

**Change vs yesterday: +4 nights, +£34.3.**
- **Out:** P04 8 Dec (Kehlani, UNVERIFIED; £0.2) — night passed.
- **In: P04 20–23 Dec (+4 n, +£17.8).** Prices fell 161 / 163 / 162 / 201 → 155 / 156 / 155 / 157: **Reyhan's −5% DSO on 7–26 Dec (7 Dec 09:53Z)** on all four, plus the 15-day band step on 23 Dec. The fortnight rose 155.9 → 160.2 because 7 Jan jumped 132 → 166 (30-day boundary). Barking Δ +10.2 / +3.2 / +1.4 / +4.4: these are the compression-leaning nights the −5% hit.
- **In: P11 3 Jan (+1 n, +£1.7):** 174 → 180, but the fortnight (4–10 Jan) rose 172.9 → 181.7 (7 Jan 160 → 192; −8% → −5% DSO).
- **P11 14–17 Dec: +£13.4.** Event nights rose +£47 in total (OBA band after the rebook; 17 Dec also Reyhan's 17–18 Dec override), but the fortnight rose +£15.1 per night: 9–11 Dec (now booked) 217 / 221 / 257 replaced 8 Dec 201, 18 Dec 215 → 240, booked 19–22 Dec +£15–20 each.
- **P20 16 Dec: +£1.6** (277 → 269; fortnight 307.7 → 301.3).
- Check: −0.2 + 17.8 + 1.7 + 13.4 + 1.6 = **+£34.3**.
- **Read: P11 darts R1 is still £221 under the Camden mixed P50 (14–18 Dec), now just above P25 (+£24). The new missed nights are P04 Christmas-week nights cut by a manual −5% DSO on a Barking market that is 1–10 points above STLY.**

**Not counted** (outside the 17 Nov set, after 17 Jan, or unverified):
- 13 EW / 19 EW **20 Dec Arsenal v Man Utd (Δ +11.2): £4.4 / £3.3** (yday 13 EW priced +£2.9, 19 EW £9.5). 19 EW 13 Dec Arsenal v Bournemouth (Δ −0.3): £16.4.
- P20 EAG 12 / 13 / 14 Jan **£6.4 / £2.4 / £7.4** (Δ +7.3 / +6.5 / +8.8, verified; yday 3.6 / priced / 3.6); P04 EAG £4.3 / £3.3 / £1.3.
- P20 MegaCon 24 Jan £2.9; EW Art Fair 24 Jan £2.2 / £1.8 (soft); P05 14 Feb £10.6; EW 14 Feb £8.2 (soft).
- P13 18–21 Dec now priced vs the 18–21 block fortnight (192.6; gaps −0.4 / −14.4 / −2.4 / −8.4) only because 23 Dec (booked) fell; all 4 still under mixed P50 (−£196) and 2 under P25.

**Larger under-market items outside the headline:**
- **P11 12–18 Dec: £1,430, −£269 vs Camden mixed P50 (7 of 7 under); January −£688 vs P50 (28 of 28).**
- **P13 3064856 9–21 Dec: £1,835, under the mixed P25 on 6 of 10 open nights (−£463 vs P50); 9 Dec 139 vs P25 176.**
- **P05 12–21 Jan sold at £1,917.74 total vs mixed P25 £2,294 / P50 £3,002 on those nights.**
- P04 January £4,059 vs P50 £4,208 (24 of 28 under; market occ 5.4%).

**Priced above the market:** 13 EW 23–28 Dec (£1,556, over P75 on 5 of 6; 24–26 Dec +10% Reyhan into Δ +3.9 / −3.1 / −8.9); 19 EW 30 Dec – 2 Jan (over P75 4 of 4, total at P75 after −10%); P12 15–27 Dec (£3,611, over P75 on 6 of 13, Δ avg −15.0); P20 14–18 Dec (+£120 over P75, Δ −3.0 to −9.8); orphans P05 21 / 29 Dec (1,993 / 2,435) and P20 26 Dec (580); 3588993 29 / 31 Dec (over P75 by £22 / £32).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived; summary horizon not stated). Daily percentiles mix bedroom counts (Camden 1–3 BR, SB 2–3, Mile End 2–3, P05 3–5, N1 0–2, NW8 2–4), so all est. matched / "where it should sit" figures are ESTIMATES. Market percentiles are list prices; comparisons with paid amounts (P05 new stay, EW `booked_adr`) are not like-for-like. No Market Dashboard or Competitor Listings pulled. Not pulled: 3593001 (same coordinates as 3593000), 3090701 (uses 3064856), P14, P09, P02/P03/P07/P08/P10, P15–P19.
2. **Causes:** `reason` pulled for P13 (15 / 23–24 Dec, 6–7 Jan), P11 (15 / 23 Dec), 19 EW (31 Dec), P05 (7 Jan) only. Yesterday's OBA values are back-calculated from `last_price` (estimates). P04 23 Dec, P12 21–25 Dec (fell despite +2%), 13 EW 23 Dec not re-pulled. "24 Dec / 8 Jan step tomorrow" is a forecast. The % on Reyhan's P11 17–18 Dec override is not shown in the log (no `price` field).
3. **P05 stay:** whether `total_gbp` includes the £195 cleaning, and which Airbnb rules produced 0.585 × PriceLabs, NOT CHECKED (channel agent). Booking time on 8 Dec vs the 06:48Z push not known.
4. **P04 9 Dec:** `available=False` with no booking status — block or gap rule NOT CHECKED.
5. **P12:** handback vs continuing still unconfirmed (a 28 Dec – 6 Jan Booking.com stay made 3 Dec is in `reservations.csv`); Airbnb / Smoobu status from 15 Dec NOT CHECKED here.
6. **Events:** domain-restricted search summaries, not page reads. Open conflicts: O2 Greg Davies 17 vs 18, Kasabian 18 vs 19, Don Toliver 15 vs 16, OCS 9 vs 10; Arsenal v Newcastle 15:00 vs 17:30; Cisco 7–12 vs 8–12 Feb; one Six Nations page "venue TBC". West Ham, BDC events and Kehlani not re-checked today. No attendance figure confirmed today.
7. **Push timing (06:48Z batch):** `get_user_logs` 7–8 Dec shows only DSO edits (last 09:57Z on 7 Dec), no push/sync entries — consistent with no manual Sync Now in the logs, but whether `push_price` is logged for nightly jobs is NOT CHECKED.
