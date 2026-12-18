## Occupancy & performance

**Portfolio, last 30 nights (18 Nov–17 Dec 2026), 14 units with Smoobu history:** 165 n, £35,240.62, occupancy 39.3%, ADR £213.58, RevPAR £83.91 (`reports/2026-12-18/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded).
- **17 Dec → 18 Dec, 166 n / £34,973.24 → 165 n / £35,240.62: window roll only** (`data/snapshots/2026-12-18/reservations.csv`).
  - 17 Nov leaves: −5 booked (P01 £152.13, P04 £109.42, P09 £102.71, P10 £105.96, P11 £229.29 = **£699.51**).
  - 17 Dec enters: +4 booked (P04 £109.39, P05 £493.69, P06 £253.37, P13 £110.44 = **£966.89**). P11 (£200), P14 (£565) and P20 (£272) lapsed unsold. P12 (£250) was open in the continuing view only.
  - 166 − 5 + 4 = **165**. £34,973.24 − £699.51 + £966.89 = **£35,240.62** (exact).
  - Changed units (kpi_pack `last30`): P01 12 n / 40.0% (−1). P04 21 n / £2,744.15 (−£0.03). P05 22 n / 73.3% / £11,324.04 (+1, +£493.69). P06 20 n / 66.7% (+1). P09 9 n (−1). P10 1 n (−1). P11 16 n / 53.3% / ADR £162.14 (−1). P13 23 n / 76.7% (+1).

**Last 365 nights (18 Dec 2025–17 Dec 2026):** 2,315 n, £434,190.31, occupancy 48.8%, ADR £187.56, RevPAR £91.50 (kpi_pack `portfolio_last365`; P04 excluded by the pack). On 17 Dec it was 2,314 n / £433,554.94.
- 17 Dec 2025 leaves: −2 n (P02 £108.27, P13 £113.88 = £222.15).
- 17 Dec 2026 enters: +3 n (P05 £493.69, P06 £253.37, P13 £110.44 = £857.50). P04's night is excluded along with P04.
- 2,314 − 2 + 3 = **2,315**. £433,554.94 − £222.15 + £857.50 = £434,190.29; the pack has £434,190.31 (2p per-night rounding).
- **`reservations.csv` went from 727 to 725 rows. Two P12 Booking.com records departing 17 Dec 2025 aged out:** one stay, 14–17 Dec 2025 (Smoobu `price` £425.33), and one cancellation, 10–17 Dec 2025. Their nights had already left the window, so the only effect is on P12's booking profile (73 → 72 bookings).

**Sources and pull times.**
- Snapshot `data/snapshots/2026-12-18/` (reservations.csv written 06:55Z).
- Live Smoobu GET `/api/reservations` (2025-10-01..2027-05-30, full pull plus month pulls) and `/api/rates` (18 Dec 2026–16 Feb 2027, 18 apartments), pulled **18 Dec 06:57Z**. Guest, reference and party-size fields were dropped.
- One PriceLabs `get_pms_reservations` call (Smoobu, booked 16–18 Dec).
- Scripts and extracts are in `/tmp/claude-0/s/091863761857/scratchpad/occupancy18/`.
- **New container:** yesterday's snapshot and yesterday's Smoobu extracts are not available. Day-over-day comparisons use `reports/2026-12-17/` (the section and `kpi_pack.json`).
- **Smoobu pagination fault, 22nd day:** the full pull returned 922 rows / 920 unique ids. The month pulls added 2 (the same P11 26–29 Jun 2026 record as before, plus a Torrent Lodge 26–27 Jun 2026 record) and missed 1. Union: 922 unique. All of the affected records are outside every window.

### What changed in Smoobu since 17 Dec 07:05Z (whole account)
- **Mapped units: no booking created, no booking cancelled.** PriceLabs (`get_pms_reservations`, booked 16–18 Dec) agrees: it shows only the two unmapped bookings below. This matches the Dispatcher's "no booking on 16, 17 or 18 Dec", which is true for the **mapped** units only.
- **P04 Airbnb 24–27 Dec: record modified 17 Dec 19:02 (Smoobu clock).** The record now carries a £120 additional-guest fee element. The room value is **unchanged**: £345.01 in `reservations.csv`, and P04's next-30 revenue reconciles exactly to yesterday's figure minus the 17 Dec night. What exactly was modified is NOT CHECKED, because yesterday's record is not stored on this container.
- **Unmapped, NEW: EW13 Airbnb 4 Jan–8 Feb 2027, 35 n, room £4,251.36 (£121.47/n), made 17 Dec 14:33.**
- **Unmapped, NEW: EW19 Airbnb 31 Dec 2026–21 Feb 2027, 52 n, room £6,704.80 (£128.94/n), made 17 Dec 17:20.** PriceLabs shows both as `booked`, with the same room revenue.
- **Unmapped: Scott Ellis "Blocked channel" record for the night of 17 Dec (17–18 Dec), created 17 Dec 15:59 (Smoobu clock).** 17 Dec was taken off sale on the day itself.
- **Rates (Smoobu 06:57Z), unmapped units:**
  - EW19 18–20 Dec is now **min 2** (Smoobu showed min 3 yesterday, against PriceLabs 2).
  - Scott Ellis 18–20 Dec is **available 1, min 2** (£388 / £422 / £380). This is a 3-night open run that ends at the 21 Dec Airbnb arrival.
- **Mapped availability and min stay:** every mapped unit-night in the next 30 and 60 reconciles to yesterday's counts through the window roll alone (see below). No mapped night changed state. Night-by-night min-stay changes are **NOT CHECKED**: yesterday's rates extract is not on this container.

### Forward occupancy (Smoobu, handback-aware per policy)
**Window roll:** next 30 is now 18 Dec–16 Jan and next 60 is 18 Dec–15 Feb. **17 Dec leaves both windows; 16 Jan enters the 30 and 15 Feb enters the 60.**

| View | Next 30 (18 Dec–16 Jan) | 17 Dec (17 Dec–15 Jan) | Next 60 (18 Dec–15 Feb) | 17 Dec (17 Dec–14 Feb) |
|---|---|---|---|---|
| **Handback-aware** | **97/197 = 49.2%, £26,270.09** | 100/198 = 50.5%, £27,023.90 | **117/377 = 31.0%, £30,905.29** | 121/378 = 32.0%, £31,872.19 |
| Continuing (P12 after 13 Dec counted) | **106/227 = 46.7%, £28,123.16** | 109/228 = 47.8%, £28,876.97 | **126/437 = 28.8%, £32,758.36** | 130/438 = 29.7%, £33,725.26 |

**Excluded from inventory:**
- Policy blocks: P02, P03 and P07 fully, and P06 from 4 Jan.
- Handed back: P08, P09 and P10 fully; P12 after 13 Dec (handback-aware view only); P01 after 20 Dec. P01 is blocked from 18 to 20 Dec, so it has no inventory.

**Reconciliation (roll only; no mapped night changed state or value):**
- **17 Dec leaves:**
  - 4 booked: P04 £109.39, P05 £493.69, P06 £253.37, P13 £110.44 = £966.89.
  - 3 open (P11, P14, P20, all lapsed). The continuing view adds P12, open.
- **16 Jan enters the 30:**
  - 1 booked: P05 £213.08 (12–21 Jan stay).
  - 5 open: P04, P11, P13, P14, P20 (P20's 8–16 Jan stay departs that day). P06 is blocked. The continuing view adds P12, open.
- **15 Feb enters the 60:** 0 booked; 6 open (7 continuing).
- **Handback-aware next 30:** 100 − 4 + 1 = **97**; inventory 198 − 7 + 6 = **197**; £27,023.90 − £966.89 + £213.08 = **£26,270.09** (exact).
- **Handback-aware next 60:** 121 − 4 = **117**; inventory 378 − 7 + 6 = **377**; £31,872.19 − £966.89 = £30,905.30 (live £30,905.29, 1p).
- **Continuing:** 109 − 4 + 1 = **106** / 228 − 8 + 7 = **227** / £28,876.97 − £753.81 = **£28,123.16**. Next 60: 130 − 4 = **126** / 438 − 8 + 7 = **437** / £32,758.36.
- **Continuing − handback-aware is P12 only:** +9 booked / +30 inventory / +£1,853.07 (the 28 Dec–6 Jan stay).
- kpi_pack `forward_occ_30` runs 19 Dec–16 Jan (the 29-night price-file span), excludes tonight and counts blocked nights in the denominator (for example P06 0.448, P04 0.414, P13 0.517, P20 0.759). The Smoobu 18 Dec–16 Jan figures are used here.

| Ref | Next 30 booked / revenue | Next 60 booked | Next 60 occ | Next 60 revenue | Δ next 30 vs 17 Dec |
|---|---|---|---|---|---|
| P01 | 0/0 (blocked 18–20 Dec, then handed back) | 0/0 | — | £0 | — |
| P04 | 13/30 = **43.3%** / £1,640.54 | 13/60 | 21.7% | £1,640.54 | −1 / −£109.39 (17 Dec booked left; 16 Jan open entered) |
| P05 | 20/30 = 66.7% / £10,263.15 | 33/60 | 55.0% | £13,922.99 | 0 n / −£280.61 (17 Dec £493.69 left; 16 Jan £213.08 entered) |
| P06 | 14/17 = 82.4% / £3,605.23 | 14/17 | 82.4% | £3,605.23 (blocked from 4 Jan) | −1 / −£253.37; inventory −1 (17 Dec booked left; 16 Jan blocked) |
| P11 | 12/30 = 40.0% / £3,341.05 | 12/60 | 20.0% | £3,341.05 | 0 (17 Dec open lapsed; 16 Jan open entered) |
| P12 | no inventory (continuing **9/30 = 30.0% / £1,853.07**) | 0/0 (9/60) | — (15.0%) | £0 (£1,853.07) | 0 |
| P13 | 16/30 = **53.3%** / £3,048.50 | 16/60 | 26.7% | £3,048.50 | −1 / −£110.44 (17 Dec booked left; 16 Jan open) |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | — |
| P20 | 22/30 = 73.3% / £4,371.62 | 29/60 | 48.3% | £5,346.98 | 0 (17 Dec open lapsed; 16 Jan open entered) |
| **Total** | **97/197 = 49.2% / £26,270.09** (cont. 106/227 = 46.7% / £28,123.16) | **117/377** (126/437) | **31.0%** (28.8%) | **£30,905.29** (£32,758.36) | −3 / −£753.81 (cont. same) |

### Unit notes (Smoobu 18 Dec 06:57Z)
- **P12 (handback day 15):**
  - No record change; there is still no handback block in Smoobu.
  - Open 18–27 Dec: 10 n, **£2,643**, min 2 except 3 on 24–25 Dec. Tonight is £247 (min 2).
  - Booked 28 Dec–5 Jan (the 28 Dec–6 Jan stay, £1,853.07).
  - Open 6–16 Jan: 11 n, £2,276.
  - **PriceLabs = Smoobu on all 51 open P12 nights in `prices.csv` (max difference £0).** Yesterday Smoobu was £13–£16 above. The pack shows the last push at 17 Dec 16:37:13Z.
  - PriceLabs `pl_kpis.csv`: the Smoobu listing and the Vrbo copy both show 0/30/15% (next 7/30/60). Yesterday the Vrbo copy showed 43/57/28%, so it has now caught up with the cancellation.
  - Whether P12 is bookable on Airbnb, Booking.com or Vrbo is NOT CHECKED here.
- **P11:** no record change.
  - **Darts nights: 17 Dec (£200) lapsed unsold.** Tonight 18 Dec (£181, min 2) is now a **1-night run before the 19 Dec arrival, so it cannot be sold under min 2**. Yesterday it was the second night of a 2-night run.
  - Open 23–25 Dec (£699, min 2) and 3–16 Jan (14 n, £2,134).
  - Next 30: 12/30 = 40.0%.
- **P20:** no record change.
  - 17 Dec (£272) lapsed. **Tonight 18 Dec (£245, min 2) is a 1-night run before the 19 Dec arrival and cannot be sold under min 2.**
  - Open 26 Dec (£539, min 1), 3–7 Jan (5 n, £1,179) and 16 Jan (£244, min 3).
  - Next 30: 22/30 = 73.3%.
- **P06:** no record change. The 17–24 Dec Booking.com stay is in house. Still open 24–26 Dec (£373 / £404 / £430 = £1,207, min 3/2/2, so only one exact 3-night stay fits). The block from 4 Jan is unchanged.
- **P04:** booked tonight (16–20 Dec stay). Open 20–23 Dec (4 n, £642, min 2) and 4–16 Jan (13 n, £1,639, min 3). The 24–27 Dec record was modified (see above); its room value is unchanged.
- **P05:** booked tonight (15–21 Dec stay). Open 21 Dec (£2,056, min 1; £1,994 yesterday), 29 Dec (£2,628, min 1; £2,593 yesterday) and 4–11 Jan (8 n, £3,397).
- **P13:** booked tonight (15–22 Dec stay). Open from 3 Jan: 14 n in the next 30, £2,296 on each twin.
- **P14:** open every night at £565 (min 3–4). Numbers only, per policy.

### Nights that lapsed unsold
- **17 Dec, 3 mapped unit-nights (handback-aware):** P11 £200 (min 2, darts), P14 £565 (min 3) and P20 £272 (min 2) = **£1,037 at list price** (Smoobu prices at 17 Dec 07:05Z, from yesterday's section; this is not lost revenue). The continuing view adds P12 £250 (min 2), for £1,287. Booked that night: P04, P05, P06, P13.
  - Unmapped: EW19 17 Dec (£170, min 3) lapsed. Scott Ellis 17 Dec was **blocked on the day** (Blocked-channel record created 15:59), so it was not lapsed open inventory. EW13 was booked.
- **Tonight (18 Dec), open at 06:57Z, 3 mapped unit-nights (handback-aware):** P11 £181 (min 2), P14 £565 (min 4) and P20 £245 (min 2) = **£991 at list price**. **P11 and P20 tonight are single nights before an arrival at min 2, so neither can be sold as configured.** The continuing view adds P12 £247 (min 2), for £1,238. Booked tonight: P04, P05, P06, P13.
  - Unmapped: **Scott Ellis open (£388, min 2; 18–20 Dec run)**. EW19 open (£247, min 2; 18–21 Dec run). EW13 booked (Airbnb 17–20 Dec).

### 7-day pickup, net of cancellations
- **Window:** bookings made 12–18 Dec to 06:57Z (Smoobu `created-at`; the same window as kpi_pack `pickup_7d`), mapped units only.
- **Gross: 3 bookings / 23 n / £3,411.23. Cancelled in the window: 1 / 8 n / £1,498.33** (P12, cancelled 17 Dec).
- **Net: +15 n / +£1,912.90 in both views. Unchanged from 17 Dec:** nothing was made on 11 Dec, so nothing left the window, and nothing new was made.
  - P13 Airbnb 15–22 Dec, 7 n / £773.06 (made 13 Dec).
  - P20 Airbnb 8–16 Jan, 8 n / £1,139.84 (made 15 Dec).
  - P12 Booking.com 20–28 Dec, 8 n / £1,498.33 (made 15 Dec, cancelled 17 Dec): net 0.
- kpi_pack `pickup_7d` (confirmed bookings only) agrees: P13 1 / 7 / £773.06; P20 1 / 8 / £1,139.84; every other unit 0.
- **Unmapped (not in portfolio), made 12–18 Dec: +90 n / +£11,434.24 room.**
  - EW13: 3 n / £478.08 (17–20 Dec, made 12 Dec) and **35 n / £4,251.36** (made 17 Dec).
  - EW19: **52 n / £6,704.80** (made 17 Dec).
  - Scott Ellis: 0.
  - Yesterday the unmapped total was +3 n / +£478.08.
- **Tomorrow (window 13–19 Dec), if no new booking:** mapped net stays at +15 n / +£1,912.90. The P13 booking was made on 13 Dec, so it stays in the window.

| Ref | Made 12–18 Dec (n / £) | Cancelled in window | Net n / £ | 17 Dec net |
|---|---|---|---|---|
| P12 | 8 / £1,498.33 (20–28 Dec) | 8 / £1,498.33 (17 Dec) | 0 | 0 |
| P13 | 7 / £773.06 (15–22 Dec) | — | +7 / +£773.06 | +7 / +£773.06 |
| P20 | 8 / £1,139.84 (8–16 Jan) | — | +8 / +£1,139.84 | +8 / +£1,139.84 |
| Others | 0 | — | 0 | 0 |

### Pace vs STLY (kpi_pack; windows 18 Dec–17 Jan and 18 Dec–18 Mar)
- **P01, P04, P05, P06, P14, P20: UNKNOWN, no STLY.** Their first Smoobu bookings are later than 18 Dec 2025.
- **P12 (continuing), `pace_30`:** 9 n / £1,853.07 vs 22 n / £4,382.24 = **−13 n / −£2,529.17 / −57.7%**, unchanged. `pace_90`: 9 / £1,853.07 vs 44 / £7,436.20 = **−35 n / −£5,583.13 / −75.1%**, unchanged. Handback-aware: n/a (no inventory).
- **P13 `pace_30`:** 16 n / £3,048.50 vs 13 n / £2,118.99 = **+3 n / +£929.51 / +43.9%** (17 Dec: +4 / +49.2%).
  - OTB lost 17 Dec (£110.44).
  - STLY lost 17 Dec 2025 (£113.88) and gained 16 Jan 2026 (£115.84).
  - `pace_90`: 16 / £3,048.50 vs 15 / £2,350.67 = +1 n / +£697.83 / +29.7%.
  - STLY is incomplete (first booking 11 Dec 2025), so these figures are not used to classify.
- **P11:** unchanged. `pace_30`: 12 / £3,341.05 vs 14 / £2,772.80 = −2 n / +£568.25 / +20.5%. `pace_90`: 12 vs 21 / £3,959.48 = −9 n / −£618.43 / −15.6%. STLY is incomplete, so these are not used.
- **P05 OTB (no STLY):** 20 n / £10,263.15 (30), 33 / £13,922.99 (90). **P06:** 14 / £3,605.23. **P20:** 22 / £4,371.62 (30), 29 / £5,346.98 (90).
- **P02:** STLY 10 n / £1,148.85 (30) and 39 / £4,074.67 (90). It is blocked on purpose and not assessed.

### 18 Oct base rises: running effect, recomputed per unit (unchanged)
**Method:** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33. Room `total_gbp` from `reservations.csv`, joined to the 18 Dec Smoobu pull for `created-at` and `modifiedAt`. Cumulative. All 725 rows matched.
- **Raised group (P01, P05, P06, P09, P11, P12), continuing: +82 n / +£19,791.98, unchanged.** Handback-aware: +72 n / +£17,749.88, unchanged.
- **Like-for-like** (excluding the 7 P06 reopened-night stays, 34 n / £7,955.67): handback-aware +38 n / +£9,794.21, continuing +48 n / +£11,836.31, both unchanged.
- No raised-group booking was made, changed or cancelled since 17 Dec 07:05Z.

| Unit | Net since 18 Oct (18 Dec) | Change vs 17 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none |
| P05 | +27 / +£8,580.95 (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| P06 | +40 / +£9,301.44 (like-for-like +6 / +£1,345.77) | none (block still from 4 Jan) |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | −3 / −£1,527.55 (made 43 / £7,464.59, cancelled 46 / £8,992.14) | none |
| P12 | continuing +21 / +£3,681.84 (made 67 / £13,477.03, cancelled 46 / £9,795.19); handback-aware +11 / +£1,639.74 | none |

- **Comparison, all unchanged:** P04 +57 / +£7,094.93 (made 92 / £12,304.22, cancelled 35 / £5,209.29). P13 +31 / +£4,992.51. Unraised group (P02, P08, P10, P14, P20) +70 / +£12,699.57; within it P20 +61 / +£11,497.97 and P08 +9 / +£1,201.60.

### Per-property table
Sources and windows for the columns:
- **Occ30 / ADR30 / RevPAR30:** kpi_pack `last30` (18 Nov–17 Dec).
- **Fwd occ30:** Smoobu 18 Dec 06:57Z, 18 Dec–16 Jan, non-blocked nights, handback-aware; kpi_pack `market_occ_30` in brackets.
- **Pace30:** kpi_pack `pace_30` (P12 continuing).
- **Pickup:** made 12–18 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 40.0% | £152.13 | £60.85 | no inventory (32%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (39%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (46%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £130.67† | £91.47† | **43.3% 13/30** (23%) | UNKNOWN: no STLY | 0 | **Soft** |
| P05 | St John's Wood | 73.3% | £514.73 | £377.47 | 66.7% 20/30 (43%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £217.52 | £145.01 | 82.4% 14/17 non-blocked (41%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (25%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (43%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 30.0% | £102.71 | £30.81 | handed back (33%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 3.3% | £105.96 | £3.53 | handed back (29%) | — | 0 | Not classified: handed back |
| P11 | Camden | 53.3% | £162.14 | £86.48 | **40.0% 12/30** (38%) | −2 n / +£568.25 / +20.5% (STLY incomplete; not used) | 0 | **Soft** |
| P12 | Mile End | 63.3% | £207.61 | £131.48 | no inventory after handback; continuing **30.0% 9/30** (36%) | continuing −13 n / −£2,529.17 / −57.7% | 0 (continuing: +8 made, −8 cancelled) | **Not classified: handed back (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 76.7% | £132.60 | £101.66 | **53.3% 16/30** (35%) | +3 n / +£929.51 / +43.9% (STLY incomplete; not used) | +7 / +£773.06 | **Soft** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (34%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 73.3% | £198.97 | £145.91 | 73.3% 22/30 (32%); next 60 48.3% | UNKNOWN: no STLY | +8 / +£1,139.84 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases: import-batch stays carry the Smoobu `price`. P04 `last365` is null in the pack (in Smoobu since 20 Oct).

**Classes (handback-aware):** Compressed 0; On track 0; Soft 4 (P04, P11, P13, P14); Unclassifiable 9 (P01, P05, P06, P15–P19, P20); Not classified 7 (P02, P03, P07, P08, P09, P10, P12).
- **No class change vs 17 Dec.**
- Lower forward occupancy, all from the window roll: P04 46.7% → 43.3%, P13 56.7% → 53.3%, P06 83.3% → 82.4%. P13's pace eased from +49.2% to +43.9% (not used).

**Booking profile** (kpi_pack, confirmed, last 365):
- **P12:** 72 bookings (73 yesterday; a 14–17 Dec 2025 stay aged out), median lead 29 d, LOS 4, Booking.com 89.2% / Airbnb 10.8%.
- **Other units, unchanged:**
  - P05: 64 bookings / lead 44 d / LOS 4 / Airbnb 100%.
  - P11: 73 / 26 d / 4 / Booking.com 55.1%, Airbnb 43.0%, Agoda 1.9%.
  - P13: 87 / 21 d / 3 / Booking.com 51.4%, Airbnb 47.8%.
  - P20: 13 / 9 d / 7 / Airbnb 100%.
  - P06: 39 / 12 d / 4 / Airbnb 73.8%.
  - P04: 10 / 13 d / 4 / Airbnb 82.0%.
  - P01: 20 / 15 d / 5 / Airbnb 79.9%.

### Orphan gaps, next 60 (Smoobu `/api/rates` 18 Dec 06:57Z; P13 read as one calendar)
- **Mapped units: 0 orphan nights between two bookings, in both P12 views** (17 Dec: also 0).
- **Unsellable tonight under min 2, a 1-night run before an arrival** (the night before was open and lapsed, not booked): **P11 18 Dec (£181)** and **P20 18 Dec (£245)**.
- Single bookable nights (min 1): P05 21 Dec (£2,056), P05 29 Dec (£2,628) and P20 26 Dec (£539).
- Exact-only run: P06 24–26 Dec (min 3/2/2, £1,207).
- **Unmapped:** EW19 30 Dec (£326, min 1) is now a single night between the 22–30 Dec stay and the new 31 Dec arrival. EW13 3 Jan (£208, min 1) is a single night before the new 4 Jan arrival. Both can be booked at min 1.

### Gaps to fill (open nights next 30, 18 Dec–16 Jan, Smoobu 18 Dec 06:57Z): 100 handback-aware (121 continuing)
- **P14 (30):** every night £565, £16,950 in total (special setup; numbers only).
- **P11 (18):** 18 Dec (£181, unsellable at min 2); 23–25 Dec (£699, min 2); 3–16 Jan (14 n, £2,134).
- **P04 (17):** 20–23 Dec (4 n, £642, min 2); 4–16 Jan (13 n, £1,639, min 3).
- **P13 (14):** 3–16 Jan (14 n, £2,296 on each twin, min 2/3).
- **P05 (10):** 21 Dec (£2,056); 29 Dec (£2,628); 4–11 Jan (8 n, £3,397).
- **P20 (8):** 18 Dec (£245, unsellable at min 2); 26 Dec (£539, min 1); 3–7 Jan (£1,179); 16 Jan (£244, min 3).
- **P06 (3):** 24–26 Dec (£1,207, exact-only).
- **P12:** 0 in the handback-aware view. The continuing view adds 21: 18–27 Dec (10 n, £2,643) and 6–16 Jan (11 n, £2,276).
- **Check:** 30 + 18 + 17 + 14 + 10 + 8 + 3 = **100 = 197 − 97**; 100 + 21 = **121 = 227 − 106**. Values are Smoobu list prices, not lost revenue.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, NOT in portfolio KPIs
Room = Smoobu basePrice (live GET with price elements, 18 Dec).
- **Scott Ellis:**
  - Next 30 (18 Dec–16 Jan): **22 booked / 0 blocked / 8 open = 73.3%, £5,215.01** (17 Dec: 21/0/9 = 70.0%, £5,032.70).
  - Change: 17 Dec left the window. It had been open at yesterday's pull and was then blocked by a Blocked-channel record created 17 Dec 15:59. 16 Jan entered booked (+£182.32, Booking.com 3–24 Jan stay).
  - Next 60: 29/0/31 = 48.3%, £6,491.24.
  - **18–20 Dec in Smoobu: available 1, min 2 on each night, £388 / £422 / £380.** A 3-night open run that ends at the 21 Dec Airbnb arrival. Then 29 Dec–2 Jan open (min 4/4/3/2/2).
  - The Booking.com drop of 18–20 Dec is consistent with nothing in the Smoobu data: Smoobu shows the dates open with min 2. **The cause is NOT CHECKED** (channel section; Booking.com is behind a bot check).
- **EW13:**
  - Next 30: **20/0/10 = 66.7%, £2,781.96** (17 Dec: 8/0/22 = 26.7%, £1,362.24). Change: 17 Dec booked night left (−£159.36); the new 4 Jan–8 Feb stay adds 13 n / +£1,579.08 in the window.
  - Next 60: **42/60 = 70.0%, £5,454.24** (17 Dec: 8/60 = 13.3%).
  - Open 20–28 Dec (min 2–6) and 3 Jan.
- **EW19:**
  - Next 30: **25/0/5 = 83.3%, £3,525.03** (17 Dec: 8/0/22 = 26.7%, £1,333.08). Change: the 17 Dec open night lapsed; the new 31 Dec–21 Feb stay adds 17 n / +£2,191.95 in the window.
  - Next 60: **55/60 = 91.7%, £7,393.19** (17 Dec: 8/60 = 13.3%).
  - Open 18–21 Dec (min 2, £247 / £253 / £217 / £213) and 30 Dec (min 1).

### Notes for Corentin (confirm or revert, not new proposals)
1. **P12 (handback day 15):** there is still no handback block in Smoobu. 18–27 Dec (£2,643) and 6–16 Jan are on sale, and PriceLabs and Smoobu now agree on price. Confirm whether P12 is still under management.
2. **P11 and P20 tonight:** each is a single open night at min 2 before an arrival, so neither can be sold as configured. This is a statement of fact, not a proposal.
3. Carried over: P05 base 580; P06 24–26 Dec exact-only.

Data gaps:
- **Day-over-day inputs:** yesterday's snapshot, reservations.csv and Smoobu rates extract are not on this container. Comparisons use `reports/2026-12-17/` only. What changed on the P04 24–27 Dec record, and night-level min-stay changes on mapped units, are NOT CHECKED.
- **Scott Ellis 18–20 Dec on Booking.com:** cause NOT CHECKED. Smoobu shows the dates open at min 2; the extranet is behind a bot check.
- **Scott Ellis 17 Dec block:** who created the Blocked-channel record and why is NOT CHECKED here (`get_user_logs` belongs to the PriceLabs section).
- **Smoobu clock:** Smoobu `created-at` 14:33 and 17:20 match PriceLabs `booked_date` 14:33Z and 17:20Z. That conflicts with yesterday's CET inference from `modifiedAt`. The offset is NOT RESOLVED.
- **STLY:** none for P01, P04, P05, P06, P14 and P20 (pace UNKNOWN). STLY for P11 and P13 is incomplete. P02 is blocked on purpose.
- **kpi_pack limits:**
  - `forward_occ_30` covers 19 Dec–16 Jan (29 n), excludes tonight and counts blocked nights in the denominator. It is null for P12 and P08–P10.
  - The pack mixes P12 views: forward is handback-aware, while last 30, pace and profile are continuing.
  - `pickup_7d` counts confirmed bookings only, with no cancellation netting.
  - P03 is not in Smoobu; P04 `last365` is null; P15–P19 are not mapped.
  - `missing` lists market, comps and channel_checks as empty.
- **P12 channel visibility** (Airbnb / Booking.com / Vrbo): NOT CHECKED here.
- **Smoobu pagination:** the full pull missed 1 record and duplicated 2 ids (22nd day). The month pulls recovered the gap; all affected records are outside every window.
- **Revenue scope:** room only; Booking.com room revenue includes VAT. Lapsed and gap values are list prices, not lost revenue.
- **Tomorrow's roll, if nothing changes:** last 30 loses 18 Nov and gains 18 Dec (P04, P05, P06, P13 booked; P11, P14, P20 open; P12 open in the continuing view only). Next 30 loses 18 Dec.
