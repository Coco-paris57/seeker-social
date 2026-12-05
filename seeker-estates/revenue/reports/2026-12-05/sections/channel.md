## Channel parity

Run date D = 2026-12-05 (Saturday, GMT). I read `data/policy.json` first. I do not re-raise what it settles:
- the 15% weekly / 20% monthly stay discounts;
- Booking.com promotion stacking (I report its size only) and the Visibility Booster;
- the +15% Booking.com markup and the derived rate plans;
- P13 = one flat; the P02/P03/P06/P07 blocks; the P14 setup.

P12's handback is still **not settled**. Policy says last night 13 Dec, but there is no block in Smoobu, and Corentin has not answered a-p12-handback-0412. I report both views.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 5 Dec-28 Feb, fetched **2026-12-05T07:04:40Z** (`ch05/smoobu_rates05.json`).
- **Smoobu GET `/api/reservations`**, all amounts, dates and types only; no guest fields kept:
  - modifiedFrom 4 Dec, with cancellations, plus `/price-elements`, at 07:04:42Z (`ch05/smoobu_mod05.json`);
  - per-apartment reads of 2699998, 3593000, 3593001 and 3588993 (`ch05/smoobu_ap05.json`).
- **PriceLabs**, one call at a time:
  - `get_user_logs` for 2699998 and 3593000, 4-5 Dec: 4 entries, all Reyhan on 3593000, none on P12;
  - `get_listing_prices` 3593000, 16 Dec, with reason=true;
  - plus the Dispatcher's raw files in `data/snapshots/2026-12-05/raw/` and the 4 Dec raw files.
- **Live Airbnb:** plain public airbnb.co.uk map searches (curl), every page read, **07:05:49Z-07:07:56Z** (1-3 minutes after the Smoobu read). Records are in `ch05/air/*.json` (URL, dates, search guests, timestamp).
  - Tight boxes for P05, P12, P13, P20, Scott Ellis and Eagle Wharf; the wide box for P04; plus one wide P12 control (13 pages).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P05 £195, P12/P13/P20/Scott Ellis/Eagle Wharf £150.
- **`channel_checks.csv`:** the 5 Dec file did not exist. I copied it forward from 4 Dec and **appended 65 rows** under `flock .channel_checks.csv.lock` (1,162 rows now).
- **Booking.com live: NOT CHECKED.** One plain search (Mile End, 15-18 Dec, search guests 2) at 07:10:26Z returned HTTP 202 with an AWS WAF challenge (`ch05/bk/search.html`). I did not try to get past it.
- **Vrbo: NOT CHECKED** (the proxy refused the CONNECT to vrbo.com with 403 at 07:10:30Z). **Agoda: NOT CHECKED** (refused 2 Dec; not retried). **Direct: NOT CHECKED** (no URL).
  - Booking.com +15% and Airbnb 0% are in policy.
  - **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts in `ch05s/`; card summary `ch05s/summ.txt`.)

### 1. P12 Mile End: second post-handback Booking.com sale, and Airbnb has reopened

**What changed since 4 Dec 07:21Z**
- **Smoobu:** one new reservation: **Booking.com 7-15 Dec (8 n)**, created 4 Dec 13:27 (modified 13:29:25).
  - The "Blocked channel" record 14 Dec 2026-29 Jun 2029 is still in its 3 Dec 18:55:26 state (removed). **No block has been re-added.** 15-27 Dec is open (min 3; 26-27 Dec min 2), and so is every night from 6 Jan.
  - `policy.json` still says P12 last night 13 Dec.
- **PriceLabs:** `get_user_logs` shows **no P12 entries on 4-5 Dec**.
  - The 5 Dec 00:10Z push raised the open nights. 15 Dec 215 -> 265 (+23%), 19 Dec 276 -> 301; 15-27 Dec now totals **£3,879**.
  - PriceLabs `user_price` on 15-19 Dec still shows the old values (225/224/234/251/257). Smoobu follows `price`. This is for the PriceLabs agent.
