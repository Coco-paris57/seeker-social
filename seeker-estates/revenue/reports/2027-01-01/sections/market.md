# Market & demand calendar: run D = 2027-01-01 (window 2 Jan – 1 Apr 2027, plus P05 around the London Marathon)

## Sources and method
- **Policy read first.** I do not raise anything `data/policy.json` settles: the P02/P03/P06/P07 blocks, the P14 setup, P13 = one flat (3064856 + 3090701), the 15% / 20% stay discounts, the Visibility Booster, the Booking.com markup and stacked promotions, the handbacks. P06, P12 and P14 are numbers only and are left out of missed compression.
- **PriceLabs, read-only, one call per message (none in parallel): 21 calls.**
  - **10 × `get_listing_neighborhood_market`**: 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (SEG), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 3593001 (19 EW), 2699998 (P12), 3288517 (P06). All HTTP 200, Nearby Listings (airbnb), 350 listings, daily series 1 Jan – 26 Dec 2027. **19 EW is byte-identical to 13 EW again** (`cmp`). **The tool gave what was needed, so nothing is carried from 31 Dec.**
  - **3 × `get_user_logs`** (listing, group, account; 31 Dec – 1 Jan).
  - **4 × `get_listing_prices` reason=true (one night each)**: P11 12 Jan, P20 9 Feb, P13 3064856 5 Jan, SEG 4 Jan.
  - **4 × plain price pulls** past the snapshot: P20, P04, 3064856 (1 Mar – 1 Apr) and P05 (1 Mar – 30 Apr). Marked ^ below.
- **`data/snapshots/2027-01-01/market.csv`**: 10 rows, same columns and method as 31 Dec, source on every row (p25–p90 = Summary Table Base Price for the bedroom band; occ = `pl_kpis` 1 Jan `market_occupancy_next_30/60`; adr = mean daily Median Booked Price 1–30 Jan).
- **Fortnight test (unchanged):** F = mean `pricelabs_price` over the nights within ±7 days, excluding the event nights and 1–2 Jan unless the event is in that period (prices start 2 Jan). A night is compressed (C) when the bedroom-matched market is ≥ +1.0 pt over the fortnight's mean market occupancy. Booked / blocked nights stay in F at their stored price (as on 31 Dec). Scripts: `/tmp/claude-0/s/091863761857/scratchpad/market01/scripts/` (`ev.py` → `../ev_out.txt`; `saves.py`, `prop.py`, `per.py`, `dod.py`, `mkmarket.py`).
- **`prices.csv`: `smoobu_price` = `pricelabs_price` on every mapped row** (blank only on the unmapped 3090701 / SEG / EW13 / EW19 / P03 rows, as on 31 Dec). That includes the 31 reopened P12 nights.

## 1. Submarket table
Market occ = `market.csv` `market_occ_30/60` (PriceLabs Nearby Listings via `pl_kpis` 1 Jan). Prices = `market.csv` p25 / **p50** / p75 / p90 (Summary Table Base Price, bedroom band, n). Our occ = `pl_kpis` 1 Jan `occupancy_next_30/60`. Brackets = 31 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 | 1 | 33 / 26% (34 / 26) | 142 / **174** / 208 / 243 (190) | 174 | 13 EW 100 / 65% (100 / 67); 19 EW 100 / 87% (97 / 87) |
| Camden | P11 | 2 | 31 / 26% (31 / 26) | 224 / **290** / 332 / 357 (172) | 290 | **47 / 33% (20 / 20): the 3–10 Jan block** |
| Shepherd's Bush | P13 (both) | 2 | 23 / 19% (26 / 20) | 181 / **215** / 261 / 355 (118) | 215 | 10 / 5% (13 / 7) |
| St John's Wood | P05 | 4 | 31 / 25% (33 / 26) | 448 / **567** / 686 / 971 (94) | 564 | 47 / 37% (47 / 38) |
| NW8 | SEG 3588993 | 3 | 27 / 21% (28 / 22) | 310 / **388** / 492 / 661 (144) | 389 | **27 / 13% (10 / 5): 17–22 Jan booked** |
| Barking | P04 | 2 | 14 / 10% (17 / 12) | 143 / **175** / 222 / 282 (87) | 175 | 40 / 20% (43 / 22) |
| Canary Wharf | P20 | 2 | 24 / 17% (25 / 17) | 206 / **243** / 322 / 401 (151) | 249 | 53 / 48% (57 / 50) |
| Mile End (numbers only) | P12 | 2 | 29 / 22% (31 / 22) | 163 / **206** / 245 / 301 (122) | 206 | **20 / 10% (53 / 63): cancelled stay now released** |
| Marylebone (numbers only) | P06 | 2 | 32 / 25% (34 / 26) | 330 / **422** / 527 / 672 (227) | 421 | 40 / 68% (43 / 68) |
| Primrose Hill (numbers only) | P14 | 1 | 23 / 20% (`pl_kpis` only) | not pulled | – | 0 / 0% |
| Bayswater / Islington / Canary Wharf (P01) | P03 / P08 / P01 | – | 38/32, 35/27, 24/18 (`pl_kpis` only) | not pulled | – | 100%† |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 29/25, 20/15, 22/16, 19/13 | not pulled | – | 100%† |

† Handback or intentional block (numbers only). P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs: no market data. Market 30-day occupancy fell 1–3 pts everywhere (the window rolled past New Year). P50 moved ≤ £3 except Canary Wharf (−£6).

### Demand by period (1 Jan pull), with pickup vs 31 Dec
Cell = mean market occupancy (Δ STLY), mean P50, [pickup pts, P50 change £] (`per.py`).

