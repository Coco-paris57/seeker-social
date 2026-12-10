## Occupancy & performance

**Portfolio, last 30 nights (10 Nov–9 Dec 2026), 14 units with Smoobu history:** 187 n, £37,789.08, occupancy 44.5%, ADR £202.08, RevPAR £89.97 (source: `reports/2026-12-10/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded). Both P12 views give the same figure because no P12 night in this window falls after 13 Dec.
- **Reconciliation to yesterday (9 Nov–8 Dec: 188 n / £37,400.56):**
  - 9 Nov leaves: −6 booked (P01 £152.13, P08 £129.41, P09 £90.68, P10 £105.96, P11 £146.80, P12 £133.27 = £758.25).
  - 9 Dec enters: +5 booked (P05 £433.25, P06 £237.15, P11 £100.56, P12 £189.03, P20 £186.78 = £1,146.77). P04, P13 and P14 lapsed unsold on 9 Dec.
  - 188 − 6 + 5 = **187**. £37,400.56 − £758.25 + £1,146.77 = **£37,789.08** (exact).

**Last 365 nights (10 Dec 2025–9 Dec 2026):** 2,309 n, £430,599.93, occupancy 48.7%, ADR £186.49, RevPAR £90.75 (kpi_pack `portfolio_last365`). Yesterday 2,306 n / £429,643.04.
- 9 Dec 2025 leaves: −2 n (P02 £91.61, P12 £98.28). 9 Dec 2026 enters: +5 n / £1,146.77.
- 2,306 − 2 + 5 = **2,309**. £429,643.04 − £189.89 + £1,146.77 = £430,599.92 against the pack's £430,599.93 (1p rounding).
- P04 is still null in the pack's last 365.

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` and GET `/api/rates` (25 Nov 2026–12 Feb 2027) pulled **10 Dec 07:06:26Z**. Guest, reference, party-size and id fields are dropped from the saved extract.
- Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ10/`.
- **Pagination fault, fourteenth day.** The full pull returned 912 rows, 911 of them unique. Month pulls recovered the same 1 record (P09 26–27 Jun 2026), which is outside every window.
- **Mapped rows:** 734 live against 730 in `data/snapshots/2026-12-10/reservations.csv`. The 4 differences are the same Dec-2025-edge rows as yesterday, outside every window. **`reservations.csv` is byte-identical to 9 Dec's (`cmp`): confirmed.**
- Reservations and `/api/rates` agree on every unit-night in the next 60, in both P12 views (0 mismatches).

### What changed overnight (9 Dec 07:05Z → 10 Dec 07:06Z)
- **Mapped units: 0 new bookings, 0 cancellations, 0 date or amount changes, 0 new block records.** Latest `created-at` is still 8 Dec 22:13.
- Record-by-record diff of the two live pulls: **3 records differ, and in each the only kept field that differs is `modifiedAt`**:
  1. P11 Booking.com 9–14 Dec: 9 Dec 01:11:50 → **9 Dec 20:25:55**.
  2. P04 16–20 Dec: 30 Nov 00:12:13 → 10 Dec 01:40:26.
  3. P04 27 Dec–4 Jan: 18 Nov 09:27:08 → 9 Dec 08:51:57.
  - What was touched is NOT CHECKED: it would be in the dropped guest/notice fields, which this extract does not keep.
- **`/api/rates`, 10 Dec–7 Feb: no availability or minimum-stay change** on any mapped unit, Scott Ellis, EW13 or EW19. Prices moved only (see the pricelabs section).
- **Unmapped units:** no record changed.

### Forward occupancy (Smoobu, handback-aware per policy)
**Window roll:** the next 30 is now 10 Dec–8 Jan (yesterday 9 Dec–7 Jan), and the next 60 is 10 Dec–7 Feb (yesterday 9 Dec–6 Feb). **9 Dec leaves; 8 Jan enters the 30-day window and 7 Feb the 60-day window.** (10 Dec is tonight and is still inside both windows. 9 Jan is outside both.)

**Booked next 30 (10 Dec–8 Jan): 109 of 209 non-blocked nights = 52.2%, £30,103.47 room revenue.** Yesterday 114/211 = 54.0%, £31,250.24.
**Booked next 60 (10 Dec–7 Feb): 131/389 = 33.7%, £34,911.81.** Yesterday 135/391 = 34.5%, £35,761.15.
**Continuing view (P12 inventory after 13 Dec counted, all else equal):**
- **Next 30: 119/235 = 50.6%, £32,145.57.** Yesterday 124/236 = 52.5%, £33,292.34.
- **Next 60: 141/445 = 31.7%, £36,953.90.** Yesterday 145/446 = 32.5%, £37,803.25.

**Excluded:**
- Policy blocks: P02, P03 and P07 fully; **P06 from 4 Jan only** (the Smoobu block still starts 4 Jan).
- Handed back: P08, P09 and P10 fully; P12 after 13 Dec (policy view only); P01 after 20 Dec.
- P01 is blocked to 20 Dec, so it has no inventory in either window.

**Reconciliation, handback-aware next 30 (114/211 → 109/209):**
- 9 Dec leaves: −5 booked (P05 £433.25, P06 £237.15, P11 £100.56, P12 £189.03, P20 £186.78 = **£1,146.77**). Inventory −8: those 5 plus P04, P13 and P14, which were open.
- 8 Jan enters: 0 booked. Inventory +6: P04, P05, P11, P13, P14 and P20 are open. P06 8 Jan is blocked and P12 8 Jan is after handback, so neither counts.
- Night-by-night, 10 Dec–7 Jan: **no state or value change.**
- 114 − 5 = **109**. 211 − 8 + 6 = **209**. £31,250.24 − £1,146.77 = **£30,103.47** (exact).

**Next 60, handback-aware (135/391 → 131/389):**
- The same 9 Dec leaves.
- 7 Feb enters with **P05 booked (£297.43, the 6–11 Feb stay)** and 5 open (P04, P11, P13, P14, P20). P06 is blocked and P12 is handed back.
- 135 − 5 + 1 = **131**. 391 − 8 + 6 = **389**. £35,761.15 − £1,146.77 + £297.43 = **£34,911.81** (exact).

**Continuing:**
- Next 30: 124 − 5 = **119**. Inventory 236 − 8 + 7 (P12 8 Jan, open, also enters) = **235**. £33,292.34 − £1,146.77 = **£32,145.57** (exact).
- Next 60: 145 − 5 + 1 = **141**. Inventory 446 − 8 + 7 = **445**. £37,803.25 − £1,146.77 + £297.43 = £36,953.91 against the computed £36,953.90 (1p rounding).
- **Continuing − handback-aware = P12 only:** +10 booked / +26 inventory / +£2,042.10 in the next 30; +10 / +56 / +£2,042.09 in the next 60.

**kpi_pack `forward_occ_30` runs 11 Dec–8 Jan** (29 nights, the span of the price files), so it leaves out tonight: P04 58.6%, P05 69.0%, P06 66.7% ex-blocks, P11 51.7%, P12 100%, P13 48.3%, P20 58.6%. The Smoobu 10 Dec–8 Jan figures below are the ones used here.

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue | Δ next 30 vs yesterday |
|---|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 | — |
| P04 | 18/30 / £2,238.00 | 18/60 | 30.0% | £2,238.00 | 9 Dec open left, 8 Jan open entered |
| P05 | 21/30 / £11,978.57 | 36/60 | 60.0% | £15,811.55 | −1 / −£433.25 (9 Dec) |
| **P06** | **17/25 / £4,332.90** | 17/25 | 68.0% | £4,332.90 (block from 4 Jan) | −1 / −£237.15 (9 Dec); 8 Jan blocked |
| P11 | 16/30 / £3,743.29 | 16/60 | 26.7% | £3,743.29 | −1 / −£100.56 (9 Dec) |
| P12 | 4/4 / £756.12 (continuing 14/30 / £2,798.21) | 4/4 (continuing 14/60) | 100% (23.3%) | £756.12 (£2,798.21) | −1 / −£189.03 (9 Dec) |
| P13 | 15/30 / £3,075.69 | 15/60 | 25.0% | £3,075.69 | 9 Dec open left, 8 Jan open entered |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | — |
| P20 | 18/30 / £3,978.90 | 25/60 | 41.7% | £4,954.26 | −1 / −£186.78 (9 Dec) |
| **Total** | **109/209 = 52.2% / £30,103.47** (continuing 119/235 = 50.6% / £32,145.57) | **131/389** (141/445) | **33.7%** (31.7%) | **£34,911.81** (£36,953.90) | −5 / −£1,146.77 |

### P06 Marylebone: still counted as inventory 12 Dec–3 Jan
- **Yes.** The Smoobu "Blocked channel" record still starts **4 Jan 2027** (no change overnight). Under policy (`intentional_blocks` lists P06 with no dates), 12 Dec–3 Jan is normal inventory and only 4 Jan onwards is excluded. **Whether the reopening was meant still needs Corentin to confirm** (a-p06-reopen-0912, day 2). This is not a new proposal.
- **P06 next 30 (10 Dec–8 Jan): 17 booked / 25 non-blocked = 68.0%, £4,332.90.** 5 blocked nights (4–8 Jan).
  - Calendar: booked 10–11 Dec (8–12 Dec stay); **open 12–16 Dec**; booked 17–23 Dec (Booking.com £1,773.60); **open 24–26 Dec**; booked 27 Dec–3 Jan (Airbnb £2,085.00); blocked from 4 Jan.
  - Next 60: 17/25, £4,332.90 (35 blocked).
- **11 Dec is booked, not unsold.** The unsold P06 nights are **12–16 Dec (5 n)** and **24–26 Dec (3 n)**.
- **What lapsed: nothing on P06.** 9 Dec (last night) and 10 Dec (tonight) are both booked by the 8–12 Dec stay. All 8 open nights are still ahead. List prices now:
  - 12–16 Dec: 401 / 351 / 324 / 338 / 333 = **£1,747**, min 4/4/2/2/2. Yesterday £1,877 for the same nights.
  - 24–26 Dec: 390 / 412 / 507 = **£1,309**, min 3/2/2 (exact-only). Yesterday £1,389.
  - These are list prices, not lost revenue.
- PriceLabs `occupancy_next_30` 73% is unchanged; it counts the blocked nights as occupied.

### P11 Camden
- **The 9–14 Dec Booking.com record is unchanged in every kept field** except `modifiedAt` (9 Dec 01:11:50 → 20:25:55). That means:
  - basePrice is still **£502.80** for 5 n (£100.56/n), with no amount change.
  - Departure is still 14 Dec.
  - The record is still confirmed.
  - **Whether the total is stale or the 2 added nights were free: NOT CHECKED** (needs the Booking.com extranet; t-p11-ext-0912). What the 20:25:55 touch changed: NOT CHECKED (dropped fields).
- **P11 next 30 (10 Dec–8 Jan): 16/30 = 53.3%, £3,743.29.** Yesterday 17/30, £3,843.85. The change is 9 Dec (booked, £100.56) leaving and 8 Jan (open) entering. PriceLabs 57% → 53% (refresh 10 Dec 00:33Z) agrees.
  - Calendar:
    - Booked 10–13 Dec.
    - **Open 14–18 Dec (5 n, £955; min 3/3/3/2/2).**
    - Booked 19–22 Dec.
    - Open 23–25 Dec (£682; exact-only).
    - Booked 26 Dec–2 Jan.
    - Open 3–8 Jan (6 n, £1,146).
- **P11 next 60: 16/60 = 26.7%, £3,743.29.**
- **Pace (kpi_pack `pace_30` = `pace_90`): 16 n / £3,743.29 vs STLY 14 n / £2,516.80 = +2 n / +£1,226.49 / +48.7%.** Yesterday +7 n / +£1,998.25 / +108.3%.
  - Why it moved: the OTB side lost 9 Dec (−1 n / −£100.56).
  - The STLY "as of" date moved to 10 Dec 2025, which brought in the Airbnb 19–23 Dec 2025 stay (4 n / £671.20, made 10 Dec 2025).
  - 17 − 1 = 16; 10 + 4 = 14.
  - **STLY is still incomplete**: P11's first Smoobu booking is 9 Dec 2025. So pace is not like-for-like and is not used to classify.
- **Class: Soft** (53.3% < 60%).

### P12 Mile End: both views; Smoobu since 9 Dec
**Smoobu on P12 since 9 Dec 07:05Z:**
- **No reservation or block record changed.** The "Blocked channel" record (14 Dec 2026–29 Jun 2029) is still `cancellation`, modified 3 Dec 18:55:26.
- No availability or minimum-stay change in the next 60.
- Prices: 15–27 Dec **£3,621 → £3,635**; 25 Dec 310 → 311 (min 3).
- P12 is still open for sale 15–27 Dec and from 6 Jan. **Handback status: unconfirmed, day 7.** Airbnb closure: NOT CHECKED.

| View | Next 30 (10 Dec–8 Jan) | Next 60 (10 Dec–7 Feb) | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (policy: last night 13 Dec)** | **4/4 = 100%, £756.12** | 4/4, £756.12 | stays 10–13 Dec: **4 n / £756.12 vs 4 n / £692.28 = 0 n / +£63.84 / +9.2%** | n/a (no managed nights after 13 Dec) |
| **Continuing unit** | **14/30 = 46.7%, £2,798.21** | **14/60 = 23.3%, £2,798.21** | 14 n / £2,798.21 vs 25 n / £5,091.61 = **−11 n / −£2,293.40 / −45.0%** | 14 n / £2,798.21 vs 51 n / £8,553.81 = **−37 n / −£5,755.60 / −67.3%** |

- Sources:
  - Handback-aware pace: `rm.metrics.on_the_books` on `data/snapshots/2026-12-10/reservations.csv`.
  - Continuing pace: kpi_pack `pace_30` / `pace_90`.
- **The change vs yesterday is the window roll only.**
  - 9 Dec 2026 (booked, £189.03) left the OTB side.
  - 9 Dec 2025 (£98.28) left STLY. Continuing STLY 30 went 26 → 25 n / £5,189.89 → £5,091.61. Handback STLY went £790.56 → £692.28.
- PriceLabs P12 50% (last refresh 9 Dec 15:30Z, still on the 9 Dec–7 Jan window) matches yesterday's continuing 15/30. It is a day stale.
- **Class:** handback-aware **Compressed** (100% on 4 nights). Continuing **Soft** (46.7% < 60%; pace −45.0%).

### P20: PriceLabs `booking_pickup_past_30` 11 → 18, reconciled
- **No new P20 booking in Smoobu.** The last P20 booking is the Airbnb 31 Jan–7 Feb stay, made 8 Dec 14:17 (7 n, £975.36). It was already in yesterday's pickup.
- **Which refresh each value came from:**
  - 11 is from the listing refresh of **8 Dec 17:16:39Z** (9 Dec `listing_data`). P20 was not refreshed again until **9 Dec 15:32:29Z**, which is where 18 comes from (10 Dec `listing_data`).
- **Counting method (fitted to Smoobu, not documented by PriceLabs): nights of confirmed bookings made in the trailing 30 days.**
  - P20, confirmed, made 8 Nov–7 Dec = 15 Nov (7 n) + 19 Nov (3 n) + 26 Nov (1 n) = **11**.
  - Made 9 Nov–8 Dec = those plus 8 Dec (7 n) = **18**.
  - Counting bookings instead of nights, or including the cancelled 9 Nov (4 n) and 20 Nov (1 n) records, does not give 11 or 18.
- **So 11 → 18 is +7 nights = the 31 Jan–7 Feb stay**, picked up one refresh late. The 8 Dec 17:16Z refresh, about 3 h after the booking, did not yet include it.
- **The same rule fits every listing checked:**
  - P05 11 → 14: the 8 Dec 17:16Z refresh vs 9 Dec 07:32Z; Smoobu gives 11 / 14 on the same windows.
  - P04 24, P06 30, P11 14, P12 20 and P20 18 all match Smoobu.
  - P13 3064856 shows 5 against 8 on the combined flat (not reconciled; it is twin-listed).
- P20 PriceLabs next 30: 67% → 63% is the 8 Dec → 9 Dec refresh window. Smoobu today (10 Dec–8 Jan) is **18/30 = 60.0%, £3,978.90**.

### Nights that lapsed unsold
**9 Dec (last night): 3 unit-nights unsold.** Values are list prices at 9 Dec 07:05Z, not lost revenue.
- **P04 £124** (min 2; orphan).
- **P13 £150 / £162** (twins, min 2): the **orphan after the 7–8 Dec block, lapsed after 8 days**. The P13 9 Dec item has lapsed (Smoobu showed min 2 on 9 Dec at 07:05Z).
- **P14 £565** (special setup).
- P05, P06, P11, P12 and P20 were booked.

**Tonight (10 Dec), open at 07:06Z: 1 unit-night, not an orphan.**
- **P14 £565** (min 3; special setup).
- Every other unit with inventory is booked tonight: P04, P05, P06, P11, P12, P13 and P20.
- Unmapped: Scott Ellis is blocked; EW13 and EW19 are booked.

### 7-day pickup, net of cancellations
- **Window:** bookings made 4–10 Dec to 07:06Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`). Cancellations are dated by `modifiedAt`. Mapped units only.
- **Gross made: 7 bookings / 49 n / £10,253.87**, all confirmed. **Cancelled in window: 1 / 5 n / £863.61** (P11 9–14 Dec, cancelled 6 Dec).
- **Net, continuing: +44 n / +£9,390.26.** Yesterday +53 / +£11,243.33.
- **Net, handback-aware: +43 n / +£9,201.23. Unchanged from yesterday.** This view excludes the 14 Dec night of the P12 7–15 Dec stay (1 n / £189.03).
- **Reconciliation:**
  - **Since yesterday's pull: 0 bookings made, 0 cancelled.**
  - 3 Dec left the window. On 3 Dec one booking was made: the **P12 Booking.com 28 Dec–6 Jan stay (9 n / £1,853.07)**.
  - Continuing: 53 − 9 = **+44**; £11,243.33 − £1,853.07 = **£9,390.26** (exact).
  - Handback-aware: that stay lies wholly after 13 Dec, so yesterday's view already excluded it. Hence **+43 / +£9,201.23**, unchanged.
