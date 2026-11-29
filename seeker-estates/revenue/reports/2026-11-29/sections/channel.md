## Channel parity

Run date D = 2026-11-29 (Sunday, GMT). I read `data/policy.json` first and do not re-raise what it settles:
- the 15%/20% stay discounts;
- Booking.com promotion stacking (I report its size only);
- the Visibility Booster (Camden 18%, P13 20%);
- the +15% Booking.com markup (`booking_markup` 0.15, since 18 Nov) and the derived rate plans;
- P13 = one flat;
- the P02/P03/P06/P07 blocks, the P14 setup and the handbacks.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 16 apartments, 29 Nov-28 Feb, fetched **2026-11-29T07:19:42Z** (`ch29/smoobu_rates29.json`). The baseline is 28 Nov 07:19Z (`ch28/smoobu_rates28.json`).
- **Smoobu GET `/api/reservations`** (modifiedFrom 28 Nov, with cancellations) returned 11 records, 6 of them blocks. I pulled price elements for the five non-block records and kept amounts only, without guest fields or references (`ch29/smoobu_mod29.json`, `ch29/pe29.json`).
- **PriceLabs** (one call at a time):
  - `get_user_logs` (listing, 28-29 Nov): 7 entries, all Reyhan. 08:55Z: P13 13-21 Dec min 3 (copied to 3090701 and the Vrbo copy). 20:46-20:47Z: Scott Ellis 13-16 Dec min 2, 26 Dec min 3, 27 Dec min 3, 28 Dec +5% min 2. **No P11 entry.**
  - `get_pms_reservations` (booked 28-29 Nov): **1 record, the P11 Booking.com 4-8 Dec** (rental revenue £701.66 ex-VAT). **No new Airbnb booking.**
  - `get_pms_reservations` (3064856 and 3064196, stays 3-11 Dec): **both cancellations are registered.** P13 7-10 Dec was cancelled 28 Nov 08:23:04Z; P11 5-8 Dec was cancelled 28 Nov 18:24:10Z.
- **Live Airbnb:** 32 plain public airbnb.co.uk map searches (curl), every page read, 07:22:31Z-07:29:08Z (`ch29/air/*.json`: URL, dates, search guests, timestamp). I also read three room pages at 07:30:05Z-07:30:11Z (`ch29/pg/`).
  - `data/snapshots/2026-11-29/channel_checks.csv` was absent. I copied it forward from 28 Nov (577 lines) and **appended 37 rows** under `.channel_checks.csv.lock` (614 lines).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P06 £129, P13/P20/Scott Ellis/P12 £150, P05 £195.
- **Booking.com live: NOT CHECKED.** One plain search (Camden Town, 23-26 Dec, 2 adults) at 07:29:53Z returned HTTP 202 with an AWS WAF challenge (`ch29/bk/search.html`). I did not try to get past it.
- **Vrbo / Direct: NOT CHECKED** (no URL, no checks row).
  - Booking.com +15% and Airbnb 0% are in policy.
  - **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**
- **Clock:** Smoobu's created and modified times are UTC+1. PriceLabs repeats `booked_date` with a "Z" suffix, but its `cancelled_on` is true UTC. Below I give UTC.

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts are in `ch29s/`.)

### 1. Booking.com: P11 rebooking, P13 cancellation, totals, t-bcom-markup-2511

**P11 Camden: 5-8 Dec cancelled, 4-8 Dec booked**

| | Cancelled 5-8 Dec (3 n) | New 4-8 Dec (4 n) |
|---|---|---|
| Made | 27 Oct 17:16Z (lead 39 d) | 28 Nov 22:28Z (lead 6 d) |
| Cancelled | 28 Nov 18:24Z | - |
| Smoobu record type | cancellation | "modification of booking" (created = modified) |
| Room (VAT incl.) | £656.07 (VAT £109.34) | **£841.99** (VAT £140.33) = £210.50 a night |
| Cleaning | £149 | £149 |
| Commission | £144.91 = 18.0% of £805.07 | **£178.38 = 18.0% of £990.99** (Booster, expected) |
| Smoobu base at booking | **£809** (27 Oct 11:58Z read, `reports/2026-10-28`) | **£976 estimate** (262 / 270 / 220 / 224; see note) or **£1,091** (293 / 302 / 246 / 250, 28 Nov 07:19Z read) |
| **Paid per £100 Smoobu** | **£81.10** | **£86.27** on £976 / **£77.18** on £1,091 |
| Net room per £100 (after 18%) | £66.50 | £70.74 / £63.29 |

- **Which base.** P11 was pushed at 28 Nov 18:25Z, 4 h before the booking, and not again until 07:07Z on 29 Nov.
  - Today's PriceLabs file carries 262 / 270 / 220 / 224 as `booked_price` on 4-7 Dec, and `user_price` 242 on 3 Dec, against Smoobu 267 now.
  - On Scott Ellis, `user_price` (the values pushed before the 07:08Z refresh) equals the base of all 4 Airbnb cards to the pound (§6).
  - So £976 is most likely what Smoobu held at 22:28Z. This is an estimate: no Smoobu read exists between 07:19Z on 28 Nov and 07:19Z on 29 Nov.
  - It is about 10.5% below the 28 Nov 07:19Z read on all four nights. The cause is not in `get_user_logs`; it is for the PriceLabs agent (engine).
  - Smoobu now reads 292 / 298 / 243 / 245 = £1,078.
