## Occupancy & performance

**Portfolio, last 30 nights (12 Nov–11 Dec 2026), 14 units with Smoobu history:** 188 n, £38,345.98, occupancy 44.8%, ADR £203.97, RevPAR £91.30 (source: `reports/2026-12-12/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded). Both P12 views give the same figure, because no P12 night in the window falls after 13 Dec.
- **Why the figure rose from 187 n / £38,022.19 (11 Dec pack): window roll only.** Recomputed from the live Smoobu pull of 12 Dec 07:05Z.
  - 11 Nov leaves: −6 booked (P01 £152.13, P05 £414.75, P08 £129.41, P10 £105.96, P12 £133.27, P20 £170.00 = **£1,105.52**). P09 had no booked night on 11 Nov.
  - 11 Dec enters: +7 booked (P04 £126.22, P05 £433.25, P06 £237.15, P11 £100.56, P12 £189.03, P13 £156.31, P20 £186.78 = **£1,429.30**). P14 lapsed unsold on 11 Dec.
  - 187 − 6 + 7 = **188**. £38,022.19 − £1,105.52 + £1,429.30 = £38,345.97 against the pack's £38,345.98 (1p rounding).
  - By unit: P01, P08 and P10 each −1 n (blocked or handed back on 11 Dec). P04, P06, P11 and P13 each +1 n. P05 (+£18.50), P12 (+£55.76) and P20 (+£16.78) were booked on both nights, so only the nightly rate changed.

**Last 365 nights (12 Dec 2025–11 Dec 2026):** 2,316 n, £432,609.59, occupancy 48.8%, ADR £186.79, RevPAR £91.17 (kpi_pack `portfolio_last365`). 11 Dec pack: 2,313 n / £431,713.11.
- 11 Dec 2025 leaves: −3 n (P02 £91.61, P11 £117.00, P12 £198.00 = £406.61).
- 11 Dec 2026 enters: +6 n / £1,303.08. These are the 7 nights above minus P04, which is null in the pack's last 365.
- 2,313 − 3 + 6 = **2,316**. £431,713.11 − £406.61 + £1,303.08 = £432,609.58 against £432,609.59 (1p).

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` and GET `/api/rates` (25 Nov 2026–12 Feb 2027) were pulled **12 Dec 07:05:33Z**. Guest, reference, party-size and id fields are dropped from the saved extract.
- Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ12/`.
- **Pagination fault, sixteenth day.** The full pull returned 916 rows, 914 unique. Month pulls recovered 2 records (P09 26–27 Jun 2026; P11 26–29 Jun 2026), both outside every window.
- **Mapped rows: 734 live against 728 in `data/snapshots/2026-12-12/reservations.csv`.** The 6 differences are all Dec-2025-edge rows, outside every window.
- **`reservations.csv` vs 11 Dec: the only line removed is the P12 Booking.com stay of 8–11 Dec 2025 (£294.84, confirmed, booked 29 Nov 2025). It aged out of the window. No line was added. Confirmed** against the live pull.
  - Its last night (10 Dec 2025, £98.28) had already left last-365 yesterday. Today it moves only P12's `booking_profile` (bookings 75 → 74; median lead 29 → 31 d).
- Reservations and `/api/rates` agree on every unit-night in the next 60, in both P12 views (0 mismatches).

### What changed overnight (11 Dec 07:05Z → 12 Dec 07:05Z)
- **Mapped units: 0 new bookings, 0 cancellations, 0 date or amount changes, 0 new or changed block records, 0 records touched.** No mapped record has `modifiedAt` after 11 Dec 07:05Z. The latest mapped `created-at` is still 8 Dec 22:13. **This is the third quiet day in a row.**
- **`/api/rates`, 12 Dec–9 Feb: no availability or minimum-stay change on any mapped unit.** Prices moved only (see the pricelabs section).
- **Unmapped units (Smoobu record diff):**
  - **Scott Ellis:** the existing "Blocked channel" record (arrival 23 Nov) was **extended: departure 13 Dec → 17 Dec**, modified **11 Dec 20:24:06**. Separately, the Airbnb stay of 26–29 Dec was touched at 11 Dec 21:21:48; no kept field changed.
  - **EW19:** a **new "Blocked channel" record for 13–14 Dec** (1 n), created 11 Dec 20:23:29.
  - **EW13:** a **new "Blocked channel" record for 15–16 Dec** (1 n), created 11 Dec 20:23:40. The brief did not list this one (see below).
  - **EW13:** a **new Airbnb booking for 17–20 Dec** (3 n), created **12 Dec 02:44** (below).
  - The three blocks were made within 37 seconds (20:23:29–20:24:06Z), so they look like one Smoobu session. Who made them is NOT CHECKED: the Smoobu API carries no user.

### Forward occupancy (Smoobu, handback-aware per policy)
**Window roll:** next 30 is now 12 Dec–10 Jan (11 Dec: 11 Dec–9 Jan), and next 60 is 12 Dec–9 Feb. **11 Dec leaves both windows. 10 Jan enters the 30-day window and 9 Feb enters the 60-day window.**

**Booked next 30 (12 Dec–10 Jan): 95 of 205 non-blocked nights = 46.3%, £27,244.86 room revenue.** 11 Dec: 102/207 = 49.3%, £28,674.16.
**Booked next 60 (12 Dec–9 Feb): 119/385 = 30.9%, £32,648.05.** 11 Dec: 125/387 = 32.3%, £33,779.93.
**Continuing view (P12 inventory after 13 Dec counted, all else equal):**
- **Next 30: 105/233 = 45.1%, £29,286.96.** 11 Dec: 112/234 = 47.9%, £30,716.26.
- **Next 60: 129/443 = 29.1%, £34,690.15.** 11 Dec: 135/444 = 30.4%, £35,822.03.

**Excluded:** policy blocks P02, P03 and P07 fully, and **P06 from 4 Jan only**. Handed back: P08, P09 and P10 fully; P12 after 13 Dec (policy view only); P01 after 20 Dec. P01 is blocked to 20 Dec, so it has no inventory in either window.

**Reconciliation, handback-aware next 30 (102/207 → 95/205):**
- 11 Dec leaves: −7 booked (P04 £126.22, P05 £433.25, P06 £237.15, P11 £100.56, P12 £189.03, P13 £156.31, P20 £186.78 = **£1,429.30**). Inventory −8: those 7 plus P14 (open).
- 10 Jan enters: 0 booked. Inventory +6: P04, P05, P11, P13, P14 and P20 are open. P06 10 Jan is blocked; P12 10 Jan is after handback.
- Night-by-night, 12 Dec–9 Jan: **no state or value change.**
- 102 − 7 = **95**. 207 − 8 + 6 = **205**. £28,674.16 − £1,429.30 = **£27,244.86** (exact).

**Next 60, handback-aware (125/387 → 119/385):** the same 11 Dec nights leave. 9 Feb enters with **P05 booked (£297.43, the 6–11 Feb stay)** and 5 units open (P04, P11, P13, P14, P20). 125 − 7 + 1 = **119**. 387 − 8 + 6 = **385**. £33,779.93 − £1,429.30 + £297.43 = £32,648.06 against £32,648.05 (1p).

**Continuing:**
- Next 30: 112 − 7 = **105**. Inventory 234 − 8 + 7 = **233** (P12 10 Jan, open, also enters). £30,716.26 − £1,429.30 = **£29,286.96** (exact).
- Next 60: 135 − 7 + 1 = **129**. 444 − 8 + 7 = **443**. £35,822.03 − £1,429.30 + £297.43 = £34,690.16 against £34,690.15 (1p).
- **Continuing − handback-aware = P12 only:** +10 booked / +28 inventory / +£2,042.10 (next 30); +10 / +58 / +£2,042.10 (next 60).

**kpi_pack `forward_occ_30` runs 13 Dec–10 Jan** (29 nights, the span of the price files), so it leaves out tonight: P04 51.7%, P05 62.1%, P06 51.7% (68.1% ex-blocks), P11 44.8%, P12 100%, P13 41.4%, P20 51.7%. The Smoobu figures for 12 Dec–10 Jan are used here.

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue | Δ next 30 vs 11 Dec |
|---|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 | — |
| P04 | 16/30 / £1,985.55 | 16/60 | 26.7% | £1,985.55 | −1 / −£126.22 (11 Dec); 10 Jan open entered |
| P05 | 19/30 / £11,112.07 | 36/60 | 60.0% | £15,539.90 | −1 / −£433.25 |
| **P06** | **15/23 / £3,858.60** | 15/23 | 65.2% | £3,858.60 (block from 4 Jan) | −1 / −£237.15; 10 Jan blocked |
| P11 | 14/30 / £3,542.17 | 14/60 | 23.3% | £3,542.17 | −1 / −£100.56 |
| P12 | 2/2 / £378.06 (continuing 12/30 / £2,420.16) | 2/2 (continuing 12/60) | 100% (20.0%) | £378.06 (£2,420.16) | −1 / −£189.03 |
| P13 | 13/30 / £2,763.06 | 13/60 | 21.7% | £2,763.06 | −1 / −£156.31 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | — |
| P20 | 16/30 / £3,605.34 | 23/60 | 38.3% | £4,580.70 | −1 / −£186.78 |
| **Total** | **95/205 = 46.3% / £27,244.86** (continuing 105/233 = 45.1% / £29,286.96) | **119/385** (129/443) | **30.9%** (29.1%) | **£32,648.05** (£34,690.15) | −7 / −£1,429.30 |

### P06 Marylebone: block from 4 Jan; reopening unconfirmed (day 4)
- **No Smoobu change since 11 Dec.** The "Blocked channel" record still starts **4 Jan 2027** (last modified 8 Dec 18:12:18). No availability or minimum-stay change.
- Under policy, 12 Dec–3 Jan is counted as inventory. **Corentin still needs to confirm the reopening** (a-p06-reopen-0912, day 4). This is not a new proposal.
- **Next 30 (12 Dec–10 Jan): 15 booked / 23 non-blocked = 65.2%, £3,858.60**; 7 nights blocked (4–10 Jan). Next 60: 15/23, £3,858.60.
  - Calendar: **open 12–16 Dec (tonight included)**; booked 17–23 Dec; **open 24–26 Dec**; booked 27 Dec–3 Jan; blocked from 4 Jan.
  - Smoobu list prices now: 12–16 Dec 354 / 299 / 277 / 277 / 294 = **£1,501** (11 Dec: £1,667), min 4/4/2/2/2. 24–26 Dec 357 / 381 / 386 = **£1,124** (11 Dec: £1,306), min 3/2/2 (exact-only). These are list prices, not lost revenue.
  - PriceLabs differs from Smoobu on 13–15 Dec (311 / 289 / 296 against 299 / 277 / 277; `prices.csv`); Smoobu is used here.
- 11 Dec was booked. **Tonight (12 Dec) is open at £354, min 4.** It is the first night of a sellable 5-night run, not an orphan.

### P11 Camden
- **No Smoobu change since 11 Dec.** The 9–14 Dec Booking.com record is unchanged in every kept field (`modifiedAt` still 9 Dec 20:25:55): **£502.80 for 5 n**. Whether that total is stale is still NOT CHECKED.
- **Next 30 (12 Dec–10 Jan): 14/30 = 46.7%, £3,542.17** (11 Dec: 15/30, £3,642.73). The change is 11 Dec (booked, £100.56) leaving and 10 Jan (open) entering.
- Calendar: booked 12–13 Dec; **open 14–18 Dec (5 n, £946; min 3/3/3/2/2)**; booked 19–22 Dec; open 23–25 Dec (£672, exact-only); booked 26 Dec–2 Jan; open from 3 Jan (3–10 Jan 8 n, £1,353).
- **Next 60: 14/60 = 23.3%.**
- **Pace (kpi_pack `pace_30` = `pace_90`): 14 n / £3,542.17 vs STLY 13 n / £2,399.80 = +1 n / +£1,142.37 / +47.6%.** 11 Dec: +1 / +£1,125.93 / +44.7%. OTB lost 11 Dec 2026 (£100.56) and STLY lost 11 Dec 2025 (£117.00).
  - STLY is still incomplete (first Smoobu booking 9 Dec 2025), so it is not used to classify.
- **Class: Soft** (46.7% < 60%).

### P12 Mile End: both views; Smoobu since 11 Dec
- **No record touched since 11 Dec 07:05Z.** The 28 Dec–6 Jan Booking.com record is still `modifiedAt` 10 Dec 09:02:14. The "Blocked channel" record (14 Dec 2026–29 Jun 2029) is still `cancellation`, modified 3 Dec 18:55:26. There is no availability or minimum-stay change.
- Prices: open 15–27 Dec **£3,440 → £3,260** in Smoobu (26 Dec 274, 27 Dec 307). Still open for sale 15–27 Dec and from 6 Jan. **Handback status: unconfirmed, day 9.**

| View | Next 30 (12 Dec–10 Jan) | Next 60 (12 Dec–9 Feb) | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (last night 13 Dec)** | **2/2 = 100%, £378.06** | 2/2, £378.06 | 12–13 Dec: **2 n / £378.06 vs 2 n / £396.00 = 0 n / −£17.94 / −4.5%** (11 Dec: 0 n / −£26.91 / −4.5%) | n/a |
| **Continuing unit** | **12/30 = 40.0%, £2,420.16** | **12/60 = 20.0%** | 12 n / £2,420.16 vs 24 n / £4,897.39 = **−12 n / −£2,477.23 / −50.6%** (11 Dec −11 / −£2,384.14 / −47.7%) | 12 / £2,420.16 vs 49 / £8,257.53 = **−37 n / −£5,837.37 / −70.7%** (11 Dec −37 / −£5,846.34 / −69.1%) |

- Sources: handback-aware pace from `rm.metrics.on_the_books` on `data/snapshots/2026-12-12/reservations.csv`; continuing from kpi_pack `pace_30` / `pace_90`.
- **The change is the window roll only.** OTB lost 11 Dec 2026 (£189.03). STLY lost 11 Dec 2025 (£198.00); in the 30-day view it also gained a 10 Jan 2026 night (24 n either way, −£95.94 net).
- **Class:** handback-aware **Compressed** (100% on 2 nights; pace is inside ±10%, but forward occupancy ≥ 85% still applies). Continuing: **Soft**.

### P20 and P04: Smoobu since 11 Dec
- **P20: no record change, no availability or minimum-stay change.**
  - Next 30 **16/30 = 53.3%, £3,605.34** (11 Dec: 17/30, 56.7%). 11 Dec (booked, £186.78) left and 10 Jan (open) entered.
  - Next 60 23/60 = 38.3%, £4,580.70.
  - PriceLabs `listing_data` shows 53%, which agrees.
- **P04: no record change.**
  - Next 30 **16/30 = 53.3%, £1,985.55** (11 Dec: 17/30, 56.7%). 11 Dec (booked, £126.22) left and 10 Jan (open) entered.
  - 13–15 Dec is still min 2 (£473; time-bound, starts tomorrow). This conflicts with policy min 3 (a-reyhan-0912, confirm or revert).
- **Both units stay Soft.**

### Nights that lapsed unsold
**11 Dec (last night): 1 unit-night unsold. P14 £565** (min 4; special setup, numbers only). P04, P05, P06, P11, P12, P13 and P20 were booked. Unmapped: Scott Ellis was blocked; EW13 and EW19 were booked.

**Tonight (12 Dec), open at 07:05Z: 2 unit-nights, neither an orphan.**
- **P06 £354** (min 4; first night of the open 12–16 Dec run).
- **P14 £565** (min 4).
- Every other unit with inventory is booked tonight (P04, P05, P11, P12, P13, P20). Unmapped: Scott Ellis is blocked; EW13 and EW19 are booked.

Values are Smoobu list prices, not lost revenue.

### 7-day pickup, net of cancellations
- **Window:** bookings made 6–12 Dec to 07:05Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`). Cancellations are dated by `modifiedAt`. Mapped units only.
- **Gross made: 5 bookings / 36 n / £7,254.50**, all confirmed. **Cancelled in window: 1 / 5 n / £863.61** (P11 9–14 Dec, cancelled 6 Dec).
- **Net: +31 n / +£6,390.89 in both views, unchanged from 11 Dec.**
- **Reconciliation:** no booking was made or cancelled since the 11 Dec pull. 5 Dec, which left the window, had no booking made and no cancellation, so nothing dropped out.
- **Memo:** the P05 29 Jan–2 Feb extension (made 1 Nov, modified 6 Dec) is still in the window. Counting it gives +32 / +£6,651.75.
- The 6 Dec P11 cancellation leaves the window tomorrow. Net pickup would then rise to +36 n / +£7,254.50 with no new booking, so read tomorrow's figure with care.
- **Not in the portfolio (unmapped):** Scott Ellis +21 n / +£3,828.68 (made 10 Dec); EW19 +8 n / +£1,333.08 (22–30 Dec, made 6 Dec); EW13 +3 n / +£478.08 (17–20 Dec, made 12 Dec).

