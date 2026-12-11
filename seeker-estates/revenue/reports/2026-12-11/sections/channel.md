## Channel parity

Run date D = 2026-12-11 (Friday, GMT). I read `data/policy.json` first and do not re-raise what it settles:
- the 15% weekly / 20% monthly stay discounts;
- Booking.com promotion stacking (size only) and the Visibility Booster (Camden / Shepherd's Bush);
- the +15% Booking.com markup and the derived rate plans;
- P13 = one flat; the P02/P03/P06/P07 blocks; the P14 setup.

P12's handback is still **not settled** (day 8: policy last night 13 Dec; the Smoobu block still starts 14 Dec but 15-27 Dec is open). P06 is a policy block, but its Smoobu block still starts 4 Jan, so 12-16 Dec and 24-26 Dec are on sale. I report numbers only for both.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 11 Dec-28 Feb, fetched **2026-12-11T07:05:05Z** (`ch11/smoobu_rates11.json`), compared with 10 Dec 07:06:30Z.
- **Smoobu GET `/api/reservations`** (amounts, dates and types only; no guest fields kept):
  - modifiedFrom 10 Dec with cancellations, plus `/price-elements`, at 07:05:08Z (`ch11/smoobu_mod11.json`): 3 stays + 1 block.
  - per-apartment reads of 3588993, 3288517, 2699998, 3562176, 3547481, 3593000, 3593001 and 3064196 at 07:05:38Z (`ch11/smoobu_ap11.json`), and `created_from` 13 Nov for 3588993 / 3593000 / 3593001.
- `reservations.csv` 11 Dec vs 10 Dec: the only difference is the aged-out cancelled P12 Booking.com record (8-10 Dec 2025). The latest mapped booked_on is still 8 Dec.
- **PriceLabs** (one call at a time): `get_user_logs` (listing, 10-11 Dec: **9 entries, all Reyhan, 10 Dec 18:35:15Z-18:39:44Z; none on 11 Dec**). Raw price files 10 and 11 Dec for 3588993 from the snapshots.
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl). Pages read **07:07:06Z-07:12:14Z**: 46 searches (34 tight, 12 wide), one record per search in `ch11/air/*.json` (URL, dates, search guests, timestamp).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P05 £195, P06 £129, P12 2-night £125, the rest £150.
- **`channel_checks.csv`**: the 11 Dec file did not exist. I copied it forward from 10 Dec and **appended 43 rows** under `flock .channel_checks.csv.lock` (1,806 lines now).
- **Booking.com live: NOT CHECKED.** One plain search (Marylebone, 14-16 Dec, search guests 2) at 07:08:47Z returned HTTP 202 with an AWS WAF challenge (`ch11/bk/search.html`). I did not try to get around it.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403 on vrbo.com/12037367, 07:08:47Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
  - Booking.com +15% and Airbnb 0% are in policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts in `ch11s/`; card summary `ch11s/summ.txt`.)

### 1. The new Scott Ellis stay: Booking.com, 3-24 Jan, 21 nights

**Smoobu 3588993 (unmapped in id_map), created 10 Dec 09:45, last modified 09:47:18 (Smoobu clock):**

| Item | Amount |
|---|---|
| Channel | **Booking.com** (not Airbnb) |
| Stay | 3 Jan-24 Jan 2027, **21 nights** (PriceLabs pickup +21 matches) |
| Total | **£3,978.68** = room £3,828.68 (incl. VAT £638.11) + cleaning £150 |
| Commission | **£596.80 = 15.0% of the total** (no Visibility Booster level) |
| Paid per night | **£182.32 incl. VAT** / £151.93 ex VAT (= PriceLabs booked ADR 151.93) |

**Versus the price in force when it was booked** (the 10 Dec PriceLabs file, refreshed 00:36:17Z, = Smoobu at 07:06:30Z on every night; no push between then and 09:45):

| Basis, 3-23 Jan | Sum | Paid as share | Gap |
|---|---|---|---|
| Smoobu / PriceLabs 10 Dec | £5,679 (£270.43/n) | 0.674 | -£1,850.32 (-32.6%) |
| PriceLabs uncustomised 10 Dec | £5,906 | 0.648 | - |
| Expected Booking.com Standard, ceil(x1.15) per night | £6,540 | 0.585 | - |
| **Expected Weekly plan (Standard -15%)** | **£5,559.00** | **0.689** | **-£1,730.32 (-31.1%)** |
| PriceLabs 11 Dec (after the booking) | £7,472 | 0.512 | - |

