## Occupancy & performance

**Portfolio, last 30 nights (16 Nov–15 Dec 2026), 14 units with Smoobu history:** 170 n, £35,291.97, occupancy 40.5%, ADR £207.60, RevPAR £84.03 (source: `reports/2026-12-16/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded). P12 has no booked night in the window after 13 Dec, so the pack figure is also the handback-aware figure.
- **Why 176 n / £36,134.84 → 170 n / £35,291.97: window roll only.** Recomputed from the live Smoobu pull of 16 Dec 07:06Z.
  - 15 Nov leaves: −8 booked (P01 £152.13, P04 £109.42, P05 £414.75, P09 £102.71, P10 £105.96, P11 £229.29, P12 £177.07, P13 £155.68 = **£1,447.00**).
  - 15 Dec enters: +2 booked (P05 £493.70, Airbnb 15–21 Dec; P13 £110.44, Airbnb 15–22 Dec = **£604.13**). P04 (£134), P06 (£297), P11 (£170), P14 (£565) and P20 (£253) lapsed unsold; P12 (£199) open after the handback.
  - 176 − 8 + 2 = **170**. £36,134.84 − £1,447.00 + £604.13 = **£35,291.97** (exact). Net −6 n / −£842.87.
  - By unit: P01, P04, P09, P10, P11, P12 each −1 n; P05 0 n (+£78.95); P13 0 n (−£45.24); P06, P20 unchanged (15 Nov and 15 Dec both unbooked). No night inside the window changed state or value.

**Last 365 nights (16 Dec 2025–15 Dec 2026):** 2,315 n, £433,314.75, occupancy 48.8%, ADR £187.18, RevPAR £91.32 (kpi_pack `portfolio_last365`; P04 excluded by the pack). 15 Dec pack: 2,316 n / £433,090.26.
- 15 Dec 2025 leaves: −3 n (P02 £124.00, P12 £141.78, P13 £113.88 = **£379.66**).
- 15 Dec 2026 enters: +2 n / **£604.13** (P05, P13).
- 2,316 − 3 + 2 = **2,315**. £433,090.26 − £379.66 + £604.13 = £433,314.73; pack £433,314.75 (2p per-night rounding; unrounded net +£224.48). Net −1 n / +£224.48.
- Changed units (kpi_pack `last365`): P02 276 n / £35,991.54 (−1 / −£124.00); P05 240 / £92,406.27 (+1 / +£493.70); P12 288 / £56,333.29 (−1 / −£141.78); P13 311 / £48,783.54 (0 / −£3.44). Live pull: P04 42 n / £5,235.60 (pack null); live total incl. P04 2,357 n / £438,550.34.
- **The aged-out record is P11 Airbnb 11–15 Dec 2025 (£468.00).** Its last night (14 Dec 2025) had already left the window yesterday, so it moves no 365-day figure. It does move the P11 booking profile (below).

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` (2025-10-01..2027-05-30, all pages plus month pulls) and GET `/api/rates` (25 Nov 2026–14 Feb 2027) pulled **16 Dec 07:06:09Z**. Guest, reference, party-size and id fields dropped from the saved extract. Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ16/`.
- **Pagination fault, twentieth day:** 919 rows, 918 unique; month pulls recovered 1 record (P11 26–29 Jun 2026), outside every window. Total 919 (917 yesterday: +2 new bookings).
- **Mapped rows: 737 live vs 728 in `data/snapshots/2026-12-16/reservations.csv`.** The 9 live-only rows are the 7 Dec-2025-edge stays (P02 ×3, P12 ×4), plus the P12 11–14 Dec 2025 record and the P11 11–15 Dec 2025 record, both aged out of the csv. All are outside every window. No csv-only row.
- **`reservations.csv` 15 → 16 Dec (727 → 728): +2 new (P12 Booking.com 20–28 Dec £1,498.33; P20 Airbnb 8–16 Jan £1,139.84), −1 aged out (P11 Airbnb 11–15 Dec 2025, £468.00). Nothing cancelled.** This confirms the Dispatcher; they did not say which record aged out, and it was P11's.
- Reservations and `/api/rates` agree on every unit-night in the next 60, both P12 views (0 mismatches).
- **PriceLabs cross-check (live `get_pms_reservations`, Smoobu, booked 15–16 Dec): 2 records, the same two stays.** P12: PriceLabs `rental_revenue` £1,248.61 (= £1,498.33 less £249.72 VAT), `cleaning_fees` 0, commission £247.25. P20: £1,139.84, cleaning £150, commission £199.93.

### What changed overnight (15 Dec 07:05Z → 16 Dec 07:06Z)
- **Whole Smoobu account (mapped and unmapped): 2 new records, 0 removed, 1 touched.**
  - **New: P12 Booking.com 20–28 Dec**, created 15 Dec 23:29 (Smoobu time), 8 n, basePrice **£1,498.33 (£187.29/n, incl. £249.72 VAT)**, commission £247.25, price £1,648.33. **Correction to the Dispatcher:** the Smoobu record does carry a cleaning line, a £150 `channelCustom` "Cleaning fee" (£1,648.33 = £1,498.33 + £150), the same as every Booking.com record since November. `reservations.csv` leaves `cleaning_gbp` empty for it and PriceLabs shows cleaning 0.
  - **New: P20 Airbnb 8–16 Jan**, created 15 Dec 16:29, 8 n, basePrice **£1,139.84 (£142.48/n)**, cleaning £150, commission £199.93. The "Cancellation Host Fee / Cancellation Payout" price elements are the standard Airbnb lines and appear on every Airbnb record. This is not a cancellation.
  - **Touched, no value change: P06 Booking.com 17–24 Dec** (`modifiedAt` 8 Dec 22:01:09 → **16 Dec 00:20:13**). Dates, price and commission are identical. Cause NOT CHECKED.
- **`/api/rates` availability / minimum-stay changes (16 Dec–11 Feb, all 18 Smoobu ids):**
  - P12: 20–27 Dec closed (new stay). Min stay 3 → 2 on 16–19 Dec and on 10–14 and 17–21 Jan.
  - P20: 8–15 Jan closed (new stay). Min stay 3 → 2 on 16 Dec, 5–7 Jan and 28–30 Jan.
  - P11: min 3 → 2 on 16 Dec, 23 Dec, 3–7 Jan and 10–14 Jan.
  - P13, both twins: min 3 → 2 on 3–7 Jan and 10–14 Jan.
  - P04: min 3 → 2 on 20–21 Dec.
  - **P06: tonight (16 Dec) min 2 → 1, £293 → £251.**
  - No change on Scott Ellis, EW13 or EW19. No block added or removed; P06 block from 4 Jan unchanged.
- Who made the price and min-stay moves is not assessed here (see the PriceLabs section). Price moves match the Dispatcher list (e.g. P12 17–19 Dec £213/£231/£235 → £262/£274/£285; P20 5–7 Jan £204/£199/£194 → £250/£241/£238).

### Forward occupancy (Smoobu, handback-aware per policy)
**Window roll:** next 30 is now 16 Dec–14 Jan; next 60 is 16 Dec–13 Feb. **15 Dec leaves both windows; 14 Jan enters the 30 and 13 Feb enters the 60.**

| View | Next 30 (16 Dec–14 Jan) | 15 Dec (15 Dec–13 Jan) | Next 60 (16 Dec–13 Feb) | 15 Dec (15 Dec–12 Feb) |
|---|---|---|---|---|
| **Handback-aware** | **101/199 = 50.8%, £27,381.86** | 95/200 = 47.5%, £26,775.55 | **124/379 = 32.7%, £32,585.72** | 118/380 = 31.1%, £32,050.01 |
| Continuing (P12 after 13 Dec counted) | **118/229 = 51.5%, £30,733.26** | 104/230 = 45.2%, £28,628.62 | **141/439 = 32.1%, £35,937.12** | 127/440 = 28.9%, £33,903.08 |

**Excluded:** policy blocks P02, P03 and P07 fully, and P06 from 4 Jan only. Handed back: P08, P09 and P10 fully; P12 after 13 Dec (handback-aware view only); P01 after 20 Dec (blocked to 20 Dec, so no inventory).

**How P12's new stay is treated:** policy `handbacks.P12` sets the last night at 13 Dec ("nights after the date are not inventory"). The 20–28 Dec stay therefore adds **0 nights / £0 in the handback-aware view** and **+8 n / +£1,498.33 in the continuing view**. The same split applies to pace, pickup and the 18 Oct table. Policy also says P12 is "blocked 14 Dec 2026 to 21 Oct 2027", but Smoobu has no such block: P12 is open and was sold.

**Reconciliation (window roll plus two new stays; no other night changed state or value):**
- **15 Dec leaves (both views):** 2 booked (P05 £493.69, P13 £110.44 = £604.13) and 5 open (P04, P06, P11, P14, P20, all lapsed). Continuing adds P12 open (£199).
- **New stays inside the windows:** P20 8–13 Jan (6 n, £854.88) are inside the old and new 30-day windows; 14 Jan (£142.48) enters with the roll; 15 Jan (£142.48) is inside the 60. P12 20–27 Dec (8 n, £1,498.33) is continuing view only.
- **Handback-aware next 30:** 14 Jan enters with **P05 booked (£213.08, 12–21 Jan stay)**, **P20 booked (£142.48, new stay)** and 4 open (P04, P11, P13, P14; P06 blocked). Booked 95 − 2 + 6 + 2 = **101**; inventory 200 − 7 + 6 = **199**; £26,775.55 − £604.13 + £854.88 + £355.56 = **£27,381.86** (exact). Net +6 n / +£606.31: new P20 stay +7 n / +£997.36; roll −1 n / −£391.05.
- **Handback-aware next 60:** 13 Feb enters with 0 booked and 6 open. Booked 118 − 2 + 8 (P20 8–15 Jan) = **124**; inventory 380 − 7 + 6 = **379**; £32,050.01 − £604.13 + £1,139.84 = **£32,585.72** (exact).
- **Continuing next 30:** 104 − 2 + 8 (P12) + 6 (P20) + 2 (14 Jan) = **118**; inventory 230 − 8 + 7 = **229**; £28,628.62 − £604.13 + £1,498.33 + £854.88 + £355.56 = **£30,733.26** (exact).
- **Continuing next 60:** 127 − 2 + 8 + 8 = **141**; inventory 440 − 8 + 7 = **439**; £33,903.08 − £604.13 + £1,498.33 + £1,139.84 = **£35,937.12** (exact).
- **Continuing − handback-aware = P12 only:** +17 booked / +30 inventory / +£3,351.40 (next 30); +17 / +60 / +£3,351.40 (next 60).
- kpi_pack `forward_occ_30` runs 17 Dec–14 Jan (29 nights, price-file span) and leaves out tonight (e.g. P20 0.724 = 21/29; P12 null). The Smoobu 16 Dec–14 Jan figures are used here. PriceLabs `listing_data` next 30 (counts blocks as occupied, per Dispatcher): P05 67%, P06 83%, P04 50%, P20 67%, P11 40%, P13 63%, P12 57%.

| Ref | Next 30 booked / revenue | Next 60 booked | Next 60 occ | Next 60 revenue | Δ next 30 vs 15 Dec |
|---|---|---|---|---|---|
| P01 | 0/0 (blocked to 20 Dec, then handed back) | 0/0 | — | £0 | — |
| P04 | 15/30 = 50.0% / £1,859.33 | 15/60 | 25.0% | £1,859.33 | 0 (15 Dec open left; 14 Jan open entered) |
| P05 | 20/30 = 66.7% / £10,824.37 | 35/60 | 58.3% | £14,910.39 | 0 n / −£280.61 (15 Dec booked £493.69 left; 14 Jan booked £213.08 entered) |
| P06 | 15/19 = 78.9% / £3,858.60 | 15/19 | 78.9% | £3,858.60 (block from 4 Jan) | 0 booked; inventory −1 (15 Dec open left; 14 Jan blocked) |
| P11 | 12/30 = 40.0% / £3,341.05 | 12/60 | 20.0% | £3,341.05 | 0 |
| P12 | no inventory (continuing **17/30 = 56.7% / £3,351.40**) | 0/0 (17/60) | — (28.3%) | £0 (£3,351.40) | continuing **+8 / +£1,498.33** (new stay) |
| P13 | 18/30 = 60.0% / £3,269.37 | 18/60 | 30.0% | £3,269.37 | −1 / −£110.44 (15 Dec booked left; 14 Jan open) |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | — |
| P20 | **21/30 = 70.0%** / £4,229.14 | 29/60 | 48.3% | £5,346.98 | **+7 / +£997.36** (new stay 8–14 Jan) |
| **Total** | **101/199 = 50.8% / £27,381.86** (cont. 118/229 = 51.5% / £30,733.26) | **124/379** (141/439) | **32.7%** (32.1%) | **£32,585.72** (£35,937.12) | +6 / +£606.31 (cont. +14 / +£2,104.64) |

### Unit checks requested (Smoobu since 15 Dec 07:05Z)
- **P12 (handback day 13):**
  - **New Booking.com 20–28 Dec stay**, made 15 Dec 23:29, two days after the policy last night (13 Dec). It pays £1,498.33 room = £187.29/n.
  - At booking, the PriceLabs price (= Smoobu, `data/snapshots/2026-12-15/prices.csv`) for 20–27 Dec was £216/£225/£220/£224/£236/£250/£255/£276 = **£1,902**, so the stay paid **0.788×** (verified). Against the Booking.com Standard rate implied by policy (Smoobu ×1.15 = £2,187.30) it paid 0.685×; this is derived, not seen on the extranet. Which plan or promotions explain it: NOT CHECKED (extranet/WAF).
  - The 15 Dec prices are from the 07:05Z snapshot. Smoobu prices at 23:29 were not read, but no P12 PriceLabs push is recorded between the two (the next was 23:54Z, per Dispatcher).
  - **Still on sale in Smoobu: 16–19 Dec, available, £246 / £262 / £274 / £285 = £1,067, min 2** (was £198–235, min 3). It is a 4-night run before the new stay. Also on sale from 6 Jan (6–14 Jan £1,862). Booked 20 Dec–5 Jan without a break: the new stay ends 28 Dec and the existing 28 Dec–6 Jan stay picks up from there. Whether 16–19 Dec is live on Airbnb / Booking.com: NOT CHECKED here (channel section).
- **P06:** no value change (17–24 Dec record touched 16 Dec 00:20). Block still from **4 Jan**.
  - **Tonight 16 Dec open, £251, min now 1** (was £293, min 2). 15 Dec (£297) lapsed.
  - Open 24–26 Dec (£366 / £389 / £410 = £1,165, min 3/2/2, exact-only).
  - Next 30 **15/19 = 78.9%, £3,858.60**.
- **P11:** no record change. **Darts nights: 15 Dec (£170) lapsed unsold; 16–18 Dec still open, £190 / £200 / £233 = £623, min 2** (min was 3 on 16 Dec). Next 30 **12/30 = 40.0%, £3,341.05**.
- **P20:**
  - **New Airbnb 8–16 Jan stay**, made 15 Dec 16:29, £1,139.84 room = £142.48/n plus £150 cleaning. Pricing at booking: PriceLabs £194/£195/£180/£186/£192/£199/£208/£217 = **£1,571**, so the stay paid **0.726×** (verified).
  - Policy Airbnb weekly −15% alone gives 0.85. Last-minute −15% does not apply (made 24 days out). What makes up the rest: NOT CHECKED.
  - Gap 3–7 Jan is now 5 n (£225 / £235 / £250 / £241 / £238 = £1,189, min 3/3/2/2/2). It was part of an 11-night run 3–13 Jan.
  - Tonight 16 Dec open (£249, min 2); 15 Dec (£253) lapsed. Next 30 **21/30 = 70.0%, £4,229.14**.
- **P04:** no record change. **Checked in today: Airbnb 16–20 Dec, £437.58 (made 30 Nov) – booked.** 15 Dec (£134, 1-night run) lapsed as forecast. 20–23 Dec open, £689, min now 2 on all four nights. 4–14 Jan £1,474 (min 3). Next 30 **15/30 = 50.0%, £1,859.33**. Whether the 1455 Barking duplicate sold P04's booked nights: NOT CHECKED here (channel section).
- **P05:** no record change. Tonight booked (Airbnb 15–21 Dec). Open 21 Dec (£1,988, min 1), 29 Dec (£2,427, min 1) and 4–11 Jan (8 n, £3,409). Next 30 **20/30 = 66.7%, £10,824.37**.
- **P13:** no record change. The Airbnb 15–22 Dec stay (3090701) arrived 15 Dec; 3064856 is closed the same nights. Next 30 **18/30 = 60.0%, £3,269.37**. Min stay 3 → 2 on 3–7 and 10–14 Jan on both twins.

### P12: both views
| View | Next 30 | Next 60 | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (last night 13 Dec per policy)** | **no inventory** | no inventory | n/a | n/a |
| **Continuing** | **17/30 = 56.7%, £3,351.40** (20 Dec–5 Jan) | 17/60 = 28.3% | 17 n / £3,351.40 vs 23 n / £4,524.02 = **−6 n / −£1,172.62 / −25.9%** (15 Dec −15 / −£2,812.72 / −60.3%) | 17 / £3,351.40 vs 45 / £7,577.98 = **−28 n / −£4,226.58 / −55.8%** (15 Dec −37 / −£5,866.68 / −76.0%) |
- Source: kpi_pack `pace_30` / `pace_90` (continuing; window 16 Dec–14 Jan / –15 Mar). Change: OTB +8 n / +£1,498.33 (new stay). STLY lost 15 Dec 2025 (£141.78, Booking.com 14–17 Dec 2025); 14 Jan 2026 entered with no STLY booking.
- Booking profile (kpi_pack, last 365): now 74 bookings (73), median lead 29 d, LOS 4, Booking.com 89.5% / Airbnb 10.5% (89.3 / 10.7). The new stay was added.
- **Class:** handback-aware **Not classified: handed back**; continuing **Soft** (56.7% < 60% and −25.9% vs STLY). Unchanged.

### Nights that lapsed unsold
- **15 Dec: 5 mapped unit-nights (handback-aware)**, P04 £134 (min 2, 1-night run), P06 £297 (min 2), P11 £170 (min 3, darts), P14 £565 (min 3), P20 £253 (min 3) = **£1,419 list** (Smoobu prices at 15 Dec 07:05Z; not lost revenue). Continuing adds P12 £199 (min 3). Booked: P05, P13. Unmapped: Scott Ellis and EW13 blocked; EW19 open (£194, min 3) lapsed.
- **Tonight (16 Dec), open at 07:06Z: 4 mapped unit-nights (handback-aware):** P06 £251 (min 1), P11 £190 (min 2, first of 3), P14 £565 (min 3), P20 £249 (min 2, first of 3) = £1,255 list. P04, P05 and P13 booked. **P12 £246 (min 2) open in the continuing view.** Unmapped: Scott Ellis blocked; **EW13 open £400, min 1**; EW19 open (£202, min 3).

### 7-day pickup, net of cancellations
- **Window:** bookings made 10–16 Dec to 07:06Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`), cancellations by `modifiedAt`, mapped units only.
- **Gross made: 3 bookings / 23 n / £3,411.23. Cancelled in window: 0. Net (continuing): +23 n / +£3,411.23. Net (handback-aware, P12 stay after the last night excluded): +15 n / +£1,912.90.**
  - P13 Airbnb 15–22 Dec, 7 n / £773.06 (made 13 Dec).
  - **P20 Airbnb 8–16 Jan, 8 n / £1,139.84 (made 15 Dec).**
  - **P12 Booking.com 20–28 Dec, 8 n / £1,498.33 (made 15 Dec; continuing only).**
