## Channel parity

Run date D = 2026-12-01 (Tuesday, GMT). I read `data/policy.json` first and do not re-raise what it settles:
- the 15%/20% stay discounts;
- Booking.com promotion stacking (I report its size only);
- the Visibility Booster;
- the +15% Booking.com markup (since 18 Nov) and the derived rate plans;
- P13 = one flat;
- the P02/P03/P06/P07 blocks, the P14 setup and the handbacks.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 16 apartments, 1 Dec-28 Feb, fetched **2026-12-01T07:18:38Z** (`ch01/smoobu_rates01.json`). Baseline: 30 Nov 07:22:19Z (`ch30/smoobu_rates30.json`).
- **Smoobu GET `/api/reservations`** (modifiedFrom 30 Nov, with cancellations) returned 2 records (amounts only, no guest fields; `ch01/smoobu_mod01.json`):
  - P04 Airbnb 16-20 Dec (yesterday's booking, unchanged).
  - P04 Booking.com 3-6 Dec (made 20 Oct), re-modified 30 Nov 22:15 Smoobu time (21:15Z); total **£346.05, unchanged**. What was modified: NOT CHECKED.
  - **No new booking and no cancellation.**
- **PriceLabs `get_pms_reservations`** (booked 30 Nov-1 Dec), one call: only the known P04 Airbnb 16-20 Dec record (stamped 30 Nov 00:12, i.e. 29 Nov 23:12Z). Nothing new.
- **PriceLabs `get_user_logs`** (listing, 30 Nov-1 Dec), one call: 15 entries, all Reyhan, 30 Nov 23:42-23:44Z (see §5; P20 min 200 -> 180 is one of them). No P13 entry.
- **Live Airbnb:** 39 plain public airbnb.co.uk map searches (curl), every page read, **07:19:38Z-07:26:54Z** (`ch01/air/*.json`: URL, dates, search guests, timestamp). Four room pages read 07:27:37Z-07:27:40Z (`ch01/pg/`).
  - `data/snapshots/2026-12-01/channel_checks.csv` was absent. I copied it forward from 30 Nov (725 lines) and **appended 42 rows** under `flock .channel_checks.csv.lock` (767 lines).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P06 £129, P13/P20/Scott Ellis/P12 £150, P05 £195.
- **Booking.com live: NOT CHECKED.** One plain search (Camden Town, 8-9 Dec, 2 adults) at 07:27:45Z returned HTTP 202 with an AWS WAF challenge (`ch01/bk/search.html`). I did not try to get past it.
- **Vrbo: NOT CHECKED** — one plain request for the public page of the Camden Vrbo listing (12037367, which exists in PriceLabs as a Vrbo child of 3064196) at 07:28:27Z was refused by this session's egress proxy (CONNECT 403). Not retried or routed around.
- **Agoda: NOT CHECKED** — public search requests to agoda.com at 07:27:55Z were refused by the egress proxy (CONNECT 403). Not routed around. No Seeker flat confirmed live on Agoda.
- **Direct: NOT CHECKED** (no URL, no checks row).
  - Booking.com +15% and Airbnb 0% are in policy.
  - **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.** There is no Agoda entry in CHANNELS.

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts are in `ch01s/`, card summary in `ch01s/summ.txt`.)

### 1. t-p04-doublebook, day 32: 1455 still sells the 7 booked nights; still closed from 20 Dec