- **Was the 20% Special offer applied? No.** It is an Airbnb listing promotion; this is a Booking.com stay.
- **Hidden 0.9 / off-card 0.85? No.** They are Airbnb layers.
- **Weekly / Monthly:** 21 nights is under 28, so no Monthly. Booking.com's Weekly plan (-15%) fits.
- **Estimate (fit, not confirmed):** Standard x Weekly 0.85 x 0.9 x 0.9 x 0.85 = £3,827.37, which is £1.31 (0.03%) from paid. So about 31% of stacked Booking.com promotions sit on top of the Weekly plan, e.g. Mobile 10% + Genius 10% + a 15% deal. Scott Ellis's extranet promotions are not in policy; which ones applied: NOT CHECKED.
- The policy treats promotion stacking as explained, so this is reported by size only. Booking.com nets **£57.31 per £100 Smoobu** (0.674 x 0.85) on this stay. On the same nights Airbnb's Special offer route would net about £51.71 (0.72 x Weekly 0.85 x 0.845, estimate). The "Booking.com nets at least Airbnb" rule is met here.
- **After the booking, Scott Ellis's remaining open nights rose sharply** (PriceLabs 11 Dec 00:24Z):
  - 29 Dec 620 -> 780; 30 Dec 592 -> 754; 31 Dec 620 -> 790; 1 Jan 495 -> 659; 2 Jan 420 -> 540;
  - booked 3-23 Jan +31.6%; open 24 Jan 248 -> 328.
  - So the 21 nights went at pre-flip prices. Why the engine stepped up (occupancy adjustment?) is for the PriceLabs section.
- Other Smoobu moves: the Scott Ellis block 23 Nov-13 Dec was re-saved at 10 Dec 19:11:16 (12 Dec closed). The P12 Booking.com 28 Dec-6 Jan record was touched at 10 Dec 09:02:14 with no amount change.

**Hidden 0.9 total (a-airbnb-rules), day 43: unchanged at £4,950.44 confirmed / £6,218.23 including estimates.** The new stay is Booking.com, and no Airbnb booking was made, changed or cancelled on 10 Dec. If Scott Ellis is counted, Booking.com since 24 Oct goes up by 1 stay / £3,828.68 (§6).

**Cut-off: still lead 57 yes / 58 no** (P12, search guests 2, 07:08:10Z-07:08:22Z):

| Check-in (lead today) | Room / Smoobu before visible lines | Visible line |
|---|---|---|
| 5 Feb (56) | 0.900 (£581.40 / £646) | none |
| **6 Feb (57)** | **0.900** (£576.90 / £641) | none |
| **7 Feb (58)** | **1.000** (£646.00 / £646) | Early booking -£33.30 (5.2%) -> 0.9485 |
| 8 Feb (59) | 1.000 (£659.00 / £659) | Early booking -£67.05 (10.2%) -> 0.898 |

**Lead 28 confirmed again:** P12 8-11 Jan 0.854 and P20 8-11 Jan 0.852, both with a visible Last-minute 5% line (-£29.03 / -£30.38).

### 2. Scott Ellis Special offer (day 20): still on, and NYE now sells higher

Every card is 0.9 x 0.8 = **0.7200** (listing 1823298025501355473; search guests 4; 07:08:38Z-07:08:51Z):

| Stay | Smoobu 11 Dec (10 Dec) | Card room | Special offer | Room after | Gap vs Smoobu |
|---|---|---|---|---|---|
| 13-16 Dec | £980 (£979) | £882.00 | -£176.40 | £705.60 | -£274.40 |
| **29 Dec-2 Jan** | **£2,983** (£2,327) | £2,684.70 | -£536.94 | **£2,147.76** (was £1,675.44) | **-£835.24** |
| **29 Dec-3 Jan** (5 n) | £3,523 | £3,170.70 | -£634.14 | **£2,536.56** | **-£986.44** |
| **30 Dec-3 Jan** | **£2,743** (£2,127) | £2,468.70 | -£493.74 | **£1,974.96** (was £1,531.44) | **-£768.04** |
| 31 Dec-3 Jan | £1,989 | - | - | not offered (31 Dec min 4: correct) | OK |
| 7-10 Jan | booked | - | - | not offered (correct) | OK |
| 24-27 Jan | £968 | - | - | not offered (24 Jan min 4: correct) | OK |

- The NYE rise (+25-33%) reaches the card in full: 29 Dec-2 Jan's guest room price is **+28.2%** on yesterday's.
- But the 0.72 stack still takes £835 off that stay. **After both discounts the stay is still 7.7% below yesterday's undiscounted Smoobu (£2,327).**
- Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin: keep or end; day 20).

### 3. P06 Marylebone open nights (policy block, numbers only)

**Smoobu 3288517 today:**
- 12 Dec £382 (min 4; was 401); 13 Dec £335 (min 4; was 351); 14-16 Dec £310 / £322 / £318 (min 2).
- 24 Dec £387 (min 3); **25 Dec £411** (min 2); **26 Dec £508** (min 2; the 15-day step did not happen, per the brief).
- Reyhan, 10 Dec 18:38:44Z / 18:38:48Z: DSOs **+10% on 12-13 Dec** and **+10% min 2 on 14-16 Dec**. The Smoobu prices still fell 4-5%. Why is for the PriceLabs section.

**Airbnb (listing 1671691529957957272; search guests 2):**

