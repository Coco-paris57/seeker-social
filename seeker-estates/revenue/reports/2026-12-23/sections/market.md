# Market & demand calendar: run D = 2026-12-23 (window tonight 23 Dec 2026 – 23 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Nothing it settles is raised: intentional blocks P02/P03/P06/P07, P14 special setup, P13 = one flat (3064856 + 3090701), 15% / 20% stay discounts, Visibility Booster, Booking.com markup and rate plans, darts_override_24oct. Handbacks P01/P08/P09/P10/P12 and the blocked P06 get **numbers only**.
- **PriceLabs: 16 read-only calls, about 06:57–07:06Z, one per message** (no message held two PriceLabs calls; the first one went out alongside a local file listing, which is not a PriceLabs call). Ten were `get_neighbourhood_data` (detail, future prices + occupancy) for 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (Scott Ellis), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 3593001 (19 EW), 2699998 (P12) and 3288517 (P06). Every one returned the right listing with `all_operations_ok=true`, source Nearby Listings, and 360 stay dates **from 23 Dec**. Four were `get_user_logs`: listing, account and group for 22–23 Dec, plus one listing control pull for 21–23 Dec. The last two were `get_listing_prices` with `reason=true`, on P04 19–20 Feb and P11 24–25 Dec.
- **`market.csv`:** I wrote `data/snapshots/2026-12-23/market.csv` with the 22 Dec columns, **10 rows**. p25–p90 come from `summary_table` for the bedroom-matched band. `market_occ_30/60` = `pl_kpis.csv` (23 Dec) `market_occupancy_next_30/60`. `market_adr_30` = the mean daily `booked_50_percentile_price` for 23 Dec – 21 Jan (mixed band, a proxy).
- **Prices:** `prices.csv` (23 Dec) `pricelabs_price` covers 24 Dec – 21 Feb. For tonight (23 Dec) and for nights after 21 Feb I use PriceLabs `final_price` from today's neighbourhood pull, marked *.
- **Fortnight method unchanged** (scripts and output in `/tmp/claude-0/s/091863761857/scratchpad/market23/`: `ev.py` → `ev_out.txt`, `mc.py` → `mc_out.txt`). F = the mean `pricelabs_price` of nights within ±7 days of the event block. It excludes the block itself and 26 Dec – 2 Jan (unless the event falls inside that period), and counts only nights from 23 Dec. Booked nights count at their notional price.
- **New today: a night-level compression test.** A night counts as "compressed" only if market occupancy on that night is at least **+1.0 point** above the fortnight's mean market occupancy. Yesterday I compared block averages. This rule is stricter, and it changes the half-term call (§5).

## 1. Submarket table
Mkt occ = `market.csv` `market_occ_30/60`. Prices = `market.csv` p25 / **p50** / p75 / p90, bedroom-matched (n). Our occ = `pl_kpis` (23 Dec) `occupancy_next_30/60`. Brackets = 22 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 | 1 | 40 / 30% (40 / 30) | 141 / **173** / 209 / 245 (188) | 173 | 13 EW 73 / 67% (70 / 67); 19 EW 97 / 98% (97 / 98) |
| Camden | P11 | 2 | 35 / 27% (35 / 27) | 235 / **289** / 330 / 364 (171) | 290 | 30 / 25% (33 / 27) |
| Shepherd's Bush | P13 | 2 | 32 / 23% (32 / 22) | 181 / **216** / 260 / 357 (116) | 217 | 40 / 20% (40 / 20) |
| St John's Wood | P05 | 4 | 40 / 30% (41 / 31) | 450 / **569** / 703 / 1,176 (94) | 566 | 70 / 50% (70 / 50) |
| NW8 | Scott Ellis 3588993 | 3 | 36 / 25% (37 / 25) | 311 / **388** / 477 / 656 (143) | 385 | 83 / 47% (83 / 47) |
| Barking | P04 | 2 | 21 / 14% (22 / 14) | 142 / **172** / 217 / 273 (92) | 172 | 43 / 22% (47 / 23) |
| Canary Wharf | P20 | 2 | 30 / 20% (32 / 22) | 204 / **250** / 320 / 410 (150) | 249 | 67 / 45% (70 / 47) |
| Mile End (handback, numbers only) | P12 | 2 | 34 / 25% (34 / 25) | 162 / **205** / 243 / 299 (124) | 205 | 30 / 15% |
| Marylebone (block, numbers only) | P06 | 2 | 39 / 29% (40 / 29) | 328 / **422** / 530 / 672 (221) | 423 | 90 / 95% |
| Bayswater (block) | P03 | – | 43 / 33% (`pl_kpis` channex row) | not pulled | – | 100%* |
| Islington (handback; Emirates) | P08 | – | 40 / 30% (`pl_kpis` only) | not pulled | – | 100%* |
| Canary Wharf (handback) | P01 | – | 29 / 20% (`pl_kpis` only) | not pulled | – | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 29 / 23% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 35/27, 25/18, 30/20, 27/17 | no row | – | 100%* |

\* = handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs, so there is no market data for them.

