## Occupancy & performance

**Portfolio, last 30 nights (3 Nov–2 Dec 2026), 14 units with Smoobu history:** 209 n, £38,625.07, occupancy 49.8%, ADR £184.81, RevPAR £91.96 (`reports/2026-12-03/kpi_pack.json` `portfolio_last30`). Room revenue only (Smoobu basePrice; cleaning excluded).
- **Reconciliation to yesterday (2 Nov–1 Dec, 213 n / £39,374.15):**
  - 2 Nov leaves: −5 booked (P01 £152.13, P05 £347.85, P06 £177.83, P08 £135.32, P10 £105.96 = £919.09) and one P20 night (£183.40, derived from the pack difference).
  - 2 Dec enters: +2 booked (P13 £179.15, P20 £174.27 = £353.42). **P05, P06, P11, P12 and P14 lapsed unsold on 2 Dec** (below).
  - 213 − 5 − 1 + 2 = **209**. £39,374.15 − £919.09 − £183.40 + £353.42 = £38,625.08 against **£38,625.07** (1p rounding).

**Last 365 nights (3 Dec 2025–2 Dec 2026):** 2,287 n, £424,210.57, occupancy 48.2%, ADR £185.49, RevPAR £89.40 (kpi_pack `portfolio_last365`). Yesterday 2,287 n / £424,067.31.
- 2 Dec 2025 leaves −2 n (P02 £70.70, P12 £139.45). 2 Dec 2026 enters +2 n (P13 £179.15, P20 £174.27). 2,287 − 2 + 2 = 2,287; £424,067.31 − £210.15 + £353.42 = £424,210.58 against £424,210.57 (1p rounding). P04 is still excluded from last365 (kpi_pack null).

**Booked next 30 (3 Dec–1 Jan): 115 of 199 non-blocked nights = 57.8%, £31,408.64 room revenue on the books.** Yesterday 112/200 = 56.0%, £30,199.15.
**Booked next 60 (3 Dec–31 Jan): 125/379 = 33.0%, £34,803.40.** Yesterday 126/380 = 33.2%, £34,803.64.
- **Source:** live Smoobu GET `/api/reservations` (guest and reference fields dropped) and GET `/api/rates`, pulled 3 Dec 07:21:18Z. Scripts in `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ03/`.
  - Pagination fault, seventh day: the full pull returned 901 rows / 899 unique ids; month pulls recovered the same 2 records as yesterday (P09 26–27 Jun; P11 26–29 Jun 2026), outside every forward window.
  - **726 reservation rows on mapped units, row for row equal to `data/snapshots/2026-12-03/reservations.csv`** (0 differences). Reservations and `/api/rates` agree on every unit-night in the next 60 (0 mismatches). P13 read as one calendar.
- **Excluded:** P02, P03, P07 (blocked on purpose, policy). Handbacks: P08, P09, P10 fully out; **P12 after 13 Dec**; P01 after 20 Dec. Blocks: P01 to 20 Dec (no inventory in either window); P06 from 13 Dec.
- **Reconciling next 30 (112/200 → 115/199):**
  - 2 Dec leaves: −2 booked (P13 £179.15, P20 £174.27 = £353.42) and −7 inventory (those 2 plus 5 open: P05, P06, P11, P12, P14).
  - 1 Jan enters: +5 booked (P04 £134.59, P05 £637.74, P11 £280.61, P13 £252.29, P20 £257.68 = £1,562.91) and +6 inventory (P14 open).
  - Night-by-night diff of 3–31 Dec against yesterday's pull: **no booking, block or per-night revenue change.**
  - 112 − 2 + 5 = **115**; 200 − 7 + 6 = **199**. £30,199.15 − £353.42 + £1,562.91 = **£31,408.64** (exact).
  - **The rise from 56.0% to 57.8% is the window rolling onto 1 Jan (5 of 6 units already booked) and open 2 Dec nights lapsing. It is not new demand.**
- **Reconciling next 60 (126/380 → 125/379):** 2 Dec leaves −2 booked / −7 inventory / −£353.42; 31 Jan enters +1 booked (P05 £353.17) and +6 inventory (P04, P05, P11, P13, P14, P20). 126 − 2 + 1 = **125**; 380 − 7 + 6 = **379**; £34,803.64 − £353.42 + £353.17 = £34,803.39 against **£34,803.40** (1p rounding).
- PriceLabs `forward_occ_30` in kpi_pack (P04 62.1%, P05 79.3%, P06 20.7%, P11 69.0%, P12 30.0%, P13 58.6%, P20 79.3%) keeps blocked and handback nights in the denominator and uses a PriceLabs window. Smoobu is the truth.

