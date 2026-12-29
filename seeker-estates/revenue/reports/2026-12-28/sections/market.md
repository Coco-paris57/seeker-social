# Market & demand calendar: run D = 2026-12-28 (window 29 Dec 2026 – 28 Mar 2027, plus P05 18–25 Apr)

## Sources and method
- **Policy read first.** Nothing `data/policy.json` settles is raised (P02/P03/P06/P07 blocks, P14 setup, P13 = one flat, 15% / 20% stay discounts, Visibility Booster, Booking.com markup / rate plans / stacked promotions). P06, P12 and P14: **numbers only**, left out of missed compression.
- **PriceLabs: 19 read-only calls between 06:56Z and about 07:08Z, one per message (no parallel PriceLabs calls today).**
  - **Ten `get_listing_neighborhood_market` calls:** 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (SEG), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 3593001 (19 EW, byte-identical to 13 EW again), 2699998 (P12) and 3288517 (P06).
    - Every call returned HTTP 200 from Nearby Listings (airbnb), 350 listings, with bedroom bands.
    - **The tool gave what was needed, so nothing is carried from 27 Dec.**
  - **Three `get_user_logs` calls** (listing, group and account), each sent on its own, covering 27–28 Dec.
  - **Six `get_listing_prices` calls:**
    - P05 for 11 Apr – 1 May, to price the new 18–24 Apr booking.
    - P20, 3064856, 3090701, P04 and 13 EW for 27 Feb – 28 Mar, because `prices.csv` ends on 26 Feb. These figures are marked ^ and use the `price` field.
- **`data/snapshots/2026-12-28/market.csv`:** 10 rows, with the same columns and method as 27 Dec and the source on every row.
  - p25–p90 = Summary Table Base Price for the bedroom band.
  - occ = `pl_kpis` 28 Dec `market_occupancy_next_30/60`.
  - adr = mean daily Median Booked Price, 28 Dec – 26 Jan.
- **Fortnight test (same as 27 Dec):** F = mean `pricelabs_price` over the nights within ±7 days. It leaves out the event block, and also 29 Dec – 2 Jan unless the event falls inside that period. A night counts as compressed (C) when the bedroom-matched market is at least +1.0 pt over the fortnight's mean market occupancy.
- **Scripts:** `/tmp/claude-0/s/091863761857/scratchpad/market28/scripts/` (`ev.py` writes `ev_out.txt`; `per.py`, `dod.py`, `win.py`, `mkmarket.py`).
- **New data caveat:** on 120 open nights the raw `price` field differs from `user_price` / `booked_price` ("Your Price"). Examples:
  - P20 16 Jan: 303 vs 187.
  - P04 26 Feb: 148 vs 174.
  - 3064856 3–11 Jan: 134–140 vs 145–155.
  - P05 4–7 Jan: 308–319 vs 326–338.

  I use `price`, as on every earlier day. Which of the two is on the channels is **NOT CHECKED** (this belongs to the PriceLabs agent and a Smoobu GET).

## 1. Submarket table
Market occ = `market.csv` `market_occ_30/60` (source: PriceLabs Nearby Listings via `pl_kpis` 28 Dec). Prices = `market.csv` p25 / **p50** / p75 / p90 (Summary Table Base Price, bedroom band, n). Our occ = `pl_kpis` 28 Dec `occupancy_next_30/60`. Brackets = 27 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 | 1 | 36 / 27% (37 / 28) | 141 / **173** / 207 / 246 (190) | 173 | 13 EW 93 / 68% (87 / 67); 19 EW 97 / 90% (97 / 92) |
| Camden | P11 | 2 | 34 / 27% (34 / 27) | 224 / **287** / 329 / 357 (173) | 283 | 23 / 22% (27 / 23) |
| Shepherd's Bush | P13 (both twins) | 2 | 30 / 22% (30 / 22) | 179 / **213** / 258 / 355 (116) | 214 | 23 / 12% (27 / 13) |
| St John's Wood | P05 | 4 | 36 / 27% (38 / 28) | 444 / **560** / 691 / 964 (94) | 559 | 57 / 43% (57 / 43) |
| NW8 | SEG 3588993 | 3 | 32 / 24% (34 / 24) | 312 / **389** / 490 / 693 (145) | 388 | **20 / 10%** (93 / 47: the 27 Dec figure still counted the cancelled stay) |
| Barking | P04 | 2 | 18 / 13% (19 / 13) | 143 / **175** / 223 / 279 (87) | 175 | 33 / 17% (37 / 18) |
| Canary Wharf | P20 | 2 | 27 / 18% (28 / 19) | 204 / **251** / 318 / 402 (153) | 251 | **67 / 50%** (53 / 38) |
| Mile End (numbers only) | P12 | 2 | 33 / 24% (33 / 24) | 163 / **206** / 242 / 300 (124) | 206 | 30 / 15% (30 / 15) |
| Marylebone (numbers only) | P06 | 2 | 37 / 28% (37 / 28) | 327 / **419** / 527 / 663 (220) | 418 | 53 / 68% (53 / 67) |
| Bayswater (block) | P03 | – | 42 / 34% (`pl_kpis` channex) | not pulled | – | 100%† |
| Islington (Emirates) | P08 | – | 39 / 30% (`pl_kpis` only) | not pulled | – | 100%† |
| Canary Wharf | P01 | – | 27 / 19% (`pl_kpis` only) | not pulled | – | 100%† |
| Primrose Hill (numbers only) | P14 | 1 | 27 / 22% (`pl_kpis` only) | not pulled | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 33/27, 24/17, 26/18, 25/16 | not pulled | – | 100%† |

† Handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs, so there is no market data for them.

### Demand by period (28 Dec pull), with pickup vs 27 Dec
Cell = mean market occupancy (Δ STLY), mean P50, [pickup pts, P50 change £].

