## Occupancy & performance

**Portfolio, last 30 nights (31 Oct–29 Nov 2026), the 14 units with Smoobu history:** 218 n, £40,635.05, occupancy 51.9%, ADR £186.40, RevPAR £96.75 (`reports/2026-11-30/kpi_pack.json` `portfolio_last30`). Room revenue only (Smoobu basePrice; cleaning excluded).
- Yesterday (30 Oct–28 Nov) it was 220 n / £40,766.79.
  - 30 Oct leaves: −9 booked (P01 £162.31, P04 £120.65, P06 £177.83, P08 £131.25, P10 £105.96, P11 £188.46, P12 £159.39, P13 £127.66, P20 £176.64 = £1,350.15).
  - 29 Nov enters: +7 booked (P01 £152.13, P04 £150.99, P06 £171.01, P11 £179.58, P12 £217.80, P13 £172.63, P20 £174.27 = £1,218.41). **P14 29 Nov lapsed unsold; P05 29 Nov was blocked.**
  - 220 − 9 + 7 = 218. £40,766.79 − £1,350.15 + £1,218.41 = £40,635.05 (exact). Per-night figures from `data/snapshots/2026-11-30/reservations.csv`.

**Last 365 nights (30 Nov 2025–29 Nov 2026):** 2,285 n, £423,861.57, occupancy 48.2%, ADR £185.50, RevPAR £89.33 (kpi_pack `portfolio_last365`). Yesterday 2,280 n / £422,965.98.
- 29 Nov 2025 leaves −1 (P12 £171.84). 29 Nov 2026 enters +6 (P04 is excluded from last365: £1,218.41 − £150.99 = £1,067.42). 2,280 − 1 + 6 = 2,285; £422,965.98 − £171.84 + £1,067.42 = £423,861.56 (1p rounding).
- Most units' Smoobu history starts in 2026, so this understates a full year. P04 last365 is null in the pack.

