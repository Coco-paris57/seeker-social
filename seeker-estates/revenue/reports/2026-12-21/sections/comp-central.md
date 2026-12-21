# Competitor positioning: CENTRAL/NORTH (D = 2026-12-21, Monday)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: the P06 intentional block (numbers only), the P14 special setup (numbers only), the P08 handback (last night 13 Nov; not searched), the Booking.com Visibility Booster, the 15% / 20% stay discounts and stacked Booking.com promotions. The P13 twin listing is not in this batch.
- **Comp ids are the same as 16–20 Dec. None were replaced.** All 75 kept comps and peers plus our 5 own Airbnb pages returned HTTP 200 (21 Dec 07:02:47–07:04:22Z), so none is inactive.
  - Ratings that moved: 1263490105174331990 4.39 (67) → 4.4 (68); 2557770 4.73 (186) → 4.73 (187); 1269544547244432855 4.7 (61) → 4.71 (62); 1591951958807740931 4.85 (27) → 4.79 (28); P17 set: 836419796998711919 4.45 (20) → 4.5 (22), 1537937424523813717 4.7 (69) → 4.69 (70), 1582737718080351704 4.73 (33) → 4.74 (34).
  - **Ours are unchanged:** P05 4.74 (42), P06 4.36 (14); SEG, EW13 and EW19 still show "New" (0 reviews).
- **Searches:** 95 public Airbnb map searches (airbnb.co.uk) with the same centres, radii and filters as 16–20 Dec. All returned with no error and no bot challenge. **Checked 2026-12-21 06:57:49–07:02:41Z.**
- **Stays (the same dates for comps and for us):**
  - Default: Fri–Sun **25–27 Dec**, midweek **Tue 22–Thu 24 Dec**, D+30 **Tue 19–Thu 21 Jan**; Mon 18–Wed 20 Jan kept for continuity.
  - Christmas / NYE: SEG 29 Dec–3 Jan stays, P11 23–26 Dec, EW 21–28 Dec, EW19 30 Dec, P06 24–27 Dec.
  - January weekends: P05 8–11 / 22–25 Jan, P11 8–11 / 15–18 / 22–25 Jan and 29 Jan–1 Feb, SEG 29 Jan–2 Feb.
  - **New today:** Valentine / half-term 12–16 Feb (SEG, P05; P11 12–15 Feb), P05 2–6 Feb and 25–28 Jan, SEG 24–28 Jan (24 Jan is min 4).
  - **Dropped:** 20–22 Dec (past), P05 21–22 Dec (tonight), EW13 4 Jan–8 Feb (booked long stay).
- **Price basis:**
  - Comps: nightly = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**.
  - Ours: "obs" = our own Airbnb card in the same search; "est." = card model when our card is not returned.
  - P11 is Booking.com only: "list" = Smoobu × 1.15 + £149 ÷ n. Booking.com live is NOT CHECKED. P14 = Smoobu room.
  - "Kept" = the fixed comp ids. "Wider" = same bedrooms, ≥10 reviews, inside the radius (EW: 1–2 bed). SEG "band" = every 3-bed ≤1.0 km, unrated ones included.
- **Occupancy for `recommend`:** PriceLabs `pl_kpis.csv` 21 Dec, **horizon-matched (new today):** stays ≤7 days out use next 7, 8–30 days use next 30, >30 days use next 60. Yesterday next 30 was used for all of January. This changes only P11 after 20 Jan (next 60: 17% vs 27%). See P11.
- **PriceLabs calls (read-only, 2, one per message):**
  - `get_user_logs` (listing, 20–21 Dec, my 7 listings).
  - `get_listing_date_overrides` (P05, 21 Dec–19 Feb).
  - No write tool, no sync, no Smoobu call.
- **Rows written:** **2,134 rows** appended to `data/snapshots/2026-12-21/comps.csv` under `flock .comps.csv.lock` (1,853 → 3,987 data rows; 11 fields each, 0 bad widths). They are tagged `comp-central 2026-12-21`; the stay, adults, set, distance, cleaning flag and check time are in `source`. The file holds no guest data and no booking references.
- `market.csv` for 21 Dec was not in the snapshot when I ran, so there is no PriceLabs percentile cross-check today (yesterday's labelled P25/P50/P75 are in yesterday's section).

## Overnight: what moved, and why
**`get_user_logs` 20 Dec 00:00Z → 21 Dec: 16 entries, all Reyhan (web), two different IP addresses on one login (eighth day).** They fall into two batches.

- **Batch 1: 20 Dec 11:21:17–11:24:27Z (7 entries).** It explains the 20 Dec 11:22Z push on the brief's list; P04 is outside my batch, so that link is by timing only.
- **Batch 2: 21 Dec 00:15:42–00:18:27Z (9 entries).** **It explains the "nightly wave" pushes in the brief:** P11 00:16, P05 00:16, P06 00:17, SEG 00:18, EW13 00:18 and EW19 00:19 each followed a save on that listing by under a minute. **On my listings these were save-triggered pushes, not evidence that the nightly sync is back** (t-pl-push-1811; the pricelabs auditor owns the conclusion).