- **P05 29 Jan–2 Feb extension (memo):** made 1 Nov, modified 6 Dec, still in window. With it, the totals are +45 / +£9,651.12 continuing and +44 / +£9,462.09 handback-aware.

| Ref | Made 4–10 Dec (n / £) | Cancelled in window | Net n / £ |
|---|---|---|---|
| P05 | 14 / £3,404.88 (12–21 Jan £1,917.74; 6–11 Feb £1,487.14) | — | +14 / +£3,404.88 (memo +1 / +£260.86) |
| P06 | 15 / £3,858.60 (17–24 Dec £1,773.60; 27 Dec–4 Jan £2,085.00) | — | +15 / +£3,858.60 |
| P11 | 5 / £502.80 (9–14 Dec) | 5 / £863.61 (9–14 Dec) | 0 / −£360.81 |
| **P12** | **8 / £1,512.23** (7–15 Dec) | — | **+8 / +£1,512.23 continuing (yesterday +17 / +£3,365.30); +7 / +£1,323.20 handback-aware (unchanged)** |
| P20 | 7 / £975.36 (31 Jan–7 Feb) | — | +7 / +£975.36 |
| P01, P02, P04, P07, P08, P09, P10, P13, P14 | 0 | — | 0 |

- kpi_pack `pickup_7d` (gross, confirmed, no netting) agrees: P05 2 / 14 / £3,404.88; P06 2 / 15 / £3,858.60; P11 1 / 5 / £502.80; **P12 1 / 8 / £1,512.23** (was 2 / 17); P20 1 / 7 / £975.36.

