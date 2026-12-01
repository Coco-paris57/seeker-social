# Competitor positioning: CENTRAL/NORTH (D = 2026-12-01)

**Method**
- **Read policy first** (`data/policy.json`). Not raised again: the P06 intentional blocks (P06 gets numbers only), the P14 special setup (numbers only), the Booking.com Visibility Booster, promotion stacking, the 15%/20% stay discounts, the Booking.com +15% markup and derived rate plans, and the P08 handback (last night 13 Nov; moot, not searched).
- **Comp ids are the same as yesterday; none replaced today.** Sets: P05 6, P06 12, P11 12, P14 12, P17 7, SEG 11.
  - All 60 kept comp pages and our 3 Airbnb pages returned **HTTP 200** (checked 2026-12-01 07:19:33–07:21:35Z). The dropped 11056472 is still HTTP 410. Every kept comp has at least 12 reviews.
  - New reviews overnight: 1639043256346803626 (32 → 33), 1595613237427991150 (13 → 14, 4.85 → 4.79), 52560423 (379 → 380), 1165719843393058533 (25 → 26, 4.80 → 4.81), 1743011582189351056 (19 → 20).
  - **Ratings:** **P05 now 4.78 (40)** (was 4.79 (39): one new review). P06 is still **4.38 (13)**. SEG ([1823298025501355473](https://www.airbnb.co.uk/rooms/1823298025501355473)) still has **0 reviews**.
  - **Back today:** P05 **912053248917940403** was returned on 4–7 Jan at £709 after 11 days missing.
  - **Not returned on any stay today** (pages live, calendars NOT CHECKED, kept):
    - P06: 1399094207699964827, 1420126228540342938, 917140285217729256, 673753763892997438, 1452940332365117153, 1018722159796386217
    - P14: 1075245497252121738, 1688600915462932837, 1659680062193836633, 1595613237427991150
    - P17: 1182369331195783741, 1242000869201075198, 975294297333089697 (**19th day**)
    - SEG: 6620546, 1548502477554034012, 52560423, 1269544547244432855, 40810873
    - P05 and P11: none
- **Searches:** 53 public Airbnb map searches on airbnb.co.uk (396 result pages, 5,115 cards), **checked 2026-12-01 07:19:35–07:31:22Z**. No parse failures and no bot challenges. Boxes, filters and search parameters are the same as yesterday. "Wider" = same bedroom count, rated, within 1.25 km (SEG 1.0 km); not filtered to at least 10 reviews.
- **Stays priced for every comp and for us:**
  - Defaults: Fri 4–Sun 6 Dec, midweek Tue 8–Thu 10 Dec, D+30 Thu 31 Dec–Sat 2 Jan.
  - P05: **2–3 Dec**, 7–9 Dec, 13–15 Dec, **15–16 Dec**, **4–7 Jan** (new: the Jan −10%), Valentine's 13–17 Feb.
  - P11: 2–4 Dec, 8–9 Dec, darts 14–19 Dec, 23–26 Dec, January **3–6**, 5–7, 8–10, 15–17, 19–21 and 26–28 Jan.
  - P06: 2–3 Dec, 6–8 Dec, **9–10 Dec**, 12–13 Dec, **15–17 Dec**.
  - SEG: open December 10–13, 11–14, 13–15, 16–20 and 17–20 Dec; 29–30 Dec; 4–7 and **5–10 Jan**.
  - P14 and P17: 7–9, 14–16 and 17–19 Dec.
- **Our prices** come from `data/snapshots/2026-12-01/prices.csv` (Smoobu = PriceLabs on every P05/P06/P11/P14 night) and status from `reservations.csv`.
  - **Our own Airbnb cards are the comparable for P05, P06 and SEG.** P05 13–17 Feb comes from PriceLabs `get_listing_prices` today (user_price; refreshed 30 Nov 23:44:46Z).
  - P05 card room is **0.765 × Smoobu** in December and 0.89–0.90 in Jan/Feb. SEG card room (excluding £150 cleaning) is **0.720 × PriceLabs** on every returned stay (e.g. 5–10 Jan (£255.60 − £30) ÷ £313.20).
- **Price basis:**
  - Comps: Airbnb total ÷ nights, after offers, cleaning included, taxes excluded.
  - P11: list all-in = Smoobu × 1.15 + £149 ÷ n. Booking.com live is **NOT CHECKED** (AWS WAF; not attempted).
  - P14: Smoobu room.
- **PriceLabs (read-only, 9 calls, strictly one per message), all returned 200:**
  - `get_user_logs` (listing, 30 Nov–1 Dec)
  - `get_listing_date_overrides` (P11, P05)
  - `get_customizations` (P11)
  - `get_neighbourhood_data` (P05, P11, P06, SEG, P14)
  - `get_listing_prices` (P05, 12–17 Feb)
  - No write tool, no sync.
- **Rows written:** `data/snapshots/2026-12-01/comps.csv` already existed (copied forward by another agent).
  - Under `flock .comps.csv.lock` I appended **969 rows**: 152 kept, 770 wider, 47 `:ours`, 75 `SEG*`.
  - The file went from 40,468 to 41,437 data rows, all with 11 fields.
  - No guest data and no booking references. `adults=` is the search parameter.

## Overnight: edits and price moves
- **Listing log, 30 Nov–1 Dec (`get_user_logs`): 15 entries, all by Reyhan (23:42–23:44Z on 30 Nov).** In my lane:
  - **P05 (3166592):**
    - 1–2 Dec −2% → **−5%** (min 2)
    - **7–8 Dec −1% → −5%** (min 2)
    - **13–14 Dec −2% (new, min 2)**
    - Jan −10% (4–31 Jan) and Feb −8% (1–28 Feb) are **still live** (overrides re-read).
  - **P11 (3064196):** 1–3 Dec **−4%** (min 3 → 2); **darts 14–16 Dec −2% → −5%** (min 3). Both copied to the Vrbo child. 8 Dec +50% (min 1), Jan–Feb −8% and 23 Dec −2% are unchanged.
  - **No edits to P06, P14 or SEG.**
  - Other lanes (reported only): P20 min 200 → 180 (23:44:29Z); P12 −8% 30 Nov–1 Dec, −4% 2–6 Dec, −8% 7–11 Dec; P04 (3562176) −2% 6–26 Dec, min 3.
  - These edits explain the 23:44–23:45Z late-evening refresh of P12/P11/P05/P04/P20 (edit-triggered).
- **Price moves explained:**
  - **P05:**
    - 7–8 Dec 384/372 → **360/352** = Reyhan's −5%. Uncustomized is 453/431, so we now sit 20% under it.
    - 2 Dec 461 → 447 = the −5%.
    - 13–14 Dec 392/389 → 387/380 = the −2%.
    - **15 Dec 606 → 488 and 30 Dec 657 → 791 are booked nights** (check-ins on 15 Dec and 30 Dec), so they have no effect.
  - **P11:**
    - 8 Dec 292 → **275** is the engine (+50% unchanged; uncustomized £230).
    - 14–16 Dec −£14/−£25/−£8 = Reyhan's −5% plus the engine.
    - **January fell about 5% with no edit:** 3–28 Jan open nights £4,418 → **£4,190**, while uncustomized rose £4,775 → £4,812. We are now **12.9% under uncustomized** (7.5% yesterday).
    - P11 has the "Aggressive" occupancy-based adjustment on (31–60 days out: 30–40% occupancy = −5% to −10%). PriceLabs next-60 occupancy went 37% → **35%**. This is the likely cause (inference; per-night breakdown NOT CHECKED).
  - **P06** 9 Dec, 15–16 Dec and 30–31 Dec are booked or intentionally blocked nights (no effect). 2 Dec 328 → 316 and 12 Dec 500 → 491 are the engine (no edit).
  - **SEG:**
    - **16 Dec 435 → 326** (−25%) is the engine: uncustomized moved £429 → £315 and there was no edit. Cause NOT CHECKED.
    - 4–28 Jan is down 2–5% (engine).
  - **P14 29–30 Dec 607/637 → £565** is the engine (no edit); the £565 minimum now binds on every open night except 31 Dec (£618).
- **Bookings in my lane:** none new and no cancellations (`reservations.csv` diff vs 30 Nov, 22 P05/P06/P11/P14 rows unchanged). SEG prices show no new booking.
- **Lapsing / unsellable:**
  - **P05 2 Dec is unsellable:** min stay 2 and 3 Dec is booked (3–7 Dec), so the night lapses tonight unless the min goes to 1. Reyhan's −5% on 1–2 Dec cannot sell it.
  - P05 1 Dec, P11 1 Dec and P06 2 Dec (min 1, £316) are the other short gaps in my lane. P11 2–3 Dec is open with min 2.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept, open stays | Rating ours vs kept median; review gap | Booked vs market, next 30 / 60 | Supported positioning |
|---|---|---|---|---|---|
| **P05 4BR** | 6 (0–5) | **7–9 Dec P0 / −31%** (wider P11 / −27%)<br>**13–15 Dec P20 / −17%** (wider P20 / −17%)<br>**Valentine's 13–17 Feb P40 / −13%** (wider P40 / −9%)<br>**4–7 Jan P60 / +1%** (wider P58 / +1%)<br>2–3 Dec: unsellable (min 2), kept n 0, wider £547 (n 2) | **4.78 (40)** vs 4.50 (17); **+23 reviews** | **73.3% (22/30) vs 50%**<br>45.0% (27/60) vs 36% (PriceLabs 70% / 43%) | `quality_premium` **+0.112 → +11% vs median.** `recommend` → **raise +21.2%** on every open stay. Supported Smoobu room:<br>**7–8 Dec £613–£653** (now £356)<br>**13–14 Dec £554** (now £383.50)<br>**4–6 Jan ≈ £401** (now £356.33; ≈ removing the −10%)<br>**13–16 Feb £506–£529** (now £404).<br>**Reyhan's overnight cuts (7–8 Dec −5%, 13–14 Dec −2%, 1–2 Dec −5%) move the wrong way: confirm or revert.** |
| **P11 2BR** | 12 (0–10) | **Darts 14–19 Dec P0 / −31%** (wider P31 / −14%)<br>**23–26 Dec P50 / −8%** (wider P50 / 0%)<br>**8 Dec P100 / +84%** (n 1; **wider P88 / +51%**, n 16)<br>2–4 Dec P100 / +26% (wider P77 / +23%)<br>**January (6 stays) P12–P57 / −23% to 0%** (wider P25–P46 / −11% to −4%) | Booking.com only vs kept Airbnb 4.66 (37.5): not comparable | **60.0% (18/30) vs 49%**; 35.0% (21/60) vs 34% (PriceLabs 57% / 35%) | `quality_premium` 0 → **0% vs median on list all-in.** `recommend` → **raise +5% on the darts and on January stays below P50**; hold 23–26 Dec.<br>**8 Dec: drop the +50%.**<br>**January: remove the −8%** (median-level room £169–£214 vs ours £155–£182).<br>2–4 Dec is above median: no raise supported. |
| **SEG 3BR** (reference) | 11 (0–4) | **Own Airbnb card (all-in):**<br>11–14 Dec P0 / −33% (wider −35%)<br>13–15 Dec P0 / −15% (wider P50 / −7%)<br>**16–20 Dec wider P0 / −30%**<br>17–20 Dec wider P33 / −21%<br>**4–7 Jan P0 / −21%** (wider P22 / −17%)<br>**5–10 Jan P0 / −19%** (wider P11 / −23%)<br>10–13 Dec card not returned (PriceLabs room P0 / −23%)<br>**29–30 Dec card £1,140, comps n 0** | **0 reviews** vs 4.89 (33); −33 reviews | 42.9% (9/21 sellable) vs 47%<br>25.5% (13/51) vs 31%<br>PriceLabs 63% / 38% | `quality_premium` 0 (no rating) → **up to the median, not above**; with 0 reviews aim a little below it. The whole gap is the **0.72 Airbnb layer**: without it the cards would be at −5% (16–20 Dec) to +3% (5–10 Jan) vs wider (estimate PriceLabs + £150 ÷ n). **29 Dec: the +150% is not supported.** |
| **P06 2BR** (numbers only) | 12 (0–4) | **2–3 Dec card £391: trimmed wider P50 / −5%** (n 12)<br>**6–8 Dec card £286.50: kept P33 / −9%** (n 3), wider P23 / −37%<br>**12–13 Dec card £525: trimmed P0 / −22%** (n 2)<br>9 Dec booked; 15–16 Dec blocked (policy) | **4.38 (13)** vs 4.635 (27); −14 reviews | 66.7% (8/12 sellable) vs 50%; PriceLabs 87% / 93% | `quality_premium` **−0.102 → −10% vs median.** Policy: numbers only. |
| P08 2BR | not searched | n/a | – | handback (last night 13 Nov) | Moot (policy). |
| P14 1BR | 12 (0–5) | P100 on every kept stay | not on Airbnb; kept median 4.855 (20.5) | 0% vs 46% / 30% | Numbers only (special setup): **£565 = +87% to +123% vs kept median, +59% to +129% vs wider.** PriceLabs 1BR P50 £194, P90 £272 (n 171): **£565 = 2.08 × P90.** |
| P17 1BR | 7 (0–3) | n/a | kept median 4.69 (54) | n/a | Not in PriceLabs or Smoobu: reference set only. |

**Day-on-day (same kept ids, same stays):**
- **P05 7–9 Dec:** card £387.00 → **£370.00** (Reyhan −5%); kept median £556 → £537 (1481043902711346984 −3%). −30% → **−31%**, still the widest gap in the lane.
- **P05 13–15 Dec:** card £396.50 → £391.00; kept £469 unchanged; −16% → −17%.
- **P05 Valentine's:** card £402.50 → £408.25 on £467: −14% → −13% (**9th day at or below P40**).
- **P11 darts:** list £292.23 → **£279.81** (Reyhan −5%) while the kept median rose £380 → £404. **P25 / −23% → P0 / −31%: 7th day below P30.**
- **P11 8 Dec:** list £484.80 → £465.25; wider £316 → £309: still +51%.
- **P11 23–26 Dec:** kept median £345 → £382 (two ids back): P50 / +1% → P50 / −8%.
- **P11 January:** list fell £8–£12 a night on every stay (engine, see above). 5–7 Jan −10% → −12%; 26–28 Jan −8% → −12%.
- **SEG 16–20 Dec:** card £386 → **£366.25** (16 Dec engine −25%); wider £516 → £520: −25% → −30%. **10–13 Dec:** PriceLabs room £357 → £356.33, medians unchanged.
- **P06 6–8 Dec:** card £291 → £286.50; kept median £306 → £315 (n 3): −5% → −9%. **2 Dec:** card £400 → £391; trimmed £382 → £411.50: +5% → −5%.
- **P14:** £565 flat; kept 7–9 Dec £274 → £302, 14–16 Dec £296 → £271, 17–19 Dec £253 unchanged.
- **P17:** 7–9 Dec £218 → £228, 14–16 Dec £168 → £175, 17–19 Dec £230 → £228.

## P11 Camden (3064196; Booking.com only)

| Stay | Ours room avg 1 Dec (30 Nov) | List all-in ×1.15 (×1.10) | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs | Median-level Smoobu room* kept / wider |
|---|---|---|---|---|---|---|
| 2–4 Dec (2n; 2–3 Dec −4% min 2) | £234.00 | £343.60 (£331.90) | £272 (3) | P100 / +26% | £278 (13); P77 / +23% | £172 / £177 |
| **8 Dec** (1n, min 1; +50% DSO) | **£275** (£292) | £465.25 (£451.50) | £253 (1) | P100 / +84% | £309 (16); **P88 / +51%** | £90 / £139 |
| **14–19 Dec, darts** (5n; 14–16 Dec now −5%) | **£217.40** (£228.20) | £279.81 (£268.94) | **£404 (6)** | **P0 / −31%** | £325 (39); P31 / −14% | **£325 / £257** |
| 23–26 Dec (3n) | £261.00 (£259.33) | £349.82 (£336.77) | £382 (8) | P50 / −8% | £350 (44); P50 / 0% | £289 / £261 |
| 3–6 Jan (3n, Sun–Wed) | £154.67 | £227.53 | £296 (8) | **P12 / −23%** | £254 (59); P32 / −11% | £214 / £178 |
| 5–7 Jan (Tue–Thu) | £157.50 (£167.00) | £255.62 | £289 (6) | P33 / −12% | £271 (30); P40 / −6% | £187 / £171 |
| 8–10 Jan (Fri–Sun) | £174.50 (£182.00) | £275.17 | £293 (8) | P25 / −6% | £295 (44); P25 / −7% | £190 / £192 |
| 15–17 Jan (Fri–Sun) | £182.00 (£190.50) | £283.80 | £284 (7) | P57 / 0% | £294 (40); P35 / −4% | £182 / £191 |
| 19–21 Jan (Tue–Thu) | £157.50 (£168.50) | £255.62 | £284 (8) | P25 / −10% | £269 (46); P46 / −5% | £182 / £169 |
| 26–28 Jan (Tue–Thu) | £158.50 (£168.00) | £256.77 | £290 (10) | P30 / −12% | £269 (59); P42 / −5% | £187 / £169 |
| 8–10 Dec (default midweek; 9 Dec booked) | £248.50 | £360.27 | £362 (8) | excluded (not open) | £360 (37) | – |
| 31 Dec–2 Jan (D+30; booked) | £322.50 | £445.37 | £664 (5) | excluded (booked) | £606 (18) | – |

\* Median-level Smoobu room = (median − £149 ÷ n) ÷ 1.15: the Smoobu rate whose Booking.com list price plus cleaning equals the comp median, before stacked promotions (policy).

- **Darts 14–19 Dec is the clearest P11 gap, for the 7th day:** −31% vs kept, −14% vs wider.
  - Overnight Reyhan deepened 14–16 Dec from −2% to **−5%** (min 3). Corentin asked on 24 Oct to leave the darts override as it was (min 2 only), so this goes to Corentin as **confirm or revert**.
  - The evidence supports **+5% (≈ £228 room)**; median level is £257–£325.
- **8 Dec (t-p11-8dec-orphan):** list £465.25 vs wider £309 (n 16), P88.
  - Without the +50% the room would be about £183 and the list about £360 (estimate: £275 ÷ 1.5 × 1.15 + £149), still +17% above the wider median.
  - **The evidence supports removing the +50%.** The night is 7 days out.
- **January 3–28 (26 open nights, min 3):**
  - Smoobu total is **£4,190 (avg £161.15)** vs uncustomized **£4,812**: 12.9% under, made of the −8% override (since 20 Nov) plus the occupancy-based adjustment that bit overnight.
  - List sits **P12–P57 kept (−23% to 0%) and P25–P46 wider (−11% to −4%)**.
  - **Supported: remove the −8%** (≈ +£364 room over 26 nights; estimate), in line with "cut PriceLabs discounts". The −8% now stacks on an automatic cut.
- **23–26 Dec is at the wider median** (P50 / 0%): hold.
- **2–4 Dec is above the median** (+23–26%): Reyhan's −4% is consistent with the evidence. No raise is supported.
- **Positioning:** `quality_premium` 0 (no Booking.com review data). Smoobu count 18/30 = 60.0% (PriceLabs 57%) vs market 49%: a lead of 8–11 points, so `recommend` = raise +5–10% below P50 and hold at P50 and above.
- **Differentiators:** basement with patio, no lift. Comps: 4 of 12 have a lift and 3 a balcony/terrace; 2557770 has 182 reviews; 654396087724294901 is a Superhost.
- **PriceLabs 2BR:** P25 £234, P50 £294, P75 £327, P90 £373 (n 172). Surge 26–31 Dec +43.5%; occupancy 27 Dec–1 Jan +23.9%.

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Stay | Smoobu room/night 1 Dec (30 Nov); min | Ours, Airbnb card all-in/night (30 Nov) | Kept median (n) | Pct / vs median | Wider 4BR ≤1.25 km (n) | +11.2% supported → Smoobu room; median-level |
|---|---|---|---|---|---|---|
| **2–3 Dec** (1n; min 2, 3 Dec booked = **unsellable**) | £447 (£461) | not returned (min 2); derived £537 | n 0 | – | £547 (2): P50 / −2% | lever is min 1, not price |
| **7–9 Dec** (min 2; **−5% DSO, was −1%**) | 360/352 = **£356.00** (£378.00); uncustomized 453/431 | **£370.00** (£387.00) | **£537 (3)** | **P0 / −31%** | £510 (9): P11 / −27% | **£653 (kept) / £613 (wider)**; median-level £574 / £538 |
| **13–15 Dec** (min 2; **−2% DSO new**) | 387/380 = **£383.50** (£390.50); uncustomized 486/466 | **£391.00** (£396.50) | £469 (5) | **P20 / −17%** | £469 (10): P20 / −17% | **£554**; median-level £485 |
| 15–16 Dec (1n) | £488 **booked** (check-in) | – | n 0 | excluded (booked) | £432 (4) | – |
| **4–7 Jan** (min 3; **−10% DSO, Reyhan 27 Nov**) | 364/354/351 = **£356.33**; uncustomized ≈ £396 (estimate: ÷ 0.9) | **£386.00** | £383 (5) | **P60 / +1%** | £384 (12): P58 / +1% | **£401**; median-level £353 |
| **13–17 Feb, Valentine's** (4n, min 4; **−8% DSO**) | user_price 422/394/398/402 = **£404.00** (£402.50); uncustomized 499/436/449/458 = £460.50 | **£408.25** (£402.50) | **£467 (5)** | **P40 / −13%** | £448 (10): P40 / −9% | **£506–£529**; median-level **£449–£470** |

- **P05 is booked 23 points above the market (73% vs 50%) and has the best rating in its set, yet three of four open stays sit at P0–P40.**
- **Overnight Reyhan cut further:** 7–8 Dec −1% → −5% and a new −2% on 13–14 Dec. These are the two widest gaps (−31% and −17%), and the cuts point against the evidence and against Corentin's "cut PriceLabs discounts". They go to Corentin as **confirm or revert**.
- **7–8 Dec is now 20% under uncustomized** (−5% plus the last-minute layer). Supported is £613–£653; median level is £538–£574.
- **4–7 Jan (new):** at the −10% override the card is at the median (+1%). Supported +11% ≈ £401, which is about the price with the −10% removed (£356.33 ÷ 0.9 = £396). **Evidence supports removing the Jan −10%.**
- **Valentine's** £404 is 12.3% under uncustomized (£460.50). Supported is £506–£529. **The Feb −8% is still live: confirm or revert.**
- **2 Dec** cannot sell (min 2 into a booked 3 Dec). The night lapses tonight unless the min goes to 1 (wider 1-night median £547, n 2).
- 21 Dec (£2,161, 1n) and 29 Dec (£2,577, 1n) are the +300% orphan DSOs (open action a-p05-dec), not raised as new.
- **Positioning:** `quality_premium(4.78, 4.50)` = +0.112; `recommend(0.73, 0.50, 0.00–0.60, 0.112)` → **raise +21.2%**. **Supported: +11% vs median.**
- **Differentiators:**
  - Quality peers: 912053248917940403 (4.97, Superhost, lift, park view; back today at £709 for 4–7 Jan) and 1639043256346803626 (4.91, Superhost, terrace, parking).
  - The cheap end is rated well below us: 1610095240357069208 4.15, 1363636555926649515 3.93.
  - Our parking/terrace: NOT CHECKED.
- **PriceLabs 4BR:** P25 £454, P50 £572, P75 £688, P90 £1,171 (n 94). Surge 26–31 Dec +30.4%; occupancy 28–31 Dec +26.4%.

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): numbers only (policy)

| Stay | Smoobu room 1 Dec; status | Ours (basis) | Kept median (n) | Wider raw (n) | Trimmed wider < £1,000 (n): pct / vs | At q −10% vs trimmed |
|---|---|---|---|---|---|---|
| **2–3 Dec** (1n, min 1; +25% DSO) | £316 Open (uncustomized £234) | **£391 card** | n = 0 | £454 (14): P43 / −14% | £411.50 (12): **P50 / −5%** | about £370 |
| **6–8 Dec** (2n, min 2) | 275/253 = **£264.00** Open (uncustomized 292 on 7 Dec) | **£286.50 card** | £315 (3): **P33 / −9%** | £456.50 (35): P23 / −37% | £454.50 (33): P24 / −37% | about £409 |
| 9–10 Dec | £316 **Booked** | – | n = 0 | £502 (20) | – | excluded (booked) |
| **12–13 Dec** (1n; +75%, min 1) | **£491** Open (uncustomized £349) | **£525 card** | n = 0 | £1,313 (8): P0 / −60% | £677.50 (2: £627, £728): P0 / −22% (thin) | about £610 |
| 15–17 Dec | 310/303 **Blocked** (policy) | – | £328 (2) | £394 (70) | – | excluded (intentional block) |

- Numbers only under the intentional-block policy.
- **6–8 Dec:** the card is £286.50 a night all-in, 9% under the kept median and 37% under the wider median.
- **12 Dec:** the card is £525, under both sub-£1,000 comps (n 2).
- **2 Dec:** the card is £391, 5% under the trimmed median, inside the −10% quality band.
- The 9 Dec and 15–16 Dec price drops in the Dispatcher's list are on booked/blocked nights and have no effect.
- **Positioning:** `quality_premium(4.38, 4.635)` = −0.102 → **−10% vs median.** The rating, not the price, is the constraint (t-p06-review-2711).
- **PriceLabs 2BR:** P25 £320, P50 £417, P75 £532, P90 £668 (n 215). Surge 26–31 Dec +29.0%.

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; NW8; reference positioning only, not mapped)