- **Change from 15 Dec (+7 n / +£773.06):** +2 bookings / +16 n / +£2,638.17 (the two 15 Dec stays). Nothing left the window: no mapped booking was made on 9 Dec. No booking made on 16 Dec to 07:06Z.
- kpi_pack `pickup_7d` (gross) agrees: P12 1 / 8 / £1,498.33; P13 1 / 7 / £773.06; P20 1 / 8 / £1,139.84; every other unit 0.
- **Tomorrow (window 11–17 Dec), if no new booking:** unchanged at +23 n / +£3,411.23.
- **Unmapped (not in portfolio), made 10–16 Dec:** Scott Ellis +21 n / +£3,828.68 room (made 10 Dec); EW13 +3 n / +£478.08 (made 12 Dec); EW19 0.

| Ref | Made 10–16 Dec (n / £) | Cancelled in window | Net n / £ | 15 Dec net |
|---|---|---|---|---|
| P12 | 8 / £1,498.33 (20–28 Dec) | — | +8 / +£1,498.33 (continuing; 0 handback-aware) | 0 |
| P13 | 7 / £773.06 (15–22 Dec) | — | +7 / +£773.06 | +7 / +£773.06 |
| P20 | 8 / £1,139.84 (8–16 Jan) | — | +8 / +£1,139.84 | 0 |
| Others | 0 | — | 0 | 0 |

