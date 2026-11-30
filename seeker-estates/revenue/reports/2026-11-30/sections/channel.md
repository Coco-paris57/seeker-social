## Channel parity

Run date D = 2026-11-30 (Monday, GMT). I read `data/policy.json` first and do not re-raise what it settles:
- the 15%/20% stay discounts;
- Booking.com promotion stacking (I report its size only);
- the Visibility Booster;
- the +15% Booking.com markup (since 18 Nov) and the derived rate plans;
- P13 = one flat;
- the P02/P03/P06/P07 blocks, the P14 setup and the handbacks.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 16 apartments, 30 Nov-28 Feb, fetched **2026-11-30T07:22:19Z** (`ch30/smoobu_rates30.json`). The baseline is 29 Nov 07:19:42Z (`ch29/smoobu_rates29.json`).
- **Smoobu GET `/api/reservations`** (modifiedFrom 29 Nov, with cancellations) returned 4 records, with price elements. I kept amounts only, without guest fields or references (`ch30/smoobu_mod30.json`, `ch30/pe30.json`).
  - The new records are P04 16-20 Dec, P04 24-27 Dec and Scott Ellis 26-29 Dec (all Airbnb). The fourth is yesterday's P11 Booking.com 4-8 Dec, re-modified 29 Nov 09:07Z with no change to its amounts.
  - **No cancellation.**
- **PriceLabs `get_pms_reservations`** (booked 29-30 Nov), one call: the same 3 Airbnb records are registered on 3562176 and 3588993, and their amounts match Smoobu.
- **Live Airbnb:** 31 plain public airbnb.co.uk map searches (curl), every page read, 07:23:38Z-07:31:54Z (`ch30/air/*.json`: URL, dates, search guests, timestamp). I also read four room pages at 07:30:29Z-07:30:34Z (`ch30/pg/`).
  - `data/snapshots/2026-11-30/channel_checks.csv` was absent. I copied it forward from 29 Nov (647 lines) and **appended 34 rows** under `.channel_checks.csv.lock` (681 lines).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P06 £129, P13/P20/Scott Ellis/P12 £150, P05 £195.
- **Booking.com live: NOT CHECKED.** I made one plain search (Camden Town, 8-9 Dec, 2 adults) at 07:30:42Z. It returned HTTP 202 with an AWS WAF challenge (`ch30/bk/search.html`), and I did not try to get past it.
- **Vrbo / Direct: NOT CHECKED** (no URL, no checks row).
  - Booking.com +15% and Airbnb 0% are in policy.
  - **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**
- **Clock:** Smoobu's created times are UTC+1, and PriceLabs repeats them with a "Z" suffix. Below I give UTC. On that basis **both P04 bookings were made on 29 Nov**: 24-27 Dec at 22:34Z and 16-20 Dec at 23:12Z. Smoobu and PriceLabs show 16-20 Dec as made "30 Nov 00:12".

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts are in `ch30s/`.)

### 1. The two new P04 Barking Airbnb bookings: exactly 0.765 x Smoobu

| | 16-20 Dec (4 n) | 24-27 Dec (3 n, Christmas Eve-Boxing Day) |
|---|---|---|
| Made (UTC) | 29 Nov 23:12Z, 16 days before arrival | 29 Nov 22:34Z, 24 days before arrival |
| Smoobu base at booking (29 Nov 07:19Z read; P04 was not pushed again until 06:42Z on 30 Nov) | 138 / 140 / 144 / 150 = **£572** | 151 / 150 / 150 = **£451** |
| Room paid | **£437.58** (£109.40/n) | **£345.01** (£115.00/n) |
| Fees | cleaning £142 | cleaning £142 + **Additional Guest Fee £120** |
| Commission | £89.83 = **15.50%** of £579.58 | £94.09 = **15.50%** of £607.01 |
| **Paid per £100 Smoobu** | **£76.50** (0.765 exact, to the penny) | **£76.50** (0.765 exact, to the penny) |
| Net room per £100 (after 15.5%) | **£64.64** | **£64.64** |
| Layers: hidden 0.9 (Smoobu Airbnb default pricing rule, not shown) | -£57.20 | -£45.10 |
| Layers: Airbnb Last-minute 15% (inside 28 days) | -£77.22 | -£60.89 |

