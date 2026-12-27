# Market & demand calendar: run D = 2026-12-27 (window 28 Dec 2026 – 27 Mar 2027)

## Sources and method
- **Policy read first.** Nothing `data/policy.json` settles is raised: P02/P03/P06/P07 blocks, P14 setup, P13 = one flat, 15% / 20% stay discounts, Visibility Booster, Booking.com markup / rate plans / stacked promotions (kept). P06 (reopened block), P12 (policy handback 13 Dec) and P14: **numbers only**, excluded from missed-compression.
- **PriceLabs: 17 read-only calls, 06:57–07:02Z.**
  - Ten `get_listing_neighborhood_market`, one per message: 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (SEG), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 3593001 (19 EW: payload byte-identical to 13 EW again), 2699998 (P12), 3288517 (P06). All HTTP 200, Nearby Listings (airbnb), 350 listings, stays 27 Dec 2026 – 21 Dec 2027, bedroom bands. **The tool gave what was needed. Nothing is carried from 26 Dec.**
  - Three `get_user_logs` (listing / group / account, 26–27 Dec). **Rule breach to report: the group and account calls went out in one message (two PriceLabs calls in parallel).** Both were read-only and returned 0 rows. Every other call was one per message.
  - Five `get_listing_prices` for 26 Feb – 27 Mar (after `prices.csv`, which ends 25 Feb): P20, 3064856, 3090701, P04, 13 EW. Marked ^, field `price`.
- **`data/snapshots/2026-12-27/market.csv`:** 10 rows, same columns and method as 26 Dec, with the source on every row. p25–p90 = Summary Table Base Price (bedroom band). occ = `pl_kpis` 27 Dec `market_occupancy_next_30/60`. adr = mean daily Median Booked Price, 27 Dec – 25 Jan.
- **Fortnight test unchanged:** F = mean `pricelabs_price` (`prices.csv` 27 Dec, plus ^) over nights within ±7 days. It excludes the event block and 28 Dec – 2 Jan, unless the event falls inside that period. A night counts as compressed (C) when bedroom-matched market occupancy is at least +1.0 pt over the fortnight mean. Scripts are in `/tmp/claude-0/s/091863761857/scratchpad/market27/` (`ev.py` → `ev_out.txt`, `per.py`, `dod.py`).
- **Tonight (27 Dec):** `prices.csv` starts 28 Dec, so our prices for tonight are NOT CHECKED. The market tonight is soft: Mile End 60.2% (−22.1 vs STLY), N1 64.5% (−14.3), CW 68.3% (−10.0), Camden 83.3% (−7.8), SJW 77.0% (−7.8).

## 1. Submarket table
Market occ = `market.csv` `market_occ_30/60`. Prices = `market.csv` p25 / **p50** / p75 / p90 (bedroom band, n). Our occ = `pl_kpis` 27 Dec `occupancy_next_30/60`. Brackets = 26 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 | 1 | 37 / 28% (38 / 28) | 141 / **173** / 206 / 246 (189) | 173 | 13 EW 87 / 67% (83 / 67); 19 EW 97 / 92% (97 / 93) |
| Camden | P11 | 2 | 34 / 27% (34 / 27) | 224 / **283** / 329 / 356 (173) | 285 | 27 / 23% (27 / 23) |
| Shepherd's Bush | P13 (both twins) | 2 | 30 / 22% (32 / 23) | 179 / **214** / 258 / 355 (116) | 213 | 27 / 13% (30 / 15) |
| St John's Wood | P05 | 4 | 38 / 28% (39 / 29) | 440 / **559** / 689 / 965 (94) | 563 | 57 / 43% (60 / 45) |
| NW8 | SEG 3588993 | 3 | 34 / 24% (35 / 25) | 311 / **388** / 490 / 697 (144) | 388 | **93 / 47%** (83 / 42) |
| Barking | P04 | 2 | 19 / 13% (20 / 13) | 143 / **175** / 220 / 277 (89) | 175 | 37 / 18% (40 / 20) |
| Canary Wharf | P20 | 2 | 28 / 19% (27 / 18) | 204 / **251** / 318 / 401 (153) | 252 | 53 / 38% (57 / 40)* |
| Mile End (numbers only) | P12 | 2 | 33 / 24% (33 / 24) | 162 / **206** / 241 / 299 (124) | 205 | 30 / 15% (30 / 15) |
| Marylebone (numbers only) | P06 | 2 | 37 / 28% (38 / 29) | 328 / **418** / 528 / 666 (220) | 419 | **53 / 67%** (27 / 52) |
| Bayswater (block) | P03 | – | 43 / 34% (`pl_kpis` channex) | not pulled | – | 100%† |
| Islington (Emirates) | P08 | – | 39 / 30% (`pl_kpis` only) | not pulled | – | 100%† |
| Canary Wharf | P01 | – | 28 / 19% (`pl_kpis` only) | not pulled | – | 100%† |
| Primrose Hill (numbers only) | P14 | 1 | 27 / 22% (`pl_kpis` only) | not pulled | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 33/27, 25/18, 27/19, 26/17 | not pulled | – | 100%† |

\* P20 was pushed (26 Dec 07:25Z) before the new 17–22 Jan Airbnb booking. `prices.csv` still shows 17–21 Jan open (see §2). † handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs, so there is no market data for them.

### Demand by period (27 Dec pull) with day-over-day pickup vs 26 Dec
Cell = mean market occupancy (Δ STLY), mean P50, [pickup pts, P50 change £].