- **Did the +15% show? NOT EVIDENCED. t-bcom-markup-2511 is now 0 of 5** confirmed Booking.com bookings made since 18 Nov (4 mapped plus Scott Ellis).
  - Standard at x1.15 would be Σceil = **£1,124** on £976 (paid = 0.749 of it) or **£1,256** on £1,091 (0.670).
  - Camden's active promotions in policy are Mobile 10%, Genius L1 10% / L2-3 15% and NR 10%. Early Booker (30+ days) cannot apply at 6 days. Last Minute is not listed for Camden.
  - **No combination fits to within 0.9% on either base.**
    - Nearest on £976: x1.00 with two layers (10% and 5%) gives £834.48 (-0.9%); x1.15 with Mobile and Genius 15% gives £859.86 (+2.1%).
    - Nearest on £1,091: x1.00 with three layers gives £839.52 (-0.3%).
  - So the markup is neither shown nor ruled out. The fits at x1.00 are slightly closer, which points against +15% but does not prove it.
  - Setting: Smoobu > Channel Manager > Booking.com > price overwrite on 3064196. Corentin to screenshot the Standard Rate for one open P11 night, e.g. 8 Dec: Smoobu £292, so x1.15 = **£336** and x1.10 = £322.
- **Is it an extension of the same stay? NOT VERIFIED.** The new record has a different reservation number. It was created 4 h 04 min after the cancellation, and its party details differ in PriceLabs. Smoobu labels it a modification. I do not identify guests.
- **Net: +1 n, +£185.92 room, +£33.47 commission, +£152.45 net room.**
- **8 Dec orphan (t-p11-8dec-orphan): not closed.**
  - 4-8 Dec covers the nights of 4-7 Dec, and 9-14 Dec is booked, so 8 Dec is still a 1-night gap.
  - It is sellable at min 1, as it was yesterday: Smoobu £292 (was £297); Standard x1.15 £336. Display NOT CHECKED (WAF).
  - The nights before it are 30 Nov-3 Dec, open at min 2 (£218 / £225 / £237 / £267).

**P13 Shepherd's Bush Booking.com 7-10 Dec cancelled** 28 Nov 08:23Z, 9 days before arrival. It was made 7 Nov on 3064856.
- **What it had paid:** £485.20 room (VAT £80.87) on Smoobu at booking 252 / 193 / 191 = **£636** (12:30Z push, `reports/2026-11-08/sections/pricelabs.md`).
  - Paid per £100 Smoobu: **£76.29** (0.663 of x1.15 list £731.40).
  - Commission £127.04 = 20.0% of room + £150 cleaning (Booster), so **net room £61.03 per £100**.
- **Reopened on both twins** (min 2):
  - 3064856: 193 / 188 / 189 = £570, 10.4% under the price at booking.
  - 3090701: 176 / 172 / 172 = £520.
  - Airbnb offers both: £436.04 / £397.80 (§3).
  - Booking.com Standard expected = Σceil(3064856 x1.15) = **£657**. Display: NOT CHECKED (WAF).

**Running totals since the 24 Oct markup cut (verified)**
- Source: `reservations.csv` 29 Nov, Booking.com, booked_on 24 Oct or later. The P04 20-23 Nov triplicate is counted once. Room is VAT incl. Scott Ellis is unmapped and not in the file.
- **Modification treatment:** I count the P11 change as Smoobu recorded it, **cancel + new booking**. So it is +1 gross, +1 cancelled and +1 confirmed (and -1 confirmed for the old stay). The "one amended stay" view is shown for comparison.

| Measure | Bookings | Nights | Room £ | Commission £ |
|---|---|---|---|---|
| Gross | **30** (+1) | 120 | £21,277.81 | £4,329.98 |
| Still confirmed | **15** (-1: +P11 4-8 Dec, -P11 5-8 Dec, -P13 7-10 Dec) | 62 | £10,135.82 | £2,097.79 |
| Cancelled | **15** (+2) | 58 | £11,141.99 (52.4% of gross room) | £2,232.19 |
| Booked since +15% (18 Nov) | 5 gross / 4 confirmed | 16 / 12 | £2,916.28 / £2,427.93 | £609.59 / £516.99 |
| Alternative: P11 as one amended stay | 29 gross / 16 confirmed / 14 cancelled | | cancelled £10,485.92 of £20,621.74 | |

- **Cancellation rate: 15 of 30 = 50.0% by count** (yesterday 44.8%); 58 of 120 nights = 48.3%; **52.4% of room value**.
  - As one amended stay: 14 of 29 = 48.3% (50.8% of room value).
  - With Scott Ellis (+1 confirmed): 15 of 31 = 48.4%.
- Pace over 35.74 days (24 Oct 13:38Z to 29 Nov 07:19Z): **0.84 a day gross, 0.42 confirmed** (yesterday 0.83 / 0.46).
- **First new Booking.com booking in 4 days** (the last was P11 25-27 Nov, made 25 Nov).

