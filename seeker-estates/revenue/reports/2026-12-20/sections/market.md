# Market & demand calendar: run D = 2026-12-20 (window 20 Dec 2026 – 19 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: intentional blocks P02/P03/P06/P07, P14 special setup, P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, Booking.com markup and rate plans. Handbacks P01/P08/P09/P10/P12 and blocked P03/P06: **numbers only**.
- **PriceLabs: 10 read-only calls, one per message, 06:57–07:01Z.**
  - `get_neighbourhood_data` (detail, future prices and occupancy) for the same 9 listings as 19 Dec: 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (Scott Ellis), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 2699998 (P12), 3288517 (P06). Every call returned the right listing, `all_operations_ok=true`, source Nearby Listings, 360 stay dates **from 20 Dec**. Daily extracts: `/tmp/claude-0/s/091863761857/scratchpad/market20/daily_<id>.csv`.
  - `get_user_logs` (listing, 19–20 Dec): **14 entries, all Reyhan, 19 Dec 21:05:31–21:09:18Z**, from two different IP addresses on one login (7 saves + Vrbo copies on P11 and P12). This is the 19 Dec ~21:06–21:09Z push wave in the brief (§2).
  - Not pulled: P01, P03, 19 EW 3593001, 3090701 (share pulled compsets), P14, P02/P07–P10. No `reason` pulls.