**Booked next 30 (30 Nov–29 Dec): 109 of 207 non-blocked nights = 52.7%, £28,238.50 room revenue on the books.** Yesterday 105/209 = 50.2%, £27,749.14.
**Booked next 60 (30 Nov–28 Jan): 131/387 = 33.9%, £35,262.45.** Yesterday 131/389 = 33.7%, £35,698.27.
- **Source:** live Smoobu GET `/api/reservations` (guest and reference fields dropped) and GET `/api/rates`, pulled 30 Nov 07:22:03Z. Scratch copies and scripts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ30/` (`smoobu_res.json`, `smoobu_rates.json`, `pull.py`, `an.py`, `recon.py`, `diff.py`, `gaps.py`, `pick_rise.py`).
  - **Pagination fault, fourth day running:** the full pull returned 870 rows / 869 unique ids. Month-by-month pulls recovered the same in-window record as before (P11 3–5 Jul 2026). 15 recovered records ended before the window and were discarded.
  - **726 reservation rows on mapped units** (incl. cancellations, excl. blocks) in my window. `reservations.csv` holds 727: the extra row is P12 Booking.com 27–30 Nov 2025, which departed on 30 Nov 2025 and falls outside my window. 725 − 1 (that row ageing out) + 2 new = 726. This agrees with the Dispatcher's 727 (+2) on the CSV basis. The Scott Ellis stays (unmapped, now 3) are reported separately.
  - Reservations and `/api/rates` agree on every unit-night in the next 60: 0 mismatches. P13 read as one calendar (both twins). Scott Ellis not counted.
- **Excluded:** P02, P03, P07 (blocked on purpose, policy). Handbacks (policy `handbacks`): P08, P09, P10 fully out; **P12 after 13 Dec**; P01 after 20 Dec. Blocks: **P01 30 Nov–20 Dec (so P01 has no inventory in the next 30 or 60)**; P06 from 13 Dec. No block was created or removed on a mapped unit overnight.
- **Reconciling next 30 (105/209 → 109/207):**
  - 29 Nov leaves: −7 booked (£1,218.41, list above), −8 inventory (P14 was open).
  - **New P04 Airbnb 16–20 Dec: +4 booked, +£437.58. New P04 Airbnb 24–27 Dec: +3 booked, +£345.01.** Both on nights that were open, so inventory is unchanged.
  - 29 Dec enters: +4 booked (P04 £134.59, P11 £280.61, P13 £252.29, P20 £257.68 = £925.17), +6 inventory (P05 and P14 open).
  - Night-by-night diff of 30 Nov–28 Dec against yesterday's pull: only P04 16–19 and 24–26 Dec changed.
  - 105 − 7 + 4 + 3 + 4 = **109**; 209 − 8 + 6 = **207**. £27,749.14 − £1,218.41 + £437.58 + £345.01 + £925.17 = **£28,238.49** against £28,238.50 (1p per-night rounding).
- **Reconciling next 60 (131/389 → 131/387):**
  - 29 Nov leaves −7 booked / −8 inventory / −£1,218.41. The two P04 stays: +7 / +£782.59. 28 Jan enters: 0 booked / +6 open (P04, P05, P11, P13, P14, P20).
  - 131 − 7 + 7 = **131**; 389 − 8 + 6 = **387**; £35,698.27 − £1,218.41 + £782.59 = **£35,262.45** (exact).
- PriceLabs `forward_occ_30` in kpi_pack (P01 0.0%, P04 58.6%, P05 72.4%, P06 27.6%, P11 58.6%, P12 23.1%, P13 55.2%, P20 79.3%) uses a 1 Dec start and a different denominator (blocked and handback nights stay in it). Smoobu is the truth.

### What changed overnight (29 Nov 07:19Z → 30 Nov 07:22Z)
- **Reservation rows on mapped units: 2 new bookings (both P04 Airbnb), 0 cancellations, 0 new blocks.** One modification with no visible change: P11 Booking.com 4–8 Dec (`modifiedAt` 28 Nov 23:28:49 → 29 Nov 10:07:21). Dates, amount, commission and price elements are unchanged; which field changed is UNKNOWN. Scott Ellis: 1 new booking (below).
- **No Booking.com booking or cancellation overnight**, so yesterday's Booking.com counts since 24 Oct are unchanged.

### The two new P04 Barking Airbnb bookings (Smoobu 3562176)
| Stay | Made (Smoobu `created-at`) | Lead | Room | Cleaning | Other fee | Commission | Room £/n |
|---|---|---|---|---|---|---|---|
| **16–20 Dec (4 n)** | 30 Nov 00:12 | 16 d | **£437.58** | £142 | — | £89.83 (15.50% of £579.58 total) | **£109.40** |
| **24–27 Dec (3 n, Christmas Eve to Boxing Day nights)** | 29 Nov 23:34 | 25 d | **£345.01** | £142 | Additional Guest Fee £120 | £94.09 (15.50% of £607.01 total) | **£115.00** |

- **Paid vs Smoobu at booking:**
  - Smoobu `/api/rates` 29 Nov 07:19Z: 16–19 Dec £138 / £140 / £144 / £150 = **£572**; 24–26 Dec £151 / £150 / £150 = **£451**.
  - **0.765 × £572 = £437.58 (exact); 0.765 × £451 = £345.015 → £345.01.** Paid is exactly 0.765 of Smoobu on both.
  - **These are the prices at the moment of booking:** PriceLabs `raw/prices_3562176.json` (refreshed 06:42:50Z 30 Nov) carries `booked_price` 138 / 140 / 144 / 150 and 151 / 150 / 150, `booked_date` 2026-11-30 and 2026-11-29, ADR £109.40 and £115.00. So PriceLabs has registered both bookings.
  - 0.765 = 0.85 × 0.90. It matches the channel agent's Airbnb factor of 0.765 at ≤28 days lead (both leads are ≤28 days). The rule set behind it on the Barking listing is NOT CHECKED here.
  - The Smoobu prices 183–198 (16–19 Dec) and 199 (24–26 Dec) read today are booked-night values, not sale prices.
- **Context from the data:** £109.40/n and £115.00/n are both below P04's last-30 ADR of £127.54 (kpi_pack, 31 Oct–29 Nov). They are also below the £134.59/n P04 already holds for 27 Dec–2 Jan (`prices.csv` booked_adr, made 18 Nov).
- **What was left on the table (ESTIMATES, labelled):**
  - **(a) Hidden Airbnb layer:** guests paid £782.59 against a Smoobu price of £1,023, a gap of **£240.41**. This assumes the same stays would have sold at the Smoobu price. For a-airbnb-rules: £4,297.59 + £240.41 = **£4,538.00** on yesterday's "confirmed" basis. The channel agent owns the tally and its method, which I have NOT CHECKED.
  - **(b) Reyhan's −5% (a-reyhan-2011, P04 6–26 Dec):** undoing it (Smoobu ÷ 0.95 = £602.11 + £474.74) adds £53.84 at the Smoobu level, which is **£41.19 paid** through the 0.765 layer. This assumes the override acts multiplicatively on the final price.
  - **(c) At the "about +20%" comp-east supported on 29 Nov for 13–26 Dec (t-p04-xmas-1711):** 1.20 × £1,023 = £1,227.60. That is **£445.01 above paid with no hidden layer (upper bound)**, or £156.51 above paid with the layer kept (£939.10). Elasticity is unknown: at a higher price the stays might not have sold.
- **Which Airbnb listing: NOT CHECKED.** Smoobu records both on apartment 3562176 under Airbnb channel id 3263896, the same id as every other Airbnb booking. That id does not identify the 1657 or 1455 listing. Inference, not verified: a booking arriving through the Smoobu channel manager implies a connected listing (1657), because 1455 is described as unsynced. **Whether 1455 is open on 16–20 Dec or 24–27 Dec (t-p04-doublebook day 31) is NOT CHECKED here** (channel / comp-east).
- **Price movement on the remaining open P04 nights (Smoobu 29 → 30 Nov):** 13–15 Dec £158 / £152 / £136 → £149 / £145 / £146 (−5.7%, −4.6%, +7.4%). **20–23 Dec £146 / £145 / £145 / £150 → £194 / £192 / £191 / £199 (+31.7% to +32.9%, a RISE, not a cut).** `get_user_logs` 28–30 Nov shows no P04 entry, so the engine made this move. Cause NOT CHECKED (pricelabs agent).

### Scott Ellis Gardens (Smoobu / PriceLabs 3588993), apartment level only
- **New reservation: Airbnb, 26–29 Dec 2026 (3 n), made 29 Nov 10:23 (lead 27 d).** Room £1,180.80 (£393.60/n), cleaning £150, commission £206.27 (15.50% of £1,330.80).
  - Smoobu 29 Nov 07:19Z for 26–28 Dec: £513 / £503 / £624 = £1,640. **Paid = 0.72 × £1,640 exactly** (the 0.72 layer, again).
  - It fills the 26–28 Dec run that Reyhan re-set on 28 Nov 20:46–20:47Z (26 and 27 Dec min 3; 28 Dec +5% min 2; `get_user_logs`).
- **Reservations now 3:** Airbnb 21–26 Dec (5 n, £1,481.76, made 22 Nov); **Airbnb 26–29 Dec (new)**; Booking.com 30 Dec–4 Jan (5 n, £2,238.40, made 24 Nov). Blocks unchanged: 20 Nov–9 Dec and 15 Dec.
- **29 Dec is now a single open night between two stays: £1,374, min 1** (Reyhan +150% min 1, 29 Nov 21:27:43Z).
- **Next 30 (30 Nov–29 Dec): 8 booked, 11 blocked, 11 open. Next 60: 13 booked, 11 blocked, 36 open.**
- Reyhan also set Scott Ellis DSOs on 29 Nov at 21:27–21:28Z: removed 3–4 Jan and 7–9 Jan; added 16–18 Dec min 3 and 19–20 Dec min 2.
- Still not in `build/properties.py`, `data/id_map.json` or `policy.json` (t-scott-ellis-2011). Not counted in any portfolio figure.

### 7-day pickup, net of cancellations
- **Window:** bookings made 24–30 Nov to 07:22Z (Smoobu `created-at`); cancellations by `modifiedAt`. Treatment as yesterday (the P11 rebooking counts as a new booking plus a cancellation). Script `occ30/pick_rise.py`.
- **Gross made:** 8 bookings / 24 n / £4,425.06, all still confirmed. This matches kpi_pack `pickup_7d` summed: P04 3/10/£1,161.26, P06 1/4/£948.60, P11 2/6/£1,122.66, P12 1/3/£766.54, P20 1/1/£426.00.
- **Cancelled in the window:** 4 / 17 n / £3,062.04 (P04 10–14 Dec £488.35; P11 5–8 Dec £656.07; P12 7–14 Dec £1,432.42; P13 7–10 Dec £485.20).
- **Net: +7 n / +£1,363.02.** Yesterday −3 n / −£97.36. **Net pickup is positive again.**
- **Reconciliation:**
  - 23 Nov leaves the window. No booking was made that day. One cancellation was dated 23 Nov (P12 4–7 Dec, £677.79, cancelled 21:46): it leaves, giving +3 n / +£677.79.
  - New: P04 16–20 Dec +4 n / +£437.58; P04 24–27 Dec +3 n / +£345.01. The 24–27 Dec booking was made 29 Nov 23:34, after yesterday's 07:19Z pull, so yesterday's figure could not include it.
  - −3 + 3 + 4 + 3 = **+7**; −£97.36 + £677.79 + £437.58 + £345.01 = **+£1,363.02** (exact).
- **Over half of the improvement (+£677.79) is a cancellation ageing out, not new demand.** New demand overnight is the two P04 Airbnb stays only (+7 n / +£782.59).

| Ref | Made 24–30 Nov (n / £) | Cancelled in window (n / £) | Net n / £ |
|---|---|---|---|
| **P04** | **10 / £1,161.26** (10–13 Dec; **16–20 Dec new; 24–27 Dec new**; all Airbnb) | 4 / £488.35 (10–14 Dec Booking.com) | **+6 / +£672.91** (was −1 / −£109.68) |
| P06 | 4 / £948.60 (8–12 Dec Airbnb) | — | +4 / +£948.60 |
| P11 | 6 / £1,122.66 (25–27 Nov; 4–8 Dec; Booking.com) | 3 / £656.07 (5–8 Dec) | +3 / +£466.59 |
| **P12** | 3 / £766.54 (4–7 Dec Booking.com) | **7 / £1,432.42** (7–14 Dec; the 4–7 Dec cancellation aged out) | **−4 / −£665.88** (was −7 / −£1,343.67) |
| P13 | 0 | 3 / £485.20 (7–10 Dec) | −3 / −£485.20 |
| P20 | 1 / £426.00 (5–6 Dec Airbnb) | — | +1 / +£426.00 |
| P01, P02, P05, P07, P08, P09, P10, P14 | 0 | — | 0 |

### Pace vs STLY
Cancellations excluded on both sides (`rm.metrics.on_the_books` on `data/snapshots/2026-11-30/reservations.csv`).
- **P12, handback-aware.** Stays 30 Nov–13 Dec 2026 as of 30 Nov 2026 vs 30 Nov–13 Dec 2025 as of 30 Nov 2025: **3 n / £766.54 vs 14 n / £2,562.67 = −11 n / −£1,796.13 / −70.1% revenue** (−78.6% on nights). **Class: Soft** (day 3). It is behind STLY by more than 10%, and forward occupancy 21.4% (3/14) is below 60%. Yesterday −11 n / −£1,750.17 / −64.0%.
  - OTB: 4 n / £984.34 − 29 Nov booked night leaving (£217.80) = 3 n / £766.54 (exact). What remains is the 4–7 Dec Booking.com stay.
  - STLY: 29 Nov 2025 leaves (−1 n / −£171.84); no booking made on 30 Nov 2025 enters. 15 − 1 = 14; £2,734.51 − £171.84 = £2,562.67 (exact).
  - The −11 n gap holds and the % worsens only because both windows lost their first night. No new P12 loss and no new P12 sale since yesterday.
  - kpi_pack `pace_30` (1 Dec start, not handback-aware): 3 n / £766.54 vs 25 n / £5,388.80 = −22 n / −85.8%. `pace_90`: 3 n vs 56 n / £9,727.70 = −53 n / −92.1%. Nothing after 13 Dec is inventory, so neither is a demand signal.
  - Open P12 inventory before the handback: 11 nights (30 Nov–3 Dec, 7–13 Dec). Tonight (30 Nov) lapses at 07:22Z unsold.
- **P04: UNKNOWN: no STLY.** The earliest P04 booking in Smoobu was made 20 Oct 2026. OTB next 30 is 18 n / £2,213.06 (kpi_pack `pace_30`, matches Smoobu), up from 11 n / £1,446.86; 90-day 23 n / £2,886.02.
- **P13: UNKNOWN: no STLY** (earliest P13 booking made 11 Dec 2025). That means no data, not zero demand. OTB next 30 is 17 n / £3,134.92; 90-day 21 n / £4,144.06 (kpi_pack, matches Smoobu).
- **P11: UNKNOWN: no STLY** (earliest made 9 Dec 2025). OTB next 30 is 17 n / £3,924.23; 90-day 21 n / £5,046.65 (kpi_pack, matches Smoobu).
- **P02:** kpi_pack 30-day 0 vs STLY 11 n / £1,203.97; 90-day 0 vs 34 n / £3,580.06. Blocked on purpose, not assessed.
- **All other units: UNKNOWN (no STLY).**

### 18 Oct base rises: running effect, recomputed (same method)
**Method:** every booking made from 19 Oct (Smoobu `created-at`, including later-cancelled ones), minus every cancellation after 18 Oct 20:33 (`modifiedAt`). Recomputed in full from the 30 Nov 07:22Z pull.

**Raised group (P01, P05, P06, P09, P11, P12): +35 n / +£9,263.15 including P06; like-for-like +16 n / +£5,166.08. Both unchanged.** Nothing moved overnight in the raised group: no booking and no cancellation.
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

**Comparison groups:**
- **P04: +50 n / +£6,312.34 → +57 n / +£7,094.93** using `total_gbp` (made 22 / 92 n / £12,304.22; cancelled 8 / 35 n / £5,209.29). The two new Airbnb stays add +7 n / +£782.59. Counting import-batch records without a basePrice as £0, it is +£3,824.94 → +£4,607.53.
- **P13: +24 n / +£4,219.45 (unchanged).** Made 8 / 41 n / £7,180.25; cancelled 4 / 17 n / £2,960.80.
- Unraised (P02, P08, P10, P14, P20): +55 n / +£10,584.37 (unchanged). P20 alone +46 / +£9,382.77.
- **Reading:** overnight the only movement anywhere is P04 (unraised, comparison), which sold 7 nights at 0.765 × Smoobu, 16 and 25 days out. Caveats as before: the Booking.com markup changes, stacked promotions, Reyhan's overrides (including the 29 Nov evening batch below) and the P06 reopenings cannot be separated out. The sample is 1–22 bookings per unit.

### Per-property table
**Column sources:** Occ30 / ADR30 / RevPAR30: kpi_pack `last30`, 31 Oct–29 Nov. Fwd occ30: Smoobu 30 Nov 07:22Z, 30 Nov–29 Dec, non-blocked and handback-aware (kpi_pack `market_occ_30` in brackets). Pace30: see above. Pickup 7d: made 24–30 Nov, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 100.0% | £152.13 | £152.13 | **no non-blocked night** (block 30 Nov–20 Dec, handback after 20 Dec) (39%) | UNKNOWN: no STLY | 0 | **Unclassifiable: no inventory** (was Compressed on 1/1) |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (51%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (54%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| **P04** | Barking | 73.3%† | £127.54† | £93.53† | **60.0% 18/30** (25%) | UNKNOWN: no STLY | **+6 / +£672.91** | **Unclassifiable** (60–85%, no STLY; was Soft at 36.7%) |
| P05 | St John's Wood | 86.7% | £448.25 | £388.48 | 70.0% 21/30 (50%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 70.0% | £203.45 | £142.42 | 69.2% 9/13 non-blocked (50%) | UNKNOWN: no STLY | +4 / +£948.60 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (27%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 36.7% | £132.10 | £48.44 | handed back after 13 Nov (52%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 60.0% | £102.69 | £61.61 | handed back after 26 Nov (42%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 63.3% | £105.96 | £67.11 | handed back after 18 Nov (32%) | — | 0 | Not classified: handed back |
| P11 | Camden | 60.0% | £177.46 | £106.47 | 56.7% 17/30 (48%) | UNKNOWN: no STLY | +3 / +£466.59 | **Soft** (fwd30 < 60%) |
| P12 | Mile End | 63.3% | £173.12 | £109.64 | 21.4% 3/14 to handback (43%) | **−11 n / −£1,796.13 / −70.1%** handback-aware (pack −85.8%) | −4 / −£665.88 | **Soft** |
| P13 | Shepherd's Bush (one flat) | 63.3% | £142.65 | £90.35 | 56.7% 17/30 (46%) | UNKNOWN: no STLY | −3 / −£485.20 | **Soft** (fwd30 < 60%) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (45%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 50.0% | £188.63 | £94.32 | 80.0% 24/30 (39%) | UNKNOWN: no STLY | +1 / +£426.00 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases: import-batch stays carry the Smoobu `price` because they have no basePrice element.

**Classes:** Compressed 0; On track 0; Soft 4 (P11, P12, P13, P14); Unclassifiable 10 (P01, P04, P05, P06, P20, P15–P19); Not classified 6 (P02, P03, P07 policy blocks; P08, P09, P10 handed back).
- **Class changes:** **P04 Soft → Unclassifiable** (11/30 → 18/30 = 60.0%, exactly on the threshold; the two new Airbnb stays). **P01 Compressed → Unclassifiable** (its last booked night, 29 Nov, left the window; from 30 Nov everything is blocked or handed back).
- Other moves: P12 4/15 → 3/14, P06 10/14 → 9/13 (a booked night left the window); P05 21/29 → 21/30 (the 29 Nov block left, 29 Dec open entered). P11, P13 (17/30) and P20 (24/30) unchanged.

**Next 30 and next 60, Smoobu, handback-aware (from 30 Nov):**

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 |
| **P04** | **18/30 / £2,213.06** | **23/60** | 38.3% | **£2,886.02** |
| P05 | 21/30 / £11,147.68 | 26/60 | 43.3% | £14,336.38 |
| P06 | 9/13 / £2,059.45 | 9/13 | 69.2% | £2,059.45 (block from 13 Dec) |
| P11 | 17/30 / £3,924.23 | 21/60 | 35.0% | £5,046.65 |
| P12 | 3/14 / £766.54 | 3/14 | 21.4% | £766.54 |
| P13 | 17/30 / £3,134.92 | 21/60 | 35.0% | £4,144.06 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| P20 | 24/30 / £4,992.62 | 28/60 | 46.7% | £6,023.35 |
| **Total** | **109/207 = 52.7% / £28,238.50** | **131/387** | **33.9%** | **£35,262.45** |

**Last 365 nights** (kpi_pack `last365`, 30 Nov 2025–29 Nov 2026):

| Ref | Occ | ADR | RevPAR | Revenue |
|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 |
| P02 | 78.4% | £129.24 | £101.27 | £36,962.14 |
| P05 | 63.3% | £382.06 | £241.79 | £88,255.01 |
| P06 | 40.3% | £233.11 | £93.88 | £34,267.62 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 |
| P11 | 82.2% | £174.60 | £143.51 | £52,380.97 |
| P12 | 80.3% | £194.20 | £155.89 | £56,900.74 |
| P13 | 83.0% | £157.33 | £130.61 | £47,671.38 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 9.0% | £174.29 | £15.76 | £5,751.66 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings). **Change since yesterday: P04 only:** 8 → 10 bookings; median lead 8 → 13 d; median stay 4 n; Airbnb 78.3% → 82.0% / Booking.com 21.7% → 18.0%.

| Ref | Bookings | Median lead | Median stay | Channel revenue share |
|---|---|---|---|---|
| P01 | 20 | 15 d | 5 n | Airbnb 79.9% / Website 13.3% / Booking.com 6.8% |
| P02 | 69 | 36 d | 4 n | Airbnb 54.5% / Booking.com 42.3% / Direct 3.2% |
| **P04** | **10** | **13 d** | 4 n | **Airbnb 82.0% / Booking.com 18.0%** |
| P05 | 62 | 44 d | 4 n | Airbnb 100% |
| P06 | 37 | 12 d | 4 n | Airbnb 76.0% / Booking.com 24.0% |
| P07 | 5 | 3 d | 4 n | Airbnb 100% |
| P08 | 22 | 15 d | 6 n | Airbnb 77.3% / Booking.com 22.7% |
| P09 | 25 | 18 d | 5 n | Airbnb 57.3% / Booking.com 41.2% / Direct 1.5% |
| P10 | 22 | 12 d | 5 n | Airbnb 69.3% / Booking.com 27.6% / Website 3.1% |
| P11 | 74 | 26 d | 4 n | Booking.com 55.0% / Airbnb 43.1% / Agoda 1.9% |
| P12 | 76 | 31 d | 4 n | Booking.com 89.2% / Airbnb 10.8% |
| P13 | 86 | 22 d | 3 n | Booking.com 51.8% / Airbnb 47.3% / Agoda 0.9% |
| P14 | 1 | 57 d | 10 n | Airbnb 100% |
| P20 | 11 | 8 d | 4 n | Airbnb 100% |

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 30 Nov 07:22Z (`occ30/gaps.py`). P13 read as one calendar; handbacks respected.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.
- **Edits behind today's min-stay changes:** `get_user_logs` (listing, 28–30 Nov; 1 read-only call) shows a Reyhan batch on 29 Nov at 21:23–21:28Z. This is the "evening batch" refresh. Entries are listed with each gap below.

**Result: 0 orphan nights in the next 30 and 0 in the next 60** (yesterday 3, all P06, £807). Every open night has at least one arrival whose minimum stay fits.

| Ref | Night(s) | Smoobu price / min today (yesterday) | Status |
|---|---|---|---|
| **P06** | **6–7 Dec** | £276 / £263, **min 2** (£270 / £257, min 3) | **RESOLVED 29 Nov 21:26:22Z:** Reyhan DSO 6–7 Dec min 2. Now an exact 2-night run. PriceLabs `prices.csv` now marks both available (were unavailable). |
| **P06** | **12 Dec** | **£500, min 1** (£280, min 3) | **RESOLVED 29 Nov 21:26:31Z / 21:26:40Z:** Reyhan DSO 12 Dec +50% then +75%, min 1. A bookable single night; available in PriceLabs. Reyhan raised the price by 78.6% while opening the night (£280 → £500). For Corentin: confirm or revert. |
| P04 | **13–15 Dec** (between 10–13 Dec and the new 16–20 Dec stay) | £149 / £145 / £146 = £440, min 3 | **Not an orphan:** a 3-night run at min 3 sells as one exact 13–16 Dec stay. It complies with the policy (P04 never below 3 nights, 24 Oct). |
| P04 | **20–23 Dec** (between the two new stays) | £194 / £192 / £191 / £199 = £776, min 3 | **Not an orphan:** a 4-night run at min 3 sells as 20–24 Dec, 20–23 or 21–24. **Risk:** a 3-night sale leaves 1 night that cannot sell at the policy minimum of 3. |
| P12 | 30 Nov–3 Dec | £243 / £228 / £246 / £250 = £967, **min 3 / 3 / 2 / 2** (all 2) | Not an orphan. Reyhan DSO 30 Nov–1 Dec −5% min 3 (21:23:28Z). Sells from 30 Nov (3–4 n), 1 Dec (3 n) or 2 Dec (2 n). Tonight lapses. |
| P12 | 7–13 Dec (to the handback) | £234 / £236 / £240 / £241 / £258 / £271 / £246 = £1,726, **min 3,3,3,3,3,2,2** (2,2,2,2,3,3,3) | Not an orphan. Reyhan DSOs: 7–11 Dec −5% min 3 (21:23:40Z); 12–13 Dec min 2, no price change (21:23:46Z). **13 Dec is min 2, not min 1.** **Risk:** a stay departing 13 Dec leaves 13 Dec as a single night at min 2, and it cannot sell because 14 Dec is handed back. |
| P13 | 7–9 Dec | 3064856 £198 / £203 / £203 = £604; 3090701 £180 / £185 / £185; **min 3 / 2 / 2** (2 / 2 / 2) | Not an orphan. Reyhan DSOs 7 Dec −5% min 3 and 8–9 Dec min 2 (21:25:04Z / 21:25:10Z). Sells as 7–10 Dec (3 n) or 8–10 Dec (2 n). A 7 Dec 2-night arrival is no longer possible, so the old 1-night-leftover risk is gone. |
| P11 | 8 Dec | £292, min 1 | Single night at min 1, sellable, unsold (day 3). |
| P05 | 30 Nov–2 Dec | £445 / £456 / £461 = £1,362, **min 3 / 2 / 2** (all 3) | Not an orphan. Reyhan DSOs 30 Nov −5% min 3 and 1–2 Dec −2% min 2 (21:25:49Z / 21:25:56Z). Now also sells as 1–3 Dec (2 n). Tonight lapses. |

**Runs that sell only as one exact stay (no orphan, but no flexibility):** P04 13–15 Dec (3 n at min 3); P05 7–8 Dec (£384 / £372) and 13–14 Dec (£392 / £389), min 2; P06 6–7 Dec (min 2); P11 23–25 Dec (£268 / £252 / £258, min 3 / 2 / 2: 3 n from 23 Dec or 2 n from 24 Dec; Reyhan 23 Dec −2% min 3, 21:24:30Z).

**Single nights at min 1 (bookable):** P04 2 Dec £376 (policy `deprioritised`: not re-raised); P05 21 Dec £2,175 and 29 Dec £2,615; P06 2 Dec £328 and **12 Dec £500 (new)**; P11 8 Dec £292; **P13 1 Dec (3064856 £206 / 3090701 £187), still unsold at 07:22Z**; P20 26 Dec £555. Scott Ellis 29 Dec £1,374 (unmapped).

**Next 31–60 days:** no orphan. All units open from 3–4 Jan to 28 Jan in single long runs at min 3.

**Lapsed:** P14 29 Nov. **Tonight (30 Nov) open:** P05 £445, P11 £213, P12 £243, P14 £565.

### Gaps to fill (open nights next 30, 30 Nov–29 Dec, Smoobu 30 Nov 07:22Z): 98 nights
- **P12 (11), the last fortnight before the 13 Dec handback:** 30 Nov–3 Dec (£967, min 3 / 3 / 2 / 2); 7–13 Dec (£1,726, min 3 / 2).
- **P13 (13):** 1 Dec (min 1); 7–9 Dec (£604 on 3064856, min 3 / 2); 13–21 Dec (9 n, 3064856 £204–£261 = £2,112, min 3; 19–21 Dec min 2 since 29 Nov 21:25:21Z).
- **P04 (12):** 2 Dec (£376, min 1); 6–9 Dec (£141 / £143 / £144 / £141 = £569, min 3); **13–15 Dec (£440, min 3, exact)**; **20–23 Dec (£776, min 3)**. 16–20 and 24–27 Dec are now sold.
- **P05 (9):** 30 Nov–2 Dec (£1,362); 7–8 Dec (£756); 13–14 Dec (£781); 21 Dec (£2,175, min 1); 29 Dec (£2,615, min 1).
- **P06 (4):** 2 Dec (£328, min 1); 6–7 Dec (£539, min 2); 12 Dec (£500, min 1).
- **P11 (13):** 30 Nov–3 Dec (£213 / £221 / £237 / £267 = £938, min 3 / 3 / 2 / 2); 8 Dec (£292); 14–18 Dec (£193 / £211 / £218 / £231 / £288 = £1,141, min 3 / 3 / 3 / 2 / 2); 23–25 Dec (£778).
- **P14 (30):** every night at £565 (special setup, numbers only).
- **P20 (6):** 14–18 Dec (£1,518, min 3); 26 Dec (£555, min 1).
- **P01:** none (no inventory).
- 11 + 13 + 12 + 9 + 4 + 13 + 30 + 6 = 98 = 207 − 109.

### Conflicts for Corentin (confirm or revert, not new proposals)
1. **Reyhan's 29 Nov 21:23–21:28Z batch** (`get_user_logs`): P12 30 Nov–1 Dec and 7–11 Dec −5% (min 3), 12–13 Dec min 2; P11 30 Nov–1 Dec, 14–16 Dec and 23 Dec −2% (min 3); P13 7 Dec −5% min 3, 8–9 Dec and 19–21 Dec min 2; P05 30 Nov −5% min 3, 1–2 Dec −2% min 2; **P06 6–7 Dec min 2 and 12 Dec +75% min 1 (£500)**; P20 1–31 Jan −7% min 3; Scott Ellis DSOs (above). Corentin's direction is to cut PriceLabs discounts, so the new −2%/−5%/−7% cuts are for him to confirm or revert. The min-stay parts removed every orphan. Pricing calls belong to the strategy director.
2. **P06 is a policy intentional-block listing.** 6–7 and 12 Dec are open nights (reopened 24 Nov), so they are counted as inventory, as yesterday.
3. **Carried:** the P12 Smoobu handback block runs 14 Dec 2026–29 Jun 2029, while policy says to 21 Oct 2027 (last night 13 Dec agrees). The P01 block runs 30 Nov–20 Dec, while policy's gap block ends 17 Dec. Scott Ellis is not in our property list (t-scott-ellis-2011).

Data gaps:
- **P04 new bookings:** which Airbnb listing took them (1657 or 1455) is NOT CHECKED; Smoobu's channel id does not distinguish them. Whether 1455 is open on 16–20 / 24–27 Dec is NOT CHECKED. The Barking Airbnb rule set behind 0.765 is NOT CHECKED. Left-on-table figures (a)–(c) are ESTIMATES. The a-airbnb-rules running tally belongs to the channel agent; my +£240.41 uses the Smoobu-minus-paid basis, which I have not checked against their method.
- **P04 20–23 Dec +32% engine move:** cause NOT CHECKED (no P04 log entry 28–30 Nov).
- **P11 4–8 Dec modification** (29 Nov 10:07:21): which field changed is UNKNOWN.
- **Scott Ellis:** status (new property, test or owner use) is UNKNOWN; the 0.72 Airbnb layer cause is NOT CHECKED.
- **Smoobu pagination:** the full pull missed 1 in-window record (P11 3–5 Jul 2026) and duplicated 1 id. Month pulls recovered it; totals reconcile with the CSV (727 = 726 + 1 boundary row).
- **STLY:** none on or before 30 Nov 2025 except P02 and P12, so pace is UNKNOWN for P01, P04–P11, P13, P14 and P20.
- **P04 import batch** (no basePrice): this affects P04 last30 and the base-rise comparison figure. P04 last365 and pace are null (kpi_pack).
- **Market, comps and channel checks:** kpi_pack `missing` lists `market.csv`, `comps.csv` and `channel_checks.csv` as empty for 30 Nov, so ARI, RGI and price percentiles are null.
- **Missing from kpi_pack:** P03 not in Smoobu; P08, P09 and P10 forward occupancy null (handback); P15–P19 not mapped. The pack's forward window starts 1 Dec (`prices.csv` 1 Dec–29 Jan), so 30 Nov is not in it.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded).
- **PriceLabs connector:** 1 live read-only call (`get_user_logs`, listing, 28–30 Nov, 41 entries). Other PriceLabs facts come from `data/snapshots/2026-11-30/raw/` and `prices.csv`.
