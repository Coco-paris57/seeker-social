## Occupancy & performance

**Portfolio, last 30 nights (8 Nov–7 Dec 2026), 14 units with Smoobu history:** 193 n, £37,962.24, occupancy 46.0%, ADR £196.70, RevPAR £90.39 (source: `reports/2026-12-08/kpi_pack.json` `portfolio_last30`). My night-by-night recount from the live Smoobu pull gives the same 193 n / £37,962.24. Revenue is room only (Smoobu basePrice; cleaning excluded). No P12 night in this window is after 13 Dec, so both P12 views give the same figure.
- **Reconciliation to yesterday (7 Nov–6 Dec, 199 n / £38,839.14):**
  - 7 Nov leaves: −9 booked (P01 £152.13, P04 £118.57, P05 £297.84, P06 £268.26, P09 £90.67, P10 £105.96, P11 £146.80, P12 £133.27, P13 £149.68 = £1,463.18).
  - 7 Dec enters: +3 booked (P11 £210.50, P12 £189.03, P20 £186.78 = £586.31). P04, P05, P06 and P14 lapsed unsold.
  - 199 − 9 + 3 = **193**. £38,839.14 − £1,463.18 + £586.31 = £37,962.27 against **£37,962.24** (3p proration rounding).

**Last 365 nights (8 Dec 2025–7 Dec 2026):** 2,304 n, £429,128.36, occupancy 48.6%, ADR £186.25, RevPAR £90.44 (kpi_pack `portfolio_last365`). Yesterday it was 2,302 n / £428,821.05.
- 7 Dec 2025 leaves: −1 n (P12 £279.00). 7 Dec 2026 enters: +3 n / £586.31.
- 2,302 − 1 + 3 = **2,304**. £428,821.05 − £279.00 + £586.31 = **£429,128.36** (exact).
- My recount is 2,343 n / £433,985.29. The difference is P04 (39 n / £4,856.93), which is null in the pack.

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` pulled **8 Dec 07:05:24Z**; GET `/api/rates` (25 Nov 2026–8 Feb 2027) in the same run. Guest, reference, party-size and id fields are dropped from the saved extract.
- Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ08/`.
- **Pagination fault, twelfth day.** The full pull returned 909 rows / 908 unique. Month pulls recovered the same 1 record as yesterday (P09 26–27 Jun 2026), outside every window.
- **Mapped rows:** 731 against **728** in `data/snapshots/2026-12-08/reservations.csv`. The 3 differences are the same Dec-2025-edge rows as yesterday (P02 1–3 Dec 2025 £141.40, P02 3–5 Dec 2025 £182.37, P12 30 Nov–4 Dec 2025 £557.83). 728 = 727 + the new P05 stay, which confirms the Dispatcher.
- Reservations and `/api/rates` agree on every unit-night in the next 60, in both P12 views (0 mismatches).
- **API schema note:** Smoobu now returns a `related` field on reservations (142 records, e.g. P13 3064856 ↔ 3090701) and an `id` per price element. These are format changes only; the diff ignores them.

### What changed overnight (7 Dec 07:05Z → 8 Dec 07:05Z)
Diffed by content key (apartment, created-at, channel, block flag), because yesterday's extract carries no usable ids.
- **Mapped units: 1 new booking, 0 content changes, 2 timestamp-only changes, 0 cancellations, 0 new blocks.**
  1. **NEW: P05 St John's Wood (Abbey Rd), Airbnb, 12–21 Jan 2027 (9 n).** Made **8 Dec 04:51**. Room **£1,917.74 = £213.08/n**; cleaning £195; commission £327.48. Detail below.
  2. P12 Booking.com 7–15 Dec: `modifiedAt` 6 Dec 17:34:50 → **7 Dec 13:17:48**. No other field changed (room £1,512.23, commission £249.33).
  3. P12 Booking.com 28 Dec–6 Jan: `modifiedAt` 3 Dec 19:14:23 → **7 Dec 08:12:30**. No other field changed (room £1,853.07, commission £300.46).
- **Unmapped:**
  1. **CHANGED (not new): Eagle Wharf 19, Airbnb, 23–30 Dec → 22–30 Dec.** Same record (created 6 Dec 11:25), modified **7 Dec 18:29:58**. Details below.
  2. Scott Ellis and Eagle Wharf 13: no record changed.
- **Counts:** Scott Ellis 3, Eagle Wharf 13 2, Eagle Wharf 19 2 live reservation/block records, unchanged, as the Dispatcher reported.

