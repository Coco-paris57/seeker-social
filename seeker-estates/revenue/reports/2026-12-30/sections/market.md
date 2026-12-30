# Market & demand calendar: run D = 2026-12-30 (window 31 Dec 2026 – 30 Mar 2027, plus P05 16–30 Apr)

## Sources and method
- **Policy read first.** I do not raise anything `data/policy.json` already settles: the P02/P03/P06/P07 blocks, the P14 setup, P13 = one flat, the 15% / 20% stay discounts, the Visibility Booster, and the Booking.com markup and stacked promotions. P06, P12 and P14 are reported as numbers only and are left out of missed compression.
- **PriceLabs: 17 read-only calls between about 06:57Z and 07:01Z, one per message (none in parallel).**
  - **Nine `get_listing_neighborhood_market` calls:** 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (SEG), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 2699998 (P12) and 3288517 (P06). Every call returned HTTP 200 from Nearby Listings (airbnb), with 350 listings and bedroom bands. Daily series now start on 30 Dec.
    - **19 EW (3593001) was not pulled today.** Its payload was byte-identical to 13 EW on 27, 28 and 29 Dec, so it uses the 13 EW pull, and its `market.csv` row says so.
    - **The tool gave what was needed, so nothing is carried from 29 Dec.**
  - **Three `get_user_logs` calls** (listing, group and account, 29–30 Dec).
  - **Four `get_listing_prices` calls:** P20, P04 and 3064856 for 28 Feb – 30 Mar, and P05 for 16–30 Apr.
  - **Three `reason=true` single-night reads:** SEG 4 Jan, P11 12 Jan and P04 12 Jan. These answer the OBA question.
  - `prices.csv` ends on 28 Feb, so figures after that are marked ^ and use the API `price` field.
- **`data/snapshots/2026-12-30/market.csv`:** 10 rows, with the same columns and method as 29 Dec and the source on every row.
  - p25–p90 = Summary Table Base Price for the bedroom band.
  - occ = `pl_kpis` 30 Dec `market_occupancy_next_30/60`.
  - adr = mean daily Median Booked Price, 30 Dec – 28 Jan.
- **Fortnight test (unchanged):**
  - F = mean `pricelabs_price` over the nights within ±7 days. It leaves out the event block, and also 30 Dec – 2 Jan unless the event falls in that period.
  - A night counts as compressed (C) when the bedroom-matched market is at least +1.0 pt over the fortnight's mean market occupancy.
  - Scripts: `/tmp/claude-0/s/091863761857/scratchpad/market30/scripts/` (`ev.py` writes `../ev_out.txt`; also `win2.py`, `prop.py`, `per.py`, `dod.py`, `mkmarket.py`).
- **Smoobu stored price = `pricelabs_price` on every night checked today.**
  - Yesterday's P04 27 Feb `price` vs Your Price artefact (149 / 176) is gone: it is 140 / 140.
  - In the ^ pulls, user_price ("Your Price") runs £0–£10 over `price`. For example, P04 28 Feb is 150 / 160.

## 1. Submarket table
- **Market occ** = `market.csv` `market_occ_30/60` (source: PriceLabs Nearby Listings via `pl_kpis` 30 Dec).
- **Prices** = `market.csv` p25 / **p50** / p75 / p90 (Summary Table Base Price, bedroom band, n).
- **Our occ** = `pl_kpis` 30 Dec `occupancy_next_30/60`.
- **Brackets** = 29 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 | 1 | 35 / 27% (36 / 27) | 142 / **174** / 207 / 246 (192) | 174 | 13 EW 100 / 68% (97 / 68); 19 EW 97 / 88% |
| Camden | P11 | 2 | 31 / 26% (32 / 26) | 225 / **290** / 331 / 362 (172) | 288 | 23 / 22% (17 / 18) |
| Shepherd's Bush | P13 (both twins) | 2 | 26 / 20% (28 / 21) | 180 / **213** / 259 / 355 (117) | 214 | 17 / 8% (20 / 10) |
| St John's Wood | P05 | 4 | 33 / 26% (36 / 27) | 448 / **565** / 692 / 967 (94) | 562 | 50 / 40% (53 / 42) |
| NW8 | SEG 3588993 | 3 | 29 / 22% (31 / 23) | 315 / **390** / 492 / 701 (144) | 389 | 13 / 7% (17 / 8) |
| Barking | P04 | 2 | 17 / 12% (18 / 13) | 143 / **174** / 225 / 281 (86) | 174 | **47 / 23% (30 / 15)** |
| Canary Wharf | P20 | 2 | 25 / 17% (27 / 18) | 205 / **248** / 321 / 404 (154) | 249 | 60 / 50% (63 / 50) |
| Mile End (numbers only) | P12 | 2 | 31 / 22% (32 / 23) | 163 / **206** / 243 / 302 (124) | 204 | **53 / 65% (30 / 15)** |
| Marylebone (numbers only) | P06 | 2 | 34 / 26% (37 / 28) | 327 / **420** / 525 / 669 (227) | 418 | 47 / 68% (50 / 68) |
| Bayswater (block) | P03 | – | 38 / 31% (`pl_kpis` channex) | not pulled | – | 100%† |
| Islington (Emirates) | P08 | – | 37 / 29% (`pl_kpis` only) | not pulled | – | 100%† |
| Canary Wharf | P01 | – | 25 / 18% (`pl_kpis` only) | not pulled | – | 100%† |
| Primrose Hill (numbers only) | P14 | 1 | 25 / 21% (`pl_kpis` only) | not pulled | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 31/26, 22/16, 24/17, 21/14 | not pulled | – | 100%† |

† Handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs, so there is no market data for them. Market 30-day occupancy fell 1–3 pts everywhere because the window rolled past New Year's Eve; P50 moved by £2 or less.

### Demand by period (30 Dec pull), with pickup vs 29 Dec
Cell = mean market occupancy (Δ STLY), mean P50, [pickup pts, P50 change £].

