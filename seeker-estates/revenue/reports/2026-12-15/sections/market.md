# Market & demand calendar: run D = 2026-12-15 (window 15 Dec 2026 – 14 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07, P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. P03, P06 and P12 (handback) are **numbers only**. No opportunity is counted for them.
- **PriceLabs calls today** were all read-only, 07:04–07:15Z. No write, sync or refresh tool was used. **Process breach:** two `get_neighbourhood_data` calls (3588993 and 3593000) went out in the same message. Every other call went out on its own.
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3064856, 3064196, 3588993, 3593000, 3562176, 3547481, 3166592, 2699998, 3288517, 3320302 and P03 (channex). Each returned the right listing_id, `all_operations_ok=true`, source NL and 540 stay dates. Saved as `scratchpad/m15/neigh_<id>.json`.
  - `get_user_logs` (listing, 14–15 Dec): **21 entries, all Reyhan, 14 Dec 18:38:28–18:46:34Z** (§3e). This answers the Dispatcher's "who triggered 18:40Z".
  - `get_listing_prices reason=true`: P05 4 Jan, P11 4 Jan, 13 EW 8 Jan, Scott Ellis 29 Dec, P20 3 Jan.
  - `get_customizations` 3593000 `occupancy_based_adjustment` (`toggled_on=false`).