### What changed overnight (2 Dec 07:22Z → 3 Dec 07:21Z)
- **Mapped units: 0 new bookings, 0 cancellations, 0 amount or date changes, 0 new blocks. Confirms the Dispatcher.**
  - One record was touched: P12 Booking.com 4–7 Dec (£766.54) shows `modifiedAt` 2 Dec 16:54:30 (was 24 Nov 20:40:06). Dates, status, amounts and every price element are identical to yesterday. Cause NOT CHECKED.
  - **Last booking made on a mapped unit: P04 Airbnb, 30 Nov 00:12. That is 79 h 09 min before the pull.** Last cancellation on a mapped unit: P11, 28 Nov 19:23.
- **Unmapped units changed (the Dispatcher's "Scott Ellis unchanged" is wrong):**
  - **Scott Ellis Booking.com 30 Dec–4 Jan CANCELLED 2 Dec 19:19:03** (made 24 Nov; 5 n, room £2,238.40, total £2,388.40).
  - Scott Ellis 15 Dec block removed (2 Dec 19:26:48).
  - **Eagle Wharf 19: first booking** (below).

### Nights that lapsed unsold
**2 Dec (last night): 5 unit-nights, £1,640 at the Smoobu list price** (Smoobu `/api/rates`, 2 Dec 07:22Z). Every night open yesterday stayed unsold: P05 £390 (min 2, orphan), P06 £316 (min 1), P11 £165 (min 2), P12 £204 (min 2), P14 £565 (min 3, special setup). List prices, not lost revenue. P13 and P20 were booked.

**Tonight (3 Dec), open at 07:21Z: 3 unit-nights, £1,058 at list.**

| Ref | 3 Dec price / min today | Yesterday | Note |
|---|---|---|---|
| P11 | £245, min 1 | £187, min 2 | Single night before the 4 Dec arrival. Min dropped to 1, so it is sellable (it would have been an orphan at min 2). Price +£58. |
| P12 | £248, min 1 | £212, min 2 | Same: single night before the 4 Dec arrival, now min 1, price +£36. |
| P14 | £565, min 3 | £565, min 3 | Special setup; open run to the end of the window. |

### P12: pace to the 13 Dec handback
- **Stays 3–13 Dec 2026 as of 3 Dec 2026: 3 n / £766.54. Same window 2025 as of 3 Dec 2025: 11 n / £2,144.30. Δ −8 n / −£1,377.76 / −64.3% revenue (−72.7% nights). Class: Soft (day 6).** Source: `rm.metrics.on_the_books` on `data/snapshots/2026-12-03/reservations.csv`, cancellations excluded both sides.
  - Yesterday −9 n / −£1,517.22 / −66.4%. Change: 2 Dec 2025 left STLY (−1 n / −£139.46; 12 → 11, £2,283.76 → £2,144.30, exact). No booking made on 3 Dec 2025 falls in the window. OTB unchanged (2 Dec was open). **The gap narrows only because a night sold last year and unsold this year left the window.**
  - kpi_pack `pace_30` (not handback-aware): 3 n / £766.54 vs 27 n / £5,733.11 = −24 n / −86.6%. `pace_90`: 3 n vs 58 n / £10,005.83 = −55 n / −92.3%.
- **Managed nights left: 11 (3–13 Dec): 3 booked (4–6 Dec Booking.com), 8 open = 27.3%.** Open: 3 Dec £248 min 1 (tonight); 7–13 Dec £244 / £243 / £251 / £248 / £276 / £296 / £257 = £1,815, min 3 ×5 / 2 / 2 (Smoobu 3 Dec 07:21Z). **13 Dec is still min 2**, so a stay that leaves on 13 Dec strands 13 Dec. Per-night prices up £19–£47 vs yesterday's pull (7–13 Dec £1,708 → £1,815); the cause belongs to the pricelabs agent.

### 7-day pickup, net of cancellations
- **Window:** bookings made 27 Nov–3 Dec to 07:21Z (Smoobu `created-at`); cancellations dated by `modifiedAt`. Mapped units only. Same method as yesterday.
- **Gross made: 5 bookings / 18 n / £2,951.85**, all confirmed. **Cancelled in window: 3 / 13 n / £2,573.69** (P11 5–8 Dec £656.07; P12 7–14 Dec £1,432.42; P13 7–10 Dec £485.20).
- **Net: +5 n / +£378.16.** Yesterday +6 n / +£804.16.
- **Reconciliation:** 26 Nov leaves the window with one booking (P20 Airbnb 5–6 Dec, 1 n, £426.00, made 26 Nov 16:51) and no cancellation. Nothing enters. +6 − 1 = **+5**; £804.16 − £426.00 = **£378.16** (exact).
- kpi_pack `pickup_7d` (gross, confirmed) now shows P20 0 (the 26 Nov booking aged out); P04 3 / 10 / £1,161.26, P06 1 / 4 / £948.60, P11 1 / 4 / £841.99 unchanged.
- Not counted: Eagle Wharf 19 (+6 n / +£889.92, made 2 Dec), Eagle Wharf 13 (+5 n / +£884.16, made 1 Dec), Scott Ellis cancellation (−5 n / −£2,238.40). All unmapped.

| Ref | Made 27 Nov–3 Dec (n / £) | Cancelled in window (n / £) | Net n / £ |
|---|---|---|---|
| P04 | 10 / £1,161.26 | — | +10 / +£1,161.26 |
| P06 | 4 / £948.60 | — | +4 / +£948.60 |
| P11 | 4 / £841.99 | 3 / £656.07 | +1 / +£185.92 |
| P12 | 0 | 7 / £1,432.42 | −7 / −£1,432.42 |
| P13 | 0 | 3 / £485.20 | −3 / −£485.20 |
| **P20** | 0 (26 Nov booking aged out) | — | **0** (was +1 / +£426.00) |
| P01, P02, P05, P07, P08, P09, P10, P14 | 0 | — | 0 |

### Pace vs STLY, other units
- **P04, P05, P06, P11, P13, P20: UNKNOWN: no STLY** (no bookings made on or before 3 Dec 2025 for these units). kpi_pack shows STLY 0; that is missing history. OTB next 30 (Smoobu = kpi_pack `pace_30` otb): P04 19 n / £2,314.87; P05 24 / £13,060.90; P06 7 / £1,717.42; P11 20 / £4,766.05; P13 18 / £3,540.00; P20 24 / £5,242.88.
- P02: kpi_pack 0 vs STLY 15 n / £1,598.10. Blocked on purpose, not assessed.

### Eagle Wharf 13 / 19 (Smoobu 3593000 / 3593001), reported separately, NOT in portfolio KPIs
**Calendars (Smoobu 3 Dec 07:21Z; reservations and `/api/rates` agree on every night):**

| | Next 30 (3 Dec–1 Jan) booked / blocked / open | Next 60 (3 Dec–31 Jan) booked / blocked / open |
|---|---|---|
| Eagle Wharf 13 | 4 / 4 / 22 | 5 / 4 / 51 |
| Eagle Wharf 19 | **6** / 4 / 20 | **6** / 4 / 50 |

- Blocks: "Blocked channel" 1–6 Dec on both (nights 3–6 Dec in window). Open runs: 13 is open 7–28 Dec and from 3 Jan; 27 Dec (£234, min 7) and 28 Dec (£302, min 6) cannot start a stay before the 29 Dec arrival. 19 is open from 13 Dec. No orphan on either.

**Eagle Wharf 19: first booking, Airbnb, 7–13 Dec (6 nights), made 2 Dec 15:56 (Smoobu `created-at`), last modified 16:07:08. Lead time 5 days.**

| Smoobu price element | Amount |
|---|---|
| Base price (room) | **£889.92 = £148.32/night** |
| Cleaning fee | £150.00 |
| Additional guest fee | none |
| Reservation total (`price`) | £1,039.92 |
| Commission ("Cancellation Host Fee" / commission) | £161.19 (15.5% of total, same rate as other Airbnb stays) |
| Payout ("Cancellation Payout") | £878.73 (= total − commission) |

- **Price at booking.** The last Smoobu rates read before the booking (2 Dec 07:22Z) for 7–12 Dec were £183 / £197 / £207 / £214 / £226 / £209 = **£1,236 (£206.00/n)**, identical to PriceLabs `price` in `data/snapshots/2026-12-02/raw/prices_3593001.json` (refreshed 2 Dec 07:15Z). **Room paid = £889.92 / £1,236 = 0.7200× exactly (= 0.8 × 0.9).** Gap £346.08. The Smoobu rate in force at 15:56 itself is NOT CHECKED (no snapshot between 07:22Z and the booking); the exact 0.7200 match points to it being unchanged.
- **The Dispatcher's 0.573× is not a price-at-booking ratio.** PriceLabs `booked_price` on booked nights is not frozen at booking: on Eagle Wharf 19 it was £180 / £192 / £191 / £201 / £230 / £211 (£1,205) on 2 Dec 07:15Z and is £233 / £247 / £249 / £267 / £284 / £274 (£1,554) on 3 Dec 07:02Z, after PriceLabs repriced the flat. Against the 2 Dec `booked_price` the ratio is 0.739×; against today's it is 0.573×. On Eagle Wharf 13 the same field moved from £1,293 (2 Dec) to £1,382 (3 Dec) for the NYE nights with no booking change.
- **No weekly discount applies** (6 nights, below 7), so "weekly discount on top" does not fit. The 0.72 result matches the hidden 0.9 Airbnb layer × 20% new-listing offer stack (a-airbnb-rules). Which Airbnb discounts Airbnb actually applied is NOT CHECKED (Smoobu gives amounts only).

**Eagle Wharf 13 NYE booking (Airbnb 29 Dec–3 Jan, 5 n): LIVE.**
- Smoobu `type` is "modification of booking" (not "cancellation"); `modifiedAt` 1 Dec 22:34:39, unchanged since; price elements identical to yesterday (room £884.16 = £176.83/n; cleaning £150; additional guest fee £150; total £1,184.16; commission £183.54; payout £1,000.62). Smoobu rates show 29 Dec–2 Jan unavailable; PriceLabs shows them "Booked" (ADR £176.83).
- **"Cancellation Payout" / "Cancellation Host Fee" is Smoobu's standard label for Airbnb price elements, not a cancellation signal:** it is present on 289 of the 291 non-cancelled Airbnb reservations in today's pull (including both live Scott Ellis Airbnb stays and Eagle Wharf 19).
- The 0.72 stack would imply a pre-booking rate of £1,228 for 13's stay; 13's Smoobu rate before 1 Dec 22:15 was never snapshotted, so 13's ratio at booking stays NOT CHECKED (0.684× is against the post-booking `booked_price`).

### Scott Ellis Gardens (Smoobu / PriceLabs 3588993), apartment level only, not in portfolio KPIs
- **2 live reservations (was 3):** Airbnb 21–26 Dec (made 22 Nov; room £1,481.76); Airbnb 26–29 Dec (made 29 Nov; room £1,180.80). **Booking.com 30 Dec–4 Jan cancelled 2 Dec 19:19** (5 n, room £2,238.40). Blocks: 20 Nov–9 Dec (nights); the 15 Dec block was removed 2 Dec 19:26.
- **Next 30 (3 Dec–1 Jan): 8 booked, 7 blocked, 15 open** (yesterday 10 / 9 / 11: 2 Dec block left; 30–31 Dec booked → open; 15 Dec block → open; 1 Jan entered open). **Next 60 (3 Dec–31 Jan): 8 booked, 7 blocked, 45 open** (yesterday 13 / 9 / 38).
- Open runs: 10–20 Dec (11 n; 10 Dec £335 min 3, 14–16 Dec £314 / £311 / £323 min 2); **29 Dec onwards** (29 Dec £696, 30 Dec £680, min 4; 3 Jan £302 min 4). **The 29 Dec orphan is gone**: 29 Dec is now the first night of an open run through New Year (was £1,409, min 1, between two stays). NYE (30 Dec–3 Jan) is unsold again.

### 18 Oct base rises: running effect (same method, recomputed from the 3 Dec pull)
**Raised group (P01, P05, P06, P09, P11, P12): +35 n / +£9,263.15 including P06; like-for-like +16 n / +£5,166.08. Unchanged, third flat day.** Made 35 / 130 n / £28,490.02; cancelled 18 / 95 n / £19,226.87; like-for-like excludes the 5 P06 stays on reopened nights (19 n / £4,097.07).
- Per unit (unchanged): P01 0 / £0; P05 +12 / +£4,915.21; P06 +25 / +£5,442.84 (like-for-like +6 / +£1,345.77); P09 −3 / −£244.70; P11 −3 / −£1,166.74; P12 +4 / +£316.54.
- **Comparison groups, unchanged:** P04 +57 n / +£7,094.93 (`total_gbp`; +£4,607.53 counting import-batch stays without basePrice as £0). P13 +24 n / +£4,219.45. Unraised (P02, P08, P10, P14, P20) +55 n / +£10,584.37.
- No booking or cancellation on any of these units since yesterday, so nothing could move. The P13 base change 250 → 270 reported by the Dispatcher affects P13's comparison role from now on (P13 is no longer an unraised control). Caveats as before (markup changes, stacked promotions, Reyhan's overrides, P06 reopenings; 1–22 bookings per unit).