| Stay | Smoobu | Card line (incl. £129) | Visible discount | Room after | x Smoobu | Gap £ |
|---|---|---|---|---|---|---|
| 12-16 Dec (4 n) | £1,349 | £1,343.10 | Last-minute -£182.12 (shown today) | £1,031.98 | 0.765 | -£317.02 |
| 14-16 Dec (2 n) | £632 | £612.48 | none (folded) | £483.48 | 0.765 | -£148.52 (wide search 07:11:18Z) |
| 25-27 Dec (2 n) | £919 | £956.10 | Last-minute -£124.07 | £703.03 | 0.765 | -£215.97 |
| **24-27 Dec (3 n)** | £1,306 | **not found** (tight 93 cards 07:07:30Z; wide 219 cards 07:11:47Z) | - | - | - | **new: was offered 10 Dec** |
| 13-16 Dec | £967 | not offered (13 Dec min 4: correct) | - | - | - | OK |
| 17-20 Dec | booked | not offered | - | - | - | OK |

- At 0.765, 25 Dec sells at about **£314.42** (Smoobu 411).
- **24 Dec:** a 24-27 Dec stay was offered yesterday at £1,001.38 and is not found today, although Smoobu shows 24 Dec open at min 3. This could be a block on Airbnb's side, a restriction, or a booking not yet in Smoobu. Cause: NOT CHECKED. Check: Airbnb 1671691529957957272 > Calendar > 24 Dec.
- Booking.com (are these nights on sale, and at what price; the P06 Visibility Booster): NOT CHECKED (WAF).
- **Policy:** P06 is an intentional block. Corentin: **confirm or revert** the reopening (a-p06-reopen-0912).

### 4. P12 Mile End: Airbnb still sells from 15 Dec (day 8)

- **Smoobu:**
  - The block still runs 14 Dec 2026-29 Jun 2029; **15-27 Dec is open**.
  - **25 Dec £280** (was £311; PriceLabs 280, below the ~£295 forecast).
  - Reyhan, 10 Dec 18:35:15Z: **P12 + Vrbo copy 10-20 Dec -2% min 3**. That is a fourth edit that reaches post-handback nights.
- **Airbnb: yes, every stay tested from 15 Dec is offered** (listing 1414703602412646285; search guests 2; 07:07:58Z-07:08:22Z). The wide control (15-18 Dec, 12 pages, 183 cards, 07:10:12Z) shows the same card.

| Stay (lead) | Smoobu | Card line (incl. cleaning) | Visible discount | Room after | x Smoobu |
|---|---|---|---|---|---|
| 15-18 Dec (4) | £720 | £700.79 | none (folded; shown on wide -£97.21) | £550.79 | 0.765 |
| 20-23 Dec | £768 | £737.52 | none (folded) | £587.52 | 0.765 |
| 23-26 Dec | £806 | £875.40 | Last-minute -£108.82 | £616.58 | 0.765 |
| **24-27 Dec (incl. 25 Dec £280)** | £846 | £911.40 | Last-minute -£114.22 | **£647.18** (was £690.02) | 0.765 (25 Dec about £214.20) |
| 26-28 Dec (2 n) | £610 | £591.64 (£125 cleaning assumed) | none (folded) | £466.64 | 0.765 |
| 8-11 Jan (28) | £628 | £715.20 | Last-minute -£29.03 | £536.17 | 0.854 |

- **Handback-aware:** Airbnb is selling nights we do not manage. Settings:
  - Smoobu > Calendar > 2699998: re-create the block from 15 Dec, except the booked 28 Dec-5 Jan.
  - Airbnb 1414703602412646285 > Calendar: close from 15 Dec.
- **Continuing:** update `policy.handbacks.P12`.

### 5. t-p04-doublebook, day 42: yes, 1455 still sells booked nights

Wide searches, search guests 2, 07:09:24Z-07:10:02Z:

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **11-14 Dec (11-12 Dec in-house)** | **booked 11-12**, 13 open | **£649.40** | not offered |
| **16-19 Dec** | **booked** | **£594.06** | not offered |
| **2-5 Jan** | **booked** | **£599.41** | not offered |
| **2-4 Jan** | **booked** | **£451.77** | not offered |
| 13-16 Dec | open £475 (min 2; was £454) | £574.17 | **£363.37** (0.765, folded) |
| 20-23 Dec | open £513 | not offered | £392.44 (0.9 + Last-minute -£69.26) |
| 4-7 Jan | open £479 | £561.16 | £366.43 (0.9 + Last-minute -£64.67) |

- The 1455 card prices are identical to yesterday on 16-19 Dec, 2-5 Jan and 2-4 Jan: the listing is static, not synced.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 11-12 Dec (in-house), 16-19 Dec and 2-4 Jan now. Then block everything, or unlist it and map it to 3562176.

### 6. Booking.com since 24 Oct, and the +15% check

Mapped flats; the P04 20-23 Nov triplicate is counted once; room incl. VAT; from `reservations.csv` 11 Dec (`ch11s/bk24.py`, which reproduces 10 Dec).

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| **11 Dec, continuing** | **34, £26,919.51** | **18, £14,913.91** | **16, £12,005.60 (44.6% of £)** |
| **11 Dec, handback-aware** | **33, £25,066.44** | **17, £13,060.84** | **16, £12,005.60 (47.9% of £)** |
| Memo: + Scott Ellis (unmapped) | +1 new (3-24 Jan, £3,828.68), +1 earlier cancelled (30 Dec-4 Jan, £2,238.40) | - | - |