- **Airbnb: P12 is now offered from 15 Dec.** That is a change from 4 Dec, when 13-26 Dec and January were all not offered. Smoobu has no change that would explain it; the cause is NOT CHECKED.

  | Stay (search guests 2) | Smoobu | Card room | x Smoobu |
  |---|---|---|---|
  | 15-18 Dec | £801 | £612.75 (no line) | 0.765 |
  | 17-20 Dec | £871 | £666.30 | 0.765 |
  | 20-23 Dec | £889 | £680.08 (Last-minute -£120.02) | 0.765 |
  | 23-26 Dec | £935 | £715.27 | 0.765 |
  | 15-22 Dec, 7 n | £1,984 | £1,517.73 (Weekly -£267.87) | 0.765 |
  | 6-9 Jan | £635 | £571.50 | 0.900 |
  | 19-22 Jan | £622 | £559.80 | 0.900 |

  - The wide control (15-18 Dec, 13 pages) shows the same card.
  - The 7-14 Dec nights are now booked, so 13-14 Dec cannot be tested. The first open night is 15 Dec.

**New stay: Smoobu price elements (amounts only)**

| Element | £ |
|---|---|
| Base Price (room, incl. VAT) | **£1,512.23** (£189.03/n) |
| of which VAT | £252.04, so **room ex-VAT £1,260.19 = £157.52/n**. This equals the PriceLabs `booked_adr` in `prices.csv` 8-14 Dec, so it is ex-VAT again. |
| Cleaning fee | £150.00 (= Smoobu) |
| Total | £1,662.23 |
| Commission | **£249.33 = 15.0% of the total** (no Booster uplift) |

**Paid per £100 of Smoobu at booking**
- There was no P12 push between 3 Dec 18:14:59Z and 5 Dec 00:10Z, so the 4 Dec 07:21Z Smoobu values were live at 13:27. They are 238/235/244/246/273/281/240/222 = **£1,979** (= PriceLabs `user_price` in the 4 Dec raw file).

| View | Per £100 Smoobu |
|---|---|
| Guest room incl. VAT | **£76.41** (0.764) |
| Room ex-VAT (÷1.2) | **£63.68** |
| Host net room after the 15% commission, incl. VAT | £64.95 |
| Host net room after commission, ex-VAT | £51.08 |

- **Against Booking.com Standard at +15%** (ceil per night): £2,279, so the guest paid **0.6635 (-33.6%)**.
  - Against the Weekly plan (Standard -15%, £1,937.15), it is -21.9%.
  - Nearest stack: Non-refundable Weekly -18% x 0.9 x 0.9 = 0.6642 (£1,513.71, 0.1% off). That is a fit only: policy says Mile End shows no non-refundable option, and the layer breakdown is NOT CHECKED (WAF).
  - Stacking is settled, so this is reported for size only.
- **+15% markup check:** it cannot be read from a booking. **t-bcom-markup-2511 stays 0 of 5** (WAF 07:10:26Z).
- **Same stay on Airbnb (estimate):** 0.9 x Weekly 0.85 = 0.765, as on today's 15-22 Dec card, gives a net of £64.64.
  - Booking.com nets £64.95, i.e. **+£0.31 per £100**. "Booking.com nets at least Airbnb" holds, but only just.

**Two views for Corentin**
- **Handback-aware (policy as written):**
  - The 7-13 Dec nights are inside the managed period, so the stay counts. 7 of its 8 nights are ours: £1,342.59 incl. VAT, apportioned by the Smoobu rates at booking (estimate).
  - The 14 Dec night (£169.64 apportioned) is after the handback.
  - **Airbnb now sells P12 from 15 Dec**, and Booking.com is assumed to do the same (Smoobu sends it open; live NOT CHECKED). Both are selling nights we do not manage.
  - Setting: Smoobu > Calendar > 2699998 > re-create the "Blocked channel" block from 15 Dec (except 28 Dec-5 Jan), and close Airbnb listing 1414703602412646285 > Calendar from 15 Dec.
- **Continuing:**
  - +8 nights, room £1,512.23 (£1,260.19 ex-VAT), plus 28 Dec-6 Jan.
  - Airbnb is open again, but it sells at 0.765 (Christmas 15-27 Dec, Smoobu £3,879, would be £2,967 to the guest).
  - Setting: update policy.handbacks.P12, then fix the 0.9 (§2).

**Booking.com since 24 Oct** (mapped flats; P04 20-23 Nov triplicate counted once; room incl. VAT; `reservations.csv` 5 Dec)

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| 4 Dec (continuing) | 31, £23,130.88 | 16, £11,988.89 | 15, £11,141.99 |
| **5 Dec, continuing** | **32, £24,643.11** | **17, £13,501.12** | 15, £11,141.99 (**45.2%** of £; 46.9% by count) |
| **5 Dec, handback-aware** (drops 28 Dec-6 Jan; counts 7-15 Dec, which checks in inside the managed period) | **31, £22,790.04** | **16, £11,648.05** | 15 (48.9% of £) |

