# Competitor positioning: CENTRAL/NORTH (D = 2026-12-24, Thursday, Christmas Eve)

**Method**
- **Policy read first** (`data/policy.json`). I do not raise what it settles: the P06 intentional block (numbers only), the P14 special setup (numbers only), the P08 handback (not searched), the Booking.com Visibility Booster, the 15% / 20% stay discounts, and stacked Booking.com promotions.
- **The comp ids are the same as 23 Dec. Nothing was replaced.** All 80 kept comps, peers and own pages returned **HTTP 200** (2026-12-24 07:00:20–07:01:57Z), so none has gone inactive.
  - Ratings that moved: 1165719843393058533 4.82 (28) → 4.83 (29); 1173817458872246465 4.61 (18) → 4.63 (19); 1242000869201075198 4.88 (94) → 4.86 (95); 1315177393080154583 4.67 (30) → 4.68 (31); 1460307647966165190 4.82 (11) → 4.83 (12); 1497778940378931365 4.76 (17) → 4.78 (18).
  - **Ours, unchanged:** P05 **4.74 (43)**, P06 **4.36 (14)**. SEG, EW13 and EW19 still show "New" (0 reviews).
- **Searches:** 113 public Airbnb map searches (airbnb.co.uk; 776 result pages), with the same centres, radii, filters and adults as 16–23 Dec. **0 errors and no bot challenge.** Checked **2026-12-24 06:58:07–07:03:53Z.**
- **Stays (the same dates for comps and for us):**
  - Defaults: Fri–Sun **25–27 Dec**, midweek **Tue 29–Thu 31 Dec**, D+30 **Fri 22–Sun 24 Jan** (D+30 = Sat 23 Jan), plus Mon 18–Wed 20 and Tue 19–Thu 21 Jan for continuity.
  - Key dates: NYE (29 Dec–3 Jan, all sub-stays), a January weekend (8–10 Jan), the late-January and February stays kept from 23 Dec, plus **half-term Mon 15–Thu 18 Feb (new)** for SEG, P05, P11 and EW.
  - **New today:** EW 24–25 / 24–26 / 24–28 / 27–28 Dec (the EW13 24–28 Dec call), SEG 30 Dec–2 Jan, P06 4–7 and 8–10 Jan. **Dropped:** the past stays that start on 23 Dec.
- **Price basis:**
  - Comps: nightly = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**.
  - Ours: "obs" = our own Airbnb card in the same search; "est." = card model (EW 0.80 at lead 0 / 0.72 × room + £150; SEG 0.72 × room + £165; P05 0.765 / 0.9 × room + £195).
  - P11 is on Booking.com only, so it is shown as "list" = Smoobu × 1.15 + £149 ÷ n. **Booking.com live: NOT CHECKED** (no bot-check bypass).
  - P14: Smoobu room price.
- **Occupancy for `recommend`:** `pl_kpis.csv` 24 Dec, matched to the stay's horizon (next 7 / 30 / 60, ours / market).
  - SEG **86**/62, 83/36, 45/25.
  - P05 **86**/61, **67**/40, 48/30.
  - P11 57/53, **27/35**, 23/27.
  - EW13 **14**/57, **77**/39, 67/29.
  - EW19 100/57, 97/39, 98/29.
  - P06 57/57, 90/38, 95/29.
- **PriceLabs calls (read-only; 4 calls, one per message):**
  1. `get_user_logs` (listing, 23–24 Dec, my 8 listings): **17 entries**;
  2. `get_listing_prices` (SEG 29 Dec–2 Jan, `reason=true`);
  3. `get_listing_prices` (EW13 24–28 Dec);
  4. `get_listing_neighborhood_market` (SEG; it replaces the retired `get_neighbourhood_data`).
  - I made no write call, no sync call and no Smoobu call.
- **Rows written:** **2,594 rows** appended to `data/snapshots/2026-12-24/comps.csv` under `flock .comps.csv.lock` (2,026 → 4,620 data rows; 11 fields each, 0 bad widths). They are tagged `comp-central 2026-12-24`, and stay, adults, set, distance, cleaning flag and check time are in `source`. The rows hold no guest data.

## Overnight: 17 saves on my listings (unlike 22 Dec, the moves are mostly edits)
**`get_user_logs` 23 Dec 10:39:37–21:04:22Z: 17 `add_custom_pricing` entries, all on one login (Reyhan).**
- The saves came from **three different IP addresses on one login**, alternating within seconds (for example 21:03:14 / 21:03:19 / 21:03:26Z). This adds to the login question carried in a-reyhan-2112.
- **The 23 Dec 21:02–21:05Z push wave had saves behind it:** P06 21:02:27 → push 21:02:41; SEG 21:03:14–21:03:32 → 21:04:06; EW13 21:04:16–21:04:22 → 21:05:28.
- **No entry since 21 Dec** on P05, P11, P14, EW19 or P08. Every P05 / P11 / EW19 move below is the engine.

| Listing | Saves 23 Dec (final state, in order) | Effect on today's file |
|---|---|---|
| **SEG** | 10:40 29–30 Dec +2% min 4 → 30 Dec +5% → 15:28 30 Dec 0%, 31 Dec +5% → **21:03 29 Dec −5% min 4, 30 Dec −5% min 3, 31 Dec 0% min 3, 1–2 Jan −8% min 2** | **NYE 29 Dec–3 Jan (5 n) £3,043 → £2,821 (−£222, −7.3%)**: 669/656/674/525/519 → 608/599/579/525/510. **This is the opposite of the t-scott-ellis-2011 revert** (31 Dec +10% is gone, 1–2 Jan −5% went to −8%). 30 Dec min 4 → 3. |
| **EW13** | 10:40 24–26 Dec 0% min 3 → 15:29 23 Dec −15%, 24–26 Dec −5%, 27 Dec 0% min 2 → **21:04 24–26 Dec −8% min 3, 27–28 Dec −2% min 2** | **Tonight 24 Dec £200**, 25 Dec 222 → 204, 26 Dec 229 → 211 (−8%), 27 Dec 237 → 227. 28 Dec 273 → 279 (engine up despite −2%). **24–26 Dec min 3 was re-saved three times, so min 3 looks intended.** 28 Dec is still min 2. |
| **P06** | 10:39 24–26 Dec 0% min 2 → 15:28 24–25 Dec −5% → **21:02 24–25 Dec −10% min 2** | 25 Dec 361 → 320 (−11.4%); 24 Dec min 3 → 2. Numbers only (policy). |

