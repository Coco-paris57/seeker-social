## Occupancy & performance

**Portfolio, last 30 nights (30 Nov–29 Dec 2026), 14 units with Smoobu history:** 139 n, £33,371.11, occupancy 33.1%, ADR £240.08, RevPAR £79.46 (`reports/2026-12-30/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). On 29 Dec it was 140 n / £33,095.22 / 33.3% / £78.80.
- **Window roll only.** 29 Nov left: 7 n, £1,115.80 (P01 £152.13, P04 £150.99, P06 £171.01, P11 £179.58, P12 £217.80, P13 £70.02, P20 £174.27). 29 Dec entered: 6 n, £1,391.69 (P04 £134.59, P06 £260.62, P11 £280.61, P12 £205.90, P13 £252.29, P20 £257.68; P05 was blocked, P14 open). 140 − 7 + 6 = **139**; £33,095.22 − £1,115.80 + £1,391.69 = **£33,371.11**.
- **Lapsed unsold on 29 Dec** (Smoobu stored state, read after the fact at 30 Dec 06:57Z): P14 £536 (min 3). Every other unit was booked or blocked.

**Last 365 nights (30 Dec 2025–29 Dec 2026):** 2,331 n, £442,562.11, occupancy 49.1%, ADR £189.86, RevPAR £93.27 (kpi_pack `portfolio_last365`; P04 is null in the pack).
- 29 Dec 2025 left: 3 n / £800.58 (P11 £229.60, P12 £366.98, P13 £204.00). 29 Dec 2026 entered, excl. P04: 5 n / £1,257.10. 2,329 − 3 + 5 = **2,331**; £442,105.60 − £800.58 + £1,257.10 = £442,562.12 (pack £442,562.11, 1p).
- Per unit (kpi_pack `last365`, nights / occupancy / ADR):
  - Changed: P06 **166** / 45.5% / £234.23; P11 303 / 83.0% / **£176.97**; P12 278 / 76.2% / **£193.40**; P13 313 / 85.8% / **£156.97**; P20 **57** / 15.6% / £188.50.
  - Unchanged: P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P05 252 / 69.0% / £394.46 (29 Dec was blocked); P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P14 10 / 2.7% / £409.84.
- UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2026-12-30/` (reservations.csv 726 rows, prices.csv, pl_kpis.csv, listings.csv, raw/listing_data.json), diffed against `data/snapshots/2026-12-29/`.
- Live Smoobu GETs (read-only) at **30 Dec 06:57:46Z**:
  - `/api/reservations` 2025-10-01..2027-05-30: full pull 939 rows / 936 ids; month pulls 938 ids. The union is **939 ids, against 936 on 29 Dec: 3 new, 0 gone.**
  - Pagination fault, day 34: the full pull again missed 3 old ids. The month pulls recovered them, and all three fall outside every window.
  - `/api/rates` 29 Dec 2026–30 Apr 2027 (18 apartments).
  - Per-unit reservations with price elements for Scott Ellis, EW13 and EW19.
  - Guest, reference and party-size fields were dropped.
- PriceLabs, one call: `get_pms_reservations` (Smoobu, booked 29–30 Dec).
- Scratch: `/tmp/claude-0/s/091863761857/scratchpad/occupancy30/`.

### What changed since 29 Dec 06:57Z (whole Smoobu account)
**Three new bookings, all on Booking.com and all made 29 Dec. No booking was changed, none was cancelled, and no block was added.** The dispatcher's reading holds.

| Unit | Stay | Nights | Room (Smoobu basePrice) | Commission | Made (PriceLabs `booked_date`, UTC) | Lead |
|---|---|---|---|---|---|---|
| P04 | 21–26 Jan | 5 | £443.81 | £85.92 | 29 Dec 13:46 | 23 d |
| P12 | 20 Jan–20 Feb | 31 | £3,051.13 | £480.17 | 29 Dec 17:29 | 22 d |
| P11 | 15–18 Jan | 3 | £370.32 | £77.90 | 29 Dec 17:44 | 17 d |
| **Total** | | **39** | **£3,865.26** | £643.99 | | |

- **reservations.csv, 723 → 726 rows:** these three rows were added and no row was removed or altered (row-set diff).
- **Live GET:** the same three ids are new. No existing record changed in dates, type, price, blocked flag or `modifiedAt`. The newest `created-at` is 29 Dec 17:44.
- **PriceLabs feed** (`get_pms_reservations`, booked 29–30 Dec): the same three stays and nothing else. PriceLabs `rental_revenue` is the Smoobu room total ÷ 1.2 on all three: £369.84, £2,542.61 and £308.60, which is ex-VAT. Nothing was booked on 30 Dec up to the pull.
- **Scott Ellis, EW13 and EW19** (per-unit GET with price elements): all 27 records are identical to 29 Dec. That is SEG 5 non-block (3 live, 2 cancelled), EW13 4 and EW19 3.
- **Availability (Smoobu rates, 29 → 30 Dec, nights from 30 Dec):** the only nights that closed are the three new stays: P04 21–25 Jan (5), P11 15–17 Jan (3) and P12 20 Jan–19 Feb (31). No night opened.
- **Min-stay changes on open nights** (all match a PriceLabs push):
  - P04: 18–20 Jan 3 → 2 (the new 3-night gap before 21 Jan); 1–17 Mar 7 → 4.
  - P06: 11–12 Jan 3 → 2.
  - P13, both listings: 3–7 and 10–14 Jan **2 → 3**; 5–7, 12–14, 19–21 and 26 Feb 4 → 3.
  - P20: 3–5 Jan **2 → 3**; 20–21 Feb 3 → 2; 29 Mar 4 → 3.
  - P12 27 Feb, P14 27 Feb and 28 Apr, P05 28 Mar and 27 Apr, SEG and EW13 29 Mar / 28 Apr: one night shorter, at the far edge of the calendar.
- **Smoobu list prices on nights open in both pulls** (30 Dec–30 Apr; not a recommendation):
  - Down: P05 −£1,050 (4–11 and 21–26 Jan, £15–£48 a night); SEG −£761 (2–8 Jan £1,915 → £1,849; 27 Feb £379 → £300); P13 3064856 −£553 / 3090701 −£489; EW19 −£515; P12 −£397; P04 −£268; EW13 −£190; P06 −£162; P14 −£102.
  - Up: P11 +£69; P20 +£74.
  - P04 rose next to the new stay: 14 Jan £123 → £145, 18–20 Jan £121–£125 → £160–£164, 26–28 Jan £123–£124 → £145–£146.

### Sold? EW19 30 Dec, SEG, P06, P14 (Smoobu GET only, 30 Dec 06:57:46Z)
| Unit | Result |
|---|---|
| **EW19 30 Dec (tonight)** | **Not sold at 06:57Z.** Open at £339, min 1 (it was £338 on 29 Dec), between the 22–30 Dec stay and the 31 Dec–21 Feb arrival. It can still sell today |
| **SEG** | **Nothing sold.** The 29 Dec–2 Jan Booking.com stay is in residence (not cancelled). 2–28 Jan is all open: 27 n, £6,490, min 3 |
| **P06** | **Nothing sold.** The 27 Dec–4 Jan stay is in residence. The 19 reopened open nights (4–12 and 21–30 Jan) now list at **£4,236 (was £4,398)** |
| **P14** | **Nothing sold.** 29 Dec lapsed unsold, and 30 Dec is open at £536, min 3. All 60 open nights in the next 60 days are at £536 (special setup: numbers only) |

- P06's PriceLabs min went 200 → 185 (listing_data). After that, five open nights list below the old £200 floor: 6 Jan £197, 7 Jan £196, 10 Jan £187, 11 Jan £194 and 12 Jan £196. Who saved the change and when: NOT CHECKED here.
- No sale on P11 or P04 beyond the bookings above. EW13 has no open night in the next 30 (3 Jan is still blocked).

### PriceLabs next_7 / next_30 / next_60 moves (listing_data 29 → 30 Dec), explained from Smoobu
- **Windows.** Each window starts on the listing's last refresh date. That is **29 Dec** for the 22:04–22:11Z wave (P12, P13 ×3, P05, P06, P20, P04, SEG, EW13, EW19) and for P14 (07:00:51Z). It is **30 Dec** for P11 (06:37:41Z).
- **Counting.** PriceLabs counts blocked nights as occupied, and every value below is reproduced exactly from the Smoobu rates.
- **Evening wave timing.** The wave came 4.5 to 8.5 hours after the three bookings. It refreshed seven listings that took no booking and missed P11, which sold at 17:44Z. So it does not look like a per-booking trigger. Whether it was a save or the automatic job is for the PriceLabs auditor (get_user_logs NOT CHECKED here).

| Listing | Move | Cause | Evidence |
|---|---|---|---|
| **P12** 2699998 | next_30 30% → **53%**, next_60 15% → **65%**; next_7 100% | **sale** (20 Jan–20 Feb) + roll | 29 Dec–27 Jan: 29 Dec–5 Jan + 20–27 Jan = 16/30; 29 Dec–26 Feb: 8 + 31 = 39/60 |
| P12 Vrbo copy | next_30 30% → 27%, next_60 15% → 13% | **roll; the sale is not seen** | Refreshed 29 Dec 08:25:53Z, before the 17:29Z sale: 8/30, 8/60 |
| **P04** 3562176 | next_30 30% → **47%**, next_60 15% → **23%**; next_7 86% | **sale** (21–26 Jan); same window as the 06:24Z refresh | 9 + 5 = 14/30 and 14/60; next_7 6/7 (4 Jan open) |
| **P11** 3064196 | next_7 71% → **57%**; next_30 17% → **23%**; next_60 18% → 22% | **sale (15–18 Jan) + 1-day roll** | 30 Dec–5 Jan: 30 Dec–2 Jan booked, 3–5 Jan open = 4/7; next_30 5 − 1 + 3 = 7/30; next_60 11 − 1 + 3 = 13/60 |
| P11 Vrbo copy | next_7 86% → 71%, next_30 20% → 17%, next_60 20% → 18% | roll; the sale is not seen | 5/7, 5/30, 11/60 fit a 29 Dec window counted before the sale (with it, 8/30 = 27%). `last_refreshed_at` is null today |
| P13 (both + Vrbo) | next_7 86% → **71%**, next_30 20% → 17%, next_60 10% → 8% | **window roll** | 29 Dec–4 Jan: 29 Dec–2 Jan booked, 3–4 Jan open = 5/7; 5/30; 5/60 |
| P20 | next_7 86% → **71%**, next_30 63% → **60%**; next_60 50% | **window roll** | 5/7 (3–4 Jan open); 18/30; 30/60 |
| P05 | next_7 100% → **86%**, next_30 53% → 50%, next_60 42% → 40% | **window roll** | 29 Dec blocked + 30 Dec–3 Jan booked, 4 Jan open = 6/7; 15/30; 24/60 |
| P06 | next_7 100% → **86%**, next_30 50% → 47%; next_60 68% | **window roll** | 6/7 (4 Jan open); 14/30; 41/60 (incl. the block from 31 Jan) |
| SEG | next_7 71% → **57%**, next_30 17% → 13%, next_60 8% → 7% | **window roll; no sale, no cancellation** | 29 Dec–1 Jan booked = 4/7; 4/30; 4/60 |
| EW13 | next_7 86% → **100%**, next_30 97% → **100%**; next_60 68% | **window roll, with the 3 Jan block counted as occupied** | 29 Dec–2 Jan booked, 3 Jan blocked, 4 Jan booked = 7/7. 28 Dec (open, lapsed) left; 27 Jan booked entered = 30/30; 41/60 |
| EW19 | none (86% / 97% / 88%) | same window as the 06:23Z refresh | 6/7 (30 Dec open); 29/30; 53/60 |
| P14 | none (0% / 0% / 0%) | not refreshed since 29 Dec 07:00:51Z at snapshot time | 0/7. Whether it pushed again around 07:00Z today: NOT CHECKED here |

- **Recommended base** (listing_data): P12 290 → 299, P11 277 → 284, P05 546 → 580. Market next 30 fell 1–3 points on most listings.

### Forward occupancy (Smoobu 30 Dec 06:57Z; blocked nights excluded)
Next 30 = 30 Dec–28 Jan; next 60 = 30 Dec–27 Feb. Room revenue from reservations.csv. Handback-aware follows policy `handbacks` (P12 last night 13 Dec).

| View | Next 30 | 29 Dec | Next 60 | 29 Dec |
|---|---|---|---|---|
| **Handback-aware** | **68/210 = 32.4%, £14,385.24; ADR £211.55, RevPAR £68.50** | 65/209 = 31.1%, £14,756.90 | **96/392 = 24.5%, £20,049.79; ADR £208.85, RevPAR £51.15** | 92/392 = 23.5%, £20,246.92 |
| Continuing (P12 after 13 Dec counted) | **84/240 = 35.0%, £16,712.33; ADR £198.96, RevPAR £69.63** | 73/239 = 30.5%, £16,404.07 | **134/452 = 29.6%, £24,542.20; ADR £183.15, RevPAR £54.30** | 100/452 = 22.1%, £21,894.09 |

**Reconciliation: window roll plus the three sales.**
- **29 Dec left:** 5 booked, £1,185.79 (P04 £134.59, P06 £260.62, P11 £280.61, P13 £252.29, P20 £257.68), plus P14 open and P05 blocked. In the continuing view P12 booked £205.90 also left.
- **28 Jan entered:** 7 open (P04, P05, P06, P11, P13, P14, P20). In the continuing view P12 also entered, booked £98.42 (part of the new stay).
- **27 Feb entered (next 60):** P20 booked £174.53, plus 5 open (P04, P05, P11, P13, P14; P12 too in the continuing view). P06 is blocked.
- **New sales:** P04 5 n £443.81 and P11 3 n £370.32 in both windows. P12: 9 n £885.81 in the next 30 and 31 n £3,051.13 in the next 60, **continuing view only**.
- **Next 30, handback-aware:** 65 − 5 + 8 = **68**; 209 − 6 + 7 = **210**; £14,756.90 − £1,185.79 + £814.13 = **£14,385.24**.
- **Next 60, handback-aware:** 92 − 5 + 8 + 1 = **96**; 392 − 6 + 6 = **392**; £20,246.92 − £1,185.79 + £814.13 + £174.53 = **£20,049.79**.
- **Next 30, continuing:** 73 − 6 + 8 + 9 = **84**; 239 − 7 + 8 = **240**; £16,404.07 − £1,391.69 + £814.13 + £885.81 = £16,712.32 (computed £16,712.33, 1p).
- **Next 60, continuing:** 100 − 6 + 8 + 31 + 1 = **134**; 452 − 7 + 7 = **452**; £21,894.09 − £1,391.69 + £814.13 + £3,051.13 + £174.53 = £24,542.19 (computed £24,542.20, 1p).

**What P12's 31-night stay does to the two views (P12 is on day 27 of a-p12-handback-0412):**
- **Handback-aware:** nothing. All 31 nights fall after policy's 13 Dec last night, so they count in no handback-aware forward, pace or pickup figure.
- **Continuing:** P12 next 30 goes 8 → **16/30 = 53.3%**, £2,327.09, ADR £145.44, and next 60 goes 8 → **38/60 = 63.3%**, £4,492.41.
- **Pace (kpi_pack, which counts P12 as continuing):** `pace_30` −36.6% → **−1.6% (−1 n)**; `pace_90` −66.8% → **−2.3% (+5 n)**.
- The stay averages £98.42 a night room, against P12's last-30 ADR of £206.97. It runs through 20 Feb, inside the period that policy says is blocked to 21 Oct 2027.

| Ref | Next 30: booked / occ / revenue / ADR / RevPAR | Next 60: booked / occ / revenue | Δ next 30 vs 29 Dec |
|---|---|---|---|
| P04 | **13/30 = 43.3%** / £1,403.64 / £107.97 / £46.79 | 13/60 = 21.7% / £1,403.64 | **+5 / +£443.81 (sale)**; −1 / −£134.59 (roll) |
| P05 | 14/30 = 46.7% / £5,106.44 / £364.75 / £170.21 | 23/60 = 38.3% / £7,913.96 | 0 n; inventory 29 → 30 (29 Dec block left) |
| P06 | 13/30 = 43.3% / £2,334.01 / £179.54 / £77.80 | 13/32 = 40.6% (blocked from 31 Jan) / £2,334.01 | −1 / −£260.62 (roll) |
| P11 | **7/30 = 23.3%** / £1,492.74 / £213.25 / £49.76 | 13/60 = 21.7% / £2,327.21 | **+3 / +£370.32 (sale)**; −1 / −£280.61 (roll) |
| P12 | no inventory (continuing **16/30 = 53.3%** / £2,327.09 / £145.44 / £77.57) | 0 (continuing **38/60 = 63.3%** / £4,492.41) | continuing +9 / +£885.81 (sale); −1 / −£205.90 (roll) |
| P13 | 4/30 = **13.3%** / £1,009.14 / £252.28 / £33.64 | 4/60 = 6.7% / £1,009.14 | −1 / −£252.29 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| P20 | **17/30 = 56.7%** / £3,039.27 / £178.78 / £101.31 | 30/60 = 50.0% / £5,061.83 | −1 / −£257.68 (roll); next 60 0 n (−1 roll, +1 on 27 Feb) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total** | **68/210 = 32.4% / £14,385.24** | **96/392 = 24.5% / £20,049.79** | +3 n / −£371.66 |

- kpi_pack `forward_occ_30` (own window and denominator): P04 0.414, P05 0.448, P06 0.414, P11 0.207, P13 0.103, P20 0.552.
- PriceLabs `occupancy_next_30` (listing_data 30 Dec): P04 47%, P05 50%, P06 47%, P11 23%, P12 53%, P13 17%, P20 60%, SEG 13%, EW13 100%, EW19 97%.
- PriceLabs `market_occupancy_next_30` (kpi_pack / listing_data 30 Dec): P01 25%, P02 31%, P03 38%, P04 17%, P05 33%, P06 34%, P07 22%, P08 37%, P09 24%, P10 21%, P11 31%, P12 31%, P13 26%, P14 25%, P20 25%, SEG 29%, EW13 35%, EW19 35%.

### Pickup, net of cancellations
- **Since 29 Dec 06:57Z, mapped: 3 bookings / 39 n / £3,865.26 room, all Booking.com, no cancellation.** The handback-aware share is 2 / 8 n / £814.13 (P04, P11); P12's 31 n fall after its handback date. Unmapped: 0 bookings, 0 cancellations.
- **7 days, made 24–30 Dec, mapped (kpi_pack `pickup_7d`): 9 bookings / 76 n / £13,776.82.** That is up from 6 / 37 / £9,911.56, by the three new bookings. Nothing left the window, because nothing was made on 23 Dec.
  - P04 2 / 8 / £730.68 (15–18 Jan made 24 Dec; 21–26 Jan made 29 Dec).
  - P05 2 / 15 / £6,677.91.
  - P06 1 / 8 / £1,030.88.
  - **P11 1 / 3 / £370.32 (new).**
  - **P12 1 / 31 / £3,051.13 (new; continuing only).**
  - P20 2 / 11 / £1,915.90.
  - P13, P14: 0. No mapped cancellation in the window.
  - **Handback-aware 7 days: 8 / 45 n / £10,725.69.**
- **Unmapped, 7 days:** SEG 1 / 4 / £1,605.74 gross (29 Dec–2 Jan, made 26 Dec). Net of the 3–24 Jan cancellation (26 Dec, £3,828.68) it is −17 n / −£2,222.94. EW13 and EW19: 0.

### Pace vs STLY
Source: kpi_pack. The 30-day window is 30 Dec–28 Jan and the 90-day window starts 30 Dec. STLY = the same dates last year, as booked by 30 Dec 2025.
- **No STLY, so pace is UNKNOWN:** P01, P04, P05, P06, P14, P20 and the three unmapped units. On the books (kpi_pack):
  - P04: 30 d = 90 d = 13 n / £1,403.64. The pack has no OTB figure (pace null); this is from Smoobu.
  - P05: 30 d 14 n / £5,106.44; 90 d 32 n / £12,171.61.
  - P06: 30 d = 90 d 13 n / £2,334.01.
  - P20: 30 d 17 n / £3,039.27; 90 d 30 n / £5,061.83.
- **P11:**
  - `pace_30` 7 n / £1,492.74 vs 24 n / £3,233.04 = **−17 n / −£1,740.30 / −53.8%** (was −59.5%). That is the +3 n sale, minus our 29 Dec (£280.61), minus STLY 29 Dec 2025 (£229.60).
  - `pace_90` 13 / £2,327.21 vs 31 / £4,419.72 = **−18 n / −£2,092.51 / −47.3%** (was −51.9%).
- **P12 (continuing; kpi_pack basis):**
  - `pace_30` 16 / £2,327.09 vs 17 / £2,363.95 = **−1 n / −£36.86 / −1.6%** (was −36.6%). STLY 29 Dec 2025 (£366.98) left and STLY 29 Jan 2026 entered (£134.54).
  - `pace_90` 38 / £4,492.41 vs 33 / £4,596.92 = **+5 n / −£104.51 / −2.3%** (was −66.8%).
  - Handback-aware: P12 has no inventory, so pace is not assessed.
- **P13:** `pace_30` = `pace_90` = 4 n / £1,009.14 vs 10 n / £1,467.38 = **−6 n / −£458.24 / −31.2%** (was −24.5%). Our 29 Dec (£252.29) and STLY 29 Dec 2025 (£204.00) both left. STLY is incomplete, because Smoobu history starts Dec 2025.
- P02: blocked on purpose, not assessed (STLY 30 d 7 n / £804.71; 90 d 46 n / £4,986.32).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): running effect, recomputed on the 30 Dec files
The method is unchanged:
- Count stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` comes from the 30 Dec reservations.csv, joined to the 30 Dec Smoobu pull (0 unmatched).
- Figures are cumulative. The handback-aware view counts only nights up to each unit's policy handback date.

**Results:**
- **Raised group, continuing: +145 n / +£31,756.69** (29 Dec +111 / +£28,335.24; **+34 n / +£3,421.45** = P11 +3 / +£370.32 and P12 +31 / +£3,051.13).
- **Raised group, handback-aware: +104 n / +£26,663.46** (29 Dec +101 / +£26,293.14; **+3 n / +£370.32**, P11 only).
- **Like-for-like, excluding P06 stays on reopened nights (42 n / £8,986.55):** handback-aware **+62 n / +£17,676.91** (was +59 / +£17,306.59); continuing **+103 n / +£22,770.14** (was +69 / +£19,348.69).

| Unit | Net since 18 Oct (30 Dec) | Change vs 29 Dec |
|---|---|---|
| P01 | 0 / £0 | none (handed back after 20 Dec) |
| P05 | +42 / +£15,258.86 | none |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | **+6 / −£322.76** | **+3 / +£370.32** (15–18 Jan) |
| P12 | continuing **+52 / +£6,732.97**; handback-aware +11 / +£1,639.74 | continuing **+31 / +£3,051.13**; handback-aware none |

**Comparison groups:**
- **P04 +68 / +£8,169.09** (was +63 / +£7,725.28; **+5 / +£443.81**, 21–26 Jan).
- P13 +31 / +£4,992.51, unchanged.
- Unraised (P02, P08, P10, P14, P20): +81 / +£14,615.47, unchanged (P20 +72 / +£13,413.87; P08 +9 / +£1,201.60).

**Same-length window before (context only).** Gross bookings by `booked_on` and current status, 73 days each:

| Group | 19 Oct–30 Dec: made | still confirmed | 7 Aug–18 Oct: made | still confirmed |
|---|---|---|---|---|
| Raised group | 49 / 253 n / £53,345.50 | 35 / 194 n / £40,787.93 | 98 / 564 n / £119,911.31 | 75 / 421 n / £92,536.82 |
| P04 | 25 / 103 n / £13,378.38 | 17 / 68 n / £8,169.09 | none (not yet in Smoobu) | — |
| P13 | 9 / 48 n / £7,953.31 | 5 / 31 n / £4,992.51 | 14 / 69 n / £10,492.45 | 13 / 60 n / £9,024.19 |
| Unraised | 19 / 93 n / £16,887.23 | 15 / 81 n / £14,615.47 | 27 / 197 n / £25,188.82 | 24 / 173 n / £22,643.83 |

- **"After" column:** raised +2 bookings / +34 n / +£3,421.45 and P04 +1 / +5 n / +£443.81 (the 29 Dec sales).
- **"Before" column:** 7 Aug entered as the window grew by one day. Raised +1 / +5 n / +£1,050.33 and unraised +1 / +3 n / +£247.20, all still confirmed.
- This view is not handback-aware. The two windows sell different stay seasons, so it does not isolate the effect of the price rise.

### Per-property table
- Occ30, ADR30 and RevPAR30: kpi_pack `last30` (30 Nov–29 Dec).
- Fwd occ30: Smoobu 30 Dec 06:57Z, 30 Dec–28 Jan, non-blocked nights, handback-aware. PriceLabs market next 30 is in brackets.
- Pace30: kpi_pack `pace_30`.
- Pickup: made 24–30 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 0.0% | UNKNOWN: 0 n | £0.00 | no inventory (25%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (31%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (38%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £121.74† | £85.22† | **43.3% 13/30** (17%) | UNKNOWN: no STLY | +8 n / +£730.68 | **Soft** |
| P05 | St John's Wood | 70.0% | £530.84 | £371.59 | **46.7% 14/30** (33%) | UNKNOWN: no STLY | +15 n / +£6,677.91 | **Soft** |
| P06 | Marylebone | 63.3% | £242.89 | £153.83 | **43.3% 13/30** (34%) | UNKNOWN: no STLY | +8 n / +£1,030.88 | **Soft** |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (22%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (37%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (24%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (21%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £209.61 | £118.78 | **23.3% 7/30** (31%) | **−17 n / −£1,740.30 / −53.8%** (STLY incomplete) | +3 n / +£370.32 | **Soft** |
| P12 | Mile End | 43.3% | £206.97 | £89.69 | no inventory; continuing **53.3% 16/30** (31%) | continuing −1 n / −£36.86 / −1.6% | continuing +31 n / +£3,051.13 | Not classified: handed back / **Soft** if continuing (fwd < 60%; pace in the ±10% band) |
| P13 | Shepherd's Bush (one flat) | 80.0% | £158.56 | £126.85 | **13.3% 4/30** (26%) | **−6 n / −£458.24 / −31.2%** (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (25%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 80.0% | £208.03 | £166.42 | **56.7% 17/30** (25%) | UNKNOWN: no STLY | +11 n / +£1,915.90 | **Soft** (new: fwd < 60%) |
| SEG | Scott Ellis Gardens (unmapped) | 75.0% 9/12 non-blocked‡ | £340.44‡ | £255.33‡ | **10.0% 3/30** (29%) | UNKNOWN | −17 n / −£2,222.94 | **Soft** |
| EW13 | Eagle Wharf 13 (unmapped) | 47.8% 11/23‡ | £150.00‡ | £71.74‡ | **100% 29/29** (35%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |
| EW19 | Eagle Wharf 19 (unmapped) | 60.9% 14/23‡ | £158.79‡ | £96.65‡ | **96.7% 29/30** (35%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (30 Nov–29 Dec) is computed here from the live Smoobu GET (basePrice), with pre-launch blocks excluded (SEG 18, EW13 7, EW19 7 blocked nights). It is not in kpi_pack.

**Classes (mapped, handback-aware):**
- Compressed 0; On track 0.
- **Soft 7:** P04, P05, P06, P11, P13, P14 and **P20**.
- **Unclassifiable 5:** P15–P19.
- Not classified 8: P01, P02, P03, P07, P08, P09, P10 and P12.

**Changes since 29 Dec:**
- **P20 moved from Unclassifiable to Soft.** The window roll took it from exactly 60.0% to 56.7%, because 29 Dec booked left and the 28 Jan night entered open.
- P04 (30.0% → 43.3%) and P11 (16.7% → 23.3%) gained from their sales but are still under 60%.
- P12, if continuing, is still Soft on forward occupancy (53.3%), though its pace is now within ±10% of STLY.

**Booking profile** (kpi_pack, confirmed bookings in reservations.csv; bookings / median lead / median LOS / channel revenue share):
- **Changed:**
  - **P04 13 (was 12) / 13 d / 3 / Airbnb 77.6%, Booking.com 22.4%** (was 84.1 / 15.9).
  - **P11 73 (was 72) / 28 d / 4 / Booking.com 56.5%, Airbnb 41.6%, Agoda 1.9%.**
  - **P12 71 (was 70) / 26 d (was 29) / 4 / Booking.com 89.5%, Airbnb 10.5%.**
- **Unchanged:**
  - P05 66 / 50 d / 4 / Airbnb 100%.
  - P06 40 / 13 d / 4 / Airbnb 72.0%, Booking.com 28.0%.
  - P13 84 / 22 d / 3 / Booking.com 49.7%, Airbnb 49.4%, Agoda 0.9%.
  - P20 15 / 22 d / 6 / Airbnb 93.4%, Booking.com 6.6%.
  - P02 64 / 38 d / 4 / Airbnb 54.1%, Booking.com 42.5%, Direct 3.4%.
  - P01 20 / 15 d / 5 / Airbnb 79.9%, Website 13.3%, Booking.com 6.8%.
  - P08 22 / 15 d / 6 / Airbnb 77.3%, Booking.com 22.7%.
  - P09 25 / 18 d / 5 / Airbnb 57.3%, Booking.com 41.2%, Direct 1.5%.
  - P10 22 / 12 d / 5 / Airbnb 69.3%, Booking.com 27.6%, Website 3.1%.
  - P07 5 / 3 d / 4 / Airbnb 100%.
  - P14 1 / 57 d / 10 / Airbnb 100%.

### Orphan gaps and unsellable arrivals (Smoobu `/api/rates` 30 Dec 06:57Z; P13 read as one calendar)
**There is no orphan run between two bookings in the next 60 days on any mapped or unmapped unit.** kpi_pack `gaps` is empty for every mapped unit. The new P04 stay leaves 18–20 Jan (3 n, min 2), which can still be sold.

**Last nights unsellable as an arrival, next 30 (30 Dec–28 Jan)** (night, min, nights to the next check-in, list price):

| Unit | Night | Min | Nights to next check-in | List price | Since 29 Dec |
|---|---|---|---|---|---|
| P20 | 7 Jan | 2 | 1 | £206 | unchanged |
| P05 | 11 Jan | 2 | 1 | £314 | unchanged |
| P06 | 12 Jan | 2 | 1 | £196 | min 3 → 2; 11 Jan is now sellable as a 2-night arrival |
| P04 | 13 Jan | 3 | 2 | £114 | unchanged |
| P04 | 14 Jan | 3 | 1 | £145 | unchanged |
| **P11** | **14 Jan** | 2 | 1 | £142 | **new** (before the 15 Jan arrival) |
| **P04** | **20 Jan** | 2 | 1 | £164 | **new** (before the 21 Jan arrival) |
| P05 | 27 Jan | 3 | 2 | £338 | unchanged |
| P05 | 28 Jan | 3 | 1 | £349 | entered the window |
| P12, continuing only | 19 Jan | 2 | 1 | £189 | **new** (before the 20 Jan arrival) |

- **Next 31–60 days:**
  - P05 5 Feb (min 2, 1 n to check-in, £413).
  - P06 29 Jan (min 3, 2, £234) and 30 Jan (min 3, 1, £231).
  - P11 30 Jan (min 3, 2, £220) and 31 Jan (min 3, 1, £176).
  - P20 30 Jan (min 2, 1, £250) and 21 Feb (min 2, 1, £254). P20 20 Feb is no longer unsellable after its min went 3 → 2.
- **Single bookable nights (min 1):** EW19 30 Dec (£339, tonight); P20 16 Jan (£300).

### Gaps to fill: open nights, next 30 (30 Dec–28 Jan; Smoobu list prices, not lost revenue)
**142 nights handback-aware; 156 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | £536 every night, £16,080, min 3–4 (special setup: numbers only) |
| P13 | 26 | 3–28 Jan (£3,712 on 3064856 / £3,993 on 3090701, min 3) |
| P11 | 23 | 3–14 Jan (12 n, £1,712, min 2–3); 18–28 Jan (11 n, £1,792, min 3) |
| P04 | 17 | 4–14 Jan (11 n, £1,232, min 3); 18–20 Jan (3 n, £484, min 2); 26–28 Jan (3 n, £437, min 3; continues past the window) |
| P06 | 17 | 4–12 Jan (9 n, £1,783, min 2–3); 21–28 Jan (8 n, £1,988, min 3; the run goes to 30 Jan) |
| P05 | 16 | 4–11 Jan (8 n, £2,443, min 2–3); 21–28 Jan (8 n, £2,732, min 3) |
| P20 | 13 | 3–7 Jan (5 n, £1,006, min 2–3); 16 Jan (£300, min 1); 22–28 Jan (7 n, £1,571, min 2–3) |
| P12, continuing only | 14 | 6–19 Jan (£2,660, min 2–3) |

- **Check:** 30 + 26 + 23 + 17 + 17 + 16 + 13 = **142 = 210 − 68**; 142 + 14 = **156 = 240 − 84**.
- **Unmapped:**
  - Scott Ellis: 2–28 Jan, 27 n, £6,490, all min 3. Nothing has sold since the cancellation, and 2–8 Jan now lists at £1,849 (was £1,915).
  - EW13: no open night in the next 30.
  - EW19: 30 Dec (£339, min 1).
- **Open tonight (30 Dec):** P14 £536 (min 3) and EW19 £339 (min 1).

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET). No record changed since 29 Dec.

| Unit | Next 30 (30 Dec–28 Jan) | 29 Dec | Next 60 (30 Dec–27 Feb) | Cause |
|---|---|---|---|---|
| **Scott Ellis** | **3/30 = 10.0%, £1,204.31** (ADR £401.44, RevPAR £40.14) | 4/30, £1,605.74 | 3/60 = 5.0%, £1,204.31 | window roll: 29 Dec booked left (−£401.44), 28 Jan open entered. No sale, no cancellation |
| EW13 | **29/29 = 100%, £3,744.01** (ADR £129.10, RevPAR £129.10) | 29/29, £3,799.38 | 39/59 = 66.1%, £4,958.69 | roll: 29 Dec booked left (−£176.83), 28 Jan booked entered (+£121.47); 3 Jan blocked |
| EW19 | **29/30 = 96.7%, £3,739.22** (ADR £128.94, RevPAR £124.64) | 29/30, £3,776.91 | 52/60 = 86.7%, £6,704.80 | roll: 29 Dec booked left (−£166.63), 28 Jan booked entered (+£128.94); 30 Dec open |

### Status of yesterday's top 5 (occupancy data only; Smoobu GET)
1. **Barking (1455 / 1657):**
   - In Smoobu, the P04 stays 27 Dec–4 Jan and 15–18 Jan are intact, and the new 21–26 Jan Booking.com stay was added. No block was added on P04 in Smoobu.
   - Whether 1657 is back, and whether 1455 is on sale over 2–3 Jan, 15–17 Jan or 21–25 Jan: NOT CHECKED here (channel and comp-east agents).
2. **Scott Ellis:** no sale. 2–8 Jan list prices fell again (£1,915 → £1,849). Whether Reyhan's −5% was reverted, the cancellation fee and the OBA question: NOT CHECKED here.
3. **P12 / P06:**
   - No decision is visible in the data.
   - **P12 took a 31-night stay to 20 Feb while still undecided.** It has 14 n still open (6–19 Jan, £2,660).
   - P06's reopened January stands (19 n, £4,236), and its PriceLabs min went 200 → 185.
   - The P05 18–24 Apr and P20 17–22 Jan breakdowns: NOT CHECKED.
4. **Reyhan's 27 Dec saves (a-reyhan-2812):** DSO state NOT CHECKED here (PriceLabs auditor). P05 open-night list prices fell £1,050 overall.
5. **Discount reverts:** NOT CHECKED here (comp and PriceLabs agents).

Data gaps:
- STLY: there is none for P01, P04, P05, P06, P14, P20, Scott Ellis, EW13 or EW19, so their pace is UNKNOWN. It is incomplete for P11, P12 and P13 (Smoobu history starts Dec 2025).
- kpi_pack gives P04 `pace_30` / `pace_90` as null, with no OTB figure; P04 on-the-books is computed here from Smoobu.
- P11 Vrbo copy: `last_refreshed_at` is null in today's listing_data, so its window is inferred from the values.
- P14 push around 07:00Z on 30 Dec: NOT CHECKED (listing_data was taken before it).
- The source of the 29 Dec 22:04–22:11Z PriceLabs refresh wave (save, booking trigger or automatic job): NOT CHECKED here; get_user_logs was not called.
- Who changed P06's min 200 → 185, and when: NOT CHECKED here.
- Who made the min-stay changes (P04 18–20 Jan and March, P06 11–12 Jan, P13 January and February, P20 3–5 Jan and 20–21 Feb, calendar-edge rows): NOT CHECKED. They match PriceLabs pushes, but the author is not read.
- P04 1455 / 1657 status, including over the new 21–26 Jan stay: NOT CHECKED here.
- SEG 3–24 Jan cancellation fee or payout: NOT CHECKED.
- The P20 19–26 Dec record touch (29 Dec 04:37:05) is still NOT CHECKED.
- kpi_pack: P04 `last365` is null; P03 is not in Smoobu; P15–P19 are not mapped; market, comps and channel_checks are `empty`; `pickup_7d` covers confirmed bookings only; `forward_occ_30` uses its own window and denominator.
- The unmapped units are not in the pack; their figures are computed here.
- The stored state of past nights (29 Dec) comes from a Smoobu rates GET read after the fact.
- Smoobu pagination fault (day 34): the full pull missed 3 ids; the month pulls recovered them, and all three are outside every window.
- Revenue scope: room only. Booking.com room revenue includes VAT (PriceLabs `rental_revenue` = room ÷ 1.2). Open and lapsed values are list prices, not lost revenue.
