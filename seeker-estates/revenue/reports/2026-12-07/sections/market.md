# Market & demand calendar: run D = 2026-12-07 (window 7 Dec 2026 – 7 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07 (numbers only), P14 special setup (numbers only), P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, +15% Booking.com markup and derived rate plans. **P12:** policy still says last managed night 13 Dec, so P12 is shown both ways.
- **PriceLabs calls today** (read-only, one per message, 07:05–07:10Z; no write, sync or refresh tool):
  - `get_neighbourhood_data` (detail, future prices + occupancy) for 3064196 (P11), 3064856 (P13), 2699998 (P12), 3593000 (N1), 3588993, 3166592 (P05), 3562176 (P04), 3547481 (P20), 3288517 (P06), 3320302 (P01). Each checked: listing_id matches, `all_operations_ok=true`, source NL, 540 stay dates from 10 Jun 2026. Saved as `scratchpad/m07/neigh_<id>.json`.
  - `get_user_logs` (listing, 6–7 Dec): **2 entries, both the already-known Reyhan 6 Dec 00:01:40Z P11 DSO 8–16 Dec (min 3) and its Vrbo copy. No edit since 6 Dec 06:00Z on any listing.**
  - `get_listing_prices reason=true`: **19 EW 3593001 30–31 Dec** (refresh 06:35:55Z); **P04 5–6 Jan** (refresh 00:38:04Z).
- **`market.csv`:** `data/snapshots/2026-12-07/market.csv` was absent. Under `.market.csv.lock` I copied it forward from 6 Dec (md5 of first 179 lines = 6 Dec file, `a5081909…`) and appended **11 rows** (same 9 compsets + N1 1 BR / 2 BR) → **190 lines** (`scratchpad/m07/wmarket07.py`).
- **Prices:** `prices.csv` 7 Dec, column `pricelabs_price`, covers **8 Dec – 5 Feb**. "yday" = 6 Dec `prices.csv`. PriceLabs = Smoobu within £2 on open nights (pull notes).
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). **[pull]** = occupancy change vs the 6 Dec pull. Compression ≥ +5, soft ≤ −2.
- **est. matched** = mixed daily P50 × (bedroom summary P50 ÷ mean mixed P50 7 Dec – 3 Jan); factors (`fac07.txt`): P04 1.05, P13 0.88, P11 1.06, P05 1.16, P20 1.12, P12 0.90, 3588993 0.97, P06 0.98, P01 1.12, N1 1 BR 0.88. **All est. matched values are estimates.**
- **Fortnight method unchanged** (`analyse07.py`, `cmp07.py` = 6 Dec scripts with cut-off moved to 8 Dec, the first date in `prices.csv`). Outputs in `scratchpad/m07/`: `out07.txt`, `cmp07.txt`, `extra07.txt`, `ew07.txt`, `ew.txt`, `f1821.txt`, `p11.txt`, `q1.txt`, `q3.txt`, `q5.txt`.

