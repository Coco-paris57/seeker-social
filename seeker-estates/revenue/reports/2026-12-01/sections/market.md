# Market & demand calendar: run D = 2026-12-01 (window 1 Dec 2026 – 28 Feb 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: P02/P03/P06/P07 intentional blocks (P06 numbers only); P14 special setup (numbers only); P13 = one flat (3064856 + 3090701); 15% / 20% stay discounts; Visibility Booster; +15% Booking.com markup and derived rate plans.
- **PriceLabs calls today (read-only, strictly one per message, no write tool):**
  - `get_neighbourhood_data` (detail, future prices + occupancy), 07:18–07:21Z, in order: 3588993, P13 3064856, P04 3562176, P11 3064196, P05 3166592, P20 3547481, P06 3288517, P12 2699998, P01 3320302. Each checked (listing_id match, 540 stay dates, `all_operations_ok=true`, source NL) and saved to `scratchpad/m01/neigh_<id>.json`.
  - `get_user_logs` (listing, 30 Nov – 1 Dec): **15 entries, all Reyhan, 30 Nov 23:42:38–23:44:54Z** (`scratchpad/m01/logs01.txt`).
  - `get_listing_date_overrides` P20 3547481 (1 Dec – 28 Feb), then P13 3064856 (1 Dec – 31 Jan), to explain overnight moves.