**P11 Camden, other items**
- **The Smoobu block 5 Jan 2027-31 Jul 2029 was cancelled** at 28 Nov 20:54Z (Smoobu record; who did it is NOT CHECKED).
  - 55 of 55 nights 5 Jan-28 Feb are now open (min 3, £154-£192), so **t-p11-block2029-2311 is cleared** on the Smoobu side.
  - 3-4 Jan (£151 / £166, min 3) is now sellable as part of a 3+ night stay, e.g. 3-6 Jan £489.
- **Christmas:** 23 / 24 / 25 Dec is open at **£273 / £252 / £258** (yesterday £277 / £255 / £262). Standard x1.15 = £314 / £290 / £297. Display NOT CHECKED (WAF).
  - No P11 log entry, so Reyhan's 25 Nov override removal still stands. Corentin to confirm or revert.
- 29-31 Dec (now 389 / 350 / 350, was 446 / 447 / 448) are **booked nights**, so the drop changes no guest price.

### 2. Airbnb: the P06 commission change, a-airbnb-rules

**P06 Marylebone 8-12 Dec: the commission went £167.03 -> £179.43 because a £80 Additional Guest Fee was added.**
- Smoobu modified the record at 28 Nov 17:36Z; type "modification of booking".
- Room £948.60 and cleaning £129 are unchanged. Total £1,077.60 -> £1,157.60. Commission £179.43 = **15.50% of £1,157.60**, the same rate as before (15.50% of £1,077.60 = £167.03).
- So this is an Airbnb alteration that added a guest fee, not a fee-rate recalculation. **The owner gains £80 - £12.40 = +£67.60.**
- The price elements now also carry "Cancellation Host Fee" £179.43 and "Cancellation Payout" £978.17 (= total minus commission). P05's Airbnb 30 Dec-4 Jan alteration (28 Nov 09:10Z) carries the same pair (£524.47 / £2,859.23).
  - Both stays are still **confirmed** in `reservations.csv` and PriceLabs, and their room amounts are unchanged (P05 £3,188.70).
  - I read these lines as Airbnb's payout-if-cancelled fields. Their meaning is NOT CHECKED.
- P06's paid tier is unchanged: £76.50 per £100 of the £1,240 it priced from (0.9 x 0.85).

**a-airbnb-rules (day 31): no new Airbnb booking, so the totals are unchanged: £4,297.59 confirmed / £4,914.02 including estimates.**
- **The hidden 0.9 layer is still live.** Every one of the 31 Airbnb cards I could test is 0.900 of the pushed Smoobu price before visible discounts, or 0.765 where the last-minute 15% is folded in (Scott Ellis 0.72) (§7).
- Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules. Remove the lead-time rule behind the hidden 0.9 and keep the visible discounts.

### 3. Do the Airbnb cards show today's lower P13 / P12 / P04 prices? Yes, to the penny

| Flat | Stay | Smoobu 28 Nov -> 29 Nov | Airbnb room before visible discount | Fits |
|---|---|---|---|---|
| P13 3064856 | 7-10 Dec | £641 -> **£570** | £436.04 = 0.765 x 570 | today |
| P13 3090701 | 7-10 Dec | £618 -> **£520** | £468.00 = 0.9 x 520 (then LM 15% -> £397.80) | today |
| P13 3064856 | 3-8 Jan | £811 -> £809 | £728.10 = 0.9 x 809 | today |
| P13 3090701 | 14-19 Dec | £964 -> £1,006 | £905.40 = 0.9 x 1,006 | today |
| P12 | 30 Nov-3 Dec | £788 -> **£728** | £556.91 = 0.765 x 728 | today |
| P12 | 7-10 Dec | £792 -> **£729** | £557.68 = 0.765 x 729 | today |
| P12 | 10-13 Dec | £828 -> **£788** | £602.81 = 0.765 x 788 | today |
| P12 | 7-13 / 7-14 Dec | £1,620 / £1,885 -> **£1,517 / £1,761** | £1,365.30 / £1,584.90 = 0.9 x | today |
| P04 1657 | 6-9 / 6-10 Dec | £482 / £641 -> **£455 / £605** | £409.50 / £544.50 = 0.9 x | today |
| P04 1657 | 13-16 / 14-21 / 17-20 / 20-23 / 20-26 / 23-26 Dec, 14-17 Jan | £435 / 983 / 431 / 435 / 883 / 448 / 428 -> 446 / 1,006 / 434 / 436 / 887 / 451 / 430 | 0.9 x (23-26 Dec 0.765 x) | today |

- The P13 drop (7-10 Dec 3064856 -£71 list) and P12 drop (7-13 Dec -£103 list) reach Airbnb guests at the same 0.765 tier. So the hidden 0.9 compounds every PriceLabs cut.
- The cause of the overnight moves is for the PriceLabs agent. `get_user_logs` has only the P13 13-21 Dec min-3 DSO and the Scott Ellis entries.
- P13 1 Dec reads £206 / £187 in Smoobu (30 Nov £204), so the intentional +50% on 1 Dec is **not visible**. For the PriceLabs agent to confirm.

### 4. 1455, day 30: still selling booked nights, still closed from 20 Dec

