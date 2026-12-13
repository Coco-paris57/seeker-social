## Channel parity

Run date D = 2026-12-13 (Sunday, GMT). I read `data/policy.json` first (unchanged since 18 Nov) and do not re-raise what it settles: 15% weekly / 20% monthly stay discounts; Booking.com promotion stacking (size only) and the Visibility Booster; the +15% Booking.com markup and derived rate plans; P13 = one flat; P02/P03/P06/P07 blocks; P14 setup. P06 (policy block) and P12 (handback, last night 13 Dec) are reported as numbers only.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 13 Dec-28 Feb, fetched **2026-12-13T07:06:19Z** (`ch13/smoobu_rates13.json`), compared with 12 Dec 07:05:51Z.
- **Smoobu GET `/api/reservations`** (amounts, dates, types only; no guest fields): `modifiedFrom` 12 Dec with cancellations + `/price-elements` (07:06:20Z): **one record only, the EW13 17-20 Dec Airbnb stay, unchanged since 12 Dec 04:22:37**. `created_from` 14 Nov for 3588993 / 3593000 / 3593001: the same 9 records as yesterday, none added or changed.
- `reservations.csv` 13 Dec: latest mapped Airbnb and Booking.com `booked_on` is still **8 Dec**.
- **PriceLabs** (one call): `get_user_logs` (listing, 12-13 Dec) = **9 entries, all Reyhan's, 13 Dec 01:31:36Z-01:44:02Z** (§9). **No entry at all on 12 Dec**, so the 12 Dec 08:01Z SEG/EW19 push and the 13 Dec 06:45Z P12/P13 pushes have no author in the log. Raw price files of 12 and 13 Dec.
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), **07:07:21Z-07:13:13Z**, 59 searches (45 tight, 14 wide), one JSON per search in `ch13/air/*.json` (URL, dates, search guests, timestamp). "Room" = first price line minus cleaning, before taxes. Cleaning: P04 £142 (3+ n) / **£129 (2 n, derived today)**, P05 £195, P06 £129, P12 2-night £125, others £150 (Scott Ellis: see §2d).
- **`channel_checks.csv`**: copied forward from 12 Dec and **appended 55 Airbnb rows** under `flock .channel_checks.csv.lock`. Caveat: the P04 2-night rows (13-15, 22-24 Dec) assume £142 cleaning and the Scott Ellis rows £150; the corrected figures are in this section.
- **Booking.com live: NOT CHECKED.** One plain search (Marylebone, 14-16 Dec, search guests 2) at **07:07:34Z** returned HTTP 202 with an AWS WAF challenge (`ch13/bk/search.html`, 8,859 bytes). Not circumvented.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403, vrbo.com/12037367, 07:13:35Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
- **Defaults not confirmed:** Booking.com +15% and Airbnb 0% are policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still defaults Corentin has not confirmed.**

(Scratch: `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/ch13/` and scripts in `.../ch13s/`.)

### 1. Hidden Airbnb layers (a-airbnb-rules), day 45: no new Airbnb booking

- No Airbnb booking was made, changed or cancelled since yesterday's run (Smoobu `modifiedFrom` 12 Dec and `created_from` scan above; `reservations.csv` latest Airbnb `booked_on` 8 Dec). The fourth quiet day on mapped flats; the last Airbnb booking anywhere is EW13 17-20 Dec (created 12 Dec 02:44, 0.72 x Smoobu).
- **Total unchanged: £5,003.56 confirmed / £6,271.35 including estimates.**

**Cut-off: still lead 57 yes / 58 no** (P12, search guests 2, 07:08:32Z-07:08:44Z):

| Check-in (lead) | Room / Smoobu before visible lines | Visible line | Effective |
|---|---|---|---|
| 7 Feb (56) | 0.900 (£568.80 / £632) | none | 0.900 |
| **8 Feb (57)** | **0.900** (£567.90 / £631) | none | 0.900 |
| **9 Feb (58)** | **1.000** (£635.00 / £635) | Early booking -£32.10 (5.1%) | 0.949 |
| 10 Feb (59) | 1.000 (£665.00 / £665) | Early booking -£68.10 (10.2%) | 0.898 |

**Other layer observations**
- **Lead 28:** P12 10-13 Jan 0.854 and P20 10-13 Jan 0.857 (Last-minute folded). **New, lead 27:** P12 9-12 Jan shows hidden 0.9 then a visible Last-minute **-£57.24 (10.1%)** = 0.809; P20 9-12 Jan 0.810 (folded). Yesterday lead 28 showed 5%. So the last-minute layer steps 5% (28) / 10% (27) / 15% (26 and under).
- **Lead 0 again skips the hidden 0.9:** P04 1657 13-16 Dec = 0.850 x Smoobu, 13-15 Dec = 0.850 (no visible line). Same as P06 yesterday.
- **P05 at lead 60+ (new observation):** 11-15 Feb and 14-18 Feb price at 1.000 x Smoobu with a visible **Early booking 12%** (P12 shows 5%/10% at 58/59). Visible, so not a hidden layer.

### 2. Scott Ellis (3588993)

**a) Special offer 20% (day 22) on Reyhan's NYE premiums: still 0.72**