- **`market.csv`:** `data/snapshots/2026-12-01/market.csv` did not exist. Under `.market.csv.lock` I copied it forward from 30 Nov (115 lines; md5 of the first 115 lines = the 30 Nov file, `cda8eea5…`) and appended 9 rows sourced "pulled 2026-12-01 07:18-07:21Z" → 124 lines (`scratchpad/m01/wmarket01.py`).
- **Prices:** `prices.csv` 1 Dec, column `pricelabs_price`, covers **2 Dec – 30 Jan** (tonight, 1 Dec, is not in the file). "yday" = 30 Nov `prices.csv`. Feb prices = neighbourhood `final_price`. Causes: raw `uncustomized_price` (engine) vs `price`, 30 Nov vs 1 Dec raw, plus logs/overrides.
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). Daily P25–P90 mix bedrooms. "est. matched" = mixed P50 × (summary bedroom P50 ÷ mean mixed daily P50, next 30 days); factors today P04 1.08, P13 0.88, P11 1.06, P05 1.15, P20 1.11, P12 0.91, P06 0.97, 3588993 0.98. **Estimates.**
- **Fortnight method unchanged:** `scratchpad/m01/analyse01.py` = `m30/analyse30.py` with only the cut-off moved to 2 Dec (first date in `prices.csv`). Outputs `m01/out01.txt`, `cmp01.txt`, `win01.txt`, `items01.txt`; off-headline events `extra01.py` (re-run on 30 Nov data reproduces yesterday's P20 EAG 214.0, P04 EAG 140.0, MegaCon 231.1, P13 191.0).

## 1. Submarket table
Prices P25 / P50 / P75 / P90 (n) from the `market.csv` 1 Dec rows (PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ 30/60 = `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 1 Dec). Our occ = `pl_kpis.csv` `occupancy_next_30/60` (30 Nov in brackets).

| Area | Ref | BR | Mkt occ 30/60 (30 Nov) | P25 / **P50 / P75** / P90 £ (n) | P50 30 Nov | Our occ 30/60 (30 Nov) |
|---|---|---|---|---|---|---|
| Camden | P11 | 2 | 49 / 34% (48 / 34) | 234 / **294 / 327** / 373 (172) | 293 | 57 / 35% (57 / 37) |
| Shepherd's Bush | P13 | 2 | 47 / 32% (46 / 32) | 185 / **215 / 266** / 353 (114) | 214 | 57 / 33% (57 / 37) |
| St John's Wood (4 BR) | P05 | 4 | 50 / 36% (50 / 36) | 454 / **572 / 688** / 1,171 (94) | 570 | 70 / 43% (73 / 45) |
| St John's Wood NW8 (3 BR) | 3588993 Scott Ellis Gardens (unmapped) | 3 | 47 / 31% (45 / 31) | 309 / **380 / 479** / 648 (147) | 377 | 63 / 38% (67 / 42) |
| Barking | P04 | 2 | 25 / 17% (25 / 17) | 141 / **174 / 210** / 247 (91) | 174 | 60 / 38% (60 / 38) |
| Canary Wharf | P20 | 2 | 39 / 28% (39 / 28) | 215 / **253 / 316** / 427 (147) | 252 | 80 / 47% (80 / 48) |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 40 / 27% (39 / 27) | 218 / **261 / 326** / 431 (143) | 260 | 100 / 100%* |
| Mile End (last night 13 Dec) | P12 | 2 | 44 / 31% (43 / 31) | 161 / **204 / 232** / 292 (118) | 203 | 63 / 82%* |
| Marylebone (numbers only) | P06 | 2 | 50 / 36% (50 / 36) | 320 / **417 / 532** / 668 (215) | 414 | 87 / 93%* |
| Primrose Hill (numbers only) | P14 | 1 | 46 / 30% (`pl_kpis` only) | no row (not pulled) | – | 0 / 0% |
| Greenwich (gone) / Islington, Hanger Lane (handed back) / Woolwich, Ladbroke Grove, Bayswater (intentional blocks) | P09 / P08, P10 / P07, P02, P03 | – | `pl_kpis` only | no row | – | * |

\* Inflated by handback or blocks. No `market.csv` / `pl_kpis` row for P15 Bow/Devons Rd, P16 Little Venice, P17, P18 Fulham, P19 Kings Langley.
- **Market flat again:** bedroom P50 moved £0 to +£3; market occ 30 moved 0 to +2 points.

### Demand by submarket and period (neighbourhood daily data, 1 Dec pull; mean market occ, mean Δ vs STLY, mean mixed P50)
| Submarket (ref) | 1–24 Dec | Christmas/NYE 25 Dec – 1 Jan | January 2–31 | February 1–28 | Overnight pickup (occ pts: Dec / Xmas-NYE / Jan / Feb) |
|---|---|---|---|---|---|
| Camden (P11) | 47.9% (−3.2), £263 | 49.0% (−3.6), £329 | 18.4% (+4.6), £205 | 14.3% (+7.2), £226 | +1.3 / +1.8 / +1.0 / +0.5 |
| Shepherd's Bush (P13) | 50.1% (+5.3), £233 | **60.7% (+13.7)**, £290 | 15.1% (+3.5), £201 | 9.0% (+3.9), £207 | +1.0 / +2.0 / +1.1 / −0.1 |
| St John's Wood 3–5 BR (P05) | 50.8% (+0.4), £468 | 56.8% (+0.5), £599 | 20.0% (+5.9), £360 | 14.0% (+5.6), £379 | +0.8 / +0.8 / +0.9 / +0.7 |
| NW8 2–4 BR (3588993) | 49.3% (+6.4), £367 | 54.5% (−0.3), £461 | 15.1% (+4.8), £292 | 10.5% (+3.8), £305 | +0.5 / +0.2 / +0.3 / +0.2 |
| Barking (P04) | 28.1% (+0.2), £159 | 37.1% (+9.3), £173 | 5.8% (+0.5), £150 | 3.4% (−0.6), £158 | +0.5 / +1.0 / +0.3 / −0.1 |
| Canary Wharf (P20) | 44.3% (−0.7), £222 | 44.6% (+2.3), £249 | 14.8% (**+7.7**), £196 | 6.4% (+2.5), £214 | +0.9 / +1.5 / +0.7 / +1.3 |
| Mile End (P12) | 43.3% (−2.6), £220 | 38.2% (**−16.1**), £248 | 14.9% (−3.8), £196 | 9.9% (−0.7), £207 | +1.8 / +0.4 / +0.6 / +0.1 |
| Marylebone (P06) | 52.8% (+3.1), £414 | 49.1% (−5.7), £485 | 16.3% (+1.8), £315 | 12.0% (+3.6), £338 | +0.4 / +0.1 / +0.2 / +0.1 |

- **Christmas/NYE pickup is ahead of last year in Shepherd's Bush (+13.7) and Barking (+9.3)**; behind in Mile End (−16.1), Marylebone (−5.7) and Camden (−3.6). **January is ahead everywhere except Mile End, strongest in Canary Wharf (+7.7) and St John's Wood (+5.9)**; Feb occupancy is still low (3–14%) but ahead in Camden (+7.2) and St John's Wood (+5.6).
- Tonight 1 Dec (lapses unsold; not in `prices.csv`, neighbourhood `final_price`): P13 187 (P50 215, Δ −12.1), P11 213 (P50 233, Δ −10.7), P05 445 (mixed P50 404, Δ −1.2), P12 235 (P50 204, Δ −5.5). Soft market on all four.

## 2. Items in the brief

### Edits since 30 Nov 06:00Z (`get_user_logs`, all Reyhan, 30 Nov 23:42:38–23:44:54Z; the late-evening 23:44Z refreshes)
| Listing | Override (copied to Vrbo where noted) | Visible effect in `prices.csv` (yday → today) |
|---|---|---|
| P12 2699998 | 30 Nov–1 Dec **−8%** min 3; **2–6 Dec −4% min 2**; **7–11 Dec −8% min 3** (+Vrbo) | 9 Dec 240 → 224; 7–11 Dec £1,209 → £1,191; but 2 Dec **246 → 255** (cause NOT CONFIRMED) |
| P11 3064196 | **1–3 Dec −4% min 2**; **14–16 Dec −5% min 3** (replaces 29 Nov −2%) (+Vrbo) | 2–3 Dec 237/267 → 221/247; 14–16 Dec 193/211/218 → **179/186/210** |
| P05 3166592 | **1–2 Dec −5% min 2** (replaces −2%); **7–8 Dec −5% min 2**; **13–14 Dec −2% min 2** | 2 Dec 461 → 447; 7–8 Dec 384/372 → 360/352; 13–14 Dec 392/389 → 387/380 |
| P20 3547481 | **min price 200 → 180** (23:44:29Z) | 8 January nights now under £200 (see P20) |
| P04 3562176 | **6–26 Dec −2% min 3** (replaces 29 Nov −5%) | open nights +3–4% (6 Dec 141 → 146; 20–23 Dec £776 → £810) |

- No P13, P06, P14 or 3588993 edits logged since 29 Nov. All five lines go to Corentin as "confirm or revert" (a-reyhan-2011), not new proposals. **P11 darts and P05 7–8 Dec cuts are deeper than on 29 Nov; P04 −5% was partly reverted to −2%.**

### P13 Shepherd's Bush: the overnight −8–10% on 2–7 Dec (refresh 1 Dec 06:42:06Z, previous 29 Nov 21:25:41Z)
- **2–6 Dec are Booked** (check-in 2 Dec, booked before the brief window; no new bookings overnight): 200/203/214/221/203 → 183/184/195/201/186 is display on sold nights. Cause **engine**: `uncustomized` 175/187/212/229/199 → 138/155/182/198/175; no P13 log; overrides unchanged (2–6 Dec −3% since 17 Oct).
- **Open nights:** 7–9 Dec 178/187/184 = **£549** (yday £604) vs mixed P25 / **P50** / P75 544 / **636** / 795; Δ +3.2 / −0.8 / −1.2. Twin 3090701 7–9 Dec also £549 (yday £550): the twin gap closed.
- 13–21 Dec main **£1,963** (yday £2,112) vs mixed P50 **£2,088** (−£125; 6 of 9 under), Δ avg +4.9 (to +13.2 on 21 Dec). **15–16 Dec 225/230 → 178/182** while `uncustomized` only 189/197 → 168/175 and only a min-stay override sits there: a non-DSO layer dropped off (cause NOT CONFIRMED). Twin 13–21 Dec **£1,859** (yday £1,842), −£229 vs P50, 9 of 9 under.
- 3–29 Jan main **£4,344** (yday £4,359) vs mixed **P25 £4,388** / P50 £5,389 — still under the P25 (−£44), 27 of 27 under the P50 (−£1,045); −8% DSO 2–31 Jan (since 23 Nov). Twin £4,407 (yday £4,530).
- 14 Feb Eng v France: 193 (neighbourhood) vs fortnight 192.3 (+£0.7); mixed P50 210; Δ −2.1.

### P11 Camden: 2–8 Dec, darts, January (refresh 30 Nov 23:44:34Z)
| Nights | Ours today (yday) | Mixed P25 / **P50** / P75; est. matched (×1.06) | Occ Δ | Read |
|---|---|---|---|---|
| 2–3 Dec (open, −4% new) | 221 / 247 = **£468** (£504) | 384 / **499** / 648; ≈ 529 | −8.6 / −3.5 | −£31 vs P50; soft; cut = Reyhan −4% + engine (`unc` 210/243 → 202/237) |
| 4–7 Dec | Booked (display 278/279/220/228 from 292/298/243/245) | – | – | sold nights, display only |
| **8 Dec orphan (min 1)** | **275** (292) | 196 / **252** / 307; ≈ 267 | +1.4 | engine (`unc` 239 → 230, no edit); still +£23 over the P50 |
| Darts R1 14–17 Dec | 179 / 186 / 210 / 231 = **£806** (£853) | 757 / **974** / 1,198; ≈ 1,032 | −7.6 / −8.5 / −8.2 / −8.1 | **−£168 vs P50; −£394 vs the 21 Oct policy level (£1,200)**. Reyhan's −5% replaced −2% |
| 18 Dec (R1) | 281 (288) | 224 / 275 / 344 | −4.2 | +£6 over P50 |
| 23–25 Dec (23 = R2) | 271 / 254 / 258 = **£783** (£778) | 689 / **873** / 1,179 | −0.7 / −4.3 / −12.4 | −£90 vs P50 |
| 3 Jan darts final | **145** (151) | 178 / **219** / 274 | +0.6 | **−£74 vs P50**; −£16.7 vs fortnight |
| **3–28 Jan (26 open, min 3)** | **£4,190 (£161/n)** (£4,418) | 4,247 / **5,257** / 6,653; ≈ 5,572 | +4.3 avg (18.1%) | **26 of 26 under the P50 (−£1,067); £57 under the P25.** −£228 overnight with `uncustomized` flat or up (3 Jan 163 → 166) and no January edit logged: price/`unc` 0.93 → 0.87 (cause NOT CONFIRMED; overrides not pulled for P11) |

- All darts nights open 11 Dec – 3 Jan: 9 nights £2,015 (yday £2,070) vs mixed P50 £2,341 (−£326); 8 of 9 under; Δ avg −5.9 (Camden market is soft on darts nights vs STLY).

### P20 Waterford Court: 14–18 Dec, 26 Dec, January (min now 180) (refresh 30 Nov 23:44:56Z)
DSOs (`get_listing_date_overrides`): 1–20 Dec 0% min 3 (27 Oct / 9 Nov) — so **the 3-night rule continues on 14–18 Dec by DSO**; 21–25 Dec −5% (booked); 26 Dec +100% min 1 (18 Nov); **1–31 Jan −7% min 3 (updated 29 Nov 21:27:03Z)**; **1–28 Feb −5% min 4** (incl. 8–12 Feb and 14 Feb).

| Block | Ours (yday) | Mixed P50 / P75 / P90; 2 BR P75 × n | Occ Δ (occ) | Read |
|---|---|---|---|---|
| 14–18 Dec (min 3) | 281 / 290 / 315 / 316 / 329 = **£1,531** (£1,518) | 1,098 / **1,381** / 1,817; 2 BR P75 1,580 | −8.9 / −8.1 / −6.5 / −6.4 / −1.2 (33%) | +£150 over mixed P75, −£49 under 2 BR P75; soft. 16–18 Dec rose: `unc` flat, layer 0.91 → 0.955 on 0% DSO nights (cause NOT CONFIRMED) |
| 26 Dec orphan (min 1, +100%) | **582** (555) | 249 / 316 / **437**; 2 BR P90 427 | −0.7 (39.3%) | 1.33× mixed P90; no compression |
| **3–29 Jan (27 open, min 3)** | **£5,580 (£207/n)** (£5,956) | **5,266** / 6,939 / 9,198; est. matched ≈ 5,845 | **+8.0 avg** (14.6%) | **−£376 overnight into the strongest January pickup in the portfolio.** +£314 over mixed P50 but −£265 under est. matched; `unc` −1–2%, layer 0.91 → 0.87 |

- **Min 200 → 180 effect:** 30 Nov, 0 January nights were under £200 (min 200 binding on 10 Jan). Today **8 nights under £200** (7 Jan 199, 10 Jan 184, 11 Jan 198, **12–14 Jan EAG 199 / 197 / 190**, 18 Jan 186, 19 Jan 193) — £54 under the old floor. The −7% now reaches EAG Expo nights where Δ is +9.7 / +9.4 / +11.4.

### P12 Mile End: last week before the 13 Dec handback (refresh 30 Nov 23:44:24Z)
| Nights | Ours today (yday) | Mixed P25 / **P50** / P75 | 2 BR P50 / P75 × n | Occ / Δ |
|---|---|---|---|---|
| 2–3 Dec (2, min 2) | 255 / 239 = **£494** | 339 / **431** / 534 | 408 / 464 | 58.4%; −7.7 / −12.1 |
| 7–11 Dec (5, −8% min 3) | 234 / 233 / 224 / 238 / 262 = **£1,191** (£1,209) | 860 / **1,086** / 1,331 | 1,020 / 1,160 | 46.4%; −3.3 / +3.2 / +9.8 / −0.2 / +9.5 |
| 12–13 Dec (2, min 2) | 285 / 254 = **£539** (£517) | 350 / **437** / 549 | 408 / 464 | 42.6%; +3.9 / +2.1 |
| **All 9 open** | **£2,224 (£247/n)** (£2,222) | 1,549 / **1,954** / 2,414 | **1,836 / 2,088** | 48.2%; Δ avg +0.6 |

- Still **1.21× the 2 BR median and +£136 over the 2 BR P75** after Reyhan's deeper cuts: the −8% on 7–11 Dec moved the block only −£18 because engine rose on 11–13 Dec (`unc` 11 Dec 243 → 252). 4–6 Dec are Booked; 14 Dec Blocked. 12–13 Dec both min 2: a stay ending 12 Dec still strands 13 Dec. No verified event in Mile End's catchment; Christmas/NYE Mile End market is −16.1 vs STLY (handback anyway).

### P04 Barking: 6–9 / 13–15 / 20–23 Dec (refresh 30 Nov 23:45:13Z)
| Nights | Ours today (yday) | Mixed P25 / **P50** / P75 | 2 BR P50 × n | est. matched (×1.08) | Occ Δ | Read |
|---|---|---|---|---|---|---|
| 6–9 Dec (4, min 3) | 146 / 147 / 148 / 146 = **£587** (£569) | 487 / **602** / 803 | 696 | ≈ 650 | −8.8 / −1.4 / +1.2 / −7.3 | −£15 vs P50; soft |
| 13–15 Dec (3, min 3) | 155 / 151 / 152 = **£458** (£440) | 371 / **462** / 592 | 522 | ≈ 499 | +3.0 / −2.0 / −1.6 | −£4 vs P50, −£64 vs 2 BR P50; 13 Dec RnB Winter Ball (+£5.1 over fortnight) |
| 20–23 Dec (4, min 3) | 203 / 200 / 199 / 208 = **£810** (£776) | 519 / **643** / 833 | 696 | ≈ 694 | +8.0 / +3.4 / +4.3 / +6.7 | **+£167 over P50, −£23 under P75**; Horse Show 20–21 / Scrooge Cirque 23 Dec |
| 2 Dec single (min 1) | 381 (376) | 126 / 161 / 212 | – | – | −3.5 | 1.8× mixed P75 (orphan) |

- **Cause:** Reyhan's −2% 6–26 Dec (23:44:54Z) replaced the 29 Nov −5% → every open night +3–4%; `uncustomized` moved ±1–3. The two sold Christmas stays (16–19 / 24–26 Dec) now display 190–209; market around them unchanged (mixed P50 £628 / £516; yday £629 / £517).

### P05 St John's Wood (4 BR): December and Valentine's (refresh 30 Nov 23:44:46Z)
| Nights | Ours (yday) | 4 BR P50 × n; mixed 3–5 BR P50; est. matched (×1.15) | Occ Δ | Read |
|---|---|---|---|---|
| 2 Dec (−5% new, min 2) | **447** (461) | 572; 427; ≈ 491 | −8.4 | −£125 vs 4 BR median; soft |
| 7–8 Dec (−5% new, min 2) | 360 / 352 = **£712** (£756) | **1,144**; 864; ≈ 994 | +1.7 / −3.3 | **−£432 vs 4 BR median**; −£152 vs mixed P50, +£25 over mixed P25 |
| 13–14 Dec (−2% new, min 2) | 387 / 380 = **£767** (£781) | **1,144**; 840; ≈ 966 | +6.7 / +0.8 | −£377 vs 4 BR median |
| 15 Dec / 30 Dec | Booked: display 606 → 488 / 657 → 791 | – | – | engine (`unc` 583 → 487 / 802 → 956), sold nights |
| 21 / 29 Dec orphans (+300%, min 1) | 2,161 / 2,577 | 4 BR P90 1,171 | +1.4 / +0.7 | 1.85× / 2.20× the 4 BR P90 |
| **Valentine's 13–16 Feb** (neigh `final_price`) | 426 / **397** / 403 / 407 = **£1,633** (£1,607) | 4 BR P25 × 4 = **1,816**; mixed P50 1,509; ≈ 1,735 | **+8.7** / +3.2 / −1.0 / −0.1 (14.0%) | **14 Feb £13.6 under its fortnight (410.6)**; £183 under 4 BR P25 × 4. PriceLabs does not price Valentine's |

- December open nights: 7 nights £6,664 incl. the two orphans; **excluding orphans 5 nights £1,926 vs 4 BR P50 × 5 £2,860 (−£934)**.

### P06 Marylebone (numbers only; refresh 1 Dec 06:42:10Z)
- Open: 2 Dec 316 (min 1; mixed P50 385, Δ −6.2); 6–7 Dec 275 / 253 = £528 (min 2; mixed P50 £800; Δ +2.0 / +4.7); **12 Dec 491** (+75% min 1; mixed P75 518; Δ +6.9). Total **£1,335** (yday £1,367).
- Overnight moves are engine: `uncustomized` 2 Dec 298 → 234, 9 Dec 361 → 309 (Booked), 15–16 Dec 367/356 → 317/310 and 30–31 Dec 521/520 → 501/499 (Blocked, intentional). No P06 edit logged.

### 3588993 Scott Ellis Gardens vs the NW8 3-bed market (refresh 1 Dec 06:42:07Z)
3 BR summary (`market.csv` 1 Dec): P25 309 / **P50 380 / P75 479** / P90 648 (n=147). Still unmapped (no Smoobu price column).

| Window (open) | Ours £ (yday) | Mixed P25 / **P50** / P75 (≈ est. matched, ×0.98) | vs P50 | Occ / Δ |
|---|---|---|---|---|
| 10–20 Dec (10) | **4,023** (4,139) | 2,876 / **3,653** / 4,799 | +£370 (1.10×) | 46.1% / **+8.9** |
| **29 Dec orphan (+150% min 1)** | **1,374** (1,374) | 356 / 489 / 615; **P90 881** | **+£885** | 60.0% / −4.8 |
| 4–23 Jan (20) | **6,064** (6,247) | 4,637 / **5,802** / 7,533 | +£262 (1.05×) | 15.0% / +4.2 |
| **All 37 open to 29 Jan** | **13,273** (13,665) | 9,257 / **11,667** / 15,200 | **+£1,606 (1.14×)**; excl. 29 Dec +£721 (1.06×) | 23.9% / +5.4 |

- **29 Dec +150% still live: 1,374 = 2.0× `uncustomized` 687, 1.56× the mixed P90 and 2.9× the NW8 3 BR P75 (479)**, on a night 4.8 points under STLY. Under the P75 on 35 of 37 nights. Engine trimmed the rest −£392 overnight.

### P14 Primrose Hill at £565 (numbers only)
- `prices.csv` 1 Dec: 60 of 60 nights 2 Dec – 30 Jan open, none booked; prices **565 / 618** only; min stay 3 / 4; sum **£33,953**. Like-for-like 2 Dec – 29 Jan **£33,388** (yday £33,517, −£129). Last refresh 29 Nov 20:51:56Z (raw).
- `pl_kpis` 1 Dec: our occ 30/60 0% / 0%; market occ 30/60 46% / 30%. No P14 compset pulled; no edit logged since 29 Nov.

## 3. Demand calendar, next 90 days (1 Dec – 28 Feb)
**Re-checked 1 Dec 2026 ~07:30Z.** `WebFetch` of www.excel.london failed (`ENOTFOUND`, host outside the session's allowed domains); I fetched no other venue host. **Every event fact below is a WebSearch summary restricted to the venue / organiser domain, checked 1 Dec 2026 — not a page read.**

- **World Darts Championship, Alexandra Palace, Fri 11 Dec – Sun 3 Jan** ([schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event page](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC FAQ](https://www.pdc.tv/wcfaq), [PDC 30 Nov news](https://www.pdc.tv/news/2026/november/30/littler-to-play-kist-at-paddy-power-world-darts-championship)): R1 11–19 Dec, R2 20–23 Dec, R3 from 27 Dec, R4 from 29 Dec, QF 1 Jan, SF 2 Jan 19:30, final 3 Jan 20:00. "Record 180,000 tickets available" (allocation, not attendance). Conflicts: one PDC ballot page says 4 Jan; a PDC 30 Nov item says the schedule of play "will be confirmed in due course". No play 24–26 Dec still inferred from the gap.
- **The O2 arena** ([listing](https://www.theo2.co.uk/events/venue/the-o2-arena), [events](https://www.theo2.co.uk/events)): Phoebe Bridgers 1–2 Dec; 3 Dec now shows "Queen of the Night" Whitney tribute (yesterday UB40 — conflict); **Jingle Bell Ball 5–6 Dec**; Bryson Tiller 7 Dec (one listing 8 Dec); Ocean Colour Scene 9 Dec; Mo Gilligan 10 Dec; **RnB Winter Ball 13 Dec** (one listing: indigo, not the arena); McLaren LIVE 14 Dec; Don Toliver 15 Dec; The Darkness 16 Dec; Greg Davies 17 (or 16) Dec; Kasabian 18 (or 19) Dec; Amr Diab 20 Dec; **Disney On Ice 24 Dec – 3 Jan**. Pete Tong 11–12 Dec and Kehlani 8 Dec did not appear today (UNVERIFIED).
- **ExCeL** ([Horse Show](https://www.excel.london/whats-on/london-international-horse-show), [londonhorseshow.com](https://londonhorseshow.com/), [Scrooge Cirque](https://www.excel.london/visitor/whats-on/scrooge-cirque), [What's on](https://www.excel.london/whats-on)): **Horse Show Thu 17 – Mon 21 Dec** (venue + organiser); **Scrooge Cirque 23–28 Dec, performances 23, 24, 27, 28 Dec**; Hyrox 2–6 Dec; London Perfume Exhibition 10–13 Dec; SanAscendant Real Estate Expo 18 Dec; **EAG Expo 12–14 Jan** (dates only). MegaCon 23–24 Jan, Cisco Live 8–12 Feb and Motorsport 26–28 Feb not re-searched today (UNVERIFIED today).
- **NYE fireworks** ([london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026)): Thu 31 Dec 20:00 – Fri 1 Jan 00:30, Ticketmaster only, max 4, £20–55. No attendance figure.
- **England v France, Sun 14 Feb 2027, 15:10 GMT, Allianz Stadium** ([Six Nations fixture](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-france-14022027-1510/build-up), [round guide](https://www.sixnationsrugby.com/en/m6n/news/fixtures-round-by-round-guide-to-every-match-2027-six-nations), [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027)). Ticketing page still shows kick-off "TBC".
- **Valentine's Day:** Sun 14 Feb 2027 (calendar).

Effect = Occ Δ (compression ≥ +5, soft ≤ −2). Properties from VENUES (`seeker-estates/build/properties.py`, md5 `f739399a…`): O2 P01/P09/P07/P04; ExCeL P01/P04/P07/P15; Alexandra Palace P08/P11; Twickenham P18/P10/P13/P16; Regent's Park P05/P06/P14/P17. P20, P12 and 3588993 are not in VENUES (P20 grouped with P01 by proximity). P01 blocked/handback, P09 gone, P08/P10 handed back, P07 blocked, P15/P16/P18 not pulled.

| Nights | Event | Venue | Open properties | Effect (Occ Δ) | Ours £ vs fortnight £ | Priced by PriceLabs? |
|---|---|---|---|---|---|---|
| 2–6 Dec | Hyrox (ExCeL); Jingle Bell Ball 5–6 | ExCeL / O2 | P04 2 Dec single (381); 3–5 booked | −3.5 (2 Dec) | – | orphan premium |
| **6 Dec** | Jingle Bell Ball (Sun) | O2 | P04 | −8.8 soft | **146 vs 148.2** | **no (−£2.2)** |
| 8 Dec | Kehlani (UNVERIFIED) | O2 | P04 | +1.2 | 148 vs 149.0 | no (−£1.0) |
| 11–12 Dec | Darts opens | Ally Pally | P11 booked | – | – | sold |
| 13 Dec | RnB Winter Ball (arena vs indigo conflict) | O2 | P04 | +3.0 | **155 vs 149.9** | yes (+£5.1) |
| 14–17 Dec | Darts R1; Darkness 16, Greg Davies 17 | Ally Pally / O2 | P11; P20 | P11 −7.6 / −8.5 / −8.2 / −8.1; P20 −8.9 / −8.1 / −6.5 / −6.4 | P11 **179 / 186 / 210 / 231** vs 251.1; P20 16 Dec **315** vs 315.9 | **P11 no**; P20 16 Dec level (−£0.9), 17 Dec level (+£0.1) |
| 17–21 Dec | Horse Show | ExCeL | P04 20–21 open (16–19 sold); P20 17–18 | P04 +8.0 / +3.4; P20 −6.5 / −1.2 | P04 203 / 200 vs 142.2; P20 316 / 329 vs 315.9 | yes |
| 13–21 Dec | pre-Christmas | – | P13; P05 13–14; 3588993 | P13 to +13.2; P05 +6.7 / +0.8; 3588993 to +14.9 | P13 £1,963 vs P50 £2,088; P05 £767 vs 4 BR £1,144; 3588993 £4,023 vs £3,653 | **P13 no (since 15–16 Dec fell)**; **P05 no**; 3588993 yes |
| 20–23 Dec | Christmas; darts R2 | – / Ally Pally | P04 20–23 | +8.0 / +3.4 / +4.3 / +6.7 | £203/n vs 142.2 | yes |
| 23 Dec | Darts R2; Scrooge Cirque opens | Ally Pally / ExCeL | P11; P04 | P11 −0.7; P04 +6.7 | P11 **271 vs 274.2**; P04 208 vs 142.2 | **P11 no (−£3.2)**; P04 yes |
| 24–25 Dec | no darts (inferred); Scrooge 24; Disney On Ice from 24 | – / ExCeL / O2 | P11 | −4.3 / −12.4 | 254 / 258 vs 274.2 | n/a (no event) |
| 26 Dec | Disney On Ice | O2 | P20 | −0.7 | 582 vs 326.7 | yes (manual +100%) |
| 27 Dec – 2 Jan | NYE; darts R3–SF; Scrooge 27–28 | Embankment / Ally Pally / ExCeL | P04, P11, P13, P05, P20 taken; 3588993 29 Dec orphan; P05 29 Dec orphan | Shepherd's Bush +13.7 avg, Barking +9.3; 3588993 29 Dec −4.8 | 3588993 1,374 vs P90 881; P05 2,577 vs 4 BR P90 1,171 | over-priced orphans |
| 3 Jan | Darts final | Ally Pally | P11 | +0.6 | **145 vs 161.7** | **no (−£16.7)** |
| **12–14 Jan** | **EAG Expo (trade)** | ExCeL | P20, P04 | P20 **+9.7 / +9.4 / +11.4**; P04 −2.3 / −0.5 / +4.9 | P20 **199 / 197 / 190 vs 201.0**; P04 139 / 141 / 143 vs 139.5 | **P20 no (−£17.0 over 3 n)**; P04 12 Jan −£0.5 |
| 23–24 Jan | MegaCon (UNVERIFIED today) | ExCeL | P20 | +5.2 / +5.0 | 222 / **215** vs 217.5 | 23 yes; 24 no (−£2.5) |
| 8–12 Feb | Cisco Live (UNVERIFIED today) | ExCeL | P20, P04 | – | P20 256 / 253 / 246 / 254 / 275 vs 256.5; P04 11 Feb 162 vs 162.6 | P20 8–11 under (−£17.0) |
| 13–16 Feb | Valentine's (Sun 14) | – | P05 | +8.7 / +3.2 / −1.0 / −0.1 | 426 / **397** / 403 / 407 vs 410.6 | **no (−£13.6 on 14 Feb)** |
| 14 Feb | England v France 15:10 | Twickenham | P13 | −2.1 (8.7%) | 193 vs 192.3 | level (+£0.7) |

## 4. Missed compression: open nights on events priced at or below the fortnight
Same method and 17 Nov event set, nights 2 Dec – 17 Jan (`analyse01.py`, `cmp01.py` on `m30/out30.txt` vs `m01/out01.txt`). 30 Nov values in brackets.

| Ref | Night(s) | Event | Ours 1 Dec (30 Nov) | Fortnight £ (30 Nov) | Gap £ (30 Nov) |
|---|---|---|---|---|---|
| P04 | 6 Dec | Jingle Bell Ball | 146 (141) | 148.2 (145.0) | 2.2 (4.0) |
| P04 | 8 Dec | Kehlani (UNVERIFIED) | 148 (144) | 149.0 (145.1) | 1.0 (1.1) |
| P20 | 16 Dec | Darkness / Horse Show | **315 (295)** | 315.9 (309.1) | **0.9 (14.1)** |
| P11 | 14 Dec | Darts R1 | **179 (193)** | 251.1 (259.8) | **72.1 (66.8)** |
| P11 | 15 Dec | Darts R1 | **186 (211)** | 251.1 (259.8) | **65.1 (48.8)** |
| P11 | 16 Dec | Darts R1 | 210 (218) | 251.1 (259.8) | 41.1 (41.8) |
| P11 | 17 Dec | Darts R1 | 231 (231) | 251.1 (259.8) | 20.1 (28.8) |
| P11 | 23 Dec | Darts R2 | 271 (268) | 274.2 (273.4) | 3.2 (5.4) |
| P11 | 24, 25 Dec | Darts block (no play) | 254, 258 (252, 258) | 274.2 (273.4) | 20.2, 16.2 (21.4, 15.4) |
| P11 | 3 Jan | Darts final | 145 (151) | 161.7 (170.1) | 16.7 (19.1) |
| | | **Total, same event set** | | | **11 nights / £258.8** (30 Nov **11 / £266.7**) |
| | | Verified events only (excl. 8 Dec) | | | 10 / £257.8 |
| | | Event nights with play / show (excl. P11 24–25 Dec, 8 Dec) | | | **8 / £221.4** |

**Change vs yesterday: same 11 nights, −£7.9** = price effect **+£19** and fortnight drift **−£26.9**.
- Price effect +£19: **P11 14–16 Dec +£47 (Reyhan's −5% replacing −2%, plus engine)** and 3 Jan +£6 (layer); offset by P20 16 Dec −£20 (layer up), P04 6 / 8 Dec −£9 (−2% replacing −5%), P11 23–24 Dec −£5.
- Fortnight drift −£26.9: P11 R1 fortnight 259.8 → 251.1 (−£34.8 over 4 nights) and 3 Jan 170.1 → 161.7 (−£8.4) — the P11 neighbours were cut too (2–3 Dec −4%, January layer −5%); P20 +£6.8, P04 +£7.1, P11 23–25 +£2.4.
- **Read: the headline fell only because P11's surrounding nights were cut as well. On darts R1 alone the gap widened £186.2 → £198.4 (+£12.2) even though its fortnight fell £8.7; 14–15 Dec are now £72 / £65 under the fortnight.**
- **Not counted** (outside the 17 Nov set or after 17 Jan): **P20 EAG Expo 12–14 Jan £17.0 (yday £19.0; Δ +9 to +11; three of the 8 nights now under the old £200 min)**; P04 EAG 12 Jan £0.5; P20 MegaCon 24 Jan £2.5 (UNVERIFIED today); P20 Cisco 8–11 Feb £17.0 and P04 11 Feb £0.6 (UNVERIFIED today); **P05 14 Feb Valentine's £13.6 (fortnight 410.6)**. P13 14 Feb +£0.7 and P04 13 Dec +£5.1 are priced.

**Larger under-market items outside the headline:** P11 3–28 Jan −£1,067 vs mixed P50 (−£228 overnight, cause NOT CONFIRMED); P13 3–29 Jan −£1,045 (under the P25); P05 vs 4 BR median 2 Dec −£125, 7–8 Dec −£432, 13–14 Dec −£377; P13 twin 13–21 Dec −£229; P11 darts R1 −£394 vs the 21 Oct policy level; P20 January −£376 overnight into Δ +8.0.
**Priced above a soft market:** P12 all 9 open (£247/n vs 2 BR P75 £232; 2–3 Dec Δ −8 to −12); P20 14–18 Dec (over the mixed P75, Δ −6.2 avg); orphans P05 21/29 Dec, P20 26 Dec, **3588993 29 Dec (+150%, 1.56× P90)**, P04 2 Dec.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived, summary horizon unstated); daily percentiles mix bedrooms, so "est. matched" values are ESTIMATES. No Market Dashboard / Competitor Listings pulled. Not pulled: P14 compset, P09, P02/P03/P07/P08/P10, P15–P19. 3588993 not in `id_map.json` or policy.
2. **Causes not confirmed:** P11 January −5% and P20 January −6% with `uncustomized` flat (both refreshed 30 Nov 23:44Z; P20 Jan DSO −7% unchanged since 29 Nov 21:27Z; P11 overrides not pulled); P20 16–20 Dec layer rise on 0% DSO nights; P13 15–16 Dec −£47 / −£48 with only a min-stay DSO; P12 2 Dec rise despite −4%. Customizations were not pulled.
3. **Refresh gap (for the PriceLabs section):** P13 twins, P06, 3588993 raw refreshed 29 Nov 21:25–21:29Z then 1 Dec 06:42Z (~33 h); P14 raw still 29 Nov 20:51:56Z.
4. **Tonight (1 Dec) not in `prices.csv`**; Feb values are neighbourhood `final_price`; P05 13–16 Feb availability NOT CHECKED.
5. **Events** are domain-restricted search summaries, not page reads. www.excel.london fails with ENOTFOUND; these hosts must be allowed in the session's network settings: www.excel.london, www.alexandrapalace.com, www.theo2.co.uk, www.london.gov.uk, www.sixnationsrugby.com, www.pdc.tv, help.englandrugby.com. Open conflicts: darts final 3 vs 4 Jan and PDC "schedule of play to be confirmed"; no-play 24–26 Dec inferred; O2 3 Dec (UB40 vs Whitney tribute), Bryson Tiller 7/8, Greg Davies 16/17, Kasabian 18/19 Dec, RnB Winter Ball arena vs indigo; Kehlani 8 Dec and Pete Tong 11–12 Dec not seen today; MegaCon, Cisco Live and Motorsport not re-verified today. No attendance figures stated (darts "180,000 tickets available" is an allocation).
