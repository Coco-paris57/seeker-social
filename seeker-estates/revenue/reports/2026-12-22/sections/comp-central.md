# Competitor positioning: CENTRAL/NORTH (D = 2026-12-22, Tuesday)

**Method**
- **I read policy first** (`data/policy.json`). I do not raise anything it settles:
  - the P06 intentional block (numbers only);
  - the P14 special setup (numbers only);
  - the P08 handback (not searched);
  - the Booking.com Visibility Booster;
  - the 15% / 20% stay discounts;
  - stacked Booking.com promotions.
- **The comp ids are the same as 16–21 Dec, with one replacement:**
  - **P06:** `854346637654279747` returned **HTTP 410 twice** (07:02Z and 07:03:46Z), so it is inactive. It is replaced by **`1334694419968887033`** (2-bed, sleeps 5, 4.68 from 56 reviews, 0.49 km; the retired comp was 0.66 km). This goes under t-comps.
  - The other 79 kept comps, peers and own pages returned HTTP 200 (07:01:44–07:03:58Z).
  - Ratings that moved: 1165719843393058533 (26 → 27 reviews), 1399094207699964827 (4.63 (40) → 4.61 (41)), 1568808216094734994 (4.58 (43) → 4.59 (44)), 52560423 (383 → 384 reviews), peer 1794531780314498444 (3 → 4 reviews).
  - **Ours:** P05 now has **4.74 from 43 reviews** (+1). P06 is still 4.36 (14). SEG, EW13 and EW19 still show "New".
- **Searches:** 96 public Airbnb map searches (airbnb.co.uk). Centres, radii and filters are the same as 16–21 Dec. None errored and none hit a bot challenge. **Checked 2026-12-22 06:56:57–07:02:51Z.**
- **Stays (the same dates for comps and for us):**
  - Default stays: Fri–Sun **25–27 Dec**, midweek **Tue 22–Thu 24 Dec**, D+30 **Tue 19–Thu 21 Jan**, plus Mon 18–Wed 20 Jan for continuity.
  - Christmas / NYE and January weekend stays are as on 21 Dec.
  - **New today:**
    - **P11 1–7 Feb**, priced against the new booking;
    - **P11 7–10 Feb**, the first open stay after that booking.
  - **Dropped:** the EW 21 Dec stays (past).
- **Price basis:**
  - Comps: nightly = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**.
  - Ours, "obs": our own Airbnb card in the same search.
  - P11 is on Booking.com only, so it is shown as "list" = Smoobu × 1.15 + £149 ÷ n. Booking.com live prices are **NOT CHECKED** (no bot-check bypass).
  - P14: the Smoobu room price.
- **Occupancy used for `recommend`:** `pl_kpis.csv` 22 Dec, matched to the stay's horizon: stays up to 7 days out use next 7, 8–30 days use next 30, and more than 30 days use next 60.
- **PriceLabs calls (read-only; 3 calls, one per message):**
  - `get_user_logs` (listing, 21–22 Dec, my 7 listings);
  - `get_listing_date_overrides` (P11, 22 Dec–28 Feb);
  - `get_listing_prices` with `reason` (SEG, 31 Dec–1 Jan).
  - I made no write call, no sync call and no Smoobu call.
- **Rows written:** **2,161 rows** appended to `data/snapshots/2026-12-22/comps.csv` under `flock .comps.csv.lock` (2,833 → 4,994 data rows; 11 fields each, 0 bad widths).
  - They are tagged `comp-central 2026-12-22`.
  - Stay, adults, set, distance, cleaning flag and check time are in `source`.
  - One row (`P11:ours-booked`) records the 1–7 Feb paid rate. It holds no guest data and no booking reference.

## Overnight: what moved, and why
**`get_user_logs` (21 Dec 00:18Z → 22 Dec): 3 new saves on my listings, all Reyhan (web), 21 Dec 11:12:53–12:06:38Z.** The EW13 and P11 saves came from **two different IP addresses on one login** (the ninth day).
- These saves explain two of the brief's "not pushed since" times: **EW13 11:16Z** and **P11 12:07Z**. Each was pushed under a minute after the save.
- **No save was logged on my listings from 12:07Z to the 22 Dec 00:12–00:31Z wave.** On SEG, P05, P06 and EW19, that wave therefore carried **engine refreshes only**. This is my inference; the pricelabs auditor owns the conclusion.

| Listing | Edit (UTC) | Effect today | Against yesterday's comp call |
|---|---|---|---|
| **EW13** | 11:12:53 **21–23 Dec −12% → −5% min 3**, then 11:15:40 **→ −10% min 3** | 23 Dec room 181 → **183**. 22–26 Dec is still min 3, so 2-night Christmas stays (22–24, 25–27, 26–28) cannot book. | Partly toward yesterday's "0%, min 2". Min 3 is unchanged. |
| **EW13** | 11:15:55 **8–28 Feb −3%** (new) | Open February rooms −3% (8 Feb 223 → 216; 13 Feb 243 → 234) | **Against the evidence:** yesterday's call was **+10%** (`recommend` raise). |
| **P11** | 12:06:38 **15 Jan–28 Feb −2% min 3** (`get_listing_date_overrides` confirms it; 2–14 Jan stays at −5%) | 15–31 Jan: −5% → −2% (+3.2%). Rooms 21–31 Jan rose +9% to +10% overnight (21 Jan 170 → 186), so about +6% came from the engine (cause NOT CHECKED). February rose +8% to +10% (12 Feb 202 → 219). The February DSO before this save is NOT CHECKED. | **15–20 Jan is half of yesterday's "remove the −5%" call** (now −2%, not 0%). |

