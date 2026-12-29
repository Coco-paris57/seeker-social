## Occupancy & performance

**Portfolio, last 30 nights (28 Nov–27 Dec 2026), 14 units with Smoobu history:** 141 n, £32,824.90, occupancy 33.6%, ADR £232.80, RevPAR £78.15 (`reports/2026-12-28/kpi_pack.json` `portfolio_last30`; room revenue only, Booking.com incl. VAT). On 27 Dec: 142 n / £32,690.45 / 33.8% / £77.83.
- **Window roll only.** 27 Nov left: 7 n, £1,698.20 (P01 £152.13, P04 £150.99, P05 £621.47, P06 £201.96, P11 £179.58, P12 £217.80, P20 £174.27). 27 Dec entered: 6 n, £1,832.64 (P04 £134.59, P05 £646.85, P06 £260.62, P11 £280.61, P13 £252.29, P20 £257.68). 142 − 7 + 6 = **141**; £32,690.45 − £1,698.20 + £1,832.64 = £32,824.89 (pack £32,824.90, 1p).
- **Lapsed unsold on 27 Dec** (Smoobu stored state read after the fact on 28 Dec): P12 £334 (min 1; continuing view), P14 £536 (min 4), EW13 £180 (min 2).

**Last 365 nights (28 Dec 2025–27 Dec 2026):** 2,326 n, £441,002.22, occupancy 49.0%, ADR £189.60, RevPAR £92.94 (kpi_pack `portfolio_last365`; P04 null in the pack).
- 27 Dec 2025 left: 3 n / £756.64 (P11 £229.60, P12 £366.98, P13 £160.06). 27 Dec 2026 entered excl. P04: 5 n / £1,698.05. 2,324 − 3 + 5 = **2,326**; £440,060.80 − £756.64 + £1,698.05 = £441,002.21 (pack £441,002.22, 1p). No row dropped out of reservations.csv (722 → 724 rows, +2 new).
- Per unit (kpi_pack `last365`, nights / occupancy / ADR). Changed: P05 **251** / 68.8% / £393.45; P06 **164** / 44.9% / £233.91; P11 303 / 83.0% / **£176.63**; P12 **278** / 76.2% / £194.55; P13 313 / 85.8% / **£156.66**; P20 **55** / 15.1% / £185.98. Unchanged: P01 170 / 46.6% / £173.47; P02 270 / 74.0% / £130.90; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P14 10 / 2.7% / £409.84.
- UNKNOWN: P04 (`last365` null), P03 and P15–P19 (no Smoobu data).

**Sources.**
- Snapshots: `data/snapshots/2026-12-28/` (reservations.csv 724 rows, prices.csv, pl_kpis.csv, listings.csv, raw/), diffed against `data/snapshots/2026-12-27/`.
- Live Smoobu GETs (read-only), **28 Dec 06:56:28Z**: `/api/reservations` 2025-10-01..2027-05-30 (full pull 936 rows / 933 ids; month pulls 935 ids; union **936 ids, 27 Dec 932: 4 new, 0 gone**; pagination fault day 32: 3 ids recovered by month pulls, all outside every window); `/api/rates` 27 Dec 2026–30 Apr 2027 (18 apartments); per-unit reservations with price elements for Scott Ellis, EW13, EW19. Guest, reference and party-size fields dropped.
- PriceLabs, three calls in separate messages: `get_listing_prices` P05 3166592 16–25 Apr 2027; `get_listing_prices` P20 3547481 20–28 Feb 2027; `get_pms_reservations` (Smoobu, booked 27–28 Dec).
- PriceLabs raw: `data/snapshots/2026-12-27/raw/` and `2026-12-28/raw/` (`prices_3547481.json` etc.).
- Scratch: `/tmp/claude-0/s/091863761857/scratchpad/occupancy28/`.

### What changed since 27 Dec 06:56Z (whole Smoobu account)
**Gross pickup: 2 bookings / 12 n / £3,905.99 room, both mapped. No cancellation anywhere (mapped or unmapped). Two new Smoobu blocks (P05 29 Dec, EW13 3 Jan).**

**1. P20 Waterford Court, Booking.com, 22–28 Feb 2027 (Smoobu `created-at` 27 Dec 17:02; live GET confirms, type `modification of booking`, not blocked)**

