## Channel parity

Run date D = 2026-12-07 (Monday, GMT). I read `data/policy.json` first. I do not re-raise what it settles:
- the 15% weekly / 20% monthly stay discounts;
- Booking.com promotion stacking (size only) and the Visibility Booster (P11's 18.0% commission is expected);
- the +15% Booking.com markup and the derived rate plans;
- P13 = one flat; the P02/P03/P06/P07 blocks; the P14 setup.

P12's handback is still **not settled** (policy: last night 13 Dec; Smoobu has no block; a-p12-handback-0412 day 4). I show both views.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 7 Dec-28 Feb, fetched **2026-12-07T07:05:12Z** (`ch07/smoobu_rates07.json`).
- **Smoobu GET `/api/reservations`** (amounts, dates, types only; no guest fields kept):
  - modifiedFrom 6 Dec with cancellations, plus `/price-elements`, at 07:05:16Z (`ch07/smoobu_mod07.json`). **6 records:** new P11 Booking.com 9-12 Dec; new EW19 Airbnb 23-30 Dec; P05 Airbnb 29 Jan-2 Feb extension; P12 Booking.com 7-15 Dec modified 6 Dec 17:34:50 (amounts unchanged, £1,512.23); Scott Ellis block now 22 Nov-13 Dec (modified 6 Dec 11:32:10; was 20 Nov-10 Dec); the P11 9-14 Dec cancellation (yesterday's).
  - per-apartment reads of 3064196, 2699998, 3593000, 3593001, 3588993 and 3562176 (`ch07/smoobu_ap07.json`).
- **PriceLabs** `get_user_logs` (listing, 6-7 Dec): 2 entries, both Reyhan's 6 Dec 00:01:40Z P11 DSO (already reported). **No new edit since.**
- **Live Airbnb**: plain public airbnb.co.uk map searches (curl), every page read, **07:07:34Z-07:12:10Z**. 55 searches (40 tight, 15 wide), one record per search in `ch07/air/*.json` (URL, dates, search guests, timestamp).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P05 £195, the rest £150.
- **`channel_checks.csv`**: the 7 Dec file did not exist. I copied it forward from 6 Dec and **appended 69 rows** under `flock .channel_checks.csv.lock`.
- **Booking.com live: NOT CHECKED.** One plain search (Camden Town, 12-15 Dec, search guests 2) at 07:13:29Z returned HTTP 202 with an AWS WAF challenge (`ch07/bk/search.html`). Not circumvented.
- **Vrbo: NOT CHECKED** (proxy CONNECT 403 on vrbo.com/12037367, 07:13:29Z). **Agoda: NOT CHECKED** (not tried). **Direct: NOT CHECKED** (no URL).
  - Booking.com +15% and Airbnb 0% are in policy. **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts in `ch07s/`; card summary `ch07s/summ.txt`.)

### 1. P11 Camden: Booking.com 9-12 Dec rebooked at 0.763 x Smoobu

**The new stay (Smoobu price elements, amounts only)**

| Element | £ |
|---|---|
| Base Price (room, incl. VAT) | **£502.80** (3 n, **£167.60/n**) |
| of which VAT | £83.80 (= 1/6; room ex-VAT £419.00, £139.67/n) |
| Cleaning fee | £149.00 |
| Total on record | £651.80 |
| Commission | **£117.32 = 18.0% of the total** (Visibility Booster, as policy says) |

- Created 7 Dec 01:51 (Smoobu clock). PriceLabs last refreshed P11 at 00:27:38Z, before the booking, so today's PriceLabs file still shows 9-11 Dec open. That also explains listing_data occupancy 47% -> 43% (for the occupancy agent).
- **Which rate plan: NOT CHECKED.** The Smoobu record has no rate-plan field, and the extranet / public page is behind the WAF.
- **Is it consistent with +15%? Cannot be confirmed either way.**
  - Smoobu at booking 205 / 209 / 245 = £659 (6 Dec: 204 / 209 / 244 = £657). Paid = **0.763 x Smoobu** (0.765 on 6 Dec prices).
  - Expected Standard (ceil x1.15) = 236 / 241 / 282 = **£759**. Paid = **0.662 x expected Standard**, so the promotions and plan together took **about 33.8%** off Standard if the +15% is live.
  - The same paid amount also fits **no markup and a 23.5% stack** (for example 10% + 15%). Only a screenshot of the Standard rate separates these.
  - P11 4-8 Dec (made 28 Nov) paid 0.772 x Smoobu (0.670 x expected Standard). So this booking is in line with P11's usual Booking.com factor (0.762 carried).
- **Paid vs PriceLabs:** £167.60/n incl. VAT vs PriceLabs 205 / 209 / 245 (avg £219.67): **-23.7%** (-£156.20). Ex-VAT (what PriceLabs `booked_adr` will show) it is -36.4%.
- **vs the cancelled stay:** £167.60/n vs £172.72/n (-£5.12/n, -3.0%). Lost £863.61 (5 n); regained £502.80 (3 n); **net -£360.81 so far**, with 12-13 Dec still open.
- **vs a-p11-rebook-0612 (+25%):** not applied. At 255 / 261 / 305 = £821 and the same 0.763, the stay would have paid **about £626 (estimate)**, about £124 more.
- **Booking.com cancellations at P11 since 24 Oct:** 6 of 12 cancelled (£4,304.91 of £7,464.59 = **57.7% of £**; was 61.8%).

**Open nights around it (Smoobu 07:05:12Z)**
- **8 Dec: £201, min 3, between two booked stays. It is now a 1-night orphan that cannot sell.** The min 3 comes from Reyhan's DSO 8-16 Dec (6 Dec 00:01:40Z). This goes to Corentin as **confirm or revert**: PriceLabs 3064196 (+ Vrbo 12037367) > DSO 8-16 Dec > min stay on 8 Dec 3 -> 1.
- 12-13 Dec: £249 / £188, min 3. These sell only as a 3+ night stay running into the darts (12-15 Dec = £605). Expected Standard £287 / £217. Displayed: NOT CHECKED (WAF). If the darts sell from 14 Dec, 12-13 Dec becomes a 2-night orphan under min 3.

**Is P11 12-13 Dec on Airbnb? No.**
- In 3 tight searches (12-15, 12-14 and 9-12 Dec; 34-48 cards each) and 1 wide search (12-15 Dec, 12 pages, 180 cards), no card carries P11's name.
- Three cards fit £605 at one factor on 12-15 Dec (ids 629008689780984555, 16855926, 2557892). None fits P11: they also sell 12-14 Dec, which P11's min 3 forbids, and 2557892 / 16855926 were absent on 6 Dec while P11 was open.
- That matches policy (Camden is Booking.com-only). **No Airbnb cards to report.** Vrbo: NOT CHECKED (proxy 403).

**Booking.com since 24 Oct** (mapped flats; P04 20-23 Nov triplicate counted once; room incl. VAT; `reservations.csv` 7 Dec)

| View | Gross | Still confirmed | Cancelled |
|---|---|---|---|
| 6 Dec, continuing | 32, £24,643.11 | 16, £12,637.51 | 16, £12,005.60 |
| **7 Dec, continuing** | **33, £25,145.91** | **17, £13,140.31** | **16, £12,005.60 (47.7% of £; 48.5% by count)** |
| 6 Dec, handback-aware | 31, £22,790.04 | 15, £10,784.44 | 16 |
| **7 Dec, handback-aware** | **32, £23,292.84** | **16, £11,287.24** | **16, £12,005.60 (51.5% of £; 50.0% by count)** |

- The only change is the new P11 9-12 Dec (+£502.80).
- 18 Oct base-rise recompute (P11): add 3 n / £502.80 to yesterday's -8 n / -£2,030.35, which gives **-5 n / -£1,527.55** (same method; for the occupancy agent to confirm).

### 2. Eagle Wharf 19: the new booking is Airbnb 23-30 Dec, not NYE; NYE is now offered

**New EW19 stay (Smoobu, amounts only):** Airbnb, check-in 23 Dec, out 30 Dec (**7 n**); created 6 Dec 11:25, modified 15:17:09.
- Base £1,180.08 (**£168.58/n**); cleaning £150; extra-guest fee £210; commission £238.71 (15.5%, Airbnb host fee).
- Smoobu labels the Airbnb payout "Cancellation Payout £1,301.37"; every Airbnb record carries that label, and the type is "modification of booking", not a cancellation.
- **Paid = 0.72 x PriceLabs user_price at the 6 Dec push, to the penny** (£1,639 x 0.72 = £1,180.08; `price` sum £1,642). That is hidden 0.9 x Special offer 20%, with **no Weekly 15%** on top.
  - The hidden 0.9's share: £1,639 x 0.8 - £1,180.08 = **£131.12** (same method as EW13 8-15 Dec).
  - Against the policy weekly (£1,639 x 0.85 = £1,393.15) the stay went **-£213.07** below.
- So it is the occupancy jump (23% -> 43%). PriceLabs now prices the booked nights 269-362 (+23-28%).

**t-ew19-nye-0612: NYE is now offered on Airbnb** (search guests 2, 07:08:25-07:08:28Z):

| Stay | Smoobu 19 | Card line | Special offer | Room after offer | x Smoobu |
|---|---|---|---|---|---|
| **30 Dec-3 Jan (4 n)** | 348 / 349 / 315 / 298 = **£1,310** (min 4) | 4 x £332.25 = £1,329.00 (incl. £150 cleaning) | -£235.80 | **£943.20** (total £1,093.20) | 0.720 |
| 31 Dec-4 Jan (4 n) | £1,178 | £1,210.20 | -£212.04 | £848.16 | 0.720 |
| 30 Dec-2 Jan (3 n) | £1,012 | not offered (min 4 on 30 Dec; expected) | - | - | - |

- 29 Dec is now booked, so yesterday's 29 Dec-3 Jan cannot be tested. Why it was hidden on 6 Dec is still NOT CHECKED (a pending request for the 23-30 Dec stay is possible).
- The NYE nights rose about 24% overnight (£1,052 -> £1,310). The guest still sees **£943.20, -£366.80 vs Smoobu**.

**Are EW13 and EW19 still identical? No, except on two stays.**

| Stay (search guests 2) | 13 Smoobu / room | 19 Smoobu / room | 19 vs 13 |
|---|---|---|---|
| 15-18 Dec | £637 / £458.64 | £599 / £431.28 | -6.0% |
| 16-19 Dec | £673 / not seen in tight box | £632 / £455.04 | - |
| 18-22 Dec | £935 / £673.20 | £876 / £630.72 | -6.3% |
| 20-23 Dec | £648 / £466.56 | £608 / £437.76 | -6.2% |
| 23-26 Dec | £720 / £518.40 | booked / not offered | - |
| **6-9 Jan** | £562 / £404.64 | £581 / £418.32 | **+3.4% (was identical)** |
| 12-15 Jan | £547 / £393.84 | £544 / £391.68 | -0.5% |
| **26-29 Jan** | £579 / £416.88 | £579 / £416.88 | **identical** |
| 31 Jan-3 Feb / 1-4 Feb | £547 / £548 -> £393.84 / £394.56 | £551 / £551 -> £396.72 / £396.72 | +0.7% / +0.5% |
| **3-6 Feb** (lead 58) | £575 / £460.00 | £575 / £460.00 | **identical** (0.80, Special offer only) |

- Both flats are still 0.9 x Special offer 20% = **0.72**. Bases are 295, so a-eaglewharf-0212 is not applied.
- EW13 16-19 Dec was not in the tight box although Smoobu has it open (min 3). The cause is NOT CHECKED (it may be search coverage).

### 3. P12 Mile End: Airbnb still sells from 15 Dec

- **Smoobu:** the "Blocked channel" record 14 Dec 2026-29 Jun 2029 is still in its 3 Dec 18:55:26 state; **no block re-added.**
  - The Booking.com 7-15 Dec stay (£1,512.23) was modified 6 Dec 17:34:50 with no amount change. What changed: NOT CHECKED. It already runs past the policy last night (13 Dec).
  - 15-27 Dec is open: **£3,705** (yesterday £3,843).
- **Airbnb: yes, still offered on every stay tested from 15 Dec** (search guests 2; tight 07:07:45-07:08:04Z; wide control 15-18 Dec 07:10:14Z, 185 cards, same card):

| Stay (check-in lead) | Smoobu | Card room | Visible line | x Smoobu |
|---|---|---|---|---|
| 15-18 Dec (8) | £761 | £582.16 | Last-minute -£102.74 (none on the wide card) | 0.765 |
| 17-20 Dec | £823 | £629.59 | none | 0.765 |
| 20-23 Dec | £826 | £631.88 | none | 0.765 |
| 23-26 Dec | £911 | £696.91 | Last-minute -£122.99 | 0.765 |
| 15-22 Dec, 7 n | £1,870 | £1,430.53 | Weekly -£252.47 | 0.765 |
| 6-9 Jan | £643 | £578.70 | none | 0.900 |
| 19-22 Jan | £623 | £560.70 | none | 0.900 |
| 31 Jan-3 Feb (55) | £624 | £561.60 | none | 0.900 |
| **1-4 Feb (56)** | £632 | **£568.80** | none | **0.900** |

- 15-27 Dec would reach the guest at about **£2,834** (0.765; estimate).
- **Handback-aware:** Airbnb (and, assumed, Booking.com; live NOT CHECKED) sells nights we do not manage. Setting: Smoobu > Calendar > 2699998 > re-create the "Blocked channel" block from 15 Dec (except the booked 28 Dec-5 Jan); Airbnb listing 1414703602412646285 > Calendar, close from 15 Dec.
- **Continuing:** update `policy.handbacks.P12`, then fix the 0.9 (§4).

### 4. Hidden Airbnb 0.9 (a-airbnb-rules), day 39: still live; it is a lead rule, not a window to 31 Jan

| Check-in (lead today) | Flats | x Smoobu before visible lines |
|---|---|---|
| 31 Jan (55) | P04 1657, P12, P20, EW13, EW19 | **0.900** |
| **1 Feb (56)** | P12, EW13, EW19 | **0.900** |
| 2 Feb (57) | P05 (2-6 Feb) | **1.000** (Early booking -£47.88) |
| 3 Feb (58) | EW13, EW19 | 1.000 (Special offer 20% only) |
| 3-31 Jan, 28 n | P13 both | 1.000 (no 0.9 on 28-night stays) |

- **Still live.**
- **The window is not "to 31 Jan".** Today 1 Feb (lead 56) has the 0.9 on three listings. Yesterday 31 Jan (lead 56) had it, and 1 Feb (lead 57) did not.
  - On both days, the switch is between **lead 56 and 57 days** (8 weeks). The cut-off moves forward a day each day.
  - Yesterday's date-window reading is refuted.
- **Total: £4,933.44 confirmed / £5,648.11 including estimates** (was £4,773.33 / £5,488.00):
  - **+£131.12 EW19 23-30 Dec** (penny-exact, above);
  - **+£28.99 P05 extension.** The added 1 Feb night paid £260.86 = £341 (user_price at the 6 Dec push) x 0.9 x 0.85, to 1p. The 0.9 share is £341 x 0.85 - £260.86 = £28.99.
- **New: a second, unexplained 0.85 on P05.**
  - On the added night it is **£51.15**: a 4-night stay gets no policy stay discount, and no 0.85 shows on any P05 public card (24-27 Jan 0.900; 2-6 Feb 0.968).
  - **t-p05-0611feb-0412** (still £1,487.14, made 4 Dec, not modified) fits the same pattern: £2,160 x 0.9 x 0.9 x 0.85 = £1,487.16 (2p off). So the 0.6885 may be Long stay 0.9 x hidden 0.9 x this 0.85, even at a 64-day lead. Estimate; the Airbnb breakdown is still not seen. **£456.86 is still unexplained** against £1,944.
- Setting: Smoobu > Channel Manager > Airbnb > each apartment (incl. 3593000 / 3593001) > Default pricing rules. Look for a **56-day / 8-week** rule (not a date-bounded one), and for a P05 rule worth 15%. Keep visible discounts.

### 5. t-p04-doublebook, day 38: 1455 still sells booked December and January nights, and January

| Stay (search guests 2) | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 |
|---|---|---|---|
| **10-13 Dec** | **booked** | **£600.94** | not offered |
| **11-14 Dec** | **booked** | **£596.35** | not offered |
| **16-19 Dec** | **booked** | **£594.06** | not offered |
| **16-20 Dec** | **booked** | **£763.12** | not offered |
| **2-5 Jan** | **booked** | **£599.41** (£625.47 yesterday) | not offered |
| **2-4 Jan (2 n)** | **booked** | **£451.77** | not offered |
| 13-16 Dec | open £447 | £574.17 | £341.95 (Last-minute -£60.35) |
| 20-23 Dec | open £486 | not offered | £371.78 |
| 4-7 / 4-11 / 25-28 Jan; 31 Jan-3 Feb; 1-4 Feb | open | £613.14 / £1,184.15 / £617.60 / £619.40 / £620.30 | offered except 1-4 Feb |

- **Yes:** 1455 still sells 10-14 and 16-20 Dec, and 2-5 and 2-4 Jan, all booked on 1657. It sells every January / early-February stay tested.
- 1657 is not offered 1-4 Feb because Smoobu has **min 4 on 1-5 Feb**, which closes yesterday's gap.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec, 16-19 Dec and 2-4 Jan now; then block everything, or unlist and map it to 3562176.

### 6. +15% markup, Scott Ellis offer and block, P13 Monthly, P04, P20

- **t-bcom-markup-2511: still 0 of 5** (WAF 07:13:29Z). The new P11 stay cannot settle it (§1). For a screenshot, Corentin can compare **P11 12 Dec Standard against Smoobu £249: expect £287**, or 13 Dec £188: expect £217.
- **Scott Ellis Special offer 20%: still on (day 16).** Every card is 0.9 x 0.8 = **0.7200** (search guests 4, 07:09:05-07:09:10Z):

| Stay | Smoobu | Card room | Gap |
|---|---|---|---|
| 10-13 Dec | £1,123 (blocked) | **not offered** | - |
| 13-16 Dec | £946 | £681.12 | -£264.88 |
| **29 Dec-2 Jan** | £2,358 | **£1,697.76** | **-£660.24** (of which the offer is -£424.44) |
| 7-10 Jan | £856 | £616.32 | -£239.68 |

  - **10-12 Dec block:** the existing Smoobu block was changed on 6 Dec 11:32:10 from 20 Nov-10 Dec to **22 Nov-13 Dec**. It is a block, not a booking; who changed it and why: NOT CHECKED. Airbnb respects it (10-13 Dec not offered). Booking.com: NOT CHECKED (WAF).
  - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin to keep or end).
