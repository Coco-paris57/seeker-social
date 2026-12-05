## Occupancy & performance

**Portfolio, last 30 nights (5 Nov–4 Dec 2026), 14 units with Smoobu history:** 204 n, £38,593.06, occupancy 48.6%, ADR £189.18, RevPAR £91.89 (`reports/2026-12-05/kpi_pack.json` `portfolio_last30`; my night-by-night recount from the live Smoobu pull gives the same 204 n / £38,593.06). Room revenue only (Smoobu basePrice; cleaning excluded). The pack is handback-aware for P12; no P12 night in this window is after 13 Dec, so both views give the same figure.
- **Reconciliation to yesterday (4 Nov–3 Dec, 206 n / £38,450.89):**
  - 4 Nov leaves: −9 booked (P01 £152.13, P04 £131.06, P05 £347.85, P06 £177.83, P08 £135.32, P10 £105.96, P11 £146.80, P13 £149.68, P20 £183.41 = £1,530.04).
  - 4 Dec enters: +7 booked (P04 £115.35, P05 £481.14, P06 £256.27, P11 £210.50, P12 £255.51, P13 £179.15, P20 £174.27 = £1,672.19). Only P14 lapsed unsold on 4 Dec (below).
  - 206 − 9 + 7 = **204**. £38,450.89 − £1,530.04 + £1,672.19 = £38,593.04 against **£38,593.06** (2p from per-night proration rounding).