| Stay (2 adults searched) | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 | Source (`ch01/air/`) |
|---|---|---|---|---|
| 6-9 Dec | open £441 | bookable £589.47 | £337.36 room (0.9 + LM 15%) | p04_0609dec 07:19:38Z |
| **10-13 Dec** | **booked (Airbnb 1657)** | **bookable £600.94** | not offered | p04_1013dec 07:19:43Z |
| **11-14 Dec** | **11-12 Dec booked** | **bookable £596.35** | not offered | p04_1114dec 07:19:49Z |
| 13-16 Dec | open £458 (min 3) | bookable £574.17 | £350.36 (0.765) | p04_1316dec 07:19:54Z |
| **16-19 Dec** | **booked (Airbnb 1657, 29 Nov)** | **bookable £594.06** | not offered | p04_1619dec 07:20:00Z |
| **16-20 Dec** | **booked** | **bookable £763.12** | not offered | p04_1620dec 07:20:06Z |
| **17-20 Dec** | **booked** | **bookable £607.83** | not offered | p04_1720dec 07:20:12Z |
| 20-23 Dec | open £602 | **not offered** | £460.52 (0.765) | p04_2023dec 07:20:17Z |
| 20-24 Dec | open £810 | **not offered** | £619.64 (0.765, LM folded in) | p04_2024dec 07:20:23Z |
| 23-26 / 24-27 Dec | booked from 24 Dec | not offered | not offered | p04_2326dec, p04_2427dec 07:20:29-33Z |
| 14-17 Jan | open £433 | bookable £617.60 | £389.70 (0.9) | p04_1417jan 07:20:37Z |
| 11-16 Jan (5 n) | open £703 | bookable £950.60 | £569.43 (0.9 + Long stay 10%) | p04_1116jan 07:20:52Z |
| 11-18 Jan (7 n) | open £991 | bookable £1,169.57 | £731.36 (0.9 + Weekly 18%) | p04_1118jan 07:20:44Z |

- **Yes, 1455 still sells 10-13 / 11-14 / 16-19 / 16-20 / 17-20 Dec**, all booked on 1657, at the same card prices as 22-30 Nov. Day 5 of the 10-12 Dec exposure, day 2 of 16-19 Dec.
- **Yes, still closed from 20 Dec** (20-23, 20-24, 23-26, 24-27 Dec not offered on 1455 while 1657 sells 20-23/20-24). Whether 1455 holds its own booking there: NOT VERIFIED (a map search cannot tell a booking from a block).
- 1455 room page is live (07:27:38Z): `isNewListing` false, capacity 6.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec and 16-19 Dec now; check 20-26 Dec for a reservation; then block or unlist and map to 3562176.

### 2. a-airbnb-rules, day 33: unchanged at £4,563.89 confirmed / £5,180.32 incl. estimates

- **No new Airbnb booking overnight** (Smoobu modified-since and PriceLabs booked 30 Nov-1 Dec both show none), so the total does not move.
- **The hidden 0.9 layer is still live.** Every synced card with a lead of 1-45 days today is 0.900 of Smoobu before visible discounts (P04, P05, P06, P12, P13, P20, Scott Ellis; 0.765 where Last-minute 15% is folded in with no line). Examples: P04 14-17 Jan room £389.70 = 0.9000 x £433; P20 3-6 Jan £569.70 = 0.9000 x £633.
- **One new data point (not a fix):** the same-day P13 stay 1-2 Dec shows **no 0.9 layer**. 3090701 room line £187.00 = 1.000 x Smoobu, then a visible Last-minute 15% line (-£28.05); 3064856 £158.95 = 0.850 with LM folded in (p13_0102dec 07:23:28Z). So the hidden rule appears not to apply at 0 days lead. This may help Corentin find which Smoobu Airbnb default pricing rule it is.
- Setting: Smoobu > Channel Manager > Airbnb > each apartment (3562176, 3588993, 3547481, 3064856, 3090701, 3166592, 3288517, 2699998) > Default pricing rules. Remove the lead-time rule behind the hidden 0.9; keep the visible discounts.

### 3. Booking.com: totals unchanged; t-bcom-markup-2511 still 0 of 5

| Measure since 24 Oct (P04 20-23 Nov triplicate counted once; room VAT incl.) | Bookings | Room £ |
|---|---|---|
| Gross | **30** (unchanged) | £21,277.80 |
| Still confirmed | **15** (unchanged) | £10,135.80 |
| Cancelled | **15** (unchanged) | £11,142.00 (52.4% of gross room) |