| Stay | PriceLabs room/night 1 Dec (30 Nov) | Status (min) | **Our Airbnb card all-in/night** | Kept median (n); pct / vs | Wider 3BR ≤1.0 km (n); pct / vs | Median-level all-in |
|---|---|---|---|---|---|---|
| 10–13 Dec (3n) | 322/369/378 = **£356.33** (£357.00) | Open (min 3) | **not returned** (PriceLabs room used; est. card ≈ £307 at 0.72) | £464 (2): P0 / −23% | £484 (4): P0 / −26% | £464–£484 |
| **11–14 Dec** (3n) | 369/378/332 = £359.67 | Open (min 2/3) | **£309.00** | £459 (2): **P0 / −33%** | £476 (4): **P0 / −35%** | £459–£476 |
| 13–15 Dec (2n; 15 Dec blocked → 13–14 only) | 332/312 = £322.00 | Open (min 2) | **£307.00** | £362.50 (1): P0 / −15% | £330.50 (4): P50 / −7% | £330–£363 |
| **16–20 Dec** (4n) | **326**/468/494/538 = **£456.50** (£484.00) | Open (min 2/3) | **£366.25** (£386.00) | n = 0 | £520 (5): **P0 / −30%** | about £520 |
| 17–20 Dec (3n) | 468/494/538 = £500.00 | Open (min 2/3) | **£410.00** | n = 0 | £518 (3): P33 / −21% | about £518 |
| **29–30 Dec** (1n orphan) | **£1,374**; uncustomized £687 | Open (min 1; **+150%**) | **£1,140** | n = 0 | **n = 0** | nearest: 31 Dec–2 Jan £718 (2) |
| **4–7 Jan** (3n) | 310/306/305 = £307.00 | Open (min 3) | **£271.33** | £342 (4): **P0 / −21%** | £327.50 (18): P22 / −17% | £328–£342 |
| **5–10 Jan** (5n) | 306/305/305/326/324 = £313.20 | Open (min 3/4) | **£255.60** | £317.30 (2): **P0 / −19%** | £333 (18): **P11 / −23%** | about £333 |

