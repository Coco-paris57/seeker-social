## Occupancy & performance

**Portfolio, last 30 nights (24 Nov–23 Dec 2026), 14 units with Smoobu history:** 153 n, £34,164.01, occupancy 36.4%, ADR £223.29, RevPAR £81.34 (`reports/2026-12-24/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). On 23 Dec it was 154 n / £34,105.42 / 36.7% / £81.20.
- **The change comes only from the window rolling forward.** 23 Nov left: 6 n, £1,328.26 (P01 £152.13, P04 £122.40, P05 £621.47, P09 £102.71, P12 £202.47, P13 £127.08). 23 Dec entered: 5 n, £1,386.86 (P04 £114.49, P05 £646.85, P06 £253.37, P13 £168.15, P20 £204.00). 154 − 6 + 5 = **153**; £34,105.42 − £1,328.26 + £1,386.86 = £34,164.02 (pack £34,164.01, a 1p rounding difference).
- Four nights lapsed unsold on 23 Dec. Prices are as stored at the 23 Dec pull: P11 £219, P14 £565, EW13 £184, and P12 £263 (continuing view only).

**Last 365 nights (24 Dec 2025–23 Dec 2026):** 2,323 n, £438,545.53, occupancy 49.0%, ADR £188.78, RevPAR £92.42 (kpi_pack `portfolio_last365`; P04 is null in the pack, so its nights are not counted).
- 23 Dec 2025 left: 2 n / £415.15 (P12 £233.22, P13 £181.93). 23 Dec 2026 entered, excluding P04: 4 n / £1,272.37.
- 2,321 − 2 + 4 = 2,323; £437,688.32 − £415.15 + £1,272.37 = £438,545.54 (1p rounding).
- Per unit (kpi_pack `last365`, nights / occupancy / ADR): P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P05 **247** / 67.7% / £389.35; P06 **163** / 44.7% / £233.75; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P11 305 / 83.6% / £176.01; P12 **281** / 77.0% / £195.92; P13 313 / 85.8% / £156.43; P14 10 / 2.7% / £409.84; P20 **52** / 14.2% / £183.91.
- UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2026-12-24/` (reservations.csv 721 rows, prices.csv, pl_kpis.csv, raw/), diffed against `data/snapshots/2026-12-23/`.
- Live Smoobu GETs (read-only), pulled **24 Dec 06:56:51Z**:
  - `/api/reservations` 2025-10-01..2027-05-30: full pull 927 rows / 924 ids. The month pulls added 3 ids and missed 1, so the union is **927, the same as 23 Dec**. The pagination fault is now on day 28.
  - `/api/rates` 23 Dec–22 Feb (18 apartments).
  - Per-unit reservations with price elements for Scott Ellis, EW13 and EW19.
  - Guest, reference and party-size fields were dropped.
- One PriceLabs call, `get_pms_reservations` (Smoobu, booked 23–24 Dec): **0 rows**.
- Scratch files: `/tmp/claude-0/s/091863761857/scratchpad/occupancy24/`.

### What changed since 23 Dec 06:58Z (whole Smoobu account)
- **Pickup since 23 Dec: zero, confirmed three ways.** reservations.csv has no new row. Live Smoobu has no new id (the newest `created-at` is still 21 Dec 13:03, P11 1–7 Feb). PriceLabs shows 0 bookings made 23–24 Dec. There was no cancellation. Scott Ellis / EW13 / EW19 record counts are unchanged (4 / 4 / 3).
- **reservations.csv diff:** −1 row only. The P11 Airbnb 19–23 Dec 2025 stay (4 n, £671.20) aged out. Its last night (22 Dec 2025) was already outside the 365-day window, so it has no KPI effect. It does change P11's booking profile: 74 → 73 bookings, Booking.com 55.8 → 56.4%, Airbnb 42.3 → 41.6%, Agoda 1.9%.
- **NEW: the P06 Marylebone Smoobu block was shortened.** The "Blocked channel" record on 3288517 (created 13 Jun 2026) now starts on **31 Jan 2027 instead of 4 Jan**. `modifiedAt` is **23 Dec 16:33:57** (Smoobu clock). Who changed it is NOT CHECKED: Smoobu GET returns no author.
  - **This opens 4–30 Jan: 27 nights, £7,738 list (Smoobu), min 3–4.**
  - The same day, P06 24 Dec moved from min 3 / £351 to **min 2 / £310**, and 25 Dec from £361 to £320.
  - **PriceLabs has not picked up the opening.** In `raw/prices_3288517.json` (last refresh 23 Dec 21:02:40Z), 4–30 Jan have `user_price` −1 with no Booked or Blocked status, while 31 Jan onwards reads Blocked. PriceLabs `occupancy_next_30` for P06 still reads 90%.
  - Whether the channels show 4–30 Jan as bookable is NOT CHECKED.
  - Policy `intentional_blocks` lists P06 and a-p06-reopen-0912 is still unconfirmed, so this widens an unconfirmed reopening from 3 nights to 30.
- **No other availability change on any unit, mapped or unmapped. Min-stay changes on open nights:** P06 24 Dec (3 → 2); Scott Ellis 30 Dec (4 → 3); P14 21 Feb (5 → 4).
- **Smoobu list prices on open nights present in both pulls** (not a recommendation; authors are for the PriceLabs auditor):

  | Unit | Change | Open nights | Largest moves |
  |---|---|---|---|
  | **Scott Ellis** | **−£518** | 34 | **NYE 29 Dec–2 Jan £3,043 → £2,821** (669/656/674/525/519 → 608/599/579/525/510); 21 Feb £344 → £285 |
  | P20 | −£222 | 35 | 3 Jan £251 → £230; 4 Jan £245 → £226; 7 Jan £224 → £199; 22 Jan £226 → £243 |
  | P05 | −£144 | 32 | 29 Dec blocker £2,181 → £2,116; 7 Jan £396 → £373; 22 Jan £368 → £406 |
  | P12 (continuing) | −£106 | 51 | 24 Dec £268 → £233; 25 Dec £266 → £232 |
  | P11 | −£100 | 46 | 24–25 Dec £218/£227 → £205/£215; 22 Jan £203 → £179 |
  | P06 | −£81 | 3 | 24 Dec £351 → £310; 25 Dec £361 → £320 |
  | EW13 | −£57 | 20 | **24–27 Dec £908 → £842** (220/222/229/237 → 200/204/211/227) |
  | P04 | −£44 | 49 | 7 Jan £117 → £140; 21 Feb £182 → £152 |
  | 3064856 / 3090701 (P13) | −£37 / +£95 | 50 / 50 | 3090701 7 Jan £160 → £193 |
  | EW19 | +£30 | 2 | 30 Dec £326 → £316 |
  | P14 | 0 | 60 | — |

### Eagle Wharf 13 23 / 24 Dec; Scott Ellis and P05 next_7 (Smoobu GET only)
- **EW13 23 Dec: did not sell.** No reservation or block covers it. It is stored at £182, min 3, available (it was £184 min 3 at the 23 Dec pull).
- **EW13 24 Dec (tonight): unsold**, at **£200, min 3**. The open run is 24–28 Dec: 5 n, £1,121 (200/204/211/227/279), min 3/3/3/2/2, ending at the 29 Dec arrival.
- **Why EW13 next_7 moved 0% → 14%:** the window rolled forward. The value fits a PriceLabs 7-night window of 23–29 Dec. **29 Dec is the first night of the Airbnb 29 Dec–3 Jan stay, made 1 Dec**, and that 1 of 7 nights is 14%. Yesterday's window (22–28 Dec) had no booked night. **No sale.**
- **Scott Ellis next_7 100% → 86%: neither an opened night nor a cancellation.** 23–28 Dec are booked (Airbnb 21–26 Dec and 26–29 Dec, unchanged). 29 Dec, which was **already open on 23 Dec** (£669, min 4), entered the 23–29 Dec window: 6 of 7 = 86%.
- **P05 next_7 100% → 86%: same cause.** 23–28 Dec are booked. 29 Dec is the open min-1 night (the +300% gap-blocker, a-reyhan-0912; now £2,116, was £2,181 and open on 23 Dec too). It entered the window: 6/7.
- The same window fits P06 4/7 = 57% (23 Dec and 27–29 Dec booked, 24–26 Dec open). No cancellation exists in Smoobu since 20 Dec.

### Forward occupancy (Smoobu 24 Dec 06:56Z; handback-aware per policy; blocked nights excluded)
Next 30 = 24 Dec–22 Jan; next 60 = 24 Dec–21 Feb. Room revenue from reservations.csv.

| View | Next 30 | 23 Dec | Next 60 | 23 Dec |
|---|---|---|---|---|
| **Handback-aware** | **73/209 = 34.9%, £19,714.35; ADR £270.06, RevPAR £94.33** | 78/191 = 40.8%, £21,101.21 | **95/397 = 23.9%, £24,331.70; ADR £256.12, RevPAR £61.29** | 100/371 = 27.0%, £25,718.56 |
| Handback-aware, P06 at the 23 Dec block (4 Jan) | 73/190 = 38.4% | — | — | — |
| Continuing (P12 after 13 Dec counted) | 82/239 = 34.3%, £21,567.42; ADR £263.02, RevPAR £90.24 | 87/221 = 39.4%, £22,954.28 | 104/457 = 22.8%, £26,184.77; ADR £251.78, RevPAR £57.30 | 109/431 = 25.3%, £27,571.63 |

**Reconciliation (exact):**
- 23 Dec left the window: 5 booked nights (£1,386.86) plus 2 open nights (P11, P14).
- 22 Jan entered: 0 booked plus 7 open (P04, P05, P06, P11, P13, P14, P20).
- The P06 opening added 18 nights (4–21 Jan).
- Next 30: 78 − 5 = **73**; 191 − 7 + 7 + 18 = **209**; £21,101.21 − £1,386.86 = **£19,714.35**.
- Next 60: 100 − 5 = **95**; 371 − 7 + 6 (21 Feb) + 27 (P06 4–30 Jan) = **397**; £25,718.56 − £1,386.86 = **£24,331.70**.
- Continuing adds P12: 9 n / 30 inventory / £1,853.07 (P12 23 Dec lapsed open).
- **The occupancy drop is all window roll plus the P06 opening. No booking was lost.**

| Ref | Next 30 booked / occ / revenue / ADR / RevPAR | Next 60 booked / occ / revenue | Δ next 30 vs 23 Dec |
|---|---|---|---|
| P04 | **11/30 = 36.7%** / £1,421.75 / £129.25 / £47.39 | 11/60 = 18.3% / £1,421.75 | −1 n / −£114.49 (roll) |
| P05 | 19/30 = 63.3% / £8,340.69 / £438.98 / £278.02 | 28/60 = 46.7% / £11,148.21 | −1 / −£646.85 (roll) |
| P06 | **8/30 = 26.7%** / £2,085.00 / £260.62 / £69.50 (8/11 = 72.7% at the 23 Dec block) | 8/38 = 21.1% (blocked from 31 Jan) / £2,085.00 | −1 / −£253.37 (roll); +19 inventory (opening) |
| P11 | **8/30 = 26.7%** / £2,244.84 / £280.61 / £74.83 | 14/60 = 23.3% / £3,079.31 | 0 (23 Dec lapsed open) |
| P12 | no inventory (continuing 9/30 = 30.0% / £1,853.07 / £205.90 / £61.77) | 0 (continuing 9/60 = 15.0%) | 0 |
| P13 | **10/30 = 33.3%** / £2,270.45 / £227.04 / £75.68 | 10/60 = 16.7% / £2,270.45 | −1 / −£168.15 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| P20 | **17/29 = 58.6%** (26 Dec blocked) / £3,351.62 / £197.15 / £115.57 | 24/59 = 40.7% / £4,326.98 | −1 / −£204.00 (roll) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total** | **73/209 = 34.9% / £19,714.35** | **95/397 = 23.9% / £24,331.70** | −5 n / −£1,386.86 |

- kpi_pack `forward_occ_30` (pack window and denominator): P04 0.345, P05 0.621, P06 null, P11 0.276, P13 0.31, P20 0.552.
- PriceLabs `occupancy_next_30` (pl_kpis 24 Dec): P04 40%, P05 67%, P06 90% (stale, see above), P11 27%, P12 30%, P13 37%, P20 63%.
- PriceLabs `market_occupancy_next_30`: P04 21%, P05 40%, P06 38%, P11 35%, P12 34%, P13 32%, P14 29%, P20 28%, SEG 36%, EW13 39%, EW19 39%.

### Pickup, net of cancellations
- **Since 23 Dec 06:58Z: 0 bookings / 0 n / £0, mapped and unmapped.** There was no cancellation. Smoobu (live and CSV) and PriceLabs agree. This is the second day running.
- **7 days, made 18–24 Dec, mapped:** 2 bookings / 9 n / £1,177.95. These are P04 Airbnb 21–24 Dec (made 20 Dec, 3 n, £343.48) and P11 Booking.com 1–7 Feb (made 21 Dec, 6 n, £834.47). The figures match kpi_pack `pickup_7d`.
  - The P12 Booking.com 20–28 Dec cancellation (17 Dec) has **left the window**. The net is now **+9 n / +£1,177.95 in both views** (23 Dec: handback-aware +9 / +£1,177.95, continuing +1 / −£320.38).
- **Unmapped, made 18–24 Dec: 0.** The EW13 4 Jan–8 Feb and EW19 31 Dec–21 Feb long stays (made 17 Dec) have left the 7-day window.

### Pace vs STLY
Source: kpi_pack. The 30-day window is 24 Dec–22 Jan; the 90-day window starts 24 Dec. STLY is the same dates last year as booked by 24 Dec 2025.
- **No STLY, so pace is UNKNOWN:** P01, P04, P05, P06, P14, P20 and the three unmapped units.
- **P11:** `pace_30` 8 n / £2,244.84 vs 27 n / £4,074.90 = **−19 n / −44.9%** (23 Dec: −18 n / −43.3%). Our books are unchanged; STLY gained 22 Jan 2026 (£113.72, booked 19 Dec 2025). `pace_90` is unchanged: 14 / £3,079.31 vs 37 / £5,602.75 = −23 n / −45.0%.
- **P12 (continuing):** `pace_30` 9 / £1,853.07 vs 18 / £3,520.03 = −9 n / −47.4%. In STLY, 23 Dec 2025 left (£233.22) and 22 Jan 2026 entered (£137.97). `pace_90` 9 vs 38 / £6,298.04 = −29 n / −70.6%.
- **P13: pace flipped from +7.9% to −11.3%.** `pace_30` is 10 n / £2,270.45 vs 16 n / £2,559.35 = **−6 n / −£288.90 / −11.3%**, and `pace_90` is the same.
  - **The flip is mostly in STLY.** Our booked 23 Dec night left (−£168.15). STLY 23 Dec 2025 left (−£181.93) and **1–3 Jan 2026 entered (3 n, £480.18, booked 24 Dec 2025)**, because the STLY cut-off moved to 24 Dec 2025.
  - STLY is incomplete (history from Dec 2025).
- P02: blocked on purpose, not assessed (kpi_pack STLY 6 n / £715.78 on 30 days).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): running effect, recomputed on 24 Dec files
**Method (same as 23 Dec):**
- Stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` comes from the 24 Dec reservations.csv joined to the 24 Dec Smoobu pull (721 of 721 rows matched).
- Cumulative.
- Handback-aware counts only nights up to each unit's policy handback date.

**Results:**
- **Raised group: continuing +88 n / +£20,626.45; handback-aware +78 n / +£18,584.35.**
- Like-for-like, excluding the P06 stays on reopened nights (34 n / £7,955.67): handback-aware +44 n / +£10,628.68; continuing +54 n / +£12,670.78.
- **Change since 23 Dec: none in any group** (no booking or cancellation). The last raised-group booking is still P11 1–7 Feb (21 Dec).
- New for P06: 4–30 Jan are now open in Smoobu with no booking yet.

| Unit | Net since 18 Oct (24 Dec) | Change vs 23 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none; handed back after 20 Dec |
| P05 | +27 / +£8,580.95 (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | none; 27 more nights opened, unsold |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | +3 / −£693.08 (made 49 / £8,299.06, cancelled 46 / £8,992.14) | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Comparison groups (unchanged):** P04 +60 / +£7,438.41; P13 +31 / +£4,992.51; unraised (P02, P08, P10, P14, P20) +70 / +£12,699.57 (P20 +61 / +£11,497.97, P08 +9 / +£1,201.60).
- **Same-length window before (context only).** Gross bookings by `booked_on`, current status, now 66 days each:

  | Group | 19 Oct–23 Dec: made | still confirmed | 14 Aug–18 Oct: made | still confirmed |
  |---|---|---|---|---|
  | Raised group | 44 / 196 n / £42,215.26 | 30 / 137 n / £29,657.69 | **93 / 525 n / £113,374.99** | **70 / 382 n / £86,000.50** |
  | P04 | 23 / 95 n / £12,647.70 | 15 / 60 n / £7,438.41 | none (not yet in Smoobu) | — |
  | P13 | 9 / 48 n / £7,953.31 | 5 / 31 n / £4,992.51 | 14 / 69 n / £10,492.45 | 13 / 60 n / £9,024.19 |
  | Unraised | 17 / 82 n / £14,971.33 | 13 / 70 n / £12,699.57 | 26 / 194 n / £24,941.62 | 23 / 170 n / £22,396.63 |

  - The "after" column is unchanged: no booking was made on 23 Dec.
  - The "before" column for the raised group grew by 4 bookings / 15 n / £4,785.46 made, because the window now starts on 14 Aug. P13 and unraised are unchanged (no bookings on 14 Aug).
  - These figures are not handback-aware, and the two windows sell different stay seasons, so this does not isolate the price rise.

### Per-property table
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (24 Nov–23 Dec).
- Fwd occ30: Smoobu 24 Dec 06:56Z, 24 Dec–22 Jan, non-blocked nights, handback-aware; PriceLabs market next 30 in brackets.
- Pace30: kpi_pack `pace_30`.
- Pickup: made 18–24 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 20.0% | £152.13 | £30.43 | no inventory (29%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (34%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (43%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 66.7%† | £128.13† | £85.42† | **36.7% 11/30** (21%) | UNKNOWN: no STLY | +3 n / +£343.48 | **Soft** |
| P05 | St John's Wood | 70.0% | £524.80 | £367.36 | 63.3% 19/30 (40%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 73.3% | £227.90 | £167.13 | **26.7% 8/30** (38%); 72.7% 8/11 at the 23 Dec block | UNKNOWN: no STLY | 0 | **Soft** (Smoobu view; changed only because 4–30 Jan opened, see a-p06-reopen-0912) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (25%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (40%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 10.0% | £102.71 | £10.27 | handed back (30%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (27%) | — | 0 | Not classified: handed back |
| P11 | Camden | 60.0% | £181.13 | £108.68 | **26.7% 8/30** (35%) | **−19 n / −£1,830.06 / −44.9%** (STLY incomplete) | +6 n / +£834.47 | **Soft** |
| P12 | Mile End | 53.3% | £208.57 | £111.24 | no inventory; continuing **30.0% 9/30** (34%) | continuing −9 n / −£1,666.96 / −47.4% | 0 | Not classified: handed back / **Soft** (continuing) |
| P13 | Shepherd's Bush (one flat) | 76.7% | £133.28 | £102.18 | **33.3% 10/30** (32%) | **−6 n / −£288.90 / −11.3%** (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (29%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 80.0% | £195.12 | £156.10 | **58.6% 17/29** (28%) | UNKNOWN: no STLY | 0 | **Soft** (new: was 62.1%) |
| SEG | Scott Ellis Gardens (unmapped) | 50.0% 3/6 non-blocked‡ | £296.35‡ | £148.18‡ | 83.3% 25/30 (36%) | UNKNOWN | 0 | Unclassifiable (60–85%, no STLY) |
| EW13 | Eagle Wharf 13 (unmapped) | 43.5% 10/23‡ | £147.31‡ | £64.05‡ | 80.0% 24/30 (39%) | UNKNOWN | 0 | Unclassifiable (60–85%, no STLY) |
| EW19 | Eagle Wharf 19 (unmapped) | 34.8% 8/23‡ | £152.90‡ | £53.18‡ | **96.7% 29/30** (39%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (24 Nov–23 Dec) are computed here from the live Smoobu GET (basePrice), with pre-launch blocks excluded from inventory (SEG 24, EW13 7, EW19 7 blocked nights). They are not in kpi_pack. PriceLabs `adr_past_30` reads: SEG 296, EW13 147, EW19 151.

**Classes (mapped, handback-aware):**
- Compressed 0; On track 0.
- Soft 6: P04, P06, P11, P13, P14, P20.
- Unclassifiable 6: P05, P15–P19.
- Not classified 8: P01, P02, P03, P07, P08, P09, P10, P12.

**Changes since 23 Dec:**
- **P20, Unclassifiable → Soft.** Forward occupancy is 58.6% vs 62.1%: the booked 23 Dec night left and the open 22 Jan entered. Nothing was lost.
- **P06, Unclassifiable → Soft**, only because its 4–30 Jan block was lifted (8/11 = 72.7% on the old block).
- **P13 stays Soft**, but pace now also says behind (−11.3%, STLY incomplete).
- EW19's 96.7% rests on the 52-night stay sold at 0.68 of the PriceLabs price (t-ew-longstay-1812).

**Booking profile** (kpi_pack, confirmed bookings, last 365 days; median lead / median LOS / channel revenue share):
- **P11 changed** because of the aged-out stay: 73 bookings / 28 d / 4 / Booking.com 56.4%, Airbnb 41.6%, Agoda 1.9%.
- Unchanged:

  | Ref | Bookings | Median lead | Median LOS | Channel revenue share |
  |---|---|---|---|---|
  | P02 | 64 | 38 d | 4 | Airbnb 54.1%, Booking.com 42.5%, Direct 3.4% |
  | P12 | 71 | 29 d | 4 | Booking.com 89.1%, Airbnb 10.9% |
  | P04 | 11 | 8 d | 3 | Airbnb 83.2%, Booking.com 16.8% |
  | P05 | 64 | 44 d | 4 | Airbnb 100% |
  | P06 | 39 | 12 d | 4 | Airbnb 73.8%, Booking.com 26.2% |
  | P13 | 86 | 22 d | 3 | Booking.com 50.7%, Airbnb 48.4%, Agoda 0.9% |
  | P20 | 13 | 9 d | 7 | Airbnb 100% |
  | P01 | 20 | 15 d | 5 | Airbnb 79.9%, Website 13.3%, Booking.com 6.8% |
  | P08 | 22 | 15 d | 6 | Airbnb 77.3%, Booking.com 22.7% |
  | P09 | 25 | 18 d | 5 | Airbnb 57.3%, Booking.com 41.2%, Direct 1.5% |
  | P10 | 22 | 12 d | 5 | Airbnb 69.3%, Booking.com 27.6%, Website 3.1% |
  | P07 | 5 | 3 d | 4 | Airbnb 100% |
  | P14 | 1 | 57 d | 10 | Airbnb 100% |

### Orphan gaps (Smoobu `/api/rates` 24 Dec 06:56Z; P13 read as one calendar)
- **Next 30 (24 Dec–22 Jan) and next 60: 0 orphan nights** (no open run shorter than its min stay between two bookings) on any mapped or unmapped unit, in either P12 view. EW19 21–22 Feb is the tail of the rates pull, not an orphan.
- **Last nights unsellable as an arrival** (night, min, nights to the next check-in or block, list price):

  | Unit | Night | Min | Nights to next check-in | List price |
  |---|---|---|---|---|
  | P11 | 25 Dec | 2 | 1 | £215 |
  | P06 | 26 Dec | 2 | 1 | £384 |
  | P12 (continuing) | 27 Dec | 2 | 1 | £286 |
  | EW13 | 28 Dec | 2 | 1 | £279 |
  | SEG | 2 Jan | 2 | 1 | £510 |
  | P20 | 7 Jan | 2 | 1 | £199 |
  | P05 | 11 Jan | 2 | 1 | £393 |

  Next 31–60 days:

  | Unit | Night | Min | Nights to next check-in or block | List price |
  |---|---|---|---|---|
  | P05 | 27 Jan | 3 | 2 | £350 |
  | P05 | 28 Jan | 3 | 1 | £361 |
  | **P06 (new)** | **29 Jan** | 4 | 2 | £345 |
  | **P06 (new)** | **30 Jan** | 4 | 1 | £347 |
  | P11 | 30 Jan | 3 | 2 | £214 |
  | P11 | 31 Jan | 3 | 1 | £174 |
  | P20 | 30 Jan | 2 | 1 | £236 |
  | P05 | 5 Feb | 2 | 1 | £415 |

  - The two P06 nights run up to the new 31 Jan block.
  - All other rows are the same as on 23 Dec apart from price.
  - The P11 30 Jan min 2 / 31 Jan min 1 change (a-reyhan-2112, t-gapfill-2012) is **not applied**.
- **Single bookable nights (min 1):** P05 29 Dec (£2,116, the blocker, a-reyhan-0912); EW19 30 Dec (£316); EW13 3 Jan (£193).
- **Exact-only / short runs:** P06 24–26 Dec (min 2, £1,014); P11 24–25 Dec (min 2, £420); P12 continuing 24–27 Dec (min 3/3/2/2, £1,027).

### Gaps to fill: open nights, next 30 (24 Dec–22 Jan; Smoobu list prices, not lost revenue)
**136 nights handback-aware; 157 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | £565 every night, £16,950 (special setup: numbers only) |
| P06 | 22 | 24–26 Dec (3 n, £1,014, min 2; tonight £310); **4–22 Jan (19 n, £5,220, newly opened; the full run 4–30 Jan is 27 n, £7,738)** |
| P11 | 22 | 24–25 Dec (2 n, £420, min 2; tonight £205); 3–22 Jan (20 n, £3,127) |
| P13 | 20 | 3–22 Jan (£3,335 on 3064856 / £3,445 on 3090701) |
| P04 | 19 | 4–22 Jan (£2,382, min 3) |
| P20 | 12 | 3–7 Jan (5 n, £1,056, min 2); 16–22 Jan (7 n, £1,615, min 3) |
| P05 | 11 | 29 Dec (£2,116, min 1); 4–11 Jan (8 n, £3,131); 21–22 Jan (2 n, £801, start of the 21–28 Jan run) |
| P12, continuing only | 21 | 24–27 Dec (4 n, £1,027; tonight £233 min 3); 6–22 Jan (17 n, £3,287) |

- **Check:** 30 + 22 + 22 + 20 + 19 + 12 + 11 = **136 = 209 − 73**; 136 + 21 = **157 = 239 − 82**.
- **Unmapped:** Scott Ellis 29 Dec–2 Jan (5 n, **£2,821**, min 4/3/3/2/2); EW13 24–28 Dec (5 n, £1,121) and 3 Jan (£193); EW19 30 Dec (£316).
- **Tonight (24 Dec) open:** P06 £310, P11 £205, P14 £565, EW13 £200, P12 (continuing) £233.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET). No record was created or cancelled since 23 Dec.

| Unit | Next 30 (24 Dec–22 Jan) | 23 Dec | Next 60 (24 Dec–21 Feb) | Window roll |
|---|---|---|---|---|
| Scott Ellis | **25/30 = 83.3%, £5,419.87** (ADR £216.79, RevPAR £180.66) | 25/30, £5,533.90 | 26/60 = 43.3%, £5,602.18 | 23 Dec booked left (−£296.35); 22 Jan booked entered (+£182.32) |
| EW13 | **24/30 = 80.0%, £3,192.04** (ADR £133.00, RevPAR £106.40) | 23/30, £3,070.57 | 40/60 = 66.7%, £5,135.52 | 23 Dec open left (unsold); 22 Jan booked entered (+£121.47) |
| EW19 | **29/30 = 96.7%, £3,965.39** (ADR £136.74, RevPAR £132.18) | 29/30, £4,003.09 | 58/60 = 96.7%, £7,704.61 | 23 Dec booked left (−£166.64); 22 Jan booked entered (+£128.94) |

pl_kpis.csv (24 Dec) `occupancy_next_30` reads SEG 0.83, EW13 0.77, EW19 0.97, and `occupancy_next_7` reads SEG 0.86, EW13 0.14, EW19 1.0, all consistent with the above.

### Status of items from yesterday's top 5 (occupancy data only)
1. **EW13:**
   - 23 Dec keep −10%: the night lapsed unsold.
   - 23–26 Dec min 3 → 2: **not applied** (24–26 Dec still min 3).
   - 28 Dec min 1: **not applied** (min 2).
   - **"No cut 24–27 Dec" did not hold:** Smoobu 24–27 Dec fell £908 → £842 (−7.3%; 24 Dec £220 → £200). Author NOT CHECKED (PriceLabs auditor).
   - **P11** 30 Jan min 2 / 31 Jan min 1: **not applied**.
2. **P12, P06 and P13 Monthly:**
   - **P12** (a-p12-handback-0412) is still on sale: 24–27 Dec and 6–22 Jan open, tonight £233 min 3.
   - **P06** (a-p06-reopen-0912): the block was **shortened, not confirmed or reverted**. It now starts on 31 Jan, so 24–26 Dec plus 4–30 Jan = 30 open nights. PriceLabs still holds 4–30 Jan as unavailable.
   - P13 Monthly discounts: NOT CHECKED here.
3. **SEG NYE revert** (t-scott-ellis-2011): **not done. Prices moved the other way:** 29 Dec–2 Jan is £3,043 → **£2,821** (608/599/579/525/510), and 30 Dec is min 4 → 3. That is £338 under the ≈ £3,159 revert target.
   - Whether Booking Recency has started is NOT CHECKED here. The fall is consistent with the "about 25 Dec" start inferred in t-pl-1819dec-0412, but this is not verified.
4. Reyhan's open edits: not visible as min-stay changes in Smoobu. DSO-level checks are NOT CHECKED here (PriceLabs auditor).
5. Discount reverts on P04 / SEG / P20 / P11 / P13 / P05: NOT CHECKED here (comp and PriceLabs agents).

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, Scott Ellis, EW13 or EW19, so their pace is UNKNOWN. It is incomplete for P11, P12 and P13 (Smoobu history from Dec 2025).
- The kpi_pack STLY cut-off includes bookings made on the same day last year (24 Dec 2025), while our books run to the pull time. This flipped P13 pace from +7.9% to −11.3% (STLY gained 1–3 Jan 2026, booked 24 Dec 2025).
- P06: who shortened the Smoobu block (23 Dec 16:33:57 Smoobu clock) is NOT CHECKED. Whether Airbnb and Booking.com show 4–30 Jan as bookable is NOT CHECKED. PriceLabs has 4–30 Jan as unavailable (user_price −1, refresh 23 Dec 21:02:40Z), so PriceLabs occupancy_next_30 (90%) and kpi_pack P06 `forward_occ_30` (null) do not reflect the opening.
- Records touched with no visible change are carried: P11 26 Dec–3 Jan (22 Dec 20:52), P05 12–21 Jan (22 Dec 02:04), P13 22–27 Dec (21 Dec 16:08). What changed is NOT CHECKED.
- Authors of the 23 Dec price moves (SEG NYE −£222, EW13 24–27 Dec −£66, P20 −£222, P06 24–25 Dec −£82) are NOT CHECKED. That is for the PriceLabs auditor.
- kpi_pack:
  - P04 `last365` is null; P03 is not in Smoobu; P15–P19 are not mapped.
  - Market, comps and channel_checks are listed as `missing`, so ARI/RGI and price percentiles are UNKNOWN.
  - `pickup_7d` counts confirmed bookings only.
  - `forward_occ_30` uses its own window and denominator.
  - The unmapped units are not in the pack; their last 30 is computed here from Smoobu.
- Stored state of past nights (23 Dec) comes from a Smoobu rates GET after the fact (P11 £219 → £203, P12 £263 → £229, EW13 £184 → £182).
- Smoobu pagination fault (day 28): the full pull missed 3 ids and duplicated 3; the month pulls recovered them (all outside every window).
- Revenue scope: room only; Booking.com room revenue includes VAT. Open and lapsed values are list prices, not lost revenue.
