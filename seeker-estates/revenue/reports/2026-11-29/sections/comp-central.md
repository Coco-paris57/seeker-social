# Competitor positioning: CENTRAL/NORTH (D = 2026-11-29)

**Method**
- **Policy read first** (`data/policy.json`). Not raised again: the P06 intentional blocks (P06 gets numbers only), the P14 special setup (numbers only), the Booking.com Visibility Booster, promotion stacking, the 15%/20% stay discounts, the Booking.com +15% markup with derived rate plans, and the P08 handback (last night 13 Nov; moot, not searched).
- **Comp ids: the same as yesterday, with one replacement.**
  - SEG **11056472** now returns **HTTP 410** (listing gone, so inactive). It was replaced by **[1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056)**: 3 bed, sleeps 7, 4.95 from 19 reviews, 0.92 km, Superhost. It was returned in today's 16–20 Dec search, so it is active.
    - Rejected candidates: 1557455272475966400 and 1283336868206417586 sleep 8 (outside ±1). 1721776831027957904, 1724914983670402382, 1297224538939171267 and 1776901964714868561 have fewer than 10 reviews.
  - Sets: P05 6, P06 12, P11 12, P14 12, P17 7, SEG 11.
  - The other 59 comp pages and our 3 Airbnb pages returned **HTTP 200** (checked 2026-11-29 07:31:26–07:33:09Z; replacement checks 07:33:29–07:33:46Z). Every kept comp has at least 12 reviews.
  - New reviews overnight: 1315177393080154583 (25 → 26), 1452940332365117153 (27 → 28), 1459390808864489268 (13 → 14) and P17's 1537937424523813717 (64 → 65).
  - **Ratings:** P06 is still **4.38 (13)** and P05 **4.79 (39)**. SEG ([1823298025501355473](https://www.airbnb.co.uk/rooms/1823298025501355473)) still has **0 reviews**.
  - **Not returned on any stay today:**
    - P05: 912053248917940403 (**10th day**)
    - P11: 1090528454481682946, 654396087724294901, 1515051936255130803
    - P06: 1420126228540342938, 1315177393080154583, 1018722159796386217
    - P14: 1075245497252121738, 1659680062193836633, 1595613237427991150
    - P17: 1182369331195783741, 1242000869201075198, 975294297333089697 (**17th day**)
    - SEG: 1633989864851131941, 6620546, 1548502477554034012, 52560423, 897028868119653426
  - Their pages are live (HTTP 200). Calendars were not read, so "bookable in the next 60 days" is **NOT CHECKED** for them. None was replaced.
- **Searches:** 53 public Airbnb map searches (airbnb.co.uk; 359 result pages; 4,524 cards), **checked 2026-11-29 07:20:39–07:31:14Z**. No parse failure and no bot challenge. Same boxes, filters and search parameters as yesterday. "Wider" means the same bedroom count, rated, within 1.25 km (SEG 1.0 km). It is **not filtered to at least 10 reviews**.
- **Stays priced for every comp and for us:**
  - Default stays: Fri 4–Sun 6 Dec, Tue 1–Thu 3 Dec, and **Tue 29–Thu 31 Dec (D+30)**. Fri 25–Sun 27 and Sun 27–Tue 29 Dec are kept for the trend.
  - Requested stays:
    - P11: 30 Nov–4 Dec; **4–8 Dec as sold**; 8–9 Dec; darts 14–19 Dec; 23–26 Dec; 29–31 Dec
    - P05: **30 Nov–3 Dec**; 7–9 Dec; 13–15 Dec; Valentine's 13–17 Feb
    - P06: 2–3 Dec; **6–8 Dec** and **12–13 Dec** (the orphans); 8–12 Dec as sold
    - SEG: open December stays 10–13, 12–15 and 16–20 Dec, plus 26–30 Dec
    - P14 and P17: 7–9, 14–16 and 17–19 Dec
- **Our prices:**
  - From `data/snapshots/2026-11-29/prices.csv`, with booked/open status from `reservations.csv`.
  - **Today Smoobu = PriceLabs on every P05/P06/P11 night** (pushed 06:38Z; P11 07:07Z).
  - **Our own Airbnb cards are the comparable ("obs") for P05, P06 2 Dec and SEG, as the brief asks.**
    - P05 card room = **0.765 × Smoobu** on all three December stays, for example 30 Nov–3 Dec: (£1,170 − £195) ÷ 3 = £325 = 0.765 × £424.67. Feb is 0.880.
    - SEG card room (ex £150) = **0.71–0.77 × PriceLabs**.
  - P05 13–17 Feb: PriceLabs `get_listing_prices` today (refreshed 29 Nov 06:38:48Z).
- **Price basis:**
  - Comps: Airbnb total ÷ nights, after offers, cleaning included, taxes excluded.
  - P11: list all-in = Smoobu × 1.15 + £149 ÷ n. P11 sold 4–8 Dec = reservation total ÷ 4 (treated as all-in; the cleaning split is NOT CHECKED). Booking.com live prices are **NOT CHECKED** (AWS WAF; not attempted).
  - P14: Smoobu room.
- **PriceLabs (read-only, 10 calls, strictly one per message):**
  - `get_user_logs` (listing, 28–29 Nov)
  - `get_listing_date_overrides` (P11, P05, P06)
  - `get_listing_prices` (P05, 12–17 Feb)
  - `get_neighbourhood_data` (P05, P06, P11, SEG, P14)
  - All returned 200. No write tool was used and no sync was triggered.
- **Rows written:** `data/snapshots/2026-11-29/comps.csv` already existed (copied forward by another agent). Under `flock .comps.csv.lock` I appended **742 rows**:
  - 117 kept, 580 wider and 45 `:ours`
  - 99 of the rows are `SEG*`
  - The file went from 32,835 to 33,577 data rows, all with 11 fields.
  - No guest data and no booking references. `adults=` in the source text is the search parameter.

## Overnight: edits and price moves
- **Listing log, 28–29 Nov (`get_user_logs`): 7 entries, all by Reyhan. None is on P05, P06, P11 or P14.**
  - **SEG (3588993), 28 Nov 20:46–20:47Z:**
    - 13–16 Dec min 2 (no % change)
    - 26 Dec min 3
    - **27 Dec min 3 (was 7)**
    - 28 Dec **+5%**, min 2
    - The +5% shows in the prices: 28 Dec went from £593 to £624. The 27 Dec min-7 block on short arrivals into the surge, flagged yesterday, is gone.
  - East lane (reported only): P13 3064856 13–21 Dec min 3 at 08:55Z, copied to 3090701 and to the Vrbo copy.
- **Overrides:**
  - **Reyhan's 27 Nov P05 discounts are all still live:**
    - 29 Nov–2 Dec −10%
    - 4–31 Jan −10%
    - 1–28 Feb −8%
  - **P06 3–13 Dec −2%** is still live, and so is the 2 Dec +25% (min 1).
  - **P11 is unchanged:**
    - 8 Dec +50% (min 1)
    - darts 14–18 Dec min 2 only
    - 23–25 Dec min 2 only
    - **29–31 Dec −2% (min 4)**, last edited 9 Sep
  - **Reyhan's earlier items: none reverted.**
- **Causes of the price moves in my lane: no listing edit and no override change, so these are the PriceLabs engine.** The uncustomized price moved in the same direction each time.
  - **P11 29–31 Dec:** 446/447/448 → **389/350/350** (−13% to −22%). 1 Jan went 402 → 320 and 2 Jan 313 → 256. The uncustomized price fell too (29 Dec £456 → £384).
    - **All of these nights are booked** (Booking.com 26 Dec–3 Jan, made 21 Sep). **There is no revenue effect.**
  - **P11 January is open again:** 3–28 Jan, all 26 nights available today. Yesterday 23 nights from 5 Jan were Blocked and 3–4 Jan were unbookable (t-p11-block2029-2311).
    - January prices fell about 17–20% with the opening, for example 15 Jan £228 → £189 (uncustomized £248 → £204).
    - Who removed the block is NOT CHECKED: it is not in the listing log.
  - **P11 open December nights:** −£55 over 13 nights.
    - 14 Dec 208 → 197, 17 Dec 241 → 232, 18 Dec 302 → 288
    - 30 Nov 211 → 218
    - **Darts average £237.60 → £231.00**
    - 23–25 Dec £264.67 → £261.00
  - **P05:**
    - **14 Dec 486 → 392** (−19%; uncustomized £563 → £472). The 14 Dec override is min 2 only.
    - 29 Dec 2172 → 2606: the +300% orphan DSO is unchanged, and uncustomized rose £877 → £966.
    - 30 Nov–2 Dec 429/432/442 → 421/425/428.
  - **SEG:** 14 Dec 384 → 319 (uncustomized £376 → £310). 4–5 Jan +23%. The other nights moved −£5 to +£14.
  - **P14:** 28 Dec 516 → 450, 29–31 Dec −£11 to −£37. Numbers only.
  - **P06:** 2 Dec 328 → 327 only.
- **Bookings:**
  - **P11: Booking.com 5–8 Dec (£656.07) cancelled and Booking.com 4–8 Dec (£841.99, made 28 Nov) confirmed.** PriceLabs now shows 4 Dec "Booked (Check-In)" with ADR £175.42 (= £841.99 ÷ 4 ÷ 1.20).
  - **8 Dec is still an open 1-night gap** at +50%, min 1, between the 8 Dec check-out and the 9 Dec check-in. **t-p11-8dec-orphan is not closed** by the rebooking: the old 5–8 Dec stay also ended on 8 Dec.
  - **P06 8–12 Dec is now registered in PriceLabs** (8 Dec Booked, ADR £237.15).
  - **P06 6–7 and 12 Dec** show `unbookable: 1` (orphans that cannot sell at min 3). That is policy territory: numbers only.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept, open/sold stays | Rating ours vs kept median; review gap | Booked vs market, next 30 / 60 | Supported positioning |
|---|---|---|---|---|---|
| **P05 4BR** | 6 (3–5) | **7–9 Dec P0 / −29%** (wider P12 / −21%); **13–15 Dec P20 / −15%** (wider P10 / −15%); **Valentine's 13–17 Feb P20 / −14%** (wider P30 / −10%); **30 Nov–3 Dec P33 / −8%** (wider P14 / −9%); 1–3 Dec P33 / −9% | **4.79 (39)** vs 4.50 (17); **+22 reviews** | **70.0% (21/30) vs 50%**; 43.3% (26/60) vs 37% (PriceLabs 73% / 45%) | `quality_premium` **+0.116, so +12% vs median.** `recommend` → **raise +21.6%** at every open stay. Supported Smoobu room: **30 Nov–3 Dec £535–£542** (now £424.67), **7–9 Dec £585–£664** (now £379.00), **13–15 Dec £557** (now £394.00), **13–17 Feb £513–£537** (now £402.50). Median-level room: £470–£477 / £511–£582 / £485 / £454–£475. **Reyhan's 27 Nov edits (−10% / −10% / −8%) are still live: confirm or revert.** |
| **P11 2BR** | 12 (0–8) | **Darts 14–19 Dec P25 / −22%** (wider P42 / −9%); **23–26 Dec P50 / −8%** (wider P53 / 0%); **4–8 Dec as sold: kept n 0, wider P0 / −36% (n 3)**; 8 Dec P100 / +92% (n 1; **wider P92 / +56%**); 30 Nov–4 Dec P100 / +3% (n 2; wider P72 / +7%); 1–3 Dec P100 / +43% (wider P83 / +32%); 29–31 Dec booked (P33 / −24% on list, for reference) | Booking.com only vs kept Airbnb 4.655 (37): not comparable, gap NOT CHECKED | **Smoobu count 56.7% (17/30) vs 49%; PriceLabs 43% (was 53%)**; 36.7% (22/60) vs 35% (PriceLabs 68%) | `quality_premium` 0, so **0% vs median on list all-in.** `recommend` on the Smoobu count (+8 pts) → **raise +5% on the darts (to about £243 room)**; hold 23–26 Dec, 30 Nov–4 Dec and 1–3 Dec. On PriceLabs occupancy (−6 pts) it returns fix-listing / lower −7%: see the P11 section. **8 Dec: the evidence supports dropping the +50% (list £485 vs wider £310).** |
| **SEG 3BR** (reference) | 11 (0–2) | **On our own Airbnb card (all-in): 10–13 Dec P0 / −35%** kept (n 2), **P0 / −40% wider** (n 4); **12–15 Dec P0 / −31%**, −37% wider; **16–20 Dec P0 / −32% wider** (n 7); **26–30 Dec P20 / −36% wider** (n 5) | **0 reviews** vs 4.88 (33); −33 reviews | 26.3% (5/19 sellable) vs 44%; PriceLabs 60% / 38% vs 44% / 31% | `quality_premium` 0 (no rating), so **up to the median, not above.** The gap is mainly the Airbnb layer: card room = **0.71–0.77 × PriceLabs**, with an 17–19% strikethrough on 10–13, 16–20 and 26–30 Dec. Median-level all-in: 10–13 Dec £476–£514 (card £311), 12–15 Dec £455–£502 (£316), 16–20 Dec £520 (£355), 26–30 Dec £694 (£443). With 0 reviews, aim below the median. |
| **P06 2BR** (numbers only) | 12 (0–4) | 2 Dec card £400: wider P40 / −15%, **trimmed P50 / 0%** (n 20); **8–12 Dec as sold P0 / −33%** kept (n 2), **P5 / −39% trimmed** (n 43); 6–8 Dec orphan (unbookable at min 3) P0 / −10% kept, P21 / −37% trimmed; 12–13 Dec orphan: kept n 0, trimmed n 2 | **4.38 (13)** vs 4.635 (27); −14 reviews | 90.9% (10/11 sellable) vs 50%; PriceLabs 87% / 93% | `quality_premium` **−0.102, so −10% vs median.** Policy: numbers only. |
| P08 2BR | not searched | n/a | – | handback (last night 13 Nov) | Moot (policy). |
| P14 1BR | 12 (0–7) | P100 on every kept stay | not on Airbnb; kept median 4.885 (20.5) | 0% vs 46% / 31% | Numbers only (special setup): **+28% to +186% vs kept median, +28% to +97% vs wider.** PriceLabs 1BR P50 £191, P90 £272 (n 170). |
| P17 1BR | 7 (0–3) | n/a | kept median 4.69 (54) | n/a | Not in PriceLabs or Smoobu: reference set only. |

**Day-on-day (same kept ids, same stays):**
- **P05:** our cards fell or held while the comps held, so the gaps widened again.
  - **7–9 Dec:** card £391.00 → £387.50. The kept median rose £506 → £542 because 1639043256346803626 (£384) was not returned. We went from **P25 / −23% to P0 / −29%**. On the same three comps the gap was −30% yesterday.
  - **13–15 Dec:** card **£438 → £399** (the 14 Dec engine cut from £486 to £392). The kept median fell £522 → £469 because 1639043256346803626 came back at £384. We are at −15% (yesterday −16%).
  - **Valentine's:** card £405 → £403; median £467 unchanged; −13% → −14%. This is the **7th day at or below P40**.
  - **30 Nov–3 Dec is the new gap** (the 29 Nov arrival did not sell), at −8% vs kept and −9% vs wider.
- **P11:**
  - Darts: list £303.04 → £295.45 on an unchanged kept median (£380, n 8). We went **P25 / −20% → P25 / −22%**, the **5th day below P30**.
  - 23–26 Dec: the kept median fell £417 → £382 because 1480693526878012391 came back at £342. We moved **P43 / −15% → P50 / −8%**.
  - 1–3 Dec: the kept median fell £329 → £238 because 1159915905276842600 cut from £338 to £238 (−30%) and 1480693526878012391 from £262 to £212. We are now P100 / +43%.
- **SEG (card, all-in):** 10–13 Dec £309.67 → £310.67 (kept £478 → £476); 26–30 Dec £438.50 → £443.25 (wider £749 → £694).
- **P06:** 2 Dec card unchanged at £400; trimmed wider £423 → £402 (−5% → 0%).
- **P14 (kept median):**

| Stay | 28 Nov | 29 Nov |
|---|---|---|
| 14–16 Dec | £271 | £290 |
| 25–27 Dec | £344 | £352 |
| 27–29 Dec | £352 | £328 |
| 1–3 Dec | £202 | £158 (n 1) |

- **P17:** 7–9 Dec £226 → £222, 17–19 Dec £202 → £232.

## P11 Camden (3064196; Booking.com only)

| Stay | Ours room avg 29 Nov (28 Nov) | List all-in ×1.15 (×1.10) | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs | Median-level Smoobu room* kept / wider |
|---|---|---|---|---|---|---|
| 30 Nov–4 Dec (4n, min 2; checks in tomorrow) | £236.75 (£238.25) | £309.51 (£297.68) | £300 (2) | P100 / +3% | £288 (18); P72 / +7% | £229 / £218 |
| 1–3 Dec (midweek) | £231.00 (£236.00) | £340.15 (£328.60) | £238 (5) | P100 / +43% | £258 (30); P83 / +32% | £142 / £160 |
| **4–8 Dec, SOLD 28 Nov** | Smoobu 292/298/243/245 (28 Nov: 293/302/246/250 = £1,091) | **£210.50 paid all-in** (£841.99 ÷ 4) | n = 0 (all 12 kept comps unavailable) | – | £331 (3); **P0 / −36%** | – |
| **8 Dec** (1n, min 1; +50% DSO) | £292 (£297) | £484.80 (£470.20) | £253 (1) | P100 / +92% | £310 (13); **P92 / +56%** | £90 / £140 |
| **14–19 Dec, darts** (5n, min 2) | **£231.00** (£237.60) | £295.45 (£283.90) | **£380 (8)** | **P25 / −22%** | £325 (45); P42 / −9% | **£304 / £257** |
| **23–26 Dec** (3n, min 2) | £261.00 (£264.67) | £349.82 (£336.77) | £382 (8) | **P50 / −8%** | £348 (47); P53 / 0% | £289 / £259 |
| 29–31 Dec (D+30; booked 26 Dec–3 Jan) | £369.50 (£446.50) | £499.42 | £660 (3) | excluded (booked); list P33 / −24% | £604 (14) | – |

\* Median-level Smoobu room = (median − £149 ÷ n) ÷ 1.15: the Smoobu rate whose Booking.com list price plus cleaning equals the comp median, before stacked promotions (policy).

- **4–8 Dec as sold:**
  - The paid all-in is £210.50 a night. Only 3 wider comps were still bookable for those 4 nights (£227 / £331 / £359), and none of the 12 kept comps was. That points to high demand, but n 3 is thin.
  - It is **£77.18 per £100 of the 28 Nov Smoobu rate**, and 60.0% of list all-in (£1,091 × 1.15 + £149 = £1,403.65).
  - The gap below 1.2 × price is explained by stacked promotions (policy). Its size is for the channel lane: whether the +15% markup showed is NOT CHECKED here.
- **Darts 14–19 Dec is the clearest gap for the 5th day:** −22% vs kept, −9% vs wider.
  - Overnight the engine took the darts room from £237.60 to £231.00.
  - Supported: **+5%, to about £243 room** (the `recommend` step). The median-level room is £257–£304.
  - Policy: Corentin asked on 24 Oct to leave the darts override as it is (min 2 only). Reported as fact, not re-raised.
- **23–26 Dec is at the median** (P50 kept, P53 wider): **hold.**
- **8 Dec (t-p11-8dec-orphan) is not fixed.**
  - It is still a 1-night gap at +50% (min 1): list £484.80 vs wider median £310 (n 13), P92.
  - Without the +50%, list would be about £373 (estimate: £292 ÷ 1.5 × 1.15 + £149), which is still above the wider median.
  - **The evidence supports removing the +50%.** The median-level room is about £140; the £149 cleaning dominates a 1-night stay.
- **30 Nov–4 Dec and 1–3 Dec are above the median** (+7% to +32% vs wider). **Hold.**
- **Positioning:** `quality_premium` = 0 (no Booking.com review data).
  - **Occupancy sources disagree today:** my Smoobu count is 17/30 = 56.7%; `pl_kpis` shows 43% (yesterday both were 53%).
  - On the Smoobu count, `recommend` gives raise +5% below P50 and hold at P50 and above.
  - On 43% vs 49%, it gives fix-listing at or below P75 and lower −7% above P75 (30 Nov–4 Dec vs kept, 1–3 Dec, 8 Dec).
  - **Supported: the comp median (0%) on list all-in.** The PriceLabs occupancy figure needs checking (pricelabs lane).
- **Differentiators:** our flat is a basement with a patio and no lift. Among the comps, 4 of 12 have a lift and 3 a balcony or terrace. 2557770 has 182 reviews. 654396087724294901 is a Superhost (not returned).
- **PriceLabs 2BR:** P25 £232, P50 £293, P75 £329, P90 £391 (n 172). Surge 26–31 Dec +43.6%. Occupancy 6–8 Dec 61.8% (+9.5%).

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Gap (stay) | Smoobu room/night 29 Nov (28 Nov); min | Ours, Airbnb card all-in/night (28 Nov) | Kept median (n) | Pct / vs median | Wider 4BR ≤1.25 km (n) | +11.6% supported → Smoobu room; median-level |
|---|---|---|---|---|---|---|
| **30 Nov–3 Dec** (3n, min 3; **Reyhan −10% DSO**) | 421/425/428 = **£424.67** (£436.25 for the 4n stay); uncustomized 30 Nov £338 | **£390.00** (card £1,170, strikethrough £1,342) | £425 (3) | P33 / −8% | £430 (7): **P14 / −9%** | **£535 (kept) / £542 (wider)**; median-level £470 / £477 |
| 1–3 Dec (midweek; inside the gap) | £426.50 (£437.00) | £423.77 derived (card not returned: min 3) | £465 (3) | P33 / −9% | £465 (7): P14 / −9% | (inside the gap) |
| **7–9 Dec** (min 2; −1% DSO) | 385/373 = **£379.00** (£383.50) | **£387.50** (£391.00) | **£542 (3)** | **P0 / −29%** | £488 (8): P12 / −21% | **£664 (kept) / £585 (wider)**; median-level £582 / £511 |
| **13–15 Dec** (min 2) | 396/392 = **£394.00** (£445.00) | **£399.00** (£438.00); strikethrough £452.50 | £469 (5) | **P20 / −15%** | £469 (10): P10 / −15% | **£557**; median-level £485 |
| **13–17 Feb, Valentine's** (4n, min 4; **Reyhan −8% DSO**) | PriceLabs `price` 419/398/394/399 = **£402.50** (£404.75); user_price £404.75; uncustomized £451.25 | **£403.00** (£405.00); strikethrough £451.25 | **£467 (5)** | **P20 / −14%** | £448 (10): P30 / −10% | **£513–£537**; median-level **£454–£475** |

- **P05 is booked 20 points above the market (70% vs 50%) yet priced at P0–P33 on every open stay**, with the best rating in its set.
- **30 Nov–3 Dec checks in tomorrow** at −8% to −9%. Reyhan's −10% is still live on 30 Nov–2 Dec. Without it the room would be about £472 (estimate: £424.67 ÷ 0.90), which is median level and still below the supported £535–£542. **Confirm or revert** (against "cut PriceLabs discounts").
- **13–15 Dec lost £51 a night overnight** (14 Dec £486 → £392, engine; uncustomized £563 → £472, "Low Demand"). The card is now **£399 vs £469 kept**.
- **Valentine's 13–17 Feb:** the 15 Nov Airbnb booking for exactly these dates (£1,219.98) is cancelled in Smoobu. The stay is open at **£402.50, 10.8% under the uncustomized £487/441/433/444** (mean £451.25; 28 Nov: 11.1%). That is Reyhan's −8% plus the stay pricing.
- The cards follow Smoobu (0.765 × Smoobu + £195 ÷ n). PriceLabs = Smoobu today, so no push gap remains.
- 21 Dec (£2,163, 1n) and 29 Dec (£2,606, 1n) are +300% DSO orphans (open action a-p05-dec). Not raised as new.
- **Positioning:** `quality_premium(4.79, 4.50)` = +0.116. `recommend(0.70, 0.50, 0.00–0.33, 0.116)` → **raise +21.6%**. **Supported: +12% vs median.**
- **Differentiators:**
  - Quality peers: 912053248917940403 (4.97, Superhost, lift, park view; not returned for the 10th day) and 1639043256346803626 (4.91, Superhost, terrace, parking).
  - The cheap end is rated well below us: 1610095240357069208 (4.15) and 1363636555926649515 (3.93).
  - Ours: Abbey Road location. Parking or a terrace is NOT CHECKED.
- **PriceLabs 4BR:** P25 £456, P50 £573, P75 £685, P90 £1,147 (n 93). Surge 26–31 Dec +29.9%. Occupancy +25.5% on 28–31 Dec.

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): numbers only (policy)

| Stay | Smoobu room 29 Nov; status | Ours (basis) | Kept median (n) | Wider raw (n) | Trimmed wider < £1,000 (n): pct / vs | At q −10% vs trimmed |
|---|---|---|---|---|---|---|
| **2–3 Dec** (1n, min 1; +25% DSO) | £327 Open | **£400 card** | n = 0 | £470 (25): P40 / −15% | **£402 (20): P50 / 0%** | about £361 |
| **6–8 Dec** (2n orphan) | 270/257 = £263.50; **PriceLabs unbookable** (min 3) | £283 derived (0.83 × Smoobu + £129 ÷ 2) | £315 (3): P0 / −10% | £478 (32) | £453 (29): P21 / −37% | about £407 |
| **12–13 Dec** (1n orphan) | £280; **unbookable** (min 3) | £361 derived | n = 0 | £1,297 (8) | £713 (2): thin | – |
| 8–12 Dec, **SOLD 27 Nov** | 293/338/330/362 (booked) | **£269.40 paid all-in** (room £237.15) | £403 (2): P0 / −33% | £489 (46) | **£445 (43): P5 / −39%** | about £400 |

- These are numbers only, under the intentional-block policy. 6–7 and 12 Dec cannot sell at min 3. Opening them is Corentin's call, so it is not raised.
- **2 Dec is at the trimmed median** (the £400 card vs £402) and above the quality-adjusted level (about £361).
- **8–12 Dec** sold at P5 / −39% vs the trimmed wider median (yesterday −45%). The quality-adjusted market was about £400 all-in, so the shortfall is about £520 over 4 nights (estimate; down from £700–£890 yesterday because the remaining asks fell). The booking is now in PriceLabs.
- **Positioning:** `quality_premium(4.38, 4.635)` = −0.102. **Supported: −10% vs median.** The rating, not the price, is the constraint (t-p06-review-2711).
- **PriceLabs 2BR:** P25 £320, P50 £414, P75 £530, P90 £665 (n 217). Occupancy on 6 Dec is 63.7% (+10.2%). Surge 26–31 Dec +29.4%.

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; NW8; reference positioning only, not mapped)