- **P13 3064856 Monthly 25% (t-p13-monthly25-0512): unchanged.**
  - 3-31 Jan, 28 n, search guests 4: Monthly **-£1,316.50 = 25.0%** of £5,266. The policy 20% would be £1,053.20, so the extra is **-£263.30**.
  - 3090701: -£1,050.60 = 20.0% of £5,253.
  - Both also show "Airbnb monthly stay savings" (-£127.08 / -£134.92). Who funds that: NOT CHECKED.
  - Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
- **P04 1657:**
  - Weekly **18%**: 4-11 Jan -£167.00 = 18.0% of £927.90. The policy 15% leaves **-£27.81** extra.
  - Last-minute 15%: 13-16 Dec -£60.35.
  - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts. Set Weekly to 15% and Last-minute to 0%.
- **P20 capacity: day 19, not changed.**
  - 26-27 Dec at 6 search guests is still offered: £485.99 = (0.9 x £583 + £40 extra-guest) less Last-minute -£78.71.
  - Setting: Airbnb listing 1791529331262420081 > Guests 4 (Corentin to confirm or revert).

### 7. Discount stacking seen (7 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead under 28 days | hidden 0.9 + Last-minute 15% (shown as a line or folded in) | **0.765** (P04, P12, P13, P20) |
| Airbnb, check-in lead 28-56 days | hidden 0.9 | **0.900** (P04, P05, P12, P20) |
| Airbnb, check-in lead 57+ days | no hidden 0.9; Early booking on 60+ day nights | 0.968 (P05 2-6 Feb) |
| Airbnb P12 / P13, 7 n | hidden 0.9 + Weekly 15% | 0.765 |
| Airbnb P04, 7 n | hidden 0.9 + Weekly 18% | 0.738 |
| Airbnb P13, 28 n | Monthly 25% (3064856) / 20% (3090701) + Airbnb monthly savings | 0.726 / 0.774 guest-facing |
| Airbnb Scott Ellis, Eagle Wharf 13/19 | hidden 0.9 + Special offer 20% (no Weekly on top: EW19 23-30 Dec, paid) | **0.720**; 0.800 from lead 57 |
| Airbnb P05 bookings (paid, not on cards) | hidden 0.9 + unexplained 0.85 | 0.765 (1 Feb night); 0.6885 (6-11 Feb) |
| Booking.com P11 (paid) | plan + promotions not visible | 0.763 x Smoobu = 0.662 x expected Standard (-33.8%) |
| Booking.com, all flats (displayed) | Mobile / Genius / Early Booker / Weekly or NR plans (policy) | NOT CHECKED live (WAF) |

