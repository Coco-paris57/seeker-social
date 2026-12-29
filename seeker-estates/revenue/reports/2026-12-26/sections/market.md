# Market & demand calendar: run D = 2026-12-26 (window 27 Dec 2026 – 26 Mar 2027)

## Sources and method
- **Policy read first.** Nothing `data/policy.json` settles is raised: P02/P03/P06/P07 blocks, P14 setup, P13 = one flat, 15% / 20% stay discounts, Visibility Booster, Booking.com markup / rate plans / stacked promotions (kept). P06, P12 and P14: **numbers only**.
- **PriceLabs: 19 read-only calls, about 06:55–07:10Z, one per message.**
  - Ten `get_listing_neighborhood_market`: 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (SEG), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 3593001 (19 EW, payload byte-identical to 13 EW), 2699998 (P12), 3288517 (P06). All HTTP 200, Nearby Listings (airbnb), 350 listings, stays 26 Dec 2026 – 20 Dec 2027, bedroom bands. **The tool gave what was needed; nothing carried from 25 Dec.**
  - Three `get_user_logs` (listing / group / account, 25–26 Dec).
  - Five `get_listing_prices` for 25 Feb – 26 Mar (after `prices.csv`, which ends 24 Feb): P20, P13 3064856, **3090701 (new today)**, P04, 13 EW. Marked ^; field `price` (the field `prices.csv` stores).
  - One `get_listing_date_overrides` on SEG 3588993 (to size the New Year call).
- **`data/snapshots/2026-12-26/market.csv`:** 10 rows, same columns and method as 25 Dec, source on every row (p25–p90 = Summary Table Base Price, bedroom band; occ = `pl_kpis` 26 Dec `market_occupancy_next_30/60`; adr = mean daily Median Booked Price 26 Dec – 24 Jan).
- **Fortnight test unchanged:** F = mean `pricelabs_price` (`prices.csv` 26 Dec, plus ^) over nights within ±7 days, excluding the event block and 27 Dec – 2 Jan (unless the event is inside it). Compressed (C) = bedroom-matched market occupancy ≥ +1.0 pt over the fortnight mean. Scripts: `/tmp/claude-0/s/091863761857/scratchpad/market26/` (`ev.py` → `ev_out.txt`, `per.py`, `dod.py`).
- **Tonight (26 Dec):** `prices.csv` starts 27 Dec, so our tonight prices are NOT CHECKED here. Market tonight is soft: N1 61.8% (−17.0 vs STLY, +7.6 pickup), Camden 78.4% (−14.3), Mile End 56.4% (−13.3), Marylebone 72.6% (−15.3), NW8 3-BR 64.7% (−5.0).

## 1. Submarket table
Market occ = `market.csv` `market_occ_30/60`. Prices = `market.csv` p25 / **p50** / p75 / p90 (bedroom band, n). Our occ = `pl_kpis` 26 Dec `occupancy_next_30/60`. Brackets = 25 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 | 1 | 38 / 28% (38 / 28) | 141 / **173** / 208 / 246 (188) | 173 | 13 EW 83 / 67%; 19 EW 97 / 93% |
| Camden | P11 | 2 | 34 / 27% (34 / 27) | 226 / **285** / 329 / 356 (173) | 287 | 27 / 23% |
| Shepherd's Bush | P13 (both twins) | 2 | 32 / 23% (32 / 23) | 179 / **213** / 259 / 356 (116) | 211 | 30 / 15% |
| St John's Wood | P05 | 4 | 39 / 29% (39 / 29) | 441 / **563** / 693 / 967 (93) | 563 | 60 / 45% |
| NW8 | SEG 3588993 | 3 | 35 / 25% (35 / 25) | 311 / **388** / 490 / 695 (144) | 389 | 83 / 42% |
| Barking | P04 | 2 | 20 / 13% (21 / 14) | 143 / **175** / 220 / 277 (89) | 174 | 40 / 20% |
| Canary Wharf | P20 | 2 | 27 / 18% (28 / 19) | 206 / **252** / 319 / 410 (151) | 251 | 57 / 40% |
| Mile End (numbers only) | P12 | 2 | 33 / 24% (34 / 24) | 162 / **205** / 241 / 299 (125) | 205 | 30 / 15% |
| Marylebone (numbers only) | P06 | 2 | 38 / 29% (38 / 29) | 328 / **419** / 527 / 668 (218) | 421 | 27 / 52% |
| Bayswater (block) | P03 | – | 44 / 34% (`pl_kpis` channex) | not pulled | – | 100%* |
| Islington (Emirates) | P08 | – | 40 / 30% (`pl_kpis` only) | not pulled | – | 100%* |
| Canary Wharf | P01 | – | 27 / 19% (`pl_kpis` only) | not pulled | – | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 28 / 23% (`pl_kpis` only) | not pulled | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 34/27, 26/18, 28/19, 27/17 | not pulled | – | 100%* |

\* handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs: no market data.

### Demand by period (26 Dec pull) with day-over-day pickup vs 25 Dec
Cell = mean market occupancy (Δ STLY), mean P50, [pickup pts, P50 change £].