Search guests 4 (07:09:04Z-07:09:14Z); 17-20 Dec and 1-3 Jan repeated at search guests 2 (07:13:13Z), identical.

| Stay | Smoobu 13 Dec (12 Dec) | Room after Special offer (see 2d) | x Smoobu | Gap vs Smoobu |
|---|---|---|---|---|
| 17-20 Dec | £1,381 (£1,366) | £994.32 | 0.720 | -£386.68 |
| **29 Dec-2 Jan** | **£3,395** (£3,352) | **£2,444.40** | 0.720 | **-£950.60** |
| **29 Dec-3 Jan** (5 n) | **£3,936** (£3,892) | **£2,833.92** | 0.720 | **-£1,102.08** |
| **30 Dec-3 Jan** | **£3,036** (£2,998) | **£2,185.92** | 0.720 | **-£850.08** |
| 1-3 Jan (min 2) | £1,230 (£1,201) | £885.60 | 0.720 | -£344.40 |
| 31 Dec-3 Jan | £2,169 | not offered (31 Dec min 4: correct) | - | OK |
| 24-27 Jan | £939 | not offered (24 Jan min 4: correct) | - | OK |

- NYE list prices 900 / 867 / 939 (29-31 Dec) carry Reyhan's 11 Dec +20% / +30% DSOs. 1.20 x 0.72 = 0.864 and 1.30 x 0.72 = 0.936 of the pre-DSO price (estimate): the guest still pays 6-14% below PriceLabs' own pre-DSO NYE price.
- Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion / Special offer. Corentin: end or keep (day 22).

**b) 13-16 Dec block: still closed on Airbnb.** 13-16 and 14-17 Dec are not offered (tight 07:09:00Z/07:09:02Z; wide 07:11:59Z, 232 cards). Smoobu 13-16 Dec unavailable. Who set it (11 Dec 20:24 Smoobu) is still NOT CHECKED.

**c) t-seg-bcom-1112 (Booking.com 3-24 Jan, 21 n): promotions still NOT CHECKED.** Nothing more is readable without bypassing the WAF: Booking.com search 07:07:34Z = WAF challenge; the extranet needs a login; Smoobu `/price-elements` holds only Base £3,828.68, Commission £596.80, Cleaning £150, VAT £638.11, no promotion names. Smoobu figures: room £3,828.68 incl. VAT, £150 cleaning, total £3,978.68, **£182.32/n**; 0.674 of the £5,679 in force at booking; -£1,730.32 (-31.1%) vs the Weekly plan (£5,559.00); commission 15.0%. PriceLabs `booked_price` for 3-23 Jan now £7,087 (12 Dec £7,084; 11 Dec £5,383) - it rolls forward, so I keep measuring against the price at booking. Ask Corentin: Booking.com extranet (Scott Ellis) > Promotions.

**d) New: +£15 per stay on the Scott Ellis card.** Every Scott Ellis card today has a nightly line exactly **£15 per stay above** 0.9 x Smoobu + £150 (17-20 Dec £1,407.90 vs £1,392.90; 1-3 Jan £1,272.00 vs £1,257.00; 29 Dec-2 Jan £3,220.50 vs £3,205.50), at search guests 4 and 2 alike, while the Special offer is exactly 20% of 0.9 x Smoobu. Yesterday the line was exactly 0.9 x Smoobu + £150. So it is a per-stay charge (most likely the cleaning fee moved £150 -> £165; an extra-guest fee is ruled out by the 2-guest search). Which setting: NOT CHECKED. Smoobu's Booking.com stay carries £150. EW13/EW19 cards still reconcile with £150.

### 3. P05 base 550 -> 580 and P06 open nights

**P05 (Reyhan, base 550 -> 580, 13 Dec 01:31:36Z, source "reviewPrices"): the Airbnb cards moved with Smoobu** (listing 1618929775762183214, search guests 6):

| Stay (lead) | Smoobu 12 Dec -> 13 Dec | Card room | Visible line | Effective |
|---|---|---|---|---|
| 4-7 Jan (22) | £1,253 -> £1,180 (-5.8%) | £902.69 | none (folded) | 0.765 |
| **21-24 Jan (39)** | **£1,287 -> £1,354 (+5.2%)** | **£1,218.60 (was £1,158.30, +£60.30)** | none | 0.900 (tight 07:09:54Z, wide 07:12:54Z) |
| 25-28 Jan (43) | £1,190 -> £1,262 (+6.1%) | £1,135.80 | none | 0.900 |
| 11-15 Feb (60) | £1,747 -> £1,849 (+5.8%) | £1,849.00 | Early booking -£221.88 (12%) | 0.880 |
| 14-18 Feb (63) | -> £1,811 | £1,811.00 | Early booking -£217.32 (12%) | 0.880 |

The card tracks today's Smoobu exactly, so the late-January/February rise reaches Airbnb; early January (4-11 Jan) fell. Smoobu = PriceLabs `price` on all of them (PriceLabs `user_price` is a lagging field: 21-24 Jan 1,287).

