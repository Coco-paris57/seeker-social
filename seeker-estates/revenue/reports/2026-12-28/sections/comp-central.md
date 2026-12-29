# Competitor positioning: CENTRAL/NORTH (D = 2026-12-28, Monday)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: P06 intentional block (numbers only), P14 special setup (numbers only), P08 handback (not searched), Booking.com Visibility Booster, 15% / 20% stay discounts, stacked Booking.com promotions (kept, sized only).
- **Comp set: no replacement today; ids unchanged from 27 Dec.** All 80 kept / peer / own pages returned HTTP 200 (28 Dec 06:59:44–07:01:12Z). Rating or review moves (kept sets): P06 744585770789956203 4.74 (27) → 4.75 (28); P11 1675590787835266115 4.73 (15) → 4.75 (16), 1568808216094734994 4.59 (44) → 4.60 (45), 2557770 187 → 188 reviews; P17 1182369331195783741 4.89 (57) → 4.90 (58); +1 review only on 1359564141963961112, 1363636555926649515, 1591951958807740931, 1633989864851131941, 1688600915462932837, 21604001, peer 1794531780314498444. Kept-median ratings unchanged. **Ours unchanged:** P05 4.74 (43), P06 4.36 (14); SEG, EW13 and EW19 still "New" (0 reviews).
- **Searches:** 122 public Airbnb map searches (airbnb.co.uk), with the same centres, radii, filters and adults as 16–27 Dec. **0 errors, no bot challenge.** Checked **2026-12-28 06:57:26–07:05:48Z**.
- **Stays (same dates for comps and us):** defaults Fri 1–Sun 3 Jan (next Fri–Sun); Tue 29–Thu 31 Dec and Tue 5–Thu 7 Jan (midweek); **Wed 27–Fri 29 Jan (D+30, new)** and Tue 26–Thu 28 Jan (kept for the trend); Fri 22–Sun 24 Jan and 19–21 Jan. Key dates: New Year, January weekends 8–10 / 22–24 Jan, Valentine 12–16 / 13–17 Feb, **half-term 15–18 Feb**. **New today:** EW13 28–29 Dec (tonight, adults 2 and 4); SEG 2–5 Jan (2 Jan is now min 3) and 8–11 Jan; **P05 18–24 Apr (the new booking)**; P06 27–29 Jan. **Dropped:** all 27 Dec stays, SEG 2–3 Jan, P05 29–30 Dec (now blocked), P06 13–21 Jan (sold).
- **Price basis:** comps = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**. Ours: "obs" = our own Airbnb card in the same search; "est." = card model (EW 0.72 × room + £150). P11 is Booking.com only, so "list" = Smoobu × 1.15 + £149, ÷ n. **Booking.com live: NOT CHECKED** (no bot-check bypass). P14 = Smoobu room. "Room" = Smoobu stored rate from Smoobu GET `/api/rates` 28 Dec ~06:56Z. It equals PriceLabs `prices.csv` on every open night of my 7 listings.
- **Occupancy for `recommend`** comes from `listing_data` 28 Dec (ours / market; next 7 / 30 / 60):
  - P05 100/70, 57/36, 43/27
  - P11 100/69, 23/34, 22/27
  - SEG 86/65, 20/32, 10/24 (PriceLabs now counts the cancellation)
  - EW13 71/66, 93/36, 68/27. For tonight I use 57%, because the 71% counts the 3 Jan block.
  - EW19 86/66, 97/36, 90/27
  - P06 100/67, 53/37, 68/28
  - P14 0/63, 0/27, 0/22

  Horizon rule: stays starting within 5 days use next 7, otherwise next 30, and from 29 Jan next 60. **SEG 2–5 Jan uses next 30:** its next-7 window is the sold New Year stay, not January demand.
- **PriceLabs calls (read-only, one per message, 8 calls):**
  1. `get_user_logs` listing, 27–28 Dec, my 7 listings
  2. `get_listing_neighborhood_market` SEG
  3. `get_listing_neighborhood_market` EW13
  4. `get_listing_prices` P05 17–24 Apr
  5. `get_listing_neighborhood_market` P05
  6. `get_listing_neighborhood_market` P11
  7. `get_listing_neighborhood_market` P06
  8. `get_listing_prices` P05 4–9 Jan `reason=true`

  No write, sync or nudge call.
- **Smoobu GET (read-only):** `/api/rates` 28 Dec–30 Apr and `/api/reservations` 20 Dec–30 Apr for SEG, EW13, EW19, P05, P06, P11 and P14. Only dates, channel, type, created / modified, amount and commission were read. No guest fields.
- **Rows written:** **3,481 rows** appended to `data/snapshots/2026-12-28/comps.csv` under `flock .comps.csv.lock`. The file went from 2,546 to 6,027 data rows, 11 fields each, 0 bad widths. Rows are tagged `comp-central 2026-12-28`, and each `source` holds the stay, adults, set, distance, cleaning flag and check time. Two extra rows: the P05 18–24 Apr sold stay (`P05:ours-paid`) and the EW13 28 Dec 1-night estimate (`EW13:ours-est`). No guest data.

## Overnight
**`get_user_logs` (27 Dec 00:00Z onwards, my 7 listings): 9 saves, all by Reyhan, one IP address on one login, 27 Dec 19:59:07–20:03:06Z.** No save on P11, P14 or EW19.

| Time (Z) | Listing | Save | Effect (Smoobu 28 Dec vs 27 Dec) | Matches an ask? |
|---|---|---|---|---|
| 19:59:07 | **P05** | **4–7 Jan −15%** (was −10%), min 3 | 4–9 Jan £1,995 → **£1,914** (4–7 Jan at −15%, 8–9 Jan still −10%) | **Opposite** (ask: 4–9 Jan → 0%) |
| 19:59:19 | **P05** | **24–28 Jan −15%** (was −10%), min 3 | £1,761 → **£1,698** (−£63) | **Opposite** (ask: 0%) |
| 19:59:31 | **P05** | **2–3 Feb −8%** (new), min 3 | £762 → **£717** (−£45) | No ask; comps say raise |
| 19:59:49 | **P05** | **11–25 Feb −1%**, min 3 (it covers Valentine; 13–16 Feb was −2%) | 13–16 Feb £1,612 → **£1,636** (+£24) | Partly (ask: +10% on 13–16 Feb) |
| 20:00:15 | P06 | 4–10 Jan −2%, min 3 | £1,516 → £1,480 | numbers only |
| 20:00:24 | P06 | 21–30 Jan −2%, min 3 | £2,468 → £2,464 (engine offsets) | numbers only |
| 20:02:19 | **SEG** | **2–30 Jan −5%, min 3** | 2–25 Jan £6,265 → **£6,205** (−£60); **2 Jan min 2 → 3** | **Opposite** (ask: hold, 2 Jan min 1) |
| 20:02:51 | **EW13** | **27–28 Dec −15%, min 2** | **28 Dec £270 → £229, still min 2** | **Price cut; min 1 not applied** |
| 20:03:06 | **EW13** | **8–28 Feb −5%, min 3** | 8–22 Feb £3,261 → **£3,036** (−£225) | **Opposite** (ask: 8–22 Feb −3% → 0%) |