**Which layers make 0.765: hidden 0.9 x Last-minute 15%, nothing else.**
- 0.9 x 0.85 = 0.765 exactly.
- **Weekly 18% cannot apply** (4 and 3 nights; it needs 7+). The fit with it would be 0.9 x 0.82 = 0.738.
- **Long stay 10% cannot apply** (it shows on 5-6 nights only). The fit with it would be 0.810.
- The same tier shows on today's open P04 cards inside 28 days: 6-9, 13-16 and 20-23 Dec carry a visible "Last-minute discount" 15% line, and 20-24 Dec has it folded in.
- At 46 days (14-17 Jan) the card is 0.9 with no line.

**Which Airbnb listing took them: the synced 1657859794156786222 (Smoobu 3562176).**
- Smoobu holds both as Airbnb records on 3562176 with full price elements. Only 1657 is connected to Smoobu, so a booking on the unsynced 1455 would not reach Smoobu.
- At 07:24Z today **1657 no longer offers** 16-19, 16-20, 17-20, 23-26 or 24-27 Dec, while **1455 still offers 16-19 / 16-20 / 17-20 Dec**. So 16-20 Dec was not booked on 1455.
- 1455 has been closed from 20 Dec since 22 Nov, so the map search cannot separate the two listings for 24-27 Dec. Smoobu's record puts that booking on 1657 as well.

**What was left on the table (amounts are room only; net to owner = x 0.845).** Rows (c) to (e) are estimates.

| Basis | 16-20 Dec | 24-27 Dec | Total |
|---|---|---|---|
| (a) Hidden 0.9 only (a-airbnb-rules, exact) | £57.20 | £45.10 | **£102.30** |
| (b) All layers below Smoobu (0.9 + LM 15%), exact | £134.42 | £105.99 | **£240.41** |
| (c) plus Reyhan's -5% on 6-26 Dec (estimate: base / 0.95) | +£30.11 list (+£23.03 at 0.765) | +£23.74 list (+£18.16 at 0.765) | **about £281.60** |
| (d) At today's post-sale Smoobu without layers (estimate, upper) | 756 - 437.58 = £318.42 | 597 - 345.01 = £251.99 | **about £570.41** |
| (e) Against the comp band (estimate, thin; comp-east 29 Nov band op, card incl. cleaning) | ours £144.90/n vs £240 (17-20 Dec, n 3) = -39.6%: about £380 | ours £162.34/n (excl. guest fee) vs £195.33 (20-26 Dec, n 2) = -16.9%: about £99 | **about £479** |

- **Christmas Eve to Boxing Day sold at £115.00/n room**, only 5% above today's 6-9 Dec card (£109.14/n). Smoobu held Christmas at £150-£151, the same as mid-December weeknights.
- After the sale the engine lifted P04 late December: 20-23 Dec went from 146 / 145 / 145 / 150 to **194 / 192 / 191 / 199 (+32.3%)**, and the booked 24-26 Dec now read 199. **The Dispatcher listed 20-23 Dec among the overnight cuts; on my two Smoobu reads those nights rose.** The cut of about 6-7% is on 1-15 Dec (for example 13-15 Dec 158 / 152 / 136 to 149 / 145 / 146).
- Add to **a-airbnb-rules** (row a), **t-p04-xmas-1711** (24-27 Dec, rows b-e) and **a-reyhan-2011** (row c: the -5% was live on all 7 nights).

**a-airbnb-rules (day 32): +£102.30 for P04 and +£164.00 for Scott Ellis (§5).**
- P04 only: **£4,399.89 confirmed / £5,016.32 including estimates**.
- **With Scott Ellis 26-29 Dec: £4,563.89 confirmed / £5,180.32 including estimates.** It is the same exact-fit method used for Scott Ellis 21-26 Dec on 23 Nov.
- Setting: Smoobu > Channel Manager > Airbnb > each apartment (3562176, 3588993, …) > Default pricing rules. Remove the lead-time rule behind the hidden 0.9 and keep the visible discounts.

### 2. t-p04-doublebook, day 31: 1455 still sells booked nights, now 7 of them