### P05: the new 12–21 Jan Airbnb stay
- **Paid:** room £1,917.74 / 9 n = **£213.08/n**. PriceLabs now shows 12–20 Jan booked, `ADR` 213.08, `booked_date` 8 Dec, `booked_price` = the 7 Dec prices below (`data/snapshots/2026-12-08/raw/prices_3166592.json`).
- **Comparator:** PriceLabs `price` = Smoobu price in the 7 Dec snapshot (PriceLabs refreshed 7 Dec 06:16:42Z, `data/snapshots/2026-12-07/raw/prices_3166592.json`; Smoobu `/api/rates` 7 Dec 07:05Z), all min 3: 358 / 362 / 369 / 384 / 391 / 357 / 350 / 350 / 356 = **£3,277 (£364.11/n)**. The booking (04:51) came before today's 06:48:48Z refresh, so these were the prices live at booking.

| Layer applied to £3,277 | Expected | Paid as share | Gap |
|---|---|---|---|
| None | £3,277.00 | 58.5% | −£1,359.26 |
| **Policy weekly 15% (7+ nights)** | **£2,785.45** | **68.8%** | **−£867.71 (−31.2%)** |
| × hidden Airbnb 0.9 (a-airbnb-rules, lead ≤ 56 days; this stay is booked 35 days out) | £2,506.91 | 76.5% | −£589.17 |
| × the unexplained 0.85 seen on the P05 1 Feb night | £2,130.87 | 90.0% | −£213.13 |
| × a further 0.9 | £1,917.78 | 100.0% | −£0.04 |

- **Fit (estimate):** price × 0.85 × 0.9 × 0.9 × 0.85 = £1,917.78, 4p from the paid £1,917.74. That is the same 0.9 × 0.9 × 0.85 pattern that fitted 6–11 Feb yesterday, on top of the policy weekly 15%. The Monthly 20% does not apply (9 nights). On a `user_price` basis (£3,079) no clean fit exists (weekly × 0.9 × 0.85 = £2,002.12, paid 95.8%).
- **Beyond the policy weekly 15%, the −£867.71 is unexplained by policy.** Sources of the 0.9, the 0.85 and the second 0.9: **NOT CHECKED** (channel agent).
- **P05 next 60 (8 Dec–5 Feb): 35/60 = 58.3%, £15,649.94.** Yesterday 26/60, £13,732.20. The change is +9 n / +£1,917.74 (the stay); 7 Dec (open) left and 5 Feb (open) entered. PriceLabs `listing_data` 43% → 58% agrees.
- **P05 next 30 (8 Dec–6 Jan): 22/30 = 73.3%, £12,411.82**, unchanged (7 Dec and 6 Jan both open).
- The stay leaves two 8-night open runs around it: 4–11 Jan (£436–£399, min 3) and 21–28 Jan (£411–£423, min 3). Neither is an orphan.

### Eagle Wharf 19 / 13 and Scott Ellis, apartment level, unmapped, NOT in portfolio KPIs
**Eagle Wharf 19 (Smoobu 3593001): the 23–30 Dec stay was changed to 22–30 Dec. It is the same record, not a new one.**
- Created 6 Dec 11:25 (unchanged); modified **7 Dec 18:29:58**. Arrival 23 Dec → **22 Dec**; departure 30 Dec unchanged. Now **8 nights (22–29 Dec)**.
- Amounts: room **£1,180.08 → £1,333.08 (+£153.00)**; extra-guest fee £210 → £240 (+£30, amount only); commission £238.71 → £267.08 (+£28.37); cleaning £150 unchanged. Stay now £166.64/n (was £168.58/n). PriceLabs `ADR` 166.64 and 22 Dec "Booked (Check-In)", `booked_date` 6 Dec, agree.
- The added night (22 Dec) pays **£153.00**. Its PriceLabs `price` = Smoobu price on 7 Dec (refresh 06:35:55Z) was **£195**, so 78.5%; after the policy weekly 15% (£165.75), 92.3%. The cause of the remaining gap is NOT CHECKED.
- **Next 30 (8 Dec–6 Jan): 13 booked / 0 blocked / 17 open.** Yesterday 13 / 0 / 17: 7 Dec (booked) left, 22 Dec moved open → booked, 6 Jan entered open. **Next 60: 13 / 0 / 47.**
  - Calendar: booked 8–12 Dec. Open 13–21 Dec (9 n, £203–£246). Booked 22–29 Dec. Open from 30 Dec.
  - **NYE is still unsold:** 30 Dec–2 Jan at £314 / £316 / £285 / £268, min 4 (yesterday £348 / £349 / £315 / £298).

