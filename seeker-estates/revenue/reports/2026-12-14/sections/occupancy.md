## Occupancy & performance

**Portfolio, last 30 nights (14 Nov–13 Dec 2026), 14 units with Smoobu history:** 184 n, £37,597.05, occupancy 43.8%, ADR £204.33, RevPAR £89.52 (source: `reports/2026-12-14/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded). Both P12 views give the same figure (no P12 night in the window is after 13 Dec).
- **Why 188 n / £38,385.54 → 184 n / £37,597.05: window roll only.** Recomputed from the live Smoobu pull of 14 Dec 07:05Z.
  - 13 Nov leaves: −7 booked (P01 £152.13, P05 £414.75, P06 £180.33, P08 £129.41, P09 £126.61, P10 £105.96, P13 £155.68 = **£1,264.87**).
  - 13 Dec enters: +3 booked (P11 £100.56, P12 £189.03, P20 £186.78 = **£476.37**). P04 (£157), P05 (£453), P06 (£311), P13 (£182) and P14 (£565) lapsed unsold on 13 Dec.
  - 188 − 7 + 3 = **184**. £38,385.54 − £1,264.87 + £476.37 = £37,597.04 against the pack's £37,597.05 (1p rounding). Net −4 n / −£788.49.
  - By unit: P01, P05, P06, P08, P09, P10, P13 each −1 n; P11, P12, P20 each +1 n. No night inside the window changed state or value.
  - The new P13 stay (15–22 Dec) is forward only and does not touch last 30 or last 365.

**Last 365 nights (14 Dec 2025–13 Dec 2026):** 2,319 n, £433,397.89, occupancy 48.9%, ADR £186.89, RevPAR £91.34 (kpi_pack `portfolio_last365`; P04 excluded by the pack). 13 Dec pack: 2,319 n / £433,360.52.
- 13 Dec 2025 leaves: −3 n (P02 £124.00, P11 £117.00, P12 £198.00 = **£439.00**).
- 13 Dec 2026 enters: +3 n / **£476.37** (P11, P12, P20 above).
- 2,319 − 3 + 3 = **2,319**. £433,360.52 − £439.00 + £476.37 = **£433,397.89** (exact). Net +£37.37.
- Changed units (kpi_pack `last365`): P02 278 n / £36,239.54 (−1 / −£124.00); P11 306 / £53,374.76 (0 / −£16.44); P12 289 / £56,427.81 (0 / −£8.97); P20 47 / £8,543.23 (+1 / +£186.78). The live pull gives P04 42 n / £5,235.60 (pack null).

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` (2025-10-01..2027-05-30, all pages plus month pulls) and GET `/api/rates` (25 Nov 2026–12 Feb 2027) pulled **14 Dec 07:05:34Z**. Guest, reference, party-size and id fields dropped from the saved extract. Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ14/`.
- **Pagination fault, eighteenth day:** 917 rows, 915 unique; month pulls recovered the same 2 records (P09 26–27 Jun 2026; P11 26–29 Jun 2026), outside every window.
- **Mapped rows: 735 live vs 728 in `data/snapshots/2026-12-14/reservations.csv`.** The 7 live-only rows are the same Dec-2025-edge stays as yesterday (P02 ×3, P12 ×4), outside every window; no csv-only row.
- **`reservations.csv` vs 13 Dec (727 → 728): one line added, the P13 Airbnb stay 15–22 Dec (room £773.06, cleaning £150.00, commission £143.08, booked 13 Dec). Nothing removed or changed.**
- Reservations and `/api/rates` agree on every unit-night in the next 60, both P12 views (0 mismatches).
- **PriceLabs cross-check (live `get_pms_reservations`, Smoobu, booked 13–14 Dec):** 1 record only, the P13 stay (listing 3090701, check-in 15 Dec, check-out 22 Dec, Airbnb, rental revenue £773.06, total £923.0, cleaning £150, OTA commission £143.08, booked 13 Dec 15:27Z, not cancelled).

### What changed overnight (13 Dec 07:06Z → 14 Dec 07:05Z)
- **Whole Smoobu account (mapped and unmapped): 1 new record, 0 removed, 1 touched.**
  - **New: P13 (3090701) Airbnb 15–22 Dec, 7 n.** Created 13 Dec 15:27, modified 13 Dec 17:14:16. Smoobu price £923.06 = **room (basePrice) £773.06** + **cleaning £150.00**; commission £143.08; elements also labelled "Cancellation Host Fee" £143.08 and "Cancellation Payout" £779.98 (= £923.06 − £143.08). Smoobu type "modification of booking", not a cancellation.
  - **Touched, no value change: P11 Booking.com 19–23 Dec** (`modifiedAt` 25 Sep → 13 Dec 13:39:15). Every other kept field identical (dates, price £1,245.21, commission £186.78, basePrice). No effect on any KPI.
- **Correction to the brief's per-night figure:** Smoobu's £773.06 is the **room only**. The £150 cleaning is on top (total £923.06), so **room = £773.06 / 7 = £110.44 per night**, not £89.01 (£89.01 = (£773.06 − £150) / 7 treats £773.06 as including cleaning). PriceLabs agrees: `prices.csv` 14 Dec shows `booked_adr` **110.44** on 3090701 16–21 Dec, and `get_pms_reservations` gives rental revenue £773.06 with total £923.0. Commission £143.08 is 15.5% of the £923.06 total. If the whole commission were charged to the room, net room would be £629.98 = £90.00 per night (arithmetic, not a Smoobu figure).
- **`/api/rates` availability / minimum-stay changes, 14 Dec–11 Feb (all 18 Smoobu ids): only P13.** Both ids closed 15–21 Dec (the stay), and **14 Dec min 2 → 3** on both (£188 / £206). No other unit had an availability or min-stay change; P06 block from 4 Jan unchanged.

### Forward occupancy (Smoobu, handback-aware per policy)
**Window roll:** next 30 is now 14 Dec–12 Jan, next 60 is 14 Dec–11 Feb. **13 Dec leaves both windows; 12 Jan enters the 30 and 11 Feb enters the 60.**

| View | Next 30 (14 Dec–12 Jan) | 13 Dec (13 Dec–11 Jan) | Next 60 (14 Dec–11 Feb) | 13 Dec (13 Dec–10 Feb) |
|---|---|---|---|---|
| **Handback-aware** | **94/201 = 46.8%, £26,562.47** | 89/203 = 43.8%, £26,052.70 | **118/381 = 31.0%, £32,050.01** | 114/383 = 29.8%, £31,753.32 |
| Continuing (P12 after 13 Dec counted) | **104/231 = 45.0%, £28,604.57** | 99/232 = 42.7%, £28,094.80 | **128/441 = 29.0%, £34,092.11** | 124/442 = 28.1%, £33,795.42 |

**Excluded:** policy blocks P02, P03, P07 fully and P06 from 4 Jan only. Handed back: P08, P09, P10 fully; P12 after 13 Dec (handback-aware view only); P01 after 20 Dec (blocked to 20 Dec, so no inventory).

**Reconciliation (each difference = window roll + the P13 stay; night-by-night 14 Dec–12 Jan / –11 Feb has no other state or value change):**
- **13 Dec leaves (all four views):** −3 booked (P11 £100.56, P12 £189.03, P20 £186.78 = **£476.37**). Inventory −8: those 3 plus the 5 lapsed open nights (P04, P05, P06, P13, P14).
- **P13 stay (all four views):** 15–21 Dec, 7 nights open → booked, **+7 n / +£773.06** (£110.44/n). Inventory unchanged (the nights were already open inventory).
- **Handback-aware next 30:** 12 Jan enters with **P05 booked (£213.08, 12–21 Jan stay)** and 5 open (P04, P11, P13, P14, P20; P06 blocked, P12 after handback). 89 − 3 + 1 + 7 = **94**; 203 − 8 + 6 = **201**; £26,052.70 − £476.37 + £213.08 + £773.06 = **£26,562.47** (exact).
- **Handback-aware next 60:** 11 Feb enters with 0 booked and 6 open (P04, P05, P11, P13, P14, P20). 114 − 3 + 7 = **118**; 383 − 8 + 6 = **381**; £31,753.32 − £476.37 + £773.06 = **£32,050.01** (exact).
- **Continuing next 30:** as above plus P12 12 Jan (open) enters. 99 − 3 + 1 + 7 = **104**; 232 − 8 + 7 = **231**; £28,094.80 − £476.37 + £213.08 + £773.06 = **£28,604.57** (exact).
- **Continuing next 60:** 124 − 3 + 7 = **128**; 442 − 8 + 7 = **441**; £33,795.42 − £476.37 + £773.06 = **£34,092.11** (exact).
- **Without the P13 stay** the handback-aware next 30 would have been 87/201 = 43.3% (£25,789.41): the stay alone adds 3.5 points.
- **Continuing − handback-aware = P12 only:** +10 booked / +30 inventory / +£2,042.10 (next 30); +10 / +60 / +£2,042.10 (next 60).
- PriceLabs `listing_data` next 30/60 (counts blocks as occupied) agrees: P13 63/32% (Smoobu 19/30, 19/60), P05 60/60%, P04 50/25%, P20 50/37%, P11 43/22%, P06 77/88%, P12 37/18% (continuing; listing_data not yet rolled for the 13 Dec night).
- kpi_pack `forward_occ_30` runs 15 Dec–12 Jan (29 nights, price-file span) and leaves out tonight (P13 0.655 = 19/29; P05 0.655; P12 null). The Smoobu 14 Dec–12 Jan figures are used here.

| Ref | Next 30 booked / revenue | Next 60 booked | Next 60 occ | Next 60 revenue | Δ next 30 vs 13 Dec |
|---|---|---|---|---|---|
| P01 | 0/0 (all blocked/handed back) | 0/0 | — | £0 | — |
| P04 | 15/30 / £1,859.33 | 15/60 | 25.0% | £1,859.33 | 0 (13 Dec open left; 12 Jan open entered) |
| P05 | **19/30 = 63.3%** / £10,891.90 | 36/60 | 60.0% | £15,404.08 | +1 / +£213.08 (13 Dec open left; 12 Jan booked entered) |
| P06 | 15/21 = 71.4% / £3,858.60 | 15/21 | 71.4% | £3,858.60 (block from 4 Jan) | 0 booked; inventory −1 (13 Dec open left; 12 Jan blocked) |
| P11 | 12/30 = 40.0% / £3,341.05 | 12/60 | 20.0% | £3,341.05 | −1 / −£100.56 |
| P12 | no inventory (continuing 10/30 = 33.3% / £2,042.10) | 0/0 (10/60) | — (16.7%) | £0 (£2,042.10) | −1 / −£189.03 |
| P13 | **19/30 = 63.3%** / £3,379.81 | 19/60 | 31.7% | £3,379.81 | **+7 / +£773.06** (stay); 13 Dec open left; 12 Jan open entered |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | — |
| P20 | 14/30 = 46.7% / £3,231.78 | 21/60 | 35.0% | £4,207.14 | −1 / −£186.78 |
| **Total** | **94/201 = 46.8% / £26,562.47** (cont. 104/231 = 45.0% / £28,604.57) | **118/381** (128/441) | **31.0%** (29.0%) | **£32,050.01** (£34,092.11) | +5 / +£509.77 |

### P13: the new 15–22 Dec Airbnb stay
- **Stay:** 3090701 (P13, one flat with 3064856 per policy), Airbnb, arrive 15 Dec, depart 22 Dec, **7 n, room £773.06 = £110.44/n**, cleaning £150, total £923.06, commission £143.08. Booked 13 Dec 15:27 → **lead time 2 days, LOS 7**.
- **vs PriceLabs on those nights** (`data/snapshots/2026-12-13/prices.csv`, both ids identical): 15–21 Dec **£172, £174, £180, £189, £211, £198, £197 = £1,321 (mean £188.71)**.
  - Paid £773.06 = **58.5% of the PriceLabs total (−41.5%, −£547.94)**.
  - After the policy 7+ night discount (15%): expected £1,122.85 (£160.41/n); **paid is £349.79 (−31.2%) below that.** Per policy `channel_pricing.airbnb_discount` (manual Airbnb promotions removed 21 Oct; gap beyond the stay discounts is unexplained), this −31.2% is **unexplained by the data here**; cause (special offer, other Airbnb layers) NOT CHECKED in this section.
  - PriceLabs today (`data/snapshots/2026-12-14/prices.csv`) records `booked_price` 174/180/189/211/198/197 on 16–21 Dec (= yesterday's prices) and `booked_adr` 110.44.
  - kpi_summary's P13 "Paid rate vs price" check (£140 vs £193 on 4 nights) does **not** include this stay: the 3090701 rows in `prices.csv` carry no `ref`, so the check sees only 3064856 nights.
- **vs P13's other recent Airbnb stays** (Smoobu, confirmed, arrivals 9 Oct–3 Jan, room £/n): 9–12 Oct £174.60; 16–22 Oct £170.98; 23–25 Oct £176.72; 27–31 Oct £127.66; 4–8 Nov £149.68; 13–17 Nov £155.68; 28 Nov–1 Dec £70.02; 2–7 Dec £179.15; 10–13 Dec £156.31; 27 Dec–3 Jan £252.29 (7 n, booked 26 Oct). Median of these 10: £163.65. **£110.44 is the second-lowest** (only 28 Nov–1 Dec, booked 18 Oct, is lower). Of these, only 27 Dec–3 Jan was made after 21 Oct and is also 7+ nights (£252.29/n).
- **Lead 2 days** is the shortest P13 Airbnb lead since 1–4 Sep (2 days, £102.00/n); the other stays above ran 15–62 days.
- **P13 booking profile** (kpi_pack, last 365, confirmed): 87 bookings (86), median lead **21 d** (22), median LOS 3 n, Booking.com 51.4% / Airbnb **47.8%** (47.0%) / Agoda 0.9%.
- **P13 now:** next 30 **19/30 = 63.3%, £3,379.81** (was 12/30 = 40.0%, £2,606.75); next 60 **19/60 = 31.7%** (was 12/60 = 20.0%). Booked solid 15 Dec–2 Jan (19 n: this stay; Booking.com 22–27 Dec £840.75 on 3064856; Airbnb 27 Dec–3 Jan £1,766.00 on 3090701). Open: **tonight 14 Dec** (single night, min 3, £188 / £206) and **3–12 Jan** (10 n, £1,624 / £1,697, min 3).
- **Pace (kpi_pack `pace_30` = `pace_90`):** 19 n / £3,379.81 vs STLY 14 n / £2,226.99 = **+5 n / +£1,152.82 / +51.8%** (13 Dec +2 / +£1,195.76 / +84.7%). OTB +7 n / +£773.06 (stay); STLY gained the Airbnb 28 Dec 2025–1 Jan 2026 stay booked 14 Dec 2025 (4 n / £816.00). STLY incomplete (first Smoobu booking 11 Dec 2025); not used to classify.
- **Twins / orphans:** the stay abuts the 22–27 Dec Booking.com stay, which abuts the 27 Dec–3 Jan Airbnb stay, so **no orphan 15–22 Dec or 22–27 Dec**. Each twin id is closed on the nights the other is booked (policy: bookings, not blocks). The one side-effect: **tonight 14 Dec is a 1-night run with min 3 on both ids: unsellable** (13 Dec lapsed; the 13–21 Dec open run became 13–14 Dec).

### Unit checks requested (Smoobu since 13 Dec 07:06Z)
- **P12 (handback day 11):** no record touched; "Blocked channel" 14 Dec 2026–29 Jun 2029 still type cancellation (3 Dec 18:55:26). **Note: the Booking.com 7–15 Dec stay (£1,512.23, 8 n, £189.03/n) is confirmed and runs to the morning of 15 Dec, so tonight (14 Dec) is a booked night**, although `policy.json handbacks.P12.last_night` is 13 Dec. Handback-aware view excludes it (policy); continuing view counts it. Smoobu still open for sale **15–27 Dec (13 n, £2,990, min 3, 26–27 Dec min 2; was £3,017)** and from 6 Jan.
- **P06:** no record touched; block still from **4 Jan**. Open **14–16 Dec (£290/297/296 = £883, min 2)** and **24–26 Dec (£380/405/410 = £1,195, min 3/2/2, exact-only)**. Next 30 **15/21 = 71.4%, £3,858.60**.
- **P11:** 19–23 Dec Booking.com record touched (no value change, above). **Darts 14–18 Dec: still unsold, all 5 nights open**, Smoobu **£171/174/180/194/227 = £946** (13 Dec £957), min 3/3/3/2/2; tonight is the first night to lapse. Next 30 **12/30 = 40.0%, £3,341.05**.
- **P20:** no record or availability/min change. Open **14–18 Dec (£261/260/244/302/313 = £1,380, min 3/3/3/2/2)**, 26 Dec (£510, min 1). Next 30 **14/30 = 46.7%, £3,231.78**.
- **P04:** no record change. **14–15 Dec open, min 2, £156/154 = £310** (exact-only run). 20–23 Dec £665 (min 3/3/2/2; the 22–23 Dec min 2 still live). Next 30 **15/30 = 50.0%, £1,859.33**.
- **P05:** no record change. **14 Dec open, £449, min 2, 1-night run: unsellable tonight** (13 Dec lapsed). 21 Dec £1,988 and 29 Dec £2,229 (min 1). Next 30 **19/30 = 63.3%, £10,891.90**.

### P12: both views
| View | Next 30 | Next 60 | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (last night 13 Dec per policy)** | **no inventory** | no inventory | n/a (window starts after handback) | n/a |
| **Continuing** | **10/30 = 33.3%, £2,042.10** (14 Dec £189.03 + 28 Dec–5 Jan £1,853.07) | 10/60 = 16.7% | 10 n / £2,042.10 vs 24 n / £4,705.51 = **−14 n / −£2,663.41 / −56.6%** (13 Dec −13 / −£2,570.32 / −53.5%) | 10 / £2,042.10 vs 47 / £7,861.53 = **−37 n / −£5,819.43 / −74.0%** (13 Dec −37 / −£5,828.40 / −72.3%) |
- Source: kpi_pack `pace_30` / `pace_90` (continuing). Change = window roll: OTB lost 13 Dec (£189.03); STLY lost 13 Dec 2025 (£198.00) and, in the 30-day view, gained 12 Jan 2026 (£102.06).
- **Class:** handback-aware **Not classified: handed back** (was Compressed on 1 of 1 night); continuing **Soft**.

### Nights that lapsed unsold
- **13 Dec: 5 unit-nights**, P04 £157 (min 2), P05 £453 (min 2), P06 £311 (min 4), P13 £182 (min 2), P14 £565 (min 4) = £1,668 list (Smoobu prices at 13 Dec 07:06Z, not lost revenue). Booked: P11, P12, P20. Unmapped: Scott Ellis and EW19 blocked; EW13 booked.
- **Tonight (14 Dec), open at 07:05Z: 7 unit-nights, 0 mapped units booked (handback-aware).** P04 £156 (min 2, first of exact 2-night run), **P05 £449 (min 2, 1-night run: unsellable)**, P06 £290 (min 2, first of 3), P11 £171 (min 3, first of 5), **P13 £188/£206 (min 3, 1-night run: unsellable)**, P14 £565 (min 3), P20 £261 (min 3, first of 5). P12 booked (continuing only). Unmapped: Scott Ellis blocked; EW13 booked; EW19 open (£198, min 3).

### 7-day pickup, net of cancellations
- **Window:** bookings made 8–14 Dec to 07:05Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`), cancellations by `modifiedAt`, mapped units only.
- **Gross made: 5 bookings / 38 n / £7,524.76, all confirmed. Cancelled in window: 0. Net: +38 n / +£7,524.76 in both P12 views** (13 Dec +36 / +£7,254.50).
- **Change:** the P11 Booking.com 9–14 Dec stay (made 7 Dec, 5 n / £502.80) left the window; the P13 Airbnb 15–22 Dec stay (made 13 Dec, 7 n / £773.06) entered. 36 − 5 + 7 = 38; £7,254.50 − £502.80 + £773.06 = £7,524.76 (exact).
- kpi_pack `pickup_7d` (gross) agrees: P05 1/9/£1,917.74; P06 2/15/£3,858.60; P13 1/7/£773.06; P20 1/7/£975.36; P11 now 0.
- **Drops out tomorrow (window 9–15 Dec):** everything made 8 Dec: P05 12–21 Jan (9 n / £1,917.74), P06 17–24 Dec and 27 Dec–4 Jan (15 n / £3,858.60), P20 31 Jan–7 Feb (7 n / £975.36) = **4 bookings / 31 n / £6,751.70**. With no new booking, pickup tomorrow is **+7 n / +£773.06** (the P13 stay only).
- **Unmapped (not in portfolio):** Scott Ellis +21 n / +£3,828.68 (made 10 Dec); EW13 +3 n / +£478.08 (made 12 Dec); EW19 0.

