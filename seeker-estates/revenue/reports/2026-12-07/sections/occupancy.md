## Occupancy & performance

**Portfolio, last 30 nights (7 Nov–6 Dec 2026), 14 units with Smoobu history:** 199 n, £38,839.14, occupancy 47.4%, ADR £195.17, RevPAR £92.47 (source: `reports/2026-12-07/kpi_pack.json` `portfolio_last30`). My night-by-night recount from the live Smoobu pull gives the same 199 n / £38,839.14. Revenue is room only (Smoobu basePrice; cleaning excluded). No P12 night in this window falls after 13 Dec, so both P12 views give the same figure.
- **Reconciliation to yesterday (6 Nov–5 Dec, 202 n / £38,898.56):**
  - 6 Nov leaves: −8 booked (P01 £152.13, P04 £118.57, P05 £297.84, P06 £268.26, P10 £105.96, P11 £146.80, P12 £133.27, P13 £149.68 = £1,372.51).
  - 6 Dec enters: +5 booked (P05 £481.14, P11 £210.50, P12 £255.51, P13 £179.15, P20 £186.78 = £1,313.08). P06 and P14 lapsed unsold; P04 was blocked.
  - 202 − 8 + 5 = **199**. £38,898.56 − £1,372.51 + £1,313.08 = £38,839.13 against **£38,839.14** (1p proration rounding).

**Last 365 nights (7 Dec 2025–6 Dec 2026):** 2,302 n, £428,821.05, occupancy 48.5%, ADR £186.28, RevPAR £90.37 (kpi_pack `portfolio_last365`). Yesterday it was 2,298 n / £427,786.98.
- 6 Dec 2025 leaves: −1 n (P12 £279.00). 6 Dec 2026 enters: +5 n / £1,313.08.
- 2,298 − 1 + 5 = **2,302**. £427,786.98 − £279.00 + £1,313.08 = £428,821.06 against **£428,821.05** (1p).
- My recount is 2,341 n / £433,677.98. The difference is P04 (39 n / £4,856.93), which is null in the pack.

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` pulled **7 Dec 07:05:16Z**. Guest, reference, party-size and id fields are dropped from the saved extract.
- GET `/api/rates` (25 Nov 2026–8 Feb 2027) pulled 07:05:53Z.
- Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ07/`.
- **Pagination fault, eleventh day.** The full pull returned 908 rows / 907 unique. Month pulls recovered 1 record (P09 26–27 Jun 2026), which is outside every window.
- **Mapped rows:** 730 against **727** in `data/snapshots/2026-12-07/reservations.csv`. The 3 differences are the same Dec-2025-edge rows as yesterday (P02 1–3 Dec 2025 £141.40, P02 3–5 Dec 2025 £182.37, P12 30 Nov–4 Dec 2025 £557.83). There is no other difference, which confirms the Dispatcher's 727.
- Reservations and `/api/rates` agree on every unit-night in the next 60, in both P12 views (0 mismatches).

### What changed overnight (6 Dec 07:04Z → 7 Dec 07:05Z)
I diffed by content key, because yesterday's extract carries no ids.
- **Mapped units: 1 new booking, 1 modified booking, 1 timestamp-only change. 0 cancellations. 0 new blocks.**
  1. **NEW: P11 Camden, Booking.com, 9–12 Dec (3 n).** Made **7 Dec 01:51**.
     - Room (basePrice) **£502.80 = £167.60/n**. That includes VAT £83.80, so ex-VAT it is £419.00 = £139.67/n.
     - Cleaning £149, total £651.80. Commission £117.32 = 18.0% of the total, which is the policy Camden Visibility Booster for check-ins 1 Nov–18 Dec.
     - The Smoobu type is "modification of booking". It is a separate record, and the cancelled 9–14 Dec record is still present as cancelled. Smoobu carries no rate-plan field.
  2. **MODIFIED: P05 St John's Wood, Airbnb, 29 Jan–1 Feb extended to 29 Jan–2 Feb (+1 n: the night of 1 Feb).** Made **1 Nov 09:32**; modified **6 Dec 11:21:36**.
     - Room £1,059.52 → **£1,320.38 (+£260.86)**. Commission £194.45 → £234.88 (+£40.43). Cleaning £195 unchanged.
     - The stay is now 4 n at £330.10/n (was 3 n at £353.17/n).
  3. **P12 Mile End, Booking.com 7–15 Dec:** `modifiedAt` moved from 4 Dec 13:29:25 to **6 Dec 17:34:50**. No other API field changed: dates, room £1,512.23, commission £249.33, VAT and cleaning are the same.
- **Unmapped:**
  1. **NEW: Eagle Wharf 19, Airbnb, 23–30 Dec (7 nights: 23–29 Dec)**, details below.
  2. **CHANGED: the Scott Ellis "Blocked channel" record** went from 20 Nov–10 Dec to **22 Nov–13 Dec** (modified 6 Dec 11:32:10), so 10, 11 and 12 Dec are now blocked. It is a changed record, not a new one, which is why the record count is unchanged.
