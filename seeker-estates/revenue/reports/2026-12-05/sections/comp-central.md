# Competitor positioning: CENTRAL/NORTH (D = 2026-12-05)

**Method**
- **Policy read first** (`data/policy.json`). Not raised again: P06 intentional blocks (numbers only), P14 special setup (numbers only), Booking.com Visibility Booster, promotion stacking, 15%/20% stay discounts, Booking.com +15% markup and derived rate plans, P08 handback (moot, not searched).
- **Comp ids unchanged for every unit; none replaced** (P05 6, P06 12, P11 12, P14 12, P17 7, SEG 11, EW 12 + 3 same-pin peers). All 89 kept/peer/own listing pages **HTTP 200** (checked 2026-12-05 07:06:42–07:09:14Z), so none is inactive. New reviews since 4 Dec: 1159915905276842600 (70 → 71), 1177548305209865323 4.57 (70) → 4.58 (71), 1595613237427991150 4.79 (14) → 4.81 (16), 1794531780314498444 (1 → 2), 2557770 (182 → 183), **912053248917940403 4.97 (30) → 4.90 (31)**. Ours unchanged: **P05 4.78 (40)**, **P06 4.38 (13)**, **SEG 0**, **EW 13 0**, **EW 19 0**.
  - Kept ids not returned on any stay today (pages live, calendars NOT CHECKED, kept): P06 854346637654279747, 1420126228540342938, 917140285217729256, 1452940332365117153, 1018722159796386217; P14 1435253477626754812, 1595613237427991150; P17 1242000869201075198, 975294297333089697 (**23rd day**); SEG 6620546, 1548502477554034012, 1165719843393058533, 40810873.
