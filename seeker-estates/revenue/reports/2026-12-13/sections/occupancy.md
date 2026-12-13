## Occupancy & performance

**Portfolio, last 30 nights (13 Nov–12 Dec 2026), 14 units with Smoobu history:** 188 n, £38,385.54, occupancy 44.8%, ADR £204.18, RevPAR £91.39 (source: `reports/2026-12-13/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded). Both P12 views give the same figure (no P12 night in the window is after 13 Dec).
- **Why nights stay at 188 but revenue rises £38,345.98 → £38,385.54: window roll only.** Recomputed from the live Smoobu pull of 13 Dec 07:06Z.
  - 12 Nov leaves: −6 booked (P01 £152.13, P05 £414.75, P06 £180.33, P08 £129.41, P10 £105.96, P20 £170.00 = **£1,152.58**).
  - 12 Dec enters: +6 booked (P04 £126.22, P05 £433.25, P11 £100.56, P12 £189.03, P13 £156.31, P20 £186.78 = **£1,192.15**). P06 (£354, min 4) and P14 (£565) lapsed unsold on 12 Dec.
  - 188 − 6 + 6 = **188**. £38,345.98 − £1,152.58 + £1,192.15 = £38,385.55 against the pack's £38,385.54 (1p rounding). Net +£39.57: the six nights entering are priced higher than the six leaving.
  - By unit: P01, P06, P08, P10 each −1 n (P01/P08/P10 blocked or handed back on 12 Dec; P06 open). P04, P11, P12, P13 each +1 n (none booked on 12 Nov). P05 (+£18.50) and P20 (+£16.78) were booked on both nights.

**Last 365 nights (13 Dec 2025–12 Dec 2026):** 2,319 n, £433,360.52, occupancy 48.9%, ADR £186.87, RevPAR £91.33 (kpi_pack `portfolio_last365`). 12 Dec pack: 2,316 n / £432,609.59.
- 12 Dec 2025 leaves: −2 n (P11 £117.00, P12 £198.00 = £315.00).
- 12 Dec 2026 enters: +5 n / £1,065.93 (the 6 nights above minus P04, which is null in the pack's last 365).
- 2,316 − 2 + 5 = **2,319**. £432,609.59 − £315.00 + £1,065.93 = **£433,360.52** (exact).

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` (2025-10-01..2027-05-30, all pages plus month pulls) and GET `/api/rates` (25 Nov 2026–12 Feb 2027) pulled **13 Dec 07:06:00Z**. Guest, reference, party-size and id fields dropped from the saved extract. Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ13/`.
- **Pagination fault, seventeenth day:** 916 rows, 914 unique; month pulls recovered the same 2 records as yesterday (P09 26–27 Jun 2026; P11 26–29 Jun 2026), outside every window.
- **Mapped rows: 734 live vs 727 in `data/snapshots/2026-12-13/reservations.csv`.** All 7 live-only rows are Dec-2025-edge stays (P02 ×3, P12 ×4), outside every window; no csv-only row.
- **`reservations.csv` vs 12 Dec (728 → 727): the only line removed is the P02 Booking.com stay 9–12 Dec 2025 (£274.83), aged out. Confirmed.** Its nights had already left last-365; today it moves only P02's `booking_profile` (67 → 66 bookings; median lead 37 → 38 d).
- Reservations and `/api/rates` agree on every unit-night in the next 60, both P12 views (0 mismatches).
- **PriceLabs cross-check (live `get_pms_reservations`, Smoobu, booked 12–13 Dec):** 1 record only, the EW13 Airbnb 17–20 Dec stay (made 12 Dec 02:44Z, £478.08, booked, not cancelled), already reported yesterday.

### What changed overnight (12 Dec 07:05Z → 13 Dec 07:06Z)
- **Whole Smoobu account (mapped and unmapped): 0 new records, 0 removed, 0 changed in any kept field; no record has `modifiedAt` after 12 Dec 07:05Z.** Fourth quiet day running for mapped units; first quiet day for Scott Ellis / EW13 / EW19 since the 11 Dec blocks.
- **`/api/rates` availability / minimum-stay changes, 13 Dec–10 Feb (all 18 Smoobu ids):** only two.
  - **P04 22–23 Dec min 3 → 2** (prices 169/171). PriceLabs log: **Reyhan, 13 Dec 01:35:50Z, date-specific override 22–23 Dec +2%, min 2.** This conflicts with policy `min_stay_rule` for P04 ("never open for less than 3 nights", Corentin 24 Oct) → **confirm or revert**, not a new proposal.
  - **EW13 16 Dec min 3 → 1, price £202 → £400** (below).
- **P05 base 550 → 580:** PriceLabs log shows **Reyhan, 13 Dec 01:31:36Z, source reviewPrices (web)**. No P05 booking or availability change followed.

### Forward occupancy (Smoobu, handback-aware per policy)
**Window roll:** next 30 is now 13 Dec–11 Jan, next 60 is 13 Dec–10 Feb. **12 Dec leaves both windows; 11 Jan enters the 30 and 10 Feb enters the 60.**

| View | Next 30 (13 Dec–11 Jan) | 12 Dec (12 Dec–10 Jan) | Next 60 (13 Dec–10 Feb) | 12 Dec (12 Dec–9 Feb) |
|---|---|---|---|---|
| **Handback-aware** | **89/203 = 43.8%, £26,052.70** | 95/205 = 46.3%, £27,244.86 | **114/383 = 29.8%, £31,753.32** | 119/385 = 30.9%, £32,648.05 |
| Continuing (P12 after 13 Dec counted) | **99/232 = 42.7%, £28,094.80** | 105/233 = 45.1%, £29,286.96 | **124/442 = 28.1%, £33,795.42** | 129/443 = 29.1%, £34,690.15 |

**Excluded:** policy blocks P02, P03, P07 fully and **P06 from 4 Jan only**. Handed back: P08, P09, P10 fully; P12 after 13 Dec (handback-aware view only); P01 after 20 Dec (blocked to 20 Dec, so no inventory).

**Reconciliation (each difference is the window roll; night-by-night 13 Dec–10 Jan / –9 Feb has no state or value change):**
- **12 Dec leaves (all four views):** −6 booked (P04 £126.22, P05 £433.25, P11 £100.56, P12 £189.03, P13 £156.31, P20 £186.78 = **£1,192.15**). Inventory −8: those 6 plus P06 and P14 (open, lapsed).
- **Handback-aware next 30:** 11 Jan enters with 0 booked, 6 open (P04, P05, P11, P13, P14, P20; P06 blocked, P12 after handback). 95 − 6 = **89**; 205 − 8 + 6 = **203**; £27,244.86 − £1,192.15 = £26,052.71 vs £26,052.70 (1p).
- **Handback-aware next 60:** 10 Feb enters with **P05 booked (£297.43, 6–11 Feb stay)** and 5 open (P04, P11, P13, P14, P20). 119 − 6 + 1 = **114**; 385 − 8 + 6 = **383**; £32,648.05 − £1,192.15 + £297.43 = £31,753.33 vs £31,753.32 (1p).
- **Continuing next 30:** as above plus P12 11 Jan (open) enters. 105 − 6 = **99**; 233 − 8 + 7 = **232**; £29,286.96 − £1,192.15 = £28,094.81 vs £28,094.80 (1p).
- **Continuing next 60:** 129 − 6 + 1 = **124**; 443 − 8 + 7 = **442**; £34,690.15 − £1,192.15 + £297.43 = £33,795.43 vs £33,795.42 (1p).
- **Continuing − handback-aware = P12 only:** +10 booked / +29 inventory / +£2,042.10 (next 30); +10 / +59 / +£2,042.10 (next 60).
- PriceLabs `listing_data` next 30/60 (counts blocks as occupied) agrees: P05 60/60%, P06 77/88% ((15+8)/30, (15+38)/60), P04 50/25%, P20 50/37%, P11 43/22%, P13 40/20%, P12 37/18% (continuing).
- kpi_pack `forward_occ_30` runs 14 Dec–11 Jan (29 nights, price-file span) and leaves out tonight; P12 is now null there (no inventory before handback). The Smoobu 13 Dec–11 Jan figures are used here.

| Ref | Next 30 booked / revenue | Next 60 booked | Next 60 occ | Next 60 revenue | Δ next 30 vs 12 Dec |
|---|---|---|---|---|---|
| P01 | 0/0 (all blocked/handed back) | 0/0 | — | £0 | — |
| P04 | 15/30 / £1,859.33 | 15/60 | 25.0% | £1,859.33 | −1 / −£126.22 (12 Dec); 11 Jan open entered |
| P05 | 18/30 / £10,678.82 | 36/60 | 60.0% | £15,404.08 | −1 / −£433.25 |
| P06 | 15/22 / £3,858.60 | 15/22 | 68.2% | £3,858.60 (block from 4 Jan) | 0 booked; inventory −1 (12 Dec open left; 11 Jan blocked) |
| P11 | 13/30 / £3,441.61 | 13/60 | 21.7% | £3,441.61 | −1 / −£100.56 |
| P12 | 1/1 / £189.03 (continuing 11/30 / £2,231.13) | 1/1 (11/60) | 100% (18.3%) | £189.03 (£2,231.13) | −1 / −£189.03 |
| P13 | 12/30 / £2,606.75 | 12/60 | 20.0% | £2,606.75 | −1 / −£156.31 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | — |
| P20 | 15/30 / £3,418.56 | 22/60 | 36.7% | £4,393.92 | −1 / −£186.78 |
| **Total** | **89/203 = 43.8% / £26,052.70** (cont. 99/232 = 42.7% / £28,094.80) | **114/383** (124/442) | **29.8%** (28.1%) | **£31,753.32** (£33,795.42) | −6 / −£1,192.15 |

### Unit checks requested (Smoobu since 12 Dec 07:05Z)
- **P06:** no record touched; "Blocked channel" still starts **4 Jan 2027**; no availability/min change. Calendar: open 13–16 Dec (4 n, £311/290/299/297 = **£1,197**, min 4/2/2/2; tonight open), booked 17–23 Dec, open 24–26 Dec (£379/406/410 = **£1,195**, min 3/2/2, exact-only), booked 27 Dec–3 Jan, blocked from 4 Jan. Next 30 **15/22 = 68.2%, £3,858.60** (12 Dec 15/23 = 65.2%: the open 12 Dec left the denominator). Reopening still unconfirmed (a-p06-reopen-0912, day 5).
- **P11:** no record touched; 9–14 Dec Booking.com still £502.80 / 5 n. **Darts 14–18 Dec: still open, all 5 nights available**, Smoobu 175/178/184/194/226 = **£957** (12 Dec £946), min 3/3/3/2/2. Next 30 **13/30 = 43.3%, £3,441.61**.
- **P12:** no record touched (28 Dec–6 Jan still modified 10 Dec 09:02:14; Blocked-channel 14 Dec 2026–29 Jun 2029 still type cancellation). Tonight (13 Dec) is the last booked night before handback. Smoobu still open for sale 15–27 Dec (**£3,017**, was £3,260; min 3, 26–27 Dec min 2) and from 6 Jan. Handback unconfirmed, day 10.
- **P20:** no record or availability/min change. Next 30 **15/30 = 50.0%, £3,418.56**; next 60 22/60 = 36.7%. 15 Dec now £258 (Smoobu = PriceLabs).
- **P04:** no record change. **13–15 Dec still open, min 2, £157/156/154 = £467** (tonight is the first night). Next 30 **15/30 = 50.0%, £1,859.33**. New min 2 on 22–23 Dec (above).
- **P05:** no record change. 13–14 Dec open (£453/450 = £903, min 2, exact 2-night run; tonight open); 21 Dec £1,991 and 29 Dec £2,232 (min 1). Next 30 **18/30 = 60.0%, £10,678.82**.

### P12: both views
| View | Next 30 | Next 60 | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (last night 13 Dec)** | **1/1 = 100%, £189.03** | 1/1 | 13 Dec: **1 n / £189.03 vs 1 n / £198.00 = 0 n / −£8.97 / −4.5%** (12 Dec: 0 / −£17.94 / −4.5%) | n/a |
| **Continuing** | **11/30 = 36.7%, £2,231.13** | 11/60 = 18.3% | 11 n / £2,231.13 vs 24 n / £4,801.45 = **−13 n / −£2,570.32 / −53.5%** (12 Dec −12 / −£2,477.23 / −50.6%) | 11 / £2,231.13 vs 48 / £8,059.53 = **−37 n / −£5,828.40 / −72.3%** (12 Dec −37 / −£5,837.37 / −70.7%) |
- Sources: handback-aware from `rm.metrics.on_the_books` on `data/snapshots/2026-12-13/reservations.csv`; continuing from kpi_pack `pace_30` / `pace_90`. Change = window roll: OTB lost 12 Dec 2026 (£189.03); STLY lost 12 Dec 2025 (£198.00) and, in the 30-day view, gained 11 Jan 2026 (£102.06).
- **Class:** handback-aware **Compressed** (1 of 1 night); continuing **Soft**.

### Nights that lapsed unsold
- **12 Dec: 2 unit-nights, P06 £354 (min 4) and P14 £565** (Smoobu list prices at 12 Dec 07:05Z, not lost revenue). Unmapped: Scott Ellis blocked; EW13 and EW19 booked.
- **Tonight (13 Dec), open at 07:06Z: 5 unit-nights, none an orphan.** P04 £157 (min 2, first of 3-night run), P05 £453 (min 2, first of exact 2-night run), P06 £311 (min 4, first of 4-night run), P13 £182 (min 2, first of 9-night run), P14 £565 (min 4). Booked: P11, P12, P20. Unmapped: Scott Ellis and EW19 blocked; EW13 booked.

### 7-day pickup, net of cancellations
- **Window:** bookings made 7–13 Dec to 07:06Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`), cancellations by `modifiedAt`, mapped units only.
- **Gross made: 5 bookings / 36 n / £7,254.50, all confirmed. Cancelled in window: 0.** **Net: +36 n / +£7,254.50 in both P12 views — exactly yesterday's forecast.** The rise from +31 / +£6,390.89 is the 6 Dec P11 cancellation (5 n / £863.61) leaving the window; no booking was made or cancelled since 12 Dec, and no booking made on 6 Dec left (all 5 were made 7–8 Dec).
- The P05 29 Jan–2 Feb extension memo (modified 6 Dec) also left the window.
- kpi_pack `pickup_7d` (gross) agrees: P05 1/9/£1,917.74; P06 2/15/£3,858.60; P11 1/5/£502.80; P20 1/7/£975.36.
- **Unmapped (not in portfolio):** Scott Ellis +21 n / +£3,828.68 (made 10 Dec); EW13 +3 n / +£478.08 (made 12 Dec); EW19 0 (its 22–30 Dec stay, made 6 Dec, left the window).