| Ref | Made 8–14 Dec (n / £) | Cancelled in window | Net n / £ |
|---|---|---|---|
| P05 | 9 / £1,917.74 (12–21 Jan) | — | +9 / +£1,917.74 |
| P06 | 15 / £3,858.60 (17–24 Dec £1,773.60; 27 Dec–4 Jan £2,085.00) | — | +15 / +£3,858.60 |
| P13 | 7 / £773.06 (15–22 Dec) | — | +7 / +£773.06 |
| P20 | 7 / £975.36 (31 Jan–7 Feb) | — | +7 / +£975.36 |
| Others | 0 | — | 0 |

### Pace vs STLY, other units (kpi_pack)
- **P01, P04, P05, P06, P14, P20: UNKNOWN: no STLY** (earliest Smoobu bookings P05 16 Feb 2026, P14 27 Apr, P06 28 Apr, P01 17 May, P20 10 Oct, P04 20 Oct 2026).
- **P11 `pace_30`:** 12 n / £3,341.05 vs 11 n / £2,165.80 = **+1 n / +£1,175.25 / +54.3%** (13 Dec +1 / +£1,158.81 / +50.8%; OTB lost 13 Dec £100.56, STLY lost 13 Dec 2025 £117.00). **`pace_90` now differs:** 12 / £3,341.05 vs 18 / £3,352.48 = **−6 n / −£11.43 / −0.3%** (13 Dec +1 / +£1,158.81): STLY gained the Airbnb 19–26 Feb 2026 stay booked 14 Dec 2025 (7 n / £1,186.68). STLY incomplete (first booking 9 Dec 2025); not used to classify.
- **P13:** above (+5 n / +£1,152.82 / +51.8%; STLY incomplete).
- P02: 0 vs STLY 14 n / £1,613.38 (30) and 43 n / £4,539.20 (90); blocked on purpose, not assessed.