**Last 365 nights (5 Dec 2025–4 Dec 2026):** 2,293 n, £426,257.40, occupancy 48.3%, ADR £185.90, RevPAR £89.83 (kpi_pack `portfolio_last365`). Yesterday 2,289 n / £425,070.75.
- 4 Dec 2025 leaves −2 n (P02 £91.19, P12 £279.00 = £370.19). 4 Dec 2026 enters +6 n (£1,556.84; P04's £115.35 is not counted because P04 last365 is null in the pack). 2,289 − 2 + 6 = **2,293**; £425,070.75 − £370.19 + £1,556.84 = **£426,257.40** (exact).

**Smoobu is the truth for everything forward.** Live GET `/api/reservations` (guest, reference and party-size fields dropped) and GET `/api/rates`, pulled **5 Dec 07:04:28Z** (rates extended to 4 Feb at 07:05:24Z). Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ05/`.
- Pagination fault, ninth day: the full pull returned 905 rows / 903 unique ids. Month pulls recovered the same 2 records as before (P09 26–27 Jun; P11 26–29 Jun 2026), both outside every window.
- 729 reservation rows on mapped units against 727 in `data/snapshots/2026-12-05/reservations.csv`. The two differences are P12 Booking.com 30 Nov–4 Dec 2025 (£557.83) and P02 Booking.com 1–3 Dec 2025 (£141.40). My pull keeps both; the CSV drops them because they have left the 365-day window. No other difference. This confirms the Dispatcher's 727 (+1 new, −1 Nov-2025 P12 row).
- Reservations and `/api/rates` agree on every unit-night in the next 60 in **both** P12 views (0 mismatches).

### P12 Mile End: second post-handback sale, and what changed since 4 Dec 07:21Z
**Smoobu on P12 since 4 Dec 07:21Z: one new reservation and nothing else.**
- No block was re-added. The handback "Blocked channel" record (14 Dec 2026–29 Jun 2029) is still `cancellation`, last modified 3 Dec 18:55:26, unchanged. No other P12 record changed.
- Min stays on open nights: unchanged. Availability: only 7–14 Dec went from available to unavailable (the new stay).
- Prices on the open nights rose. 15–27 Dec was £3,436 at 4 Dec 07:21Z and is **£3,879** now (+£443, +12.9%): 265 / 263 / 273 / 297 / 301 / 277 / 308 / 304 / 312 / 312 / 311 / 326 / 330, min 3 (26–27 Dec min 2). 6 Jan–1 Feb went from £5,374 to £5,639 (+£265).
- PriceLabs `get_user_logs` (listing 2699998, 3–5 Dec): **no user change on P12 since 3 Dec 18:14:56Z** (Reyhan's base 284 → 299). The last push was 5 Dec 00:10:06Z (kpi_pack `settings.last_push`). The cause of the price rise is NOT CHECKED (pricelabs agent).
- Whether Airbnb is still closed for P12 from 13 Dec: NOT CHECKED here, because Smoobu's API does not show per-channel closure (channel agent).
- **P12 handback status: still unconfirmed** (a-p12-handback-0412). Policy says last night 13 Dec. Smoobu has sold P12 past that date twice since the block was removed.

**New stay: P12 Booking.com, 7–15 Dec (8 n), made 4 Dec 13:27 (modified 13:29:25). Lead time 3 days.**
- Room £1,512.23 = **£189.03/n**. Smoobu VAT element £252.04 is *included in* the room price, so ex-VAT = £1,260.19 = **£157.52/n**, equal to the PriceLabs `ADR` 157.52 on 7–14 Dec in `data/snapshots/2026-12-05/raw/prices_2699998.json`. Cleaning £150; total £1,662.23; commission £249.33 = 15.0% of total, so no booster above 15%.
- **Nights:** 7–13 Dec (7 n, prorated £1,323.20) are inside the managed period under policy. **14 Dec (1 n, £189.03) is after the 13 Dec handback.** This is the second post-handback sale, after 28 Dec–6 Jan.
- **Price at booking.** The Smoobu rate on 4 Dec 07:21Z was 238 / 235 / 244 / 246 / 273 / 281 / 240 / 222 = **£1,979**, equal to PriceLabs `user_price` / `booked_price` at the 3 Dec 18:14:59Z refresh (`data/snapshots/2026-12-04/raw/prices_2699998.json`). The PriceLabs log shows no P12 change between then and the booking. The exact Smoobu rate at 13:27 is NOT CHECKED, because there was no read at that minute and any engine push between 07:21Z and 13:27Z cannot be seen.

| Against (8 n) | Amount | Paid (VAT incl) ratio | Ex-VAT ratio | Gap (paid basis) |
|---|---|---|---|---|
| Smoobu 4 Dec 07:21Z (= PriceLabs user_price 3 Dec 18:14:59Z) | £1,979 | **0.764×** | 0.637× | £466.77 |
| PriceLabs `price` 3 Dec 18:14:59Z | £2,085 | 0.725× | 0.604× | £572.77 |
| Booking.com Standard, computed ceil(Smoobu × 1.15) per night | £2,279 | 0.664× | 0.553× | £766.77 |
| Weekly plan, Standard × 0.85 (policy 15% for 7+ n) | £1,937.15 | **0.781×** | 0.651× | £424.92 |
| NR Weekly plan, Standard × 0.82 | £1,868.78 | 0.809× | 0.674× | £356.55 |

- After the weekly discount, the room paid is 21.9% below the expected Weekly rate (£424.92). Per policy, this is the size of the stacked Booking.com promotions, not "unexplained".
- Not checked (channel agent): which plan and promotions applied (Last Minute at 3 days lead is possible), and the live Booking.com plan prices.
- PriceLabs today (00:10Z refresh) shows the booked nights 7–14 Dec at `price` £2,439 (292–349/n), about 15% above the 3 Dec values. These are booked nights, so the rise has no revenue effect.

**P12 forward numbers, both views (Smoobu 5 Dec 07:04Z):**

| View | Next 30 (5 Dec–3 Jan) | Next 60 (5 Dec–2 Feb) | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (policy: last night 13 Dec)** | **9/9 = 100.0%, £1,834.23** | 9/9, £1,834.23 | stays 5–13 Dec: **9 n / £1,834.23 vs 9 n / £1,725.84 = 0 n / +£108.39 / +6.3%** | n/a (no managed nights after 13 Dec) |
| **Continuing unit** | **17/30 = 56.7%, £3,464.53** | **19/60 = 31.7%, £3,876.33** | 17 n / £3,464.53 vs 27 n / £5,638.86 = **−10 n / −£2,174.33 / −38.6%** | 19 n / £3,876.33 vs 56 n / £9,587.37 = **−37 n / −£5,711.04 / −59.6%** |

- Sources:
  - Handback-aware pace: `rm.metrics.on_the_books` on `data/snapshots/2026-12-05/reservations.csv`.
  - Continuing pace: equals kpi_pack `pace_30` / `pace_90` for P12.
  - kpi_pack `forward_occ_30` for P12 is 1.0, which matches the handback-aware view. PriceLabs occupancy including blocks is 57%.
- **Change since yesterday:**
  - Handback-aware: 3/10 (30.0%) → **9/9 (100%)**. Seven nights (7–13 Dec) sold. 4 Dec (booked, £255.51) left the window. STLY fell from 10 n / £2,004.84 to 9 n / £1,725.84 because 4 Dec 2025 (£279.00) left. Pace moved from −61.8% to **+6.3%**.
  - Continuing: 9/30 → **17/30**. That is +8 nights (7–14 Dec), −1 for the 4 Dec roll-off, and +1 for 3 Jan entering (booked, 28 Dec–6 Jan stay). Pace30 moved from −65.2% to −38.6%.
- **Class:**
  - **Handback-aware: Compressed** by rule, because forward occupancy is 100% (≥ 85%). Note that this is 9 nights of inventory.
  - **Continuing: Soft** (forward 56.7% < 60%; pace −38.6%).

### Eagle Wharf 13 also took a new stay overnight (unmapped; see the Eagle Wharf section)
Smoobu 3593000: **Airbnb 8–15 Dec (7 n), made 4 Dec 11:10 (modified 11:48:35), room £995.04 = £142.15/n**, cleaning £150, commission £177.48. Lead time 4 days.
- **Odd labels:** the record is live (`type` "modification of booking"), but its price elements are labelled "Cancellation Host Fee" (£177.48) and "Cancellation Payout" (£967.56). Why: NOT CHECKED.
- **Paid vs Smoobu 4 Dec 07:21Z** (191 / 194 / 210 / 224 / 222 / 175 / 167 = £1,383): 0.719×. After a 15% weekly discount (£1,175.55): 0.846×.
- This contradicts the Dispatcher's "unmapped counts unchanged" for 13. Yesterday 13 had 1 live reservation plus 1 block; today it has **2 live reservations** plus the block.
- It is also evidence for t-ew13-airbnb-0412: Airbnb sold 13 for 8–15 Dec on the morning of 4 Dec (channel agent to confirm the listing state).

### Forward occupancy (Smoobu, handback-aware per policy)
**Booked next 30 (5 Dec–3 Jan): 117 of 195 non-blocked nights = 60.0%, £32,188.72 room revenue.** Yesterday 115/197 = 58.4%, £31,765.37.
**Booked next 60 (5 Dec–2 Feb): 120/375 = 32.0%, £33,248.24.** Yesterday 120/377 = 31.8%, £33,597.23.
**Continuing view (P12 inventory after 13 Dec counted, all else equal): next 30 125/216 = 57.9%, £33,819.03; next 60 130/426 = 30.5%, £35,290.34.** Yesterday 121/217 (55.8%) / £33,000.75 and 129/427 (30.2%) / £35,450.30.
- **Excluded:**
  - Blocked on purpose (policy): P02, P03, P07.
  - Handed back: P08, P09 and P10 fully; P12 after 13 Dec in the policy view; P01 after 20 Dec.
  - Blocks: P01 to 20 Dec (no inventory in either window); P06 from 13 Dec.
- **Reconciling next 30, handback-aware (115/197 → 117/195):**
  - 4 Dec leaves: −7 booked (P04 £115.35, P05 £481.14, P06 £256.27, P11 £210.50, P12 £255.51, P13 £179.15, P20 £174.27 = £1,672.19) and −8 inventory (those 7 plus P14, which was open).
  - 3 Jan enters: +2 booked (P04 £134.59, P05 £637.74 = £772.33) and +6 inventory (also P11, P13, P14 and P20, all open; P12 3 Jan is a handback night).
  - Night-by-night diff of 5 Dec–2 Jan against yesterday's pull: **the only change is P12 7–13 Dec, open → booked at £189.03/n (+7 n / +£1,323.20).** P12 14 Dec is booked too, but it is a handback night in this view.
  - 115 − 7 + 2 + 7 = **117**; 197 − 8 + 6 = **195**. £31,765.37 − £1,672.19 + £772.33 + £1,323.20 = £32,188.71 against **£32,188.72** (1p rounding).
- **Reconciling next 60, handback-aware (120/377 → 120/375):** 4 Dec leaves −7 booked / −8 inventory / −£1,672.19. 2 Feb enters 0 booked / +6 inventory. The P12 stay adds +7 / +£1,323.20. 120 − 7 + 7 = **120**; 377 − 8 + 6 = **375**; £33,597.23 − £1,672.19 + £1,323.20 = **£33,248.24** (exact).
- **Reconciling the continuing view:**
  - Next 30: 121 − 7 + 3 (P04, P05, P12 on 3 Jan; P12 £205.90) + 8 (P12 7–14 Dec) = **125**. Inventory 217 − 8 + 7 = **216**. £33,000.75 − £1,672.19 + £978.23 + £1,512.23 = £33,819.02 against **£33,819.03**.
  - Next 60: 129 − 7 + 8 = **130**. Inventory 427 − 8 + 7 = **426**. £35,450.30 − £1,672.19 + £1,512.23 = **£35,290.34** (exact).
- **Continuing − handback-aware = P12 only:** +8 booked / +21 inventory / +£1,630.31 in the next 30; +10 / +51 / +£2,042.10 in the next 60.
- kpi_pack `forward_occ_30` (P04 62.1%, P05 79.3%, P06 13.8%, P11 65.5%, P12 100%, P13 55.2%, P20 75.9%) is PriceLabs-based, with blocks in some denominators. Smoobu is the truth.

### What changed overnight (4 Dec 07:21Z → 5 Dec 07:04Z)
- **Mapped units: 1 new booking** (P12 Booking.com 7–15 Dec, £1,512.23). **Cancellations: 0. New blocks: 0. Blocks removed: 0. Min-stay changes on open nights: 0.** No existing record changed.
- **Unmapped: 1 new booking** (Eagle Wharf 13 Airbnb 8–15 Dec, £995.04). No other change on 13, 19 or Scott Ellis records.

### Nights that lapsed unsold
**4 Dec (last night): 1 unit-night, P14 £565 (min 4, special setup), unsold.** This is a list price, not lost revenue.
**Tonight (5 Dec), open at 07:04Z: 1 unit-night, P14 £565 (min 4, special setup).** Every other unit with inventory is booked tonight, in both P12 views (P12 is in the 4–7 Dec stay).

### 7-day pickup, net of cancellations
- **Window:** bookings made 29 Nov–5 Dec to 07:04Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`); cancellations dated by `modifiedAt`. Mapped units only.
- **Gross made: 5 bookings / 29 n / £5,635.03**, all confirmed. **Cancelled in window: 0.**
- **Net, continuing view: +29 n / +£5,635.03.**
- **Net, handback-aware: +19 n / +£3,592.93.** This excludes the P12 28 Dec–6 Jan stay (9 n / £1,853.07) and the 14 Dec night of the new stay (1 n / £189.03).
- Yesterday: +19 n / +£3,823.52 continuing; +10 n / +£1,970.45 handback-aware.
- **Reconciliation, continuing:**
  - Yesterday's window (28 Nov–4 Dec) re-read today adds the new P12 stay (+8 / +£1,512.23): +27 / +£5,335.75.
  - 28 Nov leaves: P11 4–8 Dec made (−4 / −£841.99), P11 5–8 Dec cancellation (+3 / +£656.07), P13 7–10 Dec cancellation (+3 / +£485.20).
  - 5 Dec to 07:04Z enters nothing.
  - 27 − 4 + 3 + 3 = **+29**; £5,335.75 − £841.99 + £656.07 + £485.20 = **£5,635.03** (exact).
