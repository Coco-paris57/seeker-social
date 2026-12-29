# Market & demand calendar: run D = 2026-12-25 (window 26 Dec 2026 – 25 Mar 2027)

## Sources and method
- **Policy read first.** Nothing `data/policy.json` settles is raised here: the P02/P03/P06/P07 blocks, the P14 setup, P13 as one flat, the 15% / 20% stay discounts, the Visibility Booster, and the Booking.com markup and rate plans. For P06, P12 and the handbacks I give **numbers only**.
- **PriceLabs: 17 read-only calls, about 06:58–07:20Z, one per message.**
  - Ten `get_listing_neighborhood_market` calls: 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (SEG), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), **3593001 (19 EW, pulled directly today: its payload is identical to 13 EW's)**, 2699998 (P12) and 3288517 (P06).
    - Every call returned HTTP 200, source Nearby Listings (airbnb), 350 listings, stays 25 Dec 2026 – 19 Dec 2027, with bedroom-matched bands.
    - **The tool gave what was needed, so nothing was carried from 24 Dec.**
  - Three `get_user_logs` calls (listing, group and account, 24–25 Dec).
  - Four `get_listing_prices` calls for 24 Feb – 25 Mar, on P20, P13 3064856, P04 and 13 EW. These are our own prices after the end of `prices.csv` (23 Feb) and are marked ^.
- **`data/snapshots/2026-12-25/market.csv`:** 10 rows, same columns and method as 24 Dec, source on every row.
  - p25–p90 = Summary Table Base Price, bedroom band.
  - occ = `pl_kpis` 25 Dec `market_occupancy_next_30/60`.
  - adr = mean daily Median Booked Price, 25 Dec – 23 Jan.
- **Like-for-like with 24 Dec.** Both days are bedroom-matched, so the daily day-over-day pickup is measurable today (it was not yesterday).
- **Fortnight test, unchanged.** F = mean `pricelabs_price` (`prices.csv` 25 Dec, plus ^) over the nights within ±7 days. It excludes the event block and 26 Dec – 2 Jan (unless the event is inside that period). Booked nights count at their notional price.
  - A night is "compressed" when the bedroom-matched market occupancy is at least +1.0 point over the fortnight mean.
  - Scripts and output: `/tmp/claude-0/s/091863761857/scratchpad/market25/` (`ev.py` → `ev_out.txt`).
- **Tonight (25 Dec):** `prices.csv` starts 26 Dec, so our tonight prices and sales are NOT CHECKED here. The market tonight is soft everywhere:
  - Camden 71.2% (−8.8 vs STLY), N1 52.6% (−16.8), Mile End 50.0% (−10.4), Marylebone 66.7% (−9.7), Canary Wharf 56.8% (−17.0).

## 1. Submarket table
Market occ = `market.csv` `market_occ_30/60` (`pl_kpis` market_occupancy_next_30/60). Prices = `market.csv` p25 / **p50** / p75 / p90 (bedroom band, n). Our occ = `pl_kpis` 25 Dec `occupancy_next_30/60`. Brackets = 24 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 (own pull, identical) | 1 | 38 / 28% (39 / 29) | 143 / **173** / 209 / 246 (187) | 173 | 13 EW 80 / 67%; 19 EW 97 / 97% |
| Camden | P11 | 2 | 34 / 27% (35 / 27) | 230 / **287** / 327 / 356 (171) | 289 | 27 / 23% |
| Shepherd's Bush | P13 | 2 | 32 / 23% (32 / 23) | 180 / **211** / 259 / 356 (116) | 216 | 33 / 17% |
| St John's Wood | P05 | 4 | 39 / 29% (40 / 30) | 441 / **563** / 693 / 969 (93) | 568 (P90 1,203) | 63 / 47% |
| NW8 | SEG 3588993 | 3 | 35 / 25% (36 / 25) | 310 / **389** / 479 / 683 (146) | 390 | 83 / 43% |
| Barking | P04 | 2 | 21 / 14% (21 / 14) | 143 / **174** / 217 / 273 (92) | 174 | 37 / 18% |
| Canary Wharf | P20 | 2 | 28 / 19% (28 / 19) | 207 / **251** / 319 / 409 (151) | 252 | 60 / 42% |
| Mile End (handback; numbers only) | P12 | 2 | 34 / 24% (34 / 24) | 161 / **205** / 240 / 300 (126) | 206 | 30 / 15% |
| Marylebone (block; numbers only) | P06 | 2 | 38 / 29% (38 / 29) | 328 / **421** / 529 / 669 (218) | 422 | 27 / 50% |
| Bayswater (block) | P03 | – | 43 / 33% (`pl_kpis` channex row) | not pulled | – | 100%* |
| Islington (handback; Emirates) | P08 | – | 40 / 30% (`pl_kpis` only) | not pulled | – | 100%* |
| Canary Wharf (handback) | P01 | – | 28 / 19% (`pl_kpis` only) | not pulled | – | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 28 / 23% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 35/27, 26/18, 29/20, 27/17 | no row | – | 100%* |

\* = handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs, so there is no market data for them.

### Demand by period (bedroom-matched, 25 Dec pull), with day-over-day pickup vs 24 Dec
Each cell shows mean market occupancy (Δ STLY), mean P50, and [pickup in points, P50 change].

| Submarket (ref) | 26 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–25 Mar |
|---|---|---|---|---|
| N1 1-BR (EW) | 65.1% (−8.3), £191 [−0.5, +0.4] | 32.8% (−1.4), £152 [−0.5] | 18.4% (**−11.3**), £155 [+0.2] | 15.7% (−2.2), £166 [−0.7] |
| Camden 2-BR (P11) | 79.0% (−0.8), £355 [**+1.7**, −2.1] | 26.2% (+0.3), £213 [+1.0] | 16.3% (+4.6), £238 [+0.3] | 11.1% (+8.3), £256 [+0.9] |
| Shepherd's Bush 2-BR (P13) | 72.3% (+1.7), £274 [+0.4, −4.4] | 19.1% (+4.9), £183 [+0.2] | 11.6% (+3.0), £183 [+0.1] | 7.3% (+5.4), £198 [0.0] |
| St John's Wood 4-BR (P05) | 79.9% (−0.4), £759 [+1.0] | 29.3% (+3.6), £394 [+0.7, −6.9] | 22.1% (**+8.2**), £452 [0.0] | 20.0% (+10.4), £514 [0.0, −15.8] |
| NW8 3-BR (SEG) | 70.8% (−0.2), £502 [+0.5] | 27.6% (+3.1), £301 [+0.1] | 18.2% (+1.9), £299 [−0.6] | 16.6% (+7.7), £355 [−0.3] |
| Barking 2-BR (P04) | 50.3% (−5.5), £186 [+1.1] | 10.7% (−3.2), £160 [+0.2] | 9.5% (+0.8), £164 [+0.3] | 6.1% (+1.8), £168 [−0.1] |
| Canary Wharf 2-BR (P20) | 67.6% (−4.8), £277 [**+3.1**] | 17.5% (+0.9), £206 [**+2.0**] | 7.3% (−2.2), £215 [0.0] | 7.3% (−2.4), £237 [0.0] |
| Mile End 2-BR (P12) | 56.6% (−13.2), £235 [+0.4] | 17.9% (−8.4), £176 [+0.5] | 12.3% (0.0), £181 [−0.2] | 10.1% (+3.3), £203 [−0.1] |
| Marylebone 2-BR (P06) | 73.8% (−2.2), £507 [+1.5] | 27.4% (+3.9), £309 [+0.6] | 18.2% (+5.2), £330 [+0.1] | 14.1% (+5.4), £370 [−0.3] |

**Read:**
- **New Year is still filling.** In one day the market picked up +1.6 points on 31 Dec and 1 Jan in Canary Wharf, +1.7 / +1.1 in NW8 and +1.2 / +1.1 in Camden. NW8 3-BR is **+4.7 / +5.3 / +4.1 vs STLY on 31 Dec – 2 Jan**.
- **January (the lull)** is 11–33% in absolute terms. Against STLY it is up in Shepherd's Bush, St John's Wood, NW8 and Marylebone, and down in Mile End (−8.4) and Barking (−3.2).
- **February:** St John's Wood (+8.2), Marylebone (+5.2) and Camden (+4.6) are strong. N1 is weak (−11.3).
- **Barking 18–20 Feb** (half term + Charli XCX): **30.0 / 30.0 / 28.7% (+23.3 / +23.0 / +21.4)**, picking up a further +1.3 / +1.3 / +1.2 today.
- **Prices:** P50 is flat to down £0–£7 day-over-day. One exception: St John's Wood March P50 is down £15.8.

## 2. What changed since 24 Dec: user edits, engine, market
**User logs since 24 Dec 07:00Z: 12 listing-level entries, all by Reyhan's login, 24 Dec 14:57:30–15:01:59Z, from one IP address. There are 0 group and 0 account entries, and 0 entries on 25 Dec.**
- These saves sit behind the 24 Dec 14:58–15:05Z push wave. Each push followed a save 16–66 s earlier: P12 14:58:03, P11 14:58:33, P06 14:59:18, SEG 15:00:53, Mile End Vrbo 15:01:26, 13 EW 15:02:17, Camden Vrbo 15:05:51.
- **The 24 Dec 07:16–07:26Z wave and the 25 Dec 00:11Z / 05:53Z pushes have no save behind them at any level.** That is the pricelabs auditor's item.
- Reads leave no log entries. PriceLabs login question for Corentin: see the run summary (not recorded in the repo).).