**P06 Marylebone (policy block, numbers only)** - listing 1671691529957957272, search guests 2:
- **13-15 Dec now synced:** Smoobu 13/14/15 Dec = **311 / 290 / 299** = PriceLabs `price` (14-15 Dec). The card prices from these: 14-16 Dec room £530.10 = 0.9 x £589; 15-17 Dec £536.40 = 0.9 x £596. Yesterday's £43 gap to PriceLabs is gone. (13 Dec cannot be sold: 13-16 not offered, min 4, correct; 17 Dec closed.)
- **24-26 Dec (379 / 406 / 410):** 24-27 Dec room £1,075.50 = 0.9 x £1,195, Last-minute -£161.33, **£914.17 (0.765, gap -£280.83; was £859.85 on £1,124)**, tight 07:07:46Z and wide 07:10:51Z. 25-27 Dec £624.24 (0.765 of £816). 24-26 Dec not offered (24 Dec min 3: correct). Per night at 0.765: 24 Dec £289.94, **25 Dec £310.59**, 26 Dec £313.65.
- 14-16 Dec £450.58 (0.765 of £589), 15-17 Dec £455.93 (0.765 of £596).
- Reyhan added P06 DSOs +5% on 12-13 Dec and +5% min 2 on 14-16 Dec (01:32Z). Corentin: confirm or revert, together with the reopening itself (a-p06-reopen-0912, day 5).

### 4. P12 Mile End: Airbnb still sells from 15 Dec (day 10)

Smoobu: 13-14 Dec closed; **15-27 Dec open** (prices cut overnight, 27 Dec 307 -> 259). Airbnb listing 1414703602412646285, search guests 2, 07:08:20Z-07:08:26Z; wide 15-18 Dec 07:11:19Z (177 cards) shows the same card.

| Stay | Smoobu | Room after | x Smoobu |
|---|---|---|---|
| 15-18 Dec | £637 | £487.29 (was £518.66) | 0.765 |
| 20-23 Dec | £676 | £517.13 | 0.765 |
| **24-27 Dec** | £744 | **£569.15** (was £605.88; 25 Dec about £192.78) | 0.765 (folded) |
| 26-28 Dec (2 n) | £514 | £393.20 | 0.765 |
| 9-12 Jan (27) | £630 | £509.76 | 0.809 |

Handback-aware: Airbnb is selling nights we do not manage. Settings: Smoobu > Calendar > 2699998 re-block from 15 Dec except the booked 28 Dec-5 Jan; Airbnb 1414703602412646285 > Calendar close. Continuing: update `policy.handbacks.P12`.

### 5. t-p04-doublebook, day 44: yes, 1455 still sells booked nights; 22-23 Dec min 2 is live

Wide searches, search guests 2, 07:10:01Z-07:10:42Z:

| Stay | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 (room after) |
|---|---|---|---|
| **16-19 Dec** | **booked** | **£594.06** (same as 12 Dec) | not offered |
| **2-5 Jan** | **booked** | **£599.41** (same) | not offered |
| **2-4 Jan** | **booked** | **£451.77** (same) | not offered |
| 13-16 Dec (lead 0) | open £467 (min 2) | £624.75 (was £574.17 at lead 1) | £396.95 (0.850) |
| 13-15 Dec (2 n) | open £313 | £454.75 | £266.05 (0.850, £129 cleaning) |
| **22-24 Dec (2 n)** | **open £340, min 2 (was 3)** | not offered | **£260.09** (0.9 + Last-minute -£45.91 = 0.765; £129 cleaning) |
| 20-23 Dec | open £504 | not offered | £385.55 (0.765) |
| 4-7 Jan | open £434 | £561.16 (same) | £332.00 (0.765) |

- 1455 booked-night prices are identical to yesterday: static, unsynced. Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar: block 16-19 Dec and 2-4 Jan now; then block all or unlist and map to 3562176.
- **P04 22-23 Dec min 2 is Reyhan's DSO (+2%, min 2, 13 Dec 01:35:50Z) and it is live on Airbnb**: a 2-night 22-24 Dec stay is bookable at £260.09 room. This conflicts with the policy rule "never open for less than 3 nights" (Corentin 24 Oct): **confirm or revert**. Same for the 13-15 Dec min 2 (Reyhan 8 Dec, started today; 13-15 Dec bookable at £266.05 on 1657 and £454.75 on 1455).

### 6. Booking.com since 24 Oct, and the +15% check

From `reservations.csv` (mapped flats; P04 20-23 Nov triplicate counted once; room incl. VAT; `ch13s/bk24.py`, which reproduces 12 Dec):

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| **13 Dec, continuing** | **34, £26,919.51** | **18, £14,913.91** | **16, £12,005.60 (44.6% of £)** |
| **13 Dec, handback-aware** | **33, £25,066.44** | **17, £13,060.84** | **16, £12,005.60 (47.9% of £)** |
| Memo: Scott Ellis (unmapped) | 3-24 Jan £3,828.68 confirmed; 30 Dec-4 Jan £2,238.40 cancelled | - | - |

Unchanged (latest Booking.com `booked_on` 8 Dec). **t-bcom-markup-2511: still 0 of 5** (WAF 07:07:34Z). For a screenshot, Standard should be ceil(Smoobu x 1.15): P06 14 Dec **£334**, P06 25 Dec **£467**, P12 25 Dec £290, Scott Ellis 30 Dec **£998**, Scott Ellis 1 Jan £793, P20 26 Dec £587.

