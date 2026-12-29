## Occupancy & performance

**Portfolio, last 30 nights (29 Nov–28 Dec 2026), 14 units with Smoobu history:** 140 n, £33,095.22, occupancy 33.3%, ADR £236.39, RevPAR £78.80 (`reports/2026-12-29/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). On 28 Dec: 141 n / £32,824.90 / 33.6% / £78.15.
- **Window roll only.** 28 Nov left: 8 n, £1,768.21 (P01 £152.13, P04 £150.99, P05 £621.47, P06 £201.96, P11 £179.58, P12 £217.80, P13 £70.02, P20 £174.27). 28 Dec entered: 7 n, £2,038.54 (P04 £134.59, P05 £646.85, P06 £260.62, P11 £280.61, P12 £205.90, P13 £252.29, P20 £257.68). 141 − 8 + 7 = **140**; £32,824.90 − £1,768.21 + £2,038.54 = £33,095.23 (pack £33,095.22, 1p).
- **Lapsed unsold on 28 Dec** (Smoobu stored state read after the fact, 29 Dec 06:57Z): P14 £536 (min 3); EW13 £235 (min 2; yesterday's read £229).

**Last 365 nights (29 Dec 2025–28 Dec 2026):** 2,329 n, £442,105.60, occupancy 49.1%, ADR £189.83, RevPAR £93.17 (kpi_pack `portfolio_last365`; P04 null in the pack).
- 28 Dec 2025 left: 3 n / £800.58 (P11 £229.60, P12 £366.98, P13 £204.00). 28 Dec 2026 entered excl. P04: 6 n / £1,903.95. 2,326 − 3 + 6 = **2,329**; £441,002.22 − £800.58 + £1,903.95 = £442,105.59 (pack £442,105.60, 1p).
- Per unit (kpi_pack `last365`, nights / occupancy / ADR). Changed: P05 **252** / 69.0% / £394.46; P06 **165** / 45.2% / £234.07; P11 303 / 83.0% / **£176.80**; P12 278 / 76.2% / **£193.98**; P13 313 / 85.8% / **£156.82**; P20 **56** / 15.3% / £187.26. Unchanged: P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P14 10 / 2.7% / £409.84.
- UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2026-12-29/` (reservations.csv 723 rows, prices.csv, pl_kpis.csv, listings.csv, raw/listing_data.json), diffed against `data/snapshots/2026-12-28/`.
- Live Smoobu GETs (read-only), **29 Dec 06:57:19Z**: `/api/reservations` 2025-10-01..2027-05-30 (full pull 936 rows / 933 ids; month pulls 935 ids; union **936 ids, same as 28 Dec: 0 new, 0 gone**; pagination fault day 33: the same 3 old ids recovered by month pulls, all outside every window); `/api/rates` 28 Dec 2026–30 Apr 2027 (18 apartments); per-unit reservations with price elements for Scott Ellis, EW13, EW19. Guest, reference and party-size fields dropped.
- PriceLabs, one call: `get_pms_reservations` (Smoobu, booked 28–29 Dec).
- Scratch: `/tmp/claude-0/s/091863761857/scratchpad/occupancy29/`.

### What changed since 28 Dec 06:56Z (whole Smoobu account)
**No new booking, no changed booking and no cancellation anywhere (mapped or unmapped). No new block. No night opened or closed.** The dispatcher's reading holds.
- **reservations.csv 724 → 723 rows:** the one row that left is a past P13 Booking.com stay, 26–28 Dec 2025 (£320.11). It left the export window; it is still in the live Smoobu GET (0 ids gone). No row was added, and no status changed.
- **Live GET:** 936 ids on both days. The only record touched is the **P20 19–26 Dec Airbnb stay** (completed). Its `modifiedAt` went from 19 Dec 18:37:50 to **29 Dec 04:37:05**. Dates, type, price and blocked flag are unchanged; what changed is NOT CHECKED. Newest `created-at` is still 28 Dec 03:08 (P05 18–24 Apr, counted yesterday).
- **Scott Ellis, EW13, EW19** (per-unit GET with price elements): no record differs from 28 Dec (SEG 5, EW13 4, EW19 3 non-block records). **The SEG 29 Dec–2 Jan Booking.com stay (arrives today) is still `modification of booking`, not cancelled.** The EW19 31 Dec–21 Feb stay is intact.
- **PriceLabs feed** (`get_pms_reservations`, booked 28–29 Dec): one row, P05 18–24 Apr (booked 28 Dec 03:08Z, rental £2,858.79). Nothing booked on 29 Dec.
- **Availability (Smoobu rates, 28 → 29 Dec, nights from 29 Dec):** no change on any of the 18 apartments.
- **Min-stay changes on open nights** (all at the far end of the calendar): P05 26 Apr 7 → 5; P12 26 Feb 4 → 3; P14 26 Feb 5 → 4 and 27 Apr; P13 (both), P20 and SEG 28 Mar and 27 Apr 5 → 4; EW13 28 Mar 4 → 3; EW19 29 Mar 4 → 3.
- **Smoobu list prices on open nights in both pulls** (29 Dec–30 Apr; not a recommendation): SEG **−£723** (2–8 Jan £2,061 → £1,915; 26 Feb £379 → £305); P05 −£446 (27 Jan £325 → £358, 26 Feb £469 → £418); P04 −£141; P11 −£139; P20 −£129 (16 Jan £303 → £299); P13 3064856 −£61 / 3090701 +£9; P12 −£33; EW13 +£19; P14 +£16; P06 +£6 (12 Jan £243 → £206, 27 Jan £207 → £244); EW19 +£57 (30 Dec £341 → £338).

### Sold on 28 or 29 Dec? EW13, SEG, P12, P11, P06, P14 (Smoobu GET only, 29 Dec 06:57:19Z)
**None of these six took a booking on 28 or 29 Dec.** The only booking made on either day is P05 18–24 Apr (28 Dec 03:08), counted yesterday.

| Unit | 28 Dec | 29 Dec (tonight) |
|---|---|---|
| **EW13** | **unsold.** It lapsed at min 2 (stored after the fact £235, min 2; it was £229 at 06:56Z). As forecast, it could not be sold as an arrival with 1 night to the 29 Dec check-in. a-reyhan-2112 / a-eaglewharf-0212 min 1 was never applied | booked (Airbnb 29 Dec–3 Jan, made 1 Dec; not a new sale) |
| SEG | booked (Airbnb 26–29 Dec, made 29 Nov) | booked: Booking.com 29 Dec–2 Jan (made 26 Dec) arrives today; not cancelled |
| P12 (continuing) | booked (Booking.com 28 Dec–6 Jan, made 3 Dec) | booked (same stay) |
| P11 | booked (Booking.com 26 Dec–3 Jan, made 21 Sep) | booked (same) |
| P06 | booked (Airbnb 27 Dec–4 Jan, made 8 Dec) | booked (same) |
| P14 | **unsold** (£536, min 3) | **open, unsold**: £536, min 3 (special setup: numbers only) |

### PriceLabs next_7 / next_30 moves (listing_data 28 → 29 Dec), explained from Smoobu
Each window starts on the listing's last PriceLabs refresh date: 28 Dec for P05, P06, P12, P13, P20, SEG and EW13 (refreshed 07:55–08:16Z on 28 Dec, not since); 29 Dec for P04, P11 and EW19. PriceLabs counts blocked nights as occupied. **No move is a sale or a cancellation.** Every value fits.

| Unit | Move | Cause | Evidence |
|---|---|---|---|
| P12 | next_7 86% → **100%** | **window roll** | Refresh 28 Dec 07:55:13Z, window 28 Dec–3 Jan: all 7 nights inside the 28 Dec–6 Jan stay. The 27 Dec night (open, lapsed) left. next_30 30% = 9/30 |
| P11 | next_7 100% → **71%**, next_30 23% → **17%**, next_60 22% → 18% | **window roll (2 days: the previous refresh was 27 Dec)** | Refresh 29 Dec 06:51:26Z, window 29 Dec–4 Jan: 29 Dec–2 Jan booked, 3–4 Jan open = 5/7. next_30 5/30; next_60 11/60 (incl. 1–6 Feb). P11 Vrbo copy unchanged (not refreshed since 28 Dec 06:51Z) |
| P13 (both, Vrbo copy) | next_7 100% → **86%**, next_30 23% → **20%**, next_60 12% → 10% | **window roll** | Refresh 28 Dec 07:55Z, window 28 Dec–3 Jan: 28 Dec–2 Jan booked, 3 Jan open = 6/7. next_30 6/30; next_60 6/60 |
| P20 | next_7 100% → **86%**, next_30 67% → **63%** | **window roll** | Refresh 28 Dec 08:16:05Z, window 28 Dec–3 Jan: 28 Dec–2 Jan booked, 3 Jan open = 6/7. next_30 19/30 (27 Dec booked left). next_60 50% = 30/60 |
| P04 | next_7 100% → **86%**, next_30 33% → **30%**, next_60 17% → 15% | **window roll** | Refresh 29 Dec 06:24:51Z, window 29 Dec–4 Jan: 29 Dec–3 Jan booked, 4 Jan open = 6/7. next_30 9/30 (29 Dec–3 Jan and 15–17 Jan); next_60 9/60 |
| SEG | next_7 86% → **71%**, next_30 20% → **17%**, next_60 10% → 8% | **window roll, no cancellation** | Refresh 28 Dec 08:16:14Z, window 28 Dec–3 Jan: 28 Dec (26–29 stay) and 29 Dec–1 Jan booked, 2–3 Jan open = 5/7. next_30 5/30; next_60 5/60 |
| EW13 | next_7 71% → **86%**, next_30 93% → **97%** | **window roll, with the 3 Jan block counted as occupied** | Refresh 28 Dec 08:16:20Z, window 28 Dec–3 Jan: 28 Dec open (lapsed), 29 Dec–2 Jan booked, 3 Jan blocked = 6/7. next_30 28 Dec–26 Jan: 28 booked + 1 blocked = 29/30 (27 Dec open left, 26 Jan booked entered) |
| P05 | next_30 57% → **53%** | **window roll** | Refresh 28 Dec 08:15:51Z, window 28 Dec–26 Jan: 15 booked + 1 blocked (29 Dec) = 16/30 (27 Dec booked left). next_60 43% → 42% = 25/60 |
| P06 | next_30 53% → **50%** | **window roll** | Refresh 28 Dec 08:15:56Z: 15/30 (27 Dec booked left). next_60 68% = 15 booked + 26 blocked (31 Jan–25 Feb) = 41/60 |
| EW19 | next_60 90% → 88% | window roll | Refresh 29 Dec 06:23:53Z, window 29 Dec–26 Feb: 53/60 (28 Dec booked left, 26 Feb open entered). next_7 86% = 6/7 (30 Dec open); next_30 97% = 29/30 |

### Forward occupancy (Smoobu 29 Dec 06:57Z; handback-aware per policy; blocked nights excluded)
Next 30 = 29 Dec–27 Jan; next 60 = 29 Dec–26 Feb. Room revenue from reservations.csv.

| View | Next 30 | 28 Dec | Next 60 | 28 Dec |
|---|---|---|---|---|
| **Handback-aware** | **65/209 = 31.1%, £14,756.90; ADR £227.03, RevPAR £70.61** | 71/209 = 34.0%, £16,589.55 | **92/392 = 23.5%, £20,246.92; ADR £220.08, RevPAR £51.65** | 97/393 = 24.7%, £21,905.03 |
| Continuing (P12 after 13 Dec counted) | 73/239 = 30.5%, £16,404.07; ADR £224.71, RevPAR £68.64 | 80/239 = 33.5%, £18,442.62 | 100/452 = 22.1%, £21,894.09; ADR £218.94, RevPAR £48.44 | 106/453 = 23.4%, £23,758.10 |

**Reconciliation: pure window roll, exact to 1p.**
- 28 Dec left: 6 booked (£1,832.64) + 1 open (P14, lapsed); continuing also P12 booked (£205.90).
- 27 Jan entered (next 30): 0 booked + 7 open (P04, P05, P06, P11, P13, P14, P20; continuing + P12).
- 26 Feb entered (next 60): P20 booked (£174.53, the 22–28 Feb stay) + 5 open (P04, P05, P11, P13, P14; continuing + P12); P06 blocked.
- Next 30: 71 − 6 = **65**; 209 − 7 + 7 = **209**; £16,589.55 − £1,832.64 = £14,756.91 (computed £14,756.90, 1p).
- Next 60: 97 − 6 + 1 = **92**; 393 − 7 + 6 = **392**; £21,905.03 − £1,832.64 + £174.53 = **£20,246.92**.

| Ref | Next 30 booked / occ / revenue / ADR / RevPAR | Next 60 booked / occ / revenue | Δ next 30 vs 28 Dec |
|---|---|---|---|
| P04 | 9/30 = 30.0% / £1,094.42 / £121.60 / £36.48 | 9/60 = 15.0% / £1,094.42 | −1 / −£134.59 (roll) |
| P05 | 14/29 = 48.3% / £5,106.44 / £364.75 / £176.08 | 23/59 = 39.0% / £7,913.96 | −1 / −£646.85 (roll); 29 Dec still blocked |
| P06 | 14/30 = 46.7% / £2,594.63 / £185.33 / £86.49 | 14/33 = 42.4% (blocked from 31 Jan) / £2,594.63 | −1 / −£260.62 (roll) |
| P11 | 5/30 = **16.7%** / £1,403.03 / £280.61 / £46.77 | 11/60 = 18.3% / £2,237.50 | −1 / −£280.61 (roll) |
| P12 | no inventory (continuing 8/30 = 26.7% / £1,647.17 / £205.90 / £54.91) | 0 (continuing 8/60 = 13.3%) | continuing −1 / −£205.90 (roll) |
| P13 | 5/30 = **16.7%** / £1,261.43 / £252.29 / £42.05 | 5/60 = 8.3% / £1,261.43 | −1 / −£252.29 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| P20 | **18/30 = 60.0%** / £3,296.95 / £183.16 / £109.90 | **30/60 = 50.0%** / £5,144.98 | −1 / −£257.68 (roll); next 60 0 n (−1 roll, +1 on 26 Feb) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total** | **65/209 = 31.1% / £14,756.90** | **92/392 = 23.5% / £20,246.92** | −6 n / −£1,832.64 |

- kpi_pack `forward_occ_30` (own window and denominator): P04 0.276, P05 0.483, P06 0.448, P11 0.138, P13 0.138, P20 0.586.
- PriceLabs `occupancy_next_30` (listing_data 29 Dec): P04 30%, P05 53%, P06 50%, P11 17%, P12 30%, P13 20%, P20 63%, SEG 17%, EW13 97%, EW19 97%.
- PriceLabs `market_occupancy_next_30` (kpi_pack / listing_data 29 Dec): P01 26%, P02 32%, P03 40%, P04 18%, P05 36%, P06 37%, P07 23%, P08 38%, P09 24%, P10 23%, P11 32%, P12 32%, P13 28%, P14 26%, P20 27%, SEG 31%, EW13 36%, EW19 36%.

### Pickup, net of cancellations
- **Since 28 Dec 06:56Z: 0 bookings / 0 n / £0, mapped and unmapped. No cancellation.** Both the CSV diff (28 → 29 Dec) and the live Smoobu GET show this, and so does the PriceLabs feed.
- **7 days, made 23–29 Dec, mapped: 6 bookings / 37 n / £9,911.56** (kpi_pack `pickup_7d`; same as 28 Dec). Nothing dropped out of the window, because no booking was made on 22 Dec.
  - P04 1 / 3 / £286.87 (15–18 Jan, made 24 Dec).
  - **P05 2 / 15 / £6,677.91** (29 Apr–8 May made 24 Dec, 9 n, £3,819.12; 18–24 Apr made 28 Dec, 6 n, £2,858.79).
  - P06 1 / 8 / £1,030.88 (13–21 Jan, made 25 Dec).
  - **P20 2 / 11 / £1,915.90** (17–22 Jan made 26 Dec, 5 n, £868.70; 22–28 Feb made 27 Dec, 6 n, £1,047.20).
  - P11, P13, P12, P14: 0. No mapped cancellation in the window.
- **Unmapped 7 days:** SEG 1 / 4 / £1,605.74 gross (29 Dec–2 Jan, made 26 Dec). Net of the 3–24 Jan cancellation (26 Dec, £3,828.68) it is −£2,222.94. EW13 and EW19: 0.

### Pace vs STLY
Source: kpi_pack. The 30-day window is 29 Dec–27 Jan and the 90-day window starts 29 Dec. STLY = the same dates last year, as booked by 29 Dec 2025.
- **No STLY, so pace is UNKNOWN:** P01, P04, P05, P06, P14, P20 and the three unmapped units. On the books (kpi_pack): P05 30 d 14 n / £5,106.44, 90 d 32 n / £12,171.61; P06 30 d = 90 d 14 n / £2,594.63; P20 30 d 18 n / £3,296.95, 90 d 31 n / £5,319.51.
- **P11:** `pace_30` 5 n / £1,403.03 vs 25 n / £3,462.64 = **−20 n / −£2,059.61 / −59.5%** (28 Dec −54.4%). Our 28 Dec (£280.61) and STLY 28 Dec 2025 (£229.60) both left the window; nothing entered. `pace_90` 11 / £2,237.49 vs 32 / £4,649.32 = **−21 n / −£2,411.83 / −51.9%** (was −48.4%).
- **P12 (continuing):** `pace_30` 8 / £1,647.17 vs 17 / £2,596.38 = **−9 n / −£949.21 / −36.6%** (was −34.5%). STLY 28 Dec 2025 (£366.98) left, and STLY 27 Jan 2026 entered (£134.55, by difference). `pace_90` 8 vs 34 / £4,963.89 = −26 n / −£3,316.72 / −66.8%.
- **P13:** `pace_30` = `pace_90` = 5 n / £1,261.43 vs 11 n / £1,671.38 = **−6 n / −£409.95 / −24.5%** (was −19.3%). Our 28 Dec (£252.29) and STLY 28 Dec 2025 (£204.00) left. STLY is incomplete (Smoobu history starts Dec 2025).
- P02: blocked on purpose, not assessed (STLY 30 d 6 n / £715.78; 90 d 46 n / £4,986.32).
- **Pace moved only because the window rolled.** No unit gained or lost a booking.

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): running effect, recomputed on the 29 Dec files
The method is unchanged: count stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room `total_gbp` comes from the 29 Dec reservations.csv joined to the 29 Dec Smoobu pull. Figures are cumulative. The handback-aware view counts only nights up to each unit's policy handback date.
- **Raised group: continuing +111 n / +£28,335.24; handback-aware +101 n / +£26,293.14.** These are **unchanged since 28 Dec**, because nothing was booked or cancelled.
- **Like-for-like, excluding P06 stays on reopened nights (42 n / £8,986.55): handback-aware +59 n / +£17,306.59; continuing +69 n / +£19,348.69.** Unchanged.