| Submarket (ref) | Fri 1 Jan | 2–3 Jan | 4–31 Jan | 1–28 Feb | 1–31 Mar | 18–24 Apr |
|---|---|---|---|---|---|---|
| N1 1-BR (EW) | 72.3% (−0.5) £187 [+3.3] | 54.5% (−1.9) £168 [+1.8] | 35.9% (−4.9) £147 [+1.0, −1.0] | 20.9% (**−15.1**) £152 [+1.1] | 16.2% (−3.4) £164 | 15.6% (−0.4) £187 |
| Camden 2-BR (P11) | 85.6% (**+16.7**) £305 [+4.4] | 51.5% (−0.4) £231 [+2.6] | 31.8% (+2.2) £208 [+1.2] | 18.9% (+6.5) £236 [+0.1, +1.3] | 14.3% (+8.9) £257 | 20.9% (+8.9) £294 |
| Shepherd's Bush 2-BR (P13) | 69.1% (+3.8) £240 [+3.5] | 43.6% (−5.9) £194 [+0.8, +1.8] | 23.8% (**+9.0**) £180 [+0.3] | 14.2% (+3.9) £181 [+1.0] | 9.1% (+3.3) £200 [−1.0] | 17.2% (+9.0) £234 |
| St John's Wood 4-BR (P05) | 72.0% (+0.1) £605 [+2.7, **−34**] | 60.5% (−1.1) £473 [+1.3] | 28.0% (+0.1) £392 [+0.2] | 20.9% (+5.2) £446 [−0.6] | 18.5% (+7.2) £520 [−0.8] | **29.2% (+17.7) £620** [+0.2, +1.5] |
| NW8 3-BR (SEG) | 71.9% (+6.2) £474 [+1.4] | 50.2% (+6.4) £358 [+1.1] | 29.3% (+2.0) £295 [+0.6] | 20.2% (+1.9) £299 | 19.2% (+8.6) £354 [+0.6] | 20.9% (+3.6) £408 |
| Barking 2-BR (P04) | 54.1% (+2.8) £193 [**+5.5**] | 34.5% (+1.4) £166 [+1.3] | 13.3% (−0.9) £162 | 11.6% (+2.1) £166 | 7.3% (+3.3) £168 [+0.5] | 10.0% (+6.5) £180 |
| Canary Wharf 2-BR (P20) | 67.7% (+4.5) £268 | 44.8% (+7.8) £224 [+1.1] | 16.7% (−0.8) £201 [+0.6] | 8.3% (−1.4) £208 [**−2.3**] | 8.0% (−1.8) £232 [**−3.2**] | 12.8% (+6.8) £284 |
| Mile End 2-BR (P12) | 57.5% (−1.7) £226 | 45.6% (+2.8) £196 [−0.6, −4.1] | 21.8% (−7.0) £174 | 15.9% (+3.4) £181 | 11.7% (+3.8) £205 | 15.9% (+6.0) £230 |
| Marylebone 2-BR (P06) | 75.9% (**+13.8**) £430 [+2.2, +3.3] | 58.0% (+10.8) £355 [+2.5] | 29.1% (+4.7) £301 [+1.1, +1.2] | 19.6% (+5.6) £332 | 16.4% (+6.8) £374 | 17.4% (+7.9) £463 |

- **Overnight pickup was small and positive.** Largest single nights: Barking 1 Jan +5.5, Camden 1 Jan +4.4 / 2 Jan +3.8 / 29 Jan +3.7, SB 7–9 Feb +2.9 to +3.0 (Chinese New Year weekend), SJW 17–18 Jan +2.5 / +2.4, CW 4–5 Jan +1.7. Largest falls: SB 24–26 Feb −1.1, SJW 14 Jan / 30 Jan / 20 Feb −1.2 to −1.3, Mile End 15–17 Jan −1.0 to −1.1.
- **Shepherd's Bush is still the strongest forward market** (January +9.0 vs STLY; 10 Jan – 4 Feb windows +6.2 to +16.0, see §2). **N1 February is still the weak spot (−15.1).**
- **SJW 1 Jan P50 −£34** is a one-night move (NYE roll-off); February–April P50 held.

## 2. What changed since 31 Dec
### 2a. User edits: Reyhan saved 26 new DSOs on 31 Dec, 16:43:53–16:50:12Z (45 log entries with copies)
`get_user_logs` listing, 31 Dec – 1 Jan: **total 45**, all `add_custom_pricing` / `_from_parent`, all by Reyhan, web, one IP address on one login. Group and account logs: **0 and 0**. Yesterday's 07:00Z read (0 entries for 30–31 Dec) came before these saves, so it is consistent. Most saves are Sunday–Thursday blocks (P11 22 Jan – 28 Feb is the exception); all at min stay 3 except P04 18–20 Jan (min 2):

| Listing | New DSO (31 Dec) | Open nights now | £ change on those nights vs 31 Dec file | Market on those nights (Δ STLY) | Against the market? |
|---|---|---|---|---|---|
| **P13 3064856 + 3090701 + Vrbo copy** (copied from parent) | 3–7, 10–14, 17–21, 24–28 Jan, 31 Jan – 4 Feb: **−15%** (was −10%) | 25 + 25 | −£243 / −£279 | SB 3–7 Jan −1.2 (3 Jan −12.3); **10–14 Jan +10.4; 17–21 Jan +13.4; 24–28 Jan +6.2; 31 Jan – 4 Feb +16.0** | **Yes, on 20 of 25 nights.** 3064856 is under the 2-BR P25 on 18 of 25 (116–145) |
| **SEG 3588993** | 3–7, 10–14, 24–28 Jan, 31 Jan – 4 Feb: **−15%** (was −8%) | 20 | −£84 (24–28 Jan rose +£211, cause NOT CHECKED) | NW8 +4.3 / +3.3 / +3.9 / **+6.6** | **Yes.** Under P25 on 11 of 20 |
| **P11 3064196 + Vrbo copy** | 11–14 Jan −15% (was −10%); 18–21 Jan −10%; **22 Jan – 28 Feb −5%**; 24–28 Jan −10% | 45 | net −£280 on 37 open nights (`dod.py`) | **11–14 Jan +1.9 (Masters, 12–13 Jan +4.1 / +3.8)**; 18–21 −0.6; **24–28 Jan +7.4; 22 Jan – 28 Feb +6.8** | **Yes, except 18–21 Jan.** 24–28 Jan: all 5 under P25 (136–156) |
| **P20 3547481** | 24–28 Jan −15% (was −10%); **7–11 Feb −15%** (was −8%; Cisco Live) | 10 | −£145 | CW +0.6; **−0.5** (7–11 Feb under the fortnight mean) | Neutral on market data; 7–11 Feb cuts through a verified whole-venue ExCeL event (§3) |
| **P04 3562176** | 4–7 Jan −15% then **−20%**; 10–12 Jan −20%; **18–20 Jan −10% min 2** | 10 | −£82 | Barking −3.5 / −8.4 / +0.7 | Price: with the market. **Min 2 on 18–20 Jan conflicts with the standing P04 rule (never under 3 nights): confirm or revert (Corentin)** |
| P12 2699998 + Vrbo copy (numbers only) | 6–7, 10–14, 17–21, 24–28 Jan, 31 Jan – 4 Feb: −15% | 22 | −£971 (most vs the stale "booked" prices) | Mile End −1.0 / −12.7 / −8.8 / −3.6 / +1.9 | numbers only |
| P06 3288517 (numbers only) | 4–7 Jan, 24–28 Jan: −15% | 9 | −£179 | Marylebone +6.7 / +4.1; all 9 under P25 (185–200) | numbers only (a-p06-reopen-0912) |