### Demand by submarket and period (23 Dec pull)
Each cell shows mean daily market occupancy (mean Δ vs STLY) and mean mixed P50. [ ] = overnight change on the same dates (occupancy points / P50 £), shown where |occ| ≥ 1.0 or |P50| ≥ 1.5.

| Submarket (ref) | 23–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–21 Mar |
|---|---|---|---|---|---|
| N1 (13 / 19 EW) | 48.8% (−7.8), £192 | 63.5% (−4.4), £212 | 29.7% (−2.7), £168 [−1.6 £] | 16.5% (**−10.4**), £173 [−1.9 £] | 13.3% (−2.4), £186 [−2.1 £] |
| Camden (P11) | 54.2% (−2.0), £260 [**+3.5 / −6.5 £**] | 69.5% (−1.6), £320 [+1.2 / −1.6 £] | 25.1% (+2.6), £195 | 17.6% (+6.3), £218 | 11.5% (+6.8), £237 [−1.4] |
| Shepherd's Bush (P13) | 67.0% (+0.6), £255 [+2.7] | 70.1% (+0.7), £287 | 18.2% (+1.7), £196 [+1.6] | 11.5% (+1.4), £203 | 9.1% (+7.0), £211 |
| St John's Wood (P05) | 56.6% (−7.7), £512 [+1.7 / −8.5 £] | 69.9% (−3.5), £580 [−3.1 £] | 26.5% (+1.6), £338 | 19.6% (+4.6), £354 [−2.2 £] | 17.2% (+7.8), £401 |
| NW8 (Scott Ellis) | 55.0% (+4.9), £400 [+2.0] | 67.8% (−2.0), £454 | 22.5% (+1.0), £278 | 15.6% (+1.2), £287 | 12.0% (+3.9), £323 |
| Barking (P04) | 40.6% (−2.0), £168 [+1.3] | 46.7% (−2.0), £176 | 10.1% (−1.5), £153 | 7.3% (+0.9), £157 | 4.5% (+1.9), £161 |
| Canary Wharf (P20) | 44.9% (**−13.2**), £228 [+1.0] | 56.0% (−5.7), £246 | 16.5% (+2.0), £189 | 7.0% (−0.2), £197 | 6.7% (−1.8), £213 |
| Mile End (P12, numbers only) | 46.2% (−13.9), £222 [+1.5 / +2.5 £] | 55.2% (**−13.6**), £239 [+2.3] | 17.8% (−8.5), £179 | 12.7% (−2.1), £186 | 9.2% (+1.1), £205 |
| Marylebone (P06, numbers only) | 55.0% (−6.2), £434 | 67.7% (−2.8), £481 [−3.4 £] | 25.6% (+3.0), £305 [−4.0 £] | 16.5% (+3.4), £325 [−4.4 £] | 12.9% (+6.0), £362 [−3.1 £] |

**Change vs yesterday:** more short-dated pickup again, and nothing structural. The largest single-day pickups are **Camden 23 Dec +4.2** (to 53.7%) and 24 Dec +2.8, **Shepherd's Bush 23 Dec +3.8**, Mile End 27–29 Dec +3.7 to +4.0, and NW8 23 Dec +2.4. Short-dated mixed P50s fell in Camden (−£6.5) and St John's Wood (−£8.5), and Marylebone P50 is −£3 to −£4 in every period. **N1 February weakened again (−10.4 vs STLY, from −8.4)**, and N1 23 Dec is −7.6 vs STLY: last night's N1 compression (22 Dec) does not carry into tonight. The ranking is unchanged: Shepherd's Bush and NW8 lead Christmas–NYE vs STLY; Camden, St John's Wood and Marylebone lead Jan–Mar. The weakest are Mile End (all periods to January), N1 February and Canary Wharf 23 Dec – 1 Jan.

## 2. What moved overnight: user, engine or market
**User edits: none since 22 Dec 07:00Z.** `get_user_logs` for 22–23 Dec returned **0 entries at listing, account and group level**. A control pull for 21–23 Dec returned the known 24 entries, the newest at **21 Dec 12:06:39Z** (P11 Vrbo copy), so the filter works. **No logged edit bears on any demand call today.**
- **The 22 Dec 18:38–18:52Z push wave matches PriceLabs refreshes, not logged saves.** `last_refreshed_at` reads 22 Dec **18:40:59Z** on P04 (push 18:41:00Z) and **18:49:41Z** on P11 (push 18:49:42Z). The logs cannot show whether a person pressed refresh or the refresh was automatic, because refreshes are not logged. That is the pricelabs auditor's call.