| Stay (2 adults searched) | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 room after visible discounts | Source (`ch30/air/`) |
|---|---|---|---|---|
| 6-9 Dec | open £428 | bookable £589.47 | £327.41 (LM 15%) | p04_0609dec 07:23:38Z |
| **10-13 Dec** | **booked (Airbnb 1657, 27 Nov)** | **bookable £600.94** | not offered | p04_1013dec 07:23:45Z |
| **11-14 Dec** | **11-12 Dec booked** | **bookable £596.35** | not offered | p04_1114dec 07:23:52Z |
| 13-16 Dec | open £440 (exact 3-n gap, min 3) | bookable £574.17 | £336.59 (LM 15%) | p04_1316dec 07:23:59Z |
| **16-19 Dec** | **booked (Airbnb 1657, 29 Nov)** | **bookable £594.06** | not offered | p04_1619dec 07:24:07Z |
| **16-20 Dec** | **booked (Airbnb 1657, 29 Nov)** | **bookable £763.12** | not offered | p04_1620dec 07:24:14Z |
| **17-20 Dec** | **booked** | **bookable £607.83** | not offered | p04_1720dec 07:24:22Z |
| 20-23 Dec | open £577 | **not offered** | £441.40 (LM 15%) | p04_2023dec 07:24:29Z |
| 20-24 Dec | open £776 (4-n gap) | **not offered** | £593.63 (0.765, LM folded in) | p04_2024dec 07:24:36Z |
| 23-26 / 24-27 Dec | booked from 24 Dec | **not offered** | not offered | p04_2326dec, p04_2427dec 07:24:44-49Z |
| 14-17 Jan | open £434 | bookable £617.60 | £390.60 (0.9) | p04_1417jan 07:24:55Z |
| 11-16 Jan (5 n) | open £705 | bookable £950.60 | £571.05 (Long stay 10%) | p04_1116jan 07:31:54Z |
| 11-18 Jan (7 n) | open £995 | bookable £1,169.57 | £734.31 (Weekly 18%) | p04_1118jan 07:31:43Z |

- **10-13 / 11-14 Dec: still bookable on 1455 at unchanged prices** (day 4 of a true double-booking exposure).
- **New: 16-19 / 16-20 / 17-20 Dec are bookable on 1455** although they were sold on 1657 last night. **So 1455 now needs 10-12 Dec and 16-19 Dec blocked.** 24-26 Dec is already closed on 1455.
- **Still closed from 20 Dec? Yes.** 20-23 and 20-24 Dec are not offered on 1455 while 1657 sells them. Whether 1455 holds its own booking: **NOT VERIFIED** (a map search cannot tell a booking from a block).
- The 1455 room page is live (07:30:32Z, capacity 6). Its card prices have not moved since 22 Nov.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar.
  - Block 10-12 Dec and 16-19 Dec now.
  - Check 20-26 Dec for a reservation.
  - Then block or unlist the listing and map it to 3562176.

### 3. Booking.com: totals unchanged, t-bcom-markup-2511 still 0 of 5

- **No Booking.com booking or cancellation since yesterday.** `reservations.csv` 30 Nov differs from 29 Nov only by the two P04 Airbnb rows. PriceLabs shows no Booking.com record booked 29-30 Nov.

| Measure since 24 Oct (P04 20-23 Nov triplicate counted once; room VAT incl.) | Bookings | Room £ |
|---|---|---|
| Gross | **30** (unchanged) | £21,277.81 |
| Still confirmed | **15** | £10,135.82 |
| Cancelled | **15** | £11,141.99 (52.4% of gross room) |
| Booked since +15% (18 Nov) | 5 gross / 4 confirmed | unchanged |

- **Cancellation rate: 50.0% by count, unchanged.** It is 48.3% if the P11 change is counted as one amended stay, and 48.4% with Scott Ellis.
- Pace over 36.74 days (24 Oct 13:38Z to 30 Nov 07:22Z): 0.82 a day gross, **0.41 confirmed**. The last new Booking.com booking was P11 4-8 Dec (28 Nov 22:28Z).
- **t-bcom-markup-2511: 0 of 5** (no new evidence).
  - Display is NOT CHECKED (WAF, 07:30:42Z).
  - Screenshot target for Corentin: P11 8 Dec (still a 1-night gap, min 1). Smoobu £292 today, so Standard should read **£336** at x1.15 (£322 at x1.10).

### 4. t-airbnb-notoffered-2911: 2 of 3 cleared

| Stay | Smoobu (open, min met) | 29 Nov | 30 Nov | Source |
|---|---|---|---|---|
| **P20 14-18 Dec** (4 n) | 284 / 299 / 295 / 312 = £1,190, min 3 | not offered | **still not offered (day 2)** | p20_1418dec 07:25:05Z (15 pages, 206 cards) |
| P13 3064856 14-19 Dec (5 n) | £1,154, min 3 | not offered | **offered £934.74** (0.9 + Long stay 10%) | p13_1419dec 07:25:48Z |
| P13 3090701 3-8 Jan (5 n) | £843, min 3 | not offered | **offered £682.83** (0.9 + Long stay 10%) | p13_0308jan 07:26:05Z |