| Listing | Edit (UTC) | Effect today | Against yesterday's comp call |
|---|---|---|---|
| **SEG** | 20 Dec 11:22:33 **20 Dec +15% min 1**, then 11:22:47 **+10% min 1** | The orphan night was opened at min 1 (our advice), but at +10%, not 0%. The unmapped Smoobu count is unchanged (SEG 4), so **20 Dec most likely did not sell** (inference). | Min 1 done; the price went the other way (0% advised). Closed by time. |
| **SEG** | 21 Dec 00:17:13 **31 Dec +20% → +10% min 3** | 31 Dec room 746 → **714** | **Not supported:** 31 Dec–3 Jan is still P33 / −12% vs rated wider and P22 / −29% vs band. |
| **SEG** | 21 Dec 00:17:21 **1–2 Jan −2% → −5% min 2** | 1 Jan 554 → **613** (engine up anyway), 2 Jan 543 → **508** | **Not supported:** 1–3 Jan is P40 / −51% vs band (n 5). |
| **P05** | 20 Dec 11:21:17 / 11:21:24 **8–9 Jan −5% min 3; 10–11 Jan −5% min 2** | 10–11 Jan stays at −5% | 10–11 Jan was in yesterday's "revert" range. |
| **P05** | 21 Dec 00:16:18 / 00:16:22 **4–9 Jan and 12–31 Jan −5% → −8%, min 3** (confirmed by `get_listing_date_overrides`) | Open January rooms −7% to −9% (4 Jan 421 → 388; 21 Jan 394 → 360; 25 Jan 364 → 333). Cards −5% to −8%. | **Against the evidence:** yesterday's call was to revert to 0% on 4–7 and 24–31 Jan. January moved from **P25–P75 to P0–P67 vs kept**. |
| **P11** | 21 Dec 00:15:42 **23–25 Dec +5% → 0%, min 2** | Rooms 240/240/249 → **230/229/236**; 23–25 list £350.50 → **£338.42** | **Matches yesterday's "confirm or revert to −1%" direction** (0% chosen). Still P100 kept (n 2), P92 wider. |
| **P06** | 21 Dec 00:16:37 **25–26 Dec +10% → +5%, min 2** | 24–26 Dec rooms 375/404/434 → **354/357/381** (24 Dec engine) | Numbers only. **Smoobu now equals PriceLabs (£1,092 for 24–26 Dec).** The £1,142 vs £1,213 mismatch (a-p06-reopen-0912, a-tidy) no longer shows in prices.csv. |
| **EW13** | 20 Dec 11:23:26 **20–23 Dec −5% → −8%, min 2 → 3**; 21 Dec 00:17:59 **21–23 Dec −12% min 3** | 22/23 Dec 180/186 → **176/181**. **With min 3, the Tue 22–Thu 24 Dec stay (2 n) cannot book;** our card is absent from the 21–23 and 22–24 searches. | **Against the evidence** (fix-listing 0%, no cut). |
| **EW13** | 20 Dec 11:23:35 **28 Dec min 6 → 2** (price 0%) | 27–28 Dec can now sell as a 27–29 Dec stay | Gap fill (t-gapfill-2012) **partly applied** (min 1 was advised). |
| **EW13** | 20 Dec 11:23:56 **3 Jan +10% → +20% min 1** | 3 Jan room **151 → 184**; card £259 → **£283** | **Matches the +21% proposal** (a-eaglewharf-0212). The card room is now £132.48, still under the £150 floor. |
| **EW19** | 20 Dec 11:24:27 **20–21 Dec −8% → −10% min 2**; 21 Dec 00:18:27 **21 Dec +5% min 1** | Tonight is open at min 1; card £310 for 1 night | **Gap fill applied** (min 1 on 21 Dec, t-gapfill-2012). The price went to +5%, not 0%. The unmapped count is unchanged (EW19 3), so 20 Dec most likely did not sell (inference). |

**Engine moves (no edit logged):**
- **SEG** NYE: 29 Dec 694 → 693, 30 Dec 653 → **677**.
- **SEG** 19–20 Jan 263/268 → 324/328 (booked nights).
- **SEG** open 24 Jan–18 Feb fell 1–4% again (24 Jan 263 → 256; 18 Feb 336 → 293).
- **P11** 4–5 Jan 142/147 → **167/172**; 19–20 Jan −6% / −5%.
- **EW13** Christmas 24–28 Dec +4–5% (211/212/217/232/262 → 220/221/228/236/273).
- **EW19** 30 Dec 354 → **334**.
- **P05** February: −5% to −6% (e.g. 12 Feb 455 → 428; no log entry; the February −2% DSO is unchanged since 2 Dec).