**Engine moves (no user log), 22 → 23 Dec `prices.csv` on open nights:**
| Ref | Net £ | Main moves | Cause |
|---|---|---|---|
| **P04** | +£76 on 46 n, **but 20 Feb 202 → 172 (−£30)** | 6 Jan 116 → 146 (+£30); January–February +£1 to +£3 a night; 21 Jan 132 → 126 | **20 Feb (`reason`): uncustomized £213 → Occupancy Based Adjustment −15% → Reyhan's Feb DSO −5% → £172.** Yesterday's £202 = £213 × 0.95, so the OBA was not applied at lead 60 and applies at lead 59 (inference from two data points). 19 Feb (lead 59 yesterday) already carried it. PriceLabs tags both nights "Charli XCX", demand "High", `optimal_price` £187 / £190 |
| **P11** | −£77 on 27 n | **24 / 25 Dec 230 / 238 → 218 / 227**; 23 Dec 230 → 219*; 3–5 Jan −£8 to −£10; 6 Jan +£18; **21 Jan 186 → 165**; **20 Feb 255 → 227** | 24 Dec (`reason`): base 286, seasonality −8%, **demand factor −8%** (STR −7%) → £243, OBA −10% → £218. 25 Dec: seasonality −12%, demand 0% → £252, OBA −10% → £227. The uncustomized price fell about £12 at the 18:49Z refresh **while Camden 23–24 Dec picked up +4.2 / +2.8 points**. 20 Feb −11% fits the same lead-59 OBA entry (inference, not pulled) |
| **P20** | −£9 on 31 n | **20 Feb 263 → 232 (−£31)**; 21 Jan 221 → 242 (+£21, the lead-29 step-up for the third day); 4 Jan +£18; 16 Jan +£13; 6 Jan −£11 | 20 Feb fits the lead-59 OBA entry (inference, not pulled) |
| P05 | −£62 on 27 n | 29 Dec gap-blocker 2,198 → 2,181; −£1 to −£3 a night | NOT CHECKED |
| Scott Ellis | +£31 | 2 Jan 514 → 519; 30 / 31 Dec −£1; 5–7 Feb −£2 to −£6; 9–20 Feb +£2 to +£5 | NOT CHECKED. **The NYE run is now £3,043 (yday £3,040)** |
| P13 3064856 / 3090701 | +£31 / +£66 | +£1 to +£3 on most January–February nights | NOT CHECKED |
| 13 EW | −£4 | 24–27 Dec +£2 / +£1 / +£2 / +£3; February −£1 to −£3 | NOT CHECKED |
| P12 (numbers only) | +£59 | 24 Dec 260 → 268; 7 Jan 191 → 210; 22 Jan 212 → 202 | NOT CHECKED |

**Forecast check (21 Dec forecast for P20 21 Jan ≈ 245):** actual **242**, a miss by £3 against the ±£2 rule (0 of 1). The step-up did come. **Lead-29 step today:** P20 up (+£21), P11 down (−£21), P04 down (−£6). No new forecast.

## 3. Existing units

### 3a. Christmas – New Year (tonight – 2 Jan), open nights
| Ref | Open nights | Ours | Mixed P50 / P75 | Market occ (Δ STLY) | Read |
|---|---|---|---|---|---|
| 13 EW | **23 (tonight)**, 24–28 Dec | 184* / 220 / 222 / 229 / 237 / 273 | 190 / 195 / 199 / 203 / 203 / 213; P75 231–278 | 49.2 / 48.4 / 49.7 / 56.1 / 58.0 / 69.0% (−7.6 / −8.0 / −9.2 / −13.3 / −12.4 / −0.4) | tonight under P50 but **not compressed** (49.2 vs F 49.0); 24–27 Dec over P50 on soft nights |
| 19 EW | 30 Dec | 326 min 1 | 223 / 296 | 71.7% (−1.9) | hold (gap night) |
| P11 | **23 (tonight)**, 24, 25 Dec | 219* / 218 / 227 (yday 230 / 230 / 238) | 256 / 264 / 280; P25 199 / 207 / 229 | 53.7 / 54.8 / 53.2% (−2.2 / −1.7 / **−14.2**); **+4.2 / +2.8 overnight** | engine −£11 to −£12 against the market's pickup; under P50 by £37 / £46 / £53; 25 Dec under P25 |
| Scott Ellis | 29 Dec – 2 Jan | 669 / 656 / 674 / 525 / 519 = **£3,043** | P50 484 / 477 / 472 / 409 / 351 | 73.7 / 69.5 / 69.0 / 60.5 / 51.6% (−4.2 / −7.4 / **+2.6 / +8.5 / +8.6**) | over P75 on 5 of 5; NW8 31 Dec – 2 Jan above STLY |
| P12 (numbers only) | 23–27 Dec | 263* / 268 / 266 / 281 / 290 | 221 / 223 / 230 / 231 / 234 | Δ STLY −13.6 / −14.3 / −19.6 / −17.4 / −20.2 | over P75 (274–282) on 24, 26, 27 Dec in the softest submarket |
| P06 (numbers only) | 24–26 Dec | 351 / 361 / 383 | – | Marylebone 23–24 Dec −6.2 | block |
| P05 | 29 Dec | 2,181 min 1 | 606 / 806 | 76.0% (−2.2) | gap-blocker (occupancy section) |

NYE (31 Dec), market on the night vs the fortnight: **NW8 69.0% vs 52.6% (+2.6 vs STLY): compression.** Scott Ellis 31 Dec £674 vs F £502.7 (+£171.3; yday +£173.4): **PriceLabs prices it.**