- P20: Smoobu, rates and min stay are unchanged since 29 Nov. The cause is NOT CHECKED; Corentin to look at Airbnb listing 1791529331262420081 > Calendar for 14-17 Dec.
- New today:
  - **P06 2-3 Dec is not offered** (Smoobu £328, min 1; offered yesterday at £250.15).
  - **Scott Ellis 5-10 Jan is not offered** in the P05 box (6 adults searched; Smoobu open, min 3; offered yesterday at £1,159.92).
  - The cause of both is NOT CHECKED.

### 5. Scott Ellis, P20 guests, P04 discounts, long stay, twins

**Scott Ellis new reservation: Airbnb 26-29 Dec (3 n), made 29 Nov 09:23Z, 27 days before arrival.** I give apartment-level data only, with no guest data.
- Room **£1,180.80**, cleaning £150, commission £206.27 = 15.50% of £1,330.80.
- Smoobu 29 Nov 07:19Z read 513 / 503 / 624 = **£1,640**. That read includes Reyhan's 28 Dec +5% DSO; Scott Ellis was not pushed again until 21:29Z.
- **Paid = 0.720 x £1,640 exactly** (hidden 0.9 x Special offer 20%). Last-minute does not stack, the same as on every Scott Ellis card.
  - Hidden 0.9: £164.00 (added to a-airbnb-rules).
  - Special offer: £295.20.
  - Net room: £60.84 per £100.
- **The 3 Scott Ellis reservations are:** Airbnb 21-26 Dec (made 22 Nov), **Airbnb 26-29 Dec (new)** and Booking.com 30 Dec-4 Jan (made 24 Nov).
- **29 Dec is now a 1-night orphan** at Smoobu **£1,374, min 1** (was £630, min 4).
  - PriceLabs `price` 1,374 = **2.0x `uncustomized_price` 687**.
  - On Airbnb that would be about £989 room (0.72x, expected; not live-checked).
  - The cause (orphan or other customization) is for the PriceLabs agent.

**The Scott Ellis 20% Special offer is still on (day 9).** Every card is now exactly 0.720 of today's Smoobu (Airbnb has taken the 21:29Z refresh):
- 10-13 Dec: -£192.78;
- 16-19 Dec: -£252.18;
- 7-10 Jan: -£175.68.

The room page still shows `isNewListing` true and capacity 6 (07:30:31Z). Corentin to keep or end the offer: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.

**P20 capacity: day 12, not changed.**
- The room page shows **capacity 6** (07:30:29Z). Policy max is 4.
- 26-27 Dec with **6 adults searched**: room £464.57 (0.765 x £555 + **£40 extra guests**). With 2 adults searched: £424.57.
- 26 Dec is still £555 against £355 on 27 Dec.
- Setting: Airbnb listing 1791529331262420081 > Listing details > Guests: 4 (Corentin to confirm or revert).

**P04 Barking (1657): Weekly 18% / Last-minute 15% / Long stay 10% are all still on.**
- **Weekly 18%** on 11-18 Jan: -£161.19. That is **£26.86 more than at 15%**.
- **Last-minute 15%:**
  - 6-9 Dec -£57.79; 13-16 Dec -£59.41; 20-23 Dec -£77.90.
  - **It is one of the two layers that priced both new bookings: -£77.22 and -£60.89.**
- **Long stay 10%** on 11-16 Jan: -£63.45.
- Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts. Weekly 15%; Last-minute 0% (not in policy for P04); long stay 0% (Corentin to decide).

**P05 / P13 Long stay 10% on 5 nights: still on** (not in policy; Corentin to keep or zero it):
- P05 5-10 Jan: -£159.21;
- P13 3064856 14-19 Dec -£103.86 and 3-8 Jan -£72.81;
- P13 3090701 14-19 Dec -£90.54 and 3-8 Jan -£75.87.

Setting: each Airbnb listing > Pricing > Discounts > Long stay.

**P13 twins.** 3090701 is below 3064856 by:
- **8.9% on 7-10 Dec** (£550 vs £604; cards £420.74 / £462.05);
- **12.8% on 14-19 Dec** (£1,006 vs £1,154; cards £814.86 / £934.74).

It is 4.2% above on 3-8 Jan (£843 vs £809). 8-9 Dec rose to 203 / 203 and 185 / 185. 1 Dec is still open on both twins (£206 / £187, min 1).

