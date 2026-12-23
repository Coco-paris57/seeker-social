## Occupancy & performance

**Portfolio, last 30 nights (23 Nov–22 Dec 2026), 14 units with Smoobu history:** 154 n, £34,105.42, occupancy 36.7%, ADR £221.46, RevPAR £81.20 (`reports/2026-12-23/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). 22 Dec: 154 n / £33,772.77 / 36.7% / £80.41.
- **The change comes only from the window rolling forward.** 22 Nov left: 6 booked nights, £1,328.26 (P01 £152.13, P04 £122.40, P05 £621.47, P09 £102.71, P12 £202.47, P13 £127.08). 22 Dec entered: 6 booked nights, £1,660.91 (P04 £114.49, P05 £646.85, P06 £253.37, P11 £274.05, P13 £168.15, P20 £204.00). 154 − 6 + 6 = **154**; £33,772.77 − £1,328.26 + £1,660.91 = **£34,105.42** (exact). P14 22 Dec (£565) and continuing P12 22 Dec lapsed unsold.

**Last 365 nights (23 Dec 2025–22 Dec 2026):** 2,321 n, £437,688.32, occupancy 48.9%, ADR £188.58, RevPAR £92.24 (kpi_pack `portfolio_last365`; P04 null in the pack, so its nights are not counted). 22 Dec 2025 left: 3 n / £582.95 (P11 £167.80, P12 £233.22, P13 £181.93). 22 Dec 2026 entered: 5 n / £1,546.42 (not counting P04). 2,319 − 3 + 5 = 2,321; £436,724.85 − £582.95 + £1,546.42 = £437,688.32 (exact).
- Per unit (kpi_pack `last365`, nights / occupancy / ADR): P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P05 246 / 67.4% / £388.30; P06 162 / 44.4% / £233.63; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P11 305 / 83.6% / £176.01; P12 282 / 77.3% / £196.05; P13 313 / 85.8% / £156.48; P14 10 / 2.7% / £409.84; P20 51 / 14.0% / £183.51 (in Smoobu only since Oct 2026). UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2026-12-23/` (reservations.csv 722 rows, prices.csv, pl_kpis.csv), diffed against `data/snapshots/2026-12-22/reservations.csv`.
- Live Smoobu GETs (read-only), pulled **23 Dec 06:58:39Z**:
  - `/api/reservations` 2025-10-01..2027-05-30: full pull 927 rows / 924 ids, month pulls added 3 ids and missed 1, union **927 = 22 Dec's 927**. The pagination fault is now on day 27.
  - `/api/rates` 22 Dec–21 Feb (18 apartments).
  - Per-unit reservations with price elements for Scott Ellis, EW13 and EW19.
  - Guest, reference and party-size fields were dropped.
- One PriceLabs call, `get_pms_reservations` (Smoobu, booked 22–23 Dec): **0 rows**.
- Scratch files: `/tmp/claude-0/s/091863761857/scratchpad/occupancy23/`.

### What changed since 22 Dec 06:56Z (whole Smoobu account)
- **Pickup since 22 Dec: zero, confirmed three ways.**
  - reservations.csv: no new row.
  - Live Smoobu: no new id; the newest `created-at` is still 21 Dec 13:03, the P11 1–7 Feb booking.
  - PriceLabs: 0 bookings made 22–23 Dec.
  - No cancellation, and no new block. Scott Ellis / EW13 / EW19 record counts are unchanged.
- **reservations.csv diff:** −1 row only. The P02 Airbnb 16–22 Dec 2025 stay (6 n, £649.60) aged out. Its last night (21 Dec 2025) was already outside the 365-day window, so it has no KPI effect. It does change P02's booking profile: 65 → 64 bookings, Airbnb 54.9 → 54.1%, Booking.com 41.8 → 42.5%, Direct 3.3 → 3.4%. 723 → 722 rows.
- **Record touched, no field change:** P11 Booking.com 26 Dec–3 Jan. `modifiedAt` moved from 21 Sep 12:47:40 to **22 Dec 20:52:12** (Smoobu clock). Dates, type, channel and price (£2,393.84) are unchanged. What changed is NOT CHECKED. This is the third record in three days touched with no visible change (after P13 22–27 Dec and P05 12–21 Jan).
- **Availability and min-stay changes on open nights 23 Dec–20 Feb:** none on any unit, mapped or unmapped.
- **Smoobu list prices on open nights present in both pulls** (not a recommendation). Most moves line up with the 22 Dec 18:38–18:52Z push wave; who did it is a question for the PriceLabs auditor.

  | Unit | Change | Open nights | Largest moves |
  |---|---|---|---|
  | P04 | +£76 | 48 | 6 Jan £116 → £146; 20 Feb £202 → £172 |
  | 3090701 / 3064856 (P13) | +£66 / +£31 | 49 / 49 | spread, none ≥ £10 |
  | P12 | +£62 | 51 | 7 Jan £191 → £210; 22 Jan £212 → £202 |
  | Scott Ellis | +£31 | 33 | NYE 29 Dec–2 Jan £3,040 → **£3,043** (669/656/674/525/519) |
  | EW19 | +£1 | 1 | 30 Dec £325 → £326 |
  | P14 | 0 | 60 | — |
  | P06 | −£1 | 3 | 24–26 Dec £1,096 → £1,095 |
  | EW13 | −£3 | 20 | spread; 23 Dec £183 → £184 |
  | P20 | −£9 | 34 | 4 Jan £227 → £245; 21 Jan £221 → £242; 20 Feb £263 → £232 |
  | P05 | −£62 | 31 | 29 Dec blocker £2,198 → £2,181 |
  | **P11** | **−£88** | 46 | **23–25 Dec £698 → £664** (230/230/238 → 219/218/227); 21 Jan £186 → £165; 20 Feb £255 → £227; 6 Jan £143 → £161 |

### Did Eagle Wharf 13 and Eagle Wharf 19 sell 22 Dec? Is EW13 23 Dec still unsold? (Smoobu GET only)
- **EW13 22 Dec: did not sell.** No reservation or block covers it. Stored state at 23 Dec 06:58Z was **£190, min 3, available**; at 22 Dec 06:56Z it was £179, min 3. The price rose during the day, but the night stayed unsold. pl_kpis (23 Dec) `occupancy_next_7` EW13 is 0.0.
- **EW13 23 Dec (tonight): still unsold**, at **£184, min 3** (22 Dec: £183, min 3). The 23–28 Dec run is open: 6 n, £1,365 (184/220/222/229/237/273), min 3/3/3/3/2/2, before the 29 Dec arrival. Neither the a-eaglewharf-0212 / a-reyhan-2112 min 2 on 22–26 Dec nor min 1 on 28 Dec is in Smoobu.
- **EW19 22 Dec: sold, but it was already booked.** The night is covered by the Airbnb 22–30 Dec stay, created 6 Dec, which checked in 22 Dec. It was never an open night, so this is not pickup. EW19 23 Dec is also inside that stay.
- Scott Ellis 22 and 23 Dec are booked (Airbnb 21–26 Dec).

### Forward occupancy (Smoobu 23 Dec 06:58Z; handback-aware per policy; blocked nights excluded)
Next 30 = 23 Dec–21 Jan; next 60 = 23 Dec–20 Feb.

| View | Next 30 | 22 Dec | Next 60 | 22 Dec |
|---|---|---|---|---|
| **Handback-aware** | **78/191 = 40.8%, £21,101.21; ADR £270.53, RevPAR £110.48** | 84/192 = 43.8%, £22,762.13 | **100/371 = 27.0%, £25,718.56; ADR £257.19, RevPAR £69.32** | 106/372 = 28.5%, £27,379.48 |
| Continuing (P12 after 13 Dec counted) | 87/221 = 39.4%, £22,954.28; ADR £263.84, RevPAR £103.87 | 93/222 = 41.9%, £24,615.20 | 109/431 = 25.3%, £27,571.63; ADR £252.95, RevPAR £63.97 | 115/432 = 26.6%, £29,232.55 |

**Reconciliation (exact):**
- 22 Dec left the window: 6 booked nights (£1,660.92) plus 1 open night (P14).
- 21 Jan entered: 0 booked plus 6 open (P04, P05, P11, P13, P14, P20; P06 is blocked).
- Next 30: 84 − 6 + 0 = **78**; 192 − 7 + 6 = **191**; £22,762.13 − £1,660.92 = **£21,101.21**.
- Next 60: 20 Feb entered with 0 booked and 6 open, so 106 − 6 = **100**, 372 − 7 + 6 = **371**, and £27,379.48 − £1,660.92 = **£25,718.56**.
- Continuing minus handback-aware = P12 only (+9 n / +30 inv / +£1,853.07).

| Ref | Next 30 booked / occ / revenue / ADR / RevPAR | Next 60 booked / occ / revenue | Δ next 30 vs 22 Dec |
|---|---|---|---|
| P04 | **12/30 = 40.0%** / £1,536.24 / £128.02 / £51.21 | 12/60 = 20.0% / £1,536.24 | −1 / −£114.49 (roll) |
| P05 | 20/30 = 66.7% / £8,987.54 / £449.38 / £299.58 | 29/60 = 48.3% / £11,795.06 | −1 / −£646.85 (roll) |
| P06 | 9/12 = 75.0% of non-blocked nights (blocked from 4 Jan) / £2,338.37 / £259.82 / £194.86 | 9/12 / £2,338.37 | −1 / −£253.37 (roll) |
| P11 | **8/30 = 26.7%** / £2,244.84 / £280.61 / £74.83 | **14/60 = 23.3%** / £3,079.31 | −1 / −£274.05 (roll) |
| P12 | no inventory (continuing 9/30 = 30.0% / £1,853.07 / £205.90 / £61.77) | 0 (continuing 9/60 = 15.0%) | 0 |
| P13 | **11/30 = 36.7%** / £2,438.60 / £221.69 / £81.29 | 11/60 = 18.3% / £2,438.60 | −1 / −£168.15 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| P20 | 18/29 = 62.1% (26 Dec blocked) / £3,555.62 / £197.53 / £122.61 | 25/59 = 42.4% / £4,530.98 | −1 / −£204.00 (roll) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total** | **78/191 = 40.8% / £21,101.21** | **100/371 = 27.0% / £25,718.56** | −6 n / −£1,660.92 |

kpi_pack `forward_occ_30` (blocked nights in the denominator, pack window): P04 0.379, P05 0.655, P06 0.276 (0.728 excluding blocks), P11 0.276, P13 0.345, P20 0.586 (0.607 excluding blocks). PriceLabs `market_occ_30`: P04 21%, P05 40%, P06 39%, P11 35%, P12 34%, P13 32%, P14 29%, P20 30%.

### Pickup, net of cancellations
- **Since 22 Dec 06:56Z: 0 bookings / 0 n / £0, mapped and unmapped**, with no cancellation. Smoobu (live and CSV) and PriceLabs agree.
- **7 days, made 17–23 Dec, mapped:** gross 2 bookings / 9 n / £1,177.95: P04 Airbnb 21–24 Dec (made 20 Dec, 3 n, £343.48) and P11 Booking.com 1–7 Feb (made 21 Dec, 6 n, £834.47). Both are confirmed and match kpi_pack `pickup_7d`.
  - One cancellation falls in the window: P12 Booking.com 20–28 Dec (made 15 Dec, cancelled 17 Dec 05:37:57 Smoobu clock), −8 n / −£1,498.33. It counts in the continuing view only.
  - **Net: handback-aware +9 n / +£1,177.95; continuing +1 n / −£320.38.** Same as 22 Dec.
- **Unmapped, made 17–23 Dec:** +87 n / +£10,956.16 (EW13 4 Jan–8 Feb 35 n £4,251.36 and EW19 31 Dec–21 Feb 52 n £6,704.80, both made 17 Dec). Unchanged; both leave the 7-day window tomorrow.

### Pace vs STLY
Source: kpi_pack. The 30-day window is 23 Dec–21 Jan; the 90-day window starts 23 Dec. STLY is the same dates last year as booked by 23 Dec 2025.
- **No STLY, so pace is UNKNOWN:** P01, P04, P05, P06, P14, P20 and the three unmapped units (their first Smoobu bookings are after 23 Dec 2025). P05 / P06 / P20 have 0 STLY nights in the pack.
- **P11:** `pace_30` 8 n / £2,244.84 vs 26 n / £3,961.18 = **−18 n / −£1,716.34 / −43.3%** (22 Dec: −16 n / −34.8%). `pace_90` 14 / £3,079.31 vs 37 / £5,602.75 = **−23 n / −£2,523.44 / −45.0%** (22 Dec: −39.1%).
  - **Our books did not drop; most of the move is in STLY.** Our side lost the booked 22 Dec night (−£274.05). On the STLY side, 22 Dec 2025 left (£167.80) and **24–25 Dec 2025 entered (2 n, £264.62, booked 23 Dec 2025, lead 1)**, because the STLY cut-off moved to 23 Dec 2025.
  - STLY is incomplete (history from Dec 2025).
- **P12 (continuing):** `pace_30` 9 / £1,853.07 vs 18 / £3,615.29 = −9 n / −48.7%. In STLY, 22 Dec 2025 left (£233.22) and 21 Jan 2026 entered (£137.97). `pace_90` 9 vs 39 / £6,531.27 = −30 n / −71.6%.
- **P13:** `pace_30` 11 n / £2,438.60 vs 14 n / £2,261.09 = **−3 n / +£177.51 / +7.9%** (22 Dec: +6.7%). Our booked 22 Dec night left (£168.15) and STLY 22 Dec 2025 left (£181.93). `pace_90` is the same. STLY is incomplete.
- P02: blocked on purpose, not assessed (kpi_pack STLY 6 n / £715.78 on 30 days).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): running effect, recomputed on 23 Dec files
**Method (same as 22 Dec):**
- Stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` comes from the 23 Dec reservations.csv joined to the 23 Dec Smoobu pull (722 of 722 rows matched).
- Cumulative.
- Handback-aware counts only nights up to each unit's policy handback date.

**Results:**
- **Raised group: continuing +88 n / +£20,626.45; handback-aware +78 n / +£18,584.35.**
- Like-for-like, excluding the P06 stays on reopened nights (34 n / £7,955.67): handback-aware +44 n / +£10,628.68; continuing +54 n / +£12,670.78.
- **Change since 22 Dec: none in any group** (no booking or cancellation). The last raised-group booking is still P11 1–7 Feb (21 Dec).

| Unit | Net since 18 Oct (23 Dec) | Change vs 22 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none; handed back after 20 Dec |
| P05 | +27 / +£8,580.95 (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | none |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | +3 / −£693.08 (made 49 / £8,299.06, cancelled 46 / £8,992.14) | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Comparison groups (unchanged):** P04 +60 / +£7,438.41; P13 +31 / +£4,992.51; unraised (P02, P08, P10, P14, P20) +70 / +£12,699.57 (P20 +61 / +£11,497.97, P08 +9 / +£1,201.60).
- **Same-length window before (context only).** Gross bookings by `booked_on`, current status, 65 days each:

  | Group | 19 Oct–22 Dec: made | still confirmed | 15 Aug–18 Oct: made | still confirmed |
  |---|---|---|---|---|
  | Raised group | 44 bookings / 196 n / £42,215.26 | 30 / 137 n / £29,657.69 | 89 / 510 n / £108,589.53 | 67 / 368 n / £81,411.65 |
  | P13 | 48 n / £7,953.31 | — | 69 n / £10,492.45 | — |
  | Unraised | 82 n / £14,971.33 | — | 194 n / £24,941.62 | — |

  - Both windows are one day longer than on 22 Dec, but every figure is identical: no booking was made on 22 Dec or 15 Aug.
  - P04 had no bookings before (not yet in Smoobu).
  - These figures are not handback-aware, and the two windows sell different stay seasons, so this does not isolate the price rise.

### Per-property table
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (23 Nov–22 Dec).
- Fwd occ30: Smoobu 23 Dec 06:58Z, 23 Dec–21 Jan, non-blocked nights, handback-aware; PriceLabs `market_occ_30` in brackets.
- Pace30: kpi_pack `pace_30`.
- Pickup: made 17–23 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 23.3% | £152.13 | £35.50 | no inventory (29%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (35%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (43%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 66.7%† | £128.53† | £85.69† | **40.0% 12/30** (21%) | UNKNOWN: no STLY | +3 / +£343.48 | **Soft** |
| P05 | St John's Wood | 70.0% | £523.59 | £366.51 | 66.7% 20/30 (40%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 70.0% | £226.69 | £158.68 | 75.0% 9/12 non-blocked (39%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (25%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (40%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 13.3% | £102.71 | £13.69 | handed back (30%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (27%) | — | 0 | Not classified: handed back |
| P11 | Camden | 60.0% | £181.13 | £108.68 | **26.7% 8/30** (35%) | **−18 n / −£1,716.34 / −43.3%** (STLY incomplete) | +6 / +£834.47 | **Soft** |
| P12 | Mile End | 56.7% | £208.21 | £117.99 | no inventory; continuing **30.0% 9/30** (34%) | continuing −9 n / −£1,762.22 / −48.7% | 0 (continuing −8 / −£1,498.33) | Not classified: handed back / **Soft** (continuing) |
| P13 | Shepherd's Bush (one flat) | 76.7% | £131.49 | £100.81 | **36.7% 11/30** (32%) | −3 n / +£177.51 / +7.9% (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (29%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 76.7% | £194.73 | £149.30 | 62.1% 18/29 (30%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| SEG | Scott Ellis Gardens (unmapped) | 40.0% 2/5 non-blocked‡ | £296.35‡ | £118.54‡ | 83.3% 25/30 (36%) | UNKNOWN | 0 | Unclassifiable (60–85%, no STLY) |
| EW13 | Eagle Wharf 13 (unmapped) | 43.5% 10/23‡ | £147.31‡ | £64.05‡ | 76.7% 23/30 (40%) | UNKNOWN | +35 n / +£4,251.36 (made 17 Dec) | Unclassifiable (60–85%, no STLY) |
| EW19 | Eagle Wharf 19 (unmapped) | 30.4% 7/23‡ | £150.94‡ | £45.94‡ | **96.7% 29/30** (40%) | UNKNOWN | +52 n / +£6,704.80 (made 17 Dec) | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (23 Nov–22 Dec) are computed here from the live Smoobu GET (basePrice), with pre-launch blocks excluded from inventory (SEG 25, EW13 7, EW19 7 blocked nights). They are not in kpi_pack. PriceLabs `adr_past_30` reads: SEG 296, EW13 147, EW19 148.

**Classes (mapped, handback-aware):**
- Compressed 0; On track 0.
- Soft 4: P04, P11, P13, P14.
- Unclassifiable 8: P05, P06, P15–P19, P20.
- Not classified 8: P01, P02, P03, P07, P08, P09, P10, P12.

**No class has changed since 22 Dec.**
- P13 is Soft on occupancy (36.7% < 60%). Its +7.9% pace would read On track, but STLY is incomplete, so pace is not used.
- EW19's 96.7% rests on the 52-night stay sold at 0.68 of the PriceLabs price (t-ew-longstay-1812).

**Booking profile** (kpi_pack, confirmed bookings, last 365 days; median lead / median LOS / channel revenue share):
- **P02 changed** because of the aged-out stay: 64 bookings / 38 d / 4 / Airbnb 54.1%, Booking.com 42.5%, Direct 3.4%.
- Unchanged:

  | Ref | Bookings | Median lead | Median LOS | Channel revenue share |
  |---|---|---|---|---|
  | P11 | 74 | 28 d | 4 | Booking.com 55.8%, Airbnb 42.3%, Agoda 1.9% |
  | P12 | 71 | 29 d | 4 | Booking.com 89.1%, Airbnb 10.9% |
  | P04 | 11 | 8 d | 3 | Airbnb 83.2%, Booking.com 16.8% |
  | P05 | 64 | 44 d | 4 | Airbnb 100% |
  | P06 | 39 | 12 d | 4 | Airbnb 73.8%, Booking.com 26.2% |
  | P13 | 86 | 22 d | 3 | Booking.com 50.7%, Airbnb 48.4%, Agoda 0.9% |
  | P20 | 13 | 9 d | 7 | Airbnb 100% |
  | P01 | 20 | 15 d | 5 | Airbnb 79.9% |
  | P14 | 1 | 57 d | 10 | — |

### Orphan gaps (Smoobu `/api/rates` 23 Dec 06:58Z; P13 read as one calendar)
- **Next 30 (23 Dec–21 Jan): 0 orphan nights** (no open run shorter than its min stay between two bookings) on any mapped or unmapped unit, in either P12 view.
- **Next 60: also 0.** EW19 21 Feb is flagged only because it is the last day of the rates pull; it is beyond the window.
- **P11 30–31 Jan is not an orphan by the strict test.** It is the tail of one 29-night open run (3–31 Jan) ending at the 1 Feb check-in. Both nights are **unsellable as arrival dates**: 30 Jan (£214, min 3, 2 nights to the check-in) and 31 Jan (£171, min 3, 1 night). They can only sell inside a stay arriving on or before 29 Jan. On 22 Dec they were £216 / £173. The proposed 30 Jan min 2 / 31 Jan min 1 (a-reyhan-2112, t-gapfill-2012) is **not applied** (both still min 3).
- **Other last nights unsellable as an arrival, next 60** (night, min, nights to the next check-in, list price):

  | Unit | Night | Min | Nights to next check-in | List price |
  |---|---|---|---|---|
  | P11 | 25 Dec | 2 | 1 | £227 |
  | P06 | 26 Dec | 2 | 1 | £383 |
  | EW13 | 28 Dec | 2 | 1 | £273 |
  | P12 (continuing) | 27 Dec | 2 | 1 | £290 |
  | SEG | 2 Jan | 2 | 1 | £519 |
  | P20 | 7 Jan | 2 | 1 | £224 |
  | P05 | 11 Jan | 2 | 1 | £396 |
  | P05 | 27 Jan | 3 | 2 | £350 |
  | P05 | 28 Jan | 3 | 1 | £363 |
  | P20 | 30 Jan | 2 | 1 | £238 |
  | P05 | 5 Feb | 2 | 1 | £417 |

  All are the same as on 22 Dec apart from price.
- **Single bookable nights (min 1):** P05 29 Dec (£2,181, the +300% blocker, a-reyhan-0912); EW19 30 Dec (£326); EW13 3 Jan (£183).
- **Exact-only runs:** P06 24–26 Dec (min 3/2/2, £1,095); P11 23–25 Dec (min 2, £664).

### Gaps to fill: open nights, next 30 (23 Dec–21 Jan; Smoobu list prices, not lost revenue)
**113 nights handback-aware; 134 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | £565 every night, £16,950 (special setup: numbers only) |
| P11 | 22 | 23–25 Dec (3 n, £664, min 2; tonight £219); 3–21 Jan (19 n, £2,965) |
| P13 | 19 | 3–21 Jan (£3,175 on 3064856 / £3,231 on 3090701) |
| P04 | 18 | 4–21 Jan (£2,256, min 3) |
| P20 | 11 | 3–7 Jan (5 n, £1,151, min 2); 16–21 Jan (6 n, £1,418, min 3) |
| P05 | 10 | 29 Dec (£2,181, min 1); 4–11 Jan (8 n, £3,172); 21 Jan (£396, first night of the 21–28 Jan run) |
| P06 | 3 | 24–26 Dec (£1,095, exact-only) |
| P12, continuing only | 21 | 23–27 Dec (5 n, £1,368, min 3/3/3/2/2; tonight £263); 6–21 Jan (16 n, £3,090) |

- **Check:** 30 + 22 + 19 + 18 + 11 + 10 + 3 = **113 = 191 − 78**; 113 + 21 = **134 = 221 − 87**.
- **Unmapped:** Scott Ellis 29 Dec–2 Jan (5 n, £3,043, min 4/4/3/2/2); EW13 23–28 Dec (6 n, £1,365) and 3 Jan (£183); EW19 30 Dec (£326).
- **Lapsed unsold 22 Dec:** P14 £565 (min 3); EW13 (stored £190 at 06:58Z, £179 at 22 Dec 06:56Z); continuing P12 (stored £150 now, £209 at 22 Dec 06:56Z).

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET). No record was created or cancelled since 22 Dec.

| Unit | Next 30 (23 Dec–21 Jan) | 22 Dec | Next 60 (23 Dec–20 Feb) | Window roll |
|---|---|---|---|---|
| Scott Ellis | **25/30 = 83.3%, £5,533.90** (ADR £221.36, RevPAR £184.46) | 25/30, £5,647.93 | 27/60 = 45.0%, £5,898.54 | 22 Dec booked left (−£296.35); 21 Jan booked entered (+£182.32) |
| EW13 | **23/30 = 76.7%, £3,070.57** (ADR £133.50, RevPAR £102.35) | 22/30, £2,949.11 | 40/60 = 66.7%, £5,135.52 | 22 Dec open left; 21 Jan booked entered (+£121.47) |
| EW19 | **29/30 = 96.7%, £4,003.09** (ADR £138.04, RevPAR £133.44) | 29/30, £4,040.79 | 59/60 = 98.3%, £7,871.25 | 22 Dec booked left (−£166.64); 21 Jan booked entered (+£128.94) |

pl_kpis.csv (23 Dec) `occupancy_next_30` agrees: SEG 0.83, EW13 0.73, EW19 0.97. `occupancy_next_7`: SEG 1.0, EW13 0.0, EW19 1.0.

### Status of items from yesterday's top 5 (occupancy data only)
1. **EW13** 22 Dec 0% / 22–26 Dec min 2 / 28 Dec min 1: **not applied**. 22 Dec lapsed unsold; 23–26 Dec are still min 3 and 28 Dec min 2. **P11** 30 Jan min 2 / 31 Jan min 1: **not applied** (min 3 / 3).
2. Reyhan's reverts (a-reyhan-2112 / a-reyhan-2012): not visible as min-stay changes in Smoobu. Price-level checks are for the PriceLabs auditor (NOT CHECKED here).
3. **P12** (a-p12-handback-0412) is still on sale: 23–27 Dec and 6–21 Jan are open. P12 2–3 Jan is booked in Smoobu; the 1455 offer is NOT CHECKED here. **P06** (a-p06-reopen-0912): the Smoobu block from 4 Jan is unchanged, and 24–26 Dec is open at £1,095. P13 Monthly discounts: NOT CHECKED here.
4. **SEG NYE revert** (t-scott-ellis-2011): **not done**. 29 Dec–2 Jan is £3,043 (669/656/674/525/519) against the ≈ £3,157 target.
5. Discount reverts on P04 / SEG / P20 / P11 / P13 / P05: NOT CHECKED here (comp and PriceLabs agents).

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, Scott Ellis, EW13 or EW19, so their pace is UNKNOWN. It is incomplete for P11, P12 and P13 (Smoobu history from Dec 2025).
- The kpi_pack STLY cut-off includes bookings made on the same day last year (23 Dec 2025), while our books run to the pull time. This moved P11 pace from −34.8% to −43.3% (STLY gained 24–25 Dec 2025, booked 23 Dec 2025).
- Records touched with no visible change: P11 26 Dec–3 Jan (22 Dec 20:52), P05 12–21 Jan (22 Dec 02:04) and P13 22–27 Dec (21 Dec 16:08). What changed is NOT CHECKED.
- Authors of the 22 Dec price moves (P11 23–25 Dec −£34, P04 +£76, P12 +£62) are NOT CHECKED. That is for the PriceLabs auditor.
- kpi_pack:
  - P04 `last365` is null; P03 is not in Smoobu; P15–P19 are not mapped.
  - Market, comps and channel_checks are listed as `missing` (empty), so ARI/RGI and price percentiles are UNKNOWN.
  - `pickup_7d` counts confirmed bookings only.
  - `forward_occ_30` counts blocked nights.
  - The unmapped units are not in the pack; their last 30 is computed here from Smoobu.
- Stored state of past nights (22 Dec) comes from a Smoobu rates GET after the fact (P12 22 Dec £209 → £150; EW13 £179 → £190).
- Smoobu pagination fault (day 27): the full pull missed 3 ids and duplicated 3; the month pulls recovered them (all outside every window).
- Revenue scope: room only; Booking.com room revenue includes VAT. Open and lapsed values are list prices, not lost revenue.