### 3b. January (3–31 Jan): the January lull, open nights vs the mixed market
| Ref | Open n | Our mean (yday) | Mixed P25 / P50 mean | Under P50 / under P25 (yday) | Market Jan occ (Δ STLY) |
|---|---|---|---|---|---|
| P11 | 29 | 167 (168) | 153 / 193 | 25 / **5** (25 / 7) | 25.1% (+2.6) |
| P13 3064856 | 29 | 171 (171) | 152 / 195 | 29 / 0 (29 / 2) | 18.2% (+1.7) |
| P13 3090701 | 29 | 170 (169) | (same) | 27 / 0 | – |
| P04 | 28 | **128 (125)** | 124 / 153 | 27 / **10** (27 / 15) | 10.1% (−1.5) |
| P20 | 20 | 228 (226) | 154 / 189 | 0 / 0 | 16.5% (+2.0) |
| P05 | 16 | 377 (379) | 257 / 336 | 1 / 0 (0 / 0) | 26.5% (+1.6) |
| Scott Ellis | 8 | 268 (269) | 211 / 270 | 5 / 0 | 22.5% (+1.0) |
| 13 EW | 1 (3 Jan) | 183 | 142 / 176 | 0 / 0 | 29.7% (−2.7) |
| P12 (numbers only) | 26 | 197 | 149 / 177 | 0 / 0 | 17.8% (−8.5) |

Month by month vs STLY: January is the lull in absolute terms (10–30%), but Camden, Shepherd's Bush, St John's Wood, NW8, Canary Wharf and Marylebone are **at or above STLY**. Only N1 (−2.7), Barking (−1.5) and Mile End (−8.5) are below. The deep PriceLabs discounts on P04, P11 and P13 still sit under the mixed P50 (a-discount-cut, a-p04-dec-0912, a-reyhan-1612).

## 4. Demand calendar, next 90 days (tonight 23 Dec – 23 Mar)
**Checked 23 Dec 2026, about 07:03–07:06Z**, with WebSearch restricted to the official domains named. These are search-result summaries of official pages, not full page reads. **`www.theo2.co.uk` cannot be fetched directly from this session (the host is outside the allowed network domains), so every O2 date rests on a search summary of the O2's own pages.** No source states an attendance figure, so none is used.
VENUES map (`seeker-estates/build/properties.py`): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Wembley → P10, P13, P02; Emirates → P08; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06. **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates / Alexandra Palace.
"Mkt" = market occupancy on the event nights vs the fortnight. "Ours vs F" = `prices.csv` (or *final_price) vs the fortnight mean F.

