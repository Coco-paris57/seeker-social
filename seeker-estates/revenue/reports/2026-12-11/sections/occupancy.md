## Occupancy & performance

**Portfolio, last 30 nights (11 Nov–10 Dec 2026), 14 units with Smoobu history:** 187 n, £38,022.19, occupancy 44.5%, ADR £203.33, RevPAR £90.53 (source: `reports/2026-12-11/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded). Both P12 views give the same figure (no P12 night in the window is after 13 Dec).
- **Why revenue rose with nights flat (10 Dec: 187 n / £37,789.08): window roll only.**
  - 10 Nov leaves: −7 booked (P01 £152.13, P05 £414.75, P08 £129.41, P09 £90.67, P10 £105.96, P12 £133.27, P20 £170.00 = **£1,196.19**).
  - 10 Dec enters: +7 booked (P04 £126.22, P05 £433.25, P06 £237.15, P11 £100.56, P12 £189.03, P13 £156.31, P20 £186.78 = **£1,429.30**). P14 lapsed unsold on 10 Dec.
  - 187 − 7 + 7 = **187**. £37,789.08 − £1,196.19 + £1,429.30 = **£38,022.19** (exact). The nights that entered are dearer on average (£204.19) than the nights that left (£170.88), so revenue rose by £233.11.
  - Unit effect: P01, P08, P09 and P10 each −1 n (handed back or blocked now); P04, P06, P11 and P13 each +1 n; P05 (+£18.50), P12 (+£55.76) and P20 (+£16.79) were booked on both days, so only the nightly rate changed.

**Last 365 nights (11 Dec 2025–10 Dec 2026):** 2,313 n, £431,713.11, occupancy 48.7%, ADR £186.65, RevPAR £90.98 (kpi_pack `portfolio_last365`). 10 Dec: 2,309 n / £430,599.93.
- 10 Dec 2025 leaves: −2 n (P02 £91.61, P12 £98.28 = £189.89). 10 Dec 2026 enters: +6 n / £1,303.08 (the 7 above minus P04, which is null in the pack's last 365).
- 2,309 − 2 + 6 = **2,313**. £430,599.93 − £189.89 + £1,303.08 = £431,713.12 against the pack's £431,713.11 (1p rounding).

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` and GET `/api/rates` (25 Nov 2026–12 Feb 2027) pulled **11 Dec 07:05:09Z**. Guest, reference, party-size and id fields are dropped from the saved extract.
- Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ11/`.
- **Pagination fault, fifteenth day.** The full pull returned 913 rows, 912 unique; month pulls recovered the same 1 record (P09 26–27 Jun 2026), outside every window.
- **Mapped rows: 734 live against 729 in `data/snapshots/2026-12-11/reservations.csv`.** The 5 differences are Dec-2025-edge rows, outside every window. **`reservations.csv` vs 10 Dec: the only line removed is the cancelled P12 Booking.com record of 8–10 Dec 2025 (£290.40), which aged out of the 365-day window. Confirmed.**
- Reservations and `/api/rates` agree on every unit-night in the next 60, in both P12 views (0 mismatches).

### What changed overnight (10 Dec 07:06Z → 11 Dec 07:05Z)
- **Mapped units: 0 new bookings, 0 cancellations, 0 date or amount changes, 0 new block records.** The latest mapped `created-at` is still 8 Dec 22:13. This is the second quiet day in a row.
- Record-by-record diff of the two live pulls: **1 mapped record differs, and only in `modifiedAt`**: P12 Booking.com 28 Dec–6 Jan (£1,853.07 room), 7 Dec 08:12:30 → **10 Dec 09:02:14**. What was touched is NOT CHECKED (dropped fields).
- **`/api/rates`, 11 Dec–7 Feb: no availability or minimum-stay change on any mapped unit.** Prices moved only (pricelabs section).
- **Unmapped units:**
  - **Scott Ellis: 1 new booking** (below).
  - Scott Ellis "Blocked channel" record (ends 13 Dec): arrival 22 → 23 Nov, modified 10 Dec 19:11:16. These are past nights with no forward effect.
  - EW13 and EW19: 18–19 Dec min stay 4 → 3 in Smoobu (prices 228/231 → 227/233 and 242/246 → 242/248). Who changed it is NOT CHECKED.

### Forward occupancy (Smoobu, handback-aware per policy)
**Window roll:** next 30 is now 11 Dec–9 Jan (10 Dec: 10 Dec–8 Jan); next 60 is 11 Dec–8 Feb. **10 Dec leaves; 9 Jan enters the 30-day window and 8 Feb the 60-day window.**

**Booked next 30 (11 Dec–9 Jan): 102 of 207 non-blocked nights = 49.3%, £28,674.16 room revenue.** 10 Dec: 109/209 = 52.2%, £30,103.47.
**Booked next 60 (11 Dec–8 Feb): 125/387 = 32.3%, £33,779.93.** 10 Dec: 131/389 = 33.7%, £34,911.81.
**Continuing view (P12 inventory after 13 Dec counted, all else equal):**
- **Next 30: 112/234 = 47.9%, £30,716.26.** 10 Dec: 119/235 = 50.6%, £32,145.57.
- **Next 60: 135/444 = 30.4%, £35,822.03.** 10 Dec: 141/445 = 31.7%, £36,953.90.

**Excluded:** policy blocks P02, P03, P07 fully and **P06 from 4 Jan only**; handed back P08, P09, P10 fully, P12 after 13 Dec (policy view only), P01 after 20 Dec. P01 is blocked to 20 Dec, so it has no inventory in either window.

**Reconciliation, handback-aware next 30 (109/209 → 102/207):**
- 10 Dec leaves: −7 booked (P04 £126.22, P05 £433.25, P06 £237.15, P11 £100.56, P12 £189.03, P13 £156.31, P20 £186.78 = **£1,429.30**). Inventory −8: those 7 plus P14 (open).
- 9 Jan enters: 0 booked. Inventory +6: P04, P05, P11, P13, P14 and P20 open. P06 9 Jan is blocked; P12 9 Jan is after handback.
- Night-by-night, 11 Dec–8 Jan: **no state or value change.**
- 109 − 7 = **102**. 209 − 8 + 6 = **207**. £30,103.47 − £1,429.30 = £28,674.17 against the computed £28,674.16 (1p rounding).

**Next 60, handback-aware (131/389 → 125/387):** the same 10 Dec leaves; 8 Feb enters with **P05 booked (£297.43, the 6–11 Feb stay)** and 5 open (P04, P11, P13, P14, P20). 131 − 7 + 1 = **125**. 389 − 8 + 6 = **387**. £34,911.81 − £1,429.30 + £297.43 = £33,779.94 against £33,779.93 (1p).

**Continuing:**
- Next 30: 119 − 7 = **112**. Inventory 235 − 8 + 7 (P12 9 Jan, open, also enters) = **234**. £32,145.57 − £1,429.30 = £30,716.27 against £30,716.26 (1p).
- Next 60: 141 − 7 + 1 = **135**. 445 − 8 + 7 = **444**. £36,953.90 − £1,429.30 + £297.43 = **£35,822.03** (exact).
- **Continuing − handback-aware = P12 only:** +10 booked / +27 inventory / +£2,042.10 (next 30); +10 / +57 / +£2,042.10 (next 60).

**kpi_pack `forward_occ_30` runs 12 Dec–9 Jan** (29 nights, the span of the price files), so it leaves out tonight: P04 55.2%, P05 65.5%, P06 51.7% (65.2% ex-blocks), P11 48.3%, P12 100%, P13 44.8%, P20 55.2%. The Smoobu 11 Dec–9 Jan figures are used here.

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue | Δ next 30 vs 10 Dec |
|---|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 | — |
| P04 | 17/30 / £2,111.78 | 17/60 | 28.3% | £2,111.78 | −1 / −£126.22 (10 Dec); 9 Jan open entered |
| P05 | 20/30 / £11,545.32 | 36/60 | 60.0% | £15,675.72 | −1 / −£433.25 |
| **P06** | **16/24 / £4,095.75** | 16/24 | 66.7% | £4,095.75 (block from 4 Jan) | −1 / −£237.15; 9 Jan blocked |
| P11 | 15/30 / £3,642.73 | 15/60 | 25.0% | £3,642.73 | −1 / −£100.56 |
| P12 | 3/3 / £567.09 (continuing 13/30 / £2,609.18) | 3/3 (continuing 13/60) | 100% (21.7%) | £567.09 (£2,609.18) | −1 / −£189.03 |
| P13 | 14/30 / £2,919.38 | 14/60 | 23.3% | £2,919.38 | −1 / −£156.31 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | — |
| P20 | 17/30 / £3,792.12 | 24/60 | 40.0% | £4,767.48 | −1 / −£186.78 |
| **Total** | **102/207 = 49.3% / £28,674.16** (continuing 112/234 = 47.9% / £30,716.26) | **125/387** (135/444) | **32.3%** (30.4%) | **£33,779.93** (£35,822.03) | −7 / −£1,429.30 |

### P06 Marylebone: block from 4 Jan; reopening unconfirmed (day 3)
- **No Smoobu change since 10 Dec.** The "Blocked channel" record still starts **4 Jan 2027** (last modified 8 Dec 18:12:18). Under policy, 12 Dec–3 Jan is counted as inventory. **Corentin still needs to confirm the reopening** (a-p06-reopen-0912, day 3). This is not a new proposal.
- **Next 30 (11 Dec–9 Jan): 16 booked / 24 non-blocked = 66.7%, £4,095.75**; 6 blocked (4–9 Jan). Next 60: 16/24, £4,095.75.
  - Calendar: booked 11 Dec (8–12 Dec stay); **open 12–16 Dec**; booked 17–23 Dec; **open 24–26 Dec**; booked 27 Dec–3 Jan; blocked from 4 Jan.
  - Open list prices now: 12–16 Dec 382 / 335 / 310 / 322 / 318 = **£1,667** (10 Dec £1,747), min 4/4/2/2/2. 24–26 Dec 387 / 411 / 508 = **£1,306** (10 Dec £1,309), min 3/2/2 (exact-only). These are list prices, not lost revenue.
- Nothing lapsed on P06: 10 Dec and tonight are booked.

### P11 Camden
- **No Smoobu change since 10 Dec.** The 9–14 Dec Booking.com record is unchanged in every kept field, including `modifiedAt` (still 9 Dec 20:25:55): **£502.80 for 5 n**. Whether that total is stale is still NOT CHECKED.
- **Next 30 (11 Dec–9 Jan): 15/30 = 50.0%, £3,642.73** (10 Dec 16/30, £3,743.29). The change is 10 Dec (booked, £100.56) leaving and 9 Jan (open) entering.
- Calendar: booked 11–13 Dec; **open 14–18 Dec (5 n, £959; min 3/3/3/2/2)**; booked 19–22 Dec; open 23–25 Dec (£680, exact-only); booked 26 Dec–2 Jan; open 3–9 Jan (7 n, £1,330).
- **Next 60: 15/60 = 25.0%.**
- **Pace (kpi_pack `pace_30` = `pace_90`): 15 n / £3,642.73 vs STLY 14 n / £2,516.80 = +1 n / +£1,125.93 / +44.7%** (10 Dec: +2 / +£1,226.49 / +48.7%; the OTB side lost 10 Dec). STLY is still incomplete (first Smoobu booking 9 Dec 2025), so it is not used to classify.
- **Class: Soft** (50.0% < 60%).

### P12 Mile End: both views; Smoobu since 10 Dec
- **No reservation or block change.** The only touch is the 28 Dec–6 Jan Booking.com record: `modifiedAt` 10 Dec 09:02:14, no kept field changed. The "Blocked channel" record (14 Dec 2026–29 Jun 2029) is still `cancellation`, modified 3 Dec 18:55:26. No availability or minimum-stay change.
- Prices: open 15–27 Dec **£3,635 → £3,440** (the 10 Dec 18:35Z re-price; 25 Dec 311 → 280, min 3). Still open for sale 15–27 Dec and from 6 Jan. **Handback status: unconfirmed, day 8.**

| View | Next 30 (11 Dec–9 Jan) | Next 60 (11 Dec–8 Feb) | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (last night 13 Dec)** | **3/3 = 100%, £567.09** | 3/3, £567.09 | 11–13 Dec: **3 n / £567.09 vs 3 n / £594.00 = 0 n / −£26.91 / −4.5%** (10 Dec: 0 n / +£63.84 / +9.2%) | n/a |
| **Continuing unit** | **13/30 = 43.3%, £2,609.18** | **13/60 = 21.7%** | 13 n / £2,609.19 vs 24 n / £4,993.33 = **−11 n / −£2,384.14 / −47.7%** | 13 / £2,609.19 vs 50 / £8,455.53 = **−37 n / −£5,846.34 / −69.1%** |

- Sources: handback-aware pace from `rm.metrics.on_the_books` on `data/snapshots/2026-12-11/reservations.csv`; continuing from kpi_pack `pace_30` / `pace_90`.
- **The change is the window roll only:** 10 Dec 2026 (£189.03) left OTB, and 10 Dec 2025 (£98.28) left STLY.
- **Class:** handback-aware **Compressed** (100% on 3 nights; pace is now inside ±10%, but forward occupancy ≥ 85% still applies). Continuing: **Soft**.

### P20 and P04: Smoobu since 10 Dec
- **P20: no record change, no availability or minimum-stay change.** Next 30 **17/30 = 56.7%, £3,792.12** (10 Dec 18/30, 60.0%): 10 Dec (booked, £186.78) left and 9 Jan (open) entered. Next 60 24/60 = 40.0%, £4,767.48. PriceLabs 63% → 60% (listing_data 11 Dec) describes the stale 10 Dec window.
- **P04: no record change** (the 16–20 Dec and 27 Dec–4 Jan records were not touched again). Next 30 **17/30 = 56.7%, £2,111.78** (10 Dec 18/30, 60.0%): 10 Dec (booked, £126.22) left and 9 Jan (open) entered. 13–15 Dec is still min 2 (£475), which conflicts with policy min 3 (a-reyhan-0912, confirm or revert).
- **Both units fell below the 60% line (flagged yesterday as the risk). Class Unclassifiable → Soft.**

### Nights that lapsed unsold
**10 Dec (last night): 1 unit-night unsold. P14 £565** (min 3; special setup, numbers only). P04, P05, P06, P11, P12, P13 and P20 were booked. Unmapped: Scott Ellis was blocked; EW13 and EW19 were booked.
**Tonight (11 Dec), open at 07:05Z: 1 unit-night, not an orphan. P14 £565** (min 4). Every other unit with inventory is booked tonight (P04, P05, P06, P11, P12, P13, P20). Unmapped: Scott Ellis is blocked (to 12 Dec); EW13 and EW19 are booked.
Values are Smoobu list prices, not lost revenue.

### 7-day pickup, net of cancellations
- **Window:** bookings made 5–11 Dec to 07:05Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`). Cancellations are dated by `modifiedAt`. Mapped units only.
- **Gross made: 5 bookings / 36 n / £7,254.50**, all confirmed. **Cancelled in window: 1 / 5 n / £863.61** (P11 9–14 Dec, cancelled 6 Dec).
- **Net: +31 n / +£6,390.89, the same in both views.** 10 Dec: +44 / +£9,390.26 continuing and +43 / +£9,201.23 handback-aware.
- **Reconciliation:** 0 bookings made and 0 cancelled since the 10 Dec pull. 4 Dec left the window, and two stays were made that day:
  - **P05 6–11 Feb** (5 n / £1,487.14).
  - **P12 7–15 Dec** (8 n / £1,512.23). The handback-aware view counted it as 7 n / £1,323.20, because it excluded the 14 Dec night.
  - Continuing: 44 − 5 − 8 = **31**; £9,390.26 − £1,487.14 − £1,512.23 = **£6,390.89** (exact).
  - Handback-aware: 43 − 5 − 7 = **31**; £9,201.23 − £1,487.14 − £1,323.20 = **£6,390.89** (exact).
  - The views now agree because no P12 booking is left in the window.