| Submarket (ref) | Tonight 30 Dec | 31 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–28 Mar | 18–24 Apr |
|---|---|---|---|---|---|---|
| N1 1-BR (EW) | 79.4% (−5.8) £199 [+1.4] | 71.5% (−1.6) £193 | 35.7% (−3.6) £150 [0.0, +1.0] | 19.7% (**−13.7**) £153 [−0.4] | 16.2% (−4.6) £165 | 15.2% (+0.7) £187 |
| Camden 2-BR (P11) | 85.5% (−6.7) £388 [+1.8] | 84.7% (+9.1) £331 [+3.2] | 31.2% (+1.2) £210 [**+2.2**, −1.4] | 18.5% (+6.4) £234 [+0.8] | 13.6% (+9.2) £257 | 19.5% (+8.3) £293 |
| Shepherd's Bush 2-BR (P13) | 76.9% (+0.3) £294 [+3.8, +4.2] | 70.2% (+4.4) £262 | 24.6% (**+8.7**) £180 [−0.2] | 14.2% (+4.0) £183 [+0.3] | 7.9% (+4.0) £200 [−0.7] | 16.2% (+9.0) £234 [+1.7] |
| St John's Wood 4-BR (P05) | 85.9% (+3.5) £832 [+1.3] | 76.2% (−3.2) £726 [+1.4] | 29.0% (+2.2) £398 [+0.1] | 21.2% (+6.6) £450 [0.0] | 19.4% (+8.5) £524 [0.0, +2.3] | **27.7% (+16.4) £622** [+1.1] |
| NW8 3-BR (SEG) | 76.1% (−5.5) £520 | 72.6% (+3.6) £493 | 30.1% (+1.8) £300 [+0.2] | 19.9% (+1.9) £300 [+0.5] | 19.0% (+8.9) £357 [−0.3, +2.3] | 20.7% (+4.5) £411 |
| Barking 2-BR (P04) | 59.7% (−18.3) £191 [+2.3] | 54.7% (−0.7) £194 [+0.8] | 13.7% (−1.6) £162 [+0.4, +1.5] | 11.8% (+2.6) £168 [+0.2] | 6.7% (+2.5) £169 | 10.0% (+6.9) £180 |
| Canary Wharf 2-BR (P20) | 77.2% (−10.8) £277 | 75.5% (+9.2) £276 [+1.4] | 16.3% (−1.6) £206 [−0.3, +2.1] | 7.4% (−2.3) £211 | 7.4% (−2.7) £236 | 12.9% (+8.3) £284 |
| Mile End 2-BR (P12) | 70.6% (−11.4) £251 [+1.2] | 63.0% (−4.2) £236 | 22.8% (−6.6) £175 [+0.6, +2.1] | 14.7% (+2.2) £181 [+0.8, +2.3] | 10.9% (+3.7) £204 | 16.0% (+7.2) £230 |
| Marylebone 2-BR (P06) | 81.6% (−1.0) £547 [+2.6, +4.7] | 77.1% (+9.4) £463 | 29.6% (+4.6) £301 [+0.4, −2.0] | 18.4% (+4.8) £328 | 15.0% (+5.9) £372 | 17.0% (+7.5) £462 |

**What the table shows:**
- **The forward market did not soften overnight.**
  - The largest pickups were Camden 14–16 Jan (+2.9 each, Masters week), Barking 14–16 Jan (+1.5 / +1.5 / +2.8; EAG360 / Anirudh / aespa), SB 8–12 Feb (+2.9 to +3.0), NW8 19–22 Feb (+2.2 to +3.1) and SJW 13 Feb (+1.3).
  - The largest single falls are under 2.5 pts (SB 5 Mar −2.3; NW8 26–28 Mar −2.0).
- **Shepherd's Bush is still the strongest forward market:**
  - January is +8.7 vs STLY, and 6 Jan – 12 Feb runs +3.1 to +18.6 on every night.
  - 1–6 Feb runs +14.4 to +18.6.
- **N1 February stays the weak spot (−13.7 vs STLY).**
- **London Marathon (P05, outside the 90 days):** SJW 4-BR 18–24 Apr is +16.4 vs STLY (§3).

## 2. What changed since 29 Dec: user edits, engine, bookings
**User logs from 29 Dec 00:00Z to 30 Dec: 31 listing entries, 0 group, 0 account.**
- **Every entry was a save by Reyhan between 22:05:25Z and 22:11:34Z on 29 Dec, from one IP address on one login.**
- **So push wave (b) on 29 Dec 22:06–22:11Z was a save, not a booking refresh or the automatic job.** Each listing's `last_refreshed_at` falls within seconds of its saves: P13 22:06:02Z, P05 22:07:16Z, P20 22:09:16Z, P04 22:10:08Z and SEG 22:11:06Z.
- **The PriceLabs auditor agrees:** 31 date-specific saves, all deeper cuts, about −£2,817 on the 60-night files.
- **The saves deepen almost every discount the last three reports asked to cut, and add new ones into February and March:**

