## Occupancy & performance

**Portfolio, last 30 nights (2–31 Dec 2026), 14 units with Smoobu history:** 146 n, £36,367.43, occupancy 34.8%, ADR £249.09, RevPAR £86.59 (`reports/2027-01-01/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). On 31 Dec it was 142 n / £34,834.26 / 33.8% / £82.94.
- **Window roll only.** 1 Dec left: 3 n, £496.27 (P04 £150.99, P06 £171.01, P20 £174.27). 31 Dec entered: 7 n, £2,029.43 (P04 £134.59, P05 £637.74, P06 £260.62, P11 £280.61, P12 £205.90, P13 £252.29, P20 £257.68). 142 − 3 + 7 = **146**; £34,834.26 − £496.27 + £2,029.43 = £36,367.42 (pack £36,367.43, 1p).
- **Lapsed unsold on 31 Dec (NYE):** P14 only (£536, min 3; Smoobu stored state read 1 Jan 06:57Z).

**Last 365 nights (1 Jan–31 Dec 2026):** 2,338 n, £445,322.47, occupancy 49.3%, ADR £190.47, RevPAR £93.85 (kpi_pack `portfolio_last365`; P04 null in the pack).
- 31 Dec 2025 left: 3 n / £595.70 (P11 £229.60, P12 £162.10, P13 £204.00). 31 Dec 2026 entered, excl. P04: 6 n / £1,894.84. 2,335 − 3 + 6 = **2,338**; £444,023.35 − £595.70 + £1,894.84 = £445,322.49 (pack £445,322.47, 2p).
- Per unit (kpi_pack `last365`, nights / occupancy / ADR). Changed: P05 **254** / 69.6% / £396.37; P06 **168** / 46.0% / £234.55; P11 303 / 83.0% / **£177.31**; P12 279 / 76.4% / **£193.60**; P13 313 / 85.8% / **£157.28**; P20 **59** / 16.2% / £190.84. Unchanged: P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P14 10 / 2.7% / £409.84.
- UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2027-01-01/` (reservations.csv 725 rows, raw/listing_data.json, raw/prices_*.json), diffed against `data/snapshots/2026-12-31/`.
- Live Smoobu GETs (read-only) at **1 Jan 06:57:18Z**: `/api/reservations` 2025-10-01..2027-05-30 (full pull 941 rows / 938 ids; month pulls 940; union **941 ids**); `/api/reservations?modifiedFrom=` 2026-12-30 / 2026-12-31 / 2027-01-01 (incl. cancellations, price elements); `/api/rates` 31 Dec 2026–30 Apr 2027 (18 apartments); per-unit GETs with price elements for SEG, EW13, EW19. Guest, reference and party-size fields dropped.
- PriceLabs, two read-only calls (one per message): `get_pms_reservations` (Smoobu, booked 31 Dec–1 Jan) and `get_user_logs` (listing, 31 Dec–1 Jan).
- Scratch: `/tmp/claude-0/s/091863761857/scratchpad/occupancy01/`.

### What changed since 31 Dec 06:57Z (whole Smoobu account)
**Two new records and nothing else: the SEG Airbnb stay 17–23 Jan (6 n) and a Smoobu block on P11 3–10 Jan (8 n). No mapped booking was made, changed or cancelled.** The dispatcher's reading holds.

| Check | Result |
|---|---|
| reservations.csv row sets, 725 → 725 | **Identical** (0 rows only in either file) |
| Live GET, id diff vs 31 Dec | **2 new, 0 gone, 0 changed.** New: P11 block 3–11 Jan (Blocked channel) and SEG Airbnb 17–23 Jan |
| `modifiedFrom=2026-12-31` | **2 records: the same two.** `modifiedFrom=2027-01-01`: 0. `modifiedFrom=2026-12-30`: 3 (these two plus the P12 cancellation of 30 Dec) |
| Newest `created-at` (Smoobu clock) | SEG 31 Dec 17:37, P11 block 31 Dec 17:39 (was 29 Dec 17:44) |
| PriceLabs `get_pms_reservations` (booked 31 Dec–1 Jan) | **One stay: SEG 17–23 Jan, Airbnb, booked, 6 days, rental revenue £903.96, cleaning £150, commission £165.69, `booked_date` 31 Dec 17:37:00Z.** Nothing mapped |
| Availability (Smoobu rates, nights from 1 Jan) | **Only two changes: P11 3–10 Jan closed (8 n, listed £1,161 on 31 Dec) and SEG 17–22 Jan closed (6 n).** No night opened anywhere |
| Unmapped records | **SEG 6 non-block records (was 5): 4 live, 2 cancelled**; EW13 4; EW19 3 (unchanged) |

**The SEG stay (Smoobu GET; no guest data):**
- **Channel** Airbnb; **nights** 6 (17–22 Jan, departs 23 Jan); **room (basePrice) £903.96 = ADR £150.66**; cleaning £150; commission £165.69; an extra `PASS_THROUGH_LINEN_FEE` of **£15**.
- **Booked** 31 Dec 17:37 (Smoobu clock; see the clock note below); **lead time 17 days**.
- Against the Smoobu list for 17–22 Jan read at 31 Dec 06:57Z (£1,400, min 3) it paid **0.646**. The list price at the moment of booking: NOT CHECKED. Six nights is below policy's 7-night weekly discount.
- The £15 linen line bears on t-seg-fee-1312 (the extra £15 on the SEG Airbnb card, £165 vs £150). The "Cancellation Host Fee" and "Cancellation Payout" lines on this record equal its commission and payout. The same labels appear on every unmapped Airbnb record, so they do not mean it was cancelled.

**The P11 3–10 Jan closure is a Smoobu block, not a booking.** Smoobu: channel "Blocked channel", `is-blocked-booking` true, type `reservation`, price £0, no label and no notice. Created 31 Dec 17:39:09 (Smoobu clock), two minutes after the SEG booking. PriceLabs shows the 8 nights as "Blocked" (refresh 31 Dec 16:46:10Z).
- **Who:** Smoobu's API has no author field, so who made the block is NOT CHECKED. **Why:** owner stay or something else is NOT CHECKED.
- It is not in policy's intentional blocks. It takes out 8 nights that were on sale at £1,161 (min 2–3) on 31 Dec. It does not bear on t-p11-block2029-2311.

**Smoobu clock (a-tidy):** the data points to Smoobu showing UTC+1.
- PriceLabs' SEG refresh at **16:50:28Z** already counts 17–22 Jan as Booked (next_30 27% = 8/30). PriceLabs' P11 refresh at **16:46:10Z** already counts the block (47% = 14/30).
- So the booking (Smoobu 17:37) existed by 16:50Z, and the block (17:39) by 16:46Z. That fits 16:37Z / 16:39Z.
- PriceLabs `booked_date` "17:37:00Z" looks like Smoobu's local time copied with a Z. This is an inference from timestamps, not confirmed by Smoobu.

**The 31 Dec 16:43–16:53Z PriceLabs wave followed saves, not the automatic job.** `get_user_logs` shows **45 listing entries, all "Added Date Specific Override", by Reyhan, one IP address on one login, 31 Dec 16:43:53–16:50:12Z**. There are none on 1 Jan up to the call.
- By listing: P12 5 (+5 Vrbo copies); P11 4 (+4 Vrbo copies); P13 3064856 5 (+5 copied to 3090701, +5 Vrbo); P04 4; SEG 4; P06 2; P20 2.
- Each Smoobu listing was pushed 14–28 seconds after its last save (P12 16:45:00, P11 16:46:11, P13 16:47:01, P06 16:47:56, P20 16:48:41, P04 16:49:34, SEG 16:50:29Z). The Vrbo copies followed 1–7 minutes later.
- These saves started about 6 minutes after the SEG booking and the P11 block (on the UTC+1 reading). Whether they were a response to them: NOT CHECKED.
- No entry touches P05, EW13 or EW19. P05 refreshed 16:46:59Z without a push. EW13 and EW19 were not pushed after 08:15Z.
- Occupancy consequences only (pricing is for the PriceLabs agent and the director):
  - **P12** received DSOs on 6–7, 10–14, 17–21, 24–28 Jan and 31 Jan–4 Feb. Three of these fall inside the reopened 20 Jan–19 Feb (see a-p12-hold).
  - **P11 11–14 Jan now min 3 (was 2)**, which makes 13 Jan a new unsellable arrival.
  - **P04 18–20 Jan was re-saved at min 2.**

### PriceLabs next_7 / next_30 / next_60 moves (listing_data 31 Dec → 1 Jan), explained from Smoobu
All windows now start **31 Dec** (refreshes 31 Dec 08:15Z for EW13/EW19 and 16:44–16:50Z for the rest; P02, P03, P07–P10, P01, P14 refreshed 1 Jan). PriceLabs counts blocked nights as occupied. **Every value is reproduced exactly from the Smoobu rates** (booked + blocked).

| Listing | Move | Cause | Smoobu count (31 Dec window) |
|---|---|---|---|
| **SEG** 3588993 | next_7 43% → 29%, **next_30 10% → 27%**, next_60 5% → 13% | **sale 17–22 Jan (+6 n)** + roll (30 Dec booked left) | 2/7, 8/30, 8/60 |
| **P11** 3064196 | **next_7 43% → 100%, next_30 20% → 47%, next_60 20% → 33%** | **block 3–10 Jan (+8 n)**; window already started 31 Dec | 7/7, 14/30, 20/60 |
| P11 Vrbo copy | unchanged 43% / 20% / 20% (refreshed 16:46:29Z) | **does not see the Smoobu block** | — |
| **P12** 2699998 + Vrbo | next_7 100% → 86%, **next_30 53% → 20%, next_60 63% → 10%** | **cancellation now seen** (refresh 16:44:59Z) + roll | 6/7, 6/30, 6/60 |
| P13 (both + Vrbo) | 57% → 43%, 13% → 10%, 7% → 5% | roll (30 Dec → 31 Dec) | 3/7, 3/30, 3/60 |
| P05 | next_7 71% → 57%, next_60 38% → 37%; next_30 47% | roll | 4/7, 14/30, 22/60 |
| P06 | next_7 71% → 57%, next_30 43% → 40%; next_60 68% | roll | 4/7, 12/30, 41/60 |
| P20 | 57% → 43%, 57% → 53%, 50% → 48% | roll | 3/7, 16/30, 29/60 |
| P04 | 71% → 57%, 43% → 40%, 22% → 20% | roll | 4/7, 12/30, 12/60 |
| EW13 | next_60 67% → 65% | roll (30 Dec booked left, 28 Feb open entered) | 7/7, 30/30, 39/60 |
| EW19 | next_7 86% → **100%**, next_30 97% → **100%**; next_60 87% | roll (the lapsed open 30 Dec left) | 7/7, 30/30, 52/60 |
| P14 | none (0 / 0 / 0) | nothing booked | 0/7, 0/30, 0/60 |

- **P12 calendar (t-p12-plcal-3112): fixed.**
  - PriceLabs now shows all 31 nights of 20 Jan–19 Feb as open (`booking_status` blank, raw/prices_2699998.json, refresh 31 Dec 16:44:59Z).
  - PriceLabs `price` totals **£5,928**. It equals the Smoobu list night for night, min 3 throughout. Smoobu listed these nights at £7,017 on 31 Dec (−£1,089).
  - The "Your Price" column (`booked_price`) totals £6,169. It is £19–£21 above `price` on 12 of the nights.
- listing_data: P20 recommended base 335 → 342; P06 min 185 (unchanged). Market next 30 moved −3 to +1 points.

### Forward occupancy (Smoobu 1 Jan 06:57Z; blocked nights excluded)
Next 30 = 1–30 Jan; next 60 = 1 Jan–1 Mar. Room revenue from reservations.csv. Handback-aware follows policy `handbacks` (P12 last night 13 Dec).

| View | Next 30 | 31 Dec | Next 60 | 31 Dec |
|---|---|---|---|---|
| **Handback-aware** | **58/202 = 28.7%, £11,398.38; ADR £196.52, RevPAR £56.43** | 63/210 = 30.0%, £12,891.82 | **84/382 = 22.0%, £16,402.74; ADR £195.27, RevPAR £42.94** | 90/391 = 23.0%, £18,226.27 |
| Continuing (P12 after 13 Dec counted) | **63/232 = 27.2%, £12,427.86; ADR £197.27, RevPAR £53.57** | 69/240 = 28.7%, £14,127.20 | **89/442 = 20.1%, £17,432.22; ADR £195.87, RevPAR £39.44** | 96/451 = 21.3%, £19,461.65 |

**Reconciliation: window roll plus the P11 block (−8 inventory). No sale or cancellation on a mapped unit.**
- 31 Dec left: 6 booked, £1,823.53 (P04 £134.59, P05 £637.74, P06 £260.62, P11 £280.61, P13 £252.29, P20 £257.68), plus P14 open; continuing also P12 booked £205.90.
- 30 Jan entered: P05 booked £330.10; P04, P06, P11, P13, P14, P20 open (P12 too, continuing).
- 1 Mar entered: P04, P05, P11, P13, P14, P20 open (P12 too, continuing); P06 blocked.
- Next 30, handback-aware: 63 − 6 + 1 = **58**; 210 − 7 + 7 − 8 = **202**; £12,891.82 − £1,823.53 + £330.10 = £11,398.39 (computed £11,398.38, 1p).
- Next 60, handback-aware: 90 − 6 = **84**; 391 − 7 + 6 − 8 = **382**; £18,226.27 − £1,823.53 = **£16,402.74**.
- Next 30, continuing: 69 − 7 + 1 = **63**; 240 − 8 + 8 − 8 = **232**; £14,127.20 − £2,029.43 + £330.10 = £12,427.87 (computed £12,427.86, 1p).
- Next 60, continuing: 96 − 7 = **89**; 451 − 8 + 7 − 8 = **442**; £19,461.65 − £2,029.43 = **£17,432.22**.
- If the P11 block were counted as unsold inventory instead: P11 next 30 5/30 = 16.7%; portfolio handback-aware 58/210 = 27.6%.

| Ref | Next 30: booked / occ / revenue / ADR / RevPAR | Next 60: booked / occ / revenue | Δ next 30 vs 31 Dec |
|---|---|---|---|
| P04 | 11/30 = 36.7% / £1,134.46 / £103.13 / £37.82 | 11/60 = 18.3% / £1,134.46 | −1 / −£134.59 (roll) |
| P05 | 14/30 = 46.7% / £4,491.15 / £320.80 / £149.70 | 21/60 = 35.0% / £6,638.48 | 0 n / −£307.64 (roll: −£637.74, +£330.10) |
| P06 | 11/30 = 36.7% / £1,812.76 / £164.80 / £60.43 | 11/30 = 36.7% (blocked from 31 Jan) / £1,812.76 | −1 / −£260.62 (roll) |
| **P11** | **5/22 = 22.7%** (8 blocked) / £931.53 / £186.31 / £42.34 | 11/52 = 21.2% / £1,766.00 | −1 / −£280.61 (roll); **inventory 30 → 22 (block)** |
| P12 | no inventory (continuing 5/30 = 16.7% / £1,029.48 / £205.90 / £34.32) | 0 (continuing 5/60 = 8.3% / £1,029.48) | continuing −1 / −£205.90 (roll) |
| P13 | 2/30 = **6.7%** / £504.57 / £252.29 / £16.82 | 2/60 = 3.3% / £504.57 | −1 / −£252.29 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| P20 | 15/30 = 50.0% / £2,523.91 / £168.26 / £84.13 | 28/60 = 46.7% / £4,546.47 | −1 / −£257.68 (roll) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total** | **58/202 = 28.7% / £11,398.38** | **84/382 = 22.0% / £16,402.74** | −5 n / −£1,493.44 |

- kpi_pack `forward_occ_30` (own window and denominator): P04 0.345, P05 0.448, P06 0.345, **P11 0.138 (ex blocks 0.191; blocked_next_30 0.276)**, P13 0.034, P20 0.483; P12 null.
- PriceLabs `market_occupancy_next_30` (listing_data 1 Jan): P01 24%, P02 29%, P03 38%, P04 14%, P05 31%, P06 32%, P07 20%, P08 35%, P09 22%, P10 19%, P11 31%, P12 29%, P13 23%, P14 23%, P20 24%, SEG 27%, EW13 33%, EW19 33%.

### Sold? SEG, P06, P14, and New Year's Day (Smoobu GET only, 1 Jan 06:57:18Z)
| Unit | Result |
|---|---|
| **New Year's Day (1 Jan), whole account** | **One unsold night: P14, open at £536, min 4.** Booked: P04, P05, P06, P11, P12, P13 (both listings closed), P20, SEG (29 Dec–2 Jan stay), EW13 (to 3 Jan), EW19 (31 Dec–21 Feb). Blocked: P01, P02, P07, P08, P09, P10. P03 (Channex): PriceLabs `occupancy_next_7` 100% (blocked on purpose); not in Smoobu. P15–P19: UNKNOWN (not mapped) |
| **SEG** | **Sold: 17–22 Jan, 6 n, £903.96 room (Airbnb, made 31 Dec).** Still open in the next 30: 2–16 Jan (15 n, £3,610, min 3) and 23–30 Jan (8 n, £2,389) |
| **P06** | **Nothing sold.** The 19 open nights (4–12 and 21–30 Jan) list at **£3,879 (was £4,058, −£179)**. **The £185 min now binds on 3 nights (6, 7, 25 Jan)**, where yesterday it bound nowhere. **11 open nights list under £200** (was 5): 4 Jan £190, 5 Jan £189, 6 Jan £185, 7 Jan £185, 10 Jan £189, 11 Jan £193, 12 Jan £198, 25 Jan £185, 26 Jan £186, 27 Jan £186, 28 Jan £193. Numbers only |
| **P14** | **Nothing sold.** 31 Dec lapsed unsold; all 30 of the next 30 and 60 of the next 60 open at £536, min 3–4 (special setup: numbers only) |

### Pickup, net of cancellations
- **Since 31 Dec 06:57Z, mapped: 0 bookings, 0 cancellations (0 n / £0).** Unmapped: SEG +1 / +6 n / +£903.96; EW13, EW19 0.
- **7 days, made 26 Dec–1 Jan, mapped (kpi_pack `pickup_7d`, confirmed only): 5 bookings / 25 n / £5,588.82.** Yesterday 6 / 33 / £6,619.70. The only change is that P06 13–21 Jan (made 25 Dec, 8 n, £1,030.88) left the window.
  - Per unit: P04 1 / 5 / £443.81; P05 1 / 6 / £2,858.79; P11 1 / 3 / £370.32; P20 2 / 11 / £1,915.90; P06, P12, P13, P14 0.
  - Cancelled in the window: P12 20 Jan–20 Feb (made 29 Dec, 31 n, £3,051.13). Gross incl. it: 6 / 56 n / £8,639.95. Handback-aware is the same 5 / 25 / £5,588.82.
- **Unmapped, 7 days (Smoobu `created-at`):** SEG gross 2 / 10 n / £2,509.70 (29 Dec–2 Jan made 26 Dec £1,605.74; 17–23 Jan made 31 Dec £903.96). Net of the 3–24 Jan cancellation (26 Dec, −21 n, −£3,828.68) that is **−11 n / −£1,318.98** (was −17 n / −£2,222.94). EW13 and EW19: 0.

### Pace vs STLY
Source: kpi_pack. 30-day window 1–30 Jan; 90-day window from 1 Jan. STLY = same dates last year as booked by 1 Jan 2026.
- **No STLY, so pace is UNKNOWN:** P01, P04, P05, P06, P14, P20, SEG, EW13, EW19. On the books:
  - P04: 30 d = 90 d = 11 n / £1,134.46 (pack pace null; Smoobu).
  - P05: 30 d 14 n / £4,491.15; 90 d 30 n / £10,896.13 (was 31 / £11,533.87).
  - P06: 30 d = 90 d = 11 n / £1,812.76.
  - P20: 30 d 15 n / £2,523.91; 90 d 28 n / £4,546.47.
- **P11:** `pace_30` 5 n / £931.53 vs 22 n / £2,773.84 = **−17 n / −£1,842.31 / −66.4%** (was −59.6%). `pace_90` 11 / £1,766.00 vs 29 / £3,960.52 = **−18 n / −£2,194.52 / −55.4%** (was −51.2%). Roll only; the block does not enter the pace figures.
- **P12 (continuing):** `pace_30` 5 / £1,029.48 vs 21 / £2,815.38 = **−16 n / −£1,785.90 / −63.4%** (was −50.6%). `pace_90` 5 / £1,029.48 vs 35 / £4,779.26 = **−30 n / −£3,749.78 / −78.5%** (was −73.1%). Roll only. Handback-aware: no inventory.
- **P13:** `pace_30` = `pace_90` = 2 n / £504.57 vs 8 n / £1,059.38 = **−6 n / −£554.81 / −52.4%** (was −40.1%). Roll only; STLY incomplete (Smoobu history starts Dec 2025).
- P02: blocked on purpose, not assessed (STLY 30 d 13 n / £1,322.10; 90 d 50 n / £5,325.86).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged since 31 Dec
Method unchanged: stays made from 19 Oct minus stays cancelled after 18 Oct 20:33, room `total_gbp` (1 Jan reservations.csv joined to the 1 Jan Smoobu pull), cumulative.
- **Raised group:** continuing **+114 n / +£28,705.56**; handback-aware **+104 n / +£26,663.46**. Both unchanged.
- **Like-for-like, excluding P06 stays on reopened nights (42 n / £8,986.55):** handback-aware **+62 n / +£17,676.91**; continuing **+72 n / +£19,719.01**. Both unchanged.
- Per unit: P01 0 / £0; P05 +42 / +£15,258.86; P06 +48 / +£10,332.32 (like-for-like +6 / +£1,345.77); P09 −3 / −£244.70; P11 +6 / −£322.76; P12 continuing +21 / +£3,681.84 (handback-aware +11 / +£1,639.74).
- **Comparison groups (unchanged):** P04 +68 / +£8,169.09; P13 +31 / +£4,992.51; unraised (P02, P08, P10, P14, P20) +81 / +£14,615.47.
- **Same-length windows (75 days each, gross by `booked_on`, current status):**
  - 19 Oct–1 Jan. Raised: 49 made / 253 n / £53,345.50, 34 / 163 n / £37,736.80 still confirmed. P04: 25 / 103 n / £13,378.38 (17 / 68 n / £8,169.09). P13: 9 / 48 n / £7,953.31 (5 / 31 n / £4,992.51). Unraised: 19 / 93 n / £16,887.23 (15 / 81 n / £14,615.47).
  - 5 Aug–18 Oct. Raised: 98 / 564 n / £119,911.31 (75 / 421 n / £92,536.82). P13: 14 / 69 n / £10,492.45 (13 / 60 n / £9,024.19). Unraised: 27 / 197 n / £25,188.82 (24 / 173 n / £22,643.83). P04: none.
  - No mapped booking was made on 1 Jan or on 5 Aug, so both windows are unchanged. The two windows sell different stay seasons, so this does not isolate the effect of the rise.
- The P11 block and the SEG sale (unmapped) do not enter this tracker.

### Per-property table
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (2–31 Dec).
- Fwd occ30: Smoobu 1 Jan 06:57Z, 1–30 Jan, non-blocked nights, handback-aware; PriceLabs market next 30 in brackets.
- Pace30: kpi_pack `pace_30`. Pickup: made 26 Dec–1 Jan, net.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 0.0% | UNKNOWN: 0 n | £0.00 | no inventory (24%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (29%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (38%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £120.18† | £84.13† | **36.7% 11/30** (14%) | UNKNOWN: no STLY | +5 n / +£443.81 | **Soft** |
| P05 | St John's Wood | 76.7% | £540.14 | £414.11 | **46.7% 14/30** (31%) | UNKNOWN: no STLY | +6 n / +£2,858.79 | **Soft** |
| P06 | Marylebone | 63.3% | £252.32 | £159.80 | **36.7% 11/30** (32%) | UNKNOWN: no STLY | 0 | **Soft** |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (20%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (35%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (22%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (19%) | — | 0 | Not classified: handed back |
| P11 | Camden | 63.3% | £217.09 | £137.49 | **22.7% 5/22** (8 n blocked 3–10 Jan; 16.7% of 30) (31%) | **−17 n / −£1,842.31 / −66.4%** (STLY incomplete) | +3 n / +£370.32 | **Soft** |
| P12 | Mile End | 50.0% | £206.82 | £103.41 | no inventory; continuing **16.7% 5/30** (29%) | continuing **−16 n / −£1,785.90 / −63.4%** | 0 (made and cancelled in window) | Not classified: handed back / **Soft** if continuing |
| P13 | Shepherd's Bush (one flat) | 83.3% | £169.60 | £141.33 | **6.7% 2/30** (23%) | **−6 n / −£554.81 / −52.4%** (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (23%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 80.0% | £214.98 | £171.98 | **50.0% 15/30** (24%) | UNKNOWN: no STLY | +11 n / +£1,915.90 | **Soft** |
| SEG | Scott Ellis Gardens (unmapped) | 78.6% 11/14 non-blocked‡ | £351.53‡ | £276.20‡ | **23.3% 7/30** (27%) | UNKNOWN | −11 n / −£1,318.98 | **Soft** |
| EW13 | Eagle Wharf 13 (unmapped) | 54.2% 13/24‡ | £154.12‡ | £83.48‡ | **100% 29/29** (33%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |
| EW19 | Eagle Wharf 19 (unmapped) | 62.5% 15/24‡ | £156.80‡ | £98.00‡ | **100% 30/30** (33%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (2–31 Dec) computed here from the live Smoobu GET (basePrice), pre-launch blocks excluded (SEG 16, EW13 6, EW19 6 blocked nights). Not in kpi_pack.

**Classes (mapped, handback-aware):** Compressed 0; On track 0; **Soft 7** (P04, P05, P06, P11, P13, P14, P20); **Unclassifiable 5** (P15–P19); Not classified 8 (P01, P02, P03, P07, P08, P09, P10, P12). **No class changed since 31 Dec.** SEG stays Soft (fwd 6.7% → 23.3%, still under 60%).

**Booking profile** (kpi_pack, confirmed bookings in reservations.csv; bookings / median lead / median LOS / channel revenue share). **Unchanged since 31 Dec for every unit.**
- Active units: P04 13 / 13 d / 3 / Airbnb 77.6%, Booking.com 22.4%; P05 66 / 50 d / 4 / Airbnb 100%; P06 40 / 13 d / 4 / Airbnb 72.0%, Booking.com 28.0%; P11 73 / 28 d / 4 / Booking.com 56.5%, Airbnb 41.6%, Agoda 1.9%; P12 69 / 26 d / 4 / Booking.com 88.6%, Airbnb 11.4%; P13 84 / 22 d / 3 / Booking.com 49.7%, Airbnb 49.4%, Agoda 0.9%; P20 15 / 22 d / 6 / Airbnb 93.4%, Booking.com 6.6%.
- Others: P02 64 / 38 d / 4; P01 20 / 15 d / 5; P08 22 / 15 d / 6; P09 25 / 18 d / 5; P10 22 / 12 d / 5; P07 5 / 3 d / 4; P14 1 / 57 d / 10.
- Not in the pack: the SEG stay adds lead 17 d / LOS 6 / Airbnb.

### Orphan gaps and unsellable arrivals (Smoobu `/api/rates` 1 Jan 06:57Z; P13 read as one calendar)
**No orphan run between two bookings in the next 60 days on any unit.** The P11 block and the SEG stay create no orphan. kpi_pack `gaps` is empty for every mapped unit.
- P11 11–14 Jan (4 n, min 3) sits between the block and the 15 Jan arrival and can still be sold from 11 or 12 Jan.
- SEG 2–16 Jan (15 n) and 23 Jan onward stay sellable.
- P04 18–20 Jan (3 n, min 2) and P20 16 Jan (1 n, min 1) can be sold.

**Last nights unsellable as an arrival, next 30 (1–30 Jan)** (night, min, nights to the next check-in, list price):

| Unit | Night | Min | Nights to next check-in | List price | Since 31 Dec |
|---|---|---|---|---|---|
| P20 | 7 Jan | 2 | 1 | £208 | unchanged (was £205) |
| P05 | 11 Jan | 2 | 1 | £310 | unchanged (was £312) |
| P06 | 12 Jan | 2 | 1 | £198 | unchanged |
| P04 | 13 Jan | 3 | 2 | £111 | unchanged (was £112) |
| **P11** | **13 Jan** | **3** | 2 | £141 | **new: min 2 → 3 (31 Dec 16:45:15Z save, 11–14 Jan)** |
| P04 | 14 Jan | 3 | 1 | £113 | unchanged (was £115) |
| P11 | 14 Jan | 3 | 1 | £143 | unchanged (min 2 → 3) |
| **SEG** | **15 Jan** | 3 | 2 | £248 | **new: the 17 Jan arrival** |
| **SEG** | **16 Jan** | 3 | 1 | £320 | **new: the 17 Jan arrival** (was £250) |
| P04 | 20 Jan | 2 | 1 | £153 | unchanged (was £162) |
| P05 | 27 Jan | 3 | 2 | £336 | unchanged |
| P05 | 28 Jan | 3 | 1 | £346 | unchanged |
| P06 | 29 Jan | 3 | 2 | £242 | unchanged |
| P06 | 30 Jan | 3 | 1 | £239 | entered the window |
| P11 | 30 Jan | 3 | 2 | £188 | entered the window |
| P20 | 30 Jan | 2 | 1 | £235 | entered the window |

- **Next 31–60 days:** P11 31 Jan (min 3, 1, £171); P05 5 Feb (min 2, 1, £411); P20 21 Feb (min 2, 1, £259).
- **Single bookable night (min 1):** P20 16 Jan (£269, was £267).

### Gaps to fill: open nights, next 30 (1–30 Jan; Smoobu list prices, not lost revenue)
**144 nights handback-aware; 169 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | 1–30 Jan, £536 every night, £16,080, min 3–4 (special setup: numbers only) |
| P13 | 28 | 3–30 Jan (£3,782 on 3064856 / £4,010 on 3090701, min 3) |
| P04 | 19 | 4–14 Jan (11 n, £1,116, min 3); 18–20 Jan (3 n, £453, min 2); 26–30 Jan (5 n, £725, min 3) |
| P06 | 19 | 4–12 Jan (9 n, £1,740, min 2–3); 21–30 Jan (10 n, £2,139, min 3) |
| P11 | 17 | 11–14 Jan (4 n, £558, min 3); 18–30 Jan (13 n, £2,038, min 3). Was 24 (3–14 Jan now partly blocked) |
| P05 | 16 | 4–11 Jan (8 n, £2,437, min 2–3); 21–28 Jan (8 n, £2,706, min 3) |
| P20 | 15 | 3–7 Jan (5 n, £1,012, min 2–3); 16 Jan (£269, min 1); 22–30 Jan (9 n, £1,831, min 2–3) |
| P12, continuing only | 25 | 6–30 Jan (£4,155, min 3) |

- **Check:** 30 + 28 + 19 + 19 + 17 + 16 + 15 = **144 = 202 − 58**; 144 + 25 = **169 = 232 − 63**.
- **Unmapped:** SEG 23 n (2–16 Jan £3,610; 23–30 Jan £2,389; min 3); EW13 none; EW19 none.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET).

| Unit | Next 30 (1–30 Jan) | 31 Dec | Next 60 (1 Jan–1 Mar) | Cause |
|---|---|---|---|---|
| **SEG** | **7/30 = 23.3%, £1,305.39** (ADR £186.48, RevPAR £43.51) | 2/30, £802.87 | 7/60 = 11.7%, £1,305.39 | **sale +6 n / +£903.96**; roll: 31 Dec booked left (−£401.44), 30 Jan open entered |
| EW13 | **29/29 = 100%, £3,633.28** (ADR £125.29) | 29/29, £3,688.65 | 37/59 = 62.7%, £4,605.02 | roll: 31 Dec booked left (−£176.83), 30 Jan booked entered (+£121.47); 3 Jan blocked |
| EW19 | **30/30 = 100%, £3,868.15** (ADR £128.94) | 30/30, £3,868.15 | 51/60 = 85.0%, £6,575.86 | roll: 31 Dec and 30 Jan booked (£128.94 each) |

### Status of yesterday's top 5 (occupancy data only)
1. **Barking (1455 / 1657):** in Smoobu the P04 stays 27 Dec–4 Jan, 15–18 Jan and 21–26 Jan are intact. No P04 block was added on 2–4, 14–20 or 21–26 Jan (no availability change on P04). Whether 1657 is back (day 5) and whether 1455 is on sale over 2–3, 15–17 and 21–26 Jan: NOT CHECKED here (channel / comp-east).
2. **P12 handback (a-p12-handback-0412):** **no block from 6 Jan.** P12 is still on sale from 6 Jan (115 n in Smoobu). It received 5 new DSOs on 31 Dec 16:43–16:44Z, three inside 20 Jan–19 Feb (a-p12-hold said no new DSO there until PriceLabs re-read). Cancellation fee / payout: NOT CHECKED.
3. **Reyhan's 29 Dec saves (a-reyhan-3012):** the 29 Dec saves were not reverted in the logs; 45 new DSO saves followed on 31 Dec (above). P06 min 185 still set, now binding on 3 nights. P04 18–20 Jan re-saved at min 2. P06 reopening: no decision visible; unsold.
4. **Comp-rejected cuts:** NOT CHECKED here. The 31 Dec saves add cuts on P04, P13, SEG, P20 and P06. Sizing is for the PriceLabs and comp agents.
5. **OBA / breakdowns / Smoobu Airbnb rules / P13 Monthly / copy-to-children:** NOT CHECKED here. The 31 Dec P13 saves were again copied from parent 3064856 to 3090701 and the Vrbo copy (t-p13-parent-2712).

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, SEG, EW13 or EW19 (pace UNKNOWN); incomplete for P11, P12 and P13 (Smoobu history starts Dec 2025).
- kpi_pack gives P04 `pace_30` / `pace_90` null and `last365` null; P04 on the books computed here from Smoobu.
- P11 3–10 Jan block: who made it and why (owner stay or other): NOT CHECKED (Smoobu has no author field; no label or notice).
- SEG 17–23 Jan: the list price at the moment of booking: NOT CHECKED (0.646 is against the 31 Dec 06:57Z list).
- Smoobu clock UTC+1: inferred from PriceLabs refresh timestamps, not confirmed by Smoobu.
- Whether the 31 Dec 16:43Z saves were a response to the SEG sale / P11 block: NOT CHECKED.
- P12 20 Jan–20 Feb and SEG 3–24 Jan cancellations: who cancelled, fee, payout: NOT CHECKED.
- P04 1455 / 1657 status: NOT CHECKED here.
- kpi_pack: P03 not in Smoobu; P15–P19 not mapped; market, comps and channel_checks `empty`; `pickup_7d` confirmed only; `forward_occ_30` uses its own window and denominator.
- Unmapped units are not in the pack; their figures are computed here from the live GET.
- Smoobu pagination fault (day 36): the full pull missed 3 old ids (all outside every window); the month pulls recovered them.
- Revenue scope: room only; Booking.com room incl. VAT. Open and lapsed values are list prices, not lost revenue.
