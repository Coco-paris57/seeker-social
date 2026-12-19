# Market & demand calendar: run D = 2026-12-19 (window 19 Dec 2026 – 18 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: the intentional blocks P02/P03/P06/P07, the P14 special setup, P13 = one flat (3064856 + 3090701), the 15% / 20% stay discounts, the Visibility Booster, the Booking.com markup and rate plans. Handbacks P01/P08/P09/P10/P12 and the blocked P03/P06 are **numbers only**.
- **PriceLabs: 10 read-only calls, one per message, 06:50–07:05Z.**
  - `get_neighbourhood_data` (detail, future prices and occupancy) for 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (Scott Ellis), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 2699998 (P12) and 3288517 (P06). Every call returned the right listing, `all_operations_ok=true`, source Nearby Listings, 360 stay dates from **19 Dec**. Daily extracts: `/tmp/claude-0/s/091863761857/scratchpad/market19/daily_<id>.csv`.
  - `get_user_logs` (listing, 18–19 Dec): **6 entries, all Reyhan, 18 Dec 12:27:05–12:27:38Z**, from two different IP addresses on one login (§2).
  - Not pulled: P01, P03, 19 EW 3593001, 3090701 (share pulled compsets), P14, P02/P07–P10. No `reason` pulls.
- **`market.csv`:** absent at start; **created** `data/snapshots/2026-12-19/market.csv` under `.market.csv.lock` with the 18 Dec schema, **9 rows** (same refs as 18 Dec). p25–p90 = `summary_table` for the matched bedroom count; `market_occ_30/60` = `pl_kpis.csv` `market_occupancy_next_30/60`; `market_adr_30` = mean daily `booked_50_percentile_price` 19 Dec – 17 Jan (mixed band, a proxy). Each row states its source.
- **Prices:** `prices.csv` (19 Dec) `pricelabs_price` covers **20 Dec – 17 Feb**. Tonight (19 Dec) and nights after 17 Feb use PriceLabs `final_price` from the neighbourhood pull, marked *.
- **Fortnight method:** yesterday's `ev.py`, unchanged except paths and the event list. Fortnight = mean `pricelabs_price` of nights within ±7 days of the event block, excluding the block and 26 Dec – 2 Jan (unless the event is inside it), nights from 19 Dec on only; booked nights count at their notional price. Scripts: `scratchpad/market19/ev.py`, `ex.py`, `jan.py`, `dod.py`.
- **"Mixed" P50/P75** = daily percentiles across the compset's bedroom band (e.g. Camden 1–3 BR). Only `summary_table` is bedroom-matched.

## 1. Submarket table
Mkt occ = `market.csv` `market_occ_30/60` (= `pl_kpis` 19 Dec). Prices = `market.csv` p25 / **p50** / p75 / p90, bedroom-matched. Our occ = `pl_kpis` `occupancy_next_30/60`. (yday) = 18 Dec `market.csv` / section.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000 (19 EW same compset) | 1 | 42 / 31% (42 / 31) | 143 / **174** / 211 / 245 (187) | 173 | 13 EW 67 / 70% (67 / 72); 19 EW 83 / 92% (80 / 90) |
| Camden | P11 | 2 | 38 / 28% (38 / 28) | 237 / **297** / 332 / 374 (172) | 297 | 40 / 20% (40 / 20) |
| Shepherd's Bush | P13 | 2 | 35 / 24% (35 / 24) | 184 / **217** / 261 / 359 (114) | 216 | 53 / 27% (57 / 28) |
| St John's Wood | P05 | 4 | 44 / 32% (43 / 31) | 452 / **573** / 703 / 1,236 (93) | 573 | 67 / 53% (67 / 57) |
| NW8 | Scott Ellis 3588993 | 3 | 40 / 27% (40 / 26) | 309 / **389** / 486 / 660 (144) | 381 | 73 / 48% (73 / 50) |
| Barking | P04 | 2 | 23 / 14% (23 / 14) | 143 / **174** / 219 / 274 (91) | 175 | 43 / 22% (47 / 23) |
| Canary Wharf | P20 | 2 | 32 / 22% (32 / 22) | 209 / **250** / 320 / 415 (147) | 252 | 73 / 48% (73 / 48) |
| Mile End (handback, numbers only) | P12 | 2 | 36 / 25% (36 / 25) | 162 / **206** / 248 / 302 (122) | 205 | 30 / 15% (30 / 15) |
| Marylebone (block, numbers only) | P06 | 2 | 40 / 30% (41 / 29) | 328 / **421** / 531 / 698 (221) | 425 | 90 / 95%* |
| Canary Wharf (handback) | P01 | 2 | 32 / 22% (`pl_kpis` only) | not pulled | – | 100%* |
| Bayswater (block) | P03 | 3 | 46 / 34% (`pl_kpis` only) | not pulled | – | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 33 / 25% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 39/28, 26/18, 42/31, 32/22, 29/18 | no row | – | 100%* |

\* Handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs: no market data.

**Market overnight:** bedroom P50s moved −£4 to +£8 (Scott Ellis +8 with n 146 → 144, a compset change rather than a price move); next-30 occupancy moved −1 to +1 point. Our own drops in occ_30 are the window rolling past 18 Dec, not cancellations (Smoobu `reservations.csv` unchanged vs 18 Dec on mapped units; PriceLabs `available` unchanged on every pulled listing 20 Dec – 16 Feb).

### Demand by submarket and period (19 Dec pull)
Mean daily market occupancy (mean Δ vs STLY), mean mixed P50. [ ] = change vs the 18 Dec pull on the **same dates** (occupancy points / P50 £).

| Submarket (ref) | 19–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–17 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 57.0% (+1.4), £193 [+0.3 / +0.5] | 59.1% (−5.3), £212 [−0.4 / +0.1] | 26.9% (−3.2), £170 | 15.0% (**−7.9**), £175 [−0.2 / −1.2] | 11.9% (−2.7), £189 |
| Camden (P11) | 55.8% (−0.3), £271 [**+3.5** / −0.7] | 62.4% (−2.7), £327 [+1.7 / −0.2] | 22.7% (+2.9), £198 | 17.0% (+6.5), £223 | 11.4% (+6.7), £241 [−1.6] |
| Shepherd's Bush (P13) | **64.9% (+4.0)**, £250 | **67.6% (+4.9)**, £292 [+1.3 / +2.0] | 15.6% (−0.3), £199 | 10.6% (+2.1), £206 | 9.5% (+7.4), £213 |
| St John's Wood 3–5 BR (P05) | 58.8% (−3.9), £500 [+1.1] | 68.9% (−0.1), £581 | 25.8% (**+5.1**), £340 | 18.6% (+5.7), £357 | 14.5% (+6.2), £398 |
| NW8 2–4 BR (Scott Ellis) | 53.8% (+2.6), £392 [−0.2 / +2.0] | 66.3% (+0.8), £458 | 21.2% (+3.1), £280 | 14.7% (+1.9), £289 | 9.8% (+2.7), £319 |
| Barking (P04) | 38.1% (−0.3), £167 [**+3.0** / −0.7] | 45.6% (+3.0), £176 | 8.2% (−0.8), £156 | 5.8% (−0.4), £160 [−1.2] | 4.3% (+1.9), £161 [−1.9] |
| Canary Wharf (P20) | 46.4% (**−5.5**), £222 [+1.9] | 55.0% (−0.3), £246 [+1.0] | 16.4% (+2.2), £189 | 8.2% (+0.5), £202 [**−3.1**] | 7.1% (−1.7), £215 |
| Mile End (P12, numbers only) | 47.5% (−5.1), £217 [**+4.1**] | 49.4% (**−17.7**), £241 | 18.0% (−7.8), £186 | 12.1% (−1.8), £191 | 9.3% (+0.9), £210 |
| Marylebone (P06, numbers only) | 56.7% (−3.6), £430 [+0.8 / **−3.2**] | 65.0% (−3.3), £486 [+2.1] | 23.0% (+2.5), £311 | 15.9% (+4.1), £331 | 12.0% (+5.7), £364 [+2.3] |

**Change vs yesterday:** short-dated pickup only. Camden 19–24 Dec +3.5 points (tonight +9.3, 20 Dec +6.2), Mile End +4.1, Barking +3.0 (21–23 Dec +3.3 to +4.8). No period softened by more than 1.6 points; P50s moved −£3.2 to +£2.3. **Ranking unchanged:** Shepherd's Bush leads Christmas–NYE vs STLY; St John's Wood and Camden lead Jan–Mar; Mile End Christmas–NYE (−17.7) and N1 February (−7.9) are weakest.

