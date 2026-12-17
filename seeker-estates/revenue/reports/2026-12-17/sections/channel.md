## Channel parity

Run date D = 2026-12-17 (Thursday, GMT). I read `data/policy.json` first and do not re-raise what it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), the Visibility Booster, the +15% Booking.com markup and derived rate plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block) and P12 (handback, last night 13 Dec) are reported as numbers only.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**, 18 apartments, **2026-12-17T07:05:38Z** (`ch17/smoobu_rates17.json`).
- **Smoobu GET `/api/reservations` + `/price-elements`** (amounts, dates, types only; no guest fields, no reservation ids):
  - `modifiedFrom` 16 Dec, read 07:05:40Z: 2 records. **P12 Booking.com 20-28 Dec, type `cancellation`, modifiedAt 17 Dec 05:37:57** (§2), and P06 Booking.com 17-24 Dec (re-save of 16 Dec 00:20, unchanged; policy block).
  - Scott Ellis / EW13 / EW19 stays created since 15 Nov, with price elements (`ch17/smoobu_ap17.json`). No new booking on any of the three.
- **PriceLabs** (one call at a time): `get_user_logs` (listing, 16-17 Dec): **27 entries, all Reyhan's, 16 Dec 21:41:16Z-21:46:04Z, from 2 different IP addresses alternating** (not printed). `get_listing_prices` on the P12 Vrbo copy (18 Dec-6 Jan). Plus the 17 Dec raw price and listing files.
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), **07:06:23Z-07:10:42Z**, 55 searches (48 tight, 7 wide). One JSON per search (URL, dates, search guests, timestamp) in `ch17/air/*.json`. "Room" = first price line minus cleaning, before taxes.
- **`channel_checks.csv` (17 Dec)**: copied forward from 16 Dec, then **57 Airbnb rows appended** under `flock .channel_checks.csv.lock`.
- **Booking.com live: NOT CHECKED.** One plain search (Mile End, 20-23 Dec, search guests 2) at **07:06:32Z** returned HTTP 202 with an AWS WAF challenge (`ch17/bk/search.html`, 8,859 bytes). I did not try to get past it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403, vrbo.com/12038157, 07:06:32Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/ch17/`. Scripts: `.../ch17s/`. Card summary: `ch17s/summ.txt`.)

### 1. Hidden Airbnb layers (a-airbnb-rules), day 49: no new Airbnb booking

- **No new Airbnb booking today.** Mapped Airbnb: latest `booked_on` is still 15 Dec (P20 8-16 Jan). Scott Ellis / EW13 / EW19: latest Airbnb booking created 12 Dec (EW13 17-20 Dec).
- **Ledger carried unchanged: £5,137.10 confirmed / £6,552.76 including estimates.** Under the stricter rule (confirmed only when the fit is exact to the penny): **£5,003.56 / £6,552.76**.

**Cut-off: still lead 57 yes / 58 no.** P12, search guests 2, 07:06:34Z-07:06:45Z:

| Check-in (lead) | Room / Smoobu | Visible line | Effective |
|---|---|---|---|
| 11 Feb (56) | 0.900 (£603.90 / £671) | none | 0.900 |
| **12 Feb (57)** | **0.900** (£597.60 / £664) | none | 0.900 |
| **13 Feb (58)** | **1.000** (£651 / £651) | Early booking -£32.40 (5.0%) | 0.950 |
| 14 Feb (59) | 1.000 (£638 / £638) | Early booking -£64.80 (10.2%) | 0.898 |

Other steps, unchanged from yesterday:
- Lead 0 = 0.850, with the hidden 0.9 skipped (P12 17-19 Dec, P20 17-19 Dec).
- Lead 0 = 0.800 on Scott Ellis / EW19 (Special offer only).
- Lead 1-26 = 0.765. Lead 29-57 = 0.900 (P13 15-18 Jan).

### 2. P12 Booking.com 20-28 Dec: cancelled

**Smoobu record (GET, 07:05:40Z):**
- Type **`cancellation`**, **modifiedAt 17 Dec 05:37:57** (Smoobu clock, GMT). Created 15 Dec 23:29. So it was cancelled **about 30 hours after it was made**, and 2.5 days before check-in.
- PriceLabs refreshed P12 at **05:38:10Z, 13 seconds later** (listing_data `last_refreshed_at`), which is why 20-27 Dec is open in PriceLabs.
- **Price elements are unchanged:** Base £1,498.33, Cleaning £150, Commission £247.25, VAT £249.72 (price £1,648.33).
  - There is **no cancellation-fee or payout element**. Smoobu kept the original amounts, the same as on the Scott Ellis Booking.com 30 Dec-4 Jan cancellation.
  - **Whether Booking.com kept a fee: NOT CHECKED.** Smoobu does not show it, and the extranet is behind the WAF. Check: Booking.com extranet > Mile End > Reservations > this stay > cancellation fee / payout.
- So the open question from yesterday (which rate plan and promotions it used, and the at-booking price £1,902 or about £2,011) is now academic for revenue. The Monthly-plan-on-8-nights fit stays an estimate, not checked.

**Booking.com since 24 Oct** (`reservations.csv`, mapped; P04 20-23 Nov triplicate counted once; `ch15s/bk24.py`):

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| **17 Dec, continuing** | **35, £28,417.84** (unchanged) | **18, £14,913.91** (was 19, £16,412.24) | **17, £13,503.93 (47.5% of £**; was 16 / 42.2%) |
| **17 Dec, handback-aware** | **33, £25,066.44** (unchanged) | **17, £13,060.84** | 16, £12,005.60 (47.9%) |

- So the count is **35/18/17**, not 36/19/17: the record does not add a row. It moves from confirmed to cancelled.
- In the handback-aware view nothing changes. **The last new Booking.com booking on an in-management flat is still 8 Dec.** No Booking.com booking was made on 16 Dec.

### 3. P12 Mile End: on sale again on Airbnb, 20-27 Dec included (day 14)

Smoobu 2699998 (07:05:38Z): **17-27 Dec open** (250 / 267 / 277 / 259 / 281 / 273 / 280 / 301 / 299 / 300 / 331; min 2 on 17-19 and 26-27, min 3 on 20-25). 28 Dec-5 Jan is still booked (Booking.com). Airbnb 1414703602412646285, search guests 2:

| Stay (lead) | Smoobu | Room after | x Smoobu | Source |
|---|---|---|---|---|
| **17-19 Dec (0, tonight)** | £517 | **£439.45** | 0.850 | p12t_1719dec 07:06:23Z, p12w_1719dec 07:09:00Z |
| 18-20 Dec (1) | £544 | £416.15 | 0.765 | p12t_1820dec 07:06:25Z |
| **20-23 Dec (3)** | £813 | **£621.93** | 0.765 | p12t_2023dec 07:06:27Z |
| **20-27 Dec (3), 7 n** | £1,993 | **£1,524.62** (Weekly -£269.08) | 0.765 | p12t_2027dec 07:06:29Z, p12w_2027dec 07:09:11Z |
| 24-27 Dec (7) | £900 | £688.49 | 0.765 | p12t_2427dec 07:06:30Z |
| 10-13 Jan (24) | £621 | £475.06 | 0.765 | p12t_1013jan 07:06:32Z |

- **Airbnb: yes, still offered**, now including the reopened 20-27 Dec. Yesterday 20-23 Dec was not offered.
- **Booking.com: NOT CHECKED (WAF 07:06:32Z).** Smoobu has 20-27 Dec open, so the Standard rate is most likely open again (inference).
- **Vrbo copy (12038157): stale, not a separate booking.**
  - The 57% next 30 (vs 30% on the Smoobu listing) comes from the copy's last refresh at **16 Dec 21:41:37Z**, before the 05:37:57 cancellation.
  - `get_listing_prices` shows **20 Dec-5 Jan as "Unavailable" (17 nights = 57% of 30)** on the copy, while the Smoobu listing has 20-27 Dec open.
  - The copy's 18-19 Dec user price is 280 / 290 (Smoobu 267 / 277).
  - Whether the public Vrbo calendar shows 20-27 Dec open: NOT CHECKED (proxy 403).
- **Reyhan added another post-handback P12 DSO**: 16 Dec 21:41:16Z, 16-19 Dec **-5%, min 2** (plus the Vrbo copy). **Confirm or revert.**
- **Sync gap (seen on the cards):** Smoobu is **+5.1-5.5% above PriceLabs** on 18-27 Dec (18 Dec 267 vs 253; 27 Dec 331 vs 315). The P12 push at 21:41:35Z came 19 s after the DSO, and the 05:38:10Z refresh has not been pushed. **Airbnb shows the Smoobu level.**
- Fix: re-block from 17 Dec on every channel, except the booked 28 Dec-5 Jan. That means:
  - Smoobu > Calendar > 2699998.
  - Airbnb 1414703602412646285 > Calendar.
  - Booking.com extranet > Mile End > Calendar.
  - The Vrbo copy.
  - Or update `policy.handbacks.P12` if P12 continues.

### 4. Scott Ellis (3588993; Airbnb 1823298025501355473)

**a) Special offer 20% (day 26): still on every card.** Search guests 4, tight 07:07:30Z-07:07:41Z, wide 07:09:56Z (the wide search showed the card today).

| Stay | Smoobu 17 Dec (16 Dec) | Room after Special offer | x Smoobu | Gap vs Smoobu | Card vs 16 Dec |
|---|---|---|---|---|---|
| 17-20 Dec (0) | £1,193 (£1,217) | £954.40 | 0.800 | -£238.60 | (lead 0) |
| **29 Dec-2 Jan** | **£2,703** (£2,768) | **£1,946.16** | 0.720 | **-£756.84** | -2.3% |
| **29 Dec-3 Jan** (5 n) | **£3,287** (£3,371) | **£2,366.64** | 0.720 | **-£920.36** | -2.5% |
| **30 Dec-3 Jan** | **£2,600** (£2,717) | **£1,872.00** | 0.720 | **-£728.00** | -4.3% |
| **31 Dec-3 Jan** | **£1,951** (£2,084) | **£1,404.72** | 0.720 | **-£546.28** | **-6.4%** |
| 1-3 Jan | £1,178 (£1,219) | £848.16 | 0.720 | -£329.84 | -3.4% |

- 18-20 Dec is not offered (Smoobu min 3 on 18 Dec: correct).

**b) NYE: 31 Dec 865 to 773 (-10.6%) is the engine, not a DSO.**
- Reyhan's 16 Dec Scott Ellis DSOs are 17-18 Dec -2% min 3 (21:43:39Z) and 1-2 Jan -2% min 2 (21:43:52Z). **There is none on 29-31 Dec.**
- Scott Ellis was pushed at 21:44:09Z. Smoobu shows 773, so it is live.
- Under 0.72, NYE 31 Dec-3 Jan is now **£1,404.72 (£468/n)**, and 30 Dec-3 Jan is £1,872.00 (£468/n).
- **29 Dec 654 to 687 (+5%)** is also live.
- Corentin: **confirm or revert the NYE level.** Setting: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer.

**c) The +£15 per stay (t-seg-fee-1312), day 5: still there.**
- Every 0.9 card is 0.9 x Smoobu + **£165**. Example, 1-3 Jan: £1,060.20 + £165 = £1,225.20.
- On the lead-0 card: 3 nights x £452.67 = £1,358.00 = £1,193 + £165.
- Which fee it is: NOT CHECKED. Check Airbnb 1823298025501355473 > Pricing > Fees.

**d) Booking.com 3-24 Jan (carried):**
- Smoobu: room £3,828.68 incl. VAT, £150 cleaning, total £3,978.68, £182.32/n, commission £596.80.
- Promotions: NOT CHECKED (WAF).

### 5. t-p04-doublebook, day 48: 1455 still sells booked P04 nights, including tonight

The P04 (3562176) stay of 16-20 Dec is in progress. Search guests 2, tight 07:08:10Z-07:08:25Z, wide 07:10:38Z-07:10:42Z:

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **17-20 Dec (tonight; stay in progress)** | **booked** | **£662.15** (3 x £252.67, Last-minute -£95.85) | not offered |
| **18-20 Dec** | **booked** | **£450.24** | not offered |
| **2-5 Jan** | **booked** | **£599.41** (same as 16 Dec) | not offered |
| **2-4 Jan** | **booked** | **£451.77** (same) | not offered |
| 20-22 Dec (2 n) | open £330, **min 2** | not offered | **£252.45** (0.765) |
| 20-23 Dec | open £495 | not offered | £378.67 (0.765) |
| 4-7 Jan | open £377 | £561.16 (same) | £288.40 (0.765) |

- 1455 still offers booked nights, tonight included (day 48). It is the same flat, so a booking here would be a double booking. Its prices do not follow Smoobu.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block 17-20 Dec and 24 Dec-4 Jan now. Then block all, or unlist and map to 3562176.
- **P04 20-23 Dec min 2: Reyhan re-saved it on 16 Dec 21:43:25Z (-5%, min 2; it was -2% min 2 on 15 Dec).** The 2-night 20-22 Dec stay is on sale at £252.45 (was £263.15). This conflicts with `policy.listing_facts.P04.min_stay_rule`: **confirm or revert**.

### 6. The +15% markup check (t-bcom-markup-2511): still 0 of 5

Booking.com is behind the WAF (07:06:32Z), so nothing is verified. For a screenshot, Standard should be ceil(today's Smoobu x 1.15):

| Flat / night | Smoobu 17 Dec | Standard |
|---|---|---|
| P06 24 Dec (policy block) | £359 | **£413** |
| P06 25 Dec | £387 | **£446** |
| Scott Ellis 30 Dec | £649 | **£747** |
| Scott Ellis 31 Dec | £773 | **£889** |
| P20 26 Dec | £518 | £596 |
| P11 23 Dec | £237 | £273 |

Derived plans = Standard x 0.90 (NR) / 0.85 (Weekly) / 0.80 (Monthly) / 0.82 (NR Weekly).

### 7. Airbnb monitoring: bookings made in the last 14 days vs the 14 before

**Basis:**
- Smoobu `reservations.csv`, channel Airbnb, by `booked_on`, mapped refs.
- Last 14 = **3-16 Dec**; prior 14 = **19 Nov-2 Dec**.
- Paid = room before cleaning, extra-guest fees and commission (`ch15s/air14.py`).
- SEG and EW come from Smoobu price elements (`ch17/smoobu_ap17.json`). This read includes departed stays.
- The unsynced P04 1455 is NOT CHECKED.

| Ref | Last 14: bookings / nights / £ / £ per night | Prior 14: bookings / nights / £ / £ per night (+ since cancelled) |
|---|---|---|
| P04 | **0** | 3 / 10 / £1,161.26 / £116.13 (+1 cancelled, 3 n, £338.12) |
| P05 | 2 / 14 / £3,404.88 / £243.21 | 0 |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.62 | 3 / 10 / £2,230.46 / £223.05 |
| P13 | 1 / 7 / £773.06 / £110.44 | 0 |
| P20 | 2 / 15 / £2,115.20 / £141.01 | 2 / 4 / £1,140.55 / £285.14 (+1 cancelled, 1 n, £343.33) |
| **Portfolio (mapped)** | **6 / 44 / £8,378.14 / £190.41** | **8 / 24 / £4,532.27 / £188.84** (+2 cancelled, 4 n, £681.45) |
| **SEG (Scott Ellis 3588993)** | **0** | 2 / 8 / £2,662.56 / £332.82 |
| **EW (Eagle Wharf 13+19)** | 3 / 18 / £2,806.20 / £155.90 | 2 / 11 / £1,774.08 / £161.28 |
| All incl. SEG + EW | 9 / 62 / £11,184.34 / £180.39 | 12 / 43 / £8,968.91 / £208.58 |

- **The last-14 window is unchanged** (no Airbnb booking was made on 16 Dec). The change is only the prior window rolling forward a day (18 Nov out, 2 Dec in):
  - Mapped: 2 P04 bookings left the prior window.
  - EW: EW19 7-13 Dec (made 2 Dec) moved from the last-14 window into the prior one.
- **Mapped:** bookings 8 to 6 (-25%); nights +83.3%; £ +84.9%; £ per night +0.8%.
- **SEG:** no Airbnb booking for **18 days** (the last was made 29 Nov).
- **EW:** 3 vs 2; £155.90 vs £161.28 per night. Every EW stay is at 0.72.
- **Paid vs PriceLabs after stay discounts, Airbnb bookings made after 21 Oct: no new booking.** The last one is carried:
  - P20 8-16 Jan paid £1,139.84 = **0.854 of the expected £1,335.35 (-£195.51, -14.6%)**. This is unexplained by policy.
  - It is in line with every other post-21 Oct Airbnb booking: 0.72-0.765 x Smoobu on short stays, and 0.585-0.726 on weekly stays.

### 8. EW13 / EW19 after min 165 to 150; EW13 min stay; P20 capacity; P13 Monthly 25%

**Who and when (get_user_logs):**
- **Reyhan set EW13 min 165 to 150 at 16 Dec 21:44:46Z, and EW19 at 21:45:32Z.**
- Same batch:
  - EW13 20-23 Dec -2% min 2 (21:44:27Z); EW13 24-26 Dec +5% min 3 (21:44:35Z).
  - EW19 16-21 Dec -2% min 2 (21:45:15Z); **EW19 3-31 Jan -4% (21:46:04Z)**.
- EW13 was pushed at 21:45:12Z. **EW19 has not been pushed since 16 Dec 07:57:55Z**, so none of its 21:45-21:46Z edits are in Smoobu or on Airbnb.

**Cards** (Airbnb 1830618525454456201 = EW13, 1831296715867275872 = EW19; search guests 2; 07:07:43Z-07:08:05Z):

| Stay | EW13 Smoobu / room after | EW19 Smoobu / room after | Note |
|---|---|---|---|
| **10-13 Jan** | **£470 / £338.40** (was £495 / £356.40) | £495 / £356.40 (unchanged) | EW13 10 Jan **155** is live (below the old £165 floor). EW19 PriceLabs 10 Jan is 156 (stay £472) but not pushed. |
| 15-19 Jan | £709 / £510.48 | £710 / £511.20 | EW13 15 Jan 174 live. EW19 PriceLabs 171 (stay £696) not pushed. |
| **30 Dec-3 Jan** | booked (not offered) | **£1,139 / £820.08** (was £1,128 / £812.16) | **EW19 31 Dec 349 (+6%) is live** (in Smoobu since the 16 Dec 07:57Z push) |
| 31 Dec-4 Jan | booked | £986 / £709.92 (was £699.84) | |
| **20-22 Dec (2 n)** | **£372 / £267.84** | not offered (22 Dec booked) | **EW13 min 2 is live**: a 2-night stay is on sale |
| 20-23 Dec | £559 / £402.48 | not offered | |
| 17-20 Dec (lead 0) | booked | £642 / £513.60 (0.80) | |
| 18-20 Dec | booked | **not offered** (Smoobu min 3; PriceLabs min 2 not pushed) | wide 07:10:14Z |

- EW13 min 2 on 20-23 Dec is not covered by any policy rule (the min-3 rule is P04's). Still, it is Reyhan's change: confirm or revert, together with the floor cut.
- When EW19 is pushed, its January cards will fall about 4% (10-13 Jan to about £339.84, estimate = PriceLabs 472 x 0.72).

**P20 Waterford Court** (1791529331262420081):
- **Capacity, day 29: not changed.** 26-27 Dec is offered at **6** search guests (07:06:53Z) at £586.27 = £396.27 + £150 + **£40 extra guest**.
  - Policy max is 4. Setting: Airbnb 1791529331262420081 > Guests 4. Corentin: confirm or revert.
- Other cards:
  - 17-19 Dec (lead 0): £495.55 (0.85).
  - 3-6 Jan: £535.49 (0.765; was £543.14).
  - 5-7 Jan (2 n, Reyhan re-saved -5% min 2 at 21:43:13Z): £357.25 (was £375.62).
  - 16-23 Jan: £1,154.36 (Weekly; 0.765).
  - 8-16 Jan is correctly not offered (tight and wide).

**P13 Monthly 25% (t-p13-monthly25-0512): still live on 3064856.**
- 3-31 Jan, search guests 4, 07:08:28Z: Monthly **-£1,205.25 = 25.0% of £4,821**. That is **-£241.05 vs policy 20%**. There is a further -£116.74 of Airbnb monthly savings (Airbnb-funded).
- 3090701: -£932.20 = 20.0% of £4,661.
- Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
- **New: the P13 twins now have identical Smoobu prices on 3-15 Jan.** Every night is equal on both: 165 / 164 / 164 / 163 / 166 / 166 / 164 / 155 / 158 / 162 / 163 / 163 / 168. As a result, 3-6 Jan (£377.14) and 3-10 Jan (£881.27) show identical cards on both listings.
  - Reyhan's 16 Dec DSOs on 3-7 and 10-14 Jan (-5% min 2) were saved on 3064856 and copied to 3090701 (21:42:20Z / 21:42:30Z).
  - `policy.listing_facts.P13.twin_listings` says the twins must keep slightly different prices, or Airbnb may flag them as duplicates. Not a proposal to change the price level: just restore a small gap.

**P05 single nights** (search guests 6):
- 21-22 Dec: Smoobu **£1,994, min 1** to £1,525.41 (0.765).
- **29-30 Dec: £2,593 min 1** (orphan-blocker, up from 2,427) to £1,983.64 (0.765).
- 4-11 Jan (7 n): £2,274.34 (0.765).

**P06** (policy block, numbers only): **24-27 Dec is now offered** at £881.27 (3 x £336.76 incl. £129 cleaning; 0.765 of £1,152). Yesterday it was not offered.

### 9. Discount stacking seen (17 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead 1-26 | hidden 0.9 + Last-minute 15% | **0.765** (P04 1657, P05, P06, P12, P13, P20) |
| Airbnb, lead 0 | Last-minute 15% only | 0.850 (P12, P20) |
| Airbnb, lead 29-57 | hidden 0.9 | 0.900 (P12, P13) |
| Airbnb, lead 58+ | Early booking 5.0% / 10.2% | 0.950 / 0.898 |
| Airbnb, 7 n (P05, P12, P13, P20) | hidden 0.9 + Weekly 15% | 0.765 |
| Airbnb P13 3064856 / 3090701, 28 n | Monthly 25% / 20% (+ Airbnb monthly savings) | 0.750 / 0.800 host side |
| Airbnb Scott Ellis, EW13, EW19 | hidden 0.9 + Special offer 20% (+£15 per stay on SEG) | **0.720** (0.800 at lead 0) |
| Airbnb paid, P20 8-16 Jan (carried) | hidden 0.9 + Weekly 15% + off-card ~5.2% (estimate) | 0.726 |
| Booking.com paid, Scott Ellis 3-24 Jan (carried) | Standard x Weekly x promotions of about 31% (estimate) | 0.674 |
| Booking.com P12 20-28 Dec | **cancelled 17 Dec 05:37:57** (was 0.788) | - |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED live (WAF) |

### 10. Parity table

- Expected = Smoobu x policy (Airbnb 0%; weekly 15% at 7+ n; monthly 20% at 28+ n).
- Displayed = room after visible discounts, before taxes, excluding cleaning unless stated.
- Source = `ch17/air/<tag>.json` and the matching 17 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **Scott Ellis** | Airbnb | 17-20 Dec (0) / **29 Dec-2 Jan / 29 Dec-3 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan** / 1-3 Jan | 4 | £1,193 / £2,703 / £3,287 / £2,600 / £1,951 / £1,178 | same | £954.40 / **£1,946.16 / £2,366.64 / £1,872.00 / £1,404.72** / £848.16 (+£15/stay) | -20.0% / -28.0% x5 | FLAG | se_t1720dec 07:07:30Z ... se_t0103jan 07:07:41Z; sew_3103jan 07:09:56Z |
| **P12** | Airbnb | **17-19 Dec (0)** / 18-20 Dec / **20-23 Dec / 20-27 Dec (7 n)** / 24-27 Dec / 10-13 Jan | 2 | £517 / £544 / £813 / £1,993 / £900 / £621 | not for sale (post-handback) | **£439.45** / £416.15 / **£621.93 / £1,524.62** / £688.49 / £475.06 | -15.0% / -23.5% x2 / -10.0% vs Weekly / -23.5% x2 | FLAG (+ post-handback) | p12t_1719dec 07:06:23Z, p12w_1719dec 07:09:00Z, p12t_1820dec 07:06:25Z, p12t_2023dec 07:06:27Z, p12t_2027dec 07:06:29Z, p12w_2027dec 07:09:11Z, p12t_2427dec 07:06:30Z, p12t_1013jan 07:06:32Z |
| P12 | Airbnb | 11-14 / 12-15 Feb (56/57) | 2 | £671 / £664 | same | £603.90 / £597.60 | -10.0% each | FLAG | p12t_1114feb 07:06:34Z, p12t_1215feb 07:06:37Z |
| P12 | Airbnb | 13-16 / 14-17 Feb (58/59) | 2 | £651 / £638 | same | £618.60 / £573.20 | -5.0% / -10.2% (Early booking, visible) | OK (visible) | p12t_1316feb 07:06:41Z, p12t_1417feb 07:06:45Z |
| **EW19** | Airbnb | 17-20 Dec (0) / **30 Dec-3 Jan** / 31 Dec-4 Jan / 10-13 Jan / 15-19 Jan | 2 | £642 / £1,139 / £986 / £495 / £710 | same | £513.60 / **£820.08** / £709.92 / £356.40 / £511.20 | -20.0% / -28.0% x4 | FLAG | ews_1720dec 07:07:43Z, ews_3003jan 07:07:53Z, ews_3104jan 07:07:55Z, ews_1013jan 07:07:57Z, ews_1519jan 07:08:05Z |
| EW19 | Airbnb | 18-20 Dec | 2 | £472, Smoobu min 3 | not for sale (min 3 in Smoobu) | not offered | n/a | OK (PriceLabs min 2 not pushed) | ews_1820dec 07:07:44Z, ewsw_1820dec 07:10:14Z |
| **EW13** | Airbnb | **20-22 Dec (2 n, min 2)** / 20-23 Dec / **10-13 Jan** / 15-19 Jan | 2 | £372 / £559 / £470 / £709 | same | £267.84 / £402.48 / **£338.40** / £510.48 | -28.0% x4 | FLAG | ews_2022dec 07:07:46Z, ews_2023dec 07:07:50Z, ews_1013jan 07:07:57Z, ews_1519jan 07:08:05Z |
| EW13 | Airbnb | 17-20 Dec / 30 Dec-3 Jan / 31 Dec-4 Jan | 2 | booked | not for sale | not offered | n/a | OK | ews_1720dec, ews_3003jan, ews_3104jan |
| **P20** | Airbnb | 17-19 Dec (0) / 26-27 Dec / 3-6 Jan / 5-7 Jan | 2 | £583 / £518 / £700 / £467 | same | £495.55 / £396.27 / £535.49 / £357.25 | -15.0% / -23.5% x3 | FLAG | p20t_1719dec 07:06:48Z, p20t_2627dec 07:06:52Z, p20t_0306jan 07:06:55Z, p20t_0507jan 07:07:05Z |
| P20 | Airbnb | 16-23 Jan (7 n) | 2 | £1,509 | £1,282.65 | £1,154.36 | -10.0% | FLAG | p20t_1623jan 07:07:19Z |
| P20 | Airbnb | 26-27 Dec | **6** | £518 | not for sale (max 4) | £436.27 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:06:53Z |
| P20 | Airbnb | 8-16 Jan | 2 | booked | not for sale | not offered | n/a | OK | p20t_0816jan 07:07:10Z, p20w_0816jan 07:09:28Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £4,821 | £3,856.80 | £3,615.75 host side (£3,649.01 guest) | **-6.25% (-£241.05)** | **FLAG** | p13t_0331jan 07:08:28Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £4,661 | £3,728.80 | £3,728.80 host side | 0.0% | OK | p13t_0331jan 07:08:28Z |
| P13 both twins | Airbnb | 3-10 Jan (7 n) / 3-6 Jan / 15-18 Jan | 4 | £1,152 / £493 / £521 and £500 | £979.20 / £493 / same | £881.27 / £377.14 / £468.90 and £450.00 | -10.0% / -23.5% / -10.0% | FLAG (+ identical twins 3-15 Jan) | p13t_0310jan 07:08:32Z, p13t_0306jan 07:08:35Z, p13t_1518jan 07:08:39Z |
| P05 | Airbnb | **21-22 Dec (1 n)** / **29-30 Dec (1 n)** / 4-7 Jan | 6 | £1,994 / £2,593 / £1,250 | same | £1,525.41 / £1,983.64 / £956.25 | -23.5% each | FLAG | p05t_2122dec 07:08:42Z, p05t_2930dec 07:08:44Z, p05t_0407jan 07:08:46Z |
| P05 | Airbnb | 4-11 Jan, 7 n | 6 | £2,973 | £2,527.05 | £2,274.34 | -10.0% | FLAG | p05t_0411jan 07:08:48Z |
| P04 1657 | Airbnb | **20-22 Dec (2 n, min 2)** / 20-23 Dec / 4-7 Jan | 2 | £330 / £495 / £377 | 20-22: not for sale under the min-3 policy; others same | **£252.45** / £378.67 / £288.40 | -23.5% x3 | FLAG (min 2) | p04_2022dec 07:08:19Z, p04_2023dec 07:08:21Z, p04_0407jan 07:08:25Z |
| **P04 unsynced 1455** | Airbnb | **17-20 / 18-20 Dec; 2-5 / 2-4 Jan** | 2 | **booked** | not for sale | **£662.15 / £450.24 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1720dec 07:08:10Z, p04w_1720dec 07:10:38Z, p04_1820dec 07:08:12Z, p04_0205jan 07:08:14Z, p04w_0205jan 07:10:42Z, p04_0204jan 07:08:17Z |
| P04 1455 | Airbnb | 4-7 Jan | 2 | open £377 | n/a (unsynced) | £561.16 incl. cleaning | n/a | FLAG (unsynced) | p04_0407jan 07:08:25Z |
| P06 | Airbnb | 24-27 Dec | 2 | £1,152 | (policy block) | £881.27 | -23.5% | numbers only | p06t_2427dec 07:08:49Z |
| P12 | Booking.com (paid) | 20-28 Dec | - | - | - | **cancelled 17 Dec 05:37:57**; fee kept: NOT CHECKED | - | - | Smoobu reservations + price elements 07:05:40Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:06:32Z | - | - | ch17/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 07:06:32Z / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not add them up. Largest vs Smoobu:

| Item | Gap |
|---|---|
| Scott Ellis 29 Dec-3 Jan | **£920.36** |
| Scott Ellis 29 Dec-2 Jan | **£756.84** |
| Scott Ellis 30 Dec-3 Jan | £728.00 |
| P05 29-30 Dec (1 n) | £609.36 |
| Scott Ellis 31 Dec-3 Jan | £546.28 |
| P05 21-22 Dec (1 n) | £468.59 |
| P12 20-27 Dec (post-handback) | £468.38 |
| EW19 30 Dec-3 Jan | £318.92 |
| P13 3064856 monthly excess (vs policy) | £241.05 |
| Scott Ellis 17-20 Dec (lead 0) | £238.60 |

### 11. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.850 / 0.800 / 0.765 / 0.720 | £90.00 / £85.00 / £80.00 / £76.50 / £72.00 | £76.05 / £71.83 / £67.60 / £64.64 / £60.84 |
| Airbnb P20 8-16 Jan (paid, 0.726, carried) | £72.56 | £61.31 (15.5%) |
| Booking.com Scott Ellis 3-24 Jan (paid, carried) | £67.42 | £57.31 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics.warnings` is empty (unchanged).
- The model ordering holds: Vrbo > Booking.com > Direct > Airbnb on net.
- With the P12 Booking.com stay cancelled, the only realised Booking.com example left on the list is Scott Ellis (£57.31). That is below Airbnb P20 (£61.31). Booking.com does not net at least Airbnb on that pair, but both are single bookings (estimate-level comparison).
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo blocked; no direct URL).