- **Reconciliation, handback-aware:** +10 / £1,970.45, plus P12 7–13 Dec (+7 / +£1,323.20), minus the 28 Nov items above (+2 / +£299.28), gives **+19 / +£3,592.93** (exact).

| Ref | Made 29 Nov–5 Dec (n / £) | Cancelled in window | Net n / £ |
|---|---|---|---|
| P04 | 7 / £782.59 (16–20 Dec, 24–27 Dec) | — | +7 / +£782.59 |
| P05 | 5 / £1,487.14 (6–11 Feb) | — | +5 / +£1,487.14 |
| P12 | 17 / £3,365.30 (7–15 Dec £1,512.23; 28 Dec–6 Jan £1,853.07) | — | **+17 / +£3,365.30 continuing; +7 / +£1,323.20 handback-aware** |
| P11 | 0 (28 Nov booking aged out) | — (28 Nov cancellation aged out) | 0 (was +1 / +£185.92) |
| P13 | 0 | — (28 Nov cancellation aged out) | 0 (was −3 / −£485.20) |
| P01, P02, P06, P07, P08, P09, P10, P14, P20 | 0 | — | 0 |

- kpi_pack `pickup_7d` (gross, confirmed) agrees: P04 2 / 7 / £782.59; P05 1 / 5 / £1,487.14; P12 2 / 17 / £3,365.30 (continuing basis).

