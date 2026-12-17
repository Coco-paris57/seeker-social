## Occupancy & performance

**Portfolio, last 30 nights (17 Nov–16 Dec 2026), 14 units with Smoobu history:** 166 n, £34,973.24, occupancy 39.5%, ADR £210.68, RevPAR £83.27 (source: `reports/2026-12-17/kpi_pack.json` `portfolio_last30`). Revenue is room only (Smoobu basePrice; cleaning excluded). The P12 cancellation touches future nights only, so it moves no last-30 or last-365 figure.
- **Why 170 n / £35,291.97 → 166 n / £34,973.24: window roll only.** Recomputed from the live Smoobu pull of 17 Dec 07:05Z.
  - 16 Nov leaves: −7 booked (P01 £152.13, P04 £109.42, P09 £102.71, P10 £105.96, P11 £229.29, P12 £177.07, P13 £155.68 = **£1,032.26**).
  - 16 Dec enters: +3 booked (P04 £109.39, Airbnb 16–20 Dec; P05 £493.69, Airbnb 15–21 Dec; P13 £110.44, Airbnb 15–22 Dec = **£713.52**). P06 (£251, min 1), P11 (£190), P14 (£565) and P20 (£249) lapsed unsold. P12 (£246) was open but is outside the handback-aware inventory.
  - 170 − 7 + 3 = **166**. £35,291.97 − £1,032.26 + £713.52 = £34,973.23; the pack has £34,973.24 (1p per-night rounding). Net −4 n / −£318.74.
  - By unit: P01, P09, P10, P11 and P12 each −1 n. P04 0 n (−£0.03). P05 +1 n (+£493.69, now 21 n / £10,830.35). P13 0 n (−£45.24). P06 and P20 unchanged (16 Nov and 16 Dec both unbooked). No night inside the window changed state or value.

**Last 365 nights (17 Dec 2025–16 Dec 2026):** 2,314 n, £433,554.94, occupancy 48.8%, ADR £187.36, RevPAR £91.37 (kpi_pack `portfolio_last365`; P04 excluded by the pack). On 16 Dec it was 2,315 n / £433,314.75.
- 16 Dec 2025 leaves: −3 n (P02 £108.27, P12 £141.78, P13 £113.88 = **£363.93**).
- 16 Dec 2026 enters: +2 n (P05 £493.69, P13 £110.44 = **£604.13**). P04's 16 Dec night is excluded with P04.
- 2,315 − 3 + 2 = **2,314**. £433,314.75 − £363.93 + £604.13 = £433,554.95; the pack has £433,554.94 (1p rounding). Net −1 n / +£240.20.
- Changed units (kpi_pack `last365`): P02 275 n / £35,883.27 (−1 / −£108.27); P05 241 / £92,899.96 (+1 / +£493.69); P12 287 / £56,191.51 (−1 / −£141.78); P13 311 / £48,780.09 (0 / −£3.44). Live pull: P04 43 n / £5,344.99 (pack null); live total including P04 is 2,357 n / £438,899.93.
- **The aged-out record is P02 Airbnb 13–16 Dec 2025 (3 n, £372.00), confirmed live.** Its nights (13–15 Dec 2025) had already left the 365-day window, so it moves no 365-day figure. It does move P02's booking profile (66 → 65 bookings) and is the only record that is in the live pull but not in `reservations.csv`, apart from the older Dec-2025-edge stays.