| Stay | PriceLabs room/night 29 Nov (28 Nov) | Status (min) | **Our Airbnb card all-in/night** (strikethrough) | Card room ÷ PriceLabs | Kept median (n); pct / vs | Wider 3BR ≤1.0 km (n); pct / vs | Median-level all-in |
|---|---|---|---|---|---|---|---|
| **10–13 Dec** (3n) | 322/373/382 = **£359.00** (£360.33) | Open (min 3) | **£310.67** (£376.00) | 0.726 | £476 (2): **P0 / −35%** | £514 (4): **P0 / −40%** | £476–£514 |
| 12–15 Dec (3n) | 382/339/319 = £346.67 (£369.00) | Open (min 2/3; 13–16 Dec min 2 from Reyhan) | **£315.67** (none) | 0.766 | £455 (2): P0 / −31% | £502 (4): P0 / −37% | £455–£502 |
| **16–20 Dec** (4n) | 400/422/466/492 = **£445.00** (£441.25) | Open (min 2/3) | **£355.00** (£434.25) | 0.713 | n = 0 | £520 (7): **P0 / −32%** | about £520 |
| **26–30 Dec** (4n) | 513/503/624/630 = **£567.50** (£556.75) | Open (min 2–4; **27 Dec now min 3**) | **£443.25** (£544.75) | 0.715 | n = 0 | £694 (5): **P20 / −36%** | about £694 |
| 29–31 Dec (D+30) | 630/583 | 29 Open, 30 Booked | – | – | n = 0 | £718 (2) | excluded |

