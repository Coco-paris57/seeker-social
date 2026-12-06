# Market & demand calendar: run D = 2026-12-06 (window 6 Dec 2026 – 6 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07 (numbers only), P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. **P12:** policy still says last managed night 13 Dec, so P12 is shown both ways.
- **PriceLabs calls today** (read-only, one per message, 07:04–07:20Z; no write, sync or refresh tool):
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3064196 (P11), 3064856 (P13), 2699998 (P12), 3593000 (N1), 3588993, 3166592 (P05), 3562176 (P04), 3547481 (P20), 3288517 (P06), 3320302 (P01). Each checked: listing_id matches, `all_operations_ok=true`, source NL, 540 stay dates from 9 Jun 2026. Saved as `scratchpad/m06/neigh_<id>.json`.
  - `get_user_logs` (listing, 5–6 Dec): **8 entries**; the only new one since yesterday's run is **Reyhan, 6 Dec 00:01:40Z, P11 DSO 8–16 Dec, percent, no price value, min 3** (also copied to the P11 Vrbo child).
  - `get_listing_date_overrides` P11 (6 Dec – 28 Feb).
  - `get_listing_prices reason=true`: P11 8–17 Dec (refresh 00:05:05Z); P13 3064856 15 Dec (06:33:06Z); P04 21 Dec (00:28:02Z).