**Bookings:** no new booking on any of my listings in today's reservations.csv. The unmapped Smoobu counts are unchanged (SEG 4, EW13 4, EW19 3).

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (key stays) | Rating ours vs kept median; review gap | Booked vs market (PriceLabs, 21 Dec) | Supported positioning |
|---|---|---|---|---|---|
| **SEG 3BR** (not mapped) | 11 (0–6) | **NYE:** 29 Dec–2 Jan **£526.75** (20 Dec £517.75) = P0 / −4% vs rated wider (n 1), P14 / −27% vs band (n 7).<br>31 Dec–3 Jan £495.67 = P33 / −12% (n 3), P22 / −29% vs band.<br>1–3 Jan £486.50 = P100 / +1% (n 1), P40 / −51% vs band (n 5).<br>**January / February:** 24–28 Jan £226.75 = **P0 / −32% kept** (n 5), P33 / −13% wider; 29 Jan–2 Feb £254.75 = P0 / −27% (n 6), P21 / −22%; **12–16 Feb (new) £258.75 = P0 / −25% (n 6), P36 / −14%.** | 0 reviews vs 4.88 (35); −35 | next 7 100% vs 54%; next 30 **83% vs 38%**; next 60 48% vs 26% | `quality_premium` 0 (no rating).<br>**NYE: `recommend(0.83, 0.38, P0–P33)` → raise +10%** on 29 Dec–2 Jan: today's rooms 693/677/714/613/508 → about 762/745/785/674/559 (+£321 list, estimate). Capped at +10% because rated n is 1–3 and SEG has 0 reviews. The reconciled +6.3% (t-scott-ellis-2011) sits inside this.<br>**At minimum, revert Reyhan's 21 Dec cuts:** 31 Dec +10% → +20% (714 → about 779) and 1–2 Jan −5% → 0% (613/508 → about 645/535): +£124 list, estimate.<br>**24 Jan–16 Feb: `recommend(0.48, 0.26, P0)` → raise +10%** (24 open nights, £6,953 → about £7,648; +£695 list, estimate; 34–57 days out). |
| **P05 4BR** | 6 (0–5) | **After Reyhan's −8%:** 4–7 Jan £361.67 = **P0 / −5%** (n 2); 7–11 P0 / −7%; 8–11 P0 / −7%; 10–12 P25 / −9%; 4–11 P67 / +0%; 21–24 P67 / +3%; 22–25 P67 / +2%; 24–27 P33 / −3%; 25–28 P25 / −5%; 2–6 Feb P50 / +1% (n 2); **12–16 Feb (new) £419.75 = P0 / −19% kept (n 3), P17 / −4% wider.** | **4.74 (42)** vs 4.50 (17); +25 | next 30 **67% vs 42%**; next 60 50% vs 31% | `quality_premium` **+0.096**. `recommend` → raise +19.6%, capped at the **+9.6% quality line**.<br>**Reyhan's −8% is not supported.** With no DSO: 4–7 Jan +2.0%, 7–11 −0.2%, 8–11 −0.8%, 10–12 −5.5%, 24–27 +3.8%, 25–28 +1.5% (all inside the line), so **revert to 0% on 4–11 Jan and 24–31 Jan**. On 21–23 Jan 0% gives +10.6% (just outside, n 3), so **go back to −5%** (+5.9%). Open January £6,021 → about £6,457 (**+£436 list**, estimate).<br>**12–16 Feb: supports the +10% Valentine step** (t-p05-valentine-2211): about £465/n card = P0 / −10% kept, P67 / +6% wider (estimate). |
| **P11 2BR** (Booking.com only) | 12 (2–10) | **Christmas (list, at 0%):** 23–25 **£338.42 = P100 / +29% kept (n 2), P92 / +39% wider (n 13)**; 23–26 £316.08 = P100 / +1%, P91 / +26%; 24–26 £341.88 = P33 / −0%, P75 / +26%.<br>**January:** 3–5 Jan P57 / +2% (engine +18%), 3–6 P50 / −5%, **10 of 11 other stays to 20 Jan at P29–P43 (−3% to −19%)**; 22–25 Jan P43 / −11%; 24–27 P25 / −11%; 29 Jan–1 Feb P50 / +4%; **12–15 Feb (new) P12 / −23% kept (n 8), P39 / −17% wider.** | Booking.com only; kept median 4.66 (38.5) | next 7 57% vs 49%; next 30 **33% vs 35%** (20 Dec 40% vs 37%); next 60 **17% vs 27%** | `quality_premium` 0.<br>**Christmas: `recommend(0.57, 0.49)` → hold.** Reyhan's revert to 0% is in line with yesterday's call; no further cut supported (P92–P100 wider).<br>**6–20 Jan: `recommend(0.33, 0.35)` → raise +5% = remove the −5% DSO** (15 open nights, +£119 list, estimate). 3–5 Jan: hold (the engine already lifted it).<br>**21 Jan–15 Feb: `recommend(0.17, 0.27)` → fix-listing 0%.** No cut and no raise is supported by comps; we are already P12–P50. **This narrows a-discount-cut's whole-January removal** (+£245 yesterday) to 6–20 Jan; 21–31 Jan removal (+£100) is optional and rests on that action's own reasoning, not on comps. |
| **EW13 / EW19** (not mapped) | 12 (0–11) | **EW13 Christmas (adults 2):** 23–26 £199.33 = P20 / −8% kept, P53 / +4% wider; 24–27 £210.67 = P50 / +8%, P63 / +10%; 25–28 £214.67 = P25 / −12%, P48 / −0%. 1-bed-only comps: +17% to +27%. **22–24 / 21–23: not bookable (min 3).**<br>**EW13 3–4 Jan £283 = P89 / +47% wider** (n 18; 20 Dec P60 / +13%); adults 4 £313 = P60 / +9%.<br>EW13 8–11 / 12–16 Feb P27–P30 / −21% to −22% kept, P52–P53 wider.<br>**EW19 21 Dec (tonight, 1 n) £310 = P90 / +70% wider** (cleaning-led). **EW19 30 Dec £391 = P100 / +40% wider (n 3; 20 Dec P75, n 4).** | 0 reviews (both) vs 4.81 (35.5) | next 7 EW13 **0%** / EW19 86% vs 53%; next 30 70% / 93% vs 40%; next 60 67% / 97% vs 30% | `quality_premium` 0.<br>**EW13 Christmas: `recommend(0.00, 0.53)` → fix-listing 0%.** Reyhan's −12% min 3 on 21–23 Dec is not supported; **min 3 also blocks the midweek 2-night stay**. Set 21–23 Dec to 0% and 22–23 Dec min 2 (rooms 176/181 → about 200/206; +£49 list, estimate).<br>**EW13 3 Jan: recognise +20% min 1** (`recommend` → +5% at P89; hold, since the 1-night card is cleaning-led). The floor gap (card room £132.48 < £150) stays in a-eaglewharf-0212.<br>**EW13 Feb: `recommend(0.67, 0.30, P27–P30)` → raise +10%** (8–19 Feb, 12 open nights £2,727, +£273 list, estimate).<br>**EW19 21 Dec: recognise min 1 (gap fill done); hold +5%.** EW19 30 Dec: `recommend` → +5%; **hold** (n 3, sold-through set). |
| **P06 2BR** (numbers only) | 12 (0–1) | 24–27 Dec **£341.67 = P38 / −19% wider** (£424, n 16), kept n 1; 25–27 £367.00 = P31 / −12% (£419, n 16). 24–26 is not bookable (min 3 on 24 Dec). | 4.36 (14) vs 4.67 (35); −21 (`quality_premium` −0.124) | next 7 57% vs 52%; next 30 90% vs 40% | Numbers only; no proposal (policy intentional block). |
| **P14 1BR** (numbers only) | 12 (3–7) | P100 on every stay | Not on Airbnb; kept median 4.825 (24) | 0% vs 44% / 31% / 23% (next 7 / 30 / 60) | **£565 = +80% to +168% vs kept median (£210.50–£313.25), +87% to +201% vs wider (£187.50–£302.50).** Every 2-night stay is below the min stay (3/4). |
| P17 1BR | 7 (1–5) | n/a | kept median 4.69 (56) | n/a (second account) | Reference set only (kept medians £155.50–£206). |
| P08 2BR | not searched | – | – | handback (last night 13 Nov) | Moot (policy). |

## What changed since 20 Dec (comp-central)
- **Moved by Reyhan's edits:**
  - **P05 January: P25–P75 → P0–P67 vs kept.** −5% → −8% on 4–9 and 12–31 Jan, against the evidence.
  - **EW13 22–24 Dec stay: bookable → not bookable** (min 3).
  - **EW13 3 Jan: P60 → P89 wider** (+20%, as proposed).
  - **P11 Christmas:** list −3.4%, still P100 kept / P92 wider.
  - **SEG 31 Dec and 1–2 Jan cut**; the card for 29 Dec–2 Jan still rose +1.7% (engine).