- **Memo:** the P05 29 Jan–2 Feb extension (made 1 Nov, modified 6 Dec) is still in the window. Counting it gives +32 / +£6,651.75.
- **Not in the portfolio:** Scott Ellis +21 n / +£3,828.68 (below).

| Ref | Made 5–11 Dec (n / £) | Cancelled in window | Net n / £ |
|---|---|---|---|
| P05 | 9 / £1,917.74 (12–21 Jan) | — | +9 / +£1,917.74 (was +14 / +£3,404.88) |
| P06 | 15 / £3,858.60 (17–24 Dec £1,773.60; 27 Dec–4 Jan £2,085.00) | — | +15 / +£3,858.60 |
| P11 | 5 / £502.80 (9–14 Dec) | 5 / £863.61 | 0 / −£360.81 |
| P12 | 0 | — | 0 (was +8 / +£1,512.23 continuing; +7 / +£1,323.20 handback-aware) |
| P20 | 7 / £975.36 (31 Jan–7 Feb) | — | +7 / +£975.36 |
| Others | 0 | — | 0 |

- kpi_pack `pickup_7d` (gross) agrees: P05 1 / 9 / £1,917.74; P06 2 / 15 / £3,858.60; P11 1 / 5 / £502.80; P12 0; P20 1 / 7 / £975.36.