| Submarket (ref) | Tonight 28 Dec | 29 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–28 Mar | 18–24 Apr |
|---|---|---|---|---|---|---|
| N1 1-BR (EW) | 75.9% (−1.1) £190 [+4.2] | 74.4% (−1.8) £195 [+1.8] | 35.2% (−0.6) £149 [+0.5] | 19.4% (**−12.1**) £153 [+0.4] | 16.2% (−3.2) £165 [−0.1, −1.7] | 15.9% (+1.6) £186 |
| Camden 2-BR (P11) | 88.6% (−3.6) £373 [+3.3, +2.4] | 81.1% (+4.0) £355 [+1.0] | 28.6% (+0.4) £212 [+0.5] | 17.6% (+5.7) £234 [+0.7, −2.2] | 12.7% (+8.8) £258 [+0.2] | 19.0% (+7.9) £296 |
| Shepherd's Bush 2-BR (P13) | 84.9% (+7.2) £280 [+2.8] | 73.2% (+2.4) £274 [+0.8] | 21.3% (**+7.5**) £180 [**+1.9**, −0.7] | 13.0% (+6.0) £184 [+0.4] | 8.5% (+5.8) £200 [0.0] | 14.3% (+8.3) £235 |
| St John's Wood 4-BR (P05) | 90.9% (+8.6) £793 [+1.4, +10.6] | 79.7% (+1.1) £753 [+0.3, −3.0] | 29.3% (+2.7) £396 [−0.6, **+5.6**] | 22.0% (+7.7) £449 [0.0, +4.7] | 19.7% (+9.2) £520 [+0.1, +2.9] | **26.5% (+16.3) £618** [−0.2, +9.2] |
| NW8 3-BR (SEG) | 73.5% (−9.8) £530 | 72.0% (−1.7) £505 [+0.2] | 30.3% (+2.7) £298 [**+1.1**, +1.6] | 19.2% (+2.4) £297 [0.0] | 19.1% (+9.4) £355 [+0.3] | 20.1% (+3.9) £412 |
| Barking 2-BR (P04) | 47.9% (**−15.5**) £185 | 52.8% (−9.4) £190 [+1.3] | 12.8% (−2.0) £161 [+0.2] | 11.3% (+2.2) £166 [+0.1] | 6.6% (+2.4) £168 [+0.4, −0.8] | 9.1% (+6.0) £181 |
| Canary Wharf 2-BR (P20) | 69.4% (**−11.5**) £275 | 72.3% (−1.2) £276 [+0.2] | 16.0% (−1.1) £204 [0.0] | 7.3% (−2.3) £211 [0.0] | 7.5% (−2.4) £235 [0.0, +1.0] | 12.6% (+8.1) £284 |
| Mile End 2-BR (P12) | 63.5% (**−16.5**) £232 [+1.1] | 65.1% (−4.4) £241 [+2.0] | 21.1% (−5.9) £175 [+1.0] | 13.0% (+0.6) £181 | 10.8% (+4.1) £204 [−0.2, −1.0] | 16.2% (+7.5) £231 |
| Marylebone 2-BR (P06) | 83.0% (+1.7) £533 [+2.6] | 77.1% (+4.3) £503 [+1.8, −2.1] | 28.7% (+4.8) £301 [+0.2, **−3.9**] | 18.4% (+5.3) £326 | 15.5% (+6.6) £368 | 17.9% (+8.7) £461 |

**What the table shows:**
- **New Year has filled further.** Tonight Camden gained +3.3, N1 +4.2, Shepherd's Bush +2.8 and Marylebone +2.6. Barking, CW and Mile End tonight sit 11–17 pts under STLY.
- **Shepherd's Bush picked up +4.0 to +4.1 on 5–8 Jan in one day.** It is now **+4.8 to +10.2 vs STLY on 5–11 Jan**, the strongest early-January move in the book.
- **NW8 picked up +2.1 to +2.2 on 13, 15, 24, 29 and 30 Jan**, the window SEG reopened into after the cancellation.
- **SJW 4-BR fell −2.5 on 15–16 Jan** (P05 is booked on those nights).
- **February:** N1 stays the weak spot (−12.1 vs STLY).
- **18–24 Apr (the new P05 booking): SJW 4-BR is +16.3 vs STLY.** On single nights it reaches **22 Apr 31.7% (+22.4), 23 Apr 46.2% (+34.1) and 24 Apr 42.7% (+29.3)**.

## 2. What changed since 27 Dec: user edits, engine, bookings
**User logs since 27 Dec 00:00Z: 12 listing-level entries, all from Reyhan's login on one IP address, 27 Dec 19:59:07Z – 20:03:06Z. There are 0 group and 0 account entries.**
- These saves sit behind push wave (b) on 27 Dec, 20:00:11–20:03:25Z (P05, P06, P20, SEG, EW13).
- **Waves (a) (27 Dec 07:30–08:55Z: P11, P13 twins, P12) and (c) (28 Dec 00:12–06:40Z) have no save behind them at any level.**