- **`market.csv`:** `data/snapshots/2026-12-15/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 14 Dec; the first 269 lines have the same md5 as the 14 Dec file (`6a3b75c0…`). I then appended **12 rows** (same compsets as yesterday), giving **281 lines** (`scratchpad/m15/wmarket15.py`).
- **Prices:** `prices.csv` 15 Dec, column `pricelabs_price`, covers **16 Dec – 13 Feb**. Tonight (15 Dec) uses PriceLabs `final_price` from neighbourhood data and is labelled as such. "yday" means the 14 Dec `prices.csv`.
- **Fortnight method unchanged.** `analyse15.py` is `analyse14.py` with the cut-off moved to 16 Dec; the other scripts are `cmp15.py` and `gen.py` → `gen15.txt`. Output is `scratchpad/m15/out15.txt`. Estimated matched factors (`fac10.py`, 15 Dec – 3 Jan) are P13 0.85, P11 1.05, P05 1.12, P20 1.11, SEG 0.94, N1 1 BR 0.87, P04 1.01, P12 0.90. **These are estimates.**

## 1. Submarket table
Prices are P25 / **P50 / P75** from the 15 Dec `market.csv` rows: PriceLabs Nearby Listings `summary_table`, bedroom-matched, with n = number of listings. Market occupancy is `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 15 Dec). Our occupancy is `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (14 Dec) | P25 / **P50 / P75** £ (n) | P50 14 Dec | Our occ 30/60 (14 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 44 / 32% (45 / 32) | 142 / **174 / 212** (187) | 173 | 13 EW 33 / 17% (37 / 18); 19 EW 27 / 13% (30 / 15) |
| Camden | P11 | 2 | 40 / 28% (40 / 29) | 235 / **297 / 329** (174) | 295 | 40 / 20% (43 / 22) |
| Shepherd's Bush | P13 | 2 | 37 / 26% (39 / 26) | 187 / **219 / 263** (113) | 217 | 63 / 32% (unch.) |
| St John's Wood | P05 | 4 | 45 / 32% (unch.) | 455 / **572 / 696** (94) | 568 | 63 / 60% (60 / 60) |
| NW8 | 3588993 Scott Ellis | 3 | 41 / 27% (unch.) | 313 / **383 / 486** (145) | 375 | 70 / 53% (70 / 55) |
| Barking | P04 | 2 | 24 / 15% (24 / 16) | 142 / **172 / 213** (91) | 172 | 50 / 25% (unch.) |
| Canary Wharf | P20 | 2 | 34 / 23% (33 / 22) | 211 / **253 / 318** (148) | 250 | 47 / 35% (50 / 37) |
| Canary Wharf (handback) | P01 | 2 | 33 / 22% (34 / 22) | 215 / **264 / 323** (146) | 263 | 100%* |
| Mile End (numbers only) | P12 | 2 | 35 / 25% (36 / 25) | 161 / **204 / 246** (119) | 204 | 33 / 17% (37 / 18) |
| Marylebone (numbers only) | P06 | 2 | 40 / 29% (41 / 30) | 328 / **420 / 528** (218) | 422 | 80 / 90%* |
| Bayswater (numbers only) | P03 | 3 | 47 / 35% (48 / 35) | 360 / **465 / 538** (28) | 462 | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 35 / 25% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 42/30, 25/17, 43/31, 34/22, 30/19 | no row | – | 100%* |

\* Handback or block. P15–P19 are not in PriceLabs. N1 2 BR: 224 / **261** / 307 (n = 47; yday 260).

**Market overnight:** bedroom P50s moved −£2 to +£8. The largest moves are NW8 3 BR +£8 (375 → 383) and P05 4 BR +£4. Market occupancy for the next 30 days moved −2 to +1 points, which is the window roll. **The market did not move enough to explain any of tonight's ≥5% price moves.** Every one of them is a user edit or the occupancy-based adjustment (OBA) re-rating as the window rolled (§2).

### Demand by submarket and period (15 Dec pull)
Each cell shows mean market occupancy, the mean Δ vs STLY in brackets, the mean mixed P50, then [the occupancy change vs the 14 Dec pull]. The first period now starts on 15 Dec. Script: `q3.py`.

| Submarket (ref) | 15–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 55.8% (+1.5), £191 [+0.2] | 58.8% (−3.8), £213 [+0.8] | 24.6% (−2.9), £171 [−0.6] | 13.9% (**−7.3**), £176 [−0.6] | 10.6% (−5.5), £194 [−0.3] |
| Camden (P11) | 46.6% (−2.7), £259 [+1.4] | 58.1% (−4.6), £327 [−0.8] | 20.8% (+3.1), £197 [+0.3] | 16.4% (+6.7), £222 [−0.1] | 16.2% (+12.0), £242 [−0.1] |
| Shepherd's Bush (P13) | 54.2% (−2.6), £241 [**+2.3**] | **65.4% (+5.2)**, £292 [+0.2] | 16.1% (+0.7), £201 [0.0] | 10.3% (+1.6), £210 [−0.4] | 10.3% (+7.3), £215 [−0.9] |
| St John's Wood 3–5 BR (P05) | 53.1% (−2.2), £475 [+0.5] | 65.7% (−0.8), £588 [−0.1] | 24.9% (**+5.6**), £342 [0.0] | 17.3% (+5.1), £361 [+0.1] | 13.4% (+8.8), £388 [+0.1] |
| NW8 2–4 BR (Scott Ellis) | 48.8% (+1.6), £380 [+0.5] | 63.2% (−0.6), £464 [+0.4] | 20.1% (+4.2), £283 [+0.3] | 13.5% (+3.0), £292 [+0.3] | 9.4% (+5.7), £317 [0.0] |
| Barking (P04) | 35.6% (**+6.2**), £166 [**+2.8**] | 46.1% (**+7.1**), £177 [+1.1] | 8.5% (+1.9), £155 [+0.3] | 5.8% (+1.2), £160 [0.0] | 3.4% (+1.8), £161 [−0.1] |
| Canary Wharf (P20) | 40.6% (**−8.7**), £219 [0.0] | 51.3% (+0.1), £245 [−0.1] | 15.5% (+3.5), £191 [−0.6] | 8.0% (+1.4), £206 [−0.1] | 4.6% (−2.7), £212 [+0.1] |
| Canary Wharf (P01 compset) | 41.4% (−8.5), £228 [−0.1] | 51.8% (−0.9), £255 [−0.6] | 15.4% (+3.3), £202 [−0.5] | 8.4% (+1.2), £217 [0.0] | 5.1% (−4.1), £221 [−0.1] |
| Mile End (P12) | 40.2% (−7.9), £216 [**+3.0**] | 46.4% (**−19.4**), £243 [**+2.0**] | 17.1% (−7.4), £185 [+0.6] | 11.5% (−1.3), £192 [0.0] | 8.2% (−0.3), £206 [−0.1] |
| Marylebone (P06) | 51.7% (+0.7), £413 [+1.4] | 59.1% (−2.8), £485 [+1.2] | 21.5% (+2.8), £315 [+1.1] | 13.4% (+2.4), £335 [+0.5] | 10.7% (+5.7), £360 [+0.5] |

**Change vs yesterday:** every cell moved between **−0.9 and +3.0 points** against the 14 Dec pull. In substance the market is unchanged. The near term firmed a little:
- Mile End +3.0 / +2.0, still −19.4 vs STLY over Christmas–NYE.
- Barking +2.8 in 15–24 Dec, now +6.2 vs STLY.
- Shepherd's Bush +2.3.
- Camden +1.4.

January–March did not move (−0.6 to +1.1). The pattern holds: Shepherd's Bush and Barking lead Christmas–NYE vs STLY, St John's Wood/NW8/Canary Wharf lead January, and Mile End is the weakest.

## 2. Tonight's ≥5% moves: market or engine? (answer: Reyhan's 14 Dec 18:38–18:46Z edits plus the OBA re-rating; the market was flat)
**The 18:40Z wave was Reyhan.** `get_user_logs` shows 21 entries between 18:38:28 and 18:46:34Z. Each listing's `last_refreshed_at` falls seconds after its own edits. **There is no log entry for any of the January moves on P05, P11, 13 EW or P20.**

**The January moves are the OBA re-rating.** They fall on 29 Dec – 12 Jan, which is lead days 15–29 from the 14 Dec refresh. 13 EW's OBA table (`get_customizations`, profile "Aggressive") has three bands, each set by the listing's own occupancy in that band:
- 0–15 days: −30% … 0%.
- **16–30 days: ≤10–20% occupancy → −20%, ≤30% → −15%, ≤40% → −10%, ≥50% → 0%.**
- 31–60 days: −15% … +20%.

As the window rolls, booked NYE nights leave the 16–30-day band or new booked nights enter it. That moves each listing's band OBA, and it moves booked nights too (P05 30 Dec – 3 Jan booked +10%; P11 2 Jan booked −9%). Nights with no override moved the same way (P11, 13 EW and P20 on 8–9 Jan), so the moves are not DSO-driven. The before-values below are back-calculated from yesterday's prices. They are **inference**, because yesterday's `reason` was not pulled for these dates.

| Move | Market on those nights (pull; mixed P50 today vs yday) | Cause (evidence) | Where it sits now |
|---|---|---|---|
| **P05 +10/+12%, 29 Dec – 12 Jan** (4–11 Jan 378–402 → **417–449**) | pull −0.4 to +0.5; P50 328–351 (yday 328–348, +£0–3) | **Engine (OBA), plus a Reyhan DSO.** `reason` 4 Jan: base 580, seasonality −20% → 464, demand −3% → 452, **OBA +0%**, DSO **−5%** → **429**. Yesterday 389 ÷ 0.96 (the −4% DSO) = 405 = 452 × 0.90, so **OBA was ≈ −10% and is now 0% (inference).** Reyhan **replaced** the 4–7 Jan −4% with **−5%** (18:40:05Z) and added **12–31 Jan −5%, min 3** (18:40:17Z). The −4% was not removed. Base is still 580 | 4–11 Jan **£3,434** (yday £3,098) vs mixed P25 £2,090 / **P50 £2,729** / P75 £3,736. Est. 4 BR P50 (×1.12) ≈ **£3,056**. **Over mixed P50 on 8 of 8 and under P75 on 8 of 8**; ≈ £378 (12%) over the est. 4 BR P50. 4 BR summary P50 £572 / P75 £696 |
| **P11 4–11 Jan −5/−6%** (4 Jan 161 → 151, 11 Jan 156 → 147) | pull +0.7 / −0.1; P50 188–205 (yday 186–203) | **Engine (OBA band), not a new edit.** No P11 January log entry on 14 Dec. 8–9 Jan carry no override and still fell −6%. 2 Jan (Booked) also fell −9%. `reason` 4 Jan: base 286, seasonality −25%, demand −11% → 189, **OBA −15%** → 161, DSO −6% (13 Dec entry) → **151** | 4–11 Jan **£1,263** (yday £1,343) vs P25 £1,293 / **P50 £1,590** / P75 £1,977; est. 2 BR P50 ≈ £1,670. **Under P50 on 8 of 8 and under P25 on 7 of 8** (9 Jan 172 vs 170 is the exception). January (29 open nights): £4,778 vs P50 £5,662 (**−£884**; yday −£781); under P25 on 11 |
| **13 EW 3–12 Jan −6/−7%** (to 165–179; **10–11 Jan at the £165 floor**) | pull −1.2 to +0.4; N1 P50 164–178 (yday 162–174) | **Engine (OBA band).** No January log entry on 14 Dec. `reason` 8 Jan (−2% DSO from an earlier day): base 295, seasonality −26%, demand −2% → 215, **OBA −15%** → 183, DSO −2% → **179**. Yesterday 192 ÷ 0.98 = 196 = 215 × 0.91, so **OBA was ≈ −10% (inference)**. That fits the band table: 16–30-day occupancy fell from ≤40% to ≤30%. Floor `pl_min` = 165 (`listings.csv`) | 3–12 Jan **£1,710** (yday £1,823) vs N1 mixed P25 £1,350 / **P50 £1,702** / P75 £2,097. **At mixed P50 (+£8; under it on 3 of 10)**. Est. 1 BR P50 (×0.87) ≈ £1,481, so 13 EW is still ≈ £229 over it. **Not under P25 on any night** |
| **P20 3–5 Jan −5/−6%** (3 Jan 207 → 196); 13 Jan −5% | pull −1.0 to −0.2; P50 187–197 (unch.) | **Engine (OBA band).** No P20 January log entry on 14 Dec (only 14–16 Dec −5%). 8–9 Jan also fell −5%. `reason` 3 Jan: base 330, seasonality −18%, demand −10% → 245, **OBA −15%** → 208, DSO −6% (13 Dec entry) → **196**. Yesterday 207 ÷ 0.94 = 220 = 245 × 0.90, so **OBA was ≈ −10% (inference)** | 3–5 Jan **£607** vs P25 £479 / **P50 £572** / P75 £749; est. 2 BR P50 (×1.11) ≈ £635. Over mixed P50 on 2 of 3 (4–5 Jan) and ≈ £28 under the est. matched P50. 3–13 Jan £2,146 vs P50 £2,067 |
| **Scott Ellis 29 Dec 818 → 701 (−14%)**; 30 Dec 773 → 734 (−5%); 31 Dec 843 → 874 (+4%), **min 4 → 3** | pull +0.3 / +0.3 / −0.1; P50 491 / 486 / 478 (yday 487 / 483 / 476) | **User edit plus the 0–15-day OBA band.** Reyhan 18:45:17Z set **29–30 Dec +10% → +5%, min 4**. On 31 Dec Reyhan set +10% min 4 at 18:45:21Z, then **+25%, min 3** at 18:45:35Z (that one is live). `reason` 29 Dec: base 450, seasonality −6% → 421, demand **+57%** → 661, **OBA +1%** → 667, DSO +5% → **701**. 29 Dec entered the 0–15-day band, so OBA went from ≈ +10% to +1%. 30 Dec ×0.950 = the DSO change only (1.05 / 1.10 = 0.955) | 29–31 Dec **£2,309** (yday £2,434) vs mixed P50 £1,455 / P75 £1,808 / P90 £2,411. **Over P75 on 3 of 3; over P90 on 31 Dec only** (874 vs 779). 29 Dec is £135 under P90 and 30 Dec £62 under. Still 1.59× P50 |

**Yesterday's Scott Ellis 29 Dec forecast** was £818 (OBA unchanged) or £744 (OBA 0%). Adjusted for Reyhan's +10% → +5%, the £744 case becomes ≈ £710. **The actual was £701 (−1.3%), so the OBA-drops case was the right one** (OBA +1%, not 0%).

## 3. Existing units

### 3a. P11 Camden darts (Round One to 19 Dec): still unsold; −£178 vs the Camden P50 on 15–18 Dec
- **Sold?** No. `reservations.csv` has no confirmed P11 stay touching 15–18 Dec. The 18–30 Dec Booking.com stay is cancelled and the 19–23 Dec stay is confirmed. **14 Dec went unsold** at £171 (yesterday's `final_price`).
- **Market:** Camden 15–18 Dec pull **+4.5 / +2.6 / +1.4 / +1.8** (firming). Δ STLY is −6.4 / −3.4 / −3.0 / −2.0. P50 is 214 / 221 / 242 / 268 (yday 218 / 222 / 243 / 269).

| Nights | Ours today (yday) | Mixed P25 / **P50** / P75; est. 2 BR (×1.05) | Read |
|---|---|---|---|
| Darts R1 15–18 Dec | **170** (`final_price`) / **177** / 194 / 226 = **£767** (£775) | 745 / **945** / 1,186; ≈ 992 | **−£178 vs P50** (same nights yday −£177). Under P50 on 4 of 4; at or over P25 on 4 of 4 (15 Dec = P25 170) |
| 23–25 Dec | 220 / 215 / 238 | P50 270 / 279 / 286 | under P50 on 3 of 3 |
| 3 Jan (final) | 146 (153) | 168 / **211** / 267 | **under P25 (−£22)** |

- **Cause of 16 Dec 180 → 177:** Reyhan, **14 Dec 18:38:56Z, DSO −4% on 14–16 Dec, min 3** (copied to Vrbo). It replaces the 13 Dec −2%, which itself replaced the +5% darts override that policy says to keep (`listing_facts.P11.darts_override_24oct`). **This is the second step down: confirm or revert to Corentin.** The 15–17 Dec average is £180.3 against the 21 Oct note "average above £300/night".

### 3b. P05 after the rise
- See §2. The Dispatcher's "NW8 market 4–11 Jan £417–449" is **P05's own price**. The market on those nights is mixed P50 £328–351 and P75 £455–475; the est. 4 BR P50 is ≈ £367–393. **P05 now sits between the est. 4 BR P50 and the mixed P75 on every 4–11 Jan night.**
- 29 Dec orphan night 2,229 → **2,463** (min 1; numbers only) against P90 £990. It is in the 0–15-day band and OBA lifted it.
- Reyhan also set **14 Dec +150%, min 1** on P05 (18:39:45Z) and **+50%, min 1** on P13 (18:39:23Z, copied to 3090701 and Vrbo). Both are on a night that has now passed. Whether they sold is for the occupancy agent.

### 3c. Forecasts (estimates): 30 Dec enters the 0–15-day band tomorrow; 14 Jan crosses the 30-day line
**Check on yesterday's 13 Jan forecasts** (yday price × the 12 Jan step). The 30-day step did land, but at the same refresh the 16–30-day OBA band deepened on several listings (§2), which yesterday's forecasts did not include.

| Ref | 13 Jan yday → forecast | 13 Jan actual | Hit? |
|---|---|---|---|
| P04 | 138 → ≈ 145 | **145** | **yes** (as the Dispatcher noted) |
| P12 (numbers only) | 202 → ≈ 213 | **213** | yes |
| P11 | 159 → ≈ 170 | 160 | no (−6%: OBA band) |
| 13 EW | 174 → ≈ 184 | 171 | no (−7%) |
| 19 EW | 178 → ≈ 188 | 165 | no (−12%) |
| P20 | 210 → ≈ 209 | 199 | no (−5%) |
| P13 3064856 / 3090701 | 172 / 163 → ≈ flat | 163 / 167 | −5% / +2% |

**2 of 7 landed within £1.** The misses all point the same way: lower.

**30 Dec (tomorrow).** Open and bookable: Scott Ellis 734 (min 4) and 19 EW 318 (min 4). P14 565 is numbers only; P03 548 is unavailable. Market (NW8 / N1) P50 486 / 223, P75 611 / 301, P90 796 / 359.
- **Scott Ellis ≈ £674 (estimate):** 734 × 1.01 / 1.10, applying the OBA step seen on 29 Dec. That sits between P75 and P90.
- **19 EW ≈ £336 (estimate):** 318 × 1.057, its own 29 Dec step today (a booked night with no DSO change). That is over the N1 P75 and under P90. It assumes 19 EW's 0–15-day band behaves like yesterday's 29 Dec move; its OBA table is NOT CHECKED.

**14 Jan (tomorrow).** Estimate = today's 14 Jan price × the 13 Jan step each listing showed today.

| Ref | 14 Jan → est. | 14 Jan P25 / **P50** / P75 | Read |
|---|---|---|---|
| P11 (×1.006) | 161 → ≈ 162 | 158 / **191** / 238 | ≈ £29 under P50 |
| P04 (×1.051) | 140 → ≈ 147 | 122 / **155** / 193 | ≈ £8 under P50; EAG Expo night |
| 13 EW (×0.983) | 169 → ≈ 166 | 131 / **171** / 208 | ≈ at P50; £1 above the £165 floor |
| 19 EW (×0.927) | 173 → ≈ 160 → **floor £165** | as 13 EW | ≈ £6 under P50 |
| P20 (×0.948) | 208 → ≈ 197 | 153 / **191** / 251 | ≈ £6 over P50; EAG Expo night |
| P13 3064856 / 3090701 (×0.948 / ×1.025) | 173 / 163 → ≈ 164 / 167 | 159 / **202** / 252 | both ≈ £35–38 under P50 |
| P12 (numbers only, ×1.054) | 202 → ≈ 213 | 154 / **185** / 237 | over P50 |

### 3d. Other moves and positions (short)
- **P20 15–16 Dec** 260 / 244 → **253** (`final_price`) / **238**. Cause: Reyhan 18:41:59Z, **14–16 Dec −5% min 3**, replacing −2%. 17–18 Dec are 306 / 319 (yday 302 / 313). Canary Wharf is −9.6 / −12.1 vs STLY (soft).
- **P04 20–21 Dec** 163 / 162 → **166 / 166**. Reyhan set −5% min 3 at 18:43:01Z (replacing −3%), yet the price rose about 2%, so the engine went up more (not decomposed). Barking 20–21 Dec is +8 to +9 vs STLY.
- **P12 (numbers only):** Reyhan 18:38:28Z set **15–17 Dec −5% min 3** (copied to Vrbo). Pricing activity continues after the policy handback, so this goes to Corentin.
- **P06 (numbers only):** Reyhan set 24 Dec +10% min 3, 25 Dec +15% min 2, and 14–16 Dec min 2. 24–26 Dec are 382 / 404 / 425 (yday 380 / 405 / 410) vs P50 457 / 469 / 478: **still under P50 on 3 of 3.**
- **13 EW:** Reyhan set 17–23 Dec −2% min 3 and **25 Dec +10% min 3**. **27 Dec 227 → 264 (+16%)** has no log entry, so it is engine; `reason` was not pulled. 24–28 Dec are 223–264 vs N1 P50 200–214, over P50 on 5 of 5. **19 EW:** 14–17 Dec −4% min 3.

### 3e. User edits, 14 Dec 18:38:28–18:46:34Z (`get_user_logs`, all Reyhan; 21 entries including Vrbo/twin copies)
| Time (Z) | Listing | Edit |
|---|---|---|
| 18:38:28 | P12 (+Vrbo) | 15–17 Dec −5% min 3 |
| 18:38:56 | P11 (+Vrbo) | **14–16 Dec −4% min 3** |
| 18:39:23 | P13 3064856 (+3090701, +Vrbo) | 14 Dec +50% min 1 |
| 18:39:45 / 18:40:05 / 18:40:17 | P05 | 14 Dec +150% min 1; **4–7 Jan −5% min 3**; **12–31 Jan −5% min 3** |
| 18:40:48 / 18:40:59 / 18:41:04 | P06 | 14–16 Dec min 2 (no price); 24 Dec +10% min 3; 25 Dec +15% min 2 |
| 18:41:59 | P20 | 14–16 Dec −5% min 3 |
| 18:43:01 | P04 | 20–21 Dec −5% min 3 |
| 18:45:17 / 18:45:21 / 18:45:35 | Scott Ellis | **29–30 Dec +5% min 4; 31 Dec +10% min 4, then +25% min 3** |
| 18:46:06 / 18:46:11 | 13 EW | 17–23 Dec −2% min 3; 25 Dec +10% min 3 |
| 18:46:34 | 19 EW | 14–17 Dec −4% min 3 |

**No entry covers P11, 13 EW or P20 January, or P05 29 Dec – 3 Jan / 8–11 Jan.** Those moves are the engine (§2).

## 4. Demand calendar, next 90 days (15 Dec – 14 Mar)
**Re-checked today, 15 Dec 2026, about 07:20–07:30Z**, by WebSearch restricted to official domains. These are search summaries, not page reads. **`www.theo2.co.uk` and `www.pdc.tv` failed to resolve for WebFetch; both need to be allowed in the session's network settings.** No source stated an attendance figure.

| Event | Dates | Sources (checked 15 Dec) |
|---|---|---|
| **The O2 arena** | **Don Toliver Tue 15 Dec** (rescheduled, doors 17:30). The Darkness Wed 16 Dec; Greg Davies Thu 17 Dec; Kasabian Fri 18 Dec (doors 18:30). **Amr Diab Sun 20 Dec** (18:00). **Disney On Ice 24 Dec – 3 Jan**. *New in the summary: Culture Club Sat 19 Dec (one search summary only, not counted)* | [arena](https://www.theo2.co.uk/events/venue/the-o2-arena), [Don Toliver](https://www.theo2.co.uk/events/detail/don-toliver-2026), [Darkness](https://www.theo2.co.uk/events/detail/the-darkness-2026), [Greg Davies](https://www.theo2.co.uk/events/detail/greg-davies), [Kasabian](https://www.theo2.co.uk/events/detail/kasabian-2026), [Amr Diab](https://www.theo2.co.uk/events/detail/amr-diab), [Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic), [calendar](https://www.theo2.co.uk/events/calendar) |
| O2 conflicts: status | **Don Toliver:** the conflict did not reproduce. Today's summary says "several O2 pages list the same 15 December 2026 date". It is still a summary, not a page read. **Amr Diab: unchanged.** The arena overview page shows 19 Dec in an ambiguous layout; the event page and most listings say 20 Dec, which is used. **New: Greg Davies** has one listing page showing 16 Dec against the event page's 17 Dec; 17 Dec is used | as above |
| **World Darts Championship, Alexandra Palace** | R1 to Sat 19 Dec (12:30 and 19:00 daily). **R2 Sun 20 – Wed 23 Dec**. R3 Sun 27 – Tue 29 Dec (R4 included on the 29 Dec evening); QF 1 Jan (carried from 14 Dec, not in today's summary); SF Sat 2 Jan 19:30; **final Sun 3 Jan 20:00** (doors 18:30). The 19 Dec evening line-up is not listed | [PDC session times](https://www.pdc.tv/wcfaq/session-times), [PDC R1 schedule](https://www.pdc.tv/news/2026/december/01/2026-27-paddy-power-world-darts-championship-round-one-schedule/), [Ally Pally](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/) |
| **NYE fireworks** | Thu 31 Dec 20:00 – Fri 1 Jan 00:30 (entry 20:00–22:30); ticketed (Ticketmaster only; final batch released) | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| **Arsenal, Emirates (re-checked)** | **v Man Utd: NEW CONFLICT.** The club fixture list shows **Sat 19 Dec**; the hospitality page shows Sun 20 Dec 16:30 (yesterday's residents-page date). Ipswich Sat 2 Jan 15:00; Brentford **Tue 5 Jan 19:30** (moved from 6 Jan); Newcastle Sat 23 Jan (date agreed; KO 15:00 vs 17:30 conflict). Sabah (UCL) 27 Jan not re-checked today (from 11 Dec) | [residents](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents), [festive](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl), [fixture list](https://www.arsenal.com/news/arsenals-202627-premier-league-fixture-list-aONqx5R7tK9m) |
| **London International Horse Show, ExCeL (re-checked)** | Thu 17 – Mon 21 Dec. The FEI schedule says 16–21 Dec because it includes the 16 Dec declarations | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [FEI schedule](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) |
| **ExCeL (re-checked)** | EAG360 / EAG Expo 12–14 Jan; Source Fashion 19–21 Jan (new; not mapped); MegaCon 23–24 Jan; Genomics 27–28 Jan. **Cisco Live: Cisco says 8–12 Feb, ExCeL says 7–12 Feb (NEW conflict on the start date).** NoVacancy 24–25 Feb; Motorsport Expo / London International Motor Show / Car Culture UK 26–28 Feb (ExCeL news; were UNVERIFIED yesterday) | [what's on](https://www.excel.london/whats-on), [EAG](https://www.excel.london/visitor/whats-on/eag360), [MegaCon](https://www.excel.london/visitor/whats-on/megacon-live), [Cisco (Cisco)](https://www.ciscolive.com/emea/attend.html), [Cisco (ExCeL)](https://www.excel.london/whats-on/cisco-live-2027), [motor shows](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027) |
| **Six Nations, Allianz Stadium (re-checked)** | England v France **Sun 14 Feb, KO 15:10** (now stated); England v Italy Sat 20 Feb 16:40 | [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027), [Six Nations](https://www.sixnationsrugby.com/en/news/1215782/everything-you-need-to-know-about-the-2027-guinness-mens-six-nations) |
| London Art Fair, BDC N1 | 19–24 Jan (11 Dec, not re-checked) | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/) |
| UNVERIFIED (not counted) | Culture Club O2 19 Dec; BDC Adventure Travel; West Ham; Winter Wonderland; Arsenal Women | – |

**VENUES** (`seeker-estates/build/properties.py`, unchanged):
- O2 → P01, P09, P07, P04.
- ExCeL → P01, P04, P07, P15.
- Alexandra Palace → P08, P11.
- Twickenham → P18, P10, P13, P16.
- Regent's Park → P05, P06, P14, P17.
- Hyde Park → P03, P16, P06.
- Emirates → P08.

P20, P12, Scott Ellis and Eagle Wharf are mapped by proximity.

| Nights | Event | Venue | Open properties | Effect (Δ STLY) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| **15 Dec (tonight)** | **Don Toliver**; Darts R1 | O2 / Ally Pally | P20 (proximity); P11 | P20 −9.6 (soft); P11 −6.4 | **P20 253 vs 283.5** (`final_price`, n = 4); **P11 170 vs 220.6** (`final_price`) | **P20 no (−£30.5; yday −£21.0)**; **P11 no (−£50.6)** |
| **16–18 Dec** | Darts R1; Darkness 16, Davies 17, Kasabian 18; Horse Show from 17 | Ally Pally / O2 / ExCeL | P11; P20 | P11 −3.4 / −3.0 / −2.0 (pull +2.6 / +1.4 / +1.8); P20 −12.1 / −17.8 / −6.8 | **P11 177 / 194 vs 220.6**, 18 Dec 226; **P20 238 vs 285.4**; 17 / 18 Dec 306 / 319 | **P11 16–17 no**; 18 yes; **P20 16 no**; 17 / 18 yes |
| 19 Dec | Darts R1; (Arsenal v Man Utd if 19 Dec; Culture Club unverified) | Ally Pally / Emirates | P11 Booked from 19 Dec; EW | – | – | not tested (date conflict) |
| 20–21 Dec | Horse Show; **Amr Diab 20**; Arsenal v Man Utd (19 or 20); Darts R2 | ExCeL / O2 / Emirates / Ally Pally | P04; 13 EW, 19 EW | Barking +8 to +9; N1 +3.1 | P04 166 / 166: **no fortnight** (every neighbour is excluded or before the cut-off); **13 EW 196 vs 207.6; 19 EW 213 vs 221.5** | P04 not testable; **EW no (−£11.6 / −£8.5)** |
| 23–25 Dec | Darts R2 (23 Dec only); Christmas; Disney On Ice from 24 | Ally Pally / O2 | P11; 13 EW; P06; P12 | P11 −1.5 / −3.7 / −15.0 | **P11 220 / 215 / 238 vs 220.6** | P11 23 Dec **no (−£0.6)**; 24 Dec no (−£5.6; no darts that night); 25 yes |
| 26 Dec | Disney On Ice | O2 | P20; P06; 13 EW; P12 | P20 −6.0 | P20 518 vs 285.4; P06 425 vs 375.9; 13 EW 237 vs 195.1; P12 255 vs 223.4 | yes |
| 27 Dec – 2 Jan | Darts R3–SF; **NYE**; Disney On Ice | Ally Pally / central / O2 | 13 EW 27–28; 19 EW 30 Dec – 2 Jan; Scott Ellis 29 Dec – 2 Jan | N1 −8.7 / −0.8 (27–28); NW8 −5.7 to +10.1 | 13 EW 264 / 261 vs 195.1; 19 EW 30–31 £665 vs N1 P75 £593 / P90 £721; Scott Ellis 29–31 £2,309 vs P90 £2,411 | yes, by user DSO |
| 3 Jan | Darts final; Disney On Ice last day | Ally Pally / O2 | P11 | 0.0 | **146 vs 159.4** | **no (−£13.4)** |
| 5 Jan | Arsenal v Brentford | Emirates | 13 EW, 19 EW | −5.9 | 174 vs 170.7; 167 vs 165.6 | yes |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 +2.6 / +2.1 / +5.8; Barking −2.3 / +0.5 / +7.6 | P20 192 / 199 / 208 vs 204.3; P04 142 / 145 / 140 vs 139.9 | **P20 12–13 no (−£12.3 / −£5.3)**; 14 yes; P04 yes (13 Jan +£5.1, was −£2.7) |
| 19–24 Jan | London Art Fair; Arsenal v Newcastle 23 | BDC N1 / Emirates | 13 EW, 19 EW | −8.7 to −3.3 (soft) | 185–196 vs 180.2 / 179.8; 24 Jan 178 / 178 | yes, except 24 Jan (−£2.2 / −£1.8) |
| 23–24 Jan | MegaCon | ExCeL | P20, P04 | P20 +4.5 / +3.8 | P20 232 / 213 vs 217.1; P04 144 / 138 vs 139.4 | 23 yes; **24 no (−£4.1 / −£1.4)** |
| 27 Jan | Arsenal v Sabah; Genomics 27–28 | Emirates / ExCeL | 13 EW | +3.7 | 188 vs 182.6 | yes |
| **8–12 Feb** (7 Feb per ExCeL) | **Cisco Live** | ExCeL | P20, P04 | P20 +6.8 / +3.9 / +3.3 / +2.4 / +0.5; Barking +7.3 / +7.3 / +6.1 / −0.6 / −2.7 | **P20 242 / 222 / 224 / 224 / 244 vs 245.1**; **P04 154 / 152 / 152 / 150 / 161 vs 161.9** | **no on all 10** (P20 −£69.5 in total; P04 −£40.5) |
| 14 Feb | Valentine's / England v France (15:10) | – / Twickenham | P05; P13 | P05 +0.1; SB −2.9 | P05 450 vs 461.3 (`final_price`); P13 219 vs 201.8 (`final_price`) | P05 no (−£11.3); P13 yes |
| 20 Feb | England v Italy | Twickenham | P13 | +4.4 | 223 vs 218.5 (`final_price`) | yes |
| 24–28 Feb | NoVacancy 24–25; motor shows 26–28 (new to the count) | ExCeL | P20, P04 | P20 +2.7 to −4.4 | P20 242 / 240 / 249 / 251 / 229 vs 252.5; P04 172 / 182 / 185 / 188 / 176 vs 182.9 (all `final_price`) | P20 no on 5 (−£51.5); P04 no on 24, 25 and 28 (−£18.7) |

## 5. Missed compression (same method and 17 Nov event set; nights 16 Dec – 17 Jan)
`analyse15.py` (cut-off 16 Dec, the first date in today's `prices.csv`); `cmp15.py` compares `m14/out14.txt` with `m15/out15.txt`. All 6 nights are bookable (`available=True`).

| Ref | Night | Event | Ours 15 Dec (14 Dec) | Fortnight (14 Dec) | Gap £ (14 Dec) |
|---|---|---|---|---|---|
| **P11** | **16 Dec** | Darts R1 | 177 (180) | 220.6 (221.0) | **43.6** (41.0) |
| **P11** | **17 Dec** | Darts R1 | 194 (194) | 220.6 (221.0) | **26.6** (27.0) |
| **P20** | **16 Dec** | Darkness O2 / Horse Show block | 238 (244) | 285.4 (280.4) | **47.4** (36.4) |
| P11 | 23 Dec | Darts R2 | 220 (220) | 220.6 (221.0) | 0.6 (1.0) |
| P11 | 24 Dec | "Darts" block 23–25 Dec (no play on 24 Dec) | 215 (214) | 220.6 (221.0) | 5.6 (7.0) |
| P11 | 3 Jan | Darts final | 146 (153) | 159.4 (169.6) | 13.4 (16.6) |
| | | **Total, same event set** | | | **6 nights / £137.2** (14 Dec **7 / £176.0**) |
| | | Verified venue-event nights only (excluding P11 24 Dec) | | | **5 / £131.6** (14 Dec 6 / £169.0) |

**Change vs yesterday: the headline fell £38.8 and the venue-event-only figure fell £37.4. That is not an improvement.**
- **P11 15 Dec (£47.0 yesterday) left the window because it is tonight.** It is still unsold at £170 (`final_price`) against the same fortnight: **£50.6**.
- **Like-for-like (yesterday's other six nights): £129.0 → £137.2 (+£8.2).** Venue-event only: £122.0 → £131.6 (+£9.6).
  - **P20 16 Dec +£11.0.** Price 244 → 238 (Reyhan −5% replacing −2%), +£6; fortnight +£5.0.
  - **P11 16 Dec +£2.6.** Reyhan −4% replacing −2%, −£3 on price.
  - P11 3 Jan −£3.2. The price fell £7 (OBA band), but the fortnight fell £10.2 because the same engine cut lowered its January neighbours.
  - Other fortnights −£0.4.
- **Price effect +£15, fortnight effect −£6.8.** Every price-side worsening is Reyhan's 14 Dec DSOs or the OBA re-rating. The market did not cause any of it.
- **Including tonight on the same basis:** 7 nights / £187.8.

**Not counted** (outside the 17 Nov set):
- **P11 15 Dec tonight £50.6.**
- **P20 15 Dec Don Toliver £30.5** (yday £21.0; Reyhan −5%).
- **EW 20 Dec: 13 EW £11.6, 19 EW £8.5** (Arsenal date now in conflict; Amr Diab is O2 and only proximity-mapped).
- **EAG: P20 12 / 13 Jan £12.3 / £5.3** (yday 12 / 14 Jan £7.8 / £0.8). P04 is now priced (13 Jan +£5.1).
- MegaCon 24 Jan: P20 £4.1, P04 £1.4.
- **Cisco Live: P20 8–12 Feb £69.5 (yday 9–11 Feb £44.7); P04 8–12 Feb £40.5 (yday £40.0).**
- Art Fair 24 Jan EW £2.2 / £1.8.
- P05 14 Feb £11.3 (`final_price`).
- ExCeL 24–28 Feb: P20 £51.5, P04 £18.7 (`final_price`, newly listed events).

**Larger under-market items outside the headline:**
- P11 darts 15–18 Dec: −£178 vs P50.
- **P11 January: under P50 on 29 of 29 (−£884, yday −£781) and under P25 on 11.**
- P13 3–14 Jan: both halves are under the mixed P50; 14 Jan ≈ £35–38 under.
- P06 24–26 Dec under P50 (numbers only).

**Priced above the market:**
- Scott Ellis 29–31 Dec: 1.59× P50, over P90 on 31 Dec only.
- 19 EW 30–31 Dec over P75.
- 13 EW 24–28 Dec over P50 on 5 of 5.
- P20 26 Dec 518 vs P90 410.
- P05 29 Dec orphan 2,463 vs P90 990.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived list prices). Daily percentiles mix bedroom counts, so all "est. matched" figures are estimates. P03 3 BR n = 28; N1 2 BR n = 47. No Market Dashboard or Competitor Listings were pulled. Not pulled: 3593001 (same compset as 3593000), 3090701 (same as 3064856), P14, P09, P02/P07/P08/P10, P15–P19.
2. **Causes:**
   - `reason` was pulled only for P05 4 Jan, P11 4 Jan, 13 EW 8 Jan, Scott Ellis 29 Dec and P20 3 Jan. Yesterday's OBA values for those dates (≈ −10% / +10%) are back-calculated (inference).
   - The OBA band table was read for 13 EW only; P11, P20, P05, Scott Ellis and 19 EW are assumed to use the same structure (NOT CHECKED).
   - 13 EW 27 Dec +16%, P04 20–21 Dec (up despite a deeper DSO) and P13 13 Jan were not decomposed.
3. **Forecasts** for 30 Dec and 14 Jan are estimates. Yesterday's 13 Jan method hit only 2 of 7 because the OBA band re-rated at the same refresh, so today's 14 Jan figures carry the same risk.
4. **Process:** two PriceLabs calls (neighbourhood data for 3588993 and 3593000) were sent in one message, against the one-at-a-time rule. Both were read-only and returned correct listing IDs.
5. **Events:** these are domain-restricted search summaries; `www.theo2.co.uk` and `www.pdc.tv` do not resolve for WebFetch. Open conflicts:
   - **Arsenal v Man Utd 19 vs 20 Dec (new).**
   - Cisco Live 7 vs 8 Feb start (new).
   - Greg Davies 16 vs 17 Dec listing (new).
   - Newcastle KO 15:00 vs 17:30.
   - Amr Diab 19 vs 20 Dec listing.

   The Don Toliver conflict did not reproduce today. Not re-checked today: the BDC Art Fair, Arsenal v Sabah and the darts QF date. No attendance figures.
6. **Confirm-or-revert items, not market findings:**
   - P11 14–16 Dec now −4% (second step down from the policy +5% darts override).
   - Scott Ellis 31 Dec +25% min 3 and 29–30 Dec +5% min 4.
   - P05 12–31 Jan −5% (new) and 4–7 Jan −5%.
   - P12 still being priced after handback (15–17 Dec −5%).
   - P20 14–16 Dec −5%; P04 20–21 Dec −5%.
   - P05 / P13 14 Dec +150% / +50% min 1.
   - January cuts (−4% to −6% DSOs) on units already under P50 (P11, P13).