| Listing | Saved 29 Dec (DSO, min stay) | Was (open actions) | Market on those nights (Δ STLY) | Read |
|---|---|---|---|---|
| **P13 3064856 + copied to 3090701 and the Vrbo copy** | 3–7 Jan −10% min 2; **3–31 Jan −10% min 3; 1–28 Feb −8% min 3** | 8–9 and 15–31 Jan −8% (a-reyhan-2712); ask was 0% / −1% (a-reyhan-1612) | SB **+0.3 to +16.8 on 4–31 Jan** (3 Jan −6.9); **1–12 Feb +3.1 to +18.6** | **Against the strongest market in the book.** 3064856 3–13 Jan is now 124–131, £10–£24 under the 2-BR P25 (140–152). 3090701 again copies the parent (t-p13-parent-2712) |
| **P05** | **4–7 Jan −20%**, 10–11 Jan −10%, **21–28 Jan −20%**, 2–3 Feb −12%, **11–25 Feb −8%** (all min 2–3) | 4–7 / 24–28 Jan −15%, 2–3 Feb −8%, 11–25 Feb −1% (a-reyhan-2812) | SJW 4 / 6 / 7 Jan +1.9 / −0.7 / +2.7; 25–27 Jan +2.0 / +6.4 / +8.3; **11–14 Feb +15.8 / +18.0 / +15.8 / +7.9** | 4–7 Jan sit **£36–£51 under P25**; 25–27 Jan sit at P25. **Valentine (t-p05-valentine-2211) now runs the other way: 13–14 Feb are 395 / 371 (were 425 / 401)** |
| **SEG** | **2–30 Jan −8% min 3**; 31 Jan – 28 Feb −6%; 1–31 Mar −2% | 2–30 Jan −5% (t-seg-cancel-2712: revert) | NW8 2–6 Jan +4.0 / +7.3 / **+13.0** / +7.0 / +4.0; **31 Jan – 13 Feb +0.3 to +15.9**; March +8.9 | Against the market, and on top of OBA −20% (below) |
| **P20** | **3–5 Jan −15% min 3**; 17–27 Jan −10% min 3; 1–17 Feb −8% min 4; 20–21 Feb min 2 | 3–7 Jan −10% (a-p20-dec-0212: 3–5 Jan → 0%) | CW 3–5 Jan **+9.4 / +4.4 / +6.3**; 17–27 Jan −0.7 to −9.6; 1–17 Feb mostly −0.7 to −7.1 (8–9 Feb +2.3 / +2.0) | 3–5 Jan against the market. 17–27 Jan and February are with it |
| **P04** | **4–31 Jan −15% min 3** (18–20 Jan −5% min 2); **1–28 Feb −10% min 4**; 1–31 Mar −2% min 4 | 4–31 Jan −10%, 1–17 Feb −5%, 18–20 Feb ask +5% (a-p04-dec-0912) | Barking 4–13 Jan −2.5 to −13.9; **8–10 Feb +9.3 / +8.1 / +5.5; 18–20 Feb +24.8 / +24.4 / +22.8; 26–27 Feb +7.0 / +4.7** | With the market on 4–13 and 29–31 Jan. **Against it on the February event nights.** 18–20 Feb fell 164 / 164 / 167 → 153 / 154 / 156, under the 2-BR P50 (183 / 190 / 182) |
| 13 EW | 1–31 Mar −2% | – | N1 March −4.6 | With the market; recognise |
| 19 EW | 21 Feb – 31 Mar −5% | – | N1 21–28 Feb −12.9 to −18.7 | With the market. 222–252 is still over P75 (about 186–194); recognise |
| P06 (numbers only) | **MIN PRICE 200 → 185 (22:07:53Z)**; 4–10 Jan −8%, 11–12 Jan −5%, 21–30 Jan −5% | −2% (a-p06-reopen-0912) | Marylebone 4–12 Jan −2.2 to +9.8; 21–30 Jan +3.1 to +10.7 | This answers who made the saved change in ctx (b): Reyhan, 29 Dec 22:07:53Z. Engine −£162 on 19 open nights |

**Engine and save effect on open nights, 29 → 30 Dec (`prices.csv`):**
- P05 −£859 on 36 nights; SEG −£544 on 57; P13 3064856 −£530 on 56 and 3090701 −£466 on 55; P06 −£162; P04 −£136 net; P20 −£7; P11 −£8.
- **P04 rose on 14 and 18–20 Jan** (123 → 145; 121 / 122 / 125 → 160 / 160 / 164). The 18–20 Jan DSO was eased to −5%. The 14 Jan rise came after the new 21–26 Jan booking (cause NOT CHECKED).
- P12 rose +£302 on 22 nights after the 31-night booking.

**OBA (t-pl-1819dec-0412): still −20% on all three, read today with `reason=true`:**

| Night | Uncustomized | After OBA −20% | After DSO | Price (Your Price) | Market (Δ STLY) | Against the market? |
|---|---|---|---|---|---|---|
| SEG Mon 4 Jan | 344 | 275 | −8% → 253 | 253 (263) | NW8 3-BR +13.0; `nhood_occ` 37% | **Yes**: SEG is £48 under P50 (301) and £21 over P25 (232) on the strongest NW8 night of the week |
| P11 Tue 12 Jan | 193 | 155 | −10% → 139 | 139 (139) | Camden +4.9 (Masters); `nhood_occ` 27% | **Yes**: £19 under P25 (158). The engine's demand factor reads −5% here |
| P04 Tue 12 Jan | 165 | 132 | −15% → 112 | 112 (118) | Barking −8.2; `nhood_occ` 10% | No: with the market on this night. OBA plus DSO take £53 off (−32%), which leaves P04 £20 under P25 (132) |

- **P11's new 15–18 Jan booking did not lift OBA on 12 Jan.** P11 next_30 is 23% vs a market at 31%.
- **Why the engine sits at −20% is still NOT CHECKED** (the question to PriceLabs is open).

**Bookings (market side):**
- **P12 20 Jan – 20 Feb (31 n, Booking.com).** Mile End 2-BR on those nights runs −6.6 (January) and +2.2 (February) vs STLY. For the handback call this is a numbers-only note: the booking takes 31 of P12's open nights out of the market test.
- **P04 21–26 Jan** lands on Barking +4.0 / +8.4 / +1.3 / −3.6 / +1.2.
- **P11 15–18 Jan** lands on Masters nights, Camden +3.6 / +2.4 / −1.4.
- **EW19 30 Dec (tonight):** `prices.csv` starts 31 Dec. `pl_kpis` next_7 is 86% (6 of 7). That fits 30 Dec still unsold before the 31 Dec arrival, but this is an estimate (NOT CHECKED). N1 1-BR tonight is 79.4% (−5.8), P50 £199.

