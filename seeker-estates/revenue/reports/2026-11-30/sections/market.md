# Market & demand calendar: run D = 2026-11-30 (window 30 Nov 2026 – 27 Feb 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: P02/P03/P06/P07 intentional blocks (P06 numbers only); P14 special setup (numbers only); P13 = one flat (3064856 + 3090701); 15% / 20% stay discounts; Visibility Booster; +15% Booking.com markup and derived rate plans.
- **PriceLabs calls today (read-only, strictly one per message):**
  - `get_neighbourhood_data` (detail, future prices + occupancy), 07:22–07:24Z, in order: 3588993, P13 3064856, P04 3562176, P11 3064196, P05 3166592, P20 3547481, P06 3288517, P12 2699998, P01 3320302. Each checked (listing_id match, 540 stay dates, `all_operations_ok=true`, source NL) and saved to `scratchpad/m30/neigh_<id>.json`.
  - `get_user_logs` (listing, 29–30 Nov): **34 entries, all Reyhan**, 29 Nov 20:51–21:28Z (summary in `scratchpad/m30/logs30.txt`).
  - No other PriceLabs call. No write tool used.
- **`market.csv`:** `data/snapshots/2026-11-30/market.csv` did not exist. Under `.market.csv.lock` I copied it forward from 29 Nov (106 lines; md5 of the first 106 lines = the 29 Nov file, `d566b4c1…`) and appended 9 rows sourced "pulled 2026-11-30 07:22-07:24Z" → 115 lines (`scratchpad/m30/wmarket30.py`).
- **Prices:** `prices.csv` 30 Nov, column `pricelabs_price`, covers **1 Dec – 29 Jan** (tonight, 30 Nov, is not in the file). "yday" = 29 Nov `prices.csv`. Feb prices = neighbourhood `final_price`. Causes: raw `uncustomized_price` (engine) vs `price`, 29 vs 30 Nov raw.
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly` (points). Daily P25–P90 mix bedrooms. "est. matched" = mixed P50 × (summary bedroom P50 ÷ mean mixed daily P50, next 30 days); factors today P04 1.08, P13 0.89, P11 1.08, P05 1.17, P20 1.12, P12 0.91, P06 0.98, 3588993 0.99. **Estimates.**
- **Fortnight method unchanged:** `scratchpad/m30/analyse30.py` = `m29/analyse29.py` with only the cut-off moved to 1 Dec (first date in `prices.csv`). Outputs `m30/out30.txt`, `cmp30.txt`, `win30.txt`, `items30.txt`.

## 1. Submarket table
Prices P25 / P50 / P75 / P90 (n) from the `market.csv` 30 Nov rows (PriceLabs Nearby Listings `summary_table`, bedroom-matched). Mkt occ 30/60 = `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 30 Nov). Our occ = `pl_kpis.csv` `occupancy_next_30/60` (29 Nov in brackets).

| Area | Ref | BR | Mkt occ 30/60 | P25 / **P50 / P75** / P90 £ (n) | P50 29 Nov | Our occ 30/60 |
|---|---|---|---|---|---|---|
| Camden | P11 | 2 | 48 / 34% | 232 / **293 / 325** / 372 (172) | 293 | 57 / 37% (43 / 68) |
| Shepherd's Bush | P13 | 2 | 46 / 32% | 185 / **214 / 267** / 351 (115) | 215 | 57 / 37% (57 / 37) |
| St John's Wood (4 BR) | P05 | 4 | 50 / 36% | 457 / **570 / 685** / 1,161 (93) | 573 | 73 / 45% (73 / 45) |
| St John's Wood NW8 (3 BR) | 3588993 Scott Ellis Gardens (unmapped) | 3 | 45 / 31% | 310 / **377 / 474** / 645 (149) | 377 | 67 / 42% (60 / 38) |
| Barking | P04 | 2 | 25 / 17% | 142 / **174 / 210** / 247 (90) | 175 | **60 / 38%** (37 / 28) |
| Canary Wharf | P20 | 2 | 39 / 28% | 214 / **252 / 314** / 426 (147) | 252 | 80 / 48% (80 / 48) |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 39 / 27% | 217 / **260 / 333** / 440 (143) | 260 | 100 / 100%* |
| Mile End (last night 13 Dec) | P12 | 2 | 43 / 31% | 162 / **203 / 234** / 290 (116) | 204 | 63 / 82% |
| Marylebone (numbers only) | P06 | 2 | 50 / 36% | 319 / **414 / 529** / 666 (215) | 414 | 87 / 93% |
| Primrose Hill (numbers only) | P14 | 1 | 45 / 30% (`pl_kpis` only) | no row (not pulled) | – | 0 / 0% |
| Greenwich (gone) / Islington, Hanger Lane (handed back) / Woolwich, Ladbroke Grove, Bayswater (intentional blocks) | P09 / P08, P10 / P07, P02, P03 | – | `pl_kpis` only | no row | – | * |