- **Counts:** Scott Ellis 3, Eagle Wharf 13 2, and Eagle Wharf 19 2 (was 1) live reservation/block records, as the Dispatcher reported.

### P11 Camden: the 9–12 Dec rebook
**Paid per night against the comparators.** Rebook room £502.80 = £167.60/n, including VAT.

| Comparator | 9–11 Dec | Per night | Rebook as share |
|---|---|---|---|
| Cancelled 9–14 Dec stay (made 14 Nov; room £863.61 / 5 n, VAT incl) | — | £172.72 | **97.0% (−£5.12/n)** |
| PriceLabs `price` = Smoobu, 6 Dec refresh (`data/snapshots/2026-12-06/raw/prices_3064196.json`) | 204 / 209 / 244 = £657 | £219.00 | **76.5%** |
| PriceLabs `price` = Smoobu live at booking (7 Dec 00:27:38Z refresh; the booking came at 01:51) | 205 / 209 / 245 = £659 | £219.67 | 76.3% |
| Booking.com Standard computed from policy, ceil(Smoobu × 1.15) on the 7 Dec prices | 236 / 241 / 282 = £759 | £253.00 | 66.2% |

- Ex-VAT, the rebook is £139.67/n. The cancelled stay was £143.93/n, which equalled its PriceLabs `ADR` field.
- **Rate plan and promotions: NOT CHECKED.** Smoobu carries no rate-plan field, and the Booking.com reservation page was not read. The gap to the computed Standard (−33.8%) is for the channel agent to break down. Per policy, Booking.com promotions stack.
- **9–13 Dec, before vs after:** the cancelled stay was 5 n / £863.61. Today 3 n / £502.80 is booked, so the net is **−2 n / −£360.81**. The difference is the open 12–13 Dec.
- **12–13 Dec are still open: £249 / £188, min 3.** They are not a 2-night orphan. They head an open run of **12–18 Dec (7 n, £1,343, min 3 / 3 / 3 / 3 / 3 / 2 / 2)** that runs into the darts nights 14–18 Dec (168 / 170 / 175 / 178 / 215).
- **New orphan: 8 Dec (£201, min 3).** It is now a single night between the stay ending 8 Dec and the 9 Dec arrival.
- **P11 next 30 (7 Dec–5 Jan): 16/30 = 53.3%, £4,054.35.**
  - Reconciliation to yesterday (14/30, £3,762.05): −1 (6 Dec booked, £210.50, left the window), +3 (rebook, £502.80), and 5 Jan entered open. 14 − 1 + 3 = 16; £3,762.05 − £210.50 + £502.80 = £4,054.35.
- **P11 next 60 (7 Dec–4 Feb): 16/60 = 26.7%, £4,054.35.**
- **PriceLabs disagrees, on timing only.** PriceLabs `listing_data` occupancy next 30 fell 47% → 43% even though a booking came in. The P11 PriceLabs prices were last refreshed **7 Dec 00:27:38Z**, before the booking at 01:51. A live `get_listing_prices` call this morning (8–13 Dec) still shows 9–11 Dec as open, with an empty `booking_status`. kpi_pack `forward_occ_30` 0.517 is therefore also pre-booking. Smoobu is right.
- **Class: Soft** (53.3% < 60%). Pace is UNKNOWN (no STLY).

### P05: the 29 Jan stay extended to 2 Feb
- **The added night (1 Feb) pays £260.86.**
  - PriceLabs `price` = Smoobu on 6 Dec (the day of the modification) was **£343, min 4** (`data/snapshots/2026-12-06/prices.csv`), so the added night is **76.1%** of it.
  - The PriceLabs `booked_price` today is also 343.
  - The PriceLabs `ADR` for the whole stay is 330.10.
- **The reason for the 23.9% gap is NOT CHECKED here** (channel agent). The Airbnb stay discounts in policy start at 7 nights, and this stay is 4.
- **Treatment:** P05 next 60 is 26/60 = 43.3%, £13,732.20. Yesterday it was 26/60 (£13,952.48). The change is −1 (6 Dec, £481.14, left) and +1 (1 Feb, £260.86). The next 30 does not include it.