| Listing | Save (27 Dec, Z) | `prices.csv` 27 → 28 Dec (open nights) | Market on those nights | Demand read |
|---|---|---|---|---|
| **P05** | 19:59:07 **4–7 Jan −15% min 3** (replaces −10%) | 344 / 330 / 328 / 326 → **319 / 310 / 308 / 308** (−£83) | SJW 4-BR **+0.7 / −8.9 / −0.7 / +2.7** vs STLY; P25 332 / 333 / 332 / 322; P50 419 / 413 / 404 / 389 | **P05 is now under the 4-BR P25 on all four nights.** Only 5 Jan (−8.9) backs a cut. Deeper than a-reyhan-2712, which recommended 0% |
| **P05** | 19:59:20 **24–28 Jan −15% min 3** | 367 / 360 / 333 / 344 / 357 → **347 / 339 / 350 / 325 / 337** (net −£63; 26 Jan +£17 is a lead step) | SJW **−8.6 / +3.2 / +7.6 / +8.3 / +2.1**; P25 319 / 315 / 326 / 320 / 333 | **Against the market on 25–28 Jan** (yesterday's call was 0%). With the market on 24 Jan |
| P05 | 19:59:32 2–3 Feb −8% min 3; 19:59:50 **11–25 Feb −1%** (was −2%) | 2–3 Feb 381 / 381 → 358 / 359. **13–18 Feb +£6 a night** (421 → 427, 398 → 404, 395 → 401, 398 → 404, 402 → 406, 401 → 405) | 2–3 Feb −3.4 / +2.0. 13–18 Feb **+17.2 / +11.8 / +6.0 / +2.5 / +1.9 / +0.4** | 2–3 Feb neutral. **The February step goes the right way but is small:** P05 is still £29–£59 under the 4-BR P50 on 13–18 Feb (t-p05-valentine-2211 asks +10%) |
| **SEG** | 20:02:19 **2–30 Jan −5% min 3** | Not comparable day on day: the 27 Dec snapshot still showed the cancelled 3–23 Jan stay as booked. **2–25 Jan open sum £6,205** (t-seg-cancel-2712 had £6,265 after the engine cut) | NW8 3-BR above STLY on 19 of 29 nights; **4 Jan +15.0, 14 Jan +12.4, 30 Jan +11.0**; pickup +2.1 to +2.2 on 13 / 15 / 24 / 29 / 30 Jan. SEG is £0–£66 over P25 on most nights and **under P25 on 25 Jan (216 vs 218.6)**; under P50 on every night 3–28 Jan | **Against t-seg-cancel-2712 ("hold every price, add nothing")** and against a market that is picking up. 2 Jan min stay is now 3 (t-seg asked for 1) |
| P20 | 20:01:02 16 Jan +25% min 1, then 20:01:15 **+50% min 1** | 16 Jan 213 → **303** (Your Price 187) | CW 2-BR 16.2% (+1.3), P50 203, **P75 275** | Orphan night between two bookings, aespa at the O2 (verified). **£28 over P75** in a market at 16%. The market does not back a premium; a-p20-dec-0212 asked for 0% |
| P20 | 20:01:26 18–21 Feb min 3 (price fixed, no %) | Min stay 4 → 3; prices 233 / 237 / 234 / 219 → 251 / 255 / 252 / 239 (engine) | CW +0.1 / +2.3 / +3.8 / −0.7; Charli XCX (O2) 19–20 Feb | Fits the event |
| P06 (numbers only) | 20:00:15 4–10 Jan −2% min 3; 20:00:24 21–30 Jan −2% min 3 | 4–10 Jan −£4 to −£6 a night; 21–30 Jan −£2 to −£5 (26 Jan +£32 lead step) | Marylebone 2–31 Jan +4.8 vs STLY | Numbers only |
| EW13 | 20:02:51 27–28 Dec −15% min 2 | 28 Dec not in `prices.csv` (starts 29 Dec); 27 Dec showed 270 open | N1 28 Dec 75.9% (−1.1), P50 190, P75 250 | Whether 28 Dec sold is NOT CHECKED here (next_7 57 → 71%) |
| EW13 | 20:03:06 **8–28 Feb −5% min 3** | 8–26 Feb −£13 to −£17 a night (£3,909 → £3,868 on 19 open nights, with lead-step offsets) | N1 1-BR **−8.3 to −17.6 vs STLY on every night**; P75 185–198 | **With the market.** EW13 still sits over P75 on every night (191–230) |

**Engine moves with no user log (open nights, 27 → 28 Dec):**
- **P13, both twins, 3–11 Jan: −£9 to −£20 a night** (3064856 149 → 138, 152 → 140, 155 → 135 on 11 Jan; 3090701 179 → 170 and similar). These came in wave (a), 27 Dec 08:10Z, with no save.
  - **3064856 is now under the Shepherd's Bush 2-BR P25 on every night 3–11 Jan** (134–140 vs 141.0–151.7).
  - That market is **+4.8 to +10.2 vs STLY on 5–11 Jan** and picked up +4.0 to +4.1 overnight.
  - Cause NOT CHECKED (no `reason` pull).
- **P20: +£441 on 28 open nights.** This follows the 17–22 Jan and 22–28 Feb bookings registering (next_60 38 → 50%), e.g. 22–30 Jan +£7 to +£20 and 14–21 Feb +£15 to +£20. Likely OBA (cause NOT CHECKED).
- **P05 11 Jan 392 → 333 (−£59)** with no DSO on that night. SJW 11 Jan is −2.5 vs STLY.
- P11: 26 Jan 176 → 156 and 25 Feb 229 → 206 (lead-step pattern); 11 Jan 134 → 142.
- P12 (numbers only): 11 Jan 176 → 197, 18 Feb 226 → 217.

**Bookings (market side only):**
- **P20, Booking.com, 22–28 Feb (6 n, £1,047.20 room = £174.53 a night), made 27 Dec.**
  - **This is not half term.** Camden, LBBD, Tower Hamlets and Westminster all give 15–19 Feb, so 22–28 Feb is the week after.
  - PriceLabs for 22–27 Feb = 227 / 229 / 231 / 237 / 257 / 261^ = **£1,442**, so paid = **0.726 of PriceLabs** and about 0.631 of a Standard rate of Smoobu × 1.15 (estimate; the Booking.com layers are the channel agent's).
  - CW 2-BR on those nights: **P25 mean £181.9, P50 mean £214.0**. The market is 4.4–8.8% occupied, −5.9 to +2.4 vs STLY. The stay sold **£7.4 a night under P25** in a soft week.
  - It does not register in the Nearby Listings market (that market is Airbnb-derived).
- **P05, Airbnb, 18–24 Apr (6 n, £2,858.79 room = £476.47 a night), made 28 Dec.**
  - PriceLabs (last refreshed 27 Dec 20:00:09Z, so the booking is not yet registered) for 18–23 Apr = 526 / 527 / 532 / 547 / 656 / **949** = **£3,737**, so paid = **0.765**.
  - At 6 nights the policy weekly 15% does not apply. P05's live long-stay 10% from 5 nights (t-p05-los) × the visible 12% early booking (a-p05-earlybird; lead 111 days) = 0.792. That leaves about 0.966 unexplained (estimate; the Airbnb breakdown is NOT CHECKED, a-airbnb-rules).
  - **Market:** SJW 4-BR P25 mean £444.6, P50 mean £610.6 on those nights. The stay sold **under the P25 on 22 Apr (£466.0) and 23 Apr (£501.1)**, the two most compressed nights (+22.4 / +34.1 vs STLY).
  - Those nights run into the **TCS London Marathon Double**: the Mini London Marathon on Fri 23 Apr, then elite and mass races on Sat 24 / Sun 25 Apr; the organiser states "100,000 People" ([londonmarathonevents.co.uk](https://www.londonmarathonevents.co.uk/london-marathon/article/announcing-2027-tcs-london-marathon-double-two-days-one-event-100000-people), checked 28 Dec 2026).
  - PriceLabs did price the spike: 22–25 Apr = 656 / 949 / 946 / 872 vs a fortnight mean of **£556.4** (16–21 and 26–30 Apr). The 6-night stay sold that spike at a blended rate.
  - **24–28 Apr stays open:** 24 Apr min 5 (946), 26–28 Apr min 7, and 29 Apr is booked. The gap is exactly 5 nights. This is for the min-stay owner (t-gapfill-2012).
- **EW13 3 Jan is now booked** (200 → 267b).

## 3. Demand calendar, 29 Dec 2026 – 28 Mar 2027 (+ P05 April)
**Re-checked 28 Dec 2026, about 07:10–07:20Z, with WebSearch limited to the official domain named.** These are search summaries, not full page reads.
- Attendance is used only where the source states it (London Marathon "100,000 People"). WST gives a Masters capacity of "over 2,600", which is a capacity, not attendance.
- VENUES (`seeker-estates/build/properties.py`): O2 → P01 / P09 / P07 / P04; ExCeL → P01 / P04 / P07 / P15; Alexandra Palace → P08 / P11; Twickenham → P18 / P10 / P13 / P16; Wembley → P10 / P13 / P02; Emirates → P08.
- **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates / Alexandra Palace; P05 → London Marathon.
- Column key: "Mkt" = market occupancy on the night (Δ STLY) vs the fortnight market mean. "Ours vs F" = our price vs the surrounding fortnight's average (O = open, b = booked).

| Dates | Event, venue | Source (checked 28 Dec) | Units | Mkt / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| Tue 29 – Wed 30 Dec | Darts R4, Alexandra Palace (to 3 Jan); Disney On Ice, O2 (24 Dec – 3 Jan) | [PDC session times](https://www.pdc.tv/wcfaq/session-times), [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [O2 Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic): verified | open: **19 EW 30 Dec** only | **compression**: N1 77.3 (−4.4) vs 52.0 | 19 EW 341 vs 264.1 | yes (+£77) |
| Thu 31 Dec | NYE fireworks from 20:00, ticketed, sold out (Ticketmaster resale only) | [london.gov.uk NYE 2026](https://www.london.gov.uk/events/london-new-years-eve-2026): verified | all tested units booked | all C, e.g. CW 78.2 (+4.3), Marylebone 78.7 (+5.0) | booked | n/a |
| Fri 1 – Sat 2 Jan | Darts QF Fri 1, SF Sat 2 19:30; Arsenal v Ipswich Sat 2 Jan 15:00 | PDC; [Arsenal January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr): verified | **SEG 2 Jan open** | NW8 52.4 (+3.1) vs 48.4 C | SEG 404 vs 328.2 | yes |
| **Sun 3 Jan** | **Darts final 20:00 (doors 18:30)**; Disney On Ice last day; last day of school holidays (spring term from 4 Jan) | PDC ticket guide / session times; [Camden term dates](https://www.camden.gov.uk/term-dates): verified | P11, P20, P13 x2, SEG open | all C: Camden 37.0 (−4.7) vs 30.4; CW 34.6 (**+7.8**) vs 20.1; SB 31.6 (−8.4) vs 26.1; NW8 41.7 (+4.8) vs 35.6 | **P11 147 vs 151.7**; P20 217 vs 205.3; P13 138 vs 137.6; 3090701 170 vs 169.6; SEG 289 vs 266.4 | P20, SEG yes; P13 x2 by +£0.4; **P11 no (−£4.7)**, but Camden is below STLY |
| Tue 5 Jan | Arsenal v Brentford (19:15 or 19:30, club pages conflict) | Arsenal: date verified, time conflicts | 13 / 19 EW booked | N1 39.7 (+0.3): none | – | – |
| **Sun 10 – Sun 17 Jan** | **Masters snooker, Alexandra Palace** (Wilson v O'Sullivan Wed 13 Jan 19:00) | [WST Masters 2027](https://www.wst.tv/tickets/masters-tickets-2027/), [Ally Pally page](https://www.alexandrapalace.com/whats-on/johnstones-paint-masters-snooker-2027/): verified 10–17 Jan (a separate Ally Pally "23 Jan" entry is unexplained; not used) | P11 (VENUES); EW booked | Camden C on 12 / 15 / 16 Jan (32.1 / 31.6 / 33.8 vs 29.5); 10–13 Jan +1.6 / −0.9 / +2.7 / +3.3 vs STLY | **P11 10–14 Jan 146 / 142 / 144 / 143 / 144 vs F 159.1**; 15 / 16 Jan 173 / 177 | **12 Jan no (−£15.1)**; 15–16 Jan yes |
| Tue 12 – Thu 14 Jan | EAG360, ExCeL | [ExCeL EAG](https://www.excel.london/visitor/whats-on/eag360): verified | P04 (P20 booked) | Barking 13 Jan 13.6 (−2.7) C, **14 Jan 21.0 (+9.4) C** | P04 128 / 122 / 125 vs 124.0 | 14 Jan yes; **13 Jan no (−£2.0)**, below STLY |
| Fri 15 / Sat 16 Jan | Anirudh (15), aespa (16), O2, doors 18:30 | [O2 Anirudh](https://www.theo2.co.uk/events/detail/anirudh-2027), [O2 aespa](https://www.theo2.co.uk/events/detail/aespa-2027): verified | P04 booked; **P20 16 Jan open** | CW 16 Jan 16.2 (+1.3) vs 13.9 C | **P20 303 vs 220.9** (Reyhan's +50%) | over-priced vs P75 275 (see §2) |
| Sat 23 – Sun 24 Jan | MegaCon Live, ExCeL; Arsenal v Newcastle Sat 23 17:30 (club news post) | [ExCeL MegaCon](https://www.excel.london/visitor/whats-on/megacon-live), Arsenal January: verified (residents page time differs). Five Finger Death Punch O2 23 Jan: O2 listing only, **UNVERIFIED** | P04; P20 | 23 Jan C (Barking 16.5 +1.1; CW 13.3 −1.9); 24 Jan soft | P04 128 / 122 vs 127.2; P20 245 / 218 vs 233.0 | yes on 23 Jan |
| Wed 27 – Thu 28 Jan | Festival of Genomics & Biodata, ExCeL | [ExCeL Genomics](https://www.excel.london/whats-on/the-festival-of-genomics-biodata-2027): verified. Two Door Cinema Club O2 28 Jan: listing only, **UNVERIFIED** | P20; P04 | **no compression**: CW 9.6 / 10.4 vs 9.9; Barking 6.2 | P20 217 / 227 vs 226.8 | market soft |
| Fri 29 – Sat 30 Jan | BLOK3 / Jack Whitehall, O2 | **UNVERIFIED** (not re-checked; dates conflicted on 27 Dec) | P20 | CW 11.9 / 12.7 vs 8.6 (C, −0.6 / −2.9) | P20 245 / 245 vs 224.1 | priced anyway |
| Sat 6 / Sun 7 Feb | Arsenal v Liverpool | **Still conflicting**: club news post says Sun 7 Feb 16:30; hospitality and residents pages say Sat 6 Feb 15:00. **UNVERIFIED** | EW booked | – | – | – |
| – | Lunar New Year 2027 | Not re-checked: **UNVERIFIED** | – | – | – | not tested |
| Mon 8 – Fri 12 Feb | Cisco Live, ExCeL | [ExCeL what's on](https://www.excel.london/whats-on): verified 8–12 Feb (the "London AI Forum" for the same dates is not booked, per ExCeL) | P04; P20 | **Barking 8–10 Feb C (+9.1 / +8.0 / +5.3)**, 12 Feb C; CW 8 Feb only | P04 145 / 144 / 144 / 142 / 154 vs 145.0; P20 240 / 231 / 226 / 224 / 252 vs 233.4 | **P04 8–10 Feb no (£0.0 / −£1.0 / −£1.0)** |
| Sat 13 Feb | Valentine's eve | calendar | all open | SJW **28.0 (+17.2)**; Camden 24.2 (+5.1); NW8 23.4 (+3.4) | over F on 8 of 8 open | yes |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium (Twickenham)**; Valentine's Day | [Six Nations fixture page](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-france-14022027-1510), [England fixtures](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues): verified | P13 (VENUES); all open | **SB 15.8 (+3.8) vs 11.8 C**; SJW 25.3 (**+11.8**) vs 23.4; N1 22.5 (**−13.0**) | P13 183 vs 181.9; 3090701 176 vs 175.1; **P05 404 vs 407.4**; 13 EW 198 vs 203.9 | P13 x2 yes (+£0.9 / +£1.1; was no); **P05 no (−£3.4)**; 13 EW no, but N1 is −13.0 |
| **Mon 15 – Fri 19 Feb** | February half term (Camden, LBBD, Tower Hamlets, Westminster / RBKC) | [Camden](https://www.camden.gov.uk/term-dates), [LBBD calendar](https://www.lbbd.gov.uk/sites/default/files/2025-07/LBBD%202026%20-%202027%20-%20LBBD%20term%20dates%20calendar%20-%20Final%2014%20July%202025.pdf), [Tower Hamlets](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx), [Westminster bi-borough](https://www.westminster.gov.uk/media/document/bi-borough-determined-term-and-holiday-dates-2026-27): verified 15–19 Feb | all open | **Barking Thu–Fri 31.2 / 31.2 (+24.4 / +24.0)** vs 11.9; SB Mon–Tue 17.9 / 14.7 (+6.4 / +2.0) vs 11.7; SJW 22.6–24.1 vs 20.3; Camden Fri 23.4 (+10.8) | see §4 | mostly no on the compressed Mon–Tue nights |
| **Fri 19 – Sat 20 Feb** | **Charli XCX, O2** (doors 18:30) | [O2 Charli XCX](https://www.theo2.co.uk/events/detail/charli-xcx-2027): event page gives 19–20 Feb (other O2 pages list 20 Feb, 24 Feb and 3–5 Mar; not used) | P04; P20 | **Barking 31.2 / 29.9 (+24.0 / +22.4) vs 10.9**; CW 10.5 / 11.9 vs 7.2 | P04 167 / 167 vs 148.2; P20 255 / 252 vs 241.2 | yes, **but P04 is under the 2-BR P50 (186.9 / 179.9)** |
| Sat 20 Feb | England v Italy 16:40, Allianz Stadium; Arsenal v Fulham 12:30 | RFU via Six Nations search; [Arsenal February](https://www.arsenal.com/news/february-premier-league-fixtures-confirmed-alevp6m1ypfl): verified | P13; 13 EW | **SB 13.8 (+3.1) vs 12.2 C**; N1 18.0 (−13.8) | **3064856 188 vs 188.6; 3090701 181 vs 182.8**; 13 EW 210 vs 205.3 | **both twins no (−£0.6 / −£1.8)** |
| Fri 26 – Sun 28 Feb | Motorsport Expo, London International Motor Show, Car Culture UK (26–28 Feb); 100% Optical (27 Feb – 1 Mar), ExCeL | [ExCeL motoring launches](https://www.excel.london/visitor/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027), [100% Optical](https://www.excel.london/whats-on/100-optical-2027): verified | P04; P20 (26–27 booked) | Barking 26 / 27 Feb 11.7 (+6.8 / +4.5) C | **P04 26 Feb 148 (`price`; Your Price 174)** / 176^ vs 162.6 | 27 Feb yes; **26 Feb no on `price` (−£14.6)**, yes on Your Price |
| Wed 3 – Fri 5 Mar | N-Dubz, O2 (listing); Event Production Show, ExCeL (3–4) | O2 listing (not re-checked today); [ExCeL EPS](https://www.excel.london/whats-on/event-production-show): verified 3–4 Mar | P20; P04 | soft (CW −5.0 / −3.1 / −4.4) | P20 260^ / 265^ / 253^ vs 251.6 | neutral |
| Sat 6 Mar | Sarkodie, O2 | O2 listing only (not re-checked): **UNVERIFIED** | P20 (proximity); P04 | CW 9.0 vs 7.2 C but **−4.4 vs STLY** | P20 252^ vs 258.4 | no (−£6.4), market below STLY |
| Wed 10 – Thu 11 Mar | Tech Show London (+ Cloud & Cyber Security Expo, DevOps Live), ExCeL | [ExCeL Cloud & Cyber](https://www.excel.london/whats-on/cloud-cyber-security-expo-2027), [DevOps Live](https://www.excel.london/whats-on/devops-live-2027): verified 10–11 Mar | P04; P20 | Barking 6.7 / 9.2 (+4.3 / +4.7) vs 4.9 C; CW soft | **P04 177^ / 183^ vs 178.6** | **P04 10 Mar no (−£1.6)**; 11 Mar yes |
| **Fri 12 – Sun 14 Mar** | **C2C, O2 (12–14 Mar)**; **England v Scotland Sat 13 Mar 16:40, Allianz Stadium**; St Patrick's Festival Sun 14 Mar | [O2 C2C](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027), [c2c-countrytocountry.com](https://www.c2c-countrytocountry.com/): verified; Six Nations: verified; St Patrick's not re-checked today (**UNVERIFIED** today; verified 27 Dec on london.gov.uk) | P20; P04; P13 | **CW 13.7 / 14.4 / 13.4 vs 6.1 (C)**; SB 7.7 / 8.8 / 7.7 vs 6.5 (+3.8 / +4.4 / +3.8) | P20 293^ / 293^ / 289^ vs 254.0; P13 (both) 240^ / 241^ / 227^ vs 231.1; P04 184^ x3 vs 180.1 | P20, P04 yes; **P13 14 Mar no (−£4.1 on each twin)** |
| Tue 16 – Thu 18 Mar | London Book Fair, ExCeL; RUSH, O2 (listing) | [ExCeL LBF](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel): verified 16–18 Mar | P20; P04 | soft (CW 4.4–6.6 vs 7.8; Barking 2.6–2.7) | P20 239^–256^ vs 271.1 | market soft |
| Fri 19 – Sun 21 Mar | MOVE IT, ExCeL (19–21); UFC Fight Night, O2, Sat 20 (listing, not re-checked) | [ExCeL MOVE IT](https://www.excel.london/visitor/whats-on/move-it-2027): verified | P04; P20 | Barking 20 / 21 Mar 9.5 / 10.8 vs 7.2 C (−0.3 / +6.5); CW soft | P04 193^ / 187^ vs 184.8 | P04 yes |
| Sun 21 Mar | Carabao Cup final, Wembley (finalists and kick-off not set; SFs Man City v Everton, Liverpool v Palace) | [EFL Carabao Cup](https://www.efl.com/competitions/carabao-cup/), [Wembley](https://www.wembleystadium.com/events/2027/The-Carabao-Cup-Final-2027): verified 21 Mar | P13 | SB 5.6 (+1.6) vs 9.1: soft | P13 229^ vs 240.6 | market soft |
| Thu 25 – Sun 28 Mar | Last day of spring term Thu 25 Mar; **Easter holidays Fri 26 Mar – Fri 9 Apr**; Good Friday 26 Mar, Easter Monday 29 Mar | [Westminster bi-borough](https://www.westminster.gov.uk/media/document/bi-borough-determined-term-and-holiday-dates-2026-27), [Camden](https://www.camden.gov.uk/term-dates): verified (several council pages give 26 / 29 Mar for Easter; the gov.uk bank-holiday snippet shows 14 / 17 Apr under "2027", treated as a mislabel). O2 acts 25–27 Mar: listings only | P20; P13; 13 EW; P04 | C: CW 10.6 / 9.8 / 11.5; SB 12.4 / 15.7 / 14.6 (**+10.2 / +10.2 / +1.3**); N1 18.8 / 18.4; Barking 26–27 Mar 11.8 / 11.9 (+9.4 / +7.6) | P20 295^ / 291^ / 294^ vs 277–278; P13 260^ / 263^ / 268^ vs 242–243; 13 EW 262^–264^ vs 245.6; P04 189^ / 191^ / 195^ vs 188.2–188.4 | yes |
| **Fri 23 – Sun 25 Apr** (outside the 90 days; P05 booking) | **TCS London Marathon Double** (Mini Marathon Fri 23; races Sat 24 / Sun 25; "100,000 People") | [London Marathon Events](https://www.londonmarathonevents.co.uk/london-marathon/article/announcing-2027-tcs-london-marathon-double-two-days-one-event-100000-people): verified | P05 (proximity) | **SJW 4-BR 22–24 Apr 31.7 / 46.2 / 42.7% (+22.4 / +34.1 / +29.3)** | P05 656 / 949 / 946 / 872 vs F 556.4 | yes, but 18–23 Apr sold at a blended £476.47 (§2) |

**Changes vs 27 Dec (events):**
- **New:** the London Marathon Double (23–25 Apr) for the P05 booking; Easter holiday end date (9 Apr, Westminster / Camden / LBBD); summer term from 12 Apr (Westminster bi-borough); the Carabao Cup semi-final pairings.
- **Not re-checked today, now UNVERIFIED:** BLOK3 / Jack Whitehall, Sarkodie, N-Dubz, ENHYPEN, RUSH, UFC Fight Night, the 25–27 Mar O2 acts and St Patrick's Festival (verified 27 Dec). None of them drives a proposal.
- **Still UNVERIFIED:** Arsenal v Liverpool (Sat 6 vs Sun 7 Feb), Lunar New Year 2027, UCL knockout dates, Five Finger Death Punch, Two Door Cinema Club.
- **Correction to the shared brief:** the P20 22–28 Feb stay is the week **after** half term (15–19 Feb).

## 4. Missed compression, and where our price should differ from the PriceLabs default
**Missed compression (verified event, night compressed by at least +1.0, open, our price at or below F): £66.1 over 15 unit-nights** (27 Dec: £61.9 over 15).
- **Leaving out nights where the market is below STLY, the market-backed gap is about £47 over 11 unit-nights** (27 Dec: £39.0 over 10).
- £14.6 of that is P04 26 Feb on the `price` field, where Your Price is 174 (over F). **Without it the gap is about £33 over 10.**

| Ref | Night | Event | Ours vs F | Gap £ | Market night vs F (Δ STLY) | Change vs 27 Dec |
|---|---|---|---|---|---|---|
| **P11** | **Tue 12 Jan** | **Masters snooker** | 144 vs 159.1 | **15.1** | Camden 32.1 vs 29.5 (**+2.7**) | was 14.1; Reyhan's 25 Dec −10% still live |
| P04 | Fri 26 Feb | ExCeL motor shows | 148 vs 162.6 (Your Price 174) | 14.6* | Barking 11.7 vs 9.6 (**+6.8**) | new; **\* price-field artefact likely** (was 174^ on 27 Dec) |
| P20 | Sat 6 Mar | Sarkodie (**UNVERIFIED** today; proximity) | 252^ vs 258.4 | 6.4 | CW 9.0 vs 7.2 (**−4.4**) | was 7.8; **no raise** |
| 13 EW | Sun 14 Feb | England v France / Valentine's | 198 vs 203.9 | 5.9 | N1 22.5 vs 20.0 (**−13.0**) | was 7.7; after Reyhan's −5%; **no raise** |
| P11 | Sun 3 Jan | Darts final | 147 vs 151.7 | 4.7 | Camden 37.0 vs 30.4 (**−4.7**) | unchanged; below STLY |
| P13 / 3090701 | Sun 14 Mar | Day after England v Scotland; C2C | 227^ / 227^ vs 231.1 | 4.1 / 4.1 | SB 7.7 vs 6.5 (+3.8) | was 4.6 / 4.6 |
| **P05** | **Sun 14 Feb** | England v France / Valentine's | 404 vs 407.4 | **3.4** | SJW 25.3 vs 23.4 (**+11.8**) | was 5.3 (Reyhan's −2% → −1%) |
| P04 | Wed 13 Jan | EAG360 | 122 vs 124.0 | 2.0 | Barking 13.6 vs 12.5 (−2.7) | was 2.5; below STLY |
| 3090701 | Sat 20 Feb | England v Italy | 181 vs 182.8 | 1.8 | SB 13.8 vs 12.2 (+3.1) | was 4.8 |
| P04 | Wed 10 Mar | Tech Show London | 177^ vs 178.6 | 1.6 | Barking 6.7 vs 4.9 (+4.3) | was 1.2 |
| P04 | Tue 9 / Wed 10 Feb | Cisco Live | 144 / 144 vs 145.0 | 1.0 / 1.0 | Barking 12.5 / 12.7 vs 10.9 (+8.0 / +5.3) | were 0.4 / 1.4 |
| P13 3064856 | Sat 20 Feb | England v Italy | 188 vs 188.6 | 0.6 | SB 13.8 vs 12.2 (+3.1) | was 2.6 |
| P04 | Mon 8 Feb | Cisco Live | 145 vs 145.0 | 0.0 | Barking 13.8 vs 10.9 (+9.1) | new (F fell) |

**Cleared since 27 Dec:**
- P13 3064856 on 14 Feb (183 vs 181.9) and on 3 Jan (138 vs 137.6: the whole fortnight fell, not a rise).
- 13 EW 28 Dec, 19 EW 30 Dec and P05 29 Dec: booked, or outside `prices.csv`.

**Calendar nights (half term), same test: £96.4 over 14 unit-nights** (27 Dec: £88.2 over 15).
- Largest gaps: P05 15 / 16 Feb £9.8 / £6.8; P13 15 / 16 Feb £7.2 / £6.2; 3090701 15 / 16 Feb £6.9 / £6.9.
- Left out because the market is below STLY: SEG 18 Feb £18.9 (−9.7), 13 EW 15 Feb £10.1 (−12.9), P11 15 Feb £7.6 (−1.5) and P20 16 Feb £2.4 (−3.1).

### HIGHER than the PriceLabs default
List deltas are estimates: current price ÷ current DSO × proposed DSO, assuming the uncustomized price holds.
1. **P05 January (a-reyhan-2712 / a-reyhan-2012): worse today. Reyhan took 4–7 and 24–28 Jan from −10% to −15% on 27 Dec.**
   - **4, 6–7 Jan −15% → 0%:** 319 / 308 / 308 → ≈ 375 / 362 / 362 (+£164). P05 is under the 4-BR P25 (332 / 332 / 322) on a market at +0.7 / −0.7 / +2.7.
   - **Hold 5 Jan (−8.9).**
   - **25–28 Jan −15% → 0%:** 339 / 350 / 325 / 337 → ≈ 399 / 412 / 382 / 396 (+£238). SJW is +3.2 / +7.6 / +8.3 / +2.1.
   - **Hold 22–24 Jan** (−11.5 / −6.4 / −8.6).
   - Upper bound ≈ **+£402 list**. Confirm or revert with Corentin.
2. **SEG 2–30 Jan: revert Reyhan's 27 Dec −5% to 0% (t-seg-cancel-2712).**
   - 2–25 Jan is £6,205 open now, ≈ £6,532 at 0% (+£327). NW8 3-BR is up vs STLY on 19 of 29 nights and picking up +2.1 to +2.2 a night.
   - SEG is under P50 on every night 3–28 Jan and under P25 on 25 Jan.
   - The cut also undoes "add nothing" on top of the existing 20% offer. **2 Jan min 3 → 1** (2 Jan is open between the New Year stay and an empty week).
3. **P13 3064856, 3–11 Jan: the engine cut −£9 to −£20 a night with no save (wave a).**
   - At 134–140 it is under the Shepherd's Bush 2-BR P25 (141–152) on every night. The market is +4.8 to +10.2 vs STLY on 5–11 Jan and picked up +4.0 overnight.
   - Ask for a floor or 0-to-+5% DSO back at the 27 Dec level, about £145–£155 (+£112 over 9 nights), keeping 3090701 one step apart (policy twin_listings; t-p13-parent-2712).
   - Read `reason` first (cause NOT CHECKED).
4. **P11 10–13 Jan (Masters snooker): Reyhan's −10% → 0%, unchanged call.**
   - 146 / 142 / 144 / 143 → ≈ 162 / 158 / 160 / 159 (+£64).
   - 12 Jan is the largest single gap (£15.1). Every night is under the 2-BR P25 for the band.
5. **P04 18–20 Feb (half term + Charli XCX): unchanged and stronger.** Barking is 31.2 / 31.2 / 29.9% (+24.4 / +24.0 / +22.4).
   - P04 is at 167 / 167 / 167, under the 2-BR P50 (182 / 187 / 180). −5% → +5% gives ≈ 185 / 185 / 185 (+£53), still under P75 (227 / 227 / 223). This is in a-reyhan-2012 / a-p04-dec-0912.
6. **P05 13–18 Feb (t-p05-valentine-2211 / t-feb-compression-2312): Reyhan moved −2% → −1% (+£6 a night).**
   - P05 is still £29–£59 under the 4-BR P50 (443–464) with SJW at +17.2 / +11.8 / +6.0 / +2.5 / +1.9 / +0.4.
   - 13–16 Feb −1% → +10% is supported (≈ +£180). 17–18 Feb −1% → +3% (≈ +£33).
7. **P13 February / March (t-feb-compression-2312):**
   - 15–16 Feb +5% on both twins (179 / 180 → ≈ 188 / 189; 173 / 173 → ≈ 182 / 182; +£36). SB +6.4 / +2.0.
   - 20 Feb +3% on both (+£11).
   - 14 Mar +2% (+£9), optional.
8. **Small, no separate DSO:** P04 8–10 Feb and 10 Mar (£0–£1.6), inside a-p04-dec-0912.

### LOWER than the PriceLabs default / recognise
- **P20 16 Jan +50% min 1 (Reyhan, 27 Dec):** 303 is £28 over the CW 2-BR P75 (275) on a 16.2% night (+1.3). The market does not back it. **+50% → 0%** gives ≈ £202, back near P50 (203). Min 1 is the right gap rule (t-gapfill-2012).
- **13 EW 8–28 Feb −5% (Reyhan, 27 Dec):** consistent with N1 at −8 to −18 vs STLY. It still sits over P75. Recognise it.
- **P05 5 Jan and 22–24 Jan cuts:** consistent with the market (−8.9; −11.5 / −6.4 / −8.6). Hold.
- **P20 6 Mar (Sarkodie, UNVERIFIED) and 13 EW 14 Feb:** markets below STLY. No raise.

**Hold:**
- P20 12–14 Mar (293^–289^ vs F 254.0); P20 8–12 Feb; P20 18–21 Feb (engine +£18–£20 after the bookings; Charli XCX).
- P13 / P20 / P04 / 13 EW 25–27 Mar (already over F); 19 EW 30 Dec £341.
- **P04 1–28 Mar min stay is 7 on every night** in the ^ pull. This is for the min-stay owner.

**April (outside the window, for the record):** the P05 18–24 Apr stay sold at 0.765 of PriceLabs and under the SJW 4-BR P25 on the two marathon-compressed nights. PriceLabs itself priced 22–25 Apr at +£100 to +£393 over the fortnight. The lesson for the min-stay and discount owners is that a 5-night minimum let a blended stay absorb the 23 Apr spike. **Do not discount 24–28 Apr:** SJW is +29.3 / +11.4 / +11.3 / +7.1 / +5.1 on those nights.

**Sum of the higher proposals (list, estimates):** P05 Jan £402 + SEG £327 + P13 Jan £113 + P11 £64 + P04 £53 + P05 Feb £213 + P13 Feb/Mar £56 = **£1,228 list**, before occupancy and channel factors (27 Dec: £875). This is not an expected-revenue figure.
- The rise is mostly Reyhan's 27 Dec 19:59–20:03Z saves (P05, SEG) and the unlogged P13 engine cut.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). There is no Market Dashboard and no Competitor Listings. Booking.com-only sales, such as P20 22–28 Feb, do not show in market occupancy.
2. **`price` vs Your Price:** they disagree on 120 open nights (P20 16 Jan 303 / 187; P04 26 Feb 148 / 174; P13 3–11 Jan; P05 4–7 / 24–28 Jan). Which one is live on the channels is NOT CHECKED.
3. **After 26 Feb, own prices exist only for P20, both P13 twins, P04 and 13 EW (^).** P05 has them only for 11 Apr – 1 May; P11 and SEG have none.
4. **Not pulled:** P01, P03, P08, P14, P02 / P07 / P09 / P10 (`pl_kpis` only). 3090701 uses the P13 market. P15–P19 are not in PriceLabs.
5. **Tonight (28 Dec):** `prices.csv` starts 29 Dec, so EW13's 28 Dec price after Reyhan's −15% and whether it sold are NOT CHECKED. Also NOT CHECKED here: whether P12, P11, P14 or SEG sold on 27 / 28 Dec.
6. **Event sources:** WebSearch summaries of official domains only; no full page reads.
   - **UNVERIFIED today:** BLOK3 / Whitehall, Sarkodie, N-Dubz, ENHYPEN, RUSH, UFC, the 25–27 Mar O2 acts, St Patrick's, Arsenal v Liverpool (date conflict), Lunar New Year, UCL knockout dates, Five Finger Death Punch, Two Door Cinema Club.
   - Conflicting times: Arsenal v Brentford. Carabao Cup kick-off and finalists are not set. Charli XCX has conflicting O2 listing pages.
   - No attendance figure is used except the London Marathon organiser's "100,000 People".
7. **Engine causes:** no `reason` pull. NOT CHECKED: P13 3–11 Jan −£9 to −£20; P20 +£441; P05 11 Jan −£59; the P11 / P12 lead steps.
8. **P05 18–24 Apr and P20 22–28 Feb:** the channel breakdowns are NOT CHECKED. The P05 split into LOS 10% × early booking 12% is an estimate, and about 0.966 remains unexplained. PriceLabs had not registered the P05 booking at 27 Dec 20:00:09Z.
9. **Thin fortnights:** the window-edge F for 25–27 Mar is n8–n10. Many EW nights are booked, so their F is notional.
