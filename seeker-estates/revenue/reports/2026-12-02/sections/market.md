# Market & demand calendar: run D = 2026-12-02 (window 2 Dec 2026 – 2 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: P02/P03/P06/P07 intentional blocks (P06 numbers only); P14 special setup (numbers only); P13 = one flat (3064856 + 3090701); 15% / 20% stay discounts; Visibility Booster; +15% Booking.com markup and derived rate plans.
- **PriceLabs calls today (read-only, strictly one per message, no write tool):**
  - `get_neighbourhood_data` (detail, future prices + occupancy), 07:22:48–07:25:28Z, in order: **3593000 13 Eagle Wharf (new)**, P11 3064196, P20 3547481, P04 3562176, P05 3166592, P13 3064856, P12 2699998, 3588993, P06 3288517, P01 3320302. Each checked (listing_id match, `all_operations_ok=true`, source NL, 360 stay dates from 2 Dec — yesterday's pulls had 540) and saved to `scratchpad/m02/neigh_<id>.json`. 3593001 not pulled (same coordinates 51.534603, −0.0905508 as 3593000, so same compset).
  - `get_customizations` 3593000 (listing level, toggled on).
  - `get_user_logs` (listing, 1–2 Dec): **33 entries, all Reyhan, 1 Dec 17:41:17–21:34:48Z** (none after 21:35Z).
- **`market.csv`:** `data/snapshots/2026-12-02/market.csv` did not exist. Under `.market.csv.lock` I copied it forward from 1 Dec (124 lines; md5 of the first 124 lines = the 1 Dec file, `156a22f5…`) and appended **11 rows** (9 existing compsets + **two N1 7EH rows, 1 BR and 2 BR**) → 135 lines (`scratchpad/m02/wmarket02.py`).
- **Prices:** `prices.csv` 2 Dec, column `pricelabs_price`, covers **3 Dec – 31 Jan** (2 Dec not in the file). "yday" = 1 Dec `prices.csv`. Feb prices = neighbourhood `final_price`. For P11/P05/P04/P13 the PriceLabs price is **not what Smoobu holds** (no overnight push; see Pull notes) — Smoobu values are quoted where they differ on event nights.
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). Daily percentiles mix bedrooms. "est. matched" = mixed P50 × (summary bedroom P50 ÷ mean mixed daily P50 3 Dec – 1 Jan); factors today P04 1.06, P13 0.87, P11 1.05, P05 1.13, P20 1.10, P12 0.89, 3588993 0.96, P06 0.96, **N1 1 BR 0.87 / 2 BR 1.33**. **Estimates.**
- **Fortnight method unchanged:** `scratchpad/m02/analyse02.py` = `m01/analyse01.py` with only the cut-off moved to 3 Dec (first date in `prices.csv`); `cmp02.py` = `cmp01.py` with the cut-offs moved one day. Outputs `m02/out02.txt`, `cmp02.txt`, `win02.txt`, `extra02.txt`, `ew02.py` (Eagle Wharf).

