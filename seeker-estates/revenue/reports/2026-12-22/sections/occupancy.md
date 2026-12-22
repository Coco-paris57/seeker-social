## Occupancy & performance

**Portfolio, last 30 nights (22 Nov–21 Dec 2026), 14 units with Smoobu history:** 154 n, £33,772.77, occupancy 36.7%, ADR £219.30, RevPAR £80.41 (`reports/2026-12-22/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). 21 Dec: 158 n / £34,649.41 / 37.6% / £82.50.
- **Change is the window rolling only.** 21 Nov left: 9 booked nights, £1,833.00 (P01 £152.13, P04 £122.40, P05 £458.77, P06 £214.20, P09 £102.71, P11 £215.06, P12 £202.47, P13 £127.08, P20 £238.18). 21 Dec entered: 5 booked nights, £956.35 (P04 £114.49, P06 £253.37, P11 £274.05, P13 £110.44, P20 £204.00). 158 − 9 + 5 = **154**; £34,649.41 − £1,833.00 + £956.35 = £33,772.76 (pack £33,772.77, 1p rounding). P05 21 Dec (£1,952, min 1) and P14 (£565) lapsed unsold.

**Last 365 nights (22 Dec 2025–21 Dec 2026):** 2,319 n, £436,724.85, occupancy 48.9%, ADR £188.32, RevPAR £92.04 (kpi_pack `portfolio_last365`; P04 null in the pack, so its 21 Dec night is not counted). 21 Dec 2025 left −3 n / −£509.29 (P02 £108.27, P11 £167.80, P12 £233.22); 21 Dec 2026 entered +4 n / +£841.86 (ex P04). 2,318 − 3 + 4 = 2,319; £436,392.29 − £509.29 + £841.86 = £436,724.86 (1p).
- Per unit (kpi_pack `last365`, n / occ / ADR): P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P05 245 / 67.1% / £387.24; P06 161 / 44.1% / £233.50; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P11 305 / 83.6% / £175.66; P12 283 / 77.5% / £196.18; P13 313 / 85.8% / £156.52; P14 10 / 2.7% / £409.84; P20 50 / 13.7% / £183.10 (in Smoobu only since Oct 2026). UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.** `data/snapshots/2026-12-22/` (reservations.csv 723 rows, prices.csv, pl_kpis.csv) diffed against `data/snapshots/2026-12-21/reservations.csv`. Live Smoobu GETs (read-only) pulled **22 Dec 06:56:30Z**: `/api/reservations` 2025-10-01..2027-05-30 (full pull 927 rows / 924 ids; month pulls added 3 ids and missed 1; union **927 = yesterday's 926 + 1**), `/api/rates` 22 Dec–20 Feb (18 apartments) plus a rates GET for 21 Dec, per-unit reservations with price elements for P11, P05, P13, Scott Ellis, EW13, EW19. Guest, reference and party-size fields dropped. One PriceLabs `get_pms_reservations` call (Smoobu, booked 21–22 Dec): 1 row, the P11 booking. Scratch: `/tmp/claude-0/s/091863761857/scratchpad/occupancy22/`. Smoobu pagination fault: day 26.

### What changed since 21 Dec 06:56Z (whole Smoobu account)
- **reservations.csv diff:** +1 row, **P11 Booking.com 1–7 Feb 2027, 6 n, £834.47, confirmed, booked 21 Dec**. −2 rows: P12 Booking.com 18–21 Dec 2025 pair (one confirmed £438.48, one cancelled £570.96), aged out; its nights (18–20 Dec 2025) were already outside every window, so no KPI effect. 724 → 723 rows.
- **New Smoobu record:** only the P11 booking above. No new block, no cancellation, nothing created or cancelled on Scott Ellis / EW13 / EW19.
- **Records touched, no field change** (dates, type, price unchanged; what changed NOT CHECKED): P05 Airbnb 12–21 Jan (`modifiedAt` 8 Dec → 22 Dec 02:04:00); P13 3064856 Booking.com 22–27 Dec (20 Dec 22:56:36 → 21 Dec 16:08:17, the second touch in two days).
- **Availability changes 22 Dec–19 Feb:** P11 1–6 Feb (sold). No other change. **P20 26 Dec is now "Blocked" in PriceLabs too** (prices.csv 22 Dec: £600, min 1, Blocked; yesterday PriceLabs showed it open at £503). kpi_pack `blocked_next_30` for P20 is now 0.034 (was 0.0): the a-tidy "misses the P20 26 Dec block" point is closed.
- **Min-stay changes on open nights:** none on any unit (EW13 22–23 Dec still min 3; 28 Dec still min 2).
- **Smoobu list prices on open nights present in both pulls** (not a recommendation):

  | Unit | Change | Open nights | Largest moves |
  |---|---|---|---|
  | P11 | **+£422** | 45 | 21 Jan–11 Feb +£15–19 a night (pushed 21 Dec 12:07Z) |
  | P12 | +£81 | 51 | 6 Jan £195 → £215 |
  | P04 | +£27 | 47 | 5 Jan £119 → £147 (the 21 Dec 08:15Z push); 19 Feb £196 → £170 |
  | P05 | +£18 | 30 | 29 Dec blocker £2,217 → £2,198; 21 Jan £360 → £399 |
  | P06 | +£4 | 3 | 24–26 Dec £1,092 → £1,096 |
  | P14 | 0 | 60 | — |
  | 3090701 / 3064856 | −£3 / −£24 | 48 / 48 | 6 Jan £155 → £188 / £175 |
  | EW19 | −£9 | 1 | 30 Dec £334 → £325 |
  | P20 | −£51 | 33 | 19 Feb £270 → £242; 3 Jan £230 → £247 |
  | EW13 | −£90 | 20 | spread |
  | **Scott Ellis** | **−£374** | 32 | **29 Dec–2 Jan £3,205 → £3,040** (693/677/714/613/508 → 669/657/675/525/514) |

  Scott Ellis NYE moved the opposite way to the t-scott-ellis-2011 revert (target £3,329): 31 Dec £714 → £675 and 1 Jan £613 → £525. Author / engine vs save NOT CHECKED here (PriceLabs auditor; SEG pushed 22 Dec 00:30Z).

### New booking: P11 Booking.com 1–7 Feb 2027 (no guest data)
| Item | Value | Source |
|---|---|---|
| Nights / LOS | 6 (1–6 Feb), Mon–Sun | reservations.csv 22 Dec |
| Room revenue | **£834.47 = £139.08 / night** incl. VAT £139.08 (1/6, i.e. 20% inclusive); **ex VAT £695.39 = £115.90 / night** (= PriceLabs `rental_revenue` and `booked_adr` 115.9); cleaning £149; commission £147.52 | Smoobu price elements; PriceLabs get_pms_reservations; prices.csv 22 Dec |
| Created / lead time | 21 Dec 13:03 Smoobu clock (PriceLabs `booked_date` 13:03:00Z, copied from Smoobu); **lead 42 days** | Smoobu GET |
| Commission | £147.52 = 15.0% of room + cleaning (£983.47); 17.7% of room alone. Nothing to flag (booster policy) | computed |
| PriceLabs = Smoobu on 1–6 Feb, 21 Dec 06:54Z (before the booking) | 152 / 152 / 153 / 165 / 176 / 191 = **£989** (£164.83 / n). PriceLabs `booked_price` on 2–6 Feb reads 152 / 153 / 165 / 176 / 191, the same pre-push values | prices.csv 21 Dec; Smoobu rates 21 Dec; prices.csv 22 Dec |
| PriceLabs = Smoobu today (P11 last push 21 Dec 12:07:06Z) | 166 / 165 / 168 / 180 / 192 / 208 = **£1,079** (£179.83 / n) | prices.csv 22 Dec; Smoobu rates 22 Dec |
| Which price was live at booking | Probably £989: the booking is 13:03 Smoobu clock = 12:03Z if Smoobu runs UTC+1 (one data point, 21 Dec), i.e. 4 min before the 12:07Z push, and PriceLabs `booked_price` matches the pre-push prices. **Not confirmed** (clock offset unverified; a-tidy calls booked_price a moving reference) | inference |
| Paid vs price | vs £989: **0.844 (−£154.53)**; vs £1,079: 0.773 (−£244.53). Ex VAT vs £989: 0.703 | computed |
| Paid vs Booking.com Standard (ceil(Smoobu × 1.15), policy markup) | Standard on £989 = 175 / 175 / 176 / 190 / 203 / 220 = **£1,139** → paid 0.733, i.e. **about 26.7% of stacked Booking.com promotions** (estimate; rate plan and promotions NOT CHECKED, extranet behind WAF). On £1,079: £1,243 → 0.671. 6 nights, so no weekly stay discount applies. Per policy `booking_stacked_promotions` this is the size of the promotions, not an unexplained gap; no Booking.com discount is proposed for change | computed |

- First Booking.com booking since 15 Dec, and first Booking.com booking on an in-management flat since 8 Dec (a-bcom-cancel). These are now the only booked P11 nights between 3 Jan and 19 Feb (before this booking P11 had none).
- It does not touch the next 30 (22 Dec–20 Jan); it lifts P11 next 60 from 10 to **15 n**.

### Did Eagle Wharf 13 and Eagle Wharf 19 sell 21 Dec? (Smoobu GET only)
- **EW13 21 Dec: did not sell.** No reservation or block covers it. Stored state (rates GET 22 Dec): **£183, min 3, available** (21 Dec 06:56Z: £178, min 3). EW13 is unsold tonight too: **22 Dec £179, min 3**, run 22–28 Dec open (7 n, £1,535, min 3/3/3/3/3/2/2) before the 29 Dec arrival. a-eaglewharf-0212's 22–23 Dec min 2 and DSO −12% → 0% were not in Smoobu at 06:56Z. pl_kpis `occupancy_next_7` EW13 0.0.
- **EW19 21 Dec: did not sell.** No record covers it. Stored state: **£200, min 1, available** (unchanged). The 22–30 Dec Airbnb stay checks in tonight, so EW19 21 Dec lapsed as a single gap-fill night (t-gapfill-2012).
- Scott Ellis 21 Dec was already booked (Airbnb 21–26 Dec).

### Forward occupancy (Smoobu 22 Dec 06:56Z; handback-aware per policy; blocked nights excluded)
Next 30 = 22 Dec–20 Jan; next 60 = 22 Dec–20 Feb (to 19 Feb night).

| View | Next 30 | 21 Dec | Next 60 | 21 Dec |
|---|---|---|---|---|
| **Handback-aware** | **84/192 = 43.8%, £22,762.13** | 88/193 = 45.6%, £23,505.41 | **106/372 = 28.5%, £27,379.48** | 105/373 = 28.2%, £27,501.37 |
| Continuing (P12 after 13 Dec counted) | 93/222 = 41.9%, £24,615.20 | 97/223 = 43.5%, £25,358.48 | 115/432 = 26.6%, £29,232.55 | 114/433 = 26.3%, £29,354.44 |

**Reconciliation (exact to 1p):** 21 Dec left 5 booked (£956.35) + 2 open (P05, P14); 20 Jan entered 1 booked (P05 £213.08) + 5 open (P04, P11, P13, P14, P20; P06 blocked). Next 30: 88 − 5 + 1 = **84**; 193 − 7 + 6 = **192**; £23,505.41 − £956.35 + £213.08 = £22,762.14. Next 60: 105 − 5 + 6 (P11 new) = **106**; 373 − 7 + 6 (19 Feb, all open) = **372**; £27,501.37 − £956.35 + £834.47 = £27,379.49. Continuing minus handback-aware = P12 only (+9 n / +30 inv / +£1,853.07).

| Ref | Next 30 booked / revenue | Next 60 booked / occ / revenue | Δ next 30 vs 21 Dec |
|---|---|---|---|
| P04 | **13/30 = 43.3%** / £1,650.74 | 13/60 = 21.7% / £1,650.74 | −1 / −£114.49 (roll) |
| P05 | 21/30 = 70.0% / £9,634.39 | 30/60 = 50.0% / £12,441.91 | +1 / +£213.08 (20 Jan entered) |
| P06 | 10/13 = 76.9% non-blocked (block from 4 Jan) / £2,591.74 | 10/13 / £2,591.74 | −1 / −£253.37 (roll) |
| P11 | **9/30 = 30.0%** / £2,518.89 | **15/60 = 25.0%** / £3,353.36 | −1 / −£274.05 (roll); next 60 +5 / +£560.41 |
| P12 | no inventory (continuing 9/30 = 30.0% / £1,853.07) | 0 (cont. 9/60 = 15.0%) | 0 |
| P13 | **12/30 = 40.0%** / £2,606.75 | 12/60 = 20.0% / £2,606.75 | −1 / −£110.44 (roll) |
| P14 | 0/30 | 0/60 | 0 |
| P20 | 19/29 = 65.5% / £3,759.62 (26 Dec blocked) | 26/59 = 44.1% / £4,734.98 | −1 / −£204.00 (roll) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back / blocked on purpose) | — | — |
| **Total** | **84/192 = 43.8% / £22,762.13** | **106/372 = 28.5% / £27,379.48** | −4 n / −£743.28 |

ADR / RevPAR on the books, handback-aware: next 30 ADR £270.98, RevPAR £118.55 (£22,762.13 / 84 n / 192 inv); next 60 ADR £258.30, RevPAR £73.60. kpi_pack `forward_occ_30` (blocked nights in the denominator): P04 0.414, P05 0.69, P06 0.31 (0.749 ex blocks), P11 0.276, P13 0.379, P20 0.621 (0.643 ex blocks).

### Pickup, net of cancellations
- **Since 21 Dec 06:56Z: 1 booking / 6 n / £834.47 (P11 Booking.com 1–7 Feb, lead 42 d).** No cancellation. Smoobu and PriceLabs agree. Unmapped: 0.
- **7 days, made 16–22 Dec, mapped:** gross 2 bookings / 9 n / £1,177.95 (P04 Airbnb 21–24 Dec 3 n £343.48; P11 6 n £834.47), both confirmed = kpi_pack `pickup_7d`. Cancelled in the window: P12 Booking.com 20–28 Dec (made 15 Dec, cancelled 17 Dec), −8 n / −£1,498.33, continuing view only (handback-aware: no effect). **Net: handback-aware +9 n / +£1,177.95; continuing +1 n / −£320.38.** P20 8–16 Jan (made 15 Dec) has left the 7-day window.
- **Unmapped, made 16–22 Dec:** +87 n / +£10,956.16 (EW13 4 Jan–8 Feb, EW19 31 Dec–21 Feb, both made 17 Dec). Unchanged.

### Pace vs STLY (kpi_pack; 30 = 22 Dec–20 Jan, 90 days; STLY = same dates last year as booked by 22 Dec 2025)
- **P01, P04, P05, P06, P14, P20 and the three unmapped units: UNKNOWN, no STLY** (first Smoobu bookings after 22 Dec 2025).
- **P11:** `pace_30` 9 n / £2,518.89 vs 25 n / £3,864.35 = **−16 n / −£1,345.46 / −34.8%** (21 Dec −30.7%; roll only). `pace_90` 15 / £3,353.36 vs 36 / £5,505.92 = **−21 n / −£2,152.56 / −39.1%** (21 Dec −27 n / −50.8%; the new 1–7 Feb booking closes 6 n). STLY incomplete (history from Dec 2025).
- **P12 (continuing):** `pace_30` 9 / £1,853.07 vs 18 / £3,710.53 = −9 n / −50.1%; `pace_90` 9 vs 40 / £6,764.49 = −31 n / −72.6%.
- **P13:** `pace_30` 12 n / £2,606.75 vs 15 n / £2,443.02 = **−3 n / +£163.73 / +6.7%** (21 Dec 0 n / +28.0%). The swing is in STLY, not in our books: STLY gained 26–27 Dec 2025 (2 n / £320.12, booked 22 Dec 2025, lead 4) because the STLY cut-off moved to 22 Dec 2025; our booked 21 Dec night left. `pace_90` same. STLY incomplete.
- P02: blocked on purpose, not assessed (STLY 6 n / £715.78 on 30 d).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): running effect, recomputed on 22 Dec files
**Method (as 21 Dec):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33; room `total_gbp` from the 22 Dec reservations.csv joined to the 22 Dec Smoobu pull (723 of 723 rows matched); cumulative; handback-aware = only nights up to each unit's policy handback date.
- **Raised group: continuing +88 n / +£20,626.45; handback-aware +78 n / +£18,584.35.** Like-for-like (excluding the P06 reopened-night stays, 34 n / £7,955.67): handback-aware +44 n / +£10,628.68; continuing +54 n / +£12,670.78.
- **Change since 21 Dec: +6 n / +£834.47, all from the P11 1–7 Feb booking** (first raised-group booking since 15 Dec).

| Unit | Net since 18 Oct (22 Dec) | Change vs 21 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none; handed back after 20 Dec |
| P05 | +27 / +£8,580.95 (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | none |
| P09 | −3 / −£244.70 | none (handed back) |
| **P11** | **+3 / −£693.08** (made 49 / £8,299.06, cancelled 46 / £8,992.14) | **+6 / +£834.47** (was −3 / −£1,527.55): first time net nights positive |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Comparison groups (unchanged since 21 Dec):** P04 +60 / +£7,438.41; P13 +31 / +£4,992.51; unraised (P02, P08, P10, P14, P20) +70 / +£12,699.57.
- **Same-length window before (context only).** Gross bookings by `booked_on`, current status, 64 days each: raised group **19 Oct–21 Dec: 44 bookings / 196 n / £42,215.26 made, 30 / 137 n / £29,657.69 still confirmed**; 16 Aug–18 Oct: 89 / 510 n / £108,589.53 made, 67 / 368 n / £81,411.65 still confirmed. Comparators: P13 48 n / £7,953.31 made after vs 69 n / £10,492.45 before; unraised 82 n / £14,971.33 vs 194 n / £24,941.62; P04 had no bookings before (not yet in Smoobu). Not handback-aware, and the two windows sell different stay seasons, so this does not isolate the price rise.

### Per-property table
Occ30, ADR30, RevPAR30: kpi_pack `last30` (22 Nov–21 Dec). Fwd occ30: Smoobu 22 Dec 06:56Z, 22 Dec–20 Jan, non-blocked nights, handback-aware; PriceLabs `market_occ_30` in brackets. Pace30: kpi_pack `pace_30`. Pickup: made 16–22 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 26.7% | £152.13 | £40.57 | no inventory (30%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (36%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (43%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 66.7%† | £128.92† | £85.95† | **43.3% 13/30** (22%) | UNKNOWN: no STLY | +3 / +£343.48 | **Soft** |
| P05 | St John's Wood | 70.0% | £522.38 | £365.67 | 70.0% 21/30 (41%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £225.36 | £150.24 | 76.9% 10/13 non-blocked (40%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (26%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (40%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 16.7% | £102.71 | £17.12 | handed back (30%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (27%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £175.67 | £99.54 | **30.0% 9/30** (35%) | −16 n / −£1,345.46 / −34.8% (STLY incomplete) | **+6 / +£834.47** | **Soft** |
| P12 | Mile End | 60.0% | £207.89 | £124.73 | no inventory; continuing **30.0% 9/30** (34%) | continuing −9 n / −£1,857.46 / −50.1% | 0 (cont. −8 / −£1,498.33) | Not classified: handed back / **Soft** (continuing) |
| P13 | Shepherd's Bush (one flat) | 76.7% | £129.71 | £99.44 | **40.0% 12/30** (32%) | −3 n / +£163.73 / +6.7% (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (30%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 73.3% | £194.31 | £142.50 | 65.5% 19/29 (32%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| SEG | Scott Ellis Gardens (unmapped) | not in pack | — | — | 83.3% 25/30 (37%) | UNKNOWN | 0 | Unclassifiable (60–85%, no STLY) |
| EW13 | Eagle Wharf 13 (unmapped) | not in pack | — | — | 73.3% 22/30 (40%) | UNKNOWN | +35 n / +£4,251.36 (made 17 Dec) | Unclassifiable (60–85%, no STLY) |
| EW19 | Eagle Wharf 19 (unmapped) | not in pack | — | — | **96.7% 29/30** (40%) | UNKNOWN | +52 n / +£6,704.80 (made 17 Dec) | **Compressed** (fwd ≥ 85%) |

† P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` null.

**Classes (mapped, handback-aware):** Compressed 0; On track 0; Soft 4 (P04, P11, P13, P14); Unclassifiable 8 (P05, P06, P15–P19, P20); Not classified 8 (P01, P02, P03, P07, P08, P09, P10, P12). **No class change vs 21 Dec.** P11 stays Soft (30.0% < 60%; pace −34.8%) despite the booking, which is beyond 30 days. P13 is Soft on occupancy (40.0%); its +6.7% pace would read On track, but STLY is incomplete, so pace is not used. EW19's 96.7% rests on the 52-night stay sold at 0.68 of PriceLabs (t-ew-longstay-1812).

**Booking profile** (kpi_pack, confirmed, last 365): **P11 changed: 74 bookings / median lead 28 d (was 26) / LOS 4 / Booking.com 55.8%, Airbnb 42.3%, Agoda 1.9%** (was 55.1 / 43.0 / 1.9). P12 71 / 29 d / 4 / Booking.com 89.1%, Airbnb 10.9% (one 2025 booking aged out). Others unchanged: P04 11 / 8 d / 3 / Airbnb 83.2%; P05 64 / 44 d / 4 / Airbnb 100%; P06 39 / 12 d / 4 / Airbnb 73.8%; P13 86 / 22 d / 3 / Booking.com 50.7%, Airbnb 48.4%; P20 13 / 9 d / 7 / Airbnb 100%; P01 20 / 15 d / 5; P02 65 / 38 d / 4; P14 1 / 57 d / 10.

### Orphan gaps, next 30 (Smoobu `/api/rates` 22 Dec 06:56Z; P13 read as one calendar)
- **0 orphan nights** (no open run shorter than its min stay between two bookings) on any mapped or unmapped unit, in either P12 view. Same over the next 60.
- **Single bookable nights (min 1):** P05 29 Dec (£2,198, +300% blocker, a-reyhan-0912); EW19 30 Dec (£325); EW13 3 Jan (£183).
- **Exact-only runs:** P06 24–26 Dec (min 3/2/2, £1,096); P11 23–25 Dec (min 2, £698; 25 Dec still min 2, t-gapfill-2012 not applied).
- **t-gapfill-2012 as read 22 Dec:** EW19 21 Dec min 1 applied, lapsed unsold; EW13 28 Dec min 2 (not 1); P11 25 Dec, P20 7 Jan, SEG 2 Jan, P05 5 Feb not applied.

### Gaps to fill: open nights, next 30 (22 Dec–20 Jan; Smoobu list prices, not lost revenue)
**108 handback-aware; 129 continuing.**
- **P14 (30 n):** £565 every night, £16,950 (special setup: numbers only).
- **P11 (21 n):** 23–25 Dec (3 n, £698, min 2); 3–20 Jan (18 n, £2,804).
- **P13 (18 n):** 3–20 Jan (£2,988 on 3064856 / £3,041 on 3090701).
- **P04 (17 n):** 4–20 Jan (£2,081, min 3).
- **P20 (10 n):** 3–7 Jan (5 n, £1,139, min 2); 16–20 Jan (5 n, £1,164, min 3).
- **P05 (9 n):** 29 Dec (£2,198, min 1); 4–11 Jan (8 n, £3,187).
- **P06 (3 n):** 24–26 Dec (£1,096, exact-only).
- **P12, continuing only (21 n):** 22–27 Dec (6 n, £1,557, min 3 on 22–25 Dec; tonight £209); 6–20 Jan (15 n, £2,875).
- **Unmapped:** Scott Ellis 29 Dec–2 Jan (5 n, £3,040, min 4/4/3/2/2); EW13 22–28 Dec (7 n, £1,535) and 3 Jan (£183); EW19 30 Dec (£325).
- **Check:** 30 + 21 + 18 + 17 + 10 + 9 + 3 = **108 = 192 − 84**; 108 + 21 = **129 = 222 − 93**.
- **Lapsed 21 Dec (unsold):** P05 £1,952 (min 1), P14 £565; continuing P12 £215 (min 3); unmapped EW13 £183, EW19 £200.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET). No record created or cancelled since 21 Dec.

