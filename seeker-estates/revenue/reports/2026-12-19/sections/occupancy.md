## Occupancy & performance

**Portfolio, last 30 nights (19 Nov–18 Dec 2026), 14 units with Smoobu history:** 162 n, £34,919.60, occupancy 38.6%, ADR £215.55, RevPAR £83.14 (`reports/2026-12-19/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded).
- **18 Dec → 19 Dec, 165 n / £35,240.62 → 162 n / £34,919.60: window roll only.** `data/snapshots/2026-12-19/reservations.csv` is byte-identical to the 18 Dec file (725 rows).
  - 18 Nov leaves: −7 booked (P01 £152.13, P04 £127.08, P05 £458.77, P06 £214.20, P09 £102.71, P10 £105.96, P13 £127.08 = **£1,287.93**).
  - 18 Dec enters: +4 booked (P04 £109.39, P05 £493.69, P06 £253.37, P13 £110.44 = **£966.89**). P11 (£181), P14 (£565) and P20 (£245) lapsed unsold. P12 (£247) was open in the continuing view only.
  - 165 − 7 + 4 = **162**. £35,240.62 − £1,287.93 + £966.89 = £34,919.58; the pack has £34,919.60 (2p per-night rounding).
  - Changed units (kpi_pack `last30`): P01 11 n / 36.7% (−1). P04 21 n / £2,726.47 / ADR £129.83. P05 22 n / £11,358.97 / ADR £516.32. P06 20 n / £4,389.62 / ADR £219.48. P09 8 n / 26.7% (−1). P10 0 n (−1; ADR now UNKNOWN, 0 n). P13 23 n / £3,033.17 / ADR £131.88. The other units are unchanged.

**Last 365 nights (19 Dec 2025–18 Dec 2026):** 2,315 n, £434,679.50, occupancy 48.8%, ADR £187.77, RevPAR £91.61 (kpi_pack `portfolio_last365`; P04 excluded by the pack). On 18 Dec it was 2,315 n / £434,190.31.
- 18 Dec 2025 leaves: −3 n (P02 £108.27, P12 £146.16, P13 £113.88 = £368.31).
- 18 Dec 2026 enters: +3 n (P05 £493.69, P06 £253.37, P13 £110.44 = £857.50). P04's night is excluded along with P04.
- 2,315 − 3 + 3 = **2,315**. £434,190.31 − £368.31 + £857.50 = **£434,679.50** (exact).
- Per unit (kpi_pack `last365`): P01 170 n / 46.6% / ADR £173.47; P02 273 / 74.8% / £130.65; P05 243 / 66.6% / £386.37; P06 158 / 43.3% / £233.13; P07 42 / 11.5% / £133.90; P08 153 / 41.9% / £172.44; P09 161 / 44.1% / £114.17; P10 156 / 42.7% / £113.44; P11 305 / 83.6% / £174.62; P12 286 / 78.4% / £195.96; P13 311 / 85.2% / £156.83; P14 10 / 2.7% / £409.84; P20 47 / 12.9% / £181.77 (in Smoobu from Oct 2026). P04: UNKNOWN (`last365` null; in Smoobu since 20 Oct). P03, P15–P19: UNKNOWN (no Smoobu data).

**Sources and pull times.**
- Snapshot `data/snapshots/2026-12-19/` (reservations.csv 06:54Z, prices.csv 06:55Z, price file span 20 Dec 2026–17 Feb 2027) and, for the day-over-day diff, `data/snapshots/2026-12-18/`.
- Live Smoobu GET `/api/reservations` (2025-10-01..2027-05-30, full pull plus month pulls) and `/api/rates` (19 Dec 2026–17 Feb 2027, 18 apartments), pulled **19 Dec 06:57Z**, diffed record by record against the 18 Dec 06:57Z extracts. Guest, reference and party-size fields dropped.
- One PriceLabs `get_pms_reservations` call (Smoobu, booked 18–19 Dec): **0 rows**.
- Scripts and extracts: `/tmp/claude-0/s/091863761857/scratchpad/occupancy19/`.
- **Smoobu pagination fault, 23rd day:** full pull 922 rows / 920 unique ids; the month pulls added the same 2 records (P11 26–29 Jun 2026, Torrent Lodge 26–27 Jun 2026) and missed 1. Union 922 unique, identical id set to 18 Dec. All affected records are outside every window.

### What changed since 18 Dec 06:57Z (whole Smoobu account)
- **No booking created, cancelled or repriced, on any mapped or unmapped unit.** The 922-record union is the same set as yesterday; PriceLabs agrees (no Smoobu bookings made 18–19 Dec). The 7-day pickup is therefore unchanged.
- **One record touched: P20 Airbnb 27 Dec–3 Jan**, `modifiedAt` 15 Nov 22:58 → **18 Dec 15:03**. No other field changed in the GET payload: same dates, type "modification of booking", price £1,953.78 (room £1,803.78 in reservations.csv), commission £302.84. PriceLabs still shows 27 Dec–2 Jan booked. **Note:** this record's Smoobu price-details text reads "Cancellation Host Fee £302.84 / Cancellation Payout £1,650.94" (same text in yesterday's pull, so not new) while reservations.csv carries it as confirmed. Whether the stay is live on Airbnb is NOT CHECKED. If it were not, P20 next 30 would fall by 7 n / £1,803.78.
- **Availability and min stay, all 18 apartments, every night 19 Dec–16 Feb present in both pulls: no change**, except the window-edge night **16 Feb 2027 min stay 4 → 3 on P12 (open) and P06 (blocked)**. Same result from `prices.csv` 18 vs 19 Dec (20 Dec–16 Feb overlap): no change in `available`, `booking_status` or `min_stay` apart from those two cells.
- **Prices (list, not a recommendation):** PriceLabs = Smoobu on every open mapped night in `prices.csv` (max difference £0). Sum of Smoobu prices on the same open nights 20 Dec–16 Jan, 18 → 19 Dec: P12 £4,408 → £4,227 (−£181, 19 n), P05 −£89 (10 n), P20 −£25 (7 n), P11 −£23 (17 n), P04 −£22 (17 n), P13 −£5 (14 n), P06 −£1 (3 n), P14 unchanged (28 n at £565).
- PriceLabs `pl_kpis.csv`: EW13 `booking_pickup_past_30` 15 → 50 and EW19 14 → 66 (the 17 Dec long stays now counted). P13 Vrbo copy next 30 0.50 vs the Smoobu twins 0.53.

### Forward occupancy (Smoobu 19 Dec 06:57Z, handback-aware per policy)
**Window roll:** next 30 is now 19 Dec–17 Jan and next 60 is 19 Dec–16 Feb. 18 Dec leaves both; 17 Jan enters the 30 and 16 Feb enters the 60.

| View | Next 30 (19 Dec–17 Jan) | 18 Dec (18 Dec–16 Jan) | Next 60 (19 Dec–16 Feb) | 18 Dec (18 Dec–15 Feb) |
|---|---|---|---|---|
| **Handback-aware** | **94/196 = 48.0%, £25,516.26** | 97/197 = 49.2%, £26,270.09 | **113/376 = 30.1%, £29,938.39** | 117/377 = 31.0%, £30,905.29 |
| Continuing (P12 after 13 Dec counted) | **103/226 = 45.6%, £27,369.33** | 106/227 = 46.7%, £28,123.16 | **122/436 = 28.0%, £31,791.46** | 126/437 = 28.8%, £32,758.36 |

**Excluded from inventory:** policy blocks P02, P03, P07 fully and P06 from 4 Jan; handed back P08, P09, P10 fully, P12 after 13 Dec (handback-aware view only), P01 after 20 Dec (P01 is blocked 19–20 Dec, so no inventory; 20 Dec is its last managed night).

**Reconciliation (roll only):**
- 18 Dec leaves: 4 booked (P04 £109.39, P05 £493.69, P06 £253.37, P13 £110.44 = £966.89) and 3 open (P11, P14, P20; lapsed). Continuing adds P12, open.
- 17 Jan enters the 30: 1 booked (P05 £213.08, 12–21 Jan stay); 5 open (P04, P11, P13, P14, P20); P06 blocked. Continuing adds P12, open.
- 16 Feb enters the 60: 0 booked; 6 open (7 continuing).
- Handback-aware next 30: 97 − 4 + 1 = **94**; inventory 197 − 7 + 6 = **196**; £26,270.09 − £966.89 + £213.08 = £25,516.28 (live £25,516.26, 2p).
- Handback-aware next 60: 117 − 4 = **113**; 377 − 7 + 6 = **376**; £30,905.29 − £966.89 = £29,938.40 (live £29,938.39, 1p).
- Continuing: 106 − 4 + 1 = **103** / 227 − 8 + 7 = **226**; next 60 126 − 4 = **122** / 437 − 8 + 7 = **436**. Continuing − handback-aware = P12 only: +9 booked / +30 inventory / +£1,853.07 (28 Dec–6 Jan stay).
- kpi_pack `forward_occ_30` runs 20 Dec–17 Jan (29 n, price-file span), excludes tonight and counts blocked nights in the denominator (P04 0.379, P05 0.655, P06 0.414, P11 0.379, P13 0.483, P20 0.724). The Smoobu 19 Dec–17 Jan figures are used below.

| Ref | Next 30 booked / revenue | Next 60 booked | Next 60 occ | Next 60 revenue | Δ next 30 vs 18 Dec |
|---|---|---|---|---|---|
| P01 | 0/0 (blocked 19–20 Dec, then handed back) | 0/0 | — | £0 | — |
| P04 | 12/30 = **40.0%** / £1,531.14 | 12/60 | 20.0% | £1,531.14 | −1 / −£109.40 (18 Dec booked left; 17 Jan open entered) |
| P05 | 20/30 = 66.7% / £9,982.53 | 32/60 | 53.3% | £13,429.30 | 0 n / −£280.62 (18 Dec £493.69 left; 17 Jan £213.08 entered) |
| P06 | 13/16 = 81.2% / £3,351.86 | 13/16 | 81.2% | £3,351.86 (blocked from 4 Jan) | −1 / −£253.37; inventory −1 |
| P11 | 12/30 = **40.0%** / £3,341.05 | 12/60 | 20.0% | £3,341.05 | 0 (18 Dec open lapsed; 17 Jan open entered) |
| P12 | no inventory (continuing **9/30 = 30.0% / £1,853.07**) | 0/0 (9/60) | — (15.0%) | £0 (£1,853.07) | 0 |
| P13 | 15/30 = **50.0%** / £2,938.06 | 15/60 | 25.0% | £2,938.06 | −1 / −£110.44 (18 Dec booked left; 17 Jan open) |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | — |
| P20 | 22/30 = 73.3% / £4,371.62 | 29/60 | 48.3% | £5,346.98 | 0 (18 Dec open lapsed; 17 Jan open entered) |
| **Total** | **94/196 = 48.0% / £25,516.26** (cont. 103/226 = 45.6% / £27,369.33) | **113/376** (122/436) | **30.1%** (28.0%) | **£29,938.39** (£31,791.46) | −3 / −£753.83 (cont. same) |

### Unit notes (Smoobu 19 Dec 06:57Z)
- **P12 (handback day 16):** no record change. The 14 Dec 2026–29 Jun 2029 Blocked-channel record is still a cancellation (modified 3 Dec), so there is no handback block. Open tonight (£261, min 2) and 20–27 Dec: 19–27 Dec = 9 n, **£2,322** (min 2, 3 on 24–25 Dec). Booked 28 Dec–5 Jan (£1,853.07). Open 6–17 Jan: 12 n, £2,366. PriceLabs = Smoobu. Channel bookability NOT CHECKED.
- **P11:** 19 Dec arrival is in house, so the 18 Dec single-night problem is gone (18 Dec lapsed). Open 23–25 Dec (3 n, £679, min 2; £699 yesterday) and 3–17 Jan (15 n, £2,279).
- **P20:** 19 Dec arrival in house; 18 Dec (£245) lapsed. Open 26 Dec (£522, min 1; £539 yesterday), 3–7 Jan (5 n, £1,171, min 2) and 16–17 Jan (£470, min 3, run continues past the window). See the 27 Dec–3 Jan record note above.
- **P06:** 17–24 Dec Booking.com stay in house. Still open 24–26 Dec (£374 / £403 / £429 = £1,206, min 3/2/2; exact-only 3-night). Block from 4 Jan unchanged.
- **P04:** booked tonight (16–20 Dec stay). Open 20–23 Dec (4 n, £634, min 2) and 4–17 Jan (14 n, £1,754, min 3).
- **P05:** booked tonight (15–21 Dec stay). Open 21 Dec (£2,045, min 1), 29 Dec (£2,575, min 1) and 4–11 Jan (8 n, £3,372).
- **P13:** booked tonight (15–22 Dec stay). Open 3–17 Jan: 15 n, £2,454 on each twin.
- **P14:** open every night at £565 (min 3–4). Numbers only, per policy.
- **P01:** last managed night is tomorrow (20 Dec); 19–20 Dec blocked (inside the handback block set), so it ends with no further stays.

### Nights that lapsed unsold
- **18 Dec, 3 mapped unit-nights (handback-aware):** P11 £181 (min 2, 1-night run before an arrival), P14 £565 (min 4) and P20 £245 (min 2, 1-night run before an arrival) = **£991 at list price** (Smoobu 18 Dec 06:57Z; not lost revenue). Continuing adds P12 £247 → £1,238. Booked that night: P04, P05, P06, P13.
  - Unmapped: **Scott Ellis 18 Dec (£388, min 2) lapsed** and EW19 18 Dec (£247, min 2) lapsed. EW13 was booked.
- **Tonight (19 Dec), open at 06:57Z, 1 mapped unit-night (handback-aware): P14 £565 (min 4).** Continuing adds P12 £261 (min 2) → £826. Booked tonight: P04, P05, P06, P11, P13, P20.
  - Unmapped: **Scott Ellis open, £403, min 2 (19–20 Dec run, £770, ends at the 21 Dec Airbnb arrival)**; EW19 open £252, min 2 (19–21 Dec run, £687); EW13 booked.

### 7-day pickup, net of cancellations
- **Window:** bookings made 13–19 Dec to 06:57Z (Smoobu `created-at`; kpi_pack `pickup_7d` window), mapped units.
- **Gross 3 bookings / 23 n / £3,411.23; cancelled in window 1 / 8 n / £1,498.33 (P12). Net +15 n / +£1,912.90, unchanged from 18 Dec** (nothing was made on 12 Dec on a mapped unit, and nothing new was made).
  - P13 Airbnb 15–22 Dec, 7 n / £773.06 (made 13 Dec).
  - P20 Airbnb 8–16 Jan, 8 n / £1,139.84 (made 15 Dec).
  - P12 Booking.com 20–28 Dec, 8 n / £1,498.33 (made 15 Dec, cancelled 17 Dec): net 0.
- kpi_pack `pickup_7d` (confirmed only) agrees: P13 1 / 7 / £773.06; P20 1 / 8 / £1,139.84; others 0.
- **Unmapped (not in portfolio), made 13–19 Dec: +87 n / +£10,956.16** (EW13 35 n / £4,251.36; EW19 52 n / £6,704.80). The EW13 17–20 Dec stay (made 12 Dec, 3 n / £478.08) left the window; yesterday's total was +90 n / +£11,434.24.
- **Tomorrow (14–20 Dec), if no new booking:** the P13 booking (made 13 Dec) leaves, so mapped net becomes +8 n / +£1,139.84.

| Ref | Made 13–19 Dec (n / £) | Cancelled in window | Net n / £ | 18 Dec net |
|---|---|---|---|---|
| P12 | 8 / £1,498.33 (20–28 Dec) | 8 / £1,498.33 (17 Dec) | 0 | 0 |
| P13 | 7 / £773.06 (15–22 Dec) | — | +7 / +£773.06 | +7 / +£773.06 |
| P20 | 8 / £1,139.84 (8–16 Jan) | — | +8 / +£1,139.84 | +8 / +£1,139.84 |
| Others | 0 | — | 0 | 0 |

### Pace vs STLY (kpi_pack; windows 19 Dec–17 Jan and 19 Dec–18 Mar vs the same dates last year, as booked by 19 Dec 2025)
- **P01, P04, P05, P06, P14, P20: UNKNOWN, no STLY** (first Smoobu bookings later than 19 Dec 2025).
- **P11 moved sharply, from STLY alone:** `pace_30` 12 n / £3,341.05 vs **26 n / £4,139.90** = **−14 n / −£798.85 / −19.3%** (18 Dec: −2 n / +20.5%). The 6–20 Jan 2026 Airbnb stay (14 n, £1,594.95) was booked on 19 Dec 2025, so its 12 nights to 17 Jan now count as on-the-books last year (+12 n / +£1,367.10). `pace_90`: 12 / £3,341.05 vs 39 / £6,009.32 = **−27 n / −£2,668.27 / −44.4%** (18 Dec −15.6%); the same stay plus a 22–26 Jan 2026 Booking.com stay (4 n, £454.89, booked 19 Dec 2025) entered. P11's Smoobu history starts in early Dec 2025, so STLY is still incomplete and is not used to classify.
- **P12 (continuing):** `pace_30` 9 n / £1,853.07 vs 21 n / £4,236.08 = **−12 n / −£2,383.01 / −56.3%** (18 Dec: −13 / −57.7%; 18 Dec 2025 £146.16 left STLY). `pace_90`: 9 vs 43 / £7,290.04 = −34 n / −£5,436.97 / −74.6%. Handback-aware: n/a.
- **P13:** `pace_30` 15 n / £2,938.06 vs 13 n / £2,120.95 = **+2 n / +£817.11 / +38.5%** (18 Dec +3 / +43.9%; OTB lost 18 Dec £110.44, STLY lost 18 Dec 2025 £113.88 and gained 17 Jan 2026 £115.84). `pace_90`: 15 / £2,938.06 vs 14 / £2,236.79 = +1 n / +£701.27 / +31.4%. STLY incomplete (first booking 11 Dec 2025); not used.
- **OTB without STLY:** P05 20 n / £9,982.53 (30), 32 / £13,429.30 (90). P06 13 / £3,351.86. P20 22 / £4,371.62 (30), 29 / £5,346.98 (90).
- **P02:** STLY 9 n / £1,040.58 (30), 39 / £4,082.54 (90); blocked on purpose, not assessed.

### 18 Oct base rises: running effect, recomputed per unit (unchanged)
**Method:** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33; room `total_gbp` from `reservations.csv` (19 Dec), joined to the 19 Dec Smoobu pull for `created-at`/`modifiedAt`. Cumulative. All 725 rows matched.
- **Raised group (P01, P05, P06, P09, P11, P12), continuing: +82 n / +£19,791.98.** Handback-aware: +72 n / +£17,749.88.
- **Like-for-like** (excluding the 7 P06 reopened-night stays, 34 n / £7,955.67): handback-aware +38 n / +£9,794.21, continuing +48 n / +£11,836.31.
- No booking on any unit was made, changed or cancelled since 18 Dec 06:57Z, so every figure is unchanged.

| Unit | Net since 18 Oct (19 Dec) | Change vs 18 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none (handback after 20 Dec) |
| P05 | +27 / +£8,580.95 (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | none (block from 4 Jan) |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | −3 / −£1,527.55 (made 43 / £7,464.59, cancelled 46 / £8,992.14) | none |
| P12 | continuing +21 / +£3,681.84 (made 67 / £13,477.03, cancelled 46 / £9,795.19); handback-aware +11 / +£1,639.74 | none |

- **Comparison, all unchanged:** P04 +57 / +£7,094.93 (made 92 / £12,304.22, cancelled 35 / £5,209.29). P13 +31 / +£4,992.51 (made 48 / £7,953.31, cancelled 17 / £2,960.80). Unraised group (P02, P08, P10, P14, P20) +70 / +£12,699.57; within it P20 +61 / +£11,497.97 and P08 +9 / +£1,201.60.

### Per-property table
Columns: **Occ30 / ADR30 / RevPAR30** kpi_pack `last30` (19 Nov–18 Dec). **Fwd occ30** Smoobu 19 Dec 06:57Z, 19 Dec–17 Jan, non-blocked nights, handback-aware; kpi_pack `market_occ_30` in brackets. **Pace30** kpi_pack `pace_30` (P12 continuing). **Pickup** made 13–19 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 36.7% | £152.13 | £55.78 | no inventory (32%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (39%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (46%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £129.83† | £90.88† | **40.0% 12/30** (23%) | UNKNOWN: no STLY | 0 | **Soft** |
| P05 | St John's Wood | 73.3% | £516.32 | £378.63 | 66.7% 20/30 (44%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £219.48 | £146.32 | 81.2% 13/16 non-blocked (40%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (26%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (42%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 26.7% | £102.71 | £27.39 | handed back (32%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (29%) | — | 0 | Not classified: handed back |
| P11 | Camden | 53.3% | £162.14 | £86.48 | **40.0% 12/30** (38%) | −14 n / −£798.85 / −19.3% (STLY incomplete; not used) | 0 | **Soft** |
| P12 | Mile End | 63.3% | £207.61 | £131.48 | no inventory after handback; continuing **30.0% 9/30** (36%) | continuing −12 n / −£2,383.01 / −56.3% | 0 (continuing: +8 made, −8 cancelled) | **Not classified: handed back (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 76.7% | £131.88 | £101.11 | **50.0% 15/30** (35%) | +2 n / +£817.11 / +38.5% (STLY incomplete; not used) | +7 / +£773.06 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (33%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 73.3% | £198.97 | £145.91 | 73.3% 22/30 (32%); next 60 48.3% | UNKNOWN: no STLY | +8 / +£1,139.84 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases (import-batch stays carry the Smoobu `price`); `last365` null.

**Classes (handback-aware):** Compressed 0; On track 0; Soft 4 (P04, P11, P13, P14); Unclassifiable 9 (P01, P05, P06, P15–P19, P20); Not classified 7 (P02, P03, P07, P08, P09, P10, P12).
- **No class change vs 18 Dec.** Forward occupancy lower from the window roll only: P04 43.3% → 40.0%, P13 53.3% → 50.0%, P06 82.4% → 81.2%. P11 is now behind STLY on both windows as well as below 60% forward, but its STLY is incomplete so the class rests on forward occupancy as before.

**Booking profile** (kpi_pack, confirmed, last 365; unchanged vs 18 Dec): P05 64 bookings / median lead 44 d / LOS 4 / Airbnb 100%. P11 73 / 26 d / 4 / Booking.com 55.1%, Airbnb 43.0%, Agoda 1.9%. P12 72 / 29 d / 4 / Booking.com 89.2%, Airbnb 10.8%. P13 87 / 21 d / 3 / Booking.com 51.4%, Airbnb 47.8%, Agoda 0.9%. P20 13 / 9 d / 7 / Airbnb 100%. P06 39 / 12 d / 4 / Airbnb 73.8%, Booking.com 26.2%. P04 10 / 13 d / 4 / Airbnb 82.0%, Booking.com 18.0%. P01 20 / 15 d / 5 / Airbnb 79.9%. P14 1 / 57 d / 10 / Airbnb 100%.

### Orphan gaps, next 60 (Smoobu `/api/rates` 19 Dec 06:57Z; P13 read as one calendar)
- **Mapped units: 0 orphan nights between two bookings, both P12 views** (18 Dec: 0).
- **No unsellable single night tonight** (18 Dec had P11 and P20; both lapsed and both units are now in house).
- Single bookable nights (min 1): P05 21 Dec (£2,045), P05 29 Dec (£2,575), P20 26 Dec (£522).
- Exact-only run: P06 24–26 Dec (min 3/2/2, £1,206).
- **Unmapped:** EW19 30 Dec (£356, min 1) single night between the 22–30 Dec stay and the 31 Dec arrival; EW13 3 Jan (£208, min 1) single night before the 4 Jan arrival. Both bookable at min 1.

### Gaps to fill (open nights next 30, 19 Dec–17 Jan, Smoobu 19 Dec 06:57Z): 102 handback-aware (123 continuing)
- **P14 (30):** every night £565, £16,950 (special setup; numbers only).
- **P11 (18):** 23–25 Dec (£679, min 2); 3–17 Jan (15 n, £2,279).
- **P04 (18):** 20–23 Dec (4 n, £634, min 2); 4–17 Jan (14 n, £1,754, min 3).
- **P13 (15):** 3–17 Jan (15 n, £2,454 on each twin, min 2/3).
- **P05 (10):** 21 Dec (£2,045); 29 Dec (£2,575); 4–11 Jan (8 n, £3,372).
- **P20 (8):** 26 Dec (£522, min 1); 3–7 Jan (£1,171); 16–17 Jan (£470, min 3).
- **P06 (3):** 24–26 Dec (£1,206, exact-only).
- **P12:** 0 handback-aware; continuing adds 21: 19–27 Dec (9 n, £2,322) and 6–17 Jan (12 n, £2,366).
- **Check:** 30 + 18 + 18 + 15 + 10 + 8 + 3 = **102 = 196 − 94**; 102 + 21 = **123 = 226 − 103**. List prices, not lost revenue.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, NOT in portfolio KPIs
Room = Smoobu basePrice (live GET with price elements, 19 Dec). No record created, changed or cancelled on any of the three since 18 Dec.
- **Scott Ellis:** next 30 (19 Dec–17 Jan) **23 booked / 0 blocked / 7 open = 76.7%, £5,397.33** (18 Dec 22/0/8 = 73.3%, £5,215.01): 18 Dec open lapsed (£388); 17 Jan entered booked (+£182.32, Booking.com 3–24 Jan stay). Next 60 29/0/31 = 48.3%, £6,491.24 (unchanged).
  - **t-seg-bcom-1812 answer from Smoobu:** the open run is now **19–20 Dec only (2 n, £403 / £367, min 2 on both)**, ending at the 21 Dec Airbnb arrival. 21 Dec is not open (arrival). So "19–21 Dec" is open in Smoobu as a 2-night 19–21 Dec stay only. Whether Booking.com shows it is NOT CHECKED (channel section; bot check).
  - Then open 29 Dec–2 Jan (min 4/4/3/2/2) and from 24 Jan.
- **EW13:** next 30 **20/0/10 = 66.7%, £2,744.06** (18 Dec 20/0/10, £2,781.96): 18 Dec booked left (−£159.36), 17 Jan booked entered (+£121.47). Next 60 41/60 = 68.3%, £5,294.88 (18 Dec 42/60, £5,454.24). Booked tonight (17–20 Dec). Open 20–28 Dec (min 2–6) and 3 Jan.
- **EW19:** next 30 **26/0/4 = 86.7%, £3,653.97** (18 Dec 25/0/5 = 83.3%, £3,525.03): 18 Dec open lapsed (£247), 17 Jan booked entered (+£128.94). Next 60 56/60 = 93.3%, £7,522.13 (18 Dec 55/60). Open 19–21 Dec (min 2, £252 / £220 / £215) and 30 Dec (min 1).

### Notes for Corentin (confirm or revert, not new proposals)
1. **P12 (handback day 16):** still no handback block in Smoobu; 19–27 Dec (£2,322) and 6–17 Jan (£2,366) remain on sale, and PriceLabs cut the 20 Dec–16 Jan open nights by £181 overnight. Confirm whether P12 is still under management.
2. **P20 27 Dec–3 Jan Airbnb record:** touched in Smoobu 18 Dec 15:03 with no visible field change; its price-details text says "Cancellation Host Fee / Cancellation Payout". Confirm the stay is live (7 n / £1,803.78 room in next 30).
3. Carried over: P05 base 580; P06 24–26 Dec exact-only; P01 last managed night 20 Dec (blocked).

Data gaps:
- **STLY:** none for P01, P04, P05, P06, P14, P20 (pace UNKNOWN); incomplete for P11 and P13 (Smoobu history from Dec 2025), which is why P11's pace swung from +20.5% to −19.3% in one day. P02 blocked on purpose.
- **P20 27 Dec–3 Jan record status on Airbnb:** NOT CHECKED (Smoobu text mentions cancellation payout; Smoobu type and PriceLabs say booked). What the 18 Dec 15:03 modification changed is NOT CHECKED (the reservations GET without price elements shows no field change).
- **Scott Ellis 19–20 Dec on Booking.com:** NOT CHECKED (bot check); Smoobu shows it open at min 2.
- **P12 channel visibility** (Airbnb / Booking.com / Vrbo): NOT CHECKED.
- **kpi_pack limits:** `forward_occ_30` covers 20 Dec–17 Jan (29 n), excludes tonight, counts blocked nights, null for P08–P10 and P12; P12 views mixed (forward handback-aware, last 30 / pace / profile continuing); `pickup_7d` confirmed only, no cancellation netting; P03 not in Smoobu; P04 `last365` null; P15–P19 not mapped; `missing` = market, comps, channel_checks empty (so ARI/RGI and price percentiles are UNKNOWN for every unit).
- **Today's prices.csv starts 20 Dec:** tonight's (19 Dec) state and price come from the Smoobu live pull only.
- **Smoobu pagination:** full pull missed 1 record and duplicated 2 ids (23rd day); month pulls recovered it; all outside every window.
- **Smoobu clock offset:** still NOT RESOLVED (times quoted as Smoobu shows them).
- **Revenue scope:** room only; Booking.com room revenue includes VAT. Lapsed and gap values are list prices, not lost revenue.
- **Tomorrow's roll, if nothing changes:** last 30 loses 19 Nov and gains 19 Dec (P04, P05, P06, P11, P13, P20 booked; P14 open; P12 open in continuing view). Next 30 loses 19 Dec. 7-day pickup drops the P13 booking (net +8 n / +£1,139.84).