**Engine moves (no edit logged):**
- **SEG NYE fell again:** 29 Dec 693 → **669**, 30 Dec 677 → **657**, 31 Dec 714 → **675**, 1 Jan 613 → **525**, 2 Jan 508 → 514. The 29 Dec–2 Jan card fell **£526.75 → £496.00/n** (= 0.72 × £2,526 + £165; **it is live on Airbnb**).
  - The `reason` read: uncustomized 31 Dec **560** and 1 Jan **505** (Demand Factor +35%, Seasonality −8% / **−17%**). After that come the Occupancy Based Adjustment (+10%, giving 614 / 553) and Reyhan's DSOs (+10% / −5%).
  - The 1 Jan drop is the **seasonality recompute**, not an edit. The NYE uncustomized price fell about −14% overnight (estimate from yesterday's 613 at −5%).
- **SEG** 24 Jan–16 Feb fell another 1–4% (24 Jan 256 → 248; 13 Feb 320 → 310).
- **P05:** 21 Jan 360 → **399** (+11%), 4 Jan 388 → 407, 6 Jan 397 → 380. These were not logged (DSO −8% unchanged).
- **EW13** 24–28 Dec −1%. **EW19** 30 Dec 334 → **325**.

**Bookings:** **P11 Booking.com 1–7 Feb, 6 n, £834.47 total (£139.08/n all-in), commission £147.52 (17.7% of total), booked 21 Dec.** The unmapped Smoobu counts are unchanged (SEG 4, EW13 4, EW19 3). There is no other new booking on my listings.
- **Where that paid rate sits:** against the same 1–7 Feb stay on Airbnb, it is **P0 / −54% vs kept** (£300, n 7) and **P2 / −51% vs wider** (£282, n 42).
- PriceLabs at booking (21 Dec prices.csv): 152/152/153/165/176/191 = £989 room. The list was £989 × 1.15 + £149 = £1,286 (£214/n). **So the guest paid 0.649 × list.** Cleaning is not split out in Smoobu.
- Policy treats stacked Booking.com promotions as the explanation. **The size of the gap is reported for channel / t-bcom-markup-2511; no Booking.com discount is proposed for change.**
- **Effect on positioning:** P11 next 60 is now **27% vs 27%** (21 Dec: 17% vs 27%). The `recommend` call for 21 Jan–15 Feb therefore moves from fix-listing to raise / hold (see P11).

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (key stays) | Rating ours vs kept median; review gap | Booked vs market (PriceLabs 22 Dec) | Supported positioning (`quality_premium`, `recommend`) |
|---|---|---|---|---|---|
| **SEG 3BR** (not mapped) | 11 (0–6) | **NYE:** 29 Dec–2 Jan **£496.00 = P17 / −42% vs 3-bed band** (£860, n 6), no rated wider comp available; 29 Dec–3 Jan P11 / −30% (n 9); 31 Dec–3 Jan P12 / −44% band, P0 / −26% rated wider (n 1); 1–3 Jan P25 / −54% (n 4).<br>**Jan / Feb:** 24–28 Jan £220.00 = **P0 / −35% kept** (n 6), P25 / −21% wider; 29 Jan–2 Feb P0 / −28%, P20 / −27%; 12–16 Feb P0 / −25%, P38 / −16%. | 0 reviews vs 4.88 (35); −35 | next 7 100% vs 56%; next 30 **83% vs 37%**; next 60 47% vs 25% | q 0 (no rating).<br>**NYE: `recommend(1.00, 0.56, P11–P25 band)` → raise +10%:** 669/657/675/525/514 → about 736/723/743/578/565 (**£3,040 → £3,344, +£304 list**, estimate). Capped at +10% because the rated sample is n 0–1 and SEG has 0 reviews.<br>**Minimum: revert Reyhan's 21 Dec cuts.** 31 Dec +10% → +20% (675 → about 737) and 1–2 Jan −5% → 0% (525/514 → about 553/541): **+£117 list**. Because the engine cut overnight, this now gives **£3,157, not the £3,329** in t-scott-ellis-2011.<br>**24 Jan–16 Feb: `recommend(0.47, 0.25, P0)` → raise +10%:** DSO −4% → +5% (24 n **£6,777 → about £7,412, +£635**; a-reyhan-2011). |
| **P05 4BR** | 6 (1–5) | **At Reyhan's −8%:** 4–7 Jan £362.33 = **P0 / −4%** (n 3); 7–11 P0 / −5%; 8–11 P0 / −7%; 10–12 (−5%) P25 / −9%; 4–11 P67 / +0%; 21–24 P67 / +6%; 22–25 P67 / +2%; 24–27 P33 / −4%; 25–28 P25 / −6%; 2–6 Feb P50 / +1% (n 2); **12–16 Feb £419.50 = P0 / −19% kept (n 3), P17 / −4% wider.** | **4.74 (43)** vs 4.50 (17); +26 | next 30 **70% vs 41%**; next 60 50% vs 31% | `quality_premium` **+0.096**. `recommend` → raise +19.6%, capped at the **+9.6% quality line**.<br>**With no DSO (card model):** 4–7 Jan +3.0%, 4–11 +8.5%, 7–11 +2.3%, 8–11 +0.1%, 22–25 +9.1%, 24–27 +3.3%, 25–28 +0.7%, 25–29 +1.7%, 10–12 −5.6%. **All are inside the line.**<br>**21–24 Jan at 0% = +14.0%**, outside the line, because the engine raised 21 Jan +11% overnight.<br>**Supported: 4–11 Jan and 22–31 Jan → 0%; 21 Jan hold −8%.** Open rooms **£5,660 → about £6,125 (+£465 list**, estimate; a-reyhan-2012).<br>**12–16 Feb: +10% supported** (t-p05-valentine-2211: 13–16 Feb −2% → +10%, £1,615 → £1,813). |
| **P11 2BR** (Booking.com only) | 12 (1–11) | **Christmas (list, 0%):** 23–25 **£339.00 = P100 / +60% kept (n 3), P100 / +43% wider (n 12)**; 23–26 P100 / +66%, P100 / +36%; 24–26 P100 / +26%, P93 / +27%.<br>**2–14 Jan (−5%):** 3–5 P56 / +3%; 3–6 P57 / +2%; 4–11 P67 / +2% (n 3); **4–7, 6–8, 8–11, 10–12, 11–13, 12–14, 13–16 at P0–P40 (−7% to −17%)**.<br>**15 Jan on (−2%):** 14–16 P29 / −4%; 15–18 P50 / +6% (wider P25); 18–21 P25 / −12%; 22–25 P38 / −2%; 24–27 P44 / −11%; 29 Jan–1 Feb P60 / +10%; **7–10 Feb P29 / −22%** (wider P50 / −1%); **12–15 Feb P14 / −20%** (wider P43 / −11%).<br>**Booked 1–7 Feb paid £139.08 = P0 / −54%.** | Booking.com only; kept median 4.66 (39) | next 7 57% vs 49%; next 30 33% vs 35%; **next 60 27% vs 27%** (was 17%) | q 0.<br>**Christmas: `recommend(0.57, 0.49, P93–P100)` → hold.** No cut is supported. The kept median fell £262 → £212 as cheaper units remained (survivor bias).<br>**6–14 Jan: `recommend(0.33, 0.35, P0–P40)` → raise +5% = remove the −5% DSO** (9 n £1,341 → £1,412, +£71). 3–5 Jan: hold.<br>**15–20 Jan: −2% → 0%** (15–18 kept hold, wider P25; 18–21 P25 raise): +£19.<br>**21 Jan–6 Feb: `recommend(0.27, 0.27, P38–P60)` → −2% → 0%** (+£42); 29–31 Jan hold at 0%.<br>**7–14 Feb: raise +5% on kept (P14–P29) → DSO −2% → +3%** (8 n £1,576 → £1,656, +£80). The wider set says hold on 7–10 Feb, so this is the upper end.<br>**Total about +£212 list** (estimate; a-discount-cut, gated by t-p11-block2029-2311). Reyhan's −2% from 15 Jan is recognised as a step in this direction. |
| **EW13 / EW19** (not mapped) | 12 (1–9) | **EW13 Christmas (adults 2):** 23–26 £199.33 = **P80 / +6% kept (n 5)**, P63 / +9% wider (n 38); 24–27 £210.00 = P67 / +7%, P63 / +8%; 25–28 £214.00 = P50 / +1%, P46 / −5%. 1-bed-only comps: +16% to +23%. 22–24, 25–27, 26–28: **not bookable (min 3)**.<br>**EW13 3–4 Jan £282 = P85 / +55% wider** (n 20); kept n 1 P0 / −3%.<br>**EW13 8–11 / 12–16 Feb £205.67 / £198.00 = P22 / −24%, P25 / −26% kept; P53 / +5%, P46 / −6% wider.**<br>**EW19 30 Dec £384 = P100 / +38% wider (n 3).** | 0 reviews (both) vs 4.81 (35.5) | next 7 EW13 **0%** / EW19 100% vs 54%; next 30 70% / 97% vs 40%; next 60 67% / 98% vs 30% | q 0.<br>**EW13 Christmas:** for 23–26, `recommend(0.00, 0.54)` gives **lower −7% on kept (P80, n 5)** and **fix-listing on wider (P63, n 38)**. 24–27 and 25–28 are fix-listing on both sets.<br>**Recognise Reyhan's −10% on 23 Dec** (tomorrow's arrival); **no further cut**.<br>**Set 23–26 Dec min 3 → 2** so the 23–25, 24–26, 25–27 and 26–28 two-night stays can book (min stay is the lever; not quantified).<br>**EW13 3 Jan:** hold +20% (`recommend` +5% on wider; 1-night card led by cleaning).<br>**EW13 Feb: `recommend(0.67, 0.30, P22–P25 kept)` → raise +10%. Reyhan's new −3% is not supported:** 8–19 Feb DSO −3% → +10% (12 n **£2,638 → £2,992, +£354 list**). At minimum, revert to 0% (+£82). See a-eaglewharf-0212.<br>**EW19 30 Dec:** hold (n 3, survivors). |
| **P06 2BR** (numbers only) | 12 (0–2) | 24–27 Dec **£342.67 = P20 / −29% wider** (£484, n 15), kept n 1; 25–27 £369.50 = P38 / −13% (£426, n 13). 24–26: not bookable (min 3 on 24 Dec). | 4.36 (14) vs 4.67 (35.5); −21.5 (`quality_premium` −0.124) | next 7 57% vs 54%; next 30 90% vs 40% | Numbers only; no proposal (policy intentional block; a-p06-reopen-0912). |
| **P14 1BR** (numbers only) | 12 (2–6) | P100 on every stay | Not on Airbnb; kept median 4.825 (24) | 0% vs 45% / 30% / 23% (next 7 / 30 / 60) | **£565 = +75% to +146% vs the kept median (£230–£322), +86% to +216% vs wider (£179–£304).** Every 2-night stay is below the min stay (3/4). |
| P17 1BR | 7 (0–5) | n/a | kept median 4.69 (56) | n/a (second account) | Reference set only (kept medians £166–£214). |
| P08 2BR | not searched | – | – | handback (last night 13 Nov) | Moot (policy). |

