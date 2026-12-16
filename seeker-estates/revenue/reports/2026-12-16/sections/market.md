# Market & demand calendar: run D = 2026-12-16 (window 16 Dec 2026 – 16 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07, P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. P03, P06 and P12 (handback) are **numbers only**; no opportunity is counted for them.
- **PriceLabs calls today** were all read-only and **strictly one at a time** (17 calls, 07:06–07:15Z). No write, sync or refresh tool was used.
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3562176, 3064856, 3064196, 3166592, 3547481, 2699998, 3320302, 3288517, 3588993, 3593000 and P03 (channex). Each returned the right listing_id, `all_operations_ok=true`, source NL, 360 stay dates from 16 Dec. Saved as `scratchpad/m16/neigh_<id>.json`.
  - `get_user_logs` (listing, 15–16 Dec): **36 entries, all Reyhan** (§3e).
  - `get_listing_prices reason=true`: P12 18 Dec, P20 4 Jan, P04 8 Jan, 13 EW 8 Jan, Scott Ellis 30 Dec.
- **`market.csv`:** `data/snapshots/2026-12-16/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 15 Dec (first 281 lines md5 `6aeb7cc0…`, identical to the 15 Dec file) and appended **12 rows** (same compsets), giving **293 lines** (`scratchpad/m16/wmarket16.py`).
- **Prices:** `prices.csv` 16 Dec, column `pricelabs_price`, covers **17 Dec – 14 Feb**. Tonight (16 Dec) and nights after 14 Feb use PriceLabs `final_price` from neighbourhood data and are labelled. Note: `final_price` differs from `prices.csv` on some nights (P20 3 Jan 230 vs 225, 5 Jan 236 vs 250), so `prices.csv` is used wherever it exists. "yday" = the 15 Dec `prices.csv`.
- **Fortnight method unchanged.** `analyse16.py` = `analyse15.py` with the cut-off moved to 17 Dec (first date in today's `prices.csv`); `cmp16.py`, `gen16.py` → `gen16.txt`; output `scratchpad/m16/out16.txt`. Matched-bedroom factors are yesterday's estimates (P13 0.85, P11 1.05, P05 1.12, P20 1.11, SEG 0.94, N1 1 BR 0.87, P04 1.01, P12 0.90). **These are estimates.**

## 1. Submarket table
Prices are P25 / **P50 / P75** from the 16 Dec `market.csv` rows (PriceLabs Nearby Listings `summary_table`, bedroom-matched, n = listings). Market occupancy is `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 16 Dec). Our occupancy is `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (15 Dec) | P25 / **P50 / P75** £ (n) | P50 15 Dec | Our occ 30/60 (15 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 43 / 31% (44 / 32) | 143 / **174 / 213** (188) | 174 | 13 EW 30 / 15% (33 / 17); 19 EW 27 / 13% (unch.) |
| Camden | P11 | 2 | 39 / 28% (40 / 28) | 235 / **297 / 330** (173) | 297 | 40 / 20% (unch.) |
| Shepherd's Bush | P13 | 2 | 36 / 25% (37 / 26) | 186 / **215 / 263** (113) | 219 | 63 / 32% (unch.) |
| St John's Wood | P05 | 4 | 45 / 32% (unch.) | 454 / **570 / 699** (93) | 572 | 67 / 60% (63 / 60) |
| NW8 | 3588993 Scott Ellis | 3 | 40 / 26% (41 / 27) | 314 / **383 / 487** (145) | 383 | 70 / 52% (70 / 53) |
| Barking | P04 | 2 | 23 / 15% (24 / 15) | 142 / **174 / 213** (91) | 172 | 50 / 25% (unch.) |
| Canary Wharf | P20 | 2 | 33 / 22% (34 / 23) | 211 / **254 / 318** (148) | 253 | **67 / 48% (47 / 35)** – new 8–16 Jan stay |
| Canary Wharf (handback) | P01 | 2 | 32 / 21% (33 / 22) | 214 / **264 / 324** (145) | 264 | 100%* |
| Mile End (numbers only) | P12 | 2 | 36 / 25% (35 / 25) | 160 / **204 / 246** (121) | 204 | **57 / 28% (33 / 17)** – new 20–28 Dec stay |
| Marylebone (numbers only) | P06 | 2 | 41 / 29% (40 / 29) | 327 / **418 / 528** (218) | 420 | 83 / 92%* |
| Bayswater (numbers only) | P03 | 3 | 47 / 35% (unch.) | 361 / **465 / 539** (28) | 465 | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 34 / 25% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 41/29, 25/17, 43/31, 34/22, 30/19 | no row | – | 100%* |

\* Handback or block. P15–P19 are not in PriceLabs. N1 2 BR: 224 / **261** / 304 (n = 47; unch.).

**Market overnight:** bedroom P50s moved **−£4 to +£2** (largest: Shepherd's Bush 2 BR 219 → 215; Barking 2 BR 172 → 174). Market occupancy next 30 moved **−1 to +1 point** (window roll). **The market did not move enough to explain any of tonight's ≥5% price moves** (§2): they are the occupancy-based adjustment (OBA) re-rating after the two new stays, the 15 Dec 07:46Z refresh, and Reyhan's 15 Dec edits.

### Demand by submarket and period (16 Dec pull)
Each cell: mean market occupancy, mean Δ vs STLY in brackets, mean mixed P50, then [occupancy change vs the 15 Dec pull, same dates]. First period now starts 16 Dec. Script: `q3.py`.

| Submarket (ref) | 16–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 56.1% (+1.2), £192 [+0.9] | 59.1% (−3.8), £213 [+0.3] | 24.7% (−2.8), £171 [+0.1] | 14.1% (**−7.1**), £176 [+0.2] | 10.9% (−5.1), £194 [+0.2] |
| Camden (P11) | 47.8% (−3.6), £263 [+0.7] | 58.3% (−4.3), £328 [+0.2] | 21.6% (+3.7), £197 [+0.8] | 16.8% (+6.7), £222 [+0.4] | 16.7% (+12.4), £242 [+0.5] |
| Shepherd's Bush (P13) | 58.7% (+1.3), £243 [**+3.0**] | **65.2% (+4.0)**, £292 [−0.2] | 15.3% (−0.1), £200 [−0.8] | 10.2% (+1.6), £209 [−0.1] | 9.5% (+6.5), £215 [−0.8] |
| St John's Wood 3–5 BR (P05) | 54.2% (−4.3), £478 [+1.0] | 66.2% (−1.3), £584 [+0.5] | 24.8% (**+5.5**), £340 [−0.1] | 17.7% (+5.5), £358 [+0.4] | 13.1% (+8.6), £387 [−0.3] |
| NW8 2–4 BR (Scott Ellis) | 50.4% (+1.5), £383 [+1.0] | 63.8% (−0.8), £462 [+0.6] | 20.3% (+3.7), £282 [+0.2] | 13.8% (+2.4), £291 [+0.3] | 9.4% (+5.8), £316 [0.0] |
| Barking (P04) | 36.5% (**+5.7**), £167 [+0.6] | 46.5% (**+7.0**), £178 [+0.4] | 8.4% (+1.7), £156 [−0.1] | 5.5% (+0.6), £161 [−0.2] | 3.4% (+1.9), £161 [0.0] |
| Canary Wharf (P20) | 42.1% (**−8.3**), £221 [+1.6] | 52.6% (0.0), £246 [+1.3] | 15.9% (+3.4), £190 [+0.4] | 8.1% (+0.8), £205 [+0.1] | 5.0% (−2.3), £212 [+0.4] |
| Canary Wharf (P01 compset) | 42.6% (−7.8), £230 [+1.3] | 52.5% (−1.4), £256 [+0.7] | 15.5% (+2.9), £199 [+0.1] | 8.7% (+0.8), £216 [+0.3] | 5.4% (−3.8), £220 [+0.3] |
| Mile End (P12) | 41.3% (−7.8), £215 [+1.0] | 47.5% (**−18.3**), £240 [+1.1] | 17.1% (−7.5), £185 [0.0] | 11.9% (−1.0), £192 [+0.4] | 9.0% (+0.5), £206 [+0.8] |
| Marylebone (P06) | 52.7% (−0.4), £417 [+0.9] | 60.3% (−3.5), £483 [+1.1] | 22.1% (+2.7), £312 [+0.6] | 14.1% (+3.1), £332 [+0.7] | 10.7% (+5.6), £353 [0.0] |

**Change vs yesterday:** every cell moved **−0.8 to +3.0 points** vs the 15 Dec pull; P50s moved −£4 to +£4. In substance the market is unchanged; the near term firmed slightly again (Shepherd's Bush +3.0, Canary Wharf +1.6 / +1.3, P01 compset +1.3). The pattern holds: Shepherd's Bush and Barking lead Christmas–NYE vs STLY; St John's Wood / NW8 / Canary Wharf / Camden lead January; **Mile End remains the weakest (−18.3 vs STLY over Christmas–NYE)**; N1 February −7.1.

## 2. Tonight's ≥5% moves: market, engine or user?
Market on every moved night: pull −0.8 to +2.8 points, P50 −£4 to +£1. **None of the moves is market-driven.**

| Move | Market on those nights | Cause (evidence) | Where it sits now (vs percentiles) |
|---|---|---|---|
| **P12 17–19 Dec +23/+19/+21%** (213/231/235 → **262/274/285**), min 3 → 2 (numbers only, handback) | Mile End pull +0.9/+1.0/+2.8; P50 208/222/225 (yday 212/224/228); Δ STLY −3.6/−1.1/+6.1 | **User + engine.** Reyhan 15 Dec **23:53:47Z** set 16–19 Dec to a min-stay-only override (min 2, no price), which **removed the 14 Dec −5%** (≈ +5.3%). `reason` 18 Dec: base 299, seasonality −10% → 269, demand +2% → 274, **OBA +0%** → **274**. Yesterday 231 ÷ 0.95 = 243 = 274 × 0.89, so **OBA was ≈ −11% and is now 0% (inference)**. The new 20–28 Dec stay lifted P12's next-30 occupancy 33% → 57% (`pl_kpis`), which moves its OBA band. Booked 20–27 Dec also rose 17–24% (they also carry Reyhan's 15 Dec **13:27Z** +5%/+10% DSOs on 21–27 Dec) | 17–19 Dec **£821** vs mixed P25 £527 / **P50 £655** / P75 £791 / P90 £1,011; est. 2 BR P50 (×0.90) ≈ £590. **Over P75 on 18 and 19 Dec; at P75 on 17 Dec (262 = 262).** Now 1.25× mixed P50 on unsold shoulder nights in the weakest submarket |
| **P20 3–7 Jan +15/+14/+23/+21/+23%** (196/207/204/199/194 → **225/235/250/241/238**), min 3 → 2 on 5–7 Jan | Canary Wharf pull 0.0 to +0.1; P50 194/185/184/184/187 (yday 197/188/187/186/189); Δ STLY +0.2 to +8.0 | **Engine + user.** `reason` 4 Jan (no new edit): base 330, seasonality −23% → 253, demand −1% → 250, **OBA +0%** → 250, DSO −6% (13 Dec entry) → **235**. Yesterday 207 ÷ 0.94 = 220 = 250 × 0.88, so **OBA ≈ −12% → 0% (inference)** after the new 8–16 Jan stay lifted next-30 occupancy 47% → 67%. On **5–7 Jan** Reyhan (**23:51:13Z**) set min-stay-only overrides (min 2, no price), removing the −6% DSO: 1.136 × 1.064 ≈ +21%, matching 5 Jan 204 → 250. Booked 8–14 Jan rose +10–16% too (same OBA). 17 Dec −7% (306 → 286) happened although Reyhan's 23:50:58Z override removed the 15–17 Dec −5%; not decomposed | 3–7 Jan **£1,189** vs mixed P25 £794 / **P50 £934** / P75 £1,255; est. 2 BR P50 (×1.11) ≈ £1,037. **Over mixed P50 on 5 of 5; under P75 on 4 of 5 (5 Jan 250 = P75 250).** ≈ £152 over the est. matched P50. Yesterday it was ≈ £28 under the est. matched P50 on 3–5 Jan |
| **P04 4–13 Jan −5/−6% on every open night** (145→137 … 138→130; 31 Dec – 3 Jan booked also −5%) | Barking pull −0.6 to +0.1; P50 151–157 (yday 148–156, +£0–3); market occ 3.0–9.7% (Δ STLY −4.4 to +3.5); PriceLabs demand "Low Demand" | **Engine (OBA band), not user, not market.** No P04 January entry in the 14–16 Dec logs (only 20–23 Dec −2% min 2 at 23:51:48Z). `reason` 8 Jan: base 200, seasonality −11% → 179, demand **−8%** → 164, **OBA −15%** → 140, DSO −5% (pre-14 Dec entry) → **133**. Yesterday 140 ÷ 0.95 = 147 = 164 × 0.90, so **OBA ≈ −10% → −15% (inference)**: 4–13 Jan sit in the 16–30-day band, and P04's occupancy in that band is near zero | 4–13 Jan **£1,334** vs mixed P25 £1,240 / **P50 £1,529** / P75 £1,930; est. 2 BR P50 (×1.01) ≈ £1,544. **Under P50 on 10 of 10 (−£195; ≈ −£210 vs est. matched); over P25 on 10 of 10** (closest 7 Jan 130 vs 123). Floor `pl_min` 90 is not binding |
| **13 EW 3–14 Jan to £165–167** (5/8/9 Jan 174/179/175 → **165/167/165**; 11 of 12 nights now at the £165 floor) | N1 pull −0.4 to +1.3; P50 163–179 (unch. ±1); N1 occ 24.6–34.8% (Δ STLY −7.7 to +1.4) | **Engine (OBA band) + the user floor.** No 13 EW entry in the 15–16 Dec logs. 13 EW was **not** refreshed overnight: `last_refreshed_at` **15 Dec 07:46:36Z** (the daytime refresh). `reason` 8 Jan: base 295, seasonality −26% → 219, demand −3% → 213, **OBA −20%** → 170, DSO −2% → **167**. Yesterday's `reason` for the same night had **OBA −15%** (→ 179). Next-30 occupancy 33% → 30% moved it into the ≤20% row of the 16–30-day band (−20%). On the other nights the result falls below 165 and the **user-set floor `pl_min` 165** binds | 3–14 Jan **£1,982** vs N1 mixed P25 £1,630 / **P50 £2,043** / P75 £2,516. **Under mixed P50 on 9 of 12, at it on 1 (10 Jan), over on 2 (11–12 Jan); over P25 on 12 of 12.** Est. 1 BR P50 (×0.87) ≈ £148/n, so 13 EW is still ≈ £17/n over the 1 BR estimate. 19 EW is also at £165–169 on 3–14 Jan |
| **Scott Ellis 17–20 Dec −7/−6/−6/−7%** (411/426/481/418 → **382/402/452/387**) | NW8 pull 0.0 to +1.7; P50 353/387/398/390 (yday 353/387/402/392); Δ STLY +3.1/+3.6/+7.8/0.0 | **Engine.** No Scott Ellis entry on 15–16 Dec; last refresh **15 Dec 07:46:36Z**; these nights are in the 0–15-day OBA band. Not decomposed (`reason` not pulled for 17–20 Dec) | 17–20 Dec **£1,623** vs mixed P25 £1,172 / **P50 £1,528** / P75 £1,981; est. 3 BR P50 (×0.94) ≈ £1,436. **Over mixed P50 on 3 of 4 (20 Dec 387 vs 390 under); under P75 on 4 of 4** |
| **Scott Ellis 30 Dec 734 → 633 (−14%)**; 29 Dec 701 → 654 (−7%) | NW8 pull +0.5 / +0.8; P50 484 / 491 (yday 486 / 491); Δ STLY −5.8 / −4.5 | **Engine (OBA, 0–15-day band).** `reason` 30 Dec: base 450, seasonality −7% → 419, demand **+50%** → 629, **OBA −4%** → 602, DSO +5% (Reyhan 14 Dec) → **633**. Yesterday 734 ÷ 1.05 = 699 = 629 × 1.11, so **OBA ≈ +11% → −4% (inference)**. No user entry | 29–31 Dec **£2,152** (yday £2,309) vs mixed P50 £1,452 / P75 £1,807 / P90 £2,410. **Over P75 on 3 of 3; over P90 on 31 Dec only** (865 vs 778). 30 Dec 633 sits between P75 611 and P90 795. Now 1.48× P50 (yday 1.59×) |

**Min 3 → 2 on 3–21 Jan is mostly user, not a lead-time rule.** The logs show Reyhan set min 2 on **P11 3–7 and 10–14 Jan** (−3% / −2%), **P13 3–7 and 10–14 Jan** (−2%, copied to 3090701 and Vrbo), **P12 10–14 and 17–21 Jan** (no price), **P20 5–7 and 28–30 Jan** (no price), all 23:50–23:54Z on 15 Dec. P11 8–9 Jan stay at min 3 (8 Jan 170 → 161 has no edit: engine).

**The 15 Dec 07:45–07:46Z refresh of P05, Scott Ellis and 13 EW has no user-log entry** (15–16 Dec logs contain none for those three). It came 30–40 minutes after yesterday's `reason=true` calls on P05 4 Jan, Scott Ellis 29 Dec and 13 EW 8 Jan. **Whether a `reason` call triggers a re-price is NOT CHECKED.** Today `reason` was called on P12, P20, P04, 13 EW and Scott Ellis (07:12–07:15Z). If any of them shows a daytime `last_date_pushed` tomorrow, that supports it.

## 3. Existing units

### 3a. New stays vs market
| Stay | Paid | Market on those nights (mixed, per night) | Read |
|---|---|---|---|
| **P12 Booking.com 20–28 Dec, 8 n** (numbers only) | £1,498.33 room, **£187.29/n**; 0.788× PriceLabs at booking (£1,902) | P25 **£180.8** / P50 **£222.0** / P75 £280.1; est. 2 BR P50 (×0.90) ≈ £199.8. Mile End occ 34.5–43.9%, **Δ STLY −12 to −27 on 21–27 Dec** | **0.844× mixed P50 (−£34.7/n, −£278 total); +£6.5/n over P25; ≈ −£12.5/n vs the est. 2 BR P50.** After the policy 15% weekly discount, mixed P50 × 0.85 = £188.7, so the stay is **at the stay-discounted P50 (−£1.4/n)**. The weakest submarket vs STLY. Today's PriceLabs on those nights is £2,275 (OBA re-rated after the booking) |
| **P20 Airbnb 8–16 Jan, 8 n** | £1,139.84 room, **£142.48/n** (+£150 cleaning); 0.726× PriceLabs at booking (£1,571) | P25 **£154.4** / P50 **£187.0** / P75 £251.6; est. 2 BR P50 (×1.11) ≈ £207.6. Canary Wharf occ 13.4–17.2%, **Δ STLY +1.0 to +8.7**; includes EAG Expo 12–14 Jan | **0.762× mixed P50 (−£44.5/n, −£356 total); under P25 by £11.9/n; ≈ −£65.1/n vs est. 2 BR P50.** After the policy 15% weekly discount: mixed P50 × 0.85 = £159.0 → still **−£16.5/n (−£132)**; est. matched × 0.85 = £176.5 → −£34/n. Sold under market in a submarket that is firmer than STLY |

### 3b. P11 Camden darts (Round One to 19 Dec): 15 Dec went unsold; 16–18 Dec −£102 vs the Camden P50
- **Sold?** No confirmed P11 stay touches 15–18 Dec (`reservations.csv`); the 19–23 Dec Booking.com stay is confirmed. **15 Dec went unsold at £170** (`final_price`).
- **Cause of the small rise:** Reyhan 15 Dec **23:52:32Z** replaced the 14 Dec −4% with **−2%, min 2 on 15–18 Dec** (copied to Vrbo). It is a third step from the policy +5% darts override (`listing_facts.P11.darts_override_24oct`): +5% → −2% → −4% → −2%. **Confirm or revert to Corentin.** 23–25 Dec now carry +2% min 2 (23:52:40Z).
- **Market:** Camden 16–18 Dec pull +2.4 / +1.3 / +0.8; Δ STLY −7.2 / −7.8 / −2.6 (soft).

| Nights | Ours today (yday) | Mixed P25 / **P50** / P75; est. 2 BR (×1.05) | Read |
|---|---|---|---|
| Darts R1 16–18 Dec | **190** (`final_price`) / **200** / 233 = **£623** (177/194/226 = £597) | 568 / **725** / 905; ≈ 761 | **−£102 vs P50** (same nights yday −£134: 597 vs 731). Under P50 on 3 of 3; over P25 on 3 of 3 |
| 23–25 Dec | 233 / 225 / 233 (220/215/238) | P50 270 / 277 / 286 | under P50 on 3 of 3 |
| 3 Jan (final) | 144 (146) | 168 / **210** / 267 | **under P25 (−£24)** |

### 3c. Forecast check and new forecasts (estimates)
**Yesterday's forecasts vs today's prices:**

| Night / ref | Forecast | Actual today | Hit? (why) |
|---|---|---|---|
| 30 Dec Scott Ellis | ≈ £674 | **633** | no (−£41, −6.1%): OBA landed at −4%, not the +1% assumed |
| 30 Dec 19 EW | ≈ £336 | 325 | no (−£11) |
| 14 Jan P11 | ≈ 162 | 157 | no (−£5; Reyhan's new −2% explains ≈ £3) |
| 14 Jan P04 | ≈ 147 | 140 | no (−£7; OBA band deepened −10% → −15%) |
| 14 Jan 13 EW | ≈ 166 | **165** | **yes** (floor) |
| 14 Jan 19 EW | £165 | **165** | **yes** (floor) |
| 14 Jan P20 | ≈ 197 | 229 (now Booked) | no (+£32; OBA re-rated after the new stay) |
| 14 Jan P13 3064856 / 3090701 | ≈ 164 / 167 | 169 / 170 | no (+£5 / +£3 despite Reyhan's new −2%) |
| 14 Jan P12 | ≈ 213 | **213** | **yes** |

**14 Jan: 3 of 7 within £1 (yesterday's 13 Jan check: 2 of 7). 30 Dec: 0 of 2.** The misses are OBA re-ratings triggered by new bookings (P20 up) or by falling own-occupancy (P04 down), which the step method cannot foresee.

**31 Dec (estimate).** Scott Ellis 865 (min 3; DSO +25%) and 19 EW 329 (min 4) are open. Market NW8 / N1: P50 477 / 222, P75 580 / 292, P90 778 / 361.
- **Scott Ellis ≈ £750–800 (estimate):** 865 × 0.865 (the 30 Dec step) to 865 × 0.92 (yesterday's 29 Dec step). Still over P75; around P90.
- **19 EW ≈ £336 (estimate):** 329 × 1.022 (its own 30 Dec step today). Over N1 P75, under P90. 19 EW's OBA table is NOT CHECKED.

**15 Jan (estimate)** = today's 15 Jan price × the 14 Jan engine step (Reyhan's −2% removed from the step where it applied).

| Ref | 15 Jan → est. | 15 Jan P25 / **P50** / P75 | Read |
|---|---|---|---|
| P11 (×0.995) | 179 → ≈ 178 | 168 / **195** / 252 | ≈ £17 under P50 |
| P04 (×1.00) | 143 → ≈ 143 | 123 / **161** / 202 | ≈ £18 under P50 |
| 13 EW (×0.976) | 184 → ≈ 180 | 139 / **172** / 211 | ≈ £8 over P50 |
| 19 EW (×0.954) | 185 → ≈ 176 | as 13 EW | ≈ £4 over P50 |
| P13 3064856 / 3090701 (×0.997 / ×1.064) | 178 / 168 → ≈ 177 / 179 | 163 / **208** / 253 | both ≈ £29–31 under P50 |
| P12 (numbers only, ×1.054) | 211 → ≈ 222 | 155 / **191** / 242 | ≈ £31 over P50 |
| P20 / P05 | Booked (217 / 432) | – | – |

### 3d. Other positions (short)
- **P05 4–11 Jan** 424/416/418/415/439/445/429/423 (−1% overnight) vs mixed P50 328–347 / P75 453–474: between est. 4 BR P50 and mixed P75 on 8 of 8 (unchanged read).
- **P04 20–23 Dec** 171/173/172/173 (Reyhan −2% min 2, replacing −5%) vs P50 162/167/171/173: **at or over P50 on 4 of 4**. Barking 20 Dec Δ STLY +7.0.
- **P06 (numbers only):** Reyhan 23:54Z set 16 Dec +10% min 1, 24 Dec +5% min 3, 25–26 Dec +10% min 2. 24–26 Dec 366/389/410 vs P50 453/469/478: **still under P50 on 3 of 3.**
- **13 EW 24–28 Dec** 222/222/237/259/280 vs N1 P50 197–213: over P50 on 5 of 5; 28 Dec 280 (+7%) is over P75 279.

### 3e. User edits, 15 Dec (`get_user_logs`, all Reyhan; 36 entries incl. Vrbo / twin copies)
Three different IP addresses appear on the one login (one at 13:27Z; two alternating within the 23:49–23:54Z batch). Addresses are not reproduced.

| Time (Z) | Listing | Edit |
|---|---|---|
| 13:27:02–13:27:44 | P12 (+Vrbo) | 24 Dec +10% min 3; 25 Dec +10% min 3; 21–23 Dec +5% min 3; 26–27 Dec +5% min 2 (explains the 13:32Z Vrbo push). The 20–28 Dec Booking.com stay was booked the same day; the order is NOT CHECKED |
| 23:49:09 | 19 EW | 15–17 Dec −2% min 3 (replaces −4%) |
| 23:50:58 / 23:51:13 / 23:51:26 | P20 | min-stay-only (min 2, no price): 15–17 Dec; **5–7 Jan**; 28–30 Jan |
| 23:51:48 | P04 | 20–23 Dec −2% min 2 (replaces −5%) |
| 23:52:32 / :40 / :54 / :59 | P11 (+Vrbo) | **15–18 Dec −2% min 2**; 23–25 Dec +2% min 2; 3–7 Jan −3% min 2; 10–14 Jan −2% min 2 |
| 23:53:14 / 23:53:18 | P13 3064856 (+3090701, +Vrbo) | 3–7 Jan −2% min 2; 10–14 Jan −2% min 2 |
| 23:53:47 / :56 / 23:54:02 | P12 (+Vrbo) | min-stay-only (min 2): **16–19 Dec**; 10–14 Jan; 17–21 Jan |
| 23:54:36 / :45 / :51 | P06 | 16 Dec +10% min 1; 24 Dec +5% min 3; 25–26 Dec +10% min 2 |

**No entry covers P04 January, 13 EW, Scott Ellis or P05.** Their moves are the engine (§2).

## 4. Demand calendar, next 90 days (16 Dec – 16 Mar)
**Re-checked today, 16 Dec 2026, about 07:16–07:20Z**, by WebSearch restricted to official domains (search summaries, not page reads). **WebFetch failed to resolve `help.arsenal.com`, `www.excel.london` and `www.theo2.co.uk`** (and yesterday `www.pdc.tv`); they must be allowed in the session's network settings. No source stated an attendance figure.

| Event | Dates | Sources (checked 16 Dec) |
|---|---|---|
| **The O2 arena** | The Darkness **Wed 16 Dec** (doors 18:30); **Greg Davies Thu 17 Dec** (doors 18:30); Kasabian Fri 18 Dec; **Amr Diab Sun 20 Dec** (doors 18:00); Disney On Ice **24 Dec – 3 Jan** (performances 24, 26–31 Dec, 2–3 Jan; none 25 Dec / 1 Jan). Culture Club Sat 19 Dec appears again in one summary (not counted) | [arena](https://www.theo2.co.uk/events/venue/the-o2-arena), [Darkness](https://www.theo2.co.uk/events/detail/the-darkness-2026), [Greg Davies](https://www.theo2.co.uk/events/detail/greg-davies), [Kasabian](https://www.theo2.co.uk/events/detail/kasabian-2026), [Amr Diab](https://www.theo2.co.uk/events/detail/amr-diab), [Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic), [calendar](https://www.theo2.co.uk/events/calendar) |
| O2 conflicts | **Greg Davies 16 vs 17 Dec and Amr Diab 19 vs 20 Dec: unchanged.** Event pages say 17 / 20 Dec; one venue snapshot shows 16 / 19 Dec. Event-page dates are used | as above |
| **World Darts Championship, Alexandra Palace** | R1 to Sat 19 Dec; **R2 Sun 20 – Wed 23 Dec** (12:30 / 19:00); R3 27–29 Dec; **QF Fri 1 Jan** (12:30 / 19:00, now re-confirmed); SF Sat 2 Jan 19:30; **final Sun 3 Jan 20:00** | [PDC session times](https://www.pdc.tv/wcfaq/session-times), [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [Ally Pally event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/) |
| **NYE fireworks** | Thu 31 Dec, entry 20:00–22:30; Ticketmaster only; final release | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026?ac-268706=268679) |
| **Arsenal, Emirates** | **v Man Utd: CONFLICT RESOLVED → Sun 20 Dec 16:30.** The residents page now says "Previously Saturday 19 December"; ticket and hospitality pages agree. Ipswich Sat 2 Jan 15:00; Brentford Tue 5 Jan 19:30; Newcastle Sat 23 Jan (KO 15:00 vs 17:30 still conflicting); Sabah (UCL) Wed 27 Jan 20:00 (re-checked) | [residents](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents), [ticket info](https://www.arsenal.com/ticket-information/ticket-information-arsenal-v-manchester-united-a2BJe2M3BAle), [hospitality](https://hospitality.arsenal.com/upcoming-events/manchester-united), [festive](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl), [Sabah](https://hospitality.arsenal.com/upcoming-events/sabah) |
| **London International Horse Show, ExCeL** | Thu 17 – Mon 21 Dec (FEI schedule 16–21 Dec incl. declarations) | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [FEI schedule](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) |
| **ExCeL** | EAG Expo 12–14 Jan; Source Fashion 19–21 Jan; MegaCon 23–24 Jan; Genomics 27–28 Jan; **Cisco Live 8–12 Feb** (ExCeL announcement and Cisco agree; ExCeL opening times list **Sun 7 Feb 12:00–18:30** as an opening day, so the 7 Feb conflict is now an "early opening", not a core day); motor shows 26–28 Feb; 100% Optical 27 Feb – 1 Mar; **new in today's summary:** Event Production Show / Confex 3–5 Mar, Baby Show 5–7 Mar, Tech Show London 10–11 Mar, Photography & Video Show 13–16 Mar, London Book Fair 16–18 Mar | [what's on](https://www.excel.london/whats-on), [EAG](https://www.excel.london/whats-on/eag-expo-2026), [Cisco (ExCeL)](https://www.excel.london/news/cisco-live-returns-to-excel-london), [Cisco (Cisco)](https://www.ciscolive.com/emea.html), [motor shows](https://www.excel.london/visitor/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027), [Confex](https://www.excel.london/visitor/whats-on/international-confex-2027), [Book Fair](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel) |
| **Six Nations, Allianz Stadium Twickenham** | England v France **Sun 14 Feb 15:10**; England v Italy **Sat 20 Feb 16:40**; **new to the window: England v Scotland Sat 13 Mar 16:40** | [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000347582-information-for-clubs-for-guinness-men-s-six-nations-2027), [Six Nations](https://www.sixnationsrugby.com/en/news/1215782/everything-you-need-to-know-about-the-2027-guinness-mens-six-nations), [Eng v Italy](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up) |
| London Art Fair, BDC N1 | Preview Tue 19 Jan; public 20–24 Jan (BDC lists 19–24 Jan) | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [opening hours](https://www.londonartfair.co.uk/opening-hours/) |
| UNVERIFIED (not counted) | Culture Club O2 19 Dec; Winter Wonderland; West Ham; Arsenal Women | – |

**VENUES** (`seeker-estates/build/properties.py`, md5 `f739399a…`, unchanged): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06; Emirates → P08. P20, P12, Scott Ellis and Eagle Wharf are mapped by proximity.

| Nights | Event | Venue | Open properties | Effect (Δ STLY) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| **16 Dec (tonight)** | Darts R1; **The Darkness** | Ally Pally / O2 | P11; P20 (proximity) | P11 −7.2; P20 −10.7 (soft) | **P11 190 vs 230.8; P20 236 vs 283.1** (`final_price`) | **no (−£40.8 / −£47.1)** |
| 17–18 Dec | Darts R1; Greg Davies 17, Kasabian 18; Horse Show from 17 | Ally Pally / O2 / ExCeL | P11; P20 | P11 −7.8 / −2.6; P20 −15.8 / −7.3 | **P11 200 / 233 vs 230.8**; P20 286 / 313 vs 283.1 | **P11 17 no (−£30.8)**; 18 yes; P20 yes (+£2.9 / +£29.9) |
| 19 Dec | Darts R1 (Culture Club unverified) | Ally Pally | P11 booked; Scott Ellis | – | – | not tested |
| **20 Dec** | **Arsenal v Man Utd 16:30 (now verified)**; Amr Diab; Darts R2; Horse Show | Emirates / O2 / Ally Pally / ExCeL | 13 EW, 19 EW (proximity); P04 | N1 +2.7; Barking +7.0 | **13 EW 190 vs 204.5; 19 EW 205 vs 218.2**; P04 171: no fortnight | **EW no (−£14.5 / −£13.2)**; P04 not testable (over P50 162) |
| 21–23 Dec | Horse Show to 21; Darts R2 to 23 | ExCeL / Ally Pally | P04; P11 23 | Barking +2.0 / +0.2 / +3.3; Camden −2.5 | P04 173/172/173 (over/at P50); **P11 23 Dec 233 vs 230.8** | P11 23 Dec **yes now (+£2.2; yday −£0.6)** |
| 24–25 Dec | Christmas; Disney On Ice 24 | O2 | P11; 13 EW; P06 | Camden −4.4 / −15.0 | P11 225 / 233 vs 230.8 | 24 Dec no (−£5.8; no darts that night); 25 yes |
| 26 Dec | Disney On Ice | O2 | P20; 13 EW; P06 | P20 −5.0 | P20 516 vs 283.1; 13 EW 237 vs 190.2; P06 410 vs 374.1 | yes |
| 27 Dec – 2 Jan | Darts R3–SF; **NYE**; Disney On Ice | Ally Pally / central / O2 | 13 EW 27–28; 19 EW 30 Dec – 2 Jan; Scott Ellis 29 Dec – 2 Jan | N1 −8.6 / 0.0 (27–28); NW8 −5.8 to +10.0 | 13 EW 259 / 280 vs 190.2; 19 EW 30–31 £654 vs N1 P75 £592 / P90 £717; Scott Ellis 29–31 £2,152 vs P90 £2,410 | yes |
| 3 Jan | Darts final; Disney On Ice last day | Ally Pally / O2 | P11 | +0.3 | **144 vs 154.7** | **no (−£10.7)** |
| 5 Jan | Arsenal v Brentford | Emirates | 13 EW, 19 EW | −5.7 | 165 vs 165.2; 169 vs 166.1 | 13 EW no (−£0.2, at floor); 19 EW yes |
| 12–14 Jan | EAG Expo | ExCeL | P04 (P20 now Booked) | Barking −2.9 / +0.5 / +7.7 | P04 135 / 137 / 140 vs 136.8 | 12 Jan no (−£1.8); 13–14 yes |
| 19–24 Jan | London Art Fair; Arsenal v Newcastle 23 | BDC N1 / Emirates | 13 EW, 19 EW | −8.8 to −3.4 (soft) | 173–192 vs 179.1 | yes, except 24 Jan (−£6.1 / −£5.1) |
| 23–24 Jan | MegaCon | ExCeL | P20, P04 | P20 +4.9 / +3.3; Barking +2.4 / +2.9 | P20 231 / 214 vs 219.4; P04 145 / 140 vs 140.6 | 23 yes; **24 no (−£5.4 / −£0.6)** |
| 27 Jan | Arsenal v Sabah; Genomics | Emirates / ExCeL | 13 EW | +3.5 | 190 vs 182.9 | yes |
| **8–12 Feb** (7 Feb early opening) | **Cisco Live** | ExCeL | P20, P04 | P20 +5.2 / +3.1 / +2.4 / +1.5 / −0.3; Barking +6.8 / +6.7 / +5.7 / −1.2 / −3.3 | **P20 242 / 221 / 223 / 224 / 242 vs 242.8**; **P04 154 / 153 / 152 / 151 / 161 vs 160.9** | **P20 no on 5 of 5 (−£62.0; yday −£69.5); P04 no on 4 of 5 (−£33.6; yday −£40.5)** |
| 14 Feb | Valentine's / England v France 15:10 | – / Twickenham | P05; P13 | P05 +1.5; SB −2.7 | P05 448 vs 457.1; P13 219 vs 198.5 | P05 no (−£9.1); P13 yes |
| 20 Feb | England v Italy | Twickenham | P13 | +4.4 | 222 vs 214.8 (`final_price`) | yes |
| 24–28 Feb | NoVacancy 24–25; motor shows 26–28; 100% Optical from 27 | ExCeL | P20, P04 | P20 +3.1 to −3.5; Barking −2.4 to +4.4 | P20 243/240/247/249/228 vs 251.0; P04 173/184/188/190/179 vs 184.6 (`final_price`) | P20 no on 5 (−£48.0); P04 no on 24, 25, 28 (−£17.8) |
| 3–5 Mar (search summary) | Event Production Show / Confex | ExCeL | P20, P04 | market occ 3–7% (far out) | P20 236/243/248 vs 251.5; P04 184/186/188 vs 185.6 (`final_price`) | P20 no (−£27.5); P04 3 Mar no (−£1.6) |
| 13 Mar | **England v Scotland 16:40 (new)** | Twickenham | P13 | +7.2 | 242 vs 238.1 (`final_price`) | yes (+£3.9) |

## 5. Missed compression (same method and 17 Nov event set; nights 17 Dec – 17 Jan)
`analyse16.py` (cut-off 17 Dec); `cmp16.py` compares `m15/out15.txt` with `m16/out16.txt`. All nights bookable (`available=True`).

| Ref | Night | Event | Ours 16 Dec (15 Dec) | Fortnight (15 Dec) | Gap £ (15 Dec) |
|---|---|---|---|---|---|
| **P11** | **17 Dec** | Darts R1 | 200 (194) | 231.2 (220.6) | **31.2** (26.6) |
| P11 | 24 Dec | "Darts" block 23–25 Dec (no play on 24 Dec) | 225 (215) | 231.2 (220.6) | 6.2 (5.6) |
| P11 | 3 Jan | Darts final | 144 (146) | 154.7 (159.4) | 10.7 (13.4) |
| | | **Total, same event set** | | | **3 nights / £48.1** (15 Dec **6 / £137.2**) |
| | | Verified venue-event nights only (excl. P11 24 Dec) | | | **2 / £41.9** (15 Dec 5 / £131.6) |

**Change vs yesterday: −£89.1 headline (−£89.7 venue-event only). Mostly window roll, not improvement.**
- **Left the window (now tonight): P11 16 Dec (£43.6) and P20 16 Dec (£47.4).** Both are still unsold tonight on today's fortnights: **P11 190 vs 230.8 = £40.8; P20 236 vs 283.1 = £47.1** (`final_price`).
- **Became priced: P11 23 Dec** (£0.6 → −£2.2) after Reyhan's +2% (23:52:40Z) and the engine (220 → 233).
- **Like-for-like (the 3 nights in both): £45.6 → £48.1 (+£2.5).** Price effect **−£14** (P11 17 Dec +6, 24 Dec +10, 3 Jan −2), fortnight effect **+£16.5** (P11's neighbour nights rose with Reyhan's −4% → −2% and the engine).
- **Including tonight on the same basis: 5 nights / £136.4** (yday 7 / £187.8).

**Not counted** (outside the 17 Nov set; all verified events unless marked):
- **Tonight P11 16 Dec £40.8; P20 16 Dec (The Darkness) £47.1.**
- **Arsenal v Man Utd 20 Dec (date now verified): 13 EW £14.5, 19 EW £13.2** (EW is proximity-mapped; Emirates → P08 in VENUES).
- **Cisco Live 8–12 Feb: P20 £62.0 (5 nights), P04 £33.6 (4 nights).**
- MegaCon 24 Jan: P20 £5.4, P04 £0.6. EAG 12 Jan: P04 £1.8 (P20 12–14 Jan now Booked). Art Fair 24 Jan: 13 EW £6.1, 19 EW £5.1. Arsenal v Brentford 5 Jan: 13 EW £0.2 (floor).
- P05 14 Feb £9.1. ExCeL 24–28 Feb: P20 £48.0, P04 £17.8 (`final_price`). ExCeL 3–5 Mar (search summary): P20 £27.5, P04 £1.6 (`final_price`).

**Larger under-market items outside the headline:**
- **P20 8–16 Jan stay sold at £142.48/n: −£356 vs mixed P50, under P25** (§3a).
- P04 4–13 Jan −£195 vs P50 (engine OBA −15%; market 3–10% occupied).
- P11 darts 16–18 Dec −£102 vs P50.
- P13 15 Jan ≈ £29–31 under P50 (estimate); P06 24–26 Dec under P50 (numbers only).

**Priced above the market:**
- P12 17–19 Dec over P75 on 2 of 3 (numbers only).
- P20 3–7 Jan over mixed P50 on 5 of 5.
- Scott Ellis 29–31 Dec 1.48× P50; over P90 on 31 Dec only.
- 13 EW 24–28 Dec over P50 on 5 of 5. P20 26 Dec 516 vs fortnight 283.1 and P75 314.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived list prices). Daily percentiles mix bedroom counts, so all "est. matched" figures are estimates (factors from 10 Dec). P03 3 BR n = 28; N1 2 BR n = 47. No Market Dashboard or Competitor Listings pulled. Not pulled: 3593001 (same compset as 3593000), 3090701 (same as 3064856), P14, P09, P02/P07/P08/P10, P15–P19.
2. **Causes:** `reason` pulled only for P12 18 Dec, P20 4 Jan, P04 8 Jan, 13 EW 8 Jan, Scott Ellis 30 Dec. Yesterday's OBA values for those nights (≈ −11%, −12%, −10%, +11%) are back-calculated (inference); 13 EW's −15% is from yesterday's actual `reason`. OBA band tables read for 13 EW only (14 Dec). Not decomposed: P20 17 Dec −7%, Scott Ellis 17–20 Dec, P11 8 Jan −5%.
3. **Refresh trigger:** the 15 Dec 07:45–07:46Z refresh of P05 / Scott Ellis / 13 EW has no user-log entry; whether `reason=true` calls trigger re-pricing is NOT CHECKED (today's `reason` calls: P12, P20, P04, 13 EW, Scott Ellis, 07:12–07:15Z).
4. **Forecasts** for 31 Dec and 15 Jan are estimates; the step method hit 3 of 7 on 14 Jan and 0 of 2 on 30 Dec because OBA re-rates with new bookings.
5. **Stays:** which Booking.com plan / promotions explain P12's 0.788× and which Airbnb layers explain P20's 0.726× is NOT CHECKED (extranet / WAF); the order of Reyhan's 13:27Z P12 edits vs the P12 booking time is NOT CHECKED.
6. **Events:** domain-restricted search summaries only; `help.arsenal.com`, `www.excel.london`, `www.theo2.co.uk` (and `www.pdc.tv`) do not resolve for WebFetch. Open conflicts: Greg Davies 16 vs 17 Dec and Amr Diab 19 vs 20 Dec (one venue snapshot); Arsenal v Newcastle KO 15:00 vs 17:30; Art Fair public opening 19 vs 20 Jan. **Resolved today:** Arsenal v Man Utd = Sun 20 Dec 16:30; Cisco Live core 8–12 Feb (7 Feb listed as an opening day). March ExCeL dates are from one search summary. No attendance figures.
7. **Confirm-or-revert items (to Corentin), not market findings:** P11 15–18 Dec now −2% (third change from the policy +5% darts override); P12 still being priced after handback (15 Dec 13:27Z and 23:53Z edits); January −2% / −3% DSOs with min 2 on P11 and P13, which are already under P50; P06 edits (numbers only).