| Dates | Event, venue | Source; verification status | Open units | Mkt (Δ STLY) / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| **Tonight Wed 23 Dec** | Darts R2, last day before the break (12:30 / 19:00 GMT), Alexandra Palace | [PDC session times](https://www.pdc.tv/wcfaq/session-times), [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/): **verified 23 Dec**; no sessions 24–26 Dec | P11; 13 EW; P12 | Camden 53.7 vs 54.0: normal; N1 49.2 vs 49.0: normal | P11 219* vs 222.5 (n2); 13 EW 184* vs 221.0 (n2, notional) | no, but not compressed |
| 24–25 Dec | Christmas; school holidays to 3 Jan (spring term starts 4 Jan); Disney On Ice, O2 (from 24 Dec) | Borough term pages (below): verified 23 Dec. Disney On Ice: **NOT CHECKED today** (21 Dec) | P11; 13 EW; P12 | **soft**: Camden 25 Dec −14.2; N1 −8.0 / −9.2 | P11 218 / 227 vs 219.0 (n1); 13 EW 220 / 222 vs 184.0 (n1) | P11 25 Dec yes (+£8); 13 EW over F on soft nights |
| 26 Dec | Boxing Day | calendar | 13 EW; P12 | N1 56.1 vs 60.0 (−13.3): soft | 13 EW 229 vs 250.8 | under F on a soft night: correct |
| 27–30 Dec | Darts R3 (27–29) and R4 (29–30), 12:30 / 19:00 | PDC; Ally Pally: **verified 23 Dec** | 13 EW 27–28; SE 29–30; 19 EW 30 | **compression**: N1 67.5 vs 48.2; NW8 71.2 vs 49.9 | 13 EW 237 / 273 vs 216.5; SE 669 / 656 vs 481.2; 19 EW 326 vs 264.0 | yes |
| **Thu 31 Dec** | **NYE fireworks**, 8pm – 12:30am, Ticketmaster only | [london.gov.uk event](https://www.london.gov.uk/events/london-new-years-eve-2026): **verified 23 Dec** | Scott Ellis | **NW8 69.0 vs 52.6 (+2.6): compression** | **SE 674 vs 502.7** | **yes (+£171.3)** |
| 1–2 Jan | Darts QF Fri 1 (12:30 / 19:00), SF Sat 2 (19:30); Arsenal v Ipswich Sat 2 Jan 15:00 | PDC: verified 23 Dec. Arsenal: **NOT CHECKED today** (22 Dec) | Scott Ellis | NW8 56.0 vs 49.4 (+8.5 / +8.6) | 525 / 519 vs 491.3 | yes (+£33.7 / +£27.7) |
| **Sun 3 Jan** | **Darts final 20:00** (doors 18:30); last day of school holidays | PDC; Ally Pally: **verified 23 Dec** | P11; P20; 13 EW; P13 | holiday tail: every submarket above its fortnight (Camden 30.0 vs 26.4; N1 39.1 vs 33.6) | P11 163 vs 156.6; P20 251 vs 220.3; **13 EW 183 vs 206.3 (F all booked, notional)**; P13 189 / 204 vs 168.4 / 174.3 | P11, P20, P13 yes; 13 EW no (notional F) |
| Tue 5 Jan | Arsenal v Brentford (19:30 vs 14:30 conflict) | Arsenal pages: **NOT CHECKED today** | 13 / 19 EW booked | – | – | – |
| 12–14 Jan | EAG360, ExCeL | [ExCeL](https://www.excel.london/visitor/whats-on/eag360): NOT CHECKED today | P04, P20 | Barking 12–13 Jan 8.0 / 8.7 vs 9.4 (soft); **14 Jan 14.1 (+3.3)** | P04 120 / 121 / 124 vs 124.4 | 14 Jan no, by £0.4 |
| Fri 15 / Sat 16 Jan | Anirudh, O2 (15); aespa, O2 (16) | O2 search summaries: NOT CHECKED today | P04, P20 | Barking 15.9 / 13.6 vs about 10; CW 18.7 / 19.3 vs 15.5 | P04 125 / 124 vs 121.9 / 123.4; P20 16 Jan 247 vs 226.9 | yes |
| 19–21 Jan | Source Fashion, ExCeL | ExCeL: NOT CHECKED today | P20, P04 | Barking 21 Jan 12.4 vs 10.4 | P04 122 / 125 / 126 vs 126.9; P20 235 / 243 / 242 vs 223.9 | P20 yes; P04 no (−£0.9 on 21 Jan) |
| 23–24 Jan | MegaCon Live, ExCeL; FFDP, O2 Sat 23; Arsenal v Newcastle Sat 23 (time conflict) | NOT CHECKED today | P20, P04 | normal | P20 231 / 203 vs 227.6 | 24 Jan no (Sunday; CW 11.6 vs 13.4, not compressed) |
| 27–28 Jan | Festival of Genomics, ExCeL; Arsenal v Sabah Wed 27; Two Door Cinema Club, O2 Thu 28 | NOT CHECKED today | P20, P04 | soft (Barking 6.3 vs 7.9) | P04 129 / 130 vs 132.1 | no, market soft |
| 7–12 Feb | Cisco Live, ExCeL | Cisco FAQ / ExCeL: NOT CHECKED today | P20, P04 | CW 7.3 vs 7.7: none; Barking 7 Feb 8.5 vs 6.9 | P20 228 / 239 / 219 / 218 / 218 / 240 vs 223.0; P04 144–154 vs 144.5 | P20 9–11 Feb no (not compressed); P04 7 Feb no (−£0.5) |
| 12–14 Feb | Strictly Live Tour, O2 | NOT CHECKED today | P04, P20 | Barking 5.6 vs 10.2: soft | P04 154 / 151 / 140 vs 153.3 | market soft |
| Sat 13 Feb | Valentine's eve | calendar | all open | mild except Barking | over F on 8 of 9 (P04 −£0.2) | yes |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium Twickenham**; Valentine's Day | [Six Nations England fixtures](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues): **verified 23 Dec** | P13 | **SB 15.3 vs 11.0: compression**; N1 20.3 vs 17.5; others not (Sunday) | **3064856 183 vs 184.9; 3090701 173 vs 175.9** | **no (−£1.9 / −£2.9)** |
| 15–19 Feb | February half term (Camden, LBBD, Tower Hamlets: Mon 15 – Fri 19) | [Camden](https://www.camden.gov.uk/term-dates), [LBBD](https://www.lbbd.gov.uk/schools-and-learning/schools-borough/school-term-dates-and-planned-closures), [Tower Hamlets](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx): **verified 23 Dec** | all open | night level: **SB Mon–Tue 16.2 / 13.7 vs 10.4**; **SJW Thu–Fri 23.1 / 22.9 vs 18.8**; **Camden Wed–Thu 19.0 / 19.7 vs 17.6**; Barking Thu 21.5 (Δ STLY +16.7); CW Mon–Wed flat (6.7 = F); Barking Mon–Tue 2.5 / 3.1 (soft) | see §5 | mostly no on compressed nights (§5) |
| **Fri 19 – Sat 20 Feb** | **Charli XCX, O2.** The event page summary gives Fri 19 and Sat 20 Feb, doors 18:30. **Conflict:** the O2 arena listing summary also shows 24 Feb and 3–5 Mar | [O2 event page](https://www.theo2.co.uk/events/detail/charli-xcx-2027) (search summary, 23 Dec; direct fetch blocked). PriceLabs also tags 19–20 Feb "Charli XCX" (not a primary source) | P04, P20 | **Barking 21.5 / 20.8 vs 6.3 (+15.3 / +15.7): compression**; CW 10.1 / 10.5 vs 6.5 | P04 172 / 172 vs 161.7 (yday 170 / 202); P20 239 / 232 vs 236.4 (yday 242 / 263) | P04 yes, but **20 Feb lost £30 overnight**; **P20 20 Feb no (−£4.4)** |
| Sat 20 Feb | England v Italy, Twickenham: 16:40 (Six Nations schedule) vs kick-off TBC (England Rugby ticketing page); Arsenal v Fulham 15:00 (NOT CHECKED today) | Six Nations; [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411521-guinness-men-s-six-nations-england-v-italy-saturday-20th-february-2027): **verified 23 Dec** | P13; 13 EW | **SB 12.8 vs 11.0 (+4.2)**; N1 14.2 vs 15.6 | **3064856 189 vs 200.5**; 3090701 179 vs 178.9; 13 EW 229 vs 219.2 | **3064856 no (−£11.5)** |
| 26–28 Feb | ExCeL motor shows; 100% Optical 27 Feb – 1 Mar; BFMV / Pendulum, O2 Fri 26 | NOT CHECKED today | P20, P04 | normal / soft | P20 249* / 261* / 237* vs 244.6; P04 178* / 180* / 167* vs 176.4 | 28 Feb no; market soft |
| Wed 3 Mar | Arsenal v Crystal Palace 20:00 | NOT CHECKED today | 13 / 19 EW | N1 11.7 vs 12.7: soft | 217* vs 223.9 / 226.6 | no; market soft |
| 3–4 Mar | Event Production Show / Confex, ExCeL | NOT CHECKED today | P20, P04 | soft | P20 253* / 257* vs 251.1 | neutral |
| Sat 6 Mar | England women v France, Wembley 12:30 | Wembley: NOT CHECKED today | P13 | SB 7.8 vs 8.9 | 240* vs 226.6 | yes |
| **12–14 Mar** | **C2C, O2 (Fri 12 – Sun 14; doors 16:15 / 16:15 / 15:45)**; **England v Scotland Sat 13 Mar 16:40, Twickenham** | [O2 C2C](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027) (search summary; the organiser site adds Glasgow and Manchester on the same dates, and London is on the O2 page); Six Nations: **verified 23 Dec** | P20, P04; P13 | **CW 13.2 vs 6.2: compression**; SB 11.1 vs 8.4 (13 / 14 Mar +9.0 / +7.5) | P20 296* / 297* / 293* vs 259.1; P13 234* / 236* / 224* vs 232.4 | **P20 yes**; **P13 14 Mar no (−£8.4*)** |
| 15–18 Mar | FutureBook 15; London Book Fair 16–18, ExCeL | NOT CHECKED today | P20, P04 | soft (CW 5.2 vs 8.1) | P20 237*–264* vs 277.1 (F lifted by C2C) | no, market soft |
| Sat 20 Mar | Arsenal v Sunderland 15:00; UFC Fight Night, O2 | NOT CHECKED today | P20, P04, 13 / 19 EW | N1 16.7 vs 15.2 | P20 284* vs 277.6; 13 EW 263* vs 245.3 | yes |
| Sun 21 Mar | Carabao Cup final, Wembley (kick-off TBC) | NOT CHECKED today (22 Dec) | P13 | SB 6.3 vs 10.3: soft | 231* vs 242.3 | no; market soft |

**Changes vs 22 Dec:** re-verified today: darts (23 Dec sessions, the 24–26 Dec break, R3–R4 27–30 Dec, QF / SF / final); NYE; Six Nations 14 Feb / 20 Feb / 13 Mar (with the England v Italy kick-off conflict noted); half term on three borough pages, plus the spring term starting 4 Jan; C2C London 12–14 Mar; Charli XCX 19–20 Feb (now from the O2 **event page** summary, not only the arena listing). **New conflict:** the O2 arena listing summary also shows Charli XCX on 24 Feb and 3–5 Mar. These were not read in full, and the market shows no compression on 24 Feb or 3–5 Mar (Barking 3.8% on 3–4 Mar). Everything else is **carried from 22 Dec and NOT CHECKED today**: Arsenal, the ExCeL shows, other O2 dates, Wembley, Carabao Cup, Disney On Ice. **Still UNVERIFIED:** Hot Wheels (15 vs 16 Jan), Disney Worlds Collide (15–16 vs 19–20 Feb), Kasabian, the Chinese New Year parade and Champions League dates.

## 5. Missed compression and where our price should differ from the PriceLabs default

**Missed compression (a verified venue event, the market compressed by at least +1.0 point on the night, and our price at or below the fortnight): £54.2 over 9 unit-nights.**
| Ref | Night | Event | Ours vs F | Gap £ | Market night vs F |
|---|---|---|---|---|---|
| 13 EW | Sun 3 Jan | Darts final (proximity mapping) | 183 vs 206.3 (n7, **all notional: 4–10 Jan booked**) | 23.3 | N1 39.1 vs 33.6 |
| P13 3064856 | Sat 20 Feb | England v Italy | 189 vs 200.5 | **11.5** | SB 12.8 vs 11.0 (+4.2) |
| P13 3064856 | Sun 14 Mar | Day after England v Scotland; C2C (O2) | 224* vs 232.4 | 8.4* | SB 10.5 vs 8.4 (+7.5) |
| P20 | Sat 20 Feb | Charli XCX, O2 (proximity; date conflict noted) | 232 vs 236.4 | 4.4 (yday priced +£24.6) | CW 10.5 vs 6.5 (+3.9) |
| P13 3090701 | Sun 14 Feb | England v France | 173 vs 175.9 | 2.9 (yday 0.6) | SB 15.3 vs 11.0 |
| P13 3064856 | Sun 14 Feb | England v France | 183 vs 184.9 | 1.9 (yday 2.6) | SB 15.3 vs 11.0 |
| P04 | Thu 21 Jan | Source Fashion, ExCeL | 126 vs 126.9 | 0.9 | Barking 12.4 vs 10.4 |
| P04 | Sun 7 Feb | Cisco Live opening, ExCeL | 144 vs 144.5 | 0.5 | Barking 8.5 vs 6.9 |
| P04 | Thu 14 Jan | EAG360, ExCeL | 124 vs 124.4 | 0.4 | Barking 14.1 vs 9.4 |

Without the notional 13 EW 3 Jan line, the total is **£30.9 over 8**. Like-for-like with yesterday's four nights: 13 EW 22 Dec has passed (it lapsed unsold); P13 14 Feb £1.9 + £2.9 (yday £2.6 + £0.6); P13 14 Mar £8.4* (£7.9*). **Half-term nights (school holiday, same test) are listed separately: £145.4 over 13 unit-nights.** They are P13 15 / 16 / 19 Feb (£15.9 / £15.9 / £8.9), 3090701 15 / 16 Feb (£6.2 each), P05 18 / 19 Feb (£19.4 / £8.4), P11 17 / 18 Feb (£11.2 / £5.2), P20 18 Feb (£1.8), Scott Ellis 15 Feb (£32.5; NW8 −5.4 vs STLY) and 13 EW 15 / 16 Feb (£7.9 / £5.9; N1 −10.6 / −12.1 vs STLY). Part of each gap is the weekday vs weekend price shape inside F. Valentine's only (not a venue event): 13 EW 14 Feb £3.5 (N1 20.3 vs 17.5). Numbers only: P12 23 Dec £4.0.

**Dates where our price should be HIGHER than the PriceLabs default:**
1. **P04 18–20 Feb (half term Thu–Fri + Charli XCX):** Barking 21.5 / 21.5 / 20.8% (Δ STLY +16.7 / +15.3 / +15.7) vs about 6–7% for the rest of February. **What is new: 20 Feb fell £202 → £172 overnight** as the Aggressive OBA (−15%) reached it at lead 59. All three nights now sit at £171 / £172 / £172 against mixed P50 169 / 170 / 166 and P75 210 / 209 / 204, and on 19–20 Feb £15 / £18 under PriceLabs' own `optimal_price` (187 / 190; 18 Feb not pulled). **Exempt 18–20 Feb from Reyhan's February −5% and set +5%:** about **189 / 190 / 190 (estimate, ÷0.95 ×1.05; +£54 on 3 nights)**, still under P75. Yesterday's version covered 18–19 Feb only (+£36). Confirm or revert of the February −5% stays with Corentin (a-reyhan-2012); the OBA layer sits under a-discount-cut.
2. **Scott Ellis 31 Dec – 2 Jan: no change in the evidence.** NW8 is +2.6 / +8.5 / +8.6 vs STLY on 31 Dec / 1 Jan / 2 Jan. The run is £3,043 today (669 / 656 / 674 / 525 / 519). t-scott-ellis-2011 (revert Reyhan's cuts only: 31 Dec +10% → +20%, 1–2 Jan −5% → 0%) lands at about **669 / 656 / 735 / 553 / 546 = £3,159 (estimate, +£116)**. Hold 29–30 Dec (−4.2 / −7.4 vs STLY).
3. **P13 3064856 20 Feb (England v Italy):** 189 → about **200 (+6%, estimate, +£11)**. SB is +4.2 vs STLY and the mixed P50 is £210. 3090701 (179) is already at F: hold. **14 Feb:** +£2 / +£3 to about 185 / 176. **14 Mar*:** about +£8. All three are small.
4. **February half term, revised on the night-level test.** This replaces yesterday's "+5% on Mon–Wed 15–17 Feb on P05, P11, P13, P20, P04", and the change is mine. Compressed nights only, **+5% (estimate)**: **P13 15–16 Feb** (SB 16.2 / 13.7 vs 10.4; 182 → about 191, 3090701 172 → about 181); **P05 18–19 Feb** (SJW 23.1 / 22.9 vs 18.8; 406 / 417 → about 426 / 438; inside a-reyhan-2011's February −2% hold); **P11 17–18 Feb** (Camden 19.0 / 19.7 vs 17.6, +4.0 / +4.4 vs STLY; 198 / 204 → about 208 / 214). **Withdrawn:** P04 15–17 Feb (Barking 2.5 / 3.1 / 7.5% vs 7.4%), P20 15–17 Feb (CW 6.7% = F) and P05 15–17 Feb (SJW 18.0 / 18.1 / 19.4 vs 18.8). Scott Ellis and 13 EW are still excluded (below STLY).
5. **P11 24 Dec, small and optional:** do not follow the engine's −£12 (230 → 218). Camden 24 Dec picked up **+2.8 points overnight** to 54.8% (−1.7 vs STLY), yet PriceLabs' demand factor turned −8% at the 18:49Z refresh. P11 sits £46 under the mixed P50. A +5% DSO gives **about £229 (estimate), back to yesterday's level**. **Hold 25 Dec** (Camden −14.2 vs STLY) and tonight (23 Dec is not compressed).
6. **P20 20 Feb (Charli XCX, CW 10.5 vs 6.5):** the lead-59 drop (263 → 232) puts it £4.4 under F. Optional +3% to about 239 (estimate). P20 is above the mixed P50 (200) every night.

**Recognise (moved the right way):** nothing new from users (no logs). P04 January is now 10 nights under the mixed P25 (yday 15), with the engine +£1 to +£3 a night and 6 Jan +£30. a-p04-dec-0912 still applies.

**LOWER than the PriceLabs default:**
- **13 EW 24–27 Dec** (220 / 222 / 229 / 237; the engine **raised** them £1–£3 overnight): over the mixed P50 (195–203) on soft nights (N1 Δ STLY −8.0 to −13.3). **The a-eaglewharf-0212 trigger falls tonight:** −5% if unsold at 23:00 London gives about **209 / 211 / 218 / 225 (estimate)**. Hold 28 Dec (69.0%, −0.4 vs STLY).
- **P12 23–27 Dec** (numbers only, handback): 263–290 vs mixed P50 221–234 and over P75 on 24 / 26 / 27 Dec, in the softest submarket (Δ STLY −13.6 to −20.2). The engine raised it +£2 to +£8 overnight.

**Hold:** P11 23 and 25 Dec; 13 EW tonight (184*, N1 not compressed; a-reyhan-2112 keeps −10%); 19 EW 30 Dec £326 min 1; P20 12–14 Mar (C2C, CW compressed, +£34 to +£38 over F); Scott Ellis 29–30 Dec; P20 9–11 Feb Cisco (CW not compressed).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived list prices). Daily percentiles mix bedroom bands; only `summary_table` is bedroom-matched. `market_adr_30` is a booked-P50 proxy. There is no Market Dashboard and no Competitor Listings. Not pulled: P01, P03, P08, 3090701 (shares the P13 compset), P14, P02 / P07 / P09 / P10. P15–P19 are not in PriceLabs.
2. **Event sources:** search-result summaries from official domains, not full page reads. **`www.theo2.co.uk` cannot be fetched from this session (network allowlist)**. Conflicts: Charli XCX 19–20 Feb vs listing entries on 24 Feb and 3–5 Mar; England v Italy 16:40 vs TBC; Arsenal v Brentford, Newcastle and Sabah times; Cisco Live 7 Feb opening; Disney Worlds Collide; Hot Wheels. Arsenal, ExCeL, other O2, Wembley, Carabao Cup and Disney On Ice are NOT CHECKED today (22 Dec checks carried). No attendance figures were used.
3. **Engine causes:** only P04 19–20 Feb and P11 24–25 Dec were pulled with `reason`. "The OBA applies from lead 59" rests on P04 (£202 = £213 × 0.95 yesterday) and is inferred for P11 / P20 20 Feb. NOT CHECKED: P20 21 Jan (+£21) and 4 Jan (+£18), P11 21 Jan (−£21) and 6 Jan (+£18), P04 6 Jan (+£30), P05 29 Dec, Scott Ellis February.
4. **No user logs since 21 Dec 12:06:39Z** (listing, group and account). Whether the 22 Dec 18:38–18:52Z refresh wave was a person or automatic is not in the logs; that is the pricelabs auditor's call.
5. **Thin or notional fortnights:** tonight's comparisons rest on 2 nights (24–25 Dec). The 13 EW 3 Jan F is all booked nights (notional). The 24–25 Dec F is 1 night. Half-term gaps include the weekday vs weekend price shape.
6. **Tonight's sales** (13 EW 23 Dec, P11 23 Dec, 13 EW / 19 EW 22 Dec): not checked here. PriceLabs `ours` = 0 on 23 Dec for 13 EW and P11 at pull time; Smoobu GET is the occupancy section's.
7. **Eagle Wharf / Scott Ellis bookings** are not in Smoobu `reservations.csv`; availability comes from PriceLabs only.
8. **Confirm-or-revert (to Corentin), not market findings:** Reyhan's P04 February −5% (a-reyhan-2012) now also covers the compressed 20 Feb; the 13 EW 24–27 Dec trigger falls tonight (a-eaglewharf-0212).
