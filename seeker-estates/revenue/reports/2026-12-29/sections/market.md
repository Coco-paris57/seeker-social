# Market & demand calendar: run D = 2026-12-29 (window 30 Dec 2026 – 29 Mar 2027, plus P05 18–28 Apr)

## Sources and method
- **Policy read first.** Nothing `data/policy.json` settles is raised (P02/P03/P06/P07 blocks, P14 setup, P13 = one flat, 15% / 20% stay discounts, Visibility Booster, Booking.com markup / rate plans / stacked promotions). P06, P12 and P14 are **numbers only** and are left out of missed compression.
- **PriceLabs: 20 read-only calls between 06:57Z and about 07:12Z, one per message (none in parallel).**
  - **Ten `get_listing_neighborhood_market` calls:** 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (SEG), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 3593001 (19 EW), 2699998 (P12) and 3288517 (P06).
    - Every call returned HTTP 200 from Nearby Listings (airbnb), 350 listings, with bedroom bands. The 19 EW payload was byte-identical to 13 EW for the third day running.
    - **The tool gave what was needed, so nothing is carried from 28 Dec.**
  - **Four `get_user_logs` calls:** listing, group and account for 28–29 Dec, then a control call on listing logs for 27–29 Dec.
  - **Six `get_listing_prices` calls:** P05 for 28 Feb – 1 May, and P20, 3064856, 3090701, P04 and 13 EW for 28 Feb – 29 Mar. `prices.csv` ends on 27 Feb, so these figures are marked ^ and use the `price` field.
- **`data/snapshots/2026-12-29/market.csv`:** 10 rows, same columns and method as 28 Dec, with the source on every row.
  - p25–p90 = Summary Table Base Price for the bedroom band.
  - occ = `pl_kpis` 29 Dec `market_occupancy_next_30/60`.
  - adr = mean daily Median Booked Price, 29 Dec – 27 Jan.
- **Fortnight test (same as 28 Dec):**
  - F = mean `pricelabs_price` (= the API `price` field) over the nights within ±7 days. It leaves out the event block, and also 29 Dec – 2 Jan unless the event falls inside that period.
  - A night counts as compressed (C) when the bedroom-matched market is at least +1.0 pt over the fortnight's mean market occupancy.
  - Scripts and outputs: `/tmp/claude-0/s/091863761857/scratchpad/market29/` (`scripts/ev.py` writes `ev_out.txt`; also `per.py`, `dod.py`, `win.py`, `mkmarket.py`).
- **`price` vs `user_price` ("Your Price") still disagree on some open nights.** Where it changes a call I quote both:
  - P04 27 Feb: 149 / 176.
  - 3064856 12 Jan: 138 / 157; 3090701 12 Jan: 167 / 157.
  - P05 27 Jan: 358 / 325.
  - P20 16 Jan: 299 / 303.

  Which of the two reaches the channels is NOT CHECKED here.

## 1. Submarket table
Market occ = `market.csv` `market_occ_30/60` (source: PriceLabs Nearby Listings via `pl_kpis` 29 Dec). Prices = `market.csv` p25 / **p50** / p75 / p90 (Summary Table Base Price, bedroom band, n). Our occ = `pl_kpis` 29 Dec `occupancy_next_30/60`. Brackets = 28 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 | 1 | 36 / 27% (36 / 27) | 141 / **174** / 207 / 246 (190) | 173 | 13 EW 97 / 68%; 19 EW 97 / 88% |
| Camden | P11 | 2 | 32 / 26% (34 / 27) | 224 / **288** / 330 / 359 (173) | 287 | 17 / 18% (23 / 22) |
| Shepherd's Bush | P13 (both twins) | 2 | 28 / 21% (30 / 22) | 180 / **214** / 258 / 356 (116) | 213 | 20 / 10% (23 / 12) |
| St John's Wood | P05 | 4 | 36 / 27% (36 / 27) | 447 / **562** / 690 / 964 (94) | 560 | 53 / 42% (57 / 43) |
| NW8 | SEG 3588993 | 3 | 31 / 23% (32 / 24) | 315 / **389** / 492 / 698 (144) | 389 | 17 / 8% (20 / 10) |
| Barking | P04 | 2 | 18 / 13% (18 / 13) | 143 / **174** / 223 / 279 (87) | 175 | 30 / 15% (33 / 17) |
| Canary Wharf | P20 | 2 | 27 / 18% (27 / 18) | 204 / **249** / 319 / 402 (155) | 251 | 63 / 50% (67 / 50) |
| Mile End (numbers only) | P12 | 2 | 32 / 23% (33 / 24) | 162 / **204** / 242 / 300 (124) | 206 | 30 / 15% |
| Marylebone (numbers only) | P06 | 2 | 37 / 28% (37 / 28) | 327 / **418** / 527 / 670 (225) | 419 | 50 / 68% (53 / 68) |
| Bayswater (block) | P03 | – | 40 / 32% (`pl_kpis` channex) | not pulled | – | 100%† |
| Islington (Emirates) | P08 | – | 38 / 29% (`pl_kpis` only) | not pulled | – | 100%† |
| Canary Wharf | P01 | – | 26 / 18% (`pl_kpis` only) | not pulled | – | 100%† |
| Primrose Hill (numbers only) | P14 | 1 | 26 / 22% (`pl_kpis` only) | not pulled | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 32/26, 23/16, 24/18, 23/15 | not pulled | – | 100%† |

† Handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs, so there is no market data for them.

### Demand by period (29 Dec pull), with pickup vs 28 Dec
Cell = mean market occupancy (Δ STLY), mean P50, [pickup pts, P50 change £].