- **Wave (b) had a save behind every push on my listings.** P05 last save 19:59:49 → push 20:00:11; P06 20:00:24 → 20:00:56; SEG 20:02:19 → 20:02:35; EW13 20:03:06 → 20:03:25. Waves with no save in my pull: wave (a) P11 07:30:06, EW19 28 Dec 06:31:54, and P14's last push 27 Dec 06:52:31 (more than 24 h ago).
- **P05 4–9 Jan reason (refresh 27 Dec 20:00:09Z):** seasonality −24/−25%, demand −2% to +1%, **OBA −15%**, **DSO −15% (4–7 Jan) / −10% (8–9 Jan)**. That gives 319 / 310 / 308 / 308 / 332 / 337 = **£1,914**. Before the DSO it is 375 / 364 / 363 / 362 / 369 / 374 = **£2,207**, so the DSO costs £293 on these 6 nights.
- **Smoobu blocks made on 27 Dec (not PriceLabs saves):**
  - **EW13 3 Jan**: "Blocked channel", created 27 Dec 10:15 Smoobu time.
  - **P05 29 Dec**: "Blocked channel", created 27 Dec 12:33 Smoobu time. This is the +300% gap-blocker night (a-reyhan-0912), now closed in Smoobu as well.

  Who made them and why: NOT CHECKED.

## Calendar since 27 Dec (Smoobu GET 28 Dec)
- **P05: new Airbnb booking 18–24 Apr** (6 n), created 28 Dec 03:08 Smoobu time. Smoobu amount £3,173.79: room £2,858.79, cleaning £195, plus **£120 not explained by room + cleaning** (NOT CHECKED; possibly a guest fee, a-extra-guest). Commission £491.94. Next-7 86 → 100% is the 29 Dec block plus the window roll. **It is not a sale.**
- **SEG: nothing sold** into 2–25 Jan or later, and no new SEG reservation. Next-7 100 → 86% and next-30 93 → 20% are PriceLabs registering the 26 Dec cancellation. The real figures were 86 / 20% yesterday too.
- **EW13: tonight (28 Dec) unsold**, at £229 with min 2. 29 Dec is a check-in, so the night cannot sell. Next-7 57 → 71% and next-30 87 → 93% are the **3 Jan block**, not a sale.
- **P11, P14, P06, EW19:** no new reservation, no cancellation. P11 next-30 27 → 23% and P06 next-7 86 → 100% are window rolls.

## Summary

