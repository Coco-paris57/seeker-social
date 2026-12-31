# Market & demand calendar: run D = 2026-12-31 (window 1 Jan – 31 Mar 2027, plus P05 16–30 Apr)

## Sources and method
- **Policy read first.** I do not raise anything `data/policy.json` already settles: the P02/P03/P06/P07 blocks, the P14 setup, P13 = one flat, the 15% / 20% stay discounts, the Visibility Booster, and the Booking.com markup and stacked promotions. P06, P12 and P14 are numbers only and are left out of missed compression.
- **PriceLabs: 25 read-only calls between about 06:57Z and 07:04Z, one per message (none in parallel).**
  - **Ten `get_listing_neighborhood_market` calls**, now including EW19: 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (SEG), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 3593001 (19 EW), 2699998 (P12) and 3288517 (P06).
    - Every call returned HTTP 200 from Nearby Listings (airbnb), with 350 listings and bedroom bands. Daily series start on 31 Dec.
    - **The 19 EW payload is byte-identical to 13 EW** (`cmp`: same coordinates and the same 1-BR n=193).
    - **The tool gave what was needed, so nothing is carried from 30 Dec.**
  - **Four `get_user_logs` calls:**
    - listing, group and account for 30–31 Dec;
    - one control read of listing 29–31 Dec (limit 5), to prove an empty answer means "no saves" and not a broken filter.
  - **Seven `get_listing_prices` reason=true single-night reads:** SEG 4 Jan, P11 12 Jan, P04 12 Jan, P13 3064856 5 Jan, P20 16 Jan, P04 14 Jan (added after the overnight drop) and P05 24 Apr.
  - **Four plain price pulls:** P20 22 Feb – 31 Mar, P04 1–31 Mar, 3064856 1–31 Mar and P05 16–30 Apr.
  - `prices.csv` runs 1 Jan – 1 Mar, so figures after that are marked ^ and use the API `price` field.
- **`data/snapshots/2026-12-31/market.csv`:** 10 rows, with the same columns and method as 30 Dec and the source on every row.
  - p25–p90 = Summary Table Base Price for the bedroom band.
  - occ = `pl_kpis` 31 Dec `market_occupancy_next_30/60`.
  - adr = mean daily Median Booked Price, 31 Dec – 29 Jan.
- **Fortnight test (unchanged):**
  - F = mean `pricelabs_price` over the nights within ±7 days. It leaves out the event block, and also 31 Dec – 2 Jan unless the event falls in that period.
  - A night counts as compressed (C) when the bedroom-matched market is at least +1.0 pt over the fortnight's mean market occupancy.
  - Scripts: `/tmp/claude-0/s/091863761857/scratchpad/market31/scripts/` (`ev.py` writes `../ev_out.txt`; also `per.py`, `prop.py`, `dod.py` and `mkmarket.py`).
- **`prices.csv` `smoobu_price` = `pricelabs_price` on every row today** (30 Dec: 45 P12 rows differed).
  - On two event nights PriceLabs "Your Price" (`user_price`) differs from `price`: **P20 16 Jan 300 vs 267** and **P04 14 Jan 145 vs 115**.
  - Smoobu holds the lower figure on both (267 and 115). I test with the Smoobu / `price` value.

## 1. Submarket table
- **Market occ** = `market.csv` `market_occ_30/60` (source: PriceLabs Nearby Listings via `pl_kpis` 31 Dec).
- **Prices** = `market.csv` p25 / **p50** / p75 / p90 (Summary Table Base Price, bedroom band, n).
- **Our occ** = `pl_kpis` 31 Dec `occupancy_next_30/60`.
- **Brackets** = 30 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 | 1 | 34 / 26% (35 / 27) | 142 / **174** / 208 / 246 (193) | 174 | 13 EW 100 / 67% (100 / 68); 19 EW 97 / 87% (97 / 88) |
| Camden | P11 | 2 | 31 / 26% (31 / 26) | 225 / **290** / 332 / 365 (172) | 290 | 20 / 20% (23 / 22) |
| Shepherd's Bush | P13 (both twins) | 2 | 26 / 20% (26 / 20) | 181 / **215** / 261 / 355 (117) | 213 | 13 / 7% (17 / 8) |
| St John's Wood | P05 | 4 | 33 / 26% (33 / 26) | 447 / **564** / 685 / 969 (94) | 565 | 47 / 38% (50 / 40) |
| NW8 | SEG 3588993 | 3 | 28 / 22% (29 / 22) | 314 / **389** / 494 / 698 (145) | 390 | 10 / 5% (13 / 7) |
| Barking | P04 | 2 | 17 / 12% (17 / 12) | 143 / **175** / 221 / 281 (87) | 174 | 43 / 22% (47 / 23) |
| Canary Wharf | P20 | 2 | 25 / 17% (25 / 17) | 205 / **249** / 322 / 405 (152) | 248 | 57 / 50% (60 / 50) |
| Mile End (numbers only) | P12 | 2 | 31 / 22% (31 / 22) | 163 / **206** / 244 / 303 (123) | 206 | **53 / 63% (53 / 65): still counts the cancelled 20 Jan – 20 Feb stay** (§2) |
| Marylebone (numbers only) | P06 | 2 | 34 / 26% (34 / 26) | 329 / **421** / 527 / 672 (226) | 420 | 43 / 68% (47 / 68) |
| Bayswater (block) | P03 | – | 37 / 31% (`pl_kpis` channex) | not pulled | – | 100%† |
| Islington (Emirates) | P08 | – | 36 / 28% (`pl_kpis` only) | not pulled | – | 100%† |
| Canary Wharf | P01 | – | 23 / 17% (`pl_kpis` only) | not pulled | – | 100%† |
| Primrose Hill (numbers only) | P14 | 1 | 24 / 21% (`pl_kpis` only) | not pulled | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 30/26, 21/15, 23/17, 20/13 | not pulled | – | 100%† |

† Handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs, so there is no market data for them. Market occupancy moved 0–2 pts everywhere (window roll) and P50 by £2 or less.