## 2. What moved overnight: user, engine or market?
**User edits (`get_user_logs` 18–19 Dec): 6 entries, all Reyhan, 18 Dec 12:27Z, two different IP addresses on one login.** Each edit was copied to the Vrbo child.

| Time (Z) | Listing | Edit | Market on those nights (19 Dec pull) |
|---|---|---|---|
| 12:27:05 | **P12** (+Vrbo) | **20–22 Dec −8% min 2** | Mile End 19–24 Dec 47.5% (Δ STLY −5.1). **Handback flat: confirm or revert (Corentin)** |
| 12:27:28 | **P11** (+Vrbo) | **23–25 Dec −4% min 2** | Camden 23 / 24 / 25 Dec 44.1 / 46.2 / 46.0% (Δ STLY −3.8 / −1.4 / −13.4); mixed P50 262 / 274 / 285 |
| 12:27:38 | P11 (+Vrbo) | 18 Dec +10% min 1 (was −7%; sixth change on the darts night, now in the past) | night not sold (no Smoobu change) |

**Price moves 18 → 19 Dec `prices.csv`:**
- **User-driven:** P11 23 / 24 / 25 Dec 233 / 230 / 236 → **226 / 224 / 229** (−3%). P12 20–22 Dec 244 / 244 / 234 → 235 / 236 / 230.
- **Engine (no user log; cause NOT CHECKED):**
  - Scott Ellis open nights: 20 Dec 380 → **367**; 29 / 30 / 31 Dec 699 / 675 / 768 → **668 / 644 / 732**; 2 Jan 608 → **519**. 1 Jan 520 → 521.
  - 2 Jan stepped up on most listings (P11 242 → 295, P13 3064856 210 → 294, 3090701 210 → 323, P04 144 → 184, P20 351 → 381, P12 257 → 289) and down on others (13 EW 307 → 269, P06 564 → 518). Most of these are booked nights (notional only).
  - P05 19–28 Jan −£24 to −£34 (about −6 to −8%); P12 3–17 Jan −£8 to −£13; 13 EW 18 Jan – 1 Feb −£9 to −£12 (booked).
  - 17 Jan crossed the ≈30-day edge (§3c).
- **Market:** no period moved more than 4.1 points, so none of the moves above is market-driven.

## 3. Existing units

### 3a. Christmas – New Year (24 Dec – 2 Jan): open nights only
| Ref | Open nights | Ours | Mixed P50 / P75 / P90 | Market occ (Δ STLY) | Read |
|---|---|---|---|---|---|
| P11 | 24, 25 Dec | 224 / 229 | 274 / 285 P50; P75 341 / 366 | 46.2% (−1.4) / 46.0% (**−13.4**) | **under P50 by £50 / £56; 25 Dec under P25 (236)**. Reyhan −4% on 18 Dec |
| 13 EW | 24–28 Dec | mean 248 (225 / 225 / 232 / 260 / 296) | mean 204 | N1 26–27 Dec Δ STLY −13.3 / −11.4 | over P50 on 5 of 5 |
| 19 EW | 30 Dec | 356 | (3593001 not pulled) | – | 1-night gap |
| P20 | 26 Dec | **522**, min 1 (539 yday) | 239 / 312 / **412** | 43.3% (−9.5) | **£110 over P90**; estimate: unlikely to sell |
| Scott Ellis | 29 Dec – 2 Jan | 668 / 644 / **732** / 521 / 519 = **£3,084** (yday £3,270) | P50 £2,211 / P75 £2,761 | Δ STLY −2.2 / −5.4 / **+5.6 / +10.0 / +7.6** | over P75 on 5 of 5; 31 Dec now under P90 (763) |
| P05 | 29 Dec | 2,575, min 1 | 611 / 807 / 996 | 75.1% (+1.0) | 2.6× P90 (single gap night; occupancy section) |

NYE market: **NW8 67.9% vs fortnight 49.9%, P50 475 vs 384; Camden 68.7% vs 45.5%**: compression, and every open unit on 31 Dec (Scott Ellis only) is priced over the fortnight (+£257.6).