### 8. Parity table

Columns:
- **Expected** = Smoobu x policy (Airbnb 0%; Booking.com +15% ceil per night; weekly 15% at 7+, monthly 20% at 28+).
- **Displayed** = room after visible discounts, before taxes, cleaning excluded.
- **Search guests** is a search parameter.

Each Airbnb row's source is `ch07/air/<tag>.json` and the matching 7 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P11** | Booking.com (paid) | **9-12 Dec, booked 7 Dec** | - | £659 | £759 Standard | paid £502.80 incl. VAT (cleaning £149 separate) | **-33.8%** (-£256.20) | FLAG (size of stacking; plan NOT CHECKED) | Smoobu price-elements 07:05:16Z |
| P11 | Booking.com live | nights 12-14 Dec (out 15) | 2 | £605 | £698 | NOT CHECKED: AWS WAF 07:13:29Z | - | - | ch07/bk/search.html |
| P11 | Airbnb | 12-15 / 12-14 / 9-12 Dec | 2 | £605 / £437 / booked | not listed (policy) | not offered | n/a | OK | p11t_1215dec 07:07:34Z, p11t_1214dec, p11t_0912dec, p11w_1215dec |
| P11 | Vrbo | 12-15 Dec | - | £605 | £653.40 (model +8%, unconfirmed) | NOT CHECKED: proxy 403 07:13:29Z | - | - | - |
| P12 | Airbnb | 15-18 Dec (8) | 2 | £761 | £761.00 | £582.16 | -23.5% (-£178.84) | FLAG (+ post-handback in that view) | p12t_1518dec 07:07:45Z |
| P12 | Airbnb | 17-20 / 20-23 / 23-26 Dec | 2 | £823 / £826 / £911 | same | £629.59 / £631.88 / £696.91 | -23.5% each | FLAG | p12t_1720dec, p12t_2023dec, p12t_2326dec |
| P12 | Airbnb | 15-22 Dec, 7 n | 2 | £1,870 | £1,589.50 (weekly) | £1,430.53 | -10.0% (-£158.97) | FLAG | p12t_1522dec 07:07:52Z |
| P12 | Airbnb | 6-9 / 19-22 Jan; 31 Jan-3 Feb; 1-4 Feb (56) | 2 | £643 / £623 / £624 / £632 | same | £578.70 / £560.70 / £561.60 / £568.80 | -10.0% each | FLAG | p12t_0609jan, p12t_1922jan, p12t_3103feb, p12t_0104feb |
| P04 1657 | Airbnb | 13-16 / 20-23 Dec | 2 | £447 / £486 | same | £341.95 / £371.78 | -23.5% each | FLAG | p04_1316dec, p04_2023dec |
| P04 1657 | Airbnb | 4-7 Jan (28) | 2 | £504 | £504.00 | £430.51 | -14.6% (Last-minute on 4 Jan folded) | FLAG | p04_0407jan 07:11:33Z |
| P04 1657 | Airbnb | 25-28 Jan; 31 Jan-3 Feb (55) | 2 | £417 / £419 | same | £375.30 / £377.10 | -10.0% each | FLAG | p04_2528jan, p04_3103feb |
| P04 1657 | Airbnb | 4-11 Jan, 7 n | 2 | £1,031 | £876.35 (weekly) | £760.90 | -13.2% (-£115.45) | FLAG | p04_0411jan 07:11:42Z |
| **P04 unsynced 1455** | Airbnb | **10-13 / 11-14 / 16-19 / 16-20 Dec; 2-5 / 2-4 Jan** | 2 | **booked** | not for sale | **£600.94 / £596.35 / £594.06 / £763.12 / £599.41 / £451.77 incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec ... p04_0204jan |
| P05 | Airbnb | 24-27 Jan (48) | 6 | £1,072 | £1,072.00 | £964.80 | -10.0% | FLAG | p05t_2427jan 07:09:50Z |
| P05 | Airbnb | 2-6 Feb (57) | 6 | £1,508 | £1,508.00 | £1,460.12 | -3.2% (Early booking, visible) | OK (visible) | p05t_0206feb 07:09:52Z |
| P05 | Airbnb (paid) | 1 Feb night added to 29 Jan-2 Feb | - | £341 | £341.00 | £260.86 | -23.5% (-£80.14) | FLAG (0.9 + unexplained 0.85) | Smoobu price-elements 07:05:16Z |
| P13 3064856 / 3090701 | Airbnb | 13-16 Dec (6) | 4 | £505 / £618 | same | £386.32 / £472.76 | -23.5% each | FLAG | p13t_1316dec 07:09:42Z |
| P13 3064856 / 3090701 | Airbnb | 3-10 Jan, 7 n | 4 | £1,382 / £1,427 | £1,174.70 / £1,212.95 | £1,057.22 / £1,091.64 | -10.0% each | FLAG | p13t_0310jan 07:09:43Z |
| **P13 3064856** | Airbnb | **3-31 Jan, 28 n** | 4 | £5,266 | £4,212.80 (monthly 20%) | £3,949.50 host side (£3,822.42 after the Airbnb line) | **-6.3% (-£263.30)** | **FLAG** | p13t_0331jan 07:09:47Z |
| P13 3090701 | Airbnb | 3-31 Jan, 28 n | 4 | £5,253 | £4,202.40 | £4,202.40 host side (£4,067.48 after the Airbnb line) | 0.0% | OK | p13t_0331jan |
| P20 | Airbnb | 14-18 Dec (7) | 2 | £1,163 | £1,163.00 | £889.68 (Last-minute -£157.02) | -23.5% (-£273.32) | FLAG | p20t_1418dec 07:09:13Z |
| P20 | Airbnb | 26-27 Dec | **6** | £583 | not for sale (max 4) | £485.99 (incl. £40 extra guest) | - | FLAG (guests) | p20t_2627dec6 07:09:19Z |
| P20 | Airbnb | 7-10 Jan; 31 Jan-3 Feb (55) | 2 | £614 / £617 | same | £552.60 / £555.30 | -10.0% each | FLAG | p20t_0710jan, p20t_3103feb |
| P20 | Airbnb | 1-4 Feb | 2 | £611 | - | not offered (Smoobu min 4 on 1 Feb) | n/a | OK | p20t_0104feb 07:09:34Z |
| Scott Ellis 3588993 | Airbnb | 13-16 Dec / **29 Dec-2 Jan** / 7-10 Jan | 4 | £946 / £2,358 / £856 | same | £681.12 / **£1,697.76** / £616.32 | -28.0% each | FLAG | se_t1316dec, se_t2902jan, se_t0710jan |
| Scott Ellis 3588993 | Airbnb | 10-13 Dec | 4 | blocked | not for sale | not offered | n/a | OK | se_t1013dec 07:09:05Z |
| **EW19** | Airbnb (paid) | **23-30 Dec, 7 n, booked 6 Dec** | - | £1,639 (user_price) | £1,393.15 (weekly) | £1,180.08 | **-15.3% (-£213.07)** | FLAG | Smoobu price-elements; PriceLabs raw 6 Dec |
| **EW19** | Airbnb | **30 Dec-3 Jan** / 31 Dec-4 Jan | 2 | £1,310 / £1,178 | same | **£943.20** / £848.16 | -28.0% each | FLAG | ews_3003jan 07:08:25Z, ews_3104jan |
| EW13 / EW19 | Airbnb | 15-18 / 18-22 / 20-23 Dec | 2 | §2 | same | §2 | -28.0% each | FLAG | ews_1518dec, ews_1822dec, ews_2023dec |
| EW13 / EW19 | Airbnb | 6-9 / 12-15 / 26-29 Jan; 31 Jan-3 Feb; 1-4 Feb (56) | 2 | §2 | same | §2 | -28.0% each | FLAG (identical 26-29 Jan) | ews_0609jan ... ews_0104feb |
| EW13 / EW19 | Airbnb | 3-6 Feb (58) | 2 | £575 / £575 | same | £460.00 / £460.00 | -20.0% | FLAG (+ identical) | ews_0306feb 07:09:00Z |
| all flats | Booking.com live | - | - | - | - | NOT CHECKED: AWS WAF 07:13:29Z | - | - | ch07/bk/search.html |
| all | Vrbo / Agoda / Direct | - | - | - | - | NOT CHECKED: proxy 403 / not tried / no URL | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:
- Scott Ellis 29 Dec-2 Jan **£660.24**;
- EW19 NYE 30 Dec-3 Jan **£366.80**;
- P20 14-18 Dec £273.32;
- Scott Ellis 13-16 Dec £264.88;
- P13 3064856 28 n monthly excess £263.30.
Realised today: P11 9-12 Dec -£256.20 vs expected Standard (stacking, settled in size); EW19 23-30 Dec -£213.07 vs policy weekly.