**Eagle Wharf 13 (3593000): no record changed.**
- **Next 30: 12 booked / 0 blocked / 18 open.** Yesterday 12 / 0 / 18. **Next 60: 12 / 0 / 48.**
- The 7 Dec orphan (£186) lapsed unsold. Booked 8–14 Dec. Open 15–28 Dec (14 n, £206–£299; 28 Dec min 6). Booked 29 Dec–2 Jan. Open from 3 Jan.

**Scott Ellis Gardens (3588993), kept separate: no record changed.**
- The block record is still 22 Nov–13 Dec (last modified 6 Dec 11:32:10), so 8–12 Dec are blocked. **Reason and author NOT CHECKED.**
- Live reservations are unchanged: Airbnb 21–26 Dec (room £1,481.76) and Airbnb 26–29 Dec (room £1,180.80).
- **Next 30: 8 booked / 5 blocked / 17 open.** Yesterday 8 / 6 / 16. **Next 60: 8 / 5 / 47.**
  - PriceLabs `listing_data` 47% → 43% is (8 + 5)/30 = 43.3%. It is the window roll (the blocked 7 Dec left), **not a block change**.
- Open runs: 13–20 Dec (8 n, £300–£403); **29–31 Dec at £630 / £602 / £603, min 4: NYE still unsold** (yesterday £620 / £615 / £615); 1–2 Jan £486 / £452.

### P04 Barking 9 Dec: not a block, an orphan
- **Smoobu:** 9 Dec is **available, £118, min 3**. No P04 reservation or block record covers it, and no P04 record changed overnight. **It is not a Smoobu block.**
- **PriceLabs** (`data/snapshots/2026-12-08/raw/prices_3562176.json`, and a live read-only `get_listing_prices` 9–10 Dec, refreshed 06:49:08Z): `unbookable: 1`, `booking_status` empty, `demand_desc` "Low Demand" (booked nights read "Unavailable"). PriceLabs puts the same flag on P13 9 Dec, a known 1-night orphan, on both 7 and 8 Dec.
- **Why:** 8–9 Dec is a 2-night open run before the 10 Dec Airbnb arrival, under a 3-night minimum. Yesterday 7–9 Dec was an exact 3-night run; 7 Dec lapsed, so **8–9 Dec is now an orphan (new)**.
- PriceLabs `price` for 9 Dec moved 145 → 118 while `user_price` is 142. Why: NOT CHECKED (pricelabs agent).

### P11 Camden
- **8 Dec (tonight) is an orphan, day 2: £173, min 3.** It lapses tonight unsold.
- **P11 next 30 (8 Dec–6 Jan): 15/30 = 50.0%, £3,843.85.** Yesterday 16/30, £4,054.35. The change is the 7 Dec booked night leaving (−1, −£210.50); 6 Jan entered open. PriceLabs `listing_data` 43% → 50% now includes the 9–12 Dec rebook, which agrees with Smoobu.
  - Calendar: open 8 Dec; booked 9–11 Dec; **open 12–18 Dec (7 n, £1,430; min 3 / 3 / 3 / 3 / 3 / 2 / 2; darts 14–18 Dec £176 / £179 / £185 / £198 / £240)**; booked 19–22 Dec; open 23–25 Dec (£770, exact-only); booked 26 Dec–2 Jan; open from 3 Jan.
- **P11 next 60 (8 Dec–5 Feb): 15/60 = 25.0%, £3,843.85.**
- **Class: Soft** (50.0% < 60%). Pace UNKNOWN (no STLY).

### P12 Mile End: both views; Smoobu changes since 7 Dec
**Smoobu on P12 since 7 Dec 07:05Z:** only `modifiedAt` changed, on the 7–15 Dec stay (→ 7 Dec 13:17:48) and the 28 Dec–6 Jan stay (→ 7 Dec 08:12:30). Dates, amounts and commissions are the same. **What triggered them is NOT CHECKED.**
- The handback "Blocked channel" record (14 Dec 2026–29 Jun 2029) is still `cancellation`, last modified 3 Dec 18:55:26.
- Availability and min stays: unchanged on every night in the next 60.
- Prices: **15–27 Dec £3,705 → £3,611 (−£94)**. Biggest moves 23 Dec £304 → £277, 21 Dec £285 → £272, 24 Dec £305 → £291; 7 Jan £207 → £218.
- **P12 is still open for sale 15–27 Dec and from 6 Jan in Smoobu. Handback status: unconfirmed, day 5** (a-p12-handback-0412). Airbnb closure NOT CHECKED (no per-channel closure in the Smoobu API).

