# Market & demand calendar: run D = 2026-11-29 (window 30 Nov 2026 – 26 Feb 2027)

## Sources and method
- **Policy read first** (`data/policy.json`). Not raised: P02/P03/P06/P07 intentional blocks (P06 numbers only); P14 numbers only; P13 = one flat (3064856 + 3090701); 15%/20% stay discounts; Visibility Booster; +15% Booking.com markup and derived rate plans; P04 never under 3 nights; P12 last night 13 Dec; P01 handback 20 Dec / gap block 30 Nov – 17 Dec; P09 gone; P11 darts override (24 Oct).
- **PriceLabs calls today (read-only, strictly one per message):**
  - `get_neighbourhood_data` (detail, future prices + occupancy), 07:19–07:22Z, in order: 3588993, P13 3064856, P04 3562176, P11 3064196, P05 3166592, P20 3547481, P06 3288517, P12 2699998, P01 3320302. Each was checked (listing_id match, 540 stay dates, `all_operations_ok=true`, source NL) and saved to `scratchpad/m29/neigh_<id>.json`.
  - `get_user_logs` (listing, 27–29 Nov): 16 entries, all Reyhan (see below).
  - `get_listing_date_overrides`: P13 3064856 (29 Nov – 28 Feb).
- **`market.csv`:** `data/snapshots/2026-11-29/market.csv` did not exist. Under `.market.csv.lock` I copied it forward from 28 Nov (97 lines; md5 of the first 97 lines matches the 28 Nov file, `31cfefb1…`). I then appended 9 rows sourced "pulled 2026-11-29 07:19-07:22Z", so the file now has 106 lines (`scratchpad/m29/wmarket29.py`).
- **Prices:** `prices.csv` 29 Nov, column `pricelabs_price`, covers **30 Nov – 28 Jan**. Tonight (29 Nov) is not in the file. "yday" means the 28 Nov `prices.csv`. Feb prices are the neighbourhood `final_price`. Overnight causes come from the raw `uncustomized_price` (engine) vs `price` (after customizations), 28 vs 29 Nov raw.
- **Occ Δ** = daily `market_occupancy` − `market_occupancy_stly`, in points. Daily P25–P90 mix bedrooms.
  - "est. matched" = mixed P50 × (summary bedroom P50 ÷ mean mixed daily P50, next 30 days). Factors: P04 1.09, P13 0.91, P11 1.09, P05 1.19, P20 1.12, P12 0.94, P06 0.98, 3588993 1.00.
  - **These are estimates.**
- **Fortnight method unchanged:** `scratchpad/m29/analyse29.py` is `m28/analyse28.py` with only the cut-off moved to 30 Nov (the first date in `prices.csv`). Outputs: `m29/out29.txt`, `cmp29.txt`, `win29.txt`, `items29.txt`.

## 1. Submarket table
Prices are P25 / P50 / P75 / P90 (n), from the `market.csv` 29 Nov rows (PriceLabs Nearby Listings `summary_table`, bedroom-matched).
- Mkt occ 30/60: `market.csv` `market_occ_30/60` (= `pl_kpis.csv` 29 Nov `market_occupancy_next_30/60`).
- Our occ: `pl_kpis.csv` `occupancy_next_30/60`, with 28 Nov in brackets.

| Area | Ref | BR | Mkt occ 30/60 | P25 / **P50 / P75** / P90 £ (n) | P50 28 Nov | Our occ 30/60 |
|---|---|---|---|---|---|---|
| Camden | P11 | 2 | 49 / 35% | 232 / **293 / 329** / 391 (172) | 292 | **43 / 68%** (53 / 73) |
| Shepherd's Bush | P13 | 2 | 46 / 32% | 183 / **215 / 268** / 352 (114) | 215 | 57 / 37% (63 / 43) |
| St John's Wood (4 BR) | P05 | 4 | 50 / 37% | 456 / **573 / 685** / 1,147 (93) | 580 | 73 / 45% (70 / 47) |
| St John's Wood NW8 (3 BR) | 3588993 Scott Ellis Gardens (unmapped) | 3 | 44 / 31% | 312 / **377 / 475** / 644 (149) | 378 | 60 / 38% (60 / 42) |
| Barking | P04 | 2 | 24 / 17% | 140 / **175 / 210** / 247 (90) | 174 | 37 / 28% (37 / 32) |
| Canary Wharf | P20 | 2 | 39 / 28% | 214 / **252 / 317** / 425 (147) | 253 | 80 / 48% (80 / 50) |
| Canary Wharf (handback 20 Dec) | P01 | 2 | 38 / 27% | 217 / **260 / 333** / 440 (143) | 261 | 100 / 100%* |
| Mile End (last night 13 Dec) | P12 | 2 | 43 / 31% | 166 / **204 / 235** / 290 (116) | 206 | 63 / 82% (63 / 82) |
| Marylebone (intentional block; numbers only) | P06 | 2 | 50 / 37% | 320 / **414 / 530** / 665 (217) | 414 | 87 / 93% (73 / 87) |
| Primrose Hill (numbers only) | P14 | 1 | 46 / 31% (`pl_kpis` only) | no row | – | 0 / 0% |
| Greenwich (gone) / Islington, Hanger Lane (handed back) / Woolwich, Ladbroke Grove, Bayswater (intentional blocks) | P09 / P08, P10 / P07, P02, P03 | – | `pl_kpis` only: 42/29 · 53/39, 32/23 · 27/19, 50/35, 53/40% | no row | – | 100%* |

