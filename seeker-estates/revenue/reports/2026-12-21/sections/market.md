# Market & demand calendar: run D = 2026-12-21 (window 22 Dec 2026 – 21 Mar 2027, plus tonight)

## Sources and method
- **I read the policy first** (`data/policy.json`). I do not raise anything it settles: the intentional blocks P02/P03/P06/P07, the P14 special setup, P13 = one flat (3064856 + 3090701), the 15% / 20% stay discounts, the Visibility Booster, the Booking.com markup and rate plans, and darts_override_24oct. For the handbacks P01/P08/P09/P10/P12 and the blocked P03/P06 I give **numbers only**.
- **PriceLabs: 11 read-only calls, one per message, 06:56–07:01Z.**
  - `get_neighbourhood_data` (detail, with future prices and occupancy) for 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (Scott Ellis), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 2699998 (P12), 3288517 (P06) and, **new today, 3593001 (19 EW)**. That closes yesterday's gap 2. Every call returned the correct listing, `all_operations_ok=true`, source Nearby Listings, and 360 stay dates **from 21 Dec**. 19 EW uses the same N1 compset as 13 EW (identical summary_table and daily occupancy). Daily extracts are in `/tmp/claude-0/s/091863761857/scratchpad/market21/daily_<id>.csv`.
  - `get_user_logs` (listing, 20–21 Dec): **40 entries, all Reyhan, in two bursts: 20 Dec 11:18:45–11:24:27Z and 21 Dec 00:15:19–00:18:27Z, from two different IP addresses on one login.** Summary: `scratchpad/market21/logs21.txt`.
- **`market.csv`:** I created `data/snapshots/2026-12-21/market.csv` with the 20 Dec columns and **10 rows** (the 20 Dec 9 rows plus 3593001). p25–p90 come from `summary_table` for the matching bedroom count. `market_occ_30/60` come from `pl_kpis.csv` (21 Dec) `market_occupancy_next_30/60`. `market_adr_30` is the mean daily `booked_50_percentile_price` for 21 Dec – 19 Jan (mixed band, a proxy).
- **Prices:** `prices.csv` (21 Dec) `pricelabs_price` covers 22 Dec – 19 Feb. For tonight (21 Dec) and for nights after 19 Feb I use the PriceLabs `final_price` from the neighbourhood pull, marked *.
- **The fortnight method is unchanged** (scripts `scratchpad/market21/ev.py`, `an.py`, `dod.py`, `jan.py`). It takes the mean `pricelabs_price` of nights within ±7 days of the event block. It excludes the block itself and 26 Dec – 2 Jan (unless the event falls inside that period) and only counts nights from 21 Dec. Booked nights count at their notional price. **New today:** each event row also shows **market occupancy on the event nights vs the same fortnight** ("Mkt ev vs F").

## 1. Submarket table
Sources: Mkt occ = `market.csv` `market_occ_30/60` (= `pl_kpis` 21 Dec). Prices = `market.csv` p25 / **p50** / p75 / p90, bedroom-matched (n = listings). Our occ = `pl_kpis` `occupancy_next_30/60`. Values in brackets are yesterday's (20 Dec).

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 | 1 | 40 / 30% (41 / 31) | 141 / **173** / 211 / 245 (187) | 174 | 13 EW 70 / 67% (67 / 68); 19 EW 93 / 97% (87 / 93) |
| Camden | P11 | 2 | 35 / 27% (37 / 28) | 236 / **293** / 331 / 374 (172) | 293 | 33 / 17% (40 / 20) |
| Shepherd's Bush | P13 | 2 | 33 / 23% (34 / 23) | 180 / **216** / 258 / 359 (115) | 217 | 43 / 22% (47 / 23) |
| St John's Wood | P05 | 4 | 42 / 31% (43 / 31) | 447 / **569** / 700 / 1,201 (94) | 570 | 67 / 50% (67 / 52) |
| NW8 | Scott Ellis 3588993 | 3 | 38 / 26% (39 / 26) | 310 / **384** / 479 / 657 (144) | 389 | 83 / 48% (77 / 48) |
| Barking | P04 | 2 | 22 / 14% (22 / 14) | 142 / **172** / 217 / 273 (92) | 174 | **47** / 23% (40 / 20): new 21–24 Dec booking |
| Canary Wharf | P20 | 2 | 33 / 22% (33 / 22) | 208 / **250** / 321 / 415 (147) | 250 | 70 / 47% (73 / 48) |
| Mile End (handback, numbers only) | P12 | 2 | 35 / 25% (36 / 25) | 160 / **205** / 236 / 302 (122) | 206 | 30 / 15% (30 / 15) |
| Marylebone (block, numbers only) | P06 | 2 | 40 / 29% (40 / 30) | 329 / **423** / 537 / 698 (220) | 422 | 90 / 95%* |
| Bayswater (block) | P03 | – | **44 / 33%** (`pl_kpis` channex row, present today) | not pulled | – | 100%* |
| Islington (handback; Emirates) | P08 | – | 40 / 30% (`pl_kpis` only) | not pulled | – | 100%* |
| Canary Wharf (handback from 21 Dec) | P01 | 2 | 31 / 21% (`pl_kpis` only) | not pulled | – | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 31 / 23% (`pl_kpis` only) | no row | – | 0 / 0% (£565 flat) |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 37/28, 26/18, 31/21, 28/17 | no row | – | 100%* |

\* = handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs, so there is no market data for them.

### Demand by submarket and period (21 Dec pull)
Each cell shows mean daily market occupancy (mean Δ vs STLY) and mean mixed P50. Values in [ ] are the change vs the 20 Dec pull on the **same dates** (occupancy points / P50 £).

