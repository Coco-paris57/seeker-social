# Market & demand calendar: run D = 2026-12-18 (window 18 Dec 2026 – 17 Mar 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: the intentional blocks P02/P03/P06/P07, the P14 special setup, P13 = one flat (3064856 + 3090701), the 15% / 20% stay discounts, the Visibility Booster, the +15% Booking.com markup and the derived rate plans. Handbacks P01/P08/P09/P10/P12 and the blocked P03/P06 are **numbers only**: I count no opportunity and propose nothing for them.
- **PriceLabs: 10 calls, all read-only, one per message (none in parallel), about 06:45–07:00Z.**
  - `get_neighbourhood_data` (detail, future prices and occupancy) for 3064196 (P11), 3064856 (P13), 3166592 (P05), 3588993 (Scott Ellis), 3562176 (P04), 3547481 (P20), 3593000 (13 EW), 2699998 (P12) and 3288517 (P06). Every call returned the right listing with `all_operations_ok=true`, source Nearby Listings, and 360 stay dates from **18 Dec**. Saved as `/tmp/claude-0/s/091863761857/scratchpad/market18/neigh_<id>.json`, with a daily extract in `daily_<id>.csv`.
  - `get_user_logs` (listing, 17–18 Dec): **13 entries, all Reyhan, 17 Dec 16:36:48–16:41:22Z**, from two different IP addresses on one login (§2).
  - Not pulled today: P01, P03, 19 EW 3593001 and 3090701 (they share compsets with pulled listings), plus P14, P02/P07–P10 and P15–P19. I did not pull `reason` for any listing.
- **`market.csv`:** it was absent (new container, and 17 Dec and older snapshots are not available). I **created** `data/snapshots/2026-12-18/market.csv` under `.market.csv.lock` with the `snapshot.py` schema: **9 rows** (P11, P13, P05, 3588993, P04, P20, 3593000, P12, P06). Columns:
  - p25–p90 = `summary_table` for the matched bedroom count.
  - `market_occ_30/60` = `pl_kpis.csv` `market_occupancy_next_30/60`.
  - `market_adr_30` = mean daily `booked_50_percentile_price` for 18 Dec – 16 Jan (mixed bedroom band; this is a proxy).
  - Each row records its source in the `source` column.
