## Occupancy & performance

**Portfolio, last 30 nights (1–30 Dec 2026), 14 units with Smoobu history:** 142 n, £34,834.26, occupancy 33.8%, ADR £245.31, RevPAR £82.94 (`reports/2026-12-31/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). On 30 Dec it was 139 n / £33,371.11 / 33.1% / £79.46.
- **Window roll only.** 30 Nov left: 4 n, £566.29 (P04 £150.99, P06 £171.01, P13 £70.02, P20 £174.27). 30 Dec entered: 7 n, £2,029.43 (P04 £134.59, P05 £637.74, P06 £260.62, P11 £280.61, P12 £205.90, P13 £252.29, P20 £257.68). 139 − 4 + 7 = **142**; £33,371.11 − £566.29 + £2,029.43 = £34,834.25 (pack £34,834.26, 1p).
- **Lapsed unsold on 30 Dec** (Smoobu stored state, read at 31 Dec 06:57Z): P14 £536 (min 3) and EW19 £344 (min 1, unmapped). Every other unit was booked or blocked.

**Last 365 nights (31 Dec 2025–30 Dec 2026):** 2,335 n, £444,023.35, occupancy 49.2%, ADR £190.16, RevPAR £93.58 (kpi_pack `portfolio_last365`; P04 is null in the pack).
- 30 Dec 2025 left: 2 n / £433.60 (P11 £229.60, P13 £204.00). 30 Dec 2026 entered, excl. P04: 6 n / £1,894.84. 2,331 − 2 + 6 = **2,335**; £442,562.11 − £433.60 + £1,894.84 = **£444,023.35** (exact).
- The P12 26–30 Dec 2025 row dropped out of reservations.csv today. Its last night (29 Dec 2025) had already left the 365 window yesterday, so it moves no figure.
- Per unit (kpi_pack `last365`, nights / occupancy / ADR):
  - Changed: P05 **253** / 69.3% / £395.42; P06 **167** / 45.8% / £234.39; P11 303 / 83.0% / **£177.14**; P12 **279** / 76.4% / £193.44; P13 313 / 85.8% / **£157.13**; P20 **58** / 15.9% / £189.69.
  - Unchanged: P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P14 10 / 2.7% / £409.84.
- UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2026-12-31/` (reservations.csv 725 rows, pl_kpis.csv, listings.csv, raw/listing_data.json), diffed against `data/snapshots/2026-12-30/`.
- Live Smoobu GETs (read-only) at **31 Dec 06:57:23Z**:
  - `/api/reservations` 2025-10-01..2027-05-30: full pull 939 rows / 936 ids; month pulls 938 ids; union **939 ids, the same 939 as on 30 Dec: 0 new, 0 gone.** Pagination fault, day 35: the full pull again missed 3 old ids (all outside every window); the month pulls recovered them.
  - `/api/reservations?modifiedFrom=` 2026-12-29 / 2026-12-30 / 2026-12-31 (incl. cancellations and price elements).
  - `/api/rates` 30 Dec 2026–30 Apr 2027 (18 apartments).
  - Per-unit reservations with price elements for Scott Ellis, EW13 and EW19.
  - Guest, reference and party-size fields were dropped.
- PriceLabs, one call: `get_pms_reservations` (Smoobu, booked 29–31 Dec).
- Scratch: `/tmp/claude-0/s/091863761857/scratchpad/occupancy31/`.

### What changed since 30 Dec 06:57Z (whole Smoobu account)
**One cancellation and nothing else: the P12 Booking.com 20 Jan–20 Feb stay (31 n, room £3,051.13, made 29 Dec) is now CANCELLED. No new booking, no other record changed, no block added or removed.** The dispatcher's reading holds.

| Check | Result |
|---|---|
| reservations.csv row sets, 726 → 725 | 2 rows only in 30 Dec: P12 20 Jan–20 Feb *confirmed* and P12 26–30 Dec 2025 (aged out of the export). 1 row only in 31 Dec: P12 20 Jan–20 Feb *cancelled* (same channel, dates, £3,051.13, commission £480.17, booked 29 Dec). Nothing else differs |
| Live GET, id diff vs 30 Dec | 0 new, 0 gone. One record changed: P12 20 Jan–20 Feb, type `modification of booking` → `cancellation`, `modifiedAt` 29 Dec 17:29:42 → **30 Dec 09:36:53** (Smoobu clock) |
| Live GET `modifiedFrom=2026-12-30` | **1 record: that cancellation.** `modifiedFrom=2026-12-31`: 0. `modifiedFrom=2026-12-29`: 3 (the P04 and P11 29 Dec sales plus this cancellation) |
| Newest `created-at` | 29 Dec 17:44 (unchanged) |
| PriceLabs `get_pms_reservations` (booked 29–31 Dec) | The same three 29 Dec stays and nothing newer. P12 20 Jan–20 Feb `booking_status` **cancelled**, `cancelled_on` **30 Dec 08:36:53Z**; P04 21–26 Jan and P11 15–18 Jan still booked |
| Scott Ellis, EW13, EW19 (per-unit GET, price elements) | All records identical to 30 Dec: SEG 5 non-block (3 live, 2 cancelled), EW13 4, EW19 3 |
| Availability (Smoobu rates, nights from 31 Dec) | **Only change: P12 20 Jan–19 Feb reopened (31 n), now listed at £7,017, min 2–3.** No other night opened or closed anywhere |

**The cancellation (Smoobu GET, read-only):**
- **When:** Smoobu `modifiedAt` 30 Dec 09:36:53; PriceLabs `cancelled_on` 30 Dec 08:36:53Z. The two differ by exactly one hour, which bears on the open Smoobu clock-offset question (a-tidy); which clock is right: NOT CHECKED. The stay had been live for about 15–16 hours and was cancelled 21 days before arrival.
- **By whom:** Smoobu and PriceLabs do not say (channel Booking.com). NOT CHECKED (Booking.com extranet not read).
- **Fee or payout:** the Smoobu price elements are unchanged (base £3,051.13, commission £480.17, cleaning £150, VAT £508.52; total £3,201.13), there is no cancellation-fee element, and `price-paid` is "No". Whether any fee or payout applies: NOT CHECKED.
- **PriceLabs still counts it as booked in listing_data.** P12 (2699998) was last refreshed 30 Dec 07:26:54Z, before the cancellation on either clock. Its `occupancy_next_30` 53% and `occupancy_next_60` 63% are reproduced exactly only with the cancelled 31 nights counted (16/30, 38/60 from 30 Dec). On today's Smoobu calendar P12 would read 86% / 20% / 10% (6/7, 6/30, 6/60 from 31 Dec).
- **What it does to the P12 handback question (a-p12-handback-0412, day 28):** yesterday's "a confirmed stay commits P12 to 20 Feb" no longer holds. P12's last confirmed stay is 28 Dec–6 Jan; **from 6 Jan every night to 30 Apr is open in Smoobu (115 n, list £29,362)**, past policy's 13 Dec last night. The decision itself is not mine to make.

### Sold? NYE, SEG, P06, P14 (Smoobu GET only, 31 Dec 06:57:23Z)
| Unit | Result |
|---|---|
| **NYE (31 Dec), whole account** | **One unsold night: P14, open at £536, min 3.** Booked: P04, P05, P06, P11, P12, P13 (both listings closed), P20, SEG (29 Dec–2 Jan stay in residence), EW13 (in residence to 3 Jan), **EW19 (the 52-night stay arrives today, not cancelled)**. Blocked: P01, P02, P07, P08, P09, P10. P03 (Channex): PriceLabs `occupancy_next_7` 100% (blocked on purpose); not in Smoobu. P15–P19: UNKNOWN (not mapped) |
| **SEG** | **Nothing sold.** 2–29 Jan is all open: 28 n, £6,770, min 3 (2–28 Jan £6,498, was £6,490) |
| **P06** | **Nothing sold.** The 27 Dec–4 Jan stay is in residence. The 19 reopened open nights (4–12 and 21–30 Jan) list at **£4,058 (was £4,236)**; 21–28 Jan fell £24–£27 a night. Five open nights list under the old £200 floor: 6 Jan £199, 7 Jan £198, 10 Jan £191, 11 Jan £196, 12 Jan £198 |
| **P14** | **Nothing sold.** 30 Dec lapsed unsold; all 30 nights of the next 30 and all 60 of the next 60 are open at £536 (special setup: numbers only) |
| EW19 30 Dec | **Lapsed unsold** at £344, min 1 (it was £339 at 30 Dec 06:57Z) |

### PriceLabs next_7 / next_30 / next_60 moves (listing_data 30 → 31 Dec), explained from Smoobu
- **Windows** start on each listing's last refresh date: **30 Dec** for P12 and its Vrbo copy (07:21–07:26Z) and for the 08:32–08:55Z wave (P06, P20, P04, SEG, EW13, EW19, P13 ×3, P05); **31 Dec** for P11 and its Vrbo copy (06:01Z / 06:25Z) and P14 (06:52:32Z).
- **Counting:** PriceLabs counts blocked nights as occupied. Every value below is reproduced exactly from the Smoobu rates.
- **Timing:** PriceLabs dates the cancellation 08:36:53Z, inside the 08:32–08:55Z wave (P13 3064856 refreshed 08:36:53Z), but P12 itself was not refreshed in that wave. Whether the wave was saves or the automatic job: NOT CHECKED here (PriceLabs auditor; get_user_logs not called).

| Listing | Move | Cause | Evidence (Smoobu, booked + blocked) |
|---|---|---|---|
| **P12** 2699998 | next_7 100%, next_30 53% (unchanged); next_60 65% → **63%** | **roll only; the cancellation is not seen** (refreshed 07:26:54Z, before it) | 30 Dec window with the cancelled stay counted: 7/7, 16/30, 38/60. Without it: 7/7, 7/30, 7/60 |
| **P12 Vrbo copy** | next_30 27% → **53%**, next_60 13% → **63%** | **29 Dec sale now seen** (refreshed 07:21:58Z) + roll; cancellation not seen | same as above: 16/30, 38/60 |
| P11 3064196 | next_7 57% → **43%**, next_30 23% → 20%, next_60 22% → 20% | **window roll** (30 Dec booked left; 6 Jan / 29 Jan / 28 Feb open entered) | 31 Dec window: 3/7, 6/30, 12/60 |
| P11 Vrbo copy | next_7 71% → 43%, next_30 17% → 20%, next_60 18% → 20% | roll, and now sees the 15–18 Jan sale | 3/7, 6/30, 12/60 (`last_refreshed_at` now set, 31 Dec 06:25:06Z) |
| P13 (both + Vrbo) | next_7 71% → **57%**, next_30 17% → 13%, next_60 8% → 7% | **window roll** | 30 Dec window: 4/7, 4/30, 4/60 |
| P05 | next_7 86% → **71%**, next_30 50% → 47%, next_60 40% → 38% | **window roll** | 5/7, 14/30, 23/60 |
| P06 | next_7 86% → **71%**, next_30 47% → 43%; next_60 68% | **window roll** | 5/7, 13/30, 41/60 (block from 31 Jan counted) |
| P20 | next_7 71% → **57%**, next_30 60% → **57%**; next_60 50% | **window roll** | 4/7, 17/30, 30/60 |
| P04 | next_7 86% → **71%**, next_30 47% → 43%, next_60 23% → 22% | **window roll** | 5/7, 13/30, 13/60 |
| SEG | next_7 57% → **43%**, next_30 13% → 10%, next_60 7% → 5% | **window roll; no sale, no cancellation** | 3/7, 3/30, 3/60 |
| EW13 | next_60 68% → 67%; next_7 / next_30 100% | **window roll** (3 Jan block counted) | 7/7, 30/30, 40/60 |
| EW19 | next_60 88% → 87%; next_7 86%, next_30 97% | **window roll** (30 Dec still open in this window) | 6/7, 29/30, 52/60 |
| P14 | none (0% / 0% / 0%) | refreshed 31 Dec 06:52:32Z; nothing booked | 0/7, 0/30, 0/60 |

- **Recommended base** (listing_data): SEG 450 → 433; P11 Vrbo copy 277 → 284 and P12 Vrbo copy 291 → 299 (now match their parents). Others unchanged. Market next 30 fell 0–2 points.

### Forward occupancy (Smoobu 31 Dec 06:57Z; blocked nights excluded)
Next 30 = 31 Dec–29 Jan; next 60 = 31 Dec–28 Feb. Room revenue from reservations.csv. Handback-aware follows policy `handbacks` (P12 last night 13 Dec).

| View | Next 30 | 30 Dec | Next 60 | 30 Dec |
|---|---|---|---|---|
| **Handback-aware** | **63/210 = 30.0%, £12,891.82; ADR £204.63, RevPAR £61.39** | 68/210 = 32.4%, £14,385.24 | **90/391 = 23.0%, £18,226.27; ADR £202.51, RevPAR £46.61** | 96/392 = 24.5%, £20,049.79 |
| Continuing (P12 after 13 Dec counted) | **69/240 = 28.7%, £14,127.20; ADR £204.74, RevPAR £58.86** | 84/240 = 35.0%, £16,712.33 | **96/451 = 21.3%, £19,461.65; ADR £202.73, RevPAR £43.15** | 134/452 = 29.6%, £24,542.20 |

**Reconciliation: window roll, plus the P12 cancellation in the continuing view.**
- **30 Dec left:** 6 booked, £1,823.53 (P04 £134.59, P05 £637.74, P06 £260.62, P11 £280.61, P13 £252.29, P20 £257.68) plus P14 open. Continuing view: P12 booked £205.90 also left.
- **29 Jan entered (next 30):** P05 booked £330.10; P04, P06, P11, P13, P14, P20 open (P12 open too, continuing).
- **28 Feb entered (next 60):** P04, P05, P11, P13, P14, P20 open (P12 too, continuing); P06 blocked.
- **Cancellation (continuing only):** −9 n / −£885.81 in yesterday's next-30 (20–28 Jan), −31 n / −£3,051.13 in next 60; 29 Jan, which would have been a booked £98.42 night, entered open.
- **Next 30, handback-aware:** 68 − 6 + 1 = **63**; 210 − 7 + 7 = **210**; £14,385.24 − £1,823.53 + £330.10 = £12,891.81 (computed £12,891.82, 1p).
- **Next 60, handback-aware:** 96 − 6 = **90**; 392 − 7 + 6 = **391**; £20,049.79 − £1,823.53 = £18,226.26 (computed £18,226.27, 1p).
- **Next 30, continuing:** 84 − 7 + 1 − 9 = **69**; 240 − 8 + 8 = **240**; £16,712.33 − £2,029.43 + £330.10 − £885.81 = £14,127.19 (computed £14,127.20, 1p).
- **Next 60, continuing:** 134 − 7 − 31 = **96**; 452 − 8 + 7 = **451**; £24,542.20 − £2,029.43 − £3,051.13 = £19,461.64 (computed £19,461.65, 1p).

| Ref | Next 30: booked / occ / revenue / ADR / RevPAR | Next 60: booked / occ / revenue | Δ next 30 vs 30 Dec |
|---|---|---|---|
| P04 | 12/30 = 40.0% / £1,269.05 / £105.75 / £42.30 | 12/60 = 20.0% / £1,269.05 | −1 / −£134.59 (roll) |
| P05 | 14/30 = 46.7% / £4,798.80 / £342.77 / £159.96 | 22/60 = 36.7% / £7,276.22 | 0 n / −£307.64 (roll: −£637.74, +£330.10) |
| P06 | 12/30 = 40.0% / £2,073.38 / £172.78 / £69.11 | 12/31 = 38.7% (blocked from 31 Jan) / £2,073.38 | −1 / −£260.62 (roll) |
| P11 | 6/30 = 20.0% / £1,212.14 / £202.02 / £40.40 | 12/60 = 20.0% / £2,046.61 | −1 / −£280.61 (roll) |
| P12 | no inventory (continuing **6/30 = 20.0%** / £1,235.38 / £205.90 / £41.18) | 0 (continuing **6/60 = 10.0%** / £1,235.38) | continuing **−9 / −£885.81 (cancellation)**; −1 / −£205.90 (roll) |
| P13 | 3/30 = **10.0%** / £756.86 / £252.29 / £25.23 | 3/60 = 5.0% / £756.86 | −1 / −£252.29 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| P20 | 16/30 = 53.3% / £2,781.59 / £173.85 / £92.72 | 29/60 = 48.3% / £4,804.15 | −1 / −£257.68 (roll) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total** | **63/210 = 30.0% / £12,891.82** | **90/391 = 23.0% / £18,226.27** | −5 n / −£1,493.42 |

- kpi_pack `forward_occ_30` (own window and denominator): P04 0.379, P05 0.448, P06 0.379, P11 0.172, P13 0.069, P20 0.517; P12 null.
- PriceLabs `occupancy_next_30` (listing_data 31 Dec): P04 43%, P05 47%, P06 43%, P11 20%, P12 53% (stale, see above), P13 13%, P20 57%, SEG 10%, EW13 100%, EW19 97%.
- PriceLabs `market_occupancy_next_30` (listing_data 31 Dec): P01 23%, P02 30%, P03 37%, P04 17%, P05 33%, P06 34%, P07 21%, P08 36%, P09 23%, P10 20%, P11 31%, P12 31%, P13 26%, P14 24%, P20 25%, SEG 28%, EW13 34%, EW19 34%.

### Pickup, net of cancellations
- **Since 30 Dec 06:57Z, mapped: 0 bookings; 1 cancellation, P12 −31 n / −£3,051.13 (continuing view only).** Handback-aware: 0 / 0 n / £0, because all 31 nights fall after policy's 13 Dec last night. Unmapped: 0 bookings, 0 cancellations.
- **7 days, made 25–31 Dec, mapped (kpi_pack `pickup_7d`, confirmed only): 6 bookings / 33 n / £6,619.70.** Yesterday 9 / 76 / £13,776.82.
  - Changes: P12 20 Jan–20 Feb cancelled (−1 / −31 n / −£3,051.13); made 24 Dec, left the window: P04 15–18 Jan (3 n, £286.87) and P05 29 Apr–8 May (9 n, £3,819.12). 9 − 1 − 2 = 6; 76 − 31 − 3 − 9 = 33; £13,776.82 − £3,051.13 − £286.87 − £3,819.12 = **£6,619.70**.
  - Gross made in the window incl. the cancelled stay: 7 / 64 n / £9,670.83; net of the cancellation 6 / 33 n / £6,619.70.
  - Per unit: P04 1 / 5 / £443.81; P05 1 / 6 / £2,858.79; P06 1 / 8 / £1,030.88; P11 1 / 3 / £370.32; P20 2 / 11 / £1,915.90; P12, P13, P14 0.
  - **Handback-aware 7 days: 6 / 33 n / £6,619.70** (yesterday 8 / 45 / £10,725.69; the two 24 Dec bookings left).
- **Unmapped, 7 days:** SEG 1 / 4 / £1,605.74 gross (29 Dec–2 Jan, made 26 Dec); net of the 3–24 Jan cancellation (26 Dec, £3,828.68) −17 n / −£2,222.94 (unchanged). EW13 and EW19: 0.

### Pace vs STLY
Source: kpi_pack. 30-day window 31 Dec–29 Jan; 90-day window from 31 Dec. STLY = the same dates last year, as booked by 31 Dec 2025.
- **No STLY, so pace is UNKNOWN:** P01, P04, P05, P06, P14, P20 and the three unmapped units. On the books (kpi_pack, P04 from Smoobu):
  - P04: 30 d = 90 d = 12 n / £1,269.05 (pack pace null, no OTB figure).
  - P05: 30 d 14 n / £4,798.80; 90 d 31 n / £11,533.87 (was 32 / £12,171.61; 30 Dec left).
  - P06: 30 d = 90 d 12 n / £2,073.38.
  - P20: 30 d 16 n / £2,781.59; 90 d 29 n / £4,804.15.
- **P11:** `pace_30` 6 n / £1,212.13 vs 23 n / £3,003.44 = **−17 n / −£1,791.31 / −59.6%** (was −53.8%); `pace_90` 12 / £2,046.61 vs 30 / £4,190.12 = **−18 n / −£2,143.51 / −51.2%** (was −47.3%). Roll only.
- **P12 (continuing; kpi_pack basis):** `pace_30` 6 / £1,235.38 vs 18 / £2,498.49 = **−12 n / −£1,263.11 / −50.6%** (was −1 n / −1.6%); `pace_90` 6 / £1,235.38 vs 33 / £4,596.92 = **−27 n / −£3,361.54 / −73.1%** (was +5 n / −2.3%). The cancellation takes P12 back below its 29 Dec position (−36.6% / −66.8%). Handback-aware: no inventory, not assessed.
- **P13:** `pace_30` = `pace_90` = 3 n / £756.86 vs 9 n / £1,263.38 = **−6 n / −£506.52 / −40.1%** (was −31.2%). Roll only; STLY incomplete (Smoobu history starts Dec 2025).
- P02: blocked on purpose, not assessed (STLY 30 d 8 n / £893.63; 90 d 46 n / £4,986.32).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): running effect, recomputed on the 31 Dec files
Method unchanged: stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33; room `total_gbp` from the 31 Dec reservations.csv joined to the 31 Dec Smoobu pull (0 unmatched); cumulative; handback-aware counts only nights up to each unit's policy handback date.