- **Both new Booking.com bookings since 28 Nov are P12.** Nothing new on any other mapped flat.

### 2. Hidden Airbnb 0.9 (a-airbnb-rules), day 37: still live, now to 57 days lead

| Stay (check-in lead) | Flat | x Smoobu before visible lines |
|---|---|---|
| 24-27 Jan (50) | P05 | **0.900** |
| 25-28 Jan (51) / 27-30 Jan (53) / 29 Jan-1 Feb (55) | P04 1657 | **0.900** each |
| **31 Jan-3 Feb (57)**, nights to lead 59 | P04 1657 | **0.900** |
| 26-29 Jan (52) / 28-31 Jan (54) | EW13 / EW19 | **0.900** (then Special offer 20%) |
| 1-5 Feb (58) | P05 | 1.000 (Early booking 12% on the 60+ day nights only, -£92.28) |
| 2-5 Feb (59) | EW13 / EW19 | 1.000 (then Special offer 20%) |
| **3-31 Jan, 28 n (29)** | P13 both | **1.000**: no hidden 0.9 on the 28-night stay |

- **Yes, it is still live, and further out than "52 days":** to a check-in lead of 57 days, and not at 58+.
  - On P04 31 Jan-3 Feb, the whole stay is 0.9, including the nights at lead 58-59. So the rule is driven by the check-in lead (or by a date window ending about 31 Jan). Yesterday's data cannot tell those two apart.
- **New confirmed cost:** Eagle Wharf 13 Airbnb 8-15 Dec (7 n, made 4 Dec 11:10).
  - Base Price **£995.04 = 0.72 x £1,382**, to the penny. £1,382 is the PriceLabs `user_price` at the 4 Dec 06:45Z push; the Smoobu read at 07:21Z was £1,383.
  - The hidden 0.9 share is £1,382 x 0.8 - £995.04 = **+£110.56**, by the same method as the EW19 +£98.88 on 3 Dec.
  - No Weekly 15% was applied on top of the 20% Special offer. At the policy 15% weekly, the stay would be £1,174.70, so it went **-£179.66** below that.
- **a-airbnb-rules: £4,773.33 confirmed / £5,488.00 including estimates** (was £4,662.77 / £5,377.44).
- **t-p05-0611feb-0412:** P05 6-11 Feb is still in Smoobu at £1,487.14 (0.6885 x £2,160), with no change since 4 Dec 00:12.
  - Airbnb's breakdown has not been seen, so it is not added (+£165.24 if a 0.9 shows).
  - Today P05 1-5 Feb (lead 58) has no 0.9, so the 64-day booking at 0.6885 is still unexplained by any rule seen on cards.
- Setting: Smoobu > Channel Manager > Airbnb > each apartment (incl. 3593000 / 3593001) > Default pricing rules: remove the rule behind the 0.9; keep the visible discounts.

### 3. t-p04-doublebook, day 36: 1455 still sells booked December nights, and January

| Stay (search guests 2) | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **10-13 Dec** | **booked** | **bookable £600.94** (Last-minute -£85.06) | not offered |
| **11-14 Dec** | **booked** | **bookable £596.35** | not offered |
| **16-19 Dec** | **booked** | **bookable £594.06** | not offered |
| **16-20 Dec** | **booked** | **bookable £763.12** | not offered |
| **2-5 Jan** | **booked** | **bookable £652.47** (Last-minute -£31.73 now in its window; £684.20 yesterday) | not offered |
| 2-4 Jan (2 n) | booked | **not offered** (bookable £510.50 yesterday; cause NOT CHECKED, possibly a min-stay change) | not offered |
| 6-9 Dec / 13-16 Dec | open £447 / £453 | £589.47 / £574.17 | £341.95 / £346.54 |
| 20-23 Dec | open £563 | not offered | £430.69 |
| 4-7 / 4-11 / 25-28 / 27-30 Jan; 29 Jan-1 Feb; 31 Jan-3 Feb | open | £639.20 / £1,184.15 / £617.60 / £619.40 / £626.60 / £619.40 | 1657 offered alongside, every stay |