## 1. Submarket table
Prices P25 / P50 / P75 / P90 (n) from the `market.csv` 2 Dec rows (PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ 30/60 = `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 2 Dec). Our occ = `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (1 Dec) | P25 / **P50 / P75** / P90 £ (n) | P50 1 Dec | Our occ 30/60 |
|---|---|---|---|---|---|---|
| **Hoxton / Islington N1 7EH (NEW)** | 3593000 13 Eagle Wharf / 3593001 19 Eagle Wharf (unmapped) | **1** | 53 / 37% (–) | 138 / **172 / 211** / 245 (186) | – | 27 / 18% (13); 20 / 10% (19) |
| same, 2-bed band | (sleeps 6 → reference) | 2 | 53 / 37% | 224 / **262 / 302** / 329 (44) | – | – |
| Camden | P11 | 2 | 50 / 34% (49 / 34) | 234 / **295 / 328** / 375 (172) | 294 | 60 / 35% |
| Shepherd's Bush | P13 | 2 | 48 / 32% (47 / 32) | 183 / **216 / 266** / 353 (114) | 215 | 63 / 37% |
| St John's Wood (4 BR) | P05 | 4 | 51 / 36% (50 / 36) | 452 / **564 / 692** / 1,207 (96) | 572 | 73 / 45% |
| St John's Wood NW8 (3 BR) | 3588993 Scott Ellis Gardens (unmapped) | 3 | 47 / 31% (47 / 31) | 307 / **378 / 477** / 633 (145) | 380 | 63 / 38% |
| Barking | P04 | 2 | 26 / 17% (25 / 17) | 141 / **171 / 210** / 247 (91) | 174 | 63 / 38% |
| Canary Wharf | P20 | 2 | 40 / 28% (39 / 28) | 216 / **253 / 317** / 421 (147) | 253 | 80 / 43% |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 41 / 27% (40 / 27) | 219 / **262 / 327** / 429 (143) | 261 | 100 / 100%* |
| Mile End (last night 13 Dec) | P12 | 2 | 45 / 31% (44 / 31) | 162 / **204 / 235** / 292 (120) | 204 | 70 / 85%* |
| Marylebone (numbers only) | P06 | 2 | 50 / 36% (50 / 36) | 322 / **417 / 533** / 667 (214) | 417 | 87 / 93%* |
| Primrose Hill (numbers only) | P14 | 1 | 46 / 30% (`pl_kpis` only) | no row (not pulled) | – | 0 / 0% |
| Greenwich (gone) / Islington, Hanger Lane (handed back) / Woolwich, Ladbroke Grove, Bayswater (intentional blocks) | P09 / P08, P10 / P07, P02, P03 | – | `pl_kpis` only | no row | – | * |

\* Inflated by handback or blocks. No `market.csv` / `pl_kpis` row for P15–P19. **Existing markets flat again:** bedroom P50 −£8 (P05) to +£1; market occ 30 0 to +1 point.

### Demand by submarket and period (neighbourhood daily data, 2 Dec pull; mean market occ, mean Δ vs STLY, mean mixed P50; [pk] = overnight change in occ vs the 1 Dec pull)
| Submarket (ref) | 3–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb |
|---|---|---|---|---|
| **N1 Hoxton/Islington 0–2 BR (Eagle Wharf)** | **57.9% (+0.2), £191** | 53.2% (−2.2), £212 | 21.1% (−1.7), £170 | 12.2% (**−6.8**), £172 |
| Camden (P11) | 47.6% (−2.1), £264 [+1.0] | 50.1% (−2.6), £329 [+1.1] | 18.7% (+4.8), £203 [+0.2] | 14.5% (+7.5), £224 [+0.2] |
| Shepherd's Bush (P13) | 50.3% (+6.4), £235 [+0.2] | **60.9% (+13.4)**, £290 [+0.2] | 15.1% (+3.2), £200 | 9.0% (+3.9), £206 |
| St John's Wood 3–5 BR (P05) | 51.7% (+0.7), £464 [+1.1] | 57.5% (−0.5), £591 [+0.7] | 20.4% (+5.2), £352 [+0.4] | 14.4% (+5.7), £368 [+0.4] |
| NW8 2–4 BR (3588993) | 49.6% (+7.2), £370 [+0.6] | 54.5% (−1.1), £460 | 15.0% (+4.6), £290 | 10.5% (+3.8), £301 |
| Barking (P04) | 27.5% (−0.8), £158 | 36.2% (+7.0), £170 [−0.9] | 5.3% (−0.2), £149 [−0.5] | 3.4% (−0.7), £157 |
| Canary Wharf (P20) | 44.1% (−2.4), £222 [+0.8] | 45.5% (+2.2), £249 [+0.9] | 15.2% (**+6.9**), £196 [+0.5] | 6.1% (+2.0), £214 |
| Canary Wharf (P01) | 43.0% (−4.8), £229 | 47.0% (+2.4), £262 | 14.3% (+6.0), £212 | 6.1% (+1.3), £227 |
| Mile End (P12) | 43.4% (−3.3), £221 [+1.1] | 39.5% (**−17.8**), £248 [+1.3] | 14.9% (−6.0), £197 | 10.5% (−0.6), £206 [+0.7] |
| Marylebone (P06) | 52.9% (+3.3), £414 [+0.9] | 50.4% (−5.0), £483 [+1.2] | 16.6% (+1.2), £313 | 12.3% (+3.8), £337 |

- N1 is the **busiest submarket in December (57.9%) but exactly level with last year (+0.2)**; Christmas/NYE −2.2, January −1.7, **February −6.8 vs STLY (the weakest February pacing of all ten)**. PriceLabs `occ_insights` for N1: "Occupancy for the next 6 months is at par with the same period last year"; surge 28 Dec – 1 Jan (+22.6% occupancy; prices +26.9% 28–31 Dec).
- Elsewhere unchanged in shape: Christmas/NYE ahead in Shepherd's Bush (+13.4) and Barking (+7.0), behind in Mile End (−17.8); January ahead everywhere except Mile End and N1, strongest Canary Wharf (+6.9 / +6.0) and St John's Wood (+5.2).

## 2. NEW submarket N1 7EH: 13 Eagle Wharf (3593000) and 19 Eagle Wharf (3593001)
Unmapped (P21/P22 candidates; not added to `id_map`). PriceLabs (`listing_data` 2 Dec): 1 bedroom each, base **295**, min **165**, max **850**, push on, `recommended_base_price` "Unavailable". Logs: Reyhan set base 280 / min 165 / max 850 and push ON on both 1 Dec 17:41–17:47Z, min-stay DSOs 27 Dec (7 n), 28 Dec (6 n), 29–31 Dec (4 n), then **base 280 → 295 on both at 21:27:39Z / 21:28:02Z** (source "reviewPrices").

### N1 market (Nearby Listings, compset 232 = Studio 2 / 1 BR 186 / 2 BR 44; bedroom band selected 0–2)
| | P25 | P50 | P75 | P90 | n |
|---|---|---|---|---|---|
| 1 BR (summary) | 138 | **172** | 211 | 245 | 186 |
| 2 BR (summary) | 224 | **262** | 302 | 329 | 44 |
| Mixed daily, mean next 30 (3 Dec – 1 Jan) | 160.5 | 196.7 | 241.8 | 298.9 | – |
| Mixed daily, mean next 60 | 147.7 | 183.4 | 228.5 | 277.4 | – |
| Mixed daily, mean next 90 | 145.3 | 179.7 | 225.5 | 272.8 | – |

| Market occupancy (daily mean from 3 Dec) | Next 30 | Next 60 | Next 90 |
|---|---|---|---|
| N1 market (STLY) | **56.7% (57.1)** | **38.9% (40.0)** | **30.0% (32.9)** |
| `pl_kpis` market_occupancy_next_30/60 | 53% | 37% | – |
| 13 Eagle Wharf / 19 Eagle Wharf (`pl_kpis`) | 27% / 20% | 18% / 10% | – |

### Is base 295 (min 165, max 850) right? Evidence for Corentin (base decisions are his)
- **295 sits above the 1 BR P90 (245) and 1.72× the 1 BR median (172); it is 7 under the 2 BR P75 (302).** It only fits if the flats are sold as 2-bed equivalents because they sleep 6. PriceLabs classes them 1 BR, and its own comparison set is 80% 1 BR.
- **What the base produces today** (`get_customizations`): occupancy-based adjustment profile "Aggressive" (0–15 days: −30% at ≤10% own occupancy; 16–30 days: −20%; 31–60 days: −15%), booking-recency factor default (−5% to −15%), last-minute "No Discount", **far-out premium +30% flat after 150 days**, min stay 3 weekday / 4 weekend. So prices to 31 Jan average about £205 (`prices.csv`, 168–281). That is 0.70× base, because an empty calendar triggers the discounts.
- **Open nights 7 Dec – 31 Jan (13 Eagle Wharf, 51 open): £10,080 vs mixed P25 / P50 / P75 £7,338 / £9,145 / £11,374 → 1.10× mixed P50, ≈ 1.26× an estimated 1 BR P50 (×0.87 ≈ £7,993).** January open (29 n) £5,477 vs mixed P50 £4,910. Market occupancy for January is 21.1% (Δ −1.7), so these flats are new and priced above the median in a month that is not pacing ahead.
- **Summer warning:** PriceLabs `final_price` monthly averages are **Jun £511, Jul £549, Aug £488, Sep £482** against mixed P50 £213 / £217 / £213 / £222 and P90 £344 / £347 / £348 / £343. That is 1.4–1.6× the market P90 once the +30% far-out premium sits on a 295 base. This will matter as soon as those dates are inside the booking window.
- **Min 165** = 1 BR P50 (172) minus £7 and above the January mixed P25 (126–143/night). It does not bind today (January low £177). **Max 850** does not bind anywhere in 360 days (highest monthly mean £549).
- **Corentin's estimate ADR £221 at 84% occupancy vs this market (estimates, mixed 0–2 BR):** market booked median ADR (`booked_50_percentile_price_avg`, Dec 26 – Nov 27) by month is 190 / 172 / 165 / 180 / 188 / 185 / 191 / 188 / 195 / 184 / 190 / 178, **mean ≈ £184**. Market occupancy last year for the same months (`market_occupancy_ly`) is 72 / 60 / 65 / 66 / 72 / 78 / 80 / 78 / 73 / 84 / 85 / 80, **mean ≈ 74%**. LY only reached 84% in Sep–Oct. Annual revenue per flat: **£221 × 84% × 365 ≈ £67,800** (Corentin) vs **£184 × 74% × 365 ≈ £50,000** (market median ADR at market LY occupancy). Corentin's figure needs ADR 1.20× and occupancy 1.13× the market. A 6-sleeper could earn the ADR premium; sustaining both premiums at once is NOT supported by this data.

### First booking: 13 Eagle Wharf 29 Dec – 3 Jan (5 nights over NYE), made 1 Dec
- Paid ADR **£176.83 × 5 = £884.15** (raw `prices_3593000.json` ADR; channel NOT CHECKED: the stay is not in `reservations.csv` because the listing is unmapped; no guest data used). PriceLabs `booked_price` (its price when the stay was booked): 262 / 256 / 258 / 262 / 255 = **£1,293**, so the stay was paid at **0.68×** PriceLabs. It is NOT CHECKED whether the stay was booked before or after the 21:27Z base change (280 → 295).
- **N1 market on the same 5 nights (29 Dec – 2 Jan), mixed 0–2 BR:** P25 173/182/184/171/155 = **£865**; **P50 218/221/220/207/192 = £1,058**; **P75 288/302/290/266/233 = £1,379**; P90 £1,715. Occ 57.5 / 61.0 / 60.4 / 52.7 / 42.2% (Δ −3.1 / −2.6 / +2.9 / +0.8 / +2.4).
- **Estimate left on the table:** **£174 vs the mixed P50** (paid = 0.84× median, just above the P25 £865); **£495 vs the mixed P75**; £41 vs an estimated 1 BR P50 (×0.87 ≈ £925) and ≈ £320 vs an estimated 1 BR P75 (≈ £1,205); **£409 vs PriceLabs' own price at booking**; £471 vs today's PriceLabs prices (281/280/277/265/252 = £1,355). The flat sleeps 6, so the 2 BR estimate (×1.33 ≈ £1,409 at P50) is the upper reference: **≈ £525 under**. All are estimates.
- **19 Eagle Wharf is still open over NYE:** 28 Dec – 1 Jan 260 / 265 / 263 / 261 / 249, 2 Jan 252 (min stay 6 on 28 Dec, 4 on 29–31 Dec). That is 1.2–1.3× the mixed P50; under the mixed P75 on 28 Dec – 1 Jan, but 2 Jan 252 is over its P75 (233). If the same ~0.68 channel/discount stack applies, it would sell at about £175/n again (estimate).
- **Twin pricing:** the two flats have identical PriceLabs prices on 45 of 60 dates. 19 Eagle Wharf is £12–16 lower on 18 Dec – 1 Jan (e.g. 20 Dec 220 vs 207), which is where 13's booking changes its own occupancy layer. Both are blocked 3–6 Dec.

### Events near N1 7EH (not in VENUES; mapped by proximity like P20; Emirates in VENUES = P08 only)
| Night(s) | Event (source) | 13 Eagle Wharf £ vs fortnight £ | Mixed P50 / P75 | Occ Δ | Read |
|---|---|---|---|---|---|
| 7–8 Dec | FOCUS 26 + GIANT Health, Business Design Centre (BDC) | 183 / 197 vs 183.0 | 184–186 / 219–225 | −1.0 / −4.5 | normal; 7 Dec level (£0.0) |
| 9 Dec | Arsenal v Real Madrid UCL 20:00, Emirates | 207 vs 183.2 | 188 / 222 | −4.0 | priced (+£23.8) |
| 10–11 Dec | droidcon London (BDC) | 214 / 226 vs 192.7 | 192–196 / 228–233 | −6.2 / −4.7 | soft; priced |
| 13 Dec | Arsenal v Bournemouth 14:00 | **180 vs 198.9** | 177 / 216 | +0.5 | normal; **−£18.9** |
| 20 Dec | Arsenal v Man Utd 16:30 | 220 vs 204.4 | 189 / 223 | **+8.6** | compression; priced (+£15.6) |
| 28 Dec – 1 Jan | NYE (13 booked; 19 open) | see above | 209–221 / 266–302 | −3.1 to +2.9 | market prices +26.9% (PriceLabs fp_insights) |
| 5 Jan | Arsenal v Brentford 19:30 | 195 vs 184.7 | 170 / 217 | +1.4 | priced |
| 9–10 Jan | Adventure Travel Show (BDC) | 186 / **182** vs 184.7 | 164–170 | −7.4 / −5.3 | soft; 10 Jan −£2.7 |
| **19–24 Jan** | **London Art Fair (BDC; preview 19, public 20–24)** | 195 / 198 / 195 / 196 / 207 / **186** vs 186.8 | 166–173 / 213–217 | **−5.8 / −4.1 / −3.8 / −7.1 / −6.0 / −3.2** | **soft vs STLY**; priced +£8–20 except 24 Jan (−£0.8) |
| 23 Jan | Arsenal v Newcastle (KO 15:00 vs 17:30 conflict) | 207 vs 190.6 | 171 / 215 | −6.0 | priced |
| 27 Jan | Arsenal v Sabah UCL 20:00 | **196 vs 199.2** | 170 / 217 | +3.4 | normal; −£3.2 |
| 14 Feb | Valentine's (Sun) | **220 vs 230.9** (neigh) | 169 / 218 | **−7.6** | soft; −£10.9 |
| 16 / 24–25 Feb | Garden Press Event / Workspace Design Show (BDC) | 219 / 218 / 223 vs 228.7 / 229.6 | 169–179 | −12.3 / −13.6 / −10.5 | soft |

- No N1 event shows compression except Arsenal v Man Utd 20 Dec (+8.6), and PriceLabs prices that night. **The London Art Fair week is 3–7 points under STLY.** These flats have no missed compression to report. 19 Eagle Wharf shows the same pattern (13 Dec −£14.9).

## 3. Existing units

### Edits logged since yesterday's run (`get_user_logs`, all Reyhan, 1 Dec 21:32:04–21:34:48Z; these explain the 21:28–21:35Z "evening batch" pushes)
| Listing | New DSO (copied to Vrbo where noted) | Visible effect (`prices.csv` yday → today) |
|---|---|---|
| P11 3064196 | 1–3 Dec **−7%** min 2 (was −4%); **9–16 Dec −7% min 3** (was −5% on 14–16); **17–18 Dec −3% min 2**; **24–25 Dec −2% min 2** (+Vrbo all) | darts R1 14–17 Dec £806 → **£766**; 23–25 Dec £783 → £769; 3 Dec 247 → 239 |
| P05 3166592 | **7–8 Dec −8%** min 2 (was −5%); **13–14 Dec −5%** min 2 (was −2%) | 7–8 Dec £712 → £755 and 13–14 Dec £767 → £797: **the engine rose more than the cut** (`unc` 453/431 → 473/477; 486/466 → 508/489) |
| P04 3562176 | **6–26 Dec −5% min 3** (back from −2% set 30 Nov) | 6–9 Dec £587 → £597; 13–15 £458 → £467; 20–23 £810 → £790 |
| 3588993 | 11–12 Dec −2% min 3; 13–15 Dec −2% min 2; 16–18 Dec −2% min 3; **4 Jan – 28 Feb −2%** | all 37 open to 29 Jan £13,273 → £13,053 |
| 3593000 / 3593001 | set-up + base 280 → 295 (section 2) | – |

No P20, P12, P13, P06 or P14 edit logged. All of the above go to Corentin as "confirm or revert" (a-reyhan-2011), not as new proposals. Note: P11 1–3 Dec −7% min 2 now covers 3 Dec (PL 239, Smoobu 187 = stale).

### P11 Camden: darts and January (PriceLabs refresh 1 Dec 21:32:40Z; Smoobu not pushed since)
| Nights | Ours PL (yday) [Smoobu] | Mixed P25 / **P50** / P75; est. matched (×1.05) | Occ Δ | Read |
|---|---|---|---|---|
| Darts R1 14–17 Dec | 174 / 181 / 186 / 225 = **£766** (£806) [177 / 180 / 184 / 202 = £743] | 756 / **969** / 1,196; ≈ 1,017 | −7.2 / −7.7 / −7.9 / −7.3 | **−£203 vs P50**, −£251 vs est. matched. 16 Dec −£24 = Reyhan −7% (`unc` 220 → 206 too) |
| 18 Dec (R1) | 275 (281) [289] | 223 / 274 / 343 | −2.6 | level with P50 |
| 23–25 Dec (23 = R2) | 267 / 248 / 254 = **£769** (£783) [281 / 260 / 269 = £810] | 685 / **871** / 1,180 | +0.4 / −3.3 / −11.7 | −£102 vs P50 |
| 3 Jan darts final | **147** (145) [145] | 177 / **219** / 273 | +0.3 | −£72 vs P50 |
| **3–28 Jan (26 open)** | **£4,207 (£162/n)** (£4,190) | 4,228 / **5,209** / 6,675; ≈ 5,469 | +4.6 avg (18.3%) | **26 of 26 under the P50 (−£1,002); £21 under the P25**; Smoobu 3–30 Jan £4,583 vs PL £4,601 |

- All darts nights still open 11 Dec – 3 Jan: 9 nights **£1,957** (yday £2,015) vs mixed P50 £2,333 (−£376); 8 of 9 under; Δ avg −5.2 (Camden market is soft on darts nights compared with last year).

### P20 Waterford Court: 14–18 Dec, 26 Dec, January (refresh 2 Dec 06:33:20Z; PL = Smoobu)
| Block | Ours (yday) | Mixed P50 / P75; 2 BR est. | Occ Δ (occ) | Read |
|---|---|---|---|---|
| 14–18 Dec (min 3) | 263 / 277 / **271** / **289** / 354 = **£1,454** (£1,531) | 1,098 / **1,378**; est. matched 1,208 | −12.3 / −11.2 / −9.2 / −9.1 / −3.4 (32.8%) | **16–17 Dec fell 315/316 → 271/289 with no edit logged**: `unc` 330/331 → 314/335 and price/unc 0.95 → 0.86 (layer; cause NOT CONFIRMED). The market is softer (Δ −9 vs −7 yesterday). Still £76 over the mixed P75 |
| 26 Dec orphan (+100%, min 1) | **599** (582) | 251 / 317; P90 431 | −0.7 | 1.39× mixed P90 |
| **3–29 Jan (27 open)** | **£5,584 (£207/n)** (£5,580) | 5,259 / 6,953; est. matched ≈ 5,785 | **+7.2 avg** (15.1%) | +£325 over mixed P50, −£201 under est. matched |

- **Min 180 effect:** 6 January nights under £200 (7 Jan 194, 10 Jan 184, 11 Jan 197, 13–14 Jan EAG 197 / 191, 18 Jan 199); none at or below 180 (yday 8 nights under £200).

### P12 Mile End: last week before the 13 Dec handback (refresh 2 Dec 06:33:17Z; PL = Smoobu)
| Nights | Ours (yday) | Mixed P25 / **P50** / P75 | 2 BR P50 / P75 × n | Occ / Δ |
|---|---|---|---|---|
| 3 Dec (min 2) | **212** (239) | 171 / **222** / 272 | 204 / 235 | 64.4%; −11.5 |
| 7–11 Dec (−8% min 3) | 225 / 221 / 229 / 229 / 259 = **£1,163** (£1,191) | 861 / **1,086** / 1,326 | 1,020 / 1,175 | 47.1%; −6.6 / +2.7 / +9.5 / +0.9 / +9.7 |
| 12–13 Dec (min 2) | 291 / 254 = **£545** (£539) | 350 / **435** / 534 | 408 / 470 | 45.4%; +7.0 / +4.7 |
| **All 8 open (2 Dec lapsed)** | **£1,920 (£240/n)** (same nights yday £1,969) | 1,382 / **1,743** / 2,132 | **1,632 / 1,880** | 48.8%; Δ avg +2.0 |

- −£49 overnight from the engine (`unc` 3 Dec 175 → 155, 7–8 Dec 208/210 → 188/191; no P12 edit logged). **Still 1.18× the 2 BR median and +£40 over the 2 BR P75.** 12 Dec rose to 291 (+£6) on Δ +7.0. 4–6 Dec Booked; 14 Dec Blocked. No verified event in Mile End's catchment.

### P04 Barking (refresh 1 Dec 21:34:14Z)
| Nights | Ours PL (yday) [Smoobu] | Mixed P25 / **P50** / P75 | 2 BR P50 × n | Occ Δ | Read |
|---|---|---|---|---|---|
| 6–9 Dec (min 3) | 149 / 150 / 150 / 148 = **£597** (£587) [599] | 489 / **602** / 803 | 684 | −8.7 / −0.3 / +2.1 / −6.5 | −£5 vs P50; soft |
| 13–15 Dec | 158 / 154 / 155 = **£467** (£458) | 370 / **459** / 592 | 513 | +3.1 / −2.6 / −2.6 | +£8 vs P50 |
| 20–23 Dec | 197 / 197 / 193 / 203 = **£790** (£810) [782] | 517 / **640** / 833 | 684 | +5.9 / +1.2 / +2.3 / +3.3 | +£150 over P50, −£43 under P75 |
| EAG 12–14 Jan | 131 / 133 / 135 = £399 | 349 / **443** / 576 | 513 | −2.8 / −0.7 / +4.2 | −£44 vs P50; 12 Jan −£0.8 vs fortnight |

### P05 St John's Wood (4 BR) (refresh 1 Dec 21:33:36Z)
| Nights | Ours PL (yday) | 4 BR P50 × n; mixed 3–5 BR P50; est. matched (×1.13) | Occ Δ | Read |
|---|---|---|---|---|
| 2 Dec | not in `prices.csv` (lapsed: NOT CONFIRMED here) | – | – | – |
| 7–8 Dec (−8%) | 377 / 378 = **£755** (£712) | **1,128**; 852; ≈ 963 | +1.7 / −5.7 | **−£373 vs 4 BR median** |
| 13–14 Dec (−5%) | 402 / 395 = **£797** (£767) | **1,128**; 823; ≈ 930 | +7.1 / +0.8 | −£331 vs 4 BR median |
| 21 / 29 Dec orphans (+300%, min 1) | 2,173 / 2,603 | 4 BR P90 1,207 | +2.5 / −0.8 | 1.80× / 2.16× the 4 BR P90 |
| **Valentine's 13–16 Feb** (neigh) | **£1,629** (£1,633); 14 Feb **400** (397) | 4 BR P25 × 4 = **1,808**; mixed P50 1,465; ≈ 1,655 | +8.5 / +3.3 / −1.3 / −0.5 | **14 Feb £10.1 under its fortnight (410.1)**; £179 under 4 BR P25 × 4 |

### P13 Shepherd's Bush (refresh 1 Dec 21:33:09Z) and twin
- 13–21 Dec main **£2,008** (yday £1,963; 13–16 Dec +£11–12 each, `unc` +7–9, engine) vs mixed P50 **£2,090** (−£82; 6 of 9 under); Δ to +13.2 on 21 Dec. Twin 3090701 **£1,868** (−£222 vs P50, 9 of 9 under). 17 Dec PL 239 vs Smoobu 203 (stale).
- 3–29 Jan main **£4,343** (yday £4,344) vs mixed **P25 £4,368** / P50 £5,383: still under the P25 (−£25), 27 of 27 under P50 (−£1,040). Twin £4,407.
- 14 Feb Eng v France: **192 vs fortnight 192.0 (level, £0.0)**; mixed P50 205; Δ −2.2.

### P06 Marylebone (numbers only; refresh 2 Dec 06:15:33Z)
- Open: 6–7 Dec **£535** (yday £528; mixed P50 £786; Δ +0.3 / +4.5); **12 Dec 500** (491; +75% min 1; mixed P75 516; Δ +8.5). 3 open Dec nights £1,035 vs mixed P50 £1,192.

### 3588993 Scott Ellis Gardens vs NW8 3-bed (refresh 1 Dec 21:35:09Z)
| Window (open) | Ours £ (yday) | Mixed P25 / **P50** / P75 | vs P50 | Occ / Δ |
|---|---|---|---|---|
| 10–20 Dec (10) | **3,971** (4,023) | 2,870 / **3,642** / 4,796 | +£329 | 46.7% / **+9.8** |
| **29 Dec orphan (+150% min 1)** | **1,379** (1,374) | 358 / 488 / 614; P90 864 | **+£891** | 60.2% / −5.3 |
| 4–23 Jan (20) | **5,931** (6,064) | 4,553 / **5,742** / 7,532 | +£189 | 14.9% / +4.0 |
| **All 37 open to 29 Jan** | **13,053** (13,273) | 9,152 / **11,582** / 15,191 | **+£1,471 (1.13×)**; excl. 29 Dec +£580 | 24.0% / +5.4 |

- Reyhan's −2% DSOs (21:34Z) cut the open nights by £220 overnight. The cuts landed where Δ is +8 to +16 (10–20 Dec). The 29 Dec +150% orphan is unchanged: 1.60× the mixed P90.

### P14 Primrose Hill at £565 (numbers only)
- `prices.csv` 2 Dec: 60 of 60 nights 3 Dec – 31 Jan open, none booked; price **565 only**; min stay 3 / 4; sum **£33,900**. Like-for-like 3 Dec – 30 Jan **£33,335** (yday £33,388). Refresh 2 Dec 06:15:05Z. `pl_kpis`: our occ 30/60 0% / 0%; market occ 30/60 46% / 30%.

## 4. Demand calendar, next 90 days (2 Dec – 2 Mar)
**Re-checked 2 Dec 2026 ~07:27Z.** `WebFetch` failed with `ENOTFOUND` on www.excel.london, www.alexandrapalace.com and www.londonartfair.co.uk (hosts outside the session's allowed domains). I then stopped fetching. **Every event fact below is a WebSearch summary restricted to the venue / organiser domain, checked 2 Dec 2026. None is a page read.**

- **World Darts Championship, Alexandra Palace, Fri 11 Dec – Sun 3 Jan** ([schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC FAQ](https://www.pdc.tv/wcfaq), [PDC 30 Nov](https://www.pdc.tv/news/2026/november/30/littler-to-play-kist-at-paddy-power-world-darts-championship)): SF Sat 2 Jan 19:30, final Sun 3 Jan 20:00. Great Hall; "record 180,000 tickets available" (allocation, not attendance). Conflicts: a PDC ballot release says to 4 Jan; PDC 30 Nov says the schedule of play "will be confirmed in due course". No play 24–26 Dec is still inferred.
- **London International Horse Show, ExCeL, Thu 17 – Mon 21 Dec** ([ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [organiser](https://londonhorseshow.com/)).
- **EAG Expo (EAG360) 2027, ExCeL, 12–14 Jan** ([ExCeL](https://www.excel.london/whats-on/eag-expo-2026), [organiser](https://www.eagexpo.com/)): trade show; opening 10:00–18:00 on 12–13 Jan.
- **MegaCon Live, ExCeL, Sat 23 – Sun 24 Jan** ([ExCeL](https://www.excel.london/whats-on/megacon-live), [tickets](https://megaconlive.com/london/tickets/)); the MegaCon homepage says 16–17 Jan (conflict). **Cisco Live EMEA, ExCeL, 8–12 Feb** ([Cisco](https://www.ciscolive.com/emea/attend.html), [ExCeL](https://www.excel.london/visitor/whats-on/cisco-live-2027): 7–12 Feb incl. day 0).
- **The O2 arena** ([listing](https://www.theo2.co.uk/events/venue/the-o2-arena)): Jingle Bell Ball 5–6 Dec; Bryson Tiller 7 Dec; Ocean Colour Scene 9 Dec; **RnB Winter Ball 13 Dec**; McLaren LIVE 14 Dec (one listing: indigo); The Darkness 16 Dec; Greg Davies 17 Dec; Kasabian 18 Dec; **Disney On Ice 24 Dec – 3 Jan**; Hot Wheels Monster Trucks 9–10 Jan; Anirudh 15 Jan (or 16); Mamma Mia! The Party 16 Jan; Five Finger Death Punch 27 Jan; BLOK3 29 Jan; Jack Whitehall 30 Jan. Kehlani 8 Dec and Pete Tong 11–12 Dec are not listed (UNVERIFIED).
- **NYE fireworks** ([london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026)): Thu 31 Dec 20:00 – Fri 1 Jan 00:30; final batch on sale, Ticketmaster only, £20–55, max 4. No attendance figure.
- **England v France, Sun 14 Feb 2027, 15:10 GMT, Allianz Stadium** ([Six Nations](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-france-14022027-1510), [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027): KO still "TBC" there). **Valentine's Day** Sun 14 Feb (calendar).
- **NEW, near Hoxton/Islington:** **London Art Fair, Business Design Centre N1 0QH, 19–24 Jan** (VIP preview 19 Jan; public 20–24 Jan) ([BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [fair](https://www.londonartfair.co.uk/)). BDC also lists FOCUS 26 and GIANT Health (7–8 Dec), droidcon (10–11 Dec), Adventure Travel Show (9–10 Jan), Garden Press Event (16 Feb) and Workspace Design Show (24–25 Feb) ([BDC events](https://www.businessdesigncentre.co.uk/events/)). The BDC page also lists **Tube strikes 4 Jan 12:00 – 5 Jan 12:00 and 23 Feb 12:00 – 24 Feb 12:00** (UNVERIFIED with TfL). **Arsenal at Emirates** ([fixtures](https://www.arsenal.com/news/arsenals-202627-premier-league-fixture-list-aONqx5R7tK9m), [festive](https://www.arsenal.com/news/our-premier-league-festive-fixtures-confirmed-alE089t2UjmG), [residents](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents)): 9 Dec UCL Real Madrid 20:00; 13 Dec Bournemouth 14:00; 20 Dec Man Utd 16:30; 2 Jan Ipswich 15:00; 5 Jan Brentford 19:30; 23 Jan Newcastle (15:00 vs 17:30 conflict); 27 Jan UCL Sabah 20:00. "Subject to change". No Hoxton/Shoreditch venue was searched (gap).

Effect = Occ Δ (compression ≥ +5, soft ≤ −2). VENUES (`seeker-estates/build/properties.py`, md5 `f739399a…`): O2 P01/P09/P07/P04; ExCeL P01/P04/P07/P15; Alexandra Palace P08/P11; Twickenham P18/P10/P13/P16; Regent's Park P05/P06/P14/P17; Emirates P08. P20, P12, 3588993 and the Eagle Wharf flats are not in VENUES.

| Nights | Event | Venue | Open properties | Effect (Occ Δ) | Ours £ vs fortnight £ | Priced by PriceLabs? |
|---|---|---|---|---|---|---|
| **6 Dec** | Jingle Bell Ball (Sun) | O2 | P04 | −8.7 soft | **149 vs 153.2** | **no (−£4.2)** |
| 8 Dec | Kehlani (UNVERIFIED, not listed today) | O2 | P04 | +2.1 | 150 vs 153.5 | no (−£3.5) |
| 7–11 Dec | FOCUS/GIANT, droidcon; Arsenal 9 Dec | BDC / Emirates | Eagle Wharf ×2 | −1.0 to −6.2 | 183–226 vs 183–193 | yes (7 Dec level) |
| 13 Dec | RnB Winter Ball / Arsenal | O2 / Emirates | P04; Eagle Wharf | +3.1; +0.5 | P04 158 vs 153.9; EW **180 vs 198.9** | P04 yes (+£4.1); EW no (−£18.9, not compression) |
| 14–17 Dec | Darts R1; Darkness 16, Greg Davies 17 | Ally Pally / O2 | P11; P20 | P11 −7.2 / −7.7 / −7.9 / −7.3; P20 −12.3 / −11.2 / −9.2 / −9.1 | P11 **174 / 181 / 186 / 225 vs 247.4**; P20 **271 / 289 vs 319.0** (16–17) | **P11 no; P20 no (new, −£78 on 16–17)** |
| 17–21 Dec | Horse Show | ExCeL | P04 20–21; P20 17–18 | P04 +5.9 / +1.2; P20 −9.1 / −3.4 | P04 197 / 197 vs 137.4; P20 18 Dec 354 vs 319.0 | P04 yes; P20 18 Dec yes |
| 13–21 Dec | pre-Christmas | – | P13; P05 13–14; 3588993 | P13 to +13.2; P05 +7.1 / +0.8; 3588993 to +15.9 | P13 £2,008 vs P50 £2,090; P05 £797 vs 4 BR £1,128; 3588993 £3,971 vs £3,642 | P13 partly; **P05 no**; 3588993 yes |
| 20 Dec | Arsenal v Man Utd | Emirates | Eagle Wharf | **+8.6** | 220 vs 204.4 (19: 207 vs 196.1) | yes |
| 20–23 Dec | Christmas; darts R2 | – / Ally Pally | P04 | +5.9 / +1.2 / +2.3 / +3.3 | £198/n vs 137.4 | yes |
| 23 Dec | Darts R2; Scrooge Cirque (not re-checked today) | Ally Pally | P11 | +0.4 | **267 vs 273.8** | **no (−£6.8)** |
| 24–25 Dec | no darts (inferred); Disney On Ice from 24 | – / O2 | P11 | −3.3 / −11.7 | 248 / 254 vs 273.8 | n/a (no event) |
| 26 Dec | Disney On Ice | O2 | P20 | −0.7 | 599 vs 339.0 | yes (manual +100%) |
| 27 Dec – 2 Jan | NYE; darts R3–SF | Embankment / Ally Pally | P04, P11, P13, P05, P20 taken; 13 Eagle Wharf sold 29 Dec – 3 Jan at £177/n; **19 Eagle Wharf open**; 3588993 / P05 29 Dec orphans | N1 −3.1 to +2.9; Shepherd's Bush +13.4 avg, Barking +7.0 | 19 EW 249–265 vs N1 mixed P50 207–221; 3588993 1,379 vs P90 864; P05 2,603 vs 4 BR P90 1,207 | 19 EW priced over P50; orphans over-priced |
| 3 Jan | Darts final | Ally Pally | P11 | +0.3 | **147 vs 162.3** | **no (−£15.3)** |
| **12–14 Jan** | **EAG Expo (trade)** | ExCeL | P20, P04 | P20 **+8.8 / +7.7 / +9.9**; P04 −2.8 / −0.7 / +4.2 | P20 **200 / 197 / 191 vs 201.1**; P04 131 / 133 / 135 vs 131.8 | **P20 no (−£15.3 over 3 n)**; P04 12 Jan −£0.8 |
| **19–24 Jan** | **London Art Fair** | BDC Islington | Eagle Wharf ×2 | −5.8 / −4.1 / −3.8 / −7.1 / −6.0 / −3.2 (soft) | 195–207 vs 186.8; 24 Jan 186 | yes, except 24 Jan (−£0.8) |
| 23–24 Jan | MegaCon (date conflict) | ExCeL | P20 | – | 224 / 214 vs 213.5 | yes (24 Jan +£0.5) |
| 8–12 Feb | Cisco Live | ExCeL | P20, P04 | – | P20 9–11 Feb 249 / 247 / 251 vs 252.4; P04 11 Feb 159 vs 160.9 | P20 9–11 under (−£10.2); P04 −£1.9 |
| 13–16 Feb | Valentine's (Sun 14) | – | P05; Eagle Wharf | P05 +8.5 / +3.3 / −1.3 / −0.5; N1 −7.6 | P05 14 Feb **400 vs 410.1**; EW 220 vs 230.9 | **P05 no (−£10.1)**; EW no (soft) |
| 14 Feb | England v France 15:10 | Twickenham | P13 | −2.2 | 192 vs 192.0 | level (£0.0) |

## 5. Missed compression: open nights on events priced at or below the fortnight
Same method and 17 Nov event set, nights 3 Dec – 17 Jan (`analyse02.py`; `cmp02.py` on `m01/out01.txt` vs `m02/out02.txt`). 1 Dec values in brackets. PriceLabs price; [Smoobu] where stale.

| Ref | Night(s) | Event | Ours 2 Dec (1 Dec) | Fortnight £ (1 Dec) | Gap £ (1 Dec) |
|---|---|---|---|---|---|
| P04 | 6 Dec | Jingle Bell Ball | 149 (146) | 153.2 (148.2) | 4.2 (2.2) |
| P04 | 8 Dec | Kehlani (UNVERIFIED) | 150 (148) [152] | 153.5 (149.0) | 3.5 (1.0) |
| **P20** | **16 Dec** | Darkness / Horse Show | **271 (315)** | 319.0 (315.9) | **48.0 (0.9)** |
| **P20** | **17 Dec** | Greg Davies / Horse Show | **289 (316)** | 319.0 (315.9) | **30.0 (not missed)** |
| P11 | 14 Dec | Darts R1 | 174 (179) [177] | 247.4 (251.1) | 73.4 (72.1) |
| P11 | 15 Dec | Darts R1 | 181 (186) [180] | 247.4 (251.1) | 66.4 (65.1) |
| **P11** | **16 Dec** | Darts R1 | **186 (210)** [184] | 247.4 (251.1) | **61.4 (41.1)** |
| P11 | 17 Dec | Darts R1 | 225 (231) [202] | 247.4 (251.1) | 22.4 (20.1) |
| P11 | 23 Dec | Darts R2 | 267 (271) [281] | 273.8 (274.2) | 6.8 (3.2) |
| P11 | 24, 25 Dec | Darts block (no play) | 248, 254 (254, 258) [260, 269] | 273.8 (274.2) | 25.8, 19.8 (20.2, 16.2) |
| P11 | 3 Jan | Darts final | 147 (145) [145] | 162.3 (161.7) | 15.3 (16.7) |
| | | **Total, same event set** | | | **12 nights / £377.0** (1 Dec **11 / £258.8**) |
| | | Verified events only (excl. 8 Dec) | | | 11 / £373.5 |
| | | Event nights with play / show (excl. P11 24–25 Dec, 8 Dec) | | | 9 / £327.9 |

**Change vs yesterday: +1 night, +£118.2** = the 11 common nights +£88.2 (price effect +£91, fortnight drift −£2.8) plus **P20 17 Dec newly missed +£30.0**.
- Price effect +£91: **P20 16 Dec +£44 (315 → 271, layer drop at the 2 Dec 06:33Z refresh, no edit logged)**; **P11 16 Dec +£24 (Reyhan −7% on 9–16 Dec plus engine `unc` 220 → 206)**; P11 14, 15, 17, 23, 24, 25 Dec +£30 (Reyhan −7% / −3% / −2% DSOs at 21:32Z); offset by P04 6 / 8 Dec −£5 (engine up despite −5% DSO) and P11 3 Jan −£2.
- Fortnight drift −£2.8: P11 R1 fortnight 251.1 → 247.4 (−£14.8 over 4 nights; the neighbouring 9–13 Dec were cut −7% too); P04 +£9.5; P20 16 Dec +£3.1; P11 23–25 Dec and 3 Jan −£0.6.
- **Read: two causes, both new overnight. (1) Reyhan deepened the P11 darts cuts again (R1 now £766, −£203 vs the mixed P50, Δ −7.5); (2) P20 16–17 Dec fell £71 with no logged edit while the Canary Wharf market softened (Δ −9 to −12).** On the Smoobu prices the OTAs get (stale for P11), the P11 R1 gap is 70.4 / 67.4 / 63.4 / 45.4 (£246.6 vs £223.6 on PriceLabs prices), and 23 Dec is not missed (Smoobu 281).
- **Not counted** (outside the 17 Nov set or after 17 Jan): **P20 EAG Expo 12–14 Jan £15.3** (yday £17.0; Δ +8 to +10); P04 EAG 12 Jan £0.8; P20 MegaCon 24 Jan £0.5 (date conflict); P20 Cisco 9–11 Feb £10.2 and P04 11 Feb £1.9; **P05 14 Feb Valentine's £10.1** (fortnight 410.1); P13 14 Feb £0.0 (level). **Eagle Wharf (new, not compression): 13 Dec Arsenal £18.9 (Δ +0.5), 24 Jan Art Fair £0.8, 27 Jan £3.2, 10 Jan £2.7, 7 Dec £0.0, Feb nights soft.**

**Larger under-market items outside the headline:** **13 Eagle Wharf NYE sale £884 vs N1 mixed P50 £1,058 (−£174) / P75 £1,379 (−£495) / PriceLabs at booking £1,293 (−£409)**; P11 3–28 Jan −£1,002 vs mixed P50 (under the P25); P13 3–29 Jan −£1,040 (under the P25); P05 vs 4 BR median 7–8 Dec −£373, 13–14 Dec −£331; P13 twin 13–21 Dec −£222; P11 darts all open −£376.
**Priced above a soft market:** P12 all 8 open (£240/n vs 2 BR P75 £235); P20 14–18 Dec (+£76 over mixed P75, Δ −9.0 avg); orphans P05 21/29 Dec, P20 26 Dec, **3588993 29 Dec (+150%, 1.60× P90)**; **Eagle Wharf summer final prices 1.4–1.6× N1 P90 (far-out +30% on base 295)**.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived, summary horizon unstated); daily percentiles mix bedrooms (N1: Studio + 1 BR + 2 BR, 80% 1 BR), so "est. matched" values, the 1 BR / 2 BR NYE references and the Corentin-vs-market revenue comparison are ESTIMATES. N1 `booked_50_percentile_price` and `market_occupancy_ly` are mixed-band monthly figures. No Market Dashboard / Competitor Listings pulled. Today's neighbourhood horizon is 360 days (540 yesterday). Not pulled: 3593001 (same coordinates), P14 compset, P09, P02/P03/P07/P08/P10, P15–P19.
2. **Eagle Wharf booking:** channel, fee split, extra-guest fees and whether it was made before or after the 21:27Z base change are NOT CHECKED (listing unmapped, not in `reservations.csv`; I did not query Smoobu). 3593000 / 3593001 are not in `id_map.json` or policy.
3. **Causes not confirmed:** P20 16–17 Dec −£44 / −£27 (layer 0.95 → 0.86, no edit logged); 19 Eagle Wharf £12–16 under 13 on 18 Dec – 1 Jan. I did not pull P20 overrides or customizations.
4. **Stale Smoobu:** P11 / P05 / P04 / P13 last pushed 1 Dec 21:32–21:34Z. Event-night comparisons use PriceLabs prices; Smoobu values are quoted where they differ, and the OTA price was not checked.
5. **Not in `prices.csv`:** 2 Dec (tonight), so P05 2 Dec lapse is NOT CONFIRMED here. Feb values are neighbourhood `final_price`; P05 13–16 Feb availability NOT CHECKED.
6. **Events** are domain-restricted search summaries, not page reads. These hosts must be allowed in the session's network settings: www.excel.london, www.alexandrapalace.com, www.londonartfair.co.uk (plus www.theo2.co.uk, www.london.gov.uk, www.sixnationsrugby.com, www.pdc.tv, www.businessdesigncentre.co.uk, www.arsenal.com, help.englandrugby.com, untested today). Open conflicts: darts final 3 vs 4 Jan and PDC "schedule to be confirmed"; no-play 24–26 Dec inferred; MegaCon 23–24 vs 16–17 Jan; Cisco 7 vs 8 Feb start; Arsenal 23 Jan KO; England v France KO "TBC" on the ticketing page; Kehlani 8 Dec and Pete Tong 11–12 Dec not listed; Scrooge Cirque not re-checked today; BDC Tube-strike dates not checked with TfL. **Hoxton/Shoreditch music venues (e.g. Village Underground, EartH, O2 Academy Islington) not searched.** No attendance figures stated (darts "180,000 tickets available" is an allocation).