- **Moved by the comps:**
  - **EW13 24–27 Dec kept median fell £249 → £195** (n 7 → 4; the cheaper ones are what remains), so P29 → P50.
  - **P11 18–21 Jan kept median £247 → £274** (n 5 → 7), so P40 → P29.
  - **EW19 30 Dec P75 → P100** (n 4 → 3, as comps sold).
- **Calls unchanged:**
  - SEG NYE +10%.
  - EW13 Christmas: no cut (now: 0% and min 2).
  - P06 and P14: numbers only.
- **Changed calls:**
  - **P05:** revert on 4–11 and 24–31 Jan (now from −8%, +£436); 21–23 Jan back to −5% (was "keep −5%").
  - **P11 January:** narrowed to 6–20 Jan (horizon-matched `recommend`).
  - **SEG:** adds a +10% for 24 Jan–16 Feb (now ≤57 days out; was a note).
  - **EW13 February:** adds a +10%.
- **Done or closed:**
  - SEG 20 Dec min 1 (done at +10%; unsold, inference).
  - EW19 21 Dec min 1 (done).
  - EW13 28 Dec min 6 → 2 (partly).
  - P11 23–25 Dec revert (done, 0%).
  - EW13 3 Jan floor step (done, +20%).
  - P06 Smoobu vs PriceLabs mismatch (gone in prices.csv).

## Scott Ellis Gardens 3-bed (3588993; Airbnb 1823298025501355473; reference only, not mapped)
- **Open:** 29 Dec–2 Jan (29–30 Dec min 4, 31 Dec min 3, 1–2 Jan min 2), then 24 Jan onwards. 22–28 Dec and 3–23 Jan are booked.
- **NYE:** every card is still 0.72 × Smoobu + £165 (29 Dec–2 Jan: 0.72 × £2,697 + £165 = £2,107 = £526.75/n), so the offer is still live (t-scott-ellis-2011, t-seg-fee-1312).

| Stay | Card/n 21 Dec | 20 Dec | Rated wider (n) | Pct / vs wider | 3-bed band (n) | Pct / vs band |
|---|---|---|---|---|---|---|
| 29 Dec–2 Jan | **£526.75** | £517.75 | £551 (1) | P0 / −4% | £724 (7) | P14 / −27% |
| 29 Dec–3 Jan | £494.60 | £492.40 | £543 (1) | P0 / −9% | £658 (10) | P10 / −25% |
| 30 Dec–3 Jan | £493.50 | £490.75 | £551 (1) | P0 / −10% | £703 (7) | P14 / −30% |
| 31 Dec–3 Jan | £495.67 | £497.33 | £565 (3) | P33 / −12% | £702 (9) | P22 / −29% |
| 1–3 Jan | £486.50 | £477.50 | £482 (1) | P100 / +1% | £998 (5) | P40 / −51% |

- 29 Dec–3 Jan, 30 Dec–3 Jan, 31 Dec–3 Jan and 1–3 Jan include the booked 3 Jan night only as checkout, so they are bookable stays.
- **Supported:** +10% on the NYE run; at minimum, revert the 21 Dec cuts (31 Dec to +20%, 1–2 Jan to 0%). These rest mainly on demand (83% vs 38%) and the band, because the rated n is 1–3.
- **January / February:** P0 vs kept on all three stays (−25% to −32%), P21–P36 wider. The engine fell another 1–4% overnight (cause per night NOT CHECKED; t-pl-1819dec-0412). January weekends are now reachable only as 4-night stays (min 4 on Fri/Sat); 24–27 Jan is not bookable.

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)
- **Base 580. Overrides read today (`get_listing_date_overrides`):**
  - **4–9 Jan −8% min 3; 10–11 Jan −5% min 2; 12–31 Jan −8% min 3** (both January batches by Reyhan, 20 Dec 11:21Z and 21 Dec 00:16Z).
  - 1–19 Feb −2% (min 4; 4–5 Feb min 2, 0%).
  - 21 / 29 Dec +300% min 1 (gap-blockers; a-reyhan-2011, unchanged).
  - 22–28 Dec −3%; 30 Dec–1 Jan −2%; 2–3 Jan −5%.
- **Cards follow 0.765 × room + £195 inside 28 days, and 0.900 × room + £195 at 29–57 days.** I fitted these layers to today's observed cards; they match a-airbnb-rules.
- **Open:** 29 Dec (£2,217 gap-blocker; card £1,891, no comps), 4–11 Jan, 21–28 Jan, 2–5 Feb, 11–19 Feb.
- **Position:** P0–P67 vs kept (−9% to +3%) after the −8%; quality line +9.6%.
  - **Revert to 0% on 4–11 and 24–31 Jan.**
  - **21–23 Jan to −5%.**
  - The full no-DSO table is in the summary row; all figures are estimates on the card model.
- **12–16 Feb:** kept median £516.50 (n 3), wider £437.63 (n 6). Our £419.75 = P0 / −19% kept. The comp refresh asked for in t-p05-valentine-2211 is done: **+10% is supported** (≈ P0 / −10% kept, P67 / +6% wider).

## P11 Camden (3064196; Booking.com only)
- **Christmas (23, 24, 25 Dec open, min 2, 0% since 00:15:42Z):** 23–25 £338.42 list = P100 / +29% kept (n 2: 1675590787835266115 £333.00 (20 Dec £346.50) and 1263490105174331990 £191.50 (£201.50)), P92 / +39% wider.
  - `recommend` → hold. Reyhan's 0% is recognised; no further cut.
- **January:** the engine lifted 4–5 Jan +17–18%. The other open stays to 20 Jan are P29–P43 vs kept.
  - **Remove the −5% DSO on 6–20 Jan** (a-discount-cut; gated by t-p11-block2029-2311).
  - 18–20 and 19–21 Jan are not bookable (min 3 on arrival).