- Unchanged for mapped flats. No mapped Booking.com booking was made, changed (in amount) or cancelled.
- **t-bcom-markup-2511: still 0 of 5** (WAF 07:08:47Z). For a screenshot, Standard should be:
  - P06 13 Dec ceil(£335 x 1.15) = **£386**; P06 25 Dec ceil(£411 x 1.15) = **£473**;
  - P12 25 Dec ceil(£280 x 1.15) = £322; Scott Ellis 30 Dec ceil(£754 x 1.15) = £868.
- The Scott Ellis 3-24 Jan stay is the first evidence for the markup on that flat. It fits **Standard = Smoobu x 1.15** with a 0.585 stack (§1, estimate). Without the markup there is no clean fit. This is not a displayed-price check.

### 7. Airbnb monitoring: bookings made in the last 14 days vs the 14 before

Smoobu `reservations.csv`, channel Airbnb, by booked_on, mapped refs. Last 14 = 27 Nov-10 Dec; prior 14 = 13-26 Nov. Paid = basePrice (room, before cleaning and commission). Unmapped flats come from Smoobu API reads (`created_from` 13 Nov). The unsynced P04 1455 listing is not in Smoobu: NOT CHECKED.

| Ref | Last 14: bookings / nights / £ / £ per night | Prior 14: bookings / nights / £ / £ per night (+ since cancelled) |
|---|---|---|
| P04 | 3 / 10 / £1,161.26 / **£116.13** | 3 / 14 / £1,820.48 / £130.03 (+1 cancelled, 3 n, £338.12) |
| P05 | 2 / 14 / £3,404.88 / £243.21 | 0 (+1 cancelled, 4 n, £1,219.98) |
| P06 (policy block) | 2 / 12 / £3,033.60 / £252.80 | 3 / 11 / £2,291.68 / £208.33 |
| P13 | 0 | 1 / 3 / £468.94 / £156.31 |
| P20 | 1 / 7 / £975.36 / **£139.34** | 3 / 11 / £2,944.33 / £267.67 (+1 cancelled, 1 n, £343.33) |
| **Portfolio (mapped)** | **8 / 43 / £8,575.10 / £199.42** | **10 / 39 / £7,525.43 / £192.96** (+3 cancelled, 8 n, £1,901.43) |
| Scott Ellis 3588993 (Airbnb) | 1 / 3 / £1,180.80 / £393.60 | 1 / 5 / £1,481.76 / £296.35 |
| Eagle Wharf 13+19 (Airbnb) | 4 / 26 / £4,102.20 / £157.78 | 0 |

- The window rolled one day. P20's 26 Nov booking (5-6 Dec, £426.00) moved into the prior window. No Airbnb booking was made on 9 or 10 Dec (latest mapped booked_on 8 Dec).
- Mapped portfolio: bookings -2, nights +10%, £/night +3.3%. **P20 £/night -48%** (£267.67 -> £139.34; its only recent booking, 31 Jan-7 Feb, fits the 0.650 stack). **P04 -11%.**
- Scott Ellis's only booking in the last 14 days is the Booking.com 3-24 Jan stay (£182.32/n incl. VAT), not Airbnb.

### 8. EW19 NYE, P20 26 Dec, P20 capacity, P13 Monthly

**EW19 NYE** (listing 1831296715867275872; search guests 2; 07:08:34Z-07:08:36Z). EW13 is booked and not offered on both stays (correct).
- 31 Dec is now **£321** (was 317).
- **30 Dec-3 Jan:** Smoobu **£1,125** -> room after Special offer **£810.00** (0.72), **-£315.00**.
- 31 Dec-4 Jan: £1,013 -> £729.36 (-£283.64).
- New: **18-21 Dec (3 n) is now offered on both** EW13 (£474.48 vs £659) and EW19 (£504.72 vs £701), at 0.72. This follows Reyhan's 10 Dec 18:39Z min-stay 3 DSOs (EW13 15-23 Dec, EW19 13-19 Dec).
- 18-22 Dec: EW13 £852 -> £613.44; EW19 £906 -> £652.32.
- Setting: Airbnb listings 1831296715867275872 / 1830618525454456201 > Discounts > New listing promotion.

**P20 26 Dec single night (Smoobu £556, min 1; was £562):**
- Airbnb offers it at **£425.34** room: £500.40 (0.9) minus Last-minute -£75.06 shown = 0.765. Card £650.40 incl. £150 cleaning; search guests 2, 07:09:01Z.
- Booking.com: NOT CHECKED.

**P20 capacity, day 23: not changed.**
- 26-27 Dec at 6 search guests is still offered (07:09:03Z): line £690.40 = £500.40 + **£40 extra guest** + £150 cleaning; after Last-minute £615.34.
- Policy says max guests 4. Setting: Airbnb listing 1791529331262420081 > Guests 4 (Corentin: confirm or revert).