### Eagle Wharf 19 / 13 and Scott Ellis, apartment level, unmapped, NOT in portfolio KPIs
**Eagle Wharf 19 (Smoobu 3593001): new booking**
- Channel: **Airbnb.**
- Stay: arrival **23 Dec**, departure **30 Dec**, so **7 nights (23–29 Dec)**. This matches PriceLabs (23–29 Dec booked, `booked_date` 6 Dec).
- Made **6 Dec 11:25**; modified 15:17:09.
- Room **£1,180.08 = £168.58/n.** Cleaning £150, extra-guest fee £210 (amount only), commission £238.71.
- Against the PriceLabs / Smoobu prices live when it was booked (6 Dec 06:53Z refresh: 218 / 217 / 218 / 224 / 210 / 267 / 288 = £1,642): **71.9%**. After the policy 15% weekly discount (£1,395.70): 84.6%.
- **It is NOT New Year's Eve.** It covers 29 Dec but not 30 Dec–2 Jan. Those nights are still open at £348 / £349 / £315 / £298 (min 4).
- After the booking, PriceLabs / Smoobu prices for 23 Dec–6 Jan rose 23–28%. The booked nights went up too, and so did the open nights (e.g. 30 Dec £279 → £348; 1 Jan £253 → £315). `uncustomized_price` also rose (e.g. 23 Dec £207 → £249). **Cause NOT CHECKED here** (pricelabs agent).
- **Next 30 (7 Dec–5 Jan): 13 booked / 0 blocked / 17 open.** Yesterday it was 6 / 1 / 23. **Next 60: 13 / 0 / 47.**
  - Calendar: booked 7–12 Dec (Airbnb, room £889.92). Open 13–22 Dec (10 n, £192–£236). Booked 23–29 Dec. Open from 30 Dec.
  - PriceLabs `listing_data` shows 23% → 43%, consistent.

**Eagle Wharf 13 (3593000): no record changed.**
- **Next 30: 12 booked / 0 blocked / 18 open.** Yesterday it was 12 / 1 / 17. **Next 60: 12 / 0 / 48.**
- **7 Dec (tonight, £186, min 3) is an orphan, day 3,** before the 8 Dec Airbnb arrival. It lapses tonight.
- Booked 8–14 Dec. Open 15–28 Dec (£207–£301; 28 Dec min 6). Booked 29 Dec–2 Jan. Open from 3 Jan.

**Scott Ellis Gardens (3588993)**
- **10–12 Dec are now BLOCKED.** The existing block record was extended to 22 Nov–13 Dec on 6 Dec 11:32. It is a block, not a booking. **Reason and author NOT CHECKED.**
- Live reservations are unchanged: Airbnb 21–26 Dec (room £1,481.76) and Airbnb 26–29 Dec (room £1,180.80).
- **Next 30: 8 booked / 6 blocked / 16 open.** Yesterday it was 8 / 4 / 18. **Next 60: 8 / 6 / 46.**
  - PriceLabs `listing_data` shows 40% → 47%, because PriceLabs counts the block.
- Open runs:
  - 13–20 Dec (8 n, £2,715).
  - **29–31 Dec at £620 / £615 / £615, min 4. NYE is still unsold** (was £680 / £653 / £653).
  - 1–2 Jan at £508 / £478.

### P12 Mile End: both views; Smoobu changes since 6 Dec
**Smoobu on P12 since 6 Dec 07:04Z:** the only change is the `modifiedAt` of the Booking.com 7–15 Dec stay (6 Dec 17:34:50). No content changed.
- The handback "Blocked channel" record (14 Dec 2026–29 Jun 2029) is still `cancellation`, last modified 3 Dec 18:55:26.
- Availability and min stays: unchanged on every night.
- Prices: 15–27 Dec are **£3,843 → £3,705 (−£138)**. 18–22 Dec moved −5% to −7% (e.g. 22 Dec £301 → £280). 6 Jan moved £210 → £221.
- **P12 is still open for sale 15–27 Dec and from 6 Jan in Smoobu.**
- **Handback status: unconfirmed, day 4** (a-p12-handback-0412). The Airbnb closure is NOT CHECKED, because the Smoobu API has no per-channel closure.
- The Vrbo copy push staleness is not assessed here (pricelabs agent).

| View | Next 30 (7 Dec–5 Jan) | Next 60 (7 Dec–4 Feb) | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (policy: last night 13 Dec)** | **7/7 = 100%, £1,323.20** | 7/7, £1,323.20 | stays 7–13 Dec: **7 n / £1,323.20 vs 7 n / £1,167.84 = 0 n / +£155.36 / +13.3%** | n/a (no managed nights after 13 Dec) |
| **Continuing unit** | **17/30 = 56.7%, £3,365.30** | **17/60 = 28.3%, £3,365.30** | 17 n / £3,365.30 vs 27 n / £5,405.07 = **−10 n / −£2,039.77 / −37.7%** | 17 n / £3,365.30 vs 54 n / £9,029.37 = **−37 n / −£5,664.07 / −62.7%** |

- **Sources:**
  - Handback-aware pace: `rm.metrics.on_the_books` on `data/snapshots/2026-12-07/reservations.csv`.
  - Continuing pace: equals kpi_pack `pace_30` / `pace_90`.
  - kpi_pack `forward_occ_30` is 1.0, which is the handback-aware view.