### Demand by period (31 Dec pull), with pickup vs 30 Dec
Cell = mean market occupancy (Δ STLY), mean P50, [pickup pts, P50 change £].

| Submarket (ref) | Fri 1 Jan | 2–3 Jan | 4–31 Jan | 1–28 Feb | 1–31 Mar | 18–24 Apr |
|---|---|---|---|---|---|---|
| N1 1-BR (EW) | 69.0% (−2.1) £187 [+1.4] | 52.8% (−0.7) £168 | 34.9% (−3.9) £148 [+0.4, −0.8] | 19.8% (**−14.2**) £152 [+0.1, −0.9] | 16.0% (−4.4) £165 | 15.4% (0.0) £187 |
| Camden 2-BR (P11) | 81.2% (**+13.4**) £304 [+1.3] | 49.0% (−1.8) £232 [+1.3, −4.0] | 30.5% (+1.4) £208 [+0.5] | 18.8% (+6.6) £234 [+0.2] | 13.9% (+8.6) £258 | 20.1% (+8.4) £293 [+0.6] |
| Shepherd's Bush 2-BR (P13) | 65.6% (+4.4) £237 | 42.8% (−2.7) £192 | 23.5% (**+9.7**) £179 [+0.2] | 13.3% (+3.1) £182 [**−0.9, −1.9**] | 8.9% (+3.7) £201 [+0.3] | 17.4% (+10.2) £234 [+1.2] |
| St John's Wood 4-BR (P05) | 69.3% (−2.5) £639 | 59.1% (−0.9) £472 [+2.2, −5.2] | 27.8% (+0.2) £391 [+0.8, −1.3] | 21.5% (+5.9) £445 [+0.3, **−4.8**] | 19.3% (+8.0) £520 [+0.1, **−6.0**] | **29.0% (+17.5) £618** [+1.3, −4.1] |
| NW8 3-BR (SEG) | 70.5% (+4.8) £472 [+1.1] | 49.0% (+5.2) £357 [+0.4, −3.0] | 28.7% (+1.5) £295 | 20.0% (+1.8) £298 [+0.1, −1.9] | 18.6% (+8.3) £354 [−0.3, −4.5] | 20.9% (+3.6) £407 |
| Barking 2-BR (P04) | 48.6% (−0.1) £192 [**+3.4**] | 33.2% (+1.3) £166 [+2.8] | 13.3% (−1.0) £162 [+0.8] | 11.6% (+2.1) £166 [−0.2, −1.5] | 6.8% (+2.8) £168 | 10.0% (+6.9) £181 |
| Canary Wharf 2-BR (P20) | 67.2% (+6.9) £269 [−1.8] | 43.8% (+8.9) £225 | 16.1% (−0.9) £201 [**+1.7**, −2.8] | 8.2% (−1.4) £210 [+0.9] | 7.8% (−2.0) £235 | 13.3% (+8.6) £285 |
| Mile End 2-BR (P12) | 56.8% (−0.3) £227 | 46.2% (+5.4) £200 [+2.6] | 22.0% (−6.8) £174 [+0.6] | 15.9% (+3.3) £181 [+1.2] | 11.7% (+3.9) £205 | 16.4% (+6.6) £230 |
| Marylebone 2-BR (P06) | 73.7% (**+13.5**) £427 [+2.0, +3.4] | 55.5% (+9.4) £355 [+1.5, +5.0] | 28.0% (+3.4) £300 [+0.1, +2.0] | 19.2% (+5.1) £331 [+0.8, +2.8] | 16.1% (+6.5) £374 [+1.1] | 17.4% (+7.8) £462 |

**What the table shows:**
- **The forward market held overnight, with small pickups.**
  - Largest single-night pickups: Barking 4–5 Jan (+6.0 each), SJW 2 Jan (+3.3), CW 17 Jan (+3.2) and 1 Feb (+3.1), and SB 12 Mar (+2.1, the C2C / Calcutta Cup weekend).
  - Largest falls: SB 19–22 Feb (−2.1 to −3.1).
  - SJW 4-BR P50 eased £4–£6 from February to April. That is the only P50 move over £3.
- **Shepherd's Bush is still the strongest forward market:** January is +9.7 vs STLY, and 1–6 Feb run +13.4 to +17.6.
- **N1 February is still the weak spot (−14.2 vs STLY).**
- **Camden and Marylebone, 1 Jan: +13.4 / +13.5 vs STLY.** Every tested unit is booked that night (§3).
- **London Marathon (P05, outside the 90 days):** SJW 4-BR 18–24 Apr is +17.5 vs STLY (30 Dec: +16.4).

## 2. What changed since 30 Dec: user edits, engine, OBA, bookings
**No user edits since yesterday.**
- `get_user_logs` for 30–31 Dec returned **0 listing, 0 group and 0 account entries**.
- The control read of 29–31 Dec still returns `total 31`, the last one at 29 Dec 22:11:34Z. So the endpoint works and **the last save is still Reyhan's 29 Dec wave**.
- **Push wave (b), 30 Dec 08:32–08:55Z, was therefore not a save.** Today's reason reads put each listing's `last_refreshed_at` within a second of its push: P20 08:32:25Z, P04 08:32:26Z, SEG 08:32:40Z, P13 08:36:53Z and P05 08:36:57Z.
  - So this was a PriceLabs pricing refresh followed by a push. What triggered it (the scheduled job or something else) is NOT CHECKED.
  - It reached the same nine listings as Reyhan's saves. Whether that is cause or coincidence is NOT CHECKED.
- **So Reyhan's 31 saves from 29 Dec (a-reyhan-3012) are still the live state.** None was confirmed or reverted.

**Engine and refresh effect on open nights, 30 → 31 Dec (`prices.csv`):**

