## Occupancy & performance

**Portfolio, last 30 nights (4 Nov–3 Dec 2026), 14 units with Smoobu history:** 206 n, £38,450.89, occupancy 49.0%, ADR £186.65, RevPAR £91.55 (`reports/2026-12-04/kpi_pack.json` `portfolio_last30`; my night-by-night recount from the live Smoobu pull gives the same 206 n / £38,450.89). Room revenue only (Smoobu basePrice; cleaning excluded).
- **Reconciliation to yesterday (3 Nov–2 Dec, 209 n / £38,625.07):**
  - 3 Nov leaves: −8 booked (P01 £152.13, P04 £131.06, P05 £347.85, P06 £177.83, P08 £135.32, P10 £105.96, P11 £146.80, P20 £183.41 = £1,380.36).
  - 3 Dec enters: +5 booked (P04 £115.35, P05 £481.14, P06 £256.27, P13 £179.15, P20 £174.27 = £1,206.18). P11, P12 and P14 lapsed unsold on 3 Dec (below).
  - 209 − 8 + 5 = **206**. £38,625.07 − £1,380.36 + £1,206.18 = **£38,450.89** (exact).

**Last 365 nights (4 Dec 2025–3 Dec 2026):** 2,289 n, £425,070.75, occupancy 48.2%, ADR £185.70, RevPAR £89.58 (kpi_pack `portfolio_last365`). Yesterday 2,287 n / £424,210.57.
- 3 Dec 2025 leaves −2 n (P02 £91.19, P12 £139.46). 3 Dec 2026 enters +4 n (P05, P06, P13, P20 = £1,090.83; P04's £115.35 is not counted because P04 last365 is null in the pack). 2,287 − 2 + 4 = **2,289**; £424,210.57 − £230.65 + £1,090.83 = **£425,070.75** (exact).

**Smoobu is the truth for everything forward.** Live GET `/api/reservations` (guest, reference and party-size fields dropped) and GET `/api/rates`, pulled **4 Dec 07:21:07Z**. Scripts and extracts: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/occ04/`.
- Pagination fault, eighth day: the full pull returned 903 rows / 901 unique ids. Month pulls recovered the same 2 records as on previous days (P09 26–27 Jun; P11 26–29 Jun 2026), both outside every window.
- 728 reservation rows on mapped units against 727 in `data/snapshots/2026-12-04/reservations.csv`. The single difference is P02 Booking.com 1–3 Dec 2025 (£141.40), which my pull keeps and the CSV drops because it has left the 365-day window. No other difference.
- Reservations and `/api/rates` agree on every unit-night in the next 60 in **both** P12 views (0 mismatches). That includes the 20 open P12 nights 14 Dec–2 Jan, which `/api/rates` shows as available.

### P12 handback: what Smoobu shows now (for Corentin, immediately)
**The P12 handback block has been removed in Smoobu. P12 is open for sale every night after 13 Dec through 1 Feb, which is the end of my rates window. The 28 Dec–6 Jan Booking.com stay was sold after the block came off, so it is not an overbooking.**

| Time (3 Dec, Smoobu / PriceLabs timestamps) | Event | Source |
|---|---|---|
| 17:56:05–17:56:36Z | Reyhan adds PriceLabs date overrides on P12: 7–26 Dec min 3; 27 Dec min 7; 28 Dec–1 Jan min 5; **2 Jan–28 Feb −2%** | PriceLabs `get_user_logs`, listing 2699998 |
| 18:14:29–18:14:37Z | Reyhan adds 21–25 Dec +5% min 3 and 26–27 Dec +5% min 2 | same |
| 18:14:50Z | PriceLabs pushes prices to Smoobu (last push on record) | `data/snapshots/2026-12-04/listings.csv` `last_push` |
| 18:14:56Z | Reyhan raises the P12 base from 284 to 299 (source "reviewPrices") | `get_user_logs` |
| **18:55:26** | **Smoobu "Blocked channel" record 14 Dec 2026–29 Jun 2029 changes from `reservation` to `cancellation`, so the block is removed** | Smoobu `/api/reservations` `modifiedAt` |
| **19:12** (modified 19:14:23) | **Booking.com 28 Dec–6 Jan created** | Smoobu `created-at` |

- **The block record.** It was created **14 Sep 2026 17:03**, not on 19 Oct as the policy note says, and it ran to **29 Jun 2029**, not to 21 Oct 2027 as policy says. On 3 Dec 07:21Z it was live (`type` reservation, last modified 14 Sep). Today it is `cancellation`. **No other block exists on 2699998 after 13 Dec.**
- **Who removed the block: NOT CHECKED.** The Smoobu API records no user. The PriceLabs changes that came first were made under Reyhan's login. Taken together, the overrides into February and the base rise look like a deliberate reopening. That reading is an inference: policy still says "handed back from December unless anything changes", and **Corentin has to confirm whether P12 continues and update `policy.json` handbacks.P12.**
- PriceLabs `data/snapshots/2026-12-04/raw/prices_2699998.json` (refreshed 3 Dec 18:14:59Z) shows 14–27 Dec open with `user_price` set and 28 Dec–5 Jan Booked (booked_date 3 Dec, ADR £171.58). The 3 Dec file (refreshed 2 Dec 20:45Z) had 14 Dec–7 Jan all "Blocked".
- **Smoobu rates now, P12 after 13 Dec:** 14–27 Dec £222 / 215 / 217 / 225 / 242 / 276 / 252 / 282 / 281 / 287 / 284 / 283 / 294 / 298 = **£3,658 over 14 n**, min 3 (26–27 Dec min 2). 6 Jan–1 Feb open at £186–£211, min 3.

**P12 forward numbers, both views (Smoobu 4 Dec 07:21Z):**

| View | Next 30 (4 Dec–2 Jan) | Next 60 (4 Dec–1 Feb) | Pace 30 vs STLY | Pace 90 vs STLY |
|---|---|---|---|---|
| **Handback-aware (policy: last night 13 Dec)** | **3/10 = 30.0%, £766.54** | 3/10, £766.54 | stays 4–13 Dec: **3 n / £766.54 vs 10 n / £2,004.84 = −7 n / −£1,238.30 / −61.8%** | n/a (no managed nights after 13 Dec) |
| **Continuing unit** | **9/30 = 30.0%, £2,001.92** | **12/60 = 20.0%, £2,619.61** | 9 n / £2,001.92 vs 27 n / £5,755.76 = **−18 n / −£3,753.84 / −65.2%** | 12 n / £2,619.61 vs 57 n / £9,866.37 = **−45 n / −£7,246.76 / −73.4%** |

- Pace source: `rm.metrics.on_the_books` / `pace_vs_stly` on `data/snapshots/2026-12-04/reservations.csv`; the continuing rows equal kpi_pack `pace_30` / `pace_90` for P12.
- **What changed since yesterday:**
  - Handback-aware: 3/11 → 3/10. The open 3 Dec night lapsed; nothing was sold. The STLY gap narrows from −8 n / −£1,377.76 to −7 n / −£1,238.30 only because 3 Dec 2025 (1 n, £139.46) left STLY. £2,144.30 − £139.46 = £2,004.84, exact.
  - Continuing: yesterday's pack pace_30 was 3 n / £766.54 vs 27 n (−86.6%); today it is 9 n / £2,001.92 (−65.2%). The +6 n / +£1,235.38 is the new stay's nights 28 Dec–2 Jan inside the window.
- **Where the KPI pack is inconsistent for P12:**
  - Its `pace_30` / `pace_90` and `pickup_7d` (1 booking / 9 n / £1,853.07) already **count** the post-handback stay, so they follow the continuing view.
  - Its `booking_profile` also counts it (76 bookings, Booking.com 89.5%).
  - Its `forward_occ_30` 22.2% is PriceLabs-based (PriceLabs window and blocks in the denominator).
  - My portfolio totals below are handback-aware (policy). Under that view **the £1,853.07 / 9 n stay is excluded, which understates P12 and the portfolio if P12 continues.**
- **Class:** Soft in both views (fwd 30% < 60%, behind STLY by more than 10%).

### New bookings (2), paid vs price at booking
**1. P12 Mile End, Booking.com, 28 Dec–6 Jan (9 n), made 3 Dec 19:12 (modified 19:14:23). Lead time 25 days.**
- Room £1,853.07 = **£205.90/n**. Smoobu shows a VAT element of £308.85 *included in* the room price, so the room ex-VAT is £1,544.22 = **£171.58/n**, which equals the PriceLabs `ADR` of £171.58. Cleaning £150; total £2,003.07; commission £300.46 = 15.0% of total.
- **The Smoobu rate at booking was £2,493, not £2,868.** The £2,868 (344/360/389/388/353/329/238/231/236) is the 3 Dec 07:21Z rate, read while the nights were blocked. The last PriceLabs push before the booking was 18:14:50Z, and nothing has been pushed since. Smoobu now shows 312 / 327 / 336 / 335 / 302 / 282 / 202 / 195 / 202 = **£2,493**, equal to PriceLabs `user_price` / `booked_price` at the 18:14:59Z refresh. PriceLabs `price` at that refresh: £2,626. The exact Smoobu rate at 19:12 is NOT CHECKED (no read at that minute); £2,493 is the last pushed value.

| Against | Amount (9 n) | Room paid (VAT incl) ratio | Ex-VAT ratio | Gap (paid basis) |
|---|---|---|---|---|
| Smoobu at booking (last push 18:14:50Z) | £2,493 | **0.743×** | 0.619× | £639.93 |
| PriceLabs `price` 18:14:59Z | £2,626 | 0.706× | 0.588× | £772.93 |
| Booking.com Standard, computed ceil(Smoobu × 1.15) | £2,873 | 0.645× | 0.537× | £1,019.93 |
| Standard × 0.85 (Weekly plan, policy 15% for 7+ n) | £2,442.05 | **0.759×** | 0.632× | £588.98 |
| Smoobu 3 Dec 07:21Z (blocked, Dispatcher's base) | £2,868 | 0.646× | 0.538× | £1,014.93 |

- After the policy weekly discount, the room paid is 24.1% below the expected Weekly rate (£588.98). Per policy this is the size of the stacked Booking.com promotions. It is not "unexplained". Which plan and promotions the guest booked under, and the Booking.com plan prices live: NOT CHECKED (channel agent).

**2. P05 St John's Wood, Airbnb, 6–11 Feb (5 n), made 4 Dec 00:10 (modified 00:12:14). Lead time 64 days.** This is the week before Valentine's week (13–17 Feb). Smoobu holds no confirmed P05 stay on 13–17 Feb; the 13–17 Feb Airbnb stay was cancelled on 21 Nov.
- Room £1,487.14 = **£297.43/n** (= PriceLabs ADR £297.43). Cleaning £195; total £1,682.14; host fee £260.73 = 15.5% of total; payout £1,421.41.
- **Smoobu at booking: £2,159** (450 / 429 / 430 / 425 / 425). P05's last PriceLabs push before the booking was 3 Dec 07:17:45Z (`listings.csv`), and Smoobu still shows those rates at 07:21Z today. PriceLabs live `get_listing_prices` (refreshed 4 Dec 06:54:29Z, after the booking) shows `price` £2,159 and `booked_price` £2,160 (450 / 430 / 430 / 425 / 425). PriceLabs before the booking: NOT CHECKED (no snapshot covers February).
- **Paid / Smoobu at booking = 0.689× (gap £671.86).** At 5 nights no policy stay discount applies (weekly starts at 7). The gap is **unexplained by policy**. A hidden 0.9 Airbnb layer (a-airbnb-rules) would still leave 0.765× of £1,943.10. Which Airbnb rules applied (LOS 5+, early bird at 60+ days, other): NOT CHECKED (Smoobu gives amounts only). This is input for the a-airbnb-rules total, which the channel agent owns.

### Forward occupancy (Smoobu, handback-aware per policy)
**Booked next 30 (4 Dec–2 Jan): 115 of 197 non-blocked nights = 58.4%, £31,765.37 room revenue.** Yesterday 115/199 = 57.8%, £31,408.64.
**Booked next 60 (4 Dec–1 Feb): 120/377 = 31.8%, £33,597.23.** Yesterday 125/379 = 33.0%, £34,803.40.
**Continuing view (P12 inventory after 13 Dec counted, all else equal): next 30 121/217 = 55.8%, £33,000.75; next 60 129/427 = 30.2%, £35,450.30.**
- **Excluded:** P02, P03 and P07 (blocked on purpose, policy). Handbacks: P08, P09 and P10 are fully out; P12 is out after 13 Dec in the policy view; P01 is out after 20 Dec. Blocks: P01 to 20 Dec (no inventory in either window); P06 from 13 Dec.
- **Reconciling next 30 (115/199 → 115/197):**
  - 3 Dec leaves: −5 booked (P04 £115.35, P05 £481.14, P06 £256.27, P13 £179.15, P20 £174.27 = £1,206.18) and −8 inventory (those 5 plus 3 open: P11, P12, P14).
  - 2 Jan enters: +5 booked (P04 £134.59, P05 £637.74, P11 £280.61, P13 £252.29, P20 £257.68 = £1,562.91) and +6 inventory (P14 open; P12 2 Jan is a handback night).
  - Night-by-night diff of 4 Dec–1 Jan against yesterday's pull: **no change on any managed night.** The only changes are P12 28 Dec–1 Jan going from blocked to booked at £205.90/n, and those are handback nights in this view.
  - 115 − 5 + 5 = **115**; 199 − 8 + 6 = **197**. £31,408.64 − £1,206.18 + £1,562.91 = **£31,765.37** (exact).
- **Reconciling next 60 (125/379 → 120/377):** 3 Dec leaves −5 booked / −8 inventory / −£1,206.18. 1 Feb enters 0 booked / +6 inventory (P04, P05, P11, P13, P14 and P20 all open). 125 − 5 = **120**; 379 − 8 + 6 = **377**; £34,803.40 − £1,206.18 = £33,597.22 against **£33,597.23** (1p rounding). P05's new stay (6–11 Feb) falls outside both windows.
- **Continuing − handback-aware = P12 only:** +6 booked / +20 inventory / +£1,235.38 in the next 30; +9 / +50 / +£1,853.07 in the next 60.
- PriceLabs `forward_occ_30` in kpi_pack (P04 62.1%, P05 79.3%, P06 17.2%, P11 69.0%, P12 22.2%, P13 58.6%, P20 79.3%) counts blocked and handback nights in the denominator and uses a PriceLabs window. Smoobu is the truth.

### What changed overnight (3 Dec 07:21Z → 4 Dec 07:21Z), mapped units
- **New bookings: 2** (P12 Booking.com 28 Dec–6 Jan £1,853.07; P05 Airbnb 6–11 Feb £1,487.14). **Cancellations: 0. New blocks: 0. Blocks removed: 1** (the P12 handback block). This confirms the Dispatcher's +2.
- P12 Booking.com 4–7 Dec (£766.54) was touched again: `modifiedAt` is 3 Dec 10:04:23 (was 2 Dec 16:54:30). Dates, status and every price element are identical. Cause NOT CHECKED.
- **Min-stay changes on open nights (P12 only):** 12–13 Dec 2 → 3; 26 Dec 3 → 2; 27 Dec 7 → 2 (26–27 Dec were blocked yesterday); 1 Feb 4 → 3. These match Reyhan's 3 Dec overrides above.
- Unmapped units: no reservation or block change (below).

### Nights that lapsed unsold
**3 Dec (last night): 3 unit-nights, £1,058 at yesterday's 07:21Z Smoobu list price, all unsold.** P11 £245 (min 1), P12 £248 (min 1; Smoobu now shows £270 for 3 Dec after the evening repricing), P14 £565 (min 3, special setup). These are list prices, not lost revenue.
**Tonight (4 Dec), open at 07:21Z: 1 unit-night, P14 £565 (min 4, special setup).** Every other unit with inventory is booked tonight, in both P12 views.

### 7-day pickup, net of cancellations
- **Window:** bookings made 28 Nov–4 Dec to 07:21Z (Smoobu `created-at`); cancellations dated by `modifiedAt`. Mapped units only.
- **Gross made: 5 bookings / 25 n / £4,964.79**, all confirmed. **Cancelled in window: 2 / 6 n / £1,141.27** (P11 5–8 Dec £656.07; P13 7–10 Dec £485.20).
- **Net: +19 n / +£3,823.52 (continuing view). Handback-aware, without the P12 post-handback stay: +10 n / +£1,970.45.** Yesterday +5 n / +£378.16.
- **Reconciliation (continuing):**
  - Yesterday's window re-read today adds the P12 stay made 3 Dec 19:12 (+9 / +£1,853.07): +14 / +£2,231.23.
  - 27 Nov leaves: P04 10–13 Dec (−3 / −£378.67), P06 8–12 Dec (−4 / −£948.60) and the P12 7–14 Dec cancellation (+7 / +£1,432.42).
  - 4 Dec enters: P05 (+5 / +£1,487.14).
  - 14 − 3 − 4 + 7 + 5 = **+19**; £2,231.23 − £378.67 − £948.60 + £1,432.42 + £1,487.14 = **£3,823.52** (exact).

| Ref | Made 28 Nov–4 Dec (n / £) | Cancelled in window (n / £) | Net n / £ |
|---|---|---|---|
| P04 | 7 / £782.59 | — | +7 / +£782.59 |
| P05 | 5 / £1,487.14 | — | **+5 / +£1,487.14** |
| P11 | 4 / £841.99 | 3 / £656.07 | +1 / +£185.92 |
| P12 | 9 / £1,853.07 (post-handback) | — (7–14 Dec cancellation aged out) | **+9 / +£1,853.07 continuing; 0 handback-aware** |
| P13 | 0 | 3 / £485.20 | −3 / −£485.20 |
| P06 | 0 (27 Nov booking aged out) | — | 0 (was +4 / +£948.60) |
| P01, P02, P07, P08, P09, P10, P14, P20 | 0 | — | 0 |

- kpi_pack `pickup_7d` (gross, confirmed) agrees: P04 2 / 7 / £782.59; P05 1 / 5 / £1,487.14; P11 1 / 4 / £841.99; P12 1 / 9 / £1,853.07.

### Pace vs STLY, other units
- **P04, P05, P06, P11, P13, P20: UNKNOWN: no STLY.** None of these units has a booking made on or before 4 Dec 2025; kpi_pack shows STLY 0, which is missing history.
- OTB next 30 (Smoobu = kpi_pack `pace_30` otb): P04 19 n / £2,334.11; P05 24 / £13,217.50; P06 6 / £1,461.15; P11 21 / £5,046.65; P13 18 / £3,613.13; P20 24 / £5,326.30.
- P02: kpi_pack 0 vs STLY 15 n / £1,626.21. Blocked on purpose, not assessed.

### 18 Oct base rises: running effect, recomputed with the two new bookings
**Method (unchanged):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33, room revenue (`total_gbp`), from the live pull.
- **Raised group (P01, P05, P06, P09, P11, P12): +49 n / +£12,603.36 including P06 and the P12 post-handback stay.** Yesterday +35 n / +£9,263.15. The +14 n / +£3,340.21 is exactly the two new stays.
- Made: 37 stays / 144 n / £31,830.23. Cancelled: 18 / 95 n / £19,226.87.
- **Like-for-like (excluding the 5 P06 stays on reopened nights, 19 n / £4,097.07):**
  - **Handback-aware: +21 n / +£6,653.22.** This adds P05 (+5 / +£1,487.14). The P12 28 Dec–6 Jan stay is excluded: under policy those nights are not ours, and like the P06 reopened nights they are newly opened inventory rather than demand at the raised price.
  - **Continuing: +30 n / +£8,506.29**, with the P12 stay counted (+9 / +£1,853.07). That stay was booked after a second base rise (284 → 299, 3 Dec 18:14:56Z) and new overrides, so it is not a clean read on the 18 Oct rise.
- Per unit: P01 0 / £0; **P05 +17 / +£6,402.35** (was +12 / +£4,915.21); P06 +25 / +£5,442.84 (like-for-like +6 / +£1,345.77); P09 −3 / −£244.70; P11 −3 / −£1,166.74; **P12 +13 / +£2,169.61** (was +4 / +£316.54; handback-aware +4 / +£316.54).
- **Comparison groups:**
  - P04 +57 n / +£7,094.93 (`total_gbp`; +£4,607.53 counting import-batch stays without basePrice as £0). Unchanged: P04's 30 Nov stay is unchanged and P04 had no new bookings.
  - P13 +24 n / +£4,219.45, unchanged but **no longer a comparison** (base raised 2 Dec).
  - Unraised (P02, P08, P10, P14, P20) +55 n / +£10,584.37, unchanged.
- Caveats as before: markup changes, stacked promotions, Reyhan's overrides, P06 reopenings, and only 1–22 bookings per unit.

### Eagle Wharf 13 / 19 (Smoobu 3593000 / 3593001), separate, NOT in portfolio KPIs
No reservation or block change since yesterday (same records, same `modifiedAt`).

| | Next 30 (4 Dec–2 Jan) booked / blocked / open | Next 60 (4 Dec–1 Feb) booked / blocked / open |
|---|---|---|
| Eagle Wharf 13 | 5 / 3 / 22 | 5 / 3 / 52 |
| Eagle Wharf 19 | 6 / 3 / 21 | 6 / 3 / 51 |

- **Change from yesterday is the window roll only:** the 3 Dec block night left both windows, and 2 Jan (booked on 13) entered.
- Blocks: "Blocked channel" 1–6 Dec on both. 13 is booked 29 Dec–2 Jan (Airbnb, room £884.16); 19 is booked 7–12 Dec (Airbnb, room £889.92). Open runs: 13 from 7–28 Dec and from 3 Jan; 19 from 13 Dec.
- 13's 27 Dec (£235, min 7) and 28 Dec (£301, min 6) still cannot start a stay before the 29 Dec arrival. No orphan at min 1.
- Smoobu price moves since yesterday: 13's 19 Dec £255 → £201; 19's 23–26 and 29–31 Dec up £11–£14 per night. The cause belongs to the pricelabs agent.

### Scott Ellis Gardens (Smoobu / PriceLabs 3588993), apartment level, not in portfolio KPIs
- **2 live reservations (unchanged):** Airbnb 21–26 Dec (room £1,481.76) and Airbnb 26–29 Dec (room £1,180.80). Booking.com 30 Dec–4 Jan stays cancelled (2 Dec 19:19, room £2,238.40). The Dispatcher's "3 reservations" counts the cancelled record.
- **Next 30 (4 Dec–2 Jan): 8 booked, 6 blocked, 16 open.** Yesterday 8 / 7 / 15: the 3 Dec block night left, and 2 Jan entered open. **Next 60: 8 / 6 / 46.**
- Open runs: 10–20 Dec (11 n; 10 Dec £333 min 3; 19 Dec £528 → £406) and **29 Dec onwards** (29–31 Dec £691 / £674 / £674, min 4; 3 Jan £302 → £374, min 4). NYE is still unsold.

### Per-property table
**Column sources:**
- Occ30 / ADR30 / RevPAR30: kpi_pack `last30` (4 Nov–3 Dec).
- Fwd occ30: Smoobu 4 Dec 07:21Z, 4 Dec–2 Jan, non-blocked nights, handback-aware (kpi_pack `market_occ_30` in brackets).
- Pace30: as above.
- Pickup 7d: bookings made 28 Nov–4 Dec, net of cancellations.

| Ref | Area | Occ30 | ADR30 | RevPAR30 | Fwd occ30 (mkt) | Pace30 Δ | Pickup 7d net | Class |
|---|---|---|---|---|---|---|---|---|
| P01 | Canary Wharf | 86.7% | £152.13 | £131.85 | no non-blocked night (block to 20 Dec, handback after) (41%) | UNKNOWN: no STLY | 0 | Unclassifiable: no inventory |
| P02 | Ladbroke Grove | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (53%) | not assessed (policy) | 0 | Not classified: blocked on purpose |
| P03 | Bayswater | UNKNOWN: not in Smoobu | UNKNOWN | UNKNOWN | closed (57%) | UNKNOWN | UNKNOWN | Not classified: blocked on purpose |
| P04 | Barking | 76.7%† | £129.20† | £99.05† | 63.3% 19/30 (27%) | UNKNOWN: no STLY | +7 / +£782.59 | Unclassifiable (60–85%, no STLY) |
| P05 | St John's Wood | 76.7% | £467.14 | £358.14 | 80.0% 24/30 (52%) | UNKNOWN: no STLY | +5 / +£1,487.14 | Unclassifiable (60–85%, no STLY) |
| P06 | Marylebone | 66.7% | £207.98 | £138.65 | 66.7% 6/9 non-blocked (52%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |
| P07 | Woolwich | 0.0% | UNKNOWN: 0 n | £0.00 | all blocked (29%) | UNKNOWN | 0 | Not classified: blocked on purpose |
| P08 | Islington | 23.3% | £130.25 | £30.39 | handed back (54%) | — | 0 | Not classified: handed back |
| P09 | Greenwich | 60.0% | £102.69 | £61.61 | handed back (44%) | — | 0 | Not classified: handed back |
| P10 | Ealing / Hanger Lane | 50.0% | £105.96 | £52.98 | handed back (34%) | — | 0 | Not classified: handed back |
| P11 | Camden | 56.7% | £179.26 | £101.58 | 70.0% 21/30 (50%) | UNKNOWN: no STLY | +1 / +£185.92 | Unclassifiable (60–85%, no STLY) |
| P12 | Mile End | 60.0% | £173.88 | £104.33 | **30.0% 3/10 to handback; continuing 30.0% 9/30** (47%) | **−7 n / −£1,238.30 / −61.8% handback-aware; continuing −18 n / −65.2%** | 0 handback-aware; +9 / +£1,853.07 continuing | **Soft (both views)** |
| P13 | Shepherd's Bush (one flat) | 73.3% | £133.34 | £97.78 | 64.3% 18/28 (49%) | UNKNOWN: no STLY | −3 / −£485.20 | Unclassifiable (60–85%, no STLY) |
| P14 | Primrose Hill (special setup) | 0.0% | UNKNOWN: 0 n | £0.00 | 0% 0/30 (47%) | UNKNOWN: no STLY | 0 | **Soft** (numbers only, per policy) |
| P15–P19 | Bow, Little Venice, St John's Wood, Fulham, Kings Langley | UNKNOWN: not mapped | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Unclassifiable |
| P20 | Canary Wharf (Waterford) | 56.7% | £185.87 | £105.32 | 80.0% 24/30 (41%) | UNKNOWN: no STLY | 0 | Unclassifiable (60–85%, no STLY) |

† P04 mixes bases (import-batch stays carry the Smoobu `price`).

**Classes:** Compressed 0; On track 0; Soft 2 (P12, P14); Unclassifiable 11 (P01, P04, P05, P06, P11, P13, P20, P15–P19); Not classified 6 (P02, P03, P07 policy blocks; P08, P09, P10 handed back). **No class change.**
- If Corentin confirms P12 continues, P12 stays Soft on the continuing numbers.
- Forward moves are all window roll:
  - P06 7/10 → 6/9 (booked 3 Dec left).
  - P11 20/30 → 21/30 (open 3 Dec left, booked 2 Jan entered).
  - P12 3/11 → 3/10 (open 3 Dec lapsed).
  - P04, P05, P13 and P20 unchanged.

**Next 30 and next 60, Smoobu, handback-aware (from 4 Dec):**

| Ref | Next 30 booked / revenue | Next 60 booked | Share | Next 60 revenue |
|---|---|---|---|---|
| P01 | 0/0 (all blocked) | 0/0 | — | £0 |
| P04 | 19/30 / £2,334.11 | 20/60 | 33.3% | £2,468.70 |
| P05 | 24/30 / £13,217.50 | 28/60 | 46.7% | £14,914.76 |
| P06 | 6/9 / £1,461.15 | 6/9 | 66.7% | £1,461.15 (block from 13 Dec) |
| P11 | 21/30 / £5,046.65 | 21/60 | 35.0% | £5,046.65 |
| P12 | 3/10 / £766.54 (continuing 9/30 / £2,001.92) | 3/10 (continuing 12/60) | 30.0% (20.0%) | £766.54 (£2,619.61) |
| P13 | 18/28 / £3,613.13 | 18/58 | 31.0% | £3,613.13 |
| P14 | 0/30 / £0 | 0/60 | 0% | £0 |
| P20 | 24/30 / £5,326.30 | 24/60 | 40.0% | £5,326.30 |
| **Total** | **115/197 = 58.4% / £31,765.37** (continuing 121/217 = 55.8% / £33,000.75) | **120/377** (129/427) | **31.8%** (30.2%) | **£33,597.23** (£35,450.30) |

**Last 365 nights** (kpi_pack `last365`, 4 Dec 2025–3 Dec 2026). Changed since yesterday: P02, P05, P06, P12, P13, P20.

| Ref | Occ | ADR | RevPAR | Revenue |
|---|---|---|---|---|
| P01 | 46.6% | £173.47 | £80.79 | £29,489.53 |
| P02 | 77.5% | £129.79 | £100.63 | £36,729.55 |
| P05 | 63.6% | £382.48 | £243.11 | £88,736.15 |
| P06 | 41.1% | £232.44 | £95.52 | £34,865.92 |
| P07 | 11.5% | £133.90 | £15.41 | £5,623.70 |
| P08 | 41.9% | £172.44 | £72.28 | £26,382.63 |
| P09 | 44.1% | £114.17 | £50.36 | £18,381.24 |
| P10 | 42.7% | £113.44 | £48.48 | £17,696.55 |
| P11 | 82.2% | £174.60 | £143.51 | £52,380.97 |
| P12 | 79.2% | £194.96 | £154.36 | £56,342.91 |
| P13 | 83.8% | £156.52 | £131.22 | £47,894.48 |
| P14 | 2.7% | £409.84 | £11.23 | £4,098.40 |
| P20 (short history) | 10.1% | £174.29 | £17.67 | £6,448.72 |

P03, P04 and P15–P19: UNKNOWN (kpi_pack null).

**Booking profile** (kpi_pack `booking_profile`, confirmed bookings, last 365):
- **Changed since yesterday:**
  - P05: 63 bookings (was 62), lead 44 d, stay 4 n, Airbnb 100%.
  - P12: 76 (was 75), lead 31 d, stay 4 n, Booking.com 89.5 / Airbnb 10.5% (includes the post-handback stay).
  - P02: 68 (was 69; the Dec-2025 row left), lead 37 d, stay 4 n, Airbnb 54.7 / Booking.com 42.1 / Direct 3.2%.
- **Unchanged:**
  - P01: 20 bookings, lead 15 d, stay 5 n; Airbnb 79.9 / Website 13.3 / Booking.com 6.8%.
  - P04: 10, 13 d, 4 n; Airbnb 82.0 / Booking.com 18.0%.
  - P06: 37, 12 d, 4 n; Airbnb 76.0 / Booking.com 24.0%.
  - P07: 5, 3 d, 4 n; Airbnb 100%.
  - P08: 22, 15 d, 6 n; Airbnb 77.3 / Booking.com 22.7%.
  - P09: 25, 18 d, 5 n; Airbnb 57.3 / Booking.com 41.2 / Direct 1.5%.
  - P10: 22, 12 d, 5 n; Airbnb 69.3 / Booking.com 27.6 / Website 3.1%.
  - P11: 74, 26 d, 4 n; Booking.com 55.0 / Airbnb 43.1 / Agoda 1.9%.
  - P13: 86, 22 d, 3 n; Booking.com 52.1 / Airbnb 47.0 / Agoda 0.9%.
  - P14: 1, 57 d, 10 n; Airbnb 100%.
  - P20: 11, 8 d, 4 n; Airbnb 100%.

### Orphan gaps, next 30 / 60
- **Source:** Smoobu `/api/rates`, 4 Dec 07:21Z. P13 is read as one calendar.
- **Definition:** an open run where no arrival night's minimum stay fits before the next booking, block or handback.

**Result: 1 orphan night in the next 30 (unchanged); 0 in days 31–60. Same in both P12 views.**

| Ref | Night(s) | Smoobu price / min today | Status |
|---|---|---|---|
| **P13** | **9 Dec** | £162 / £164 (twins), min 2 | **ORPHAN, day 3.** Single night between the 7–8 Dec block and the 10 Dec arrival. |
| P12 (handback-aware) | 7–13 Dec | £1,757, min 3 every night | Not an orphan. 12–13 Dec min went 2 → 3, so in the policy view 12 and 13 Dec can only sell inside stays that start on or before 11 Dec. |
| P12 (continuing) | 7–27 Dec (21 n); 6 Jan–1 Feb | £238–£298, min 3 (26–27 Dec min 2) | Not orphans. The new stay ends on 6 Jan, and 6 Jan onwards is open at min 3. |
| P11 | 8 Dec | £277, min 1 | Single night, sellable, unsold (day 7). |
| P11 | 23–25 Dec | £836, min 3 / 2 / 2 | Exact-only. |
| P04 | 13–15 Dec | £493, min 3 | Exact 13–16 Dec stay only. |
| P05 | 7–8 Dec; 13–14 Dec | £850; £893, min 2 | Exact 2-night runs. |
| P06 | 6–7 Dec | £565, min 2 | Exact 2-night run. |

**Single nights at min 1 (bookable):** P05 21 Dec £2,218 and 29 Dec £2,622; P06 12 Dec £539; P11 8 Dec £277; P20 26 Dec £633.

### Gaps to fill (open nights next 30, 4 Dec–2 Jan, Smoobu 4 Dec 07:21Z): 82 nights handback-aware (96 continuing)
- **P12 (7 handback-aware):** 7–13 Dec (£1,757, min 3). **Continuing adds 14 nights:** 14–27 Dec (£3,658).
- **P13 (10):** 9 Dec (£162 / £164, orphan); 13–21 Dec (9 n, £2,078 / £2,119, min 2).
- **P04 (11):** 6–9 Dec (£639); 13–15 Dec (£493, exact); 20–23 Dec (£819).
- **P11 (9):** 8 Dec (£277); 14–18 Dec (£1,020); 23–25 Dec (£836).
- **P05 (6):** 7–8 Dec (£850); 13–14 Dec (£893); 21 Dec (£2,218, min 1); 29 Dec (£2,622, min 1).
- **P06 (3):** 6–7 Dec (£565, min 2); 12 Dec (£539, min 1).
- **P20 (6):** 14–18 Dec (£1,506, min 3 / 3 / 3 / 2 / 2); 26 Dec (£633, min 1).
- **P14 (30):** every night at £565 (special setup, numbers only).
- **Check:** 7 + 10 + 11 + 9 + 6 + 3 + 6 + 30 = **82 = 197 − 115**. Continuing: 82 + 14 = **96 = 217 − 121**.

### Notes for Corentin (confirm, not new proposals)
1. **P12: is it still ours after 13 Dec?** The Smoobu handback block (14 Dec 2026–29 Jun 2029) was removed at 3 Dec 18:55. The flat has been open for sale since then, and a 9-night Booking.com stay (£1,853.07 room) was sold 17 minutes later.
   - Reyhan's PriceLabs overrides (7 Dec–28 Feb) and base change (284 → 299) were made 40–60 minutes before the block came off.
   - Per the standing rule, Reyhan's change conflicts with `policy.json` handbacks.P12, so it goes to Corentin as **confirm or revert**.
   - If confirmed: update policy (last night, block dates) so that P12 forward numbers switch to the continuing view.
   - If reverted: the 28 Dec–6 Jan guest stay needs handling, and P12 is open for sale now.
2. **P13 7–8 Dec block** still strands 9 Dec (day 3); confirm it is intended.
3. **P05 6–11 Feb paid 0.689× the Smoobu rate at booking** (gap £671.86). No policy stay discount applies at 5 nights. This updates a-airbnb-rules (the channel agent owns the total).

Data gaps:
- **Who removed the P12 Smoobu block:** NOT CHECKED (the Smoobu API carries no user). Whether the owner agreed to continue: NOT CHECKED.
- **Smoobu rate at the P12 booking minute (3 Dec 19:12):** NOT CHECKED. The last push before it (18:14:50Z, £2,493) is used. Booking.com rate plan and promotions on that booking: NOT CHECKED (Standard and Weekly are computed from policy, not observed).
- **PriceLabs price before the P05 booking (6–10 Feb):** NOT CHECKED (no snapshot covers February). Which Airbnb rules applied: NOT CHECKED.
- **Cause of the P12 4–7 Dec `modifiedAt` touch (3 Dec 10:04:23):** NOT CHECKED (amounts unchanged).
- **STLY:** none on or before 4 Dec 2025 except P02 and P12. Pace is UNKNOWN for P01, P04–P11, P13, P14 and P20.
- **Lapsed-night values** are Smoobu list prices, not lost revenue.
- **Smoobu pagination:** the full pull missed 2 records and duplicated 2 ids; month pulls recovered them. Live rows reconcile with the CSV (728 vs 727; the difference is the P02 Dec-2025 row outside the window).
- **P04 import batch** (no basePrice): affects P04 last30 and the base-rise comparison. P04 last365 and pace are null (kpi_pack).
- **Market, comps, channel checks:** kpi_pack `missing` lists `market.csv`, `comps.csv` and `channel_checks.csv` as empty for 4 Dec, so ARI, RGI and price percentiles are null.
- **Missing from kpi_pack:** P03 not in Smoobu; P08, P09 and P10 forward occupancy null (handback); P15–P19 not mapped. The pack is inconsistent on P12: pace and pickup follow the continuing view, the portfolio here follows policy.
- **Revenue scope:** room only (cleaning and extra-guest fees excluded). P12 Booking.com room revenue includes VAT (Smoobu VAT element included in basePrice).
- **PriceLabs connector:** 2 live calls (`get_user_logs` for 2699998, 28 Nov–4 Dec; `get_listing_prices` for 3166592, 5–11 Feb). Other PriceLabs facts come from `data/snapshots/2026-12-03/raw/` and `data/snapshots/2026-12-04/raw/`.