### Pace vs STLY, other units
- **P01, P04, P05, P06, P13, P14 and P20: UNKNOWN: no STLY.** No Smoobu booking was made on or before 10 Dec 2025 for their STLY windows. Earliest Smoobu bookings: P13 11 Dec 2025, P05 16 Feb 2026, P06 28 Apr 2026, P01 17 May 2026, P04 20 Oct 2026 (import), P20 10 Oct 2026.
- **P11: STLY incomplete** (see above). **P12:** both views above.
- OTB next 30 (Smoobu = kpi_pack `pace_30` otb): P04 18 n / £2,238.00; P05 21 / £11,978.57; P06 17 / £4,332.90; P11 16 / £3,743.29; P13 15 / £3,075.69; P20 18 / £3,978.90.
- kpi_pack `pace_90` otb: P05 39 n / £16,703.83; P20 25 / £4,954.26.
- P02: kpi_pack shows 0 vs STLY 17 n / £1,920.60 (30) and 46 n / £4,846.42 (90). P02 is blocked on purpose and is not assessed.

### 18 Oct base rises: running effect, recomputed per unit
**Method (unchanged):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room revenue is `total_gbp`, from the 10 Dec live pull. **This measure has no rolling window** (it is cumulative from 19 Oct). With no booking made, changed or cancelled overnight, **every unit is identical to yesterday. The window roll does not touch it either.**

