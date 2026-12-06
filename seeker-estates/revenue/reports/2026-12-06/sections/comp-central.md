# Competitor positioning: CENTRAL/NORTH (D = 2026-12-06)

**Method**
- **Policy read first** (`data/policy.json`). Not raised again: P06 intentional blocks (numbers only), P14 special setup (numbers only), Booking.com Visibility Booster, promotion stacking, 15%/20% stay discounts, Booking.com +15% markup and derived rate plans, P08 handback (moot, not searched).
- **Comp ids:** unchanged except **one replacement: P06 kept 1452940332365117153 is inactive (listing page HTTP 410 at 07:06:15Z, re-checked 410), replaced by 1359564141963961112** (2 bed, sleeps 5, 4.67 from 60 reviews, 0.76 km, returned on 4 of today's 7 P06 stays; three closer candidates had under 10 reviews). The other 88 kept/peer/own pages are HTTP 200 (06:59–07:08Z). New reviews since 5 Dec: 1090528454481682946 4.72 (89) → 4.70 (90), 1460955085260023644 (16 → 17), 1537937424523813717 4.70 (66) → 4.69 (67), 1548502477554034012 (33 → 34), 1582737718080351704 4.76 (29) → 4.77 (30), 1659680062193836633 (20 → 21), 975294297333089697 4.43 (171) → 4.44 (172). Ours unchanged: **P05 4.78 (40)**, **P06 4.38 (13)**, **SEG 0**, **EW 13 0**, **EW 19 0**.
  - Kept ids not returned on any stay today (pages live, calendars NOT CHECKED, kept): P06 744585770789956203, 854346637654279747, 917140285217729256, 1018722159796386217; P14 1435253477626754812, 1595613237427991150; P17 1242000869201075198, 975294297333089697 (**24th day**); SEG 6620546, 1548502477554034012, 1165719843393058533, 40810873.
- **Searches:** 87 public Airbnb map searches on airbnb.co.uk, **checked 2026-12-06 07:05:45–07:24:57Z** (incl. 2 extra P11 stays 9–14 and 13–16 Dec), plus 8 tight-box own-card checks at the Eagle Wharf pin (07:24:24–07:24:57Z); 0 parse failures, no bot challenges. Same boxes, filters and search parameters as 5 Dec (P05 adults 7 min 4 bedrooms, P06/P11 adults 5, SEG adults 6, P14/P17 adults 3; EW box 51.5246–51.5446 N, −0.1066 to −0.0746 E, min 1 bedroom, adults 2 and adults 4).
- **Stays (same dates for comps and us):** defaults **Fri 11–Sun 13 Dec**, **Tue 8–Thu 10 Dec**, **Fri 1–Sun 3 Jan** (trend; D+30 = 5 Jan covered by the 3–6 / 4–7 / 5–7 Jan stays). Specific: **P11 8–9, 8–10, 8–11, 9–11, 9–13, 9–14 Dec (the cancelled nights), 13–16 Dec, darts 14–19 Dec, 23–26 Dec, January** 3–6 / 5–7 / 8–10 / 15–17 / 19–21 / 26–28; **P05 7–9, 13–15, 21–22, 29–30 Dec, 4–7 Jan, 6–11 Feb (sold), 13–17 Feb**; P06 7–9, 12–13, 18–20, 19–21 Dec; **SEG NYE 29 Dec–2 / –3 Jan and 30 Dec–3 Jan, 16–20 / 17–20 / 18–21 / 19–21 Dec, January**; **EW 13–16, 15–18, 18–21, 18–22 Dec, 29 Dec–3 Jan, January Fri–Mon**; EW tight box 13–16, 15–18, 16–19, 18–21, 18–22, 21–24 Dec, 29 Dec–3 Jan, 4–7 Jan.
- **Price basis:** comps = Airbnb total ÷ nights, after offers, **cleaning included, taxes excluded**. Ours = own Airbnb card in the same search where returned (P05, P06, SEG, EW); P11 (Booking.com only) = list Smoobu × 1.15 + £149 ÷ n (Booking.com live NOT CHECKED, WAF; not attempted); P14 = Smoobu room. Our prices from `data/snapshots/2026-12-06/prices.csv`; P05 6–17 Feb from PriceLabs `get_listing_prices` (refreshed 6 Dec 06:31:08Z).
- **PriceLabs (read-only, 8 calls, strictly one per message, all 200):** `get_user_logs` (listing, 5–6 Dec), `get_listing_date_overrides` (P11), `get_listing_prices` reason=true (P11 9 Dec; EW 19 15 Dec; EW 13 15 Dec), `get_pms_reservations` (P11 stays 6–20 Dec; EW 19 stays 6 Dec–10 Jan: amounts, channel and status only), `get_listing_prices` (P05 6–17 Feb). No write tool, no sync, no Smoobu call.
- **Rows written:** `data/snapshots/2026-12-06/comps.csv` already existed (copied forward by another agent). Under `flock .comps.csv.lock` I appended **1,977 rows** (66,198 → 68,175 data rows, all 11 fields): existing units 1,057 (190 kept, 812 wider, 55 `:ours`), **EW 920** (92 kept, 24 same-pin peer, 750 wider, 46 `EW:ours`, plus 8 tight-box own cards). Tag `comp-central 2026-12-06`. No guest data, no booking references; `adults=` is the search parameter only.

## Overnight: edits, cancellation and price moves
- **Edit (get_user_logs): Reyhan, P11 3064196, 6 Dec 00:01:40Z — DSO 8–16 Dec with no price, min 3** (copied to the Vrbo child). `get_listing_date_overrides` confirms 8–16 Dec now carry **min 3 only**: the **8 Dec +50% and the 9–16 Dec −7% are gone**. Still live: 17–18 Dec −5% (min 2), 23 Dec −2% (min 3), 24–25 Dec −2% (min 2), 19–22 / 26–27 Dec +1%, 28 Dec–1 Jan −2%, **2 Jan–28 Feb −8%**. No other edit on P05, P06, P14, SEG or EW since 5 Dec 00:10Z.
- **The P11 9–14 Dec Booking.com cancellation** (Smoobu total £863.61, commission £182.27, made 14 Nov): PriceLabs feed `cancelled_on` **2026-12-06T00:01:46Z, six seconds after Reyhan's edit**. Neither feed shows any retained or charged amount: **cancellation payout NOT CHECKED** (Booking.com extranet not opened).
- **Why P11 fell, despite the overrides going:** PriceLabs reason for 9 Dec: base £286, seasonality −10% → £257, demand 0% → £256, **Occupancy Based Adjustment −20% → £204** (no price override). So 8 Dec 277 → 201 = the +50% removed and the −20% band; darts 14–18 Dec 184–246 → 167–213 = the −7% / none removed but the −20% band applied (inferred from the 9 Dec reason; 14–18 Dec reason not called). PriceLabs occupancy next 30 67% → **47%** (market 48%).
- **Eagle Wharf 19 −5–6% on 13–20 Dec = Occupancy Based Adjustment tier, not an edit** (no log). 15 Dec reasons: both units seasonality −11% (£263), demand −8% (**£242, identical**); then **13 OBA −15% → £206, 19 OBA −20% → £194**. 13's occupancy rose with its 8–15 Dec sale (PriceLabs next 30: 13 43%, 19 23%), so it sits one band higher.
- **The common 21 Dec drop on my units is on booked or blocked nights:** SEG 469 → 358 (21 Dec **booked**, check-in; no revenue effect), P06 397 → 322 (blocked: policy), P05 2105 → 1908 (the +300% single open night), EW 13 227 → 214 (open). P05 5 Jan 359 → 441 and SEG 5 Jan 277 → 330 (+19% to +23%, engine; cause NOT CHECKED).

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (open and sold stays) | Rating ours vs kept median; review gap | Booked vs market, next 30 | Supported positioning |
|---|---|---|---|---|---|
| **P11 2BR** (priority) | 12 (1–9) | **9–14 Dec (cancelled nights, 5n) list £280.73: P0 / −22% kept (£360, n 5), P14 / −22% wider (£358, n 14)**; 9–13 Dec £298.01 P0 / −16%<br>**8 Dec (1n) list £380.15: wider P81 / +36% (n 16)**, but min is now 3, so 1 night cannot be booked; 8–11 Dec £285.03: P33 / −9% kept, P29 / −10% wider<br>**Darts 14–19 Dec £237.03: P14 / −33% kept, P21 / −25% wider**; 13–16 Dec £249.77 P12 / −30%<br>**23–26 Dec £353.27: P60 / +3% kept, P58 / +3% wider** (only 23–25 open in 20–27 Dec)<br>**January: P17–P57 kept / −14% to +1%; P31–P49 wider / −7% to 0%** | Booking.com only: no comparable rating (kept median 4.66, 38.5 reviews) | Smoobu 14/30 = **47% vs 48%** (was 67%); PriceLabs 47% / 23% vs 48% / 32% | `quality_premium` 0; `recommend(0.47, 0.48, P0–P43, 0)` → **raise +5%** (in line with market, below P50). **Evidence supports the comp median (0%) on 9–18 Dec; today −22% to −33%.** Practical step: take out the −20% occupancy band on 8–18 Dec (+25%): 9–14 Dec list £343 = P40 kept / P43 wider (−5% / −4%); darts list £289 = P14 kept / P36 wider (−18% / −9%). **23–26 Dec: hold. January: remove the −8%** (list then P17–P71 kept, −8% to +7%). |
| **P05 4BR** | 6 (0–4) | **7–9 Dec card £427: P0 / −8% kept (n 1), P20 / −8% wider**<br>13–15 Dec £437: P25 / −9% (wider P33 / −7%)<br>**21–22 Dec card £1,655 (+300% DSO): wider P100 / +116%** (n 2: £548, £982); **29–30 Dec £2,100: n 0**<br>**Valentine's 13–17 Feb £432: P25 / −12%** (wider P33 / −7%)<br>4–7 Jan £440.33: P75 / +16% (wider P73 / +15%)<br>6–11 Feb SOLD £336.43: P0 / −11% (kept n 3) / −16% wider | **4.78 (40)** vs 4.50 (17); **+23** | Smoobu 23/30 = **77% vs 51%**; PriceLabs 77% / 43% vs 51% / 34% | `quality_premium` **+0.112**; `recommend` → **raise +21.2%** (booked +26 pts at P0–P33). **+11% vs median supported**: Smoobu room **7–8 Dec ≈ £547** (now £430.50; 1 day out), **13–14 Dec £554–£567** (now £443.50), **13–16 Feb £535–£563** (now £436.00); **4–6 Jan: at quality level (£398–£401 vs £417): hold**. 21 / 29 Dec: question for Corentin (block or sell?), not a proposal; if meant to sell, ≈ £857 room on 21 Dec (n 2, thin). |
| **SEG 3BR** (reference, not mapped) | 11 (0–6) | **NYE 29 Dec–3 Jan card £465.00: P0 / −36% vs wider (£729, n 5): now BELOW the cheapest NYE 3-bed (£483, rated 3.14)**; 29 Dec–2 Jan £491 P33 / −15% (n 3); 30 Dec–3 Jan £458.75 P0 / −31%; kept n 0<br>**21 Dec (469 → 358): booked night, no revenue effect**; 18–21 Dec card £319 P0 / −38% (wider £518, n 5; cheapest £367); 19–21 Dec £347 P0 / −34% (n 1)<br>**January 4–7 £277: P25 / −18%** (wider P35 / −9%); 5–10 £241.80 P0 / −18% (wider P12 / −27%); 15–18 no card, estimate £247.52: P0 / −22% (wider P6 / −29%) | **0 reviews** vs 4.87 (34); −34 | 8/27 sellable = 30% vs 47%; PriceLabs 40% / 20% vs 47% / 29% | `quality_premium` 0; `recommend` → **fix-listing, 0%** (−7 to −17 pts at P0–P35). The price is not the blocker on the evidence, but the card is now under every comp: **NYE ≈ +23% (to the next-cheapest £573, rated 4.28)**, 18–21 Dec ≈ +15% (to £367); January: remove the −2% DSO. Lever: the Airbnb 0.72 layer, not PriceLabs base. |
| **EW 13 / 19** (reference, not mapped) | 12 (1–10) | **Cards no longer identical: 13 ≈ +5% over 19** on every common stay (16–19 Dec £211.00 vs £201.33; 18–22 Dec £204.75 vs £195.00; 4-adult 15–18 Dec £232.67 vs £223.33)<br>**15–18 Dec: 19 £193.33 P17 / −28% kept, P32 / −13% wider**; 13 (est. £202.40) P17 / −25%, P33 / −9%<br>**18–21 Dec (Fri–Mon): still no card (min 4 on Fri)**; estimates 13 £221.36 / 19 £211.28: P0 / −30% / −33% kept, P18 / P14 wider<br>**18–22 Dec: 13 £204.75 P0 / −44% kept, P12 / −26% wider; 19 £195.00 P0 / −47%, P9 / −30%**<br>**NYE 29 Dec–3 Jan: 19's card NOT RETURNED today** (open in PriceLabs, no new booking in the feed); estimate £222.96 → P0 / −48% kept (n 1), P6 / −44% wider; 13 sold £236.83: P0 / −44%, P6 / −41% | 0 reviews (both) vs 4.82 (35) | 13: 43%, 19: 23% vs 53% / 51% (PriceLabs, next 30) | `quality_premium` 0; `recommend` → **fix-listing, 0%** for both (−10 / −28 pts). Same evidence as 5 Dec: every card and sale at P0–P33. **Supported: weekend min 4 → 3 so Fri–Mon stays can be booked; cards toward the median less ≈10% new-listing allowance (+15% to +25% on 15–22 Dec); find out why 19 is invisible for NYE before any price move there.** The 19 cut was the occupancy band (−20% vs 13's −15%), not an edit. |
| **P06 2BR** (numbers only) | 12 (0–6) | 12–13 Dec card £540 (Smoobu £510, +75% DSO, min 1): wider P0 / −72% (n 6; three at £2,700; excluding them median £1,016 → −47%); 7 Dec open but min 2 with 8 Dec booked (not bookable alone) | 4.38 (13) vs 4.67 (34); −21 | 4/7 sellable; PriceLabs 90% / 95% | `quality_premium` **−0.116 → −12% vs median**. Policy: numbers only. |
| P08 2BR | not searched | – | – | handback | Moot (policy). |
| P14 1BR | 12 (1–5) | P100 on every kept stay | not on Airbnb; kept median 4.865 (21) | 0% vs 45% / 29% | Numbers only: **£565 = +83% to +144% vs kept median, +72% to +116% vs wider**. |
| P17 1BR | 7 (1–3) | n/a | kept median 4.69 (54) | n/a | Not in PriceLabs/Smoobu: reference set only. |

