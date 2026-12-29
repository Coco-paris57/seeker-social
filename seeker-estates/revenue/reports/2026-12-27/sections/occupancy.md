## Occupancy & performance

**Portfolio, last 30 nights (27 Nov–26 Dec 2026), 14 units with Smoobu history:** 142 n, £32,690.45, occupancy 33.8%, ADR £230.21, RevPAR £77.83 (`reports/2026-12-27/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). On 26 Dec it was 146 n / £33,150.78 / 34.8% / £78.93.
- **The change is window roll only.** 26 Nov left: 8 n, £1,670.95 (P01 £152.13, P04 £150.99, P05 £621.47, P06 £201.96, P09 £102.71, P11 £140.34, P13 £127.08, P20 £174.27). 26 Dec entered: 4 n, £1,210.61 (P04 £115.00, P05 £646.85, P11 £280.61, P13 £168.15). 146 − 8 + 4 = **142**; £33,150.78 − £1,670.95 + £1,210.61 = £32,690.44 (pack £32,690.45, 1p rounding).
- **Lapsed unsold on 26 Dec** (Smoobu stored state, read after the fact on 27 Dec): P06 £219 → £293 (min 2 → 1; it could not be sold as an arrival), P12 £259 → £262 (continuing view), P14 £565 → £536, EW13 £221 → £228 (min 2). P20 26 Dec was blocked (a-reyhan-0912), so it was never on sale. The point is now moot.

**Last 365 nights (27 Dec 2025–26 Dec 2026):** 2,324 n, £440,060.80, occupancy 49.0%, ADR £189.35, RevPAR £92.74 (kpi_pack `portfolio_last365`; P04 is null in the pack).
- 26 Dec 2025 left: 3 n / £756.64 (P11 £229.60, P12 £366.98, P13 £160.06). 26 Dec 2026 entered, excluding P04: 3 n / £1,095.61. 2,324 − 3 + 3 = **2,324**; £439,721.83 − £756.64 + £1,095.61 = **£440,060.80** (exact).
- Two 2025 rows dropped out of reservations.csv (the file only covers 365 days): P13 22–26 Dec 2025 and P11 24–26 Dec 2025. Their nights had already left the window, so no KPI moved. Only the `booking_profile` counts changed: P13 86 → 85, P11 73 → 72.
- Per unit (kpi_pack `last365`, nights / occupancy / ADR). Changed today: P05 **250** / 68.5% / £392.44; P11 303 / 83.0% / **£176.47**; P12 **279** / 76.4% / £195.17; P13 313 / 85.8% / **£156.37**. Unchanged: P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P06 163 / 44.7% / £233.75; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P14 10 / 2.7% / £409.84; P20 54 / 14.8% / £184.65.
- UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2026-12-27/` (reservations.csv 722 rows, prices.csv, pl_kpis.csv, listings.csv, raw/), diffed against `data/snapshots/2026-12-26/`.
- Live Smoobu GETs (read-only):
  - **27 Dec 06:56:53Z**: `/api/reservations` 2025-10-01..2027-05-30. The full pull gave 932 rows / 928 ids, and the month pulls added 4 ids. The union is **932 ids (26 Dec: 930; 2 new, 0 gone)**. The pagination fault is now on day 31.
  - 27 Dec 06:56:53Z: `/api/rates` 26 Dec 2026–25 Feb 2027 (18 apartments).
  - 27 Dec 06:56:53Z: per-unit reservations with price elements for Scott Ellis, EW13 and EW19.
  - **27 Dec 07:04:46Z: a re-check of Scott Ellis reservations (status and dates only) and rates for 2–5 Jan.**
  - Guest, reference and party-size fields were dropped from every pull.
- PriceLabs, two calls in separate messages:
  - `get_pms_reservations` (Smoobu, booked 26–27 Dec).
  - `get_pms_reservations` (3588993, stays 2–25 Jan).
- PriceLabs raw prices: `data/snapshots/2026-12-26/raw/` and `2026-12-27/raw/` (`prices_3547481.json`, `prices_3588993.json`, `prices_3288517.json`).
- Scratch: `/tmp/claude-0/s/091863761857/scratchpad/occupancy27/`.

### What changed since 26 Dec 06:57Z (whole Smoobu account)
**Gross pickup is 2 bookings / 9 n / £2,474.44 room: 1 mapped (P20) and 1 unmapped (Scott Ellis).** There is also **1 cancellation: Scott Ellis Booking.com 3–24 Jan 2027 (nights 3–23 Jan), 21 n, £3,828.68 room.** ctx27 does not mention this cancellation. Account net: **−12 n / −£1,354.24 room**. Mapped net: +5 n / +£868.70.

**1. P20 Waterford Court, Airbnb, 17–22 Jan 2027 (made 26 Dec, Smoobu `created-at` 12:00, `modifiedAt` 12:03:41)**

| | |
|---|---|
| Lead / length of stay | 22 d / 5 n |
| **Room (`total_gbp` = Smoobu basePrice)** | **£868.70 = £173.74 per night**; cleaning £150 on top; Smoobu `price` £1,018.70; commission (host fee) £157.90 = 15.5% of £1,018.70; payout £860.80 |
| Smoobu stored at the 26 Dec 06:57Z pull | 198 / 196 / 207 / 215 / 215 = **£1,031** (= PriceLabs `user_price` in the 27 Dec raw) |
| PriceLabs `price` pushed 26 Dec 07:25:21Z, before the booking; Smoobu now holds it on these nights | 196 / 194 / 205 / 214 / 213 = **£1,022** |
| PriceLabs `uncustomized_price` (same refresh) | 233 / 230 / 243 / 253 / 253 = £1,212. The PriceLabs layers (Reyhan's −8% DSO plus the engine adjustment) take −£190, so price = 0.843 of uncustomized |
| **Paid vs pushed price** | **exactly 0.850 of £1,022 (−£153.30)**; 0.843 of £1,031; 0.717 of uncustomized £1,212 |
| Policy reading | No policy discount applies to a 5-night stay at 22 days' lead: weekly 15% starts at 7 nights, and the P20 last-minute 15% covers 0–14 days (`listing_facts.P20.airbnb_discounts_22oct`). **The 15% is unexplained by policy.** It matches the 15%-within-28-days layer that a-airbnb-rules reads on the Airbnb cards (0.765 = 0.9 × 0.85; this booking shows the 0.85 only). It belongs to a-airbnb-rules and t-airbnb-flex15-1611. Which layer it is: NOT CHECKED (no Airbnb breakdown) |
| PriceLabs | The reservation feed has it (booked 26 Dec 12:00Z, rental £868.70, commission £157.90). **The calendar does not:** the last refresh was 07:25:20Z, so P20 `occupancy_next_30` stays at 53% |

- **It creates a mapped orphan: P20 16 Jan**, 1 night between the 8–16 Jan check-out and the 17 Jan arrival, min 3, £213. The kpi_pack `gaps` lists it too.

**2. Scott Ellis Gardens (3588993, unmapped), Booking.com, 29 Dec 2026–2 Jan 2027 (made 26 Dec, `created-at` 08:00, `modifiedAt` 08:57:12)**

| | |
|---|---|
| Lead / length of stay | 3 d / **4 n (29, 30, 31 Dec, 1 Jan; 2 Jan stays open)** |
| **Room (basePrice, incl. VAT)** | **£1,605.74 = £401.44 per night** (ex VAT £1,338.12 = £334.53 / n, which is the PriceLabs `rental_revenue` / ADR); cleaning £150; Smoobu `price` £1,755.74; VAT element £267.62 (= room / 6); commission £263.36 = 15.0% of £1,755.74 |
| Smoobu stored = PriceLabs `price`, 26 Dec 06:57Z pull (before the sale) | 589 / 545 / 593 / 524 = **£2,251** (the 5-night £2,755 included 2 Jan, £504) |
| **Paid vs Smoobu / PriceLabs** | **0.713 of £2,251 (−£645.26)** |
| vs Booking.com Standard at the policy +15% (estimate; Standard not seen) | ceil(×1.15) = 678 / 627 / 682 / 603 = £2,590 → paid ≈ 0.620 of Standard. Policy: stacked Booking.com promotions explain this, so it is reported, not called a leak. Which promotions stacked: NOT CHECKED |
| vs the Airbnb cards (channel, 26 Dec) | Same 4 nights 29 Dec–2 Jan: card £1,620.72, so Booking.com paid **£14.98 less (0.991)**. The 5-night card 29 Dec–3 Jan (£1,983.60) does not compare like for like |
| PriceLabs | The feed has it (booked 26 Dec 08:00Z, rental £1,338.12). The calendar shows 29 Dec–1 Jan Booked (raw refresh 26 Dec 09:56:41Z) |

- t-scott-ellis-2011's NYE move (29 Dec −8% → −5%) is **moot**: the nights sold on Booking.com at the stored price before any change.

**3. Scott Ellis Gardens, Booking.com 3–24 Jan 2027 (nights 3–23 Jan), CANCELLED. Confirmed by live Smoobu GET at 27 Dec 07:04:46Z.**
- **Lost: 21 n, room £3,828.68 (£182.32 / n), made 10 Dec.**
- Smoobu status is `cancellation`, dates 3–24 Jan unchanged, `modifiedAt` 26 Dec 10:56:57 (Smoobu clock). The same status was in the 06:56:53Z pull.
- PriceLabs `get_pms_reservations` shows `booking_status` cancelled, `cancelled_on` 26 Dec 09:56:58Z, 8 days before arrival. No replacement or modified stay exists for any of 3–23 Jan; those nights are open in Smoobu rates.
- Cancellation fee or payout: NOT CHECKED (the price elements still carry the original £3,978.68).
- **PriceLabs timing:**
  - The 26 Dec 09:56:41Z refresh came 17 s before the cancellation. That is why the 27 Dec snapshot (`pl_kpis.csv`, `raw/prices_3588993.json`) still shows **3–23 Jan as Booked**, next_30 93% and next_60 47%.
  - **The PriceLabs auditor reports a later SEG refresh at 27 Dec 06:56:49Z, with next_30 93% → 20% and next_60 47% → 10%, and a push at 06:56:50Z.** That matches the Smoobu calendar exactly: 6/30 = 20% and 6/60 = 10% on the 27 Dec window (26–28 Dec + 29 Dec–1 Jan booked, everything else open). PriceLabs has now registered the cancellation.
- **Smoobu SEG rates follow that push, not the snapshot raw.** My rates pull (06:56:53Z) came 3 s after the 06:56:50Z push. Smoobu's 2–25 Jan open nights are £6,265 (e.g. 2 Jan £391, 3 Jan £304, 4 Jan £289; same at the 07:04:46Z re-check). The snapshot raw holds the pre-cancellation PriceLabs prices for those nights (£8,329). On 26 Dec Smoobu had 3 Jan £425 and 4 Jan £401.
  - So the −£2,064 gap is snapshot staleness, not a sync fault: the snapshot was pulled before the push.
  - That the new Smoobu figures equal the 06:56:50Z PriceLabs prices is inferred from timing. A night-by-night match is NOT CHECKED (I hold no post-push PriceLabs price file).
  - The sold nights 29 Dec–1 Jan also show lower stored rates in Smoobu now (470 / 427 / 468 / 413). They are booked, so this has no revenue effect.
- Every other unit's Smoobu open-night rates match the snapshot PriceLabs prices within £2.

**Other record changes (no price, date or type change):**
- P13 3090701 27 Dec–3 Jan (`modifiedAt` 26 Dec 09:45:33).
- P06 27 Dec–4 Jan (26 Dec 17:27:27).
- P04 21–24 Dec (27 Dec 04:37:10).
- Day-of-arrival or post-stay touches. Content NOT CHECKED.

**Availability changes (Smoobu rates, 26 → 27 Dec):**
- P20 17–21 Jan closed (the sale).
- SEG 29 Dec–1 Jan closed (the sale) and **3–23 Jan opened (the cancellation)**.
- No other unit changed availability.

**Min-stay changes on open nights:**
- **P12 27 Dec 2 → 1** (£262 → £336; tonight is now sellable as a single night).
- P06 26 Dec 2 → 1, after the fact.
- Window-edge nights: P12 24 Feb 4 → 3; P14 24–25 Feb 4 → 3.
- Author: NOT CHECKED (PriceLabs auditor).

**Smoobu list prices on open nights present in both pulls** (27 Dec–25 Feb; not a recommendation):
- P14 −£1,769 (**£565 → £536 on every open night: Smoobu took the £536 minimum**; it equals PriceLabs).
- P05 −£503 (29 Dec blocker £1,979 → £1,788; 4–10 Jan −£27 to −£61 a night).
- **P06 +£450** (after PriceLabs registered the sale: 11 / 12 Jan £200 → £240 / £241; 21–25 Jan +£39 to +£70).
- P13 3064856 −£196 / 3090701 −£157.
- SEG −£180 on nights open both days (2 Jan £504 → £391; 24 Jan £310 → £226).
- P12 +£92.
- P11 −£28.
- P20 −£26.
- P04 −£18.
- EW13 +£14.
- EW19 +£38.

### Sold on 26 or 27 Dec? EW13, SEG, P12, P11, P06, P14 (Smoobu GET only, 27 Dec 06:56:53Z)
| Unit | 26 Dec | 27 Dec (tonight) |
|---|---|---|
| EW13 | **unsold** (lapsed; after the fact £228, min 2) | **open, unsold**: £232, min 2; run 27–28 Dec (2 n, £502, min 2/2). 28 Dec is unsellable as an arrival (min 2, 1 night to the 29 Dec check-in) |
| SEG | booked (Airbnb 26–29 Dec, made 29 Nov); no new night | booked (same stay). **Sold on 26 Dec: 29 Dec–2 Jan (Booking.com). Cancelled on 26 Dec: 3–24 Jan** |
| P12 (continuing) | **unsold** (lapsed; £262, min 2) | **open, unsold**: **£336, min 1** (was £262, min 2) |
| P11 | booked (Booking.com 26 Dec–3 Jan, made 21 Sep); not a new sale | booked (same stay) |
| P06 | **unsold** (lapsed; after the fact £293, min 1) | booked (Airbnb 27 Dec–4 Jan, made 8 Dec); not a new sale |
| P14 | **unsold** (£536, min 4) | **open, unsold**: £536, min 4 (special setup, numbers only) |

**No booking was made on 27 Dec by 07:04Z.** The only bookings made on 26 Dec were P20 17–22 Jan and SEG 29 Dec–2 Jan.

### PriceLabs next_7 / next_30 moves (pl_kpis 26 → 27 Dec), explained from Smoobu
The window starts on the listing's last PriceLabs refresh date: 26 Dec for most units, 27 Dec for P04 and EW19. This fits every value below. PriceLabs counts blocked nights as occupied.

| Unit | Move | Cause | Evidence |
|---|---|---|---|
| SEG | next_7 57% → **100%** | **sale** | 26–28 Dec booked (old stay) + 29 Dec–1 Jan (sale) = 7/7 |
| SEG | next_30 83% → 93%, next_60 42% → 47% (snapshot); **then 20% / 10% at the 27 Dec 06:56:49Z refresh (PriceLabs auditor)** | **sale (+4 n), then the 3–23 Jan cancellation (−21 n)** | Snapshot (refresh 26 Dec 09:56:41Z): 28/30, 28/60, cancellation not yet seen. After the 06:56:49Z refresh, on the 27 Dec window: 6/30, 6/60, matching Smoobu |
| P11 | next_7 86% → **100%** | **window roll, no sale** | 26 Dec–1 Jan all inside the 26 Dec–3 Jan stay (made 21 Sep): 7/7 |
| P12 | next_7 57% → **71%** | **window roll, no sale** | 26, 27 Dec open; 28 Dec–1 Jan booked (28 Dec–6 Jan stay, made 3 Dec): 5/7 |
| P06 | next_7 71% → **86%** | **window roll** | 26 Dec open; 27 Dec–1 Jan booked: 6/7 |
| P06 | next_30 27% → **53%** | **calendar change: PriceLabs registered the 13–21 Jan sale** (refresh 26 Dec 19:57:24Z; 13–20 Jan now Booked) | 27 Dec–3 Jan + 13–20 Jan = 16/30 |
| P06 | next_60 52% → **67%** | same + roll | 16 booked + 24 blocked (31 Jan–23 Feb) = 40/60 |
| EW13 | next_7 43% → **57%** | **window roll, no sale** | 26–28 Dec open; 29 Dec–1 Jan booked: 4/7 |
| EW13 | next_30 83% → 87% | window roll | 25 Dec open left; 24 Jan booked (35-night stay) entered: 26/30 |
| P04 | next_30 40% → 37%, next_60 20% → 18% | window roll | refreshed 27 Dec: 26 Dec booked left; 11/30, 11/60 |
| P20 | next_30 57% → **53%**, next_60 40% → 38% | **window roll; the sale is not counted** | refresh 07:25:20Z, before the 12:00 sale: 16/30 (26 Dec blocked counted). Including the sale: 21/30 = 70% |
| P13 | next_30 30% → 27%, next_60 15% → 13% | window roll | 25 Dec booked left: 8/30, 8/60 |
| P05 | next_30 60% → 57%, next_60 45% → 43% | window roll | 25 Dec booked left: 17/30, 26/60 |
| EW19 | next_60 93% → 92% | window roll | refreshed 27 Dec: 55/60 |

**The PriceLabs auditor's questions:**
- **Did PriceLabs register the P06 13–21 Jan booking?** Yes: calendar refresh 26 Dec 19:57:24Z.
- **Did it register the P20 17–22 Jan booking?** Feed yes, calendar not yet.
- **Did it register the SEG sale?** Feed and calendar yes.
- **Did it register the SEG cancellation?** Feed yes (`cancelled_on` 09:56:58Z). The calendar has it at the 27 Dec 06:56:49Z refresh (auditor), not in our snapshot.
- **Did Smoobu take P14's £536 minimum?** Yes: all 61 open nights are £536 = PriceLabs.

### Forward occupancy (Smoobu 27 Dec 06:56Z; handback-aware per policy; blocked nights excluded)
Next 30 = 27 Dec–25 Jan; next 60 = 27 Dec–24 Feb. Room revenue comes from reservations.csv.

| View | Next 30 | 26 Dec | Next 60 | 26 Dec |
|---|---|---|---|---|
| **Handback-aware** | **77/210 = 36.7%, £18,422.19; ADR £239.25, RevPAR £87.72** | 76/209 = 36.4%, £18,764.09 | **99/395 = 25.1%, £23,039.54; ADR £232.72, RevPAR £58.33** | 98/395 = 24.8%, £23,381.44 |
| Continuing (P12 after 13 Dec counted) | 86/240 = 35.8%, £20,275.26; ADR £235.76, RevPAR £84.48 | 85/239 = 35.6%, £20,617.16 | 108/455 = 23.7%, £24,892.61; ADR £230.49, RevPAR £54.71 | 107/455 = 23.5%, £25,234.51 |

**Reconciliation (exact to 1p):**
- 26 Dec left the window: 4 booked (£1,210.61: P04, P05, P11, P13) + 2 open (P06, P14; both lapsed unsold). P20 26 Dec was blocked, not inventory.
- 25 Jan entered: 0 booked + 7 open. 24 Feb entered (next 60): 6 open (P06 blocked).
- P20 sale: +5 n / +£868.70.
- Next 30: 76 − 4 + 5 = **77**; 209 − 6 + 7 = **210**; £18,764.09 − £1,210.61 + £868.70 = £18,422.18 (1p).
- Next 60: 98 − 4 + 5 = **99**; 395 − 6 + 6 = **395**; £23,381.44 − £1,210.61 + £868.70 = £23,039.53 (1p).

| Ref | Next 30 booked / occ / revenue / ADR / RevPAR | Next 60 booked / occ / revenue | Δ next 30 vs 26 Dec |
|---|---|---|---|
| P04 | 11/30 = 36.7% / £1,363.61 / £123.96 / £45.45 | 11/60 = 18.3% / £1,363.61 | −1 / −£115.00 (roll) |
| P05 | 16/30 = 53.3% / £6,400.14 / £400.01 / £213.34 | 25/60 = 41.7% / £9,207.66 | −1 / −£646.85 (roll) |
| P06 | 16/30 = 53.3% / £3,115.88 / £194.74 / £103.86 | 16/35 = 45.7% (blocked from 31 Jan) / £3,115.88 | 0 (26 Dec lapsed open) |
| P11 | 7/30 = **23.3%** / £1,964.24 / £280.61 / £65.47 | 13/60 = 21.7% / £2,798.71 | −1 / −£280.61 (roll) |
| P12 | no inventory (continuing 9/30 = 30.0% / £1,853.07 / £205.90 / £61.77) | 0 (continuing 9/60 = 15.0%) | 0 |
| P13 | 7/30 = **23.3%** / £1,766.00 / £252.29 / £58.87 | 7/60 = 11.7% / £1,766.00 | −1 / −£168.15 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| **P20** | **20/30 = 66.7%** / £3,812.32 / £190.62 / £127.08 | 27/60 = 45.0% / £4,787.68 | **+5 / +£868.70 (sale)**; inventory 29 → 30 |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total** | **77/210 = 36.7% / £18,422.19** | **99/395 = 25.1% / £23,039.54** | +1 n / −£341.90 |

- kpi_pack `forward_occ_30` (the pack's own window and denominator): P04 0.345, P05 0.517, P06 0.517, P11 0.207, P13 0.207, P20 0.655.
- PriceLabs `occupancy_next_30` (pl_kpis 27 Dec snapshot): P04 37%, P05 57%, P06 53%, P11 27%, P12 30%, P13 27%, P20 53% (sale not counted), SEG 93% (pre-cancellation; 20% after the 06:56:49Z refresh per the auditor), EW13 87%, EW19 97%.
- PriceLabs `market_occupancy_next_30` (pl_kpis 27 Dec): P01 28%, P02 33%, P03 43%, P04 19%, P05 38%, P06 37%, P07 25%, P08 39%, P09 27%, P10 26%, P11 34%, P12 33%, P13 30%, P14 27%, P20 28%, SEG 34%, EW13 37%, EW19 37%.

### Pickup, net of cancellations
- **Since 26 Dec 06:57Z, mapped: +1 booking / +5 n / +£868.70 room** (P20 Airbnb). There was no mapped cancellation.
- **Unmapped:** SEG +1 / +4 n / +£1,605.74 and SEG −1 cancelled / −21 n / −£3,828.68, so SEG net is −17 n / −£2,222.94. EW13 and EW19: no change.
- **7 days, made 21–27 Dec, mapped: 5 bookings / 31 n / £6,840.04** (kpi_pack `pickup_7d`). 26 Dec: 5 / 29 / £6,314.82.
  - P04 21–24 Dec (made 20 Dec, 3 n, £343.48) dropped off; P20 entered.
  - P04 1 / 3 / £286.87 (15–18 Jan, made 24 Dec).
  - P05 1 / 9 / £3,819.12 (29 Apr–8 May, made 24 Dec).
  - P06 1 / 8 / £1,030.88 (13–21 Jan, made 25 Dec).
  - P11 1 / 6 / £834.47 (1–7 Feb, made 21 Dec).
  - **P20 1 / 5 / £868.70** (17–22 Jan, made 26 Dec).
  - There is no mapped cancellation in the window.
- **Unmapped 7 days:** SEG 1 / 4 / £1,605.74 gross, −£2,222.94 net of the cancellation.

### Pace vs STLY
Source: kpi_pack. The 30-day window is 27 Dec–25 Jan; the 90-day window starts 27 Dec. STLY = the same dates last year as booked by 27 Dec 2025.
- **No STLY, pace UNKNOWN:** P01, P04, P05, P06, P14, P20 and the three unmapped units. On the books (kpi_pack):
  - P05: 30 d 16 n / £6,400.14; 90 d 33 n / £12,992.24.
  - P06: 30 d = 90 d 16 n / £3,115.88.
  - **P20: 30 d 20 n / £3,812.32 (was 15 / £2,943.62); 90 d 27 n / £4,787.68.**
- **P11:**
  - `pace_30`: 7 n / £1,964.24 vs 27 n / £3,921.84 = **−20 n / −£1,957.60 / −49.9%** (26 Dec: −44.4%). Our 26 Dec booked night (£280.61) left. STLY: 26 Dec 2025 left (£229.60), 25 Jan 2026 entered (£113.72).
  - `pace_90`: 13 / £2,798.70 vs 34 / £5,108.52 = **−21 n / −£2,309.82 / −45.2%** (was −42.3%).
- **P12 (continuing):**
  - `pace_30`: 9 / £1,853.07 vs 18 / £3,195.79 = **−9 n / −£1,342.72 / −42.0%** (was −48.0%, because STLY 26 Dec 2025, £366.98, left the window). Our books are unchanged.
  - `pace_90`: 9 vs 36 / £5,697.85 = −27 n / −£3,844.78 / −67.5%.
- **P13:** `pace_30` = `pace_90` = 7 n / £1,766.00 vs 13 n / £2,035.44 = **−6 n / −£269.44 / −13.2%** (was −11.9%). Our 26 Dec night (£168.15) and STLY 26 Dec 2025 (£160.06) both left. STLY is incomplete (history starts Dec 2025).
- P02: blocked on purpose, not assessed (kpi_pack STLY 30 d 6 n / £715.78; 90 d 44 n / £4,720.46).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): running effect, recomputed on 27 Dec files
The method is unchanged:
- Stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` from the 27 Dec reservations.csv, joined to the 27 Dec Smoobu pull.
- Cumulative. Handback-aware counts only nights up to each unit's policy handback date.

Results:
- **Raised group: continuing +105 n / +£25,476.45; handback-aware +95 n / +£23,434.35. Unchanged since 26 Dec.** No raised unit booked or cancelled.
- **Like-for-like, excluding P06 stays on reopened nights (42 n / £8,986.55): handback-aware +53 n / +£14,447.80; continuing +63 n / +£16,489.90. Unchanged.**

| Unit | Net since 18 Oct (27 Dec) | Change vs 26 Dec |
|---|---|---|
| P01 | 0 / £0 | none (handed back after 20 Dec) |
| P05 | +36 / +£12,400.07 | none |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | +3 / −£693.08 | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Comparison groups:** P04 +63 / +£7,725.28 (unchanged); P13 +31 / +£4,992.51 (unchanged).
- **Unraised (P02, P08, P10, P14, P20) +75 / +£13,568.27, was +70 / +£12,699.57:** the P20 17–22 Jan sale, +5 / +£868.70. P20 is now +66 / +£12,366.67; P08 +9 / +£1,201.60.
- **What changed since yesterday:** only the unraised comparison group moved (P20). The raised group and the like-for-like view are flat.
- **Same-length window before (context only).** Gross bookings by `booked_on`, current status, now 69 days each:

  | Group | 19 Oct–26 Dec: made | still confirmed | 11 Aug–18 Oct: made | still confirmed |
  |---|---|---|---|---|
  | Raised group | 46 / 213 n / £47,065.26 | 32 / 154 n / £34,507.69 | 93 / 525 n / £113,374.99 | 70 / 382 n / £86,000.50 |
  | P04 | 24 / 98 n / £12,934.57 | 16 / 63 n / £7,725.28 | none (not yet in Smoobu) | — |
  | P13 | 9 / 48 n / £7,953.31 | 5 / 31 n / £4,992.51 | 14 / 69 n / £10,492.45 | 13 / 60 n / £9,024.19 |
  | Unraised | **18 / 87 n / £15,840.03** | **14 / 75 n / £13,568.27** | 26 / 194 n / £24,941.62 | 23 / 170 n / £22,396.63 |

  - Only the unraised "after" column gained (P20). No booking in any group was made on 11 Aug, so the "before" column is unchanged.
  - This view is not handback-aware, and the two windows sell different stay seasons, so it does not isolate the price rise.

### Per-property table
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (27 Nov–26 Dec).
- Fwd occ30: Smoobu 27 Dec 06:56Z, 27 Dec–25 Jan, non-blocked nights, handback-aware. The PriceLabs market next 30 is in brackets.
- Pace30: kpi_pack `pace_30`.
- Pickup: made 21–27 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 10.0% | £152.13 | £15.21 | no inventory (28%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (33%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (43%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £124.08† | £86.86† | **36.7% 11/30** (19%) | UNKNOWN: no STLY | +3 n / +£286.87 | **Soft** |
| P05 | St John's Wood | 70.0% | £528.42 | £369.90 | **53.3% 16/30** (38%) | UNKNOWN: no STLY | +9 n / +£3,819.12 | **Soft** |
| P06 | Marylebone | 63.3% | £232.00 | £146.93 | **53.3% 16/30** (37%) | UNKNOWN: no STLY | +8 n / +£1,030.88 | **Soft** |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (25%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (39%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (27%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (26%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £191.78 | £108.68 | **23.3% 7/30** (34%) | **−20 n / −£1,957.60 / −49.9%** (STLY incomplete) | +6 n / +£834.47 | **Soft** |
| P12 | Mile End | 46.7% | £209.44 | £97.74 | no inventory; continuing **30.0% 9/30** (33%) | continuing −9 n / −£1,342.72 / −42.0% | 0 | Not classified: handed back / **Soft** (continuing) |
| P13 | Shepherd's Bush (one flat) | 76.7% | £138.63 | £106.29 | **23.3% 7/30** (30%) | **−6 n / −£269.44 / −13.2%** (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (27%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 80.0% | £197.60 | £158.08 | **66.7% 20/30** (28%) | UNKNOWN: no STLY | +5 n / +£868.70 | **Unclassifiable** (new: 60–85%, no STLY) |
| SEG | Scott Ellis Gardens (unmapped) | 66.7% 6/9 non-blocked‡ | £312.56‡ | £208.37‡ | **20.0% 6/30** (34%) | UNKNOWN | −17 n / −£2,222.94 | **Soft** (new: cancellation) |
| EW13 | Eagle Wharf 13 (unmapped) | 43.5% 10/23‡ | £147.31‡ | £64.05‡ | **90.0% 27/30** (37%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |
| EW19 | Eagle Wharf 19 (unmapped) | 47.8% 11/23‡ | £156.64‡ | £74.92‡ | **96.7% 29/30** (37%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (27 Nov–26 Dec) is computed here from the live Smoobu GET (basePrice), with pre-launch blocks excluded from inventory (SEG 21, EW13 7, EW19 7 blocked nights). These figures are not in kpi_pack.

**Classes (mapped, handback-aware):**
- Compressed: 0.
- On track: 0.
- **Soft: 6** (P04, P05, P06, P11, P13, P14).
- **Unclassifiable: 6** (P20, P15–P19).
- Not classified: 8 (P01, P02, P03, P07, P08, P09, P10, P12).

**Changes since 26 Dec:**
- **P20 Soft → Unclassifiable:** 51.7% → 66.7% from the 17–22 Jan sale, which lifts it over 60%. There is no STLY to test for Compressed or On track.
- **SEG Unclassifiable → Soft:** 80.0% → 20.0%. The 3–24 Jan cancellation (−21 n) outweighs the NYE sale (+4 n).
- **EW13 / EW19 stay Compressed** (90.0% / 96.7%), all on the long stays already sold at 0.68 of price (t-ew-longstay-1812). This is not short-stay demand.
- P11 and P13 slipped further behind STLY (−49.9% and −13.2%) by window roll alone.

**Booking profile** (kpi_pack, confirmed bookings, last 365 days; bookings / median lead / median LOS / channel revenue share):
- Changed:
  - **P20 14 / 22 d (was 9) / 7 / Airbnb 100%.** The pack takes the upper-middle of 14 leads; the mean of the two middle values is 15.5 d.
  - P11 72 (was 73; 2025 stay left) / 28 d / 4 / Booking.com 56.2%, Airbnb 41.8%, Agoda 1.9%.
  - P13 85 (was 86) / 22 d / 3 / Booking.com 50.0%, Airbnb 49.1%, Agoda 0.9%.
- Unchanged:
  - P04 12 / 13 d / 3 / Airbnb 84.1%, Booking.com 15.9%.
  - P05 65 / 44 d / 4 / Airbnb 100%.
  - P06 40 / 13 d / 4 / Airbnb 72.0%, Booking.com 28.0%.
  - P12 70 / 29 d / 4 / Booking.com 88.9%, Airbnb 11.1%.
  - P02 64 / 38 d / 4 / Airbnb 54.1%, Booking.com 42.5%, Direct 3.4%.
  - P01 20 / 15 d / 5 / Airbnb 79.9%, Website 13.3%, Booking.com 6.8%.
  - P08 22 / 15 d / 6 / Airbnb 77.3%, Booking.com 22.7%.
  - P09 25 / 18 d / 5 / Airbnb 57.3%, Booking.com 41.2%, Direct 1.5%.
  - P10 22 / 12 d / 5 / Airbnb 69.3%, Booking.com 27.6%, Website 3.1%.
  - P07 5 / 3 d / 4 / Airbnb 100%.
  - P14 1 / 57 d / 10 / Airbnb 100%.

### Orphan gaps and unsellable arrivals (Smoobu `/api/rates` 27 Dec 06:56Z; P13 read as one calendar)
**One new orphan run between two bookings: P20 16 Jan 2027.**

| Unit | Orphan night | Between | Min stay | List price |
|---|---|---|---|---|
| **P20** | **16 Jan** | the 8–16 Jan check-out and the new 17 Jan check-in | 3 | £213 |

- It is in kpi_pack `gaps` too (`from 2027-01-16, nights 1, min_stay 3`). There is no other orphan in the next 60 days on any mapped or unmapped unit, in either P12 view.
- The SEG 2 Jan night that was unsellable yesterday is now the first night of an open run (2–25 Jan) because of the cancellation.

**Last nights unsellable as an arrival, next 30** (night, min, nights to the next check-in, list price):

| Unit | Night | Min | Nights to next check-in | List price |
|---|---|---|---|---|
| EW13 | 28 Dec | 2 | 1 | £270 |
| P20 | 7 Jan | 2 | 1 | £204 |
| P06 | 10 Jan | 4 | 3 | £205 |
| P06 | 11 Jan | 3 | 2 | £240 |
| P06 | 12 Jan | 3 | 1 | £241 |
| P05 | 11 Jan | 2 | 1 | £392 |
| P04 | 13 Jan | 3 | 2 | £122 |
| P04 | 14 Jan | 3 | 1 | £125 |
| **P20 (new)** | **16 Jan** | 3 | 1 | £213 (orphan above) |

- Gone since 26 Dec: P06 26 Dec (lapsed), **P12 27 Dec (now min 1, sellable)** and SEG 2 Jan (cancellation).
- Next 31–60 days (unchanged apart from price):
  - P05 27 Jan (min 3, 2, £344) and 28 Jan (min 3, 1, £357); P05 5 Feb (min 2, 1, £416).
  - P06 29 Jan (min 4, 2, £249) and 30 Jan (min 4, 1, £248).
  - P11 30 Jan (min 3, 2, £217) and 31 Jan (min 3, 1, £176).
  - P20 30 Jan (min 2, 1, £233).
- **Single bookable nights (min 1):** P12 27 Dec tonight (£336, continuing view); P05 29 Dec (£1,788, the blocker, a-reyhan-0912); EW19 30 Dec (£338); EW13 3 Jan (£200).
- **Short runs:** EW13 27–28 Dec (min 2/2, £502).

### Gaps to fill: open nights, next 30 (27 Dec–25 Jan; Smoobu list prices, not lost revenue)
**133 nights handback-aware; 154 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | £536 every night, £16,080 (special setup: numbers only) |
| P11 | 23 | 3–25 Jan (£3,567) |
| P13 | 23 | 3–25 Jan (£3,642 on 3064856 / £3,878 on 3090701) |
| P04 | 19 | 4–14 Jan (11 n, £1,353, min 3); 18–25 Jan (8 n, £1,010, min 3) |
| P06 | 14 | 4–12 Jan (9 n, £1,997); 21–25 Jan (5 n, £1,329, start of the 21–30 Jan run) |
| P05 | 14 | 29 Dec (£1,788, min 1); 4–11 Jan (8 n, £2,728); 21–25 Jan (5 n, £1,943, start of the 21–28 Jan run) |
| P20 | 10 | 3–7 Jan (5 n, £1,053, min 2); **16 Jan (orphan, £213)**; 22–25 Jan (4 n, £849, min 3) |
| P12, continuing only | 21 | 27 Dec (£336, min 1); 6–25 Jan (20 n, £3,837) |

- **Check:** 30 + 23 + 23 + 19 + 14 + 14 + 10 = **133 = 210 − 77**; 133 + 21 = **154 = 240 − 86**.
- **Unmapped:**
  - **Scott Ellis 2–25 Jan: 24 n, £6,265** (Smoobu after the 06:56:50Z push; min 2–4). This is new inventory from the cancellation.
  - EW13 27–28 Dec (2 n, £502) and 3 Jan (£200).
  - EW19 30 Dec (£338).
- **Tonight (27 Dec) open:** P14 £536, EW13 £232 (min 2), P12 (continuing) £336 (min 1).
- **P06 reopened January:** 19 nights still open at **£4,465** (was £4,015), **0 at the £200 minimum** (was 5). PriceLabs repriced after it registered the sale. The "Blocked channel" record still starts 31 Jan (`modifiedAt` 23 Dec 16:33:57, unchanged).

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET).

| Unit | Next 30 (27 Dec–25 Jan) | 26 Dec | Next 60 (27 Dec–24 Feb) | Cause |
|---|---|---|---|---|
| **Scott Ellis** | **6/30 = 20.0%, £2,392.94** (ADR £398.82, RevPAR £79.76) | 24/30, £5,009.48 | 6/60 = 10.0%, £2,392.94 | 26 Dec booked left (−£393.60); **3–23 Jan cancelled (−21 n, −£3,828.68)**; 29 Dec–1 Jan sold (+4 n, +£1,605.74). 24 − 1 − 21 + 4 = 6; £5,009.48 − £393.60 − £3,828.68 + £1,605.74 = £2,392.94. Same 20% / 10% as PriceLabs after its 06:56:49Z refresh |
| EW13 | **27/30 = 90.0%, £3,556.44** (ADR £131.72, RevPAR £118.55) | 26/30, £3,434.98 | 40/60 = 66.7%, £5,135.52 | window roll: 26 Dec open left (unsold), 25 Jan booked entered (+£121.47) |
| EW19 | **29/30 = 96.7%, £3,852.31** (ADR £132.84, RevPAR £128.41) | 29/30, £3,890.00 | 55/60 = 91.7%, £7,204.71 | window roll: 26 Dec booked left (−£166.63), 25 Jan booked entered (+£128.94) |

### Status of yesterday's top 5 (occupancy data only; Smoobu GET)
1. **1455 (Airbnb, unsynced):** NOT CHECKED here (channel agent).
2. **P12 (a-p12-handback-0412, day 24):** still on sale. 26 Dec lapsed unsold. **27 Dec reopened as a single night (min 2 → 1, £262 → £336)**, author NOT CHECKED. 6–25 Jan open (20 n, £3,837).
   **P06 (a-p06-reopen-0912):** the opening still stands. PriceLabs now shows 13–20 Jan as booked (refresh 26 Dec 19:57:24Z), and the open nights rose to £4,465 with none at £200. Neither confirmed nor reverted, as far as the data show.
   **P13 Monthly:** NOT CHECKED here.
3. **SEG NYE (t-scott-ellis-2011):** **sold on Booking.com, 29 Dec–2 Jan, £1,605.74 room = 0.713 of the stored £2,251**, without the DSO change, so the proposed move is moot. **But the 3–24 Jan Booking.com stay was cancelled the same morning** (−£3,828.68), and SEG next 30 is now 20%.
4. **Reyhan's 25 Dec saves:**
   - EW13 28 Dec min 1: **not applied** (min 2; still unsellable).
   - P11 30 Jan min 2 / 31 Jan min 1: **not applied** (min 3 / 3).
   - **P14 £536: Smoobu took it** (all open nights £536 = PriceLabs).
   - P11 3–7 Jan: Smoobu £731 → £736 (not the £771 / £772 asked).
5. **Discount reverts:** NOT CHECKED here (comp and PriceLabs agents).

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, Scott Ellis, EW13 or EW19, so their pace is UNKNOWN. It is incomplete for P11, P12 and P13 (Smoobu history starts Dec 2025).
- P20 17–22 Jan: which Airbnb layer makes the 15% (paid exactly 0.850 of the pushed £1,022) is NOT CHECKED (no Airbnb price breakdown). PriceLabs calendar has not registered it (refresh 26 Dec 07:25:20Z), so P20 `occupancy_next_30` 53% and `next_60` 38% exclude it.
- SEG 29 Dec–2 Jan: the Booking.com Standard rate and the stacked promotions are NOT CHECKED (Booking.com not opened; the £2,590 Standard is an estimate from policy +15%). Exactly what Smoobu held at 08:00 on 26 Dec is NOT CHECKED (last read 06:57Z).
- SEG 3–24 Jan cancellation: cancellation fee or payout NOT CHECKED. The 27 Dec snapshot (`pl_kpis.csv`, `raw/prices_3588993.json`) predates PriceLabs registering it, so its SEG 93% / 47% and its 3–23 Jan prices are stale. The post-cancellation PriceLabs prices (06:56:50Z push) are not in any file I hold, so a night-by-night Smoobu = PriceLabs check on 2–25 Jan is NOT CHECKED. The 20% / 10% figures are from the PriceLabs auditor.
- Authors of the P12 27 Dec min 2 → 1 and £262 → £336 change, the P06 26 Dec min 1 change, and the P14 / P12 24–25 Feb min changes are NOT CHECKED here (PriceLabs auditor).
- The content of the Smoobu touches on P13 3090701 27 Dec–3 Jan, P06 27 Dec–4 Jan (26 Dec) and P04 21–24 Dec (27 Dec 04:37:10) is NOT CHECKED. Price, dates and type are unchanged.
- kpi_pack:
  - P04 `last365` is null; P03 is not in Smoobu; P15–P19 are not mapped.
  - Market, comps and channel_checks are `empty` (ARI / RGI / price percentiles UNKNOWN).
  - `pickup_7d` counts confirmed bookings only; `forward_occ_30` uses its own window and denominator; `median_lead_days` takes the upper-middle value.
  - Unmapped units are not in the pack; their figures are computed here from Smoobu.
- The stored state of past nights (26 Dec) is a Smoobu rates GET read after the fact.
- Smoobu pagination fault (day 31): the full pull missed 4 ids; the month pulls recovered them (all outside every window).
- Revenue scope: room only; Booking.com room revenue includes VAT. Open and lapsed values are list prices, not lost revenue.