**Results:**
- **Raised group, continuing: +114 n / +£28,705.56** (30 Dec +145 / +£31,756.69; **−31 n / −£3,051.13**, the P12 cancellation reverses yesterday's P12 gain).
- **Raised group, handback-aware: +104 n / +£26,663.46, unchanged** (the cancelled nights were never in this view).
- **Like-for-like, excluding P06 stays on reopened nights (42 n / £8,986.55):** handback-aware **+62 n / +£17,676.91** (unchanged); continuing **+72 n / +£19,719.01** (was +103 / +£22,770.14).

| Unit | Net since 18 Oct (31 Dec) | Change vs 30 Dec |
|---|---|---|
| P01 | 0 / £0 | none (handed back after 20 Dec) |
| P05 | +42 / +£15,258.86 | none |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | +6 / −£322.76 | none |
| P12 | continuing **+21 / +£3,681.84**; handback-aware +11 / +£1,639.74 | continuing **−31 / −£3,051.13** (cancellation); handback-aware none |

**Comparison groups (all unchanged):** P04 +68 / +£8,169.09; P13 +31 / +£4,992.51; unraised (P02, P08, P10, P14, P20) +81 / +£14,615.47 (P20 +72 / +£13,413.87; P08 +9 / +£1,201.60).

**Same-length window before (context only).** Gross bookings by `booked_on` and current status, 74 days each:

| Group | 19 Oct–31 Dec: made | still confirmed | 6 Aug–18 Oct: made | still confirmed |
|---|---|---|---|---|
| Raised group | 49 / 253 n / £53,345.50 | **34 / 163 n / £37,736.80** | 98 / 564 n / £119,911.31 | 75 / 421 n / £92,536.82 |
| P04 | 25 / 103 n / £13,378.38 | 17 / 68 n / £8,169.09 | none (not yet in Smoobu) | — |
| P13 | 9 / 48 n / £7,953.31 | 5 / 31 n / £4,992.51 | 14 / 69 n / £10,492.45 | 13 / 60 n / £9,024.19 |
| Unraised | 19 / 93 n / £16,887.23 | 15 / 81 n / £14,615.47 | 27 / 197 n / £25,188.82 | 24 / 173 n / £22,643.83 |

- "After, still confirmed": raised −1 / −31 n / −£3,051.13 (the P12 cancellation); "made" is unchanged because the stay was made in the window. "Before" column: 6 Aug entered, no booking made that day; unchanged.
- Not handback-aware; the two windows sell different stay seasons, so this does not isolate the effect of the rise.

### Per-property table
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (1–30 Dec).
- Fwd occ30: Smoobu 31 Dec 06:57Z, 31 Dec–29 Jan, non-blocked nights, handback-aware; PriceLabs market next 30 in brackets.
- Pace30: kpi_pack `pace_30`. Pickup: made 25–31 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 0.0% | UNKNOWN: 0 n | £0.00 | no inventory (23%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (30%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (37%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £120.96† | £84.67† | **40.0% 12/30** (17%) | UNKNOWN: no STLY | +5 n / +£443.81 | **Soft** |
| P05 | St John's Wood | 73.3% | £535.70 | £392.85 | **46.7% 14/30** (33%) | UNKNOWN: no STLY | +6 n / +£2,858.79 | **Soft** |
| P06 | Marylebone | 63.3% | £247.61 | £156.82 | **40.0% 12/30** (34%) | UNKNOWN: no STLY | +8 n / +£1,030.88 | **Soft** |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (21%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (36%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (23%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (20%) | — | 0 | Not classified: handed back |
| P11 | Camden | 60.0% | £213.56 | £128.13 | **20.0% 6/30** (31%) | **−17 n / −£1,791.31 / −59.6%** (STLY incomplete) | +3 n / +£370.32 | **Soft** |
| P12 | Mile End | 46.7% | £206.89 | £96.55 | no inventory; continuing **20.0% 6/30** (31%) | continuing **−12 n / −£1,263.11 / −50.6%** | 0 (made and cancelled in window) | Not classified: handed back / **Soft** if continuing (fwd < 60% and pace < −10%) |
| P13 | Shepherd's Bush (one flat) | 80.0% | £166.15 | £132.92 | **10.0% 3/30** (26%) | **−6 n / −£506.52 / −40.1%** (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (24%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 80.0% | £211.50 | £169.20 | **53.3% 16/30** (25%) | UNKNOWN: no STLY | +11 n / +£1,915.90 | **Soft** |
| SEG | Scott Ellis Gardens (unmapped) | 76.9% 10/13 non-blocked‡ | £346.54‡ | £266.57‡ | **6.7% 2/30** (28%) | UNKNOWN | −17 n / −£2,222.94 | **Soft** |
| EW13 | Eagle Wharf 13 (unmapped) | 52.2% 12/23‡ | £152.23‡ | £79.43‡ | **100% 29/29** (34%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |
| EW19 | Eagle Wharf 19 (unmapped) | 60.9% 14/23‡ | £158.79‡ | £96.65‡ | **100% 30/30** (34%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (1–30 Dec) computed here from the live Smoobu GET (basePrice), pre-launch blocks excluded (SEG 17, EW13 7, EW19 7 blocked nights). Not in kpi_pack.

**Classes (mapped, handback-aware):** Compressed 0; On track 0; **Soft 7** (P04, P05, P06, P11, P13, P14, P20); **Unclassifiable 5** (P15–P19); Not classified 8 (P01, P02, P03, P07, P08, P09, P10, P12). **No class changed since 30 Dec.** P12, if continuing, stays Soft but is now Soft on both tests (fwd 20.0%, pace −50.6%); yesterday its pace was inside ±10%. EW19 rose to 30/30 (the lapsed 30 Dec night left the window).

**Booking profile** (kpi_pack, confirmed bookings in reservations.csv; bookings / median lead / median LOS / channel revenue share):
- **Changed: P12 69 (was 71) / 26 d / 4 / Booking.com 88.6%, Airbnb 11.4%** (was 89.5 / 10.5). −1 for the cancellation and −1 for the 26–30 Dec 2025 row leaving the export.
- Unchanged: P04 13 / 13 d / 3 / Airbnb 77.6%, Booking.com 22.4%; P05 66 / 50 d / 4 / Airbnb 100%; P06 40 / 13 d / 4 / Airbnb 72.0%, Booking.com 28.0%; P11 73 / 28 d / 4 / Booking.com 56.5%, Airbnb 41.6%, Agoda 1.9%; P13 84 / 22 d / 3 / Booking.com 49.7%, Airbnb 49.4%, Agoda 0.9%; P20 15 / 22 d / 6 / Airbnb 93.4%, Booking.com 6.6%; P02 64 / 38 d / 4; P01 20 / 15 d / 5; P08 22 / 15 d / 6; P09 25 / 18 d / 5; P10 22 / 12 d / 5; P07 5 / 3 d / 4; P14 1 / 57 d / 10.

### Orphan gaps and unsellable arrivals (Smoobu `/api/rates` 31 Dec 06:57Z; P13 read as one calendar)
**No orphan run between two bookings in the next 60 days on any mapped or unmapped unit.** kpi_pack `gaps` is empty for every mapped unit. P04 18–20 Jan (3 n, min 2) and P20 16 Jan (1 n, min 1) can still be sold.

**Last nights unsellable as an arrival, next 30 (31 Dec–29 Jan)** (night, min, nights to the next check-in, list price):

| Unit | Night | Min | Nights to next check-in | List price | Since 30 Dec |
|---|---|---|---|---|---|
| P20 | 7 Jan | 2 | 1 | £205 | unchanged |
| P05 | 11 Jan | 2 | 1 | £312 | unchanged |
| P06 | 12 Jan | 2 | 1 | £198 | unchanged |
| P04 | 13 Jan | 3 | 2 | £112 | unchanged |
| P04 | 14 Jan | 3 | 1 | £115 | unchanged (was £145) |
| P11 | 14 Jan | 2 | 1 | £143 | unchanged |
| P04 | 20 Jan | 2 | 1 | £162 | unchanged |
| P05 | 27 Jan | 3 | 2 | £338 | unchanged |
| P05 | 28 Jan | 3 | 1 | £348 | unchanged |
| **P06** | **29 Jan** | 3 | 2 | £245 | entered the window |
| ~~P12, continuing~~ | ~~19 Jan~~ | | | | **gone: the 20 Jan arrival was cancelled** |

- **Next 31–60 days:** P06 30 Jan (min 3, 1 n to the 31 Jan block, £229); P11 30 Jan (min 3, 2, £194) and 31 Jan (min 3, 1, £176); P20 30 Jan (min 2, 1, £250) and 21 Feb (min 2, 1, £258); P05 5 Feb (min 2, 1, £411).
- **Single bookable nights (min 1):** P20 16 Jan (£267, was £300).

### Gaps to fill: open nights, next 30 (31 Dec–29 Jan; Smoobu list prices, not lost revenue)
**147 nights handback-aware; 171 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | 31 Dec–29 Jan, £536 every night, £16,080, min 3–4 (special setup: numbers only) |
| P13 | 27 | 3–29 Jan (£3,835 on 3064856 / £4,085 on 3090701, min 3) |
| P11 | 24 | 3–14 Jan (12 n, £1,718, min 2–3); 18–29 Jan (12 n, £1,985, min 3) |
| P04 | 18 | 4–14 Jan (11 n, £1,181, min 3); 18–20 Jan (3 n, £478, min 2); 26–29 Jan (4 n, £577, min 3) |
| P06 | 18 | 4–12 Jan (9 n, £1,801, min 2–3); 21–29 Jan (9 n, £2,028, min 3; run continues to 30 Jan) |
| P05 | 16 | 4–11 Jan (8 n, £2,441, min 2–3); 21–28 Jan (8 n, £2,730, min 3) |
| P20 | 14 | 3–7 Jan (5 n, £1,004, min 2–3); 16 Jan (£267, min 1); 22–29 Jan (8 n, £1,654, min 2–3) |
| P12, continuing only | 24 | 6–29 Jan (£4,945, min 2–3); was 14 n (6–19 Jan) before the cancellation |

- **Check:** 30 + 27 + 24 + 18 + 18 + 16 + 14 = **147 = 210 − 63**; 147 + 24 = **171 = 240 − 69**.
- **Unmapped:** Scott Ellis 2–29 Jan, 28 n, £6,770, min 3; EW13 none; EW19 none.
- **Open tonight (NYE):** P14 only (£536, min 3).

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET). No record changed since 30 Dec.

| Unit | Next 30 (31 Dec–29 Jan) | 30 Dec | Next 60 (31 Dec–28 Feb) | Cause |
|---|---|---|---|---|
| **Scott Ellis** | **2/30 = 6.7%, £802.87** (ADR £401.44, RevPAR £26.76) | 3/30, £1,204.31 | 2/60 = 3.3%, £802.87 | roll: 30 Dec booked left (−£401.44), 29 Jan open entered. No sale, no cancellation |
| EW13 | **29/29 = 100%, £3,688.65** (ADR £127.19, RevPAR £127.19) | 29/29, £3,744.01 | 38/59 = 64.4%, £4,781.86 | roll: 30 Dec booked left (−£176.83), 29 Jan booked entered (+£121.47); 3 Jan blocked |
| EW19 | **30/30 = 100%, £3,868.15** (ADR £128.94, RevPAR £128.94) | 29/30, £3,739.22 | 52/60 = 86.7%, £6,704.80 | roll: 30 Dec (open, lapsed) left, 29 Jan booked entered (+£128.94). The 31 Dec–21 Feb stay arrives today |

### Status of yesterday's top 5 (occupancy data only; Smoobu GET)
1. **Barking (1455 / 1657):** in Smoobu the P04 stays 27 Dec–4 Jan, 15–18 Jan and 21–26 Jan are intact and unchanged; no P04 block was added. Whether 1657 is back (day 4) and whether 1455 is on sale over 2–3, 15–17 or 21–26 Jan: NOT CHECKED here (channel / comp-east).
2. **Reyhan's 29 Dec saves (a-reyhan-3012):** DSO state NOT CHECKED here. Open-night Smoobu list prices fell again (P06 −£178, P20 −£201, P13 −£134 / −£177, P04 −£168, SEG −£286, EW13 −£298; P12 +£416 on 84 nights open in both pulls). P06 PriceLabs min still 185 (listing_data).
3. **P12 / P06:** no decision is visible in the data. P12's 20 Jan–20 Feb stay cancelled (30 Dec 08:36:53Z PriceLabs / 09:36:53 Smoobu) and its calendar reopened from 6 Jan. P06's reopened January stands, unsold (19 n, £4,058).
4. **Comp-rejected cuts:** NOT CHECKED here (comp and PriceLabs agents).
5. **OBA / breakdowns / Smoobu Airbnb rules / P13 Monthly / copy-to-children:** NOT CHECKED here.

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, Scott Ellis, EW13 or EW19 (pace UNKNOWN); incomplete for P11, P12 and P13 (Smoobu history starts Dec 2025).
- kpi_pack gives P04 `pace_30` / `pace_90` null with no OTB figure; P04 on-the-books is computed here from Smoobu. P04 `last365` is null.
- P12 cancellation: who cancelled, any cancellation fee, and any payout: NOT CHECKED (Smoobu shows no fee element; Booking.com extranet not read). Which clock is right (Smoobu 09:36:53 vs PriceLabs 08:36:53Z): NOT CHECKED.
- PriceLabs P12 listing_data (refreshed 30 Dec 07:26:54Z) still counts the cancelled nights; when it will refresh: NOT CHECKED.
- Source of the 30 Dec 08:32–08:55Z PriceLabs wave (saves or automatic job): NOT CHECKED here; get_user_logs not called.
- P04 1455 / 1657 status: NOT CHECKED here.
- SEG 3–24 Jan cancellation fee or payout: NOT CHECKED.
- kpi_pack: P03 not in Smoobu; P15–P19 not mapped; market, comps and channel_checks are `empty`; `pickup_7d` covers confirmed bookings only; `forward_occ_30` uses its own window and denominator.
- Unmapped units are not in the pack; their figures are computed here from the live GET.
- The stored state of 30 Dec comes from a Smoobu rates GET read after the fact.
- Smoobu pagination fault (day 35): the full pull missed 3 ids; the month pulls recovered them, all outside every window.
- Revenue scope: room only. Booking.com room revenue includes VAT (PriceLabs `rental_revenue` = room ÷ 1.2: £2,542.61 on the cancelled P12 stay). Open and lapsed values are list prices, not lost revenue.