**P13 3064856 Monthly 25% vs policy 20%** (3-31 Jan, 28 n, search guests 4, 07:09:15Z):
- **3064856:** Smoobu £4,871 (was £4,932). Expected (-20%) £3,896.80. Host side (-25%) £3,653.25, so **-£243.55 (-6.25%)**. The guest pays £3,535.35 after Airbnb's own monthly savings line (-£117.90).
- **3090701:** £5,076 -> £4,060.80 host side (-20%, OK).
- The 3064856 card was found in the tight search only (wide 167 cards 07:10:35Z: not found).
- Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
- P13 3-10 Jan (7 n): both listings 0.765 (hidden 0.9 + Weekly 15%); -10.0% vs policy on each (£836.13 vs £929.05; £1,072.51 vs £1,191.70).

### 9. New PriceLabs edits since yesterday's run: confirm or revert

`get_user_logs` 10-11 Dec: **9 entries, all Reyhan's, 10 Dec 18:35:15Z-18:39:44Z**. They explain the 18:35-18:40Z daytime pushes (P12, P13 x2, P06, EW13, EW19; P05 has no log entry). There is nothing on 11 Dec. Corentin's direction is to cut PriceLabs discounts, so they go to Corentin as **confirm or revert** (PriceLabs > listing > Date Specific Overrides):
- **P12 2699998 + Vrbo copy: 10-20 Dec -2% min 3.** 15-20 Dec are post-handback nights (§4).
- **P13 3064856 (+3090701 and Vrbo copy): 13-18 Dec -2% min 2.** This replaces the 9 Dec +1%.
- **P06 3288517: 12-13 Dec +10%; 14-16 Dec +10% min 2.** P06 is a policy block.
- **EW13 3593000: 15-23 Dec min 3; EW19 3593001: 13-19 Dec min 3** (fixed, no price). This answers the brief's "who changed 18-19 Dec min stay 4->3".

### 10. Discount stacking seen (11 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead under 28 days | hidden 0.9 + Last-minute 15% (shown or folded) | **0.765** (P04 1657, P06, P12, P20) |
| Airbnb, lead 28 | hidden 0.9 + Last-minute 5% (visible on P12 and P20 today) | 0.852-0.854 |
| Airbnb, lead to 57 days | hidden 0.9 | **0.900** (P05, P12) |
| Airbnb, lead 58+ | no hidden 0.9; Early booking 5% / 10% | 0.9485 / 0.898 (P12) |
| Airbnb P13, 7 n | hidden 0.9 + Weekly 15% | 0.765 (both listings) |
| Airbnb P13, 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb monthly savings | 0.750 / 0.800 host side |
| Airbnb Scott Ellis, Eagle Wharf 13/19 | hidden 0.9 + Special offer 20% | **0.720** |
| Airbnb paid (P05 x3, P20, P06) | hidden 0.9 + Weekly 15% + off-card 0.85 | 0.650 (carried) |
| **Booking.com paid, Scott Ellis 3-24 Jan (new)** | Standard (+15%) x Weekly 15% x promotions about 31% (estimate fit 0.85 x 0.9 x 0.9 x 0.85) | **0.585 of Standard / 0.674 of Smoobu** |
| Booking.com paid, P06 17-24 Dec | Weekly plan 15% + stacked promotions 25% | 0.638 of Standard / 0.734 of Smoobu (carried) |
| Booking.com, all flats (displayed) | Mobile / Genius / Last Minute / Weekly or NR plans (policy) | NOT CHECKED live (WAF) |

### 11. Parity table