| Listing | Net on open nights | Biggest moves | Market on those nights | Read |
|---|---|---|---|---|
| P20 | −£208 on 26 | **16 Jan 300 → 267** (aespa); 22–29 Jan −£18 to −£25 a night | CW 16 Jan 17.0% (+0.4); 17–27 Jan mean −2.0 vs STLY | 16 Jan: the reason read shows **Orphan Day −20% and OBA −10% now under the +50% DSO** (247 → 198 → 178 → 267). 22–29 Jan moves with the market |
| P04 | −£118 on 48 | **14 Jan 145 → 115 (EAG360)**; 29 Jan 128 → 148 | Barking 14 Jan 22.2% (**+10.6**) | Reason 14 Jan: 169 → OBA −20% 135 → DSO −15% 115. Yesterday's 145 survives only as Your Price / `last_price`. Its cause is NOT CHECKED. **This is now missed compression** (§4) |
| P13 3064856 / 3090701 | −£102 on 40 / −£145 on 47 | 3090701 3–13 Jan −£5 a night; 14 Jan 150 → 131 on 3064856; 28–29 Jan −£10 / −£11 on both | SB 4–31 Jan +9.7 | Against the market. The twins are identical on 15–28 Jan (t-p13-parent-2712) |
| SEG | −£88 on 51 | 29 Jan −£9; 8–10 Feb −£5 to −£11 | NW8 31 Jan – 13 Feb +0.5 to +15.4 | Against the market |
| P05 | −£59 on 31 | 14 Jan 386 → 327 (booked) | – | Small |
| P11 | −£27 on 33 | 30 Jan 220 → 194 | Camden 30 Jan −0.7 pickup | Small |
| P06 (numbers only) | −£178 on 18 | 21–28 Jan −£24 to −£27 a night | Marylebone 21–30 Jan +1.1 to +9.1 | Numbers only (a-p06-reopen-0912) |
| P12 (numbers only) | −£60 on 19 | cancelled nights 20 Jan – 19 Feb: −£198 net (−£21 to +£4 a night), still shown as booked | see below | – |
| 13 EW / 19 EW | −£253 on 21 / +£13 on 6 | 13 EW 8–15 Feb −£10 to −£13 | N1 February −14.2 | With the market |

**OBA (t-pl-1819dec-0412), read today with `reason=true` (Unc. = uncustomized):**

| Night | Unc. | OBA | Other layers | Price (Your Price) | Market (Δ STLY), `nhood_occ` | Against the market? |
|---|---|---|---|---|---|---|
| SEG Mon 4 Jan | 344 | **−20%** → 275 | DSO −8% → 253 | 253 (253) | NW8 3-BR **+12.4**; 39% | **Yes.** SEG is £48 under P50 (301) and £23 over P25 (230) |
| P11 Tue 12 Jan | 195 | **−20%** → 156 | DSO −10% → 140 | 140 (139) | Camden **+4.5** (Masters); 28% | **Yes.** £17 under P25 (157). P11 refreshed 31 Dec 06:01:08Z; OBA unchanged |
| P04 Tue 12 Jan | 162 | **−20%** → 129 | last-minute −1%; DSO −15% → 110 | 110 (112) | Barking −7.1; 10% | No: with the market on this night |
| P04 Thu 14 Jan | 169 | **−20%** → 135 | DSO −15% → 115 | 115 (145) | Barking **+10.6** (EAG360); 14% | **Yes** |
| **P13 3064856 Tue 5 Jan** | 212 | **−30%** → 148 | Booking Recency −5% → 140; DSO −10% → 126 | 126 (127) | SB +1.5; 24%; SB 6–13 Jan **+6.6 to +13.9** | **Yes.** 3064856 3–13 Jan is 124–130, £12–£25 under P25 (142–153) |
| P20 Sat 16 Jan | 247 | −10% | Orphan −20%; DSO +50% → 267 | 267 (300) | CW +0.4; 19% | n/a: over P50, at P75 (272) |

- **P13's OBA is −30%, not the −20% the open action states.** This is the first P13 reason read in these runs. Earlier P13 figures were inferred: the 28 Dec pricelabs section gave "−20% to −25%" as inference.
  - P13 next_30 is 13%, and the night is 5 days out. That fits the "Aggressive" 0–15-day band, which reaches −30% at 10% occupancy.
  - Whether 3090701 is also at −30% is NOT CHECKED.
- **Why PriceLabs holds SEG, P11 and P04 at −20% while their markets run above STLY is still NOT CHECKED** (the question to PriceLabs is still open).

**P12 cancelled stay (numbers only, for a-p12-handback-0412):**
- PriceLabs still shows **all 31 nights 20 Jan – 19 Feb as Booked** (last refresh 30 Dec 07:26:54Z).
- **The P12 Vrbo copy has now picked the stay up too:** `pl_kpis` next_30/60 went 0.27 / 0.13 → 0.53 / 0.63.
- PriceLabs prices on those 31 nights total **£7,017**. P12 has 24 other open nights (£5,165).
- Mile End 2-BR over 20 Jan – 19 Feb:
  - mean **17.8% market occupancy (+0.5 vs STLY)**, P25 **£149**, P50 **£177**;
  - 4–31 Jan is −6.8 vs STLY.
- So if P12 continues, those 31 nights go back on sale into a market flat vs last year. If the cancelled nights stay counted as booked, P12's OBA and demand reads stay overstated. P12's last refresh came before the cancellation, so this needs a fresh refresh before anyone reads it.
- When it was cancelled, by whom, and any fee or payout: NOT CHECKED (no Smoobu GET made by me).

**Bookings:** none new on the market side (`prices.csv`: no night changed between open and booked, 30 → 31 Dec).

## 3. Demand calendar, 1 Jan – 31 Mar 2027 (+ P05 April)
**Re-checked 31 Dec 2026, about 07:00–07:03Z, with WebSearch limited to the official domain named.** These are search summaries of official pages, not full page reads.
- Attendance is used only where the source states it: the London Marathon's "100,000 People", 45,000 on Saturday and 55,000 on Sunday. WST's "over 2,600" is a capacity figure, not attendance.
- VENUES (`seeker-estates/build/properties.py`):
  - O2 → P01 / P09 / P07 / P04
  - ExCeL → P01 / P04 / P07 / P15
  - Alexandra Palace → P08 / P11
  - Twickenham → P18 / P10 / P13 / P16
  - Wembley → P10 / P13 / P02
  - Emirates → P08