| Unit | Next 30 (22 Dec–20 Jan) | 21 Dec | Next 60 (22 Dec–19 Feb) | Window roll |
|---|---|---|---|---|
| Scott Ellis | **25/30 = 83.3%, £5,647.93** | 25/30, £5,761.97 | 28/60 = 46.7%, £6,194.89 | 21 Dec booked left (−£296.35); 20 Jan booked entered (+£182.32) |
| EW13 | **22/30 = 73.3%, £2,949.11** | 21/30, £2,827.64 | 40/60 = 66.7%, £5,135.52 | 21 Dec open left; 20 Jan booked entered (+£121.47) |
| EW19 | **29/30 = 96.7%, £4,040.79** | 28/30, £3,911.85 | 59/60 = 98.3%, £7,908.94 | 21 Dec open left; 20 Jan booked entered (+£128.94) |

pl_kpis.csv (22 Dec) `occupancy_next_30` agrees: SEG 0.83, EW13 0.70 (PriceLabs counts from 23 Dec), EW19 0.97; `occupancy_next_7` SEG 1.0, EW13 0.0, EW19 1.0.

### Status of items from yesterday's list (data only)
- **EW13 21–23 Dec back to 0%, 22–23 Dec min 2 (a-eaglewharf-0212):** not seen in Smoobu at 06:56Z (22 Dec £179 / 23 Dec £183, min 3); 21 Dec lapsed at £183.
- **SEG NYE revert (t-scott-ellis-2011):** not done; NYE run fell further, £3,205 → £3,040.
- **P20 26 Dec block (a-reyhan-0912 / a-p20-dec-0212):** still blocked in Smoobu; PriceLabs now also shows it Blocked (£600). Intent and author NOT CHECKED.
- **P12 handback (a-p12-handback-0412), day 19:** still on sale; 22–27 Dec (£1,557) and 6–20 Jan (£2,875) open; tonight £209 min 3.
- **P06 reopening (a-p06-reopen-0912), day 14:** Smoobu block from 4 Jan unchanged; 24–26 Dec open at £1,096.
- **P04 1455 2–4 Jan (t-p04-doublebook), P04/P20 push, Reyhan batch:** NOT CHECKED here (channel / PriceLabs auditor).

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, Scott Ellis, EW13, EW19 (pace UNKNOWN); incomplete for P11, P12, P13 (Smoobu history from Dec 2025). kpi_pack STLY cut-off includes bookings made on the same day last year (22 Dec 2025), while our books run to 21 Dec: this moved P13 pace from +28.0% to +6.7%.
- P11 1–7 Feb: Booking.com rate plan and promotions applied NOT CHECKED (extranet WAF); which price was live at booking (£989 vs £1,079) not confirmed (Smoobu clock offset unverified account-wide).
- Records touched with no visible change: P05 12–21 Jan (22 Dec 02:04) and P13 22–27 Dec (21 Dec 16:08) — what changed NOT CHECKED.
- Authors NOT CHECKED: Scott Ellis NYE cut (£3,205 → £3,040), P20 26 Dec block, P11 21 Jan–11 Feb rises (engine or save). For the PriceLabs auditor.
- kpi_pack: P04 `last365` null; P03 not in Smoobu; P15–P19 not mapped; `missing` market, comps, channel_checks empty (ARI/RGI and price percentiles UNKNOWN); `pickup_7d` confirmed only; `forward_occ_30` counts blocked nights.
- prices.csv starts 22 Dec; 21 Dec night state from a Smoobu rates GET only.
- Smoobu pagination fault (day 26): full pull missed 3 ids and duplicated 3; month pulls recovered them (all outside every window).
- Revenue scope: room only; Booking.com room revenue includes VAT. Open and lapsed values are list prices, not lost revenue.