- **Yes:** 1455 still sells the booked 10-14 and 16-20 Dec and 2-5 Jan, and every January / early-February stay tested.
- The base nightly cards are unchanged from 4 Dec.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec, 16-19 Dec and 2-4 Jan now; then block everything, or unlist and map it to 3562176.

### 4. Eagle Wharf 13 / 19: 13 was missing because it was being booked; the cards are still 0.72

- **Eagle Wharf 13 is now booked on Airbnb 8-15 Dec** (Smoobu 3593000, created 4 Dec 11:10; Base £995.04, cleaning £150, host fee £177.48 = 15.5%).
  - That explains most of "missing 7-17 Dec". 7 Dec is a 1-night gap (min 3, PriceLabs `unbookable` 1).
  - Yesterday's not-offered reads (07:23Z) came about 4 hours before the 11:10 creation. A pending Airbnb request holding the dates is likely, but NOT CHECKED.
- **15-17 Dec: 13 is offered again** (15-18 and 16-19 Dec cards), at 0.72.
- **The ~20% rise is engine, not setup.** PriceLabs 3593000, 16 Dec, reason=true: Occupancy Based Adjustment is now **-15%** (uncustomised £250 -> £212). The new 8-15 Dec booking lifted 13's occupancy, so the OBA cut shrank.
  - Base is still 295 on both flats, so a-eaglewharf-0212 is not applied.
  - Reyhan's only 13 edits (5 Dec 00:09-00:10Z): 24-26 Dec +5%; 27 Dec +5% min 2 (Smoobu 27 Dec min 7 -> 2); 26 Dec min 3. These are for the PriceLabs agent.

| Stay (search guests 2) | 13 Smoobu / card room | 19 Smoobu / card room | Stack |
|---|---|---|---|
| 15-18 Dec | £630 / £453.60 | £630 / £453.60 | 0.72 both: **identical** |
| 16-19 Dec | £664 / £478.08 | £664 / £478.08 | 0.72 both: **identical** |
| 18-22 Dec | £937 / £674.64 | £912 / £656.64 | 0.72 |
| 29 Dec-3 Jan | booked / not offered | £1,337 / £962.64 | 0.72 |
| 12-15 / 19-22 / 26-29 / 28-31 Jan | £537 / £570 / £582 / £587 -> £386.64 / £410.40 / £419.04 / £422.64 | £538 / £572 / £582 / £586 -> £387.36 / £411.84 / £419.04 / £421.92 | 0.72 |
| 2-5 Feb (lead 59) | £581 / £464.80 | £581 / £464.80 | 0.80 (Special offer only) |

- 13's rise has brought it level with 19. The twins are **identical on 15-18 Dec, 16-19 Dec, 26-29 Jan and 2-5 Feb.** The risk of Airbnb treating them as duplicates is back.

### 5. Scott Ellis offer, P20 capacity, P04 discounts, P13 long stay

**Scott Ellis Special offer 20%: still on (day 14).** Every card is 0.9 x 0.8 = 0.7200 (search guests 4):

| Stay | Card room | vs Smoobu |
|---|---|---|
| 10-13 Dec | £809.28 | -£314.72 |
| **29 Dec-2 Jan** | **£1,892.16** | **-£735.84**; of which the offer is -£473.04 |
| 7-10 Jan | £612.00 | -£238.00 |

- Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin to keep or end).

**P20 capacity: day 17, not changed.**
- 26-27 Dec at 6 search guests is still offered: room £541.80 + £40 extra-guest charge, Last-minute -£81.27, giving £500.53. At 2 search guests it is £460.53 (0.765).
- Policy says max 4. Setting: Airbnb listing 1791529331262420081 > Guests: 4 (Corentin to confirm or revert).

**P04 1657**
- **Last-minute 15%:** 6-9 Dec -£60.35, 13-16 Dec -£61.16, 20-23 Dec -£76.01.
- **Weekly 18%:** 4-11 Jan -£159.75 = 18.0% of £887.40. Policy expects 15%, so the extra is **-£26.62**.
- Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts. Set Last-minute to 0% and Weekly to 15%.

**P13 long stay (search guests 4)**

| Stay | 3064856 | 3090701 | x Smoobu |
|---|---|---|---|
| 5 n (3-8 Jan) | £798.66 | £819.72 | 0.810 (0.9 x Long stay 10%) |
| 7 n (3-10 Jan) | £1,035.02 | £1,051.86 | 0.765 (0.9 x Weekly 15%) |
| **28 n (3-31 Jan), no hidden 0.9** | Monthly **-£1,309.50 = 25.0%** of £5,238 | Monthly -£1,043.60 = 20.0% of £5,218 | |