\* Inflated by handback or blocks. There is no `market.csv` or `pl_kpis` row for Bow/Devons Rd (P15), Little Venice (P16), P17, Fulham (P18) or Kings Langley (P19).
- **The market is flat again.** P50 moved by −£7 (P05) to +£1 (P11). Market occ 30 moved by 0 to +1 point.
- **Our side:**
  - P11 occ 30 fell 53 → 43% and occ 60 73 → 68%. The Camden January block came off (below), so there is more inventory.
  - P06 occ 30 rose 73 → 87%: PriceLabs now registers the 8–12 Dec Airbnb stay.
  - P13 occ 30 fell 63 → 57% (the 7–10 Dec cancellation).

## 2. Items in the brief

### Edits since 27 Nov (`get_user_logs`, 27–29 Nov)
| When (UTC) | Listing | Override |
|---|---|---|
| 27 Nov 14:56–15:02 | P12, P05, P06, P04 | Already reported yesterday (P12 −2% 30 Nov – 10 Dec; P05 −10% / −10% Jan / −8% Feb; P06 −2% 3–13 Dec; P04 −5% 6–26 Dec) |
| **28 Nov 08:55:03** | **P13 3064856, copied to 3090701 and Vrbo 12037152** | **13–21 Dec: min 3, no price** (confirmed in the 3064856 overrides, `updated_at` 28 Nov 08:55:03) |
| **28 Nov 20:46–20:47** | **3588993 Scott Ellis** | 13–16 Dec min 2; 26 Dec min 3; 27 Dec min 3; **28 Dec +5% min 2** |

- **No log entry undoes any 27 Nov discount.** Reyhan's 27 Nov PriceLabs discounts look live. P05 30 Nov – 2 Dec sits at 421 / 425 / 428 (it did not check in today, and no stay arrives 29 Nov in `reservations.csv`). They stay with Corentin as "confirm or revert".
- **No log entry explains the overnight price moves on P13, P12, P11, P04, P06 or P05.** See each item: most are engine moves (`uncustomized_price` moved).
- **P12's proposed −7% / −10% was not applied.**

### P13 Shepherd's Bush: 7–9 Dec reopened after the Booking.com cancellation, and the overnight move
**Cancelled stay:** Booking.com 7–10 Dec, 3 n, £485.20 room = **£161.73/n**, made 7 Nov (`reservations.csv` 29 Nov, cancelled).

**Both twins reopened:**
- 3064856: 7–9 Dec `available=True`, min 2, no booking status. Yesterday it showed Booked.
- 3090701: 7–9 Dec `available=True`, min 2. Yesterday it showed Blocked.
- Both raw files were refreshed at 06:52:28Z.

| 7–9 Dec (3 n) | £ | vs our 3064856 |
|---|---|---|
| **3064856 today** 193 / 188 / 189 | **570** (£190/n) | – |
| 3064856 on 28 Nov (then booked) 217 / 215 / 209 | 641 | −71 overnight |
| **Twin 3090701 today** 176 / 172 / 172 | **520** (£173/n) | twin gap £50 (8.8%) |
| 2 BR summary P25 / **P50** / P75 × 3 (`market.csv` 29 Nov) | 549 / **645** / 804 | −75 vs P50 |
| Mixed P25 / P50 / P75 (neighbourhood 29 Nov) | 544 / 634 / 814 | −64 vs P50 |
| est. matched (×0.91) | ≈ 577 | −7 |
| Market occ / Δ | 44.0 / 37.1 / 31.8%; **+4.7 / +0.4 / +2.2** | – |

**Does the market support the cut?**
- **Not as a market signal.** Shepherd's Bush is not softening on 7–9 Dec: Δ is positive, and the 2 BR median is unchanged at £215. Before the cut, our 7–9 Dec prices were level with the mixed median (641 vs 634).
- **But today's level still sits inside the market band.** It is at the bedroom-matched estimate (−£7) and above what the cancelled stay paid (£190 vs £161.73/n).
- **The twin at £173/n is under the 2 BR P25 (£183)** and under the mixed P25 on all 3 nights. The twin is the one priced below the market.

**What the "~−10% on 29 nights" is (3064856 `prices.csv` 28 vs 29 Nov):**
- It is **not 29 cuts.** **14 nights fell 8–12%** (30 Nov – 13 Dec) and **15 nights rose 10–17%** (15–29 Dec, e.g. 15 Dec 200 → 225, 19 Dec 230 → 261, 29 Dec 248 → 290).
- **Only 5 of the cut nights are open:** 1, 7, 8, 9 and 13 Dec. The other 9 are booked or blocked, so the cut has no revenue effect there. 7 open nights rose (15–21 Dec).
- **The cut is the engine.** `uncustomized_price` fell 17–25% on 30 Nov – 13 Dec (e.g. 7 Dec 239 → 198, 1 Dec 211 → 165), while the overrides there are unchanged (7–9 Dec −7% min 2 since 5 Nov; 10–12 Dec −2%). On the twin, every night 1–13 Dec fell too (e.g. 7 Dec 209 → 176).
- **The 15–29 Dec rise has a flat `uncustomized_price`**, so it comes from the customization layer. The only logged edit is the 13–21 Dec min 3 (no price) override, which does not reach 22–29 Dec. **Cause NOT CONFIRMED.**

