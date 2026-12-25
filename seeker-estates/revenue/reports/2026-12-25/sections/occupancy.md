## Occupancy & performance

**Portfolio, last 30 nights (25 Nov–24 Dec 2026), 14 units with Smoobu history:** 151 n, £33,890.20, occupancy 36.0%, ADR £224.44, RevPAR £80.69 (`reports/2026-12-25/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). On 24 Dec it was 153 n / £34,164.01 / 36.4% / £81.34.
- **The change is window roll only.** 24 Nov left: 6 n, £1,407.82 (P01 £152.13, P05 £621.47, P06 £201.96, P09 £102.71, P12 £202.47, P13 £127.08). 24 Dec entered: 4 n, £1,134.00 (P04 £115.00, P05 £646.85, P13 £168.15, P20 £204.00). 153 − 6 + 4 = **151**; £34,164.01 − £1,407.82 + £1,134.00 = £33,890.19 (pack £33,890.20, 1p rounding).
- **Five nights lapsed unsold on 24 Dec.** Stored prices, 24 Dec pull → after the fact: P06 £310 → £226, P11 £205 → £156, P14 £565, EW13 £200 → £202, and P12 £233 → £210 (continuing view only).

**Last 365 nights (25 Dec 2025–24 Dec 2026):** 2,323 n, £439,017.08, occupancy 49.0%, ADR £188.99, RevPAR £92.52 (kpi_pack `portfolio_last365`; P04 is null in the pack).
- 24 Dec 2025 left: 3 n / £547.46 (P11 £132.31, P12 £233.22, P13 £181.93). 24 Dec 2026 entered, excluding P04: 3 n / £1,019.00. 2,323 − 3 + 3 = 2,323; £438,545.53 − £547.46 + £1,019.00 = £439,017.07 (1p rounding).
- Per unit (kpi_pack `last365`, nights / occupancy / ADR): P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P05 **248** / 67.9% / £390.38; P06 163 / 44.7% / £233.75; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P11 **304** / 83.3% / £176.15; P12 **280** / 76.7% / £195.79; P13 313 / 85.8% / £156.39; P14 10 / 2.7% / £409.84; P20 **53** / 14.5% / £184.29.
- UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2026-12-25/` (reservations.csv 723 rows, prices.csv, pl_kpis.csv, listings.csv, raw/), diffed against `data/snapshots/2026-12-24/`.
- Live Smoobu GETs (read-only), pulled **25 Dec 06:57:40Z**:
  - `/api/reservations` 2025-10-01..2027-05-30: full pull 929 rows / 926 ids. The month pulls added 3 ids, so the union is **929 (24 Dec 927: +2 new, 0 gone)**. The pagination fault is now on day 29.
  - `/api/rates` 24 Dec–23 Feb (18 apartments); P05 25 Apr–10 May.
  - Per-unit reservations with price elements for P04, P05, P06, P20, Scott Ellis, EW13 and EW19.
  - Guest, reference and party-size fields were dropped.
- PriceLabs, one call per message: `get_listing_prices` P05 29 Apr–7 May; `get_pms_reservations` (Smoobu, booked 24–25 Dec).
- Scratch files: `/tmp/claude-0/s/091863761857/scratchpad/occupancy25/`.

### What changed since 24 Dec 06:56Z (whole Smoobu account)
- **Pickup: 2 bookings / 12 n / £4,105.99 room, both Airbnb, both made 24 Dec, and no cancellation.** Confirmed three ways: reservations.csv has +2 rows; live Smoobu has 2 new ids (`created-at` 24 Dec 11:42 and 14:13); and PriceLabs `get_pms_reservations` returns the same 2 with the same rental_revenue. These are the first bookings since 21 Dec. Scott Ellis / EW13 / EW19 record counts are unchanged (4 / 4 / 3), so there was no unmapped sale.

  | | P04 Barking 15–18 Jan 2027 | P05 Abbey Road 29 Apr–8 May 2027 |
  |---|---|---|
  | Lead / length of stay | 22 d / 3 n | 126 d / 9 n |
  | **Room revenue (`total_gbp` = Smoobu basePrice)** | **£286.87 = £95.62 per night** | **£3,819.12 = £424.35 per night** |
  | Smoobu `price` (room + cleaning) | £428.87 = £286.87 + £142.00 | £4,014.12 = £3,819.12 + £195.00 |
  | Commission / payout (Smoobu) | £66.48 (15.5% of £428.87) / £362.39 | £622.19 (15.5% of £4,014.12) / £3,391.93 |
  | Smoobu stored = PriceLabs `price` on those nights | 126 / 126 / 123 = **£375** | 546 / 599 / 602 / 596 / 554 / 562 / 588 / 599 / 640 = **£5,286** |
  | PriceLabs `user_price` | 124 / 124 / 122 = £370 (25 Dec pull) | £5,295 (refresh 24 Dec 07:24:08Z) |
  | **Paid vs stored** | **0.765 exactly (£286.87 to the penny, per night): −£88.13 / −23.5%** | **0.7225 (= 0.85 × 0.85, within 1–3p by rounding): −£1,466.88 / −27.8%** |

  - **What `total_gbp` holds:** room only (Smoobu `basePrice`), net of channel discounts, **excluding** cleaning and **before** commission (`rm/snapshot.py` line 200). The brief's "£286.87 incl. cleaning £142.00" is not right. The room part is £286.87, not about £145, so **this is not a new leak**.
  - **P04 is exactly the known a-airbnb-rules layer:** 0.765 on an inside-28-day stay (lead 22).
    - It was priced on the post-push rates. At the 24 Dec 06:56Z pull Smoobu held 124 / 124 / 122 = £370, and 0.765 × £370 = £283.05 does not fit. P04 was pushed at 07:17:51Z, and 0.765 × £375 = £286.87 does fit.
    - The stored £375 already contains the 4–18 Jan DSO (a-p04-dec-0912).
  - **P05 does not fit the "0.900 at lead 29+" reading** (0.900 alone = £4,757.40; 0.900 × weekly 0.85 = £4,043.79, which is £224.67 more than paid).
    - The fit is 0.85 × 0.85. That is consistent with the policy weekly 15% plus a further 15% layer. If so, about £673.98 lies beyond policy (£4,493.10 − £3,819.12; estimate from the fit).
    - Visible 12% early booking (a-p05-earlybird) × long stay 10% (t-p05-los) × 0.900 = £3,767.86, which does not fit.
    - Which layers applied is NOT CHECKED (Airbnb guest price breakdown).
  - **This is the first P05 stay made at the 580 base** (listings.csv `pl_base` 580 on 23, 24 and 25 Dec; a-reyhan-1312 "no stay made at 580 yet" no longer holds). PriceLabs `ADR_STLY` on those nights was £321.90–£396.90 (context, PriceLabs).
  - **PriceLabs calendars have not picked up either sale.** At the 25 Dec 06:58Z pull, P04 15–17 Jan show `booking_status` "" with occupancy 0 (`raw/prices_3562176.json`). P05 29 Apr–7 May show the same (last refresh 24 Dec 07:24:08Z), and P04 `occupancy_next_30` did not count them (see next_7 / next_30 below).
- **Three records were touched with no visible field change:** P20 8–16 Jan (24 Dec 10:20:28), P04 24–27 Dec (12:54:15), and P06 27 Dec–4 Jan (17:50:20). Price, dates, type and price elements are equal to 24 Dec; what changed is NOT CHECKED.
- **Availability:** the only change is P04 15–17 Jan (the sale). **The P06 4–30 Jan opening still stands in Smoobu:** all 27 nights are available, and the "Blocked channel" record still starts 31 Jan 2027 (`modifiedAt` 23 Dec 16:33:57, unchanged).
- **Min-stay changes:** P12 22 Feb 4 → 3 and P14 22 Feb 4 → 3 (both new nights at the window edge). No other open night changed.
- **Smoobu list prices on open nights present in both pulls** (25 Dec–22 Feb; not a recommendation; authors are for the PriceLabs auditor):

  | Unit | Change | Open nights | Largest moves |
  |---|---|---|---|
  | **P06** | **−£2,263** | 29 | **4–30 Jan £7,738 → £5,642 (−£2,096; 12 of 27 nights at the £200 PriceLabs minimum)**; 25 Dec £320 → £233; 26 Dec £384 → £304 |
  | **Scott Ellis** | −£375 | 35 | **NYE 29 Dec–2 Jan £2,821 → £2,738** (608/599/579/525/510 → 580/527/592/526/513); 22 Feb £329 → £272 |
  | P12 (continuing) | −£137 | 51 | 25 Dec £232 → £212; 6 Jan £211 → £196 |
  | 3064856 / 3090701 (P13) | −£101 / −£45 | 51 / 51 | 3090701 8 Jan £167 → £196; 22 Feb −£33 / −£40 |
  | P11 | −£87 | 46 | **25 Dec £215 → £169**; 23 Jan £211 → £188 |
  | P20 | −£13 | 36 | 23 Jan £223 → £249; 22 Feb £225 → £203 |
  | P05 | +£9 | 33 | 29 Dec blocker £2,116 → £2,154; 23 Jan £365 → £407 |
  | P04 | +£26 | 47 | 8 Jan £116 → £138; 22 Feb £168 → £144 |
  | EW13 | +£35 | 20 | 27 Dec £227 → £242; 28 Dec £279 → £296 |
  | EW19 | +£49 | 3 | 22 Feb £215 → £257 |
  | P14 | 0 | 60 | — |

  The P06, P12, P11, Scott Ellis and EW13 moves line up with the PriceLabs 24 Dec 14:58–15:02Z wave (listings.csv `last_push`). The P06 January cut is PriceLabs pricing the opened nights for the first time (raw refresh 24 Dec 14:59:17Z; it held them as unavailable on 24 Dec).

### Sold tonight? EW13, SEG, P12, P11, P06, P14 on 24 and 25 Dec (Smoobu GET only)
| Unit | 24 Dec | 25 Dec (tonight), as of 06:57Z |
|---|---|---|
| EW13 | **unsold** (lapsed; stored £202, min 3) | **open, unsold**: £205, min 3; run 25–28 Dec (4 n, £958, min 3/3/2/2) |
| SEG | booked (Airbnb 21–26 Dec, made 22 Nov) | booked (same stay); nothing to sell |
| P12 (continuing) | **unsold** (£210, min 3) | **open, unsold**: £212, min 3; run 25–27 Dec (3 n, £769, min 3/2/2) |
| P11 | **unsold** (£156, min 2) | **open, unsellable**: £169, min 2, 1 night to the 26 Dec check-in |
| P06 | **unsold** (£226, min 2) | **open, unsold**: £233, min 2; run 25–26 Dec (2 n, £537) |
| P14 | **unsold** (£565, min 3) | **open, unsold**: £565, min 4 (special setup, numbers only) |

No new reservation exists on any of these units since 21 Dec.

### PriceLabs next_7 / next_30 moves (pl_kpis 24 → 25 Dec), explained from Smoobu
The values fit a PriceLabs window that starts the day before the pull (next_7 = 24–30 Dec; next_30 = 24 Dec–22 Jan), as on 24 Dec. PriceLabs counts blocked nights as occupied.

| Unit | Move | Cause | Evidence |
|---|---|---|---|
| EW13 | next_7 14% → **29%** | **window roll, no sale** | 29 and 30 Dec are the first nights of the Airbnb 29 Dec–3 Jan stay (made 1 Dec): 2/7. 24–28 Dec open. |
| SEG | next_7 86% → 71% | window roll | 24–28 Dec booked; 29 and 30 Dec open (both already open on 24 Dec): 5/7 |
| EW19 | next_7 100% → 86% | window roll | 24–29 Dec booked (22–30 Dec stay); 30 Dec open min 1 (already open): 6/7 |
| P12 | next_7 29% → 43% | window roll | 28–30 Dec booked (28 Dec–5 Jan stay): 3/7 (was 28–29 Dec = 2/7) |
| P11 | next_7 57% → 71% | window roll | 26–30 Dec booked (Booking.com 26 Dec–3 Jan): 5/7 (was 4/7) |
| **P06** | next_30 90% → **27%**, next_60 95% → 50% | **calendar change** (PriceLabs now has 4–30 Jan open) | 8 booked / 30 = 27%; next_60 = (8 booked + 22 blocked from 31 Jan) / 60 = 50% |
| P04 | next_30 40% → 37% | window roll; **the sale is not counted** | 23 Dec booked night left: 11/30. With the 15–17 Jan sale it would be 14/30 = 47%. PriceLabs calendar not refreshed since 24 Dec 07:17Z |
| P13 | next_30 37% → 33% | window roll | 23 Dec booked left: 10/30 |
| P05 | next_30 67% → 63% | window roll | 23 Dec booked left, 22 Jan open entered: 19/30 (the new stay is in April) |
| P20 | next_30 63% → 60% | window roll | 23 Dec booked left: 17 booked + 26 Dec blocked = 18/30 |
| EW13 | next_30 77% → 80% | window roll | 23 Dec open left: 24/30 |

### Forward occupancy (Smoobu 25 Dec 06:57Z; handback-aware per policy; blocked nights excluded)
Next 30 = 25 Dec–23 Jan; next 60 = 25 Dec–22 Feb. Room revenue from reservations.csv.

| View | Next 30 | 24 Dec | Next 60 | 24 Dec |
|---|---|---|---|---|
| **Handback-aware** | **72/209 = 34.4%, £18,867.22; ADR £262.04, RevPAR £90.27** | 73/209 = 34.9%, £19,714.35 | **94/396 = 23.7%, £23,484.57; ADR £249.84, RevPAR £59.30** | 95/397 = 23.9%, £24,331.70 |
| Continuing (P12 after 13 Dec counted) | 81/239 = 33.9%, £20,720.29; ADR £255.81, RevPAR £86.70 | 82/239 = 34.3%, £21,567.42 | 103/456 = 22.6%, £25,337.64; ADR £246.00, RevPAR £55.56 | 104/457 = 22.8%, £26,184.77 |

**Reconciliation (exact):**
- 24 Dec left the window: 4 booked nights (£1,134.00: P04, P05, P13, P20) plus 3 open nights (P06, P11, P14).
- 23 Jan entered: 0 booked plus 7 open (P04, P05, P06, P11, P13, P14, P20).
- The P04 sale added 3 booked nights (£286.87). The P05 sale is outside 60 days.
- Next 30: 73 − 4 + 3 = **72**; 209 − 7 + 7 = **209**; £19,714.35 − £1,134.00 + £286.87 = **£18,867.22**.
- Next 60: 95 − 4 + 3 = **94**; 397 − 7 + 6 (22 Feb; P06 is blocked) = **396**; £24,331.70 − £1,134.00 + £286.87 = **£23,484.57**.
- Continuing adds P12: 9 n / 30 inventory / £1,853.07 (P12 24 Dec lapsed open).

| Ref | Next 30 booked / occ / revenue / ADR / RevPAR | Next 60 booked / occ / revenue | Δ next 30 vs 24 Dec |
|---|---|---|---|
| P04 | **13/30 = 43.3%** / £1,593.62 / £122.59 / £53.12 | 13/60 = 21.7% / £1,593.62 | +2 n / +£171.87 (sale +3 / +£286.87; roll −1 / −£115.00) |
| P05 | 18/30 = 60.0% / £7,693.84 / £427.44 / £256.46 | 27/60 = 45.0% / £10,501.36 | −1 / −£646.85 (roll) |
| P06 | **8/30 = 26.7%** / £2,085.00 / £260.62 / £69.50 | 8/37 = 21.6% (blocked from 31 Jan) / £2,085.00 | 0 (24 Dec lapsed open) |
| P11 | **8/30 = 26.7%** / £2,244.84 / £280.61 / £74.83 | 14/60 = 23.3% / £3,079.31 | 0 (24 Dec lapsed open) |
| P12 | no inventory (continuing 9/30 = 30.0% / £1,853.07 / £205.90 / £61.77) | 0 (continuing 9/60 = 15.0%) | 0 |
| P13 | **9/30 = 30.0%** / £2,102.30 / £233.59 / £70.08 | 9/60 = 15.0% / £2,102.30 | −1 / −£168.15 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| P20 | **16/29 = 55.2%** (26 Dec blocked) / £3,147.62 / £196.73 / £108.54 | 23/59 = 39.0% / £4,122.98 | −1 / −£204.00 (roll) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total** | **72/209 = 34.4% / £18,867.22** | **94/396 = 23.7% / £23,484.57** | −1 n / −£847.13 |

- kpi_pack `forward_occ_30` (pack window and denominator): P04 0.414, P05 0.586, P06 0.276, P11 0.276, P13 0.276, P20 0.517. P06 is no longer null.
- PriceLabs `occupancy_next_30` (pl_kpis 25 Dec): P04 37% (sale not counted), P05 63%, P06 27%, P11 27%, P12 30%, P13 33%, P20 60%.
- PriceLabs `market_occupancy_next_30`: P04 21%, P05 39%, P06 38%, P11 34%, P12 34%, P13 32%, P14 28%, P20 28%, SEG 35%, EW13 38%, EW19 38%.

### Pickup, net of cancellations
- **Since 24 Dec 06:56Z: +2 bookings / +12 n / +£4,105.99 room** (P04 £286.87, P05 £3,819.12). Commission £688.67; cleaning £337.00; no cancellation; unmapped 0.
- **7 days, made 19–25 Dec, mapped: 4 bookings / 21 n / £5,283.94.** The figures match kpi_pack `pickup_7d` (P04 2 / 6 n / £630.35; P05 1 / 9 / £3,819.12; P11 1 / 6 / £834.47).
  - P04 21–24 Dec (made 20 Dec, 3 n, £343.48)
  - P11 Booking.com 1–7 Feb (made 21 Dec, 6 n, £834.47)
  - the two 24 Dec Airbnb bookings
  - No cancellation in the window; unmapped 0.
- Net next 30: +3 n / +£286.87 (P04 only).

### Pace vs STLY
Source: kpi_pack. The 30-day window is 25 Dec–23 Jan; the 90-day window starts 25 Dec. STLY is the same dates last year as booked by 25 Dec 2025.
- **No STLY, so pace is UNKNOWN:** P01, P04, P05, P06, P14, P20 and the three unmapped units. On the books (kpi_pack): P05 30 d 18 n / £7,693.84 and 90 d 33 n / £13,339.79; P06 8 / £2,085.00; P20 16 / £3,147.62 and 23 / £4,122.98.
- **P11:** `pace_30` 8 n / £2,244.84 vs 27 n / £4,056.31 = **−19 n / −£1,811.47 / −44.7%** (24 Dec −44.9%). Our books are unchanged. In STLY, 24 Dec 2025 left (£132.31) and 23 Jan 2026 entered (£113.72). `pace_90`: 14 / £3,079.31 vs 36 / £5,470.44 = **−22 n / −£2,391.13 / −43.7%** (was −23 n / −45.0%; STLY 24 Dec 2025 left).
- **P12 (continuing):** `pace_30` 9 / £1,853.07 vs 18 / £3,424.78 = −9 n / −£1,571.71 / −45.9% (was −47.4%; in STLY, 24 Dec 2025 left £233.22 and 23 Jan 2026 entered £137.97). `pace_90` 9 vs 37 / £6,064.82 = −28 n / −£4,211.75 / −69.4%.
- **P13:** `pace_30` = `pace_90` = 9 n / £2,102.30 vs 15 n / £2,377.42 = **−6 n / −£275.12 / −11.6%** (24 Dec −11.3%). Our 24 Dec booked night left (£168.15) and STLY 24 Dec 2025 left (£181.93). STLY is incomplete (history from Dec 2025).
- P02: blocked on purpose, not assessed (kpi_pack STLY 30 d 6 n / £715.78; 90 d 42 n / £4,454.60).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): running effect, recomputed on 25 Dec files
**Method (unchanged):**
- Stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` from the 25 Dec reservations.csv joined to the 25 Dec Smoobu pull.
- Cumulative.
- Handback-aware counts only nights up to each unit's policy handback date.

**Results:**
- **Raised group: continuing +97 n / +£24,445.57; handback-aware +87 n / +£22,403.47** (24 Dec +88 / +£20,626.45 and +78 / +£18,584.35).
- **What changed since 24 Dec: the P05 29 Apr–8 May stay, +9 n / +£3,819.12, in both views.** It is the first raised-group booking since P11 1–7 Feb (21 Dec), and the first P05 stay made at the 580 base. It falls outside every 30 / 60 / 90-day window.
- Like-for-like, excluding the P06 stays on reopened nights (34 n / £7,955.67): handback-aware +53 n / +£14,447.80; continuing +63 n / +£16,489.90.

| Unit | Net since 18 Oct (25 Dec) | Change vs 24 Dec |
|---|---|---|
| P01 | 0 / £0 | none (handed back after 20 Dec) |
| **P05** | **+36 / +£12,400.07** | **+9 / +£3,819.12** (made 24 Dec, lead 126 d, £424.35 per night) |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | none; 4–30 Jan open and now priced, unsold |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | +3 / −£693.08 | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Comparison groups:**
  - **P04 +63 / +£7,725.28** (+3 / +£286.87 since 24 Dec, the 15–18 Jan stay).
  - P13 +31 / +£4,992.51 (unchanged).
  - Unraised (P02, P08, P10, P14, P20) +70 / +£12,699.57 (unchanged; P20 +61 / +£11,497.97, P08 +9 / +£1,201.60).
- **Same-length window before (context only).** Gross bookings by `booked_on`, current status, now 67 days each:

  | Group | 19 Oct–24 Dec: made | still confirmed | 13 Aug–18 Oct: made | still confirmed |
  |---|---|---|---|---|
  | Raised group | **45** / 205 n / £46,034.38 | **31** / 146 n / £33,476.81 | 93 / 525 n / £113,374.99 | 70 / 382 n / £86,000.50 |
  | P04 | **24** / 98 n / £12,934.57 | **16** / 63 n / £7,725.28 | none (not yet in Smoobu) | — |
  | P13 | 9 / 48 n / £7,953.31 | 5 / 31 n / £4,992.51 | 14 / 69 n / £10,492.45 | 13 / 60 n / £9,024.19 |
  | Unraised | 17 / 82 n / £14,971.33 | 13 / 70 n / £12,699.57 | 26 / 194 n / £24,941.62 | 23 / 170 n / £22,396.63 |

  - The "after" column gained the two 24 Dec bookings.
  - The "before" column is unchanged: no bookings were made on 13 Aug.
  - These figures are not handback-aware, and the two windows sell different stay seasons, so this does not isolate the price rise.

### Per-property table
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (25 Nov–24 Dec).
- Fwd occ30: Smoobu 25 Dec 06:57Z, 25 Dec–23 Jan, non-blocked nights, handback-aware; PriceLabs market next 30 in brackets.
- Pace30: kpi_pack `pace_30`.
- Pickup: made 19–25 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 16.7% | £152.13 | £25.36 | no inventory (28%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (35%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (43%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £127.51† | £89.26† | **43.3% 13/30** (21%) | UNKNOWN: no STLY | +6 n / +£630.35 | **Soft** |
| P05 | St John's Wood | 70.0% | £526.01 | £368.21 | 60.0% 18/30 (39%) | UNKNOWN: no STLY | +9 n / +£3,819.12 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 70.0% | £229.14 | £160.40 | **26.7% 8/30** (38%) | UNKNOWN: no STLY | 0 | **Soft** (Smoobu view; see a-p06-reopen-0912) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (26%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (40%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 6.7% | £102.71 | £6.85 | handed back (29%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (27%) | — | 0 | Not classified: handed back |
| P11 | Camden | 60.0% | £181.13 | £108.68 | **26.7% 8/30** (34%) | **−19 n / −£1,811.47 / −44.7%** (STLY incomplete) | +6 n / +£834.47 | **Soft** |
| P12 | Mile End | 50.0% | £208.98 | £104.49 | no inventory; continuing **30.0% 9/30** (34%) | continuing −9 n / −£1,571.71 / −45.9% | 0 | Not classified: handed back / **Soft** (continuing) |
| P13 | Shepherd's Bush (one flat) | 76.7% | £135.06 | £103.55 | **30.0% 9/30** (32%) | **−6 n / −£275.12 / −11.6%** (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (28%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 83.3% | £195.48 | £162.90 | **55.2% 16/29** (28%) | UNKNOWN: no STLY | 0 | **Soft** |
| SEG | Scott Ellis Gardens (unmapped) | 57.1% 4/7 non-blocked‡ | £296.35‡ | £169.34‡ | 83.3% 25/30 (35%) | UNKNOWN | 0 | Unclassifiable (60–85%, no STLY) |
| EW13 | Eagle Wharf 13 (unmapped) | 43.5% 10/23‡ | £147.31‡ | £64.05‡ | 83.3% 25/30 (38%) | UNKNOWN | 0 | Unclassifiable (60–85%, no STLY) |
| EW19 | Eagle Wharf 19 (unmapped) | 39.1% 9/23‡ | £154.42‡ | £60.43‡ | **96.7% 29/30** (38%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (25 Nov–24 Dec) are computed here from the live Smoobu GET (basePrice), with pre-launch blocks excluded from inventory (SEG 23, EW13 7, EW19 7 blocked nights). They are not in kpi_pack.

**Classes (mapped, handback-aware):**
- Compressed 0; On track 0.
- Soft 6: P04, P06, P11, P13, P14, P20.
- Unclassifiable 6: P05, P15–P19.
- Not classified 8: P01, P02, P03, P07, P08, P09, P10, P12.

**Changes since 24 Dec:**
- **No class changes.**
- P04 forward 36.7% → 43.3% (the sale), still under 60%.
- **P05 now sits exactly on the 60.0% line** (18/30). Only window roll moved it (63.3% yesterday), and it is not Soft because the rule is < 60%.
- EW19's 96.7% still rests on the 52-night stay sold at 0.68 of the PriceLabs price (t-ew-longstay-1812).

**Booking profile** (kpi_pack, confirmed bookings, last 365 days; median lead / median LOS / channel revenue share):
- **Changed by the 24 Dec bookings:**
  - P04: 12 bookings / **13 d** (was 8) / 3 / Airbnb 84.1%, Booking.com 15.9%.
  - P05: 65 / 44 d / 4 / Airbnb 100%.
- Unchanged:
  - P11 73 / 28 d / 4 / Booking.com 56.4%, Airbnb 41.6%, Agoda 1.9%
  - P02 64 / 38 d / 4 / Airbnb 54.1%, Booking.com 42.5%, Direct 3.4%
  - P12 71 / 29 d / 4 / Booking.com 89.1%, Airbnb 10.9%
  - P06 39 / 12 d / 4 / Airbnb 73.8%, Booking.com 26.2%
  - P13 86 / 22 d / 3 / Booking.com 50.7%, Airbnb 48.4%, Agoda 0.9%
  - P20 13 / 9 d / 7 / Airbnb 100%
  - P01 20 / 15 d / 5 / Airbnb 79.9%, Website 13.3%, Booking.com 6.8%
  - P08 22 / 15 d / 6 / Airbnb 77.3%, Booking.com 22.7%
  - P09 25 / 18 d / 5 / Airbnb 57.3%, Booking.com 41.2%, Direct 1.5%
  - P10 22 / 12 d / 5 / Airbnb 69.3%, Booking.com 27.6%, Website 3.1%
  - P07 5 / 3 d / 4 / Airbnb 100%
  - P14 1 / 57 d / 10 / Airbnb 100%

### Orphan gaps (Smoobu `/api/rates` 25 Dec 06:57Z; P13 read as one calendar)
- **Next 30 (25 Dec–23 Jan) and next 60: 0 orphan nights between two bookings** on any mapped or unmapped unit, in either P12 view.
  - P11 25 Dec is a single open night (min 2) only because 24 Dec lapsed unsold. It is listed below as an unsellable arrival, not as an orphan.
  - EW19 21–23 Feb is the tail of the rates pull.
- **Last nights unsellable as an arrival, next 30** (night, min, nights to the next check-in, list price):

  | Unit | Night | Min | Nights to next check-in | List price |
  |---|---|---|---|---|
  | P11 | **25 Dec (tonight)** | 2 | 1 | £169 |
  | P06 | 26 Dec | 2 | 1 | £304 |
  | P12 (continuing) | 27 Dec | 2 | 1 | £281 |
  | EW13 | 28 Dec | 2 | 1 | £296 |
  | SEG | 2 Jan | 2 | 1 | £513 |
  | P20 | 7 Jan | 2 | 1 | £197 |
  | P05 | 11 Jan | 2 | 1 | £393 |
  | **P04 (new: run now ends at the 15 Jan arrival)** | **13 Jan** | 3 | 2 | £122 |
  | **P04 (new)** | **14 Jan** | 3 | 1 | £125 |

  Next 31–60 days (unchanged apart from price): P05 27 Jan (min 3, 2, £349) and 28 Jan (min 3, 1, £360); P06 29 Jan (min 4, 2, £244) and 30 Jan (min 4, 1, £246); P11 30 Jan (min 3, 2, £213) and 31 Jan (min 3, 1, £175); P20 30 Jan (min 2, 1, £234); P05 5 Feb (min 2, 1, £418).
  - The P11 30 Jan min 2 / 31 Jan min 1 change (a-reyhan-2112, t-gapfill-2012) is **not applied**.
- **Single bookable nights (min 1):** P05 29 Dec (£2,154, the blocker, a-reyhan-0912); EW19 30 Dec (£327); EW13 3 Jan (£204).
- **Short runs:** P06 25–26 Dec (min 2, £537); P12 continuing 25–27 Dec (min 3/2/2, £769); EW13 25–28 Dec (min 3/3/2/2, £958).

### Gaps to fill: open nights, next 30 (25 Dec–23 Jan; Smoobu list prices, not lost revenue)
**137 nights handback-aware; 158 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | £565 every night, £16,950 (special setup: numbers only) |
| P06 | 22 | 25–26 Dec (2 n, £537, min 2; tonight £233); 4–23 Jan (20 n, £4,086; the full run 4–30 Jan is 27 n, £5,642, was £7,738) |
| P11 | 22 | 25 Dec (£169, min 2, unsellable); 3–23 Jan (21 n, £3,305) |
| P13 | 21 | 3–23 Jan (£3,457 on 3064856 / £3,623 on 3090701) |
| P04 | 17 | 4–14 Jan (11 n, £1,415, min 3); 18–23 Jan (6 n, £760, min 3) |
| P20 | 13 | 3–7 Jan (5 n, £1,056, min 2); 16–23 Jan (8 n, £1,865, min 3) |
| P05 | 12 | 29 Dec (£2,154, min 1); 4–11 Jan (8 n, £3,117); 21–23 Jan (3 n, £1,210, start of the 21–28 Jan run) |
| P12, continuing only | 21 | 25–27 Dec (3 n, £769; tonight £212 min 3); 6–23 Jan (18 n, £3,433) |

- **Check:** 30 + 22 + 22 + 21 + 17 + 13 + 12 = **137 = 209 − 72**; 137 + 21 = **158 = 239 − 81**.
- **Unmapped:** Scott Ellis 29 Dec–2 Jan (5 n, **£2,738**, min 4/3/3/2/2); EW13 25–28 Dec (4 n, £958) and 3 Jan (£204); EW19 30 Dec (£327).
- **Tonight (25 Dec) open:** P06 £233, P11 £169 (unsellable), P14 £565, EW13 £205, P12 (continuing) £212.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET). No record was created or cancelled since 24 Dec.

| Unit | Next 30 (25 Dec–23 Jan) | 24 Dec | Next 60 (25 Dec–22 Feb) | Window roll |
|---|---|---|---|---|
| Scott Ellis | **25/30 = 83.3%, £5,305.83** (ADR £212.23, RevPAR £176.86) | 25/30, £5,419.87 | 25/60 = 41.7%, £5,305.83 | 24 Dec booked left (−£296.35); 23 Jan booked entered (+£182.32) |
| EW13 | **25/30 = 83.3%, £3,313.51** (ADR £132.54, RevPAR £110.45) | 24/30, £3,192.04 | 40/60 = 66.7%, £5,135.52 | 24 Dec open left (unsold); 23 Jan booked entered (+£121.47) |
| EW19 | **29/30 = 96.7%, £3,927.70** (ADR £135.44, RevPAR £130.92) | 29/30, £3,965.39 | 57/60 = 95.0%, £7,537.98 | 24 Dec booked left (−£166.64); 23 Jan booked entered (+£128.94) |

### Status of items from yesterday's top 5 (occupancy data only)
1. **EW13 and P11 min stays:**
   - EW13 24–26 Dec min 3 → 2: **not applied** (25 and 26 Dec still min 3; 24 Dec lapsed unsold at min 3).
   - EW13 28 Dec min 1: **not applied** (min 2).
   - P11 30 Jan min 2 / 31 Jan min 1: **not applied** (min 3 / 3).
2. **P12, P06 and P13 Monthly:**
   - **P12** (a-p12-handback-0412, day 22): still on sale, with 25–27 Dec and 6–23 Jan open. 24 Dec lapsed unsold.
   - **P06** (a-p06-reopen-0912): the 4–30 Jan opening **still stands** (block from 31 Jan, unchanged since 23 Dec 16:33:57). **PriceLabs is now pricing 4–30 Jan** (refresh 24 Dec 14:59:17Z; 27 n £5,642, 12 nights at the £200 minimum). It is still neither confirmed nor reverted, and nothing sold.
   - 1455 and the P13 Monthly discounts: NOT CHECKED here.
3. **SEG NYE revert** (t-scott-ellis-2011): **not done.** 29 Dec–2 Jan is £2,821 → **£2,738** (580/527/592/526/513). 31 Dec is £592 against the ≈ £608 target; 1 Jan is £526 against ≈ £554. Booking Recency is NOT CHECKED here.
4. Reyhan's 23 Dec saves and the push-wave trigger: NOT CHECKED here (PriceLabs auditor). The 24 Dec 14:58–15:02Z wave coincides with the P06 / P11 / P12 / SEG / EW13 price moves above.
5. Discount reverts: NOT CHECKED here (comp and PriceLabs agents). The P04 15–18 Jan sale was taken inside the 4–18 Jan DSO, at 0.765 of £375.

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, Scott Ellis, EW13 or EW19, so their pace is UNKNOWN. It is incomplete for P11, P12 and P13 (Smoobu history from Dec 2025).
- P05 29 Apr–8 May: which discount layers make up 0.7225 of the stored price is NOT CHECKED (no Airbnb guest price breakdown). The weekly-15% plus per-night-15% split is a fit, not verified.
- PriceLabs calendars for P04 15–17 Jan and P05 29 Apr–7 May do not show the 24 Dec bookings (P04 raw pull 25 Dec 06:58Z; P05 refresh 24 Dec 07:24:08Z), so PriceLabs P04 `occupancy_next_30` (37%) excludes the sale. The PriceLabs reservation feed has both.
- What changed on the three records touched 24 Dec with no visible field change (P20 8–16 Jan, P04 24–27 Dec, P06 27 Dec–4 Jan) is NOT CHECKED. So is who shortened the P06 block (23 Dec). Whether the channels show P06 4–30 Jan as bookable is NOT CHECKED.
- Authors of the 24 Dec price moves (P06 −£2,263, SEG −£375, P12 −£137, P11 −£87) are NOT CHECKED. That is for the PriceLabs auditor.
- kpi_pack:
  - P04 `last365` is null; P03 is not in Smoobu; P15–P19 are not mapped.
  - Market, comps and channel_checks are `empty`, so ARI/RGI and price percentiles are UNKNOWN.
  - `pickup_7d` counts confirmed bookings only; `forward_occ_30` uses its own window and denominator.
  - The unmapped units are not in the pack; their figures are computed here from Smoobu.
- Stored state of past nights (24 Dec) comes from a Smoobu rates GET after the fact.
- Smoobu pagination fault (day 29): the full pull missed 3 ids, and the month pulls recovered them (all outside every window).
- Revenue scope: room only; Booking.com room revenue includes VAT. Open and lapsed values are list prices, not lost revenue.