### Pace vs STLY, other units
- **P01, P04, P05, P06, P14 and P20: UNKNOWN: no STLY.** No Smoobu booking was made on or before 11 Dec 2025 for their STLY windows. Earliest Smoobu bookings: P05 16 Feb 2026, P14 27 Apr 2026, P06 28 Apr 2026, P01 17 May 2026, P20 10 Oct 2026, P04 20 Oct 2026 (import).
- **P13: STLY now appears, but it is incomplete.** kpi_pack `pace_30` = `pace_90` gives 14 n / £2,919.38 vs **10 n / £1,410.99 = +4 n / +£1,508.39 / +106.9%** (10 Dec: no STLY). The STLY appears only because P13's first Smoobu booking (made 11 Dec 2025) now falls on the STLY as-of date. It is not like-for-like and is not used to classify.
- **P11** incomplete STLY (see above). **P12:** both views above.
- P02: kpi_pack 0 vs STLY 16 n / £1,828.99 (30) and 45 n / £4,754.81 (90). Blocked on purpose; not assessed.

### 18 Oct base rises: running effect, recomputed per unit
**Method (unchanged):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room revenue is `total_gbp` from the 11 Dec live pull. The measure is cumulative from 19 Oct, with no rolling window.
- **Result: every unit is identical to yesterday.** No mapped booking was made, changed or cancelled. The only touched record (P12 28 Dec–6 Jan, `modifiedAt`) changed no kept field.
- **Raised group (P01, P05, P06, P09, P11, P12), all stays: +82 n / +£19,791.98 (unchanged).** Made 42 stays / 182 n / £39,882.46; cancelled 19 / 100 n / £20,090.48.
- **Like-for-like** (excluding the 7 P06 stays on reopened nights, 34 n / £7,955.67): **handback-aware +38 n / +£9,794.21; continuing +48 n / +£11,836.31** (both unchanged).

