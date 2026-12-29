# Competitor positioning: CENTRAL/NORTH (D = 2026-12-29, Tuesday)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: P06 intentional block (numbers only), P14 special setup (numbers only), P08 handback (not searched), Booking.com Visibility Booster, 15% / 20% stay discounts, stacked Booking.com promotions.
- **Comp set: no replacement today; ids unchanged from 28 Dec.** All 80 kept / peer / own pages returned HTTP 200 (29 Dec 07:10:18–07:11:43Z). Rating or review moves: EW 1177548305209865323 4.59 (73) → 4.57 (74); EW 1250512672064107419 4.92 (49 → 50); P14 1513597702759149270 5.0 (21 → 22); P17 1537937424523813717 4.69 (70) → 4.68 (71). **EW peer 1737611669891687343 now has 10 reviews** (5.0), so it now qualifies, but the EW kept set is already at the 12 maximum. It stays a peer: no kept comp went inactive. Kept-median ratings are unchanged. **Ours unchanged:** P05 4.74 (43), P06 4.36 (14); SEG, EW13 and EW19 still "New" (0 reviews).
- **Searches:** 133 public Airbnb map searches (airbnb.co.uk). Centres, radii, filters and adults are the same as 16–28 Dec. **0 errors, no bot challenge.** Checked **2026-12-29 06:58:36–07:08:53Z**.
- **Stays (same dates for comps and us):**
  - Defaults: Fri 1–Sun 3 Jan (next Fri–Sun); Tue 5–Thu 7 Jan (midweek); **Thu 28–Sat 30 Jan (D+30, new)**, with 26–28 and 27–29 Jan kept for the trend.
  - Key dates: **New Year 31 Dec–2 Jan (new)**; January weekends 8–11 / 22–25 Jan; Valentine 12–16 / 13–17 Feb; **half term 15–18 and 15–19 Feb (15–19 new)**.
  - **New today:** EW 19–22, 22–25 and 24–28 Feb (prices the 23–28 Feb −5% for the first time); P06 28–31 Jan.
  - **Dropped:** 29–31 Dec (all ours booked), EW13 28–29 Dec (the night has passed), P05 18–24 Apr (sold).
- **Price basis:** comps = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**.
  - Ours: "obs" = our own Airbnb card in the same search.
  - P11 is on Booking.com only, so "list" = Smoobu × 1.15 + £149, ÷ n. **Booking.com live: NOT CHECKED** (no bot-check bypass).
  - P14 = Smoobu room.
  - "Room" = the Smoobu stored rate from Smoobu GET `/api/rates`, 29 Dec ~06:56Z. It equals PriceLabs `prices.csv` (29 Dec) on every open night I checked.
- **Occupancy for `recommend`** comes from `listing_data` 29 Dec (ours / market; next 7 / 30 / 60):
  - P05 100/70, 53/36, 42/27
  - P11 71/63, 17/32, 18/26
  - SEG 71/61, 17/31, 8/23
  - EW13 86/64, 97/36, 68/27
  - EW19 86/64, 97/36, 88/27
  - P06 100/67, 50/37, 68/28
  - P14 0/61, 0/26, 0/22

  Horizon rule: stays starting within 5 days use next 7, otherwise next 30, and from 29 Jan next 60. **SEG and P11 stays from 2–3 Jan use next 30**, because their next 7 is the tail of a sold New Year stay, not January demand.
- **PriceLabs calls (read-only, one per message, 8 calls):**
  1. `get_user_logs` listing, 28–29 Dec, my 7 listings
  2. `get_listing_neighborhood_market` SEG
  3. `get_listing_neighborhood_market` EW13
  4. `get_listing_neighborhood_market` P05
  5. `get_listing_neighborhood_market` P11
  6. `get_listing_neighborhood_market` P06
  7. `get_listing_prices` P11 3–14 Jan `reason=true`
  8. `get_listing_prices` SEG 2–6 Jan `reason=true`

  No write, sync or nudge call.
- **Smoobu GET (read-only):** `/api/rates` 29 Dec–30 Apr and `/api/reservations` 20 Dec–30 Apr for SEG, EW13, EW19, P05, P06, P11 and P14. Only dates, channel, type, created / modified, amount and commission were read. No guest fields.
- **Rows written:** **4,192 rows** appended to `data/snapshots/2026-12-29/comps.csv` under `flock .comps.csv.lock`. The file went from 2,729 to 6,921 data rows, 11 fields each, 0 bad widths. Rows are tagged `comp-central 2026-12-29`, and each `source` holds the stay, adults, set, distance, cleaning flag and check time. No guest data.

## Overnight
- **`get_user_logs` (listing, 28 Dec 00:00Z to 29 Dec, my 7 listings): 0 entries.** Nobody saved anything on P05, P06, P11, P14, SEG, EW13 or EW19 since Reyhan's 27 Dec 19:59–20:03Z saves.
  - So **wave (b) on 28 Dec (P05 08:15:52, P06 08:15:57, SEG 08:16:15, EW13 08:16:21Z) had no save behind it on my listings**. It was the automatic job (SEG `last_refreshed_at` 28 Dec 08:16:14Z).
  - The same holds for P11 29 Dec 06:51Z (refresh 06:51:26Z) and EW19 29 Dec 06:23Z.
  - **P14 last push is still 28 Dec 06:59:09Z.** That is more than 24 h at the time of this run (t-pl-push-1811).