\* Inflated by handback or blocks. No `market.csv` / `pl_kpis` row for P15 Bow/Devons Rd, P16 Little Venice, P17, P18 Fulham, P19 Kings Langley.
- **Market flat again:** bedroom P50 moved −£3 (P05) to £0; market occ 30 moved −1 to +1 point.
- **Our side:** P04 occ 30 37 → 60% (the two new Airbnb stays, 7 of 30 nights). P11 occ 30 43 → 57% but occ 60 68 → 37% (January reopening now counted as inventory — inference, NOT CONFIRMED). 3588993 60 → 67%.

## 2. Items in the brief

### Edits since 29 Nov (`get_user_logs`, 29 Nov 20:51–21:28Z, all Reyhan)
| Listing | Override (copied to twin / Vrbo where noted) | Visible effect in `prices.csv` (yday → today) |
|---|---|---|
| P14 3267077 | base 525 → 565 (20:51:23), min 450 → 565 (20:51:32) | every night 1 Dec – 29 Jan ≥ 565 |
| P12 2699998 | 30 Nov–1 Dec −5% min 3; **7–11 Dec −5% min 3**; 12–13 Dec min 2 (no price) (+Vrbo) | 1 Dec 234 → 228; 7–11 Dec 240/243/246/247/271 → 234/236/240/241/258; 12 Dec min 2 |
| P11 3064196 | 30 Nov–1 Dec −2% min 3; **14–16 Dec −2% min 3**; **23 Dec −2% min 3** (+Vrbo) | 14–16 Dec 197/216/222 → 193/211/218; 23 Dec 273 → 268 |
| P13 3064856 | 7 Dec −5% min 3; 8–9 Dec min 2 no price; 19–21 Dec min 2 (copied to 3090701 + Vrbo) | 7–9 Dec 193/188/189 → 198/203/203 (the earlier −7% replaced); twin 176/172/172 → 180/185/185 |
| P05 3166592 | 30 Nov −5% min 3; **1–2 Dec −2% min 2** | 1–2 Dec 425/428 → 456/461 (replaces Reyhan's −10%) |
| P06 3288517 | 6–7 Dec min 2; 12 Dec +50% then **+75% min 1** | 12 Dec 280 → 500; 6–7 Dec 270/257 → 276/263 at min 2 |
| P20 3547481 | **1–31 Jan −7% min 3** | 26 open Jan nights £5,808 → £5,691 (−£117, −2.0% only: probably replaced an earlier override — NOT CONFIRMED) |
| 3588993 | 29 Dec **+150% min 1**; removed 3–4 Jan and 7–9 Jan overrides; 16–18 Dec min 3; 19–20 Dec min 2 | 29 Dec 630 → 1,374; 16–20 Dec +9% (435/460/506/535/477; `uncustomized` = price, engine) |

- Reyhan's 27 Nov discounts: P05 −10% on 1–2 Dec is now replaced by −2%; P12 30 Nov–1 Dec −2% replaced by **−5%** (deeper) and extended to 7–11 Dec; P11 gets new −2% cuts on darts nights. All go to Corentin as "confirm or revert" (a-reyhan-2011), not new proposals.

### P04 Barking: the two Christmas-period stays vs the Barking market (refresh 06:42:50Z 30 Nov)
PriceLabs has registered both (`booking_status` Booked, raw `ADR` 109.4 / 115, `booked_date` 30 Nov / 29 Nov). Reservations from `reservations.csv` 30 Nov (`total_gbp` used as room, per the Dispatcher).

| Stay (Airbnb) | Paid room £ (/n) | Smoobu list at sale | Mixed P25 / **P50** / P75 | 2 BR P25 / **P50** × n | est. matched (×1.08) | Occ Δ |
|---|---|---|---|---|---|---|
| 16–20 Dec, 4 n, made 30 Nov | **437.58 (109.40)** | 572 | 530 / **629** / 828 | 568 / **696** | ≈ 679 | +2.2 / +4.0 / +3.8 / +6.6 |
| 24–27 Dec, 3 n, made 29 Nov | **345.01 (115.00)** | 451 | 419 / **517** / 651 | 426 / **522** | ≈ 558 | +7.4 / **+11.6** / +4.3 |
| **Both, 7 n** | **782.59** | 1,023 | 949 / **1,146** / 1,479 | 994 / **1,218** | ≈ 1,237 | – |

**Left on the table — ESTIMATE (market listed prices today; the 29 Nov file gives the same within £6: P50 630 / 523):**
- vs the Barking 2 BR median: **£435** (£258 + £177); vs est. matched ≈ £454; vs mixed P50 £363.
- Floor case, vs the 2 BR **P25**: **£211** (£130 + £81). Both stays sold under the Barking 2 BR P25 (£109.40 and £115.00/n vs £142).
- Split of the £435 vs the 2 BR median: **£240 is the 0.765 paid-vs-Smoobu layer** (572 → 437.58 and 451 → 345.01), **£195 is our list price under the median** (572 vs 696, 451 vs 522). On Christmas Day the market was +11.6 points over STLY.
- For a-airbnb-rules / t-p04-xmas-1711 / a-reyhan-2011: Reyhan's −5% (6–26 Dec) sat inside the Smoobu list; its size on these 7 nights is ≈ £54 of list (1,023 / 0.95 − 1,023), ESTIMATE.

**After the sale, the booked nights now show 183–199 (16–19 Dec) and 199 (24–26 Dec) in PriceLabs/Smoobu** — display only, sold nights.

**Remaining open P04 December runs:**
| Nights | Ours today (yday) | Mixed P25 / **P50** / P75 | 2 BR P50 × n | est. matched | Occ Δ | Read |
|---|---|---|---|---|---|---|
| 6–9 Dec (4, min 3) | 141 / 143 / 144 / 141 = **£569** (£605) | 492 / **605** / 801 | 696 | ≈ 653 | −8.2 / −1.2 / +1.5 / −6.3 | under the P50 (−£36); soft market |
| **13–15 Dec (3, min 3; 3-night gap 10–13 → 16 Dec)** | 149 / 145 / 146 = **£440** (£446) | 376 / **462** / 593 | 522 | ≈ 499 | +4.7 / −0.4 / −1.5 | **−£22 vs mixed P50, −£82 vs 2 BR P50**; 13 Dec RnB Winter Ball (O2) |
| **20–23 Dec (4, min 3; exact gap 20 → 24 Dec)** | 194 / 192 / 191 / 199 = **£776** (£586) | 516 / **640** / 833 | 696 | ≈ 691 | +7.3 / +3.2 / +3.9 / +6.4 | **+£190 overnight; now +£136 over the P50, −£57 under the P75.** At the 0.765 Airbnb layer it would pay ≈ £594 (ESTIMATE), still under the 2 BR median |

- **Cause of the overnight moves (no P04 edit logged):** 20–23 Dec is engine plus layer: `uncustomized` 182 → 215 (20 Dec), 193 → 225 (23 Dec), and price/uncustomized rose 0.80 → 0.90. 6–9 and 13–14 Dec fell (engine `uncustomized` 187 → 180 on 6 Dec; layer). 15 Dec rose 136 → 146. 2 Dec (single open night, min 1) 403 → 376. The ~6–7% "cut on 29 nights" in the brief is really cuts on 6–14 Dec plus a ~33% **rise** on 20–23 Dec.
- 1455 status (open 16–19 Dec?): channel section, NOT CHECKED here.

### P12 Mile End: last week before the 13 Dec handback (refresh 29 Nov 21:24Z)
Tonight 30 Nov: neighbourhood `final_price` 243, mixed P50 198 / P75 239, Δ −7.0 (it lapses tonight).

| Nights | Ours today (yday) | Mixed P25 / **P50** / P75 | 2 BR P50 / P75 × n | est. matched (×0.91) | Occ / Δ |
|---|---|---|---|---|---|
| 1–3 Dec (3) | 228 / 246 / 250 = **£724** (£728) | 504 / **636** / 785 | 609 / 702 | ≈ 579 | 52.5%; −8.3 / −10.7 / −12.1 |
| 7–11 Dec (5, −5% min 3) | 234 / 236 / 240 / 241 / 258 = **£1,209** (£1,247) | 859 / **1,083** / 1,328 | 1,015 / 1,170 | ≈ 986 | 42.6%; −6.1 / −0.6 / +6.8 / −2.2 / +7.5 |
| 12–13 Dec (2, now min 2) | 271 / 246 = **£517** (£514) | 348 / **435** / 547 | 406 / 468 | ≈ 396 | 41.6%; +2.1 / +0.5 |
| **All 10 open** | **£2,450 (£245/n)** (£2,489) | 1,711 / **2,154** / 2,660 | **2,030 / 2,340** | ≈ 1,960 | 45.4%; Δ avg −2.3 |

- **Still above the Mile End market after Reyhan's −5%:** £245/n is 1.21× the 2 BR median (£203) and 1.05× the 2 BR P75 (£234). At the 2 BR median the 10 nights would list at £2,030 (−£420); at the P75 £2,340 (−£110).
- No verified major event in Mile End's catchment on these nights; 1–3 Dec runs 8–12 points under STLY.
- The 12–13 Dec min 2 removes the 1-night orphan risk next to the blocked 14 Dec only partly: a stay ending 12 Dec still leaves 1 night (13 Dec) unsellable at min 2.

### P11 Camden: January and darts (refresh 29 Nov 21:24Z)
| Nights | Ours today (yday) | Mixed P25 / **P50** / P75; est. matched (×1.08) | Occ Δ (occ) | Read |
|---|---|---|---|---|
| **3–28 Jan (26 open, min 3)** | **£4,418 (£170/n)** (£4,418) | 4,214 / **5,228** / 6,648; ≈ 5,646 | +3.7 avg (17.2%) | **26 of 26 under the mixed P50 (−£810)**; ≈ −£1,228 vs est. matched. Unchanged overnight; the −8% Jan override is still live |
| Darts R1 14–17 Dec (open) | 193 / 211 / 218 / 231 = **£853** (£867) | 755 / **977** / 1,200; ≈ 1,055 | −7.2 / −8.8 / −8.1 / −7.3 (26%) | **Reyhan's new −2% (14–16 Dec) cut a darts run already £347 under the 21 Oct policy level (£1,200)**; −£124 vs mixed P50; soft market |
| 18 Dec (R1) | 288 (288) | 277 / 344 | −4.4 | over the P50 |
| 23–25 Dec (23 = R2; no play 24–26, inferred) | 268 / 252 / 258 = **£778** (£783) | 870 / 1,185 | −3.1 / −6.3 / −13.6 | under the P50; 23 Dec −2% new |
| 3 Jan darts final | 151 (151) | 218 / 273 | −0.9 (20.2%) | **£67 under the mixed P50**; £19.1 under the fortnight |
| 8 Dec orphan (min 1) | 292 | 252 / 306 | −0.3 | over the P50 |

### P13 Shepherd's Bush: December / January (refresh 29 Nov 21:25Z)
| Nights | 3064856 (yday) | Twin 3090701 (yday) | Mixed P25 / **P50** / P75 | Occ Δ | Read |
|---|---|---|---|---|---|
| 1 Dec (+25% min 1) | 206 (206) | 187 | 175 / **214** / 282 | −4.9 | −£8 vs P50; tomorrow |
| 7–9 Dec (reopened) | 198 / 203 / 203 = **£604** (£570) | 180 / 185 / 185 = £550 (£520) | 540 / **635** / 810 | +4.0 / +0.1 / −0.4 | +£34 overnight (Reyhan replaced the −7%); −£31 vs P50; twin gap £54 |
| 13–21 Dec (9) | **£2,112** (£2,112) | **£1,842** (£1,842) | 1,752 / **2,079** / 2,641 | +7.3 … **+14.8** (avg +6.2) | main +£33 over P50; **twin −£237 (9 of 9 under); gap £270 (12.8%)** |
| 3–29 Jan (27) | **£4,359 (£161/n)** | £4,530 (£168/n) | **4,391** / 5,395 / 6,798 | +4.2 avg (13.6%) | **main 27 of 27 under the P50 (−£1,036) and £32 under the P25**; twin now £171 above main in January |
| 14 Feb Eng v France | 192 (neigh) | – | 173 / 210 / 253 | −1.2 | £1.0 over the fortnight (191.0); −£18 vs P50 |

### P06 Marylebone: 6–7 / 12 Dec (numbers only)
- **12 Dec: £500** (yday 280), after Reyhan's +75% min 1 (21:26:40Z). Mixed P50 £407, P75 £516; 2 BR P75 £529. Δ +7.8. `uncustomized` 383 (so 500 is 1.31× engine, not 1.75× — the cap/layer behind that is NOT CONFIRMED).
- **6–7 Dec: 276 / 263 = £539** (yday £527), now min 2 (`available=True`). Mixed P50 £797 (−£258); 2 BR P25 £319/n — both nights under the Marylebone P25. Δ +3.0 / +4.8.
- Together **£1,039** (yday £807).

### 3588993 Scott Ellis Gardens vs the NW8 3-bed market
3 BR summary (`market.csv` 30 Nov): P25 310 / **P50 377 / P75 474** / P90 645 (n=149). Refresh 29 Nov 21:29Z. Still unmapped (no Smoobu price column).

| Window (open) | Ours £ (yday) | Mixed P25 / **P50** / P75 (≈ est. matched, ×0.99) | vs P50 | Occ / Δ |
|---|---|---|---|---|
| 10–20 Dec (10; 15 Dec Blocked) | **4,139** (3,954) | 2,875 / **3,654** / 4,826 | +£485 (1.13×) | 46.0% / **+8.6** |
| 29 Dec orphan (+150% min 1) | **1,374** (630) | 355 / 486 / 615; P90 877 | +£888 | 59.4% / −4.3 |
| 4–23 Jan (20) | **6,247** | 4,608 / **5,815** / 7,577 | +£432 (1.07×) | 14.7% / +4.1 |
| **All 37 open to 29 Jan** | **13,665** | 9,222 / **11,679** / 15,275 | **+£1,986 (1.17×)**; excl. 29 Dec +£1,098 (1.10×) | 23.7% / +5.2 |

- **Read: ~10% over the NW8 3 BR median excluding the 29 Dec orphan; under the P75 on 35 of 37 nights. No case to cut.** 16–20 Dec rose +9% overnight (engine) into Δ +8 to +14.5 — the market supports it. **29 Dec at 1,374 is 1.57× the mixed P90** (Δ −4.3): same orphan pattern as P05/P20; "confirm or revert" for Corentin.

### P05 St John's Wood (4 BR): December and Valentine's (refresh 29 Nov 21:26Z)
| Nights | Ours (yday) | 4 BR P50 × n; mixed 3–5 BR P50; est. matched (×1.17) | Occ Δ | Read |
|---|---|---|---|---|
| 30 Nov tonight (−5% min 3) | 445 (neighbourhood) | 570; 405 | −0.5 | lapses tonight |
| 1–2 Dec (−2% min 2) | 456 / 461 = **£917** (£853) | **1,140**; 839; ≈ 982 | −4.0 / −9.5 | +£64 overnight; still **−£223 vs the 4 BR median** |
| 7–8 Dec (min 2) | 384 / 372 = **£756** (£758) | **1,140**; 859; ≈ 1,005 | +2.5 / −3.1 | −£384 vs 4 BR median; under the mixed P50 |
| 13–14 Dec (min 2) | 392 / 389 = **£781** (£788) | **1,140**; 845; ≈ 989 | +6.8 / +0.6 | −£359 vs 4 BR median |
| 21 / 29 Dec orphans (+300%) | 2,175 / 2,615 | 4 BR P90 1,161 | +2.6 / +0.4 | 1.87× / 2.25× the 4 BR P90 |
| **Valentine's 13–16 Feb** (neigh `final_price`) | 421 / **395** / 392 / 399 = **£1,607** (£1,610) | 4 BR P25 × 4 = **1,828**; mixed P50 1,510; ≈ 1,767 | +6.8 / +1.3 / −2.1 / −0.9 (12.7%) | **14 Feb £9.7 under its fortnight (404.7)**; ≈ £160–221 under est. matched / 4 BR P25. PriceLabs does not price Valentine's |

### P20 Waterford Court: 14–18 Dec, 26 Dec (refresh 29 Nov 21:27Z)
| Block | Ours (yday) | Mixed P50 / P75 / P90; 2 BR P50 / P75 × n | Occ Δ (occ) | Read |
|---|---|---|---|---|
| 14–18 Dec (min 3) | 284 / 299 / 295 / 312 / 328 = **£1,518** (£1,518) | 1,096 / **1,373** / 1,864; 1,260 / **1,570** | −9.8 / −8.9 / −7.3 / −7.2 / −1.6 (32%) | +£145 over the mixed P75 but −£52 under the 2 BR P75; soft. No case to go higher |
| 26 Dec orphan (min 1, +100%) | **555** (555) | 248 / 315 / **434**; 2 BR P90 426 | −0.4 (38.9%) | 1.28× the mixed P90; no compression |
| EAG Expo 12–14 Jan (new −7% Jan) | 210 / 211 / 202 = **£623** | 580 / 758 | **+8.6 / +8.2 / +10.3** | £4.0 / £3.0 / £12.0 under the fortnight (214.0); market compressing, Reyhan's −7% points the other way |

### P14 Primrose Hill at £565 (numbers only)
- `prices.csv` 30 Nov: 60 of 60 nights 1 Dec – 29 Jan open, `available=True`, none booked; prices 565 / 607 / 633 / 637; sum **£34,082** (29 Nov file, 30 Nov – 28 Jan: £27,465 at 450–592). Min stay 3 on 1 Dec.
- `pl_kpis` 30 Nov: our occ 30/60 0% / 0%; market occ 30/60 45% / 30%.
- Change made by Reyhan, 29 Nov 20:51Z (base 525 → 565 via "reviewPrices", min 450 → 565). No P14 compset pulled.

## 3. Demand calendar, next 90 days (30 Nov – 27 Feb)
**Re-checked 30 Nov 2026 ~07:30Z.** `WebFetch` of www.alexandrapalace.com failed again (`ENOTFOUND`, host outside the session's allowed domains), so I fetched no other venue host. **Every event fact below is a WebSearch summary restricted to the venue / organiser domain, checked 30 Nov 2026 — not a page read.**

- **World Darts Championship, Alexandra Palace, Fri 11 Dec – Sun 3 Jan, final 3 Jan 20:00** ([schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event page](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC FAQ](https://www.pdc.tv/wcfaq), [PDC calendar](https://www.pdc.tv/calendar/)). Round Three from 27 Dec; QF 1 Jan; SF 2 Jan 19:30. **Summary states "a record 180,000 tickets available"** (Great Hall, first time) — a ticket allocation, not attendance. One PDC ballot page says 4 Jan (conflict). No play 24–26 Dec is still inferred from the schedule gap.
- **The O2 arena** ([listing](https://www.theo2.co.uk/events/venue/the-o2-arena), [events](https://www.theo2.co.uk/events/)): Phoebe Bridgers 1–2 Dec; UB40 3 Dec; **Jingle Bell Ball 5–6 Dec**; Bryson Tiller 7 Dec; Kehlani 8 Dec (UNVERIFIED, earlier conflicts); Ocean Colour Scene 9 Dec; Mo Gilligan 10 Dec; **Pete Tong Ibiza Classics 11–12 Dec**; **RnB Winter Ball 13 Dec**; McLaren LIVE 14 Dec; Don Toliver 15 Dec ("rescheduled"); The Darkness 16 Dec; Greg Davies 16 or 17 Dec (conflict); Kasabian 18 Dec; Culture Club / Amr Diab 19–20 Dec (conflicting); **Disney On Ice 24 Dec – 3 Jan**. Summary says pages "captured at different times".
- **ExCeL** ([Horse Show](https://www.excel.london/visitor/whats-on/london-international-horse-show), [londonhorseshow.com](https://londonhorseshow.com/), [What's on](https://www.excel.london/visitor/whats-on), [EAG Expo](https://www.excel.london/whats-on/eag-expo-2026), [MegaCon](https://www.excel.london/m/visitor/whats-on/megacon-live), [motorsport release](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027)): **Horse Show Thu 17 – Mon 21 Dec** (organiser + venue; older 18–22 Dec item treated as outdated). **EAG Expo Tue 12 – Thu 14 Jan** (trade). Scrooge Cirque 23–28 Dec (new); London Perfume Exhibition 10–13 Dec (new); **MegaCon Live 23–24 Jan**. Cisco Live 8–12 / 7–12 Feb and Motorsport 26–28 Feb not re-searched today (carried from 29 Nov, UNVERIFIED today).
- **NYE fireworks** ([london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026)): 31 Dec – 1 Jan, Ticketmaster only, max 4, £20–55; final-batch date conflicts (20 vs 24 Nov). No attendance figure.
- **England v France, Sun 14 Feb 2027, 15:10 GMT, Allianz Stadium** ([Six Nations fixtures](https://www.sixnationsrugby.com/en/m6n/news/fixtures-round-by-round-guide-to-every-match-2027-six-nations), [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027)). One ticketing page shows kick-off "TBC".
- **Valentine's Day:** Sun 14 Feb 2027 (calendar).

Effect = Occ Δ (compression ≥ +5, soft ≤ −2). Properties from VENUES (`build/properties.py`, md5 `f739399a…`): O2 P01/P09/P07/P04; ExCeL P01/P04/P07/P15; Alexandra Palace P08/P11; Twickenham P18/P10/P13/P16; Regent's Park P05/P06/P14/P17. P20, P12 and 3588993 are not in VENUES (P20 grouped with P01 by proximity). P01 blocked/handback, P09 gone, P08/P10 handed back, P07 blocked, P15/P16/P18 not pulled.

| Nights | Event | Venue | Open properties | Effect (Occ Δ) | Ours £ vs fortnight £ | Priced by PriceLabs? |
|---|---|---|---|---|---|---|
| 1–3 Dec | Phoebe Bridgers / UB40 | O2 | P04 booked (2 Dec single at 376) | – | – | – |
| 5 Dec | Jingle Bell Ball (Sat) | O2 | P20 sold | +0.2 | – | sold |
| **6 Dec** | Jingle Bell Ball (Sun) | O2 | P04 | −8.2 soft | **141 vs 145.0** | **no (−£4.0)** |
| 8 Dec | Kehlani (UNVERIFIED) | O2 | P04 | +1.5 | 144 vs 145.1 | no (−£1.1) |
| 11–12 Dec | Pete Tong; darts opens | O2 / Ally Pally | P04 sold; P11 booked | +5.4 / +6.9 | – | sold |
| 13 Dec | RnB Winter Ball | O2 | P04 | +4.7 | **149 vs 145.6** | yes (+£3.4) |
| 14–17 Dec | Darts R1; Darkness 16 | Ally Pally / O2 | P11; P20 | P11 −7.2 / −8.8 / −8.1 / −7.3; P20 −9.8 … −7.2 | P11 **193 / 211 / 218 / 231** vs 259.8; P20 16 Dec **295** vs 309.1 | **P11 no**; P20 16 Dec no (soft) |
| 17–21 Dec | Horse Show | ExCeL | P04 20–21 open (16–19 sold £109.40/n); P20 17–18 | P04 +4.0 / +3.8 / +6.6 / +7.3 / +3.2 | P04 20–21 194 / 192 vs 140.9; P20 312 / 328 vs 309.1 | yes; **P04 16–19 sold under the 2 BR P25** |
| 13–21 Dec | pre-Christmas | – | P13; P05 13–14; 3588993 | P13 to +14.8; P05 +6.8; 3588993 to +14.5 | P13 £2,112 vs P50 £2,079; P05 £781 vs 4 BR £1,140; 3588993 £4,139 vs £3,654 | P13 yes; **P05 no**; 3588993 yes |
| 20–26 Dec | Christmas; Disney On Ice from 24 | O2 | P04 20–23 open (24–26 sold £115/n) | +7.3 / +3.2 / +3.9 / +6.4 / +7.4 / **+11.6** / +4.3 | 20–23: £194/n vs 140.9 | **yes (from today)**; 24–26 sold at −£177 vs 2 BR P50 |
| 23 Dec | Darts R2 | Ally Pally | P11 | −3.1 | **268 vs 273.4** | **no (−£5.4; −2% new)** |
| 24–25 Dec | no darts | – | P11 | −6.3 / −13.6 | 252 / 258 vs 273.4 | n/a |
| 23–28 Dec | Scrooge Cirque (new) | ExCeL | P04 23 Dec | +6.4 | 199 vs 140.9 | yes |
| 26 Dec | Disney On Ice | O2 | P20 | −0.4 | 555 vs 310.6 | yes (manual +100%) |
| 27 Dec – 2 Jan | NYE; darts R3–SF | Embankment / Ally Pally | P04, P11, P13, P05, P20 taken; 3588993 29 Dec orphan | 3588993 1 Jan +13.6 (booked) | 3588993 29 Dec 1,374 vs P90 877 | over-priced orphan |
| 3 Jan | Darts final | Ally Pally | P11 | −0.9 | **151 vs 170.1** | **no (−£19.1)** |
| **12–14 Jan** | **EAG Expo (trade)** | ExCeL | P20, P04 | P20 **+8.6 / +8.2 / +10.3**; P04 −2.8 / −1.1 / +4.4 | P20 **210 / 211 / 202 vs 214.0**; P04 139 / 141 / 144 vs 140.0 | **P20 no (−£19 over 3 n)**; P04 12 Jan −£1.0 |
| 23–24 Jan | MegaCon | ExCeL | P20 | – | 236 / **226** vs 231.1 | 23 yes; **24 no (−£5.1)** |
| 8–12 Feb | Cisco Live (UNVERIFIED today) | ExCeL | P20, P04 | – | P20 256 / 248 / 242 / 248 / 273 vs 254.6; P04 11 Feb 162 vs 162.2 | P20 9–11 under (−£25.8) |
| 13–16 Feb | Valentine's (Sun 14) | – | P05 | +6.8 / +1.3 / −2.1 / −0.9 | 421 / **395** / 392 / 399 vs 404.7 | **no (−£9.7 on 14 Feb)** |
| 14 Feb | England v France 15:10 | Twickenham | P13 | −1.2 (9.5%) | 192 vs 191.0 | level (+£1.0) |

## 4. Missed compression: open nights on events priced at or below the fortnight
Same method and 17 Nov event set, nights 1 Dec – 17 Jan. 29 Nov values in brackets.

| Ref | Night(s) | Event | Ours 30 Nov (29 Nov) | Fortnight £ (29 Nov) | Gap £ (29 Nov) |
|---|---|---|---|---|---|
| P04 | 6 Dec | Jingle Bell Ball | 141 (151) | 145.0 (153.9) | 4.0 (2.9) |
| P04 | 8 Dec | Kehlani (UNVERIFIED) | 144 (153) | 145.1 (152.7) | **1.1 (new; was −0.3)** |
| P04 | 16, 17, 18 Dec | Horse Show week | **sold** (138, 140, 144) | – (148.5) | **dropped** (10.5, 8.5, 4.5) |
| P20 | 16 Dec | Darkness / Horse Show | 295 (295) | 309.1 (309.1) | 14.1 (14.1) |
| P11 | 14–17 Dec | Darts R1 | 193, 211, 218, 231 (197, 216, 222, 232) | 259.8 (259.8) | 66.8, 48.8, 41.8, 28.8 (62.8, 43.8, 37.8, 27.8) |
| P11 | 23 Dec | Darts R2 | 268 (273) | 273.4 (273.6) | 5.4 (0.6) |
| P11 | 24, 25 Dec | Darts block (no play) | 252, 258 | 273.4 (273.6) | 21.4, 15.4 (21.6, 15.6) |
| P11 | 3 Jan | Darts final | 151 (151) | 170.1 (170.1) | 19.1 (19.1) |
| | | **Total, same event set** | | | **11 nights / £266.7** (29 Nov **13 / £269.6**) |
| | | Verified events only (excl. 8 Dec) | | | 10 / £265.6 |
| | | Event nights with play / show (excl. P11 24–25 Dec, 8 Dec) | | | **8 / £228.8** |

**Change vs yesterday: −2 nights / −£2.9** (`cmp30.py` on `m29/out29.txt` vs `m30/out30.txt`).
- **3 nights sold, −£23.5:** P04 16–18 Dec (now inside the 16–20 Dec Airbnb stay at £109.40/n — sold *below* the fortnight and below the market, so the gap became realised, not closed).
- **1 night added, +£1.1:** P04 8 Dec (UNVERIFIED event).
- **Same 10 nights: +£19.5** = price effect **+£29** (P04 6 Dec −10, engine; **P11 14–16 Dec −4 / −5 / −4 and 23 Dec −5 from Reyhan's new −2%**, 17 Dec −1) and fortnight drift −£9.5 (P04 6 Dec 153.9 → 145.0; P11 23–25 Dec −0.2 each).
- Check: −23.5 + 1.1 + 19.5 = −2.9. Matches.
- **The headline barely moved, but for the wrong reasons:** it fell because three missed nights sold under the market, while Reyhan's edits *widened* the P11 darts gap by £18.
- **Not counted** (outside the 17 Nov set or after 17 Jan): **P20 EAG Expo 12–14 Jan £19.0 (Δ +8 to +10)**; P04 EAG 12 Jan £1.0; P20 MegaCon 24 Jan £5.1; P20 Cisco 9–11 Feb £25.8; P04 Cisco 11 Feb £0.2; **P05 14 Feb Valentine's £9.7**. P13 14 Feb is level (+£1.0); P04 13 Dec is priced (+£3.4).

**Larger under-market items outside the headline:** P04 two Christmas stays sold £435 under the 2 BR median (ESTIMATE, £211 floor vs P25); P11 3–28 Jan −£810 vs mixed P50; P13 3–29 Jan −£1,036 (under the P25); P05 vs 4 BR median 1–2 Dec −£223, 7–8 Dec −£384, 13–14 Dec −£359; P13 twin 13–21 Dec −£237; P11 darts R1 −£347 vs the 21 Oct policy level.
**Priced above a soft market:** P12 all 10 open (£245/n vs 2 BR P75 £234; Δ to −12); P20 14–18 Dec (over the mixed P75, Δ −7.0 avg); orphans P05 21/29 Dec, P20 26 Dec, **3588993 29 Dec (new +150%)**.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived, summary horizon unstated); daily percentiles mix bedrooms, so "est. matched" values and the P04 "left on the table" figures are ESTIMATES. No Market Dashboard / Competitor Listings pulled. Not pulled: P14 compset, P09, P02/P03/P07/P08/P10, P15–P19. 3588993 not in `id_map.json` or policy.
2. **P04:** whether `total_gbp` is room-only is taken from the Dispatcher (commission 89.83 / 94.09 fits ~15.5% of room + cleaning); which Airbnb listing (1657 / 1455) took the stays and 1455 status — channel section, NOT CHECKED here. Cause of the 20–23 Dec +33% (engine +18% plus layer) not confirmed beyond the raw fields.
3. **Causes not confirmed:** P06 12 Dec at 500 vs +75% of `uncustomized` 383; P20 Jan −7% showing only −2%; P11 occ 60 68 → 37%. Overrides and customizations were not re-pulled (logs only).
4. **Tonight (30 Nov) not in `prices.csv`**; Feb values are neighbourhood `final_price`; P05 13–16 Feb availability NOT CHECKED.
5. **Events** are domain-restricted search summaries, not page reads. www.alexandrapalace.com fails with ENOTFOUND; these hosts must be allowed in the session's network settings: www.alexandrapalace.com, www.theo2.co.uk, www.excel.london, www.london.gov.uk, www.sixnationsrugby.com, www.pdc.tv, www.englandrugby.com. Open conflicts: darts final 3 vs 4 Jan; no-play 24–26 Dec inferred; Kehlani 8 Dec, Greg Davies 16/17 Dec, Culture Club / Amr Diab dates; Cisco Live and Motorsport not re-verified today. No attendance figure stated (darts "180,000 tickets available" is an allocation).