Columns:
- **Expected** = Smoobu x policy (Airbnb 0%; Booking.com +15% ceil per night; weekly 15% at 7+, monthly 20% at 28+).
- **Displayed** = room after visible discounts, before taxes, cleaning excluded unless stated.
- **Search guests** is a search parameter. Each Airbnb row's source is `ch11/air/<tag>.json` and the matching 11 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **Scott Ellis 3588993** | Booking.com (paid) | **3-24 Jan, 21 n** | - | £5,679 (10 Dec) | £5,559.00 (Weekly plan of ceil x1.15) | £3,828.68 incl. VAT (£182.32/n) | **-31.1%** | FLAG (stacked promotions, size only) | Smoobu mod 07:05:08Z; PriceLabs raw 10 Dec 00:36:17Z |
| **Scott Ellis 3588993** | Airbnb | 13-16 Dec / **29 Dec-2 Jan** / **29 Dec-3 Jan** / **30 Dec-3 Jan** | 4 | £980 / £2,983 / £3,523 / £2,743 | same | £705.60 / **£2,147.76** / **£2,536.56** / **£1,974.96** | -28.0% each | FLAG | se_t1316dec 07:08:38Z ... se_t3003jan 07:08:43Z |
| Scott Ellis | Airbnb | 31 Dec-3 Jan / 7-10 Jan / 24-27 Jan | 4 | min 4 / booked / min 4 | not for sale | not offered | n/a | OK | se_t3103jan, se_t0710jan, se_t2427jan |
| P06 | Airbnb | 12-16 / 14-16 / 25-27 Dec | 2 | £1,349 / £632 / £919 | same | £1,031.98 / £483.48 / £703.03 | -23.5% each | FLAG (policy block, numbers only) | p06t_1216dec 07:07:06Z, p06w_1416dec 07:11:18Z, p06t_2527dec 07:07:41Z |
| P06 | Airbnb | **24-27 Dec** | 2 | £1,306 (open, min 3) | for sale | **not found** (tight + wide) | n/a | FLAG (closed on Airbnb? cause NOT CHECKED) | p06t_2427dec 07:07:30Z, p06w_2427dec 07:11:47Z |
| P06 | Airbnb | 13-16 / 17-20 Dec | 2 | min 4 / booked | not for sale | not offered | n/a | OK | p06t_1316dec, p06t_1720dec |
| P06 | Booking.com | 13 Dec / 25 Dec | - | £335 / £411 | £386 / £473 Standard | NOT CHECKED: AWS WAF 07:08:47Z | - | - | ch11/bk/search.html |
| P12 | Airbnb | 15-18 / 20-23 / 23-26 / **24-27** / 26-28 Dec | 2 | £720 / £768 / £806 / £846 / £610 | same (post-handback) | £550.79 / £587.52 / £616.58 / **£647.18** / £466.64 | -23.5% each | FLAG (+ post-handback) | p12t_1518dec 07:07:58Z ... p12t_2628dec 07:08:06Z |
| P12 | Airbnb | 8-11 Jan (28) | 2 | £628 | same | £536.17 | -14.6% | FLAG | p12t_0811jan 07:08:07Z |
| P12 | Airbnb | 5-8 / 6-9 Feb (56/57) | 2 | £646 / £641 | same | £581.40 / £576.90 | -10.0% each | FLAG | p12t_0508feb, p12t_0609feb |
| P12 | Airbnb | 7-10 / 8-11 Feb (58/59) | 2 | £646 / £659 | same | £612.70 / £591.95 | -5.2% / -10.2% (Early booking, visible) | OK (visible) | p12t_0710feb, p12t_0811feb 07:08:22Z |
| **EW19** | Airbnb | **30 Dec-3 Jan** / 31 Dec-4 Jan | 2 | £1,125 / £1,013 | same | **£810.00** / £729.36 | -28.0% each | FLAG | ews_3003jan 07:08:34Z, ews_3104jan |
| EW13 / EW19 | Airbnb | 18-21 Dec (new, min 3) / 18-22 Dec | 2 | £659 / £701; £852 / £906 | same | £474.48 / £504.72; £613.44 / £652.32 | -28.0% each | FLAG | ews_1821dec 07:08:26Z, ews_1822dec |
| EW13 | Airbnb | 30 Dec-3 Jan / 31 Dec-4 Jan | 2 | booked | not for sale | not offered | n/a | OK | ews_3003jan, ews_3104jan |
| P20 | Airbnb | 14-18 Dec / **26-27 Dec** / 8-11 Jan (28) | 2 | £1,138 / £556 / £637 | same | £870.56 / **£425.34** / £542.92 | -23.5% / -23.5% / -14.8% | FLAG | p20t_1418dec 07:08:55Z, p20t_2627dec 07:09:01Z, p20t_0811jan |
| P20 | Airbnb | 26-27 Dec | **6** | £556 | not for sale (max 4) | £465.34 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:09:03Z |
| P13 3064856 / 3090701 | Airbnb | 3-10 Jan, 7 n | 4 | £1,093 / £1,402 | £929.05 / £1,191.70 | £836.13 / £1,072.51 | -10.0% each | FLAG | p13t_0310jan 07:09:19Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £4,871 | £3,896.80 (monthly 20%) | £3,653.25 host side (£3,535.35 after the Airbnb line) | **-6.25% (-£243.55)** | **FLAG** | p13t_0331jan 07:09:15Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £5,076 | £4,060.80 | £4,060.80 host side (£3,930.27 after the Airbnb line) | 0.0% | OK | p13t_0331jan, p13w_0331jan 07:10:35Z |
| P05 | Airbnb | 21-24 Jan (41) | 6 | £1,288 | same | £1,159.20 | -10.0% | FLAG | p05t_2124jan 07:09:22Z |
| P04 1657 | Airbnb | 13-16 / 20-23 Dec; 4-7 Jan | 2 | £475 / £513 / £479 | same | £363.37 / £392.44 / £366.43 | -23.5% each | FLAG | p04_1316dec 07:09:49Z, p04_2023dec, p04_0407jan |
| **P04 unsynced 1455** | Airbnb | **11-14 / 16-19 Dec; 2-5 / 2-4 Jan** | 2 | **booked** | not for sale | **£649.40 / £594.06 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1114dec 07:09:24Z ... p04_0204jan 07:09:43Z |
| P04 1455 | Airbnb | 13-16 Dec; 4-7 Jan | 2 | open £475 / £479 | n/a (unsynced) | £574.17 / £561.16 incl. cleaning | n/a | FLAG (unsynced) | p04_1316dec, p04_0407jan |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:08:47Z | - | - | ch11/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:
- Scott Ellis 29 Dec-3 Jan **£986.44**, 29 Dec-2 Jan **£835.24** and 30 Dec-3 Jan £768.04 (all up about £180 on yesterday because the NYE prices rose);
- P06 12-16 Dec £317.02 (policy block);
- **EW19 NYE 30 Dec-3 Jan £315.00**;
- Scott Ellis 13-16 Dec £274.40;
- P20 14-18 Dec £267.44;
- P13 3064856 28 n monthly excess £243.55.

