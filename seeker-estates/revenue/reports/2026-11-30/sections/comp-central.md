# Competitor positioning: CENTRAL/NORTH (D = 2026-11-30)

**Method**
- **Policy read first** (`data/policy.json`). Not raised again: the P06 intentional blocks (P06 gets numbers only), the P14 special setup (numbers only), the Booking.com Visibility Booster, promotion stacking, the 15%/20% stay discounts, the Booking.com +15% markup with derived rate plans, and the P08 handback (last night 13 Nov; moot, not searched).
- **Comp ids: the same as yesterday, no replacement today.** Sets: P05 6, P06 12, P11 12, P14 12, P17 7, SEG 11 (the SEG set as updated 29 Nov, with 1743011582189351056 in place of 11056472).
  - All 61 kept comp pages and our 3 Airbnb pages returned **HTTP 200** (checked 2026-11-30 07:29:56–07:32:01Z). 11056472 (dropped 29 Nov) is still HTTP 410. Every kept comp has at least 12 reviews.
  - New reviews overnight: 854346637654279747 (61 → 62), 1273781636585601427 (54 → 55), 1159915905276842600 (69 → 70), 1480693526878012391 (28 → 29), 1568808216094734994 (40 → 41), 1242000869201075198 (90 → 91), 1633989864851131941 (43 → 44), 52560423 (378 → 379).
  - **Ratings:** P06 still **4.38 (13)**, P05 **4.79 (39)**, SEG ([1823298025501355473](https://www.airbnb.co.uk/rooms/1823298025501355473)) still **0 reviews**.
  - **Not returned on any stay today** (pages live, calendars NOT CHECKED, kept):
    - P05: 912053248917940403 (**11th day**)
    - P06: 1700204078606711134, 1420126228540342938, 1259401393497276633, 1315177393080154583, 1452940332365117153, 1018722159796386217
    - P14: 1075245497252121738, 1659680062193836633, 1595613237427991150
    - P17: 1182369331195783741, 1242000869201075198, 975294297333089697 (**18th day**)
    - SEG: 1633989864851131941, 6620546, 1548502477554034012, 52560423, 897028868119653426
    - P11: none (all 12 returned on at least one stay; January brought 1090528454481682946, 654396087724294901 and 1515051936255130803 back).
- **Searches:** 55 public Airbnb map searches (airbnb.co.uk; 383 result pages; 4,775 cards), **checked 2026-11-30 07:23:03–07:29:27Z**. No parse failure, no bot challenge. Same boxes, filters and search parameters as yesterday. "Wider" = same bedroom count, rated, within 1.25 km (SEG 1.0 km); not filtered to at least 10 reviews.
- **Stays priced for every comp and for us:** defaults Fri 4–Sun 6 Dec, Tue 1–Thu 3 Dec and **Wed 30 Dec–Fri 1 Jan (D+30)**; 25–27 and 27–29 Dec kept for the trend. Requested stays:
  - P05: **1–3 Dec (nights 1–2 Dec)**, 7–9 Dec, 13–15 Dec, Valentine's 13–17 Feb
  - P11: 8–9 Dec, darts 14–19 Dec, 23–26 Dec, **January 5–7, 8–10, 15–17, 19–21, 26–28 Jan** (inside the reopened 3–28 Jan)
  - P06: 2–3 Dec, **6–8 Dec** and **12–13 Dec**
  - SEG: open 10–13, 12–15 and 16–20 Dec; **26–29 Dec as sold**; the new **29–30 Dec** orphan
  - P14 and P17: 7–9, 14–16, 17–19 Dec
- **Our prices:** `data/snapshots/2026-11-30/prices.csv` (Smoobu = PriceLabs on every P05/P06/P11/P14 night), status from `reservations.csv`. **Our own Airbnb cards are the comparable for P05, P06 and SEG**, as the brief asks. P05 13–17 Feb from PriceLabs `get_listing_prices` today (user_price; refreshed 29 Nov 21:26:20Z).
  - P05 card room = **0.766 × Smoobu** in December (e.g. 1–3 Dec: (£897 − £195) ÷ 2 = £351 = 0.766 × £458.50); Feb 0.879.
  - SEG card room (ex £150) = **0.720 × PriceLabs** on every returned stay (12–15 Dec £248.67 ÷ £345.33; 16–20 Dec £348.50 ÷ £484.00; 29 Dec £990 ÷ £1,374).
- **Price basis:** comps = Airbnb total ÷ nights, after offers, cleaning included, taxes excluded. P11 = list all-in = Smoobu × 1.15 + £149 ÷ n (Booking.com live **NOT CHECKED**: AWS WAF, not attempted). P14 = Smoobu room.
- **PriceLabs (read-only, 10 calls, strictly one per message):** `get_user_logs` (listing, 29–30 Nov); `get_listing_date_overrides` (P11, P05, P06, SEG); `get_neighbourhood_data` (P05, P11, P06, SEG, P14); `get_listing_prices` (P05, 12–17 Feb). All 200. No write tool, no sync.
- **Rows written:** `data/snapshots/2026-11-30/comps.csv` already existed (copied forward by another agent). Under `flock .comps.csv.lock` I appended **876 rows** (140 kept, 689 wider, 47 `:ours`; 99 `SEG*`). The file went from 34,902 to 35,778 data rows, all 11 fields. No guest data, no booking references; `adults=` in the source text is the search parameter.

## Overnight: edits and price moves
- **Listing log 29–30 Nov (`get_user_logs`): 34 entries, all by Reyhan (20:51–21:28Z on 29 Nov).** In my lane:
  - **P14 (3267077): base 525 → 565 (20:51:23Z, source "reviewPrices") and min 450 → 565 (20:51:32Z).** Every open night through 28 Jan is now £565 (29–31 Dec £607/£637/£633). Policy: numbers only. The policy text describes a "£500 minimum"; the min is now £565 (it was £450 before this edit), so this goes to **Corentin as confirm or revert**, not a proposal.
  - **P05 (3166592):** 30 Nov −10% → **−5%** (min 3); **1–2 Dec −10% → −2%, min 3 → 2**. Smoobu 1–2 Dec 425/428 → **456/461**. Reyhan's 27 Nov Jan −10% (4–31 Jan) and Feb −8% (1–28 Feb) are **still live**.
  - **P06 (3288517):** **6–7 Dec min 3 → 2** (the −2% removed; now sellable, £276/£263); **12 Dec +50% then +75%, min 1 → £500** (was £280, unbookable). 2 Dec +25% and 8–13 Dec −2% unchanged.
  - **P11 (3064196):** **30 Nov–1 Dec −2% (min 3); darts 14–16 Dec −2% (min 3, was min 2 only); 23 Dec −2% (min 3)**, each copied to the Vrbo child. 8 Dec +50% (min 1) and Jan–Feb −8% (2 Jan–28 Feb, since 20 Nov) unchanged.
  - **SEG (3588993):** **29 Dec +150%, min 1** (21:27:43Z) → £1,374 (uncustomized £687); 16–18 Dec min 3 and 19–20 Dec min 2; removed overrides 3–4 Jan and 7–9 Jan.
  - Other lanes (reported only): P12 −5% 30 Nov–1 Dec and 7–11 Dec, min 2 12–13 Dec; P13 −5% 7 Dec, min 2 8–9 and 19–21 Dec; P20 Jan −7%.
- **Price moves explained:** P14 +£115 a night = the base/min edit. P05 1–2 Dec +£31/+£33 = the −10% → −2% edit. P06 12 Dec £280 → £500 = the +75% edit; P06 8 Dec 293 → 324 is a booked night (no effect). P11 1 Dec 225 → 221, 14–16 Dec −£4/−£5/−£4 and 23 Dec 273 → 268 = Reyhan's −2%s. **SEG 16–20 Dec +8–9%** (400/422/466/492/439 → 435/460/506/535/477) is the engine: the uncustomized price rose the same way (16 Dec £395 → £429) and only min stays were edited. SEG 29 Dec £630 → £1,374 = the +150% edit.
- **Bookings in my lane:**
  - **SEG new reservation: nights 26, 27, 28 Dec (check-in Sat 26 Dec, out Tue 29 Dec), booked 29 Nov** (PriceLabs `booked_date` 2026-11-29; ADR **£393.60**). Channel **NOT CHECKED**: the flat is not mapped, so it is not in `reservations.csv`. ADR = **0.720 × the 29 Nov 07:08:57Z PriceLabs snapshot prices** (513/503/624, mean £546.67), the same 0.72 layer as our Airbnb card, which points to Airbnb (inference, not verified). It leaves **29 Dec as a 1-night orphan** between this stay and the 30 Dec–3 Jan booking.
  - **P05 1–2 Dec** is now an exact 2-night gap (3–7 Dec booked); the 30 Nov arrival lapsed unsold.
  - No new booking or cancellation for P05, P06, P11 or P14 (`reservations.csv` diff vs 29 Nov).

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept, open/sold stays | Rating ours vs kept median; review gap | Booked vs market, next 30 / 60 | Supported positioning |
|---|---|---|---|---|---|
| **P05 4BR** | 6 (1–5) | **1–3 Dec P67 / 0%** (wider P57 / 0%); **7–9 Dec P0 / −30%** (wider P11 / −24%); **13–15 Dec P20 / −16%** (wider P11 / −16%); **Valentine's 13–17 Feb P20 / −14%** (wider P30 / −10%) | **4.79 (39)** vs 4.50 (17); **+22 reviews** | **70.0% (21/30) vs 50%**; 43.3% (26/60) vs 36% (PriceLabs 73% / 45%) | `quality_premium` **+0.116 → +12% vs median.** `recommend` → **raise +21.6%** on every open stay. Supported Smoobu room: **1–2 Dec ≈ £526** (now £458.50), **7–9 Dec £614–£682** (now £378.00), **13–15 Dec ≈ £556** (now £390.50), **13–17 Feb £514–£538** (now £402.50). Reyhan's 1–2 Dec −10% → −2% brought 1–2 Dec to the median; **Jan −10% / Feb −8% still live: confirm or revert.** |
| **P11 2BR** | 12 (0–10) | **Darts 14–19 Dec P25 / −23%** (wider P38 / −14%); **23–26 Dec P50 / +1%** (wider P47 / 0%); **8 Dec P100 / +92%** (n 1; **wider P93 / +53%**, n 14); 1–3 Dec P100 / +7% (wider P84 / +28%); **January (5 stays) P33–P50 / −10% to +1%** (wider P37–P49 / −7% to 0%) | Booking.com only vs kept Airbnb 4.66 (37.5): not comparable | **56.7% (17/30) vs 48%** (PriceLabs now 57%, agrees); 35.0% (21/60) vs 34% (PriceLabs 37%) | `quality_premium` 0 → **0% vs median on list all-in.** `recommend` → **raise +5% on the darts (to ≈ £240 room)** and on January stays below P50; hold 23–26 Dec and 1–3 Dec. **8 Dec: drop the +50%** (list £485 vs wider £316). **January: most of the −8% override can go** (median-level room £172–£194 vs ours £167–£190). |
| **SEG 3BR** (reference) | 11 (0–5) | **Own Airbnb card (all-in): 12–15 Dec P0 / −33%** kept (n 2), −38% wider; **16–20 Dec P33 / −25% wider** (n 6); 10–13 Dec card not returned (PriceLabs room £357 P0 / −23%); **26–29 Dec as sold ≈ £444 (estimate) P25 / −36% wider**; **29–30 Dec card £1,140, comps n 0** | **0 reviews** vs 4.89 (33); −33 reviews | 40.0% (8/20 sellable) vs 45%; PriceLabs 67% / 42% vs 45% / 31% | `quality_premium` 0 (no rating) → **up to the median, not above**; with 0 reviews aim below it. The gap is the **0.72 Airbnb layer** (now confirmed on a booking too). **29 Dec: the +150% is not supported** (card £1,140 vs £650–£718 nearest-date medians). |
| **P06 2BR** (numbers only) | 12 (0–3) | **6–8 Dec card £291: kept P0 / −5% (n 2), trimmed wider P21 / −25% (n 29)**; **12–13 Dec card £532: trimmed wider P0 / −24% (n 2)**; 2–3 Dec card £400: trimmed P56 / +5% (n 18) | **4.38 (13)** vs 4.635 (27); −14 reviews | 69.2% (9/13 sellable) vs 50%; PriceLabs 87% / 93% | `quality_premium` **−0.102 → −10% vs median.** Policy: numbers only. |
| P08 2BR | not searched | n/a | – | handback (last night 13 Nov) | Moot (policy). |
| P14 1BR | 12 (0–6) | P100 on every kept stay | not on Airbnb; kept median 4.885 (20.5) | 0% vs 45% / 30% | Numbers only (special setup): **£565 = +60% to +123% vs kept median, +59% to +141% vs wider** (yesterday at £450: +28% to +186% / +28% to +97%). PriceLabs 1BR P50 £193, P90 £271 (n 171): **£565 = 2.08 × P90.** |
| P17 1BR | 7 (0–3) | n/a | kept median 4.69 (54) | n/a | Not in PriceLabs or Smoobu: reference set only. |

**Day-on-day (same kept ids, same stays):**
- **P05 1–3 Dec:** card £423.77 derived yesterday → **£448.50 observed** (Reyhan's −2%); kept median £465 → £448 (1610095240357069208 cut £476 → £448). P33 / −9% → **P67 / 0%**.
- **P05 7–9 Dec:** card £387.50 → £387.00; kept median £542 → £556 (1481043902711346984 +2%). −29% → **−30%**, the widest gap in the lane.
- **P05 13–15 Dec:** card £399 → £396.50; kept £469 unchanged; −15% → −16%. **Valentine's:** card £403 → £402.50 on £467: −14% (**8th day at or below P40**).
- **P11 darts:** list £295.45 → £292.23 (Reyhan's −2% on 14–16 Dec) on an unchanged kept median £380: **P25 / −22% → −23%, 6th day below P30.**
- **P11 23–26 Dec:** kept median £382 → £345 (1542815721953379556 and 1675590787835266115 no longer returned): P50 / −8% → **P50 / +1%**.
- **P11 1–3 Dec:** kept median £238 → £316 (1159915905276842600 and 1480693526878012391 not returned): +43% → +7%.
- **SEG 12–15 Dec:** card £315.67 → £298.67; kept £455 → £448: −31% → −33%. **16–20 Dec:** card £355 → £386 (engine +8–9%), wider £520 → £516: −32% → −25%.
- **P06 2 Dec:** card £400 unchanged; trimmed wider £402 → £382: 0% → +5%.
- **P14:** £450 → £565 on an almost flat market (kept 7–9 Dec £302 → £274, 14–16 Dec £290 → £296, 17–19 Dec £271 → £253).
- **P17:** 7–9 Dec £222 → £218, 14–16 Dec £180 → £168, 17–19 Dec £232 → £230.

## P11 Camden (3064196; Booking.com only)

| Stay | Ours room avg 30 Nov (29 Nov) | List all-in ×1.15 (×1.10) | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs | Median-level Smoobu room* kept / wider |
|---|---|---|---|---|---|---|
| 1–3 Dec (midweek; 1 Dec −2% min 3) | £229.00 (£231.00) | £337.85 (£326.40) | £316 (5) | P100 / +7% | £264 (25); P84 / +28% | £210 / £165 |
| **8 Dec** (1n, min 1; +50% DSO) | £292 (£292) | £484.80 (£470.20) | £253 (1) | P100 / +92% | £316 (14); **P93 / +53%** | £90 / £145 |
| **14–19 Dec, darts** (5n; 14–16 Dec −2% min 3 new) | **£228.20** (£231.00) | £292.23 (£280.82) | **£380 (8)** | **P25 / −23%** | £341 (42); P38 / −14% | **£305 / £271** |
| **23–26 Dec** (3n; 23 Dec −2% min 3 new) | £259.33 (£261.00) | £347.90 (£334.93) | £345 (6) | **P50 / +1%** | £349 (38); P47 / 0% | £257 / £260 |
| 5–7 Jan (Tue–Thu) | £167.00 | £266.55 | £298 (9) | P33 / −10% | £285 (46); P41 / −7% | £194 / £183 |
| 8–10 Jan (Fri–Sun) | £182.00 | £283.80 | £290 (7) | P43 / −2% | £294 (41); P37 / −3% | £187 / £190 |
| 15–17 Jan (Fri–Sun) | £190.50 | £293.57 | £290 (8) | P50 / +1% | £295 (43); P49 / 0% | £187 / £192 |
| 19–21 Jan (Tue–Thu) | £168.50 | £268.27 | £278 (8) | P38 / −3% | £275 (51); P47 / −2% | £177 / £174 |
| 26–28 Jan (Tue–Thu) | £168.00 | £267.70 | £290 (10) | P40 / −8% | £272 (54); P48 / −2% | £187 / £172 |
| 30 Dec–1 Jan (D+30; booked 26 Dec–3 Jan) | £350.00 | £477.00 | £684 (4) | excluded (booked) | £625 (13) | – |

\* Median-level Smoobu room = (median − £149 ÷ n) ÷ 1.15: the Smoobu rate whose Booking.com list price plus cleaning equals the comp median, before stacked promotions (policy).

- **Darts 14–19 Dec is the clearest P11 gap for the 6th day** (−23% kept, −14% wider). Overnight Reyhan put **−2% and min 3 on 14–16 Dec**, which moves it the wrong way. Corentin asked on 24 Oct to leave the darts override as it was (min 2 only), so this is a **confirm or revert** for Corentin. The evidence supports **+5% (≈ £240 room)**; median level is £271–£305.
- **8 Dec (t-p11-8dec-orphan) is unchanged:** list £484.80 vs wider £316 (n 14), P93. Without the +50% the list would be about £373 (estimate: £292 ÷ 1.5 × 1.15 + £149), still above the median. **The evidence supports removing the +50%.**
- **January 3–28 Jan (26 nights, all open, min 3): Smoobu £4,418 (avg £169.92).** The **−8% override (2 Jan–28 Feb, set 20 Nov)** is the gap: PriceLabs uncustomized for the same nights totals **£4,775**. Our list all-in sits **P33–P50 kept (−10% to +1%), P37–P49 wider (−7% to 0%)**. Median-level room is £172–£194 vs ours £167–£190. **Supported: about the median, i.e. drop most of the −8%** (≈ +£357 list room over 26 nights if fully removed; estimate). In line with "cut PriceLabs discounts".
- **23–26 Dec is at the median** (P50 / +1%): hold; Reyhan's −2% on 23 Dec was not needed (£5).
- **Positioning:** `quality_premium` 0 (no Booking.com review data). Smoobu count 17/30 = 56.7% and PriceLabs 57% now agree (yesterday 43%), vs market 48%: lead +9 pts, so `recommend` = raise +5% below P50, hold at P50+.
- **Differentiators:** basement with patio, no lift. Comps: 4 of 12 have a lift, 3 a balcony/terrace; 2557770 has 182 reviews; 654396087724294901 is a Superhost (returned on 5–7 Jan at £145 and 26–28 Jan at £185).
- **PriceLabs 2BR:** P25 £232, P50 £293, P75 £325, P90 £372 (n 172). Surge 26–31 Dec +43.2%. Occupancy 7 Dec +8.1% (53.4%).

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Gap (stay) | Smoobu room/night 30 Nov (29 Nov); min | Ours, Airbnb card all-in/night (29 Nov) | Kept median (n) | Pct / vs median | Wider 4BR ≤1.25 km (n) | +11.6% supported → Smoobu room; median-level |
|---|---|---|---|---|---|---|
| **1–3 Dec** (2n gap, min 2; **Reyhan −2% DSO, was −10%**) | 456/461 = **£458.50** (£426.50) | **£448.50** (£423.77 derived) | £448 (3) | **P67 / 0%** | £448 (7): P57 / 0% | **£526**; median-level £458 |
| **7–9 Dec** (min 2; −1% DSO) | 384/372 = **£378.00** (£379.00) | **£387.00** (£387.50) | **£556 (3)** | **P0 / −30%** | £508 (9): P11 / −24% | **£682 (kept) / £614 (wider)**; median-level £598 / £537 |
| **13–15 Dec** (min 2) | 392/389 = **£390.50** (£394.00) | **£396.50** (£399.00) | £469 (5) | **P20 / −16%** | £469 (9): P11 / −16% | **£556**; median-level £485 |
| **13–17 Feb, Valentine's** (4n, min 4; **Reyhan −8% DSO**) | user_price 419/398/394/399 = **£402.50** (£402.50); price £401.75; uncustomized 491/435/428/444 = £449.50 | **£402.50** (£403.00) | **£467 (5)** | **P20 / −14%** | £448 (10): P30 / −10% | **£514–£538**; median-level **£455–£476** |

- **P05 is booked 20 points above the market (70% vs 50%) and has the best rating in its set, yet three of four open stays sit at P0–P20.**
- **1–2 Dec** reached the median only because Reyhan cut the −10% to −2% (still a discount; without it ≈ £468, estimate £458.50 ÷ 0.98). Supported is +12% above the median (≈ £526 room). The night is tomorrow, so the lever is small now.
- **7–9 Dec (−30%) and 13–15 Dec (−16%) are the engine** (no % edit beyond the −1% on 7–8 Dec). Supported £614–£682 and £556.
- **Valentine's** £402.50 is **10.5% under the uncustomized £449.50** (Reyhan's −8% plus stay pricing). Supported £514–£538. **Jan −10% (4–31 Jan) and Feb −8% are still live: confirm or revert** (against "cut PriceLabs discounts").
- 21 Dec (£2,175, 1n) and 29 Dec (£2,615, 1n) are the +300% orphan DSOs (open action a-p05-dec), not raised as new.
- **Positioning:** `quality_premium(4.79, 4.50)` = +0.116; `recommend(0.70, 0.50, 0.00–0.67, 0.116)` → **raise +21.6%**. **Supported: +12% vs median.**
- **Differentiators:** quality peers 912053248917940403 (4.97, Superhost, lift, park view; not returned for the 11th day) and 1639043256346803626 (4.91, Superhost, terrace, parking). The cheap end is rated well below us (1610095240357069208 4.15, 1363636555926649515 3.93). Our parking/terrace NOT CHECKED.
- **PriceLabs 4BR:** P25 £457, P50 £570, P75 £685, P90 £1,161 (n 93). Surge 26–31 Dec +29.6%; occupancy 28–31 Dec +26.2%.

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): numbers only (policy)

| Stay | Smoobu room 30 Nov; status | Ours (basis) | Kept median (n) | Wider raw (n) | Trimmed wider < £1,000 (n): pct / vs | At q −10% vs trimmed |
|---|---|---|---|---|---|---|
| **2–3 Dec** (1n, min 1; +25% DSO) | £328 Open | **£400 card** | n = 0 | £470 (23): P43 / −15% | £382 (18): **P56 / +5%** | about £343 |
| **6–8 Dec** (2n; **now min 2, sellable**) | 276/263 = **£269.50** Open (PriceLabs uncustomized 344/334) | **£291 card** | £306 (2): **P0 / −5%** | £466 (35): P17 / −38% | **£390 (29): P21 / −25%** | about £350 |
| **12–13 Dec** (1n; **+75%, min 1, now £500**) | **£500** Open (uncustomized £383) | **£532 card** | n = 0 | £1,318 (8): P0 / −60% | £704 (2: £627, £781): P0 / −24% (thin) | about £632 |

- Numbers only under the intentional-block policy. Both orphans are now sellable after Reyhan's 29 Nov edits.
- **6–8 Dec:** the card is £291 a night all-in, 25% under the trimmed wider median and ~17% under the quality-adjusted level (£350). The Smoobu £276/£263 is 20–21% below the PriceLabs uncustomized £344/£334 with no % override on those nights (cause NOT CHECKED).
- **12 Dec at £500:** card £532 for 1 night, below both of the only two sub-£1,000 comps (£627 / £781). Evidence is thin (n 2).
- **2 Dec:** card £400 is above the trimmed median (+5%) and the quality-adjusted £343.
- **Positioning:** `quality_premium(4.38, 4.635)` = −0.102 → **−10% vs median.** The rating, not the price, is the constraint (t-p06-review-2711).
- **PriceLabs 2BR:** P25 £319, P50 £414, P75 £529, P90 £666 (n 215). Surge 26–31 Dec +29.3%.

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; NW8; reference positioning only, not mapped)

| Stay | PriceLabs room/night 30 Nov (29 Nov) | Status (min) | **Our Airbnb card all-in/night** | Card room ÷ PriceLabs | Kept median (n); pct / vs | Wider 3BR ≤1.0 km (n); pct / vs | Median-level all-in |
|---|---|---|---|---|---|---|---|
| 10–13 Dec (3n) | 318/372/381 = **£357.00** (£359.00) | Open (min 3) | **not returned** (PriceLabs room used; est. card ≈ £307 at 0.72) | – | £464 (2): P0 / −23% | £496 (4): P0 / −28% | £464–£496 |
| **12–15 Dec** (3n) | 381/337/318 = £345.33 (£346.67) | Open (min 2/3) | **£298.67** | 0.720 | £448 (2): **P0 / −33%** | £478 (4): **P0 / −38%** | £448–£478 |
| **16–20 Dec** (4n) | 435/460/506/535 = **£484.00** (£445.00) | Open (min 2/3, Reyhan) | **£386.00** | 0.720 | n = 0 | £516 (6): **P33 / −25%** | about £516 |
| **26–29 Dec, SOLD 29 Nov** (3n) | booked at 513/503/624 = £546.67; ADR **£393.60** | Booked | **≈ £443.60 (estimate: ADR + £150 ÷ 3)** | **0.720** (ADR ÷ PriceLabs at booking) | n = 0 | £696 (4): **P25 / −36%** | about £696 |
| **29–30 Dec** (1n orphan) | **£1,374** (£630); uncustomized £687 | Open (min 1; **+150%**) | **£1,140** | 0.720 | n = 0 | **n = 0** | nearest dates: 27–29 Dec £650 (4), 30 Dec–1 Jan £718 (2) |

- **The 0.72 Airbnb layer is now visible on a sale:** the 26–29 Dec booking's ADR £393.60 is exactly 0.720 × PriceLabs at the time. Against the wider 3BR median (£696, n 4) the sold stay is about **−36%**; at median level the 3 nights would have been worth about **£757 more** (estimate: (£696 − £443.60) × 3, against remaining-inventory asks).
- **29 Dec orphan:** no 3BR within 1 km is bookable for that single night (n 0). The card (£1,140) is **+59% to +75%** over the nearest-date medians; the PriceLabs price £1,374 is 2.1 × the PriceLabs 3BR P90 (£645, not same-date). **The evidence does not support +150%.** A card at the £650–£718 nearest-date medians needs a PriceLabs price of about £695–£790 (estimate: (median − £150) ÷ 0.72), i.e. roughly the uncustomized £687 plus 0–15%.
- **Open December stays stay at P0–P33, 25–38% under the median.** Without the 0.72 layer the cards would be at about median level (12–15 Dec ≈ £395, 16–20 Dec ≈ £522; estimate PriceLabs + £150 ÷ n).
- **Supported:** `quality_premium` = 0 (0 reviews) → **up to the comp median, not above**; with 0 reviews vs a kept median of 33, aim somewhat below it. `recommend` on PriceLabs occupancy (0.67 vs 0.45) → raise +10%; on the sellable count (8/20 = 40% vs 45%) → raise +5% (in line, below P50). **The lever is the Airbnb layer, not a PriceLabs rise** (unmapped flat).
- **Differentiators:** 3 bed / **2 bath**; comp bath counts NOT CHECKED (only 1548502477554034012 states 2 baths). Standouts: 6620546 (315 reviews, garden), 52560423 (379 reviews), 40810873 (penthouse, 4.95 from 91). 5 of 11 not returned today.
- **PriceLabs 3BR:** P25 £310, P50 £377, P75 £474, P90 £645 (n 149). Surge 26–31 Dec +28.6%; occupancy 27 Dec–1 Jan +23.5%.

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- **Edit 29 Nov 20:51Z (Reyhan): base 525 → 565, min 450 → 565** (max 2000 per Dispatcher). Smoobu now £565 every open night to 28 Jan except 29–31 Dec £607/£637/£633 (min 3–4). Pushed (PriceLabs refreshed 20:51:56Z). Policy wording cites a £500 minimum → **confirm or revert** for Corentin.
- **Booked:** 0% next 30 / 60 vs market 45% / 30% (pl_kpis).
- **Vs kept median (P100 on every kept stay):** 7–9 Dec +106% (6), 14–16 Dec +91% (6), 17–19 Dec +123% (5), 25–27 Dec +60% (3), 27–29 Dec +72% (2). Vs wider: 1–3 Dec +141% (9), 4–6 Dec +65% (3), 30 Dec–1 Jan £635 vs £398 (9), +59%.
- **PriceLabs neighbourhood:** 1BR P25 £150, P50 £193, P75 £235, P90 £271 (n 171). £565 = 2.08 × the 1BR P90.

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)

