# Market & demand calendar: run D = 2026-12-09 (window 9 Dec 2026 – 9 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07, P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. P12: policy still says last managed night 13 Dec (shown both ways). **P06 is still listed under `intentional_blocks` with no end date, but it is now selling and took two stays on 8 Dec** — shown as numbers; whether P06's reopening is planned is a Corentin item, not a market finding.
- **PriceLabs calls today** (read-only, strictly one per message, 07:05–07:20Z; no write, sync or refresh tool):
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3064196 (P11), 3064856 (P13), 2699998 (P12), 3593000 (N1), 3588993, 3166592 (P05), 3562176 (P04), 3547481 (P20), 3288517 (P06), 3320302 (P01). Each: listing_id matches, `all_operations_ok=true`, source NL, 540 stay dates from 12 Jun 2026. Saved as `scratchpad/m09/neigh_<id>.json`.
  - `get_user_logs` (listing, 8–9 Dec): **24 entries, all Reyhan** — 8 Dec 17:12–17:17Z (13) and **9 Dec 00:19–00:23Z (11)**. Detail in §2–§3.
  - `get_listing_prices reason=true`: P06 25 Dec; P11 24–25 Dec; P13 3064856 15 Dec and 7–8 Jan; 13 EW 13 Dec; 3588993 15 Dec.
