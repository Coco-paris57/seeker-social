# Market & demand calendar: run D = 2026-12-14 (window 14 Dec 2026 – 13 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07, P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. P03 (intentional block, `available=False`), P06 (policy block, but selling) and P12 (policy handback after 13 Dec, but still open and being repriced) are **numbers only**. No opportunity is counted for them.
- **PriceLabs calls today.** All read-only, strictly one per message, 07:06–07:20Z. No write, sync or refresh tool was used.
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3064856 (P13), 3064196 (P11), 3588993 (Scott Ellis), 3593000 (N1), 3562176 (P04), 3547481 (P20), 3166592 (P05), 2699998 (P12), 3288517 (P06), 3320302 (P01) and P03 (channex). Each returned the right listing_id, `all_operations_ok=true`, source NL and 540 stay dates. Saved as `scratchpad/m14/neigh_<id>.json`.
  - `get_user_logs` (listing, 13–14 Dec): **49 entries, all Reyhan**. 14 are the 13 Dec 01:31–01:44Z edits already reported. **35 are new, 13 Dec 16:30:10–16:37:09Z** (§3f).
  - `get_listing_prices reason=true`: 3090701 on 3 Jan; 3064856 on 22 Dec; Scott Ellis 31 Dec – 2 Jan; P03 28 Dec; P11 15 Dec.
  - `get_customizations` for 3090701 (booking_factor, OBA, last-minute; `toggled_on=false`).
