## Occupancy & performance

**Portfolio, last 30 nights (30 Oct–28 Nov 2026), the 14 units with Smoobu history:** 220 n, £40,766.79, occupancy 52.4%, ADR £185.30, RevPAR £97.06 (`reports/2026-11-29/kpi_pack.json` `portfolio_last30`). Room revenue only (Smoobu basePrice; cleaning excluded).
- Yesterday (29 Oct–27 Nov) it was 221 n / £40,195.45.
  - 29 Oct leaves: −9 booked (P01 £162.31, P04 £120.65, P06 £177.83, P08 £131.25, P10 £105.96, P11 £188.46, P12 £108.69, P13 £127.66, P20 £176.64 = £1,299.45).
  - 28 Nov enters: +8 booked (P01 £152.13, P04 £150.99, P05 £621.47, P06 £201.96, P11 £179.58, P12 £217.80, P13 £172.63, P20 £174.27 = £1,870.83). **P14 28 Nov lapsed unsold.**
  - 221 − 9 + 8 = 220. £40,195.45 − £1,299.45 + £1,870.83 = £40,766.83 against the pack's £40,766.79 (4p per-night rounding). Per-night figures from `data/snapshots/2026-11-29/reservations.csv`.

**Last 365 nights (29 Nov 2025–28 Nov 2026):** 2,280 n, £422,965.98, occupancy 48.1%, ADR £185.51, RevPAR £89.14 (kpi_pack `portfolio_last365`). Yesterday 2,274 n / £421,418.01.
- 28 Nov 2025 leaves −1 (P12 £171.84). 28 Nov 2026 enters +7, because P04 is excluded from last365 (£1,870.83 − £150.99 = £1,719.84). 2,274 − 1 + 7 = 2,280; £421,418.01 − £171.84 + £1,719.84 = £422,966.01 (3p rounding).
- Most units' Smoobu history starts in 2026, so this understates a full year. P04 is excluded (last365 null).