**`rate_leak_next_30`:**
- Top-level `rate_leak_next_30` is `null` in today's pack. The figures below are the per-property values. VAT-corrected = Booking.com nights x 1.2 (`ch17s/vat17.py`).
- **Caveat: the expected side is PriceLabs `booked_price`, and it rolls forward on booked nights.** It changed on **99 of 106** nights that were booked on both days. Read these figures as "paid vs a moving reference", not as the leak at booking.

| Flat | Pack 16 Dec | Pack 17 Dec | VAT-corrected | Notes |
|---|---|---|---|---|
| P04 | -28.4% (12 n) | -27.7% (11 n) | -27.7% | all Airbnb |
| P05 | -9.1% (16 n) | -10.0% (16 n) | -10.0% | all Airbnb |
| P06 | -48.6% (13 n) | -47.4% (13 n) | -43.0% | Airbnb 7 n -49.7%; Booking.com 6 n -32.4%; policy block |
| P11 | -16.2% (10 n) | **-20.3%** (10 n) | **-4.3%** (was +0.6%) | all Booking.com; reference rose |
| P12 | null | null (handback-aware) | continuing 8 n -25.7% | The cancelled 20-28 Dec stay has left. 29 Dec-5 Jan only (Booking.com) |
| P13 | -46.8% (4 n) | -46.6% (4 n) | -35.9% | 3064856 Booking.com only; **the pack still omits 3090701** |
| P20 | -27.0% (18 n) | **-32.9%** (19 n) | -32.9% | all Airbnb; reference rose |