| Submarket (ref) | 27 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–26 Mar |
|---|---|---|---|---|
| N1 1-BR (EW) | 69.8% (−3.7), £191 [**+3.0**, −1.4] | 33.7% (−1.0), £150 [+0.9] | 18.9% (**−12.0**), £154 [+0.5] | 16.4% (−2.2), £168 [+0.6] |
| Camden 2-BR (P11) | 79.3% (−0.5), £358 [0.0] | 26.9% (−0.3), £212 [+0.7] | 16.5% (+5.1), £236 [+0.2, −2.2] | 11.9% (+8.5), £256 [+0.3] |
| Shepherd's Bush 2-BR (P13) | 72.4% (+3.5), £277 [+0.7] | 19.9% (+6.6), £183 [+0.8] | 12.5% (+5.7), £185 [+0.9, +1.9] | 8.0% (+5.9), £199 [+0.3] |
| St John's Wood 4-BR (P05) | 80.2% (−1.0), £763 [+0.5] | 29.5% (+3.1), £393 [+0.3] | 22.1% (**+8.2**), £451 [0.0] | 20.1% (+10.4), £516 [−0.1, −2.4] |
| NW8 3-BR (SEG) | 71.8% (−0.9), £507 [0.0] | 28.9% (+3.5), £298 [+1.2, −2.9] | 19.2% (+2.4), £297 [+1.0, −2.4] | 17.9% (+8.2), £352 [+0.7, −4.2] |
| Barking 2-BR (P04) | 51.7% (−6.7), £188 [+0.6] | 11.6% (−2.8), £162 [+1.0, +2.0] | 9.8% (+1.1), £167 [+0.3, +2.4] | 6.0% (+1.8), £169 [−0.2] |
| Canary Wharf 2-BR (P20) | 68.9% (−4.2), £276 [−0.1, −2.3] | 16.9% (+0.4), £206 [−0.5] | 7.3% (−2.3), £215 [−0.1] | 7.4% (−2.3), £237 [0.0] |
| Mile End 2-BR (P12) | 59.0% (**−11.3**), £236 [+2.1] | 18.8% (−7.9), £174 [+0.8] | 12.4% (+0.1), £180 [+0.1] | 10.2% (+3.5), £203 [−0.1] |
| Marylebone 2-BR (P06) | 74.9% (+0.5), £508 [+0.6] | 27.6% (+3.5), £306 [+0.2, −2.8] | 18.1% (+5.1), £328 [−0.1, −2.3] | 14.7% (+5.9), £367 [+0.4, −4.0] |

**Read:**
- **The darts week is filling in the east and north**, not in NW8: N1 +5.2 / +3.6 / +3.6 on 27 / 29 / 30 Dec, Mile End +4.7 / +3.5 on 29 / 30 Dec, Barking +4.9 on 27 Dec. NW8 3-BR is flat to −0.5 on 28 Dec – 1 Jan; **its 1 / 2 Jan lead over STLY narrowed (+5.3 / +4.1 → +2.9 / +2.7)**; 31 Dec still +4.5.
- **St John's Wood 4-BR picked up +2.7 / +2.6 / +2.4 on 1–3 Jan** (P05 booked through 3 Jan).
- **NW8 3-BR mid-January picked up** +3.3 / +3.4 on 17 / 21 Jan (SEG booked those nights).
- January lull: 12–34% absolute; up vs STLY in Shepherd's Bush (+6.6), NW8, Marylebone, SJW; down in Mile End (−7.9) and Barking (−2.8).
- February: SJW (+8.2), Shepherd's Bush (+5.7), Camden and Marylebone (+5.1) strong; N1 weak (−12.0).
- **Barking 18–20 Feb** (half term + Charli XCX) holds at 29.9 / 29.9 / 28.6% (**+23.2 / +22.9 / +21.3**), flat today.
- P50 moved −£4 to +£2 by period; March P50 −£4 in NW8 and Marylebone.

## 2. What changed since 25 Dec: user edits, engine, bookings
**User logs since 25 Dec 07:00Z: 15 listing-level entries, all by Reyhan's login, from two different IP addresses (14 entries 12:25:30–12:27:55Z on one IP address; 1 at 21:17:40Z on another). 0 group and 0 account entries.** Each save matches a push in wave (b) or (c) of ctx26 4–47 s later (P12 12:26:01, Mile End Vrbo 12:26:25, P11 12:26:48, Camden Vrbo 12:27:13, P06 12:27:26, 13 EW 12:28:17; P14 21:17:44). Wave (a) (25 Dec 07:31–08:17Z, plus Vrbo 12037152 10:29Z) has no save behind it at any level.