**PriceLabs Nearby Listings cross-check** (`market.csv` 22 Dec; room basis, all dates, mixed bands; for context only):
- P11 2-BR P25/P50/P75 = £235/£290/£331; the Christmas room is £230–£238, January £141–£216.
- P05 4-BR = £450/£566/£702; open January rooms £329–£413 are **under P25**.
- SEG 3-BR = £311/£385/£480; NYE rooms are £514–£675, and 24 Jan–16 Feb rooms £237–£332 are **under P25 on 21 of 24 nights**.
- EW 1-BR = £141/£173/£211; EW13 February rooms are £212–£234.
- P06 2-BR = £329/£423/£537.

## What changed since 21 Dec (comp-central)
- **Moved by edits (Reyhan, 21 Dec 11:12–12:06Z):**
  - **EW13 February** −3% (P27–P30 → **P22–P25 kept**), against yesterday's +10%.
  - **EW13 21–23 Dec** −12% → −10%; min 3 is still on.
  - **P11 15 Jan–28 Feb** −5% → −2% (no DSO before on February: NOT CHECKED).
- **Moved by the engine:**
  - **SEG NYE card −5.8%** (£526.75 → £496.00). The band median rose (£724 → £860), so **P14 / −27% → P17 / −42%**.
  - **P11 late January +9–10%:** 22–25 Jan P43 / −11% → P38 / −2%; 29 Jan–1 Feb P50 → P60.
  - **P05 21–24 Jan P67 / +3% → P67 / +6%.**
