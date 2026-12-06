## Occupancy & performance

**Portfolio, last 30 nights (6 Nov–5 Dec 2026), 14 units with Smoobu history:** 202 n, £38,898.56, occupancy 48.1%, ADR £192.57, RevPAR £92.62 (`reports/2026-12-06/kpi_pack.json` `portfolio_last30`). My night-by-night recount from the live Smoobu pull gives the same 202 n / £38,898.56. Room revenue only (Smoobu basePrice; cleaning excluded). No P12 night in this window is after 13 Dec, so both P12 views give the same figure.
- **Reconciliation to yesterday (5 Nov–4 Dec, 204 n / £38,593.06):**
  - 5 Nov leaves: −9 booked (P01 £152.13, P04 £131.06, P05 £347.85, P06 £268.26, P10 £105.96, P11 £146.80, P12 £133.27, P13 £149.68, P20 £183.41 = £1,618.42).
  - 5 Dec enters: +7 booked (P04 £115.35, P05 £481.14, P06 £256.27, P11 £210.50, P12 £255.51, P13 £179.15, P20 £426.00 = £1,923.92). Only P14 lapsed unsold on 5 Dec.
  - 204 − 9 + 7 = **202**. £38,593.06 − £1,618.42 + £1,923.92 = **£38,898.56** (exact).

**Last 365 nights (6 Dec 2025–5 Dec 2026):** 2,298 n, £427,786.98, occupancy 48.4%, ADR £186.16, RevPAR £90.16 (kpi_pack `portfolio_last365`). Yesterday 2,293 n / £426,257.40.
- 5 Dec 2025 leaves −1 n (P12 £279.00). 5 Dec 2026 enters +6 n, £1,808.57 (the 7 nights above less P04 £115.35, because P04 last365 is null in the pack).
- 2,293 − 1 + 6 = **2,298**. £426,257.40 − £279.00 + £1,808.57 = £427,786.97 against **£427,786.98** (1p proration rounding).

