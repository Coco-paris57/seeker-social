# Market & demand calendar: run D = 2026-12-12 (window 12 Dec 2026 – 11 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07, P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. P06 (policy block, but selling) and P12 (policy handback after 13 Dec, but open and re-priced) are numbers only; no opportunity is counted for them.
- **PriceLabs calls today** (read-only, strictly one per message, 07:05–07:20Z; no write, sync or refresh tool):
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3064196 (P11), 3064856 (P13), 2699998 (P12), 3593000 (N1), 3588993 (Scott Ellis), 3166592 (P05), 3562176 (P04), 3547481 (P20), 3288517 (P06), 3320302 (P01). Each: listing_id matches, `all_operations_ok=true`, source NL, 540 stay dates from 15 Jun 2026. Saved as `scratchpad/m12/neigh_<id>.json`.
  - `get_user_logs` (listing, 11–12 Dec): **5 entries, all Reyhan, 11 Dec 22:43:28–22:45:13Z** (§3c, §3d). **None for P12, P13, P05, P06 or 13 EW**, so the 11 Dec 07:50Z refresh of those listings has no user edit behind it in the log.
  - `get_listing_prices reason=true`: Scott Ellis 17 Dec and 29 Dec; P11 14 Dec and 4 Jan; P20 3 Jan.
  - `get_listing_date_overrides` P11 (12 Dec – 10 Feb).
