# Market & demand calendar: run D = 2026-12-24 (window 25 Dec 2026 – 24 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Nothing it settles is raised here: the intentional blocks P02/P03/P06/P07, the P14 special setup, P13 as one flat (3064856 + 3090701), the 15% / 20% stay discounts, the Visibility Booster, and the Booking.com markup and rate plans. Handbacks P01/P08/P09/P10/P12 and the blocked P06 get **numbers only**.
- **PriceLabs: 16 read-only calls, about 06:48–07:10Z, one per message.**
  - Nine `get_listing_neighborhood_market` calls: 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (Scott Ellis), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 2699998 (P12), 3288517 (P06). Each returned HTTP 200 / success, source Nearby Listings (airbnb), 350 listings used, and stay dates **24 Dec 2026 – 18 Dec 2027**. **19 EW (3593001) was not pulled.** It is in the same building, and yesterday its compset was identical to 13 EW's, so it uses the 13 EW pull (labelled).
  - Three `get_user_logs` calls (listing, group and account, 23–24 Dec).
  - Three `get_listing_prices` calls for 23 Feb – 24 Mar, on P20, P13 3064856 and P04. These supply our own prices for the March events. They are marked ^.
  - One `get_listing_date_overrides` call on Scott Ellis.
- **What the new tool gives, and what it does not.** It gives bedroom-matched daily percentiles (P25 / P50 / P75 / P90 / median booked) and bedroom-matched daily market occupancy with STLY. It also gives the same `Summary Table Base Price` that fed yesterday's p25–p90.
  - **It does not return our own `final_price`.** So for nights after 22 Feb there is no own price except on the three listings pulled with `get_listing_prices`.
  - **Not like-for-like with yesterday.** Yesterday's daily occupancy and P50 were a mixed bedroom band. Today's are bedroom-matched. Daily occupancy changes vs 23 Dec are therefore not comparable and are not reported as pickup. The summary percentiles are comparable.
- **`market.csv`:** I wrote `data/snapshots/2026-12-24/market.csv` with the 23 Dec columns, **10 rows**, and the source is marked on every row.
  - p25–p90 = Summary Table Base Price for the listing's bedroom band.
  - occ = `pl_kpis.csv` (24 Dec) `market_occupancy_next_30/60`, the same method as yesterday.
  - adr = the mean daily Median Booked Price for 24 Dec – 22 Jan. It is now the bedroom band; it was a mixed band on 23 Dec.
  - The 3593001 row comes from the 3593000 pull (labelled).
  - Nothing was carried from 23 Dec.
- **Fortnight test, unchanged.** F = the mean `pricelabs_price` (`prices.csv`, 24 Dec, covering 25 Dec – 22 Feb, plus ^) over the nights within ±7 days. It excludes the event block and 26 Dec – 2 Jan (unless the event falls inside that period). Booked nights count at their notional price.
  - A night counts as "compressed" if the bedroom-matched market occupancy is at least +1.0 point over the fortnight's mean.
  - Scripts and output: `/tmp/claude-0/s/091863761857/scratchpad/market24/` (`ext.py`, `ev.py` → `ev_out.txt`, `per.py`, `dod.py`).
- **Tonight (24 Dec)** is not in today's `prices.csv` (it starts 25 Dec). Our prices for tonight are NOT CHECKED. Several were re-saved at 21:01–21:04Z (§2).

## 1. Submarket table
Market occ = `market.csv` `market_occ_30/60` (source: `pl_kpis` market_occupancy_next_30/60). Prices = `market.csv` p25 / **p50** / p75 / p90 (Summary Table Base Price, bedroom-matched, n). Our occ = `pl_kpis` 24 Dec `occupancy_next_30/60`. Brackets = 23 Dec.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000; 19 EW 3593001 (from the 13 EW pull) | 1 | 39 / 29% (40 / 30) | 142 / **173** / 209 / 246 (188) | 173 | 13 EW 77 / 67%; 19 EW 97 / 98% |
| Camden | P11 | 2 | 35 / 27% (35 / 27) | 230 / **289** / 328 / 358 (172) | 289 | 27 / 23% |
| Shepherd's Bush | P13 | 2 | 32 / 23% (32 / 23) | 181 / **216** / 260 / 358 (116) | 216 | 37 / 18% |
| St John's Wood | P05 | 4 | 40 / 30% (40 / 30) | 451 / **568** / 706 / 1,203 (93) | 569 | 67 / 48% |
| NW8 | Scott Ellis 3588993 | 3 | 36 / 25% (36 / 25) | 312 / **390** / 478 / 658 (144) | 388 | 83 / 45% |
| Barking | P04 | 2 | 21 / 14% (21 / 14) | 143 / **174** / 217 / 272 (93) | 172 | 40 / 20% |
| Canary Wharf | P20 | 2 | 28 / 19% (30 / 20) | 205 / **252** / 319 / 411 (150) | 250 | 63 / 43% |
| Mile End (handback, numbers only) | P12 | 2 | 34 / 24% (34 / 25) | 162 / **206** / 245 / 300 (127) | 205 | 30 / 15% |
| Marylebone (block, numbers only) | P06 | 2 | 38 / 29% (39 / 29) | 329 / **422** / 530 / 670 (219) | 422 | 90 / 95% |
| Bayswater (block) | P03 | – | 43 / 33% (`pl_kpis` channex row) | not pulled | – | 100%* |
| Islington (handback; Emirates) | P08 | – | 40 / 30% (`pl_kpis` only) | not pulled | – | 100%* |
| Canary Wharf (handback) | P01 | – | 29 / 20% (`pl_kpis` only) | not pulled | – | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 29 / 23% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Greenwich / Hanger Lane | P02 / P07 / P09 / P10 | – | `pl_kpis` only: 34/27, 25/18, 30/20, 27/17 | no row | – | 100%* |

\* = handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs, so there is no market data for them.

**Change vs yesterday:** the percentiles moved by £0–£2 at P50 and the market occ_30 by 0 to −2 points (Canary Wharf 30 → 28). Nothing structural.

### Demand by submarket and period (bedroom-matched, 24 Dec pull)
Each cell shows mean daily market occupancy (mean Δ vs STLY) and mean P50.

| Submarket (ref) | Tonight 24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–24 Mar |
|---|---|---|---|---|---|
| N1 1-BR (EW) | 48.7% (**−13.1**), £171 | 63.5% (−6.1), £189 | 33.4% (−0.6), £151 | 18.2% (**−12.0**), £155 | 16.3% (−1.1), £165 |
| Camden 2-BR (P11) | 58.1% (−10.5), £280 | 75.5% (−3.7), £350 | 25.2% (−0.4), £213 | 16.0% (+4.4), £239 | 9.9% (+7.1), £258 |
| Shepherd's Bush 2-BR (P13) | 74.0% (−6.5), £244 | 71.7% (+0.4), £275 | 18.9% (+4.7), £184 | 11.4% (+2.9), £186 | 7.1% (+5.2), £197 |
| St John's Wood 4-BR (P05) | 66.2% (−13.8), £707 | 78.0% (−2.3), £757 | 28.6% (+3.2), £401 | 22.0% (**+8.1**), £456 | 19.9% (+10.4), £527 |
| NW8 3-BR (SEG) | 56.9% (−1.7), £449 | 69.1% (+0.1), £499 | 27.5% (+3.2), £304 | 18.8% (+2.6), £302 | 16.9% (+7.6), £355 |
| Barking 2-BR (P04) | 42.7% (−8.6), £176 | 48.8% (−6.2), £186 | 10.5% (−3.2), £160 | 9.2% (+0.5), £165 | 6.1% (+1.7), £168 |
| Canary Wharf 2-BR (P20) | 51.6% (**−15.6**), £261 | 63.0% (−7.7), £276 | 15.5% (−0.6), £205 | 7.4% (−2.2), £213 | 7.2% (−2.7), £234 |
| Mile End 2-BR (P12, numbers only) | 45.5% (−11.1), £220 | 54.7% (**−11.6**), £234 | 17.5% (−8.7), £176 | 12.5% (+0.2), £182 | 10.2% (+3.3), £203 |
| Marylebone 2-BR (P06, numbers only) | 63.4% (−0.7), £456 | 71.3% (−2.9), £504 | 26.8% (+4.6), £310 | 18.1% (+5.5), £331 | 14.3% (+5.7), £370 |

**Read:** the pattern from 23 Dec holds on the bedroom-matched data.
- **Christmas is soft against STLY everywhere.** On 25 Dec the market sits −10.7 to −19.5 vs STLY, and on Boxing Day −6.6 to −21.6.
- The 27 Dec – 2 Jan block is the strongest stretch in absolute terms. NW8, Shepherd's Bush, Camden and N1 turn **above STLY on 31 Dec – 2 Jan**.
- January is the lull in absolute terms (10–33%). Shepherd's Bush, St John's Wood, NW8 and Marylebone are above STLY; Mile End (−8.7) and Barking (−3.2) are below.
- February: St John's Wood (+8.1), Marylebone and Camden are strong vs STLY; N1 is weak (−12.0).

## 2. What changed since 23 Dec: user edits, engine, market
**User edits since 23 Dec 07:00Z: 25 listing-level entries, all by Reyhan's login, between 23 Dec 10:38:41Z and 21:04:22Z. There were 0 group and 0 account entries.** The entries came from three different IP addresses on one login; the login question belongs to the pricelabs auditor. These entries are the saves behind the 23 Dec 21:02–21:05Z push wave on P12, P06, P20, Vrbo 12038157, Scott Ellis and 13 EW (from the timestamps). The final state of each edit, and how it bears on demand:

| Listing | Final DSO (save time Z) | Earlier saves 23 Dec | Price effect in `prices.csv` 23 → 24 Dec | Market on those nights | Market read |
|---|---|---|---|---|---|
| **Scott Ellis** | 29 Dec −5% min 4; 30 Dec −5% min 3; **31 Dec price removed, min 3 only** (confirmed by `get_listing_date_overrides`); **1–2 Jan −8% min 2** (21:03:14–21:03:32) | 29–30 Dec +2%, 30 Dec +5% (10:40); 30 Dec 0%, 31 Dec +5% (15:28) | 29 Dec 669 → 608; 30 Dec 656 → 599; **31 Dec 674 → 579**; 1 Jan 525 → 525; 2 Jan 519 → 510. **NYE run £3,043 → £2,821 (−£222)** | NW8 3-BR 76.3 / 71.7 / **71.5 / 65.0 / 50.8%**, Δ STLY +0.5 / −4.5 / **+3.5 / +7.7 / +5.1**; P75 637 / 636 / 610 / 559 / 519 | **Against the market on 31 Dec – 2 Jan.** 29–30 Dec is defensible |
| **P20** | **3–7 Jan −10% min 2** (was −5%); **15–27 Jan −8% min 3** (new, replaces the −5% on 16–27 Jan) (21:02:46–21:02:52) | – | 3–7 Jan 251 / 245 / 218 / 213 / 224 → **230 / 226 / 201 / 200 / 199** (−£95); 16–27 Jan −£7 to −£12 a night (22 Jan +£17, lead-29 step) | CW 2-BR 3–6 Jan 32.1 / 26.5 / 20.7 / 16.3%, **+6.7 / +4.1 / +2.4 / +0.8 vs STLY**; 7 Jan −5.5. 16–17 Jan +3.0 / +2.7; 18–21 Jan −2.9 to −7.4; 24–28 Jan −2.3 to +0.4 | **Against the market on 3–6 and 16–17 Jan**; neutral or soft from 18 Jan |
| **13 EW** | **24–26 Dec −8% min 3**; **27–28 Dec −2% min 2**; 23 Dec −15% (21:04:16–21:04:22; 15:29:30) | 24–26 Dec 0% min 3 (10:40), −5% (15:29); 27 Dec min 2 (15:29) | 25 / 26 / 27 Dec 222 / 229 / 237 → **204 / 211 / 227**; 28 Dec 273 → 279 | N1 1-BR 49.0 / 52.6 / 58.8 / 69.9%, **−14.3 / −21.6 / −13.8 / −0.3 vs STLY**; P50 176 / 181 / 180 / 191; P75 220 / 222 / 223 / 250 | **With the market (soft nights).** It is the same direction as our a-eaglewharf-0212 −5% trigger, but went to −8%. Min 3 on 24–26 Dec was re-saved, not cut to 2 |
| P06 (numbers only) | 24–25 Dec −10% min 2 (21:02:27; was −5% at 15:28) | 24–26 Dec min 2 (10:39) | 25 Dec 361 → **320** | Marylebone 2-BR 25 Dec 63.7% (−10.7); **P25 343** / P50 485 | 25 Dec now under P25 |
| P12 + Vrbo copy (numbers only) | 23–25 Dec −12% min 3; 26–27 Dec −3% min 2 (21:01:39–21:01:50; was −5% at 10:38) | – | 25 Dec 266 → **232**; 26 / 27 Dec −£5 / −£4 | Mile End 2-BR 25–27 Dec 44.3 / 52.6 / 54.4%, −14.2 / −13.4 / −24.0 | Soft. **P12 is being priced for sale after the handback**: a fact for a-p12-handback-0412 |

**Engine moves with no user log (23 → 24 Dec `prices.csv`, open nights):**
- P11 −£87 on 35 nights: 25 Dec 227 → 215, 3–6 Jan −£8 to −£11, **22 Jan 203 → 179 (lead-29 step down)**, 7 Jan +£10.
- P13 3064856 −£37 on 42 nights: 3–6 Jan −£10 to −£11, 22 Jan 183 → 174 (lead 29), January–February +£1 to +£3.
- 3090701 +£95 on 47 nights: +£2 to +£5 a night from 10 Jan, and **7 Jan 160 → 193**.
- P04 −£44 on 31 nights: 4–6 Jan −£7, 7 Jan 117 → 140, 22 Jan 135 → 127, February −£1 to −£2.
- P05 −£144 on 28 nights: 29 Dec gap-blocker 2,181 → 2,116, 7 Jan 396 → 373, **22 Jan 368 → 406**.
- Causes NOT CHECKED (no `reason` pull today).
- **Lead-29 step (22 Jan):** P20 +£17, P05 +£38, P11 −£24, P13 −£9, P04 −£8. **Lead-14 step (7 Jan):** P04 +£23, P11 +£10, P13 +£11 / 3090701 +£33, P05 −£23.

**Market:** like-for-like daily pickup cannot be measured today (the band changed). The summary percentiles are flat (±£2 at P50).

## 3. Demand calendar, next 90 days (25 Dec – 24 Mar)
**Checked 24 Dec 2026, about 07:00–07:10Z**, by WebSearch restricted to the official domains named. These are search-result summaries of official pages, not full page reads. `www.theo2.co.uk` was not fetched directly (yesterday that host was outside the network allowlist), so the O2 dates rest on search summaries of the O2's own pages. **No source states an attendance figure, so none is used.**

VENUES map (`seeker-estates/build/properties.py`): O2 → P01, P09, P07, P04; ExCeL → P01, P04, P07, P15; Alexandra Palace → P08, P11; Twickenham → P18, P10, P13, P16; Wembley → P10, P13, P02; Emirates → P08; Regent's Park → P05, P06, P14, P17; Hyde Park → P03, P16, P06. **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates / Alexandra Palace.

How to read the table:
- **Mkt** = bedroom-matched market occupancy on the night (Δ STLY) vs the fortnight mean.
- **Ours vs F** = `prices.csv` (or ^) vs the fortnight mean F, open nights unless marked b (booked).
- **C** = compressed (≥ +1.0 over the fortnight).

