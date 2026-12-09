## Occupancy & performance

**Portfolio, last 30 nights (9 Nov–8 Dec 2026), 14 units with Smoobu history:** 188 n, £37,400.56, occupancy 44.8%, ADR £198.94, RevPAR £89.05 (source: `reports/2026-12-09/kpi_pack.json` `portfolio_last30`). My night-by-night recount from the live Smoobu pull gives 188 n / £37,400.55 (1p rounding). Revenue is room only (Smoobu basePrice; cleaning excluded). Both P12 views give the same figure because no P12 night in this window falls after 13 Dec.
- **Reconciliation to yesterday (8 Nov–7 Dec, 193 n / £37,962.24):**
  - 8 Nov leaves: −8 booked (P01 £152.13, P04 £118.57, P05 £297.84, P08 £129.41, P09 £90.67, P10 £105.96, P11 £146.80, P12 £133.27 = £1,174.65).
  - 8 Dec enters: +3 booked (P06 £237.15, P12 £189.03, P20 £186.78 = £612.96). P04, P05, P11 and P14 lapsed unsold.
  - 193 − 8 + 3 = **188**. £37,962.24 − £1,174.65 + £612.96 = **£37,400.55** against the pack's £37,400.56.

**Last 365 nights (9 Dec 2025–8 Dec 2026):** 2,306 n, £429,643.04, occupancy 48.6%, ADR £186.32, RevPAR £90.55 (kpi_pack `portfolio_last365`). Yesterday it was 2,304 n / £429,128.36.
- 8 Dec 2025 leaves: −1 n (P12 £98.28). 8 Dec 2026 enters: +3 n / £612.96.
- 2,304 − 1 + 3 = **2,306**. £429,128.36 − £98.28 + £612.96 = **£429,643.04** (exact).
- My recount is 2,345 n / £434,499.97. The difference is P04 (39 n / £4,856.93), which is null in the pack.
- The Dispatcher's "dropped from the 365-day window" P12 stay is P12 Booking.com 4–8 Dec 2025 (£1,116.00). Its last night was 7 Dec 2025, so it was already outside yesterday's window. It left only the CSV extract window, not any KPI. It is not a cancellation.

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` pulled **9 Dec 07:05:31Z**. GET `/api/rates` (25 Nov 2026–8 Feb 2027) was pulled in the same run. Guest, reference, party-size and id fields are dropped from the saved extract.
- Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ09/`.
- **Pagination fault, thirteenth day.** The full pull returned 912 rows, 911 of them unique. Month pulls recovered the same 1 record as before (P09 26–27 Jun 2026), which is outside every window.
- **Mapped rows:** 734 against **730** in `data/snapshots/2026-12-09/reservations.csv`. The 4 differences are Dec-2025-edge rows outside every window: the same 3 as yesterday plus P12 4–8 Dec 2025 (£1,116.00). 730 = 728 − 1 (that P12 row) + 3 new, which confirms the Dispatcher.
- Reservations and `/api/rates` agree on every unit-night in the next 60, in both P12 views (0 mismatches).

### What changed overnight (8 Dec 07:05Z → 9 Dec 07:05Z)
- **Mapped units: 3 new bookings, 2 content changes, 0 cancellations, 0 new block records.**
  1. **NEW: P20 Waterford, Airbnb, 31 Jan–7 Feb 2027 (7 n).** Made 8 Dec 14:17. Room **£975.36 = £139.34/n**; cleaning £150; commission £174.43.
  2. **NEW: P06 Marylebone, Booking.com, 17–24 Dec (7 n).** Made 8 Dec 21:58. Room **£1,773.60 = £253.37/n** (includes a VAT element of £295.60); cleaning £129; commission £342.47.
  3. **NEW: P06 Marylebone, Airbnb, 27 Dec–4 Jan (8 n, NYE).** Made 8 Dec 22:13. Room **£2,085.00 = £260.63/n**; cleaning £129; commission £343.17.
  4. **CHANGED: P06 "Blocked channel" record** (created 13 Jun 2026): arrival moved **13 Dec 2026 → 4 Jan 2027** (departure 31 Dec 2027 unchanged). Modified **8 Dec 18:12:18**, about 4 h before both P06 bookings. Who changed it: NOT CHECKED (the Smoobu API carries no user).
  5. **CHANGED: P11 Booking.com 9–12 Dec → 9–14 Dec**, same record (created 7 Dec 01:51), modified **9 Dec 01:11:50**. Details below.
- **Unmapped units:** no record changed. Scott Ellis 3, Eagle Wharf 13 2 and Eagle Wharf 19 2 live records, all unchanged.