**Smoobu is the truth for everything forward.** Live GET `/api/reservations` pulled **6 Dec 07:04:52Z**. Guest, reference and party-size fields were dropped from the saved extract. GET `/api/rates` (25 Nov–6 Feb) pulled 07:05:35Z. Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ06/`.
- **Pagination fault, tenth day:** the full pull returned 906 rows / 905 unique ids. Month pulls recovered 1 record (P09 26–27 Jun 2026), which is outside every window.
- **Mapped rows:** 729 against **726** in `data/snapshots/2026-12-06/reservations.csv`. The 3 differences are Dec-2025-edge rows that the CSV drops as outside the 365-day window: P02 Booking.com 1–3 Dec 2025 (£141.40), P02 Booking.com 3–5 Dec 2025 (£182.37), and P12 Booking.com 30 Nov–4 Dec 2025 (£557.83). No other difference. This confirms the Dispatcher's 726.
- Reservations and `/api/rates` agree on every unit-night in the next 60, in both P12 views (0 mismatches).

### What changed overnight (5 Dec 07:04Z → 6 Dec 07:04Z)
- **Mapped units: 0 new bookings. 1 cancellation. 1 new block.** No other record changed except formatting-only fields.
  1. **P11 Camden, Booking.com 9–14 Dec (5 n) is now CANCELLED** (modifiedAt 6 Dec 01:01:45; made 14 Nov 05:48).
     - Room (basePrice) £863.61 = £172.72/n. That includes VAT £143.94, so ex-VAT is £719.67 = £143.93/n, which equals PriceLabs `ADR` 143.93 in `data/snapshots/2026-12-05/raw/prices_3064196.json`.
     - Cleaning £149, total £1,012.61. Commission £182.27 = 18.0% of the total, which is the policy Camden Visibility Booster (18% for check-ins 1 Nov–18 Dec).
     - The Smoobu record carries no cancellation-fee element and shows `price-paid` "No". **Whether Booking.com pays anything for this cancellation is NOT CHECKED** (the Smoobu API does not show the guest's cancellation terms or a payout).
  2. **P04 Barking: new "Blocked channel" record for 6 Dec only** (tonight), created 5 Dec 12:08. P04 is not a policy block unit. **Reason NOT CHECKED.**
     - Tonight leaves inventory. The 6–9 Dec open run (4 n, min 3) becomes 7–9 Dec (3 n, min 3, exact-only).
- **Unmapped (Scott Ellis, Eagle Wharf 13, Eagle Wharf 19):** no new, changed or cancelled record. Counts are 3 / 2 / 1, the same as 5 Dec and as the Dispatcher's.

### P11 Camden: effect of the 9–14 Dec cancellation
- **P11 next 30 (6 Dec–4 Jan): 14/30 = 46.7%, £3,762.05.** Without the cancellation it would be 19/30 = 63.3%, £4,625.66. Yesterday it was 20/30 = 66.7%, £4,836.15; the 5 Dec booked night (£210.50) left the window and 4 Jan entered open.
  - kpi_pack `forward_occ_30` 0.448 (PriceLabs-based). PriceLabs `listing_data` occupancy next 30 is 67% → 47% (Dispatcher).
- **P11 next 60: 14/60 = 23.3%, £3,762.05.**
- **Portfolio, handback-aware next 30:** −5 n, −£863.61. That is 105/192 = 54.7% instead of 110/192 = 57.3% (**−2.6 pts**), and £29,401.19 instead of £30,264.80. **Continuing view:** 114/214 = 53.3% instead of 119/214 = 55.6%.
- **P11 class: Unclassifiable → Soft.** Forward 46.7% is below 60%. Pace is UNKNOWN (no STLY).
- **Pickup:** the cancellation counts **−5 n / −£863.61** in P11's 7-day pickup (below).
- **Reopened nights 9–13 Dec at today's prices** (`data/snapshots/2026-12-06/raw/prices_3064196.json`, refreshed 6 Dec; equals Smoobu 07:05Z on every night):

| Night | PriceLabs `price` = Smoobu | min stay | PriceLabs demand | 5 Dec `price` (night then booked) | Δ |
|---|---|---|---|---|---|
| Wed 9 Dec | £204 | 3 | Normal | £221 | −£17 |
| Thu 10 Dec | £209 | 3 | Normal | £231 | −£22 |
| Fri 11 Dec | £244 | 3 | Good | £271 | −£27 |
| Sat 12 Dec | £250 | 3 | Good | £276 | −£26 |
| Sun 13 Dec | £184 | 3 | Normal | £208 | −£24 |
| **9–13 Dec** | **£1,091** | | | **£1,207** | **−£116 (−9.6%)** |

  - Against the cancelled stay's room revenue (£863.61, VAT incl), today's Smoobu list is 1.26×.
  - The Booking.com Standard rate at policy markup ceil(Smoobu × 1.15) would be 235 / 241 / 281 / 288 / 212 = **£1,257**. This is computed from policy, not observed on Booking.com.
  - The PriceLabs `user_price` field on these nights reads 221 / 231 / 271 / 276 / 208 (= £1,207, yesterday's `price`). Smoobu holds the `price` values.
  - **The run is now one open block, 8–18 Dec (11 n, £2,193):**
    - 8 Dec: £201, min 3. Yesterday it was £277, min 1.
    - 9–13 Dec: as above.
    - Darts 14–18 Dec: 167 / 171 / 174 / 176 / 213 = **£901**. Yesterday £1,011. Min 3 / 3 / 3 / 2 / 2.
  - Comps and market for 9–13 Dec: NOT CHECKED here. The 6 Dec comps.csv and market.csv were not in the snapshot when I ran, and kpi_pack `missing` lists both as empty.
  - Whether Reyhan or the engine caused the overnight P11 drops: NOT CHECKED here (pricelabs agent; `get_user_logs`).

### P12 Mile End: both views; Smoobu changes since 5 Dec
**Smoobu on P12 since 5 Dec 07:04Z: no change.**
- No P12 record was created, modified or cancelled. The handback "Blocked channel" record (14 Dec 2026–29 Jun 2029) is still `cancellation`, last modified 3 Dec 18:55:26.
- Availability and min stays on all 59 compared nights: unchanged.
- Prices: 15–27 Dec £3,879 → **£3,843** (−£36). 6 Jan–1 Feb £5,639 → £5,629. Only 5 Jan moved more than 5% (£211 → £223).
- So P12 is still open for sale 15–27 Dec and from 6 Jan, in Smoobu.
- **P12 handback status: unconfirmed** (a-p12-handback-0412). Airbnb closure from 13/15 Dec is NOT CHECKED here, because the Smoobu API has no per-channel closure.

| View | Next 30 (6 Dec–4 Jan) | Next 60 (6 Dec–3 Feb) | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (policy: last night 13 Dec)** | **8/8 = 100%, £1,578.71** | 8/8, £1,578.71 | stays 6–13 Dec: **8 n / £1,578.71 vs 8 n / £1,446.84 = 0 n / +£131.87 / +9.1%** | n/a (no managed nights after 13 Dec) |
| **Continuing unit** | **17/30 = 56.7%, £3,414.92** | **18/60 = 30.0%, £3,620.81** | 17 n / £3,414.92 vs 27 n / £5,521.96 = **−10 n / −£2,107.04 / −38.2%** | 18 n / £3,620.81 vs 55 n / £9,308.37 = **−37 n / −£5,687.56 / −61.1%** |

- **Sources:**
  - Handback-aware pace: `rm.metrics.on_the_books` on `data/snapshots/2026-12-06/reservations.csv`.
  - Continuing pace: equals kpi_pack `pace_30` / `pace_90`.
  - kpi_pack `forward_occ_30` is 1.0, which is the handback-aware view.
- **Change vs yesterday is window roll only.** 5 Dec (booked, £255.51) left. STLY lost 5 Dec 2025 (£279.00). Continuing gained 4 Jan (booked, £205.90, the 28 Dec–6 Jan stay).
- **Class:** handback-aware **Compressed** (forward 100%, on 8 nights of inventory). Continuing **Soft** (56.7% < 60%; pace −38.2%).

### Forward occupancy (Smoobu, handback-aware per policy)
**Booked next 30 (6 Dec–4 Jan): 105 of 192 non-blocked nights = 54.7%, £29,401.19 room revenue.** Yesterday 117/195 = 60.0%, £32,188.72.
**Booked next 60 (6 Dec–3 Feb): 108/372 = 29.0%, £30,460.71.** Yesterday 120/375 = 32.0%, £33,248.24.
**Continuing view (P12 inventory after 13 Dec counted, all else equal):**
- **Next 30: 114/214 = 53.3%, £31,237.39.** Yesterday 125/216 (57.9%), £33,819.03.
- **Next 60: 118/424 = 27.8%, £32,502.81.** Yesterday 130/426 (30.5%), £35,290.34.
- **Excluded:**
  - Blocked on purpose (policy): P02, P03, P07.
  - Handed back: P08, P09 and P10 fully; P12 after 13 Dec in the policy view; P01 after 20 Dec.
  - Blocks: P01 to 20 Dec (no inventory in either window); P06 from 13 Dec; P13 7–8 Dec; **P04 6 Dec (new)**.
- **Reconciling next 30, handback-aware (117/195 → 105/192):**
  - 5 Dec leaves: −7 booked (P04 £115.35, P05 £481.14, P06 £256.27, P11 £210.50, P12 £255.51, P13 £179.15, P20 £426.00 = £1,923.92) and −8 inventory (those 7 plus P14, which was open).
  - 4 Jan enters: 0 booked and +6 inventory (P04, P05, P11, P13, P14, P20, all open).
  - Night-by-night diff of 6 Dec–3 Jan against yesterday's pull finds only two changes:
    - **P11 9–13 Dec, booked → open (−5 n / −£863.61).**
    - **P04 6 Dec, open → blocked (−1 inventory).**
  - 117 − 7 − 5 = **105**. 195 − 8 + 6 − 1 = **192**. £32,188.72 − £1,923.92 − £863.61 = **£29,401.19** (exact).
- **Next 60, handback-aware (120/375 → 108/372):** the same leaves, P11 and P04 changes; 3 Feb enters with +6 open. 120 − 7 − 5 = **108**; 375 − 8 + 6 − 1 = **372**; £33,248.24 − £1,923.92 − £863.61 = **£30,460.71** (exact).
- **Continuing:**
  - Next 30: 125 − 7 + 1 (P12 4 Jan, £205.90) − 5 = **114**. Inventory 216 − 8 + 7 − 1 = **214**. £33,819.03 − £1,923.92 + £205.90 − £863.61 = £31,237.40 against **£31,237.39** (1p).
  - Next 60: 130 − 7 − 5 = **118**. Inventory 426 − 8 + 7 − 1 = **424**. £35,290.34 − £1,923.92 − £863.61 = **£32,502.81** (exact).
- **Continuing − handback-aware = P12 only:** +9 booked / +22 inventory / +£1,836.21 in the next 30; +10 / +52 / +£2,042.10 in the next 60.
- kpi_pack `forward_occ_30` is PriceLabs-based, with blocks in some denominators (P04 62.1%, P05 75.9%, P06 13.8%, P11 44.8%, P12 100%, P13 51.7%, P20 72.4%). Smoobu is the truth.

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 |
| P04 | 18/29 / £2,238.00 | 18/59 | 30.5% | £2,238.00 |
| P05 | 23/30 / £12,892.96 | 26/60 | 43.3% | £13,952.48 |
| P06 | 4/7 / £948.60 | 4/7 | 57.1% | £948.60 (block from 13 Dec) |
| P11 | **14/30 / £3,762.05** | 14/60 | 23.3% | £3,762.05 |
| P12 | 8/8 / £1,578.71 (continuing 17/30 / £3,414.92) | 8/8 (continuing 18/60) | 100% (30.0%) | £1,578.71 (£3,620.81) |
| P13 | 16/28 / £3,254.84 | 16/58 | 27.6% | £3,254.84 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| P20 | 22/30 / £4,726.03 | 22/60 | 36.7% | £4,726.03 |
| **Total** | **105/192 = 54.7% / £29,401.19** (continuing 114/214 = 53.3% / £31,237.39) | **108/372** (118/424) | **29.0%** (27.8%) | **£30,460.71** (£32,502.81) |

### Nights that lapsed unsold
**5 Dec (last night): 1 unit-night, P14 £565 (min 4, special setup), unsold.** This is a list price, not lost revenue.
**Tonight (6 Dec), open at 07:05Z: 2 unit-nights.**
- **P06 £292** (min 2; open run 6–7 Dec, exact 2 nights).
- **P14 £565** (min 4, special setup).
- P04 is no longer open tonight (new block). Every other unit with inventory is booked tonight, in both P12 views.

### 7-day pickup, net of cancellations
- **Window:** bookings made 30 Nov–6 Dec to 07:04Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`). Cancellations are dated by `modifiedAt`. Mapped units only.
- **Gross made: 4 bookings / 26 n / £5,290.02**, all confirmed.
- **Cancelled in window: 1 / 5 n / £863.61** (P11 9–14 Dec).
- **Net, continuing: +21 n / +£4,426.41.** Yesterday +29 / +£5,635.03.
- **Net, handback-aware: +11 n / +£2,384.31.** Yesterday +19 / +£3,592.93. This excludes the P12 28 Dec–6 Jan stay (9 n / £1,853.07) and the 14 Dec night of the 7–15 Dec stay (1 n / £189.03).
- **Reconciliation:**
  - Yesterday's window (29 Nov–5 Dec) re-read today is unchanged: +29 / +£5,635.03.
  - 29 Nov leaves: P04 Airbnb 24–27 Dec, made 29 Nov 23:34 (−3 / −£345.01).
  - 6 Dec enters: the P11 cancellation (−5 / −£863.61).
  - Continuing: 29 − 3 − 5 = **+21**; £5,635.03 − £345.01 − £863.61 = **£4,426.41** (exact). Handback-aware: 19 − 3 − 5 = **+11**; £3,592.93 − £345.01 − £863.61 = **£2,384.31** (exact).