- Both 28-night cards also show an "Airbnb monthly stay savings" line (-£126.43 / -£134.06). It appears to be on Airbnb's side; whether the host funds it is NOT CHECKED.
- **3064856 monthly is 25%, not the policy 20%.** That is **-£261.90** extra on this 28-night stay. Policy `changed_21oct` says 28+ -20% on both Shepherd's Bush listings, but 3064856 still carries its old 25%.
- Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20% (or Smoobu > Channel Manager > Airbnb > 3064856 > Default pricing rules 28+ nights).

### 6. Discount stacking seen (5 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead under about 28 days | hidden 0.9 + Last-minute 15% (shown as a line or folded in) | **0.765** (P04, P12, P13, P20) |
| Airbnb, check-in lead about 28-57 days | hidden 0.9 | **0.900** (P04, P05, P12 Jan) |
| Airbnb, check-in lead 58+ | none hidden; Early booking 12% on 60+ day nights; Long stay 10% at 5 n | 0.936 (P05 1-5 Feb) / 0.900 (P05 11-16 Feb) |
| Airbnb P12 / P13, 7 n | hidden 0.9 + Weekly 15% (Last-minute does not stack) | 0.765 |
| Airbnb P13, 5 n | hidden 0.9 + Long stay 10% | 0.810 |
| Airbnb P13 28 n | Monthly 25% (3064856) / 20% (3090701), plus the Airbnb monthly savings line; no 0.9 | 0.726 / 0.774 guest-facing |
| Airbnb P04, 7 n | hidden 0.9 + Weekly 18% | 0.738 |
| Airbnb Scott Ellis, Eagle Wharf 13/19 | hidden 0.9 + Special offer 20% | **0.720**; 0.800 at 59 days |
| **Airbnb EW13 booking 8-15 Dec (7 n)** | hidden 0.9 + Special offer 20%; no Weekly | **0.720 paid** |
| Airbnb P20, 6 search guests | 0.9 + £40 extra-guest charge, then Last-minute 15% | 0.831 on 26 Dec |
| **Booking.com P12 booking 7-15 Dec (8 n)** | Weekly-type plan + promotions (breakdown not seen) | **0.764** of Smoobu = **0.6635** of Standard at +15% |

### 7. Parity table

Columns:
- **Expected** = Smoobu x policy (Airbnb 0%; Booking.com +15%; weekly 15% at 7+, monthly 20% at 28+).
- **Displayed** = room after visible discounts, before taxes, cleaning excluded.
- **Search guests** is a search parameter.