| Ref | Comps kept (n per stay) | Where we sit (key stays, same dates) | Rating ours vs kept median; review gap | Booked vs market | Supported positioning (`quality_premium`, `recommend`) |
|---|---|---|---|---|---|
| **SEG 3BR** (not mapped) | 11 (n 0–7) | **Nothing sold into 2–25 Jan.** **Own card (obs):** 2–5 Jan £290 = kept P50 / −1% (n 2), wider P20 / −18% (n 5); 3–7 Jan £245 = P50 / −4% (n 4), wider P56 / +0% (n 9); 3–10 P0 / −26%, wider P0 / −40%; 3–24 Jan £192 = P0 / −33%, wider P0 / −33% (n 3); 8–11 P0 / −38%; 11–14 P0 / −25%, wider P47 / −10%; 15–18 P0 / −21%; 24–27 P0 / −45%, wider P24 / −22%; 29 Jan–2 Feb P0 / −31%; 12–16 Feb P0 / −26%, wider P38 / −17%; half-term 15–18 Feb P0 / −31%, wider P25 / −24%. Unrated 3-bed band P5–P29. The Airbnb strikethrough (offer) still shows at 16–19% on every card.<br>**NL 3-bed, 2–25 Jan (24 n, £6,205):** 22 nights between P25 and P50, 1 under P25 (25 Jan), 1 between P50 and P75 (2 Jan). P25 sum £5,482, P50 sum £7,229. Market 15–52% vs STLY 17–49%. | 0 reviews vs 4.84 (36); −36 | next 7 86% vs 65%; **next 30 20% vs 32% (−12)**; next 60 10% vs 24% (−14) | q 0. **`recommend(0.20, 0.32, P0–P56)` → fix-listing on every January and February stay, every set.** Price is not the constraint: we sit at the NL P25–P50 band and the Airbnb kept P0–P50 with 0 reviews. **Reyhan's 2–30 Jan −5% is not supported** (−£60 on 2–25 Jan, with the engine). Confirm or revert; reverting is about +£79 list on 2–30 Jan (estimate). **No further cut.** The 2 Jan min-1 ask is **withdrawn**: 2 Jan now opens a 2–30 Jan run at min 3 and sells as 2–5 Jan (card at kept P50). |
| **P05 4BR** | 6 (n 1–5) | **At today's −15% / −10% DSOs (own card):** 4–7 Jan £304 = **P0 / −17%** kept (n 3), P14 / −21% wider; 4–10 P0 / −11%; 4–11 P0 / −15%; 7–11 P0 / −17%; 8–11 P0 / −14%; 10–12 P0 / −14%; 21–24 P33 / −2%; 22–25 P33 / −6%; **24–27 P0 / −10%** (wider P33 / −10%); 25–28 P25 / −11%; 25–29 P25 / −11%; 2–6 Feb P50 / −2% (n 2), wider P25 / −8%.<br>**Valentine 12–16 Feb £423 = P0 / −28% kept (n 2), P17 / −2% wider (n 6); 13–17 Feb P0 / −29%, P33 / −3%; half-term 15–18 Feb £428 = P20 / −18% (n 5), P30 / −2% (n 10).**<br>NL 4-bed: 4–7 Jan 4 of 4 under P25; 8–11 Jan under P50; 21–23 Jan P50–P75; 24–28 Jan under P50; 11–18 Feb 8 of 8 under P50 (market 23–29% vs STLY 8–24%). | **4.74 (43)** vs 4.50 (17); +26 | next 7 100% (block) vs 70%; **next 30 57% vs 36% (+21)**; next 60 43% vs 27% | `quality_premium` **+0.096**. **`recommend` → raise +19.6% on every January and February stay, capped at the +9.6% quality line.** Supported (all inside the line at 0%; card model k = 0.81 from today's own cards): **4–9 Jan → 0% (£1,914 → £2,207, +£293, exact from the reason; card ≈ £331 = +1% vs kept)**; **24–28 Jan → 0% (£1,698 → about £1,998, +£300; card ≈ £394 = +3%)**; **21–23 Jan −10% → −8% (+£27)**; **2–3 Feb −8% → 0% (£717 → about £779, +£62)**. Total about **+£682 list**. **Valentine 13–16 Feb −1% → +10%** (£1,636 → about £1,818, **+£182**; card ≈ £464 = +8% vs wider, inside the line). |
| **P11 2BR** (Booking.com only) | 12 (n 2–10) | **List (Smoobu × 1.15 + cleaning):** **3–8 Jan (= 3–7 Jan DSO) £200 = P0 / −11% kept (n 5), P21 / −17% wider (n 24)**; 3–5 P22 / −8%; 3–6 P14 / −9%; 4–7 P29 / −10%; 4–11 P20 / −5%; 5–7 P14 / −9%; 6–8 P30 / −7%; 8–11 P50 / −10% (n 2); 10–12 P43 / −8%; **10–15 (= 10–14 Jan DSO) £195 = P38 / −13%, P29 / −13%**; 11–13 P40 / −9%; 12–14 P38 / −9%, wider P53 / +1%; 13–16 P20 / −10%; 15–18 P29 / −5%; 18–21 P0 / −15%; 22–25 P29 / −14%; 24–27 P40 / −6%; 29 Jan–1 Feb P50 / +7% (wider P59 / +5%); 7–10 Feb P14 / −28% (wider P51 / +0%); 12–15 Feb P14 / −14% (P39 / −10%); half-term 15–18 Feb P25 / −22% (P44 / −9%).<br>**NL 2-bed (room): 3–14 Jan 12 of 12 nights under P25** (P25 £152–178); market 26–37% vs STLY 25–42%. | Booking.com only; kept median 4.66 (39.5) | next 7 100% vs 69% (window roll); **next 30 23% vs 34% (−11)**; next 60 22% vs 27% (−5) | q 0. **3–28 Jan: `recommend` → fix-listing on every stay, both sets.** No cut is supported, so Reyhan's 25 Dec −10% is not either. **3–7 Jan −10% → −5% (£741 → about £782, +£41); 10–14 Jan −10% → −5% (£719 → about £759, +£40); 8–9 Jan confirm or revert (+£18 at −5%).** No sale in 3 days at −10%. Gate: t-p11-block2029-2311.<br>**Feb: the +5% raise (7–16 Feb −2% → +3%, +£100) is DOWNGRADED to hold.** next 60 moved 23 → 22% against 27%, so the lead is −5 points, exactly on `recommend`'s boundary. It now reads fix-listing on both sets. No cut. |
| **EW13 / EW19** (not mapped) | 12 + 3 peers (n 1–10) | **EW13 tonight 28–29 Dec (1 n): blocked by min 2** (29 Dec check-in). Est. card at min 1 = 0.72 × £229 + £150 = **£314.88 vs wider £359 (n 5, −12%), 1-bed £330 (n 2, −5%), kept £359 (n 1)**; adults 4: wider £394 (n 4). NL 1-bed 28 Dec: £229 between P50 (£190) and P75 (£250); market 76% vs STLY 77%.<br>**EW13 3 Jan: blocked in Smoobu since 27 Dec.** PriceLabs shows £267 (was £200). If it were open at min 1, the card would be about 0.72 × £267 + £150 = £342 = wider P100 / +75% (£195, n 20), 1-bed £169 (n 14); kept £292 (n 2). Room part £192 ≥ £150 floor. NL 1-bed 3 Jan: £267 ≥ P90 (£234).<br>**EW13 Feb (own card):** 8–11 £195 = kept P33 / −25%, wider P47 / −5% (n 97); 12–16 £186 = P10 / −27%, P44 / −6%; **half-term 15–18 £193 = P43 / −23%, P48 / −3%**. NL 1-bed 8–28 Feb: £191–231, between P75 and P90 on 18 of 21 nights; market 14–27% vs STLY 28–37%.<br>**EW19 30 Dec £396 obs = wider P75 / +30% (n 4), 1-bed £382 (n 2), kept £535 (n 1).** | 0 reviews (both) vs 4.81 (35.5) | next 7 EW13 **57% real** (71% with the block) / EW19 86% vs 66%; next 30 93% / 97% vs 36%; next 60 68% / 90% vs 27% | q 0.<br>**EW13 tonight: `recommend(0.57, 0.66)` → fix-listing. Call: 28 Dec min 2 → 1 at £229 (no price change).** Only worth doing if someone acts this morning. Reyhan's −15% (£270 → £229) kept min 2, so the cut cannot sell.<br>**EW13 3 Jan: moot while blocked.** Confirm the block is meant (a one-night gap before the 35-night stay that arrives 4 Jan). The +26% DSO / £150 floor ask is **withdrawn**: the live £267 already clears the floor.<br>**EW13 Feb: `recommend(0.68, 0.27)` → raise +10%** on the mixed set, but the 1-bed evidence (NL P75–P90, market 9–18 points under STLY) does not carry +10%. **Supported: undo the new −5% on 8–22 Feb (£3,036 → about £3,196, +£160).** 23–28 Feb: no comp stay priced (NOT CHECKED).<br>**EW19 30 Dec: hold** (1-night orphan, n 4, cleaning-led card). |
| **P06 2BR** (numbers only) | 12 (n 4–8) | **19 open January nights (4–12 and 21–30 Jan): £4,392** (27 Dec £4,465; −£73 from Reyhan's −2% DSOs plus the engine). Own card: 4–7 Jan £228 = **P29 / −21%** kept (n 7), P34 / −14% wider (n 64); 4–8 P25 / −26%; 8–12 P12 / −29%; 8–13 P17 / −26%; 21–24 P14 / −9%, P42 / −9%; 21–31 P20 / −14%, P27 / −28%; 22–26 P0 / −14%; 25–28 P14 / −14%, P47 / −3%; 26–29 P14 / −12%. 9–13 Jan: own card not returned.<br>NL 2-bed: **12 of 19 open nights under P25** (4–11 and 27–30 Jan), 7 between P25 and P50; **10 Jan on the £200 minimum** (27 Dec: 0 nights). | 4.36 (14) vs 4.68 (36.5); −22.5 (`quality_premium` −0.128) | next 7 100% vs 67%; next 30 53% vs 37%; next 60 68% vs 28% | **Numbers only (policy intentional block; no proposal).** `recommend` reads raise +10% on every open January stay (kept P0–P29). a-p06-reopen-0912 unchanged. |
| **P14 1BR** (numbers only) | 12 (n 1–9) | Only bookable searched stay 11–15 Jan: room **£536**/n = **P100 / +132%** vs kept (£230, n 8), P96 / +177% wider (£194, n 27). Every other stay is below min stay (3 / 4). | Not on Airbnb; kept median 4.825 (24.5) | 0% vs 63% / 27% / 22% | Numbers only (policy special setup). Unsold; Smoobu £536 every night. |
| P17 1BR | 7 (n 1–4) | n/a | kept median 4.69 (58) | n/a (second account) | Reference set only (kept medians £142–£235). |
| P08 2BR | not searched | – | – | handback | Moot (policy). |

## The calls asked for today

**1. EW13 tonight (28 Dec) and the 3 Jan floor.**
- **Tonight:** open at **£229, min 2**. 29 Dec is a check-in, so the night cannot sell as set.
  - Reyhan's 27 Dec 20:02:51Z save cut it 15% (£270 → £229) but **kept min 2**, so the cut has no buyer.
  - Comps for the 1-night stay: wider £359 (n 5), 1-bed £330 (n 2). An estimated min-1 card of £314.88 would sit 12% under the wider median and 5% under the 1-bed median.
  - **Call: min 2 → 1 now, price unchanged.** a-reyhan-2112 asked for this on day 7. If nobody acts this morning, the night lapses.
- **3 Jan:** a Smoobu "Blocked channel" entry (created 27 Dec 10:15 Smoobu time) now closes it. PriceLabs moved it from £200 to £267; the cause is NOT CHECKED (no save in the logs).
  - The floor problem (card room part under £150) has gone: at £267 the room part would be £192.
  - If the block is not meant, £267 would be wider P100 (+75%, n 20) for a 1-night gap. In that case, open it at min 1 and about £200 (yesterday's level, card ≈ wider P95).
  - **Call: confirm the block's intent; no price ask.** a-eaglewharf-0212: the 3 Jan part is moot.

**2. SEG 2–25 Jan after the 3–24 Jan cancellation: nothing sold.**
- Smoobu shows no SEG reservation created since 26 Dec 08:00. PriceLabs now counts the cancellation (next 30 20%).
- Price moves:
  - Reyhan saved **2–30 Jan −5%, min 3** at 20:02:19Z. 2–25 Jan went £6,265 → **£6,205** (−£60).
  - 2 Jan went min 2 → 3.
- **Where we sit:** NL 3-bed 22 of 24 nights between P25 and P50. Airbnb own cards sit at kept P0–P50 (−1% to −45%), wider P0–P56. The 3–24 Jan run is at £192/n, wider P0 / −33%. The 16–19% offer strikethrough still shows.
- **`recommend` → fix-listing on every stay, every set.** Price is not why it is not selling: 0 reviews, and next 30 is 12 points behind market.
- **Call: hold. No further cut. The −5% is not supported.** Confirm or revert; reverting is worth about +£79 list on 2–30 Jan (estimate).
- **2 Jan min 1 is withdrawn.** 2 Jan now opens the run and sells as 2–5 Jan, where our card sits at kept P50.
- Re-read 30 Dec. If 3–9 Jan is still unsold, the case is visibility (Booking.com / Airbnb ranking, first review), not price (t-seg-cancel-2712).

**3. P06 open January nights (numbers only).** 19 open nights, £4,392 (−£73).
- Reyhan's −2% on 4–10 and 21–30 Jan took £36 off 4–10 Jan. 11–12 Jan fell £481 → £448 (engine).
- 12 of 19 nights are under NL P25, and 10 Jan is at the £200 minimum.
- Airbnb kept P0–P29 (−9% to −29%), wider P27–P47.
- No proposal (policy). a-p06-reopen-0912 (A) / (B) unchanged.

**4. P11 3–14 Jan.** No P11 save since 25 Dec, so the −10% DSOs are still live: 3–7 Jan £741, 8–9 Jan £322, 10–14 Jan £719 (engine +£5 / +£2 / +£10).
- Comps give fix-listing on every January stay: kept P0–P50, wider P21–P53. NL has 12 of 12 nights under P25, and market is below STLY on 3–9 Jan.
- **Call: back to −5%. 3–7 Jan +£41 and 10–14 Jan +£40 (list); 8–9 Jan confirm or revert (+£18).** These cuts have run 3 days with no sale.
- Gate t-p11-block2029-2311 is still unrecorded.

**5. P05 January / Valentine.**
- **January: Reyhan deepened the cuts again on 27 Dec.** 4–7 Jan and 24–28 Jan went to −15%, and 2–3 Feb got a new −8%.
  - We now sit at **kept P0 on every 4–12 Jan stay (−11% to −17%)** and at kept P0–P33 on 21–29 Jan, with next 30 at 57% vs 36% (+21).
  - `recommend` reads raise, capped at the +9.6% quality line.
  - **Supported:** 4–9 Jan → 0% (**+£293, exact**); 24–28 Jan → 0% (+£300); 21–23 Jan → −8% (+£27); 2–3 Feb → 0% (+£62). **About +£682 list.** Every stay at 0% stays inside the line (card +1% to +3% vs kept).
  - The OBA −15% underneath stays in t-pl-1819dec-0412.
- **Valentine:** 13–16 Feb is now −1% (11–25 Feb save), £1,636.
  - Comps: kept P0 / −28% to −29% (n 2), wider P17–P33 / −2% to −3% (n 6). NL 4 of 4 nights under P50, with market 2–17 points over STLY.
  - **+10% still supported: £1,636 → about £1,818 (+£182).** t-p05-valentine-2211.

**6. P05 18–24 Apr Airbnb booking (new, made 28 Dec 03:08 Smoobu time, 111 days out).**
- **Paid:** room £2,858.79 = £476.47/n; guest-paid with cleaning £508.97/n (the £120 extra is excluded, NOT CHECKED).
- **Against our price:** PriceLabs = Smoobu 526 / 527 / 532 / 547 / 656 / 949 = **£3,737**. The guest paid **0.7650 of list (−£878.21)**.
  - PriceLabs (refresh 27 Dec 20:00:09Z) has **not yet registered** the booking.
  - Policy gives **0% for 6 nights** (weekly 15% starts at 7), so the whole £878 is Airbnb-side layers. After 21 Oct, policy treats that as unexplained.
  - 0.7650 = 0.90 × 0.85 to four decimals. That fits the 10% long-stay from 5 nights (t-p05-los) times a 15% layer. P05 29 Apr–8 May showed 0.7225 = 0.85 × 0.85, the same 15% again. Which rule the 15% is (early bird?) is NOT CHECKED. a-airbnb-rules / a-p05-earlybird.
- **Against comps (same dates, priced today):**
  - Airbnb guest-paid £508.97/n = **wider P33 / −6%** (£543, n 3) and kept −11% (£570, n 1).
  - At list (no layers) the card would be about £655/n, **+21% vs wider**.
  - NL 4-bed: the room paid sits **between P25 (£444.67/n) and P50 (£610.67/n), −22% vs P50**. List (£622.83/n) was at about P50 (+2%).
  - Market 18–23 Apr is 13–46% booked vs STLY 8–12%, and 22–23 Apr is "High Demand" (23 Apr £949 vs unconstrained £1,418).
- **Verdict:** the list price was at the market midpoint; the stacked Airbnb layers took it to the lower-middle of the band.
  - Paying only the 10% long-stay would have given about £3,363 (**+£505**, estimate).
  - Paying policy (0%) would have given £3,737.
  - It sold early into a date range the market is pacing well ahead of STLY, so the 15% layer is the cost.

**PriceLabs Nearby Listings, read live today (base-price bands P25 / P50 / P75 / P90):**
- SEG 3-BR: £312 / £389 / £490 / £693 (145 listings)
- P06 2-BR: £327 / £419 / £527 / £663 (220)
- P05 4-BR: £444 / £560 / £691 / £964 (94)
- P11 2-BR: £224 / £287 / £329 / £357 (173)
- EW13 1-BR: £141 / £173 / £207 / £246 (190)

## What changed since 27 Dec (comp-central)
- **Calendar:**
  - P05 sold 18–24 Apr (Airbnb).
  - New Smoobu blocks on **EW13 3 Jan** and **P05 29 Dec**.
  - Nothing sold on SEG, EW13 (tonight unsold), P11, P06 or P14.
  - PriceLabs now counts the SEG cancellation.
- **Moved by edits** (9 saves, Reyhan, 27 Dec 19:59–20:03Z, one IP address on one login):
  - P05 4–7 / 24–28 Jan −15%, 2–3 Feb −8%, 11–25 Feb −1%
  - P06 4–10 / 21–30 Jan −2%
  - SEG 2–30 Jan −5% min 3
  - EW13 27–28 Dec −15% min 2, 8–28 Feb −5%
- **Moved by the engine:** EW13 3 Jan £200 → £267 (blocked; cause NOT CHECKED); P06 11–12 Jan −£33; P11 3–14 Jan +£17.
- **Changed calls:**
  - **P05 January:** about +£444 → **about +£682** (deeper cuts to undo, plus 2–3 Feb).
  - **P05 Valentine:** +£197 → **+£182** (now from −1%).
  - **EW13 Feb:** +£101 → **+£160** (undo −5%, was −3%).
  - **EW13 3 Jan:** DSO +26% / floor → **moot (blocked); confirm intent**.
  - **SEG:** hold → **hold, and revert the −5% (+£79)**; **2 Jan min 1 withdrawn**.
  - **P11 Feb:** +£100 raise → **hold** (`recommend` boundary).
  - **P11 Jan:** +£41 / +£39 → **+£41 / +£40**.
  - **New:** P05 18–24 Apr paid 0.765 (−£878 vs list, −£505 vs the long-stay-only level, estimate).
  - **Unchanged:** EW13 tonight min 1; EW19 30 Dec hold; P06 / P14 numbers only.
- **Comp set:** 0 replaced. Ratings moved by +0.01 to +0.02 on 4 comps.
- **Yesterday's comp-central asks** (source `get_user_logs`, 9 entries):
  - EW13 28 Dec min 1: **not applied** (price cut instead).
  - SEG hold / 2 Jan min 1: **not applied** (−5%, min 3).
  - P05 Jan: **not applied, cut further to −15%**.
  - P05 Valentine: **not applied** (−2% → −1%).
  - EW13 Feb: **not applied, cut to −5%**.
  - P11 Jan / Feb: **not applied**.
  - EW13 3 Jan: **moot (blocked)**.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-28 06:57:26–07:05:48Z.
- Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews) and sleeps come from each listing page (28 Dec 06:59–07:01Z). "n/a" = not returned in the search (booked or filtered).
- Every priced row is in `data/snapshots/2026-12-28/comps.csv` (tag `comp-central 2026-12-28`), with URL, stay, adults and check time in `source`.
- EW4 = the EW kept set at adults 4.
- Room totals come from Smoobu GET `/api/rates` 28 Dec.

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 28 Dec | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Sat 2 Jan–Mon 4 Jan (2n) | Sat 2 Jan–Tue 5 Jan (3n) | Sun 3 Jan–Thu 7 Jan (4n) | Sun 3 Jan–Sun 10 Jan (7n) | Sun 3 Jan–Sun 24 Jan (21n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Mon 11 Jan–Thu 14 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Sun 24 Jan–Wed 27 Jan (3n) | Sun 24 Jan–Thu 28 Jan (4n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Fri 29 Jan–Tue 2 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (50) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | n/a | n/a | n/a | £230 | n/a | n/a | £277 | n/a | n/a | £247 | £284 | £296 | £355 | n/a | £257 | £304 | £313 | £306 | £338 | £345 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (317) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £326 | n/a | n/a | £378 | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.92 (36) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £299 | £303 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (384) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.83 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | n/a | n/a | £332 | £311 | £299 | £286 | £362 | £397 | £355 | £340 | £355 | £374 | £397 | £416 | £386 | £476 | £397 | £346 | £348 | n/a | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.71 (62) | n/a | n/a | £490 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | £400 | £400 | £367 | £350 | £400 | £400 | £350 | £350 | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £444 | £413 | £413 | £413 | £484 | £484 | £453 | £438 | £484 | £484 | £438 | n/a | £453 | by Paddington station (title) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | n/a | n/a | n/a | £266 | n/a | n/a | £279 | n/a | n/a | n/a | £265 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £280 | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| [1154509025835388096](https://www.airbnb.co.uk/rooms/1154509025835388096) | 0.94 | 3/7 | 4.77 (157) | n/a | n/a | £262 | £252 | £244 | n/a | n/a | £262 | n/a | n/a | £252 | £252 | £262 | £262 | £252 | £244 | £262 | £262 | n/a | £296 | £304 | 157 reviews, Marylebone (title); ADDED 27 Dec replacing 40810873 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | – (0) | £376 (2) | £292 (2) | £255 (4) | £299 (1) | £286 (1) | £278 (4) | £420 (2) | £384 (2) | £296 (4) | £299 (7) | £338 (6) | £397 (5) | £392 (4) | £338 (6) | £400 (5) | £397 (5) | £350 (5) | £338 (5) | £356 (4) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | – (0) | – (0) | £376 (2) | £355 (5) | £244 (9) | £370 (4) | £286 (3) | £270 (8) | £343 (4) | £384 (8) | £247 (19) | £299 (15) | £237 (16) | £355 (9) | £277 (17) | £275 (18) | £275 (12) | £288 (11) | £346 (15) | £301 (16) | £325 (12) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £1,002 (3) | £1,002 (3) | £424 (8) | £450 (15) | £326 (24) | £416 (25) | £354 (21) | £282 (19) | £372 (15) | £413 (25) | £347 (38) | £361 (34) | £296 (27) | £372 (19) | £367 (33) | £350 (33) | £309 (22) | £321 (22) | £378 (35) | £334 (37) | £345 (35) | |
| **SEG: room total (status)** | | | | £898 (not open (Booked/Booked (Check-In))) | £817 (not open (Booked)) | £693 (not bookable (min 3 on arrival)) | £979 (open) | £1,131 (open) | £1,916 (open) | £5,362 (open) | £556 (not bookable (min 3 on arrival)) | £524 (not bookable (min 3 on arrival)) | £762 (open) | £698 (open) | £754 (open) | £462 (not bookable (min 3 on arrival)) | £550 (not bookable (min 3 on arrival)) | £669 (open) | £908 (open) | £469 (not bookable (min 3 on arrival)) | £499 (not bookable (min 3 on arrival)) | £1,109 (open) | £1,154 (open) | £798 (open) | Smoobu GET /api/rates 28 Dec (live stored rate) |
| **SEG: comparable /n** | | | | – | – | – | £290 obs | £245 obs | £221 obs | £192 obs | – | – | £238 obs | £223 obs | £236 obs | – | – | £216 obs | £205 obs | – | – | £241 obs | £249 obs | £247 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | P50 / -1% | P50 / -4% | P0 / -26% | P0 / -33% | – | – | P0 / -38% | P0 / -25% | P0 / -21% | – | – | P0 / -45% | P0 / -39% | – | – | P0 / -31% | P0 / -26% | P0 / -31% | |
| SEG: pct / vs wider | | | | – | – | – | P20 / -18% | P56 / +0% | P0 / -40% | P0 / -33% | – | – | P12 / -38% | P47 / -10% | P20 / -21% | – | – | P24 / -22% | P28 / -26% | – | – | P13 / -30% | P38 / -17% | P25 / -24% | |
| SEG: pct / vs 3-bed band | | | | – | – | – | P13 / -36% | P29 / -25% | P8 / -47% | P5 / -46% | – | – | P16 / -42% | P29 / -36% | P21 / -35% | – | – | P12 / -41% | P15 / -42% | – | – | P6 / -36% | P22 / -25% | P14 / -28% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 28 Dec | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Sun 10 Jan (6n) | Mon 4 Jan–Mon 11 Jan (7n) | Tue 5 Jan–Thu 7 Jan (2n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Thu 28 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Tue 2 Feb–Sat 6 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Sat 13 Feb–Wed 17 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Sun 18 Apr–Sat 24 Apr (6n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | n/a | n/a | £349 | £314 | £311 | £390 | £343 | £368 | £417 | £450 | n/a | n/a | n/a | n/a | £410 | £390 | £450 | £450 | £427 | n/a | n/a | £438 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | £400 | £367 | £327 | £321 | £408 | £347 | £367 | £408 | £391 | £351 | £391 | £351 | £351 | £351 | £331 | £391 | n/a | n/a | £516 | £509 | £521 | n/a | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (15) | n/a | n/a | £383 | £366 | £364 | £400 | £375 | £383 | £400 | £400 | £383 | £400 | £383 | £383 | £383 | £375 | £400 | £400 | £375 | n/a | n/a | £383 | £570 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.84 (38) | n/a | n/a | n/a | n/a | n/a | n/a | £404 | £404 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £664 | £673 | £698 | n/a | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £554 | £572 | £591 | £630 | £575 | £517 | £517 | £511 | n/a | n/a | n/a | n/a | n/a | £551 | n/a | added 18 Nov |
| **Kept median (n)** | | | | – (0) | £400 (1) | £367 (3) | £327 (3) | £321 (3) | £400 (3) | £361 (4) | £376 (4) | £412 (4) | £425 (4) | £383 (3) | £400 (3) | £383 (3) | £383 (3) | £396 (4) | £382 (4) | £400 (3) | £425 (2) | £401 (2) | £590 (2) | £591 (2) | £521 (5) | £570 (1) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | – (0) | £415 (2) | £383 (7) | £366 (7) | £364 (7) | £400 (7) | £385 (8) | £383 (9) | £405 (8) | £400 (9) | £396 (8) | £405 (8) | £396 (8) | £383 (9) | £367 (10) | £375 (11) | £395 (8) | £400 (7) | £428 (4) | £430 (6) | £430 (6) | £439 (10) | £543 (3) | |
| **P05: room total (status)** | | | | £2,723 (not open (Blocked/Booked (Check-In))) | £920 (not open (Booked)) | £937 (open) | £1,914 (open) | £2,256 (open) | £618 (not bookable (min 3 on arrival)) | £1,319 (open) | £1,011 (open) | £675 (open) | £758 (not open (Booked)) | £1,219 (open) | £815 (not bookable (min 3 on arrival)) | £1,162 (open) | £1,036 (open) | £1,014 (open) | £1,351 (open) | £675 (not bookable (min 3 on arrival)) | £662 (not bookable (min 3 on arrival)) | £1,535 (open) | £1,662 (open) | £1,636 (open) | £1,211 (open) | £3,737 (SOLD 28 Dec, Airbnb) | Smoobu GET /api/rates 28 Dec (live stored rate) |
| **P05: comparable /n** | | | | – | – | £304 obs | £291 obs | £274 obs | – | £301 obs | £323 obs | £356 obs | – | £376 obs | – | £361 obs | £345 obs | £354 obs | £342 obs | – | – | £394 obs | £423 obs | £417 obs | £428 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | – | P0 / -17% | P0 / -11% | P0 / -15% | – | P0 / -17% | P0 / -14% | P0 / -14% | – | P33 / -2% | – | P33 / -6% | P0 / -10% | P25 / -11% | P25 / -11% | – | – | P50 / -2% | P0 / -28% | P0 / -29% | P20 / -18% | – | |
| P05: pct / vs wider | | | | – | – | P14 / -21% | P14 / -21% | P14 / -25% | – | P12 / -22% | P22 / -16% | P25 / -12% | – | P38 / -5% | – | P38 / -9% | P33 / -10% | P50 / -4% | P45 / -9% | – | – | P25 / -8% | P17 / -2% | P33 / -3% | P30 / -2% | – | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 28 Dec | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Tue 5 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Sun 3 Jan–Fri 8 Jan (5n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Tue 5 Jan–Thu 7 Jan (2n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Sun 10 Jan–Fri 15 Jan (5n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Wed 13 Jan–Sat 16 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Mon 18 Jan–Thu 21 Jan (3n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Fri 29 Jan–Mon 1 Feb (3n) | Sun 7 Feb–Wed 10 Feb (3n) | Fri 12 Feb–Mon 15 Feb (3n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | n/a | n/a | £296 | £272 | £253 | £272 | n/a | £296 | £296 | £296 | n/a | £296 | £256 | £296 | £296 | £286 | £292 | n/a | £316 | £316 | £292 | n/a | £316 | n/a | n/a | £445 | £441 | £397 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (188) | n/a | n/a | £295 | n/a | n/a | £262 | n/a | £278 | £278 | £278 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £267 | £282 | £282 | n/a | n/a | £282 | £282 | £282 | n/a | £322 | £267 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | n/a | n/a | £262 | £237 | £218 | n/a | £210 | £262 | £262 | £262 | n/a | n/a | £222 | £262 | £262 | £251 | n/a | n/a | n/a | £306 | £281 | n/a | £306 | £306 | £281 | £410 | £406 | £362 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | n/a | £512 | £362 | £317 | £280 | £267 | £246 | £288 | £288 | £338 | £300 | £288 | £250 | £288 | £288 | n/a | £367 | £417 | £438 | £438 | £417 | £417 | £438 | £438 | £417 | £367 | n/a | £400 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | n/a | £257 | £252 | £221 | n/a | £208 | £180 | n/a | £232 | £232 | £208 | £232 | £192 | £232 | n/a | n/a | £254 | £268 | n/a | £423 | £381 | £336 | £360 | £374 | n/a | £410 | £406 | £362 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.75 (16) | n/a | £510 | £285 | £250 | £222 | £240 | £206 | £270 | £270 | £270 | n/a | £270 | £252 | £270 | £315 | £330 | £330 | £330 | £360 | £360 | £330 | n/a | £360 | n/a | £330 | £330 | £330 | £330 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | n/a | n/a | £262 | £242 | £225 | £242 | £198 | £262 | £262 | n/a | n/a | £262 | £225 | £262 | £262 | £242 | £242 | £242 | £262 | £262 | £242 | £242 | £262 | £262 | £242 | £342 | £342 | £342 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.4 (68) | n/a | n/a | £112 | £118 | n/a | £127 | n/a | £141 | £141 | n/a | n/a | n/a | n/a | £126 | £141 | n/a | n/a | n/a | £141 | n/a | n/a | n/a | £141 | £141 | £141 | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £150 | n/a | n/a | £150 | £123 | £150 | £150 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £160 | n/a | n/a | n/a | n/a | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £170 | n/a | n/a | n/a | £174 | £127 | £148 | £152 | £198 | n/a | n/a | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.6 (45) | n/a | £382 | £190 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £195 | £164 | £173 | £173 | £178 | £207 | n/a | £173 | n/a | n/a | £187 | £181 | £181 | £223 | £230 | £232 | £239 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | £270 | n/a | n/a | n/a | £270 | n/a | n/a | n/a | n/a | £270 | n/a | n/a | n/a | £270 | £270 | n/a | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | – (0) | £446 (4) | £262 (9) | £242 (7) | £225 (5) | £242 (7) | £206 (5) | £270 (7) | £266 (10) | £270 (7) | £254 (2) | £262 (7) | £224 (8) | £262 (10) | £262 (8) | £251 (5) | £254 (7) | £268 (5) | £276 (8) | £316 (7) | £292 (7) | £242 (5) | £276 (12) | £270 (9) | £262 (8) | £367 (7) | £342 (7) | £352 (8) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £734 (3) | £389 (9) | £252 (32) | £234 (30) | £242 (24) | £244 (28) | £221 (27) | £260 (30) | £262 (25) | £288 (23) | £266 (28) | £247 (38) | £224 (42) | £242 (40) | £237 (38) | £267 (33) | £267 (37) | £253 (44) | £266 (36) | £298 (30) | £267 (47) | £236 (43) | £260 (39) | £260 (41) | £267 (41) | £265 (45) | £325 (38) | £300 (43) | |
| **P11: room total (status)** | | | | £648 (not open (Booked)) | £572 (not open (Booked)) | £290 (open) | £442 (open) | £741 (open) | £441 (open) | £1,062 (open) | £298 (open) | £299 (open) | £322 (not bookable (min 3 on arrival)) | £468 (open) | £288 (open) | £719 (open) | £286 (open) | £287 (open) | £460 (open) | £499 (open) | £467 (open) | £321 (not bookable (min 3 on arrival)) | £369 (not bookable (min 3 on arrival)) | £530 (open) | £462 (open) | £330 (not bookable (min 3 on arrival)) | £358 (not bookable (min 3 on arrival)) | £598 (open) | £563 (open) | £633 (open) | £584 (open) | Smoobu GET /api/rates 28 Dec (live stored rate) |
| **P11: comparable /n** | | | | – | – | £241 list | £219 list | £200 list | £219 list | £196 list | £246 list | £246 list | – | £229 list | £240 list | £195 list | £239 list | £240 list | £226 list | £241 list | £229 list | – | – | £253 list | £227 list | – | – | £279 list | £265 list | £292 list | £274 list | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | – | P22 / -8% | P14 / -9% | P0 / -11% | P29 / -10% | P20 / -5% | P14 / -9% | P30 / -7% | – | P50 / -10% | P43 / -8% | P38 / -13% | P40 / -9% | P38 / -9% | P20 / -10% | P29 / -5% | P0 / -15% | – | – | P29 / -14% | P40 / -6% | – | – | P50 / +7% | P14 / -28% | P14 / -14% | P25 / -22% | |
| P11: pct / vs wider | | | | – | – | P44 / -4% | P40 / -6% | P21 / -17% | P39 / -10% | P33 / -11% | P40 / -5% | P32 / -6% | – | P29 / -14% | P45 / -3% | P29 / -13% | P47 / -1% | P53 / +1% | P18 / -15% | P27 / -10% | P34 / -10% | – | – | P34 / -5% | P40 / -4% | – | – | P59 / +5% | P51 / +0% | P39 / -10% | P44 / -9% | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 28 Dec | Mon 28 Dec–Tue 29 Dec (1n) | Tue 29 Dec–Thu 31 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Mon 4 Jan (1n) | Tue 5 Jan–Thu 7 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Mon 8 Feb–Thu 11 Feb (3n) | Fri 12 Feb–Tue 16 Feb (4n) | Mon 15 Feb–Thu 18 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | £359 | £421 | £535 | £368 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £254 | £265 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | £291 | n/a | £262 | n/a | £262 | £262 | £252 | £247 | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (29) | n/a | n/a | n/a | n/a | n/a | £110 | n/a | n/a | £127 | £128 | n/a | £135 | £130 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.78 (18) | n/a | n/a | n/a | n/a | n/a | n/a | £171 | n/a | £180 | £181 | £152 | £192 | £175 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (71) | n/a | n/a | n/a | n/a | £293 | £210 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | £280 | n/a | £280 | £280 | £280 | £280 | £280 | £270 | £265 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | n/a | n/a | £187 | £178 | £188 | £178 | £176 | £189 | £190 | £188 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.83 (12) | n/a | n/a | n/a | £292 | n/a | £292 | £292 | £292 | n/a | £292 | n/a | £273 | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | £395 | n/a | n/a | n/a | £324 | £264 | £264 | £271 | £288 | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | £274 | £304 | £304 | n/a | n/a | n/a | £317 | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.63 (19) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £252 | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | £260 | £260 | £260 | £260 | £260 | £315 | n/a | £315 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | £199 | £237 | £237 | £237 | £237 | £231 | n/a | £231 | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | £1,000 | n/a | n/a | n/a | £176 | n/a | £176 | £176 | £176 | £206 | £176 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (5) | n/a | n/a | n/a | n/a | n/a | £200 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £359 (1) | £421 (1) | £535 (1) | £330 (4) | £292 (2) | £260 (7) | £262 (7) | £286 (6) | £260 (7) | £261 (8) | £261 (6) | £253 (10) | £252 (7) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £359 (5) | £302 (6) | £304 (4) | £248 (22) | £195 (20) | £197 (60) | £198 (61) | £192 (46) | £190 (79) | £193 (80) | £205 (97) | £199 (94) | £200 (98) | |
| Wider 1-bed only (n) | | | | £330 (2) | £216 (3) | £382 (2) | £205 (13) | £169 (14) | £138 (36) | £148 (30) | £146 (23) | £145 (45) | £145 (43) | £159 (53) | £160 (57) | £169 (49) | |
| **EW13: room total (status)** | | | | £229 (not bookable (min 2 on arrival)) | £651 (not open (Booked/Booked (Check-In))) | £338 (not open (Booked)) | £604 (not open (Booked)) | £267 (not open (Blocked)) | £405 (not open (Booked)) | £480 (not open (Booked)) | £488 (not open (Booked)) | £448 (not open (Booked)) | £411 (not open (Booked)) | £604 (open) | £825 (open) | £596 (open) | Smoobu GET /api/rates 28 Dec (live stored rate) |
| **EW13: comparable /n** | | | | – | – | – | – | – | – | – | – | – | – | £195 obs | £186 obs | £193 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | P33 / -25% | P10 / -27% | P43 / -23% | |
| EW13: pct / vs wider | | | | – | – | – | – | – | – | – | – | – | – | P47 / -5%; 1-bed +22% | P44 / -6%; 1-bed +16% | P48 / -3%; 1-bed +14% | |
| **EW19: room total (status)** | | | | £346 (not open (booked or blocked in Smoobu)) | £736 (not open (Booked)) | £341 (open) | £605 (not open (Booked)) | £213 (not open (Booked)) | £412 (not open (Booked)) | £472 (not open (Booked)) | £480 (not open (Booked)) | £472 (not open (Booked)) | £466 (not open (Booked)) | £737 (not open (Booked)) | £1,005 (not open (Booked)) | £725 (not open (Booked)) | Smoobu GET /api/rates 28 Dec (live stored rate) |
| **EW19: comparable /n** | | | | – | – | £396 obs | – | – | – | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | – | – | P0 / -26% | – | – | – | – | – | – | – | – | – | – | |
| EW19: pct / vs wider | | | | – | – | P75 / +30%; 1-bed +4% | – | – | – | – | – | – | – | – | – | – | |

### EW4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 28 Dec | Mon 28 Dec–Tue 29 Dec (1n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Differentiators |
|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | £383 | £559 | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | £341 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (29) | n/a | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.78 (18) | n/a | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (71) | n/a | n/a | £333 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.83 (12) | n/a | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.63 (19) | n/a | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | £1,000 | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (5) | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £383 (1) | £559 (1) | £337 (2) | |
| Wider: 1 bed, ≥10 reviews, ≤1.0 km (n) | | | | £394 (4) | £394 (4) | £292 (10) | |
| **EW13@4: room total (status)** | | | | £229 (not bookable (min 2 on arrival)) | £338 (not open (Booked)) | £267 (not open (Blocked)) | Smoobu GET /api/rates 28 Dec (live stored rate) |
| **EW13@4: comparable /n** | | | | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13@4: pct / vs kept | | | | – | – | – | |
| EW13@4: pct / vs wider | | | | – | – | – | |
| **EW19@4: room total (status)** | | | | £346 (not open (booked or blocked in Smoobu)) | £341 (open) | £213 (not open (Booked)) | Smoobu GET /api/rates 28 Dec (live stored rate) |
| **EW19@4: comparable /n** | | | | – | £426 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19@4: pct / vs kept | | | | – | P0 / -24% | – | |
| EW19@4: pct / vs wider | | | | – | P75 / +8%; 1-bed -24% | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 28 Dec | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Fri 8 Jan (4n) | Fri 8 Jan–Tue 12 Jan (4n) | Fri 8 Jan–Wed 13 Jan (5n) | Sat 9 Jan–Wed 13 Jan (4n) | Thu 21 Jan–Sun 24 Jan (3n) | Thu 21 Jan–Sun 31 Jan (10n) | Fri 22 Jan–Tue 26 Jan (4n) | Mon 25 Jan–Thu 28 Jan (3n) | Tue 26 Jan–Fri 29 Jan (3n) | Wed 27 Jan–Fri 29 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.75 (28) | n/a | n/a | £296 | £296 | £296 | n/a | n/a | £296 | £266 | £296 | £296 | £296 | £296 | Superhost |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.62 (42) | n/a | n/a | n/a | n/a | n/a | £283 | n/a | n/a | n/a | n/a | £302 | £304 | £328 | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | n/a | £266 | £257 | n/a | n/a | n/a | £279 | £223 | £264 | n/a | n/a | £288 | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | £421 | £403 | £403 | £392 | £403 | £583 | n/a | £565 | £583 | n/a | n/a | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | n/a | £343 | £398 | n/a | n/a | n/a | £340 | £450 | £339 | £338 | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | £450 | £439 | £443 | £419 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.68 (31) | n/a | n/a | £214 | £202 | £217 | n/a | n/a | £303 | n/a | £285 | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | £300 | £285 | £288 | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £311 | £312 | £312 | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (61) | n/a | n/a | £214 | £205 | £205 | £200 | £205 | £214 | £190 | n/a | £214 | £214 | £230 | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| [1334694419968887033](https://www.airbnb.co.uk/rooms/1334694419968887033) | 0.49 | 2/5 | 4.68 (56) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £294 | £259 | £290 | n/a | £294 | £302 | Luxury 2-bed (title); ADDED 22 Dec replacing 854346637654279747 (page HTTP 410 = inactive) |
| [1445115792508046593](https://www.airbnb.co.uk/rooms/1445115792508046593) | 0.88 | 2/6 | 4.68 (19) | n/a | £476 | £287 | £285 | £286 | £274 | £270 | £328 | n/a | £298 | £276 | £300 | £324 | Superhost, 2 bath, Marylebone (title); ADDED 27 Dec replacing 1700204078606711134 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £476 (1) | £287 (7) | £290 (8) | £298 (8) | £284 (6) | £278 (4) | £296 (7) | £259 (5) | £296 (7) | £302 (7) | £300 (7) | £302 (7) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £576 (4) | £483 (18) | £266 (64) | £278 (64) | £274 (71) | £268 (73) | £268 (81) | £296 (67) | £308 (66) | £296 (77) | £268 (97) | £295 (80) | £307 (68) | |
| **P06: room total (status)** | | | | £930 (not open (Booked)) | £791 (not open (Booked)) | £645 (open) | £849 (open) | £836 (open) | £1,079 (open) | £865 (open) | £812 (open) | £2,464 (open) | £1,052 (open) | £692 (open) | £665 (open) | £422 (not bookable (min 3 on arrival)) | Smoobu GET /api/rates 28 Dec (live stored rate) |
| **P06: comparable /n** | | | | – | – | £228 obs | £215 obs | £212 obs | £211 obs | – | £270 obs | £221 obs | £254 obs | £260 obs | £263 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | – | P29 / -21% | P25 / -26% | P12 / -29% | P17 / -26% | – | P14 / -9% | P20 / -14% | P0 / -14% | P14 / -14% | P14 / -12% | – | |
| P06: pct / vs wider | | | | – | – | P34 / -14% | P30 / -23% | P28 / -22% | P32 / -21% | – | P42 / -9% | P27 / -28% | P40 / -14% | P47 / -3% | P44 / -11% | – | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 28 Dec | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Mon 11 Jan–Fri 15 Jan (4n) | Thu 14 Jan–Sat 16 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | n/a | n/a | n/a | £178 | £178 | £151 | £178 | £252 | n/a | £252 | £252 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a | n/a | £278 | £302 | £278 | £251 | £278 | £278 | £278 | n/a | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (21) | n/a | £334 | £284 | £284 | £284 | £265 | n/a | £284 | n/a | £284 | £284 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | n/a | £248 | £248 | £248 | £221 | £248 | £248 | n/a | n/a | £248 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | £302 | £248 | £248 | £248 | £221 | n/a | £248 | £248 | £248 | £248 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.73 (30) | n/a | n/a | £264 | n/a | n/a | n/a | n/a | £264 | £264 | £264 | £264 | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | £308 | n/a | £308 | £308 | £308 | £308 | £308 | £308 | £308 | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (24) | n/a | £206 | n/a | £203 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 4.96 (25) | n/a | n/a | n/a | £225 | n/a | £200 | n/a | n/a | £225 | £200 | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (18) | n/a | n/a | n/a | £259 | £259 | £240 | £259 | £259 | £259 | £259 | £259 | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.59 (17) | n/a | £174 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | – (0) | £302 (5) | £264 (5) | £248 (9) | £259 (7) | £230 (8) | £259 (5) | £262 (8) | £262 (6) | £259 (7) | £262 (8) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £312 (1) | £302 (9) | £226 (17) | £242 (19) | £206 (22) | £194 (27) | £248 (17) | £226 (27) | £242 (18) | £200 (23) | £248 (22) | |
| **P14: room total (status)** | | | | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £2,144 (open) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 4 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | £1,072 (not bookable (min 3 on arrival)) | Smoobu GET /api/rates 28 Dec (live stored rate) |
| **P14: comparable /n** | | | | – | – | – | – | – | £536 room | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | P100 / +132% | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | P96 / +177% | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 28 Dec | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Tue 5 Jan–Thu 7 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Wed 27 Jan–Fri 29 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.43 (23) | n/a | n/a | £142 | £142 | £148 | £156 | £176 | £176 | £176 | n/a | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.9 (58) | n/a | n/a | n/a | n/a | £182 | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | n/a | £235 | £194 | n/a | £194 | £194 | n/a | £194 | £194 | n/a | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.86 (95) | n/a | n/a | £162 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.69 (70) | n/a | n/a | n/a | n/a | £132 | £144 | £168 | £176 | £176 | £181 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.43 (175) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.74 (34) | n/a | n/a | n/a | n/a | n/a | n/a | £152 | £165 | £152 | n/a | none listed |
| **Kept median (n)** | | | | – (0) | £235 (1) | £162 (3) | £142 (1) | £165 (4) | £156 (3) | £168 (3) | £176 (4) | £176 (4) | £181 (1) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | – (0) | £237 (5) | £110 (7) | £124 (7) | £129 (11) | £142 (10) | £150 (13) | £165 (11) | £152 (11) | £163 (8) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (no bot-check bypass). P11 is compared at list (Smoobu × 1.15 + £149 ÷ n). SEG Booking.com rates and the 3–24 Jan cancellation fee or payout are NOT CHECKED.
- **P05 18–24 Apr:** what the 15% layer is (early bird or another rule) and what the £120 in the Smoobu amount beyond room + cleaning is: both NOT CHECKED. Comps that far out are thin (kept n 1, wider n 3) and are whatever is still bookable today. The Smoobu price at the moment of booking is assumed equal to today's stored rate (PriceLabs had not refreshed since 27 Dec 20:00:09Z).
- **EW13 3 Jan:** who made the 27 Dec Smoobu block and why, and why PriceLabs moved it from £200 to £267: NOT CHECKED. **P05 29 Dec block:** who made it: NOT CHECKED.
- **SEG DSO before Reyhan's −5%:** only the −4% on 12 Jan is known (27 Dec reason). The +£79 revert value is an estimate.
- **P11 8–9 Jan:** the DSO before the 25 Dec −10% save is still NOT CHECKED. P11 −5% values assume the −10% DSO is still the only DSO on 3–14 Jan.
- **Own card not returned:** P06 9–13 Jan; EW13 28–29 Dec (blocked by min 2; estimate only).
- **Thin samples:** EW13 tonight kept n 1, wider n 5; EW19 30 Dec wider n 4; SEG kept n 1 on 3–10 and 3–24 Jan; P05 Valentine kept n 2; P11 8–11 Jan kept n 2.
- **Survivor bias:** comps are whatever is still bookable on 28 Dec. This matters most for EW13 tonight and P05 April.
- **Estimates:** all £ impacts are list room, before channel layers and stay discounts. The P05 4–9 Jan figure is exact from the reason. The other P05 / P11 / EW13 / SEG figures rescale today's prices by the DSO step. Card checks use k = 0.81 (P05) / 0.90 (P05 4-night Feb) taken from today's own cards.
- **Not covered:** P17 has no PriceLabs / Smoobu listing in this account. P11, P14 and P17 have no own Airbnb pin. Whether Airbnb comp prices include VAT: NOT CHECKED. PriceLabs Competitor Listings are not enabled, so RGI cannot be measured.