**Other P13 dates:**
- **1 Dec (policy item):** the override on 3064856 is **+25%**, min 1 (`updated_at` 18 Nov), **not the +50% in `intentional_overrides`**. Price 206 vs mixed P50 213, Δ −3.7. This is already in a-reyhan-2011 as "confirm or revert". Not a new proposal.
- **13–21 Dec (9 open) on 3064856: £2,112** (yday £1,941, +£171).
  - vs market: mixed P50 £2,064 (+£48), est. matched ≈ £1,878 (+£234). Δ +5.8 / +2.5 / −5.9 / +2.1 / +6.0 / **+10.2 / +10.5 / +10.0 / +15.2**.
  - **The market supports the rise**: compression builds from 18 Dec.
- **Twin 3090701 13–21 Dec: £1,842** (yday £1,804), £222 under the mixed P50 (9 of 9 under).
  - **The twin gap widened to £270 (12.8%)** from £137 yesterday, because 3064856 went up more.
  - Policy asks for a narrower gap, done by lifting 3090701. The 28 Nov copy-from-parent onto 3090701 13–21 Dec (min 3, no price) probably replaced the earlier +5% on 16–18 Dec (NOT CONFIRMED: 3090701 overrides not pulled).
- **3–23 Jan (21 open): £3,339**, £92 under the mixed P25 (£3,431) and £816 under the P50 (£4,155). Twin £3,477. Occ 14.4%, Δ +4.2.

### P12 Mile End: last week before the 13 Dec handback, after the ~−8% overnight
**Cause: engine.** There is no edit after the 27 Nov −2%. `uncustomized_price` fell on every open night, e.g. 1 Dec 184 → 161, 7 Dec 220 → 206, 13 Dec 229 → 216. Refresh 06:38:47Z. Min stay 11–13 Dec is still 3; 14 Dec is Blocked (handback).

| Nights | Ours today (yday) | Mixed P25 / **P50** / P75 | est. matched (×0.94) | 2 BR summary P50 / P75 × n | Occ / Δ |
|---|---|---|---|---|---|
| 30 Nov – 3 Dec (4) | 249 / 234 / 245 / 249 = **£977** (£1,063) | 664 / **818** / 1,025 | ≈ 769 | 816 / 940 | 47–55%; **−8.5 / −9.8 / −10.4 / −9.8** |
| 7–10 Dec (4) | 240 / 243 / 246 / 247 = **£976** (£1,057) | 674 / **835** / 1,051 | ≈ 785 | 816 / 940 | 37–45%; −7.4 / −1.5 / +5.9 / −2.1 |
| 11–13 Dec (3, min 3) | 271 / 270 / 244 = **£785** (£828) | 535 / **661** / 825 | ≈ 621 | 612 / 705 | 33–44%; +5.5 / −0.1 / −1.6 |
| **7–13 Dec (7)** | **£1,761 (£252/n)** (£1,885) | 1,209 / **1,496** / 1,876 | ≈ 1,406 | **1,428 / 1,645** | 39.9%; Δ avg −0.2 |
| **All 11 open** | **£2,738** (£2,948) | 1,873 / **2,314** / 2,901 | ≈ 2,175 | 2,244 / 2,585 | 43.8%; Δ avg −3.6 |

**Read: the cut moves P12 toward the market, but it is still above it.**
- **7–13 Dec at £252/n** is 1.24× the 2 BR median (£204) and 1.07× the 2 BR P75 (£235). The market there is flat (Δ avg −0.2) at 33–45% booked.
- **30 Nov – 3 Dec** is now under the mixed P75 (−£48) but still 1.04× the 2 BR P75. The market is 8–10 points under STLY.
- **Pricing at the 2 BR median would give £1,428 for 7–13 Dec, £333 under today's ask.** At the P75 it would be £1,645 (−£116).
- PriceLabs has already taken £210 off the 11 open nights overnight. The market does not support today's level without event demand: there is no verified major event in Mile End's catchment on these nights.
- **Orphan risk unchanged:** 11–13 Dec at min 3 next to the blocked 14 Dec. Only an 11 Dec check-in for exactly 3 nights fills 11–13. A stay ending 12 or 13 Dec leaves 2 or 1 unsellable nights.

### P11 Camden: 29–31 Dec cut −13% to −22% vs NYE demand
**These nights are booked.**
- 26 Dec – 2 Jan is all `Booked` (26 Dec check-in at min 4; 29–31 Dec status Booked).
- The cut 446 / 447 / 448 → 389 / 350 / 350 is the engine: `uncustomized_price` 456 → 384 / 355 / 355.
- It only changes the displayed price on sold nights. **No revenue effect and no open NYE inventory at Camden.**
- Market for reference: mixed P50 £1,040 for the 3 nights (ours now £1,089), Δ +3.8 / +3.0 / −2.7, occ 51.8%. 19 Dec −10% (330 → 297) is also a booked night.

**Other Camden items (refresh 07:07:49Z; no edit logged):**