### 6. Discount stacking seen

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, all synced flats inside 28 days | hidden 0.9 (not shown) + Last-minute 15% (visible line, or folded in with no line) | **0.765** (both new P04 bookings, exact) |
| Airbnb, beyond 28 days | hidden 0.9 | 0.900 (P04 14-17 Jan) |
| Airbnb P04 1657, 7 n | hidden 0.9 + Weekly **18%** | **0.738** (11-18 Jan) |
| Airbnb P04 / P05 / P13, 5 n | hidden 0.9 + Long stay 10% | 0.810 |
| Airbnb Scott Ellis | hidden 0.9 + Special offer 20% | **0.720** (cards and the new 26-29 Dec booking, exact) |
| Airbnb P20, 6 adults searched | 0.765 + £40 extra-guest charge | 0.837 of Smoobu on 26 Dec |
| Booking.com, all flats | Booster commission + guest-side promotions | NOT CHECKED today (WAF). Last observed: P11 4-8 Dec paid 0.863 / 0.772 of Smoobu (29 Nov section) |

### 7. Parity table

How to read it:
- Expected = Smoobu x policy discounts (Airbnb 0% markup; weekly 15% at 7+ nights). Booking.com expected = Standard = Σceil(Smoobu x1.15), before promotions.
- "Search guests" is the search parameter, not a reservation party.
- Every live Airbnb row's source is `ch30/air/<tag>.json` and the matching `channel_checks.csv` row (30 Nov).
- Displayed room = after visible discounts, before taxes, cleaning excluded.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| P04 | Airbnb 1657 (booked 29 Nov) | 16-20 Dec (16) | - | £572 at booking | £572.00 | **£437.58 paid** | -23.5% | FLAG (0.9 x LM 15%) | Smoobu price elements; PriceLabs reservations |
| P04 | Airbnb 1657 (booked 29 Nov) | 24-27 Dec (24) | - | £451 at booking | £451.00 | **£345.01 paid** (+£120 guest fee) | -23.5% | FLAG (0.9 x LM 15%) | Smoobu price elements; PriceLabs reservations |
| Scott Ellis 3588993 | Airbnb (booked 29 Nov) | 26-29 Dec (27) | - | £1,640 at booking | £1,640.00 | **£1,180.80 paid** | -28.0% | FLAG (0.9 x Special offer 20%) | Smoobu price elements; PriceLabs reservations |
| P04 1657 | Airbnb | 6-9 Dec (6) | 2 | £428 | £428.00 | £327.41 | -23.5% | FLAG | p04_0609dec 07:23:38Z |
| P04 1657 | Airbnb | 13-16 Dec (13) | 2 | £440 | £440.00 | £336.59 | -23.5% | FLAG | p04_1316dec 07:23:59Z |
| P04 1657 | Airbnb | 20-23 Dec (20) | 2 | £577 | £577.00 | £441.40 | -23.5% | FLAG | p04_2023dec 07:24:29Z |
| P04 1657 | Airbnb | 20-24 Dec (20) | 2 | £776 | £776.00 | £593.63 | -23.5% | FLAG | p04_2024dec 07:24:36Z |
| P04 1657 | Airbnb | 14-17 Jan (45) | 2 | £434 | £434.00 | £390.60 | -10.0% | FLAG | p04_1417jan 07:24:55Z |
| P04 1657 | Airbnb | 11-16 Jan, 5 n (42) | 2 | £705 | £705.00 | £571.05 (Long stay 10%) | -19.0% | FLAG | p04_1116jan 07:31:54Z |
| P04 1657 | Airbnb | 11-18 Jan, 7 n (42) | 2 | £995 | £845.75 | £734.31 (Weekly 18%) | -13.2% | FLAG | p04_1118jan 07:31:43Z |
| **P04 unsynced 1455** | Airbnb | **10-13 / 11-14 / 16-19 / 16-20 / 17-20 Dec** | 2 | **booked** | not for sale | **£600.94 / £596.35 / £594.06 / £763.12 / £607.83 card incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec … p04_1720dec |
| P04 unsynced 1455 | Airbnb | 6-9 / 13-16 Dec; 14-17, 11-16, 11-18 Jan | 2 | open | n/a (unsynced copy) | £589.47 / £574.17 / £617.60 / £950.60 / £1,169.57 card incl. cleaning | n/a | FLAG (double-sell risk) | as above |
| P04 unsynced 1455 | Airbnb | 20-23 / 20-24 Dec | 2 | open | - | not offered | - | FLAG (possible off-Smoobu booking) | p04_2023dec, p04_2024dec |
| P05 | Airbnb | 7-9 Dec, 2 n (7) | 6 | £756 | £756.00 | £578.34 | -23.5% | FLAG | p05_0709dec 07:27:13Z |
| P05 | Airbnb | 5-10 Jan, 5 n (36) | 6 | £1,769 | £1,769.00 | £1,432.89 | -19.0% | FLAG | p05_0510jan 07:27:23Z |
| P06 | Airbnb | 2-3 Dec, 1 n (2) | 2 | £328 (min 1) | £328.00 | **not offered** | - | FLAG (NOT CHECKED why) | p06_0203dec 07:28:27Z |
| P06 | Airbnb | 6-8 Dec, 2 n (6) | 2 | £539 (**min now 2**) | £539.00 | £412.33 | -23.5% | FLAG (orphan now sellable) | p06_0608dec 07:28:55Z |
| P06 | Airbnb | 12-13 Dec, 1 n (12) | 2 | **£500** (was £280; min 1) | £500.00 | £382.50 | -23.5% | FLAG | p06_1213dec 07:29:23Z |
| P12 | Airbnb | 7-10 Dec (7) | 2 | £710 | £710.00 | £543.15 | -23.5% | FLAG | p12_0710dec 07:27:45Z |
| P12 | Airbnb | 10-13 Dec (10) | 2 | £770 | £770.00 | £589.05 | -23.5% | FLAG | p12_1013dec 07:28:02Z |
| P12 | Airbnb | 1-3 Dec (1) | 2 | £474 (1 Dec min 3) | not sellable | not offered | - | consistent | p12_0103dec 07:28:14Z |
| P13 3064856 / 3090701 | Airbnb | 7-10 Dec (7) | 4 | £604 / £550 | same | £462.05 / £420.74 | -23.5% / -23.5% | FLAG | p13_0710dec 07:26:28Z |
| P13 3064856 / 3090701 | Airbnb | 14-19 Dec, 5 n (14) | 4 | £1,154 / £1,006 | same | £934.74 / £814.86 | -19.0% / -19.0% | FLAG | p13_1419dec 07:25:48Z |
| P13 3064856 / 3090701 | Airbnb | 3-8 Jan, 5 n (34) | 4 | £809 / £843 | same | £655.29 / £682.83 | -19.0% / -19.0% | FLAG | p13_0308jan 07:26:05Z |
| P20 | Airbnb | 14-18 Dec, 4 n (14) | 2 | £1,190 (open, min 3) | £1,190.00 | **not offered** (day 2) | - | FLAG (NOT CHECKED why) | p20_1418dec 07:25:05Z |
| P20 | Airbnb | 26-27 Dec (26) | 2 | £555 | £555.00 | £424.57 | -23.5% | FLAG | p20_2627dec 07:25:33Z |
| P20 | Airbnb | 26-27 Dec (26) | **6** | £555 | not for sale (max 4) | £464.57 (+£40) | - | FLAG (guests) | p20_2627dec6 07:25:46Z |
| Scott Ellis 3588993 | Airbnb | 10-13 Dec (10) | 4 | £1,071 | £1,071.00 | £771.12 | -28.0% | FLAG | se_1013dec 07:26:41Z |
| Scott Ellis 3588993 | Airbnb | 16-19 Dec (16) | 4 | £1,401 | £1,401.00 | £1,008.72 | -28.0% | FLAG | se_1619dec 07:26:49Z |
| Scott Ellis 3588993 | Airbnb | 7-10 Jan (38) | 4 | £976 | £976.00 | £702.72 | -28.0% | FLAG | se_0710jan 07:26:58Z |
| Scott Ellis 3588993 | Airbnb | 5-10 Jan, 5 n (36) | 6 | £1,604 | £1,604.00 | **not offered** | - | FLAG (NOT CHECKED why) | p05_0510jan 07:27:23Z |
| all | Booking.com live | 8-9 Dec (search) | 2 | e.g. P11 8 Dec £292 | £336 | NOT CHECKED: AWS WAF 07:30:42Z | - | - | ch30/bk/search.html |
| all | Vrbo / Direct | - | - | - | - | NOT CHECKED: no URL, no checks row | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:

| Card | Gap |
|---|---|
| Scott Ellis 16-19 Dec | £392.28 |
| P05 5-10 Jan | £336.11 |
| Scott Ellis 10-13 Dec | £299.88 |
| Scott Ellis 7-10 Jan | £273.28 |
| P04 11-18 Jan | £260.69 |
| P13 3064856 14-19 Dec | £219.26 |

The realised gaps on the three new bookings total **£699.61** (P04 £240.41 + Scott Ellis £459.20; §1 / §5).

### 8. Net to owner per £100 Smoobu base (`channel_economics`, plus observed)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Booking.com observed (last: P11 4-8 Dec; 18% Booster) | £86.27 / £77.18 | £70.74 / £63.29 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb 0.900 | £90.00 | £76.05 |
| **Airbnb 0.765 (both new P04 bookings, exact)** | **£76.50** | **£64.64** |
| Airbnb 0.738 (P04 weekly 18%) | £73.80 | £62.36 |
| **Airbnb 0.720 (Scott Ellis 26-29 Dec, exact)** | **£72.00** | **£60.84** |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- The pack's `warnings` is empty and the model ordering holds.
- Observed, **the three new Airbnb stays net £64.64 / £64.64 / £60.84 per £100**, £19.86-£23.66 below the Airbnb model.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): NOT CHECKED (WAF; no Vrbo or direct URL).