| Ref | Made 30 Nov–6 Dec (n / £) | Cancelled in window | Net n / £ |
|---|---|---|---|
| P04 | 4 / £437.58 (16–20 Dec) | — | +4 / +£437.58 (was +7 / +£782.59) |
| P05 | 5 / £1,487.14 (6–11 Feb) | — | +5 / +£1,487.14 |
| **P11** | 0 | **5 / £863.61 (9–14 Dec, Booking.com)** | **−5 / −£863.61** (was 0) |
| P12 | 17 / £3,365.30 (7–15 Dec £1,512.23; 28 Dec–6 Jan £1,853.07) | — | **+17 / +£3,365.30 continuing; +7 / +£1,323.20 handback-aware** |
| P01, P02, P06, P07, P08, P09, P10, P13, P14, P20 | 0 | — | 0 |

- kpi_pack `pickup_7d` (gross, confirmed; it does not net cancellations) agrees on the made side: P04 1 / 4 / £437.58; P05 1 / 5 / £1,487.14; P12 2 / 17 / £3,365.30 (continuing basis); P11 0.

### Pace vs STLY, other units
- **P01, P04, P05, P06, P11, P13, P14, P20: UNKNOWN: no STLY.** None has a Smoobu booking made on or before 6 Dec 2025 for the STLY window; kpi_pack STLY 0 means missing history.
- OTB next 30 (Smoobu = kpi_pack `pace_30` otb): P04 18 n / £2,238.00; P05 23 / £12,892.96; P06 4 / £948.60; P11 14 / £3,762.05; P13 16 / £3,254.84; P20 22 / £4,726.03.
- P02: kpi_pack 0 vs STLY 16 n / £1,773.62. Blocked on purpose, not assessed.