- **Change vs yesterday is window roll only.** 6 Dec left (booked, £255.51). STLY 30 moved from 27 n / £5,521.96 to 27 n / £5,405.07 as its window rolled one day. Continuing next 30 gained 5 Jan (booked, £205.90): 17 − 1 + 1 = 17. Continuing next 60 is 18 − 1 = 17 (4 Feb entered open).
- **Class:** handback-aware **Compressed** (forward 100%, on 7 nights). Continuing **Soft** (56.7% < 60%; pace −37.7%).

### Forward occupancy (Smoobu, handback-aware per policy)
**Booked next 30 (7 Dec–5 Jan): 103 of 191 non-blocked nights = 53.9%, £28,590.91 room revenue.** Yesterday it was 105/192 = 54.7%, £29,401.19.
**Booked next 60 (7 Dec–4 Feb): 107/371 = 28.8%, £29,911.29.** Yesterday 108/372 = 29.0%, £30,460.71.
**Continuing view (P12 inventory after 13 Dec counted, all else equal):**
- **Next 30: 113/214 = 52.8%, £30,633.01.** Yesterday 114/214 = 53.3%, £31,237.39.
- **Next 60: 117/424 = 27.6%, £31,953.39.** Yesterday 118/424 = 27.8%, £32,502.81.

**Excluded:**
- Blocked on purpose (policy): P02, P03, P07.
- Handed back: P08, P09 and P10 fully; P12 after 13 Dec in the policy view; P01 after 20 Dec.
- Blocks: P01 to 20 Dec (no inventory in either window); P06 from 13 Dec; P13 7–8 Dec.

**Reconciliation of next 30, handback-aware (105/192 → 103/191):**
- 6 Dec leaves: −5 booked (P05 £481.14, P11 £210.50, P12 £255.51, P13 £179.15, P20 £186.78 = £1,313.08) and −7 inventory (those 5 plus P06 and P14, open).
- 5 Jan enters: 0 booked and +6 inventory (P04, P05, P11, P13, P14, P20, all open).
- A night-by-night diff of 7 Dec–4 Jan against yesterday's pull finds only **P11 9–11 Dec, open → booked (+3 n / +£502.80)**.
- 105 − 5 + 3 = **103**. 192 − 7 + 6 = **191**. £29,401.19 − £1,313.08 + £502.80 = **£28,590.91** (exact).

**Next 60, handback-aware (108/372 → 107/371):** the same leaves and the same P11 change, plus the **P05 1 Feb night, open → booked (+1 n / +£260.86)**. The P05 29–31 Jan nights are re-spread from £353.17 to £330.10 per night, with the stay total as above. 4 Feb enters with +6 open.
- 108 − 5 + 3 + 1 = **107**. 372 − 7 + 6 = **371**. £30,460.71 − £1,313.08 + £502.80 + £260.86 = **£29,911.29** (exact).

**Continuing:**
- Next 30: 114 − 5 + 1 (P12 5 Jan, £205.90) + 3 = **113**. Inventory 214 − 7 + 7 = **214**. £31,237.39 − £1,313.08 + £205.90 + £502.80 = **£30,633.01** (exact).
- Next 60: 118 − 5 + 3 + 1 = **117**. Inventory 424 − 7 + 7 = **424**. £32,502.81 − £1,313.08 + £502.80 + £260.86 = **£31,953.39** (exact).
- **Continuing − handback-aware = P12 only:** +10 booked / +23 inventory / +£2,042.10 in the next 30; +10 / +53 / +£2,042.10 in the next 60.

**kpi_pack `forward_occ_30` is PriceLabs-based**, with blocks in some denominators (P04 62.1%, P05 75.9%, P06 13.8%, P11 51.7% before the rebook, P12 100%, P13 51.7%, P20 69.0%). Smoobu is the truth.

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 |
| P04 | 18/30 / £2,238.00 | 18/60 | 30.0% | £2,238.00 |
| P05 | 22/30 / £12,411.82 | 26/60 | 43.3% | £13,732.20 (incl. +1 Feb) |
| P06 | 4/6 / £948.60 | 4/6 | 66.7% | £948.60 (block from 13 Dec) |
| **P11** | **16/30 / £4,054.35** | 16/60 | 26.7% | £4,054.35 |
| P12 | 7/7 / £1,323.20 (continuing 17/30 / £3,365.30) | 7/7 (continuing 17/60) | 100% (28.3%) | £1,323.20 (£3,365.30) |
| P13 | 15/28 / £3,075.69 | 15/58 | 25.9% | £3,075.69 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| P20 | 21/30 / £4,539.25 | 21/60 | 35.0% | £4,539.25 |
| **Total** | **103/191 = 53.9% / £28,590.91** (continuing 113/214 = 52.8% / £30,633.01) | **107/371** (117/424) | **28.8%** (27.6%) | **£29,911.29** (£31,953.39) |

### Nights that lapsed unsold
**6 Dec (last night): 2 unit-nights, unsold.** These are list prices, not lost revenue.
- **P06 £292** (min 2).
- **P14 £565** (min 4, special setup).
- P04 was blocked.