| Submarket (ref) | Tonight 29 Dec | 30 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–28 Mar | 18–24 Apr |
|---|---|---|---|---|---|---|
| N1 1-BR (EW) | 79.1% (−6.7) £195 | 73.3% (−2.9) £194 | 35.7% (−1.6) £149 [+0.5] | 20.2% (**−12.0**) £153 [+0.8] | 16.1% (−3.5) £165 | 15.7% (+1.4) £186 |
| Camden 2-BR (P11) | 89.9% (+9.4) £380 [+3.2, +7.7] | 82.2% (+3.6) £350 [+3.0] | 29.1% (+0.6) £211 [+0.4] | 17.7% (+5.8) £233 | 12.7% (+8.6) £258 | 19.3% (+8.3) £295 |
| Shepherd's Bush 2-BR (P13) | 82.8% (+3.7) £287 | 71.1% (+2.4) £270 | 24.7% (**+10.2**) £181 [**+3.4**] | 13.9% (+6.5) £184 [+0.9] | 8.6% (+5.9) £200 | 14.5% (+8.4) £235 |
| St John's Wood 4-BR (P05) | 85.7% (+0.4) £768 | 78.1% (+0.8) £758 [0.0, +10.6] | 28.9% (+2.3) £397 [−0.4] | 21.2% (+6.9) £450 [**−0.8**] | 19.4% (+8.8) £521 | **26.6% (+15.4) £620** [+0.1, +2.8] |
| NW8 3-BR (SEG) | 78.4% (+0.3) £532 [+3.0] | 73.8% (+0.6) £500 [+2.8, +2.9] | 29.9% (+1.7) £300 [−0.5, +2.3] | 19.4% (+2.3) £299 | 19.3% (+9.5) £355 | 20.4% (+4.2) £410 |
| Barking 2-BR (P04) | 55.1% (−4.9) £188 [+2.2] | 55.1% (−7.9) £191 [+2.3] | 13.3% (−2.0) £161 [+0.5] | 11.6% (+2.5) £166 | 6.6% (+2.3) £168 | 9.1% (+6.0) £181 |
| Canary Wharf 2-BR (P20) | 75.6% (−4.1) £275 [+1.6] | 75.0% (+2.1) £276 [+3.2] | 16.6% (−1.0) £203 [+0.5] | 7.1% (−2.5) £211 | 7.4% (−2.6) £237 [0.0, +1.7] | 12.5% (+8.0) £285 |
| Mile End 2-BR (P12) | 71.8% (−2.2) £239 [+4.7] | 65.6% (−5.1) £240 [+1.2] | 22.2% (−5.1) £173 [+1.1, −2.1] | 13.9% (+1.5) £179 [+1.0, −2.7] | 11.0% (+4.2) £202 | 16.2% (+7.4) £231 |
| Marylebone 2-BR (P06) | 84.3% (+4.9) £540 [+2.0, +3.9] | 77.1% (+5.1) £492 [+1.7] | 29.3% (+4.6) £303 [+0.5, +1.8] | 18.2% (+4.6) £327 | 15.0% (+5.9) £372 [−0.5, +4.1] | 17.2% (+7.7) £460 |

**What the table shows:**
- **Shepherd's Bush picked up again: +5.0 to +5.1 pts on every night 15–20 Jan in one day.**
  - January is now **+10.2 vs STLY**. The nights 5–26 Jan run **+5.6 to +17.1** (17 Jan 27.1%, +17.1). This is the strongest forward market in the book.
- **New Year is still filling.** Camden picked up +3.2 to +3.3 on 29–31 Dec, NW8 +3.0 to +3.5 on 29 Dec – 1 Jan, Barking +5.2 on 2 Jan, CW +3.9 on 1 Jan, and Mile End +4.7 tonight. Every tested unit of ours is booked 31 Dec.
- **SJW 4-BR fell on 15–16 Feb (−2.3 / −2.4).** 15 Feb is now +3.6 vs STLY (was +6.0) and 16 Feb +0.1 (was +2.5). This weakens the 15–18 Feb part of t-p05-valentine-2211 / t-feb-compression-2312. 13 / 14 Feb still stand at +17.2 / +10.6.
- **SJW picked up +2.9 / +2.6 on 26–27 Mar** (Easter Friday / Saturday). P05 is booked 19–27 Mar.
- **N1 February stays the weak spot (−12.0 vs STLY)**, despite a +1.3 to +1.4 pickup on 20–25 Feb.
- **London Marathon (P05, outside the 90 days):** SJW 4-BR 22–24 Apr is 31.7 / 46.8 / 43.2% (+20.1 / +32.2 / +27.7) and 25 Apr 25.3% (+11.7).

## 2. What changed since 28 Dec: user edits, engine, bookings
**User logs from 28 Dec 00:00Z to 29 Dec: 0 listing, 0 group and 0 account entries.**
- The control call (listing, 27–29 Dec) returned the same 12 entries as yesterday. The latest is 27 Dec 20:03:06Z (EW13 8–28 Feb −5%), so the log endpoint works and nobody saved anything after that.
- **So push wave (b) on 28 Dec 07:43–08:37Z (P13 twins, P12, P05, P06, P20, SEG, EW13) and wave (c) on 29 Dec 00:07–06:51Z have no save behind them at any level. They are the automatic job.** `last_refreshed_at`: SEG 28 Dec 08:16:14Z, P05 08:15:51Z, P20 08:16:05Z, P11 29 Dec 06:51:26Z, P04 29 Dec 06:24:51Z.
- **Nothing changes in the demand calls on user edits.** Every 27 Dec save that a-reyhan-2812 lists is still live, priced as it was yesterday.

**Engine moves with no user log (open nights, 28 → 29 Dec, `prices.csv`):**