### 18 Oct base rises: running effect, recomputed with the P11 cancellation
**Method (unchanged):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room revenue (`total_gbp`), from the live pull.

**How the P11 9–14 Dec cancellation is treated.** It was made 14 Nov, after the rise. Until yesterday it counted as made (+5 n / +£863.61). Today it also counts as cancelled (−5 / −£863.61), so its net contribution is 0 and **P11 falls by exactly 5 n / £863.61**. No other stay in the group changed.

**Results:**
- **Raised group (P01, P05, P06, P09, P11, P12), all stays incl. P06 reopened nights and both P12 post-handback stays: +52 n / +£13,251.98.** Yesterday +57 / +£14,115.59.
  - Made: 38 stays / 152 n / £33,342.46. Cancelled: 19 / 100 n / £20,090.48.
- **Like-for-like (excluding the 5 P06 stays on reopened nights, 19 n / £4,097.07):**
  - **Handback-aware: +23 n / +£7,112.81.** Yesterday +28 / +£7,976.42.
  - **Continuing: +33 n / +£9,154.91.** Yesterday +38 / +£10,018.52.

| Unit | Net since 18 Oct | Yesterday | Treatment |
|---|---|---|---|
| P01 | 0 / £0 | 0 / £0 | One stay made and cancelled (3 n / £720.90). No inventory: blocked to 20 Dec, handback after. |
| P05 | **+17 / +£6,402.35** | same | Base 500 then 550 (20 Oct). No change. |
| P06 | +25 / +£5,442.84 (like-for-like +6 / +£1,345.77) | same | 5 stays on reopened nights (19 n / £4,097.07) excluded from like-for-like. Policy block from 13 Dec. |
| P09 | −3 / −£244.70 | same | Handed back 26 Nov; frozen. |
| **P11** | **−8 / −£2,030.35** | −3 / −£1,166.74 | **The 9–14 Dec cancellation comes out (−5 / −£863.61).** Made 11 stays / 38 n / £6,961.79; cancelled 8 / 46 n / £8,992.14. |
| P12 | continuing **+21 / +£3,681.84**; handback-aware **+11 / +£1,639.74** | same | Handback-aware excludes 28 Dec–6 Jan and 14 Dec. The 7–15 Dec stay was booked after the second base rise (3 Dec), so it is not a clean read. |