### Pace vs STLY, other units (kpi_pack, window 16 Dec–14 Jan / –15 Mar)
- **P01, P04, P05, P06, P14, P20: UNKNOWN: no STLY.** Their earliest Smoobu bookings: P05 16 Feb 2026, P14 27 Apr, P06 28 Apr, P01 17 May, P20 10 Oct and P04 20 Oct 2026.
- **P11:** unchanged. `pace_30` is 12 n / £3,341.05 vs 14 n / £2,772.80 = **−2 n / +£568.25 / +20.5%**. `pace_90` is 12 / £3,341.05 vs 21 / £3,959.48 = **−9 n / −£618.43 / −15.6%**. No P11 STLY night on 15 Dec 2025 or 14 Jan 2026. STLY is incomplete (first booking 9 Dec 2025), so it is not used to classify.
- **P13 `pace_30`:** 18 n / £3,269.37 vs 13 n / £2,115.07 = **+5 n / +£1,154.30 / +54.6%** (15 Dec: +6 / +£1,266.70 / +59.9%).
  - OTB lost 15 Dec (£110.44).
  - STLY lost 15 Dec 2025 (£113.88) and gained 14 Jan 2026 (£115.84, Airbnb 14–19 Jan 2026, booked 16 Dec 2025).
- **P13 `pace_90`:** 18 / £3,269.37 vs **17 / £2,578.43 = +1 n / +£690.94 / +26.8%** (15 Dec: +6 / +59.9%). STLY gained the whole 14–19 Jan 2026 stay (5 n / £579.20, booked 16 Dec 2025) and lost 15 Dec 2025. STLY is incomplete (first booking 11 Dec 2025), so it is not used to classify.
- P02: 0 vs STLY 12 n / £1,365.38 (30) and 41 n / £4,291.20 (90); both lost 15 Dec 2025 (£124.00). P02 is blocked on purpose and not assessed.

