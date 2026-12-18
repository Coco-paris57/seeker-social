## Channel parity

Run date D = 2026-12-18 (Friday, GMT). I read `data/policy.json` first and do not re-raise what it settles: the 15% weekly / 20% monthly stay discounts, Booking.com promotion stacking (size only), the Visibility Booster, the +15% Booking.com markup and derived rate plans, P13 = one flat, the P02/P03/P06/P07 blocks and the P14 setup. P06 (policy block) and P12 (handback, last night 13 Dec) are reported as numbers only.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**, 18 apartments, 18 Dec-20 Feb, **2026-12-18T06:57:47Z**.
- **Smoobu GET `/api/reservations` + `/price-elements`** (amounts, dates, types only; no guest fields, no reservation ids):
  - `modifiedFrom` 17 Dec, read **06:57:54Z**: 5 records (detail in §1 and §5).
  - Scott Ellis / EW13 / EW19 stays, all channels, read 06:58:20Z (they are not in `reservations.csv`).
- **PriceLabs** (one call at a time):
  - `get_user_logs` (listing, 17-18 Dec): **13 entries, all Reyhan's, 17 Dec 16:36:48Z-16:41:22Z, from 2 different IP addresses** (not printed).
  - `get_listing_prices` on the P12 Vrbo copy (18 Dec-10 Jan).
  - The 18 Dec snapshot files (`raw/prices_*.json`, `raw/listing_data.json`).
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), **07:00:14Z-07:03:06Z**, 56 searches (50 tight, 3 narrow, 3 wide), plus one test search at 06:59Z.
  - One JSON per search (URL, dates, search guests, timestamp).
  - "Room" = the first price line minus cleaning, before taxes.
- **`channel_checks.csv`**: the 17 Dec file is not on this container. **I created `data/snapshots/2026-12-18/channel_checks.csv` fresh with today's 47 Airbnb rows** (under `flock .channel_checks.csv.lock`).
  - Each row is one search card: date = check-in, nightly = room after visible discounts / nights, source = URL + timestamp + stay + search guests.
  - Stored check history before today is not available.