**Engine moves (no save logged):**
- **P11:** Christmas / NYE 25 Dec–6 Jan −5% to −10.5% (25 Dec 227 → 215; booked nights mostly), 7 Jan +6.6%, 22 Jan −11.8%, 21 Feb −9.4%.
- **SEG:** 24 Jan–21 Feb −2% to −5% on almost every night; 22 Jan +27.7% (booked).
- **P05:** 31 Dec −6.2%, 7 Jan −5.8%, **22 Jan +10.3%**; the 29 Dec gap-blocker 2,181 → 2,116.
- **EW13 / EW19:** 1–6 Jan +4% to +8% on EW13; 7 Jan −19% / −10%; 22 Jan +10% / −8%.
- **P06:** 28 Dec–2 Jan +2% to +12% (booked nights).
- 22 Jan moved on five listings in mixed directions, cause NOT CHECKED (no `reason` call on 22 Jan).

**SEG NYE reason breakdown** (`get_listing_prices` reason, last refresh 23 Dec 21:04:05Z):
- 29 Dec: seasonality −2%, demand factor +32% (STR +31%), OBA +10%, DSO −5% → **608**.
- 30 Dec: −3%, +31%, OBA +10%, DSO −5% → **599**.
- 31 Dec: −14%, +37%, OBA +10%, no price DSO → **579**.
- 1 Jan: −23%, +50%, OBA +10%, DSO −8% → **525**.
- 2 Jan: −24%, +47%, OBA +10%, DSO −8% → **510**.
- **No Booking Recency line on any of the 5 nights**, so the start "about 25 Dec" (t-pl-1819dec-0412, an inference) has not shown yet. The engine's own price without the DSOs = **640 / 630 / 579 / 570 / 555 = £2,974**.
- PriceLabs `optimal_price` 728 / 656 / 663 / 631 / 607 is context only.
- `user_price` (651 / 628 / 606 / 541 / 526) differs from `price`. I used `price`, which matches prices.csv and, on mapped listings, the Smoobu stored rate. Why the two differ: NOT CHECKED.