- **Searches:** 76 public Airbnb map searches on airbnb.co.uk, **checked 2026-12-05 07:06:10–07:25:06Z**, plus 7 tight-box own-card checks at the Eagle Wharf pin (07:24:14–07:24:39Z); 0 parse failures, no bot challenges. Same boxes, filters and search parameters as 4 Dec (P05 adults 7 min 4 bedrooms, P06/P11 adults 5, SEG adults 6, P14/P17 adults 3; EW box 51.5246–51.5446 N, −0.1066 to −0.0746 E, min 1 bedroom, adults 2 and adults 4). EW January searches hit the 15-page cap again, so the wider samples stop there.
- **Stays (same dates for comps and us):** defaults **Fri 11–Sun 13 Dec** (next Friday–Sunday), **Tue 8–Thu 10 Dec** (midweek), **Fri 1–Sun 3 Jan** (kept for the trend; D+30 = 4 Jan is covered by the 4–7 Jan stays). Specific stays: P05 7–9, 13–15 Dec, **21–22 and 29–30 Dec (its only open Christmas/NYE nights)**, 4–7 Jan, 6–11 Feb (sold), **13–17 Feb**; P11 **8–9 Dec**, **darts 14–19 Dec**, **23–26 Dec** (its only open nights in 20–27 Dec), January 3–6 / 5–7 / 8–10 / 15–17 / 19–21 / 26–28; P06 6–8, 12–13, 18–20 and **19–21 Dec**; SEG **NYE 29 Dec–2 Jan / 29 Dec–3 Jan / 30 Dec–3 Jan**, **18–21 and 19–21 Dec (20 Dec)**, January 4–7 / 5–10 / 15–18, plus 10–13 / 11–14 / 16–20 / 17–20 Dec; P14/P17 7–9, 14–16, 17–19 Dec; **EW 8–15 Dec (13's new sale), 15–18 Dec, 18–21 and 18–22 Dec, 29 Dec–3 Jan, January Fri–Mon 8–11 / 15–18 / 22–25**, plus 7–10 and 11–14 Dec; EW tight box 13–16, 15–18, 16–19, 18–22, 21–24 Dec, 29 Dec–3 Jan, 4–7 Jan.
- **Price basis:** comps = Airbnb total ÷ nights, after offers, **cleaning included, taxes excluded**. Ours = our own Airbnb card in the same search where returned (P05, P06, SEG, EW); sold stays = total paid incl. cleaning ÷ nights (Airbnb host-only fee, so this is the guest total ex taxes); P11 = list all-in Smoobu × 1.15 + £149 ÷ n (Booking.com live NOT CHECKED, WAF; not attempted); P14 = Smoobu room. Our prices from `data/snapshots/2026-12-05/prices.csv`; P05 5–17 Feb from PriceLabs `get_listing_prices` (refreshed 5 Dec 06:33:26Z).
- **PriceLabs (read-only, 8 calls, strictly one per message, all 200):** `get_user_logs` (listing, 4–5 Dec), `get_listing_prices` (P05 5–17 Feb; SEG 20 Dec with reason=true), `get_listing_date_overrides` (P11; SEG; P05), `get_pms_reservations` (3593000, stays 6–20 Dec: amounts and channel only), `get_customizations` (3593000). No write tool, no sync. No Smoobu call.
- **Rows written:** `data/snapshots/2026-12-05/comps.csv` already existed (copied forward by another agent). Under `flock .comps.csv.lock` I appended **1,846 rows** (60,201 → 62,047 data rows, all 11 fields): existing units 947 (153 kept, 744 wider, 50 `:ours`), **EW 899** (89 kept, 15 peer, 732 wider, 53 `EW:ours` incl. the two sold stays, plus 10 tight-box own cards). Tag `comp-central 2026-12-05`. No guest data, no booking references; `adults=` is the search parameter only.

## Overnight: edits, bookings and price moves (get_user_logs listing 4–5 Dec; prices.csv 4 Dec vs 5 Dec)
- **Edits in my batch: only 13 Eagle Wharf (3593000), Reyhan 5 Dec 00:09:47–00:10:24Z:** **24–26 Dec +5%**, **27 Dec +5% (min 2)**, **26 Dec min 3** (logged twice). PriceLabs 13: 24–27 Dec 231/234/240/235 → 242/245/239/246. **No log on P05, P06, P11, P14 or SEG** (the other two logged edits are P04, another lane). Overrides re-read today and unchanged: P11 8 Dec **+50%** (min 1), 9–16 Dec −7%, 17–18 Dec −5%, 23 Dec / 24–25 Dec −2%, **2 Jan–28 Feb −8%**; SEG 29–31 Dec +5% (min 4), 20 Dec min 2, **4 Jan–28 Feb −2%**; P05 7–8 / 13–14 Dec +5% (min 2), **21 Dec and 29 Dec +300% (min 1; last edited 9 Nov)**, January −2%, February −2% (min 4). 13's setup (`get_customizations`) is unchanged: occupancy profile Aggressive (−30% to 0 within 15 days), weekday/weekend min 3/4 within 90 days.
- **NEW: 13 Eagle Wharf sold on Airbnb, 8–15 Dec (7 n), made 4 Dec 11:10Z:** total **£1,145.00** = room £995.04 (PriceLabs ADR £142.15 × 7) + cleaning £150; commission £177.48 (15.5% of the total). Room = **0.7195 × PriceLabs booked_price £1,383** (191/194/210/224/222/175/167): the same 0.72 card model as 19's 7–13 Dec sale; no extra 7-night cut is visible. **All-in £163.57/n vs comps on the same dates: P0, −50% vs kept (£329, n 1), −48% vs wider (£315, n 12), 1-bed only £365 (n 4)** (5 Dec survivors 3 days out: an upper bound on the gap).
  - **The "~20% rise on 6–14 Dec" on 13 is on these booked nights** (plus 6 Dec blocked and 7 Dec, now a 1-night orphan between a block and the booking, min 3, PriceLabs `unbookable` 1). Booked nights 8–12 Dec now show 235/234/254/274/270, identical to 19's booked nights: **no revenue effect**. 13 occupancy next 30 (PriceLabs) 27% → **47%** vs market 53%.
  - **Is 13 back on Airbnb?** **Yes for the nights still open:** its card is returned for 15–18 Dec (wide search, both party sizes), 16–19, 18–22 and 21–24 Dec and 4–7 Jan (tight box). 7–14 Dec is now 7 Dec orphan + the sale. Yesterday's 07:40Z absence came **before** this 11:10Z booking, so the booking does not explain it; but the sale shows Airbnb was taking bookings for 13 that day. Cause of the 4 Dec absence: still NOT CHECKED.
- **The common 20 Dec drop is the Occupancy Based Adjustment, not an edit.** `get_listing_prices` reason=true for SEG 20 Dec: seasonality +2% (£460), demand factor −4% (£441), **Occupancy Based Adjustment −20% → £353** (was £459 yesterday; base £450, optimal price £530, min £170; listing occupancy 0 for that date; DSO only min 2). 20 Dec is 15 days out today, so this fits 20 Dec entering the 0–15-day occupancy band, as 18–19 Dec did yesterday. Same night, no edit: P06 408 → 348 (blocked: policy), P11 276 → 243 (booked), P05 678 → 585 (booked), SEG 459 → 353 (open), 13 236 → 222 (open). That the band boundary explains every unit is an inference from one reason call; the occupancy profiles of P05/P06/P11/SEG were not read.
- **Cuts on booked nights (no revenue effect):** P05 20–28 / 30 Dec–3 Jan −5% to −14% (only 21 and 29 Dec open, see P05); P11 20–22, 26 Dec–2 Jan −6% to −13%.
- **Other engine moves on open nights:** P11 **23–25 Dec 291/272/273 → 274/252/259 (−5% to −7%)**; P05 **4 Jan 376 → 462 (+23%)** and SEG **4 Jan 279 → 346 (+24%)** (engine, no edit; cause NOT CHECKED); EW 19 3–4 Jan 186/180 → 172/167 (−8%), 19–20 Dec 226/208 → 249/222.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider, open and sold stays | Rating ours vs kept median; review gap | Booked vs market, next 30 / 60 | Supported positioning |
|---|---|---|---|---|---|
| **P05 4BR** | 6 (0–4) + wider | **7–9 Dec card £423: P0 / −12%** (kept n 1 £482; wider P20 / −12%, n 5)<br>13–15 Dec £436.50: P25 / −8% (wider P33 / −7%)<br>**21–22 Dec card £1,806 (1 n, +300% DSO): wider P100 / +130%** (n 2: £587, £982); **29–30 Dec £2,078: no 4-bed comp offered (n 0)**<br>**Valentine's 13–17 Feb £432.50: P25 / −13%** (wider P33 / −7%)<br>4–7 Jan £418.33: P75 / +10% (wider P64 / +9%)<br>6–11 Feb SOLD £336.43: P0 / −22% (kept n 2) / −21% wider | **4.78 (40)** vs 4.50 (17); **+23** | **80% (24/30) vs 52%**; 45% vs 35% (PriceLabs; Smoobu 27/60) | `quality_premium` **+0.112**; `recommend` → **raise +21.2%** (booked +28 pts at P0–P33). **+11% vs median** supported. Smoobu room: **7–8 Dec ≈ £573** (now £425), **13–14 Dec £553–£565** (now £442.50), **13–16 Feb £539–£574** (now £439.00), 4–6 Jan ≈ £398–£401 (now £392.33: at level, hold). **Christmas/NYE: every night 20 Dec–3 Jan is booked except 21 and 29 Dec, so the overnight −5% to −14% cut has no revenue effect;** the two open nights sit at +300% (£2,105 / £2,461 room). If they are meant to sell, the evidence supports ≈ £885 room on 21 Dec (median + 11%, n 2: thin); if they are meant to block 1-night gaps, they work as blocks. Question for Corentin, not a proposal. |
| **P11 2BR** | 12 (1–10) | **8 Dec list £467.55: P100 / +64% vs wider** (n 17; above the dearest £433; kept n 1 £159)<br>**Darts 14–19 Dec £262.33: P14 / −22%** (wider P31 / −15%)<br>**23–26 Dec £350.58 after the overnight cut: P60 / +3%** (wider P59 / +4%)<br>**January: P22–P30 / −6% to −13%** (wider P32–P51 / 0% to −10%) | Booking.com only: no comparable rating (kept median 4.66 (38.5)) | **67% (20/30) vs 49%**; 33% vs 32% (PriceLabs 67% / 33%) | `quality_premium` 0; `recommend` → **raise +10% below P75** (8 Dec: +5% at P100, mechanical). **8 Dec: remove the +50%** (room £277 → ≈ £185, list ≈ £361: P76 / +27% vs wider). **Darts: +10% (room ≈ £222; median level £241–£266)** — 11th day below P30 kept; the −7% / −5% are Reyhan's: confirm or revert. **23–26 Dec: undo the overnight −6% (room £261.67 → £278.67, list £370: P60 kept / P71 wider)**. **January: remove the −8%** (median-level rooms £162–£208 vs ours £157–£178). |
| **SEG 3BR** (reference, not mapped) | 11 (0–6) | **NYE 29 Dec–3 Jan card £484.20: P20 / −34% vs wider** (£729, n 5); 29 Dec–2 Jan £510.75 P25 / −25%; 30 Dec–3 Jan £478.75 P0 / −28%; kept n 0<br>**20 Dec (OBA −20%): 18–21 Dec card £318.67 P0 / −38%** (wider £518, n 5); 19–21 Dec £347.50 P0 / −49% (n 2)<br>**January 4–7 £267: P25 / −20%** (wider P37 / −12%); 5–10 £232.80 P0 / −21% (wider P13 / −29%); 15–18 no card (min 4), estimate £250: P0 / −21% (wider P14 / −26%) | **0 reviews** vs 4.87 (33); −33 | 31% (8/26 sellable) vs 48%; PriceLabs 43% / 22% vs 48% / 30% | `quality_premium` 0; `recommend` → fix-listing (sellable count) / raise +5% (PriceLabs, −5 pts at P0–P37). **NYE: card now level with the cheapest NYE 3-bed (£483, rated 3.14); next is £573 (4.28).** Supported: **≈ +18% on the NYE card (to the next-cheapest £573), then the median less a 0-review allowance**; 20 Dec / 18–21 Dec: **≈ +27% (to the cheapest 3-bed, £405)**; January: **remove the −2%** and the 0.9 Airbnb layer, not a PriceLabs cut. |
| **EW 13 / 19** (reference, not mapped) | 12 (0–10) | **13 SOLD 8–15 Dec £163.57: P0 / −50% kept, −48% wider**<br>**15–18 Dec cards 13 = 19 = £201.33: P17 / −33% kept, P32 / −9% wider** (4-adult £231: P33 / −18%, P46 / −2%)<br>**18–21 Dec (Fri–Mon): still no card** (Fri min 4); estimate £220 → P0 / −30% kept, P17 / −21% wider<br>**18–22 Dec: 13 £206.25 / 19 £201.75: P0 / −31% to −33% kept, P9 / −26% to −28% wider**<br>**NYE 19 card £222.60: wider P6 / −40%** (kept n 0; 1-bed only £271; 4-adult £253: P0 / −46% kept n 1)<br>**January Fri–Mon: no card**; estimates £181–£188: P0–P20 / −19% to −27% kept, P23–P32 / −11% to −14% wider | 0 reviews (both) vs 4.82 (35) | 13: **47%** (was 27%), 19: 27% vs 53% (PriceLabs, next 30) | `quality_premium` 0; `recommend` → **fix-listing, 0%** (13 −6 pts at P17–P32; 19 −26 pts). Same evidence as 4 Dec: every sale and card is at P0–P32. Supported: **weekend min 4 → 3 so Fri–Mon stays can be booked; cards at the median less ≈10% new-listing allowance: +22% to +31% on 18–22 Dec, 0% (wider) to +34% (kept) on 15–18 Dec, +10% (1-bed only) to +49% (1–2 bed) on 19's NYE, +2% to +24% on January**. Use the layers (0.72 card factor, Aggressive occupancy profile), not base 295. |
| **P06 2BR** (numbers only) | 12 (0–3) | 6–8 Dec card £300.50: kept P50 / −5% (n 2), wider P17 / −33% (n 24)<br>12–13 Dec card £561: wider P0 / −44% (n 4)<br>**20 Dec: blocked** (policy; PriceLabs 408 → 348 immaterial): 19–21 Dec comps kept £529 (n 2), wider £715 (n 19) | 4.38 (13) vs 4.655 (28); −15 | 63% (5/8 sellable) vs 51%; PriceLabs 90% / 95% | `quality_premium` **−0.11 → −11% vs median**. Policy: numbers only. |
| P08 2BR | not searched | – | – | handback | Moot (policy). |
| P14 1BR | 12 (2–6) | P100 on every kept stay | not on Airbnb; kept median 4.865 (20.5) | 0% vs 46% / 29% | Numbers only: **£565 = +76% to +129% vs kept median, +72% to +124% vs wider**. |
| P17 1BR | 7 (1–3) | n/a | kept median 4.70 (54) | n/a | Not in PriceLabs/Smoobu: reference set only. |

**Day-on-day (same kept ids, same stays):**
- **P05 7–9 Dec:** card £423.00 → £423.00; kept £499 → **£482** (n 1; 1481043902711346984 −3%): −15% → **−12%**. 2 days out, still open.
- **P05 13–15 Dec:** £439.50 → **£436.50** (room 446.50 → 442.50, engine); kept £446 (4) → **£477** (4; 1363636555926649515 +15%): −2% → **−8%**.
- **P05 Valentine's:** £435.25 → **£432.50**; kept £498 → £495: −13% → **−13%** (13th day at or below P40). **4–7 Jan:** £394 → **£418.33** (4 Jan room +23%, engine) vs £381: +3% → **+10%**.
- **P11 8 Dec:** list £467.55 → £467.55; wider £310 → £285 (n 19 → 17), kept £173 → £159: +51% → **+64%**. **Darts:** £264.40 → £262.33; kept £346 → £336: −24% → −22%. **23–26 Dec:** list £370.13 → **£350.58** (−5%, engine) while kept £417 (n 7) → £342 (n 5; 1542815721953379556 £555 and 1543632408013225027 £520 no longer offered): −11% → **+3%**.
- **SEG:** NYE cards £505.25 / £479.60 / £475.25 → **£510.75 / £484.20 / £478.75** (+1%, engine); 16–20 Dec £296.25 → £294.50; 17–20 Dec £318.67 → £316.67; **4–7 Jan £251 → £267**; 5–10 Jan £234 → £232.80.
- **P06 6–8 Dec:** card £301.00 → £300.50; kept £306 (2) → £318 (2).
- **P14:** £565 flat; kept 7–9 Dec £255 → £246, 8–10 Dec £302 → £255 (n 5 → 2), 14–16 Dec £290 → £296, 17–19 Dec £290 → £278, 1–3 Jan £321 → £321.
- **P17:** 14–16 Dec £163 → £154; 17–19 Dec £184 → £204 (n 2 → 3).
- **EW:** 19's NYE card £222 → **£223** (2-adult), £252 → £253 (4-adult); 13 returned again (15–18 Dec onward); EW 4-adult kept January medians £264 / £270 / £276 → £259 / £273 / £270.


## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Stay | Smoobu room 5 Dec (4 Dec); min | Our Airbnb card all-in/night (4 Dec) | Kept median (n) | Pct / vs | Wider (n) | +11.2% supported Smoobu room; median-level |
|---|---|---|---|---|---|---|
| **7–9 Dec** (+5% DSO) | 425/425 = **£425.00** (£425.00); min 2 | **£423.00** (£423.00) | £482 (1) | **P0 / −12%** | £482 (5): P20 / −12% | **£573**; £502 |
| 13–15 Dec (+5% DSO) | 448/437 = **£442.50** (£446.50); min 2 | **£436.50** (£439.50) | £477 (4) | P25 / −8% | £469 (9): P33 / −7% | **£553–£565**; £485–£495 |
| **21–22 Dec** (+300% DSO) | **£2,105** (£2,218); min 1 | **£1,806** | – (0) | n = 0 | £784 (2: £587 rated 4.62, £982 rated 4.67): **P100 / +130%** | £885 (thin); £770 |
| **29–30 Dec** (+300% DSO) | **£2,461** (£2,622); min 1 | **£2,078** | – (0) | n = 0 | – (0): no 4-bed offered for that night | – |
| 20 Dec, 22–28 Dec, 30 Dec–3 Jan | booked (ADR £493.70 / £646.85 / £637.74) | – | – | – | – | – |
| 4–7 Jan (−2% DSO) | 462/359/356 = **£392.33** (£365.33); min 3 | **£418.33** (£394.00) | £381 (4) | P75 / +10% | £383 (11): P64 / +9% | **£398–£401**; £351–£353 |
| 6–11 Feb **SOLD** 4 Dec | paid room £1,487.14 + £195 | **£336.43** (sold) | £434 (2) | P0 / −22% | £427 (5): P0 / −21% | – |
| **13–17 Feb, Valentine's** (−2% DSO) | user_price 464/432/425/435 = **£439.00** (£440.50); min 4 | **£432.50** (£435.25) | £495 (4) | **P25 / −13%** | £467 (9): P33 / −7% | **£539–£574**; £479–£511 |

- Card factor (card room ÷ Smoobu): 0.766 (December), 0.901 (Jan), 0.874 (Feb).
- `quality_premium(4.78, 4.50)` = +0.112; `recommend(0.80, 0.52, P0–P33, 0.112)` → **raise +21.2%**; 4–7 Jan (P75 kept) → raise +5% (quality level £398–£401 vs £392.33 today: at level).
- **Christmas/NYE after the overnight cut:** P05 is sold every night 20 Dec–3 Jan except the two single nights at +300%. The engine's −5% to −14% on 20–30 Dec only moved booked nights and the two +300% nights (−5% / −6%). No revenue effect.
- Differentiators: 912053248917940403 (4.90, Superhost, lift, park view; £755 on 4–7 Jan) and 1639043256346803626 (4.91, Superhost, terrace, parking; £805 at Valentine's) are the quality peers; the cheap end (£367–£390) is rated 3.93–4.24. Our parking/terrace NOT CHECKED.

## P11 Camden (3064196; Booking.com only)

| Stay | Ours room avg 5 Dec (4 Dec) | List all-in ×1.15 | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs | Median-level Smoobu room kept / wider |
|---|---|---|---|---|---|---|
| **8 Dec** (1n, min 1; +50% DSO live) | **£277** (£277) | £467.55 | £159 (1) | P100 / +194% | £285 (17); **P100 / +64%** | £9 / £118 |
| **14–19 Dec, darts** (9–16 Dec −7%, 17–18 Dec −5%) | **£202.20** (£204.00) | £262.33 | **£336 (7)** | **P14 / −22%** | £307 (39); P31 / −15% | **£266 / £241** |
| **23–26 Dec** (−2% DSOs; overnight engine cut) | **£261.67** (£278.67) | £350.58 | £342 (5) | P60 / +3% | £338 (34); P59 / +4% | £254 / £251 |
| 3–6 Jan | £175.67 (£166.67) | £251.68 | £288 (7) | P29 / −13% | £250 (57); P51 / 0% | £208 / £174 |
| 5–7 Jan | £157.00 | £255.05 | £280 (8) | P25 / −9% | £285 (47); P32 / −10% | £178 / £183 |
| 8–10 Jan | £169.00 | £268.85 | £290 (7) | P29 / −7% | £289 (44); P32 / −7% | £187 / £186 |
| 15–17 Jan | £178.00 | £279.20 | £296 (7) | P29 / −6% | £295 (41); P34 / −5% | £193 / £192 |
| 19–21 Jan | £158.00 | £256.20 | £284 (9) | P22 / −10% | £269 (47); P47 / −5% | £182 / £169 |
| 26–28 Jan | £157.00 | £255.05 | £290 (10) | P30 / −12% | £261 (60); P43 / −2% | £187 / £162 |

- **8 Dec (3 days out):** list **+64% over the wider median (P100, n 17) and above the dearest comp (£433)**. **Supported: remove the +50%** (room ≈ £185 → list ≈ £361: P76 / +27% vs wider).
- **Darts (14–19 Dec):** 11th day below P30 kept. Corentin asked on 24 Oct to leave the darts override as it was (+5%), so the −7% (9–16 Dec) and −5% (17–18 Dec) go to Corentin as **confirm or revert**. Supported: +10% (list £285.58: P14 kept / P36 wider); median level £241–£266.
- **20–27 Dec:** only 23–25 Dec are open (20–22 and 26–27 Dec booked, ADR £228.38 / £233.84). The overnight cut on the open nights (291/272/273 → 274/252/259) moved list from £370 to £351; the move from P43 to P60 kept came mostly from two dearer kept comps no longer being offered. `recommend` → raise +10% (booked +18 pts, below P75). **Supported: undo the cut** (room £278.67 → list £370.14: P60 kept / P71 wider, +9.5% vs wider).
- **January:** list P22–P30 kept / P32–P51 wider. **Supported: remove the −8%** (+8.7%).
- `recommend`: Smoobu 20/30 = 67% vs 49% → raise +10% below P75 (PriceLabs 67% → same). `quality_premium` 0.

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): numbers only (policy)
- 6–8 Dec: Smoobu 296/268 (£282.00), card **£300.50**; kept £318 (n 2) P50 / −5%; wider £446 (n 24) P17 / −33%.
- 12–13 Dec: Smoobu £538 (+75% DSO, min 1), card **£561**; kept n 0; wider £994 (n 4) P0 / −44%.
- **20 Dec: blocked** (policy): PriceLabs 408 → 348 overnight (Occupancy Based Adjustment window, see above) on a blocked night: no effect. Comps for reference: 19–21 Dec kept £529 (n 2: 1700204078606711134 £450, 1259401393497276633 £608), wider £715 (n 19); 18–20 Dec kept £1,188 (n 1), wider £668 (n 27).
- 8–11 Dec booked; 13 Dec–31 Jan blocked (policy, excluded).
- `quality_premium(4.38, 4.655)` = −0.11 → −11% vs median.

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)
- **NYE run (still open):** PriceLabs 29 Dec–2 Jan **703/683/683/559/526** (was 691/674/674/559/524), 3 Jan 372; min 4 on 29–31 Dec and 3 Jan, min 3 on 1–2 Jan; 21–28 Dec booked. Cards: **29 Dec–2 Jan £510.75** vs wider £685 (n 4) P25 / −25%; **29 Dec–3 Jan £484.20** vs £729 (n 5) **P20 / −34%**; **30 Dec–3 Jan £478.75** vs £666 (n 4) P0 / −28%. Kept n 0 on all three. The 29 Dec–3 Jan wider set: £483 (rated 3.14), £573 (4.28), £729 (4.20), £754 (4.67), £903 (4.75). **Card = 0.72 × PriceLabs + £150** (0.72 × £3,154 + £150 = £2,420.88 = £484.18/n). Our card is now level with a 3.14-rated listing and 16% below the next one.
- **20 Dec:** PriceLabs 459 → **353** (Occupancy Based Adjustment −20%; reason call above). Cards **18–21 Dec £318.67** (wider £518, n 5: £405 / £458 / £518 / £669 / £757) **P0 / −38%**; **19–21 Dec £347.50** (wider £679, n 2) P0 / −49%. Kept n 0.
- **January:** 4–7 Jan card **£267** (4 Jan PriceLabs 279 → 346) vs kept £332 (4) P25 / −20%, wider £303 (19) P37 / −12%; 5–10 Jan **£232.80** vs kept £294 (2) P0 / −21%, wider £329 (15) P13 / −29%; 15–18 Jan (Fri–Mon, min 4 on Fri) **no card**: estimate 0.72 × £834 + £150 ÷ 3 = **£250** vs kept £317 (6) P0 / −21%, wider £337 (21) P14 / −26%. The **4 Jan–28 Feb −2%** override is still live.
- December: 10–13 card £320 (wider £392, P0 / −18%); 11–14 £321 (wider £395, P0 / −19%); 16–20 £294.50 (wider £570, P0 / −48%); 17–20 £316.67 (wider £587, P0 / −46%).
- `quality_premium` 0 (0 reviews); `recommend` → fix-listing (8/26 = 31% vs 48%) / raise +5% (PriceLabs 43% vs 48%). **Supported: at least the next-cheapest comp on every stay (NYE ≈ +18%, 18–21 Dec ≈ +27%), then the median less a 0-review allowance; lever = the Airbnb 0.72 layer and the January −2%, not a PriceLabs cut.**

## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)

**13 vs 19 today.** Same settings as 4 Dec (base 295 / min 165 / max 850; Aggressive profile; min 3/4). PriceLabs is identical on 13–20 Dec (both open 15–20 Dec: 205/212/213/239/249/222) and from 3 Jan within £3 except 3–4 Jan (13 194/188 vs 19 172/167). 13 sits above 19 on 21–28 Dec (e.g. 21 Dec 227 vs 202; 24–27 Dec 242/245/239/246 vs 215/218/223/209), after Reyhan's +5% on 13 overnight and 19's +5% on 23–26 Dec. Both cards = 0.72 × PriceLabs + £150 (verified on all 10 tight-box cards, e.g. 13 21–24 Dec 0.72 × £677 + £150 = £637.44 → £638).

**Sales so far vs comps:** 19 7–13 Dec £173.32 all-in (made 2 Dec); **13 8–15 Dec £163.57 (made 4 Dec): P0 / −48% to −55%**; 13 29 Dec–3 Jan £236.83: P12 / −36% wider (2-adult, kept n 0), P0 / −49% kept (4-adult, n 1).

**Open stays vs comps (Airbnb, 5 Dec):**
- **15–18 Dec (Tue–Fri; both open):** cards 13 = 19 = **£201.33** (2-adult; strike £717 total) / £231 (4-adult): **P17 / −33% kept (£299, n 6), P32 / −9% wider (£222, n 66)**, 1-bed only £206 (n 22); 4-adult P33 / −18% kept (£281), P46 / −2% wider (£235). Same-pin peers £214 / £205.
- **18–21 Dec (Fri–Mon; min 4 on Fri):** no card. Estimate £220.40 (both) → **P0 / −30% kept (£314, n 4), P17 / −21% wider (£278, n 30)**; 4-adult £250.40 → P0 / −29%, P22 / −13%.
- **18–22 Dec (Fri–Tue, bookable):** 13 **£206.25** (tight box) / 19 **£201.75**: **P0 / −31% / −33% kept (£301, n 4), P9 / −26% / −28% wider (£279, n 32)**; 4-adult 13 £236 / 19 £232: P0 / −35% / −36% kept (£365, n 5), P14 / −23% / −25% wider (£308).
- **29 Dec–3 Jan (19 open, min 4):** 19 card **£222.60** (strike £1,354): kept n 0, **wider P6 / −40% (£369, n 16)**, 1-bed only £271 (n 4); 4-adult £253: P0 / −46% kept (£468, n 1), P5 / −36% wider (£397, n 19).
- **January Fri–Mon (8–11, 15–18, 22–25 Jan; both open, min 4 Fri):** no card. Estimates 2-adult £181–£188: **P0–P20 / −19% to −27% kept (£228–£259), P23–P32 / −11% to −14% wider (£204–£217)**; 4-adult £211–£218: P20–P33 / −19% to −21% kept, P35–P40 / −8% to −9% wider.
- Tight-box only (no comp search): 13 16–19 Dec £209.67, 21–24 Dec £212.67, 4–7 Jan £184.67; 19 13–16 Dec £199.00, 21–24 Dec £197.33, 4–7 Jan £179.67.