## 3. Demand calendar, 31 Dec 2026 – 30 Mar 2027 (+ P05 April)
**Re-checked 30 Dec 2026, about 07:00–07:03Z, with WebSearch limited to the official domain named.**
- WebFetch to wst.tv failed again (`ENOTFOUND`), so these are search summaries of official pages, not full page reads.
- Attendance is used only where the source states it: the London Marathon's "100,000 People", about 45,000 on Saturday and 55,000 on Sunday. WST's "over 2,600" is a capacity figure, not attendance.
- VENUES (`seeker-estates/build/properties.py`): O2 → P01 / P09 / P07 / P04; ExCeL → P01 / P04 / P07 / P15; Alexandra Palace → P08 / P11; Twickenham → P18 / P10 / P13 / P16; Wembley → P10 / P13 / P02; Emirates → P08.
- Proximity mappings (mine, not in VENUES): P20 → O2 / ExCeL; 13 / 19 EW → Emirates / Alexandra Palace; P05 → London Marathon.
- Column key: "Mkt" = market occupancy on the night (Δ STLY) vs the fortnight market mean. "Ours vs F" = our price vs the surrounding fortnight's average (O = open, b = booked).

| Dates | Event, venue | Source (checked 30 Dec) | Units | Mkt / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| Thu 31 Dec | NYE fireworks (ticketed, sold out) | [GLA NYE 2026](https://www.london.gov.uk/events/london-new-years-eve-2026): verified | all tested units booked | compression everywhere, e.g. CW 82.1 (+8.2), Camden 89.5 (+5.1) | booked | n/a |
| Fri 1 – Sat 2 Jan | Darts QF / SF (SF Sat 2 Jan 19:30); Arsenal v Ipswich, Sat 2 Jan 15:00 | [PDC session times](https://www.pdc.tv/wcfaq/session-times); [Arsenal January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr): verified | **SEG 2 Jan open** (min 3) | NW8 54.0 (+4.0) vs 42.3 C | SEG 368 vs 271.6 | yes (−£10 overnight) |
| **Sun 3 Jan** | **Darts final 20:00** (doors 18:30); spring term starts Mon 4 Jan | PDC session times; [Camden term dates](https://www.camden.gov.uk/term-dates): verified | P11, P20, P13 x2, SEG open | all C: Camden 39.6 (−5.4) vs 33.1; CW 36.6 (**+9.4**) vs 21.5; SB 35.1 (−6.9) vs 28.6; NW8 43.2 (+7.3) vs 35.5 | **P11 138 vs 145.7**; P20 205 vs 202.0; P13 129 vs 127.9; 3090701 154 vs 153.4; SEG 260 vs 240.0 | P20 and SEG yes (but both cut overnight, §2); P13 x2 by +£0.6 to +£1.1; **P11 no (−£7.7)**, and Camden is below STLY |
| Tue 5 Jan | Arsenal v Brentford | Arsenal: date verified; time conflicts (19:15 vs 19:30) | 13 / 19 EW booked | N1 40.4 (−1.6): none | – | – |
| **Sun 10 – Sun 17 Jan** | **Masters snooker, Alexandra Palace** (Wilson v O'Sullivan Wed 13 Jan 19:00) | [WST Masters 2027](https://www.wst.tv/tickets/masters-tickets-2027/), [Ally Pally](https://www.alexandrapalace.com/whats-on/johnstones-paint-masters-snooker-2027/): verified 10–17 Jan (Ally Pally's stray "23 Jan" not used) | P11 (VENUES; 15–17 Jan now booked); EW booked | Camden C on 12 / 15 / 16 Jan (34.0 / 35.0 / 36.5 vs 32.1); 10–13 Jan **+2.6 / +1.0 / +4.9 / +5.4** vs STLY | **P11 10–14 Jan 137 / 133 / 139 / 140 / 142 vs F 155.9** | **12 Jan no (−£16.9)**; 15–16 Jan booked |
| Tue 12 – Thu 14 Jan | EAG360, ExCeL | [ExCeL what's on](https://www.excel.london/whats-on): listing only (no detail page) | P04 (P20 booked) | **Barking 14 Jan 22.5 (+10.9) C**; 12–13 Jan soft (−8.2 / −2.5) | P04 112 / 114 / **145** vs 130.4 | yes on 14 Jan (now +£14.6) |
| Fri 15 / Sat 16 Jan | Anirudh (15), aespa (16), O2 | [O2 Anirudh](https://www.theo2.co.uk/events/detail/anirudh-2027), [O2 aespa](https://www.theo2.co.uk/events/detail/aespa-2027): verified (doors 18:30) | P04 booked; **P20 16 Jan open** | CW 16 Jan 14.6 (−0.6) vs 13.8: **not compressed now** (was C) | **P20 300 vs 217.3** (Reyhan's +50%) | over-priced vs P75 269 (§4) |
| Sat 23 – Sun 24 Jan | MegaCon Live, ExCeL; Arsenal v Newcastle Sat 23 (17:30 per club news; help page 15:00) | [ExCeL MegaCon](https://www.excel.london/visitor/whats-on/megacon-live) (verified 29 Dec, not re-read today); Arsenal January | P04 booked; P20 | CW 23 Jan 13.3 (−2.2) C; 24 Jan soft | P20 239 / 212 vs 232.3 | yes on 23 Jan |
| Wed 27 – Thu 28 Jan | Festival of Genomics, ExCeL | [ExCeL Genomics](https://www.excel.london/visitor/whats-on/the-festival-of-genomics-biodata-2027) (verified 29 Dec, not re-read today) | P20; P04 | none: CW 9.6 / 10.4 vs 9.6; Barking 7.5 | P20 223 / 235 vs 224.4 | market soft |
| Fri 29 / Sat 30 Jan | BLOK3 (29), Jack Whitehall (30), O2 | **UNVERIFIED**: O2 pages conflict (BLOK3 29 vs 16 Jan; **Whitehall now 30 Jan vs 9–10 Jan**) | P20; P04 | CW C on both; Barking 30 Jan −5.0 | P20 253 / 250 vs 223; P04 128 / 128 vs 137 | not tested (unverified) |
| Sun 7 Feb (or Sat 6) | Arsenal v Liverpool | **UNVERIFIED**: club news says Sun 7 Feb 16:30; help / hospitality pages say Sat 6 Feb 15:00 | EW booked | – | – | – |
| Mon 8 – Fri 12 Feb | Cisco Live, ExCeL (whole venue; Sun 7 Feb opening slot 12:00–18:30) | [ExCeL Cisco Live](https://www.excel.london/visitor/whats-on/cisco-live-2027): verified | P04; P20 | **Barking 8–10 Feb +9.3 / +8.1 / +5.5**, C on 8 / 10 / 12; CW C on 8 Feb only | P04 138 / 137 / 136 / 134 / 144 vs 136.4; P20 236 / 224 / 223 / 223 / 249 vs 232.9 | **P04 10 Feb no (−£0.4)**; P04 sits under the 2-BR P25 (136–142) on all five nights |
| Sat 13 Feb | Valentine's eve | calendar date | all open | SJW **29.3 (+15.8)**; Camden 24.8 (+5.9); NW8 24.2 (+2.5) | over F on 9 of 9 units | yes, but P05 lost £30 to the 11–25 Feb −8% |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium (Twickenham)**; Valentine's Day | [Six Nations round guide](https://www.sixnationsrugby.com/en/m6n/news/fixtures-round-by-round-guide-to-every-match-2027-six-nations), [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027): verified | P13 (VENUES); all open | **SB 18.4 (+4.4) vs 13.8 C**; SJW 24.1 (**+7.9**) vs 22.3 C; N1 22.6 (**−14.6**) C | P13 176 vs 176.3; 3090701 174 vs 174.2; **P05 371 vs 383.5**; 13 EW 198 vs 203.6 | **P05 no (−£12.5)**; P13 x2 no (−£0.2 to −£0.3); 13 EW no, but N1 is −14.6 |
| **Mon 15 – Fri 19 Feb** | February half term | [Camden term dates](https://www.camden.gov.uk/term-dates): verified 15–19 Feb (Tower Hamlets / LBBD / Westminster pages found, not re-read) | all open | **Barking Thu–Fri 31.6 / 31.6 (+24.8 / +24.4)** vs 12.1; SB Mon–Tue 19.4 / 16.3 (+4.0 / 0.0); Camden Thu–Fri +4.6 / +10.6; NW8 Fri +3.5 | see §4 | yes on Barking Thu–Fri, Camden Thu–Fri, NW8 Fri; **no on SB Mon (−£1.1 / −£2.1)** |
| **Fri 19 – Sat 20 Feb** | **Charli XCX, O2** (doors 18:30) | [O2 Charli XCX](https://www.theo2.co.uk/events/detail/charli-xcx-2027): verified 19–20 Feb (stale O2 pages list 24 Feb and 3–5 Mar; not used) | P04; P20 | **Barking 31.6 / 30.3 (+24.4 / +22.8) vs 11.0**; CW 11.2 / 12.6 (+2.9 / +4.4) vs 7.3 | P04 154 / 156 vs 136.7; P20 273 / 268 vs 246.4 | yes, **but P04 fell £10–£11 and is £26–£36 under the 2-BR P50 (190 / 182)** |
| Sat 20 Feb | England v Italy 16:40, Allianz Stadium; Arsenal v Fulham 12:30 (20:00 if Arsenal are away in the UCL KPO that week) | [Six Nations England v Italy](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up); [Arsenal February](https://www.arsenal.com/news/february-premier-league-fixtures-confirmed-alevp6m1ypfl): verified | P13; 13 EW | **no compression now**: SB 13.3 (−2.8) vs 12.7 (+0.6); N1 −17.6 | P13 181 vs 178.0 | n/a (market soft) |
| Fri 26 – Sun 28 Feb | Motorsport Expo, London International Motor Show, Car Culture UK | [ExCeL motoring launches](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027): verified 26–28 Feb | P04; P20 booked 26–27 | Barking 26 / 27 Feb 11.8 / 11.8 (+7.0 / +4.7) C vs 9.7 | **P04 137 / 140 / 150 vs F 155.3** | **no on both nights (−£18.3 / −£15.3)**. Against the preceding week alone (19–25 Feb mean 139.4), the gap is −£2.4 / +£0.6 |
| Wed 3 – Fri 5 Mar | N-Dubz, O2 (3–5); Event Production Show, ExCeL (3–4) | ExCeL EPS (verified today in the ExCeL listing); N-Dubz O2 listing (verified 29 Dec, not re-read) | P20; P04 | soft: CW −5.3 / −3.4 / −4.6 (5 Mar C on fortnight) | P20 254^ / 260^ / 250^ vs 252.9 | 5 Mar no (−£2.9), market below STLY |
| Sat 6 Mar | Sarkodie, O2 | O2 listing (verified 29 Dec, not re-read) | P20; P04 | CW 9.7 vs 7.1 C, **−3.8 vs STLY** | P20 254^ vs 256.2 | no (−£2.2); market below STLY |
| Wed 10 – Thu 11 Mar | Tech Show London, ExCeL | ExCeL listing: verified 10–11 Mar | P04; P20 | Barking 6.7 / 9.2 (+4.3 / +4.7) vs 4.9 C | **P04 173^ / 179^ vs 174.1** | **P04 10 Mar no (−£1.1)**; 11 Mar yes |
| **Fri 12 – Sun 14 Mar** | **C2C, O2 (12–14 Mar)**; **England v Scotland Sat 13 Mar 16:40, Allianz Stadium**; St Patrick's Festival Sun 14 Mar | [O2 C2C](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027), [c2c-countrytocountry.com](https://www.c2c-countrytocountry.com/): verified; [England v Scotland](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-scotland-13032027-1640/build-up): verified (ticketing page: time approximate); St Patrick's: GLA, verified 29 Dec, not re-read | P20; P04; P13 | **CW 12.9 / 13.5 / 12.6 vs 6.3 (C)** but −1.4 / −4.0 / −1.9 vs STLY; SB 13 Mar 7.6 (+1.1) C | P20 292^ / 291^ / 289^ vs 252.2; P13 238^ / 239^ / 227^ vs 230.0; P04 179^ x3 vs 175.7 | yes (P20 +£37–£40; P13 13 Mar +£9; P04 12 Mar +£3) |
| Tue 16 – Thu 18 Mar | London Book Fair, ExCeL | ExCeL listing: verified 16–18 Mar | P20; P04 | soft (CW 4.4–7.2 vs 7.7; Barking 2.6–2.7 vs 7.8) | P20 237^–256^ vs 268.4 | market soft |
| Fri 19 – Sun 21 Mar | MOVE IT, ExCeL (19–21) | ExCeL listing: verified | P04; P20 | Barking 20 / 21 Mar 10.7 / 12.0 vs 7.1 C (+0.9 / +7.7); CW soft | P04 187^ / 182^ vs 180.1 | P04 yes |
| Sun 21 Mar | Carabao Cup final, Wembley (finalists and kick-off TBC) | [EFL key dates](https://www.efl.com/competitions/key-dates/), [Wembley](https://www.wembleystadium.com/events/2027/The-Carabao-Cup-Final-2027): verified 21 Mar | P13 | SB 6.7 (+0.7) vs 9.0: soft | P13 226^ vs 239.8 | market soft |
| Thu 25 – Sun 28 Mar | Last day of spring term Thu 25 Mar; Easter holidays from Fri 26 Mar | [Camden term dates](https://www.camden.gov.uk/term-dates): verified (term ends 25 Mar) | P20; P13; P04 (P05 booked 19–27 Mar; EW no ^ pull) | C: CW 10.4 / 9.7 / 11.3; SB 12.2 / 14.4 / 13.3 (**+10.1 / +8.9** / 0.0); Barking 26–27 Mar 11.3 / 11.4 (+8.9 / +7.1) | P20 291^ / 287^ / 289^ vs 273.8–274.5; P13 259^ / 263^ / 267^ vs 240–242; P04 185^ / 186^ / 191^ vs 184.1–184.3 | yes |
| **Sat 24 – Sun 25 Apr** (outside the 90 days; P05) | **Double TCS London Marathon** ("100,000 People"; about 45,000 Sat / 55,000 Sun; one-off two-day format). Running Show, ExCeL, 20–24 Apr | [London Marathon Events announcement](https://www.londonmarathonevents.co.uk/london-marathon/article/announcing-2027-tcs-london-marathon-double-two-days-one-event-100000-people), [FAQs](https://www.londonmarathonevents.co.uk/london-marathon/2027-tcs-london-marathon-double-faqs): verified | P05 (proximity) | SJW 4-BR 18–24 Apr mean 27.7% (+16.4) | P05 24 / 25 Apr **910 / 844 open** (Your Price 925 / 857; yesterday 914 / 851 and 946 / 872); 18–23 and 29–30 Apr booked | yes (+£270 or more over the shoulders, 16–17 Apr 572 / 559). **Uncustomized is 1,343 / 1,202, so PriceLabs customizations take about £430 / £360 off on 24 / 25 Apr** (cause NOT CHECKED) |

**Changes vs 29 Dec (events):**
- **Re-verified today:** NYE (now sold out), the darts final and SF, Masters, Six Nations (all three England home fixtures), Arsenal January and February, Cisco Live, Charli XCX, the ExCeL motor shows, EPS, Tech Show, LBF, MOVE IT, C2C, Anirudh, aespa, Camden term dates, the Carabao Cup final and the London Marathon.
- **Newly UNVERIFIED:** Jack Whitehall (the O2 events page now also shows 9–10 Jan). It is dropped from the test.
- **Still UNVERIFIED:** BLOK3, Arsenal v Liverpool (6 vs 7 Feb), Lunar New Year, UCL knockout dates, UFC Fight Night and the 25–27 Mar O2 acts. None of them drives a proposal.
- **No longer compressed:** P20 16 Jan (aespa; CW −0.6) and the 20 Feb rugby night in SB (−2.8).

## 4. Missed compression, and where our price should differ from the PriceLabs default
**Missed compression (verified event, night compressed by at least +1.0, open, price at or below F): £83.4 over 12 unit-nights** (29 Dec: £64.5 over 10).
- **Leaving out nights where the market is below STLY, it is £65.0 over 8** (29 Dec: £49.9 over 7). Those nights are P11 3 Jan £7.7, 13 EW 14 Feb £5.6, P20 5 Mar £2.9 and P20 6 Mar £2.2.
- **Most of the rise comes from the 29 Dec 22:05–22:11Z saves:**
  - P05 14 Feb: £3.4 → £12.5 (11–25 Feb −1% → −8%).
  - P04 26 / 27 Feb: £15.4 / £13.4* → £18.3 / £15.3 (February −5% → −10%, while F includes 1–7 Mar at −2%).

| Ref | Night | Event | Ours vs F | Gap £ | Market night vs F (Δ STLY) | Change vs 29 Dec |
|---|---|---|---|---|---|---|
| **P04** | **Fri 26 Feb** | ExCeL motor shows | 137 vs 155.3 | **18.3** | Barking 11.8 vs 9.7 (**+7.0**) | was 15.4. Partly a February-vs-March DSO step: against 19–25 Feb alone the gap is £2.4 |
| **P11** | **Tue 12 Jan** | **Masters snooker** | 139 (Your Price 139) vs 155.9 | **16.9** | Camden 34.0 vs 32.1 (**+4.9**) | was 16.1. OBA −20% plus Reyhan's 25 Dec −10% (§2) |
| **P04** | **Sat 27 Feb** | ExCeL motor shows | 140 vs 155.3 | **15.3** | Barking 11.8 vs 9.7 (+4.7) | **now real** (yesterday a `price` artefact; Smoobu 140 today) |
| **P05** | **Sun 14 Feb** | England v France / Valentine's | 371 vs 383.5 | **12.5** | SJW 24.1 vs 22.3 (**+7.9**) | was 3.4. **The 29 Dec −8% save** |
| P11 | Sun 3 Jan | Darts final | 138 vs 145.7 | 7.7 | Camden 39.6 vs 33.1 (**−5.4**) | was 4.1; below STLY |
| 13 EW | Sun 14 Feb | England v France / Valentine's | 198 vs 203.6 | 5.6 | N1 22.6 vs 19.9 (**−14.6**) | was 6.4; **no raise** |
| P20 | Fri 5 Mar | N-Dubz / EPS | 250^ vs 252.9 | 2.9 | CW 8.1 vs 6.8 (**−4.6**) | new; no raise |
| P20 | Sat 6 Mar | Sarkodie | 254^ vs 256.2 | 2.2 | CW 9.7 vs 7.1 (**−3.8**) | was 4.1; no raise |
| P04 | Wed 10 Mar | Tech Show London | 173^ vs 174.1 | 1.1 | Barking 6.7 vs 4.9 (+4.3) | was 0.6 |
| P04 | Wed 10 Feb | Cisco Live | 136 vs 136.4 | 0.4 | Barking 12.8 vs 11.7 (+5.5) | was 0.5 |
| P13 | Sun 14 Feb | England v France | 176 vs 176.3 | 0.3 | SB 18.4 vs 13.8 (+4.4) | new (was +£0.2 over F) |
| 3090701 | Sun 14 Feb | England v France | 174 vs 174.2 | 0.2 | SB 18.4 vs 13.8 (+4.4) | was 0.5 |

\* P04 27 Feb was a `price`-field artefact on 29 Dec.

**Cleared since 29 Dec:** none of yesterday's ten cleared on its own. P04 14 Jan is now £14.6 over F (EAG360; a rise, cause NOT CHECKED).

**Calendar nights (half term), same test: £51.6 over 7 unit-nights** (29 Dec: £29.0 over 8).
- Left out because the market is below STLY or flat: 13 EW 15 Feb £11.2 (−14.1), P05 17 Feb £8.0 (−0.4) and P05 18 Feb £10.0 (−2.0).
- **Market-backed remainder: £13.2 over 3:** P13 15 Feb £1.1, 3090701 15 Feb £2.1, and P05 16 Feb £10.0 (+0.1, marginal). It rises mostly because P05 11–25 Feb went from −1% to −8%.
- P04 30 Jan (£9.1) is in the script's calendar list only because Jack Whitehall is now UNVERIFIED. It is not counted.

### HIGHER than the PriceLabs default (confirm or revert Reyhan's 29 Dec saves; list deltas)
List deltas are estimates: current `price` ÷ current DSO × proposed DSO, assuming everything else holds. They are not expected revenue. Script: `scripts/prop.py`. **Every item reverses a 29 Dec 22:05–22:11Z save**, so these go to Corentin as confirm or revert, along with the earlier asks they supersede.
1. **P13, Shepherd's Bush January–February: the strongest case, and the saves hit it hardest** (a-reyhan-1612, a-reyhan-2712, t-p13-parent-2712).
   - **3–13 Jan, −10% → 0% on 3064856 / −1% on 3090701:** 124–131 → about 138–146 (+£156), and 149–157 → about 164–173 (+£169). SB is +0.3 to +12.9 on 4–13 Jan. 3064856 is under P25 on every night 3–13 Jan. Holding 3 Jan (−6.9) instead is worth about −£14.
   - **14–31 Jan, same change:** +£314 / +£282. SB +3.3 to +16.8. 3064856 at 0% is about 166–198, near P50 (173–187).
   - **1–12 Feb, −8% → 0% / −1%:** +£185 / +£160. SB +3.1 to **+18.6** (1–6 Feb +14.4 to +18.6).
   - **14–15 Feb −8% → +5% on both** (England v France, half-term Monday; SB +4.4 / +4.0): 176 / 176 → about 201 / 201; 174 / 173 → about 199 / 197 (+£99).
   - **Keep −8% on 13 and 16–28 Feb** (SB −9.0 to +4.7, mostly negative).
   - **P13 subtotal about +£1,365 list.**
2. **SEG 2–30 Jan: −8% → 0%** (t-seg-cancel-2712; Reyhan had gone from −5% to −8%). This is +£614 list; reverting only to −5% is about +£230.
   - NW8 2–6 Jan +4.0 / +7.3 / +13.0 / +7.0 / +4.0; January +1.6.
   - OBA is still −20% on top (4 Jan: 344 → 275 → 253).
   - **SEG 31 Jan – 13 Feb −6% → 0%:** NW8 +0.3 to +15.9, about +£235. Keep the −6% from 14 Feb (NW8 −5.9 to −11.4 on 14–18 Feb).
   - SEG March −2%: NW8 March is +8.9 vs STLY. This is against the market but small; the ask is 0%. Size NOT CHECKED (no SEG March prices pulled).
3. **P05 January (a-reyhan-2812 / a-reyhan-2012):**
   - **4, 6 and 7 Jan −20% → 0%:** 295 / 283 / 286 → about 369 / 354 / 358 (+£216). They sit £36–£51 under the 4-BR P25 (334 / 334 / 322).
   - **Hold 5 Jan** (−8.9).
   - **25–28 Jan −20% → 0%:** 322 / 328 / 338 / 349 → about 402 / 410 / 422 / 436 (+£334). SJW +2.0 / +6.4 / +8.3 / +0.9.
   - **Hold 21–24 Jan** (21 Jan +16.1, but 22–24 Jan are −12.8 / −7.6 / −9.8 and min 3 ties them together).
4. **P05 Valentine (t-p05-valentine-2211): the ask grows** because the 29 Dec save moved it the wrong way.
   - **11–12 Feb −8% → 0%** (+£66; SJW +15.8 / +18.0).
   - **13–14 Feb −8% → +10%** (395 / 371 → about 472 / 444, +£150; SJW +15.8 / +7.9). P05 is £63–£74 under P50 (458 / 445).
   - **15 Feb −8% → +3%** (+£44).
   - **Hold 16–25 Feb at −8%:** SJW is +0.1 to −3.2 on 16–19 Feb. On 20–25 Feb it is +3.4 to +7.4, but there is no event, so recognise it.
5. **P20 3–5 Jan −15% → 0%** (a-p20-dec-0212): 205 / 197 / 192 → about 241 / 232 / 226 (+£105). CW +9.4 / +4.4 / +6.3. **Recognise 17–27 Jan −10% and 1–17 Feb −8%** (CW mostly below STLY).
6. **P11 12–13 Jan (Masters) −10% → 0%** (a-discount-cut): 139 / 140 → about 154 / 156 (+£31). Camden +4.9 / +5.4. OBA −20% stays until PriceLabs answers (t-pl-1819dec-0412).
7. **P04 February event nights (a-p04-dec-0912), against the new −10%:**
   - **8–10 Feb → 0%** (Cisco Live; Barking +9.3 / +8.1 / +5.5): +£46.
   - **18–20 Feb → +5%** (half term + Charli XCX; +24.8 / +24.4 / +22.8): 153 / 154 / 156 → about 178 / 180 / 182 (+£77), still under P75 (228 / 228 / 225).
   - **26–27 Feb → 0%** (motor shows; +7.0 / +4.7): +£31.
   - **Recognise 4–13 Jan −15%** (Barking −2.5 to −13.9), 29–31 Jan, and 1–7 / 11–16 Feb −10% (Barking below STLY).

**Sum of the higher proposals (list, estimates): about £3,310.** That is P13 £1,365, SEG £849, P05 January £550, P05 February £260, P20 £105, P11 £31 and P04 £154 (29 Dec: £1,522). This is not an expected-revenue figure. **Most of it simply undoes the 29 Dec saves:**
- The open-night `prices.csv` change 29 → 30 Dec is P05 −£859, SEG −£544 and P13 −£530 / −£466.
- The PriceLabs auditor puts the whole wave at about −£2,817.

### LOWER than the PriceLabs default / recognise
- **P20 16 Jan +50% min 1 (Reyhan, 27 Dec; a-p20-dec-0212):** 300 is £31 over the CW 2-BR P75 (269). CW is now 14.6% (−0.6) and the night is no longer compressed. **+50% → 0%** gives about £200, near P50 (205). Keep min 1.
- **Recognise:**
  - 13 EW 8–28 Feb −5% and March −2%; 19 EW 21 Feb – 31 Mar −5%. N1 is −9.3 to −21.1 vs STLY in February and −4.6 in March, and both units still sit over P75.
  - P04 January −15% outside the event nights.
  - P20 17–27 Jan and 1–17 Feb.
- **No raise:** P11 3 Jan (−5.4), 13 EW 14 Feb (−14.6), P20 5–6 Mar (−4.6 / −3.8).
- **Hold:** P20 12–14 Mar (289^–292^ vs F 252.2; CW below STLY). P20 18–21 Feb (267–273, over F, Charli XCX). P13 / P20 / P04 25–28 Mar (already over F).
- **P06 (numbers only):** the min-price cut to 185 and the −8% / −5% DSOs run on Marylebone at −2.2 to +10.7 vs STLY. They belong to a-p06-reopen-0912 (confirm or revert); I make no separate demand call.

**April (P05, outside the window):**
- 24–28 Apr open at 910 / 844 / 622 / 530 / 527, with min 5 on 24–27 Apr and 7 on 28 Apr. 18–23 Apr and 29–30 Apr are booked.
- **Only the exact 24–29 Apr stay can sell** (unchanged). **Do not discount** (t-gapfill-2012).
- New: uncustomized is 1,343 / 1,202 on 24 / 25 Apr against 910 / 844. A customization (DSO, max price or a far-out rule) takes about a third off on the Marathon nights. This is for the PriceLabs agent to read with `reason=true`; it is NOT CHECKED here.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). There is no Market Dashboard and no Competitor Listings, so Booking.com-only sales do not show in market occupancy.
2. **19 EW was not pulled today.** It uses the 13 EW payload (byte-identical 27–29 Dec), as its `market.csv` row states.
3. **After 28 Feb, own prices exist only for P20, P04, 3064856 (28 Feb – 30 Mar) and P05 (16–30 Apr).** 3090701, 13 EW, SEG and P11 have no March prices today. The 3090701 March figures were identical to 3064856 on 29 Dec, but that is not re-checked.
4. **Not pulled:** P01, P03, P08, P14, P02 / P07 / P09 / P10 (`pl_kpis` only). P15–P19 are not in PriceLabs.
5. **Event sources:** WebFetch failed on wst.tv (`ENOTFOUND`; venue domains would need to be allowed in the session's network settings), so everything rests on WebSearch summaries of official domains.
   - **UNVERIFIED:** BLOK3, Jack Whitehall (newly conflicting), Arsenal v Liverpool, Lunar New Year, UCL knockout dates, UFC Fight Night and the 25–27 Mar O2 acts.
   - **Not re-read today:** MegaCon, Genomics, N-Dubz, Sarkodie, ENHYPEN, St Patrick's and the Tower Hamlets / LBBD / Westminster term pages.
6. **Engine causes:** OBA −20% is read on one night each for SEG, P11 and P04. Why PriceLabs holds it at −20% is NOT CHECKED. Also NOT CHECKED: the causes of P04 14 / 18–20 Jan rising and the P05 24–25 Apr uncustomized gap.
7. **EW19 30 Dec (tonight):** sold or unsold is NOT CHECKED. The `pl_kpis` 86% next_7 only suggests it is unsold.
8. **The DSO values in §2 / §4** come from the user log. They were confirmed by `reason` only on SEG 4 Jan (−8%), P11 12 Jan (−10%) and P04 12 Jan (−15%). `get_listing_date_overrides` was not called.