**Open question from yesterday, Scott Ellis 19–21 Dec:** in PriceLabs **19 Dec (tonight) and 20 Dec are open** (403* / 367, min 2) and 21 Dec is a booked check-in. NW8 is ahead of last year: 64.2% (Δ STLY **+8.2**) tonight, 57.6% (+2.7) on 20 Dec. 20 Dec is now **£15 under the mixed P50 (382)** after an engine drop of £13. Whether Booking.com shows the room is NOT CHECKED here (channel agent).

### 3b. January (3–31 Jan), open nights vs the mixed market
| Ref | Open n | Our mean | Mixed P25 / P50 mean | Under P50 / under P25 | Market Jan occ (Δ STLY) |
|---|---|---|---|---|---|
| P11 | 29 | 161 | 159 / 197 | **29 / 12** | 22.7% (+2.9) |
| P13 3064856 | 29 | 172 | 155 / 198 | **29 / 0** | 15.6% (−0.3) |
| P13 3090701 | 29 | 168 | (same compset) | – | – |
| P04 | 28 | 132 | 124 / 156 | **28 / 5** | 8.2% (−0.8) |
| P20 | 20 | 225 | 154 / 188 | 0 / 0 | 16.4% (+2.2) |
| P05 | 16 | 405 | 256 / 338 | 0 / 0 | 25.8% (+5.1) |
| Scott Ellis | 8 | 300 | 214 / 273 | 0 / 0 | 21.2% (+3.1) |
| 13 EW | 1 (3 Jan) | 208 | 145 / 179 | 0 / 0 | 26.9% (−3.2) |

- **P11 is the clear outlier:** Camden January is ahead of STLY (+2.9) yet every open night is under the mixed P50 and 12 are under P25. The mixed band includes 1-beds, so the bedroom-matched gap is larger (2 BR P50 £297 year-round).
- P04 under P50 on all 28 nights in a market that is flat vs STLY: engine OBA, not the market.
- P20, P05 and Scott Ellis sit above the mixed P50 all month.

### 3c. How yesterday's forecasts scored (estimates made 18 Dec; hit = within ±£2)
| Night / ref | Forecast (18 Dec) | Actual 19 Dec | Hit? |
|---|---|---|---|
| 17 Jan P11 | ≈ 148 | 148 | **yes** |
| 17 Jan P04 | ≈ 130 | 129 | **yes** |
| 17 Jan P13 3064856 / 3090701 | ≈ 163 / 164 | 163 / 163 | **yes / yes** |
| 17 Jan P12 | ≈ 211 | 200 | no (−£11; all P12 nights 3–17 Jan fell £8–13, cause NOT CHECKED) |
| 17 Jan P20 | ≈ 202 | 226 | no (+£24) |
| 18 Dec tonight misses (P11 181, P20 245) | "unsold at these prices" | no new Smoobu booking on either | consistent (realised: P11 £55.9, P20 £47.1 vs fortnight) |

**Score: 4 of 6** (18 Dec: 5 of 6). The ×0.94 step at the ≈30-day edge held a third time for P11, P04 and 3064856. **P20 moves the other way at the same edge: +£23 on 16 Jan (yesterday) and +£24 on 17 Jan (today).** Still inference (band table not read).

**New forecasts (estimates), 18 Jan crossing the edge tomorrow:** P11 153 → ≈ 144; P04 134 → ≈ 125; P13 3064856 177 → ≈ 167; 3090701 169 → ≈ 169; P12 202 → ≈ 202; **P20 204 → ≈ 228**.

## 4. Demand calendar, next 90 days (19 Dec – 18 Mar)
**Checked 19 Dec 2026, about 07:05–07:15Z**, WebSearch restricted to the official domains shown (search-result summaries of those pages, not full page reads). **No source states an attendance figure.**
VENUES map (`seeker-estates/build/properties.py`): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Emirates → P08; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06. **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates. Only open, managed units are assessed.

"Mkt" = market occupancy on the event nights vs the fortnight (same ±7-day rule), from the 19 Dec pull. "Ours vs F" = `prices.csv` price vs fortnight mean.