- **So the 31 Dec 16:45–16:53Z push wave (b) was save-triggered, not automatic.** Each listing pushed within about a minute of its last save: P12 16:45:00 (saves 16:43:53–16:44:42), P11 16:46:11 (16:45:15–16:45:43), P13 16:47:01 (16:46:14–16:46:43), P06 16:47:56 (16:47:28–39), P20 16:48:41 (16:48:12–23), P04 16:49:34 (16:48:44–16:49:20), SEG 16:50:29 (16:49:40–16:50:12). **P05's 16:46:59Z refresh has no save behind it** (no P05 entry): trigger NOT CHECKED.
- **None of Reyhan's 29 Dec saves was reverted; on the overlapping nights the 31 Dec saves made them deeper** (P13 −10% → −15%, SEG −8% → −15%, P11 −10% → −15%, P20 −10% / −8% → −15%, P04 −15% → −20%). This belongs with a-reyhan-3012 as "confirm or revert" for Corentin, together with the earlier asks it supersedes.

### 2b. Do the 29 Dec cuts and the OBA cuts still run against the market? (reason reads today)
| Night | Unc. | OBA | Other | DSO | Price | Market (Δ STLY), `nhood_occ` | Read |
|---|---|---|---|---|---|---|---|
| **P13 3064856 Tue 5 Jan** | 213 | **−30%** → 149 | Booking Recency −6% → 140 | **−15%** (was −10%) → 119 | 119 (Your Price 127; min 110) | SB −0.7 on the night; 25%; SB 10 Jan – 4 Feb +6.2 to +16.0 | **Yes for the block.** £9 over the listing minimum |
| **SEG Mon 4 Jan** | 344 | **−20%** → 275 | – | **−15%** (was −8%) → 234 | 234 (Your Price 253) | NW8 **+12.7**; 39% | **Yes.** £67 under the 3-BR P50 (301) that night |
| **P11 Tue 12 Jan (Masters)** | 195 | **−15%** (was −20%: the 3–10 Jan block lifted occupancy) → 165 | – | **−15%** (was −10%) → 141 | 141 (140) | Camden +4.1; 28% | **Yes.** The OBA relief went straight into the deeper DSO. £13 under the 2-BR P25 (154) |
| P20 Tue 9 Feb (Cisco Live) | 245 | **0%** | – | **−15%** (new) → 208 | 208 (Your Price 225; min 180) | CW +2.2; 8.1% | OBA is no longer a factor on P20 February. The cut is all DSO |
- **P05 (29 Dec −20% on 4/6/7 and 25–28 Jan): the market case is weaker than yesterday.** SJW is +1.9 / +0.5 / +1.3 on 4/6/7 Jan (31 Dec: +3.2 / +1.7 / +1.3) and −1.9 / +2.2 / +4.4 / −4.0 on 25–28 Jan. P05 sits £35–£41 under the 4-BR P25 on 4/6/7 Jan. I now ask for −20% → −8%, not 0% (§4).
- **P20 3–5 Jan (−15% since 29 Dec): the case is stronger.** CW +10.4 / +6.6 / +7.7 vs STLY (31 Dec: +10.7 / +6.3 / +7.4). P20 202 / 198 / 198 is at the 2-BR P50 (208 / 206 / 202).
- **P04 January (−15% / −20%):** with the market (Barking 4–12 Jan −3.5 / −8.4), except **14 Jan (EAG360, +10.6)**, still at −15% → 113.

### 2c. What the 31 Dec refresh did to open nights (`prices.csv` 31 Dec → 1 Jan, `dod.py`)
| Listing | Net on nights open today | Main moves |
|---|---|---|
| P13 3064856 / 3090701 | −£349 on 53 / −£378 on 55 | the −15% windows (−£7 to −£14 a night); **15 Jan 152 → 132 on 3064856 only** (not a save window; cause NOT CHECKED; the twins now differ by £19 that night) |
| P11 | −£280 on 37 | 18–31 Jan −£5 to −£14 a night; **3–10 Jan now Blocked** (8 nights) |
| SEG | **+£259 on 53** | −15% windows −£12 to −£19; but 16 Jan 250 → 320, 23 Jan 266 → 340, 24–30 Jan +£39 to +£75 a night: rises next to the new 17–22 Jan booking and beyond 15 days out. Cause NOT CHECKED (OBA band change is an inference) |
| P20 | −£133 on 28 | 24–28 Jan −£9 to −£26; 7–11 Feb −£10 to −£19 (min 4 → 3); 3–7 Jan +£1 to +£7 |
| P04 | −£69 on 40 | 4–7 Jan 105 → 97; 10–12 Jan −£8; 18–20 Jan −£8 to −£9; 30 Jan 126 → 149 |
| P05 | −£52 on 31 | 21 Jan −£9, 25 Jan −£6; 30 Jan 366 → 406 (booked) |
| P06 (numbers only) | −£179 on 15 | 4–7 Jan −£13 to −£16; 24–28 Jan −£25 |
| P12 (numbers only) | −£1,737 on 55 | see 2d |
| 13 EW / 19 EW | −£9 on 15 / −£67 on 9 | 19 EW February −£8 to −£15 (booked nights) |