**Positioning (EW):** `quality_premium` 0 (0 reviews on both). `recommend(0.47, 0.53, P17–P32, 0)` → **fix-listing, 0%** for 13; `recommend(0.27, 0.53, P0–P17, 0)` → fix-listing for 19. The level evidence has not changed: three sales so far at P0–P12, every live card at P0–P32. **Supported: weekend min 4 → 3 so Fri–Mon stays can be booked at all; cards toward the median less ≈10% new-listing allowance: +22% to +31% on 18–22 Dec, 0% (wider) to +34% (kept) on 15–18 Dec, +10% (1-bed only) to +49% (1–2 bed) on 19's NYE, +2% to +24% on January** — via the layers under the base (0.72 card factor; Aggressive occupancy profile), not base 295. The a-eaglewharf-0212 setup is still not applied (the only changes are Reyhan's +5% DSOs on 19 (3 Dec) and 13 (5 Dec)). Kept median rating 4.82 (35 reviews) vs 0.

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- £565 on every open night to 31 Jan; no edit, no price change overnight. Booked 0% next 30/60 vs market 46% / 29% (PriceLabs).
- Vs kept: 7–9 Dec +129% (3), 8–10 Dec +122% (2), 11–13 Dec +87% (5), 14–16 Dec +91% (6), 17–19 Dec +103% (4), 1–3 Jan +76% (4). Vs wider: +72% to +124%.

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)
- Kept medians: 7–9 Dec £228 (1), 8–10 Dec £228 (1), 11–13 Dec £315 (1), 14–16 Dec £154 (3), 17–19 Dec £204 (3), 1–3 Jan £228 (3). 975294297333089697 not returned for 23 days (page HTTP 200, kept).