- **Comparison groups (all unchanged):**
  - P04 +57 n / +£7,094.93 (`total_gbp`; +£4,607.53 counting import-batch stays without basePrice as £0). The new P04 6 Dec block is not a booking.
  - P13 +24 n / +£4,219.45, but **not a comparison** (base raised 2 Dec).
  - Unraised (P02, P08, P10, P14, P20) +55 n / +£10,584.37.
- Caveats as before: markup changes, stacked promotions, Reyhan's overrides, P06 reopenings, and only 1–22 bookings per unit.

### Eagle Wharf 13 / 19 (Smoobu 3593000 / 3593001), separate, NOT in portfolio KPIs

| | Next 30 (6 Dec–4 Jan) booked / blocked / open | Next 60 (6 Dec–3 Feb) booked / blocked / open |
|---|---|---|
| Eagle Wharf 13 | 12 / 1 / 17 (yesterday 12 / 2 / 16) | 12 / 1 / 47 |
| Eagle Wharf 19 | 6 / 1 / 23 (yesterday 6 / 2 / 22) | 6 / 1 / 53 |

- **13:**
  - Changes: no record changed. The 5 Dec block night left and 4 Jan entered open.
  - Calendar: block to 6 Dec (tonight). **7 Dec is open alone before the 8 Dec Airbnb arrival, at £180 with min 3, so it is an orphan (day 2, unsellable).** Booked 8–14 Dec (room £995.04). Open 15–28 Dec (£206–£300; 28 Dec min 6). Booked 29 Dec–2 Jan (room £884.16). Open from 3 Jan.
  - Prices: ±£1–£13 vs yesterday.