**`rate_leak_next_30` (kpi_pack 30 Nov; per property, the top-level field is null), VAT-corrected**
- PriceLabs booked ADR is ex-VAT for Booking.com, so Booking.com nights are multiplied by 1.2. The 10 blank-ref nights (Scott Ellis, pack -27.1%) are dropped.
- The unadjusted run reproduces the pack exactly (`ch30s/vat30.py`).
- **Two notes on the pack itself:**
  - Today's `avg_pricelabs_price` is the PriceLabs `booked_price`, i.e. the price at booking. For P04 that is 1,876 / 12 = 156.33, and 17-19 Dec carry 140 / 144 / 150 = the 29 Nov values. So the gap is against the booking-time price, which corrects yesterday's caveat.
  - **Check-in nights are left out**, because `booked_price` is blank on them (P04 3, 10, 16, 24, 27 Dec).

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -22.1% (12 n) | **-18.0%** | Airbnb -22.8% (9 n); Booking.com -4.0% (3 n) |
| P11 | -31.1% (13 n) | **-17.3%** | all Booking.com |
| P12 | -17.9% (2 n) | **-1.5%** | all Booking.com (5-6 Dec) |
| P13 | -30.6% (8 n) | **-24.5%** | Booking.com -32.7% (4 n); Airbnb -14.8% (4 n) |

Airbnb-only flats need no correction: P05 -11.6% (17 n), P06 -33.6% (6 n), P20 -38.3% (19 n).

### 9. Fees and min stay

**Fees**
- P04 cleaning £142 on both new records. 24-27 Dec also carries an **Additional Guest Fee of £120**, worth +£101.40 to the owner after 15.5%.
- Scott Ellis cleaning £150.
- Airbnb commission is **15.50% of the total including fees** on all three records.
- The new records also carry the "Cancellation Host Fee / Cancellation Payout" pair: P04 £89.83 / £489.75 and £94.09 / £512.92; Scott Ellis £206.27 / £1,124.53. Their meaning is NOT CHECKED.
- The cards reconcile with P04 £142, P06 £129, P13/P20/Scott Ellis/P12 £150 and P05 £195. P20 charges +£40 for 6 adults searched.
- 1455 cleaning: NOT CHECKED (its card total is not split).

**Min stay**
- **P04:** 13-15 Dec is an exact 3-night gap (min 3, offered); 20-23 Dec is a 4-night gap (min 3, offered as 20-23 and 20-24); 27 Dec min 7 (booked).
- **P06:** 6-7 Dec is **now min 2** (was 3), so the orphan is offered at £412.33. 12 Dec is min 1 at £500 (was £280) and offered at £382.50. 2 Dec is min 1 but not offered.
- **P12:** 1 Dec min 3, so 1-3 Dec is correctly not offered.
- **Scott Ellis:** 29 Dec is min 1 at £1,374 (orphan).
- 1455 min stay and Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 layer (a-airbnb-rules), day 32: £4,563.89 confirmed / £5,180.32 including estimates** (+£102.30 P04, +£164.00 Scott Ellis; P04 alone gives £4,399.89 / £5,016.32).
   - The three new bookings fit 0.765 / 0.765 / 0.720 to the penny.
   - Across all layers they realised **£699.61 under Smoobu**: P04 £240.41 and Scott Ellis £459.20.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules. Remove the lead-time rule behind the 0.9 and keep the visible discounts.