Each Airbnb row's source is `ch05/air/<tag>.json` and the matching 5 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P12** | **Booking.com (booking paid)** | **7-15 Dec, 8 n (3)** | - | £1,979 (at booking) | £2,279 Standard x1.15 (Weekly -15% = £1,937.15) | **£1,512.23 incl. VAT** (£1,260.19 ex-VAT) | **-33.6% vs Standard** (-21.9% vs Weekly) | FLAG (size only) | Smoobu price-elements 07:04:42Z |
| P12 | Airbnb | 15-18 Dec (10) | 2 | £801 | £801.00 | £612.75 | -23.5% (-£188.25) | FLAG (+ post-handback in that view) | p12t_1518dec 07:05:49Z |
| P12 | Airbnb | 17-20 / 20-23 / 23-26 Dec | 2 | £871 / £889 / £935 | same | £666.30 / £680.08 / £715.27 | -23.5% each | FLAG | p12t_1720dec, p12t_2023dec, p12t_2326dec |
| P12 | Airbnb | 15-22 Dec, 7 n | 2 | £1,984 | £1,686.40 (weekly) | £1,517.73 | -10.0% (-£168.67) | FLAG | p12t_1522dec 07:05:58Z |
| P12 | Airbnb | 6-9 / 19-22 Jan | 2 | £635 / £622 | same | £571.50 / £559.80 | -10.0% each | FLAG | p12t_0609jan, p12t_1922jan |
| P12 | Booking.com live | 15-18 Dec | 2 | £801 | £922 (ceil x1.15) | NOT CHECKED: AWS WAF 07:10:26Z | - | - | ch05/bk/search.html |
| P04 1657 | Airbnb | 6-9 / 13-16 Dec | 2 | £447 / £453 | same | £341.95 / £346.54 | -23.5% each | FLAG | p04_0609dec, p04_1316dec |
| P04 1657 | Airbnb | 20-23 Dec (15) | 2 | £563 | £563.00 | £430.69 | -23.5% (-£132.31) | FLAG | p04_2023dec 07:06:51Z |
| P04 1657 | Airbnb | 4-7 / 25-28 / 27-30 Jan; 29 Jan-1 Feb; **31 Jan-3 Feb (57)** | 2 | £452 / £414 / £420 / £425 / £421 | same | £406.80 / £372.60 / £378.00 / £382.50 / £378.90 | -10.0% each | FLAG | p04_0407jan ... p04_3103feb |
| P04 1657 | Airbnb | 4-11 Jan, 7 n | 2 | £986 | £838.10 (weekly) | £727.65 | -13.2% (-£110.45) | FLAG | p04_0411jan 07:07:09Z |
| **P04 unsynced 1455** | Airbnb | **10-13 / 11-14 / 16-19 / 16-20 Dec; 2-5 Jan** | 2 | **booked** | not for sale | **£600.94 / £596.35 / £594.06 / £763.12 / £652.47 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec ... p04_0205jan |
| P05 | Airbnb | 24-27 Jan (50) | 6 | £1,015 | £1,015.00 | £913.50 | -10.0% | FLAG | p05t_2427jan 07:07:45Z |
| P05 | Airbnb | 1-5 Feb (58) | 6 | £1,449 | £1,449.00 | £1,356.72 | -6.4% (Early booking) | FLAG | p05t_0105feb 07:07:43Z |
| P05 | Airbnb | 11-16 Feb, 5 n (68) | 6 | £2,208 | £2,208.00 | £1,987.20 | -10.0% (Long stay) | FLAG | p05t_1116feb 07:07:42Z |
| P13 3064856 / 3090701 | Airbnb | 13-16 Dec (8) | 4 | £549 / £625 | same | £419.98 / £478.12 | -23.5% each | FLAG | p13t_1316dec 07:07:30Z |
| P13 3064856 / 3090701 | Airbnb | 3-10 Jan, 7 n | 4 | £1,353 / £1,375 | £1,150.05 / £1,168.75 | £1,035.02 / £1,051.86 | -10.0% each | FLAG | p13t_0310jan 07:07:35Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £5,238 | £4,190.40 (monthly 20%) | £3,928.50 host side (£3,802.07 after the Airbnb savings line) | **-6.3% (-£261.90)** | **FLAG** | p13t_0331jan 07:07:39Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £5,218 | £4,174.40 | £4,174.40 host side (£4,040.34 after the Airbnb line) | 0.0% | OK | p13t_0331jan |
| P20 | Airbnb | 14-18 Dec (9) | 2 | £1,159 | £1,159.00 | £886.63 | -23.5% (-£272.37) | FLAG | p20t_1418dec 07:07:09Z |
| P20 | Airbnb | 26-27 Dec | 2 / **6** | £602 | £602.00 / not for sale (max 4) | £460.53 / £500.53 | -23.5% / - | FLAG / FLAG (guests) | p20t_2627dec, p20t_2627dec6 |
| P20 | Airbnb | 7-10 Jan (33) | 2 | £617 | £617.00 | £555.30 | -10.0% | FLAG | p20t_0710jan 07:07:21Z |
| Scott Ellis 3588993 | Airbnb | 10-13 Dec / **29 Dec-2 Jan** / 7-10 Jan | 4 | £1,124 / £2,628 / £850 | same | £809.28 / **£1,892.16** / £612.00 | -28.0% each | FLAG | se_t1013dec, se_t2902jan, se_t0710jan |
| **EW13 3593000 (not in id_map)** | **Airbnb (booking paid)** | **8-15 Dec, 7 n** | - | £1,382 at booking | £1,174.70 (weekly) | **£995.04** | **-15.3% (-£179.66)** | **FLAG** | Smoobu price-elements 07:04:42Z |
| EW13 | Airbnb | 15-18 / 16-19 / 18-22 Dec | 2 | £630 / £664 / £937 | same | £453.60 / £478.08 / £674.64 | -28.0% each | FLAG | ews_1518dec, ews_1619dec, ews_1822dec |
| EW13 / EW19 | Airbnb | 12-15 / 19-22 / 26-29 / 28-31 Jan | 2 | §4 | same | §4 | -28.0% each | FLAG | ews_1215jan ... ews_2831jan |
| EW13 / EW19 | Airbnb | 2-5 Feb (59) | 2 | £581 / £581 | same | £464.80 / £464.80 | -20.0% | FLAG | ews_0205feb 07:06:55Z |
| EW19 3593001 | Airbnb | **29 Dec-3 Jan** | 2 | £1,337 | £1,337.00 | £962.64 | -28.0% (-£374.36) | FLAG | ews_2903jan 07:06:22Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:10:26Z | - | - | ch05/bk/search.html |
| all | Vrbo | - | - | - | - | NOT CHECKED: proxy 403 on vrbo.com 07:10:30Z | - | - | - |
| all | Agoda | - | - | - | - | NOT CHECKED: proxy refused (2 Dec); not retried | - | - | - |
| all | Direct | - | - | - | - | NOT CHECKED: no URL, no checks row | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:
- Scott Ellis 29 Dec-2 Jan **£735.84**;
- EW19 29 Dec-3 Jan £374.36;
- Scott Ellis 10-13 Dec £314.72;
- P20 14-18 Dec £272.37;
- P13 3064856 28 n monthly excess £261.90.

