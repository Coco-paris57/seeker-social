## Occupancy & performance

**Portfolio, last 30 nights (1–30 Nov 2026 = the November close), 14 units with Smoobu history:** 215 n, £40,104.81, occupancy 51.2%, ADR £186.53, RevPAR £95.49 (`reports/2026-12-01/kpi_pack.json` `portfolio_last30`). Room revenue only (Smoobu basePrice; cleaning excluded).
- Yesterday (31 Oct–29 Nov) it was 218 n / £40,635.05.
  - 31 Oct leaves: −7 booked (P01 £152.13, P04 £120.65, P05 £347.85, P06 £177.83, P08 £135.32, P10 £105.96, P12 £159.39 = £1,199.13).
  - 30 Nov enters: +4 booked (P04 £150.99, P06 £171.01, P13 £172.63, P20 £174.27 = £668.90). **P05, P11, P12 and P14 lapsed unsold on 30 Nov** (below).
  - 218 − 7 + 4 = 215. £40,635.05 − £1,199.13 + £668.90 = £40,104.82 against £40,104.81 (1p rounding). Per-night figures from the live Smoobu pull (script `occ01/nov.py`).

**Last 365 nights (1 Dec 2025–30 Nov 2026):** 2,287 n, £424,240.02, occupancy 48.2%, ADR £185.50, RevPAR £89.41 (kpi_pack `portfolio_last365`). Yesterday 2,285 n / £423,861.57.
- 30 Nov 2025 leaves −1 (P12 £139.46). 30 Nov 2026 enters +3 (P06, P13, P20 = £517.91; P04 is excluded from last365, as yesterday). 2,285 − 1 + 3 = 2,287; £423,861.57 − £139.46 + £517.91 = £424,240.02 (exact).
- Most units' Smoobu history starts in 2026, so this understates a full year. P04 last365 is null in the pack.

