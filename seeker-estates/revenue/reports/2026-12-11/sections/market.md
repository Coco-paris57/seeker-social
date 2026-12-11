# Market & demand calendar: run D = 2026-12-11 (window 11 Dec 2026 – 10 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07, P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. P06 (policy block, but selling) and P12 (policy handback after 13 Dec, but open and re-priced) are numbers only; no opportunity is counted for them.
- **PriceLabs calls today** (read-only, one per message, 07:05–07:20Z; no write, sync or refresh tool):
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3064196 (P11), 3064856 (P13), 2699998 (P12), 3593000 (N1), 3588993, 3166592 (P05), 3562176 (P04), 3547481 (P20), 3288517 (P06), 3320302 (P01). Each: listing_id matches, `all_operations_ok=true`, source NL, 540 stay dates from 14 Jun 2026. Saved as `scratchpad/m11/neigh_<id>.json`.
  - `get_user_logs` (listing, 10–11 Dec): **9 entries, all Reyhan, 10 Dec 18:35:15–18:39:44Z** (§2). None on 11 Dec.
  - `get_listing_prices reason=true`: P13 8 Jan; P12 25–26 Dec; 3588993 31 Dec; P06 26 Dec; 13 EW 26–27 Dec.
- **`market.csv`:** `data/snapshots/2026-12-11/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 10 Dec (first 223 lines md5 = 10 Dec file, `d015d418…`) and appended **11 rows** (same 9 compsets + N1 1 BR / 2 BR) → **234 lines** (`scratchpad/m11/wmarket10.py`).
- **Prices:** `prices.csv` 11 Dec, column `pricelabs_price`, covers **12 Dec – 9 Feb**; "yday" = the 10 Dec `prices.csv`. After 9 Feb the figure is PriceLabs `final_price` from neighbourhood data (labelled). PriceLabs = Smoobu within £2 on open nights (pull notes).
- **Refresh times** (`last_refreshed_at`, raw price files): P11 11 Dec 00:17:59Z, 3588993 00:24:24Z, P02 00:10Z, P14/P07/P01/P08–P10 05:40–06:10Z. **P12 10 Dec 18:35:36Z; P13 + twin 18:40:16Z; P06 18:40:17Z; 13/19 EW 18:40:18Z; P05 18:40:19Z** (each a few seconds after one of Reyhan's 18:35–18:39Z edits; **P05 has no log entry** but refreshed in the same second). **P04 and P20 10 Dec 08:01:07Z.** Bayswater 10 Dec 19:54:59Z. A refresh at 18:40Z on 10 Dec counts days-out from 10 Dec, so those listings have not yet moved 26 Dec into the 0–15 band or 10 Jan into the 0–30 band.
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). **[pull]** = occupancy change vs the 10 Dec pull. Compression ≥ +5, soft ≤ −2.
- **est. matched** = mixed daily P50 × (bedroom summary P50 ÷ mean mixed P50 11 Dec – 3 Jan) (`fac10.py`): P04 1.03, P13 0.86, P11 1.05, P05 1.15, P20 1.12, P12 0.91, 3588993 0.95, P06 0.97, P01 1.11, N1 1 BR 0.88. **These are estimates.**
- **Fortnight method unchanged** (`analyse11.py` / `cmp11.py` = the 10 Dec scripts with the cut-off moved to 12 Dec, the first date in today's `prices.csv`). Other runs: `d11.py`, `gen.py`, `mine.py`, `q1.py`, `q3.py`, `ew10.py`, `p13.py`; output `scratchpad/m11/out11.txt`.

## 1. Submarket table
Prices are P25 / **P50 / P75** (n) from the 11 Dec `market.csv` rows (`p25`–`p75`, PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ is `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 11 Dec `market_occupancy_next_30/60`). Our occ is `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (10 Dec) | P25 / **P50 / P75** £ (n) | P50 10 Dec | Our occ 30/60 (10 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 48 / 33% (49 / 34) | 139 / **173 / 211** (186) | 171 | 13 EW 33 / 17%; 19 EW 37 / 18% (unch.) |
| Camden | P11 | 2 | 43 / 30% (44 / 30) | 235 / **297 / 328** (176) | 293 | 50 / 25% (53 / 27) |
| Shepherd's Bush | P13 | 2 | 43 / 28% (45 / 29) | 187 / **219 / 269** (114) | 214 | 50 / 25% (unch.) |
| St John's Wood | P05 | 4 | 47 / 33% (49 / 33) | 453 / **571 / 702** (95) | 564 | 70 / 60% (73 / 60) |
| NW8 | 3588993 Scott Ellis | 3 | 44 / 28% (45 / 28) | 308 / **380 / 480** (141) | 376 | **57 / 52%** (37 / 18) |
| Barking | P04 | 2 | 27 / 16% (unch.) | 142 / **172 / 213** (91) | 170 | 60 / 30% (unch.) |
| Canary Wharf | P20 | 2 | 36 / 24% (unch.) | 213 / **255 / 312** (148) | 251 | 60 / 42% (63 / 43) |
| Canary Wharf (handback) | P01 | 2 | 37 / 24% (38 / 25) | 217 / **262 / 327** (143) | 260 | 100%* |
| Mile End (numbers only) | P12 | 2 | 39 / 27% (41 / 27) | 163 / **206 / 245** (120) | 204 | 47 / 23% (50 / 25) |
| Marylebone (numbers only) | P06 | 2 | 45 / 31% (46 / 31) | 325 / **419 / 537** (214) | 412 | 73 / 87%* |
| Primrose Hill (numbers only) | P14 | 1 | 40 / 28% (`pl_kpis` only) | no row | – | 0 / 0% |
| Bayswater / Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P03 / P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 52/38, 46/31, 28/18, 48/33, 38/24, 32/21 | no row | – | 100%* |

\* Handback or block. P15–P19 are not in PriceLabs.

**Market overnight:** every bedroom P50 rose **+£2 to +£7** (P06 +7, P13 +5, P11/P05 +4/+7, SEG +4, P20 +4). Market occ 30 fell 0–2 points (window roll; 11 Dec dropped out).

### Demand by submarket and period (11 Dec pull)
Mean market occ, (mean Δ vs STLY), mean mixed P50, [occ change vs the 10 Dec pull]. `q3.py`.

| Submarket (ref) | 11–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 58.8% (+4.6), £191 [+0.6] | 56.3% (−3.2), £212 [+0.5] | 23.5% (−2.8), £170 [+0.1] | 14.2% (**−6.9**), £175 | 11.0% (−4.5), £192 |
| Camden (P11) | 46.1% (−3.1), £261 [**+1.4**] | 56.8% (−2.7), £330 [+1.2] | 20.1% (+3.1), £199 [+0.1] | 15.7% (+6.7), £223 | 15.3% (+12.8), £241 |
| Shepherd's Bush (P13) | 52.1% (−2.9), £238 [+0.3] | **65.1% (+6.7)**, £297 [**+1.5**] | 15.9% (+1.5), £203 [+0.1] | 10.4% (+2.9), £209 | 10.3% (+7.3), £217 |
| St John's Wood 3–5 BR (P05) | 52.9% (+0.7), £463 [+1.4] | 64.6% (+1.6), £586 [+0.5] | 24.0% (**+6.3**), £343 [+0.6] | 16.7% (+6.1), £364 | 13.8% (+9.8), £393 |
| NW8 2–4 BR (3588993) | 49.0% (+4.1), £373 [+1.1] | 61.5% (+1.4), £463 [+0.7] | 19.3% (**+5.0**), £281 [+0.5] | 12.6% (+3.6), £293 | 9.4% (+6.5), £318 |
| Barking (P04) | 32.4% (+3.7), £164 [**+1.9**] | 44.7% (**+9.7**), £176 [+1.3] | 7.9% (+1.6), £152 [+0.5] | 5.2% (+1.1), £159 | 2.9% (+1.3), £160 |
| Canary Wharf (P20) | 44.5% (−6.3), £220 [0.0] | 50.1% (+2.3), £244 [+1.4] | 15.6% (+4.9), £191 [+0.3] | 8.7% (+2.8), £207 | 4.7% (−2.2), £213 |
| Canary Wharf (P01 compset) | 43.8% (−7.7), £228 [+0.1] | 50.6% (+0.4), £258 [+1.1] | 15.8% (+4.5), £202 | 9.0% (+2.2), £217 | 4.7% (−4.3), £220 |
| Mile End (P12) | 38.5% (**−8.4**), £218 [+0.4] | 40.6% (**−23.2**), £244 [0.0] | 15.0% (**−7.3**), £188 [+0.1] | 11.1% (−1.1), £195 | 9.3% (+0.9), £207 |
| Marylebone (P06) | 51.7% (+0.5), £410 [+0.9] | 55.8% (−4.1), £484 [+0.2] | 19.1% (+1.2), £316 [+0.8] | 12.7% (+1.9), £336 | 10.6% (+5.8), £357 |

**Change vs yesterday:** every submarket and period moved **−0.1 to +1.9 points**; no submarket slipped (yesterday Mile End 11–24 Dec was −1.2; today +0.4). The pattern is unchanged: Barking and Shepherd's Bush lead Christmas, St John's Wood/NW8/Canary Wharf lead January, Mile End is weakest (25 Dec – 1 Jan Δ −23.2).

## 2. 26 Dec: the step is engine timing, not market. P06, 13 EW and P12 have not been refreshed since 10 Dec 18:35–18:40Z
**Market on 26 Dec vs the 10 Dec pull: occupancy −0.1 to +1.2 points, mixed P50 +£1 to +£5 on every compset** (`q1.py`). 25 Dec −0.4 to +1.1; 27 Dec −0.1 to +1.7; 9–11 Jan −0.9 to +1.1. None of the moves come from the market.

**Mechanism:**
- **P11 26 Dec 285 → 245** (−14%): refreshed 11 Dec 00:17:59Z, when 26 Dec was 15 days out, so it entered the 0–15 OBA band (−15% on P11 per yesterday's `reason`). **26 Dec is Booked** on P11 (26 Dec – 3 Jan): **no revenue effect.**
- **P06 26 Dec 507 → 508** (`reason`, refreshed 10 Dec 18:40:17Z): seasonality +1%, demand **+12%**, **OBA +10%** (16–30 band), Reyhan DSO +15% → 508. At 18:40Z on 10 Dec, 26 Dec was 16 days out. So the step has not happened yet; P06 is not resisting it.
- **13 EW 26 Dec 258 → 258** (`reason`, 10 Dec 18:40:18Z): seasonality −15%, demand +4%, **OBA −10%** (16–30 band), DSO +10% → 258. Same timing.
- **P12 26 Dec 315 → 303** (`reason`, 10 Dec 18:35:36Z): seasonality −10%, demand +7%, **OBA +0%**, DSO +5%. Not stepped either (16 days out at refresh).
- The trigger for the 18:35–18:40Z refreshes is **Reyhan's 9 edits of 10 Dec 18:35:15–18:39:44Z** (`get_user_logs`): **P12 10–20 Dec −2% min 3** (+Vrbo copy); **P13 13–18 Dec −2% min 2** (+3090701, Vrbo); **P06 12–13 Dec +10% and 14–16 Dec +10% min 2**; **13 EW 15–23 Dec and 19 EW 13–19 Dec min stay 3** (no price; explains the 18–19 Dec min-stay 4→3). The nightly run then skipped these listings (same pattern as P04/P20, last refreshed 10 Dec 08:01Z).

**Where 26 Dec sits now (mixed daily percentiles, Nearby Listings):**

| Ref | 26 Dec now (10 Dec) | Status | P25 / **P50** / P75 | Where now | Forecast at next refresh (estimate) | Where then |
|---|---|---|---|---|---|---|
| P06 (numbers only) | **508** (507) | open, min 2 | 365 / **480** / 591 | +£28 over P50 | **≈ £416** (402 × 0.90 × 1.15; 0–15 band −10% as on 25 Dec) | −£64 under P50 |
| 13 EW | **258** (258) | open, min 3 | 169 / **207** / 260 | £2 under P75 | **≈ £225** (25 Dec step ratio 0.873) | +£18 over P50 |
| P12 (numbers only) | **303** (315) | open, min 2 | 199 / **234** / 288 | +£15 over P75 | **≈ £287** (OBA 0 → −5%) | at P75 |
| P20 | **556** (562) | open, min 1 | 199 / **239** / 312 (P90 431) | **+£244 over P75, over P90, 2.3× P50** | unknown (0–15 band size NOT CHECKED; +100% DSO) | – |
| P11 | 245 (285) | **Booked** | 259 / 325 / 424 | no revenue effect | – | – |
| 3588993, 19 EW, P05, P04, P13 | Booked | – | – | no revenue effect | – | – |

**Forecast 27 Dec (enters the 0–15 band at the next refresh; estimates):** only two open listings. **13 EW 252 → ≈ £221** (`reason` 27 Dec: OBA −10% now, DSO +5%; P50 206 / P75 248). **P12 307 → ≈ £292** (OBA 0 → −5%; P75 288). P06, P11, P20, 3588993, 19 EW, P04, P05 are Booked on 27 Dec; P13 3064856 is Blocked by its twin's booking.

**Forecast 11 Jan (crosses the 30-day boundary at the next refresh after midnight; estimates from each listing's last observed step):**
- **P11 147 → ≈ £174** (10 Jan did 151 → 179 today, +18.5%; forecast ✓). Market 11 Jan P25 156 / **P50 190** / P75 251, so still under P50.
- **P04 10/11 Jan 133/134 → ≈ £156/157** (9 Jan +17% on 10 Dec); P50 150 → just over.
- **P20 10/11 Jan 187/202 → ≈ £202/218** (9 Jan +8%); P50 186/184.
- **P12 10/11 Jan 201/192 → ≈ £207/198** (+3%); P50 183/182.
- **13 / 19 EW 11 Jan 170 → ≈ £178** (9 Jan +4.5% on 10 Dec); P50 164.
- **P13 10/11 Jan 166/170 → flat to lower** (its 30-day step was negative this time, see §3d). P05 flat.
- P04, P20, P12, P13 and 13/19 EW also still have **10 Jan un-stepped**, because they were not refreshed on 11 Dec.

## 3. Existing units

### 3a. P11 Camden darts (14–19 Dec): still at the market floor; the market firmed
- **Market:** Camden occupancy on 14–18 Dec rose **+0.8 to +2.1 points vs yesterday's pull**, and P50 rose +£1 to +£3. Δ STLY is still −4.5 to −6.6 (below last year, but firming).
- **Ours:** 175 / 175 / 182 / 194 / 233 = **£959** (yday £955; +£4). P11 refreshed 00:17Z with no change to these nights.

| Nights (open) | Ours today (yday) | Mixed P25 / **P50** / P75; est. 2 BR (×1.05) | Δ STLY; [pull] | Read |
|---|---|---|---|---|
| **Darts R1 14–18 Dec** | **£959** (£955) | 951 / **1,206** / 1,497; ≈ 1,266 | −6.6 / −5.5 / −4.8 / −5.2 / −4.5; [+0.8 to +2.1] | **−£247 vs P50; 5 of 5 under P50; 14 Dec (175 vs P25 180) and 15 Dec (175 vs 176) under P25; 16/17 Dec at P25** |
| 23–25 Dec | 227 / 216 / 237 = **£680** (£682) | 672 / **854** / 1,122; ≈ 897 | 0.0 / −3.1 / −13.1 | −£174 vs P50; 24 and 25 Dec under P25 (224 / 239) |
| 3 Jan (darts final) | 173 (175) | 171 / **215** / 272 | −1.0 | −£42 vs P50 |
| January 4–31 (28 open) | **£4,859** (£4,852) | 4,563 / **5,501** / 7,016; ≈ 5,776 | avg **+3.1** | 27 of 28 under P50 (−£642); 5 under P25 |

The standing decision of 21 Oct in `policy.json` `price_changes` reads: "P11 Camden darts nights 13-17 Dec raised (Corentin); average above £300/night". **14–17 Dec now averages £181.50 (£726 for 4 nights).** That is a gap between a Corentin decision and the live price, so it goes to Corentin as confirm or revert. It is not a new proposal.

### 3b. P12 Mile End (numbers only; policy handback after 13 Dec): Dec cut of 5–6% is Reyhan's −2% plus the engine. Mile End did not move
- **Market:** Mile End nights 15–27 Dec: pull **0.0 to +1.9**, P50 +£0 to +£3, Δ STLY −3.0 to **−34.0** (avg −18.0). The market is weak but **did not weaken further overnight**.
- **Cause:** Reyhan's **10–20 Dec −2%** (10 Dec 18:35:15Z) and the engine re-run at 18:35:36Z. Raw `uncustomized_price` fell 9–13% on Dec nights (15 Dec 198 → 175, 20 Dec 226 → 201, 24 Dec 247 → 219). **25 Dec 311 → 280** (`reason`): seasonality −10%, demand +0%, **OBA −5%** (0–15 band; it was +0% yesterday), DSO +9% (Reyhan, 9 Dec). The forecast of ≈ £295 was too high: the price before OBA fell from ≈ 285 to 271 (−5%; estimate) on top of the band step.

| P12 open nights | Ours today (yday) | Mixed P25 / **P50** / P75 | est. 2 BR (×0.91) | Where |
|---|---|---|---|---|
| 15–27 Dec (13 n) | **£3,440** (£3,635, −£195) | 2,368 / **2,903** / 3,577 | 2,642 | **now £137 under P75** (yesterday £95 over); over P75 on 2 of 13 (26/27 Dec); none under P50 |
| 25 Dec | **280** (311) | 195 / **239** / 289 | 217 | between P50 and P75 (+£41 vs P50; −£9 vs P75). Δ −31.7 |
| 24–27 Dec | £1,153 (£1,221) | 779 / **941** / 1,149 | 856 | +£4 over P75 in total |
| 3–31 Jan (26 open) | £5,294 (£5,318) | 4,040 / **4,836** / 6,195 | 4,401 | over P50 on 26 of 26; Δ avg −7.1 |

P12 is still priced above the Mile End median on every open night, in the weakest submarket. Today's cut moved it from above P75 into the P50–P75 range. **Not market-driven.**

### 3c. 3588993 Scott Ellis NW8: new stay 3–23 Jan; open late-Dec/NYE nights +25–33% are an OBA flip. They now sit above P75
- **Booked in `prices.csv` 3–23 Jan** (21 nights; matches the PriceLabs pickup +21). Amounts and channel: see the occupancy/channel sections (no guest fields here).
- **`reason` 31 Dec (refreshed 11 Dec 00:24Z):** seasonality −5%, **demand +53%** (str), **OBA +10%**, DSO +10% → **790**. Yesterday's 620 = 564 × 1.10 DSO, with 564 = raw `uncustomized_price` of 10 Dec. That implies OBA ≈ **−14% → +10%** (≈ +28%) if demand was unchanged. This is consistent with own occ next 30 **37 → 57%** and next 60 **18 → 52%**. It is an inference: yesterday's 31 Dec `reason` was not pulled. Raw `uncustomized_price` rose by the same ratio on every horizon (29 Dec 583 → 729, 25 Jan 246 → 322, 5 Feb 331 → 435).
- **Market on these nights:** pull **+0.4 to +1.4**, P50 +£2 to +£8. **Engine, not market.**

| SEG open nights | Ours today (yday) | Mixed P25 / **P50** / P75 / P90 | est. 3 BR (×0.95) | Δ STLY | Where now |
|---|---|---|---|---|---|
| 29 Dec – 2 Jan (5 n; min 4/4/4/3/3) | 780 / 754 / 790 / 659 / 540 = **£3,523** (£2,747, +£776) | 1,637 / **2,218** / 2,788 / 3,855 | 2,107 | −3.9 / −2.5 / +6.0 / +13.7 / +11.4 | **over P75 on 5 of 5 (+£735 in total); 31 Dec 790 over P90 778; others between P75 and P90; 1.59× P50** |
| 13–20 Dec (8 n) | £2,849 (£2,837) | 2,206 / **2,886** / 3,856 | 2,742 | avg +4.7 | unchanged; 5 of 8 under P50 |
| 24 Jan – 9 Feb (17 n) | **£6,089** (£4,324, +41%) | 3,801 / **4,785** / 6,469 | 4,546 | avg +5.2 | was under P50, now between P50 and P75; over P75 on 4 |
| 27 Dec, 1 Jan, 2 Jan uplift on booked nights | 27/28 Dec 617/776 (496/612) | – | – | – | Booked: no revenue effect |

**Read:** before the booking, the NYE block sat at about P75 (yesterday 29 Dec – 3 Jan £3,043 vs P75 £3,162). Now it is at P75–P90 with a 3–4-night minimum, against an NW8 market at 63–66% occupancy. 29–30 Dec are below STLY (−3.9 / −2.5). This is the engine's own response to SEG filling up, not new market demand.

### 3d. P13 Shepherd's Bush 25 Dec – 9 Jan −7 to −9%: engine, not market
- **Market:** Shepherd's Bush on 25 Dec – 9 Jan: pull **−0.5 to +2.2**, P50 **+£3 to +£15** (25 Dec 270 → 285). Christmas–NYE Δ **+6.7** (the strongest Christmas submarket). The market moved up.
- **Cause (`reason` 8 Jan, refreshed 10 Dec 18:40:16Z):** seasonality −17%, demand −1%, **OBA −20%**, **Booking Recency Factor (custom) −8%**, DSO −5% (Reyhan's 9 Dec January −5%) → 154 (yday 178). Reyhan's 10 Dec edit on P13 covers **13–18 Dec only (−2%)**, not 25 Dec – 9 Jan. The cut stops at the 30-day line as of the refresh (9 Jan 175 → 164; **10 Jan 166 → 166, 11 Jan 170 → 170**). So it is a re-run of the PriceLabs engine inside 30 days (OBA and/or booking recency), not a user edit. Which factor changed since yesterday is NOT CHECKED (yesterday's 8 Jan `reason` was not pulled).
- **Revenue effect:** **25 Dec – 2 Jan is Booked or twin-blocked on 3064856** (no revenue effect; twin 3090701 25 Dec 264 → 214 is Blocked too). The open nights hit are **3–9 Jan: 153 / 156 / 156 / 155 / 155 / 154 / 164 = £1,093** (£1,184, −£91) vs P25 **£1,134** / P50 £1,414 / P75 £1,793. **Under P25 on 6 of 7** and under P25 in total; Δ −12.0 to +1.9.
- 13–21 Dec (9 open): **£1,712** (£1,778) vs P25 £1,700 / **P50 £2,086**; 9 of 9 under P50, 2 under P25. Market pull +0.3 to +2.2 except 20–21 Dec (−2.0 / −2.1). January 3–31 (29 open): £5,047 vs P50 £5,850 (29 of 29 under P50; −£803).

### 3e. 19 EW NYE, P20 26 Dec, P06, 13 EW, P05, P04, P14
- **19 EW 30 Dec – 2 Jan: 291 / 321 / 266 / 247 = £1,125** (£1,114, +£11) vs N1 P25 £684 / P50 £844 / **P75 £1,091** → **+£34 over P75**; over P75 on 30 and 31 Dec (31 Dec 321 vs P75 290 / P90 374). N1 pull +0.3 to +0.8, Δ −1.3 to +3.4. The 30 Dec – 8 Jan block (10 n) is £2,185 vs P75 £2,371. min 4.
- **P20 26 Dec £556** (562; min 1; `uncustomized` 342 → 331): P25 199 / P50 239 / **P75 312 / P90 431**, Δ −3.5. **+£244 over P75, +£125 over P90, 2.3× P50.** Fortnight 297.4. 14–18 Dec £1,468 (£1,441) vs P75 £1,342 (over P75 on 4 of 5; Δ −3.4 to −12.9, soft). January (28 open) £6,172 vs P50 £5,336; Δ avg +4.6.
- **P06 (numbers only):** 12–16 Dec 382 / 335 / 310 / 322 / 318 = **£1,667** (£1,747, −£80; Reyhan's DSO +15% → +10%) vs P50 £1,895; 5 of 5 under P50, none under P25. 24–26 Dec £1,306 vs P50 £1,412.
- **13 EW** 15–28 Dec (14 open) £3,098 vs P50 £2,735 / P75 £3,342 (over P75 on 3). 25–28 Dec £1,036 vs P75 £1,032.
- **P05 (numbers only on orphans):** 20 open nights 12 Dec – 31 Jan £11,882 (£12,057) vs P50 £7,371. Orphans **21 Dec 1,955 and 29 Dec 2,442** (yday 2,057 / 2,470), min 1, vs mixed P75 £695 / £806. St John's Wood January Δ +6.3.
- **P04:** 12–23 Dec (7 open) £1,161 (£1,109; +£7–8 a night since the 08:01Z refresh) vs P50 £1,139. January (28 open) £4,016 vs P50 £4,258 (22 of 28 under P50).
- **P14 (numbers only):** 60 of 60 nights (12 Dec – 9 Feb) open at **£565**, sum **£33,900**; min 3 (34 n) / 4 (26 n). `pl_kpis`: own 0 / 0%; market 40 / 28%.

## 4. Demand calendar, next 90 days (11 Dec – 10 Mar)
**Re-checked 11 Dec 2026 ~07:20Z by WebSearch restricted to venue / organiser / official domains** (search summaries, not full page reads). No attendance figure was stated.

| Event | Dates (checked 11 Dec) | Sources |
|---|---|---|
| World Darts Championship, Alexandra Palace | **11 Dec – 3 Jan.** **R1 11–19 Dec** (PDC, 1 Dec article); R2 from 20 Dec, R3 from 27 Dec, R4 from 29 Dec, QF 1 Jan, SF Sat 2 Jan 19:30, final Sun 3 Jan 20:00 (Ally Pally). Tickets sold out | [PDC R1 schedule](https://www.pdc.tv/news/2026/december/01/2026-27-paddy-power-world-darts-championship-round-one-schedule/), [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/) |
| London International Horse Show, ExCeL | **Thu 17 – Mon 21 Dec** (FEI 16–21) | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [FEI PDF](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) |
| Arsenal home, Emirates | Bournemouth **Sun 13 Dec 14:00**; Man Utd **Sun 20 Dec 16:30**; Ipswich **Sat 2 Jan 15:00**; Brentford **Tue 5 Jan 19:30**; Newcastle **Sat 23 Jan 17:30** (the newer Arsenal January article settles the 15:00 vs 17:30 conflict); Sabah UCL **Wed 27 Jan 20:00** (re-seen). 27 and 30 Dec are away | [festive](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl), [January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr), [residents](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents) |
| The O2 arena | RnB Winter Ball **13 Dec**; McLaren LIVE 14 Dec; The Darkness **16 Dec**; Greg Davies 17 or 18 Dec; Kasabian 18 or 19 Dec (O2 pages disagree); **Disney On Ice 24 Dec – 3 Jan** (one listing 27 Dec). Don Toliver 15 Dec and Amr Diab 20 Dec were **not re-seen today** | [O2 arena](https://www.theo2.co.uk/events/venue/the-o2-arena) |
| NYE fireworks | **Thu 31 Dec 20:00 – 1 Jan 00:30**; Ticketmaster only; final batch on sale; resale from 7 Dec | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| EAG Expo, ExCeL | **12–14 Jan** | [ExCeL](https://www.excel.london/whats-on/eag-expo-2026) |
| London Art Fair, BDC N1 | **19–24 Jan** (preview 19; public 20–24) | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [LAF programme](https://www.londonartfair.co.uk/fair-programme/) |
| MegaCon Live, ExCeL | **23–24 Jan** | [ExCeL](https://www.excel.london/visitor/whats-on/megacon-live) |
| Festival of Genomics & Biodata, ExCeL (**now on its own ExCeL page**) | **27–28 Jan** | [ExCeL](https://www.excel.london/whats-on/the-festival-of-genomics-biodata-2027) |
| Cisco Live EMEA, ExCeL | **8–12 Feb**; takes the whole venue | [Cisco](https://www.ciscolive.com/emea/attend.html), [ExCeL](https://www.excel.london/visitor/whats-on/cisco-live-2027) |
| England v France, Allianz Stadium | **Sun 14 Feb 15:10** (approximate on the ticketing page) | [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027), [Six Nations](https://www.sixnationsrugby.com/en/news/1215782/everything-you-need-to-know-about-the-2027-guinness-mens-six-nations) |
| England v Italy, Allianz Stadium | **Sat 20 Feb 16:40** | [Six Nations](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up), [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000411521-guinness-men-s-six-nations-england-v-italy-saturday-20th-february-2027) |
| ExCeL late Feb (search summary only, not page-read; UNVERIFIED for counting) | NoVacancy 24–25 Feb; ESGO 25–27 Feb; Motorsport Expo / London International Motor Show / Car Culture UK 26–28 Feb; Source Fashion 19–21 Jan | [ExCeL what's on](https://www.excel.london/whats-on), [ExCeL motoring launches](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027) |
| Not re-checked (UNVERIFIED) | West Ham home games; Winter Wonderland; BDC Adventure Travel Show 9–10 Jan; Arsenal Women (dates "subject to change"); England v Scotland 13 Mar (outside window) | – |

**VENUES** (`seeker-estates/build/properties.py`, unchanged): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06; Emirates → P08. P20, P12, 3588993 and Eagle Wharf are not in VENUES (mapped by proximity). P01/P07/P08/P09/P10/P02/P03 are blocked or handed back: no open nights.

| Nights | Event | Venue | Open properties | Effect (Δ) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| 13 Dec | Arsenal v Bournemouth; RnB Winter Ball | Emirates / O2 | 19 EW (13 EW Booked); P04 | N1 +0.7 normal; Barking +5.6 | 19 EW 214 vs 221.2; P04 160 vs 157.5 (n = 2) | 19 EW **no (−£7.2)**; P04 yes |
| **14–18 Dec** | **Darts R1 (to 19 Dec)**; Darkness 16, Davies 17/18, Kasabian 18/19 | Ally Pally / O2 | P11; P20 | P11 −6.6 to −4.5 (firming, pull +0.8 to +2.1); P20 −3.4 to −12.9 **soft** | **P11 175 / 175 / 182 / 194 vs 227.3**; 18 Dec 233 vs 226.3; **P20 16 Dec 265 vs 294.7**; 17/18 Dec 312 / 330 | **P11 14–17 no**; 18 Dec yes (+£6.7); **P20 16 Dec no**; 17/18 yes |
| 17–21 Dec | Horse Show | ExCeL | P20 17–18 (P04 16–19 Booked) | P20 −12.9 / −3.4; P04 20 Dec +10.9 | P04 20 Dec 171 vs 157.5 | yes |
| **20 Dec** | **Arsenal v Man Utd 16:30**; Darts R2 | Emirates | 13 EW, 19 EW | **+9.4** | 13 EW 199 vs 208.0; 19 EW 211 vs 219.2 | **no (−£9.0 / −£8.2)** |
| 22–23 Dec | Darts R2 | Ally Pally | P11 23; P04; 13 EW | P11 0.0; P04 +1.4 / +4.1 | **P11 227 vs 230.0**; P04 170 / 173 vs 159.5 | **P11 no (−£3.0)**; P04 yes |
| 24–26 Dec | Christmas; Disney On Ice from 24 | O2 | P11 24–25; 13 EW; P06; P12; P20 26 | P11 −3.1 / −13.1; N1 +2.3 / −6.7 / −9.8; ME −26 to −32 | **P11 216 / 237 vs 230.0**; 13 EW 222 / 234 / 258 vs 202.4; P06 387 / 411 / 508 vs 365.7; P12 263 / 280 / 303 vs 259.4; **P20 26 Dec 556 vs 297.4** | **P11 24 Dec no (−£14.0)**; 25 Dec yes (+£7.0); others yes |
| 27 Dec – 3 Jan | Darts R3–final; NYE; Disney On Ice | Ally Pally / central / O2 | 19 EW 30 Dec – 2 Jan; 3588993 29 Dec – 2 Jan; 13 EW 27–28 | N1 −1.3 to +3.4; NW8 −3.9 to +13.7 | 19 EW £1,125 vs P75 £1,091; 3588993 £3,523 vs P75 £2,788 | yes (both over P75; SEG up to P90) |
| 2 Jan | Arsenal v Ipswich; Darts SF | Emirates / Ally Pally | 19 EW; SEG | N1 +2.6; NW8 +11.4 | 19 EW 247 (P75 235); SEG 540 (P75 468) | yes |
| 3 Jan | Darts final | Ally Pally | P11 | −1.0 normal | **173 vs 190.9** | **no (−£17.9)** |
| 5 Jan | Arsenal v Brentford | Emirates | 13 EW, 19 EW | −4.5 | 188 vs 182.3; 178 vs 175.1 | yes |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 **+6.3 / +5.4 / +8.2**; P04 −1.8 / +1.0 / +6.4 | P20 208 / 217 / 212 vs 220.4; P04 138 / 140 / 142 vs 145.0 | **P20 no (−£12.4 / −£3.4 / −£8.4)**; P04 no (−£7.0 / −£5.0 / −£3.0) |
| 19–24 Jan | London Art Fair | BDC N1 | 13 EW, 19 EW | soft (−7.5 to −1.3) | 187–199 vs 182.7; 24 Jan 180 | yes except 24 Jan (−£2.7) |
| 23 Jan | Arsenal v Newcastle 17:30 | Emirates | EW | −4.8 | 199 vs 185.1 | yes |
| 23–24 Jan | MegaCon | ExCeL | P20, P04 | P20 +6.8 / +4.1 | P20 241 / 209 vs 218.3; P04 146 / 139 vs 139.7 | 23 yes; **24 no (P20 −£9.3; P04 −£0.7)** |
| 27 Jan | Arsenal v Sabah (UCL); Genomics 27–28 | Emirates / ExCeL | EW; P20, P04 | N1 +4.0 | EW 189 vs 183.3 | yes (P20/P04 not tested) |
| 8–12 Feb | Cisco Live | ExCeL | P20, P04 | P20 +2.0 to +7.8 | P20 241 / 255 / 255 / 255 / 277 vs 247.3 (`prices.csv` 8–9, `final_price` 10–12); P04 150 / 175 / 174 / 172 / 185 vs 160.9 | **8 Feb no (P20 −£6.3; P04 −£10.9)**; 9–12 yes |
| **14 Feb** | Valentine's (Sun) / England v France | – / Twickenham | P05; P13; EW | P05 +0.5; SB −1.2; N1 −6.1 | P05 425 vs 434.6; P13 218 vs 212.5; EW 220 vs 222.0 (`final_price`) | **P05 no (−£9.6)**; P13 yes; EW no (−£2.0, soft) |
| **20 Feb** | **England v Italy 16:40** | Twickenham | P13 | +5.6 | 224 vs 220.3 (`final_price`) | yes (+£3.7) |
| 24–28 Feb | ExCeL late-Feb shows (UNVERIFIED) | ExCeL | P20, P04 | P20 −2.7 to +3.3 | P20 251 / 250 / 255 / 256 / 238 vs 253.3 (`final_price`) | mixed; not counted |

## 5. Missed compression (same method and 17 Nov event set, nights 12 Dec – 17 Jan)
`analyse11.py`; `cmp11.py` on `m10/out10.txt` vs `m11/out11.txt`. All 8 nights bookable (`available=True`), PriceLabs = Smoobu.

| Ref | Night | Event | Ours 11 Dec (10 Dec) | Fortnight (10 Dec) | Gap £ (10 Dec) |
|---|---|---|---|---|---|
| **P11** | **14 Dec** | Darts R1 | 175 (174) | 227.3 (231.8) | **52.3** (57.8) |
| **P11** | **15 Dec** | Darts R1 | 175 (175) | 227.3 (231.8) | **52.3** (56.8) |
| **P11** | **16 Dec** | Darts R1 | 182 (181) | 227.3 (231.8) | **45.3** (50.8) |
| **P11** | **17 Dec** | Darts R1 | 194 (192) | 227.3 (231.8) | **33.3** (39.8) |
| **P20** | **16 Dec** | Darkness O2 / Horse Show block | 265 (261) | 294.7 (296.2) | **29.7** (35.2) |
| P11 | 23 Dec | Darts R2 | 227 (228) | 230.0 (230.4) | 3.0 (2.4) |
| P11 | 24 Dec | "Darts" block 23–25 Dec (no play on 24 Dec) | 216 (216) | 230.0 (230.4) | 14.0 (14.4) |
| P11 | 3 Jan | Darts final | 173 (175) | 190.9 (189.1) | 17.9 (14.1) |
| | | **Total, same event set** | | | **8 nights / £247.8** (10 Dec **8 / £271.3**) |
| | | Verified venue-event nights only (excl. P11 24 Dec) | | | **7 / £233.8** (10 Dec 7 / £256.9) |

**Change vs yesterday: 0 nights, −£23.5 (venue-event only −£23.1). This is a window effect, not a real improvement.** Our prices on these 8 nights rose only **£5 in total** (P11 14–17 Dec +£4, 23 Dec −£1, 3 Jan −£2; P20 16 Dec +£4). The fortnights fell £18.5 in total. **P11's darts fortnight fell 231.8 → 227.3 only because 11 Dec (Booked, £258) rolled out of the window**: the remaining 7 reference nights moved −£3 to +£1. P20's fell 296.2 → 294.7 for the same reason (11 Dec £318 dropped), partly offset by its +£4 to +£16 rises after the 08:01Z refresh. Per night: P11 14–17 Dec −4.5 to −6.5 each, 23 Dec +0.6, 24 Dec −0.4, 3 Jan +3.8; P20 16 Dec −5.5. **Against the market, nothing improved: P11 14–18 Dec is still £247 under the Camden P50, and Camden firmed overnight (+0.8 to +2.1 points).**

**Not counted** (outside the 17 Nov set or after 17 Jan): 13 EW / 19 EW 20 Dec Arsenal v Man Utd (Δ +9.4): £9.0 / £8.2 (yday £8.5 / £7.5). 19 EW 13 Dec: £7.2 (£16.0). **P20 EAG 12–14 Jan £12.4 / £3.4 / £8.4** (Δ +5.4 to +8.2; yday £7.2 / £1.2 / £6.2: the fortnight rose 218.2 → 220.4 and 12 Jan fell 211 → 208). P04 EAG £7.0 / £5.0 / £3.0. MegaCon 24 Jan P20 £9.3 / P04 £0.7. Cisco 8 Feb P20 £6.3 / P04 £10.9 (new; 8 Feb is now in `prices.csv`). EW Art Fair 24 Jan £2.7. P05 14 Feb £9.6. EW 14 Feb £2.0 (soft). P11 18 Dec is priced (+£6.7).

**Larger under-market items outside the headline:** P11 January −£642 vs P50 (27 of 28 under). **P13 3–9 Jan £1,093, under P25 (£1,134) after tonight's −7 to −14%**, and P13 January −£803 vs P50 (29 of 29 under) in a Shepherd's Bush market whose P50 rose overnight. P06 12–16 Dec −£228 vs P50 (numbers only).

**Priced above the market:** P20 26 Dec £556 (over P90 431; 2.3× P50); **3588993 29 Dec – 2 Jan £3,523, +£735 over P75 on 5 of 5 (31 Dec over P90)** after the OBA flip; P05 orphans 1,955 / 2,442; 19 EW 30 Dec – 2 Jan +£34 over P75; P20 14–18 Dec over P75 4 of 5 (soft). **P12 15–27 Dec is now under P75 (−£137)**: yesterday's over-P75 point is closed.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). Daily percentiles mix bedroom counts (Camden 1–3, SB 2–3, Mile End 2–3, P05 3–5, N1 1–2, NW8 2–4, P06 1–3), so all est. matched figures are estimates. Percentiles are list prices. No Market Dashboard or Competitor Listings pulled. Not pulled: 3593001 (same compset as 3593000), 3090701, P14, P09, P02/P03/P07/P08/P10, P15–P19.
2. **Causes:** `reason` pulled only for the dates in §Sources. SEG's previous OBA (≈ −14%) is back-calculated from the 10 Dec raw `uncustomized_price`. Which P13 factor changed (OBA band vs the custom Booking Recency Factor) is NOT CHECKED, because yesterday's 8 Jan `reason` was not pulled. Why P05 refreshed at 18:40:19Z with no log entry is NOT CHECKED. All 26 Dec / 27 Dec / 11 Jan figures are **forecasts** and assume the listing is refreshed in tonight's wave. Whether the 18:35–18:40Z listings and P04/P20 will be refreshed tonight is NOT CHECKED (refresh rule t-pl-push-1811). P20's 0–15 OBA band and when its 26 Dec +100% DSO was set are NOT CHECKED.
3. **SEG new stay (3–23 Jan):** dates only from `prices.csv` status. Amounts, channel and the Special offer / hidden Airbnb layers are left to the occupancy/channel sections; not checked here.
4. **P06 policy status** (block vs selling) and **P12 handback** are unresolved (Corentin). Reyhan's 9 Dec January/February −5% and 10 Dec −2% DSOs (P12, P13) and the P06 +10% are confirm-or-revert items, not market findings. The P11 darts average (£181.50 vs Corentin's "above £300", 21 Oct) is a confirm-or-revert item.
5. **Events:** domain-restricted search summaries, not page reads. Open conflicts: Kasabian 18 vs 19 Dec, Greg Davies 17 vs 18 Dec, Disney On Ice start 24 vs 27 Dec (O2 pages), and the England v France KO "approximate". Don Toliver 15 Dec and Amr Diab 20 Dec were not re-seen today. Late-Feb ExCeL shows are seen only in summaries (UNVERIFIED for counting). West Ham, Winter Wonderland, BDC Adventure Travel Show and Arsenal Women were not re-checked. No attendance figures.