## P08 Islington: handback — moot (policy). Not searched.


## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-05 07:06:10–07:25:06Z; nightly = total ÷ nights, after offers, cleaning included, taxes excluded; rating (reviews), sleeps and bedrooms from each listing page (5 Dec 07:06–07:09Z, all HTTP 200); (±%) = change vs 4 Dec for the same stay; "n/a" = not returned. Every priced row is in `data/snapshots/2026-12-05/comps.csv`.

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 5 Dec | Tue 8 Dec–Wed 9 Dec (1n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Sat 19 Dec (5n) | Wed 23 Dec–Sat 26 Dec (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | n/a | £424 (-4%) | £589 | £442 | n/a (was £555) | £498 | £273 | £298 | n/a (was £296) | £296 | £296 | £296 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (183) | n/a | n/a | n/a | £289 | n/a | £412 | £288 | £262 | £262 | £266 | £262 | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | n/a | £346 (-4%) | £467 | n/a (was £407) | n/a (was £520) | £518 | £304 | £306 | £284 | £284 | £284 | £284 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.69 (71) | n/a | £338 (-23%) | £438 | £400 | £417 | £512 | £317 | £288 | £338 | £362 | £438 | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | n/a | £358 (-4%) | £372 | £336 | n/a | £658 | £247 | £272 | n/a (was £272) | £272 | £272 | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | n/a | £298 | £412 | £352 (-1%) | £493 (-2%) | £592 (-1%) | £402 | n/a (was £358) | £358 | £358 | £358 | £358 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.48 (29) | n/a | n/a (was £362) | n/a | £325 | £342 | n/a | n/a | £362 | £362 | £362 | £362 | £362 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (67) | £159 (-8%) | £154 (-4%) | n/a | £185 | £307 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.72 (89) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £234 | n/a (was £234) | £190 | £190 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (74) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £135 | n/a | n/a | n/a | £160 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.58 (43) | n/a | £217 | n/a | n/a | £328 | n/a | £197 (+1%) | £195 | n/a | n/a | £195 | £195 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £159 (1) | £338 (7) | £438 (5) | £336 (7) | £342 (5) | £515 (6) | £288 (7) | £280 (8) | £290 (7) | £296 (7) | £284 (9) | £290 (10) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £285 (17) | £338 (29) | £431 (14) | £307 (39) | £338 (34) | £512 (23) | £250 (57) | £285 (47) | £289 (44) | £295 (41) | £269 (47) | £261 (60) | |
| **Ours, room/night (status, min)** | | | | £277 Open, min 1 | £249 Booked/Open, min 1/3 | £274 Booked, min 3 | £202 Open, min 2/3 | £262 Open, min 2/3 | £328 Booked, min 3/4 | £176 Open, min 3 | £157 Open, min 3 | £169 Open, min 3 | £178 Open, min 3 | £158 Open, min 3 | £157 Open, min 3 | |
| **Ours, comparable basis** | | | | £468 | £361 | £389 | £262 | £351 | £452 | £252 | £255 | £269 | £279 | £256 | £255 | list = Smoobu ×1.15 (policy) + £149/n |
| **Our pct / vs kept median** | | | | P100 / +194% | excluded (not open) | excluded (not open) | P14 / -22% | P60 / +3% | excluded (not open) | P29 / -13% | P25 / -9% | P29 / -7% | P29 / -6% | P22 / -10% | P30 / -12% | |
| Our pct / vs wider median | | | | P100 / +64% | excluded (not open) | excluded (not open) | P31 / -15% | P59 / +4% | excluded (not open) | P51 / +0% | P32 / -10% | P32 / -7% | P34 / -5% | P47 / -5% | P43 / -2% | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 5 Dec | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Mon 21 Dec–Tue 22 Dec (1n) | Tue 29 Dec–Wed 30 Dec (1n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Sat 6 Feb–Thu 11 Feb (5n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | n/a | n/a | n/a | £469 | n/a | n/a | n/a | £379 | £378 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £369 | n/a (was £367) | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.9 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £755 | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | n/a | n/a | n/a | £485 (+15%) | n/a | n/a | n/a | £383 | n/a (was £381) | £390 (-2%) | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (33) | n/a | n/a | n/a | £384 | n/a | n/a | n/a | n/a | n/a | £805 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | £482 (-3%) | n/a | n/a | £529 (-3%) | n/a | n/a | n/a | n/a | £490 | £523 (-1%) | added 18 Nov |
| **Kept median (n)** | | | | £482 (1) | – (0) | – (0) | £477 (4) | – (0) | – (0) | – (0) | £381 (4) | £434 (2) | £495 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £482 (5) | £519 (3) | £1,048 (1) | £469 (9) | £784 (2) | – (0) | £578 (4) | £383 (11) | £427 (5) | £467 (9) | |
| **Ours, room/night (status, min)** | | | | £425 Open, min 2 | £463 Booked/Open, min 2/3 | £554 Booked, min 3 | £442 Open, min 2 | £2,105 Open, min 1 | £2,461 Open, min 1 | £670 Booked, min 4 | £392 Open, min 3 | £432 Booked, min 4 | £439 Open, min 4 | |
| **Ours, comparable basis** | | | | £423 obs | £452 | £521 | £436 obs | £1,806 obs | £2,078 obs | £610 | £418 obs | £336 sold | £432 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | P0 / -12% | excluded (not open) | excluded (not open) | P25 / -8% | n = 0 | n = 0 | excluded (not open) | P75 / +10% | P0 / -22% | P25 / -13% | |
| Our pct / vs wider median | | | | P20 / -12% | excluded (not open) | excluded (not open) | P33 / -7% | P100 / +130% | n = 0 | excluded (not open) | P64 / +9% | P0 / -21% | P33 / -7% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 5 Dec | Sun 6 Dec–Tue 8 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Sat 12 Dec–Sun 13 Dec (1n) | Fri 18 Dec–Sun 20 Dec (2n) | Sat 19 Dec–Mon 21 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.67 (15) | £340 | £348 | n/a | n/a | n/a | £450 | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | £296 | n/a | n/a | n/a | n/a | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (62) | n/a (was £315) | n/a (was £315) | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | n/a | £350 | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | n/a | n/a (was £484) | n/a | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.71 (55) | n/a | n/a | n/a | n/a | £1,188 | n/a | £1,202 (-1%) | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | n/a | n/a (was £533) | n/a | n/a | n/a | £608 | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.64 (28) | n/a | n/a | n/a | n/a | n/a | n/a | £550 (-2%) | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | n/a | £364 (-4%) | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1452940332365117153](https://www.airbnb.co.uk/rooms/1452940332365117153) | 0.43 | 5 | 4.04 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| **Kept median (n)** | | | | £318 (2) | £350 (3) | – (0) | – (0) | £1,188 (1) | £529 (2) | £876 (2) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £446 (24) | £411 (34) | £744 (16) | £994 (4) | £668 (27) | £715 (19) | £740 (29) | |
| **Ours, room/night (status, min)** | | | | £282 Open, min 2 | £326 Booked, min 3 | £462 Booked/Open, min 1/3 | £538 Open, min 1 | £356 Blocked, min 4 | £356 Blocked, min 4 | £468 Blocked, min 4 | |
| **Ours, comparable basis** | | | | £300 obs | £335 | £448 | £561 obs | £360 | £360 | £453 | obs = own Airbnb card; sold = paid room + £129 cleaning ÷ n; else 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | P50 / -5% | excluded (not open) | excluded (not open) | n = 0 | excluded (not open) | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | P17 / -32% | excluded (not open) | excluded (not open) | P0 / -44% | excluded (not open) | excluded (not open) | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 5 Dec | Tue 8 Dec–Thu 10 Dec (2n) | Thu 10 Dec–Sun 13 Dec (3n) | Fri 11 Dec–Sun 13 Dec (2n) | Fri 11 Dec–Mon 14 Dec (3n) | Wed 16 Dec–Sun 20 Dec (4n) | Thu 17 Dec–Sun 20 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Sat 19 Dec–Mon 21 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Tue 5 Jan–Sun 10 Jan (5n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.87 (45) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £435 | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | n/a | n/a | n/a (was £413) | n/a (was £370) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £264 | £250 | £270 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (380) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £256 | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.81 (26) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | n/a (was £339) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £364 | £338 (-2%) | £364 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.74 (27) | £584 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £453 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (20) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £300 (+7%) | n/a | £268 (+2%) | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £584 (1) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £332 (4) | £294 (2) | £317 (6) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £502 (5) | £392 (3) | £382 (1) | £395 (3) | £570 (6) | £587 (4) | £518 (5) | £679 (2) | £685 (4) | £729 (5) | £666 (4) | £673 (4) | £303 (19) | £329 (15) | £337 (21) | |
| **Ours, room/night (status, min)** | | | | £319 Blocked, min 3 | £375 Open, min 3 | £396 Open, min 3 | £376 Open, min 3 | £357 Open, min 2/3 | £370 Open, min 2/3 | £373 Open, min 2/3 | £378 Open, min 2 | £657 Open, min 3/4 | £631 Open, min 3/4 | £613 Open, min 3/4 | £542 Open, min 3 | £301 Open, min 3 | £281 Open, min 3/4 | £278 Open, min 4 | |
| **Ours, comparable basis** | | | | £319 | £320 obs | £396 | £321 obs | £294 obs | £317 obs | £319 obs | £348 obs | £511 obs | £484 obs | £479 obs | £542 | £267 obs | £233 obs | £278 | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); else PriceLabs room, cleaning not added |
| **Our pct / vs kept median** | | | | excluded (not open) | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | P25 / -20% | P0 / -21% | P50 / -12% | |
| Our pct / vs wider median | | | | excluded (not open) | P0 / -18% | P100 / +4% | P0 / -19% | P0 / -48% | P0 / -46% | P0 / -38% | P0 / -49% | P25 / -26% | P20 / -34% | P0 / -28% | P25 / -19% | P37 / -12% | P13 / -29% | P33 / -18% | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 5 Dec | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | n/a | n/a | n/a | £252 | n/a | n/a | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | n/a (was £352) | n/a (was £352) | £352 | £352 | £352 | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (19) | £246 | £246 | £260 | £246 | £253 | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.77 (47) | n/a | n/a (was £302) | £302 | £302 | £302 | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | n/a | n/a (was £302) | £302 | £302 | n/a | n/a | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | n/a | n/a | £290 | £290 | n/a (was £290) | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | n/a | n/a | n/a | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (21) | £216 | n/a | n/a | n/a | n/a | £275 (+7%) | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (20) | n/a | n/a | n/a | n/a | n/a | £350 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (16) | £264 | £264 | n/a | n/a (was £241) | £241 | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.81 (16) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £246 (3) | £255 (2) | £302 (5) | £296 (6) | £278 (4) | £321 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £264 (13) | £258 (12) | £302 (17) | £252 (25) | £274 (23) | £328 (16) | |
| **Ours, room/night (status, min)** | | | | £565 Open, min 3 | £565 Open, min 3 | £565 Open, min 4 | £565 Open, min 3 | £565 Open, min 3/4 | £565 Open, min 4 | |
| **Ours, comparable basis** | | | | £565 | £565 | £565 | £565 | £565 | £565 | Smoobu room |
| **Our pct / vs kept median** | | | | P100 / +129% | P100 / +122% | P100 / +87% | P100 / +91% | P100 / +103% | P100 / +76% | |
| Our pct / vs wider median | | | | P100 / +114% | P100 / +119% | P100 / +87% | P100 / +124% | P100 / +107% | P100 / +72% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 5 Dec | Mon 7 Dec–Wed 9 Dec (2n) | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | n/a | n/a | n/a | £150 | £160 | £206 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.94 (54) | n/a | n/a | £315 | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | n/a | n/a | £194 | £204 (-2%) | £276 (-1%) | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (92) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.7 (66) | n/a | n/a | n/a | £154 (-5%) | n/a | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.43 (171) | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.76 (29) | £228 | £228 | n/a | n/a | £228 | £228 | none listed |
| **Kept median (n)** | | | | £228 (1) | £228 (1) | £315 (1) | £154 (3) | £204 (3) | £228 (3) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £228 (5) | £214 (4) | £270 (2) | £167 (6) | £191 (7) | £248 (9) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |

**EW comps, search parameter adults=2**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 5 Dec | Mon 7 Dec–Thu 10 Dec (3n) | Tue 8 Dec–Tue 15 Dec (7n) | Fri 11 Dec–Mon 14 Dec (3n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £296 | £329 | £418 | £378 | £412 | £386 | n/a | n/a | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £252 | £252 | n/a | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | n/a | £182 | £140 | n/a | n/a | n/a | £189 | £189 | £190 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £198 | £189 | £185 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | n/a | £253 | £234 | n/a | £204 | £210 | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.58 (71) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | n/a | n/a | n/a | £210 | n/a | n/a | n/a | £174 | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (38) | n/a | n/a | n/a | £283 | n/a | n/a | n/a | n/a | n/a | £284 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | £340 | n/a | n/a | £370 | £370 | £365 | n/a | £300 | £300 | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | n/a | £259 | n/a | £259 | £237 | n/a | £259 | n/a | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | £315 | n/a | n/a | n/a | £315 | £315 | £315 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | n/a | n/a | £214 | n/a | n/a | n/a | £231 | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (2) | n/a | n/a | n/a | £205 | n/a | n/a | n/a | £193 | n/a | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £318 (2) | £329 (1) | £259 (3) | £299 (6) | £314 (4) | £301 (4) | – (0) | £228 (8) | £231 (6) | £259 (5) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £334 (15) | £315 (12) | £346 (21) | £222 (66) | £278 (30) | £279 (32) | £369 (16) | £204 (69) | £217 (60) | £211 (57) | |
| Wider 1-bed only (n) | | | | | £400 (5) | £365 (4) | £409 (6) | £206 (22) | £251 (12) | £246 (13) | £271 (4) | £198 (25) | £209 (21) | £214 (20) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £215 / £230 (Blocked/Booked / Booked, min 3) | £240 / £240 (Booked / Booked/Open, min 3/4) | £252 / £252 (Booked / Booked/Open, min 3/4) | £210 / £210 (Open / Open, min 3) | £237 / £237 (Open / Open, min 3/4) | £234 / £228 (Open / Open, min 3/4) | £291 / £267 (Booked / Open, min 4) | £181 / £182 (Open / Open, min 3/4) | £190 / £190 (Open / Open, min 3/4) | £192 / £192 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** |  |  |  |  | booked | booked | booked | **£201** (strike £717 total) | not returned (min 4 on Fri arrival) | **£206** (tight-box search; strike £994 total; not in the wide search) | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) |  |
| **19: Airbnb card 1831296715867275872, all-in/night** |  |  |  |  | booked | part booked (19 sold 7–13 Dec) | part booked (19 sold 7–13 Dec) | **£201** (strike £717 total) | not returned (min 4 on Fri arrival) | **£202** (strike £971 total) | **£223** (strike £1,354 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) |  |
| **Sold (Smoobu total ÷ n, all-in)** | | | | | – | **£164** (13; room £142.15; made 4 Dec) | – | – | – | – | **£237** (13; room £176.83) | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | sold P0 / -50% · P0 / -48% | n/a (no card) | 13 card P17 / -33% · P32 / -9%<br>19 card P17 / -33% · P32 / -9% | n/a (no card) | 19 card P0 / -33% · P9 / -28% | 19 card kept n 0 · P6 / -40%<br>sold kept n 0 · P12 / -36% | n/a (no card) | n/a (no card) | n/a (no card) | |

**EW comps, search parameter adults=4**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 5 Dec | Mon 7 Dec–Thu 10 Dec (3n) | Tue 8 Dec–Tue 15 Dec (7n) | Fri 11 Dec–Mon 14 Dec (3n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £336 | £369 | £458 | £418 | £452 | £426 | £468 | £316 | £320 | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £302 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | n/a | £182 | £140 | n/a | n/a | n/a | £189 | £189 | £190 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £198 | n/a | £185 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | n/a | £289 | £270 | n/a | £240 | £246 | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.58 (71) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | n/a | n/a | n/a | £210 | n/a | n/a | n/a | £174 | £179 | £188 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £276 | £276 | n/a | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (38) | n/a | n/a | n/a | £303 | £421 | £414 | n/a | n/a | n/a | £304 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | £340 | n/a | n/a | n/a | n/a | £365 | n/a | £300 | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | n/a | £259 | £259 | £259 | £237 | n/a | £259 | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | £375 | n/a | n/a | n/a | n/a | £375 | £375 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | n/a | n/a | £214 | n/a | n/a | n/a | £231 | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £216 | £216 | n/a | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (2) | n/a | n/a | n/a | £205 | n/a | n/a | n/a | £193 | n/a | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £338 (2) | £369 (1) | £259 (3) | £281 (6) | £355 (4) | £365 (5) | £468 (1) | £259 (9) | £273 (10) | £270 (9) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £340 (13) | £365 (14) | £303 (21) | £235 (65) | £289 (27) | £308 (36) | £397 (19) | £230 (89) | £235 (84) | £241 (86) | |
| Wider 1-bed only (n) | | | | | £400 (5) | £400 (5) | £429 (6) | £225 (22) | £277 (12) | £270 (13) | £397 (7) | £216 (27) | £231 (23) | £217 (23) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £215 / £230 (Blocked/Booked / Booked, min 3) | £240 / £240 (Booked / Booked/Open, min 3/4) | £252 / £252 (Booked / Booked/Open, min 3/4) | £210 / £210 (Open / Open, min 3) | £237 / £237 (Open / Open, min 3/4) | £234 / £228 (Open / Open, min 3/4) | £291 / £267 (Booked / Open, min 4) | £181 / £182 (Open / Open, min 3/4) | £190 / £190 (Open / Open, min 3/4) | £192 / £192 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** |  |  |  |  | booked | booked | booked | **£231** (strike £807 total) | not returned (min 4 on Fri arrival) | **£236** (strike £1,114 total) | booked | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) |  |
| **19: Airbnb card 1831296715867275872, all-in/night** |  |  |  |  | booked | part booked (19 sold 7–13 Dec) | part booked (19 sold 7–13 Dec) | **£231** (strike £807 total) | not returned (min 4 on Fri arrival) | **£232** (strike £1,091 total) | **£253** (strike £1,504 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) |  |
| **Sold (Smoobu total ÷ n, all-in)** | | | | | – | **£164** (13; room £142.15; made 4 Dec) | – | – | – | – | **£237** (13; room £176.83) | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | sold P0 / -56% · P0 / -55% | n/a (no card) | 13 card P33 / -18% · P46 / -2%<br>19 card P33 / -18% · P46 / -2% | n/a (no card) | 13 card P0 / -35% · P14 / -23%<br>19 card P0 / -36% · P14 / -25% | 19 card P0 / -46% · P5 / -36%<br>sold P0 / -49% · P5 / -40% | n/a (no card) | n/a (no card) | n/a (no card) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list price (Smoobu × 1.15 per policy) + £149 ÷ n.
- **EW 13's 4 Dec 07:40Z absence from Airbnb: cause NOT CHECKED.** It came before the 11:10Z 8–15 Dec booking, so that booking does not explain it. EW Fri–Mon cards (18–21 Dec, 8–11 / 15–18 / 22–25 Jan) are **estimates** (0.72 × PriceLabs + £150 ÷ n, +£30/n in the 4-adult search); SEG 15–18 Jan is an estimate on the same model. EW Airbnb identity (13 = 1830618525454456201, 19 = 1831296715867275872) is by elimination (it matches 13's 8–15 Dec and 19's 7–13 Dec bookings), not from the host dashboard. Booking.com listings for EW: NOT CHECKED. The 13 sale amounts come from PriceLabs `get_pms_reservations` (Smoobu feed), not a Smoobu call.
- **Sold-stay gaps (P05 6–11 Feb, EW 13 8–15 Dec) use comps still bookable on 5 Dec:** survivors, so an upper bound. P05 6–11 Feb kept n 2 only.
- **20 Dec drop:** one reason call (SEG) shows Occupancy Based Adjustment −20%. That the same band explains P05/P06/P11/EW is inferred (their occupancy profiles were not read today).
- **P05 21 / 29 Dec +300% DSOs:** intent NOT CHECKED (gap-night blocker or meant to sell); 21–22 Dec wider n 2, 29–30 Dec n 0.
- **Comp calendars NOT CHECKED** for 13 kept ids not returned today (P06 5, P14 2, P17 2, SEG 4); all pages HTTP 200, none replaced.
- **Thin samples:** P11 8 Dec kept n 1; P05 7–9 Dec kept n 1 and every December stay kept n 0–4; SEG kept n 0 on all December/NYE stays (wider n 2–6); P06 kept n 0–3; P17 n 1–3; EW December kept n 0–6.
- **Card factors** for P05/P06 stays where our card was not returned are inferred (0.765/0.900; 0.83/0.900).
- PriceLabs Nearby Listings / Market Dashboard percentiles not called today (to limit PriceLabs calls). Whether Airbnb comp prices include VAT: NOT CHECKED. P05 parking/terrace: NOT CHECKED.
- `market.csv` belongs to the market agent; nothing written to it. P17 not in systems; P08 handback not searched.