- **After 20 Jan:** behind market on next 60 (17% vs 27%) while already P12–P50, so `recommend` says fix-listing (conversion or visibility, not price). 12–15 Feb is P12 / −23% vs kept: Valentine demand is not reaching us, and price is not the lever.

## Eagle Wharf, N1 7EH (3593000 "13", 3593001 "19"; reference only, NOT in id_map)
- **Open:**
  - EW13: 22–28 Dec (22–26 min 3, 27–28 min 2), 3 Jan (min 1), 8–19 Feb.
  - EW19: 21 Dec (tonight, min 1) and 30 Dec (min 1).
- **EW13 Christmas:** cards rose 1.5–3.4% with the engine (24–28 Dec +4–5%). Position: P20–P50 kept, P48–P63 wider; adults 4 (24–27 est.) is P33 / −16% kept, P24 / −20% wider.
  - Next 7 days 0% booked vs 53%, at mid-pack prices: the gap is 0 reviews against 35.5, not price.
  - **Reyhan's 21–23 Dec −12% min 3 removed the cheapest Christmas entry from 2-night searches.** It does not make the listing cheaper where guests see it.
- **EW13 3 Jan:** room 184, card £283 (adults 2) / £313 (adults 4). The +20% is in place. Card room £132.48 < £150 floor (a-eaglewharf-0212).
- **EW19 21 Dec:** card £310 for 1 night (£150 cleaning in it). Kept n 1 (21604001 £275); wider P90.
- **EW19 30 Dec:** £391 / £421 (adults 2 / 4); wider n 3 (P100). Hold.
- Peers (same pin, <10 reviews) are priced where returned and are not used in the medians.

## P06 Marylebone (3288517; Airbnb 1671691529957957272): numbers only
- Open 24–26 Dec at 354/357/381. Smoobu = PriceLabs. The 24–27 card is £341.67 (P38 / −19% wider), and 25–27 is £367.00 (P31 / −12%).
- 4 Jan–12 Feb is blocked. No proposal (policy; a-p06-reopen-0912 open).