| Submarket (ref) | 21–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–21 Mar |
|---|---|---|---|---|---|
| N1 (13 / 19 EW) | 52.8% (−1.3), £192 [−0.2 / +0.2] | 61.5% (−4.3), £212 [+1.7] | 28.9% (−2.5), £170 | 17.3% (**−7.1**), £175 [−1.2] | 14.0% (−1.0), £188 [−2.2] |
| Camden (P11) | 53.4% (−1.0), £260 [**+3.6 / −5.0**] | 66.7% (−1.8), £322 [+2.4 / −2.5] | 23.7% (+2.4), £197 | 17.2% (+6.5), £219 [−1.9] | 12.4% (+7.9), £240 |
| Shepherd's Bush (P13) | **63.4% (+1.7)**, £250 [−2.5] | **68.0% (+3.8)**, £290 | 16.5% (+0.6), £197 [+1.4 / −1.8] | 10.9% (+2.0), £203 | 8.8% (+6.7), £213 |
| St John's Wood (P05) | 58.3% (−4.5), £506 [+2.1] | 69.4% (−2.8), £582 | 26.7% (**+3.7**), £338 [−2.3] | 19.5% (+5.0), £355 | 16.9% (+7.5), £403 |
| NW8 (Scott Ellis) | 53.0% (+3.1), £393 [+1.9] | 66.6% (−0.4), £458 | 21.8% (+3.2), £278 | 15.4% (+1.7), £288 [−1.9] | 11.5% (+3.6), £324 |
| Barking (P04) | 37.8% (−2.9), £164 [+2.3 / −2.2] | 47.0% (−0.1), £175 | 8.8% (**−2.9**), £154 [−1.7] | 6.6% (+0.2), £158 | 4.3% (+1.6), £161 |
| Canary Wharf (P20) | 46.7% (**−5.9**), £222 | 56.4% (−0.7), £245 | 17.1% (+2.7), £188 | 7.9% (+0.1), £198 [−2.0] | 6.9% (−1.6), £212 [−1.8] |
| Mile End (P12, numbers only) | 48.2% (−10.2), £215 | 52.3% (**−15.8**), £240 [+2.0] | 18.1% (**−9.0**), £183 | 13.3% (−0.6), £189 | 9.5% (+1.6), £207 |
| Marylebone (P06, numbers only) | 57.3% (−0.7), £426 [+2.2 / −2.8] | 66.5% (−3.0), £484 | 24.5% (+2.4), £308 [+1.4] | 16.1% (+3.4), £330 | 12.5% (+5.8), £365 |

**Change vs yesterday:** short-dated pickup again; nothing structural. No period softened by more than 0.4 points. Mixed P50s moved −£5.0 (Camden 21–24 Dec) to +£0.5. The largest single-day pickups were **Camden tonight +6.6**, Barking 24 Dec +3.6, Camden / SJW 22 Dec +3.5, and N1 29–31 Dec +2.6 to +2.7. **The ranking is unchanged:** Shepherd's Bush leads Christmas–NYE vs STLY; Camden, St John's Wood and NW8 lead Jan–Mar. The weakest are Mile End (all periods to January) and N1 February (−7.1). Barking January is still −2.9.