### 18 Oct base rises: running effect, recomputed per unit
**Method unchanged:** stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp` from the 14 Dec live pull; cumulative.
- **Raised group (P01, P05, P06, P09, P11, P12): unchanged at +82 n / +£19,791.98** (made 42 / 182 n / £39,882.46; cancelled 19 / 100 n / £20,090.48). **Like-for-like** (ex 7 P06 reopened-night stays, 34 n / £7,955.67): **handback-aware +38 n / +£9,794.21; continuing +48 n / +£11,836.31.** Unchanged. No raised-group booking was made, changed or cancelled since 13 Dec 07:06Z (the P11 19–23 Dec touch changed no value).

| Unit | Net since 18 Oct (14 Dec) | What changed vs 13 Dec |
|---|---|---|
| P01 | 0 / £0 | none |
| P05 | +27 / +£8,580.95 | none; still no stay made at the 580 base (13 Dec) |
| P06 | +40 / +£9,301.44 (lfl +6 / +£1,345.77) | none (block still from 4 Jan) |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | −3 / −£1,527.55 | none (19–23 Dec record touched, values identical) |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |
- **Comparison:** P04 **+57 / +£7,094.93** (+£4,607.53 with import stays without basePrice at £0), unchanged. **P13 +31 / +£4,992.51** (13 Dec +24 / +£4,219.45): **+7 / +£773.06, the 15–22 Dec stay** (not a comparison unit). Unraised (P02, P08, P10, P14, P20) +62 / +£11,559.73, unchanged.

### Per-property table
Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (14 Nov–13 Dec). Fwd occ30: Smoobu 14 Dec 07:05Z, 14 Dec–12 Jan, non-blocked nights, handback-aware (kpi_pack `market_occ_30` in brackets). Pace30: kpi_pack `pace_30` (P12 continuing). Pickup: made 8–14 Dec, net.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 53.3% | £152.13 | £81.14 | no inventory (34%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (43%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (48%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 76.7%† | £128.83† | £98.77† | **50.0% 15/30** (24%) | UNKNOWN: no STLY | 0 | **Soft** |
| P05 | St John's Wood | 70.0% | £508.21 | £355.75 | 63.3% 19/30 (45%) | UNKNOWN: no STLY | +9 / +£1,917.74 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £213.87 | £142.58 | 71.4% 15/21 non-blocked (41%) | UNKNOWN: no STLY | +15 / +£3,858.60 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (26%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (45%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 43.3% | £104.55 | £45.30 | handed back (35%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 16.7% | £105.96 | £17.66 | handed back (31%) | — | 0 | Not classified: handed back |
| P11 | Camden | 66.7% | £175.57 | £117.05 | **40.0% 12/30** (40%) | +1 n / +£1,175.25 / +54.3% (STLY incomplete; not used) | 0 | **Soft** |
| P12 | Mile End | 70.0% | £204.13 | £142.89 | **no inventory after handback; continuing 33.3% 10/30** (36%) | continuing −14 n / −£2,663.41 / −56.6% | 0 | **Not classified: handed back (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 76.7% | £138.50 | £106.18 | **63.3% 19/30** (39%) | +5 n / +£1,152.82 / +51.8% (STLY incomplete; not used) | +7 / +£773.06 | **Unclassifiable (60–85%, STLY incomplete)** |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (36%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 73.3% | £198.97 | £145.91 | **46.7% 14/30** (33%); next 60 35.0% | UNKNOWN: no STLY | +7 / +£975.36 | **Soft** |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 0; On track 0; Soft 4 (P04, P11, P14, P20); Unclassifiable 9 (P01, P05, P06, P13, P15–P19); Not classified 7 (P02, P03, P07, P08, P09, P10, P12). **Two class changes:** **P13 Soft → Unclassifiable** (forward 40.0% → 63.3% on the 15–22 Dec stay; its +51.8% pace would read Compressed but STLY is incomplete); **P12 Compressed → Not classified** (handback-aware window now starts after the 13 Dec handback). P05 moved off the 60% line (60.0% → 63.3%) as 12 Jan entered booked.

**Booking profile** (kpi_pack, confirmed, last 365): only **P13** changed (above). Others as on 13 Dec (e.g. P05 64 / 44 d / 4 n / Airbnb 100%; P11 74 / 26 d / 4 n / Booking.com 54.7%; P12 74 / 31 d / 4 n / Booking.com 89.4%; P20 12 / 9 d / 7 n / Airbnb 100%; P02 66 / 38 d / 4 n).

### Orphan gaps, next 60 (Smoobu `/api/rates` 14 Dec 07:05Z; P13 read as one calendar)
- **Mapped units: 0 orphan nights between two bookings, both P12 views** (13 Dec also 0). **The P13 stay creates none** (15–22 Dec abuts 22–27 Dec and 27 Dec–3 Jan).
- **Unsellable tonight (1-night run under min stay after a lapsed night, not between two bookings):** **P13 14 Dec** (£188 / £206, min 3; created by the stay plus 13 Dec lapsing) and **P05 14 Dec** (£449, min 2; 13 Dec lapsed).
- Single bookable nights: P05 21 Dec (£1,988, min 1), P05 29 Dec (£2,229, min 1), P20 26 Dec (£510, min 1). Exact-only runs: P04 14–15 Dec, P06 24–26 Dec, P11 23–25 Dec, P05 2–5 Feb.
- **EW13 16 Dec (unmapped): unchanged**, still open at **£400, min 1** (between the 15 Dec block and the 17 Dec arrival), so bookable as one night; not an orphan by rule.

### Gaps to fill (open nights next 30, 14 Dec–12 Jan, Smoobu 14 Dec 07:05Z): 107 handback-aware (127 continuing)
- **P11 (18):** **14–18 Dec (5 n, £946)**; 23–25 Dec (£670, exact-only); 3–12 Jan (10 n, £1,657).
- **P20 (16):** 14–18 Dec (£1,380, min 3/3/3/2/2); 26 Dec (£510, min 1); 3–12 Jan (10 n, £2,046).
- **P04 (15):** 14–15 Dec (£310, min 2); 20–23 Dec (£665, min 3/3/2/2); 4–12 Jan (9 n, £1,275).
- **P05 (11):** 14 Dec (£449, unsellable); 21 Dec (£1,988); 29 Dec (£2,229); 4–11 Jan (8 n, £3,098).
- **P13 (11):** 14 Dec (£188 / £206, unsellable); 3–12 Jan (10 n, £1,624 / £1,697, min 3).
- **P06 (6):** 14–16 Dec (£883); 24–26 Dec (£1,195, exact-only).
- **P14 (30):** every night £565 (special setup; numbers only).
- **P12:** 0 handback-aware; continuing adds 20: 15–27 Dec (£2,990) and 6–12 Jan (£1,479).
- **Check:** 18 + 16 + 15 + 11 + 11 + 6 + 30 = **107 = 201 − 94**; 107 + 20 = **127 = 231 − 104**. Values are Smoobu list prices, not lost revenue.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, NOT in portfolio KPIs
- **No Smoobu record created, changed or cancelled since 13 Dec 07:06Z** on any of the three; **no availability or min-stay change** on any (14 Dec–11 Feb).
- **Blocks (t-ew-blocks-1212):** Scott Ellis "Blocked channel" 23 Nov–17 Dec departure (covers 14–16 Dec) and EW13 15 Dec still there, unchanged (modified 11 Dec 20:23–20:24Z). **EW19 13 Dec block has now passed** (no longer in any window). **No new block.** Reason/author still NOT CHECKED.
- **Scott Ellis:** next 30 (14 Dec–12 Jan) **18 booked / 3 blocked / 9 open = 66.7% ex-blocks, £4,485.74** (13 Dec 17/4/9 = 65.4%, £4,303.42): 13 Dec (blocked) left; 12 Jan entered booked (+£182.32, Booking.com 3–24 Jan stay). Next 60 29/3/28 = 50.9%, £6,491.24 (11 Feb open entered). Open: 17–20 Dec (£414/444/485/434, min 3/3/2/2) and 29 Dec–2 Jan. 3–24 Jan stay unchanged: room £3,828.68 incl. VAT, cleaning £150, total £3,978.68, £182.32/n.
- **EW13:** next 30 **9 / 1 / 20 = 31.0%, £1,504.39** (13 Dec 10/1/19 = 34.5%, £1,646.54): 13 Dec booked (£142.15) left; 12 Jan open entered. Next 60 9/1/50 = 15.3%. 16 Dec £400 min 1 (above).
- **EW19:** next 30 **8 / 0 / 22 = 26.7%, £1,333.08** (13 Dec 8/1/21 = 27.6%): 13 Dec block left; 12 Jan open entered. Next 60 8/0/52 = 13.3%. 14–21 Dec open (£198–243, min 3; 21 Dec min 2).

### Notes for Corentin (confirm or revert, not new proposals)
1. **P13 15–22 Dec Airbnb paid £110.44/n room** vs PriceLabs £188.71 mean (−41.5%); −31.2% after the 15% weekly discount, unexplained by data in this section. Lead 2 days. (Per-night figure in the brief, £89.01, double-counts cleaning.)
2. **P12:** policy last night 13 Dec, but the confirmed Booking.com 7–15 Dec stay makes tonight (14 Dec) a booked night; Smoobu still sells 15–27 Dec and from 6 Jan (handback day 11).
3. Carried: Reyhan's P04 22–23 Dec min 2 (still live in Smoobu), EW13 16 Dec £400 min 1 (still live), P05 base 580.

Data gaps:
- **P13 15–22 Dec price:** how the £110.44/n was reached (special offer, inquiry offer, other Airbnb layers): NOT CHECKED here. "Cancellation Host Fee / Cancellation Payout" element labels on this stay (also on EW13 17–20 Dec): meaning NOT CHECKED.
- **P13 paid-vs-price in kpi_summary:** excludes 3090701 nights (`prices.csv` rows for 3090701 have no `ref`).
- **Reason/author of the 11 Dec blocks** (Scott Ellis to 16 Dec, EW13 15 Dec): NOT CHECKED (Smoobu API carries no user or reason). P11 19–23 Dec `modifiedAt` touch on 13 Dec 13:39: cause NOT CHECKED (no value changed).
- **STLY:** none for P01, P04, P05, P06, P14, P20 (pace UNKNOWN); P11 and P13 STLY incomplete; P02 blocked on purpose.
- **kpi_pack:** `forward_occ_30` covers 15 Dec–12 Jan (29 n, excludes tonight; P12 null); pack mixes P12 views (forward handback-aware, pace/pickup/profile continuing); `pickup_7d` is gross; P03 not in Smoobu; P04 `last365` null; P08–P10 forward null (handed back); P15–P19 not mapped; `missing` lists market, comps, channel_checks as empty.
- **P12 handback vs 14 Dec booked night:** owner agreement / policy date NOT CHECKED. P06 block author NOT CHECKED.
- **Smoobu pagination:** full pull missed 2 records and duplicated 2 ids (eighteenth day); month pulls recovered them.
- **Revenue scope:** room only; Booking.com room revenue includes VAT. Lapsed/gap values are list prices, not lost revenue. Tomorrow's roll (if nothing changes): last 30 loses 14 Nov (9 n / £1,651.24) and gains 14 Dec (P12 £189.03).
- **PriceLabs connector (live, read-only):** one call, `get_pms_reservations` (Smoobu, booked 13–14 Dec: 1 record, the P13 stay). Everything else from `data/snapshots/2026-12-14/`, `2026-12-13/` and the live Smoobu GET pull.