- **Smoobu reservations 28 → 29 Dec (my 7 listings): no new, changed or cancelled reservation.** The record-by-record diff (dates, channel, type, modified time, amount) is identical. This matches the brief.
- **Engine moves with no save (Smoobu 29 Dec vs 28 Dec 06:56Z):**
  - **SEG 2–25 Jan £6,205 → £6,027 (−£178); 2–30 Jan £7,524 → £7,337 (−£187).** 2–11 Jan fell £11–29 a night.
    - Reason (refresh 28 Dec 08:16:14Z): seasonality −26/−27%, demand +1% to +50% (2 Jan New Year's Day), **OBA −20%**, DSO −5%.
    - 2 Jan `last_price` £404 → £378. The OBA step is what moved it (−20% now; yesterday's level back-solves to about −14/−15%, **estimate**). This is consistent with PriceLabs counting the 3–24 Jan cancellation (next 30 = 17%).
  - **P11 3–14 Jan £1,782 → £1,699 (−£83):** 3–7 Jan £741 → £709, 8–9 Jan £322 → £304, 10–14 Jan £719 → £686.
    - Reason (refresh 29 Dec 06:51:26Z): seasonality −28/−30%, demand −11% to +4%, **OBA −20%**, DSO −10%. Before the OBA the price is £182–£213 a night.
    - Yesterday's OBA level was not read, so the step size is NOT CHECKED. P11 next 30 fell 23 → 17% by window roll (the booked 28 Dec night dropped out).
  - P05 −£1 to −£58 a night on most dates (12 Jan −£58 is a booked night).
  - Date-boundary jumps on every listing on 12 Jan, 27 Jan and 26 Feb: for example P05 27 Jan £325 → £358 and 26 Feb £469 → £418; P06 27 Jan £207 → £244; EW13 27 Jan £209 → £243. These look like the engine's lead-time buckets rolling one day (D+14 / D+29 / D+59). Cause NOT CHECKED.
  - P06 19 open nights £4,392 → £4,398. EW13 8–22 Feb £3,036 → £3,046.
- **listing_data moves (no bookings, so all window roll):**
  - SEG next 7 86 → 71% and next 30 20 → 17%: the 28 Dec booked night dropped out of the window.
  - EW13 next 7 71 → 86%: unsold 28 Dec out, booked 4 Jan in. Next 30 93 → 97%: unsold 28 Dec out.
  - P11 next 7 100 → 71%, P05 next 30 57 → 53% and P06 next 30 53 → 50%: booked nights out, open nights in.

## Summary

| Ref | Comps kept (n per stay) | Where we sit (key stays, same dates) | Rating ours vs kept median; review gap | Booked vs market | Supported positioning (`quality_premium`, `recommend`) |
|---|---|---|---|---|---|
| **SEG 3BR** (not mapped) | 11 (n 0–7) | **Nothing sold into 2–30 Jan** (29 of 29 nights open). **Own card (obs):** 2–5 Jan £274 = kept P50 / −6% (n 2), wider P20 / −23% (n 5); 3–7 Jan £229 = P0 / −10% (n 4), wider P30 / −10%; 3–10 P0 / −31%; 3–24 Jan £186 = P0 / −35%, wider P0 / −37%; 8–11 P0 / −41%; 11–14 P0 / −32%; 15–18 P0 / −22%, wider P20 / −22%; 24–27 P0 / −40%, wider P29 / −20%; 29 Jan–2 Feb P0 / −32%; 12–16 Feb P0 / −28%, wider P25 / −21%; half term 15–18 Feb P0 / −31%, wider P40 / −10%; 15–19 Feb P0 / −31%, wider P33 / −22%. Unrated 3-bed band P5–P36.<br>**NL 3-bed, 2–25 Jan (24 n, £6,027): all 24 nights between P25 and P50** (yesterday 22; 2 Jan is now under P50). P25 sum £5,481, P50 sum £7,286. Market 16–54% vs STLY 17–50%. | 0 reviews vs 4.84 (36); −36 | next 7 71% vs 61% (New Year tail); **next 30 17% vs 31% (−14)**; next 60 8% vs 23% (−15) | q 0. **`recommend(0.17, 0.31, P0–P50)` → fix-listing on every January and February stay, every set.** We sit at NL P25–P50 and Airbnb kept P0–P50 with 0 reviews: price is not the constraint. **The −5% (Reyhan 27 Dec) is still not supported.** The engine has since cut a further £187 through OBA −20%. **Call: confirm or revert the −5%.** Removing it fully would add +£386 list on 2–30 Jan (£7,337 / 0.95, exact arithmetic). Restoring the pre-save DSOs is about +£79 (yesterday's estimate; the pre-save rows are NOT CHECKED beyond 12 Jan −4%). **No further cut.** OBA is left as it is (t-pl-1819dec-0412). |
| **P05 4BR** | 6 (n 1–5) | **At the −15% / −10% DSOs (own card):** 4–7 Jan £301 = **P0 / −16%** kept (n 3), P14 / −22% wider; 4–10 P0 / −10%; 4–11 P0 / −14%; 7–11 P0 / −17%; 8–11 P0 / −15%; 10–12 P0 / −13%; 21–24 P33 / −2%; 22–25 P33 / −6%; **24–27 P0 / −14%** (wider P33 / −14%); 25–28 P0 / −12%; 25–29 P25 / −12%; 2–6 Feb P50 / −2% (n 2), wider P25 / −8%.<br>**Valentine 12–16 Feb £421 = P0 / −29% kept (n 2), P17 / −2% wider (n 6); 13–17 Feb £415 = P0 / −30%, P33 / −4%; half term 15–18 Feb £427 = P20 / −18% (n 5), P30 / −3% (n 10); 15–19 Feb £411 = P20 / −18%, P33 / −4%.**<br>NL 4-bed 4–28 Jan (16 open n): 5 under P25 (4–7 Jan and 28 Jan), 9 between P25 and P50, 2 between P50 and P75 (21 and 23 Jan). 13–16 Feb: 4 of 4 under P50; market 20–28% vs STLY 11–21%. | **4.74 (43)** vs 4.50 (17); +26 | next 7 100% vs 70%; **next 30 53% vs 36% (+17)**; next 60 42% vs 27% (+15) | `quality_premium` **+0.096**. **`recommend` → raise +19.6% on every January and February stay, capped at the +9.6% quality line.** Supported, all inside the line (card k = 0.765 on 3-night stays and 0.90 on 4-night stays, taken from today's own cards):<br>**4–7 Jan −15% → 0% (£1,229 → about £1,446, +£217); 8–9 Jan −10% → 0% (+£74).** The 4–7 card would be about £342 = −5% vs kept.<br>**24–28 Jan −15% → 0% (£1,733 → about £2,039, +£306).** The card would be about £377 = −2% vs kept.<br>**21–23 Jan −10% → −8% (+£27); 2–3 Feb −8% → 0% (£712 → about £774, +£62).**<br>Total about **+£686 list**.<br>**Valentine 13–16 Feb −1% → +10%** (£1,627 → about £1,808, **+£181**). The card would be about £456 = +6% vs wider, inside the line. |
| **P11 2BR** (Booking.com only) | 12 (n 2–9) | **List (Smoobu × 1.15 + cleaning):** **3–8 Jan (= 3–7 Jan DSO) £193 = P12 / −11% kept (n 8), P30 / −11% wider (n 23)**; 3–5 P29 / −10%; 3–6 P17 / −12%; 4–7 P33 / −12%; 4–11 P20 / −11%; 5–7 P25 / −9%; 6–8 P25 / −8%; 8–11 P33 / −8%; 10–12 P25 / −13%; **10–15 (= 10–14 Jan DSO) £188 = P29 / −14%, P26 / −16%**; 11–13 P25 / −12%; 12–14 P43 / −10%; 13–16 P38 / −9%; 15–18 P29 / −6%; 18–21 P17 / −19%; 22–25 P29 / −10%; 24–27 P22 / −19%; 29 Jan–1 Feb P67 / +20% (wider P65 / +5%); 7–10 Feb P14 / −28% (wider P49 / −0%); 12–15 Feb P0 / −24% (P36 / −11%); half term 15–18 Feb P29 / −20% (P49 / −4%); 15–19 Feb P25 / −23% (P42 / −9%).<br>**NL 2-bed (room): 3–14 Jan 12 of 12 nights under P25** (P25 sum £1,972; ours £1,699). Market 26–38% vs STLY 26–42%. | Booking.com only; kept median 4.66 (39.5) | next 7 71% vs 63% (window roll); **next 30 17% vs 32% (−15)**; next 60 18% vs 26% (−8) | q 0. **`recommend` → fix-listing on every stay to 19 Feb, both sets.** No cut is supported, so neither is Reyhan's 25 Dec −10%. The engine took another −£83 overnight through OBA −20%.<br>**Call: 3–7 Jan −10% → −5% (£709 → about £748, +£39); 10–14 Jan −10% → −5% (£686 → about £726, +£40); 8–9 Jan confirm or revert (−5% = +£17).** Values come from today's pre-DSO prices in the reason (£787 / £338 / £764 × 0.95). No sale in 4 days at −10%. Gate: t-p11-block2029-2311.<br>**February: hold** (next 60 −8 points; fix-listing). |
| **EW13 / EW19** (not mapped) | 12 + 3 peers (n 1–11) | **EW13 28 Dec: did not sell.** No Smoobu reservation; the night has passed at £229, min 2.<br>**EW13 3 Jan: still blocked in Smoobu** ("Blocked channel", created 27 Dec 10:15 Smoobu time). PriceLabs shows £266, min 1.<br>**EW13 Feb (own card):** 8–11 £195 = kept P30 / −28%, wider P50 / −2% (n 98), 1-bed P72 / +24% (n 57); 12–16 £186 = P9 / −30%, P41 / −12%, 1-bed +13%; **half term 15–18 £193 = P30 / −29%, P51 / +3%, 1-bed +23%; 15–19 £182 = P27 / −31%, P45 / −9%, 1-bed +10%**; 19–22 £198 = P10 / −28%, P41 / −6%, 1-bed +16%; **22–25 £194 = P29 / −28%, P50 / +0%, 1-bed +28%; 24–28 £209 = P20 / −22%, P40 / −7%, 1-bed +20%.**<br>NL 1-bed 8–28 Feb: 19 of 21 nights between P75 and P90, 2 between P50 and P75; market 15–28% vs STLY 28–38%.<br>**EW19 30 Dec (1 n, open): £394 obs = kept −10% (£437, n 1), wider P83 / +41% (£280, n 6), 1-bed £230 (n 3); adults 4: £424 = wider P75 / +15% (n 4).** EW19 22–25 / 24–28 Feb (open after the long stay): £228 / £245 = kept P29 / P20, wider P60 / +17% and P60 / +9%. | 0 reviews (both) vs 4.81 (35.5) | next 7 86% / 86% vs 64%; next 30 97% / 97% vs 36%; next 60 68% / 88% vs 27% | q 0.<br>**EW13 28 Dec: lapsed unsold** (a-reyhan-2112 / a-eaglewharf-0212 min-1 ask: moot now).<br>**EW13 3 Jan: moot while blocked.** Confirm the block is intended; no price ask.<br>**EW13 Feb: `recommend(0.68, 0.27)` → raise +10%** on the mixed set, but the 1-bed evidence (NL P75–P90, card +10% to +28% vs 1-bed median, market 10–20 points under STLY) does not carry +10%. **Supported: undo the −5% on 8–22 Feb (£3,046 → about £3,206, +£160).** **23–28 Feb (priced for the first time): hold the −5%.** 22–25 sits at wider P50 / +0% and 1-bed +20–28%, so there is no room to raise.<br>**EW19 30 Dec: hold** (1-night orphan, cleaning-led card, n 4–6). **EW19 22–28 Feb: hold** (wider P60, 1-bed +40–50%). |
| **P06 2BR** (numbers only) | 12 (n 5–9) | **19 open January nights (4–12 and 21–30 Jan): £4,398** (28 Dec £4,392; +£6, engine). Own card: 4–7 Jan £227 = **P40 / −8%** kept (n 5), P30 / −18% wider (n 57); 4–8 P25 / −24%; 8–12 P11 / −28%; 8–13 P14 / −31%; 9–13 P14 / −29%; 22–26 P12 / −13%; 21–31 P40 / −13%, P27 / −30%; 25–28 P14 / −11%, P45 / −5%; 26–29 P14 / −11%; 28–31 P25 / −7%, P39 / −17%. 21–24 Jan: own card not returned.<br>NL 2-bed: **12 of 19 open nights under P25** (4–12 and 28–30 Jan), 7 between P25 and P50; **10 Jan on the £200 minimum**. | 4.36 (14) vs 4.68 (36.5); −22.5 (`quality_premium` −0.128) | next 7 100% vs 67%; next 30 50% vs 37%; next 60 68% vs 28% | **Numbers only (policy intentional block; no proposal).** `recommend` reads raise +10% on every open January stay (kept P11–P40). a-p06-reopen-0912 unchanged. |
| **P14 1BR** (numbers only) | 12 (n 2–9) | Only bookable searched stay 11–15 Jan: room **£536**/n = **P100 / +142%** vs kept (£221, n 9), P97 / +217% wider (£169, n 36). Every other stay is below min stay (3 / 4). **Smoobu: 61 of 61 nights to 27 Feb open at £536**, min 3–5 (26 Feb min 5 → 4). | Not on Airbnb; kept median 4.825 (24.5) | 0% vs 61% / 26% / 22% | Numbers only (policy special setup). Unsold. Last push 28 Dec 06:59:09Z (more than 24 h). |
| P17 1BR | 7 (n 1–5) | n/a | kept median 4.68 (58) | n/a (second account) | Reference set only (kept medians £142–£236). |
| P08 2BR | not searched | – | – | handback | Moot (policy). |

## The calls asked for today

**1. EW13: did 28 Dec sell? The 3 Jan block. February −5%.**
- **28 Dec: no.** No reservation was created; the night has passed at £229, min 2. 29 Dec was a check-in, so with min 2 it could not sell. That part of a-reyhan-2112 / a-eaglewharf-0212 is now moot.
- **3 Jan:** still a Smoobu "Blocked channel" entry (created 27 Dec 10:15 Smoobu time). It is a 1-night gap between the 29 Dec–3 Jan and 4 Jan–8 Feb stays. PriceLabs £266, min 1. **Call: confirm the block's intent; no price ask.** Who made it: NOT CHECKED.
- **February:** the −5% (Reyhan 27 Dec 20:03:06Z, 8–28 Feb) is unchanged; no save since.
  - **8–22 Feb: undo to 0% (+£160).** Wider P41–P51, but kept P9–P30 and NL 1-bed P75–P90 with market under STLY. The comps neither ask for a cut nor carry +10%.
  - **23–28 Feb: hold the −5%** (new evidence today: wider P40–P50, 1-bed +20–28%).

**2. SEG 2–25 Jan: anything sold? The −5%.**
- **Nothing sold.** Smoobu has no SEG reservation created since 26 Dec 08:00, and all 29 nights 2–30 Jan are open.
- **Price moves:** −£178 on 2–25 Jan (£6,027) from the engine's OBA −20% on the 28 Dec 08:16Z run, no save. That comes on top of Reyhan's −5%.
- **Where we sit:** NL 3-bed P25–P50 on all 24 nights. Airbnb own cards kept P0–P50 (−6% to −41%), wider P0–P40.
- **`recommend` → fix-listing everywhere** (next 30 17% vs 31%).
- **Call: hold. No further cut. Confirm or revert the −5%** (full removal +£386 list; restoring the pre-save DSOs about +£79, estimate). Keep 2 Jan at min 3: it sells as 2–5 Jan, where the card is at kept P50.
- The case is visibility (0 reviews, ranking), not price (t-seg-cancel-2712). Re-read 30 Dec as planned.

**3. P06 open January nights (numbers only).**
- 19 open nights, £4,398 (+£6 from the engine; no save).
- 12 of 19 nights are under NL P25, and 10 Jan is at the £200 minimum.
- Airbnb kept P11–P40 (−7% to −31%), wider P24–P45.
- No proposal (policy). a-p06-reopen-0912 (confirm or revert Reyhan's −2%) is unchanged.

**4. P11 3–14 Jan.**
- No save, so the −10% DSOs are still live. The engine took **−£83** overnight with OBA −20%: 3–7 Jan £709, 8–9 Jan £304, 10–14 Jan £686.
- Comps:
  - Airbnb kept P12–P43 (−8% to −14%), wider P25–P41.
  - NL: 12 of 12 nights under P25 (we are £273 under the P25 sum).
  - Market is below STLY on 3–9 Jan.
- **Call: back to −5%: 3–7 Jan +£39, 10–14 Jan +£40 (list), 8–9 Jan confirm or revert (+£17).**
- Gate t-p11-block2029-2311 is still unrecorded.

**5. P05 January / Valentine after Reyhan's 27 Dec −15% saves.**
- **January:** no save since 27 Dec, so 4–7 and 24–28 Jan are still at −15% and 2–3 Feb at −8%.
  - We sit at **kept P0 on every 4–12 Jan stay (−10% to −17%)** and at kept P0–P33 on 21–29 Jan, with next 30 at 53% vs 36% (+17).
  - `recommend` reads raise, capped at the +9.6% quality line.
  - **Supported:** 4–9 Jan → 0% (+£291); 24–28 Jan → 0% (+£306); 21–23 Jan → −8% (+£27); 2–3 Feb → 0% (+£62). **About +£686 list.** At 0% every card stays under the kept median (−2% to −5%).
  - The OBA −15% underneath stays in t-pl-1819dec-0412.
- **Valentine:** 13–16 Feb −1%, £1,627.
  - Comps: kept P0 / −29% to −30% (n 2), wider P17–P33 / −2% to −4% (n 6). NL 4 of 4 nights under P50, with market 6–21 points over STLY.
  - **+10% still supported: £1,627 → about £1,808 (+£181).** t-p05-valentine-2211.
- Half term 15–19 Feb is at wider P33 / −4%. No separate ask; t-feb-compression-2312 (17–18 Feb +3%) still fits (card +3% stays inside the line).

**6. P14.** 61 of 61 nights open at £536, min 3–5, 0% booked against market 22–61%. On the one bookable searched stay it sits at kept P100 (+142%). Numbers only (policy). The last push (28 Dec 06:59:09Z) is more than 24 h old, so the push gap continues (t-pl-push-1811).

**PriceLabs Nearby Listings, read live today (base-price bands P25 / P50 / P75 / P90):**
- SEG 3-BR: £315 / £389 / £492 / £698 (144 listings)
- P06 2-BR: £327 / £418 / £527 / £670 (225)
- P05 4-BR: £447 / £562 / £690 / £964 (94)
- P11 2-BR: £224 / £288 / £330 / £359 (173)
- EW13 1-BR: £141 / £174 / £207 / £246 (190)

## What changed since 28 Dec (comp-central)
- **Calendar:** nothing sold, changed or cancelled on my 7 listings. EW13 28 Dec lapsed unsold. The EW13 3 Jan and P05 29 Dec Smoobu blocks are still in place.
- **Edits:** **0 PriceLabs saves** (get_user_logs). None of yesterday's asks was applied, and none of Reyhan's 27 Dec saves was reverted.
- **Moved by the engine (no save):**
  - SEG 2–25 Jan −£178 (OBA −20%)
  - P11 3–14 Jan −£83 (OBA −20%)
  - P05 −£1 to −£5 a night on most open nights
  - date-bucket jumps on 12 / 27 Jan and 26 Feb
- **Changed calls:**
  - **P05 January:** +£682 → **+£686** (re-priced).
  - **P05 Valentine:** +£182 → **+£181**.
  - **P11 Jan:** +£41 / +£40 / +£18 → **+£39 / +£40 / +£17** (now from the reason's pre-DSO prices).
  - **SEG:** revert value now shown two ways (full −5% removal +£386; pre-save DSOs about +£79).
  - **EW13 28 Dec min 1: moot (night passed, unsold).**
  - **New: EW13 23–28 Feb hold the −5%** (first comp evidence).
  - **New: EW19 22–28 Feb hold.**
  - **Unchanged:** EW13 8–22 Feb +£160; EW13 3 Jan confirm the block; EW19 30 Dec hold; P11 Feb hold; P06 / P14 numbers only.
- **Comp set:** 0 replaced. EW peer 1737611669891687343 reached 10 reviews but the kept set is full, so it stays a peer. 4 small rating / review moves.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-29 06:58:36–07:08:53Z.
- Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews) and sleeps come from each listing page (29 Dec 07:10–07:11Z). "n/a" = not returned in the search (booked or filtered).
- Every priced row is in `data/snapshots/2026-12-29/comps.csv` (tag `comp-central 2026-12-29`), with URL, stay, adults and check time in `source`.
- EW4 = the EW kept set at adults 4.
- Room totals come from Smoobu GET `/api/rates` 29 Dec.

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 29 Dec | Thu 31 Dec–Sat 2 Jan (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Sat 2 Jan–Mon 4 Jan (2n) | Sat 2 Jan–Tue 5 Jan (3n) | Sun 3 Jan–Thu 7 Jan (4n) | Sun 3 Jan–Sun 10 Jan (7n) | Sun 3 Jan–Sun 24 Jan (21n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Mon 11 Jan–Thu 14 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Sun 24 Jan–Wed 27 Jan (3n) | Sun 24 Jan–Thu 28 Jan (4n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Thu 28 Jan–Sat 30 Jan (2n) | Fri 29 Jan–Tue 2 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Mon 15 Feb–Fri 19 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (50) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | n/a | n/a | n/a | £230 | n/a | n/a | £277 | n/a | n/a | £241 | £284 | n/a | £355 | £269 | £257 | £304 | £313 | £344 | £306 | £338 | £345 | £332 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (317) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £326 | n/a | n/a | n/a | £378 | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.92 (36) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £299 | £303 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (384) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.83 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | £374 | £368 | £332 | £311 | £299 | £286 | £362 | £397 | £355 | n/a | £355 | £374 | £397 | £363 | £386 | £476 | £476 | n/a | £346 | £346 | n/a | n/a | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.71 (62) | n/a | n/a | £490 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | £400 | £400 | £367 | £350 | £400 | £400 | £400 | £350 | £350 | £367 | £350 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £444 | £413 | £413 | £413 | £484 | £484 | £453 | n/a | £484 | £484 | £484 | £438 | £438 | £453 | £438 | by Paddington station (title) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | n/a | n/a | n/a | £266 | n/a | n/a | £279 | n/a | n/a | n/a | £263 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £278 | n/a | £280 | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| [1154509025835388096](https://www.airbnb.co.uk/rooms/1154509025835388096) | 0.94 | 3/7 | 4.77 (157) | n/a | n/a | £262 | £252 | £244 | n/a | n/a | £262 | n/a | n/a | n/a | £252 | £262 | £262 | £252 | £244 | £262 | £262 | n/a | n/a | £296 | £304 | n/a | 157 reviews, Marylebone (title); ADDED 27 Dec replacing 40810873 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £374 (1) | £368 (3) | £292 (2) | £255 (4) | £299 (1) | £286 (1) | £278 (4) | £420 (2) | £384 (2) | £327 (2) | £299 (7) | £374 (5) | £397 (5) | £363 (5) | £326 (5) | £400 (5) | £400 (5) | £400 (3) | £350 (5) | £342 (6) | £356 (4) | £341 (4) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | – (0) | £374 (1) | £368 (3) | £355 (5) | £255 (10) | £370 (4) | £297 (4) | £270 (8) | £341 (4) | £413 (9) | £148 (15) | £299 (15) | £211 (15) | £355 (9) | £273 (21) | £269 (19) | £275 (10) | £288 (11) | £334 (8) | £346 (15) | £310 (16) | £275 (15) | £300 (9) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £1,176 (2) | £374 (3) | £370 (8) | £460 (14) | £341 (25) | £447 (24) | £351 (22) | £278 (18) | £336 (14) | £413 (27) | £317 (33) | £355 (33) | £290 (26) | £368 (18) | £359 (36) | £330 (36) | £300 (19) | £313 (21) | £372 (19) | £368 (37) | £342 (38) | £306 (38) | £338 (32) | |
| **SEG: room total (status)** | | | | £839 (not open (Booked)) | £770 (not open (Booked)) | £648 (not bookable (min 3 on arrival)) | £912 (open) | £1,042 (open) | £1,783 (open) | £5,202 (open) | £508 (not bookable (min 3 on arrival)) | £496 (not bookable (min 3 on arrival)) | £722 (open) | £691 (open) | £746 (open) | £464 (not bookable (min 3 on arrival)) | £549 (not bookable (min 3 on arrival)) | £680 (open) | £911 (open) | £464 (not bookable (min 3 on arrival)) | £490 (not bookable (min 3 on arrival)) | £550 (not bookable (min 3 on arrival)) | £1,099 (open) | £1,133 (open) | £797 (open) | £1,079 (open) | Smoobu GET /api/rates 29 Dec (live stored rate) |
| **SEG: comparable /n** | | | | – | – | – | £274 obs | £229 obs | £207 obs | £186 obs | – | – | £228 obs | £221 obs | £234 obs | – | – | £218 obs | £205 obs | – | – | – | £239 obs | £245 obs | £246 obs | £236 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | P50 / -6% | P0 / -10% | P0 / -31% | P0 / -35% | – | – | P0 / -41% | P0 / -32% | P0 / -22% | – | – | P0 / -40% | P0 / -37% | – | – | – | P0 / -32% | P0 / -28% | P0 / -31% | P0 / -31% | |
| SEG: pct / vs wider | | | | – | – | – | P20 / -23% | P30 / -10% | P0 / -44% | P0 / -37% | – | – | P11 / -45% | P60 / +49% | P20 / -22% | – | – | P29 / -20% | P32 / -24% | – | – | – | P13 / -31% | P25 / -21% | P40 / -10% | P33 / -22% | |
| SEG: pct / vs 3-bed band | | | | – | – | – | P14 / -40% | P20 / -33% | P8 / -54% | P5 / -47% | – | – | P11 / -45% | P36 / -30% | P18 / -34% | – | – | P17 / -39% | P17 / -38% | – | – | – | P5 / -35% | P13 / -28% | P21 / -20% | P16 / -30% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 29 Dec | Thu 31 Dec–Sat 2 Jan (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Sun 10 Jan (6n) | Mon 4 Jan–Mon 11 Jan (7n) | Tue 5 Jan–Thu 7 Jan (2n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Thu 28 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Thu 28 Jan–Sat 30 Jan (2n) | Tue 2 Feb–Sat 6 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Sat 13 Feb–Wed 17 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Mon 15 Feb–Fri 19 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | n/a | n/a | £349 | £314 | £311 | £390 | £343 | £368 | £417 | £450 | n/a | n/a | n/a | n/a | £410 | £390 | £450 | £450 | n/a | £427 | n/a | n/a | £438 | £418 | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | £400 | £360 | £320 | £314 | £400 | £340 | £360 | £400 | £391 | £351 | £391 | £351 | £351 | £351 | £331 | £391 | £391 | £420 | n/a | £516 | £509 | £521 | £501 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (15) | n/a | n/a | £383 | £366 | £364 | £400 | £375 | £383 | £400 | £400 | £383 | £400 | £383 | £383 | £383 | £375 | £400 | £400 | n/a | £375 | n/a | n/a | £383 | £375 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.84 (38) | n/a | n/a | n/a | n/a | n/a | n/a | £404 | £404 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £664 | £673 | £698 | £705 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £539 | £576 | £586 | £626 | £570 | £514 | £517 | £511 | £554 | n/a | n/a | n/a | n/a | n/a | £554 | £543 | added 18 Nov |
| **Kept median (n)** | | | | – (0) | £400 (1) | £360 (3) | £320 (3) | £314 (3) | £400 (3) | £359 (4) | £376 (4) | £408 (4) | £425 (4) | £383 (3) | £400 (3) | £383 (3) | £383 (3) | £396 (4) | £382 (4) | £425 (4) | £400 (3) | £420 (1) | £401 (2) | £590 (2) | £591 (2) | £521 (5) | £501 (5) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | – (0) | £415 (2) | £383 (7) | £366 (7) | £364 (7) | £400 (7) | £385 (8) | £383 (9) | £401 (8) | £400 (9) | £396 (8) | £405 (8) | £396 (8) | £383 (9) | £383 (11) | £375 (11) | £400 (9) | £395 (8) | £415 (5) | £428 (4) | £430 (6) | £430 (6) | £439 (10) | £430 (9) | |
| **P05: room total (status)** | | | | £974 (not open (Booked)) | £910 (not open (Booked)) | £924 (open) | £1,892 (open) | £2,231 (open) | £608 (not bookable (min 3 on arrival)) | £1,307 (open) | £1,002 (open) | £670 (open) | £753 (not open (Booked)) | £1,211 (open) | £811 (not bookable (min 3 on arrival)) | £1,160 (open) | £1,039 (open) | £1,048 (open) | £1,384 (open) | £707 (not bookable (min 3 on arrival)) | £694 (not bookable (min 3 on arrival)) | £704 (not open (Booked (Check-In))) | £1,525 (open) | £1,653 (open) | £1,627 (open) | £1,205 (open) | £1,608 (open) | Smoobu GET /api/rates 29 Dec (live stored rate) |
| **P05: comparable /n** | | | | – | – | £301 obs | £288 obs | £272 obs | – | £299 obs | £321 obs | £354 obs | – | £374 obs | – | £361 obs | £330 obs | £349 obs | £337 obs | – | – | – | £392 obs | £421 obs | £415 obs | £427 obs | £411 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | – | P0 / -16% | P0 / -10% | P0 / -14% | – | P0 / -17% | P0 / -15% | P0 / -13% | – | P33 / -2% | – | P33 / -6% | P0 / -14% | P0 / -12% | P25 / -12% | – | – | – | P50 / -2% | P0 / -29% | P0 / -30% | P20 / -18% | P20 / -18% | |
| P05: pct / vs wider | | | | – | – | P14 / -22% | P14 / -21% | P14 / -25% | – | P12 / -22% | P22 / -16% | P25 / -12% | – | P38 / -6% | – | P38 / -9% | P33 / -14% | P36 / -9% | P45 / -10% | – | – | – | P25 / -8% | P17 / -2% | P33 / -4% | P30 / -3% | P33 / -4% | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 29 Dec | Thu 31 Dec–Sat 2 Jan (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Tue 5 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Sun 3 Jan–Fri 8 Jan (5n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Tue 5 Jan–Thu 7 Jan (2n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Sun 10 Jan–Fri 15 Jan (5n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Wed 13 Jan–Sat 16 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Mon 18 Jan–Thu 21 Jan (3n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Thu 28 Jan–Sat 30 Jan (2n) | Fri 29 Jan–Mon 1 Feb (3n) | Sun 7 Feb–Wed 10 Feb (3n) | Fri 12 Feb–Mon 15 Feb (3n) | Mon 15 Feb–Thu 18 Feb (3n) | Mon 15 Feb–Fri 19 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | n/a | n/a | £260 | n/a | £217 | n/a | £219 | £260 | £260 | £278 | n/a | £296 | £252 | £296 | n/a | £279 | £292 | £292 | £316 | £316 | £292 | £292 | £316 | n/a | n/a | n/a | £445 | £441 | £397 | £390 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (188) | n/a | £325 | £295 | £273 | £256 | n/a | n/a | £278 | £278 | £278 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £282 | £282 | £267 | £267 | £282 | £282 | £288 | £282 | £267 | £322 | £267 | £259 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | n/a | n/a | n/a | n/a | £218 | £237 | £210 | £262 | £262 | £262 | £237 | £262 | £218 | £262 | £262 | £244 | n/a | n/a | n/a | £306 | £281 | £281 | £306 | n/a | £306 | n/a | £410 | £406 | £362 | £354 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | £438 | £388 | n/a | £367 | £310 | £333 | £274 | £338 | £288 | £338 | £300 | £288 | n/a | £288 | n/a | £267 | £367 | £417 | £438 | £438 | £417 | £417 | £438 | £438 | £438 | £417 | £367 | £367 | n/a | £394 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | n/a | £257 | £252 | £221 | £196 | £208 | £180 | £232 | £232 | £232 | £208 | £232 | £188 | £232 | £232 | £214 | £254 | £268 | £292 | £423 | n/a | £336 | £360 | £374 | £401 | n/a | £410 | £406 | £362 | £354 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.75 (16) | n/a | £318 | £270 | £240 | £216 | £240 | £206 | £270 | £270 | n/a | £240 | £270 | £252 | £270 | £315 | £330 | £330 | £330 | £360 | £360 | £330 | £330 | £360 | £360 | £360 | n/a | n/a | £330 | £330 | £315 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | n/a | n/a | £262 | £242 | £225 | £242 | n/a | £262 | £262 | £262 | £242 | £262 | £225 | £262 | £262 | £242 | £242 | £242 | £262 | £262 | £242 | £242 | £262 | £262 | £262 | £242 | £342 | n/a | £342 | £331 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.4 (68) | n/a | n/a | £112 | £118 | £122 | £127 | n/a | £141 | n/a | n/a | n/a | n/a | n/a | £126 | n/a | £144 | n/a | n/a | £141 | n/a | n/a | n/a | £141 | £141 | £151 | £141 | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £150 | n/a | n/a | £150 | £123 | n/a | £150 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £160 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £170 | n/a | n/a | n/a | £174 | £123 | £142 | £152 | £182 | £198 | n/a | n/a | n/a | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.6 (45) | £349 | £327 | £184 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £181 | £173 | £148 | £162 | £162 | £167 | £192 | £152 | £162 | n/a | n/a | £174 | £181 | £181 | n/a | £223 | £229 | n/a | £238 | £236 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | n/a | n/a | n/a | n/a | £270 | n/a | n/a | £270 | £270 | £270 | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £393 (2) | £325 (5) | £260 (7) | £241 (6) | £218 (8) | £239 (6) | £210 (5) | £262 (8) | £262 (8) | £270 (6) | £239 (6) | £262 (8) | £218 (7) | £262 (8) | £262 (7) | £243 (8) | £254 (7) | £280 (6) | £288 (8) | £311 (8) | £281 (7) | £281 (9) | £276 (12) | £270 (9) | £288 (9) | £232 (6) | £367 (7) | £386 (6) | £342 (7) | £343 (8) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £429 (4) | £333 (10) | £226 (29) | £226 (24) | £217 (23) | £239 (24) | £220 (26) | £260 (30) | £262 (28) | £280 (24) | £253 (34) | £250 (39) | £223 (39) | £242 (39) | £256 (34) | £260 (36) | £267 (38) | £235 (40) | £261 (36) | £296 (31) | £267 (45) | £240 (50) | £261 (44) | £246 (38) | £278 (35) | £265 (37) | £267 (47) | £329 (39) | £284 (43) | £288 (38) | |
| **P11: room total (status)** | | | | £617 (not open (Booked)) | £544 (not open (Booked)) | £276 (open) | £421 (open) | £709 (open) | £420 (open) | £1,009 (open) | £284 (open) | £288 (open) | £304 (not bookable (min 3 on arrival)) | £440 (open) | £267 (open) | £686 (open) | £270 (open) | £278 (open) | £450 (open) | £490 (open) | £461 (open) | £317 (not bookable (min 3 on arrival)) | £371 (not bookable (min 3 on arrival)) | £531 (open) | £464 (open) | £312 (not bookable (min 3 on arrival)) | £321 (not bookable (min 3 on arrival)) | £372 (not bookable (min 3 on arrival)) | £599 (open) | £564 (open) | £634 (open) | £581 (open) | £786 (open) | Smoobu GET /api/rates 29 Dec (live stored rate) |
| **P11: comparable /n** | | | | – | – | £233 list | £211 list | £193 list | £211 list | £187 list | £238 list | £240 list | – | £218 list | £228 list | £188 list | £230 list | £234 list | £222 list | £238 list | £226 list | – | – | £253 list | £228 list | – | – | – | £279 list | £266 list | £293 list | £272 list | £263 list | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | – | P29 / -10% | P17 / -12% | P12 / -11% | P33 / -12% | P20 / -11% | P25 / -9% | P25 / -8% | – | P33 / -8% | P25 / -13% | P29 / -14% | P25 / -12% | P43 / -10% | P38 / -9% | P29 / -6% | P17 / -19% | – | – | P29 / -10% | P22 / -19% | – | – | – | P67 / +20% | P14 / -28% | P0 / -24% | P29 / -20% | P25 / -23% | |
| P11: pct / vs wider | | | | – | – | P55 / +3% | P46 / -6% | P30 / -11% | P33 / -12% | P27 / -15% | P37 / -9% | P29 / -8% | – | P26 / -14% | P38 / -9% | P26 / -16% | P41 / -5% | P41 / -9% | P25 / -14% | P26 / -11% | P38 / -4% | – | – | P31 / -5% | P36 / -5% | – | – | – | P65 / +5% | P49 / -0% | P36 / -11% | P49 / -4% | P42 / -9% | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 29 Dec | Wed 30 Dec–Thu 31 Dec (1n) | Thu 31 Dec–Sat 2 Jan (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Mon 4 Jan (1n) | Tue 5 Jan–Thu 7 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Thu 28 Jan–Sat 30 Jan (2n) | Mon 8 Feb–Thu 11 Feb (3n) | Fri 12 Feb–Tue 16 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Mon 15 Feb–Fri 19 Feb (4n) | Fri 19 Feb–Mon 22 Feb (3n) | Mon 22 Feb–Thu 25 Feb (3n) | Wed 24 Feb–Sun 28 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (50) | £437 | £478 | n/a | n/a | £306 | n/a | n/a | n/a | n/a | n/a | £281 | £274 | £290 | £270 | £289 | n/a | £269 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | £291 | n/a | £262 | £262 | £262 | £262 | £262 | £252 | £247 | £252 | £247 | £252 | £252 | £247 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (29) | n/a | n/a | n/a | n/a | £110 | £124 | n/a | n/a | £128 | £180 | £130 | £135 | £130 | £128 | £145 | £132 | £139 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.78 (18) | n/a | n/a | n/a | n/a | n/a | £162 | £176 | £180 | £181 | £205 | £152 | £194 | £175 | £171 | £213 | £175 | £208 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (71) | n/a | n/a | n/a | £293 | £206 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.57 (74) | n/a | £355 | £280 | n/a | £280 | £280 | £280 | £280 | £280 | £280 | £270 | £265 | £270 | £265 | £270 | £270 | £265 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | n/a | £178 | £176 | £188 | £180 | £178 | n/a | £188 | £190 | £188 | £181 | £202 | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.83 (12) | n/a | n/a | £292 | n/a | £292 | £292 | £292 | £292 | £292 | £292 | £283 | £273 | £283 | £273 | £283 | £283 | £273 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | n/a | n/a | n/a | £324 | £264 | £264 | n/a | n/a | £288 | £291 | £285 | £327 | £288 | £332 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | £274 | £304 | £304 | n/a | n/a | £324 | £330 | £317 | £330 | £317 | £330 | £350 | £337 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.63 (19) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £275 | £252 | £275 | £252 | n/a | n/a | £268 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | £260 | £260 | £260 | £260 | £260 | £260 | £315 | £307 | n/a | £307 | £315 | n/a | £307 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (10) | n/a | n/a | n/a | n/a | £199 | £237 | £237 | £237 | £237 | £237 | £231 | n/a | £231 | £228 | £231 | £231 | £228 | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | £1,000 | £1,000 | n/a | n/a | n/a | £176 | n/a | n/a | n/a | n/a | £176 | £206 | £176 | £176 | n/a | n/a | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (5) | n/a | n/a | n/a | n/a | £200 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £189 | n/a | n/a | £196 | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £437 (1) | £416 (2) | £286 (2) | £292 (2) | £268 (8) | £261 (8) | £271 (8) | £262 (7) | £261 (8) | £262 (7) | £272 (10) | £265 (11) | £272 (10) | £265 (11) | £276 (10) | £270 (7) | £268 (10) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £280 (6) | £288 (10) | £223 (14) | £207 (17) | £207 (67) | £203 (72) | £196 (51) | £204 (73) | £207 (74) | £224 (67) | £199 (98) | £210 (96) | £188 (101) | £199 (106) | £211 (102) | £194 (103) | £224 (94) | |
| Wider 1-bed only (n) | | | | £230 (3) | £208 (6) | £186 (8) | £143 (11) | £138 (35) | £145 (37) | £156 (29) | £145 (39) | £145 (40) | £149 (32) | £158 (57) | £165 (54) | £157 (52) | £166 (61) | £170 (57) | £152 (56) | £174 (50) | |
| **EW13: room total (status)** | | | | £341 (not open (Booked)) | £662 (not open (Booked)) | £604 (not open (Booked)) | £266 (not open (Blocked)) | £412 (not open (Booked)) | £482 (not open (Booked)) | £490 (not open (Booked)) | £483 (not open (Booked)) | £445 (not open (Booked)) | £414 (not open (Booked)) | £604 (open) | £825 (open) | £597 (open) | £801 (open) | £617 (open) | £601 (open) | £856 (open) | Smoobu GET /api/rates 29 Dec (live stored rate) |
| **EW13: comparable /n** | | | | – | – | – | – | – | – | – | – | – | – | £195 obs | £186 obs | £193 obs | £182 obs | £198 obs | £194 obs | £209 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | P30 / -28% | P9 / -30% | P30 / -29% | P27 / -31% | P10 / -28% | P29 / -28% | P20 / -22% | |
| EW13: pct / vs wider | | | | – | – | – | – | – | – | – | – | – | – | P50 / -2%; 1-bed +24% | P41 / -12%; 1-bed +13% | P51 / +3%; 1-bed +23% | P45 / -9%; 1-bed +10% | P41 / -6%; 1-bed +16% | P50 / +0%; 1-bed +28% | P40 / -7%; 1-bed +20% | |
| **EW19: room total (status)** | | | | £338 (open) | £730 (not open (Booked/Booked (Check-In))) | £602 (not open (Booked)) | £211 (not open (Booked)) | £407 (not open (Booked)) | £472 (not open (Booked)) | £483 (not open (Booked)) | £474 (not open (Booked)) | £468 (not open (Booked)) | £470 (not open (Booked)) | £736 (not open (Booked)) | £1,009 (not open (Booked)) | £726 (not open (Booked)) | £973 (not open (Booked)) | £757 (not open (Booked)) | £740 (open) | £1,036 (open) | Smoobu GET /api/rates 29 Dec (live stored rate) |
| **EW19: comparable /n** | | | | £394 obs | – | – | – | – | – | – | – | – | – | – | – | – | – | – | £228 obs | £245 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | P0 / -10% | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P29 / -16% | P20 / -9% | |
| EW19: pct / vs wider | | | | P83 / +41%; 1-bed +71% | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P60 / +17%; 1-bed +50% | P60 / +9%; 1-bed +40% | |

### EW4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 29 Dec | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Differentiators |
|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (50) | £471 | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | £341 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (29) | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.78 (18) | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (71) | n/a | £333 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.57 (74) | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.83 (12) | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.63 (19) | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (10) | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | £1,000 | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (5) | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £471 (1) | £337 (2) | |
| Wider: 1 bed, ≥10 reviews, ≤1.0 km (n) | | | | £368 (4) | £290 (11) | |
| **EW13@4: room total (status)** | | | | £341 (not open (Booked)) | £266 (not open (Blocked)) | Smoobu GET /api/rates 29 Dec (live stored rate) |
| **EW13@4: comparable /n** | | | | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13@4: pct / vs kept | | | | – | – | |
| EW13@4: pct / vs wider | | | | – | – | |
| **EW19@4: room total (status)** | | | | £338 (open) | £211 (not open (Booked)) | Smoobu GET /api/rates 29 Dec (live stored rate) |
| **EW19@4: comparable /n** | | | | £424 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19@4: pct / vs kept | | | | P0 / -10% | – | |
| EW19@4: pct / vs wider | | | | P75 / +15%; 1-bed -10% | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 29 Dec | Thu 31 Dec–Sat 2 Jan (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Fri 8 Jan (4n) | Fri 8 Jan–Tue 12 Jan (4n) | Fri 8 Jan–Wed 13 Jan (5n) | Sat 9 Jan–Wed 13 Jan (4n) | Thu 21 Jan–Sun 24 Jan (3n) | Thu 21 Jan–Sun 31 Jan (10n) | Fri 22 Jan–Tue 26 Jan (4n) | Mon 25 Jan–Thu 28 Jan (3n) | Tue 26 Jan–Fri 29 Jan (3n) | Wed 27 Jan–Fri 29 Jan (2n) | Thu 28 Jan–Sun 31 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.75 (28) | n/a | n/a | n/a | £296 | £296 | £296 | £296 | £296 | n/a | £296 | £296 | £296 | n/a | £296 | Superhost |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.62 (42) | n/a | n/a | n/a | n/a | £259 | £250 | £254 | n/a | n/a | n/a | £268 | £271 | £295 | £290 | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | n/a | £248 | £240 | n/a | n/a | n/a | £265 | £216 | £256 | £266 | n/a | £288 | £270 | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | £403 | £403 | £392 | £403 | £583 | £532 | £565 | n/a | £583 | £620 | n/a | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | n/a | £339 | £398 | n/a | n/a | £451 | £320 | £407 | £325 | £333 | n/a | £402 | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | £412 | £402 | £426 | £399 | £418 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.68 (31) | n/a | n/a | £212 | £201 | £216 | n/a | n/a | £297 | n/a | £274 | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | £312 | £305 | £321 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £312 | £320 | £326 | £330 | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (61) | n/a | n/a | £214 | £205 | £205 | £200 | £205 | £214 | £190 | £205 | £214 | £214 | £230 | £214 | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| [1334694419968887033](https://www.airbnb.co.uk/rooms/1334694419968887033) | 0.49 | 2/5 | 4.68 (56) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £294 | £259 | £290 | £294 | n/a | £302 | £294 | Luxury 2-bed (title); ADDED 22 Dec replacing 854346637654279747 (page HTTP 410 = inactive) |
| [1445115792508046593](https://www.airbnb.co.uk/rooms/1445115792508046593) | 0.88 | 2/6 | 4.68 (19) | n/a | £438 | £269 | £270 | £281 | £270 | £263 | £330 | n/a | £299 | n/a | £297 | £320 | £338 | Superhost, 2 bath, Marylebone (title); ADDED 27 Dec replacing 1700204078606711134 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £438 (1) | £248 (5) | £283 (8) | £296 (9) | £296 (7) | £296 (7) | £296 (8) | £259 (5) | £293 (8) | £294 (7) | £297 (7) | £302 (7) | £295 (8) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £894 (5) | £356 (17) | £278 (57) | £280 (63) | £271 (77) | £272 (80) | £260 (79) | £296 (69) | £320 (59) | £300 (72) | £274 (86) | £311 (84) | £301 (66) | £329 (69) | |
| **P06: room total (status)** | | | | £868 (not open (Booked)) | £791 (not open (Booked)) | £644 (open) | £849 (open) | £837 (open) | £1,043 (open) | £829 (open) | £815 (open) | £2,506 (open) | £1,055 (open) | £731 (open) | £704 (open) | £460 (not bookable (min 3 on arrival)) | £701 (open) | Smoobu GET /api/rates 29 Dec (live stored rate) |
| **P06: comparable /n** | | | | – | – | £227 obs | £215 obs | £212 obs | £205 obs | £211 obs | – | £225 obs | £254 obs | £261 obs | £263 obs | – | £273 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | – | P40 / -8% | P25 / -24% | P11 / -28% | P14 / -31% | P14 / -29% | – | P40 / -13% | P12 / -13% | P14 / -11% | P14 / -11% | – | P25 / -7% | |
| P06: pct / vs wider | | | | – | – | P30 / -18% | P25 / -23% | P27 / -22% | P24 / -24% | P29 / -19% | – | P27 / -30% | P39 / -15% | P45 / -5% | P37 / -15% | – | P39 / -17% | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 29 Dec | Thu 31 Dec–Sat 2 Jan (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Mon 11 Jan–Fri 15 Jan (4n) | Thu 14 Jan–Sat 16 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Thu 28 Jan–Sat 30 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | n/a | n/a | £178 | n/a | £178 | £151 | £178 | £252 | £252 | £252 | £252 | £252 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a | n/a | £278 | £302 | £278 | £251 | £278 | £278 | £278 | n/a | £278 | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (22) | n/a | £334 | n/a | n/a | £284 | £265 | £284 | £284 | £284 | £284 | £284 | £284 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | n/a | n/a | £248 | £248 | £221 | £248 | £248 | n/a | n/a | £248 | £248 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | £302 | £248 | £248 | £248 | £221 | £248 | £248 | n/a | £248 | n/a | £248 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.73 (30) | n/a | n/a | £264 | n/a | n/a | n/a | n/a | n/a | £264 | £264 | £264 | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | £308 | £308 | £308 | £308 | £308 | £308 | £308 | £308 | n/a | £308 | n/a | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (24) | n/a | £206 | n/a | £203 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 4.96 (25) | n/a | n/a | £170 | £208 | £200 | £200 | n/a | £200 | n/a | £200 | n/a | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (18) | n/a | n/a | £264 | £259 | £259 | £240 | n/a | £259 | £259 | £259 | £259 | £259 | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.59 (17) | n/a | £174 | n/a | n/a | n/a | £131 | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | – (0) | £302 (5) | £264 (7) | £248 (7) | £253 (8) | £221 (9) | £262 (6) | £256 (8) | £271 (6) | £256 (6) | £264 (7) | £256 (6) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £338 (3) | £302 (9) | £222 (20) | £230 (18) | £205 (26) | £169 (36) | £218 (19) | £226 (23) | £248 (17) | £184 (27) | £242 (23) | £248 (18) | |
| **P14: room total (status)** | | | | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £2,144 (open) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | Smoobu GET /api/rates 29 Dec (live stored rate) |
| **P14: comparable /n** | | | | – | – | – | – | – | £536 room | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | P100 / +142% | – | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | P97 / +217% | – | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 29 Dec | Thu 31 Dec–Sat 2 Jan (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Thu 28 Jan–Sat 30 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.43 (23) | n/a | £204 | £142 | £142 | £142 | n/a | £176 | £176 | £176 | £176 | £176 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.9 (58) | n/a | n/a | n/a | n/a | £182 | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | £236 | £228 | £194 | £194 | £194 | £194 | £194 | £194 | n/a | £194 | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.86 (95) | n/a | n/a | £162 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.68 (71) | n/a | n/a | n/a | n/a | £130 | £139 | £167 | £175 | £176 | £179 | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.43 (175) | n/a | n/a | n/a | n/a | £82 | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.74 (34) | n/a | n/a | n/a | n/a | n/a | n/a | £152 | £165 | £152 | n/a | n/a | none listed |
| **Kept median (n)** | | | | £236 (1) | £216 (2) | £162 (3) | £168 (2) | £142 (5) | £167 (2) | £172 (4) | £176 (4) | £176 (3) | £179 (3) | £185 (2) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | – (0) | £202 (6) | £146 (6) | £127 (7) | £127 (10) | £139 (9) | £151 (10) | £170 (8) | £154 (9) | £179 (9) | £168 (10) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (no bot-check bypass). P11 is compared at list (Smoobu × 1.15 + £149 ÷ n). SEG Booking.com rates and the 3–24 Jan cancellation fee or payout are NOT CHECKED.
- **OBA step sizes:** the SEG and P11 OBA levels before today's −20% were not read. SEG's about −14/−15% is back-solved from `last_price` (estimate). P11's is NOT CHECKED.
- **SEG pre-save DSOs:** only 12 Jan −4% is known, so the +£79 restore value is an estimate. The +£386 full-removal value is exact arithmetic.
- **EW13 3 Jan block and P05 29 Dec block:** who made them and why: NOT CHECKED.
- **Date-bucket jumps on 12 / 27 Jan and 26 Feb:** cause NOT CHECKED (no reason pulled for those dates).
- **P05 18–24 Apr registered in PriceLabs:** NOT CHECKED here. `prices.csv` ends 27 Feb; that is the PriceLabs auditor's item.
- **Own card not returned:** P06 21–24 Jan.
- **Thin or skewed samples:** P05 kept n 2–4 and Valentine kept n 2; SEG kept n 1–2 on 3–10, 3–24 and 8–14 Jan; EW19 30 Dec wider n 6 (kept n 1). SEG 11–14 Jan wider median £148 (n 15) is pulled down by one host's run of £127–£148 3-beds.
- **Survivor bias:** comps are whatever is still bookable on 29 Dec. This matters most for New Year and early-January stays.
- **Estimates:** all £ impacts are list room, before channel layers and stay discounts. P11 figures use the reason's pre-DSO prices. P05 / EW13 / SEG figures rescale today's prices by the DSO step. Card checks use k = 0.765 (3-night) / 0.90 (4-night) from today's P05 own cards.
- **Not covered:** P17 has no PriceLabs / Smoobu listing in this account. P11, P14 and P17 have no own Airbnb pin. Whether Airbnb comp prices include VAT: NOT CHECKED. PriceLabs Competitor Listings are not enabled, so RGI cannot be measured.
