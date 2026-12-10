# Market & demand calendar: run D = 2026-12-10 (window 10 Dec 2026 – 9 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07, P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. P06 is still listed as an intentional block but is selling (two stays made 8 Dec) — numbers only; whether it is meant to reopen is a Corentin item.
- **PriceLabs calls today** (read-only, one per message, 07:05–07:20Z; no write, sync or refresh tool):
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3064196 (P11), 3064856 (P13), 2699998 (P12), 3593000 (N1), 3588993, 3166592 (P05), 3562176 (P04), 3547481 (P20), 3288517 (P06), 3320302 (P01). Each: listing_id matches, `all_operations_ok=true`, source NL, 540 stay dates from 13 Jun 2026. Saved as `scratchpad/m10/neigh_<id>.json`.
  - `get_user_logs` (listing, 9–10 Dec): **24 entries, all Reyhan**: 11 from 9 Dec 00:19–00:23Z (in yesterday's section) and **13 new from 9 Dec 15:30–15:32Z** (§2). **None on 10 Dec.**
  - `get_listing_prices reason=true`: P12 24–26 Dec; P11 18 Dec, 25–26 Dec; P06 13 Dec, 25 Dec; 19 EW 31 Dec; P20 26 Dec; 3588993 5 Jan.
- **`market.csv`:** `data/snapshots/2026-12-10/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 9 Dec (md5 of the first 212 lines = 9 Dec file, `1bc27b92…`) and appended **11 rows** (same 9 compsets + N1 1 BR / 2 BR) → **223 lines** (`scratchpad/m10/wmarket10.py`).
- **Prices:** `prices.csv` 10 Dec, column `pricelabs_price`, covers **11 Dec – 8 Feb**; "yday" = the 9 Dec `prices.csv`. After 8 Feb the figure is PriceLabs `final_price` from neighbourhood data (labelled). PriceLabs = Smoobu within £2 on open nights (pull notes).
- **Refresh times matter today** (`last_refreshed_at` in the raw price files): P11, P06, 3588993, 13 EW, 19 EW refreshed **10 Dec 00:33–00:37Z**; **P12 9 Dec 15:30:20Z, P13 and its twin 15:31:25Z, P20 15:32:29Z, P04 15:32:46Z** (each triggered by Reyhan's 15:30–15:32Z edits), **P05 9 Dec 07:32:50Z**, Bayswater 9 Dec 19:00Z. So P12, P13, P20, P04 and P05 have **not yet been re-priced with today's horizon**. Each listing seems to refresh about 24 h after its last refresh (00:20→00:33Z, 06:12→06:29Z, 05:32→05:53Z). That is an inference from timestamps, not checked.
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). **[pull]** = occupancy change vs the 9 Dec pull. Compression ≥ +5, soft ≤ −2.
- **est. matched** = mixed daily P50 × (bedroom summary P50 ÷ mean mixed P50 11 Dec – 3 Jan) (`fac10.py`): P04 1.03, P13 0.85, P11 1.05, P05 1.13, P20 1.12, P12 0.91, 3588993 0.95, P06 0.96, P01 1.11, N1 1 BR 0.87. **These are estimates.**
- **Fortnight method unchanged** (`analyse10.py` / `cmp10.py` = the 9 Dec scripts with the cut-off moved to 11 Dec, the first date in `prices.csv`). Other runs: `d10.py`, `gen.py`, `mine.py`, `q1.py`, `q3.py`, `ew10.py`; output `scratchpad/m10/out10.txt`.

## 1. Submarket table
Prices are P25 / **P50 / P75** (n) from the 10 Dec `market.csv` rows (`p25`–`p75`, PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ is `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 10 Dec `market_occupancy_next_30/60`). Our occ is `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (9 Dec) | P25 / **P50 / P75** £ (n) | P50 9 Dec | Our occ 30/60 (9 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 49 / 34% (50 / 34) | 138 / **171 / 208** (186) | 172 | 13 EW 33 / 17% (37 / 18); 19 EW 37 / 18% (40 / 20) |
| Camden | P11 | 2 | 44 / 30% (45 / 30) | 233 / **293 / 324** (176) | 294 | 53 / 27% (57 / 28) |
| Shepherd's Bush | P13 | 2 | 45 / 29% (45 / 29) | 184 / **214 / 266** (114) | 214 | 50 / 25% (50 / 25) |
| St John's Wood | P05 | 4 | 49 / 33% (49 / 33) | 448 / **564 / 695** (95) | 565 | 73 / 60% (73 / 58) |
| NW8 | 3588993 Scott Ellis | 3 | 45 / 28% (45 / 28) | 308 / **376 / 474** (142) | 373 | 37 / 18% (40 / 20) |
| Barking | P04 | 2 | 27 / 16% (27 / 16) | 140 / **170 / 210** (91) | 170 | 60 / 30% (60 / 30) |
| Canary Wharf | P20 | 2 | 36 / 24% (37 / 24) | 213 / **251 / 309** (148) | 252 | 63 / 43% (67 / 43) |
| Canary Wharf (handback) | P01 | 2 | 38 / 25% | 216 / **260 / 326** (145) | 262 | 100%* |
| Mile End | P12 | 2 | 41 / 27% | 162 / **204 / 241** (121) | 204 | 50 / 25% |
| Marylebone (numbers only) | P06 | 2 | 46 / 31% (47 / 32) | 322 / **412 / 526** (216) | 414 | 73 / 87%* |
| Primrose Hill (numbers only) | P14 | 1 | 42 / 28% (`pl_kpis` only) | no row | – | 0 / 0% |
| Bayswater / Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P03 / P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 53/38, 47/31, 28/18, 49/34, 39/25, 32/21 | no row | – | 100%* |

\* Handback or block. P15–P19 are not in PriceLabs.

**Markets flat overnight:** bedroom P50s −£2 to +£3, market occ 30 down 0–1 point (window roll).

### Demand by submarket and period (10 Dec pull)
Mean market occ, (mean Δ vs STLY), mean mixed P50, [occ change vs the 9 Dec pull].

| Submarket (ref) | 11–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 58.1% (+4.3), £189 [+1.6] | 55.8% (−2.8), £211 [+0.3] | 23.3% (−1.9), £168 [+0.3] | 14.3% (**−5.9**), £173 | 11.1% (−3.6), £188 |
| Camden (P11) | 44.7% (−2.8), £258 [**+0.9**] | 55.6% (−2.7), £327 [+0.7] | 19.9% (+3.6), £197 [0.0] | 15.4% (+6.4), £219 | 15.2% (+12.7), £237 |
| Shepherd's Bush (P13) | 51.7% (−2.2), £235 [+1.4] | **63.6% (+5.1)**, £290 [+0.1] | 15.8% (+0.5), £199 | 10.2% (+1.6), £205 | 10.3% (+7.3), £212 |
| St John's Wood 3–5 BR (P05) | 51.5% (+0.4), £466 [0.0] | 64.1% (+1.3), £583 | 23.4% (**+5.8**), £341 | 16.3% (+5.6), £360 | 13.3% (+9.4), £386 |
| NW8 2–4 BR (3588993) | 47.9% (+4.7), £371 [+0.1] | 60.9% (+1.0), £460 [+0.7] | 18.7% (+4.5), £279 [−0.1] | 12.5% (+3.6), £290 | 9.4% (+6.5), £315 |
| Barking (P04) | 30.4% (+4.6), £162 [+0.1] | 43.4% (**+9.0**), £173 [+1.0] | 7.4% (+1.2), £150 | 5.0% (+0.9), £157 | 2.9% (+1.3), £157 |
| Canary Wharf (P20) | 44.5% (−6.2), £218 [+1.6] | 48.7% (+0.6), £242 | 15.4% (+4.9), £189 | 8.3% (+2.5), £206 | 4.6% (−2.4), £210 |
| Canary Wharf (P01 compset) | 43.6% (−7.0), £226 [+1.4] | 49.5% (+0.3), £255 | 15.7% (+4.9), £200 | 8.6% (+1.8), £216 | 4.6% (−4.4), £217 |
| Mile End (P12) | 38.1% (**−8.0**), £216 [**−1.2**] | 40.6% (**−22.1**), £242 [−0.4] | 14.9% (**−7.2**), £187 | 10.9% (−1.1), £194 | 9.3% (+1.1), £204 |
| Marylebone (P06) | 50.9% (+2.0), £408 [−0.1] | 55.5% (−3.2), £480 [+0.3] | 18.4% (+0.7), £311 | 12.3% (+1.6), £332 | 10.0% (+5.2), £352 |

Same pattern as the last five days: Barking and Shepherd's Bush lead Christmas, St John's Wood/NW8/Canary Wharf lead January, and Mile End is weakest. **Mile End is the only submarket to slip against yesterday's pull** (11–24 Dec −1.2; P12's nights 15–23 Dec −1.0 to −3.1). Every other period moved −0.1 to +1.6 points.

## 2. 25 Dec: engine step, not market. P12 "held" because it has not been re-priced.
**Market on 25 Dec, all 10 compsets vs the 9 Dec pull: occupancy −0.2 to +0.9 points, mixed P50 −£5 to +£10** (`q1.py`). 24 Dec −0.3 to +0.9; 9 Jan −0.6 to +0.3; 10 Jan −0.7 to +0.6. None of the drops come from the market.

**Mechanism (`reason`):**
- **P11 25 Dec 285 → 238:** OBA **0% → −15%** (0–15-day band). Seasonality −9%, demand −2%, Reyhan's DSO +9% still on. Pre-OBA price 256 vs ≈261 yesterday (−2%). Forecast was ≈257 on a −10% band, but **P11's 0–15 band deepened from −10% to −15% overnight** (18 Dec `reason` OBA −15%; own occ next 30 57 → 53%).
- **P06 25 Dec 485 → 412:** OBA **+5% → −10%**. Seasonality +4 → +2%, demand +4 → +5%, Reyhan's DSO +20% unchanged.
- **13 EW 25 Dec 268 → 234 (−12.7%)**, matching the forecast of 236–238. **19 EW and 3588993 25 Dec are Booked** (227 / 419), so no revenue effect.
- **P12 25 Dec 310 → 311:** `last_refreshed_at` **2026-12-09T15:30:20Z**, 20 s after Reyhan's 15:30:02Z P12 edit. At that time 25 Dec was 16 days out, so `reason` still shows OBA **+0%** and DSO +9% (Reyhan, 9 Dec 00:19Z). On 24 Dec (inside 15 days) OBA is **−5%**. **P12 has not been re-priced since, so its step has not happened yet. It is not resisting the step.**

**Where 25 Dec sits now (mixed daily percentiles, Nearby Listings):**

| Ref | 25 Dec (9 Dec) | Status | P25 / **P50** / P75 | est. matched | Δ STLY [pull] | Where |
|---|---|---|---|---|---|---|
| P11 | **238** (285) | open, min 2 | 238 / **297** / 399 | 312 | −12.1 [+0.1] | **at P25**, −£59 vs P50 |
| 13 EW | **234** (268) | open, min 3 | 166 / **199** / 249 | 173 | −4.5 [+0.5] | between P50 and P75 (+£35 vs P50) |
| P06 (numbers only) | **412** (485) | open, min 2 | 340 / **468** / 575 | 449 | −9.1 [+0.5] | between P25 and P50 (−£56) |
| P12 | 311 (310) | open, min 3 | 192 / **239** / 287 | 217 | **−30.7** [−0.2] | **+£24 over P75**, not re-priced yet |
| 3588993 | 419 (446) | Booked | 336 / 436 / 558 | – | −1.4 | no revenue effect |
| 19 EW | 227 (245) | Booked | 166 / 199 / 249 | – | −4.5 | no revenue effect |
| P14 | 565 | open | no row | – | – | numbers only |

**Forecast for tomorrow (11 Dec). Estimates, not facts.**
- **26 Dec moves into the 0–15 band.** Open: **P06 507 → ≈ £435** (OBA +5 → −10, same as 25 Dec; P50 475). **13 EW 258 → ≈ £225** (25 Dec ratio 0.873; P50 206 / P75 259). **P12 315 → ≈ £300 and 25 Dec 311 → ≈ £296 at P12's next refresh** (0–15 band −5%; both stay over P75 285 / 287). **P20 562:** 0–15 band size NOT CHECKED (file from 9 Dec 15:32Z). Booked on 26 Dec: P11 (26 Dec – 3 Jan), 3588993, 19 EW.
- **10 Jan crosses the 30-day boundary.** P11 151 → ≈ £175 (9 Jan did 174 → 202, +16%). 13 EW 173 → ≈ £181 (9 Jan 177 → 185). 3588993 239, 19 EW 173 and P05 412 ≈ flat (their 9 Jan was flat). **P12, P13, P20 and P04 have not crossed 9 Jan yet** (not refreshed). Their 9 Jan "falls" in the pull notes are Reyhan's new −5% January DSO, not the boundary (below). At the next refresh, expect 9 and 10 Jan to rise roughly in line with their 8 Jan step yesterday: P04 ≈ +18%, P12 ≈ +6%, P20 ≈ +6%, P13 ≈ flat.

**Reyhan's 9 Dec 15:30–15:32Z edits (new since yesterday's section; `get_user_logs`):**
- P12 **2 Jan – 28 Feb −5%**
- P13 3064856 (copied to 3090701 and Vrbo) **13–18 Dec +1% min 2**, **2–31 Jan −5% min 3**, **1–28 Feb −5%**
- P20 **1–31 Jan −5% min 3**
- P04 **2–31 Jan −5% min 3**

These are new PriceLabs discounts. They go against "cut PriceLabs discounts", so they are a confirm-or-revert item for Corentin, not a new proposal. Effect on open January nights:

| Listing | Open Jan nights | Total now (9 Dec) | Change | Market comparison | Jan Δ STLY |
|---|---|---|---|---|---|
| P04 | 28 | £3,987 (£4,084) | −£97 | 23 of 28 under P50 | +0.8 |
| P20 | 28 | £6,184 (£6,421) | −£237 | still over P50 £5,265 | **+4.7** |
| P13 | 29 | £5,107 (£5,267) | −£160 | 29 of 29 under P50 (−£642) | +0.6 |
| P12 | 26 | £5,318 (£5,464) | −£146 | over P50 £4,803 | −7.0 |

The −5% fits P12's soft January (Δ −7.0). P20 and P04 are being cut into a January that is above STLY.

## 3. Existing units

### 3a. P11 Camden: 11–24 Dec −5 to −8% is PriceLabs OBA, not NW1 softening
- **Market:** Camden occupancy on every night 11–25 Dec moved **−0.3 to +4.3 points vs yesterday's pull**, and mixed P50 moved −£1 to +£1. The 11–24 Dec period is +0.9. Camden is still below STLY (−2.8 for 11–24 Dec), as it has been all week, but it did not soften overnight.
- **Engine (`reason` 18 Dec):** OBA **−15%** (yesterday's 0–15 band was −10%), seasonality −8%, demand **+4%** → 233 (`last_price` 252). Pre-OBA ≈ 280 → 274 (−2%, estimate). Driver: own occ next 30 57 → 53% as the window rolled (no booking changed). The same step hit the booked nights 11–13 and 19–22 Dec (no revenue effect).

| Nights (open) | Ours today (yday) | Mixed P25 / **P50** / P75; est. 2 BR (×1.05) | Δ STLY; [pull] | Read |
|---|---|---|---|---|
| **Darts R1 14–18 Dec** | 174 / 175 / 181 / 192 / 233 = **£955** (£1,030, −£75) | 943 / **1,194** / 1,495; ≈ 1,254 | −7.3 / −5.8 / −5.1 / −4.7 / −4.0; [+0.1 to +0.9] | **−£239 vs P50, 5 of 5 under P50; now only £12 over P25** (14 Dec 174 under P25 178) |
| 23–25 Dec | 228 / 216 / 238 = **£682** (£763) | 667 / **848** / 1,121; ≈ 890 | +0.6 / −2.5 / −12.1 | −£166 vs P50; 24 Dec 216 under P25 222; 25 Dec at P25 |
| January 4–31 (28 open) | **£4,852** (£4,838; 9 Jan 174 → 202) | 4,514 / **5,446** / 6,956; ≈ 5,718 | avg **+3.5** | 26 of 28 under P50 (−£594); 5 under P25 |

Where P11 should sit, based on the market: darts R1 at P25–P50 (£943–£1,194). Today's £955 is at the floor of that range. January is above STLY (+3.5), which supports P50 (≈ +£594).

### 3b. P06 Marylebone (numbers only; policy block listing now selling)
**11 Dec is Booked** in `prices.csv` (349), so the open nights are 12–16 Dec and 24–26 Dec. **Cause (`reason` 13 Dec):** OBA **−10%**, demand −5%, seasonality 0, Reyhan DSO +15% → 351 (`last_price` 380). Own occ next 7 43 → 29%. On 25 Dec, OBA +5 → −10 (§2). Market on these nights vs yesterday's pull: −0.5 to +0.6 points, P50 −£5 to +£1. **Not market.**

| P06 open nights | Ours today (yday) | Mixed P25 / **P50** / P75 | est. 2 BR (×0.96) | Δ STLY | Where |
|---|---|---|---|---|---|
| 12–16 Dec | 401 / 351 / 324 / 338 / 333 = **£1,747** (£1,877, −£130) | 1,474 / **1,881** / 2,465 | 1,806 | −1.0 / +3.6 / +2.6 / +5.8 / +2.8 | −£134 vs P50; 4 of 5 under P50; none under P25 |
| 24–26 Dec | 390 / 412 / 507 = **£1,309** (£1,389, −£80) | 1,032 / **1,403** / 1,737 | 1,347 | +0.5 / **−9.1 / −8.2** | −£94 vs P50; 24/25 Dec under P50 (−£70 / −£56); 26 Dec +£32 over P50 (DSO +15%; still in the 16–30 band until tomorrow) |

Since yesterday the P06 open nights have moved from at-P50 to between P25 and P50. 26 Dec is forecast at ≈ £435 tomorrow (−£40 vs P50).

### 3c. Eagle Wharf N1 (unmapped; base 295, min 165)
- **19 EW 31 Dec 356 → 317 (`reason`):** seasonality −16%, demand **+31%** (str), **OBA −15%** (yesterday ≈ −5%, back-calculated from `last_price` 356; estimate), and Reyhan's DSO **+15% still on** (min 4). **So the reversal comes from the OBA band; Reyhan's +15% is still in place.** Own occ next 7 57 → 43%. N1 31 Dec: occ −0.5 vs pull, Δ +2.7, P50 219 → 218.
- 19 EW **30 Dec – 2 Jan: 288 / 317 / 263 / 246 = £1,114** (£1,232, −£118) vs N1 P25 £683 / P50 £836 / **P75 £1,076**. **Still +£38 over P75 in total**; over P75 on 30 and 31 Dec (31 Dec +£31). The 30 Dec – 8 Jan block (10 n) is £2,176 (£2,359), with 3–8 Jan −5 to −6% (Δ −1.3 to −8.2, soft).
- **13 EW 30–31 Dec −6% (311 → 290, 309 → 292): both nights are Booked** (29 Dec – 2 Jan). **No revenue effect.**
- 13 EW open 15–28 Dec (14 n): £3,100 (£3,177) vs P50 £2,716 / P75 £3,310; over P75 on 3 of them; N1 Δ avg +2.2. 25–28 Dec £1,034 vs P75 £1,024 (25 Dec carries Reyhan's +15%; Δ −4.5).

### 3d. 3588993 Scott Ellis: 25 Dec – 8 Jan −5 to −8%
- **25–28 Dec are Booked** (25 Dec 446 → 419, 26 Dec 473 → 440, 27 Dec 529 → 496; no revenue effect). The open nights affected are **2–8 Jan** (445 → 420, 314 → 296, 291 → 272, 288 → 267, 290 → 272, 286 → 268, 296 → 277). 29–31 Dec and 1 Jan *rose* +£2 to +£16.
- **`reason` 5 Jan:** seasonality −22%, demand −8%, **OBA −14%** (yesterday ≈ −8%, back-calculated; estimate), DSO −4% → 267. Own occ next 30 40 → 37%. NW8 on these nights: pull −0.7 to +0.5, Δ **+1.4 to +10.0**. **Engine, not market.**
- **29 Dec – 3 Jan: £3,043** (£3,055) vs P25 £1,851 / **P50 £2,493** / P75 £3,162; over P75 on 2 (29 and 31 Dec). **4–8 Jan: 272 / 267 / 272 / 268 / 277 = £1,356 vs P50 £1,411, now under P50 on 5 of 5** in a market +1.4 to +7.9 vs STLY. 13–20 Dec £2,837 (£2,861) vs P50 £2,863 (5 of 8 under P50; Δ avg +5.7).

### 3e. P12 (handback-aware: no opportunity counted), P20, P14, P13, P05, P04
- **P12 15–27 Dec (if it continues): £3,635** (£3,621) vs mixed P25 £2,345 / P50 £2,881 / **P75 £3,540 → +£95 over P75; over P75 on 7 of 13; none under P50**. est. 2 BR £2,622. Mile End Δ avg **−17.3**, and these nights slipped **−0.2 to −3.1 vs yesterday's pull**. 24–27 Dec £1,221 vs P75 £1,138 (Δ −25.4 to −32.9). Not re-priced since 9 Dec 15:30Z. The 25 Dec +9% (Reyhan) on a night policy treats as handed back is still a confirm-or-revert item.
- **P20 26 Dec £562, the only open night, min 1:** `reason` = seasonality −4%, demand **+11%** → 351; **orphan factor −20%** → 281; OBA 0%; **DSO +100%** → 562 (`uncustomized_price` 342). The +100% override is not in the 9–10 Dec logs; when it was set was NOT CHECKED. Market 26 Dec P25 197 / P50 238 / **P75 309**; Δ −4.3. **£253 over P75, 2.4× P50.** Fortnight 298.6. P20 14–18 Dec £1,441 (£1,467) vs P75 £1,331 (over P75 4 of 5; Δ −2.1 to −11.3, soft). January: see §2 (−5% DSO).
- **P14 (numbers only):** 60 of 60 nights (11 Dec – 8 Feb) open at **£565**, sum **£33,900**; min 3 (33 n) / 4 (27 n). `pl_kpis`: own 0 / 0%; market 42 / 28%.
- P13 3064856 13–21 Dec £1,778 (£1,801) vs P50 £2,066 (9 of 9 under, none under P25). Not refreshed since 15:31Z.
- P05 (not refreshed since 9 Dec 07:32Z): 20 open nights 11 Dec – 31 Jan £12,057 (£11,927) vs P50 £7,335. 13–14 Dec 447 / 448 (+6%, yday 421 / 422; min 2). Orphans **21 Dec 2,057 and 29 Dec 2,470** (yday 1,995 / 2,429), min 1, against mixed P75 £685 / £801. St John's Wood Jan Δ +5.8.
- P04 11–23 Dec unchanged (7 open, £1,109 vs P50 £1,129).

## 4. Demand calendar, next 90 days (10 Dec – 9 Mar)
**Re-checked 10 Dec 2026 ~07:15Z by WebSearch restricted to venue / organiser / official domains** (search summaries, not full page reads). No attendance figure was stated.

| Event | Dates (checked 10 Dec) | Sources |
|---|---|---|
| World Darts Championship, Alexandra Palace | **11 Dec – 3 Jan**. **R1 11–19 Dec**: Ally Pally and PDC agree today, and PDC Fantasy says transfers come "following the conclusion of Round One (Dec 19)", which settles yesterday's 17 vs 19 conflict. R2 20–23 Dec; final Sun 3 Jan 20:00 | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC FAQ](https://identity.pdc.tv/wcfaq), [PDC Fantasy 8 Dec](https://www.pdc.tv/news/2026/december/08/pdc-fantasy-darts-live-for-2026-27-world-darts-championship) |
| London International Horse Show, ExCeL | **Thu 17 – Mon 21 Dec** (FEI 16–21) | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [FEI PDF](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) |
| Arsenal home, Emirates | Bournemouth **Sun 13 Dec 14:00**; Man Utd **Sun 20 Dec 16:30**; Ipswich **Sat 2 Jan 15:00**; Brentford **Tue 5 Jan 19:30**; Newcastle **Sat 23 Jan** (15:00 residents page vs 17:30 tours page); Sabah UCL 27 Jan (not re-seen today) | [festive](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl), [residents](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents) |
| The O2 arena | RnB Winter Ball **13 Dec** (one listing 11–12); McLaren LIVE 14 Dec; Don Toliver **15 Dec**; The Darkness **16 Dec**; Greg Davies **17 Dec**; Kasabian **18 Dec** (one listing 19); **Amr Diab 20 Dec (new)**; **Disney On Ice 24 Dec – 3 Jan** | [O2 arena](https://www.theo2.co.uk/events/venue/the-o2-arena) |
| NYE fireworks | **Thu 31 Dec**; Ticketmaster only; resale from 7 Dec | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| EAG Expo, ExCeL | **12–14 Jan** | [ExCeL](https://www.excel.london/whats-on/eag-expo-2026) |
| London Art Fair, BDC N1 | **19–24 Jan** (preview 19; public 20–24) | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [hours](https://www.londonartfair.co.uk/opening-hours/) |
| MegaCon Live, ExCeL | **23–24 Jan** | [ExCeL](https://www.excel.london/visitor/whats-on/megacon-live) |
| Cisco Live EMEA, ExCeL | **8–12 Feb** (one ExCeL page 7–12) | [Cisco](https://www.ciscolive.com/emea/attend.html), [ExCeL](https://www.excel.london/m/organiser/m/visitor/whats-on/cisco-live-2027) |
| England v France, Allianz Stadium | **Sun 14 Feb 15:10** (ticketing page "KO TBC") | [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027), [Six Nations](https://www.sixnationsrugby.com/en/news/1215782/everything-you-need-to-know-about-the-2027-guinness-mens-six-nations) |
| **England v Italy, Allianz Stadium (new to window)** | **Sat 20 Feb 16:40** | [Six Nations match page](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up), [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000411521-guinness-men-s-six-nations-england-v-italy-saturday-20th-february-2027) |
| UNVERIFIED (seen only in ExCeL "What's on" summary; page ~162 days old) | NoVacancy 24–25 Feb; ESGO 25–27 Feb; Motorsport Expo / London International Motor Show / Car Culture 26–28 Feb; Source Fashion 19–21 Jan; Genomics 27–28 Jan | [ExCeL what's on](https://www.excel.london/whats-on) |
| Not re-checked today (UNVERIFIED) | West Ham home games; Winter Wonderland; BDC Adventure Travel Show 9–10 Jan; England v Scotland 13 Mar (outside window) | – |

**VENUES** (`seeker-estates/build/properties.py`, md5 `f739399a…`, unchanged): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06; Emirates → P08. P20, P12, 3588993 and Eagle Wharf are not in VENUES (mapped by proximity). P01/P07/P08/P09/P10/P02/P03 are blocked or handed back: no open nights.

| Nights | Event | Venue | Open properties | Effect (Δ) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| 13 Dec | Arsenal v Bournemouth; RnB Winter Ball | Emirates / O2 | 19 EW; P04 | N1 +0.1 normal; Barking +5.2 | 19 EW 213 vs 229.0; P04 153 vs 150.5 (n = 2) | 19 EW **no (−£16.0)**; P04 yes |
| **14–18 Dec** | **Darts R1 (to 19 Dec)**; Toliver 15, Darkness 16, Davies 17, Kasabian 18 | Ally Pally / O2 | P11; P20 | P11 −7.3 / −5.8 / −5.1 / −4.7 / −4.0; P20 −7.6 to −11.3 **soft** | **P11 174 / 175 / 181 / 192 vs 231.8**; 18 Dec 233 vs 231.6; **P20 16 Dec 261 vs 296.2**; 17/18 Dec 310 / 325 | **P11 14–17 no**; 18 Dec yes (+£1.4); **P20 16 Dec no**; 17/18 yes |
| 17–21 Dec | Horse Show; Kasabian 18; Amr Diab 20 | ExCeL / O2 | P20 17–18; P04 20–21 | P20 −11.3 / −2.1; P04 +11.6 / +4.5 | P04 163 / 164 vs 157.8 | yes |
| **20 Dec** | **Arsenal v Man Utd 16:30**; Darts R2 | Emirates | 13 EW, 19 EW | **+9.4** | 13 EW 200 vs 208.5; 19 EW 212 vs 219.5 | **no (−£8.5 / −£7.5)** |
| 22–23 Dec | Darts R2 | Ally Pally | P11 23; P04; 13 EW | P11 +0.6; P04 +3.4 / +5.5 | **P11 228 vs 230.4**; P04 163 / 165 vs 157.8 | **P11 no (−£2.4)**; P04 yes |
| 24–26 Dec | Christmas; Disney On Ice from 24 | O2 | P11 24–25; 13 EW; P06; P12; P20 26 | P11 −2.5 / −12.1; N1 +3.6 / −4.5 / −7.8; MY −25 to −31 | **P11 216 / 238 vs 230.4**; 13 EW 223 / 234 / 258 vs 202.6; P06 390 / 412 / 507 vs 367.0; P12 276 / 311 / 315 vs 273.3; **P20 26 Dec 562 vs 298.6** | **P11 24 Dec no (−£14.4)**; 25 Dec yes (+£7.6; Reyhan +9%); others yes |
| 27 Dec – 3 Jan | Darts R3–final; NYE; Disney On Ice | Ally Pally / central / O2 | 19 EW 30 Dec – 2 Jan; 3588993 29 Dec – 3 Jan; 13 EW 27–28 | N1 −1.9 to +2.7; NW8 −4.7 to +13.2 | 19 EW £1,114 vs P75 £1,076; 3588993 £3,043 vs P75 £3,162 | yes (19 EW over P75; SEG ≈ P75) |
| 2 Jan | Arsenal v Ipswich; Darts SF | Emirates / Ally Pally | 19 EW | +1.8 | 246 (P75 231) | yes |
| 3 Jan | Darts final | Ally Pally | P11 | +0.5 normal | **175 vs 189.1** | **no (−£14.1)** |
| 5 Jan | Arsenal v Brentford | Emirates | 13 EW, 19 EW | −3.0 | 189 vs 182.6; 178 vs 175.4 | yes |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 **+7.3 / +6.4 / +9.2**; P04 −1.8 / +0.4 / +5.2 | P20 211 / 217 / 212 vs 218.2; P04 138 / 140 / 141 vs 143.4 | **P20 no (−£7.2 / −£1.2 / −£6.2)**; P04 no (−£5.4 / −£3.4 / −£2.4). Reyhan's −5% widened both |
| 19–24 Jan | London Art Fair | BDC N1 | 13 EW, 19 EW | soft (−8.7 to −0.8) | 184–197 vs 182.5; 24 Jan 179 | yes except 24 Jan (−£3.5) |
| 23 Jan | Arsenal v Newcastle | Emirates | EW | −3.5 | 197 vs 184.8 | yes |
| 23–24 Jan | MegaCon | ExCeL | P20, P04 | P20 +6.4 / +3.3 | P20 242 / 214 vs 217.1; P04 145 / 139 vs 139.6 | 23 yes; **24 no (P20 −£3.1; P04 −£0.6)** |
| 27 Jan | Arsenal v Sabah (UCL) | Emirates | EW | +5.1 | 191 vs 183.4 | yes |
| 8–12 Feb | Cisco Live | ExCeL | P20, P04 | P20 +1.6 to +7.4 | P20 259 (`prices.csv`) / 248–286 (`final_price`) vs 246.2; P04 170–183 vs 159.6 | yes |
| **14 Feb** | Valentine's (Sun) / England v France | – / Twickenham | P05; P13; EW | P05 +0.6; SB −2.7; N1 −4.9 | P05 429 vs 436.9; P13 219 vs 215.5; EW 220 vs 221.0 (`final_price`) | **P05 no (−£7.9)**; P13 yes; EW no (−£1.0, soft) |
| **20 Feb** | **England v Italy 16:40** | Twickenham | P13 | +4.1 | 225 vs 221.1 (`final_price`) | yes (+£3.9) |
| 24–28 Feb | ExCeL late-Feb shows (UNVERIFIED) | ExCeL | P20, P04 | P20 −2.7 to +3.3 | P20 245 / 254 / 259 / 263 / 244 vs 254.1 (`final_price`) | mixed; not counted |

## 5. Missed compression (same method and 17 Nov event set, nights 11 Dec – 17 Jan)
`analyse10.py`; `cmp10.py` on `m09/out09.txt` vs `m10/out10.txt`. All 8 nights bookable (`available=True`), PriceLabs = Smoobu.

| Ref | Night | Event | Ours 10 Dec (9 Dec) | Fortnight (9 Dec) | Gap £ (9 Dec) |
|---|---|---|---|---|---|
| **P11** | **14 Dec** | Darts R1 | 174 (186) | 231.8 (246.8) | **57.8** (60.8) |
| **P11** | **15 Dec** | Darts R1 | 175 (188) | 231.8 (246.8) | **56.8** (58.8) |
| **P11** | **16 Dec** | Darts R1 | 181 (196) | 231.8 (246.8) | **50.8** (50.8) |
| **P11** | **17 Dec** | Darts R1 | 192 (208) | 231.8 (246.8) | **39.8** (38.8) |
| **P20** | **16 Dec** | Darkness O2 / Horse Show block | 261 (269) | 296.2 (302.0) | **35.2** (33.0) |
| P11 | 23 Dec | Darts R2 | 228 (245) | 230.4 (248.6) | 2.4 (3.6) |
| P11 | 24 Dec | "Darts" block 23–25 Dec (no play on 24 Dec) | 216 (233) | 230.4 (248.6) | 14.4 (15.6) |
| P11 | 3 Jan | Darts final | 175 (176) | 189.1 (186.4) | 14.1 (10.4) |
| | | **Total, same event set** | | | **8 nights / £271.3** (9 Dec **8 / £271.8**) |
| | | Verified venue-event nights only (excl. P11 24 Dec) | | | **7 / £256.9** (9 Dec 7 / £256.2) |

**Change vs yesterday: 0 nights, −£0.5 (venue-event only +£0.7).** The same 8 nights are in, but the level dropped. **Our prices on these nights fell £99 in total** (P11 −£91: 14–17 Dec −£56, 23–24 Dec −£34, 3 Jan −£1; P20 16 Dec −£8). **The fortnights fell by about the same amount (−£99.5 summed)**, because the 0–15-day OBA step that cut P11's open nights also cut its booked neighbours (11–13 and 19–22 Dec). Gaps per night: P11 14 Dec −3.0, 15 Dec −2.0, 16 Dec 0.0, 17 Dec +1.0, 23/24 Dec −1.2 each, 3 Jan +3.7 (fortnight rose as 9 Jan 174 → 202); P20 16 Dec +2.2. **The headline hides the real change: P11 darts R1 14–17 Dec is now £722 (−£56 since yesterday), £239 under the Camden mixed P50 for 14–18 Dec and only £12 over P25.**

**Not counted** (outside the 17 Nov set or after 17 Jan): P11 18 Dec (R1 now confirmed to 19 Dec) is priced, +£1.4. 13 EW / 19 EW 20 Dec Arsenal v Man Utd (Δ +9.4): £8.5 / £7.5. 19 EW 13 Dec: £16.0. P20 EAG 12–14 Jan £7.2 / £1.2 / £6.2 (Δ +6.4 to +9.2, verified; yesterday £5.0 / £0.0 / £5.0, widened by Reyhan's −5%). P04 EAG £5.4 / £3.4 / £2.4. MegaCon 24 Jan P20 £3.1 / P04 £0.6. EW Art Fair 24 Jan £3.5. P05 14 Feb £7.9. EW 14 Feb £1.0 (soft).

**Larger under-market items outside the headline:** P11 January −£594 vs P50 (26 of 28 under). **3588993 4–8 Jan now under P50 on 5 of 5 (−£55) in NW8 Δ +1.4 to +7.9.** P13 January −£642 vs P50 (29 of 29). P06 12–16 Dec −£134 and 24–25 Dec −£126 vs P50 (numbers only).

**Priced above the market:** P20 26 Dec £562 (DSO +100%, 2.4× P50, +£253 over P75); P12 15–27 Dec +£95 over P75 (7 of 13) in Mile End Δ −17.3, not re-priced since 9 Dec 15:30Z; 19 EW 30–31 Dec over P75 (+£38 over 30 Dec – 2 Jan); 13 EW 25–28 Dec over P75 by £10; P20 14–18 Dec over P75 4 of 5 (soft); P05 orphans 2,057 / 2,470; 3588993 29 and 31 Dec over P75.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). Daily percentiles mix bedroom counts (Camden 1–3, SB 2–3, Mile End 2–3, P05 3–5, N1 1–2, NW8 2–4, P06 1–3), so all est. matched and "where it should sit" figures are estimates. Percentiles are list prices. No Market Dashboard or Competitor Listings pulled. Not pulled: 3593001 (same compset as 3593000; its post-8 Feb `final_price` in `ew10.py` is 3593000's), 3090701, P14, P09, P02/P03/P07/P08/P10, P15–P19.
2. **Causes:** `reason` was pulled only for the dates in §Sources. Yesterday's OBA for 19 EW 31 Dec (≈ −5%) and 3588993 5 Jan (≈ −8%) is back-calculated from `last_price` (estimate). P06 26 Dec current OBA (+5%) is inferred from yesterday's 25 Dec breakdown. All 26 Dec / 10 Jan / P12 figures for tomorrow are **forecasts**. P20's 0–15 OBA band is NOT CHECKED. The ~24 h refresh cycle is inferred from timestamps. When P20's 26 Dec +100% DSO was set is NOT CHECKED (not in the 9–10 Dec logs).
3. **Not re-priced listings:** P12, P13 (+twin), P20, P04 (9 Dec ~15:31Z) and P05 (9 Dec 07:32Z) carry stale horizons. Their 25 Dec / 9 Jan comparisons with other listings are not like-for-like until they refresh.
4. **P06 policy status** (intentional block vs selling) and **P12 handback** are unresolved (Corentin). Reyhan's 9 Dec 15:30Z −5% January/February DSOs (P04, P20, P13, P12) are a confirm-or-revert item, not a market finding.
5. **Events:** domain-restricted search summaries, not page reads. Open conflicts: Kasabian 18 vs 19 Dec; RnB Winter Ball 13 vs 11–12; Newcastle 15:00 vs 17:30; Cisco 7–12 vs 8–12 Feb; England v France KO "TBC" on the ticketing page. Late-Feb ExCeL shows are UNVERIFIED (one ~162-day-old listing page). Arsenal v Sabah 27 Jan was not re-seen today. West Ham, Winter Wonderland and BDC events not re-checked. No attendance figures.