**Booked next 30 (29 Nov–28 Dec): 105 of 209 non-blocked nights = 50.2%, £27,749.14 room revenue on the books.** Yesterday 110/213 = 51.6%, £28,347.23.
**Booked next 60 (29 Nov–27 Jan): 131/389 = 33.7%, £35,698.27.** Yesterday 141/371 = 38.0%, £37,868.37.
- **Source:** live Smoobu GET `/api/reservations` (guest and reference fields dropped) and GET `/api/rates`, pulled 29 Nov 07:19:42Z. Scratch copies and scripts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ29/` (`smoobu_res.json`, `smoobu_rates.json`, `pull.py`, `an.py`, `recon.py`, `diff.py`, `gaps.py`, `pick_rise.py`).
  - **Pagination fault, third day running:** the full pull returned 867 rows / 866 unique ids. Month-by-month pulls recovered 1 in-window record the full pull missed (P11 3–5 Jul 2026, the same record as yesterday). 15 recovered records ended before the window and were discarded.
  - After recovery, the **725 reservation rows on mapped units** (incl. cancellations, excl. blocks) match `data/snapshots/2026-11-29/reservations.csv` row for row (ref, dates, status, amount). This agrees with the Dispatcher's 725. The 2 Scott Ellis Gardens stays (unmapped) are reported separately.
  - Reservations and `/api/rates` agree on every unit-night in the next 60: 0 mismatches. P13 read as one calendar (both twins). Scott Ellis not counted.
- **Excluded:** P02, P03, P07 (blocked on purpose, policy). Handbacks (policy `handbacks`): P08, P09, P10 fully out; **P12 after 13 Dec**; P01 after 20 Dec. Blocks: P01 30 Nov–20 Dec; P06 from 13 Dec; **P05 29 Nov (new, see below)**. **The P11 block from 5 Jan 2027 is gone** (see below).
- **Reconciling next 30 (110/213 → 105/209):**
  - 28 Nov leaves: −8 booked (£1,870.83, list above), −9 inventory (P14 was open).
  - **P13 Booking.com 7–10 Dec cancelled: −3 booked, −£485.20** (£161.73/n). The nights stay in inventory (now open on both twins).
  - **P11 Booking.com 5–8 Dec (3 n, £656.07, £218.69/n) cancelled and 4–8 Dec (4 n, £841.99, £210.50/n) booked: +1 booked (4 Dec), +£185.92.** 5–7 Dec stay booked, at £8.19/n less.
  - **P05 29 Nov: open → blocked** ("Blocked channel", created 28 Nov 19:29): −1 inventory.
  - 28 Dec enters: +5 booked (P04 £134.59, P05 £646.85, P11 £280.61, P13 £252.29, P20 £257.68 = £1,572.02), +6 inventory (P14 open).
  - Night-by-night diff of 29 Nov–27 Dec against yesterday's pull: only P05 29 Nov, P11 4–7 Dec and P13 7–9 Dec changed.
  - 110 − 8 − 3 + 1 + 5 = **105**; 213 − 9 − 1 + 6 = **209**. £28,347.23 − £1,870.83 − £485.20 + £185.92 + £1,572.02 = **£27,749.14** (exact).
- **Reconciling next 60 (141/371 → 131/389):**
  - 28 Nov leaves −8 booked / −9 inventory / −£1,870.83. P13 cancellation −3 / −£485.20. P11 rebooking +1 / +£185.92. P05 29 Nov block −1 inventory.
  - **P11 5–26 Jan: blocked → open, +22 inventory.** The P11 "Blocked channel" 5 Jan 2027–31 Jul 2029 (created 22 Nov 12:18) was cancelled on 28 Nov 21:54:06 (Smoobu `modifiedAt`).
  - 27 Jan enters: 0 booked / +6 open (P04, P05, P11, P13, P14, P20).
  - 141 − 8 − 3 + 1 = **131**; 371 − 9 − 1 + 22 + 6 = **389**; £37,868.37 − £1,870.83 − £485.20 + £185.92 = £35,698.26 against £35,698.27 (1p per-night rounding).
  - **The next-60 rate fell from 38.0% to 33.7% mainly because 22 P11 January nights came back into inventory unsold.** On yesterday's inventory basis it would be 131/367 = 35.7%.
- PriceLabs `forward_occ_30` in kpi_pack (P01 0.0%, P04 34.5%, P05 72.4%, P06 31.0%, P11 55.2%, P12 21.4%, P13 55.2%, P20 79.3%) uses a 30 Nov start and a different denominator (blocked and handback nights stay in it). Smoobu is the truth.

### What changed overnight (28 Nov 07:19Z → 29 Nov 07:19Z)
- **Reservation rows on mapped units: 725** (724 + 1 new id). **1 new booking (a rebooking), 2 cancellations, 1 commission change, 1 modification with no visible change. Blocks: 1 created (P05), 1 removed (P11); Scott Ellis blocks changed (below).**
- **CANCELLED: P13 Shepherd's Bush, Booking.com, 7–10 Dec (3 n), made 7 Nov 13:20, cancelled 28 Nov 09:23:03 (`modifiedAt`), on Smoobu 3064856.**
  - Room £485.20 = **£161.73/n**; commission £127.04 (Dispatcher figures verified against Smoobu priceElements).
  - **Both twin calendars reopened:** 3064856 £193 / £188 / £189 = £570, min 2; 3090701 £176 / £172 / £172 = £520, min 2 (Smoobu `/api/rates` 29 Nov 07:19Z). 28 Nov readings (£217 / £215 / £209 on 3064856, £209 / £207 / £202 on 3090701) were booked-night values, not sale prices.
  - The lost room revenue (£485.20) is 85.1% of today's 3064856 price for the same nights (£570).
  - **Registered in PriceLabs:** `raw/prices_3064856.json` and `raw/prices_3090701.json` (refreshed 06:52:28Z 29 Nov) show 7–9 Dec available, no booking status.
  - P13 is the 18 Oct comparison group; the booking was made after the rise, so it comes off the comparison figure (below).
- **REBOOKED: P11 Camden, Booking.com.** Smoobu holds two records:
  - **5–8 Dec (3 n), made 27 Oct 18:16, cancelled 28 Nov 19:23:58.** Room £656.07 = £218.69/n; commission £144.91.
  - **4–8 Dec (4 n), made 28 Nov 23:28 (Smoobu type "modification of booking"; lead 6 d).** Room **£841.99 = £210.50/n**; commission £178.38; total £990.99 = room + £149 channel fee element.
  - **Net +1 n / +£185.92.** Per night it is 3.7% below the cancelled stay. Whether it is the same guest is not checked, by design.
  - **Paid vs Smoobu:**
    - **Smoobu 28 Nov 07:19Z, 4–7 Dec: £293 / £302 / £246 / £250 = £1,091 (Dispatcher figures verified) → paid £77.18 per £100.** Only 4 Dec was on sale at that time; 5–7 Dec were booked-night values from the old stay.
    - Smoobu now shows £292 / £298 / £243 / £245 = £1,078 on the booked nights (→ £78.11 per £100). This is a post-sale value.
    - PriceLabs `booked_price` 4–7 Dec (`raw/prices_3064196.json`, refreshed 07:07:49Z 29 Nov): £262 / £270 / £220 / £224 = £976 → £86.27 per £100.
    - **Did the +15% Booking.com markup show? NOT CHECKED.** On the 28 Nov Smoobu reading, Standard at ×1.15 would be ceil'd £337 / £348 / £283 / £288 = £1,256. Paid is 67.0% of that. A 4-night stay gets no weekly discount, so per policy the remaining ~33% gap sits with the stacked Booking.com promotions and/or the rate plan (Non-refundable −10%). Which plan was booked and the Smoobu price at 23:28Z are NOT CHECKED: there is no reading between 07:19Z 28 Nov and 07:19Z 29 Nov, and P11 was pushed at 18:25Z on 28 Nov.
    - PriceLabs registered the booking: 4 Dec `Booked (Check-In)`, `booked_date` 2026-11-28, ADR £175.42. £175.42 = (£841.99 − £140.33)/4, where £140.33 is a second channelCustom element equal to exactly 1/6 of the room (consistent with VAT at 20% included in the room; the meaning is NOT CHECKED). The cancelled stays carry the same 1/6 element (£109.34 on £656.07; £80.87 on £485.20).
  - **8 Dec orphan (t-p11-8dec-orphan): not closed.** The new stay still departs 8 Dec and the next stay arrives 9 Dec. 8 Dec is open at **£292, min 1**: a sellable single night, so it is no longer an orphan by the min-stay definition. It is still unsold.
- **CHANGED: P06 Marylebone, Airbnb, 8–12 Dec (modified 28 Nov 18:36:34).** Room £948.60 unchanged. An **"Additional Guest Fee" of £80** was added (total £1,077.60 → £1,157.60). Commission £167.03 → £179.43 is **15.50% of £1,157.60 (room £948.60 + cleaning £129 + extra-guest fee £80)**, the same 15.50% rate as before (£167.03 / £1,077.60). So it is an Airbnb fee recalculation from the added fee, not a new rate. The room revenue in all figures here is unchanged.
- **Modified with no change to dates, amount or status:** P05 30 Dec–4 Jan Airbnb (28 Nov 10:10:57). Which field changed: UNKNOWN (only `modifiedAt` differs in the stored fields).
- **Blocks:**
  - **P05 29 Nov 2026 (1 night), "Blocked channel", created 28 Nov 19:29.** P05 is not a policy intentional-block unit. This turns 30 Nov–2 Dec into an exact 3-night run at min 3. Who set it and why: UNKNOWN.
  - **P11 5 Jan 2027–31 Jul 2029 block cancelled 28 Nov 21:54:06** (t-p11-block2029-2311, day 7). This closes yesterday's conflict item 1 and the 3–4 Jan orphan. Who removed it: UNKNOWN.

### Scott Ellis Gardens (Smoobu / PriceLabs 3588993), apartment level
- **Reservations: 2 (unchanged):** Airbnb 21–26 Dec 2026 (5 n, room £1,481.76, made 22 Nov); Booking.com 30 Dec 2026–4 Jan 2027 (5 n, room £2,238.40, made 24 Nov). No modification since 25 Nov 11:06Z.
- **Blocks changed 28 Nov 21:45–21:48:** the 15 Dec single-night block was cancelled and re-created (21:45:36 / 21:48:12; net unchanged). **The 6 Jan and 12 Jan single-night blocks were cancelled (21:47:46, 21:47:59).** The 20 Nov–9 Dec block is unchanged.
- **Next 30 (29 Nov–28 Dec): 5 booked, 12 blocked, 13 open.** Yesterday 5 / 13 / 12: 28 Nov (blocked) left, 28 Dec (open) entered.
  - Open: 10–14 Dec (£322 / £373 / £382 / £339 / £319, min 3,3,3,2,2); 16–20 Dec (£400 / £422 / £466 / £492 / £439, min 2,3,3,3,4); 26–28 Dec (£513 / £503 / £624, min 3,3,2).
- **Next 60 (to 27 Jan): 10 booked, 12 blocked, 38 open.** Yesterday 10 / 15 / 35: 28 Nov blocked left; 6 and 12 Jan unblocked; 27 Jan open entered.
- **Runs:** 26–29 Dec is now a 4-night run at min 3 / 3 / 2 / 4 (£513 / £503 / £624 / £630). It was min 4 / 7 / 5 / 4 and sold only as one exact stay; it now sells as 2–4 n. 4–5 Jan is now part of an open 4–27 Jan run (the 6 Jan block is gone).
- Still not in `build/properties.py`, `data/id_map.json` or `policy.json` (t-scott-ellis-2011). Not counted in any portfolio figure.

### 7-day pickup, net of cancellations
- **Window:** bookings made 23–29 Nov to 07:19Z (Smoobu `created-at`); cancellations by `modifiedAt`. **Modification treatment:** the P11 rebooking is counted as a new booking (+4 n / +£841.99) plus a cancellation (−3 n / −£656.07). Treating it as one extended stay gives the same net (+1 n / +£185.92). Script `occ29/pick_rise.py`.
- **Gross made:** 6 bookings / 17 n / £3,642.47, all still confirmed. This matches kpi_pack `pickup_7d` summed: P04 1/3/£378.67, P06 1/4/£948.60, P11 2/6/£1,122.66, P12 1/3/£766.54, P20 1/1/£426.00.
- **Cancelled in the window:** 5 / 20 n / £3,739.83 (P04 10–14 Dec £488.35; P11 5–8 Dec £656.07; P12 4–7 Dec £677.79; P12 7–14 Dec £1,432.42; **P13 7–10 Dec £485.20**).
- **Net: −3 n / −£97.36.** Yesterday +9 n / +£1,972.13. **Net pickup is negative.**
- **Reconciliation:**
  - 22 Nov leaves the window. Made that day: P04 10–14 Dec 4 n / £488.35 (since cancelled; its 25 Nov cancellation stays in the window), P06 29 Nov–2 Dec 3 n / £513.04, P06 3–6 Dec 3 n / £768.82. Effect −10 n / −£1,770.21. No cancellation was dated 22 Nov.
  - Overnight: P11 4–8 Dec +4 n / +£841.99; P11 5–8 Dec −3 n / −£656.07; P13 7–10 Dec −3 n / −£485.20.
  - 9 − 10 + 4 − 3 − 3 = **−3**; £1,972.13 − £1,770.21 + £841.99 − £656.07 − £485.20 = **−£97.36** (exact).
- Most of the drop is the 22 Nov P06 sales ageing out; the rest is the P13 loss.

| Ref | Made 23–29 Nov (n / £) | Cancelled in window (n / £) | Net n / £ |
|---|---|---|---|
| P04 | 3 / £378.67 (10–13 Dec Airbnb) | 4 / £488.35 (10–14 Dec Booking.com, made 22 Nov) | −1 / −£109.68 (was +3 / +£378.67) |
| P06 | 4 / £948.60 (8–12 Dec Airbnb) | — | +4 / +£948.60 (was +10 / +£2,230.46) |
| **P11** | 6 / £1,122.66 (25–27 Nov; **4–8 Dec new**; both Booking.com) | **3 / £656.07 (5–8 Dec)** | **+3 / +£466.59** (was +2 / +£280.67) |
| P12 | 3 / £766.54 (4–7 Dec Booking.com) | 10 / £2,110.21 (4–7 Dec £677.79; 7–14 Dec £1,432.42) | −7 / −£1,343.67 (unchanged) |
| **P13** | 0 | **3 / £485.20 (7–10 Dec)** | **−3 / −£485.20** (was 0) |
| P20 | 1 / £426.00 (5–6 Dec Airbnb) | — | +1 / +£426.00 |
| P01, P02, P05, P07, P08, P09, P10, P14 | 0 | — | 0 |

**Booking.com bookings made since 18 Nov (the +15% date), confirmed, mapped units: 4** (P11 25–27 Nov, P11 27–30 Nov, P12 4–7 Dec, **P11 4–8 Dec new**), plus Scott Ellis 30 Dec–4 Jan (unmapped). **The P11 4–8 Dec booking is the first new Booking.com booking since 24 Nov (4 days).**
- **Booking.com since 24 Oct, mapped units, my count** (Smoobu `created-at` ≥ 24 Oct, current status, modification counted as a new booking plus a cancellation): **32 gross / 15 confirmed / 17 cancelled (53.1%)**. Yesterday 31 / 16 / 15 (48.4%). Overnight: +1 gross (P11 4–8 Dec); P11 5–8 Dec (made 27 Oct) and P13 7–10 Dec (made 7 Nov) move to cancelled.
  - On the brief's basis (29 / 16 / 13): 30 / 15 / 15 = 50.0% with the same treatment; 29 / 15 / 14 = 48.3% if the P11 rebooking is treated as one continuing booking.
  - The 2-booking gap between my base and the brief's is still not reconciled (channel agent).

### Pace vs STLY
Cancellations excluded on both sides (`rm.metrics.on_the_books` on `data/snapshots/2026-11-29/reservations.csv`).
- **P12, handback-aware.** Stays 29 Nov–13 Dec 2026 as of 29 Nov 2026 vs 29 Nov–13 Dec 2025 as of 29 Nov 2025: **4 n / £984.34 vs 15 n / £2,734.51 = −11 n / −£1,750.17 / −64.0% revenue** (−73.3% on nights). **Class: Soft** (day 2). Behind STLY by more than 10%, and forward occupancy 26.7% (4/15) is below 60%. Yesterday −8 n / −£1,409.38 / −54.0%.
  - OTB: 5 n / £1,202.13 − 28 Nov booked night leaving (£217.80) = 4 n / £984.33 (1p rounding). What remains: 29 Nov (last night of 27–30 Nov) and 4–7 Dec (£766.54), both Booking.com.
  - STLY: 28 Nov 2025 leaves (−1 n / −£171.84). A booking made on 29 Nov 2025 enters (8–11 Dec 2025, 3 n / £294.84). 13 − 1 + 3 = 15; £2,611.51 − £171.84 + £294.84 = £2,734.51 (exact).
  - So −3 of the −11 comes from the STLY side growing, and none from new losses at P12 since yesterday.
  - kpi_pack `pace_30` (30 Nov start, not handback-aware): 4 n / £984.34 vs 25 n / £5,193.67 = −21 n / −81.0%. `pace_90`: 4 n vs 56 n / £9,738.15 = −52 n / −89.9%. Nothing after 13 Dec is inventory, so neither is a demand signal.
  - Open P12 inventory before the handback: 11 nights (30 Nov–3 Dec, 7–13 Dec).
- **P13: UNKNOWN: no STLY.** The earliest P13 booking in Smoobu was made 11 Dec 2025, so nothing was on the books as of 29 Nov 2025. That means no data, not zero demand. OTB next 30 is 17 n / £3,055.27 (kpi_pack `pace_30`, matches Smoobu); 90-day 22 n / £4,316.70. The cancellation took 3 n / £485.20 off.
- **P11: UNKNOWN: no STLY** (earliest P11 booking made 9 Dec 2025). OTB next 30: 17 n / £3,823.20; 90-day 22 n / £5,226.23 (kpi_pack, matches Smoobu).
- **P02:** kpi_pack 30-day 0 vs STLY 11 n / £1,203.97; 90-day 0 vs 34 n / £3,580.06. Blocked on purpose, not assessed.
- **All other units: UNKNOWN (no STLY).** Only P02 and P12 have bookings made on or before 29 Nov 2025.

### 18 Oct base rises: running effect, recomputed (same method)
**Method:** every booking made from 19 Oct (Smoobu `created-at`, including later-cancelled ones), minus every cancellation after 18 Oct 20:33 (`modifiedAt`). Recomputed in full from the 29 Nov 07:19Z pull. The P11 rebooking enters as a new booking (made 28 Nov) plus a cancellation (28 Nov); both are after the rise.

**Raised group (P01, P05, P06, P09, P11, P12): +35 n / +£9,263.15 including P06 (was +34 / +£9,077.23); like-for-like +16 n / +£5,166.08 (was +15 / +£4,980.16).**
- Overnight, only P11 moved: +4 n / +£841.99 made, −3 n / −£656.07 cancelled = **+1 n / +£185.92**. 34 + 1 = 35; £9,077.23 + £185.92 = £9,263.15 (exact).
- **Like-for-like** excludes the 5 P06 stays on reopened nights (19 n / £4,097.07, unchanged). 35 − 19 = 16; £9,263.15 − £4,097.07 = £5,166.08. Check: £4,980.16 + £185.92 = £5,166.08.
- Made: 35 / 130 n / £28,490.02. Cancelled: 18 / 95 n / £19,226.87.
- **P11: −4 / −£1,352.66 → −3 / −£1,166.74.**

| Raised ref | Made since rise (bk / n / £) | Cancelled since rise (bk / n / £) | Net |
|---|---|---|---|
| P01 | 1 / 3 / £720.90 | 1 / 3 / £720.90 | 0 / £0 |
| P05 | 4 / 16 / £6,135.19 | 1 / 4 / £1,219.98 | +12 / +£4,915.21 |
| P06 | 7 / 25 / £5,442.84 | — | +25 / +£5,442.84 (like-for-like +6 / +£1,345.77) |
| P09 | 2 / 6 / £615.90 | 1 / 9 / £860.60 | −3 / −£244.70 (handed back; final) |
| **P11** | **11 / 38 / £6,961.79** (was 10 / 34 / £6,119.80) | **7 / 41 / £8,128.53** (was 6 / 38 / £7,472.46) | **−3 / −£1,166.74** |
| P12 | 10 / 42 / £8,613.40 | 8 / 38 / £8,296.86 | +4 / +£316.54 (unchanged) |

**Comparison groups:**
- **P13: +27 n / +£4,704.65 → +24 n / +£4,219.45.** Made 8 / 41 n / £7,180.25; cancelled 4 / 17 n / £2,960.80 (the 7–10 Dec cancellation adds 1 / 3 / £485.20).
- Unraised (P02, P08, P10, P14, P20): +55 n / +£10,584.37 (unchanged). P20 alone +46 / +£9,382.77.
- P04: +50 n / +£6,312.34 using `total_gbp`; +£3,824.94 counting import-batch records without a basePrice as £0 (unchanged).
- **Caveats as before:** the Booking.com markup changes (24 Oct, 12 Nov, 18 Nov), stacked promotions, Reyhan's overrides and the P06 reopenings cannot be separated out. The sample is 1–11 bookings per unit. A cancellation is not evidence about price. Today both movers are Booking.com cancellations or rebookings, so the raised-vs-P13 gap moved because of P13's loss, not because of new raised-group demand.

### Per-property table
**Column sources:** Occ30 / ADR30 / RevPAR30: kpi_pack `last30`, 30 Oct–28 Nov. Fwd occ30: Smoobu 29 Nov 07:19Z, 29 Nov–28 Dec, non-blocked and handback-aware (kpi_pack `market_occ_30` in brackets). Pace30: see above. Pickup 7d: made 23–29 Nov, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 100.0% | £152.47 | £152.47 | 100% 1/1 non-blocked (38%) | UNKNOWN: no STLY | 0 | **Compressed** (no open night before the block/handback) |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (50%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (53%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 73.3%† | £126.16† | £92.52† | 36.7% 11/30 (24%) | UNKNOWN: no STLY | −1 / −£109.68 | **Soft** (fwd30 < 60%) |
| P05 | St John's Wood | 86.7% | £448.25 | £388.48 | 72.4% 21/29 (50%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 70.0% | £203.78 | £142.64 | 71.4% 10/14 non-blocked (50%) | UNKNOWN: no STLY | +4 / +£948.60 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (27%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 40.0% | £132.03 | £52.81 | handed back after 13 Nov (53%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 60.0% | £102.69 | £61.61 | handed back after 26 Nov (42%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 66.7% | £105.96 | £70.64 | handed back after 18 Nov (32%) | — | 0 | Not classified: handed back |
| P11 | Camden | 60.0% | £177.95 | £106.77 | 56.7% 17/30 (49%) | UNKNOWN: no STLY | +3 / +£466.59 | **Soft** (fwd30 < 60%) |
| P12 | Mile End | 63.3% | £170.04 | £107.69 | 26.7% 4/15 to handback (43%) | **−11 n / −£1,750.17 / −64.0%** handback-aware (pack −81.0%) | −7 / −£1,343.67 | **Soft** |
| **P13** | Shepherd's Bush (one flat) | 63.3% | £140.29 | £88.85 | **56.7% 17/30** (46%) | UNKNOWN: no STLY | **−3 / −£485.20** | **Soft** (fwd30 < 60%; was Unclassifiable) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (46%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 50.0% | £188.79 | £94.40 | 80.0% 24/30 (39%) | UNKNOWN: no STLY | +1 / +£426.00 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases: import-batch stays carry the Smoobu `price` because they have no basePrice element.

**Classes:** Compressed 1 (P01); On track 0; Soft 5 (P04, P11, P12, **P13**, P14); Unclassifiable 8 (P05, P06, P20, P15–P19); Not classified 6 (P02, P03, P07 policy blocks; P08, P09, P10 handed back).
- **Class change: P13 Unclassifiable → Soft** (20/30 → 17/30). The 7–10 Dec cancellation removed 3 nights; 28 Nov booked left and 28 Dec booked entered.
- Other moves: P05 21/30 → 21/29 (29 Nov block). P11 16/30 → 17/30 (4 Dec added). P12 5/16 → 4/15, P06 11/15 → 10/14, P01 2/2 → 1/1 (a booked night left the window). P04 36.7% and P20 80.0% unchanged.

**Next 30 and next 60, Smoobu, handback-aware (from 29 Nov):**

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 1/1 / £152.13 | 1/1 | 100% | £152.13 |
| P04 | 11/30 / £1,446.86 | 17/60 | 28.3% | £2,254.42 |
| P05 | 21/29 / £11,147.68 | 26/59 | 44.1% | £14,336.38 |
| P06 | 10/14 / £2,230.46 | 10/14 | 71.4% | £2,230.46 (block from 13 Dec) |
| **P11** | **17/30 / £3,823.20** | **22/60** | **36.7%** | £5,226.23 (was 22/38; Jan block removed) |
| P12 | 4/15 / £984.34 | 4/15 | 26.7% | £984.34 |
| **P13** | **17/30 / £3,055.27** | 22/60 | 36.7% | £4,316.70 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| P20 | 24/30 / £4,909.21 | 29/60 | 48.3% | £6,197.62 |
| **Total** | **105/209 = 50.2% / £27,749.14** | **131/389** | **33.7%** | **£35,698.27** |

**Last 365 nights** (kpi_pack `last365`, 29 Nov 2025–28 Nov 2026):

| Ref | Occ | ADR | RevPAR | Revenue |
|---|---|---|---|---|
| P01 | 46.3% | £173.59 | £80.38 | £29,337.40 |
| P02 | 78.4% | £129.24 | £101.27 | £36,962.14 |
| P05 | 63.3% | £382.06 | £241.79 | £88,255.01 |
| P06 | 40.0% | £233.54 | £93.42 | £34,096.61 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 |
| P11 | 81.9% | £174.59 | £143.02 | £52,201.39 |
| P12 | 80.3% | £194.04 | £155.77 | £56,854.78 |
| P13 | 82.7% | £157.28 | £130.13 | £47,498.74 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 8.8% | £174.29 | £15.28 | £5,577.39 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings). Changes since yesterday:
- **P11** stays at 74 bookings (5–8 Dec cancelled, 4–8 Dec added); median lead 28 → 26 d; Booking.com 54.8% → 55.0% / Airbnb 43.1% / Agoda 1.9%.
- **P13** 87 → 86 (7–10 Dec cancelled); Booking.com 52.3% → 51.8% / Airbnb 47.3% / Agoda 0.9%.
- Others unchanged.

| Ref | Bookings | Median lead | Median stay | Channel revenue share |
|---|---|---|---|---|
| P01 | 20 | 15 d | 5 n | Airbnb 79.9% / Website 13.3% / Booking.com 6.8% |
| P02 | 69 | 36 d | 4 n | Airbnb 54.5% / Booking.com 42.3% / Direct 3.2% |
| P04 | 8 | 8 d | 4 n | Airbnb 78.3% / Booking.com 21.7% |
| P05 | 62 | 44 d | 4 n | Airbnb 100% |
| P06 | 37 | 12 d | 4 n | Airbnb 76.0% / Booking.com 24.0% |
| P07 | 5 | 3 d | 4 n | Airbnb 100% |
| P08 | 22 | 15 d | 6 n | Airbnb 77.3% / Booking.com 22.7% |
| P09 | 25 | 18 d | 5 n | Airbnb 57.3% / Booking.com 41.2% / Direct 1.5% |
| P10 | 22 | 12 d | 5 n | Airbnb 69.3% / Booking.com 27.6% / Website 3.1% |
| P11 | 74 | 26 d | 4 n | Booking.com 55.0% / Airbnb 43.1% / Agoda 1.9% |
| P12 | 76 | 31 d | 4 n | Booking.com 89.2% / Airbnb 10.8% |
| P13 | 86 | 22 d | 3 n | Booking.com 51.8% / Airbnb 47.3% / Agoda 0.9% |
| P14 | 1 | 57 d | 10 n | Airbnb 100% |
| P20 | 11 | 8 d | 4 n | Airbnb 100% |

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 29 Nov 07:19Z (`occ29/gaps.py`). P13 read as one calendar; handbacks respected.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.

| Ref | Night(s) | Smoobu price / min | Why it cannot sell | Status |
|---|---|---|---|---|
| **P06** | **6–7 Dec** (next 30) | £270 / £257, min 3 | 2 nights between the 3–6 Dec stay and the 8 Dec arrival | **Day 2.** PriceLabs `prices.csv` marks both unavailable (unbookable) |
| **P06** | **12 Dec** (next 30) | £280, min 3 | 1 night between the 12 Dec departure and the block from 13 Dec | **Day 2.** PriceLabs unavailable |
| ~~P11~~ | ~~3–4 Jan~~ | £151 / £166, min 3 | — | **RESOLVED 28 Nov 21:54Z:** the 5 Jan–2029 block was removed. Now the start of an open 3–27 Jan run (25 n, min 3) |

**Three orphan nights in the next 30 (all P06, £807 at Smoobu prices; was £816) and none more in the next 60.** P06 is a policy intentional-block listing. These nights are open (reopened 24 Nov), so they are counted as inventory.

**Checked and NOT orphans:**
- **P12 30 Nov–3 Dec:** 4-night run, min 2, £249 / £234 / £245 / £249 = **£977** (yesterday £1,063), before the 4–7 Dec stay. A 3-night sale from 30 Nov would leave 3 Dec as a single night at min 2.
- **P12 7–13 Dec:** 7-night run to the 13 Dec handback, £240 / £243 / £246 / £247 / £271 / £270 / £244 = **£1,761** (yesterday £1,885). Min 2 / 2 / 2 / 2 / 3 / 3 / 3 (11–13 Dec still min 3). Sellable from any arrival 7–11 Dec. **Risk:** a stay ending 12 Dec leaves 12–13 Dec as a 2-night orphan at min 3.
- **P13 7–9 Dec (reopened by the cancellation):** 3-night run between the 6 Dec departure and the 10 Dec arrival, min 2 on both twins (3064856 £193 / £188 / £189; 3090701 £176 / £172 / £172). Sellable as 2 or 3 nights. **Risk:** a 2-night sale leaves 1 night at min 2.
- **P11 8 Dec:** single night, **£292, min 1**, between the rebooked 4–8 Dec stay and the 9 Dec arrival. Sellable, not filled (see above).
- **P04 6–9 Dec:** 4-night run, min 3, £151 / £151 / £153 / £150 = **£605** (yesterday £641). Sellable as 3 or 4 nights; a 3-night sale leaves 1 night under min 3. **P04 13–26 Dec:** 14-night run, min 3 (£136–£158). **P04 2 Dec:** single night, £403, min 1.
- **P05 30 Nov–2 Dec (NEW shape):** after the 29 Nov block, a 3-night run at min 3 (£421 / £425 / £428 = £1,274) that sells only as one exact stay. Yesterday it was 29 Nov–2 Dec, 4 n, £1,745.
- **P11 others:** 30 Nov–3 Dec 4 n, min 2 (£218 / £225 / £237 / £267 = £947; 4 Dec is now booked); 14–18 Dec 5 n, min 2 (£197 / £216 / £222 / £232 / £288; darts nights 14–17 Dec average **£216.75**, was £221.50); 23–25 Dec 3 n, min 2 (£273 / £252 / £258).
- **P20:** 14–18 Dec 5 n, min 3 (£284 / £299 / £295 / £312 / £328 = £1,518); 26 Dec single night £555, min 1.

**Runs that sell only as one exact stay:** P05 30 Nov–2 Dec (min 3), 7–8 Dec (£385 / £373) and 13–14 Dec (£396 / £392), min 2.

**Single nights at min 1 (bookable):** P04 2 Dec £403; P05 21 Dec £2,163 and 29 Dec £2,606 (was £2,172); P06 2 Dec £327; **P11 8 Dec £292**; P13 1 Dec (3064856 £206 / 3090701 £187); P20 26 Dec £555.

**Lapsed:** P14 28 Nov.

### Gaps to fill (open nights next 30, 29 Nov–28 Dec, Smoobu 29 Nov 07:19Z): 104 nights
- **P12 (11), the last fortnight before the 13 Dec handback:** 30 Nov–3 Dec (£977, min 2); 7–13 Dec (£1,761, min 2–3).
- **P13 (13):** 1 Dec (min 1); **7–9 Dec (reopened; £570 on 3064856, min 2)**; 13–21 Dec (9 n, 3064856 £204–£261, min 3).
- **P04 (19):** 2 Dec (£403, min 1); 6–9 Dec (£605, min 3); 13–26 Dec (14 n, min 3, £136–£158).
- **P05 (8):** 30 Nov–2 Dec (£1,274, min 3); 7–8 Dec; 13–14 Dec; 21 Dec (£2,163, min 1).
- **P06 (4):** 2 Dec (£327, min 1); 6–7 Dec and 12 Dec (orphans at min 3, above).
- **P11 (13):** 30 Nov–3 Dec (£947); 8 Dec (£292); 14–18 Dec (£1,155); 23–25 Dec (£783).
- **P14 (30):** every night (special setup, numbers only).
- **P20 (6):** 14–18 Dec (£1,518, min 3); 26 Dec (£555, min 1).
- **P01:** none.
- 11 + 13 + 19 + 8 + 4 + 13 + 30 + 6 = 104 = 209 − 105.

### Conflicts for Corentin (confirm or revert, not new proposals)
1. **P05 29 Nov block** ("Blocked channel", created 28 Nov 19:29): P05 is not in policy `intentional_blocks`. Confirm it is intended (owner use, maintenance?). It removes 1 night and leaves 30 Nov–2 Dec as an exact 3-night run at min 3.
2. **P11 Jan–2029 block removed** (28 Nov 21:54Z): yesterday's item 1 is closed by this. Confirm that P11 is NOT being handed back from 5 Jan. 22 January nights (5–26 Jan) are now open inventory, all unsold.
3. **P06 6–12 Dec reopening** (24 Nov): 6–7 Dec and 12 Dec are still orphans at min 3 (£807), day 2. The strategy director owns any min-stay decision.
4. **Carried:** the P12 handback block in Smoobu runs 14 Dec 2026–29 Jun 2029, while policy says to 21 Oct 2027 (last night 13 Dec agrees). The P01 block runs 30 Nov–20 Dec, while policy's gap block ends 17 Dec. Scott Ellis Gardens is not in our property list (t-scott-ellis-2011), and its 6 and 12 Jan blocks were removed overnight.

Data gaps:
- **P11 4–8 Dec:** the Smoobu price at booking time (28 Nov 23:28) is NOT CHECKED. The Booking.com rate plan booked and whether the +15% markup showed are NOT CHECKED (no Booking.com page or extranet read). £77.18 per £100 is against the 07:19Z 28 Nov Smoobu reading, where 5–7 Dec were booked-night values. The meaning of the 1/6 channelCustom element (£140.33) is NOT CHECKED.
- **P13 7–10 Dec and P11 5–8 Dec cancellations:** the reasons and any fee retained are UNKNOWN. Whether the P11 rebooking is the same stay extended is not checked (guest data deliberately not used).
- **P05 29 Nov block** and **P11 2029 block removal:** who and why are UNKNOWN.
- **P05 30 Dec–4 Jan modification** (28 Nov 10:10Z): which field changed is UNKNOWN.
- **Booking.com since 24 Oct:** my count is 32 / 15 / 17; the brief's base (29 / 16 / 13 yesterday) differs by 2 gross and is not reconciled (channel agent).
- **Scott Ellis:** status (new property, test or owner use) and who changed its blocks on 28 Nov: UNKNOWN.
- **Smoobu pagination:** the full pull missed 1 in-window record (P11 3–5 Jul 2026) and duplicated 1 id. Month pulls recovered it; totals match the CSV.
- **STLY:** none on or before 29 Nov 2025 except P02 and P12, so pace is UNKNOWN for P01, P04–P11, P13, P14 and P20 (including P11 and P13).
- **P04 import batch** (no basePrice): this affects P04 last30 and the base-rise comparison group. P04 last365 and pace are null (kpi_pack).
- **Market, comps and channel checks:** kpi_pack `missing` lists `market.csv`, `comps.csv` and `channel_checks.csv` as empty for 29 Nov, so ARI, RGI and price percentiles are null.
- **Missing from kpi_pack:** P03 not in Smoobu; P08, P09 and P10 forward occupancy null (handback); P15–P19 not mapped. The pack's forward window starts 30 Nov, so the P05 29 Nov block is not in its `blocked_next_30`.
- **Revenue scope:** room only (cleaning excluded).
- **PriceLabs connector:** 0 live calls this run. PriceLabs-side facts come from `data/snapshots/2026-11-29/raw/` (P11 refreshed 07:07:49Z, P13 twins 06:52:28Z, P06 06:38:55Z, P05 06:38:48Z), `prices.csv` and the kpi_pack. P11's missed overnight push (rule b) is for the PriceLabs agent to verify with `get_user_logs`.