### Pace vs STLY, other units
- **P01, P04, P05, P06, P11, P13, P14, P20: UNKNOWN: no STLY.** None has a booking made on or before 5 Dec 2025 for the STLY window; kpi_pack STLY 0 means missing history.
- OTB next 30 (Smoobu = kpi_pack `pace_30` otb): P04 19 n / £2,353.35; P05 24 / £13,374.10; P06 5 / £1,204.87; P11 20 / £4,836.15; P13 17 / £3,433.99; P20 23 / £5,152.03.
- P02: kpi_pack 0 vs STLY 15 n / £1,654.32. Blocked on purpose, not assessed.

### 18 Oct base rises: running effect, recomputed with the new P12 stay
**Method (unchanged):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room revenue (`total_gbp`), from the live pull.

**How the new P12 stay is treated:**
- Its **7–13 Dec nights (7 n, £1,323.20) are counted in every view.** They are inside the managed period, and they re-sell nights freed by the 7–14 Dec stay cancelled on 27 Nov, which is already counted as a minus.
- Its **14 Dec night (1 n, £189.03) is counted only in the continuing view.** It is post-handback inventory.
- Caveat: it was booked after the second P12 base rise (284 → 299 on 3 Dec) and Reyhan's 3 Dec overrides, so it is not a clean read on the 18 Oct rise.