| Unit | Net since 18 Oct (11 Dec) | 10 Dec | Change |
|---|---|---|---|
| P01 | 0 / £0 | 0 / £0 | none |
| P05 | +27 / +£8,580.95 | same | none (no P05 booking since 8 Dec) |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | same | none |
| P09 | −3 / −£244.70 | same | none (handed back 26 Nov) |
| P11 | −3 / −£1,527.55 | same | none (the 9–14 Dec record was not touched again) |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | same | none (28 Dec–6 Jan touched, amounts unchanged) |

- **Comparison groups:** P04 **+57 n / +£7,094.93** (unchanged; +£4,607.53 counting import stays without basePrice as £0). P13 +24 / +£4,219.45 (not a comparison: base raised 2 Dec). Unraised (P02, P08, P10, P14, P20) +62 / +£11,559.73. All unchanged.
- Caveats as before: markup changes, stacked promotions, Airbnb hidden layers, Reyhan's overrides, P06 reopenings, and only 1–22 bookings per unit.

### Per-property table
**Column sources:**
- Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (11 Nov–10 Dec).
- Fwd occ30: Smoobu 11 Dec 07:05Z, 11 Dec–9 Jan, non-blocked nights, handback-aware; kpi_pack `market_occ_30` in brackets.
- Pace30: as above.
- Pickup 7d: bookings made 5–11 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 63.3% | £152.13 | £96.35 | no non-blocked night (37%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (46%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (52%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £129.08† | £90.35† | **56.7% 17/30** (27%) | UNKNOWN: no STLY | 0 | **Soft** (fwd < 60%; was Unclassifiable) |
| P05 | St John's Wood | 73.3% | £502.28 | £368.34 | 66.7% 20/30 (47%); next 60 60.0% | UNKNOWN: no STLY | +9 / +£1,917.74 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 70.0% | £209.57 | £146.70 | 66.7% 16/24 non-blocked (45%) | UNKNOWN: no STLY | +15 / +£3,858.60 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (28%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 10.0% | £129.41 | £12.94 | handed back (48%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 46.7% | £106.12 | £49.52 | handed back (38%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 26.7% | £105.96 | £28.26 | handed back (32%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £188.81 | £106.99 | **50.0% 15/30** (43%) | +1 n / +£1,125.93 / +44.7% (STLY incomplete; not used) | 0 / −£360.81 | **Soft** |
| P12 | Mile End | 63.3% | £202.78 | £128.43 | **100% 3/3 to handback; continuing 43.3% 13/30** (39%) | **0 n / −£26.91 / −4.5% handback-aware; continuing −11 n / −£2,384.14 / −47.7%** | 0 (both views) | **Compressed (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 73.3% | £137.66 | £100.95 | 46.7% 14/30 (43%) | +4 n / +£1,508.39 / +106.9% (STLY incomplete; not used) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (40%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 70.0% | £197.96 | £138.57 | **56.7% 17/30** (36%); next 60 40.0% | UNKNOWN: no STLY | +7 / +£975.36 | **Soft** (fwd < 60%; was Unclassifiable) |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 1 (P12); On track 0; **Soft 5 (P04, P11, P13, P14, P20)**; Unclassifiable 8 (P01, P05, P06, P15–P19); Not classified 6 (P02, P03, P07, P08, P09, P10).
- **Class changes: P04 and P20 Unclassifiable → Soft.** Both sat on 60.0% yesterday. Each lost a booked 10 Dec night and gained an open 9 Jan night: 18/30 → 17/30. This is the window roll, not a cancellation.

**Last 365 nights** (kpi_pack `last365`, 11 Dec 2025–10 Dec 2026). Changed since yesterday: P02, P05, P06, P11, P12, P13 and P20.

| Ref | Occ | ADR | RevPAR | Revenue | Change |
|---|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 | — |
| P02 | 76.7% | £130.20 | £99.88 | £36,455.15 | −1 n / −£91.61 (10 Dec 2025 left) |
| P05 | 64.9% | £384.16 | £249.44 | £91,046.07 | +1 / +£433.25 |
| P06 | 42.5% | £232.84 | £98.88 | £36,089.92 | +1 / +£237.15 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 | — |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 | — |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 | — |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 | — |
| P11 | 83.8% | £174.59 | £146.37 | £53,424.08 | +1 / +£100.56 |
| P12 | 79.2% | £195.35 | £154.67 | £56,454.72 | 0 n / +£90.75 (+£189.03 − £98.28) |
| P13 | 84.9% | £156.74 | £133.12 | £48,588.23 | +1 / +£156.31 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 | — |
| P20 (short history) | 12.1% | £181.43 | £21.87 | £7,982.89 | +1 / +£186.78 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null). The live pull gives P04 40 n / £4,983.15, but the pack does not carry it.

**Booking profile** (kpi_pack `booking_profile`, confirmed, last 365): **no change on any unit since yesterday** (bookings, median lead, median stay, channel share):
- P01: 20, 15 d, 5 n (Airbnb 79.9 / Website 13.3 / Booking.com 6.8%).
- P02: 67, 37 d, 4 n (Airbnb 55.0 / Booking.com 41.8 / Direct 3.2%).
- P04: 10, 13 d, 4 n (Airbnb 82.0 / Booking.com 18.0%).
- P05: 64, 44 d, 4 n (Airbnb 100%).
- P06: 39, 12 d, 4 n (Airbnb 73.8 / Booking.com 26.2%).
- P07: 5, 3 d, 4 n (Airbnb 100%).
- P08: 22, 15 d, 6 n (Airbnb 77.3 / Booking.com 22.7%).
- P09: 25, 18 d, 5 n (Airbnb 57.3 / Booking.com 41.2 / Direct 1.5%).
- P10: 22, 12 d, 5 n (Airbnb 69.3 / Booking.com 27.6 / Website 3.1%).
- P11: 74, 26 d, 4 n (Booking.com 54.7 / Airbnb 43.4 / Agoda 1.9%).
- P12: 75, 29 d, 4 n (Booking.com 89.4 / Airbnb 10.6%).
- P13: 86, 22 d, 3 n (Booking.com 52.1 / Airbnb 47.0 / Agoda 0.9%).
- P14: 1, 57 d, 10 n (Airbnb 100%).
- P20: 12, 9 d, 7 n (Airbnb 100%).

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 11 Dec 07:05Z. P13 is read as one calendar.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.
- **Result: 0 orphan nights in the next 60, in both P12 views** (10 Dec also 0).

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| P04 | 13–15 Dec | £475 (160/158/157), min 2 | Sellable. Min 2 conflicts with policy min 3 (confirm or revert, a-reyhan-0912). |
| P05 | 13–14 Dec | £875 (439/436), min 2 | Exact 2-night run. |
| P05 | 21 Dec; 29 Dec | £1,955; £2,442, min 1 | Bookable single nights. |
| P05 | 2–5 Feb | £1,673 (397/404/423/449), min 4/3/2/2 | Exact-only (days 31–60). |
| **P06** | **12–16 Dec (5 n)** | **£1,667, min 4/4/2/2/2** | Sellable. |
| **P06** | **24–26 Dec (3 n)** | **£1,306, min 3/2/2** | **Exact-only.** |
| P11 | 23–25 Dec | £680, min 3/2/2 | Exact-only. |
| P20 | 26 Dec | £556, min 1 | Bookable single night. |
| P12 (continuing) | 15–27 Dec (13 n); 6 Jan–8 Feb | £3,440, min 3 (26–27 Dec min 2); £191–£217 | Not orphans. |

- **Lapsed overnight:** P14 10 Dec only (not an orphan).

### Gaps to fill (open nights next 30, 11 Dec–9 Jan, Smoobu 11 Dec 07:05Z): 105 nights handback-aware (122 continuing)
- **P13 (16):** 13–21 Dec (9 n, £1,712 / £1,854, min 2); 3–9 Jan (7 n, £1,093 / £1,402, min 3).
- **P11 (15):** **14–18 Dec (5 n, £959)**; 23–25 Dec (£680, exact-only); 3–9 Jan (7 n, £1,330).
- **P04 (13):** 13–15 Dec (£475, min 2); 20–23 Dec (£686); 4–9 Jan (£945).
- **P20 (13):** 14–18 Dec (£1,468, min 3/3/3/2/2); 26 Dec (£556, min 1); 3–9 Jan (£1,633).
- **P05 (10):** 13–14 Dec (£875); 21 Dec (£1,955, min 1); 29 Dec (£2,442, min 1); 4–9 Jan (£2,510).
- **P06 (8):** 12–16 Dec (£1,667); 24–26 Dec (£1,306, exact-only).
- **P14 (30):** every night at £565 (special setup; numbers only).
- **P12:** 0 handback-aware. **Continuing adds 17:** 15–27 Dec (£3,440) and 6–9 Jan (£848).
- **Check:** 16 + 15 + 13 + 13 + 10 + 8 + 30 + 0 = **105 = 207 − 102**. Continuing: 105 + 17 = **122 = 234 − 112**.

### Scott Ellis Gardens (3588993, unmapped, NOT in portfolio KPIs): new stay from 3 Jan
**New booking (Smoobu live pull 11 Dec 07:05Z; cross-checked against PriceLabs `get_pms_reservations` 11 Dec):**
- **Dates: 3 Jan → 24 Jan 2027 (check-out), 21 nights. Channel: Booking.com. Status: confirmed** (Smoobu type "modification of booking").
- **Booking date: 10 Dec 2026 09:45** (modified 09:47:18). **Lead time: 24 days.**
- **Amounts (Smoobu priceElements):** room basePrice **£3,828.68** (VAT element £638.11 = basePrice ÷ 6, so VAT is included). Cleaning £150. Total **£3,978.68**. **Commission £596.80** = 15.0% of the total (15.6% of room).
  - PriceLabs reports rental revenue £3,190.57 (= room ex VAT), total £3,978.00 and commission £596.80, which agrees.
- **Paid per night: £182.32 room incl. VAT** (£151.93 ex VAT).
- **Against the prices offered before the booking:** the 10 Dec snapshot (`data/snapshots/2026-12-10/prices.csv` and Smoobu `/api/rates` 10 Dec 07:06Z, PriceLabs = Smoobu on every night) priced 3–23 Jan at **£5,679** (£239–£297 a night, average £270.43; min 3–4).
  - After the 15% 7+-night discount: £4,827.15. **Paid £3,828.68 = 0.793× that (−£998.47, −20.7%)** and 0.674× the list price.
  - If the +15% Booking.com markup and the Weekly −15% plan apply to Scott Ellis: expected £5,551.22, so paid = 0.690× (−£1,722.54). Whether the markup, the derived rate plans or any Booking.com promotion apply to Scott Ellis is NOT CHECKED (Scott Ellis is not in `policy.json`).
  - **The Airbnb Special offer 20% and the hidden Airbnb 0.9 layer do not apply: this is a Booking.com stay.** It adds nothing to the a-airbnb-rules totals.
- **After the booking** (PriceLabs pushed 11 Dec 00:24:25Z), the same 21 nights are priced at £7,472 (+31.6%; 3 Jan 296 → 388). Those nights are now booked, so this is not revenue.
- PriceLabs `listing_data`: `booking_pickup_past_30` 8 → 29 (+21 = this stay). `occupancy_next_30` 37% → 57%, `occupancy_next_60` 18% → 52%, `adr_next_360` £333 → £202.

**Scott Ellis next 30 / 60 (Smoobu; blocked nights excluded from the denominator):**

| Window | Before (10 Dec pull, 10 Dec–8 Jan / –7 Feb) | After (11 Dec pull, 11 Dec–9 Jan / –8 Feb) |
|---|---|---|
| Next 30 | 8 booked / 3 blocked / 19 open = **29.6%**, £2,662.56 | **15 / 2 / 13 = 53.6%, £3,938.79** |
| Next 60 | 8 / 3 / 49 = **14.0%**, £2,662.56 | **29 / 2 / 29 = 50.0%, £6,491.24** |

- Next-30 reconciliation: 10 Dec (blocked) leaves; the new stay adds 3–9 Jan (7 n × £182.32 = £1,276.23). £2,662.56 + £1,276.23 = £3,938.79. In the next 60, all 21 nights add £3,828.68.
- Scott Ellis open nights now: 13–20 Dec (8 n, min 2–3) and **29 Dec–2 Jan (5 n: 780 / 754 / 790 / 659 / 540, min 4/4/4/3/3; not an orphan)**.
- **EW13 (3593000):** next 30 9/30 = 30.0% (10 Dec 10/30), next 60 9/60. **EW19 (3593001):** next 30 10/30 = 33.3% (10 Dec 11/30), next 60 10/60. In both, a booked 10 Dec left and an open 9 Jan entered; no record changed. EW13 and EW19 18–19 Dec min stay 4 → 3.

### Notes for Corentin (confirm, not new proposals)
1. **P06 12 Dec–3 Jan reopened** (block still from 4 Jan, day 3). Is this intended? 8 nights are still open.
2. **P04 min 2 on 13–15 Dec** conflicts with policy min 3. **Confirm or revert.**
3. **P12 after 13 Dec (day 8):** still open 15–27 Dec and from 6 Jan, and re-priced down on 10 Dec 18:35Z. **Confirm or revert.**
4. **P11 9–14 Dec:** Smoobu still shows £502.80 for 5 nights.
5. **Scott Ellis 3–24 Jan Booking.com:** £182.32 per night paid against £270.43 listed (−20.7% beyond the 15% weekly discount). Which Booking.com rate plan or promotion produced this?

Data gaps:
- **Scott Ellis Booking.com pricing set-up** (markup, rate plans, promotions) is NOT CHECKED, so the −20.7% beyond the weekly discount is unattributed. Scott Ellis is not in `id_map.json` or `policy.json`.
- **P12 28 Dec–6 Jan** was touched 10 Dec 09:02:14 with no kept-field change. What changed is NOT CHECKED (dropped fields).
- **P11 9–14 Dec:** whether £502.80 is stale is NOT CHECKED (needs the Booking.com extranet).
- **EW13 / EW19 18–19 Dec min 4 → 3:** who changed it is NOT CHECKED (the Smoobu API carries no user).
- **STLY:** none for P01, P04, P05, P06, P14 and P20 (pace UNKNOWN). P11 (from 9 Dec 2025) and P13 (from 11 Dec 2025) have incomplete STLY. P02 has STLY but is blocked on purpose.
- **kpi_pack `forward_occ_30`** covers 12 Dec–9 Jan (29 nights) and excludes tonight; Smoobu 11 Dec–9 Jan is used here. The pack mixes P12 views (`forward_occ_30` handback-aware; pace, pickup and profile continuing). Its `pickup_7d` is gross.
- **Missing from kpi_pack:** P03 is not in Smoobu; P04 `last365` is null; P08, P09 and P10 forward occupancy are null (handed back); P15–P19 are not mapped. `missing` lists market, comps and channel_checks as empty (11 Dec copies not yet made at pack build).
- **P06:** the author of the block move is NOT CHECKED. **P12:** the owner agreement and Airbnb closure are NOT CHECKED.
- **Smoobu pagination:** the full pull missed 1 record and duplicated 1 id; month pulls recovered it.
- **Lapsed-night and gap values** are Smoobu list prices, not lost revenue. **Revenue scope:** room only; Booking.com room revenue includes VAT.
- **PriceLabs connector:** one live read (`get_pms_reservations`, Scott Ellis, booked 9–11 Dec). All other PriceLabs facts come from `data/snapshots/2026-12-10/` and `2026-12-11/` raw files.