- **The 0.72 Airbnb layer is the whole gap.** On every returned stay the card room equals 0.720 × PriceLabs. Without the layer the cards would be close to the wider median: 16–20 Dec ≈ £494 (−5%), 5–10 Jan ≈ £343 (+3%), 11–14 Dec ≈ £410 (−14%) (estimate: PriceLabs + £150 ÷ n).
- **16 Dec engine cut** (£435 → £326) widened 16–20 Dec from −25% to −30%.
- **5–10 Jan (t-airbnb-notoffered-2911):** the card is offered today at £255.60 a night all-in for 5 nights, P0–P11 and 19–23% under the median.
- **29 Dec orphan:** no 3BR within 1 km is bookable for that night (n 0, 2nd day). The card £1,140 is +59% over the nearest-date median (£718, 31 Dec–2 Jan, n 2), and £1,374 is 2.1 × the PriceLabs 3BR P90 (£648, not same-date). **The evidence does not support +150%.** A card at the £718 nearest-date median needs a PriceLabs price of about £789 (estimate: (£718 − £150) ÷ 0.72), i.e. the uncustomized £687 plus about 15%.
- **Supported:**
  - `quality_premium` = 0 (0 reviews) → **up to the comp median, not above**; with 0 reviews vs a kept median of 33, aim a little below it.
  - `recommend` on PriceLabs occupancy (0.63 vs 0.47) → raise +10%; on the sellable count (9/21 = 43% vs 47%) → raise +5% (below P50).
  - **The lever is the Airbnb layer, not a PriceLabs rise** (unmapped flat).