| | |
|---|---|
| Lead / length of stay | 57 d / 6 n (22–27 Feb) |
| **Room (`total_gbp` = basePrice, incl. VAT)** | **£1,047.20 = £174.53 per night** (ex VAT £872.67 = £145.44 / n = PriceLabs `rental_revenue` / ADR); cleaning £150 on top; Smoobu `price` £1,197.20; VAT element £174.53 (= room / 6); commission £179.58 = 15.0% of £1,197.20 |
| Smoobu stored before the sale (27 Dec 06:56:53Z pull) | 22–25 Feb: 210 / 212 / 215 / 241 = **£878**. 26–27 Feb: NOT CHECKED (outside that pull). ctx28 lists no P20 push between that pull and 17:02Z (next push 20:01:46Z), so these are taken as the rates on sale (inferred from timing) |
| PriceLabs / Smoobu now (refresh 27 Dec 20:01:45Z, after the sale) | 227 / 229 / 231 / 237 / 257 / 261 = **£1,442**; uncustomized 244 / 246 / 248 / 254 / 263 / 267 = £1,522 |
| **Paid vs Smoobu** | 22–25 Feb: £698.13 = **0.795 of £878 (−£179.87)**. All 6 n vs today's £1,442: 0.726 (−£394.80); vs uncustomized 0.688 |
| vs Booking.com Standard at policy +15% (estimate; Standard not seen) | 22–25 Feb ceil(×1.15) = 242 / 244 / 248 / 278 = £1,012 → paid ≈ **0.690**; all 6 n on today's rates £1,662 → ≈ 0.630. Policy: stacked Booking.com promotions explain a paid rate below Standard; Booking.com discounts are kept. Which promotions stacked: NOT CHECKED (Booking.com not opened). A 6-night stay is under the 7-night Weekly plan minimum |
| Half term | 22–28 Feb is the week **after** the mid-February half-term week (15–19 Feb 2027 in most London boroughs; borough calendars NOT CHECKED). P20's half-term nights are still open: 7–21 Feb, 15 n, £3,599 |
| PriceLabs | Feed: yes (booked 27 Dec 17:02Z, rental £872.67, commission £179.58). Calendar: yes, 22–27 Feb Booked at the 20:01:45Z refresh |

- It turns **P20 20 Feb (min 3, 2 nights to the check-in, £252) and 21 Feb (min 3, 1, £239)** into unsellable arrivals (new, below).

**2. P05 St John's Wood, Airbnb, 18–24 Apr 2027 (Smoobu `created-at` 28 Dec 03:08; live GET confirms)**

| | |
|---|---|
| Lead / length of stay | 111 d / 6 n (18–23 Apr) |
| **Room (`total_gbp` = basePrice)** | **£2,858.79 = £476.47 per night**; cleaning £195 and an extra-guest fee of £120 on top (a-extra-guest); Smoobu `price` £3,173.79; host fee £491.94 = 15.5% of £3,173.79 |
| PriceLabs `price` = Smoobu stored (refresh 27 Dec 20:00:09Z, push 20:00:11Z, before the sale; no P05 push since) | 526 / 527 / 532 / 547 / 656 / 949 = **£3,737**; uncustomized 550 / 528 / 538 / 571 / 788 / 1,418 = £4,393 |
| **Paid vs pushed price** | **0.7650 of £3,737 (−£878.21)** (£3,737 × 0.765 = £2,858.81); 0.651 of uncustomized |
| Policy reading | 6 nights: weekly 15% starts at 7 nights, so **no policy discount applies**. 0.765 = 0.90 × 0.85 exactly: the P05 long-stay 10% from 5 nights (t-p05-los, not in policy) times a 15% layer of the same size as the one in a-airbnb-rules (P20 17–22 Jan paid 0.850). Not the visible 12% early booking (a-p05-earlybird): 0.90 × 0.88 = 0.792. Which layers applied: NOT CHECKED (no Airbnb breakdown) |
| PriceLabs | Feed: yes (booked 28 Dec 03:08Z, rental £2,858.79). Calendar: **not yet** (last refresh 27 Dec 20:00:09Z, before the sale; the `get_listing_prices` call still shows 18–23 Apr open) |

**3. Two new Smoobu "Blocked channel" records (author NOT CHECKED):**
- **P05 29 Dec 2026**, 1 night, created 27 Dec 12:33. This was the open +300% min-1 gap-blocker (£1,788 yesterday; Smoobu now stores £2,215 on the blocked night). The night is no longer inventory, so a-reyhan-0912's "confirm intent" question is moot in practice. It is the cause of P05 next_7 86% → 100%.
- **EW13 3 Jan 2027**, 1 night, created 27 Dec 10:15. This was the single bookable night between the 29 Dec–3 Jan and 4 Jan–8 Feb stays (min 1, £200 yesterday). a-eaglewharf-0212's 3 Jan +26% is now moot.

**Other record changes:**
- P20 17–22 Jan Airbnb: `modifiedAt` 26 Dec 12:03:41 → 28 Dec 01:49:14. No field I hold changed (dates, type, price £1,018.70 and commission £157.90 unchanged). Content NOT CHECKED.
- Scott Ellis, EW13, EW19: **no new, changed or cancelled stay** (per-unit GET with price elements). SEG still has the 3–24 Jan Booking.com stay as `cancellation`. **Nothing sold into SEG 2–26 Jan.**