### 12. Fees and min stay

**Fees:**
- Cards reconcile with these cleaning fees: P04 £142 (3 n) / £129 (2 n), P05 £195, P06 £129, P12 £150 (3+ n) / £125 (2 n), EW13 / EW19 / P13 / P20 £150.
- **Scott Ellis £165 per stay (+£15; which fee: NOT CHECKED).**
- P20 adds £40 at 6 search guests.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay (Smoobu vs cards):**
- **P04 20-23 Dec min 2** (Reyhan re-saved 16 Dec 21:43:25Z): the 2-night 20-22 Dec stay is offered. Policy is min 3: confirm or revert.
- **EW13 20-23 Dec min 2** (Reyhan 21:44:27Z): the 2-night 20-22 Dec stay is offered.
- **EW19 16-21 Dec min 2** (Reyhan 21:45:15Z) is in PriceLabs only. Smoobu still has min 3 on 18-20 Dec (EW19 not pushed), so 18-20 Dec is not offered.
- **P12 17-19 Dec min 2** (Reyhan 21:41:16Z): offered (post-handback).
- P20 5-7 Jan min 2 (Reyhan 21:43:13Z): offered. P20 26 Dec min 1: offered.
- P05 21 Dec and 29 Dec min 1: offered.
- Scott Ellis 18 Dec min 3 (18-20 not offered); 31 Dec min 3; 1 Jan min 2 (Reyhan 21:43:52Z): all consistent with the cards.
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **High: Scott Ellis Special offer 20% (day 26) on NYE, now on top of the engine's 31 Dec cut (865 to 773, -10.6%; no DSO behind it).**
   - Cards: 29 Dec-3 Jan £2,366.64 (-£920.36); 29 Dec-2 Jan £1,946.16 (-£756.84); 30 Dec-3 Jan £1,872.00 (-£728.00); 31 Dec-3 Jan £1,404.72 (-£546.28; -6.4% vs yesterday).
   - The same 0.72 applies on EW19: 30 Dec-3 Jan £820.08 (-£318.92).
   - Setting: Airbnb 1823298025501355473 / 1831296715867275872 / 1830618525454456201 > Pricing > Discounts > Special offer. Corentin: confirm or revert the SEG NYE level.