| Dates | Event, venue | Source; status | Units | Mkt / effect | Ours vs F £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| Fri 25 Dec | Christmas Day; Disney On Ice *Discover the Magic*, O2, 24 Dec – 3 Jan | [O2 Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic): search summary, **verified 24 Dec** (conflict: the O2 venue calendar also shows 9–10 Jan). Christmas: calendar | P11; 13 EW; P12; P06 open | **soft**: Camden 63.2% (−15.8), N1 49.0 (−14.3), Mile End 44.3 (−14.2), Marylebone 63.7 (−10.7) | no fortnight (24 Dec not in file, 26 Dec+ excluded). P11 215 vs Camden P25 238 / P50 299; 13 EW 204 vs P50 176 | P11 cut by the engine (−£12); 13 EW at its new −8% |
| Sat 26 Dec | Boxing Day | calendar | 13 EW; P12; P06 | soft: N1 52.6 vs 63.5 (−21.6); Mile End 52.6 vs 53.0 (−13.4) | 13 EW 211 vs 267.6; P12 276 vs 295.1 | under F on a soft night: correct |
| Sun 27 – Wed 30 Dec | Darts R3 (27–29), R4 (29–30), sessions 12:30 / 19:00 GMT, Alexandra Palace; Disney On Ice, O2 | [PDC session times](https://www.pdc.tv/wcfaq/session-times), [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/): **verified 24 Dec** | 13 EW 27–28; SEG 29–30; 19 EW 30 | **compression**: N1 58.8–72.5 vs 49.4; NW8 68.6–76.3 vs 51.0 | 13 EW 227 / 279 vs 223.9; SEG 608 / 599 vs 472.4; 19 EW 316 vs 263.6 | yes (all over F) |
| **Thu 31 Dec** | **NYE fireworks** (Ticketmaster only) | [london.gov.uk event](https://www.london.gov.uk/events/london-new-years-eve-2026): **verified 24 Dec** | Scott Ellis | **NW8 71.5 vs 54.5 (+3.5 vs STLY): compression** | **SEG 579 vs 494.6** | **yes (+£84.4; yday +£171.3)**: the premium halved after Reyhan's 31 Dec edit |
| Fri 1 – Sat 2 Jan | Darts QF Fri 1 (12:30 / 19:00), SF Sat 2 (19:30); Arsenal v Ipswich Sat 2 Jan 15:00, Emirates | PDC: verified 24 Dec; [Arsenal festive fixtures](https://www.arsenal.com/news/premier-league-festive-fixture-details-confirmed-atjUt4t54LGl): **verified 24 Dec** | Scott Ellis | NW8 65.0 (+7.7, C) / 50.8 (+5.1, not C) vs 52.5 | 525 / 510 vs 476.6 | yes (+£48.4 / +£33.4), but at −8% against the market |
| **Sun 3 Jan** | **Darts final 20:00** (doors 18:30); Disney On Ice last day; last day of school holidays (spring term starts Mon 4 Jan) | PDC; Ally Pally; borough term pages (below): **verified 24 Dec** | P11; P20; 13 EW; P13 | holiday tail, all compressed: Camden 32.0 vs 25.9 (−4.6); CW 32.1 vs 17.6 (+6.7); N1 40.7 vs 37.0 (−1.8); SB 28.4 vs 22.2 (−13.6) | P11 153 vs 153.9; P20 230 vs 209.0; **13 EW 193 vs 203.0 (F all booked, notional)**; P13 178 / 201 vs 165.9 / 178.3 | P20, P13 yes; **P11 no by £0.9**; 13 EW no (notional F) |
| Tue 5 Jan | Arsenal v Brentford (19:30 fixture page vs 19:15 January list) | [Arsenal January](https://www.arsenal.com/news/Premier-league-matches-in-january-confirmed-aeXLo3r79Ycr): verified 24 Dec, time conflict | 13 / 19 EW booked | N1 37.7 vs 37.0: normal | – | – |
| Tue 12 – Thu 14 Jan | EAG360, ExCeL | [ExCeL what's on](https://www.excel.london/whats-on): search summary, verified 24 Dec | P04 | Barking 9.6 / 12.0 / **19.0 (+7.7)** vs 10.3 | P04 120 / 122 / 124 vs 124.9 | **no** (13 Jan −£2.9; 14 Jan −£0.9) |
| Fri 15 / Sat 16 Jan | Anirudh (15), aespa (16), O2 | [O2 Anirudh](https://www.theo2.co.uk/events/detail/anirudh-2027), O2 arena listing: verified 24 Dec | P04; P20 16 Jan | Barking 20.2 / 14.6 vs 11.4 / 12.2; CW 16.4 vs 13.7 | P04 124 / 124 vs 121.2 / 122.7; P20 239 vs 223.7 | yes |
| Sat 23 – Sun 24 Jan | MegaCon Live, ExCeL; Five Finger Death Punch, O2 Sat 23; Arsenal v Newcastle Sat 23 (17:30 newer vs 15:00) | ExCeL, [O2 FFDP](https://www.theo2.co.uk/events/detail/five-finger-death-punch), Arsenal: verified 24 Dec | P04; P20 | 23 Jan C (Barking 12.2 vs 9.0; CW 14.3 vs 12.1); 24 Jan soft | P04 137 / 131 vs 127.5; P20 223 / 195 vs 222.6 | yes on 23 Jan (P20 by £0.4); 24 Jan soft |
| Wed 27 – Thu 28 Jan | Festival of Genomics, ExCeL; Arsenal v Sabah (UCL) Wed 27 20:00; A Boogie Wit Da Hoodie, O2 27; Two Door Cinema Club, O2 28 | ExCeL; Arsenal; [O2 Two Door](https://www.theo2.co.uk/events/detail/two-door-cinema-club-2027): verified 24 Dec | P04; P20 | soft (Barking 3.6 vs 7.4); CW 28 Jan 11.4 vs 10.2 | P04 130 / 130 vs 132.1; P20 208 / 218 vs 216.4 | market soft |
| Fri 29 – Sat 30 Jan | BLOK3, O2 29; Jack Whitehall, O2 30 | [O2 BLOK3](https://www.theo2.co.uk/events/detail/blok3-2027): verified 24 Dec | P20; P04 | CW 10.6 / 12.1 vs 9.4 | P20 234 / 236 vs 213.0 | yes |
| Sat 6 – Sun 7 Feb | Lunar New Year, Chinatown / Trafalgar Square (VisitLondon gives Sun 7 Feb) | [VisitLondon](https://www.visitlondon.com/things-to-do/event/4733685-chinese-new-year-in-london): tourism listing, **no 2027 GLA page found: UNVERIFIED** | – | – | – | not tested |
| Sun 7 Feb | Arsenal v Liverpool, **moved to Sun 16:30** (was Sat 6 Feb) | [Arsenal February](https://www.arsenal.com/news/february-premier-league-fixtures-confirmed-alevp6m1ypfl): verified 24 Dec | 13 / 19 EW booked | N1 19.7 vs 20.3: none | – | – |
| Mon 8 – Fri 12 Feb | **Cisco Live, ExCeL (8–12 Feb; corrects yesterday's 7–12)** | [ciscolive.com](https://www.ciscolive.com/emea.html): verified 24 Dec | P20; P04 | **CW not compressed** (6.1–7.8 vs 7.9); Barking 8–12 Feb 9.6–13.3 vs 8.4 (C) | P20 237 / 218 / 215 / 214 / 238 vs 223.2; P04 147 / 145 / 144 / 142 / 154 vs 145.5 | P20 neutral (no market lift); **P04 9–11 Feb no (−£0.5 / −£1.5 / −£3.5)** |
| Sat 13 Feb | Valentine's eve | calendar | all open | SJW **27.5 (+16.4)**, Camden 21.7, NW8 22.2, SB 14.9 vs F; Barking 7.2 soft | over F on 8 of 8 open (P04 +0.9) | yes |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium Twickenham**; Valentine's Day | [Six Nations England fixtures](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues): **verified 24 Dec** | P13 (VENUES); also all open | **SB 14.9 vs 10.9 (C)**; SJW 24.7 vs 23.6 (+10.8); N1 22.4 vs 19.1 (−11.8) | **P13 183 vs 182.1; 3090701 176 vs 175.2**; P05 395 vs 403.6; 13 EW 214 vs 219.1 | **P13 yes now (+£0.9 / +£0.8; yday −£1.9 / −£2.9)**; **P05 no (−£8.6)**; 13 EW no, but N1 is −11.8 vs STLY |
| **Mon 15 – Fri 19 Feb** | February half term (Camden, LBBD, Tower Hamlets, Westminster / RBKC bi-borough: Mon 15 – Fri 19) | [Camden](https://www.camden.gov.uk/term-dates), [LBBD](https://www.lbbd.gov.uk/schools-and-learning/schools-borough/school-term-dates-and-planned-closures), [Tower Hamlets](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx), [Westminster bi-borough](https://www.westminster.gov.uk/media/document/bi-borough-determined-term-and-holiday-dates-2026-27): **verified 24 Dec** | all open | **Barking Thu–Fri 28.7 / 28.7 (+22.1 / +21.8) vs 9.8**; SB Mon–Tue 17.2 / 14.0 vs 10.3; SJW Mon–Fri 22.2–24.7 vs 20.4; Camden Thu–Fri 18.8 / 21.7 vs 16.3; CW Thu–Fri 10.7 vs 6.9; N1 C but −11 to −15 vs STLY | see §4 | mostly no on the compressed nights (§4) |
| **Fri 19 – Sat 20 Feb** | **Charli XCX, O2**, doors 18:30. Conflict: other O2 pages show 24 Feb and 3–5 Mar | [O2 event page](https://www.theo2.co.uk/events/detail/charli-xcx-2027): search summary, **verified 24 Dec** | P04; P20 | **Barking 28.7 / 27.5 (+21.8 / +20.2) vs 9.0**; CW 10.7 / 11.4 vs 7.2 | P04 170 / 170 vs 158.3; P20 239 / 234 vs 232.3 | yes on both (P20 20 Feb +£1.7; yday −£4.4). **But P04 sits under the 2-BR P50 (184 / 177)** |
| Sat 20 Feb | England v Italy, Allianz Stadium, 16:40 (Six Nations) vs TBC (England Rugby ticketing); Arsenal v Fulham 12:30 (20:00 if UCL play-off) | Six Nations; [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411521-guinness-men-s-six-nations-england-v-italy-saturday-20th-february-2027); Arsenal February: **verified 24 Dec** | P13; 13 EW | **SB 12.9 vs 10.9 (C, +0.4 vs STLY)**; N1 16.3 vs 17.8 | **3064856 189 vs 198.6**; 3090701 182 vs 180.7; 13 EW 226 vs 217.0 | **3064856 no (−£9.6)** |
| Fri 26 – Sun 28 Feb | Motorsport Expo / London International Motor Show / Car Culture UK, ExCeL (26–28); 100% Optical (27 Feb – 1 Mar) | [ExCeL motoring launches](https://www.excel.london/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027), [100% Optical](https://www.excel.london/whats-on/100-optical-2027): verified 24 Dec | P20; P04 | Barking 10.0 / 10.0 vs 8.6 (C); CW 27 Feb 9.0 vs 7.0 | P04 175^ / 179^ / 165^ vs 172.0; P20 247^ / 258^ / 234^ vs 240.5 | yes on the compressed nights |
| Wed 3 Mar | Arsenal v Crystal Palace 20:00 | Arsenal fixture list: verified 24 Dec | 13 / 19 EW | N1 15.2 fortnight | no own price after 22 Feb | NOT CHECKED (no price) |
| Wed 3 – Thu 4 Mar | Event Production Show / International Confex / The PA Show, ExCeL | [ExCeL EPS](https://www.excel.london/whats-on/event-production-show): verified 24 Dec | P20; P04 | soft (CW 5.3 / 6.8 vs 6.6) | P20 243^ / 255^ vs 248.8 | neutral |
| Wed 10 – Thu 11 Mar | Tech Show London (DevOps Live, Cloud & Cyber Security Expo), ExCeL | [ExCeL DevOps Live](https://www.excel.london/whats-on/devops-live-2027): verified 24 Dec | P04; P20 | Barking 11 Mar 9.0 vs 5.3 (C); CW soft | P04 185^ vs 182.4 | yes |
| **Fri 12 – Sun 14 Mar** | **C2C: Country to Country, O2** (doors 16:15 / 16:15 / 15:45); **England v Scotland Sat 13 Mar 16:40, Allianz Stadium** | [O2 C2C](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027); [Six Nations](https://www.sixnationsrugby.com/en/m6n/fixtures/2027/england-v-scotland/292036/preview): **verified 24 Dec** | P20; P04; P13 | **CW 14.1 / 14.7 / 13.7 vs 6.3 (C)**; SB 7.7 / 8.8 / 7.7 vs 6.0 (+3.8 / +4.4 / +3.8); Barking 7.8–7.9 vs 6.0 | P20 294^ / 295^ / 290^ vs 257.7; P13 236^ / 238^ / 227^ vs 232.7; P04 189^ / 188^ / 189^ vs 183.7 | P20, P04 yes; **P13 14 Mar no (−£5.7)** |
| Tue 16 – Thu 18 Mar | London Book Fair, ExCeL | [ExCeL LBF](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel): verified 24 Dec | P20; P04 | soft (CW 4.5–5.9 vs 8.0) | P20 245^–261^ vs 268.7 | market soft |
| Sat 20 Mar | Arsenal v Sunderland 15:00 | Arsenal: verified 24 Dec | 13 / 19 EW | N1 17.6 fortnight | no own price | NOT CHECKED (no price) |
| Sun 21 Mar | Carabao Cup final, Wembley (kick-off TBC) | [EFL key dates](https://www.efl.com/competitions/key-dates/), [Wembley](https://www.wembleystadium.com/events/2027/The-Carabao-Cup-Final-2027): **verified 24 Dec** (date) | P13 | SB 4.5 vs 8.5: soft | P13 231^ vs 232.6 | market soft |

**Changes vs 23 Dec (events):**
- **Corrected:** Cisco Live runs **8–12 Feb** (ciscolive.com), not from 7 Feb. Arsenal v Liverpool moved to **Sun 7 Feb 16:30**. Arsenal v Fulham 20 Feb is **12:30** (or 20:00).
- **Newly verified:** Disney On Ice 24 Dec – 3 Jan (with a 9–10 Jan venue-calendar conflict); O2 A Boogie (27 Jan), BLOK3 (29 Jan) and Jack Whitehall (30 Jan); ExCeL Tech Show London 10–11 Mar; the Westminster / RBKC half term (15–19 Feb); the Carabao Cup date.
- **Dropped as UNVERIFIED today (no primary listing found):**
  - Source Fashion 19–21 Jan: the ExCeL webshop lists it with no dates.
  - Strictly Live Tour, O2 12–14 Feb.
  - UFC Fight Night, O2 20 Mar.
  - England women v France, Wembley 6 Mar (not re-checked).
  - Hot Wheels, Disney Worlds Collide, Kasabian and the Champions League dates (unchanged).
  - The 23 Dec missed lines on P04 21 Jan (Source Fashion) fall out with them.
- **Lunar New Year 6–7 Feb:** tourism listing only (UNVERIFIED), not tested.

## 4. Missed compression, and where our price should differ from the PriceLabs default

**Missed compression (verified venue event, the night compressed by at least +1.0, open, our price at or below the fortnight): £49.1 over 11 unit-nights.** Without the notional 13 EW 3 Jan line it is **£39.1 over 10**. Yesterday it was £54.2 over 9; the band changed, so this is not like-for-like.

| Ref | Night | Event | Ours vs F | Gap £ | Market night vs F (Δ STLY) |
|---|---|---|---|---|---|
| 13 EW | Sun 3 Jan | Darts final (proximity) | 193 vs 203.0 (n7, **all notional: 4–10 Jan booked**) | 10.0 | N1 40.7 vs 37.0 (−1.8) |
| **P13 3064856** | **Sat 20 Feb** | **England v Italy** | 189 vs 198.6 | **9.6** | SB 12.9 vs 10.9 (+0.4) |
| **P05** | **Sun 14 Feb** | England v France / Valentine's | 395 vs 403.6 | **8.6** | SJW 24.7 vs 23.6 (**+10.8**) |
| P13 3064856 | Sun 14 Mar | Day after England v Scotland; C2C | 227^ vs 232.7 | 5.7 | SB 7.7 vs 6.0 (+3.8) |
| 13 EW | Sun 14 Feb | England v France / Valentine's | 214 vs 219.1 | 5.1 | N1 22.4 vs 19.1 (**−11.8**) |
| P04 | Thu 11 Feb | Cisco Live, ExCeL | 142 vs 145.5 | 3.5 | Barking 9.6 vs 8.4 (−4.6) |
| P04 | Wed 13 Jan | EAG360, ExCeL | 122 vs 124.9 | 2.9 | Barking 12.0 vs 10.3 (−3.9) |
| P04 | Wed 10 Feb | Cisco Live | 144 vs 145.5 | 1.5 | Barking 11.0 vs 8.4 (+3.8) |
| P11 | Sun 3 Jan | Darts final | 153 vs 153.9 | 0.9 | Camden 32.0 vs 25.9 (−4.6) |
| P04 | Thu 14 Jan | EAG360 | 124 vs 124.9 | 0.9 | Barking 19.0 vs 10.3 (**+7.7**) |
| P04 | Tue 9 Feb | Cisco Live | 145 vs 145.5 | 0.5 | Barking 10.8 vs 8.4 (+6.4) |

**Cleared since yesterday:**
- P13 14 Feb: both twins are now over F, after the engine's +£1 to +£2.
- P20 20 Feb: the engine went 232 → 234, and F is now 232.3.

**Calendar nights (half term), same test: £141.1 over 16 unit-nights.** The largest gaps:
- P05: 15 / 16 / 17 / 18 Feb, £18.5 / £15.5 / £12.5 / £3.5 (SJW +6.0 / +2.5 / +1.9 / +0.4 vs STLY).
- Scott Ellis: 18 Feb, £16.2 (NW8 −7.1 vs STLY: excluded).
- P13: 15 / 16 / 19 Feb, £14.9 / £14.9 / £6.9; 3090701: 15 / 16 Feb, £4.8 / £5.8.
- 13 EW: 15 / 17 / 18 Feb, £7.4 / £0.4 / £1.4 (N1 −13 to −15 vs STLY: excluded).
- P11: 15 Feb £6.7 (−2.3 vs STLY: excluded).
- P20: 16 Feb £6.6 (−3.0 vs STLY: excluded).
- P04: 17 Feb £5.1.

Part of each gap is the weekday vs weekend shape inside F.

### HIGHER than the PriceLabs default (list deltas are estimates: ÷ current DSO × proposed, assuming the uncustomized price holds)
1. **Scott Ellis 31 Dec – 2 Jan: revise t-scott-ellis-2011 for Reyhan's new edits; this goes to Corentin as confirm or revert.**
   - Reyhan removed the 31 Dec premium (674 → **579**) and deepened 1–2 Jan to −8%, where NW8 3-BR is **+3.5 / +7.7 / +5.1 vs STLY**.
   - Yesterday's target (31 Dec +20%, 1–2 Jan 0%) is now **above the bedroom-matched P75 on all three nights** (610 / 559 / 519). Scott Ellis has 0 reviews (comp-central), so I cap at P75.
   - Proposal: **31 Dec 0% → +5% (≈ £608)**; **1 Jan −8% → −3% (≈ £554)**; **2 Jan hold −8% (£510, P75 £519)**; **29–30 Dec hold −5%** (NW8 +0.5 / −4.5 vs STLY).
   - About **+£58 list (estimate)**. The run would be about £2,879, against £3,043 yesterday and £2,821 now.
2. **P04 18–20 Feb (half term + Charli XCX): unchanged call, stronger evidence.**
   - Barking 2-BR is **28.7 / 28.7 / 27.5% (+22.1 / +21.8 / +20.2 vs STLY)** against a February mean of 9.2%.
   - P04 is at 169 / 170 / 170, under the 2-BR **P50 (181 / 184 / 177)**, under Reyhan's February −5%.
   - Exempt these nights and set +5%: **≈ 187 / 188 / 188 (+£54)**, still under P75 (225 / 219 / 214). This sits in a-reyhan-2012 (confirm or revert to Corentin).
3. **P20 3–6 Jan: Reyhan's new −10% runs against the market.**
   - CW 2-BR is +6.7 / +4.1 / +2.4 / +0.8 vs STLY, and 3 Jan is compressed (32.1 vs 17.6).
   - Proposal: **3–6 Jan −10% → 0%: 230 / 226 / 201 / 200 → ≈ 256 / 251 / 223 / 222 (+£95)**. 3 Jan would then be about P75 (274) less £18.
   - 7 Jan (−5.5 vs STLY): the market gives no case either way; it stays in a-p20-dec-0212 (comp-west).
   - **16–17 Jan −8% → 0%** (+3.0 / +2.7 vs STLY): 239 / 220 → ≈ 260 / 239 (**+£40**). 18–27 Jan: the market is at or below STLY, so the comp call decides.
   - Both go to Corentin as confirm or revert (a-p20-dec-0212 / a-reyhan-1912).
4. **P05 14–18 Feb (Valentine's Sunday + half term).** SJW 4-BR is 24.7 / 23.2 / 24.1 / 24.1 / 24.7% (+10.8 / +6.0 / +2.5 / +1.9 / +0.4 vs STLY). P05 is at 395 / 390 / 393 / 396 / 405, which is **12–16% under the 4-BR P50 (446–467)**.
   - t-p05-valentine-2211 (13–16 Feb −2% → +10%) is supported on today's data.
   - **Revise t-feb-compression-2312's P05 part from 18–19 Feb to 17–18 Feb, −2% → +3%: 396 / 405 → ≈ 416 / 426 (+£41).** 19 Feb is now priced over F (415 vs 408.5): drop it.
5. **P13 15–16 Feb (half term) and 20 Feb (England v Italy).** SB 2-BR is 17.2 / 14.0 vs 10.3 on 15–16 Feb, and 12.9 vs 10.9 on 20 Feb.
   - 15–16 Feb +5% on both twins: 181 / 181 → ≈ 190 / 190 and 175 / 174 → ≈ 184 / 183 (**+£36**).
   - **3064856 20 Feb +5%: 189 → ≈ 198 (+£9)**, at the 2-BR P50 (194.5). 3090701 20 Feb (182 vs F 180.7) hold.
   - Unchanged from t-feb-compression-2312 except 20 Feb, which is +5% instead of +6%.
6. Small and optional: **P13 3064856 14 Mar** 227^ → ≈ 233 (+£6, SB +3.8 vs STLY). **P04 13–14 Jan and 9–11 Feb** (£0.5–£3.5 a night) are already inside a-p04-dec-0912 / a-reyhan-2012; no separate DSO.

**Withdrawn from t-feb-compression-2312 (today's data, my change):**
- **P11 17–18 Feb**: 17 Feb is not compressed (17.2 vs 16.3); 18 Feb is already over F (205 vs 199.7).
- **The optional P20 20 Feb +3%**: now over F (234 vs 232.3).
- **The P11 24 Dec +5% (tonight)**: Camden 2-BR tonight is 58.1%, **−10.5 vs STLY**. Yesterday's mixed-band pickup does not show in the bedroom-matched data.

### LOWER than the PriceLabs default / recognise
- **Recognise 13 EW 24–27 Dec −8% / −2% (Reyhan).** These are soft nights (N1 −13.8 to −21.6 vs STLY) and 25–26 Dec now sit at P50 + £28–£30, under P75. It moved the right way and supersedes the a-eaglewharf-0212 −5% trigger on those nights. **28 Dec** (279 under −2%; N1 69.9%, −0.3, compressed by the darts): optional −2% → 0% (≈ £285, +£6). Min 3 on 24–26 Dec is the min-stay agents' item (a-reyhan-2112).
- **P11 25 Dec 215: hold.** Camden −15.8 vs STLY; the price sits under P25 (238), but at lead 1 on a soft night there is no market case to raise it.
- **P12 23–27 Dec and P06 24–25 Dec (numbers only):** Reyhan cut both to −12% / −3% and −10%, on soft nights (Mile End −13.4 to −24.0; Marylebone 25 Dec −10.7). P06 25 Dec £320 is under the 2-BR P25 (£343). The P12 edits show the flat is being sold after the handback: for a-p12-handback-0412.

**Hold:**
- P20 12–14 Mar (C2C, CW compressed; 290–295 vs F 257.7).
- P20 8–12 Feb (Cisco: CW not compressed).
- 19 EW 30 Dec £316 (yday 326; N1 72.5%, priced).
- Scott Ellis 29–30 Dec.
- P13 13 Mar (238 vs F 232.7).
- P04 C2C.

**Sum of the higher proposals (list, estimates):** SEG £58 + P04 £54 + P20 £135 + P05 £41 + P13 £45 = **£333 list** before occupancy and channel factors. This is not an expected-revenue figure.

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived list prices). No Market Dashboard and no Competitor Listings. `get_listing_neighborhood_market` returns no own `final_price`, so own prices after 22 Feb exist only for P20, P13 3064856 and P04 (`get_listing_prices`). 3090701, P05, P11, Scott Ellis and the EW units have no price after 22 Feb, and the Arsenal 3 / 20 Mar nights are untested.
2. **Band change:** today's daily occupancy and P50 are bedroom-matched; 23 Dec's were mixed. Day-over-day daily pickup and the missed-compression totals are not like-for-like. Summary percentiles are like-for-like.
3. **Not pulled:** 19 EW 3593001 (it uses the 13 EW pull), 3090701 (it uses the P13 market), P01, P03, P08, P14, P02 / P07 / P09 / P10 (`pl_kpis` occupancy only). P15–P19 are not in PriceLabs.
4. **Tonight (24 Dec):** our prices and sales are NOT CHECKED. The 24 Dec `prices.csv` starts 25 Dec, and 13 EW, P06 and P12 tonight were re-saved at 21:01–21:04Z.
5. **Event sources:** search-result summaries of official domains, not full page reads; the O2 host was not fetched directly. Conflicts:
   - Charli XCX: 19–20 Feb vs 24 Feb and 3–5 Mar.
   - Disney On Ice: 24 Dec – 3 Jan vs 9–10 Jan.
   - England v Italy: 16:40 vs TBC.
   - Arsenal v Brentford and v Newcastle times; Arsenal v Fulham 12:30 or 20:00.
   - Carabao Cup kick-off TBC.

   UNVERIFIED: Source Fashion, Strictly Live (O2), UFC 20 Mar (O2), England women v France (Wembley), Lunar New Year (tourism listing only), Hot Wheels, Disney Worlds Collide, Kasabian, Champions League dates. No attendance figures were used.
6. **Engine causes:** no `reason` pull today. The P11 −£87, P05 −£144, P04 −£44 and 3090701 +£95 overnight moves and the lead-29 / lead-14 steps are NOT CHECKED. The DSO estimates assume the uncustomized price holds.
7. **User logs:** the 25 entries show final states. Whether the 08:00–08:18Z push wave had a save behind it is not in the logs: 0 entries before 10:38Z. That is the pricelabs auditor's call, as are the three IP addresses on one login.
8. **Thin or notional fortnights:** the 13 EW 3 Jan F is all booked nights; 25 Dec has no fortnight; the February F for 3090701, P05, P11, Scott Ellis and 13 EW is n9–n10 (no prices after 22 Feb).
9. **Eagle Wharf / Scott Ellis** bookings are not in Smoobu `reservations.csv`; their availability comes from PriceLabs only.