**Availability changes (Smoobu rates, 27 → 28 Dec):** P20 22–25 Feb closed (the sale; 26–27 Feb were not in yesterday's pull); P05 29 Dec closed (block); EW13 3 Jan closed (block). No other unit changed.

**Min-stay changes on open nights (author NOT CHECKED; PriceLabs auditor):**
- **P20 16 Jan 3 → 1, and £213 → £303.** Reyhan's 16 Jan min 1 (a-reyhan-2712 / a-p20-dec-0212) is now in Smoobu; the price rose 42% on the same night.
- **SEG 2 Jan 2 → 3** (£391 → £404). t-seg-cancel-2712 asked for min 1; it moved the other way. Every SEG open night 2–26 Jan is now min 3 (12 nights went 4 → 3).
- 4 → 3 on: P06 8–10, 22–24, 29–30 Jan; P05 2 Feb and 11–25 Feb; P20 18–21 Feb; EW13 12–13 and 19–20 Feb; P12 25 Feb (window edge).

**Smoobu list prices on open nights present in both pulls** (28 Dec–25 Feb; not a recommendation): P20 +£441 (mostly 16 Jan +£90 and the 18–21 Feb re-mins); EW13 −£312; P05 −£214 (4–9 Jan £1,995 → £1,914; 12–31 Jan open nights £2,977 → £2,917); P13 3064856 −£193 / 3090701 −£163; EW19 −£93; SEG −£75 (2–25 Jan £6,265 → £6,205); P06 −£73; P04 −£55; P11 −£17 (3–14 Jan £1,765 → £1,782); P12 −£17; P14 £0 (£536 every open night).

### Sold on 27 or 28 Dec? EW13, SEG, P12, P11, P06, P14 (Smoobu GET only, 28 Dec 06:56:28Z)
**None of these six took a booking on 27 or 28 Dec.** The only bookings made on those days are P20 22–28 Feb (27 Dec 17:02) and P05 18–24 Apr (28 Dec 03:08).

| Unit | 27 Dec | 28 Dec (tonight) |
|---|---|---|
| EW13 | **unsold** (lapsed; stored after the fact £180, min 2) | **open, unsold: £229, min 2** (was £270). 1 night to the 29 Dec check-in, so unsellable as an arrival. a-reyhan-2112 / a-eaglewharf-0212 min 1 **not applied** |
| SEG | booked (Airbnb 26–29 Dec, made 29 Nov) | booked (same stay). Tomorrow's 29 Dec–2 Jan Booking.com arrival still confirmed |
| P12 (continuing) | **unsold** (lapsed; £334, min 1) | booked (Booking.com 28 Dec–6 Jan, made 3 Dec; not a new sale) |
| P11 | booked (Booking.com 26 Dec–3 Jan, made 21 Sep) | booked (same) |
| P06 | booked (Airbnb 27 Dec–4 Jan, made 8 Dec) | booked (same) |
| P14 | **unsold** (£536, min 4) | **open, unsold**: £536, min 3 (special setup: numbers only) |

### PriceLabs next_7 / next_30 moves (pl_kpis 27 → 28 Dec), explained from Smoobu
Each window starts on the listing's last PriceLabs refresh date (27 Dec for every unit below except P04: 28 Dec). PriceLabs counts blocked nights as occupied. Every value below fits.

| Unit | Move | Cause | Evidence |
|---|---|---|---|
| P05 | next_7 86% → **100%** | **calendar change (block), not a sale** | Refresh 27 Dec 20:00:09Z, window 27 Dec–2 Jan: 27–28 booked, **29 Dec blocked (created 12:33)**, 30 Dec–2 Jan booked = 7/7. next_30 57% stays: 16 booked + 1 blocked = 17/30. The 18–24 Apr sale came after the refresh and is outside every window |
| P06 | next_7 86% → **100%** | **window roll** | Refresh 20:00:55Z: 27 Dec–2 Jan inside the 27 Dec–4 Jan stay = 7/7 (26 Dec, open, left). next_60 67% → 68%: 16 booked + 25 blocked (31 Jan–24 Feb) = 41/60 |
| P12 | next_7 71% → **86%** | **window roll, no sale** | Refresh 27 Dec 08:10:35Z: 27 Dec open, 28 Dec–2 Jan booked = 6/7 (26 Dec, open, left) |
| EW13 | next_7 57% → **71%** | **window roll, no sale** | Refresh 27 Dec 20:03:24Z: 27–28 open, 29 Dec–2 Jan booked = 5/7 |
| EW13 | next_30 87% → **93%** | **roll (+1) and the 3 Jan block (+1)** | 27 Dec–25 Jan: 27 booked + 1 blocked = 28/30. Roll only: 27/30 = 90% |
| SEG | next_7 100% → **86%** | **window roll, no cancellation** | Refresh 27 Dec 20:02:34Z: 27–28 booked (26–29 stay), 29 Dec–1 Jan booked, **2 Jan open** = 6/7. next_30 20% / next_60 10% unchanged (6/30, 6/60) |
| P20 | next_30 53% → **67%**, next_60 38% → 50% | **calendar change: PriceLabs registered the 17–22 Jan sale (made 26 Dec) and the 22–28 Feb sale (made 27 Dec)** at the 27 Dec 20:01:45Z refresh | 27 Dec–25 Jan: 27 Dec–2 Jan (7) + 8–15 Jan (8) + 17–21 Jan (5) = 20/30. 27 Dec–24 Feb: 30/60 |
| P11 | next_30 27% → **23%** | **window roll** | Refresh 27 Dec 07:30:04Z: 27 Dec–2 Jan booked = 7/30 (26 Dec booked left). next_60 23% → 22% (13/60) |
| P13 | next_30 27% → **23%** | **window roll** | Refresh 27 Dec 08:10Z: 7/30 (26 Dec booked left). next_60 13% → 12% (7/60) |
| P04 | next_30 37% → **33%** | **window roll** | Refresh 28 Dec 06:32:58Z, window 28 Dec–26 Jan: 10/30 (27 Dec booked left). next_60 18% → 17% |
| EW19 | next_60 92% → 90% | window roll | Refresh 28 Dec 06:31:52Z: 54/60 (27 Dec booked left, 25 Feb open entered) |

**For the PriceLabs auditor:**
- P20 17–22 Jan: calendar **yes** (20:01:45Z). P20 22–28 Feb: feed and calendar **yes**.
- P05 18–24 Apr: feed **yes**, calendar **not yet** (refresh 20:00:09Z came 7 h before the sale).
- SEG next_30 20%: matches Smoobu (6/30 on the 27 Dec window).

### Forward occupancy (Smoobu 28 Dec 06:56Z; handback-aware per policy; blocked nights excluded)
Next 30 = 28 Dec–26 Jan; next 60 = 28 Dec–25 Feb. Room revenue from reservations.csv.

| View | Next 30 | 27 Dec | Next 60 | 27 Dec |
|---|---|---|---|---|
| **Handback-aware** | **71/209 = 34.0%, £16,589.55; ADR £233.66, RevPAR £79.38** | 77/210 = 36.7%, £18,422.19 | **97/393 = 24.7%, £21,905.03; ADR £225.83, RevPAR £55.74** | 99/395 = 25.1%, £23,039.54 |
| Continuing (P12 after 13 Dec counted) | 80/239 = 33.5%, £18,442.62; ADR £230.53, RevPAR £77.17 | 86/240 = 35.8%, £20,275.26 | 106/453 = 23.4%, £23,758.10; ADR £224.13, RevPAR £52.45 | 108/455 = 23.7%, £24,892.61 |

**Reconciliation (exact to 1p):**
- 27 Dec left: 6 booked (£1,832.64) + 1 open (P14, lapsed); continuing also P12 (open, lapsed).
- 26 Jan entered (next 30): 0 booked + 7 open (P04, P05, P06, P11, P13, P14, P20; continuing + P12). 25 Feb entered (next 60): P20 booked (from the sale) + 5 open (P04, P05, P11, P13, P14; continuing + P12); P06 blocked.
- P05 29 Dec blocked: −1 inventory in both windows.
- P20 sale inside next 60: 22–25 Feb, +4 n / +£698.13.
- Next 30: 77 − 6 = **71**; 210 − 7 + 7 − 1 = **209**; £18,422.19 − £1,832.64 = **£16,589.55**.
- Next 60: 99 − 6 + 4 = **97**; 395 − 7 + 6 − 1 = **393**; £23,039.54 − £1,832.64 + £698.13 = **£21,905.03**.

| Ref | Next 30 booked / occ / revenue / ADR / RevPAR | Next 60 booked / occ / revenue | Δ next 30 vs 27 Dec |
|---|---|---|---|
| P04 | 10/30 = 33.3% / £1,229.02 / £122.90 / £40.97 | 10/60 = 16.7% / £1,229.02 | −1 / −£134.59 (roll) |
| P05 | 15/29 = 51.7% / £5,753.29 / £383.55 / £198.39 | 24/59 = 40.7% / £8,560.81 | −1 / −£646.85 (roll); inventory 30 → 29 (29 Dec block) |
| P06 | 15/30 = 50.0% / £2,855.26 / £190.35 / £95.18 | 15/34 = 44.1% (blocked from 31 Jan) / £2,855.26 | −1 / −£260.62 (roll) |
| P11 | 6/30 = **20.0%** / £1,683.63 / £280.61 / £56.12 | 12/60 = 20.0% / £2,518.10 | −1 / −£280.61 (roll) |
| P12 | no inventory (continuing 9/30 = 30.0% / £1,853.07 / £205.90 / £61.77) | 0 (continuing 9/60 = 15.0%) | 0 |
| P13 | 6/30 = **20.0%** / £1,513.71 / £252.28 / £50.46 | 6/60 = 10.0% / £1,513.71 | −1 / −£252.29 (roll) |
| P14 | 0/30 / £0 | 0/60 | 0 |
| P20 | **19/30 = 63.3%** / £3,554.64 / £187.09 / £118.49 | **30/60 = 50.0%** / £5,228.13 | −1 / −£257.68 (roll); next 60 +3 n (sale +4, roll −1) |
| P01, P02, P07, P08, P09, P10 | no inventory (handed back or blocked on purpose) | — | — |
| **Total** | **71/209 = 34.0% / £16,589.55** | **97/393 = 24.7% / £21,905.03** | −6 n / −£1,832.64 |

- kpi_pack `forward_occ_30` (own window and denominator): P04 0.310, P05 0.483, P06 0.483, P11 0.172, P13 0.172, P20 0.621.
- PriceLabs `occupancy_next_30` (pl_kpis 28 Dec): P04 33%, P05 57%, P06 53%, P11 23%, P12 30%, P13 23%, P20 67%, SEG 20%, EW13 93%, EW19 97%.
- PriceLabs `market_occupancy_next_30` (pl_kpis 28 Dec): P01 27%, P02 33%, P03 42%, P04 18%, P05 36%, P06 37%, P07 24%, P08 39%, P09 26%, P10 25%, P11 34%, P12 33%, P13 30%, P14 27%, P20 27%, SEG 32%, EW13 36%, EW19 36%.

### Pickup, net of cancellations
- **Since 27 Dec 06:56Z, mapped: +2 bookings / +12 n / +£3,905.99 room** (P20 Booking.com +6 / +£1,047.20; P05 Airbnb +6 / +£2,858.79). No cancellation. Unmapped: none (SEG, EW13, EW19 unchanged).
- **7 days, made 22–28 Dec, mapped: 6 bookings / 37 n / £9,911.56** (kpi_pack `pickup_7d`; 27 Dec: 5 / 31 / £6,840.04).
  - Dropped off: P11 1–7 Feb (made 21 Dec, 6 n, £834.47). Entered: P20 22–28 Feb and P05 18–24 Apr. 5 − 1 + 2 = 6; 31 − 6 + 12 = 37; £6,840.04 − £834.47 + £3,905.99 = £9,911.56.
  - P04 1 / 3 / £286.87 (15–18 Jan, made 24 Dec).
  - **P05 2 / 15 / £6,677.91** (29 Apr–8 May made 24 Dec, 9 n, £3,819.12; 18–24 Apr made 28 Dec, 6 n, £2,858.79).
  - P06 1 / 8 / £1,030.88 (13–21 Jan, made 25 Dec).
  - **P20 2 / 11 / £1,915.90** (17–22 Jan made 26 Dec, 5 n, £868.70; 22–28 Feb made 27 Dec, 6 n, £1,047.20).
  - P11, P13, P12, P14: 0. No mapped cancellation in the window.
- **Unmapped 7 days:** SEG 1 / 4 / £1,605.74 gross (29 Dec–2 Jan, made 26 Dec); net −£2,222.94 after the 3–24 Jan cancellation (26 Dec). EW13, EW19: 0.

### Pace vs STLY
Source: kpi_pack (30-day window 28 Dec–26 Jan; 90-day from 28 Dec; STLY = same dates last year as booked by 28 Dec 2025).
- **No STLY, pace UNKNOWN:** P01, P04, P05, P06, P14, P20 and the three unmapped units. On the books (kpi_pack): P05 30 d 15 n / £5,753.29, 90 d 33 n / £12,818.46; P06 30 d = 90 d 15 n / £2,855.26; **P20 30 d 19 n / £3,554.64, 90 d 32 n / £5,577.20** (was 27 n / £4,787.68: the Feb sale).
- **P11:** `pace_30` 6 n / £1,683.63 vs 26 n / £3,692.24 = **−20 n / −£2,008.61 / −54.4%** (27 Dec −49.9%). Our 27 Dec (£280.61) and STLY 27 Dec 2025 (£229.60) both left; nothing entered. `pace_90` 12 / £2,518.10 vs 33 / £4,878.92 = **−21 n / −£2,360.82 / −48.4%** (was −45.2%).
- **P12 (continuing):** `pace_30` 9 / £1,853.07 vs 17 / £2,828.81 = **−8 n / −£975.74 / −34.5%** (was −42.0%; STLY 27 Dec 2025, £366.98, left). `pace_90` 9 vs 35 / £5,330.87 = −26 n / −£3,477.80 / −65.2%.
- **P13:** `pace_30` = `pace_90` = 6 n / £1,513.71 vs 12 n / £1,875.38 = **−6 n / −£361.67 / −19.3%** (was −13.2%; our 27 Dec £252.29 and STLY £160.06 left). STLY incomplete (history starts Dec 2025).
- P02: blocked on purpose, not assessed (STLY 30 d 6 n / £715.78; 90 d 45 n / £4,853.39).

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): running effect, recomputed on 28 Dec files
Method unchanged: stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33; room `total_gbp` from the 28 Dec reservations.csv joined to the 28 Dec Smoobu pull; cumulative; handback-aware counts only nights up to each unit's policy handback date.
- **Raised group: continuing +111 n / +£28,335.24; handback-aware +101 n / +£26,293.14** (27 Dec: +105 / +£25,476.45 and +95 / +£23,434.35). The change is the **P05 18–24 Apr Airbnb sale, +6 n / +£2,858.79** (P05 has no handback, so both views move).
- **Like-for-like, excluding P06 stays on reopened nights (42 n / £8,986.55): handback-aware +59 n / +£17,306.59; continuing +69 n / +£19,348.69** (was +53 / +£14,447.80 and +63 / +£16,489.90).

