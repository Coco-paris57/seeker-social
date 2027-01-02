## Occupancy & performance

**Portfolio, last 30 nights (3 Dec 2026–1 Jan 2027), 14 units with Smoobu history:** 151 n, £38,043.45, occupancy 36.0%, ADR £251.94, RevPAR £90.58 (`reports/2027-01-02/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). On 1 Jan it was 146 n / £36,367.43 / 34.8% / £86.59.
- **Window roll only.** 2 Dec left: 2 n, £353.42 (P13 £179.15, P20 £174.27). 1 Jan entered: 7 n, £2,029.43 (P04 £134.59, P05 £637.74, P06 £260.62, P11 £280.61, P12 £205.90, P13 £252.29, P20 £257.68). 146 − 2 + 7 = **151**; £36,367.43 − £353.42 + £2,029.43 = £38,043.44 (pack £38,043.45, 1p).
- **Unsold tonight (2 Jan), whole Smoobu account:** P14 (£536, min 4) and SEG (£367, min 3). Every other Smoobu unit is booked or blocked (Smoobu `/api/rates`, 2 Jan 06:57Z).

**Last 365 nights (2 Jan 2026–1 Jan 2027):** 2,341 n, £446,775.86, occupancy 49.3%, ADR £190.85, RevPAR £94.16 (kpi_pack `portfolio_last365`; P04 null in the pack).
- 1 Jan 2026 left: 3 n / £441.46 (P02 £119.30, P12 £162.10, P13 £160.06). 1 Jan 2027 entered, excluding P04: 6 n / £1,894.84. 2,338 − 3 + 6 = **2,341**; £445,322.47 − £441.46 + £1,894.84 = £446,775.85 (pack £446,775.86, 1p).
- The two stays that left reservations.csv (P11 26 Dec 2025–1 Jan 2026, P13 28 Dec 2025–1 Jan 2026) had their last nights on 31 Dec 2025, which was already outside yesterday's window. They change only the booking-profile counts (below).
- Per unit (kpi_pack `last365`: nights / occupancy / ADR). Changed: P02 **269** / 73.7% / £130.94; P05 **255** / 69.9% / £397.32; P06 **169** / 46.3% / £234.70; P11 **304** / 83.3% / £177.65; P12 279 / 76.4% / **£193.75**; P13 313 / 85.8% / **£157.58**; P20 **60** / 16.4% / £191.96. Unchanged: P01 170 / 46.6% / £173.47; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P14 10 / 2.7% / £409.84.
- UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2027-01-02/` (reservations.csv 724 rows, raw/listing_data.json, raw/prices_*.json), diffed against `data/snapshots/2027-01-01/`.
- Live Smoobu GETs (read-only), **2 Jan 06:57:18Z**:
  - `/api/reservations` 2025-10-01..2027-05-30: full pull 943 rows / 940 ids. Month pulls found 942 ids, 3 not in the full pull and 1 missing. Union **943 ids**.
  - `/api/reservations?modifiedFrom=` 2026-12-31 / 2027-01-01 / 2027-01-02, including cancellations and price elements.
  - `/api/rates` 1 Jan–30 Apr 2027 (18 apartments).
  - Per-unit GETs with price elements for SEG, EW13 and EW19.
  - Guest, reference and party-size fields were dropped.
- PriceLabs: three read-only calls, one per message:
  - `get_user_logs` (listing, 1–2 Jan).
  - `get_pms_reservations` (Smoobu, booked 1–2 Jan).
  - `get_listing_prices` (P11 Vrbo copy, 3–10 Jan).
- Scratch: `/tmp/claude-0/s/091863761857/scratchpad/occupancy02/`.

### What changed since 1 Jan 06:57Z (whole Smoobu account)
**Two new bookings: the P12 Booking.com stay 7 Jan–4 Feb (28 n) and the SEG Airbnb stay 6–14 Feb (8 n). No cancellations, no new blocks, no night reopened. The dispatcher's reading holds, except that the SEG stay is 6–13 Feb (8 nights, departing 14 Feb), not "about 6–11 Feb".**

| Check | Result |
|---|---|
| reservations.csv row sets, 725 → 724 | **1 row only in 2 Jan:** P12 Booking.com 7 Jan–4 Feb, £2,809.76 room, £443.96 commission, booked 1 Jan, confirmed. **2 rows only in 1 Jan:** P11 Airbnb 26 Dec 2025–1 Jan 2026 and P13 Airbnb 28 Dec 2025–1 Jan 2026 (they left the export window; roll only) |
| Live GET, id diff vs 1 Jan | **2 new, 0 gone.** New: P12 Booking.com 7 Jan–4 Feb and SEG Airbnb 6–14 Feb. 3 existing records show only a new `modifiedAt`; arrival, departure, type and price are unchanged: SEG 29 Dec–2 Jan (1 Jan 13:17), EW13 4 Jan–8 Feb (1 Jan 18:36) and EW19 22–30 Dec (2 Jan 04:37, a past stay) |
| `modifiedFrom=2027-01-01` | **4 records:** the two new stays plus the SEG and EW13 touches above. `modifiedFrom=2027-01-02` returns **0**. It does not return the EW19 touch stamped 2 Jan 04:37 (see Data gaps) |
| Newest `created-at` (Smoobu clock) | P12 **1 Jan 19:19**; SEG 1 Jan 10:06 (was 31 Dec 17:39) |
| PriceLabs `get_pms_reservations` (booked 1–2 Jan) | **The same two, both "booked".** P12 check-in 7 Jan, check-out 4 Feb, 28 days, rental revenue £2,341.47 (= £2,809.76 / 1.2, ex VAT), commission £443.96, `booked_date` 1 Jan 19:19:00Z. SEG 6–14 Feb, 8 days, £1,579.00, cleaning £165, commission £270.32, `booked_date` 1 Jan 10:06:00Z |
| Availability (Smoobu rates, nights from 2 Jan) | **Only two changes: P12 7 Jan–3 Feb closed (28 n) and SEG 6–13 Feb closed (8 n).** No night opened anywhere |
| Unmapped records | **SEG 7 non-block records (was 6): 5 live, 2 cancelled.** EW13 4 and EW19 3 (unchanged) |

**The P12 stay (Smoobu GET and PriceLabs; no guest data)**

| Item | Value |
|---|---|
| Channel / status | Booking.com, confirmed |
| Nights | **28**: 7 Jan–3 Feb, departs 4 Feb |
| Room (Smoobu basePrice, incl. VAT) | **£2,809.76 = £100.35 a night** (ex VAT £2,341.47 = £83.62 a night; Smoobu VAT line £468.29). Cleaning £150 is on top (Smoobu line; blank in reservations.csv) |
| Commission | **£443.96** = 15.8% of room incl. VAT, or 19.0% of room ex VAT. Whether the Visibility Booster is on for these dates: NOT CHECKED. Under policy, commission above 15% is not flagged as a leak unless the booster does not explain it |
| Booked / lead time | 1 Jan 19:19 (Smoobu clock; about 18:19Z if the clock is UTC+1) / **6 days** |
| List on those 28 nights (Smoobu `/api/rates`, read 1 Jan 06:57Z) | **£4,701**, min 3. This equals PriceLabs `price` (`data/snapshots/2027-01-01/raw/prices_2699998.json`, refresh 31 Dec 16:44:59Z). PriceLabs pushed nothing to P12 between 31 Dec 16:45:00Z and 1 Jan 20:09:43Z, so this was the list when the booking was made. PriceLabs "Your Price" (`booked_price`) £5,036; `uncustomized_price` £4,815 |
| Paid vs list | **0.598 of the Smoobu / PriceLabs list.** Against the Booking.com Standard expected under policy (list × 1.15 markup × 0.80 monthly = £4,324.92): **0.650**, i.e. £1,515.16 below it. The gap is consistent, to within £2.52, with a 15% × 10% × 15% promotion stack. That stack is an inference and the breakdown is NOT CHECKED (Booking.com WAF). Per policy, Booking.com promotions stack and are kept; this reports the size only |
| Nights under Reyhan's 31 Dec DSOs | 20 of the 28 (7, 10–14, 17–21, 24–28 Jan, 31 Jan–3 Feb): list £3,222 vs `uncustomized_price` £3,368 |
| Reopened nights (cancelled 20 Jan–20 Feb stay) | **15 of them resold** (20 Jan–3 Feb), list £2,539. The cancelled stay was 31 n / £3,051.13 (£98.42 a night) against £100.35 a night now |
| After the booking | PriceLabs refreshed at 1 Jan 20:09:42Z and shows 7 Jan–3 Feb as Booked, ADR £83.62 (ex VAT). Reyhan saved two P12 DSOs at 20:09:05Z and 20:09:22Z (below) |

**The SEG stay, 7th Smoobu record (Smoobu GET; no guest data)**
- **Channel:** Airbnb. **Nights:** **8** (6–13 Feb, departs 14 Feb).
- **Room (basePrice): £1,579.00 = ADR £197.38.** Cleaning £165 (the £150 card plus £15; no separate linen line on this record; see t-seg-linen-0101). Commission £270.32 (17.1% of room).
- **Booked** 1 Jan 10:06 (Smoobu clock). **Lead time 36 days.**
- **List:** £2,193 on the Smoobu list at 1 Jan 06:57Z, equal to PriceLabs `price` (refresh 31 Dec 16:50:28Z). SEG had no PriceLabs push until 20:18:11Z, so that was the list when the booking was made.
- **Paid 0.720 of list.** That is exactly 0.9 × 0.8 (£1,578.96). Policy expects 0.85 for 7+ nights (£1,864.05), so the stay is **−£285.05 against policy**. This matches the stacking pattern in a-airbnb-rules; the Airbnb breakdown is NOT CHECKED.
- The "Cancellation Host Fee" and "Cancellation Payout" lines equal the commission and payout, the same as on every unmapped Airbnb record. They do not mean the stay was cancelled.

**P11 3–10 Jan block: still there.**
- Smoobu: "Blocked channel", arrival 3 Jan, departure 11 Jan, price £0. Created and last modified 31 Dec 17:39:09 (Smoobu clock); it has not changed since.
- **Author:** Smoobu's API has no author field, so who made the block is NOT CHECKED. Reason: NOT CHECKED.
- **PriceLabs Vrbo copy** (`get_listing_prices`, refresh 1 Jan 20:14:36Z):
  - The 8 nights still carry no booking status, with `occupancy` 1, demand "Unavailable" and prices £140–£155 (total **£1,155**, min 2–3).
  - But its listing_data now counts them as occupied: next_7 43% → 100%, next_30 20% → 43%.
  - Whether the Vrbo listing itself is closed on those nights: NOT CHECKED (no Vrbo read) (t-p11-block-0101).

**The 1 Jan 20:09–20:18Z PriceLabs push wave followed saves.**
- `get_user_logs` shows **62 listing entries, all "Added Date Specific Override" (some copied from the parent), by Reyhan, one IP address on one login, 1 Jan 20:09:05–20:17:25Z.** None fall after 20:17:25Z up to the call.
- By listing:
  - P13 3064856: 6 (+6 copied to 3090701, +6 to Vrbo).
  - P04: 10.
  - P05: 8.
  - P11: 4 (+4 Vrbo).
  - SEG: 6.
  - P20: 4.
  - P06: 3.
  - P12: 2 (+2 Vrbo).
  - EW13: 1.
- Every saved Smoobu listing was pushed 17–85 seconds after its last save (P12 20:09:43Z … SEG 20:18:11Z). EW19 (pushed 20:18:20Z) has no entry, so that push was not save-triggered. The 2 Jan 00:09–06:27Z pushes (P02, P03, P08, P09, P07, P10, P01, P14) have no entries either (daily job; those calendars are all blocked or, for P14, unchanged).
- The saves came after both bookings: P12 at 20:09:05Z, about 1 h 50 min after the P12 booking on the UTC+1 reading (50 min if the Smoobu clock is UTC), and SEG at 20:16Z, about 11 hours after its booking.
- Occupancy consequences only (pricing is for the PriceLabs agent and the director):
  - **P12 6 Jan: +25%, min 1** (Smoobu £166, min 3 → **£281, min 1**). The one-night gap between the 2–6 Jan stay and the new arrival can now be sold as a single night.
  - **P12 4 Feb: −5%.**
  - **P11 13–14 Jan min 3 → 2** (13 Jan is no longer an unsellable arrival).
  - **P04 13–14 Jan min 3 → 2**, and P04 Feb min 4 → 3.
  - **P06 29–30 Jan min 3 → 2.**
  - **SEG 15–16 Jan and 4–5 Feb min → 2.**
  - P20 12–17 Feb min 4 (unchanged).
  - **P13: copy-to-children again** (t-p13-parent-2712).
  - P04 18–20 Jan was not re-saved today and is still min 2 in Smoobu.

### PriceLabs next_7 / next_30 / next_60 moves (listing_data 1 Jan → 2 Jan), explained from Smoobu
- All active windows now start **1 Jan**: refreshes 1 Jan 20:09–20:18Z; the fully blocked units and P14 refreshed 2 Jan.
- PriceLabs counts blocked nights as occupied.
- **Every value is reproduced exactly from the Smoobu rates (booked + blocked).**

| Listing | Move | Cause | Smoobu count (1 Jan window) |
|---|---|---|---|
| **P12** 2699998 + Vrbo | next_7 86% (unchanged); **next_30 20% → 97%; next_60 10% → 55%** | **sale 7 Jan–3 Feb (+28 n)** + roll | 6/7 (6 Jan open), 29/30, 33/60 |
| **SEG** 3588993 | next_7 29% → 14%, next_30 27% → 23%, **next_60 13% → 25%** | **sale 6–13 Feb (+8 n, next_60 only)** + roll (31 Dec booked left) | 1/7, 7/30, 15/60 |
| P11 3064196 | next_7 100%; next_30 47% → 43%; next_60 33% → 32% | roll (31 Dec booked left; 30 Jan / 1 Mar open entered) | 7/7, 13/30, 19/60 |
| **P11 Vrbo copy** | **43% → 100%, 20% → 43%, 20% → 32%** | **now counts the Smoobu block** (it did not on 31 Dec); same as the Smoobu listing | — |
| P13 (both + Vrbo) | 43% → 29%, 10% → 7%, 5% → 3% | roll | 2/7, 2/30, 2/60 |
| P05 | 57% → 43%; next_30 47%; 37% → 35% | roll | 3/7, 14/30, 21/60 |
| P06 | 57% → 43%, 40% → 37%; next_60 68% | roll | 3/7, 11/30, 41/60 |
| P20 | 43% → 29%, 53% → 50%, 48% → 47% | roll | 2/7, 15/30, 28/60 |
| P04 | 57% → 43%, 40% → 37%, 20% → 18% | roll | 3/7, 11/30, 11/60 |
| EW13 | next_60 65% → 63% (next_7 / next_30 100%) | roll | 7/7, 30/30, 38/60 |
| EW19 | next_60 87% → 85% (next_7 / next_30 100%) | roll | 7/7, 30/30, 51/60 |
| P14 | none (0 / 0 / 0) | nothing booked | 0/7, 0/30, 0/60 |
| P01, P02, P03, P07, P08, P09, P10 | 100% / 100% / 100% | fully blocked (handed back or on purpose) | — |

- The cause of the other moves: no cancellation anywhere; no new block (the P11 Vrbo move is the copy catching up with an existing block).
- `booking_pickup_past_30`: SEG 4 → 10, EW13 50 → 45; P12 17 is unchanged despite the sale. PriceLabs' definition of this field is NOT CHECKED.
- listing_data shows no base, min, max or recommended-base change. PriceLabs market next 30 moved −2 to 0 points.

### Forward occupancy (Smoobu 2 Jan 06:57Z; blocked nights excluded)
- Next 30 = 2–31 Jan; next 60 = 2 Jan–2 Mar. Room revenue from reservations.csv.
- **Handback-aware follows policy `handbacks` as written: P12's last night is 13 Dec, so every P12 night after it is "not inventory", and the new 28-night stay is excluded from this view.** Policy has not been updated for the stay. In practice P12 is now committed to 4 Feb (a-p12-handback-0412), so the continuing view is the one that reflects the calendar.

| View | Next 30 | 1 Jan | Next 60 | 1 Jan |
|---|---|---|---|---|
| **Handback-aware (P12 stay excluded)** | **54/201 = 26.9%, £10,044.27; ADR £186.00, RevPAR £49.97** | 58/202 = 28.7%, £11,398.38 | **78/381 = 20.5%, £14,579.20; ADR £186.91, RevPAR £38.27** | 84/382 = 22.0%, £16,402.74 |
| **Continuing (P12 after 13 Dec counted, incl. the stay)** | **83/231 = 35.9%, £13,376.57; ADR £161.16, RevPAR £57.91** | 63/232 = 27.2%, £12,427.86 | **110/441 = 24.9%, £18,212.55; ADR £165.57, RevPAR £41.30** | 89/442 = 20.1%, £17,432.22 |

**Reconciliation: window roll plus the P12 sale (continuing only).**
- 1 Jan left: 6 booked, £1,823.53 (P04 £134.59, P05 £637.74, P06 £260.62, P11 £280.61, P13 £252.29, P20 £257.68), plus P14 open. In the continuing view P12 booked £205.90 also left.
- 31 Jan entered: P05 booked £330.10 and P20 booked £139.34; P04, P11, P13 and P14 open; **P06 blocked** (intentional block from 31 Jan, −1 inventory). In the continuing view P12 booked £100.35 also entered.
- 2 Mar entered: P04, P05, P11, P13, P14 and P20 open; P06 blocked. In the continuing view P12 open also entered.
- Next 30, handback-aware: 58 − 6 + 2 = **54**; 202 − 7 + 6 = **201**; £11,398.38 − £1,823.53 + £469.44 = £10,044.29 (computed £10,044.27, 2p).
- Next 60, handback-aware: 84 − 6 = **78**; 382 − 7 + 6 = **381**; £16,402.74 − £1,823.53 = £14,579.21 (computed £14,579.20, 1p).
- Next 30, continuing: 63 − 7 + 3 + **24 (sale, 7–30 Jan)** = **83**; 232 − 8 + 7 = **231**; £12,427.86 − £2,029.43 + £569.79 + £2,408.37 = £13,376.59 (computed £13,376.57, 2p).
- Next 60, continuing: 89 − 7 + **28** = **110**; 442 − 8 + 7 = **441**; £17,432.22 − £2,029.43 + £2,809.76 = **£18,212.55**.

| Ref | Next 30: booked / occ / revenue / ADR / RevPAR | Next 60: booked / occ / revenue | Δ next 30 vs 1 Jan |
|---|---|---|---|
| P04 | 10/30 = 33.3% / £999.86 / £99.99 / £33.33 | 10/60 = 16.7% / £999.86 | −1 / −£134.59 (roll) |
| P05 | 14/30 = 46.7% / £4,183.51 / £298.82 / £139.45 | 20/60 = 33.3% / £6,000.74 | 0 n / −£307.64 (roll: −£637.74, +£330.10) |
| P06 | 10/29 = 34.5% / £1,552.13 / £155.21 / £53.52 | 10/29 (blocked from 31 Jan) / £1,552.13 | −1 / −£260.63 (roll); inventory 30 → 29 |
| P11 | 4/22 = 18.2% (8 blocked) / £650.92 / £162.73 / £29.59 | 10/52 = 19.2% / £1,485.40 | −1 / −£280.61 (roll) |
| **P12** | handback-aware: no inventory. **Continuing 29/30 = 96.7% / £3,332.30 / £114.91 / £111.08** | continuing **32/60 = 53.3% / £3,633.35** | **continuing +24 n / +£2,302.82** (sale +25 n / +£2,508.71 incl. 31 Jan; roll −£205.90) |
| P13 | 1/30 = **3.3%** / £252.29 / £252.29 / £8.41 | 1/60 = 1.7% / £252.29 | −1 / −£252.28 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| P20 | 15/30 = 50.0% / £2,405.56 / £160.37 / £80.19 | 27/60 = 45.0% / £4,288.78 | 0 n / −£118.35 (roll: −£257.68, +£139.34) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total, handback-aware** | **54/201 = 26.9% / £10,044.27** | **78/381 = 20.5% / £14,579.20** | −4 n / −£1,354.11 |
| **Total, continuing** | **83/231 = 35.9% / £13,376.57** | **110/441 = 24.9% / £18,212.55** | **+20 n / +£948.71** |

- kpi_pack `forward_occ_30` uses its own window and denominator: P04 0.31, P05 0.448, P06 0.31 (ex blocks 0.321), P11 0.103 (ex blocks 0.142; blocked_next_30 0.276), P13 0.0, P20 0.483; P12 null (handback).
- PriceLabs `market_occupancy_next_30` (listing_data 2 Jan): P01 23%, P02 28%, P03 37%, P04 13%, P05 30%, P06 31%, P07 19%, P08 34%, P09 21%, P10 17%, P11 30%, P12 28%, P13 22%, P14 22%, P20 24%, SEG 26%, EW13 32%, EW19 32%.

### Sold? SEG, P06, P14 (Smoobu GET only, 2 Jan 06:57:18Z)
| Unit | Result |
|---|---|
| **SEG** | **Sold: 6–13 Feb, 8 n, £1,579.00 room (Airbnb, made 1 Jan 10:06).** Next 30 still open: 2–16 Jan (15 n, £3,662, min 2–3) and 23–31 Jan (9 n, £2,757, min 3); 24 n / £6,419 in all |
| **P06** | **Nothing sold.** The 19 open nights (4–12 and 21–30 Jan) list at **£3,875 (was £3,879, −£4)**. **The £185 min now binds on 25, 26 and 27 Jan** (yesterday on 6, 7 and 25 Jan; 6 / 7 Jan are now £196 / £194). **9 open nights list under £200:** 6 Jan £196, 7 Jan £194, 10 Jan £189, 11 Jan £192, 12 Jan £197, 25–27 Jan £185, 28 Jan £191 (yesterday 11). Numbers only |
| **P14** | **Nothing sold.** 1 Jan lapsed unsold. All 30 of the next 30 and 60 of the next 60 are open at £536, min 3–4 (special setup: numbers only) |

### Pickup, net of cancellations
- **Since 1 Jan 06:57Z, mapped: +1 booking / +28 n / +£2,809.76 (P12, Booking.com); 0 cancellations.** Unmapped: SEG +1 / +8 n / +£1,579.00; EW13 and EW19 0.
- **7 days, made 27 Dec–2 Jan, mapped (kpi_pack `pickup_7d`, confirmed only): 5 bookings / 48 n / £7,529.88.** Yesterday it was 5 / 25 / £5,588.82.
  - The P12 stay entered (+1 / +28 / +£2,809.76). P20 17–22 Jan (made 26 Dec, 5 n, £868.70) left the window.
  - Per unit: P04 1 / 5 / £443.81; P05 1 / 6 / £2,858.79; P11 1 / 3 / £370.32; **P12 1 / 28 / £2,809.76**; P20 1 / 6 / £1,047.20; P06, P13, P14 0.
  - Cancelled in the window: P12 20 Jan–20 Feb (made 29 Dec, 31 n, £3,051.13). Gross including it: 6 / 79 n / £10,581.01.
  - Handback-aware: 4 / 20 / £4,720.12 (the P12 stay falls after the policy handback date).
- **Unmapped, 7 days made 27 Dec–2 Jan (Smoobu `created-at`):** SEG **2 / 14 n / £2,482.96** (17–23 Jan made 31 Dec £903.96; 6–14 Feb made 1 Jan £1,579.00), no cancellation in the window. Yesterday it was −11 n / −£1,318.98 net. Two records left the window: the 29 Dec–2 Jan stay made 26 Dec (£1,605.74) and the 3–24 Jan cancellation of 26 Dec (−21 n, −£3,828.68). EW13 and EW19 0.

### Pace vs STLY
- Source: kpi_pack. 30-day window from 2 Jan; 90-day window from 2 Jan.
- STLY = the same dates last year as booked by 2 Jan 2026.
- **P12 (continuing): `pace_30` 29 n / £3,332.30 vs 23 n / £2,950.36 = +6 n / +£381.94 / +12.9%** (was −16 n / −63.4%). `pace_90` 32 / £3,633.35 vs 36 / £4,785.23 = **−4 n / −£1,151.88 / −24.1%** (was −30 n / −78.5%). **This is the sale:** OTB +24 n in the 30-day window and +27 n in the 90-day window; STLY moved with the window (21 → 23 and 35 → 36). Handback-aware: no inventory.
- **P11:** `pace_30` 4 n / £650.92 vs 22 n / £2,773.84 = **−18 n / −£2,122.92 / −76.5%** (was −66.4%). `pace_90` 10 / £1,485.39 vs 29 / £3,960.52 = **−19 n / −£2,475.13 / −62.5%** (was −55.4%). Roll only; STLY incomplete.
- **P13:** `pace_30` = `pace_90` = 1 n / £252.29 vs 7 n / £899.32 = **−6 n / −£647.03 / −71.9%** (was −52.4%). Roll only; STLY incomplete (Smoobu history starts Dec 2025).
- **No STLY, so pace is UNKNOWN:** P01, P04, P05, P06, P14, P20, SEG, EW13, EW19. On the books:
  - P04: 30 d = 90 d = 10 n / £999.87 (pack pace null; computed with `rm.metrics.pace_vs_stly`).
  - P05: 30 d 14 n / £4,183.51; 90 d 29 n / £10,258.39.
  - P06: 30 d = 90 d = 10 n / £1,552.13.
  - P20: 30 d 15 n / £2,405.56; 90 d 27 n / £4,288.78.
- P02: blocked on purpose, not assessed (STLY 30 d 20 n / £1,821.60; 90 d 56 n / £5,736.44).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): the P12 stay moves the continuing view only
Method unchanged: stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33, room `total_gbp` (2 Jan reservations.csv joined to the 2 Jan Smoobu pull), cumulative.
- **Raised group, continuing: +142 n / +£31,515.32** (was +114 / +£28,705.56: **+28 n / +£2,809.76, all of it the P12 stay**).
- **Raised group, handback-aware: +104 n / +£26,663.46, unchanged** (the stay is after the policy handback date).
- **Like-for-like, excluding P06 stays on reopened nights (42 n / £8,986.55):** continuing **+100 n / +£22,528.77** (was +72 / +£19,719.01). Handback-aware **+62 n / +£17,676.91**, unchanged.
- Per unit: P01 0 / £0; P05 +42 / +£15,258.86; P06 +48 / +£10,332.32 (like-for-like +6 / +£1,345.77); P09 −3 / −£244.70; P11 +6 / −£322.76; **P12 continuing +49 / +£6,491.60** (was +21 / +£3,681.84); P12 handback-aware +11 / +£1,639.74.
- **Comparison groups (unchanged):** P04 +68 / +£8,169.09; P13 +31 / +£4,992.51; unraised (P02, P08, P10, P14, P20) +81 / +£14,615.47.
- **Same-length windows (75 days each, gross by `booked_on`, current status):**
  - 19 Oct–1 Jan. Raised: **50 made / 281 n / £56,155.26, of which 35 / 191 n / £40,546.56 still confirmed** (was 49 / 253 / £53,345.50 and 34 / 163 / £37,736.80). P04: 25 / 103 n / £13,378.38 (17 / 68 n / £8,169.09). P13: 9 / 48 n / £7,953.31 (5 / 31 n / £4,992.51). Unraised: 19 / 93 n / £16,887.23 (15 / 81 n / £14,615.47).
  - 5 Aug–18 Oct (unchanged). Raised: 98 / 564 n / £119,911.31 (75 / 421 n / £92,536.82). P13: 14 / 69 n / £10,492.45 (13 / 60 n / £9,024.19). Unraised: 27 / 197 n / £25,188.82 (24 / 173 n / £22,643.83). P04: none.
  - The two windows sell different stay seasons, so this comparison does not isolate the effect of the rise. The P12 stay sold at £100.35 a night, 0.598 of list (above).