| Ref | Made 6–12 Dec (n / £) | Cancelled in window | Net n / £ |
|---|---|---|---|
| P05 | 9 / £1,917.74 (12–21 Jan) | — | +9 / +£1,917.74 |
| P06 | 15 / £3,858.60 (17–24 Dec £1,773.60; 27 Dec–4 Jan £2,085.00) | — | +15 / +£3,858.60 |
| P11 | 5 / £502.80 (9–14 Dec) | 5 / £863.61 | 0 / −£360.81 |
| P20 | 7 / £975.36 (31 Jan–7 Feb) | — | +7 / +£975.36 |
| Others | 0 | — | 0 |

- kpi_pack `pickup_7d` (gross) agrees: P05 1 / 9 / £1,917.74; P06 2 / 15 / £3,858.60; P11 1 / 5 / £502.80; P20 1 / 7 / £975.36.

### Pace vs STLY, other units
- **P01, P04, P05, P06, P14 and P20: UNKNOWN: no STLY.** No Smoobu booking was made on or before 12 Dec 2025 for their STLY windows. Earliest Smoobu bookings: P05 16 Feb 2026, P14 27 Apr 2026, P06 28 Apr 2026, P01 17 May 2026, P20 10 Oct 2026, P04 20 Oct 2026 (import).
- **P13: incomplete STLY.** kpi_pack `pace_30` = `pace_90`: 13 n / £2,763.06 vs **10 n / £1,410.99 = +3 n / +£1,352.07 / +95.8%** (11 Dec: +4 / +£1,508.39 / +106.9%). OTB lost 11 Dec (£156.31); STLY is unchanged. P13's first Smoobu booking was made 11 Dec 2025, so this is not like-for-like and is not used to classify.
- **P11** has incomplete STLY (above). **P12:** both views above.
- P02: kpi_pack 0 vs STLY 15 n / £1,737.38 (30) and 44 n / £4,663.20 (90). Blocked on purpose; not assessed.