| Dates | Event, venue | Source | Open units | Mkt (Δ STLY) / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| **Tonight 19 Dec** | Darts R1 last day (Ally Pally); Horse Show (ExCeL, 17–21 Dec) | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [Horse Show](https://londonhorseshow.com/), [ExCeL listing](https://www.excel.london/whats-on/london-international-horse-show) | Scott Ellis (no mapped event); P11, P20, P04 booked | Camden 74.5%; CW 56.4% (−4.4) | SE 403* vs 393.5 | yes |
| **Sun 20 Dec** | **Arsenal v Man Utd 16:30, Emirates**; **Amr Diab, O2** (one older O2 page says 19 Dec); Darts R2; Horse Show | [Arsenal TV page](https://www.arsenal.com/news/how-to-watch-arsenal-v-manchester-united-live-on-tv-aDWpa2F7xhkR), [rearrangement](https://www.arsenal.com/news/four-premier-league-games-in-december-rearranged-aEZa13B0GnMw), [Amr Diab](https://www.theo2.co.uk/events/detail/amr-diab) | 13 EW, 19 EW; P04 | **N1 64.8% vs 54.0% (+6.0): compression**; Barking 20–21 Dec 38.2 vs 38.3: normal | **13 EW 203 vs 213.7; 19 EW 220 vs 237.6** | **no (−£10.7 / −£17.6)** |
| 20–23 Dec | Darts R2 to Wed 23; Horse Show to Mon 21 | Ally Pally schedule; [FEI schedule](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) | P04 20–23; P11 23 | Barking 36.5 vs 40.7: normal; Camden 23 Dec 44.1 vs 56.1 (−3.8): **soft on the night** | **P04 159 / 158 / 157 / 160 vs 167.3; P11 23 Dec 226 vs 242.5** | **no (−£35.2 over 4 n; −£16.5)** |
| 24–25 Dec | Christmas; Disney On Ice, O2 (24 Dec – 3 Jan) | [Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic) | P11; 13 EW | soft: Camden 25 Dec Δ STLY −13.4 | P11 224 / 229 vs 242.5; 13 EW 225 / 225 vs 207.0 | P11 no (−£18.5 / −£13.5); 13 EW yes |
| 26 Dec | Boxing Day; Disney On Ice | as above | P20; 13 EW | CW Δ STLY −9.5: soft | **P20 522 vs 300.9** (over P90); 13 EW 232 vs 231.4 | yes (P20 over-priced) |
| 27–30 Dec | Darts R3–R4 | Ally Pally / [PDC session times](https://www.pdc.tv/wcfaq/session-times) | 13 EW 27–28; Scott Ellis 29–30; 19 EW 30 | NW8 / N1 65–72%: compression | 13 EW 260 / 296 vs 231.4; SE 668 / 644 vs 426.7; 19 EW 356 vs 257.8 | yes |
| **Thu 31 Dec** | **NYE fireworks** (Ticketmaster-only tickets) | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026?ac-223373=223401) | Scott Ellis | **NW8 67.9% vs 49.9%, P50 475 vs 384: compression** | **SE 732 vs 474.4** | **yes (+£257.6)** |
| 1–2 Jan | Darts QF (Fri 1) / SF (Sat 2, 19:30); **Arsenal v Ipswich Sat 2 Jan 15:00** | Ally Pally; [Arsenal ticket info](https://www.arsenal.com/ticket-information/ticket-information-arsenal-v-ipswich-town-aeFa20i5Lj2n) | Scott Ellis | NW8 Δ STLY +10.0 / +7.6 | 521 / 519 vs 473.9 | yes |
| **Sun 3 Jan** | **Darts final 20:00**; Disney On Ice last day | Ally Pally; PDC | P11; P20; 13 EW (no mapped event) | Camden 28.0 vs 23.3 (+1.9): mild | **P11 141 vs 150.1**; P20 232 vs 227.1 | **P11 no (−£9.1)**; P20 yes |
| Tue 5 Jan | Arsenal v Brentford (7.15pm on Arsenal news; 19:30 on residents page: **time conflict**) | [Jan fixtures](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr), [residents notice](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents) | none open | – | – | – |
| 9–10 Jan | Hot Wheels Monster Trucks Live, O2 (new) | [O2 events](https://www.theo2.co.uk/events) | P04 | Barking 3.3 vs 8.5: soft | 123 / 121 vs 126.4 | no (−£8.8), minor |
| 12–14 Jan | EAG360, ExCeL | [EAG](https://www.excel.london/visitor/whats-on/eag360) | P04 | 8.3 vs 7.1: normal | 124 / 127 / 130 vs 128.5 | 12–13 no (−£6.0), minor |
| 19–21 Jan | Source Fashion, ExCeL (new) | [ExCeL what's on](https://www.excel.london/whats-on) | P20, P04 | normal | P20 215 / 222 / 223 vs 223.8; P04 over | P20 no (−£11.4), minor |
| 23–24 Jan | MegaCon Live, ExCeL; Arsenal v Newcastle Sat 23, 17:30 | [MegaCon](https://www.excel.london/m/visitor/whats-on/megacon-live), Jan fixtures | P20, P04 | CW 14.3 vs 13.5: normal | P20 231 / 208 vs 221.6; P04 over | P20 24 Jan no (−£13.6), minor |
| 27–28 Jan | Festival of Genomics & Biodata, ExCeL (new) | [Genomics](https://www.excel.london/whats-on/the-festival-of-genomics-biodata-2027) | P20, P04 | normal | P20 over; P04 136 vs 139.1 | P04 no (−£6.2), minor |
| **8–12 Feb** | **Cisco Live, ExCeL** (whole venue) | [Cisco Live returns](https://www.excel.london/news/cisco-live-returns-to-excel-london) | P20, P04 | **CW 8.9 vs 8.8: no compression yet**; Barking 7.7 vs 5.5 | **P20 241 / 223 / 224 / 222 / 241 vs 231.1; P04 153 / 151 / 150 / 148 / 160 vs 154.4** | **P20 no on 3 of 5 (−£24.3); P04 no on 4 of 5 (−£15.6)** |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium Twickenham** (Valentine's) | [Six Nations England fixtures](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues), [match page](https://www.sixnationsrugby.com/fr/m6n/matchs/202700/england-v-france-14022027-1510/build-up) | P13 | SB 14.3 vs 10.6 (−1.6): mild | **3064856 184 vs 195.5; 3090701 175 vs 178.7** | **no (−£11.5 / −£3.7)** |
| 15–19 Feb | February half term | [Camden](https://www.camden.gov.uk/term-dates), [LBBD](https://www.lbbd.gov.uk/schools-and-learning/schools-borough/school-term-dates-and-planned-closures), [Tower Hamlets](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx), [Westminster](https://www.westminster.gov.uk/media/document/bi-borough-determined-term-and-holiday-dates-2026-27) | P05, P11, P13, P20, P04 | mild: SJW 19.5 vs 17.7; Camden 18.3 vs 17.0 | Mon–Tue 15–16 Feb under on all 5 (P05 −£51.0, P04 −£45.8, P20 −£36.8, P11 −£35.2, P13 −£28.8); 17–19 Feb over on 4 of 5 | Wed–Fri yes; Mon–Tue no |
| Sat 20 Feb | England v Italy, Twickenham | Six Nations England fixtures | P13 | SB 11.9 vs 10.3 (+4.7): mild | 223* vs 208.4 | yes |
| 26–28 Feb | ExCeL: Motorsport Expo / London International Motor Show / Car Culture 26–28; 100% Optical 27 Feb – 1 Mar | [motor shows](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027), ExCeL what's on | P20, P04 | normal (CW 4–8%) | 28 Feb P20 231* vs 250.3, P04 175* vs 183.4 | 26–27 yes; 28 no |
| 3–7 Mar | ExCeL: Event Production Show + Confex + PA Show 3–4 (PA Show now 3–4, was 3–5); Baby Show 5–7 | [EPS](https://www.excel.london/whats-on/event-production-show), [PA Show](https://www.excel.london/visitor/whats-on/the-pa-show-2026), [Baby Show](https://www.excel.london/visitor/whats-on/the-baby-show) | P20, P04 | normal (CW 4–8%) | P20 under on 5 of 5 (−£39.5)*; P04 under on 2 of 5 (−£8.6)* | no, minor |
| 10–11 Mar | Tech Show London, ExCeL | [Tech Show](https://www.excel.london/visitor/whats-on/tech-show-london-2027) | P20, P04 | normal | P20 −£23.2*; P04 −£2.6* | no, minor |
| **12–14 Mar** | **C2C, O2** (doors 16:15 / 16:15 / 15:45); **England v Scotland Sat 13 Mar, Twickenham**; Photography & Video Show 13–16 (ExCeL) | [C2C at O2](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027), Six Nations England fixtures, [Photo & Video Show](https://www.excel.london/visitor/whats-on/the-photography-video-show) | P20, P04; P13 | **CW 14.5% vs 5.9%: compression**; SB 13 Mar 11.5 vs 8.5 (+8.1) | P20 304 / 305 / 305* vs 256.3; P04 189 / 191 / 187* vs 182.9; P13 238 / 238 / 229* vs 234.7 | **yes** (P13 14 Mar no, −£5.7, not a Twickenham night) |
| 16–18 Mar | London Book Fair 16–18 and Cleaning Show 16–18, ExCeL | [London Book Fair](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel), [Cleaning Show](https://www.excel.london/visitor/whats-on/the-cleaning-show-2027) | P20, P04 | CW 5.0 vs 8.2: soft | P20 249 / 258 / 257* vs 274.5; P04 179 / 177 / 180* vs 185.7 | no (−£59.5 / −£21.1), minor |

**Changes vs 18 Dec:**
- Re-verified today: Darts (11 Dec – 3 Jan; R2 20–23, R3–R4 27–30, QF 1 Jan, SF 2 Jan 19:30, final 3 Jan 20:00), Horse Show 17–21 Dec (FEI schedule 16–21), Arsenal v Man Utd 20 Dec 16:30, Amr Diab 20 Dec, Disney On Ice 24 Dec – 3 Jan, NYE, Arsenal 2 / 5 / 23 Jan, ExCeL Jan–Mar, Six Nations, half term, C2C.
- New: Hot Wheels (O2 9–10 Jan), Source Fashion (19–21 Jan), Festival of Genomics (27–28 Jan), Cleaning Show (16–18 Mar).
- **Kasabian (O2):** tonight's relevance lapsed (18/19 Dec conflict, still UNVERIFIED); not used.
- **Dropped (not re-verified today):** NoVacancy 24–25 Feb, Childcare Expo 5–6 Mar, Arsenal 27 Jan / 6 Feb / 20 Feb (no open unit affected). **Anirudh, O2: 15 vs 16 Jan conflict across O2 pages: UNVERIFIED**, not used. Chinese New Year parade: UNVERIFIED, not used.
- **Conflicts noted:** Arsenal v Brentford kick-off 19:15 vs 19:30; an England Rugby snippet appears to show a different 13 Mar fixture, but both Six Nations pages give England v Scotland at Allianz Stadium.

## 5. Missed compression (verified major events; open nights only)

**Headline (same block structure as 17–18 Dec): P11 darts block, now £57.6 (yesterday £29.7)**

| Ref | Night | Event | Ours 19 Dec (18 Dec) | Fortnight (18 Dec) | Gap £ (18 Dec) |
|---|---|---|---|---|---|
| P11 | 23 Dec | Darts R2 | **226** (233) | 242.5 (239.8) | **16.5** (6.8) |
| P11 | 24 Dec | darts block (no play) | 224 (230) | 242.5 (239.8) | 18.5 (9.8) |
| P11 | 25 Dec | darts block (no play) | 229 (236) | 242.5 (239.8) | 13.5 (3.8) |
| P11 | 3 Jan | Darts final | 141 (141) | 150.1 (150.3) | **9.1** (9.3) |
| | | **Total** | | | **4 nights / £57.6** (18 Dec 4 / £29.7) |
| | | Nights with play (23 Dec, 3 Jan) | | | **2 / £25.6** (18 Dec 2 / £16.1) |

**Change: +£27.9.** About £20 is Reyhan's **−4% DSO on 23–25 Dec (18 Dec 12:27Z)**, cutting £6–7 a night; the rest is the fortnight rising £2.7 (tonight now counts at its `final_price` 270). Market caveat: Camden is **not** compressed on 23 Dec (44.1% vs 56.1%, Δ STLY −3.8), while 3 Jan is mildly compressed (28.0 vs 23.3).

**Other verified major-event misses (venue-mapped or proximity):**
- **20 Dec, Arsenal v Man Utd** (N1 compression +10.8 points): 13 EW **£10.7**, 19 EW **£17.6** (18 Dec £12.7 / £22.2).
- **20–23 Dec, Horse Show / Amr Diab** (Barking normal): P04 4 nights **£35.2** (18 Dec £30.0; engine −£1 to −£3 a night).
- **8–12 Feb, Cisco Live** (no CW compression yet): P20 3 nights **£24.3** (18 Dec £34.7); P04 4 nights **£15.6** (£20.0).
- **14 Feb, England v France:** P13 3064856 **£11.5** (£12.9); 3090701 **£3.7** (new, not counted yesterday).
- **Total with the headline: £172.5 over 18 nights like-for-like** (18 Dec: £162.2 over 18 nights excluding tonight), **£176.2 over 19 nights** with 3090701.
- **Realised since yesterday:** the 18 Dec misses (P11 £55.9, P20 £47.1) went unsold.

**Not counted** (minor shows without market compression, or a holiday):
- Hot Wheels 9–10 Jan P04 £8.8; EAG 12–13 Jan P04 £6.0; Source Fashion P20 £11.4; MegaCon 24 Jan P20 £13.6; Genomics P04 £6.2.
- Half-term Mon–Tue 15–16 Feb: £197.6 across 5 units (15 Feb alone £100.8; 18 Dec counted 15 Feb only: £85.8).
- 28 Feb P20 £19.3*, P04 £8.4*; 3–7 Mar P20 £39.5*, P04 £8.6*; 10–11 Mar P20 £23.2*, P04 £2.6*; 16–18 Mar P20 £59.5*, P04 £21.1*.
- 13 EW 3 Jan 208 vs 226.6 (£18.6): 1-night gap, no mapped event.
- Scott Ellis 20 Dec 367 vs 399.5 (£32.5): no mapped event, but NW8 is ahead of STLY (+2.7) and the night is under P50 (§3a).

**Priced above the market:**
- Scott Ellis 29 Dec – 2 Jan: over P75 on 5 of 5 (£3,084 vs P75 £2,761).
- P20 26 Dec: £110 over P90, min 1.
- P05 21 Dec £2,045 (P90 916) and 29 Dec £2,575 (P90 996), min 1.
- P20 12–14 Mar: +£48 over the fortnight, justified by C2C compression.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived list prices). Daily percentiles mix bedroom bands; only `summary_table` is matched. `market_adr_30` is a booked-P50 proxy. No Market Dashboard or Competitor Listings pulled. Not pulled: P01, P03, 19 EW 3593001, 3090701, P14, P02/P07–P10. P15–P19 are not in PriceLabs.
2. **Causes NOT CHECKED (no `reason` pulls):** Scott Ellis engine drops (20 Dec −£13, 29–31 Dec −£31 to −£36, 2 Jan −£89); the 2 Jan step changes across the portfolio; P05 19–28 Jan −6 to −8%; P12 3–17 Jan −£8 to −£13; P20's upward step at the ≈30-day edge. The edge itself is inference (band table not read).
3. **Events:** search-result summaries from official domains, not full page reads. No source gives attendance. UNVERIFIED and not used: Kasabian date, Anirudh 15 vs 16 Jan, Chinese New Year parade. Arsenal v Brentford kick-off conflict (19:15 vs 19:30). NoVacancy, Childcare Expo and Arsenal 27 Jan / 6 Feb / 20 Feb not re-verified today and dropped.
4. **Eagle Wharf / Scott Ellis bookings:** not in Smoobu `reservations.csv`. Availability is from PriceLabs `prices.csv`, unchanged vs 18 Dec on 20 Dec – 16 Feb. Channel, fees and net value NOT CHECKED.
5. **Scott Ellis 19–20 Dec on Booking.com:** open in PriceLabs; Booking.com visibility NOT CHECKED (bot check; channel agent).
6. **Forecasts** for 18 Jan are estimates. Method scored 4 of 6 today (5 of 6 yesterday). P20 needs a different model.
7. **Fortnight for 23–25 Dec** rests on only 4 non-holiday nights (19–22 Dec), because nights before 19 Dec are no longer in `prices.csv`. Yesterday's rested on the same 4 nights.
8. **Confirm-or-revert (to Corentin), not market findings:** P12 20–22 Dec −8% (handback flat); P11 23–25 Dec −4% (cuts a verified darts block); and yesterday's open items: P11 17–18 Dec, P12 17–23 Dec −5%, P04 20–23 Dec −7%, 19 EW 17–21 Dec −5%.