- **`market.csv`:** `data/snapshots/2026-12-09/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 8 Dec (md5 of first 201 lines = 8 Dec file, `f9170c58…`) and appended **11 rows** (same 9 compsets + N1 1 BR / 2 BR) → **212 lines** (`scratchpad/m09/wmarket09.py`).
- **Prices:** `prices.csv` 9 Dec, column `pricelabs_price`, covers **10 Dec – 7 Feb**; "yday" = 8 Dec `prices.csv`. PriceLabs = Smoobu within £2 on open nights (pull notes).
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). **[pull]** = occupancy change vs the 8 Dec pull. Compression ≥ +5, soft ≤ −2.
- **est. matched** = mixed daily P50 × (bedroom summary P50 ÷ mean mixed P50 9 Dec – 3 Jan) (`fac09.py`): P04 1.02, P13 0.86, P11 1.06, P05 1.15, P20 1.12, P12 0.90, 3588993 0.95, P06 0.97, P01 1.12, N1 1 BR 0.87. **All est. matched values are estimates.**
- **Fortnight method unchanged** (`analyse09.py`, `cmp09.py` = the 8 Dec scripts with cut-off moved to 10 Dec, the first date in `prices.csv`). Outputs in `scratchpad/m09/`: `out09.txt`, `q1.txt`, plus `dump.py` / `mine.py` / `fdet.py` / `ew09.py` / `p13.py` runs.

## 1. Submarket table
Price columns P25 / **P50 / P75** (n) from the 9 Dec `market.csv` rows (`p25`–`p75`, PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ = `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 9 Dec `market_occupancy_next_30/60`). Our occ = `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (8 Dec) | P25 / **P50 / P75** £ (n) | P50 8 Dec | Our occ 30/60 (8 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 50 / 34% (50 / 34) | 138 / **172 / 210** (186) | 172 | 13 EW 37 / 18% (40 / 20); 19 EW 40 / 20% (43 / 22) |
| Camden | P11 | 2 | 45 / 30% (46 / 31) | 234 / **294 / 325** (177) | 294 | **57 / 28%** (50 / 25) |
| Shepherd's Bush | P13 | 2 | 45 / 29% (46 / 29) | 184 / **214 / 267** (114) | 216 | 50 / 25% (53 / 27) |
| St John's Wood | P05 | 4 | 49 / 33% (49 / 33) | 449 / **565 / 697** (95) | 565 | 73 / 58% (73 / 58) |
| NW8 | 3588993 Scott Ellis | 3 | 45 / 28% (46 / 28) | 306 / **373 / 473** (142) | 374 | 40 / 20% (43 / 22) |
| Barking | P04 | 2 | 27 / 16% (28 / 17) | 140 / **170 / 210** (92) | 172 | 60 / 30% (60 / 30) |
| Canary Wharf | P20 | 2 | 37 / 24% (38 / 25) | 215 / **252 / 313** (148) | 252 | 67 / **43%** (67 / 33) |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 38 / 25% (39 / 25) | 218 / **262 / 327** (144) | 263 | 100%* |
| Mile End | P12 | 2 | 41 / 27% (42 / 28) | 163 / **204 / 242** (121) | 203 | 50 / 25% (53 / 27) |
| Marylebone (numbers only) | P06 | 2 | 47 / 32% (47 / 32) | 322 / **414 / 523** (214) | 416 | **73 / 87%** (97 / 98)* |
| Primrose Hill (numbers only) | P14 | 1 | 43 / 28% (`pl_kpis` only) | no row | – | 0 / 0% |
| Bayswater / Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P03 / P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 53/38, 48/31, 28/18, 50/34, 40/25, 33/21 | no row | – | * |

\* Handback or block. P06: the old PriceLabs "Blocked" on 13 Dec – 3 Jan is gone (now 2 bookings + 8 open nights), so the 97 → 73% fall is the block becoming bookings + open nights, not lost bookings. P15–P19 not in PriceLabs.

**Markets flat overnight:** bedroom P50s −£2 to +£1; market occ 30 down 0–1 point everywhere (window rolled). Every compset's 24 Dec and 8 Jan occupancy moved −0.4 to +1.2 points vs the 8 Dec pull.

### Demand by submarket and period (9 Dec pull)
Mean market occ, (mean Δ vs STLY), mean mixed P50, [occ change vs 8 Dec pull].

| Submarket (ref) | 10–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 57.9% (+4.4), £191 [+0.6] | 55.5% (−2.8), £212 [−0.5] | 23.0% (−1.7), £171 [−0.3] | 13.9% (**−5.9**), £175 | 10.9% (−3.1), £189 |
| Camden (P11) | 45.0% (−2.7), £258 [+0.9] | 55.0% (−3.6), £326 [+0.8] | 19.9% (+3.8), £198 [+0.4] | 14.8% (+6.0), £220 | 14.3% (+12.0), £237 |
| Shepherd's Bush (P13) | 50.7% (−1.6), £235 [**+1.6**] | **63.5% (+5.6)**, £290 [+0.8] | 15.6% (+0.9), £200 [+0.6] | 10.1% (+2.4), £207 | 10.3% (+7.3), £215 |
| St John's Wood 3–5 BR (P05) | 52.0% (+1.3), £463 [+0.7] | 64.0% (+2.1), £583 [+1.1] | 23.3% (**+5.8**), £341 [+0.7] | 16.5% (+6.0), £360 | 13.7% (+9.7), £388 |
| NW8 2–4 BR (3588993) | 48.0% (**+5.2**), £368 [+1.1] | 60.1% (+1.2), £458 [+1.3] | 18.8% (+4.7), £280 [+1.2] | 12.5% (+3.9), £291 | 9.8% (+6.9), £316 |
| Barking (P04) | 30.6% (+4.2), £164 [+1.3] | 42.4% (**+8.7**), £174 [+0.1] | 7.2% (+1.1), £151 [+0.8] | 4.5% (+0.4), £158 | 3.0% (+1.4), £155 |
| Canary Wharf (P20) | 43.8% (−5.9), £219 [+1.0] | 48.3% (+1.5), £243 [+1.0] | 15.3% (**+5.6**), £191 | 8.1% (+3.1), £207 | 4.5% (−1.6), £211 |
| Canary Wharf (P01 compset) | 43.2% (−6.9), £226 [+1.3] | 49.2% (+0.7), £256 | 15.6% (+5.6), £201 | 8.4% (+2.5), £217 | 4.4% (−3.8), £218 |
| Mile End (P12) | 40.5% (−4.0), £219 [+1.1] | 41.0% (**−20.9**), £246 [+1.3] | 14.8% (**−7.0**), £188 | 10.8% (−1.2), £196 | 9.2% (+1.0), £205 |
| Marylebone (P06) | 51.7% (+2.6), £408 [+0.2] | 55.2% (−3.0), £480 [+0.3] | 18.3% (+0.6), £309 | 12.7% (+2.4), £332 | 10.2% (+5.4), £354 |

Same shape for the fifth day: Mile End weakest over Christmas/NYE and January; Barking and Shepherd's Bush lead Christmas; Canary Wharf, St John's Wood and NW8 lead January. All periods moved ≤ 1.6 points vs the 8 Dec pull. Camden pre-Christmas still −2.7 vs STLY (darts not lifting Camden demand).

## 2. 24 Dec drop and 8 Jan rise: market demand did NOT change — engine 15-day / 30-day steps, plus Reyhan's 9 Dec overrides
**Market, all 10 compsets vs the 8 Dec pull: 24 Dec occupancy −0.4 to +1.2 points, mixed P50 −£3 to +£2; 8 Jan occupancy −0.3 to +1.0, P50 −£3 to +£1** (`q1.txt`). Neither move is in the market data. Third day running the forecast step happened on schedule.

**Mechanism (`reason`):**
- **P11 24 Dec** (15 days): seasonality −7%, demand −4%, **OBA −10%**, DSO +2% → **233** (`last_price` 262). **25 Dec** (16 days): OBA **+0%**, DSO **+9%** → 285. So P11's 0–15-day band is now −10% (was −15% on 23 Dec yesterday — own occ 50 → 57% after the 9–14 Dec record change) and the 16–30 band 0%.
- **P13 3064856 15 Dec**: OBA **−20%** (8 Dec −25%, 7 Dec −30%), recency −7%, DSO +3% → 186. **7 Jan** (29 days): OBA **−15%** (8 Dec −10%), recency −7% (back inside 30 days), DSO −2% → 170. **8 Jan** (30 days): OBA −15%, no recency → 184 (flat: the recency drop-off was cancelled by the deeper OBA). The two P13 bands are converging by 5 points a day.
- **13 EW 13 Dec** (booked): OBA **−20%** (`last_price` 212 ⇒ ≈ −15% yesterday, estimate). 13 EW own occ 40 → 37%.
- **3588993 15 Dec**: demand −15%, OBA **−16%** → 318 (`last_price` 302 ⇒ ≈ −21% yesterday, estimate).

**24 Dec, open nights hit (8 Dec → 9 Dec):**

| Ref | 24 Dec | Δ STLY [pull] | Mixed P25 / P50 / P75 | Read |
|---|---|---|---|---|
| **P11** | **262 → 233 (−11%)** | −3.0 [−0.4] | 223 / **279** / 373; est. 2 BR 296 | **−£46 vs P50**, +£10 over P25; now a missed-compression night (§5) |
| **13 EW** | **256 → 226 (−12%)** | +3.1 [0.0] | 157 / 198 / **242** | still +£28 over P50 (Reyhan +10% DSO since 7 Dec still on) |
| P12 | 291 → 276 (−5%) | **−23.6** [+0.6] | 185 / 239 / **289** | +£37 over P50 in the softest Christmas market |
| P06 | 424 (blocked) → 414 open | +0.3 [+0.3] | 334 / **463** / 583 | −£49 vs P50 even after Reyhan's +15% (numbers only) |
| P14 | 565 flat | – | no row | numbers only |

Booked/blocked on 24 Dec (no revenue effect): P13 228 → 202, twin 268 → 218, P04 198 → 160, 3588993 429 → 402, 19 EW 245 → 230, P02 171 → 155 (policy block).

**8 Jan rises (open on all), vs market:** P04 134 → 159 (Δ −3.2; P50 154 / P75 196), P11 174 → **203** (Δ **+7.4**; P50 203), P12 214 → 227 (Δ −7.8; P50 195 / P75 240), twin 180 → 210 (Δ +0.9; P50 204), 13 EW 182 → 193 (Δ −8.8; P50 173 / P75 215), 3588993 280 → 296 (Δ +3.2; P50 286), P20 205 → 218 (Δ +3.5; P50 192). P13 3064856 184 flat. As on 6 and 7 Jan, this removes a dip rather than adding a premium (P11 7/8/9 Jan 192/203/174; P04 161/159/135).

**Reyhan's 9 Dec 00:19–00:23Z overrides (log) — not engine, not market:** **25 Dec** P11 +9% (min 2), P12 +9% (min 3), 13 EW +15% (min 3), P06 +15% on 25–26 Dec and +20% on 25 Dec (min 2); **31 Dec** 19 EW +15% (min 4), 3588993 +10% (min 4); P04 20–23 Dec override with **no %** (min 3), replacing the 7 Dec −5%. Each listing's push followed its edit by 32–40 s (P12 00:19:55 → 00:20:33; P11 00:20:15 → 00:20:55; P06 00:21:28 → 00:22:05; P04 00:21:59 → 00:22:35; SEG 00:22:21 → 00:22:56; 13 EW 00:22:55 → 00:23:31; 19 EW 00:23:18 → 00:23:51), so **the 00:2xZ "push times" in the pull notes are edit-triggered pushes, not a new nightly schedule**. 8 Dec 17:12–17:17Z: P06 +15% on 12 Dec – 3 Jan plus per-night +15% / min stays 27 Dec – 3 Jan, removed P06 12 Dec +75% and 13 Dec −2%; P05 10–11 Jan min 2 (17:15:31 → P05 push 17:16:06); P04 8–9 and 13–15 Dec min 2 (no %); 19 EW 3–31 Jan −2%. **No log entry explains the P20 push at 17:16:41Z** (2 s after the P04 edit) or Bayswater 17:57:44Z.

**Forecast for tomorrow (estimates, not facts): 25 Dec moves into the 0–15 band.** Open on 25 Dec: P11 285, 13 EW 268, P12 310, P06 485, P14 565. Using today's 24 Dec steps: **P11 ≈ £257** (OBA 0 → −10% with the +9% DSO kept; ≈ £236 without it), **13 EW ≈ £236** (−12%), **P12 ≈ £294** (−5%), P06 size NOT CHECKED. Reyhan's 9 Dec +9% / +15% / +20% will soften the drop rather than stop it. **9 Jan** moves to the 30-day boundary: expect rises on P04 (135), P11 (174), P12 (211), 13 EW (177), twin (177), 3588993 (283), P20 (216).

## 3. Existing units

### 3a. P06 Marylebone (numbers only — policy block listing now selling)
**Cause of the +13–15%:** Reyhan's DSO +15% on 12 Dec – 3 Jan (8 Dec 17:13Z) and +15% 14–16 Dec / +15% 25–26 Dec / +20% 25 Dec (9 Dec 00:21Z). `reason` 25 Dec: seasonality +4%, demand +4%, OBA **+5%**, **DSO +20%** → 485 (`uncustomized_price` 385). 12 Dec 532 → 428 = the +75% override removed (now +15%). Market did not move (P06 pull −0.5 to +0.8). Note: `user_price` / `last_price` in today's raw file (13 Dec 325, 25 Dec 362) differ from `price` (380 / 485); `prices.csv` `smoobu_price` = 380 / 485, so Smoobu has the new price; what `user_price` represents here is NOT CHECKED.

| P06 nights | Status | Ours today (8 Dec) | Mixed P25 / **P50** / P75 | est. 2 BR (×0.97) | Δ STLY | Where it sits |
|---|---|---|---|---|---|---|
| 12 Dec | open | 428 (532) | 304 / **398** / 505 | 386 | +0.2 | between P50 and P75 |
| **13–16 Dec** | open | 380 / 352 / 362 / 355 = **£1,449** (£1,265 while blocked) | 1,172 / **1,491** / 1,951 | 1,446 | +3.8 / +2.8 / +5.9 / +3.2 | **at the market median (−£42 vs P50, +£3 vs est.); 3 of 4 under P50; none under P25** |
| **24–26 Dec** | open | 414 / 485 / 490 = **£1,389** (£1,310 while blocked) | 1,038 / **1,407** / 1,751 | 1,365 | +0.3 / **−9.2 / −7.5** | at P50 in total (−£18); 24 Dec −£49 under P50, 25/26 Dec +£16 / +£15 over P50 into a market 8–9 pts under STLY |
| 17–23 Dec | Booked (Booking.com) | 2,761 today | 2,275 / **2,977** / 3,757 | 2,888 | avg +2.6 | – |
| 27 Dec – 3 Jan | Booked (Airbnb) | 4,181 today | 2,799 / **3,608** / 4,674 | 3,500 | avg +1.1 | – |

**The two new P06 stays (made 8 Dec) vs market** (list-price percentiles vs paid totals — not like-for-like):
- **17–24 Dec Booking.com, 7 n, £1,773.60 (£253.37/n):** market mixed P25 **£2,275** / P50 **£2,977** / P75 £3,757 on those nights → **paid = 0.78× P25 (−£501), 0.60× P50 (−£1,203)**. PriceLabs 8 Dec snapshot (then "Blocked") 333/345/367/345/336/333/358 = £2,417 → × 1.15 markup × 0.85 Weekly = **£2,362.62; paid = 0.751×** that. PriceLabs `booked_price` today 18–23 Dec 334/356/335/326/323/348 (17 Dec not shown); `booked_adr` 211.14 (= 253.37 ÷ 1.2). Price live at booking time NOT CHECKED (the +15% DSO went on at 17:13Z; booking time unknown).
- **27 Dec – 4 Jan Airbnb, 8 n, £2,085.00 (£260.63/n; cleaning £129 in `reservations.csv` → room £1,956 / £244.50/n if the total includes it, not verified):** market mixed P25 **£2,799** / P50 **£3,608** / P75 £4,674 → **paid = 0.745× P25 (−£714), 0.578× P50 (−£1,523)**; NYE 31 Dec alone P50 £480. PriceLabs 8 Dec snapshot 473/537/525/539/538/475/454/298 = £3,839 → × 0.85 Weekly = £3,263.15 (**paid 0.639×**), × 0.85 × 0.9 = £2,936.84 (**paid 0.710×**); paid/PriceLabs 0.543×. So the ×0.85 × 0.9 layer does not explain it either; residual NOT CHECKED here (channel agent).
- Read: both stays sold Marylebone's Christmas and NYE well under the local P25 on list-price terms, while the remaining 8 open nights are now priced at the market median.

### 3b. P11 Camden: 11–22 Dec, 23–25 Dec, January
- **11–13 Dec now Booked** (the 9–14 Dec Booking.com record; `prices.csv` 10–13 Dec Booked). **19–22 Dec Booked.** So of the +5–17% on 11–22 Dec, only **14–18 Dec** are open. Cause: OBA 0–15 band −15% → −10% (`reason` 24 Dec vs yesterday's 23 Dec breakdown), own occ 50 → 57%. 21–22 Dec 219 → 249 / 208 → 245 are booked nights (no revenue effect, but they inflate the fortnight, §5).

| Nights (open) | Ours today (yday) | Mixed P25 / **P50** / P75; est. 2 BR (×1.06) | Δ STLY; [pull] | Read |
|---|---|---|---|---|
| **Darts R1 14–18 Dec** | 186 / 188 / 196 / 208 / 252 = **£1,030** (£978, +£52) | 945 / **1,194** / 1,500; ≈ 1,266 | −6.5 / −6.2 / −4.7 / −4.3 / −3.9; [+1.6 to −0.2] | **−£164 vs P50, 5 of 5 under P50**, now +£85 over P25 (none under P25) |
| 23–25 Dec | 245 / 233 / 285 = £763 (£770) | 670 / **849** / 1,125; ≈ 900 | −0.3 / −3.0 / −12.9 | −£86 vs P50; 25 Dec carries Reyhan's +9% |
| 3 Jan darts final | 176 (180) | 171 / 219 / 271 | +0.5 | −£43 vs P50 |
| **January 4–31** (28 open) | **£4,838** (£4,805, +£33; 8 Jan 174 → 203) | 4,522 / **5,467** / 7,004; ≈ 5,795 | avg **+3.8** | **27 of 28 under P50 (−£629); 3 under P25** |
| Feb 1–7 | £1,177 (1–6 Feb £1,003 yday) | 1,222 / 1,471 / 1,877 | avg +5.2 | **6 of 7 under P25** |

Where P11 should sit (market evidence): darts 14–18 Dec — Camden is below STLY, so **P25 (£945) to P50 (£1,194)**; today's £1,030 is in that range. January — Camden +3.8 vs STLY; at least P50 is supported (≈ +£629). February below P25 in a market +5.2 vs STLY.

### 3c. P13 Shepherd's Bush — 3064856 +6–7% (10–23 Dec) and −7% (24 Dec – 7 Jan), again
**Cause (`reason`, no P13 entry in the 8–9 Dec logs):** both OBA bands moved another 5 points: **0–15 days −25% → −20%** (15 Dec), **16–30 days −10% → −15%** (7 / 8 Jan); own occ next 30 53 → 50%. Engine, not market: SB occupancy vs the 8 Dec pull **+0.6 to +2.8** on every one of these nights. Cumulative since 7 Dec: 15 Dec 170 → 175 → **186**; 31 Dec 302 → 270 → **252**.

| 3064856 nights | Status | Ours today (yday) | Mixed P25 / **P50** / P75 | Δ STLY | Where it sits |
|---|---|---|---|---|---|
| 10–12 Dec | linked-Blocked (twin booked) | 205 / 218 / 221 | – | – | no revenue effect |
| **13–17 Dec (5 n)** | open | 197 / 191 / 186 / 188 / 194 = **£956** (£900) | 912 / **1,086** / 1,374 | −5.6 / −8.9 / **−19.1 / −15.8 / −13.6** (soft) | above P25 in total (+£44); −£130 vs P50 |
| **18–21 Dec (4 n)** | open | 206 / 219 / 206 / 214 = **£845** (£796) | 803 / **990** / 1,260 | +2.6 / +5.2 / **+8.8** / +2.7 | above P25 4 of 4; **−£145 vs P50**; est. 2 BR £851 |
| 22–26 Dec | Booked (22–27 Dec) / linked block | 213 / 203 / 202 / 214 / 217 | – | – | no revenue effect |
| 27 Dec – 2 Jan (−7% nights) | linked-Blocked (twin booked 27 Dec – 3 Jan) | e.g. 31 Dec 270 → 252 | – | – | **no revenue effect** |
| **3–7 Jan** (only open −7% nights) | open | 171 / 172 / 172 / 171 / 170 = **£856** (£925, −£69) | 805 / **999** / 1,247; est. 2 BR £859 | −10.8 / −2.5 / −0.6 / −1.2 / +1.9 | between P25 and P50 on 5 of 5 (−£143 vs P50, ≈ est. 2 BR) |

- Open 13–21 Dec (9 n): **£1,801** (£1,696, +£105) vs mixed P25 £1,715 / P50 £2,076 — **no longer under P25 on any night** (yesterday 6 of 10); 9 of 9 still under P50 (−£275). Twin 3090701 13–21 Dec £1,944 (flat).
- January 3–31: £5,267 (£5,337) vs P50 £5,785, 29 of 29 under P50 (−£518), none under P25. Base 270 (`reason`) vs recommended 250.

### 3d. Eagle Wharf N1 (unmapped; base 295, min 165)
**13 EW (3593000) −5 to −8% on 10–24 Dec = OBA −15% → −20%** (`reason` 13 Dec; own occ 40 → 37%). **10–14 Dec are Booked** (Airbnb 8–15 Dec), so the open nights hit are **15–24 Dec**. N1 market on those nights: Δ **+1.7 to +10.9**, pull −0.5 to +1.6 — no market fall.

| 13 EW nights (open) | Ours today (yday) | N1 mixed P25 / **P50** / P75 | est. 1 BR (×0.87) | Δ STLY | Where it sits |
|---|---|---|---|---|---|
| 15–24 Dec (10 n) | 193 / 203 / 205 / 232 / 233 / 204 / 196 / 196 / 204 / 226 = **£2,092** (£2,238, −£146) | 1,504 / **1,914** / 2,304 | 1,665 | avg **+5.9** (16–20 Dec +6.4 to +10.9) | **+£178 over P50, 0 under P50, over P75 on 2 (18–19 Dec)**; −£212 vs P75 |
| 25–28 Dec | 268 / 261 / 259 / 297 = £1,085 (£1,081) | 669 / 828 / **1,039** | 720 | −4.0 / −8.0 / −8.1 / −2.3 | **over P75 on 3 of 4 (+£46 total)**; 25 Dec 268 = Reyhan **+15%** (9 Dec), Δ −4.0 |
| 29 Dec – 2 Jan | Booked | – | – | – | – |

**19 EW (3593001) 31 Dec 316 → 356 (+13%) = Reyhan +15% DSO, min 4 (9 Dec 00:23:18Z)** (yesterday's `reason` showed +5% DSO; the market did not move: N1 31 Dec occ **−1.7** vs the 8 Dec pull, Δ +3.1).

| 19 EW open 30 Dec – 6 Jan | Ours today (yday) | N1 mixed P25 / **P50** / P75 | est. 1 BR | Δ STLY |
|---|---|---|---|---|
| 30–31 Dec, 1–2 Jan (min 4) | 326 / **356** / 285 / 265 = **£1,232** (£1,183) | 694 / **839** / 1,080 | 730 | −1.7 / +3.1 / +2.0 / +1.8 |
| 3–6 Jan (min 3) | 190 / 181 / 190 / 189 = £750 (£767) | 545 / 688 / 856 | 599 | −0.6 / −4.4 / −2.9 / −3.3 |
| **All 8** | **£1,982** (£1,950, +£32) | 1,239 / **1,527** / **1,936** | 1,328 | avg −0.8 |

- **31 Dec 356 vs N1 P75 287: +£69 over P75**; 30 Dec – 2 Jan over P75 on 4 of 4 (**+£152**), all 8 nights +£46 over P75 in total. Paid evidence in this building: 13 EW NYE `booked_adr` £176.83, 19 EW Christmas £168.58 (7 Dec section).
- 19 EW 13–21 Dec (9 open) £1,976 (£1,969) vs P50 £1,689 / P75 £2,022; Δ avg +5.7. 13 and 19 EW identical on 24 of 60 dates (23 yesterday).

### 3e. 3588993 Scott Ellis, P12, P20, P05, P14, P04
- **3588993 12–23 Dec +5–17%:** OBA ≈ −21% → **−16%** (`reason` 15 Dec; `last_price` 302), no edit except 31 Dec. 10–12 Dec Blocked, 21–24 Dec Booked (22 Dec 359 → 419 no revenue effect). **Open 13–20 Dec (8 n): £2,861 (£2,715, +£146) vs NW8 mixed P25 £2,196 / P50 £2,857 / P75 £3,800, est. 3 BR £2,714** — now at P50 (+£4; 4 of 8 under P50) in a submarket **Δ avg +6.6** (19 Dec +11.3). NYE 29 Dec – 3 Jan **622 / 583 / 612 / 479 / 445 / 314 = £3,055** (£3,095) vs P25 £1,857 / **P50 £2,491** / P75 £3,152; 31 Dec 612 (Reyhan **+10%**, min 4; only +£9 vs yesterday) vs P75 569 (+£43); over P75 on 29 and 31 Dec. January 4–31 £7,664 (£7,647) vs P50 £7,757 (15 of 28 under); Δ avg +4.5.
- **P12 (handback-aware: no opportunity counted).** Continuing view **15–27 Dec: £3,621** (£3,611) vs mixed P50 £2,920 / **P75 £3,608 (+£13 over P75; over P75 on 5 of 13)**, est. 2 BR £2,628; Δ avg **−14.3** (24–27 Dec −23.6 / −30.5 / −29.7 / −32.6). 21–25 Dec 273 / 268 / 276 / 276 / **310** = £1,403 vs P75 £1,428; **25 Dec 288 → 310 = Reyhan +9% (9 Dec 00:19:55Z) on a night policy treats as handed back, Δ −30.5, now over P75 (294)** — confirm-or-revert for Corentin, with the 7 Dec +2% on 21–25 Dec. January 6–31 £5,464 vs P50 £4,836 / P75 £6,163; Δ avg −7.1.
- **P20 (numbers):** own occ 30/60 67 / 43%. Open Dec: 14–18 Dec 277 / 276 / 269 / 316 / 329 + 26 Dec orphan 580 = £2,047 vs P75 £1,649 (over P75 on 6 of 6; Δ −2.6 to −11.6, soft). **January 3–31 £6,421 (£6,136, +£285; +6% from 8 Jan)** vs P50 £5,311 / P75 £6,982 / est. £5,948; Δ avg +5.4. **New stay 31 Jan – 7 Feb (Airbnb, 7 n, £975.36 = £139.34/n; cleaning £150 → room £825.36 = £117.91/n if included, not verified):** market on those nights mixed P25 **£1,107** / P50 **£1,391** / P75 £1,802, Δ avg +3.5, occ 7.2% → **paid 0.88× P25 (−£132), 0.70× P50 (−£416)**. PriceLabs 8 Dec snapshot 216/204/203/212/208/226/231 = £1,500 → × 0.85 Weekly = £1,275 → **paid 0.765×; × 0.85 × 0.9 = £1,147.50 → paid 0.850×**. Today PriceLabs shows those nights at £1,590.
- **P05:** 20 open nights 10 Dec – 31 Jan £11,927 (£11,922) vs P50 £7,341; orphans 21 Dec **1,995** and 29 Dec **2,429** (min 1) vs P75 682 / 802. 10–11 Jan min 2 (Reyhan 8 Dec 17:15Z). St John's Wood January Δ avg +6.0.
- **P14 (numbers only):** 60 of 60 nights (10 Dec – 7 Feb) open at **£565 every night**, sum **£33,900**; min 3 (33 n) / 4 (27 n). `pl_kpis`: own occ 0 / 0%; market 43 / 28%.
- **P04:** 13–15 Dec 153 / 151 / 150 (+5%; Reyhan's 8 Dec 17:16Z min-2 override with no % replaced the −5%) vs P50 159 / 160 / 159, Δ +6.4 / +2.8 / −0.8. **20–23 Dec 163 / 164 / 163 / 165 (+5%; 9 Dec 00:21:59Z no-% override replaced the −5%)** vs P50 161 / 166 / 168 / 170, Δ **+11.5** / +4.3 / +3.2 / +4.7 — no longer under the fortnight (§5). January 2–31 £4,084 vs P50 £4,228 (23 of 28 under), market occ 6.3%.

## 4. Demand calendar, next 90 days (9 Dec – 9 Mar)
**Re-checked 9 Dec 2026 ~07:20Z by WebSearch restricted to venue / organiser / official domains** (search summaries, not full page reads). No attendance figure stated in today's results.

| Event | Dates (checked 9 Dec) | Sources |
|---|---|---|
| World Darts Championship, Alexandra Palace (Great Hall) | **Fri 11 Dec – Sun 3 Jan**: R1 11–17 Dec (today's summary; 8 Dec summary said 11–19), R2 20–23 Dec, R3 27–29, R4 29–30 Dec, QF 1 Jan, SF Sat 2 Jan 19:30, final Sun 3 Jan 20:00 | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC FAQ](https://www.pdc.tv/wcfaq) |
| London International Horse Show, ExCeL | **Thu 17 – Mon 21 Dec** (FEI schedule 16–21) | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [FEI PDF](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) |
| Arsenal home, Emirates | Real Madrid (UCL) **Wed 9 Dec 20:00**; Bournemouth **Sun 13 Dec 14:00**; Man Utd **Sun 20 Dec 16:30**; Ipswich **Sat 2 Jan 15:00**; Brentford **Tue 5 Jan** (19:30 vs 19:15 conflict); Newcastle **Sat 23 Jan 17:30** (newest article; earlier 15:00); Sabah (UCL) **Wed 27 Jan 20:00** | [January confirmed](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr), [festive](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl), [residents](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents) |
| The O2 arena | Don Toliver **15 Dec** (rescheduled; one listing 13); The Darkness **16 Dec**; Greg Davies **17 Dec** (one listing 16); Kasabian **18 Dec**; **Disney On Ice 24 Dec – 3 Jan** (shows listed 24, 26–31 Dec, 2 Jan) | [O2 arena](https://www.theo2.co.uk/events/venue/the-o2-arena), [Darkness](https://www.theo2.co.uk/events/detail/the-darkness-2026), [Kasabian](https://www.theo2.co.uk/events/detail/kasabian-2026), [Greg Davies](https://www.theo2.co.uk/events/detail/greg-davies), [Don Toliver](https://www.theo2.co.uk/events/detail/don-toliver-2026), [Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic) |
| NYE fireworks | **Thu 31 Dec**; Ticketmaster only; resale from 7 Dec | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| EAG Expo, ExCeL | **Tue 12 – Thu 14 Jan** | [ExCeL](https://www.excel.london/whats-on/eag-expo-2026) |
| London Art Fair, BDC N1 | **19–24 Jan** (preview Tue 19; public 20–24) | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [opening hours](https://www.londonartfair.co.uk/opening-hours/) |
| MegaCon Live, ExCeL | **Sat 23 – Sun 24 Jan** | [ExCeL](https://www.excel.london/m/visitor/whats-on/megacon-live) |
| Cisco Live EMEA, ExCeL | **8–12 Feb** (one ExCeL page 7–12) | [Cisco](https://www.ciscolive.com/emea/attend.html), [ExCeL](https://www.excel.london/mobile/visitor/whats-on/cisco-live-2027) |
| England v France, Allianz Stadium | **Sun 14 Feb 15:10** (one lineups page "venue TBC") | [Six Nations](https://www.sixnationsrugby.com/en/news/1215782/everything-you-need-to-know-about-the-2027-guinness-mens-six-nations), [match page](https://www.sixnationsrugby.com/fr/m6n/matchs/202700/england-v-france-14022027-1510/build-up) |
| Not re-checked today (UNVERIFIED) | West Ham home games; Winter Wonderland; Pete Tong / RnB Winter Ball O2 11–13 Dec; McLaren LIVE 14 Dec; BDC droidcon 10–11 Dec, Adventure Travel Show 9–10 Jan; ExCeL Source Fashion 19–21 Jan, Genomics 27–28 Jan (seen today, not added to the method) | – |

**VENUES** (`seeker-estates/build/properties.py`, md5 `f739399a…`, unchanged): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06; Emirates → P08. P20, P12, 3588993 and Eagle Wharf are not in VENUES (mapped by proximity).

| Nights | Event | Venue | Open properties | Effect (Δ) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| 13 Dec | Arsenal v Bournemouth 14:00; (RnB Winter Ball UNVERIFIED) | Emirates / O2 | 19 EW; P04 | N1 −1.5 normal; Barking +6.4 | 19 EW 213 vs 230.1; **P04 153 vs 148.0** | 19 EW no (−£17.1, normal demand); P04 yes (+£5.0) |
| 14–17 Dec | Darts R1; Don Toliver 15, Darkness 16, Greg Davies 17 | Ally Pally / O2 | P11; P20 14–17 | P11 −6.5 / −6.2 / −4.7 / −4.3; P20 −7.9 / −8.0 / −11.4 / −11.6 **soft** | **P11 186 / 188 / 196 / 208 vs 246.8**; **P20 16 Dec 269 vs 302.0**; 17 Dec 316 | **P11 no; P20 16 Dec no**; P20 17 Dec yes |
| 17–21 Dec | Horse Show; Kasabian 18 | ExCeL / O2 | P20 17–18; P04 20–21 | P20 −11.6 / −2.6; **P04 +11.5 / +4.3** | P20 316 / 329 vs 302.0; **P04 163 / 164 vs 161.1** | yes (P04 now +£1.9 / +£2.9) |
| 18–21 Dec | pre-Christmas weekend; Darts R2 from 20 | – | P13, 3588993 to 20, P12, EW | SB +2.6 / +5.2 / +8.8 / +2.7; NW8 +5.3 / +11.3 / +4.7 | P13 206 / 219 / 206 / 214 (P50 240–251) | above fortnight, but under P50 4 of 4 |
| **20 Dec** | **Arsenal v Man Utd 16:30**; Darts R2 | Emirates / Ally Pally | 13 EW, 19 EW | **+10.9** | 13 EW 204 vs 213.4; 19 EW 217 vs 223.5 | **no (−£9.4 / −£6.5)** |
| 22–23 Dec | Darts R2 to 23 | Ally Pally | P04, P12, 13 EW; P11 23 | P04 +3.2 / +4.7; P12 −16.4 / −23.0; N1 +5.2 / −0.9 | P04 163 / 165 vs 161.1; **P11 245 vs 248.6** | P04 yes; **P11 no (−£3.6)** |
| 15–27 Dec | (P12 open if continuing) | – | P12 | Δ avg −14.3 | £3,621 vs P50 £2,920 / P75 £3,608 | over-priced vs a soft market |
| 24–25 Dec | Christmas; Disney On Ice from 24 (no darts 24–26) | O2 | P11; 13 EW; P06; P12 | P11 −3.0 / −12.9; N1 +3.1 / −4.0 | **P11 233 / 285 vs 248.6** | **24 Dec no (−£15.6)**; 25 Dec yes (+£36.4, Reyhan +9%) |
| 26 Dec | Disney On Ice | O2 | P20 | −3.5 | 580 vs 305.0 | yes (orphan) |
| 27 Dec – 3 Jan | Darts R3–final; NYE 31 Dec; Disney On Ice | Ally Pally / central / O2 | 19 EW 30 Dec – 6 Jan; 3588993 29 Dec – 3 Jan; P05 29 Dec | N1 −1.7 to +3.1; NW8 −4.1 to +12.8 | 19 EW 30 Dec – 2 Jan £1,232 vs P75 £1,080; 3588993 £3,055 vs P75 £3,152 | yes (19 EW above P75; SEG ≈ P75) |
| 2 Jan | Arsenal v Ipswich 15:00; Darts SF | Emirates / Ally Pally | 19 EW | +1.8 | 265 (P75 234) | yes |
| 3 Jan | Darts final | Ally Pally | P11 | +0.5 normal | 176 vs 186.4 | **no (−£10.4)** |
| 5 Jan | Arsenal v Brentford | Emirates | 13 EW, 19 EW | −2.9 | 190 vs 183.7; 190 vs 183.4 | yes |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 **+7.3 / +6.5 / +9.2**; P04 −1.8 / +0.4 / +5.2 | P20 220 / 225 / 220 vs 225.0; P04 141 / 144 / 144 vs 146.9 | **P20 no (−£5.0 / £0.0 / −£5.0)**; P04 no (−£5.9 / −£2.9 / −£2.9) |
| 19–24 Jan | London Art Fair | BDC N1 | 13 EW, 19 EW | soft (−2.7 / −0.2 on 23–24) | 197 / 181 vs 183.5 / 183.8 | yes except 24 Jan (−£2.5 / −£2.8) |
| 23 Jan | Arsenal v Newcastle 17:30 | Emirates | EW | −2.7 | 197 vs 186.1 / 186.4 | yes |
| 23–24 Jan | MegaCon Live | ExCeL | P20 | +3.8 on 24 | 253 / 225 vs 227.6 | 23 yes; **24 no (−£2.6)** |
| 27 Jan | Arsenal v Sabah (UCL) | Emirates | EW | +5.4 | 192 / 194 vs 184.6 / 185.0 | yes |
| 8–12 Feb | Cisco Live | ExCeL | P20, P04 | – | P20 252–288 vs 248.6; P04 170–182 vs 159.1 (`final_price`) | yes |
| **14 Feb** | **Valentine's (Sun) / England v France 15:10** | – / Twickenham | P05; P13; EW | N1 −5.7 | P05 427 vs 439.0; P13 226 vs 223.1; EW 223 vs 226.9 (`final_price`) | **P05 no (−£12.0)**; P13 yes (+£2.9); EW no (−£3.9, soft) |

## 5. Missed compression (same method and 17 Nov event set, nights 10 Dec – 17 Jan)
`analyse09.py`; `cmp09.py` on `m08/out08.txt` vs `m09/out09.txt`. All 8 nights bookable (`available=True`), PriceLabs = Smoobu.

| Ref | Night | Event | Ours 9 Dec (8 Dec) | Fortnight (8 Dec) | Gap £ (8 Dec) |
|---|---|---|---|---|---|
| **P11** | **14 Dec** | Darts R1 | 186 (176) | 246.8 (228.8) | **60.8** (52.8) |
| **P11** | **15 Dec** | Darts R1 | 188 (179) | 246.8 (228.8) | **58.8** (49.8) |
| **P11** | **16 Dec** | Darts R1 | 196 (185) | 246.8 (228.8) | **50.8** (43.8) |
| **P11** | **17 Dec** | Darts R1 | 208 (198) | 246.8 (228.8) | **38.8** (30.8) |
| **P20** | **16 Dec** | Darkness O2 / Horse Show block | 269 (269) | 302.0 (301.3) | **33.0** (32.3) |
| P11 | 23 Dec | Darts R2 | 245 (238) | 248.6 (228.2) | 3.6 (priced, −9.8) |
| P11 | 24 Dec | "Darts" block 23–25 Dec (no play on 24 Dec per today's schedule) | 233 (262) | 248.6 (228.2) | 15.6 (priced, −33.8) |
| P11 | 3 Jan | Darts final | 176 (180) | 186.4 (181.7) | 10.4 (1.7) |
| | | **Total, same event set** | | | **8 nights / £271.8** (8 Dec **10 / £229.0**) |
| | | Verified venue-event nights only (excl. P11 24 Dec) | | | 7 / £256.2 |

**Change vs yesterday: −2 nights, +£42.8.**
- **Out: P04 20–23 Dec (−4 n, −£17.8).** 155 / 156 / 155 / 157 → 163 / 164 / 163 / 165: Reyhan's 9 Dec 00:21:59Z override (no %, min 3) replaced the 7 Dec −5%. Fortnight 160.2 → 161.1.
- **In: P11 24 Dec (+£15.6)** — the engine's 15-day step (262 → 233, OBA 0 → −10%). **In: P11 23 Dec (+£3.6)** — price rose 238 → 245 but the fortnight rose 228.2 → 248.6.
- **P11 14–17 Dec: +£32.0.** Our prices rose +£41 in total, but the fortnight rose +£18.0 per night (228.8 → 246.8): 9 Dec (217) dropped off, and the *booked* nights 10–13 and 19–22 Dec rose (21 Dec 219 → 249, 22 Dec 208 → 245) — `fdet.py`.
- **P11 3 Jan: +£8.7** (180 → 176; fortnight 181.7 → 186.4 as 8 Jan 174 → 203). **P20 16 Dec: +£0.7.**
- Check: −17.8 + 15.6 + 3.6 + 32.0 + 8.7 + 0.7 = **+£42.8**.
- **Read: own-price effect today is +£45 for us on P11 (14–17 Dec +£41, 23 Dec +£7, 3 Jan −£4) minus −£29 on 24 Dec; the rest of the rise is the fortnight inflating because booked nights' PriceLabs prices rose (no revenue).** P11 darts R1 is still £164 under the Camden mixed P50 (14–18 Dec) but +£85 over P25.

**Not counted** (outside the 17 Nov set, after 17 Jan, or unverified):
- 13 EW / 19 EW **20 Dec Arsenal v Man Utd (Δ +10.9): £9.4 / £6.5** (yday £4.4 / £3.3 — 13 EW fell 221 → 204 with the OBA step). 19 EW 13 Dec Arsenal v Bournemouth (Δ −1.5): £17.1.
- P20 EAG 12 / 13 / 14 Jan **£5.0 / £0.0 / £5.0** (Δ +7.3 / +6.5 / +9.2, verified; yday 6.4 / 2.4 / 7.4); P04 EAG £5.9 / £2.9 / £2.9.
- P20 MegaCon 24 Jan £2.6; EW Art Fair 24 Jan £2.5 / £2.8 (soft); P05 14 Feb £12.0; EW 14 Feb £3.9 (soft).

**Larger under-market items outside the headline:**
- **P06 new stays: 17–24 Dec £1,773.60 vs Marylebone P25 £2,275; 27 Dec – 4 Jan £2,085 vs P25 £2,799 (list-price comparison).**
- **P11 January −£629 vs P50 (27 of 28 under); February 6 of 7 under P25; darts 14–18 Dec −£164 vs P50.**
- **P20 31 Jan – 7 Feb sold at £975.36 vs P25 £1,107 / P50 £1,391.**
- P13 3064856 13–21 Dec −£275 vs P50 (no longer under P25); January −£518 vs P50.

**Priced above the market:** 19 EW 30 Dec – 2 Jan (£1,232, over P75 4 of 4; 31 Dec +£69 over P75 after Reyhan's +15%); 13 EW 25–28 Dec (over P75 3 of 4; 25 Dec Reyhan +15% into Δ −4.0) and 15–24 Dec +£178 over P50; P12 15–27 Dec (over P75 5 of 13, Δ avg −14.3; 25 Dec Reyhan +9% into Δ −30.5); P20 14–18 Dec and 26 Dec (over P75 6 of 6, soft); orphans P05 21 / 29 Dec (1,995 / 2,429); 3588993 29 / 31 Dec (over P75 by £15 / £43).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived; summary horizon not stated). Daily percentiles mix bedroom counts (Camden 1–3 BR, SB 2–3, Mile End 2–3, P05 3–5, N1 1–2 (0–2 yesterday), NW8 2–4, P06 1–3), so all est. matched / "where it should sit" figures are ESTIMATES. Market percentiles are list prices; comparisons with paid totals (P06 ×2, P20) are not like-for-like (cleaning inclusion not verified). No Market Dashboard or Competitor Listings pulled. Not pulled: 3593001 (same compset as 3593000), 3090701 (uses 3064856), P14, P09, P02/P03/P07/P08/P10, P15–P19.
2. **Causes:** `reason` pulled for P06 25 Dec, P11 24–25 Dec, P13 15 Dec / 7–8 Jan, 13 EW 13 Dec, 3588993 15 Dec only. Yesterday's OBA for 13 EW and 3588993 back-calculated from `last_price` (estimates). P06 `user_price` / `last_price` (e.g. 25 Dec 362) ≠ `price` 485 — meaning NOT CHECKED (Smoobu shows 485 per `prices.csv`). 25 Dec / 9 Jan steps tomorrow are FORECASTS; the 25 Dec £ figures are estimates; P06's 25 Dec step size NOT CHECKED.
3. **New stays:** booking times on 8 Dec vs Reyhan's 17:13Z P06 edit not known; whether totals include cleaning NOT CHECKED; Airbnb/Booking.com rule stack on the P06 and P20 stays NOT CHECKED (channel agent).
4. **P06 policy status:** `policy.json` lists P06 under intentional blocks with no end date, yet P06 is selling with Reyhan overrides from 8 Dec — planned reopening NOT CONFIRMED (Corentin).
5. **P12:** handback vs continuing still unconfirmed; Reyhan edited 25 Dec (+9%) on a handed-back night; Airbnb / Smoobu status from 14 Dec NOT CHECKED here.
6. **Events:** domain-restricted search summaries, not page reads. Open conflicts: darts R1 end 17 vs 19 Dec; Greg Davies 17 vs 16; Don Toliver 15 vs 13; Brentford 19:30 vs 19:15; Newcastle 17:30 vs 15:00; Cisco 7–12 vs 8–12 Feb; one Six Nations page "venue TBC". O2 11–14 Dec acts, West Ham, BDC events not re-checked today. No attendance figure confirmed.
7. **Push timing:** 00:2xZ pushes match Reyhan's edits 32–40 s earlier (logs); no log entry explains P20 8 Dec 17:16:41Z or Bayswater 17:57:44Z; whether nightly jobs log `push_price` NOT CHECKED.