| Nights | Ours (yday) | Mixed P50 / P75; est. matched (×1.09) | Occ Δ (occ) | Read |
|---|---|---|---|---|
| **4–8 Dec new Booking.com stay** (4 n, £841.99, made 28 Nov) | PL list 292 / 298 / 243 / 245 = £1,078 → paid **0.781× PL list**, £210.50/n | 1,092 / 1,338; 2 BR P25 × 4 = 928 | +0.1 / −2.9 / +2.6 / +4.0 (53–80%) | Sold at 0.91× the 2 BR P25. Paid-vs-Smoobu layers and the +15% markup: channel section |
| 8 Dec (1 n, min 1) | 292 (297) | 253 / 303 | +3.8 | **Still an orphan**: the new stay checks out 8 Dec and a Booking.com stay checks in 9 Dec. The 4–8 Dec rebooking does not close t-p11-8dec-orphan; the night stays open at min 1, under the mixed P75 |
| 14–17 Dec darts (min 2) | 197 / 216 / 222 / 232 = **£867** (£886) | 973 / 1,202; ≈ 1,061 | **−5.8 / −7.9 / −6.8 / −6.9** (23–29%) | **£333 under the 21 Oct policy level (above £300/n = £1,200)**; £106 under the P50; soft market |
| 23–25 Dec | 273 / 252 / 258 = £783 (£794) | 871 / 1,213 | −3.1 / −6.7 / **−13.5** | Under the P50; soft |
| **3–28 Jan (26 n) — NEW: block removed** | **£4,418** (£170/n) | P25 4,225 / **P50 5,238** / P75 6,657; ≈ 5,709 | +3.3 avg (16.8%) | **The 5 Jan – 2029 block is gone**: 5–28 Jan is `available=True`, min 3 (yesterday Blocked). 3–4 Jan is now bookable too. **All 26 nights are under the mixed P50 (−£820).** 5–27 Jan fell from £4,756 (as blocked) to £3,923 on opening |

- t-p11-block2029-2311: the block is off in PriceLabs and Smoobu (`smoobu_price` = PL, `available=True`). Who removed it: NOT CHECKED (no PriceLabs log; it is a PMS block).

### P04 Barking: 13–26 Dec (refresh 06:38:51Z)
| Block | Ours today (yday) | Mixed P25 / P50 / P75; est. matched (×1.09) | Occ Δ | Read |
|---|---|---|---|---|
| 6–9 Dec (4 n, min 3) | 151 / 151 / 153 / 150 = **£605** (£653) | 488 / **608** / 801; ≈ 663 | −5.5 / −0.3 / +2.2 / −6.3 | At the P50 (−£3); soft |
| 13 Dec (RnB Winter Ball, O2) | **158** (141) | 125 / 153 / 198 | +3.4 | Now above the P50 (+£5) and the fortnight (152.3) |
| 14–26 Dec (13 n) | **£1,897** (£1,873) | 1,718 / **2,109** / 2,708; ≈ 2,299 | −3.4 … **+10.4** (avg +3.9) | **£212 under the P50 on all 13 nights**; ≈ £402 under est. matched |
| Horse Show 17–21 Dec | 140 / 144 / 150 / 146 / 145 = **£725** (£723) | 658 / **791** / 1,038; ≈ 862 | +3.5 / +4.5 / +7.4 / +6.7 / +3.2 | **£66 under the P50** |
| 23–26 Dec (min 3) | 150 / 151 / 150 / 150 = **£601** (£598) | 550 / **690** / 863; ≈ 752 | +6.5 / +7.4 / **+10.4** / +2.8 | **£89 under the P50** |

- **Overnight cause:**
  - 3–12 Dec fell 6–8%, all in the engine (`uncustomized` e.g. 6 Dec 195 → 187).
  - 13–14 Dec rose (`uncustomized` 162 → 201, 149 → 184). No edit logged.
  - The −5% 6–26 Dec (27 Nov) is still live.
- **Read:** Barking compresses into Christmas (Δ to +10.4 on 25 Dec) while our last December run stays under the mixed median on every night. At the 2 BR median (£175), 14–26 Dec would be **£2,275, £378 above today**.
- Whether 1455 sells 10–13 Dec or is closed from 20 Dec: channel section, NOT CHECKED here.

### P06 Marylebone: 6–7 Dec and 12 Dec (numbers only; intentional-block listing)
- **PriceLabs now registers the 8–12 Dec Airbnb stay** (8–11 Dec `Booked`), which fixes yesterday's gap 2.
- **6–7 Dec:** 270 / 257 = **£527** (yday 326 / 296). **12 Dec: 280** (yday 317). Together **£807**.
  - All three are `available=False` at min 3, so they cannot be sold at min 3.
  - vs market: mixed P50 6–7 Dec £792, 12 Dec £409. The 2 BR P25 is £320/n, so all three nights sit under the Marylebone P25. Δ +2.4 / +4.3 / +6.8.
- **Cause: customization layer, not the engine.** `uncustomized_price` rose (6 Dec 338 → 342, 12 Dec 344 → 381) while the price fell. That pattern fits PriceLabs gap-night pricing after the booking registered. No edit logged; NOT CONFIRMED.

### 3588993 Scott Ellis Gardens (NW8 3 BR) vs the NW8 3-bed market
3 BR summary (`market.csv` 29 Nov): P25 312 / **P50 377 / P75 475** / P90 644 (n=149). Refresh 07:08:57Z. Reyhan edited it on 28 Nov 20:46Z (table above). Still unmapped.