- **Raised group (P01, P05, P06, P09, P11, P12), all stays: +82 n / +£19,791.98** (unchanged). Made 42 stays / 182 n / £39,882.46; cancelled 19 / 100 n / £20,090.48.
- **Like-for-like** (excluding the 7 P06 stays on reopened nights, 34 n / £7,955.67):
  - **Handback-aware +38 n / +£9,794.21** (unchanged).
  - **Continuing +48 n / +£11,836.31** (unchanged).

| Unit | Net since 18 Oct (10 Dec) | 9 Dec | Change |
|---|---|---|---|
| P01 | 0 / £0 | 0 / £0 | none |
| P05 | +27 / +£8,580.95 | same | none |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | same | none |
| P09 | −3 / −£244.70 | same | none (handed back 26 Nov) |
| P11 | −3 / −£1,527.55 | same | none (the 9–14 Dec record was touched but no kept field changed) |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | same | none |

- **Comparison groups:**
  - **P04 +57 n / +£7,094.93** (unchanged). Counting import-batch stays without basePrice as £0 gives +£4,607.53.
  - P13 +24 n / +£4,219.45 (unchanged). Not a comparison: its base was raised 2 Dec.
  - Unraised (P02, P08, P10, P14, P20): +62 n / +£11,559.73 (unchanged).