- **Differentiators:** 3 bed / **2 bath**; comp bath counts NOT CHECKED (only 1548502477554034012 states 2 baths). Standouts: 6620546 (315 reviews, garden) and 52560423 (380 reviews). 5 of 11 not returned today.
- **PriceLabs 3BR:** P25 £309, P50 £380, P75 £479, P90 £648 (n 147). Surge 26–31 Dec +28.6%; occupancy 27–31 Dec +25.0%.

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- **No edit overnight.** Smoobu is **£565 on every open night to 28 Jan except 31 Dec (£618)**. 29–30 Dec 607/637 → 565 is the engine, as the £565 minimum (Reyhan 29 Nov) now binds. Yesterday's **confirm or revert** on base 525 → 565 / min 450 → 565 still stands (policy text: £500 minimum).
- **Booked:** 0% next 7 / 30 / 60 vs market 65% / 46% / 30% (pl_kpis).
- **Vs kept median (P100 on every kept stay):** 7–9 Dec +87% (5), 8–10 Dec +87% (5), 14–16 Dec +108% (4), 17–19 Dec +123% (5).
- **Vs wider:** 4–6 Dec +65% (3), 7–9 Dec +80% (17), 14–16 Dec +129% (21), 17–19 Dec +114% (22), 31 Dec–2 Jan £591.50 vs £372 (11) = +59%.
- **PriceLabs neighbourhood:** 1BR P25 £151, P50 £194, P75 £236, P90 £272 (n 171). £565 = 2.08 × the 1BR P90.

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)