### 9. Net to owner per £100 Smoobu base (`channel_economics`), and `rate_leak_next_30` (VAT-corrected)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb observed 0.900 / 0.765 / 0.720 | £90.00 / £76.50 / £72.00 | £76.05 / £64.64 / £60.84 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |
| **P11 Booking.com 9-12 Dec (paid)** | £76.30 | **£62.57** (after 18.0% booster) |
| **EW19 Airbnb 23-30 Dec (paid, on user_price)** | £72.00 | **£60.84** (15.5%) |

- The pack's `channel_economics.warnings` is empty, and the model ordering holds.
- **The paid P11 Booking.com stay netted £62.57 per £100, about the same as the Airbnb 0.720 tier (£60.84) and below the Airbnb 0.765 tier (£64.64).** So Booking.com does not net at least what Airbnb nets on this stay. The rule is met only if the 0.765 Airbnb tier is the comparison and the booster is off.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): **NOT CHECKED** (WAF; Vrbo and Agoda unreachable; no direct URL).

**`rate_leak_next_30` (kpi_pack 7 Dec, per property), VAT note applied**
- Booking.com nights are multiplied by 1.2, because PriceLabs `booked_adr` is ex-VAT for Booking.com.
- Blank-ref nights (Scott Ellis, Eagle Wharf; 35 n) are dropped.
- `ch07s/vat07.py` reproduces the pack unadjusted.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -35.9% (14 n) | -35.9% | all Airbnb |
| P05 | -7.3% (18 n) | -7.3% | all Airbnb |
| P06 | -28.1% (3 n) | -28.1% | all Airbnb |
| **P11** | -28.6% (10 n) | **-14.3%** | all Booking.com. **The new 9-11 Dec nights are not in the pack** (PriceLabs refreshed 00:27:38Z, before the booking); alone they are -23.7% incl. VAT |
| **P12 (handback-aware, the pack)** | -49.3% (6 n: 8-13 Dec) | **-39.2%** | `booked_price` on booked nights is still repriced upward (289-346), so this is overstated |
| P12 (continuing) | -45.4% (15 n) | -34.5% | adds 14 Dec and 29 Dec-5 Jan |
| P13 | -45.6% (4 n) | **-34.8%** | all Booking.com |
| P20 | -39.2% (18 n) | -39.2% | all Airbnb |