| Stay (2 adults searched) | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 room after visible discounts | Source (`ch29/air/`) |
|---|---|---|---|---|
| 6-9 Dec | open £455 | bookable £589.47 | £348.06 | p04_0609dec 07:22:31Z |
| 6-10 Dec | open £605 | bookable £743.23 | £462.81 | p04_0610dec 07:22:39Z |
| **10-13 Dec** | **booked (Airbnb 1657, 27 Nov)** | **bookable £600.94** | not offered | p04_1013dec 07:22:47Z |
| **11-14 Dec** | **11-12 Dec booked** | **bookable £596.35** | not offered | p04_1114dec 07:22:55Z |
| 13-16 Dec | open £446 | bookable £574.17 | £341.19 | p04_1316dec 07:23:02Z |
| 14-21 Dec | open £1,006 | **not offered** | £742.43 | p04_1421dec 07:23:10Z |
| 17-20 Dec | open £434 | bookable £607.83 | £332.01 | p04_1720dec 07:23:18Z |
| 20-23 Dec | open £436 | **not offered** | £333.53 | p04_2023dec 07:23:25Z |
| 20-26 Dec | open £887 | **not offered** | £718.47 | p04_2026dec 07:23:33Z |
| 23-26 Dec | open £451 | **not offered** | £345.01 | p04_2326dec 07:23:40Z |
| 14-17 Jan | open £430 | bookable £617.60 | £387.00 | p04_1417jan 07:23:48Z |

- **Did Corentin block 10-12 Dec on 1455? No.** 10-13 and 11-14 Dec are still bookable at unchanged prices (day 3 of a true double-booking exposure that Smoobu would not see).
- **Still closed from 20 Dec? Yes.** 1657 sells 20-23 / 20-26 / 23-26 Dec at £333.53 / £718.47 / £345.01.
  - A hidden 1455 booking from 20 Dec: **NOT VERIFIED**. A map search cannot tell a booking from a block.
- The 1455 room page is live (07:30:11Z, capacity 6). Its card prices have not moved since 22 Nov.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar.
  - Block 10-12 Dec now.
  - Check 20-26 Dec for a reservation.
  - Then block or unlist, and map it to 3562176.

### 5. Discount stacking seen

| Channel / flat | Active discounts seen | Effective vs Smoobu |
|---|---|---|
| Airbnb, all synced flats | hidden 0.9 (not shown) + visible Last-minute 15% (inside 14-28 days; sometimes folded in with no line) | **0.765** |
| Airbnb P04 1657 | hidden 0.9 + Weekly **18%** (14-21 Dec, -£162.97) | 0.738 (policy 0.765 at 7+ n incl. the 0.9; at 15% the discount would be £135.81, so **£27.16 over**) |
| Airbnb P04 / P05 / P13 5-6 nights | hidden 0.9 + Long stay 10% (P04 20-26 Dec -£79.83; P05 5-10 Jan -£158.94; P13 3064856 3-8 Jan -£72.81; 3090701 14-19 Dec -£90.54) | 0.810 |
| Airbnb Scott Ellis | hidden 0.9 + Special offer 20% | **0.720** of the pushed price |
| Airbnb P12 7-14 Dec | hidden 0.9 + Weekly 15% | 0.765 |
| Booking.com P11 4-8 Dec | Booster 18% commission; guest-side stack size 25.1% (on £976 x1.15) or 33.0% (on £1,091 x1.15) | paid 0.863 / 0.772 of Smoobu; layers NOT CHECKED (no extranet breakdown) |
| Booking.com P13 7-10 Dec (cancelled) | Booster 20%; stack 33.7% below x1.15 list | 0.763 |

### 6. Scott Ellis, P20 guests, P04 discounts, long stay, twins

**Scott Ellis Gardens: the 20% Special offer is still on (day 8).**
- 10-13 Dec: -£195.48.
- 13-15 Dec: -£130.32.
- 16-19 Dec: -£229.32.
- 7-10 Jan: -£177.30.
- 5-10 Jan: -£289.98.
- Each card is **exactly 0.72 x PriceLabs `user_price`**, i.e. the values pushed 28 Nov 20:50Z: 1,086 / 724 / 1,274 / 985. Airbnb had not yet taken the 07:08Z refresh (Smoobu now 1,077 / 658 / 1,288 / 977).
- The room page still has `isNewListing` true and capacity 6 (07:30:09Z).
- Reyhan's four Scott Ellis DSOs (28 Nov 20:46-20:47Z) are min-stay changes plus 28 Dec +5%. Not discounts; for the PriceLabs agent.
- Corentin to keep or end the offer: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.

**P20 capacity: day 11, not changed.**
- The room page shows **capacity 6** (07:30:05Z). Policy max is 4.
- 26-27 Dec sells for **6 adults searched**: room £464.57 (= 0.765 x £555 + **£40 extra guests**; no visible line). The 2-adult search gives £424.57. So 6 guests pays +£40.
- 26 Dec Smoobu £555 against 27 Dec £355: the +100% is still there (confirm or revert is with Corentin).
- Setting: Airbnb listing 1791529331262420081 > Listing details > Guests: 4 (Corentin to confirm or revert).