**Booked next 30 (1–30 Dec): 110 of 205 non-blocked nights = 53.7%, £29,132.51 room revenue on the books.** Yesterday 109/207 = 52.7%, £28,238.50.
**Booked next 60 (1 Dec–29 Jan): 128/385 = 33.2%, £34,946.73.** Yesterday 131/387 = 33.9%, £35,262.45.
- **Source:** live Smoobu GET `/api/reservations` (guest and reference fields dropped) and GET `/api/rates`, pulled 1 Dec 07:18:45Z. Scratch copies and scripts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ01/` (`smoobu_res.json`, `smoobu_res_wide.json` from 1 Oct 2025, `smoobu_rates.json`, `pull.py`, `an.py`, `recon.py`, `diff.py`, `gaps.py`, `pick_rise.py`, `nov.py`).
  - **Pagination fault, fifth day running:** the full pull returned 895 rows / 894 unique ids. Month-by-month pulls recovered 1 record (P09 26–27 Jun 2026, outside every forward window; a different record from yesterday's).
  - **726 reservation rows on mapped units** (incl. cancellations, excl. blocks). They match `data/snapshots/2026-12-01/reservations.csv` row for row (726 = 726, 0 differences). Yesterday's 727 CSV rows less the P12 Booking.com 27–30 Nov 2025 stay that left the 365-day window = 726, as the Dispatcher reported.
  - Reservations and `/api/rates` agree on every unit-night in the next 60: 0 mismatches. P13 read as one calendar (both twins). Scott Ellis not counted.
- **Excluded:** P02, P03, P07 (blocked on purpose, policy). Handbacks (policy `handbacks`): P08, P09, P10 fully out; **P12 after 13 Dec**; P01 after 20 Dec. Blocks: **P01 to 20 Dec (P01 has no inventory in the next 30 or 60)**; P06 from 13 Dec. No block was created or removed on a mapped unit overnight.
- **Reconciling next 30 (109/207 → 110/205):**
  - 30 Nov leaves: −4 booked (£668.90, list above), −8 inventory (P05, P11, P12, P14 were open).
  - 30 Dec enters: +5 booked (P04 £134.59, **P05 £637.74**, P11 £280.61, P13 £252.29, P20 £257.68 = £1,562.91), +6 inventory (P14 open). P06 30 Dec is blocked, P12 handed back.
  - Night-by-night diff of 1–29 Dec against yesterday's pull: **no booked/open status change and no per-night revenue change on any unit.**
  - 109 − 4 + 5 = **110**; 207 − 8 + 6 = **205**. £28,238.50 − £668.90 + £1,562.91 = **£29,132.51** (exact).
  - **The rise from 52.7% to 53.7% is the window rolling (four open nights left, a mostly-booked 30 Dec entered), not new demand.**
- **Reconciling next 60 (131/387 → 128/385):**
  - 30 Nov leaves −4 booked / −8 inventory / −£668.90. 29 Jan enters: +1 booked (P05 £353.17), +6 inventory (P04, P05, P11, P13, P14, P20).
  - 131 − 4 + 1 = **128**; 387 − 8 + 6 = **385**; £35,262.45 − £668.90 + £353.17 = £34,946.72 against **£34,946.73** (1p rounding).
- PriceLabs `forward_occ_30` in kpi_pack (P01 0.0%, P04 58.6%, P05 75.9%, P06 24.1%, P11 62.1%, P12 25.0%, P13 58.6%, P20 79.3%) uses a 2 Dec start (`prices.csv` 2 Dec–30 Jan) and keeps blocked and handback nights in the denominator. Smoobu is the truth.

### What changed overnight (30 Nov 07:22Z → 1 Dec 07:18Z)
- **Reservation rows on mapped units: 0 new bookings, 0 cancellations, 0 new blocks.** Confirms the Dispatcher.
- **One modification with no commercial change:** P04 Booking.com 3–6 Dec (made 20 Oct), `modifiedAt` 20 Oct 13:07:43 → 30 Nov 22:15:46. A guest-details field was filled in. Dates, price (£346.05), commission and price elements are unchanged.
- Scott Ellis: no change (3 reservations).

### Nights that lapsed unsold
**30 Nov (last night): 4 unit-nights, £1,466 at the Smoobu list price** (Smoobu `/api/rates`, pulled 30 Nov 07:22Z):

| Ref | 30 Nov price / min | Note |
|---|---|---|
| P05 | £445, min 3 | Reyhan DSO 30 Nov −5% min 3 (29 Nov batch) |
| P11 | £213, min 3 | Reyhan DSO 30 Nov–1 Dec −2% min 3 (29 Nov batch) |
| P12 | £243, min 3 | Reyhan DSO 30 Nov–1 Dec, re-set −8% min 3 at 30 Nov 23:42:38Z (after the night had begun) |
| P14 | £565, min 3 | Special setup, numbers only. Second night running (29 Nov also lapsed) |

- These are list prices, not lost revenue: the guest-paid amount would have been lower after the channel layers (Airbnb 0.72–0.765 seen this week). P04, P06, P13 and P20 were booked on 30 Nov; P01 and Scott Ellis were blocked.

**Tonight (1 Dec), open at 07:18Z: 5 unit-nights, £1,645 at list.** They lapse unless sold today.

| Ref | 1 Dec price / min | Change since yesterday's pull |
|---|---|---|
| P05 | £445, min 2 | was £456 min 2 (Reyhan DSO 1–2 Dec −5% min 2, 30 Nov 23:43:50Z). Only sells as 1–3 Dec |
| P11 | £213, min 2 | was £221 **min 3** (Reyhan DSO 1–3 Dec −4% **min 2**, 30 Nov 23:43:11Z) |
| P12 | £235, min 3 | was £228 min 3 (Reyhan DSO 30 Nov–1 Dec −8% min 3, 23:42:38Z). Sells only as 1–4 Dec (exact 3 n) |
| **P13** | **£187 / £187, min 1** (one flat, both twins) | 3064856 was £206; 3090701 unchanged at £187. **Unsold day 4 as a single night.** No P13 log entry 30 Nov–1 Dec, so the drop is the engine's |
| P14 | £565, min 3 | unchanged |

### Scott Ellis Gardens (Smoobu / PriceLabs 3588993), apartment level only
- **No change overnight.** Reservations still 3: Airbnb 21–26 Dec (5 n, made 22 Nov); Airbnb 26–29 Dec (3 n, made 29 Nov); Booking.com 30 Dec–4 Jan (5 n, made 24 Nov). Blocks: 20 Nov–9 Dec and 15 Dec.
- **Next 30 (1–30 Dec): 9 booked, 10 blocked, 11 open** (yesterday 8 / 11 / 11: the blocked 30 Nov left, the booked 30 Dec entered). **Next 60 (1 Dec–29 Jan): 13 booked, 10 blocked, 37 open** (yesterday 13 / 11 / 36).
- Open runs: 10–14 Dec (£322–£378, min 3 / 3 / 3 / 2 / 2), 16–20 Dec (£326–£538, min 3 / 3 / 3 / 2 / 2), **29 Dec single night £1,374 min 1**, and 4 Jan onwards (min 3). No orphan: each run has an arrival whose minimum stay fits.
- Still not in `build/properties.py`, `data/id_map.json` or `policy.json` (t-scott-ellis-2011). Not counted in any portfolio figure.

### 7-day pickup, net of cancellations
- **Window:** bookings made 25 Nov–1 Dec to 07:18Z (Smoobu `created-at`); cancellations by `modifiedAt`. Same treatment as yesterday. Script `occ01/pick_rise.py`.
- **Gross made:** 7 bookings / 21 n / £3,658.52, all still confirmed. This matches kpi_pack `pickup_7d` summed (P04 3/10/£1,161.26, P06 1/4/£948.60, P11 2/6/£1,122.66, P20 1/1/£426.00). Note: the pack's `pickup_7d` is gross and does not net off cancellations.
- **Cancelled in the window:** 4 / 17 n / £3,062.04 (P04 10–14 Dec £488.35; P11 5–8 Dec £656.07; P12 7–14 Dec £1,432.42; P13 7–10 Dec £485.20).
- **Net: +4 n / +£596.48.** Yesterday +7 n / +£1,363.02.
- **Reconciliation:** 24 Nov leaves the window. One booking was made that day (P12 Booking.com 4–7 Dec, 3 n, £766.54, still confirmed); no cancellation was dated 24 Nov. Nothing new enters. +7 − 3 = **+4**; £1,363.02 − £766.54 = **+£596.48** (exact). Yesterday's window recomputed from today's pull is still +7 / +£1,363.02.
- **The fall is a booking ageing out, not a loss.** Zero bookings were made in the last 31 hours on any mapped unit.

| Ref | Made 25 Nov–1 Dec (n / £) | Cancelled in window (n / £) | Net n / £ |
|---|---|---|---|
| P04 | 10 / £1,161.26 (10–13, 16–20, 24–27 Dec; all Airbnb) | 4 / £488.35 (10–14 Dec Booking.com) | +6 / +£672.91 (unchanged) |
| P06 | 4 / £948.60 (8–12 Dec Airbnb) | — | +4 / +£948.60 |
| P11 | 6 / £1,122.66 (25–27 Nov; 4–8 Dec; Booking.com) | 3 / £656.07 (5–8 Dec) | +3 / +£466.59 |
| **P12** | **0** (the 4–7 Dec booking aged out) | 7 / £1,432.42 (7–14 Dec) | **−7 / −£1,432.42** (was −4 / −£665.88) |
| P13 | 0 | 3 / £485.20 (7–10 Dec) | −3 / −£485.20 |
| P20 | 1 / £426.00 (5–6 Dec Airbnb) | — | +1 / +£426.00 |
| P01, P02, P05, P07, P08, P09, P10, P14 | 0 | — | 0 |

### Pace vs STLY
Cancellations excluded on both sides (`rm.metrics.on_the_books` on `data/snapshots/2026-12-01/reservations.csv`).
- **P12, handback-aware.** Stays 1–13 Dec 2026 as of 1 Dec 2026 vs 1–13 Dec 2025 as of 1 Dec 2025: **3 n / £766.54 vs 13 n / £2,423.21 = −10 n / −£1,656.67 / −68.4% revenue** (−76.9% on nights). **Class: Soft** (day 4). It is behind STLY by more than 10%, and forward occupancy 23.1% (3/13) is below 60%. Yesterday −11 n / −£1,796.13 / −70.1%.
  - OTB unchanged at 3 n / £766.54 (30 Nov was open, so nothing left; the 4–7 Dec Booking.com stay is all that is booked).
  - STLY: 30 Nov 2025 leaves (−1 n / −£139.46); no booking made on 1 Dec 2025 enters. 14 − 1 = 13; £2,562.67 − £139.46 = £2,423.21 (exact). Last year every one of these 13 nights was sold by 1 Dec.
  - The gap narrows only because the window lost a night that was sold last year and unsold this year. No new P12 sale or loss.
  - kpi_pack `pace_30` (2 Dec start, not handback-aware): 3 n / £766.54 vs 24 n / £5,249.34 = −21 n / −85.4%. `pace_90`: 3 n vs 55 n / £9,588.24 = −52 n / −92.0%. Nothing after 13 Dec is inventory, so neither is a demand signal.
  - **Last managed nights before the 13 Dec handback: 13 (1–13 Dec): 3 booked (4–6 Dec), 10 open** (1–3 Dec £729, min 3 / 2 / 2; 7–13 Dec £1,730, min 3 ×5 / 2 / 2).
- **P04: UNKNOWN: no STLY** (earliest booking made 20 Oct 2026). OTB next 30 is 18 n / £2,196.67 (Smoobu, 1–30 Dec).
- **P13: UNKNOWN: no STLY** (earliest booking made 11 Dec 2025). OTB 17 n / £3,214.57; 90-day 20 n / £3,971.43 (kpi_pack, matches Smoobu). No data is not zero demand.
- **P11: UNKNOWN: no STLY** (earliest made 9 Dec 2025). OTB 18 n / £4,204.84; 90-day 21 n / £5,046.65 (kpi_pack, matches Smoobu).
- **P05, P06, P20: UNKNOWN: no STLY** (earliest made 16 Feb, 28 Apr, 10 Oct 2026). kpi_pack shows STLY 0 for these; that is missing history, not zero demand.
- **P02:** kpi_pack 30-day 0 vs STLY 16 n / £1,620.20; 90-day 0 vs 39 n / £3,996.29. Blocked on purpose, not assessed.
- **All other units: UNKNOWN (no STLY).**

### November close (1–30 Nov 2026 vs 1–30 Nov 2025)
**Source:** 2026 figures are kpi_pack `last30` (window 1–30 Nov, capacity 30 calendar nights per unit; blocked nights stay in the denominator). My recomputation from the wide Smoobu pull matches the pack on every unit (215 n / £40,104.81). 2025 figures and block counts from `occ01/smoobu_res_wide.json` (Smoobu, 1 Dec 07:18Z), same method (basePrice, pro rata per night, cancellations excluded).

**Portfolio November 2026: 215 n, £40,104.81, occupancy 51.2% of 420 unit-nights, ADR £186.53, RevPAR £95.49.** Smoobu block records cover 106 of the 420 unit-nights (policy blocks P02 30 and P07 30; handback blocks P08 17, P09 5, P10 12; P11 8; P01, P05, P06, P20 1 each). On the 314 unblocked unit-nights, occupancy is 68.5%.
**November 2025, portfolio: UNKNOWN as a comparison.** Only P12 has a full November 2025 in Smoobu. P02's history starts with an 18 Nov 2025 stay night, so its November 2025 is partial.

| Ref | Nov 2026 n / revenue | Occ (blocked nights) | ADR | Nov 2025 n / revenue / occ / ADR | Δ |
|---|---|---|---|---|---|
| P01 | 29 / £4,411.77 | 96.7% (1) | £152.13 | UNKNOWN: no history (first stay night 21 May 2026) | — |
| P02 | 0 / £0 | 0.0% (30, policy) | — | partial: 5 / £456.85 (18 nights blocked; history starts 18 Nov 2025) | not compared (blocked on purpose) |
| P04 | 22 / £2,836.24† | 73.3% (0) | £128.92† | UNKNOWN: no history (from 28 Sep 2026) | — |
| P05 | 25 / £11,306.67 | 83.3% (1) | £452.27 | UNKNOWN: no history (from 28 Feb 2026) | — |
| P06 | 21 / £4,265.72 | 70.0% (1) | £203.13 | UNKNOWN: no history (from 21 May 2026) | — |
| P07 | 0 / £0 | 0.0% (30, policy) | — | UNKNOWN: no history | — |
| P08 | 10 / £1,317.74 | 33.3% (17, handback from 14 Nov) | £131.77 | UNKNOWN: no history | — |
| P09 | 18 / £1,848.40 | 60.0% (5, handback from 27 Nov) | £102.69 | UNKNOWN: no history | — |
| P10 | 18 / £1,907.35 | 60.0% (12, handback from 19 Nov) | £105.96 | UNKNOWN: no history | — |
| P11 | 18 / £3,194.24 | 60.0% (8) | £177.46 | UNKNOWN: no history (from 11 Dec 2025) | — |
| **P12** | **18 / £3,129.85** | **60.0% (0)** | **£173.88** | **26 / £3,813.92 / 86.7% / £146.69** | **−8 n / −£684.07 (−17.9%); ADR +£27.19 (+18.5%)** |
| P13 | 20 / £2,883.07 | 66.7% (0) | £144.15 | UNKNOWN: no history (from 14 Dec 2025) | — |
| P14 | 0 / £0 | 0.0% (0) | — | UNKNOWN: no history | — |
| P20 | 16 / £3,003.76 | 53.3% (1) | £187.73 | UNKNOWN: no history (from 10 Oct 2026) | — |
| P03, P15–P19 | UNKNOWN: not in Smoobu / not mapped | | | | |

† P04 November includes import-batch stays with no basePrice element; for those the Smoobu `price` is used (mixed basis).

### 18 Oct base rises: running effect, recomputed (same method)
**Method:** every booking made from 19 Oct (Smoobu `created-at`, including later-cancelled ones), minus every cancellation after 18 Oct 20:33 (`modifiedAt`). Recomputed in full from the 1 Dec 07:18Z pull.

**Raised group (P01, P05, P06, P09, P11, P12): +35 n / +£9,263.15 including P06; like-for-like +16 n / +£5,166.08. Both unchanged.** No booking and no cancellation anywhere overnight.
- Made: 35 / 130 n / £28,490.02. Cancelled: 18 / 95 n / £19,226.87.
- Like-for-like excludes the 5 P06 stays on reopened nights (19 n / £4,097.07, unchanged).

| Raised ref | Made since rise (bk / n / £) | Cancelled since rise (bk / n / £) | Net |
|---|---|---|---|
| P01 | 1 / 3 / £720.90 | 1 / 3 / £720.90 | 0 / £0 |
| P05 | 4 / 16 / £6,135.19 | 1 / 4 / £1,219.98 | +12 / +£4,915.21 |
| P06 | 7 / 25 / £5,442.84 | — | +25 / +£5,442.84 (like-for-like +6 / +£1,345.77) |
| P09 | 2 / 6 / £615.90 | 1 / 9 / £860.60 | −3 / −£244.70 (handed back; final) |
| P11 | 11 / 38 / £6,961.79 | 7 / 41 / £8,128.53 | −3 / −£1,166.74 |
| P12 | 10 / 42 / £8,613.40 | 8 / 38 / £8,296.86 | +4 / +£316.54 |

**Comparison groups (unchanged):**
- **P04: +57 n / +£7,094.93** using `total_gbp` (made 22 / 92 n / £12,304.22; cancelled 8 / 35 n / £5,209.29). Counting import-batch records without a basePrice as £0: +£4,607.53.
- **P13: +24 n / +£4,219.45.** Made 8 / 41 n / £7,180.25; cancelled 4 / 17 n / £2,960.80.
- Unraised (P02, P08, P10, P14, P20): +55 n / +£10,584.37. P20 alone +46 / +£9,382.77.
- **Reading:** a flat day; no unit in any group moved. Caveats as before: the Booking.com markup changes, stacked promotions, Reyhan's overrides (incl. the 29 Nov and 30 Nov batches) and the P06 reopenings cannot be separated out. The sample is 1–22 bookings per unit.

### Per-property table
**Column sources:** Occ30 / ADR30 / RevPAR30: kpi_pack `last30`, 1–30 Nov. Fwd occ30: Smoobu 1 Dec 07:18Z, 1–30 Dec, non-blocked and handback-aware (kpi_pack `market_occ_30` in brackets). Pace30: see above. Pickup 7d: made 25 Nov–1 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 96.7% | £152.13 | £147.06 | **no non-blocked night** (block to 20 Dec, handback after) (40%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (51%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (55%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 73.3%† | £128.92† | £94.54† | 60.0% 18/30 (25%) | UNKNOWN: no STLY | +6 / +£672.91 | Unclassifiable (60–85%, no STLY) |
| P05 | St John's Wood | 83.3% | £452.27 | £376.89 | 73.3% 22/30 (50%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 70.0% | £203.13 | £142.19 | 66.7% 8/12 non-blocked (50%) | UNKNOWN: no STLY | +4 / +£948.60 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (28%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 33.3% | £131.77 | £43.92 | handed back after 13 Nov (52%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 60.0% | £102.69 | £61.61 | handed back after 26 Nov (43%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 60.0% | £105.96 | £63.58 | handed back after 18 Nov (33%) | — | 0 | Not classified: handed back |
| **P11** | Camden | 60.0% | £177.46 | £106.47 | **60.0% 18/30** (49%) | UNKNOWN: no STLY | +3 / +£466.59 | **Unclassifiable** (60–85%, no STLY; was Soft at 56.7%) |
| P12 | Mile End | 60.0% | £173.88 | £104.33 | 23.1% 3/13 to handback (44%) | **−10 n / −£1,656.67 / −68.4%** handback-aware (pack −85.4%) | −7 / −£1,432.42 | **Soft** |
| P13 | Shepherd's Bush (one flat) | 66.7% | £144.15 | £96.10 | 56.7% 17/30 (47%) | UNKNOWN: no STLY | −3 / −£485.20 | **Soft** (fwd30 < 60%) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (46%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 53.3% | £187.73 | £100.13 | 80.0% 24/30 (39%) | UNKNOWN: no STLY | +1 / +£426.00 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases (import-batch stays carry the Smoobu `price`).

**Classes:** Compressed 0; On track 0; Soft 3 (P12, P13, P14); Unclassifiable 11 (P01, P04, P05, P06, P11, P20, P15–P19); Not classified 6 (P02, P03, P07 policy blocks; P08, P09, P10 handed back).
- **Class change: P11 Soft → Unclassifiable** (17/30 = 56.7% → 18/30 = 60.0%, exactly on the threshold). The cause is the window rolling: open 30 Nov left, booked 30 Dec (£280.61) entered. No P11 booking was made. Not a demand improvement.
- Other moves, all window roll: P05 21/30 → 22/30 (30 Dec booked entered); P06 9/13 → 8/12; P12 3/14 → 3/13. P04 (18/30), P13 (17/30) and P20 (24/30) unchanged.

**Next 30 and next 60, Smoobu, handback-aware (from 1 Dec):**

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 |
| P04 | 18/30 / £2,196.67 | 22/60 | 36.7% | £2,735.04 |
| P05 | 22/30 / £11,785.42 | 27/60 | 45.0% | £14,689.55 |
| P06 | 8/12 / £1,888.43 | 8/12 | 66.7% | £1,888.43 (block from 13 Dec) |
| P11 | 18/30 / £4,204.84 | 21/60 | 35.0% | £5,046.65 |
| P12 | 3/13 / £766.54 | 3/13 | 23.1% | £766.54 |
| P13 | 17/30 / £3,214.57 | 20/60 | 33.3% | £3,971.43 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| P20 | 24/30 / £5,076.04 | 27/60 | 45.0% | £5,849.09 |
| **Total** | **110/205 = 53.7% / £29,132.51** | **128/385** | **33.2%** | **£34,946.73** |

**Last 365 nights** (kpi_pack `last365`, 1 Dec 2025–30 Nov 2026). Changed since yesterday: P06, P12, P13, P20 only.

| Ref | Occ | ADR | RevPAR | Revenue |
|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 |
| P02 | 78.4% | £129.24 | £101.27 | £36,962.14 |
| P05 | 63.3% | £382.06 | £241.79 | £88,255.01 |
| P06 | 40.5% | £232.69 | £94.35 | £34,438.64 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 |
| P11 | 82.2% | £174.60 | £143.51 | £52,380.97 |
| P12 | 80.0% | £194.39 | £155.51 | £56,761.28 |
| P13 | 83.3% | £157.38 | £131.08 | £47,844.01 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 9.3% | £174.29 | £16.24 | £5,925.92 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings, last 365). **Change since yesterday: P12 only** (76 → 75 bookings as the 27–30 Nov 2025 stay left the window; Booking.com 89.2% → 89.1%, Airbnb 10.8% → 10.9%).

| Ref | Bookings | Median lead | Median stay | Channel revenue share |
|---|---|---|---|---|
| P01 | 20 | 15 d | 5 n | Airbnb 79.9% / Website 13.3% / Booking.com 6.8% |
| P02 | 69 | 36 d | 4 n | Airbnb 54.5% / Booking.com 42.3% / Direct 3.2% |
| P04 | 10 | 13 d | 4 n | Airbnb 82.0% / Booking.com 18.0% |
| P05 | 62 | 44 d | 4 n | Airbnb 100% |
| P06 | 37 | 12 d | 4 n | Airbnb 76.0% / Booking.com 24.0% |
| P07 | 5 | 3 d | 4 n | Airbnb 100% |
| P08 | 22 | 15 d | 6 n | Airbnb 77.3% / Booking.com 22.7% |
| P09 | 25 | 18 d | 5 n | Airbnb 57.3% / Booking.com 41.2% / Direct 1.5% |
| P10 | 22 | 12 d | 5 n | Airbnb 69.3% / Booking.com 27.6% / Website 3.1% |
| P11 | 74 | 26 d | 4 n | Booking.com 55.0% / Airbnb 43.1% / Agoda 1.9% |
| **P12** | **75** | 31 d | 4 n | **Booking.com 89.1% / Airbnb 10.9%** |
| P13 | 86 | 22 d | 3 n | Booking.com 51.8% / Airbnb 47.3% / Agoda 0.9% |
| P14 | 1 | 57 d | 10 n | Airbnb 100% |
| P20 | 11 | 8 d | 4 n | Airbnb 100% |

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 1 Dec 07:18Z (`occ01/gaps.py`). P13 read as one calendar; handbacks respected.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.
- **Min-stay changes since yesterday's pull (all open nights, 1 Dec–29 Jan):** one only, **P11 1 Dec min 3 → 2**. Explained by Reyhan's 30 Nov 23:42–23:44Z batch (`get_user_logs`, below).

**Result: 0 orphan nights in the next 30 and 0 in the next 60** (yesterday 0).

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| P04 | **13–15 Dec** | £155 / £151 / £152 = £458, min 3 | Not an orphan: sells only as one exact 13–16 Dec stay (policy P04 min 3). |
| P04 | **20–23 Dec** | £203 / £200 / £199 / £208 = £810, min 3 | Not an orphan: 20–24, 20–23 or 21–24 Dec. **Risk unchanged:** a 3-night sale leaves 1 night that cannot sell at min 3. |
| P04 | 6–9 Dec | £146 / £147 / £148 / £146 = £587, min 3 | Not an orphan. Reyhan DSO 6–26 Dec −2% min 3 (30 Nov 23:44:54Z). |
| P04 | 2 Dec | £381, min 1 | Single night, bookable (policy `deprioritised`: not re-raised). |
| **P12** | 1–3 Dec | £235 / £255 / £239 = £729, min 3 / 2 / 2 | Not an orphan: 1–4 Dec (3 n) or 2–4 Dec (2 n). Reyhan DSOs 30 Nov–1 Dec −8% min 3; 2–6 Dec −4% min 2. |
| **P12** | 7–13 Dec (to the handback) | £234 / £233 / £224 / £238 / £262 / £285 / £254 = £1,730, min 3 ×5 / 2 / 2 | Not an orphan. Reyhan DSO 7–11 Dec −8% min 3 (23:42:49Z). **13 Dec is still min 2, not min 1.** **Risk:** a stay departing 13 Dec strands 13 Dec (min 2, and 14 Dec is handed back). |
| **P11** | **8 Dec** | £275, min 1 (was £292) | Single night at min 1, sellable, unsold (day 4). |
| P11 | 1–3 Dec | £213 / £221 / £247 = £681, min 2 / 2 / 2 | Not an orphan (Reyhan DSO 1–3 Dec −4% min 2). |
| P11 | 14–18 Dec | £179 / £186 / £210 / £231 / £281 = £1,087, min 3 / 3 / 3 / 2 / 2 | Not an orphan (Reyhan DSO 14–16 Dec −5% min 3, 23:43:22Z). |
| P11 | 23–25 Dec | £271 / £254 / £258 = £783, min 3 / 2 / 2 | Exact-only: 3 n from 23 Dec or 2 n from 24 Dec. |
| P13 | 7–9 Dec | £178 / £187 / £184 (both twins), min 3 / 2 / 2 | Not an orphan: 7–10 Dec or 8–10 Dec. |
| P05 | 1–2 Dec; 7–8 Dec; 13–14 Dec | £892; £712; £767, min 2 | Exact 2-night runs (Reyhan DSOs 1–2 Dec −5%, 7–8 Dec −5%, 13–14 Dec −2%, all min 2, 23:43:50–23:44:01Z). |
| Scott Ellis | **29 Dec** | £1,374, min 1 | Single night between two stays, bookable, unsold. Unmapped. |

**Single nights at min 1 (bookable):** P04 2 Dec £381; P05 21 Dec £2,161 and 29 Dec £2,577; P06 2 Dec £316 and 12 Dec £491; P11 8 Dec £275; **P13 1 Dec £187 (tonight)**; P20 26 Dec £582. Scott Ellis 29 Dec £1,374 (unmapped).

**Next 31–60 days:** no orphan. All units open from 3–4 Jan to 29 Jan in single long runs at min 3.

### Gaps to fill (open nights next 30, 1–30 Dec, Smoobu 1 Dec 07:18Z): 95 nights
- **P12 (10), the last nights before the 13 Dec handback:** 1–3 Dec (£729); 7–13 Dec (£1,730).
- **P13 (13):** 1 Dec (£187, min 1, tonight); 7–9 Dec (£549); 13–21 Dec (9 n, 3064856 £1,963 / 3090701 £1,859, min 3; 19–21 Dec min 2).
- **P04 (12):** 2 Dec (£381); 6–9 Dec (£587); 13–15 Dec (£458, exact); 20–23 Dec (£810).
- **P05 (8):** 1–2 Dec (£892); 7–8 Dec (£712); 13–14 Dec (£767); 21 Dec (£2,161, min 1); 29 Dec (£2,577, min 1).
- **P06 (4):** 2 Dec (£316, min 1); 6–7 Dec (£528, min 2); 12 Dec (£491, min 1).
- **P11 (12):** 1–3 Dec (£681); 8 Dec (£275); 14–18 Dec (£1,087); 23–25 Dec (£783).
- **P14 (30):** every night at £565 (special setup, numbers only).
- **P20 (6):** 14–18 Dec (£1,531, min 3); 26 Dec (£582, min 1).
- **P01:** none (no inventory).
- 10 + 13 + 12 + 8 + 4 + 12 + 30 + 6 = 95 = 205 − 110.

### Conflicts for Corentin (confirm or revert, not new proposals)
1. **New Reyhan batch, 30 Nov 23:42:38–23:44:54Z** (`get_user_logs`, listing, 30 Nov–1 Dec, 15 entries; Vrbo child copies included). This explains the late-evening refresh of P12, P11, P05, P04 and P20 at ~23:44–23:45Z:
   - P12: 30 Nov–1 Dec −8% min 3; 2–6 Dec −4% min 2; 7–11 Dec −8% min 3 (deeper than the 29 Nov −5%).
   - P11: 1–3 Dec −4% min 2; 14–16 Dec −5% min 3 (deeper than the 29 Nov −2%).
   - P05: 1–2 Dec −5% min 2; 7–8 Dec −5% min 2; 13–14 Dec −2% min 2.
   - P04: 6–26 Dec −2% min 3. Whether it replaces the 29 Nov −5% is NOT CHECKED (pricelabs agent).
   - **P20 Waterford Court minimum price £200 → £180 at 23:44:29Z** (the Dispatcher's one setting change).
   - Corentin's direction is to cut PriceLabs discounts, so these new and deeper cuts are for him to confirm or revert. Pricing calls belong to the strategy director. None of them created or removed an orphan.
2. **P06 is a policy intentional-block listing.** Open nights on 2, 6–7 and 12 Dec were reopened on 24 Nov, so they count as inventory, as yesterday.
3. **Carried:** the P12 Smoobu handback block runs 14 Dec 2026–29 Jun 2029, while policy says to 21 Oct 2027 (last night 13 Dec agrees). The P01 block runs to 20 Dec, while policy's gap block ends 17 Dec. Scott Ellis is not in our property list (t-scott-ellis-2011).

Data gaps:
- **November year-on-year:** UNKNOWN for every unit except P12. No November 2025 history in Smoobu for P01, P04–P11, P13, P14, P20; P02 is partial (from 18 Nov 2025) and blocked on purpose in 2026. A portfolio Nov-on-Nov comparison is not computable.
- **STLY:** none on or before 1 Dec 2025 except P02 and P12, so pace is UNKNOWN for P01, P04–P11, P13, P14 and P20.
- **Lapsed-night values** are Smoobu list prices, not lost revenue; achievable paid revenue is not known.
- **P13 1 Dec 3064856 £206 → £187:** no P13 log entry 30 Nov–1 Dec; attributed to the engine, cause NOT CHECKED (pricelabs agent).
- **P04 3–6 Dec modification:** only a guest-details field changed; no commercial effect.
- **Smoobu pagination:** the full pull missed 1 record (P09 26–27 Jun 2026) and duplicated 1 id. Month pulls recovered it; totals reconcile with the CSV (726 = 726).
- **P04 import batch** (no basePrice): affects P04 November/last30 and the base-rise comparison figure. P04 last365 and pace are null (kpi_pack).
- **Market, comps and channel checks:** kpi_pack `missing` lists `market.csv`, `comps.csv` and `channel_checks.csv` as empty for 1 Dec, so ARI, RGI and price percentiles are null.
- **Missing from kpi_pack:** P03 not in Smoobu; P08, P09 and P10 forward occupancy null (handback); P15–P19 not mapped. The pack's forward window starts 2 Dec, so 1 Dec is not in it.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded).
- **PriceLabs connector:** 1 live read-only call (`get_user_logs`, listing, 30 Nov–1 Dec, 15 entries). Other PriceLabs facts come from `reports/2026-12-01/kpi_pack.json`.