**Smoobu is the truth for everything forward.**
- Live GET `/api/reservations` (2025-10-01..2027-05-30, all pages plus month pulls) and GET `/api/rates` (25 Nov 2026–20 Feb 2027), pulled **17 Dec 07:05:42Z**. Guest, reference, party-size and id fields were dropped from the saved extract. Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ17/`.
- **Pagination fault, 21st day:** 919 rows, 918 unique. The month pulls recovered the same record as yesterday (P11 26–29 Jun 2026), which is outside every window. Total 919, same as 16 Dec: no record was created or removed.
- **Mapped rows: 737 live vs 727 in `data/snapshots/2026-12-17/reservations.csv`.** The 10 live-only rows are the older Dec-2025-edge stays plus the aged-out P11 (11–15 Dec 2025) and P02 (13–16 Dec 2025) records. All are outside every window. There is no csv-only row.
- **`reservations.csv` 16 → 17 Dec (728 → 727):** 0 new, 1 status change (P12 Booking.com 20–28 Dec, confirmed → cancelled), 1 aged out (P02 Airbnb 13–16 Dec 2025, £372.00). This matches the Dispatcher.
- Reservations and `/api/rates` agree on every unit-night in the next 60, in both P12 views (0 mismatches).

### The P12 cancellation (live Smoobu GET, cross-checked with PriceLabs)
- **Stay:** P12 Booking.com 20–28 Dec, 8 n. It was made 15 Dec 23:29 and is now `type: cancellation`.
- **When it was cancelled:**
  - Smoobu `modifiedAt` moved 15 Dec 23:30:41 → **17 Dec 05:37:57** (Smoobu clock).
  - PriceLabs `get_pms_reservations` (Smoobu, booked 15–17 Dec) shows `booking_status: cancelled`, **`cancelled_on` 2026-12-17T04:37:58Z**, which is 04:37 London time.
  - The one-hour difference suggests Smoobu stamps in CET. That is an inference, not verified.
  - The stay was cancelled about 29 hours after it was booked and 3 nights before arrival.
- **Whether any fee was kept:**
  - The Smoobu price elements are unchanged from the booking: basePrice £1,498.33, commission £247.25, `channelCustom` cleaning fee £150, VAT £249.72 (included in base). `price` is still £1,648.33 and `price-paid` is "No".
  - There is **no cancellation-fee or penalty element.** The diff against yesterday's record shows only `type` and `modifiedAt` changed.
  - PriceLabs still shows `rental_revenue` £1,248.61 and commission £247.25 on the cancelled record.
  - Smoobu therefore records no retained fee. Whether Booking.com charged the guest a fee (rate plan non-refundable or flexible): **NOT CHECKED** (extranet/WAF).
- **Treatment:**
  - **Handback-aware view:** the stay never counted (nights after the 13 Dec last night are not inventory), so the cancellation moves nothing.
  - **Continuing view:** −8 n / −£1,498.33 on the books, and P12 20–27 Dec is open again.
  - In 7-day pickup it counts as a cancellation in the window (continuing). The 18 Oct table loses the stay.
- **P12 now (Smoobu rates 17 Dec 07:05Z):** 17–27 Dec is one open 11-night run, available, £250 / £267 / £277 / £259 / £281 / £273 / £280 / £301 / £299 / £300 / £331 = **£3,118**. Min stay is 2 on 17–19 and 26–27 Dec and 3 on 20–25 Dec. The run ends at the 28 Dec–6 Jan stay.
  - The same 8 nights (20–27 Dec) now list at £2,324 in Smoobu and £2,208 in PriceLabs (`prices.csv`), against £1,498.33 paid by the cancelled stay.
  - Also open 6–15 Jan (10 n, £2,073).
- **Where P12 is on sale:** Smoobu shows every night above `available: 1`, so Smoobu offers it to every connected channel. PriceLabs `listing_data` (Dispatcher) shows the Smoobu listing at 0/30/15% (next 7/30/60) and the Vrbo copy at 43/57/28%: the Vrbo copy has not caught up with the cancellation. Whether P12 is actually bookable on Airbnb, Booking.com or Vrbo is **NOT CHECKED here** (channel section).
- **Sync:** Smoobu is £13–£16 above PriceLabs on every open 18–27 Dec night (for example 18 Dec 267 vs 253, 27 Dec 331 vs 315; `prices.csv`). This matches the Dispatcher's "not pushed since the price fell". The push log was not read here.

### Forward occupancy (Smoobu, handback-aware per policy)
**Window roll:** next 30 is now 17 Dec–15 Jan and next 60 is 17 Dec–14 Feb. **16 Dec leaves both windows; 15 Jan enters the 30 and 14 Feb enters the 60.**

| View | Next 30 (17 Dec–15 Jan) | 16 Dec (16 Dec–14 Jan) | Next 60 (17 Dec–14 Feb) | 16 Dec (16 Dec–13 Feb) |
|---|---|---|---|---|
| **Handback-aware** | **100/198 = 50.5%, £27,023.90** | 101/199 = 50.8%, £27,381.86 | **121/378 = 32.0%, £31,872.19** | 124/379 = 32.7%, £32,585.72 |
| Continuing (P12 after 13 Dec counted) | **109/228 = 47.8%, £28,876.97** | 118/229 = 51.5%, £30,733.26 | **130/438 = 29.7%, £33,725.26** | 141/439 = 32.1%, £35,937.12 |

**Excluded:** policy blocks P02, P03 and P07 fully, and P06 from 4 Jan only. Handed back: P08, P09 and P10 fully; P12 after 13 Dec (handback-aware view only); P01 after 20 Dec (blocked to 20 Dec, so no inventory).

**Reconciliation (window roll plus the cancellation; no other night changed state or value):**
- **16 Dec leaves (both views):** 3 booked (P04 £109.39, P05 £493.69, P13 £110.44 = £713.52) and 4 open (P06, P11, P14, P20, all lapsed). The continuing view adds P12 open (£246).
- **15 Jan enters the 30:** P05 booked (£213.08, 12–21 Jan stay) and P20 booked (£142.48, 8–16 Jan stay), plus 4 open (P04, P11, P13, P14; P06 blocked). The continuing view adds P12 open.
- **14 Feb enters the 60:** 0 booked; 6 open (7 continuing).
- **Handback-aware next 30:** 101 − 3 + 2 = **100**; inventory 199 − 7 + 6 = **198**; £27,381.86 − £713.52 + £355.56 = **£27,023.90** (exact). Net −1 n / −£357.96, all roll. The cancellation moves nothing in this view.
- **Handback-aware next 60:** 124 − 3 = **121**; inventory 379 − 7 + 6 = **378**; £32,585.72 − £713.52 = £31,872.20; the live figure is £31,872.19 (1p rounding). Net −3 n / −£713.53, all roll.
- **Continuing next 30:** 118 − 3 + 2 − 8 (cancellation) = **109**; inventory 229 − 8 + 7 = **228**; £30,733.26 − £713.52 + £355.56 − £1,498.33 = **£28,876.97** (exact). Net −9 n / −£1,856.29: roll −1 / −£357.96, cancellation −8 / −£1,498.33.
- **Continuing next 60:** 141 − 3 − 8 = **130**; inventory 439 − 8 + 7 = **438**; £35,937.12 − £713.52 − £1,498.33 = £33,725.27; live £33,725.26 (1p). Net −11 n / −£2,211.86: roll −3 / −£713.53, cancellation −8 / −£1,498.33.
- **Continuing − handback-aware is P12 only:** +9 booked / +30 inventory / +£1,853.07 (next 30); +9 / +60 / +£1,853.07 (next 60). Both are the P12 28 Dec–6 Jan stay. Yesterday it was +17 booked / £3,351.40.
- kpi_pack `forward_occ_30` runs 18 Dec–15 Jan (29 nights, the price-file span) and leaves out tonight (for example P20 0.759 = 22/29; P12 null). The Smoobu 17 Dec–15 Jan figures are used here.

| Ref | Next 30 booked / revenue | Next 60 booked | Next 60 occ | Next 60 revenue | Δ next 30 vs 16 Dec |
|---|---|---|---|---|---|
| P01 | 0/0 (blocked to 20 Dec, then handed back) | 0/0 | — | £0 | — |
| P04 | 14/30 = 46.7% / £1,749.93 | 14/60 | 23.3% | £1,749.93 | −1 / −£109.40 (16 Dec booked left; 15 Jan open entered) |
| P05 | 20/30 = 66.7% / £10,543.76 | 34/60 | 56.7% | £14,416.69 | 0 n / −£280.61 (16 Dec £493.69 left; 15 Jan £213.08 entered) |
| P06 | 15/18 = 83.3% / £3,858.60 | 15/18 | 83.3% | £3,858.60 (block from 4 Jan) | 0 booked; inventory −1 (16 Dec open lapsed; 15 Jan blocked) |
| P11 | 12/30 = 40.0% / £3,341.05 | 12/60 | 20.0% | £3,341.05 | 0 |
| P12 | no inventory (continuing **9/30 = 30.0% / £1,853.07**) | 0/0 (9/60) | — (15.0%) | £0 (£1,853.07) | continuing **−8 / −£1,498.33 (cancellation)** |
| P13 | **17/30 = 56.7%** / £3,158.94 | 17/60 | 28.3% | £3,158.94 | −1 / −£110.43 (16 Dec booked left; 15 Jan open) |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 | — |
| P20 | 22/30 = 73.3% / £4,371.62 | 29/60 | 48.3% | £5,346.98 | +1 / +£142.48 (16 Dec open lapsed; 15 Jan booked entered) |
| **Total** | **100/198 = 50.5% / £27,023.90** (cont. 109/228 = 47.8% / £28,876.97) | **121/378** (130/438) | **32.0%** (29.7%) | **£31,872.19** (£33,725.26) | −1 / −£357.96 (cont. −9 / −£1,856.29) |

### Unit checks requested (Smoobu since 16 Dec 07:06Z)
- **Whole account: 0 records created, 0 removed, 1 changed (the P12 cancellation).** The only `modifiedAt` after 16 Dec 07:06 is that record.
- **`/api/rates` availability and min-stay changes (17 Dec–11 Feb, all Smoobu ids):**
  - **P12 20–27 Dec closed → open** (the cancellation). Min stay is unchanged at 3/3/3/3/3/3/2/2.
  - **EW13 20–23 Dec min 3 → 2** (matches the PriceLabs change the Dispatcher reported).
  - **EW19 18–20 Dec is still min 3 in Smoobu**, although the Dispatcher reports PriceLabs at 2. This is consistent with EW19 not being pushed since 16 Dec 07:57Z (inference).
  - Nothing else changed: there are no other availability or min-stay changes on any mapped unit, and no block was added or removed.
- **P12 (handback day 14):** see the cancellation section above. It is open 17–27 Dec (£3,118, 11 n) and 6–15 Jan. The only booked nights in the next 60 are 28 Dec–5 Jan (the 28 Dec–6 Jan stay, £1,853.07).
- **P06:** no record change. **16 Dec (£251, min 1) lapsed unsold.** The Booking.com 17–24 Dec stay arrives today. Still open 24–26 Dec (£359 / £387 / £406 = £1,152, min 3/2/2, exact-only). The block from **4 Jan** is unchanged. Next 30 is 15/18 = 83.3%.
- **P11:** no record change. **Darts nights: 16 Dec (£190) lapsed unsold. Tonight 17 Dec (£200) and 18 Dec (£236) are still open, min 2** (a 2-night run before the 19 Dec arrival, exact-only; 18 Dec £233 → £236). Next 30 is 12/30 = 40.0%.
- **P20:** no record change. 16 Dec (£249) lapsed. Tonight and 18 Dec are open (£272 / £311, min 2, 2-night run before 19 Dec). Also open 26 Dec (£518, min 1) and 3–7 Jan (£1,157). Next 30 is 22/30 = 73.3%.
- **P04:** no record change. Booked tonight (Airbnb 16–20 Dec). Open 20–23 Dec (£662, min 2) and 4–15 Jan (12 n, £1,517, min 3; Smoobu prices 4 Jan £128 down to 7 Jan £122). Next 30 is 14/30 = 46.7%. Whether the 1455 Barking duplicate sold P04's booked nights: NOT CHECKED here (channel section).
- **P05:** no record change. Tonight booked (Airbnb 15–21 Dec). Open 21 Dec (£1,994, min 1), 29 Dec (£2,593, min 1, up from £2,427) and 4–11 Jan (8 n, £3,395). Next 30 is 20/30 = 66.7%.
- **P13:** no record change. Both twins are closed tonight (Airbnb 15–22 Dec stay). Open from 3 Jan (13 n in the next 30, £2,121 on each twin). Next 30 is **17/30 = 56.7%**, down from 60.0% as the booked 16 Dec night left.

### Nights that lapsed unsold
- **16 Dec: 4 mapped unit-nights (handback-aware):** P06 £251 (min 1), P11 £190 (min 2, darts), P14 £565 (min 3) and P20 £249 (min 2) = **£1,255 list** (Smoobu prices at 16 Dec 07:06Z; not lost revenue). The continuing view adds P12 £246 (min 2) = £1,501. Booked: P04, P05, P13.
  - Unmapped: **EW13 16 Dec (£400, min 1) lapsed: no EW13 record was created, so it was not sold.** EW19 16 Dec (£202, min 3) lapsed. Scott Ellis was blocked.
- **Tonight (17 Dec), open at 07:05Z: 3 mapped unit-nights (handback-aware):** P11 £200 (min 2), P14 £565 (min 3) and P20 £272 (min 2) = **£1,037 list**. The continuing view adds **P12 £250 (min 2)** = £1,287. P04, P05, P06 and P13 are booked.
  - Unmapped: Scott Ellis open (£362, min 3; the blocked-channel stay ended with the 17 Dec departure). EW13 is booked (Airbnb 17–20 Dec). EW19 is open (£170, min 3, down from £210).

### 7-day pickup, net of cancellations
- **Window:** bookings made 11–17 Dec to 07:05Z (Smoobu `created-at`; same window as kpi_pack `pickup_7d`), cancellations by `modifiedAt`, mapped units only.
- **Gross made: 3 bookings / 23 n / £3,411.23. Cancelled in window: 1 / 8 n / £1,498.33 (P12, cancelled 17 Dec).**
- **Net (continuing): +15 n / +£1,912.90** (16 Dec +23 / +£3,411.23). **Net (handback-aware): +15 n / +£1,912.90, unchanged**, because the P12 stay never counted.
  - P13 Airbnb 15–22 Dec, 7 n / £773.06 (made 13 Dec).
  - P20 Airbnb 8–16 Jan, 8 n / £1,139.84 (made 15 Dec).
  - P12 Booking.com 20–28 Dec, 8 n / £1,498.33 (made 15 Dec, cancelled 17 Dec): net 0.
- **Change from 16 Dec:** continuing −8 n / −£1,498.33 (the cancellation). Nothing left the window (no mapped booking was made on 10 Dec). No booking was made on 16 Dec or 17 Dec to 07:05Z.
- kpi_pack `pickup_7d` counts confirmed bookings only and agrees with this: P13 1 / 7 / £773.06; P20 1 / 8 / £1,139.84; P12 now 0 (1 / 8 / £1,498.33 on 16 Dec); every other unit 0.
- **Tomorrow (window 12–18 Dec), if no new booking:** unchanged at +15 n / +£1,912.90 in both views.
- **Unmapped (not in portfolio), made 11–17 Dec:** EW13 +3 n / +£478.08 room (made 12 Dec). Scott Ellis 0: the 3–24 Jan stay (made 10 Dec) left the window. EW19 0.

| Ref | Made 11–17 Dec (n / £) | Cancelled in window | Net n / £ | 16 Dec net |
|---|---|---|---|---|
| P12 | 8 / £1,498.33 (20–28 Dec) | **8 / £1,498.33 (17 Dec)** | **0** (continuing and handback-aware) | +8 / +£1,498.33 continuing |
| P13 | 7 / £773.06 (15–22 Dec) | — | +7 / +£773.06 | +7 / +£773.06 |
| P20 | 8 / £1,139.84 (8–16 Jan) | — | +8 / +£1,139.84 | +8 / +£1,139.84 |
| Others | 0 | — | 0 | 0 |

### Pace vs STLY (kpi_pack, window 17 Dec–15 Jan / –16 Mar)
- **P01, P04, P05, P06, P14, P20: UNKNOWN: no STLY** (their earliest Smoobu bookings are P05 16 Feb 2026, P14 27 Apr, P06 28 Apr, P01 17 May, P20 10 Oct and P04 20 Oct 2026).
- **P12 (continuing), `pace_30`:** 9 n / £1,853.07 vs 22 n / £4,382.24 = **−13 n / −£2,529.17 / −57.7%** (16 Dec −6 / −£1,172.62 / −25.9%).
  - OTB −8 n / −£1,498.33 (cancellation).
  - STLY lost 16 Dec 2025 (£141.78). 15 Jan 2026 entered with no STLY booking.
- **P12 (continuing), `pace_90`:** 9 / £1,853.07 vs 44 / £7,436.20 = **−35 n / −£5,583.13 / −75.1%** (16 Dec −28 / −55.8%). Handback-aware: n/a (no inventory).
- **P13 `pace_30`:** 17 n / £3,158.94 vs 13 n / £2,117.03 = **+4 n / +£1,041.91 / +49.2%** (16 Dec +5 / +54.6%).
  - OTB lost 16 Dec (£110.44).
  - STLY lost 16 Dec 2025 (£113.88) and gained 15 Jan 2026 (£115.84).
- **P13 `pace_90`:** 17 / £3,158.94 vs 16 / £2,464.55 = **+1 n / +£694.39 / +28.2%**. STLY is incomplete (first booking 11 Dec 2025), so it is not used to classify.
- **P11:** unchanged. `pace_30` is 12 / £3,341.05 vs 14 / £2,772.80 = −2 n / +20.5%. `pace_90` is 12 vs 21 / £3,959.48 = −9 n / −15.6%. STLY is incomplete, so it is not used.
- **P05:** OTB (no STLY) 20 n / £10,543.76 (30) and 34 / £14,416.69 (90). **P20:** 22 / £4,371.62 (30).
- **P02:** STLY 11 n / £1,257.11 (30) and 40 / £4,182.93 (90); both lost 16 Dec 2025 (£108.27). P02 is blocked on purpose and not assessed.

### 18 Oct base rises: running effect, recomputed per unit
**Method unchanged:** stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp` from the 17 Dec live pull; cumulative.
- **Raised group (P01, P05, P06, P09, P11, P12), continuing: +82 n / +£19,791.98** (16 Dec +90 / +£21,290.31). Made 43 / 190 n / £41,380.79; cancelled **20** / 108 n / £21,588.81 (16 Dec 19 / 100 / £20,090.48).
  - **The only change is P12's cancellation (−8 n / −£1,498.33).** It undoes the stay added yesterday, so the continuing total returns exactly to its 15 Dec value.
  - Handback-aware raised group: +72 n / +£17,749.88, unchanged.