**P04 Barking (1657): Weekly 18% / Last-minute 15% / Long stay 10% all still on.**
- Weekly 18%: 14-21 Dec, £27.16 over policy.
- Last-minute 15%: -£61.44 on 6-9 Dec, -£81.69 on 6-10 Dec, -£60.21 on 13-16 Dec, -£58.59 on 17-20 Dec, -£58.87 on 20-23 Dec.
- Long stay 10%: -£79.83 on 20-26 Dec.
- Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts. Weekly 15%; long stay 0% (Corentin to decide). The Last-minute is not in policy for P04.

**P05 / P13 Long stay 10% on 5-6 nights: still on** (amounts in §5). This is not in policy; Corentin to keep or zero it. Setting: each Airbnb listing > Pricing > Discounts > Long stay.

**P13 twins: wider in mid-December.**
- In Smoobu, 31 of 70 jointly open nights are identical.
- 3090701 is below 3064856 by:
  - **8.5-9.2%** on 1 Dec and 7-14 Dec;
  - **13.4-13.9% on 15-21 Dec** (yesterday 7.4-7.7% on 14-21 Dec).
- 3090701 is **3.6-4.5% above** across 3-28 Jan (yesterday 5.0-6.0%).
- 3064856 14-19 Dec rose to £1,154 (+£112); 3090701 to £1,006 (+£42). This followed Reyhan's 28 Nov 08:55Z 13-21 Dec DSO (min 3, copied to the twin). The price mechanism is NOT CHECKED.
- Cards for 7-10 Dec: £436.04 / £397.80 (-8.8%).
- Not offered although open at min 3: **3064856 14-19 Dec**, and 3090701 3-8 Jan (yesterday 3064856 was missing for 3-8 Jan). Cause NOT CHECKED.
- Setting: a PriceLabs DSO on one twin to bring them within about 3% (Corentin to decide; never identical).

### 7. Parity table