| Submarket (ref) | 28 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–27 Mar |
|---|---|---|---|---|
| N1 1-BR (EW) | 72.5% (−1.3), £194 [+1.4, −0.2] | 34.7% (0.0), £149 [+0.9, −1.1] | 18.9% (**−11.9**), £153 [0.0, −0.9] | 16.3% (−3.3), £166 [−0.1, −1.8] |
| Camden 2-BR (P11) | 81.1% (+2.8), £358 [+2.1, −2.0] | 28.1% (+0.5), £212 [+1.3] | 16.9% (+5.5), £236 [+0.5] | 12.4% (+8.8), £257 [+0.3] |
| Shepherd's Bush 2-BR (P13) | 74.3% (+5.2), £275 [+2.7, −1.7] | 19.4% (**+5.8**), £181 [−0.5, −1.5] | 12.6% (+5.8), £184 [+0.1, −1.3] | 8.2% (+5.8), £200 [0.0] |
| St John's Wood 4-BR (P05) | 81.5% (+3.9), £761 [+0.8, **−7.0**] | 29.9% (+3.8), £390 [+0.4, −2.1] | 22.0% (**+8.2**), £444 [−0.1, **−6.7**] | 19.8% (+9.9), £516 [−0.3, −2.1] |
| NW8 3-BR (SEG) | 72.1% (−2.0), £509 [−0.2] | 29.2% (+1.6), £296 [+0.3, −1.3] | 19.2% (+2.3), £296 [0.0] | 18.5% (+9.0), £353 [+0.2] |
| Barking 2-BR (P04) | 50.6% (−7.9), £189 [−0.3] | 12.6% (−1.8), £161 [+1.0] | 11.2% (+2.4), £167 [**+1.3**] | 6.1% (+1.9), £169 [−0.1] |
| Canary Wharf 2-BR (P20) | 71.6% (−1.3), £275 [+1.9, −0.9] | 16.0% (−1.0), £204 [**−0.9**, −2.0] | 7.3% (−2.3), £212 [0.0, −2.9] | 7.4% (−2.4), £234 [−0.1, −3.5] |
| Mile End 2-BR (P12) | 62.9% (−5.8), £239 [**+3.5**, +1.4] | 20.2% (−6.4), £175 [+1.4] | 13.0% (+0.7), £182 [+0.6, +1.4] | 11.0% (+4.4), £204 [+0.8] |
| Marylebone 2-BR (P06) | 76.4% (+3.7), £511 [+1.6, +2.1] | 28.5% (+4.6), £305 [+1.0, −1.0] | 18.2% (+5.2), £327 [+0.1, −1.0] | 15.1% (+6.3), £369 [+0.1, +1.0] |

**Read:**
- **The New Year week kept filling everywhere except NW8 and Barking.** Top single-night pickups were Mile End +5.5 / +4.3 on 31 Dec / 30 Dec, Shepherd's Bush +4.0 / +3.2 on 28 / 31 Dec, CW +3.3 / +3.2 on 28 / 31 Dec and Camden +2.7 on 29 Dec. NW8 3-BR fell −0.9 on 29 Dec, as SEG's own 29 Dec – 2 Jan sold.
- **The 31 Dec – 2 Jan premiums are now on booked nights only.** Every unit we tested on 31 Dec is booked.
- **January lull:** 13–35% absolute. It is up vs STLY in Shepherd's Bush (+5.8), Marylebone (+4.6) and SJW (+3.8), and down in Mile End (−6.4), Barking (−1.8) and CW (−1.0). **SJW 4-BR 15–21 Jan picked up +2.0 to +2.1** (+8.9 to +17.3 vs STLY on 16–21 Jan). **CW 16 / 23 / 28 Jan fell −2.5 each**, which looks like cancellations or new supply (cause NOT CHECKED).
- **February:** SJW (+8.2), Shepherd's Bush (+5.8), Camden (+5.5) and Marylebone (+5.2) are strong; N1 is weak (−11.9). **Barking 18–20 Feb (half term + Charli XCX) rose to 30.8 / 30.8 / 29.5% (+24.1 / +23.8 / +22.2).**
- **P50 moved:** SJW −£7.0 in New Year week and −£6.7 in February; CW −£2.0 to −£3.5 from January on. Other submarkets moved −£2 to +£2.

## 2. What changed since 26 Dec: user edits, engine, bookings
**User logs since 26 Dec 07:00Z: 11 listing-level entries, all from Reyhan's login on one IP address, between 19:55:46Z and 19:57:03Z on 26 Dec. 0 group and 0 account entries.** Each save lines up with push wave (b) in ctx27 (P12 19:56:13, P13 twins 19:56:36 / 37, P05 19:57:01, Vrbo 12038157 19:57:07, P06 19:57:25, Vrbo 12037152 20:03:05). Waves (a) and (c) have no save behind them at any level.

