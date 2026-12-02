## Occupancy & performance

**Portfolio, last 30 nights (2 Nov–1 Dec 2026), 14 units with Smoobu history:** 213 n, £39,374.15, occupancy 50.7%, ADR £184.86, RevPAR £93.75 (`reports/2026-12-02/kpi_pack.json` `portfolio_last30`). Room revenue only (Smoobu basePrice; cleaning excluded). It includes the P13 alteration (−£307.83).
- **Reconciliation to yesterday (1–30 Nov, 215 n / £40,104.81):**
  - P13 28 Nov–1 Dec alteration: 0 n, −£307.83 (below).
  - 1 Nov leaves: −5 booked (P01 £152.13, P05 £347.85, P06 £177.83, P08 £135.32, P10 £105.96 = £919.09).
  - 1 Dec enters: +3 booked (P04 £150.99, P06 £171.01, P20 £174.27 = £496.27). **P05, P11, P12, P13 and P14 lapsed unsold on 1 Dec** (below).
  - 215 − 5 + 3 = **213**. £40,104.81 − £307.83 − £919.09 + £496.27 = £39,374.16 against **£39,374.15** (1p rounding). My recomputation from the live Smoobu pull gives 213 n / £39,374.16 (`occ02/nov.py`).

**Last 365 nights (2 Dec 2025–1 Dec 2026):** 2,287 n, £424,067.31, occupancy 48.2%, ADR £185.43, RevPAR £89.37 (kpi_pack `portfolio_last365`). Yesterday 2,287 n / £424,240.02.
- P13 alteration −£307.83. 1 Dec 2025 leaves −2 n (P02 £70.70, P12 £139.46). 1 Dec 2026 enters +2 n (P06 £171.01, P20 £174.27). P04 is excluded from last365, as yesterday.
- 2,287 − 2 + 2 = 2,287. £424,240.02 − £307.83 − £210.16 + £345.28 = £424,067.31 (exact).

**Booked next 30 (2–31 Dec): 112 of 200 non-blocked nights = 56.0%, £30,199.15 room revenue on the books.** Yesterday 110/205 = 53.7%, £29,132.51.
**Booked next 60 (2 Dec–30 Jan): 126/380 = 33.2%, £34,803.64.** Yesterday 128/385 = 33.2%, £34,946.73.
- **Source:** live Smoobu GET `/api/reservations` (guest and reference fields dropped) and GET `/api/rates`, pulled 2 Dec 07:22:38Z. Scratch copies and scripts are in `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ02/` (`smoobu_res.json`, `smoobu_res_wide.json`, `smoobu_rates.json`, `pull.py`, `an.py`, `recon.py`, `diff.py`, `gaps.py`, `nov.py`, `pick_rise.py`).
  - **Pagination fault, sixth day running:** the full pull returned 900 rows / 898 unique ids. Month-by-month pulls recovered 2 records (P09 26–27 Jun 2026; P11 26–29 Jun 2026), both outside every forward window.
  - **726 reservation rows on mapped units.** They match `data/snapshots/2026-12-02/reservations.csv` row for row (726 = 726, 0 differences, including the P13 £210.07 room amount).
  - Reservations and `/api/rates` agree on every unit-night in the next 60: 0 mismatches. P13 is read as one calendar (both twins). Scott Ellis and the two Eagle Wharf flats are not counted.
- **Excluded:** P02, P03 and P07 (blocked on purpose, policy). Handbacks (policy `handbacks`): P08, P09 and P10 are fully out; **P12 after 13 Dec**; P01 after 20 Dec. Blocks: **P01 to 20 Dec (no inventory in the next 30 or 60)**; P06 from 13 Dec.
- **Reconciling next 30 (110/205 → 112/200):**
  - 1 Dec leaves: −3 booked (£496.27, above) and −8 inventory (3 booked + 5 open: P05, P11, P12, P13, P14).
  - **Two new blocks on mapped units:** −3 inventory (P04 2 Dec; P13 7–8 Dec).
  - 31 Dec enters: +5 booked (P04 £134.59, P05 £637.74, P11 £280.61, P13 £252.29, P20 £257.68 = £1,562.91) and +6 inventory (P14 open).
  - Night-by-night diff of 2–30 Dec against yesterday's pull: no booking change and no per-night revenue change. The only changes are the 3 nights that went from open to blocked.
  - 110 − 3 + 5 = **112**; 205 − 8 − 3 + 6 = **200**. £29,132.51 − £496.27 + £1,562.91 = **£30,199.15** (exact).
  - **The rise from 53.7% to 56.0% comes from the window rolling and from 3 open nights being blocked. It is not new demand.**