| Listing | Save (25 Dec, Z) | `prices.csv` 25 → 26 Dec | Market on those nights | Market read |
|---|---|---|---|---|
| **P11** + Vrbo copy | 12:26:01 25 Dec **+15% min 1**; 12:26:14 **3–7 Jan −10% min 2** (was −8%); 12:26:21 **8–9 Jan −10% min 3** (new); 12:26:27 **10–14 Jan −10% min 2** (new) | 3–7 Jan 149/143/150/148/157 → **145/142/149/144/151**; 8 Jan 165 → 155; **10–14 Jan 144/142/151/153/154 → 138/135/145/145/145** | Camden 2-BR 3–7 Jan −5.8 to −11.8 vs STLY; **10–13 Jan +3.0 / +0.8 / +2.5 / +1.9 (Masters snooker 10–17 Jan)**, 14 Jan −4.3; P25 152–177 | 3–9 Jan: with the market on occupancy, but every night is £11–£32 **under the 2-BR P25**. **10–13 Jan: against the market (Masters)**; 14 Jan with it |
| P12 + Vrbo copy (numbers only) | 12:25:30 **25–27 Dec −10% min 2**; 12:25:38 **10–14 Jan −10% min 2** | 27 Dec 281 → 262; 10–14 Jan 184/182/184/186/186 → 175/177 (≈ −£9/n) | Mile End 27 Dec 57.3% (−25.0); 10–14 Jan 14–16% (**−11.1 to −18.9**), P50 170–173 | With the market. Fact for a-p12-handback-0412: the flat is being priced for sale again |
| P06 (numbers only) | 12:27:04 **25–26 Dec −10% min 2** (25 Dec was −18%) | 26 Dec not in `prices.csv` | Marylebone 26 Dec 72.6% (−15.3) | Soft night |
| **13 EW** | 12:27:55 **25–29 Dec −10% min 2** (replaces 24–26 Dec −12% min 3; adds 27–29 Dec) | **27 / 28 Dec 242 / 296 → 223 / 270**; 29 Dec booked (min 4 → 2) | N1 27 / 28 Dec 63.8 / 71.0% (**−14.8 / −2.5**, +5.2 / +1.3 pickup); P75 221 / 249 | Consistent with the market: still **£2 / £21 over P75**. It also sets 26 Dec min 2 (a-reyhan-2112 asked 2) and 28 Dec min 2 (asked 1) |
| P14 (numbers only) | 21:17:40 minimum price **565 → 536** (one IP address, different from the 12:25Z saves) | every open night 565 → 536 (−£1,711 over 59 nights) | Primrose Hill `pl_kpis` market 28 / 23% | No demand call (policy: P14 setup) |

**Engine moves with no user log (open nights, 25 → 26 Dec):**
- **P20 16–23 Jan −£19 to −£22 a night (−£163 on 8 nights)**, e.g. 16 Jan 239 → 217, 23 Jan 249 → 228. Canary Wharf 16–17 Jan is +5.2 / +3.4 vs STLY (aespa O2 16 Jan). Cause NOT CHECKED (no `reason` pull).
- **SEG 29 / 30 Dec +£9 / +£18** (580 / 527 → 589 / 545); 2 Jan −£9 (513 → 504); 24 Jan 230 → 310 (lead step).
- **P05 4–9 Jan −£20 to −£42**; 29 Dec gap-blocker 2,154 → 1,979.
- **P04 4–8 Jan −£7 to −£10**; P04 9–10 Jan +£13 (lead-14 step).
- **Lead-14 step is now 9 Jan** (P04 +13, P12 +19, 3090701 +27, P06 +10, P05 −42, 13 EW −31). **Lead-29 step is now 24 Jan** (SEG +80, P05 +41, 13 EW +21, P11 −21, P04 −10, P13 −10, P12 −9).
- 23 Feb drops on several listings (e.g. P13 218 → 185, P06 258 → 220) are the last-day edge of the 25 Dec file, not a change.

**Bookings and calendar:**
- **P04 15–17 Jan now shows unavailable in PriceLabs** (yesterday open). PriceLabs now holds the 15–18 Jan booking (a-tidy).
- **P06 13–21 Jan Booking.com (made 25 Dec), numbers only:** £1,030.88 room / 8 n = **£128.86 a night**. PriceLabs = Smoobu for 13–20 Jan = 200 / 200 / 200 / 206 / 200 / 200 / 200 / 200 = **£1,606** (in both the 25 and 26 Dec files). Paid = **0.642 of Smoobu**. Against an expected Standard of about £1,847 (ceil(Smoobu × 1.15) per night, estimate), that is 0.558: stacked Booking.com promotions plus the weekly plan, kept per policy; the breakdown is NOT CHECKED. Market (Marylebone 2-BR, 13–20 Jan): mean **P25 £238.5, P50 £299.3**, occupancy 26.6% (−4.4 to +10.1 vs STLY). The paid rate is **54% of P25**. **The 26 Dec `prices.csv` still shows 13–20 Jan as available at £200 / £206**, so PriceLabs has not picked up this booking yet.

## 3. Demand calendar, 27 Dec 2026 – 26 Mar 2027
**Re-checked 26 Dec 2026, about 07:05–07:15Z.** Direct fetches of wst.tv, theo2.co.uk, excel.london and sixnationsrugby.com failed (hosts outside the network allowlist), so every row rests on WebSearch summaries limited to the official domain named. These are not full page reads. **No source states attendance, so none is used** (WST gives Masters capacity "over 2,600", a capacity).
- VENUES (`seeker-estates/build/properties.py`): O2 → P01/P09/P07/P04; ExCeL → P01/P04/P07/P15; Alexandra Palace → P08/P11; Twickenham → P18/P10/P13/P16; Wembley → P10/P13/P02; Emirates → P08. **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates / Alexandra Palace.
- Columns: Mkt = market on the night (Δ STLY) vs fortnight mean; Ours vs F = our price vs F (O open, b booked).