### 7. Airbnb monitoring: bookings made in the last 14 days vs the 14 before

Basis: Smoobu `reservations.csv`, channel Airbnb, by `booked_on`, mapped refs. Last 14 = **29 Nov-12 Dec**; prior 14 = **15-28 Nov**. Paid = room before cleaning, extra-guest fees and commission (`ch13s/air14.py`). Scott Ellis and Eagle Wharf from Smoobu API (`created_from` 14 Nov). Unsynced P04 1455: NOT CHECKED.

| Ref | Last 14: bookings / nights / £ / £ per night | Prior 14: bookings / nights / £ / £ per night (+ since cancelled) |
|---|---|---|
| P04 | 2 / 7 / £782.59 / **£111.80** | 3 / 13 / £1,709.56 / £131.50 (+1 cancelled, 3 n, £338.12) |
| P05 | 2 / 14 / £3,404.88 / £243.21 | 0 (+1 cancelled, 4 n, £1,219.98) |
| P06 (policy block) | 1 / 8 / £2,085.00 / £260.62 | 3 / 10 / £2,230.46 / £223.05 |
| P13 | 0 | 1 / 3 / £468.94 / £156.31 |
| P20 | 1 / 7 / £975.36 / **£139.34** | 3 / 11 / £2,944.33 / £267.67 (+1 cancelled, 1 n, £343.33) |
| **Portfolio (mapped)** | **6 / 36 / £7,247.83 / £201.33** | **10 / 37 / £7,353.29 / £198.74** (+3 cancelled, 8 n, £1,901.43) |
| **SEG (Scott Ellis 3588993)** | 1 / 3 / £1,180.80 / £393.60 | 1 / 5 / £1,481.76 / £296.35 |
| **EW (Eagle Wharf 13+19)** | **5 / 29 / £4,580.28 / £157.94** | 0 |

- Window rolled one day: a P04 14 Nov booking left the prior window (4 -> 3 bookings); EW13 17-20 Dec (created 12 Dec, 3 n, £478.08) entered the last window.
- Mapped portfolio: bookings 10 -> 6 (-40%), nights -2.7%, £ -1.4%, £/night +1.3%. **P20 £/night -48%** (£267.67 -> £139.34); **P04 -15%** (£131.50 -> £111.80). No mapped Airbnb booking since 8 Dec.
- SEG: one Airbnb booking each side (+33% £/night); its only booking since 29 Nov is the Booking.com 3-24 Jan stay. EW: 5 vs 0 (new listings), all at 0.72 or 0.765.

### 8. EW13 16 Dec, EW19 NYE, P20, P13