- Caveats as before: markup changes, stacked promotions, the Airbnb 0.9 / 0.85 layers, Reyhan's overrides (including P06 +15%), P06 reopenings, and only 1–22 bookings per unit.

### Per-property table
**Column sources:**
- Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (10 Nov–9 Dec).
- Fwd occ30: Smoobu 10 Dec 07:06Z, 10 Dec–8 Jan, non-blocked nights, handback-aware. kpi_pack `market_occ_30` is in brackets.
- Pace30: as above.
- Pickup 7d: bookings made 4–10 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 66.7% | £152.13 | £101.42 | no non-blocked night (block to 20 Dec, handback after) (38%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (47%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (53%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 66.7%† | £129.22† | £86.15† | 60.0% 18/30 (27%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P05 | St John's Wood | 73.3% | £501.44 | £367.72 | 70.0% 21/30 (49%); next 60 60.0% | UNKNOWN: no STLY | +14 / +£3,404.88 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £208.19 | £138.79 | 68.0% 17/25 non-blocked (46%) | UNKNOWN: no STLY | +15 / +£3,858.60 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (28%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 13.3% | £129.41 | £17.25 | handed back (49%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 50.0% | £105.09 | £52.55 | handed back (39%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 30.0% | £105.96 | £31.79 | handed back (32%) | — | 0 | Not classified: handed back |
| P11 | Camden | 53.3% | £194.33 | £103.64 | **53.3% 16/30** (44%) | +2 n / +£1,226.49 / +48.7% (STLY incomplete; not used) | 0 / −£360.81 | **Soft** (fwd < 60%) |
| P12 | Mile End | 63.3% | £199.85 | £126.57 | **100% 4/4 to handback; continuing 46.7% 14/30** (41%) | **0 n / +£63.84 / +9.2% handback-aware; continuing −11 n / −£2,293.40 / −45.0%** | +7 / +£1,323.20 handback-aware; +8 / +£1,512.23 continuing | **Compressed (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 70.0% | £136.77 | £95.74 | 50.0% 15/30 (45%) | UNKNOWN: no STLY | 0 | **Soft** (fwd < 60%) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (42%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 70.0% | £197.16 | £138.01 | **60.0% 18/30** (36%); next 60 41.7% | UNKNOWN: no STLY | +7 / +£975.36 | Unclassifiable (60–85%, no STLY); **on the 60% line** |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 1 (P12); On track 0; Soft 3 (P11, P13, P14); Unclassifiable 10 (P01, P04, P05, P06, P20, P15–P19); Not classified 6 (P02, P03 and P07 policy blocks; P08, P09 and P10 handed back). **No class changes.**
- P20 63.3% → **60.0%** and P04 60.0% → 60.0% both sit exactly on the Soft threshold.
- P04 has 12 open nights in the next 30 and P20 has 12. One unsold night that leaves the window without an open night entering (or a cancellation) would move either unit to Soft.

**Last 365 nights** (kpi_pack `last365`, 10 Dec 2025–9 Dec 2026). Changed since yesterday: P02, P05, P06, P11, P12 and P20.

| Ref | Occ | ADR | RevPAR | Revenue | Change |
|---|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 | — |
| P02 | 77.0% | £130.06 | £100.13 | £36,546.76 | −1 n / −£91.61 (9 Dec 2025 left) |
| P05 | 64.7% | £383.95 | £248.25 | £90,612.82 | +1 / +£433.25 |
| P06 | 42.2% | £232.81 | £98.23 | £35,852.77 | +1 / +£237.15 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 | — |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 | — |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 | — |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 | — |
| P11 | 83.6% | £174.83 | £146.09 | £53,323.52 | +1 / +£100.56 |
| P12 | 79.2% | £195.03 | £154.42 | £56,363.98 | 0 n / +£90.75 (+£189.03 − £98.28) |
| P13 | 84.7% | £156.74 | £132.69 | £48,431.92 | — |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 | — |
| P20 (short history) | 11.8% | £181.30 | £21.36 | £7,796.11 | +1 / +£186.78 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings, last 365). **No change on any unit since yesterday.** Each entry gives bookings, median lead, median stay and channel share:
- P01: 20, 15 d, 5 n (Airbnb 79.9 / Website 13.3 / Booking.com 6.8%).
- P02: 67, 37 d, 4 n (Airbnb 55.0 / Booking.com 41.8 / Direct 3.2%).
- P04: 10, 13 d, 4 n (Airbnb 82.0 / Booking.com 18.0%).
- P05: 64, 44 d, 4 n (Airbnb 100%).
- P06: 39, 12 d, 4 n (Airbnb 73.8 / Booking.com 26.2%).
- P07: 5, 3 d, 4 n (Airbnb 100%).
- P08: 22, 15 d, 6 n (Airbnb 77.3 / Booking.com 22.7%).
- P09: 25, 18 d, 5 n (Airbnb 57.3 / Booking.com 41.2 / Direct 1.5%).
- P10: 22, 12 d, 5 n (Airbnb 69.3 / Booking.com 27.6 / Website 3.1%).
- P11: 74, 26 d, 4 n (Booking.com 54.7 / Airbnb 43.4 / Agoda 1.9%).
- P12: 75, 29 d, 4 n (Booking.com 89.4 / Airbnb 10.6%).
- P13: 86, 22 d, 3 n (Booking.com 52.1 / Airbnb 47.0 / Agoda 0.9%).
- P14: 1, 57 d, 10 n (Airbnb 100%).
- P20: 12, 9 d, 7 n (Airbnb 100%).

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 10 Dec 07:06Z. P13 is read as one calendar.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.

**Result: 0 orphan nights in the next 60 (yesterday 2, both on 9 Dec, both lapsed). Same in both P12 views.**

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| P04 | 13–15 Dec | £454 (153/151/150), min 2 | Sellable. Min 2 conflicts with policy min 3 (confirm or revert, a-reyhan-0912). |
| P05 | 13–14 Dec | £895 (447/448), min 2 | Exact 2-night run. |
| P05 | 21 Dec; 29 Dec | £2,057; £2,470, min 1 | Bookable single nights. |
| **P06** | **12–16 Dec (5 n)** | **£1,747, min 4/4/2/2/2** | Sellable. |
| **P06** | **24–26 Dec (3 n)** | **£1,309, min 3/2/2** | **Exact-only.** |
| P11 | 23–25 Dec | £682, min 3/2/2 | Exact-only. |
| P20 | 26 Dec | £562, min 1 | Bookable single night. |
| P05 | 2–5 Feb | £1,689, min 4/3/2/2 | Exact-only (days 31–60). |
| P12 (continuing) | 15–27 Dec (13 n); 6 Jan–7 Feb | £3,635, min 3 (26–27 Dec min 2); £193–£218 | Not orphans. |

- **Lapsed overnight:** P04 9 Dec (orphan), P13 9 Dec (orphan, day 8) and P14 9 Dec (all unsold).

### Gaps to fill (open nights next 30, 10 Dec–8 Jan, Smoobu 10 Dec 07:06Z): 100 nights handback-aware (116 continuing)
- **P13 (15):** 13–21 Dec (9 n, £1,778 / £1,918, min 2); 3–8 Jan (6 n, £1,009 / £1,226, min 3).
- **P11 (14):** **14–18 Dec (5 n, £955)**; 23–25 Dec (£682, exact-only); 3–8 Jan (6 n, £1,146).
- **P04 (12):** 13–15 Dec (£454, min 2); 20–23 Dec (£655); 4–8 Jan (£789).
- **P20 (12):** 14–18 Dec (£1,441, min 3/3/3/2/2); 26 Dec (£562, min 1); 3–8 Jan (£1,442).
- **P05 (9):** 13–14 Dec (£895); 21 Dec (£2,057, min 1); 29 Dec (£2,470, min 1); 4–8 Jan (£2,111).
- **P06 (8):** 12–16 Dec (£1,747); 24–26 Dec (£1,309, exact-only).
- **P14 (30):** every night at £565 (special setup; numbers only).
- **P12:** 0 handback-aware. **Continuing adds 16:** 15–27 Dec (£3,635) and 6–8 Jan (£649).
- **Check:** 15 + 14 + 12 + 12 + 9 + 8 + 30 + 0 = **100 = 209 − 109**. Continuing: 100 + 16 = **116 = 235 − 119**.

### Eagle Wharf 19 / 13 and Scott Ellis (apartment level, unmapped, NOT in portfolio KPIs)
No record changed on any of the three since 9 Dec 07:05Z. All moves are the window roll only. Next 30 is 10 Dec–8 Jan.
- **Scott Ellis (3588993): 8 booked / 3 blocked / 19 open.** Yesterday 8 / 4 / 18: the blocked 9 Dec left and 8 Jan entered open. **NYE still unsold:** 29–31 Dec at £620 / £592 / £620, min 4.
- **EW13 (3593000): 10 / 0 / 20** (9 Dec booked left; 8 Jan open entered). Open 15–28 Dec and 3–8 Jan.
- **EW19 (3593001): 11 / 0 / 19.** Open 13–21 Dec. **NYE still unsold:** 30 Dec–2 Jan at £288 / £317 / £263 / £246, min 4.

### Notes for Corentin (confirm, not new proposals)
1. **P06 12 Dec–3 Jan reopened** (block moved to 4 Jan on 8 Dec 18:12). Was this intended? This report counts the nights as inventory. 8 nights are still open (12–16 Dec, 24–26 Dec).
2. **P04 minimum stay 2 on 13–15 Dec** (Reyhan, 8 Dec) conflicts with policy P04 min 3. **Confirm or revert.**
3. **P12: is it still ours after 13 Dec? (day 7).** It is still open 15–27 Dec and from 6 Jan, and 25 Dec is at 311 min 3. **Confirm or revert.**
4. **P11 9–14 Dec:** was the extension paid? Smoobu still shows £502.80 for 5 nights. The record was touched at 9 Dec 20:25:55 with no amount change.

Data gaps:
- **P11 9–14 Dec:** whether £502.80 is stale or the 2 nights were free is NOT CHECKED (needs the Booking.com extranet). What the 9 Dec 20:25:55 modification changed is NOT CHECKED: the change is in fields the extract drops.
- **P04 16–20 Dec and 27 Dec–4 Jan:** both records were modified overnight (10 Dec 01:40:26; 9 Dec 08:51:57) with no change in any kept field. What changed is NOT CHECKED.
- **PriceLabs `booking_pickup_past_30`:** the definition (confirmed nights booked in the trailing 30 days) is fitted to Smoobu, not documented. P13 3064856 (5 vs 8 Smoobu, twin-listed flat) is not reconciled.
- **PriceLabs refresh staleness:** P05 was last refreshed 9 Dec 07:32Z; P04, P12, P13 and P20 9 Dec ~15:30Z. Their `listing_data` occupancy fields describe 9 Dec windows.
- **kpi_pack `forward_occ_30`** covers 11 Dec–8 Jan (29 nights, price-file span) and excludes tonight. Smoobu 10 Dec–8 Jan is used here.
- **P06:** the author of the block move is NOT CHECKED (the Smoobu API carries no user). Visibility Booster status on P06 is NOT CHECKED (channel agent).
- **P12:** owner agreement and Airbnb closure from 13 Dec are NOT CHECKED.
- **STLY:** there is none for P01, P04, P05, P06, P13, P14 and P20, so pace is UNKNOWN. P11's STLY starts on its first Smoobu day (9 Dec 2025) and is incomplete. P02 has STLY but is blocked on purpose.
- **Lapsed-night and gap values** are Smoobu list prices, not lost revenue.
- **Smoobu pagination:** the full pull missed 1 record and duplicated 1 id; month pulls recovered it. Live rows reconcile with the CSV (734 vs 730; the 4 differences are Dec-2025-edge rows outside the windows).
- **P04 import batch** (no basePrice) affects P04 last30 and the base-rise comparison. P04 last365 is null in kpi_pack.
- **Missing from kpi_pack:**
  - P03 is not in Smoobu.
  - P08, P09 and P10 forward occupancy is null (handback).
  - P15–P19 are not mapped.
  - kpi_pack `missing` lists market, comps and channel_checks as empty.
  - The pack mixes P12 views: `forward_occ_30` 1.0 is handback-aware, while pace, pickup and booking_profile are continuing.
  - Its `pickup_7d` is gross and does not net cancellations.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded). Booking.com room revenue includes VAT.
- **PriceLabs connector:** no live call today. All PriceLabs facts come from `data/snapshots/2026-12-09/raw/listing_data.json` and `data/snapshots/2026-12-10/raw/listing_data.json`.