- Proximity mappings (mine, not in VENUES): P20 → O2 / ExCeL; 13 / 19 EW → Emirates / Alexandra Palace; P05 → London Marathon; central units → Trafalgar Square (CNY).
- Column key:
  - "Mkt" = market occupancy on the night (Δ STLY) vs the fortnight market mean.
  - "Ours vs F" = our price vs the surrounding fortnight's average (O = open, b = booked).
- **NYE tonight:** `prices.csv` starts 1 Jan, so tonight's sold / unsold state is NOT CHECKED here. Yesterday's calendar had every tested unit booked on 31 Dec.

| Dates | Event, venue | Source (checked 31 Dec) | Units | Mkt / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| Fri 1 – Sat 2 Jan | Darts QF (1 Jan), SF (Sat 2 Jan 19:30), Alexandra Palace; Arsenal v Ipswich, Sat 2 Jan 15:00 | [PDC session times](https://www.pdc.tv/wcfaq/session-times), [PDC ticket guide](https://www.pdc.tv/wcfaq/ticket-guide); [Arsenal ticket info](https://www.arsenal.com/ticket-information/ticket-information-arsenal-v-ipswich-town-aeFa20i5Lj2n): verified | **1 Jan: all tested units booked**; SEG 2 Jan open (min 3) | compression: Camden 1 Jan 81.2 (+13.4), NW8 2 Jan 54.4 (+3.7) vs 37.8 C | SEG 2 Jan 367 vs 245.1 | yes |
| **Sun 3 Jan** | **Darts final 20:00** (doors 18:30; PDC live page shows 19:00 GMT, a conflict); spring term starts Mon 4 Jan | PDC session times; [Camden term dates](https://www.camden.gov.uk/term-dates): verified | P11, P20, P13 x2, SEG open | all C: Camden 40.9 (**−6.3**) vs 33.9; CW 37.9 (**+10.7**) vs 22.6; SB 35.1 (−6.9) vs 28.9; NW8 43.7 (+6.7) vs 35.5 | P11 141 vs 145.7; P20 204 vs 201.7; P13 128 vs 127.4; 3090701 149 vs 148.1; SEG 262 vs 238.6 | P20 / SEG / P13 x2 yes (P13 by +£0.6 / +£0.9); **P11 no (−£4.7)**, but Camden is below STLY |
| Tue 5 Jan | Arsenal v Brentford, Emirates | [Arsenal January](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr): date verified; time conflicts (19:15 vs 19:30) | 13 / 19 EW booked | N1 40.8 (−2.7): none | – | – |
| **Sun 10 – Sun 17 Jan** | **Masters snooker, Alexandra Palace** (Wilson v O'Sullivan Wed 13 Jan 19:00) | [WST Masters 2027](https://www.wst.tv/tickets/masters-tickets-2027/), [WST draw](https://www.wst.tv/news/2026/december/05/johnstone-s-paint-masters-2027-draw/), [Ally Pally](https://www.alexandrapalace.com/whats-on/johnstones-paint-masters-snooker-2027/): verified 10–17 Jan (Ally Pally's stray "23 Jan" not used) | P11 (VENUES; 15–17 Jan booked); EW booked | Camden 12 Jan 34.6 vs 32.9 C; 10–13 Jan **+2.6 / +1.7 / +4.5 / +4.9** vs STLY | **P11 10–14 Jan 138 / 133 / 140 / 141 / 143 vs F 156.4** | **12 Jan no (−£16.4)**; 10–13 Jan sit £17–£18 under the 2-BR P25 (151–158) |
| Tue 12 – Thu 14 Jan | EAG360, ExCeL | [ExCeL what's on](https://www.excel.london/whats-on): listing only (no detail page) | P04 (P20 booked) | **Barking 14 Jan 22.2 (+10.6) C**; 12–13 Jan soft (−7.1 / −1.5) | P04 110 / 112 / **115** vs 128.4 | **14 Jan no (−£13.4): new.** It was +£14.6 over F yesterday |
| Fri 15 / Sat 16 Jan | Anirudh (15), aespa (16), The O2 | [O2 Anirudh](https://www.theo2.co.uk/events/detail/anirudh-2027), [O2 aespa](https://www.theo2.co.uk/events/detail/aespa-2027): verified (doors 18:30) | P04 booked; **P20 16 Jan open** | Barking 15–16 Jan +12.2 / +10.3 (P04 booked); CW 16 Jan 17.0 (+0.4) vs 15.6 C | **P20 267 vs 202.5** | yes (+£64.5); at the 2-BR P75 (272) |
| Sat 23 – Sun 24 Jan | MegaCon Live, ExCeL (23–24); Arsenal v Newcastle Sat 23 (club news 17:30; residents page 15:00, "subject to change") | [ExCeL MegaCon](https://www.excel.london/visitor/whats-on/megacon-live), [ExCeL what's on](https://www.excel.london/whats-on): verified; Arsenal January | P04 booked; P20 open | CW 23 / 24 Jan 14.3 / 9.0 (−1.2 / −1.7) vs 13.6: not C | P20 216 / 192 vs 213.1 | market soft |
| Wed 27 – Thu 28 Jan | Festival of Genomics & Biodata, ExCeL | ExCeL what's on: verified 27–28 Jan | P20; P04 | CW 28 Jan 12.9 (−0.6) C; Barking 7.4 (−0.1 / −1.9) | P20 203 / 215 vs 212.0; P04 144 / 143 vs 138.1 | P20 28 Jan yes; market soft |
| Fri 29 / Sat 30 Jan | BLOK3 (29), Jack Whitehall (30), The O2 | **UNVERIFIED** (O2 pages conflicted on 30 Dec; not re-read today) | P20; P04 | – | – | not tested |
| **Sun 7 Feb** | **Chinese New Year, Trafalgar Square** (London festival 6–20 Feb) | [Visit London CNY 2027](https://www.visitlondon.com/things-to-do/event/4733685-chinese-new-year-in-london): verified 7 Feb (official tourism listing; Chinatown's own page agrees) | P11, SEG, P13 x2 open; P05 / EW booked | **Camden 20.9 (+11.0) vs 18.5 C; NW8 29.3 (+15.4) vs 21.4 C**; SB 11.0 (+2.5), not C | P11 188 vs 188.1; SEG 268 vs 262.1; P13 172 vs 176.6 | SEG yes; **P11 no (−£0.1)**, marginal. New row today |
| Sun 7 Feb (or Sat 6) | Arsenal v Liverpool | **UNVERIFIED:** club February news says Sun 7 Feb 16:30; residents / hospitality pages say Sat 6 Feb 15:00 | EW booked | – | – | – |
| Mon 8 – Fri 12 Feb | Cisco Live, ExCeL (whole venue; opening slot Sun 7 Feb 12:00–18:30) | [ExCeL Cisco Live](https://www.excel.london/visitor/whats-on/cisco-live-2027), [ExCeL news](https://www.excel.london/news/cisco-live-returns-to-excel-london): verified | P04; P20 | **Barking 8–10 Feb +9.1 / +8.0 / +2.9**, C on 8 / 10 / 12; CW none | P04 136 / 134 / 134 / 132 / 141 vs 134.5; P20 238 / 227 / 224 / 220 / 249 vs 232.4 | **P04 10 Feb no (−£0.5)**; P04 sits £30–£39 under the 2-BR P50 on all five nights |
| Sat 13 Feb | Valentine's eve | calendar date | all open | SJW **29.3 (+15.8)**; Camden 24.8 (+5.9); NW8 23.8 (+0.5) | over F on 8 of 8 open units | yes, but P05 is still under P50 (395 vs 454) |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium (Twickenham)**; Valentine's Day | [Six Nations England fixtures](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues), [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027): verified | P13 (VENUES); all open | **SB 18.4 (+4.4) vs 12.8 C**; SJW 24.1 (**+7.9**) vs 22.6 C; N1 22.5 (**−14.7**) C | P13 176 vs 176.3; 3090701 174 vs 173.9; **P05 372 vs 383.6**; 13 EW 187 vs 192.1 | **P05 no (−£11.6)**; P13 no (−£0.3); 3090701 by +£0.1; 13 EW no, but N1 is −14.7 |
| **Mon 15 – Fri 19 Feb** | February half term | [Camden term dates](https://www.camden.gov.uk/term-dates): verified 15–19 Feb | all open | **Barking Thu–Fri 31.2 / 31.2 (+24.4 / +24.0)** vs 11.8; SB Mon 19.4 (+4.0); Camden Thu–Fri +4.6 / +10.6; SJW Mon–Tue +2.0 / +1.3 | see §4 | yes on Barking, Camden and CW Thu–Fri, and on NW8 Fri; **no on SB Mon (−£2.9 / −£3.4) and P05 Mon–Tue (−£10.1 / −£7.1)** |
| **Fri 19 – Sat 20 Feb** | **Charli XCX, The O2** (doors 18:30) | [O2 Charli XCX](https://www.theo2.co.uk/events/detail/charli-xcx-2027): verified 19–20 Feb (stale O2 listings show 24 Feb and 3–5 Mar; not used) | P04; P20 | **Barking 31.2 / 29.9 (+24.0 / +22.4) vs 10.8**; CW 11.4 / 12.8 (+3.0 / +4.6) vs 7.9 | P04 153 / 155 vs 135.3; P20 270 / 261 vs 246.9 | yes, **but P04 is still £26–£35 under the 2-BR P50 (188 / 181)** |
| Sat 20 Feb | England v Italy 16:40, Allianz Stadium; Arsenal v Fulham 12:30 (20:00 if Arsenal play away in the UCL KPO that week) | [Six Nations England v Italy](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up); [Arsenal February](https://www.arsenal.com/news/february-premier-league-fixtures-confirmed-alevp6m1ypfl): verified | P13; 13 EW | **soft:** SB 11.2 (−4.8) vs 11.7; N1 −17.0 | P13 180 vs 177.2 | n/a (market soft; SB fell −2.1 overnight) |
| Fri 26 – Sun 28 Feb | Motorsport Expo, London International Motor Show, Car Culture UK, ExCeL | [ExCeL motoring launches](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027): verified 26–28 Feb (the LIMS page header still says 2026) | P04; P20 booked 26–27 | Barking 26 / 27 Feb 11.7 / 11.7 (+6.8 / +4.5) vs 9.5 C | **P04 136 / 138 / 127 vs F 154.2** | **no on both nights (−£18.2 / −£16.2)**. F includes 1–7 Mar (DSO −2%, about 166–178) |
| Wed 3 – Mon 9 Mar | N-Dubz, Sarkodie, ENHYPEN (The O2); Event Production Show (ExCeL) | **UNVERIFIED today** (not re-read; O2 pages were inconsistent before) | P20; P04 | CW −0.8 to −6.1 vs STLY | – | not tested |
| Wed 10 – Thu 11 Mar | Tech Show London, ExCeL | [ExCeL Tech Show London](https://www.excel.london/visitor/whats-on/tech-show-london-2027): verified 10–11 Mar | P04; P20 | Barking 6.7 / 9.2 (+4.3 / +4.7) vs 5.2 C; CW soft | P04 173^ / 177^ vs 172.7 | yes (by +£0.3 / +£4.3; yesterday 10 Mar was −£1.1) |
| **Fri 12 – Sun 14 Mar** | **C2C: Country to Country, The O2 (12–14)**; **England v Scotland Sat 13 Mar 16:40, Allianz Stadium** | [O2 C2C](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027), [c2c-countrytocountry.com](https://www.c2c-countrytocountry.com/): verified; [England v Scotland](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-scotland-13032027-1640/build-up): verified | P20; P04 (C2C); P13 (rugby, 13 Mar) | CW 13.7 / 14.4 / 13.4 vs 6.4 C, but −0.5 / −3.2 / −1.0 vs STLY; **SB 12 / 13 Mar 8.6 (+4.7 / +2.1) C** | P20 293^ / 292^ / 289^ vs 253.9; P04 178^ / 177^ / 177^ vs 174.5; P13 237^ / 238^ vs 230.1 | yes (P20 +£35–£39; P04 +£2–£4; P13 +£7–£8) |
| Tue 16 – Thu 18 Mar | London Book Fair, ExCeL (first year there) | [ExCeL LBF news](https://www.excel.london/visitor/news/london-book-fair-set-for-new-chapter-at-excel), ExCeL what's on: verified 16–18 Mar | P20; P04 | soft: CW 4.4–7.4 vs 8.1; Barking 2.6–2.7 vs 8.0 | P20 239^–258^ vs 269.8 | market soft |
| Fri 19 – Sun 21 Mar | MOVE IT, ExCeL | ExCeL what's on: verified 19–21 Mar (no detail page) | P04; P20 | Barking 20 / 21 Mar 10.5 / 11.8 (+0.8 / +7.5) vs 7.0 C; CW soft | P04 187^ / 182^ vs 179.1 | P04 yes |
| Sun 21 Mar | Carabao Cup final, Wembley (Man City / Everton v Liverpool / Palace; kick-off TBC) | [EFL Carabao Cup](https://www.efl.com/competitions/carabao-cup/), [Wembley](https://www.wembleystadium.com/events/2027/The-Carabao-Cup-Final-2027): verified 21 Mar | P13 | SB 6.7 (+0.7) vs 9.4: soft | P13 229^ vs 239.9 | market soft |
| Thu 25 – Sat 27 Mar | Last day of spring term Thu 25 Mar; Easter holidays from Fri 26 Mar | [Camden term dates](https://www.camden.gov.uk/term-dates): verified (term ends 25 Mar) | P20; P13; P04 (3090701 and EW: no ^ pull) | C: CW 10.6 / 9.8 / 11.5; SB 12.2 / 14.4 / 13.3 (+8.0 / +7.0 / 0.0); Barking 27 Mar 9.9 (+5.5) | P20 295^ / 290^ / 292^ vs 274.9–275.4; P13 260^ / 263^ / 267^ vs 241–242; P04 184^ / 185^ / 189^ vs 184.5–185.2 | yes |
| **Sat 24 – Sun 25 Apr** (outside the 90 days; P05) | **Double TCS London Marathon** ("100,000 People"; 45,000 Sat / 55,000 Sun) | [London Marathon Events announcement](https://www.londonmarathonevents.co.uk/london-marathon/article/announcing-2027-tcs-london-marathon-double-two-days-one-event-100000-people), [FAQs](https://www.londonmarathonevents.co.uk/london-marathon/2027-tcs-london-marathon-double-faqs): verified | P05 (proximity) | SJW 4-BR 18–24 Apr 29.0% (+17.5); 24 Apr P75 £876 / P90 £1,220; 25 Apr P75 £786 | **P05 24 / 25 Apr 918 / 848 open** (Your Price 910 / 844, as yesterday); shoulders 16–17 Apr 573 / 560 | **yes:** over P75 on both nights; see the correction below |

**Changes vs 30 Dec (events):**
- **Re-verified today:** darts QF / SF / final, Arsenal January and February, Masters, EAG360 / MegaCon / Genomics / Tech Show / LBF / MOVE IT (ExCeL calendar), Anirudh, aespa, Cisco Live, Six Nations (all three England home fixtures), Charli XCX, the ExCeL motor shows, C2C, the Carabao Cup final (semi-final pairings now known), Camden term dates, the London Marathon and NYE (sold out).
- **Added:** Chinese New Year, Sun 7 Feb (Visit London). The starting list marked it "unconfirmed parade date".
- **Now UNVERIFIED (not re-read today) and dropped from the test:** N-Dubz, Sarkodie, ENHYPEN, EPS, 100% Optical, RUSH, UFC Fight Night, St Patrick's (14 Mar) and the 25–27 Mar O2 acts. This removes yesterday's P20 5 / 6 Mar items, which were below STLY anyway.
- **Still UNVERIFIED:** BLOK3, Jack Whitehall, Arsenal v Liverpool (6 vs 7 Feb), UCL knockout dates, and the "Sabah 27 Jan 20:00" line on Arsenal's residents page (new; competition not stated).
- **P13 14 Mar is no longer tested.** The only P13 venue event that weekend is the rugby on Sat 13 Mar.

## 4. Missed compression, and where our price should differ from the PriceLabs default
**Missed compression (verified event, night compressed by at least +1.0, open, price at or below F): £86.5 over 10 unit-nights** (30 Dec: £83.4 over 12).
- **Leaving out the two nights where the market is below STLY, it is £76.8 over 8** (30 Dec: £65.0 over 8). The two are P11 3 Jan £4.7 and 13 EW 14 Feb £5.1.
- The rise is P04 14 Jan (new, £13.4).

| Ref | Night | Event | Ours vs F | Gap £ | Market night vs F (Δ STLY) | Change vs 30 Dec |
|---|---|---|---|---|---|---|
| **P04** | **Fri 26 Feb** | ExCeL motor shows | 136 vs 154.2 | **18.2** | Barking 11.7 vs 9.5 (**+6.8**) | was 18.3. Partly the February −10% vs March −2% DSO step |
| **P11** | **Tue 12 Jan** | **Masters snooker** | 140 (Your Price 139) vs 156.4 | **16.4** | Camden 34.6 vs 32.9 (**+4.5**) | was 16.9. OBA −20% plus DSO −10% |
| **P04** | **Sat 27 Feb** | ExCeL motor shows | 138 vs 154.2 | **16.2** | Barking 11.7 vs 9.5 (+4.5) | was 15.3 |
| **P04** | **Thu 14 Jan** | **EAG360, ExCeL** | 115 (Your Price 145) vs 128.4 | **13.4** | Barking 22.2 vs 13.8 (**+10.6**) | **new.** It was +£14.6 over F at 145. The 30 Dec 08:32Z refresh dropped it to OBA −20% × DSO −15% |
| **P05** | **Sun 14 Feb** | England v France / Valentine's | 372 vs 383.6 | **11.6** | SJW 24.1 vs 22.6 (**+7.9**) | was 12.5. The 29 Dec −8% save |
| 13 EW | Sun 14 Feb | England v France / Valentine's | 187 vs 192.1 | 5.1 | N1 22.5 vs 20.0 (**−14.7**) | was 5.6; no raise |
| P11 | Sun 3 Jan | Darts final | 141 vs 145.7 | 4.7 | Camden 40.9 vs 33.9 (**−6.3**) | was 7.7; below STLY, no raise |
| P04 | Wed 10 Feb | Cisco Live | 134 vs 134.5 | 0.5 | Barking 12.7 vs 11.6 (+2.9) | was 0.4 |
| P13 | Sun 14 Feb | England v France | 176 vs 176.3 | 0.3 | SB 18.4 vs 12.8 (+4.4) | was 0.3 |
| P11 | Sun 7 Feb | Chinese New Year | 188 vs 188.1 | 0.1 | Camden 20.9 vs 18.5 (**+11.0**) | new row (event added) |

**Cleared since 30 Dec:**
- 3090701 14 Feb is now +£0.1 over F.
- P04 10 Mar (Tech Show) is now +£0.3 over F.
- P20 5 / 6 Mar left the test (events not re-verified).
- P13 14 Mar was taken out (no P13 venue event that night).

**Calendar nights (half term), same test: £38.1 over 6 unit-nights** (30 Dec: £51.6 over 7).
- Left out because the market is below STLY: 13 EW 15 Feb £9.5 (−14.2) and P05 17 Feb £5.1 (−0.4).
- **Market-backed remainder: £23.5 over 4:**
  - P13 15 Feb £2.9 and 3090701 15 Feb £3.4 (SB +4.0);
  - P05 15 Feb £10.1 (+2.0) and P05 16 Feb £7.1 (+1.3).
- P04 30 Jan (£10.4) is not counted, because Jack Whitehall is UNVERIFIED.

### HIGHER than the PriceLabs default (confirm or revert Reyhan's 29 Dec saves; list deltas)
- List deltas are estimates: current `price` ÷ current DSO × proposed DSO, assuming everything else holds. They are not expected revenue (script `scripts/prop.py`).
- **Every item but OBA reverses a 29 Dec 22:05–22:11Z save, and none was touched since.** They go to Corentin as confirm or revert (a-reyhan-3012), along with the earlier asks they supersede.

1. **P13, Shepherd's Bush January–February** (a-reyhan-1612, a-reyhan-2712, t-p13-parent-2712). It now carries OBA −30% and Booking Recency −5% under the DSO.
   - **3–13 Jan, −10% → 0% on 3064856 / −1% on 3090701:** 124–130 → about 138–144 (+£156), and 144–151 → about 158–166 (+£163).
     - SB 4–13 Jan is +0.3 to +13.9. 3064856 is £12–£25 under P25 on every night.
     - Holding 3 Jan (−6.9) instead is worth about −£14.
   - **14–31 Jan, same change:** +£309 / +£279. SB +3.3 to +16.8.
   - **1–12 Feb, −8% → 0% / −1%:** +£184 / +£159. SB +2.0 to **+17.6** (1–6 Feb +13.4 to +17.6).
   - **14–15 Feb, −8% → +5% on both** (England v France and the half-term Monday; SB +4.4 / +4.0): 176 / 174 → about 201 / 199, and 174 / 171 → about 199 / 195 (+£98).
   - **Keep −8% on 13 and 16–28 Feb** (SB 13–28 Feb mean −2.0).
   - **P13 subtotal about +£1,348 list.**
2. **SEG 2–30 Jan, −8% → 0%** (t-seg-cancel-2712): +£613 list. Reverting only to −5% is about +£230.
   - NW8 2–6 Jan +3.7 / +6.7 / **+12.4** / +6.3 / +3.5. OBA −20% is still on top (4 Jan: 344 → 275 → 253).
   - **SEG 31 Jan – 13 Feb, −6% → 0%:** NW8 +0.5 to +15.4 (7 Feb CNY +15.4), about +£234.
   - **Keep −6% from 14 Feb** (NW8 14–18 Feb −7.1 to −10.9).
   - March −2%: NW8 March is +8.3. The ask is 0%; size NOT CHECKED (no SEG March pull).
3. **P05 January (a-reyhan-2812 / a-reyhan-2012):**
   - **4, 6 and 7 Jan, −20% → 0%:** 293 / 285 / 287 → about 366 / 356 / 359 (+£216). SJW +3.2 / +1.7 / +1.3. All three sit £35–£39 under P25 (331 / 324 / 322).
   - **Hold 5 Jan** (−6.5).
   - **25–28 Jan, −20% → 0%:** 321 / 328 / 338 / 348 → about 401 / 410 / 422 / 435 (+£334). SJW −1.9 / +2.2 / +4.4 / −1.0. **This case is weaker than yesterday** (30 Dec: +2.0 / +6.4 / +8.3 / +0.9). The middle two nights still hold it up; a −8% compromise is about +£200 (estimate).
   - **Hold 21–24 Jan:** 21 Jan is +13.9, but 22–24 Jan are −15.6 / −11.5 / −14.2.
4. **P05 Valentine (t-p05-valentine-2211):**
   - **11–12 Feb, −8% → 0%:** +£66 (SJW +17.0 / +18.0).
   - **13–14 Feb, −8% → +10%:** 395 / 372 → about 472 / 445 (+£150). SJW +15.8 / +7.9. P05 is £59–£63 under P50 (454 / 435).
   - **15 Feb, −8% → +3%:** +£44 (SJW +2.0).
   - **Hold 16–25 Feb at −8%** (SJW −4.4 to +8.6, no event).
5. **P20 3–5 Jan, −15% → 0%** (a-p20-dec-0212): 204 / 199 / 191 → about 240 / 234 / 225 (+£105). CW **+10.7 / +6.3 / +7.4** (stronger than yesterday).
   - **Recognise 17–27 Jan −10% and 1–17 Feb −8%** (CW means −2.0 and −2.4).
6. **P11 12–13 Jan (Masters), −10% → 0%** (a-discount-cut): 140 / 141 → about 156 / 157 (+£31). Camden +4.5 / +4.9.
   - OBA −20% stays until PriceLabs answers (t-pl-1819dec-0412).
7. **P04 event nights (a-p04-dec-0912):**
   - **14 Jan −15% → 0%** (EAG360; Barking +10.6): 115 → about 135 (+£20). New.
   - **8–10 Feb → 0%** (Cisco Live; +9.1 / +8.0 / +2.9): +£45.
   - **18–20 Feb → +5%** (half term + Charli XCX; +24.4 / +24.0 / +22.4): 152 / 153 / 155 → about 177 / 178 / 181 (+£77), still under P75 (229 / 228 / 228).
   - **26–27 Feb → 0%** (motor shows; +6.8 / +4.5): +£30.
   - **Recognise 4–13 Jan −15%** (Barking −14.2 to +2.2, mean −6.9), plus 29–31 Jan and 1–7 / 11–16 Feb at −10%.

**Sum of the higher proposals (list, estimates): about £3,313.** That is P13 £1,348, SEG £847, P05 January £550, P05 February £260, P20 £105, P11 £31 and P04 £172 (30 Dec: £3,310). This is not an expected-revenue figure.

### LOWER than the PriceLabs default / recognise
- **P20 16 Jan +50% min 1 (Reyhan, 27 Dec; a-p20-dec-0212):**
  - The engine has already taken it from 300 to 267: Orphan −20% and OBA −10% now sit under the +50%.
  - 267 is at the CW 2-BR P75 (272), and CW is 17.0% (+0.4).
  - **Yesterday's ask was +50% → 0% (about £200); I now size 0% at about £178.** That is under P50 (201), because 0% would also remove the orphan / OBA offset.
  - **The revised ask: hold +50% at today's 267, or cut to +20% (about £214).** Either way keep min 1. Recommend hold; aespa is verified. NOT a missed night.
- **Recognise:**
  - 13 EW 8–28 Feb −5% and March −2%, and 19 EW 21 Feb – 31 Mar −5%. N1 is −10.7 to −20.5 in February and −4.4 in March, and both units still sit over P75 (13 EW 183–206 vs P75 about 186–192).
  - P04 January −15% outside 14 Jan.
  - P20 17–27 Jan and 1–17 Feb.
- **No raise:** P11 3 Jan (−6.3), 13 EW 14 Feb (−14.7), P13 20 Feb (−4.8), P13 21 Mar (+0.7, soft).
- **Hold:**
  - P20 12–14 Mar (289^–293^ vs F 253.9; CW below STLY).
  - P20 18–20 Feb (261–270, over F).
  - P13 / P20 / P04 25–27 Mar (already over F).
- **P06 (numbers only):** −£178 overnight on open nights, mostly 21–28 Jan, on a Marylebone market at +1.1 to +9.1. This belongs to a-p06-reopen-0912; I make no separate demand call.

**April (P05, outside the window; t-p05-apr-cust-3012):**
- **Correction to yesterday:** the 24 Apr reason read shows **no pricing customization and no DSO** (`pricing_customizations` {}, `dso_flag` 0).
  - The price is base 580 × seasonality −1% (576) × **Demand Factor (Conservative) +59%** = **918**.
  - The "1,358" in the top-level `uncustomized_price` field matches the reason's `price_with_default_discounts`. The reason's own `uncustomized_price` is 918.
  - **So no customization "takes about £430 off".** The gap is between P05's settings and PriceLabs' defaults. That the Conservative demand-factor setting causes it is an inference (NOT CHECKED in Customizations).
- 918 / 848 already sit over the SJW 4-BR P75 (876 / 786) and under P90 (1,220 / 1,127). **No change proposed; do not discount** (t-gapfill-2012).
- 24–28 Apr is open at 918 / 848 / 630 / 532 / 530 (Your Price 910 / 844 / 622 / 530 / 527), min 5. 18–23 and 29–30 Apr are booked.
- **Only the exact 24–29 Apr stay can sell** (unchanged).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived). There is no Market Dashboard and no Competitor Listings, so Booking.com-only sales do not show in market occupancy.
2. **After 1 Mar, own prices exist only for P20 (22 Feb – 31 Mar), P04 and 3064856 (1–31 Mar) and P05 (16–30 Apr).** 3090701, 13 EW, 19 EW, SEG and P11 have no March prices today.
3. **Not pulled:** P01, P03, P08, P14, P02 / P07 / P09 / P10 (`pl_kpis` only). P15–P19 are not in PriceLabs.
4. **Event sources** are WebSearch summaries of official domains, not full page reads.
   - **UNVERIFIED:** BLOK3, Jack Whitehall, Arsenal v Liverpool (6 vs 7 Feb), Arsenal "Sabah 27 Jan", UCL knockout dates.
   - **Not re-read today, so UNVERIFIED:** N-Dubz, Sarkodie, ENHYPEN, EPS, 100% Optical, RUSH, UFC Fight Night, St Patrick's and the 25–27 Mar O2 acts.
   - Darts final time conflicts (20:00 vs 19:00 GMT). The Arsenal v Brentford / Newcastle kick-off times conflict.
5. **Engine causes:**
   - Why OBA sits at −20% on SEG / P11 / P04 and −30% on P13: NOT CHECKED. 3090701's OBA was not read.
   - What triggered the 30 Dec 08:32–08:55Z refresh: NOT CHECKED.
   - Why P04 14 Jan and P20 16 Jan "Your Price" (145 / 300) differ from `price` and Smoobu (115 / 267): NOT CHECKED.
   - Which setting separates P05 24 Apr's 918 from the default 1,358: inference only.
6. **P12:** when the 20 Jan – 20 Feb stay was cancelled, by whom, and any fee or payout: NOT CHECKED. PriceLabs (both P12 copies) still counts it as booked.
7. **NYE tonight (31 Dec):** sold / unsold for every unit is NOT CHECKED here. Today's price files start 1 Jan.
8. **DSO values** come from the 29 Dec user log. `reason` confirmed them only on SEG 4 Jan (−8%), P11 12 Jan (−10%), P04 12 / 14 Jan (−15%), P13 5 Jan (−10%) and P20 16 Jan (+50%). `get_listing_date_overrides` was not called.