### P06 Marylebone: the block is gone, two stays booked
**What policy says:** `policy.json` lists P06 under `intentional_blocks` ("blocked on purpose; blocked nights are not demand and not lost revenue"). **It gives no date. There is no "from 13 Dec" in policy, and P06 is not in `handbacks`.** The 13 Dec date came from the Smoobu block record, and that record now starts 4 Jan 2027. Under policy, therefore, **13 Dec–3 Jan is now normal inventory**, and only 4 Jan onwards is excluded as an intentional block. Whether the reopening was meant: **confirm with Corentin** (not a new proposal).
- **Counted this way in both views:** P06 next 30 (9 Dec–7 Jan) = **18 booked / 26 non-blocked = 69.2%, £4,570.05**. Calendar: booked 9–11 Dec; open 12–16 Dec; booked 17–23 Dec; open 24–26 Dec; booked 27 Dec–3 Jan; blocked 4 Jan onwards (4 nights in the next 30). Next 60: 18/26, £4,570.05 (34 blocked).
- **PriceLabs `listing_data` 97% → 73% (next 30) and 98% → 87% (next 60) is the block release, not lost bookings.** PriceLabs counts blocked nights as occupied. (18 booked + 4 blocked)/30 = 73.3%, and (18 + 34)/60 = 86.7%.
- **Reyhan's P06 edits on 8 Dec, before both bookings** (`get_user_logs`, read-only):
  - 17:12:55Z: removed the 12 Dec +75% override (min 1).
  - 17:12:58Z: removed the 13 Dec −2% override.
  - 17:13:09Z: added **+15% on 12 Dec–3 Jan**.
  - 17:13–17:14Z: set minimum stays of 29 Dec 5, 30–31 Dec 4, 1–3 Jan 3, 28 Dec 6 and 27 Dec 7.
  - 9 Dec 00:21Z: added 14–16 Dec +15% min 2, 25–26 Dec +15% min 2 and 25 Dec +20% min 2.
  - These edits explain the Dispatcher's overnight P06 moves: 13 Dec 331 → 380, 12 Dec 532 → 428 (the +75% replaced by +15%), and the 27 Dec min 7 that the 8-night NYE stay fits. The 5–8 Jan −5% to −13% falls on blocked nights and has no edit in the log; its cause is NOT CHECKED.

**Paid per night vs price.** Comparator (a), as asked, is the 8 Dec snapshot: PriceLabs `price` = Smoobu `/api/rates` at 06:48–07:05Z, when these nights were still **blocked**. The bookings were made at 21:58Z and 22:13Z, after the 17:13Z +15% override. **The Smoobu price live at booking is NOT CHECKED**: no snapshot or push is on record between 06:48:59Z on 8 Dec and 00:22:05Z on 9 Dec. Comparator (b) is the PriceLabs `booked_price` for these nights in the 9 Dec file. On P20 below, `booked_price` equals the price live at booking exactly.

*Booking.com 17–24 Dec (7 n, lead 9 days), paid £1,773.60:*

| Basis (sum of 7 nights) | Price | Standard (× 1.15 markup) | Weekly plan (Standard −15%) | Paid / Weekly plan | Policy check: price after weekly 15% | Paid / that |
|---|---|---|---|---|---|---|
| (a) 8 Dec snapshot 333/345/367/345/336/333/358 | £2,417 | £2,779.55 | £2,362.62 | **75.1%** | £2,054.45 | **86.3%** |
| (b) PriceLabs `booked_price` 324/334/356/335/326/323/348 | £2,346 | £2,697.90 | £2,293.21 | 77.3% | £1,994.10 | 88.9% |
| 9 Dec prices (with the +15% override) | £2,761 | £3,175.15 | £2,698.88 | 65.7% | £2,346.85 | 75.6% |

- Paid is below 1.2 × price after the stay discount on every basis. Under `booking_stacked_promotions` that gap is **explained by Booking.com's stacked promotions**: about 25% off the Weekly plan on basis (a) and about 23% on basis (b). Which plan the guest booked (Weekly or NR Weekly −18%) and which promotions applied: NOT CHECKED.
- Commission £342.47 = 19.3% of room (18.0% of room plus cleaning). That is above 15%. Policy explains this only where Visibility Booster is on, so it is a question for the channel agent, not a flag.

*Airbnb 27 Dec–4 Jan (8 n, NYE, lead 19 days), paid £2,085.00:*

| Layer | (a) 8 Dec snapshot 473/537/525/539/538/475/454/298 = £3,839 | Paid share | (b) `booked_price` 394/449/441/451/450/397/378/247 = £3,207 | Paid share |
|---|---|---|---|---|
| None | £3,839.00 | 54.3% | £3,207.00 | 65.0% |
| **Policy weekly 15%** | **£3,263.15** | **63.9% (−£1,178.15)** | £2,725.95 | 76.5% |
| × hidden Airbnb 0.9 (a-airbnb-rules; lead 19 ≤ cut-off) | £2,936.84 | 71.0% | £2,453.36 | 85.0% |
| × the 0.85 layer | £2,496.31 | 83.5% | **£2,085.35** | **100.0% (paid 35p under)** |

- On basis (b), paid fits `booked_price × 0.85 (weekly) × 0.9 × 0.85` to 35p. That is the same layer stack as P20 below and the P05 6–11 Feb stay. On basis (a) there is no clean fit (83.5% after all three layers). **Beyond the policy weekly 15%, the 0.9 and the 0.85 are unexplained by policy** (same open item as a-airbnb-rules). This is an estimate-fit, not a verified breakdown.

