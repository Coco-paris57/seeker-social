# Market & demand calendar: run D = 2026-12-03 (window 3 Dec 2026 – 3 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: P02/P03/P06/P07 intentional blocks (P06 numbers only); P14 special setup (numbers only); P13 = one flat (3064856 + 3090701); 15% / 20% stay discounts; Visibility Booster; +15% Booking.com markup and derived rate plans.
- **PriceLabs calls today (read-only, strictly one per message, no write tool), 07:20–07:27Z:**
  - `get_neighbourhood_data` (detail, future prices + occupancy), in order: 3593000 (N1), P11 3064196, P20 3547481, P04 3562176, P05 3166592, P13 3064856, P12 2699998, 3588993, P06 3288517, P01 3320302. Each checked (listing_id match, `all_operations_ok=true`, source NL, 360 stay dates from 3 Dec) and saved to `scratchpad/m03/neigh_<id>.json`. The Dispatcher's `raw/neighbourhood_P13.json` has no `future_prices`, so I pulled P13 again.
  - `get_user_logs` (listing, 2–3 Dec): **69 entries, all Reyhan, two batches: 2 Dec 12:52–12:54Z and 18:19–20:43Z.** Nothing after 20:43Z.
  - `get_pms_reservations` (smoobu) for 3593001, 3593000 and 3588993: dates, channel and amounts only. No guest fields are used.
- **`market.csv`:** `data/snapshots/2026-12-03/market.csv` did not exist. Under `.market.csv.lock` I copied it forward from 2 Dec (135 lines; md5 of the first 135 lines = the 2 Dec file, `93114c59…`). I then appended **11 rows** (same 9 compsets + N1 1 BR / 2 BR), giving 146 lines (`scratchpad/m03/wmarket03.py`).
- **Prices:** `prices.csv` 3 Dec, column `pricelabs_price`, covers **4 Dec – 1 Feb** (3 Dec is not in the file). "yday" = the 2 Dec `prices.csv`. February values = neighbourhood `final_price`. **Smoobu = PriceLabs on every P11 / P13 / P12 / P05 event night today**: all listings were pushed on the evening of 2 Dec after Reyhan's edits. Exception: P20 18 Dec is PL 375 vs Smoobu 328.
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). Daily percentiles mix bedroom counts. **"est. matched"** = mixed P50 × (summary bedroom P50 ÷ mean mixed daily P50, 4 Dec – 2 Jan). Factors today: P04 1.05, P13 0.86, P11 1.05, P05 1.14, P20 1.10, P12 0.90, 3588993 0.95, P06 0.96, **N1 1 BR 0.88 / 2 BR 1.34**. All est. matched values are **estimates**.
- **Fortnight method unchanged:** `scratchpad/m03/analyse03.py` is `m02/analyse02.py` with only the cut-off moved to 4 Dec (the first date in `prices.csv`). `cmp03.py` is `cmp02.py` with the cut-offs moved one day. Outputs: `m03/out03.txt`, `cmp03.txt`, `extra03.txt`, `ew03.txt`, `win03.txt`, `summ03.txt`.