| Unit | Net since 18 Oct (28 Dec) | Change vs 27 Dec |
|---|---|---|
| P01 | 0 / £0 | none (handed back after 20 Dec) |
| **P05** | **+42 / +£15,258.86** | **+6 / +£2,858.79 (18–24 Apr)** |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | +3 / −£693.08 | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Comparison groups:** P04 +63 / +£7,725.28 (unchanged); P13 +31 / +£4,992.51 (unchanged).
- **Unraised (P02, P08, P10, P14, P20) +81 / +£14,615.47**, was +75 / +£13,568.27: the P20 22–28 Feb sale, +6 / +£1,047.20. P20 now +72 / +£13,413.87; P08 +9 / +£1,201.60.
- **What changed since yesterday:** the raised group (P05) and the unraised group (P20) each gained one 6-night booking; P04, P13 and P06's like-for-like are flat.
- **Same-length window before (context only).** Gross bookings by `booked_on`, current status, 71 days each, now including 28 Dec so the P05 sale counts:

  | Group | 19 Oct–28 Dec: made | still confirmed | 9 Aug–18 Oct: made | still confirmed |
  |---|---|---|---|---|
  | Raised group | **47 / 219 n / £49,924.05** | **33 / 160 n / £37,366.48** | 95 / 535 n / £115,993.08 | 72 / 392 n / £88,618.59 |
  | P04 | 24 / 98 n / £12,934.57 | 16 / 63 n / £7,725.28 | none (not yet in Smoobu) | — |
  | P13 | 9 / 48 n / £7,953.31 | 5 / 31 n / £4,992.51 | 14 / 69 n / £10,492.45 | 13 / 60 n / £9,024.19 |
  | Unraised | **19 / 93 n / £16,887.23** | **15 / 81 n / £14,615.47** | 26 / 194 n / £24,941.62 | 23 / 170 n / £22,396.63 |

  - The window is two days longer than yesterday's 69 days. The raised "before" column grew because 9–10 Aug entered (2 bookings / 10 n / £2,618.09, both still confirmed); the other groups' "before" columns are unchanged.
  - Not handback-aware; the two windows sell different stay seasons, so this does not isolate the price rise.