How to read it:
- Expected = Smoobu x policy discounts (Airbnb 0% markup; weekly 15% at 7+ nights). Booking.com expected = Standard = Σceil(Smoobu x1.15), before promotions.
- "Search guests" is the search parameter, not a reservation party.
- Every Airbnb row's source is `ch29/air/<tag>.json` and the matching `channel_checks.csv` row (29 Nov).
- Displayed room = after visible discounts, before taxes, cleaning excluded.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| P11 | Booking.com (new, 28 Nov) | 4-8 Dec (6) | - | £976 est. at booking (£1,091 on 28 Nov 07:19Z; £1,078 now) | £1,124 (£1,256) | **£841.99 paid** | -25.1% (-33.0%) | FLAG (stack size; Booster 18%) | Smoobu price elements; PriceLabs reservations |
| P11 | Booking.com (cancelled 28 Nov) | 5-8 Dec (39 at booking) | - | £809 at booking | £930.35 | £656.07 paid, then cancelled | -29.5% | FLAG (cancelled) | Smoobu; `reports/2026-10-28` |
| P13 3064856 | Booking.com (cancelled 28 Nov) | 7-10 Dec (30 at booking) | - | £636 at booking | £731.40 | £485.20 paid, then cancelled | -33.7% | FLAG (cancelled) | Smoobu; `reports/2026-11-08` |
| P06 | Airbnb (altered 28 Nov) | 8-12 Dec | - | £1,240 priced | £1,240.00 | £948.60 room (+£80 guest fee) | -23.5% | FLAG (0.9 x LM 15%) | Smoobu price elements |
| P04 1657 | Airbnb | 6-9 Dec (7) | 2 | £455 | £455.00 | £348.06 | -23.5% | FLAG | p04_0609dec 07:22:31Z |
| P04 1657 | Airbnb | 6-10 Dec (7) | 2 | £605 | £605.00 | £462.81 | -23.5% | FLAG | p04_0610dec 07:22:39Z |
| P04 1657 | Airbnb | 13-16 Dec (14) | 2 | £446 | £446.00 | £341.19 | -23.5% | FLAG | p04_1316dec 07:23:02Z |
| P04 1657 | Airbnb | 14-21 Dec, 7 n (15) | 2 | £1,006 | £855.10 | £742.43 | -13.2% | FLAG (0.9 + weekly 18%) | p04_1421dec 07:23:10Z |
| P04 1657 | Airbnb | 17-20 Dec (18) | 2 | £434 | £434.00 | £332.01 | -23.5% | FLAG | p04_1720dec 07:23:18Z |
| P04 1657 | Airbnb | 20-23 Dec (21) | 2 | £436 | £436.00 | £333.53 | -23.5% | FLAG | p04_2023dec 07:23:25Z |
| P04 1657 | Airbnb | 20-26 Dec, 6 n (21) | 2 | £887 | £887.00 | £718.47 (Long stay 10%) | -19.0% | FLAG | p04_2026dec 07:23:33Z |
| P04 1657 | Airbnb | 23-26 Dec (24) | 2 | £451 | £451.00 | £345.01 | -23.5% | FLAG | p04_2326dec 07:23:40Z |
| P04 1657 | Airbnb | 14-17 Jan (46) | 2 | £430 | £430.00 | £387.00 | -10.0% | FLAG | p04_1417jan 07:23:48Z |
| **P04 unsynced 1455** | Airbnb | **10-13 / 11-14 Dec** | 2 | **booked** | not for sale | **£600.94 / £596.35 card incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec, p04_1114dec |
| P04 unsynced 1455 | Airbnb | 6-9 / 6-10 / 13-16 / 17-20 Dec, 14-17 Jan | 2 | open | n/a (unsynced copy) | £589.47 / £743.23 / £574.17 / £607.83 / £617.60 card incl. cleaning | n/a | FLAG (double-sell risk) | p04_* as above |
| P04 unsynced 1455 | Airbnb | 14-21 / 20-23 / 20-26 / 23-26 Dec | 2 | open | - | not offered | - | FLAG (possible off-Smoobu booking) | p04_1421dec, p04_2023dec, p04_2026dec, p04_2326dec |
| P05 | Airbnb | 30 Nov-3 Dec (1) | 6 | £1,274 | £1,274.00 | £974.60 | -23.5% | FLAG | p05_3003dec 07:28:21Z |
| P05 | Airbnb | 7-9 Dec, 2 n (8) | 6 | £758 | £758.00 | £579.86 | -23.5% | FLAG | p05_0709dec 07:26:28Z |
| P05 | Airbnb | 13-15 Dec, 2 n (14) | 6 | £788 | £788.00 | £602.82 | -23.5% | FLAG | p05_1315dec 07:26:38Z |
| P05 | Airbnb | 5-10 Jan, 5 n (37) | 6 | £1,766 | £1,766.00 | £1,430.46 | -19.0% | FLAG | p05_0510jan 07:26:49Z |
| P06 | Airbnb | 2-3 Dec, 1 n (3) | 2 | £327 (min 1) | £327.00 | £250.15 | -23.5% | FLAG | p06_0203dec 07:23:57Z |
| P06 | Airbnb | 6-8 Dec, 2 n (7) | 2 | £527 (min 3) | not sellable at min 3 | not offered | - | FLAG (orphan) | p06_0608dec 07:24:23Z |
| P06 | Airbnb | 12-13 Dec, 1 n (13) | 2 | £280 (min 3) | not sellable at min 3 | not offered | - | FLAG (orphan) | p06_1213dec 07:28:42Z |
| P12 | Airbnb | 30 Nov-3 Dec (1) | 2 | £728 | £728.00 | £556.91 | -23.5% | FLAG | p12_3003dec 07:25:30Z |
| P12 | Airbnb | 7-10 Dec (8) | 2 | £729 | £729.00 | £557.68 | -23.5% | FLAG | p12_0710dec 07:24:49Z |
| P12 | Airbnb | 10-13 Dec (11) | 2 | £788 | £788.00 | £602.81 | -23.5% | FLAG | p12_1013dec 07:25:04Z |
| P12 | Airbnb | 7-13 Dec, 6 n (8) | 2 | £1,517 | £1,517.00 | £1,160.49 | -23.5% | FLAG | p12_0713dec 07:25:17Z |
| P12 | Airbnb | 7-14 Dec, 7 n (8) | 2 | £1,761 | £1,496.85 | £1,347.15 (Weekly 15%) | -10.0% | FLAG | p12_0714dec 07:29:08Z |
| P13 3064856 / 3090701 | Airbnb | 7-10 Dec (8) | 4 | £570 / £520 | same | £436.04 / £397.80 | -23.5% / -23.5% | FLAG | p13_0710dec 07:28:29Z |
| P13 3064856 / 3090701 | Airbnb | 14-19 Dec, 5 n (15) | 4 | £1,154 / £1,006 | same | not offered / £814.86 | - / -19.0% | FLAG | p13_1419dec 07:27:10Z |
| P13 3064856 / 3090701 | Airbnb | 3-8 Jan, 5 n (35) | 4 | £809 / £843 | same | £655.29 / not offered | -19.0% / - | FLAG | p13_0308jan 07:27:26Z |
| P20 | Airbnb | 14-18 Dec, 4 n (15) | 2 | £1,190 (open, min 3) | £1,190.00 | **not offered** (yesterday £938.65) | - | FLAG (NOT CHECKED why) | p20_1418dec 07:25:44Z |
| P20 | Airbnb | 26-27 Dec (27) | 2 | £555 | £555.00 | £424.57 | -23.5% | FLAG | p20_2627dec 07:26:10Z |
| P20 | Airbnb | 26-27 Dec (27) | **6** | £555 | not for sale (max 4) | £464.57 (+£40) | - | FLAG (guests) | p20_2627dec6 07:26:24Z |
| Scott Ellis 3588993 | Airbnb | 10-13 Dec (11) | 4 | £1,077 (pushed £1,086) | £1,077.00 | £781.92 | -27.4% | FLAG | se_1013dec 07:27:49Z |
| Scott Ellis 3588993 | Airbnb | 13-15 Dec (14) | 6 | £658 (pushed £724) | £658.00 | £521.28 | -20.8% (-28.0% vs pushed) | FLAG | p05_1315dec 07:26:38Z |
| Scott Ellis 3588993 | Airbnb | 16-19 Dec (17) | 4 | £1,288 (pushed £1,274) | £1,288.00 | £917.28 | -28.8% | FLAG | se_1619dec 07:27:56Z |
| Scott Ellis 3588993 | Airbnb | 7-10 Jan (39) | 4 | £977 (pushed £985) | £977.00 | £709.20 | -27.4% | FLAG | se_0710jan 07:28:05Z |
| Scott Ellis 3588993 | Airbnb | 5-10 Jan (37) | 6 | £1,607 | £1,607.00 | £1,159.92 | -27.8% | FLAG | p05_0510jan 07:26:49Z |
| P11 / P12 / P13 / all | Booking.com live | 23-26 Dec (search) | 2 | - | e.g. P11 8 Dec £336, P12 7-10 Dec £839, P13 7-10 Dec £657 | NOT CHECKED: AWS WAF 07:29:53Z | - | - | ch29/bk/search.html |
| all | Vrbo / Direct | - | - | - | - | NOT CHECKED: no URL, no checks row | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:

| Card | Gap |
|---|---|
| Scott Ellis 16-19 Dec | £370.72 |
| P12 7-13 Dec | £356.51 |
| P05 5-10 Jan | £335.54 |
| P05 30 Nov-3 Dec | £299.40 |
| Scott Ellis 10-13 Dec | £295.08 |
| Scott Ellis 7-10 Jan | £267.80 |
| P13 3090701 14-19 Dec | £191.14 |
| P12 10-13 Dec | £185.19 |
| P05 13-15 Dec | £185.18 |

### 8. Net to owner per £100 Smoobu base (`channel_economics`, plus observed)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| **Booking.com observed, P11 4-8 Dec (new; 18% Booster)** | **£86.27** on £976 est. / **£77.18** on £1,091 (VAT incl.) | **£70.74 / £63.29** |
| Booking.com observed, P11 5-8 Dec (cancelled 28 Nov; 18%) | £81.10 | £66.50 |
| **Booking.com observed, P13 7-10 Dec (cancelled 28 Nov; 20%)** | **£76.29** | **£61.03** |
| Booking.com observed, P12 4-7 Dec (15%) | £84.33 | £71.68 |
| Booking.com observed, Scott Ellis 30 Dec-4 Jan (15%) | £88.06 | £74.85 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb 0.900 | £90.00 | £76.05 |
| Airbnb 0.765 (cards; P06 8-12 Dec, P04 10-13 Dec) | £76.50 | £64.64 |
| Airbnb 0.738 (P04 weekly 18%) | £73.80 | £62.36 |
| Airbnb 0.720 (Scott Ellis) | £72.00 | £60.84 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- The pack's `warnings` is empty and the model ordering holds.
- **Observed, the cancelled P13 stay (£61.03) netted less than an Airbnb 0.765 stay (£64.64).** So did the new P11 stay if its base was £1,091 (£63.29). On the likelier £976 base it nets £70.74.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): NOT CHECKED (WAF; no Vrbo or direct URL).

**`rate_leak_next_30` (kpi_pack 29 Nov; per property, the top-level field is null), VAT-corrected**
- PriceLabs booked ADR is ex-VAT for Booking.com, so Booking.com nights are multiplied by 1.2. The 7 blank-ref nights (Scott Ellis, pack -29.0%) are dropped.
- The unadjusted run reproduces the pack exactly (`ch29s/vat29.py`).
- The pack compares with today's PriceLabs price, not the price on the booking date.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -21.7% (7 n) | **-12.6%** | Booking.com -2.8% (4 n); Airbnb -25.1% (3 n, 10-13 Dec) |
| P11 | -27.1% (12 n) | **-12.5%** | all Booking.com; now includes 4-7 Dec at £175.42 ex-VAT |
| P12 | -23.0% (2 n) | **-7.6%** | all Booking.com (4-7 Dec) |
| P13 | -28.1% (9 n) | **-22.5%** | Booking.com -25.5% (4 n); Airbnb -20.0% (5 n); 7-9 Dec dropped out with the cancellation |

Airbnb-only flats need no correction: P05 -13.2% (17 n), **P06 -35.3% (7 n, now including 8-11 Dec)**, P20 -39.2% (19 n).

### 9. Fees and min stay

**Fees**
- P11 cleaning £149 on both Booking.com records. P13 £150. P06 £129, plus the new **£80 Additional Guest Fee**.
- The cards reconcile with P04 £142, P06 £129, P13/P20/Scott Ellis/P12 £150 and P05 £195.
- P20 charges +£40 for 6 adults searched (§6).
- 1455 cleaning: NOT CHECKED (its card total is not split).