| Unit | Net since 18 Oct (29 Dec) | Change vs 28 Dec |
|---|---|---|
| P01 | 0 / £0 | none (handed back after 20 Dec) |
| P05 | +42 / +£15,258.86 | none |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | +3 / −£693.08 | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Comparison groups:** P04 +63 / +£7,725.28 and P13 +31 / +£4,992.51, both unchanged.
- **Unraised (P02, P08, P10, P14, P20):** +81 / +£14,615.47, unchanged (P20 +72 / +£13,413.87; P08 +9 / +£1,201.60).
- **What changed since yesterday: nothing was booked or cancelled in any group.** Every cumulative figure is identical to 28 Dec.
- **Same-length window before (context only).** Gross bookings by `booked_on`, current status, 72 days each:

  | Group | 19 Oct–29 Dec: made | still confirmed | 8 Aug–18 Oct: made | still confirmed |
  |---|---|---|---|---|
  | Raised group | 47 / 219 n / £49,924.05 | 33 / 160 n / £37,366.48 | 97 / 559 n / £118,860.98 | 74 / 416 n / £91,486.49 |
  | P04 | 24 / 98 n / £12,934.57 | 16 / 63 n / £7,725.28 | none (not yet in Smoobu) | — |
  | P13 | 9 / 48 n / £7,953.31 | 5 / 31 n / £4,992.51 | 14 / 69 n / £10,492.45 | 13 / 60 n / £9,024.19 |
  | Unraised | 19 / 93 n / £16,887.23 | 15 / 81 n / £14,615.47 | 26 / 194 n / £24,941.62 | 23 / 170 n / £22,396.63 |

  - The "after" column is unchanged, since no booking was made on 29 Dec. The window grew by one day, so 8 Aug entered the "before" column: raised +2 bookings / +24 n / +£2,867.90, both still confirmed. The other groups' "before" columns are unchanged.
  - This view is not handback-aware. The two windows sell different stay seasons, so it does not isolate the effect of the price rise.