### 18 Oct base rises: running effect, recomputed per unit
**Method unchanged:** stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp` from the 16 Dec live pull; cumulative.
- **Raised group (P01, P05, P06, P09, P11, P12), continuing: +90 n / +£21,290.31** (15 Dec +82 / +£19,791.98). Made 43 / 190 n / £41,380.79; cancelled 19 / 100 n / £20,090.48. **The only change is P12's new stay (+8 n / +£1,498.33).** Handback-aware: unchanged, because the stay falls after 13 Dec.
- **Like-for-like** (excludes the 7 P06 reopened-night stays, 34 n / £7,955.67): **handback-aware +38 n / +£9,794.21 (unchanged); continuing +56 n / +£13,334.64** (15 Dec +48 / +£11,836.31).
- No other raised-group booking was made, changed or cancelled since 15 Dec 07:05Z. The P06 17–24 Dec touch changed no value.

| Unit | Net since 18 Oct (16 Dec) | What changed vs 15 Dec |
|---|---|---|
| P01 | 0 / £0 | none |
| P05 | +27 / +£8,580.95 | none; still no stay made at the 580 base |
| P06 | +40 / +£9,301.44 (lfl +6 / +£1,345.77) | none (17–24 Dec record touched, values identical; block still from 4 Jan) |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | −3 / −£1,527.55 | none |
| P12 | **continuing +29 / +£5,180.17**; handback-aware +11 / +£1,639.74 | **+8 / +£1,498.33 continuing** (Booking.com 20–28 Dec, made 15 Dec, after the handback); handback-aware unchanged |
- **Comparison:** P04 **+57 / +£7,094.93** (+£4,607.53 with import stays without basePrice at £0), unchanged. P13 +31 / +£4,992.51, unchanged. **Unraised group (P02, P08, P10, P14, P20): +70 / +£12,699.57** (15 Dec +62 / +£11,559.73); the change is P20's new stay (+8 / +£1,139.84, P20 now +61 / +£11,497.97).

### Per-property table
Sources and windows for the columns below:
- Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (16 Nov–15 Dec).
- Fwd occ30: Smoobu 16 Dec 07:06Z, 16 Dec–14 Jan, non-blocked nights, handback-aware (kpi_pack `market_occ_30` in brackets).
- Pace30: kpi_pack `pace_30` (P12 continuing).
- Pickup: made 10–16 Dec, net.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 46.7% | £152.13 | £70.99 | no inventory (32%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (41%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (47%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £130.68† | £91.47† | **50.0% 15/30** (23%) | UNKNOWN: no STLY | 0 | **Soft** |
| P05 | St John's Wood | 66.7% | £516.83 | £344.56 | 66.7% 20/30 (45%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 63.3% | £215.64 | £136.57 | 78.9% 15/19 non-blocked (41%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (25%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (43%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 36.7% | £102.71 | £37.66 | handed back (34%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 10.0% | £105.96 | £10.60 | handed back (30%) | — | 0 | Not classified: handed back |
| P11 | Camden | 60.0% | £169.60 | £101.76 | **40.0% 12/30** (39%) | −2 n / +£568.25 / +20.5% (STLY incomplete; not used) | 0 | **Soft** |
| P12 | Mile End | 66.7% | £206.08 | £137.39 | **no inventory after handback; continuing 56.7% 17/30** (36%) | continuing −6 n / −£1,172.62 / −25.9% | continuing +8 / +£1,498.33 (handback-aware 0) | **Not classified: handed back (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 73.3% | £135.66 | £99.49 | 60.0% 18/30 (36%) | +5 n / +£1,154.30 / +54.6% (STLY incomplete; not used) | +7 / +£773.06 | Unclassifiable (60–85%, STLY incomplete) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (34%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 73.3% | £198.97 | £145.91 | **70.0% 21/30** (33%); next 60 48.3% | UNKNOWN: no STLY | **+8 / +£1,139.84** | **Unclassifiable (60–85%, no STLY)** (was Soft) |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 0; On track 0; Soft 3 (P04, P11, P14); Unclassifiable 10 (P01, P05, P06, P13, P15–P19, P20); Not classified 7 (P02, P03, P07, P08, P09, P10, P12).
- **Change vs 15 Dec: P20 Soft → Unclassifiable.** Its forward occupancy rose from 46.7% to 70.0% with the new 8–16 Jan stay, and it has no STLY.
- P13 is at exactly 60.0% (19/30 → 18/30, as its booked 15 Dec night left), so it is not Soft.
- P06 moved 75.0% → 78.9% (inventory only). P12 continuing is still Soft (30.0% → 56.7%; pace −60.3% → −25.9%).

**Booking profile** (kpi_pack, confirmed, last 365):
- **P11** now 73 bookings (74), Booking.com 55.1% / Airbnb 43.0% / Agoda 1.9% (54.7 / 43.4 / 1.9): the Airbnb 11–15 Dec 2025 record aged out. Median lead 26 d and LOS 4 are unchanged.
- **P12** now 74 (above).
- **P20** now 13 bookings (12), median lead 9 d, LOS 7, Airbnb 100%.
- Others as on 15 Dec (e.g. P05 64 / 44 d / 4 n / Airbnb 100%; P13 87 / 21 d / 3 n / Booking.com 51.4%, Airbnb 47.8%; P02 66 / 38 d / 4 n).

### Orphan gaps, next 60 (Smoobu `/api/rates` 16 Dec 07:06Z; P13 read as one calendar)
- **Mapped units: 0 orphan nights between two bookings, both P12 views** (15 Dec also 0).
- **The new stays create no orphan:**
  - **P12 16–19 Dec** is a 4-night run before the 20 Dec arrival, min 2 on every night (was min 3). It can be sold as 2+2 or as 4. The new stay joins the 28 Dec–6 Jan stay with no gap.
  - **P20 3–7 Jan** is a 5-night run between the 27 Dec–3 Jan and 8–16 Jan stays, min 3/3/2/2/2, so it can be sold. After the new stay, P20 16–30 Jan is a 15-night run.
- No 1-night run under min stay tonight (yesterday's P04 15 Dec lapsed as forecast).
- Single bookable nights (min 1): **P06 16 Dec (tonight, £251)**, P05 21 Dec (£1,988), P05 29 Dec (£2,427), P20 26 Dec (£516).
- Exact-only runs: P06 24–26 Dec, P05 2–5 Feb.
- **EW13 16 Dec (unmapped): tonight, still open at £400, min 1, at 07:06Z** (between the 15 Dec block and the 17 Dec arrival). **Not sold as of the pull.** Whether it sells or lapses tonight is only known tomorrow.

### Gaps to fill (open nights next 30, 16 Dec–14 Jan, Smoobu 16 Dec 07:06Z): 98 handback-aware (111 continuing)
- **P14 (30):** every night £565 (special setup; numbers only).
- **P11 (18):** **16–18 Dec (3 n, £623, darts)**; 23–25 Dec (£691, min 2); 3–14 Jan (12 n, £1,831).
- **P04 (15):** 20–23 Dec (£689, min 2); 4–14 Jan (11 n, £1,474, min 3). Total £2,163.
- **P13 (12):** 3–14 Jan (12 n, £2,012 / £2,024, min 2/3).
- **P05 (10):** 21 Dec (£1,988); 29 Dec (£2,427); 4–11 Jan (8 n, £3,409).
- **P20 (9):** 16–18 Dec (£848, min 2); 26 Dec (£516, min 1); 3–7 Jan (£1,189).
- **P06 (4):** 16 Dec (£251, min 1); 24–26 Dec (£1,165, exact-only).
- **P12:** 0 handback-aware; continuing adds 13: 16–19 Dec (£1,067) and 6–14 Jan (£1,862).
- **Check:** 30 + 18 + 15 + 12 + 10 + 9 + 4 = **98 = 199 − 101**; 98 + 13 = **111 = 229 − 118**. Values are Smoobu list prices, not lost revenue.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, NOT in portfolio KPIs
- **No Smoobu record created, changed or cancelled since 15 Dec 07:05Z** on any of the three (latest `modifiedAt` 12 Dec 04:22). Record counts unchanged: Scott Ellis 4 (3 confirmed + 1 cancelled), EW13 3, EW19 2 (non-block). No availability or min-stay change on the three units (16 Dec–11 Feb); prices moved only (e.g. Scott Ellis 17 Dec £411 → £377).
- **Scott Ellis:** next 30 (16 Dec–14 Jan) **20 booked / 1 blocked / 9 open = 69.0% ex-blocks, £4,850.38** (15 Dec 19/2/9 = 67.9%, £4,668.06). 15 Dec (blocked) left; 14 Jan entered booked (+£182.32, Booking.com 3–24 Jan stay: room £3,828.68 incl. VAT, cleaning £150, total £3,978.68, £182.32/n). Next 60: 29/1/30 = 49.2%, £6,491.24. Blocked channel to 17 Dec departure (covers tonight) unchanged. Open 17–20 Dec and 29 Dec–2 Jan.
- **EW13:** next 30 **8 / 0 / 22 = 26.7%, £1,362.24** (15 Dec 8/1/21 = 27.6%): 15 Dec (blocked) left; 14 Jan open entered. Next 60 8/0/52 = 13.3%. **Tonight 16 Dec open, £400 min 1, unsold at 07:06Z.**
- **EW19:** next 30 **8 / 0 / 22 = 26.7%, £1,333.08** (unchanged): 15 Dec open (£194) lapsed and left; 14 Jan open entered. Next 60 8/0/52 = 13.3%. Tonight open (£202, min 3).

### Notes for Corentin (confirm or revert, not new proposals)
1. **P12 (handback day 13):** policy last night 13 Dec and "blocked 14 Dec 2026 to 21 Oct 2027", yet Smoobu has no block. A Booking.com stay 20–28 Dec (£1,498.33, 0.788× PriceLabs at booking) was sold on 15 Dec, and 16–19 Dec and from 6 Jan are still on sale (16–19 Dec min now 2). Confirm whether P12 is still under management.
2. Carried: P06 16 Dec £251 min 1 (changed overnight; author NOT CHECKED), EW13 16 Dec £400 min 1 (still live), P05 base 580.

Data gaps:
- **P12:** whether 16–19 Dec is live on Airbnb / Booking.com: NOT CHECKED here (Smoobu only). Owner agreement / handback status NOT CHECKED. The rate plan and promotions behind 0.788× are NOT CHECKED (extranet/WAF). Smoobu prices at the exact booking minute (23:29) were not read; the 07:05Z snapshot was used.
- **P20 0.726×:** the discount layers beyond weekly −15% are NOT CHECKED (Airbnb host view not read).
- **Authors:** the P06 17–24 Dec `modifiedAt` touch (16 Dec 00:20), P06 tonight min 2 → 1, and the min 3 → 2 steps on P11/P12/P13/P20/P04: NOT CHECKED (Smoobu API carries no user or reason; `get_user_logs` not called in this section).
- **Cleaning on P12 Booking.com stay:** Smoobu carries a £150 "Cleaning fee" element; `reservations.csv` `cleaning_gbp` is empty and PriceLabs shows 0. Whether the guest was charged it: NOT CHECKED.
- **STLY:** none for P01, P04, P05, P06, P14, P20 (pace UNKNOWN); P11 and P13 STLY incomplete; P02 blocked on purpose.
- **kpi_pack:** `forward_occ_30` covers 17 Dec–14 Jan (29 n, excludes tonight; P12 null). The pack mixes P12 views (forward is handback-aware; last 30, pace, pickup and profile are continuing). `pickup_7d` is gross. P03 is not in Smoobu. P04 `last365` is null. P08–P10 forward is null (handed back). P15–P19 are not mapped. `missing` lists market, comps and channel_checks as empty.
- **Smoobu pagination:** the full pull missed 1 record and duplicated 1 id (twentieth day); month pulls recovered it.
- **Revenue scope:** room only; Booking.com room revenue includes VAT. Lapsed/gap values are list prices, not lost revenue.
- **Tomorrow's roll, if nothing changes:** last 30 loses 16 Nov and gains 16 Dec (P04, P05, P13 booked); next 30 loses 16 Dec.
- **PriceLabs connector (live, read-only):** one call, `get_pms_reservations` (Smoobu, booked 15–16 Dec: 2 records, matching Smoobu). Everything else comes from `data/snapshots/2026-12-16/`, `2026-12-15/` and the live Smoobu GET pull.