- **Moved by the comps (survivor effects):**
  - **P11 Christmas kept median fell** (23–25: £262 → £212), so **P100 / +29% → P100 / +60%**.
  - **EW13 23–26 Dec: P20 → P80 vs kept** (kept median £216 → £189, n 5).
  - **P06 24–27 Dec wider: P38 → P20** (median £424 → £484).
- **Changed calls:**
  - **P11 21 Jan–15 Feb:** fix-listing → **−2% → 0%, and +3% on 7–14 Feb**. Next 60 moved 17% → 27% with the 1–7 Feb booking.
  - **P11 6–20 Jan** is now split: 6–14 Jan −5% → 0%; 15–20 Jan −2% → 0%.
  - **P05:** revert now covers **4–11 and 22–31 Jan**. 21 Jan stays at −8% because the engine raised it, so 21–23 Jan is no longer "to −5%".
  - **EW13 23 Dec:** yesterday "to 0%"; today **recognise −10%** (kept P80) but **min 3 → 2**.
  - **SEG NYE revert** is worth +£117 today (was +£124). The +10% is worth +£304 (was +£321).
- **Unchanged:**
  - SEG 24 Jan–16 Feb +10%;
  - P05 Valentine +10%;
  - P11 Christmas hold;
  - EW13 3 Jan hold;
  - EW19 30 Dec hold;
  - P06 and P14 numbers only.
