## Channel parity

Run date D = 2026-12-14 (Monday, GMT). I read `data/policy.json` first and do not re-raise anything it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only) and the Visibility Booster, the +15% Booking.com markup and derived rate plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block) and P12 (handback, last night 13 Dec) are reported as numbers only.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, fetched **2026-12-14T07:05:42Z** (`ch14/smoobu_rates14.json`), compared with the 13 Dec 07:06:19Z file.
- **Smoobu GET `/api/reservations` + `/price-elements`** (amounts, dates and types only, no guest fields):
  - `modifiedFrom` 13 Dec (07:05:44Z) returns **2 records**: the new P13 Airbnb stay, and P11 Booking.com 19-23 Dec. The P11 record was re-saved 13 Dec 13:39 with no change in amount or dates against `reservations.csv` of 13 Dec.
  - `created_from` 14 Nov for 3588993/3593000/3593001 (07:08:09Z) returns 8 records, the same as yesterday less EW19 7-13 Dec. That stay departed 13 Dec and drops out of the API's default range. It was not cancelled.
- **PriceLabs** (one call at a time):
  - `get_user_logs` (listing, 13-14 Dec): 49 entries, all Reyhan's. 9 are at 01:31-01:44Z (yesterday's) and **40 at 16:30:10Z-16:37:09Z** (new; §9). There are none on 14 Dec.
  - `get_customizations` 3090701.
  - `get_listing_prices` 3090701 for 3 Jan with reason.
  - The raw price files for 13 and 14 Dec.
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), **07:07:25Z-07:12:21Z**, 55 searches (43 tight, 12 wide). One JSON per search is in `ch14/air/*.json` (URL, dates, search guests, timestamp). "Room" = first price line minus cleaning, before taxes.
- **`channel_checks.csv` (14 Dec)**: copied forward from 13 Dec, and 54 Airbnb rows appended under `flock .channel_checks.csv.lock`. Scott Ellis rows use £165 per stay (§3c).
- **Booking.com live: NOT CHECKED.** One plain search (Marylebone, 24-26 Dec, search guests 2) at **07:09:14Z** returned HTTP 202 with an AWS WAF challenge (`ch14/bk/search.html`, 8,864 bytes). I did not try to get past it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403, vrbo.com/12037367, 07:09:17Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch files: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/ch14/`. Scripts: `.../ch14s/`.)

### 1. New P13 Airbnb stay 15-22 Dec, and the hidden Airbnb layers (a-airbnb-rules), day 46

**Correction to the brief: the room is £773.06 (£110.44/n), not £623.06 (£89.01/n).**

Smoobu price elements:

| Element | Amount |
|---|---|
| Base Price | **£773.06** |
| Cleaning | £150 |
| Total `price` | £923.06 |
| Commission | £143.08 (**15.5% of £923.06**, host-side) |
| "Cancellation Payout" (label on every Airbnb record; type is "modification of booking") | £779.98 |

- PriceLabs 3090701 `ADR` = **110.44** on 15-21 Dec, with `booked_date` 13 Dec.
- `reservations.csv` `total_gbp` is the room (£773.06), and cleaning is listed separately. The commission must not be subtracted again.
- Booking details:
  - Airbnb listing 1587576514709814818 (Smoobu 3090701).
  - Created 13 Dec 15:27 (Smoobu clock). Lead 2 nights, 7 nights.
  - The booking came before Reyhan's 16:32Z P13 edits and the 16:33Z push. The prices in force were therefore the 13 Dec 07:06Z Smoobu rates, and these equal today's PriceLabs `booked_price`.

**Price at booking (3090701, 15-21 Dec, 13 Dec Smoobu = PriceLabs `price`):** 172 / 174 / 180 / 189 / 211 / 198 / 197 = **£1,321**. PriceLabs `user_price` was £1,330.

| Step | Factor | Room | Cut |
|---|---|---|---|
| Smoobu / PriceLabs 13 Dec | 1.000 | £1,321.00 | - |
| Policy expectation (Weekly 15%) | 0.850 | £1,122.85 | (paid is **-31.2%, -£349.79**) |
| Hidden 0.9 (lead 2 is inside the ~57-day window) | 0.900 | £1,188.90 | -£132.10 |
| Weekly 15% (visible on P13 7-night cards) | 0.850 | £1,010.57 | -£178.34 |
| Last-minute 15% (on every synced flat's card at lead 1-26) | 0.850 | £858.98 | -£151.59 |
| A further 0.9 (fits P13's Smoobu Airbnb rule "last-minute -10% within 14 days", policy 21 Oct) | 0.900 | **£773.08** | -£85.90 |
| **Paid** | **0.5852** | **£773.06** | **2p from the fit** |

- **Which layer explains it:**
  - The "~50%" comes from an arithmetic slip. The real ratio is **58.5% of the PriceLabs total** (or 58.1% of `user_price`).
  - The stay carries the same four-factor stack (0.9 x 0.85 x 0.9 x 0.85 = 0.585) seen on P05 12-21 Jan on 8 Dec. That is the public card's 0.765 (hidden 0.9 + Weekly) plus **an off-card 0.765** (0.85 x 0.9).
  - Two last-minute rules most likely stack: Airbnb's Last-minute 15% and the Smoobu P13 rule of -10% within 14 days. This is an **estimate**, because the Airbnb breakdown is not seen. Other factor orders give the same product.
- **Ruled out:**
  - Monthly 25% (t-p13-monthly25-0512): it needs 28+ nights, and 0.9 x 0.85 x 0.75 = £757.92 (£15 off).
  - A special offer or inquiry offer: no product with a round special-offer figure fits. A special offer cannot be fully excluded until someone checks the Airbnb thread or reservation breakdown.
  - PriceLabs: no P13 weekly discount exists (`weekly_discount_on` false), and the last-minute setting is "No discount within 14 days".
- £110.44/n sits just above the PriceLabs minimum of £110. Airbnb does not see that minimum, so the closeness is coincidental (the product fits to 2p).
- On the public-card basis (0.765, £1,010.57) the stay paid **-£237.51 (-23.5%)**.
- `rate_leak_next_30` misses this stay: the pack uses 3064856 for P13, and 3064856 shows these nights as available=False with no booking status. On 3090701: **7 n, -41.5%** vs `booked_price`.

**a-airbnb-rules ledger** (method unchanged: paid / 0.9 - paid):
- Add **+£85.90** for P13 15-22 Dec. This is an estimate: the four-factor fit is 2p off and the breakdown is not seen.
- **New totals: £5,003.56 confirmed (unchanged) / £6,357.25 including estimates** (was £6,271.35).

**Cut-off: still lead 57 yes / 58 no** (P12, search guests 2, 07:08:15Z-07:08:27Z):

| Check-in (lead) | Room / Smoobu | Visible line | Effective |
|---|---|---|---|
| 8 Feb (56) | 0.900 (£567.90 / £631) | none | 0.900 |
| **9 Feb (57)** | **0.900** (£571.50 / £635) | none | 0.900 |
| **10 Feb (58)** | **1.000** (£665 / £665) | Early booking -£36.00 (5.4%) | 0.946 |
| 11 Feb (59) | 1.000 (£695 / £695) | Early booking -£72.15 (10.4%) | 0.896 |

- Last-minute steps are unchanged: lead 27 = 0.9 + visible 10% = 0.810 (P12 10-13 Jan; P13 0.811; P20 0.812). Lead 28 = 0.855, with the 5% folded in (P12 11-14 Jan).
- At lead 0 the hidden 0.9 is skipped again (0.850): P04 1657 14-16 Dec, P06 14-16 Dec, P20 14-17 Dec.

### 2. P13 Airbnb cards after the +33-50% moves (both twins, search guests 4)

| Stay (lead) | 3064856 Smoobu -> room after | 3090701 Smoobu -> room after | x Smoobu | vs 13 Dec |
|---|---|---|---|---|
| 15-22 Dec | booked twin: **not offered** | booked: **not offered** | - | correct (linked block works) |
| **22-27 Dec** | £1,315 blocked: **not offered** | £1,447 blocked: **not offered** | - | correct. The +37-51% sits on booked/blocked nights and sells nothing (tight 07:07:26Z, wide 07:11:32Z) |
| 3-6 Jan (20) | £494 -> **£377.91** | £515 -> **£393.96** | 0.765 (Last-minute folded) | new |
| **3-10 Jan, 7 n (20)** | £1,154 -> **£882.80** (Weekly -£155.80) | £1,206 -> **£922.56** (Weekly -£162.84) | 0.765 | +8.7% / +8.6% (was £812.40 / £849.14) |
| 10-13 Jan (27) | £470 -> £381.28 (Last-minute -£41.72) | £491 -> £398.29 | 0.811 | new |
| 17-20 Jan (34) | £536 -> £482.40 | £509 -> £458.10 | 0.900 | new; the twin order flips here (3064856 dearer) |
| **3-31 Jan, 28 n** | £4,874; Monthly **-£1,218.50 (25.0%)** -> £3,655.50; guest £3,687.53 | £4,777; Monthly -£955.40 (20.0%) -> £3,821.60; guest £3,848.48 | 0.750 / 0.800 host side | 3064856 **-£243.70 vs policy 20%** (was -£238.20) |

- The cards follow today's Smoobu exactly, so the January rise has reached Airbnb.
- Weekly vs policy: 3-10 Jan is **-£98.10** (3064856) and **-£102.54** (3090701), both -10.0% (hidden 0.9).
- **Why January rose (3090701, 3 Jan 156 -> 169):**
  - The PriceLabs reason chain today is base 270 -> seasonality -14% (232) -> demand -7% (215) -> **occupancy -16%** (180) -> **Reyhan's DSO -6%** (169).
  - **No Booking Recency factor is in the chain.** The customization itself is **still ON** (`booking_factor_on` true, default: 5-15% off the next 30 days when there have been no bookings for 15-45 days). It was not removed (t-p13-recency-0512 is not actioned).
  - So the rise is consistent with the recency discount lapsing after the 13 Dec booking, partly offset by the new -6% DSO. Yesterday's chain was not captured, so the exact split is **NOT CHECKED**.
- Twins on 15-21 Dec: both are now closed (3064856 shows available=False), so t-p13-identical-1312 is moot for those nights.
- Twins from 3 Jan: they differ by 4-5% (3-10 Jan £1,154 vs £1,206; 17-20 Jan £536 vs £509). That is consistent with the "slightly different" rule.

### 3. Scott Ellis (3588993; Airbnb listing 1823298025501355473)

**a) Special offer 20% (day 23): still 0.72 on every card.** Search guests 4; 17-20 Dec and 1-3 Jan were repeated at 2, with identical results.

| Stay | Smoobu 14 Dec (13 Dec) | Room after Special offer | x Smoobu | Gap vs Smoobu |
|---|---|---|---|---|
| 17-20 Dec | £1,343 (£1,381) | £966.96 | 0.720 | -£376.04 |
| **29 Dec-2 Jan** | **£3,065** (£3,395, -9.7%) | **£2,206.80** (was £2,444.40) | 0.720 | **-£858.20** |
| **29 Dec-3 Jan** (5 n) | **£3,687** (£3,936) | **£2,654.64** | 0.720 | **-£1,032.36** |
| **30 Dec-3 Jan** | **£2,869** (£3,036) | **£2,065.68** | 0.720 | **-£803.32** |
| 1-3 Jan | £1,253 (£1,230) | £902.16 | 0.720 | -£350.84 |
| 31 Dec-3 Jan | £2,096 | not offered (31 Dec min 4) | - | OK |
| 24-28 Jan | £1,230 | £885.60 | 0.720 | -£344.40 |

- **The 29-31 Dec -9 to -11% move was not overnight and not the algorithm.**
  - At **13 Dec 16:35:48Z-16:35:53Z** Reyhan replaced the 11 Dec NYE DSOs (+20% / +30%) with **29-30 Dec +10% min 4 and 31 Dec +20% min 4**. These were pushed at 16:36Z.
  - Smoobu 29/30/31 Dec are now 818 / 773 / 843 (were 900 / 867 / 939).
  - The same change was made on EW19 at 16:37:05Z-16:37:09Z (§8).
- With the Special offer still on, guests pay 0.72 x a lower NYE price. Corentin: confirm or revert the DSO cut, and end or keep the Special offer (day 23).
- Setting: Airbnb listing 1823298025501355473 > Pricing > Discounts > Special offer / New listing promotion.

**b) SEG 31 Dec min 4: live and consistent.** 31 Dec-3 Jan is not offered, and 3 Jan onward is booked (Booking.com 3-24 Jan), so 31 Dec can only be sold inside 29 Dec-2 Jan, 29 Dec-3 Jan or 30 Dec-3 Jan, all of which are offered. 29-30 Dec min 4 and 1-2 Jan min 2 are also consistent.

**c) t-seg-fee-1312: the +£15 per stay is still there.**
- Every card line = 0.9 x Smoobu + **£165**, at search guests 2 and 4 and for 2-5 nights alike:
  - 17-20 Dec £1,373.70 = £1,208.70 + £165.
  - 1-3 Jan £1,292.70 = £1,127.70 + £165.
  - 29 Dec-2 Jan £2,923.50 = £2,758.50 + £165.
- The Special offer is exactly 20% of the room part (£241.74 = 20% of £1,208.70), so the £165 sits outside the discount. That is how a cleaning fee behaves.
- An extra-guest fee is ruled out (identical at 2 and 4 guests). A per-night fee is ruled out (the same £15 at 2 and 5 nights).
- The card shows no separate fee line ("3 nights x £457.90", "Special offer", "Total"), so whether the fee is cleaning £150 -> £165 or another per-stay fee is **NOT CHECKED**. EW13/EW19 cards still reconcile with £150.
- Check: Airbnb listing 1823298025501355473 > Pricing > Fees.

**d) t-seg-bcom-1112 (Booking.com 3-24 Jan, 21 n): promotions NOT CHECKED.**
- Booking.com cannot be read without bypassing the WAF (07:09:14Z challenge). The extranet needs a login. Smoobu price elements carry no promotion names.
- Smoobu figures (unchanged): room **£3,828.68** incl. VAT, £150 cleaning, total **£3,978.68**, **£182.32/n**, commission £596.80 (15.0%).
- That is -£1,730.32 (-31.1%) vs the Weekly plan at booking (£5,559.00). Ask Corentin: Booking.com extranet (Scott Ellis) > Promotions.

### 4. P12 Mile End: still sold on Airbnb from 15 Dec (day 11)

Smoobu 2699998: 13-14 Dec are closed and **15-27 Dec are open**. Reyhan added two DSOs at 16:30Z on 13 Dec, after the handback: **15-17 Dec -4% min 3** and **21-23 Dec (fixed) min 3**. Airbnb listing 1414703602412646285, search guests 2:

| Stay | Smoobu | Room after | x Smoobu |
|---|---|---|---|
| **15-18 Dec** | £625 | **£478.11** (was £487.29) | 0.765 (tight 07:08:04Z, wide 07:12:00Z, 170 cards) |
| 20-23 Dec | £666 | £509.48 | 0.765 |
| **24-27 Dec** | £744 | **£569.15** | 0.765 |
| 26-28 Dec | £514 | £393.20 | 0.765 |

- Airbnb is selling nights we do not manage (policy `handbacks.P12`: last night 13 Dec, blocked 14 Dec 2026-21 Oct 2027). Smoobu has open, priced nights.
- Settings:
  - Smoobu > Calendar > 2699998: re-block from 15 Dec, except the booked 28 Dec-5 Jan.
  - Airbnb 1414703602412646285 > Calendar: close.
- If P12 is now continuing instead, update `policy.handbacks.P12`.
- Reyhan's new P12 DSOs: confirm or revert.

### 5. t-p04-doublebook, day 45: 1455 still sells booked P04 nights; 22-23 Dec min 2 still live

Wide searches, search guests 2, 07:10:21Z-07:10:58Z:

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 (room after) |
|---|---|---|---|
| **16-19 Dec** | **booked** | **£594.06** (same) | not offered |
| **2-5 Jan** | **booked** | **£599.41** (same) | not offered |
| **2-4 Jan** | **booked** | **£451.77** (same) | not offered |
| 14-16 Dec (lead 0) | open £310, min 2 | £455.60 | £263.50 (0.850) |
| **22-24 Dec (2 n)** | **open £340, min 2** | not offered | **£260.09** (0.765; £129 cleaning) |
| 20-23 Dec | open £494 | not offered | £377.90 (0.765) |
| 4-7 Jan | open £430 | £561.16 (same) | £328.94 (0.765) |

- The 1455 booked-night prices are identical for the third day (static, unsynced).
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block 16-19 Dec and 2-4 Jan now. Then block all, or unlist and map to 3562176.
- **P04 22-23 Dec min 2 (Reyhan, 13 Dec 01:35:50Z) is still live.** Reyhan's 16:35Z edits on P04 (13 Dec -3%, 20-21 Dec -3%, 4-7 Jan -6%, 10-14 Jan -6%, all min 3) did not touch 22-23 Dec. It conflicts with the min-3 rule (Corentin 24 Oct): **confirm or revert**. The same applies to 14-15 Dec min 2 (Reyhan 8 Dec), which is bookable today.

### 6. Booking.com since 24 Oct, and the +15% check

From `reservations.csv` (mapped flats; the P04 20-23 Nov triplicate counted once; room incl. VAT; `ch14s/bk24.py`):

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| **14 Dec, continuing** | **34, £26,919.51** | **18, £14,913.91** | **16, £12,005.60 (44.6% of £)** |
| **14 Dec, handback-aware** | **33, £25,066.44** | **17, £13,060.84** | **16, £12,005.60 (47.9% of £)** |
| Memo: Scott Ellis (unmapped) | 3-24 Jan £3,828.68 confirmed; 30 Dec-4 Jan £2,238.40 cancelled | - | - |

- These are unchanged. The latest Booking.com `booked_on` is still 8 Dec. The P11 19-23 Dec record was re-saved 13 Dec 13:39 with no change.
- **t-bcom-markup-2511: still 0 of 5** (WAF 07:09:14Z).
- For a screenshot, Standard should be ceil(Smoobu x 1.15):

| Flat / night | Standard |
|---|---|
| P06 24 Dec | **£437** |
| P06 25 Dec | **£466** |
| P12 25 Dec | £290 |
| Scott Ellis 30 Dec | **£889** |
| Scott Ellis 31 Dec | **£970** |
| P20 26 Dec | £587 |

### 7. Airbnb monitoring: bookings made in the last 14 days vs the 14 before

- Basis: Smoobu `reservations.csv`, channel Airbnb, by `booked_on`, mapped refs. Last 14 = **30 Nov-13 Dec**; prior 14 = **16-29 Nov**.
- Paid = room before cleaning, extra-guest fees and commission (`ch14s/air14.py`).
- Scott Ellis and Eagle Wharf come from Smoobu API reads (`created_from` 14 Nov). EW19 7-13 Dec is taken from the 13 Dec read because it has departed.
- The unsynced P04 1455: NOT CHECKED.

| Ref | Last 14: bookings / nights / £ / £ per night | Prior 14: bookings / nights / £ / £ per night (+ since cancelled) |
|---|---|---|
| P04 | 1 / 4 / £437.58 / **£109.39** | 4 / 16 / £2,054.57 / £128.41 (+1 cancelled, 3 n, £338.12) |
| P05 | 2 / 14 / £3,404.88 / £243.21 | 0 |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.62 | 3 / 10 / £2,230.46 / £223.05 |
| **P13** | **1 / 7 / £773.06 / £110.44** (new, 13 Dec) | 0 |
| P20 | 1 / 7 / £975.36 / **£139.34** | 2 / 4 / £1,140.55 / £285.14 (+1 cancelled, 1 n, £343.33) |
| **Portfolio (mapped)** | **6 / 40 / £7,675.88 / £191.90** | **9 / 30 / £5,425.58 / £180.85** (+2 cancelled, 4 n, £681.45) |
| **SEG (Scott Ellis 3588993)** | **0** | 2 / 8 / £2,662.56 / £332.82 |
| **EW (Eagle Wharf 13+19)** | 5 / 29 / £4,580.28 / £157.94 | 0 |

- **Window roll:** a P04 29 Nov booking moved from last to prior, and SEG 29 Nov (26-29 Dec) moved to prior. The 15 Nov P13 and P05 records and one P20 booking left the prior window. The P13 15-22 Dec stay entered the last window.
- **Mapped portfolio:**
  - Bookings 9 -> 6 (-33%), nights +33%, £ +41.5%, £/night +6.1%.
  - The P13 stay's **£110.44/n** is the second lowest in the window after P04 (£109.39). P13's previous Airbnb booking (15 Nov) paid £156.31/n.
  - P20 £/night -51% (£285.14 -> £139.34); P04 -15%.
- **SEG:** no Airbnb booking for 14 days. Its only booking since 29 Nov is the Booking.com 3-24 Jan stay.
- **EW:** 5 vs 0 (new listings), all at 0.72 or 0.765.

### 8. EW13 16 Dec, EW19 NYE, P20 capacity, P06

**EW13 16 Dec (£400, min 1): still live and still sold at 0.72.**
- Smoobu 16 Dec = £400, min 1 (Reyhan's 01:44Z DSO stands; no change at 16:36Z).
- Airbnb 1830618525454456201 (search guests 2, 07:08:30Z): 16-17 Dec card £510.00 = 0.9 x £400 + £150, Special offer -£72.00, **total £438.00; room after £288.00 (0.72, -£112 vs £400)**.
- The wide control (07:12:21Z, 212 cards) did not return it. EW19 16-17 Dec is not offered (min 3: correct).
- EW13 is now also open 20-28 Dec (card for 20-23 Dec £421.92, 0.72 of £586). Corentin: confirm or revert the £400 orphan price.

**EW19 NYE** (1831296715867275872; search guests 2; 07:08:39Z-07:08:41Z):
- Reyhan, 16:37:05Z-16:37:09Z: 29-30 Dec +10% min 4, 31 Dec +20% min 4, and 14-17 Dec -2% min 3.
- 30 Dec-3 Jan: Smoobu **£1,136** (was £1,201) -> room **£817.92** (0.72, gap **-£318.08**; was £864.72).
- 31 Dec-4 Jan: £990 -> **£712.80** (-£277.20).
- 17-20 Dec: £691 -> £497.52 (0.72).
- EW13 is not offered on the NYE stays (booked 29 Dec-3 Jan: correct).

**P20 Waterford Court** (1791529331262420081):
- **Capacity, day 26: not changed.** 26-27 Dec is offered at **6** search guests (07:08:51Z): line £649.00 = £459 + £150 + **£40 extra guest**, Last-minute -£68.85, total £580.15. Policy max is 4. Setting: Airbnb listing 1791529331262420081 > Guests 4 (Corentin: confirm or revert).
- 26-27 Dec at 2 search guests: £390.15 (0.765 of £510).
- 14-17 Dec (lead 0): £650.25 (0.850 of £765).
- 10-13 Jan: £470.83 (0.812 of £580; includes Reyhan's new -6% DSO on 10-14 Jan).
- Booking.com Standard for 26 Dec should be £587: NOT CHECKED.

**P06 Marylebone** (policy block, numbers only; 1671691529957957272, search guests 2):
- **4-7 Jan and 10-13 Jan: not offered** (07:09:40Z, 07:09:57Z). This is consistent with Smoobu 3288517 being blocked 27 Dec-14 Feb (booked 27 Dec-3 Jan; block from 4 Jan). Card and calendar agree.
- 14-16 Dec (lead 0): £498.95 (0.850 of £587). 15-17 Dec: £453.64 (0.765 of £593).
- 24-27 Dec: **£914.17** (0.765 of £1,195, -£280.83). 24-26 Dec is not offered (24 Dec min 3: correct).
- Reyhan, 16:33Z: removed 13 Dec min 4 and set 13 Dec +2% min 3 (a past night).

### 9. New PriceLabs edits since yesterday's run: confirm or revert

`get_user_logs` (13-14 Dec) shows **40 new entries, all Reyhan's, 13 Dec 16:30:10Z-16:37:09Z**. These are DSO saves, and each save pushes, which explains the 16:30-16:37Z push wave. (Some are Vrbo or twin copies "from parent".) For t-pl-push-1811: this was a manual-edit push, not an algorithm refresh.

| Flat | Edits |
|---|---|
| **P12 2699998 (post-handback)** | 15-17 Dec -4% min 3; 21-23 Dec fixed min 3 (16:30Z) |
| **P11 3064196** | 14-16 Dec -2%; 23 Dec min 3; 3-7 Jan -6%; 10-14 Jan -6% (16:31Z) |
| **P13 3064856 (+3090701, +Vrbo)** | 13-16 Dec -5% min 3; 17-18 Dec min 2; 3-7 Jan -6%; 10-14 Jan -6% (16:32Z, after the 15:27 booking) |
| **P05 3166592** | 4-7 Jan -4% (16:33Z) |
| **P06 3288517** | 13 Dec DSO replaced (+2% min 3) (16:33Z) |
| **P20 3547481** | 3-7 Jan -6%; 10-14 Jan -6% (16:34Z) |
| **P04 3562176** | 13 Dec -3%; 20-21 Dec -3%; 4-7 Jan -6%; 10-14 Jan -6% (16:35Z) |
| **Scott Ellis 3588993** | 29-30 Dec +10% min 4; 31 Dec +20% min 4 (replacing +20% / +30%) (16:35Z) |
| **EW13 3593000** | 3-7 Jan -4%; 10-14 Jan -4% (16:36Z) |
| **EW19 3593001** | 14-17 Dec -2%; 29-30 Dec +10%; 31 Dec +20% (16:37Z) |

- Most of these are PriceLabs cuts, which run against Corentin's direction to cut PriceLabs discounts, and on Airbnb they stack under the hidden 0.9 / Last-minute / Special offer layers.
- **Corentin: confirm or revert** as a batch. Kept from yesterday: P05 base 580, P04 22-23 Dec min 2, P20 14-16 Dec -2%, EW13 16 Dec £400 min 1.

### 10. Discount stacking seen (14 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead 1-26 | hidden 0.9 + Last-minute 15% (shown or folded) | **0.765** (P04 1657, P05, P06, P12, P13, P20) |
| Airbnb, lead 0 | Last-minute 15% only | 0.850 (P04, P06, P20) |
| Airbnb, lead 27 | hidden 0.9 + Last-minute 10% | 0.810-0.812 (P12, P13, P20) |
| Airbnb, lead 28 | hidden 0.9 + Last-minute 5% | 0.855 (P12) |
| Airbnb, lead 29-57 | hidden 0.9 | **0.900** (P05, P12, P13) |
| Airbnb, lead 58+ | no hidden 0.9; Early booking 5.4% / 10.4% (P12) | 0.946 / 0.896 |
| Airbnb P13, 7 n | hidden 0.9 + Weekly 15% | 0.765 (both twins) |
| Airbnb P13, 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb monthly savings | 0.750 / 0.800 host side; 0.757 / 0.806 guest |
| Airbnb Scott Ellis, EW13, EW19 | hidden 0.9 + Special offer 20% (+ £15 per stay on Scott Ellis) | **0.720** |
| **Airbnb paid, P13 15-22 Dec (new)** | hidden 0.9 + Weekly 15% + Last-minute 15% + further 0.9 (estimate) | **0.585** (2p fit) |
| Airbnb paid (P05 x3, P20, P06; carried) | hidden 0.9 + Weekly 15% + off-card 0.85 (P05 12-21 Jan also x 0.9) | 0.650 / 0.585 |
| Booking.com paid, Scott Ellis 3-24 Jan (carried) | Standard (+15%) x Weekly 15% x promotions of about 31% (estimate) | 0.674 of Smoobu |
| Booking.com, all flats (displayed) | Mobile / Genius / Last Minute / Weekly or NR plans (policy) | NOT CHECKED live (WAF) |

### 11. Parity table

- Expected = Smoobu x policy (Airbnb 0%; weekly 15% at 7+ n; monthly 20% at 28+ n).
- Displayed = room after visible discounts, before taxes, excluding cleaning unless stated.
- Source = `ch14/air/<tag>.json` and the matching 14 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P13 3090701** | Airbnb (paid) | **15-22 Dec, 7 n (2)** | - | £1,321 (13 Dec) | £1,122.85 | **£773.06** paid | **-31.2% (-£349.79)** | **FLAG** | Smoobu price elements 07:05:44Z; PriceLabs ADR 110.44 |
| P13 both | Airbnb | 15-22 / 22-27 Dec | 4 | booked / blocked | not for sale | not offered | n/a | OK | p13t_1522dec 07:07:25Z, p13t_2227dec 07:07:26Z, p13w_2227dec 07:11:32Z |
| P13 3064856 / 3090701 | Airbnb | **3-10 Jan, 7 n (20)** | 4 | £1,154 / £1,206 | £980.90 / £1,025.10 | £882.80 / £922.56 | -10.0% each | FLAG | p13t_0310jan 07:07:28Z, p13w_0310jan 07:11:07Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 / 10-13 / 17-20 Jan | 4 | £494 / £470 / £536; £515 / £491 / £509 | same | £377.91 / £381.28 / £482.40; £393.96 / £398.29 / £458.10 | -23.5% / -18.9% / -10.0% | FLAG | p13t_0306jan, p13t_1013jan, p13t_1720jan 07:07:36Z-07:07:43Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £4,874 | £3,899.20 | £3,655.50 host side (£3,687.53 guest) | **-6.25% (-£243.70)** | **FLAG** | p13t_0331jan 07:07:32Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £4,777 | £3,821.60 | £3,821.60 host side | 0.0% | OK | p13t_0331jan |
| **Scott Ellis** | Airbnb | 17-20 Dec / **29 Dec-2 Jan / 29 Dec-3 Jan / 30 Dec-3 Jan** / 1-3 Jan / 24-28 Jan | 4 (and 2) | £1,343 / £3,065 / £3,687 / £2,869 / £1,253 / £1,230 | same | £966.96 / **£2,206.80 / £2,654.64 / £2,065.68** / £902.16 / £885.60 (+£15/stay) | -28.0% each | FLAG | se_t1720dec 07:07:47Z ... se_t2428jan 07:08:01Z; sew_2902jan 07:11:43Z |
| Scott Ellis | Airbnb | 31 Dec-3 Jan | 4 | min 4 | not for sale | not offered | n/a | OK | se_t3103jan 07:07:55Z |
| Scott Ellis | Booking.com (paid) | 3-24 Jan, 21 n | - | £5,679 (10 Dec) | £5,559.00 (Weekly) | £3,828.68 incl. VAT | -31.1% | FLAG (promotions, size only) | Smoobu records (carried) |
| **EW13** | Airbnb | **16-17 Dec (1 n)** / 20-23 Dec | 2 | £400 (DSO) / £586 | same | **£288.00** / £421.92 | -28.0% | FLAG | ews_1617dec 07:08:30Z, ews_2023dec 07:08:36Z |
| **EW19** | Airbnb | **30 Dec-3 Jan** / 31 Dec-4 Jan / 17-20 Dec | 2 | £1,136 / £990 / £691 | same | **£817.92** / £712.80 / £497.52 | -28.0% each | FLAG | ews_3003jan 07:08:39Z, ews_3104jan 07:08:41Z, ews_1720dec 07:08:34Z |
| P05 | Airbnb | 4-7 Jan / 21-24 Jan | 6 | £1,153 / £1,353 | same | £882.04 / £1,217.70 | -23.5% / -10.0% | FLAG | p05t_0407jan 07:10:18Z, p05t_2124jan 07:10:19Z |
| P06 | Airbnb | 14-16 (0) / 15-17 / **24-27** Dec | 2 | £587 / £593 / £1,195 | same | £498.95 / £453.64 / **£914.17** | -15.0% / -23.5% / -23.5% | FLAG (policy block, numbers only) | p06t_1416dec 07:09:03Z, p06t_1517dec, p06t_2427dec 07:09:30Z |
| P06 | Airbnb | 24-26 Dec; 4-7 / 10-13 Jan | 2 | min 3; blocked | not for sale | not offered | n/a | OK | p06t_2426dec, p06t_0407jan 07:09:40Z, p06t_1013jan |
| P12 | Airbnb | 15-18 / 20-23 / **24-27** / 26-28 Dec | 2 | £625 / £666 / £744 / £514 | not for sale (post-handback) | £478.11 / £509.48 / **£569.15** / £393.20 | -23.5% each | FLAG (+ post-handback) | p12t_1518dec 07:08:04Z ... p12t_2628dec 07:08:10Z; p12w_1518dec 07:12:00Z |
| P12 | Airbnb | 10-13 / 11-14 Jan (27/28) | 2 | £624 / £614 | same | £505.17 / £524.79 | -19.0% / -14.5% | FLAG | p12t_1013jan, p12t_1114jan |
| P12 | Airbnb | 8-11 / 9-12 Feb (56/57) | 2 | £631 / £635 | same | £567.90 / £571.50 | -10.0% each | FLAG | p12t_0811feb, p12t_0912feb |
| P12 | Airbnb | 10-13 / 11-14 Feb (58/59) | 2 | £665 / £695 | same | £629.00 / £622.85 | -5.4% / -10.4% (Early booking, visible) | OK (visible) | p12t_1013feb 07:08:23Z, p12t_1114feb 07:08:27Z |
| P20 | Airbnb | 14-17 Dec (0) / **26-27 Dec** / 10-13 Jan | 2 | £765 / £510 / £580 | same | £650.25 / **£390.15** / £470.83 | -15.0% / -23.5% / -18.8% | FLAG | p20t_1417dec 07:08:43Z, p20t_2627dec 07:08:49Z, p20t_1013jan 07:08:53Z |
| P20 | Airbnb | 26-27 Dec | **6** | £510 | not for sale (max 4) | £430.15 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:08:51Z |
| P04 1657 | Airbnb | 14-16 (0) / **22-24** / 20-23 Dec; 4-7 Jan | 2 | £310 / £340 / £494 / £430 | same (22-24 and 14-16: not for sale under the min-3 policy) | £263.50 / **£260.09** / £377.90 / £328.94 | -15.0% / -23.5% x3 | FLAG (min 2) | p04_1416dec 07:10:42Z, p04_2224dec 07:10:45Z, p04_2023dec, p04_0407jan |
| **P04 unsynced 1455** | Airbnb | **16-19 Dec; 2-5 / 2-4 Jan** | 2 | **booked** | not for sale | **£594.06 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1619dec 07:10:21Z, p04_0205jan 07:10:29Z, p04_0204jan 07:10:36Z |
| P04 1455 | Airbnb | 14-16 Dec; 4-7 Jan | 2 | open £310 / £430 | n/a (unsynced) | £455.60 / £561.16 incl. cleaning | n/a | FLAG (unsynced) | p04_1416dec, p04_0407jan |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:09:14Z | - | - | ch14/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 07:09:17Z / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not add them up. Largest vs Smoobu:

| Item | Gap |
|---|---|
| Scott Ellis 29 Dec-3 Jan | **£1,032.36** |
| Scott Ellis 29 Dec-2 Jan | **£858.20** |
| Scott Ellis 30 Dec-3 Jan | £803.32 |
| Scott Ellis 17-20 Dec | £376.04 |
| **P13 15-22 Dec (realised)** | **£349.79** vs policy |
| EW19 30 Dec-3 Jan | £318.08 |
| P06 24-27 Dec (policy block) | £280.83 |
| P13 3064856 monthly excess | £243.70 |

### 12. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.850 / 0.810 / 0.765 / 0.720 | £90.00 / £85.00 / £81.00 / £76.50 / £72.00 | £76.05 / £71.83 / £68.45 / £64.64 / £60.84 |
| **Airbnb P13 15-22 Dec (paid, 0.585)** | **£58.52** | **£49.45** (15.5%) |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |
| Scott Ellis Booking.com 3-24 Jan (paid, incl. VAT) | £67.42 | £57.31 (15.0%) |
| P06 Airbnb 27 Dec-4 Jan (paid, carried) | £54.31 | £45.89 (15.5%), lowest seen |

- `channel_economics.warnings` is empty. The model ordering holds: Vrbo > Booking.com > Direct > Airbnb on net, and Booking.com nets more than Airbnb (£97.75 vs £84.50).
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo blocked; no direct URL).

**`rate_leak_next_30` (kpi_pack 14 Dec), VAT-corrected** (Booking.com nights x 1.2; unreferenced Scott Ellis / Eagle Wharf / 3090701 nights dropped; `ch14s/vat13.py`).

**Caveat: the expected side is PriceLabs `booked_price`, which rolls forward on booked nights.** Overnight it changed on **134 of 140** nights booked on both days, 105 of them to yesterday's PriceLabs price. Read these figures as "paid vs a recent price", not as the leak at booking.

| Flat | Pack 13 Dec | Pack 14 Dec | VAT-corrected | Notes |
|---|---|---|---|---|
| P04 | -32.8% | **-27.3%** (12 n) | -27.3% | all Airbnb; same paid nights, so the move is `booked_price` rolling |
| P05 | +1.5% | -2.6% (15 n) | -2.6% | all Airbnb; rolling again |
| P06 | -48.2% | -47.2% (13 n) | -42.9% | Airbnb 7 n -50.4%; Booking.com 6 n -30.2%; policy block |
| P11 | -17.0% | -17.2% (10 n) | -0.6% | all Booking.com |
| P12 | null (handback-aware) | null | continuing 8 n -27.3% | Booking.com |
| P13 | -28.9% | -27.5% (4 n) | -13.0% | **3064856 only. The pack misses the new 3090701 stay (7 n, -41.5% vs £1,321)**; 3090701 next 30 = 12 n, -13.9% |
| P20 | -29.6% | -29.5% (12 n) | -29.5% | all Airbnb |

### 13. Fees and min stay

**Fees:**
- Cards reconcile with these cleaning fees: P04 £142 (3+ n) / £129 (2 n), P05 £195, P06 £129, P12 £150 (£125 for 2 n), EW13 / EW19 / P13 / P20 £150.
- **Scott Ellis: £165 per stay (+£15; which fee is NOT CHECKED).**
- P20 adds £40 at 6 search guests.
- P13 paid stay: cleaning £150 in Smoobu, matching the card fee.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay (Smoobu vs cards):**
- **P04 22-23 Dec min 2 and 14-15 Dec min 2: both live on Airbnb** (2-night stays offered). Policy is min 3: confirm or revert.
- **EW13 16 Dec min 1** (1-night stay offered).
- **SEG 29-31 Dec min 4** (31 Dec-3 Jan not offered; 4-5 night stays offered).
- P13: 15-16 Dec 2 -> 3 (Reyhan's 13-16 Dec DSO); these nights are now booked.
- P06 24 Dec min 3 (24-26 not offered). P20 26 Dec min 1 (offered). P12 26 Dec min 2 (offered). All consistent.
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **High (realised): P13 Airbnb 15-22 Dec paid £773.06 room (£110.44/n), 0.585 of the £1,321 in force. That is -£349.79 (-31.2%) vs policy Weekly, and -£237.51 vs the public-card 0.765.**
   - It is not ~50%: the room is £773.06; cleaning £150 is on top and the commission is host-side.
   - Best fit (2p): hidden 0.9 x Weekly 0.85 x Last-minute 0.85 x a further 0.9 (likely the Smoobu P13 rule "last-minute -10% within 14 days"). This is an estimate.
   - Settings:
     - Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 > Default pricing rules: remove the last-minute -10% rule. PriceLabs already prices the last-minute window.
     - The hidden 0.9 rule (below).
     - Airbnb 1587576514709814818 > Pricing > Discounts: check the Last-minute 15%.
2. **Critical: hidden Airbnb 0.9 + off-card layers (a-airbnb-rules), day 46: £5,003.56 confirmed / £6,357.25 including estimates** (+£85.90 P13, estimate).
   - The cut-off holds at lead 57 yes / 58 no.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment (incl. 3064856, 3090701, 3288517, 3547481, 3588993, 3593000/3593001) > Default pricing rules. Look for the ~57-day rule and the 15% / 10% last-minute rules. Keep the visible discounts.
3. **High: Scott Ellis Special offer 20% (day 23) on the NYE stays.**
   - 29 Dec-3 Jan £2,654.64 (-£1,032.36); 29 Dec-2 Jan £2,206.80 (-£858.20); 30 Dec-3 Jan £2,065.68 (-£803.32).
   - The same 0.72 applies on EW19 (30 Dec-3 Jan £817.92, -£318.08) and EW13 16 Dec (£288 vs £400).
   - Reyhan cut the SEG/EW19 NYE DSOs from +20/+30% to +10/+20% on 13 Dec at 16:35-16:37Z (the -9 to -11% move). Confirm or revert.
   - Setting: Airbnb listings 1823298025501355473 / 1831296715867275872 / 1830618525454456201 > Pricing > Discounts > Special offer.
4. **Critical (Corentin): P12 still sold past the handback on Airbnb, day 11.**
   - 15-27 Dec at 0.765; 24-27 Dec £569.15. Reyhan also added P12 DSOs on 13 Dec at 16:30Z.
   - Fix: re-block (Smoobu 2699998 from 15 Dec except 28 Dec-5 Jan; Airbnb 1414703602412646285 calendar), or update `policy.handbacks.P12`.
5. **Critical: unsynced 1455 still sells booked nights, day 45.**
   - 16-19 Dec £594.06, 2-5 Jan £599.41, 2-4 Jan £451.77 (static).
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar.
6. **High (realised, carried): Scott Ellis Booking.com 3-24 Jan, £3,828.68 (£182.32/n), -£1,730.32 vs the Weekly plan.** Promotions NOT CHECKED (WAF). Ask Corentin: Booking.com extranet > Promotions.
7. **High: P06 open nights at 0.765 (policy block).** 24-27 Dec £914.17 (-£280.83). 4 Jan-12 Feb is correctly not offered.
8. **High: Reyhan's 13 Dec 16:30-16:37Z batch (40 log entries) — confirm or revert.**
   - January -4/-6% DSOs on P04, P05, P11, P13, P20 and EW13; P11 / EW19 14-17 Dec -2%; P12 post-handback DSOs; SEG / EW19 NYE cuts.
   - Also still open: P04 22-23 Dec min 2 (live), P05 base 580, P20 14-16 Dec -2%, EW13 16 Dec £400 min 1.
9. **High: P13 3064856 Monthly 25% vs policy 20%: -£243.70 on 3-31 Jan.** Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
10. **High: t-bcom-markup-2511 still 0 of 5** (WAF). Booking.com since 24 Oct: **34 / 18 / 16 continuing; 33 / 17 / 16 handback-aware**, unchanged.
11. **Medium: Airbnb paid £/night, last 14 vs prior 14.**
    - Mapped: 6 vs 9 bookings, £/night +6.1% (£191.90 vs £180.85).
    - P13 £110.44, P04 £109.39, P20 -51%.
    - SEG: 0 vs 2. EW: 5 vs 0.
12. **Medium: Scott Ellis +£15 per stay on the Airbnb card (t-seg-fee-1312), day 2.** It is a per-stay fee outside the Special offer: cleaning £150 -> £165 or a new fee. Check Airbnb listing 1823298025501355473 > Pricing > Fees.
13. **Medium: P20 capacity 6, day 26** (+£40 at 6 search guests). Setting: Airbnb listing 1791529331262420081 > Guests 4 (confirm or revert).

Data gaps:
1. Booking.com live NOT CHECKED (AWS WAF 07:09:14Z, not circumvented). This covers: Standard vs Smoobu, derived plans, the +15% check, open nights, promotions (incl. t-seg-bcom-1112), plan minimums, and same-date ordering.
2. Vrbo (proxy 403), Agoda (not tried) and Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed.
3. The P13 15-22 Dec decomposition is an estimate. The Airbnb reservation breakdown, the guest thread (special offer or inquiry) and the Smoobu Default pricing rules screen were not seen.
4. The January P13 rise: today's PriceLabs chain shows no Booking Recency factor (setting still ON), but yesterday's chain was not captured. Recency lapse vs occupancy: NOT CHECKED.
5. The Scott Ellis +£15 per stay: which fee, NOT CHECKED.
6. PriceLabs `booked_price` rolls forward (134 of 140 booked nights moved overnight), so `rate_leak_next_30` is "paid vs a recent price". The pack's P13 line omits 3090701 (the new stay).
7. Airbnb monitoring leaves out the unsynced 1455. Scott Ellis and Eagle Wharf come from Smoobu API reads; EW19 7-13 Dec is from the 13 Dec read.