### P20: new Airbnb 31 Jan–7 Feb (£975.36)
- PriceLabs `booked_price` in the 9 Dec file = PriceLabs `price` = Smoobu price in the 8 Dec snapshot (P20 refreshed 05:51:04Z). Booking at 14:17 came before the 17:16:41Z refresh. Nightly prices 216 / 204 / 203 / 212 / 208 / 226 / 231 = **£1,500 (£214.29/n)**. Lead 54 days.
- **Paid £139.34/n = 65.0% of price; 76.5% after the policy weekly 15% (£1,275.00; −£299.64).**
- Price × 0.85 × 0.9 × 0.85 = **£975.38** against paid £975.36 (2p). So the hidden 0.9 (lead 54 days, inside the ~56–57-day cut-off) and the 0.85 apply here as well (estimate-fit). Policy's P20 note (last-minute 15% for 0–14 days) does not apply at a 54-day lead.
- P20 next 60 (9 Dec–6 Feb): **26/60 = 43.3%, £5,141.05** (yesterday 20/60). PriceLabs 33% → 43% agrees. Next 30: 19/30 = 63.3%, £4,165.69 (8 Dec booked left).

### P11 Camden
**The 9–14 Dec Booking.com record: the extension is real in Smoobu, but every amount field is unchanged.**
- Before → after: departure 12 → 14 Dec; `prepayment` null → 0; `modifiedAt` 7 Dec 01:52:02 → 9 Dec 01:11:50.
- Unchanged: basePrice **£502.80**, VAT element **£83.80** (= £502.80 / 6, i.e. 20% VAT on £419.00), commission **£117.32**, cleaning £149, price £651.80, `price-paid` "No".
- PriceLabs `ADR` on 10–13 Dec moved 139.67 → **83.80** (= £419.00 ex-VAT / 5). PriceLabs is simply re-spreading the same Smoobu total.
- At £502.80 the stay is £100.56/n (yesterday £167.60/n on 3 n). For the 2 added nights, 12–13 Dec were listed at £254 / £198 (8 Dec PriceLabs = Smoobu, before markup).
- **Whether the total is stale (the channel has not resent the amount) or the 2 nights were added free: NOT CHECKED.** Every amount field is unchanged, which is consistent with either case. The answer needs the Booking.com extranet reservation. Until then, P11 revenue for 9–13 Dec is the Smoobu £502.80.
- **8 Dec orphan: lapsed unsold** (£173, min 3; no booking covers 8 Dec in today's pull). Close t-p11-0812orphan-0712 as lapsed.
- **P11 next 30 (9 Dec–7 Jan): 17/30 = 56.7%, £3,843.85.** Yesterday 15/30, £3,843.85. The change is +2 n / £0 (12–13 Dec now inside the 9–14 Dec record). 8 Dec (open) left; 7 Jan (open) entered. PriceLabs 50% → 57% agrees.
  - Calendar: booked 9–13 Dec; **open 14–18 Dec (5 n, £1,030; min 3/3/3/2/2)**; booked 19–22 Dec; open 23–25 Dec (£763, exact-only); booked 26 Dec–2 Jan; open 3–7 Jan (£951).
- **P11 next 60: 17/60 = 28.3%, £3,843.85.**
- **Pace:** kpi_pack `pace_30` now shows 17 n / £3,843.85 vs STLY 10 n / £1,845.60 = **+7 n / +108.3%** (90 days: the same). This is new today. The whole STLY is 2 Airbnb stays made 9 Dec 2025 (11–15 Dec £468.00; 26 Dec–1 Jan £1,377.60). 9 Dec 2025 (10:43) is **P11's first booking in Smoobu**, so stays booked before then are not in the data. **STLY is incomplete, and the pace is not a like-for-like comparison.**
- **Class: Soft** (56.7% < 60%). The rules also give Compressed on pace (+108%), but that input is incomplete, so pace is not used. P11 would cross 60% at 18/30.

### P12 Mile End: both views; Smoobu since 8 Dec
**Smoobu on P12 since 8 Dec 07:05Z:**
- **No reservation or block record changed.** The "Blocked channel" record 14 Dec 2026–29 Jun 2029 is still `cancellation`, modified 3 Dec 18:55:26.
- **No availability or minimum-stay change** in the next 60.
- Prices: 15–27 Dec £3,611 → £3,621. 24 Dec 291 → 276 (engine 15-day step); 25 Dec 288 → 310.
- Reyhan added a **25 Dec +9% min 3** override at 00:19:55Z on 9 Dec (`get_user_logs`). This is a new P12 edit after the policy handback date: **confirm or revert** (a-p12-handback-0412).
- **P12 is still open for sale 15–27 Dec and from 6 Jan in Smoobu. Handback status: unconfirmed, day 6.** Airbnb closure NOT CHECKED.

| View | Next 30 (9 Dec–7 Jan) | Next 60 (9 Dec–6 Feb) | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (policy: last night 13 Dec)** | **5/5 = 100%, £945.14** | 5/5, £945.14 | stays 9–13 Dec: **5 n / £945.14 vs 5 n / £790.56 = 0 n / +£154.58 / +19.6%** | n/a (no managed nights after 13 Dec) |
| **Continuing unit** | **15/30 = 50.0%, £2,987.24** | **15/60 = 25.0%, £2,987.24** | 15 n / £2,987.24 vs 26 n / £5,189.89 = **−11 n / −£2,202.65 / −42.4%** | 15 n / £2,987.24 vs 52 n / £8,652.09 = **−37 n / −£5,664.85 / −65.5%** |

- Sources: handback-aware pace from `rm.metrics.on_the_books` on `data/snapshots/2026-12-09/reservations.csv`. Continuing pace equals kpi_pack `pace_30` / `pace_90`.
- The change vs yesterday is the window roll only. 8 Dec (booked, £189.03) left. STLY lost 8 Dec 2025 (£98.28): £888.84 → £790.56. PriceLabs 53% → 50% matches the continuing view.
- **Class:** handback-aware **Compressed** (100%, on 5 nights). Continuing **Soft** (50.0% < 60%; pace −42.4%).

### Forward occupancy (Smoobu, handback-aware per policy)
**Booked next 30 (9 Dec–7 Jan): 114 of 211 non-blocked nights = 54.0%, £31,250.24 room revenue.** Yesterday 100/190 = 52.6%, £28,004.60.
**Booked next 60 (9 Dec–6 Feb): 135/391 = 34.5%, £35,761.15.** Yesterday 113/370 = 30.5%, £31,242.72.
**Continuing view (P12 inventory after 13 Dec counted, all else equal):**
- **Next 30: 124/236 = 52.5%, £33,292.34.** Yesterday 110/214 = 51.4%, £30,046.70.
- **Next 60: 145/446 = 32.5%, £37,803.25.** Yesterday 123/424 = 29.0%, £33,284.82.

**Excluded:**
- Policy blocks: P02, P03 and P07 fully; **P06 from 4 Jan only** (the Smoobu block now starts there).
- Handed back: P08, P09 and P10 fully; P12 after 13 Dec (policy view only); P01 after 20 Dec.
- P01 blocks to 20 Dec. P01 has no inventory in either window.

**Reconciliation, handback-aware next 30 (100/190 → 114/211):**
- 8 Dec leaves: −3 booked (P06 £237.15, P12 £189.03, P20 £186.78 = £612.96) and −7 inventory (those 3 plus P04, P05, P11 and P14, which were open).
- 7 Jan enters: 0 booked, +6 inventory (P04, P05, P11, P13, P14 and P20, all open).
- Night-by-night diff of 9 Dec–6 Jan:
  - **P06 13 Dec–3 Jan, blocked → inventory (+22): 15 booked (17–23 Dec +£1,773.60; 27 Dec–3 Jan +£2,085.00) and 7 open (13–16 Dec, 24–26 Dec).**
  - **P11 12–13 Dec, open → booked (+2 n, £0).** The £502.80 is now spread over 5 nights instead of 3.
- 100 − 3 + 15 + 2 = **114**. 190 − 7 + 22 + 6 = **211**. £28,004.60 − £612.96 + £3,858.60 + £0 = **£31,250.24** (exact).

**Next 60, handback-aware (113/370 → 135/391):** the same leaves and changes, plus the following:
- **P20 31 Jan–5 Feb, open → booked (+6 n / +£836.02)**.
- 6 Feb enters with **P05 booked (£297.43, the 6–11 Feb stay)**, **P20 booked (£139.34)** and 4 open units.
- 113 − 3 + 15 + 2 + 6 + 2 = **135**. 370 − 7 + 22 + 6 = **391**. £31,242.72 − £612.96 + £3,858.60 + £975.36 + £297.43 = **£35,761.15** (exact).

**Continuing:**
- Next 30: 110 − 3 + 15 + 2 = **124**. Inventory 214 − 7 + 22 + 7 (P12 7 Jan, open, also enters) = **236**. £30,046.70 − £612.96 + £3,858.60 = **£33,292.34** (exact).
- Next 60: 123 − 3 + 15 + 2 + 6 + 2 = **145**. Inventory 424 − 7 + 22 + 7 = **446**. £33,284.82 − £612.96 + £3,858.60 + £975.36 + £297.43 = **£37,803.25** (exact).
- **Continuing − handback-aware = P12 only:** +10 booked / +25 inventory / +£2,042.10 in the next 30; +10 / +55 / +£2,042.10 in the next 60.

**kpi_pack `forward_occ_30` is PriceLabs-based**, with blocks in some denominators (P04 62.1%, P05 72.4%, P06 58.6%, P11 55.2%, P12 100%, P13 51.7%, P20 62.1%). Smoobu is the truth.

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 |
| P04 | 18/30 / £2,238.00 | 18/60 | 30.0% | £2,238.00 |
| P05 | 22/30 / £12,411.82 | 36/60 | 60.0% | £15,947.37 |
| **P06** | **18/26 / £4,570.05** | 18/26 | 69.2% | £4,570.05 (block from 4 Jan) |
| P11 | 17/30 / £3,843.85 | 17/60 | 28.3% | £3,843.85 |
| P12 | 5/5 / £945.14 (continuing 15/30 / £2,987.24) | 5/5 (continuing 15/60) | 100% (25.0%) | £945.14 (£2,987.24) |
| P13 | 15/30 / £3,075.69 | 15/60 | 25.0% | £3,075.69 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| **P20** | 19/30 / £4,165.69 | **26/60** | **43.3%** | **£5,141.05** |
| **Total** | **114/211 = 54.0% / £31,250.24** (continuing 124/236 = 52.5% / £33,292.34) | **135/391** (145/446) | **34.5%** (32.5%) | **£35,761.15** (£37,803.25) |

### Nights that lapsed unsold
**8 Dec (last night): 4 unit-nights unsold.** Values are list prices at 8 Dec 07:05Z, not lost revenue.
- **P04 £119**. Reyhan cut 8–9 Dec to min 2 at 17:16:33Z, but it did not sell.
- **P05 £407** (orphan).
- **P11 £173** (orphan, day 2).
- **P14 £565** (special setup).
- P06, P12 and P20 were booked. Unmapped: EW13 and EW19 booked; Scott Ellis blocked.

**Tonight (9 Dec), open at 07:05Z: 3 unit-nights, 2 of them orphans.**
- **P04 £124** (min 2; single night before the 10 Dec arrival): orphan.
- **P13 £150 / £162** (twins, min 2; single night after the 7–8 Dec block, before the 10 Dec arrival): **orphan, day 8. It lapses tonight.**
- **P14 £565** (min 3; special setup).
- Every other unit with inventory is booked tonight (P05, P06, P11, P12, P20). Unmapped: SEG blocked; EW13 and EW19 booked.

### 7-day pickup, net of cancellations
- **Window:** bookings made 3–9 Dec to 07:05Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`). Cancellations are dated by `modifiedAt`. Mapped units only.
- **Gross made: 8 bookings / 58 n / £12,106.94**, all confirmed. **Cancelled in window: 1 / 5 n / £863.61** (P11 9–14 Dec, cancelled 6 Dec).
- **Net, continuing: +53 n / +£11,243.33.** Yesterday +29 / +£6,409.37.
- **Net, handback-aware: +43 n / +£9,201.23.** Yesterday +19 / +£4,367.27. This view excludes the P12 28 Dec–6 Jan stay (9 n / £1,853.07) and the 14 Dec night of the 7–15 Dec stay (1 n / £189.03).
- **Reconciliation.** Re-reading yesterday's window (2–8 Dec) today gives +53 / +£11,243.33, not +29 / +£6,409.37. Three bookings were made on 8 Dec after yesterday's 07:05Z pull: P20 +7 / +£975.36, P06 +7 / +£1,773.60 and P06 +8 / +£2,085.00. The P11 extension adds +2 n at £0. 2 Dec leaves (no booking made that day); 9 Dec to 07:05Z adds nothing.
  - Continuing: 29 + 22 + 2 = **+53**; £6,409.37 + £4,833.96 = **£11,243.33** (exact).
  - Handback-aware: 19 + 22 + 2 = **+43**; £4,367.27 + £4,833.96 = **£9,201.23** (exact).
- **P05 29 Jan–2 Feb extension (memo):** this extension is not counted by the `created-at` method (made 1 Nov). By its modification date (6 Dec, still in window) it is +1 n / +£260.86. With it: +54 / +£11,504.19 continuing and +44 / +£9,462.09 handback-aware.

| Ref | Made 3–9 Dec (n / £) | Cancelled in window | Net n / £ |
|---|---|---|---|
| P05 | 14 / £3,404.88 (12–21 Jan £1,917.74; 6–11 Feb £1,487.14) | — | +14 / +£3,404.88 (memo +1 / +£260.86) |
| **P06** | **15 / £3,858.60** (17–24 Dec £1,773.60; 27 Dec–4 Jan £2,085.00) | — | **+15 / +£3,858.60** |
| P11 | 5 / £502.80 (9–14 Dec; was 3 n) | 5 / £863.61 (9–14 Dec) | **0 / −£360.81** (yesterday −2 / −£360.81) |
| P12 | 17 / £3,365.30 | — | +17 / +£3,365.30 continuing; +7 / +£1,323.20 handback-aware |
| **P20** | **7 / £975.36** (31 Jan–7 Feb) | — | **+7 / +£975.36** |
| P01, P02, P04, P07, P08, P09, P10, P13, P14 | 0 | — | 0 |

- kpi_pack `pickup_7d` (gross, confirmed, no netting) agrees on the made side: P05 2 / 14 / £3,404.88; P06 2 / 15 / £3,858.60; P11 1 / 5 / £502.80; P12 2 / 17 / £3,365.30; P20 1 / 7 / £975.36.

### Pace vs STLY, other units
- **P01, P04, P05, P06, P13, P14 and P20: UNKNOWN: no STLY.** There is no Smoobu booking made on or before 9 Dec 2025 for the STLY window. Earliest Smoobu bookings: P13 11 Dec 2025, P05 16 Feb 2026, P06 28 Apr 2026, P01 17 May 2026, P04 20 Oct 2026 (import), P20 10 Oct 2026.
- **P11: STLY incomplete** (see above).
- OTB next 30 (Smoobu = kpi_pack `pace_30` otb): P04 18 n / £2,238.00; P05 22 / £12,411.82; P06 18 / £4,570.05; P11 17 / £3,843.85; P13 15 / £3,075.69; P20 19 / £4,165.69.
- kpi_pack `pace_90` otb: P05 40 n / £17,137.08; P20 26 / £5,141.05.
- P02: kpi_pack shows 0 vs STLY 18 n / £2,012.21 (30) and 43 n / £4,542.92 (90). P02 is blocked on purpose and is not assessed.

### 18 Oct base rises: running effect, recomputed with the two P06 stays and the P11 change
**Method (unchanged):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room revenue is `total_gbp`, from the live pull.
- **P06 17–24 Dec (+7 n / +£1,773.60) and 27 Dec–4 Jan (+8 n / +£2,085.00)** were made 8 Dec, after the rise. Both fall on nights that were blocked until 8 Dec 18:12, so they count in "all stays" but **not in like-for-like** (same treatment as the 5 earlier P06 reopened-night stays). They were also sold after Reyhan's +15% override (17:13Z), so they are not a clean base-rise read.
- **P11 9–14 Dec**: the record now holds 5 n instead of 3 for the same £502.80, so **+2 n / £0**.

**Results:**
- **Raised group (P01, P05, P06, P09, P11, P12), all stays including P06 reopened nights and both P12 post-handback stays: +82 n / +£19,791.98.** Yesterday +65 / +£15,933.38. The change is P06 +15 n / +£3,858.60 and P11 +2 n / £0.
  - Made: 42 stays / 182 n / £39,882.46. Cancelled: 19 / 100 n / £20,090.48.
- **Like-for-like (excluding the 7 P06 stays on reopened nights, 34 n / £7,955.67):**
  - **Handback-aware: +38 n / +£9,794.21.** Yesterday +36 / +£9,794.21. The only change is P11, +2 n at £0.
  - **Continuing: +48 n / +£11,836.31.** Yesterday +46 / +£11,836.31.

| Unit | Net since 18 Oct | Yesterday | Treatment |
|---|---|---|---|
| P01 | 0 / £0 | 0 / £0 | One stay made and cancelled (3 n / £720.90). No inventory: blocked to 20 Dec, handback after. |
| P05 | +27 / +£8,580.95 | same | Made 6 / 31 n / £9,800.93; cancelled 1 / 4 n / £1,219.98. |
| **P06** | **+40 / +£9,301.44** (like-for-like **+6 / +£1,345.77**, unchanged) | +25 / +£5,442.84 | Made 9 stays / 40 n / £9,301.44, none cancelled. 7 stays on reopened nights (34 n / £7,955.67) are excluded from like-for-like. The two new stays paid £253.37/n and £260.63/n: 73.4% and 54.3% of the 8 Dec snapshot price. |
| P09 | −3 / −£244.70 | same | Handed back 26 Nov; frozen. |
| **P11** | **−3 / −£1,527.55** | −5 / −£1,527.55 | Made 12 / 43 n / £7,464.59; cancelled 8 / 46 n / £8,992.14. The +2 n come at £0 (amount unconfirmed, see P11). |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | same | No change. |

- **Comparison groups:**
  - **P04 +57 n / +£7,094.93** (unchanged; `total_gbp`). Counting import-batch stays without basePrice as £0 gives +£4,607.53.
  - P13 +24 n / +£4,219.45 (unchanged). **Not a comparison:** its base was raised 2 Dec.
  - Unraised (P02, P08, P10, P14, P20): **+62 n / +£11,559.73** (yesterday +55 / +£10,584.37; P20 +7 / +£975.36).
- Caveats as before: markup changes, stacked promotions, the Airbnb 0.9 / 0.85 layers, Reyhan's overrides (now including P06 +15%), P06 reopenings, and only 1–22 bookings per unit.

### Per-property table
**Column sources:**
- Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (9 Nov–8 Dec).
- Fwd occ30: Smoobu 9 Dec 07:05Z, 9 Dec–7 Jan, non-blocked nights, handback-aware. kpi_pack `market_occ_30` is in brackets.
- Pace30: as above.
- Pickup 7d: bookings made 3–9 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 70.0% | £152.13 | £106.49 | no non-blocked night (block to 20 Dec, handback after) (38%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (48%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (53%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 66.7%† | £129.22† | £86.15† | 60.0% 18/30 (27%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P05 | St John's Wood | 70.0% | £504.69 | £353.28 | 73.3% 22/30 (49%); next 60 60.0% | UNKNOWN: no STLY | +14 / +£3,404.88 | Unclassifiable (60–85%, no STLY) |
| **P06** | Marylebone | 63.3% | £206.66 | £130.89 | **69.2% 18/26 non-blocked** (47%) | UNKNOWN: no STLY | **+15 / +£3,858.60** | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (28%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 16.7% | £129.41 | £21.57 | handed back (50%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 53.3% | £104.19 | £55.57 | handed back (40%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 33.3% | £105.96 | £35.32 | handed back (33%) | — | 0 | Not classified: handed back |
| P11 | Camden | 53.3% | £197.22 | £105.18 | **56.7% 17/30** (45%) | +7 n / +£1,998.25 / +108.3% (STLY incomplete; not used) | 0 / −£360.81 | **Soft** (fwd < 60%) |
| P12 | Mile End | 63.3% | £196.91 | £124.71 | **100% 5/5 to handback; continuing 50.0% 15/30** (41%) | **0 n / +£154.58 / +19.6% handback-aware; continuing −11 n / −£2,202.65 / −42.4%** | +7 / +£1,323.20 handback-aware; +17 / +£3,365.30 continuing | **Compressed (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 70.0% | £136.77 | £95.74 | 50.0% 15/30 (45%) | UNKNOWN: no STLY | 0 | **Soft** (fwd < 60%) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (43%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 66.7% | £197.68 | £131.78 | 63.3% 19/30 (37%); next 60 43.3% | UNKNOWN: no STLY | **+7 / +£975.36** | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 1 (P12); On track 0; Soft 3 (P11, P13, P14); Unclassifiable 10 (P01, P04, P05, P06, P20, P15–P19); Not classified 6 (P02, P03 and P07 policy blocks; P08, P09 and P10 handed back). **No class changes.**
- P06 moved 4/5 (80.0%) → 18/26 (69.2%): the block release added 22 inventory nights and 15 bookings.
- P13 15/29 → 15/30 (the 8 Dec block left). P20 20/30 → 19/30 (8 Dec booked left).

**Last 365 nights** (kpi_pack `last365`, 9 Dec 2025–8 Dec 2026). Only P06, P12 and P20 changed since yesterday.

| Ref | Occ | ADR | RevPAR | Revenue |
|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 |
| P02 | 77.3% | £129.92 | £100.38 | £36,638.37 |
| P05 | 64.4% | £383.74 | £247.07 | £90,179.57 |
| P06 | 41.9% | £232.78 | £97.58 | £35,615.62 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 |
| P11 | 83.3% | £175.08 | £145.82 | £53,222.96 |
| P12 | 79.2% | £194.72 | £154.17 | £56,273.23 |
| P13 | 84.7% | £156.74 | £132.69 | £48,431.92 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 11.5% | £181.17 | £20.85 | £7,609.32 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings, last 365). Changed since yesterday:
- **P06:** 37 → 39 bookings; lead 12 d, stay 4 n; Airbnb 73.8% / Booking.com 26.2%.
- **P20:** 11 → 12; lead 9 d, stay 7 n; Airbnb 100%.
- **P12:** 76 → 75 (a Dec-2025 booking left); lead 29 d, stay 4 n; Booking.com 89.4% / Airbnb 10.6%.

Unchanged (bookings, median lead, median stay, channel share):
- P01: 20, 15 d, 5 n (Airbnb 79.9 / Website 13.3 / Booking.com 6.8%).
- P02: 67, 37 d, 4 n (Airbnb 55.0 / Booking.com 41.8 / Direct 3.2%).
- P04: 10, 13 d, 4 n (Airbnb 82.0 / Booking.com 18.0%).
- P05: 64, 44 d, 4 n (Airbnb 100%).
- P07: 5, 3 d, 4 n (Airbnb 100%).
- P08: 22, 15 d, 6 n (Airbnb 77.3 / Booking.com 22.7%).
- P09: 25, 18 d, 5 n (Airbnb 57.3 / Booking.com 41.2 / Direct 1.5%).
- P10: 22, 12 d, 5 n (Airbnb 69.3 / Booking.com 27.6 / Website 3.1%).
- P11: 74, 26 d, 4 n (Booking.com 54.7 / Airbnb 43.4 / Agoda 1.9%).
- P13: 86, 22 d, 3 n (Booking.com 52.1 / Airbnb 47.0 / Agoda 0.9%).
- P14: 1, 57 d, 10 n (Airbnb 100%).

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 9 Dec 07:05Z. P13 is read as one calendar.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.

**Result: 2 orphan nights in the next 30 (yesterday 5), both tonight; 0 in days 31–60. Same in both P12 views.**

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| **P04** | **9 Dec (tonight)** | £124, min 2 | **ORPHAN.** Single night before the 10 Dec arrival. 8 Dec lapsed even after the min was cut to 2. |
| **P13** | **9 Dec (tonight)** | £150 / £162 (twins), min 2 | **ORPHAN, day 8; lapses tonight.** |
| P04 | 13–15 Dec | £454, min 2 (was 3) | Sellable. Reyhan set min 2 at 17:16:39Z on 8 Dec (see notes). |
| P05 | 13–14 Dec | £843, min 2 | Exact 2-night run. |
| P05 | 21 Dec; 29 Dec | £1,995; £2,429, min 1 | Bookable single nights. |
| **P06** | 12–16 Dec (5 n) | £1,877, min 4/4/2/2/2 | Sellable. |
| **P06** | **24–26 Dec (3 n)** | £1,389, min 3/2/2 | **Exact-only** (new run, created by the two new stays). |
| P11 | 23–25 Dec | £763, min 3/2/2 | Exact-only. |
| P20 | 26 Dec | £580, min 1 | Bookable single night. |
| P05 | 2–5 Feb | £1,699, min 4/3/2/2 | Exact-only (days 31–60). |
| P12 (continuing) | 15–27 Dec (13 n); 6 Jan–6 Feb | £3,621, min 3 (26–27 Dec min 2); £197–£226 | Not orphans. |

- **Lapsed overnight:** P04 8 Dec, P05 8 Dec and P11 8 Dec (all unsold).

### Gaps to fill (open nights next 30, 9 Dec–7 Jan, Smoobu 9 Dec 07:05Z): 97 nights handback-aware (112 continuing)
- **P13 (15):** 9 Dec (£150 / £162, orphan, tonight); 13–21 Dec (9 n, £1,801 / £1,944, min 2); 3–7 Jan (£856 / £1,055, min 3).
- **P11 (13):** **14–18 Dec (5 n, £1,030)**; 23–25 Dec (£763, exact-only); 3–7 Jan (£951).
- **P04 (12):** 9 Dec (£124, orphan, tonight); 13–15 Dec (£454); 20–23 Dec (£655); 4–7 Jan (£652).
- **P20 (11):** 14–18 Dec (£1,467, min 3/3/3/2/2); 26 Dec (£580, min 1); 3–7 Jan (£1,248).
- **P05 (8):** 13–14 Dec (£843); 21 Dec (£1,995, min 1); 29 Dec (£2,429, min 1); 4–7 Jan (£1,692).
- **P06 (8, new):** 12–16 Dec (5 n, £1,877); 24–26 Dec (£1,389, exact-only).
- **P14 (30):** every night at £565 (special setup; numbers only).
- **P12:** 0 handback-aware. **Continuing adds 15:** 15–27 Dec (£3,621) and 6–7 Jan (£442).
- **Check:** 15 + 13 + 12 + 11 + 8 + 8 + 30 + 0 = **97 = 211 − 114**. Continuing: 97 + 15 = **112 = 236 − 124**.

### Eagle Wharf 19 / 13 and Scott Ellis (apartment level, unmapped, NOT in portfolio KPIs)
No record changed on any of the three since 8 Dec 07:05Z. Moves are the window roll only.
- **Scott Ellis (3588993): next 30, 8 booked / 4 blocked / 18 open.** Yesterday 8 / 5 / 17: the blocked 8 Dec left and 8 Jan entered open. The block record still runs to 13 Dec. **NYE still unsold:** 29–31 Dec at £622 / £583 / £612, min 4.
- **EW13 (3593000): 11 / 0 / 19** (8 Dec booked left). Open 15–28 Dec.
- **EW19 (3593001): 12 / 0 / 18.** Open 13–21 Dec. **NYE still unsold:** 30 Dec–2 Jan at £326 / £356 / £285 / £265, min 4.

### Notes for Corentin (confirm, not new proposals)
1. **P06 13 Dec–3 Jan reopened (block moved to 4 Jan at 8 Dec 18:12).** Was this intended? `policy.json` lists P06 as blocked on purpose with no dates, so this report counts the reopened nights as inventory. Reyhan's +15% override (12 Dec–3 Jan) and min stays were set at 17:13Z, before the block moved.
2. **P04 minimum stay 2 on 8–9 Dec and 13–15 Dec** (Reyhan, 8 Dec 17:16Z). This conflicts with `policy.json` P04 (24 Oct): "never open for fewer than 3". **Confirm or revert.**
3. **P12: is it still ours after 13 Dec? (day 6).** Reyhan added 25 Dec +9% min 3 at 00:19Z on 9 Dec. P12 is open 15–27 Dec and from 6 Jan. **Confirm or revert.**
4. **P11 9–14 Dec:** was the extension paid? Smoobu still shows £502.80 for 5 nights.
5. **P13 7–8 Dec block** stranded 9 Dec for 8 days; it lapses tonight.

Data gaps:
- **P06 new stays:** the Smoobu prices live at booking (21:58Z / 22:13Z on 8 Dec) are NOT CHECKED: no snapshot or push record exists between 06:48:59Z on 8 Dec and 00:22:05Z on 9 Dec. Also NOT CHECKED: the Booking.com rate plan and promotions on 17–24 Dec, and the source of the Airbnb 0.9 / 0.85 layers. The 35p fit on `booked_price` is an estimate. Booking.com commission 19.3% of room: Visibility Booster status on P06 NOT CHECKED.
- **P06 block move:** the author is NOT CHECKED (the Smoobu API carries no user). The cause of the 5–8 Jan −5% to −13% price move (blocked nights, no logged edit) is NOT CHECKED.
- **P11 9–14 Dec:** whether £502.80 is stale or the 2 nights were free is NOT CHECKED (needs the Booking.com extranet).
- **P20 refresh 8 Dec 17:16:41Z:** no P20 edit appears in `get_user_logs` for 8–9 Dec. A P04 edit was logged at 17:16:39Z and a P05 edit at 17:15:31Z. The cause of the P20 refresh is NOT CHECKED (pricelabs agent).
- **P12:** owner agreement and Airbnb closure from 13 Dec are NOT CHECKED.
- **STLY:** there is none for P01, P04, P05, P06, P13, P14 and P20, so pace is UNKNOWN. P11's STLY starts on its first Smoobu day (9 Dec 2025) and is incomplete. P02 has STLY but is blocked on purpose.
- **Lapsed-night values** are Smoobu list prices, not lost revenue.
- **Smoobu pagination:** the full pull missed 1 record and duplicated 1 id; month pulls recovered it. Live rows reconcile with the CSV (734 vs 730; the 4 differences are Dec-2025-edge rows outside the windows).
- **P04 import batch** (no basePrice) affects P04 last30 and the base-rise comparison. P04 last365 is null in kpi_pack.
- **Missing from kpi_pack:**
  - P03 is not in Smoobu.
  - P08, P09 and P10 forward occupancy is null (handback).
  - P15–P19 are not mapped.
  - kpi_pack `missing` lists market, comps and channel_checks as empty.
  - The pack mixes P12 views: `forward_occ_30` 1.0 is handback-aware, while pace, pickup and booking_profile are continuing.
  - Its `pickup_7d` is gross and does not net cancellations.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded). Booking.com room revenue includes VAT.
- **PriceLabs connector:** 1 live read-only call (`get_user_logs`, listing, 8–9 Dec, P04 / P05 / P06 / P11 / P12 / P20). Other PriceLabs facts come from `data/snapshots/2026-12-08/raw/` and `data/snapshots/2026-12-09/raw/`.