**Day-on-day (same kept ids, same stays):**
- **P11 darts 14–19 Dec:** list £262.33 → **£237.03** (room £202.20 → £180.20); kept £336 → £353: **−22% → −33%** (12th day below P30 kept). **23–26 Dec:** £350.58 → £353.27 (room £261.67 → £264.00) vs £342 (n 5): +3% → +3%. **8 Dec:** list £467.55 → £380.15 (the +50% gone), wider £285 → £280: +64% → +36%. **January** rooms +£0–£16 (3 Jan 178 → 175; 5 Jan 160 → 191).
- **P05 7–9 Dec:** card £423 → **£427**; kept £482 → £464 (1481043902711346984 −4%): −12% → **−8%**. 13–15 Dec £436.50 → £437 vs £477 → £478. **Valentine's** £432.50 → £432.00 vs £495 → £489: −13% → **−12%** (14th day at or below P40). 4–7 Jan £418.33 → **£440.33** (5 Jan room 359 → 441, engine): +10% → +16%. 21 Dec card £1,806 → £1,655; 29 Dec £2,078 → £2,100.
- **SEG:** NYE cards £510.75 / £484.20 / £478.75 → **£491.00 / £465.00 / £458.75** (−4%: PriceLabs 29 Dec–2 Jan 703/683/683/559/526 → 680/653/653/533/501, engine, no edit). 18–21 Dec £318.67 → £319.00; 4–7 Jan £267 → £277; 5–10 Jan £232.80 → £241.80.
- **EW:** 19's 2-adult 15–18 Dec £201.33 → **£193.33**; 18–22 Dec 13 £206.25 → £204.75, 19 £201.75 → **£195.00**; 19's NYE card £222.60 → **not returned**.
- **P14:** £565 flat. **P17:** 14–16 Dec £154 → £151; 17–19 Dec £204 → £205.