**Realised today:** Scott Ellis Booking.com 3-24 Jan, **-£1,730.32 vs the expected Weekly plan** (-£1,850.32 vs Smoobu). That is stacked promotions under policy; size reported only.

### 12. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30` (VAT-corrected)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.854 / 0.765 / 0.720 | £90.00 / £85.40 / £76.50 / £72.00 | £76.05 / £72.16 / £64.64 / £60.84 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |
| **Scott Ellis Booking.com 3-24 Jan (paid, incl. VAT, new)** | **£67.42** | **£57.31 (15.0%)** |
| P06 Airbnb 27 Dec-4 Jan (paid, 8 Dec Smoobu basis) | £54.31 | £45.89 (15.5%), still the lowest seen |
| P20 Airbnb 31 Jan-7 Feb (paid) | £65.02 | £54.95 (15.5%) |
| P06 Booking.com 17-24 Dec (paid, incl. VAT) | £73.38 | £60.17 (18.0%) |

- The pack's `channel_economics.warnings` is empty, and the model ordering holds (Vrbo > Booking.com > Direct > Airbnb net).
- **Booking.com must net at least what Airbnb nets: met by the model** (£97.75 vs £84.50) and by both paid Booking.com stays (£57.31 and £60.17) against the paid Airbnb stacks (£45.89-£54.95).
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo and Agoda unreachable; no direct URL).

**`rate_leak_next_30` (kpi_pack 11 Dec, per property), VAT note applied**
- Booking.com nights are multiplied by 1.2, because PriceLabs `booked_adr` is ex-VAT for Booking.com.
- Blank-ref nights (Scott Ellis, Eagle Wharf; **34 n**, was 31; the new Scott Ellis stay adds 3-9 Jan) are dropped.
- `ch11s/vat11.py` reproduces the pack unadjusted.
- **Caveat: the expected side is PriceLabs `booked_price`, and it rolls forward on booked nights.** Overnight it changed on 99 of 130 nights booked on both days; on 50 of them it now equals yesterday's PriceLabs price. For Scott Ellis 3-23 Jan, today's `booked_price` (£5,679) equals the 10 Dec price only because the stay was booked yesterday; from tomorrow it will drift. Read these as "paid vs a recent price", not as the leak at booking.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -32.8% (13 n) | -32.8% | all Airbnb |
| P05 | -4.3% (16 n) | -4.3% | all Airbnb |
| **P06** | -49.6% (13 n) | **-45.5%** | Airbnb 7 n -53.5%; Booking.com 6 n -31.3%; policy block (numbers only) |
| **P11** | -31.8% (12 n) | **-18.2%** | all Booking.com. Includes 12-13 Dec at the £100.56 average (9-14 Dec total unchanged since 9 Dec) |
| P12 (handback-aware, the pack) | -45.9% (2 n: 12-13 Dec) | **-35.0%** | |
| P12 (continuing) | -40.0% (11 n) | -28.0% | |
| P13 | -30.9% (4 n) | **-17.1%** | all Booking.com |
| P20 | -34.8% (14 n) | -34.8% | all Airbnb |
| Memo: Scott Ellis 3-9 Jan (not in pack) | -45.0% ex VAT | about -34% incl. VAT | Booking.com 21 n stay (§1) |

### 13. Fees and min stay

**Fees**
- Cards reconcile with cleaning P04 £142, P05 £195, P06 £129, the rest £150 (P12 2-night assumed £125). P20 adds £40 at 6 search guests.
- Commission: Scott Ellis Booking.com **15.0%** (new; no booster); P11 18.0% (booster, policy); P06 Booking.com 18.0% (booster on P06 NOT CHECKED: ask); Airbnb 15.5%.
- 1455 cleaning and Booking.com displayed fees: NOT CHECKED.

**Min stay** (Smoobu today vs cards)
- **P04: min 2 on 13-15 Dec** (Reyhan DSO 8 Dec) still breaks the policy min-3 rule (confirm or revert, carried). 2-night stays not tested.
- P06: 12-13 Dec min 4 (13-16 Dec correctly not offered); 14-16 Dec min 2 (offered); 24 Dec min 3 (**24-27 Dec not found**, §3); 25-26 Dec min 2.
- Scott Ellis: 29-31 Dec min 4 and 24 Jan min 4. Cards are consistent (31 Dec-3 Jan and 24-27 Jan not offered).
- **EW13/EW19 18-19 Dec min 4 -> 3** (Reyhan 10 Dec 18:39Z). The 18-21 Dec 3-night stay is now offered on both.
- P20: 26 Dec min 1, and the single night is offered. P12: 26 Dec min 2 (26-28 Dec offered).
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 + off-card 0.85 (a-airbnb-rules), day 43: £4,950.44 confirmed / £6,218.23 including estimates.**
   - Unchanged: the new Scott Ellis stay is Booking.com, so these layers do not apply to it.
   - The cut-off holds at lead 57 yes / 58 no. The lead-28 Last-minute 5% is now visible on both P12 and P20.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment (incl. 3288517, 3547481, 3588993, 3593000/3593001) > Default pricing rules. Look for an ~8-week (57-day) rule and the 15% rule behind the off-card 0.85. Keep the visible discounts.