**Results:**
- **Raised group (P01, P05, P06, P09, P11, P12), all stays incl. P06 reopened nights and both P12 post-handback stays: +57 n / +£14,115.59.** Yesterday +49 / +£12,603.36. The +8 / +£1,512.23 is exactly the new stay.
  - Made: 38 stays / 152 n / £33,342.46. Cancelled: 18 / 95 n / £19,226.87.
- **Like-for-like (excluding the 5 P06 stays on reopened nights, 19 n / £4,097.07):**
  - **Handback-aware: +28 n / +£7,976.42.** That is yesterday's +21 / +£6,653.22 plus P12 7–13 Dec (+7 / +£1,323.20). It excludes 28 Dec–6 Jan and 14 Dec.
  - **Continuing: +38 n / +£10,018.52.** That is yesterday's +30 / +£8,506.29 plus the whole new stay (+8 / +£1,512.23).
- **Per unit:**
  - P01 0 / £0.
  - **P05 +17 / +£6,402.35** (unchanged).
  - P06 +25 / +£5,442.84 (like-for-like +6 / +£1,345.77).
  - P09 −3 / −£244.70.
  - P11 −3 / −£1,166.74.
  - **P12 continuing +21 / +£3,681.84** (was +13 / +£2,169.61). **P12 handback-aware +11 / +£1,639.74** (was +4 / +£316.54).
- **Comparison groups (all unchanged):**
  - P04 +57 n / +£7,094.93 (`total_gbp`; +£4,607.53 counting import-batch stays without basePrice as £0). No new P04 booking or cancellation.
  - P13 +24 n / +£4,219.45, but **not a comparison** (base raised 2 Dec).
  - Unraised (P02, P08, P10, P14, P20) +55 n / +£10,584.37.
- Caveats as before: markup changes, stacked promotions, Reyhan's overrides, P06 reopenings, and only 1–22 bookings per unit.

### Eagle Wharf 13 / 19 (Smoobu 3593000 / 3593001), separate, NOT in portfolio KPIs

| | Next 30 (5 Dec–3 Jan) booked / blocked / open | Next 60 (5 Dec–2 Feb) booked / blocked / open |
|---|---|---|
| Eagle Wharf 13 | **12 / 2 / 16** (yesterday 5 / 3 / 22) | 12 / 2 / 46 |
| Eagle Wharf 19 | 6 / 2 / 22 (yesterday 6 / 3 / 21) | 6 / 2 / 52 |

- **13:**
  - Changes: +7 booked (new Airbnb 8–14 Dec nights); the 4 Dec block night left; 3 Jan entered open.
  - Calendar: block 1–6 Dec; **7 Dec open alone between the block and the 8 Dec arrival, at £177 with min 3, so it is an orphan (unsellable)**. Open 15–28 Dec; booked 29 Dec–2 Jan (Airbnb, room £884.16); open from 3 Jan.
  - 27 Dec min 7 → 2 and 26 Dec min 4 → 3.
  - Smoobu prices since yesterday: 6–19 Dec (except 7 Dec, £181 → £177) up about 18–25% (e.g. 6 Dec £200 → £238, 11 Dec £224 → £274, 19 Dec £201 → £249). The cause belongs to the pricelabs agent.
- **19:**
  - Changes: the 4 Dec block night left; 3 Jan entered open.
  - Calendar: block 1–6 Dec; booked 7–12 Dec (Airbnb, room £889.92); open from 13 Dec. Prices moved ±£1–£23.
- **PriceLabs `listing_data` (Dispatcher) for 13:** occupancy next 7 86% / next 30 47%. This is consistent with 6 of the next 7 nights unavailable (5–6 Dec block, 8–11 Dec booked by the new stay); PriceLabs counts blocks as occupied.