| View | Next 30 (8 Dec–6 Jan) | Next 60 (8 Dec–5 Feb) | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (policy: last night 13 Dec)** | **6/6 = 100%, £1,134.17** | 6/6, £1,134.17 | stays 8–13 Dec: **6 n / £1,134.17 vs 6 n / £888.84 = 0 n / +£245.33 / +27.6%** | n/a (no managed nights after 13 Dec) |
| **Continuing unit** | **16/30 = 53.3%, £3,176.27** | **16/60 = 26.7%, £3,176.27** | 16 n / £3,176.27 vs 27 n / £5,288.17 = **−11 n / −£2,111.90 / −39.9%** | 16 n / £3,176.27 vs 53 n / £8,750.37 = **−37 n / −£5,574.10 / −63.7%** |

- Sources: handback-aware pace from `rm.metrics.on_the_books` on `data/snapshots/2026-12-08/reservations.csv`; continuing pace equals kpi_pack `pace_30` / `pace_90`.
- Change vs yesterday is the window roll only: 7 Dec (booked, £189.03) left; STLY lost 7 Dec 2025 (£279.00), so the handback-aware STLY went 7 n / £1,167.84 → 6 n / £888.84. Continuing: 6 Jan entered open.
- **Class:** handback-aware **Compressed** (forward 100%, on 6 nights). Continuing **Soft** (53.3% < 60%; pace −39.9%).

### Forward occupancy (Smoobu, handback-aware per policy)
**Booked next 30 (8 Dec–6 Jan): 100 of 190 non-blocked nights = 52.6%, £28,004.60 room revenue.** Yesterday 103/191 = 53.9%, £28,590.91.
**Booked next 60 (8 Dec–5 Feb): 113/370 = 30.5%, £31,242.72.** Yesterday 107/371 = 28.8%, £29,911.29.
**Continuing view (P12 inventory after 13 Dec counted, all else equal):**
- **Next 30: 110/214 = 51.4%, £30,046.70.** Yesterday 113/214 = 52.8%, £30,633.01.
- **Next 60: 123/424 = 29.0%, £33,284.82.** Yesterday 117/424 = 27.6%, £31,953.39.

**Excluded:** policy blocks P02, P03, P07; handed back P08, P09, P10 fully, P12 after 13 Dec (policy view), P01 after 20 Dec; blocks P01 to 20 Dec (no inventory in either window), P06 from 13 Dec, P13 8 Dec.

**Reconciliation, handback-aware next 30 (103/191 → 100/190):**
- 7 Dec leaves: −3 booked (P11 £210.50, P12 £189.03, P20 £186.78 = £586.31) and −7 inventory (those 3 plus P04, P05, P06, P14, open).
- 6 Jan enters: 0 booked, +6 inventory (P04, P05, P11, P13, P14, P20, all open).
- Night-by-night diff of 8 Dec–5 Jan against yesterday: **no status or value change.** (The new P05 stay starts 12 Jan.)
- 103 − 3 = **100**. 191 − 7 + 6 = **190**. £28,590.91 − £586.31 = **£28,004.60** (exact).

**Next 60, handback-aware (107/371 → 113/370):** the same leaves, plus **P05 12–20 Jan, open → booked (+9 n / +£1,917.74)**. 5 Feb enters with +6 open.
- 107 − 3 + 9 = **113**. 371 − 7 + 6 = **370**. £29,911.29 − £586.31 + £1,917.74 = **£31,242.72** (exact).

**Continuing:**
- Next 30: 113 − 3 = **110**. Inventory 214 − 7 + 7 (P12 6 Jan open also enters) = **214**. £30,633.01 − £586.31 = **£30,046.70** (exact).
- Next 60: 117 − 3 + 9 = **123**. Inventory 424 − 7 + 7 = **424**. £31,953.39 − £586.31 + £1,917.74 = **£33,284.82** (exact).
- **Continuing − handback-aware = P12 only:** +10 booked / +24 inventory / +£2,042.10 in the next 30; +10 / +54 / +£2,042.10 in the next 60.

**kpi_pack `forward_occ_30` is PriceLabs-based** with blocks in some denominators (P04 62.1%, P05 75.9%, P06 10.3%, P11 51.7%, P12 100%, P13 51.7%, P20 65.5%). Smoobu is the truth.

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 |
| P04 | 18/30 / £2,238.00 | 18/60 | 30.0% | £2,238.00 |
| **P05** | 22/30 / £12,411.82 | **35/60** | **58.3%** | **£15,649.94 (incl. 12–21 Jan)** |
| P06 | 4/5 / £948.60 | 4/5 | 80.0% | £948.60 (block from 13 Dec) |
| P11 | 15/30 / £3,843.85 | 15/60 | 25.0% | £3,843.85 |
| P12 | 6/6 / £1,134.17 (continuing 16/30 / £3,176.27) | 6/6 (continuing 16/60) | 100% (26.7%) | £1,134.17 (£3,176.27) |
| P13 | 15/29 / £3,075.69 | 15/59 | 25.4% | £3,075.69 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| P20 | 20/30 / £4,352.47 | 20/60 | 33.3% | £4,352.47 |
| **Total** | **100/190 = 52.6% / £28,004.60** (continuing 110/214 = 51.4% / £30,046.70) | **113/370** (123/424) | **30.5%** (29.0%) | **£31,242.72** (£33,284.82) |