| Stay | Kept median (n) | Wider (n) |
|---|---|---|
| 4–6 Dec | – (0) | – (0) |
| 7–9 Dec | £228 (1) | £228 (3) |
| 8–10 Dec | £202 (2) | £200 (5) |
| 14–16 Dec | £175 (3) | £170 (7) |
| 17–19 Dec | £228 (3) | £199 (8) |
| 31 Dec–2 Jan | £298 (1) | £322 (4) |

- Rating median 4.69 (54). 975294297333089697 has not been returned for 19 days; page live (HTTP 200), calendar NOT CHECKED, kept.

## P08 Islington: handback
- Moot under policy (last night 13 Nov). Not searched; no rows written.

## Comp tables

**Source for every comp row:**
- Airbnb public search (airbnb.co.uk), checked 2026-12-01 07:19:35–07:31:22Z.
- Nightly = total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews) and sleeps come from each listing page (07:19:33–07:21:35Z). Distance in km is from 17 Nov (SEG from the PriceLabs pin, 22 Nov).
- (±%) is the change vs 30 Nov for the same stay. "n/a" = not returned (booked or min stay). "excluded (not open)" = at least one night booked, blocked or unbookable.
- Every priced row is in `data/snapshots/2026-12-01/comps.csv`.

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 1 Dec | Wed 2 Dec–Fri 4 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Tue 8 Dec–Wed 9 Dec (1n) | Tue 8 Dec–Thu 10 Dec (2n) | Mon 14 Dec–Sat 19 Dec (5n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 31 Dec–Sat 2 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | £278 | n/a | n/a | £440 | £442 | £555 | £700 | £273 | n/a (was £298) | £296 | £296 | £296 | £296 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (182) | n/a | n/a | n/a | n/a | £289 | £348 | £438 | £288 | n/a (was £262) | £263 | £272 (+3%) | £268 (+2%) | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | £272 | n/a | n/a | £360 | £407 | £520 | £664 | £304 | £306 | £284 | £284 | n/a (was £284) | £284 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.69 (70) | n/a | n/a | n/a | £438 | £400 | £417 | £588 | £417 | £438 | £438 | n/a (was £438) | £438 | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | n/a | n/a | n/a | £454 | £407 | n/a | n/a | £247 | £272 | £272 | £272 | £272 | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | n/a | n/a | n/a | £340 | n/a (was £360) | £505 | £778 | £420 | n/a (was £358) | £358 | £358 | £358 | £358 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.48 (29) | n/a | n/a | n/a | £362 | £325 | £342 | n/a | £342 | £362 | £362 | £362 | £362 | £362 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (66) | £218 | n/a | £253 | £241 | n/a (was £262) | £307 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.72 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £234) | £234 | £190 | £190 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (74) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £135 (-7%) | n/a | n/a | n/a | £160 (-14%) | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.56 (41) | n/a | n/a | n/a | £228 | n/a | £339 | n/a | £211 | £217 | n/a | n/a | £195 | £195 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £272 (3) | – (0) | £253 (1) | £362 (8) | £404 (6) | £382 (8) | £664 (5) | £296 (8) | £289 (6) | £293 (8) | £284 (7) | £284 (8) | £290 (10) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £278 (13) | £270 (1) | £309 (16) | £360 (37) | £325 (39) | £350 (44) | £606 (18) | £254 (59) | £271 (30) | £295 (44) | £294 (40) | £269 (46) | £269 (59) | |
| **Ours, room/night (status, min)** | | | | £234 Open, min 2 | £278 Booked, min 2 | £275 Open, min 1 | £248 Booked/Open, min 1/3 | £217 Open, min 2/3 | £261 Open, min 2/3 | £322 Booked, min 4 | £155 Open, min 3 | £158 Open, min 3 | £174 Open, min 3 | £182 Open, min 3 | £158 Open, min 3 | £158 Open, min 3 | |
| **Ours, comparable basis** | | | | £344 | £395 | £465 | £360 | £280 | £350 | £445 | £228 | £256 | £275 | £284 | £256 | £257 | list = Smoobu ×1.15 (policy) + £149/n |
| **Our pct / vs kept median** | | | | P100 / +26% | excluded (not open) | P100 / +84% | excluded (not open) | P0 / -31% | P50 / -8% | excluded (not open) | P12 / -23% | P33 / -12% | P25 / -6% | P57 / +0% | P25 / -10% | P30 / -12% | |
| Our pct / vs wider median | | | | P77 / +23% | excluded (not open) | P88 / +51% | excluded (not open) | P31 / -14% | P50 / +0% | excluded (not open) | P32 / -10% | P40 / -6% | P25 / -7% | P35 / -4% | P46 / -5% | P42 / -4% | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 1 Dec | Wed 2 Dec–Thu 3 Dec (1n) | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Tue 15 Dec–Wed 16 Dec (1n) | Thu 31 Dec–Sat 2 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | n/a | n/a | £453 | £453 | £469 | n/a | n/a | £379 | £392 | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | n/a | n/a | £620 | £620 | £620 | n/a | n/a | £325 | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.97 (30) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £709 | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | n/a | n/a | n/a | n/a | £434 | n/a | n/a | £383 | £407 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (33) | n/a | n/a | n/a | n/a | £384 | n/a | n/a | n/a | £805 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | n/a | n/a | £537 (-3%) | n/a | £606 (-4%) | n/a | n/a | £481 | £538 | added 18 Nov |
| **Kept median (n)** | | | | – (0) | – (0) | £537 (3) | £536 (2) | £469 (5) | – (0) | – (0) | £383 (5) | £467 (5) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £547 (2) | £1,048 (1) | £510 (9) | £488 (7) | £469 (10) | £432 (4) | £895 (2) | £384 (12) | £448 (10) | |
| **Ours, room/night (status, min)** | | | | £447 Open, min 2 | £496 Booked, min 4 | £356 Open, min 2 | £414 Booked/Open, min 2/3 | £384 Open, min 2 | £488 Booked, min 3 | £621 Booked, min 4 | £356 Open, min 3 | £404 Open, min 4 | |
| **Ours, comparable basis** | | | | £537 | £477 | £370 obs | £414 | £391 obs | £568 | £656 | £386 obs | £408 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | n = 0 | excluded (not open) | P0 / -31% | excluded (not open) | P20 / -17% | excluded (not open) | excluded (not open) | P60 / +1% | P40 / -13% | |
| Our pct / vs wider median | | | | P50 / -2% | excluded (not open) | P11 / -27% | excluded (not open) | P20 / -17% | excluded (not open) | excluded (not open) | P58 / +1% | P40 / -9% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 1 Dec | Wed 2 Dec–Thu 3 Dec (1n) | Fri 4 Dec–Sun 6 Dec (2n) | Sun 6 Dec–Tue 8 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Wed 9 Dec–Thu 10 Dec (1n) | Sat 12 Dec–Sun 13 Dec (1n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 31 Dec–Sat 2 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.64 (14) | n/a | n/a | £374 | £379 | n/a | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | n/a | n/a | n/a (was £296) | n/a | n/a | n/a | £340 | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (62) | n/a | n/a | £315 | £315 | n/a | n/a | £315 | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.71 (55) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,252 | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | n/a | n/a | n/a | £490 | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.62 (26) | n/a | n/a | £268 | £276 | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1452940332365117153](https://www.airbnb.co.uk/rooms/1452940332365117153) | 0.43 | 5 | 4.04 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| **Kept median (n)** | | | | – (0) | – (0) | £315 (3) | £347 (4) | – (0) | – (0) | £328 (2) | £1,252 (1) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £454 (14) | £1,284 (8) | £456 (35) | £390 (59) | £502 (20) | £1,313 (8) | £394 (70) | £1,172 (21) | |
| **Ours, room/night (status, min)** | | | | £316 Open, min 1 | £378 Booked, min 3 | £264 Open, min 2 | £316 Booked, min 3 | £316 Booked, min 3 | £491 Open, min 1 | £306 Blocked, min 3 | £502 Blocked, min 3/4 | |
| **Ours, comparable basis** | | | | £391 obs | £378 | £286 obs | £327 | £391 | £525 obs | £319 | £516 | obs = own Airbnb card; sold = paid room + £129 cleaning ÷ n; else 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | n = 0 | excluded (not open) | P33 / -9% | excluded (not open) | excluded (not open) | n = 0 | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | P43 / -14% | excluded (not open) | P23 / -37% | excluded (not open) | excluded (not open) | P0 / -60% | excluded (not open) | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 1 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Thu 10 Dec–Sun 13 Dec (3n) | Fri 11 Dec–Mon 14 Dec (3n) | Sun 13 Dec–Tue 15 Dec (2n) | Wed 16 Dec–Sun 20 Dec (4n) | Thu 17 Dec–Sun 20 Dec (3n) | Tue 29 Dec–Wed 30 Dec (1n) | Thu 31 Dec–Sat 2 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Tue 5 Jan–Sun 10 Jan (5n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.89 (44) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £435 | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | n/a | £342 | £362 | £370 | £362 | n/a | n/a | n/a | n/a | £320 | £296 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (380) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.81 (26) | n/a | n/a | £567 | £548 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | n/a | £344 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £364 | £339 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.81 (26) | n/a | £584 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (20) | n/a | £347 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £280 | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £346 (4) | £464 (2) | £459 (2) | £362 (1) | – (0) | – (0) | – (0) | – (0) | £342 (4) | £317 (2) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | – (0) | £346 (6) | £484 (4) | £476 (4) | £330 (4) | £520 (5) | £518 (3) | – (0) | £718 (2) | £328 (18) | £333 (18) | |
| **Ours, room/night (status, min)** | | | | £410 Blocked, min 3 | £320 Blocked, min 3 | £356 Open, min 3 | £360 Open, min 2/3 | £322 Open, min 2 | £456 Open, min 2/3 | £500 Open, min 2/3 | £1,374 Open, min 1 | £572 Booked, min 3/4 | £307 Open, min 3 | £313 Open, min 3/4 | |
| **Ours, comparable basis** | | | | £410 | £320 | £356 | £309 obs | £307 obs | £366 obs | £410 obs | £1,140 obs | £572 | £271 obs | £256 obs | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); else PriceLabs room, cleaning not added |
| **Our pct / vs kept median** | | | | excluded (not open) | excluded (not open) | P0 / -23% | P0 / -33% | P0 / -15% | n = 0 | n = 0 | n = 0 | excluded (not open) | P0 / -21% | P0 / -19% | |
| Our pct / vs wider median | | | | excluded (not open) | excluded (not open) | P0 / -26% | P0 / -35% | P50 / -7% | P0 / -30% | P33 / -21% | n = 0 | excluded (not open) | P22 / -17% | P11 / -23% | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 1 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Thu 31 Dec–Sat 2 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | n/a | n/a | n/a | £252 | £252 | n/a | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | n/a | £352 | £352 | n/a (was £352) | n/a | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (19) | n/a | £246 | n/a | £246 | £253 | n/a | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.77 (47) | n/a | £302 | £302 | n/a (was £302) | £302 | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | n/a | £302 | £302 | £302 | n/a | n/a | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | n/a | n/a | n/a | £290 | £290 | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | £368 (-8%) | £368 | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (21) | n/a | n/a (was £218) | n/a | n/a | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (20) | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (16) | n/a | n/a (was £241) | £241 | n/a (was £241) | £241 | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.79 (14) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | – (0) | £302 (5) | £302 (5) | £271 (4) | £253 (5) | – (0) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £342 (3) | £314 (17) | £301 (16) | £246 (21) | £264 (22) | £372 (11) | |
| **Ours, room/night (status, min)** | | | | £565 Open, min 4 | £565 Open, min 3 | £565 Open, min 3 | £565 Open, min 3 | £565 Open, min 3/4 | £592 Open, min 3/4 | |
| **Ours, comparable basis** | | | | £565 | £565 | £565 | £565 | £565 | £592 | Smoobu room |
| **Our pct / vs kept median** | | | | n = 0 | P100 / +87% | P100 / +87% | P100 / +108% | P100 / +123% | n = 0 | |
| Our pct / vs wider median | | | | P100 / +65% | P100 / +80% | P100 / +88% | P100 / +129% | P100 / +114% | P100 / +59% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 1 Dec | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Thu 31 Dec–Sat 2 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | n/a | n/a | £174 | £150 (-5%) | £176 | n/a | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.94 (54) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | n/a (was £208) | n/a | £196 | £233 | £298 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (91) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.69 (65) | n/a | n/a | n/a | £175 (-2%) | n/a | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.43 (171) | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.76 (29) | n/a | £228 | £228 | n/a | £228 (-1%) | n/a | none listed |
| **Kept median (n)** | | | | – (0) | £228 (1) | £202 (2) | £175 (3) | £228 (3) | £298 (1) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | – (0) | £228 (3) | £200 (5) | £170 (7) | £199 (8) | £322 (4) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted, not bypassed). P11 is compared at list price (Smoobu × 1.15 per policy, × 1.10 shown alongside) + £149 ÷ n, not at the promoted price a guest sees.
- **P11 January overnight drop:** attributed to the occupancy-based adjustment (Aggressive profile; 60-day occupancy 37% → 35%). This is an inference; the per-night breakdown is NOT CHECKED.
- **P11 8 Dec:** why £275 is only 1.20 × uncustomized £230 under a +50% DSO is NOT CHECKED. The "+50% removed" list price (≈ £360) is an estimate.
- **SEG 16 Dec engine drop** (uncustomized £429 → £315): cause NOT CHECKED.
- **SEG 10–13 Dec:** our card was not returned for the 2nd day. The PriceLabs room is used, and the card value of ≈ £307 is an estimate.
- **SEG 29 Dec:** no same-night comp (n 0 kept and wider). It is judged against 31 Dec–2 Jan (n 2) and the PriceLabs 3BR band (not same dates).
- **P05 2–3 Dec:** our card cannot appear (min 2), so the derived value (0.765 × Smoobu + £195) is an estimate. P05 4–7 Jan uncustomized (≈ £396) is an estimate from the −10% override.
- **P06 12–13 Dec:** trimmed n is 2. The 0.83 derived factor for P06 non-observed stays is inferred.
- **Comp activity / calendars: NOT CHECKED** for 18 kept ids not returned on any stay today (P06 6, P14 4, P17 3, SEG 5). All pages are HTTP 200 and none were replaced. P17 975294297333089697 has been missing 19 days.
- **Thin samples:** P11 8 Dec kept n 1; P05 7–9 Dec kept n 3; SEG kept n 0–4 on every open stay; P17 n 0–3.
- **Wider set** is not filtered to at least 10 reviews. Whether Airbnb comp prices include VAT is NOT CHECKED.
- **P14:** whether the £565 min/base change was agreed with Corentin is NOT CHECKED.
- **PriceLabs percentiles** are Nearby Listings summary-table room prices for an unspecified window, not the same dates (called 1 Dec):

| Listing | Band | P25 / P50 / P75 / P90 (n) |
|---|---|---|
| P05 | 4BR | 454 / 572 / 688 / 1,171 (94) |
| P06 | 2BR | 320 / 417 / 532 / 668 (215) |
| P11 | 2BR | 234 / 294 / 327 / 373 (172) |
| SEG | 3BR | 309 / 380 / 479 / 648 (147) |
| P14 | 1BR | 151 / 194 / 236 / 272 (171) |

  `market.csv` belongs to the market agent; nothing was written to it.
- **P17** is not in PriceLabs or Smoobu. **P08** is a handback and was not searched.