### Scott Ellis Gardens (Smoobu / PriceLabs 3588993), apartment level, not in portfolio KPIs
- **2 live reservations (unchanged):** Airbnb 21–26 Dec (room £1,481.76) and Airbnb 26–29 Dec (room £1,180.80). The Booking.com 30 Dec–4 Jan stay was cancelled (2 Dec 19:19, room £2,238.40). The Dispatcher's "3 reservations (1 cancelled)" is the same set.
- **Next 30 (5 Dec–3 Jan): 8 booked, 5 blocked, 17 open.** Yesterday 8 / 6 / 16: the 4 Dec block night left, and 3 Jan entered open. **Next 60: 8 / 5 / 47.**
- Open runs:
  - 10–20 Dec (11 n; 10 Dec £332, min 3; **20 Dec £459 → £353**, the common 20 Dec drop).
  - **29 Dec onwards:** 29–31 Dec £703 / £683 / £683 (was £691 / £674 / £674), min 4. **NYE is still unsold.** 4 Jan £279 → £346.

### Per-property table
**Column sources:**
- Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (5 Nov–4 Dec).
- Fwd occ30: Smoobu 5 Dec 07:04Z, 5 Dec–3 Jan, non-blocked nights, handback-aware (kpi_pack `market_occ_30` in brackets).
- Pace30: as above.
- Pickup 7d: bookings made 29 Nov–5 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 83.3% | £152.13 | £126.77 | no non-blocked night (block to 20 Dec, handback after) (43%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (53%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (57%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 76.7%† | £128.51† | £98.53† | 63.3% 19/30 (29%) | UNKNOWN: no STLY | +7 / +£782.59 | Unclassifiable (60–85%, no STLY) |
| P05 | St John's Wood | 76.7% | £472.94 | £362.59 | 80.0% 24/30 (52%) | UNKNOWN: no STLY | +5 / +£1,487.14 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £211.90 | £141.27 | 62.5% 5/8 non-blocked (51%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (29%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 20.0% | £129.41 | £25.88 | handed back (53%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 60.0% | £102.69 | £61.61 | handed back (44%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 46.7% | £105.96 | £49.45 | handed back (35%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £183.01 | £103.70 | 66.7% 20/30 (49%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P12 | Mile End | 63.3% | £178.18 | £112.85 | **100% 9/9 to handback; continuing 56.7% 17/30** (46%) | **0 n / +£108.39 / +6.3% handback-aware; continuing −10 n / −£2,174.33 / −38.6%** | +7 / +£1,323.20 handback-aware; +17 / +£3,365.30 continuing | **Compressed (handback-aware: fwd ≥ 85%) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 73.3% | £134.68 | £98.77 | 60.7% 17/28 (49%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (46%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 56.7% | £185.33 | £105.02 | 76.7% 23/30 (42%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases (import-batch stays carry the Smoobu `price`).

**Classes (handback-aware):** Compressed 1 (P12); On track 0; Soft 1 (P14); Unclassifiable 11 (P01, P04, P05, P06, P11, P13, P20, P15–P19); Not classified 6 (P02, P03, P07 policy blocks; P08, P09, P10 handed back).
- **Class change: P12 Soft → Compressed (handback-aware).** On the continuing numbers P12 stays **Soft**.
- **Watch:** P13 is at 60.7% and P06 at 62.5%, both close to the 60% Soft line.
- Other forward moves are window roll only:
  - P04 19/30 unchanged.
  - P05 24/30 unchanged.
  - P06 6/9 → 5/8.
  - P11 21/30 → 20/30 (booked 4 Dec left, open 3 Jan entered).
  - P13 18/28 → 17/28.
  - P20 24/30 → 23/30.

**Next 30 and next 60, Smoobu, handback-aware (from 5 Dec):**

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 |
| P04 | 19/30 / £2,353.35 | 19/60 | 31.7% | £2,353.35 |
| P05 | 24/30 / £13,374.10 | 27/60 | 45.0% | £14,433.62 |
| P06 | 5/8 / £1,204.87 | 5/8 | 62.5% | £1,204.87 (block from 13 Dec) |
| P11 | 20/30 / £4,836.15 | 20/60 | 33.3% | £4,836.15 |
| P12 | 9/9 / £1,834.23 (continuing 17/30 / £3,464.53) | 9/9 (continuing 19/60) | 100% (31.7%) | £1,834.23 (£3,876.33) |
| P13 | 17/28 / £3,433.99 | 17/58 | 29.3% | £3,433.99 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| P20 | 23/30 / £5,152.03 | 23/60 | 38.3% | £5,152.03 |
| **Total** | **117/195 = 60.0% / £32,188.72** (continuing 125/216 = 57.9% / £33,819.03) | **120/375** (130/426) | **32.0%** (30.5%) | **£33,248.24** (£35,290.34) |

**Last 365 nights** (kpi_pack `last365`, 5 Dec 2025–4 Dec 2026). Changed since yesterday: P02, P05, P06, P11, P12, P13, P20.

| Ref | Occ | ADR | RevPAR | Revenue |
|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 |
| P02 | 77.3% | £129.92 | £100.38 | £36,638.37 |
| P05 | 63.8% | £382.91 | £244.43 | £89,217.29 |
| P06 | 41.4% | £232.60 | £96.23 | £35,122.20 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 |
| P11 | 82.5% | £174.72 | £144.09 | £52,591.47 |
| P12 | 79.2% | £194.88 | £154.30 | £56,319.42 |
| P13 | 84.1% | £156.59 | £131.71 | £48,073.62 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 10.4% | £174.29 | £18.15 | £6,622.98 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings, last 365): **unchanged from yesterday on every unit except the P12 channel split (89.5 / 10.5% → 89.6 / 10.4%).**
- P12: 76 bookings. The new stay is in; the Nov-2025 row is out. Lead 31 d, stay 4 n, Booking.com 89.6 / Airbnb 10.4% (counts both post-handback stays).
- P01: 20 bookings, lead 15 d, stay 5 n; Airbnb 79.9 / Website 13.3 / Booking.com 6.8%.
- P02: 68, 37 d, 4 n; Airbnb 54.7 / Booking.com 42.1 / Direct 3.2%.
- P04: 10, 13 d, 4 n; Airbnb 82.0 / Booking.com 18.0%.
- P05: 63, 44 d, 4 n; Airbnb 100%.
- P06: 37, 12 d, 4 n; Airbnb 76.0 / Booking.com 24.0%.
- P07: 5, 3 d, 4 n; Airbnb 100%.
- P08: 22, 15 d, 6 n; Airbnb 77.3 / Booking.com 22.7%.
- P09: 25, 18 d, 5 n; Airbnb 57.3 / Booking.com 41.2 / Direct 1.5%.
- P10: 22, 12 d, 5 n; Airbnb 69.3 / Booking.com 27.6 / Website 3.1%.
- P11: 74, 26 d, 4 n; Booking.com 55.0 / Airbnb 43.1 / Agoda 1.9%.
- P13: 86, 22 d, 3 n; Booking.com 52.1 / Airbnb 47.0 / Agoda 0.9%.
- P14: 1, 57 d, 10 n; Airbnb 100%.
- P20: 11, 8 d, 4 n; Airbnb 100%.

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 5 Dec 07:04Z. P13 is read as one calendar.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.

**Result: 1 orphan night in the next 30 (unchanged); 0 in days 31–60. Same in both P12 views.** Unmapped Eagle Wharf 13 has one more (7 Dec), reported separately above.

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| **P13** | **9 Dec** | £143 / £163 (twins; was £162 / £164), min 2 | **ORPHAN, day 4.** Single night between the 7–8 Dec block (still in Smoobu) and the 10 Dec arrival. |
| P12 (handback-aware) | none | — | Fully booked to 13 Dec. |
| P12 (continuing) | 15–27 Dec (13 n); 6 Jan–2 Feb | £3,879, min 3 (26–27 Dec min 2); £202–£222 | Not orphans. |
| P11 | 8 Dec | £277, min 1 | Single night, sellable, unsold (day 8). |
| P11 | 23–25 Dec | £785, min 3 / 2 / 2 | Exact-only. |
| P04 | 13–15 Dec | £453, min 3 | Exact 13–16 Dec stay only. |
| P05 | 7–8 Dec; 13–14 Dec | £850; £885, min 2 | Exact 2-night runs. |
| P06 | 6–7 Dec | £564, min 2 | Exact 2-night run. |

**Single nights at min 1 (bookable):** P05 21 Dec £2,105 and 29 Dec £2,461; P06 12 Dec £538; P11 8 Dec £277; P20 26 Dec £602.

### Gaps to fill (open nights next 30, 5 Dec–3 Jan, Smoobu 5 Dec 07:04Z): 78 nights handback-aware (91 continuing)
- **P12 (0 handback-aware).** **Continuing adds 13 nights:** 15–27 Dec (£3,879).
- **P13 (11):** 9 Dec (£143 / £163, orphan); 13–21 Dec (9 n, £1,790 / £2,029, min 2); 3 Jan (£207 / £230, min 3).
- **P04 (11):** 6–9 Dec (£595); 13–15 Dec (£453, exact); 20–23 Dec (£765).
- **P11 (10):** 8 Dec (£277); 14–18 Dec (£1,011); 23–25 Dec (£785); 3 Jan (£178).
- **P05 (6):** 7–8 Dec (£850); 13–14 Dec (£885); 21 Dec (£2,105, min 1); 29 Dec (£2,461, min 1).
- **P06 (3):** 6–7 Dec (£564, min 2); 12 Dec (£538, min 1).
- **P20 (7):** 14–18 Dec (£1,497, min 3 / 3 / 3 / 2 / 2); 26 Dec (£602, min 1); 3 Jan (£268, min 3).
- **P14 (30):** every night at £565 (special setup, numbers only).
- **Check:** 0 + 11 + 11 + 10 + 6 + 3 + 7 + 30 = **78 = 195 − 117**. Continuing: 78 + 13 = **91 = 216 − 125**.

### Notes for Corentin (confirm, not new proposals)
1. **P12: is it still ours after 13 Dec?** This is now **two** post-handback Booking.com sales since the Smoobu block was removed (3 Dec 18:55):
   - 28 Dec–6 Jan (9 n, £1,853.07).
   - **7–15 Dec (8 n, £1,512.23), whose last night (14 Dec) falls after the policy handback.**
   - Nothing was re-blocked on 4 Dec, and P12 is still open for sale 15–27 Dec and from 6 Jan.
   - Reyhan's P12 changes (3 Dec) still conflict with `policy.json` handbacks.P12, so this goes to Corentin as **confirm or revert**.
   - If confirmed: update the policy (last night, block dates), and P12 switches to the continuing view (Soft).
   - If reverted: two guest stays (14 Dec, and 28 Dec–6 Jan) need handling.
2. **P13 7–8 Dec block** still strands 9 Dec (day 4); confirm it is intended.

Data gaps:
- **P12 handback:** who removed the Smoobu block is NOT CHECKED (the Smoobu API carries no user). Owner agreement is NOT CHECKED. Airbnb closure for P12 from 13 Dec is NOT CHECKED (Smoobu API has no per-channel view).
- **Smoobu rate at the P12 booking minute (4 Dec 13:27):** NOT CHECKED. The 4 Dec 07:21Z read (£1,979, equal to the last PriceLabs user_price) is used. The Booking.com plan and promotions on that booking are NOT CHECKED (Standard, Weekly and NR Weekly are computed from policy, not observed).
- **Cause of the P12 open-night price rise (+12.9% on 15–27 Dec) and of Eagle Wharf 13's +18–25% on 6–19 Dec:** NOT CHECKED (pricelabs agent). No P12 user log since 3 Dec 18:14:56Z.
- **Eagle Wharf 13 8–15 Dec record:** live type, but its price elements are labelled "Cancellation Host Fee / Cancellation Payout". Meaning NOT CHECKED.
- **STLY:** none for P01, P04, P05, P06, P11, P13, P14 and P20, so pace is UNKNOWN for them. P02 has STLY but is blocked on purpose.
- **Lapsed-night values** are Smoobu list prices, not lost revenue.
- **Smoobu pagination:** the full pull missed 2 records and duplicated 2 ids; month pulls recovered them. Live rows reconcile with the CSV (729 vs 727; the two differences are Dec-2025-edge rows outside the window).
- **P04 import batch** (no basePrice): affects P04 last30 and the base-rise comparison. P04 last365 is null (kpi_pack).
- **Market, comps, channel checks:** kpi_pack `missing` lists `market`, `comps` and `channel_checks` as empty for 5 Dec, so ARI, RGI and price percentiles are null.
- **Missing from kpi_pack:**
  - P03 is not in Smoobu.
  - P08, P09 and P10 forward occupancy is null (handback).
  - P15–P19 are not mapped.
  - The pack mixes P12 views: `forward_occ_30` (1.0) is handback-aware, while pace, pickup and booking_profile follow the continuing view.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded). P12 Booking.com room revenue includes VAT (the Smoobu VAT element is included in basePrice); the ex-VAT view is shown for the new stay.
- **PriceLabs connector:** 1 live call (`get_user_logs`, listing 2699998, 3–5 Dec). Other PriceLabs facts come from `data/snapshots/2026-12-04/raw/` and `data/snapshots/2026-12-05/raw/`.