- **`market.csv`:** absent at start; **created** `data/snapshots/2026-12-20/market.csv` with the 19 Dec schema, **9 rows** (same refs). p25–p90 = `summary_table` for the matched bedroom count; `market_occ_30/60` = `pl_kpis.csv` (20 Dec) `market_occupancy_next_30/60`; `market_adr_30` = mean daily `booked_50_percentile_price` 20 Dec – 18 Jan (mixed band, a proxy).
- **Prices:** `prices.csv` (20 Dec) `pricelabs_price` covers **21 Dec – 18 Feb**. Tonight (20 Dec) and nights after 18 Feb use PriceLabs `final_price` from the neighbourhood pull, marked *.
- **Fortnight method unchanged** (yesterday's `ev.py`, paths and event list updated): mean `pricelabs_price` of nights within ±7 days of the event block, excluding the block and 26 Dec – 2 Jan (unless the event is inside it), nights from 20 Dec on; booked nights count at their notional price. Scripts: `scratchpad/market20/ev.py`, `an.py`, `dod.py`, `jan.py`.
- "Mixed" P50/P75 = daily percentiles across the compset's bedroom band. Only `summary_table` is bedroom-matched.

## 1. Submarket table
Mkt occ = `market.csv` `market_occ_30/60` (= `pl_kpis` 20 Dec). Prices = `market.csv` p25 / **p50** / p75 / p90, bedroom-matched. Our occ = `pl_kpis` `occupancy_next_30/60`. (yday) = 19 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000 (19 EW same compset) | 1 | 41 / 31% (42 / 31) | 143 / **174** / 211 / 245 (187) | 174 | 13 EW 67 / 68% (67 / 70); 19 EW 87 / 93% (83 / 92) |
| Camden | P11 | 2 | 37 / 28% (38 / 28) | 236 / **293** / 332 / 375 (172) | 297 | 40 / 20% (40 / 20) |
| Shepherd's Bush | P13 | 2 | 34 / 23% (35 / 24) | 182 / **217** / 263 / 358 (114) | 217 | 47 / 23% (53 / 27) |
| St John's Wood | P05 | 4 | 43 / 31% (44 / 32) | 450 / **570** / 700 / 1,211 (94) | 573 | 67 / 52% (67 / 53) |
| NW8 | Scott Ellis 3588993 | 3 | 39 / 26% (40 / 27) | 311 / **389** / 486 / 660 (144) | 389 | 77 / 48% (73 / 48) |
| Barking | P04 | 2 | 22 / 14% (23 / 14) | 142 / **174** / 219 / 274 (91) | 174 | 40 / 20% (43 / 22) |
| Canary Wharf | P20 | 2 | 33 / 22% (32 / 22) | 208 / **250** / 320 / 415 (147) | 250 | 73 / 48% (73 / 48) |
| Mile End (handback, numbers only) | P12 | 2 | 36 / 25% (36 / 25) | 161 / **206** / 240 / 302 (122) | 206 | 30 / 15% (30 / 15) |
| Marylebone (block, numbers only) | P06 | 2 | 40 / 30% (40 / 30) | 329 / **422** / 531 / 698 (220) | 421 | 90 / 95%* |
| Islington (handback; Emirates) | P08 | – | 41 / 30% (`pl_kpis` only) | not pulled | – | 100%* |
| Canary Wharf (handback) | P01 | 2 | 32 / 21% (`pl_kpis` only) | not pulled | – | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 32 / 24% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 38/28, 27/18, 31/21, 28/18 | no row | – | 100%* |

\* Handback or block. P03 Bayswater: not in today's smoobu `pl_kpis` rows (not read). P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs: no market data.

**Market overnight:** bedroom P50s moved −£4 (Camden) to +£1; next-30 market occupancy −1 to +1 point. **No availability change on any listing 21 Dec – 17 Feb** between the 19 and 20 Dec `prices.csv`. Our occ_30 moves are the window rolling (P13 −6, P04 −3; Scott Ellis +4 and 19 EW +4 because 18–19 Jan entered the window booked), not new bookings or cancellations. **Scott Ellis 20 Dec is still open in PriceLabs (06:58Z, `occupancy` 0 for 20 Dec)**: the 19–21 Dec stay did not sell as a 2-night stay; 19 Dec (now past) NOT CHECKED.

### Demand by submarket and period (20 Dec pull)
Mean daily market occupancy (mean Δ vs STLY), mean mixed P50. [ ] = change vs the 19 Dec pull on the **same dates** (occupancy points / P50 £).

| Submarket (ref) | 20–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–19 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 56.2% (+3.0), £191 [+2.3 / −0.6] | 59.8% (−5.5), £212 [+0.7] | 28.4% (−2.4), £170 [+1.5] | 16.8% (**−6.4**), £176 [+1.8 / +0.8] | 13.4% (−1.5), £190 [+1.3] |
| Camden (P11) | 53.6% (−1.4), £268 [+1.5 / −1.4] | 64.2% (−3.4), £325 [+1.9 / −2.0] | 23.0% (+2.1), £198 | 17.1% (+6.5), £221 [−1.8] | 12.1% (+7.5), £241 [−1.8] |
| Shepherd's Bush (P13) | **63.8% (+4.2)**, £251 [+0.9] | **67.4% (+4.6)**, £292 | 15.1% (−0.8), £199 | 10.5% (+1.5), £205 [−1.0] | 9.0% (+7.1), £213 [−1.2] |
| St John's Wood 3–5 BR (P05) | 58.2% (−4.8), £501 [+1.6] | 69.0% (−1.3), £582 [+1.2] | 26.4% (**+3.9**), £340 | 19.4% (+5.3), £357 | 15.8% (+6.6), £402 |
| NW8 2–4 BR (Scott Ellis) | 52.8% (+2.2), £392 [+1.1] | 66.6% (+1.0), £457 | 21.6% (+3.1), £279 | 15.2% (+2.0), £290 | 10.6% (+3.1), £322 |
| Barking (P04) | 36.8% (−2.7), £165 [−1.4] | 46.1% (+0.8), £176 | 8.5% (**−2.8**), £156 | 5.9% (−0.2), £160 | 4.2% (+1.7), £162 |
| Canary Wharf (P20) | 46.5% (**−6.6**), £222 [+2.1] | 55.6% (−0.8), £245 | 17.4% (+3.1), £188 [+1.0] | 8.3% (+0.6), £200 [**−2.0**] | 6.8% (−1.8), £213 [**−2.6**] |
| Mile End (P12, numbers only) | 48.1% (−7.8), £215 [+3.6] | 50.3% (**−17.6**), £240 | 18.0% (−8.1), £184 [−1.5] | 12.5% (−1.3), £190 [−1.5] | 9.4% (+1.4), £208 [**−3.2**] |
| Marylebone (P06, numbers only) | 56.9% (−3.2), £427 [+1.9 / **−4.4**] | 65.5% (−3.8), £484 [−1.6] | 23.1% (+1.8), £308 [**−3.2**] | 15.8% (+3.5), £331 | 12.1% (+5.9), £365 |

**Change vs yesterday:** short-dated pickup again, nothing structural. Largest single-day moves: N1 21 Dec +4.7 / 20 Dec +4.2; Mile End 23–24 Dec +4.5; Camden 27–28 Dec +3.0 to +3.3; P20 21 Dec +3.6. No period softened by more than 0.5 points. P50s −£4.4 to +£1.9. **Ranking unchanged:** Shepherd's Bush leads Christmas–NYE vs STLY; St John's Wood and Camden lead Jan–Mar; Mile End Christmas–NYE (−17.6) and N1 February (−6.4) weakest. Barking January now −2.8 vs STLY (19 Dec pull −0.8 for 2–31 Jan).

## 2. What moved overnight: user, engine or market?
**User edits (`get_user_logs`): 14 entries, all Reyhan, 19 Dec 21:05:31–21:09:18Z, two different IP addresses on one login.** Market column = 20 Dec pull.

| Time (Z) | Listing | Edit (was) | £ on open nights (prices.csv 19 → 20 Dec) | Market on those nights | Read |
|---|---|---|---|---|---|
| 21:05:31 | **P12** (+Vrbo) | 20–22 Dec **−10% min 3** (−8% min 2) | 21–22 Dec 236 / 230 → 233 / 228 | Mile End 21–23 Dec 48.3% (Δ STLY **−9.6**) | handback: confirm or revert (Corentin); the market is soft here |
| 21:06:00–05 | P12 (+Vrbo) | 10–14 and 17–21 Jan **−3% min 2** | 12 open n −£86 | Mile End Jan 18.0% (−8.1) | handback: numbers only |
| 21:06:30 | **P11** (+Vrbo) | 23–25 Dec **+5% min 2** (−4%) | 226 / 224 / 229 → **240 / 240 / 249** (+£50) | Camden 23–25 Dec 46.9% vs fortnight 58.2% (Δ STLY −7.1); mixed P50 262 / 272 / 284 | closes the darts headline (§5); still under mixed P50; **recognise**, supersedes a-reyhan-1812's "revert to −1%" |
| 21:07:18 | **P20** | 3–7 Jan **−5% min 2** (−3%) | 5 open n −£36 (3 Jan 232 → 227) | CW 3 Jan 28.9% (Δ STLY **+5.9**); Jan +3.1 | not supported by the market; a-p20-dec-0212 said 0% |
| 21:07:39 | **P04** | 20–21 Dec **−10% min 3** (−7% min 2) | 21 Dec 158 → 153 | Barking 20–23 Dec 37.1% vs 37.9% (Δ STLY −2.4): normal | 4th override on these nights; a-p04-dec-0912 |
| 21:07:57 | **P04** | 4–31 Jan **−10% min 3** (−6% / −5%) | **28 open n £3,690 → £3,442 (−£248)** | Barking Jan 8.5% (Δ STLY −2.8); under mixed P50 28/28, **under P25 11/28** (yday 5) | opposite of a-p04-dec-0912 (+5%); confirm or revert |
| 21:08:20 | **Scott Ellis** | 19–20 Dec **−8% min 2** (−2%) | tonight **£283*** (19 Dec file: 367) | NW8 20 Dec 59.3% vs 52.8% (Δ STLY **+4.4**); mixed P50 386 | t-seg-bcom-1812 said revert to 0%; −8% alone does not explain −£84 (engine part, cause NOT CHECKED) |
| 21:08:48 | **13 EW** | 20–23 Dec **−5% min 2** (−2%) | 21–23 Dec 198 / 199 / 203 → **180 / 180 / 186** (−£54); tonight 185* | N1 tonight 69.0% vs 52.0% (+8.2); 21–23 Dec 54.9% vs 54.7% (+3.2) | Arsenal tonight; a-eaglewharf-0212 said 0%; cut −9% > the 3-point DSO step (engine part) |
| 21:09:18 | **19 EW** | 19–21 Dec **−8% min 2** (−5%) | 21 Dec 215 → 208 | (N1 compset) | 21 Dec is a 1-night gap before a booked 22 Dec: min 2 leaves only 20–21 Dec |

**Engine moves (no user log; cause NOT CHECKED):**
- **Scott Ellis:** NYE 29 Dec – 2 Jan **£3,084 → £3,190 (+£106)**; 18 Jan – 17 Feb open nights **−£316 over 25 nights** (−£8 to −£14 a night) with NW8 Feb +2.0 vs STLY and P50 +£1: not market-driven.
- **13 EW 3 Jan 208 → 151** (near the £150 floor; N1 3 Jan 36.3% vs 31.1%).
- **P13 3 / 4 Jan** 167 / 163 → **197 / 194** (3090701 228 / 225); **P11 3 Jan 141 → 167**.
- P05 29 Dec 2,575 → 2,390 (gap night, min 1); handback/blocked flats fell on booked Christmas–NYE nights (notional only).
- **17 Feb** (last date in yesterday's file) re-priced on most listings: P11 217 → 181, P13 216 → 181, P04 181 → 149, P20 248 → 223.
- **Market:** no period moved more than 2.3 points, so none of the above is market-driven.

## 3. Existing units

### 3a. Christmas – New Year (24 Dec – 2 Jan), open nights
| Ref | Open nights | Ours | Mixed P50 / P75 | Market occ (Δ STLY) | Read |
|---|---|---|---|---|---|
| P11 | 24, 25 Dec | **240 / 249** (yday 224 / 229) | 272 / 284; P75 337 / 364 | 47.8% (−2.5) / 47.2% (**−15.8**) | under P50 by £32 / £35 (was £50 / £56); over its own fortnight (£233.0) |
| 13 EW | 24–28 Dec | 211 / 212 / 217 / 232 / 262 (mean 227; yday 248) | mean 203 | N1 26–27 Dec Δ STLY −13.5 / −12.7 | over P50 on 5 of 5 |
| 19 EW | 30 Dec | 354 | (3593001 not pulled) | – | 1-night gap |
| P20 | 26 Dec | **514**, min 1 (522) | 239 / 312 | 43.3% vs fortnight 51.9% (Δ STLY **−10.3**) | **£214.5 over its fortnight**; soft night: **lower** (a-reyhan-0912 +100%) |
| Scott Ellis | 29 Dec – 2 Jan | 694 / 653 / **746** / 554 / 543 = **£3,190** (£3,084) | P50 £2,205; P75 £2,761 | 63.1% vs 43.5% (Δ STLY +3.5); P50 441 vs 356 | over P75 on 5 of 5; **compression; hold** (t-scott-ellis-2011 target £3,392 = +6.3% from today) |
| P12 (numbers only) | 24–27 Dec | 275 / 272 / 280 / 285 | 26–27 Dec 231 / 233 | Mile End 26–27 Dec Δ STLY **−24.5** | over P50 in the softest submarket |
| P05 | 29 Dec | 2,390, min 1 | 612 / 808 | 74.9% (−0.4) | gap-blocker (occupancy section) |

NYE: **NW8 67.9% vs fortnight 50.4%, P50 476 vs 383**: compression; Scott Ellis 31 Dec £746 vs fortnight £478.8 (+£267.2).

### 3b. January (3–31 Jan), open nights vs the mixed market
| Ref | Open n | Our mean (yday) | Mixed P25 / P50 mean | Under P50 / under P25 (yday) | Market Jan occ (Δ STLY) |
|---|---|---|---|---|---|
| P11 | 29 | 161 (161) | 157 / 196 | **29 / 13** (29 / 12) | 23.0% (+2.1) |
| P13 3064856 | 29 | 173 (172) | 155 / 198 | **29 / 0** | 15.1% (−0.8) |
| P13 3090701 | 29 | 171 (168) | (same) | – | – |
| P04 | 28 | **123 (132)** | 122 / 156 | **28 / 11** (28 / 5) | 8.5% (−2.8) |
| P20 | 20 | 224 (225) | 154 / 187 | 0 / 0 | 17.4% (+3.1) |
| P05 | 16 | 405 (405) | 257 / 339 | 0 / 0 | 26.4% (+3.9) |
| Scott Ellis | 8 | 287 (300) | 212 / 272 | 2 / 0 | 21.6% (+3.1) |
| 13 EW | 1 (3 Jan) | **151 (208)** | 144 / 179 | 1 / 0 | 28.4% (−2.4) |

- P11 is still the outlier: Camden January +2.1 vs STLY, every open night under the mixed P50 (bedroom-matched 2 BR P50 £293).
- **P04 moved further down by user edit** (−£9 a night mean); Barking is the only submarket soft vs STLY in January, but 11 of 28 nights now sit under P25.

### 3c. Forecast check (made 19 Dec; hit = within ±£2)
| 18 Jan | Forecast | Actual | Hit? |
|---|---|---|---|
| P11 | ≈ 144 | 140 | no (−£4) |
| P04 | ≈ 125 | 118 | no; confounded by Reyhan's 4–31 Jan −10% |
| P13 3064856 / 3090701 | ≈ 167 / 169 | 168 / 168 | **yes / yes** |
| P12 | ≈ 202 | 185 | no (−£17; Reyhan −3% covers 17–21 Jan, explains only about £6) |
| P20 | ≈ 228 | 227 | **yes** (second day P20 steps up at the edge) |

**Score 3 of 6** (19 Dec: 4 of 6). **New forecasts (estimates), 19 Jan crossing tomorrow:** P11 155 → ≈ 146; P04 127 → ≈ 119; P13 3064856 171 → ≈ 161; 3090701 171 → ≈ 171; P12 202 → ≈ 186; P20 215 → ≈ 240.

## 4. Demand calendar, next 90 days (20 Dec – 19 Mar)
**Checked 20 Dec 2026, 07:01–07:05Z**, WebSearch restricted to the official domains named (search-result summaries, not full page reads). **No source states an attendance figure** (the calendar file's 180,000 darts tickets is not re-verified and not used).
VENUES map (`seeker-estates/build/properties.py`): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Emirates → P08; Regent's Park → P05, P06, P14, P17. **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates. P08 (Emirates) and P01/P07/P09/P10 are handbacks or blocks: no pricing. "Mkt" = market occupancy on the event nights vs the fortnight (same ±7-day rule); "Ours vs F" = price vs fortnight mean.

| Dates | Event, venue | Source | Open units | Mkt (Δ STLY) / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| **Tonight Sun 20 Dec** | **Arsenal v Man Utd 16:30, Emirates** (a-p08-arsenal; P08 handback, nothing to price); Darts R2 | [Arsenal TV page](https://www.arsenal.com/news/how-to-watch-arsenal-v-manchester-united-live-on-tv-aDWpa2F7xhkR), [rearrangement](https://www.arsenal.com/news/four-premier-league-games-in-december-rearranged-aEZa13B0GnMw); [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/) | 13 EW; 19 EW (NOT CHECKED tonight); Scott Ellis; P04 | **N1 69.0% vs 52.0% (+8.2): compression**; NW8 59.3 vs 52.8 (+4.4); Barking normal | **13 EW 185* vs 193.8**; SE 283* vs 411.6; P04 153* vs 163.5 | **13 EW no (−£8.8)** |
| 21–23 Dec | Darts R2 (to Wed 23) | Ally Pally; [PDC session times](https://www.pdc.tv/wcfaq/session-times) | P11 23; P04; 13 EW; 19 EW 21; P12 | Camden 23 Dec 45.7 vs 53.9 (−2.9): soft; Barking normal; N1 54.9 vs 54.7 (+3.2): normal | P11 240; 13 EW 180 / 180 / 186 vs 202.7; P04 153 / 157 / 160 | P11 yes (headline method, §5) |
| 24–25 Dec | Christmas; Disney On Ice, O2 (24 Dec – 3 Jan) | [Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic) | P11; 13 EW | soft: Camden 25 Dec Δ STLY −15.8 | P11 240 / 249 vs 233.0; 13 EW 211 / 212 vs 182.8 | yes |
| 26 Dec | Boxing Day | – | P20; 13 EW; P12 | CW −10.3, Mile End −21.6: soft | **P20 514 vs 299.5**; 13 EW 217 vs 215.4 | over-priced (P20) |
| 27–30 Dec | Darts R3–R4 | Ally Pally; PDC | 13 EW 27–28; SE 29–30; 19 EW 30 | N1 / NW8 53–72%: compression on 28–30 | 13 EW 232 / 262 vs 215.4; SE 694 / 653 vs 427.5; 19 EW 354 vs 257.7 | yes |
| **Thu 31 Dec** | **NYE fireworks** (Ticketmaster-only tickets) | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026?ac-223373=223401) | Scott Ellis | **NW8 67.9% vs 50.4%: compression** | **SE 746 vs 478.8** | **yes (+£267.2)** |
| 1–2 Jan | Darts QF (Fri 1) / SF (Sat 2, 19:30); **Arsenal v Ipswich Sat 2 Jan 15:00** | Ally Pally; [Arsenal fixture list](https://www.arsenal.com/news/arsenals-202627-premier-league-fixture-list-aONqx5R7tK9m) | Scott Ellis | NW8 Δ STLY +9.7 / +7.8 | 554 / 543 vs 474.3 | yes |
| **Sun 3 Jan** | **Darts final 20:00**; Disney On Ice last day | Ally Pally; PDC | P11; P20; 13 EW; P13 | Camden 28.4 vs 23.9 (+1.6): mild | **P11 167 vs 149.7**; P20 227 vs 222.6; 13 EW 151 vs 225.1 (no mapped event) | **P11 yes (+£17.3; was −£9.1)** |
| Tue 5 Jan | Arsenal v Brentford (19:15 on club news; 19:30 on another club page: **time conflict**) | [Jan fixtures](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr) | none open | – | – | – |
| 9–10 Jan | Hot Wheels Monster Trucks Live, O2 | [O2 events](https://www.theo2.co.uk/events/all) | P04 | Barking 4% (−8): soft | 114 / 114 vs 121.2 | no, minor (−£14.4) |
| 12–14 Jan | EAG360, ExCeL | [EAG](https://www.excel.london/visitor/whats-on/eag360) | P04 | normal | 117 / 119 / 123 vs 119.6 | 12–13 no, minor (−£3.2) |
| Sat 16 Jan | **aespa, O2 (new)** | [O2 events](https://www.theo2.co.uk/events/all) | P20, P04 | CW 20.8 vs 16.9 (+8.3): mild | P20 245 vs 223.9; P04 123 vs 122.9 | yes |
| 19–21 Jan | Source Fashion, ExCeL | [ExCeL what's on](https://www.excel.london/whats-on) | P20, P04 | normal | P20 215 / 223 / 223 vs 224.9 | P20 no, minor (−£13.7) |
| 23–24 Jan | MegaCon Live, ExCeL; Arsenal v Newcastle Sat 23, 17:30 | [ExCeL what's on](https://www.excel.london/visitor/whats-on), Jan fixtures | P20, P04 | normal | P20 233 / 208 vs 222.9 | 24 Jan no, minor (−£14.9) |
| 27–28 Jan | Festival of Genomics & Biodata, ExCeL | [Genomics](https://www.excel.london/whats-on/the-festival-of-genomics-biodata-2027) | P20, P04 | normal | P04 126 / 126 vs 131.5 | P04 no, minor (−£11.0) |
| Sat 6 Feb | Arsenal v Liverpool 15:00 (subject to change) | Arsenal fixture list | 13 / 19 EW booked | – | – | – |
| **7–12 Feb** | **Cisco Live, ExCeL** (8–12 Feb; venue lists Sun 7 opening hours; whole venue) | [Cisco Live](https://www.ciscolive.com/emea/attend.html), [ExCeL](https://www.excel.london/news/cisco-live-returns-to-excel-london) | P20, P04 | **CW 9.1 vs 8.9: no compression yet**; Barking 7.7 vs 5.4 | 8–12 Feb: P20 242 / 223 / 224 / 224 / 243 vs 229.6; P04 149 / 147 / 146 / 145 / 156 vs 148.9 | P20 no on 9–11 (−£17.8); P04 no on 9–11 (−£8.7) |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium Twickenham**; Valentine's | [Six Nations match page](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-france-14022027-1510/build-up), [fixtures](https://www.sixnationsrugby.com/en/m6n/news/fixtures-round-by-round-guide-to-every-match-2027-six-nations) | P13 | **SB 14.6 vs 10.3 (−1.3): mild compression**; Camden/SJW/CW/Barking not compressed | **3064856 183 vs 189.9**; 3090701 174 vs 172.9 | **3064856 no (−£6.9)**; 3090701 yes |
| 15–19 Feb | February half term; **Disney Worlds Collide, O2 15–16 Feb (new; another O2 listing says 19–20 Feb: date conflict, UNVERIFIED)** | [Camden](https://www.camden.gov.uk/term-dates), [LBBD](https://www.lbbd.gov.uk/schools-and-learning/schools-borough/school-term-dates-and-planned-closures), [Tower Hamlets](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx), [Westminster](https://www.westminster.gov.uk/media/document/bi-borough-determined-term-and-holiday-dates-2026-27); [O2 page](https://www.theo2.co.uk/events/detail/disney-worlds-collide-concert-tour-2027) | P05, P11, P13, P20, P04 | mild: Barking 9.2 vs 6.2 (+3.2); Camden 18.3 vs 17.1 (+4.7); SJW 20.1 vs 18.5; SB 11.6 vs 9.8; CW 9.2 vs 8.2 | **Mon–Wed 15–17 Feb under on all 5**: P05 −£72.6, P13 −£56.2, P20 −£54.5, P11 −£62.0, P04 −£59.7; 18–19 Feb over on P11, P20, P04 | Mon–Wed no; Thu–Fri yes |
| Sat 20 Feb | England v Italy 16:40, Twickenham; Arsenal v Fulham 15:00 (subject to change) | [match page](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up); Arsenal fixture list | P13; 13 EW | SB 12.1 vs 10.3 (+3.4): mild; N1 −6.9 | P13 223* vs 203.1; 13 EW 238* vs 228.9 | yes |
| 26–28 Feb | ExCeL: Motorsport Expo / London International Motor Show / Car Culture 26–28; 100% Optical 27 Feb – 1 Mar | [motor shows](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027), [ExCeL what's on](https://www.excel.london/visitor/whats-on) | P20, P04 | normal (CW 4.6–8%) | 28 Feb P20 230* vs 250.2; P04 170* vs 180.4 | 26–27 yes; 28 no, minor |
| 3 Mar | Arsenal v Crystal Palace 20:00 (subject to change) | Arsenal fixture list | 13 EW | N1 12.4% (−4.3) | 223* vs 227.1 | no, minor (−£4.1) |
| 3–7 Mar | ExCeL: Event Production Show + Confex + PA Show 3–4 (PA Show 3–5 on one page); Baby Show 5–7 | [EPS](https://www.excel.london/m/visitor/whats-on/event-production-show), ExCeL what's on | P20, P04 | normal (CW 3.8–8.2%) | P20 under on 4 of 5 (−£29.6)* | no, minor |
| 10–11 Mar | Tech Show London, ExCeL | [Cloud & Cyber](https://www.excel.london/whats-on/cloud-cyber-security-expo-2027) | P20, P04 | normal | P20 241* / 262* vs 262.2 | 10 Mar no (−£21.2)*, minor |
| **12–14 Mar** | **C2C, O2**; **England v Scotland Sat 13 Mar 16:40, Twickenham**; Photography & Video Show 13–16 (ExCeL) | [C2C at O2](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027), [match page](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-scotland-13032027-1640/build-up), [Photo & Video Show](https://www.excel.london/visitor/whats-on/the-photography-video-show) | P20, P04; P13 | **CW 14.3% vs 5.9%: compression**; SB 13 Mar 11.6 vs 8.4 (+8.2) | P20 299 / 300 / 300* vs 255.4; P04 190 / 191 / 188* vs 183.0; P13 235 / 236 / 226* vs 233.3 | **yes** (P13 14 Mar −£7.3, not a Twickenham night) |
| 15–18 Mar | FutureBook / Writers' Summit 15 Mar; **London Book Fair 16–18 Mar** (first year at ExCeL) | [LBF](https://www.londonbookfair.co.uk/en-gb.html), [ExCeL news](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel) | P20, P04 | CW 4.9 vs 8.3: soft | P20 239–256* vs 274.3 (fortnight lifted by C2C); P04 178–183* vs 186.7 | no (P20 −£103.2*), minor |
| 19 Mar | MOVE IT, ExCeL (19–21 Mar) | [MOVE IT](https://www.excel.london/visitor/whats-on/move-it-2027) | P20, P04 | normal | P20 264* vs 275.7 | no, minor |

**Changes vs 19 Dec:**
- **Re-verified today:** Arsenal v Man Utd 20 Dec 16:30; Darts (11 Dec – 3 Jan; R3–R4 27–30, QF 1 Jan, SF 2 Jan 19:30, final 3 Jan 20:00); Disney On Ice 24 Dec – 3 Jan; NYE; Arsenal 2 / 5 / 23 Jan; Cisco Live 8–12 Feb; Six Nations (14 Feb 15:10, 20 Feb 16:40, 13 Mar 16:40); half term 15–19 Feb (four boroughs); C2C 12–14 Mar; EAG360, Source Fashion, Genomics, MegaCon, motor shows, EPS, Baby Show, Tech Show, Photo & Video Show, LBF.
- **New:** aespa O2 16 Jan; Arsenal v Liverpool 6 Feb, v Fulham 20 Feb, v Crystal Palace 3 Mar (all "subject to change"); Disney Worlds Collide O2 15–16 Feb (date conflict); FutureBook 15 Mar; MOVE IT 19–21 Mar.
- **Dropped / not re-checked today:** Amr Diab O2 20 Dec and the Horse Show (ended 21 Dec): not re-checked today, kept only in the like-for-like P04 line in §5. Cleaning Show 16–18 Mar not re-checked. Kasabian, Anirudh, Chinese New Year parade: UNVERIFIED, not used. The calendar's Champions League dates: not verified, not used.

## 5. Missed compression and where our price should differ from the PriceLabs default

**Headline (same block structure as 17–19 Dec): P11 darts block now £0 (19 Dec £57.6).**

| Ref | Night | Event | Ours 20 Dec (19 Dec) | Fortnight (19 Dec) | Gap £ (19 Dec) |
|---|---|---|---|---|---|
| P11 | 23 Dec | Darts R2 | **240** (226) | 230.7 (242.5) | **priced +9.3** (16.5) |
| P11 | 24 Dec | darts block | 240 (224) | 230.7 | +9.3 (18.5) |
| P11 | 25 Dec | darts block | 249 (229) | 230.7 | +18.3 (13.5) |
| P11 | 3 Jan | Darts final | **167** (141) | 149.7 (150.1) | **priced +17.3** (9.1) |

Cause: Reyhan's **+5% DSO on 23–25 Dec (19 Dec 21:06:30Z)** and an engine +£26 on 3 Jan. Caveat: the 23–25 Dec fortnight now rests on **3 nights (20–22 Dec)**; and Camden is soft on 23–25 Dec (46.9% vs 58.2%, Δ STLY −7.1), so these nights are over the fortnight but still under the mixed P50.

**Other verified major-event misses (like-for-like with 19 Dec):**
| Ref | Nights | Event | Ours vs fortnight | Gap £ today (19 Dec) |
|---|---|---|---|---|
| 13 EW | 20 Dec (tonight) | Arsenal v Man Utd (N1 69.0% vs 52.0%) | 185* vs 193.8 | **8.8** (10.7) |
| 19 EW | 20 Dec | same | NOT CHECKED (3593001 not pulled; not in prices.csv) | – (17.6) |
| P04 | 20–23 Dec | Horse Show to 21 Dec (Barking not compressed) | 153 / 153 / 157 / 160 vs 163.5 (2-night fortnight) | **31.0** (35.2) |
| P20 | 9–11 Feb | Cisco Live (CW not compressed) | 223 / 224 / 224 vs 229.6 | **17.8** (24.3) |
| P04 | 9–11 Feb | Cisco Live | 147 / 146 / 145 vs 148.9 | **8.7** (15.6) |
| P13 3064856 | 14 Feb | England v France (SB 14.6% vs 10.3%) | 183 vs 189.9 | **6.9** (11.5) |
| P13 3090701 | 14 Feb | same | 174 vs 172.9 | priced +1.1 (3.7) |
| | | **Total** | | **£73.2 over 12 nights** (19 Dec £176.2 over 19 nights; −£103.0: P11 −£57.6, 19 EW not checked −£17.6, the rest engine/DSO moves) |

Only **13 EW tonight (£8.8)** and **P13 14 Feb (£6.9)** sit on nights where the market is actually compressed. Cisco Live and P04 20–23 Dec are verified events without market compression yet.

**Dates where our price should be HIGHER than the PriceLabs default (evidence above):**
1. **13 EW 20–23 Dec:** remove Reyhan's −5% (to 0%): tonight N1 69.0% vs 52.0% (+8.2); 21–23 Dec normal and +3.2 vs STLY, so no cut is supported. 21–23 Dec 180 / 180 / 186 → about 189 / 189 / 196 (estimate ÷0.95). Inside a-eaglewharf-0212 / a-reyhan-1712.
2. **Scott Ellis tonight:** £283* is £103 under the mixed P50 (386) with NW8 +4.4 vs STLY; Reyhan −8% not supported (t-seg-bcom-1812). Same-day night, value small.
3. **P20 3–7 Jan:** −5% → 0% (CW 3 Jan +5.9 vs STLY); £1,135 → about £1,195 (estimate), a-p20-dec-0212.
4. **P13 3064856 14 Feb:** +£7 to match the fortnight (Twickenham, SB mild compression); about +4%.
5. **Half term Mon–Wed 15–17 Feb** on P05 / P11 / P13 / P20 / P04: £305 under the fortnights over 15 open unit-nights, and every submarket is slightly up on its own fortnight (+1.0 to +3.0 points). Caveat: weekday vs weekend mix inflates the gap; treat as **+5% on 15–17 Feb**, an estimate, not a fortnight match.
6. **P04 January:** market softness (Barking −2.8 vs STLY) supports caution, not a deeper cut: 11 of 28 nights are now under P25. Reyhan's −10% (−£248) goes to Corentin as confirm or revert; market view: back to −5% at most.

**LOWER than the PriceLabs default:**
- **P20 26 Dec £514, min 1:** CW 43.3% vs 51.9% (Δ STLY −10.3), £214.5 over its fortnight and over the mixed P90 (19 Dec 412); a-reyhan-0912 +100%.
- **P12 26–27 Dec** (numbers only, handback): 280 / 285 vs mixed P50 231 / 233 in the softest submarket (Δ STLY −24.5).

**Hold:** Scott Ellis NYE £3,190 (compression; over P75 on 5 of 5); P11 23–25 Dec at +5% (recognise); P20 12–14 Mar C2C (+£44 a night, CW compressed).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived list prices). Daily percentiles mix bedroom bands; only `summary_table` is matched. `market_adr_30` is a booked-P50 proxy. No Market Dashboard or Competitor Listings. Not pulled: P01, P03, 19 EW, 3090701, P14, P02/P07–P10; P03 missing from the smoobu `pl_kpis` rows. P15–P19 not in PriceLabs.
2. **19 EW tonight (20 Dec):** price and availability NOT CHECKED (not pulled; `prices.csv` starts 21 Dec).
3. **Engine causes NOT CHECKED (no `reason` pulls):** Scott Ellis NYE +£106, 18 Jan – 17 Feb −£316, tonight −£84 beyond the DSO; 13 EW 3 Jan −£57 and the extra cut on 21–23 Dec; P11 3 Jan +£26; P13 3–4 Jan +£30; 17 Feb resets.
4. **Events:** search-result summaries from official domains, not full page reads; no attendance figures. Conflicts: Arsenal v Brentford 19:15 vs 19:30; Disney Worlds Collide 15–16 vs 19–20 Feb; PA Show 3–4 vs 3–5 Mar. Arsenal Feb–Mar fixtures "subject to change". Amr Diab, Horse Show and Cleaning Show not re-checked today. UNVERIFIED: Kasabian, Anirudh, Chinese New Year parade, Champions League dates.
5. **Fortnights are thin around Christmas:** 23–25 Dec rests on 3 nights, P04 20–23 Dec on 2 nights, because nights before 20 Dec are gone and 26 Dec – 2 Jan is excluded.
6. **Forecasts** for 19 Jan are estimates; the method scored 3 of 6 today. P20 and P12 need a different model.
7. **Eagle Wharf / Scott Ellis bookings** are not in Smoobu `reservations.csv`. Availability is from PriceLabs only; channel, fees and net value NOT CHECKED. Booking.com visibility of Scott Ellis NOT CHECKED.
8. **Confirm-or-revert (to Corentin), not market findings:** Reyhan's 19 Dec 21:05–21:09Z batch: P04 4–31 Jan −10% min 3 and 20–21 Dec −10% min 3; P20 3–7 Jan −5%; Scott Ellis 19–20 Dec −8%; 13 EW 20–23 Dec −5%; 19 EW 19–21 Dec −8% min 2; P12 (handback) 20–22 Dec −10% min 3, 10–14 / 17–21 Jan −3%. Recognise P11 23–25 Dec +5%.