- **Reconciling next 60 (128/385 → 126/380):**
  - 1 Dec leaves: −3 booked, −8 inventory, −£496.27. New blocks: −3 inventory.
  - 30 Jan enters: +1 booked (P05 £353.17) and +6 inventory (P04, P05, P11, P13, P14, P20).
  - 128 − 3 + 1 = **126**; 385 − 8 − 3 + 6 = **380**. £34,946.73 − £496.27 + £353.17 = £34,803.63 against **£34,803.64** (1p rounding).
- PriceLabs `forward_occ_30` in kpi_pack (P04 62.1%, P05 79.3%, P06 24.1%, P11 65.5%, P12 27.3%, P13 58.6%, P20 79.3%) keeps blocked and handback nights in the denominator and uses a PriceLabs window. Smoobu is the truth.

### What changed overnight (1 Dec 07:18Z → 2 Dec 07:22Z)
- **Mapped units: 0 new bookings and 0 cancellations.** This confirms the Dispatcher.
- **P13 Airbnb 28 Nov–1 Dec (3064856, made 18 Oct 10:58, checked out 1 Dec): amounts changed at 1 Dec 16:16:38.** Smoobu price elements, before → after:

| Element | Before (modified 16 Nov) | After (modified 1 Dec 16:16) | Change |
|---|---|---|---|
| Base price (room) | £517.90 | £210.07 | **−£307.83** |
| Cleaning fee | £100.00 | £99.78 | −£0.22 |
| Reservation total (`price`) | £617.90 | £309.85 | −£308.05 (50.1% of the original remains) |
| Commission ("Cancellation Host Fee") | £95.78 | £48.03 | −£47.75 |
| Payout ("Cancellation Payout") | £522.12 | £261.82 | −£260.30 |
| "Total Paid Amount" (new element) | — | £522.12 | equals the old payout |

  - Commission is 15.5% of the total both before and after (£95.78 / £617.90; £48.03 / £309.85), so the fee rate did not change. The total was cut by about half after the stay. This fits an Airbnb alteration or partial refund. Airbnb's own reason (resolution centre, guest refund or host-initiated change) is NOT CHECKED. The new "Total Paid Amount £522.12" element cannot be explained from Smoobu: it equals the old payout.
  - **Effect on the November close (1–30 Nov):** nights are unchanged (all 3 nights are November nights). **215 n / £40,104.81 → 215 n / £39,796.98.** Occupancy is still 51.2%; ADR goes from £186.53 to **£185.10**; RevPAR goes from £95.49 to **£94.75**. P13 November goes from 20 n / £2,883.07 / ADR £144.15 to **20 n / £2,575.24 / ADR £128.76** (kpi_pack P13 `last30` agrees: £2,575.24, £128.76).
  - P13 last365 goes from £47,844.01 to £47,536.18 (−£307.83, kpi_pack). P13 booking profile is now Booking.com 52.1% / Airbnb 47.0% / Agoda 0.9% (was 51.8 / 47.3 / 0.9).
- **P04 Booking.com 25 Nov–2 Dec:** check-out time changed from 11:00 to 13:30 at 1 Dec 11:37:23. Dates and amounts are unchanged (£1,056.90).
- **New blocks on mapped units:**
  - **P04 2 Dec**, created 1 Dec 11:37:14 (9 s before the check-out change). The night was open at £381, min 1. It is blocked now (Smoobu £474, unavailable). Reason NOT CHECKED.
  - **P13 7–8 Dec** on 3064856, created 1 Dec 17:54:48. Both twins are now unavailable on 7–8 Dec (were £178 / £187 open). Reason NOT CHECKED. **It creates an orphan on 9 Dec (below).**
- **Unmapped:** a block on both Eagle Wharf flats for 1–6 Dec (created 1 Dec 18:25), and the first Eagle Wharf booking (below). Scott Ellis: no change.

### Nights that lapsed unsold
**1 Dec (last night): 5 unit-nights, £1,645 at the Smoobu list price** (Smoobu `/api/rates`, 1 Dec 07:18Z). All 5 nights that were open yesterday stayed unsold:

| Ref | 1 Dec price / min |
|---|---|
| P05 | £445, min 2 |
| P11 | £213, min 2 |
| P12 | £235, min 3 |
| P13 | £187 / £187, min 1 (both twins; fifth day unsold as a single night) |
| P14 | £565, min 3 (special setup; numbers only) |

- These are list prices, not lost revenue. P04, P06 and P20 were booked on 1 Dec; P01 and Scott Ellis were blocked.