- **Like-for-like** (excludes the 7 P06 reopened-night stays, 34 n / £7,955.67): **handback-aware +38 n / +£9,794.21 (unchanged); continuing +48 n / +£11,836.31** (16 Dec +56 / +£13,334.64).
- No other raised-group booking was made, changed or cancelled since 16 Dec 07:06Z.

| Unit | Net since 18 Oct (17 Dec) | What changed vs 16 Dec |
|---|---|---|
| P01 | 0 / £0 | none |
| P05 | +27 / +£8,580.95 | none; still no stay made at the 580 base |
| P06 | +40 / +£9,301.44 (lfl +6 / +£1,345.77) | none (block still from 4 Jan) |
| P09 | −3 / −£244.70 | none (handed back) |
| P11 | −3 / −£1,527.55 | none |
| P12 | **continuing +21 / +£3,681.84** (made 13 / 67 n / £13,477.03; cancelled 9 / 46 n / £9,795.19); handback-aware +11 / +£1,639.74 | **−8 / −£1,498.33 continuing** (Booking.com 20–28 Dec cancelled 17 Dec); handback-aware unchanged |

- **Comparison, all unchanged:** P04 +57 / +£7,094.93 (+£4,607.53 with import stays without basePrice at £0). P13 +31 / +£4,992.51. Unraised group (P02, P08, P10, P14, P20) +70 / +£12,699.57 (P20 +61 / +£11,497.97).