| Ref | Made 7–13 Dec (n / £) | Cancelled in window | Net n / £ |
|---|---|---|---|
| P05 | 9 / £1,917.74 (12–21 Jan) | — | +9 / +£1,917.74 |
| P06 | 15 / £3,858.60 (17–24 Dec £1,773.60; 27 Dec–4 Jan £2,085.00) | — | +15 / +£3,858.60 |
| P11 | 5 / £502.80 (9–14 Dec) | — | +5 / +£502.80 |
| P20 | 7 / £975.36 (31 Jan–7 Feb) | — | +7 / +£975.36 |
| Others | 0 | — | 0 |

### Pace vs STLY, other units (kpi_pack `pace_30` = `pace_90`)
- **P01, P04, P05, P06, P14, P20: UNKNOWN: no STLY** (earliest Smoobu bookings P05 16 Feb 2026, P14 27 Apr, P06 28 Apr, P01 17 May, P20 10 Oct, P04 20 Oct 2026).
- **P11:** 13 n / £3,441.61 vs 12 n / £2,282.80 = **+1 n / +£1,158.81 / +50.8%** (12 Dec +1 / +£1,142.37 / +47.6%; OTB lost £100.56, STLY lost 12 Dec 2025 £117.00). STLY incomplete (first booking 9 Dec 2025); not used to classify.
- **P13:** 12 n / £2,606.75 vs 10 n / £1,410.99 = **+2 n / +£1,195.76 / +84.7%** (12 Dec +3 / +£1,352.07 / +95.8%; OTB lost 12 Dec £156.31). STLY incomplete (first booking 11 Dec 2025); not used.
- P02: 0 vs STLY 15 n / £1,737.38 (30) and 44 n / £4,663.20 (90); blocked on purpose, not assessed.