- **`market.csv`:** `data/snapshots/2026-12-14/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 13 Dec (first 257 lines md5 = 13 Dec file, `52cdb2e6…`) and appended **12 rows** (the same compsets as yesterday) → **269 lines** (`scratchpad/m14/wmarket14.py`).
- **Prices:** `prices.csv` 14 Dec, column `pricelabs_price`, covers **15 Dec – 12 Feb**. It does not include 14 Dec, which is tonight. For 14 Dec I use PriceLabs `final_price` from neighbourhood data (labelled). "yday" means the 13 Dec `prices.csv`.
- **No overnight refresh on any open listing.** The last refreshes were 13 Dec 15:52Z (P03) and 16:30–16:37Z (all others), each straight after Reyhan's edits. So every move since yesterday comes from that afternoon wave.
- **Occ Δ** = `market_occupancy` − `market_occupancy_stly` (points). **[pull]** = occupancy change vs the 13 Dec pull. Est. matched factors (`fac10.py`, 14 Dec – 3 Jan) barely changed: P13 0.85, P11 1.05, P05 1.13, P20 1.10, SEG 0.93, N1 1 BR 0.88, P04 1.02, P12 0.91. **These are estimates.**
- **Fortnight method unchanged** (`analyse14.py` = `analyse13.py` with the cut-off moved to 15 Dec, the first date in today's `prices.csv`; `cmp14.py`; `gen.py` → `gen14.txt`). Output: `scratchpad/m14/out14.txt`.

## 1. Submarket table
Prices are P25 / **P50 / P75** (n) from the 14 Dec `market.csv` rows (PriceLabs Nearby Listings `summary_table`, bedroom-matched). Market occupancy is `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 14 Dec). Our occupancy is `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (13 Dec) | P25 / **P50 / P75** £ (n) | P50 13 Dec | Our occ 30/60 (13 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 45 / 32% (46 / 33) | 140 / **173 / 210** (188) | 173 | 13 EW 37 / 18% (unch.); 19 EW 30 / 15% (33 / 17) |
| Camden | P11 | 2 | 40 / 29% (42 / 29) | 234 / **295 / 328** (175) | 295 | 43 / 22% (unch.) |
| Shepherd's Bush | P13 | 2 | 39 / 26% (40 / 27) | 186 / **217 / 261** (112) | 217 | **63 / 32% (40 / 20)**: new 15–22 Dec stay |
| St John's Wood | P05 | 4 | 45 / 32% (46 / 33) | 446 / **568 / 682** (94) | 568 | 60 / 60% (unch.) |
| NW8 | 3588993 Scott Ellis | 3 | 41 / 27% (42 / 27) | 313 / **375 / 480** (145) | 376 | 70 / 55% (70 / 57) |
| Barking | P04 | 2 | 24 / 16% (25 / 16) | 143 / **172 / 213** (91) | 172 | 50 / 25% (unch.) |
| Canary Wharf | P20 | 2 | 33 / 22% (34 / 23) | 210 / **250 / 314** (149) | 251 | 50 / 37% (unch.) |
| Canary Wharf (handback) | P01 | 2 | 34 / 22% (35 / 23) | 214 / **263 / 320** (145) | 262 | 100%* |
| Mile End (numbers only) | P12 | 2 | 36 / 25% (37 / 26) | 161 / **204 / 244** (119) | 204 | 37 / 18% (unch.) |
| Marylebone (numbers only) | P06 | 2 | 41 / 30% (43 / 30) | 325 / **422 / 527** (217) | 417 | 77 / 88%* |
| Bayswater (numbers only) | P03 | 3 | 48 / 35% (50 / 36) | 358 / **462 / 530** (28) | 463 | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 36 / 26% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 43/30, 26/17, 45/32, 35/23, 31/20 | no row | – | 100%* |

\* Handback or block. P15–P19 are not in PriceLabs.

**Market overnight:** the bedroom P50s are flat (−£1 to +£1). The exceptions are P06 +£5 and N1 2 BR −£8 (n = 45). Market occupancy for the next 30 days fell 1–2 points everywhere, which is the window roll (the busy 13 Dec night left the window). **Nothing in the market explains any of tonight's ≥5% price moves** (§2, §3).

### Demand by submarket and period (14 Dec pull)
Each cell is mean market occupancy (mean Δ vs STLY), mean mixed P50, then [occupancy change vs the 13 Dec pull]. Script `q3.py`.

| Submarket (ref) | 14–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 55.9% (+3.2), £188 [+0.5] | 58.0% (−3.1), £211 [+0.4] | 25.2% (−1.7), £169 [+0.3] | 14.6% (**−7.3**), £174 [−0.2] | 10.9% (−6.5), £190 [−0.1] |
| Camden (P11) | 45.2% (−2.9), £256 [+0.7] | 58.9% (−3.5), £329 [+0.4] | 20.6% (+3.1), £197 [+0.1] | 16.5% (+6.9), £222 [+0.2] | 16.3% (+12.7), £241 [0.0] |
| Shepherd's Bush (P13) | 51.2% (−1.4), £237 [**+1.4**] | **65.2% (+6.2)**, £292 [+0.6] | 16.1% (+0.5), £200 [+0.1] | 10.7% (+1.9), £209 [0.0] | 11.2% (+8.2), £215 [0.0] |
| St John's Wood 3–5 BR (P05) | 52.4% (−0.9), £466 [**+1.6**] | 65.8% (+0.3), £583 [+0.9] | 24.9% (**+6.5**), £341 [+0.4] | 17.2% (+5.6), £359 [+0.1] | 13.3% (+8.9), £386 [−0.1] |
| NW8 2–4 BR (Scott Ellis) | 47.9% (+2.5), £373 [+0.8] | 62.8% (+0.4), £462 [−0.2] | 19.8% (+4.8), £281 [−0.1] | 13.1% (+3.3), £291 [−0.2] | 9.4% (+5.9), £316 [0.0] |
| Barking (P04) | 32.9% (+4.1), £165 [−0.1] | 45.0% (**+7.4**), £177 [−0.4] | 8.2% (+1.6), £154 [−0.1] | 5.8% (+1.6), £160 [+0.1] | 3.5% (+1.9), £160 [0.0] |
| Canary Wharf (P20) | 40.9% (**−8.4**), £218 [+0.8] | 51.5% (+1.4), £244 [**+1.5**] | 16.0% (+4.1), £190 [+0.4] | 8.1% (+1.8), £205 [−0.3] | 4.5% (−2.6), £211 [−0.1] |
| Canary Wharf (P01 compset) | 42.0% (−8.8), £228 [+1.1] | 52.5% (+0.4), £256 [**+1.6**] | 15.9% (+3.8), £200 [+0.5] | 8.4% (+1.5), £216 [0.0] | 5.2% (−3.8), £219 [+0.6] |
| Mile End (P12) | 37.5% (**−10.0**), £216 [**+1.9**] | 44.4% (**−21.5**), £243 [**+3.4**] | 16.4% (−7.9), £185 [+0.8] | 11.5% (−1.1), £191 [0.0] | 8.3% (−0.2), £206 [0.0] |
| Marylebone (P06) | 50.5% (+0.7), £413 [−0.3] | 57.9% (−3.1), £485 [−0.8] | 20.4% (+2.1), £314 [0.0] | 12.9% (+2.4), £335 [+0.2] | 10.1% (+5.5), £357 [−0.5] |

**Change vs yesterday:** every submarket and period moved between **−0.8 and +3.4 points** against the 13 Dec pull. The market is unchanged in substance. The largest move is Mile End firming (+1.9 / +3.4) from a very weak base (Christmas–NYE still −21.5 vs STLY). Canary Wharf firmed +1.5 / +1.6 over Christmas–NYE, St John's Wood +1.6 in 14–24 Dec, and Shepherd's Bush +1.4. The pattern holds: Shepherd's Bush and Barking lead Christmas–NYE vs STLY, St John's Wood/NW8/Canary Wharf lead January, and Mile End is weakest.

## 2. Tonight's ≥5% moves: market or engine? (answer: user edits + engine; the market was flat)
**The 13 Dec 15:52–16:37Z push wave** is explained by `get_user_logs`. **Reyhan saved 35 DSO entries between 16:30:10 and 16:37:09Z.** Each listing's `last_refreshed_at` falls seconds after its own edits: P12 16:30, P11 16:31–32, P13 16:32–33, P05 16:33, P06 16:33–34, P20 16:34, P04 16:35, Scott Ellis 16:35–36, 13 EW 16:36, 19 EW 16:37. **P03's 15:52Z refresh has no log entry** (channex). What triggered it is NOT CHECKED.

| Move | Market on those nights (pull / P50 today vs yday) | Cause (evidence) | Where it sits now |
|---|---|---|---|
| **Scott Ellis 29–31 Dec** 900/867/939 → **818/773/843** (−9 / −11 / −10%) | NW8 pull −0.1 / +0.1 / +0.2; P50 487/483/476 vs 487/479/475 | **User edit:** Reyhan 16:35:48Z set 29–30 Dec **+10%** and 16:35:53Z set 31 Dec **+20%**, both min 4 (previously +20% / +30% from 11 Dec). That explains ×0.917 / ×0.923. The rest (−1 to −3%) is engine. `reason` 31 Dec: base 450, seasonality −6%, demand **+51%** → 639, OBA **+10%** → 703, DSO +20% → **843**. Yesterday 939 ÷ 1.3 = 722, so the engine part fell 2.6% (inference) | 29–31 Dec £2,434 (yday £2,706) vs mixed P50 £1,446 / P75 £1,798 / P90 £2,396. **Now over P90 on 1 of 3 (31 Dec; yesterday 3 of 3)**; 29 Dec £13 under P90, 30 Dec £18 under. Still 1.68× P50 |
| Scott Ellis 1 Jan 689 → 631 (−8%); 2 Jan 541 → 622 (+15%) | pull −0.1 / +0.3; P50 417 / 350 (yday 416 / 351) | **Engine.** No DSO on 1–2 Jan (log). `reason`: 1 Jan demand **+36%**, OBA +10% → 631; 2 Jan demand **+35%**, OBA +10% → 622. The demand factor was recalculated at the 16:36Z refresh (yesterday's factors were not pulled, so the before-values are inference) | 1 Jan +£119 over P75 (512); 2 Jan +£157 over P75 (465) |
| **19 EW 30–31 Dec** 341/370 → **313/341** (−8%) | N1 pull +0.7 / +1.0; P50 221/220 (unch.) | **User edit only:** Reyhan 16:37:05Z set 29–30 Dec **+10%** and 16:37:09Z set 31 Dec **+20%**, min 4 (were +20% / +30%). 1.1 / 1.2 = 0.917 and 1.2 / 1.3 = 0.923 match the observed ×0.918 / ×0.922 exactly | £654 vs N1 P50 £441 / P75 £589 / P90 £724. Over P75 on both nights, under P90 on both. 1.48× P50 |
| **P03 28 Dec** 524 → 470 (−10%) (numbers only; intentional block, `available=False`) | Bayswater P50 337 (335), occ 68.3 (68.6) | **Engine.** `reason` (refreshed 15:52Z): base 323, seasonality −2%, demand **+49%** → 470, OBA 0%, **no DSO**. There is no P03 user log entry | over mixed P75 (410) |
| P03 1 Jan −9%, 2 Jan +10%; 19 EW 11 Feb −14% | Bayswater 1–2 Jan P50 285 / 250 (284 / 252) | Not decomposed (`reason` not pulled). No user log for these dates, so engine is likely (inference) | – |

## 3. Existing units

### 3a. Shepherd's Bush / W12 (P13): where it sits now, and the new stay vs the market
**The +33 to +51% moves on 15 Dec – 2 Jan touch no sellable night.** On 15 Dec – 2 Jan **neither half has an open night**:
- 3090701 is Booked 15–21 Dec (new Airbnb stay) and 27 Dec – 2 Jan, and Blocked 22–26 Dec.
- 3064856 shows `available=False` on 15–21 Dec (twin booked), is Booked 22–26 Dec (Booking.com stay 22–27 Dec, booked 16 Nov, PriceLabs ADR £140.13) and Blocked 27 Dec – 2 Jan.

The moves are therefore display-only. `reason` 3064856 22 Dec: base 270, seasonality 0%, demand −3% → 261, **OBA +0%** (own occupancy next 30 now 63%), DSO −2% → 256.

**Open nights are 3–14 Jan only (12 per half).**

| Half | 3–14 Jan today (yday) | Mixed P25 / **P50** / P75 | est. 2 BR P50 (×0.85) | Under P50 | Under P25 |
|---|---|---|---|---|---|
| 3064856 | **£1,969** (£1,859, +5.9%) | 1,892 / **2,411** / 3,046 | 2,049 | 12 of 12 | **2** (10–11 Jan; yday 13) |
| 3090701 | **£2,024** (£1,909, +6.0%) | as above | 2,049 | 12 of 12 | **0** (yday 9) |

- 3–11 Jan only: 3064856 £1,463 (yday £1,348), twin £1,529 (£1,409), against P25 £1,419 and **P50 £1,808**. Both halves are now above the mixed P25 and within 1–4% of the estimated 2 BR P50.
- **Why January rose 8–10% (3090701):** `get_customizations` shows Booking Recency **still ON** ("default": gradual 5% (no bookings in 15 days) up to 15% (45 days), for the next 30 days). `reason` 3 Jan today: base 270, seasonality −14%, demand −7% → 215, **OBA −16%** → 180, **DSO −6%** → **169**. **There is no Booking Recency factor any more** (yesterday's 4 Jan `reason`: Booking Recency −9%). **So the rise is the recency discount dropping out because a booking was made on 13 Dec. Nobody switched the setting off.** That is evidence from the factor list, not a guess. The new −6% DSO (Reyhan 16:32:34Z, 3–7 Jan and 10–14 Jan, copied to the twin and Vrbo) replaced yesterday's −5%, a net ≈ −1%. Recency will re-apply if there is no booking for 15 days (from ≈ 28 Dec; inference from the setting text). Whether 3064856's January rise has the same cause is NOT CHECKED (its `reason` was not pulled).
- **Flag:** `get_listing_prices` 3090701 on 3 Jan returns `price` 169 but `user_price` / `last_price` **156**. Scott Ellis 31 Dec shows the same pattern (`price` 843, `user_price` 917) and so does P11 15 Dec (174 vs 178). Which figure is live on the channels is for the PriceLabs/channel agents. The Dispatcher reports Smoobu = PriceLabs `price` within £2.

**The new Airbnb stay on 3090701, 15–22 Dec (7 nights; corrected figures).** `reservations.csv` gives `total_gbp` £773.06, `cleaning_gbp` £150 and `commission_gbp` £143.08. `total_gbp` is the **room only**: Smoobu `basePrice` (`rm/snapshot.py` l.200). The commission is exactly 15.5% of room + cleaning (£923.06 × 0.155 = £143.07), and the same holds on 26 other recent Airbnb stays. So the **room is £773.06 = £110.44 per night** and the guest total is £923.06. The brief's "£89.01" wrongly subtracted cleaning. After the 15.5% host fee on the room, the room nets ≈ £93.32 per night (estimate, fee pro-rated).

| 15–21 Dec (7 nights) | Total £ | Per night £ | Stay room £110.44 vs it |
|---|---|---|---|
| W12 mixed P25 | 1,323 | 189.0 | **−42%** |
| W12 mixed **P50** | 1,630 | 232.9 | **−53%** |
| W12 mixed P75 | 2,087 | 298.1 | −63% |
| est. 2 BR P50 (×0.85) | 1,386 | 197.9 | −44% |
| est. 2 BR P25 (×0.85) | 1,125 | 160.7 | −31% |
| PriceLabs 3090701 yesterday (172/174/180/189/211/198/197) | 1,321 | 188.7 | **0.585×** |
| PL × 0.85 (weekly 15%) | 1,123 | 160.4 | 0.69× |
| PL × 0.85 × 0.90 (Airbnb last-minute −10% within 14 days, policy 21 Oct) | 1,011 | 144.4 | **0.765×**: a further 23.5% is unexplained by policy discounts |

- Market on those nights: occupancy 37.8–63.7%, Δ STLY **−23.0 / −15.9 / −11.8** on 15–17 Dec and +1.0 to +7.6 on 18–21 Dec. Pull +0.8 to +2.5. **The stay sold below the W12 P25 on every night**, including the 18–21 Dec nights where the market is above STLY. The market does not explain the price. The cause (special offer, hidden Airbnb rules, discount stack) belongs to t-p13-special-offer / a-airbnb-rules.

### 3b. P11 Camden darts (14–18 Dec, starts tonight): unsold; −£224 vs the Camden P50
- **Sold?** No. `reservations.csv` has no confirmed P11 stay touching 14–18 Dec. The 18–30 Dec booking is cancelled; the 19–23 Dec booking is confirmed.
- **Market:** Camden 14–18 Dec pull **+3.0 / +0.5 / +1.0 / +1.4 / +1.4** (firming); P50 −£1 to −£6; Δ STLY −7.1 to −1.6.
- **Ours:** 14 Dec **171** (`final_price`, neighbourhood; not in `prices.csv`), 15–18 Dec 174 / 180 / 194 / 227 = **£946** (yday £957, −£11).

| Nights | Ours | Mixed P25 / **P50** / P75; est. 2 BR (×1.05) | Read |
|---|---|---|---|
| Darts R1 14–18 Dec | **£946** | 920 / **1,170** / 1,475; ≈ 1,228 | **−£224 vs P50** (yday −£227). Under P50 on 5 of 5. Over P25 on 4 (14 Dec = P25 171) |
| 23–25 Dec | 220 / 214 / 236 | P50 272 / 279 / 289 | under P50 on 3 of 3 (23 Dec 224 → 220) |
| 3 Jan (final) | 153 (155) | 167 / **210** / 269 | under P25 (−£14) |

- **Cause of the −£4 on 15 and 16 Dec: Reyhan, 13 Dec 16:31:00Z, DSO −2% on 14–16 Dec, min 3** (copied to Vrbo). `reason` 15 Dec: base 286, seasonality −12%, demand −16% → 209, **OBA −15%** → 178, **DSO −2%** → 174. **There is no +5% darts override on the build any more.** Policy: `listing_facts.P11.darts_override_24oct` says "leave the darts override as it is (+5% set by Reyhan 23 Oct)". The 13 Dec −2% DSO replaces it on 14–16 Dec, so this goes to Corentin as **confirm or revert** (it is not a new proposal).
- 14–17 Dec average **£179.75** (yday £182.75) vs `price_changes` 21 Oct "average above £300/night". That remains a confirm-or-revert item.

### 3c. Forecasts (estimates): 29 Dec enters the 0–15-day band; 13–14 Jan cross the 30-day line
**Check on yesterday's forecasts.** No listing refreshed after 13 Dec 16:37Z, so none of the steps landed.
- 13 EW 28 Dec: **262** (forecast ≈ 263 no-step to 236). It matches the no-step case.
- 13 Jan: P12 202 (forecast ≈ 213), P11 159 (≈ 173), P04 138 (≈ 147), 13 EW 174 (≈ 188), P20 210 (≈ 212), P13 172 / 163 (≈ 162 / 167).
- **13 Jan and 14 Jan will both cross at the next refresh.**

**29 Dec.** The only open, bookable unit is **Scott Ellis at 818 (min 4)**. P05 has a 2,229 orphan night (min 1, numbers only) against P90 £984. Everything else is Booked/Blocked; P03 is unavailable at 546. Market NW8 29 Dec: 351 / **487** / 614 / 831, occupancy 68.9 (Δ −3.2).
- **Scott Ellis estimate: ≈ £818 if OBA stays +10%** (own occupancy next 30 is 70%). **≈ £744 if the 0–15-day band takes OBA to 0%** (818 ÷ 1.10). Either way it sits between P75 and P90. With min 4 and NYE, this will not land before a refresh.

**13–14 Jan.** Estimate = today's price × the 12 Jan step each listing showed on 13 Dec. Reyhan's new 10–14 Jan DSOs (−6% P04/P20/P13/P11, −4% 13 EW) are already in today's prices.

| Ref | 13 Jan → est. | 14 Jan → est. | 14 Jan market P25 / **P50** / P75 | Read (14 Jan) |
|---|---|---|---|---|
| P11 (×1.072) | 159 → ≈ 170 | 161 → ≈ 173 | 160 / **190** / 240 | ≈ £17 under P50 |
| P04 (×1.051) | 138 → ≈ 145 | 141 → ≈ 148 | 123 / **154** / 192 | ≈ at P50 (−£6); EAG Expo night |
| 13 EW (×1.058) | 174 → ≈ 184 | 172 → ≈ 182 | 131 / **168** / 207 | ≈ £14 over P50 |
| 19 EW (×1.058, assumed same as 13 EW) | 178 → ≈ 188 | 175 → ≈ 185 | as 13 EW | ≈ £17 over P50 |
| P20 (×0.995) | 210 → ≈ 209 | 208 → ≈ 207 | 153 / **189** / 250 | over P50; EAG Expo night |
| P13 3064856 / twin | 172 / 163 → ≈ flat | 173 / 164 → ≈ 164–175 | 158 / **201** / 251 | both stay under P50. Recency is now off, so no ×0.93 step is expected (inference) |
| P12 (numbers only, ×1.056) | 202 → ≈ 213 | 201 → ≈ 212 | 153 / **184** / 236 | over P50 |

### 3d. Other moves and positions (short)
- **13 EW 16 Dec still £400, min 1** (Reyhan's 13 Dec 01:44Z fixed price) vs N1 P50 182 / P90 275. It is the one open night between 15 Dec (Blocked) and 17–19 Dec (Booked).
- **P20 15–18 Dec** 260 / 244 / 302 / 313 (yday 258 / 244 / 307 / 318); −2% DSO on 14–16 Dec (01:32Z) unchanged. Canary Wharf Δ STLY −5.9 to −16.2 (soft).
- **P04 20–21 Dec** 168 / 167 → **163 / 162**. Reyhan 16:35:08Z set −3%, min 3. **22–23 Dec min 2 is still live** (169 / 171): the 01:35Z edit conflicts with policy P04 "never fewer than 3" → confirm or revert.
- **P12 (numbers only; policy handback after 13 Dec):** Reyhan 16:30Z set −4% on 15–17 Dec, plus a fixed-type override with min 3 on 21–23 Dec. The P12 nights after 13 Dec are being actively priced, against the policy handback. This goes to Corentin.
- **P06 (numbers only)** 24–26 Dec 380 / 405 / 410 vs P50 462 / 470 / 481: still under P50 on 3 of 3.
- **P11 January:** 29 open nights £4,873 (yday £4,891) vs P50 £5,654. Under P50 on 29 of 29. The new −6% DSOs on 3–7 and 10–14 Jan are Reyhan's (16:31Z).

### 3e. New user edits, 13 Dec 16:30–16:37Z (`get_user_logs`, all Reyhan; 35 entries incl. Vrbo/twin copies)
| Time (Z) | Listing | Edit |
|---|---|---|
| 16:30:10 / 16:30:21 | P12 | 15–17 Dec −4% min 3; 21–23 Dec fixed-type override, min 3 (no price in the log) |
| 16:31:00 – 16:31:44 | P11 | **14–16 Dec −2% min 3**; 23 Dec min 3 (no price); 3–7 Jan and 10–14 Jan −6% min 3 |
| 16:32:16 – 16:32:45 | P13 3064856 (+ 3090701 + Vrbo) | 13–16 Dec −5% min 3; 17–18 Dec min 2 (no price); 3–7 Jan and 10–14 Jan −6% min 3 |
| 16:33:15 | P05 | 4–7 Jan −4% min 3 |
| 16:33:40 / 16:33:54 | P06 | removed the 13 Dec DSO (min 4); 13 Dec +2% min 3 |
| 16:34:20 / 16:34:29 | P20 | 3–7 Jan and 10–14 Jan −6% min 3 |
| 16:34:59 – 16:35:27 | P04 | 13 Dec −3%; 20–21 Dec −3% min 3; 4–7 Jan and 10–14 Jan −6% min 3 |
| 16:35:48 / 16:35:53 | Scott Ellis | **29–30 Dec +10%, 31 Dec +20%, min 4** (from +20% / +30%) |
| 16:36:22 / 16:36:31 | 13 EW | 3–7 Jan and 10–14 Jan −4% min 3 |
| 16:36:58 – 16:37:09 | 19 EW | 14–17 Dec −2% min 3; **29–30 Dec +10%, 31 Dec +20%, min 4** |

The January −4% / −6% DSOs land on nights where P11, P13 and P04 are already under the market P50 (§3a, §3c). That bears on yesterday's "January cuts not supported by comps" item.

## 4. Demand calendar, next 90 days (14 Dec – 13 Mar)
**Re-checked today, 14 Dec 2026 ~07:15Z**, by WebSearch restricted to official domains (`theo2.co.uk`, `pdc.tv` / `alexandrapalace.com`, `london.gov.uk`). These are search summaries, not page reads. **`www.theo2.co.uk` again failed to resolve for WebFetch, so it has to be allowed in the session's network settings.** Other rows are carried from 11 / 13 Dec and labelled. No source stated an attendance figure.

| Event | Dates | Sources (checked) |
|---|---|---|
| **The O2 arena (re-checked 14 Dec)** | **Don Toliver Tue 15 Dec** (rescheduled, doors 17:30; venue notice: tickets valid for 15 Dec). The Darkness **Wed 16 Dec**; Greg Davies **Thu 17 Dec**; Kasabian **Fri 18 Dec** (doors 18:30 each). **Amr Diab Sun 20 Dec** (doors 18:00). **Disney On Ice 24 Dec – 3 Jan** (performances 24, 26–31 Dec and 2–3 Jan) | [O2 arena](https://www.theo2.co.uk/events/venue/the-o2-arena), [Don Toliver](https://www.theo2.co.uk/events/detail/don-toliver-2026), [Darkness](https://www.theo2.co.uk/events/detail/the-darkness-2026), [Greg Davies](https://www.theo2.co.uk/events/detail/greg-davies), [Kasabian](https://www.theo2.co.uk/events/detail/kasabian-2026), [Amr Diab](https://www.theo2.co.uk/events/detail/amr-diab), [Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic), [calendar](https://www.theo2.co.uk/events/calendar) |
| O2 conflicts: status | **Don Toliver: NEW conflict.** "A few entries list 16 December" and a 18:30 start, against the event page's 15 Dec / doors 17:30. I use 15 Dec (event page + venue notice). Because 16 Dec is The Darkness, the 16 Dec Toliver listings look stale. **Amr Diab: unchanged.** The arena list page still shows 19 Dec; the event page and homepage show 20 Dec, so 20 Dec is used. Davies 17 / Kasabian 18 / Disney On Ice to 3 Jan are consistent | as above |
| **World Darts Championship, Alexandra Palace (re-checked 14 Dec)** | R1 to 19 Dec; **R2 Sun 20 – Wed 23 Dec** (12:30 and 19:00); R3 27–29 Dec; R4 29–30 Dec; QF 1 Jan; SF 2 Jan; **final Sun 3 Jan 20:00** (doors 18:30). No conflict between PDC and Ally Pally | [PDC session times](https://www.pdc.tv/wcfaq/session-times), [PDC R1 schedule](https://www.pdc.tv/news/2026/december/01/2026-27-paddy-power-world-darts-championship-round-one-schedule/), [Ally Pally](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/) |
| **NYE fireworks (re-checked 14 Dec)** | Thu 31 Dec 20:00 – Fri 1 Jan 00:30; ticketed (Ticketmaster only; "final batch" on sale) | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| Arsenal v Man Utd, Emirates (13 Dec, not re-checked) | Sun 20 Dec 16:30 | [residents' timings](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents) |
| Other Arsenal home (11 Dec) | Ipswich Sat 2 Jan; Brentford Tue 5 Jan 19:30; Newcastle Sat 23 Jan 17:30; Sabah (UCL) Wed 27 Jan 20:00 | [festive](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl), [January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr) |
| London International Horse Show, ExCeL (11 Dec) | Thu 17 – Mon 21 Dec | [organiser](https://londonhorseshow.com/) |
| ExCeL (11 Dec) | EAG Expo 12–14 Jan; MegaCon 23–24 Jan; Festival of Genomics 27–28 Jan; **Cisco Live EMEA 8–12 Feb** | [EAG](https://www.excel.london/whats-on/eag-expo-2026), [MegaCon](https://www.excel.london/visitor/whats-on/megacon-live), [Cisco](https://www.ciscolive.com/emea/attend.html) |
| London Art Fair, BDC N1 (11 Dec) | 19–24 Jan | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/) |
| Six Nations, Allianz Stadium (11 Dec) | England v France Sun 14 Feb (KO "approximate"); England v Italy Sat 20 Feb 16:40 | [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027), [Six Nations](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up) |
| UNVERIFIED (not counted) | ExCeL late-Feb shows; BDC Adventure Travel 9–10 Jan; BDC Garden Press / Workspace Design; West Ham; Winter Wonderland; Arsenal Women | – |

**VENUES** (`seeker-estates/build/properties.py`, unchanged): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06; Emirates → P08. P20, P12, Scott Ellis and Eagle Wharf are mapped by proximity.

| Nights | Event | Venue | Open properties | Effect (Δ STLY) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| **14 Dec (tonight)** | Darts R1 | Ally Pally | P11 | −5.1 | 171 (`final_price`) vs 221.0 | **no (−£50.0)**; outside `prices.csv` |
| **15 Dec** | **Don Toliver**; Darts R1 | O2 / Ally Pally | P20 (proximity); P11; P04 | P20 −10.5 (soft); P11 −7.1; Barking −3.3 | **P20 260 vs 281.0** (n = 4); **P11 174 vs 221.0**; P04 154 (no fortnight) | **P20 no (−£21.0)**; **P11 no (−£47.0)** |
| **16–18 Dec** | Darts R1; Darkness 16, Davies 17, Kasabian 18; Horse Show from 17 | Ally Pally / O2 / ExCeL | P11; P20 | P11 −1.6 to −2.1 (pull +1.0 to +1.4); P20 −5.9 to −16.2 | **P11 180 / 194 vs 221.0**, 18 Dec 227; **P20 16 Dec 244 vs 280.4**; 17 / 18 Dec 302 / 313 | **P11 16–17 no**; 18 yes; **P20 16 no**; 17 / 18 yes |
| 20–21 Dec | Horse Show; **Amr Diab 20**; **Arsenal v Man Utd 20** | ExCeL / O2 / Emirates | P04; 13 EW, 19 EW | Barking +8.7; N1 **+7.0** | P04 163 vs 154.0 (n = 1); **13 EW 199 vs 211.9; 19 EW 212 vs 219.6** (16 Dec £400 night excluded from both fortnights) | P04 yes; **EW no (−£12.9 / −£7.6)** |
| 23–25 Dec | Darts R2 (23 Dec only); Christmas; Disney On Ice from 24 | Ally Pally / O2 | P11; 13 EW; P06; P12 | P11 −1.3 / −3.2 / −13.0 | **P11 220 / 214 / 236 vs 221.0** | P11 23 Dec **no (−£1.0)**; 24 Dec no (−£7.0; no darts that night); 25 yes |
| 26 Dec | Disney On Ice | O2 | P20; P06; 13 EW; P12 | P20 −2.9 | P20 510 vs 283.3; P06 410 vs 361.6; 13 EW 231 vs 200.5; P12 255 vs 225.6 | yes (P20 over P90 by DSO) |
| 27 Dec – 2 Jan | Darts R3–SF; **NYE**; Disney On Ice | Ally Pally / central / O2 | 13 EW 27–28; 19 EW 30 Dec – 2 Jan; Scott Ellis 29 Dec – 2 Jan | N1 −9.9 to +3.1; NW8 −4.4 to +11.7 | 13 EW 227 / 262 vs 200.5; 19 EW 30–31 £654 vs P75 £589; Scott Ellis 29–31 £2,434 vs P90 £2,396 | yes, by user DSO (Scott Ellis and 19 EW cut by Reyhan, §2) |
| 3 Jan | Darts final; Disney On Ice last day | Ally Pally / O2 | P11 | −0.7 | **153 vs 169.6** | **no (−£16.6)** |
| 5 Jan | Arsenal v Brentford | Emirates | 13 EW, 19 EW | −4.0 | 187 vs 181.8; 169 vs 166.2 | yes |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 +3.9 / +3.0 / +6.3 | P20 201 / 210 / 208 vs 208.8; P04 144 / 138 / 141 vs 140.7 | **P20 12, 14 no (−£7.8 / −£0.8)**; **P04 13 no (−£2.7)**. Reyhan's −6% on 10–14 Jan is part of this |
| 19–24 Jan | London Art Fair; Arsenal v Newcastle 23 | BDC N1 / Emirates | 13 EW, 19 EW | −7.4 to −1.6 (soft) | 186–198 vs 182.4 / 181.8; 24 Jan 180 / 180 | yes, except 24 Jan (−£2.4 / −£1.8) |
| 23–24 Jan | MegaCon | ExCeL | P20, P04 | P20 +5.0 / +3.9 | P20 235 / 215 vs 215.6; P04 145 / 139 vs 139.9 | 23 yes; **24 no (−£0.6 / −£0.9)** |
| 27 Jan | Arsenal v Sabah; Genomics 27–28 | Emirates / ExCeL | 13 EW | +4.1 | 189 vs 184.3 | yes |
| **8–12 Feb** | **Cisco Live** | ExCeL | P20, P04 | P20 +6.9 / +4.7 / +4.3 / +3.4; Barking +7.3 | **P20 245 / 226 / 229 / 229 / 280 vs 242.9**; **P04 153 / 152 / 152 / 151 / 191 vs 162.0** | **P20 9–11 no (−£16.9 / −£13.9 / −£13.9); P04 8–11 no (−£9.0 / −£10.0 / −£10.0 / −£11.0)**; 8 Feb P20 and 12 Feb both yes |
| 14 Feb | Valentine's / England v France | – / Twickenham | P05; P13 | P05 +0.5; SB −2.9 | P05 449 vs 458.0; P13 219 vs 205.0 (`final_price`) | P05 no (−£9.0); P13 yes |
| 20 Feb | England v Italy | Twickenham | P13 | +5.0 | 224 vs 219.5 (`final_price`) | yes (+£4.5) |

## 5. Missed compression (same method and 17 Nov event set; nights 15 Dec – 17 Jan)
`analyse14.py` (cut-off 15 Dec = first date in today's `prices.csv`); `cmp14.py` on `m13/out13.txt` vs `m14/out14.txt`. All 7 nights are bookable (`available=True`).

| Ref | Night | Event | Ours 14 Dec (13 Dec) | Fortnight (13 Dec) | Gap £ (13 Dec) |
|---|---|---|---|---|---|
| **P11** | **15 Dec** | Darts R1 | 174 (178) | 221.0 (220.8) | **47.0** (42.8) |
| **P11** | **16 Dec** | Darts R1 | 180 (184) | 221.0 (220.8) | **41.0** (36.8) |
| **P11** | **17 Dec** | Darts R1 | 194 (194) | 221.0 (220.8) | **27.0** (26.8) |
| **P20** | **16 Dec** | Darkness O2 / Horse Show block | 244 (244) | 280.4 (279.9) | **36.4** (35.9) |
| P11 | 23 Dec | Darts R2 (new: 224 → 220) | 220 (224) | 221.0 (220.8) | **1.0** (−3.2, not missed) |
| P11 | 24 Dec | "Darts" block 23–25 Dec (no play on 24 Dec) | 214 (214) | 221.0 (220.8) | 7.0 (6.8) |
| P11 | 3 Jan | Darts final | 153 (155) | 169.6 (170.7) | 16.6 (15.7) |
| | | **Total, same event set** | | | **7 nights / £176.0** (13 Dec **7 / £210.6**) |
| | | Verified venue-event nights only (excl. P11 24 Dec) | | | **6 / £169.0** (13 Dec 6 / £203.8) |

**Change vs yesterday: −£34.6 headline (venue-event only −£34.8). It is not an improvement.**
- **P11 14 Dec (£45.8 yesterday) left the window because it is tonight.** It is still unsold at £171 (`final_price`) against the same fortnight: £50.0.
- **Like-for-like (yesterday's six nights from 15 Dec on):** £164.8 → **£175.0 (+£10.2)**. All of it comes from our prices:
  - **P11 15 and 16 Dec −£4 each** (Reyhan's −2% DSO, §3b).
  - P11 3 Jan −£2.
  - The fortnights moved +£0.2 to +£0.5, and 3 Jan −£1.1.
- **One night added:** P11 23 Dec (224 → 220; Reyhan's 23 Dec entry set min 3 only, so the −£4 is engine/OBA, inference) is now £1.0 under its fortnight.
- **Including tonight on the same basis** it would be 8 nights / £226.0.

**Not counted** (outside the 17 Nov set):
- **P11 14 Dec tonight £50.0.**
- **P20 15 Dec Don Toliver £21.0** (yday £22.2).
- **EW 20 Dec Arsenal / Amr Diab: 13 EW £12.9, 19 EW £7.6** (fortnights exclude the £400 16 Dec night).
- EAG: P20 12 / 14 Jan £7.8 / £0.8; P04 13 Jan £2.7.
- MegaCon 24 Jan: P20 £0.6, P04 £0.9.
- **Cisco Live: P20 9–11 Feb £16.9 / £13.9 / £13.9; P04 8–11 Feb £9.0 / £10.0 / £10.0 / £11.0.**
- Art Fair 24 Jan EW £2.4 / £1.8.
- P05 14 Feb £9.0 (`final_price`).

**Larger under-market items outside the headline:**
- P11 darts 14–18 Dec: −£224 vs P50.
- P11 January: under P50 on 29 of 29 (−£781).
- P13 3–14 Jan: under P50 on 12 of 12 on both halves, but now ≈ at the estimated 2 BR P50.
- P06 24–26 Dec under P50 (numbers only).

**Priced above the market:**
- Scott Ellis 29–31 Dec: 1.68× P50, over P90 on 31 Dec only.
- 19 EW 30–31 Dec over P75.
- 13 EW 16 Dec £400 = 1.45× P90.
- P20 26 Dec 510 vs P90 (+100% DSO).
- P05 orphans 21 / 29 Dec (2,229 on 29 Dec vs P90 984).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived list prices). Daily percentiles mix bedroom counts, so all "est. matched" figures are estimates. P03 3 BR n = 28; N1 2 BR n = 45. No Market Dashboard or Competitor Listings pulled. Not pulled: 3593001 (same compset as 3593000), 3090701 (same as 3064856), P14, P09, P02/P07/P08/P10, P15–P19.
2. **Causes:**
   - `reason` was pulled only for 3090701 3 Jan, 3064856 22 Dec, Scott Ellis 31 Dec – 2 Jan, P03 28 Dec and P11 15 Dec. Yesterday's factor values for those dates are back-calculated (inference).
   - 3064856's January rise, P03 1–2 Jan and 19 EW 11 Feb were not decomposed.
   - What triggered P03's 15:52Z refresh is NOT CHECKED.
   - `price` ≠ `user_price` / `last_price` on 3090701 3 Jan (169 / 156), Scott Ellis 31 Dec (843 / 917) and P11 15 Dec (174 / 178). Which is live on Airbnb/Booking.com is NOT CHECKED here.
3. **Forecasts** for 29 Dec and 13–14 Jan are estimates and assume a refresh happens. No listing refreshed overnight, so yesterday's 13 Jan forecasts did not land.
4. **P13 stay figures** come from `reservations.csv` (`total_gbp` = room, per `rm/snapshot.py`; 15.5% fee on room + cleaning, consistent across 27 Airbnb stays). The cause of the 0.585× PriceLabs price is NOT CHECKED here.
5. **Confirm-or-revert items, not market findings:**
   - P11 14–16 Dec −2% replacing the +5% darts override (policy 24 Oct).
   - P04 22–23 Dec min 2.
   - P12 repriced after its handback date.
   - Scott Ellis / 19 EW NYE DSOs, now +10% / +20%, min 4.
   - 13 EW 16 Dec £400 min 1.
   - The January −4% / −6% DSOs on units already under P50.
   - The P11 darts average £179.75 vs "above £300".
6. **Events:** today's re-checks are domain-restricted search summaries (`www.theo2.co.uk` does not resolve for WebFetch). Don Toliver has a new 15 vs 16 Dec listing conflict (15 Dec used). Arsenal, Horse Show, ExCeL, BDC and Six Nations were not re-checked today (11 / 13 Dec). Items listed as UNVERIFIED are not counted. No attendance figures.