2. **Critical (Corentin): P12 is fully on sale again after the handback (day 14).**
   - The Booking.com 20-28 Dec stay was **cancelled 17 Dec 05:37:57**, about 30 h after it was made.
   - Airbnb now sells 17-27 Dec: 17-19 Dec £439.45 (tonight); 20-23 Dec £621.93; 20-27 Dec £1,524.62.
   - Reyhan added another post-handback DSO (16 Dec 21:41:16Z, 16-19 Dec -5% min 2).
   - Booking.com: NOT CHECKED (WAF). The Vrbo copy is stale: it still shows 20 Dec-5 Jan unavailable (refresh 16 Dec 21:41:37Z).
   - Fix: re-block from 17 Dec on Smoobu 2699998, Airbnb 1414703602412646285, the Booking.com calendar and the Vrbo copy, except 28 Dec-5 Jan. Or update `policy.handbacks.P12`.
   - Booking.com cancellation fee kept: NOT CHECKED (Smoobu price elements unchanged, no fee line).
3. **Critical: hidden Airbnb layers (a-airbnb-rules), day 49: £5,137.10 confirmed / £6,552.76 including estimates (strict £5,003.56 / £6,552.76).** Carried, because there was no new Airbnb booking.
   - The cut-off holds at lead 57 yes / 58 no.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules.
