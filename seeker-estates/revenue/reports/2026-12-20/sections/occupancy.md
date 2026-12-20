## Occupancy & performance

**Portfolio, last 30 nights (20 Nov–19 Dec 2026), 14 units with Smoobu history:** 161 n, £34,944.40, occupancy 38.3%, ADR £217.05, RevPAR £83.20 (`reports/2026-12-20/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded).
- **19 Dec → 20 Dec, 162 n / £34,919.60 → 161 n / £34,944.40: window roll only.** No booking was created, changed or cancelled on any mapped unit (see below).
  - 19 Nov leaves: −7 booked (P01 £152.13, P04 £127.08, P05 £458.77, P06 £214.20, P09 £102.71, P13 £127.08, P20 £238.18 = **£1,420.15**).
  - 19 Dec enters: +6 booked (P04 £109.39, P05 £493.69, P06 £253.37, P11 £274.05, P13 £110.44, P20 £204.00 = **£1,444.94**). P14 (£565) lapsed unsold; P12 (£261) was open in the continuing view only.
  - 162 − 7 + 6 = **161**. £34,919.60 − £1,420.15 + £1,444.94 = £34,944.39; the pack has £34,944.40 (1p per-night rounding).
  - Changed units (kpi_pack `last30`): P01 10 n / 33.3% (−1). P04 21 n / £2,708.79 / ADR £128.99. P05 22 n / £11,393.89 / ADR £517.90. P06 20 n / £4,428.79 / ADR £221.44. P09 7 n / 23.3% (−1). P11 17 n / 56.7% / £2,868.35 / ADR £168.73 (+1 n). P13 23 n / £3,016.53 / ADR £131.15. P20 22 n / £4,343.27 / ADR £197.42.

**Last 365 nights (20 Dec 2025–19 Dec 2026):** 2,316 n, £435,478.95, occupancy 48.8%, ADR £188.03, RevPAR £91.78 (kpi_pack `portfolio_last365`; P04 excluded by the pack). 19 Dec: 2,315 n / £434,679.50.
- 19 Dec 2025 leaves: −4 n (P02 £108.27, P11 £167.80, P12 £146.16, P13 £113.88 = £536.11).
- 19 Dec 2026 enters: +5 n (P05 £493.69, P06 £253.37, P11 £274.05, P13 £110.44, P20 £204.00 = £1,335.55). P04 is excluded along with P04.
- 2,315 − 4 + 5 = **2,316**. £434,679.50 − £536.11 + £1,335.55 = £435,478.94 (pack £435,478.95, 1p).
- Per unit (kpi_pack `last365`): P01 170 n / 46.6% / ADR £173.47; P02 272 / 74.5% / £130.73; P05 244 / 66.8% / £386.81; P06 159 / 43.6% / £233.25; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P11 305 / 83.6% / £174.96; P12 285 / 78.1% / £196.14; P13 311 / 85.2% / £156.82; P14 10 / 2.7% / £409.84; P20 48 / 13.2% / £182.23 (in Smoobu from Oct 2026). P04: UNKNOWN (`last365` null). P03, P15–P19: UNKNOWN (no Smoobu data).

**Sources and pull times.**
- Snapshot `data/snapshots/2026-12-20/` (reservations.csv 06:53Z, 724 data rows; prices.csv 06:54Z, span **21 Dec 2026–18 Feb 2027**; pl_kpis.csv; raw/listing_data.json). Day-over-day diff against `data/snapshots/2026-12-19/reservations.csv`.
- Live Smoobu GET `/api/reservations` (2025-10-01..2027-05-30, full pull plus month pulls) and `/api/rates` (20 Dec 2026–18 Feb 2027, 18 apartments), pulled **20 Dec 06:57Z**, diffed record by record against the 19 Dec 06:57Z extracts. Guest, reference and party-size fields dropped. Per-unit GET with price elements for Scott Ellis, EW13, EW19.
- One PriceLabs `get_pms_reservations` call (Smoobu, booked 19–20 Dec): **0 rows**.
- Scripts and extracts: `/tmp/claude-0/s/091863761857/scratchpad/occupancy20/`.
- **Smoobu pagination fault, 24th day:** full pull 922 rows / 920 unique; the month pulls added the same 2 records (P11 26–29 Jun 2026, Torrent Lodge 26–27 Jun 2026) and missed 1. The union is 922 unique ids, the same set as 19 Dec. All affected records are outside every window.

### What changed since 19 Dec 06:57Z (whole Smoobu account)
- **reservations.csv diff (19 → 20 Dec):** one row removed, a P02 Booking.com 16–19 Dec 2025 record that was **cancelled** in 2025 and aged out of the 365-day window (725 → 724 data rows). It has no effect on any KPI.
- **No booking created, cancelled or repriced on any mapped or unmapped unit.** The 922-id union is the same set as yesterday. PriceLabs agrees (0 Smoobu bookings made 19–20 Dec).
- **Two records touched with no field change** (same dates, type, channel and price in the GET payload):
  - P20 Airbnb 19–26 Dec (in house): `modifiedAt` 6 Nov → **19 Dec 18:37:50**.
  - Scott Ellis Airbnb 21–26 Dec: `modifiedAt` 25 Nov → **19 Dec 21:11:43**. All times are on the Smoobu clock, whose offset is still unresolved. Whether this relates to the 19 Dec ~21:06–21:09Z PriceLabs push wave is NOT CHECKED (that is for the PriceLabs auditor).
  - The P20 27 Dec–3 Jan record (t-p20-cxltext-1912) was not touched again. Its price-details text still carries the cancellation wording; whether the stay is live on Airbnb is NOT CHECKED.
- **Availability and min stay (Smoobu rates, every night 20 Dec–17 Feb in both pulls):** no availability change. Min stay changed only on these nights:
  - **P04 20–21 Dec 2 → 3** (price 159 / 158 → 153 / 153). 22–23 Dec stay at min 2.
  - **P12 20–22 Dec 2 → 3** (235 / 236 / 230 → 228 / 233 / 228).
  - Window edge 17 Feb: P12 4 → 3, P06 4 → 3.
  - Who made the P04 and P12 changes, and whether they were made by hand: NOT CHECKED (PriceLabs auditor).
- **Sum of Smoobu prices on open nights present in both pulls (list prices, not a recommendation):** P04 −£349 (49 n), Scott Ellis −£294 (31 n), EW13 −£226 (20 n), P05 −£156 (29 n), P12 −£146 (51 n), P06 −£64 (3 n), P11 −£43 (49 n), 3064856 −£18 and 3090701 +£39 (46 n each), P20 −£44 (32 n), EW19 −£16 (3 n). P14 unchanged at £565.

### Forward occupancy (Smoobu 20 Dec 06:57Z, handback-aware per policy)
**Window roll:** next 30 is now 20 Dec–18 Jan and next 60 is 20 Dec–17 Feb.

| View | Next 30 (20 Dec–18 Jan) | 19 Dec (19 Dec–17 Jan) | Next 60 (20 Dec–17 Feb) | 19 Dec (19 Dec–16 Feb) |
|---|---|---|---|---|
| **Handback-aware** | **89/195 = 45.6%, £24,284.40** | 94/196 = 48.0%, £25,516.26 | **107/375 = 28.5%, £28,493.44** | 113/376 = 30.1%, £29,938.39 |
| Continuing (P12 after 13 Dec counted) | **98/225 = 43.6%, £26,137.47** | 103/226 = 45.6%, £27,369.33 | **116/435 = 26.7%, £30,346.51** | 122/436 = 28.0%, £31,791.46 |

**Reconciliation (roll only):**
- 19 Dec leaves: 6 booked (£1,444.94 as above) and 1 open (P14, lapsed). Continuing also loses P12 (open).
- 18 Jan enters the 30: 1 booked (P05 £213.08, 12–21 Jan stay); 5 open (P04, P11, P13, P14, P20); P06 blocked. Continuing also adds P12 (open).
- 17 Feb enters the 60: 0 booked; 6 open.
- Handback-aware next 30: 94 − 6 + 1 = **89**; inventory 196 − 7 + 6 = **195**; £25,516.26 − £1,444.94 + £213.08 = **£24,284.40** (exact).
- Handback-aware next 60: 113 − 6 = **107**; 376 − 7 + 6 = **375**; £29,938.39 − £1,444.94 = £28,493.45 (live £28,493.44, 1p).
- Continuing − handback-aware = P12 only: +9 booked / +30 inventory / +£1,853.07 (28 Dec–6 Jan stay).
- kpi_pack `forward_occ_30` runs from 21 Dec (price-file span), excludes tonight and counts blocked nights in the denominator (P04 0.379, P05 0.655, P06 0.379, P11 0.345, P13 0.448, P20 0.690). The Smoobu 20 Dec–18 Jan figures are used below.

| Ref | Next 30 booked / revenue | Next 60 booked | Next 60 occ | Next 60 revenue | Δ next 30 vs 19 Dec |
|---|---|---|---|---|---|
| P01 | no inventory (20 Dec blocked = last managed night; handed back after) | — | — | £0 | — |
| P04 | 11/30 = **36.7%** / £1,421.75 | 11/60 | 18.3% | £1,421.75 | −1 / −£109.39 |
| P05 | 20/30 = 66.7% / £9,701.92 | 31/60 | 51.7% | £12,935.60 | 0 n / −£280.61 (19 Dec left, 18 Jan entered) |
| P06 | 12/15 = 80.0% (non-blocked) / £3,098.49 | 12/15 | 80.0% | £3,098.49 (blocked from 4 Jan) | −1 / −£253.37; inventory −1 |
| P11 | 11/30 = **36.7%** / £3,067.00 | 11/60 | 18.3% | £3,067.00 | −1 / −£274.05 |
| P12 | no inventory (continuing **9/30 = 30.0% / £1,853.07**) | 0 (9/60) | — (15.0%) | £0 (£1,853.07) | 0 |
| P13 | 14/30 = **46.7%** / £2,827.62 | 14/60 | 23.3% | £2,827.62 | −1 / −£110.44 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | 0 |
| P20 | 21/30 = 70.0% / £4,167.62 | 28/60 | 46.7% | £5,142.98 | −1 / −£204.00 |
| **Total** | **89/195 = 45.6% / £24,284.40** (cont. 98/225 = 43.6% / £26,137.47) | **107/375** (116/435) | **28.5%** (26.7%) | **£28,493.44** (£30,346.51) | −5 / −£1,231.86 |

Excluded from inventory: policy blocks P02, P03, P07, and P06 from 4 Jan; handed back P08, P09, P10; P12 after 13 Dec (handback-aware view only); P01 after 20 Dec.

### Nights that lapsed unsold and tonight
- **19 Dec lapsed:** 1 mapped unit-night (handback-aware), **P14 £565** (min 4). Continuing adds P12 £261, for £826 at list price (not lost revenue).
  - Unmapped: **Scott Ellis 19 Dec (£403, min 2) lapsed unsold** (t-seg-bcom-1812 / t-scott-ellis-2011: it did not sell on any channel in Smoobu). EW19 19 Dec (£252) also lapsed. EW13 was booked.
- **Tonight (20 Dec), open at 06:57Z:** P04 £153 (min 3, 20–23 Dec run, 4 n £623) and P14 £565 (min 4). Continuing adds P12 £228 (min 3, 20–27 Dec run). Booked: P05, P06, P11, P13, P20. P01 blocked (last managed night; t-p01-1820block lapses blocked tonight).
  - Unmapped: **Scott Ellis 20 Dec open, £283, min 2, single night before the 21 Dec Airbnb arrival, so it cannot be sold** (see Orphan gaps). EW13 open £185, min 2 (20–28 Dec run). EW19 open £213 / £208, min 2 (20–21 Dec, an exact 2-night run before the 22 Dec arrival).

### 7-day pickup, net of cancellations
- **Pickup since 19 Dec 06:57Z: 0 bookings, 0 n, £0 on every mapped and unmapped unit.** Smoobu record diff and PriceLabs `get_pms_reservations` agree.
- **7-day window, made 14–20 Dec (kpi_pack `pickup_7d`), mapped:** gross 2 bookings / 16 n / £2,638.17; cancelled 1 / 8 n / £1,498.33. **Net +8 n / +£1,139.84** (19 Dec: +15 n / +£1,912.90). The P13 15–22 Dec booking (made 13 Dec, 7 n / £773.06) left the window.
  - P20 Airbnb 8–16 Jan, 8 n / £1,139.84 (made 15 Dec).
  - P12 Booking.com 20–28 Dec, 8 n / £1,498.33 (made 15 Dec, cancelled 17 Dec): net 0.
  - kpi_pack `pickup_7d` (confirmed only) agrees: P20 1 / 8 / £1,139.84; every other unit 0.
- **Unmapped, made 14–20 Dec:** +87 n / +£10,956.16 (EW13 4 Jan–8 Feb 35 n / £4,251.36; EW19 31 Dec–21 Feb 52 n / £6,704.80; both made 17 Dec). Unchanged.
- No mapped booking has been made since 15 Dec.

### Pace vs STLY (kpi_pack; 20 Dec–18 Jan and 20 Dec–19 Mar vs the same dates last year, as booked by 20 Dec 2025)
- **P01, P04, P05, P06, P14, P20: UNKNOWN, no STLY** (first Smoobu bookings later than 20 Dec 2025).
- **P11:** `pace_30` 11 n / £3,067.00 vs 26 n / £4,086.03 = **−15 n / −£1,019.03 / −24.9%** (19 Dec: −14 n / −£798.85 / −19.3%). OTB lost the booked 19 Dec (£274.05); 18 Jan entered open. STLY kept 26 n: 19 Dec 2025 (£167.80) left and 18 Jan 2026 entered (+£113.93, by difference). `pace_90`: 11 / £3,067.00 vs 38 / £5,841.52 = **−27 n / −£2,774.52 / −47.5%** (19 Dec −44.4%). STLY is incomplete (history from early Dec 2025), so it is not used to classify.
- **P12 (continuing):** `pace_30` 9 n / £1,853.07 vs 20 n / £4,089.92 = **−11 n / −£2,236.85 / −54.7%** (19 Dec −56.3%). `pace_90` 9 vs 42 / £7,143.88 = −33 n / −£5,290.81 / −74.1%. Handback-aware: n/a.
- **P13:** `pace_30` 14 n / £2,827.62 vs 13 n / £2,122.91 = **+1 n / +£704.71 / +33.2%** (19 Dec +38.5%). `pace_90` is the same (STLY 13 / £2,122.91). STLY is incomplete, so it is not used to classify.
- **OTB without STLY:** P05 20 n / £9,701.92 (30), 32 / £13,408.68 (90). P06 12 / £3,098.49. P20 21 / £4,167.62 (30), 28 / £5,142.98 (90).
- **P02:** STLY 8 n / £932.31 (30), 39 / £4,090.42 (90); blocked on purpose, not assessed.

### 18 Oct base rises: running effect (recomputed on 20 Dec files, unchanged)
**Method:** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room `total_gbp` comes from `data/snapshots/2026-12-20/reservations.csv`, joined to the 20 Dec Smoobu pull for `created-at` / `modifiedAt`. Cumulative. All 724 rows matched.
- **Raised group (P01, P05, P06, P09, P11, P12), continuing: +82 n / +£19,791.98. Handback-aware: +72 n / +£17,749.88.**
- **Like-for-like** (excluding the 7 P06 reopened-night stays, 34 n / £7,955.67): handback-aware +38 n / +£9,794.21; continuing +48 n / +£11,836.31.
- **Change since 19 Dec: none.** No booking was made, changed or cancelled. The aged-out P02 row was cancelled in 2025, before the window.

| Unit | Net since 18 Oct (20 Dec) | Change vs 19 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none; last managed night tonight (blocked) |
| P05 | +27 / +£8,580.95 (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | none (block from 4 Jan) |
| P09 | −3 / −£244.70 (made 6 / £615.90, cancelled 9 / £860.60) | none (handed back) |
| P11 | −3 / −£1,527.55 (made 43 / £7,464.59, cancelled 46 / £8,992.14) | none |
| P12 | continuing +21 / +£3,681.84 (made 67 / £13,477.03, cancelled 46 / £9,795.19); handback-aware +11 / +£1,639.74 | none |

- **Comparison group, all unchanged:** P04 +57 / +£7,094.93 (made 92 / £12,304.22, cancelled 35 / £5,209.29). P13 +31 / +£4,992.51 (made 48 / £7,953.31, cancelled 17 / £2,960.80). Unraised group (P02, P08, P10, P14, P20) +70 / +£12,699.57: P20 +61 / +£11,497.97 and P08 +9 / +£1,201.60.

### Per-property table
Columns:
- **Occ30 / ADR30 / RevPAR30:** kpi_pack `last30` (20 Nov–19 Dec).
- **Fwd occ30:** Smoobu 20 Dec 06:57Z, 20 Dec–18 Jan, non-blocked nights, handback-aware. kpi_pack `market_occ_30` in brackets.
- **Pace30:** kpi_pack `pace_30` (P12 continuing).
- **Pickup:** made 14–20 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 33.3% | £152.13 | £50.71 | no inventory (32%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory (handed back after tonight) |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (38%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (45%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £128.99† | £90.29† | **36.7% 11/30** (22%) | UNKNOWN: no STLY | 0 | **Soft** |
| P05 | St John's Wood | 73.3% | £517.90 | £379.80 | 66.7% 20/30 (43%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £221.44 | £147.63 | 80.0% 12/15 non-blocked (40%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (27%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (41%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 23.3% | £102.71 | £23.97 | handed back (31%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (28%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £168.73 | £95.61 | **36.7% 11/30** (37%) | −15 n / −£1,019.03 / −24.9% (STLY incomplete; not used) | 0 | **Soft** |
| P12 | Mile End | 63.3% | £207.61 | £131.48 | no inventory after handback; continuing **30.0% 9/30** (36%) | continuing −11 n / −£2,236.85 / −54.7% | 0 (continuing: +8 made, −8 cancelled) | **Not classified: handed back / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 76.7% | £131.15 | £100.55 | **46.7% 14/30** (34%) | +1 n / +£704.71 / +33.2% (STLY incomplete; not used) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (32%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 73.3% | £197.42 | £144.78 | 70.0% 21/30 (33%); next 60 46.7% | UNKNOWN: no STLY | +8 / +£1,139.84 | Unclassifiable (60–85%, no STLY) |

† P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.

**Classes (handback-aware):** Compressed 0; On track 0; Soft 4 (P04, P11, P13, P14); Unclassifiable 9 (P01, P05, P06, P15–P19, P20); Not classified 7 (P02, P03, P07, P08, P09, P10, P12).
- **No class change vs 19 Dec.** Forward occupancy fell only because the window rolled: P04 40.0% → 36.7%, P11 40.0% → 36.7%, P13 50.0% → 46.7%, P20 73.3% → 70.0%, P06 81.2% → 80.0%.

**Booking profile** (kpi_pack, confirmed, last 365; unchanged vs 19 Dec):
- P05: 64 bookings / median lead 44 d / LOS 4 / Airbnb 100%.
- P11: 73 / 26 d / 4 / Booking.com 55.1%, Airbnb 43.0%, Agoda 1.9%.
- P12: 72 / 29 d / 4 / Booking.com 89.2%, Airbnb 10.8%.
- P13: 87 / 21 d / 3 / Booking.com 51.4%, Airbnb 47.8%, Agoda 0.9%.
- P20: 13 / 9 d / 7 / Airbnb 100%.
- P06: 39 / 12 d / 4 / Airbnb 73.8%, Booking.com 26.2%.
- P04: 10 / 13 d / 4 / Airbnb 82.0%, Booking.com 18.0%.
- P01: 20 / 15 d / 5 / Airbnb 79.9%, Website 13.3%, Booking.com 6.8%.
- P14: 1 / 57 d / 10 / Airbnb 100%.
- P02: 65 / 38 d / 4 / Airbnb 54.9%, Booking.com 41.8%, Direct 3.3%.

### Orphan gaps, next 60 (Smoobu `/api/rates` 20 Dec 06:57Z; P13 read as one calendar)
- **Mapped units: 0 orphan nights between two bookings, in both P12 views** (19 Dec: 0).
- Single bookable nights (min 1): P05 21 Dec (£2,070), P05 29 Dec (£2,390), P20 26 Dec (£514).
- Exact-only runs: P06 24–26 Dec (min 3/2/2, £1,142); P11 23–25 Dec (min 2, £729).
- **Unmapped: Scott Ellis 20 Dec (tonight), 1 open night at min 2 before the 21 Dec Airbnb arrival = orphan, £283 list.** t-seg-bcom-1812 asked for 20 Dec min 1 if 19 Dec was still open at 23:00 London; Smoobu still shows min 2 at 06:57Z.
- Unmapped, bookable: EW19 20–21 Dec (2 n, min 2, exact), EW19 30 Dec (£354, min 1), EW13 3 Jan (£151, min 1).

### Gaps to fill (open nights next 30, 20 Dec–18 Jan, Smoobu 20 Dec 06:57Z): 106 handback-aware (127 continuing)
- **P14 (30):** every night £565, £16,950 (special setup; numbers only).
- **P04 (19):** 20–23 Dec (4 n, £623, min 3/3/2/2); 4–18 Jan (15 n, £1,764, min 3).
- **P11 (19):** 23–25 Dec (3 n, £729, min 2); 3–18 Jan (16 n, £2,424).
- **P13 (16):** 3–18 Jan (16 n, £2,681 on 3064856 / £2,743 on 3090701, min 2/3).
- **P05 (10):** 21 Dec (£2,070, min 1); 29 Dec (£2,390, min 1); 4–11 Jan (8 n, £3,370).
- **P20 (9):** 26 Dec (£514, min 1); 3–7 Jan (5 n, £1,135, min 2); 16–18 Jan (3 n, £699, min 3).
- **P06 (3):** 24–26 Dec (£1,142, exact-only).
- **P12:** 0 handback-aware. Continuing adds 21: 20–27 Dec (8 n, £2,038, min 3 on 20–22 Dec) and 6–18 Jan (13 n, £2,496).
- **Check:** 30 + 19 + 19 + 16 + 10 + 9 + 3 = **106 = 195 − 89**; 106 + 21 = **127 = 225 − 98**. These are list prices, not lost revenue.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room = Smoobu basePrice (live GET with price elements, 20 Dec). No record created or cancelled on any of the three since 19 Dec; one Scott Ellis record touched (see above).
- **Scott Ellis:** next 30 (20 Dec–18 Jan) **24 booked / 0 blocked / 6 open = 80.0%, £5,579.65** (19 Dec 23/30 = 76.7%, £5,397.33). 19 Dec open lapsed; 18 Jan entered booked (+£182.32, Booking.com 3–24 Jan stay). Next 60 29/60 = 48.3%, £6,491.24 (unchanged). Open: 20 Dec (orphan), 29 Dec–2 Jan (min 4/4/3/2/2), then from 24 Jan.
- **EW13:** next 30 **20/30 = 66.7%, £2,706.17** (19 Dec 20/30, £2,744.06). 19 Dec booked left (−£159.36); 18 Jan booked entered (+£121.47). Next 60 40/60 = 66.7%, £5,135.52 (19 Dec 41/60, £5,294.88). Open 20–28 Dec (min 2–6) and 3 Jan.
- **EW19:** next 30 **27/30 = 90.0%, £3,782.91** (19 Dec 26/30 = 86.7%, £3,653.97). 19 Dec open lapsed; 18 Jan booked entered (+£128.94). Next 60 57/60 = 95.0%, £7,651.06 (19 Dec 56/60). Open 20–21 Dec and 30 Dec.
- **SEG / EW19 `occupancy_next_7` rises (pl_kpis.csv) are the window rolling, not new bookings.**
  - SEG 0.57 → 0.71 and EW19 0.43 → 0.57; EW13 fell 0.29 → 0.14.
  - Smoobu nights reproduce all six values exactly if PriceLabs' 7-day window starts the day before the snapshot date. On 19 Dec that is 18–24 Dec: SEG 4/7, EW19 3/7, EW13 2/7. On 20 Dec it is 19–25 Dec: SEG 5/7, EW19 4/7, EW13 1/7.
  - The gain is 25 Dec (SEG and EW19 booked) entering while 18 Dec (open on SEG and EW19) left. EW13 lost booked 18 Dec, and 25 Dec is open there.
  - Smoobu has no new record on the three units, and PriceLabs `get_pms_reservations` (booked 19–20 Dec) returned 0 rows.
  - `occupancy_next_30` follows the same rule: SEG 0.77 = 23/30 on 19 Dec–17 Jan.

### Notes for Corentin (confirm or revert, not new proposals)
1. **P12 (handback day 17, a-p12-handback-0412):** still no handback block in Smoobu. 20–27 Dec (£2,038) and 6–18 Jan (£2,496) remain on sale. Min stay on 20–22 Dec went 2 → 3 overnight, by an unknown hand.
2. **Scott Ellis 20 Dec (t-seg-bcom-1812):** 19 Dec lapsed unsold. 20 Dec is an unsellable single night at min 2 (£283).
3. **P04 20–23 Dec (a-p04-dec-0912 / t-p04-xmas-1711):** still open. 20–21 Dec now min 3 at £153 / £153 (min 2 at £159 / £158 yesterday). Author NOT CHECKED.
4. **P20 27 Dec–3 Jan (t-p20-cxltext-1912):** unchanged; the stay's status on Airbnb is NOT CHECKED (7 n / £1,803.78 in next 30).
5. **P01:** tonight, its last managed night, is blocked (t-p01-1820block); it ends with no further stays.

Data gaps:
- **STLY:** none for P01, P04, P05, P06, P14, P20 (pace UNKNOWN); incomplete for P11 and P13 (Smoobu history from Dec 2025). P02 blocked on purpose.
- **P20 27 Dec–3 Jan status on Airbnb:** NOT CHECKED. What the 19 Dec 18:37 (P20 19–26 Dec) and 21:11 (Scott Ellis 21–26 Dec) modifications changed: NOT CHECKED (no field change in the GET payload).
- **Author of the P04 / P12 min-stay 2 → 3 changes:** NOT CHECKED (PriceLabs auditor).
- **Scott Ellis and P12 channel visibility** (Booking.com / Airbnb / Vrbo): NOT CHECKED.
- **kpi_pack limits:** `forward_occ_30` starts 21 Dec, excludes tonight, counts blocked nights and is null for P01, P08–P10, P12. P12 views are mixed (forward handback-aware; last 30 / pace / profile continuing). `pickup_7d` counts confirmed bookings only, with no cancellation netting. P03 is not in Smoobu; P04 `last365` is null; P15–P19 are not mapped. `missing` = market, comps and channel_checks empty, so ARI/RGI and price percentiles are UNKNOWN for every unit.
- **prices.csv starts 21 Dec:** tonight's (20 Dec) state and price come from the Smoobu live pull only.
- **Smoobu pagination:** the full pull missed 1 record and duplicated 2 ids (24th day); month pulls recovered it; all outside every window.
- **Smoobu clock offset:** NOT RESOLVED (times quoted as Smoobu shows them).
- **Revenue scope:** room only; Booking.com room revenue includes VAT. Lapsed and gap values are list prices, not lost revenue.