### 8. Net to owner per £100 Smoobu base (`channel_economics`, plus observed)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb 0.900 / 0.765 / 0.720 | £90.00 / £76.50 / £72.00 | £76.05 / £64.64 / £60.84 |
| **Booking.com P12 7-15 Dec booking** | **£76.41 incl. VAT** (£63.68 ex-VAT) | **£64.95** incl. VAT (£51.08 ex-VAT after commission) |
| **Airbnb EW13 8-15 Dec booking** | **£72.00** | **£60.84** (host fee 15.5%) |
| Airbnb, same P12 8-night stay (0.9 x Weekly 0.85; estimate) | £76.50 | £64.64 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- The pack's `channel_economics.warnings` is empty, and the model ordering holds (Booking.com nets £13.25 more than Airbnb).
- Observed: the P12 Booking.com stay netted **£32.80 per £100 below the Booking.com model**. It still beat the Airbnb equivalent by only £0.31.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): NOT CHECKED (WAF; Vrbo and Agoda not reachable; no direct URL).

**`rate_leak_next_30` (kpi_pack 5 Dec; per property), VAT-corrected**
- Booking.com nights are multiplied by 1.2, because the PriceLabs `booked_adr` is ex-VAT for Booking.com (P12 7-15 Dec = £157.52 = £1,260.19 / 8).
- Blank-ref nights (Scott Ellis, Eagle Wharf; 29 n) are dropped.
- `ch05s/vat05.py` reproduces the pack unadjusted.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -37.3% (14 n) | -37.3% | all Airbnb |
| P11 | -35.0% (16 n) | **-22.0%** | all Booking.com |
| **P12 (handback-aware, the pack)** | -37.7% (7 n: 6 Dec, 8-13 Dec) | **-25.2%** | 7 Dec (check-in row) has no `booked_adr` |
| **P12 (continuing)** | -42.4% (14 n) | **-30.9%** | adds 14 Dec and 29 Dec-3 Jan |
| P13 | -43.9% (5 n) | **-35.4%** | Booking.com -39.7% (4 n); Airbnb -12.2% (1 n) |

- Airbnb-only flats need no correction: P05 -10.7% (19 n), P06 -32.8% (3 n), P20 -41.9% (19 n).
- **Caveat on P12:** `booked_price` on 8-14 Dec was repriced about +15% overnight on the booked nights, so the pack gap is overstated. Against the Smoobu values live at booking, 7-15 Dec paid **0.764 incl. VAT** (-23.6%), or 0.637 ex-VAT.

### 9. Fees and min stay