- **Prices:** `prices.csv` (18 Dec snapshot) column `pricelabs_price` covers **19 Dec – 16 Feb**. Tonight (18 Dec) and nights after 16 Feb use PriceLabs `final_price` from the neighbourhood data and are marked *. Day-over-day comparisons use the committed 17 Dec section, because the 17 Dec `prices.csv` is not available.
- **Fortnight method (re-implemented; yesterday's `analyse17.py` is not on this container).**
  - **Fortnight** = the mean `pricelabs_price` of the nights within ±7 days of the event block, leaving out the block itself and the 26 Dec – 2 Jan holiday block (unless the event sits inside it), counting only nights from 19 Dec onwards.
  - Booked nights count at their notional price, as yesterday.
  - Check against yesterday: the P11 fortnights come out at **239.8** for 23–25 Dec (17 Dec: 241.0) and **150.3** for 3 Jan (17 Dec: 151.4). The method reproduces yesterday's to within about £1. Scripts: `scratchpad/market18/ev.py`, `ex.py`, `an.py`.
- **"Mixed" P50:** the daily percentiles mix bedroom bands (`br_range_selected`, e.g. Camden 1–3 BR). Only `summary_table` is matched to our bedroom count.

## 1. Submarket table
Columns:
- **Mkt occ 30/60:** `market.csv` `market_occ_30/60` (= `pl_kpis` 18 Dec).
- **Prices:** `market.csv` p25 / **p50** / p75 / p90, bedroom-matched (n = listings).
- **Our occ:** `pl_kpis` `occupancy_next_30/60`.
- (yday) = the 17 Dec section.

| Area | Ref | BR | Mkt occ 30/60 (yday) | P25 / **P50** / P75 / P90 £ (n) | P50 yday | Our occ 30/60 (yday) |
|---|---|---|---|---|---|---|
| Hoxton / N1 | 13 EW 3593000 (19 EW 3593001 same compset) | 1 | 42 / 31% (42 / 31) | 144 / **173** / 214 / 249 (187) | 174 | **13 EW 67 / 72% (27 / 13); 19 EW 80 / 90% (27 / 13)**: new long stays (§3a) |
| Camden | P11 | 2 | 38 / 28% (38 / 28) | 236 / **297** / 331 / 372 (173) | 299 | 40 / 20% (40 / 20) |
| Shepherd's Bush | P13 | 2 | 35 / 24% (35 / 24) | 182 / **216** / 264 / 359 (114) | 216 | 57 / 28% (60 / 30) |
| St John's Wood | P05 | 4 | 43 / 31% (43 / 31) | 451 / **573** / 702 / 1,233 (93) | 574 | 67 / 57% (67 / 58) |
| NW8 | Scott Ellis 3588993 | 3 | 40 / 26% (40 / 26) | 306 / **381** / 484 / 658 (146) | 383 | 73 / 50% (70 / 50) |
| Barking | P04 | 2 | 23 / 14% (24 / 15) | 143 / **175** / 216 / 260 (92) | 174 | 47 / 23% (50 / 25) |
| Canary Wharf | P20 | 2 | 32 / 22% (32 / 22) | 208 / **252** / 321 / 405 (147) | 253 | 73 / 48% (70 / 48) |
| Canary Wharf (handback) | P01 | 2 | 32 / 21% (`pl_kpis` only) | not pulled (17 Dec: 266) | – | 100%* |
| Mile End (handback, numbers only) | P12 | 2 | 36 / 25% (35 / 25) | 162 / **205** / 247 / 303 (122) | 205 | 30 / 15% (30 / 15) |
| Marylebone (block, numbers only) | P06 | 2 | 41 / 29% (41 / 29) | 327 / **425** / 533 / 680 (218) | 422 | 90 / 95% (87 / 93)* |
| Bayswater (block) | P03 | 3 | 46 / 35% (`pl_kpis` only) | not pulled (17 Dec: 466) | – | 100%* |
| Primrose Hill (numbers only) | P14 | 1 | 34 / 25% (`pl_kpis` only) | no row | – | 0 / 0% |
| Ladbroke Grove / Woolwich / Islington / Greenwich / Hanger Lane | P02 / P07 / P08 / P09 / P10 | – | `pl_kpis` only: 39/28, 25/17, 43/31, 33/22, 29/18 | no row | – | 100%* |

\* Handback or block. P15–P19 (Bow, Little Venice, St John's Wood 1-bed, Fulham, Kings Langley) are not in PriceLabs, so there is no market data for them.

**Market overnight:**
- Bedroom P50s moved by **−£2 to +£3**, and next-30 market occupancy moved by **−1 to +1 points**. **The market is unchanged.**
- The big change is our own: **13 / 19 Eagle Wharf filled January and early February** (§3a).

### Demand by submarket and period (18 Dec pull)
Each cell shows mean daily market occupancy, then the mean Δ vs STLY in brackets, then the mean mixed P50. The square brackets give the change vs the 17 Dec section on the same date ranges. The first period now starts 18 Dec, and the last is 1–17 Mar (yesterday 1–5 Mar), so neither is like-for-like.

| Submarket (ref) | 18–24 Dec | 25 Dec – 1 Jan | 2–31 Jan | 1–28 Feb | 1–17 Mar |
|---|---|---|---|---|---|
| N1 1–2 BR (Eagle Wharf) | 58.5% (+2.2), £193 | 59.5% (−4.9), £212 [+0.8] | 26.6% (−2.9), £171 [+0.2] | 15.2% (**−7.6**), £177 [0.0] | 11.8% (−2.6), £190 |
| Camden (P11) | 53.0% (−3.4), £271 | 60.7% (−3.4), £327 [**+1.7**] | 22.8% (+3.6), £197 [+0.1] | 17.4% (+7.2), £223 [+0.1] | 12.9% (+8.3), £240 |
| Shepherd's Bush (P13) | **65.0% (+5.4)**, £248 | **66.3% (+3.6)**, £290 [+0.5] | 16.4% (+0.5), £199 [+0.7] | 11.0% (+2.5), £207 [+0.8] | 9.5% (+7.4), £213 |
| St John's Wood 3–5 BR (P05) | 58.2% (−4.4), £494 | 68.2% (−0.1), £582 [+1.0] | 26.0% (**+5.9**), £340 [+0.7] | 18.5% (+5.8), £356 [+0.1] | 14.7% (+6.4), £397 |
| NW8 2–4 BR (Scott Ellis) | 54.3% (+3.5), £389 | 66.2% (+1.1), £458 [**+1.8**] | 20.9% (+3.5), £279 [+0.6] | 14.5% (+2.4), £288 [+0.4] | 9.9% (+2.9), £319 |
| Barking (P04) | 36.2% (−1.0), £167 | 45.7% (+3.5), £176 [+0.5] | 8.0% (−0.8), £156 [+0.2] | 5.8% (−0.4), £161 [+0.3] | 3.7% (+1.3), £163 |
| Canary Wharf (P20) | 45.0% (**−7.5**), £222 | 54.0% (−0.3), £246 [+0.6] | 16.6% (+2.4), £189 [+0.7] | 8.6% (+0.8), £205 [+0.3] | 7.5% (−1.3), £216 |
| Mile End (P12, numbers only) | 43.9% (−8.3), £217 | 49.2% (**−17.9**), £241 [+1.1] | 17.9% (−6.8), £186 [+1.0] | 12.1% (−0.8), £191 [+0.2] | 9.3% (+0.9), £210 |
| Marylebone (P06, numbers only) | 56.3% (−1.0), £430 | 63.0% (−3.0), £486 [+0.9] | 22.8% (+2.7), £311 [+0.4] | 15.4% (+4.1), £330 [+0.3] | 11.6% (+5.9), £361 |

**Change vs yesterday:** every like-for-like cell moved by **0.0 to +1.8 points**, with no cell softening. Christmas–NYE picked up the most (Camden +1.7, NW8 +1.8). **The ranking is unchanged.**
- **Christmas–NYE:** Shepherd's Bush leads vs STLY (+3.6), with Barking next (+3.5).
- **January–March:** St John's Wood and Camden lead.
- **Weakest:** Mile End over Christmas–NYE (−17.9) and N1 in February (−7.6).
- **Canary Wharf** is −7.5 vs STLY on 18–24 Dec, with tonight at −9.3.

## 2. What moved overnight: user, engine or market?
**User edits (`get_user_logs`): 13 entries, all Reyhan, 17 Dec 16:36:48–16:41:22Z, from two different IP addresses on one login.**

| Time (Z) | Listing | Edit | Market on those nights (18 Dec pull) |
|---|---|---|---|
| 16:36:48 | **P12** (+Vrbo) | 17–23 Dec −5% min 2 | Mile End 18–24 Dec 43.9% (−8.3 vs STLY). **Handback: confirm or revert (Corentin)** |
| 16:37:10 | **P11** (+Vrbo) | **17–18 Dec −7% min 2** (was −5%) | Camden tonight 56.9% (−8.4), P50 264 |
| 16:37:40 | P20 | 18 Dec min 2 (no price change) | CW tonight 48.2% (−9.3) |
| 16:38:02 | P20 | 3–7 Jan −3% min 2 (was −5% on 5–7 Jan) | CW 3–7 Jan 17.8–26.5% (Δ STLY −1.3 to +8.8) |
| 16:38:16 | P04 | **20–23 Dec −7% min 2** (was −5%) | Barking 20–23 Dec 28.8–37.7% (Δ STLY −7.6 to +1.6) |
| 16:38:45 | Scott Ellis | 18–20 Dec −2% min 2 (was min 3 on 18 Dec) | NW8 55.5 / 63.7 / 58.3% (**Δ STLY +5.5 / +8.4 / +4.2**) |
| 16:39:10 | Scott Ellis | **31 Dec +20% min 3** | NW8 31 Dec 66.8% (+4.5) |
| 16:39:53 | 13 EW | **3 Jan +10% min 1** | 1-night gap between two bookings |
| 16:40:26 | 19 EW | 17–21 Dec −5% min 2 | N1 20 Dec 64.2% (+5.4) |
| 16:40:36 / 16:41:22 | 19 EW | 30 Dec +15%, then **+25% min 1** | 30 Dec is a 1-night gap |

**Price moves vs the 17 Dec section** (all from `prices.csv`):
- P11 23 / 24 / 25 Dec: 237 / 231 / 238 → **233 / 230 / 236**. P11 3 Jan 141 → 141.
- P04 20–23 Dec: 164 / 166 / 165 / 167 → **160 / 160 / 160 / 162** (user −7%).
- Scott Ellis 29 / 30 / 31 Dec: 687 / 649 / 773 → **699 / 675 / 768**.
  - On 31 Dec Reyhan's new DSO is +20%. Yesterday's `reason` showed +25% (from 16 Dec), so the engine part rose. The split is NOT CHECKED: no `reason` pull today.
- Scott Ellis 1 Jan 594 → **520 (−12%)**. No 17 Dec edit covers 1 Jan; the 16 Dec −2% DSO is unchanged. **Cause NOT CHECKED (engine).**
- P20 16 Jan 221 → **244**: engine, cause NOT CHECKED. P20 5 Jan: −5% DSO → −3%.
- **The market did not move by more than 1.8 points on any period**, so none of these moves is market-driven.

## 3. Existing units

### 3a. 13 / 19 Eagle Wharf: January filled (new since yesterday)
- **13 EW:** PriceLabs `upcoming_bookings` shows a **35-night stay, 4 Jan – 7 Feb, made 17 Dec, ADR £121**.
  - The N1 mixed 1–2 BR market for those nights averages **P25 £135 / P50 £170** (daily mean), and the PriceLabs notional price averaged £236.
  - **£121 = 0.71× the mixed P50 and 0.51× the PriceLabs notional price.** The policy 28+ night discount (−20%) would give about £189.
  - This is the PriceLabs-reported ADR. Whether it is net of fees, and which channel the stay came from, is **NOT CHECKED**.
- **19 EW:** now booked on 56 of 60 nights in `prices.csv` (open only 19–21 Dec and 30 Dec). Booking dates and ADR are NOT CHECKED (3593001 was not pulled).
- **Neither stay is in Smoobu `reservations.csv`** (Eagle Wharf is unmapped). This is why the run brief says "no booking made on 16–18 Dec": that statement covers Smoobu-mapped flats only.
- Result: yesterday's §3c (13 / 19 EW 3–16 Jan under the mixed P50) is **closed by bookings**.

### 3b. P11 Camden darts nights (policy darts override +5%, "do not re-raise", not followed)
- **User:** 17 Dec 16:37:10Z, 17–18 Dec **−7%** min 2. This is the **fifth change** from the policy +5%: +5 → −2 → −4 → −2 → −5 → **−7**. **Confirm or revert (Corentin).**
- **Sold?** **Tonight (18 Dec) is unsold:** `final_price` **181** vs Camden mixed P25 212 / **P50 264** / P75 322. That is **−£83 vs P50 and under P25**. Camden tonight is 56.9% occupied, Δ STLY −8.4.
- 19–22 Dec is booked (made 24 Sep, ADR £228).

| Night | Ours (17 Dec) | Mixed P25 / **P50** / P75 | Read |
|---|---|---|---|
| 23 Dec (Darts R2) | **233** (237) | 203 / **264** / 331 | −£31 vs P50 |
| 24–25 Dec | 230 / 236 (231 / 238) | 217–235 / **274 / 285** / 346–366 | −£44 / −£49 vs P50. Camden 25 Dec Δ STLY **−13.9** |
| 3 Jan (Darts final) | **141** (141) | 168 / **210** / 267 | **under P25 (−£27)**, −£69 vs P50 |

### 3c. Scott Ellis Gardens: 18–20 Dec, and 29 Dec – 2 Jan (open)
- **18–20 Dec (the Booking.com room-drop case):**
  - The market is **ahead of last year** on all three nights: NW8 55.5 / 63.7 / 58.3%, **Δ STLY +5.5 / +8.4 / +4.2**.
  - Our prices: **388*** / 422 / 380 vs mixed P50 377 / 397 / 379 (at or just above P50, under P75 485 / 497 / 504).
  - **On price, these nights should sell**, so a channel that hides them is losing a firm market. The Booking.com cause is NOT CHECKED here (channel agent).
- **29 Dec – 2 Jan (5 open nights):**
  - £3,270 (699 / 675 / **768** / 520 / 608; min 4 / 4 / 3 / 2 / 2) vs mixed P50 £2,208 / P75 £2,759. **Over P75 on 5 of 5. 31 Dec is exactly at P90 (768)**.
  - NW8 Δ STLY: −2.5 / −5.1 / +4.5 / **+11.7 / +9.0**.
  - The 31 Dec +20% is the user's edit.

### 3d. Other positions
- **P04 4–15 Jan:** **£1,505** (17 Dec: £1,517) vs mixed P25 £1,500 / **P50 £1,846** / P75 £2,333.
  - **Under P50 on 12 of 12 (−£341). Under P25 on 6 of 12** (17 Dec: 7 of 12).
  - Barking January occupancy is 8.0% (Δ STLY −0.8). The engine's OBA is doing this; the market is not.
- **P20 26 Dec:** 539, min 1, open. This is a 1-night gap between the 19–25 Dec and 27 Dec – 2 Jan stays.
  - Canary Wharf mixed P50 239 / P75 315 / **P90 410**: **over P90 by £129**.
  - CW 26 Dec is 43.4% occupied, Δ STLY **−9.8**. **Estimate: unlikely to sell at this price.**
- **P13 15 Jan** 168 vs P50 208 (−£40). **P11 15 Jan** 171 vs P50 196 (−£25). Both unchanged from yesterday (169 and 168 then).
- **P06 / P12:** numbers only (table above).

### 3e. How yesterday's forecasts scored (estimates made 17 Dec; hit = within ±£2)

| Night / ref | Forecast (17 Dec) | Actual 18 Dec | Hit? |
|---|---|---|---|
| 16 Jan P11 | ≈ 172 | 172 | **yes** |
| 16 Jan P04 | ≈ 135 | 134 | **yes** |
| 16 Jan P13 3064856 / 3090701 | ≈ 169 / 168 | 169 / 169 | **yes / yes** |
| 16 Jan P12 | ≈ 211 | 211 | **yes** |
| 16 Jan P20 | ≈ 221 | 244 | no (+£23; engine, cause NOT CHECKED) |
| 16 Jan 13 EW / 19 EW | ≈ 174 / 173 | booked (notional 245 / 240) | not scoreable |
| 1 Jan Scott Ellis | ≈ 585 | **520** | no (−£65) |
| 1 Jan 19 EW | ≈ 241 | booked | not scoreable |

**Scores:**
- **16 Jan: 5 of 6 scoreable** (yesterday's 15 Jan check: 0 of 7).
- **1 Jan: 0 of 1.**
- **The "≈ 30-day OBA edge" inference held.** P11, P04 and 3064856 stepped ×0.944 on 16 Jan exactly as predicted. This is still inference: PriceLabs' band table was not read.

**New forecasts (estimates), 17 Jan crossing the same edge tomorrow:**
- P11 157 → ≈ 148 (P50 187).
- P04 138 → ≈ 130 (P25 124 / P50 157).
- P13 3064856 173 → ≈ 163; 3090701 164 → ≈ 164 (P50 194).
- P12 211 → ≈ 211. P20 202 → ≈ 202 (P50 186).

## 4. Demand calendar, next 90 days (18 Dec – 17 Mar)
**Checked today, 18 Dec 2026, about 06:55–07:05Z.**
- Method: WebSearch restricted to official domains. These are search-result summaries of the listed pages, not page reads: WebFetch of `www.pdc.tv` failed (host not in the session's allowed network domains).
- **No source states an attendance figure.**
- VENUES map (`seeker-estates/build/properties.py`):
  - O2 → P01, P09, P07, P04
  - ExCeL → P01, P04, P07, P15
  - Alexandra Palace → P08, P11
  - Twickenham → P18, P10, P13, P16
  - Emirates → P08
  - Regent's Park → P05, P06, P14, P17
  - Hyde Park → P03, P16, P06
- **Proximity mappings (mine, not in VENUES):** P20 → O2 / ExCeL; 13 / 19 EW → Emirates. Only open, managed properties are listed below.

| Dates (verified 18 Dec) | Event, venue | Source | Open properties | Expected effect (mkt occ event vs fortnight; Δ STLY) | Ours vs fortnight £ | PriceLabs prices it? |
|---|---|---|---|---|---|---|
| **Tonight 18 Dec** | Darts R1 (Ally Pally); Horse Show (ExCeL); Kasabian (O2: **18 vs 19 Dec conflict across O2 pages, UNVERIFIED**) | [PDC session times](https://www.pdc.tv/wcfaq/session-times), [Horse Show](https://londonhorseshow.com/), [Kasabian](https://www.theo2.co.uk/events/detail/kasabian-2026) | P11; P20 | Camden 18–23 Dec **54.4% vs 44.8%: compression**; CW 18–21 Dec 48.1 vs 41.8 (but Δ STLY −9.3 tonight) | **P11 181* vs 236.9; P20 245* vs 292.1** | **no (−£55.9 / −£47.1)** |
| 19 Dec | Darts R1 last day; Horse Show | as above | 19 EW (no mapped event); Scott Ellis (none) | – | – | – |
| **Sun 20 Dec** | **Arsenal v Man Utd 16:30, Emirates**; **Amr Diab, O2** (doors 18:00); Darts R2; Horse Show | [Arsenal how to watch](https://www.arsenal.com/news/how-to-watch-arsenal-v-manchester-united-live-on-tv-aDWpa2F7xhkR), [rearrangement](https://www.arsenal.com/news/four-premier-league-games-in-december-rearranged-aEZa13B0GnMw), [Amr Diab](https://www.theo2.co.uk/events/detail/amr-diab) | 13 EW, 19 EW; P04 | **N1 64.2% vs 56.1%: compression** (Δ STLY +5.4); Barking 20–21 Dec 35.3 vs 37.2: normal | **13 EW 200 vs 212.7; 19 EW 217 vs 239.2** | **no (−£12.7 / −£22.2)** |
| 20–23 Dec | Darts R2 (to Wed 23); Horse Show to Mon 21 | [Ally Pally schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [FEI schedule](https://londonhorseshow.com/wp-content/uploads/London-Excel-GBR-16_12_2026-21_12_2026-CSI5_-W-Jumping-Schedule-2026_CI_0034-V2.pdf) | P04 20–23; P11 23 | Barking normal; Camden compression (above) | **P04 160 / 160 / 160 / 162 vs 168.0** (one block); **P11 23 Dec 233 vs 239.8** | **no (−£30.0 over 4 n; −£6.8)** |
| 24–25 Dec | Christmas; Disney On Ice, O2 (24 Dec – 3 Jan) | [Disney On Ice](https://www.theo2.co.uk/events/detail/disney-on-ice-presents-discover-the-magic) | P11; 13 EW | **Soft vs last year:** Camden Δ STLY −2.7 / **−13.9** | P11 230 / 236 vs 239.8; 13 EW 223 / 224 vs 205.8 | P11 no (−£9.8 / −£3.8); 13 EW yes |
| 26 Dec | Boxing Day; Disney On Ice | as above | P20; 13 EW | CW Δ STLY −9.8 (soft) | **P20 539 vs 296.1** (over P90); 13 EW 237 vs 230.1 | yes (P20 over-priced, §3d) |
| 27–30 Dec | Darts R3–R4 | PDC / Ally Pally (above) | 13 EW 27–28; Scott Ellis 29–30; 19 EW 30 | compression (NW8 / N1 66–72%) | 13 EW 272 / 296 vs 230.1; Scott Ellis 699 / 675 vs 443.3; 19 EW 326 vs 253.0 | yes |
| **Thu 31 Dec** | **NYE fireworks**, entry 20:00–22:30, Ticketmaster only | [london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026?ac-223373=223401) | Scott Ellis (only open unit) | **NW8 66.8% vs 49.6%; P50 475 vs 384: compression.** Camden 65.6 vs 44.3 | **Scott Ellis 768 vs 495.4** (= P90) | **yes (+£272.6)** |
| 1–2 Jan | Darts QF (Fri 1) / SF (Sat 2, 19:30); **Arsenal v Ipswich Sat 2 Jan 15:00** | PDC / Ally Pally; [Arsenal PL fixtures](https://www.arsenal.com/news/arsenals-202627-premier-league-fixture-list-aONqx5R7tK9m) | Scott Ellis | NW8 Δ STLY +11.7 / +9.0 | 520 / 608 vs 490.4 | yes |
| **Sun 3 Jan** | **Darts final 20:00**; Disney On Ice last day | PDC / Ally Pally | P11; 13 EW (1-night gap, no mapped event); P20 | Camden 27.3 vs 23.0: mild | **P11 141 vs 150.3**; P20 233 vs 227.7 | **P11 no (−£9.3)**; P20 yes |
| Tue 5 Jan | Arsenal v Brentford 19:15 (moved from 6 Jan) | [Jan fixtures](https://www.arsenal.com/news/premier-league-matches-in-january-confirmed-aeXLo3r79Ycr), [residents notice](https://help.arsenal.com/support/solutions/articles/101000594163-fixture-and-event-timings-for-local-residents) | none open (EW booked) | – | – | – |
| 12–14 Jan | EAG Expo, ExCeL | [ExCeL EAG](https://www.excel.london/whats-on/eag-expo-2026) | P04 | Barking 8.2 vs 7.1: normal | 126 / 127 / 131 vs 130.2 | 12–13 no (−£4.2 / −£3.2); 14 yes |
| 23–24 Jan | MegaCon, ExCeL; Arsenal v Newcastle Sat 23, 17:30 | [MegaCon](https://www.excel.london/visitor/whats-on/megacon-live), Jan fixtures (above) | P20, P04 | CW 13.8 vs 13.7: normal | P20 232 / 209 vs 219.1; P04 144 / 138 vs 137.9 | P20 24 no (−£10.1); P04 yes |
| 27 Jan | Arsenal v Sabah (UCL) 20:00 | [hospitality](https://hospitality.arsenal.com/upcoming-events) | none open | – | – | – |
| **8–12 Feb** | **Cisco Live, ExCeL** | [ExCeL what's on](https://www.excel.london/whats-on) | P20, P04 | **CW 9.1 vs 9.2: no compression yet**; Barking 8.2 vs 5.4 | **P20 239 / 220 / 222 / 222 / 241 vs 232.9; P04 153 / 151 / 150 / 148 / 160 vs 155.5** | **P20 no on 3 of 5 (−£34.7; 17 Dec −£40.4); P04 no on 4 of 5 (−£20.0; 17 Dec −£21.8)** |
| **Sun 14 Feb** | **England v France 15:10, Allianz Stadium Twickenham** (Valentine's) | [Six Nations](https://www.sixnationsrugby.com/en/news/1270391/england-guinness-six-nations-2027-fixtures-dates-kick-off-times-and-venues), [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027) | P13 | SB 14.2 vs 11.0: mild | **P13 185 vs 197.9** | **no (−£12.9)** |
| 15–19 Feb | February half term (borough term dates) | [LBBD](https://www.lbbd.gov.uk/schools-and-learning/schools-borough/school-term-dates-and-planned-closures), [Camden](https://www.camden.gov.uk/term-dates), [Westminster](https://www.westminster.gov.uk/media/document/bi-borough-determined-term-and-holiday-dates-2026-27), [Tower Hamlets](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx) | P05, P11, P13, P20, P04 | mild: SJW 19.2 vs 17.6; Camden 19.1 vs 17.7 | Mon 15 Feb under the fortnight on all 5 (P05 −£11.8, P11 −£19.0, P13 −£14.1, P20 −£18.8, P04 −£22.1); 16–19 Feb mostly over (P05 under on 16–17) | partly (16–19 yes on 4 of 5) |
| Sat 20 Feb | England v Italy 16:40, Twickenham; Arsenal v Fulham 15:00 | [Six Nations fixture](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-italy-20022027-1640/build-up) | P13 | SB 12.6 vs 10.5: mild | 223* vs 210.6 | yes |
| 24–28 Feb | ExCeL: NoVacancy 24–25; Motorsport Expo / Motor Show / Car Culture 26–28; 100% Optical 27 Feb – 1 Mar | [ExCeL what's on](https://www.excel.london/whats-on), [motor shows](https://www.excel.london/visitor/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027), [100% Optical](https://www.excel.london/whats-on/100-optical-2027) | P20, P04 | normal (CW 5–8%) | P20 250 / 249 / 254 / 256 / 231*; P04 171 / 180 / 185 / 188 / 174* | P20 no on 25, 28 (−£19.4); P04 no on 24, 25, 28 (−£25.5) |
| 3–7 Mar | ExCeL: Event Production Show and Confex 3–4, **PA Show 3–5** (resolves yesterday's 3–4 vs 3–5 conflict: two different shows), Childcare Expo 5–6, Baby Show 5–7 | [EPS](https://www.excel.london/visitor/whats-on/event-production-show), ExCeL what's on | P20, P04 | normal (CW 4–9%) | P20 under on 5 of 5 (−£46.5); P04 under on 3 of 5 (−£7.2)* | no |
| 10–11 Mar | Tech Show London group, ExCeL | ExCeL what's on | P20, P04 | normal | P20 10 Mar −£17.5*; P04 −£2.3* | 10 no, 11 yes |
| **12–14 Mar** | **C2C: Country to Country, O2** (doors 16:15 / 16:15 / 15:45); **England v Scotland Sat 13 Mar 16:40, Twickenham**; Photography & Video Show 13–16 (ExCeL) | [C2C at O2](https://www.theo2.co.uk/events/detail/c2c-country-to-country-2027), [Eng v Scotland](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-scotland-13032027-1640/build-up) | P20, P04; P13 | **CW 14.8% vs 6.4%: compression**; SB 13 Mar 11.5 vs 8.5 | P20 298 / 299 / 298* vs 256.1; P04 190 / 191 / 188* vs 183.8; P13 13 Mar 240* vs 234.6 | **yes** (P13 14 Mar no, −£4.6) |
| 16–17 Mar | London Book Fair 16–18, Cleaning Show 16–18 (ExCeL) | [London Book Fair](https://www.excel.london/news/london-book-fair-set-for-new-chapter-at-excel) | P20, P04 | normal (CW 5.9%) | P20 247 / 256* vs 271.1; P04 180 / 179* vs 186.1 | no (−£39.2 / −£13.2) |

**Changes vs 17 Dec:**
- Kasabian now shows an 18 vs 19 Dec conflict across O2 pages (UNVERIFIED).
- EPS / PA Show conflict resolved: two shows (3–4 and 3–5 Mar).
- Newly verified: C2C (12–14 Mar), half-term dates, Arsenal 6 Feb / 20 Feb / 3 Mar, and ExCeL 5–17 Mar.
- Not re-checked today: Greg Davies (17 Dec, past) and London Art Fair (no open property affected now that EW is booked). The Chinese New Year parade date is UNVERIFIED and not used.

## 5. Missed compression (verified events; open nights only)

**Headline: the same block structure as the run up to 17 Dec (P11 darts 23–25 Dec, 3 Jan):**

| Ref | Night | Event | Ours 18 Dec (17 Dec) | Fortnight (17 Dec) | Gap £ (17 Dec) |
|---|---|---|---|---|---|
| P11 | 23 Dec | Darts R2 | 233 (237) | 239.8 (241.0) | **6.8** (4.0) |
| P11 | 24 Dec | "Darts" block (no play) | 230 (231) | 239.8 (241.0) | 9.8 (10.0) |
| P11 | 25 Dec | "Darts" block (no play) | 236 (238) | 239.8 (241.0) | 3.8 (3.0) |
| P11 | 3 Jan | Darts final | 141 (141) | 150.3 (151.4) | **9.3** (10.4) |
| | | **Total** | | | **4 nights / £29.7** (17 Dec 4 / £27.4) |
| | | Nights with play (23 Dec, 3 Jan) | | | **2 / £16.1** (17 Dec 2 / £14.4) |

**Change: +£2.3.** P11 prices fell £1–4 (Reyhan's −7% covers only 17–18 Dec, so this is engine drift), and the fortnight fell about £1.

**Other verified major-event misses (venue-mapped or by proximity; not in the headline):**
- **Tonight, 18 Dec:**
  - P11 181* vs 236.9 = **£55.9**: Darts R1, unsold, under P25.
  - P20 245* vs 292.1 = **£47.1**: Horse Show / O2. The CW market is 9.3 points behind STLY tonight, so the weak market explains part of this.
- **20 Dec, Arsenal v Man Utd:** 13 EW £12.7, 19 EW £22.2 (17 Dec: £15.3 / £18.3). The 19 EW gap includes Reyhan's new −5% on 17–21 Dec.
- **20–23 Dec, Horse Show / Amr Diab / Darts R2:** P04 4 nights, **£30.0** (Reyhan −7%).
- **8–12 Feb, Cisco Live:** P20 3 nights **£34.7**; P04 4 nights **£20.0**. The CW market shows no compression yet (9.1% vs 9.2%), so this may be correct pricing until bookings arrive.
- **14 Feb, England v France:** P13 **£12.9** (17 Dec: £12.8).
- **Sum of the above with the headline: £265.2 over 20 nights**, of which £103.0 is tonight.

**Not counted** (minor trade shows with no market compression, or a holiday rather than a venue event):
- EAG 12–13 Jan: P04 £7.4. MegaCon 24 Jan: P20 £10.1.
- 15 Feb (half-term Monday): £85.8 across 5 units.
- ExCeL 24–28 Feb: P20 £19.4, P04 £25.5*. ExCeL 3–7 Mar: P20 £46.5, P04 £7.2*. 10 Mar: P20 £17.5, P04 £2.3*. 16–17 Mar: P20 £39.2, P04 £13.2*.
- 13 EW 3 Jan: 208 vs 225.7 (£17.7). This is a 1-night gap with no mapped event, and Reyhan set +10% min 1.

**Priced above the market:**
- Scott Ellis 29 Dec – 2 Jan: over P75 on 5 of 5; 31 Dec at P90.
- P20 26 Dec: £129 over P90, min 1.
- P20 12–14 Mar: +£42 over the fortnight (C2C, where the market does compress).

Data gaps:
1. **No stored market history:** this is a new container, so earlier `market.csv` / `prices.csv` snapshots (17 Dec and older) are absent. Day-over-day comparisons use the committed 17 Dec section. `market.csv` was created fresh today (9 rows).
2. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived list prices). The daily percentiles mix bedroom bands; only `summary_table` is matched. `market_adr_30` is a booked-P50 proxy. No Market Dashboard or Competitor Listings were pulled. Not pulled: P01, P03, 19 EW 3593001, 3090701, P14, P02/P07–P10. P15–P19 are not in PriceLabs.
3. **Causes NOT CHECKED:** no `reason` pulls today. Unexplained: Scott Ellis 1 Jan −12% (594 → 520), P20 16 Jan +£23, and the Scott Ellis 31 Dec engine vs DSO split. The ≈ 30-day OBA edge is still inference (band table not read).
4. **Eagle Wharf bookings:** the 13 EW 4 Jan – 7 Feb stay (made 17 Dec, ADR £121) comes from PriceLabs only. It is not in Smoobu `reservations.csv`, and its channel, fees and net value are NOT CHECKED. 19 EW booking dates and ADR are NOT CHECKED.
5. **Events:** these are domain-restricted search summaries, not page reads (WebFetch to `www.pdc.tv` was refused: the host is not in the allowed network domains). Kasabian 18 vs 19 Dec conflict: UNVERIFIED. Chinese New Year parade: UNVERIFIED and not used. No source gives attendance.
6. **Scott Ellis 18–20 Dec Booking.com room drop:** market context only here. The cause is NOT CHECKED (Booking.com bot check; channel agent).
7. **Forecasts** for 17 Jan are estimates. Yesterday's method scored 5 of 6 on 16 Jan and 0 of 1 on 1 Jan.
8. **Fortnight method re-implemented** (`ev.py`). It matches yesterday's P11 fortnights to about £1 but is not byte-identical to `analyse17.py`.
9. **Confirm-or-revert items (to Corentin), not market findings:**
   - P11 17–18 Dec −7% (fifth change from the policy +5% darts override).
   - P12 17–23 Dec −5% (P12 is a handback since 13 Dec).
   - P04 20–23 Dec −7%.
   - 19 EW 17–21 Dec −5%.