- **Booking.com live: NOT CHECKED.** One plain search (St John's Wood, 18-20 Dec, search guests 4) at **07:04:08Z** returned HTTP 202 with an AWS WAF challenge (8,859 bytes). I did not try to get past it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403, 07:04:08Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults that Corentin has not confirmed.**
- New container: yesterday's scratch files (`ch17/...`) are gone. Day-over-day comparisons below use the committed 17 Dec section.

(Scratch: `/tmp/claude-0/s/091863761857/scratchpad/channel18/` (`air/*.json`, `smoobu_*.json`, `calc_rows.json`). Scripts: `/tmp/claude-0/s/091863761857/scratchpad/channel18s/`.)

### 1. Hidden Airbnb layers (a-airbnb-rules), day 50: two new long Airbnb stays at 0.68

**New since yesterday: two Airbnb bookings made on 17 Dec, both on Eagle Wharf** (unmapped, so they are not in `reservations.csv` and not in the pack's "no booking on 16-18 Dec"):

| Flat | Stay | Made (Smoobu clock) | Paid room (base) | Per night | PriceLabs `booked_price` | Paid / PriceLabs | Expected after policy monthly 20% | Gap |
|---|---|---|---|---|---|---|---|---|
| **EW13 (3593000)** | 4 Jan-8 Feb, 35 n | 17 Dec 14:33 | **£4,251.36** | £121.47 | £6,252 (all 35 nights in file) | **0.6800 exactly** (6,252 x 0.68 = 4,251.36) | £5,001.60 | **-£750.24 (-15.0%)**, confirmed |
| **EW19 (3593001)** | 31 Dec-21 Feb, 52 n | 17 Dec 17:20 | **£6,704.80** | £128.94 | £8,951 on 48 nights (file ends 16 Feb) | 0.68 if the last 4 nights sum £909 (Smoobu now shows £911) | £7,888.00 (estimate) | **-£1,183.20 (-15.0%)**, estimate |

- Cleaning £150 each. Commission £682.21 / £1,062.50 (15.5%).
- **0.68 = 0.80 x 0.85.** That is the policy monthly 20% plus one more 15% layer. Most likely this is the Smoobu last-minute rule (-15% within 28 days; both bookings were made 14 and 18 days out). **Estimate**: Airbnb's own breakdown was not seen.
- The 28-night cards on P13 show no hidden 0.9 (§9), so the 0.9 seen on shorter stays does not explain this.
- **Both stays pay less per night than the EW floor**: £121.47 and £128.94 against PriceLabs min £150 (Reyhan cut it from £165 on 16 Dec).
- **Ledger:**
  - **£5,887.34 confirmed** (was £5,137.10; +£750.24 EW13).
  - **£8,486.20 including estimates** (was £6,552.76; +£750.24 EW13 and +£1,183.20 EW19).
  - Under the strict rule (exact to the penny): **£5,753.80 / £8,486.20**.
- **Cut-off still lead 57 yes / 58 no.** P12, search guests 2:
  - 12 Feb (56): 0.900.
  - 13 Feb (57): 0.900 (£576.00 / £640).
  - 14 Feb (58): 1.000 with a visible Early booking -£32.40 (5.2%), so 0.948.

### 2. Booking.com since 24 Oct: unchanged

`reservations.csv`, mapped refs. The P04 20-23 Nov triplicate is counted once.

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| **18 Dec, continuing** | **35, £28,417.84** | **18, £14,913.91** | **17, £13,503.93 (47.5% of £)** |
| **18 Dec, handback-aware** | **33, £25,066.44** | **17, £13,060.84** | 16, £12,005.60 (47.9%) |

- Same as 17 Dec. **There has been no Booking.com booking since 15 Dec**, and that one (P12 20-28 Dec) was cancelled 17 Dec 05:37:57.
- **The last new Booking.com booking on an in-management flat is still 8 Dec.**
- Unmapped flats, from Smoobu: Scott Ellis has 2 Booking.com bookings made since 15 Nov:
  - 30 Dec-4 Jan, cancelled;
  - 3-24 Jan, confirmed, room £3,828.68 incl. VAT.
  - EW13 / EW19 have none.
- P12 20-28 Dec cancellation: the price elements are still the original ones (base £1,498.33, cleaning £150, commission £247.25, VAT £249.72). There is no fee or payout line. **Whether Booking.com kept a fee: NOT CHECKED.**

### 3. Scott Ellis 18-20 Dec: Airbnb is fine, Booking.com drops the room (cause NOT CHECKED)

**Checked from here:**

- **Smoobu** (GET 06:57:47Z):
  - 18 / 19 / 20 Dec are **open at £388 / £422 / £380, min 2 on each night**. 21-27 Dec is booked (Airbnb 21-26 and 26-29 Dec).
  - Smoobu has Reyhan's 18-20 Dec -2% min 2 (16:38:45Z; Scott Ellis pushed 16:39:33Z).
  - Smoobu also has one "Blocked channel" record, created 17 Dec 15:59, for the night of 17 Dec only (17-18 Dec). It does not cover 18-20 Dec.
- **Airbnb 1823298025501355473 sells the stay at every search size** (search guests 2, 4 and 6):

| Stay (lead) | Smoobu | Airbnb card | Room before / after Special offer | x Smoobu | Source |
|---|---|---|---|---|---|
| 18-20 Dec (0) | £810 | **£813 total** (was £975) | £810.00 / £648.00 | 1.000 / **0.800** | se2/se4/se6_12-18_12-20, 07:00:14Z-07:00:36Z |
| 18-21 Dec (0) | £1,190 | **£1,117 total** (was £1,355) | £1,190.00 / £952.00 | 1.000 / 0.800 | se4/se6_12-18_12-21, 07:00:20Z-07:00:23Z |
| 19-21 Dec (1) | £802 | **£742.44 total** (was £886.80) | £721.80 / £577.44 | 0.900 / 0.720 | se4/se6_12-19_12-21, 07:00:31Z-07:00:34Z |
| 20-21 Dec (1 n) | £380, min 2 | not offered | - | - | se4_12-20_12-21, sew4 07:03:06Z (correct) |

- These are **the same totals Corentin saw at 22:03 London** (£813 / £1,117 / £743). So Smoobu's availability, min stay and max guests for 18-20 Dec are accepted by Airbnb, and the problem is on the Booking.com side.
- **Expected Booking.com Standard rate** (ceil(Smoobu x 1.15), before promotions, cleaning £150 separate):
  - 18 / 19 / 20 Dec = **£447 / £486 / £437**.
  - 18-20 = **£933**; 18-21 = £1,370; 19-21 = £923.

**NOT CHECKED on Booking.com.** The property page is behind the WAF (07:04:08Z), and the extranet is not accessible from here. Corentin sees:
- the extranet calendar for Room 1770470801 showing Bookable, 1 room, min 2, no CTA/CTD;
- the property page dropping the room for 18-20 Dec and returning to search;
- other open dates working.

**What to check, in order** (each is an extranet screen or a guest-side test):
1. **Rate-plan restrictions.** Rates & Availability > Calendar > Room 1770470801. Expand every rate plan (Standard, Non-refundable, Weekly, Monthly, NR Weekly) on 18, 19 and 20 Dec and read: open/closed, min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD.
   - Booking.com hides the room when no plan is sellable. Smoobu writes prices and min stay to the Standard plan only (policy `booking_rate_plans`).
   - If the Standard plan still holds the old min 3 (18 Dec was min 3 until 16:38:45Z) or is closed while the room row shows min 2, the result is exactly this.
   - Weekly (7) and Monthly (28) can never sell 2 nights.
2. **Lead time on request to book.** The page shows "Send an enquiry / not instantly confirmed". Hypothesis (not checked): Booking.com does not offer request-to-book stays that arrive inside its response window. 18 Dec was next-day at 22:03 and is same-day now.
   - Test on the property page: 19-21 Dec (lead 1) and 29 Dec-2 Jan (lead 11).
   - If 29 Dec-2 Jan works but 18-20 and 19-21 do not, it is lead time. Then check Property > Policies (same-day / last-minute booking cut-off) and the request-to-book setting, or ask Booking.com Partner Support.
3. **Guest count.** Repeat 18-20 Dec with 2 adults. Airbnb accepted 2, 4 and 6.
4. Which "other open dates" worked is not recorded. Name them, so the test separates lead time from a date-specific restriction.

What is at stake tonight: Airbnb sells 18-20 Dec at a £648 room (0.80 of Smoobu). The Booking.com Standard rate would be £933 before Booking.com promotions.

### 4. Scott Ellis Airbnb: Special offer 20% still on every card (day 27)

Search guests 4, 07:00:42Z-07:00:53Z. Every card is hidden 0.9 x Special offer 20% = **0.720** (0.800 at lead 0). Cleaning is £165 (+£15 per stay, day 6; which fee it is: NOT CHECKED).

| Stay | Smoobu 18 Dec (17 Dec) | Room after | Gap vs Smoobu | Card vs 17 Dec |
|---|---|---|---|---|
| **29 Dec-2 Jan** | £2,662 (£2,703) | **£1,916.64** | **-£745.36** | -1.5% |
| **29 Dec-3 Jan** | £3,270 (£3,287) | **£2,354.40** | **-£915.60** | -0.5% |
| **30 Dec-3 Jan** | £2,571 (£2,600) | **£1,851.12** | **-£719.88** | -1.1% |
| **31 Dec-3 Jan** | £1,896 (£1,951) | **£1,365.12** | **-£530.88** | -2.8% |
| 1-3 Jan | £1,128 (£1,178) | £812.16 | -£315.84 | -4.2% |

- NYE: 31 Dec is £768 in Smoobu. PriceLabs has uncustomized 605, user 770, and Reyhan's +20% min 3 (16:39:10Z).
- Even under that +20%, Airbnb guests pay **£455/n** for 31 Dec-3 Jan (£1,365.12).
- No Scott Ellis Airbnb booking has been made for **19 days**.
- Corentin: **confirm or revert the Special offer.** Setting: Airbnb 1823298025501355473 > Pricing > Discounts > Special offer.

### 5. P12 Mile End: post-handback exposure (day 15)

- Smoobu 2699998 (06:57:47Z): **56 open nights between 18 Dec and 20 Feb, £12,286 at Smoobu rates. All of them are after the 13 Dec handback.**
  - 18-27 Dec is open (247 / 264 / 244 / 244 / 234 / 238 / 285 / 282 / 285 / 320). Min 2, except 24-25 Dec at min 3.
  - 28 Dec-5 Jan is booked (Booking.com, confirmed).
  - From 6 Jan it is open.
- **Reyhan added another post-handback DSO**: 17 Dec 16:36:48Z, **17-23 Dec -5% min 2**, also copied to the Vrbo copy. **Confirm or revert.**
- Airbnb 1414703602412646285, search guests 2:

| Stay (lead) | Smoobu | Room after | x Smoobu | Source |
|---|---|---|---|---|
| **18-20 Dec (0, tonight)** | £511 | **£434.35** (Last-minute -£76.65 visible) | 0.850 | p12_12-18_12-20 07:01:16Z |
| 20-23 Dec (2) | £722 | £552.33 (no visible line) | 0.765 | p12_12-20_12-23 07:01:18Z |
| **20-27 Dec (2), 7 n** | £1,812 | **£1,386.17** (Weekly -£244.63) | 0.765 | p12_12-20_12-27 07:01:21Z |
| 24-27 Dec (6) | £852 | £651.77 | 0.765 | p12_12-24_12-27 07:01:24Z |
| 10-13 Jan (23) | £619 | £473.53 | 0.765 | p12_01-10_01-13 07:01:27Z |
| 12-15 / 13-16 / 14-17 Feb | £666 / £640 / £625 | £599.40 / £576.00 / £592.60 | 0.900 / 0.900 / 0.948 | 07:01:30Z-07:01:35Z |

- **Vrbo copy (12038157) is no longer stale.** It was refreshed 17 Dec 16:37:12Z and pushed 16:41:53Z.
  - It now shows **18-27 Dec open**: 245 / 265 / 250 / 270 / 260 / 265 / 285 / 280 / 285 / 320; min 2, min 3 on 24-25.
  - 28 Dec-5 Jan is unavailable; 6 Jan onward is open.
  - So P12 is on sale post-handback on Airbnb and, per PriceLabs, on Vrbo. Whether the public Vrbo page shows it: NOT CHECKED (proxy 403).
- Booking.com: NOT CHECKED (WAF). Smoobu has 18-27 Dec and 6 Jan onward open, so the Standard rate is most likely open too (inference).
- Fix: block from 18 Dec on every channel, except the booked 28 Dec-5 Jan:
  - Smoobu > Calendar > 2699998;
  - Airbnb 1414703602412646285 > Calendar;
  - Booking.com extranet > Mile End > Calendar;
  - the Vrbo copy in PriceLabs / Vrbo.
  - Or update `policy.handbacks.P12` if P12 continues.

### 6. t-p04-doublebook, day 49: 1455 still sells booked P04 nights, including tonight

The P04 (3562176) stay of 16-20 Dec is in progress. Search guests 2, tight 07:02:11Z-07:02:49Z, wide 07:02:52Z. The synced listing is **1657859794156786222**.

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **18-20 Dec (tonight; stay in progress)** | **booked** | **£487.05** (2 x £276, Last-minute -£64.95) | not offered |
| **2-5 Jan** | **booked** | **£599.41** (same as 17 Dec) | not offered |
| 4-7 Jan | open £374 | £561.16 (same) | £428.10 (room £286.10, 0.765) |
| 20-22 Dec (2 n) | open £320, **min 2** | not offered | **£373.80** (room £244.80, 0.765) |
| 20-23 Dec | open £480 | not offered | £509.20 (room £367.20, 0.765) |
| 24-27 Dec | booked | not offered | not offered |

- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block 18-20 Dec and 24 Dec-4 Jan now. Then block all of it, or unlist it and map it to 3562176.
- **P04 20-23 Dec min 2, third save**: Reyhan set **-7% min 2 at 17 Dec 16:38:16Z** (16 Dec it was -5% min 2; 15 Dec -2% min 2). The 2-night 20-22 Dec stay is on sale at £373.80. This conflicts with `policy.listing_facts.P04.min_stay_rule`: **confirm or revert**.
- The P04 Airbnb 24-27 Dec stay was modified 17 Dec 19:02:42 (Smoobu total £607.01: base £345.01, cleaning £142, additional-guest fee £120). It is still booked in Smoobu.

### 7. The +15% markup check (t-bcom-markup-2511): still 0 of 5

Booking.com is behind the WAF (07:04:08Z), so nothing is verified. For a screenshot, Standard should be ceil(today's Smoobu x 1.15):

| Flat / night | Smoobu 18 Dec | Standard |
|---|---|---|
| **Scott Ellis 18 / 19 / 20 Dec** | £388 / £422 / £380 | **£447 / £486 / £437** |
| Scott Ellis 30 Dec | £675 | £777 |
| Scott Ellis 31 Dec | £768 | £884 |
| P20 26 Dec | £539 | £620 |
| P11 23 Dec | £233 | £268 |
| P06 24 Dec (policy block) | £373 | £429 |

Derived plans = Standard x 0.90 (NR) / 0.85 (Weekly) / 0.80 (Monthly) / 0.82 (NR Weekly).

### 8. Airbnb monitoring: bookings made in the last 14 days vs the 14 before

**Basis:**
- Smoobu `reservations.csv`, channel Airbnb, by `booked_on`, mapped refs.
- Last 14 = **4-17 Dec**; prior 14 = **20 Nov-3 Dec**.
- Paid = room before cleaning, extra-guest fees and commission.
- SEG and EW come from the Smoobu read at 06:58:20Z.
- The unsynced P04 1455 is NOT CHECKED.

| Ref | Last 14: bookings / nights / £ / £ per night | Prior 14: bookings / nights / £ / £ per night (+ since cancelled) |
|---|---|---|
| P04 | **0** | 3 / 10 / £1,161.26 / £116.13 (+1 cancelled, 3 n, £338.12) |
| P05 | 2 / 14 / £3,404.88 / £243.21 | 0 |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.62 | 3 / 10 / £2,230.46 / £223.05 |
| P13 | 1 / 7 / £773.06 / £110.44 | 0 |
| P20 | 2 / 15 / £2,115.20 / £141.01 | 1 / 1 / £426.00 / £426.00 (+1 cancelled, 1 n, £343.33) |
| **Portfolio (mapped)** | **6 / 44 / £8,378.14 / £190.41** | **7 / 21 / £3,817.72 / £181.80** (+2 cancelled, 4 n, £681.45) |
| **SEG (Scott Ellis 3588993)** | **0** | 2 / 8 / £2,662.56 / £332.82 |
| **EW (Eagle Wharf 13+19)** | **5 / 105 / £13,762.36 / £131.07** | 2 / 11 / £1,774.08 / £161.28 |
| All incl. SEG + EW | 11 / 149 / £22,140.50 / £148.59 | 11 / 40 / £8,254.36 / £206.36 |

- **Mapped, last 14 unchanged.** No mapped Airbnb booking has been made since 15 Dec. The prior window lost one P20 booking (made 19 Nov).
- **EW: +2 long stays made 17 Dec** (35 n and 52 n, §1). EW nights 105 vs 11. But £ per night is £131.07 vs £161.28 (-18.7%), and both long stays are below the £150 floor.
- **SEG: no Airbnb booking for 19 days** (the last was made 29 Nov).
- **Paid vs PriceLabs after stay discounts (Airbnb bookings made after 21 Oct):**
  - **EW13 4 Jan-8 Feb: 0.850 of expected (-£750.24), exact.**
  - **EW19 31 Dec-21 Feb: 0.850 of expected (-£1,183.20), estimate.**
  - Carried: P20 8-16 Jan 0.854 (-£195.51).
  - All are unexplained by policy.

### 9. Other open cards (Airbnb)

**EW13 / EW19** (Airbnb 1830618525454456201 / 1831296715867275872; search guests 2; 07:00:55Z-07:01:13Z). Every card is 0.9 x Special offer 20% = 0.72, or 0.80 at lead 0.
- EW19 is pushed now (16:41:43Z). **EW19 18-20 Dec is offered** at £550 total (room £400, 0.80 of £500). Yesterday it was not offered.
- EW19 19-21 Dec: £488.40 (room £338.40 of £470).
- EW13 20-22 Dec: £435.12 (room £285.12 of £396). 20-23 Dec: room £426.96 of £593. 24-27 Dec: room £492.48 of £684.
- **EW19 30-31 Dec (1 n, Reyhan +15% then +25% min 1, 16:40:36Z / 16:41:22Z)**: £384.72 total. Room £234.72 against Smoobu £326 (0.72).
- **EW13 3-4 Jan (1 n, Reyhan +10% min 1, 16:39:53Z)**: £299.76 total. **Room £149.76, below the £150 floor.**

**P20** (1791529331262420081):
- **Capacity, day 30: not changed.** 26-27 Dec is offered at **6** search guests: £602.33 = £412.33 room + £150 cleaning + **£40 extra guest** (07:01:49Z). Policy max is 4. Setting: Airbnb 1791529331262420081 > Guests 4. Corentin: confirm or revert.
- 26-27 Dec (2 guests): £562.33 (room £412.33, 0.765 of £539).
- 3-6 Jan: room £548.50 (0.765 of £717). 3-7 Jan: room £725.98 (0.765 of £949).
- **18-19 Dec is not offered.** Reyhan set 18 Dec min 2 (16:37:40Z) and 19 Dec is booked, so tonight cannot sell (Smoobu £245).

**P13:**
- **Monthly 25% on 3064856 (t-p13-monthly25-0512): still live.** 3-31 Jan, search guests 4, narrow 07:02:58Z: Monthly **-£1,205.00 = 25.0% of £4,820**, which is **-£241.00 vs policy 20%** (plus Airbnb-funded savings -£116.72).
  - 3090701: -£936.80 = 20.0% of £4,684.
  - Setting: Airbnb 1571600691689064213 > Pricing > Discounts > Monthly 20%.
- **Twins still identical:** 3-6 Jan is **£529.43 on both** (07:03:00Z). Smoobu prices are equal on 19 open nights (3-15 Jan and some Feb nights).
  - `policy.listing_facts.P13.twin_listings`: restore a small gap. This is not a change to the price level.
- 3-10 Jan (7 n): room £884.32 (0.765 of £1,156; -10% vs Weekly policy).

**P05** (search guests 6):
- 21-22 Dec (1 n, min 1): Smoobu £2,056; room £1,569.01 (0.763). Airbnb is pricing from £2,051.
- 29-30 Dec (1 n): Smoobu £2,628; room £1,985.94 (0.756). Airbnb is pricing from about £2,596, about 1.2% behind Smoobu; the last P05 push was 17 Dec 07:16:57Z.
- 4-7 Jan: room £950.89 (0.765).
- 4-11 Jan (7 n): room £2,275.86 (0.765).

**P06** (policy block, numbers only): 24-27 Dec £1,052.35 total. Room £923.35 = 0.765 of £1,207.

### 10. Discount stacking seen (18 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead 1-26 | hidden 0.9 + Last-minute 15% (line sometimes not shown) | **0.765** (P04 1657, P05, P06, P12, P13, P20) |
| Airbnb, lead 0 | Last-minute 15% only | 0.850 (P12) |
| Airbnb, lead 29-57 | hidden 0.9 | 0.900 (P12) |
| Airbnb, lead 58+ | Early booking £32.40 (5.2%) | 0.948 (P12) |
| Airbnb, 7 n | hidden 0.9 + Weekly 15% | 0.765 (P05, P12, P13) |
| Airbnb P13 3064856 / 3090701, 28 n | Monthly 25% / 20% (no hidden 0.9) + Airbnb monthly savings | 0.750 / 0.800 host side |
| **Airbnb paid, EW13 / EW19 long stays (new)** | monthly 20% + a 15% layer (estimate: Smoobu last-minute rule) | **0.680** |
| Airbnb Scott Ellis, EW13, EW19 | hidden 0.9 + Special offer 20% (+£15 per stay on SEG) | **0.720** (0.800 at lead 0) |
| Airbnb paid, P20 8-16 Jan (carried) | hidden 0.9 + Weekly 15% + off-card ~5.2% (estimate) | 0.726 |
| Booking.com paid, Scott Ellis 3-24 Jan (carried) | Standard x Weekly x promotions of about 31% (estimate) | 0.674 |
| Booking.com displayed, all flats | Mobile / Genius / Last Minute / plans (policy) | NOT CHECKED live (WAF) |

### 11. Parity table

- Expected = Smoobu x policy (Airbnb 0%; weekly 15% at 7+ n; monthly 20% at 28+ n).
- Displayed = room after visible discounts, before taxes, excluding cleaning.
- Source = the matching row in `data/snapshots/2026-12-18/channel_checks.csv` (URL + timestamp).

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **Scott Ellis** | Airbnb | **18-20 Dec (0)** / 18-21 Dec (0) / 19-21 Dec (1) | 2, 4, 6 | £810 / £1,190 / £802 | same | £648.00 / £952.00 / £577.44 | -20.0% / -20.0% / -28.0% | FLAG | se2/se4/se6 07:00:14Z-07:00:36Z |
| **Scott Ellis** | Airbnb | **29 Dec-2 Jan / 29 Dec-3 Jan / 30 Dec-3 Jan / 31 Dec-3 Jan** / 1-3 Jan | 4 | £2,662 / £3,270 / £2,571 / £1,896 / £1,128 | same | **£1,916.64 / £2,354.40 / £1,851.12 / £1,365.12** / £812.16 | -28.0% x5 | FLAG | se4_12-29_01-02 07:00:42Z ... se4_01-01_01-03 07:00:53Z |
| **Scott Ellis** | **Booking.com** | 18-20 Dec | - | £810 | Standard £933 (+15%) | **NOT CHECKED: room dropped on the property page (Corentin); WAF 07:04:08Z** | - | - | Corentin report 17 Dec 22:03 London |
| **EW13 / EW19 paid** | Airbnb | **4 Jan-8 Feb (35 n) / 31 Dec-21 Feb (52 n)** | - | PriceLabs £6,252 / ~£9,860 | £5,001.60 / ~£7,888.00 | **£4,251.36 / £6,704.80** | **-15.0% / -15.0% (est.)** | **FLAG** | Smoobu reservations + price elements 06:57:54Z; prices_3593000/1.json |
| EW19 | Airbnb | 18-20 Dec (0) / 19-21 Dec / **30-31 Dec (1 n)** | 2 | £500 / £470 / £326 | same | £400.00 / £338.40 / £234.72 | -20.0% / -28.0% / -28.0% | FLAG | ew2_12-18_12-20 07:00:55Z, ew2_12-19_12-21 07:00:58Z, ew2_12-30_12-31 07:01:09Z |
| EW13 | Airbnb | 20-22 Dec / 20-23 Dec / 24-27 Dec / **3-4 Jan (1 n)** | 2 | £396 / £593 / £684 / £208 | same | £285.12 / £426.96 / £492.48 / **£149.76 (< £150 floor)** | -28.0% x4 | FLAG | ew2_12-20_12-22 07:01:01Z ... ew2_01-03_01-04 07:01:13Z |
| **P12** | Airbnb | **18-20 Dec (0)** / 20-23 Dec / **20-27 Dec (7 n)** / 24-27 Dec / 10-13 Jan | 2 | £511 / £722 / £1,812 / £852 / £619 | not for sale (post-handback) | **£434.35** / £552.33 / **£1,386.17** / £651.77 / £473.53 | -15.0% / -23.5% / -10.0% vs Weekly / -23.5% x2 | FLAG (+ post-handback) | p12_12-18_12-20 07:01:16Z ... p12_01-10_01-13 07:01:27Z |
| P12 | Airbnb | 12-15 / 13-16 / 14-17 Feb (56/57/58) | 2 | £666 / £640 / £625 | same | £599.40 / £576.00 / £592.60 | -10.0% / -10.0% / -5.2% (Early booking, visible) | FLAG / FLAG / OK (visible) | 07:01:30Z, 07:01:32Z, 07:01:35Z |
| P12 Vrbo copy | Vrbo | 18-27 Dec | - | £247-£320 | not for sale | NOT CHECKED: proxy 403 (PriceLabs shows open, 245-320) | - | - | get_listing_prices 18 Dec |
| **P20** | Airbnb | 26-27 Dec (1 n) / 3-6 Jan / 3-7 Jan | 2 | £539 / £717 / £949 | same | £412.33 / £548.50 / £725.98 | -23.5% x3 | FLAG | p20_12-26_12-27 07:01:41Z, p20_01-03_01-06 07:01:44Z, p20_01-03_01-07 07:01:46Z |
| P20 | Airbnb | 26-27 Dec | **6** | £539 | not for sale (max 4) | £412.33 + £40 extra guest | - | FLAG (guests) | p20g6_12-26_12-27 07:01:49Z |
| P20 | Airbnb | 18-19 Dec | 2 | £245, min 2, 19 Dec booked | unsellable | not offered | n/a | FLAG (min stay) | p20_12-18_12-19 07:01:38Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £4,820 | £3,856.00 | £3,615.00 host side (£3,648.28 guest) | **-6.25% (-£241.00)** | **FLAG** | p13n_01-03_01-31 07:02:58Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £4,684 | £3,747.20 | £3,747.20 host side | 0.0% | OK | p13n_01-03_01-31 07:02:58Z |
| P13 both twins | Airbnb | 3-6 Jan / 3-10 Jan (7 n) | 4 | £496 / £1,156 | £496 / £982.60 | £379.43 (identical on both) / £884.32 | -23.5% / -10.0% | FLAG (+ identical twins) | p13n_01-03_01-06 07:03:00Z, p13_01-03_01-10 07:01:57Z |
| P05 | Airbnb | **21-22 Dec (1 n)** / **29-30 Dec (1 n)** / 4-7 Jan | 6 | £2,056 / £2,628 / £1,244 | same | £1,569.01 / £1,985.94 / £950.89 | -23.7% / -24.4% / -23.6% | FLAG | p05_12-21_12-22 07:02:00Z, p05_12-29_12-30 07:02:03Z, p05_01-04_01-07 07:02:06Z |
| P05 | Airbnb | 4-11 Jan, 7 n | 6 | £2,976 | £2,529.60 | £2,275.86 | -10.0% | FLAG | p05_01-04_01-11 07:02:09Z |
| P04 1657 | Airbnb | **20-22 Dec (2 n, min 2)** / 20-23 Dec / 4-7 Jan | 2 | £320 / £480 / £374 | 20-22: not for sale under the min-3 policy; others same | **£244.80** / £367.20 / £286.10 | -23.5% x3 | FLAG (min 2) | p04b_12-20_12-22 07:02:44Z, p04b_12-20_12-23 07:02:46Z, p04b_01-04_01-07 07:02:49Z |
| **P04 unsynced 1455** | Airbnb | **18-20 Dec; 2-5 Jan** | 2 | **booked** | not for sale | **£487.05 / £599.41 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_12-18_12-20 07:02:11Z, p04w_12-18_12-20 07:02:52Z, p04_01-02_01-05 07:02:23Z |
| P04 1455 | Airbnb | 4-7 Jan | 2 | open £374 | n/a (unsynced) | £561.16 incl. cleaning | n/a | FLAG (unsynced) | p04b_01-04_01-07 07:02:49Z |
| P06 | Airbnb | 24-27 Dec | 2 | £1,207 | (policy block) | £923.35 | -23.5% | numbers only | p06w_12-24_12-27 07:02:55Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:04:08Z | - | - | - |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 07:04:08Z / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not add them up. Largest vs Smoobu (open cards):

| Item | Gap |
|---|---|
| Scott Ellis 29 Dec-3 Jan | **£915.60** |
| Scott Ellis 29 Dec-2 Jan | **£745.36** |
| Scott Ellis 30 Dec-3 Jan | £719.88 |
| P05 29-30 Dec (1 n) | £642.06 |
| Scott Ellis 31 Dec-3 Jan | £530.88 |
| P05 21-22 Dec (1 n) | £486.99 |
| P12 20-27 Dec (post-handback) | £425.83 |
| Scott Ellis 1-3 Jan | £315.84 |
| P05 4-7 Jan | £293.11 |
| P13 3064856 monthly excess (vs policy) | £241.00 |

Realised (booked) leaks today: **EW19 -£1,183.20 (estimate) and EW13 -£750.24 vs policy.**

### 12. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.850 / 0.800 / 0.765 / 0.720 | £90.00 / £85.00 / £80.00 / £76.50 / £72.00 | £76.05 / £71.83 / £67.60 / £64.64 / £60.84 |
| **Airbnb EW long stays (paid, 0.680 of PriceLabs)** | £68.00 | **£57.46** |
| Airbnb P20 8-16 Jan (paid, 0.726, carried) | £72.56 | £61.31 |
| Booking.com Scott Ellis 3-24 Jan (paid, carried) | £67.42 | £57.31 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- `channel_economics.warnings` is empty (unchanged).
- The model ordering holds: Vrbo > Booking.com > Direct > Airbnb on net.
- On realised examples, Booking.com (£57.31, one booking) is roughly level with the new EW Airbnb long stays (£57.46) and below P20 (£61.31). Single bookings only, so this is an estimate-level comparison.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo blocked; no direct URL).

**`rate_leak_next_30`:**
- Top-level `rate_leak_next_30` is `null` in today's pack. The figures below are the per-property values.
- Expected = today's PriceLabs `booked_price`, which rolls forward on booked nights. Read these as "paid vs a moving reference".
- VAT-corrected = Booking.com nights x 1.2 (only for the all-Booking.com lines).

| Flat | Pack 17 Dec | Pack 18 Dec | After 15/20% stay discounts | VAT-corrected | Notes |
|---|---|---|---|---|---|
| P04 | -27.7% (11 n) | -27.9% (10 n) | -19.3% | -27.9% | all Airbnb |
| P05 | -10.0% (16 n) | **-12.0%** (16 n) | -3.3% | -12.0% | all Airbnb |
| P06 | -47.4% (13 n) | -47.9% (12 n) | -38.7% | n/a (mixed) | policy block |
| P11 | -20.3% (10 n) | **-23.8%** (10 n) | -13.8% | **-8.5%** (after stay discounts +3.5%) | all Booking.com; reference rose |
| P12 | null | null | null | - | handback-aware |
| P13 | -46.6% (4 n) | -46.8% (4 n) | -46.8% | -36.1% | 3064856 Booking.com only; **the pack still omits 3090701** |
| P20 | -32.9% (19 n) | **-34.4%** (19 n) | -22.9% | -34.4% | all Airbnb; reference rose |

### 13. Fees and min stay

**Fees:**
- Cards reconcile with these cleaning fees: P04 1657 £142 (3 n) / £129 (2 n), P05 £195, P06 £129, P12 £150 (3+ n) / £125 (2 n), EW13 / EW19 / P13 / P20 £150.
- **Scott Ellis £165 per stay (+£15, day 6; which fee it is: NOT CHECKED).** Its Booking.com cleaning is £150 (3-24 Jan price elements).
- P20 adds £40 at 6 search guests.
- 1455 cleaning and all Booking.com fees: NOT CHECKED.

**Min stay (Smoobu vs cards):**
- Scott Ellis 18-20 Dec min 2: Airbnb is consistent (2- and 3-night stays offered; 20-21 not offered). **Booking.com drops the room (§3).**
- **P04 20-23 Dec min 2** (Reyhan, third save, 17 Dec 16:38:16Z, -7%): 20-22 Dec is offered. Policy is min 3: confirm or revert.
- **EW19 17-21 Dec min 2** (Reyhan 16:40:26Z, -5%): live; 18-20 Dec is offered now.
- **EW19 30 Dec min 1** (+25%) and **EW13 3 Jan min 1** (+10%): orphan nights offered. The EW13 room is £149.76, below the floor.
- **P20 18 Dec min 2** (Reyhan 16:37:40Z) next to a booked 19 Dec: unsellable tonight.
- **P11 17-18 Dec -7% min 2** (Reyhan 16:37:10Z, plus the Vrbo copy). 19 Dec is booked, so 18 Dec is a min-2 orphan and cannot sell (Booking.com only; NOT CHECKED live).
- P12 17-23 Dec min 2 (post-handback): offered.
- P05 21 and 29 Dec min 1: offered. P20 26 Dec min 1: offered.
- Booking.com rate-plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **High: Scott Ellis Special offer 20% (day 27) on NYE.**
   - Cards: 29 Dec-3 Jan £2,354.40 (-£915.60); 29 Dec-2 Jan £1,916.64 (-£745.36); 30 Dec-3 Jan £1,851.12 (-£719.88); 31 Dec-3 Jan £1,365.12 (-£530.88).
   - Reyhan's 31 Dec +20% (16:39:10Z) is partly undone by the 0.72.
   - Setting: Airbnb 1823298025501355473 (and EW 1830618525454456201 / 1831296715867275872) > Pricing > Discounts > Special offer. Corentin: confirm or revert.
2. **Critical: hidden Airbnb layers, day 50. New realised leak on the two EW long stays made 17 Dec: EW13 -£750.24 (exact, 0.680 of PriceLabs), EW19 -£1,183.20 (estimate).**
   - Ledger: **£5,887.34 confirmed / £8,486.20 including estimates** (strict £5,753.80 / £8,486.20).
   - Both stays are below the £150 floor per night (£121.47 / £128.94).
   - Setting: Smoobu > Channel Manager > Airbnb > EW13 / EW19 > Default pricing rules (last-minute / LOS rules). Airbnb > each listing > Pricing > Discounts.
3. **Critical (Corentin): P12 fully on sale after the handback (day 15).**
   - 56 open nights / £12,286 at Smoobu rates. Airbnb sells 18-20 Dec (tonight) at £434.35 room, 20-27 Dec at £1,386.17.
   - The Vrbo copy is now open on 18-27 Dec as well.
   - Reyhan added 17-23 Dec -5% min 2 (17 Dec 16:36:48Z): confirm or revert.
   - Fix: block from 18 Dec on Smoobu 2699998, Airbnb 1414703602412646285, the Booking.com calendar and the Vrbo copy (except 28 Dec-5 Jan). Or update `policy.handbacks.P12`.
4. **High: Scott Ellis 18-20 Dec not bookable on Booking.com (Corentin).**
   - Airbnb sells it (£813 / £1,117 / £742.44 totals; room £648 = 0.80).
   - Booking.com Standard would be £933 before promotions. Cause NOT CHECKED (WAF).
   - Check, in order:
     - Rates & Availability > Calendar > Room 1770470801 > each rate plan's restrictions on 18-20 Dec;
     - lead time on request to book (test 19-21 Dec vs 29 Dec-2 Jan);
     - Property > Policies booking cut-off;
     - 2 adults.
5. **Critical: unsynced 1455 still sells booked P04 nights, including tonight (stay 16-20 Dec in progress), day 49.**
   - 18-20 Dec £487.05; 2-5 Jan £599.41.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block now.
6. **High: P13 3064856 Monthly 25% vs policy 20%: -£241.00 on 3-31 Jan.** Setting: Airbnb 1571600691689064213 > Pricing > Discounts > Monthly 20%. Twins still identical on 3-15 Jan.
7. **High: Reyhan's 17 Dec 16:36-16:41Z batch (13 log entries, 2 different IP addresses). Confirm or revert:**
   - P04 20-23 Dec -7% min 2 (third save; against the min-3 rule);
   - P12 17-23 Dec (post-handback);
   - EW19 30 Dec +25% min 1 and EW13 3 Jan +10% min 1 (orphans sold at 0.72; EW13 room £149.76);
   - P20 18 Dec and P11 18 Dec min 2 next to booked nights (unsellable tonight);
   - Scott Ellis 18-20 Dec -2% min 2 and 31 Dec +20% min 3.
8. **High: t-bcom-markup-2511 still 0 of 5** (WAF).
   - Booking.com since 24 Oct: 35 / 18 / 17 continuing; 33 / 17 / 16 handback-aware.
   - There has been no Booking.com booking since 15 Dec (cancelled) and none on an in-management flat since 8 Dec.
9. **Medium: Airbnb monitoring.**
   - Mapped: 6 vs 7 bookings (£190.41 vs £181.80 per night).
   - SEG: 0 vs 2 (19 days without a booking).
   - EW: 5 vs 2, but £131.07 vs £161.28 per night.
10. **Medium: P20 capacity 6, day 30** (+£40 at 6 search guests). Setting: Airbnb 1791529331262420081 > Guests 4.
11. **Medium: Scott Ellis +£15 per stay (t-seg-fee-1312), day 6.** Check Airbnb 1823298025501355473 > Pricing > Fees.

Data gaps:
1. Booking.com live NOT CHECKED (AWS WAF 07:04:08Z, not circumvented). This covers:
   - why Scott Ellis 18-20 Dec drops on the property page (rate-plan restrictions, request-to-book lead time, cut-off and guest count are all unverified);
   - Standard vs Smoobu, derived plans and the +15% check;
   - promotions, plan minimums and same-date ordering;
   - whether P12 18-27 Dec is open on Booking.com;
   - whether P11 18 Dec is unsellable.
2. Which "other open dates" worked for Corentin on the Scott Ellis Booking.com page is not recorded.
3. EW19 long stay: 4 of 52 nights (17-20 Feb) fall outside the PriceLabs file, so the 0.68 fit and the -£1,183.20 are estimates. For both EW long stays, Airbnb's own breakdown of the 0.68 (which layer gives the extra 15%) was not seen.
4. P12 Booking.com cancellation: whether a fee was kept is NOT CHECKED. Smoobu keeps the original price elements and has no fee or payout line.
5. Vrbo (proxy 403), Agoda (not tried) and Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are defaults that Corentin has not confirmed. The P12 Vrbo copy's availability comes from PriceLabs, not the public page.
6. The 17 Dec `channel_checks.csv` and scratch files are not on this container. Today's file was created fresh (47 rows); there is no stored check history before today.
7. Smoobu channel pricing rules cannot be read through the API.
8. PriceLabs `booked_price` rolls forward on booked nights, so `rate_leak_next_30` is "paid vs a moving reference". The top-level pack field is null, and the P13 line omits 3090701.
9. Airbnb monitoring leaves out the unsynced 1455. Scott Ellis / EW are not in `reservations.csv` (they were read from Smoobu directly).
10. P20 8-16 Jan off-card 0.948: not identified (no Airbnb reservation breakdown).