4. **Critical: unsynced 1455 still sells booked P04 nights, including tonight (stay 16-20 Dec in progress), day 48.**
   - 17-20 Dec £662.15; 18-20 Dec £450.24; 2-5 Jan £599.41; 2-4 Jan £451.77.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block now.
5. **High: P13 3064856 Monthly 25% vs policy 20%: -£241.05 on 3-31 Jan.** Setting: Airbnb 1571600691689064213 > Pricing > Discounts > Monthly 20%.
6. **High: Reyhan's 16 Dec 21:41-21:46Z batch (27 log entries, 2 different IP addresses alternating). Confirm or revert:**
   - EW13 / EW19 min 165 to 150. EW13 10 Jan 155 is live, and the 10-13 Jan card is £338.40.
   - EW19 3-31 Jan -4% (not pushed yet).
   - EW13 20-23 Dec min 2 (live, 2-night £267.84).
   - P04 20-23 Dec -5% min 2 (against the min-3 rule).
   - P12 16-19 Dec (post-handback).
   - P13 twins made identical on 3-15 Jan (`policy.listing_facts.P13.twin_listings`).
7. **High: t-bcom-markup-2511 still 0 of 5** (WAF).
   - Booking.com since 24 Oct: **35 / 18 / 17 continuing** (cancelled 47.5% of £); **33 / 17 / 16 handback-aware**, unchanged.
   - There has been no new Booking.com booking on an in-management flat since 8 Dec.