**EW13 16 Dec (Reyhan's DSO): Airbnb shows the £400 price, not PriceLabs' 165.**
- Reyhan, 13 Dec 01:43:16Z-01:44:02Z: +50%, then +80%, then +100%, then **fixed £400, min 1** (four DSO entries; the last stands). Smoobu 16 Dec = **£400, min 1** (was £202, min 3) = PriceLabs `price`. PriceLabs `user_price`/`booked_price` 165 is a lagging field, not what is live.
- Airbnb listing 1830618525454456201 (search guests 2, 07:08:53Z): **16-17 Dec is now bookable**, 1 night x £510.00 (room £360.00 = 0.9 x £400 + £150 cleaning), Special offer -£72.00, **total £438.00; room after £288.00 (0.72)**. The wide control (07:12:28Z, 208 cards) did not return it (tight result only). EW19 16-17 Dec not offered (min 3: correct).
- So the orphan is sold at £288 room, 1.43x yesterday's Smoobu (£202) and about 1.9x EW19's 16 Dec equivalent (0.72 x £211 = £151.92). Whether to price the orphan this high is for the occupancy section; Corentin: confirm or revert.

**EW19 NYE** (listing 1831296715867275872; search guests 2; 07:08:56Z-07:08:58Z): 30/31 Dec list 341 / 370 (12 Dec 350 / 379). 30 Dec-3 Jan Smoobu **£1,201** -> room **£864.72** (0.72, gap -£336.28); 31 Dec-4 Jan £1,027 -> £739.44 (-£287.56). Also 14-17 Dec £443.52 (£616) and 17-20 Dec £498.96 (£693), both 0.72. EW13 not offered on these stays (booked/blocked: correct). 13-16 Dec closed on both twins.

**P20** (listing 1791529331262420081):
- 14-18 Dec £818.54 (0.765 of £1,070; includes Reyhan's -2% DSO on 14-16 Dec, 01:32:41Z). 26-27 Dec (min 1) room £459.00, Last-minute -£68.85, **£390.15** (0.765 of £510). 9-12 Jan £476.54 (0.810); 10-13 Jan £504.85 (0.857).
- **Capacity, day 25: not changed.** 26-27 Dec at 6 search guests is offered (07:09:25Z): line £580.15 = £540.15 + **£40 extra guest**. Policy max 4. Setting: Airbnb listing 1791529331262420081 > Guests 4 (Corentin: confirm or revert).
- Booking.com Standard 26 Dec should be £587: NOT CHECKED.

**P13 3064856 Monthly 25% vs policy 20%** (3-31 Jan, 28 n, search guests 4, 07:09:45Z):
- **3064856:** Smoobu £4,764 (was £4,829). Monthly line **-£1,191.00 (25.0%)** -> host side £3,573.00 vs expected £3,811.20: **-£238.20 (-6.25%)**; guest pays £3,607.59 after Airbnb monthly savings -£115.41.
- **3090701:** £4,662 (was £4,964, the -10% move); Monthly -£932.40 (20.0%) -> £3,729.60, OK; guest £3,759.33.
- Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
- 3-10 Jan (7 n): both 0.765 (hidden 0.9 + Weekly 15%), -10.0% vs policy: £812.40 vs £902.70 (3064856); £849.14 vs £943.50 (3090701).

### 9. New PriceLabs edits since yesterday's run: confirm or revert

`get_user_logs` 12-13 Dec: **9 entries, all Reyhan's, 13 Dec 01:31:36Z-01:44:02Z**:
- **P05 3166592:** base **550 -> 580** (01:31:36Z). Policy records base 550 since 20 Oct. Raises price (with Corentin's direction) but is a base change: **confirm or revert**.
- **P06 3288517:** 12-13 Dec +5%; 14-16 Dec +5% min 2 (01:32Z). Policy block: confirm or revert.
- **P20 3547481:** 14-16 Dec **-2%**, min 3 (01:32:41Z). A PriceLabs cut against "cut PriceLabs discounts": **confirm or revert**.
- **P04 3562176:** 22-23 Dec +2%, **min 2** (01:35:50Z). Conflicts with the min-3 rule: **confirm or revert**.
- **EW13 3593000:** 16 Dec fixed **£400, min 1** (after +50/+80/+100% attempts, 01:43-01:44Z): confirm or revert.
- No log entry for the 12 Dec 08:01Z SEG/EW19 push or the 13 Dec 06:45Z P12/P13 pushes: who triggered them is NOT CHECKED.

### 10. Discount stacking seen (13 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead 1-26 | hidden 0.9 + Last-minute 15% (shown or folded) | **0.765** (P04 1657, P05, P06, P12, P20) |
| Airbnb, lead 0 | Last-minute 15% only | 0.850 (P04 1657 13-16 / 13-15 Dec) |
| Airbnb, lead 27 (new) | hidden 0.9 + Last-minute 10% | 0.809-0.810 (P12, P20) |
| Airbnb, lead 28 | hidden 0.9 + Last-minute 5% | 0.854-0.857 (P12, P20) |
| Airbnb, lead 29-57 | hidden 0.9 | **0.900** (P05, P12) |
| Airbnb, lead 58+ | no hidden 0.9; Early booking 5% / 10% (P12), 12% (P05) | 0.949 / 0.898 / 0.880 |
| Airbnb P13, 7 n | hidden 0.9 + Weekly 15% | 0.765 (both) |
| Airbnb P13, 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb monthly savings | 0.750 / 0.800 host side; 0.757 / 0.806 guest |
| Airbnb Scott Ellis, EW13, EW19 | hidden 0.9 + Special offer 20% (+ £15 per stay on Scott Ellis) | **0.720** |
| Airbnb paid (P05 x3, P20, P06) | hidden 0.9 + Weekly 15% + off-card 0.85 | 0.650 (carried) |
| Booking.com paid, Scott Ellis 3-24 Jan | Standard (+15%) x Weekly 15% x promotions of about 31% (estimate) | 0.585 of Standard / 0.674 of Smoobu (carried) |
| Booking.com paid, P06 17-24 Dec | Weekly 15% + stacked promotions 25% | 0.638 of Standard / 0.734 of Smoobu (carried) |
| Booking.com, all flats (displayed) | Mobile / Genius / Last Minute / Weekly or NR plans (policy) | NOT CHECKED live (WAF) |

### 11. Parity table

Expected = Smoobu x policy (Airbnb 0%; weekly 15% at 7+ n; monthly 20% at 28+ n). Displayed = room after visible discounts, before taxes, excluding cleaning unless stated. Source = `ch13/air/<tag>.json` and the matching 13 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **Scott Ellis** | Airbnb | 17-20 Dec / **29 Dec-2 Jan / 29 Dec-3 Jan / 30 Dec-3 Jan** / 1-3 Jan | 4 (and 2) | £1,381 / £3,395 / £3,936 / £3,036 / £1,230 | same | £994.32 / **£2,444.40 / £2,833.92 / £2,185.92** / £885.60 (+£15/stay fee) | -28.0% each | FLAG | se_t1720dec 07:09:04Z ... se_t0103jan 07:09:12Z; se_t*2 07:13:13Z |
| Scott Ellis | Airbnb | 13-16 / 14-17 Dec; 31 Dec-3 Jan; 24-27 Jan | 4 | blocked / min 4 / min 4 | not for sale | not offered | n/a | OK | se_t1316dec, sew_1316dec 07:11:59Z, se_t3103jan, se_t2427jan |
| Scott Ellis | Booking.com (paid) | 3-24 Jan, 21 n | - | £5,679 (10 Dec) | £5,559.00 (Weekly) | £3,828.68 incl. VAT | -31.1% | FLAG (promotions, size only) | Smoobu records (carried) |
| **EW13** | Airbnb | **16-17 Dec (1 n)** | 2 | £400 (DSO) | £400 | **£288.00** (card £438 incl. £150) | -28.0% | FLAG (+ new DSO) | ews_1617dec 07:08:53Z |
| **EW19** | Airbnb | **30 Dec-3 Jan** / 31 Dec-4 Jan / 14-17 / 17-20 Dec | 2 | £1,201 / £1,027 / £616 / £693 | same | **£864.72** / £739.44 / £443.52 / £498.96 | -28.0% each | FLAG | ews_3003jan 07:08:56Z, ews_3104jan, ews_1417dec, ews_1720dec |
| EW13 / EW19 | Airbnb | 13-16 Dec | 2 | closed | not for sale | not offered | n/a | OK | ews_1316dec 07:08:48Z |
| P05 | Airbnb | 4-7 Jan / **21-24 Jan** / 25-28 Jan | 6 | £1,180 / £1,354 / £1,262 | same | £902.69 / **£1,218.60** / £1,135.80 | -23.5% / -10.0% / -10.0% | FLAG | p05t_0407jan 07:09:52Z, p05t_2124jan 07:09:54Z, p05w_2124jan 07:12:54Z, p05t_2528jan |
| P05 | Airbnb | 11-15 / 14-18 Feb (60/63) | 6 | £1,849 / £1,811 | same | £1,627.12 / £1,593.68 | -12.0% (Early booking, visible) | OK (visible) | p05t_1115feb 07:09:57Z, p05t_1418feb |
| P06 | Airbnb | 14-16 / 15-17 / **24-27** / 25-27 Dec | 2 | £589 / £596 / £1,195 / £816 | same | £450.58 / £455.93 / **£914.17** / £624.24 | -23.5% each | FLAG (policy block, numbers only) | p06t_1416dec 07:07:28Z, p06t_1517dec, p06t_2427dec 07:07:46Z, p06w_2427dec 07:10:51Z, p06t_2527dec |
| P06 | Airbnb | 13-16 / 24-26 Dec | 2 | min 4 / min 3 | not for sale | not offered | n/a | OK | p06t_1316dec 07:07:21Z, p06t_2426dec |
| P06 | Booking.com | 14 Dec / 25 Dec | - | £290 / £406 | £334 / £467 Standard | NOT CHECKED: AWS WAF 07:07:34Z | - | - | ch13/bk/search.html |
| P12 | Airbnb | 15-18 / 20-23 / **24-27** / 26-28 Dec | 2 | £637 / £676 / £744 / £514 | same (post-handback) | £487.29 / £517.13 / **£569.15** / £393.20 | -23.5% each | FLAG (+ post-handback) | p12t_1518dec 07:08:20Z ... p12t_2628dec 07:08:26Z; p12w_1518dec 07:11:19Z |
| P12 | Airbnb | 9-12 / 10-13 Jan (27/28) | 2 | £630 / £624 | same | £509.76 / £532.98 | -19.1% / -14.6% | FLAG | p12t_0912jan, p12t_1013jan |
| P12 | Airbnb | 7-10 / 8-11 Feb (56/57) | 2 | £632 / £631 | same | £568.80 / £567.90 | -10.0% each | FLAG | p12t_0710feb, p12t_0811feb |
| P12 | Airbnb | 9-12 / 10-13 Feb (58/59) | 2 | £635 / £665 | same | £602.90 / £596.90 | -5.1% / -10.2% (Early booking, visible) | OK (visible) | p12t_0912feb, p12t_1013feb 07:08:44Z |
| P20 | Airbnb | 14-18 Dec / **26-27 Dec** / 9-12 / 10-13 Jan | 2 | £1,070 / £510 / £588 / £589 | same | £818.54 / **£390.15** / £476.54 / £504.85 | -23.5% / -23.5% / -19.0% / -14.3% | FLAG | p20t_1418dec 07:09:18Z, p20t_2627dec 07:09:24Z, p20t_0912jan, p20t_1013jan |
| P20 | Airbnb | 26-27 Dec | **6** | £510 | not for sale (max 4) | £430.15 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:09:25Z |
| P13 3064856 / 3090701 | Airbnb | 3-10 Jan, 7 n | 4 | £1,062 / £1,110 | £902.70 / £943.50 | £812.40 / £849.14 | -10.0% each | FLAG | p13t_0310jan 07:09:49Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £4,764 | £3,811.20 | £3,573.00 host side (£3,607.59 guest incl. Airbnb line, before taxes) | **-6.25% (-£238.20)** | **FLAG** | p13t_0331jan 07:09:45Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £4,662 | £3,729.60 | £3,729.60 host side | 0.0% | OK | p13t_0331jan, p13w_0331jan 07:11:39Z |
| P04 1657 | Airbnb | 13-16 (0) / 13-15 (0) / **22-24** / 20-23 Dec; 4-7 Jan | 2 | £467 / £313 / £340 / £504 / £434 | same (22-24: not for sale under min-3 policy) | £396.95 / £266.05 / **£260.09** / £385.55 / £332.00 | -15.0% / -15.0% / -23.5% x3 | FLAG (22-24 min 2) | p04_1316dec 07:10:01Z, p04_1315dec, p04_2224dec 07:10:37Z, p04_2023dec, p04_0407jan |
| **P04 unsynced 1455** | Airbnb | **16-19 Dec; 2-5 / 2-4 Jan** | 2 | **booked** | not for sale | **£594.06 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1619dec 07:10:10Z, p04_0205jan, p04_0204jan 07:10:24Z |
| P04 1455 | Airbnb | 13-16 / 13-15 Dec; 4-7 Jan | 2 | open £467 / £313 / £434 | n/a (unsynced) | £624.75 / £454.75 / £561.16 incl. cleaning | n/a | FLAG (unsynced) | p04_1316dec, p04_1315dec, p04_0407jan |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:07:34Z | - | - | ch13/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 07:13:35Z / not tried / no URL | - | - | - |

Open-card gaps overlap; do not add them up. Largest vs Smoobu: Scott Ellis 29 Dec-3 Jan **£1,102.08**, 29 Dec-2 Jan **£950.60**, 30 Dec-3 Jan £850.08, 17-20 Dec £386.68, 1-3 Jan £344.40; **EW19 30 Dec-3 Jan £336.28**; P06 24-27 Dec £280.83 (policy block); P20 14-18 Dec £251.46; P13 3064856 monthly excess £238.20.

### 12. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30`

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.857 / 0.850 / 0.810 / 0.765 / 0.720 | £90.00 / £85.70 / £85.00 / £81.00 / £76.50 / £72.00 | £76.05 / £72.42 / £71.83 / £68.45 / £64.64 / £60.84 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |
| EW13 Airbnb 17-20 Dec (paid) | £72.00 | £60.84 (15.5%) |
| Scott Ellis Booking.com 3-24 Jan (paid, incl. VAT) | £67.42 | £57.31 (15.0%) |
| P06 Airbnb 27 Dec-4 Jan (paid) | £54.31 | £45.89 (15.5%), lowest seen |
| P06 Booking.com 17-24 Dec (paid, incl. VAT) | £73.38 | £60.17 (18.0%) |

- `channel_economics.warnings` is empty. Model ordering holds: Vrbo > Booking.com > Direct > Airbnb on net; Booking.com nets more than Airbnb in the model (£97.75 vs £84.50). On paid stays Scott Ellis Booking.com (£57.31) is below EW13 Airbnb (£60.84); different flats, so not a like-for-like breach.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo blocked; no direct URL).

**`rate_leak_next_30` (kpi_pack 13 Dec), VAT-corrected** (Booking.com nights x 1.2 because PriceLabs `booked_adr` is ex-VAT there; 34 unreferenced Scott Ellis / Eagle Wharf nights dropped; `ch13s/vat13.py` reproduces the pack). **Caveat: the expected side is PriceLabs `booked_price`, which rolls forward on booked nights**: it changed on **120 of 140** nights booked on both days, 68 of them to yesterday's PriceLabs price. Read these as "paid vs a recent price", not the leak at booking.

| Flat | Pack gap (12 Dec) | Pack 13 Dec | VAT-corrected | Notes |
|---|---|---|---|---|
| P04 | -33.1% | -32.8% (12 n) | -32.8% | all Airbnb |
| P05 | -2.8% | **+1.5%** (15 n) | +1.5% | all Airbnb; the move from -2.8% is the expected side (booked_price) rolling, not a better paid rate |
| P06 | -49.6% | -48.2% (13 n) | **-43.9%** | Airbnb 7 n -53.4%; Booking.com 6 n -25.7%; policy block |
| P11 | -29.6% | -17.0% (10 n) | **-0.4%** | all Booking.com |
| P12 | -40.3% (1 n) | null (handback-aware) | continuing 9 n -27.5% | Booking.com |
| P13 | -30.7% | -28.9% (4 n) | **-14.6%** | all Booking.com |
| P20 | -34.8% | -29.6% (12 n) | -29.6% | all Airbnb |

### 13. Fees and min stay

**Fees:** cards reconcile with cleaning P04 £142 (3+ n) and **£129 (2 n; 13-15 and 22-24 Dec)**, P05 £195, P06 £129, P12 £150 (£125 for 2 n), EW13/EW19/P13/P20 £150. **Scott Ellis: +£15 per stay beyond £150 (new; §2d), NOT CHECKED which fee.** P20 +£40 at 6 search guests. 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay (Smoobu vs cards):**
- **P04 22-23 Dec min 3 -> 2 (Reyhan 13 Dec) and 13-15 Dec min 2 (Reyhan 8 Dec): both live on Airbnb** (22-24 and 13-15 Dec 2-night stays offered). Policy min 3: confirm or revert.
- **EW13 16 Dec min 1** (Reyhan): 1-night stay offered.
- P06 13 Dec min 4 (13-16 not offered), 14-16 Dec min 2 (offered), 24 Dec min 3 (24-26 not offered, 24-27 offered). Scott Ellis 29-31 Dec min 4, 1-2 Jan min 2, 24 Jan min 4: consistent. P20 26 Dec min 1, P12 26 Dec min 2: consistent.
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 + off-card 0.85 (a-airbnb-rules), day 45: £5,003.56 confirmed / £6,271.35 incl. estimates, unchanged (no new Airbnb booking).** Cut-off holds at lead 57 yes / 58 no; new: last-minute steps 5% at lead 28, 10% at 27, 15% below. Setting: Smoobu > Channel Manager > Airbnb > each apartment (incl. 3288517, 3547481, 3588993, 3593000/3593001) > Default pricing rules (look for the ~57-day rule and the 15% behind the off-card 0.85). Keep the visible discounts.
2. **High: Scott Ellis Special offer 20%, day 22, on the NYE premiums.** 29 Dec-3 Jan £2,833.92 (-£1,102.08); 29 Dec-2 Jan £2,444.40 (-£950.60); 30 Dec-3 Jan £2,185.92 (-£850.08); 17-20 Dec £994.32 (-£386.68). Same on EW19 (30 Dec-3 Jan £864.72, -£336.28) and on the new EW13 16 Dec night (£288.00 vs £400). Setting: Airbnb listings 1823298025501355473 / 1831296715867275872 / 1830618525454456201 > Pricing > Discounts > New listing promotion / Special offer.
3. **Critical (Corentin): P12 still sold past the handback on Airbnb, day 10** - every stay from 15 Dec at 0.765, 24-27 Dec £569.15 (25 Dec about £192.78). Re-block (Smoobu 2699998 from 15 Dec except 28 Dec-5 Jan; Airbnb 1414703602412646285 calendar) or update `policy.handbacks.P12`.
4. **Critical: unsynced 1455 still sells booked nights, day 44** - 16-19 Dec £594.06, 2-5 Jan £599.41, 2-4 Jan £451.77 (static). Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar.
5. **High (realised, carried): Scott Ellis Booking.com 3-24 Jan £3,828.68 (£182.32/n), -£1,730.32 vs Weekly plan**; promotions NOT CHECKED (WAF, no breakdown in Smoobu). Ask Corentin: Booking.com extranet (Scott Ellis) > Promotions.
6. **High: P06 open nights at 0.765 (policy block)** - 24-27 Dec £914.17 vs £1,195 (-£280.83), 14-16 Dec £450.58. 13-15 Dec now synced (card = Smoobu = PriceLabs 311/290/299). Reyhan's +5% DSOs and the reopening: confirm or revert.
7. **High: Reyhan's 13 Dec 01:31-01:44Z edits: confirm or revert** - P05 base 550 -> 580 (cards moved +5-6% for late Jan/Feb, e.g. 21-24 Jan £1,158.30 -> £1,218.60); P04 22-23 Dec min 2 (live, against min-3 rule); P20 14-16 Dec -2% (a PriceLabs cut); P06 +5%; EW13 16 Dec fixed £400 min 1 (live at £288 room). Plus the 11 Dec NYE DSOs (carried).
8. **High: P13 3064856 Monthly 25% vs policy 20%: -£238.20** on 3-31 Jan. Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
9. **High: t-bcom-markup-2511 still 0 of 5** (WAF). Booking.com since 24 Oct: **34 / 18 / 16 continuing; 33 / 17 / 16 handback-aware**, unchanged.
10. **Medium: Airbnb paid £/night, last 14 vs prior 14** - mapped 6 vs 10 bookings, £/night +1.3%; P20 -48%, P04 -15%. SEG 1 vs 1. EW 5 vs 0.
11. **Medium: Scott Ellis +£15 per stay on the Airbnb card (new)** - likely the cleaning fee £150 -> £165; check Airbnb listing 1823298025501355473 > Pricing > Fees.
12. **Medium: P20 capacity 6, day 25** (+£40 at 6 search guests). Setting: Airbnb listing 1791529331262420081 > Guests 4 (confirm or revert).

Data gaps:
1. Booking.com live NOT CHECKED (AWS WAF 07:07:34Z, not circumvented): Standard vs Smoobu, derived plans, the +15% check, P06/P12/P20 open nights, promotions, plan minimums, same-date ordering.
2. Scott Ellis 3-24 Jan Booking.com promotion stack: NOT CHECKED (Smoobu price elements carry no names).
3. Vrbo (proxy 403), Agoda (not tried), Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are defaults Corentin has not confirmed.
4. Who triggered the 12 Dec 08:01Z SEG/EW19 push and the 13 Dec 06:45Z P12/P13 pushes (no log entries); who set the 11 Dec 20:23-20:24 Smoobu blocks: NOT CHECKED.
5. The Scott Ellis +£15 per stay: which fee, NOT CHECKED.
6. PriceLabs `booked_price` rolls forward (120 of 140 booked nights moved overnight), so `rate_leak_next_30` is "paid vs a recent price"; PriceLabs `user_price` also lags (EW13 16 Dec 165 vs live 400).
7. Airbnb guest-side breakdowns and the Smoobu Default pricing rules screen: NOT CHECKED. Airbnb monitoring excludes the unsynced 1455; Scott Ellis and Eagle Wharf come from Smoobu API reads.