## P11 Camden (3064196; Booking.com only): the reopened 9–13 Dec nights

| Stay | Ours room avg 6 Dec (5 Dec) | List all-in ×1.15 | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs | Median-level Smoobu room kept / wider |
|---|---|---|---|---|---|---|
| **8 Dec** (1n; min now 3) | **£201** (£277) | £380.15 | £159 (1) | P100 / +139% | £280 (16); P81 / +36% | £9 / £114 |
| 8–11 Dec | £204.67 | £285.03 | £312 (6) | P33 / −9% | £317 (24); P29 / −10% | £228 / £233 |
| 9–11 Dec | £206.50 | £311.98 | £342 (8) | P38 / −9% | £342 (30); P43 / −9% | £233 / £233 |
| **9–13 Dec** (4n) | £226.75 | £298.01 | £356 (5) | **P0 / −16%** | £356 (15); P20 / −16% | £277 / £277 |
| **9–14 Dec (the cancelled 5 nights)** | **£218.20** (sold at £172.72 all-in) | **£280.73** | **£360 (5)** | **P0 / −22%** | £358 (14); **P14 / −22%** | **£287 / £285** |
| 11–13 Dec | £247.00 (£273.50) | £358.55 | £412 (5) | P0 / −13% | £420 (13); P15 / −15% | £293 / £301 |
| 13–16 Dec | £174.00 | £249.77 | £355 (8) | P12 / −30% | £298 (44); P23 / −16% | £266 / £216 |
| **14–19 Dec, darts** | **£180.20** (£202.20) | £237.03 | **£353 (7)** | **P14 / −33%** | £316 (33); P21 / −25% | **£281 / £249** |
| **23–26 Dec** | £264.00 (£261.67) | £353.27 | £342 (5) | P60 / +3% | £343 (31); P58 / +3% | £254 / £255 |
| 3–6 Jan | £185.00 | £262.42 | £288 (7) | P29 / −9% | £263 (55); P49 / 0% | £208 / £185 |
| 5–7 Jan | £173.00 | £273.45 | £272 (7) | P57 / +1% | £281 (43); P47 / −3% | £171 / £180 |
| 8–10 Jan | £169.00 | £268.85 | £287 (8) | P25 / −6% | £286 (42); P31 / −6% | £185 / £184 |
| 15–17 Jan | £179.00 | £280.35 | £290 (8) | P38 / −3% | £288 (40); P38 / −3% | £187 / £185 |
| 19–21 Jan | £157.00 | £255.05 | £290 (6) | P17 / −12% | £273 (44); P41 / −7% | £187 / £172 |
| 26–28 Jan | £158.00 | £256.20 | £296 (9) | P33 / −14% | £258 (58); P48 / −1% | £193 / £160 |