### Per-property table
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (29 Nov–28 Dec).
- Fwd occ30: Smoobu 29 Dec 06:57Z, 29 Dec–27 Jan, non-blocked nights, handback-aware. PriceLabs market next 30 is in brackets.
- Pace30: kpi_pack `pace_30`. Pickup: made 23–29 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 3.3% | £152.13 | £5.07 | no inventory (26%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (32%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (40%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £122.52† | £85.76† | **30.0% 9/30** (18%) | UNKNOWN: no STLY | +3 n / +£286.87 | **Soft** |
| P05 | St John's Wood | 70.0% | £530.84 | £371.59 | **48.3% 14/29** (36%) | UNKNOWN: no STLY | +15 n / +£6,677.91 | **Soft** |
| P06 | Marylebone | 63.3% | £238.17 | £150.84 | **46.7% 14/30** (37%) | UNKNOWN: no STLY | +8 n / +£1,030.88 | **Soft** |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (23%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (38%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (24%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (23%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £203.67 | £115.41 | **16.7% 5/30** (32%) | **−20 n / −£2,059.61 / −59.5%** (STLY incomplete) | 0 | **Soft** |
| P12 | Mile End | 43.3% | £207.88 | £90.08 | no inventory; continuing **26.7% 8/30** (32%) | continuing −9 n / −£949.21 / −36.6% | 0 | Not classified: handed back / **Soft** (continuing) |
| P13 | Shepherd's Bush (one flat) | 80.0% | £150.96 | £120.77 | **16.7% 5/30** (28%) | **−6 n / −£409.95 / −24.5%** (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (26%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 80.0% | £204.55 | £163.64 | **60.0% 18/30** (27%) | UNKNOWN: no STLY | +11 n / +£1,915.90 | **Unclassifiable** (exactly 60%: not under the 60% Soft line; no STLY) |
| SEG | Scott Ellis Gardens (unmapped) | 72.7% 8/11 non-blocked‡ | £332.82‡ | £242.05‡ | **13.3% 4/30** (31%) | UNKNOWN | −17 n / −£2,222.94 | **Soft** |
| EW13 | Eagle Wharf 13 (unmapped) | 43.5% 10/23‡ | £147.31‡ | £64.05‡ | **100% 29/29** (36%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |
| EW19 | Eagle Wharf 19 (unmapped) | 56.5% 13/23‡ | £158.18‡ | £89.41‡ | **96.7% 29/30** (36%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (29 Nov–28 Dec) is computed here from the live Smoobu GET (basePrice), with pre-launch blocks excluded (SEG 19, EW13 7, EW19 7 blocked nights). Not in kpi_pack.

**Classes (mapped, handback-aware):** Compressed 0; On track 0; **Soft 6** (P04, P05, P06, P11, P13, P14); **Unclassifiable 6** (P20, P15–P19); Not classified 8 (P01, P02, P03, P07, P08, P09, P10, P12).
- **No class changed since 28 Dec.**
- P20 rolled from 63.3% to exactly 60.0%, so one more booked night leaving without replacement would make it Soft. P11 (−59.5%) and P13 (−24.5%) fell further behind STLY through the window roll alone.
- EW13 (now 100%) and EW19 stay Compressed because of long stays already sold at 0.68 of price (t-ew-longstay-1812), not because of short-stay demand.

**Booking profile** (kpi_pack, confirmed bookings, last 365 days; bookings / median lead / median LOS / channel revenue share):
- Changed: **P13 84 (was 85) / 22 d / 3 / Booking.com 49.7%, Airbnb 49.4%, Agoda 0.9%**. The 26–28 Dec 2025 Booking.com stay left the 365-day window.
- Unchanged: P05 66 / 50 d / 4 / Airbnb 100%; P20 15 / 22 d / 6 / Airbnb 93.4%, Booking.com 6.6%; P11 72 / 28 d / 4 / Booking.com 56.2%, Airbnb 41.8%, Agoda 1.9%; P04 12 / 13 d / 3 / Airbnb 84.1%, Booking.com 15.9%; P06 40 / 13 d / 4 / Airbnb 72.0%, Booking.com 28.0%; P12 70 / 29 d / 4 / Booking.com 88.9%, Airbnb 11.1%; P02 64 / 38 d / 4 / Airbnb 54.1%, Booking.com 42.5%, Direct 3.4%; P01 20 / 15 d / 5 / Airbnb 79.9%, Website 13.3%, Booking.com 6.8%; P08 22 / 15 d / 6 / Airbnb 77.3%, Booking.com 22.7%; P09 25 / 18 d / 5 / Airbnb 57.3%, Booking.com 41.2%, Direct 1.5%; P10 22 / 12 d / 5 / Airbnb 69.3%, Booking.com 27.6%, Website 3.1%; P07 5 / 3 d / 4 / Airbnb 100%; P14 1 / 57 d / 10 / Airbnb 100%.

### Orphan gaps and unsellable arrivals (Smoobu `/api/rates` 29 Dec 06:57Z; P13 read as one calendar)
**There is no orphan run between two bookings in the next 60 days on any mapped or unmapped unit.** EW13 28 Dec, yesterday's only unsellable night, lapsed unsold. kpi_pack `gaps` is empty for every mapped unit.

**Last nights unsellable as an arrival, next 30 (29 Dec–27 Jan)** (night, min, nights to the next check-in, list price):

| Unit | Night | Min | Nights to next check-in | List price |
|---|---|---|---|---|
| P20 | 7 Jan | 2 | 1 | £196 |
| P05 | 11 Jan | 2 | 1 | £331 |
| P06 | 11 Jan | 3 | 2 | £205 |
| P06 | 12 Jan | 3 | 1 | £206 |
| P04 | 13 Jan | 3 | 2 | £120 |
| P04 | 14 Jan | 3 | 1 | £123 |
| **P05** | **27 Jan** | 3 | 2 | £358 (entered the 30-day window; was £325) |

- Gone since 28 Dec: EW13 28 Dec (lapsed).
- Next 31–60 days: P05 28 Jan (min 3, 1, £336) and 5 Feb (min 2, 1, £416); P06 29 Jan (min 3, 2, £244) and 30 Jan (min 3, 1, £241, before the block that starts 31 Jan); P11 30 Jan (min 3, 2, £218) and 31 Jan (min 3, 1, £175) (a-reyhan-2112 not applied); P20 30 Jan (min 2, 1, £244), 20 Feb (min 3, 2, £252) and 21 Feb (min 3, 1, £241).
- **Single bookable nights (min 1):** P20 16 Jan (£299); EW19 30 Dec (£338, tomorrow, between the 22–30 Dec and 31 Dec–21 Feb stays).

### Gaps to fill: open nights, next 30 (29 Dec–27 Jan; Smoobu list prices, not lost revenue)
**144 nights handback-aware; 166 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | £536 every night, £16,080, min 3–4 (special setup: numbers only) |
| P11 | 25 | 3–27 Jan (£3,807, min 2–3) |
| P13 | 25 | 3–27 Jan (£3,846 on 3064856 / £4,130 on 3090701, min 2–3) |
| P04 | 21 | 4–14 Jan (11 n, £1,278, min 3); 18–27 Jan (10 n, £1,239, min 3) |
| P06 | 16 | 4–12 Jan (9 n, £1,892, min 3); 21–27 Jan (7 n, £1,805, the start of the 21–30 Jan run) |
| P05 | 15 | 4–11 Jan (8 n, £2,562, min 2–3); 21–27 Jan (7 n, £2,608, min 3; the start of the 21–28 Jan run) |
| P20 | 12 | 3–7 Jan (5 n, £1,031, min 2); 16 Jan (£299, min 1); 22–27 Jan (6 n, £1,367, min 3) |
| P12, continuing only | 22 | 6–27 Jan (£4,282, min 2–3) |

- **Check:** 30 + 25 + 25 + 21 + 16 + 15 + 12 = **144 = 209 − 65**; 144 + 22 = **166 = 239 − 73**.
- **Unmapped:** Scott Ellis 2–27 Jan, 26 n, £6,491, all min 3 (nothing sold since the cancellation; 2–8 Jan list now £1,915, was £2,061). EW13: no open night in the next 30. EW19: 30 Dec (£338, min 1).
- **Open tonight (29 Dec):** P14 £536 (min 3). Every other unit is booked or blocked tonight.
- **P06's reopened January:** 19 open nights at £4,398 (was £4,392). One night sits at the £200 minimum (10 Jan). The "Blocked channel" record still starts 31 Jan.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET).

| Unit | Next 30 (29 Dec–27 Jan) | 28 Dec | Next 60 (29 Dec–26 Feb) | Cause |
|---|---|---|---|---|
| **Scott Ellis** | **4/30 = 13.3%, £1,605.74** (ADR £401.44, RevPAR £53.52) | 5/30, £1,999.34 | 4/60 = 6.7%, £1,605.74 | window roll: 28 Dec booked left (−£393.60), 27 Jan open entered. No sale, no cancellation |
| EW13 | **29/29 = 100%, £3,799.38** (ADR £131.01, RevPAR £131.01) | 28/29, £3,677.91 | 40/59 = 67.8%, £5,135.52 | roll: 28 Dec open left (lapsed unsold), 27 Jan booked entered (+£121.47); 3 Jan blocked |
| EW19 | **29/30 = 96.7%, £3,776.91** (ADR £130.24, RevPAR £125.90) | 29/30, £3,814.61 | 53/60 = 88.3%, £6,871.44 | roll: 28 Dec booked left (−£166.63), 27 Jan booked entered (+£128.94, 1p rounding); 26 Feb open entered |

### Status of yesterday's top 5 (occupancy data only; Smoobu GET)
1. **Barking (1455 / 1657):** NOT CHECKED here (channel and comp-east agents). The Smoobu P04 stays 27 Dec–4 Jan and 15–18 Jan are intact. No block was added on P04 in Smoobu, and its availability did not change.
2. **EW13:** 28 Dec min 1 was **not applied**, and the night **lapsed unsold** (min 2, £235). The 3 Jan block is still in Smoobu (Smoobu GET: blocked record unchanged).
3. **P12 / P06:** no decision is visible in the data. P12 is still on sale (6–27 Jan, 22 n, £4,282). P06's reopened January stands (19 n, £4,398). The P05 18–24 Apr and P20 17–22 Jan breakdowns: NOT CHECKED. P20 19–26 Dec was touched at 04:37:05 today with no field change.
4. **Reyhan's 27 Dec saves (a-reyhan-2812):** none of them shows as reverted in Smoobu list prices. SEG 2–8 Jan fell again (£2,061 → £1,915). DSO state: NOT CHECKED here (PriceLabs auditor).
5. **Discount reverts:** NOT CHECKED here (comp and PriceLabs agents).

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, Scott Ellis, EW13 or EW19, so their pace is UNKNOWN. It is incomplete for P11, P12 and P13 (Smoobu history starts Dec 2025).
- What changed on the P20 19–26 Dec Smoobu record (`modifiedAt` 29 Dec 04:37:05) is NOT CHECKED. The P20 17–22 Jan touch (28 Dec 01:49:14) is still NOT CHECKED.
- Who made the min-stay changes at the calendar edge (P05 26 Apr, P12 / P14 26 Feb, 28 Mar / 27 Apr rows) is NOT CHECKED.
- Whether PriceLabs' 28 Dec 08:15:51Z P05 refresh registered 18–24 Apr is NOT CHECKED here (PriceLabs auditor).
- SEG 3–24 Jan cancellation fee or payout: NOT CHECKED.
- kpi_pack: P04 `last365` is null; P03 is not in Smoobu; P15–P19 are not mapped; market, comps and channel_checks are `empty`; `pickup_7d` covers confirmed bookings only; `forward_occ_30` uses its own window and denominator. The unmapped units are not in the pack; their figures are computed here.
- The stored state of past nights (28 Dec) is a Smoobu rates GET read after the fact.
- Smoobu pagination fault (day 33): the full pull missed 3 ids; the month pulls recovered them (all outside every window).
- Revenue scope: room only; Booking.com room revenue includes VAT. Open and lapsed values are list prices, not lost revenue.