### 18 Oct base rises: running effect, recomputed per unit
**Method unchanged:** stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp` from the 13 Dec live pull; cumulative.
- **Result: every unit identical to 12 Dec.** No mapped booking made, changed, cancelled or touched since 12 Dec 07:05Z.
- **Raised group (P01, P05, P06, P09, P11, P12): +82 n / +£19,791.98** (made 42 / 182 n / £39,882.46; cancelled 19 / 100 n / £20,090.48). **Like-for-like** (ex 7 P06 reopened-night stays, 34 n / £7,955.67): **handback-aware +38 n / +£9,794.21; continuing +48 n / +£11,836.31.** Unchanged.

| Unit | Net since 18 Oct (13 Dec) | What changed vs 12 Dec |
|---|---|---|
| P01 | 0 / £0 | none |
| P05 | +27 / +£8,580.95 | none in bookings. **Base moved again 550 → 580 (Reyhan, 13 Dec 01:31:36Z).** No P05 stay has been made at the 580 base; any P05 stay made from now mixes three bases (500 on 18 Oct, 550 on 20 Oct, 580 on 13 Dec) and is no longer a clean read of the 18 Oct rise. |
| P06 | +40 / +£9,301.44 (lfl +6 / +£1,345.77) | none (block still from 4 Jan) |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | −3 / −£1,527.55 | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |
- **Comparison:** P04 **+57 / +£7,094.93** (+£4,607.53 with import stays without basePrice at £0), unchanged. P13 +24 / +£4,219.45 (not a comparison unit). Unraised (P02, P08, P10, P14, P20) +62 / +£11,559.73, unchanged.

### Per-property table
Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (13 Nov–12 Dec). Fwd occ30: Smoobu 13 Dec 07:06Z, 13 Dec–11 Jan, non-blocked nights, handback-aware (kpi_pack `market_occ_30` in brackets). Pace30: kpi_pack `pace_30` (P12 both views). Pickup: made 7–13 Dec, net.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 56.7% | £152.13 | £86.21 | no inventory (35%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (44%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (50%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 76.7%† | £128.83† | £98.77† | **50.0% 15/30** (25%) | UNKNOWN: no STLY | 0 | **Soft** |
| P05 | St John's Wood | 73.3% | £503.96 | £369.57 | 60.0% 18/30 (46%) | UNKNOWN: no STLY | +9 / +£1,917.74 | Unclassifiable (60–85%, no STLY); exactly on the 60% line |
| P06 | Marylebone | 70.0% | £212.27 | £148.59 | 68.2% 15/22 non-blocked (43%) | UNKNOWN: no STLY | +15 / +£3,858.60 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (26%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 3.3% | £129.41 | £4.31 | handed back (46%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 46.7% | £106.12 | £49.52 | handed back (36%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 20.0% | £105.96 | £21.19 | handed back (32%) | — | 0 | Not classified: handed back |
| P11 | Camden | 63.3% | £179.52 | £113.70 | **43.3% 13/30** (42%) | +1 n / +£1,158.81 / +50.8% (STLY incomplete; not used) | +5 / +£502.80 | **Soft** |
| P12 | Mile End | 66.7% | £204.88 | £136.59 | **100% 1/1 to handback; continuing 36.7% 11/30** (37%) | **0 n / −£8.97 / −4.5% handback-aware; continuing −13 n / −£2,570.32 / −53.5%** | 0 | **Compressed (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 80.0% | £139.22 | £111.37 | 40.0% 12/30 (40%) | +2 n / +£1,195.76 / +84.7% (STLY incomplete; not used) | 0 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (38%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 70.0% | £199.56 | £139.69 | **50.0% 15/30** (34%); next 60 36.7% | UNKNOWN: no STLY | +7 / +£975.36 | **Soft** |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 1 (P12); On track 0; Soft 5 (P04, P11, P13, P14, P20); Unclassifiable 8 (P01, P05, P06, P15–P19); Not classified 6. **No class change.** P05 sits exactly on 60.0% (18/30): one more lapsed P05 night without a sale moves it to Soft.

**Last 365 (kpi_pack `last365`, 13 Dec 2025–12 Dec 2026), changed units only:** P05 239 n / £91,912.57 (+1 / +£433.25); P11 306 / £53,391.20 (0 / −£16.44); P12 289 / £56,436.78 (0 / −£8.97); P13 312 / £48,900.86 (+1 / +£156.31); P20 46 / £8,356.45 (+1 / +£186.78). Others unchanged from 12 Dec: P01 170 / £29,489.53; P02 279 / £36,363.54; P06 156 / £36,327.07; P07 42 / £5,623.70; P08 153 / £26,382.63; P09 161 / £18,381.24; P10 156 / £17,696.55; P14 10 / £4,098.40. P03, P04, P15–P19: UNKNOWN (pack null; live pull gives P04 42 n / £5,235.60, not carried by the pack).

**Booking profile** (kpi_pack, confirmed, last 365): only **P02** changed: 66 bookings, median lead 38 d, LOS 4 n, Airbnb 55.4 / Booking.com 41.3 / Direct 3.3%. All other units as on 12 Dec (e.g. P05 64 / 44 d / 4 n / Airbnb 100%; P11 74 / 26 d / 4 n / Booking.com 54.7%; P12 74 / 31 d / 4 n / Booking.com 89.4%; P13 86 / 22 d / 3 n / Booking.com 52.1%; P20 12 / 9 d / 7 n / Airbnb 100%).

### Orphan gaps, next 60 (Smoobu `/api/rates` 13 Dec 07:06Z; P13 read as one calendar)
- **Mapped units: 0 orphan nights, both P12 views** (12 Dec also 0). Single bookable nights: P05 21 Dec (£1,991, min 1), P05 29 Dec (£2,232, min 1), P20 26 Dec (£510, min 1). Exact-only runs: P05 13–14 Dec, P06 24–26 Dec, P11 23–25 Dec, P05 2–5 Feb.
- **EW13 16 Dec (unmapped): still open, but no longer an orphan by rule**: Smoobu now **£400, min 1** (12 Dec: £202, min 3), so it is bookable as one night. Source: PriceLabs date-specific override, **fixed £400, min 1, set by Reyhan 13 Dec 01:43–01:44Z** (four edits in 46 s: +50%, +80%, +100%, then fixed £400; PriceLabs log). PriceLabs raw `prices_3593000.json` shows price 400 but `user_price` 165 / `uncustomized_price` 177; Smoobu (live) carries **£400**, which is what is on sale. → **Reyhan edit: confirm or revert** (it doubles an orphan night that sits between a block and an arrival).

### Gaps to fill (open nights next 30, 13 Dec–11 Jan, Smoobu 13 Dec 07:06Z): 114 handback-aware (133 continuing)
- **P13 (18):** 13–21 Dec (9 n, £1,680 both ids, min 2); 3–11 Jan (9 n, £1,348 / £1,409, min 3).
- **P11 (17):** **14–18 Dec (5 n, £957)**; 23–25 Dec (£675, exact-only); 3–11 Jan (9 n, £1,508).
- **P04 (15):** 13–15 Dec (£467, min 2); 20–23 Dec (£675, min 3/3/2/2); 4–11 Jan (8 n, £1,138).
- **P20 (15):** 14–18 Dec (£1,388, min 3/3/3/2/2); 26 Dec (£510, min 1); 3–11 Jan (9 n, £1,860).
- **P05 (12):** 13–14 Dec (£903); 21 Dec (£1,991); 29 Dec (£2,232); 4–11 Jan (8 n, £3,134).
- **P06 (7):** 13–16 Dec (£1,197); 24–26 Dec (£1,195, exact-only).
- **P14 (30):** every night £565 (special setup; numbers only).
- **P12:** 0 handback-aware; continuing adds 19: 15–27 Dec (£3,017) and 6–11 Jan (£1,273).
- **Check:** 18 + 17 + 15 + 15 + 12 + 7 + 30 = **114 = 203 − 89**; 114 + 19 = **133 = 232 − 99**. Values are Smoobu list prices, not lost revenue.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, NOT in portfolio KPIs
- **No Smoobu record created, changed or cancelled since 12 Dec 07:05Z** on any of the three; no availability/min change except EW13 16 Dec (above).
- **The three 11 Dec 20:23–20:24Z blocks are all still there, unchanged:** Scott Ellis "Blocked channel" 23 Nov–17 Dec departure (covers 13–16 Dec), EW19 13–14 Dec, EW13 15–16 Dec. **No new block.** Reason/author still NOT CHECKED.
- **Scott Ellis:** next 30 (13 Dec–11 Jan) **17 booked / 4 blocked / 9 open = 65.4% ex-blocks, £4,303.42** (12 Dec: 16/5/9 = 64.0%, £4,121.10): 12 Dec (blocked) left; 11 Jan entered booked (+£182.32, the Booking.com 3–24 Jan stay). Next 60 29/4/27 = 51.8%, £6,491.24. Open: 17–20 Dec (£424/452/505/438, min 3/3/2/2) and 29 Dec–2 Jan. 3–24 Jan stay unchanged: room £3,828.68 incl. VAT, cleaning £150, total £3,978.68, £182.32/n.
- **EW13:** next 30 **10 / 1 / 19 = 34.5%, £1,646.54** (12 Dec 11/1/18 = 37.9%, £1,788.69): 12 Dec booked (£142.15) left; 11 Jan open entered. Next 60 10/1/49 = 16.9%. PriceLabs `prices.csv` has caught up (15 Dec Blocked, 17 Dec Booked check-in).
- **EW19:** next 30 **8 / 1 / 21 = 27.6%, £1,333.08** (12 Dec 9/1/20 = 31.0%, £1,481.40): 12 Dec booked (£148.32) left; 11 Jan open entered. Next 60 8/1/51 = 13.6%. 13 Dec (tonight) blocked; 14–21 Dec open.

### Notes for Corentin (confirm or revert, not new proposals)
1. **Reyhan, 13 Dec 01:35Z: P04 22–23 Dec min 2 (+2%)** — conflicts with policy P04 min-stay rule (never < 3). Same question as 13–15 Dec (a-reyhan-0912), which is still min 2 and starts tonight.
2. **Reyhan, 13 Dec 01:43–01:44Z: EW13 16 Dec fixed £400, min 1.**
3. **Reyhan, 13 Dec 01:31Z: P05 base 550 → 580.**
4. P06 12 Dec–3 Jan reopening (day 5); P12 still on sale after 13 Dec (day 10; tonight is the last night).

Data gaps:
- **Reason/author of the 11 Dec blocks** (Scott Ellis 13–16 Dec, EW19 13 Dec, EW13 15 Dec): NOT CHECKED (Smoobu API carries no user or reason).
- **EW13 16 Dec:** why PriceLabs `user_price` is 165 while `price` (and Smoobu) is 400: NOT CHECKED. EW13 17–20 Dec "Cancellation Host Fee / Payout" element labels: meaning NOT CHECKED.
- **STLY:** none for P01, P04, P05, P06, P14, P20 (pace UNKNOWN); P11 and P13 STLY incomplete; P02 blocked on purpose.
- **kpi_pack:** `forward_occ_30` covers 14 Dec–11 Jan (29 n, excludes tonight; P12 null); pack mixes P12 views (forward handback-aware, pace/pickup/profile continuing); `pickup_7d` is gross; P03 not in Smoobu; P04 `last365` null; P08–P10 forward null (handed back); P15–P19 not mapped; `missing` lists market, comps, channel_checks as empty.
- **P11 9–14 Dec £502.80:** whether stale NOT CHECKED. **P12 28 Dec–6 Jan** 10 Dec touch unexplained. P06 block author and P12 owner agreement NOT CHECKED.
- **Smoobu pagination:** full pull missed 2 records and duplicated 2 ids (seventeenth day); month pulls recovered them.
- **Revenue scope:** room only; Booking.com room revenue includes VAT. Lapsed/gap values are list prices, not lost revenue.
- **PriceLabs connector (live, read-only, one at a time):** `get_pms_reservations` (Smoobu, booked 12–13 Dec: 1 record, EW13); `get_user_logs` for P05, P04, EW13 (11–13 Dec); `get_listing_date_overrides` EW13 (13–31 Dec). Everything else from `data/snapshots/2026-12-13/` and `2026-12-12/`.