**Tonight (2 Dec), open at 07:22Z: 5 unit-nights, £1,640 at list.** They lapse unless sold today.

| Ref | 2 Dec price / min | Note |
|---|---|---|
| **P05** | £390, min 2 | **Confirmed: it cannot sell.** 1 Dec lapsed, so 2 Dec is now a single night before the 3 Dec arrival, still at min 2 (it was £445 at yesterday's pull). Orphan. |
| P06 | £316, min 1 | Single night, bookable (reopened night; P06 policy note below) |
| P11 | £165, min 2 | Sells only as 2–3 Dec (was £221 yesterday) |
| P12 | £204, min 2 | Sells only as 2–3 Dec (was £255) |
| P14 | £565, min 3 | Special setup; open run to the end of the window |

- P04 2 Dec was open yesterday (£381, min 1). It is now blocked, so it is not a lapse.

### Eagle Wharf 13 / 19 (Smoobu 3593000 / 3593001), reported separately, NOT in portfolio KPIs
- **Identity.** Smoobu names are "13 Eagle Wharf" and "19 Eagle Wharf": Eagle Wharf House, N1 7EH, 1 bedroom, max occupancy 6, same coordinates (51.534603, −0.0905508). Neither is in `data/id_map.json`, `build/properties.py` or `policy.json` (P21/P22 candidates). PriceLabs (`raw/listing_data.json`): base £295, min £165, max £850 on both; push on; last pushed 1 Dec 21:28:06Z / 21:28:19Z; `recommended_base_price` "Unavailable".
- **Calendars (Smoobu reservations, which agree with `/api/rates` on every night):**

| | Next 30 (2–31 Dec) booked / blocked / open | Next 60 (2 Dec–30 Jan) booked / blocked / open |
|---|---|---|
| Eagle Wharf 13 (3593000) | 3 / 5 / 22 | 5 / 5 / 50 |
| Eagle Wharf 19 (3593001) | 0 / 5 / 25 | 0 / 5 / 55 |

  - **Blocks:** one "Blocked channel" record on each flat for 1–7 Dec (nights 1–6 Dec), created 1 Dec 18:25. The Dispatcher saw 3–6 Dec blocked in PriceLabs; Smoobu shows the block from 1 Dec.
  - Open runs: 13 is open 7–28 Dec and from 3 Jan; 19 is open from 7 Dec onwards. No orphan. On 13, 27 Dec (min 7) and 28 Dec (min 6) cannot start a stay before the 29 Dec arrival. They sell only inside a longer stay that arrives earlier.
  - PriceLabs listing data: occupancy next 30 27% (13) / 20% (19) vs market 53%; next 60 18% / 10% vs market 37%.
- **First booking: Eagle Wharf 13, Airbnb, 29 Dec–3 Jan (5 nights, covers NYE), made 1 Dec 22:15 (Smoobu `created-at`); last modified 22:34:39.**
  - Smoobu price elements: room £884.16 = **£176.83/night**; cleaning £150.00; additional-guest fee £150.00; total £1,184.16. Commission £183.54 (15.5% of the total, the same rate as other Airbnb stays); payout £1,000.62.
  - **Lead time: 28 days** (1 Dec → 29 Dec).
  - **Price at booking:** PriceLabs `booked_price` for 29 Dec–2 Jan is £262 / £256 / £258 / £262 / £255 = £1,293 (£258.60/n) (`raw/prices_3593000.json`). **The room paid is 0.684× that.** The flat was last pushed at 21:28Z, 47 minutes before the booking. Smoobu's own rate at the moment of booking is NOT CHECKED (no Smoobu rates snapshot between 21:28Z and 22:15Z). The unbooked twin 19 shows £265 / £263 / £261 / £249 / £252 = £1,290 in Smoobu today (0.685×). No 7-night discount applies to a 5-night stay. Which Airbnb discounts apply (new-listing promotion, last-minute or other rules) is NOT CHECKED. The Dispatcher's 0.72 hypothesis (0.8 × 0.9) does not match 0.684 exactly.
  - **N1 market (PriceLabs `get_neighbourhood_data`, listing 3593000, Nearby Listings compset of 232, read 2 Dec):** 1-BR category, 186 listings: 25th / 50th / 75th / 90th percentile prices £138 / £172 / £211 / £245. The window for these percentiles is not stated in the payload. Price-surge insight: market prices (Studio–2 BR band) are 26.9% above surrounding dates on 28–31 Dec, with a marker of £332.40 on 31 Dec. Market occupancy rises 22.6% on 28 Dec–1 Jan (marker 55.1% on 28 Dec). These are market figures for a different bedroom band and unstated windows, so no money-left-on-the-table figure is computed. Pricing is the strategy director's call.
  - **Twin check (for the pricelabs agent):** PriceLabs `booked_price` is identical on both flats for every date from 3 Dec to 31 Jan. The PriceLabs `price` (and Smoobu's rate) differs on 18 Dec–1 Jan, with 13 higher than 19 (for example 29 Dec: 13 £281, 19 £265). Elsewhere it is identical, so the Dispatcher's "identical on every date" holds for `booked_price`, not for `price`.

### Scott Ellis Gardens (Smoobu / PriceLabs 3588993), apartment level only
- **No change overnight.** There are still 3 reservations: Airbnb 21–26 Dec (made 22 Nov); Airbnb 26–29 Dec (made 29 Nov); Booking.com 30 Dec–4 Jan (made 24 Nov). Blocks: 20 Nov–9 Dec (nights) and 15 Dec.
- **Next 30 (2–31 Dec): 10 booked, 9 blocked, 11 open** (yesterday 9 / 10 / 11: blocked 1 Dec left, booked 31 Dec entered). **Next 60 (2 Dec–30 Jan): 13 booked, 9 blocked, 38 open** (yesterday 13 / 10 / 37).
- Open runs: 10–14 Dec; 16–20 Dec; **29 Dec single night, now £1,409, min 1** (was £1,374); 4 Jan onwards. No orphan. Not counted in any portfolio figure (t-scott-ellis-2011).

### 7-day pickup, net of cancellations
- **Window:** bookings made 26 Nov–2 Dec to 07:22Z (Smoobu `created-at`); cancellations dated by `modifiedAt`. Same method as yesterday (`occ02/pick_rise.py`). Mapped units only.
- **Gross made:** 6 bookings / 19 n / £3,377.85, all still confirmed. This matches kpi_pack `pickup_7d` summed (P04 3/10/£1,161.26, P06 1/4/£948.60, P11 1/4/£841.99, P20 1/1/£426.00). The pack figure is gross.
- **Cancelled in the window:** 3 / 13 n / £2,573.69 (P11 5–8 Dec £656.07; P12 7–14 Dec £1,432.42; P13 7–10 Dec £485.20).
- **Net: +6 n / +£804.16.** Yesterday +4 n / +£596.48.
- **Reconciliation:** 25 Nov leaves the window. It held one booking (P11 Booking.com 25–27 Nov, 2 n, £280.67) and one cancellation (P04 Booking.com 10–14 Dec, 4 n, £488.35). Nothing enters, because no mapped unit took a booking or a cancellation since yesterday's pull. +4 − 2 + 4 = **+6**; £596.48 − £280.67 + £488.35 = **£804.16** (exact).
- **The rise is a cancellation ageing out, not new demand.** Zero bookings in 55 hours on mapped units (last: P04 made 30 Nov 00:12).
- Not counted: Eagle Wharf 13 (+5 n / +£884.16, made 1 Dec, unmapped). The P13 alteration (−£307.83) is not a booking or a cancellation and is outside pickup.

| Ref | Made 26 Nov–2 Dec (n / £) | Cancelled in window (n / £) | Net n / £ |
|---|---|---|---|
| P04 | 10 / £1,161.26 (10–13, 16–20, 24–27 Dec; Airbnb) | — (the 25 Nov cancellation aged out) | **+10 / +£1,161.26** (was +6 / +£672.91) |
| P06 | 4 / £948.60 (8–12 Dec Airbnb) | — | +4 / +£948.60 |
| P11 | 4 / £841.99 (4–8 Dec Booking.com) | 3 / £656.07 (5–8 Dec) | **+1 / +£185.92** (was +3 / +£466.59) |
| P12 | 0 | 7 / £1,432.42 (7–14 Dec) | −7 / −£1,432.42 |
| P13 | 0 | 3 / £485.20 (7–10 Dec) | −3 / −£485.20 |
| P20 | 1 / £426.00 (5–6 Dec Airbnb) | — | +1 / +£426.00 |
| P01, P02, P05, P07, P08, P09, P10, P14 | 0 | — | 0 |

### Pace vs STLY
Cancellations are excluded on both sides (`rm.metrics.on_the_books` on `data/snapshots/2026-12-02/reservations.csv`).
- **P12, handback-aware.** Stays 2–13 Dec 2026 as of 2 Dec 2026 vs 2–13 Dec 2025 as of 2 Dec 2025: **3 n / £766.54 vs 12 n / £2,283.76 = −9 n / −£1,517.22 / −66.4% revenue** (−75.0% on nights). **Class: Soft** (day 5). It is more than 10% behind STLY, and forward occupancy of 25.0% (3/12) is below 60%. Yesterday −10 n / −£1,656.67 / −68.4%.
  - OTB is unchanged at 3 n / £766.54 (4–7 Dec Booking.com). 1 Dec was open, so nothing left the OTB side.
  - STLY: 1 Dec 2025 leaves (−1 n / −£139.46). The two bookings made on 2 Dec 2025 are for 18–21 Dec 2025 and 31 Jan 2026, both outside the window. 13 − 1 = 12; £2,423.21 − £139.46 = £2,283.75 against £2,283.76 (1p rounding).
  - The gap narrows only because a night sold last year and unsold this year left the window.
  - kpi_pack `pace_30` (not handback-aware): 3 n / £766.54 vs 27 n / £5,710.47 = −24 n / −86.6%. `pace_90`: 3 n vs 59 n / £10,145.28 = −56 n / −92.4%. Nothing after 13 Dec is inventory.
  - **Last managed nights before the 13 Dec handback: 12 (2–13 Dec): 3 booked (4–6 Dec), 9 open.** 2–3 Dec: £204 / £212, min 2 / 2 (exact 2-night stay). 7–13 Dec: £225 / £221 / £229 / £229 / £259 / £291 / £254 = £1,708, min 3 ×5 / 2 / 2. **13 Dec is still min 2, not min 1**, so a stay that leaves on 13 Dec strands 13 Dec.
- **P04, P05, P06, P11, P13, P20: UNKNOWN: no STLY** (earliest bookings made 20 Oct 2026, 16 Feb 2026, 28 Apr 2026, 9 Dec 2025, 11 Dec 2025, 10 Oct 2026). kpi_pack shows STLY 0 for these. That is missing history, not zero demand. OTB next 30: P04 18 n / £2,180.27; P05 23 / £12,423.16; P06 7 / £1,717.42; P11 19 / £4,485.44; P13 18 / £3,466.86; P20 24 / £5,159.46 (Smoobu = kpi_pack `pace_30` otb).
- **P02:** kpi_pack 30-day 0 vs STLY 15 n / £1,549.50; 90-day 0 vs 38 n / £3,925.59. Blocked on purpose, not assessed.
- **All other units: UNKNOWN (no STLY).**

### November close (1–30 Nov 2026), restated for the P13 alteration
**Portfolio November 2026: 215 n, £39,796.98, occupancy 51.2% of 420 unit-nights, ADR £185.10, RevPAR £94.75** (was £40,104.81 / £186.53 / £95.49). Source: live Smoobu wide pull, 2 Dec 07:22Z (`occ02/nov.py`), same method as yesterday. Smoobu block records cover 106 of the 420 unit-nights (unchanged); occupancy on the 314 unblocked unit-nights is 68.5% (unchanged).
- Only P13 changes: 20 n / **£2,575.24** / ADR **£128.76** (was £2,883.07 / £144.15). Every other unit is as in yesterday's table (`reports/2026-12-01/sections/occupancy.md`).
- November 2025 comparison is still UNKNOWN except P12 (2026 18 n / £3,129.85 vs 2025 26 n / £3,813.92: −8 n / −£684.07 / −17.9%; ADR +£27.19).

### 18 Oct base rises: running effect, recomputed (same method)
**Method:** every booking made from 19 Oct (Smoobu `created-at`, including later-cancelled ones), minus every cancellation after 18 Oct 20:33 (`modifiedAt`). Recomputed in full from the 2 Dec 07:22Z pull, using the current `total_gbp` (room) of each booking.

**Raised group (P01, P05, P06, P09, P11, P12): +35 n / +£9,263.15 including P06; like-for-like +16 n / +£5,166.08. Both are unchanged.** No booking and no cancellation on any of these units overnight.
- Made: 35 / 130 n / £28,490.02. Cancelled: 18 / 95 n / £19,226.87. Like-for-like excludes the 5 P06 stays on reopened nights (19 n / £4,097.07).
- Per unit (unchanged): P01 0 / £0; P05 +12 / +£4,915.21; P06 +25 / +£5,442.84 (like-for-like +6 / +£1,345.77); P09 −3 / −£244.70 (handed back); P11 −3 / −£1,166.74; P12 +4 / +£316.54.

**Comparison groups:**
- **P13 recomputed after the alteration: +24 n / +£4,219.45 (unchanged).** The altered stay (Airbnb 28 Nov–1 Dec) was made **18 Oct 10:58**, before the window opens (19 Oct; rise logged 18 Oct 20:33), so its −£307.83 does not enter the measure. Made 8 / 41 n / £7,180.25; cancelled 4 / 17 n / £2,960.80.
- **P04: +57 n / +£7,094.93** using `total_gbp` (made 22 / 92 n / £12,304.22; cancelled 8 / 35 n / £5,209.29). Counting import-batch records without a basePrice as £0 gives +£4,607.53. Unchanged.
- Unraised (P02, P08, P10, P14, P20): +55 n / +£10,584.37 (P20 alone +46 / +£9,382.77). Unchanged.
- **Reading:** a second flat day. Caveats as before: the Booking.com markup changes, stacked promotions, Reyhan's overrides and the P06 reopenings cannot be separated out. Samples are 1–22 bookings per unit.

### Per-property table
**Column sources:** Occ30 / ADR30 / RevPAR30 from kpi_pack `last30`, 2 Nov–1 Dec. Fwd occ30 from Smoobu at 2 Dec 07:22Z, 2–31 Dec, non-blocked and handback-aware (kpi_pack `market_occ_30` in brackets). Pace30 as in the section above. Pickup 7d is made 26 Nov–2 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 93.3% | £152.13 | £141.99 | **no non-blocked night** (block to 20 Dec, handback after) (41%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (52%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (56%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 76.7%† | £129.88† | £99.57† | 62.1% 18/29 (26%) | UNKNOWN: no STLY | +10 / +£1,161.26 | Unclassifiable (60–85%, no STLY) |
| P05 | St John's Wood | 80.0% | £456.62 | £365.29 | 76.7% 23/30 (51%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 70.0% | £202.80 | £141.96 | 63.6% 7/11 non-blocked (50%) | UNKNOWN: no STLY | +4 / +£948.60 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (28%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 30.0% | £131.38 | £39.41 | handed back after 13 Nov (53%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 60.0% | £102.69 | £61.61 | handed back after 26 Nov (44%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 56.7% | £105.96 | £60.05 | handed back after 18 Nov (34%) | — | 0 | Not classified: handed back |
| P11 | Camden | 60.0% | £177.46 | £106.47 | 63.3% 19/30 (50%) | UNKNOWN: no STLY | +1 / +£185.92 | Unclassifiable (60–85%, no STLY) |
| P12 | Mile End | 60.0% | £173.88 | £104.33 | 25.0% 3/12 to handback (45%) | **−9 n / −£1,517.22 / −66.4%** handback-aware (pack −86.6%) | −7 / −£1,432.42 | **Soft** |
| **P13** | Shepherd's Bush (one flat) | 66.7% | **£128.76** | **£85.84** | **64.3% 18/28** (48%) | UNKNOWN: no STLY | −3 / −£485.20 | **Unclassifiable** (60–85%, no STLY; was Soft at 56.7%) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (46%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 56.7% | £186.94 | £105.93 | 80.0% 24/30 (40%) | UNKNOWN: no STLY | +1 / +£426.00 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases (import-batch stays carry the Smoobu `price`).

**Classes:** Compressed 0; On track 0; Soft 2 (P12, P14); Unclassifiable 11 (P01, P04, P05, P06, P11, P13, P20, P15–P19); Not classified 6 (P02, P03, P07 policy blocks; P08, P09, P10 handed back).
- **Class change: P13 Soft → Unclassifiable** (17/30 = 56.7% → 18/28 = 64.3%). There was no P13 sale. The open 1 Dec left, the booked 31 Dec (£252.29) entered, and the 7–8 Dec block took 2 open nights out of the denominator. This is not a demand improvement.
- Other moves are all from the window roll or a block: P04 18/30 → 18/29 (1 Dec booked left, 31 Dec booked entered, 2 Dec blocked); P05 22/30 → 23/30; P06 8/12 → 7/11; P11 18/30 → 19/30; P12 3/13 → 3/12; P20 24/30 unchanged.

**Next 30 and next 60, Smoobu, handback-aware (from 2 Dec):**

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 |
| P04 | 18/29 / £2,180.27 | 21/59 | 35.6% | £2,584.05 |
| P05 | 23/30 / £12,423.16 | 28/60 | 46.7% | £15,042.73 |
| P06 | 7/11 / £1,717.42 | 7/11 | 63.6% | £1,717.42 (block from 13 Dec) |
| P11 | 19/30 / £4,485.44 | 21/60 | 35.0% | £5,046.65 |
| P12 | 3/12 / £766.54 | 3/12 | 25.0% | £766.54 |
| P13 | 18/28 / £3,466.86 | 20/58 | 34.5% | £3,971.43 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| P20 | 24/30 / £5,159.46 | 26/60 | 43.3% | £5,674.82 |
| **Total** | **112/200 = 56.0% / £30,199.15** | **126/380** | **33.2%** | **£34,803.64** |

**Last 365 nights** (kpi_pack `last365`, 2 Dec 2025–1 Dec 2026). Changed since yesterday: P02, P06, P12, P13, P20.

| Ref | Occ | ADR | RevPAR | Revenue |
|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 |
| P02 | 78.1% | £129.44 | £101.07 | £36,891.44 |
| P05 | 63.3% | £382.06 | £241.79 | £88,255.01 |
| P06 | 40.8% | £232.28 | £94.82 | £34,609.65 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 |
| P11 | 82.2% | £174.60 | £143.51 | £52,380.97 |
| P12 | 79.7% | £194.58 | £155.13 | £56,621.82 |
| P13 | 83.3% | £156.37 | £130.24 | £47,536.18 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 9.6% | £174.29 | £16.71 | £6,100.19 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings, last 365). **Change since yesterday: P13 only** (revenue shares after the alteration).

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
| P12 | 75 | 31 d | 4 n | Booking.com 89.1% / Airbnb 10.9% |
| **P13** | 86 | 22 d | 3 n | **Booking.com 52.1% / Airbnb 47.0% / Agoda 0.9%** |
| P14 | 1 | 57 d | 10 n | Airbnb 100% |
| P20 | 11 | 8 d | 4 n | Airbnb 100% |

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 2 Dec 07:22Z (`occ02/gaps.py`). P13 is read as one calendar; handbacks are respected.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.
- **Min-stay changes on open nights since yesterday's pull (2 Dec–30 Jan):** none.

**Result: 2 orphan nights in the next 30, both new (yesterday 0); 0 in days 31–60.**

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| **P05** | **2 Dec (tonight)** | £390, min 2 | **ORPHAN.** Single night before the 3 Dec arrival; created when 1 Dec lapsed. |
| **P13** | **9 Dec** | £158 / £154 (twins), min 2 | **ORPHAN.** Single night between the new 7–8 Dec block (1 Dec 17:54Z) and the 10 Dec arrival. |
| P04 | 13–15 Dec | £158 / £154 / £156 = £468, min 3 | Not an orphan: sells only as one exact 13–16 Dec stay (policy P04 min 3). |
| P04 | 20–23 Dec | £194 / £195 / £195 / £198 = £782, min 3 | Not an orphan. **Risk unchanged:** a 3-night sale leaves 1 night that cannot sell at min 3. |
| P04 | 6–9 Dec | £149 / £150 / £152 / £148 = £599, min 3 | Not an orphan. |
| P12 | 2–3 Dec | £204 / £212 = £416, min 2 / 2 | Exact 2-night stay only. |
| P12 | 7–13 Dec (to the handback) | £1,708, min 3 ×5 / 2 / 2 | Not an orphan. **Risk:** a stay that leaves on 13 Dec strands 13 Dec (min 2). |
| P11 | 2–3 Dec | £165 / £187 = £352, min 2 / 2 | Exact 2-night stay only. |
| P11 | 8 Dec | £260, min 1 | Single night at min 1, sellable, unsold (day 5). |
| P11 | 14–18 Dec | £177 / £180 / £184 / £202 / £289 = £1,032, min 3 / 3 / 3 / 2 / 2 | Not an orphan. |
| P11 | 23–25 Dec | £281 / £260 / £269 = £810, min 3 / 2 / 2 | Exact-only: 3 n from 23 Dec or 2 n from 24 Dec. |
| P05 | 7–8 Dec; 13–14 Dec | £375 / £373; £405 / £392, min 2 | Exact 2-night runs. |
| P06 | 6–7 Dec | £278 / £257, min 2 | Exact 2-night run. |
| P13 | 13–21 Dec | £1,976 (3064856) / £1,922 (3090701), min 3 ×6 / 2 ×3 | Not an orphan. |
| Scott Ellis | 29 Dec | £1,409, min 1 | Single night between two stays, bookable, unsold. Unmapped. |

**Single nights at min 1 (bookable):** P05 21 Dec £2,164 and 29 Dec £2,554; P06 2 Dec £316 (tonight) and 12 Dec £500; P11 8 Dec £260; P20 26 Dec £599. Scott Ellis 29 Dec £1,409 (unmapped).

**Next 31–60 days:** no orphan. All units are open from 3–4 Jan to 30 Jan in single long runs at min 3; P05 is booked again 29–30 Jan.

### Gaps to fill (open nights next 30, 2–31 Dec, Smoobu 2 Dec 07:22Z): 88 nights
- **P12 (9), the last nights before the 13 Dec handback:** 2–3 Dec (£416); 7–13 Dec (£1,708).
- **P13 (10):** 9 Dec (£158 / £154, orphan at min 2); 13–21 Dec (9 n, £1,976 / £1,922).
- **P04 (11):** 6–9 Dec (£599); 13–15 Dec (£468, exact); 20–23 Dec (£782).
- **P05 (7):** 2 Dec (£390, orphan, tonight); 7–8 Dec (£748); 13–14 Dec (£797); 21 Dec (£2,164, min 1); 29 Dec (£2,554, min 1).
- **P06 (4):** 2 Dec (£316, min 1, tonight); 6–7 Dec (£535, min 2); 12 Dec (£500, min 1).
- **P11 (11):** 2–3 Dec (£352); 8 Dec (£260); 14–18 Dec (£1,032); 23–25 Dec (£810).
- **P14 (30):** every night at £565 (special setup, numbers only).
- **P20 (6):** 14–18 Dec (£1,454, min 3); 26 Dec (£599, min 1).
- **P01:** none (no inventory).
- 9 + 10 + 11 + 7 + 4 + 11 + 30 + 6 = 88 = 200 − 112.
- Prices are Smoobu's live values. The Dispatcher reports that Smoobu is stale against PriceLabs on P04, P05, P11 and P13 (no overnight push), and guests see the Smoobu value. That push issue belongs to the pricelabs agent.

### Notes for Corentin (confirm, not new proposals)
1. **Two blocks created on 1 Dec on mapped units with no reason on record:** P04 2 Dec (open at £381, min 1, sellable) and P13 7–8 Dec (the P13 block strands 9 Dec as an orphan). Confirm both are intended.
2. **P13 28 Nov–1 Dec Airbnb:** the total was cut by half after check-out (room −£307.83, payout −£260.30). Confirm whether this was a refund to the guest.
3. **P06 is a policy intentional-block listing.** The nights reopened on 24 Nov (2, 6–7 and 12 Dec) still count as inventory, as yesterday.
4. **Carried:** the P12 Smoobu handback block runs 14 Dec 2026–29 Jun 2029, while policy says 21 Oct 2027 (last night 13 Dec agrees). The P01 block runs to 20 Dec, while policy's gap block ends 17 Dec. Scott Ellis, Eagle Wharf 13 and Eagle Wharf 19 are not in our property list.

Data gaps:
- **P13 alteration cause:** Airbnb's reason for the 50% cut, and the meaning of the "Total Paid Amount £522.12" element, are NOT CHECKED (Smoobu shows amounts only).
- **Eagle Wharf 13 price at booking:** Smoobu's rate at 22:15 on 1 Dec is NOT CHECKED (no rates snapshot between the 21:28Z push and the booking). The PriceLabs `booked_price` is used instead. Which Airbnb discounts or promotions apply to Eagle Wharf is NOT CHECKED.
- **N1 market comparison for Eagle Wharf:** PriceLabs percentiles have no stated date window, and the surge marker is for a Studio–2 BR band. No like-for-like NYE comparison is available, so none is computed.
- **Reasons for the P04 2 Dec and P13 7–8 Dec blocks:** NOT CHECKED.
- **STLY:** none on or before 2 Dec 2025 except P02 and P12. Pace is UNKNOWN for P01, P04–P11, P13, P14 and P20.
- **November year-on-year:** UNKNOWN for every unit except P12.
- **Lapsed-night values** are Smoobu list prices, not lost revenue.
- **Smoobu pagination:** the full pull missed 2 records and duplicated 2 ids. Month pulls recovered them; totals reconcile with the CSV (726 = 726).
- **P04 import batch** (no basePrice): affects P04 last30 and the base-rise comparison figure. P04 last365 and pace are null (kpi_pack).
- **Market, comps and channel checks:** kpi_pack `missing` lists `market.csv`, `comps.csv` and `channel_checks.csv` as empty for 2 Dec, so ARI, RGI and price percentiles are null.
- **Missing from kpi_pack:** P03 is not in Smoobu; P08, P09 and P10 forward occupancy is null (handback); P15–P19 are not mapped.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded).
- **PriceLabs connector:** 1 live read-only call (`get_neighbourhood_data`, 3593000, summary). Other PriceLabs facts come from `data/snapshots/2026-12-02/raw/` and `reports/2026-12-02/kpi_pack.json`.