2. **High (new, realised): Scott Ellis Booking.com 3-24 Jan, 21 n, £3,828.68 room incl. VAT (£182.32/n)**, booked 10 Dec 09:45.
   - That is 0.674 of the Smoobu/PriceLabs price in force (£5,679), and -£1,730.32 (-31.1%) vs the expected Weekly plan.
   - Estimate fit: Weekly 15% + about 31% of stacked promotions (0.9 x 0.9 x 0.85). Commission 15.0%.
   - Policy treats stacking as explained (size only). But Scott Ellis's promotions are not documented in policy.
   - Ask Corentin: Booking.com extranet (Scott Ellis) > Promotions. Which deals applied to this 21-night stay, and are they meant to stack with the Weekly plan?
   - The engine then raised the remaining nights 25-33%.
3. **Critical (Corentin, today): P12 still sold past the handback on Airbnb, day 8.**
   - Every stay from 15 Dec is offered at 0.765, incl. 24-27 Dec £647.18 (25 Dec £280).
   - Reyhan added a fourth edit touching those nights (10-20 Dec -2%).
   - Decide: **handed back** (Smoobu > Calendar > 2699998: re-block from 15 Dec except 28 Dec-5 Jan; Airbnb 1414703602412646285 > Calendar: close) or **continuing** (update `policy.handbacks.P12`).
4. **Critical: unsynced 1455 still sells booked nights, day 42.**
   - 11-14 Dec at £649.40 (guest in house), 16-19 Dec £594.06, 2-5 Jan £599.41, 2-4 Jan £451.77. Prices are unchanged, so the listing is static.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar.
5. **High: Scott Ellis Special offer 20%, day 20, now on higher NYE prices.**
   - 29 Dec-3 Jan sells at £2,536.56 (-£986.44); 29 Dec-2 Jan £2,147.76 (-£835.24); 30 Dec-3 Jan £1,974.96 (-£768.04).
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
6. **High: P06 open nights at 0.765 on Airbnb** (12-16 Dec £1,031.98 vs £1,349; 25-27 Dec £703.03 vs £919).
   - New: **24-27 Dec is no longer found** although Smoobu shows 24 Dec open. Check Airbnb 1671691529957957272 > Calendar.
   - The policy block is in place, so Corentin: confirm or revert (incl. Reyhan's 10 Dec +10% DSOs).
7. **High: EW19 NYE 30 Dec-3 Jan £810.00 room** (Smoobu £1,125, 31 Dec now 321; -£315.00 at 0.72).
   - EW 18-21 Dec now offered at 0.72 after the min-3 DSOs.
   - Setting: Airbnb listing 1831296715867275872 > Discounts > New listing promotion.
8. **High: P13 3064856 Monthly 25% vs policy 20%: -£243.55** on 3-31 Jan. Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
9. **High: Reyhan's 10 Dec 18:35-18:39Z DSOs** to Corentin as confirm or revert (PriceLabs > DSO):
   - P12 10-20 Dec -2%;
   - P13 13-18 Dec -2% min 2;
   - P06 12-16 Dec +10% / min 2;
   - EW13/EW19 min 3;
   - plus the 9 Dec January -5% set and the carried P04 min 2.
10. **High: t-bcom-markup-2511 still 0 of 5** (WAF). Booking.com since 24 Oct: **34 / 18 / 16 continuing; 33 / 17 / 16 handback-aware**, unchanged for mapped flats. Scott Ellis's paid stay fits the +15% markup (estimate).
11. **Medium: Airbnb paid £/night (last 14 vs prior 14)**: P20 -48% (£267.67 -> £139.34); P04 -11%. Mapped portfolio +3.3% £/night, nights +10%, bookings 10 -> 8. No Airbnb booking was made on 9-10 Dec.
12. **Medium: P20 capacity 6, day 23** (+£40 at 6 search guests). Setting: Airbnb listing 1791529331262420081 > Guests 4 (confirm or revert).

Data gaps:
1. Booking.com live (Standard vs Smoobu, derived plans, P06 / P12 open nights and promotions, P06 Visibility Booster, plan minimums, same-date ordering, the +15% check): NOT CHECKED (AWS WAF 07:08:47Z, not circumvented).
2. Which Booking.com promotions made up the Scott Ellis 3-24 Jan stack (0.585 of Standard): NOT CHECKED. The breakdown is an estimate fit.
3. Vrbo (proxy 403), Agoda (not tried), Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are unconfirmed defaults.
4. Why P06 24-27 Dec is not found on Airbnb while Smoobu has 24 Dec open: NOT CHECKED.
5. PriceLabs `booked_price` rolls forward (99 of 130 booked nights moved overnight). It cannot serve as the booking-time price; `rate_leak_next_30` is "paid vs a recent price".
6. Airbnb guest breakdowns (P06, P20, P05) and the Smoobu Default pricing rules screen: NOT CHECKED.
7. Airbnb monitoring excludes the unsynced 1455 listing. Scott Ellis / Eagle Wharf come from Smoobu API reads, not `reservations.csv`.