- **Cancellation rate 50.0% by count, unchanged.** No Booking.com booking or cancellation since 30 Nov (`reservations.csv` 1 Dec differs from 30 Nov only by the P12 27-30 Nov 2025 stay leaving the window). Last new Booking.com booking: P11 4-8 Dec (28 Nov 22:28Z), now 2.4 days ago.
- The only Booking.com record touched overnight is P04 3-6 Dec (amount unchanged, see Sources).
- **t-bcom-markup-2511: 0 of 5** (display NOT CHECKED, WAF 07:27:45Z).
  - Screenshot target for Corentin: P11 8 Dec (still a 1-night gap, min 1). Smoobu is now **£275** (was £292, after Reyhan's/engine moves), so Standard should read **£317** at x1.15 (£303 at x1.10).

### 4. t-airbnb-notoffered-2911: 3 of 3 original stays now offered in some form; 2 new

| Stay | Smoobu | 30 Nov | 1 Dec | Source |
|---|---|---|---|---|
| **P06 2-3 Dec** (1 n) | £316, min 1 | not offered | **offered £241.74** (0.765) — cleared | p06_0203dec 07:25:18Z |
| **Scott Ellis 5-10 Jan** (5 n, 6 adults searched) | £1,566, min 3 | not offered | **offered £1,127.52** (0.9 + Special offer 20%) — cleared | p05_0510jan 07:24:59Z |
| **P20 14-18 Dec** (4 n, checkout 18th) | £1,202, min 3 | not offered | **still not offered** (day 3) | p20_1418dec 07:21:02Z (15 pages, 206 cards) |
| P20 14-19 Dec (5 n, the whole gap) | £1,531, min 3 | not searched | **offered £1,171.20** (0.765) | p20_1419dec 07:21:27Z |
| P20 15-17 Dec (2 n) | £605, min 3 | - | not offered (consistent with min 3) | p20_1517dec 07:21:51Z |
| **New: P06 6-8 Dec** (2 n, the 2-night gap) | £528, min 2 | offered £412.33 | **not offered** | p06_0608dec 07:25:42Z |
| **New: P13 3064856 3-8 Jan** (5 n) | £815, min 3 | offered £655.29 | **not offered** (3090701 offered £669.06) | p13_0308jan 07:24:07Z |

- P20: the full 5-night gap 14-19 Dec sells; only a checkout on 18 Dec is refused. That points to an Airbnb-side checkout/turnover restriction on 18 Dec rather than a closed calendar (cause NOT CHECKED). Low impact: the only unsellable shape is the 4-night 14-18.
- P06 6-8 Dec and P13 3064856 3-8 Jan: cause NOT CHECKED (no Smoobu booking or block; min stay met).

### 5. Scott Ellis, P20 guests and min stay, P04 discounts, long stay, twins

**Scott Ellis 20% Special offer: still on (day 10).** Room page 07:27:40Z: `isNewListing` true, capacity 6. Every card is exactly 0.720 of Smoobu:

| Stay | Smoobu | Card room | Special offer |
|---|---|---|---|
| 10-13 Dec | £1,069 | £769.68 | -£192.42 |
| 16-19 Dec | £1,288 | £927.36 | -£231.84 |
| **29-30 Dec (1-n orphan, min 1)** | **£1,374** | **£989.28** | **-£247.32** |
| 7-10 Jan | £955 | £687.60 | -£171.90 |
| 5-10 Jan (6 adults searched) | £1,566 | £1,127.52 | -£281.88 |

- The 29 Dec orphan is now confirmed live on Airbnb at £989.28 room (yesterday's estimate £989, now observed).
- Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin to keep or end).

**P20 capacity: day 13, not changed.** Room page 07:27:39Z: **capacity 6** (policy max 4). 26-27 Dec with **6 adults searched**: room £485.23 vs £445.23 with 2 adults (**+£40 extra guests**). Setting: Airbnb listing 1791529331262420081 > Listing details > Guests: 4 (Corentin to confirm or revert).

**P20 minimum stay on Airbnb after the 3-night policy ended (30 Nov): matches Smoobu.**
- Smoobu/PriceLabs: 14-18 Dec min 3, 26 Dec min 1, January min 3.
- Airbnb: 26-27 Dec 1 night **offered** (£445.23); 3-4 Jan (1 n) and 3-5 Jan (2 n) **not offered**; 3-6 Jan (3 n) **offered £569.70**; 15-17 Dec (2 n) not offered. So Airbnb shows min 1 on 26 Dec and min 3 in December/January, as Smoobu sends.
- PriceLabs log: Reyhan set **P20 min price 200 -> 180** at 30 Nov 23:44:29Z (Corentin to confirm or revert; it does not change any card today because no P20 night is at the floor).

**P04 Barking (1657): Weekly 18% / Last-minute 15% / Long stay 10% all still on.**
- Weekly 18% on 11-18 Jan: -£160.54 (£26.76 more than at 15%).
- Last-minute 15%: 6-9 Dec -£59.54; 13-16 Dec -£61.84; 20-23 Dec -£81.28.
- Long stay 10% on 11-16 Jan: -£63.27.
- Reyhan added a **P04 6-26 Dec -2% DSO** at 30 Nov 23:44:54Z (the log shows an add, not a removal of the earlier -5%; Corentin to confirm or revert). P04 Smoobu nights are up 3-5% vs 30 Nov, consistent with -5% being replaced by -2% (not verified).
- Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts. Weekly 15%; Last-minute 0% (not in policy for P04); long stay 0% (Corentin to decide).

**P05 / P13 Long stay 10% on 5 nights: still on** (not in policy):
- P05 5-10 Jan: -£160.20;
- P13 3064856 14-19 Dec -£92.70; 3090701 14-19 Dec -£89.01 and 3-8 Jan -£74.34.
- Setting: each Airbnb listing > Pricing > Discounts > Long stay.

**P13 twins: now IDENTICAL on 1-16 Dec** (policy: the two Airbnb listings must keep slightly different prices or Airbnb blocks them as duplicates).
- Smoobu 3064856 = 3090701 on **16 nights 1-16 Dec** (8 of them open on both: 1, 7-9, 13-16 Dec), vs 2 identical nights in yesterday's read. 3064856 fell 8-10% overnight onto 3090701's prices (e.g. 7 Dec 198 -> 178, 3090701 180 -> 178). No P13 entry in `get_user_logs`, so the cause is the engine or another source (NOT CHECKED; for the PriceLabs agent).
- Cards: **7-10 Dec £419.98 / £419.98** and **1-2 Dec £158.95 / £158.95** (identical to the penny). 15-18 Dec £458.23 vs £442.93 (3.3% apart, from 17 Dec 239 vs 219); 14-19 Dec £834.30 vs £801.09 (4.0%).
- Fix: a small (+2-3%) PriceLabs DSO on one twin for 1-16 Dec (PriceLabs > 3064856 or 3090701 > Date-specific override). Narrowing, not identical, is the rule.

### 6. Discount stacking seen

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, all synced flats, lead 1-28 days | hidden 0.9 + Last-minute 15% (visible line, or folded in) | **0.765** |
| Airbnb, same day (P13 1-2 Dec) | Last-minute 15% only (no 0.9 seen) | 0.850 |
| Airbnb, beyond 28 days | hidden 0.9 | 0.900 (P04 14-17 Jan, P20 3-6 Jan) |
| Airbnb P04 1657, 7 n | hidden 0.9 + Weekly **18%** | **0.738** (11-18 Jan) |
| Airbnb P04 / P05 / P13, 5 n | hidden 0.9 + Long stay 10% | 0.810 |
| Airbnb Scott Ellis | hidden 0.9 + Special offer 20% (LM does not stack) | **0.720** |
| Airbnb P20, 6 adults searched | 0.765 + £40 extra-guest charge | 0.834 on 26 Dec |
| Booking.com, all flats | Booster commission + guest-side promotions | NOT CHECKED today (WAF). Last observed: P11 4-8 Dec paid 0.863 / 0.772 of Smoobu (29 Nov section) |

### 7. Parity table

Expected = Smoobu x policy (Airbnb 0% markup; weekly 15% at 7+ nights). Booking.com expected = Standard = ceil(Smoobu x1.15) per night. "Search guests" is the search parameter. Displayed room = after visible discounts, before taxes, cleaning excluded. Every live Airbnb row's source is `ch01/air/<tag>.json` and the matching `channel_checks.csv` row (1 Dec).

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| P04 1657 | Airbnb | 6-9 Dec (5) | 2 | £441 | £441.00 | £337.36 | -23.5% | FLAG | p04_0609dec 07:19:38Z |
| P04 1657 | Airbnb | 13-16 Dec (12) | 2 | £458 | £458.00 | £350.36 | -23.5% | FLAG | p04_1316dec 07:19:54Z |
| P04 1657 | Airbnb | 20-23 Dec (19) | 2 | £602 | £602.00 | £460.52 | -23.5% | FLAG | p04_2023dec 07:20:17Z |
| P04 1657 | Airbnb | 20-24 Dec (19) | 2 | £810 | £810.00 | £619.64 | -23.5% | FLAG | p04_2024dec 07:20:23Z |
| P04 1657 | Airbnb | 14-17 Jan (44) | 2 | £433 | £433.00 | £389.70 | -10.0% | FLAG | p04_1417jan 07:20:37Z |
| P04 1657 | Airbnb | 11-16 Jan, 5 n (41) | 2 | £703 | £703.00 | £569.43 | -19.0% | FLAG | p04_1116jan 07:20:52Z |
| P04 1657 | Airbnb | 11-18 Jan, 7 n (41) | 2 | £991 | £842.35 | £731.36 | -13.2% | FLAG | p04_1118jan 07:20:44Z |
| **P04 unsynced 1455** | Airbnb | **10-13 / 11-14 / 16-19 / 16-20 / 17-20 Dec** | 2 | **booked** | not for sale | **£600.94 / £596.35 / £594.06 / £763.12 / £607.83 card incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec ... p04_1720dec |
| P04 unsynced 1455 | Airbnb | 6-9 / 13-16 Dec; 14-17, 11-16, 11-18 Jan | 2 | open | n/a (unsynced copy) | £589.47 / £574.17 / £617.60 / £950.60 / £1,169.57 card incl. cleaning | n/a | FLAG (double-sell risk) | as above |
| P04 unsynced 1455 | Airbnb | 20-23 / 20-24 Dec | 2 | open | - | not offered | - | FLAG (possible off-Smoobu booking) | p04_2023dec, p04_2024dec |
| P05 | Airbnb | 7-9 Dec, 2 n (6) | 6 | £712 | £712.00 | £544.68 | -23.5% | FLAG | p05_0709dec 07:24:51Z |
| P05 | Airbnb | 5-10 Jan, 5 n (35) | 6 | £1,780 | £1,780.00 | £1,441.80 | -19.0% | FLAG | p05_0510jan 07:24:59Z |
| P06 | Airbnb | 2-3 Dec, 1 n (1) | 2 | £316 (min 1) | £316.00 | £241.74 | -23.5% | FLAG | p06_0203dec 07:25:18Z |
| P06 | Airbnb | 6-8 Dec, 2 n (5) | 2 | £528 (min 2) | £528.00 | **not offered** | - | FLAG (NOT CHECKED why) | p06_0608dec 07:25:42Z |
| P06 | Airbnb | 12-13 Dec, 1 n (11) | 2 | £491 (min 1) | £491.00 | £375.61 | -23.5% | FLAG | p06_1213dec 07:26:08Z |
| P12 | Airbnb | 2-4 Dec (1) | 2 | £494 (min 2) | £494.00 | £377.90 | -23.5% | FLAG | p12_0204dec 07:26:32Z |
| P12 | Airbnb | 7-10 Dec (6) | 2 | £691 | £691.00 | £528.61 | -23.5% | FLAG | p12_0710dec 07:26:40Z |
| P12 | Airbnb | 10-13 Dec (9) | 2 | £785 | £785.00 | £600.52 | -23.5% | FLAG | p12_1013dec 07:26:54Z |
| P13 3064856 / 3090701 | Airbnb | 1-2 Dec (0) | 4 | £187 / £187 | same | £158.95 / £158.95 | -15.0% / -15.0% | FLAG (twins identical) | p13_0102dec 07:23:28Z |
| P13 3064856 / 3090701 | Airbnb | 7-10 Dec (6) | 4 | £549 / £549 | same | £419.98 / £419.98 | -23.5% / -23.5% | FLAG (twins identical) | p13_0710dec 07:23:30Z |
| P13 3064856 / 3090701 | Airbnb | 14-19 Dec, 5 n (13) | 4 | £1,030 / £989 | same | £834.30 / £801.09 | -19.0% / -19.0% | FLAG | p13_1419dec 07:23:39Z |
| P13 3064856 / 3090701 | Airbnb | 15-18 Dec (14) | 4 | £599 / £579 | same | £458.23 / £442.93 | -23.5% / -23.5% | FLAG | p13_1518dec 07:23:52Z |
| P13 3064856 / 3090701 | Airbnb | 3-8 Jan, 5 n (33) | 4 | £815 / £826 | same | **not offered** / £669.06 | - / -19.0% | FLAG | p13_0308jan 07:24:07Z |
| P20 | Airbnb | 14-18 Dec, 4 n (13) | 2 | £1,202 (min 3) | £1,202.00 | **not offered** (day 3) | - | FLAG (NOT CHECKED why) | p20_1418dec 07:21:02Z |
| P20 | Airbnb | 14-19 Dec, 5 n (13) | 2 | £1,531 | £1,531.00 | £1,171.20 | -23.5% | FLAG | p20_1419dec 07:21:27Z |
| P20 | Airbnb | 26-27 Dec (25) | 2 | £582 (min 1) | £582.00 | £445.23 | -23.5% | FLAG | p20_2627dec 07:22:13Z |
| P20 | Airbnb | 26-27 Dec (25) | **6** | £582 | not for sale (max 4) | £485.23 (+£40) | - | FLAG (guests) | p20_2627dec6 07:22:23Z |
| P20 | Airbnb | 3-4 / 3-5 Jan (33) | 2 | £208 / £421 (min 3) | not sellable | not offered | - | consistent | p20_0304jan, p20_0305jan |
| P20 | Airbnb | 3-6 Jan (33) | 2 | £633 (min 3) | £633.00 | £569.70 | -10.0% | FLAG | p20_0306jan 07:23:04Z |
| Scott Ellis 3588993 | Airbnb | 10-13 Dec (9) | 4 | £1,069 | £1,069.00 | £769.68 | -28.0% | FLAG | se_1013dec 07:24:28Z |
| Scott Ellis 3588993 | Airbnb | 16-19 Dec (15) | 4 | £1,288 | £1,288.00 | £927.36 | -28.0% | FLAG | se_1619dec 07:24:32Z |
| Scott Ellis 3588993 | Airbnb | 29-30 Dec (28) | 4 | £1,374 (min 1) | £1,374.00 | £989.28 | -28.0% | FLAG | se_2930dec 07:24:51Z |
| Scott Ellis 3588993 | Airbnb | 7-10 Jan (37) | 4 | £955 | £955.00 | £687.60 | -28.0% | FLAG | se_0710jan 07:24:37Z |
| Scott Ellis 3588993 | Airbnb | 5-10 Jan, 5 n (35) | 6 | £1,566 | £1,566.00 | £1,127.52 | -28.0% | FLAG | p05_0510jan 07:24:59Z |
| P11 (example) | Booking.com live | 8-9 Dec | 2 | £275 | £317 | NOT CHECKED: AWS WAF 07:27:45Z | - | - | ch01/bk/search.html |
| P11 / P12 | Vrbo | - | - | - | - | NOT CHECKED: egress proxy 403 (vrbo.com) | - | - | - |
| all | Agoda | - | - | - | - | NOT CHECKED: egress proxy 403 (agoda.com) | - | - | - |
| all | Direct | - | - | - | - | NOT CHECKED: no URL, no checks row | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are Scott Ellis 5-10 Jan £438.48, Scott Ellis 29-30 Dec £384.72, Scott Ellis 16-19 Dec £360.64, P20 14-19 Dec £359.80, P05 5-10 Jan £338.20, Scott Ellis 10-13 Dec £299.32, Scott Ellis 7-10 Jan £267.40, P04 11-18 Jan £259.64.

### 8. Net to owner per £100 Smoobu base (`channel_economics`, plus observed)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Booking.com observed (last: P11 4-8 Dec; 18% Booster) | £86.27 / £77.18 | £70.74 / £63.29 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb 0.900 | £90.00 | £76.05 |
| Airbnb 0.765 (default inside 28 days) | £76.50 | £64.64 |
| Airbnb 0.738 (P04 weekly 18%) | £73.80 | £62.36 |
| Airbnb 0.720 (Scott Ellis) | £72.00 | £60.84 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- The pack's `warnings` is empty and the model ordering holds (Booking.com nets £13.25 more than Airbnb on the model). Observed, Airbnb inside 28 days nets £64.64 and Booking.com last observed £63.29-£70.74, both ~£20-£34 under model.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): NOT CHECKED (WAF; Vrbo and Agoda refused by proxy; no direct URL).

**`rate_leak_next_30` (kpi_pack 1 Dec; per property, top-level null), VAT-corrected**
- PriceLabs booked ADR is ex-VAT for Booking.com, so Booking.com nights are multiplied by 1.2. The 11 blank-ref nights (Scott Ellis, pack -29.6%) are dropped. The unadjusted run reproduces the pack exactly (`ch01s/vat01.py`). Check-in nights are excluded by the pack (blank `booked_price`).
- **Correction to yesterday's note:** PriceLabs `booked_price` is **not** fixed at booking time; it moved overnight on 97 booked nights (80 of them before 31 Dec) with no booking change (e.g. P04 17-19 Dec 140/144/150 -> 185/190/198, 25-26 Dec 150 -> 199). The gap is therefore measured against a moving, mostly post-sale price, and P04's jump (-22.1% -> -35.5%) is a reference artefact, not a new leak.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -35.5% (12 n) | **-33.4%** | Airbnb -37.5% (10 n); Booking.com -7.1% (2 n) |
| P11 | -29.8% (14 n) | **-15.8%** | all Booking.com |
| P12 | -21.1% (2 n) | **-5.4%** | all Booking.com (5-6 Dec) |
| P13 | -28.8% (8 n) | **-22.6%** | Booking.com -32.4% (4 n); Airbnb -10.3% (4 n) |

Airbnb-only flats need no correction: P05 -11.7% (17 n), P06 -30.9% (5 n), P20 -39.4% (19 n).

### 9. Fees and min stay

**Fees**
- Cards reconcile with cleaning P04 £142, P06 £129, P13/P20/Scott Ellis/P12 £150, P05 £195 (unchanged). P20 charges +£40 for 6 adults searched.
- 1455 cleaning: NOT CHECKED (card total not split).
- Booking.com fees: NOT CHECKED (WAF).

**Min stay (Airbnb vs Smoobu)**
- **P20:** matches (26 Dec min 1 offered; Jan min 3: 1-2 n refused, 3 n offered; Dec 2 n refused). Only anomaly: 14-18 Dec (4 n, min met) refused while 14-19 is offered.
- **P04:** 13-16 Dec exact 3-n gap offered; 20-23/20-24 offered.
- **P06:** 2 Dec min 1 offered; 12 Dec min 1 offered; 6-8 Dec min 2 met but not offered.
- **P12:** 2-4 Dec (2 n, min 2) offered; 1 Dec min 3 with 4 Dec booked, so 1 Dec cannot sell (for occupancy agent).
- **Scott Ellis:** 29 Dec min 1 offered.
- 1455 min stay and Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 layer (a-airbnb-rules), day 33: £4,563.89 confirmed / £5,180.32 incl. estimates, unchanged (no new Airbnb booking overnight).** Still live on every synced card at 1-45 days lead; absent on the same-day P13 card (0.85), a clue to which rule it is.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules. Remove the lead-time rule behind the 0.9; keep visible discounts.
2. **Critical: unsynced 1455 still sells 7 nights booked on 1657 (10-12 and 16-19 Dec), day 32**; cards £600.94 / £596.35 / £594.06 / £763.12 / £607.83. Still closed from 20 Dec.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 and 16-19 Dec; check 20-26 Dec; then block or unlist and map to 3562176.
3. **High: Scott Ellis Special offer 20% still on (day 10).** Open cards are £171.90-£281.88 under; the 29 Dec orphan sells at £989.28 room (-£247.32).
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
4. **High: Booking.com cancellations 50.0% (15 of 30), unchanged; t-bcom-markup-2511 0 of 5.** Corentin to screenshot P11 8 Dec Standard (Smoobu £275 -> expect £317 at x1.15).
5. **High: P04 discounts not in policy** (Last-minute 15%: -£59.54 / -£61.84 / -£81.28 on open cards; Weekly 18%: +£26.76 over 15%; Long stay 10%: -£63.27).
   - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts.
6. **High: P13 twins identical on 16 nights 1-16 Dec** (cards £419.98 / £419.98 on 7-10 Dec) — duplicate-listing risk under policy. No PriceLabs log entry; fix with a +2-3% DSO on one twin for 1-16 Dec.
7. **High (Corentin, confirm or revert):** P20 capacity 6 (+£40 for 6 guests on 26 Dec), day 13; Reyhan's 30 Nov 23:42-23:44Z batch (P20 min 200 -> 180, P04 6-26 Dec -2%, P05/P11/P12 DSOs).
8. **Medium: stays open in Smoobu but not offered on Airbnb:** P20 14-18 Dec (4 n, £1,202; 14-19 sells), new P06 6-8 Dec (£528), new P13 3064856 3-8 Jan (£815). P06 2-3 Dec and Scott Ellis 5-10 Jan **cleared**.
9. **Medium: Long stay 10% on 5 nights** (P05 -£160.20; P13 -£74.34 to -£92.70; P04 -£63.27).
10. **Info:**
    - P20 minimum stay on Airbnb matches Smoobu after the 3-night policy ended (min 1 on 26 Dec, min 3 elsewhere).
    - Agoda: no Seeker flat confirmed live (NOT CHECKED, agoda.com refused by egress proxy). For the channel config: add an `agoda` entry to `rm/config.py` CHANNELS (markup, the 33% new-listing discount, commission) only once Corentin confirms the listings and terms; at -33% guest price on Smoobu x1.00 it would be the cheapest channel and break the "direct cheapest" rule.
    - P04 Booking.com 3-6 Dec re-modified 30 Nov 21:15Z, amount unchanged.
    - `booked_price` drifts daily; `rate_leak_next_30` gaps are against a moving reference.

Data gaps:
1. Booking.com live prices, Standard vs Smoobu, derived-plan display, plan minimum stays, promotion layers and same-date ordering: NOT CHECKED (AWS WAF 07:27:45Z, not circumvented).
2. Vrbo and Agoda: NOT CHECKED (vrbo.com and agoda.com CONNECT 403 from the session egress proxy, 07:27:55Z / 07:28:27Z; not routed around). Direct: no URL. Vrbo +8% and Direct -10% are unconfirmed defaults; Agoda has no config entry.
3. Whether the Booking.com overwrite reads +15%: NOT CHECKED (not exposed by the Smoobu GET API).
4. Whether 1455 holds its own booking from 20 Dec, and its cleaning fee and min stay: NOT CHECKED (map search only).
5. Why P20 14-18 Dec, P06 6-8 Dec and P13 3064856 3-8 Jan are not offered although open: NOT CHECKED.
6. Cause of the P13 3064856 drop onto 3090701's prices (no log entry): NOT CHECKED (PriceLabs agent).
7. What changed on the P04 Booking.com 3-6 Dec record: NOT CHECKED (amount unchanged).