### Per-property table
Sources and windows for the columns below:
- Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (17 Nov–16 Dec).
- Fwd occ30: Smoobu 17 Dec 07:05Z, 17 Dec–15 Jan, non-blocked nights, handback-aware (kpi_pack `market_occ_30` in brackets).
- Pace30: kpi_pack `pace_30` (P12 continuing).
- Pickup: made 11–17 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 43.3% | £152.13 | £65.92 | no inventory (32%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (40%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (47%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 70.0%† | £130.68† | £91.47† | **46.7% 14/30** (24%) | UNKNOWN: no STLY | 0 | **Soft** |
| P05 | St John's Wood | 70.0% | £515.73 | £361.01 | 66.7% 20/30 (43%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 63.3% | £215.64 | £136.57 | 83.3% 15/18 non-blocked (41%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (25%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 0.0% | UNKNOWN: 0 n | £0.00 | handed back (42%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 33.3% | £102.71 | £34.24 | handed back (34%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 6.7% | £105.96 | £7.06 | handed back (30%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £166.09 | £94.12 | **40.0% 12/30** (38%) | −2 n / +£568.25 / +20.5% (STLY incomplete; not used) | 0 | **Soft** |
| P12 | Mile End | 63.3% | £207.61 | £131.48 | **no inventory after handback; continuing 30.0% 9/30** (35%) | continuing −13 n / −£2,529.17 / −57.7% | 0 (continuing: +8 made, −8 cancelled) | **Not classified: handed back (handback-aware) / Soft (continuing)** |
| P13 | Shepherd's Bush (one flat) | 73.3% | £133.61 | £97.98 | **56.7% 17/30** (35%) | +4 n / +£1,041.91 / +49.2% (STLY incomplete; not used) | +7 / +£773.06 | **Soft** (was Unclassifiable) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (34%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 73.3% | £198.97 | £145.91 | 73.3% 22/30 (32%); next 60 48.3% | UNKNOWN: no STLY | +8 / +£1,139.84 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases: import-batch stays carry the Smoobu `price`.

**Classes (handback-aware):** Compressed 0; On track 0; Soft 4 (P04, P11, P13, P14); Unclassifiable 9 (P01, P05, P06, P15–P19, P20); Not classified 7 (P02, P03, P07, P08, P09, P10, P12).
- **Change vs 16 Dec: P13 Unclassifiable → Soft.** Forward occupancy fell from 60.0% (18/30) to 56.7% (17/30) because its booked 16 Dec night left the window and 15 Jan entered open. Its pace is +49.2% vs an incomplete STLY, which is not used, so Soft rests on the occupancy test alone.
- P12 continuing is still Soft, now deeper: 56.7% → 30.0% and −25.9% → −57.7% vs STLY.
- P06 moved 78.9% → 83.3% (inventory only; it stays below 85%).

**Booking profile** (kpi_pack, confirmed, last 365):
- **P12:** now 73 bookings (74), median lead 29 d, LOS 4, Booking.com 89.3% / Airbnb 10.7% (89.5 / 10.5): the cancelled stay was removed.
- **P02:** now 65 bookings (66), lead 38 d, LOS 4, Airbnb 54.9% / Booking.com 41.8% / Direct 3.3% (55.4 / 41.3 / 3.3): the 13–16 Dec 2025 record aged out.
- Others as on 16 Dec (for example P05 64 / 44 d / 4 n / Airbnb 100%; P11 73 / 26 d / 4 n / Booking.com 55.1%; P13 87 / 21 d / 3 n / Booking.com 51.4%, Airbnb 47.8%; P20 13 / 9 d / 7 n / Airbnb 100%).

### Orphan gaps, next 60 (Smoobu `/api/rates` 17 Dec 07:05Z; P13 read as one calendar)
- **Mapped units: 0 orphan nights between two bookings, both P12 views** (16 Dec also 0).
- **The cancellation creates no orphan.** P12 17–27 Dec is an 11-night run before the 28 Dec arrival, min 2–3, and sellable in many combinations.
- **2-night runs before an arrival, exact-only at min 2:** P11 17–18 Dec (£436) and P20 17–18 Dec (£583). Tonight is the first night of both.
- Single bookable nights (min 1): P05 21 Dec (£1,994), P05 29 Dec (£2,593) and P20 26 Dec (£518).
- Other exact-only runs: P06 24–26 Dec (min 3/2/2) and P05 2–5 Feb.
- **Unmapped: EW13 16 Dec lapsed (not sold).** EW13 is now booked 17–20 Dec and open from 20 Dec at min 2.

### Gaps to fill (open nights next 30, 17 Dec–15 Jan, Smoobu 17 Dec 07:05Z): 98 handback-aware (119 continuing)
- **P14 (30):** every night £565 (special setup; numbers only).
- **P11 (18):** 17–18 Dec (£436, min 2, darts); 23–25 Dec (£706, min 2); 3–15 Jan (13 n, £1,957).
- **P04 (16):** 20–23 Dec (£662, min 2); 4–15 Jan (12 n, £1,517, min 3).
- **P13 (13):** 3–15 Jan (13 n, £2,121 on each twin, min 2/3).
- **P05 (10):** 21 Dec (£1,994); 29 Dec (£2,593); 4–11 Jan (8 n, £3,395).
- **P20 (8):** 17–18 Dec (£583, min 2); 26 Dec (£518, min 1); 3–7 Jan (£1,157).
- **P06 (3):** 24–26 Dec (£1,152, exact-only).
- **P12:** 0 handback-aware. The continuing view adds 21: **17–27 Dec (11 n, £3,118, reopened by the cancellation)** and 6–15 Jan (10 n, £2,073).
- **Check:** 30 + 18 + 16 + 13 + 10 + 8 + 3 = **98 = 198 − 100**; 98 + 21 = **119 = 228 − 109**. Values are Smoobu list prices, not lost revenue.

### Scott Ellis (3588993), EW13 (3593000), EW19 (3593001): unmapped, NOT in portfolio KPIs
- **No Smoobu record created, changed or cancelled since 16 Dec 07:06Z** on any of the three (latest `modifiedAt` is still 12 Dec 04:22). Record counts are unchanged: Scott Ellis 4 (3 confirmed + 1 cancelled), EW13 3, EW19 2 (non-block).
- Rates: EW13 20–23 Dec min 3 → 2. There is no other availability or min-stay change. Prices moved (for example Scott Ellis 17 Dec £377 → £362, 28 Dec £655 → £688; EW19 17 Dec £210 → £170).
- **Scott Ellis:** next 30 (17 Dec–15 Jan) **21 booked / 0 blocked / 9 open = 70.0%, £5,032.70** (16 Dec 20/1/9 = 69.0%, £4,850.38). The blocked 16 Dec left and 15 Jan entered booked (+£182.32, Booking.com 3–24 Jan stay: room £3,828.68 incl. VAT, cleaning £150, total £3,978.68, £182.32/n). Next 60 is 29/0/31 = 48.3%, £6,491.24. Open tonight (£362, min 3) to 20 Dec and 29 Dec–2 Jan.
- **EW13:** next 30 **8/0/22 = 26.7%, £1,362.24**, unchanged: 16 Dec (open, £400 min 1) **lapsed unsold** and left; 15 Jan entered open. The Airbnb 17–20 Dec stay arrives today. Next 60 is 8/0/52 = 13.3%.
- **EW19:** next 30 **8/0/22 = 26.7%, £1,333.08**, unchanged: 16 Dec (£202) lapsed; 15 Jan entered open. Tonight open (£170, min 3). Next 60 is 8/0/52 = 13.3%. **Smoobu still min 3 on 18–20 Dec** (PriceLabs 2, per Dispatcher; EW19 not pushed since 16 Dec 07:57Z).

### Notes for Corentin (confirm or revert, not new proposals)
1. **P12 (handback day 14):** the only post-handback sale (Booking.com 20–28 Dec, £1,498.33) was cancelled 17 Dec 04:37Z. Smoobu still has no handback block, and 17–27 Dec plus 6 Jan onward are on sale again: 17–27 Dec lists at £3,118 in Smoobu, above the PriceLabs prices because PriceLabs has not pushed. Confirm whether P12 is still under management. If not, the open nights are still for sale.
2. Carried: P05 base 580, and P06 24–26 Dec exact-only.

Data gaps:
- **P12 cancellation:** the reason, who cancelled, and whether Booking.com kept a fee are NOT CHECKED. Smoobu shows no fee element; the rate plan (non-refundable or flexible) is not visible in Smoobu (extranet/WAF). The CET offset between Smoobu `modifiedAt` and PriceLabs `cancelled_on` is inferred.
- **P12 channel visibility:** whether 17–27 Dec is live on Airbnb / Booking.com / Vrbo is NOT CHECKED here (channel section). The PriceLabs Vrbo copy still shows 57% next 30 (Dispatcher).
- **Authors:** the EW13 min-stay 3 → 2 and the EW13/EW19 floor 165 → 150 are NOT CHECKED here (`get_user_logs` not called in this section).
- **STLY:** none for P01, P04, P05, P06, P14 and P20 (pace UNKNOWN). P11 and P13 STLY is incomplete. P02 is blocked on purpose.
- **kpi_pack:** `forward_occ_30` covers 18 Dec–15 Jan (29 n, excludes tonight; P12 null). The pack mixes P12 views (forward is handback-aware; last 30, pace and profile are continuing). `pickup_7d` counts confirmed bookings only (no cancellation netting). P03 is not in Smoobu. P04 `last365` is null. P08–P10 forward is null (handed back). P15–P19 are not mapped. `missing` lists market, comps and channel_checks as empty.
- **Smoobu pagination:** the full pull missed 1 record and duplicated 1 id (21st day); the month pulls recovered it.
- **Revenue scope:** room only; Booking.com room revenue includes VAT. Lapsed and gap values are list prices, not lost revenue.
- **Tomorrow's roll, if nothing changes:** last 30 loses 17 Nov and gains 17 Dec (P04, P05, P06, P13 booked; P11, P14, P20 open; P12 open, continuing only). Next 30 loses 17 Dec.
- **PriceLabs connector (live, read-only):** one call, `get_pms_reservations` (Smoobu, booked 15–17 Dec: 2 records, the cancelled P12 stay and the P20 stay, matching Smoobu). Everything else comes from `data/snapshots/2026-12-17/`, `reports/2026-12-17/kpi_pack.json`, yesterday's files and the live Smoobu GET pull.