- **Every open December stay is at P0–P20 and 31–40% under the comp median.** The Airbnb layer is most of it: card room (ex £150 cleaning) = **0.71–0.77 × PriceLabs**, with a 17–19% strikethrough on three of the four stays. Without the offer the cards would still be −17% to −27% (£376–£545 a night).
- **Reyhan's 28 Nov edits fixed the 27 Dec min-7 issue** (now min 3) and added +5% on 28 Dec. The 26–30 Dec card rose £438.50 → £443.25.
- **Supported:** `quality_premium` = 0 (0 reviews), so **up to the comp median, not above.** With 0 reviews against a kept median of 33, aim below it.
  - `recommend` on PriceLabs occupancy (0.60 vs 0.44) → raise +10%. On the booked-only count (5/19 = 26% vs 44%) → fix-listing.
  - **The lever is the Airbnb layer, not a PriceLabs rise** (unmapped flat).
- **Kept set change:** 11056472 (HTTP 410) out, 1743011582189351056 in.
- **Differentiators:** SEG is 3 bed / **2 bath**. Comp bath counts are NOT CHECKED; only 1548502477554034012 states 2 baths. Standouts: 6620546 (315 reviews, garden), 52560423 (378 reviews), 40810873 (penthouse, 4.95 from 91 reviews). 5 of the 11 were not returned today.
- **PriceLabs 3BR:** P25 £312, P50 £377, P75 £475, P90 £644 (n 149). Surge 27–31 Dec +30.2%. Occupancy +22.6% on 27 Dec–1 Jan.

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- **Smoobu 29 Nov:** £450 every night to 28 Dec (28 Dec was £516). 29–31 Dec £564 / £592 / £588 (min 3–4). No P14 edit in the log.
- **Booked:** 0% next 30 / 60 vs market 46% / 31% (pl_kpis).
- **Vs kept median (P100 on every kept stay):**