| Listing | Save (24 Dec, Z) | `prices.csv` 24 → 25 Dec | Market on those nights | Market read |
|---|---|---|---|---|
| **SEG** | 29 Dec −5% → **−8% min 4** (15:00:19); 30 Dec −5% → **−8% min 3** (15:00:26) | 29 Dec 608 → **580**; 30 Dec 599 → **527**; 31 Dec 579 → 592 (engine; no save); 1 / 2 Jan 525 / 510 → 526 / 513. **NYE run £2,821 → £2,738** (24 Dec morning £3,043) | NW8 3-BR 76.5 / 72.5 / **73.2 / 66.1 / 52.0%**, Δ STLY **+0.4** / −4.0 / **+4.7 / +5.3 / +4.1**. P75 631 / 632 / 607 / 559 / 516 | 29 Dec is against the market (compressed, at STLY); 30 Dec is with it. 31 Dec – 2 Jan are still under-priced vs the market (§4) |
| P11 + Vrbo copy | 24–25 Dec **−2% min 2** (14:58:04); **3–7 Jan −8% min 2** (14:58:16) | 3–7 Jan 153 / 148 / 152 / 153 / 162 → **149 / 143 / 150 / 148 / 157** | Camden 2-BR 3–7 Jan 32.9 / 28.8 / 28.3 / 23.9 / 28.1%, **−3.8 / −8.3 / −3.9 / −12.5 / −8.3 vs STLY**; P25 164–180 | **With the market on 4–7 Jan.** 3 Jan (darts final) is compressed but still below STLY: £3.7 under F (§3) |
| P12 + Vrbo copy (numbers only) | 24–25 Dec **−20% min 3** (14:57:30); **2–9 Jan −10%** (14:57:41) | 6 / 7 / 9 Jan 211 / 210 / 190 → 196 / 198 / 181 (2–5 Jan booked) | Mile End 2-BR 5–9 Jan −2.5 to −12.9 vs STLY | Soft. A fact for a-p12-handback-0412: the flat is still being priced for sale |
| P06 (numbers only) | 24–25 Dec **−18% min 2** (14:58:54) | 26 Dec 384 → 304 (no save covers 26 Dec) | Marylebone 25 / 26 Dec 66.7 / 70.7%, −9.7 / −16.1 | Soft nights |
| 13 EW | 24–26 Dec −8% → **−12% min 3** (15:01:59) | 26 Dec 211 → 215; **27 / 28 Dec 227 / 279 → 242 / 296 with no save** (cause NOT CHECKED) | N1 1-BR 26–28 Dec 54.2 / 58.6 / 69.7%, **−24.1 / −18.3 / −3.3 vs STLY**; P75 221 / 222 / 249 | 24–26 Dec is with the market. 27–28 Dec now sit **£20 / £47 over P75** |

