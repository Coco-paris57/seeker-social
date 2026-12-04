## Channel parity

Run date D = 2026-12-04 (Friday, GMT). I read `data/policy.json` first. I do not re-raise what it settles:
- the 15% weekly / 20% monthly stay discounts;
- Booking.com promotion stacking (I report its size only);
- the Visibility Booster;
- the +15% Booking.com markup and the derived rate plans;
- P13 = one flat;
- the P02/P03/P06/P07 blocks and the P14 setup.

The P12 handback is **not** settled any more: its block was removed (§1). I report both views.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 4 Dec-28 Feb, fetched **2026-12-04T07:21:39Z** (`ch04/smoobu_rates04.json`).
- **Smoobu GET `/api/reservations`**:
  - modifiedFrom 3 Dec, with cancellations, at 07:21:40Z, plus `/price-elements`;
  - a per-apartment read of 2699998, 1 Dec 2026-31 Dec 2027;
  - amounts, dates and types only; no guest fields kept (`ch04/smoobu_mod04.json`).
  - Smoobu times are read as UK local (= UTC in December). PriceLabs gives booked_date 4 Dec for the P05 stay created at Smoobu 00:10, which is consistent with that.
- **PriceLabs**, one call at a time:
  - `get_user_logs` (listing 2699998, 2-4 Dec): 14 entries, all Reyhan;
  - `get_listing_prices` 3166592, 1-18 Feb;
  - `get_listings` 3593000/3593001.
  - Plus the Dispatcher's raw files `data/snapshots/2026-12-04/raw/`.
- **Live Airbnb:** plain public airbnb.co.uk map searches (curl), every page read, **07:23:26Z-07:28:04Z**, so 2-7 minutes after the Smoobu read (`ch04/air/*.json`: URL, dates, search guests, timestamp).
  - Tight boxes (about 650 m) for P05, P12, P13, P20, Scott Ellis and Eagle Wharf; the wide box for P04. Every search was 1-6 pages, under the 15-page cap (one wide P12 control had 13 pages).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P05 £195, P12/P13/P20/Scott Ellis/Eagle Wharf £150.
  - Room pages for P12 and Eagle Wharf 13 were read at 07:26:05-07:27:18Z (`ch04/pg/`). They load price client-side, so **they cannot show availability**. I use search cards only.