- **9–13 Dec (reopened):** 8 Dec through 18 Dec is now one 11-night open run (min 3; 17–18 Dec min 2). **Rebook value at today's prices:** 9–14 Dec room £1,091 → Booking.com list £1,254.65 + £149 = **£1,403.65 (£280.73/n)**, against £863.61 on the cancelled stay. **Comps on the same 5 nights: P0 kept (cheapest kept £323/n), P14 wider.** At 3 days out the market still has 14 comparable 2-beds open at a £358 median. Cancellation payout: NOT CHECKED.
- **Who cut it:** the engine, not Reyhan. Reyhan removed the +50% (8 Dec) and −7% (9–16 Dec) and set min 3 at 00:01:40Z; the −20% Occupancy Based Adjustment (PriceLabs reason, 9 Dec) more than offset the removal. The cancellation lowered occupancy, so 8–18 Dec now sit at P0–P33.
- **Supported:** `recommend` → +5% (occupancy 47% vs market 48%, below P50). **The evidence supports the comp median (quality 0) on 9–18 Dec. Practical step: neutralise the −20% band on 8–18 Dec (+25%).** 9–14 Dec list £343 (P40 / −5% kept); darts list £289 (P14 / −18% kept, P36 / −9% wider); the darts −5% on 17–18 Dec is Reyhan's: confirm or revert.
- **Darts (14–18 Dec):** **P14 / −33% kept**, now further below than yesterday (−22%). Corentin asked on 24 Oct to leave the darts override as it was (+5%). The +5% is not live; 17–18 Dec still carry −5%. Goes to Corentin as **confirm or revert**.
- **20–27 Dec:** 20–22 and 26–27 Dec booked; **23–25 Dec open at P60 / +3%: hold** (no move overnight beyond +£2).
- **January:** P17–P57 kept with the −8% DSO (2 Jan–28 Feb). **Supported: remove the −8%** (lists then P17–P71 kept, −8% to +7%).

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Stay | Smoobu room 6 Dec (5 Dec); min | Our Airbnb card all-in/night (5 Dec) | Kept median (n) | Pct / vs | Wider (n) | +11.2% supported Smoobu room; median-level |
|---|---|---|---|---|---|---|
| **7–9 Dec** (+5% DSO) | 431/430 = **£430.50** (£425.00); min 2 | **£427.00** (£423.00) | £464 (1) | **P0 / −8%** | £464 (5): P20 / −8% | **£547**; £479 |
| 13–15 Dec (+5% DSO) | 450/437 = **£443.50** (£442.50); min 2 | **£437.00** (£436.50) | £478 (4) | P25 / −9% | £469 (9): P33 / −7% | **£554–£567**; £485–£497 |
| **21–22 Dec** (+300% DSO) | **£1,908** (£2,105); min 1 | **£1,655** (£1,806) | – (0) | n = 0 | £765 (2: £548 rated 4.62, £982 rated 4.67): **P100 / +116%** | £857 (thin); £745 |
| **29–30 Dec** (+300% DSO) | **£2,490** (£2,461); min 1 | **£2,100** (£2,078) | – (0) | n = 0 | – (0): no 4-bed offered | – |
| 4–7 Jan (−2% DSO) | 457/441/353 = **£417.00** (£392.33); min 3 | **£440.33** (£418.33) | £381 (4) | P75 / +16% | £383 (11): P73 / +15% | **£398–£401**; £351–£353 |
| 6–11 Feb **SOLD** 4 Dec | paid room £1,487.14 + £195 | **£336.43** (sold) | £378 (3) | P0 / −11% | £401 (6): P0 / −16% | – |
| **13–17 Feb, Valentine's** (−2% DSO) | user_price 464/429/422/429 = **£436.00** (£439.00); min 4 | **£432.00** (£432.50) | £489 (4) | **P25 / −12%** | £467 (9): P33 / −7% | **£535–£563**; £476–£500 |

- Card factor (card room ÷ Smoobu): 0.765 (December), 0.900 (Jan), 0.879 (Feb).
- `quality_premium(4.78, 4.50)` = +0.112; `recommend(0.77, 0.51, P0–P33, 0.112)` → **raise +21.2%**; 4–7 Jan (P75) → raise +5% mechanically, but the quality level (£398–£401) is already below today's £417: **hold**.
- Christmas/NYE: every night 13 Dec–3 Jan except 13–14, 21 and 29 Dec is booked. 21 Dec fell 2105 → 1908 with the common 21 Dec drop; it is still 2.2× the wider median. Whether 21 / 29 Dec are gap blockers or meant to sell: NOT CHECKED (question for Corentin).
- Differentiators: 912053248917940403 (4.90, Superhost, lift, park view) and 1639043256346803626 (4.91, Superhost, terrace, parking) are the quality peers. The cheap end (£378) is rated 3.93–4.15. Our parking/terrace: NOT CHECKED.

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): numbers only (policy)
- **Kept set change:** 1452940332365117153 inactive (HTTP 410); replaced by **1359564141963961112** (2 bed, sleeps 5, 4.67 (60), 0.76 km).
- 12–13 Dec (1n, +75% DSO, min 1): Smoobu £510 (was £538), card **£540**; kept n 0; wider £1,942 (n 6; three listings at £2,700 for the night) P0 / −72%. Excluding the three £2,700 listings, median £1,016 → −47%.
- 7 Dec open (257, min 2) between today and the 8–11 Dec booking: not bookable alone. 13 Dec–31 Jan blocked (policy, excluded). 21 Dec 397 → 322 on a blocked night: no effect.
- Reference comps on blocked stays: 18–20 Dec kept £432 (4), wider £698 (23); 19–21 Dec kept £424 (4), wider £634 (27); 1–3 Jan kept £872 (2), wider £599 (30).
- `quality_premium(4.38, 4.67)` = −0.116 → −12% vs median.

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)
- **NYE run (open, min 4 on 29–31 Dec and 3 Jan):** PriceLabs 29 Dec–3 Jan **680/653/653/533/501/354** (was 703/683/683/559/526/372; −3% to −5%, engine, no edit). Card **29 Dec–3 Jan £465.00** = 0.72 × £3,020 + £150 = £2,324.40 ÷ 5. Wider 3-beds on the same stay: **£483 (rated 3.14), £573 (4.28), £729 (4.20), £754 (4.67), £903 (4.75)**. **Our card is now 4% below the cheapest, a 3.14-rated listing: P0 / −36% vs the median.** 29 Dec–2 Jan £491 (wider £485 / £578 / £793: P33 / −15%); 30 Dec–3 Jan £458.75 (P0 / −31%). Kept n 0 on all three.
- **21 Dec (469 → 358): booked** (21–28 Dec booked; 21 Dec is the check-in). No revenue effect.
- **20 Dec / 18–21 Dec:** card **£319.00** (PriceLabs 365/406/349) vs wider £367 (4.50), £460, £518, £669, £757: **P0 / −38%**; 19–21 Dec £347 vs £522 (n 1): P0 / −34%.
- **January:** 4–7 Jan **£277** vs kept £339 (4) P25 / −18%, wider £304 (20) P35 / −9%; 5–10 Jan **£241.80** vs kept £294 (2) P0 / −18%, wider £329 (17) P12 / −27%; 15–18 Jan (min 4 on Fri) no card, **estimate £247.52** (0.72 × £823 + £150 ÷ 3) vs kept £317 (6) P0 / −22%, wider £347 (16) P6 / −29%. The 4 Jan–28 Feb −2% DSO is still live.
- `quality_premium` 0 (0 reviews); `recommend` → fix-listing. **Supported: at least the next-cheapest comp on each stay (NYE ≈ +23% to £573; 18–21 Dec ≈ +15% to £367), then the median less a 0-review allowance. The lever is the Airbnb 0.72 layer and the January −2%, not a PriceLabs cut.**

## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)

**Are the cards still identical? No, since today.** Same settings (base 295 / min 165 / max 850; min 3/4). Same market factors on 15 Dec (seasonality −11%, demand −8% → £242 on both). **Occupancy Based Adjustment: 13 −15%, 19 −20%** (13 is 43% booked next 30 after its 8–15 Dec sale, 19 is 23%). Result: PriceLabs 13 15–20 Dec 206/214/215/241/251/222 vs 19 194/201/202/227/236/209. **Both cards still follow 0.72 × PriceLabs + £150** (checked on all 8 tight-box cards, e.g. 19 15–18 Dec 0.72 × £597 + £150 = £579.84 → £580; 13 18–22 Dec 0.72 × £928 + £150 = £818.16 → £819). So 13's card is now ≈5% above 19's on the same stay.

| Stay | 13 card (PriceLabs room) | 19 card (PriceLabs room) | Kept median (n) | Wider 1–2 bed (n) | 13 pct / vs kept · wider | 19 pct / vs kept · wider |
|---|---|---|---|---|---|---|
| 13–16 Dec | part booked | **£190.67** (£195) | £245 (5) | £233 (49) | – | P20 / −22% · P18 / −18% |
| **15–18 Dec** | not returned in the adults=2 search; est. £202.40 (£212); 4-adult card £232.67 | **£193.33** (£199); 4-adult £223.33 | £268 (6); 4-adult £278 (4) | £223 (63); 4-adult £235 (59) | est. P17 / −25% · P33 / −9%; 4-adult P0 / −16% · P49 / −1% | P17 / −28% · P32 / −13%; 4-adult P0 / −20% · P47 / −5% |
| 16–19 Dec (tight box) | **£211.00** | **£201.33** | – | – | – | – |
| **18–21 Dec (Fri–Mon)** | no card (min 4 Fri); est. £221.36 (£238) | no card; est. £211.28 (£224) | £314 (4) | £278 (28) | est. P0 / −30% · P18 / −21% | est. P0 / −33% · P14 / −24% |
| **18–22 Dec** | **£204.75** (£232) | **£195.00** (£218); 4-adult £225 | £368 (4) | £277 (32) | P0 / −44% · P12 / −26% | P0 / −47% · P9 / −30% |
| 21–24 Dec (tight box) | **£211.33** | not returned | – | – | – | – |
| **NYE 29 Dec–3 Jan** | **sold £236.83** | **not returned** (open, min 4; no new booking in the feed); est. £222.96 (£268) | £426 (1) | £398 (16); 1-bed £399 (4) | sold P0 / −44% · P6 / −41% | est. P0 / −48% · P6 / −44% |
| 4–7 Jan (tight box) | **£186.33** | not returned | – | – | – | – |
| January Fri–Mon (8–11 / 15–18 / 22–25) | no card; est. £181–£188 | no card; est. £181–£188 | £205–£273 (5–8) | £211–£218 (57–63) | est. P12–P20 / −12% to −31% · P27–P35 / −11% to −15% | same as 13 |

- `quality_premium` 0 (0 reviews on both); `recommend(0.43, 0.53, P0–P33, 0)` and `recommend(0.23, 0.51, …)` → **fix-listing, 0%** for both. **Supported: weekend min 4 → 3 so Fri–Mon stays can be booked; cards toward the median less ≈10% new-listing allowance (+15% to +25% on 15–22 Dec; 19's NYE once it is visible again); via the layers under the base (0.72 card factor, Aggressive occupancy profile), not base 295.** a-eaglewharf-0212 still not applied.
- **19's NYE card is missing from every search today** (wide 2- and 4-adult, tight box), though PriceLabs shows 29 Dec–2 Jan open at 288/279/281/253/239 and `get_pms_reservations` 3593001 shows no new booking. Cause NOT CHECKED (Airbnb calendar not visible from public pages).

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- £565 on every open night; no edit, no price change overnight. Booked 0% next 30/60 vs market 45% / 29% (PriceLabs).
- Vs kept: 7–9 Dec +144% (2), 8–10 Dec +129% (1), 11–13 Dec +91% (4), 14–16 Dec +87% (5), 17–19 Dec +95% (5), 1–3 Jan +83% (5). Vs wider: +72% to +116%.

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)
- Kept medians: 7–9 Dec £228 (1), 8–10 Dec £228 (1), 11–13 Dec £315 (1), 14–16 Dec £151 (3), 17–19 Dec £205 (3), 1–3 Jan £228 (3). 975294297333089697 not returned for 24 days (page HTTP 200, kept).