| Window (open) | Ours £ (yday) | Mixed P25 / **P50** / P75 (= est. matched, ×1.00) | vs P50 | Occ / Δ |
|---|---|---|---|---|
| 10–20 Dec (10; 15 Dec Blocked) | **3,954** (4,007) | 2,901 / **3,660** / 4,852 | +£294 (1.08×) | 45.5% / **+8.7** |
| 13–16 Dec (3 open, new min 2) | 339 / 319 / 400 = 1,058 | 806 / **1,027** / 1,384 | +£31 | 40.4% / **+11.6** |
| 26–29 Dec (4; 28 Dec +5%) | **2,270** (2,227) | 1,426 / 1,877 / 2,388 | +£393 (1.21×) | 55.9% / −2.9 |
| 4–23 Jan (20) | 6,261 | 4,627 / 5,886 / 7,612 | +£375 (1.06×) | 15.0% / +4.5 |
| **All 39 open to 27 Jan** | **14,020** | 10,110 / **12,872** / 16,773 | **+£1,148 (1.09×)** | 27.4% / +4.7 |

**Read: about 9% over the NW8 3 BR median, and under the P75 on 37 of 39 nights. No case to cut.**
- **14 Dec fell 384 → 319 (−£65) with Δ +10.2.** It is now £15 under the mixed P50. This is the third day running a compressed NW8 night was given back. Here it is the engine (`uncustomized` 376 → 310); Reyhan's same-evening edit set only min 2.
- 28 Dec (+5%) now 624 vs mixed P75 619, Δ −5.4: priced above the market.

### P05 St John's Wood (4 BR): December and Valentine's (refresh 06:38:48Z)
| Nights | Ours (yday) | 4 BR summary P50 × n; mixed 3–5 BR P50; est. matched (×1.19) | Occ Δ | Read |
|---|---|---|---|---|
| 30 Nov – 2 Dec (min 3, −10% live) | 421 / 425 / 428 = **£1,274** (£1,370) | **1,719**; 1,249; ≈ 1,486 | −1.0 / −2.7 / −7.5 | **£445 under the 4 BR median**; soft. Tonight (29 Nov) unsold at 438 (neighbourhood) |
| 7–8 Dec (min 2) | 385 / 373 = **£758** (£827) | **1,146**; 862; ≈ 1,026 | +2.7 / −2.6 | **£388 under the 4 BR median**; under the mixed 3–5 BR P50 (−£104) |
| 13–14 Dec (min 2) | 396 / 392 = **£788** (£942) | **1,146**; 849; ≈ 1,010 | **+10.0** / +2.3 | **£358 under the 4 BR median**; −£154 overnight, engine (`uncustomized` 598 → 498, 563 → 472) with Δ +10 |
| 21 / 29 Dec orphans (+300%, min 1) | 2,163 / 2,606 (2,128 / 2,282) | 4 BR P90 1,147 | +2.9 / +0.1 | 1.89× / 2.27× the 4 BR P90; 29 Dec +£324 overnight (`uncustomized` 877 → 966) |

- **Valentine's 13–16 Feb** (neighbourhood `final_price`, min 4, −8% Feb):
  - Prices 419 / **398** / 394 / 399 = **£1,610** (yday £1,619).
  - Fortnight (6–12 + 17–23 Feb) **405.9/n**: **14 Feb (Sun) is £7.9 under the fortnight.**
  - 4 BR P25 × 4 = **£1,824**; est. matched ≈ **£1,787**.
  - Δ +6.5 / +0.7 / −1.8 / −1.0 (occ 10–15%).
  - The 13–17 Feb stay is still cancelled, so the nights are open. **PriceLabs does not price Valentine's. The market supports ≈ £1,787–1,824, £177–214 above today.**

### P20 Waterford Court: 14–18 Dec, 26 Dec (refresh 06:08:26Z)
| Block | Ours (yday) | Mixed P50 / P75 / P90; est. matched (×1.12) | Occ Δ (occ) | Read |
|---|---|---|---|---|
| 14–18 Dec (min 3) | 284 / 299 / 295 / 312 / 328 = **£1,518** (£1,545) | 1,095 / 1,374 / 1,862; ≈ 1,226 | **−8.5 / −8.2 / −6.8 / −5.8 / −2.5** (30–34%) | **£144 over the mixed P75 (all 5 over)**; ≈ £292 over est. matched; soft. No case to go higher |
| 26 Dec orphan (min 1, +100%) | **555** (565) | 248 / 316 / **434** | +0.4 (38.0%) | **1.28× the mixed P90**; Disney On Ice (O2) from 24 Dec; no compression. Stays a "confirm or revert" for Corentin |

- Min stay after 30 Nov: 14–18 Dec min 3 and 26 Dec min 1 in `prices.csv` (t-p20-minstay-2711; Corentin decides).