- `data/snapshots/2026-12-04/channel_checks.csv` did not exist. I copied it forward from 3 Dec and **appended 42 rows** under `flock .channel_checks.csv.lock` (1,050 rows now).
- **Booking.com live: NOT CHECKED.** One plain search (Mile End, 14-17 Dec, 2 adults) at 07:26:23Z returned HTTP 202 with an AWS WAF challenge (`ch04/bk/search.html`). I did not try to get past it.
- **Vrbo / Agoda: NOT CHECKED** (the egress proxy refused vrbo.com / agoda.com on 2 Dec; not retried). **Direct: NOT CHECKED** (no URL).
  - Booking.com +15% and Airbnb 0% are in policy.
  - **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`. Scripts are in `ch04s/`; the card summary is `ch04s/summ.txt`.)

### 1. P12 Mile End: the handback block was removed, then Booking.com sold 28 Dec-6 Jan

**Timeline (3 Dec, UTC; Smoobu record and PriceLabs logs)**

| Time | Event |
|---|---|
| 17:56:05-18:14:37Z | Reyhan adds PriceLabs DSOs on 2699998: min 3 on 7-26 Dec; 27 Dec min 7; 28 Dec-1 Jan min 5; **2 Jan-28 Feb -2%**; 21-25 Dec +5%; 26-27 Dec +5% min 2 |
| 18:14:50Z / 18:14:56Z | PriceLabs push; **base 284 -> 299** (Reyhan, "reviewPrices") |
| **18:55:26** | **Smoobu "Blocked channel" record 14 Dec 2026-29 Jun 2029 (created 14 Sep) becomes type "cancellation"**: the handback block was deleted. Policy says 14 Dec 2026-21 Oct 2027; the record ran to 29 Jun 2029. |
| **19:12** (modified 19:14:23) | **Booking.com 28 Dec-6 Jan (9 n) created**, type "modification of booking" (live) |

**So this is not an overbooking or a sync failure.** The block was removed 17 minutes before the booking, and Reyhan had set Christmas min-stays and prices on P12 in the hour before. Smoobu records no user on the block change, so who deleted it is NOT CHECKED.
- Today Smoobu shows P12 **open every night 14 Dec 2026 onward** apart from 28 Dec-5 Jan: no block of any kind is left on 2699998.
- 14-27 Dec is priced 222/215/217/225/242/276/252/282/281/287/284/283/294/298 = **£3,658**, min 3 (26-27 Dec min 2). From 6 Jan it is £202, £199, ...

**Smoobu price elements (amounts only)**

| Element | £ |
|---|---|
| Base Price (room, incl. VAT) | **£1,853.07** (£205.90/n) |
| of which VAT | £308.85 (room ex-VAT **£1,544.22 = £171.58/n = PriceLabs ADR**, so the PriceLabs ADR is ex-VAT) |
| Cleaning fee | £150.00 |
| Total | £2,003.07 |
| Commission | **£300.46 = 15.0% of the total** (no Booster uplift) |

**Paid per £100 of Smoobu**

| Reference for 28 Dec-5 Jan | Sum | Guest room incl. VAT | Room ex-VAT | Host net room after 15% |
|---|---|---|---|---|
| **Smoobu = PriceLabs `user_price` pushed 18:14:50Z, live at 19:12** (312/327/336/335/302/282/202/195/202; still the Smoobu values today, no later P12 push) | **£2,493** | **£74.33** | £61.94 | £63.18 |
| Smoobu 3 Dec 07:21Z, nights then UNAVAILABLE (344/360/389/388/353/329/238/231/236) | £2,868 | £64.61 | £53.84 | £54.92 |

- **Against the Booking.com Standard expected at +15%** (ceil per night):
  - on the 18:14Z values, £2,873, so the guest paid **0.645 (-35.5%)**;
  - on the 07:21Z values, £3,302, so **0.561**.
- **Stack:** no combination of the known promotions fits exactly (the nearest is Weekly 15% x Genius 15% x Mobile 10% = 0.650, 0.8% off). The 9-night stay qualifies for the Weekly plan. The layer breakdown is NOT CHECKED (Booking.com reservation detail; WAF).
- **The +15% markup** cannot be read from a booking. t-bcom-markup-2511 stays **0 of 5**.

**Is P12 bookable on Airbnb 14-27 Dec? NO (public search, 07:23-07:28Z).**
- Listing 1414703602412646285 is **offered 7-10 Dec** (£548.50 room = 0.765 x Smoobu £717) and **10-13 Dec** (£611.99 = 0.9 x £800, then Last-minute -£108.01).
- It is **not offered** for any of these, all open in Smoobu:
  - 13-16, 14-17, 14-21, 17-20, 20-23 and 23-26 Dec;
  - 6-9 and 19-22 Jan.
- 28 Dec-2 Jan is not offered either, which is consistent with the booking.
- So Airbnb still holds P12 closed from 14 Dec, while Booking.com evidently saw 28 Dec-6 Jan as open. Whether Booking.com now sells 14-27 Dec: NOT CHECKED (WAF). Smoobu sends it open.
- The Vrbo copy: NOT CHECKED.

**Two views for Corentin (policy.handbacks.P12 still says last night 13 Dec "unless anything changes")**
- **Handback-aware (policy as written):** the booking is on a night we no longer manage. Smoobu now leaves Booking.com (and anything else synced) free to sell P12 every night to mid-2029.
  - Setting: Smoobu > Calendar > 2699998: re-create a "Blocked channel" block 14-27 Dec and 6 Jan 2027 onward, and decide with the owner about the 28 Dec-6 Jan stay.
- **Continuing:** +9 booked nights, +£1,853.07 room (+£1,544.22 ex-VAT).
  - The KPI pack is still handback-aware for P12. It understates P12's next-30 (it counts 2 booked nights, 5-6 Dec, not 29 Dec-2 Jan) and its forward revenue.
  - Airbnb is missing 14-27 Dec (Smoobu £3,658) and January.
  - Setting: Airbnb listing 1414703602412646285 > Calendar / Availability (check the blocked dates and the availability window from 14 Dec), plus Smoobu > Channel Manager > Airbnb sync for 2699998.
  - Then update policy.handbacks.P12.
- **Reyhan's P12 edits to confirm or revert** (they go against "cut PriceLabs discounts"): 2 Jan-28 Feb -2%. Base 284 -> 299 and +5% on 21-27 Dec are rises.

### 2. P05 St John's Wood Airbnb 6-11 Feb (made 4 Dec 00:10, lead 64-68 days)

| Smoobu price element | £ |
|---|---|
| Base Price (room) | **£1,487.14** (£297.43/n = PriceLabs ADR) |
| Cleaning fee | £195.00 (= Smoobu / policy) |
| Total | £1,682.14 |
| Commission (15.5% of total) | £260.73; "Cancellation Payout" (Smoobu's standard Airbnb label = host payout) £1,421.41 |

- **Reference at booking.** Smoobu 3 Dec 07:21Z was 450/430/430/425/425 = **£2,160**. P05 was not pushed again until 4 Dec 06:54Z. PriceLabs `booked_price` today is also £2,160.
- **Paid = 0.6885 x £2,160** (£68.85 per £100; host net £58.18). That equals **0.9 x 0.9 x 0.85 = £1,487.16, 2p off**.
- **Today's live P05 cards at the same lead show different terms** (6 searched, 07:23:32-34Z):
  - 11-15 Feb (4 n): card = **Smoobu exactly (no hidden 0.9)**, then "Early booking discount" **12%** = 0.880;
  - **11-16 Feb (5 n): Smoobu exactly, then "Long stay discount" 10% only = 0.900.** Early booking does not stack with it;
  - 1-5 Feb (4 n): Smoobu exactly; Early booking 12% on the nights at 60+ days only (2-4 Feb, £141.48 = 12% of £1,179) = 0.907.
- **So the hidden 0.9 is NOT on any card at 59+ days lead.** Today it shows up to at least 52 days: P04 25-28 Jan, and Eagle Wharf 19-22 Jan at 0.9. Eagle Wharf 2-5 Feb (lead 60) is at 1.0 x Smoobu.
- On today's visible terms, a 5-night stay at this lead would be **0.90 x £2,160 = £1,944.00**. The paid room is **-£456.86 (-23.5%) below that, unexplained**. The residual 0.765 equals the hidden 0.9 x Last-minute 15% stack seen inside 28 days, but no rule seen today applies it at 64 days.
- **Which layers:** Long stay 10% at 5 nights is likely (it is on the 11-16 Feb card). The hidden 0.9 and a 15% layer are only inferred from the fit. Not confirmed.
- **a-airbnb-rules is NOT changed:** **£4,662.77 confirmed / £5,377.44 including estimates.** If Corentin's Airbnb breakdown shows a 0.9 layer, add **£165.24** (£1,652.38 without it, against £1,487.14), making £4,828.01 / £5,542.68.
  - Setting to read: Airbnb > Reservations > P05 6-11 Feb > guest price breakdown.

### 3. t-p04-doublebook, day 35: 1455 still sells the booked nights, and January

| Stay (2 searched) | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 | Source (`ch04/air/`) |
|---|---|---|---|---|
| **10-13 Dec** | **booked** | **bookable £600.94** | not offered | p04_1013dec 07:23:26Z |
| **11-14 Dec** | **booked** | **bookable £596.35** | not offered | p04_1114dec 07:23:31Z |
| **16-19 Dec** | **booked** | **bookable £594.06** | not offered | p04_1619dec 07:23:37Z |
| **16-20 Dec** | **booked** | **bookable £763.12** | not offered | p04_1620dec 07:23:43Z |
| **2-4 Jan** | **booked** | **bookable £510.50** | not offered | p04_0204jan 07:23:49Z |
| **2-5 Jan** | **booked** | **bookable £684.20** | not offered | p04_0205jan 07:23:53Z |
| 7-10 Dec | open £480 | £584.11 | £367.19 | p04_0710dec 07:23:59Z |
| 20-23 Dec | open £613 | not offered | £468.94 | p04_2023dec 07:24:04Z |
| **4-7 / 4-11 / 14-17 / 25-28 Jan** | open | **£639.20 / £1,184.15 / £617.60 / £617.60** | £385.20 / £721.77 / £394.20 / £385.20 | p04_0407jan ... p04_2528jan 07:24:10-33Z |

- **Yes:** 1455 still sells 10-13, 11-14 and 16-20 Dec and 2-5 Jan, all booked on 1657.
- It sells every January stay tested, alongside 1657 on the same nights.
- Every 1455 card is the same to the penny as on 3 Dec (static calendar). It is still closed from 20 Dec.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec, 16-19 Dec and 2-4 Jan now; then block everything, or unlist and map to 3562176.

### 4. Eagle Wharf 13 / 19: still 0.72; identical only by coincidence

| Stay (2 searched) | 13 Smoobu / card room | 19 Smoobu / card room | Stack |
|---|---|---|---|
| 14-17 Dec | £510 / **not offered** | £617 / £444.24 | 0.9 x 0.8 |
| 18-22 Dec | £863 / £621.36 | £866 / £623.52 | 0.72 both |
| 29 Dec-3 Jan | booked / not offered | £1,336 / **£961.92** | 0.72 |
| 12-15 Jan | £538 / £387.36 | £537 / £386.64 | 0.72 both |
| 19-22 Jan | £567 / £408.24 | £569 / £409.68 | 0.72 both |
| **2-5 Feb (lead 60)** | £610 / £488.00 | £644 / £515.20 | **0.80: no hidden 0.9, Special offer 20% only** |

- **Not identical on any date tested today.** 12-15 Jan, identical on 3 Dec, is now 0.2% apart. The other dates are 0.2-0.4% apart, and 2-5 Feb is 5.3% apart.
- Every card is exactly 0.72 x Smoobu inside about 52 days, and 0.80 at 60 days.
- **Eagle Wharf 13 is not offered on 7-10 and 14-17 Dec**, although Smoobu has it open (181-210 and 167-176, min 3). On 3 Dec 14-17 Dec was offered at £365.76. Smoobu has no new 13 reservation since 3 Dec. Cause: NOT CHECKED (an Airbnb-side block, or Airbnb ranking it under the 19 twin).
- **a-eaglewharf-0212 not applied:** both bases are still 295 (`listing_data.json`), the 20% Special offer and the hidden 0.9 are still live, and 19 was last pushed 3 Dec 20:51Z.

### 5. Scott Ellis, P20 capacity, P04 discounts

- **Scott Ellis Special offer 20%: still on (day 13).** Every card is 0.9 x Smoobu x 0.8 = 0.7200 (4 searched):

  | Stay | Card room | vs Smoobu |
  |---|---|---|
  | 10-13 Dec | £815.04 | -£316.96 |
  | **29 Dec-2 Jan** | **£1,870.56** | **-£727.44**; offer -£467.64 |
  | 7-10 Jan | £617.76 | -£240.24 |

  - Smoobu = PriceLabs on all three (0 mismatches on these stays).
  - Not offered on the P05 Feb searches (box edge).
  - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin to keep or end).
- **P20 capacity: day 16, not changed.**
  - 26-27 Dec: 2 searched £484.24 (0.765); **6 searched £524.24 (+£40)**. Last-minute 15% is applied to the room before the £40 extra-guest charge.
  - Setting: Airbnb listing 1791529331262420081 > Guests: 4 (Corentin to confirm or revert; policy max 4).
- **P04 (1657):**
  - **Last-minute 15% on:** 7-10 Dec -£64.81, 20-23 Dec -£82.76.
  - **Weekly 18%:** 4-11 Jan -£158.43 = 18.0% of £880.20. Policy expects 15%, so the extra 3% is **-£26.41**.
  - The 1657 cards are now exactly 0.900 / 0.765 x Smoobu, and Smoobu = PriceLabs on P04 today (3 Dec: 5 mismatches).
  - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts. Set Last-minute to 0% and Weekly to 15%.
- **P13:**
  - 13-16 Dec: 0.765 (Last-minute 15% line), twins £475.83 / £481.94, 1.3% apart.
  - 3-8 Jan (5 n): **Long stay 10%** (-£87.12 / -£87.39) on top of the 0.9, i.e. 0.810.

### 6. Booking.com: 31 / 16 / 15; t-bcom-markup-2511 still 0 of 5

| Since 24 Oct (mapped flats; P04 20-23 Nov triplicate counted once; room incl. VAT) | 3 Dec | **4 Dec** |
|---|---|---|
| Gross | 30, £21,277.81 | **31, £23,130.88** |
| Still confirmed | 15, £10,135.82 | **16, £11,988.89** |
| Cancelled | 15, £11,141.99 (52.4% of £) | **15**, £11,141.99 (**48.2%** of £; 48.4% by count) |

- **The only change is P12 28 Dec-6 Jan.**
  - Handback-aware, it is outside managed nights and the totals stay 30 / 15 / 15.
  - Continuing, they are 31 / 16 / 15.
- It is the first new Booking.com booking on a mapped flat since P11 4-8 Dec (made 28 Nov).
- **t-bcom-markup-2511: 0 of 5** (WAF 07:26:23Z).
  - Screenshot target for Corentin: **P11 8 Dec** (1-night gap, min 1).
  - Smoobu shows **£277** today, but PriceLabs `user_price` is £263. P11 was last pushed 3 Dec morning; this is for the PriceLabs agent.
  - So the Standard rate should read **£319** at x1.15 (£277 basis); the Non-refundable rate £287.10. At x1.10, Standard would read £305.

### 7. Discount stacking seen (4 Dec)

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, synced flats, lead 3-27 days | hidden 0.9 + Last-minute 15% (line or folded in) | **0.765** (P04, P12, P13, P20) |
| Airbnb, lead about 28-52 days | hidden 0.9 | 0.900 (P04 Jan) |
| **Airbnb, lead 59+ days (P05 Feb)** | **no hidden 0.9**; Early booking 12% (4 n), or Long stay 10% (5 n; not stacked with Early booking) | **0.880 / 0.900** |
| Airbnb P13, 5 n | hidden 0.9 + Long stay 10% | 0.810 |
| Airbnb P04, 7 n | hidden 0.9 + Weekly 18% | 0.738 |
| Airbnb Scott Ellis, Eagle Wharf 13/19 | hidden 0.9 + Special offer 20% | **0.720**; 0.800 at 60 days |
| Airbnb P20, 6 searched | 0.765 + £40 extra-guest charge | 0.828 on 26 Dec |
| **Airbnb P05 booking 6-11 Feb** | Long stay 10% likely; the rest is unexplained | **0.6885** paid |
| **Booking.com P12 booking 28 Dec-6 Jan** | Weekly plan + promotions (breakdown not seen) | **0.743** of Smoobu = **0.645** of Standard at +15% |

### 8. Parity table

Columns:
- **Expected** = Smoobu x policy (Airbnb 0% markup; Booking.com +15%; weekly 15% at 7+ nights).
- **Displayed** = room after visible discounts, before taxes, cleaning excluded.
- **Search guests** is the search parameter.

Every Airbnb row's source is `ch04/air/<tag>.json` and the matching 4 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| **P12** | **Booking.com (booking paid, not a display)** | **28 Dec-6 Jan, 9 n (25)** | - | £2,493 (18:14Z push; 28 Dec-5 Jan) | £2,873 Standard x1.15 (Weekly plan -15% = £2,442) | **£1,853.07 paid incl. VAT** | **-35.5% vs Standard** (-24.1% vs Weekly) | FLAG (size only, stacking settled) | Smoobu price-elements 07:21:40Z |
| P12 | Airbnb | 7-10 Dec (3) | 2 | £717 | £717.00 | £548.50 | -23.5% (-£168.50) | FLAG | p12t_0710dec 07:25:45Z |
| P12 | Airbnb | 10-13 Dec (6) | 2 | £800 | £800.00 | £611.99 | -23.5% (-£188.01) | FLAG | p12t_1013dec 07:25:45Z |
| **P12** | Airbnb | **13-16, 14-17, 14-21, 17-20, 20-23, 23-26 Dec; 6-9, 19-22 Jan** | 2 | **open £606-£1,649** | for sale (continuing view) | **not offered** | - | **FLAG (closed on Airbnb)** | p12t_1316dec ... p12t_1922jan 07:23:26-07:25:46Z |
| P12 | Booking.com live | 14-17 Dec | 2 | £654 | £754 (ceil x1.15) | NOT CHECKED: AWS WAF 07:26:23Z | - | - | ch04/bk/search.html |
| P04 1657 | Airbnb | 7-10 Dec (3) | 2 | £480 | £480.00 | £367.19 | -23.5% (-£112.81) | FLAG | p04_0710dec 07:23:59Z |
| P04 1657 | Airbnb | 20-23 Dec (16) | 2 | £613 | £613.00 | £468.94 | -23.5% (-£144.06) | FLAG | p04_2023dec 07:24:04Z |
| P04 1657 | Airbnb | 4-7 / 14-17 / 25-28 Jan | 2 | £428 / £438 / £428 | same | £385.20 / £394.20 / £385.20 | -10.0% each | FLAG | p04_0407jan, p04_1417jan, p04_2528jan |
| P04 1657 | Airbnb | 4-11 Jan, 7 n (31) | 2 | £978 | £831.30 (weekly 15%) | £721.77 | -13.2% (-£109.53) | FLAG | p04_0411jan 07:24:17Z |
| **P04 unsynced 1455** | Airbnb | **10-13 / 11-14 / 16-19 / 16-20 Dec; 2-4 / 2-5 Jan** | 2 | **booked** | not for sale | **£600.94 / £596.35 / £594.06 / £763.12 / £510.50 / £684.20 card incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec ... p04_0205jan |
| P04 unsynced 1455 | Airbnb | 7-10 Dec; 4-7 / 4-11 / 14-17 / 25-28 Jan | 2 | open | n/a (unsynced copy) | £584.11-£1,184.15 card incl. cleaning | n/a | FLAG (double-sell) | §3 |
| P05 | Airbnb | 1-5 Feb (59) | 6 | £1,521 | £1,521.00 | £1,379.52 | -9.3% (Early booking) | FLAG | p05t_0105feb 07:23:33Z |
| P05 | Airbnb | 11-15 Feb (69) | 6 | £1,791 | £1,791.00 | £1,576.08 | -12.0% (Early booking) | FLAG | p05t_1115feb 07:23:32Z |
| P05 | Airbnb | 11-16 Feb, 5 n (69) | 6 | £2,216 | £2,216.00 | £1,994.40 | -10.0% (Long stay) | FLAG | p05t_1116feb 07:23:33Z |
| **P05** | **Airbnb (booking paid)** | **6-11 Feb, 5 n (64)** | - | **£2,160 at booking** | £1,944.00 on today's terms (Long stay 10%) | **£1,487.14 paid** | **-23.5% (-£456.86) unexplained** | **FLAG** | Smoobu price-elements 07:21:40Z |
| P13 3064856 / 3090701 | Airbnb | 13-16 Dec (9) | 4 | £622 / £630 | same | £475.83 / £481.94 | -23.5% / -23.5% | FLAG | p13t_1316dec 07:24:07Z |
| P13 3064856 / 3090701 | Airbnb | 3-8 Jan, 5 n (30) | 4 | £968 / £971 | same | £784.08 / £786.51 | -19.0% / -19.0% | FLAG | p13t_0308jan 07:24:08Z |
| P20 | Airbnb | 14-18 Dec (10) | 2 | £1,171 | £1,171.00 | £895.81 | -23.5% (-£275.19) | FLAG | p20t_1418dec 07:23:59Z |
| P20 | Airbnb | 26-27 Dec (22) | 2 | £633 | £633.00 | £484.24 | -23.5% (-£148.76) | FLAG | p20t_2627dec 07:24:06Z |
| P20 | Airbnb | 26-27 Dec | **6** | £633 | not for sale (max 4) | £524.24 (+£40) | - | FLAG (guests) | p20t_2627dec6 07:24:07Z |
| Scott Ellis 3588993 | Airbnb | 10-13 Dec (6) | 4 | £1,132 | £1,132.00 | £815.04 | -28.0% (-£316.96) | FLAG | se_t1013dec 07:23:56Z |
| Scott Ellis | Airbnb | **29 Dec-2 Jan (25)** | 4 | £2,598 | £2,598.00 | **£1,870.56** | **-28.0% (-£727.44)** | FLAG | se_t2902jan 07:23:57Z |
| Scott Ellis | Airbnb | 7-10 Jan (34) | 4 | £858 | £858.00 | £617.76 | -28.0% (-£240.24) | FLAG | se_t0710jan 07:23:57Z |
| EW13 3593000 (not in id_map) | Airbnb | 18-22 / 12-15 Jan / 19-22 Jan | 2 | £863 / £538 / £567 | same | £621.36 / £387.36 / £408.24 | -28.0% each | FLAG | ews_1822dec, ews_1215jan, ews_1922jan |
| EW13 | Airbnb | 2-5 Feb (60) | 2 | £610 | £610.00 | £488.00 | -20.0% (-£122.00) | FLAG | ews_0205feb 07:23:50Z |
| EW13 | Airbnb | 7-10 / 14-17 Dec | 2 | open £566 / £510 | for sale | **not offered** | - | FLAG (cause NOT CHECKED) | ews_0710dec, ews_1417dec 07:23:35Z |
| EW19 3593001 (not in id_map) | Airbnb | 14-17 / 18-22 Dec; 12-15 / 19-22 Jan | 2 | £617 / £866 / £537 / £569 | same | £444.24 / £623.52 / £386.64 / £409.68 | -28.0% each | FLAG | ews_1417dec ... ews_1922jan |
| EW19 | Airbnb | **29 Dec-3 Jan (25)** | 2 | £1,336 | £1,336.00 | £961.92 | -28.0% (-£374.08) | FLAG | ews_2903jan 07:23:55Z |
| EW19 | Airbnb | 2-5 Feb (60) | 2 | £644 | £644.00 | £515.20 | -20.0% (-£128.80) | FLAG | ews_0205feb 07:23:50Z |
| P11 (example) | Booking.com live | 8-9 Dec | 2 | £277 | £319 | NOT CHECKED: AWS WAF 07:26:23Z | - | - | ch04/bk/search.html |
| all flats incl. EW13 / EW19 / Scott Ellis | Booking.com | - | - | - | - | NOT CHECKED: AWS WAF | - | - | ch04/bk/search.html |
| P11 / P12 / P13 | Vrbo | - | - | - | - | NOT CHECKED: proxy refused vrbo.com (2 Dec); not retried | - | - | - |
| all | Agoda | - | - | - | - | NOT CHECKED: proxy refused agoda.com (2 Dec); not retried | - | - | - |
| all | Direct | - | - | - | - | NOT CHECKED: no URL, no checks row | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:
- Scott Ellis 29 Dec-2 Jan **£727.44**;
- the P05 6-11 Feb booking **£456.86** (realised);
- EW19 29 Dec-3 Jan £374.08;
- Scott Ellis 10-13 Dec £316.96;
- P20 14-18 Dec £275.19.

### 9. Net to owner per £100 Smoobu base (`channel_economics`, plus observed)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb 0.900 / 0.765 / 0.720 | £90.00 / £76.50 / £72.00 | £76.05 / £64.64 / £60.84 |
| Airbnb 0.880 / 0.900 at 59+ days (P05 Feb cards) | £88.00 / £90.00 | £74.36 / £76.05 |
| **Airbnb P05 6-11 Feb booking (vs £2,160 at booking)** | **£68.85** | **£58.18** |
| **Booking.com P12 28 Dec-6 Jan booking (vs £2,493 at booking)** | **£74.33 incl. VAT** (£61.94 ex-VAT) | **£63.18** incl. VAT (£50.79 ex-VAT after commission) |
| Airbnb, same 9-night stay at lead 25 (0.9 x LM 0.85 x weekly 0.85; estimate) | £65.03 | £54.95 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- The pack's `warnings` is empty, and the model ordering holds (Booking.com nets £13.25 more than Airbnb).
- Observed:
  - the P12 Booking.com stay netted **£34.57 per £100 under the Booking.com model**;
  - it still netted about £8 more than the same stay would net on Airbnb (estimate), so "Booking.com nets at least Airbnb" holds on this booking.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): NOT CHECKED (WAF; Vrbo and Agoda not reachable; no direct URL).

**`rate_leak_next_30` (kpi_pack 4 Dec; per property, top-level null), VAT-corrected**
- Booking.com nights are multiplied by 1.2, because the PriceLabs booked ADR is ex-VAT for Booking.com; the P12 stay confirms this (£171.58 = £1,544.22 / 9).
- Blank-ref nights (Scott Ellis, Eagle Wharf; 23 n) are dropped.
- The unadjusted run reproduces the pack (`ch04s/vat04.py`).

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -37.3% (14 n) | **-36.4%** | Airbnb -37.8% (13 n); Booking.com -15.1% (1 n) |
| P11 | -32.7% (17 n) | **-19.2%** | all Booking.com |
| **P12 (handback-aware, the pack)** | -20.3% (2 n, 5-6 Dec) | **-4.3%** | |
| **P12 (continuing)** | -39.3% (7 n) | **-27.2%** | adds 29 Dec-2 Jan at -34.9% corrected; 28 Dec is missing from `prices.csv` |
| P13 | -40.6% (6 n) | **-33.4%** | Booking.com -40.0% (4 n); Airbnb -16.1% (2 n) |

Airbnb-only flats need no correction: P05 -13.2% (19 n), P06 -32.8% (4 n), P20 -41.2% (19 n).

**Caveat:** `booked_price` moves with later repricing. On P12 28 Dec-2 Jan it still equals the price live at booking (no push since).

### 10. Fees and min stay

**Fees**
- P05 booking cleaning £195.00 and P12 Booking.com cleaning £150.00 are both as Smoobu / policy.
- Cards reconcile with cleaning P04 £142, P05 £195, P12/P13/P20/Scott Ellis/Eagle Wharf £150.
- P20: +£40 at 6 searched.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay**
- P12: Smoobu min 3 on 14-25 Dec, 2 on 26-27 Dec, 5 on 28 Dec-1 Jan (Reyhan's 3 Dec DSOs). The 9-night Booking.com stay meets them.
- P05 Feb min 4: Airbnb offers 4-night stays, consistent.
- P04 1657 min 3; 1455 still takes 2-night stays (not re-tested today).
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical (Corentin, today): P12 handback block deleted 3 Dec 18:55, and Booking.com sold 28 Dec-6 Jan 17 minutes later.**
   - The stay is room **£1,853.07** incl. VAT, commission £300.46, paid 0.743 x Smoobu at booking (0.645 x the +15% Standard).
   - Smoobu / PriceLabs are open every night from 14 Dec (£3,658 for 14-27 Dec) with no end date. Airbnb still refuses 14 Dec onward.
   - Reyhan priced Christmas on P12 just before (DSOs 17:56-18:14Z, base 284 -> 299).
   - Decide: **handed back** (re-block 14-27 Dec and 6 Jan onward in Smoobu > Calendar > 2699998; resolve the stay with the owner) or **continuing** (update policy.handbacks.P12; open Airbnb 1414703602412646285 > Calendar / Availability from 14 Dec).
2. **Critical: unsynced 1455 still sells nights booked on 1657, day 35:** 10-13, 11-14 and 16-20 Dec, and 2-5 Jan, at the same cards as on 3 Dec. It also sells all January stays tested (4-11 Jan £1,184.15).
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block now, then unlist or map to 3562176.
3. **Critical: hidden Airbnb 0.9 (a-airbnb-rules), day 36: £4,662.77 confirmed / £5,377.44 including estimates, unchanged.** It is live up to about 52 days lead and absent at 59+ days.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment (including 3593000 / 3593001) > Default pricing rules. Remove the rule behind the 0.9; keep the visible discounts.
4. **High: P05 Airbnb 6-11 Feb paid £1,487.14 = 0.6885 x £2,160**, -£456.86 (-23.5%) below today's visible terms for the same lead (Long stay 10% only).
   - Not added to a-airbnb-rules: no 0.9 on any card at 59+ days. If the Airbnb breakdown shows a 0.9, add £165.24.
   - Corentin: Airbnb > Reservations > that stay > price breakdown.
5. **High: Scott Ellis Special offer 20%, day 13.** 29 Dec-2 Jan sells at £1,870.56 (-£727.44 vs Smoobu; offer -£467.64).
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
6. **High: Eagle Wharf 13/19 at 0.72 (0.80 at 60 days); a-eaglewharf-0212 not applied** (both bases 295). EW19 NYE -£374.08.
   - EW13 is not offered 7-10 / 14-17 Dec despite Smoobu open (cause NOT CHECKED).
   - Settings: Airbnb host 551951609 > listings 1830618525454456201 / 1831296715867275872 > Discounts > New listing promotion; item 3; PriceLabs 19 base 295 -> 289.
7. **High: Booking.com 31 / 16 / 15 since 24 Oct (48.2% of £ cancelled) counting P12. t-bcom-markup-2511 0 of 5.**
   - Corentin to screenshot P11 8 Dec Standard: expect **£319** (Smoobu £277 x1.15).
   - P11 Smoobu £277 vs PriceLabs `user_price` £263: for the PriceLabs agent.
8. **High: P04 Last-minute 15%** (-£64.81 on 7-10 Dec, -£82.76 on 20-23 Dec) and **Weekly 18% vs 15%** (-£26.41 extra on 4-11 Jan).
   - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts.
9. **High (Corentin, confirm or revert): Reyhan's P12 2 Jan-28 Feb -2%** (3 Dec 17:56Z), against "cut PriceLabs discounts".
10. **Medium:** P13 Long stay 10% at 5 nights (-£87.12 / -£87.39 on 3-8 Jan); P20 capacity 6 (+£40 at 6 searched), day 16.

Data gaps:
1. Booking.com live:
   - Standard vs Smoobu, derived-plan display and plan minimums;
   - promotion layers on the P12 booking, and whether P12 14-27 Dec is now sold;
   - same-date ordering.
   - All NOT CHECKED (AWS WAF 07:26:23Z, not circumvented).
2. Vrbo (including the P12 Vrbo copy) and Agoda: NOT CHECKED. Direct: no URL. Vrbo +8% and Direct -10% are unconfirmed defaults.
3. Who deleted the P12 Smoobu block: the Smoobu record has no user, so NOT CHECKED. Also unknown whether Smoobu forwarded the 18:14Z prices to Booking.com while the nights were still blocked (I assume yes).
4. P05 6-11 Feb: Airbnb's own breakdown not seen; the 0.9 x 0.9 x 0.85 split is a fit only.
5. Why Airbnb does not offer P12 from 14 Dec, or Eagle Wharf 13 on 7-10 / 14-17 Dec, while Smoobu is open: NOT CHECKED. The room pages load price client-side and cannot show availability.
6. The `prices.csv` snapshot omits P12 28 Dec (the "Booked (Check-In)" row).