## P14 Primrose Hill (3267077): numbers only
- £565 every night (min 3/4), 0% booked next 7/30/60. P100: +80% to +168% vs kept, +87% to +201% vs wider.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-21 06:57:49–07:02:41Z.
- Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews) and sleeps come from each listing page (21 Dec 07:02:47–07:04:22Z, all HTTP 200).
- "n/a" = not returned in the search (booked or filtered).
- Every priced row is in `data/snapshots/2026-12-21/comps.csv` (tag `comp-central 2026-12-21`), with its URL, stay, adults and check time in `source`.
- EW4 = the same EW kept set at adults 4. Our 21 Dec rooms are not in prices.csv (it starts 22 Dec), so "no price data" appears there.

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 21 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Sun 24 Jan–Wed 27 Jan (3n) | Sun 24 Jan–Thu 28 Jan (4n) | Fri 29 Jan–Tue 2 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (49) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £292 | £296 | £269 | £257 | £306 | £338 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (317) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £326 | £378 | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.91 (35) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £335 | £344 | £338 | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (383) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.81 (26) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £363 | £346 | £346 | £371 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.71 (62) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | n/a | £350 | £350 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | £484 | n/a | £438 | £438 | £438 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (92) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £297 | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £388 (2) | £390 (2) | £363 (3) | £335 (5) | £348 (6) | £344 (6) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | £259 (4) | £485 (2) | £551 (1) | £543 (1) | £551 (1) | £565 (3) | £482 (1) | £228 (8) | £275 (6) | £261 (17) | £260 (18) | £325 (14) | £302 (14) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £420 (12) | £520 (10) | £724 (7) | £658 (10) | £703 (7) | £702 (9) | £998 (5) | £292 (19) | £298 (16) | £303 (35) | £334 (36) | £346 (35) | £338 (34) | |
| **SEG: room total (status)** | | | | £937 (not open (Booked)) | £1,067 (not open (Booked/Booked (Check-In))) | £2,697 (open) | £3,205 (open) | £2,512 (open) | £1,835 (open) | £1,121 (open) | £644 (not open (Booked)) | £652 (not open (Booked)) | £765 (not bookable (min 4 on arrival)) | £1,030 (open) | £1,185 (open) | £1,208 (open) | PriceLabs/Smoobu prices.csv 21 Dec |
| **SEG: comparable /n** | | | | – | – | £527 obs | £495 obs | £494 obs | £496 obs | £486 obs | – | – | – | £227 obs | £255 obs | £259 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | P0 / -32% | P0 / -27% | P0 / -25% | |
| SEG: pct / vs wider | | | | – | – | P0 / -4% | P0 / -9% | P0 / -10% | P33 / -12% | P100 / +1% | – | – | – | P33 / -13% | P21 / -22% | P36 / -14% | |
| SEG: pct / vs 3-bed band | | | | – | – | P14 / -27% | P10 / -25% | P14 / -30% | P22 / -29% | P40 / -51% | – | – | – | P17 / -32% | P11 / -26% | P26 / -23% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 21 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Wed 30 Dec (1n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Mon 4 Jan–Tue 12 Jan (8n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Thu 28 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Tue 2 Feb–Sat 6 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | £400 | n/a | n/a | £377 | £331 | £327 | £390 | £410 | £450 | £450 | £450 | n/a | n/a | n/a | £410 | £390 | £427 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | n/a | £321 | £317 | £379 | £399 | £439 | £391 | £391 | £351 | £351 | £351 | £351 | £331 | n/a | £516 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | £400 | £412 | n/a | £383 | £364 | £362 | £375 | £383 | £400 | £400 | £400 | £383 | £383 | £383 | £383 | £375 | £377 | n/a | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.89 (37) | n/a | n/a | n/a | n/a | n/a | n/a | £455 | £455 | n/a | £568 | £568 | n/a | n/a | n/a | n/a | n/a | n/a | £680 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £502 | £520 | n/a | £468 | £452 | £407 | £408 | £400 | n/a | £444 | added 18 Nov |
| **Kept median (n)** | | | | £400 (2) | £412 (1) | – (0) | £380 (2) | £331 (3) | £327 (3) | £384 (4) | £404 (4) | £444 (4) | £450 (5) | £425 (4) | £383 (3) | £383 (3) | £383 (3) | £396 (4) | £382 (4) | £402 (2) | £516 (3) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | £400 (2) | £412 (1) | – (0) | £377 (5) | £326 (6) | £322 (6) | £379 (7) | £391 (8) | £402 (7) | £405 (8) | £395 (8) | £382 (6) | £372 (6) | £351 (7) | £333 (8) | £331 (9) | £402 (2) | £438 (6) | |
| **P05: room total (status)** | | | | £1,139 (not open (Booked/Booked (Check-In))) | £1,168 (not open (Booked)) | £2,217 (open) | £1,163 (open) | £2,786 (open) | £3,183 (open) | £1,623 (open) | £1,226 (open) | £801 (open) | £763 (not open (Booked)) | £767 (not open (Booked)) | £1,100 (open) | £1,080 (open) | £1,019 (open) | £1,032 (open) | £1,398 (open) | £1,583 (open) | £1,648 (open) | PriceLabs/Smoobu prices.csv 21 Dec |
| **P05: comparable /n** | | | | – | – | £1,891 obs | £362 obs | £332 obs | £329 obs | £359 obs | £378 obs | £404 obs | – | – | £395 obs | £389 obs | £371 obs | £375 obs | £364 obs | £405 obs | £420 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | – | – | P0 / -5% | P67 / +0% | P67 / +0% | P0 / -7% | P0 / -7% | P25 / -9% | – | – | P67 / +3% | P67 / +2% | P33 / -3% | P25 / -5% | P25 / -5% | P50 / +1% | P0 / -19% | |
| P05: pct / vs wider | | | | – | – | – | P40 / -4% | P67 / +2% | P67 / +2% | P29 / -5% | P38 / -3% | P57 / +0% | – | – | P67 / +3% | P67 / +4% | P57 / +6% | P62 / +12% | P56 / +10% | P50 / +1% | P17 / -4% | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 21 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Wed 23 Dec–Fri 25 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 3 Jan–Tue 5 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Wed 13 Jan–Sat 16 Jan (3n) | Thu 14 Jan–Sat 16 Jan (2n) | Fri 15 Jan–Mon 18 Jan (3n) | Mon 18 Jan–Wed 20 Jan (2n) | Mon 18 Jan–Thu 21 Jan (3n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Fri 29 Jan–Mon 1 Feb (3n) | Fri 12 Feb–Mon 15 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | £267 | n/a | n/a | n/a | n/a | n/a | £272 | £272 | £244 | £307 | £292 | £316 | £316 | £316 | £292 | £316 | £292 | £316 | £292 | £316 | £292 | £292 | n/a | £441 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (187) | £288 | n/a | n/a | n/a | n/a | £325 | £288 | £247 | n/a | £262 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £262 | £247 | £262 | £247 | £247 | £263 | £301 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | n/a | n/a | n/a | n/a | n/a | n/a | £237 | £237 | £210 | £272 | n/a | £282 | £282 | £282 | £258 | £282 | n/a | £294 | £274 | £306 | n/a | £281 | n/a | £406 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | n/a | n/a | n/a | n/a | n/a | £362 | £317 | n/a | £246 | £288 | £300 | £288 | £288 | £288 | £267 | £288 | £367 | £438 | £417 | £438 | £417 | £417 | £417 | £367 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | £242 | n/a | n/a | n/a | n/a | £252 | £221 | £208 | £180 | £241 | £225 | £250 | £250 | £250 | £225 | £250 | n/a | £292 | n/a | £292 | £381 | £336 | £382 | £406 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.73 (15) | £298 | £333 | £312 | £346 | £360 | £452 | £391 | £330 | £296 | £360 | £330 | £360 | £360 | £360 | n/a | n/a | £330 | £360 | £330 | £360 | £330 | n/a | £330 | £330 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | n/a | n/a | £312 | £342 | n/a | £262 | £242 | £242 | £198 | £262 | £242 | n/a | £262 | £262 | n/a | £262 | £242 | £262 | n/a | £262 | £242 | £242 | n/a | £342 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.4 (68) | n/a | £192 | £194 | £202 | n/a | £112 | £124 | n/a | n/a | n/a | n/a | n/a | £136 | £161 | £157 | £161 | £141 | n/a | £141 | £161 | n/a | n/a | £141 | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £160 | £151 | £163 | £160 | £160 | n/a | n/a | n/a | £160 | n/a | n/a | n/a | n/a | £151 | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £98 | n/a | £112 | n/a | n/a | n/a | n/a | n/a | n/a | £166 | n/a | n/a | n/a | £187 | £147 | £216 | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.58 (43) | n/a | n/a | n/a | n/a | n/a | £190 | n/a | n/a | n/a | n/a | £192 | £195 | £173 | £173 | £178 | n/a | £207 | £173 | £163 | £173 | n/a | £188 | £234 | £246 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | n/a | n/a | n/a | £270 | n/a | n/a | n/a | n/a | n/a | £270 | n/a | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £277 (4) | £262 (2) | £312 (3) | £342 (3) | £360 (1) | £262 (7) | £257 (8) | £242 (7) | £227 (6) | £266 (10) | £242 (7) | £282 (7) | £262 (9) | £266 (10) | £242 (6) | £272 (6) | £242 (7) | £292 (9) | £274 (7) | £281 (10) | £292 (7) | £264 (8) | £248 (8) | £354 (8) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £242 (17) | £244 (13) | £252 (11) | £271 (16) | £348 (5) | £255 (28) | £242 (38) | £246 (39) | £239 (34) | £278 (30) | £268 (42) | £260 (34) | £260 (41) | £255 (44) | £251 (42) | £276 (31) | £267 (41) | £235 (43) | £255 (46) | £267 (40) | £280 (44) | £238 (51) | £263 (45) | £331 (38) | |
| **P11: room total (status)** | | | | £449 (not open (Booked)) | £459 (open) | £695 (open) | £465 (open) | £497 (not open (Booked (Check-In))) | £337 (open) | £509 (open) | £482 (open) | £1,093 (open) | £295 (open) | £459 (open) | £283 (open) | £288 (open) | £295 (open) | £464 (open) | £316 (open) | £477 (open) | £287 (not bookable (min 3 on arrival)) | £446 (open) | £305 (not bookable (min 3 on arrival)) | £549 (open) | £484 (open) | £542 (open) | £585 (open) | PriceLabs/Smoobu prices.csv 21 Dec |
| **P11: comparable /n** | | | | – | £338 list | £316 list | £342 list | – | £268 list | £245 list | £234 list | £201 list | £244 list | £226 list | £237 list | £240 list | £244 list | £228 list | £256 list | £233 list | – | £221 list | – | £260 list | £235 list | £257 list | £274 list | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | P100 / +29% | P100 / +1% | P33 / -0% | – | P57 / +2% | P50 / -5% | P29 / -3% | P33 / -12% | P30 / -8% | P43 / -7% | P29 / -16% | P33 / -8% | P30 / -8% | P50 / -6% | P33 / -6% | P43 / -4% | – | P29 / -19% | – | P43 / -11% | P25 / -11% | P50 / +4% | P12 / -23% | |
| P11: pct / vs wider | | | | – | P92 / +39% | P91 / +26% | P75 / +26% | – | P71 / +5% | P53 / +1% | P41 / -5% | P35 / -16% | P27 / -12% | P29 / -16% | P44 / -9% | P44 / -8% | P48 / -4% | P38 / -9% | P35 / -7% | P27 / -13% | – | P37 / -13% | – | P36 / -7% | P47 / -1% | P47 / -2% | P39 / -17% | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 21 Dec | Mon 21 Dec–Tue 22 Dec (1n) | Mon 21 Dec–Wed 23 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 25 Dec–Mon 28 Dec (3n) | Sat 26 Dec–Mon 28 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Mon 8 Feb–Thu 11 Feb (3n) | Fri 12 Feb–Tue 16 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | n/a | n/a | n/a | £216 | £263 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £325 | £316 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £262 | £262 | £252 | £247 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (28) | n/a | n/a | n/a | n/a | £175 | n/a | £179 | £188 | n/a | n/a | £140 | £142 | £153 | £160 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | £164 | £159 | £169 | £191 | n/a | n/a | n/a | n/a | £171 | £171 | £167 | £197 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £275 | n/a | £212 | £207 | £216 | n/a | £219 | n/a | n/a | n/a | n/a | £196 | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £280 | £280 | £270 | £265 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | £225 | n/a | £267 | £269 | £300 | n/a | n/a | £176 | £178 | £197 | £200 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | £308 | £318 | n/a | £338 | £298 | £308 | n/a | n/a | £287 | £287 | £283 | £273 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £275 | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £324 | £324 | £350 | £337 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £271 | £249 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £260 | £315 | £307 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | £195 | £182 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £196 | £196 | £231 | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | £250 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | £176 | £176 | £176 | £206 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | £223 | £200 | £200 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £275 (1) | – (0) | £212 (3) | £216 (5) | £195 (4) | £267 (3) | £244 (4) | £300 (3) | – (0) | – (0) | £262 (7) | £260 (9) | £271 (11) | £257 (10) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £182 (10) | £163 (17) | £172 (29) | £191 (47) | £191 (35) | £208 (29) | £215 (27) | £254 (24) | £279 (3) | £192 (18) | £192 (64) | £176 (64) | £204 (97) | £200 (92) | |
| Wider 1-bed only (n) | | | | £106 (6) | £121 (11) | £145 (21) | £157 (32) | £180 (27) | £145 (19) | £184 (19) | £188 (15) | – (0) | £98 (10) | £145 (34) | £146 (35) | £165 (52) | £172 (54) | |
| **EW13: room total (status)** | | | | no price data | no price data | £357 (not bookable (min 3 on arrival)) | £622 (open) | £669 (open) | £449 (not bookable (min 3 on arrival)) | £685 (open) | £464 (not bookable (min 3 on arrival)) | £285 (not open (Booked)) | £184 (open) | £474 (not open (Booked)) | £483 (not open (Booked)) | £672 (open) | £921 (open) | PriceLabs/Smoobu prices.csv 21 Dec |
| **EW13: comparable /n** | | | | – | – | – | £199 obs | £211 obs | – | £215 obs | – | – | £283 obs | – | – | £211 obs | £204 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | – | – | – | P20 / -8% | P50 / +8% | – | P25 / -12% | – | – | – | – | – | P27 / -22% | P30 / -21% | |
| EW13: pct / vs wider | | | | – | – | – | P53 / +4%; 1-bed +27% | P63 / +10%; 1-bed +17% | – | P48 / -0%; 1-bed +17% | – | – | P89 / +47%; 1-bed +187% | – | – | P52 / +3%; 1-bed +28% | P53 / +2%; 1-bed +18% | |
| **EW19: room total (status)** | | | | no price data | no price data | £490 (not open (Booked/Booked (Check-In))) | £774 (not open (Booked)) | £787 (not open (Booked)) | £528 (not open (Booked)) | £792 (not open (Booked)) | £532 (not open (Booked)) | £334 (open) | £216 (not open (Booked)) | £464 (not open (Booked)) | £473 (not open (Booked)) | £808 (not open (Booked)) | £1,105 (not open (Booked)) | PriceLabs/Smoobu prices.csv 21 Dec |
| **EW19: comparable /n** | | | | £310 obs | – | – | – | – | – | – | – | £391 obs | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | P100 / +13% | – | – | – | – | – | – | – | – | – | – | – | – | – | |
| EW19: pct / vs wider | | | | P90 / +70%; 1-bed +192% | – | – | – | – | – | – | – | P100 / +40% | – | – | – | – | – | |

### EW4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 21 Dec | Mon 21 Dec–Wed 23 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | n/a | n/a | £305 | £366 | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | £341 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (28) | n/a | n/a | £175 | £190 | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | £164 | £169 | n/a | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £252 | n/a | £256 | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | £243 | £267 | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | £308 | £318 | £338 | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | £195 | £182 | n/a | n/a | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | £1,000 | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | £200 | £200 | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £252 (1) | £236 (2) | £250 (6) | £302 (4) | – (0) | £341 (1) | |
| Wider: 1 bed, ≥10 reviews, ≤1.0 km (n) | | | | £251 (10) | £260 (19) | £265 (25) | £278 (20) | £279 (3) | £288 (10) | |
| **EW13@4: room total (status)** | | | | no price data | £357 (not bookable (min 3 on arrival)) | £669 (open) | £449 (not bookable (min 3 on arrival)) | £285 (not open (Booked)) | £184 (open) | PriceLabs/Smoobu prices.csv 21 Dec |
| **EW13@4: comparable /n** | | | | – | – | £211 est. | – | – | £313 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13@4: pct / vs kept | | | | – | – | P33 / -16% | – | – | P0 / -8% | |
| EW13@4: pct / vs wider | | | | – | – | P24 / -20%; 1-bed -4% | – | – | P60 / +9%; 1-bed +18% | |
| **EW19@4: room total (status)** | | | | no price data | £490 (not open (Booked/Booked (Check-In))) | £787 (not open (Booked)) | £528 (not open (Booked)) | £334 (open) | £216 (not open (Booked)) | PriceLabs/Smoobu prices.csv 21 Dec |
| **EW19@4: comparable /n** | | | | – | – | – | – | £421 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19@4: pct / vs kept | | | | – | – | – | – | – | – | |
| EW19@4: pct / vs wider | | | | – | – | – | – | P100 / +51% | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 21 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Thu 24 Dec–Sat 26 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 2/5 | 4.67 (15) | n/a | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.73 (26) | £390 | £390 | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 2/6 | 4.79 (62) | n/a | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.63 (40) | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | n/a | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | £706 | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.67 (30) | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (60) | n/a | n/a | n/a | n/a | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £390 (1) | £390 (1) | £706 (1) | – (0) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £384 (19) | £386 (29) | £424 (16) | £419 (16) | |
| **P06: room total (status)** | | | | £715 (not open (Booked)) | £711 (not bookable (min 3 on arrival)) | £1,092 (open) | £738 (open) | PriceLabs/Smoobu prices.csv 21 Dec |
| **P06: comparable /n** | | | | – | – | £342 obs | £367 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | – | P0 / -52% | – | |
| P06: pct / vs wider | | | | – | – | P38 / -19% | P31 / -12% | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 21 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | n/a | n/a | n/a | £178 | £178 | n/a | £252 | £252 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a | n/a | n/a | £302 | £278 | n/a | £278 | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (21) | £304 | £304 | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | n/a | n/a | £248 | £248 | £248 | £248 | £248 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | n/a | £302 | £248 | £248 | £248 | £248 | £248 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.72 (29) | £322 | n/a | n/a | n/a | n/a | n/a | £264 | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | £308 | £308 | £308 | n/a | £308 | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (23) | n/a | n/a | £206 | £203 | n/a | n/a | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 4.96 (25) | £178 | £178 | n/a | £225 | £200 | £212 | n/a | £200 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (18) | £324 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.59 (17) | n/a | £210 | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £313 (4) | £210 (3) | £302 (3) | £248 (7) | £248 (6) | £248 (3) | £258 (6) | £250 (6) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £222 (13) | £210 (5) | £302 (7) | £216 (17) | £188 (23) | £206 (14) | £206 (24) | £211 (20) | |
| **P14: room total (status)** | | | | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | PriceLabs/Smoobu prices.csv 21 Dec |
| **P14: comparable /n** | | | | – | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 21 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.5 (22) | n/a | n/a | n/a | £156 | £156 | £156 | £176 | £176 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (56) | n/a | n/a | n/a | n/a | £182 | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | n/a | n/a | £231 | n/a | n/a | n/a | £194 | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.88 (94) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.69 (70) | n/a | n/a | n/a | n/a | £154 | £173 | £176 | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.44 (174) | n/a | n/a | n/a | n/a | £82 | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.74 (34) | £182 | £206 | £174 | n/a | £160 | £160 | £160 | £160 | none listed |
| **Kept median (n)** | | | | £182 (1) | £206 (1) | £202 (2) | £156 (1) | £156 (5) | £160 (3) | £176 (4) | £176 (3) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £196 (4) | £202 (3) | £244 (6) | £146 (7) | £154 (11) | £158 (8) | £164 (11) | £165 (10) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (bot check not attempted). P11 is compared at list (Smoobu × 1.15 + £149 ÷ n), before derived plans and stacked promotions. SEG Booking.com is NOT CHECKED.
- **`market.csv` 21 Dec was absent when I ran,** so there is no PriceLabs P25/P50/P75 cross-check today.
- **21 Dec (tonight) rooms are not in prices.csv,** so EW13 / EW19 21 Dec rooms are unknown; the EW19 tonight card is observed.
- **Whether SEG 20 Dec and EW19 20 Dec sold:** inferred "no" from unchanged unmapped Smoobu counts. Not read from Smoobu or PriceLabs directly.
- **Overrides were read only for P05.** SEG, P11, EW13, EW19 and P06 current DSOs come from the change log plus earlier sections (P11 January −5% assumed unchanged: no log entry).
- **EW13 adults-4 24–27 Dec is a card-model estimate** (our card was not returned at adults 4 today); the extra-guest fee is not modelled.
- **Thin samples:**
  - SEG NYE: rated n 1–3.
  - P05: kept n 2–4; 12–16 Feb n 3.
  - P11 Christmas: kept n 2–3.
  - EW: 3 Jan kept n 0–1; 30 Dec wider n 3; 21 Dec kept n 1.
  - P06: kept n 0–1.
- **Survivor bias:** comps are whatever is still bookable on 21 Dec. This matters most for SEG NYE, P11 Christmas, EW13 Christmas (kept median fell £249 → £195 on 24–27 Dec) and EW19 30 Dec.
- **Estimates:** all "without DSO" / +10% / revert figures, and all £ impacts (list room, before channel layers and stay discounts).
- **Engine moves** (SEG January/February −1% to −4%, P05 February −5% to −6%, P11 4–5 Jan +17%): per-night cause NOT CHECKED (no `reason` call today).
- **Other:** whether Airbnb comp prices include VAT is NOT CHECKED. P11, P14 and P17 have no own Airbnb pin. P17 has no PriceLabs/Smoobu listing in this account.