### 10. Fees and min stay

**Fees**
- P11 Booking.com cleaning £149.00 on the new stay, as on every P11 Booking.com record. EW19 Airbnb cleaning £150 plus an extra-guest fee of £210.
- Cards reconcile with cleaning P04 £142, P05 £195, P12/P13/P20/Scott Ellis/Eagle Wharf £150. P20: +£40 at 6 search guests.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay**
- **P11: 8 Dec is min 3 between two booked stays, so it is unsellable** (Reyhan DSO 8-16 Dec). 12-13 Dec min 3. 17-18 Dec min 2. Booking.com plan minimums: NOT CHECKED.
- P12: Airbnb offers 3-night stays from 15 Dec, consistent with Smoobu min 3.
- EW19: 30 Dec min 4, so 30 Dec-2 Jan (3 n) is not offered and 30 Dec-3 Jan is (consistent).
- P04 1657 / P20: not offered 1-4 Feb, consistent with Smoobu min 4 from 1 Feb. 1455 offers 2-4 Jan (2 n), below the P04 3-night rule (policy `min_stay_rule`) and on booked nights.

### Issues ordered by £ impact

1. **Critical (Corentin, today): P12 still sold past the handback on Airbnb, with no re-block.**
   - Every stay tested from 15 Dec is offered at 0.765 (15-27 Dec Smoobu £3,705, about £2,834 to the guest); January and 1 Feb at 0.9.
   - Decide: **handed back** (Smoobu > Calendar > 2699998: re-block 15-27 Dec and from 6 Jan; close Airbnb 1414703602412646285 > Calendar) or **continuing** (update `policy.handbacks.P12`; fix the 0.9).