- **19:**
  - Changes: no record changed.
  - Calendar: block to 6 Dec. Booked 7–12 Dec (Airbnb, room £889.92). Open from 13 Dec.
  - Prices: 13–20 Dec down £11–£13 per night (about 5–6%; e.g. 13 Dec £213 → £201, 19 Dec £249 → £236). 27 Dec min 7.

### Scott Ellis Gardens (Smoobu / PriceLabs 3588993), apartment level, not in portfolio KPIs
- **Records:** 2 live reservations, unchanged. Airbnb 21–26 Dec (room £1,481.76) and Airbnb 26–29 Dec (room £1,180.80). The Booking.com 30 Dec–4 Jan stay is cancelled (2 Dec, room £2,238.40). That makes 3 reservations, the same as the Dispatcher's count.
- **Next 30 (6 Dec–4 Jan): 8 booked, 4 blocked, 18 open.** Yesterday 8 / 5 / 17. **Next 60: 8 / 4 / 48.**
- **Open runs:**
  - 10–20 Dec (11 n, £305–£407; 10 Dec £337, min 3).
  - **29 Dec onwards:** 29–31 Dec £680 / £653 / £653 (was £703 / £683 / £683), min 4. **NYE is still unsold.** 1–2 Jan £533 / £501 (was £559 / £526). 5 Jan £277 → £330.