| Stay | vs kept median (n) |
|---|---|
| 1–3 Dec | +186% (1) |
| 7–9 Dec | +49% (6) |
| 14–16 Dec | +55% (7) |
| 17–19 Dec | +66% (6) |
| 25–27 Dec | +28% (3) |
| 27–29 Dec | +37% (2) |

  vs wider: 4–6 Dec +32% (3); 29–31 Dec £578 vs £371 (11), +56%.
- **PriceLabs neighbourhood:** 1BR P25 £149, P50 £191, P75 £237, P90 £272 (n 170). £450 is 1.65× the 1BR P90.

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)

| Stay | Kept median (n) |
|---|---|
| 1–3 Dec | £207 (2) |
| 4–6 Dec | – (0) |
| 7–9 Dec | £222 (2) |
| 14–16 Dec | £180 (3) |
| 17–19 Dec | £232 (2) |
| 25–27 Dec | £224 (2) |
| 27–29 Dec | £264 (1) |
| 29–31 Dec | £298 (2) |

- Rating median 4.69 (54). 975294297333089697 has not been returned for 17 days. Its page is live (171 reviews, no new review today). It is kept, and its calendar is NOT CHECKED.

## P08 Islington: handback
- Moot under policy (last night 13 Nov). Not searched; no rows written.