**Fees**
- P12 Booking.com cleaning £150.00 and EW13 Airbnb cleaning £150.00 match Smoobu / policy.
- Cards reconcile with cleaning P04 £142, P05 £195, P12/P13/P20/Scott Ellis/Eagle Wharf £150.
- P20: +£40 at 6 search guests.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay**
- P12 7-15 Dec (8 n) meets Smoobu min 3. Airbnb P12 offers 3-night stays from 15 Dec, consistent with Smoobu min 3.
- EW13 8-15 Dec meets min 3/4. 13's 27 Dec min went from 7 to 2 (Reyhan DSO 5 Dec 00:09Z).
- P04 1657 min 3. **1455 no longer offers 2-4 Jan (2 n)**; it offered it on 4 Dec.
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical (Corentin, today): P12 sold again past the handback, and Airbnb has reopened P12.**
   - Booking.com 7-15 Dec: room **£1,512.23** incl. VAT (£1,260.19 ex-VAT), commission £249.33 (15.0%), paid 0.764 x Smoobu at booking (0.6635 x the +15% Standard).
   - Airbnb now offers P12 every Christmas stay tested from 15 Dec at 0.765 (15-27 Dec Smoobu £3,879, so about £2,967 to the guest), and January at 0.9. Smoobu still has no block. There are no PriceLabs P12 edits since 4 Dec.
   - Decide: **handed back** (Smoobu > Calendar > 2699998: re-block 15-27 Dec and from 6 Jan; close Airbnb 1414703602412646285 > Calendar) or **continuing** (update policy.handbacks.P12; fix the 0.9).
2. **Critical: unsynced 1455 still sells booked nights, day 36:** 10-13, 11-14 and 16-20 Dec, and 2-5 Jan (£652.47). It also sells every January / early-February stay tested.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block now, then unlist or map to 3562176.
3. **Critical: hidden Airbnb 0.9 (a-airbnb-rules), day 37: £4,773.33 confirmed / £5,488.00 including estimates** (+£110.56 from EW13 8-15 Dec, penny-exact).
   - Live to a 57-day check-in lead (P04 31 Jan-3 Feb), not at 58+, and not on 28-night stays.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment incl. 3593000 / 3593001 > Default pricing rules.
4. **High: Scott Ellis Special offer 20%, day 14.** 29 Dec-2 Jan sells at £1,892.16 (-£735.84 vs Smoobu; the offer is -£473.04).
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
5. **High: Eagle Wharf 13/19 at 0.72, and identical again** on 15-18 / 16-19 Dec, 26-29 Jan and 2-5 Feb, after 13's engine rise (OBA -15%).
   - EW19 NYE -£374.36. EW13's new 8-15 Dec stay paid 0.72 with no Weekly, -£179.66 vs the policy weekly.
   - a-eaglewharf-0212 not applied (bases 295).
   - Settings: Airbnb host 551951609 > listings 1830618525454456201 / 1831296715867275872 > Discounts > New listing promotion; PriceLabs 19 base 295 -> 289 to keep a gap.
6. **High: P13 3064856 Monthly 25% vs policy 20%:** -£261.90 on a 28-night January stay. 3090701 is correct at 20%.
   - Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
7. **High: Booking.com 32 / 17 / 15 since 24 Oct continuing** (handback-aware 31 / 16 / 15); both new sales are P12. **t-bcom-markup-2511 0 of 5** (WAF).
   - Corentin to screenshot any Standard rate against Smoobu x1.15, e.g. P12 15 Dec £265, expect **£305**.
8. **High: P04 1657 Last-minute 15%** (-£60.35 / -£61.16 / -£76.01 on 6-9, 13-16 and 20-23 Dec) and **Weekly 18% vs 15%** (-£26.62 extra on 4-11 Jan).
   - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts.
9. **Medium:** P05 6-11 Feb still unexplained at 0.6885 (need Airbnb's breakdown); P20 capacity 6 (+£40), day 17.

Data gaps:
1. Booking.com live: Standard vs Smoobu, derived plans, plan minimums, promotion layers on the P12 7-15 Dec stay, whether P12 is sold from 15 Dec, and same-date ordering. All NOT CHECKED (AWS WAF 07:10:26Z, not circumvented).
2. Vrbo (proxy 403), Agoda (not retried) and Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are unconfirmed defaults.
3. Why Airbnb reopened P12 between 4 Dec 07:28Z and 5 Dec 07:05Z: NOT CHECKED (Smoobu record unchanged; no PriceLabs log).
4. Why EW13 was not offered on 4 Dec before the 11:10 booking (a pending request is likely), and why 1455 stopped offering 2-4 Jan: NOT CHECKED.
5. P05 6-11 Feb: Airbnb's breakdown has not been seen. The "Airbnb monthly stay savings" line on P13 28-night stays: who funds it is NOT CHECKED.
6. `prices.csv` again omits `booked_adr` on check-in rows (P12 7 Dec and 28 Dec). PriceLabs `user_price` lags `price` on P12 / EW13 15-19 Dec. Both are for the PriceLabs agent.