**P06 calendar change (numbers only, for a-p06-reopen-0912).** PriceLabs now shows 4–30 Jan as available (on 24 Dec all 27 nights were unavailable) and prices them.
- The 27 nights went from £7,738 to **£5,642 (−£2,096)**. 12 nights sit at the £200 minimum.
- Smoobu stored rates match, so these are live (last push 24 Dec 14:59:18Z).
- Marylebone 2-BR January: P25 about £238–£251, +3.9 vs STLY. So the open nights are under P25. Whether these nights should be on sale at all is the a-p06-reopen-0912 decision.

**Engine moves with no user log (open nights, 24 → 25 Dec):**
- **SEG −£375 on 35 nights.** 24 Jan – 22 Feb is −£8 to −£11 a night (cause NOT CHECKED; t-pl-1819dec-0412 expected Booking Recency to start about 25 Dec, inference).
- 3064856 −£101 on 25 nights (3–7 Jan −£10 to −£11).
- P12 −£117; 3090701 −£45; P11 −£41; P20 −£13.
- Up: P04 +£31, 19 EW +£49 (30 Dec 316 → 327), 13 EW +£34.
- **Lead-29 step is now 23 Jan:** P20 +£26, P05 +£42, P11 −£23, P13 −£11, SEG (booked).
- **Lead-14 step is now 8 Jan:** P04 +£22, 3090701 +£29, P11 +£9, P05 −£21.
- 22 Feb drops on every listing (for example P13 215 → 182) are the last-day edge of the 24 Dec file, not a change.

## 3. Demand calendar, next 90 days (26 Dec – 25 Mar)
**Re-checked 25 Dec 2026, about 07:20–07:35Z.** Direct fetches of pdc.tv, london.gov.uk and sixnationsrugby.com failed (hosts outside the network allowlist). So every row rests on WebSearch summaries restricted to the official domain named. These are not full page reads.
- **No source states an attendance figure, so none is used.** WST states the Masters venue capacity ("over 2,600"); that is a capacity, not attendance.
- VENUES (`build/properties.py`): O2 → P01/P09/P07/P04; ExCeL → P01/P04/P07/P15; Alexandra Palace → P08/P11; Twickenham → P18/P10/P13/P16; Wembley → P10/P13/P02; Emirates → P08.
- **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates / Alexandra Palace.
- Columns: Mkt = market on the night (Δ STLY) vs the fortnight mean; Ours vs F = our price vs F (O = open, b = booked); C = compressed.