### 2d. P12: the cancelled 20 Jan – 19 Feb nights are open in PriceLabs (t-p12-plcal-3112 fixed)
- All **31 nights 20 Jan – 19 Feb are now Available** (refresh 31 Dec 16:44:59Z). `pl_kpis` P12 next_30 / next_60 = **20% / 10%** (31 Dec 53% / 63%). Both P12 copies agree (the Vrbo copy 20% / 10%).
- PriceLabs now prices those 31 nights at **£5,928** (31 Dec, while still counted booked: £7,017; −£1,089). Range £153–£231, min stay 3; **none under the Mile End 2-BR P25**. Market over the same nights: 17.8% (+0.5 vs STLY), P25 £148, P50 £178.
- `smoobu_price` = `pricelabs_price` on all 60 P12 rows, so Smoobu already carries these prices.
- P12 open nights 2 Jan – 2 Mar: 56, £10,678 (31 Dec: 54 / £11,956 stated by the open action). This is for a-p12-handback-0412 (numbers only; hand back or continue is Corentin's decision).

### 2e. Calendar changes (numbers only)
- **P11 3–10 Jan: Blocked** (8 nights, PriceLabs "Blocked"). Who set it and why: NOT CHECKED (no Smoobu GET made by me). It removed the P11 3 Jan missed-compression row.
- **SEG 17–22 Jan: Booked** (6 nights). Channel, value and booked date: NOT CHECKED here (Smoobu).
- P07 / P10 / P01 all Blocked (handbacks). No other availability change on the tested units.

## 3. Demand calendar, 2 Jan – 1 Apr 2027 (+ P05 April)
**Re-checked 1 Jan 2027 with WebSearch limited to the official domain named.** These are search summaries of official pages, not full page reads. Attendance is quoted only where the source states it (London Marathon: "100,000 People"). VENUES (`build/properties.py`): O2 → P01 / P09 / P07 / P04; ExCeL → P01 / P04 / P07 / P15; Alexandra Palace → P08 / P11; Twickenham → P18 / P10 / P13 / P16; Wembley → P10 / P13 / P02; Emirates → P08. Proximity mappings (mine, not in VENUES): P20 → O2 / ExCeL; 13 / 19 EW → Emirates / Alexandra Palace; P05 → London Marathon; central units → Trafalgar Square (CNY).
"Mkt" = market occupancy on the night (Δ STLY) vs the fortnight market mean. "Ours vs F" = our price vs the surrounding fortnight's average (O = open, b = booked). "Prices it?" = ours > F.

| Dates | Event, venue | Source (checked 1 Jan 2027) | Units | Mkt / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| Sat 2 Jan | Darts SF 19:30 (doors 18:00), Alexandra Palace; Arsenal v Ipswich 15:00, Emirates | [PDC session times](https://www.pdc.tv/wcfaq/session-times), [PDC ticket guide](https://www.pdc.tv/wcfaq/ticket-guide); [Arsenal January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr): verified | **SEG open (min 3)**; all others booked | compression: NW8 55.6 (+4.9) vs 38.2 C; Camden 60.9 (+4.2) | SEG 377 vs 233.6 | yes (+£143.4) |
| **Sun 3 Jan** | **Darts final 20:00** (doors 18:30), Alexandra Palace; spring term starts Mon 4 Jan | PDC session times: verified; [Camden term dates](https://www.camden.gov.uk/term-dates): verified | P20, SEG, P13 ×2 open; P11 now Blocked | C: CW 38.9 (**+10.4**) vs 23.7; NW8 44.8 (+7.9) vs 35.8; SB 35.7 (**−12.3**) vs 28.7 | P20 202 vs 204.9; SEG 243 vs 227.4; P13 120 vs 121.4; 3090701 138 vs 138.9 | SEG yes; **P20 no (−£2.9)**; P13 no, but SB is below STLY |
| Tue 5 Jan | Arsenal v Brentford, Emirates | Arsenal January: date verified; time conflicts (19:15 club news vs 19:30 residents page) | 13 / 19 EW booked | N1 41.1 (−3.7): none | – | – |
| **Sun 10 – Sun 17 Jan** | **Masters snooker, Alexandra Palace** (Wilson v O'Sullivan Wed 13 Jan 19:00; several sessions sold out) | [WST Masters 2027](https://www.wst.tv/tickets/masters-tickets-2027/), [WST draw](https://www.wst.tv/news/2026/december/05/johnstone-s-paint-masters-2027-draw/): verified 10–17 Jan | P11 (VENUES): 10 Jan Blocked, 11–14 open, 15–17 booked; EW booked | Camden 12 Jan 35.3 (+4.1) vs 34.0 C; 11 / 13 Jan +2.3 / +3.8 (not C) | **P11 11–14 Jan 133 / 141 / 141 / 143 vs F 155.4** | **12 Jan no (−£14.4)**; all four nights under the 2-BR P25 (149–156). Reyhan's 31 Dec −15% sits on all four |
| Tue 12 – Thu 14 Jan | EAG360, ExCeL | [ExCeL what's on](https://www.excel.london/whats-on): listing only (no detail page) | P04 (P20 booked) | **Barking 14 Jan 22.2 (+10.6) vs 13.9 C**; 12–13 Jan soft (−7.1 / −1.5) | P04 102 / 111 / 113 vs 121.1 | **14 Jan no (−£8.1)** |
| Fri 15 Jan | Anirudh, The O2 (doors 18:30) | [O2 Anirudh](https://www.theo2.co.uk/events/detail/anirudh-2027): verified 15 Jan | P04 / P20 booked | Barking +12.2; CW +1.4 | booked | – |
| Sat 16 Jan | aespa, The O2 (doors 18:30) | [O2 aespa](https://www.theo2.co.uk/events/detail/aespa-2027): verified 16 Jan | P04 booked; **P20 open** | CW 17.2 (−1.0) vs 16.3: not C | **P20 269 vs 206.2** | yes (+£62.8); at the 2-BR P75 (268). Reyhan's +50% min 1 holds it |
| Sat 23 – Sun 24 Jan | MegaCon Live, ExCeL; Arsenal v Newcastle Sat 23 Jan 17:30 | [ExCeL MegaCon](https://www.excel.london/visitor/whats-on/megacon-live): verified; Arsenal January (17:30; hospitality agrees) | P20 open; P04 / EW booked | CW 15.9 / 10.5 (+0.4 / −0.1) vs 14.0: 23 Jan C | P20 216 / 183 vs 210.0 | 23 Jan yes (+£6.0); 24 Jan market soft, and now under Reyhan's new −15% |
| Wed 27 – Thu 28 Jan | Festival of Genomics & Biodata, ExCeL | ExCeL what's on: verified 27–28 Jan (listing) | P20; P04 | soft: CW 11.4 / 13.0 (+1.1 / −0.5) vs 12.1; Barking 7.4 | P20 194 / 189 vs 213.9; P04 144 / 142 vs 139.3 | market soft (P20 under the new −15%) |
| Fri 29 Jan | BLOK3, The O2 (doors 18:30) | [O2 BLOK3](https://www.theo2.co.uk/events/detail/blok3-2027): **verified today** (was UNVERIFIED) | P20; P04 | soft: CW 11.5 (+0.3) vs 11.3; Barking 8.6 | P20 233 vs 211.1; P04 147 vs 137.5 | yes; market soft |
| Sat 30 Jan | Jack Whitehall: Bad Influence, The O2 (13:00 and 18:30) | [O2 Jack Whitehall](https://www.theo2.co.uk/events/detail/jack-whitehall-bad-influence): **verified 30 Jan on the event page** (one O2 listing page still shows 29 Jan) | P20; P04 | CW 13.1 (−1.2) vs 10.7 C; Barking 9.9 (−5.1) vs 8.9 C | P20 235 vs 213.4; P04 149 vs 136.9 | yes (+£21.6 / +£12.1) |
| **Sun 7 Feb** | **Chinese New Year, Trafalgar Square** (parade 10:00; London festival 6–20 Feb) | [Visit London CNY 2027](https://www.visitlondon.com/things-to-do/event/4733685-chinese-new-year-in-london): verified 7 Feb | P11, SEG, P13 ×2 open; P05 / EW booked | **Camden 20.9 (+11.0) vs 18.7 C; NW8 29.3 (+15.4) vs 21.4 C**; SB 13.9 (+5.4) vs 18.4 (not C) | P11 182 vs 182.4; SEG 276 vs 255.7; P13 170 vs 171.9 | SEG yes; **P11 no (−£0.4)**, marginal (Reyhan's new −5%) |
| Sat 6 or Sun 7 Feb | Arsenal v Liverpool, Emirates | **UNVERIFIED:** club February news Sun 7 Feb 16:30; residents / hospitality pages Sat 6 Feb 15:00 | EW booked | – | – | – |
| Mon 8 – Fri 12 Feb | Cisco Live, ExCeL (whole venue; opening session Sun 7 Feb 12:00–18:30) | [ExCeL Cisco Live](https://www.excel.london/visitor/whats-on/cisco-live-2027), [ExCeL news](https://www.excel.london/news/cisco-live-returns-to-excel-london): verified | P04; P20 | **Barking 8 / 9 / 10 Feb +9.1 / +8.0 / +2.9**, C on 8 / 10 / 12; CW 9.3 / 7.6 / 6.8 / 6.8 / 7.6 vs 8.7 (C on none) | P04 137 / 135 / 135 / 132 / 141 vs 135.8; **P20 228 / 208 / 207 / 202 / 247 vs 236.6** | **P04 10 Feb no (−£0.8)**; P04 £29–£36 under the 2-BR P50. P20 8–11 Feb under F after the new −15% (not a test failure: CW does not compress) |
| Sat 13 Feb | Valentine's eve | calendar date | all open | SJW **29.3 (+15.8)**; Camden 24.6 (+3.5); NW8 23.8 (−1.2) | over F on all 8 open units | yes, but P05 395 is £60 under the 4-BR P50 (455) |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium (Twickenham)**; Valentine's Day | [Six Nations England fixtures](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues): verified (one build-up page shows "Stade de France 20:10"; every other official page says Allianz Stadium 15:10) | P13 (VENUES); all open | **SB 19.2 (+5.2) vs 14.3 C**; SJW 24.1 (**+7.9**) vs 21.9 C; N1 22.8 (**−16.7**) C | P13 176 vs 175.2; 3090701 173 vs 172.5; **P05 372 vs 385.4**; 13 EW 187 vs 192.8 | **P05 no (−£13.4)**; P13 yes by +£0.8 / +£0.5; 13 EW no, but N1 −16.7 |
| **Mon 15 – Fri 19 Feb** | February half term | [Camden term dates](https://www.camden.gov.uk/term-dates): verified 15–19 Feb | all open | **Barking Thu–Fri 31.2 / 31.2 (+24.4 / +24.0)** vs 11.8; SB Mon 20.2 (+4.8); Camden Fri 23.1 (+10.4); SJW Mon–Tue +0.8 / +0.1 | see §4 | yes on Barking Thu–Fri, Camden Fri, CW Thu–Fri, NW8 Fri; **no on SB Mon (−£3.1 / −£3.2) and P05 Tue (−£3.9)** |
| **Fri 19 – Sat 20 Feb** | **Charli XCX, The O2** (doors 18:30) | [O2 Charli XCX](https://www.theo2.co.uk/events/detail/charli-xcx-2027): verified 19–20 Feb (stale O2 listings show 24 Feb and 3–5 Mar; not used) | P04; P20 | **Barking 31.2 / 29.9 (+24.0 / +22.4) vs 10.8**; CW 11.5 / 12.9 (+3.1 / +4.7) vs 7.9 | P04 154 / 156 vs 135.8; P20 271 / 263 vs 249.6 | yes, **but P04 is £26–£35 under the 2-BR P50 (189 / 182)** |
| Sat 20 Feb | England v Italy 16:40, Allianz Stadium; Arsenal v Fulham 12:30 (20:00 if Arsenal play away in the UCL KPO that week) | [Six Nations England v Italy](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up); [Arsenal February](https://www.arsenal.com/news/february-premier-league-fixtures-confirmed-alevp6m1ypfl): verified | P13; 13 EW | **soft:** SB 12.1 (−4.0) vs 12.0; N1 −18.1 | P13 179 vs 176.1 | n/a (market soft) |
| Fri 26 – Sun 28 Feb | Motorsport Expo, London International Motor Show, Car Culture UK (26–28); 100% Optical (27 Feb – 1 Mar), ExCeL | [ExCeL motoring launches](https://www.excel.london/visitor/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027), ExCeL what's on (100% Optical): verified | P04; P20 booked 26–27 | Barking 26 / 27 Feb 11.7 / 11.7 (+6.8 / +4.5) vs 9.5 C | **P04 136 / 138 / 128 vs F 153.0** | **no (−£17.0 / −£15.0)**. F includes early March (DSO −2%, 166–179) |
| Wed 3 – Thu 4 Mar | Event Production Show (+ International Confex, The PA Show), ExCeL | [ExCeL EPS 2027](https://www.excel.london/whats-on/event-production-show): **verified today** | P20; P04 | soft: CW 6.0 / 8.2 (−5.1 / −2.5); Barking 4.0 / 5.3 | P20 251^ / 256^ vs 251.4 | market soft |
| Wed 10 – Thu 11 Mar | Tech Show London, ExCeL | ExCeL what's on (Cloud & Cyber Security Expo, part of Tech Show London): verified 10–11 Mar | P04; P20 | Barking 6.7 / 9.2 (+4.3 / +4.7) vs 5.2 C; CW soft | P04 172^ / 177^ vs 174.4 | **10 Mar no (−£2.4)**; 11 Mar yes (+£2.6) |
| **Fri 12 – Sun 14 Mar** | **C2C: Country to Country, The O2 (12–14)**; **England v Scotland Sat 13 Mar 16:40, Allianz Stadium** | [O2 C2C](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027): verified; [England v Scotland](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-scotland-13032027-1640/build-up): verified | P20; P04 (C2C); P13 (rugby) | CW 13.8 / 14.5 / 13.5 vs 6.5 C, but −1.7 / −4.4 / −0.9 vs STLY; SB 12 / 13 Mar 8.5 (+2.6 / −0.2) C | P20 295^ / 296^ / 293^ vs 253.9; P04 180^ / 182^ / 179^ vs 175.9; P13 239^ / 238^ vs 229.6 | yes (P20 +£39–£42; P04 +£3–£6; P13 +£8–£9) |
| Tue 16 – Thu 18 Mar | London Book Fair, ExCeL | [ExCeL LBF news](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel): verified 16–18 Mar | P20; P04 | soft: CW 4.5–7.4 vs 8.4; Barking 2.6–2.7 vs 8.1 | P20 241^–259^ vs 271.1 | market soft |
| Fri 19 – Sun 21 Mar | MOVE IT, ExCeL | [ExCeL MOVE IT 2027](https://www.excel.london/visitor/whats-on/move-it-2027): verified 19–21 Mar | P04; P20 | Barking 20 / 21 Mar 10.5 / 11.8 (+0.8 / +7.5) vs 7.6 C; CW soft | P04 190^ / 182^ vs 181.6 | yes |
| Sun 21 Mar | Carabao Cup final, Wembley (kick-off TBC) | [Wembley](https://www.wembleystadium.com/events/2027/The-Carabao-Cup-Final-2027), [EFL](https://www.efl.com/competitions/carabao-cup/): verified 21 Mar | P13 | SB 7.6 (+1.6) vs 9.9: soft | P13 227^ vs 239.0 | market soft |
| Thu 25 – Sun 28 Mar | Last day of spring term Thu 25 Mar; Easter holidays from Fri 26 Mar (to 9 Apr) | [Camden term dates](https://www.camden.gov.uk/term-dates): verified | P20; P13; P04; P05 (19–27 Mar booked) | C: CW 10.7–12.3 (+1.3 to +4.6); SB 13.0–16.3 (+0.8 to +8.8); Barking 11.6–12.5 (+8.2 to +9.9) | P20 294^ / 289^ / 287^ / 282^ vs 275.3–275.5; P13 259^–265^ vs 239.2–241.7; P04 187^–191^ vs 187.2–187.5 | yes (P04 25 Mar level at 187 vs 187.2, market 9.7 vs 9.6: not C) |
| **Sat 24 – Sun 25 Apr** (outside the 90 days; P05) | **Double TCS London Marathon** ("100,000 People"; men's elite Sat, women's elite Sun) | [London Marathon Events announcement](https://www.londonmarathonevents.co.uk/london-marathon/article/announcing-2027-tcs-london-marathon-double-two-days-one-event-100000-people): verified | P05 (proximity) | SJW 4-BR 18–24 Apr 29.2% (+17.7); 24 Apr 44.6% (+28.7), P75 £878 / P90 £1,222; 25 Apr 25.3% (+11.4), P75 £788 | **P05 24 / 25 Apr 897 / 833 open vs F 586.8** (31 Dec: 918 / 848; uncustomized 1,330 / 1,193) | **yes:** over P75 on both nights. 18–23 and 29–30 Apr booked; only the exact 24–29 Apr stay (min 5) can sell |

**Changes vs 31 Dec (events):**
- **Re-verified today:** darts SF / final, Arsenal January and February, Masters, EAG360 / MegaCon / Genomics / Tech Show / LBF / MOVE IT, Anirudh, aespa, Cisco Live, Six Nations (three England home fixtures), Charli XCX, the ExCeL motor shows, C2C, the Carabao Cup final, Camden term dates, Chinese New Year, the London Marathon.
- **Now verified and added to the test:** BLOK3 (29 Jan) and Jack Whitehall (30 Jan) from their O2 event pages; 100% Optical (27 Feb – 1 Mar) and the Event Production Show (3–4 Mar) from ExCeL pages. None of them fails the test.
- **Still UNVERIFIED (not used):** Arsenal v Liverpool (6 vs 7 Feb), UCL knockout dates, N-Dubz, Sarkodie, ENHYPEN, RUSH, UFC Fight Night, St Patrick's, the 25–27 Mar O2 acts, and the O2's other January listings (Five Finger Death Punch 23 Jan, A Boogie Wit Da Hoodie 27 Jan, Two Door Cinema Club 28 Jan: seen only in a search summary).
- The **London AI Forum** (8–12 Feb) that some sites advertise is **not booked at ExCeL** (ExCeL notice): not used.

## 4. Missed compression, and where our price should differ from the PriceLabs default
**Missed compression (verified event, night compressed ≥ +1.0, open, price ≤ F): £82.3 over 12 unit-nights** (31 Dec: £86.5 over 10). **Leaving out the three nights where the market is below STLY** (P13 3 Jan £1.4, 3090701 3 Jan £0.9, 13 EW 14 Feb £5.8): **£74.2 over 9** (31 Dec: £76.8 over 8).

| Ref | Night | Event | Ours vs F | Gap £ | Market night vs F (Δ STLY) | Change vs 31 Dec |
|---|---|---|---|---|---|---|
| **P04** | **Fri 26 Feb** | ExCeL motor shows | 136 vs 153.0 | **17.0** | Barking 11.7 vs 9.5 (**+6.8**) | was 18.2 |
| **P04** | **Sat 27 Feb** | ExCeL motor shows / 100% Optical | 138 vs 153.0 | **15.0** | Barking 11.7 vs 9.5 (+4.5) | was 16.2 |
| **P11** | **Tue 12 Jan** | **Masters snooker** | 141 (Your Price 140) vs 155.4 | **14.4** | Camden 35.3 vs 34.0 (**+4.1**) | was 16.4. OBA eased −20% → −15%, DSO deepened −10% → −15% (31 Dec save) |
| **P05** | **Sun 14 Feb** | England v France / Valentine's | 372 vs 385.4 | **13.4** | SJW 24.1 vs 21.9 (**+7.9**) | was 11.6 (F rose). The 29 Dec −8% save |
| **P04** | **Thu 14 Jan** | **EAG360, ExCeL** | 113 vs 121.1 | **8.1** | Barking 22.2 vs 13.9 (**+10.6**) | was 13.4 (F fell with the new 4–12 Jan cuts; the night itself 115 → 113) |
| 13 EW | Sun 14 Feb | England v France / Valentine's | 187 vs 192.8 | 5.8 | N1 22.8 vs 21.0 (**−16.7**) | was 5.1; no raise |
| **P20** | **Sun 3 Jan** | **Darts final** | 202 vs 204.9 | **2.9** | CW 38.9 vs 23.7 (**+10.4**) | **new** (F rose as 4–7 Jan moved up) |
| P04 | Wed 10 Mar | Tech Show London | 172^ vs 174.4 | 2.4 | Barking 6.7 vs 5.2 (+4.3) | new (was +£0.3 over F) |
| P13 | Sun 3 Jan | Darts final | 120 vs 121.4 | 1.4 | SB 35.7 vs 28.7 (**−12.3**) | new; below STLY, no raise |
| 3090701 | Sun 3 Jan | Darts final | 138 vs 138.9 | 0.9 | SB 35.7 vs 28.7 (−12.3) | new; below STLY, no raise |
| P04 | Wed 10 Feb | Cisco Live | 135 vs 135.8 | 0.8 | Barking 12.7 vs 11.6 (+2.9) | was 0.5 |
| P11 | Sun 7 Feb | Chinese New Year | 182 vs 182.4 | 0.4 | Camden 20.9 vs 18.7 (**+11.0**) | was 0.1 (Reyhan's new −5%) |

**Cleared since 31 Dec:** P11 3 Jan (now Blocked); P13 14 Feb (now +£0.8 over F; 3090701 +£0.5).

**Calendar nights (half term), same test: £12.4 over 5** (31 Dec: £38.1 over 6). Market-backed remainder (Δ STLY > 0): **£10.2 over 3**: P13 15 Feb £3.1, 3090701 15 Feb £3.2 (SB +4.8), P05 16 Feb £3.9 (+0.1). Left out: P13 / 3090701 16 Feb (−0.2).

### HIGHER than the PriceLabs default (to Corentin as confirm or revert; list deltas are estimates)
List delta = current `price` ÷ (1 + current DSO) × (1 + proposed DSO), all else held (`prop.py`). Not expected revenue. Items marked (31 Dec) reverse a save made yesterday at 16:43–16:50Z; the rest reverse Reyhan's 29 Dec saves (a-reyhan-3012) or earlier asks.
1. **P13 Shepherd's Bush, January – mid-February (a-reyhan-1612, a-reyhan-2712, t-p13-parent-2712, t-pl-1819dec-0412).** Still OBA −30% and Booking Recency −6% under the DSO; 31 Dec DSO was copied to 3090701 and the Vrbo copy from the parent.
   - **10–14, 17–21, 24–28 Jan and 31 Jan – 4 Feb (31 Dec −15%) → 0% on 3064856 / −1% on 3090701:** +£498 / +£477. SB +10.4 / +13.4 / +6.2 / +16.0; 3064856 is under P25 on 13 of these 20 nights.
   - **8–9, 15–16, 22–23, 29–30 Jan (−10%) → 0% / −1%:** +£130 / +£122.
   - **3–7 Jan: revert only to −10%** (SB −1.2, 3 Jan −12.3): +£35 / +£40.
   - **5–12 Feb (−8%) → 0% / −1%:** +£123 / +£106 (SB 7–9 Feb picked up +2.9 to +3.0 overnight).
   - **14–15 Feb (−8%) → +5% / +4%** (England v France, half-term Monday; SB +5.2 / +4.8): +£49 / +£45.
   - Keep −8% on 13 and 16–28 Feb. **P13 subtotal about +£1,626.**
2. **SEG (t-seg-cancel-2712):** 3–7, 10–14, 24–28 Jan and 31 Jan – 4 Feb (31 Dec −15%) → 0%: **+£818** (NW8 +4.3 / +3.3 / +3.9 / +6.6; 4 Jan reason: 344 → OBA −20% → DSO −15% → 234). Other January nights −8% → 0%: +£215. 5–13 Feb −6% → 0% (NW8 7 Feb +15.4): +£158. **SEG subtotal +£1,191.** Keep −6% from 14 Feb (NW8 14–18 Feb −7.1 to −10.9).
3. **P11 Camden (a-discount-cut, t-pl-1819dec-0412):** **12–13 Jan (Masters) −15% → 0%:** +£50; 11 and 14 Jan revert to −10%: +£16. **24–28 Jan (31 Dec −10%) → 0%:** +£81 (Camden +7.4, all five under P25). **22–23 Jan and 29 Jan – 28 Feb (31 Dec −5%) → 0%:** +£272 (Camden +6.8 mean; 7 Feb CNY +11.0). Recognise 18–21 Jan −10% (Camden −0.6). **P11 subtotal +£419.**
4. **P05 St John's Wood (a-reyhan-2812, a-reyhan-2012, t-p05-valentine-2211):** 4 / 6 / 7 Jan −20% → **−8%** (was "0%" on 31 Dec; SJW weakened to +1.9 / +0.5 / +1.3): +£129. 26–27 Jan −20% → −8% (+2.2 / +4.4): +£99; hold 25 and 28 Jan. **11–12 Feb −8% → 0%** (SJW +17.0 / +18.0): +£66. **13–14 Feb −8% → +10%** (SJW +15.8 / +7.9; P05 £60–£64 under P50): +£150. 15 Feb: hold (SJW +0.8, down from +2.0). **P05 subtotal +£445.**
5. **P20 Canary Wharf (a-p20-dec-0212):** **3–5 Jan −15% → 0%** (CW +10.4 / +6.6 / +7.7; 3 Jan is missed compression): +£106. **7–11 Feb (31 Dec −15%) → back to −8%**: +£87. Cisco Live takes the whole of ExCeL, but CW does not compress on those nights, so this is a revert to the state recognised on 31 Dec, not a raise. 24–28 Jan (31 Dec −15%) → back to −10%: +£55 (CW +0.6). **P20 subtotal +£248.**
6. **P04 Barking (a-p04-dec-0912):** 14 Jan (EAG360, +10.6) −15% → 0%: +£20. 8–10 Feb (Cisco Live; +9.1 / +8.0 / +2.9) → 0%: +£45. 18–20 Feb (half term + Charli XCX; +24.4 / +24.0 / +22.4) → +5%: +£77, still under P75. 26–27 Feb (motor shows) → 0%: +£30. **P04 subtotal +£173.** Recognise 4–7 and 10–12 Jan −20% (Barking −3.5 / −8.4) and 18–20 Jan −10% on price, **but 18–20 Jan min 2 breaks the standing P04 minimum of 3: confirm or revert (Corentin).**

**Sum of the higher proposals (list, estimates): about £4,101** (P13 £1,626, SEG £1,191, P05 £445, P11 £419, P20 £248, P04 £173; 31 Dec: £3,313). The rise is mostly Reyhan's 31 Dec saves.

### LOWER than the PriceLabs default / recognise
- **P20 16 Jan +50% min 1 (aespa):** 269 vs F 206.2, at the 2-BR P75 (268); CW 17.2 (−1.0). Hold (as on 31 Dec). Not a missed night.
- **Recognise:** 13 EW / 19 EW February −5% and March −2% (N1 −15.1 February; both over P75); P04 January outside 14 Jan; P20 17–23 Jan; P11 18–21 Jan; P13 / SEG 16–28 Feb −8% / −6%.
- **No raise:** P13 3 Jan (−12.3), 13 EW 14 Feb (−16.7), P13 20 Feb (−4.0), P13 21 Mar (soft), P20 / P04 16–18 Mar (LBF, soft).
- **Hold:** P20 12–14 Mar (293^–296^ vs F 253.9; CW below STLY), P20 18–20 Feb, P13 / P20 / P04 25–28 Mar (already over F).
- **P05 April (outside the window):** 24 / 25 Apr 897 / 833 are over the SJW 4-BR P75 (878 / 788) and under P90 (1,222 / 1,129); 26–28 Apr 625 / 526 / 526. They fell £21 / £15 overnight (the 31 Dec 16:46:59Z refresh, no save behind it). No change proposed; do not discount.
- **P06 / P12 (numbers only):** P06 −£179 on open nights (31 Dec −15% on 4–7 and 24–28 Jan; Marylebone +6.7 / +4.1); P12 see §2d.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). There is no Market Dashboard and no Competitor Listings, so Booking.com-only sales do not show in market occupancy. 19 EW returns 13 EW's payload byte for byte.
2. **Own prices after 2 Mar** exist only for P20, P04, 3064856 (to 1 Apr) and P05 (to 30 Apr). 3090701, 13 EW, 19 EW, SEG and P11 have no March prices today.
3. **Not pulled:** P01, P03, P08, P14, P02 / P07 / P09 / P10 (`pl_kpis` only). P15–P19 are not in PriceLabs.
4. **Events** are WebSearch summaries of official domains, not full page reads. UNVERIFIED: Arsenal v Liverpool (6 vs 7 Feb), UCL knockout dates, N-Dubz, Sarkodie, ENHYPEN, RUSH, UFC Fight Night, St Patrick's, the 25–27 Mar O2 acts, other O2 January shows. Conflicts noted: Arsenal v Brentford time (19:15 vs 19:30); England v France (one page "Stade de France 20:10"); Jack Whitehall (one listing page 29 Jan); EAG360 / Genomics / Tech Show have no ExCeL detail page.
5. **Engine causes NOT CHECKED:** SEG 16 / 23 / 24–30 Jan rises (+£39 to +£75 a night) under a −15% DSO; P13 3064856 15 Jan 152 → 132 (not a save window); what triggered P05's 16:46:59Z refresh; why OBA is −30% on P13 / −20% on SEG / −15% on P11 while their markets run above STLY; 3090701's OBA; "Your Price" differing from `price` on SEG 4 Jan (253 vs 234), P13 5 Jan (127 vs 119), P20 9 Feb (225 vs 208). P04 14 Jan was not reason-read today (DSO −15% carried from 31 Dec).
6. **P11 3–10 Jan block** (author, reason) and **SEG 17–22 Jan booking** (channel, value, booked date): NOT CHECKED (no Smoobu GET made by me).
7. **DSO values** come from the 29 Dec and 31 Dec user logs; `reason` confirmed them only on P11 12 Jan (−15%), P20 9 Feb (−15%), P13 5 Jan (−15%) and SEG 4 Jan (−15%). Where 31 Dec windows overlap (P11 22 Jan – 28 Feb −5% vs 24–28 Jan −10%), I assumed the later save wins. `get_listing_date_overrides` was not called.
8. **NYE (31 Dec) and 1 Jan sold / unsold:** outside today's price file (starts 2 Jan); not checked here.