### Per-property table
**Column sources:**
- Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (6 Nov–5 Dec).
- Fwd occ30: Smoobu 6 Dec 07:05Z, 6 Dec–4 Jan, non-blocked nights, handback-aware. kpi_pack `market_occ_30` is in brackets.
- Pace30: as above.
- Pickup 7d: bookings made 30 Nov–6 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 80.0% | £152.13 | £121.70 | no non-blocked night (block to 20 Dec, handback after) (41%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (51%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (56%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 76.7%† | £127.83† | £98.00† | 62.1% 18/29 (29%) | UNKNOWN: no STLY | +4 / +£437.58 | Unclassifiable (60–85%, no STLY) |
| P05 | St John's Wood | 76.7% | £478.73 | £367.03 | 76.7% 23/30 (51%) | UNKNOWN: no STLY | +5 / +£1,487.14 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £211.30 | £140.87 | 57.1% 4/7 non-blocked (50%) | UNKNOWN: no STLY | 0 | **Soft** (fwd < 60%, on 7 nights before the policy block) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (28%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 20.0% | £129.41 | £25.88 | handed back (52%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 60.0% | £102.69 | £61.61 | handed back (43%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 43.3% | £105.96 | £45.92 | handed back (35%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £186.76 | £105.83 | **46.7% 14/30** (48%) | UNKNOWN: no STLY | **−5 / −£863.61** (cancellation) | **Soft** (fwd < 60%) |
| P12 | Mile End | 63.3% | £184.61 | £116.92 | **100% 8/8 to handback; continuing 56.7% 17/30** (45%) | **0 n / +£131.87 / +9.1% handback-aware; continuing −10 n / −£2,107.04 / −38.2%** | +7 / +£1,323.20 handback-aware; +17 / +£3,365.30 continuing | **Compressed (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 73.3% | £136.02 | £99.75 | 57.1% 16/28 (49%) | UNKNOWN: no STLY | 0 | **Soft** (fwd < 60%) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (45%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 56.7% | £199.60 | £113.11 | 73.3% 22/30 (41%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 1 (P12); On track 0; Soft 4 (P06, P11, P13, P14); Unclassifiable 9 (P01, P04, P05, P20, P15–P19); Not classified 6 (P02, P03, P07 policy blocks; P08, P09, P10 handed back).
- **Class changes:**
  - **P11 Unclassifiable → Soft.** This is the cancellation (20/30 → 14/30).
  - **P13 Unclassifiable → Soft.** 17/28 → 16/28 is window roll only: the 5 Dec booked night left and 4 Jan entered open. Yesterday's watch line was 60.7%.
  - **P06 Unclassifiable → Soft.** 5/8 → 4/7 is window roll only, on 7 nights of inventory before the policy block.
- **Other forward moves:**
  - P04 19/30 → 18/29: 5 Dec left; the 6 Dec night is now blocked.
  - P05 24/30 → 23/30: roll.
  - P20 23/30 → 22/30: roll.

**Last 365 nights** (kpi_pack `last365`, 6 Dec 2025–5 Dec 2026). Changed since yesterday: P05, P06, P11, P12, P13, P20.

| Ref | Occ | ADR | RevPAR | Revenue |
|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 |
| P02 | 77.3% | £129.92 | £100.38 | £36,638.37 |
| P05 | 64.1% | £383.33 | £245.75 | £89,698.43 |
| P06 | 41.6% | £232.75 | £96.93 | £35,378.47 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 |
| P11 | 82.7% | £174.84 | £144.66 | £52,801.97 |
| P12 | 79.2% | £194.80 | £154.24 | £56,295.94 |
| P13 | 84.4% | £156.66 | £132.20 | £48,252.77 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 10.7% | £180.74 | £19.31 | £7,048.98 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings, last 365). Unchanged from yesterday except:
- **P11:** 74 → 73 bookings (the cancelled stay is out). Lead 26 d, stay 4 n. Channel split Booking.com 54.3 / Airbnb 43.8 / Agoda 1.9%.
- **P02:** 68 → 67 bookings (Dec-2025 row aged out). Lead 37 d, stay 4 n. Airbnb 55.0 / Booking.com 41.8 / Direct 3.2%.
- **Other units:**
  - P01: 20 bookings, lead 15 d, stay 5 n; Airbnb 79.9 / Website 13.3 / Booking.com 6.8%.
  - P04: 10, 13 d, 4 n; Airbnb 82.0 / Booking.com 18.0%.
  - P05: 63, 44 d, 4 n; Airbnb 100%.
  - P06: 37, 12 d, 4 n; Airbnb 76.0 / Booking.com 24.0%.
  - P07: 5, 3 d, 4 n; Airbnb 100%.
  - P08: 22, 15 d, 6 n; Airbnb 77.3 / Booking.com 22.7%.
  - P09: 25, 18 d, 5 n; Airbnb 57.3 / Booking.com 41.2 / Direct 1.5%.
  - P10: 22, 12 d, 5 n; Airbnb 69.3 / Booking.com 27.6 / Website 3.1%.
  - P12: 76, 31 d, 4 n; Booking.com 89.6 / Airbnb 10.4%.
  - P13: 86, 22 d, 3 n; Booking.com 52.1 / Airbnb 47.0 / Agoda 0.9%.
  - P14: 1, 57 d, 10 n; Airbnb 100%.
  - P20: 11, 8 d, 4 n; Airbnb 100%.

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 6 Dec 07:05Z. P13 is read as one calendar.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.

**Result: 1 orphan night in the next 30 (unchanged); 0 in days 31–60. Same in both P12 views.** Unmapped Eagle Wharf 13 has one more (7 Dec), reported above.

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| **P13** | **9 Dec** | £131 / £159 (twins; was £143 / £163), min 2 | **ORPHAN, day 5.** Single night between the 7–8 Dec block (still in Smoobu) and the 10 Dec arrival. |
| P04 | **7–9 Dec** (new) | £148 / £148 / £146, min 3 | Exact 3-night stay only. Created by the new 6 Dec block. |
| P04 | 13–15 Dec | £151 / £149 / £149, min 3 | Exact-only. |
| P11 | 8–18 Dec (11 n) | £2,193, min 3 (17–18 Dec min 2) | Not an orphan. 8 Dec is no longer a stand-alone night: it was £277 at min 1, now £201 at min 3 in a longer run. |
| P11 | 23–25 Dec | £276 / £255 / £261, min 3 / 2 / 2 | Exact-only. |
| P05 | 7–8 Dec; 13–14 Dec | £861; £887, min 2 | Exact 2-night runs. |
| P06 | 6–7 Dec | £549, min 2 | Exact 2-night run; tonight lapses if unsold. |
| P12 (handback-aware) | none | — | Fully booked to 13 Dec. |
| P12 (continuing) | 15–27 Dec (13 n); 6 Jan–3 Feb | £3,843, min 3 (26–27 Dec min 2); £197–£219 | Not orphans. |

**Single nights at min 1 (bookable):** P05 21 Dec £1,908 and 29 Dec £2,490; P06 12 Dec £510; P20 26 Dec £611.

### Gaps to fill (open nights next 30, 6 Dec–4 Jan, Smoobu 6 Dec 07:05Z): 87 nights handback-aware (100 continuing)
- **P11 (16):**
  - **8–18 Dec (11 n, £2,193; includes reopened 9–13 Dec £1,091 and darts 14–18 Dec £901).**
  - 23–25 Dec (£792).
  - 3–4 Jan (£175 / £189).
- **P13 (12):**
  - 9 Dec (£131 / £159, orphan).
  - 13–21 Dec (9 n, £1,586 / £1,934, min 2).
  - 3–4 Jan (£205 / £228, £206 / £229, min 3).
- **P04 (11):**
  - 7–9 Dec (£442, exact).
  - 13–15 Dec (£449, exact).
  - 20–23 Dec (£726).
  - 4 Jan (£174).
- **P20 (8):**
  - 14–18 Dec (£1,492, min 3 / 3 / 3 / 2 / 2).
  - 26 Dec (£611, min 1).
  - 3–4 Jan (£269 / £274, min 3).
- **P05 (7):**
  - 7–8 Dec (£861).
  - 13–14 Dec (£887).
  - 21 Dec (£1,908, min 1).
  - 29 Dec (£2,490, min 1).
  - 4 Jan (£457).
- **P06 (3):** 6–7 Dec (£549, min 2); 12 Dec (£510, min 1).
- **P14 (30):** every night at £565 (special setup, numbers only).
- **P12:** 0 handback-aware. **Continuing adds 13:** 15–27 Dec (£3,843).
- **Check:** 16 + 12 + 11 + 8 + 7 + 3 + 30 + 0 = **87 = 192 − 105**. Continuing: 87 + 13 = **100 = 214 − 114**.

### Notes for Corentin (confirm, not new proposals)
1. **P12: is it still ours after 13 Dec?** Nothing changed in Smoobu since 5 Dec. It is still open 15–27 Dec and from 6 Jan, with two post-handback stays on the books (14 Dec; 28 Dec–6 Jan).
   - Reyhan's 3 Dec P12 changes conflict with `policy.json` handbacks.P12, so this is **confirm or revert**.
   - If confirmed: update the policy, and P12 switches to the continuing view (Soft).
2. **P04 6 Dec block** (created 5 Dec 12:08, Blocked channel): who set it and why? P04 is not a policy block unit.
3. **P13 7–8 Dec block** still strands 9 Dec (day 5); confirm it is intended.

Data gaps:
- **P11 cancellation:** whether Booking.com pays a fee, and the guest's cancellation terms, are NOT CHECKED. Smoobu shows no fee element and `price-paid` "No". The cause of the overnight P11 price drops (Reyhan vs engine) is NOT CHECKED here (pricelabs agent).
- **P11 9–13 Dec vs comps / market:** NOT CHECKED. The 6 Dec comps.csv and market.csv were absent when I ran, and kpi_pack `missing` lists market, comps and channel_checks as empty. The Booking.com Standard figure (£1,257) is computed from policy, not observed.
- **P04 6 Dec block:** reason and author NOT CHECKED (the Smoobu API carries no user).
- **P12 handback:** who removed the Smoobu block, owner agreement, and Airbnb closure from 13 Dec are all NOT CHECKED.
- **STLY:** none for P01, P04, P05, P06, P11, P13, P14 and P20, so pace is UNKNOWN for them. P02 has STLY but is blocked on purpose.
- **Lapsed-night values** are Smoobu list prices, not lost revenue.
- **Smoobu pagination:** the full pull missed 1 record and duplicated 1 id; month pulls recovered it. Live rows reconcile with the CSV (729 vs 726; the 3 differences are Dec-2025-edge rows outside the window).
- **P04 import batch** (no basePrice) affects P04 last30 and the base-rise comparison. P04 last365 is null in kpi_pack.
- **Missing from kpi_pack:**
  - P03 is not in Smoobu.
  - P08, P09 and P10 forward occupancy is null (handback).
  - P15–P19 are not mapped.
  - The pack mixes P12 views: `forward_occ_30` (1.0) is handback-aware, while pace, pickup and booking_profile are continuing. Its `pickup_7d` is gross and does not net cancellations.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded). Booking.com room revenue includes VAT (the Smoobu VAT element is included in basePrice).
- **PriceLabs connector:** 0 live calls. PriceLabs facts come from `data/snapshots/2026-12-05/raw/` and `data/snapshots/2026-12-06/raw/`.