| Dates | Event, venue | Source; status 25 Dec | Units | Mkt / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| Sat 26 Dec | Boxing Day | calendar | 13 EW, P12, P06 open | **soft**: N1 54.2 (−24.1), Mile End 54.3 (−13.6), Marylebone 70.7 (−16.1) | 13 EW 215 vs 292.7; P12 276 vs 302.4 | under F on a soft night: correct |
| Sun 27 – Wed 30 Dec | Darts R3–R4, Alexandra Palace; Disney On Ice, O2 (24 Dec – 3 Jan) | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [PDC session times](https://www.pdc.tv/wcfaq/session-times); [O2 events](https://www.theo2.co.uk/events): **verified** (search summary) | 13 EW 27–28; SEG 29–30; 19 EW 30 | **compression**: N1 58.6–71.6 vs 48.7; NW8 68.9–76.5 vs 50.4 | 13 EW 242 / 296 vs 237.4; SEG 580 / 527 vs 471.2; 19 EW 327 vs 265.5 | yes (all over F) |
| **Thu 31 Dec** | **NYE fireworks**, 20:00 – 00:30, Ticketmaster only | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026): **verified** | SEG (rest booked) | **NW8 73.2 vs 54.4 (+4.7): compression**, +1.7 pickup today | **SEG 592 vs 486.5** | **yes (+£105.5; yday +£84.4)** |
| Fri 1 – Sat 2 Jan | Darts QF Fri 1 (12:30 / 19:00), SF Sat 2 (19:30); Arsenal v Ipswich Sat 2 Jan 15:00 | PDC / Ally Pally; [Arsenal January](https://www.arsenal.com/news/Premier-league-matches-in-january-confirmed-aeXLo3r79Ycr): **verified** | SEG | NW8 66.1 (+5.3, C) / 52.0 (+4.1) vs 52.3 | 526 / 513 vs 468.0 | yes (+£58.0 / +£45.0), but at −8% against the market |
| **Sun 3 Jan** | **Darts final 20:00**; Disney On Ice last day; last day of school holidays | PDC / Ally Pally; borough term pages: **verified** | P11, P20, 13 EW, P13 open | all compressed: Camden 32.9 vs 26.9 (−3.8); CW 33.3 vs 19.5 (**+8.0**); N1 41.0 vs 35.3; SB 28.4 vs 22.2 (−13.6) | **P11 149 vs 152.7**; P20 231 vs 208.0; 13 EW 204 vs 203.0; P13 167 / 195 vs 160.0 / 179.7 | P20, P13, 13 EW yes; **P11 no (−£3.7, after Reyhan's −8%)** |
| Tue 5 Jan | Arsenal v Brentford (19:30 help desk / festive page vs 19:15 January list) | Arsenal: verified, **time conflict** | 13 / 19 EW booked | N1 35.9 vs 36.1: none | – | – |
| **Sun 10 – Sun 17 Jan** | **NEW: Masters snooker, Alexandra Palace** (Wilson v O'Sullivan Wed 13 Jan 19:00) | [WST Masters 2027](https://www.wst.tv/tickets/masters-tickets-2027/), [Ally Pally event page](https://www.alexandrapalace.com/whats-on/johnstones-paint-masters-snooker-2027/): **verified** (an Ally Pally "What's On" listing shows 23 Jan, stale) | P11 (VENUES); EW booked | Camden C on 12 / 15 / 16 Jan (30.3 / 30.4 / 32.6 vs 26.9; +2.5 / +3.9 / +3.2 vs STLY) | **P11 151 vs 160.6 on 12 Jan**; 15 / 16 Jan 173 / 175 | **12 Jan no (−£9.6)**; 15–16 Jan yes |
| Tue 12 – Thu 14 Jan | EAG360, ExCeL | [ExCeL what's on](https://www.excel.london/whats-on): verified (listing cached ~177 days) | P04 | Barking 13 / 14 Jan 12.0 / **19.0 (+7.7)** vs 10.4 | P04 122 / 125 vs 127.3 | **no (−£5.3 / −£2.3)** |
| Fri 15 / Sat 16 Jan | Anirudh (15), aespa (16), O2 | [O2 Anirudh](https://www.theo2.co.uk/events/detail/anirudh-2027), [O2 aespa](https://www.theo2.co.uk/events/detail/aespa-2027): verified | P04; P20 16 Jan | Barking 20.2 / 14.6 vs 11.6 / 12.6; CW 16 Jan 19.4 (+6.0) | P04 126 / 126 vs 124.1 / 123.6; P20 239 vs 225.8 | yes (P20 16 Jan at −8%: §4) |
| Sat 23 – Sun 24 Jan | MegaCon Live, ExCeL; Five Finger Death Punch, O2 Sat 23; Arsenal v Newcastle Sat 23 17:30 | ExCeL; O2; Arsenal January: verified | P04; P20 | 23 Jan C (Barking 13.4 vs 9.2; CW 16.5 vs 14.2); 24 Jan soft | P04 130 / 133 vs 129.2; P20 249 / 195 vs 222.0 | yes on 23 Jan (lead-29 step) |
| Wed 27 – Thu 28 Jan | Festival of Genomics, ExCeL; Arsenal v Sabah (UCL) Wed 27 20:00; Two Door Cinema Club, O2 Thu 28 | ExCeL; [Arsenal v Sabah ticket info](https://www.arsenal.com/ticket-information/ticket-information-arsenal-v-sabah-ab7a21A928mj); [O2 Two Door](https://www.theo2.co.uk/events/detail/two-door-cinema-club-2027): verified | P20 (proximity); P04 | CW 12.8 / 13.6 vs 11.6 (C; +2.6 / +0.4); Barking soft (3.6) | **P20 207 / 217 vs 217.7** | **P20 no (−£10.7 / −£0.7)**: inside Reyhan's 15–27 Jan −8% |
| Fri 29 – Sat 30 Jan | BLOK3, O2 29; Jack Whitehall, O2 **30 or 31 Jan (conflict today)** | [O2 BLOK3](https://www.theo2.co.uk/events/detail/blok3-2027): verified; Whitehall date conflict | P20 | CW 12.1 / 12.9 vs 10.5 (C) | P20 233 / 234 vs 214.1 | yes |
| Sat 6 – Sun 7 Feb | Lunar New Year (parade Sun 7 Feb per VisitLondon) | VisitLondon listing only; london.gov.uk has an undated "Festival of Spring" page: **UNVERIFIED** | – | – | – | not tested |
| Sun 7 Feb | Arsenal v Liverpool, Sun 16:30 | [Arsenal February](https://www.arsenal.com/news/february-premier-league-fixtures-confirmed-alevp6m1ypfl): verified | EW booked | N1 19.7 vs 20.0: none | – | – |
| Mon 8 – Fri 12 Feb | Cisco Live, ExCeL (exclusive use of the venue) | [ExCeL Cisco Live](https://www.excel.london/visitor/news/cisco-live-returns-to-excel-london): **verified 8–12 Feb** | P20; P04 | CW 8 Feb only C (9.3 vs 7.6); Barking 8–10 / 12 Feb C (10.8–14.5 vs 8.8) | P20 238 / 218 / 216 / 216 / 238 vs 222.2; P04 147 / 146 / 145 / 143 / 155 vs 146.1 | P20 neutral; **P04 9–10 Feb no by £0.1 / £1.1** |
| Sat 13 Feb | Valentine's eve | calendar | all open | SJW **28.4 (+17.3)**; Camden 21.3; NW8 22.0 vs F; Barking 8.4 soft | over F on 8 of 8 open | yes |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium (Twickenham)**; Valentine's Day | [Six Nations England fixtures](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues): **verified** (England Rugby ticketing lists kick-off TBC) | P13 (VENUES); all open | **SB 14.9 vs 10.9 (C)**; SJW 25.6 vs 23.6 (**+11.7**); N1 22.4 vs 19.1 (−12.7) | **P13 182 vs 182.1; 3090701 175 vs 175.2**; **P05 394 vs 402.9**; 13 EW 213 vs 218.1 | **P13 no again (−£0.1 / −£0.2)**; **P05 no (−£8.9)**; 13 EW no, but N1 −12.7 |
| **Mon 15 – Fri 19 Feb** | February half term (Camden, LBBD, Tower Hamlets, Westminster / RBKC: Mon 15 – Fri 19) | [Camden](https://www.camden.gov.uk/term-dates), [LBBD](https://www.lbbd.gov.uk/schools-and-learning/schools-borough/school-term-dates-and-planned-closures), [Tower Hamlets](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx), [Westminster bi-borough](https://www.westminster.gov.uk/media/document/bi-borough-determined-term-and-holiday-dates-2026-27): **verified** | all open | **Barking Thu–Fri 30.0 / 30.0 (+23.3 / +23.0)** vs 10.2; SB Mon–Tue 17.2 / 14.0 vs 10.3; SJW 22.0–24.4 vs 20.5; Camden Thu–Fri 18.3 / 21.3 vs 16.4 | see §4 | mostly no on the compressed nights (§4) |
| **Fri 19 – Sat 20 Feb** | **Charli XCX, O2**, doors 18:30 | [O2 Charli XCX](https://www.theo2.co.uk/events/detail/charli-xcx-2027): **verified 19–20 Feb** (one O2 listing shows 5 Feb; event page and venue listings agree on 19–20) | P04; P20 | **Barking 30.0 / 28.7 (+23.0 / +21.4) vs 9.4**; CW 9.9 / 11.4 vs 7.0 | P04 171 / 171 vs 157.0; P20 237 / 232 vs 230.2 | yes, **but P04 is still under the 2-BR P50 (182 / 175)** |
| Sat 20 Feb | England v Italy 16:40, Allianz Stadium; Arsenal v Fulham 12:30 (20:00 if UCL away the Wednesday before) | Six Nations: verified (a round guide summary line says Sun 21; its body and the schedule say Sat 20); Arsenal February: verified | P13; 13 EW | **SB 12.9 vs 10.9 (C, +0.4)**; N1 17.8 vs 18.1 | **3064856 188 vs 196.4**; 3090701 181 vs 180.6; 13 EW 225 vs 217.9 | **3064856 no (−£8.4)** |
| Fri 26 – Sun 28 Feb | Motorsport Expo / London International Motor Show / Car Culture UK, ExCeL (26–28); 100% Optical (27 Feb – 1 Mar) | [ExCeL motoring launches](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027): verified | P04; P20 | Barking 10.0 / 10.0 vs 8.8 (C); CW 27 Feb 9.0 vs 6.8 | P04 176^ / 179^ vs 171.4; P20 259^ vs 240.9 | yes |
| Wed 3 Mar | Arsenal v Crystal Palace (fixture list: midweek default 20:00, **time provisional**) | [Arsenal 2026/27 fixture list](https://www.arsenal.com/news/arsenals-202627-premier-league-fixture-list-aONqx5R7tK9m): date verified | 13 EW | N1 13.1 vs 14.9 (−7.1): none | 221^ vs 221.8 | no market lift |
| Wed 3 – Thu 4 Mar | Event Production Show / International Confex / The PA Show, ExCeL | [ExCeL EPS](https://www.excel.london/whats-on/event-production-show): verified | P20; P04 | soft (CW 6.0 / 6.8 vs 6.5) | P20 250^ / 257^ vs 251.9 | neutral |
| Wed 10 – Thu 11 Mar | Tech Show London (Big Data & AI World, Cloud & Cyber Security, DevOps Live, Data Centre World), ExCeL | ExCeL what's on: verified | P04; P20 | Barking 6.3 / 8.9 vs 5.3 (C); CW soft | **P04 181^ / 186^ vs 183.6** | **P04 10 Mar no (−£2.6)**; 11 Mar yes |
| **Fri 12 – Sun 14 Mar** | **C2C: Country to Country, O2**; **England v Scotland Sat 13 Mar 16:40, Allianz Stadium** | [O2 C2C](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027); Six Nations: **verified** | P20; P04; P13 | **CW 14.1 / 14.7 / 13.7 vs 6.2 (C)**; SB 7.7 / 8.8 / 7.7 vs 6.0 (+3.8 / +4.4 / +3.8); Barking 7.7–7.8 vs 5.9 | P20 297^ / 296^ / 291^ vs 259.4; **P13 236^ / 237^ / 225^ vs 230.1**; P04 188^ / 189^ / 189^ vs 185.1 | P20, P04 yes; **P13 14 Mar no (−£5.1)** |
| Tue 16 – Thu 18 Mar | London Book Fair, ExCeL | [ExCeL LBF](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel): verified | P20; P04 | soft (CW 4.5–6.7 vs 8.0) | P20 244^–262^ vs 273.7 | market soft |
| Sat 20 Mar | Arsenal v Sunderland (Saturday default 15:00, **provisional**) | Arsenal fixture list: date verified | 13 EW | N1 20.3 vs 16.8 (C, +1.6) | **13 EW 258^ vs 237.2** | yes |
| Sun 21 Mar | Carabao Cup final, Wembley (kick-off TBC) | [EFL key dates](https://www.efl.com/competitions/key-dates/), [Wembley](https://www.wembleystadium.com/events/2027/The-Carabao-Cup-Final-2027): **verified** (semi-finals: Man City v Everton, Liverpool v Palace) | P13 | SB 4.5 vs 8.5: soft | P13 228^ vs 231.9 | market soft |
| **Thu 25 Mar** | **NEW: last day of spring term** (Easter holidays from Fri 26 Mar in Camden, Westminster and LBBD; Tower Hamlets from Mon 29 Mar) | borough term pages: **verified** | P20; P13; 13 EW; P04 | C: CW 10.8 (+3.9), SB 12.4 (+10.3), N1 18.3 (+2.1) | P20 305^ vs 272.9; P13 258^ vs 231.9; 13 EW 265^ vs 237.9 | yes |

**Changes vs 24 Dec (events):**
- **Kept (24 Dec corrections):** Cisco Live 8–12 Feb; Arsenal v Liverpool Sun 7 Feb 16:30; Arsenal v Fulham 12:30 or 20:00. Source Fashion, Strictly Live (O2), UFC 20 Mar (O2), England women v France (Wembley), Hot Wheels, Disney Worlds Collide and Kasabian stay out as UNVERIFIED.
- **New:**
  - The Masters snooker (Ally Pally) 10–17 Jan.
  - The 25 Mar end of term.
  - Arsenal v Sabah confirmed Wed 27 Jan 20:00 (ticket page); Arsenal's other January UCL game (Real Betis) is away.
  - Arsenal's 3 and 20 Mar home nights are now tested (13 EW March prices pulled).
- **Changed:**
  - Jack Whitehall is now 30 **or 31** Jan (conflict).
  - Charli XCX 19–20 Feb is now consistent on the event page (a stray 5 Feb listing).
  - The Disney On Ice 9–10 Jan conflict did not appear today (24 Dec – 3 Jan only).
  - England v France ticketing still says kick-off TBC.
- **Still UNVERIFIED:** Lunar New Year (tourism listing only); UEFA Champions League knockout dates.

## 4. Missed compression, and where our price should differ from the PriceLabs default

**Missed compression (verified event, night compressed by at least +1.0, open, our price at or below F): £64.0 over 15 unit-nights.** Yesterday it was £49.1 over 11. It is like-for-like on method, but the window and event list changed (Masters and the Genomics / Sabah lines are new).

| Ref | Night | Event | Ours vs F | Gap £ | Market night vs F (Δ STLY) | Change vs 24 Dec |
|---|---|---|---|---|---|---|
| P20 | Wed 27 Jan | Genomics ExCeL / Sabah (proximity) | 207 vs 217.7 | **10.7** | CW 12.8 vs 11.6 (+2.6) | new line; inside Reyhan's −8% |
| P11 | Tue 12 Jan | Masters snooker | 151 vs 160.6 | **9.6** | Camden 30.3 vs 26.9 (+2.5) | new event |
| **P05** | **Sun 14 Feb** | England v France / Valentine's | 394 vs 402.9 | **8.9** | SJW 25.6 vs 23.6 (**+11.7**) | was 8.6 |
| **P13 3064856** | **Sat 20 Feb** | England v Italy | 188 vs 196.4 | **8.4** | SB 12.9 vs 10.9 (+0.4) | was 9.6 |
| P04 | Wed 13 Jan | EAG360 | 122 vs 127.3 | 5.3 | Barking 12.0 vs 10.4 (−3.9) | was 2.9 |
| 13 EW | Sun 14 Feb | England v France / Valentine's | 213 vs 218.1 | 5.1 | N1 22.4 vs 19.1 (**−12.7**) | unchanged; N1 below STLY, no raise |
| P13 3064856 | Sun 14 Mar | Day after England v Scotland; C2C | 225^ vs 230.1 | 5.1 | SB 7.7 vs 6.0 (+3.8) | was 5.7 |
| P11 | Sun 3 Jan | Darts final | 149 vs 152.7 | 3.7 | Camden 32.9 vs 26.9 (−3.8) | was 0.9; Reyhan's 3–7 Jan −8% |
| P04 | Wed 10 Mar | Tech Show London | 181^ vs 183.6 | 2.6 | Barking 6.3 vs 5.3 (+4.1) | new (^ prices) |
| P04 | Thu 14 Jan | EAG360 | 125 vs 127.3 | 2.3 | Barking 19.0 vs 10.4 (**+7.7**) | was 0.9 |
| P04 | Wed 10 Feb | Cisco Live | 145 vs 146.1 | 1.1 | Barking 11.0 vs 8.8 (+3.8) | was 1.5 |
| P20 | Thu 28 Jan | Genomics / Two Door (proximity) | 217 vs 217.7 | 0.7 | CW 13.6 vs 11.6 (+0.4) | new |
| P13 / 3090701 | Sun 14 Feb | England v France | 182 / 175 vs 182.1 / 175.2 | 0.1 / 0.2 | SB 14.9 vs 10.9 (+0.9) | back (cleared yesterday by £0.9) |
| P04 | Tue 9 Feb | Cisco Live | 146 vs 146.1 | 0.1 | Barking 10.8 vs 8.8 (+6.4) | was 0.5 |

**Cleared since 24 Dec:**
- 13 EW 3 Jan (now 204 vs F 203.0).
- P04 11 Feb (the night is no longer compressed).

**Calendar nights (half term), same test: £102.4 over 12 unit-nights** (yesterday £141.1 over 16). The largest gaps:
- P05: 15 / 16 / 17 / 18 Feb, £17.8 / £13.8 / £11.8 / £3.8 (SJW +5.7 / +2.2 / +1.6 / +0.1 vs STLY).
- SEG: 18 Feb, £15.4 (NW8 −9.2: excluded).
- P13: 15 / 16 / 19 Feb, £10.0 / £9.0 / £5.0; 3090701: 15 / 16 Feb, £3.2 / £2.2.
- 13 EW: 15 Feb, £6.4 (N1 −12.6: excluded).
- P04: 17 Feb, £4.0.

Part of each gap is the weekday vs weekend shape inside F.

### HIGHER than the PriceLabs default (list deltas are estimates: ÷ current DSO × proposed, assuming the uncustomized price holds)
1. **SEG 31 Dec – 1 Jan: revise t-scott-ellis-2011 for today's prices. It goes to Corentin as confirm or revert (a-reyhan-2312).**
   - The engine lifted 31 Dec to 592, so yesterday's "+5% ≈ 608" would now be about **£622, over P75 (607)**. SEG has 0 reviews, so I cap at P75.
   - New call:
     - **31 Dec: add +2% (≈ £604)**. NW8 73.2%, +4.7 vs STLY.
     - **1 Jan: −8% → −3% (≈ £555; P75 559)**. NW8 +5.3.
     - **2 Jan: hold −8% (£513; P75 516)**.
     - **29–30 Dec: hold Reyhan's −8%**. NW8 +0.4 / −4.0. The arrival is in 4 days, and the market gives no case to undo 30 Dec. 29 Dec is compressed but only at STLY: Corentin's call.
   - About **+£41 list (estimate)**. The run would be about £2,779, against £2,738 now and £3,043 on the morning of 24 Dec.
2. **P04 18–20 Feb (half term + Charli XCX): unchanged call, stronger evidence.**
   - Barking 2-BR is **30.0 / 30.0 / 28.7% (+23.3 / +23.0 / +21.4 vs STLY)**, up a further +1.2 to +1.3 today.
   - P04 is at 169 / 171 / 171, **under the 2-BR P50 (180 / 182 / 175)**, under Reyhan's February −5%.
   - Proposal: −5% → +5%, **≈ 187 / 189 / 189 (+£54)**, still under P75 (224 / 218 / 214). This sits in a-reyhan-2012 (confirm or revert).
3. **P20: Reyhan's −10% / −8% are still against the market.**
   - **3–6 Jan** (CW **+8.0 / +4.6 / +4.5 / +2.9 vs STLY**, 3 Jan compressed, +1.2 pickup today): −10% → 0%. **231 / 225 / 202 / 201 → ≈ 257 / 250 / 224 / 223 (+£95)**.
   - **16–17 Jan** (+6.0 / +4.2): −8% → 0%. 239 / 219 → ≈ 260 / 238 (**+£40**).
   - **27 Jan** (Genomics / Sabah, +2.6): −8% → 0%. 207 → ≈ 225 (**+£18**).
   - 7 Jan (−2.7) and 18–26 Jan: the market gives no case either way, so the comp call decides. Inside a-p20-dec-0212 / a-reyhan-1912.
4. **P05 14–18 Feb.**
   - SJW 4-BR is 25.6 / 22.9 / 23.8 / 23.8 / 24.4% (+11.7 / +5.7 / +2.2 / +1.6 / +0.1 vs STLY). P05 is at 394 / 389 / 393 / 395 / 403, which is **11–16% under the 4-BR P50 (444–465)**.
   - t-p05-valentine-2211 (13–16 Feb −2% → +10%) is supported.
   - t-feb-compression-2312's P05 part (17–18 Feb −2% → +3%) is unchanged: **395 / 403 → ≈ 415 / 424 (+£41)**.
5. **P13 15–16 Feb and 20 Feb (t-feb-compression-2312, unchanged in shape).**
   - SB is 17.2 / 14.0 vs 10.3 on 15–16 Feb, and 12.9 vs 10.9 on 20 Feb.
   - 15–16 Feb +5% on both twins: 183 / 184 → ≈ 192 / 193 and 176 / 177 → ≈ 185 / 186 (**+£36**).
   - **3064856 20 Feb +5%: 188 → ≈ 197 (+£9)**, about the 2-BR P50 (188.4) plus £9. Hold 3090701 on 20 Feb (181 vs F 180.6).
6. **Small, optional, no separate DSO:**
   - **P11 12 Jan** (Masters, £9.6): a-discount-cut records comp-central's fix-listing hold on P11 January stays. The market case is real but small (+2.5 vs STLY), so it is noted, not proposed.
   - **P11 3 Jan**: recognise Reyhan's −8% (Camden 3–7 Jan is below STLY on every night).
   - **P13 3064856 14 Mar** 225^ → ≈ 231 (+£6).
   - **P04 13–14 Jan, 9–10 Feb, 10 Mar** (£0.1–£5.3 a night) are inside a-p04-dec-0912 / a-reyhan-2012.

### LOWER than the PriceLabs default / recognise
- **Recognise Reyhan's 24 Dec saves on soft nights:**
  - 13 EW 24–26 Dec −12% (N1 −16.8 / −24.1 vs STLY).
  - P11 3–7 Jan −8% (Camden −3.8 to −12.5).
  - P12 24–25 Dec −20% and 2–9 Jan −10% (Mile End −2.5 to −12.9; numbers only, for a-p12-handback-0412).
  - P06 24–25 Dec −18% (numbers only).
- **13 EW 27–28 Dec: withdraw yesterday's optional 28 Dec −2% → 0%.** The engine moved them to 242 / 296 with no save, **£20 / £47 over P75** (222 / 249), while N1 is −18.3 / −3.3 vs STLY. The darts compress the nights, so the market data alone does not justify a cut. It is flagged for a-eaglewharf-0212 (cause of the +£15 / +£17 NOT CHECKED).
- **P06 4–30 Jan (numbers only):** priced at £5,642, 12 nights at the £200 floor, under the Marylebone 2-BR P25 (£238–£251) in a month that is +3.9 vs STLY. A fact for a-p06-reopen-0912, not a proposal.

**Hold:**
- P20 12–14 Mar (C2C; 291–297 vs F 259.4).
- P20 8–12 Feb (Cisco; CW compressed on 8 Feb only).
- 19 EW 30 Dec £327 (N1 71.6%, priced).
- P13 12–13 Mar.
- P04 C2C.
- 13 EW 20 Mar (258 vs F 237.2).

**Sum of the higher proposals (list, estimates):** SEG £41 + P04 £54 + P20 £153 + P05 £41 + P13 £45 = **£334 list**, before occupancy and channel factors (yesterday £333). This is not an expected-revenue figure.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). No Market Dashboard and no Competitor Listings. `get_listing_neighborhood_market` returns no own price. Own prices after 23 Feb exist only for P20, P13 3064856, P04 and 13 EW (^). 3090701, P05, P11 and SEG have none after 23 Feb.
2. **Not pulled:** P01, P03, P08, P14, P02 / P07 / P09 / P10 (`pl_kpis` occupancy only). 3090701 uses the P13 market. P15–P19 are not in PriceLabs.
3. **Tonight (25 Dec):** our prices and whether anything sold are NOT CHECKED here (`prices.csv` starts 26 Dec).
4. **Event sources:** WebSearch summaries of official domains only. pdc.tv, london.gov.uk and sixnationsrugby.com could not be fetched directly (outside the network allowlist; they need allowing to read full pages), and the ExCeL listing is cached about 177 days. Conflicts:
   - Jack Whitehall 30 vs 31 Jan.
   - Arsenal v Brentford 19:30 vs 19:15.
   - Arsenal v Fulham 12:30 or 20:00.
   - England v France kick-off TBC on England Rugby ticketing.
   - Arsenal March kick-offs provisional.
   - Carabao Cup kick-off TBC.

   UNVERIFIED: Lunar New Year, UCL knockout dates, plus the list kept from 24 Dec. No attendance figures were used.
5. **Engine causes:** no `reason` pull. SEG −£375, 13 EW 27–28 Dec +£15 / +£17, and the lead-29 (23 Jan) and lead-14 (8 Jan) steps are NOT CHECKED. The DSO estimates assume the uncustomized price holds.
6. **Push waves:** the 24 Dec 07:16–07:26Z wave and the 25 Dec 00:11Z / 05:53Z pushes have no log entry behind them. The cause is for the pricelabs auditor.
7. **Thin or notional fortnights:** February F for 3090701, P05, P11 and SEG is n10–n11. Many EW nights are booked (notional).
8. **SEG and Eagle Wharf** bookings are not in Smoobu `reservations.csv`; their availability comes from PriceLabs only.