| Listing | Move | Market on those nights | Read |
|---|---|---|---|
| **SEG** | **−£388 on 55 open nights.** 2–11 Jan: 404→378, 289→270, 286→264, 272→253, 284→255, 261→245, 265→250, 259→246, 238→226, 237→226 (**−£182** over 10 nights). 1–8 Feb −£3 to −£16 | NW8 3-BR 2–6 Jan **+4.0 / +5.7 / +13.7 / +6.3 / +3.3** vs STLY; 29 Dec – 2 Jan picked up +1.6 to +3.5 | **Against the market.** These are cuts on top of Reyhan's 27 Dec −5% and the 20% offer. SEG 3–11 Jan (226–270) is now £2–£26 over the 3-BR P25 and £68–£73 under P50. Cause NOT CHECKED (no `reason` pull; the timing fits last-minute / OBA, an estimate) |
| **P11** | −£150 on 38 open nights; 3–14 Jan −£3 to −£11 (10 Jan 146→136, 11 Jan 142→131) | Camden 3–9 Jan −2.7 to −10.1 vs STLY; 10–13 Jan +0.6 / −1.1 / +2.8 / +3.1 | With the market on 3–9 Jan. **Against it on 12–13 Jan (Masters).** P11 is under the 2-BR P25 on every night 3–17 Jan |
| P04 | −£84; 4–12 Jan −£7 to −£10 (114–118) | Barking January −2.0 vs STLY | With the market |
| P05 | −£105 on 36, mostly −£2 to −£5; 27 Jan 325→358 (lead step; Your Price 325) | SJW January +2.3 | Small |
| P13 | 3064856 12 Jan 157→138 (Your Price 157); 3090701 12 Jan 157→167. Twins otherwise +£1 a night (3064856) and −£3 / +£3 (3090701) | SB 12 Jan **+11.8** vs STLY | 3064856 12 Jan is now under P25 (145.6) on the `price` field |
| P20 | −£14; 16 Jan 303→299; 7 Jan 204→196; 27 Jan 217→232 | CW 7 Jan −6.0 | Small |

**Bookings (market side only):** no new, changed or cancelled reservation since the 28 Dec pull (shared brief; reservations agent).
- **PriceLabs has now registered the P05 18–24 Apr booking.** In the 29 Dec pull, 18–23 Apr is Booked with booked_date 2026-12-28 and ADR 476.46, last refreshed 28 Dec 08:15:51Z. The 28 Dec pull did not show it (refresh 27 Dec 20:00:09Z).
- **P05 19–27 Mar is booked** (booked 25 Sep, ADR 473.07). It covers Easter Friday / Saturday, where SJW picked up +2.6 to +2.9 today.
- **EW19 30 Dec is still open at £338** (was £341, min 1). The long stay arrives 31 Dec. N1 1-BR 30 Dec is 78.0% (−7.4 vs STLY), P50 198, P75 273.

## 3. Demand calendar, 30 Dec 2026 – 29 Mar 2027 (+ P05 April)
**Re-checked 29 Dec 2026, about 07:15–07:25Z, with WebSearch limited to the official domain named.** WebFetch to every venue domain failed (`ENOTFOUND`: pdc.tv, wst.tv, sixnationsrugby.com, theo2.co.uk, camden.gov.uk), so these are search summaries of official pages, not full page reads.
- Attendance is used only where the source states it (London Marathon "100,000 People"). WST's "over 2,600" is a Masters capacity, not attendance.
- VENUES (`seeker-estates/build/properties.py`): O2 → P01 / P09 / P07 / P04; ExCeL → P01 / P04 / P07 / P15; Alexandra Palace → P08 / P11; Twickenham → P18 / P10 / P13 / P16; Wembley → P10 / P13 / P02; Emirates → P08.
- **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates / Alexandra Palace; P05 → London Marathon.
- Column key: "Mkt" = market occupancy on the night (Δ STLY) vs the fortnight market mean. "Ours vs F" = our `price` vs the surrounding fortnight's average (O = open, b = booked).