- **Comp set:** one P06 comp retired (HTTP 410) and replaced (see Method).

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-22 06:56:57–07:02:51Z.
- Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews) and sleeps come from each listing page (22 Dec 07:01:44–07:03:58Z).
- "n/a" = not returned in the search (booked or filtered).
- Every priced row is in `data/snapshots/2026-12-22/comps.csv` (tag `comp-central 2026-12-22`), with its URL, stay, adults and check time in `source`.
- EW4 = the same EW kept set at adults 4. Our 22 Dec (tonight) rooms are not in prices.csv (it starts 23 Dec), so those cells show "no price data".

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 22 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Sun 24 Jan–Wed 27 Jan (3n) | Sun 24 Jan–Thu 28 Jan (4n) | Fri 29 Jan–Tue 2 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (49) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £292 | £296 | £269 | £257 | £306 | £338 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (317) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £326 | £378 | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.91 (35) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £335 | £341 | £335 | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (384) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.81 (27) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | £356 | n/a | n/a | n/a | n/a | n/a | n/a | £374 | £446 | £363 | £346 | £346 | £358 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.71 (62) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | £350 | £350 | £350 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | £484 | £453 | £438 | £438 | n/a | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (92) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £299 | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £356 (1) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £374 (3) | £446 (3) | £365 (4) | £341 (6) | £348 (6) | £338 (5) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | £211 (5) | £374 (1) | – (0) | – (0) | – (0) | £633 (1) | – (0) | £275 (10) | £288 (7) | £268 (20) | £279 (20) | £341 (15) | £299 (13) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £380 (12) | £483 (9) | £860 (6) | £677 (9) | £836 (6) | £836 (8) | £1,000 (4) | £300 (22) | £310 (19) | £303 (38) | £335 (41) | £357 (34) | £344 (34) | |
| **SEG: room total (status)** | | | | no price data | £1,063 (not open (Booked/Booked (Check-In))) | £2,526 (open) | £3,040 (open) | £2,371 (open) | £1,714 (open) | £1,039 (open) | £644 (not open (Booked)) | £648 (not open (Booked)) | £737 (not bookable (min 4 on arrival)) | £992 (open) | £1,157 (open) | £1,173 (open) | PriceLabs/Smoobu prices.csv 22 Dec |
| **SEG: comparable /n** | | | | – | – | £496 obs | £471 obs | £468 obs | £467 obs | £457 obs | – | – | – | £220 obs | £250 obs | £252 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | P0 / -35% | P0 / -28% | P0 / -25% | |
| SEG: pct / vs wider | | | | – | – | – | – | – | P0 / -26% | – | – | – | – | P25 / -21% | P20 / -27% | P38 / -16% | |
| SEG: pct / vs 3-bed band | | | | – | – | P17 / -42% | P11 / -30% | P17 / -44% | P12 / -44% | P25 / -54% | – | – | – | P12 / -34% | P12 / -30% | P21 / -27% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 22 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Wed 30 Dec (1n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Mon 4 Jan–Tue 12 Jan (8n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Thu 28 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Tue 2 Feb–Sat 6 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | £400 | n/a | n/a | £377 | £331 | £327 | £382 | £410 | £450 | £450 | £450 | n/a | n/a | n/a | £410 | £390 | £427 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | £367 | £321 | £317 | £371 | £399 | £439 | £391 | £391 | £351 | £351 | £351 | £351 | £331 | n/a | £516 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | £400 | £406 | n/a | £383 | £364 | £362 | £375 | £383 | £400 | £400 | £400 | £383 | £383 | £383 | £383 | £375 | £375 | n/a | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.89 (37) | n/a | n/a | n/a | n/a | n/a | n/a | £455 | £455 | n/a | £529 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £680 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £502 | £516 | £521 | £460 | £451 | £410 | £411 | £404 | n/a | £445 | added 18 Nov |
| **Kept median (n)** | | | | £400 (2) | £406 (1) | – (0) | £377 (3) | £331 (3) | £327 (3) | £378 (4) | £404 (4) | £444 (4) | £450 (5) | £425 (4) | £383 (3) | £383 (3) | £383 (3) | £396 (4) | £382 (4) | £401 (2) | £516 (3) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | £400 (2) | £406 (1) | – (0) | £380 (6) | £348 (6) | £344 (6) | £382 (7) | £402 (8) | £402 (7) | £405 (8) | £395 (8) | £383 (7) | £383 (7) | £367 (8) | £367 (10) | £353 (10) | £427 (3) | £437 (6) | |
| **P05: room total (status)** | | | | no price data | £1,176 (not open (Booked)) | £2,198 (open) | £1,166 (open) | £2,791 (open) | £3,187 (open) | £1,625 (open) | £1,226 (open) | £800 (open) | £759 (not open (Booked)) | £768 (not open (Booked)) | £1,140 (open) | £1,082 (open) | £1,014 (open) | £1,025 (open) | £1,391 (open) | £1,583 (open) | £1,647 (open) | PriceLabs/Smoobu prices.csv 22 Dec |
| **P05: comparable /n** | | | | – | – | £1,877 obs | £362 obs | £333 obs | £329 obs | £360 obs | £378 obs | £404 obs | – | – | £407 obs | £390 obs | £369 obs | £373 obs | £362 obs | £405 obs | £420 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | – | – | P0 / -4% | P67 / +0% | P67 / +1% | P0 / -5% | P0 / -7% | P25 / -9% | – | – | P67 / +6% | P67 / +2% | P33 / -4% | P25 / -6% | P25 / -5% | P50 / +1% | P0 / -19% | |
| P05: pct / vs wider | | | | – | – | – | P17 / -5% | P50 / -4% | P50 / -4% | P14 / -6% | P25 / -6% | P57 / +0% | – | – | P57 / +6% | P57 / +2% | P50 / +1% | P50 / +2% | P50 / +2% | P33 / -5% | P17 / -4% | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 22 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Wed 23 Dec–Fri 25 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 3 Jan–Tue 5 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Wed 13 Jan–Sat 16 Jan (3n) | Thu 14 Jan–Sat 16 Jan (2n) | Fri 15 Jan–Mon 18 Jan (3n) | Mon 18 Jan–Wed 20 Jan (2n) | Mon 18 Jan–Thu 21 Jan (3n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Fri 29 Jan–Mon 1 Feb (3n) | Mon 1 Feb–Sun 7 Feb (6n) | Sun 7 Feb–Wed 10 Feb (3n) | Fri 12 Feb–Mon 15 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | n/a | n/a | n/a | n/a | n/a | £296 | £272 | n/a | £244 | £296 | £292 | £316 | £316 | £316 | £292 | £316 | n/a | £316 | £292 | £316 | £292 | £292 | n/a | £300 | £445 | £441 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (187) | £288 | n/a | n/a | n/a | n/a | £326 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £262 | £247 | £262 | £247 | £247 | £261 | £250 | £251 | £300 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | n/a | n/a | n/a | n/a | n/a | £262 | £237 | £237 | n/a | £262 | £258 | £282 | £282 | £282 | £258 | £282 | n/a | £294 | £274 | £306 | £281 | £281 | £281 | £285 | £410 | £406 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | n/a | n/a | n/a | n/a | n/a | £362 | £317 | £267 | n/a | £288 | £300 | £288 | £288 | n/a | £267 | £288 | £367 | £438 | £417 | £438 | £417 | £417 | £417 | £346 | n/a | £367 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | £242 | n/a | n/a | n/a | n/a | £252 | £221 | n/a | £180 | £232 | £225 | £250 | £250 | £250 | £225 | £250 | £254 | £292 | £268 | £292 | £381 | £336 | £382 | £350 | £410 | £406 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.73 (15) | £298 | £333 | £303 | £333 | £346 | £454 | £393 | £330 | n/a | £360 | n/a | £360 | £360 | £360 | £330 | n/a | n/a | £360 | n/a | £360 | £330 | £330 | £330 | n/a | £330 | £330 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | n/a | £212 | £192 | £212 | n/a | £262 | £242 | n/a | £198 | £262 | £242 | £262 | £262 | £262 | £242 | £262 | £242 | £262 | £242 | £262 | £242 | £242 | £242 | £321 | £342 | n/a | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.4 (68) | n/a | £192 | £187 | n/a | n/a | £112 | £124 | n/a | n/a | £161 | n/a | n/a | n/a | £161 | £157 | £161 | £141 | £136 | £141 | £161 | n/a | n/a | £141 | n/a | £124 | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £160 | £151 | n/a | £160 | £160 | n/a | n/a | n/a | £160 | n/a | n/a | n/a | n/a | £151 | n/a | n/a | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £94 | n/a | £107 | n/a | n/a | n/a | n/a | n/a | n/a | £166 | n/a | n/a | n/a | £187 | £147 | £201 | n/a | n/a | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.59 (44) | n/a | n/a | n/a | n/a | n/a | £190 | n/a | n/a | n/a | n/a | £192 | n/a | £173 | £173 | £178 | n/a | £207 | £173 | £163 | £173 | n/a | £188 | £235 | £227 | n/a | £247 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | n/a | n/a | £270 | £270 | n/a | £270 | n/a | £270 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £288 (3) | £212 (3) | £192 (3) | £273 (2) | £346 (1) | £262 (9) | £242 (7) | £252 (4) | £198 (3) | £262 (10) | £242 (7) | £285 (6) | £270 (9) | £262 (9) | £250 (8) | £270 (7) | £224 (6) | £270 (11) | £258 (8) | £292 (9) | £287 (8) | £281 (9) | £251 (10) | £300 (7) | £342 (7) | £367 (7) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £236 (15) | £238 (12) | £234 (11) | £270 (15) | £330 (5) | £256 (34) | £242 (31) | £237 (31) | £238 (31) | £262 (31) | £268 (34) | £262 (33) | £250 (43) | £216 (37) | £252 (43) | £263 (33) | £267 (40) | £216 (45) | £242 (47) | £262 (41) | £278 (47) | £234 (47) | £263 (48) | £282 (42) | £270 (42) | £329 (37) | |
| **P11: room total (status)** | | | | no price data | £460 (open) | £698 (open) | £468 (open) | £499 (not open (Booked (Check-In))) | £339 (open) | £511 (open) | £483 (open) | £1,093 (open) | £295 (open) | £458 (open) | £283 (open) | £288 (open) | £296 (open) | £470 (open) | £321 (open) | £492 (open) | £296 (not bookable (min 3 on arrival)) | £460 (open) | £315 (not bookable (min 3 on arrival)) | £600 (open) | £526 (open) | £593 (open) | £1,079 (not open (Booked/Booked (Check-In))) | £569 (open) | £637 (open) | PriceLabs/Smoobu prices.csv 22 Dec |
| **P11: comparable /n** | | | | – | £339 list | £317 list | £344 list | – | £269 list | £246 list | £235 list | £201 list | £244 list | £225 list | £237 list | £240 list | £245 list | £230 list | £259 list | £238 list | – | £226 list | – | £280 list | £251 list | £277 list | – | £268 list | £294 list | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | P100 / +60% | P100 / +66% | P100 / +26% | – | P56 / +3% | P57 / +2% | P25 / -7% | P67 / +2% | P40 / -7% | P29 / -7% | P0 / -17% | P22 / -11% | P33 / -7% | P38 / -8% | P29 / -4% | P50 / +6% | – | P25 / -12% | – | P38 / -2% | P44 / -11% | P60 / +10% | – | P29 / -22% | P14 / -20% | |
| P11: pct / vs wider | | | | – | P100 / +43% | P100 / +36% | P93 / +27% | – | P65 / +5% | P52 / +2% | P48 / -1% | P35 / -16% | P39 / -7% | P21 / -16% | P39 / -10% | P49 / -4% | P57 / +13% | P33 / -9% | P45 / -2% | P25 / -11% | – | P38 / -6% | – | P55 / +0% | P62 / +7% | P58 / +5% | – | P50 / -1% | P43 / -11% | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 22 Dec | Tue 22 Dec–Wed 23 Dec (1n) | Tue 22 Dec–Thu 24 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 25 Dec–Mon 28 Dec (3n) | Sat 26 Dec–Mon 28 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Mon 8 Feb–Thu 11 Feb (3n) | Fri 12 Feb–Tue 16 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | n/a | n/a | £188 | £252 | £352 | £324 | £394 | n/a | n/a | n/a | n/a | n/a | £312 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £291 | £262 | £262 | £252 | £247 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (28) | n/a | n/a | n/a | £175 | £190 | £179 | £188 | n/a | n/a | £122 | £124 | n/a | £135 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | £161 | £156 | £165 | £187 | n/a | n/a | n/a | n/a | £171 | £171 | £167 | £196 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £272 | £212 | £189 | £188 | n/a | £191 | n/a | n/a | n/a | n/a | £195 | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £280 | n/a | £270 | £265 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | £190 | £203 | £227 | £235 | £268 | n/a | n/a | £170 | n/a | £188 | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | £350 | £330 | £330 | n/a | n/a | n/a | n/a | n/a | £292 | £292 | £283 | £273 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | £583 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £273 | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £324 | £324 | £350 | £337 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £271 | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £260 | n/a | £315 | £307 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | £182 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £237 | £237 | £231 | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | £176 | £176 | £176 | £206 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (4) | £223 | £200 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £428 (2) | £212 (3) | £189 (5) | £196 (6) | £208 (4) | £213 (4) | £268 (3) | – (0) | £291 (1) | £261 (8) | £228 (6) | £271 (9) | £269 (8) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £170 (17) | £160 (24) | £183 (38) | £195 (35) | £216 (32) | £225 (24) | £251 (24) | £279 (3) | £182 (20) | £192 (66) | £195 (65) | £196 (95) | £211 (89) | |
| Wider 1-bed only (n) | | | | £135 (11) | £145 (19) | £170 (27) | £171 (26) | £178 (22) | £184 (17) | £193 (16) | – (0) | £121 (12) | £146 (35) | £150 (36) | £157 (55) | £169 (53) | |
| **EW13: room total (status)** | | | | no price data | no price data | £622 (open) | £666 (open) | £448 (not bookable (min 3 on arrival)) | £682 (open) | £461 (not bookable (min 3 on arrival)) | £289 (not open (Booked)) | £183 (open) | £472 (not open (Booked)) | £481 (not open (Booked)) | £648 (open) | £891 (open) | PriceLabs/Smoobu prices.csv 22 Dec |
| **EW13: comparable /n** | | | | – | – | £199 obs | £210 obs | – | £214 obs | – | – | £282 obs | – | – | £206 obs | £198 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | – | – | P80 / +6% | P67 / +7% | – | P50 / +1% | – | – | P0 / -3% | – | – | P22 / -24% | P25 / -26% | |
| EW13: pct / vs wider | | | | – | – | P63 / +9%; 1-bed +17% | P63 / +8%; 1-bed +23% | – | P46 / -5%; 1-bed +16% | – | – | P85 / +55%; 1-bed +133% | – | – | P53 / +5%; 1-bed +31% | P46 / -6%; 1-bed +17% | |
| **EW19: room total (status)** | | | | no price data | no price data | £768 (not open (Booked)) | £784 (not open (Booked)) | £528 (not open (Booked)) | £791 (not open (Booked)) | £530 (not open (Booked)) | £325 (open) | £215 (not open (Booked)) | £464 (not open (Booked)) | £469 (not open (Booked)) | £798 (not open (Booked)) | £1,098 (not open (Booked)) | PriceLabs/Smoobu prices.csv 22 Dec |
| **EW19: comparable /n** | | | | – | – | – | – | – | – | – | £384 obs | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | |
| EW19: pct / vs wider | | | | – | – | – | – | – | – | – | P100 / +38% | – | – | – | – | – | |

### EW4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 22 Dec | Tue 22 Dec–Wed 23 Dec (1n) | Tue 22 Dec–Thu 24 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | n/a | n/a | n/a | £392 | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | £341 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (28) | n/a | n/a | n/a | £190 | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | £165 | £187 | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £312 | £252 | £228 | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | £203 | £227 | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | £350 | £330 | £350 | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | £603 | n/a | n/a | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | £182 | n/a | n/a | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | £1,000 | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (4) | £223 | £200 | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £458 (2) | £301 (2) | £216 (4) | £227 (5) | – (0) | £341 (1) | |
| Wider: 1 bed, ≥10 reviews, ≤1.0 km (n) | | | | £304 (11) | £265 (15) | £280 (18) | £312 (19) | £326 (4) | £280 (11) | |
| **EW13@4: room total (status)** | | | | no price data | no price data | £666 (open) | £448 (not bookable (min 3 on arrival)) | £289 (not open (Booked)) | £183 (open) | PriceLabs/Smoobu prices.csv 22 Dec |
| **EW13@4: comparable /n** | | | | – | – | £240 obs | – | – | £312 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13@4: pct / vs kept | | | | – | – | P75 / +11% | – | – | P0 / -8% | |
| EW13@4: pct / vs wider | | | | – | – | P39 / -14%; 1-bed +18% | – | – | P64 / +11%; 1-bed +19% | |
| **EW19@4: room total (status)** | | | | no price data | no price data | £784 (not open (Booked)) | £528 (not open (Booked)) | £325 (open) | £215 (not open (Booked)) | PriceLabs/Smoobu prices.csv 22 Dec |
| **EW19@4: comparable /n** | | | | – | – | – | – | £414 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19@4: pct / vs kept | | | | – | – | – | – | – | – | |
| EW19@4: pct / vs wider | | | | – | – | – | – | P100 / +27% | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 22 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Thu 24 Dec–Sat 26 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 2/5 | 4.67 (15) | n/a | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.73 (26) | £350 | £350 | n/a | n/a | Superhost |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.61 (41) | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | n/a | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | £662 | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.67 (30) | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (60) | n/a | n/a | n/a | n/a | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| [1334694419968887033](https://www.airbnb.co.uk/rooms/1334694419968887033) | 0.49 | 2/5 | 4.68 (56) | £272 | £272 | n/a | n/a | Luxury 2-bed (title); ADDED 22 Dec replacing 854346637654279747 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £311 (2) | £311 (2) | £662 (1) | – (0) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £333 (16) | £375 (21) | £484 (15) | £426 (13) | |
| **P06: room total (status)** | | | | no price data | £713 (not bookable (min 3 on arrival)) | £1,096 (open) | £744 (open) | PriceLabs/Smoobu prices.csv 22 Dec |
| **P06: comparable /n** | | | | – | – | £343 obs | £370 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | – | P0 / -48% | – | |
| P06: pct / vs wider | | | | – | – | P20 / -29% | P38 / -13% | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 22 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | n/a | n/a | n/a | £178 | £178 | £178 | £252 | £252 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a | n/a | n/a | £302 | £278 | n/a | n/a | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (21) | £304 | £304 | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | n/a | n/a | £248 | £248 | n/a | £248 | £248 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | n/a | £302 | £248 | £248 | £248 | £248 | £248 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.72 (29) | £322 | n/a | n/a | n/a | n/a | n/a | £264 | £264 | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | n/a | £308 | £308 | £308 | n/a | n/a | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (23) | n/a | n/a | £206 | £203 | n/a | n/a | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 4.96 (25) | n/a | n/a | n/a | n/a | n/a | £212 | £200 | £200 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (18) | £324 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.59 (17) | n/a | £186 | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £322 (3) | £246 (2) | £254 (2) | £248 (6) | £248 (5) | £230 (4) | £248 (5) | £250 (6) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £226 (11) | £304 (3) | £282 (7) | £242 (17) | £200 (21) | £214 (16) | £179 (22) | £200 (21) | |
| **P14: room total (status)** | | | | no price data | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | PriceLabs/Smoobu prices.csv 22 Dec |
| **P14: comparable /n** | | | | – | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 22 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.5 (22) | n/a | £204 | £186 | n/a | n/a | £156 | £176 | £176 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (56) | n/a | n/a | n/a | n/a | £182 | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | n/a | n/a | n/a | £194 | £194 | £194 | £194 | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.88 (94) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.69 (70) | n/a | n/a | n/a | n/a | £158 | £172 | £175 | £180 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.44 (174) | n/a | n/a | £262 | n/a | £82 | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.74 (34) | n/a | £198 | £214 | £193 | £166 | £178 | £164 | n/a | none listed |
| **Kept median (n)** | | | | – (0) | £201 (2) | £214 (3) | £194 (2) | £166 (5) | £175 (4) | £176 (4) | £180 (3) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £303 (1) | £199 (4) | £234 (7) | £148 (8) | £152 (11) | £156 (9) | £170 (12) | £168 (11) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (no bot-check bypass).
  - P11 is compared at list (Smoobu × 1.15 + £149 ÷ n), before derived plans and stacked promotions.
  - The 1–7 Feb booking shows the real paid level is far lower (0.649 × list).
  - SEG Booking.com is NOT CHECKED.
- **P11 1–7 Feb:** Smoobu does not split out cleaning. Whether the 17.7% commission is booster-related is NOT CHECKED (channel).
- **P11 February DSO before Reyhan's 21 Dec 12:06Z save: NOT CHECKED.** The overnight engine part of the P11 +9–10% (late January / February) has no cause read.
- **Overrides were read only for P11.** For SEG, P05, EW13, EW19 and P06, today's DSOs come from the change log plus earlier sections (no edit logged since). SEG 31 Dec / 1 Jan are confirmed by `reason`.
- **22 Dec (tonight) rooms are not in prices.csv**, so EW13 tonight is unknown.
- **Thin samples:**
  - SEG NYE: rated n 0–1; the band includes unrated listings.
  - P05: kept n 2–4.
  - P11 Christmas: kept n 2–3.
  - EW13 Christmas: kept n 4–6; 3 Jan kept n 1.
  - EW19 30 Dec: wider n 3.
  - P06: kept n 0–2.
- **Survivor bias:** comps are whatever is still bookable on 22 Dec. This matters most for P11 Christmas, EW13 23–26 Dec (kept P20 → P80 overnight) and SEG NYE.
- **Estimates:** all "no DSO" and +% figures, and all £ impacts. These are list room, before channel layers and stay discounts. P05 uses the card model (0.765 × room + £195 inside 28 days).
- **Not covered:**
  - P17: no PriceLabs/Smoobu listing in this account.
  - P11, P14 and P17 have no own Airbnb pin.
  - Whether Airbnb comp prices include VAT: NOT CHECKED.
