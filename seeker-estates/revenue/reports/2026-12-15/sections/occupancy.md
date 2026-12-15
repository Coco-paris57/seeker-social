## Occupancy & performance

**Portfolio, last 30 nights (15 Nov–14 Dec 2026), 14 units with Smoobu history:** 176 n, £36,134.84, occupancy 41.9%, ADR £205.31, RevPAR £86.04 (source: `reports/2026-12-15/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded). The pack counts P12's booked 14 Dec night (£189.03, Booking.com 7–15 Dec stay); a strict handback-aware last 30 without it is 175 n / £35,945.81.
- **Why 184 n / £37,597.05 → 176 n / £36,134.84: window roll only.** Recomputed from the live Smoobu pull of 15 Dec 07:05Z.
  - 14 Nov leaves: −9 booked (P01 £152.13, P04 £109.42, P05 £414.75, P06 £180.33, P09 £126.61, P10 £105.96, P11 £229.29, P12 £177.07, P13 £155.68 = **£1,651.24**).
  - 14 Dec enters: +1 booked (P12 £189.03). P04 (£156), P05 (£449), P06 (£290), P11 (£171), P13 (£188 / £206), P14 (£565) and P20 (£261) lapsed unsold on 14 Dec.
  - 184 − 9 + 1 = **176**. £37,597.05 − £1,651.24 + £189.03 = **£36,134.84** (exact). Net −8 n / −£1,462.21.
  - By unit: P01, P04, P05, P06, P09, P10, P11, P13 each −1 n; P12 0 n (+£11.96: £177.07 out, £189.03 in); P20 unchanged. No night inside the window changed state or value.

**Last 365 nights (15 Dec 2025–14 Dec 2026):** 2,316 n, £433,090.26, occupancy 48.8%, ADR £187.00, RevPAR £91.27 (kpi_pack `portfolio_last365`; P04 excluded by the pack). 14 Dec pack: 2,319 n / £433,397.89.
- 14 Dec 2025 leaves: −4 n (P02 £124.00, P11 £117.00, P12 £141.78, P13 £113.88 = **£496.66**).
- 14 Dec 2026 enters: +1 n / **£189.03** (P12).
- 2,319 − 4 + 1 = **2,316**. £433,397.89 − £496.66 + £189.03 = **£433,090.26** (exact). Net −3 n / −£307.63.
- Changed units (kpi_pack `last365`): P02 277 n / £36,115.54 (−1 / −£124.00); P11 305 / £53,257.76 (−1 / −£117.00); P12 289 / £56,475.06 (0 / +£47.25); P13 311 / £48,786.98 (−1 / −£113.88). Live pull: P04 42 n / £5,235.60 (pack null); live total incl. P04 2,358 n / £438,325.86 = pack + P04 (exact).
- The P12 Booking.com 11–14 Dec 2025 record (£594.00) that left `reservations.csv` overnight carried exactly the 14 Dec 2025 night (£141.78 per night after basePrice); its other nights had already left the window.

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` (2025-10-01..2027-05-30, all pages plus month pulls) and GET `/api/rates` (25 Nov 2026–14 Feb 2027) pulled **15 Dec 07:05:19Z / 07:05:40Z**. Guest, reference, party-size and id fields dropped from the saved extract. Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ15/`.
- **Pagination fault, nineteenth day:** 917 rows, 915 unique; month pulls recovered the same 2 records (P09 26–27 Jun 2026; P11 26–29 Jun 2026), outside every window.
- **Mapped rows: 735 live vs 727 in `data/snapshots/2026-12-15/reservations.csv`.** The 8 live-only rows are the 7 Dec-2025-edge stays as before (P02 ×3, P12 ×4) plus the P12 11–14 Dec 2025 record that aged out of the csv; all outside every window. No csv-only row.
- **`reservations.csv` 14 → 15 Dec (728 → 727): one line removed, P12 Booking.com 11–14 Dec 2025 (£594.00, booked 14 Oct 2025). Nothing added or changed.** Confirms the Dispatcher.
- Reservations and `/api/rates` agree on every unit-night in the next 60, both P12 views (0 mismatches).
- **PriceLabs cross-check (live `get_pms_reservations`, Smoobu, booked 14–15 Dec): 0 records.**

### What changed overnight (14 Dec 07:05Z → 15 Dec 07:05Z)
- **Whole Smoobu account (mapped and unmapped): 0 new records, 0 removed, 1 touched.**
  - **Touched, no value change: P11 Booking.com 19–23 Dec** again (`modifiedAt` 13 Dec 13:39:15 → **14 Dec 11:28:41**). Dates, price £1,245.21, commission £186.78 and basePrice (£1,096.21) identical. No KPI effect. Cause NOT CHECKED.
- **`/api/rates` availability / minimum-stay changes, 15 Dec–11 Feb, all 18 Smoobu ids: only one: Scott Ellis 31 Dec min stay 4 → 3** (price £843 → £874). No mapped unit had an availability or min-stay change. P06 block from 4 Jan unchanged.
- Smoobu price moves ≥5% (open and closed nights) match the Dispatcher list: P05 every night 27 Dec–12 Jan up 8–11% (29 Dec £2,229 → £2,463; 4–11 Jan £378–402 → £417–449); P11 27 Dec +19% (£260 → £310), 29 Dec–2 Jan −7/−9%, 4–11 Jan −6% (4 Jan £161 → £151, 11 Jan £156 → £147); P20 27 Dec +15%, 3–5 Jan −5/−6% (3 Jan £207 → £196), 13 Jan −5%; P12 27 Dec £259 → £276, 29 Dec −14%, 13 Jan +5%; P04 15 Dec £154 → £134 (−13%), 13 Jan £138 → £145; P06 27 Dec +20%, 29 Dec −16%; EW13 3–12 Jan −6/−7% (165–179), 27 Dec £227 → £264; Scott Ellis 29 Dec £818 → £701, 30 Dec −5%, 7–9 Feb −6/−8%. Who made them: not assessed here (see the PriceLabs section).

### Forward occupancy (Smoobu, handback-aware per policy)
**Window roll:** next 30 is now 15 Dec–13 Jan, next 60 is 15 Dec–12 Feb. **14 Dec leaves both windows; 13 Jan enters the 30 and 12 Feb enters the 60.**

| View | Next 30 (15 Dec–13 Jan) | 14 Dec (14 Dec–12 Jan) | Next 60 (15 Dec–12 Feb) | 14 Dec (14 Dec–11 Feb) |
|---|---|---|---|---|
| **Handback-aware** | **95/200 = 47.5%, £26,775.55** | 94/201 = 46.8%, £26,562.47 | **118/380 = 31.1%, £32,050.01** | 118/381 = 31.0%, £32,050.01 |
| Continuing (P12 after 13 Dec counted) | **104/230 = 45.2%, £28,628.62** | 104/231 = 45.0%, £28,604.57 | **127/440 = 28.9%, £33,903.08** | 128/441 = 29.0%, £34,092.11 |

**Excluded:** policy blocks P02, P03, P07 fully and P06 from 4 Jan only. Handed back: P08, P09, P10 fully; P12 after 13 Dec (handback-aware view only); P01 after 20 Dec (blocked to 20 Dec, so no inventory).

**Reconciliation (each difference = window roll only; night-by-night 15 Dec–13 Jan / –12 Feb has no state or value change):**
- **14 Dec leaves:** handback-aware 0 booked, 7 open (P04, P05, P06, P11, P13, P14, P20: all lapsed). Continuing adds P12 booked (£189.03, the last night of the Booking.com stay).
- **Handback-aware next 30:** 13 Jan enters with **P05 booked (£213.08, 12–21 Jan stay)** and 5 open (P04, P11, P13, P14, P20; P06 blocked; P12 after handback). 94 − 0 + 1 = **95**; 201 − 7 + 6 = **200**; £26,562.47 + £213.08 = **£26,775.55** (exact).
- **Handback-aware next 60:** 12 Feb enters with 0 booked, 6 open (P04, P05, P11, P13, P14, P20). 118 booked unchanged; 381 − 7 + 6 = **380**; **£32,050.01** unchanged. Occupancy 31.0% → 31.1% from inventory only.
- **Continuing next 30:** 104 − 1 (P12 14 Dec) + 1 (P05 13 Jan) = **104**; 231 − 8 + 7 = **230**; £28,604.57 − £189.03 + £213.08 = **£28,628.62** (exact).
- **Continuing next 60:** 128 − 1 = **127**; 441 − 8 + 7 = **440**; £34,092.11 − £189.03 = **£33,903.08** (exact).
- **Continuing − handback-aware = P12 only:** +9 booked / +30 inventory / +£1,853.07 (next 30); +9 / +60 / +£1,853.07 (next 60).
- kpi_pack `forward_occ_30` runs 16 Dec–13 Jan (29 nights, price-file span) and leaves out tonight (e.g. P13 0.621 = 18/29; P05 0.655; P12 null). The Smoobu 15 Dec–13 Jan figures are used here. PriceLabs `listing_data` next 30 (counts blocks as occupied, per Dispatcher): P05 63%, P06 80%, P04 50%, P20 47%, P11 40%, P13 63%, P12 33%.

| Ref | Next 30 booked / revenue | Next 60 booked | Next 60 occ | Next 60 revenue | Δ next 30 vs 14 Dec |
|---|---|---|---|---|---|
| P01 | 0/0 (blocked to 20 Dec, then handed back) | 0/0 | — | £0 | — |
| P04 | 15/30 = 50.0% / £1,859.33 | 15/60 | 25.0% | £1,859.33 | 0 (14 Dec open left; 13 Jan open entered) |
| P05 | **20/30 = 66.7%** / £11,104.98 | 36/60 | 60.0% | £15,404.08 | **+1 / +£213.08** (14 Dec open left; 13 Jan booked entered) |
| P06 | 15/20 = 75.0% / £3,858.60 | 15/20 | 75.0% | £3,858.60 (block from 4 Jan) | 0 booked; inventory −1 (14 Dec open left; 13 Jan blocked) |
| P11 | 12/30 = 40.0% / £3,341.05 | 12/60 | 20.0% | £3,341.05 | 0 (14 Dec open left; 13 Jan open entered) |
| P12 | no inventory (continuing 9/30 = 30.0% / £1,853.07) | 0/0 (9/60) | — (15.0%) | £0 (£1,853.07) | continuing −1 / −£189.03 |
| P13 | 19/30 = 63.3% / £3,379.81 | 19/60 | 31.7% | £3,379.81 | 0 (14 Dec open left; 13 Jan open entered) |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | — |
| P20 | 14/30 = 46.7% / £3,231.78 | 21/60 | 35.0% | £4,207.14 | 0 (14 Dec open left; 13 Jan open entered) |
| **Total** | **95/200 = 47.5% / £26,775.55** (cont. 104/230 = 45.2% / £28,628.62) | **118/380** (127/440) | **31.1%** (28.9%) | **£32,050.01** (£33,903.08) | +1 / +£213.08 (cont. 0 / +£24.05) |

### Unit checks requested (Smoobu since 14 Dec 07:05Z)
- **P12 (handback day 12):** no record touched. The Booking.com 7–15 Dec stay (£1,512.23, 8 n, £189.03/n) **checked out this morning**; 14 Dec was its last (booked) night. **Smoobu has P12 open for sale from tonight: 15 Dec available, £199, min 3.** Open run **15–27 Dec (13 n, £2,978, min 3; 26–27 Dec min 2)** (14 Dec: £2,990) and from **6 Jan** (6–13 Jan £1,697). Booked 28 Dec–5 Jan (£1,853.07). Whether the 15 Dec night is live on the Airbnb / Booking.com listings: NOT CHECKED here (channel section).
- **P06:** no record change; block still from **4 Jan**. Open **15–16 Dec (£297 / £293 = £590, min 2, exact-only)** and **24–26 Dec (£382 / £404 / £425 = £1,211, min 3/2/2, exact-only)**. 14 Dec (£290) lapsed. Next 30 **15/20 = 75.0%, £3,858.60**.
- **P11:** 19–23 Dec record touched (no value change). **Darts 14–18 Dec: still unsold.** 14 Dec (£171) lapsed; **15–18 Dec open, £170 / £177 / £194 / £226 = £767, min 3/3/2/2.** Next 30 **12/30 = 40.0%, £3,341.05**.
- **P20:** no record or availability/min change. Open **15–18 Dec (£253 / £238 / £306 / £319 = £1,116, min 3/3/2/2)**; **26 Dec (£518, min 1)**; 3–13 Jan (11 n, £2,146). 14 Dec (£261) lapsed. Next 30 **14/30 = 46.7%, £3,231.78**.
- **P04:** no record change. 14 Dec (£156) lapsed, so **15 Dec is now a 1-night run (£134, min 2): unsellable tonight.** 20–23 Dec £688 (min 3/3/2/2; Reyhan's 22–23 Dec min 2 still live). 4–13 Jan £1,409. Next 30 **15/30 = 50.0%, £1,859.33**.
- **P05:** no record change. **Tonight booked.** 14 Dec (£449, 1-night run) lapsed as forecast. Open 21 Dec (£1,993, min 1), 29 Dec (£2,463, min 1), 4–11 Jan (8 n, £3,434). Next 30 **20/30 = 66.7%, £11,104.98**.
- **P13:** no record change. **The Airbnb 15–22 Dec stay (3090701, room £773.06 = £110.44/n, cleaning £150) arrives tonight**; 3064856 is closed the same nights in Smoobu (available 0, twin closure). 14 Dec (£188 / £206, 1-night run under min 3) lapsed as forecast. Next 30 **19/30 = 63.3%, £3,379.81**.

### P12: both views
| View | Next 30 | Next 60 | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (last night 13 Dec per policy)** | **no inventory** | no inventory | n/a | n/a |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (28 Dec–5 Jan) | 9/60 = 15.0% | 9 n / £1,853.07 vs 24 n / £4,665.79 = **−15 n / −£2,812.72 / −60.3%** (14 Dec −14 / −£2,663.41 / −56.6%) | 9 / £1,853.07 vs 46 / £7,719.75 = **−37 n / −£5,866.68 / −76.0%** (14 Dec −37 / −£5,819.43 / −74.0%) |
- Source: kpi_pack `pace_30` / `pace_90` (continuing). Change = window roll: OTB lost 14 Dec (£189.03); STLY lost 14 Dec 2025 (£141.78) and, in the 30-day view, gained 13 Jan 2026 (£102.06).
- Booking profile (kpi_pack, last 365) now 73 bookings (74), median lead 29 d (31), Booking.com 89.3% / Airbnb 10.7%: the 11–14 Dec 2025 Booking.com record aged out.
- **Class:** handback-aware **Not classified: handed back**; continuing **Soft**. Unchanged.

### Nights that lapsed unsold
- **14 Dec: 7 mapped unit-nights**, P04 £156 (min 2), P05 £449 (min 2, 1-night run), P06 £290 (min 2), P11 £171 (min 3, darts), P13 £188 / £206 (min 3, 1-night run), P14 £565 (min 3), P20 £261 (min 3) = **£2,080 list** (P13 at 3064856; Smoobu prices at 14 Dec 07:05Z, not lost revenue). Booked: P12 (continuing only). Unmapped: Scott Ellis and EW13 blocked; EW19 open (£198, min 3) lapsed.
- **Tonight (15 Dec), open at 07:05Z: 5 mapped unit-nights (handback-aware)**: **P04 £134 (min 2, 1-night run: unsellable)**, P06 £297 (min 2, first of exact 2-night run), P11 £170 (min 3, first of 4), P14 £565 (min 3), P20 £253 (min 3, first of 4) = £1,419 list. P05 and P13 booked. **P12 £199 (min 3) open in the continuing view.** Unmapped: Scott Ellis blocked; EW13 blocked; EW19 open (£194, min 3).

### 7-day pickup, net of cancellations
- **Window:** bookings made 9–15 Dec to 07:05Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`), cancellations by `modifiedAt`, mapped units only.
- **Gross made: 1 booking / 7 n / £773.06 (P13 Airbnb 15–22 Dec, made 13 Dec), confirmed. Cancelled in window: 0. Net: +7 n / +£773.06 in both P12 views. Forecast confirmed.**
- **Change from 14 Dec (+38 n / +£7,524.76):** the four 8 Dec bookings left the window: P05 12–21 Jan (9 n / £1,917.74), P06 17–24 Dec (7 n / £1,773.60) and 27 Dec–4 Jan (8 n / £2,085.00), P20 31 Jan–7 Feb (7 n / £975.36) = **4 / 31 n / £6,751.70**. No booking made 14 or 15 Dec (Smoobu and PriceLabs `get_pms_reservations` both 0). 38 − 31 = 7; £7,524.76 − £6,751.70 = £773.06 (exact).
- kpi_pack `pickup_7d` (gross) agrees: P13 1 / 7 / £773.06; every other unit 0.
- **Tomorrow (window 10–16 Dec), if no new booking:** still +7 n / +£773.06 (the P13 stay, made 13 Dec, leaves the window on 20 Dec).
- **Unmapped (not in portfolio), made 9–15 Dec:** Scott Ellis +21 n / +£3,828.68 room (made 10 Dec); EW13 +3 n / +£478.08 (made 12 Dec); EW19 0.

