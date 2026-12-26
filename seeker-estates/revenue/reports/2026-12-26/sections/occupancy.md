## Occupancy & performance

**Portfolio, last 30 nights (26 Nov–25 Dec 2026), 14 units with Smoobu history:** 146 n, £33,150.78, occupancy 34.8%, ADR £227.06, RevPAR £78.93 (`reports/2026-12-26/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). On 25 Dec it was 151 n / £33,890.20 / 36.0% / £80.69.
- **The change is window roll only.** 25 Nov left: 9 n, £1,873.42 (P01 £152.13, P04 £150.99, P05 £621.47, P06 £201.96, P09 £102.71, P11 £140.34, P12 £202.47, P13 £127.08, P20 £174.27). 25 Dec entered: 4 n, £1,134.00 (P04 £115.00, P05 £646.85, P13 £168.15, P20 £204.00). 151 − 9 + 4 = **146**; £33,890.20 − £1,873.42 + £1,134.00 = **£33,150.78** (exact).
- **Five nights lapsed unsold on 25 Dec** (Smoobu stored state, 25 Dec pull → after the fact): P06 £233 → £207, P11 £169 → £204 (min 2 → 1), P14 £565, EW13 £205 → £207 (min 3 → 2) and, continuing view only, P12 £212 → £244 (min 3 → 2).

**Last 365 nights (26 Dec 2025–25 Dec 2026):** 2,324 n, £439,721.83, occupancy 49.0%, ADR £189.21, RevPAR £92.67 (kpi_pack `portfolio_last365`; P04 null in the pack).
- 25 Dec 2025 left: 2 n / £314.24 (P11 £132.31, P13 £181.93). 25 Dec 2026 entered, excluding P04: 3 n / £1,019.00. 2,323 − 2 + 3 = **2,324**; £439,017.08 − £314.24 + £1,019.00 = £439,721.84 (pack £439,721.83, 1p rounding).
- The P12 21–25 Dec 2025 row dropped out of reservations.csv (365-day file window). Its nights (21–24 Dec 2025) had already left the last-365 window, so no KPI moved; it only lowers P12 `booking_profile` bookings 71 → 70.
- Per unit (kpi_pack `last365`, nights / occupancy / ADR), changed today: P05 **249** / 68.2% / £391.41; P11 **303** / 83.0% / £176.30; P13 313 / 85.8% / **£156.34**; P20 **54** / 14.8% / £184.65. Unchanged: P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P06 163 / 44.7% / £233.75; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P12 280 / 76.7% / £195.79; P14 10 / 2.7% / £409.84.
- UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2026-12-26/` (reservations.csv 723 rows, prices.csv, pl_kpis.csv, listings.csv, raw/), diffed against `data/snapshots/2026-12-25/`.
- Live Smoobu GETs (read-only), pulled **26 Dec 06:57:09Z**:
  - `/api/reservations` 2025-10-01..2027-05-30: full pull 930 rows / 926 ids; month pulls added 4 ids, so the union is **930 (25 Dec 929: +1 new, 0 gone)**. Pagination fault: day 30.
  - `/api/rates` 25 Dec 2026–25 Feb 2027 (18 apartments).
  - Per-unit reservations with price elements for P06, Scott Ellis, EW13 and EW19. Guest, reference and party-size fields were dropped.
- PriceLabs, one call: `get_pms_reservations` (Smoobu, booked 25–26 Dec). Raw PriceLabs prices: `data/snapshots/2026-12-25/raw/prices_3288517.json` (refresh 24 Dec 14:59:17Z) and `2026-12-26/raw/prices_3288517.json` (refresh 25 Dec 12:27:25Z).
- Scratch: `/tmp/claude-0/s/091863761857/scratchpad/occupancy26/`.

### What changed since 25 Dec 06:57Z (whole Smoobu account)
- **Pickup: 1 booking / 8 n / £1,030.88 room, Booking.com, P06 Marylebone 13–21 Jan 2027, made 25 Dec; no cancellation.** Confirmed three ways: reservations.csv +1 row (and −1 row, the P12 2025 stay leaving the file); live Smoobu +1 id (`created-at` 25 Dec 21:18, `modifiedAt` 21:21:34, the only record modified since 24 Dec 17:50:20); PriceLabs `get_pms_reservations` returns the same stay (booked 25 Dec 21:18:00Z, 8 nights, commission £208.78). Scott Ellis / EW13 / EW19 record counts unchanged (4 / 4 / 3 incl. cancellations and blocks as read): no unmapped sale.

  | P06 Marylebone, Booking.com, 13–21 Jan 2027 | |
  |---|---|
  | Lead / length of stay | 19 d / 8 n |
  | **Room revenue (`total_gbp` = Smoobu basePrice, incl. VAT)** | **£1,030.88 = £128.86 per night** |
  | Smoobu price elements | basePrice £1,030.88; cleaning £129.00; `price` £1,159.88; VAT element £171.81 (= £1,030.88 / 6, so room ex VAT £859.07 = £107.38 / n; PriceLabs `rental_revenue` shows £859.07); commission £208.78 = 18.0% of £1,159.88 |
  | **Smoobu stored = PriceLabs `price` = `user_price`, 13–20 Jan** | 200 / 200 / 200 / 206 / 200 / 200 / 200 / 200 = **£1,606** (same in both pulls; 7 of 8 nights at the £200 PriceLabs minimum) |
  | PriceLabs `uncustomized_price` (26 Dec raw) | 180 / 183 / 200 / 206 / 196 / 192 / 194 / 194 = £1,545 |
  | **Paid vs stored** | **0.642 of £1,606 (−£575.12 / −35.8%)**; 0.667 of the uncustomized £1,545 |
  | After policy weekly 15% | expected room ≥ 0.85 × £1,606 = £1,365.10; paid is £334.22 below it |
  | vs Booking.com list (estimate) | at the policy +15% markup, list ≈ £1,847 (230 × 7 + 237, rounding NOT CHECKED) → paid ≈ 0.558 of list, after weekly ≈ 0.657 |

  - **Policy reading:** the gap beyond the weekly 15% sits on Booking.com promotions, which policy keeps (`channel_pricing.booking_stacked_promotions`); 0.558 of list is in the range of the documented stacks (`booking_discount_stack_24oct` / `_25oct`, 0.556 of list). Which promotions stacked is NOT CHECKED (no reservation breakdown; Booking.com WAF). Commission: 18.0%, Visibility Booster is settled by policy, not raised. Numbers only, no price proposal.
  - It was priced at the stored £200 floor; the room per night paid (£128.86 incl. VAT) is below that floor through channel-side layers, not through PriceLabs.
  - **PriceLabs calendar has not picked it up:** at the 26 Dec raw pull (last refresh 25 Dec 12:27:25Z), 13–20 Jan show `booking_status` "" and ADR −1, and `occupancy_next_30` stays 27% (8/30, the 27 Dec–4 Jan stay only). The PriceLabs reservation feed has it.
  - **The (b) push wave (25 Dec 12:26:01–12:28:17Z) came before this booking** (P06 push 12:27:26Z; booking 21:18Z, about 8 h 51 min later), so the wave was not triggered by it. Whether a save is behind the wave is for the PriceLabs auditor.
- **Availability changes:** only P06 13–20 Jan (the sale). No other unit changed availability.
- **Min-stay changes on open nights:** **EW13 26 Dec 3 → 2** (25 Dec also shows 3 → 2 after the fact); P12 25 Dec 3 → 2 (after the fact, lapsed); P11 25 Dec 2 → 1 (after the fact, lapsed); P12 and P14 23 Feb 4 → 3 (window-edge nights). Author NOT CHECKED (PriceLabs auditor).
- **Smoobu list prices on open nights present in both pulls** (26 Dec–23 Feb; not a recommendation): P20 −£182 (16–23 Jan −£21 per night roughly, e.g. 16 Jan £239 → £217); P05 −£277 (**29 Dec blocker £2,154 → £1,979**; 4–9 Jan −£22 to −£42 a night; 24 Jan £336 → £377); P04 −£106; P06 −£106 (**26 Dec £304 → £219**); P11 −£106; P12 −£73 (26 / 27 Dec £276 / £281 → £259 / £262); EW13 −£37 (27 / 28 Dec £242 / £296 → £223 / £270); P13 3064856 −£36 / 3090701 +£21; SEG −£14 (30 Dec £527 → £545; 24 Jan £230 → £310); EW19 +£65; P14 0.
- **P06 4–30 Jan opening still stands in Smoobu.** The "Blocked channel" record still starts 31 Jan 2027 (`modifiedAt` 23 Dec 16:33:57, unchanged). Of the 27 opened nights, 8 are now sold (13–20 Jan) and **19 remain open at £4,015** (the same 19 nights were £4,036 on 25 Dec; the full 27 were £5,642 with 12 at £200). **5 of the 19 open nights are at the £200 minimum** (7, 10, 11, 12, 21 Jan).
  - What the booking leaves: 4–12 Jan (9 n, £1,850, min 3/3/3/3/4/4/4/3/3) and 21–30 Jan (10 n, £2,165, min 3/4/4/4/3/3/3/3/4/4). **No orphan.**
  - **New unsellable arrivals from the booking: 10 Jan (min 4, 3 n to the 13 Jan check-in, £200), 11 Jan (min 3, 2 n, £200), 12 Jan (min 3, 1 n, £200) = £600 of list price that can only sell as part of a stay arriving 9 Jan or earlier.** 29 and 30 Jan (min 4, 2 n / 1 n to the 31 Jan block, £246 / £247) were already unsellable.

### Sold on 25 or 26 Dec? EW13, SEG, P12, P11, P06, P14 (Smoobu GET only)
| Unit | 25 Dec | 26 Dec (tonight), as of 06:57Z |
|---|---|---|
| EW13 | **unsold** (lapsed; stored after the fact £207, min 2) | **open, unsold**: £221, **min 2** (was 3); run 26–28 Dec (3 n, £714, min 2/2/2) |
| SEG | booked (Airbnb 21–26 Dec, made 22 Nov) | booked (Airbnb 26–29 Dec, made 29 Nov); nothing to sell |
| P12 (continuing) | **unsold** (lapsed; after the fact £244, min 2) | **open, unsold**: £259, min 2; run 26–27 Dec (2 n, £521) |
| P11 | **unsold** (lapsed; after the fact £204, min 1) | booked (Booking.com 26 Dec–3 Jan, made 21 Sep); not a new sale |
| P06 | **unsold** (lapsed; after the fact £207) | **open, unsellable**: £219, min 2, 1 night to the 27 Dec check-in |
| P14 | **unsold** (£565, min 4) | **open, unsold**: £565, min 4 (special setup, numbers only) |

No new reservation exists on any of these units since 24 Dec; the only sale in the account is P06 13–21 Jan.

### PriceLabs next_7 / next_30 moves (pl_kpis 25 → 26 Dec), explained from Smoobu
The window starts on the listing's last PriceLabs refresh date: 25 Dec for units refreshed on 25 Dec, 26 Dec for P04 and EW19 (refreshed 26 Dec). This fits every value below; on 25 Dec the same rule fitted (window from 24 Dec). PriceLabs counts blocked nights as occupied.

| Unit | Move | Cause | Evidence (window from 25 Dec unless stated) |
|---|---|---|---|
| P12 | next_7 43% → **57%** | **window roll, no sale** | 28–31 Dec booked (Booking.com 28 Dec–6 Jan stay, made 3 Dec): 4/7 (was 28–30 Dec = 3/7). 25 Dec lapsed unsold |
| P11 | next_7 71% → **86%** | **window roll, no sale** | 26–31 Dec booked (Booking.com 26 Dec–3 Jan): 6/7 (was 5/7). 25 Dec lapsed unsold |
| P06 | next_7 57% → **71%** | **window roll** | 27–31 Dec booked (27 Dec–4 Jan): 5/7 (was 4/7). The 13–21 Jan sale is outside next_7 and not in the PriceLabs calendar |
| EW13 | next_7 29% → **43%** | **window roll, no sale** | 29–31 Dec booked (Airbnb 29 Dec–3 Jan, made 1 Dec): 3/7 (was 2/7). 25 Dec lapsed unsold |
| SEG | next_7 71% → 57% | **window roll** | 25–28 Dec booked (two Airbnb stays); 29, 30, 31 Dec open: 4/7 (was 5/7) |
| P04 | next_30 37% → **40%** | **calendar change (the 15–17 Jan sale is now registered) + window roll** | PriceLabs now shows 15–17 Jan Booked (refresh 26 Dec 06:45:19Z). Window 26 Dec–24 Jan: 12/30. 11 − 2 (24, 25 Dec booked left) + 3 (sale) = 12 |
| P04 | next_60 18% → 20% | same | 12/60 |
| EW13 | next_30 80% → 83% | window roll | 25 Dec open left, 24 Jan booked (35-night stay) entered: 25/30 |
| P13 | next_30 33% → 30%, next_60 17% → 15% | window roll | 24 Dec booked left: 9/30, 9/60 |
| P05 | next_30 63% → 60%, next_60 47% → 45% | window roll | 24 Dec booked left: 18/30, 27/60 |
| P20 | next_30 60% → 57%, next_60 42% → 40% | window roll | 24 Dec booked left: 17/30 (incl. 26 Dec blocked), 24/60 |
| P06 | next_60 50% → 52% | window roll | 8 booked + 23 blocked (31 Jan–22 Feb) = 31/60; sale not counted (with it 39/60 = 65%) |
| SEG | next_60 43% → 42% | window roll | 25/60 |
| EW19 | next_60 97% → 93% | window roll | refreshed 26 Dec: window 26 Dec–23 Feb, 56/60 (23 Feb open entered) |

**No PriceLabs move is a new sale except P04 (yesterday's sale, registered late). The P06 sale is not yet in any PriceLabs occupancy figure.**

### Forward occupancy (Smoobu 26 Dec 06:57Z; handback-aware per policy; blocked nights excluded)
Next 30 = 26 Dec–24 Jan; next 60 = 26 Dec–23 Feb. Room revenue from reservations.csv.

| View | Next 30 | 25 Dec | Next 60 | 25 Dec |
|---|---|---|---|---|
| **Handback-aware** | **76/209 = 36.4%, £18,764.09; ADR £246.90, RevPAR £89.78** | 72/209 = 34.4%, £18,867.22 | **98/395 = 24.8%, £23,381.44; ADR £238.59, RevPAR £59.19** | 94/396 = 23.7%, £23,484.57 |
| Continuing (P12 after 13 Dec counted) | 85/239 = 35.6%, £20,617.16; ADR £242.55, RevPAR £86.26 | 81/239 = 33.9%, £20,720.29 | 107/455 = 23.5%, £25,234.51; ADR £235.84, RevPAR £55.46 | 103/456 = 22.6%, £25,337.64 |

**Reconciliation (exact):**
- 25 Dec left the window: 4 booked (£1,134.00: P04, P05, P13, P20) + 3 open (P06, P11, P14; all lapsed unsold).
- 24 Jan entered: 0 booked + 7 open. 23 Feb entered (next 60): 6 open (P06 blocked).
- P06 sale +8 n / +£1,030.88 (inside both windows).
- Next 30: 72 − 4 + 8 = **76**; 209 − 7 + 7 = **209**; £18,867.22 − £1,134.00 + £1,030.88 = £18,764.10 (1p rounding).
- Next 60: 94 − 4 + 8 = **98**; 396 − 7 + 6 = **395**; £23,484.57 − £1,134.00 + £1,030.88 = £23,381.45 (1p rounding).
- Continuing adds P12: 9 n / 30 (60) inventory / £1,853.07; P12 25 Dec lapsed open.

| Ref | Next 30 booked / occ / revenue / ADR / RevPAR | Next 60 booked / occ / revenue | Δ next 30 vs 25 Dec |
|---|---|---|---|
| P04 | 12/30 = 40.0% / £1,478.61 / £123.22 / £49.29 | 12/60 = 20.0% / £1,478.61 | −1 / −£115.00 (roll) |
| P05 | 17/30 = **56.7%** / £7,046.99 / £414.53 / £234.90 | 26/60 = 43.3% / £9,854.51 | −1 / −£646.85 (roll) |
| **P06** | **16/30 = 53.3%** / £3,115.88 / £194.74 / £103.86 | 16/36 = 44.4% (blocked from 31 Jan) / £3,115.88 | **+8 / +£1,030.88 (sale)** |
| P11 | 8/30 = 26.7% / £2,244.84 / £280.61 / £74.83 | 14/60 = 23.3% / £3,079.31 | 0 (25 Dec lapsed open) |
| P12 | no inventory (continuing 9/30 = 30.0% / £1,853.07 / £205.90 / £61.77) | 0 (continuing 9/60 = 15.0%) | 0 |
| P13 | 8/30 = 26.7% / £1,934.15 / £241.77 / £64.47 | 8/60 = 13.3% / £1,934.15 | −1 / −£168.15 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| P20 | 15/29 = 51.7% (26 Dec blocked) / £2,943.62 / £196.24 / £101.50 | 22/59 = 37.3% / £3,918.98 | −1 / −£204.00 (roll) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total** | **76/209 = 36.4% / £18,764.09** | **98/395 = 24.8% / £23,381.44** | +4 n / −£103.12 |

- kpi_pack `forward_occ_30` (pack window and denominator): P04 0.379, P05 0.552, P06 0.552, P11 0.241, P13 0.241, P20 0.517.
- PriceLabs `occupancy_next_30` (pl_kpis 26 Dec): P04 40%, P05 60%, **P06 27% (sale not counted)**, P11 27%, P12 30%, P13 30%, P20 57%.
- PriceLabs `market_occupancy_next_30` (pl_kpis 26 Dec): P01 27%, P02 34%, P03 44%, P04 20%, P05 39%, P06 38%, P07 26%, P08 40%, P09 28%, P10 27%, P11 34%, P12 33%, P13 32%, P14 28%, P20 27%, SEG 35%, EW13 38%, EW19 38%.

### Pickup, net of cancellations
- **Since 25 Dec 06:57Z: +1 booking / +8 n / +£1,030.88 room** (P06 Booking.com). Commission £208.78; cleaning £129.00; no cancellation; unmapped 0. Net next 30: +8 n / +£1,030.88.
- **7 days, made 20–26 Dec, mapped: 5 bookings / 29 n / £6,314.82** (25 Dec: 4 / 21 / £5,283.94; nothing dropped off, no booking was made 19 Dec). Matches kpi_pack `pickup_7d`: P04 2 / 6 n / £630.35 (21–24 Dec made 20 Dec; 15–18 Jan made 24 Dec); P05 1 / 9 / £3,819.12 (29 Apr–8 May, made 24 Dec); **P06 1 / 8 / £1,030.88** (13–21 Jan, made 25 Dec); P11 1 / 6 / £834.47 (1–7 Feb, made 21 Dec). No cancellation in the window; unmapped 0.

### Pace vs STLY
Source: kpi_pack. 30-day window 26 Dec–24 Jan; 90-day window from 26 Dec. STLY = same dates last year as booked by 26 Dec 2025.
- **No STLY, pace UNKNOWN:** P01, P04, P05, P06, P14, P20 and the three unmapped units. On the books (kpi_pack): P05 30 d 17 n / £7,046.99, 90 d 33 n / £13,166.02; **P06 30 d = 90 d 16 n / £3,115.88** (was 8 / £2,085.00); P20 15 / £2,943.62 and 22 / £3,918.98.
- **P11:** `pace_30` 8 n / £2,244.84 vs 27 n / £4,037.72 = **−19 n / −£1,792.88 / −44.4%** (25 Dec −44.7%; our books unchanged; STLY 25 Dec 2025 left £132.31, 24 Jan 2026 entered £113.72). `pace_90` 14 / £3,079.31 vs 35 / £5,338.12 = **−21 n / −£2,258.81 / −42.3%** (was −22 n / −43.7%; STLY 25 Dec 2025 left).
- **P12 (continuing):** `pace_30` 9 / £1,853.07 vs 19 / £3,562.76 = **−10 n / −£1,709.69 / −48.0%** (was −45.9%; STLY 24 Jan 2026 entered £137.97). `pace_90` 9 vs 37 / £6,064.82 = −28 n / −£4,211.75 / −69.4% (unchanged).
- **P13:** `pace_30` = `pace_90` = 8 n / £1,934.15 vs 14 n / £2,195.49 = **−6 n / −£261.34 / −11.9%** (was −11.6%; our 25 Dec booked night £168.15 and STLY 25 Dec 2025 £181.93 both left). STLY incomplete (history from Dec 2025).
- P02: blocked on purpose, not assessed (kpi_pack STLY 30 d 6 n / £715.78; 90 d 43 n / £4,587.53).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): running effect, recomputed on 26 Dec files
Method unchanged: stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp` from the 26 Dec reservations.csv joined to the 26 Dec Smoobu pull; cumulative; handback-aware counts only nights up to each unit's policy handback date.
- **Raised group: continuing +105 n / +£25,476.45; handback-aware +95 n / +£23,434.35** (25 Dec +97 / +£24,445.57 and +87 / +£22,403.47).
- **What changed since 25 Dec: the P06 13–21 Jan Booking.com stay, +8 n / +£1,030.88 in both views** (£128.86 per night, on reopened nights).
- **Like-for-like, excluding P06 stays on reopened nights (now 42 n / £8,986.55, was 34 n / £7,955.67): handback-aware +53 n / +£14,447.80; continuing +63 n / +£16,489.90 — unchanged since 25 Dec.** All of today's raised-group gain is on reopened P06 nights.

| Unit | Net since 18 Oct (26 Dec) | Change vs 25 Dec |
|---|---|---|
| P01 | 0 / £0 | none (handed back after 20 Dec) |
| P05 | +36 / +£12,400.07 | none |
| **P06** | **+48 / +£10,332.32** (like-for-like +6 / +£1,345.77) | **+8 / +£1,030.88** (reopened nights) |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | +3 / −£693.08 | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Comparison groups (unchanged since 25 Dec):** P04 +63 / +£7,725.28; P13 +31 / +£4,992.51; unraised (P02, P08, P10, P14, P20) +70 / +£12,699.57 (P20 +61 / +£11,497.97, P08 +9 / +£1,201.60).
- **Same-length window before (context only).** Gross bookings by `booked_on`, current status, now 68 days each:

  | Group | 19 Oct–25 Dec: made | still confirmed | 12 Aug–18 Oct: made | still confirmed |
  |---|---|---|---|---|
  | Raised group | **46** / 213 n / £47,065.26 | **32** / 154 n / £34,507.69 | 93 / 525 n / £113,374.99 | 70 / 382 n / £86,000.50 |
  | P04 | 24 / 98 n / £12,934.57 | 16 / 63 n / £7,725.28 | none (not yet in Smoobu) | — |
  | P13 | 9 / 48 n / £7,953.31 | 5 / 31 n / £4,992.51 | 14 / 69 n / £10,492.45 | 13 / 60 n / £9,024.19 |
  | Unraised | 17 / 82 n / £14,971.33 | 13 / 70 n / £12,699.57 | 26 / 194 n / £24,941.62 | 23 / 170 n / £22,396.63 |

  - The "after" column gained the P06 booking; the "before" column is unchanged (no bookings were made on 12 Aug).
  - Not handback-aware; the windows sell different stay seasons, so this does not isolate the price rise.

### Per-property table
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (26 Nov–25 Dec).
- Fwd occ30: Smoobu 26 Dec 06:57Z, 26 Dec–24 Jan, non-blocked nights, handback-aware; PriceLabs market next 30 in brackets.
- Pace30: kpi_pack `pace_30`. Pickup: made 20–26 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 13.3% | £152.13 | £20.28 | no inventory (27%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (34%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (44%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £125.80† | £88.06† | **40.0% 12/30** (20%) | UNKNOWN: no STLY | +6 n / +£630.35 | **Soft** |
| P05 | St John's Wood | 70.0% | £527.22 | £369.05 | **56.7% 17/30** (39%) | UNKNOWN: no STLY | +9 n / +£3,819.12 | **Soft** (new: fwd < 60%) |
| P06 | Marylebone | 66.7% | £230.50 | £153.67 | **53.3% 16/30** (38%) | UNKNOWN: no STLY | +8 n / +£1,030.88 | **Soft** |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (26%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (40%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 3.3% | £102.71 | £3.42 | handed back (28%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (27%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £183.53 | £104.00 | **26.7% 8/30** (34%) | **−19 n / −£1,792.88 / −44.4%** (STLY incomplete) | +6 n / +£834.47 | **Soft** |
| P12 | Mile End | 46.7% | £209.44 | £97.74 | no inventory; continuing **30.0% 9/30** (33%) | continuing −10 n / −£1,709.69 / −48.0% | 0 | Not classified: handed back / **Soft** (continuing) |
| P13 | Shepherd's Bush (one flat) | 76.7% | £136.85 | £104.92 | **26.7% 8/30** (32%) | **−6 n / −£261.34 / −11.9%** (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (28%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 83.3% | £196.67 | £163.89 | **51.7% 15/29** (27%) | UNKNOWN: no STLY | 0 | **Soft** |
| SEG | Scott Ellis Gardens (unmapped) | 62.5% 5/8 non-blocked‡ | £296.35‡ | £185.22‡ | 80.0% 24/30 (35%) | UNKNOWN | 0 | Unclassifiable (60–85%, no STLY) |
| EW13 | Eagle Wharf 13 (unmapped) | 43.5% 10/23‡ | £147.31‡ | £64.05‡ | **86.7% 26/30** (38%) | UNKNOWN | 0 | **Compressed** (new: fwd ≥ 85%) |
| EW19 | Eagle Wharf 19 (unmapped) | 43.5% 10/23‡ | £155.65‡ | £67.67‡ | **96.7% 29/30** (38%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (26 Nov–25 Dec) computed here from the live Smoobu GET (basePrice), pre-launch blocks excluded from inventory (SEG 22, EW13 7, EW19 7 blocked nights). Not in kpi_pack.

**Classes (mapped, handback-aware):** Compressed 0; On track 0; **Soft 7: P04, P05, P06, P11, P13, P14, P20**; Unclassifiable 5: P15–P19; Not classified 8: P01, P02, P03, P07, P08, P09, P10, P12.

**Changes since 25 Dec:**
- **P05 Unclassifiable → Soft:** 60.0% → 56.7% by window roll only (25 Dec booked left, 24 Jan open entered). Nothing cancelled.
- **EW13 Unclassifiable → Compressed:** 83.3% → 86.7% by window roll only (24 Jan, inside the 35-night 4 Jan–8 Feb stay sold at 0.68 of the price, t-ew-longstay-1812). No new sale. EW19's 96.7% likewise rests on the 52-night stay. Both "Compressed" readings come from long stays already sold, not from short-stay demand.
- P06 26.7% → 53.3% (the sale), still under 60%.

**Booking profile** (kpi_pack, confirmed bookings, last 365 days; bookings / median lead / median LOS / channel revenue share):
- Changed: **P06 40 / 13 d (was 12) / 4 / Airbnb 72.0%, Booking.com 28.0%** (was 73.8 / 26.2); P12 70 (was 71; 2025 stay left the file) / 29 d / 4 / Booking.com 88.9%, Airbnb 11.1%.
- Unchanged: P04 12 / 13 d / 3 / Airbnb 84.1%, Booking.com 15.9%; P05 65 / 44 d / 4 / Airbnb 100%; P11 73 / 28 d / 4 / Booking.com 56.4%, Airbnb 41.6%, Agoda 1.9%; P02 64 / 38 d / 4 / Airbnb 54.1%, Booking.com 42.5%, Direct 3.4%; P13 86 / 22 d / 3 / Booking.com 50.7%, Airbnb 48.4%, Agoda 0.9%; P20 13 / 9 d / 7 / Airbnb 100%; P01 20 / 15 d / 5 / Airbnb 79.9%, Website 13.3%, Booking.com 6.8%; P08 22 / 15 d / 6 / Airbnb 77.3%, Booking.com 22.7%; P09 25 / 18 d / 5 / Airbnb 57.3%, Booking.com 41.2%, Direct 1.5%; P10 22 / 12 d / 5 / Airbnb 69.3%, Booking.com 27.6%, Website 3.1%; P07 5 / 3 d / 4 / Airbnb 100%; P14 1 / 57 d / 10 / Airbnb 100%.

### Orphan gaps and unsellable arrivals (Smoobu `/api/rates` 26 Dec 06:57Z; P13 read as one calendar)
- **Next 30 (26 Dec–24 Jan) and next 60: 0 orphan runs between two future bookings** on any mapped or unmapped unit, in either P12 view. The new P06 booking leaves runs of 9 and 10 nights, both above min stay.
  - P06 26 Dec (tonight) is a single open night (min 2) only because 25 Dec lapsed unsold; listed below as an unsellable arrival.
- **Last nights unsellable as an arrival, next 30** (night, min, nights to the next check-in, list price):

  | Unit | Night | Min | Nights to next check-in | List price |
  |---|---|---|---|---|
  | **P06** | **26 Dec (tonight)** | 2 | 1 | £219 |
  | P12 (continuing) | 27 Dec | 2 | 1 | £262 |
  | EW13 | 28 Dec | 2 | 1 | £270 |
  | SEG | 2 Jan | 2 | 1 | £504 |
  | P20 | 7 Jan | 2 | 1 | £202 |
  | **P06 (new, from the 13 Jan arrival)** | **10 Jan** | 4 | 3 | £200 |
  | **P06 (new)** | **11 Jan** | 3 | 2 | £200 |
  | **P06 (new)** | **12 Jan** | 3 | 1 | £200 |
  | P05 | 11 Jan | 2 | 1 | £393 |
  | P04 | 13 Jan | 3 | 2 | £122 |
  | P04 | 14 Jan | 3 | 1 | £124 |

  Gone since 25 Dec: P11 25 Dec (lapsed). Next 31–60 days (unchanged apart from price): P05 27 Jan (min 3, 2, £351) and 28 Jan (min 3, 1, £363); P06 29 Jan (min 4, 2, £246) and 30 Jan (min 4, 1, £247); P11 30 Jan (min 3, 2, £214) and 31 Jan (min 3, 1, £174); P20 30 Jan (min 2, 1, £236); P05 5 Feb (min 2, 1, £417).
- **Single bookable nights (min 1):** P05 29 Dec (£1,979, the blocker, a-reyhan-0912); EW19 30 Dec (£340); EW13 3 Jan (£199).
- **Short runs:** P12 continuing 26–27 Dec (min 2/2, £521); EW13 26–28 Dec (min 2/2/2, £714).

### Gaps to fill: open nights, next 30 (26 Dec–24 Jan; Smoobu list prices, not lost revenue)
**133 nights handback-aware; 154 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | £565 every night, £16,950 (special setup: numbers only) |
| P11 | 22 | 3–24 Jan (£3,406) |
| P13 | 22 | 3–24 Jan (£3,608 on 3064856 / £3,789 on 3090701) |
| P04 | 18 | 4–14 Jan (11 n, £1,395, min 3); 18–24 Jan (7 n, £876, min 3) |
| P06 | 14 | 26 Dec (£219, unsellable); 4–12 Jan (9 n, £1,850); 21–24 Jan (4 n, £830, start of the 21–30 Jan run) |
| P20 | 14 | 3–7 Jan (5 n, £1,063, min 2); 16–24 Jan (9 n, £1,899, min 3) |
| P05 | 13 | 29 Dec (£1,979, min 1); 4–11 Jan (8 n, £2,963); 21–24 Jan (4 n, £1,613, start of the 21–28 Jan run) |
| P12, continuing only | 21 | 26–27 Dec (2 n, £521); 6–24 Jan (19 n, £3,618) |

- **Check:** 30 + 22 + 22 + 18 + 14 + 14 + 13 = **133 = 209 − 76**; 133 + 21 = **154 = 239 − 85**.
- **Unmapped:** Scott Ellis 29 Dec–2 Jan (5 n, **£2,755**: 589 / 545 / 593 / 524 / 504, min 4/3/3/2/2); EW13 26–28 Dec (3 n, £714) and 3 Jan (£199); EW19 30 Dec (£340).
- **Tonight (26 Dec) open:** P06 £219 (unsellable), P14 £565, EW13 £221 (min 2), P12 (continuing) £259.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET). No record was created or cancelled since 25 Dec.

| Unit | Next 30 (26 Dec–24 Jan) | 25 Dec | Next 60 (26 Dec–23 Feb) | Window roll |
|---|---|---|---|---|
| Scott Ellis | **24/30 = 80.0%, £5,009.48** (ADR £208.73, RevPAR £166.98) | 25/30, £5,305.83 | 24/60 = 40.0%, £5,009.48 | 25 Dec booked left (−£296.35); 24 Jan open entered |
| EW13 | **26/30 = 86.7%, £3,434.98** (ADR £132.11, RevPAR £114.50) | 25/30, £3,313.51 | 40/60 = 66.7%, £5,135.52 | 25 Dec open left (unsold); 24 Jan booked entered (+£121.47) |
| EW19 | **29/30 = 96.7%, £3,890.00** (ADR £134.14, RevPAR £129.67) | 29/30, £3,927.70 | 56/60 = 93.3%, £7,371.34 | 25 Dec booked left (−£166.63); 24 Jan booked entered (+£128.94) |

### Status of yesterday's top 5 (occupancy data only; Smoobu GET)
1. 1455 (Airbnb, unsynced): NOT CHECKED here (channel agent). PriceLabs now holds the P04 15–17 Jan booking (refresh 26 Dec 06:45:19Z).
2. **P12** (a-p12-handback-0412, day 23): still on sale; 25 Dec lapsed unsold; 26–27 Dec and 6–24 Jan open. **P06** (a-p06-reopen-0912): the 4–30 Jan opening **still stands**; one sale (13–21 Jan, £128.86 / n room); 19 nights open at £4,015, 5 at £200; neither confirmed nor reverted as far as the data show. P13 Monthly: NOT CHECKED here.
3. **SEG NYE** (t-scott-ellis-2011): **not done.** 29 Dec–2 Jan £2,738 → **£2,755** (589 / 545 / 593 / 524 / 504) vs the target 599 / 527 / 604 / 555 / 513 ≈ £2,798. Booking Recency: NOT CHECKED here.
4. **EW13 26 Dec min 2: applied** (Smoobu min 3 → 2 on 26 Dec; 25 Dec also 2 after the fact). **EW13 28 Dec min 1: not applied** (min 2; still unsellable). **P11 30 Jan min 2 / 31 Jan min 1: not applied** (min 3 / 3). P11 3–7 Jan: Smoobu £747 → **£731** (not the £772 asked; percentage layer NOT CHECKED here). **P20 26 Dec: still blocked** in Smoobu (£567, min 1). Reyhan's 24 Dec saves: for the PriceLabs auditor.
5. Discount reverts: NOT CHECKED here (comp and PriceLabs agents).

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, Scott Ellis, EW13 or EW19, so their pace is UNKNOWN; incomplete for P11, P12 and P13 (Smoobu history from Dec 2025).
- P06 13–21 Jan: which Booking.com promotions make up 0.642 of the stored price is NOT CHECKED (no reservation breakdown; Booking.com WAF); the list price (≈ £1,847 at +15%) is an estimate.
- PriceLabs calendar for P06 13–20 Jan does not show the booking (refresh 25 Dec 12:27:25Z), so PriceLabs P06 `occupancy_next_30` (27%) and `next_60` (52%) exclude it.
- Authors of the 25 Dec min-stay changes (EW13 26 Dec, P12 / P11 25 Dec) and price moves (P06 26 Dec −£85, P05 29 Dec −£175, P20 16–23 Jan) are NOT CHECKED here (PriceLabs auditor).
- What changed on the P06 27 Dec–4 Jan record touched 24 Dec 17:50:20 (it carries "Cancellation Host Fee" / "Cancellation Payout" price elements while typed as a booking) is NOT CHECKED. Who shortened the P06 block (23 Dec) is NOT CHECKED. Channel bookability of P06 4–30 Jan is NOT CHECKED.
- kpi_pack: P04 `last365` null; P03 not in Smoobu; P15–P19 not mapped; market, comps and channel_checks `empty` (ARI / RGI / price percentiles UNKNOWN); `pickup_7d` counts confirmed bookings only; `forward_occ_30` uses its own window and denominator. Unmapped units are not in the pack; their figures are computed here from Smoobu.
- Stored state of past nights (25 Dec) is a Smoobu rates GET after the fact.
- Smoobu pagination fault (day 30): the full pull missed 4 ids, the month pulls recovered them (all outside every window).
- Revenue scope: room only; Booking.com room revenue includes VAT. Open and lapsed values are list prices, not lost revenue.