| Listing | Save (26 Dec, Z) | `prices.csv` 26 → 27 Dec (open nights) | Market on those nights | Market read |
|---|---|---|---|---|
| **P05** | 19:56:35 **4–9 Jan −10% min 3** (replaces −8%); 19:56:41 **12–31 Jan −10% min 3** (replaces −8%) | 4–9 Jan 376/357/357/354/360/364 → **344/330/328/326/331/336** (−£27 to −£32 a night, −£173). 21–28 Jan 409/411/416/377/331/342/351/363 → 403/403/410/367/360/333/344/357. **Open-night net −£258**, including 10 Jan 402 → 341 (no DSO on 10 Jan: lead step) | SJW 4-BR **4–9 Jan +3.8 / −5.9 / +3.8 / +5.6 / +2.3 / +2.0 vs STLY**; P25 320–332, P50 374–415. 25–28 Jan +3.2 / +8.8 / +9.5 / +3.2; 21 Jan +17.3; 22–24 Jan −11.5 / −6.4 / −8.6 | **Against the market** on 4 and 6–9 Jan and 25–28 Jan. P05 now sits between £2 under and £15 over the 4-BR P25, and £41–£74 under P50. With the market on 22–24 Jan. This goes deeper than a-reyhan-2012, which asked for −8% → 0% |
| **P13** both twins + Vrbo 12037152 | 19:56:12 **8–9 Jan −8% min 3** (new); 19:56:16 **15–31 Jan −8% min 3** (15–20 Jan was −5%; 21–31 Jan new) | 3064856 8–9 Jan 167/165 → **152/151**; 15–31 Jan −£4 to −£16 a night (open net −£133 incl. 3–7 Jan engine moves). 3090701 8–9 Jan 193/192 → **182/181**; 15–31 Jan −£4 to −£10 (net −£89) | Shepherd's Bush 2-BR **8–9 Jan +8.2 / +5.6; 15–31 Jan +2.2 to +14.0 vs STLY on every night**; P25 133–153, P50 171–191 | **Against the market** on STLY (absolute occupancy is 13–24%). It undoes a-reyhan-1612 (15–20 Jan −5% → 0%). **The twins are priced identically on 11–24 Jan and on every night 26 Feb – 27 Mar**, a fact for a-p13-record (policy says keep them slightly different) |
| P12 + Vrbo 12038157 (numbers only) | 19:55:46 **27 Dec +15% min 1** | 27 Dec not in `prices.csv` | Mile End 27 Dec 60.2% (**−22.1**), P50 £228 | A tonight gap-fill priced up against a soft night. Fact for a-p12-handback-0412 |
| P06 (numbers only) | 19:57:03 **26 Dec +15% min 1** | past night | Marylebone 26 Dec −15.3 (26 Dec pull) | Moot |

**Engine moves with no user log (open nights, 26 → 27 Dec):**
- **P06 open nights rose by about £450 after the 13–21 Jan booking registered**, e.g. 11 / 12 Jan 200 → 240 / 241 and 21–25 Jan 200–213 → 246–283 (numbers only). Cause NOT CHECKED (likely OBA / booking-recency; no `reason` pull).
- **P05 29 Dec gap-blocker 1,979 → 1,788** (engine −£191; this is the a-reyhan-0912 night).
- **P13 3–7 Jan −£9 to −£10 a night on both twins** (no save).
- **P04 4–10 Jan −£7 to −£9** (122/121/123/123/123/124/124); P04 11 Jan 117 → 125.
- **P12 10 Jan 177 → 198** and **3090701 10 Jan 153 → 174**: the lead-14 step is now 10 Jan. **3064856 10 Jan 153 → 145** (its 8–9 Jan DSO shape). The lead-29 step is now 25 Jan (SEG 224 → 303, P05 331 → 360, 13 EW 215 → 235; P11 166 → 146, P13 178 → 162, P12 199 → 189).
- P20 3–4 Jan −£5 / −£7 (219 / 221).

**Bookings and calendar (market side only):**
- **SEG 29 Dec – 2 Jan sold.** All five nights show booked in PriceLabs (611 / 553 / 603 / 528 / 400). t-scott-ellis-2011's price question is moot. Dates, channel and paid amount belong to the occupancy / channel agents (Smoobu GET).
- **P06 13–20 Jan now shows booked in PriceLabs** (all 8 nights flipped to unavailable).
- **P20 17–22 Jan Airbnb (made 26 Dec): £868.70 room / 5 n = £173.74 a night.** PriceLabs / Smoobu for 17–21 Jan = 196 / 194 / 205 / 214 / 213 = **£1,022**, so paid = **0.850**. CW 2-BR on those nights: P25 £168 on every night, P50 £197.7–£205.5. The paid rate sits **£5.7 over P25 and £24–£32 under P50**. CW is +1.0 / −4.6 / −5.0 / −8.5 / −5.7 vs STLY on 17–21 Jan, a soft run. **PriceLabs `prices.csv` still shows 17–21 Jan open**, because P20's push was before the booking.