### Per-property table
**Column sources:** Occ30 / ADR30 / RevPAR30 from kpi_pack `last30` (3 Nov–2 Dec). Fwd occ30 from Smoobu 3 Dec 07:21Z, 3 Dec–1 Jan, non-blocked and handback-aware (kpi_pack `market_occ_30` in brackets). Pace30 as above. Pickup 7d = made 27 Nov–3 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 90.0% | £152.13 | £136.92 | no non-blocked night (block to 20 Dec, handback after) (41%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (53%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (57%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 76.7%† | £129.88† | £99.57† | 63.3% 19/30 (27%) | UNKNOWN: no STLY | +10 / +£1,161.26 | Unclassifiable (60–85%, no STLY) |
| P05 | St John's Wood | 76.7% | £461.35 | £353.70 | 80.0% 24/30 (52%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £204.05 | £136.04 | 70.0% 7/10 non-blocked (51%) | UNKNOWN: no STLY | +4 / +£948.60 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (29%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 26.7% | £130.89 | £34.90 | handed back (54%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 60.0% | £102.69 | £61.61 | handed back (44%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 53.3% | £105.96 | £56.51 | handed back (34%) | — | 0 | Not classified: handed back |
| P11 | Camden | 60.0% | £177.46 | £106.47 | 66.7% 20/30 (50%) | UNKNOWN: no STLY | +1 / +£185.92 | Unclassifiable (60–85%, no STLY) |
| P12 | Mile End | 60.0% | £173.88 | £104.33 | 27.3% 3/11 to handback (46%) | **−8 n / −£1,377.76 / −64.3%** handback-aware (pack −86.6%) | −7 / −£1,432.42 | **Soft** |
| P13 | Shepherd's Bush (one flat) | 70.0% | £131.16 | £91.81 | 64.3% 18/28 (49%) | UNKNOWN: no STLY | −3 / −£485.20 | Unclassifiable (60–85%, no STLY) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (47%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 56.7% | £186.41 | £105.63 | 80.0% 24/30 (41%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases (import-batch stays carry the Smoobu `price`).

**Classes:** Compressed 0; On track 0; Soft 2 (P12, P14); Unclassifiable 11 (P01, P04, P05, P06, P11, P13, P20, P15–P19); Not classified 6 (P02, P03, P07 policy blocks; P08, P09, P10 handed back). **No class change.** All forward moves are the window roll: P04 18/29 → 19/30 (blocked 2 Dec left, booked 1 Jan entered); P05 23/30 → 24/30; P06 7/11 → 7/10; P11 19/30 → 20/30; P12 3/12 → 3/11; P13 18/28 and P20 24/30 unchanged (booked 2 Dec left, booked 1 Jan entered).

**Next 30 and next 60, Smoobu, handback-aware (from 3 Dec):**

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 |
| P04 | 19/30 / £2,314.87 | 21/60 | 35.0% | £2,584.05 |
| P05 | 24/30 / £13,060.90 | 29/60 | 48.3% | £15,395.90 |
| P06 | 7/10 / £1,717.42 | 7/10 | 70.0% | £1,717.42 (block from 13 Dec) |
| P11 | 20/30 / £4,766.05 | 21/60 | 35.0% | £5,046.65 |
| P12 | 3/11 / £766.54 | 3/11 | 27.3% | £766.54 |
| P13 | 18/28 / £3,540.00 | 19/58 | 32.8% | £3,792.28 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| P20 | 24/30 / £5,242.88 | 25/60 | 41.7% | £5,500.56 |
| **Total** | **115/199 = 57.8% / £31,408.64** | **125/379** | **33.0%** | **£34,803.40** |

**Last 365 nights** (kpi_pack `last365`, 3 Dec 2025–2 Dec 2026). Changed since yesterday: P02, P12, P13, P20.

| Ref | Occ | ADR | RevPAR | Revenue |
|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 |
| P02 | 77.8% | £129.65 | £100.88 | £36,820.74 |
| P05 | 63.3% | £382.06 | £241.79 | £88,255.01 |
| P06 | 40.8% | £232.28 | £94.82 | £34,609.65 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 |
| P11 | 82.2% | £174.60 | £143.51 | £52,380.97 |
| P12 | 79.5% | £194.77 | £154.75 | £56,482.37 |
| P13 | 83.6% | £156.44 | £130.73 | £47,715.33 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 9.9% | £174.29 | £17.19 | £6,274.45 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings, last 365): **identical to yesterday for every unit** (no booking or amount change). P01 20 bookings, lead 15 d, stay 5 n, Airbnb 79.9 / Website 13.3 / Booking.com 6.8%; P02 69, 36 d, 4 n, Airbnb 54.5 / Booking.com 42.3 / Direct 3.2%; P04 10, 13 d, 4 n, Airbnb 82.0 / Booking.com 18.0%; P05 62, 44 d, 4 n, Airbnb 100%; P06 37, 12 d, 4 n, Airbnb 76.0 / Booking.com 24.0%; P07 5, 3 d, 4 n, Airbnb 100%; P08 22, 15 d, 6 n, Airbnb 77.3 / Booking.com 22.7%; P09 25, 18 d, 5 n, Airbnb 57.3 / Booking.com 41.2 / Direct 1.5%; P10 22, 12 d, 5 n, Airbnb 69.3 / Booking.com 27.6 / Website 3.1%; P11 74, 26 d, 4 n, Booking.com 55.0 / Airbnb 43.1 / Agoda 1.9%; P12 75, 31 d, 4 n, Booking.com 89.1 / Airbnb 10.9%; P13 86, 22 d, 3 n, Booking.com 52.1 / Airbnb 47.0 / Agoda 0.9%; P14 1, 57 d, 10 n, Airbnb 100%; P20 11, 8 d, 4 n, Airbnb 100%.

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 3 Dec 07:21Z. P13 read as one calendar; handbacks respected. Definition: an open run where no arrival night's minimum stay fits before the next booking, block or handback.
- **Min-stay changes on open nights since yesterday:** P11 3 Dec 2 → 1; P12 3 Dec 2 → 1; P13 13–18 Dec 3 → 2 (both twins); P20 17–18 Dec 3 → 2. Source of the changes (PriceLabs last-minute rule or edit) belongs to the pricelabs agent.

**Result: 1 orphan night in the next 30 (yesterday 2); 0 in days 31–60.**

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| **P13** | **9 Dec** | £170 / £166 (twins), min 2 | **ORPHAN, day 2.** Single night between the 7–8 Dec block (1 Dec 17:54Z) and the 10 Dec arrival. |
| P05 | 2 Dec | — | Lapsed unsold last night (was the orphan at £390, min 2). |
| P12 | 3 Dec | £248, min 1 | Not an orphan any more (min 2 → 1). Tonight only. |
| P12 | 7–13 Dec (to the handback) | £1,815, min 3 ×5 / 2 / 2 | Not an orphan. **Risk unchanged:** a stay leaving on 13 Dec strands 13 Dec (min 2). |
| P11 | 3 Dec | £245, min 1 | Not an orphan (min 2 → 1). Tonight only. |
| P11 | 8 Dec | £259, min 1 | Single night, sellable, unsold (day 6). |
| P11 | 23–25 Dec | £288 / £262 / £270 = £820, min 3 / 2 / 2 | Exact-only: 3 n from 23 Dec or 2 n from 24 Dec. |
| P04 | 13–15 Dec | £165 / £162 / £161 = £488, min 3 | Exact 13–16 Dec stay only. |
| P04 | 6–9 Dec; 20–23 Dec | £632; £810, min 3 | Not orphans. A 3-night sale in either leaves 1 night that cannot sell at min 3. |
| P05 | 7–8 Dec; 13–14 Dec | £427 / £423; £453 / £441, min 2 | Exact 2-night runs. |
| P06 | 6–7 Dec | £293 / £268, min 2 | Exact 2-night run. |
| Scott Ellis | 29 Dec | £696, min 4 | **No longer an orphan:** the 30 Dec–4 Jan cancellation opened 29 Dec–3 Jan. Unmapped. |

**Single nights at min 1 (bookable):** P05 21 Dec £2,222 and 29 Dec £2,618; P06 12 Dec £535; P11 3 Dec £245 (tonight) and 8 Dec £259; P12 3 Dec £248 (tonight); P20 26 Dec £623.

### Gaps to fill (open nights next 30, 3 Dec–1 Jan, Smoobu 3 Dec 07:21Z): 84 nights
- **P12 (8), the last nights before the 13 Dec handback:** 3 Dec (£248, tonight); 7–13 Dec (£1,815).
- **P13 (10):** 9 Dec (£170 / £166, orphan at min 2); 13–21 Dec (9 n, £2,254 / £2,190, min 2).
- **P04 (11):** 6–9 Dec (£632); 13–15 Dec (£488, exact); 20–23 Dec (£810).
- **P11 (10):** 3 Dec (£245, tonight); 8 Dec (£259); 14–18 Dec (£1,007); 23–25 Dec (£820).
- **P05 (6):** 7–8 Dec (£850); 13–14 Dec (£894); 21 Dec (£2,222, min 1); 29 Dec (£2,618, min 1).
- **P06 (3):** 6–7 Dec (£561, min 2); 12 Dec (£535, min 1).
- **P20 (6):** 14–18 Dec (£1,459, min 3 / 3 / 3 / 2 / 2); 26 Dec (£623, min 1).
- **P14 (30):** every night at £565 (special setup, numbers only).
- **P01:** none (no inventory). 8 + 10 + 11 + 10 + 6 + 3 + 6 + 30 = **84 = 199 − 115**.

### Notes for Corentin (confirm, not new proposals)
1. **P13 7–8 Dec block** (1 Dec 17:54Z, reason not on record) still strands 9 Dec; confirm it is intended.
2. **Eagle Wharf 19 first stay paid 0.720× the last Smoobu rate before booking** (£889.92 vs £1,236, gap £346.08), the full 0.8 × 0.9 Airbnb stack; this updates a-airbnb-rules (the channel agent owns the total).
3. **Scott Ellis lost its NYE Booking.com stay (30 Dec–4 Jan, £2,238.40 room)** on 2 Dec 19:19, and the 15 Dec block was removed 7 minutes later. Unmapped unit; reported for awareness.
4. Carried: P12 handback block runs 14 Dec 2026–29 Jun 2029 (policy says 21 Oct 2027; last night 13 Dec agrees). P01 block runs to 20 Dec (policy gap block ends 17 Dec). Scott Ellis and Eagle Wharf 13 / 19 are not in our property list.

Data gaps:
- **Eagle Wharf 19 price at the booking minute (2 Dec 15:56):** NOT CHECKED (no Smoobu or PriceLabs read between 07:22Z and the booking); the 07:22Z Smoobu rate is used. Which Airbnb discounts applied: NOT CHECKED (Smoobu amounts only).
- **Eagle Wharf 13 price at booking (1 Dec 22:15):** NOT CHECKED (no pre-booking rate snapshot); its 0.684× is against a post-booking `booked_price`.
- **PriceLabs `booked_price`** changes after booking, so it cannot serve as "price at booking"; no frozen price-at-booking field exists in the snapshot.
- **Cause of the P12 4–7 Dec `modifiedAt` touch (2 Dec 16:54:30) and of the Scott Ellis cancellation:** NOT CHECKED.
- **STLY:** none on or before 3 Dec 2025 except P02 and P12. Pace is UNKNOWN for P01, P04–P11, P13, P14 and P20.
- **Lapsed-night values** are Smoobu list prices, not lost revenue.
- **Smoobu pagination:** full pull missed 2 records and duplicated 2 ids; month pulls recovered them; totals reconcile with the CSV (726 = 726).
- **P04 import batch** (no basePrice): affects P04 last30 and the base-rise comparison. P04 last365 and pace are null (kpi_pack).
- **Market, comps, channel checks:** kpi_pack `missing` lists `market.csv`, `comps.csv`, `channel_checks.csv` as empty for 3 Dec, so ARI, RGI and price percentiles are null.
- **Missing from kpi_pack:** P03 not in Smoobu; P08, P09, P10 forward occupancy null (handback); P15–P19 not mapped.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded).
- **PriceLabs connector:** 0 live calls. PriceLabs facts come from `data/snapshots/2026-12-02/raw/` and `data/snapshots/2026-12-03/raw/` and `reports/2026-12-03/kpi_pack.json`.
