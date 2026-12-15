## Channel parity

Run date D = 2026-12-15 (Tuesday, GMT). I read `data/policy.json` first and do not re-raise anything it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only) and the Visibility Booster, the +15% Booking.com markup and derived rate plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block) and P12 (handback, last night 13 Dec) are reported as numbers only.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, fetched **2026-12-15T07:05:22Z** (`ch15/smoobu_rates15.json`), compared with the 14 Dec 07:05:42Z file.
- **Smoobu GET `/api/reservations` + `/price-elements`** (amounts, dates and types only, no guest fields), 07:05:35Z:
  - Only one non-block record has `modifiedAt` after yesterday's 07:05Z read: **P11 Booking.com 19-23 Dec, re-saved again on 14 Dec at 11:28:41** (it was also re-saved on 13 Dec at 13:39). Nothing changed. Room £1,096.21, cleaning £149, VAT £182.70, commission £186.78, the same as `reservations.csv`.
  - `created_from` 15 Nov for 3588993/3593000/3593001 (07:06:51Z) returns the same 8 records as yesterday. **No new Airbnb or Booking.com booking anywhere since the P13 stay created on 13 Dec at 15:27.**
- **Smoobu GET `/api/apartments/3064856` and `/3090701`**: these return location, rooms, amenities and `price {minimal: null, maximal: null}` only. **The Smoobu channel pricing rules cannot be read through the API** (§1).
- **PriceLabs** (one call at a time):
  - `get_user_logs` (listing, 14-15 Dec): **21 entries, all Reyhan's, 14 Dec 18:38:28Z-18:46:34Z** (§9).
  - `get_listing_prices` 3166592, 4 Jan, with reason (§3).
  - `get_customizations` 3090701 (booking_factor, last_minute, weekly, monthly).
  - The raw price files for 14 and 15 Dec.
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), **07:06:37Z-07:11:22Z**, 58 searches (45 tight, 13 wide). One JSON per search is saved in `ch15/air/*.json` with URL, dates, search guests and timestamp. "Room" = first price line minus cleaning, before taxes.
- **`channel_checks.csv` (15 Dec)**: copied forward from 14 Dec (2,205 rows), then 62 Airbnb rows appended under `flock .channel_checks.csv.lock`.
- **Booking.com live: NOT CHECKED.** One plain search (Marylebone, 24-26 Dec, search guests 2) at **07:07:56Z** returned HTTP 202 with an AWS WAF challenge (`ch15/bk/search.html`, 8,859 bytes). I did not try to get past it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403, vrbo.com/12037367, 07:07:56Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch files: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/ch15/`. Scripts: `.../ch15s/`.)

### 1. Hidden Airbnb layers (a-airbnb-rules), day 47, and the P13 15-22 Dec stay

**Ledger: unchanged at £5,003.56 confirmed / £6,357.25 including estimates.**
- No Airbnb booking was created or changed after 13 Dec 15:27. The latest Airbnb `booked_on` in `reservations.csv` is 13 Dec, and the Smoobu reads confirm this.
- Method unchanged: paid / 0.9 - paid.

**Cut-off: still lead 57 yes / 58 no.** P12, search guests 2, 07:07:38Z-07:07:50Z:

| Check-in (lead) | Room / Smoobu | Visible line | Effective |
|---|---|---|---|
| 9 Feb (56) | 0.900 (£569.70 / £633) | none | 0.900 |
| **10 Feb (57)** | **0.900** (£586.80 / £652) | none | 0.900 |
| **11 Feb (58)** | **1.000** (£681 / £681) | Early booking -£36.00 (5.3%) | 0.947 |
| 12 Feb (59) | 1.000 (£684 / £684) | Early booking -£68.40 (10.0%) | 0.900 |

Other steps, unchanged:
- Lead 27 = 0.811: P12 11-14 Jan, and P13 11-14 Jan on both twins.
- Lead 28 = 0.855: P12 12-15 Jan.
- Lead 0 = 0.850 with the hidden 0.9 skipped: P12 15-18 Dec, P06 15-17 Dec, P20 15-18 Dec.

**P13 15-22 Dec (room £773.06 = £110.44/n, +£150 cleaning): new evidence on the fourth factor**
- **Smoobu API:** the apartment endpoints for 3064856 and 3090701 expose no channel pricing rules, so the rule **cannot be read via GET today**.
- **Policy record, the only written evidence:** `policy.channel_pricing.airbnb_smoobu_settings_21oct.changed_21oct` (Corentin's screenshots, 21 Oct) sets both Shepherd's Bush Airbnb listings to "**last-minute -10% within 14 days**, early bird -10% at 60+, 7+ nights -15%, 28+ nights -20%".
  - **So yes, a "-10% within 14 days" Smoobu Airbnb rule is on record for P13.**
  - The stay was booked at lead 2, which is inside that window. That fits the fourth 0.9 in the 2p fit: 0.9 x 0.85 x 0.85 x 0.9 = 0.585.
  - Whether the rule is still set today is **NOT CHECKED**.
  - One sign the 21 Oct record may be out of date: the live 3064856 card still applies **Monthly 25%** (below), not the 20% Corentin set on 21 Oct.
- **No card can test the rule today.** Both P13 twins are booked or blocked from 15 Dec to 2 Jan, so no P13 stay inside 14 days is on sale. Both 15-22 Dec searches (tight 07:06:37Z, wide 07:10:22Z) correctly show nothing.
- **PriceLabs 3090701:**
  - Booking Recency is **still ON** (default: 5-15% off the next 30 days after 15-45 days without bookings).
  - Last-minute is "No discount within 14 days".
  - Weekly and monthly are off.
  - So PriceLabs adds no last-minute factor of its own.
- **`booked_price` rolled forward overnight on the stay itself.** On 3090701, 16-21 Dec `booked_price` went from 174/180/189/211/198/197 (the 13 Dec prices at booking) to **254/278/292/317/298/298**, which equals today's `price`. The at-booking reference (£1,321) now survives only in the 14 Dec snapshot.
- The decomposition stays an **estimate**. The Airbnb reservation breakdown and the guest thread have not been seen.

### 2. P13 Airbnb cards (both twins, search guests 4)

| Stay (lead) | 3064856 Smoobu -> room after | 3090701 Smoobu -> room after | x Smoobu | vs 14 Dec |
|---|---|---|---|---|
| 15-22 / 22-27 Dec | booked/blocked: **not offered** | not offered | - | correct |
| 3-6 Jan (19) | £493 -> £377.13 | £507 -> £387.85 | 0.765 | -0.2% / -1.6% |
| **3-10 Jan, 7 n** | £1,153 -> **£882.03** (Weekly -£155.67) | £1,184 -> **£905.75** (Weekly -£159.85) | 0.765 | flat / -1.8% |
| 11-14 Jan (27) | £481 -> £389.96 (Last-minute -£42.94) | £493 -> £399.68 | 0.811 | new |
| 17-20 Jan (34) | £536 -> £482.40 | £506 -> £455.40 | 0.900 | flat / -0.6% |
| **3-31 Jan, 28 n** | £4,860; **Monthly -£1,215.00 (25.0%)** -> host £3,645.00; guest £3,677.35 after Airbnb savings -£117.65 | £4,735; Monthly -£947.00 (20.0%) -> host £3,788.00; guest £3,815.92 | 0.750 / 0.800 | 3064856 **-£243.00 vs policy 20%** |

- Weekly vs policy 0.85 on 3-10 Jan: **-£98.02** (3064856) and **-£100.65** (3090701), -10.0% each (hidden 0.9).
- P13 3064856 13 Jan -5% (brief) does not change any card above.

### 3. P05 +10% on 29 Dec-12 Jan, and the January cuts on the cards

**P05 (Airbnb 1618929775762183214, search guests 6): yes, the cards show the rise in full.**

| Stay | Smoobu 15 Dec (14 Dec) | Room after | x Smoobu | Card vs 14 Dec |
|---|---|---|---|---|
| **4-7 Jan** | **£1,272** (£1,153) | **£973.07** (Last-minute -£171.73) | 0.765 | **+10.3%** (was £882.04) |
| 4-11 Jan, 7 n | £3,010 | £2,302.63 (Weekly -£406.37) | 0.765 (0.900 vs policy Weekly) | new |
| 8-11 Jan | £1,321 | £1,010.56 | 0.765 | new |
| 21-24 Jan | £1,323 (£1,353) | £1,190.70 | 0.900 | -2.2% (Reyhan's new 12-31 Jan -5%) |
| **29-30 Dec (1 n, min 1)** | **£2,463** (£2,229) | **£1,884.19** | 0.765 | +10.5% |

- **The cause is not a base or DSO change.**
  - Base is still 580, and the logs contain no `base_price` entry.
  - Reyhan's 4-7 Jan DSO went from -4% to **-5%** (18:40:05Z), which is a cut, and the price still rose.
  - Today's PriceLabs chain for 4 Jan: base 580 -> seasonality -20% (464) -> demand -3% (452) -> **occupancy +0%** (452) -> DSO -5% = **429** (`last_refreshed_at` 14 Dec 18:40:41Z).
  - Yesterday's 389 implies a pre-DSO price of about £405, so the engine part rose about 11.6%.
  - That fits the occupancy adjustment moving to 0% as P05 fills (next 30 days now 63%). Yesterday's chain was not captured, so this split is **an estimate**.
- New since yesterday (Reyhan, 18:40:17Z): **12-31 Jan -5% min 3** (confirm or revert). Also 14 Dec +150% min 1, which applies to a past night.

**January cuts on the cards:**

| Flat | Stay | Smoobu 15 Dec (14 Dec) | Room after | x Smoobu |
|---|---|---|---|---|
| EW13 | 3-6 Jan | **£519** (£551, -5.8%) | £373.68 | 0.72 |
| EW13 | 10-13 Jan | £497 | £357.84 | 0.72 |
| EW19 | 3-6 / 10-13 Jan | £498 / £495 | £358.56 / £356.40 | 0.72 |
| P20 | 3-6 Jan | **£607** (£645, -5.9%) | £464.35 | 0.765 |
| P20 | **10-13 Jan** | £558 (£580) | **£426.87** at lead 26 (was £470.83 at lead 27) | 0.765 (card **-9.3%** in one day) |
| P11 | 4-11 Jan | -5/-6% | **NOT CHECKED**: P11 has no Airbnb listing on record, and Booking.com is behind the WAF | - |

- The 14 Dec logs contain **no January DSO for P11, EW13 or P20**. Their January cuts come from the engine, on top of Reyhan's 13 Dec -4/-6% DSOs.
- On Airbnb they then stack under 0.765 (P20) or 0.72 (EW).

### 4. Scott Ellis (3588993; Airbnb 1823298025501355473)

**a) Special offer 20% (day 24): still 0.72 on every card.** Search guests 4; tight 07:07:00Z-07:07:13Z, wide 07:10:28Z / 07:10:45Z.

| Stay | Smoobu 15 Dec (14 Dec) | Room after Special offer | x Smoobu | Gap vs Smoobu |
|---|---|---|---|---|
| 17-20 Dec | £1,318 (£1,343) | £948.96 | 0.720 | -£369.04 |
| **29 Dec-2 Jan** | **£2,931** (£3,065) | **£2,110.32** | 0.720 | **-£820.68** |
| **29 Dec-3 Jan** (5 n) | **£3,544** (£3,687) | **£2,551.68** | 0.720 | **-£992.32** |
| **30 Dec-3 Jan** | **£2,843** (£2,869) | **£2,046.96** | 0.720 | **-£796.04** |
| **31 Dec-3 Jan** (new: min 3) | **£2,109** | **£1,518.48** | 0.720 | **-£590.52** |
| 31 Dec-2 Jan | min 3 | not offered | - | OK |
| 1-3 Jan | £1,235 (£1,253) | £889.20 | 0.720 | -£345.80 |
| 24-28 Jan | £1,217 (£1,230) | £876.24 | 0.720 | -£340.76 |

**b) NYE cards after the 14 Dec edits.** These are Reyhan's DSOs (`get_user_logs`), not the engine:
- **18:45:17Z: 29-30 Dec +10% -> +5%, min 4.** Smoobu 29 Dec 818 -> **701 (-14.3%)**, 30 Dec 773 -> 734 (-5.0%). The cards follow: 29 Dec-2 Jan -£96.48.
- **18:45:21Z: 31 Dec +10% min 4, then 18:45:35Z: 31 Dec +25%, min 3.** Smoobu 31 Dec 843 -> **874, min 4 -> 3**.
  - **31 Dec-3 Jan is now on sale** at £1,518.48, at 0.72.
  - 31 Dec-2 Jan is correctly not offered.
  - 3 Jan onward is booked (Booking.com 3-24 Jan), so the min 3 only opens the 3-night 31 Dec-3 Jan stay.
- Net effect at 0.72: the NYE stays are 3-4% cheaper than yesterday on top of the -28%. Corentin: **confirm or revert** (yesterday's proposal on 31 Dec min 3 has now been applied by Reyhan).
- Setting: Airbnb listing 1823298025501355473 > Pricing > Discounts > Special offer / New listing promotion.

**c) t-seg-fee-1312 (day 3): the +£15 per stay is still there.**
- Every line = 0.9 x Smoobu + **£165**:
  - 17-20 Dec: £1,351.20 = £1,186.20 + £165.
  - 31 Dec-3 Jan: £2,063.10 = £1,898.10 + £165.
  - 1-3 Jan: £1,276.50 = £1,111.50 + £165.
- The Special offer is exactly 20% of the room part.
- Which fee it is (cleaning £150 -> £165, or a new per-stay fee): **NOT CHECKED**. Check: Airbnb 1823298025501355473 > Pricing > Fees.

**d) t-seg-bcom-1112 (Booking.com 3-24 Jan, 21 n): promotions NOT CHECKED.**
- The extranet needs a login, and the public pages are behind the WAF (07:07:56Z).
- Smoobu figures (unchanged): room **£3,828.68** incl. VAT, £150 cleaning, total **£3,978.68**, **£182.32/n**, commission £596.80.
- That is -£1,730.32 (-31.1%) vs the Weekly plan at booking (£5,559.00).

### 5. P12 Mile End: still sold on Airbnb from tonight (day 12)

Smoobu 2699998 has **15-27 Dec open**: 15 Dec £199 min 3. Airbnb 1414703602412646285, search guests 2:

| Stay | Smoobu | Room after | x Smoobu |
|---|---|---|---|
| **15-18 Dec (tonight, lead 0)** | £610 | **£518.50** (wide: "Last-minute discount -£91.50") | 0.850 (tight 07:07:25Z, wide 07:11:06Z) |
| 20-23 Dec | £661 | £505.66 | 0.765 |
| **24-27 Dec** | £741 | **£566.86** | 0.765 |
| 26-28 Dec | £531 | £406.21 | 0.765 |

- **Reyhan added another post-handback DSO: 14 Dec 18:38:28Z, P12 15-17 Dec -5% min 3**, with a copy to Vrbo 12038157. Tonight's price dropped from 205 to 199.
- Airbnb is selling nights we do not manage (`policy.handbacks.P12`: last night 13 Dec, blocked 14 Dec 2026-21 Oct 2027).
- The Smoobu blocked record 14 Dec 2026-29 Jun 2029 still exists, but `/api/rates` shows 15-27 Dec and 6 Jan onward as available, and Airbnb sells them.
- Settings:
  - Smoobu > Calendar > 2699998: re-block from 15 Dec, except the booked 28 Dec-5 Jan.
  - Airbnb 1414703602412646285 > Calendar: close.
  - Or update `policy.handbacks.P12` if P12 continues.

### 6. t-p04-doublebook, day 46: 1455 still sells booked P04 nights; 22-23 Dec min 2 still live

Wide searches, search guests 2, 07:09:11Z-07:09:48Z:

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 (room after) |
|---|---|---|---|
| **16-19 Dec** | **booked** | **£594.06** (same) | not offered |
| **15-17 Dec** (new search) | 15 Dec open £134 min 2; **16 Dec booked** | **£461.55** | not offered |
| **2-5 Jan** | **booked** | **£599.41** (same) | not offered |
| **2-4 Jan** | **booked** | **£451.77** (same) | not offered |
| **22-24 Dec (2 n)** | **open £356, min 2** | not offered | **£272.33** (0.765; £129 cleaning) |
| 20-23 Dec | open £509 | not offered | £389.38 (0.765) |
| 4-7 Jan | open £427 | £561.16 (same) | £326.65 (0.765) |

- The 1455 prices are static for the fourth day.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block 15-19 Dec and 2-4 Jan now. Then block all, or unlist and map to 3562176.
- **P04 22-23 Dec min 2 is still live.** It conflicts with the min-3 rule (Corentin, 24 Oct): **confirm or revert**.
  - Reyhan's 14 Dec 18:43:01Z P04 edit (20-21 Dec -5% min 3) did not touch 22-23 Dec.
  - 15 Dec min 2 is a one-night orphan before the 16-20 Dec booking, so it cannot sell on the synced listing.

### 7. Booking.com since 24 Oct, and the +15% check

From `reservations.csv` (mapped flats; the P04 20-23 Nov triplicate counted once; room incl. VAT; `ch15s/bk24.py`):

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| **15 Dec, continuing** | **34, £26,919.51** | **18, £14,913.91** | **16, £12,005.60 (44.6% of £)** |
| **15 Dec, handback-aware** | **33, £25,066.44** | **17, £13,060.84** | **16, £12,005.60 (47.9% of £)** |

- These are unchanged from 14 Dec. The latest Booking.com `booked_on` is still 8 Dec (7 days with no Booking.com booking).
- **t-bcom-markup-2511: still 0 of 5** (WAF 07:07:56Z).
- For a screenshot, Standard should be ceil(today's Smoobu x 1.15):

| Flat / night | Standard |
|---|---|
| P06 24 Dec | **£440** |
| P06 25 Dec | **£465** |
| P12 25 Dec | £288 |
| Scott Ellis 30 Dec | **£845** |
| Scott Ellis 31 Dec | **£1,006** |
| P20 26 Dec | £596 |

### 8. Airbnb monitoring: bookings made in the last 14 days vs the 14 before

- Basis: Smoobu `reservations.csv`, channel Airbnb, by `booked_on`, mapped refs. Last 14 = **1-14 Dec**; prior 14 = **17-30 Nov**.
- Paid = room before cleaning, extra-guest fees and commission (`ch15s/air14.py`).
- Scott Ellis and Eagle Wharf come from the Smoobu `created_from` read (07:06:51Z). EW19 7-13 Dec (created 2 Dec, room £889.92) is taken from the 13 Dec read because it has departed.
- The unsynced P04 1455: NOT CHECKED.

| Ref | Last 14: bookings / nights / £ / £ per night | Prior 14: bookings / nights / £ / £ per night (+ since cancelled) |
|---|---|---|
| P04 | **0** | 5 / 20 / £2,492.15 / £124.61 (+1 cancelled, 3 n, £338.12) |
| P05 | 2 / 14 / £3,404.88 / £243.21 | 0 |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.62 | 3 / 10 / £2,230.46 / £223.05 |
| P13 | 1 / 7 / £773.06 / **£110.44** | 0 |
| P20 | 1 / 7 / £975.36 / **£139.34** | 2 / 4 / £1,140.55 / £285.14 (+1 cancelled, 1 n, £343.33) |
| **Portfolio (mapped)** | **5 / 36 / £7,238.30 / £201.06** | **10 / 34 / £5,863.16 / £172.45** (+2 cancelled, 4 n, £681.45) |
| **SEG (Scott Ellis 3588993)** | **0** | 2 / 8 / £2,662.56 / £332.82 |
| **EW (Eagle Wharf 13+19)** | 5 / 29 / £4,580.28 / £157.94 | 0 |

- **Window roll:**
  - Both P04 bookings of 29-30 Nov moved from last to prior, which explains P04 1 -> 0 and prior 4 -> 5.
  - Nothing was booked on 14 Dec.
- **Mapped:** bookings 10 -> 5 (-50%), nights +5.9%, £ +23.5%, £ per night +16.6%. The rise comes from P05's £243 per night; P13 (£110.44) and P20 (£139.34) are the lowest in the window.
- **SEG:** no Airbnb booking for 16 days (last one 29 Nov). **EW:** 5 vs 0, all at 0.72.
- **Portfolio Airbnb:** no booking on 14 Dec, and only one in the last 5 days (P13, 13 Dec).

### 9. EW13 16 Dec, EW19 NYE, P20 capacity, P13 Monthly 25%, P06

**EW13 16 Dec (£400, min 1), now tonight+1: still live and still sold at 0.72.**
- Airbnb 1830618525454456201 (search guests 2), tight 07:07:53Z and wide 07:11:22Z (212 cards): 16-17 Dec line £510.00 = 0.9 x £400 + £150, Special offer -£72.00, **room after £288.00 (-£112 vs £400)**.
- EW19 16-17 Dec is not offered (min 3: correct).
- New, Reyhan 14 Dec:
  - EW13 17-23 Dec -2% min 3 (18:46:06Z) and 25 Dec +10% min 3 (18:46:11Z).
  - EW19 14-17 Dec -4% min 3 (18:46:34Z).
- Confirm or revert the £400 orphan price.

**EW19 NYE** (1831296715867275872; search guests 2; 07:08:01Z-07:08:03Z):
- 30 Dec-3 Jan: Smoobu **£1,141** (£1,136) -> room **£821.52** (0.72, gap **-£319.48**).
- 31 Dec-4 Jan: £989 -> **£712.08** (-£276.92).
- 17-20 Dec: £689 -> £496.08 (0.72).
- EW13 is not offered on the NYE stays (booked 29 Dec-3 Jan: correct).
- The 14 Dec logs show no EW19 NYE change. The move from 296 to 313 on 29 Dec is the engine.

**P20 Waterford Court** (1791529331262420081):
- **Capacity, day 27: not changed.** 26-27 Dec is offered at **6** search guests (07:08:24Z):
  - Line £656.20 = 0.9 x £518 + £150 + **£40 extra guest**; Last-minute -£69.93; total £586.27.
  - Policy max is 4. Setting: Airbnb 1791529331262420081 > Guests 4 (Corentin: confirm or revert).
- At 2 search guests:
  - 26-27 Dec: £396.27 (0.765 of £518).
  - 15-17 Dec searched: the card prices 3 nights (15-18 Dec, min 3), £677.45 = 0.850 of £797 (lead 0).
- New: Reyhan 14 Dec 18:41:59Z P20 14-16 Dec -5% min 3 (yesterday it was -2%).

**P13 Monthly 25% (t-p13-monthly25-0512): still live on 3064856.**
- 3-31 Jan: Monthly -£1,215.00 = 25.0% of £4,860, which is **-£243.00 vs policy 20%**.
- 3090701 is at 20.0%.
- Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.

**P06 Marylebone** (policy block, numbers only; 1671691529957957272, search guests 2):
- 15-17 Dec (lead 0): £501.50 (0.850 of £590).
- 24-27 Dec: **£926.41** (0.765 of £1,211, -£284.59).
- 24-26 Dec is not offered (24 Dec min 3).
- Reyhan, 14 Dec 18:40-18:41Z: 24 Dec +10% min 3; **25 Dec +15% min 2**; 14-16 Dec min 2. 25-26 Dec now has min 2, which conflicts with the min-3 rule: confirm or revert.

### 10. Reyhan's 14 Dec 18:38-18:46Z batch (the 18:40Z push wave): confirm or revert

`get_user_logs` (14-15 Dec) shows **21 entries, all Reyhan's, 14 Dec 18:38:28Z-18:46:34Z**. They are DSO saves, and each save pushes, so for t-pl-push-1811 this was a manual-edit push, not an algorithm refresh. Nothing was logged overnight.

| Flat | Edits |
|---|---|
| **P12 2699998 (post-handback)** | 15-17 Dec -5% min 3 (+Vrbo) (18:38:28Z) |
| P11 3064196 | 14-16 Dec -4% min 3 (+Vrbo) (18:38:56Z) |
| P13 3064856 (+3090701, +Vrbo) | 14 Dec +50% min 1 (past night) (18:39:23Z) |
| **P05 3166592** | 14 Dec +150% min 1 (past night); **4-7 Jan -5%** (was -4%); **12-31 Jan -5% min 3** (18:39:45Z-18:40:17Z) |
| P06 3288517 | 14-16 Dec min 2; 24 Dec +10% min 3; **25 Dec +15% min 2** (18:40:48Z-18:41:04Z) |
| P20 3547481 | 14-16 Dec -5% min 3 (18:41:59Z) |
| P04 3562176 | 20-21 Dec -5% min 3 (18:43:01Z) |
| **Scott Ellis 3588993** | **29-30 Dec +5% min 4; 31 Dec +25% min 3** (18:45:17Z-18:45:35Z) |
| EW13 3593000 | 17-23 Dec -2% min 3; 25 Dec +10% min 3 (18:46:06Z-18:46:11Z) |
| EW19 3593001 | 14-17 Dec -4% min 3 (18:46:34Z) |

- **Not in the logs:** P05's +10% (engine, §3), P11/EW13/P20 January cuts (engine), and the P13 3064856 15-21 Dec "Blocked" status (the twin link; no log entry).

### 11. Discount stacking seen (15 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead 1-26 | hidden 0.9 + Last-minute 15% (shown or folded) | **0.765** (P04 1657, P05, P06, P12, P13, P20) |
| Airbnb, lead 0 | Last-minute 15% only | 0.850 (P06, P12, P20) |
| Airbnb, lead 27 | hidden 0.9 + Last-minute 10% | 0.811 (P12, P13 x2) |
| Airbnb, lead 28 | hidden 0.9 + Last-minute 5% | 0.855 (P12) |
| Airbnb, lead 29-57 | hidden 0.9 | **0.900** (P05, P12, P13) |
| Airbnb, lead 58+ | no hidden 0.9; Early booking 5.3% / 10.0% (P12) | 0.947 / 0.900 |
| Airbnb P05 / P13, 7 n | hidden 0.9 + Weekly 15% | 0.765 |
| Airbnb P13, 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb monthly savings | 0.750 / 0.800 host side; 0.757 / 0.806 guest |
| Airbnb Scott Ellis, EW13, EW19 | hidden 0.9 + Special offer 20% (+ £15 per stay on Scott Ellis) | **0.720** |
| Airbnb paid, P13 15-22 Dec (carried) | hidden 0.9 + Weekly 15% + Last-minute 15% + Smoobu "-10% within 14 days" (on record 21 Oct; estimate) | **0.585** (2p fit) |
| Booking.com paid, Scott Ellis 3-24 Jan (carried) | Standard (+15%) x Weekly 15% x promotions of about 31% (estimate) | 0.674 of Smoobu |
| Booking.com, all flats (displayed) | Mobile / Genius / Last Minute / Weekly or NR plans (policy) | NOT CHECKED live (WAF) |

### 12. Parity table

- Expected = Smoobu x policy (Airbnb 0%; weekly 15% at 7+ n; monthly 20% at 28+ n).
- Displayed = room after visible discounts, before taxes, excluding cleaning unless stated.
- Source = `ch15/air/<tag>.json` and the matching 15 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P13 3090701** | Airbnb (paid) | **15-22 Dec, 7 n (2)** | - | £1,321 (13 Dec) | £1,122.85 | **£773.06** paid | **-31.2% (-£349.79)** | **FLAG** | Smoobu price elements 07:05:35Z; 14 Dec `booked_price` |
| P13 both | Airbnb | 15-22 / 22-27 Dec | 4 | booked / blocked | not for sale | not offered | n/a | OK | p13t_1522dec 07:06:37Z, p13w_1522dec 07:10:22Z, p13t_2227dec 07:06:39Z |
| P13 3064856 / 3090701 | Airbnb | **3-10 Jan, 7 n (19)** | 4 | £1,153 / £1,184 | £980.05 / £1,006.40 | £882.03 / £905.75 | -10.0% each | FLAG | p13t_0310jan 07:06:41Z, p13w_0310jan 07:09:57Z |
| P13 3064856 / 3090701 | Airbnb | 3-6 / 11-14 / 17-20 Jan | 4 | £493 / £481 / £536; £507 / £493 / £506 | same | £377.13 / £389.96 / £482.40; £387.85 / £399.68 / £455.40 | -23.5% / -18.9% / -10.0% | FLAG | p13t_0306jan, p13t_1114jan, p13t_1720jan 07:06:49Z-07:06:56Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £4,860 | £3,888.00 | £3,645.00 host side (£3,677.35 guest) | **-6.25% (-£243.00)** | **FLAG** | p13t_0331jan 07:06:45Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £4,735 | £3,788.00 | £3,788.00 host side | 0.0% | OK | p13t_0331jan |
| **Scott Ellis** | Airbnb | 17-20 Dec / **29 Dec-2 Jan / 29 Dec-3 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan** / 1-3 Jan / 24-28 Jan | 4 | £1,318 / £2,931 / £3,544 / £2,843 / £2,109 / £1,235 / £1,217 | same | £948.96 / **£2,110.32 / £2,551.68 / £2,046.96 / £1,518.48** / £889.20 / £876.24 (+£15/stay) | -28.0% each | FLAG | se_t1720dec 07:07:00Z ... se_t2428jan 07:07:13Z; sew_2902jan 07:10:28Z, sew_3103jan 07:10:45Z |
| Scott Ellis | Airbnb | 31 Dec-2 Jan | 4 | min 3 | not for sale | not offered | n/a | OK | se_t3102jan 07:07:09Z |
| Scott Ellis | Booking.com (paid) | 3-24 Jan, 21 n | - | £5,679 (10 Dec) | £5,559.00 (Weekly) | £3,828.68 incl. VAT | -31.1% | FLAG (promotions, size only) | Smoobu records (carried) |
| **EW13** | Airbnb | **16-17 Dec (1 n)** / 20-23 Dec / 3-6 Jan / 10-13 Jan | 2 | £400 (DSO) / £575 / £519 / £497 | same | **£288.00** / £414.00 / £373.68 / £357.84 | -28.0% | FLAG | ews_1617dec 07:07:53Z, ewsw_1617dec 07:11:22Z, ews_2023dec, ews_0306jan, ews_1013jan 07:08:11Z |
| **EW19** | Airbnb | **30 Dec-3 Jan** / 31 Dec-4 Jan / 17-20 Dec / 3-6 / 10-13 Jan | 2 | £1,141 / £989 / £689 / £498 / £495 | same | **£821.52** / £712.08 / £496.08 / £358.56 / £356.40 | -28.0% each | FLAG | ews_3003jan 07:08:01Z, ews_3104jan 07:08:03Z, ews_1720dec 07:07:56Z |
| **P05** | Airbnb | **29-30 Dec (1 n)** / 4-7 / 8-11 Jan | 6 | £2,463 / £1,272 / £1,321 | same | **£1,884.19** / £973.07 / £1,010.56 | -23.5% each | FLAG | p05t_2930dec 07:07:16Z, p05t_0407jan 07:07:18Z, p05t_0811jan 07:07:21Z |
| P05 | Airbnb | 4-11 Jan, 7 n / 21-24 Jan | 6 | £3,010 / £1,323 | £2,558.50 / £1,323 | £2,302.63 / £1,190.70 | -10.0% each | FLAG | p05t_0411jan 07:07:20Z, p05t_2124jan 07:07:23Z |
| P06 | Airbnb | 15-17 Dec (0) / **24-27 Dec** | 2 | £590 / £1,211 | same | £501.50 / **£926.41** | -15.0% / -23.5% | FLAG (policy block, numbers only) | p06t_1517dec 07:08:44Z, p06t_2427dec 07:08:51Z |
| P06 | Airbnb | 24-26 Dec | 2 | min 3 | not for sale | not offered | n/a | OK | p06t_2426dec 07:09:01Z |
| P12 | Airbnb | **15-18 Dec (0)** / 20-23 / **24-27** / 26-28 Dec | 2 | £610 / £661 / £741 / £531 | not for sale (post-handback) | **£518.50** / £505.66 / **£566.86** / £406.21 | -15.0% / -23.5% x3 | FLAG (+ post-handback) | p12t_1518dec 07:07:25Z, p12w_1518dec 07:11:06Z, p12t_2023dec ... p12t_2628dec 07:07:31Z |
| P12 | Airbnb | 11-14 / 12-15 Jan (27/28) | 2 | £626 / £623 | same | £507.64 / £532.62 | -18.9% / -14.5% | FLAG | p12t_1114jan 07:07:33Z, p12t_1215jan 07:07:35Z |
| P12 | Airbnb | 9-12 / 10-13 Feb (56/57) | 2 | £633 / £652 | same | £569.70 / £586.80 | -10.0% each | FLAG | p12t_0912feb 07:07:38Z, p12t_1013feb 07:07:42Z |
| P12 | Airbnb | 11-14 / 12-15 Feb (58/59) | 2 | £681 / £684 | same | £645.00 / £615.60 | -5.3% / -10.0% (Early booking, visible) | OK (visible) | p12t_1114feb 07:07:46Z, p12t_1215feb 07:07:50Z |
| P20 | Airbnb | 15-18 Dec (0; card priced 3 n) / **26-27 Dec** / 3-6 / **10-13 Jan** | 2 | £797 / £518 / £607 / £558 | same | £677.45 / **£396.27** / £464.35 / **£426.87** | -15.0% / -23.5% x3 | FLAG | p20t_1517dec 07:08:18Z, p20t_2627dec 07:08:22Z, p20t_0306jan 07:08:26Z, p20t_1013jan 07:08:34Z |
| P20 | Airbnb | 26-27 Dec | **6** | £518 | not for sale (max 4) | £436.27 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:08:24Z |
| P04 1657 | Airbnb | **22-24** / 20-23 Dec; 4-7 Jan | 2 | £356 / £509 / £427 | same (22-24: not for sale under the min-3 policy) | **£272.33** / £389.38 / £326.65 | -23.5% x3 | FLAG (min 2) | p04_2224dec 07:09:35Z, p04_2023dec 07:09:40Z, p04_0407jan 07:09:48Z |
| **P04 unsynced 1455** | Airbnb | **16-19 / 15-17 Dec; 2-5 / 2-4 Jan** | 2 | **booked** (15-17: 16 Dec booked) | not for sale | **£594.06 / £461.55 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1619dec 07:09:11Z, p04_1517dec 07:09:31Z, p04_0205jan 07:09:17Z, p04_0204jan 07:09:24Z |
| P04 1455 | Airbnb | 4-7 Jan | 2 | open £427 | n/a (unsynced) | £561.16 incl. cleaning | n/a | FLAG (unsynced) | p04_0407jan |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:07:56Z | - | - | ch15/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 07:07:56Z / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not add them up. Largest vs Smoobu:

| Item | Gap |
|---|---|
| Scott Ellis 29 Dec-3 Jan | **£992.32** |
| Scott Ellis 29 Dec-2 Jan | **£820.68** |
| Scott Ellis 30 Dec-3 Jan | £796.04 |
| Scott Ellis 31 Dec-3 Jan (newly on sale) | £590.52 |
| P05 29-30 Dec (1 n) | £578.81 |
| Scott Ellis 17-20 Dec | £369.04 |
| **P13 15-22 Dec (realised)** | **£349.79** vs policy |
| EW19 30 Dec-3 Jan | £319.48 |
| P06 24-27 Dec (policy block) | £284.59 |
| P13 3064856 monthly excess | £243.00 |

### 13. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.850 / 0.811 / 0.765 / 0.720 | £90.00 / £85.00 / £81.10 / £76.50 / £72.00 | £76.05 / £71.83 / £68.53 / £64.64 / £60.84 |
| **Airbnb P13 15-22 Dec (paid, 0.585)** | **£58.52** | **£49.45** (15.5%) |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |
| Scott Ellis Booking.com 3-24 Jan (paid, incl. VAT) | £67.42 | £57.31 (15.0%) |

- `channel_economics.warnings` is empty. The model ordering holds: Vrbo > Booking.com > Direct > Airbnb on net, and Booking.com nets more than Airbnb (£97.75 vs £84.50).
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo blocked; no direct URL).

**`rate_leak_next_30` (kpi_pack 15 Dec), VAT-corrected** (Booking.com nights x 1.2; `ch15s/vat15.py`).

**Caveat: the expected side is PriceLabs `booked_price`, which rolls forward on booked nights.** Overnight it changed on **131 of 146** nights booked on both days. Examples:
- P13 3064856 23-26 Dec: 193/192/191/197 -> 260/263/262/277, i.e. today's price.
- 3090701 16-21 Dec: now equal to today's price.

Read these figures as "paid vs today's price", not as the leak at booking.

| Flat | Pack 14 Dec | Pack 15 Dec | VAT-corrected | Notes |
|---|---|---|---|---|
| P04 | -27.3% | **-28.9%** (12 n) | -28.9% | all Airbnb; same paid nights, `booked_price` rolling |
| P05 | -2.6% | **-7.3%** (16 n) | -7.3% | all Airbnb; `booked_price` rolled up with the +10% engine rise (paid nights unchanged) |
| P06 | -47.2% | -46.7% (13 n) | -42.3% | Airbnb 7 n -48.4%; Booking.com 6 n -32.6%; policy block |
| P11 | -17.2% | -15.2% (10 n) | **+1.7%** | all Booking.com (excl. VAT in the pack) |
| P12 | null (handback-aware) | null | continuing 8 n -25.9% | Booking.com |
| P13 | -27.5% | **-47.2%** (4 n) | -36.7% | 3064856 Booking.com 23-26 Dec only. The jump is `booked_price` rolling to today's +33-37% prices. **The pack still misses 3090701 (15-22 Dec, -41.5% vs £1,321 at booking)** |
| P20 | -29.5% | -28.2% (12 n) | -28.2% | all Airbnb |

### 14. Fees and min stay

**Fees:**
- Cards reconcile with these cleaning fees: P04 £142 (3 n) / £129 (2 n), P05 £195, P06 £129, P12 £150 (£125 for 2 n), EW13 / EW19 / P13 / P20 £150.
- **Scott Ellis: £165 per stay (+£15; which fee is NOT CHECKED).**
- P20 adds £40 at 6 search guests.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay (Smoobu vs cards):**
- **SEG 31 Dec min 4 -> 3** (Reyhan 18:45:35Z): 31 Dec-3 Jan offered, 31 Dec-2 Jan not offered. Consistent. 29-30 Dec min 4: 4-5 night stays offered.
- **P04 22-23 Dec min 2: live on Airbnb** (2-night stay offered). Policy is min 3: confirm or revert.
- **EW13 16 Dec min 1** (1-night stay offered).
- **P05 29 Dec min 1** (1-night orphan at £2,463, offered at £1,884.19).
- **P06 25 Dec min 2** (Reyhan 18:41:04Z) and 14-16 Dec min 2: confirm or revert. 24 Dec min 3 (24-26 not offered).
- P20 15 Dec min 3 (the Airbnb card prices 3 nights for a 2-night search). P20 26 Dec min 1 (offered). P12 26 Dec min 2 (offered).
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **High: Scott Ellis Special offer 20% (day 24) on the NYE stays, now plus Reyhan's 14 Dec cuts.**
   - 29 Dec-3 Jan £2,551.68 (-£992.32); 29 Dec-2 Jan £2,110.32 (-£820.68); 30 Dec-3 Jan £2,046.96 (-£796.04).
   - **31 Dec-3 Jan is newly on sale** at £1,518.48 (-£590.52) after Reyhan set 31 Dec +25% min 3 (18:45:35Z).
   - 29 Dec fell 818 -> 701 (-14.3%) when Reyhan cut the DSO from +10% to +5% (18:45:17Z).
   - The same 0.72 applies on EW19 (30 Dec-3 Jan £821.52, -£319.48) and EW13 16 Dec (£288 vs £400).
   - Setting: Airbnb listings 1823298025501355473 / 1831296715867275872 / 1830618525454456201 > Pricing > Discounts > Special offer. Corentin: confirm or revert the SEG NYE DSOs.
2. **High (realised): P13 Airbnb 15-22 Dec paid £773.06 room (£110.44/n), 0.585 of £1,321; -£349.79 vs policy Weekly.**
   - The fourth factor matches the Smoobu rule on record (policy, Corentin 21 Oct): Shepherd's Bush Airbnb "**last-minute -10% within 14 days**". Lead 2 is inside that window.
   - The rule cannot be read via the Smoobu API, so whether it is still in force is NOT CHECKED. 3064856's live Monthly 25% (vs the 20% recorded on 21 Oct) suggests the 21 Oct record is not the full picture.
   - Setting: Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 > Default pricing rules: remove the last-minute -10% rule. PriceLabs already prices the last-minute window ("No discount within 14 days", Booking Recency on).
3. **Critical: hidden Airbnb 0.9 + off-card layers (a-airbnb-rules), day 47: £5,003.56 confirmed / £6,357.25 including estimates (unchanged; no new Airbnb booking).**
   - The cut-off holds at lead 57 yes / 58 no.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules: the ~57-day rule and the 15% / 10% last-minute rules.
4. **Critical (Corentin): P12 still sold past the handback on Airbnb, day 12, and tonight is on sale.**
   - 15-18 Dec £518.50; 24-27 Dec £566.86.
   - Reyhan added another P12 DSO (15-17 Dec -5% min 3, +Vrbo) on 14 Dec at 18:38:28Z.
   - Fix: re-block (Smoobu 2699998 from 15 Dec except 28 Dec-5 Jan; Airbnb 1414703602412646285 calendar), or update `policy.handbacks.P12`.
5. **Critical: unsynced 1455 still sells booked nights, day 46.**
   - 16-19 Dec £594.06, 15-17 Dec £461.55, 2-5 Jan £599.41, 2-4 Jan £451.77.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar.
6. **High (realised, carried): Scott Ellis Booking.com 3-24 Jan, £3,828.68 (£182.32/n), -£1,730.32 vs the Weekly plan.** Promotions NOT CHECKED (WAF). Ask Corentin: Booking.com extranet > Promotions.
7. **Medium: P05 +10% (29 Dec-12 Jan) is on the cards.**
   - 4-7 Jan £973.07 (was £882.04); 29-30 Dec single night £1,884.19 (0.765 of £2,463).
   - The cause is the engine (occupancy adjustment now +0%; estimate), not base or DSO.
   - Reyhan added P05 12-31 Jan -5% min 3: confirm or revert.
8. **High: P06 open nights at 0.765 (policy block).** 24-27 Dec £926.41 (-£284.59). Reyhan set 25 Dec min 2.
9. **High: P13 3064856 Monthly 25% vs policy 20%: -£243.00 on 3-31 Jan.** Setting: Airbnb 1571600691689064213 > Pricing > Discounts > Monthly 20%.
10. **High: Reyhan's 14 Dec 18:38-18:46Z batch (21 log entries): confirm or revert** (§10). January cuts on P11/EW13/P20 are the engine. On Airbnb, P20 10-13 Jan fell 9.3% in a day (£470.83 -> £426.87).
11. **High: t-bcom-markup-2511 still 0 of 5** (WAF). Booking.com since 24 Oct: **34 / 18 / 16 continuing; 33 / 17 / 16 handback-aware**, unchanged. No Booking.com booking since 8 Dec.
12. **Medium: Airbnb monitoring.**
    - Mapped: 5 vs 10 bookings; £ per night +16.6% (£201.06 vs £172.45). P13 £110.44 and P20 £139.34 are the lowest.
    - SEG: 0 vs 2 (none for 16 days). EW: 5 vs 0.
    - No Airbnb booking on 14 Dec.
13. **Medium: Scott Ellis +£15 per stay (t-seg-fee-1312), day 3.** Check Airbnb 1823298025501355473 > Pricing > Fees.
14. **Medium: P20 capacity 6, day 27** (+£40 at 6 search guests). Setting: Airbnb 1791529331262420081 > Guests 4.
15. **Medium: P04 22-23 Dec min 2 (live) and EW13 16 Dec £400 min 1 (live; 0.72 -> £288): confirm or revert.**

Data gaps:
1. Booking.com live NOT CHECKED (AWS WAF 07:07:56Z, not circumvented). This covers: Standard vs Smoobu, derived plans, the +15% check, open nights, promotions (incl. t-seg-bcom-1112), plan minimums, same-date ordering, and the P11 January cuts.
2. Vrbo (proxy 403), Agoda (not tried) and Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed.
3. Smoobu channel pricing rules cannot be read through the API (`/api/apartments/{id}` has no rule fields). The P13 "-10% within 14 days" rule is evidenced only by the 21 Oct policy record; its current state is NOT CHECKED. No P13 card inside 14 days is on sale to test it.
4. The P13 15-22 Dec decomposition is still an estimate (no Airbnb reservation breakdown, guest thread or Smoobu rules screen).
5. P05 +10%: yesterday's PriceLabs reason chain was not captured, so the occupancy-adjustment explanation is an estimate.
6. The Scott Ellis +£15 per stay: which fee, NOT CHECKED.
7. PriceLabs `booked_price` rolls forward (131 of 146 booked nights moved overnight), so `rate_leak_next_30` is "paid vs today's price". The pack's P13 line omits 3090701.
8. Airbnb monitoring leaves out the unsynced 1455. Scott Ellis and Eagle Wharf come from Smoobu API reads; EW19 7-13 Dec is from the 13 Dec read.