- **`market.csv`:** `data/snapshots/2026-12-06/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 5 Dec (md5 of first 168 lines = 5 Dec file, `5220ed49…`) and appended **11 rows** (same 9 compsets + N1 1 BR / 2 BR) → **179 lines** (`scratchpad/m06/wmarket06.py`).
- **Prices:** `prices.csv` 6 Dec, column `pricelabs_price`, covers **7 Dec – 4 Feb**. "yday" = 5 Dec `prices.csv`. PriceLabs = Smoobu within £2 on open nights (pull notes).
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). **[pull]** = occupancy change vs the 5 Dec pull. Compression ≥ +5, soft ≤ −2.
- **est. matched** = mixed daily P50 × (bedroom summary P50 ÷ mean mixed P50 6 Dec – 3 Jan); factors (`fac06.txt`): P04 1.05, P13 0.87, P11 1.05, P05 1.17, P20 1.11, P12 0.91, 3588993 0.97, P06 0.98, P01 1.12, N1 1 BR 0.88. **All est. matched values are estimates.**
- **Fortnight method unchanged** (`analyse06.py`, `cmp06.py` = 5 Dec scripts with cut-off moved to 7 Dec, the first date in `prices.csv`). Outputs in `scratchpad/m06/`: `out06.txt`, `cmp06.txt`, `extra06.txt`, `ew06.txt`, `f1821.txt`, `q1.txt`, `q3.txt`, `q5.txt`.

## 1. Submarket table
Price columns P25 / **P50 / P75** (n) from the 6 Dec `market.csv` rows (`p25`–`p75`, PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ = `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 6 Dec). Our occ = `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (5 Dec) | P25 / **P50 / P75** £ (n) | P50 5 Dec | Our occ 30/60 (5 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 53 / 36% (53 / 36) | 139 / **173 / 213** (186) | 173 | 43 / 22% (47 / 23); 23 / 12% (27 / 13) |
| **Camden** | **P11** | 2 | 48 / 32% (49 / 32) | 234 / **294 / 328** (177) | 294 | **47 / 23% (67 / 33)** |
| Shepherd's Bush | P13 | 2 | 49 / 31% (49 / 31) | 184 / **215 / 267** (113) | 214 | 60 / 30% (63 / 32) |
| St John's Wood | P05 | 4 | 51 / 34% (52 / 35) | 450 / **567 / 694** (96) | 567 | 77 / 43% (80 / 45) |
| NW8 | 3588993 Scott Ellis | 3 | 47 / 29% (48 / 30) | 313 / **380 / 476** (141) | 380 | 40 / 20% (43 / 22) |
| Barking | P04 | 2 | 29 / 18% (29 / 18) | 140 / **172 / 212** (91) | 172 | 63 / 32% |
| Canary Wharf | P20 | 2 | 41 / 26% (42 / 27) | 215 / **252 / 314** (150) | 253 | 73 / 37% (77 / 38) |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 41 / 26% (43 / 28) | 219 / **262 / 329** (145) | 263 | 100%* |
| Mile End | P12 | 2 | 45 / 30% (46 / 30) | 163 / **204 / 232** (122) | 203 | 57 / 30% (57 / 32) |
| Marylebone (numbers only) | P06 | 2 | 50 / 33% (51 / 35) | 322 / **415 / 532** (212) | 415 | 90 / 95%* |
| Primrose Hill (numbers only) | P14 | 1 | 45 / 29% (`pl_kpis` only) | no row | – | 0 / 0% |
| Bayswater / Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P03 / P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 56/39, 51/33, 28/18, 52/35, 43/27, 35/22 | no row | – | * |

\* Handback or block. P15–P19 not in PriceLabs.

**Markets flat overnight:** bedroom P50s −£1 to +£1; market occ 30 −2 to 0 points. The only material own-occupancy move is **P11 67 → 47%** (the cancelled 9–14 Dec Booking.com stay).

### Demand by submarket and period (6 Dec pull)
Mean market occ, (mean Δ vs STLY), mean mixed P50, [occ change vs 5 Dec pull].

| Submarket (ref) | 7–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 0–2 BR (Eagle Wharf) | 57.7% (+3.0), £191 [+0.9] | 53.9% (−3.0), £212 | 22.3% (−1.3), £171 | 13.8% (**−5.3**), £175 | 11.5% (−2.2), £187 |
| Camden (P11) | 45.2% (−1.1), £262 [+1.4] | 53.4% (−3.1), £331 | 19.8% (+4.1), £201 | 14.4% (+6.0), £223 | 14.3% (+12.1), £241 |
| Shepherd's Bush (P13) | 47.0% (−0.5), £233 [**−1.1**] | **62.0% (+6.9)**, £293 [−1.3] | 14.4% (+1.5), £201 [−1.2] | 9.2% (+3.4), £208 | 9.9% (+8.2), £215 |
| St John's Wood 3–5 BR (P05) | 51.4% (+1.6), £454 [+2.2] | 61.4% (0.0), £586 [+2.4] | 21.5% (+5.1), £347 | 15.4% (+5.8), £366 | 13.6% (+9.7), £391 |
| NW8 2–4 BR (3588993) | 47.8% (**+6.8**), £368 | 56.8% (−0.8), £464 [+1.9] | 16.8% (+4.5), £286 | 11.3% (+3.3), £298 | 9.7% (+6.8), £323 |
| Barking (P04) | 29.0% (+4.0), £161 | 41.9% (**+12.0**), £174 [+1.3] | 6.5% (+0.6), £150 | 4.4% (+0.4), £155 | 3.3% (+2.7), £155 |
| Canary Wharf (P20) | 43.4% (−1.9), £220 | 46.0% (+3.1), £247 | 14.8% (**+5.4**), £195 | 7.2% (+2.6), £211 | 3.8% (−2.2), £214 |
| Mile End (P12) | 40.8% (−3.5), £216 [+1.2] | 40.7% (**−19.2**), £248 | 15.0% (**−6.8**), £189 | 11.5% (+0.3), £200 | 9.9% (+2.5), £210 |
| Marylebone (P06) | 51.6% (+5.6), £408 | 53.0% (−4.6), £483 | 17.3% (+0.5), £310 | 12.4% (+3.0), £336 | 10.4% (+5.8), £349 |

Shape unchanged from 5 Dec. Mile End still weakest for Christmas/NYE and January; Barking and Shepherd's Bush lead Christmas; Canary Wharf and St John's Wood lead January. Shepherd's Bush pre-Christmas occupancy slipped 1.1 points vs the 5 Dec pull (18–22 Dec −1.5 to −2.8).

## 2. The new common 21 Dec drop (and 18–20 Dec): market demand did NOT change
**21 Dec, PriceLabs yday → today** (`q1.txt`):

| Ref | 21 Dec | Status | Occ [pull] | Δ STLY | Mixed P50 (yday) |
|---|---|---|---|---|---|
| P13 3064856 / twin 3090701 | **271 → 187 (−31%)** / 301 → 228 | **open / open** | −2.8 | +4.7 | 251 (251) |
| P04 | **201 → 163 (−19%)** | **open** | +1.0 | +4.8 | 163 (163) |
| P05 (orphan, numbers only) | 2105 → 1908 | open, min 1 | +1.1 | +1.6 | 519 (520) |
| 13 EW / 19 EW | 227 → 214 / 202 → 202 | open | +1.1 | +7.3 | 193 (194) |
| P12 | 308 → 303 | open | −0.6 | −10.9 | 219 (213) |
| 3588993 | 469 → 358 | Booked | 0.0 | +0.6 | 403 (404) |
| P11 / P20 | 251 → 217 / 312 → 282 | Booked | −0.2 / 0.0 | −4.4 / −6.7 | 279 / 221 |
| P06 / P02 | 397 → 322 / 163 → 151 | Blocked | +0.7 / – | +8.1 / – | 440 |

- **Market on 21 Dec: occupancy −2.8 to +1.1 points vs the 5 Dec pull; mixed P50 −£1 to +£6.** No demand change.
- **18–20 Dec today:** occupancy vs 5 Dec pull −2.3 to +1.6; P50 −£4 to +£2. 18–20 Dec held their earlier drop (P13 3064856 fell a further ~8%: 196/209/200 → 180/192/184 — that is the P13 occupancy factor, section 3c, not the market).
- **Cause = engine lead-time band, rolling one night per day.** P04 21 Dec `reason` (refresh 00:28:02Z): seasonality −2%, demand **+0%**, **Occupancy Based Adjustment −15%**, DSO −3% (Reyhan's 6–26 Dec), = 163 (last 201); date tagged `holiday_events: "Pre Christmas Season"`. 21 Dec is exactly 15 days out today, as 20 Dec was yesterday and 18–19 Dec on 4 Dec. **Inference: 22 Dec will drop tomorrow on listings with low own occupancy** (to be checked tomorrow, not a fact). Yesterday's P20 20 Dec breakdown showed demand −10%; the two mechanisms are not the same on every listing.
- **No user edit explains 21 Dec** (`get_user_logs` 5–6 Dec: nothing on P13, P04 21 Dec beyond the 5 Dec −3%, 3588993, P05, P06, P20, EW).

**Open nights 18–21 Dec vs the 18–21 Dec block fortnight (11–17 + 22–25 Dec, `f1821.txt`):**

| Open night | Ours (yday) | Fortnight | Gap | Δ STLY | Mixed P25 / P50 |
|---|---|---|---|---|---|
| P13 3064856 18 / 19 / 20 / 21 | 180 / 192 / 184 / 187 (196 / 209 / 200 / 271) | 207.6 | **−27.6 / −15.6 / −23.6 / −20.6** | +3.0 / +7.0 / +10.4 / +4.7 | 197–208 / 243–252 (all 4 under P25) |
| 3588993 18 / 20 | 365 / 349 | 390.5 | **−25.5 / −41.5** | +6.1 / +4.5 | 300–307 / 391–394 |
| P04 20 / 21 | 162 / 163 | 170.9 | −8.9 / −7.9 | +10.6 / +4.8 | 126–130 / 161–163 (at P50) |
| 13 EW 20 / 21 | 222 / 214 | 231.3 | −9.3 / −17.3 | +11.9 / +7.3 | above P50 190 / 193, just under P75 225 / 230 |
| 19 EW 20 / 21 | 209 / 202 | 214.0 | −5.0 / −12.0 | +11.9 / +7.3 | above P50 190 / 193 |
| P11 18 Dec | 213 (246) | 220.7 | −7.7 | −2.2 | under P25 222 |
| P12 20 Dec | 276 | 297.5 | −21.5 | −1.1 | above P75 269 (not compression) |
| Twin 3090701, 3588993 19 Dec, EW 18–19, P20 18 Dec | – | – | priced | – | – |

## 3. Existing units

### 3a. P11 Camden: cancellation, reopened 9–13 Dec, darts, 8 Dec, January
**What happened overnight (facts):**
- `reservations.csv`: Booking.com **9–14 Dec, 5 n, £863.61 (£172.72/n), commission £182.27, made 14 Nov — status `cancelled`.** Whether any cancellation fee was paid is **NOT CHECKED** (the row still carries the original total and commission; the Booking.com reservation page was not read).
- **Reyhan, 6 Dec 00:01:40Z** (`get_user_logs`; confirmed in `get_listing_date_overrides`, `updated_at` 6 Dec 00:01:40): 8–16 Dec now carry **min stay 3 and no price adjustment**. This removed the **8 Dec +50% / min 1** and the **14–16 Dec −7%** (5 Dec pricelabs section). 17–18 Dec stay at −5% (updated 2 Dec).
  - Policy `listing_facts.P11.darts_override_24oct`: Corentin, 24 Oct: "leave the darts override as it is (+5%)", for darts nights 13–17 Dec. 13–16 Dec are now 0% and 17 Dec −5%. **To Corentin as "confirm or revert", not a new proposal.** Dropping the −7% is in line with "cut PriceLabs discounts".
- **Engine (`reason=true`, refresh 00:05:05Z): Occupancy Based Adjustment −20% on every night 8–17 Dec** (own occ next 30 67 → 47%). Examples: 14 Dec base 286 → seasonality −9% (262) → demand −20% (209) → OBA −20% = **167**; 11 Dec demand +19% (306) → OBA −20% = 244; 8 Dec seasonality −10%, demand −2%, OBA −20% = 201. Yesterday's OBA value was not pulled (NOT CHECKED); by back-calculation the step is roughly −15 points (estimate).
- Net: removing the −7% did not offset the −20% OBA, so darts fell a further 8–15%.

| Nights | Ours today (yday) | Mixed P25 / **P50** / P75; est. matched (×1.05) | Occ; Δ STLY; [pull] | Read |
|---|---|---|---|---|
| **8 Dec** (Tue, min 3) | **201** (277, +50% min 1) | 194 / **250** / 298; ≈ 262 | 60.7%; **+7.3**; **[+6.0]** | compression signal; £49 under P50 |
| **9–13 Dec reopened** (5 n) | 204 / 209 / 244 / 250 / 184 = **£1,091** (booked-night prices £1,207) | 1,038 / **1,293** / 1,542; ≈ 1,358 | 42.6–62.8%; +4.7 / −0.4 / +2.4 / −1.5 / +0.4; [+4.4 / +3.1 / +1.5 / +0.3 / +0.6] | normal demand, picking up; **−£202 vs P50**, +£53 over P25 |
| vs the cancelled stay | £863.61 gross for the same 5 n (£172.72/n) | | | today's list is +£227 over what the cancelled stay paid (before Booking.com markup/promotions) |
| **Darts 14–18 Dec** (5 n) | 167 / 171 / 174 / 176 / 213 = **£901** (£1,011) | 972 / **1,224** / 1,524; ≈ 1,285 | 28.5–40.4%; −6.8 / −5.7 / −5.6 / −4.0 / −2.2 | soft market; **under P25 on all 5 nights (−£71)**, −£323 vs P50 |
| 8–18 Dec all open (11 n) | **£2,193** (£2,495) | 2,204 / **2,767** / 3,364; ≈ 2,905 | | −£574 vs P50, −£11 vs P25 |
| 23–25 Dec | 276 / 255 / 261 = £792 (£785) | 670 / **874** / 1,149 | +0.7 / −1.8 / −12.8 | −£82 vs P50 |
| 3 Jan darts final | 175 (178) | 172 / 217 / 273 | +1.1 | priced vs fortnight 168.7 |
| **January 4–31** (28 open, −8% DSO) | **£4,626** (£4,596) | 4,559 / **5,559** / 7,184; ≈ 5,837 | Δ +4.1 avg over 2–31 Jan (q3); +7 to +10 on 8–9, 20, 22–23 Jan | **28 of 28 under P50 (−£933)**, +£67 over P25 |

**Where P11 should sit against the Camden market (market evidence; levers are for the pricelabs agent / Corentin):**
- **8–13 Dec (6 n, 2–7 days out):** Camden is at or ahead of STLY and picked up 0.3–6.0 points overnight. The market supports the **mixed P50: 8 Dec ≈ £250; 9–13 Dec ≈ £1,293 (est. 2 BR ≈ £1,358)**, i.e. **+£49 and +£202** over today's list. Today P11 sits just above P25 only because of the −20% OBA, a self-occupancy factor, not a market signal.
- **Darts 14–18 Dec:** Camden is 2–7 points behind STLY (no darts lift in the data), so P75 is not supported, but **at least P25 (£972, +£71)** and up to P50 (£1,224) is. Today's £901 is below every Camden 2–3 BR quartile.
- **January:** Camden is +4.1 vs STLY across January; P11 is 28/28 nights under P50 (−£933) with the −8% DSO on top of the engine. The DSO is a PriceLabs discount (Corentin direction: cut PriceLabs discounts).

### 3b. P12 Mile End (handback-aware and continuing)
- Policy: last managed night **13 Dec**. `prices.csv`: 13–14 Dec Booked; **15–27 Dec still `available=True`** in Smoobu (min 3; 26–27 min 2). No P12 entry in `get_user_logs` 5–6 Dec. Who reopened / whether Airbnb sells it: NOT CHECKED here (channel agent).
- **Handback-aware:** 15–27 Dec should not be on sale; no opportunity is counted.
- **Continuing view, 15–27 Dec (13 open):**

| Nights | Ours (yday) | Mixed P25 / **P50** / P75 | est. 2 BR (×0.91) | Occ; Δ |
|---|---|---|---|---|
| 15–17 Dec | 263 / 261 / 273 = £797 (£801) | 511 / **628** / 782 | 571 | 27.4%; −6.0 / −9.8 / −8.7 |
| 18–20 Dec | 294 / 300 / 276 = £870 (£875) | 548 / **660** / 828 | 601 | 37.7%; −0.8 / +0.5 / −1.1 |
| 21–25 Dec | 303 / 301 / 307 / 308 / 307 = £1,526 (£1,547) | 928 / **1,149** / 1,429 | 1,046 | 31.4%; −10.9 / −15.3 / −21.0 / −21.1 / −25.4 |
| 26–27 Dec | 322 / 328 = £650 (£656) | 407 / **476** / 594 | 433 | 35.8%; −25.9 / −29.1 |
| **All 13** | **£3,843** (£3,879) | 2,394 / **2,913** / 3,633 | **2,651** | 32.6%; **Δ avg −13.4** |

- **Above the Mile End mixed P75 on 12 of 13 nights (+£210 total), +£930 over the mixed P50, +£1,192 over est. 2 BR**, in the softest Christmas submarket we track. If P12 continues these nights are unlikely to sell at these levels; if the handback stands they should be closed.
- January 6–31 (26 open): £5,420 (£5,430) vs mixed P50 £4,881 / P75 £6,142; Δ avg −6.5.

### 3c. P13 Shepherd's Bush (3064856): another ~8% cut = occupancy factor stepped −25% → −30%
- **15 Dec breakdown today** (refresh 06:33:06Z) vs yesterday's (5 Dec section): seasonality −2% (−1%), demand −9% (−8%), **Occupancy Based Adjustment −30% (−25%)**, Booking Recency (custom) −6% (−6%), DSO +3% (+3%) → **164 (178)**. The payload's `optimal_price` is **232**. Own occ next 30 63 → 60%. No edit logged on either ID.
- 3064856 **13–21 Dec (9 open): £1,586** (yday £1,790, **−£204**) vs Shepherd's Bush mixed P25 **£1,750 (−£164; under P25 on 9 of 9 nights)**, P50 £2,083 (−£497), est. matched £1,812 (−£226). Twin 3090701: £1,934 (yday £2,029), under P50 on 8 of 9, never under P25.
- **18–21 Dec (Δ +3.0 / +7.0 / +10.4 / +4.7): 180 / 192 / 184 / 187 = £743 vs P25 £815 / P50 £995.** This remains the clearest under-market pricing in the account, on Shepherd's Bush's strongest pre-Christmas nights. The twin listing is now ~22% dearer on the same nights (220 / 234 / 224 / 228).
- 9 Dec orphan 131 (yday 143), min 2. 3–29 Jan £5,059 (£5,046): −£333 vs P50, 24 of 27 under P50; January unaffected.
- 14 Feb England v France: 228 (neighbourhood `final_price`) vs fortnight 226.2: priced. Mixed P50 211; Δ −0.4.

### 3d. Eagle Wharf N1 (unmapped; base 295, min 165)
- **13 EW (3593000):** prices flat overnight (±£2) except 21 Dec 227 → 214 (band) and 22 Dec 218 → 225. Own occ 30 47 → 43%.
- **19 EW (3593001): 13–20 Dec down ~6%** (213/202/205/212/213/239/249/222 → 201/191/194/201/202/227/236/209); own occ 30 27 → 23%. No edit logged; consistent with an occupancy step (cause NOT CHECKED: no `reason` pulled). 13 and 19 are no longer identical on these nights (30 of 60 dates identical).
- Market: N1 1 BR P50 173; mixed 0–2 BR daily P50 179–208 on 13–31 Dec; Δ +5.8 to +11.9 on 16–21 Dec. **Both units sit between the mixed P50 and P75:** 19 EW 13–20 Dec £1,661 vs P50 £1,499 / P75 £1,806; 13 EW 15–21 Dec £1,563 vs P50 £1,331 / P75 £1,597; 13 EW 23–27 Dec £1,211 vs P50 £1,012 / P75 £1,240. Open 7 Dec – 31 Jan: 13 EW 44 n £8,937 (P50 £7,866); 19 EW 50 n £10,151 (P50 £9,099).
- **20 Dec Arsenal v Man Utd (Sun 16:30, Δ +11.9):** 13 EW 222 vs fortnight 226.5 (**−£4.5**; yday −£3.8); 19 EW 209 vs 209.6 (**−£0.6**; yday priced).
- **13 Dec Arsenal v Bournemouth now VERIFIED (Sun 13 Dec 14:00):** 19 EW 201 vs fortnight 215.1 (**−£14.1**), Δ −0.5 (normal demand). 13 EW booked.
- 19 EW NYE 28 Dec – 2 Jan: £1,607 vs mixed P50 £1,268 / P75 £1,636; Δ −3.6 to +1.8.
- London Art Fair 19–24 Jan (soft, Δ −6.4 to −0.2): both 184–200 vs fortnight 188.2; 24 Jan −£4.2.

### 3e. P05, Scott Ellis NYE, P20, P14 (numbers only)
- **P05** (4 BR P50 567): 7–8 Dec 431 / 430, 13–14 Dec 450 / 437 (min 2) vs mixed P50 429 / 420 / 401 / 403. Orphans 21 Dec **1,908** (yday 2,105) and 29 Dec **2,490** (2,461), min 1. January (25 open) £8,894 (£8,811) vs mixed P50 £8,557, est. 4 BR ≈ £10,012. Valentine's 13–16 Feb (`final_price`): 463 / 431 / 420 / 428; 14 Feb 431 vs fortnight 438.6 (−£7.6; yday −£9.6); Δ +8.4 / +2.7 / −2.5 / −1.4.
- **3588993 Scott Ellis NYE 29 Dec – 3 Jan: 680 / 653 / 653 / 533 / 501 / 354 = £3,374** (yday £3,526, −£152, no edit logged) vs NW8 mixed P50 £2,525 (+£849), P75 £3,190 (+£184), est. 3 BR £2,449. Δ −4.8 / −3.6 / +3.2 / +10.9 / +8.5 / +5.4. 21 Dec 469 → 358 is now Booked.
- **P20:** 14–17 Dec 281 / 281 / 276 / 319 = £1,157 vs mixed P75 £1,057 (+£100), Δ −7.2 to −8.6; 18 Dec 335 (Horse Show; Kasabian O2); 26 Dec orphan 611 (mixed P75 317); 3–31 Jan £6,297 vs P50 £5,623 / est. £6,242; EAG 12–14 Jan 210 / 217 / 207. Own occ 30 77 → 73%.
- **P14:** 60 of 60 nights (7 Dec – 4 Feb) open at **565 every night**, sum £33,900; min 3 (36 n) / 4 (24 n). `listing_data`: base 565, min 565, recommended **523** (yday 503), push 06:21:32Z. `pl_kpis`: own occ 0 / 0%; market 45 / 29%.
- P06 (numbers only): open 7 Dec 257, 12 Dec 510 (Δ +5.1 / +9.6).

## 4. Demand calendar, next 90 days (6 Dec – 6 Mar)
**Re-checked 6 Dec 2026 ~07:15Z by WebSearch restricted to venue / organiser / official domains** (search summaries, not page reads). WebFetch of www.alexandrapalace.com failed ENOTFOUND (not allowed in this session's network settings). Attendance: only the Ally Pally FAQ is reported (via search summary) to say the darts is "expected to draw a record 180,000 tickets"; not page-read.

| Event | Dates (checked 6 Dec) | Sources |
|---|---|---|
| World Darts Championship, Alexandra Palace | **Fri 11 Dec – Sun 3 Jan**; Round One 11–23 Dec; R3 from 27 Dec; R4 29–30 Dec; QF 1 Jan; SF Sat 2 Jan 19:30; final Sun 3 Jan 20:00. Conflict: a PDC page says 4 Jan | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [FAQs](https://www.alexandrapalace.com/faqs/), [PDC FAQ](https://identity.pdc.tv/wcfaq) |
| London International Horse Show, ExCeL | **Thu 17 – Mon 21 Dec** (FEI schedule 16–21) | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [FEI PDF](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) |
| Arsenal v Bournemouth, Emirates | **Sun 13 Dec 14:00** (moved from Sat 12 Dec; now VERIFIED) | [ticket info](https://www.arsenal.com/ticket-information/ticket-information-arsenal-v-bournemouth-aBvk41F5eulB), [residents](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents) |
| Arsenal v Man Utd, Emirates | **Sun 20 Dec 16:30** (moved from Sat 19) | [rearranged](https://www.arsenal.com/news/four-premier-league-games-in-december-rearranged-aEZa13B0GnMw) |
| The O2 arena | Jingle Bell Ball 5–6 Dec; Bryson Tiller 7; Ocean Colour Scene 9; Pete Tong 11–12; RnB Winter Ball 13; McLaren LIVE 14; Darkness 16; Greg Davies 17; Kasabian 18; Disney On Ice 24 Dec – 3 Jan; Hot Wheels 9–10 Jan; Anirudh 15–16 Jan; FFDP 27 Jan / A Boogie 28 Jan (conflicts with 5 Dec: FFDP 14 Dec, A Boogie 27 Jan). Kehlani 8 Dec still absent (UNVERIFIED) | [O2](https://www.theo2.co.uk/events/venue/the-o2-arena) |
| NYE fireworks | **Thu 31 Dec 20:00 – Fri 1 Jan 00:30**; Ticketmaster only; final batch on sale; resale from 10:00 Mon 7 Dec | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| EAG Expo / EAG360, ExCeL | **Tue 12 – Thu 14 Jan** (one metadata field says 14 Feb: error) | [ExCeL](https://www.excel.london/whats-on/eag-expo-2026), [eagexpo.com](https://www.eagexpo.com/) |
| London Art Fair, BDC N1 | **19–24 Jan** (preview Tue 19; public 20–24) | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [fair](https://www.londonartfair.co.uk/) |
| England v France, Allianz Stadium | **Sun 14 Feb 15:10** (ticketing key-timings still "TBC") | [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027), [Six Nations](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-france-14022027-1510/build-up) |
| Not re-checked today (carried, UNVERIFIED today) | West Ham home games (8, 12, 26 Dec, 21 Feb); BDC FOCUS/GIANT 7–8 Dec, droidcon 10–11 Dec, Adventure Travel Show 9–10 Jan, Garden Press 16 Feb, Workspace Design Show 24–25 Feb; MegaCon ExCeL 23–24 Jan; Cisco Live ExCeL 8–12 Feb; Arsenal Brentford 5 Jan, Newcastle 23 Jan | – |

**VENUES** (`seeker-estates/build/properties.py`, md5 `f739399a…`, unchanged): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Regent's Park → P05, P06, P14, P17; Emirates → P08. P20, P12, 3588993 and Eagle Wharf are not in VENUES (mapped by proximity).

| Nights | Event | Venue | Open properties | Effect (Δ) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| 8 Dec | Kehlani (UNVERIFIED) | O2 | P04 | +3.8 | 148 vs 148.2 | no (−£0.2), unverified |
| 8 Dec | (no verified event) | – | P11 | **+7.3 [+6.0]** compression | 201 vs P50 250 | +50% removed by Reyhan; −£49 vs P50 |
| 9–13 Dec | Darts R1 from 11 Dec; Pete Tong 11–12 | Ally Pally / O2 | **P11 reopened** | −1.5 to +4.7 normal | £1,091 vs mixed P50 £1,293 | under P50 (OBA −20%) |
| 13 Dec | Arsenal v Bournemouth 14:00; RnB Winter Ball | Emirates / O2 | 19 EW; P04 | −0.5; +6.5 | 19 EW 201 vs 215.1; P04 151 vs 148.2 | 19 EW no (−£14.1, normal demand); P04 yes |
| 14–17 Dec | Darts R1; McLaren 14, Darkness 16, Greg Davies 17 | Ally Pally / O2 | P11; P20 | P11 −6.8/−5.7/−5.6/−4.0; P20 −7.9/−8.6/−7.2/−8.0 soft | P11 **167/171/174/176 vs 219.5**; P20 16 Dec **276 vs 313.3**, 17 Dec 319 | **P11 no; P20 16 Dec no**; 17 Dec yes |
| 17–21 Dec | Horse Show; Kasabian O2 18 Dec | ExCeL / O2 | P20 17–18; P04 20–21 | P20 −8.0/−1.5; P04 +10.6/+4.8 | P20 335 vs 313.3; P04 162/163 vs 153.6 (Christmas block) | yes (but P04 under its local 18–21 fortnight 170.9) |
| 18–21 Dec | pre-Christmas weekend; engine band drop | – | P13, 3588993, P11 18, P12, EW | SB +3.0/+7.0/+10.4/+4.7; NW8 +6.1/+10.8/+4.5 | section 2 | **no on P13 (4 n), 3588993 18 & 20 Dec** |
| **20 Dec** | **Arsenal v Man Utd 16:30** | Emirates | EW ×2 (P08 blocked) | **+11.9** | 13 EW 222 vs 226.5; 19 EW 209 vs 209.6 | **no (−£4.5 / −£0.6)** |
| 15–27 Dec | (P12 open if continuing) | – | P12 | Δ avg −13.4 | £3,843 vs P50 £2,913 / P75 £3,633 | over-priced vs a soft market |
| 23 Dec | Darts R1 (last night) | Ally Pally | P11 | +0.7 | 276 vs 228.2 | yes (+£47.8) |
| 24–25 Dec | Disney On Ice from 24 | O2 | P11 | −1.8 / −12.8 | 255 / 261 vs 228.2 | yes (now priced) |
| 26 Dec | Disney On Ice | O2 | P20 | −0.2 | 611 vs 320.3 | yes (orphan) |
| 27 Dec – 3 Jan | NYE (31 Dec); darts R3 – final | Embankment / Ally Pally | 19 EW 28 Dec–2 Jan; 3588993 29 Dec–3 Jan | N1 −3.6 to +1.8; NW8 −4.8 to +10.9 | 19 EW £1,607 vs P50 £1,268; 3588993 £3,374 vs P50 £2,525 | yes (above P50) |
| 3 Jan | Darts final | Ally Pally | P11 | +1.1 | 175 vs 168.7 | yes (+£6.3) |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 **+7.4 / +6.5 / +8.8**; P04 −3.5 / −1.3 / +3.6 | P20 210/217/207 vs 210.9; P04 137/139/140 vs 138.9 | **P20 12 Jan no (−£0.9), 14 Jan no (−£3.9)**; P04 12 Jan no (−£1.9) |
| 19–24 Jan | London Art Fair | BDC N1 | EW ×2 | −6.4 to −0.2 soft | 184–200 vs 188.2 | yes except 24 Jan (−£4.2 each) |
| 23–24 Jan | MegaCon (not re-checked) | ExCeL | P20 | – | 238 / 206 vs 212.9 | 24 Jan no (−£6.9) |
| 8–12 Feb | Cisco Live (not re-checked) | ExCeL | P20, P04 | – | P20 255–293 vs 249.6; P04 171–184 vs 165.9 | yes |
| **14 Feb** | **Valentine's (Sun) / England v France 15:10** | – / Twickenham | P05; P13; EW | P05 +2.7; SB −0.4; N1 −4.8 | P05 431 vs 438.6; P13 228 vs 226.2; EW 223 vs 228.7 | **P05 no (−£7.6)**; P13 yes; EW no (−£5.7, soft) |

## 5. Missed compression (same method and 17 Nov event set, nights 7 Dec – 17 Jan)
`analyse06.py`; `cmp06.py` on `m05/out05.txt` vs `m06/out06.txt`. All nights bookable (`available=True`), PriceLabs = Smoobu.

| Ref | Night | Event | Ours 6 Dec (5 Dec) | Fortnight (5 Dec) | Gap £ (5 Dec) |
|---|---|---|---|---|---|
| **P11** | **14 Dec** | Darts R1 | 167 (184) | 219.5 (248.6) | **52.5** (64.6) |
| **P11** | **15 Dec** | Darts R1 | 171 (185) | 219.5 (248.6) | **48.5** (63.6) |
| **P11** | **16 Dec** | Darts R1 | 174 (189) | 219.5 (248.6) | **45.5** (59.6) |
| **P11** | **17 Dec** | Darts R1 | 176 (207) | 219.5 (248.6) | **43.5** (41.6) |
| **P20** | **16 Dec** | Darkness / Horse Show block | 276 (279) | 313.3 (311.9) | **37.3** (32.9) |
| P04 | 8 Dec | Kehlani (UNVERIFIED) | 148 (151) | 148.2 (149.6) | 0.2 (priced −1.4) |
| ~~P04~~ | ~~6 Dec~~ | Jingle Bell Ball | – | – | passed (3.7) |
| ~~P11~~ | ~~24 Dec~~ | Darts block | 255 (252) | 228.2 (253.8) | now priced (1.8) |
| | | **Total, same event set** | | | **6 nights / £227.5** (5 Dec **7 / £267.8**) |
| | | Verified events only | | | **5 / £227.3** |

**Change vs yesterday: −1 night, −£40.3.**
- Out: P04 6 Dec passed (−£3.7); P11 24 Dec now priced (−£1.8). In: P04 8 Dec UNVERIFIED (+£0.2).
- P11 R1 gap −£39.4 (229.4 → 190.0) and P20 16 Dec +£4.4.
- **Decomposition on the 5 nights in both:** event-night prices FELL £80 (P11 −17/−14/−15/−31; P20 −3), which widens the gap; the fortnight fell £115.0 (P11 248.6 → 219.5, −£29.1 × 4, because the −20% OBA cut every P11 night; P20 +1.4), which narrows it. **Net −£35.0.**
- **Read: the headline improved only because P11's whole calendar got cheaper after the cancellation. No event night was raised.** P11 darts R1 is now £263 under the Camden mixed P50 and £62 under the P25 (Camden 4–7 points under STLY).

**Not counted** (outside the 17 Nov set, after 17 Jan, or unverified):
- **18–21 Dec engine band drop on compression nights (18–21 block fortnight):** P13 3064856 **£27.6 + £15.6 + £23.6 + £20.6 = £87.4** (Δ +3.0 to +10.4); 3588993 18 / 20 Dec **£25.5 + £41.5**; P04 20 / 21 Dec £8.9 + £7.9; 13 EW 20 / 21 Dec £9.3 + £17.3; 19 EW £5.0 + £12.0; P11 18 Dec £7.7 (Camden −2.2); P12 20 Dec £21.5 (Mile End −1.1, not compression).
- **P11 8 Dec (Δ +7.3, pull +6.0, no verified event): £49 under mixed P50.**
- 19 EW 13 Dec Arsenal v Bournemouth (now verified; Δ −0.5): £14.1. 13 EW 20 Dec Arsenal v Man Utd: £4.5; 19 EW £0.6.
- P20 EAG 12 / 14 Jan £0.9 / £3.9 (Δ +7.4 / +8.8, verified); P04 EAG 12 Jan £1.9 (Δ −3.5).
- P05 14 Feb £7.6 (method); P20 MegaCon 24 Jan £6.9 (not re-checked); EW Art Fair 24 Jan £4.2 each; EW 14 Feb £5.7 (soft).

**Larger under-market items outside the headline:**
- **P11 8–18 Dec, 11 open nights: £2,193, −£574 vs Camden mixed P50; 9–13 Dec −£202 in a market at/above STLY.**
- **P13 3064856 13–21 Dec: £1,586, under the mixed P25 on 9 of 9 nights (−£164 vs P25, −£497 vs P50).** OBA −30% plus recency −6%; engine's own `optimal_price` 232 on 15 Dec vs 164 listed.
- P11 January −£933 vs mixed P50 (28/28 nights, −8% DSO).
- P04 January £3,950 vs mixed P50 £4,190 (26/28 under, 7.3% occupancy, −4% DSO).

**Priced above a soft market:** P12 15–27 Dec (£3,843, over mixed P75 on 12/13, Δ avg −13.4); P20 14–17 Dec (+£100 over mixed P75, Δ −7 to −9); orphans P05 21 / 29 Dec (1,908 / 2,490) and P20 26 Dec (611); 3588993 29–31 Dec (NW8 −4.8 / −3.6 / +3.2).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived; summary horizon not stated). Daily percentiles mix bedroom counts (Camden 1–3 BR, SB 2–3, Mile End 2–3, P05 3–5, N1 0–2, NW8 2–4), so all est. matched / "where it should sit" figures are ESTIMATES. No Market Dashboard or Competitor Listings pulled. Not pulled: 3593001 (same coordinates as 3593000), 3090701 (uses 3064856), P14, P09, P02/P03/P07/P08/P10, P15–P19.
2. **Causes:** 21 Dec mechanism (OBA band at 15 days) confirmed on P04 only; other listings inferred. P11 yesterday's OBA value not pulled (−15-point step is a back-calculation). 19 EW −6% cause NOT CHECKED. "22 Dec drops tomorrow" is a forecast to verify.
3. **P11 cancellation:** whether Booking.com charged a cancellation fee / paid out is NOT CHECKED (reservation page not read; `reservations.csv` keeps the original total). Booking.com Standard price, promotions and Visibility Booster on 9–13 Dec are NOT CHECKED here.
4. **P12:** handback vs continuing still unconfirmed; Airbnb / Smoobu block status from 15 Dec NOT CHECKED here.
5. **Events:** domain-restricted search summaries, not page reads. www.alexandrapalace.com (ENOTFOUND today) and londonhorseshow.com, help.arsenal.com (ENOTFOUND 5 Dec) must be allowed in the session's network settings to page-read. Open conflicts: darts end 3 vs 4 Jan; O2 dates for FFDP (14 Dec vs 27 Jan) and A Boogie (27 vs 28 Jan); Kehlani absent; England v France KO "TBC" on one page; Art Fair 19 vs 20 Jan start; EAG metadata 14 Feb. West Ham, BDC events, MegaCon, Cisco, Arsenal Jan fixtures not re-checked today. Only attendance figure: Ally Pally "record 180,000 tickets" (search summary).