- The SEG sale (unmapped) does not enter this tracker.

### Per-property table
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (3 Dec–1 Jan).
- Fwd occ30: Smoobu 2 Jan 06:57Z, 2–31 Jan, non-blocked nights; PriceLabs market next 30 in brackets.
- Pace30: kpi_pack `pace_30`. Pickup: made 27 Dec–2 Jan, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 0.0% | UNKNOWN: 0 n | £0.00 | no inventory (23%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (28%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (37%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 73.3%† | £120.83† | £88.61† | **33.3% 10/30** (13%) | UNKNOWN: no STLY | +5 n / +£443.81 | **Soft** |
| P05 | St John's Wood | 80.0% | £544.20 | £435.36 | **46.7% 14/30** (30%) | UNKNOWN: no STLY | +6 n / +£2,858.79 | **Soft** |
| P06 | Marylebone | 66.7% | £252.74 | £168.49 | **34.5% 10/29** (31%) | UNKNOWN: no STLY | 0 | **Soft** |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (19%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (34%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (21%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (17%) | — | 0 | Not classified: handed back |
| P11 | Camden | 66.7% | £220.26 | £146.84 | **18.2% 4/22** (8 n blocked 3–10 Jan; 13.3% of 30) (30%) | **−18 n / −£2,122.92 / −76.5%** (STLY incomplete) | +3 n / +£370.32 | **Soft** |
| **P12** | Mile End | 53.3% | £206.77 | £110.28 | handback-aware: no inventory. **Continuing 96.7% 29/30** (28%) | continuing **+6 n / +£381.94 / +12.9%** (90 d −24.1%) | +28 n / +£2,809.76 (gross; −31 n / −£3,051.13 cancelled in window) | Not classified (handback per policy) / **Compressed if continuing** (fwd ≥ 85%; pace30 ≥ +10%). **Was Soft** |
| P13 | Shepherd's Bush (one flat) | 83.3% | £172.52 | £143.77 | **3.3% 1/30** (22%) | **−6 n / −£647.03 / −71.9%** (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (22%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 80.0% | £218.45 | £174.76 | **50.0% 15/30** (24%) | UNKNOWN: no STLY | +6 n / +£1,047.20 | **Soft** |
| SEG | Scott Ellis Gardens (unmapped) | 80.0% 12/15 non-blocked‡ | £355.69‡ | £284.55‡ | **20.0% 6/30** (26%) | UNKNOWN | +14 n / +£2,482.96 | **Soft** |
| EW13 | Eagle Wharf 13 (unmapped) | 56.0% 14/25‡ | £155.75‡ | £87.22‡ | **100% 29/29** (32%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |
| EW19 | Eagle Wharf 19 (unmapped) | 64.0% 16/25‡ | £155.05‡ | £99.24‡ | **100% 30/30** (32%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (3 Dec–1 Jan) is computed here from the live Smoobu GET (basePrice), with pre-launch blocks excluded (SEG 15, EW13 5, EW19 5 blocked nights). Not in kpi_pack.

**Classes (mapped, handback-aware):**
- Compressed 0; On track 0.
- **Soft 7:** P04, P05, P06, P11, P13, P14, P20.
- **Unclassifiable 5:** P15–P19.
- Not classified 8: P01, P02, P03, P07, P08, P09, P10, P12.

**The only class change since 1 Jan: P12 continuing, Soft → Compressed.** SEG stays Soft (fwd 23.3% → 20.0%; the sale is outside the 30-day window).

**Booking profile** (kpi_pack, confirmed bookings in reservations.csv; bookings / median lead / median LOS / channel revenue share).
- **Changed:** P11 **72** / 28 d / 4 / Booking.com 57.9%, Airbnb 40.1%, Agoda 2.0% (the Dec 2025 Airbnb stay left); **P12 70** / 26 d / 4 / Booking.com 89.2%, Airbnb 10.8% (the new stay in); **P13 83** / 22 d / 3 / Booking.com 50.5%, Airbnb 48.6%, Agoda 0.9% (the Dec 2025 Airbnb stay left).
- **Unchanged:** P04 13 / 13 d / 3 / Airbnb 77.6%, Booking.com 22.4%; P05 66 / 50 d / 4 / Airbnb 100%; P06 40 / 13 d / 4 / Airbnb 72.0%, Booking.com 28.0%; P20 15 / 22 d / 6 / Airbnb 93.4%, Booking.com 6.6%; P02 64 / 38 d / 4; P01 20 / 15 d / 5; P08 22 / 15 d / 6; P09 25 / 18 d / 5; P10 22 / 12 d / 5; P07 5 / 3 d / 4; P14 1 / 57 d / 10.
- The P12 stay: lead 6 d / LOS 28 / Booking.com. The SEG stay (not in the pack): lead 36 d / LOS 8 / Airbnb.

### Orphan gaps and unsellable arrivals (Smoobu `/api/rates` 2 Jan 06:57Z; P13 read as one calendar)
**No orphan run between two bookings in the next 60 days on any unit.** kpi_pack `gaps` is empty for every mapped unit.
- **P12 4–6 Jan:** 4–5 Jan are booked (the earlier stay, departing 6 Jan). **6 Jan is a one-night gap before the 7 Jan arrival.** Since Reyhan's 1 Jan 20:09:05Z save it is **min 1 at £281** (was min 3, £166). It is therefore bookable as a single night, not an orphan. Without the save it would have been one.
- **P12 after 4 Feb:** 4 Feb–2 Mar is open (27 n in the window, min 3, 4 Feb £202). No orphan.
- The SEG stay creates no orphan. 23 Jan–5 Feb (14 n) stays sellable; only 5 Feb is an unsellable arrival (below).
- P11 11–14 Jan (4 n, min 3 / 2) and P04 18–20 Jan (3 n, min 2) can be sold. P20 16 Jan (1 n, min 1) is a bookable single night.

**Last nights unsellable as an arrival, next 30 (2–31 Jan)** (night, min, nights to the next check-in, list price):

| Unit | Night | Min | Nights to next check-in | List price | Since 1 Jan |
|---|---|---|---|---|---|
| P20 | 7 Jan | 2 | 1 | £208 | unchanged |
| P05 | 11 Jan | 2 | 1 | £309 | unchanged (was £310) |
| P06 | 12 Jan | 2 | 1 | £197 | unchanged (was £198) |
| P04 | 14 Jan | 2 | 1 | £117 | unchanged (min 3 → 2) |
| P11 | 14 Jan | 2 | 1 | £159 | unchanged (min 3 → 2) |
| SEG | 16 Jan | 2 | 1 | £257 | unchanged (min 3 → 2) |
| P04 | 20 Jan | 2 | 1 | £136 | unchanged (was £153) |
| P05 | 27 Jan | 3 | 2 | £371 | unchanged (was £336) |
| P05 | 28 Jan | 3 | 1 | £379 | unchanged (was £346) |
| P06 | 30 Jan | 2 | 1 | £237 | unchanged (min 3 → 2) |
| P11 | 30 Jan | 3 | 2 | £191 | unchanged |
| P20 | 30 Jan | 2 | 1 | £233 | unchanged |
| P11 | 31 Jan | 3 | 1 | £155 | entered the window |

- **No longer unsellable (1 Jan 20:09–20:16Z min-stay saves):** P04 13 Jan, P11 13 Jan, SEG 15 Jan and P06 29 Jan are all min 2 now, with 2 nights to the next check-in.
- **Next 31–60 days:** P05 5 Feb (min 2, 1, £414); **SEG 5 Feb (min 2, 1, £332; new: the 6 Feb arrival)**; P20 21 Feb (min 2, 1, £242).
- **Single bookable nights (min 1):** P12 6 Jan (£281, new) and P20 16 Jan (£285, was £269).

### Gaps to fill: open nights, next 30 (2–31 Jan; Smoobu list prices, not lost revenue)
**147 nights handback-aware; 148 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | 2–31 Jan, £536 every night, £16,080, min 3–4 (special setup: numbers only) |
| P13 | 29 | 3–31 Jan (£4,098 on 3064856 / £4,357 on 3090701, min 3) |
| P04 | 20 | 4–14 Jan (11 n, £1,207, min 2–3); 18–20 Jan (3 n, £402, min 2); 26–31 Jan (6 n, £813, min 3) |
| P06 | 19 | 4–12 Jan (9 n, £1,785, min 2–3); 21–30 Jan (10 n, £2,090, min 2–3) |
| P11 | 18 | 11–14 Jan (4 n, £607, min 2–3); 18–31 Jan (14 n, £2,221, min 3) |
| P05 | 16 | 4–11 Jan (8 n, £2,542, min 2–3); 21–28 Jan (8 n, £2,981, min 3) |
| P20 | 15 | 3–7 Jan (5 n, £1,047, min 2–3); 16 Jan (£285, min 1); 22–30 Jan (9 n, £1,880, min 2–3) |
| P12, continuing only | **1** (was 25) | 6 Jan (£281, min 1) |

- **Check:** 30 + 29 + 20 + 19 + 18 + 16 + 15 = **147 = 201 − 54**; 147 + 1 = **148 = 231 − 83**.
- **Unmapped:** SEG 24 n (2–16 Jan £3,662; 23–31 Jan £2,757; min 2–3); EW13 none; EW19 none.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET).

| Unit | Next 30 (2–31 Jan) | 1 Jan | Next 60 (2 Jan–2 Mar) | Cause |
|---|---|---|---|---|
| **SEG** | **6/30 = 20.0%, £903.96** (ADR £150.66, RevPAR £30.13) | 7/30, £1,305.39 | **14/60 = 23.3%, £2,482.96** (was 7/60, £1,305.39) | **sale 6–13 Feb (+8 n / +£1,579.00, next 60 only)**; roll: 1 Jan booked left (−£401.44), 31 Jan open entered |
| EW13 | **29/29 = 100%, £3,577.92** (ADR £123.38) | 29/29, £3,633.28 | 36/59 = 61.0%, £4,428.19 | roll: 1 Jan booked left (−£176.83), 31 Jan booked entered (+£121.47); 3 Jan blocked |
| EW19 | **30/30 = 100%, £3,868.15** (ADR £128.94) | 30/30, £3,868.15 | 50/60 = 83.3%, £6,446.92 | roll: 1 Jan left and 31 Jan entered, both booked at £128.94; 2 Mar open entered |

### Status of yesterday's top 5 (occupancy data only)
1. **Barking (1455 / 1657):**
   - In Smoobu the P04 stays 27 Dec–4 Jan, 15–18 Jan and 21–26 Jan are intact.
   - **No P04 block was added** on 2–4, 14–20 or 21–26 Jan, and no P04 night changed state.
   - No new P04 booking exists in Smoobu, including none for 2–4 Jan.
   - Whether 1657 is back (day 6), whether 1455 is on sale and whether 1455 took a booking outside Smoobu: NOT CHECKED here (channel / comp-east).
2. **Reyhan's 31 Dec saves (a-reyhan-0101):**
   - Not reverted. 62 more DSO entries followed on 1 Jan (above).
   - P04 18–20 Jan is still min 2 (not re-saved).
   - P13 was copied to its children again on all 6 new rows.
   - P06 £185 min still binds (25–27 Jan).
3. **P12 handback (a-p12-handback-0412):** **overtaken in practice.** P12 is committed to 4 Feb by a confirmed 28-night stay. There is no block from 6 Jan.
   - Only 6 Jan (min 1, £281) and 4 Feb onward remain open.
   - policy.json still says last night 13 Dec. Because of that, the handback-aware view excludes the stay.
   - Cancellation fee / payout on the 20 Jan–20 Feb stay: NOT CHECKED.
4. **P11 3–10 Jan block (t-p11-block-0101):** still there in Smoobu, unchanged.
   - Author and reason: NOT CHECKED.
   - The PriceLabs Vrbo copy's listing_data now counts it, but its calendar still lists the 8 nights at £1,155. Vrbo closure: NOT CHECKED.
   - 11–14 Jan: Reyhan saved −10% / min 3 on 11–14 Jan and −5% / min 2 on 13–14 Jan (1 Jan 20:09:48Z / 20:10:04Z).
5. **Comp-rejected cuts / Scott Ellis Airbnb breakdown / OBA:**
   - Cuts: NOT CHECKED here. The 1 Jan saves add cuts of −5% to −12% on P04, P05, P06, P11, P13, P20, SEG and EW13, and −5% on P12 4 Feb (P12 6 Jan +25%).
   - The new SEG stay paid 0.720 of list, exactly 0.9 × 0.8 (a-airbnb-rules); the breakdown is NOT CHECKED.

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, SEG, EW13 or EW19 (pace UNKNOWN); incomplete for P11, P12 and P13 (Smoobu history starts Dec 2025).
- kpi_pack gives P04 `pace_30` / `pace_90` null and `last365` null; P04 on the books is computed here.
- policy.json `handbacks` still gives P12's last night as 13 Dec. The handback-aware view therefore excludes the confirmed 7 Jan–4 Feb stay. Whether P12 continues beyond 4 Feb is not recorded.
- P12 stay: Booking.com reservation breakdown (which promotions, Visibility Booster on those dates): NOT CHECKED (WAF). The 15% × 10% × 15% stack is an inference.
- SEG 6–14 Feb: Airbnb breakdown NOT CHECKED. 0.720 = 0.9 × 0.8 is arithmetic, not a read breakdown.
- P11 3–10 Jan block: author and reason NOT CHECKED (Smoobu has no author field). Whether Vrbo is closed on those nights: NOT CHECKED.
- Smoobu `modifiedFrom=2027-01-02` returned 0, and `modifiedFrom=2026-12-31` omitted the EW19 22–30 Dec record, although the id diff shows its `modifiedAt` as 2 Jan 04:37:09. The filter semantics are NOT CHECKED.
- Smoobu clock UTC+1: an inference, not confirmed by Smoobu. PriceLabs `booked_date` copies the Smoobu time with a Z.
- PriceLabs `booking_pickup_past_30`: definition NOT CHECKED (P12 unchanged at 17 despite the sale).
- P12 20 Jan–20 Feb and SEG 3–24 Jan cancellations: who cancelled, fee and payout NOT CHECKED.
- P04 1455 / 1657 status: NOT CHECKED here.
- kpi_pack: P03 not in Smoobu; P15–P19 not mapped; market, comps and channel_checks `empty`; `pickup_7d` is confirmed bookings only; `forward_occ_30` uses its own window and denominator.
- Unmapped units are not in the pack; their figures are computed here from the live GET.
- Smoobu pagination fault (day 37): the full pull missed 3 old ids (all outside every window); the month pulls recovered them but missed 1 that the full pull had.
- Revenue scope: room only; Booking.com room incl. VAT. Open and lapsed values are list prices, not lost revenue.