### 18 Oct base rises: running effect, recomputed per unit
**Method (unchanged):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room revenue is `total_gbp` from the 12 Dec live pull. The measure is cumulative from 19 Oct, with no rolling window.
- **Result: every unit is identical to yesterday.** The script output matches the 11 Dec run line for line. No mapped booking was made, changed, cancelled or touched since 11 Dec 07:05Z.
- **Raised group (P01, P05, P06, P09, P11, P12), all stays: +82 n / +£19,791.98 (unchanged).** Made 42 stays / 182 n / £39,882.46; cancelled 19 / 100 n / £20,090.48.
- **Like-for-like** excludes the 7 P06 stays on reopened nights (34 n / £7,955.67). **Handback-aware: +38 n / +£9,794.21. Continuing: +48 n / +£11,836.31.** Both are unchanged.

| Unit | Net since 18 Oct (12 Dec) | 11 Dec | What changed |
|---|---|---|---|
| P01 | 0 / £0 | 0 / £0 | none (blocked to 20 Dec, handed back after) |
| P05 | +27 / +£8,580.95 | same | none (no P05 booking since 8 Dec) |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | same | none (no record touched; block still from 4 Jan) |
| P09 | −3 / −£244.70 | same | none (handed back 26 Nov) |
| P11 | −3 / −£1,527.55 | same | none (9–14 Dec record not touched again) |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | same | none (no P12 record touched since 10 Dec) |