### Per-property table
- Occ30, ADR30, RevPAR30: kpi_pack `last30` (28 Nov–27 Dec).
- Fwd occ30: Smoobu 28 Dec 06:56Z, 28 Dec–26 Jan, non-blocked nights, handback-aware; PriceLabs market next 30 in brackets.
- Pace30: kpi_pack `pace_30`. Pickup: made 22–28 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 6.7% | £152.13 | £10.14 | no inventory (27%) | UNKNOWN: no STLY | 0 | Not classified: handed back after 20 Dec |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (33%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (42%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £123.30† | £86.31† | **33.3% 10/30** (18%) | UNKNOWN: no STLY | +3 n / +£286.87 | **Soft** |
| P05 | St John's Wood | 70.0% | £529.63 | £370.74 | **51.7% 15/29** (36%) | UNKNOWN: no STLY | +15 n / +£6,677.91 | **Soft** |
| P06 | Marylebone | 63.3% | £235.09 | £148.89 | **50.0% 15/30** (37%) | UNKNOWN: no STLY | +8 n / +£1,030.88 | **Soft** |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (24%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (39%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (26%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (25%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £197.73 | £112.05 | **20.0% 6/30** (34%) | **−20 n / −£2,008.61 / −54.4%** (STLY incomplete) | 0 | **Soft** |
| P12 | Mile End | 43.3% | £208.80 | £90.48 | no inventory; continuing **30.0% 9/30** (33%) | continuing −8 n / −£975.74 / −34.5% | 0 | Not classified: handed back / **Soft** (continuing) |
| P13 | Shepherd's Bush (one flat) | 80.0% | £143.37 | £114.69 | **20.0% 6/30** (30%) | **−6 n / −£361.67 / −19.3%** (STLY incomplete) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (27%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 80.0% | £201.07 | £160.86 | **63.3% 19/30** (27%) | UNKNOWN: no STLY | +11 n / +£1,915.90 | **Unclassifiable** (60–85%, no STLY) |
| SEG | Scott Ellis Gardens (unmapped) | 70.0% 7/10 non-blocked‡ | £324.14‡ | £226.90‡ | **16.7% 5/30** (32%) | UNKNOWN | −17 n / −£2,222.94 | **Soft** |
| EW13 | Eagle Wharf 13 (unmapped) | 43.5% 10/23‡ | £147.31‡ | £64.05‡ | **96.6% 28/29** (36%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |
| EW19 | Eagle Wharf 19 (unmapped) | 52.2% 12/23‡ | £157.48‡ | £82.16‡ | **96.7% 29/30** (36%) | UNKNOWN | 0 | **Compressed** (fwd ≥ 85%) |

- † P04 mixes price bases (import-batch stays carry the Smoobu `price`); `last365` is null.
- ‡ Unmapped last 30 (28 Nov–27 Dec) computed here from the live Smoobu GET (basePrice), pre-launch blocks excluded (SEG 20, EW13 7, EW19 7 blocked nights). Not in kpi_pack.

**Classes (mapped, handback-aware):** Compressed 0; On track 0; **Soft 6** (P04, P05, P06, P11, P13, P14); **Unclassifiable 6** (P20, P15–P19); Not classified 8 (P01, P02, P03, P07, P08, P09, P10, P12).
- **No class changed since 27 Dec.** P20 63.3% (was 66.7%, roll) is still in the 60–85% band without STLY. P11 (−54.4%) and P13 (−19.3%) slipped further behind STLY by roll alone. EW13 / EW19 stay Compressed on long stays already sold at 0.68 of price (t-ew-longstay-1812), not short-stay demand.

**Booking profile** (kpi_pack, confirmed bookings, last 365 days; bookings / median lead / median LOS / channel revenue share):
- Changed: **P05 66 (was 65) / 50 d (was 44) / 4 / Airbnb 100%**; **P20 15 (was 14) / 22 d / 6 (was 7) / Airbnb 93.4%, Booking.com 6.6% (first Booking.com stay)**.
- Unchanged: P11 72 / 28 d / 4 / Booking.com 56.2%, Airbnb 41.8%, Agoda 1.9%; P13 85 / 22 d / 3 / Booking.com 50.0%, Airbnb 49.1%, Agoda 0.9%; P04 12 / 13 d / 3 / Airbnb 84.1%, Booking.com 15.9%; P06 40 / 13 d / 4 / Airbnb 72.0%, Booking.com 28.0%; P12 70 / 29 d / 4 / Booking.com 88.9%, Airbnb 11.1%; P02 64 / 38 d / 4 / Airbnb 54.1%, Booking.com 42.5%, Direct 3.4%; P01 20 / 15 d / 5 / Airbnb 79.9%, Website 13.3%, Booking.com 6.8%; P08 22 / 15 d / 6 / Airbnb 77.3%, Booking.com 22.7%; P09 25 / 18 d / 5 / Airbnb 57.3%, Booking.com 41.2%, Direct 1.5%; P10 22 / 12 d / 5 / Airbnb 69.3%, Booking.com 27.6%, Website 3.1%; P07 5 / 3 d / 4 / Airbnb 100%; P14 1 / 57 d / 10 / Airbnb 100%.

### Orphan gaps and unsellable arrivals (Smoobu `/api/rates` 28 Dec 06:56Z; P13 read as one calendar)
**No orphan run between two bookings in the next 60 days on any mapped or unmapped unit.** The P20 16 Jan orphan is now sellable (min 1). The only open night that cannot be sold in any stay is EW13 28 Dec (tonight: min 2, 1 night before a check-in, earlier nights passed).

| Unit | Night | Position | Min stay | List price |
|---|---|---|---|---|
| **EW13** (unmapped) | **28 Dec (tonight)** | last open night before the 29 Dec check-in; the run opened after the 20 Dec check-out and its earlier nights lapsed | 2 | £229 |

- kpi_pack `gaps` is empty for every mapped unit (P20 16 Jan dropped out on min 1).

**Last nights unsellable as an arrival, next 30** (night, min, nights to the next check-in, list price):

| Unit | Night | Min | Nights to next check-in | List price |
|---|---|---|---|---|
| EW13 | 28 Dec | 2 | 1 | £229 (tonight, above) |
| P20 | 7 Jan | 2 | 1 | £204 |
| P05 | 11 Jan | 2 | 1 | £333 |
| P06 | 11 Jan | 3 | 2 | £205 |
| P06 | 12 Jan | 3 | 1 | £243 |
| P04 | 13 Jan | 3 | 2 | £122 |
| P04 | 14 Jan | 3 | 1 | £125 |

- Gone since 27 Dec: **P20 16 Jan (min 3 → 1, now £303)**; P06 10 Jan (min 4 → 3, now sellable as a 3-night arrival).
- Next 31–60 days: P05 27 Jan (min 3, 2, £325), 28 Jan (min 3, 1, £337), 5 Feb (min 2, 1, £418); P06 29 Jan (min 3, 2, £244), 30 Jan (min 3, 1, £243); P11 30 Jan (min 3, 2, £218), 31 Jan (min 3, 1, £177) (a-reyhan-2112 not applied); P20 30 Jan (min 2, 1, £245); **new: P20 20 Feb (min 3, 2, £252) and 21 Feb (min 3, 1, £239)**, created by the 22 Feb arrival.
- **Single bookable nights (min 1):** P20 16 Jan (£303); EW19 30 Dec (£341). P05 29 Dec and EW13 3 Jan are now blocked.

### Gaps to fill: open nights, next 30 (28 Dec–26 Jan; Smoobu list prices, not lost revenue)
**138 nights handback-aware; 159 continuing.**

| Unit | Open nights | Runs |
|---|---|---|
| P14 | 30 | £536 every night, £16,080 (special setup: numbers only) |
| P11 | 24 | 3–26 Jan (£3,747, min 2–3) |
| P13 | 24 | 3–26 Jan (£3,685 on 3064856 / £3,972 on 3090701) |
| P04 | 20 | 4–14 Jan (11 n, £1,357, min 3); 18–26 Jan (9 n, £1,121, min 3) |
| P06 | 15 | 4–12 Jan (9 n, £1,928); 21–26 Jan (6 n, £1,555, start of the 21–30 Jan run) |
| P05 | 14 | 4–11 Jan (8 n, £2,589); 21–26 Jan (6 n, £2,255, start of the 21–28 Jan run) |
| P20 | 11 | 3–7 Jan (5 n, £1,047, min 2); 16 Jan (£303, min 1); 22–26 Jan (5 n, £1,143, min 3) |
| P12, continuing only | 21 | 6–26 Jan (£4,070) |

- **Check:** 30 + 24 + 24 + 20 + 15 + 14 + 11 = **138 = 209 − 71**; 138 + 21 = **159 = 239 − 80**.
- **Unmapped:** Scott Ellis 2–26 Jan: 25 n, £6,435, all min 3 (unsold since the cancellation); EW13 28 Dec tonight (£229, min 2, unsellable); EW19 30 Dec (£341, min 1).
- **Tonight (28 Dec) open:** P14 £536 (min 3), EW13 £229 (min 2, unsellable).
- **P06 reopened January:** 19 open nights at £4,392 (was £4,465), 1 at the £200 minimum (10 Jan; was 0). The "Blocked channel" record still starts 31 Jan.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, not in portfolio KPIs
Room revenue = Smoobu basePrice (live GET).

| Unit | Next 30 (28 Dec–26 Jan) | 27 Dec | Next 60 (28 Dec–25 Feb) | Cause |
|---|---|---|---|---|
| **Scott Ellis** | **5/30 = 16.7%, £1,999.34** (ADR £399.87, RevPAR £66.64) | 6/30, £2,392.94 | 5/60 = 8.3%, £1,999.34 | window roll: 27 Dec booked left (−£393.60), 26 Jan open entered. No sale, no cancellation |
| EW13 | **28/29 = 96.6%, £3,677.91** (ADR £131.35, RevPAR £126.82) | 27/30, £3,556.44 | 40/59 = 67.8%, £5,135.52 | roll: 27 Dec open left (lapsed), 26 Jan booked entered (+£121.47); **3 Jan blocked (−1 inventory)** |
| EW19 | **29/30 = 96.7%, £3,814.61** (ADR £131.54, RevPAR £127.15) | 29/30, £3,852.31 | 54/60 = 90.0%, £7,038.07 | roll: 27 Dec booked left (−£166.63), 26 Jan booked entered (+£128.94); 25 Feb open entered |

### Status of yesterday's top 5 (occupancy data only; Smoobu GET)
1. **1455 (Airbnb, unsynced):** NOT CHECKED here (channel agent).
2. **SEG (t-seg-cancel-2712):** no sale into 2–26 Jan; 2 Jan min **2 → 3** (not 1); 2–25 Jan list £6,265 → £6,205. Cancellation fee or payout and the 20% offer: NOT CHECKED.
3. **P12 (a-p12-handback-0412):** no decision visible in the data; still on sale (6–26 Jan, 21 n, £4,070); 27 Dec lapsed unsold at £334, min 1. **P06 (a-p06-reopen-0912):** the opening stands (19 open January nights, £4,392). **P20 17–22 Jan breakdown:** NOT CHECKED (record touched 28 Dec 01:49:14 with no visible field change). a-airbnb-rules: the new P05 sale shows the same 0.85 layer (above).
4. **Reyhan's 26 Dec saves:** **P20 16 Jan min 1 is in Smoobu** (and £213 → £303). **EW13 28 Dec min 1 not applied** (min 2; tonight unsellable). P11 3–14 Jan: Smoobu £1,765 → £1,782 (+£17); whether the DSO is back at −5%: NOT CHECKED here. P05 Jan: 4–9 Jan £1,995 → £1,914, so no revert is visible. P13 twins: 14 of 15 open nights 11–25 Jan are still priced identically on both listings (was 15 of 15).
5. **Discount reverts:** NOT CHECKED here (comp and PriceLabs agents).

Data gaps:
- STLY: none for P01, P04, P05, P06, P14, P20, Scott Ellis, EW13 or EW19, so their pace is UNKNOWN. It is incomplete for P11, P12 and P13 (Smoobu history starts Dec 2025).
- P20 22–28 Feb: what Smoobu held on 26–27 Feb at the 17:02Z sale is NOT CHECKED (outside the 27 Dec pull). That 22–25 Feb was £878 at the sale is inferred from push timing. The Booking.com Standard rate and the stacked promotions are NOT CHECKED (Booking.com not opened; Standard is an estimate from the policy +15%). London half-term dates NOT CHECKED against borough calendars.
- P05 18–24 Apr: which Airbnb layers make 0.765 is NOT CHECKED (no Airbnb breakdown). The PriceLabs calendar has not registered it yet (refresh 27 Dec 20:00:09Z).
- Who created the P05 29 Dec and EW13 3 Jan blocks (27 Dec 12:33 / 10:15), and who made the P20 16 Jan, SEG 2 Jan and other min-stay changes: NOT CHECKED (PriceLabs auditor).
- The content of the P20 17–22 Jan Smoobu touch (28 Dec 01:49:14) is NOT CHECKED.
- SEG 3–24 Jan cancellation fee or payout: NOT CHECKED.
- kpi_pack: P04 `last365` null; P03 not in Smoobu; P15–P19 not mapped; market, comps and channel_checks `empty`; `pickup_7d` confirmed bookings only; `forward_occ_30` uses its own window and denominator. Unmapped units are not in the pack; their figures are computed here.
- Stored state of past nights (27 Dec) is a Smoobu rates GET read after the fact.
- Smoobu pagination fault (day 32): the full pull missed 3 ids; the month pulls recovered them (all outside every window).
- Revenue scope: room only; Booking.com room revenue includes VAT. Open and lapsed values are list prices, not lost revenue.