| Ref | Made 9–15 Dec (n / £) | Cancelled in window | Net n / £ | 14 Dec net |
|---|---|---|---|---|
| P05 | 0 | — | 0 | +9 / +£1,917.74 |
| P06 | 0 | — | 0 | +15 / +£3,858.60 |
| P13 | 7 / £773.06 (15–22 Dec) | — | +7 / +£773.06 | +7 / +£773.06 |
| P20 | 0 | — | 0 | +7 / +£975.36 |
| Others | 0 | — | 0 | 0 |

### Pace vs STLY, other units (kpi_pack, window 15 Dec–13 Jan / –14 Mar)
- **P01, P04, P05, P06, P14, P20: UNKNOWN: no STLY** (earliest Smoobu bookings P05 16 Feb 2026, P14 27 Apr, P06 28 Apr, P01 17 May, P20 10 Oct, P04 20 Oct 2026).
- **P11 `pace_30`:** 12 n / £3,341.05 vs 14 n / £2,772.80 = **−2 n / +£568.25 / +20.5%** (14 Dec +1 / +£1,175.25 / +54.3%). **`pace_90`:** 12 / £3,341.05 vs 21 / £3,959.48 = **−9 n / −£618.43 / −15.6%** (14 Dec −6 / −£11.43 / −0.3%). Cause: STLY lost 14 Dec 2025 (£117.00) and gained the Airbnb 2–6 Jan 2026 stay booked 15 Dec 2025 (4 n / £724.00); OTB unchanged. STLY incomplete (first booking 9 Dec 2025); not used to classify.
- **P13 `pace_30` = `pace_90`:** 19 n / £3,379.81 vs 13 n / £2,113.11 = **+6 n / +£1,266.70 / +59.9%** (14 Dec +5 / +£1,152.82 / +51.8%): STLY lost 14 Dec 2025 (£113.88, Booking.com 14–20 Dec 2025 stay). STLY incomplete (first booking 11 Dec 2025); not used to classify.
- P02: 0 vs STLY 13 n / £1,489.38 (30) and 42 n / £4,415.20 (90); blocked on purpose, not assessed.