2. **Critical: hidden Airbnb 0.9 (a-airbnb-rules), day 39: £4,933.44 confirmed / £5,648.11 including estimates** (+£131.12 EW19 23-30 Dec, +£28.99 P05 extension).
   - **It is a check-in lead rule of 56 days, not a window to 31 Jan.** Today 1 Feb (lead 56) has it on P12, EW13 and EW19; lead 57+ does not.
   - New: an unexplained 0.85 on two P05 bookings (£51.15 on the added night; it also fits 6-11 Feb). t-p05-0611feb-0412 is still £456.86.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules. Look for an 8-week rule, and a 15% rule on P05.
3. **Critical: P11 rebooked 9-12 Dec on Booking.com at £502.80 (£167.60/n), 0.763 x Smoobu, -23.7% vs PriceLabs.**
   - Net -£360.81 vs the cancelled stay. The +25% (a-p11-rebook-0612) was not applied (about £124 more, estimate). Rate plan NOT CHECKED. Commission 18.0% (booster).
   - **8 Dec is now an unsellable 1-night orphan under Reyhan's min 3** (£201). Confirm or revert: PriceLabs 3064196 + Vrbo > DSO 8-16 Dec > 8 Dec min 1.
   - Booking.com since 24 Oct: **33 / 17 / 16 continuing; 32 / 16 / 16 handback-aware.**
   - t-p11-cancel-0612 (payout / policy): still open.