| Dates | Event, venue | Source (checked 29 Dec) | Units | Mkt / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| Wed 30 Dec | Darts, Alexandra Palace (to 3 Jan); Disney On Ice, O2 (to 3 Jan; not re-checked today) | [PDC session times](https://www.pdc.tv/wcfaq/session-times), [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/): verified | open: **19 EW** only | compression: N1 78.0 (−7.4) vs 52.4 | 19 EW 338 vs 262.6 | yes (+£75) |
| Thu 31 Dec | NYE fireworks (ticketed) | london.gov.uk NYE page (verified 28 Dec; not re-checked today) | all tested units booked | all C, e.g. CW 80.6 (+6.7), Marylebone 80.7 (+6.0) | booked | n/a |
| Fri 1 – Sat 2 Jan | Darts QF / SF (Sat 2 Jan 19:30); Arsenal v Ipswich, Sat 2 Jan 15:00 | PDC; [Arsenal January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr): verified | **SEG 2 Jan open** (min 3) | NW8 54.0 (+4.0) vs 45.4 C | SEG 378 vs 292.4 | yes (but −£26 overnight, §2) |
| **Sun 3 Jan** | **Darts final 20:00** (Palm Court doors 18:30); spring term starts Mon 4 Jan | PDC session times / [ticket guide](https://www.pdc.tv/wcfaq/ticket-guide), [Camden term dates](https://www.camden.gov.uk/term-dates): verified | P11, P20, P13 x2, SEG open | all C: Camden 38.1 (−3.7) vs 31.0; CW 36.8 (**+10.0**) vs 21.2; SB 34.4 (−7.6) vs 28.9; NW8 41.6 (+5.7) vs 34.9 | **P11 140 vs 144.1**; P20 215 vs 202.0; P13 139 vs 138.4; 3090701 167 vs 166.9; SEG 270 vs 248.4 | P20, SEG yes; P13 x2 by +£0.1–0.6; **P11 no (−£4.1)**, but Camden is below STLY |
| Tue 5 Jan | Arsenal v Brentford (19:15 or 19:30: club pages conflict) | Arsenal: date verified, time conflicts | 13 / 19 EW booked | N1 40.4 (+0.4): none | – | – |
| **Sun 10 – Sun 17 Jan** | **Masters snooker, Alexandra Palace** (Wilson v O'Sullivan Wed 13 Jan 19:00) | [WST Masters 2027](https://www.wst.tv/tickets/masters-tickets-2027/), [Ally Pally page](https://www.alexandrapalace.com/whats-on/johnstones-paint-masters-snooker-2027/): verified 10–17 Jan (a stale Ally Pally "23 Jan" entry is not used) | P11 (VENUES); EW booked | Camden C on 12 / 15 / 16 Jan (31.8 / 32.1 / 33.6 vs 30.0); 12–13 Jan +2.8 / +3.1 vs STLY | **P11 10–14 Jan 136 / 131 / 139 / 139 / 141 vs F 155.1**; 15 / 16 Jan 170 / 174 | **12 Jan no (−£16.1)**; 15–16 Jan yes |
| Tue 12 – Thu 14 Jan | EAG360, ExCeL | [ExCeL what's on](https://www.excel.london/visitor/whats-on): homepage listing only (no detail page found today) | P04 (P20 booked) | Barking 13 Jan 13.6 (−2.7) C; **14 Jan 21.0 (+9.4) C** | P04 120 / 123 vs 119.2 | yes (13 Jan cleared) |
| Fri 15 / Sat 16 Jan | Anirudh (15), aespa (16), O2 | [O2 aespa](https://www.theo2.co.uk/events/detail/aespa-2027) (doors 18:30), O2 Anirudh listing: verified (one O2 page also lists aespa 23 Jan, not used) | P04 booked; **P20 16 Jan open** | CW 16 Jan 16.1 (+1.1) vs 14.2 C | **P20 299 vs 218.1** (Reyhan's +50%) | over-priced vs P75 273 (§4) |
| Sat 23 – Sun 24 Jan | MegaCon Live, ExCeL; Arsenal v Newcastle Sat 23 (17:30 club news; help page 15:00) | [ExCeL MegaCon](https://www.excel.london/visitor/whats-on/megacon-live), Arsenal January: verified. Five Finger Death Punch O2 23 Jan: O2 listing only | P04; P20 | 23 Jan C (Barking 16.5 +1.1; CW 14.0 −1.3); 24 Jan soft | P04 127 / 122 vs 126.1; P20 241 / 216 vs 233.0 | yes on 23 Jan |
| Wed 27 – Thu 28 Jan | Festival of Genomics & Biodata, ExCeL | [ExCeL Genomics](https://www.excel.london/visitor/whats-on/the-festival-of-genomics-biodata-2027): verified | P20; P04 | **no compression**: CW 9.6 / 10.4 vs 10.0; Barking 7.4 | P20 232 / 226 vs 226.9 | market soft |
| Fri 29 Jan | BLOK3, O2 | **UNVERIFIED** (O2 pages give 29 Jan and 16 Jan) | P20 | CW 11.9 (−0.6) C | P20 247 vs 225.2 | priced anyway |
| Sat 30 Jan | Jack Whitehall: Bad Influence, O2 | O2 listing (search summary, consistent): verified | P20; P04 | CW 12.7 (−2.9) C; Barking 9.9 (−5.1) | P20 244 vs 225.6; P04 137 vs 132.5 | yes |
| Sat 6 / Sun 7 Feb | Arsenal v Liverpool | **Still conflicting**: club news Sun 7 Feb 16:30; help page Sat 6 Feb 15:00. **UNVERIFIED** | EW booked | – | – | – |
| 6–20 Feb | Lunar New Year (6 Feb) | VisitLondon only (not the organiser); no GLA 2027 programme found: **UNVERIFIED** | – | – | – | not tested |
| Mon 8 – Fri 12 Feb | Cisco Live, ExCeL (whole venue) | [ExCeL Cisco Live](https://www.excel.london/visitor/whats-on/cisco-live-2027): verified 8–12 Feb (ExCeL says the "London AI Forum" for the same dates is not booked) | P04; P20 | **Barking 8–10 Feb +9.1 / +8.0 / +5.3**, C on 8 / 10 / 12; CW 8 Feb only | P04 147 / 145 / 145 / 143 / 154 vs 145.5; P20 238 / 228 / 227 / 226 / 252 vs 233.9 | **P04 10 Feb no (−£0.5)**; 8 Feb yes |
| Sat 13 Feb | Valentine's eve | calendar date | all open | SJW **28.0 (+17.2)**; Camden 24.0 (+5.1); NW8 23.6 (+3.6) | over F on 8 of 8 open units | yes |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium (Twickenham)**; Valentine's Day | [Six Nations England fixtures](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues), [England Rugby](https://www.englandrugby.com/follow/news-and-media/englands-2027-guinness-mens-six-nations-fixtures-announced): verified | P13 (VENUES); all open | **SB 16.5 (+4.5) vs 12.6 C**; SJW 24.1 (**+10.6**) vs 22.4 C; N1 23.2 (**−13.5**) C | P13 183 vs 182.8; **3090701 178 vs 178.5**; **P05 401 vs 404.4**; 13 EW 198 vs 204.4 | P13 yes (+£0.2); **3090701 no (−£0.5)**; **P05 no (−£3.4)**; 13 EW no, but N1 is −13.5 |
| **Mon 15 – Fri 19 Feb** | February half term | [Camden](https://www.camden.gov.uk/term-dates): verified 15–19 Feb (Tower Hamlets / LBBD / Westminster verified 28 Dec, not re-read today) | all open | **Barking Thu–Fri 31.2 / 31.2 (+24.4 / +24.0)** vs 11.9; SB Mon–Tue 18.6 / 15.5 (+7.0 / +2.7) vs 12.5; Camden Fri 23.3 (+10.6) | see §4 | yes on Barking Thu–Fri and Camden Fri; **no on SB Mon–Tue (−£0.7 to −£2.1)** |
| **Fri 19 – Sat 20 Feb** | **Charli XCX, O2** (doors 18:30) | [O2 Charli XCX](https://www.theo2.co.uk/events/detail/charli-xcx-2027): the event page gives 19–20 Feb (other O2 pages list 24 Feb and 3–5 Mar; not used) | P04; P20 | **Barking 31.2 / 29.9 (+24.0 / +22.4) vs 10.9**; CW 10.4 / 11.9 (+2.2 / +3.7) vs 6.9 | P04 164 / 167 vs 146.0; P20 255 / 252 vs 239.9 | yes, **but P04 is under the 2-BR P50 (187.1 / 180.0)** |
| Sat 20 Feb | England v Italy 16:40, Allianz Stadium; Arsenal v Fulham 12:30 (20:00 if Arsenal play away in the UCL KPO that week) | Six Nations / England Rugby; [Arsenal February](https://www.arsenal.com/news/february-premier-league-fixtures-confirmed-alevp6m1ypfl): verified | P13; 13 EW | SB 14.6 (+2.1) vs 13.0 C; N1 19.4 (−13.5) | 3064856 188 vs 187.2; 3090701 184 vs 183.2; 13 EW 212 vs 205.4 | **yes, cleared (was −£0.6 / −£1.8)** |
| Fri 26 – Sun 28 Feb | Motorsport Expo, London International Motor Show, Car Culture UK (26–28 Feb) | [ExCeL motoring launches](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027): verified (one ExCeL listing says 27–28) | P04; P20 (26–27 booked) | Barking 26 / 27 Feb 11.7 / 11.7 (+6.8 / +4.5) C vs 9.6 | **P04 147 / 149 (Your Price 148 / 176) / 160^ vs 162.4** | **26 Feb no (−£15.4)**; 27 Feb no on `price`, yes on Your Price (§4) |
| Wed 3 – Fri 5 Mar | N-Dubz, O2 (3–5 Mar); Event Production Show, ExCeL (3–4); Arsenal v Crystal Palace Wed 3 Mar 20:00 (subject to change) | O2 listing (search summary); ExCeL EPS (verified 28 Dec); Arsenal help page: date only | P20; P04 | soft: CW −5.1 / −3.2 / −4.4 | P20 257^ / 263^ / 251^ vs 249.8 | neutral |
| Sat 6 Mar | Sarkodie (Rapperholic), O2 | O2 listing (search summary): verified | P20 (proximity); P04 | CW 9.6 vs 7.1 C, but **−3.7 vs STLY** | P20 253^ vs 257.1 | no (−£4.1); the market is below STLY |
| Mon 8 – Tue 9 Mar | ENHYPEN, O2 | O2 listing (search summary) | P20; P04 | CW soft; Barking 9 Mar 6.6 (+6.6) C | P04 179^ / 179^ vs 178.3 | yes (+£0.7) |
| Wed 10 – Thu 11 Mar | Tech Show London, ExCeL | [ExCeL Tech Show London 2027](https://www.excel.london/visitor/whats-on/tech-show-london-2027): verified 10–11 Mar | P04; P20 | Barking 6.7 / 9.2 (+4.3 / +4.7) vs 4.9 C; CW soft | **P04 178^ / 183^ vs 178.6** | **P04 10 Mar no (−£0.6)**; 11 Mar yes |
| **Fri 12 – Sun 14 Mar** | **C2C, O2 (12–14 Mar)**; **England v Scotland Sat 13 Mar 16:40, Allianz Stadium**; St Patrick's Festival Sun 14 Mar, Trafalgar Square 12:00–18:00 | [O2 C2C](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027), [c2c-countrytocountry.com](https://www.c2c-countrytocountry.com/): verified (an O2 index lists 16–21 Mar, not used); Six Nations: verified; [GLA St Patrick's](https://www.london.gov.uk/events/st-patricks-day): verified 14 Mar | P20; P04; P13 | **CW 12.9 / 13.5 / 12.6 vs 6.3 (C)** but −2.5 / −5.1 / −1.7 vs STLY; SB 13 Mar 8.8 (+4.4) C | P20 291^ / 292^ / 289^ vs 252.9; P13 (both) 240^ / 240^ / 227^ vs 230.5; P04 184^ / 183^ / 183^ vs 180.0 | P20, P04 and P13 13 Mar yes. 14 Mar SB is +0.9 over the fortnight (under the 1.0 test), so it drops out |
| Tue 16 – Thu 18 Mar | London Book Fair, ExCeL; RUSH, O2 (listing, 16–21 Mar) | [ExCeL LBF](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel): verified 16–18 Mar | P20; P04 | soft (CW 4.4–7.2 vs 7.7; Barking 2.6–2.7) | P20 238^–255^ vs 269.7 | market soft |
| Fri 19 – Sun 21 Mar | MOVE IT, ExCeL (19–21; verified 28 Dec); UFC Fight Night, O2, Sat 20 (listing, not re-checked) | ExCeL | P04; P20 | Barking 20 / 21 Mar 9.3 / 10.7 vs 7.1 C (−0.4 / +6.3); CW soft | P04 191^ / 186^ vs 184.1 | P04 yes |
| Sun 21 Mar | Carabao Cup final, Wembley (finalists and kick-off not set; semi-finals Man City v Everton, Liverpool v Palace) | [EFL Carabao Cup](https://www.efl.com/competitions/carabao-cup/), [Wembley](https://www.wembleystadium.com/events/2027/The-Carabao-Cup-Final-2027): verified 21 Mar | P13 | SB 5.6 (+1.6) vs 9.3: soft | P13 228^ vs 240.4 | market soft |
| Thu 25 – Sun 28 Mar | Last day of spring term Thu 25 Mar; **Easter holidays Fri 26 Mar – Fri 9 Apr** (Easter weekend 26–29 Mar) | [Camden term dates](https://www.camden.gov.uk/term-dates): verified. O2 acts 25–27 Mar: listings only | P20; P13; 13 EW; P04 (P05 booked 19–27 Mar) | C: CW 10.4 / 9.7 / 11.3; SB 12.4 / 15.7 / 14.6 (**+10.2 / +10.2 / +1.3**); N1 18.6 / 18.1; Barking 26–27 Mar 11.4 / 11.6 (+9.0 / +7.2) | P20 291^ / 288^ / 290^ vs 274.8–275.7; P13 261^ / 265^ / 268^ vs 241–243; 13 EW 261^–264^ vs 245; P04 189^ / 190^ / 194^ vs 187.1–187.3 | yes |
| **Fri 23 – Sun 25 Apr** (outside the 90 days; P05) | **TCS London Marathon Double**: Mini London Marathon Fri 23; races Sat 24 / Sun 25 ("100,000 People", one-off format for 2027) | [London Marathon Events announcement](https://www.londonmarathonevents.co.uk/london-marathon/article/announcing-2027-tcs-london-marathon-double-two-days-one-event-100000-people), [FAQs](https://www.londonmarathonevents.co.uk/london-marathon/2027-tcs-london-marathon-double-faqs): verified | P05 (proximity) | **SJW 4-BR 22–25 Apr 31.7 / 46.8 / 43.2 / 25.3% (+20.1 / +32.2 / +27.7 / +11.7)** | P05 643b / 916b / **914 / 851** vs F 551.5 (16–21, 26–30 Apr) | yes (+£300 to +£365 on 24–25 Apr; Your Price 946 / 872) |

**Changes vs 28 Dec (events):**
- **Re-verified today:** Six Nations (England Rugby and Six Nations), Masters, darts final, Charli XCX (event page), C2C, aespa, Anirudh, Cisco Live, MegaCon, Genomics, the motor shows, Tech Show, LBF, Carabao Cup, Camden term dates, London Marathon, and the 2 Jan / 20 Feb Arsenal fixtures.
- **Newly verified:** Jack Whitehall (O2, 30 Jan), Sarkodie (O2, 6 Mar) and N-Dubz (O2, 3–5 Mar), from O2 listings; St Patrick's Festival (GLA, 14 Mar, 12:00–18:00).
- **Newly found:** Arsenal v Fulham 20 Feb moves to 20:00 if Arsenal play away in the UCL KPO that week; Arsenal v Crystal Palace Wed 3 Mar 20:00 (subject to change).
- **Still UNVERIFIED:** BLOK3 (date conflict), Arsenal v Liverpool (Sat 6 vs Sun 7 Feb), Lunar New Year programme, UCL knockout dates, UFC Fight Night, and the 25–27 Mar O2 acts. None of them drives a proposal.
- **EAG360** rests on the ExCeL homepage listing only; no detail page was found today.

## 4. Missed compression, and where our price should differ from the PriceLabs default
**Missed compression (verified event, night compressed by at least +1.0, open, `price` at or below F): £64.5 over 10 unit-nights** (28 Dec: £66.1 over 15).
- Leaving out nights where the market is below STLY (P11 3 Jan, 13 EW 14 Feb, P20 6 Mar), it is **£49.9 over 7**.
- Leaving out P04 27 Feb as well (a `price` artefact: Your Price is 176), the market-backed gap is **about £36.5 over 6** (28 Dec: about £33 over 10).

| Ref | Night | Event | Ours vs F | Gap £ | Market night vs F (Δ STLY) | Change vs 28 Dec |
|---|---|---|---|---|---|---|
| **P11** | **Tue 12 Jan** | **Masters snooker** | 139 (Your Price 142) vs 155.1 | **16.1** | Camden 31.8 vs 30.0 (**+2.8**) | was 15.1. The engine cut 144 → 139; Reyhan's 25 Dec −10% is still live |
| **P04** | **Fri 26 Feb** | ExCeL motor shows | 147 (Your Price 148) vs 162.4 | **15.4** | Barking 11.7 vs 9.6 (**+6.8**) | **now real**: Your Price fell 174 → 148. F includes 1–7 Mar at 172–185 (min 7); against 19–25 Feb alone (148.7) the gap is £1.7 |
| P04 | Sat 27 Feb | ExCeL motor shows | 149 (Your Price 176) vs 162.4 | 13.4* | Barking 11.7 vs 9.6 (+4.5) | new; **\* `price`-field artefact**, the same last-day-of-window pattern as 26 Feb yesterday |
| 13 EW | Sun 14 Feb | England v France / Valentine's | 198 vs 204.4 | 6.4 | N1 23.2 vs 20.7 (**−13.5**) | was 5.9; **no raise** |
| P11 | Sun 3 Jan | Darts final | 140 vs 144.1 | 4.1 | Camden 38.1 vs 31.0 (**−3.7**) | was 4.7; below STLY |
| P20 | Sat 6 Mar | Sarkodie (now verified) | 253^ vs 257.1 | 4.1 | CW 9.6 vs 7.1 (**−3.7**) | was 6.4; **no raise** |
| **P05** | **Sun 14 Feb** | England v France / Valentine's | 401 vs 404.4 | **3.4** | SJW 24.1 vs 22.4 (**+10.6**) | unchanged |
| P04 | Wed 10 Mar | Tech Show London | 178^ vs 178.6 | 0.6 | Barking 6.7 vs 4.9 (+4.3) | was 1.6 |
| P04 | Wed 10 Feb | Cisco Live | 145 vs 145.5 | 0.5 | Barking 12.7 vs 11.6 (+5.3) | was 1.0 |
| 3090701 | Sun 14 Feb | England v France | 178 vs 178.5 | 0.5 | SB 16.5 vs 12.6 (+4.5) | new (was over F by £1.1) |

**Cleared since 28 Dec:**
- P04 13 Jan (120 vs 119.2) and P04 8 Feb (147 vs 145.5).
- Both P13 twins on 20 Feb (188 / 184 vs 187.2 / 183.2).
- P13 14 Mar: SB is +0.9 over the fortnight now, under the 1.0 test.
- 3090701 20 Feb.
- P04 9 Feb: Barking +0.9, under the test.

**Calendar nights (half term), same test: £29.0 over 8 unit-nights** (28 Dec: £96.4 over 14).
- The fall is mostly the SJW drop on 15–16 Feb, and P13 / P05 F moving.
- Left out because the market is below STLY: 13 EW 15 Feb £11.1 (−13.6), P11 15 Feb £9.4 (−1.4) and P05 18 Feb £0.9 (−0.8).
- **The market-backed remainder is £7.6 over 5:** P13 15 / 16 Feb £2.1 / £1.1; 3090701 £1.7 / £0.7; P05 16 Feb £1.9.

### HIGHER than the PriceLabs default
List deltas are estimates: current `price` ÷ current DSO × proposed DSO, assuming the uncustomized price holds. This is not an expected-revenue figure.
1. **P13, Shepherd's Bush January: the strongest case in the book, and stronger today.**
   - **3064856, 3–12 Jan:** it is under the 2-BR P25 on every night (134–141 vs 141.3–151.8). The market is +5.6 to +13.0 vs STLY on 5–12 Jan. Restore the 27 Dec level, about £145–£155 (**+£105 over 3–11 Jan**, plus 12 Jan 138 → 157 = Your Price), keeping 3090701 one step apart (policy twin_listings; t-p13-parent-2712). Read `reason` first.
   - **15–24 Jan:** SB picked up **+5.0 on every night 15–20 Jan** and is now **+9.3 to +17.1 vs STLY**. Change Reyhan's −8% (a-reyhan-2712) → **0% on 3064856 / −1% on 3090701** (a-reyhan-1612). That is about 1,653 → 1,797 (+£144) and 1,653 → 1,779 (+£126), still under the P50 (175–185) on most nights.
2. **SEG 2–30 Jan (t-seg-cancel-2712): revert Reyhan's −5% to 0%, and ask why the engine cut a further −£182 on 2–11 Jan overnight.**
   - The overnight cut has no save behind it. NW8 3-BR is **+4.0 / +5.7 / +13.7 / +6.3 / +3.3 vs STLY on 2–6 Jan**.
   - 2–30 Jan open now = £7,337; at 0% about £7,723 (**+£386**). SEG is under P50 on every night 3–28 Jan.
   - 2 Jan is open at 378, min 3; the min-1 ask stays withdrawn (t-seg-cancel-2712).
3. **P05 January (a-reyhan-2812 / a-reyhan-2012):** unchanged call on today's prices.
   - **4, 6, 7 Jan −15% → 0%:** 316 / 303 / 305 → about 372 / 356 / 359 (**+£163**). They sit under the 4-BR P25 (333 / 333 / 320) on a market at +1.9 / −0.7 / +1.5.
   - **25–28 Jan −15% → 0%:** 341 / 349 / 358 / 336 → about 401 / 411 / 421 / 395 (**+£244**). SJW is +2.0 / +6.4 / +8.3 / +0.9. 27 Jan is Your Price 325.
   - **Hold 5 Jan (−8.9) and 22–24 Jan (−12.8 / −7.6 / −9.8).**
4. **P11 10–14 Jan (Masters):** every night is under the 2-BR P25 (156.5–161.2), and the engine cut a further £3–£11.
   - **12–13 Jan −10% → 0%:** 139 / 139 → about 154 / 154 (+£31). This is the largest single gap (£16.1).
   - **10, 11 and 14 Jan −10% → −5%** (a-discount-cut), +£23.
5. **P20 3–6 Jan −10% → 0% (a-p20-dec-0212):** CW 2-BR is +10.0 / +4.6 / +7.1 / +2.0 vs STLY. 215 / 214 / 204 / 202 → about 239 / 238 / 227 / 224 (**+£93**). **Hold 7 Jan** (−6.0; the engine already cut it 204 → 196).
6. **P04 18–20 Feb (half term + Charli XCX), a-p04-dec-0912: unchanged.** Barking is 31.2 / 31.2 / 29.9% (+24.4 / +24.0 / +22.4). P04 is at 164 / 164 / 167, under the 2-BR P50 (182 / 187 / 180). −5% → +5% gives about 181 / 181 / 185 (+£52), still under P75 (227 / 227 / 223).
7. **P05 Valentine (t-p05-valentine-2211), narrowed today:**
   - **13–14 Feb −1% → +10%:** 425 / 401 → about 472 / 446 (+£92). SJW +17.2 / +10.6. P05 is under the P50 (457 / 444).
   - **15 Feb −1% → +3%** (+£16).
   - **Withdraw the 16–18 Feb part** of t-feb-compression-2312: SJW is now +0.1 / +0.7 / −0.8 vs STLY.
8. **P13 February (t-feb-compression-2312):** 14–15 Feb +5% on both twins (SB +4.5 / +7.0; 183 / 182 → about 192 / 191; 178 / 178 → about 187 / 187; +£36). 20 Feb +3% on both (+£11). **Drop 14 Mar** (it no longer passes the test).
9. **Small, no separate DSO:** P04 26 Feb (+£1.7 against the preceding week), 10 Feb and 10 Mar (£0.5–£0.6). These fold into a-p04-dec-0912.

### LOWER than the PriceLabs default / recognise
- **P20 16 Jan +50% min 1 (Reyhan, 27 Dec):** 299 (Your Price 303) is £26 over the CW 2-BR P75 (273) on a 16.1% night (+1.1). The market does not back it. **+50% → 0%** gives about £199, near P50 (204). Keep min 1 (t-gapfill-2012).
- **13 EW 8–28 Feb −5% (Reyhan, 27 Dec):** consistent with N1 at −11 to −16.5 vs STLY on 13–20 Feb. EW13 still sits over P75 (185–197) on every open night (193–218). Recognise it.
- **19 EW 30 Dec (open, min 1, £338):** £65 over the N1 P75 (273) with one day to go; N1 is 78.0% but −7.4 vs STLY. This weakens the "hold £341" in a-eaglewharf-0212. Optional: about P75. Your call; it is a single orphan night before the 31 Dec long stay.
- **P05 5 Jan and 22–24 Jan cuts; P11 3–9 Jan and P04 4–12 Jan engine cuts:** consistent with the market. Hold.
- **P20 6 Mar (Sarkodie) and 13 EW 14 Feb:** markets below STLY. No raise.

**Hold:**
- P20 12–14 Mar (289^–292^ vs F 252.9; CW below STLY, so do not add).
- P20 8–12 Feb; P20 18–21 Feb (Charli XCX).
- P13 / P20 / P04 / 13 EW 25–28 Mar (already over F).
- P04 1–29 Mar min stay is 7 on every night in the ^ pull. This is for the min-stay owner.

**April (P05, outside the window, for the record):**
- PriceLabs now has the 18–24 Apr booking.
- 24–28 Apr is open at 914 / 851 / 621 / 528 / 526 (Your Price 946 / 872 / 623 / 532 / 529), with min 5 on 24–26 Apr and 7 on 27–28 Apr; 29 Apr is booked. **The only stay that can sell is exactly 24–29 Apr.** SJW is +27.7 / +11.7 / +11.5 / +7.3 / +5.2 on those nights.
- **Do not discount** (t-gapfill-2012). 25–28 Apr arrivals cannot sell under the current minimums; whether to allow a 25 Apr arrival is the min-stay owner's call.

**Sum of the higher proposals (list, estimates):** P13 Jan £375 (excluding the 12 Jan Your-Price step, +£19) + SEG £386 + P05 Jan £407 + P11 £54 + P20 £93 + P04 £52 + P05 Feb £108 + P13 Feb £47 = **about £1,522 list**, before occupancy and channel factors (28 Dec: £1,228). This is not an expected-revenue figure.
- The rise is the SB pickup (+£270 on 15–24 Jan), the SEG overnight engine cut, and the P20 3–6 Jan item now counted here.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). There is no Market Dashboard and no Competitor Listings. Booking.com-only sales do not show in market occupancy.
2. **`price` vs Your Price** still disagree on some open nights (P04 27 Feb 149 / 176; 3064856 12 Jan 138 / 157; 3090701 12 Jan 167 / 157; P05 27 Jan 358 / 325). Which one is live on the channels is NOT CHECKED.
3. **After 27 Feb, own prices exist only for P20, both P13 twins, P04, 13 EW (28 Feb – 29 Mar) and P05 (to 1 May).** P11, SEG and 19 EW have none. The P13 twins are identical on every night 28 Feb – 29 Mar (policy twin_listings: for the PriceLabs agent).
4. **Not pulled:** P01, P03, P08, P14, P02 / P07 / P09 / P10 (`pl_kpis` only). 3090701 uses the P13 market. P15–P19 are not in PriceLabs.
5. **Event sources:** WebFetch failed on every venue domain (`ENOTFOUND`; pdc.tv, wst.tv, sixnationsrugby.com, theo2.co.uk and camden.gov.uk would need to be allowed in the session's network settings), so everything rests on WebSearch summaries of official domains.
   - **UNVERIFIED:** BLOK3, Arsenal v Liverpool (date conflict), Lunar New Year, UCL knockout dates, UFC Fight Night and the 25–27 Mar O2 acts.
   - **Conflicting times:** Arsenal v Brentford and Arsenal v Newcastle. Carabao Cup finalists and kick-off are not set.
   - Not re-read today: Tower Hamlets / LBBD / Westminster term pages, EPS, MOVE IT, Disney On Ice and the NYE page.
   - No attendance figure is used except the London Marathon organiser's "100,000 People".
6. **Engine causes:** no `reason` pull. NOT CHECKED: SEG −£388 (2–11 Jan −£182), P11 −£150, P04 −£84, P05 −£105, and 3064856 12 Jan.
7. **Tonight / last night:** `prices.csv` starts 30 Dec. Whether EW13 28 Dec sold is NOT CHECKED here.
8. **Thin fortnights:** the window-edge F for 25–27 Mar is n9–n11. Many EW nights are booked, so their F is notional.