### 18 Oct base rises: running effect, recomputed per unit
**Method unchanged:** stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp` from the 15 Dec live pull; cumulative.
- **Raised group (P01, P05, P06, P09, P11, P12): unchanged at +82 n / +£19,791.98** (made 42 / 182 n / £39,882.46; cancelled 19 / 100 n / £20,090.48). **Like-for-like** (ex 7 P06 reopened-night stays, 34 n / £7,955.67): **handback-aware +38 n / +£9,794.21; continuing +48 n / +£11,836.31.** Unchanged. No raised-group booking was made, changed or cancelled since 14 Dec 07:05Z (the P11 19–23 Dec touch changed no value).

| Unit | Net since 18 Oct (15 Dec) | What changed vs 14 Dec |
|---|---|---|
| P01 | 0 / £0 | none |
| P05 | +27 / +£8,580.95 | none; still no stay made at the 580 base |
| P06 | +40 / +£9,301.44 (lfl +6 / +£1,345.77) | none (block still from 4 Jan) |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | −3 / −£1,527.55 | none (19–23 Dec record touched again 14 Dec 11:28, values identical) |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |
- **Comparison:** P04 **+57 / +£7,094.93** (+£4,607.53 with import stays without basePrice at £0), unchanged. P13 +31 / +£4,992.51, unchanged. Unraised (P02, P08, P10, P14, P20) +62 / +£11,559.73, unchanged.

### Per-property table
Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (15 Nov–14 Dec). Fwd occ30: Smoobu 15 Dec 07:05Z, 15 Dec–13 Jan, non-blocked nights, handback-aware (kpi_pack `market_occ_30` in brackets). Pace30: kpi_pack `pace_30` (P12 continuing). Pickup: made 9–15 Dec, net.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 50.0% | £152.13 | £76.06 | no inventory (33%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (42%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (47%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 73.3%† | £129.71† | £95.12† | **50.0% 15/30** (24%) | UNKNOWN: no STLY | 0 | **Soft** |
| P05 | St John's Wood | 66.7% | £512.89 | £341.92 | 66.7% 20/30 (45%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 63.3% | £215.64 | £136.57 | 75.0% 15/20 non-blocked (40%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (25%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (43%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 40.0% | £102.71 | £41.08 | handed back (34%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 13.3% | £105.96 | £14.13 | handed back (30%) | — | 0 | Not classified: handed back |
| P11 | Camden | 63.3% | £172.75 | £109.41 | **40.0% 12/30** (40%) | −2 n / +£568.25 / +20.5% (STLY incomplete; not used) | 0 | **Soft** |
| P12 | Mile End | 70.0% | £204.70 | £143.29 | **no inventory after handback; continuing 30.0% 9/30** (35%) | continuing −15 n / −£2,812.72 / −60.3% | 0 | **Not classified: handed back (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 73.3% | £137.72 | £101.00 | 63.3% 19/30 (37%) | +6 n / +£1,266.70 / +59.9% (STLY incomplete; not used) | +7 / +£773.06 | Unclassifiable (60–85%, STLY incomplete) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (35%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 73.3% | £198.97 | £145.91 | **46.7% 14/30** (34%); next 60 35.0% | UNKNOWN: no STLY | 0 | **Soft** |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 0; On track 0; Soft 4 (P04, P11, P14, P20); Unclassifiable 9 (P01, P05, P06, P13, P15–P19); Not classified 7 (P02, P03, P07, P08, P09, P10, P12). **No class change vs 14 Dec.** P05 moved 63.3% → 66.7% (13 Jan entered booked); P06 71.4% → 75.0% (one open night left, one blocked night entered). P11 pace_30 flipped from +1 n to −2 n on STLY roll only.

**Booking profile** (kpi_pack, confirmed, last 365): only **P12** changed (above). Others as on 14 Dec (e.g. P05 64 / 44 d / 4 n / Airbnb 100%; P11 74 / 26 d / 4 n / Booking.com 54.7%; P13 87 / 21 d / 3 n / Booking.com 51.4%, Airbnb 47.8%; P20 12 / 9 d / 7 n / Airbnb 100%; P02 66 / 38 d / 4 n).

### Orphan gaps, next 60 (Smoobu `/api/rates` 15 Dec 07:05Z; P13 read as one calendar)
- **Mapped units: 0 orphan nights between two bookings, both P12 views** (14 Dec also 0).
- **Unsellable tonight (1-night run under min stay after a lapsed night, not between two bookings): P04 15 Dec** (£134, min 2; created by 14 Dec lapsing). Yesterday's two (P05 14 Dec, P13 14 Dec) lapsed as forecast.
- Single bookable nights (min 1): P05 21 Dec (£1,993), P05 29 Dec (£2,463), P20 26 Dec (£518). Exact-only runs: P06 15–16 Dec, P06 24–26 Dec, P11 23–25 Dec, P05 2–5 Feb.
- **EW13 16 Dec (unmapped): neither sold nor lapsed** (it is tomorrow night). Still open at **£400, min 1** (between the 15 Dec block and the 17 Dec arrival); bookable as one night, not an orphan by rule.

### Gaps to fill (open nights next 30, 15 Dec–13 Jan, Smoobu 15 Dec 07:05Z): 105 handback-aware (126 continuing)
- **P11 (18):** **15–18 Dec (4 n, £767, darts)**; 23–25 Dec (£673, exact-only); 3–13 Jan (11 n, £1,722).
- **P20 (16):** 15–18 Dec (£1,116, min 3/3/2/2); 26 Dec (£518, min 1); 3–13 Jan (11 n, £2,146).
- **P04 (15):** 15 Dec (£134, unsellable); 20–23 Dec (£688, min 3/3/2/2); 4–13 Jan (10 n, £1,409).
- **P05 (10):** 21 Dec (£1,993); 29 Dec (£2,463); 4–11 Jan (8 n, £3,434).
- **P13 (11):** 3–13 Jan (11 n, £1,787 / £1,835, min 3).
- **P06 (5):** 15–16 Dec (£590, exact-only); 24–26 Dec (£1,211, exact-only).
- **P14 (30):** every night £565 (special setup; numbers only).
- **P12:** 0 handback-aware; continuing adds 21: 15–27 Dec (£2,978) and 6–13 Jan (£1,697).
- **Check:** 18 + 16 + 15 + 10 + 11 + 5 + 30 = **105 = 200 − 95**; 105 + 21 = **126 = 230 − 104**. Values are Smoobu list prices, not lost revenue.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, NOT in portfolio KPIs
- **No Smoobu record created, changed or cancelled since 14 Dec 07:05Z** on any of the three.
- **Scott Ellis 31 Dec min stay: now 3 in Smoobu** (was 4 on 14 Dec; price £843 → £874). Only availability/min-stay change on the three units (15 Dec–11 Feb). Who made it: NOT CHECKED here.
- **Blocks (t-ew-blocks-1212):** Scott Ellis "Blocked channel" 23 Nov–17 Dec departure (covers 15–16 Dec) and EW13 15 Dec unchanged (modified 11 Dec 20:23–20:24Z). No new block. Reason/author NOT CHECKED.
- **Scott Ellis:** next 30 (15 Dec–13 Jan) **19 booked / 2 blocked / 9 open = 67.9% ex-blocks, £4,668.06** (14 Dec 18/3/9 = 66.7%, £4,485.74): 14 Dec (blocked) left; 13 Jan entered booked (+£182.32, Booking.com 3–24 Jan stay: room £3,828.68 incl. VAT, cleaning £150, total £3,978.68, £182.32/n). Next 60 29/2/29 = 50.0%, £6,491.24 (12 Feb open entered). Open: 17–20 Dec and 29 Dec–2 Jan (29 Dec £701 min 4, 30 Dec £734 min 4, 31 Dec £874 min 3, 1 Jan £622 min 2).
- **EW13:** next 30 **8 / 1 / 21 = 27.6%, £1,362.24** (14 Dec 9/1/20 = 31.0%, £1,504.39): 14 Dec booked (£142.15) left; 13 Jan open entered. Next 60 8/1/51 = 13.6%.
- **EW19:** next 30 **8 / 0 / 22 = 26.7%, £1,333.08** (unchanged): 14 Dec open (£198) lapsed and left; 13 Jan open entered. Next 60 8/0/52 = 13.3%. Tonight 15 Dec open (£194, min 3).

### Notes for Corentin (confirm or revert, not new proposals)
1. **P12 (handback day 12):** policy last night 13 Dec; the Booking.com stay checked out today and Smoobu shows P12 **open for sale from tonight** (15 Dec £199 min 3; 15–27 Dec £2,978; from 6 Jan).
2. **Scott Ellis 31 Dec min stay 4 → 3 is live in Smoobu** (matches PriceLabs).
3. Carried: Reyhan's P04 22–23 Dec min 2 (still live), EW13 16 Dec £400 min 1 (still live), P05 base 580.

Data gaps:
- **P12 15 Dec on OTAs:** live on Airbnb / Booking.com NOT CHECKED here (Smoobu only). Owner agreement / handback date NOT CHECKED.
- **Authors:** Scott Ellis 31 Dec min-stay change, 14 Dec 18:40Z price wave, 11 Dec blocks (Scott Ellis to 16 Dec, EW13 15 Dec), P11 19–23 Dec `modifiedAt` touches (13 Dec 13:39, 14 Dec 11:28): NOT CHECKED (Smoobu API carries no user or reason; `get_user_logs` not called in this section).
- **P13 15–22 Dec price (£110.44/n):** how it was reached NOT CHECKED here. kpi_summary P13 paid-vs-price excludes 3090701 nights (`prices.csv` rows for 3090701 carry no `ref`).
- **STLY:** none for P01, P04, P05, P06, P14, P20 (pace UNKNOWN); P11 and P13 STLY incomplete; P02 blocked on purpose.
- **kpi_pack:** `forward_occ_30` covers 16 Dec–13 Jan (29 n, excludes tonight; P12 null); pack mixes P12 views (forward handback-aware, last 30 / pace / pickup / profile continuing); `pickup_7d` is gross; P03 not in Smoobu; P04 `last365` null; P08–P10 forward null (handed back); P15–P19 not mapped; `missing` lists market, comps, channel_checks as empty.
- **Smoobu pagination:** full pull missed 2 records and duplicated 2 ids (nineteenth day); month pulls recovered them.
- **Revenue scope:** room only; Booking.com room revenue includes VAT. Lapsed/gap values are list prices, not lost revenue. Tomorrow's roll (if nothing changes): last 30 loses 15 Nov and gains 15 Dec (P05, P13 booked; P12 open).
- **PriceLabs connector (live, read-only):** one call, `get_pms_reservations` (Smoobu, booked 14–15 Dec: 0 records). Everything else from `data/snapshots/2026-12-15/`, `2026-12-14/` and the live Smoobu GET pull.