## P08 Islington: handback — moot (policy). Not searched.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-06 07:05:45–07:24:57Z; nightly = total ÷ nights, after offers, cleaning included, taxes excluded; rating (reviews), sleeps and bedrooms from each listing page (6 Dec 06:59–07:08Z); (±%) = change vs 5 Dec for the same stay; "n/a" = not returned. Every priced row is in `data/snapshots/2026-12-06/comps.csv` (tag `comp-central 2026-12-06`).

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 6 Dec | Tue 8 Dec–Wed 9 Dec (1n) | Tue 8 Dec–Thu 10 Dec (2n) | Tue 8 Dec–Fri 11 Dec (3n) | Wed 9 Dec–Fri 11 Dec (2n) | Wed 9 Dec–Sun 13 Dec (4n) | Wed 9 Dec–Mon 14 Dec (5n) | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Wed 16 Dec (3n) | Mon 14 Dec–Sat 19 Dec (5n) | Wed 23 Dec–Sat 26 Dec (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | n/a | £408 (-4%) | n/a | £470 | £493 | £476 | £589 | £443 | £442 | n/a | £498 | £273 | £298 | £296 | £296 | £296 | £296 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (183) | n/a | n/a | n/a | £274 | n/a | n/a | n/a | £297 | n/a (was £289) | n/a | £412 | £288 | £262 | £262 | £266 | n/a (was £262) | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | n/a | £332 (-4%) | £317 | £346 | £370 | £371 | £467 | £408 | £407 | n/a | n/a (was £518) | £304 | £306 | £284 | £284 | £284 | n/a (was £284) | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.69 (71) | n/a | £338 | £317 | £338 | £356 | £360 | n/a (was £438) | £417 | £400 | £417 | £512 | n/a (was £317) | £288 | £338 | £362 | £438 | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | n/a | £342 (-4%) | £328 | £358 | £329 | £323 | £372 | £348 | £336 | n/a | £658 | £247 | £272 | £272 | £272 | £272 | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | n/a | £298 | £306 | £354 | £339 | £336 | £412 | £362 | £353 | £495 | £597 (+1%) | £403 | n/a | n/a (was £358) | £358 | n/a (was £358) | £358 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.48 (29) | n/a | n/a | n/a | n/a | n/a | n/a | £362 | £342 | £325 | £342 | n/a | £342 | n/a (was £362) | £362 | £362 | £362 | £362 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (67) | £159 | £146 (-5%) | £158 | £170 | n/a | n/a | n/a | £178 | £185 | £307 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £234 | £234 | n/a (was £190) | £190 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (74) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £135 | n/a | n/a | n/a | £160 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.58 (43) | n/a | £217 | £222 | £239 | n/a | n/a | n/a | n/a | n/a | £328 | n/a | £198 (+1%) | £195 | n/a | n/a | £195 | £195 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £159 (1) | £332 (7) | £312 (6) | £342 (8) | £356 (5) | £360 (5) | £412 (5) | £355 (8) | £353 (7) | £342 (5) | £512 (5) | £288 (7) | £272 (7) | £287 (8) | £290 (8) | £290 (6) | £296 (9) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £280 (16) | £338 (25) | £317 (24) | £342 (30) | £356 (15) | £358 (14) | £420 (13) | £298 (44) | £316 (33) | £343 (31) | £505 (22) | £263 (55) | £281 (43) | £286 (42) | £288 (40) | £273 (44) | £258 (58) | |
| **Ours, room/night (status, min)** | | | | £201 Open, min 3 | £202 Open, min 3 | £205 Open, min 3 | £206 Open, min 3 | £227 Open, min 3 | £218 Open, min 3 | £247 Open, min 3 | £174 Open, min 3 | £180 Open, min 2/3 | £264 Open, min 2/3 | £338 Booked, min 3/4 | £185 Open, min 3 | £173 Open, min 3 | £169 Open, min 3 | £179 Open, min 3 | £157 Open, min 3 | £158 Open, min 3 | |
| **Ours, comparable basis** | | | | £380 | £307 | £285 | £312 | £298 | £281 | £359 | £250 | £237 | £353 | £463 | £262 | £273 | £269 | £280 | £255 | £256 | list = Smoobu ×1.15 (policy) + £149/n |
| **Our pct / vs kept median** | | | | P100 / +139% | P43 / -7% | P33 / -8% | P38 / -9% | P0 / -16% | P0 / -22% | P0 / -13% | P12 / -30% | P14 / -33% | P60 / +3% | excluded (not open) | P29 / -9% | P57 / +1% | P25 / -6% | P38 / -3% | P17 / -12% | P33 / -14% | |
| Our pct / vs wider median | | | | P81 / +36% | P40 / -9% | P29 / -10% | P43 / -9% | P20 / -16% | P14 / -22% | P15 / -15% | P23 / -16% | P21 / -25% | P58 / +3% | excluded (not open) | P49 / -0% | P47 / -3% | P31 / -6% | P38 / -3% | P41 / -6% | P48 / -1% | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 6 Dec | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Mon 21 Dec–Tue 22 Dec (1n) | Tue 29 Dec–Wed 30 Dec (1n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Sat 6 Feb–Thu 11 Feb (5n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | n/a | n/a | n/a | £469 | n/a | n/a | n/a | £379 | £378 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £369 | n/a | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.9 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £755 | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | n/a | n/a | n/a | £486 | n/a | n/a | n/a | £383 | £378 | £389 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (33) | n/a | n/a | n/a | £384 | n/a | n/a | n/a | n/a | n/a | £805 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | £464 (-4%) | n/a | n/a | £516 (-3%) | n/a | n/a | n/a | n/a | £488 | £510 (-2%) | added 18 Nov |
| **Kept median (n)** | | | | £464 (1) | – (0) | – (0) | £478 (4) | – (0) | – (0) | – (0) | £381 (4) | £378 (3) | £489 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £464 (5) | £519 (3) | £1,048 (1) | £469 (9) | £765 (2) | – (0) | £578 (4) | £383 (11) | £401 (6) | £467 (9) | |
| **Ours, room/night (status, min)** | | | | £430 Open, min 2 | £469 Booked/Open, min 2/3 | £558 Booked, min 3 | £444 Open, min 2 | £1,908 Open, min 1 | £2,490 Open, min 1 | £666 Booked, min 4 | £417 Open, min 3 | £430 Booked, min 4 | £436 Open, min 4 | |
| **Ours, comparable basis** | | | | £427 obs | £456 | £524 | £437 obs | £1,655 obs | £2,100 obs | £607 | £440 obs | £336 sold | £432 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | P0 / -8% | excluded (not open) | excluded (not open) | P25 / -8% | n = 0 | n = 0 | excluded (not open) | P75 / +16% | P0 / -11% | P25 / -12% | |
| Our pct / vs wider median | | | | P20 / -8% | excluded (not open) | excluded (not open) | P33 / -7% | P100 / +116% | n = 0 | excluded (not open) | P73 / +15% | P0 / -16% | P33 / -8% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 6 Dec | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Sat 12 Dec–Sun 13 Dec (1n) | Fri 18 Dec–Sun 20 Dec (2n) | Sat 19 Dec–Mon 21 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.67 (15) | £314 | £322 (-7%) | n/a | n/a | £438 | £430 (-4%) | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (62) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | n/a | £350 | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | n/a | £397 | n/a | n/a | £425 | £418 | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.71 (55) | n/a | n/a | n/a | n/a | £1,188 | n/a | £1,212 (+1%) | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | £556 | £556 | n/a | n/a | n/a | £584 (-4%) | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.64 (28) | n/a | n/a | n/a | n/a | n/a | n/a | £531 (-4%) | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | £311 | £342 (-6%) | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 5 | 4.67 (60) | £320 | £320 | n/a | n/a | £320 | £352 | n/a | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £318 (4) | £346 (6) | – (0) | – (0) | £432 (4) | £424 (4) | £872 (2) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £370 (26) | £362 (38) | £769 (18) | £1,942 (6) | £698 (23) | £634 (27) | £599 (30) | |
| **Ours, room/night (status, min)** | | | | £281 Booked/Open, min 2/3 | £308 Booked, min 3 | £436 Booked/Open, min 1/3 | £510 Open, min 1 | £342 Blocked, min 4 | £342 Blocked, min 4 | £465 Blocked, min 4 | |
| **Ours, comparable basis** | | | | £298 | £321 | £426 | £540 obs | £348 | £348 | £450 | obs = own Airbnb card; sold = paid room + £129 cleaning ÷ n; else 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | excluded (not open) | excluded (not open) | excluded (not open) | n = 0 | excluded (not open) | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | excluded (not open) | excluded (not open) | excluded (not open) | P0 / -72% | excluded (not open) | excluded (not open) | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 6 Dec | Tue 8 Dec–Thu 10 Dec (2n) | Thu 10 Dec–Sun 13 Dec (3n) | Fri 11 Dec–Sun 13 Dec (2n) | Fri 11 Dec–Mon 14 Dec (3n) | Wed 16 Dec–Sun 20 Dec (4n) | Thu 17 Dec–Sun 20 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Sat 19 Dec–Mon 21 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Tue 5 Jan–Sun 10 Jan (5n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.87 (45) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £444 (+2%) | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £264 | £250 | £270 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (380) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £256 | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.81 (26) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £375 (+3%) | £338 | £364 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.74 (27) | £584 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £453 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (20) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 (+1%) | n/a | £263 (-2%) | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £584 (1) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £339 (4) | £294 (2) | £317 (6) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £502 (5) | £393 (4) | £360 (2) | £368 (4) | £570 (6) | £587 (4) | £518 (5) | £522 (1) | £578 (3) | £729 (5) | £666 (4) | £669 (4) | £304 (20) | £329 (17) | £347 (16) | |
| **Ours, room/night (status, min)** | | | | £324 Blocked, min 3 | £380 Open, min 3 | £401 Open, min 3 | £381 Open, min 3 | £357 Open, min 2/3 | £371 Open, min 2/3 | £373 Open, min 2/3 | £378 Open, min 2 | £630 Open, min 3/4 | £604 Open, min 3/4 | £585 Open, min 3/4 | £517 Open, min 3 | £315 Open, min 3 | £294 Open, min 3/4 | £274 Open, min 4 | |
| **Ours, comparable basis** | | | | £324 | £324 obs | £401 | £324 obs | £295 obs | £318 obs | £319 obs | £347 obs | £491 obs | £465 obs | £459 obs | £517 | £277 obs | £242 obs | £274 | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); else PriceLabs room, cleaning not added |
| **Our pct / vs kept median** | | | | excluded (not open) | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | P25 / -18% | P0 / -18% | P50 / -14% | |
| Our pct / vs wider median | | | | excluded (not open) | P0 / -18% | P100 / +11% | P0 / -12% | P0 / -48% | P0 / -46% | P0 / -38% | P0 / -34% | P33 / -15% | P0 / -36% | P0 / -31% | P25 / -23% | P35 / -9% | P12 / -26% | P25 / -21% | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 6 Dec | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | n/a | n/a | n/a | £252 | n/a | n/a | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | n/a | n/a | £352 | £352 | £352 | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (19) | £246 | £246 | £260 | £246 | £253 | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.77 (47) | n/a | n/a | £302 | £302 | £302 | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | n/a | n/a | n/a (was £302) | £302 | n/a | £302 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | n/a | n/a | £290 | n/a (was £290) | £290 | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | n/a | n/a | n/a | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (21) | £218 | n/a | n/a | n/a | n/a | £276 | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (21) | n/a | n/a | n/a | n/a | n/a | £350 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (17) | n/a (was £264) | n/a (was £264) | n/a | n/a | £241 | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.81 (16) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £232 (2) | £246 (1) | £296 (4) | £302 (5) | £290 (5) | £308 (5) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £266 (12) | £262 (12) | £318 (14) | £285 (23) | £279 (24) | £328 (16) | |
| **Ours, room/night (status, min)** | | | | £565 Open, min 3 | £565 Open, min 3 | £565 Open, min 4 | £565 Open, min 3 | £565 Open, min 3/4 | £565 Open, min 4 | |
| **Ours, comparable basis** | | | | £565 | £565 | £565 | £565 | £565 | £565 | Smoobu room |
| **Our pct / vs kept median** | | | | P100 / +144% | P100 / +129% | P100 / +91% | P100 / +87% | P100 / +95% | P100 / +83% | |
| Our pct / vs wider median | | | | P100 / +112% | P100 / +116% | P100 / +78% | P100 / +98% | P100 / +102% | P100 / +72% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 6 Dec | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | n/a | n/a | n/a | £150 | £160 | £206 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.94 (54) | n/a | n/a | £315 | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | n/a | n/a | £194 | £205 (+1%) | £278 (+1%) | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (92) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.69 (67) | n/a | n/a | n/a | £151 (-2%) | n/a | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.44 (172) | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.77 (30) | £228 | £228 | n/a | n/a | £228 | £228 | none listed |
| **Kept median (n)** | | | | £228 (1) | £228 (1) | £315 (1) | £151 (3) | £205 (3) | £228 (3) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £247 (3) | £228 (3) | £315 (1) | £151 (7) | £203 (8) | £304 (9) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |

**EW comps, search parameter adults=2**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 6 Dec | Fri 11 Dec–Mon 14 Dec (3n) | Sun 13 Dec–Wed 16 Dec (3n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £412 | £372 | £369 | £398 | £375 | £426 | n/a | £273 | £273 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | £245 | n/a | n/a | n/a | n/a | £252 | £252 | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | £150 | £140 | n/a | n/a | n/a | n/a | £189 | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | £197 | £189 | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | £248 | n/a | n/a | £205 | £210 | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.58 (71) | n/a | £203 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | n/a | n/a | £240 | n/a | n/a | n/a | £174 | £181 | £188 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (38) | n/a | n/a | £277 | n/a | £372 | n/a | n/a | n/a | £284 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | n/a | n/a | £370 | £370 | £365 | n/a | £300 | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | £259 | £259 | £259 | £259 | £237 | n/a | n/a | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £375 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | £214 | £214 | n/a | n/a | n/a | £231 | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | n/a | £233 | n/a | n/a | n/a | n/a | £216 | £216 | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (2) | n/a | £199 | £206 | n/a | n/a | n/a | £193 | n/a | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £335 (2) | £245 (5) | £268 (6) | £314 (4) | £368 (4) | £426 (1) | £205 (5) | £231 (8) | £273 (7) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £353 (16) | £233 (49) | £223 (63) | £278 (28) | £277 (32) | £398 (16) | £213 (63) | £218 (59) | £211 (57) | |
| Wider 1-bed only (n) | | | | | £406 (4) | £231 (18) | £191 (23) | £248 (11) | £239 (10) | £399 (4) | £205 (21) | £221 (22) | £216 (17) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £253 / £238 (Booked / Booked/Open, min 3/4) | £208 / £195 (Booked/Open / Open, min 3) | £212 / £199 (Open / Open, min 3) | £238 / £224 (Open / Open, min 3/4) | £232 / £218 (Open / Open, min 3/4) | £293 / £268 (Booked / Open, min 4) | £182 / £182 (Open / Open, min 3/4) | £191 / £191 (Open / Open, min 3/4) | £192 / £192 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | booked | part booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | **£205** (strike £986 total) | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | part booked | **£191** (strike £678 total) | **£193** (strike £688 total) | not returned (min 4 on Fri arrival) | **£195** (strike £937 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (Smoobu total ÷ n, all-in)** | | | | | – | – | – | – | – | **£237** (13; room £176.83) | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | 19 card P20 / -22% · P18 / -18% | 19 card P17 / -28% · P32 / -13% | n/a (no card) | 13 card P0 / -44% · P12 / -26%<br>19 card P0 / -47% · P9 / -30% | sold P0 / -44% · P6 / -41% | n/a (no card) | n/a (no card) | n/a (no card) | |

**EW comps, search parameter adults=4**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 6 Dec | Fri 11 Dec–Mon 14 Dec (3n) | Sun 13 Dec–Wed 16 Dec (3n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £448 | £408 | £405 | £434 | £411 | £462 | n/a | £309 | £309 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | £295 | n/a | n/a | n/a | n/a | £302 | £302 | £302 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | £150 | n/a | n/a | n/a | n/a | £189 | £189 | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | £197 | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | £288 | £276 | n/a | £245 | £250 | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.58 (71) | n/a | £203 | n/a | n/a | n/a | n/a | £270 | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | n/a | n/a | £240 | n/a | n/a | n/a | £174 | £181 | £188 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | £276 | £276 | n/a | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (38) | n/a | n/a | £297 | £406 | £392 | n/a | n/a | n/a | £304 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | n/a | n/a | n/a | £370 | £365 | n/a | £300 | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | £259 | £259 | £259 | £259 | £237 | n/a | £259 | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | £435 | £435 | £435 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | £214 | £214 | n/a | n/a | n/a | £231 | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | n/a | £233 | n/a | n/a | n/a | n/a | £216 | £216 | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (2) | n/a | £199 | £206 | n/a | n/a | n/a | £193 | n/a | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £353 (2) | £259 (5) | £278 (4) | £370 (5) | £365 (5) | £462 (1) | £264 (10) | £273 (10) | £301 (8) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £361 (17) | £245 (51) | £235 (59) | £301 (29) | £309 (33) | £397 (17) | £235 (86) | £247 (95) | £244 (90) | |
| Wider 1-bed only (n) | | | | | £424 (4) | £238 (20) | £191 (23) | £258 (10) | £259 (11) | £397 (5) | £211 (26) | £226 (25) | £221 (24) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £253 / £238 (Booked / Booked/Open, min 3/4) | £208 / £195 (Booked/Open / Open, min 3) | £212 / £199 (Open / Open, min 3) | £238 / £224 (Open / Open, min 3/4) | £232 / £218 (Open / Open, min 3/4) | £293 / £268 (Booked / Open, min 4) | £182 / £182 (Open / Open, min 3/4) | £191 / £191 (Open / Open, min 3/4) | £192 / £192 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | booked | part booked | **£233** (strike £812 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | part booked | **£221** (strike £768 total) | **£223** (strike £778 total) | not returned (min 4 on Fri arrival) | **£225** (strike £1,057 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (Smoobu total ÷ n, all-in)** | | | | | – | – | – | – | – | **£237** (13; room £176.83) | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | 19 card P40 / -15% · P37 / -10% | 13 card P0 / -16% · P49 / -1%<br>19 card P0 / -20% · P47 / -5% | n/a (no card) | 19 card P0 / -38% · P12 / -27% | sold P0 / -49% · P6 / -40% | n/a (no card) | n/a (no card) | n/a (no card) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list price (Smoobu × 1.15 per policy) + £149 ÷ n. **P11 cancellation payout (9–14 Dec): NOT CHECKED**; neither the Smoobu snapshot nor the PriceLabs feed shows a retained amount.
- **P11 darts 14–18 Dec cause** is inferred from the 9 Dec reason call (−20% Occupancy Based Adjustment); 14–18 Dec reasons not called.
- **EW 19's NYE card absence: cause NOT CHECKED.** EW Fri–Mon (18–21 Dec, January) and 13's 2-adult 15–18 Dec values are **estimates** (0.72 × PriceLabs + £150 ÷ n, +£30/n in the adults=4 search). EW Airbnb identity (13 = 1830618525454456201, 19 = 1831296715867275872) is by elimination, not from the host dashboard. EW Booking.com listings: NOT CHECKED.
- **SEG 15–18 Jan** is an estimate on the same model. SEG is not in Smoobu, so occupancy uses PriceLabs booking status.
- **Sold-stay gaps (P05 6–11 Feb, EW 13 NYE) use comps still bookable on 6 Dec:** survivors, so an upper bound on the gap.
- **P05 21 / 29 Dec +300% DSOs:** intent NOT CHECKED; 21–22 Dec wider n 2, 29–30 Dec n 0.
- **P06 12 Dec wider median** includes three listings at £2,700 for one night (n 6), so it is unreliable.
- **Comp calendars NOT CHECKED** for 12 kept ids not returned today (P06 4, P14 2, P17 2, SEG 4); pages HTTP 200, kept. P06 1452940332365117153 replaced (HTTP 410).
- **Thin samples:** P11 8 Dec kept n 1; P05 December kept n 0–4; SEG kept n 0 on all December/NYE stays (wider n 1–6); P06 kept n 0–6; P17 n 1–3; EW NYE kept n 1.
- Card factors for P05/P06 stays where our card was not returned are inferred (0.765/0.900; 0.83/0.900).
- PriceLabs Nearby Listings / Market Dashboard percentiles not called. Whether Airbnb comp prices include VAT: NOT CHECKED. P05 parking/terrace: NOT CHECKED.
- `market.csv` belongs to the market agent; nothing written to it. P17 not in systems; P08 handback not searched. The P11 18 Oct base-rise recompute (cancellation out) is not in this lane.