2. **Critical: unsynced 1455 sells 7 nights booked on 1657 (10-12 Dec and 16-19 Dec), day 31.** The 16-19 Dec exposure is new today (16-20 Dec card £763.12). 1455 is still closed from 20 Dec.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec and 16-19 Dec, check 20-26 Dec, then block or unlist and map it to 3562176.
3. **High: P04 Christmas sold at £115.00/n room (t-p04-xmas-1711 / a-reyhan-2011).** Estimates of what was left on 24-27 Dec plus 16-20 Dec:
   - £240.41 exact against Smoobu;
   - about £281.60 including Reyhan's -5% (estimate);
   - about £479 against the comp band (estimate, n 2-3).
   - The engine has since lifted 20-23 Dec by 32%.
   - Settings:
     - Airbnb listing 1657859794156786222 > Pricing > Discounts > Last-minute 0%.
     - PriceLabs P04 6-26 Dec -5% DSO: Corentin to confirm or revert (it is still live on 20-23 Dec).
4. **High: Booking.com cancellations at 50.0% (15 of 30), unchanged; t-bcom-markup-2511 still 0 of 5.** No new Booking.com booking since 28 Nov 22:28Z. Corentin to screenshot the P11 8 Dec Standard Rate (x1.15 = £336).
5. **High: Scott Ellis Special offer 20% still on (day 9).** It took £295.20 off the new 26-29 Dec booking; cards are £175.68-£252.18 off. Airbnb > listing 1823298025501355473 > Pricing > Discounts.
6. **High: P04 discounts not in policy.**
   - Last-minute 15% (£77.22 + £60.89 on the new bookings).
   - Weekly 18% (£26.86 over at 15% on 11-18 Jan).
   - Long stay 10% (-£63.45).
   - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts.
7. **High (Corentin, confirm or revert):** P20 capacity 6 (+£40 for 6 guests on 26 Dec), day 12; P20 26 Dec +100%.
8. **Medium: Scott Ellis 29 Dec is a 1-night orphan at £1,374** (2.0x uncustomized £687, min 1). For the PriceLabs agent.
9. **Medium: open stays not offered on Airbnb.**
   - P20 14-18 Dec (£1,190), day 2.
   - New: P06 2-3 Dec (£328) and Scott Ellis 5-10 Jan (£1,604).
   - P13 3064856 14-19 Dec and 3090701 3-8 Jan are **cleared** (offered again).
10. **Medium: P13 twins 12.8% apart on 14-19 Dec** and 8.9% apart on 7-10 Dec. A PriceLabs DSO on one twin would bring them within about 3%.
11. **Medium: Long stay 10% on 5 nights** (P05 -£159.21; P13 -£72.81 to -£103.86; P04 -£63.45).
12. **Info:**
    - P06 6-7 Dec orphan is now sellable (min 2, offered £412.33).
    - P06 12 Dec rose £280 to £500.
    - P04 24-27 Dec carries a £120 additional guest fee.
    - All three new bookings are registered in PriceLabs.

Data gaps:
1. Booking.com live prices, Standard vs Smoobu, derived-plan display, plan minimum stays, promotion layers and same-date ordering: NOT CHECKED (AWS WAF 07:30:42Z, not circumvented).
2. Whether the Booking.com overwrite reads +15%: NOT CHECKED (not exposed by the Smoobu GET API).
3. Whether 1455 holds its own booking from 20 Dec, and its cleaning fee and min stay: NOT CHECKED (map search only). The 24-27 Dec booking is attributed to 1657 from the Smoobu record alone, because 1455 was already closed on those dates.
4. Why P20 14-18 Dec, P06 2-3 Dec and Scott Ellis 5-10 Jan are not offered although open: NOT CHECKED.
5. The comp-band and Reyhan -5% figures for P04 are estimates (band n 2-3 on nearby dates; pre-override price assumed = Smoobu / 0.95).
6. The meaning of the "Cancellation Host Fee / Cancellation Payout" lines: NOT CHECKED.
7. The cause of the Scott Ellis 29 Dec 2.0x price and of P04's +32% on 20-23 Dec: NOT CHECKED (PriceLabs agent).
8. Vrbo and Direct prices: NOT CHECKED. Vrbo +8% and Direct -10% are unconfirmed defaults.