4. **Critical: unsynced 1455 still sells booked nights, day 38:** 10-14 and 16-20 Dec, 2-5 Jan (£599.41) and 2-4 Jan (£451.77), plus every January / February stay tested.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block now; then unlist or map to 3562176.
5. **High: Scott Ellis Special offer 20%, day 16.** 29 Dec-2 Jan sells at £1,697.76 (-£660.24 vs Smoobu; the offer is -£424.44).
   - The 10-12 Dec nights are a block (Smoobu block extended to 13 Dec on 6 Dec 11:32:10), honoured on Airbnb; Booking.com NOT CHECKED.
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
6. **High: Eagle Wharf.**
   - EW19's new stay is **Airbnb 23-30 Dec** (£1,180.08, £168.58/n, 0.72 penny-exact, no Weekly: -£213.07 vs the policy weekly).
   - **t-ew19-nye-0612: NYE 30 Dec-3 Jan is now offered**, at £943.20 room (Smoobu £1,310, -£366.80).
   - The twins are no longer identical except 26-29 Jan and 3-6 Feb. Both are still at 0.72.
   - Settings: Airbnb host 551951609 > listings 1830618525454456201 / 1831296715867275872 > Discounts > New listing promotion; PriceLabs 3593001 base 295 -> 289 (a-eaglewharf-0212).