**Bookings:** none new on my listings. Booked / open status in prices.csv matches 23 Dec on SEG, P05, P11, EW13 and EW19.
- **EW13 23 Dec (last night): not sold, by inference.** next_7 0% → 14% = 1 of 7 nights, and the only booked night in a 23–29 Dec window is 29 Dec. Had 23 Dec sold, it would read 29%. Smoobu GET: NOT CHECKED by me.
- **EW13 24 Dec (tonight): unsold** per PriceLabs (`booking_status` empty, £200, min 3). It is still on Airbnb: own card in the 24–28 Dec search at 07:0xZ.
- **SEG / P05 next_7 100% → 86%:** consistent with the window rolling onto the open 29 Dec (SEG NYE run; P05 29 Dec gap-blocker), **not a cancellation**. No booked night turned open in prices.csv. Smoobu GET: NOT CHECKED.
- **P06 4–30 Jan:** the PriceLabs label went "Blocked" → blank on 27 nights, still `available=False` in prices.csv. **But P06's own Airbnb card appeared in the 4–7 Jan search (£783 total = £261/n, 07:01:07Z), so 4–7 Jan is bookable on Airbnb while Smoobu shows it closed.** Reported as a fact under a-p06-reopen-0912 (policy: P06 numbers only). 8–10 Jan: no own card (min 3).

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (key stays) | Rating ours vs kept median; review gap | Booked vs market (pl_kpis 24 Dec) | Supported positioning (`quality_premium`, `recommend`) |
|---|---|---|---|---|---|
| **SEG 3BR** (not mapped) | 11 (0–6) | **NYE (own card, after Reyhan's 23 Dec cuts):** 29 Dec–3 Jan **£439.40 = P14 / −35% vs the 3-bed band** (£677, n 7); 29 Dec–2 Jan P20 / −48% (n 5); 30 Dec–2 Jan P20 / −50%; 30 Dec–3 Jan P20 / −50%; 31 Dec–3 Jan P17 / −45% band, **P0 / −30% rated wider (n 1)**; 1–3 Jan P33 / −55% (n 3). Kept n 0 on every NYE stay. 29–31 Dec not bookable (min 4).<br>**PriceLabs Nearby Listings, 3-bed, date level (room basis):** 29 Dec–2 Jan rooms **608 / 599 / 579 / 525 / 510 sit between P50 and P75 on 5 of 5 nights** (P75 637 / 636 / 610 / 559 / 519). Yesterday they were above P75 on 5 of 5. Market occupancy 76 / 72 / 72 / 65 / 51% vs STLY 76 / 76 / 68 / 57 / 46%.<br>**Jan / Feb:** 24–28 Jan £215.25 = **P0 / −36% kept** (n 6), P26 / −25% wider (n 19); 29 Jan–2 Feb P0 / −26%, P13 / −23%; 12–16 Feb P0 / −27%, P33 / −19%; **half-term 15–18 Feb P0 / −32% (n 3), P38 / −13% (n 16)**. NL date level: 18 of 24 open nights 24 Jan–16 Feb are under the date's 3-bed P50, 0 under P25. | 0 reviews vs 4.88 (35); −35 | next 7 86% vs 62%; next 30 **83% vs 36%**; next 60 45% vs 25% | q 0 (no rating).<br>**NYE (arrival 29 Dec, in 5 days): `recommend(0.86, 0.62, P14–P33 band)` → raise +10%. Reyhan's 23 Dec cuts are not supported.** I cap the call at **revert to 0% DSO on 29 Dec–2 Jan** because the rated sample is n 0–1, SEG has 0 reviews, the band is unrated survivors and arrival is 5 days out. That gives 608 / 599 / 579 / 525 / 510 → **640 / 630 / 579 / 570 / 555 = £2,821 → £2,974 (+£153 list, estimate)**, still inside market P75 on 5 of 5 nights. Do not add +10% / +20% on 31 Dec this close.<br>Confirm or revert (Corentin), t-scott-ellis-2011. The 20% offer stays a separate call: do not stack.<br>**24 Jan–16 Feb: `recommend(0.45, 0.25, P0 kept / P13–P38 wider)` → raise +10%.** DSO −4% → +5% = 24 n **£6,596 → about £7,215 (+£619)** (a-reyhan-2011). The engine already took −2% to −5% overnight. |
| **P05 4BR** | 6 (2–5) | **At Reyhan's −8% (own card):** 4–7 Jan £360 = **P0 / −4%** (n 3); 4–11 P33 / −1%; 7–11 P0 / −5%; 8–11 P0 / −3%; 10–12 P25 / −10%; **21–24 P67 / +4%; 22–25 P67 / +4%** (22 Jan engine +10%); 24–27 P33 / −4%; 25–28 P25 / −6%; 25–29 P33 / −8%; 2–6 Feb P50 / +0% (n 2).<br>**12–16 Feb £416.75 = P0 / −30% kept (n 2), P20 / −3% wider (n 5).** Half-term 15–18 Feb not bookable (min 4); kept median £465 (n 5).<br>29–30 Dec gap-blocker card £1,814 (room £2,116). | **4.74 (43)** vs 4.50 (17); +26 | next 7 86% vs 61%; next 30 **67% vs 40%**; next 60 48% vs 30% | `quality_premium` **+0.096**. `recommend` → raise +19.6%, capped at the **+9.6% quality line**.<br>**With no DSO (card model):** 4–7 Jan +2.3%, 4–11 +6.6%, 7–11 +2.1%, 8–11 +3.8%, 24–27 +3.0%, 25–28 +0.5%, 25–29 −0.8%: **all inside the line**. **21–24 / 22–25 Jan at 0% = +11.3% / +11.5%: outside**, so 21–23 Jan hold at −8%.<br>**Supported: 4–9 Jan and 24–28 Jan → 0%.** 11 open n **£4,059 → about £4,410 (+£351 list**, estimate; a-reyhan-2012). This is narrower than 23 Dec's +£490, because 22 Jan rose +10% overnight.<br>**13–16 Feb: +10% still supported** (t-p05-valentine-2211: −2% → +10%, £1,602 → about £1,798, +£196; at +10% the card is about +7% vs wider, n 5). |
| **P11 2BR** (Booking.com only) | 12 (2–11) | **List (Smoobu × 1.15 + £149/n):** 3–5 Jan P25 / −6%; 3–6 P33 / −7%; 4–7 P33 / −7%; 4–11 P33 / −13%; 6–8 P36 / −3%; 8–11 P20 / −7%; 10–12 P25 / −12%; 11–13 P30 / −9%; 12–14 P33 / −6%; 13–16 P50 / −0%; 14–16 P29 / −7% (wider P50); 15–18 P43 / −5% (wider P28); 18–21 P40 / −8%; 22–25 P33 / −13% (wider P50); **24–27 P67 / +2%; 29 Jan–1 Feb P67 / +14%**; **7–10 Feb P29 / −23%** (wider P45); **12–15 Feb P12 / −17%** (wider P40); **half-term 15–18 Feb P25 / −22%** (wider P44).<br>Booked 1–7 Feb paid £139.08 = P0 / −54% kept, P2 / −43% wider. | Booking.com only; kept median 4.66 (39) | next 7 57% vs 53%; **next 30 27% vs 35%** (was 30%); next 60 23% vs 27% | q 0.<br>**3–23 Jan (next 30, lead −8%): `recommend` → fix-listing on every stay**, so 0 price move: **neither a cut nor yesterday's raise is supported.** The −5% / −2% DSOs hold. **I withdraw the January part of a-discount-cut (P11)**: next 30 fell 30% → 27%, crossing the −5% line.<br>**24 Jan–1 Feb (next 60): hold** (P67, both sets).<br>**7–16 Feb: `recommend` → raise +5% on both sets** (kept P12–P29, wider P40–P45). DSO −2% → +3% on 7–16 Feb = 10 n **£1,952 → about £2,053 (+£101 list**, estimate). 17–18 Feb sits in t-feb-compression-2312 (+£20).<br>No 25 Dec call: 24–26 Dec is no longer bookable (26 Dec booked), and the engine took 25 Dec to £215. |
| **EW13 / EW19** (not mapped) | 12 (0–10) | **EW13 24–28 Dec, adults 2, after Reyhan's −8%:** 24–28 (4n) £206.00 obs = **P50 / +7% kept (n 4), P53 / +4% wider (n 19)**; 25–28 (3n) £204.33 obs = P50 / −11%, P60 / +7% (n 15); 24–27 (3n) £197.60 est. = P80 / +5% (n 5), P71 / +10% (n 24) (own card not returned in that search).<br>**Adults 4:** 24–27 P25 / −12% kept, P25 / −25% wider; 25–28 £234.33 obs P50 / −11%, P30 / −22%.<br>**Blocked by min stay (est. cards):** 24–26 £236.60 (lead 0, 0.80) = wider P68 / +29% (P57 / +1% at adults 4); 25–27 £224.40 = P70 / +26% (P31 / −14% at adults 4); 26–28 £232.68 = P50 / +4%; 27–28 1 n £313.44 = P45 / −4%; 24–25 1 n £310 = P94 / +66%.<br>**EW13 3–4 Jan** £289 est. = P76 / +48% wider (n 21); obs at adults 4 £319 = P58 / +8%.<br>**EW13 Feb:** 8–11 £205.33 = P38 / −21% kept, P54 / +5% wider; 12–16 P20 / −27%, P48 / −3%; **half-term 15–18 P30 / −26%, P50 / −4%** (n 101).<br>**EW19 30 Dec £378 = P100 / +24% wider (n 4).** | 0 reviews (both) vs 4.81 (35.5) | next 7 EW13 **14%** / EW19 100% vs 57%; next 30 77% / 97% vs 39%; next 60 67% / 98% vs 29% | q 0.<br>**EW13 24–28 Dec call: `recommend(0.14, 0.57, P50–P60)` → fix-listing on 5 of 6 readings**; "lower" only on the card estimate vs kept n 5. **No further price cut. Hold Reyhan's −8%:** the comps did not ask for it (fix-listing on 23 Dec too), but undoing it on the day of arrival is not worth it.<br>The lever stays min stay: **24–26 Dec min 3 → 2** (the 2-night cards sit P50–P70 wider, P31–P57 at adults 4, so they are sellable) and **28 Dec min 2 → 1** (1-night 27 or 28 Dec ≈ P45). Tonight's 1-night release (P94) sells on cleaning, not price: optional. Open run 24–28 Dec 5 n £1,121 room. Not quantified. Reyhan re-saved min 3 on 24–26 Dec three times: **confirm intent** (a-eaglewharf-0212 / a-reyhan-2112).<br>**EW13 3 Jan:** hold +20% (1-night, cleaning-led).<br>**EW13 Feb: `recommend(0.67, 0.29)` → raise +10%. Reyhan's −3% is not supported.** Minimum: 8–22 Feb −3% → 0% (15 n **£3,267 → about £3,369, +£102**); upper +10%. a-reyhan-2112.<br>**EW19 30 Dec:** `recommend` +5% (P100, n 4). **Hold** (one-night orphan; the card is led by cleaning). |
| **P06 2BR** (numbers only) | 12 (0–9) | 24–26 Dec £352.50 obs = P100 / +15% kept (n 2), **P57 / +4% wider** (n 23); 25–27 £354 obs = P50 / +5% wider (n 14); 24–27 / 25–28 not bookable (27 Dec booked). **4–7 Jan £261 obs = P50 / +4% kept (n 4), P43 / −8% wider (n 61): bookable on Airbnb while Smoobu shows it closed.** | 4.36 (14) vs 4.675 (36); −22 (`quality_premium` −0.126) | next 7 57% vs 57%; next 30 90% vs 38% | Numbers only; no proposal (policy intentional block). Christmas −10% by Reyhan (24–25 Dec). The Airbnb vs Smoobu mismatch on 4–7 Jan goes to a-p06-reopen-0912 as a fact. |
| **P14 1BR** (numbers only) | 12 (2–7) | Every stay is below min stay (3 / 4); room £565/n | Not on Airbnb; kept median 4.825 (24) | 0% vs 48% / 29% / 23% | **£565 = +117% to +166% vs the kept median (£212–£260), +81% to +201% vs wider (£188–£312).** Numbers only (policy special setup). |
| P17 1BR | 7 (0–6) | n/a | kept median 4.69 (56) | n/a (second account) | Reference set only (kept medians £161–£222). |
| P08 2BR | not searched | – | – | handback | Moot (policy). |

**PriceLabs Nearby Listings cross-check:**
- **SEG** is read live today (`get_listing_neighborhood_market`, 144 3-bed listings used). The summary base-price band 3-BR P25 / P50 / P75 / P90 = £312 / £390 / £478 / £658. For NYE and Jan / Feb, see the SEG row above.
- **P11, P05, EW and P06** are **carried from 23 Dec** (`market.csv` 23 Dec, not re-read today: one call per message and four calls already made):
  - P11 2-BR £235 / £289 / £330; all open rooms (£142–£230) are under P25.
  - P05 4-BR £450 / £569 / £703.
  - EW 1-BR £141 / £173 / £209.
  - P06 2-BR £328 / £422 / £530.

## What changed since 23 Dec (comp-central)
- **Moved by edits** (17 saves, Reyhan, 23 Dec 10:39–21:04Z):
  - **SEG NYE cut instead of reverted:** £3,043 → £2,821 (−£222). Band P11–P33 → P14–P33; NL date level from above P75 → P50–P75.
  - **EW13 24–26 Dec −8% with min 3 kept**, 27–28 Dec −2% min 2. EW13 25–28 Dec kept P50 / −16% → P50 / −11%; wider P59 / +13% → P60 / +7%.
  - P06 24–25 Dec −10%.
- **Moved by the engine:**
  - P11 Christmas / NYE −5% to −10%, 7 Jan +6.6%, 22 Jan −11.8%.
  - P05 22 Jan +10.3%: this takes 21–24 / 22–25 Jan out of the 0% ask.
  - SEG Feb −2% to −5%.
  - EW13 1–6 Jan +4% to +8%.
- **Moved by our own KPI:** P11 next 30 30% → 27% (market 35%). `recommend` for 3–23 Jan turns raise → fix-listing.
- **Changed calls:**
  - **P11:** January −5% / −2% → 0% **withdrawn** (hold). Feb now 7–16 Feb −2% → +3%. Total +£204 → **+£101**.
  - **SEG NYE:** "revert to £3,159" → **revert to 0% DSO, £2,974 (+£153 vs today)**. The +10% / +20% on 31 Dec is dropped this close to arrival.
  - **P05:** Jan 0% now on 4–9 and 24–28 Jan, **+£351** (was +£490).
  - **SEG** 24 Jan–16 Feb +£619 (was +£637, engine cuts).
  - **EW13** Feb minimum 8–22 Feb **+£102** (was 8–19 Feb +£81).
  - **New:** half-term 15–18 Feb priced. SEG P0 kept / P38 wider, EW13 P30 / P50, P11 P25 / P44 (inside the Feb raises). P05 is not bookable (min 4).
- **Unchanged:**
  - EW13 Christmas: no cut, min 3 → 2;
  - EW13 3 Jan hold;
  - EW19 30 Dec hold;
  - P05 Valentine +10%;
  - P06 and P14 numbers only.
- **Comp set:** no replacement (80 of 80 pages HTTP 200). Six comps gained one review each.
- **Yesterday's comp-central asks** (source `get_user_logs`, 17 entries, none matching an ask):
  - EW13 min 3 → 2 on 24–26 Dec: **not applied, min 3 re-saved**.
  - EW13 28 Dec min 1: **not applied**.
  - EW13 Feb 0%: **not applied**.
  - P11 Jan / Feb: **not applied**.
  - P05 Jan 0% / Valentine: **not applied**.
  - SEG NYE revert: **not applied, cut further**.
  - SEG 24 Jan–16 Feb +5%: **not applied**.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-24 06:58:07–07:03:53Z.
- Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews) and sleeps come from each listing page (24 Dec 07:00:20–07:01:57Z). "n/a" = not returned in the search (booked or filtered).
- Every priced row is in `data/snapshots/2026-12-24/comps.csv` (tag `comp-central 2026-12-24`), with its URL, stay, adults and check time in `source`.
- EW4 = the same EW kept set at adults 4.
- Room totals: prices.csv 24 Dec. EW13 24 Dec (£200, min 3) comes from this run's `get_listing_prices` read, because prices.csv starts on 25 Dec. P06 / P11 / P14 / EW19 24 Dec have no price in prices.csv ("no price data").

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 24 Dec | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sat 2 Jan (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Sun 24 Jan–Wed 27 Jan (3n) | Sun 24 Jan–Thu 28 Jan (4n) | Fri 29 Jan–Tue 2 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (49) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £242 | £263 | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £292 | £296 | £355 | £269 | n/a | £306 | £338 | £345 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (317) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £326 | £378 | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.91 (35) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £303 | £303 | £344 | £281 | £270 | £300 | £336 | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (384) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.83 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £374 | £374 | £476 | £363 | £346 | £346 | £354 | n/a | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.71 (62) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | £350 | £350 | £350 | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £444 | £484 | £484 | £484 | £453 | £438 | n/a | £438 | £453 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (92) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £285 | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £444 (1) | £338 (4) | £338 (4) | £416 (4) | £363 (5) | £336 (6) | £326 (6) | £344 (6) | £367 (3) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | £568 (2) | – (0) | – (0) | – (0) | – (0) | – (0) | £633 (1) | – (0) | £370 (4) | £290 (12) | £296 (9) | £359 (8) | £272 (20) | £286 (19) | £312 (15) | £310 (18) | £287 (16) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £548 (9) | £1,002 (3) | £886 (5) | £677 (7) | £918 (5) | £886 (5) | £806 (6) | £1,002 (3) | £372 (15) | £300 (23) | £318 (20) | £375 (18) | £355 (37) | £343 (36) | £350 (33) | £338 (39) | £304 (39) | |
| **SEG: room total (status)** | | | | £1,066 (not open (Booked/Booked (Check-In))) | £1,207 (not bookable (min 4 on arrival)) | £2,311 (open) | £2,821 (open) | £1,703 (open) | £2,213 (open) | £1,614 (open) | £1,035 (open) | £699 (not open (Booked)) | £633 (not open (Booked)) | £638 (not open (Booked)) | £667 (not open (Booked)) | £717 (not bookable (min 4 on arrival)) | £966 (open) | £1,108 (open) | £1,160 (open) | £809 (open) | PriceLabs/Smoobu prices.csv 24 Dec |
| **SEG: comparable /n** | | | | – | – | £457 obs | £439 obs | £464 obs | £440 obs | £443 obs | £456 obs | – | – | – | – | – | £215 obs | £241 obs | £250 obs | £249 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 / -36% | P0 / -26% | P0 / -27% | P0 / -32% | |
| SEG: pct / vs wider | | | | – | – | – | – | – | – | P0 / -30% | – | – | – | – | – | – | P26 / -25% | P13 / -23% | P33 / -19% | P38 / -13% | |
| SEG: pct / vs 3-bed band | | | | – | – | P20 / -48% | P14 / -35% | P20 / -50% | P20 / -50% | P17 / -45% | P33 / -55% | – | – | – | – | – | P14 / -37% | P6 / -31% | P21 / -26% | P23 / -18% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 24 Dec | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Wed 30 Dec (1n) | Tue 29 Dec–Thu 31 Dec (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Mon 4 Jan–Tue 12 Jan (8n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Thu 28 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Tue 2 Feb–Sat 6 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | n/a | n/a | n/a | £377 | £331 | £327 | £365 | £388 | £450 | £450 | £450 | n/a | n/a | n/a | n/a | £410 | £390 | £427 | n/a | £438 | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | £367 | £321 | £317 | £355 | £378 | £439 | £391 | £391 | £351 | £391 | £351 | £351 | £351 | £331 | n/a | £516 | £521 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | £400 | n/a | n/a | £383 | £364 | £362 | £375 | £383 | £400 | £400 | £400 | £383 | £400 | £383 | £383 | £383 | n/a | £375 | n/a | £383 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.89 (37) | n/a | n/a | n/a | n/a | n/a | n/a | £455 | £455 | n/a | £529 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £680 | £714 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £468 | £488 | £490 | £486 | n/a | £469 | £421 | £422 | £414 | n/a | n/a | £465 | added 18 Nov |
| **Kept median (n)** | | | | £400 (1) | – (0) | – (0) | £377 (3) | £331 (3) | £327 (3) | £370 (4) | £386 (4) | £444 (4) | £450 (5) | £425 (4) | £383 (3) | £395 (2) | £383 (3) | £383 (3) | £396 (4) | £390 (3) | £401 (2) | £598 (2) | £465 (5) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | £400 (1) | – (0) | – (0) | £380 (6) | £348 (6) | £344 (6) | £375 (7) | £386 (8) | £402 (7) | £405 (8) | £395 (8) | £383 (7) | £395 (6) | £383 (7) | £367 (8) | £367 (10) | £331 (9) | £427 (3) | £430 (5) | £440 (9) | |
| **P05: room total (status)** | | | | £1,180 (not open (Booked)) | £2,116 (open) | £2,737 (not open (Booked (Check-In))) | £1,156 (open) | £2,738 (open) | £3,131 (open) | £1,582 (open) | £1,209 (open) | £793 (open) | £753 (not open (Booked)) | £761 (not open (Booked)) | £1,166 (open) | £771 (not bookable (min 3 on arrival)) | £1,109 (open) | £1,010 (open) | £1,022 (open) | £1,383 (open) | £1,570 (open) | £1,635 (open) | £1,179 (not bookable (min 4 on arrival)) | PriceLabs/Smoobu prices.csv 24 Dec |
| **P05: comparable /n** | | | | – | £1,814 obs | – | £360 obs | £327 obs | £324 obs | £352 obs | £373 obs | £401 obs | – | – | £397 obs | – | £398 obs | £368 obs | £372 obs | £360 obs | £402 obs | £417 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | – | – | P0 / -4% | P33 / -1% | P33 / -1% | P0 / -5% | P0 / -3% | P25 / -10% | – | – | P67 / +4% | – | P67 / +4% | P33 / -4% | P25 / -6% | P33 / -8% | P50 / +0% | P0 / -30% | – | |
| P05: pct / vs wider | | | | – | – | – | P17 / -5% | P33 / -6% | P33 / -6% | P14 / -6% | P25 / -3% | P43 / -0% | – | – | P57 / +4% | – | P57 / +4% | P50 / +0% | P50 / +1% | P56 / +9% | P33 / -6% | P20 / -3% | – | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 24 Dec | Thu 24 Dec–Sat 26 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Sun 3 Jan–Tue 5 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Wed 13 Jan–Sat 16 Jan (3n) | Thu 14 Jan–Sat 16 Jan (2n) | Fri 15 Jan–Mon 18 Jan (3n) | Mon 18 Jan–Wed 20 Jan (2n) | Mon 18 Jan–Thu 21 Jan (3n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Fri 29 Jan–Mon 1 Feb (3n) | Mon 1 Feb–Sun 7 Feb (6n) | Sun 7 Feb–Wed 10 Feb (3n) | Fri 12 Feb–Mon 15 Feb (3n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | n/a | n/a | n/a | £296 | n/a | £272 | £244 | £296 | n/a | £316 | £316 | £316 | n/a | £316 | £292 | £316 | n/a | £316 | £316 | £292 | £292 | n/a | £300 | £445 | £441 | £397 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (187) | n/a | n/a | n/a | £325 | £288 | £247 | n/a | £262 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £247 | £262 | n/a | £247 | £247 | £262 | £246 | £251 | £298 | £254 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | n/a | n/a | n/a | £262 | £237 | £237 | £210 | £262 | £244 | £282 | £282 | £282 | n/a | £282 | n/a | £294 | £274 | £306 | n/a | n/a | n/a | £281 | n/a | n/a | £406 | £362 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | n/a | n/a | n/a | £362 | £317 | n/a | £246 | £288 | £300 | £288 | £288 | n/a | £267 | £288 | £367 | n/a | n/a | £438 | £438 | £417 | £417 | £417 | £346 | £367 | £367 | £400 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | n/a | n/a | n/a | £252 | £221 | £208 | £180 | £232 | n/a | £250 | £250 | £250 | £225 | £250 | £254 | £292 | £268 | £292 | £423 | £381 | n/a | n/a | n/a | £410 | £406 | £362 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.73 (15) | n/a | n/a | n/a | n/a | n/a | n/a | £296 | £360 | £330 | £360 | £360 | £360 | n/a | £360 | £330 | n/a | n/a | £360 | £360 | £330 | n/a | £330 | £300 | £330 | £330 | £330 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | £198 | n/a | n/a | £262 | £242 | £242 | £198 | £262 | £242 | £262 | £262 | £262 | £242 | £262 | n/a | n/a | n/a | £262 | n/a | n/a | £242 | £242 | £321 | £342 | £342 | £342 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.4 (68) | £160 | n/a | n/a | £112 | £118 | £127 | n/a | £141 | n/a | n/a | £126 | £141 | n/a | £151 | £141 | £126 | £127 | £141 | n/a | n/a | n/a | £141 | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £160 | n/a | £163 | £160 | £160 | n/a | n/a | n/a | £160 | n/a | n/a | n/a | n/a | n/a | £151 | n/a | n/a | n/a | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £102 | n/a | n/a | n/a | n/a | n/a | n/a | £163 | n/a | n/a | n/a | n/a | £187 | £147 | £201 | £173 | n/a | n/a | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.59 (44) | n/a | n/a | n/a | £190 | n/a | n/a | n/a | n/a | £192 | £195 | £173 | £173 | £178 | n/a | £207 | £173 | £163 | £173 | n/a | n/a | £186 | £226 | £223 | £231 | £235 | £239 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | n/a | n/a | £270 | £270 | n/a | n/a | n/a | £270 | n/a | £270 | £270 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £179 (2) | – (0) | – (0) | £262 (8) | £240 (6) | £240 (6) | £227 (6) | £262 (11) | £244 (5) | £272 (8) | £266 (10) | £262 (9) | £234 (4) | £282 (7) | £254 (7) | £270 (7) | £247 (5) | £281 (10) | £360 (5) | £311 (6) | £244 (6) | £242 (9) | £300 (7) | £342 (7) | £354 (8) | £352 (8) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £235 (12) | £382 (3) | £440 (7) | £251 (38) | £244 (32) | £242 (35) | £233 (34) | £266 (34) | £269 (35) | £253 (41) | £245 (40) | £241 (34) | £242 (41) | £261 (34) | £267 (39) | £235 (39) | £247 (41) | £260 (37) | £292 (28) | £268 (42) | £235 (52) | £255 (42) | £246 (45) | £276 (44) | £329 (45) | £299 (48) | |
| **P11: room total (status)** | | | | no price data | £450 (not open (Booked (Check-In))) | £582 (not open (Booked)) | £301 (open) | £453 (open) | £453 (open) | £1,077 (open) | £315 (open) | £462 (open) | £286 (open) | £292 (open) | £302 (open) | £478 (open) | £326 (open) | £497 (open) | £297 (not bookable (min 3 on arrival)) | £460 (open) | £314 (not bookable (min 3 on arrival)) | £390 (not bookable (min 3 on arrival)) | £573 (open) | £522 (open) | £590 (open) | £1,092 (not open (Booked/Booked (Check-In))) | £558 (open) | £636 (open) | £586 (open) | PriceLabs/Smoobu prices.csv 24 Dec |
| **P11: comparable /n** | | | | – | – | – | £248 list | £223 list | £223 list | £198 list | £256 list | £227 list | £239 list | £242 list | £248 list | £233 list | £262 list | £240 list | – | £226 list | – | – | £269 list | £250 list | £276 list | – | £264 list | £293 list | £274 list | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | – | – | P25 / -6% | P33 / -7% | P33 / -7% | P33 / -13% | P36 / -3% | P20 / -7% | P25 / -12% | P30 / -9% | P33 / -6% | P50 / -0% | P29 / -7% | P43 / -5% | – | P40 / -8% | – | – | P33 / -13% | P67 / +2% | P67 / +14% | – | P29 / -23% | P12 / -17% | P25 / -22% | |
| P11: pct / vs wider | | | | – | – | – | P47 / -1% | P38 / -8% | P37 / -8% | P35 / -15% | P35 / -4% | P14 / -16% | P44 / -6% | P50 / -1% | P53 / +3% | P44 / -4% | P50 / +0% | P28 / -10% | – | P37 / -8% | – | – | P50 / +0% | P60 / +6% | P60 / +8% | – | P45 / -5% | P40 / -11% | P44 / -8% | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 24 Dec | Thu 24 Dec–Fri 25 Dec (1n) | Thu 24 Dec–Sat 26 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Thu 24 Dec–Mon 28 Dec (4n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 25 Dec–Mon 28 Dec (3n) | Sat 26 Dec–Mon 28 Dec (2n) | Sun 27 Dec–Mon 28 Dec (1n) | Tue 29 Dec–Thu 31 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Mon 8 Feb–Thu 11 Feb (3n) | Fri 12 Feb–Tue 16 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | £238 | £192 | £193 | £206 | £277 | £266 | £326 | n/a | £400 | n/a | n/a | n/a | n/a | n/a | £284 | £281 | £295 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £291 | £262 | £262 | £262 | £252 | £247 | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (28) | £209 | £184 | £175 | £170 | £190 | £179 | n/a | £222 | n/a | n/a | n/a | £122 | £124 | £138 | £130 | £135 | £130 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.78 (18) | n/a | £161 | £143 | n/a | £165 | n/a | n/a | n/a | n/a | n/a | n/a | £171 | £171 | £197 | £152 | n/a | £175 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £271 | £208 | £188 | £180 | £209 | £191 | £214 | £279 | n/a | n/a | £293 | n/a | £188 | n/a | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £280 | £280 | n/a | £270 | £265 | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £185 | £188 | n/a | £188 | £190 | £190 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.83 (12) | n/a | £350 | £330 | £320 | £350 | £330 | £350 | n/a | n/a | n/a | n/a | £292 | £292 | £292 | n/a | £273 | £283 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £271 | £296 | £299 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £324 | £324 | £324 | n/a | £337 | £350 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.63 (19) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £252 | £275 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £260 | £260 | £260 | £315 | £307 | £315 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £237 | £237 | £237 | £231 | n/a | £231 | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £750 | n/a | n/a | £176 | £176 | n/a | £176 | £206 | £176 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (4) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £238 (3) | £192 (5) | £188 (5) | £193 (4) | £209 (5) | £228 (4) | £326 (3) | £250 (2) | £400 (1) | – (0) | £292 (2) | £261 (8) | £260 (9) | £261 (6) | £261 (8) | £269 (10) | £279 (10) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £187 (17) | £184 (37) | £179 (24) | £199 (19) | £178 (23) | £191 (15) | £225 (18) | £326 (11) | £318 (11) | £306 (4) | £195 (21) | £181 (66) | £188 (68) | £188 (64) | £196 (97) | £203 (104) | £214 (101) | |
| Wider 1-bed only (n) | | | | £187 (13) | £152 (22) | £161 (19) | £178 (14) | £162 (18) | £184 (11) | £196 (12) | £208 (4) | £280 (6) | – (0) | £143 (13) | £136 (34) | £141 (36) | £148 (37) | £159 (55) | £166 (58) | £171 (46) | |
| **EW13: room total (status)** | | | | £200 (not bookable (min 3 on arrival)) | £404 (not bookable (min 3 on arrival)) | £615 (open) | £842 (open) | £415 (not bookable (min 3 on arrival)) | £642 (open) | £438 (not bookable (min 3 on arrival)) | £227 (not bookable (min 2 on arrival)) | £577 (not open (Booked/Booked (Check-In))) | £284 (not open (Booked)) | £193 (open) | £477 (not open (Booked)) | £482 (not open (Booked)) | £470 (not open (Booked)) | £646 (open) | £884 (open) | £649 (open) | PriceLabs/Smoobu prices.csv 24 Dec |
| **EW13: comparable /n** | | | | – | – | £198 est. | £206 obs | – | £204 obs | – | – | – | – | £289 est. | – | – | – | £205 obs | £197 obs | £206 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | – | – | P80 / +5% | P50 / +7% | – | P50 / -11% | – | – | – | – | P0 / -1% | – | – | – | P38 / -21% | P20 / -27% | P30 / -26% | |
| EW13: pct / vs wider | | | | – | – | P71 / +10%; 1-bed +23% | P53 / +4%; 1-bed +16% | – | P60 / +7%; 1-bed +11% | – | – | – | – | P76 / +48%; 1-bed +102% | – | – | – | P54 / +5%; 1-bed +29% | P48 / -3%; 1-bed +18% | P50 / -4%; 1-bed +20% | |
| **EW19: room total (status)** | | | | no price data | no price data | no price data | no price data | £527 (not open (Booked)) | £784 (not open (Booked)) | £525 (not open (Booked)) | £257 (not open (Booked)) | £674 (not open (Booked)) | £316 (open) | £215 (not open (Booked)) | £467 (not open (Booked)) | £472 (not open (Booked)) | £506 (not open (Booked)) | £799 (not open (Booked)) | £1,093 (not open (Booked)) | £801 (not open (Booked)) | PriceLabs/Smoobu prices.csv 24 Dec |
| **EW19: comparable /n** | | | | – | – | – | – | – | – | – | – | – | £378 obs | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | |
| EW19: pct / vs wider | | | | – | – | – | – | – | – | – | – | – | P100 / +24% | – | – | – | – | – | – | – | |

### EW4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 24 Dec | Thu 24 Dec–Fri 25 Dec (1n) | Thu 24 Dec–Sat 26 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 25 Dec–Mon 28 Dec (3n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | £268 | £222 | £223 | £307 | £296 | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | £341 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (28) | £209 | n/a | n/a | £190 | £179 | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.78 (18) | n/a | £161 | £143 | £165 | n/a | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £311 | £248 | £228 | £249 | £231 | n/a | £333 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.83 (12) | n/a | £350 | £330 | £350 | £330 | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.63 (19) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (4) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £268 (3) | £235 (4) | £226 (4) | £249 (5) | £264 (4) | – (0) | £337 (2) | |
| Wider: 1 bed, ≥10 reviews, ≤1.0 km (n) | | | | £226 (10) | £234 (21) | £263 (12) | £261 (13) | £302 (10) | £307 (4) | £295 (12) | |
| **EW13@4: room total (status)** | | | | £200 (not bookable (min 3 on arrival)) | £404 (not bookable (min 3 on arrival)) | £615 (open) | £415 (not bookable (min 3 on arrival)) | £642 (open) | £284 (not open (Booked)) | £193 (open) | PriceLabs/Smoobu prices.csv 24 Dec |
| **EW13@4: comparable /n** | | | | – | – | £198 est. | – | £234 obs | – | £319 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13@4: pct / vs kept | | | | – | – | P25 / -12% | – | P50 / -11% | – | P0 / -5% | |
| EW13@4: pct / vs wider | | | | – | – | P25 / -25%; 1-bed +5% | – | P30 / -22%; 1-bed +2% | – | P58 / +8%; 1-bed -4% | |
| **EW19@4: room total (status)** | | | | no price data | no price data | no price data | £527 (not open (Booked)) | £784 (not open (Booked)) | £316 (open) | £215 (not open (Booked)) | PriceLabs/Smoobu prices.csv 24 Dec |
| **EW19@4: comparable /n** | | | | – | – | – | – | – | £408 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19@4: pct / vs kept | | | | – | – | – | – | – | – | – | |
| EW19@4: pct / vs wider | | | | – | – | – | – | – | P100 / +33% | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 24 Dec | Thu 24 Dec–Fri 25 Dec (1n) | Thu 24 Dec–Sat 26 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 25 Dec–Mon 28 Dec (3n) | Tue 29 Dec–Thu 31 Dec (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Fri 8 Jan–Sun 10 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 2/5 | 4.67 (15) | n/a | n/a | n/a | n/a | n/a | n/a | £238 | £350 | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.73 (26) | n/a | £350 | n/a | n/a | n/a | n/a | n/a | £296 | Superhost |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.61 (41) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £336 | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | n/a | n/a | n/a | n/a | n/a | £266 | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £620 | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £513 | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | n/a | n/a | n/a | n/a | £456 | £481 | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.68 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £310 | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | n/a | £684 | n/a | £404 | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (60) | n/a | n/a | n/a | n/a | n/a | n/a | £214 | £230 | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| [1334694419968887033](https://www.airbnb.co.uk/rooms/1334694419968887033) | 0.49 | 2/5 | 4.68 (56) | n/a | £262 | n/a | n/a | n/a | n/a | n/a | n/a | Luxury 2-bed (title); ADDED 22 Dec replacing 854346637654279747 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £306 (2) | – (0) | – (0) | – (0) | £684 (1) | £252 (4) | £350 (9) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £418 (13) | £338 (23) | £514 (11) | £337 (14) | £527 (5) | £623 (6) | £283 (61) | £320 (52) | |
| **P06: room total (status)** | | | | no price data | no price data | no price data | £704 (open) | £1,145 (not open (Booked (Check-In))) | £976 (not open (Booked)) | £776 (not open (Open)) | £581 (not open (Open)) | PriceLabs/Smoobu prices.csv 24 Dec |
| **P06: comparable /n** | | | | – | £352 obs | – | £354 obs | – | – | £261 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | P100 / +15% | – | – | – | – | P50 / +4% | – | |
| P06: pct / vs wider | | | | – | P57 / +4% | – | P50 / +5% | – | – | P43 / -8% | – | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 24 Dec | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | n/a | n/a | n/a | £178 | £178 | £178 | £252 | £252 | £252 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a | n/a | n/a | n/a | £278 | n/a | £278 | £278 | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (21) | £304 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | n/a | n/a | £248 | £248 | n/a | £248 | £248 | £248 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | n/a | £302 | £248 | £248 | £248 | £248 | £248 | £248 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.72 (29) | n/a | n/a | n/a | n/a | n/a | n/a | £264 | n/a | £264 | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | n/a | £308 | £308 | n/a | £308 | £308 | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (23) | £216 | n/a | £206 | £203 | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 4.96 (25) | n/a | n/a | n/a | £225 | £200 | £212 | £200 | £200 | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.59 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £260 (2) | – (0) | £254 (2) | £236 (6) | £248 (6) | £212 (3) | £252 (7) | £250 (6) | £258 (6) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £260 (4) | £312 (1) | £292 (6) | £209 (14) | £200 (22) | £214 (16) | £208 (23) | £188 (21) | £248 (18) | |
| **P14: room total (status)** | | | | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | PriceLabs/Smoobu prices.csv 24 Dec |
| **P14: comparable /n** | | | | – | – | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 24 Dec | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.5 (22) | £204 | n/a | £186 | n/a | £156 | £156 | £176 | £176 | £176 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (56) | n/a | n/a | n/a | n/a | £182 | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | n/a | n/a | £232 | £194 | £194 | £194 | £194 | £194 | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.86 (95) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.69 (70) | n/a | n/a | n/a | n/a | £158 | £170 | £172 | £180 | £190 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.43 (175) | n/a | n/a | £262 | n/a | £82 | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.74 (34) | £188 | n/a | £212 | £192 | £165 | £177 | n/a | n/a | £192 | none listed |
| **Kept median (n)** | | | | £196 (2) | – (0) | £222 (4) | £193 (2) | £161 (6) | £174 (4) | £176 (3) | £180 (3) | £191 (4) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £196 (4) | £300 (1) | £234 (8) | £136 (9) | £142 (12) | £156 (11) | £150 (8) | £146 (12) | £180 (11) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (no bot-check bypass).
  - P11 is compared at list (Smoobu × 1.15 + £149 ÷ n), before derived plans and stacked promotions. The 1–7 Feb booking paid 0.649 × list.
  - SEG Booking.com is NOT CHECKED.
- **Smoobu GET: not in my tools.** EW13 23 Dec unsold, and SEG / P05 next_7 as a window roll, are inferences from PriceLabs next_7 arithmetic and prices.csv.
  - P06 4–7 Jan bookable on Airbnb vs `available=False` in prices.csv: the cause is NOT CHECKED.
- **Market:** only SEG was read live (`get_listing_neighborhood_market`). P11, P05, EW and P06 market figures are carried from the 23 Dec market.csv.
- **No `reason` call** on 22 Jan (mixed engine jumps on five listings), P11 Christmas, or EW13 28 Dec (+2% despite a −2% DSO).
  - SEG `user_price` vs `price` difference: NOT CHECKED.
- **Overrides:** read via `get_user_logs` (saves since 23 Dec) and the SEG reason breakdown only. DSOs set before 21 Dec on P05, P11 and EW13 February are carried from earlier sections.
- **Thin samples:**
  - SEG NYE: kept n 0, rated n 0–1, band n 3–7 (unrated survivors).
  - P05: kept n 2–5 (Valentine n 2).
  - EW13 Christmas: kept n 2–5.
  - EW19 30 Dec: wider n 4.
  - P06: kept n 0–9.
  - SEG half-term: kept n 3.
- **Survivor bias:** comps are whatever is still bookable on 24 Dec. This matters most for SEG NYE and EW13 24–28 Dec.
- **Estimates:**
  - All "no DSO" / +% figures and all £ impacts. These are list room, before channel layers and stay discounts.
  - The EW13 24–27 Dec card (own card not returned in that search) and the 1- / 2-night EW13 cards (0.80 / 0.72 × room + £150).
- **Not covered:**
  - P17: no PriceLabs/Smoobu listing in this account.
  - P11, P14 and P17 have no own Airbnb pin.
  - Whether Airbnb comp prices include VAT: NOT CHECKED.
  - PriceLabs Competitor Listings are not enabled, so RGI cannot be measured.