## 1. Submarket table
Price columns P25 / **P50 / P75** (n) from the 7 Dec `market.csv` rows (`p25`–`p75`, PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ = `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 7 Dec). Our occ = `pl_kpis.csv` `occupancy_next_30/60`.

| Area | Ref | BR | Mkt occ 30/60 (6 Dec) | P25 / **P50 / P75** £ (n) | P50 6 Dec | Our occ 30/60 (6 Dec) |
|---|---|---|---|---|---|---|
| Hoxton / Islington N1 | 13 / 19 Eagle Wharf (unmapped) | 1 | 51 / 34% (53 / 36) | 139 / **173 / 211** (186) | 173 | 13 EW 40 / 20% (43 / 22); **19 EW 43 / 22% (23 / 12)** |
| **Camden** | **P11** | 2 | 47 / 31% (48 / 32) | 235 / **294 / 328** (177) | 294 | 43 / 22% (47 / 23) |
| Shepherd's Bush | P13 | 2 | 46 / 30% (49 / 31) | 186 / **219 / 268** (114) | 215 | 57 / 28% (60 / 30) |
| St John's Wood | P05 | 4 | 51 / 34% (51 / 34) | 448 / **566 / 694** (96) | 567 | 73 / 43% (77 / 43) |
| NW8 | 3588993 Scott Ellis | 3 | 47 / 29% (47 / 29) | 311 / **378 / 477** (140) | 380 | 47 / 23% (40 / 20) |
| Barking | P04 | 2 | 28 / 17% (29 / 18) | 140 / **172 / 211** (91) | 172 | 60 / 30% (63 / 32) |
| Canary Wharf | P20 | 2 | 39 / 25% (41 / 26) | 215 / **252 / 316** (149) | 252 | 70 / 35% (73 / 37) |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 40 / 25% (41 / 26) | 219 / **262 / 329** (145) | 262 | 100%* |
| Mile End | P12 | 2 | 43 / 29% (45 / 30) | 163 / **205 / 238** (121) | 204 | 57 / 28% (57 / 30) |
| Marylebone (numbers only) | P06 | 2 | 49 / 33% (50 / 33) | 323 / **417 / 532** (213) | 415 | 93 / 97%* |
| Primrose Hill (numbers only) | P14 | 1 | 44 / 28% (`pl_kpis` only) | no row | – | 0 / 0% |
| Bayswater / Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P03 / P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 55/38, 50/32, 28/18, 51/34, 42/26, 34/22 | no row | – | * |

\* Handback or block. P15–P19 not in PriceLabs.

**Markets flat overnight:** bedroom P50s −£2 to +£4 (SB 215 → 219); market occ 30 falls 0–3 points on every compset (window rolled past the 6–7 Dec weekend). Material own-occupancy moves: **19 EW 23 → 43%** (23–29 Dec booked), 3588993 40 → 47%, P11 47 → 43%.

### Demand by submarket and period (7 Dec pull)
Mean market occ, (mean Δ vs STLY), mean mixed P50, [occ change vs 6 Dec pull].

| Submarket (ref) | 8–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–5 Mar |
|---|---|---|---|---|---|
| N1 0–2 BR (Eagle Wharf) | 58.3% (+4.4), £191 [+1.5] | 54.4% (−3.1), £211 [+0.5] | 23.0% (−0.7), £171 [+0.7] | 13.5% (**−5.5**), £174 | 10.9% (−2.8), £187 |
| Camden (P11) | 45.0% (−1.7), £260 [+1.0] | 53.1% (−4.2), £330 [−0.3] | 19.4% (+3.5), £200 [−0.5] | 14.5% (+5.9), £221 | 14.4% (+12.1), £236 |
| Shepherd's Bush (P13) | 48.3% (−0.6), £234 [+1.4] | **62.7% (+6.1)**, £293 [+0.7] | 14.9% (+2.0), £201 [+0.5] | 10.0% (+4.2), £210 [+0.9] | 9.9% (+8.2), £216 |
| St John's Wood 3–5 BR (P05) | 51.4% (+1.6), £458 [+0.4] | 61.9% (+0.1), £587 [+0.4] | 21.8% (+5.1), £345 | 15.7% (+5.9), £364 | 13.6% (+9.7), £391 |
| NW8 2–4 BR (3588993) | 46.9% (**+5.9**), £368 [−0.2] | 57.1% (−0.8), £462 | 17.3% (+4.7), £283 [+0.5] | 11.3% (+3.1), £294 | 9.6% (+6.7), £318 |
| Barking (P04) | 29.9% (+4.5), £161 [+1.1] | 42.4% (**+12.0**), £172 [+0.5] | 6.8% (+0.9), £149 | 4.6% (+0.5), £155 | 3.1% (+2.0), £155 |
| Canary Wharf (P20) | 43.8% (−2.4), £219 [+1.2] | 45.7% (+1.8), £245 | 15.1% (**+5.6**), £195 | 7.1% (+2.4), £210 | 3.7% (−2.3), £212 |
| Mile End (P12) | 40.7% (−2.4), £221 [+1.1] | 41.4% (**−18.4**), £249 [+0.8] | 14.9% (**−6.8**), £194 | 11.1% (−0.1), £202 | 9.8% (+2.3), £208 |
| Marylebone (P06) | 51.8% (+4.9), £411 [+0.7] | 53.1% (−4.4), £484 | 17.8% (+1.0), £310 | 12.8% (+3.4), £336 | 10.7% (+6.0), £352 |

Shape unchanged for the third day: Mile End weakest for Christmas/NYE and January; Barking and Shepherd's Bush lead Christmas; Canary Wharf, St John's Wood and NW8 lead January. Every period moved by ≤ 1.5 points vs the 6 Dec pull. Shepherd's Bush pre-Christmas recovered +1.4 (it slipped −1.1 yesterday).

## 2. 22 Dec drop, 18–21 Dec and the 6 Jan rise: market demand did NOT change
**22 Dec market vs 6 Dec pull, all 10 compsets: occupancy −1.3 to +0.5 points; mixed P50 −£6 to +£3.** **6 Jan: occupancy −0.2 to +1.2; P50 −£3 to +£5.** Neither move is in the market data.

**22 Dec, PriceLabs yday → today** (`q1.txt`) — **most of the cut fell on nights that are already booked or blocked:**

| Ref | 22 Dec | Status | Occ Δ STLY [pull] | Mixed P25 / P50 / P75 | Read |
|---|---|---|---|---|---|
| **P13 3064856** | **254 → 175 (−31%)** | **Booked (check-in of Booking.com 22–27 Dec, £840.75, made 16 Nov)** | +4.8 [+0.4] | 205 / 254 / 329 | no revenue effect; the 175 is a calendar value on a sold night |
| Twin 3090701 | 283 → 215 | Blocked (linked) | | | no effect |
| P11 | 270 → 199 | Booked (19–23 Dec) | +0.7 [+0.1] | | no effect |
| 3588993 / P20 / P05 | 449 → 359 / 321 → 289 / 632 → 573 | Booked | | | no effect |
| P06 / P02 | 394 → 334 / 164 → 148 | Blocked (policy) | | | no effect |
| **P04** | **200 → 162 (−19%)** | **open** | +3.5 [+0.5] | 132 / **164** / 214; est. 2 BR 172 | now at P50 (−£2), −£10 vs est. matched |
| **P12** | 301 → 280 | open (if continuing) | **−16.6** [−1.3] | 184 / **225** / 284 | still +£55 over P50 in a soft market |
| **13 EW** | **225 → 208** | open | +5.3 [0.0] | 152 / **195** / 238 | +£13 over P50 |
| 19 EW | 200 → 195 | open | +5.3 | 152 / 195 / 238 | at P50 |

- **Forecast held** (yesterday: "22 Dec will drop tomorrow on listings with low own occupancy"). 22 Dec is 15 days out today, the same lead time at which 18–21 Dec dropped (Occupancy Based Adjustment band, confirmed on P04 21 Dec yesterday: OBA −15%). Not re-pulled for 22 Dec today. **Inference: 23 Dec drops tomorrow** on P04 (201), 13 EW (232), P11 (272, open) — a forecast to check, not a fact.
- **Only three open nights matter (P04, P12, 13 EW). P04 22 Dec is the one with a compression signal (Barking Δ +3.5) and it now sits at the mixed P50.**

**18–21 Dec today:** prices held (±£2) on every listing except **P12 −5 to −6%** (294/300/276/303 → 279/284/261/285) and P11 21 Dec (booked). Market occ vs 6 Dec pull −1.2 to +2.1; P50 −£3 to +£5. Open nights vs the 18–21 Dec block fortnight (11–17 + 22–25 Dec, `f1821.txt`):

| Open night | Ours | Fortnight (yday) | Gap | Δ STLY | Mixed P25 / P50 |
|---|---|---|---|---|---|
| P13 3064856 18 / 19 / 20 / 21 | 179 / 192 / 183 / 185 | 197.6 (207.6) | **−18.6 / −5.6 / −14.6 / −12.6** | +2.6 / +6.7 / +9.3 / +3.3 | 193–207 / 240–251 (**all 4 under P25**) |
| 3588993 18 / 20 | 366 / 349 | 368.8 | −2.8 / −19.8 | +6.1 / +4.3 | 300 / 306; 393 / 391 |
| P04 20 / 21 | 161 / 163 | 167.5 | −6.5 / −4.5 | +11.1 / +5.3 | 125–128 / 160–162 (at P50) |
| 13 EW 20 / 21 | 228 / 212 | 230.1 | −2.1 / −18.1 | +11.9 / +7.3 | above P50 190 / 193 |
| 19 EW 18 / 20 / 21 | 227 / 214 / 199 | 228.3 | −1.3 / −14.3 / −29.3 | +7.4 / +11.9 / +7.3 | above P50 |
| P11 18 Dec | 215 | 214.0 | priced (+1.0) | −3.9 | under P25 222 |
| P12 18–21 | 279 / 284 / 261 / 285 | 286.5 | −7.5 / −2.5 / −25.5 / −1.5 | −1.1 / +0.7 / −1.7 / −12.1 | above P50 (not compression) |

The P13 and 3588993 gaps narrowed vs yesterday only because the fortnight fell (22 Dec cut on booked nights), not because 18–21 Dec rose.

**6 Jan rise — cause = lead-time band, not demand.** P04 6 Jan `reason` (refresh 00:38:04Z): seasonality −13%, demand (Conservative) **−5%**, **Occupancy Based Adjustment +5%**, DSO −4% = **166 (last_price 136)**; 5 Jan identical structure (OBA +5%) = 167. 6 Jan is exactly 30 days out today. By back-calculation yesterday's OBA on 6 Jan was ≈ −14% (estimate). Rises on 6 Jan: P05 353 → 439, P04 136 → 166, P13 185 → 218, twin 183 → 220, P11 155 → 183, P20 208 → 246, 3588993 281 → 318, 19 EW 183 → 214, 13 EW 183 → 194, P12 210 → 221 (`q1.txt`). Market 6 Jan: Δ STLY −2.1 to +7.9 (P20 +5.9, P05 +7.9 show genuine January strength; P11 −2.1, P12 −5.0 do not). The rise brings 6 Jan back in line with its neighbours (e.g. P13 5/6/7 Jan 204/218/184), so it removes a dip rather than creating a premium.

## 3. Existing units

### 3a. P11 Camden: 9–12 Dec rebook, 12–13 Dec, darts, 8 Dec, NYE, January
**Facts:** Booking.com **9–12 Dec, 3 n, £502.80 (£167.60/n), commission £117.32 (23.3%), made 7 Dec** (`reservations.csv`). It re-sells 3 of the 5 nights of the stay cancelled yesterday (9–14 Dec, £863.61, **£172.72/n**): **−£5.12/n (−3%)**. `prices.csv` still shows 9–11 Dec open (the booking arrived after the 00:27:39Z refresh). Yesterday's PriceLabs 9–11 Dec = 204 / 209 / 244 = **£657**; × 1.15 markup = **£755.55** Booking.com Standard list. **Paid = 0.765 × PriceLabs, 0.666 × the marked-up list.** Which rate plan / promotions produced 0.666 is NOT CHECKED (channel agent; Camden promotions per policy: Mobile 10%, Genius, Early Booker not applicable < 30 days). The proposed +25% (a-p11-rebook-0612) was not applied (no log entry).
- Against Camden: 9–11 Dec mixed P25 / P50 / P75 = £631 / **£788** / £934 (est. 2 BR ≈ £835); Δ +4.6 / −0.5 / +3.1, [pull +1.9 / +2.3 / +2.4]. The rebook paid **−£128 vs P25 and −£285 vs P50** (paid vs listed percentiles: not like-for-like, since market prices are list prices before OTA discounts).

| Nights | Ours today (yday) | Mixed P25 / **P50** / P75; est. matched (×1.06) | Δ STLY; [pull] | Read |
|---|---|---|---|---|
| **8 Dec** (Tue, min 3, tomorrow) | **201** (201) | 190 / **241** / 300; ≈ 255 | **+6.7**; [+1.1]; occ 61.8% | compression; £40 under P50 |
| **12–13 Dec** (open, min 3) | 249 / 188 = **£437** (£434) | 414 / **505** / 609; ≈ 535 | −1.6 / +2.3; [+2.0 / +1.9] | 13 Dec under P25 (188 vs 190); **−£68 vs P50** |
| **Darts 14–18 Dec** (5 n) | 168 / 170 / 175 / 178 / 215 = **£906** (£901) | 962 / **1,218** / 1,520; ≈ 1,291 | −5.8 / −6.3 / −4.8 / −4.4 / −3.9 | **under P25 on 5 of 5 (−£56)**, −£312 vs P50 |
| 12–18 Dec run (7 n, 19 Dec booked) | **£1,343** | 1,376 / **1,723** / 2,129 | | not an orphan: 7 open nights, min 3/2 |
| 23–25 Dec | 272 / 251 / 259 = £782 (£792) | 672 / **861** / 1,141 | −0.5 / −2.7 / −13.3 | −£79 vs P50 |
| **26 Dec – 2 Jan (NYE)** | 287 / 317 / 372 / 374 / 373 / 373 / 346 / 291 (yday 292…298; **−5 to −8% on 28 Dec – 1 Jan**) | | | **All 8 nights Booked** (Booking.com 26 Dec – 3 Jan, £2,244.84, made 21 Sep). The overnight cut has no revenue effect |
| 3 Jan darts final | 174 (175) | 170 / 217 / 272 | +0.1 | vs fortnight 172.9: priced (+£1.1) |
| **January 4–31** (28 open, −8% DSO) | **£4,636** (£4,626) | 4,551 / **5,520** / 7,081; ≈ 5,851 | Δ +0.8 avg early Jan; +6.8 to +9.8 on 20–23 Jan | **28 of 28 under P50 (−£884); 14 of 28 under P25** (+£85 over P25 in total) |

**Where P11 should sit against Camden (market evidence; levers are for the pricelabs agent / Corentin):**
- **8 Dec:** Camden +6.7 vs STLY and 61.8% occupied; mixed P50 **£241** (+£40). Tomorrow's night; the min 3 (Reyhan, 6 Dec) means it sells only with 9 Dec onward, which is now booked, so **8 Dec is a 1-night gap behind min 3** (7 Dec booked to 8 Dec checkout; 9 Dec booked) — it cannot sell unless the min stay is lowered for that night (min-stay is outside the market brief; flag to pricelabs agent).
- **12–13 Dec:** market at STLY and picking up (+1.9 to +2.0 overnight): **P50 £505 (+£68)**, at least P25 on 13 Dec (+£2).
- **Darts 14–18 Dec:** Camden still 4–6 points under STLY (no darts lift in the data); **P25 £962 (+£56) to P50 £1,218 is supported, P75 is not.** Today's £906 is below every Camden quartile on every night.
- **January:** Camden +3.5 vs STLY over January; P11 28/28 under P50 with the −8% PriceLabs DSO (Corentin: cut PriceLabs discounts) — the market supports at least the P50 (≈ +£884).

### 3b. P12 Mile End (handback-aware and continuing)
- Policy: last managed night **13 Dec**. `prices.csv`: **15–27 Dec still `available=True`**. No P12 entry in `get_user_logs` 6–7 Dec. P12 Vrbo copy not pushed since 6 Dec 00:31:28Z (pull notes). Whether Airbnb sells these nights: NOT CHECKED here.
- **Handback-aware:** 15–27 Dec should not be on sale; no opportunity counted.
- **Continuing view, 15–27 Dec (13 open):**

| Nights | Ours (yday) | Mixed P25 / **P50** / P75 | est. 2 BR (×0.90) | Δ STLY; [pull] |
|---|---|---|---|---|
| 15–17 Dec | 250 / 251 / 260 = £761 (£797) | 508 / **636** / 799 | 572 | −5.3 / −9.0 / −8.9 |
| 18–20 Dec | 279 / 284 / 261 = £824 (£870) | 549 / **671** / 832 | 604 | −1.1 / +0.7 / −1.7 |
| 21–25 Dec | 285 / 280 / 304 / 305 / 302 = £1,476 (£1,526) | 931 / **1,163** / 1,441 | 1,047 | −12.1 / −16.6 / −22.2 / −21.4 / −25.7; [−0.3 to −1.3] |
| 26–27 Dec | 318 / 326 = £644 (£650) | 405 / **481** / 598 | 433 | −25.6 / −28.9 |
| **All 13** | **£3,705** (£3,843, **−£138**) | 2,393 / **2,951** / 3,670 | **2,656** | occ 32.4%; **Δ avg −13.7** |

- PriceLabs cut 15–21 Dec 5–6% overnight; still **above the Mile End mixed P75 on 7 of 13 nights (+£35 in total), +£754 over the mixed P50, +£1,049 over est. 2 BR**, in the softest Christmas submarket we track (21–27 Dec 22–29 points under STLY, and slipping another 0.3–1.3 points overnight). If P12 continues, 21–27 Dec at these prices are not supported by the market; if the handback stands they should be closed.
- January 6–31 (26 open): £5,419 (£5,420) vs mixed P50 £4,986 / P75 £6,307; Δ avg −6.7.

### 3c. P13 Shepherd's Bush
- **22 Dec 175:** the check-in night of the Booking.com 22–27 Dec stay (made 16 Nov). The 254 → 175 cut is on a sold night — **no revenue effect**; the twin 3090701 (215) is blocked by the link.
- **Open 13–21 Dec (9 n): 3064856 £1,579 (yday £1,586)** vs mixed P25 £1,733 (**under P25 on 9 of 9, −£154**), P50 £2,084 (−£505), est. matched £1,834 (−£255). **18–21 Dec (Δ +2.6 / +6.7 / +9.3 / +3.3; [+0.4 to +1.4]): £739 vs P25 £811 / P50 £992.** Twin 3090701 13–21 Dec £1,933, under P50 on 9 of 9, never under P25. Engine cause (OBA −30%, recency −6%, yesterday's 15 Dec breakdown) not re-pulled today.
- January 3–31 (29 open): £5,448 vs P50 £5,818 (−£370; 25 of 29 under P50), never under P25; Δ avg +2.1.
- 14 Feb England v France: 228 (neighbourhood `final_price`) vs fortnight 226.2 — priced. Mixed P50 211.

### 3d. Eagle Wharf N1 (unmapped; base 295, min 165)
**19 EW (3593001): 23–29 Dec now booked (7 n incl. Christmas, check-in 23 Dec).** PriceLabs `booked_adr` in `prices.csv` = **£168.58/n** (≈ £1,180 for 7 n; channel and Smoobu amount not in `reservations.csv` — unmapped). N1 mixed P50 on those 7 nights = £1,438 (£205/n): **sold ≈ 18% under the mixed P50** (paid vs listed; not like-for-like). Twin 13 EW's NYE stay (29 Dec – 2 Jan, booked before 5 Dec) shows `booked_adr` £176.83.
- This booking is the "+1 Eagle Wharf 19" unmapped record. It is **not** NYE: 30 Dec – 6 Jan on 19 EW is still open.

**Is the ~25% rise on 19 EW 30 Dec – 6 Jan supported? No — it is an own-occupancy factor, not market demand.**
- `reason` 30 / 31 Dec (refresh 06:35:55Z): seasonality −14%, **demand +31% / +32%** (STR +30 / +31%, hotel +1%), **Occupancy Based Adjustment +0%**, DSO +5% → **348 / 349 (`last_price` 279 / 281)**; neighbourhood occ 60%, "High Demand"; engine `optimal_price` 277 / 278. Back-calculation: 279 / 1.05 / 332 ≈ 0.80, i.e. **yesterday's OBA ≈ −20% (estimate)**; the booking lifted own occupancy next 30 from 23% to 43% and the OBA band moved to 0%. The `user_price` field still reads 279 / 281 (whether 348 / 349 reached Airbnb is NOT CHECKED).
- Market on those nights did not move: occ vs 6 Dec pull **0.0 to +1.1**, P50 unchanged (±£0), Δ STLY −2.9 to +2.3.

| 19 EW open 30 Dec – 6 Jan | Ours today (yday) | N1 mixed P25 / **P50** / P75 | est. 1 BR (×0.88) | Δ STLY |
|---|---|---|---|---|
| 30–31 Dec, 1–2 Jan (min 4) | 348 / 349 / 315 / 298 = **£1,310** (£1,052) | 695 / **840** / 1,083 | 739 | −2.5 / +2.3 / +1.7 / +1.6 |
| 3–6 Jan (min 3) | 216 / 208 / 219 / 214 = **£857** (£696) | 550 / **685** / 862 | 603 | −1.5 / −2.9 / −0.6 / −1.5 |
| **All 8** | **£2,167** (£1,748, +£419, +24%) | 1,245 / **1,525** / 1,945 | **1,342** | avg −0.4 |

- **Now above the N1 mixed P75 on 6 of 8 nights (+£222 over P75 in total; +£642 over P50; +£825 over est. 1 BR).** Yesterday the same 8 nights sat between P50 and P75. The twin 13 EW sold NYE at £176.83/n and 19 EW sold Christmas at £168.58/n; the market evidence supports roughly the P50–P75 band (yesterday's level), not today's. 3–6 Jan is the weakest part (occ 27–31%, below STLY) and is now at/above P75 every night.
- 19 EW 13–22 Dec (10 open): £2,063 (unchanged) vs P50 £1,887 / P75 £2,264; Δ +0.1 to +11.9.

**13 EW (3593000):** 22 Dec 225 → 208 (band); 23–28 Dec (6 open) £1,511 vs P50 £1,220 / P75 £1,514 (at P75; Δ −9.4 to +3.4, 26–27 Dec −8.8 / −9.4); 29 Dec – 2 Jan booked; 6 Jan 183 → 194. Open 8 Dec – 1 Jan: 14 n £3,291 vs P50 £2,746 / P75 £3,343. Own occ 30 43 → 40%. 13 and 19 EW now identical on only 10 of 60 dates (30 yesterday).

### 3e. P05, Scott Ellis NYE, P20, P14 (numbers only)
- **P05** (4 BR P50 566): open Dec nights 8 / 13 / 14 Dec 423 / 447 / 438 (min 2) vs mixed P50 per night (est. 4 BR ×1.16). Orphans 21 Dec **1,918** (yday 1,908) and 29 Dec **2,507** (2,490), min 1, vs mixed P75 686 / 808. **January (25 open) £9,451 (yday £8,894, +£557: 6 Jan 353 → 439 and the 28 Jan – 2 Feb rises)** vs mixed P50 £8,511, est. 4 BR ≈ £9,873; 0 nights under P50; Δ avg +4.4. **Extension 29 Jan – 2 Feb:** added night 1 Feb = +£260.86 total (+£40.43 commission); PriceLabs 1 Feb yesterday **343** (booked_price 343) → paid/PriceLabs **0.76**; St John's Wood mixed P50 1 Feb 348, Δ +6.7. **2 Feb is now a 1-night gap** (361, min 4). Valentine's 14 Feb 428 (`final_price`) vs fortnight 437.6 (−£9.6); Δ +1.9.
- **3588993 Scott Ellis NYE 29 Dec – 3 Jan: 620 / 615 / 615 / 508 / 478 / 340 = £3,176** (yday 680 / 653 / 653 / 533 / 501 / 354 = £3,374, **−£198**; no edit logged) vs NW8 mixed P25 £1,873 / **P50 £2,514** / P75 £3,191 (**−£15 under P75 in total**; 29–31 Dec still over P75 608 / 603 / 577 by £12 / £12 / £38), est. 3 BR £2,439. Δ −5.0 / −3.6 / +3.3 / +11.0 / +8.8 / +5.7; [pull −0.2 to +0.3]. 10–12 Dec now blocked (pull notes); 8–20 Dec open 8 n £2,715 vs P50 £2,902 (7 of 8 under P50, Δ avg +8.2). January 4–31 £7,859 vs P50 £7,845.
- **P20:** 14–17 Dec 281 / 281 / 277 / 324 = £1,163 vs mixed P75 £1,061 (+£102), Δ −7.5 to −8.6 (soft); 18 Dec 338 (P75 288); 26 Dec orphan **583** (yday 611; P75 316); 3–31 Jan £6,337 vs P50 £5,626 / est. £6,301; EAG 12–14 Jan 210 / 218 / 210 (Δ +7.3 / +6.4 / +8.6). Own occ 30 73 → 70%.
- **P14:** 60 of 60 nights (8 Dec – 5 Feb) open at **565 every night**, sum £33,900; min 3 (35 n) / 4 (25 n). Recommended base 523 (pull notes). `pl_kpis`: own occ 0 / 0%; market 44 / 28%.
- P06 (numbers only): one open night, 12 Dec **536** (yday 510), Δ +6.2.

## 4. Demand calendar, next 90 days (7 Dec – 7 Mar)
**Re-checked 7 Dec 2026 ~07:10Z by WebSearch restricted to venue / organiser / official domains** (search summaries, not page reads). Attendance: none stated in today's results (yesterday's Ally Pally "record 180,000 tickets" not re-seen today — UNVERIFIED today).

| Event | Dates (checked 7 Dec) | Sources |
|---|---|---|
| World Darts Championship, Alexandra Palace (Great Hall) | **Fri 11 Dec – Sun 3 Jan.** Today's summaries: **Round One 11–19 Dec, Round Two 20–23 Dec** (yesterday: R1 11–23), R3/R4 27–30 Dec, QF 1 Jan, SF Sat 2 Jan 19:30, final Sun 3 Jan 20:00 | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC R1 schedule](https://www.pdc.tv/news/2026/december/01/2026-27-paddy-power-world-darts-championship-round-one-schedule/) |
| London International Horse Show, ExCeL | **Thu 17 – Mon 21 Dec** (FEI schedule 16–21) | [organiser](https://londonhorseshow.com/), [ExCeL](https://www.excel.london/whats-on/london-international-horse-show), [FEI PDF](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) |
| Arsenal home, Emirates | Real Madrid (UCL) **Wed 9 Dec 20:00**; Bournemouth **Sun 13 Dec 14:00**; Man Utd **Sun 20 Dec 16:30**; Ipswich **Sat 2 Jan 15:00**; Brentford **Tue 5 Jan 19:30**; Newcastle **Sat 23 Jan** (15:00 vs 17:30 conflict); Sabah (UCL) **Wed 27 Jan 20:00** | [rearranged](https://www.arsenal.com/news/four-premier-league-games-in-december-rearranged-aEZa13B0GnMw), [festive](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl), [January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr), [residents](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents) |
| The O2 arena | Bryson Tiller / Level 42 7; Ocean Colour Scene 9; Christmas at the Movies 10; RnB Winter Ball 13; McLaren LIVE and Five Finger Death Punch 14; The Darkness and Don Toliver (rescheduled) 16; Greg Davies 17 (one listing 18); Kasabian 18; Disney On Ice 24 Dec – 3 Jan; Hot Wheels 9–10 Jan; Anirudh 16 Jan; A Boogie 27 Jan. **Pete Tong 11–12 Dec and Kehlani 8 Dec not in today's results (UNVERIFIED)** | [O2](https://www.theo2.co.uk/events/venue/the-o2-arena) |
| NYE fireworks | **Thu 31 Dec 20:00 – Fri 1 Jan 00:30**; Ticketmaster only; resale live from 10:00 Mon 7 Dec | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026) |
| EAG Expo / EAG360, ExCeL | **Tue 12 – Thu 14 Jan** | [ExCeL](https://www.excel.london/whats-on/eag-expo-2026), [eagexpo.com](https://www.eagexpo.com/) |
| London Art Fair, BDC N1 | **19–24 Jan** (preview Tue 19; public 20–24) | [BDC](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/), [fair](https://www.londonartfair.co.uk/) |
| England v France, Allianz Stadium | **Sun 14 Feb 15:10** (one ticketing page still "TBC") | [Six Nations](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-france-14022027-1510), [England Rugby](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027) |
| Not re-checked today (UNVERIFIED today) | West Ham home games; BDC FOCUS/GIANT 7–8 Dec, droidcon 10–11 Dec, Adventure Travel Show 9–10 Jan, Garden Press 16 Feb, Workspace Design Show 24–25 Feb; MegaCon ExCeL 23–24 Jan; Cisco Live ExCeL 8–12 Feb | – |

**VENUES** (`seeker-estates/build/properties.py`, md5 `f739399a…`, unchanged): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Regent's Park → P05, P06, P14, P17; Emirates → P08. P20, P12, 3588993 and Eagle Wharf are not in VENUES (mapped by proximity).

| Nights | Event | Venue | Open properties | Effect (Δ) | Ours £ vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| 8 Dec | Kehlani (UNVERIFIED) | O2 | P04 | +6.1 | 147 vs 147.2 | no (−£0.2), unverified |
| 8 Dec | (no verified event) | – | P11 | **+6.7** compression | 201 vs P50 241 | no; 1-night gap behind min 3 |
| 9 Dec | Arsenal v Real Madrid 20:00 | Emirates | none open (P08 blocked; 13 EW and 19 EW booked) | – | – | n/a |
| 12–13 Dec | Darts R1; RnB Winter Ball 13 | Ally Pally / O2 | P11; P04 13 | −1.6 / +2.3; P04 +5.6 | P11 £437 vs P50 £505; P04 151 vs 147.2 | P11 under P50; P04 yes (+£3.8) |
| 13 Dec | Arsenal v Bournemouth 14:00 | Emirates | 19 EW | +0.1 normal | 201 vs 215.6 | no (−£14.6), normal demand |
| 14–17 Dec | Darts R1; McLaren / FFDP 14, Darkness 16, Greg Davies 17 | Ally Pally / O2 | P11; P20 | P11 −5.8/−6.3/−4.8/−4.4; P20 −8.0/−7.9/−7.5/−8.6 soft | **P11 168/170/175/178 vs 213.7**; **P20 16 Dec 277 vs 307.7**; 17 Dec 324 | **P11 no; P20 16 Dec no**; P20 17 Dec yes |
| 17–21 Dec | Horse Show; Kasabian O2 18 | ExCeL / O2 | P20 17–18; P04 20–21 | P20 −8.6/−1.3; P04 +11.1/+5.3 | P20 324/338 vs 307.7; P04 161/163 vs 155.9 | yes (P04 under its local 18–21 fortnight 167.5) |
| 18–21 Dec | pre-Christmas weekend; Darts R1/R2 | – | P13, 3588993, P12, EW | SB +2.6/+6.7/+9.3/+3.3; NW8 +6.1/+4.3 | section 2 | **no on P13 (4 n)**, 3588993 20 Dec |
| **20 Dec** | **Arsenal v Man Utd 16:30**; Darts R2 | Emirates / Ally Pally | 13 EW, 19 EW | **+11.9** | 13 EW 228 vs 225.1; 19 EW 214 vs 223.5 | 13 EW yes (+£2.9); **19 EW no (−£9.5)** |
| 22 Dec | engine band drop | – | P04, P12, 13 EW, 19 EW | +3.5 / −16.6 / +5.3 | section 2 | P04 at P50 (no event) |
| 15–27 Dec | (P12 open if continuing) | – | P12 | Δ avg −13.7 | £3,705 vs P50 £2,951 / P75 £3,670 | over-priced vs a soft market |
| 23–25 Dec | Darts R2 23; Disney On Ice from 24 | Ally Pally / O2 | P11; 13 EW | P11 −0.5/−2.7/−13.3 | P11 272/251/259 vs 210.8 | yes (+£40 to +£61) |
| 26 Dec | Disney On Ice | O2 | P20 | −2.2 | 583 vs 310.9 | yes (orphan) |
| 27 Dec – 3 Jan | Darts R3–final; NYE 31 Dec | Ally Pally / Embankment | 19 EW 30 Dec – 6 Jan; 3588993 29 Dec – 3 Jan | N1 −2.5 to +2.3; NW8 −5.0 to +11.0 | 19 EW £2,167 vs P75 £1,945; 3588993 £3,176 vs P75 £3,191 | yes (19 EW above P75; 3588993 at P75) |
| 2 Jan | Arsenal v Ipswich 15:00; Darts SF | Emirates / Ally Pally | 19 EW | +1.6 | 298 (P75 235) | yes |
| 3 Jan | Darts final | Ally Pally | P11 | +0.1 | 174 vs 172.9 | yes (+£1.1) |
| 5 Jan | Arsenal v Brentford 19:30 | Emirates | 13 EW, 19 EW | −0.6 | 196 vs 185.4; 219 vs 194.3 | yes |
| **12–14 Jan** | **EAG Expo** | ExCeL | P20, P04 | P20 **+7.3 / +6.4 / +8.6**; P04 −2.4 / −0.2 / +4.7 | P20 210/218/210 vs 213.6; P04 137/138/139 vs 140.4 | **P20 12 & 14 Jan no (−£3.6 each)**; P04 no (−£3.4/−£2.4/−£1.4) |
| 19–24 Jan | London Art Fair | BDC N1 | 13 EW, 19 EW | −5.8 to +1.0 soft | 185–202 vs 188.6–189.0 | yes except 24 Jan (−£3.0 / −£3.6) |
| 23 Jan | Arsenal v Newcastle | Emirates | EW | −0.7 | 201 / 202 vs 191.8 / 191.4 | yes |
| 27 Jan | Arsenal v Sabah (UCL) | Emirates | EW | +6.6 | 197 vs 189.1 / 189.3 | yes |
| 23–24 Jan | MegaCon (not re-checked) | ExCeL | P20 | +7.1 / +4.0 | 239 / 210 vs 214.6 | 24 Jan no (−£4.6) |
| 8–12 Feb | Cisco Live (not re-checked) | ExCeL | P20, P04 | – | P20 253–291 vs 245.2; P04 171–183 vs 164.0 | yes |
| **14 Feb** | **Valentine's (Sun) / England v France 15:10** | – / Twickenham | P05; P13; EW | P05 +1.9; SB n/a; N1 −5.4 | P05 428 vs 437.6; P13 228 vs 226.2; EW 221 vs 229.5 | **P05 no (−£9.6)**; P13 yes; EW no (−£8.5, soft) |

## 5. Missed compression (same method and 17 Nov event set, nights 8 Dec – 17 Jan)
`analyse07.py`; `cmp07.py` on `m06/out06.txt` vs `m07/out07.txt`. All nights bookable (`available=True`), PriceLabs = Smoobu.

| Ref | Night | Event | Ours 7 Dec (6 Dec) | Fortnight (6 Dec) | Gap £ (6 Dec) |
|---|---|---|---|---|---|
| **P11** | **14 Dec** | Darts R1 | 168 (167) | 213.7 (219.5) | **45.7** (52.5) |
| **P11** | **15 Dec** | Darts R1 | 170 (171) | 213.7 (219.5) | **43.7** (48.5) |
| **P11** | **16 Dec** | Darts R1 | 175 (174) | 213.7 (219.5) | **38.7** (45.5) |
| **P11** | **17 Dec** | Darts R1 | 178 (176) | 213.7 (219.5) | **35.7** (43.5) |
| **P20** | **16 Dec** | Darkness / Horse Show block | 277 (276) | 307.7 (313.3) | **30.7** (37.3) |
| P04 | 8 Dec | Kehlani (UNVERIFIED) | 147 (148) | 147.2 (148.2) | 0.2 (0.2) |
| | | **Total, same event set** | | | **6 nights / £194.7** (6 Dec **6 / £227.5**) |
| | | Verified events only | | | **5 / £194.5** |

**Change vs yesterday: 0 nights, −£32.8.**
- **Decomposition (same 6 nights):** event-night prices moved **−£3 net** (P11 +1 / −1 / +1 / +2, P20 +1, P04 −1 → gap effect −3); **the fortnight fell £29.8** (P11 219.5 → 213.7, −£5.8 × 4, because 21–22 Dec fell 217 → 199 and 270 → 199 on nights that are booked but stay in the fortnight under the method; P20 313.3 → 307.7 because 22–25 Dec fell on booked nights). **Net −£32.8.**
- **Read: the headline improved only because the 22 Dec band cut lowered the comparison nights. No event night was raised.** P11 darts R1 is £312 under the Camden mixed P50 (5 n 14–18 Dec) and £56 under P25.

**Not counted** (outside the 17 Nov set, after 17 Jan, or unverified):
- **18–21 Dec on compression nights (18–21 block fortnight):** P13 3064856 **£18.6 + £5.6 + £14.6 + £12.6 = £51.4** (yday £87.4; fortnight 207.6 → 197.6) and all 4 under the mixed P25; 3588993 18 / 20 Dec £2.8 + £19.8 (21 Dec now booked); P04 20 / 21 Dec £6.5 + £4.5; 13 EW 20 / 21 Dec £2.1 + £18.1; 19 EW 18 / 20 / 21 Dec £1.3 + £14.3 + £29.3; P12 £7.5 / £2.5 / £25.5 / £1.5 (Mile End not compression). P11 18 Dec now priced (+£1.0).
- **P11 8 Dec (Δ +6.7, no verified event): £40 under mixed P50; unsellable behind min 3.**
- 19 EW 13 Dec Arsenal v Bournemouth (Δ +0.1): £14.6. **19 EW 20 Dec Arsenal v Man Utd (Δ +11.9): £9.5** (yday £0.6 — the gap grew because 23–25 Dec in its fortnight are now booked and repriced +23–25%, an artefact of the method); 13 EW 20 Dec priced (+£2.9).
- P20 EAG 12 / 14 Jan £3.6 / £3.6 (Δ +7.3 / +8.6, verified); P04 EAG 12 / 13 / 14 Jan £3.4 / £2.4 / £1.4 (6 Jan rise lifted the fortnight; Δ −2.4 / −0.2 / +4.7).
- P05 14 Feb £9.6; P20 MegaCon 24 Jan £4.6 (not re-checked); EW Art Fair 24 Jan £3.0 / £3.6 (soft); EW 14 Feb £8.5 (soft).

**Larger under-market items outside the headline:**
- **P11 12–18 Dec, 7 open nights: £1,343, −£380 vs Camden mixed P50, under P25 on 6 of 7; plus 8 Dec −£40 vs P50. The 9–11 Dec rebook sold at £167.60/n (−3% vs the cancelled stay).**
- **P13 3064856 13–21 Dec: £1,579, under the mixed P25 on 9 of 9 nights (−£154 vs P25, −£505 vs P50).**
- P11 January −£884 vs mixed P50 (28/28 nights, −8% DSO).
- P04 January (2–31) £3,962 vs mixed P50 £4,173 (25/28 under, 5.8% occupancy, −4% DSO).

**Priced above the market:** **19 EW 30 Dec – 6 Jan (£2,167, over mixed P75 on 6/8, +£222; +24% overnight on an OBA step, market flat)**; P12 15–27 Dec (£3,705, over P75 on 7/13, Δ avg −13.7); P20 14–17 Dec (+£102 over P75, Δ −7.5 to −8.6); orphans P05 21 / 29 Dec (1,918 / 2,507) and P20 26 Dec (583); 3588993 29–31 Dec (over P75 by £12 / £12 / £38; NW8 −5.0 / −3.6 / +3.3).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived; summary horizon not stated). Daily percentiles mix bedroom counts (Camden 1–3 BR, SB 2–3, Mile End 2–3, P05 3–5, N1 0–2, NW8 2–4), so all est. matched / "where it should sit" figures are ESTIMATES. Market percentiles are list prices; comparisons with paid amounts (P11 rebook, 19 EW `booked_adr`) are not like-for-like. No Market Dashboard or Competitor Listings pulled. Not pulled: 3593001 (same coordinates as 3593000), 3090701 (uses 3064856), P14, P09, P02/P03/P07/P08/P10, P15–P19.
2. **Causes:** 22 Dec band drop not re-pulled with `reason` (inferred from yesterday's P04 21 Dec). Yesterday's OBA values on 19 EW 30–31 Dec (≈ −20%) and P04 6 Jan (≈ −14%) are back-calculations. Whether 19 EW's 348 / 349 reached Airbnb (`user_price` still 279 / 281) NOT CHECKED. "23 Dec drops tomorrow" is a forecast.
3. **P11 rebook:** rate plan and promotions behind 0.666 × list NOT CHECKED; commission 23.3% vs the 18% Camden booster NOT CHECKED (channel agent). The booking postdates the 00:27:39Z PriceLabs refresh (9–11 Dec still open in `prices.csv`).
4. **19 EW booking:** channel and Smoobu amount not available (unmapped); `booked_adr` £168.58 from PriceLabs only.
5. **P12:** handback vs continuing still unconfirmed; Airbnb / Smoobu status from 15 Dec NOT CHECKED here.
6. **Events:** domain-restricted search summaries, not page reads. Open conflicts: darts R1 end 19 vs 23 Dec (today's summary 11–19 with R2 20–23); Greg Davies 17 vs 18 Dec; FFDP 14 Dec vs 27 Jan (earlier); Pete Tong 11–12 Dec and Kehlani 8 Dec absent today; Arsenal v Newcastle 15:00 vs 17:30; England v France "TBC" on one page. West Ham, BDC events, MegaCon, Cisco not re-checked today. No attendance figure confirmed today.