## 1. Submarket table
Price columns: P25 / P50 / P75 / P90 (n), from the 3 Dec `market.csv` rows (`p25`–`p90`, PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ 30/60 = `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 3 Dec). Our occ = `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (2 Dec) | P25 / **P50 / P75** / P90 £ (n) | P50 2 Dec | Our occ 30/60 |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 7EH | 3593000 13 / 3593001 19 Eagle Wharf (unmapped) | **1** | 53 / 36% (53 / 37) | 138 / **172 / 211** / 245 (186) | 172 | 27 / 17% (13); **37 / 18% (19)** |
| same, 2-bed band (sleeps 6 → reference) | | 2 | 53 / 36% | 224 / **263 / 301** / 329 (43) | 262 | – |
| Camden | P11 | 2 | 50 / 34% (50 / 34) | 233 / **295 / 328** / 390 (174) | 295 | 63 / 35% |
| Shepherd's Bush | P13 | 2 | 49 / 32% (48 / 32) | 183 / **214 / 265** / 353 (113) | 216 | 67 / 37% |
| St John's Wood (4 BR) | P05 | 4 | 52 / 36% (51 / 36) | 448 / **564 / 693** / 1,210 (96) | 564 | 77 / 47% |
| St John's Wood NW8 (3 BR) | 3588993 Scott Ellis Gardens (unmapped) | 3 | 48 / 30% (47 / 31) | 308 / **376 / 477** / 632 (145) | 378 | 53 / 27% |
| Barking | P04 | 2 | 27 / 17% (26 / 17) | 141 / **171 / 210** / 247 (91) | 171 | 63 / 37% |
| Canary Wharf | P20 | 2 | 41 / 27% (40 / 28) | 216 / **253 / 317** / 421 (147) | 253 | 80 / 43% |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 41 / 27% | 219 / **261 / 327** / 429 (143) | 262 | 100 / 100%* |
| Mile End (last night 13 Dec) | P12 | 2 | 46 / 31% (45 / 31) | 162 / **204 / 235** / 292 (120) | 204 | 70 / 85%* |
| Marylebone (numbers only) | P06 | 2 | 51 / 35% (50 / 36) | 322 / **415 / 533** / 695 (213) | 417 | 87 / 93%* |
| Primrose Hill (numbers only) | P14 | 1 | 47 / 30% (`pl_kpis` only) | no row (not pulled) | – | 0 / 0% |
| Greenwich (gone) / Islington, Hanger Lane (handed back) / Woolwich, Ladbroke Grove, Bayswater (intentional blocks) | P09 / P08, P10 / P07, P02, P03 | – | `pl_kpis` only | no row | – | * |

\* Inflated by handback or blocks. There is no `market.csv` or `pl_kpis` row for P15–P19. **Markets were flat overnight:** bedroom P50 −£2 (P13, P06, 3588993) to +£1 (N1 2 BR); market occ 30 0 to +1 point.

### Demand by submarket and period (neighbourhood daily data, 3 Dec pull)
Each cell: mean market occ, mean Δ vs STLY, mean mixed P50. [pk] = occ change vs the 2 Dec pull.

| Submarket (ref) | 4–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb |
|---|---|---|---|---|
| **N1 Hoxton/Islington 0–2 BR (Eagle Wharf)** | **58.4% (+1.2), £190** [+1.2] | 53.9% (−2.2), £211 | 22.0% (−0.7), £170 [+0.9] | 11.8% (**−7.5**), £173 |
| Camden (P11) | 48.3% (−0.3), £264 [+2.0] | 50.9% (−3.9), £330 | 18.9% (+4.0), £203 | 14.5% (+7.2), £224 |
| Shepherd's Bush (P13) | 50.9% (+6.7), £234 [+1.1] | **63.5% (+12.9)**, £288 [+2.6] | 15.6% (+4.0), £199 | 9.2% (+3.9), £206 |
| St John's Wood 3–5 BR (P05) | 51.2% (+0.1), £463 | 59.0% (+0.1), £590 [+1.5] | 21.1% (+5.3), £352 | 15.0% (+6.0), £365 |
| NW8 2–4 BR (3588993) | 49.4% (+6.9), £371 | 55.2% (−0.3), £461 | 15.7% (+5.0), £289 | 11.0% (+3.9), £299 |
| Barking (P04) | 29.1% (+1.3), £159 [+2.3] | 37.0% (+7.7), £174 | 5.7% (−0.1), £149 | 3.7% (−0.3), £157 |
| Canary Wharf (P20) | 44.4% (−1.6), £222 [+1.2] | 46.1% (+2.7), £250 | 15.5% (**+7.2**), £196 | 6.2% (+2.1), £215 |
| Canary Wharf (P01) | 43.5% (−3.8), £229 [+1.3] | 47.3% (+2.8), £261 | 14.6% (+6.3), £212 | 6.2% (+1.5), £227 |
| Mile End (P12) | 43.4% (−3.8), £220 [+1.0] | 40.9% (**−17.7**), £248 [+1.3] | 15.2% (−6.0), £200 | 11.3% (+0.2), £206 |
| Marylebone (P06) | 52.8% (+3.8), £413 | 51.5% (−4.4), £484 [+1.1] | 16.4% (+0.3), £309 | 12.3% (+3.7), £336 |

- The shape is unchanged from yesterday. **December pickup is positive everywhere ([pk] +1.0 to +2.3).** Christmas/NYE is ahead in Shepherd's Bush (+12.9) and Barking (+7.7) and behind in Mile End (−17.7). January is ahead everywhere except Mile End (−6.0) and N1 (−0.7), and strongest in Canary Wharf (+7.2 / +6.3). N1 February is the weakest of all ten (−7.5).
- Camden's December Δ improved from −2.1 to −0.3. The darts nights are still under STLY (section 3).

## 2. N1 7EH: 19 Eagle Wharf's first booking, and 13 Eagle Wharf over NYE
Both flats are still unmapped (P21/P22 is Corentin's call). Base **295 / min 165 / max 850 on both**. `recommended_base_price` is "Unavailable". **Yesterday's recommended setup (19 → 289, etc.) is not applied:** no Eagle Wharf edit is logged on 2–3 Dec.

### 19 Eagle Wharf, 7–13 Dec (6 nights): estimate left on the table
- **Facts** (`get_pms_reservations`, smoobu; `raw/prices_3593001.json`): **Airbnb**, booked **2 Dec 15:56Z**, lead time 5 days. Rental revenue **£889.92 = £148.32/n**. Total £1,039, including £150 cleaning. OTA commission £161.19 (15.5% of total).
- **N1 market on the same 6 nights, 7–12 Dec (mixed 0–2 BR, 3 Dec pull):**
  - P25 152/150/148/156/161/158 = **£925**
  - **P50 184/185/187/192/196/192 = £1,136**
  - P75 217/223/220/226/233/222 = **£1,341**
  - P90 £1,661
  - Market occ 66.0 / 66.1 / 64.0 / 66.7 / 68.4 / 70.2% (Δ +0.4 / −2.6 / −1.6 / −3.2 / −4.7 / +5.0)
  - These are December's busiest N1 nights (4–24 Dec mean 58.4%).
- **Paid £148.32/n is at or under the mixed P25 on 5 of 6 nights.** Estimates of what was left on the table:

| Reference | 6-night value | Paid £889.92 vs it |
|---|---|---|
| N1 mixed P25 | £925 | **−£35** |
| **N1 mixed P50** | **£1,136** | **−£246** |
| N1 mixed P75 | £1,341 | −£451 |
| est. 1 BR P50 (×0.88) | ≈ £1,000 | **≈ −£110** |
| est. 1 BR P75 (×0.88) | ≈ £1,180 | ≈ −£290 |
| est. 2 BR P50 (×1.34; sleeps-6 upper reference) | ≈ £1,522 | ≈ −£632 |
| PriceLabs `booked_price` 233/247/249/267/284/274 | £1,554 | −£664 (paid = **0.573×**) |

  All are estimates. **The fair range is £110 (1 BR median) to £246 (mixed median).** The flat sleeps 6, so the 2 BR reference (£632) is an upper bound.
- The 0.573× is lower than the 0.72 stack (hidden 0.9 × 20% new-listing offer). The 6-night stay is under the 7-night weekly threshold in `policy.json`, so the remaining ≈0.80 is **unexplained here (NOT CHECKED; channel agent)**.
- **Caveat on `booked_price`:** on 13 Eagle Wharf's NYE stay, the same field read £1,293 yesterday and reads £1,382 today (291/281/283/271/256). It moves, so it is not a fixed "price at booking". The 0.573× / 0.684× ratios carry that uncertainty.
- After the sale, 19 now prices its open neighbours higher: 13–17 Dec 217/202/203/212/214 vs 13 Eagle Wharf 179/166/167/175/176.

### 13 Eagle Wharf NYE, 29 Dec – 3 Jan (resolves yesterday's gaps)
- **Airbnb**, booked **1 Dec 22:15Z**, which is after the 21:27Z base change 280 → 295. Rental **£884.16** (£176.83/n). Total £1,184 = £884.16 + £150 cleaning + **£150 other (likely extra-guest fees; NOT CHECKED)**. Commission £183.54.
- N1 market on 29 Dec – 2 Jan today: P25 **£864** / **P50 £1,054** / P75 **£1,363** / P90 £1,700. Occ 58.7 / 62.1 / 61.5 / 53.2 / 42.2% (Δ −3.7 / −2.4 / +3.1 / +1.3 / +2.4).
- **Estimates left on the table:**

| Reference | Gap |
|---|---|
| mixed P50 | **−£170** |
| mixed P75 | −£479 |
| est. 1 BR P50 (≈ £928) | ≈ −£44 |
| est. 2 BR P50 (≈ £1,412) | ≈ −£528 |
| today's PriceLabs 308/296/299/286/270 = £1,459 | −£575 |

### 19 Eagle Wharf still open over NYE; 13 and 19 open nights
- **19, 28 Dec – 2 Jan: 269 / 273 / 263 / 266 / 254 / 240.**
  - Against its fortnight (21–27 Dec and 3–9 Jan): £194.0, so it is priced.
  - Against the N1 mixed P50 (209/218/219/218/207/192): 1.2–1.3×.
  - Against the mixed P75: under on 28 Dec – 1 Jan, over on 2 Jan (240 vs 235).
  - Min stay 6 on 28 Dec, 4 on 29 Dec – 2 Jan.
- **Open nights 4 Dec – 31 Jan:**

| Flat | Open nights | Ours £ | yday same nights | Mixed P25 / P50 / P75 £ |
|---|---|---|---|---|
| 13 Eagle Wharf | 51 | **10,082** | 10,080 | 7,304 / **9,137** / 11,292 |
| 19 Eagle Wharf | 50 | **10,120** | 9,988 | 7,243 / **9,055** / 11,314 |

  Both are 1.10–1.12× the mixed P50. January is £5,414 on both vs a mixed P50 of £4,912 (N1 January Δ −0.7).

### Events near N1 7EH (not in VENUES; mapped by proximity; Emirates in VENUES = P08 only)
| Night(s) | Event | 13 EW £ vs fortnight | 19 EW £ vs fortnight | Mixed P50 / P75 | Occ Δ | Read |
|---|---|---|---|---|---|---|
| 7–8 Dec | FOCUS 26 + GIANT Health (BDC) | 181 / 191 vs 184.3 | sold (£148.32) | 184–185 / 217–223 | +0.4 / −2.6 | normal; 13 EW 7 Dec −£3.3 |
| 9 Dec | Arsenal v Real Madrid UCL 20:00 | 195 vs 182.0 | sold | 187 / 220 | −1.6 | priced |
| 10–11 Dec | droidcon (BDC) | 211 / 220 vs 183.3 | sold | 192–196 | −3.2 / −4.7 | soft; priced |
| 13 Dec | Arsenal v Bournemouth 14:00 | **179 vs 193.6** | **217 vs 223.0** | 177 / 216 | +1.2 | normal; under fortnight (−£14.6 / −£6.0) |
| **20 Dec** | **Arsenal v Man Utd 16:30** | 234 vs 205.9 | **208 vs 208.9** | 188 / 222 | **+9.8** | **compression**; 13 EW priced, **19 EW −£0.9** |
| 5 Jan | Arsenal v Brentford 19:30 | 189 vs 182.1 | same | 170 / 216 | +2.0 | priced |
| 9–10 Jan | Adventure Travel Show (BDC) | 182 / 181 vs 183.4 | same | 164–169 | −6.8 / −4.2 | soft |
| **19–24 Jan** | **London Art Fair (BDC)** | 188 / 192 / 189 / 190 / 200 / **182** vs 186.7 | same | 166–175 / 211–216 | **−4.6 / −3.0 / −2.6 / −6.0 / −4.8 / −2.0** | **soft vs STLY**; priced except 24 Jan (−£4.7) |
| 27 Jan | Arsenal v Sabah UCL 20:00 | 196 vs 193.7 | same | 170 / 214 | +5.2 | priced (+£2.3) |
| 14 Feb | Valentine's (Sun) | 225 vs 227.8 (neigh) | same | 169 / 217 | −7.5 | soft |
| 16 / 24–25 Feb | Garden Press / Workspace Design Show (BDC) | 211 / 210 / 211 vs 225.7 / 223.6 | same | 169–179 | −12.9 / −14.2 / −11.1 | soft |

## 3. Existing units

### Edits logged since yesterday's run (`get_user_logs`; all Reyhan on 2 Dec; DSOs copied to Vrbo where shown). These explain the evening pushes of 17:34–20:45Z.
| Listing | Edits (time Z) | Visible effect (`prices.csv` yday → today) |
|---|---|---|
| **P13 3064856 + 3090701 + Vrbo** | **Base 250 → 270 at 19:05:39Z (source "reviewPrices")**. 13–18 Dec −2% min 3 (12:53), then 10–18 Dec min 3 → +4% → **13–18 Dec +3% min 2** (20:43). 19–21 Dec −2% → +2% → **+5% min 2** (19:04). **2–31 Jan −2% min 3; 1–28 Feb −2%** | 13–21 Dec £2,008 → **£2,254**; 3–29 Jan £4,343 → **£4,991** (+15%) |
| **P12 2699998** | 2–6 Dec −5% → −1% min 2; **7–11 Dec −10% → −3% min 3 (19:02:45)**; 12 Dec +3% min 2; **3 Dec +10% min 1 (20:42)** | 7–13 Dec £1,708 → **£1,815** (+6.3%; 7–10 Dec 225/221/229/229 → 244/243/251/248) = **edit, not engine** |
| P11 3064196 | 2–3 Dec −10% min 2 (12:52), then **3 Dec +20% min 1 (20:42)**; **17–18 Dec −5% min 2 (12:52)** | 17 Dec 225 → 195; 23–25 Dec 267/248/254 → 288/262/270 (no edit; engine) |
| P20 3547481 | 14–16 Dec −2% → **+2% min 3**; 17–18 Dec −2% → **+5% min 2**; **1–31 Jan −2% min 3; Feb −2% min 4** | 17 Dec 289 → 308; 18 Dec 354 → 375; Jan 3–31 £6,026 → £6,237 |
| P05 3166592 | **7–8 Dec and 13–14 Dec +5% min 2 (replacing −8% / −5%)**; 4–31 Jan −2% min 3; Feb −2% min 4 | 7–8 Dec £755 → **£860**; 13–14 Dec £797 → **£895** (= the Pull-notes "+13%": **reverted and turned into a premium**) |
| P04 3562176 | **6–26 Dec −1% min 3 (was −5%)**; 2–31 Jan −2% min 3; Feb −2% min 4 | Dec open £1,854 → £1,927; Jan £3,757 → £3,919 |
| P06 3288517 | 6–7 Dec +5% min 2 | £535 → £559 (291/268) |
| 3588993 | **29–31 Dec +5% min 4 (18:19:52Z, 48 s after a Booking.com NYE cancellation)**; 10–13 / 14–16 / 17–18 Dec min-stay-only DSOs; 19 Dec +2% | see below |

None of these touch Eagle Wharf. All of them go to Corentin as "confirm or revert" (a-reyhan-2011 / a-discount-cut), not as new proposals. **Net direction today is up** (P05 / P12 / P04 cuts mostly reversed, P13 base up). January and February get a new blanket −2% on P13, P20, P05 and P04.

### P13 Shepherd's Bush after the base rise 250 → 270 (2 BR median £214)
- **Is 270 within range?**
  - **As a base, 270 sits above the 2 BR P75 (265): 1.26× the 2 BR median 214, and +£25 / +10% over PriceLabs' own `recommended_base_price` 245 (twin 242)** (`listing_data.json`, refresh 2 Dec 20:45:13Z).
  - **Realised prices are still inside the market.** January averages £185/n (3–29 Jan £4,991, 27 open, 172–196). That sits between the 2 BR P25 (183) and P50 (214).
  - Against the mixed 2–3 BR daily data it is **above the P25 (£4,386, +£605)** and **under the P50 (£5,345, −£354, 27 of 27 nights)**. Est. matched (×0.86) ≈ £4,597, so ours is ≈ +£394.
  - Read: the rise moved January from under the P25 (yesterday −£25) to about the 2 BR P25–P50 band. **The base is high; the prices are not.** That holds because the empty-calendar discounts plus Reyhan's new −2% pull January down.
- **13–21 Dec (9 open): £2,254 (224/219/214/218/227/281/297/286/288)** vs mixed P50 £2,075 (+£179) and P75 £2,667. Est. matched ≈ £1,784 (+£470). Δ +8.0 / +2.0 / −8.9 / −0.8 / +2.7 / **+10.7 / +12.0 / +13.4 / +11.9**. The 18–21 Dec premium (281–297) lands where Shepherd's Bush is +11 to +13 over STLY. Twin £2,190.
- **The +8% base passes through at about +9–15%** (Jan +15%) because Reyhan's DSOs also changed: −2% Jan, and Dec 13–21 moved from −2% to +3% / +5%.
- 14 Feb England v France: **228 vs fortnight 227.2 (priced, +£0.8)**; mixed P50 205; Δ −1.5.

### P12 Mile End: last week before the 13 Dec handback (refresh 2 Dec 20:45:04Z; PL = Smoobu)
| Nights | Ours (yday) | Mixed P25 / **P50** / P75 | 2 BR P50 / P75 × n | Occ / Δ |
|---|---|---|---|---|
| 3 Dec (tonight; +10% min 1 DSO) | not in `prices.csv` | – | – | – |
| 4–6 Dec | Booked | – | – | – |
| 7–11 Dec (−3% min 3) | 244 / 243 / 251 / 248 / 276 = **£1,262** (£1,163) | 856 / **1,080** / 1,327 | 1,020 / 1,175 | 49.3%; −4.3 / −0.1 / +8.8 / +0.1 / +9.0 |
| 12–13 Dec | 296 / 257 = **£553** (£545) | 348 / **440** / 534 | 408 / 470 | 44.9%; +5.3 / +2.0 |
| **All 7 open** | **£1,815 (£259/n)** (£1,708) | 1,204 / **1,520** / 1,861 | **1,428 / 1,645** | 48.0%; Δ avg +3.0 |

- **Overnight +£107 (+6.3%), all from Reyhan's 7–11 Dec DSO moving from −10% to −3%.** P12 is now **1.27× the 2 BR median and +£170 over the 2 BR P75 × 7**. It is £46 under the mixed 2–3 BR P75. Base 284 vs recommended 281. With 7 open nights and 10 days to handback, the price sits above the 2 BR P75 in a submarket at 43.4% (Δ −3.8 for 4–24 Dec). No verified event is in Mile End's catchment.

### P11 Camden: darts and January (refresh 2 Dec 20:45:05Z; PL = Smoobu)
| Nights | Ours (yday) | Mixed P25 / **P50** / P75; est. matched (×1.05) | Occ Δ | Read |
|---|---|---|---|---|
| Darts R1 14–17 Dec | 176 / 176 / 180 / 195 = **£727** (£766) | 752 / **961** / 1,183; ≈ 1,009 | −4.9 / −5.1 / −5.5 / −3.1 | **−£234 vs P50**; 17 Dec −£30 = Reyhan −5% |
| 18 Dec (R1) | 280 (275) | 223 / 273 / 336 | −0.9 | level with P50 |
| 23–25 Dec (23 = R2) | 288 / 262 / 270 = **£820** (£769) | 681 / **870** / 1,173 | +2.3 / −2.4 / −12.1 | −£50 vs P50 (engine +£51) |
| 3 Jan darts final | **145** (147) | 176 / **220** / 275 | −1.4 | −£75 vs P50; under the P25 |
| **4–31 Jan (28 open)** | **£4,565 (£163/n)** (£4,647) | 4,567 / **5,627** / 7,221; ≈ 5,908 | +4.1 avg (18.2%) | **28 of 28 under P50 (−£1,062); level with the P25 (−£2)** |

- All darts nights still open, 11 Dec – 3 Jan: 9 nights **£1,972** (yday £1,957) vs mixed P50 £2,324 (**−£352**); 7 of 9 are under. Δ avg −3.7 (yday −5.2): the Camden market is less soft than yesterday but still under STLY on R1.
- Base 286 = recommended 286.

### P20 Waterford Court: 14–17 Dec, 26 Dec, January / EAG (refresh 2 Dec 19:08:57Z)
| Block | Ours (yday) [Smoobu] | Mixed P50 / P75; est. matched | Occ Δ (occ) | Read |
|---|---|---|---|---|
| 14–17 Dec (min 3 / 2) | 270 / 276 / **268** / **308** = **£1,122** (£1,100) [1,131] | 871 / **1,081**; ≈ 958 | −10.4 / −9.8 / −8.1 / −8.6 (33.9%) | +£41 over mixed P75 in a market 8–10 points under STLY. 16 Dec still under its fortnight (section 5) |
| 18 Dec | **375** (354) [**328**] | 227 / –; Δ −2.3 | | 1.65× mixed P50; PL vs Smoobu mismatch £47 |
| 26 Dec orphan | **624** (599) | 252 / 317; P90 432 | −1.0 | 1.44× mixed P90 |
| **3–31 Jan (29 open)** | **£6,237 (£215/n)** (£6,026) | 5,672 / 7,440; est. matched ≈ 6,239 | **+7.0 avg** (14.8%) | level with est. matched (−£2); +£565 over mixed P50 |
| **EAG 12–14 Jan** | 204 / 210 / 200 = £614 (£588) | 579 / 760 | **+8.9 / +7.7 / +9.9** | vs fortnight 209.9: 12 Jan −£5.9, 14 Jan −£9.9, 13 Jan +£0.1 |

- **Min 180 effect:** 1 January night under £190 (10 Jan 188); none at or below 180. Base 330 vs recommended 342.

### P05 St John's Wood (4 BR) (refresh 2 Dec 19:07:15Z)
| Nights | Ours (yday) | 4 BR P50 × n; mixed 3–5 BR P50; est. matched (×1.14) | Occ Δ | Read |
|---|---|---|---|---|
| 7–8 Dec (**+5%**, was −8%) | 431 / 429 = **£860** (£755) | **1,128**; 848; ≈ 967 | +0.3 / −6.8 | **−£268 vs 4 BR median** (yday −£373) |
| 13–14 Dec (**+5%**, was −5%) | 454 / 441 = **£895** (£797) | **1,128**; 821; ≈ 936 | +6.4 / +0.4 | −£233 vs 4 BR median (yday −£331) |
| 21 / 29 Dec orphans | 2,220 / 2,610 | 4 BR P90 1,210 | +1.8 / +0.6 | 1.83× / 2.16× 4 BR P90 |
| 4–31 Jan (25 open) | **£9,330** (£8,652) | mixed P50 8,674; ≈ 9,888 | +4.4 | +£656 vs mixed P50; −£558 vs est. matched |
| **Valentine's 13–16 Feb** (neigh) | 465 / 434 / 429 / 434 = **£1,762**; 14 Feb **434** | 4 BR P25 × 4 = 1,792; mixed P50 1,452; ≈ 1,655 | +8.2 / +3.3 / −1.2 / −0.5 | **14 Feb −£7.4 vs its fortnight (441.4)** |

- Base 550 vs recommended 537.

### P04 Barking (refresh 2 Dec 19:13:05Z)
| Nights | Ours (yday) [Smoobu] | Mixed P25 / **P50** / P75 | Occ Δ | Read |
|---|---|---|---|---|
| 6–9 Dec (min 3) | 155 / 156 / 158 / 154 = **£623** (£597) [632] | 493 / **607** / 803 | −5.3 / +1.4 / +4.5 / −3.4 | +£16 vs P50 |
| 13–15 Dec | 165 / 161 / 162 = **£488** (£467) | 372 / **461** / 593 | +6.1 / −0.1 / −0.8 | +£27 |
| 20–23 Dec | 203 / 203 / 203 / 207 = **£816** (£790) | 522 / **644** / 833 | +7.7 / +2.5 / +1.0 / +1.9 | +£172 vs P50, −£17 vs P75 |
| EAG 12–14 Jan | 138 / 141 / 142 = £421 (£399) | 352 / **442** / 564 | −4.0 / −1.8 / +2.9 | −£21 vs P50; 12 Jan −£0.4 vs fortnight |
| 4–31 Jan (28 open) | **£3,919** (£3,757) | 3,308 / **4,153** / 5,349 | −0.6 (4.7% occ) | 28 of 28 under P50 (−£234) in a 4.7%-occupancy month |

- Base 200 vs recommended 201. The double-booking dates (1455 vs 1657) are not assessed here.

### 3588993 Scott Ellis Gardens vs NW8: NEW CANCELLATION
- **`get_pms_reservations`: the Booking.com stay 30 Dec – 4 Jan (5 nights, rental £1,865.33, total £2,388, booked 24 Nov) was CANCELLED on 2 Dec at 18:19:04Z.** A 1-night "others" hold on 15 Dec was cancelled at 18:26:49Z. This contradicts the Dispatcher's "3 reservations, unchanged". Two Airbnb stays remain: 21–26 Dec £1,481.76 and 26–29 Dec £1,180.80.
- At 18:19:52Z, 48 s after the cancellation, Reyhan set 29–31 Dec **+5% min 4**. The old 29 Dec +150% orphan (1,379) is gone.
- **Now open 29 Dec – 3 Jan:** 690 / 670 / 670 / 556 / 430 / 303 = **£3,319**. Against the NW8 mixed 2–4 BR: P25 £1,881 / **P50 £2,519** / P75 £3,192 / P90 £4,632; ours is +£800 over the P50 and +£127 over the P75. Occ 61.1 / 58.7 / 56.7 / 48.3 / 37.6 / 27.3% (Δ −4.0 / −1.8 / +3.8 / +12.2 / +10.1 / +6.8). Against the fortnight (408.4) it is priced. **The lost stay's 30 Dec – 3 Jan (£1,865) compares with the mixed P50 £2,031 and today's PL £2,629.**
- 10–20 Dec (11 open, 15 Dec reopened): **£4,203** (yday 10 n £3,971) vs mixed P50 £3,998 (+£205); Δ avg **+9.5**. January (28 open) £7,817 vs P50 £8,007 (−£190), est. matched ≈ £7,607.
- All open 4 Dec – 31 Jan: 45 n **£15,339** vs P50 £14,524 (+£815, 1.06×).

### P06 Marylebone (numbers only; refresh 2 Dec 19:07:51Z)
- 3 open December nights: 6–7 Dec 291 / 268 = £559 (yday £535; Reyhan +5%) and 12 Dec 512 (yday 500). Total **£1,071** vs mixed P50 £1,191 / P75 £1,513; Δ +0.8 / +4.0 / +6.7. Smoobu £1,096.

### P14 Primrose Hill at £565 (numbers only)
- `prices.csv` 3 Dec: **60 of 60 nights 4 Dec – 1 Feb open, none booked**. Price **565 only**; min stay 3 / 4; sum **£33,900**. Like-for-like 4 Dec – 31 Jan (59 n): **£33,335**.
- `listing_data`: base 565, min 565, `recommended_base_price` 503. Refresh 2 Dec 17:36:10Z.
- `pl_kpis`: our occ 7/30/60 0 / 0 / 0%; market occ 62 / 47 / 30%.

## 4. Demand calendar, next 90 days (3 Dec – 3 Mar)
**Re-checked 3 Dec 2026, about 07:28Z.** `WebFetch` again failed with `ENOTFOUND` on www.alexandrapalace.com and www.excel.london, so I stopped fetching. **Every event fact below comes from a WebSearch summary restricted to the venue / organiser / official domain, checked 3 Dec 2026. None is a page read.**

- **World Darts Championship, Alexandra Palace, Fri 11 Dec – Sun 3 Jan** ([schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC FAQ](https://identity.pdc.tv/wcfaq), [PDC ballot](https://www.pdc.tv/news/2026/august/06/paddy-power-world-darts-championship-tickets-to-be-allocated-by-ballot-for-the-first-time/)). R2 20–23 Dec; R3 from 27 Dec; QF Fri 1 Jan; SF Sat 2 Jan 19:30; final Sun 3 Jan 20:00. Great Hall. "Record 180,000 tickets" is an allocation, not attendance. Conflict: one PDC ballot release gives the end as 4 Jan. No play on 24–26 Dec is still inferred, not stated.
- **London International Horse Show, ExCeL, Thu 17 – Mon 21 Dec** ([ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [organiser](https://londonhorseshow.com/), [opening times](https://londonhorseshow.com/plan-your-visit/british-showjumping-opening-times/)).
- **EAG Expo / EAG360 2027, ExCeL, 12–14 Jan** ([ExCeL](https://www.excel.london/whats-on/eag-expo-2026), [organiser](https://www.eagexpo.com/)); 10:00–18:00 daily. Trade show.
- **London Art Fair, Business Design Centre N1, 19–24 Jan** (VIP preview Tue 19 Jan 17:00–21:00; public Wed 20 – Sun 24 Jan, closing 17:00 on the 24th) ([BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [fair](https://www.londonartfair.co.uk/), [tickets](https://www.londonartfair.co.uk/tickets/)).
- **The O2 arena** ([listing](https://www.theo2.co.uk/events/venue/the-o2-arena)):
  - Jingle Bell Ball 5–6 Dec
  - Bryson Tiller 7 Dec
  - Ocean Colour Scene **9 Dec**; **Kehlani now listed 9 Dec** (yesterday's 8 Dec entry is not supported → 8 Dec UNVERIFIED)
  - RnB Winter Ball 13 Dec
  - McLaren LIVE 14 Dec
  - The Darkness 16 Dec, plus Don Toliver rescheduled to 16 Dec
  - Greg Davies 17 Dec
  - Kasabian 18 **or** 19 Dec (conflict)
  - Disney On Ice 24 Dec – 3 Jan
  - Hot Wheels Monster Trucks 9–10 Jan
  - Anirudh 15 (or 16) Jan
  - Five Finger Death Punch 27 Jan
- **NYE fireworks** ([london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026)): Thu 31 Dec 20:00 – Fri 1 Jan 00:30. Final batch on sale through Ticketmaster only, £20–55, maximum 4 tickets. No attendance figure is given.
- **England v France, Sun 14 Feb 2027, 15:10 GMT, Allianz Stadium** ([Six Nations fixture](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-france-14022027-1510), [round guide](https://www.sixnationsrugby.com/en/m6n/news/fixtures-round-by-round-guide-to-every-match-2027-six-nations), [England Rugby clubs](https://help.englandrugby.com/support/solutions/articles/103000347582-information-for-clubs-for-guinness-men-s-six-nations-2027)). One Six Nations page has a stale "Stade de France 20:10" line. **Valentine's Day** is Sun 14 Feb (calendar).
- **Arsenal at Emirates** ([residents' timings](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents), [festive](https://www.arsenal.com/news/our-premier-league-festive-fixtures-confirmed-alE089t2UjmG), [hospitality](https://hospitality.arsenal.com/upcoming-events)):
  - 9 Dec Real Madrid 20:00
  - 13 Dec Bournemouth 14:00
  - 20 Dec Man Utd 16:30
  - 2 Jan Ipswich 15:00
  - 5 Jan Brentford 19:30
  - 23 Jan Newcastle (15:00 vs 17:30 conflict)
  - 27 Jan Sabah 20:00
  - All times are "subject to change".
- Not re-checked today (carried from 2 Dec searches, same domains): BDC FOCUS/GIANT 7–8 Dec, droidcon 10–11 Dec, Adventure Travel Show 9–10 Jan, Garden Press 16 Feb, Workspace Design Show 24–25 Feb; MegaCon ExCeL 23–24 Jan (conflict with 16–17 Jan); Cisco Live ExCeL 8–12 Feb.

Effect = Occ Δ (compression ≥ +5, soft ≤ −2). VENUES (`seeker-estates/build/properties.py`, md5 `f739399a…`, unchanged):
- O2: P01, P09, P07, P04
- ExCeL: P01, P04, P07, P15
- Alexandra Palace: P08, P11
- Twickenham: P18, P10, P13, P16
- Regent's Park: P05, P06, P14, P17
- Emirates: P08

P20, P12, 3588993 and the Eagle Wharf flats are not in VENUES; they are mapped by proximity.

| Nights | Event | Venue | Open properties | Effect (Occ Δ) | Ours £ vs fortnight £ | Priced by PriceLabs? |
|---|---|---|---|---|---|---|
| 6 Dec | Jingle Bell Ball (Sun) | O2 | P04 | −5.3 soft | **155 vs 156.6** | **no (−£1.6)** |
| 8 Dec | Kehlani (UNVERIFIED for 8 Dec; O2 lists 9 Dec) | O2 | P04 | +4.5 | 158 vs 158.0 | level (£0.0) |
| 9 Dec | Ocean Colour Scene / Kehlani; Arsenal v Real Madrid | O2 / Emirates | P04; 13 EW | −3.4; −1.6 | P04 154 (not in method set); 13 EW 195 vs 182.0 | 13 EW yes |
| 7–11 Dec | FOCUS/GIANT, droidcon | BDC | 13 EW (19 sold) | +0.4 to −4.7 | 181–220 vs 183–184 | yes except 7 Dec (−£3.3) |
| 13 Dec | RnB Winter Ball / Arsenal | O2 / Emirates | P04; EW ×2 | +6.1; +1.2 | P04 165 vs 158.0; 13 EW 179 vs 193.6; 19 EW 217 vs 223.0 | P04 yes (+£7.0); EW no (normal demand) |
| 14–17 Dec | Darts R1; McLaren 14, Darkness/Don Toliver 16, Greg Davies 17 | Ally Pally / O2 | P11; P20 | P11 −4.9 / −5.1 / −5.5 / −3.1; P20 −10.4 / −9.8 / −8.1 / −8.6 | P11 **176 / 176 / 180 / 195 vs 255.4**; P20 **268 / 308 vs 324.6** (16–17) | **P11 no; P20 no** |
| 17–21 Dec | Horse Show | ExCeL | P20 17–18; P04 20–21 | P20 −8.6 / −2.3; P04 +7.7 / +2.5 | P20 18 Dec 375 vs 324.6; P04 203 / 203 vs 144.5 | yes |
| 13–21 Dec | pre-Christmas | – | P13; P05 13–14; 3588993 | P13 to +13.4; P05 +6.4 / +0.4; 3588993 to +15.4 | P13 £2,254 vs mixed P50 £2,075; P05 £895 vs 4 BR £1,128; 3588993 £4,203 vs £3,998 | P13 yes (now); **P05 partly**; 3588993 yes |
| **20 Dec** | **Arsenal v Man Utd** | Emirates | EW ×2 | **+9.8** | 13 EW 234 vs 205.9; **19 EW 208 vs 208.9** | 13 yes; **19 no (−£0.9)** |
| 20–23 Dec | Christmas; darts R2 | – / Ally Pally | P04 | +7.7 / +2.5 / +1.0 / +1.9 | £204/n vs 144.5 | yes |
| 23 Dec | Darts R2 | Ally Pally | P11 | +2.3 | **288 vs 290.8** | **no (−£2.8)** |
| 24–25 Dec | no darts (inferred); Disney On Ice from 24 | – / O2 | P11 | −2.4 / −12.1 | 262 / 270 vs 290.8 | n/a (no event) |
| 26 Dec | Disney On Ice | O2 | P20 | −1.0 | 624 vs 348.0 | yes (manual orphan) |
| 27 Dec – 3 Jan | NYE; darts R3–final | Embankment / Ally Pally | **19 EW open 28 Dec – 2 Jan**; **3588993 reopened 29 Dec – 3 Jan**; 13 EW sold at £176.83/n; P04, P11, P13, P05, P20 taken | N1 −3.7 to +3.1; NW8 −4.0 to +12.2 | 19 EW 240–273 vs 194.0; 3588993 303–690 vs 408.4 (P50 £2,519 / 6 n vs ours £3,319) | yes, both over P50 |
| 3 Jan | Darts final | Ally Pally | P11 | −1.4 | **145 vs 160.3** | **no (−£15.3)** |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 **+8.9 / +7.7 / +9.9**; P04 −4.0 / −1.8 / +2.9 | P20 **204 / 210 / 200 vs 209.9**; P04 138 / 141 / 142 vs 138.4 | **P20 no on 12 and 14 Jan (−£15.8)**; P04 12 Jan −£0.4 |
| **19–24 Jan** | **London Art Fair** | BDC N1 | EW ×2 | −4.6 / −3.0 / −2.6 / −6.0 / −4.8 / −2.0 (soft) | 188–200 vs 186.7; 24 Jan 182 | yes except 24 Jan (−£4.7 each) |
| 23–24 Jan | MegaCon (date conflict) | ExCeL | P20 | – | 236 / 215 vs 219.9 | 24 Jan no (−£4.9) |
| 8–12 Feb | Cisco Live (not re-checked) | ExCeL | P20, P04 | – | P20 9–10 Feb 255 / 254 vs 258.3; P04 11 Feb 170 vs 172.0 | P20 −£7.6; P04 −£2.0 |
| 13–16 Feb | Valentine's (Sun 14) | – | P05; EW | P05 +8.2 / +3.3 / −1.2 / −0.5; N1 −7.5 | P05 14 Feb **434 vs 441.4**; EW 225 vs 227.8 | **P05 no (−£7.4)**; EW soft |
| 14 Feb | England v France 15:10 | Twickenham | P13 | −1.5 | 228 vs 227.2 | yes (+£0.8) |

## 5. Missed compression: open nights on events priced at or below the fortnight
Same method and 17 Nov event set, nights 4 Dec – 17 Jan (`analyse03.py`; `cmp03.py` on `m02/out02.txt` vs `m03/out03.txt`). 2 Dec values in brackets. PriceLabs price = Smoobu on all these nights.

| Ref | Night(s) | Event | Ours 3 Dec (2 Dec) | Fortnight £ (2 Dec) | Gap £ (2 Dec) |
|---|---|---|---|---|---|
| P04 | 6 Dec | Jingle Bell Ball | 155 (149) | 156.6 (153.2) | 1.6 (4.2) |
| P04 | 8 Dec | Kehlani (UNVERIFIED; O2 now lists 9 Dec) | 158 (150) | 158.0 (153.5) | 0.0 (3.5) |
| **P20** | **16 Dec** | Darkness / Don Toliver / Horse Show block | **268 (271)** | 324.6 (319.0) | **56.6 (48.0)** |
| P20 | 17 Dec | Greg Davies / Horse Show | 308 (289) | 324.6 (319.0) | 16.6 (30.0) |
| **P11** | **14 Dec** | Darts R1 | 176 (174) | 255.4 (247.4) | **79.4 (73.4)** |
| **P11** | **15 Dec** | Darts R1 | 176 (181) | 255.4 (247.4) | **79.4 (66.4)** |
| **P11** | **16 Dec** | Darts R1 | 180 (186) | 255.4 (247.4) | **75.4 (61.4)** |
| **P11** | **17 Dec** | Darts R1 | **195 (225)** | 255.4 (247.4) | **60.4 (22.4)** |
| P11 | 23 Dec | Darts R2 | 288 (267) | 290.8 (273.8) | 2.8 (6.8) |
| P11 | 24, 25 Dec | Darts block (no play) | 262, 270 (248, 254) | 290.8 (273.8) | 28.8, 20.8 (25.8, 19.8) |
| P11 | 3 Jan | Darts final | 145 (147) | 160.3 (162.3) | 15.3 (15.3) |
| | | **Total, same event set** | | | **12 nights / £437.1** (2 Dec **12 / £377.0**) |
| | | Verified events only (excl. 8 Dec) | | | 11 / £437.1 |
| | | Event nights with play / show (excl. P11 24–25 Dec, 8 Dec) | | | 9 / £387.5 |

**Change vs yesterday: same 12 nights, +£60.1.** Price effect **−£40** (our prices rose net) plus fortnight drift **+£100.1**.
- Price effect −£40:
  - **P11 17 Dec +£30**: Reyhan −5% on 17–18 Dec at 12:52Z, 225 → 195.
  - P11 15 / 16 Dec +£11 (engine).
  - Offset by P11 23–25 Dec −£51 (engine up 21 / 14 / 16, no edit).
  - P20 17 Dec −£19 (Reyhan −2% → +5%).
  - P04 6 / 8 Dec −£14 (Reyhan −5% → −1%).
  - P11 14 Dec −£2; P20 16 Dec +£3; P11 3 Jan +£2.
- Fortnight drift +£100.1:
  - P11 R1 fortnight 247.4 → 255.4: +£32 over 4 nights. The engine raised the surrounding nights (18 Dec 275 → 280; 19–22 Dec up), while R1 itself stayed at 176–195.
  - P11 23–25 Dec 273.8 → 290.8: +£51.
  - P20 +£11.2; P04 +£7.9; P11 3 Jan −£2.
- **Read: the darts discount has widened.** P11 R1 is now £79–80 a night under its own fortnight, and Camden R1 is still 3–6 points under STLY (yesterday 7–8). The gap is no longer a data artefact: Smoobu = PL on every one of these nights today.

**Not counted** (outside the 17 Nov set or after 17 Jan):
- P20 EAG 12 / 14 Jan **£15.8** (yday £15.3; Δ +8 to +10, a verified trade-show compression)
- P04 EAG 12 Jan £0.4
- P20 MegaCon 24 Jan £4.9 (date conflict)
- P20 Cisco 9–10 Feb £7.6; P04 11 Feb £2.0
- **P05 14 Feb Valentine's £7.4** (yday £10.1)
- P13 14 Feb priced (+£0.8)
- **19 Eagle Wharf 20 Dec Arsenal v Man Utd £0.9 (Δ +9.8, the only N1 compression night)**
- Eagle Wharf, not compression:
  - 24 Jan Art Fair £4.7 ×2 (soft)
  - 13 Dec Arsenal £14.6 / £6.0 (Δ +1.2)
  - 9–10 Jan £1.4 / £2.4
  - 7 Dec £3.3
  - February soft

**Larger under-market items outside the headline:**
- **19 Eagle Wharf 7–13 Dec sold at £889.92 vs N1 mixed P50 £1,136 (−£246) / est. 1 BR P50 ≈ £1,000 (−£110) / P75 £1,341 (−£451)**
- 13 Eagle Wharf NYE £884 vs P50 £1,054 (−£170)
- P11 4–31 Jan −£1,062 vs mixed P50 (at the P25)
- P11 darts all open −£352
- P05 vs 4 BR median: 7–8 Dec −£268, 13–14 Dec −£233
- P04 January −£234 vs mixed P50 (4.7% market occupancy)
- 3588993 lost Booking.com NYE stay £1,865 vs today's mixed P50 for the same nights £2,031

**Priced above a soft market:**
- **P12 all 7 open (£259/n vs 2 BR P75 £235; +6.3% overnight from a DSO edit)**
- P20 14–17 Dec (+£41 over mixed P75, Δ −9.2 avg) and 18 Dec 375
- Orphans P05 21 / 29 Dec and P20 26 Dec
- P13 base 270 vs recommended 245 (prices themselves in range)

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived, summary horizon unstated). Daily percentiles mix bedroom counts: N1 is Studio + 1 BR + 2 BR; P13 is 2–3 BR; NW8 is 2–4 BR. So every "est. matched", 1 BR / 2 BR and "left on the table" figure is an ESTIMATE. No Market Dashboard or Competitor Listings were pulled. Not pulled: 3593001 (same coordinates as 3593000), P14 compset, P09, P02/P03/P07/P08/P10, P15–P19.
2. **Eagle Wharf:** the 0.573× on 19 is not explained by the 0.9 × 0.8 stack, and the weekly discount does not apply at 6 nights; the Airbnb listing price was NOT CHECKED. `booked_price` moved overnight on 13's stay (£1,293 → £1,382), so it is not a fixed at-booking price. 13's £150 non-cleaning extra is NOT CHECKED (likely extra-guest fees). Neither flat is in `id_map.json` or policy.
3. **Scott Ellis cancellation** (Booking.com 30 Dec – 4 Jan, £1,865.33, cancelled 2 Dec 18:19Z) comes from the PriceLabs reservation feed. It is not reconciled with the Smoobu API, where the Dispatcher saw no change. Who cancelled, and why, is NOT CHECKED.
4. **Causes not confirmed:** P11 23–25 Dec +£51 and the surrounding-night rises (engine; no edit logged); P20 16 Dec 271 → 268. P20 18 Dec PL 375 vs Smoobu 328 was not re-read in the same minute.
5. **Not in `prices.csv`:** 3 Dec (tonight: P12 +10% min 1, P11 +20% min 1 DSOs, effect not seen). February values are neighbourhood `final_price`; P05 13–16 Feb availability NOT CHECKED.
6. **Events** are domain-restricted search summaries, not page reads. These hosts must be allowed in the session's network settings: www.alexandrapalace.com and www.excel.london (both ENOTFOUND again today); also www.londonartfair.co.uk, www.theo2.co.uk, www.london.gov.uk, www.sixnationsrugby.com, www.pdc.tv, www.businessdesigncentre.co.uk, www.arsenal.com, help.englandrugby.com (untested).
   - Open conflicts: darts end 3 vs 4 Jan; no-play 24–26 Dec inferred; Kehlani 8 vs 9 Dec; Kasabian 18 vs 19 Dec; Anirudh 15 vs 16 Jan; MegaCon 23–24 vs 16–17 Jan; Arsenal 23 Jan kick-off.
   - BDC events, MegaCon and Cisco were not re-checked today.
   - Hoxton/Shoreditch music venues were not searched.
   - No attendance figures are stated (darts "180,000 tickets" is an allocation).