## Comp tables

**Source for every comp row:**
- Airbnb public search (airbnb.co.uk), checked 2026-11-29 07:20:39–07:31:14Z.
- Nightly = total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews) and sleeps come from each listing page (07:31–07:33Z). Distance in km is from 17 Nov (SEG: from the PriceLabs pin, 22 Nov; the new SEG comp from today's search).
- (±%) is the change vs 28 Nov for the same stay. "n/a" means not returned (booked or min stay).
- "excluded (not open)" means at least one night is booked, blocked or unbookable. "sold" means the paid price.
- Every priced row is in `data/snapshots/2026-11-29/comps.csv`.

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 29 Nov | Mon 30 Nov–Fri 4 Dec (4n) | Tue 1 Dec–Thu 3 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Fri 4 Dec–Tue 8 Dec (4n) | Tue 8 Dec–Wed 9 Dec (1n) | Mon 14 Dec–Sat 19 Dec (5n) | Wed 23 Dec–Sat 26 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Tue 29 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | £298 (-2%) | n/a (was £340) | n/a | n/a | n/a | £442 | £555 | £573 | £620 | £694 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (182) | n/a | n/a | n/a | n/a | n/a | £289 | £348 | £418 | £418 | £418 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | £303 (-2%) | £332 (-4%) | n/a | n/a | n/a | £407 | £520 | £538 | £585 | £660 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.68 (69) | n/a | £238 (-30%) | n/a | n/a | n/a | £400 | £417 | £438 | n/a | n/a | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | n/a | £316 (-4%) | n/a | n/a | n/a | £407 | n/a | n/a | n/a | n/a | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | n/a | n/a | n/a | n/a | n/a | £359 | £505 | n/a | n/a | n/a | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.46 (28) | n/a (was £231) | £212 (-19%) | n/a | n/a | n/a | £325 | £342 | n/a | n/a | n/a | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (66) | n/a | n/a (was £230) | n/a | n/a | £253 | £262 | £307 | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.72 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (74) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.58 (40) | n/a | £217 | n/a | n/a | n/a | n/a | £339 | n/a | n/a | n/a | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £300 (2) | £238 (5) | – (0) | – (0) | £253 (1) | £380 (8) | £382 (8) | £488 (4) | £585 (3) | £660 (3) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £288 (18) | £258 (30) | £398 (3) | £331 (3) | £310 (13) | £325 (45) | £348 (47) | £438 (25) | £585 (14) | £604 (14) | |
| **Ours, room/night (status, min)** | | | | £237 Open, min 2 | £231 Open, min 2 | £295 Booked, min 2 | £270 Booked, min 2 | £292 Open, min 1 | £231 Open, min 2 | £261 Open, min 2 | £274 Booked/Open, min 2/4 | £339 Booked, min 4/5 | £370 Booked, min 4 | |
| **Ours, comparable basis** | | | | £310 | £340 | £414 | £210 sold | £485 | £295 | £350 | £389 | £464 | £499 | list = Smoobu ×1.15 (policy) + £149/n |
| **Our pct / vs kept median** | | | | P100 / +3% | P100 / +43% | excluded (not open) | n = 0 | P100 / +92% | P25 / -22% | P50 / -8% | excluded (not open) | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | P72 / +7% | P83 / +32% | excluded (not open) | P0 / -36% | P92 / +56% | P42 / -9% | P53 / +0% | excluded (not open) | excluded (not open) | excluded (not open) | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 29 Nov | Mon 30 Nov–Thu 3 Dec (3n) | Tue 1 Dec–Thu 3 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Tue 29 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | £436 | £476 | n/a | £453 | £469 | n/a | n/a | n/a | £392 | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | £425 | £465 | n/a (was £542) | £620 | £620 | n/a | n/a | n/a | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.97 (30) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | £383 | £400 | n/a | n/a | £440 (+1%) | £515 | £576 (-5%) | n/a | £408 (+1%) | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (32) | n/a | n/a | n/a | n/a (was £384) | £384 | n/a | n/a | n/a | £805 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | n/a | n/a | n/a | £542 (-3%) | £561 (-3%) | n/a | n/a | n/a | £526 | added 18 Nov |
| **Kept median (n)** | | | | £425 (3) | £465 (3) | – (0) | £542 (3) | £469 (5) | £515 (1) | £576 (1) | – (0) | £467 (5) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £430 (7) | £465 (7) | £1,048 (1) | £488 (8) | £469 (10) | £758 (2) | £576 (1) | – (0) | £448 (10) | |
| **Ours, room/night (status, min)** | | | | £425 Open, min 3 | £426 Open, min 3 | £500 Booked, min 4 | £379 Open, min 2 | £394 Open, min 2 | £684 Booked, min 3 | £731 Booked, min 3 | £1,630 Booked/Open, min 1/4 | £402 Open, min 4 | |
| **Ours, comparable basis** | | | | £390 obs | £424 | £480 | £388 obs | £399 obs | £621 | £657 | £1,565 | £403 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | P33 / -8% | P33 / -9% | excluded (not open) | P0 / -29% | P20 / -15% | excluded (not open) | excluded (not open) | excluded (not open) | P20 / -14% | |
| Our pct / vs wider median | | | | P14 / -9% | P14 / -9% | excluded (not open) | P12 / -21% | P10 / -15% | excluded (not open) | excluded (not open) | excluded (not open) | P30 / -10% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 29 Nov | Tue 1 Dec–Thu 3 Dec (2n) | Wed 2 Dec–Thu 3 Dec (1n) | Fri 4 Dec–Sun 6 Dec (2n) | Sun 6 Dec–Tue 8 Dec (2n) | Tue 8 Dec–Sat 12 Dec (4n) | Sat 12 Dec–Sun 13 Dec (1n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Tue 29 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.64 (14) | n/a | n/a | n/a | £379 (-1%) | n/a | n/a | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | £296 | n/a | n/a | £296 | n/a | n/a | n/a | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (61) | n/a | n/a | n/a | £315 | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | £354 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.7 (54) | n/a | n/a | n/a (was £1,008) | n/a (was £828) | n/a (was £909) | n/a | n/a | £1,188 | £1,188 | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,069 | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | n/a | n/a | n/a | n/a | £510 (-7%) | n/a | n/a | £739 (-2%) | £660 | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.62 (26) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £724 (+1%) | £788 | Guest favourite |
| [1452940332365117153](https://www.airbnb.co.uk/rooms/1452940332365117153) | 0.43 | 5 | 4.04 (28) | n/a | n/a | n/a | n/a | £296 (-6%) | n/a | n/a | n/a | n/a | none listed |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| **Kept median (n)** | | | | £325 (2) | – (0) | – (0) | £315 (3) | £403 (2) | – (0) | – (0) | £904 (4) | £788 (3) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £354 (39) | £470 (25) | £1,319 (8) | £478 (32) | £489 (46) | £1,297 (8) | £644 (29) | £776 (31) | £938 (19) | |
| **Ours, room/night (status, min)** | | | | £322 Booked/Open, min 1/3 | £327 Open, min 1 | £378 Booked, min 3 | £264 Blocked, min 3 | £331 Booked, min 3 | £280 Blocked, min 3 | £438 Blocked, min 4 | £485 Blocked, min 3/4 | £539 Blocked, min 3 | |
| **Ours, comparable basis** | | | | £332 | £400 obs | £378 | £283 | £269 sold | £361 | £428 | £467 | £550 | obs = own Airbnb card; sold = paid room + £129 cleaning ÷ n; else 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | excluded (not open) | n = 0 | excluded (not open) | excluded (not open) | P0 / -33% | excluded (not open) | excluded (not open) | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | excluded (not open) | P40 / -15% | excluded (not open) | excluded (not open) | P4 / -45% | excluded (not open) | excluded (not open) | excluded (not open) | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 29 Nov | Tue 1 Dec–Thu 3 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Thu 10 Dec–Sun 13 Dec (3n) | Sat 12 Dec–Tue 15 Dec (3n) | Wed 16 Dec–Sun 20 Dec (4n) | Fri 25 Dec–Sun 27 Dec (2n) | Sat 26 Dec–Wed 30 Dec (4n) | Sun 27 Dec–Tue 29 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.88 (43) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | £347 | n/a | £374 | £351 (-3%) | n/a | n/a | n/a | n/a | n/a | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (378) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.8 (25) | n/a | n/a | £579 (-1%) | £559 (+1%) | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | £417 (-9%) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.81 (26) | £584 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | £360 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (19) | £322 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £360 (5) | – (0) | £476 (2) | £455 (2) | – (0) | – (0) | – (0) | – (0) | – (0) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £360 (9) | – (0) | £514 (4) | £502 (4) | £520 (7) | £600 (3) | £694 (5) | £650 (4) | £718 (2) | |
| **Ours, room/night (status, min)** | | | | £310 Blocked, min 2 | £404 Blocked, min 3 | £359 Open, min 3 | £347 Open, min 2/3 | £445 Open, min 2/3 | £491 Booked/Open, min 3/4 | £568 Open, min 2/3/4 | £564 Open, min 2/3 | £606 Booked/Open, min 4 | |
| **Ours, comparable basis** | | | | £310 | £404 | £311 obs | £316 obs | £355 obs | £491 | £443 obs | £564 | £606 | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); else PriceLabs room, cleaning not added |
| **Our pct / vs kept median** | | | | excluded (not open) | excluded (not open) | P0 / -35% | P0 / -31% | n = 0 | excluded (not open) | n = 0 | n = 0 | excluded (not open) | |
| Our pct / vs wider median | | | | excluded (not open) | excluded (not open) | P0 / -40% | P0 / -37% | P0 / -32% | excluded (not open) | P20 / -36% | P25 / -13% | excluded (not open) | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 29 Nov | Tue 1 Dec–Thu 3 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Tue 29 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | £158 (-22%) | n/a | n/a | £252 | £252 | n/a | n/a | n/a | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | n/a | n/a | £352 | £352 | £352 | £352 | £352 | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (19) | n/a | n/a | n/a | £246 | £253 | £334 | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.77 (47) | n/a | n/a | £302 | £302 | £302 | £352 | n/a | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | n/a | n/a | £302 | £302 | n/a | n/a | £302 | n/a | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | n/a | n/a | n/a | £290 | £290 | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | n/a | £402 | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (21) | n/a | n/a | £218 | n/a | n/a | n/a (was £236) | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (20) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (16) | n/a | n/a | £241 | £241 | £241 | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.85 (13) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £158 (1) | – (0) | £302 (6) | £290 (7) | £271 (6) | £352 (3) | £328 (2) | – (0) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £229 (10) | £342 (3) | £302 (17) | £250 (28) | £285 (23) | £352 (14) | £332 (15) | £371 (11) | |
| **Ours, room/night (status, min)** | | | | £450 Open, min 3 | £450 Open, min 4 | £450 Open, min 3 | £450 Open, min 3 | £450 Open, min 3/4 | £450 Open, min 4 | £450 Open, min 3/4 | £578 Open, min 3 | |
| **Ours, comparable basis** | | | | £450 | £450 | £450 | £450 | £450 | £450 | £450 | £578 | Smoobu room |
| **Our pct / vs kept median** | | | | P100 / +186% | n = 0 | P100 / +49% | P100 / +55% | P100 / +66% | P100 / +28% | P100 / +37% | n = 0 | |
| Our pct / vs wider median | | | | P100 / +96% | P100 / +32% | P100 / +49% | P100 / +80% | P100 / +58% | P93 / +28% | P100 / +35% | P100 / +56% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 29 Nov | Tue 1 Dec–Thu 3 Dec (2n) | Fri 4 Dec–Sun 6 Dec (2n) | Mon 7 Dec–Wed 9 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Tue 29 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | £186 | n/a | n/a (was £174) | £165 | n/a (was £176) | £206 | n/a | n/a | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.94 (54) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | n/a | £216 (-5%) | £206 (-5%) | £236 | £242 (+1%) | £264 (+2%) | £307 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.69 (65) | n/a | n/a | n/a | £180 (-1%) | n/a | n/a | n/a | £290 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.43 (171) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.76 (29) | £228 | n/a | £228 | n/a | £228 | n/a | n/a | n/a | none listed |
| **Kept median (n)** | | | | £207 (2) | – (0) | £222 (2) | £180 (3) | £232 (2) | £224 (2) | £264 (1) | £298 (2) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £205 (5) | – (0) | £214 (6) | £165 (7) | £203 (5) | £280 (9) | £289 (2) | £350 (3) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted, not bypassed). P11 is compared at list price (Smoobu × 1.15 per policy, with × 1.10 shown alongside) + £149 ÷ n, not at the promoted price a guest sees.
- **P11 4–8 Dec:**
  - The £841.99 total is treated as all-in; its cleaning split is NOT CHECKED.
  - Whether the +15% markup showed is for the channel lane.
  - Wider n is 3 and kept n is 0.
- **P11 occupancy:** `pl_kpis` next-30 is 43%, against my Smoobu count of 17/30 (57%). The cause is NOT CHECKED (pricelabs lane).
- **P11 January block:** who lifted it (3–28 Jan now open) is NOT CHECKED. There is no listing-log entry, and group/account logs were not pulled.
- **Engine moves** (P11 29 Dec–2 Jan and January, P05 14 Dec / 29 Dec, SEG 14 Dec): no edit or override change, and the uncustomized price moved the same way. The market-side cause is NOT CHECKED.
- **Comp activity / calendars: NOT CHECKED.**
  - 20 kept ids were not returned on any stay today (P05 1, P11 3, P06 3, P14 3, P17 3, SEG 5). All of their pages are HTTP 200.
  - P05 912053248917940403 has been missing for 10 days and P17 975294297333089697 for 17.
  - One replacement was made (SEG 11056472, HTTP 410 → 1743011582189351056).
- **P06:**
  - The ~£520 shortfall on 8–12 Dec is an **estimate** from comp asking prices (remaining inventory) at the −10% quality discount.
  - The 0.83 factor for derived P06 stays is inferred.
  - 12–13 Dec has a trimmed n of 2.
- **SEG:**
  - The card basis assumes the card in the search is ours (1823298025501355473; 0 reviews, capacity 6). The £150 cleaning is the channel lane's inferred figure.
  - Kept n is 0–2 on every stay, and wider n is 2–7.
  - The cause of the 29 Nov–9 Dec and 15 Dec blocks is NOT CHECKED.
- **P05:**
  - Kept n is 3 on 30 Nov–3 Dec, 1–3 Dec and 7–9 Dec. Our card was not returned for 1–3 Dec (derived basis).
  - 1639043256346803626 drops in and out, which moves the 7–9 and 13–15 Dec medians.
  - The cause of the strikethroughs on our cards is NOT CHECKED.
- **Thin samples:** P11 8 Dec kept n 1 and 30 Nov–4 Dec n 2; P06 8–12 Dec kept n 2; P14 1–3 Dec n 1 and 27–29 Dec n 2; P17 n 0–3.
- **Wider set** is not filtered to at least 10 reviews. Whether Airbnb comp prices include VAT is NOT CHECKED.
- **PriceLabs percentiles** are Nearby Listings summary-table room prices for an unspecified window, not the same dates (29 Nov):

| Listing | Band | P25 / P50 / P75 / P90 (n) |
|---|---|---|
| P05 | 4BR | 456 / 573 / 685 / 1,147 (93) |
| P06 | 2BR | 320 / 414 / 530 / 665 (217) |
| P11 | 2BR | 232 / 293 / 329 / 391 (172) |
| SEG | 3BR | 312 / 377 / 475 / 644 (149) |
| P14 | 1BR | 149 / 191 / 237 / 272 (170) |

  `market.csv` belongs to the market agent; nothing was written to it.
- **P17** is not in PriceLabs or Smoobu. **P08** is a handback and was not searched.