7. **High: P13 3064856 Monthly 25% vs policy 20%: -£263.30** on 3-31 Jan.
   - Setting: Airbnb listing 1571600691689064213 > Pricing > Discounts > Monthly 20%.
8. **High: t-bcom-markup-2511 still 0 of 5** (WAF). The P11 booking fits either +15% with -33.8% stacking or 0% with -23.5%. Screenshot P11 12 Dec Standard (expect £287 on £249).
   - Same stay netted £62.57 per £100, at or below Airbnb's observed tiers.
9. **High: P04 1657 Weekly 18% vs 15%** (-£27.81 extra on 4-11 Jan) and Last-minute 15% (-£60.35 on 13-16 Dec).
   - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts.
10. **Medium: P20 capacity 6, day 19** (+£40 at 6 search guests). Setting: Airbnb listing 1791529331262420081 > Guests 4 (confirm or revert).

Data gaps:
1. Booking.com live (Standard vs Smoobu, derived plans, plan minimums, the P11 9-12 Dec rate plan, P11 cancellation policy and payout, Scott Ellis 10-12 Dec closure, same-date ordering): NOT CHECKED (AWS WAF 07:13:29Z, not circumvented).
2. Vrbo (proxy 403, incl. P11 Vrbo 12037367), Agoda (not tried) and Direct (no URL): NOT CHECKED. Vrbo +8% and Direct -10% are unconfirmed defaults.
3. Why EW19 29 Dec-3 Jan was hidden on 6 Dec; why EW13 16-19 Dec was not in today's tight box; what changed on the P12 7-15 Dec record (6 Dec 17:34:50); who extended the Scott Ellis block: NOT CHECKED.
4. The source of the P05 0.85 (Airbnb guest breakdowns for 29 Jan-2 Feb and 6-11 Feb), and the Smoobu Default pricing rules screen for the 56-day rule: NOT CHECKED. Who funds the "Airbnb monthly stay savings" line: NOT CHECKED.
5. Smoobu's time zone for `created` / `modifiedAt` (whether the P11 booking at 01:51 was after the 00:27:39Z push): NOT CHECKED.
6. `prices.csv` still has `booked_price` repriced on booked P12 nights (pack gap overstated); for the PriceLabs agent.