**Min stay**
- P11 8 Dec min 1; 30 Nov-3 Dec min 2; Jan min 3.
- P13 7-9 Dec min 2 on both twins (Airbnb offers the 3-night stay on both).
- P12 7-10 Dec min 2 and 11-13 Dec min 3 (unchanged).
- P06 6-7 Dec and 12 Dec are min 3, and Airbnb does not offer them (consistent with the setting). **P06 2-3 Dec is offered again** (£250.15).
- Not offered although open with min stay met: **P20 14-18 Dec**, P13 3064856 14-19 Dec and P13 3090701 3-8 Jan. NOT CHECKED why.
- 1455 min stay and Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 layer (a-airbnb-rules), day 31. Unchanged at £4,297.59 confirmed / £4,914.02 including estimates; no new Airbnb booking.**
   - All 31 offered cards are still 0.9 / 0.765 / 0.72 of the pushed Smoobu price. Today's PriceLabs cuts on P12 / P13 / P04 pass through at that tier.
   - Card gaps go up to £370.72 (Scott Ellis 16-19 Dec) and £356.51 (P12 7-13 Dec).
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules. Remove the lead-time rule behind the 0.9 and keep the visible discounts.
2. **Critical: unsynced 1455 is still selling 10-13 / 11-14 Dec (booked on 1657), day 30.** It is still closed from 20 Dec while 1657 sells 20-26 Dec (£718.47).
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec, check 20-26 Dec, then block or unlist and map it to 3562176.
3. **High: Booking.com cancellations at 50.0% (15 of 30; 52.4% of room value) since 24 Oct**, counting the P11 change as cancel + rebook (48.3% as one amended stay).
   - P13 7-10 Dec (£485.20, 9 days out) reopens at £570, 10.4% lower.
   - Confirmed pace is 0.42 a day.
   - Ask Corentin whether to sell only Non-refundable inside 14 days on P12 / P13 (Booking.com extranet > Property > Policies / Rate plans).
4. **High: Booking.com +15% not evidenced (t-bcom-markup-2511), 0 of 5.**
   - P11 4-8 Dec paid £841.99 = £86.27 per £100 on the likely £976 base (£77.18 on £1,091). No promotion set fits within 0.9% at x1.15. The x1.00 fits are slightly closer.
   - Setting: Smoobu > Channel Manager > Booking.com > price overwrite on 3064196 / 2699998 / 3064856 / 3588993. Corentin to screenshot P11 8 Dec Standard (x1.15 = £336, x1.10 = £322).
5. **High: Scott Ellis Special offer 20% still on** (-£130.32 to -£289.98 per card; 0.72x the pushed price), day 8. Airbnb > listing 1823298025501355473 > Pricing > Discounts.
6. **High: P04 Barking discounts not in policy.**
   - Weekly 18% (£27.16 over on 14-21 Dec).
   - Last-minute 15% (about £59-£82 per card).
   - Long stay 10% (-£79.83).
   - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts.
7. **High (Corentin, confirm or revert):**
   - P20 capacity 6 (+£40 for 6 guests on 26 Dec), day 11.
   - P20 26 Dec +100%.
   - P11 23-25 Dec override removal (£273 / £252 / £258).
8. **Medium: open stays not offered on Airbnb.**
   - P20 14-18 Dec (£1,190; offered yesterday at £938.65).
   - P13 3064856 14-19 Dec (£1,154).
   - P13 3090701 3-8 Jan (£843).
   - Cause NOT CHECKED. Corentin to look at each Airbnb calendar.
9. **Medium: P13 twins 13.4-13.9% apart on 15-21 Dec** (was 7.5%) and 8.5-9.2% apart on 7-14 Dec. A PriceLabs DSO on one twin would bring them within about 3%.
10. **Medium: Long stay 10% on 5-6 nights** (P05 -£158.94; P13 -£72.81 / -£90.54; P04 -£79.83).
11. **Medium: orphans.**
    - P11 8 Dec is not closed by the rebooking: a 1 night gap at £292, min 1.
    - P06 6-7 Dec (£527, min 3, not offered): PriceLabs DSO min 2 (Corentin to decide).
    - P06 12 Dec (£280) is a 1-night gap before the intentional block.
12. **Info:**
    - The P06 commission rise is a +£80 guest-fee alteration (owner +£67.60).
    - The P11 block from 5 Jan is gone (55 nights open).
    - Both cancellations are registered in PriceLabs.

Data gaps:
1. Booking.com live prices, Standard vs Smoobu, derived-plan display, plan minimum stays, promotion layers and same-date ordering: NOT CHECKED (AWS WAF 07:29:53Z, not circumvented).
2. What Smoobu held for P11 4-7 Dec at 22:28Z on 28 Nov. The estimate is £976 from PriceLabs `booked_price` / `user_price`; no Smoobu read exists between the two 07:19Z reads. The cause of the roughly 10.5% lower 18:25Z push: NOT CHECKED (PriceLabs agent).
3. Whether the Booking.com overwrite reads +15% on 3064196 / 2699998 / 3064856 / 3588993: NOT CHECKED (not exposed by the Smoobu GET API).
4. Whether P11 4-8 Dec is the same stay as 5-8 Dec: NOT VERIFIED (I do not identify guests).
5. The meaning of the "Cancellation Host Fee / Cancellation Payout" lines on the P06 and P05 Airbnb alterations: NOT CHECKED.
6. Whether 1455 has its own booking from 20 Dec, and its cleaning fee and min stay: NOT CHECKED (map search only).
7. Why P20 14-18 Dec, P13 3064856 14-19 Dec and 3090701 3-8 Jan are not offered although open: NOT CHECKED.
8. P13 1 Dec +50% not visible in Smoobu (£206 / £187): NOT CHECKED (PriceLabs agent).
9. Vrbo and Direct prices: NOT CHECKED. Vrbo +8% and Direct -10% are unconfirmed defaults.
