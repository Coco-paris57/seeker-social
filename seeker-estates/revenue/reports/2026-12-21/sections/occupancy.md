## Occupancy & performance

**Portfolio, last 30 nights (21 Nov–20 Dec 2026), 14 units with Smoobu history:** 158 n, £34,649.41, occupancy 37.6%, ADR £219.30, RevPAR £82.50 (`reports/2026-12-21/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice, cleaning excluded).
- **20 Dec → 21 Dec, 161 n / £34,944.40 → 158 n / £34,649.41. This is only the window rolling.** No booked night inside the window changed.
  - 20 Nov left: −8 booked nights (P01 £152.13, P04 £122.40, P05 £458.77, P06 £214.20, P09 £102.71, P11 £215.06, P13 £127.08, P20 £238.18 = **£1,630.53**).
  - 20 Dec entered: +5 booked nights (P05 £493.69, P06 £253.37, P11 £274.05, P13 £110.44, P20 £204.00 = **£1,335.55**).
  - P04's 20 Dec night was **blocked** at 13:50 (Smoobu clock), not sold. P14 (£565) lapsed unsold.
  - 161 − 8 + 5 = **158**. £34,944.40 − £1,630.53 + £1,335.55 = £34,649.42 (pack £34,649.41, a 1p rounding difference).
  - Changed units (kpi_pack `last30`): P01 9 n / 30.0%. P04 20 n / 66.7% / £2,586.39 / ADR £129.32. P05 22 n / £11,428.81 / ADR £519.49. P06 20 n / £4,467.96 / ADR £223.40. P09 6 n / 20.0%. P11 17 n / £2,927.35 / ADR £172.20. P13 23 n / £2,999.88 / ADR £130.43. P20 22 n / £4,309.08 / ADR £195.87.

**Last 365 nights (21 Dec 2025–20 Dec 2026):** 2,318 n, £436,392.29, occupancy 48.9%, ADR £188.26, RevPAR £91.97 (kpi_pack `portfolio_last365`; P04 is null in the pack).
- 20 Dec 2025 left: −3 n (P02 £108.27, P11 £167.80, P12 £146.16 = £422.23). 20 Dec 2026 entered: +5 n / £1,335.55.
- 2,316 − 3 + 5 = **2,318**. £435,478.95 − £422.23 + £1,335.55 = £436,392.27 (pack £436,392.29, 2p rounding).
- The P13 Booking.com 14–20 Dec 2025 record that dropped out of reservations.csv covered nights that were already outside yesterday's window, so it has no KPI effect.
- Per unit (kpi_pack `last365`): P01 170 n / 46.6% / ADR £173.47; P02 271 / 74.2% / £130.81; P05 245 / 67.1% / £387.24; P06 160 / 43.8% / £233.38; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P11 305 / 83.6% / £175.31; P12 284 / 77.8% / £196.31; P13 312 / 85.5% / £156.67; P14 10 / 2.7% / £409.84; P20 49 / 13.4% / £182.68 (in Smoobu only since Oct 2026).
  - UNKNOWN: P04 (`last365` null in the pack); P03 and P15–P19 (no Smoobu data).

**Sources and pull times.**
- Snapshots: `data/snapshots/2026-12-21/` (reservations.csv, 724 data rows; prices.csv, 22 Dec 2026–19 Feb 2027; pl_kpis.csv). Day-over-day diff against `data/snapshots/2026-12-20/reservations.csv`.
- Live Smoobu GETs:
  - `/api/reservations` (2025-10-01..2027-05-30, full pull plus month pulls), pulled **21 Dec 06:56:43Z**.
  - `/api/rates`, 21 Dec–19 Feb, 18 apartments, plus a rates GET for the night of 20 Dec.
  - Per-unit reservations with price elements for P04, P20, P11, Scott Ellis, EW13 and EW19.
  - Guest, reference and party-size fields were dropped.
- One PriceLabs `get_pms_reservations` call (Smoobu, booked 20–21 Dec) returned 2 rows: the P04 booking and a P11 block that was created and then cancelled.
- Scratch files: `/tmp/claude-0/s/091863761857/scratchpad/occupancy21/`.
- **Smoobu pagination fault, day 25:** the full pull returned 926 rows / 923 unique ids. The month pulls added 3 records (Jun and May 2026, outside every window) and missed 1. The union is **926 ids = yesterday's 922 + 4 new records** (all listed below).
- **Smoobu clock:** on the P11 block, PriceLabs `cancelled_on` reads 11:18:11Z and Smoobu `modifiedAt` reads 12:18:10. That puts the Smoobu clock at **UTC+1** on this record (one data point). Times below are shown as Smoobu displays them, with the UTC reading in brackets.

### What changed since 20 Dec 06:57Z (whole Smoobu account)
- **reservations.csv diff (20 → 21 Dec):**
  - +1 row: **P04 Airbnb 21–24 Dec, 3 n, £343.48 room, confirmed, booked 20 Dec.**
  - −1 row: P13 Booking.com 14–20 Dec 2025, which aged out of the 365-day window.
  - Row count 724 → 724.
- **Four new Smoobu records (live GET):**
  1. **P04 Airbnb 21–24 Dec.** Created 20 Dec 13:49 (about 12:49Z). Modified 15:36:40; what that modification changed is NOT CHECKED. Details below.
  2. **P04 "Blocked channel" 20–21 Dec.** Created 20 Dec 13:50 (about 12:50Z), one minute after the booking. Last night was blocked, not sold. Author NOT CHECKED.
  3. **P20 "Blocked channel" 26–27 Dec.** Created 20 Dec 12:17 (about 11:17Z).
     - **P20 26 Dec is now closed in Smoobu** (available 1 → 0, £503, min 1). It was the single open night carried as "£514 hold, −5% if unsold on 23 Dec" in a-reyhan-0912 / a-p20-dec-0212.
     - PriceLabs prices.csv (21 Dec) still shows 26 Dec **available**, at £503 min 1.
     - Author and intent NOT CHECKED. It is not in policy as a block.
  4. **P11 "Blocked channel" 25–26 Dec.** Created 12:16 and cancelled 12:18 (11:18:11Z per PriceLabs), so no net effect. P11 23–25 Dec are still open. Author NOT CHECKED.
- **One record touched with no field change:** P13 Booking.com 22–27 Dec, `modifiedAt` 16 Nov → 20 Dec 22:56:36. Dates, type and price are unchanged.
- **Availability changes, 21 Dec–18 Feb:** P04 21–23 Dec (sold) and P20 26 Dec (blocked). No other availability change.
- **Min-stay changes on open nights:**
  - EW19 21 Dec 2 → **1**.
  - EW13 21–23 Dec 2 → 3, and 28 Dec 6 → **2**.
  - P12 23 Dec 2 → 3.
  - P12 18 Feb 4 → 3 (window edge).
- **Sum of Smoobu prices on open nights present in both pulls.** These are list prices, not a recommendation:

  | Unit | Change | Open nights |
  |---|---|---|
  | P05 | −£1,037 | 30 (21 Dec £2,070 → £1,952; 29 Dec £2,390 → £2,217) |
  | Scott Ellis | −£230 | 31 |
  | P12 | −£125 | 51 |
  | 3090701 | −£119 | 47 |
  | 3064856 | −£54 | 47 |
  | P04 | −£51 | 46 |
  | P06 | −£50 | 3 |
  | P11 | −£40 | 50 |
  | EW13 | −£37 | 20 |
  | EW19 | −£28 | 2 |
  | P20 | +£12 | 32 |
  | P14 | unchanged | — |

- **P06 24–26 Dec mismatch closed (a-p06-reopen-0912 / a-tidy).** Smoobu £1,092 (354 / 357 / 381) now equals PriceLabs £1,092 (prices.csv 21 Dec), after the 21 Dec 00:17Z push. Yesterday the figures were Smoobu £1,142 vs PriceLabs £1,213.

### New booking: P04 Airbnb 21–24 Dec (no guest data)
| Item | Value | Source |
|---|---|---|
| Nights / LOS | 3 (21, 22, 23 Dec); fills the 21–23 Dec gap before the booked 24 Dec arrival | reservations.csv 21 Dec |
| Room revenue | **£343.48 = £114.49 per night**; cleaning £142; Airbnb host fee (commission) £75.25; payout £410.23 | Smoobu price elements |
| Created | 20 Dec 13:49 Smoobu (about 12:49Z), so lead time **1 day** | Smoobu GET; PriceLabs booked_date |
| Smoobu stored price at booking | 148 / 150 / 151 = **£449**, set by P04's 20 Dec 11:22Z push, which came before the booking. P04 has not been pushed since. | Smoobu rates 21 Dec; ctx21 last_date_pushed |
| Paid vs pushed price | **£343.48 / £449 = 0.765 exactly** (£449 × 0.765 = £343.485). **−£105.52**. A 3-night stay carries no policy stay discount, so the whole gap is the hidden 0.765 lead-1–28 layer (a-airbnb-rules). | computed |
| Paid vs PriceLabs 20 Dec 06:54Z | 153 / 157 / 160 = £470, so 0.731 (−£126.52). Between 06:54Z and the 11:22Z push, PriceLabs fell £21 on these nights. | prices.csv 20 Dec |
| Today's PriceLabs on the booked nights | 22 / 23 Dec £157 / £159 vs Smoobu £150 / £151 (no push since 11:22Z: kpi check "4 nights differ") | prices.csv 21 Dec |
| Airbnb listing it came through (synced 1657… or the unsynced 1455) | NOT CHECKED | — |

- **This is the first Airbnb booking anywhere since 17 Dec.** It breaks a-airbnb-rules' "no Airbnb booking since 17 Dec", and it is the first mapped booking since 15 Dec. Its 0.765 fit adds **£105.52 (exact, against the pushed Smoobu price)** to the a-airbnb-rules ledger.
- **What it means for open actions:**
  - P04 is now **booked solid from 21 Dec to 3 Jan** (21–24, 24–27, 27 Dec–4 Jan).
  - The P04 20–23 Dec items in a-p04-dec-0912, t-p04-xmas-1711 and a-reyhan-1712 / a-reyhan-1912 are moot: 20 Dec was blocked, 21–23 Dec are sold. Their January parts are unchanged.
  - P04 `booking_profile` moves to 11 bookings / median lead **8 d** (was 13) / median LOS **3** (was 4) / Airbnb 83.2%, Booking.com 16.8%.

### Did Scott Ellis 20 Dec and Eagle Wharf 19 20 Dec sell? (Smoobu GET only)
- **Scott Ellis 20 Dec: did not sell.** No reservation or block covers the night.
  - Its stored Smoobu state for 20 Dec, read 21 Dec, is **£368, min 1, available**. The gap-fill min 1 (t-gapfill-2012 / t-seg-bcom-1812) was therefore applied at some point after yesterday's 06:57Z reading (£283, min 2), and the price rose. When it was applied, and by whom, is NOT CHECKED.
  - The 21–26 Dec Airbnb arrival is in place.
- **Eagle Wharf 19 20 Dec: did not sell.** No record covers it. Stored state: £180, min 2, available. It lapsed with 21 Dec as a single night before the 22 Dec arrival.
  - **EW19 21 Dec (tonight) is now min 1, £200** (was min 2, £208). The gap-fill rule was applied here.
- EW13 20 Dec did not sell either (stored £184, min 3).

### Forward occupancy (Smoobu 21 Dec 06:56Z, handback-aware per policy)
The next 30 is now 21 Dec–19 Jan; the next 60 is 21 Dec–18 Feb. Blocked nights are excluded from inventory.

| View | Next 30 (21 Dec–19 Jan) | 20 Dec | Next 60 (21 Dec–18 Feb) | 20 Dec |
|---|---|---|---|---|
| **Handback-aware** | **88/193 = 45.6%, £23,505.41** | 89/195 = 45.6%, £24,284.40 | **105/373 = 28.2%, £27,501.37** | 107/375 = 28.5%, £28,493.44 |
| Continuing (P12 after 13 Dec counted) | 97/223 = 43.5%, £25,358.48 | 98/225 = 43.6%, £26,137.47 | 114/433 = 26.3%, £29,354.44 | 116/435 = 26.7%, £30,346.51 |

**Reconciliation (all four figures match exactly):**
- 20 Dec left: 5 booked (£1,335.55) and 2 inventory nights that were not booked (P04 blocked, P14 open).
- P04 new booking: +3 n / +£343.48.
- 19 Jan entered: 1 booked (P05 £213.08) and 6 inventory nights (P06 blocked).
- P20 26 Dec blocked: −1 inventory.
- Next 30: 89 − 5 + 3 + 1 = **88**; 195 − 7 + 6 − 1 = **193**; £24,284.40 − £1,335.55 + £343.48 + £213.08 = **£23,505.41**.
- Next 60: 107 − 5 + 3 = **105**; 375 − 7 + 6 − 1 = **373**; £28,493.44 − £1,335.55 + £343.48 = **£27,501.37**.
- Continuing minus handback-aware = P12 only: +9 n / +30 inventory / +£1,853.07.

| Ref | Next 30 booked / revenue | Next 60 booked / occ / revenue | Δ next 30 vs 20 Dec |
|---|---|---|---|
| P01 | no inventory (handed back after 20 Dec) | — | — |
| P04 | **14/30 = 46.7%** / £1,765.23 | 14/60 = 23.3% / £1,765.23 | **+3 n / +£343.48** (new booking) |
| P05 | 20/30 = 66.7% / £9,421.31 | 30/60 = 50.0% / £12,441.91 | 0 n / −£280.61 (roll) |
| P06 | 11/14 = 78.6% (non-blocked; block from 4 Jan) / £2,845.11 | 11/14 / £2,845.11 | −1 / −£253.37 (roll) |
| P11 | **10/30 = 33.3%** / £2,792.95 | 10/60 = 16.7% / £2,792.95 | −1 / −£274.05 (roll) |
| P12 | no inventory (continuing 9/30 = 30.0% / £1,853.07) | 0 (cont. 9/60 = 15.0%) | 0 |
| P13 | **13/30 = 43.3%** / £2,717.19 | 13/60 = 21.7% / £2,717.19 | −1 / −£110.44 (roll) |
| P14 | 0/30 | 0/60 | 0 |
| P20 | 20/29 = 69.0% / £3,963.62 (26 Dec blocked) | 27/59 = 45.8% / £4,938.98 | −1 / −£204.00; inventory −1 |
| **Total** | **88/193 = 45.6% / £23,505.41** | **105/373 = 28.2% / £27,501.37** | −1 n / −£778.99 |

kpi_pack `forward_occ_30` (22 Dec onwards; blocked nights in the denominator) shows P04 0.448, P05 0.69, P06 0.345 (0.77 excluding blocks), P11 0.31, P13 0.414 and P20 0.655. The pack shows P20 `blocked_next_30` 0.0 because PriceLabs still treats 26 Dec as open.

### Nights that lapsed and tonight
- **20 Dec (handback-aware):** P14 £565 lapsed unsold (min 4). P04 was blocked, not lapsed. Continuing adds P12 £215 (min 3).
  - Unmapped, all unsold: Scott Ellis (£368, min 1), EW19 (£180), EW13 (£184).
- **Tonight (21 Dec), open at 06:56Z:**
  - Mapped: P05 £1,952 (min 1) and P14 £565. Continuing adds P12 £215 (min 3, run 21–27 Dec).
  - Unmapped: EW13 £178 (min 3, run 21–28 Dec) and EW19 £200 (min 1).
  - Booked: P04, P06, P11, P13, P20, Scott Ellis.

### Pickup, net of cancellations
- **Since 20 Dec 06:57Z: 1 booking / 3 n / £343.48 (P04 Airbnb, lead 1 day).** Smoobu and PriceLabs agree. No cancellations. Unmapped units: 0.
- **7 days, made 15–21 Dec, mapped:**
  - Gross: 3 bookings / 19 n / £2,981.65.
    - P20 Airbnb 8–16 Jan: 8 n / £1,139.84.
    - P04 Airbnb 21–24 Dec: 3 n / £343.48.
    - P12 Booking.com 20–28 Dec: 8 n / £1,498.33, cancelled 17 Dec.
  - **Net: +11 n / +£1,483.32** (20 Dec: +8 n / +£1,139.84).
  - kpi_pack `pickup_7d` (confirmed only) agrees: P04 1 / 3 / £343.48 and P20 1 / 8 / £1,139.84.
- **Unmapped, made 15–21 Dec:** +87 n / +£10,956.16 (EW13 4 Jan–8 Feb, EW19 31 Dec–21 Feb, both made 17 Dec). Unchanged.

### Pace vs STLY (kpi_pack; 21 Dec–19 Jan and 90 days vs the same dates last year, as booked by 21 Dec 2025)
- **P01, P04, P05, P06, P14, P20: UNKNOWN, no STLY** (their first Smoobu bookings are later than 21 Dec 2025).
- **P11:**
  - `pace_30`: 10 n / £2,792.95 vs 26 n / £4,032.15 = **−16 n / −£1,239.20 / −30.7%** (20 Dec: −24.9%). On-the-books lost the booked 20 Dec night (£274.05). STLY lost 20 Dec 2025 (£167.80) and gained 19 Jan 2026 (+£113.92, by difference).
  - `pace_90`: 10 / £2,792.95 vs 37 / £5,673.72 = **−27 n / −50.8%**.
  - STLY is incomplete (history only from Dec 2025), so pace is not used to classify.
- **P12 (continuing):**
  - `pace_30`: 9 n / £1,853.07 vs 19 / £3,943.76 = **−10 n / −53.0%**.
  - `pace_90`: 9 vs 41 / £6,997.72 = −32 n / −73.5%.
- **P13:**
  - `pace_30`: 13 n / £2,717.19 vs 13 n / £2,122.91 = **0 n / +£594.28 / +28.0%** (20 Dec +33.2%; the booked 20 Dec night left).
  - `pace_90` is the same. STLY is incomplete, so pace is not used to classify.
- **P02:** STLY 7 n / £824.05 (30-day). Blocked on purpose, not assessed.

### 18 Oct base rises: running effect (recomputed on 21 Dec files)
**Method:**
- Count stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` comes from the 21 Dec reservations.csv, joined to the 21 Dec Smoobu pull. All 724 rows matched.
- Figures are cumulative.

**Results:**
- **Raised group (P01, P05, P06, P09, P11, P12): continuing +82 n / +£19,791.98; handback-aware +72 n / +£17,749.88.**
  - Like-for-like, excluding the P06 reopened-night stays (34 n / £7,955.67): handback-aware +38 n / +£9,794.21; continuing +48 n / +£11,836.31.
  - **Change since 20 Dec: none.** No raised unit made, changed or lost a booking.

| Unit | Net since 18 Oct (21 Dec) | Change vs 20 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none; management ended 20 Dec |
| P05 | +27 / +£8,580.95 (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | none |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | −3 / −£1,527.55 (made 43 / £7,464.59, cancelled 46 / £8,992.14) | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Comparison group:**
  - **P04 +60 / +£7,438.41** (made 95 / £12,647.70, cancelled 35 / £5,209.29). That is **+3 n / +£343.48 vs 20 Dec**, from the new booking.
  - P13 +31 / +£4,992.51 (unchanged).
  - Unraised group (P02, P08, P10, P14, P20): +70 / +£12,699.57 (unchanged).

### Per-property table
Column sources:
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (21 Nov–20 Dec).
- Fwd occ30: Smoobu 21 Dec 06:56Z, 21 Dec–19 Jan, non-blocked nights, handback-aware; kpi_pack `market_occ_30` in brackets.
- Pace30: kpi_pack `pace_30`.
- Pickup: made 15–21 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 30.0% | £152.13 | £45.64 | no inventory (31%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (37%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (44%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 66.7%† | £129.32† | £86.21† | **46.7% 14/30** (22%) | UNKNOWN: no STLY | **+3 / +£343.48** | **Soft** |
| P05 | St John's Wood | 73.3% | £519.49 | £380.96 | 66.7% 20/30 (42%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £223.40 | £148.93 | 78.6% 11/14 non-blocked (40%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (26%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (40%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 20.0% | £102.71 | £20.54 | handed back (31%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (28%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £172.20 | £97.58 | **33.3% 10/30** (35%) | −16 n / −£1,239.20 / −30.7% (STLY incomplete) | 0 | **Soft** |
| P12 | Mile End | 63.3% | £207.61 | £131.48 | no inventory; continuing **30.0% 9/30** (35%) | continuing −10 n / −£2,090.69 / −53.0% | 0 (+8 made, −8 cancelled) | Not classified: handed back / **Soft** (continuing) |
| P13 | Shepherd's Bush (one flat) | 76.7% | £130.43 | £100.00 | **43.3% 13/30** (33%) | 0 n / +£594.28 / +28.0% (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (31%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 73.3% | £195.87 | £143.64 | 69.0% 20/29 (33%) | UNKNOWN: no STLY | +8 / +£1,139.84 | Unclassifiable (60–85%, no STLY) |
| SEG | Scott Ellis Gardens (unmapped) | not in pack | — | — | 83.3% 25/30 (PriceLabs mkt 38%) | UNKNOWN | 0 | Unclassifiable (60–85%, no STLY) |
| EW13 | Eagle Wharf 13 (unmapped) | not in pack | — | — | 70.0% 21/30 (40%) | UNKNOWN | +35 n / +£4,251.36 (made 17 Dec) | Unclassifiable (60–85%, no STLY) |
| EW19 | Eagle Wharf 19 (unmapped) | not in pack | — | — | **93.3% 28/30** (40%) | UNKNOWN | +52 n / +£6,704.80 (made 17 Dec) | **Compressed** (fwd ≥ 85%) |

† P04 mixes price bases (import-batch stays carry the Smoobu `price`). Its `last365` is null.

**Classes (mapped, handback-aware):** Compressed 0; On track 0; Soft 4 (P04, P11, P13, P14); Unclassifiable 8 (P05, P06, P15–P19, P20); Not classified 8 (P01, P02, P03, P07, P08, P09, P10, P12; P01 moves here from Unclassifiable now that it has no inventory). Total 20.
- **No class change vs 20 Dec on a live unit.**
- P04 rose 36.7% → 46.7% on the new booking but is still under 60%, so it stays Soft.
- P11 (36.7% → 33.3%), P13 (46.7% → 43.3%) and P20 (70.0% → 69.0%) moved because of the window roll and, for P20, the 26 Dec block.
- EW19's 93.3% depends on the 52-night stay sold at 0.68 of PriceLabs (t-ew-longstay-1812).

**Booking profile** (kpi_pack, confirmed, last 365):
- **P04 changed:** 11 bookings / median lead 8 d / median LOS 3 / Airbnb 83.2%, Booking.com 16.8%.
- **P13:** 86 / 22 d / 3 / Booking.com 50.7%, Airbnb 48.4%, Agoda 0.9% (the 2025 record aged out).
- **Others unchanged:**
  - P05: 64 / 44 d / 4 / Airbnb 100%.
  - P11: 73 / 26 d / 4 / Booking.com 55.1%, Airbnb 43.0%, Agoda 1.9%.
  - P12: 72 / 29 d / 4 / Booking.com 89.2%.
  - P20: 13 / 9 d / 7 / Airbnb 100%.
  - P06: 39 / 12 d / 4 / Airbnb 73.8%.
  - P01: 20 / 15 d / 5.
  - P14: 1 / 57 d / 10.
  - P02: 65 / 38 d / 4.

### Orphan gaps, next 60 (Smoobu `/api/rates` 21 Dec 06:56Z; P13 read as one calendar)
- **Mapped units: 0 orphan nights.** No open run is shorter than its min stay between two bookings, in either P12 view. P04 has no gap between 21 Dec and 3 Jan.
- **Unmapped: 0 orphan nights.** Yesterday's Scott Ellis 20 Dec orphan lapsed unsold at min 1 / £368.
- **Single bookable nights (min 1):**
  - Mapped: P05 21 Dec (£1,952) and P05 29 Dec (£2,217).
  - Unmapped: EW19 21 Dec (£200), EW19 30 Dec (£334), EW13 3 Jan (£184).
  - P20 26 Dec (£503, min 1) is **now closed in Smoobu** by the 20 Dec block.
- **Exact-only runs:** P06 24–26 Dec (min 3 / 2 / 2, £1,092) and P11 23–25 Dec (min 2, £695).
- **t-gapfill-2012 status, as read 21 Dec:**

  | Night | Status |
  |---|---|
  | SEG 20 Dec | min 1 applied; did not sell |
  | EW19 21 Dec | min 1 applied |
  | EW13 28 Dec | min 6 → 2 (not 1; the next night, 29 Dec, is a check-in) |
  | P11 25 Dec | not applied (still min 2) |
  | P20 7 Jan | not applied (min 2) |
  | SEG 2 Jan | not applied (min 2) |
  | P05 5 Feb | not applied (min 2) |

### Gaps to fill: open nights in the next 30 (21 Dec–19 Jan, Smoobu list prices, not lost revenue)
**105 handback-aware; 126 continuing.**
- **P14 (30 n):** every night at £565, £16,950. Special setup: numbers only.
- **P11 (20 n):** 23–25 Dec (3 n, £695, min 2); 3–19 Jan (17 n, £2,614).
- **P13 (17 n):** 3–19 Jan (£2,827 on 3064856 / £2,878 on 3090701).
- **P04 (16 n):** 4–19 Jan (£1,920, min 3).
- **P05 (10 n):** 21 Dec (£1,952, min 1); 29 Dec (£2,217, min 1); 4–11 Jan (8 n, £3,183).
- **P20 (9 n):** 3–7 Jan (5 n, £1,140, min 2); 16–19 Jan (4 n, £941, min 3).
- **P06 (3 n):** 24–26 Dec (£1,092, exact-only).
- **P12, continuing only (21 n):** 21–27 Dec (7 n, £1,780, min 3 on 21–23 Dec); 6–19 Jan (14 n, £2,639).
- **Unmapped:** Scott Ellis 29 Dec–2 Jan (5 n, £3,205, min 4 / 4 / 3 / 2 / 2); EW13 21–28 Dec (8 n, £1,713) and 3 Jan; EW19 21 Dec and 30 Dec.
- **Check:** 30 + 20 + 17 + 16 + 10 + 9 + 3 = **105 = 193 − 88**; 105 + 21 = **126 = 223 − 97**.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice from the live GET. No record was created or cancelled on these three units since 20 Dec.

| Unit | Next 30 (21 Dec–19 Jan) | 20 Dec | Next 60 | Window roll |
|---|---|---|---|---|
| Scott Ellis | **25/30 = 83.3%, £5,761.97** | 24/30, £5,579.65 | 29/60 = 48.3%, £6,491.24 (unchanged) | 20 Dec open left; 19 Jan booked entered (+£182.32) |
| EW13 | **21/30 = 70.0%, £2,827.64** | 20/30, £2,706.17 | 40/60 = 66.7%, £5,135.52 (unchanged) | 20 Dec open left; 19 Jan booked entered (+£121.47) |
| EW19 | **28/30 = 93.3%, £3,911.85** | 27/30, £3,782.91 | 58/60 = 96.7%, £7,780.00 | 20 Dec open left; 19 Jan booked entered (+£128.94) |

- The rises in `occupancy_next_7` (SEG 100%, EW19 86%; pl_kpis.csv) and in next 30 come from the window rolling, not from new bookings.

### Notes for Corentin (confirm or revert; no new proposals)
1. **P20 26 Dec is now blocked in Smoobu** (20 Dec 12:17, about 11:17Z). PriceLabs still shows it open at £503.
   - This overtakes the "hold, −5% if unsold on 23 Dec" line in a-reyhan-0912 / a-p20-dec-0212.
   - Say whether the block is intended. Author NOT CHECKED (PriceLabs auditor / Smoobu).
2. **P04 21–24 Dec sold at exactly 0.765 of the pushed price** (−£105.52): a-airbnb-rules, unchanged mechanism. P04 is full from 21 Dec to 3 Jan.
3. **P12 (a-p12-handback-0412, day 18):** still on sale. 21–27 Dec (£1,780) and 6–19 Jan (£2,639) are open. 23 Dec min 2 → 3 overnight (author NOT CHECKED).
4. **P06 (a-p06-reopen-0912):** 24–26 Dec PriceLabs and Smoobu now agree at £1,092. The block from 4 Jan is unchanged.

Data gaps:
- **STLY:** none for P01, P04, P05, P06, P14, P20 or the three unmapped units, so their pace is UNKNOWN. STLY is incomplete for P11 and P13 (Smoobu history only from Dec 2025). P02 is blocked on purpose.
- **Authors NOT CHECKED:** P20 26 Dec block, P04 20 Dec block, P11 25 Dec block (created and then removed), the Scott Ellis 20 Dec min 1, EW19 21 Dec min 1, EW13 21–23 / 28 Dec min-stay changes, P12 23 Dec min 3. All are for the PriceLabs auditor.
- **P04 booking:** which Airbnb listing it came through (1657 synced or the unsynced 1455) is NOT CHECKED. What the 20 Dec 15:36 modification changed is NOT CHECKED. The Airbnb guest breakdown has not been opened.
- **Smoobu clock offset:** UTC+1 on one record (P11 block vs PriceLabs `cancelled_on`). It is not confirmed account-wide.
- **kpi_pack limits:**
  - `forward_occ_30` starts 22 Dec, counts blocked nights in the denominator, and misses the P20 26 Dec Smoobu block.
  - `pickup_7d` counts confirmed bookings only.
  - P04 `last365` is null. P03 is not in Smoobu. P15–P19 are not mapped.
  - `missing`: market, comps and channel_checks are empty in the pack, so ARI/RGI and price percentiles are UNKNOWN.
- **prices.csv starts 22 Dec:** tonight's (21 Dec) and last night's (20 Dec) state come from the Smoobu live GET only.
- **Smoobu pagination fault (day 25):** the full pull missed 3 records and duplicated 3 ids. The month pulls recovered them, and all are outside every window.
- **Revenue scope:** room only; Booking.com room revenue includes VAT. Lapsed and gap values are list prices, not lost revenue.