- **Comparison groups:**
  - P04 **+57 n / +£7,094.93**, unchanged (+£4,607.53 if import stays without basePrice count as £0).
  - P13 +24 / +£4,219.45, unchanged. It is not a comparison unit: its base was raised 2 Dec.
  - Unraised units (P02, P08, P10, P14, P20): +62 / +£11,559.73, unchanged.
- Caveats as before: markup changes, stacked promotions, Airbnb hidden layers, Reyhan's overrides, P06 reopenings, and only 1–22 bookings per unit.

### Per-property table
**Column sources:**
- Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (12 Nov–11 Dec).
- Fwd occ30: Smoobu 12 Dec 07:05Z, 12 Dec–10 Jan, non-blocked nights, handback-aware; kpi_pack `market_occ_30` in brackets.
- Pace30: as above.
- Pickup 7d: bookings made 6–12 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 60.0% | £152.13 | £91.28 | no non-blocked night (36%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (46%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (51%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 73.3%† | £128.95† | £94.56† | **53.3% 16/30** (26%) | UNKNOWN: no STLY | 0 | **Soft** |
| P05 | St John's Wood | 73.3% | £503.12 | £368.96 | 63.3% 19/30 (47%); next 60 60.0% | UNKNOWN: no STLY | +9 / +£1,917.74 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 73.3% | £210.82 | £154.60 | 65.2% 15/23 non-blocked (45%) | UNKNOWN: no STLY | +15 / +£3,858.60 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (27%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 6.7% | £129.41 | £8.63 | handed back (47%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 46.7% | £106.12 | £49.52 | handed back (37%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 23.3% | £105.96 | £24.72 | handed back (32%) | — | 0 | Not classified: handed back |
| P11 | Camden | 60.0% | £183.91 | £110.34 | **46.7% 14/30** (42%) | +1 n / +£1,142.37 / +47.6% (STLY incomplete; not used) | 0 / −£360.81 | **Soft** |
| P12 | Mile End | 63.3% | £205.72 | £130.29 | **100% 2/2 to handback; continuing 40.0% 12/30** (39%) | **0 n / −£17.94 / −4.5% handback-aware; continuing −12 n / −£2,477.23 / −50.6%** | 0 (both views) | **Compressed (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 76.7% | £138.47 | £106.16 | 43.3% 13/30 (43%) | +3 n / +£1,352.07 / +95.8% (STLY incomplete; not used) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (39%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 70.0% | £198.76 | £139.13 | **53.3% 16/30** (36%); next 60 38.3% | UNKNOWN: no STLY | +7 / +£975.36 | **Soft** |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 1 (P12); On track 0; **Soft 5 (P04, P11, P13, P14, P20)**; Unclassifiable 8 (P01, P05, P06, P15–P19); Not classified 6 (P02, P03, P07, P08, P09, P10).
- **No class change.** P05 (63.3%) and P06 (65.2%) are the units nearest the 60% line. Each lost a booked night to the window roll.

**Last 365 nights** (kpi_pack `last365`, 12 Dec 2025–11 Dec 2026). Changed since yesterday: P02, P05, P06, P11, P12, P13 and P20.

| Ref | Occ | ADR | RevPAR | Revenue | Change |
|---|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 | — |
| P02 | 76.4% | £130.34 | £99.63 | £36,363.54 | −1 n / −£91.61 (11 Dec 2025 left) |
| P05 | 65.2% | £384.37 | £250.63 | £91,479.32 | +1 / +£433.25 |
| P06 | 42.7% | £232.87 | £99.53 | £36,327.07 | +1 / +£237.15 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 | — |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 | — |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 | — |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 | — |
| P11 | 83.8% | £174.53 | £146.32 | £53,407.64 | 0 n / −£16.44 (+£100.56 − £117.00) |
| P12 | 79.2% | £195.31 | £154.65 | £56,445.75 | 0 n / −£8.97 (+£189.03 − £198.00) |
| P13 | 85.2% | £156.73 | £133.55 | £48,744.55 | +1 / +£156.32 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 | — |
| P20 (short history) | 12.3% | £181.55 | £22.38 | £8,169.67 | +1 / +£186.78 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null). The live pull gives P04 41 n / £5,109.38, but the pack does not carry it.

**Booking profile** (kpi_pack `booking_profile`, confirmed, last 365). The only change since yesterday is **P12: 75 → 74 bookings, median lead 29 → 31 d**, because the 8–11 Dec 2025 stay aged out. Format: bookings, median lead, median stay, channel share.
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
- P12: 74, 31 d, 4 n (Booking.com 89.4 / Airbnb 10.6%).
- P13: 86, 22 d, 3 n (Booking.com 52.1 / Airbnb 47.0 / Agoda 0.9%).
- P14: 1, 57 d, 10 n (Airbnb 100%).
- P20: 12, 9 d, 7 n (Airbnb 100%).

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 12 Dec 07:05Z. P13 is read as one calendar.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.
- **Result: 0 orphan nights on mapped units in the next 60, in both P12 views** (11 Dec also 0). **Unmapped: one new orphan, EW13 16 Dec** (below).

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| P04 | 13–15 Dec | £473 (159/157/157), min 2 | Sellable. Min 2 conflicts with policy min 3 (confirm or revert, a-reyhan-0912). |
| P05 | 13–14 Dec | £874 (440/434), min 2 | Exact 2-night run. |
| P05 | 21 Dec; 29 Dec | £1,947; £2,407, min 1 | Bookable single nights. |
| P05 | 2–5 Feb | £1,666 (396/404/422/444), min 4/3/2/2 | Exact-only (days 31–60). |
| **P06** | **12–16 Dec (5 n, tonight included)** | **£1,501, min 4/4/2/2/2** | Sellable. |
| **P06** | **24–26 Dec (3 n)** | **£1,124, min 3/2/2** | **Exact-only.** |
| P11 | 23–25 Dec | £672, min 3/2/2 | Exact-only. |
| P20 | 26 Dec | £518, min 1 | Bookable single night. |
| P12 (continuing) | 15–27 Dec (13 n); 6 Jan–9 Feb | £3,260, min 3 (26–27 Dec min 2); £190–£218 | Not orphans. |
| **EW13 (unmapped)** | **16 Dec (1 n)** | **£202, min 3** | **ORPHAN.** It sits between the new 15 Dec block and the new 17–20 Dec Airbnb stay. |

### Gaps to fill (open nights next 30, 12 Dec–10 Jan, Smoobu 12 Dec 07:05Z): 110 nights handback-aware (128 continuing)
- **P13 (17):** 13–21 Dec (9 n, £1,709 / £1,861, min 2); 3–10 Jan (8 n, £1,227 / £1,487, min 3).
- **P11 (16):** **14–18 Dec (5 n, £946)**; 23–25 Dec (£672, exact-only); 3–10 Jan (8 n, £1,353).
- **P04 (14):** 13–15 Dec (£473, min 2); 20–23 Dec (£680); 4–10 Jan (£1,107).
- **P20 (14):** 14–18 Dec (£1,424, min 3/3/3/2/2); 26 Dec (£518, min 1); 3–10 Jan (£1,648).
- **P05 (11):** 13–14 Dec (£874); 21 Dec (£1,947, min 1); 29 Dec (£2,407, min 1); 4–10 Jan (£2,913).
- **P06 (8):** 12–16 Dec (£1,501); 24–26 Dec (£1,124, exact-only).
- **P14 (30):** every night at £565 (special setup; numbers only).
- **P12:** 0 handback-aware. **Continuing adds 18:** 15–27 Dec (£3,260) and 6–10 Jan (£1,071).
- **Check:** 17 + 16 + 14 + 14 + 11 + 8 + 30 + 0 = **110 = 205 − 95**. Continuing: 110 + 18 = **128 = 233 − 105**.

### Scott Ellis Gardens (3588993, unmapped, NOT in portfolio KPIs): 13–16 Dec block
**What the 13–16 Dec block is (Smoobu live pull 12 Dec 07:05Z): a Smoobu "Blocked channel" block, not a reservation.**
- No new record was created. **The existing "Blocked channel" record (arrival 23 Nov 2026, created 20 Nov 18:21) had its departure moved 13 Dec → 17 Dec at 11 Dec 20:24:06Z.** It covers 23 Nov–16 Dec nights.
- **Amounts:** price £0, no price elements, `is-blocked-booking` true. There is no channel, guest stay or revenue attached.
- **Owner stay or maintenance: NOT CHECKED.** Smoobu records neither the reason nor the user.
- Scott Ellis reservation records are unchanged in content: the Airbnb 21–26 Dec, Airbnb 26–29 Dec (touched 11 Dec 21:21:48, no kept field changed) and Booking.com 3–24 Jan stays.
- **Nights taken off sale:** 13–16 Dec were open on 11 Dec at **£345 / 323 / 312 / 328 = £1,308** (min 3/2/2/2; Smoobu `/api/rates` 11 Dec and `prices.csv` 11 Dec). Smoobu still carries rates on them (403 / 379 / 368 / 382), but `available` = 0. These are list prices, not lost revenue.
- `/api/rates`: 1–2 Jan min stay 3 → 2. No other availability or minimum-stay change.
- **Booking.com 3–24 Jan stay (Smoobu amounts, unchanged):** room **£3,828.68** incl. VAT, cleaning £150, total **£3,978.68**, **£182.32/n**. The 0.674-of-list question is still open (t-seg-bcom-1112).

**Scott Ellis next 30 / 60 (Smoobu; blocked nights excluded from the denominator):**

| Window | Before (11 Dec pull, 11 Dec–9 Jan / –8 Feb) | After (12 Dec pull, 12 Dec–10 Jan / –9 Feb) |
|---|---|---|
| Next 30 | 15 booked / 2 blocked / 13 open = **53.6%**, £3,938.79 | **16 / 5 / 9 = 64.0%, £4,121.10** |
| Next 60 | 29 / 2 / 29 = **50.0%**, £6,491.24 | **29 / 5 / 26 = 52.7%, £6,491.24** |

- **Next-30 reconciliation:**
  - 11 Dec (blocked) leaves, and 12 Dec (already blocked) stays in.
  - 10 Jan enters booked (+1 n, £182.32): £3,938.79 + £182.32 = £4,121.11 against £4,121.10 (1p).
  - **13–16 Dec move from open to blocked (−4 open).**
  - Without the new block the rate would be 16/29 = 55.2%, so the block alone adds about 8.8 points by shrinking the denominator. No night was sold.
- Next 60: 11 Dec (blocked) leaves; 9 Feb (open) enters; 13–16 Dec are blocked. Booked nights and revenue are unchanged.
- Counting blocks as occupied, next 30 = (16 + 5)/30 = 70%. This matches PriceLabs `listing_data` (next 30 70%, was 57%) and explains its rise.
- Scott Ellis open nights now: 17–20 Dec (4 n, £1,802, min 3/3/2/2) and 29 Dec–2 Jan (5 n, 894 / 863 / 934 / 661 / 540, min 4/4/4/2/2; not an orphan).

### EW19 (3593001) and EW13 (3593000), unmapped
- **EW19 13 Dec: a new Smoobu "Blocked channel" record, 13–14 Dec (1 n), created 11 Dec 20:23:29Z.** Price £0, no price elements; it is a block, not a reservation. Owner stay or maintenance is NOT CHECKED.
  - 13 Dec was open on 11 Dec at £214 (min 3).
  - It sits right after the Airbnb stay of 7–13 Dec. 14–21 Dec (8 n) stays open, so it creates no orphan.
  - **EW19 next 30: 10/30 = 33.3%, £1,629.72 (11 Dec) → 9 booked / 1 blocked / 20 open = 31.0% ex-blocks, £1,481.40.** 11 Dec (booked, £148.32) left; 10 Jan (open) entered; 13 Dec became blocked.
  - Next 60: 10/60 → 9/59 = 15.3%, £1,481.40.
- **EW13 15 Dec (not in the brief): a new "Blocked channel" record, 15–16 Dec, created 11 Dec 20:23:40Z.** It is a block, £0. 15 Dec was open on 11 Dec at £192 (min 3).
- **EW13 new booking: Airbnb 17–20 Dec (3 n), created 12 Dec 02:44.**
  - Amounts: room basePrice **£478.08** (£159.36/n), cleaning £150, total £628.08, commission £97.35. Lead time 5 days.
  - PriceLabs `get_pms_reservations` (live, booked 11–12 Dec) confirms it: status booked, rental revenue £478.08, commission £97.35, not cancelled.
  - Smoobu also lists elements labelled "Cancellation Host Fee" (£97.35) and "Cancellation Payout" (£530.73), while its type is not cancellation. What these labels mean is NOT CHECKED.
  - **EW13 next 30: 9/30 = 30.0%, £1,452.75 (11 Dec) → 11 booked / 1 blocked / 18 open = 37.9%, £1,788.69.** 11 Dec (booked, £142.15) left; +3 n / £478.08 entered; 15 Dec became blocked.
  - Next 60: 9/60 → 11/59 = 18.6%.
- **EW13 16 Dec is now an orphan:** 1 n, £202, min 3, between the 15 Dec block and the 17 Dec arrival.
- **PriceLabs is stale on EW13.** `data/snapshots/2026-12-12/prices.csv` still shows 15–19 Dec as available with no booking status, although PriceLabs has the reservation. This fits EW13 not being pushed in the overnight wave (last 11 Dec 07:50Z). EW19 13 Dec and Scott Ellis 13–16 Dec do show as Blocked in `prices.csv`.

### Notes for Corentin (confirm, not new proposals)
1. **P06 12 Dec–3 Jan reopened** (block still from 4 Jan, day 4). Is this intended? 8 nights are still open, including tonight.
2. **P04 min 2 on 13–15 Dec** (starts tomorrow) conflicts with policy min 3. **Confirm or revert.**
3. **P12 after 13 Dec (day 9):** still open 15–27 Dec and from 6 Jan in Smoobu (£3,260 for 15–27 Dec). **Confirm or revert.**
4. **P11 9–14 Dec:** Smoobu still shows £502.80 for 5 nights.
5. **Blocks made 11 Dec 20:23–20:24Z:** Scott Ellis 13–16 Dec (an extension of the existing block), EW19 13 Dec and EW13 15 Dec. Who made them, and why (owner stay or maintenance)? The EW13 block leaves 16 Dec as an orphan.
6. **Scott Ellis 3–24 Jan Booking.com:** £182.32 per night paid against £270.43 listed. Still unattributed.

Data gaps:
- **Reason for and author of the 11 Dec 20:23–20:24Z blocks** (Scott Ellis 13–16 Dec, EW19 13 Dec, EW13 15 Dec): NOT CHECKED. The Smoobu API carries no user and no reason.
- **EW13 17–20 Dec "Cancellation Host Fee" / "Cancellation Payout" elements:** meaning NOT CHECKED. Both Smoobu (type not cancellation) and PriceLabs (booked, `cancelled_on` null) show the stay as live.
- **PriceLabs `prices.csv` for EW13** is stale for 15–19 Dec (shows available).
- **Scott Ellis Booking.com pricing set-up** (markup, rate plans, promotions) is NOT CHECKED. Scott Ellis, EW13 and EW19 are not in `id_map.json` or `policy.json`.
- **P12 28 Dec–6 Jan:** the 10 Dec 09:02:14 touch is still unexplained (dropped fields). **P11 9–14 Dec:** whether £502.80 is stale is NOT CHECKED.
- **STLY:** none for P01, P04, P05, P06, P14 and P20 (pace UNKNOWN). P11 (from 9 Dec 2025) and P13 (from 11 Dec 2025) have incomplete STLY. P02 has STLY but is blocked on purpose.
- **kpi_pack `forward_occ_30`** covers 13 Dec–10 Jan (29 nights) and excludes tonight; Smoobu 12 Dec–10 Jan is used here.
  - The pack mixes P12 views: `forward_occ_30` is handback-aware, while pace, pickup and profile are continuing.
  - Its `pickup_7d` is gross.
- **Missing from kpi_pack:** P03 is not in Smoobu; P04 `last365` is null; P08, P09 and P10 forward occupancy are null (handed back); P15–P19 are not mapped. `missing` lists market, comps and channel_checks as empty (12 Dec copies not yet made when the pack was built).
- **P06:** the author of the block move is NOT CHECKED. **P12:** the owner agreement and Airbnb closure are NOT CHECKED.
- **Smoobu pagination:** the full pull missed 2 records and duplicated 2 ids; month pulls recovered them.
- **Lapsed-night and gap values** are Smoobu list prices, not lost revenue. **Revenue scope:** room only; Booking.com room revenue includes VAT.
- **PriceLabs connector:** one live read (`get_pms_reservations`, Smoobu, booked 11–12 Dec: 1 record, EW13). All other PriceLabs facts come from the `data/snapshots/2026-12-11/` and `2026-12-12/` files.