## 2. What moved overnight: user, engine or market
**User edits (`get_user_logs`): 40 entries, all Reyhan, two different IP addresses on one login.**
- **Burst A, 20 Dec 11:18:45–11:24:27Z (21 entries).** This explains the **P04 push at 11:22Z** in the brief (P04 saves 11:21:56–11:22:09Z). **There is no log entry for P20 on 20 Dec, so the 08:36Z P20 push has no user cause in the logs** (cause NOT CHECKED; that is the pricelabs section's call).
- **Burst B, 21 Dec 00:15:19–00:18:27Z (19 entries).** It sits inside the "nightly wave" 00:12–00:19Z in the brief: P12 save 00:15:19/24 → push 00:15; P11 00:15:42 → 00:16; P13 00:15:57 / 00:16:02 → 00:16; P05 00:16:18/22 → 00:16; P06 00:16:37 → 00:17; SEG 00:17:13/21 → 00:18; EW13 00:17:59 → 00:18; EW19 00:18:27 → 00:19. **8 of the 10 listings in the 00:12–00:19Z wave were pushed within about 1 minute of a Reyhan save.** Only P02 (00:12) has no save. This is an inference from timestamps; the pricelabs section owns the push question.

The Market column below comes from the 21 Dec pull. £ = `prices.csv` 20 → 21 Dec on open nights.

| Time (Z) | Listing | Edit (state before) | £ on open nights | Market on those nights | Market read |
|---|---|---|---|---|---|
| 20 Dec 11:21:56 / 11:22:02 | **P04** | 22–23 Dec −10% min 2; 20–21 Dec −12% min 3 | **21–24 Dec then sold** (Airbnb, new booking) | Barking 21–23 Dec 36.6% vs F 40.1% (Δ STLY −2.9 to −4.0): soft-normal | sold after the cut; the paid-vs-PL check belongs to channel/occupancy |
| 20 Dec 11:22:09 | **P04** | **1–28 Feb −5% min 4** (−2%) | 1–17 Feb −£3 to −£4 a night (e.g. 9–11 Feb 147/146/145 → 143/142/141) | Barking Feb 6.6% (+0.2): normal; **18–19 Feb 20.2% (Δ STLY +15.3 / +14.0)** | a blanket cut that also covers the only compressed Barking nights in February (§5) |
| 20 Dec 11:21:17–24 | P05 | 8–9 Jan −5% min 3; 10–11 Jan −5% min 2 | superseded by 00:16 | – | – |
| 20 Dec 11:22:33 / 47 | Scott Ellis | 20 Dec +15% then +10% min 1 | past night (sold? NOT CHECKED) | – | moved the right way (t-seg-bcom-1812 asked 0% / min 1) |
| 20 Dec 11:23:26 → 21 Dec 00:17:59 | **13 EW** | 20–23 Dec −8% min 3, then **21–23 Dec −12% min 3** (−5% min 2) | 22–23 Dec 180 / 186 → **176 / 181**; tonight 178* | **N1 tonight 62.9% vs F 49.1% (Δ STLY +3.5)**; 22–23 Dec 55.3 / 45.4% (+1.5 / −5.5) | tonight is compressed; no cut is supported (§5) |
| 20 Dec 11:23:35 | 13 EW | 28 Dec min 6 → **2** (price 0) | 262 → 273 (engine) | N1 28 Dec 67.5% (+0.2) | gap-fill half done (t-gapfill-2012 said min 1) |
| 20 Dec 11:23:56 | 13 EW | **3 Jan +20% min 1** (+10%) | **151 → 184** | N1 3 Jan 37.6% vs F 32.4% | **a-eaglewharf-0212 proposal (+21%) done in substance** |
| 20 Dec 11:24:27 → 21 Dec 00:18:27 | **19 EW** | 20–21 Dec −10% min 2, then **21 Dec +5% min 1** | tonight **200*** (208 in the 20 Dec file) | N1 tonight compressed (above); P50 192 / P75 225 | **min 1 gap fill done**; over P50: hold |
| 20 Dec 11:18:45 → 21 Dec 00:15:24 | P12 (+Vrbo) | 20–22 Dec −15% then **−20%** min 3; 23–25 Dec +10% then **+2%** min 3; 26–27 Dec 0% min 2; 10–14 / 17–21 Jan **−5%** | **−£107** on open nights (22 Dec 228 → 211) | Mile End 21–25 Dec 42.6–52.0% (Δ STLY −6.3 to −19.7) | handback: numbers only (a-p12-handback-0412) |
| 21 Dec 00:15:42 | **P11** (+Vrbo) | **23–25 Dec price cleared (was +5%), min 2 kept** | 240 / 240 / 249 → **230 / 229 / 236** (−£40) | Camden 23–25 Dec 50.4% vs F 54.5%; 25 Dec Δ STLY **−15.1**; mixed P50 261 / 272 / 280 | 24–25 Dec soft, so 0% fits the market; 23 Dec (last darts R2 night) is £1.7 under its fortnight (§5) |
| 21 Dec 00:15:57 / 00:16:02 | **P13** (both twins + Vrbo) | **3–7 Jan and 10–14 Jan −8% min 2** (−5% on 5–7 / 10–14; 3–4 Jan none) | 6–7 and 10–14 Jan −£6 a night; 4 Jan 194 → 187; **5 Jan 162 → 185 / 3090701 162 → 202 (engine up)** | SB Jan 16.5% (Δ STLY +0.6); 3 Jan 26.1% (−11.8) | no deeper cut is supported: Jan is normal vs STLY and 29 of 29 open nights are already under mixed P50 |
| 21 Dec 00:16:18 / 22 | **P05** | **4–9 Jan and 12–31 Jan −8% min 3** (−5%) | **−£919 on open nights overall** (4–11 Jan −£22 to −£33; 21–28 Jan −£31 to −£35; **1–18 Feb −£21 to −£27 with no log = engine**) | **SJW Jan 26.7% (Δ STLY +3.7, the strongest January)**; Feb +5.0 | **not supported**; P05 Jan mean £376 vs mixed P50 £336, so 0 nights are under P50 |
| 21 Dec 00:16:37 | P06 | 25–26 Dec +5% min 2 | 404 / 434 → 357 / 381 (engine down) | Marylebone 25–26 Dec Δ STLY −3.0 avg | block, numbers only (a-p06-reopen-0912) |
| 21 Dec 00:17:13 / 21 | **Scott Ellis** | **31 Dec +20% → +10% min 3; 1–2 Jan −2% → −5% min 2** | 29 Dec – 2 Jan 693 / 677 / **714** / **613** / **508** = **£3,205** (yday £3,190; 31 Dec −£32, 1 Jan +£59 engine, 2 Jan −£35) | **NW8 31 Dec 67.5% vs F 50.7% (Δ STLY +5.0); 1 / 2 Jan Δ STLY +8.9 / +8.2** | the cuts are not supported by the market; all 5 nights are still over the mixed P75 (572 / 511 / 456 on 31 Dec / 1 Jan / 2 Jan) |

**Engine moves (no user log; cause NOT CHECKED, no `reason` pulls):**
- **P05 February −£21 to −£27 a night** (SJW Feb Δ STLY +5.0, P50 −£1.5): not market-driven.
- **Scott Ellis 24 Jan – 18 Feb −£3 to −£17 a night**, **13 EW 8–17 Feb −£7 to −£15**, **P04 4–5 Jan 118 → 148**. Also: P13 5 Jan +£23 / 3090701 +£40, P20 19 Jan 215 → 240 (the lead-29 step), and EW19 30 Dec 354 → 334. P20 26 Dec 514 → 503.
- **18 Feb** (the last night in yesterday's file) was re-priced on most listings: P11 224 → 187, P04 192 → 165, P20 262 → 235, SEG 336 → 293, P13 unchanged.
- **Market:** no period moved more than 3.6 points, so none of the above is market-driven.

## 3. Existing units

### 3a. Christmas – New Year (21 Dec – 2 Jan), open nights
| Ref | Open nights | Ours | Mixed P50 / P75 | Market occ (Δ STLY) | Read |
|---|---|---|---|---|---|
| 13 EW | **21 (tonight)**, 22–28 Dec | 178* / 176 / 181 / 220 / 221 / 228 / 236 / 273 | 192 / 190 / 190 / 195 / 199 / 207 / 204 / 214 | tonight 62.9% (+3.5); 24–27 Dec Δ STLY −4.6 / −9.8 / −14.2 / −11.2; 28 Dec 67.5% (+0.2) | **under P50 tonight and 22–23 Dec** (Reyhan −12%); over P50 on the soft 24–27 Dec |
| 19 EW | 21 Dec (tonight), 30 Dec | 200* (min 1); 334 (min 1) | 192 / 223; P75 225 / 296 | 62.9% (+3.5); 70.4% (−2.0) | hold both (gap nights) |
| P11 | 23, 24, 25 Dec | **230 / 229 / 236** (yday 240 / 240 / 249) | 261 / 272 / 280 | 47.7 / 50.2 / 50.4% (−3.0 / −1.9 / **−15.1**) | soft; under P50 by £31 / £43 / £44 |
| P20 | 26 Dec | **503**, min 1 (514) | 238 / 312 | 44.9% (Δ STLY **−9.5**) | £203.7 over its fortnight (299.3) and over P75 by £191: **lower** |
| Scott Ellis | 29 Dec – 2 Jan | 693 / 677 / 714 / 613 / 508 = **£3,205** | P50 £2,204; P75 £2,760 | 72.9 / 67.4 / 67.5 / 58.6 / 48.5% | over P75 on 5 of 5; NYE compression; hold |
| P12 (numbers only) | 22–26 Dec | 211 / 262 / 265 / 263 / 279 | 216 / 218 / 219 / 228 / 231 | Δ STLY −7.2 / −12.8 / −14.5 / −19.7 / −21.2 | over P50 on 23–26 Dec in the softest submarket |
| P06 (numbers only) | 24–26 Dec | 354 / 357 / 381 | – | Marylebone 21–24 Dec −0.7 | block |
| P05 | 29 Dec | 2,217, min 1 (2,390) | 611 / 807 | 75.6% (−1.8) | gap-blocker (occupancy section) |

NYE (31 Dec), market on the night vs fortnight: NW8 67.5% vs 50.7%, P50 475; N1 68.3 vs 49.5; Camden 72.4 vs 48.5; CW 64.7 vs 42.0; SB 67.2 vs 49.5; SJW 71.1 vs 53.4; Barking 56.9 vs 31.2. **Compression in every submarket.** Scott Ellis 31 Dec £714 vs fortnight £512.0 (+£202.0). The only other open NYE-adjacent unit-night is 19 EW 30 Dec.

### 3b. January (3–31 Jan), open nights vs the mixed market
| Ref | Open n | Our mean (yday) | Mixed P25 / P50 mean | Under P50 / under P25 (yday) | Market Jan occ (Δ STLY) |
|---|---|---|---|---|---|
| P11 | 29 | 161 (161) | 156 / 195 | **29 / 12** (29 / 13) | 23.7% (+2.4) |
| P13 3064856 | 29 | 171 (173) | 153 / 196 | **29 / 1** (29 / 0) | 16.5% (+0.6) |
| P13 3090701 | 29 | 169 (171) | (same) | – | – |
| P04 | 28 | 125 (123) | 124 / 154 | **28 / 14** (28 / 11) | 8.8% (−2.9) |
| P20 | 20 | 226 (224) | 154 / 188 | 0 / 0 | 17.1% (+2.7) |
| P05 | 16 | **376 (405)** | 255 / 336 | 0 / 0 | **26.7% (+3.7)** |
| Scott Ellis | 8 | 278 (287) | 211 / 270 | 4 / 0 (2 / 0) | 21.8% (+3.2) |
| 13 EW | 1 (3 Jan) | **184 (151)** | 143 / 178 | 0 / 0 (1 / 0) | 28.9% (−2.5) |

- **P05 is the new mover:** −£29 a night on average in January, from Reyhan's −8% plus the engine, in the submarket that is strongest vs STLY. The market supports reverting, not cutting.
- P11 is still the January outlier (Camden +2.4 vs STLY, every open night under the mixed P50).
- P04: 14 of 28 nights are now under P25, against Barking January at −2.9 vs STLY.

### 3c. Forecast check (made 20 Dec for 19 Jan; hit = within ±£2)
| 19 Jan | Forecast | Actual | Hit? |
|---|---|---|---|
| P11 | ≈ 146 | 146 | **yes** |
| P04 | ≈ 119 | 120 | **yes** |
| P13 3064856 | ≈ 161 | 171 | no (+£10: it had already stepped down from 181 to 171 a day early) |
| P13 3090701 | ≈ 171 | 171 | **yes** |
| P12 | ≈ 186 | 187 | **yes** (includes Reyhan's −3% → −5% on 17–21 Jan) |
| P20 | ≈ 240 | 240 | **yes** |

**Score 5 of 6** (20 Dec: 3 of 6). **New forecasts (estimates) for 20 Jan** as it crosses to lead 29 tomorrow: P11 159 → ≈ 150; P04 123 → ≈ 116; P13 3064856 171 → ≈ 171 (it already stepped down); 3090701 171 → ≈ 171; P12 191 → ≈ 180; P20 222 → ≈ 222 (low confidence: P20 stepped up on 19 Jan).

## 4. Demand calendar, next 90 days (tonight 21 Dec – 21 Mar)
**Checked 21 Dec 2026, 07:00–07:10Z.** I used WebSearch restricted to the official domains named. These are search-result summaries, not full page reads: **theo2.co.uk could not be fetched directly** (host not resolvable in this session). **No source states an attendance figure that I use.**
VENUES map (`seeker-estates/build/properties.py`): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Wembley → P10, P13, P02; Emirates → P08; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06. **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates. P01/P07/P08/P09/P10 are handbacks or blocks, and P15–P18 are not in PriceLabs.
Column key: "Mkt ev vs F" = mean market occupancy on the event nights vs the fortnight (same ±7-day rule). "Ours vs F" = our price vs the fortnight mean price.

| Dates | Event, venue | Source (checked 21 Dec) | Open units | Mkt ev vs F (Δ STLY) / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| **Tonight Mon 21 Dec** | Darts R2, Alexandra Palace (R2 from 20 Dec; resumes 27 Dec after the break) | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [PDC session times](https://www.pdc.tv/wcfaq/session-times) | P11 booked; 13 EW, 19 EW (not mapped) | Camden 62.8 vs 50.3 (+0.7); **N1 62.9 vs 49.1 (+3.5): compression** | 13 EW 178* vs 199.5; 19 EW 200* vs 252.2 (thin fortnight; 22–25 Dec booked at notional prices) | 13 EW no (−£21.5); 19 EW below its booked neighbours but over P50 |
| 22–23 Dec | Darts R2 | same | P11 23; 13 EW 22–23; P12 | Camden 50.4 vs 54.5: normal-soft; N1 50.3 vs 52.8: normal | **P11 230 vs 231.7**; 13 EW 176 / 181 vs 206.3 | **P11 no (−£1.7)**; 13 EW no (Reyhan −12%) |
| 24–25 Dec | Christmas; Disney On Ice, O2 (24 Dec – 3 Jan; sessions 24, 26–31 Dec, 2–3 Jan, **none listed for 25 Dec or 1 Jan**) | [O2 Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic) | P11; 13 EW; P12 | soft: Camden 25 Dec Δ STLY −15.1; N1 47.8 vs 54.5 | P11 229 / 236 vs 226.3; 13 EW 220 / 221 vs 178.3 | yes |
| 26 Dec | Boxing Day | – | P20; 13 EW; P12 | CW 26 Dec 44.9% (−9.5); N1 52.2% (−14.2): soft | **P20 503 vs 299.3**; 13 EW 228 vs 215.3 | over-priced (P20) |
| 27–30 Dec | Darts R3–R4 (resumes 27 Dec); Disney On Ice | Ally Pally; PDC | 13 EW 27–28; SE 29–30; 19 EW 30 | Christmas–NYE block: N1 63.2 vs 48.1; NW8 69.5 vs 47.0: compression | 13 EW 236 / 273 vs 215.3; SE 693 / 677 vs 479.1; 19 EW 334 vs 260.9 | yes |
| **Thu 31 Dec** | **NYE fireworks**, 8pm – 12:30am, Ticketmaster only | [london.gov.uk event](https://www.london.gov.uk/events/london-new-years-eve-2026?ac-223373=223401) | Scott Ellis | **NW8 67.5 vs 50.7 (+5.0): compression** | **SE 714 vs 512.0** | **yes (+£202.0)** |
| 1–2 Jan | Darts QF (Fri 1, afternoon + evening) / SF (Sat 2, 19:30); **Arsenal v Ipswich Sat 2 Jan 15:00** | Ally Pally; PDC; [Arsenal January fixtures](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr) | Scott Ellis | NW8 53.5 vs 47.7 (+8.9 / +8.2) | 613 / 508 vs 498.4 | yes |
| **Sun 3 Jan** | **Darts final 20:00**; Disney On Ice last day | PDC; Ally Pally; O2 | P11; P20; 13 EW; P13 | Camden 28.4 vs 24.5 (+1.1): mild. All submarkets sit above their fortnight on 3 Jan (holiday tail, not event-specific) | **P11 170 vs 156.1**; P20 230 vs 222.9; 13 EW 184 vs 212.1; P13 199 vs 166.3 | **P11 yes (+£13.9)** |
| Tue 5 Jan | Arsenal v Brentford (19:15 on the January page; 19:30 on the festive page and residents page: **time conflict**) | Arsenal January fixtures | none open (13 / 19 EW booked) | – | – | – |
| 12–14 Jan | EAG360, ExCeL | [ExCeL EAG](https://www.excel.london/visitor/whats-on/eag360) | P04 | Barking 8.8 vs 8.1: normal | 119 / 120 / 123 vs 121.4 | 12–13 no, minor (−£3.8) |
| Fri 15 Jan | **Anirudh, O2 (now listed; UNVERIFIED yesterday)** | O2 arena listing (search summary) | P04; P20 booked | Barking 14.0 vs 8.3 (+1.5); CW 21.0 vs 16.5 (+10.1) | P04 124 vs 120.8 | yes (+£3.2) |
| Sat 16 Jan | **aespa, O2**, doors 18:30 | [O2 aespa](https://www.theo2.co.uk/events/detail/aespa-2027) | P20, P04 | CW 21.1 vs 16.4 (+8.6): mild | P20 247 vs 226.1; P04 123 vs 122.3 | yes |
| 19–21 Jan | Source Fashion, ExCeL | [ExCeL Source Fashion](https://www.excel.london/visitor/whats-on/source-fashion-2027) | P20, P04 | normal (CW 16.3 vs 15.4; Barking 9.7 vs 8.9) | P20 240 / 222 / 222 vs 225.2; P04 120 / 123 / 131 vs 125.1 | 20–21 no, minor (P20 −£6.4; P04 19–20 −£7.2) |
| 23–24 Jan | MegaCon Live, ExCeL (Sat 23 – Sun 24); **Arsenal v Newcastle Sat 23, 17:30** (residents page still says 15:00) | [ExCeL MegaCon](https://www.excel.london/whats-on/megacon-live); Arsenal January fixtures | P20, P04 | normal | P20 230 / 204 vs 225.3 | 24 Jan no (−£21.3, Sunday) |
| 27–28 Jan | Festival of Genomics & Biodata, ExCeL | [ExCeL Genomics](https://www.excel.london/visitor/whats-on/the-festival-of-genomics-biodata-2027) | P20, P04 | normal | P04 127 / 126 vs 130.1 | P04 no, minor (−£7.2) |
| Sat 6 Feb | Arsenal v Liverpool 15:00 (subject to change) | [Arsenal fixture list](https://www.arsenal.com/news/arsenals-202627-premier-league-fixture-list-aONqx5R7tK9m) | 13 / 19 EW booked | – | – | – |
| **8–12 Feb** | **Cisco Live, ExCeL** (exclusive use of the venue; ExCeL lists Sun 7 Feb 12:00–18:30, purpose unclear) | [Cisco Live attend](https://www.ciscolive.com/emea/attend.html), [ExCeL news](https://www.excel.london/news/cisco-live-returns-to-excel-london) | P20, P04 | **CW 8.7 vs 8.4: no compression yet**; Barking 8.5 vs 6.0 | P20 242 / 222 / 223 / 222 / 241 vs 227.0; P04 145 / 143 / 142 / 141 / 152 vs 141.1 | **P20 no on 9–11 (−£14.0)**; P04 yes except 11 Feb (−£0.1) |
| 12–14 Feb | **Strictly Come Dancing Live Tour, O2 (new)** | [O2 Strictly](https://www.theo2.co.uk/events/detail/strictly-come-dancing-the-live-tour-2027) | P04, P20 | normal (Barking 12 Feb 8.0 vs 8.1) | P04 152 vs 145.2; P20 241 vs 234.1 | yes |
| Sat 13 Feb | Valentine's eve (Saturday) | calendar | P13, P05, P11, P20, P04, SEG, 13 EW | mild everywhere except Barking (SB 15.3 vs 11.4; SJW 24.7 vs 21.3; Camden 22.0 vs 18.9; N1 23.4 vs 18.4) | over the fortnight on 7 of 8 (P04 −£0.6) | yes |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium Twickenham**; Valentine's Day | [Six Nations match page](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-france-14022027-1510/build-up), [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027) | P13 | **SB 15.3 vs 11.0: mild compression**; the other submarkets are not compressed | **3064856 182 vs 186.8**; 3090701 171 vs 170.6 | **3064856 no (−£4.8)**; 3090701 yes (+£0.4) |
| 15–19 Feb | February half term (Camden, LBBD, Tower Hamlets, Westminster: Mon 15 – Fri 19 Feb); **Disney Worlds Collide, O2: event page 15–16 Feb, venue listing 19–20 Feb (conflict persists, UNVERIFIED)** | [Camden](https://www.camden.gov.uk/term-dates), [LBBD](https://www.lbbd.gov.uk/schools-and-learning/schools-borough/school-term-dates-and-planned-closures), [Tower Hamlets](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx), [Westminster](https://www.westminster.gov.uk/media/document/bi-borough-determined-term-and-holiday-dates-2026-27); [O2 page](https://www.theo2.co.uk/events/detail/disney-worlds-collide-concert-tour-2027) | P05, P11, P13, P20, P04, SEG | mild: Barking 10.5 vs 6.9, **18–19 Feb 20.2% (Δ STLY +15.3 / +14.0)**; Camden 18.6 vs 17.3; SJW 20.1 vs 18.6; SB 12.3 vs 10.3; CW 9.0 vs 7.9 | **Mon–Wed 15–17 Feb under on all 6**: P05 −£106.7, SEG −£124.5, P13 −£56.1, P11 −£61.2, P20 −£32.7, P04 −£54.3; Thu–Fri: P04 / P11 / P20 / SEG over | Mon–Wed no; Thu–Fri mostly yes |
| Sat 20 Feb | England v Italy 16:40, Twickenham; Arsenal v Fulham 15:00 (subject to change) | [match page](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up); Arsenal fixture list | P13; 13 EW | SB 12.8 vs 10.7 (+4.2): mild; N1 14.8 vs 16.0 (−7.7) | P13 222* vs 199.9; 13 EW 240* vs 227.0 | yes |
| 26–28 Feb | ExCeL: Motorsport Expo / London International Motor Show 26–28, Car Culture UK 27–28; 100% Optical 27 Feb – 1 Mar | [motor shows](https://www.excel.london/visitor/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027), [100% Optical](https://www.excel.london/whats-on/100-optical-2027) | P20, P04 | normal (CW 6.4 vs 6.4) | P20 251* / 254* / 228* vs 248.9; P04 177* / 180* / 167* vs 177.1 | 28 Feb no (P20 −£20.9*, P04 −£10.1*) |
| Wed 3 Mar | Arsenal v Crystal Palace 20:00 (subject to change) | Arsenal fixture list | 13 / 19 EW | N1 12.3 vs 13.6 (−5.2) | 220* vs 227.6 | no, minor (−£7.6 each) |
| 3–7 Mar | ExCeL: Event Production Show + Confex + PA Show 3–4; Baby Show 5–7 | [EPS](https://www.excel.london/m/visitor/whats-on/event-production-show) | P20, P04 | normal (CW 6.3 vs 7.6) | P20 under on 3–5 Mar | no, minor (−£26.2*) |
| 10–11 Mar | Tech Show London, ExCeL | [Cloud & Cyber](https://www.excel.london/whats-on/cloud-cyber-security-expo-2027) | P20, P04 | normal-soft (CW 4.8 vs 7.7) | P20 242* / 261* vs 261.9 | no, minor (−£20.8*) |
| **12–14 Mar** | **C2C, O2 (Fri 12 – Sun 14)**; **England v Scotland Sat 13 Mar 16:40, Twickenham**; Photography & Video Show 13–16 Mar (ExCeL) | [C2C at O2](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027), [C2C organiser](https://www.c2c-countrytocountry.com/), [match page](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-scotland-13032027-1640/build-up) | P20, P04; P13 | **CW 14.3 vs 6.1: compression**; SB 10.4 vs 8.4 (13 Mar Δ STLY +8.3) | P20 296* ×3 vs 256.1; P04 191 / 191 / 188* vs 183.4; P13 234 / 236 / 226* vs 232.9 | **yes** (P13 14 Mar −£6.9*, not the Twickenham night) |
| 15–18 Mar | FutureBook 15 Mar; **London Book Fair 16–18 Mar**, ExCeL; RUSH, O2 16 / 18 / 21 Mar (new; the page text conflicts on the number of nights) | [LBF](https://www.londonbookfair.co.uk/en-gb.html), [ExCeL news](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel); [O2 RUSH](https://www.theo2.co.uk/events/detail/rush) | P20, P04 | CW 5.0 vs 8.5: soft | P20 239–256* vs 273.9 (fortnight lifted by C2C) | no (P20 −£101.6*), minor |
| 19–21 Mar | MOVE IT, ExCeL (19–21); **UFC Fight Night, O2 Sat 20 Mar (new; on sale TBA)**; Arsenal v Sunderland Sat 20 Mar (subject to change, new) | [MOVE IT](https://www.excel.london/visitor/whats-on/move-it-2027), [O2 UFC](https://www.theo2.co.uk/events/detail/ufc-fight-night-london-2027); Arsenal fixture list | P20, P04; 13 / 19 EW | normal (CW 6.7 vs 9.0) | P20 264* / 275* / 261* vs 280.0 | no, minor (P20 −£40.0*) |

**Changes vs 20 Dec:**
- **Re-verified today:** darts (11 Dec – 3 Jan; R2 from 20 Dec, resumes 27 Dec; QF 1 Jan; SF 2 Jan 19:30; final 3 Jan 20:00); Disney On Ice 24 Dec – 3 Jan (session dates now itemised); NYE; Arsenal 2 / 5 / 23 Jan, 6 / 20 Feb, 3 Mar; Cisco Live 8–12 Feb; Six Nations 14 Feb 15:10 / 20 Feb 16:40 / 13 Mar 16:40; half term 15–19 Feb (four boroughs); C2C 12–14 Mar (O2 + organiser); aespa 16 Jan; EAG360, Source Fashion, MegaCon, Genomics, motor shows, 100% Optical, EPS, Tech Show, LBF / FutureBook, MOVE IT.
- **New:** Anirudh O2 15 Jan; Strictly Live O2 12–14 Feb; RUSH O2 16 / 18 / 21 Mar; UFC O2 20 Mar; Arsenal v Sunderland 20 Mar.
- **Downgraded to UNVERIFIED:** **Hot Wheels Monster Trucks, O2.** Yesterday it was 9–10 Jan; today O2 pages give **15 Jan or 16 Jan (conflict)**, and one search summary put Disney On Ice on 9–10 Jan, which the dedicated Disney On Ice listing contradicts. I removed it from the 9–10 Jan line, so the P04 9–10 Jan "miss" (−£14.4 yesterday) is withdrawn.
- **Not re-checked / not used:** Baby Show and Photo & Video Show dates came from one ExCeL search summary (no own page re-read); Cleaning Show; Charli XCX O2 19–20 Feb (UNVERIFIED); Kasabian, Chinese New Year parade and Champions League dates (UNVERIFIED). Hyde Park / Winter Wonderland maps only to blocked or unmanaged flats (P03, P06, P16): not priced.

## 5. Missed compression and where our price should differ from the PriceLabs default

**Like-for-like with 20 Dec (same nights still in the window): £20.6 over 6 nights (20 Dec: £73.2 over 12).**
| Ref | Night(s) | Event | Ours vs fortnight (yday) | Gap £ today (yday) | Market compressed? |
|---|---|---|---|---|---|
| P11 | 23 Dec | Darts R2 | 230 vs 231.7 (240 vs 230.7) | **1.7** (priced +9.3) | no: Camden 50.4 vs 54.5. Cause: Reyhan cleared the +5% at 00:15:42Z |
| P20 | 9–11 Feb | Cisco Live | 222 / 223 / 222 vs 227.0 | **14.0** (17.8) | no (CW 8.7 vs 8.4) |
| P04 | 9–11 Feb | Cisco Live | 143 / 142 / 141 vs 141.1 | **0.1** (8.7) | mild (Barking 8.5 vs 6.0); Reyhan's Feb −5% lowered the fortnight as much as the nights |
| P13 3064856 | 14 Feb | England v France | 182 vs 186.8 (183 vs 189.9) | **4.8** (6.9) | **yes: SB 15.3 vs 11.0** |
| P13 3090701 | 14 Feb | same | 171 vs 170.6 | priced +0.4 (+1.1) | – |
| | | **Total** | | **£20.6** | −£52.6 vs yday: P04 20–23 Dec sold/past (−£31.0), 13 EW 20 Dec night passed (−£8.8), Cisco P04 −£8.6 / P20 −£3.8, P13 −£2.1; P11 +£1.7 |

**Wider list on verified events (mapped VENUES + my proximity mappings), not compressed unless stated, total £346.1** (* = engine `final_price`, nights after 19 Feb): P04 EAG360 12–13 Jan £3.8; P04 / P20 Source Fashion £7.2 / £6.4; P20 MegaCon Sun 24 Jan £21.3; P04 Genomics £7.2; P20 / P04 Cisco £14.0 / £0.2; P13 14 Feb £4.8; motor shows 28 Feb P20 £20.9* / P04 £10.2*; 13 + 19 EW Arsenal 3 Mar £15.2*; EPS / Baby Show P20 £26.2* / P04 £2.4*; Tech Show P20 £20.8* / P04 £2.7*; P13 C2C Sun 14 Mar £6.9* (market compressed: SB 13 Mar Δ STLY +8.3, but 14 Mar is not the match night); LBF P20 £101.6* / P04 £26.2*; MOVE IT P20 £40.0* / P04 £6.4*.
**Nights where the market is compressed and we sit below the fortnight:** only **P13 14 Feb (£4.8)**. A further case outside the mapped venues is **13 EW tonight** (N1 62.9% vs 49.1%, 178* vs 199.5, £21.5): same-night, small.

**Dates where our price should be HIGHER than the PriceLabs default (evidence above):**
1. **13 EW tonight – 23 Dec:** take Reyhan's −12% min 3 back to 0%. N1 is compressed tonight (62.9% vs 49.1%, +3.5 vs STLY) and 22–23 Dec are normal. 178 / 176 / 181 → about 202 / 200 / 206 (estimate ÷0.88), still under P75 (225 / 231 / 234). This sits inside a-eaglewharf-0212 / a-reyhan-1912 (confirm or revert); it is the third deepening in three days (−2% → −5% → −8% → −12%).
2. **P05 January (4–9 and 12–31 Jan):** Reyhan's −5% → −8% (00:16:18/22Z) is not supported. SJW January is 26.7% (+3.7 vs STLY, the strongest January submarket), and P05 is above the mixed P50 on all 16 open nights. Market view: −8% → −5% at most, which is comp-central's call on 4–7 / 24–28 Jan (a-reyhan-1412). Reverting −8% → −5% on the 14 open DSO nights (4–9, 21–28 Jan) is about **+£170 list** (estimate, ÷0.92 ×0.95). Separately, **P05 1–18 Feb −£21 to −£27 a night has no user log**: read the P05 customizations (t-pl-1819dec-0412).
3. **P04 18–19 Feb (half-term Thu–Fri):** Barking is 20.2% vs a 6.9% fortnight (Δ STLY +15.3 / +14.0), the only real Barking compression in February. P04 is 165 / 166, under the mixed P50 (169 / 172), with Reyhan's Feb −5% applied. Exempt 18–19 Feb from the −5% and add +5%: about 182 / 183 (estimate, ÷0.95 ×1.05, +£34 on 2 nights). Confirm or revert of the Feb −5% (20 Dec 11:22:09Z) goes to Corentin.
4. **P13 3064856 14 Feb:** about +£5 (182 → ≈187) to match the fortnight (Twickenham; SB compressed).
5. **Half-term Mon–Wed 15–17 Feb** on P05 / SEG / P13 / P11 / P20 / P04: £438 under the fortnights over 21 open unit-nights (incl. 3090701 £3), while every submarket's half-term window is above its own fortnight (+0.2 to +3.6 points). The weekday vs weekend mix inflates the gap, so treat this as **+5% on 15–17 Feb**, an estimate, not a fortnight match (unchanged call; SEG added).
6. **P13 3–7 / 10–14 Jan:** Reyhan's −8% is not supported. SB January is +0.6 vs STLY and all 29 open nights are already under the mixed P50. Market view: back to −5% or less; comp-west owns the level (a-reyhan-1612).

**LOWER than the PriceLabs default:**
- **P20 26 Dec £503, min 1:** CW 44.9% (Δ STLY −9.5), £203.7 over its fortnight and £191 over the mixed P75. a-reyhan-0912 +100%; the "−5% if unsold on 23 Dec" trigger stands.
- **13 EW 24–27 Dec** (220 / 221 / 228 / 236): over P50 on soft nights (N1 Δ STLY −4.6 to −14.2), raised +£4 to +£11 by the engine overnight. If unsold on 23 Dec, −5% (estimate). 28 Dec (N1 67.5%) hold.
- **P12 23–26 Dec** (numbers only, handback): 262–279 vs mixed P50 218–231 in the softest submarket (Δ STLY −12.8 to −21.2).

**Hold:**
- **Scott Ellis NYE £3,205:** compression, over P75 on 5 of 5. Reyhan's 31 Dec +20% → +10% and 1–2 Jan −2% → −5% are not supported by NW8 (+5.0 / +8.9 / +8.2 vs STLY): confirm or revert under t-scott-ellis-2011.
- **19 EW tonight £200 min 1 and 30 Dec £334 min 1:** recognise the gap fills.
- **P11 24–25 Dec at 0%:** Camden is soft (25 Dec −15.1 vs STLY), so the removal of +5% fits the market. This is a statement of fact, not a re-raise of darts_override_24oct.
- **P20 12–14 Mar (C2C):** +£40 a night, CW compressed.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived list prices). Daily percentiles mix bedroom bands; only `summary_table` is matched. `market_adr_30` is a booked-P50 proxy. No Market Dashboard and no Competitor Listings. Not pulled: P01, P03 (now has a `pl_kpis` row), 3090701 (shares the P13 compset), P14, P02/P07–P10. P15–P19 are not in PriceLabs.
2. **Event sources:** search-result summaries from official domains, not full page reads. **theo2.co.uk could not be fetched (host not resolvable in this session; it must be allowed in network settings for full page reads).** Conflicts: Hot Wheels 15 vs 16 Jan (yesterday 9–10 Jan), Disney Worlds Collide 15–16 vs 19–20 Feb, Arsenal v Brentford 19:15 vs 19:30, Arsenal v Newcastle 17:30 vs 15:00, RUSH night count, Cisco Live 7 Feb purpose. Arsenal Feb–Mar fixtures are "subject to change". UNVERIFIED: Charli XCX, Kasabian, Chinese New Year parade, Champions League dates. No attendance figures used.
3. **Engine causes NOT CHECKED (no `reason` pulls):** P05 February −£21 to −£27 a night; Scott Ellis 24 Jan – 18 Feb and 1 Jan +£59; 13 EW February −£7 to −£15; P04 4–5 Jan +£30; P13 5 Jan +£23 / +£40; P20 19 Jan +£25; 18 Feb resets; P06 25–26 Dec −£47 / −£53 despite +5%.
4. **The P20 20 Dec 08:36Z push has no matching user log**; the push-to-save matching for the 21 Dec 00:12–00:19Z wave is a timestamp inference (pricelabs section to confirm).
5. **Thin fortnights:** P11 23 Dec rests on 3 nights (21–22 Dec booked at notional prices). 13 / 19 EW tonight rests on 4 nights, mostly booked and notional. 3 Jan sits above the fortnight in every submarket (holiday tail), so it does not prove an event effect.
6. **Forecasts** for 20 Jan are estimates (5 of 6 hits today); the P20 model is weak.
7. **Eagle Wharf / Scott Ellis bookings** are not in Smoobu `reservations.csv`. Availability comes from PriceLabs only. Whether Scott Ellis 20 Dec sold is NOT CHECKED (today's pull starts 21 Dec).
8. **Confirm-or-revert (to Corentin), not market findings:** Reyhan's 20 Dec 11:18–11:24Z and 21 Dec 00:15–00:18Z batches. P04 Feb −5% min 4; P05 Jan −8%; P13 3–7 / 10–14 Jan −8%; 13 EW 21–23 Dec −12% min 3; Scott Ellis 31 Dec +10% / 1–2 Jan −5%; P11 23–25 Dec +5% cleared; P12 (handback) 20–22 Dec −20%, 23–25 Dec +2%, Jan −5%; P06 (block) 25–26 Dec +5%. Recognise: 13 EW 3 Jan +20% min 1, 28 Dec min 2; 19 EW 21 Dec +5% min 1.