| Dates | Event, venue | Source; status 26 Dec | Units | Mkt / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| Sun 27 – Wed 30 Dec | Darts R3–R4, Alexandra Palace (11 Dec – 3 Jan) | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [PDC session times](https://www.pdc.tv/wcfaq/session-times): verified (one PDC ballot notice says ends 4 Jan; schedule says 3 Jan). Disney On Ice (O2) **not re-found today: UNVERIFIED** | 13 EW 27–28; SEG 29–30; 19 EW 30 | **compression**: N1 63.8–75.2 vs 49.4; NW8 69.2–76.1 vs 48.7 | **13 EW 223 / 270 vs 239.3**; SEG 589 / 545 vs 453.3; 19 EW 340 vs 262.1 | SEG, 19 EW yes; **13 EW 27 Dec no (−£16.3)** after Reyhan's −10%, but N1 is −14.8 vs STLY and 223 is over P75 (220.7) |
| **Thu 31 Dec** | **NYE fireworks**, ticketed (Ticketmaster only) | [london.gov.uk NYE 2026](https://www.london.gov.uk/events/london-new-years-eve-2026): verified (page title; times not re-read) | SEG (rest booked) | **NW8 73.6 vs 53.8 (+4.5): compression** | **SEG 593 vs 476.5** | **yes (+£116.5)** |
| Fri 1 – Sat 2 Jan | Darts QF Fri 1 (12:30 / 19:00), SF Sat 2 (19:30); Arsenal v Ipswich Sat 2 Jan 15:00 | PDC / Ally Pally; [Arsenal January](https://www.arsenal.com/news/Premier-league-matches-in-january-confirmed-aeXLo3r79Ycr): verified | SEG | NW8 65.6 (+2.9, C) / 52.0 (+2.7) vs 51.8 | 524 / 504 vs 456.8 | yes (+£67 / +£47), at −8% |
| **Sun 3 Jan** | **Darts final 20:00**; last day of school holidays | PDC / Ally Pally; borough term pages: verified | P11, P20, 13 EW, P13 open | all C: Camden 33.8 vs 28.0 (−5.8); CW 33.8 vs 19.5 (**+8.5**); N1 42.1 vs 36.1; SB 29.2 vs 23.0 (−10.8) | **P11 145 vs 148.9**; P20 224 vs 206.3; 13 EW 199 vs 197.0; P13 160 / 185 vs 159.9 / 182.1 | P20, P13, 13 EW yes; **P11 no (−£3.9, Reyhan's −10%)** |
| Tue 5 Jan | Arsenal v Brentford 19:30 | Arsenal: verified (19:15 conflict not seen today) | 13 / 19 EW booked | N1 37.0 vs 36.7: none | – | – |
| **Sun 10 – Sun 17 Jan** | **Masters snooker, Alexandra Palace** (Wilson v O'Sullivan Wed 13 Jan) | [WST Masters 2027](https://www.wst.tv/tickets/masters-tickets-2027/), [WST draw](https://www.wst.tv/news/2026/december/05/johnstone-s-paint-masters-2027-draw/), [Ally Pally page](https://www.alexandrapalace.com/whats-on/johnstones-paint-masters-snooker-2027/): verified (one Ally Pally listing shows 23 Jan, stale) | P11 (VENUES); EW booked | Camden C on 12 / 15 / 16 Jan (30.8 / 30.9 / 33.1 vs 27.4); 10 / 12 / 13 Jan +3.0 / +2.5 / +1.9 vs STLY | **P11 10–14 Jan 138 / 135 / 145 / 145 / 145 vs F 157.3**; 15 / 16 Jan 173 / 176 | **12 Jan no (−£12.3)**; 15–16 Jan yes. **Reyhan's new 10–14 Jan −10% is against the market** |
| Tue 12 – Thu 14 Jan | EAG360, ExCeL | [ExCeL what's on](https://www.excel.london/whats-on): verified | P04 (P20 booked) | Barking 14 Jan 19.8 (**+8.4**) C; 12–13 Jan soft | P04 120 / 122 / 124 vs 126.2 | **14 Jan no (−£2.2)** |
| Fri 15 / Sat 16 Jan | Anirudh (15), aespa (16, doors 18:30), O2 | [O2 Anirudh](https://www.theo2.co.uk/events/detail/anirudh-2027), [O2 aespa](https://www.theo2.co.uk/events/detail/aespa-2027): verified | P04 booked; P20 16 Jan | CW 16 Jan 18.7 (+5.2) C | P20 217 vs 205.8 | yes, but **−£22 overnight with no save** |
| Sat 23 – Sun 24 Jan | MegaCon Live, ExCeL; Arsenal v Newcastle Sat 23 17:30 | ExCeL; Arsenal January: verified. Five Finger Death Punch (O2 23 Jan) **not re-found today: UNVERIFIED** | P04; P20 | 23 Jan C (Barking 15.2 vs 10.9; CW 15.8 vs 13.5); 24 Jan soft | P04 130 / 123 vs 127.8; P20 228 / 199 vs 213.5 | yes on 23 Jan |
| Wed 27 – Thu 28 Jan | Festival of Genomics & Biodata, ExCeL; Arsenal v Sabah (UCL) Wed 27 20:00 | ExCeL; Arsenal: verified. Two Door Cinema Club (O2 28) **not re-found today: UNVERIFIED** | P20 (proximity); P04 | CW 27 Jan 12.0 vs 10.9 (+1.9) C; Barking soft (4.9) | **P20 211 / 222 vs 212.6** | **27 Jan no (−£1.6)**; 28 Jan yes |
| Fri 29 – Sat 30 Jan | BLOK3, O2 Fri 29; **Jack Whitehall, O2 Sat 30 Jan** (doors 13:00 and 18:30) | [O2 BLOK3](https://www.theo2.co.uk/events/detail/blok3-2027), [O2 Jack Whitehall](https://www.theo2.co.uk/events/detail/jack-whitehall-bad-influence): verified; **Whitehall conflict resolved to 30 Jan** (one older O2 page says 31) | P20 | CW 11.4 / 12.1 vs 9.9 (C) | P20 237 / 236 vs 211.7 | yes |
| Sat 6 – Sun 7 Feb | Lunar New Year | london.gov.uk shows 2025 and 2026 editions only; no 2027 listing: **UNVERIFIED** | – | – | – | not tested |
| Sun 7 Feb | Arsenal v Liverpool 16:30 | [Arsenal February](https://www.arsenal.com/news/february-premier-league-fixtures-confirmed-alevp6m1ypfl): verified | EW booked | N1 20.0 vs 20.7: none | – | – |
| Mon 8 – Fri 12 Feb | Cisco Live, ExCeL (exclusive use) | [ExCeL Cisco Live](https://www.excel.london/visitor/news/cisco-live-returns-to-excel-london): verified | P20; P04 | CW 8 Feb only C (9.3 vs 7.6); Barking 8–10, 12 Feb C (11.2–15.0 vs 9.4) | P20 227 / 216 / 213 / 214 / 241 vs 220.3; P04 146 / 145 / 144 / 142 / 155 vs 144.8 | P20 neutral; **P04 10 Feb no (−£0.8)** (9 Feb cleared) |
| Sat 13 Feb | Valentine's eve | calendar | all open | SJW **28.4 (+17.3)**; Camden 21.9 (+3.9); NW8 23.6 (+3.6); Barking 10.0 soft | over F on 8 of 8 open | yes |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium (Twickenham)**; Valentine's Day | [Six Nations England fixtures](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues): verified | P13 (VENUES); all open | **SB 15.8 vs 11.8 (+3.8, C)**; SJW 25.6 vs 23.6 (**+11.7**); N1 22.6 vs 19.6 (−12.8) | P13 183 vs 182.6; **3090701 177 vs 177.1**; **P05 397 vs 403.4**; 13 EW 212 vs 218.7 | P13 3064856 yes (+£0.4); **3090701 no (−£0.1)**; **P05 no (−£6.4)**; 13 EW no, but N1 −12.8 |
| **Mon 15 – Fri 19 Feb** | February half term (Camden, LBBD, Tower Hamlets, Westminster / RBKC) | [Camden](https://www.camden.gov.uk/term-dates), [LBBD](https://www.lbbd.gov.uk/schools-and-learning/schools-borough/school-term-dates-and-planned-closures), [Tower Hamlets](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx), [Westminster bi-borough](https://www.westminster.gov.uk/media/document/bi-borough-determined-term-and-holiday-dates-2026-27): verified (bi-borough described as proposed) | all open | **Barking Thu–Fri 29.9 / 29.9 (+23.2 / +22.9)** vs 10.3; SB Mon–Tue 18.1 / 14.9 vs 11.2; SJW 22.9–24.4 vs 20.5; Camden Thu–Fri 18.9 / 21.9 (+4.1 / +10.4) | see §4 | mostly no on the compressed nights |
| **Fri 19 – Sat 20 Feb** | **Charli XCX, O2** | [O2 Charli XCX](https://www.theo2.co.uk/events/detail/charli-xcx-2027): verified 19–20 Feb | P04; P20 | **Barking 29.9 / 28.6 (+22.9 / +21.3) vs 9.3**; CW 10.7 / 12.1 vs 7.0 | P04 167 / 168 vs 151.1; P20 241 / 230 vs 228.4 | yes, **but P04 is under the 2-BR P50 (182 / 177)** |
| Sat 20 Feb | England v Italy 16:40, Allianz Stadium; Arsenal v Fulham 12:30 (20:00 if UCL away the Wednesday before) | Six Nations (one round guide says Sun 21, treated as an error); Arsenal February: verified | P13; 13 EW | **SB 13.8 vs 11.8 (+3.1, C)**; N1 17.4 (−13.2) | **3064856 189 vs 193.9; 3090701 183 vs 190.0**; 13 EW 225 vs 218.4 | **both twins no (−£4.9 / −£7.0)** |
| Fri 26 – Sun 28 Feb | Motorsport / motoring launches, ExCeL | [ExCeL motoring launches](https://www.excel.london/visitor/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027): listed (dates not re-stated in today's summary; carried 26–28 Feb from 24–25 Dec) | P04; P20 | Barking 10.4 / 10.4 vs 8.7 (C); CW 27 Feb 9.0 vs 6.9 | P04 172^ / 174^ vs 164.2; P20 259^ vs 240.6 | yes |
| Wed 3 Mar | Arsenal v Crystal Palace 20:00 | Arsenal: verified | 13 EW | N1 12.9 (−9.4): none | 220^ vs 222.3 | no market lift |
| Wed 3 – Thu 4 Mar | Event Production Show, ExCeL | [ExCeL EPS](https://www.excel.london/whats-on/event-production-show): listed | P20; P04 | soft | P20 265^ / 265^ vs 251.1 | neutral |
| Wed 10 – Thu 11 Mar | Tech Show London, ExCeL | ExCeL: verified 10–11 Mar | P04; P20 | Barking 6.6 / 9.2 vs 4.9 (C, +4.3 / +4.8); CW soft | **P04 177^ / 183^ vs 178.6** | **P04 10 Mar no (−£1.6)**; 11 Mar yes |
| **Fri 12 – Sun 14 Mar** | **C2C, O2 (12–14 Mar)**; **England v Scotland Sat 13 Mar 16:40, Allianz Stadium**; **NEW: St Patrick's Festival, Trafalgar Square, Sun 14 Mar** | [O2 C2C](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027) and [c2c-countrytocountry.com](https://www.c2c-countrytocountry.com/): verified (a stale listing showed 16–21 Mar); Six Nations: verified; [GLA St Patrick's](https://www.london.gov.uk/events/st-patricks-day): listed in search summary | P20; P04; P13 (St Patrick's: central, no VENUES entry, not tested) | **CW 14.0 / 14.6 / 13.6 vs 6.2 (C)**; SB 7.7 / 8.8 / 7.7 vs 6.5 (+3.8 / +4.4 / +3.8); Barking 6.6–7.9 vs 5.5 | P20 296^ / 295^ / 290^ vs 256.0; **P13 (both) 240^ / 240^ / 226^ vs 231.0**; P04 184^ / 184^ / 185^ vs 179.9 | P20, P04 yes; **P13 14 Mar no (−£5.0 on each twin)** |
| Tue 16 – Thu 18 Mar | London Book Fair, ExCeL | [ExCeL LBF](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel): verified | P20; P04 | soft (CW 4.5–6.7 vs 7.9) | P20 241^–260^ vs 272.4 | market soft |
| Sat 20 Mar | Arsenal v Sunderland 15:00 (subject to change) | Arsenal: verified | 13 EW | N1 21.3 vs 17.7 (+3.1, C) | 13 EW 255^ vs 239.5 | yes |
| Sun 21 Mar | Carabao Cup final, Wembley (kick-off not published) | [EFL key dates](https://www.efl.com/competitions/key-dates/), [Wembley](https://www.wembleystadium.com/events/2027/The-Carabao-Cup-Final-2027): verified | P13 | SB 5.6 vs 9.1: soft | P13 230^ vs 235.8 | market soft |
| Thu 25 – Fri 26 Mar | Last day of spring term; **Easter holidays from Fri 26 Mar** (Camden, Westminster, LBBD; Tower Hamlets from Mon 29) | borough pages: verified (carried) | P20; P13; 13 EW; P04 | C: CW 10.8 / 10.0; SB 12.4 / 15.7 (**+10.2**); N1 19.4 / 18.7; Barking 26 Mar 10.8 (+8.4) | P20 303^ / 299^ vs 274–277; P13 260^ / 262^ vs 237–238; 13 EW 260^ / 265^ vs 243–244; P04 190^ / 191^ vs 186–187 | yes |

**Changes vs 25 Dec (events):**
- **Kept (24 Dec corrections):** Cisco Live 8–12 Feb; Arsenal v Liverpool Sun 7 Feb 16:30; Arsenal v Fulham 12:30 or 20:00. Source Fashion, Strictly Live, UFC 20 Mar, England women v France, Hot Wheels, Disney Worlds Collide and Kasabian stay out as UNVERIFIED.
- **Resolved:** Jack Whitehall is Sat 30 Jan (O2 event page). Arsenal v Brentford 19:30 (no 19:15 seen). Arsenal 3 Mar 20:00 and 20 Mar 15:00 are now on Arsenal's listing (both subject to change).
- **New:** St Patrick's Festival, Trafalgar Square, 14 Mar (GLA listing); 26 Mar first day of Easter holidays (tested).
- **Downgraded to UNVERIFIED today (not re-found in today's official-domain results):** Disney On Ice (O2, to 3 Jan), Five Finger Death Punch (O2, 23 Jan), Two Door Cinema Club (O2, 28 Jan), and the exact dates of the ExCeL motoring launches (listing found, dates not re-stated). None of these is the sole event behind any proposal below.
- **Still UNVERIFIED:** Lunar New Year 2027 (no GLA 2027 page); UEFA Champions League knockout dates.

## 4. Missed compression, and where our price should differ from the PriceLabs default

**Missed compression (verified event, night compressed by at least +1.0, open, our price at or below F): £73.7 over 14 unit-nights** (25 Dec: £64.0 over 15). Same method; the window rolled one day and 3090701 March prices are new.

| Ref | Night | Event | Ours vs F | Gap £ | Market night vs F (Δ STLY) | Change vs 25 Dec |
|---|---|---|---|---|---|---|
| 13 EW | Sun 27 Dec | Darts R3 | 223 vs 239.3 | 16.3 | N1 63.8 vs 49.4 (**−14.8**) | **new: Reyhan's 25 Dec −10%**; over P75 and below STLY: **no raise** |
| **P11** | **Tue 12 Jan** | **Masters snooker** | 145 vs 157.3 | **12.3** | Camden 30.8 vs 27.4 (+2.5) | was 9.6; **Reyhan's 25 Dec −10%** |
| 3090701 | Sat 20 Feb | England v Italy | 183 vs 190.0 | **7.0** | SB 13.8 vs 11.8 (+3.1) | new (25 Dec: 181 vs F 180.6, held) |
| 13 EW | Sun 14 Feb | England v France / Valentine's | 212 vs 218.7 | 6.7 | N1 22.6 vs 19.6 (**−12.8**) | was 5.1; N1 below STLY: no raise |
| **P05** | **Sun 14 Feb** | England v France / Valentine's | 397 vs 403.4 | **6.4** | SJW 25.6 vs 23.6 (**+11.7**) | was 8.9 |
| P13 / 3090701 | Sun 14 Mar | Day after England v Scotland; C2C; St Patrick's | 226^ / 226^ vs 231.0 | 5.0 / 5.0 | SB 7.7 vs 6.5 (+3.8) | 3064856 was 5.1; 3090701 new (priced today) |
| P13 3064856 | Sat 20 Feb | England v Italy | 189 vs 193.9 | 4.9 | SB 13.8 vs 11.8 (+3.1) | was 8.4 |
| P11 | Sun 3 Jan | Darts final | 145 vs 148.9 | 3.9 | Camden 33.8 vs 28.0 (−5.8) | was 3.7; Reyhan's −10% |
| P04 | Thu 14 Jan | EAG360 | 124 vs 126.2 | 2.2 | Barking 19.8 vs 11.4 (**+8.4**) | was 2.3 |
| P20 | Wed 27 Jan | Genomics / Sabah (proximity) | 211 vs 212.6 | 1.6 | CW 12.0 vs 10.9 (+1.9) | was 10.7: F fell after the unlogged −£20 on 16–23 Jan, not a fix |
| P04 | Wed 10 Mar | Tech Show London | 177^ vs 178.6 | 1.6 | Barking 6.6 vs 4.9 (+4.3) | was 2.6 |
| P04 | Wed 10 Feb | Cisco Live | 144 vs 144.8 | 0.8 | Barking 11.4 vs 9.4 (+4.2) | was 1.1 |
| 3090701 | Sun 14 Feb | England v France | 177 vs 177.1 | 0.1 | SB 15.8 vs 11.8 (+3.8) | was 0.2 |

**Cleared since 25 Dec:** P04 13 Jan (no longer compressed), P20 28 Jan (222 vs 212.6), P04 9 Feb (145 vs 144.8), P13 3064856 14 Feb (183 vs 182.6).
**Excluding the two N1 lines (below STLY), the market-backed gap is £50.7 over 12 unit-nights.**

**Calendar nights (half term), same test: £96.2 over 13 unit-nights** (25 Dec £102.4 over 12). Largest: 3090701 15 / 16 Feb £11.1 / £12.1; P05 15 / 16 Feb £10.5 / £9.5; P13 15 / 16 Feb £10.4 / £10.4; 13 EW 15 Feb £9.3 (N1 −12.8: excluded); P11 15 Feb £5.8 (Camden −2.0: excluded). Part of each gap is the weekday vs weekend shape inside F.

### HIGHER than the PriceLabs default (list deltas are estimates: ÷ current DSO × proposed, assuming the uncustomized price holds)
1. **SEG New Year (t-scott-ellis-2011), arrival 29 Dec, re-sized on today's prices.** Live DSOs (read today): 29 Dec −8% min 4, 30 Dec −8% min 3, 31 Dec no price DSO (min 3), 1–2 Jan −8% min 2. Engine raised 29 / 30 Dec to 589 / 545 (no save). Run now **£2,755** (25 Dec £2,738).
   - **29 Dec −8% → −5% ≈ £608** (NW8 76.1%, +0.7 vs STLY; P75 634). **31 Dec add +2% ≈ £605** (73.6%, +4.5; P75 608). **1 Jan −8% → −3% ≈ £552** (65.6%, **+2.9, down from +5.3**; P75 559). **Hold 30 Dec £545** (−4.4) and **2 Jan £504** (+2.7; P75 520).
   - Run ≈ **£2,814 (+£59 list, estimate)**, inside the 3-BR P75 on every night. This goes to Corentin as confirm or revert (a-reyhan-2312). The softer 1 Jan read is the reason not to go further.
2. **P11 10–13 Jan (Masters snooker): Reyhan's new −10% → 0%.** 138 / 135 / 145 / 145 → ≈ **153 / 150 / 161 / 161 (+£62)**. Camden 2-BR is +3.0 / +0.8 / +2.5 / +1.9 vs STLY, and every night is under the 2-BR P25 (160 / 152 / 158 / 156). **14 Jan hold −10%** (−4.3). 3–9 Jan: the market (−2.9 to −11.8) does not support undoing the cut on occupancy, but the prices sit £11–£32 under P25; a-discount-cut decides. Confirm or revert, a-reyhan-2312 style.
3. **P04 18–20 Feb (half term + Charli XCX): unchanged call.** Barking 2-BR 29.9 / 29.9 / 28.6% (**+23.2 / +22.9 / +21.3**). P04 is at 166 / 167 / 168, **under the 2-BR P50 (182 / 182 / 177)**. Reyhan's −5% → +5% ≈ **184 / 185 / 186 (+£53)**, still under P75 (227 / 223 / 214). In a-reyhan-2012.
4. **P20 (a-p20-dec-0212 / a-reyhan-1912), stronger today:**
   - **3–6 Jan −10% → 0%:** 224 / 228 / 204 / 205 → ≈ **249 / 253 / 227 / 228 (+£96)**. CW **+8.5 / +4.6 / +5.2 / +2.9** vs STLY; 3 Jan compressed.
   - **16–17 Jan −8% → 0%:** 217 / 198 → ≈ **236 / 215 (+£36)**. CW +5.2 / +3.4. These nights also lost about £20 overnight with no save (cause NOT CHECKED).
   - **27 Jan −8% → 0%:** 211 → ≈ **229 (+£18)** (CW +1.9).
   - 7 Jan (−2.7) and 18–22 Jan (−1.8 to −6.8): the market gives no case either way, so the comp call decides.
5. **P05 13–18 Feb.** SJW 4-BR 28.4 / 25.6 / 22.9 / 23.8 / 23.8 / 24.4% (+17.3 / +11.7 / +5.7 / +2.2 / +1.6 / +0.1). P05 is at 421 / 397 / 395 / 396 / 401 / 402, which is **9–14% under the 4-BR P50 (444–465)**. t-p05-valentine-2211 (13–16 Feb −2% → +10%) is supported. t-feb-compression-2312's 17–18 Feb −2% → +3% gives 401 / 402 → ≈ **421 / 422 (+£41)**.
6. **P13, both twins (t-feb-compression-2312):**
   - **15–16 Feb +5%:** 181 / 181 → ≈ 190 / 190 and 176 / 175 → ≈ 185 / 184 (**+£36**). SB 18.1 / 14.9 vs 11.2 (+6.5 / +2.2).
   - **20 Feb +5% on both twins (was 3064856 only):** 189 → ≈ 198 and **183 → ≈ 192** (**+£18**). SB 13.8 vs 11.8 (+3.1); 2-BR P50 189.9.
   - 14 Mar: 226^ → ≈ 231 on each twin (+£10), optional.
7. **Small, no separate DSO:** P04 14 Jan, 10 Feb, 10 Mar (£0.8–£2.2), inside a-p04-dec-0912 / a-reyhan-2012. P11 3 Jan (£3.9): see item 2.

### LOWER than the PriceLabs default / recognise
- **13 EW 25–29 Dec −10% min 2 (Reyhan, 25 Dec): recognise on market grounds.** 27 / 28 Dec 223 / 270 sit £2 / £21 over P75 while N1 is −14.8 / −2.5 vs STLY. The fortnight test flags 27 Dec, but the market does not back a raise. The min-stay part (26 Dec 2 / 28 Dec 2, against the requested 1 on 28 Dec) is for a-reyhan-2112.
- **P12 25–27 Dec and 10–14 Jan −10% (numbers only):** Mile End −25.0 on 27 Dec and −11.1 to −18.9 on 10–14 Jan; P12 175–177 vs P50 170–173. This is consistent with the market and is a fact for a-p12-handback-0412.
- **P06 25–26 Dec −10% (numbers only):** Marylebone 26 Dec −15.3 vs STLY.
- **P06 4–30 Jan (numbers only):** the new 13–21 Jan Booking.com stay paid £128.86 a night against Marylebone 2-BR P25 £238.5. This is a fact for a-p06-reopen-0912.

**Hold:** P20 12–14 Mar (296^–290^ vs F 256.0); P20 8–12 Feb; 19 EW 30 Dec £340 (N1 75.2%); P13 12–13 Mar; P04 C2C; 13 EW 20 Mar (255^ vs 239.5); SEG 30 Dec and 2 Jan.

**Sum of the higher proposals (list, estimates):** SEG £59 + P11 £62 + P04 £53 + P20 £150 + P05 £41 + P13 £54 = **£419 list**, before occupancy and channel factors (25 Dec £334). The P11 item is new, and P20 grew. This is not an expected-revenue figure.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived); no Market Dashboard and no Competitor Listings. `get_listing_neighborhood_market` returns no own price. After 24 Feb we have own prices only for P20, both P13 twins, P04 and 13 EW (^); P05, P11 and SEG have none.
2. **Not pulled:** P01, P03, P08, P14, P02 / P07 / P09 / P10 (`pl_kpis` only). 3090701 uses the P13 market. P15–P19 are not in PriceLabs.
3. **Tonight (26 Dec):** our prices, and whether P12 / P11 / 13 EW sold 25 or 26 Dec, are NOT CHECKED here (`prices.csv` starts 27 Dec).
4. **Event sources:** WebSearch summaries of official domains only. wst.tv, theo2.co.uk, excel.london and sixnationsrugby.com could not be fetched directly (they need adding to the session's network allowlist). Disney On Ice, Five Finger Death Punch, Two Door Cinema Club and the exact ExCeL motoring-launch dates were not re-found today (UNVERIFIED). Also UNVERIFIED: Lunar New Year 2027, UCL knockout dates and the kept 24 Dec list. Kick-offs are TBC or subject to change: Carabao Cup, Arsenal 20 Feb / 20 Mar. No attendance figures used.
5. **Engine causes:** no `reason` pull. The P20 16–23 Jan −£163, SEG 29 / 30 Dec +£9 / +£18, P05 4–9 Jan −£20 to −£42, and the lead-14 (9 Jan) and lead-29 (24 Jan) steps are NOT CHECKED. The DSO estimates assume the uncustomized price holds.
6. **Push waves:** wave (a) on 25 Dec (07:31–08:17Z, plus Vrbo 10:29Z) has no log entry behind it; the cause is for the pricelabs auditor.
7. **P06 13–21 Jan:** Booking.com breakdown NOT CHECKED. PriceLabs `prices.csv` still shows those nights open.
8. **Thin or notional fortnights:** February F is n12 for P05, P11 and SEG. Many EW nights are booked (notional).
9. **SEG and Eagle Wharf** bookings are not in Smoobu `reservations.csv`; their availability comes from PriceLabs only.