### Nights that lapsed unsold
**7 Dec (last night): 4 unit-nights unsold** (list prices at 7 Dec 07:05Z, not lost revenue): **P04 £147** (min 3; its lapse broke the exact 7–9 Dec run and stranded 8–9 Dec), **P05 £429** (min 2; stranded 8 Dec), **P06 £269** (orphan, as forecast), **P14 £565** (special setup). Unmapped: EW13 7 Dec £186 (orphan).

**Tonight (8 Dec), open at 07:05Z: 4 unit-nights, 3 of them orphans that cannot sell under their minimum stay.**
- **P04 £119** (min 3; 8–9 Dec is a 2-night run): orphan.
- **P05 £407** (min 2; single night): orphan, new.
- **P11 £173** (min 3; single night): orphan, day 2.
- **P14 £565** (min 3; special setup).
- Every other unit with inventory is booked tonight in both P12 views (P06, P12, P20 booked; P13 blocked). Unmapped: EW13 and EW19 booked; Scott Ellis blocked.

### 7-day pickup, net of cancellations
- **Window:** bookings made 2–8 Dec to 07:05Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`). Cancellations dated by `modifiedAt`. Mapped units only.
- **Gross made: 5 bookings / 34 n / £7,272.98**, all confirmed. **Cancelled in window: 1 / 5 n / £863.61** (P11 9–14 Dec, cancelled 6 Dec).
- **Net, continuing: +29 n / +£6,409.37.** Yesterday +20 / +£4,491.63.
- **Net, handback-aware: +19 n / +£4,367.27.** Yesterday +10 / +£2,449.53. Excludes the P12 28 Dec–6 Jan stay (9 n / £1,853.07) and the 14 Dec night of the 7–15 Dec stay (1 n / £189.03).
- **Reconciliation:** yesterday's window (1–7 Dec) re-read today is unchanged (+20 / +£4,491.63). 1 Dec leaves: no booking made that day (0). 8 Dec enters: the P05 stay (+9 / +£1,917.74).
  - Continuing: 20 + 9 = **+29**; £4,491.63 + £1,917.74 = **£6,409.37** (exact).
  - Handback-aware: 10 + 9 = **+19**; £2,449.53 + £1,917.74 = **£4,367.27** (exact).
- **P05 29 Jan–2 Feb extension (memo):** not in the `created-at` method (made 1 Nov). Counted by its modification date (6 Dec, still in window): +1 n / +£260.86, giving +30 / +£6,670.23 continuing and +20 / +£4,628.13 handback-aware.

| Ref | Made 2–8 Dec (n / £) | Cancelled in window | Net n / £ |
|---|---|---|---|
| **P05** | **14 / £3,404.88** (12–21 Jan £1,917.74; 6–11 Feb £1,487.14) | — | **+14 / +£3,404.88** (memo: +1 / +£260.86 extension) |
| P11 | 3 / £502.80 (9–12 Dec) | 5 / £863.61 (9–14 Dec) | −2 / −£360.81 |
| P12 | 17 / £3,365.30 (7–15 Dec £1,512.23; 28 Dec–6 Jan £1,853.07) | — | +17 / +£3,365.30 continuing; +7 / +£1,323.20 handback-aware |
| P01, P02, P04, P06, P07, P08, P09, P10, P13, P14, P20 | 0 | — | 0 |

- kpi_pack `pickup_7d` (gross, confirmed, no netting) agrees on the made side: P05 2 / 14 / £3,404.88; P11 1 / 3 / £502.80; P12 2 / 17 / £3,365.30 (continuing basis).

### Pace vs STLY, other units
- **P01, P04, P05, P06, P11, P13, P14, P20: UNKNOWN: no STLY** (no Smoobu booking made on or before 8 Dec 2025 for the STLY window; kpi_pack STLY 0 means missing history).
- OTB next 30 (Smoobu = kpi_pack `pace_30` otb): P04 18 n / £2,238.00; P05 22 / £12,411.82; P06 4 / £948.60; P11 15 / £3,843.85; P13 15 / £3,075.69; P20 20 / £4,352.47.
- kpi_pack `pace_90` otb: P05 40 n / £17,137.08 (includes 12–20 Jan and the 6–11 Feb stay); P11 15 / £3,843.85.
- P02: kpi_pack 0 vs STLY 18 n / £2,012.21 (30) and 43 n / £4,542.92 (90). Blocked on purpose, not assessed.

### 18 Oct base rises: running effect, recomputed with the new P05 stay
**Method (unchanged):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room revenue (`total_gbp`), from the live pull.
- **New P05 12–21 Jan** (made 8 Dec 04:51, after both P05 rises on 18 and 20 Oct) counts as a made stay: **+9 n / +£1,917.74**. No other stay in any group changed.

**Results:**
- **Raised group (P01, P05, P06, P09, P11, P12), all stays including P06 reopened nights and both P12 post-handback stays: +65 n / +£15,933.38.** Yesterday +56 / +£14,015.64 (+9 n / +£1,917.74 = P05).
  - Made: 40 stays / 165 n / £36,023.86. Cancelled: 19 / 100 n / £20,090.48.
- **Like-for-like (excluding the 5 P06 stays on reopened nights, 19 n / £4,097.07):**
  - **Handback-aware: +36 n / +£9,794.21.** Yesterday +27 / +£7,876.47.
  - **Continuing: +46 n / +£11,836.31.** Yesterday +37 / +£9,918.57.

| Unit | Net since 18 Oct | Yesterday | Treatment |
|---|---|---|---|
| P01 | 0 / £0 | 0 / £0 | One stay made and cancelled (3 n / £720.90). No inventory: blocked to 20 Dec, handback after. |
| **P05** | **+27 / +£8,580.95** | +18 / +£6,663.21 | **New 12–21 Jan +9 n / +£1,917.74.** Made 6 stays / 31 n / £9,800.93; cancelled 1 / 4 n / £1,219.98. The new stay paid £213.08/n, 58.5% of the 7 Dec price (68.8% after the policy weekly 15%), so it adds nights, not rate. |
| P06 | +25 / +£5,442.84 (like-for-like +6 / +£1,345.77) | same | 5 stays on reopened nights (19 n / £4,097.07) excluded from like-for-like. Policy block from 13 Dec. |
| P09 | −3 / −£244.70 | same | Handed back 26 Nov; frozen. |
| P11 | −5 / −£1,527.55 | same | Made 12 stays / 41 n / £7,464.59; cancelled 8 / 46 n / £8,992.14. |
| P12 | continuing **+21 / +£3,681.84**; handback-aware **+11 / +£1,639.74** | same | Handback-aware excludes 28 Dec–6 Jan and 14 Dec. The 7–15 Dec stay came after the second base rise (3 Dec): not a clean read. |

- **Comparison groups (all unchanged):** **P04 +57 n / +£7,094.93** (`total_gbp`; +£4,607.53 counting import-batch stays without basePrice as £0). P13 +24 n / +£4,219.45, **not a comparison** (base raised 2 Dec). Unraised (P02, P08, P10, P14, P20) +55 n / +£10,584.37.
- Caveats as before: markup changes, stacked promotions, the Airbnb 0.9 / 0.85 layers, Reyhan's overrides, P06 reopenings, and only 1–22 bookings per unit.

### Per-property table
**Column sources:** Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (8 Nov–7 Dec). Fwd occ30: Smoobu 8 Dec 07:05Z, 8 Dec–6 Jan, non-blocked nights, handback-aware; kpi_pack `market_occ_30` in brackets. Pace30: as above. Pickup 7d: bookings made 2–8 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 73.3% | £152.13 | £111.56 | no non-blocked night (block to 20 Dec, handback after) (39%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (49%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (55%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £128.71† | £90.10† | 60.0% 18/30 (28%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P05 | St John's Wood | 73.3% | £495.29 | £363.21 | 73.3% 22/30 (49%); next 60 58.3% | UNKNOWN: no STLY | **+14 / +£3,404.88** | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 60.0% | £204.97 | £122.98 | 80.0% 4/5 non-blocked (47%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY; 5 nights before the policy block) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (28%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 20.0% | £129.41 | £25.88 | handed back (50%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 56.7% | £103.40 | £58.59 | handed back (40%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 36.7% | £105.96 | £38.85 | handed back (33%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £194.25 | £110.07 | **50.0% 15/30** (46%) | UNKNOWN: no STLY | −2 / −£360.81 | **Soft** (fwd < 60%) |
| P12 | Mile End | 63.3% | £193.98 | £122.85 | **100% 6/6 to handback; continuing 53.3% 16/30** (42%) | **0 n / +£245.33 / +27.6% handback-aware; continuing −11 n / −£2,111.90 / −39.9%** | +7 / +£1,323.20 handback-aware; +17 / +£3,365.30 continuing | **Compressed (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 70.0% | £136.77 | £95.74 | 51.7% 15/29 (46%) | UNKNOWN: no STLY | 0 | **Soft** (fwd < 60%) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (43%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 63.3% | £198.25 | £125.56 | 66.7% 20/30 (38%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 1 (P12); On track 0; Soft 3 (P11, P13, P14); Unclassifiable 10 (P01, P04, P05, P06, P20, P15–P19); Not classified 6 (P02, P03, P07 policy blocks; P08, P09, P10 handed back). **No class changes.**
- Forward moves are window roll only: P11 16 → 15/30 (7 Dec booked left); P20 21 → 20/30 (same); P06 4/6 → 4/5 (7 Dec lapsed); P13 15/28 → 15/29 (7 Dec block left). PriceLabs `listing_data` P13 57% → 53%, P12 57% → 53%, P20 70% → 67% match these rolls.
- P11 would cross 60% at 18/30.

**Last 365 nights** (kpi_pack `last365`, 8 Dec 2025–7 Dec 2026). Changed since yesterday: P11, P12, P20 only.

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
| P11 | 83.3% | £175.08 | £145.82 | £53,222.96 |
| P12 | 79.2% | £194.40 | £153.92 | £56,182.48 |
| P13 | 84.7% | £156.74 | £132.69 | £48,431.92 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 11.2% | £181.04 | £20.34 | £7,422.54 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings, last 365). Unchanged from yesterday except P05.
- **P05:** 63 → **64 bookings** (the new stay). Lead 44 d, stay 4 n; Airbnb 100%.
- Others: P01 20, 15 d, 5 n (Airbnb 79.9 / Website 13.3 / Booking.com 6.8%); P02 67, 37 d, 4 n (Airbnb 55.0 / Booking.com 41.8 / Direct 3.2%); P04 10, 13 d, 4 n (Airbnb 82.0 / Booking.com 18.0%); P06 37, 12 d, 4 n (Airbnb 76.0 / Booking.com 24.0%); P07 5, 3 d, 4 n (Airbnb 100%); P08 22, 15 d, 6 n (Airbnb 77.3 / Booking.com 22.7%); P09 25, 18 d, 5 n (Airbnb 57.3 / Booking.com 41.2 / Direct 1.5%); P10 22, 12 d, 5 n (Airbnb 69.3 / Booking.com 27.6 / Website 3.1%); P11 74, 26 d, 4 n (Booking.com 54.7 / Airbnb 43.4 / Agoda 1.9%); P12 76, 31 d, 4 n (Booking.com 89.6 / Airbnb 10.4%); P13 86, 22 d, 3 n (Booking.com 52.1 / Airbnb 47.0 / Agoda 0.9%); P14 1, 57 d, 10 n (Airbnb 100%); P20 11, 8 d, 4 n (Airbnb 100%).

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 8 Dec 07:05Z. P13 read as one calendar. **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.

**Result: 5 orphan nights in the next 30 (yesterday 3); 0 in days 31–60. Same in both P12 views.**

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| **P04** | **8–9 Dec** (new) | £119 / £118, min 3 | **ORPHAN, new.** 2-night run before the 10 Dec arrival; stranded when 7 Dec lapsed. PriceLabs flags 9 Dec `unbookable`. 8 Dec lapses tonight. |
| **P05** | **8 Dec (tonight)** (new) | £407, min 2 | **ORPHAN, new.** Stranded when 7 Dec lapsed; lapses tonight. |
| **P11** | **8 Dec (tonight)** | £173, min 3 | **ORPHAN, day 2.** Lapses tonight. |
| **P13** | **9 Dec** | £139 / £160 (twins), min 2 | **ORPHAN, day 7.** Single night between the 8 Dec block and the 10 Dec arrival. |
| P04 | 13–15 Dec | £432, min 3 | Exact 3-night run only. |
| P05 | 13–14 Dec | £844, min 2 | Exact 2-night run. |
| P11 | 23–25 Dec | £770, min 3 / 2 / 2 | Exact-only. |
| P12 (continuing) | 15–27 Dec (13 n); 6 Jan–5 Feb | £3,611, min 3 (26–27 Dec min 2); £196–£223 | Not orphans. |

- P06 7 Dec orphan lapsed unsold. **Single nights at min 1 (bookable):** P05 21 Dec £1,993 and 29 Dec £2,435; P06 12 Dec £532; P20 26 Dec £580.

### Gaps to fill (open nights next 30, 8 Dec–6 Jan, Smoobu 8 Dec 07:05Z): 90 nights handback-aware (104 continuing)
- **P11 (15):** 8 Dec (£173, orphan, tonight); **12–18 Dec (7 n, £1,430; 12–13 Dec £452, darts 14–18 Dec £978)**; 23–25 Dec (£770); 3–6 Jan (£761).
- **P13 (14):** 9 Dec (£139 / £160, orphan); 13–21 Dec (9 n, £1,696 / £1,946, min 2); 3–6 Jan (£730 / £861, min 3).
- **P04 (12):** 8–9 Dec (£237, orphan); 13–15 Dec (£432, exact); 20–23 Dec (£623); 4–6 Jan (£511).
- **P20 (10):** 14–18 Dec (£1,468, min 3 / 3 / 3 / 2 / 2); 26 Dec (£580, min 1); 3–6 Jan (£1,013).
- **P05 (8):** 8 Dec (£407, orphan, tonight); 13–14 Dec (£844); 21 Dec (£1,993, min 1); 29 Dec (£2,435, min 1); 4–6 Jan (£1,281).
- **P06 (1):** 12 Dec (£532, min 1).
- **P14 (30):** every night at £565 (special setup, numbers only).
- **P12:** 0 handback-aware. **Continuing adds 14:** 15–27 Dec (£3,611) and 6 Jan (£221).
- **Check:** 15 + 14 + 12 + 10 + 8 + 1 + 30 + 0 = **90 = 190 − 100**. Continuing: 90 + 14 = **104 = 214 − 110**.

### Notes for Corentin (confirm, not new proposals)
1. **P12: is it still ours after 13 Dec? (day 5)** Smoobu changed only timestamps on both P12 stays (7 Dec 08:12 and 13:17). P12 is still open 15–27 Dec and from 6 Jan, with two post-handback stays on the books (14 Dec; 28 Dec–6 Jan). Reyhan's 3 Dec P12 changes conflict with `policy.json` handbacks.P12: **confirm or revert**.
2. **Scott Ellis 8–12 Dec block** (block record extended 6 Dec 11:32): who set it and why?
3. **P13 8 Dec block** still strands 9 Dec (day 7). Confirm it is intended.

Data gaps:
- **P05 12–21 Jan:** the sources of the layers beyond the policy weekly 15% (the 0.9, the 0.85 and a second 0.9; −£867.71 vs price after weekly) are NOT CHECKED. The 4p fit is an estimate.
- **EW19 22 Dec added night:** why it paid £153.00 against a £195 price (92.3% after weekly) is NOT CHECKED. What triggered the change (7 Dec 18:29) is NOT CHECKED.
- **P04 9 Dec:** why PriceLabs `price` fell 145 → 118 is NOT CHECKED (pricelabs agent). That `unbookable: 1` means "min stay cannot fit" is inferred from the same flag on the P13 orphan, not documented.
- **Scott Ellis 8–12 Dec block:** reason and author NOT CHECKED (the Smoobu API carries no user).
- **P12:** owner agreement and Airbnb closure from 13 Dec NOT CHECKED; what triggered the 7 Dec `modifiedAt` changes NOT CHECKED (no API field changed).
- **STLY:** none for P01, P04, P05, P06, P11, P13, P14 and P20, so pace is UNKNOWN for them. P02 has STLY but is blocked on purpose.
- **Lapsed-night values** are Smoobu list prices, not lost revenue.
- **Smoobu pagination:** the full pull missed 1 record and duplicated 1 id; month pulls recovered it. Live rows reconcile with the CSV (731 vs 728; the 3 differences are Dec-2025-edge rows outside the windows).
- **P04 import batch** (no basePrice) affects P04 last30 and the base-rise comparison. P04 last365 is null in kpi_pack.
- **Missing from kpi_pack:** P03 not in Smoobu; P08, P09, P10 forward occupancy null (handback); P15–P19 not mapped; kpi_pack `missing` lists market, comps and channel_checks as empty. The pack mixes P12 views (`forward_occ_30` 1.0 handback-aware; pace, pickup and booking_profile continuing). Its `pickup_7d` is gross and does not net cancellations.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded). Booking.com room revenue includes VAT.
- **PriceLabs connector:** 1 live read-only call (`get_listing_prices` P04, 9–10 Dec). Other PriceLabs facts come from `data/snapshots/2026-12-07/raw/` and `data/snapshots/2026-12-08/raw/`.