8. **Medium: P20 capacity 6, day 29** (+£40 at 6 search guests). Setting: Airbnb 1791529331262420081 > Guests 4.
9. **Medium: Airbnb monitoring.**
   - Mapped: 6 vs 8 bookings; £ per night £190.41 vs £188.84.
   - SEG: 0 vs 2 (none for 18 days). EW: 3 vs 2.
   - No new booking for the paid-vs-PriceLabs check (P20 8-16 Jan carried at 0.854 of expected).
10. **Medium: Scott Ellis +£15 per stay (t-seg-fee-1312), day 5.** Check Airbnb 1823298025501355473 > Pricing > Fees.

Data gaps:
1. Booking.com live NOT CHECKED (AWS WAF 07:06:32Z, not circumvented). This covers:
   - Standard vs Smoobu, derived plans and the +15% check;
   - promotions, plan minimums and same-date ordering;
   - whether P12 20-27 Dec is open again on Booking.com;
   - Scott Ellis 3-24 Jan.
2. P12 Booking.com cancellation: whether a fee was kept is NOT CHECKED. Smoobu keeps the original price elements and has no fee or payout line.
3. Vrbo (proxy 403), Agoda (not tried) and Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed. The Vrbo copy's stale "unavailable" on 20 Dec-5 Jan comes from PriceLabs; the public Vrbo calendar was not seen.
4. P20 8-16 Jan off-card 0.948: not identified (no Airbnb reservation breakdown).
5. Smoobu channel pricing rules cannot be read through the API.
6. PriceLabs `booked_price` rolls forward (99 of 106 booked nights moved overnight), so `rate_leak_next_30` is "paid vs a moving reference". The top-level pack field is null, and the P13 line omits 3090701.
7. EW19 (last push 16 Dec 07:57:55Z): PriceLabs and Smoobu differ on 10 / 15 Jan (156 / 171 vs 165 / 174) and on min stay 18-20 Dec. The cards follow Smoobu. P12: Smoobu is about 5.3% above PriceLabs on 18-27 Dec.
8. Airbnb monitoring leaves out the unsynced 1455.