- **`market.csv`:** `data/snapshots/2026-12-12/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 11 Dec (first 234 lines md5 = 11 Dec file, `98dd7586…`) and appended **11 rows** (same 9 compsets + N1 1 BR / 2 BR) → **245 lines** (`scratchpad/m12/wmarket12.py`).
- **Prices:** `prices.csv` 12 Dec, column `pricelabs_price`, covers **13 Dec – 10 Feb**; "yday" = the 11 Dec `prices.csv`. After 10 Feb the figure is PriceLabs `final_price` from neighbourhood data (labelled).
- **Refresh times** (`last_refreshed_at`, raw price files): **P11 12 Dec 00:44:59Z**; P02 00:09Z; P14/P07/P01/P08–P10 05:36–05:47Z; **P20 and P04 12 Dec 06:48:59 / 06:49:01Z** (first since 10 Dec 08:01Z); **Scott Ellis 11 Dec 22:45:18Z and 19 EW 22:45:34Z** (seconds after Reyhan's edits); Bayswater 11 Dec 19:24Z; **P12, P13 + twin, P05, P06, 13 EW 11 Dec 07:50:25–07:50:34Z** (not in tonight's wave).
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). **[pull]** = occupancy change vs the 11 Dec pull. Compression ≥ +5, soft ≤ −2.
- **est. matched** = mixed daily P50 × (bedroom summary P50 ÷ mean mixed P50 12 Dec – 3 Jan) (`fac10.py`): P04 1.02, P13 0.85, P11 1.05, P05 1.15, P20 1.13, P12 0.91, Scott Ellis 0.95, P06 0.97, P01 1.11, N1 1 BR 0.88. **These are estimates.**
- **Fortnight method unchanged** (`analyse11.py` / `cmp11.py`, cut-off moved to 13 Dec, the first date in today's `prices.csv`). Output `scratchpad/m12/out12.txt`. Other runs: `k12.py`, `mine.py`, `q3.py`, `gen.py`, `ew10.py`.

## 1. Submarket table
Prices are P25 / **P50 / P75** (n) from the 12 Dec `market.csv` rows (`p25`–`p75`, PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ is `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 12 Dec `market_occupancy_next_30/60`). Our occ is `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (11 Dec) | P25 / **P50 / P75** £ (n) | P50 11 Dec | Our occ 30/60 (11 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 47 / 33% (48 / 33) | 140 / **173 / 211** (186) | 173 | 13 EW 30 / 15% (33 / 17); 19 EW 37 / 18% (unch.) |
| Camden | P11 | 2 | 42 / 29% (43 / 30) | 235 / **296 / 328** (176) | 297 | 47 / 23% (50 / 25) |
| Shepherd's Bush | P13 | 2 | 43 / 28% (unch.) | 186 / **217 / 265** (113) | 219 | 47 / 23% (50 / 25) |
| St John's Wood | P05 | 4 | 47 / 33% (unch.) | 452 / **571 / 702** (95) | 571 | 67 / 60% (70 / 60) |
| NW8 | 3588993 Scott Ellis | 3 | 44 / 28% (unch.) | 311 / **379 / 479** (142) | 380 | **70 / 58%** (57 / 52) |
| Barking | P04 | 2 | 26 / 16% (27 / 16) | 143 / **173 / 213** (91) | 172 | 53 / 27% (60 / 30) |
| Canary Wharf | P20 | 2 | 36 / 24% (unch.) | 210 / **253 / 311** (149) | 255 | 53 / 38% (60 / 42) |
| Canary Wharf (handback) | P01 | 2 | 36 / 24% (37 / 24) | 215 / **262 / 319** (145) | 262 | 100%* |
| Mile End (numbers only) | P12 | 2 | 39 / 27% (unch.) | 163 / **206 / 244** (120) | 206 | 43 / 22% (47 / 23) |
| Marylebone (numbers only) | P06 | 2 | 45 / 31% (unch.) | 323 / **416 / 521** (217) | 419 | 73 / 87%* |
| Primrose Hill (numbers only) | P14 | 1 | 39 / 27% (`pl_kpis` only) | no row | – | 0 / 0% |
| Bayswater / Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P03 / P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 51/37, 46/31, 27/18, 47/33, 37/24, 32/20 | no row | – | 100%* |

\* Handback or block. P15–P19 are not in PriceLabs.

**Market overnight:** bedroom P50s were flat to slightly down (−£3 to +£1: P06 −3, P13 −2, P20 −2, P11 −1, Scott Ellis −1, P04 +1, others 0). Market occ 30 moved 0 to −1 point (window roll). **No submarket moved enough to explain any of tonight's price changes.**

### Demand by submarket and period (12 Dec pull)
Mean market occ, (mean Δ vs STLY), mean mixed P50, [occ change vs the 11 Dec pull]. `q3.py`. The first period now starts 12 Dec (yesterday 11 Dec).

| Submarket (ref) | 12–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 57.4% (+4.7), £189 [+0.5] | 57.2% (−2.6), £212 [+0.9] | 24.1% (−2.0), £169 [+0.6] | 14.3% (**−6.8**), £175 [+0.1] | 11.1% (−4.4), £194 |
| Camden (P11) | 45.8% (−3.6), £259 [**+2.0**] | 57.6% (−3.5), £330 [+0.8] | 20.2% (+3.0), £197 [+0.1] | 16.2% (+7.0), £222 [+0.5] | 15.6% (+13.0), £240 |
| Shepherd's Bush (P13) | 50.5% (−3.6), £236 [−0.2] | **64.4% (+5.9)**, £293 [−0.7] | 16.2% (+1.5), £202 [+0.3] | 10.5% (+3.1), £210 | 10.8% (+7.8), £215 |
| St John's Wood 3–5 BR (P05) | 52.5% (+1.1), £463 [+0.8] | 65.3% (+1.0), £583 [+0.8] | 24.3% (**+6.3**), £338 [+0.3] | 17.2% (+5.7), £358 | 13.8% (+9.8), £388 |
| NW8 2–4 BR (Scott Ellis) | 48.6% (+4.1), £371 [+0.8] | 61.7% (+0.5), £461 [+0.2] | 19.2% (+4.6), £281 [−0.1] | 13.2% (+3.4), £292 | 9.4% (+6.5), £318 |
| Barking (P04) | 32.8% (+4.5), £166 [+1.3] | 45.1% (**+9.7**), £177 [+0.4] | 8.0% (+1.6), £154 [+0.1] | 5.4% (+1.2), £161 | 2.9% (+1.3), £163 |
| Canary Wharf (P20) | 42.3% (**−8.4**), £217 [−0.5] | 50.2% (+1.3), £243 [+0.1] | 15.1% (+3.3), £188 [−0.5] | 8.2% (+2.3), £206 [−0.5] | 4.6% (−2.4), £212 |
| Canary Wharf (P01 compset) | 42.7% (−8.7), £227 [+0.5] | 51.5% (+0.3), £256 [+0.9] | 15.3% (+3.3), £201 [−0.5] | 8.5% (+1.7), £216 [−0.5] | 4.6% (−4.4), £219 |
| Mile End (P12) | 37.7% (**−10.5**), £217 [+1.2] | 40.4% (**−23.5**), £243 [−0.3] | 15.6% (−6.7), £188 [+0.6] | 11.6% (−0.6), £196 [+0.5] | 9.4% (+1.0), £207 |
| Marylebone (P06) | 51.9% (−0.4), £409 [+1.5] | 58.2% (−3.3), £484 [**+2.4**] | 20.1% (+1.5), £311 [+1.0] | 12.6% (+1.9), £332 | 10.4% (+5.8), £354 |

**Change vs yesterday:** every submarket and period moved **−0.7 to +2.4 points** against the 11 Dec pull. The only moves of 2 points or more are firming: Camden 12–24 Dec +2.0 and Marylebone Christmas–NYE +2.4. Canary Wharf January/February is the only slight softening (−0.5). The pattern is unchanged: Barking and Shepherd's Bush lead Christmas, St John's Wood/NW8/Canary Wharf lead January, Mile End is weakest (Christmas–NYE Δ −23.5).

## 2. 26 Dec has now stepped. All four open listings vs market percentiles; 27 Dec and 12 Jan forecasts
**Market on 26 Dec vs the 11 Dec pull:** occupancy −0.2 to +1.8, P50 unchanged (£0 to −£1) on every compset. **The cuts come from the engine** (0–15 OBA band entered at the 11 Dec 07:50Z refresh, when 26 Dec was 15 days out). They are not a market move.

| Ref | 26 Dec now (yday) | Status | P25 / **P50** / P75 / P90 | Where now | Yesterday's forecast | Fortnight |
|---|---|---|---|---|---|---|
| P06 (numbers only) | **386** (508) | open, min 2 | 367 / **480** / 590 / 799 | **−£94 under P50**; +£19 over P25 | ≈ £416: came in **£30 lower** | 341.6 |
| 13 EW | **229** (258) | open, min 3 | 168 / **207** / 257 / 338 | +£22 over P50; −£28 under P75 | ≈ £225 ✓ | 203.0 |
| P12 (numbers only) | **274** (303) | open, min 2 | 199 / **234** / 287 / 379 | +£40 over P50; −£13 under P75 | ≈ £287: came in £13 lower | 245.6 |
| P20 | **518** (556) | open, min 1 | 198 / **238** / 311 / 402 | **+£116 over P90; 2.18× P50**; Δ −4.5 (soft) | unknown | 285.7 |

- P06 also fell on 25 Dec (411 → 381; P50 469) and on 13–24 Dec. Its 7 open nights from 13 to 26 Dec total **£2,314 (yday £2,591)** vs P25 £2,212 / **P50 £2,898**. All 7 are under P50 and 1 is under P25, while Marylebone firmed (pull +0.2 to +2.2). Numbers only (policy block).
- P20 26 Dec: `uncustomized_price` 331 → 341, so the base rose. The +100% DSO (Reyhan, 9 Dec) keeps it far above the market. P20 25 and 27 Dec are Booked.

**27 Dec (15 days out at the next refresh; forecasts are estimates and assume the listing is refreshed).** Open on 27 Dec: only **13 EW** and **P12**. P14 (numbers only) is at £565. P04, P05, P06, P11, P13 twin, P20, Scott Ellis and 19 EW are Booked; P13 3064856 is twin-blocked.
- **13 EW 254 → ≈ £226** (26 Dec step ×0.888). Market P25 165 / **P50 206** / P75 248, so this would put it ≈ £20 over P50.
- **P12 307 → ≈ £278** (26 Dec step ×0.904). Market 199 / **235** / 287, so ≈ £43 over P50 and under P75.
- **Caveat:** both were last refreshed 11 Dec 07:50Z and were not in tonight's 00:xxZ wave. If the daytime-skip pattern continues, the step may not land tomorrow.

**12 Jan (30 days out at the next refresh; estimates from each listing's observed 30-day step):**
- **P04 138 → ≈ £163** (10/11 Jan did ×1.18/×1.19 today); market 120 / **151** / 189, so ≈ £12 over P50.
- **P11 152 → ≈ £160** (11 Jan ×1.054); market 157 / **189** / 253, so still ≈ £29 under P50.
- **P12 195 → ≈ £206** (10 Jan ×1.055); market 152 / **178** / 236.
- **13 EW 173 → ≈ £185** (10 Jan ×1.07); market 126 / **165** / 208.
- **19 EW 174 → ≈ £167–174.** Its 10 Jan step was **×0.96** at the 22:45Z refresh, the opposite direction to 13 EW.
- **P13: unclear.** At the 30-day line 3064856 did ×0.94 (10 Jan 166 → 156) and the twin did ×1.08 (162 → 175). 12 Jan is 174 / 168 against market 162 / **203** / 245.
- **P20 205 → ≈ flat.** There is no visible 30-day step: 10–12 Jan all moved −1% to −2% at the 06:49Z refresh. Market 151 / **179** / 247.

## 3. Existing units

### 3a. P11 Camden darts (14–18 Dec): fell another £13 while Camden firmed +1.8 to +2.8 points
- **Market:** Camden 14–18 Dec pull **+2.6 / +2.8 / +2.8 / +2.1 / +1.8** (yesterday +0.8 to +2.1). P50 −£3 to £0. Δ STLY −7.1 to −2.3.
- **Ours:** 172 / 174 / 180 / 192 / 228 = **£946** (yday £959, **−£13**). P11 was refreshed at 00:45Z.
- **`reason` 14 Dec:** base 286, seasonality −13%, **demand −18% (str)** → 203, **OBA −15%** → **172**. There is **no DSO and no event uplift** on 14 Dec. The P11 override list has min-stay-only entries on 12–18 Dec (min 3/3/3/3/2/2) and no price.

| Nights (open) | Ours today (yday) | Mixed P25 / **P50** / P75; est. 2 BR (×1.05) | Read |
|---|---|---|---|
| **Darts R1 14–18 Dec** | **£946** (£959) | 940 / **1,200** / 1,482; ≈ 1,260 | **−£254 vs P50** (yday −£247). 5 of 5 under P50. **14, 16 and 17 Dec under P25** (172 vs 173; 180 vs 181; 192 vs 193); 15 Dec at P25 (174) |
| 3 Jan (darts final) | 156 (173) | 169 / **213** / 270 | −£57 vs P50; **under P25** |

`policy.json` `price_changes` (21 Oct) reads: "P11 Camden darts nights 13-17 Dec raised (Corentin); average above £300/night". **14–17 Dec now averages £179.50** (£718 for 4 nights; yesterday £181.50). This stays a confirm-or-revert item for Corentin.

### 3b. Scott Ellis NW8: two causes. 17–20 Dec is the engine reacting to the new 13–16 Dec block; 29–31 Dec is Reyhan's DSOs (+20%/+30%)
**New block 13–16 Dec** (`prices.csv` Blocked, `available` False; open yesterday at 345 / 323 / 312 / 328 = £1,308). Market on those nights: occ 42.2% avg, Δ +0.7 to +2.5, P50 sum £1,328. So the nights were at about P50 when open. Who set the block and why is NOT CHECKED: there is no PriceLabs log entry, since blocks come from Smoobu or the channel.

**17–20 Dec (+17%) = engine, triggered by the block.** `reason` 17 Dec (refreshed 11 Dec 22:45Z): base 450, seasonality +2%, demand −11% → 410, **OBA +2%** → **420**. Yesterday's 359 implies OBA ≈ −12% if demand was unchanged (359/410 = 0.876; this is an inference, because yesterday's 17 Dec `reason` was not pulled). Own occ next 30 went **57 → 70%** and next 7 **29 → 86%**, consistent with the block counting as occupied. Raw `uncustomized_price` rose by a similar ratio (303 → 355). Market pull on 17–20 Dec was only +0.2 to +1.3, with P50 −£3 to £0. **Not market.**

**29–31 Dec = Reyhan, 11 Dec 22:43:28–22:43:33Z** (`get_user_logs`): DSO **29–30 Dec +20%, min 4** and **31 Dec +30%, min 4**. At 22:44:04Z Reyhan also set **1–2 Jan to min stay 2** with no price change, which explains the 3→2 min-stay move. `reason` 29 Dec: seasonality −5%, **demand +58%**, OBA +10%, **DSO +20%** → **894**. 31 Dec: 790 / 1.10 × 1.30 = 934 ✓. This means yesterday's DSO was +10%. **These are user edits, not engine or market:** NW8 pull was +0.3 to +0.6 and P50 −£2 to −£4.

| Scott Ellis open nights | Ours today (yday) | Mixed P25 / **P50** / P75 / P90 | est. 3 BR (×0.95) | Δ STLY | Where now |
|---|---|---|---|---|---|
| 17–20 Dec (4 n) | 420 / 449 / 497 / 436 = **£1,802** (£1,541) | 1,185 / **1,533** / 2,000 / 2,820 | 1,456 | +3.6 to +10.0 | was at about P50; **now between P50 and P75** (+£269 over P50). No night over P75 |
| **29–31 Dec (3 n, min 4)** | **894 / 863 / 934 = £2,691** (£2,324) | 1,056 / **1,442** / 1,798 / 2,411 | 1,370 | −5.0 / −3.7 / +5.9 | **over P90 on 3 of 3** (837 / 794 / 780); **1.87× P50**, +£893 over P75 |
| 1–2 Jan (min 2) | 661 / 540 = £1,201 (£1,199) | 576 / **763** / 973 | 725 | +13.8 / +12.1 | over P75 on both |
| 24 Jan – 10 Feb (18 n) | £6,410 (like-for-like 17 n £6,087 vs £6,089) | 4,000 / **5,044** / 6,835 | 4,792 | avg +4.9 | unchanged; between P50 and P75; over P75 on 4 |

**Read:** a 4-night minimum on 29 Dec – 1 Jan at 1.87× the NW8 median, with 29–30 Dec below STLY, sits at the top of the market. That is Reyhan's edit layered on an engine price that was already over P75 after the 11 Dec OBA flip. Any 4-night stay on 29 Dec – 1 Jan (incl. 1 Jan 661) now costs **£3,352** vs mixed P50 £1,854 for the same nights (estimate). The edit sits alongside the open "NYE hold list / end 20% offer" item. It goes to Corentin as confirm or revert.

### 3c. 19 EW 30–31 Dec 350 / 379 (+18–20%): Reyhan's DSOs, not engine or market
- **`get_user_logs`: Reyhan, 11 Dec 22:45:06Z 19 EW 29–30 Dec +20% min 4; 22:45:13Z 31 Dec +30% min 4.** These are the same pattern as Scott Ellis, 90 seconds later. 29 Dec is Booked (299 → 332, no revenue effect).
- **N1 market on these nights:** pull +1.4 / +0.8, P50 £221 / £220 (unchanged), Δ −0.2 / +2.4.

| 19 EW | Ours (yday) | N1 P25 / **P50** / P75 / P90 | est. 1 BR (×0.88) | Where |
|---|---|---|---|---|
| 30 Dec | **350** (291) | 182 / **221** / 299 / 372 | 194 | +£51 over P75, £22 under P90 |
| 31 Dec | **379** (321) | 181 / **220** / 289 / 374 | 194 | **over P90** (+£5); 1.72× P50 |
| 30–31 Dec | **£729** (£612) | 363 / **441** / 588 / 746 | 388 | +£141 over P75; ≈ 1.9× est. 1 BR P50 |
| 1–8 Jan (8 n) | £1,481 (£1,573, −6%) | 1,128 / **1,431** / 1,783 | 1,259 | just over P50 in total; under P50 on 6 of 8 |
| 30 Dec – 8 Jan (10 n, min 4) | £2,210 (£2,185) | 1,491 / **1,872** / 2,371 | 1,647 | between P50 and P75 |

The 1–8 Jan −5 to −7% is the engine: raw `uncustomized_price` fell by the same ratio (1 Jan 272 → 249, 4 Jan 179 → 165), and N1 pull was +0.2 to +1.8 (firmer). **19 EW 13 Dec is newly Blocked** (was open at 214). Who and why NOT CHECKED. 13 EW is Booked on 30–31 Dec.

### 3d. January cuts on P11, P20 and the P13 twins: engine in every case. The market was flat or firmer
| Listing, nights | Ours today (yday) | Market pull / P50 change | Cause (evidence) | Where vs market now |
|---|---|---|---|---|
| **P11 3–10 Jan** (8 open) | **£1,353** (£1,509, −10.3%) | pull 0.0 to +0.5; P50 −£1 to −£3 | `reason` 4 Jan: base 286, seasonality −26%, demand −10% → 192, **OBA −10%**, DSO −5% → 164 (yday 184). The **−5% DSO is old** (P11 override list: January −5% created 7 Sep, last updated 7 Dec 09:48Z). Raw `uncustomized_price` fell only −1% to −3% (4 Jan 170 → 165), so ≈ 8 points of the cut sit in the customisations, which can only be OBA. Own occ next 7 43 → 29%, next 30 50 → 47%. **Engine (OBA), not market, not a user edit** | **8 of 8 under P50 (−£256)**, 1 under P25 (3 Jan 156 vs 169). Est. 2 BR P50 £1,689. Jan 4–31: **£4,717 vs P50 £5,459 (−£742; 27 of 28 under P50; 4 under P25)** |
| **P20 3–9 Jan** (7 open) | **£1,463** (£1,633, −10.4%) | vs the 10 Dec pull (P20's last refresh): occ −0.2 to +1.4, P50 −£3 to £0 | `reason` 3 Jan: base 330, seasonality −17%, **demand −10% (str)** → 246, **OBA −10%**, DSO −5% (Reyhan 9 Dec Jan −5%) → 210 (yday 238). Raw `uncustomized_price` fell 239 → 214 (−10.5%), so most of the cut is the engine's **demand factor**, recalculated at the first refresh in 2 days (10 Dec 08:01Z → 12 Dec 06:49Z). Own occ next 30 60 → 53%. **Engine, not market** | Still **over P50 on 7 of 7** (+£145 mixed); est. 2 BR P50 £1,489, so ≈ at matched P50. Jan 3–31 (28 open) £5,914 vs P50 £5,242 |
| **P13 3064856 9–10 Jan** | 151 / 156 (164 / 166) | pull +0.9; P50 −£1 / £0 | `uncustomized_price` 156 → 143, 145 → 140, so **engine market factors**. No P13 log entry on 11–12 Dec | 3–10 Jan **£1,227 vs P25 £1,285 / P50 £1,618: under P25 on 8 of 8** |
| **P13 twin 3090701 3–9 Jan** | £1,312 (£1,402, −6/−7%); 10 Jan 162 → 175 | as above | `uncustomized_price` −7% (3 Jan 184 → 170), so engine. Refreshed 11 Dec 07:50:27Z, 2 s after 3064856 | 3–10 Jan £1,487: under P50 on 8 of 8, over P25 on 8 |

**Note on P13:** the two halves of one flat now price 3–9 Jan **£31–35 a night apart** (3064856 151–154 vs twin 185–189), and on 10 Jan they move in opposite directions. This follows from the two occupancy profiles on one flat already flagged (yesterday's item 2). January 3–31: 3064856 £5,005 / twin £5,134 vs P50 £5,842 (29 of 29 under P50 on both).

### 3e. P12, P05, P04, P14 (short)
- **P12 (numbers only)** 15–27 Dec (13 open) **£3,260** (yday £3,440, −£180) vs P25 £2,360 / **P50 £2,899** / P75 £3,571. Over P75 on 1 night (27 Dec 307), none under P50. Mile End pull 0.0 to +2.8, Δ −3.8 to −34.0. No P12 log entry 11–12 Dec. The 07:50Z refresh is engine-only.
- **P05 (numbers only on orphans):** 21 Dec **1,947** and 29 Dec **2,407** (min 1) vs mixed P75 £696 / £805 and P90 £909 / £997. St John's Wood January Δ +6.3.
- **P04** 13–15 Dec 159 / 157 / 157 (min 2) vs P50 159 / 161 / 160: at P50. Barking pull +1.5 to +2.0.
- **P14 (numbers only):** open at £565 throughout.

## 4. Demand calendar, next 90 days (12 Dec – 11 Mar)
**Re-checked today (12 Dec 2026 ~07:15Z) by WebSearch restricted to `theo2.co.uk`.** These are search summaries, not page reads: `www.theo2.co.uk` did not resolve for WebFetch, so the host has to be allowed in the session's network settings. Other rows are carried from the 11 Dec check and labelled. No attendance figure was stated by any source.

| Event | Dates | Sources (checked) |
|---|---|---|
| **The O2 arena (re-checked 12 Dec)** | RnB Winter Ball **Sun 13 Dec** (doors 18:00); **Don Toliver Tue 15 Dec: rescheduled** (O2: "tickets for the original date are valid for the 15th"; an older listing still shows 7 Dec, which is outdated); The Darkness **Wed 16 Dec** (doors 18:30); **Greg Davies 17 Dec**; **Kasabian 18 Dec** (doors 18:30); **Amr Diab 20 Dec**; **Disney On Ice 24 Dec – 3 Jan**, with listed performances 24 Dec to 2 Jan | [O2 arena](https://www.theo2.co.uk/events/venue/the-o2-arena), [Don Toliver](https://www.theo2.co.uk/events/detail/don-toliver-2026), [Kasabian](https://www.theo2.co.uk/events/detail/kasabian-2026), [Darkness](https://www.theo2.co.uk/events/detail/the-darkness-2026), [RnB Winter Ball](https://www.theo2.co.uk/events/detail/rnb-winter-ball), [Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic), [calendar](https://www.theo2.co.uk/events/calendar) |
| O2 conflicts: status | **Greg Davies 17 vs 18 and Kasabian 18 vs 19: today's summary gives 17 and 18 only** (yesterday the pages disagreed). Disney On Ice end: "3 Jan" (run) vs last listed show 2 Jan. All from summaries; **not settled by a page read** | as above |
| World Darts Championship, Alexandra Palace (checked 11 Dec) | R1 11–19 Dec; R2 from 20 Dec; R3 from 27 Dec; R4 from 29 Dec; QF 1 Jan; SF Sat 2 Jan; final Sun 3 Jan | [PDC](https://www.pdc.tv/news/2026/december/01/2026-27-paddy-power-world-darts-championship-round-one-schedule/), [Ally Pally](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/) |
| London International Horse Show, ExCeL (11 Dec) | Thu 17 – Mon 21 Dec | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show) |
| Arsenal home, Emirates (11 Dec) | Bournemouth Sun 13 Dec 14:00; Man Utd Sun 20 Dec 16:30; Ipswich Sat 2 Jan 15:00; Brentford Tue 5 Jan 19:30; Newcastle Sat 23 Jan 17:30; Sabah (UCL) Wed 27 Jan 20:00 | [festive](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl), [January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr) |
| NYE fireworks (11 Dec) | Thu 31 Dec 20:00 – 1 Jan 00:30; ticketed | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| ExCeL (11 Dec) | EAG Expo 12–14 Jan; MegaCon 23–24 Jan; Festival of Genomics 27–28 Jan; **Cisco Live EMEA 8–12 Feb** (whole venue) | [EAG](https://www.excel.london/whats-on/eag-expo-2026), [MegaCon](https://www.excel.london/visitor/whats-on/megacon-live), [Genomics](https://www.excel.london/whats-on/the-festival-of-genomics-biodata-2027), [Cisco](https://www.ciscolive.com/emea/attend.html) |
| London Art Fair, BDC N1 (11 Dec) | 19–24 Jan | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/) |
| Six Nations, Allianz Stadium (11 Dec) | England v France Sun 14 Feb (KO "approximate"); England v Italy Sat 20 Feb 16:40 | [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027), [Six Nations](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up) |
| UNVERIFIED (not counted) | ExCeL late-Feb shows (24–28 Feb); BDC Adventure Travel Show 9–10 Jan; West Ham; Winter Wonderland; Arsenal Women | – |

**VENUES** (`seeker-estates/build/properties.py`, unchanged): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06; Emirates → P08. P20, P12, Scott Ellis and Eagle Wharf are not in VENUES and are mapped by proximity. P01/P07/P08/P09/P10/P02/P03 have no open nights.

| Nights | Event | Venue | Open properties | Effect (Δ) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| 13 Dec | Arsenal v Bournemouth; RnB Winter Ball | Emirates / O2 | P04 (19 EW now Blocked; 13 EW Booked) | Barking +5.6 | P04 159 vs 157.0 (n = 2) | yes (+£2) |
| **14–18 Dec** | **Darts R1**; Darkness 16, Davies 17, Kasabian 18 | Ally Pally / O2 | P11; P20 | P11 −7.1 to −2.3 (**pull +1.8 to +2.8**); P20 −13.5 to −4.4 (soft) | **P11 172 / 174 / 180 / 192 vs 213.7**; 18 Dec 228; **P20 16 Dec 255 vs 282.9**; 17/18 Dec 307 / 320 | **P11 14–17 no**; 18 Dec yes; **P20 16 Dec no**; 17/18 yes |
| 15 Dec | **Don Toliver (rescheduled)** | O2 | P04; P20 (proximity) | Barking −2.4; P20 −9.2 (soft) | P04 157 vs 157.0 (n = 1); P20 272 vs 282.5 | P04 flat (n = 1, unreliable); **P20 no (−£10.5)**: not in the headline set |
| 17–21 Dec | Horse Show | ExCeL | P20 17–18 (P04 16–19 Booked) | P20 soft | P04 20 Dec 170 vs 159.9 | yes |
| **20 Dec** | **Arsenal v Man Utd**; **Amr Diab** | Emirates / O2 | 13 EW, 19 EW; P04 | N1 **+7.6**; Barking **+9.7** | 13 EW 202 vs 208.8; 19 EW 215 vs 220.0; P04 170 vs 157.0 | **EW no (−£6.8 / −£5.0)**; P04 yes (+£13) |
| 23–25 Dec | Darts R2; Christmas; Disney On Ice from 24 | Ally Pally / O2 | P11 23–25; 13 EW; P06; P12 | P11 0.0 / −3.3 / −13.6 | **P11 224 / 213 / 235 vs 218.2** | P11 23 Dec yes (+£5.8); **24 Dec no (−£5.2)**; 25 yes |
| 26 Dec | Disney On Ice | O2 | P20; P06; 13 EW; P12 | P20 −4.5 | P20 518 vs 285.7; P06 386 vs 341.6; 13 EW 229 vs 203.0; P12 274 vs 245.6 | yes (all; P20 over P90) |
| 27 Dec – 3 Jan | Darts R3–final; NYE; Disney On Ice | Ally Pally / central / O2 | 19 EW 30 Dec – 2 Jan; Scott Ellis 29 Dec – 2 Jan; 13 EW 27–28 | N1 −0.2 to +3.4; NW8 −5.0 to +13.8 | 19 EW 30–31 £729 vs P75 £588; Scott Ellis 29–31 £2,691 vs P90 £2,411 | yes (over P75 / P90, by DSO) |
| 3 Jan | Darts final | Ally Pally | P11 | −1.6 | **156 vs 171.0** | **no (−£15.0)** |
| 5 Jan | Arsenal v Brentford | Emirates | 13 EW, 19 EW | −2.6 | 188 vs 182.0; 168 vs 167.9 | yes |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 +4.8 / +4.0 / +6.3 | P20 205 / 214 / 207 vs 208.0; P04 138 / 140 / 143 vs 149.6 | **P20 12, 14 no (−£3.0 / −£1.0)**; **P04 no (−£11.6 / −£9.6 / −£6.6)** |
| 19–24 Jan | London Art Fair | BDC N1 | 13 EW, 19 EW | soft (−7.7 to −1.0) | 183–200 vs 181.8; 24 Jan 180 / 181 | yes, except 24 Jan (−£1.8 / −£1.2) |
| 23–24 Jan | MegaCon; Arsenal v Newcastle 23 | ExCeL / Emirates | P20, P04; EW | P20 +5.0 / +2.6 | P20 237 / 209 vs 213.6; P04 145 / 139 vs 140.5; EW 200 vs 184.4 | 23 yes; **24 no (P20 −£4.6; P04 −£1.5)** |
| 27 Jan | Arsenal v Sabah (UCL); Genomics 27–28 | Emirates / ExCeL | EW | N1 +4.2 | 189 vs 182.2 | yes |
| **8–12 Feb** | **Cisco Live** | ExCeL | P20, P04 | P20 +7.3 / +5.2 / +4.4 | **P20 229 / 224 / 225 vs 245.1**; P04 152 / 151 / 151 vs 161.6 (`prices.csv`); 11–12 Feb `final_price` over | **8–10 Feb no: P20 −£16.1 / −£21.1 / −£20.1; P04 −£9.6 / −£10.6 / −£10.6**; 11–12 yes |
| 14 Feb | Valentine's / England v France | – / Twickenham | P05; P13; EW | P05 +0.3; SB −1.1; N1 −5.3 | P05 425 vs 431.7; P13 218 vs 209.8; EW 221 vs 219.3 (`final_price`) | P05 no (−£6.7); P13 yes; EW yes |
| 20 Feb | England v Italy | Twickenham | P13 | +6.5 | 222 vs 219.2 (`final_price`) | yes (+£2.8) |

## 5. Missed compression (same method and 17 Nov event set, nights 13 Dec – 17 Jan)
`analyse11.py` (cut-off 13 Dec); `cmp11.py` on `m11/out11.txt` vs `m12/out12.txt`. All 7 nights bookable (`available=True`).

| Ref | Night | Event | Ours 12 Dec (11 Dec) | Fortnight (11 Dec) | Gap £ (11 Dec) |
|---|---|---|---|---|---|
| **P11** | **14 Dec** | Darts R1 | 172 (175) | 213.7 (227.3) | **41.7** (52.3) |
| **P11** | **15 Dec** | Darts R1 | 174 (175) | 213.7 (227.3) | **39.7** (52.3) |
| **P11** | **16 Dec** | Darts R1 | 180 (182) | 213.7 (227.3) | **33.7** (45.3) |
| **P11** | **17 Dec** | Darts R1 | 192 (194) | 213.7 (227.3) | **21.7** (33.3) |
| **P20** | **16 Dec** | Darkness O2 / Horse Show block | 255 (265) | 282.9 (294.7) | **27.9** (29.7) |
| P11 | 24 Dec | "Darts" block 23–25 Dec (no play on 24 Dec) | 213 (216) | 218.2 (230.0) | 5.2 (14.0) |
| P11 | 3 Jan | Darts final | 156 (173) | 171.0 (190.9) | 15.0 (17.9) |
| ~~P11~~ | ~~23 Dec~~ | Darts R2: **left the list** | 224 (227) | 218.2 (230.0) | −5.8 (3.0) |
| | | **Total, same event set** | | | **7 nights / £184.9** (11 Dec **8 / £247.8**) |
| | | Verified venue-event nights only (excl. P11 24 Dec) | | | **6 / £179.7** (11 Dec 7 / £233.8) |

**Change vs yesterday: −1 night, −£62.9 (venue-event only −1 / −£54.1). This is not an improvement. Every one of our prices on these nights fell.**
- **Our prices:** on the 7 continuing nights they fell **£38 in total** (P11 14–17 Dec −£1 to −£3 each, 24 Dec −£3, **3 Jan −£17**; P20 16 Dec −£10). On its own, that would have widened the gap by £38.
- **Fortnights:** they fell **£97.9 in total**. The cause is the window and repricing of reference nights:
  - P11's darts fortnight 227.3 → 213.7 because **12 Dec (Booked, £251) rolled out**, and the **Booked** reference nights 21/22 Dec were repriced 230 → 202 / 223 → 199. Those nights are booked, so this has no revenue effect.
  - P20's fortnight 294.7 → 282.9: 12 Dec (Booked, £309) rolled out and every reference night was cut £3–£18.
  - P11 3 Jan's fortnight 190.9 → 171.0 because P11's January reference nights were cut 10–11% (§3d).
- **P11 23 Dec left the list for the same reason:** its price fell 227 → 224 but the fortnight fell further.
- **Against the market the position worsened:** P11 14–18 Dec is **£254 under the Camden P50** (yesterday £247), with Camden firming +1.8 to +2.8 points.

**Not counted** (outside the 17 Nov set or after 17 Jan):
- EW 20 Dec Arsenal v Man Utd / Amr Diab (N1 Δ +7.6): £6.8 / £5.0 (yday £9.0 / £8.2).
- P20 15 Dec Don Toliver (rescheduled; new): £10.5.
- P20 EAG 12 / 14 Jan £3.0 / £1.0; P04 EAG £11.6 / £9.6 / £6.6.
- MegaCon 24 Jan: P20 £4.6 / P04 £1.5.
- **Cisco 8–10 Feb: P20 £16.1 / £21.1 / £20.1; P04 £9.6 / £10.6 / £10.6.** 9 Feb was cut today on both: P20 255 → 224, P04 175 → 151. 10 Feb is new in `prices.csv`.
- EW Art Fair 24 Jan £1.8 / £1.2. P05 14 Feb £6.7.

**Larger under-market items outside the headline:**
- P11 January 4–31: −£742 vs P50 (27 of 28 under); 3–10 Jan cut −10% by OBA (§3d).
- **P13 3064856 3–10 Jan under P25 on 8 of 8**, and January 29 of 29 under P50 on both halves of the flat.
- P06 13–26 Dec: −£584 vs P50 (numbers only).

**Priced above the market:**
- Scott Ellis 29–31 Dec over P90 on 3 of 3 (Reyhan's DSOs).
- 19 EW 31 Dec over P90 and 30 Dec over P75 (Reyhan's DSOs).
- P20 26 Dec over P90 (+100% DSO).
- P05 orphans 21 / 29 Dec at ≈ 2.1–2.4× P90 (1,947 vs 909; 2,407 vs 997).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). Daily percentiles mix bedroom counts (Camden 1–3, SB 2–3, Mile End 2–3, P05 3–5, N1 1–2, NW8 2–4, P06 1–3), so all est. matched figures are estimates. Percentiles are list prices. No Market Dashboard or Competitor Listings pulled. Not pulled: 3593001 (same compset as 3593000), 3090701 (same as 3064856), P14, P09, P02/P03/P07/P08/P10, P15–P19.
2. **Causes:** `reason` pulled only for Scott Ellis 17 / 29 Dec, P11 14 Dec / 4 Jan and P20 3 Jan. The "previous" OBA values (Scott Ellis 17 Dec ≈ −12%; P11 4 Jan ≈ 0%) are back-calculated, because yesterday's `reason` for those dates was not pulled. The P13 halves' January factors were not pulled. **The 11 Dec 07:50Z refresh of P12/P13/P05/P06/13 EW has no matching `get_user_logs` entry**, so the trigger is NOT CHECKED. Whether these listings are refreshed tonight is NOT CHECKED, so the 27 Dec and 12 Jan figures are **forecasts**.
3. **Blocks:** who set Scott Ellis 13–16 Dec and 19 EW 13 Dec, and why, is NOT CHECKED (not in PriceLabs logs).
4. **Policy and confirm-or-revert items, not market findings:** P06 block status and P12 handback are unresolved (Corentin). Reyhan's 11 Dec DSOs (Scott Ellis and 19 EW NYE +20% / +30% min 4; Scott Ellis 1–2 Jan min 2) and the P11 darts average (£179.50 vs "above £300", 21 Oct) go to Corentin as confirm or revert.
5. **Events:** today's O2 re-check is domain-restricted search summaries. `www.theo2.co.uk` did not resolve for WebFetch, so no page was read. The Davies 17 / Kasabian 18 dates now agree across summaries but are not settled by a page read; the Disney On Ice end date (3 vs 2 Jan) and England v France KO ("approximate") stay open. Darts, Horse Show, Arsenal, NYE, ExCeL, BDC and Six Nations were **not re-checked today** (checked 11 Dec). Late-Feb ExCeL, Adventure Travel Show, West Ham, Winter Wonderland and Arsenal Women are UNVERIFIED. No attendance figures.