| Stay | Kept median (n) |
|---|---|
| 1–3 Dec | £228 (1) |
| 4–6 Dec | – (0) |
| 7–9 Dec | £218 (2) |
| 14–16 Dec | £168 (2) |
| 17–19 Dec | £230 (3) |
| 25–27 Dec | £223 (2) |
| 27–29 Dec | £262 (1) |
| 30 Dec–1 Jan | £306 (1) |

- Rating median 4.69 (54). 975294297333089697 not returned for 18 days; page live (HTTP 200), calendar NOT CHECKED, kept.

## P08 Islington: handback
- Moot under policy (last night 13 Nov). Not searched; no rows written.

## Comp tables

**Source for every comp row:**
- Airbnb public search (airbnb.co.uk), checked 2026-11-30 07:23:03–07:29:27Z.
- Nightly = total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews) and sleeps from each listing page (07:29:56–07:32:01Z). Distance in km from 17 Nov (SEG from the PriceLabs pin, 22 Nov; 1743011582189351056 from the 29 Nov search).
- (±%) is the change vs 29 Nov for the same stay. "n/a" = not returned (booked or min stay). "excluded (not open)" = at least one night booked, blocked or unbookable. "sold" = the paid price.
- Every priced row is in `data/snapshots/2026-11-30/comps.csv`.

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 30 Nov | Tue 1 Dec–Thu 3 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Tue 8 Dec–Wed 9 Dec (1n) | Mon 14 Dec–Sat 19 Dec (5n) | Wed 23 Dec–Sat 26 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Tue 29 Dec (2n) | Wed 30 Dec–Fri 1 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | £328 | n/a | n/a | £442 | n/a (was £555) | £573 | n/a (was £620) | £702 | £298 | £296 | £296 | £296 | £296 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (182) | n/a | n/a | n/a | £289 | £348 | n/a (was £418) | n/a (was £418) | £428 | £262 | £262 | £264 | £262 | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | £332 | n/a | n/a | £407 | £520 | £538 | £585 | £667 | £306 | n/a | £284 | £284 | £284 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.69 (70) | n/a (was £238) | n/a | n/a | £400 | £417 | n/a (was £438) | n/a | n/a | £438 | £438 | £438 | £438 | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | £316 | n/a | n/a | £407 | n/a | n/a | n/a | n/a | £272 | £272 | £272 | £272 | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | n/a | n/a | n/a | £360 | n/a (was £505) | n/a | n/a | £988 | £358 | n/a | £358 | £358 | £358 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.48 (29) | n/a (was £212) | n/a | n/a | £325 | £342 | n/a | n/a | n/a | £362 | £362 | £362 | n/a | £362 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (66) | £218 | n/a | £253 | £262 | £307 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.72 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £234 | £234 | £190 | £190 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (74) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £145 | n/a | n/a | n/a | £185 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.56 (41) | £206 (-5%) | n/a | n/a | n/a | £339 | n/a | n/a | n/a | £217 | n/a | n/a | £195 | £195 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £316 (5) | – (0) | £253 (1) | £380 (8) | £345 (6) | £556 (2) | £585 (1) | £684 (4) | £298 (9) | £290 (7) | £290 (8) | £278 (8) | £290 (10) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £264 (25) | £360 (2) | £316 (14) | £341 (42) | £349 (38) | £454 (22) | £585 (12) | £625 (13) | £285 (46) | £294 (41) | £295 (43) | £275 (51) | £272 (54) | |
| **Ours, room/night (status, min)** | | | | £229 Open, min 2/3 | £295 Booked, min 2 | £292 Open, min 1 | £228 Open, min 2/3 | £259 Open, min 2/3 | £274 Booked/Open, min 2/4 | £339 Booked, min 4/5 | £350 Booked, min 4 | £167 Open, min 3 | £182 Open, min 3 | £190 Open, min 3 | £168 Open, min 3 | £168 Open, min 3 | |
| **Ours, comparable basis** | | | | £338 | £414 | £485 | £292 | £348 | £389 | £464 | £477 | £267 | £284 | £294 | £268 | £268 | list = Smoobu ×1.15 (policy) + £149/n |
| **Our pct / vs kept median** | | | | P100 / +7% | excluded (not open) | P100 / +92% | P25 / -23% | P50 / +1% | excluded (not open) | excluded (not open) | excluded (not open) | P33 / -10% | P43 / -2% | P50 / +1% | P38 / -3% | P40 / -8% | |
| Our pct / vs wider median | | | | P84 / +28% | excluded (not open) | P93 / +53% | P38 / -14% | P47 / -0% | excluded (not open) | excluded (not open) | excluded (not open) | P41 / -7% | P37 / -3% | P49 / -0% | P47 / -2% | P48 / -2% | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 30 Nov | Tue 1 Dec–Thu 3 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Tue 29 Dec (2n) | Wed 30 Dec–Fri 1 Jan (2n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | £448 (-6%) | n/a | £453 | £469 | n/a | n/a | n/a | £392 | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | £465 | n/a | £620 | £620 | n/a | n/a | n/a | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.97 (30) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | £400 | n/a | n/a | £435 (-1%) | £526 (+2%) | £588 (+2%) | n/a | £407 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (32) | n/a | n/a | n/a | £384 | n/a | n/a | n/a | £805 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | n/a | n/a | £556 (+2%) | £634 (+13%) | n/a | n/a | n/a | £538 (+2%) | added 18 Nov |
| **Kept median (n)** | | | | £448 (3) | – (0) | £556 (3) | £469 (5) | £526 (1) | £588 (1) | – (0) | £467 (5) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £448 (7) | £1,048 (1) | £508 (9) | £469 (9) | £764 (2) | £588 (1) | £788 (1) | £448 (10) | |
| **Ours, room/night (status, min)** | | | | £458 Open, min 2 | £500 Booked, min 4 | £378 Open, min 2 | £390 Open, min 2 | £687 Booked, min 3 | £736 Booked, min 3 | £656 Booked, min 4 | £402 Open, min 4 | |
| **Ours, comparable basis** | | | | £448 obs | £480 | £387 obs | £396 obs | £623 | £661 | £688 | £402 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | P67 / +0% | excluded (not open) | P0 / -30% | P20 / -16% | excluded (not open) | excluded (not open) | excluded (not open) | P20 / -14% | |
| Our pct / vs wider median | | | | P57 / +0% | excluded (not open) | P11 / -24% | P11 / -16% | excluded (not open) | excluded (not open) | excluded (not open) | P30 / -10% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 30 Nov | Tue 1 Dec–Thu 3 Dec (2n) | Wed 2 Dec–Thu 3 Dec (1n) | Fri 4 Dec–Sun 6 Dec (2n) | Sun 6 Dec–Tue 8 Dec (2n) | Sat 12 Dec–Sun 13 Dec (1n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Tue 29 Dec (2n) | Wed 30 Dec–Fri 1 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.64 (14) | n/a | n/a | n/a | n/a (was £379) | n/a | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | £296 | n/a | n/a | £296 | n/a | n/a | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (62) | n/a | n/a | n/a | £315 | n/a | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | £354 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.71 (55) | n/a | n/a | n/a | n/a | n/a | n/a | £1,188 | £1,368 | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | £1,045 (-2%) | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £739) | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.62 (26) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | n/a | n/a | n/a | n/a | n/a | £502 | £597 (-17%) | £651 | Guest favourite |
| [1452940332365117153](https://www.airbnb.co.uk/rooms/1452940332365117153) | 0.43 | 5 | 4.04 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| **Kept median (n)** | | | | £325 (2) | – (0) | – (0) | £306 (2) | – (0) | £502 (1) | £1,045 (3) | £1,009 (2) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £342 (42) | £470 (23) | £1,028 (9) | £466 (35) | £1,318 (8) | £564 (30) | £835 (28) | £938 (21) | |
| **Ours, room/night (status, min)** | | | | £324 Booked/Open, min 1/3 | £328 Open, min 1 | £380 Booked, min 3 | £270 Open, min 2 | £500 Open, min 1 | £440 Blocked, min 4 | £484 Blocked, min 3/4 | £568 Blocked, min 3 | |
| **Ours, comparable basis** | | | | £333 | £400 obs | £379 | £291 obs | £532 obs | £429 | £467 | £575 | obs = own Airbnb card; sold = paid room + £129 cleaning ÷ n; else 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | excluded (not open) | n = 0 | excluded (not open) | P0 / -5% | n = 0 | excluded (not open) | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | excluded (not open) | P43 / -15% | excluded (not open) | P17 / -38% | P0 / -60% | excluded (not open) | excluded (not open) | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 30 Nov | Tue 1 Dec–Thu 3 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Thu 10 Dec–Sun 13 Dec (3n) | Sat 12 Dec–Tue 15 Dec (3n) | Wed 16 Dec–Sun 20 Dec (4n) | Fri 25 Dec–Sun 27 Dec (2n) | Sat 26 Dec–Tue 29 Dec (3n) | Sun 27 Dec–Tue 29 Dec (2n) | Tue 29 Dec–Wed 30 Dec (1n) | Wed 30 Dec–Fri 1 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.89 (44) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | £347 | n/a | £362 (-3%) | £349 | n/a | n/a | n/a | n/a | n/a | n/a | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (379) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.8 (25) | n/a | n/a | £566 (-2%) | £547 (-2%) | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | £417 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.81 (26) | £584 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | £360 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (19) | £322 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £360 (5) | – (0) | £464 (2) | £448 (2) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £360 (9) | – (0) | £496 (4) | £478 (4) | £516 (6) | £600 (3) | £696 (4) | £650 (4) | – (0) | £718 (2) | |
| **Ours, room/night (status, min)** | | | | £310 Blocked, min 2 | £404 Blocked, min 3 | £357 Open, min 3 | £345 Open, min 2/3 | £484 Open, min 2/3 | £534 Booked, min 3/4 | £596 Booked, min 2/3 | £614 Booked, min 2/3 | £1,374 Open, min 1 | £580 Booked, min 4 | |
| **Ours, comparable basis** | | | | £310 | £404 | £357 | £299 obs | £386 obs | £534 | £444 sold | £614 | £1,140 obs | £580 | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); else PriceLabs room, cleaning not added |
| **Our pct / vs kept median** | | | | excluded (not open) | excluded (not open) | P0 / -23% | P0 / -33% | n = 0 | excluded (not open) | n = 0 | excluded (not open) | n = 0 | excluded (not open) | |
| Our pct / vs wider median | | | | excluded (not open) | excluded (not open) | P0 / -28% | P0 / -38% | P33 / -25% | excluded (not open) | P25 / -36% | excluded (not open) | n = 0 | excluded (not open) | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 30 Nov | Tue 1 Dec–Thu 3 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Tue 29 Dec (2n) | Wed 30 Dec–Fri 1 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | n/a (was £158) | n/a | n/a | £252 | £252 | n/a | n/a | n/a | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | n/a | n/a | n/a (was £352) | £352 | n/a (was £352) | £352 | £352 | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (19) | n/a | n/a | £246 | n/a (was £246) | £253 | £334 | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.77 (47) | n/a | n/a | £302 | £302 | £302 | £352 | n/a | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | n/a | n/a | £302 | £302 | n/a | n/a | £302 | n/a | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | n/a | n/a | n/a | £290 | £290 | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | n/a | £402 | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (21) | n/a | n/a | £218 | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (20) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (16) | n/a | n/a | £241 | £241 | £241 | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.85 (13) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | – (0) | – (0) | £274 (6) | £296 (6) | £253 (5) | £352 (3) | £328 (2) | – (0) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £234 (9) | £342 (3) | £302 (18) | £252 (27) | £285 (19) | £352 (13) | £332 (17) | £398 (9) | |
| **Ours, room/night (status, min)** | | | | £565 Open, min 3 | £565 Open, min 4 | £565 Open, min 3 | £565 Open, min 3 | £565 Open, min 3/4 | £565 Open, min 4 | £565 Open, min 3/4 | £635 Open, min 3 | |
| **Ours, comparable basis** | | | | £565 | £565 | £565 | £565 | £565 | £565 | £565 | £635 | Smoobu room |
| **Our pct / vs kept median** | | | | n = 0 | n = 0 | P100 / +106% | P100 / +91% | P100 / +123% | P100 / +60% | P100 / +72% | n = 0 | |
| Our pct / vs wider median | | | | P100 / +141% | P100 / +65% | P100 / +87% | P100 / +124% | P100 / +98% | P100 / +60% | P100 / +70% | P100 / +59% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 30 Nov | Tue 1 Dec–Thu 3 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Tue 29 Dec (2n) | Wed 30 Dec–Fri 1 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | n/a (was £186) | n/a | n/a | £158 (-4%) | £176 | £206 | n/a | n/a | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.94 (54) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | n/a | £208 (-3%) | n/a (was £206) | £233 (-1%) | £240 | £262 (-1%) | £306 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.69 (65) | n/a | n/a | n/a | £178 (-1%) | n/a | n/a | n/a | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.43 (171) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.76 (29) | £228 | n/a | £228 | n/a | £230 (+1%) | n/a | n/a | n/a | none listed |
| **Kept median (n)** | | | | £228 (1) | – (0) | £218 (2) | £168 (2) | £230 (3) | £223 (2) | £262 (1) | £306 (1) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £205 (3) | – (0) | £228 (5) | £178 (5) | £200 (7) | £282 (10) | £250 (1) | £330 (3) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted, not bypassed). P11 is compared at list price (Smoobu × 1.15 per policy, × 1.10 shown alongside) + £149 ÷ n, not at the promoted price a guest sees.
- **SEG 26–29 Dec booking:** channel NOT CHECKED (flat unmapped, not in `reservations.csv`); "Airbnb" is an inference from the exact 0.720 ratio. The £150 cleaning in the £443.60 all-in is the channel lane's inferred figure (estimate). The ~£757 shortfall is an estimate against remaining-inventory asks (wider n 4, kept n 0).
- **SEG 29 Dec:** no same-night comp (n 0 kept and wider); judged against adjacent stays and the PriceLabs 3BR band (not same dates). Why +150% shows as 2.0 × the uncustomized £687 is NOT CHECKED.
- **SEG 10–13 Dec:** our card was not returned today (returned yesterday); PriceLabs room used, card value ≈ £307 is an estimate.
- **P06 6–7 Dec:** Smoobu £276/£263 vs uncustomized £344/£334 (−20%) with no % override — cause NOT CHECKED. 12–13 Dec trimmed n is 2. The 0.83 derived factor for P06 non-observed stays is inferred.
- **Comp activity / calendars: NOT CHECKED** for 20 kept ids not returned on any stay today (P05 1, P06 6, P14 3, P17 3, SEG 5); all pages HTTP 200, none replaced. P05 912053248917940403 missing 11 days, P17 975294297333089697 18 days.
- **Thin samples:** P11 8 Dec kept n 1; P05 1–3 and 7–9 Dec kept n 3; SEG kept n 0–2 on every open stay; P14 25–29 Dec n 2–3; P17 n 0–3.
- **Wider set** is not filtered to at least 10 reviews. Whether Airbnb comp prices include VAT is NOT CHECKED.
- **P14:** whether the £565 min/base change was agreed with Corentin is NOT CHECKED (only the log entry). Max £2,000 is the Dispatcher's figure, not re-read.
- **PriceLabs percentiles** are Nearby Listings summary-table room prices for an unspecified window, not the same dates (30 Nov):

| Listing | Band | P25 / P50 / P75 / P90 (n) |
|---|---|---|
| P05 | 4BR | 457 / 570 / 685 / 1,161 (93) |
| P06 | 2BR | 319 / 414 / 529 / 666 (215) |
| P11 | 2BR | 232 / 293 / 325 / 372 (172) |
| SEG | 3BR | 310 / 377 / 474 / 645 (149) |
| P14 | 1BR | 150 / 193 / 235 / 271 (171) |

  `market.csv` belongs to the market agent; nothing was written to it.
- **P17** is not in PriceLabs or Smoobu. **P08** is a handback and was not searched.