## 3. Demand calendar, next 90 days (30 Nov – 26 Feb)
**Re-checked 29 Nov 2026 ~07:30Z.**
- `WebFetch` of www.alexandrapalace.com failed again with `ENOTFOUND` (host outside the session's allowed domains), so I fetched no other venue host.
- **Every event fact below is a WebSearch summary restricted to the venue or organiser domain, checked 29 Nov 2026. None is a page read.**

- **World Darts Championship, Alexandra Palace, Fri 11 Dec – Sun 3 Jan** ([schedule](https://www.alexandrapalace.com/blog/all-you-need-to-know-world-darts-championship/), [event page](https://www.alexandrapalace.com/whats-on/world-darts-championship-2026-2027/), [PDC FAQ](https://www.pdc.tv/wcfaq), [PDC calendar](https://www.pdc.tv/calendar/)):
  - Round One 11–19 Dec; Round Two 20–23 Dec; Round Three from 27 Dec; Round Four 29–30 Dec; QF 1 Jan; SF 2 Jan; **final Sun 3 Jan 20:00**.
  - **No play 24–26 Dec:** the PDC FAQ lists the 23 Dec Round Two session, then the 27 Dec Round Three session, with nothing between. This is still read from the gap in the schedule, not stated in words.
  - Conflict: some PDC pages say 4 Jan. No attendance figure was seen today.
- **The O2 arena** ([listing](https://www.theo2.co.uk/events/venue/the-o2-arena), [events](https://www.theo2.co.uk/events)):
  - Repeats from yesterday: Phoebe Bridgers 1–2 Dec; UB40 ft Ali Campbell 3 Dec; **Jingle Bell Ball Sat 5 – Sun 6 Dec**; Bryson Tiller 7 Dec; Ocean Colour Scene 9 Dec; Mo Gilligan 10 Dec; **Pete Tong Ibiza Classics 11–12 Dec**; **RnB Winter Ball Sun 13 Dec**; The Darkness 16 Dec; Kasabian 18 Dec; **Disney On Ice 24 Dec – 3 Jan**.
  - **New in today's summary, UNVERIFIED** (single summary, conflicting pages): Level 42 4–5 Dec; Kehlani 8 Dec (dates conflicted on earlier days); McLaren Racing LIVE 14 Dec; Don Toliver 15 Dec ("rescheduled"); Greg Davies 17 Dec; Culture Club 19 Dec; Amr Diab 20 Dec; RNBLAND NYE 31 Dec.
- **ExCeL** ([Horse Show](https://www.excel.london/whats-on/london-international-horse-show), [londonhorseshow.com](https://londonhorseshow.com/), [What's on](https://www.excel.london/whats-on), [MegaCon](https://www.excel.london/visitor/whats-on/megacon-live), [Cisco Live news](https://www.excel.london/news/cisco-live-returns-to-excel-london), [Cisco page](https://www.excel.london/mobile/visitor/whats-on/cisco-live-2027), [motorsport release](https://www.excel.london/visitor/news/excel-gears-up-for-three-motorsport-and-motoring-launches-in-2027)):
  - **Horse Show Thu 17 – Mon 21 Dec** (organiser + venue). Older items say 18–22 or 13–18 Dec.
  - EAG Expo 12–14 Jan (new); **MegaCon Live 23–24 Jan**; Festival of Genomics 27–28 Jan.
  - **Cisco Live 8–12 Feb** (venue What's on) vs 7–12 Feb (Cisco page). It takes exclusive use of the venue.
  - ESGO 25–27 Feb; Motorsport Expo / London International Motor Show / Car Culture UK 26–28 Feb (new; only 26 Feb is inside the window).
- **NYE fireworks** ([london.gov.uk](https://www.london.gov.uk/events/london-new-years-eve-2026)):
  - Thu 31 Dec 20:00 – Fri 1 Jan 00:30. Ticketmaster only, max 4 tickets, £20–55. Final batch 20 Nov.
  - No attendance figure.
- **England v France, Sun 14 Feb 2027, 15:10 GMT, Allianz Stadium** ([fixture](https://www.sixnationsrugby.com/en/m6n/fixtures/202700/england-v-france-14022027-1510), [England Rugby ticketing](https://help.englandrugby.com/support/solutions/articles/103000411510-guinness-men-s-six-nations-england-v-france-sunday-14th-february-2027)). Kick-off 15:10 is consistent across both; other timings TBC.
- **Valentine's Day:** Sun 14 Feb 2027 (calendar, computed).

**How the table works:**
- Effect = Occ Δ (compression ≥ +5, soft ≤ −2).
- Properties come from VENUES in `seeker-estates/build/properties.py`: O2 P01/P09/P07/P04; ExCeL P01/P04/P07/P15; Alexandra Palace P08/P11; Twickenham P18/P10/P13/P16; Regent's Park P05/P06/P14/P17.
- P20, P12 and 3588993 are not in VENUES. P20 is grouped with P01 for O2/ExCeL by proximity.
- Unavailable properties are only named: P01 blocked / gone after 20 Dec; P09 gone; P08/P10 handed back; P07 block; P15/P16/P18 not pulled.
- "Ours vs fortnight" = `prices.csv` 29 Nov vs the fortnight mean (`out29.txt`).

| Nights | Event | Venue | Open properties | Effect (Occ Δ) | Ours £ vs fortnight £ | Priced by PriceLabs? |
|---|---|---|---|---|---|---|
| 1–3 Dec | Phoebe Bridgers / UB40 | O2 | P04 booked | – | – | – |
| 5 Dec | Jingle Bell Ball (Sat) | O2 | P20 sold | 0.0 | – | sold |
| **6 Dec** | Jingle Bell Ball (Sun) | O2 | P04 | −5.5 soft | **151 vs 153.9** | **no (−£2.9)** |
| 7–9 Dec | Bryson Tiller / Kehlani (UNVERIFIED) / OCS | O2 | P04 | −0.3 / +2.2 / −6.3 | 151 / 153 / 150 vs 152.7 (8 Dec) | not in event set |
| 11–12 Dec | Pete Tong; darts opens | O2 / Ally Pally | P04 sold; P11 booked | +4.9 / +5.8 | – | sold |
| 13 Dec | RnB Winter Ball | O2 | P04 | +3.4 | **158 vs 152.3** | **yes (+£5.7; was −£17.0)** |
| 14–17 Dec | Darts R1; The Darkness 16 | Ally Pally / O2 | P11; P20 | P11 −5.8 / −7.9 / −6.8 / −6.9; P20 −8.5 … −5.8 | P11 **197 / 216 / 222 / 232** vs 259.8; P20 16 Dec **295** vs 309.1 | **P11 no**; P20 16 Dec no (over P75, soft) |
| 17–21 Dec | Horse Show | ExCeL | P04 (P20 17–18) | P04 +3.5 / +4.5 / +7.4 / +6.7 / +3.2 | P04 **140 / 144** vs 148.5 (17–18), 150 vs 148.5 (19), 146 / 145 vs 139.6 (20–21); P20 312 / 328 vs 309.1 | P04 17–18 no; 19–21 yes vs fortnight; **all under mixed P50 (−£66)**; P20 yes |
| 13–21 Dec | pre-Christmas (no single event) | – | P13; P05 13–14; 3588993 | P13 to +15.2; P05 +10.0; 3588993 to +14.5 | P13 £2,112 vs P50 £2,064; P05 £788 vs £1,146; 3588993 £3,954 vs £3,660 | P13 yes (new); **P05 no**; 3588993 yes (but 14 Dec −£65) |
| 20–26 Dec | Christmas; Disney On Ice from 24 | O2 | P04 (7 n) | +6.7 / +3.2 / +4.0 / +6.5 / +7.4 / **+10.4** / +2.8 | £148.1/n vs 139.6 | yes vs fortnight; **under mixed P50 on all 7** |
| 23 Dec | Darts R2 | Ally Pally | P11 | −3.1 | **273 vs 273.6** | **no (−£0.6)** |
| 24–25 Dec | no darts | – | P11 | −6.7 / −13.5 soft | 252 / 258 vs 273.6 | n/a: no event |
| 26 Dec | Disney On Ice | O2 | P20 | +0.4 | 555 vs 310.6 | yes (manual +100%) |
| 27 Dec – 2 Jan | NYE; darts R3–SF | Embankment / Ally Pally | P04, P11, P20, P13, P05 taken; 3588993 26–29 Dec open | 3588993 1 Jan +13.1 (booked) | 3588993 26–29 Dec £2,270 vs P50 £1,877 | 3588993 yes (+21%). P11 29–31 Dec cut is on booked nights |
| 3 Jan | Darts final | Ally Pally | P11 (**now bookable**) | −2.0 | 151 vs 170.1 | **no (−£19.1)** |
| 12–14 Jan | EAG Expo (new) | ExCeL | P20, P04 | – | not tested | – |
| 23–24 Jan | MegaCon | ExCeL | P20 | from neighbourhood | **241 / 231 vs 235.9** | 23 yes; **24 no (−£4.9)** |
| 8–12 Feb | Cisco Live | ExCeL | P20, P04 | – | P20 256 / 248 / 242 / 248 / 273 vs 254.6; P04 165 / 164 / 162 / 161 / 173 vs 161.9 | P20 9–11 Feb under; P04 11 Feb −£0.9 (too early) |
| 13–16 Feb | Valentine's (Sun 14) | – | P05 (open) | +6.5 / +0.7 / −1.8 / −1.0 | 419 / **398** / 394 / 399 vs 405.9 | **no (−£7.9 on 14 Feb; −8% Feb)** |
| 14 Feb | England v France 15:10 | Twickenham | P13 | −1.1 (9.6%) | 192 vs 191.0 | level (+£1.0) |
| 26 Feb | Motorsport Expo etc. (new) | ExCeL | P20, P04 | – | not tested (price files end 28 Jan) | – |

## 4. Missed compression: open nights on events priced at or below the fortnight
Same method and 17 Nov event set, nights 30 Nov – 17 Jan. 28 Nov values in brackets.

| Ref | Night(s) | Event | Ours 29 Nov (28 Nov) | Fortnight £ (28 Nov) | Gap £ (28 Nov) |
|---|---|---|---|---|---|
| P04 | 6 Dec | Jingle Bell Ball | 151 (163) | 153.9 (164.4) | 2.9 (1.4) |
| P04 | 16, 17, 18 Dec | Horse Show week | 138, 140, 144 (137, 139, 143) | 148.5 (149.2) | 10.5, 8.5, 4.5 (12.2, 10.2, 6.2) |
| P04 | 19 Dec | Horse Show | 150 (149) | 148.5 (149.2) | **−1.5: no longer missed** (0.2) |
| P20 | 16 Dec | Darkness / Horse Show | 295 (300) | 309.1 (313.9) | 14.1 (13.9) |
| P11 | 14–17 Dec | Darts | 197, 216, 222, 232 (208, 214, 223, 241) | 259.8 (266.4) | 62.8, 43.8, 37.8, 27.8 (58.4, 52.4, 43.4, 25.4) |
| P11 | 23 Dec | Darts R2 | 273 (277) | 273.6 (284.6) | 0.6 (7.6) |
| P11 | 24, 25 Dec | Darts block (no play) | 252, 258 (255, 262) | 273.6 (284.6) | 21.6, 15.6 (29.6, 22.6) |
| P11 | 3 Jan | Darts final (now bookable) | 151 (148) | 170.1 (163.0) | 19.1 (15.0) |
| | | **Total, same event set** | | | **13 nights / £269.6** (28 Nov **14 / £298.5**) |
| | | Bookable now | | | 13 / £269.6 (13 / £283.5) |
| | | Bookable, on event nights (excl. P11 24–25 Dec) | | | **11 / £232.4** (11 / £231.3, which excluded 3 Jan) |

**Change vs yesterday: −1 night / −£28.9** (298.5 → 269.6; `cmp29.py` on `m28/out28.txt` vs `m29/out29.txt`).
- **The same 13 nights: −£28.7.**
  - Price effect **+£41**:
    - P04 6 Dec −12 (+£12; engine);
    - P04 16–18 Dec +1 each (−£3);
    - P11 14 Dec −11, 15 +2, 16 −1, 17 −9, 23 −4, 24 −3, 25 −4, 3 Jan +3 (+£27);
    - P20 16 Dec −5 (+£5).
  - Fortnight drift **−£69.7**:
    - P11 14–17 Dec fortnight 266.4 → 259.8 (−£26.4);
    - P11 23–25 Dec 284.6 → 273.6 (−£33.0; the 19 Dec reference night fell 330 → 297);
    - P11 3 Jan +£7.1 (January reference nights reopened);
    - P04 −£12.6; P20 −£4.8.
- **1 night dropped: −£0.2** (P04 19 Dec, now £1.5 over its fortnight).
- Check: 41 − 69.7 − 0.2 = −28.9. Matches.
- **The fall is mostly the reference moving down, not our event nights rising.** Against the market, P11 14–17 Dec is £106 under the Camden P50 (yday £86), and P04 14–26 Dec is £212 under the P50 (yday £230).
- **Not counted** (outside the 17 Nov set or after 17 Jan):
  - P20 MegaCon 24 Jan £4.9;
  - P20 Cisco 9–11 Feb £6.6 / £12.6 / £6.6; P04 Cisco 11 Feb £0.9;
  - **P05 14 Feb Valentine's £7.9**.
  - P04 13 Dec RnB Winter Ball is now priced (+£5.7; yday −£17.0). P13 14 Feb is level (+£1.0).

**Read with care:**
- £172.2 of the £269.6 is P11 14–17 Dec, in a market below STLY (Δ −5.8 to −7.9). The fair reference is the 21 Oct policy level (£1,200 vs £867, gap £333).
- £37.8 is P11 23–25 Dec; only 23 Dec (£0.6) has play.
- **Larger under-market items sit outside the headline:**
  - **P11 3–28 Jan, newly open: −£820 vs the mixed P50 (26 of 26 under)**;
  - P13 3–23 Jan −£816 vs the P50;
  - P05 vs the 4 BR median: 30 Nov – 2 Dec −£445, 7–8 Dec −£388, 13–14 Dec −£358; Valentine's −£177 to −£214;
  - P04 14–26 Dec −£212;
  - P13 twin 13–21 Dec −£222 (twin gap £270);
  - P13 twin 7–9 Dec under the 2 BR P25.
- **Priced above a soft market:**
  - P12 7–13 Dec (£252/n vs 2 BR P75 £235; £333 over the median for the week) and 30 Nov – 3 Dec (Δ −8.5 to −10.4);
  - P20 14–18 Dec (+£144 over the mixed P75, Δ −6.4);
  - the P20 / P05 orphans (1.3–2.3× P90);
  - 3588993 28 Dec (+5%, over the mixed P75, Δ −5.4).

Data gaps:
1. **Market source:** PriceLabs Nearby Listings only (Airbnb-derived, `cleaning_fee` null, summary horizon unstated).
   - Daily percentiles mix bedrooms, so "est. matched" values are ratio estimates.
   - No Market Dashboard or Competitor Listings were pulled.
   - Not pulled: P09, P14, P02/P03/P07/P08/P10, P15–P19. 3588993 is not in `id_map.json` or policy.
2. **Causes not confirmed:**
   - P13 3064856 15–29 Dec +10–17% (flat `uncustomized`, no matching edit);
   - P06 6–7 / 12 Dec cuts (customization layer);
   - whether the 28 Nov copy-from-parent removed the +5% on 3090701 16–18 Dec (3090701 overrides not pulled);
   - who removed the P11 5 Jan – 2029 block (no PriceLabs log; PMS side NOT CHECKED).
   - Customizations not pulled.
   - Overrides were not re-pulled for P04, P05, P06, P11, P12 or P20. No log entry shows a change since 27 Nov 15:02Z.
3. **Tonight (29 Nov) is not in `prices.csv`.** P05 13–16 Feb availability in PriceLabs / Airbnb is NOT CHECKED (price files end 28 Jan; Feb values are neighbourhood `final_price`).
4. **Not in this section:** P11 4–8 Dec paid-vs-Smoobu layers and the +15% markup; the P04 1455 status; P20 capacity; P13 Booking.com Standard on the reopened nights. All NOT CHECKED here.
5. **Events** are domain-restricted search summaries, not page reads.
   - www.alexandrapalace.com failed with ENOTFOUND again today. These hosts need to be allowed in the session's network settings: www.theo2.co.uk, allianzstadiumtwickenham.com, www.london.gov.uk, www.sixnationsrugby.com, www.excel.london, www.pdc.tv, www.englandrugby.com.
   - Open conflicts: darts end 3 vs 4 Jan (and "no play 24–26 Dec" is inferred); new O2 acts (Level 42, Kehlani 8 Dec, McLaren, Don Toliver, Greg Davies, Culture Club, Amr Diab, RNBLAND NYE) are UNVERIFIED; Cisco Live 7–12 vs 8–12 Feb; Horse Show older 18–22 / 13–18 Dec items.
   - No attendance figure is stated in any source seen today.