## 3. Demand calendar, 28 Dec 2026 – 27 Mar 2027
**Re-checked 27 Dec 2026, about 07:00–07:05Z.** WebFetch of www.theo2.co.uk failed (ENOTFOUND: the host is outside the session's network allowlist). Every row therefore rests on a WebSearch summary limited to the official domain named. These are not full page reads. **No source states attendance, so none is used.** WST gives a Masters capacity of "over 2,600", which is a capacity, not an attendance.
- VENUES (`seeker-estates/build/properties.py`): O2 → P01/P09/P07/P04; ExCeL → P01/P04/P07/P15; Alexandra Palace → P08/P11; Twickenham → P18/P10/P13/P16; Wembley → P10/P13/P02; Emirates → P08. **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates / Alexandra Palace.
- Columns: Mkt = market on the night (Δ STLY) vs the fortnight mean. Ours vs F = our price vs F (O open, b booked).

| Dates | Event, venue | Source; status 27 Dec | Units | Mkt / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| Mon 28 – Wed 30 Dec | Darts R3–R4, Alexandra Palace (11 Dec – 3 Jan); **Disney On Ice, O2 (to 3 Jan; re-found today)** | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [PDC session times](https://www.pdc.tv/wcfaq/session-times), [O2 Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic): verified (O2 start 24 or 26 Dec conflicts; irrelevant here) | open: **13 EW 28 Dec, 19 EW 30 Dec, P05 29 Dec (gap-blocker)**; all others booked | **compression**: N1 71.7–75.9 vs 50.9; SJW 85.7 (+3.4) vs 52.3 | 13 EW 270 vs 239.6; 19 EW 338 vs 262.6; P05 1,788 vs 398.7 | yes (+£30 / +£75; P05 is a blocker) |
| Thu 31 Dec | NYE fireworks, 20:00 – 00:30, ticketed (Ticketmaster only) | [london.gov.uk NYE 2026](https://www.london.gov.uk/events/london-new-years-eve-2026): verified | all tested units booked (SEG sold) | all C, e.g. NW8 73.6 (+3.1), CW 77.4 (+6.4) | booked | n/a |
| Fri 1 – Sat 2 Jan | Darts QF Fri 1, SF Sat 2 (19:30); Arsenal v Ipswich Sat 2 Jan 15:00 | PDC / Ally Pally; [Arsenal January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr): verified | all booked | Camden 1 Jan +14.4; Marylebone +12.3 / +11.1 | booked | n/a |
| **Sun 3 Jan** | **Darts final 20:00 (doors 18:30)**; Disney On Ice last day; last day of school holidays | PDC / Ally Pally / O2; borough term pages: verified | P11, P20, 13 EW, P13 open | all C: Camden 35.1 vs 29.6 (−5.6); CW 34.6 vs 20.1 (**+7.8**); N1 44.1 vs 36.9 (+0.9); SB 28.4 vs 22.8 (−11.6) | **P11 146 vs 150.7**; P20 219 vs 206.0; 13 EW 200 vs 194.7; **P13 149 vs 149.1**; 3090701 179 vs 178.6 | P20, 13 EW, 3090701 yes; **P11 no (−£4.7, Reyhan's −10%)**; P13 3064856 no (−£0.1; SB −11.6) |
| Tue 5 Jan | Arsenal v Brentford (19:15 per Arsenal January update, 19:30 per residents page) | Arsenal: date verified, **time conflicts** | 13 / 19 EW booked | N1 38.4 vs 37.7: none | – | – |
| **Sun 10 – Sun 17 Jan** | **Masters snooker, Alexandra Palace** (Wilson v O'Sullivan Wed 13 Jan 19:00) | [WST Masters 2027](https://www.wst.tv/tickets/masters-tickets-2027/), [WST draw](https://www.wst.tv/news/2026/december/05/johnstone-s-paint-masters-2027-draw/), [Ally Pally page](https://www.alexandrapalace.com/whats-on/johnstones-paint-masters-snooker-2027/): verified (Ally Pally what's-on shows a stale 23 Jan entry) | P11 (VENUES); EW booked | Camden C on 12 / 15 / 16 Jan (32.1 / 31.6 / 33.8 vs 29.0); **10–13 Jan +3.8 / +1.4 / +3.8 / +3.3 vs STLY** | **P11 10–14 Jan 145 / 134 / 144 / 142 / 144 vs F 158.1**; 15 / 16 Jan 173 / 177 | **12 Jan no (−£14.1)**; 15–16 Jan yes |
| Tue 12 – Thu 14 Jan | EAG360, ExCeL | [ExCeL what's on](https://www.excel.london/whats-on): verified | P04 (P20 booked) | Barking 13 Jan 13.4 (−2.5) C, **14 Jan 20.7 (+9.4) C** | P04 121 / 122 / 125 vs 124.5 | 14 Jan yes (+£0.5, was no); **13 Jan no (−£2.5)**, below STLY |
| Fri 15 / Sat 16 Jan | Anirudh (15, doors 18:30), aespa (16), O2 | [O2 Anirudh](https://www.theo2.co.uk/events/detail/anirudh-2027), [O2 aespa](https://www.theo2.co.uk/events/detail/aespa-2027): verified | P04 booked; P20 16 Jan open | CW 16 Jan 16.2 (+2.7) C, **−2.5 overnight** | P20 213 vs 204.6 | yes |
| Sat 23 – Sun 24 Jan | MegaCon Live, ExCeL (23–24); Arsenal v Newcastle Sat 23 (17:30 per club update; residents page 15:00) | ExCeL; Arsenal: date verified, time conflicts. Five Finger Death Punch (O2): **UNVERIFIED** (not re-checked) | P04; P20 | 23 Jan C (Barking 16.2 vs 12.0, +1.2; CW 13.3 vs 11.7, −0.6); 24 Jan soft | P04 129 / 124 vs 128.8; P20 226 / 199 vs 211.6 | yes on 23 Jan |
| Wed 27 – Thu 28 Jan | Festival of Genomics & Biodata, ExCeL | [ExCeL Genomics](https://www.excel.london/whats-on/the-festival-of-genomics-biodata-2027): verified. Arsenal v Sabah (UCL) 27 Jan **not re-checked today: UNVERIFIED**; Two Door Cinema Club: UNVERIFIED | P20 (proximity); P04 | **no compression now**: CW 9.6 / 10.4 vs 9.8 (−0.5 / −2.8); Barking 6.1 | P20 210 / 220 vs 210.7 | market soft |
| Fri 29 – Sat 30 Jan | BLOK3 and Jack Whitehall, O2 | **UNVERIFIED today**: O2 search shows BLOK3 "around 16 Jan" and Whitehall on 5 Feb and on 30 Jan (yesterday's 30 Jan resolution not reproduced) | P20 | CW 11.2 / 11.9 vs 8.6 (C) | P20 234 / 233 vs 210.0 | priced anyway |
| Sat 6 / Sun 7 Feb | Arsenal v Liverpool | **Date conflict**: club confirmation post Sun 7 Feb 16:30; season list and residents page Sat 6 Feb 15:00. **UNVERIFIED** | EW booked | – | – | – |
| – | Lunar New Year 2027 | GLA shows the 2026 edition only: **UNVERIFIED** | – | – | – | not tested |
| Mon 8 – Fri 12 Feb | Cisco Live, ExCeL | [ExCeL](https://www.excel.london/whats-on): verified 8–12 Feb (ExCeL warns a "London AI Forum" for the same dates is not booked) | P20; P04 | Barking 8–10, 12 Feb C (+9.0 / +7.9 / +5.4 / −1.5); CW 8 Feb only | P04 147 / 146 / 145 / 143 / 156 vs 146.4; P20 226 / 215 / 213 / 214 / 240 vs 219.1 | P04 8 / 12 Feb yes, **9 / 10 Feb no (−£0.4 / −£1.4)** |
| Sat 13 Feb | Valentine's eve | calendar | all open | SJW **28.0 (+17.2)**; Camden 23.4 (+5.5); NW8 23.6 (+3.6) | over F on 8 of 8 open | yes |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium (Twickenham)**; Valentine's Day | [Six Nations England fixtures](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues), [England Rugby](https://www.englandrugby.com/follow/news-and-media/englands-2027-guinness-mens-six-nations-fixtures-announced): verified | P13 (VENUES); all open | **SB 15.8 vs 11.8 (+3.8, C)**; SJW 25.3 vs 23.4 (**+11.8**); N1 22.6 (−12.8) | P13 183 vs 183.0; 3090701 177 vs 176.9; **P05 398 vs 403.3**; 13 EW 211 vs 218.7 | 3090701 yes (+£0.1); **P13 3064856 no (£0.0)**; **P05 no (−£5.3)**; 13 EW no, but N1 is −12.8 |
| **Mon 15 – Fri 19 Feb** | February half term (Camden, LBBD, Tower Hamlets, Westminster / RBKC) | [Camden](https://www.camden.gov.uk/term-dates), [LBBD](https://www.lbbd.gov.uk/schools-and-learning/schools-borough/school-term-dates-and-planned-closures), [Tower Hamlets](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx), [Westminster bi-borough](https://www.westminster.gov.uk/media/document/bi-borough-determined-term-and-holiday-dates-2026-27): verified 15–19 Feb | all open | **Barking Thu–Fri 30.8 / 30.8 (+24.1 / +23.8)** vs 11.8; SB Mon–Tue 17.9 / 14.7 (+6.4 / +2.0) vs 11.3; SJW 22.6–24.1 vs 20.3; Camden Fri 22.7 (+11.2) | see §4 | mostly no on the compressed Mon–Tue nights |
| **Fri 19 – Sat 20 Feb** | **Charli XCX, O2** (doors 18:30) | [O2 Charli XCX](https://www.theo2.co.uk/events/detail/charli-xcx-2027): verified 19–20 Feb (a 24 Feb O2 entry and a 3–5 Mar listing conflict; not used) | P04; P20 | **Barking 30.8 / 29.5 (+23.8 / +22.2) vs 10.7**; CW 10.5 / 11.9 vs 7.2 | P04 168 / 169 vs 150.9; P20 237 / 234 vs 228.5 | yes, **but P04 is under the 2-BR P50 (184 / 177)** |
| Sat 20 Feb | England v Italy 16:40, Allianz Stadium; Arsenal v Fulham 12:30 (20:00 if UCL away the Wednesday before) | Six Nations; [Arsenal February](https://www.arsenal.com/news/february-premier-league-fixtures-confirmed-alevp6m1ypfl): verified | P13; 13 EW | **SB 13.8 vs 11.8 (+3.1, C)**; N1 17.4 (−13.2) | **3064856 189 vs 191.6; 3090701 182 vs 186.8**; 13 EW 226 vs 218.7 | **both twins no (−£2.6 / −£4.8)** |
| Fri 26 – Sun 28 Feb | Motorsport Expo, London International Motor Show, Car Culture UK (26–28 Feb); 100% Optical (27 Feb – 1 Mar), ExCeL | [ExCeL motoring launches](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027), [100% Optical](https://www.excel.london/visitor/whats-on/100-optical-2027): **dates re-stated today, verified** | P04; P20 | Barking 26 / 27 Feb 11.5 (+6.8 / +4.6) C; CW 27 Feb 8.8 C | P04 174^ / 177^ vs 163.4; P20 258^ vs 240.2 | yes |
| Wed 3 – Fri 5 Mar | **NEW: N-Dubz, O2 (3–5 Mar, doors 18:30)**; Event Production Show, ExCeL (3–4) | O2 search summary (listing); [ExCeL EPS](https://www.excel.london/whats-on/event-production-show): listed, dates not re-stated | P20; P04 | soft (CW −3.7 / −1.8 / −3.0) | P20 264^ / 264^ / 254^ vs 252.5 | neutral |
| Sat 6 Mar | **NEW: Sarkodie, O2** | O2 search summary: listed | P20 (proximity); P04 | CW 9.0 vs 7.2 C but **−4.4 vs STLY** | **P20 253^ vs 260.8** | **no (−£7.8)**, below STLY |
| Mon 8 – Tue 9 Mar | **NEW: ENHYPEN, O2** | O2 search summary: listed | P04; P20 | Barking 9 Mar 6.5 (+6.5) C | P04 180^ / 181^ vs 178.7 | yes |
| Wed 10 – Thu 11 Mar | Tech Show London (+ Cloud & Cyber Security Expo, DevOps Live), ExCeL | ExCeL: verified 10–11 Mar | P04; P20 | Barking 6.6 / 9.2 vs 4.9 (+4.3 / +4.8) C; CW soft | **P04 178^ / 182^ vs 179.2** | **P04 10 Mar no (−£1.2)**; 11 Mar yes |
| **Fri 12 – Sun 14 Mar** | **C2C, O2 (12–14 Mar)**; **England v Scotland Sat 13 Mar 16:40, Allianz Stadium**; **St Patrick's Festival, Trafalgar Square, Sun 14 Mar 12:00–18:00** | [O2 C2C](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027), [c2c-countrytocountry.com](https://www.c2c-countrytocountry.com/): verified (a stale O2 listing says 16–21 Mar); Six Nations: verified; [GLA St Patrick's](https://www.london.gov.uk/events/st-patricks-day): verified 14 Mar | P20; P04; P13 (St Patrick's has no VENUES entry) | **CW 13.7 / 14.4 / 13.4 vs 6.1 (C)**; SB 7.7 / 8.8 / 7.7 vs 6.5 (+3.8 / +4.4 / +3.8); Barking 6.6–7.9 vs 5.5 | P20 296^ / 295^ / 290^ vs 255.6; P13 (both) 239^ / 240^ / 227^ vs 231.6; P04 185^ / 184^ / 185^ vs 180.4 | P20, P04 yes; **P13 14 Mar no (−£4.6 on each twin)** |
| Tue 16 – Thu 18 Mar | London Book Fair, ExCeL; **NEW: RUSH, O2 (16 / 18 / 21 Mar)** | [ExCeL LBF](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel): verified; RUSH: O2 search summary (listing) | P20; P04 | soft (CW 4.4–6.6 vs 7.8; Barking 2.6–2.7) | P20 241^–259^ vs 271.4 | market soft |
| Fri 19 – Sun 21 Mar | **NEW: MOVE IT, ExCeL (19–21)**; **UFC Fight Night London, O2, Sat 20 Mar (now on the O2 listing; was UNVERIFIED)**; RUSH O2 21 | ExCeL what's on; O2 search summary: listed | P04; P20 | Barking 20 / 21 Mar 8.2 / 9.6 vs 6.6 C (−1.5 / +5.3); CW soft | P04 193^ / 186^ vs 184.4; P20 273^–280^ vs 273.9 | P04 yes |
| Sun 21 Mar | Carabao Cup final, Wembley (kick-off not published) | [EFL key dates](https://www.efl.com/competitions/key-dates/), [Wembley](https://www.wembleystadium.com/events/2027/The-Carabao-Cup-Final-2027): verified 21 Mar | P13 | SB 5.6 vs 9.1: soft | P13 231^ vs 239.2 | market soft |
| Thu 25 – Sat 27 Mar | Last day of spring term 25 Mar; **Easter holidays from Fri 26 Mar** (Camden, Westminster, LBBD; Tower Hamlets from Mon 29); **NEW: Olamide O2 25, Sub Focus O2 26, Sonny Fodera O2 27** | borough pages: verified; O2 acts: search summary (listing) | P20; P13; 13 EW; P04 | C: CW 10.6 / 9.8 / 11.5; SB 12.4 / 15.7 / 14.6 (**+10.2 / +10.2 / +3.5**); N1 19.1 / 18.7; Barking 26–27 Mar 10.4 / 10.6 (+8.1 / +6.4) | P20 299^ / 295^ / 296^ vs 275; P13 261^ / 264^ / 267^ vs 239–241; 13 EW 262^ / 264^ / 263^ vs 244; P04 190^ / 192^ / 194^ vs 187.5 | yes |

**Changes vs 26 Dec (events):**
- **Re-found / upgraded today:** Disney On Ice (O2, to 3 Jan); ExCeL motoring-launch dates (26–28 Feb) and 100% Optical (27 Feb – 1 Mar); UFC Fight Night London (O2, 20 Mar).
- **New listings in the window:** N-Dubz (O2, 3–5 Mar), Sarkodie (6 Mar), ENHYPEN (8–9 Mar), RUSH (16 / 18 / 21 Mar), MOVE IT (ExCeL, 19–21 Mar), Olamide / Sub Focus / Sonny Fodera (25–27 Mar). These come from search summaries only; none drives a proposal.
- **Downgraded to UNVERIFIED today:**
  - Jack Whitehall and BLOK3: the O2 dates conflict (5 Feb vs 30 Jan; "around 16 Jan").
  - Arsenal v Liverpool: the club's own pages conflict (Sat 6 vs Sun 7 Feb).
  - Arsenal v Sabah (27 Jan), Arsenal v Crystal Palace (3 Mar) and Arsenal v Sunderland (20 Mar): not re-checked today.
- **Times now conflicting:** Arsenal v Brentford (19:15 vs 19:30) and Arsenal v Newcastle (17:30 vs 15:00). The dates are fine.
- **Still UNVERIFIED:** Lunar New Year 2027; UEFA Champions League knockout dates; Five Finger Death Punch; Two Door Cinema Club.

## 4. Missed compression, and where our price should differ from the PriceLabs default

**Missed compression (verified event, night compressed by at least +1.0, open, our price at or below F): £61.9 over 15 unit-nights** (26 Dec: £73.7 over 14). **Excluding nights where the market is below STLY, the market-backed gap is £39.0 over 10 unit-nights** (26 Dec £50.7 over 12).

| Ref | Night | Event | Ours vs F | Gap £ | Market night vs F (Δ STLY) | Change vs 26 Dec |
|---|---|---|---|---|---|---|
| **P11** | **Tue 12 Jan** | **Masters snooker** | 144 vs 158.1 | **14.1** | Camden 32.1 vs 29.0 (**+3.8**) | was 12.3; Reyhan's 25 Dec −10% still live |
| P20 | Sat 6 Mar | Sarkodie (O2, listing; proximity) | 253^ vs 260.8 | 7.8 | CW 9.0 vs 7.2 (**−4.4**) | new event; below STLY and proximity only: **no raise** |
| 13 EW | Sun 14 Feb | England v France / Valentine's | 211 vs 218.7 | 7.7 | N1 22.6 vs 19.7 (**−12.8**) | was 6.7; N1 below STLY: **no raise** |
| **P05** | **Sun 14 Feb** | England v France / Valentine's | 398 vs 403.3 | **5.3** | SJW 25.3 vs 23.4 (**+11.8**) | was 6.4 |
| 3090701 | Sat 20 Feb | England v Italy | 182 vs 186.8 | **4.8** | SB 13.8 vs 11.8 (+3.1) | was 7.0 |
| P11 | Sun 3 Jan | Darts final | 146 vs 150.7 | 4.7 | Camden 35.1 vs 29.6 (−5.6) | was 3.9; below STLY |
| P13 / 3090701 | Sun 14 Mar | Day after England v Scotland; C2C; St Patrick's | 227^ / 227^ vs 231.6 | 4.6 / 4.6 | SB 7.7 vs 6.5 (+3.8) | was 5.0 / 5.0 |
| P13 3064856 | Sat 20 Feb | England v Italy | 189 vs 191.6 | 2.6 | SB 13.8 vs 11.8 (+3.1) | was 4.9 |
| P04 | Wed 13 Jan | EAG360 | 122 vs 124.5 | 2.5 | Barking 13.4 vs 12.3 (−2.5) | new (now compressed); below STLY |
| P04 | Wed 10 Feb | Cisco Live | 145 vs 146.4 | 1.4 | Barking 12.5 vs 10.8 (+5.4) | was 0.8 |
| P04 | Wed 10 Mar | Tech Show London | 178^ vs 179.2 | 1.2 | Barking 6.6 vs 4.9 (+4.3) | was 1.6 |
| P04 | Tue 9 Feb | Cisco Live | 146 vs 146.4 | 0.4 | Barking 12.3 vs 10.8 (+7.9) | new (was 145 vs 144.8, cleared) |
| P13 3064856 | Sun 3 Jan | Darts final | 149 vs 149.1 | 0.1 | SB 28.4 vs 22.8 (−11.6) | new after the engine −£11; below STLY |
| P13 3064856 | Sun 14 Feb | England v France | 183 vs 183.0 | 0.0 | SB 15.8 vs 11.8 (+3.8) | reappeared (F rose 182.6 → 183.0) |

**Cleared or out of window since 26 Dec:**
- 13 EW 27 Dec: tonight, outside `prices.csv`.
- P04 14 Jan: 125 vs 124.5.
- P20 27 Jan: no longer compressed; CW −0.5.
- 3090701 14 Feb: 177 vs 176.9.

**Calendar nights (half term), same test: £88.2 over 15 unit-nights** (26 Dec £96.2 over 13).
- Largest gaps: P05 15 / 16 Feb £10.8 / £7.8; 3090701 15 / 16 Feb £9.1 / £9.1; P13 15 / 16 Feb £8.4 / £8.4.
- Excluded because the market is below STLY: 13 EW 15 Feb £9.0 (N1 −12.8), P11 15 Feb £6.3 (Camden −1.2) and P20 16 Feb £4.2 (CW −3.1).
- Part of each gap is the weekday vs weekend shape inside F.

### HIGHER than the PriceLabs default
List deltas are estimates: the current price ÷ the current DSO × the proposed DSO, assuming the uncustomized price holds.
1. **P05 January (a-reyhan-2012), worse since yesterday: Reyhan's 26 Dec save took 4–9 and 12–31 Jan from −8% to −10%.**
   - **4–9 Jan −10% → 0%:** 344 / 330 / 328 / 326 / 331 / 336 (£1,995) → ≈ **382 / 367 / 364 / 362 / 368 / 373 (£2,217, +£222)**. SJW 4-BR is +3.8 / −5.9 / +3.8 / +5.6 / +2.3 / +2.0 vs STLY; P05 is now between £2 under and £15 over P25, and £41–£74 under P50.
   - **25–28 Jan −10% → 0%:** 360 / 333 / 344 / 357 (£1,394) → ≈ **400 / 370 / 382 / 397 (£1,549, +£155)**. SJW is +3.2 / +8.8 / +9.5 / +3.2.
   - **Hold 22–24 Jan** (−11.5 / −6.4 / −8.6). 21 Jan (+17.3, 403 vs P50 395) is optional.
   - This goes to Corentin as confirm or revert (a-reyhan-2312 style). Upper bound +£377 list.
2. **P13, both twins (a-reyhan-1612 / a-reyhan-2012), new today: Reyhan's 26 Dec 8–9 Jan and 15–31 Jan −8%.**
   - Shepherd's Bush 2-BR is above STLY on every one of these nights (+2.2 to +14.0).
   - Revert to **−5% on 3064856 and −6% on 3090701** (keeps the twins distinct; stays under the quality line from a-reyhan-1612).
   - 8–9 Jan: 152 / 151 → ≈ 157 / 156; 182 / 181 → ≈ 186 / 185 (+£18).
   - 15–31 Jan: £2,878 → ≈ £2,972 (+£94) on 3064856; £2,844 → ≈ £2,906 (+£62) on 3090701.
   - Total ≈ **+£174 list**.
3. **P11 10–13 Jan (Masters snooker): Reyhan's −10% → 0%, unchanged call.** 145 / 134 / 144 / 142 → ≈ **161 / 149 / 160 / 158 (+£63)**.
   - Camden 2-BR is +3.8 / +1.4 / +3.8 / +3.3 vs STLY, and every night is under the 2-BR P25 (158 / 152 / 158 / 156).
   - 12 Jan is the largest single missed-compression gap (£14.1).
   - Hold 14 Jan (−3.5). 3–9 Jan: Camden is −3.1 to −11.7 vs STLY, so the market does not support undoing that cut; a-discount-cut decides.
4. **P04 18–20 Feb (half term + Charli XCX), unchanged call, stronger today.** Barking 2-BR is 30.8 / 30.8 / 29.5% (**+24.1 / +23.8 / +22.2**). P04 is at 168 / 168 / 169, **under the 2-BR P50 (182 / 184 / 177)**. Reyhan's −5% → +5% gives ≈ **186 / 186 / 187 (+£53)**, still under P75 (227 / 226 / 221). This is in a-reyhan-2012.
5. **P20 (a-p20-dec-0212 / a-reyhan-1912), narrowed by the new booking:**
   - **3–6 Jan −10% → 0%:** 219 / 221 / 205 / 204 → ≈ **243 / 246 / 228 / 227 (+£94)**. CW is **+7.8 / +3.8 / +4.9 / +2.7** vs STLY; 3 Jan is compressed.
   - **16 Jan −8% → 0%:** 213 → ≈ 232 (+£19). CW +2.7 (aespa).
   - **17–21 Jan is now sold** (moot).
   - **Drop the 27 Jan ask** (CW −0.5, no compression). 7 Jan (−3.7) and 22–23 Jan (−4.2 / −0.6): the market gives no case, so the comp call decides.
6. **P05 13–18 Feb (t-p05-valentine-2211 / t-feb-compression-2312), unchanged.**
   - SJW 4-BR is 28.0 / 25.3 / 22.6 / 23.5 / 23.5 / 24.1% (+17.2 / +11.8 / +6.0 / +2.5 / +1.9 / +0.4).
   - P05 is at 421 / 398 / 395 / 398 / 402 / 401, **6–13% under the 4-BR P50 (432–463)**.
   - 13–16 Feb −2% → +10% is supported. 17–18 Feb −2% → +3% gives ≈ 423 / 422 (+£41).
7. **P13 February (t-feb-compression-2312), unchanged:**
   - 15–16 Feb +5% on both twins: 181 / 181 → ≈ 190 / 190 and 175 / 175 → ≈ 184 / 184 (+£36). SB +6.4 / +2.0.
   - 20 Feb +5% on both twins: 189 → ≈ 198 and 182 → ≈ 191 (+£18).
   - 14 Mar: 227^ → ≈ 232 on each twin (+£10), optional.
8. **Small, no separate DSO:** P04 9 / 10 Feb and 10 Mar (£0.4–£1.4), inside a-reyhan-2012 / a-p04-dec-0912.

### LOWER than the PriceLabs default / recognise
- **P12 27 Dec +15% min 1 (numbers only):** Mile End tonight is 60.2% (−22.1 vs STLY). The market does not back a premium tonight. Fact for a-p12-handback-0412.
- **P05 22–24 Jan −10%:** consistent with the market (−11.5 / −6.4 / −8.6). Hold.
- **13 EW / 19 EW February:** N1 is −10 to −15 vs STLY across 13–20 Feb. Do not raise on event grounds, even where the fortnight test flags a gap.
- **P20 6 Mar (Sarkodie):** CW −4.4 vs STLY. No raise.

**Hold:** 13 EW 28 Dec £270 and 19 EW 30 Dec £338 (over F and over P75, N1 −1.8 / −3.4); P20 12–14 Mar (296^–290^ vs F 255.6); P20 8–12 Feb; P20 29–30 Jan; P13 12–13 Mar; P04 C2C; P13 / P20 / P04 / 13 EW 25–27 Mar (already over F). **P04 1–27 Mar min stay is 7** on every night in the ^ pull (C2C weekend included); I note it for the min-stay owner (t-gapfill-2012) and do not price it here.

**Sum of the higher proposals (list, estimates):** P05 Jan £377 + P13 Jan £174 + P11 £63 + P04 £53 + P20 £113 + P05 Feb £41 + P13 Feb £54 = **£875 list**, before occupancy and channel factors (26 Dec £419). The P05 and P13 January items are new or larger because of Reyhan's 26 Dec 19:56Z saves. SEG's £59 is gone (sold), and P20 is smaller (17–21 Jan sold). This is not an expected-revenue figure.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). There is no Market Dashboard and no Competitor Listings, and `get_listing_neighborhood_market` returns no own price. After 25 Feb we have own prices only for P20, both P13 twins, P04 and 13 EW (^); P05, P11 and SEG have none.
2. **Not pulled:** P01, P03, P08, P14, P02 / P07 / P09 / P10 (`pl_kpis` only). 3090701 uses the P13 market. P15–P19 are not in PriceLabs.
3. **Tonight (27 Dec):** our prices are NOT CHECKED (`prices.csv` starts 28 Dec). Whether P12 / P11 / 13 EW sold 26 or 27 Dec is also NOT CHECKED here.
4. **Event sources:** WebSearch summaries of official domains only; www.theo2.co.uk could not be fetched (the host has to be allowed in the session's network settings). UNVERIFIED: Jack Whitehall / BLOK3 dates, Arsenal v Liverpool date, Arsenal 27 Jan / 3 Mar / 20 Mar, Lunar New Year 2027, UCL knockout dates, Five Finger Death Punch and Two Door Cinema Club. The new O2 March acts are listings from search summaries. Kick-offs are TBC or conflicting: Carabao Cup, Arsenal v Brentford, Arsenal v Newcastle, Arsenal 20 Feb. No attendance figures are used.
5. **Engine causes:** no `reason` pull. These are NOT CHECKED: P06 +£450 after the booking registered; P05 10 Jan −£61 and 29 Dec −£191; P13 3–7 Jan −£9 to −£10; the CW 16 / 23 / 28 Jan −2.5 occupancy drops. The DSO estimates assume the uncustomized price holds.
6. **P20 17–21 Jan** still shows open in PriceLabs (pushed before the booking). The Airbnb breakdown of the 0.850 paid ratio is NOT CHECKED (a-airbnb-rules).
7. **SEG 29 Dec – 2 Jan:** sold per PriceLabs. Channel, dates and paid amount are for the Smoobu GET (other agents).
8. **Process:** two PriceLabs `get_user_logs` calls (group, account) were sent in one message, against the one-call-per-message rule. Both were read-only and returned 0 rows.
9. **Thin or notional fortnights:** February F is n13 for P05, P11 and SEG. Many EW nights are booked (notional). The 25–27 Mar F is n7–n9 (window edge).