**Tonight (7 Dec), open at 07:05Z: 4 unit-nights.**
- **P04 £147.** Min 3; 7–9 Dec is an exact 3-night run.
- **P05 £429.** Min 2; 7–8 Dec is an exact 2-night run.
- **P06 £269.** Min 2, single night, so **it is an orphan and cannot sell tonight.** It was stranded when 6 Dec lapsed.
- **P14 £565.** Min 3, special setup.

Every other unit with inventory is booked tonight in both P12 views. P13 is blocked 7–8 Dec. Unmapped: EW13 7 Dec £186 (orphan).

### 7-day pickup, net of cancellations
- **Window:** bookings made 1–7 Dec to 07:05Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`). Cancellations are dated by `modifiedAt`. Mapped units only.
- **Gross made: 4 bookings / 25 n / £5,355.24**, all confirmed.
- **Cancelled in window: 1 / 5 n / £863.61** (P11 9–14 Dec, cancelled 6 Dec).
- **Net, continuing: +20 n / +£4,491.63.** Yesterday +21 / +£4,426.41.
- **Net, handback-aware: +10 n / +£2,449.53.** Yesterday +11 / +£2,384.31. This excludes the P12 28 Dec–6 Jan stay (9 n / £1,853.07) and the 14 Dec night of the 7–15 Dec stay (1 n / £189.03).
- **Reconciliation:**
  - Yesterday's window (30 Nov–6 Dec) re-read today is unchanged: +21 / +£4,426.41.
  - 30 Nov leaves: P04 Airbnb 16–20 Dec, made 30 Nov 00:12 (−4 / −£437.58).
  - 7 Dec enters: the P11 rebook (+3 / +£502.80).
  - Continuing: 21 − 4 + 3 = **+20**; £4,426.41 − £437.58 + £502.80 = **£4,491.63** (exact). Handback-aware: 11 − 4 + 3 = **+10**; £2,384.31 − £437.58 + £502.80 = **£2,449.53** (exact).
- **P05 extension (memo):** it is not in the `created-at` method, because the booking was made 1 Nov. Counted by its modification date (6 Dec), it adds +1 n / +£260.86. That would give **+21 / +£4,752.49 continuing** and **+11 / +£2,710.39 handback-aware**.

| Ref | Made 1–7 Dec (n / £) | Cancelled in window | Net n / £ |
|---|---|---|---|
| P04 | 0 | — | 0 (was +4 / +£437.58; 30 Nov booking left the window) |
| P05 | 5 / £1,487.14 (6–11 Feb) | — | +5 / +£1,487.14 (memo: +1 / +£260.86 extension, modified 6 Dec) |
| **P11** | **3 / £502.80 (9–12 Dec, Booking.com)** | **5 / £863.61 (9–14 Dec)** | **−2 / −£360.81** (was −5 / −£863.61) |
| P12 | 17 / £3,365.30 (7–15 Dec £1,512.23; 28 Dec–6 Jan £1,853.07) | — | **+17 / +£3,365.30 continuing; +7 / +£1,323.20 handback-aware** |
| P01, P02, P06, P07, P08, P09, P10, P13, P14, P20 | 0 | — | 0 |

- kpi_pack `pickup_7d` (gross, confirmed; it does not net cancellations) agrees on the made side: P05 1 / 5 / £1,487.14; P11 1 / 3 / £502.80; P12 2 / 17 / £3,365.30 (continuing basis); P04 0.

### Pace vs STLY, other units
- **P01, P04, P05, P06, P11, P13, P14, P20: UNKNOWN: no STLY.** None has a Smoobu booking made on or before 7 Dec 2025 for the STLY window; kpi_pack STLY 0 means missing history.
- OTB next 30 (Smoobu = kpi_pack `pace_30` otb): P04 18 n / £2,238.00; P05 22 / £12,411.82; P06 4 / £948.60; P11 16 / £4,054.35; P13 15 / £3,075.69; P20 21 / £4,539.25.
- kpi_pack `pace_90` otb: P05 31 n / £15,219.34 (includes the 1 Feb night); P11 16 / £4,054.35.
- P02: kpi_pack 0 vs STLY 17 n / £1,892.91. Blocked on purpose, not assessed.

### 18 Oct base rises: running effect, recomputed with the P11 rebook and the P05 extension
**Method (unchanged):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room revenue (`total_gbp`), from the live pull.

**How the two changes are treated:**
- **P11 9–12 Dec rebook** (made 7 Dec 01:51, after the rise) counts as a made stay: **+3 n / +£502.80**. The cancelled 9–14 Dec stay was already netted to 0 yesterday (made 14 Nov, cancelled 6 Dec).
- **P05 29 Jan–2 Feb** was **made 1 Nov 09:32**, after the 18 Oct rise and after the 20 Oct base 500 → 550. It was **modified 6 Dec 11:21:36**. The method takes the record's current total, so the extension counts in full: **+1 n / +£260.86**. Both the original booking and the added night came after both P05 rises, so there is no split to make.
- No other stay in the group changed.

**Results:**
- **Raised group (P01, P05, P06, P09, P11, P12), all stays including P06 reopened nights and both P12 post-handback stays: +56 n / +£14,015.64.** Yesterday +52 / +£13,251.98 (+4 n / +£763.66 = P11 +£502.80 and P05 +£260.86).
  - Made: 39 stays / 156 n / £34,106.12. Cancelled: 19 / 100 n / £20,090.48.
- **Like-for-like (excluding the 5 P06 stays on reopened nights, 19 n / £4,097.07):**
  - **Handback-aware: +27 n / +£7,876.47.** Yesterday +23 / +£7,112.81.
  - **Continuing: +37 n / +£9,918.57.** Yesterday +33 / +£9,154.91.

| Unit | Net since 18 Oct | Yesterday | Treatment |
|---|---|---|---|
| P01 | 0 / £0 | 0 / £0 | One stay made and cancelled (3 n / £720.90). No inventory: blocked to 20 Dec, handback after. |
| **P05** | **+18 / +£6,663.21** | +17 / +£6,402.35 | **Extension +1 n / +£260.86** (made 1 Nov, modified 6 Dec). Made 5 stays / 22 n / £7,883.19; cancelled 1 / 4 n / £1,219.98. |
| P06 | +25 / +£5,442.84 (like-for-like +6 / +£1,345.77) | same | 5 stays on reopened nights (19 n / £4,097.07) are excluded from like-for-like. Policy block from 13 Dec. |
| P09 | −3 / −£244.70 | same | Handed back 26 Nov; frozen. |
| **P11** | **−5 / −£1,527.55** | −8 / −£2,030.35 | **Rebook +3 n / +£502.80** (made 7 Dec). Made 12 stays / 41 n / £7,464.59; cancelled 8 / 46 n / £8,992.14. |
| P12 | continuing **+21 / +£3,681.84**; handback-aware **+11 / +£1,639.74** | same | Handback-aware excludes 28 Dec–6 Jan and 14 Dec. The 7–15 Dec stay was booked after the second base rise (3 Dec), so it is not a clean read. |

- **Comparison groups (all unchanged):**
  - **P04 +57 n / +£7,094.93** (`total_gbp`; +£4,607.53 counting import-batch stays without basePrice as £0).
  - P13 +24 n / +£4,219.45, but **not a comparison** (base raised 2 Dec).
  - Unraised (P02, P08, P10, P14, P20) +55 n / +£10,584.37.
- Caveats as before: markup changes, stacked promotions, Reyhan's overrides, P06 reopenings, and only 1–22 bookings per unit. P11's rebook paid £167.60/n, below the cancelled stay's £172.72/n, so its revenue effect is not a rate gain.

### Per-property table
**Column sources:**
- Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (7 Nov–6 Dec).
- Fwd occ30: Smoobu 7 Dec 07:05Z, 7 Dec–5 Jan, non-blocked nights, handback-aware. kpi_pack `market_occ_30` is in brackets.
- Pace30: as above.
- Pickup 7d: bookings made 1–7 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 76.7% | £152.13 | £116.63 | no non-blocked night (block to 20 Dec, handback after) (40%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (50%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (55%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 73.3%† | £128.25† | £94.05† | 60.0% 18/30 (28%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P05 | St John's Wood | 76.7% | £486.70 | £373.14 | 73.3% 22/30 (51%) | UNKNOWN: no STLY | +5 / +£1,487.14 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 63.3% | £208.30 | £131.92 | 66.7% 4/6 non-blocked (49%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY; 6 nights before the policy block) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (28%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 20.0% | £129.41 | £25.88 | handed back (51%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 60.0% | £102.69 | £61.61 | handed back (42%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 40.0% | £105.96 | £42.39 | handed back (34%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £190.50 | £107.95 | **53.3% 16/30** (47%) | UNKNOWN: no STLY | **−2 / −£360.81** (rebook +3 / +£502.80; cancellation −5 / −£863.61) | **Soft** (fwd < 60%) |
| P12 | Mile End | 63.3% | £191.04 | £120.99 | **100% 7/7 to handback; continuing 56.7% 17/30** (43%) | **0 n / +£155.36 / +13.3% handback-aware; continuing −10 n / −£2,039.77 / −37.7%** | +7 / +£1,323.20 handback-aware; +17 / +£3,365.30 continuing | **Compressed (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 73.3% | £137.36 | £100.73 | 53.6% 15/28 (46%) | UNKNOWN: no STLY | 0 | **Soft** (fwd < 60%) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (44%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 60.0% | £198.89 | £119.33 | 70.0% 21/30 (39%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 1 (P12); On track 0; Soft 3 (P11, P13, P14); Unclassifiable 10 (P01, P04, P05, P06, P20, P15–P19); Not classified 6 (P02, P03, P07 policy blocks; P08, P09, P10 handed back).
- **Class change: P06 Soft → Unclassifiable.** 4/7 → 4/6 is window roll only: the open 6 Dec lapsed out of the window. It is on 6 nights of inventory, and 7 Dec is an unsellable orphan, so it is not a demand signal.
- **P11 stays Soft at 53.3%** (14 → 16 of 30). It would cross 60% at 18/30.
- **Other forward moves:**
  - P13 16/28 → 15/28: roll; 6 Dec booked left.
  - P05 23/30 → 22/30: roll.
  - P20 22/30 → 21/30: roll.
  - P04 18/29 → 18/30: the 6 Dec block left and 5 Jan entered open.

**Last 365 nights** (kpi_pack `last365`, 7 Dec 2025–6 Dec 2026). Changed since yesterday: P05, P11, P12, P13, P20.

| Ref | Occ | ADR | RevPAR | Revenue |
|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 |
| P02 | 77.3% | £129.92 | £100.38 | £36,638.37 |
| P05 | 64.4% | £383.74 | £247.07 | £90,179.57 |
| P06 | 41.6% | £232.75 | £96.93 | £35,378.47 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 |
| P11 | 83.0% | £174.96 | £145.24 | £53,012.46 |
| P12 | 79.2% | £194.71 | £154.17 | £56,272.45 |
| P13 | 84.7% | £156.74 | £132.69 | £48,431.92 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 11.0% | £180.89 | £19.82 | £7,235.76 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings, last 365). Unchanged from yesterday except P11.
- **P11:** 73 → **74 bookings** (the rebook). Lead 26 d, stay 4 n. Booking.com 54.7 / Airbnb 43.4 / Agoda 1.9%.
- **Other units:**
  - P01: 20 bookings, lead 15 d, stay 5 n; Airbnb 79.9 / Website 13.3 / Booking.com 6.8%.
  - P02: 67, 37 d, 4 n; Airbnb 55.0 / Booking.com 41.8 / Direct 3.2%.
  - P04: 10, 13 d, 4 n; Airbnb 82.0 / Booking.com 18.0%.
  - P05: 63, 44 d, 4 n; Airbnb 100%.
  - P06: 37, 12 d, 4 n; Airbnb 76.0 / Booking.com 24.0%.
  - P07: 5, 3 d, 4 n; Airbnb 100%.
  - P08: 22, 15 d, 6 n; Airbnb 77.3 / Booking.com 22.7%.
  - P09: 25, 18 d, 5 n; Airbnb 57.3 / Booking.com 41.2 / Direct 1.5%.
  - P10: 22, 12 d, 5 n; Airbnb 69.3 / Booking.com 27.6 / Website 3.1%.
  - P12: 76, 31 d, 4 n; Booking.com 89.6 / Airbnb 10.4%.
  - P13: 86, 22 d, 3 n; Booking.com 52.1 / Airbnb 47.0 / Agoda 0.9%.
  - P14: 1, 57 d, 10 n; Airbnb 100%.
  - P20: 11, 8 d, 4 n; Airbnb 100%.

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 7 Dec 07:05Z. P13 is read as one calendar.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.

**Result: 3 orphan nights in the next 30 (yesterday 1); 0 in days 31–60. Same in both P12 views.** Unmapped Eagle Wharf 13 has one more (7 Dec, tonight), reported above.

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| **P13** | **9 Dec** | £130 / £159 (twins), min 2 | **ORPHAN, day 6.** Single night between the 7–8 Dec block and the 10 Dec arrival. |
| **P11** | **8 Dec** (new) | £201, min 3 | **ORPHAN, new.** It was created by the 9–12 Dec rebook. Yesterday it sat in an open 8–18 Dec run. |
| **P06** | **7 Dec (tonight)** (new) | £269, min 2 | **ORPHAN, new.** Stranded when 6 Dec lapsed; lapses tonight. |
| P11 | 12–18 Dec (7 n) | £1,343, min 3 (17–18 Dec min 2) | Not an orphan. 12–13 Dec (£249 / £188) lead into the darts nights. |
| P04 | 7–9 Dec; 13–15 Dec | £439; £447, min 3 | Exact 3-night runs only. |
| P11 | 23–25 Dec | £272 / £251 / £259, min 3 / 2 / 2 | Exact-only. |
| P05 | 7–8 Dec; 13–14 Dec | £852; £885, min 2 | Exact 2-night runs. |
| P12 (handback-aware) | none | — | Fully booked to 13 Dec. |
| P12 (continuing) | 15–27 Dec (13 n); 6 Jan–4 Feb | £3,705, min 3 (26–27 Dec min 2); £197–£221 | Not orphans. |

**Single nights at min 1 (bookable):** P05 21 Dec £1,918 and 29 Dec £2,507; P06 12 Dec £536; P20 26 Dec £583.

### Gaps to fill (open nights next 30, 7 Dec–5 Jan, Smoobu 7 Dec 07:05Z): 88 nights handback-aware (101 continuing)
- **P11 (14):**
  - 8 Dec (£201, orphan).
  - **12–18 Dec (7 n, £1,343; 12–13 Dec £437, then darts 14–18 Dec £906).**
  - 23–25 Dec (£782).
  - 3–5 Jan (£553).
- **P13 (13):**
  - 9 Dec (£130 / £159, orphan).
  - 13–21 Dec (9 n, £1,579 / £1,933, min 2).
  - 3–5 Jan (£612 / £663, min 3).
- **P04 (12):**
  - 7–9 Dec (£439, exact).
  - 13–15 Dec (£447, exact).
  - 20–23 Dec (£687).
  - 4–5 Jan (£338).
- **P20 (9):**
  - 14–18 Dec (£1,501, min 3 / 3 / 3 / 2 / 2).
  - 26 Dec (£583, min 1).
  - 3–5 Jan (£778, min 3).
- **P05 (8):**
  - 7–8 Dec (£852).
  - 13–14 Dec (£885).
  - 21 Dec (£1,918, min 1).
  - 29 Dec (£2,507, min 1).
  - 4–5 Jan (£902).
- **P06 (2):** 7 Dec (£269, orphan, tonight); 12 Dec (£536, min 1).
- **P14 (30):** every night at £565 (special setup, numbers only).
- **P12:** 0 handback-aware. **Continuing adds 13:** 15–27 Dec (£3,705).
- **Check:** 14 + 13 + 12 + 9 + 8 + 2 + 30 + 0 = **88 = 191 − 103**. Continuing: 88 + 13 = **101 = 214 − 113**.

### Notes for Corentin (confirm, not new proposals)
1. **P12: is it still ours after 13 Dec? (day 4)** Nothing in Smoobu has changed except a timestamp on the 7–15 Dec stay. P12 is still open 15–27 Dec and from 6 Jan, with two post-handback stays on the books (14 Dec; 28 Dec–6 Jan).
   - Reyhan's 3 Dec P12 changes conflict with `policy.json` handbacks.P12, so this is **confirm or revert**.
2. **Scott Ellis 10–12 Dec block** (block record extended 6 Dec 11:32): who set it and why?
3. **P13 7–8 Dec block** still strands 9 Dec (day 6). Confirm it is intended.

Data gaps:
- **P11 rebook:** the Booking.com rate plan and the promotions applied are NOT CHECKED (Smoobu carries no rate-plan field). The Standard figure (£759) is computed from policy, not observed.
- **P05 extension:** the reason the added night paid 76.1% of the 6 Dec price is NOT CHECKED (channel agent).
- **EW19:** the cause of the 23–28% PriceLabs price rise after the booking is NOT CHECKED (pricelabs agent).
- **Scott Ellis 10–12 Dec block:** reason and author NOT CHECKED (the Smoobu API carries no user).
- **P12:**
  - The handback: owner agreement and Airbnb closure from 13 Dec are NOT CHECKED.
  - What triggered the 6 Dec 17:34 `modifiedAt` on the 7–15 Dec stay is NOT CHECKED, because no API field changed.
  - Vrbo push staleness is not assessed here.
- **PriceLabs lag on P11:** the PriceLabs P11 data (refreshed 7 Dec 00:27:38Z) predates the 01:51 rebook. kpi_pack `forward_occ_30` for P11 (0.517) and PriceLabs `listing_data` 43% do not include it.
- **STLY:** none for P01, P04, P05, P06, P11, P13, P14 and P20, so pace is UNKNOWN for them. P02 has STLY but is blocked on purpose.
- **Lapsed-night values** are Smoobu list prices, not lost revenue.
- **Smoobu pagination:** the full pull missed 1 record and duplicated 1 id; month pulls recovered it. Live rows reconcile with the CSV (730 vs 727; the 3 differences are Dec-2025-edge rows outside the window).
- **P04 import batch** (no basePrice) affects P04 last30 and the base-rise comparison. P04 last365 is null in kpi_pack.
- **Missing from kpi_pack:**
  - P03 is not in Smoobu.
  - P08, P09 and P10 forward occupancy is null (handback).
  - P15–P19 are not mapped.
  - kpi_pack `missing` lists market, comps and channel_checks as empty.
  - The pack mixes P12 views: `forward_occ_30` (1.0) is handback-aware, while pace, pickup and booking_profile are continuing. Its `pickup_7d` is gross and does not net cancellations.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded). Booking.com room revenue includes VAT.
- **PriceLabs connector:** 1 live read-only call (`get_listing_prices` P11, 8–13 Dec). Other PriceLabs facts come from `data/snapshots/2026-12-06/raw/` and `data/snapshots/2026-12-07/raw/`.
