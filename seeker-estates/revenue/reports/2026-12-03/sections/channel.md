## Channel parity

Run date D = 2026-12-03 (Thursday, GMT). I read `data/policy.json` first and do not re-raise what it settles:
- the 15%/20% stay discounts;
- Booking.com promotion stacking (I report its size only);
- the Visibility Booster;
- the +15% Booking.com markup (since 18 Nov) and the derived rate plans;
- P13 = one flat;
- the P02/P03/P06/P07 blocks, the P14 setup and the handbacks.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments, 3 Dec-28 Feb, fetched **2026-12-03T07:21:22Z** (`ch03/smoobu_rates03.json`).
- **Smoobu GET `/api/reservations`** (modifiedFrom 2 Dec, with cancellations) at 07:21:24Z, plus a per-apartment read of 3593000 / 3593001 / 3588993 with `/price-elements` (amounts only, guest fields dropped; `ch03/smoobu_mod03.json`, `ch03/smoobu_ew_se.json`). Records changed since 2 Dec:
  - **Eagle Wharf 19 (3593001) Airbnb 7-13 Dec, created 2 Dec 15:56, last modified 16:07** (see §1);
  - **Scott Ellis (3588993) Booking.com 30 Dec-4 Jan: now type "cancellation", modified 2 Dec 19:19:03** (see §5). The Dispatcher's "Scott Ellis unchanged" is not correct for status;
  - P12 Booking.com 4-7 Dec modified 2 Dec 16:54:30, amounts unchanged (room £766.54 incl. VAT £127.76, cleaning £150, commission £137.48 = 15.0%);
  - a Scott Ellis 15-16 Dec block record (2 Dec 19:26); 15 Dec now reads available in `/api/rates`.
- **PriceLabs**, one call at a time:
  - `get_user_logs` (listing, 2-3 Dec): 69 entries, all Reyhan, none on Eagle Wharf;
  - `get_listing_date_overrides` 3588993 (3 Dec-28 Feb).
  - PriceLabs prices: the Dispatcher's raw files `data/snapshots/2026-12-03/raw/prices_*.json`.
- **Live Airbnb:** plain public airbnb.co.uk map searches (curl), every page read, **07:23:05Z-07:26:00Z**, so within 2-5 minutes of the Smoobu read (`ch03/air/*.json`: URL, dates, search guests, timestamp).
  - Tight boxes (about 650 m) for Eagle Wharf, P05, P06, P12, P13, P20 and Scott Ellis. Every search was 1-4 pages, well under the 15-page cap.
  - P04 used the usual wide box: 2-6 pages (24-97 cards), also under the cap.
  - One room page was read at 07:26:09Z (`ch03/pg/ew19_room.html`).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P06 £129, P05 £195, P12 £150, P13/P20/Scott Ellis/Eagle Wharf £150.
  - `data/snapshots/2026-12-03/channel_checks.csv` did not exist. I copied it forward from 2 Dec and **appended 61 rows** under `flock .channel_checks.csv.lock` (964 lines now).
- **Booking.com live: NOT CHECKED.** One plain search (Hoxton, 8-9 Dec, 2 adults) at 07:26:26Z returned HTTP 202 with an AWS WAF challenge (`ch03/bk/search.html`). I did not try to get past it.
- **Vrbo / Agoda: NOT CHECKED** (refused by this session's egress proxy on 2 Dec; not retried or routed around).
- **Direct: NOT CHECKED** (no URL).
  - Booking.com +15% and Airbnb 0% are in policy.
  - **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts are in `ch03s/`, card summary in `ch03s/summ.txt`.)

### 1. Eagle Wharf 19 (3593001): first booking, and now live on Airbnb

**Booking: Airbnb, 7-13 Dec (6 n), created 2 Dec 15:56, lead 5 days.** Smoobu channel is Airbnb, and the record is a live "modification of booking", not a cancellation.

| Smoobu price element | £ |
|---|---|
| Base Price (room) | **£889.92** (£148.32/n, = PriceLabs ADR) |
| Cleaning fee | £150.00 |
| Reservation total | £1,039.92 |
| Commission (15.50% of total) | £161.19 |
| "Cancellation Host Fee" / "Cancellation Payout" (Smoobu's standard Airbnb labels) | £161.19 / **£878.73** host payout |

**Paid per £100, against different references**

| Reference for 7-12 Dec | Sum | Guest room per £100 | Host net room per £100 (after 15.5%) |
|---|---|---|---|
| **Smoobu = PriceLabs `price` live at booking** (07:15:55Z push on 2 Dec; Smoobu read 07:22Z: 183/197/207/214/226/209) | **£1,236** | **£72.00** (exactly 0.7200) | **£60.84** |
| PriceLabs `user_price` of the 1 Dec 21:28Z push (180/192/191/201/230/211) | £1,205 | £73.85 | £62.40 |
| Smoobu today (220/231/236/256/267/267) | £1,477 | £60.25 | £50.91 |
| PriceLabs `booked_price` today (233/247/249/267/284/274) | £1,554 | £57.27 (the 0.573x) | £48.39 |

**Which layers explain it.** £889.92 = **£1,236 x 0.9 x 0.8, to the penny**:
- the **hidden 0.9** (Smoobu Airbnb lead-time rule) is -£123.60;
- the **20% new-listing "Special offer"**, visible to guests, is -£222.48.
- **Weekly discount: no.** The stay is 6 nights, so weekly does not apply. On a 7-night Eagle Wharf card (14-21 Dec) Airbnb shows no weekly line either: it does not stack with the Special offer, or is not set.
- **Last-minute 15%: no.** Lead was 5 days and it does not stack with the Special offer, as on Scott Ellis and Eagle Wharf 13.
- **Other: no further discount.** The step from 0.72 to 0.573 is a **moving reference**. PriceLabs repriced the booked nights after the booking (today `booked_price` is £1,554, +25.7% over the £1,236 live at booking). The same drift shows on Eagle Wharf 13: `booked_price` was 262/256/258/262/255 on 2 Dec and is 291/281/283/271/256 today.
- The evening pushes (17:34Z onward) came after the booking, so Airbnb held the 07:15:55Z values at 15:56. Today's cards on 19 itself show 0.9000 x Smoobu exactly.

**a-airbnb-rules (hidden 0.9 layer): +£98.88 confirmed** for this stay (£988.80 without the 0.9 but keeping the 20% offer, against £889.92 paid). The fit is penny-exact to Smoobu values that were read live.
- New totals: **£4,662.77 confirmed** (was £4,563.89) and **£5,377.44 including estimates** (was £5,278.56).

**Is 19 visible on Airbnb? YES (new since 2 Dec).**
- Listing **1831296715867275872**, "Bright Warehouse loft for 6 with bath by Angel", same map pin as 13 (51.5346, -0.0906).
- Room page at 07:26:09Z:
  - host 551951609 "Seeker Estates LTD" (the same account as 13 and the unsynced P04 copy 1455);
  - `isNewListing` true, 0 reviews, `personCapacity` 6;
  - the description says it sleeps 6.
- **Identity, from tight searches well under the cap:**
  - it is **offered 29 Dec-3 Jan**, when 13 is booked and 19 is open;
  - it is **absent 7-10 Dec and 9-12 Dec**, when 19 is booked and 13 is offered.
  - Yesterday's "19 not found" was correct for 2 Dec 07:26-07:37Z; the listing went live later.
- **Pricing:** every 19 card is **0.9000 x Smoobu (= PriceLabs `price`) x 0.8 Special offer = 0.7200**, at leads of 11-40 days.
  - With 6 guests searched on 29 Dec-3 Jan the room is +£300 (+£60/n, i.e. £15 per guest above 2, the same as 13).
- **13 and 19 side by side:**
  - 12-15 Jan: **identical, £386.64 each**.
  - 14-17 Dec: 19 is 21% higher (£444.24 vs £365.76), because PriceLabs raised 19's prices after its booking.
  - 18-22 Dec: 13 is 4.4% higher.
  - **The a-eaglewharf-0212 setup was not applied:** both bases are still 295, the get_user_logs output has no Eagle Wharf entries, and the hidden 0.9 and the 20% offer are both still live.

**Eagle Wharf 13 NYE (29 Dec-3 Jan, Airbnb, created 1 Dec 22:15): still live.**
- Type "modification of booking", last modified 1 Dec 22:34:39, and absent from the cancellations feed.
- Elements are unchanged:
  - Base £884.16, Cleaning £150, Additional Guest Fee £150, total £1,184.16;
  - Commission £183.54;
  - **"Cancellation Payout" £1,000.62**. Smoobu attaches this label to every live Airbnb stay (19, Scott Ellis, P13), so it is the host payout, not a cancellation.
- The 13 card is not offered for 29 Dec-3 Jan (consistent).
- Today PriceLabs prices those nights at 308/296/299/286/270 = £1,459, so the room paid is 0.606 of today's price. That is the same moving-reference effect as on 19; against the price at booking it was 0.72 (2 Dec section).

### 2. t-p04-doublebook, day 34: 1455 still sells the booked nights, and January

| Stay (searched with 2 adults unless noted) | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 | Source (`ch03/air/`) |
|---|---|---|---|---|
| **10-13 Dec** | **booked** | **bookable £600.94** | not offered | p04_1013dec 07:23:05Z |
| **11-14 Dec** | **booked** | **bookable £596.35** | not offered | p04_1114dec 07:23:13Z |
| **16-19 Dec** | **booked** | **bookable £594.06** | not offered | p04_1619dec 07:23:27Z |
| **16-20 Dec** | **booked** | **bookable £763.12** | not offered | p04_1620dec 07:23:20Z |
| **2-4 Jan** | **booked** | **bookable £510.50** | not offered | p04_0204jan 07:23:34Z |
| **2-5 Jan** | **booked** | **bookable £684.20** | not offered | p04_0205jan 07:23:40Z |
| 6-8 / 7-9 Dec (2 n) | open, min 3 | bookable £434.94 / £430.35 | not offered (min 3) | p04_0608dec, p04_0709dec 07:25Z |
| 6-9 Dec | open £476 | bookable £589.47 (4 searched); missing from the 2-adult search | £358.78 | p04_0609dec4 07:25:56Z |
| 7-10 / 13-16 Dec | open | £584.11 / £574.17 | £358.02 / £373.31 | p04_0710dec, p04_1316dec |
| 20-23 Dec | open £606 | **not offered** | £465.87 | p04_2023dec 07:24:01Z |
| **4-7 / 4-9 / 4-11 / 14-17 / 21-24 / 25-28 Jan** | open | **bookable £639.20 / £972.20 / £1,184.15 / £617.60 / £624.80 / £617.60** | £375.30 / £616.50 / £704.04 / £385.20 / £388.80 / £375.30 | p04_0407jan ... p04_2528jan 07:24-07:26Z |

- **Yes, 1455 still sells 10-13, 11-14 and 16-20 Dec, and 2-4 Jan, all booked on 1657.** The card prices are the same as every day since 22 Nov, so the calendar is static.
- **January: yes.** 1455 sells every January stay tested while 1657 sells the same nights, so a guest can book the same January nights twice.
- 1455 is still closed from 20 Dec. It also sells 2-night stays that Smoobu/1657 refuse (min 3).
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec, 16-19 Dec and 2-3 Jan now; then block everything or unlist and map to 3562176.

### 3. Airbnb cards vs PriceLabs today (P13 after the base rise; P05 7-8 / 13-14 Dec)

**Who changed what.** get_user_logs shows these edits by Reyhan on 2 Dec:
- **19:05:39Z: P13 base 250 -> 270** on 3064856, copied to 3090701 and the Vrbo copy (source "reviewPrices"). Same evening, P13 DSOs:
  - 10-18 Dec +4%;
  - 13-18 Dec -2% (12:53Z), then +3% (20:43Z);
  - 19-21 Dec -2% -> +2% -> +5%;
  - Jan 2-31 -2%; Feb -2%.
- **19:06:41-45Z: P05 +5% on 7-8 Dec and 13-14 Dec.** These replace the 1 Dec -8% / -5%. Also P05 Jan 4-31 -2% and Feb -2%.

**P13 (Smoobu = PriceLabs on every card; 0 mismatches on open dates):**

| Card (4 searched) | 3064856 today / 2 Dec | 3090701 today / 2 Dec | Fit |
|---|---|---|---|
| 13-16 Dec | £502.60 / £442.92 (**+13.5%**) | £491.12 / £421.51 (**+16.5%**) | 0.9 x PriceLabs, then Last-minute 15% |
| 17-20 Dec | £615.81 / £569.15 (**+8.2%**) | £597.46 / £522.48 (**+14.4%**) | 0.9 x PriceLabs, then Last-minute 15% |
| 18-21 Dec | £660.95 | £638.77 | 0.765 x PriceLabs, LM folded into the nightly price |
| 3-8 Jan (5 n) | £758.16 / £659.34 (**+15.0%**) | £767.88 / £669.06 (**+14.8%**) | 0.9 x PriceLabs, then Long stay 10% |
| 12-15 Jan | £490.50 | £495.90 | 0.9 x PriceLabs |

- The base rise reached Airbnb in full, and the twins are now 1.1-3.5% apart (not identical).
- P13 Booking.com display: NOT CHECKED (WAF).

**P05 (6 searched):**
- **7-9 Dec**: card room £774.00 = **0.9000 x PriceLabs £860 (431 + 429)**, then Last-minute -£116.11, giving **£657.89**. That is **+13.9%** on 2 Dec (£577.57).
- **13-15 Dec**: **£684.67 = 0.7650 x PriceLabs £895 (454 + 441)**, **+12.3%** on 2 Dec (£609.70).
- So Reyhan's 1 Dec -8% / -5% are reverted on Airbnb, and replaced by +5%.

**Smoobu vs PriceLabs mismatches are NOT a timing artefact today.**
- PriceLabs last pushed these listings at 18:30-19:13Z on 2 Dec. Smoobu was read 12 h later (07:21:22Z), with no push in between.
- Open-date mismatches above £2 to 31 Jan:
  - P04: 5;
  - P05: 6 (e.g. 7 Dec 431 vs 427);
  - P20: 10 (e.g. **18 Dec £375 vs £328**);
  - Scott Ellis: 21 (e.g. 2 Jan £430 vs £529);
  - P06: 1.
- Every Airbnb card on these listings is exactly **0.9000 / 0.7650 x the PriceLabs `price`, not Smoobu**: P04 9 cards, P05 2, P20 3, Scott Ellis 4.
- P13, P12, P11 and Eagle Wharf are aligned (0 mismatches).
- So `/api/rates` on the mismatched listings does not show what Airbnb sells. Why: NOT CHECKED (for the PriceLabs agent).

### 4. Scott Ellis, P20 capacity, P04 discounts

**Scott Ellis 20% Special offer: still on (day 12).** Every card is 0.9 x PriceLabs x 0.8 = 0.7200 (4 searched, min 3 bedrooms):

| Stay | Smoobu / PriceLabs | Card room | Special offer |
|---|---|---|---|
| 10-13 Dec | £1,145 / £1,107 | £797.04 | -£199.26 |
| 14-16 Dec | £625 / £623 | £448.56 | -£112.14 |
| **29 Dec-2 Jan (newly open)** | **£2,616 / £2,586** | **£1,861.92** | **-£465.48** |
| 7-10 Jan | £872 / £871 | £627.12 | -£156.78 |

- **The Booking.com 30 Dec-4 Jan stay was cancelled on 2 Dec at 19:19:03.**
  - It was worth total £2,388.40 (room £2,238.40 incl. VAT £373.07; commission £358.26 = 15.0%).
  - 29 Dec-3 Jan is now open (Smoobu 696/680/679/561/529, min 4 on 29-31 Dec). Airbnb sells the NYE run at 0.72.
- **PriceLabs DSOs (get_listing_date_overrides):**
  - Reyhan's 1 Dec -2% on 11-18 Dec were **replaced at 2 Dec 18:27Z by min-stay-only overrides**, so the December -2% are reverted.
  - **-2% on 4 Jan-28 Feb is still on.**
  - 29-31 Dec is +5% (min 4; edited 18:19Z, an hour before the cancellation).
  - 19 Dec is +2%.
- Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin to keep or end).

**P20 capacity: day 15, not changed.**
- 26-27 Dec with **6 guests searched**: room £517.36, against £477.36 with 2 searched (**+£40**).
- Setting: Airbnb listing 1791529331262420081 > Listing details > Guests: 4 (Corentin to confirm or revert).
- No P20 card sits at the 180 minimum.
- Reyhan changed P20 14-16 Dec -2% -> +2% and 17-18 Dec -2% -> +5%, and added Jan / Feb -2%.

**P04 (1657) discounts:**
- **Last-minute 15%: on.** 6-9 Dec shows a -£63.32 line; 7-10, 13-16 and 20-23 Dec have it folded in (0.765).
- **Weekly 18%: on.** 4-11 Jan shows -£154.56, which is 18.0% of £858.60. Policy expects 15%, so the extra 3% is **-£25.76** on this card.
- Long stay 10%: **not** shown on the 5-night 4-9 Jan card.
- **PriceLabs:**
  - Reyhan replaced P04 6-26 Dec -5% with **-1%** (2 Dec 19:12:36Z), a partial revert;
  - added **-2% on 2-31 Jan and -2% on Feb**.
- Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts. Set Last-minute to 0% and Weekly 18% to 15%.

### 5. Booking.com: totals unchanged; t-bcom-markup-2511 still 0 of 5

| Since 24 Oct (mapped flats; P04 20-23 Nov triplicate counted once; room VAT incl.) | Bookings | Room £ |
|---|---|---|
| Gross | **30** (unchanged) | £21,277.81 |
| Still confirmed | **15** (unchanged) | £10,135.82 |
| Cancelled | **15** (unchanged) | £11,141.99 (52.4%) |

- `reservations.csv` on 3 Dec is identical to 2 Dec.
- The last new Booking.com booking on a mapped flat is still P11 4-8 Dec (made 28 Nov 22:28Z), now 4.4 days ago.
- **Unmapped (outside these totals):** Scott Ellis Booking.com 30 Dec-4 Jan **cancelled** on 2 Dec 19:19 (room £2,238.40).
- **t-bcom-markup-2511: 0 of 5** (display NOT CHECKED, WAF 07:26:26Z).
  - Screenshot target for Corentin: **P11 8 Dec** (1-night gap, min 1). Smoobu and PriceLabs both show **£259** today.
  - So Standard should read **£298** at x1.15 (£297.85 rounded up) and Non-refundable £268.20. At x1.10 Standard would read £285.

### 6. Discount stacking seen (Airbnb, 3 Dec)

| Channel / flat | Active discounts seen | Effective vs PriceLabs price |
|---|---|---|
| Airbnb, synced flats, lead 3-23 days | hidden 0.9 + Last-minute 15% (shown as a line or folded in) | **0.765** (P04, P05, P06, P12, P13, P20) |
| Airbnb, lead over 28 days | hidden 0.9 | 0.900 (P04 Jan, P13 12-15 Jan) |
| Airbnb P13, 5 n | hidden 0.9 + Long stay 10% | 0.810 |
| Airbnb P04, 7 n | hidden 0.9 + Weekly 18% | 0.738 |
| **Airbnb Scott Ellis, Eagle Wharf 13, Eagle Wharf 19** | hidden 0.9 + Special offer 20% (Last-minute and Weekly do not stack) | **0.720** (room) |
| Eagle Wharf, 6 guests searched | 0.72 + £15/guest/night above 2 (not discounted) | 0.952 on 29 Dec-3 Jan (19) |
| Airbnb P20, 6 guests searched | 0.765 + £40 extra-guest charge | 0.829 on 26 Dec |
| Booking.com, all flats | Booster commission + guest-side promotions | NOT CHECKED (WAF) |

### 7. Parity table

Expected = Smoobu x policy (Airbnb 0% markup; weekly 15% at 7+ nights). Displayed = room after visible discounts, before taxes, cleaning excluded. "Search guests" is the search parameter. Every row's source is `ch03/air/<tag>.json` and the matching 3 Dec `channel_checks.csv` row.

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| P04 1657 | Airbnb | 6-9 Dec (3) | 2 | £476 | £476.00 | £358.78 | -24.6% (-£117.22) | FLAG | p04_0609dec 07:23:46Z |
| P04 1657 | Airbnb | 7-10 Dec (4) | 2 | £475 | £475.00 | £358.02 | -24.6% (-£116.98) | FLAG | p04_0710dec 07:25:48Z |
| P04 1657 | Airbnb | 13-16 Dec (10) | 2 | £488 | £488.00 | £373.31 | -23.5% (-£114.69) | FLAG | p04_1316dec 07:23:54Z |
| P04 1657 | Airbnb | 20-23 Dec (17) | 2 | £606 | £606.00 | £465.87 | -23.1% (-£140.13) | FLAG | p04_2023dec 07:24:01Z |
| P04 1657 | Airbnb | 4-7 Jan (32) | 2 | £419 | £419.00 | £375.30 | -10.4% (-£43.70) | FLAG | p04_0407jan 07:24:08Z |
| P04 1657 | Airbnb | 4-9 Jan, 5 n (32) | 2 | £691 | £691.00 | £616.50 | -10.8% (-£74.50) | FLAG | p04_0409jan 07:24:18Z |
| P04 1657 | Airbnb | 4-11 Jan, 7 n (32) | 2 | £962 | £817.70 (weekly 15%) | £704.04 | -13.9% (-£113.66) | FLAG | p04_0411jan 07:24:29Z |
| P04 1657 | Airbnb | 14-17 / 21-24 / 25-28 Jan | 2 | £433 / £438 / £425 | same | £385.20 / £388.80 / £375.30 | -11.0% / -11.2% / -11.7% | FLAG | p04_1417jan, p04_2124jan, p04_2528jan |
| **P04 unsynced 1455** | Airbnb | **10-13 / 11-14 / 16-19 / 16-20 Dec; 2-4 / 2-5 Jan** | 2 | **booked** | not for sale | **£600.94 / £596.35 / £594.06 / £763.12 / £510.50 / £684.20 card incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec ... p04_0205jan |
| P04 unsynced 1455 | Airbnb | open Dec / Jan stays (see §2) | 2 / 4 | open | n/a (unsynced copy) | £430.35-£1,184.15 card incl. cleaning | n/a | FLAG (double-sell) | §2 |
| P05 | Airbnb | 7-9 Dec (4) | 6 | £850 | £850.00 | £657.89 | -22.6% (-£192.11) | FLAG | p05t_0709dec 07:23:43Z |
| P05 | Airbnb | 13-15 Dec (10) | 6 | £894 | £894.00 | £684.67 | -23.4% (-£209.33) | FLAG | p05t_1315dec 07:23:45Z |
| P06 | Airbnb | 6-8 Dec (3) | 2 | £561 | £561.00 | £427.63 | -23.8% (-£133.37) | FLAG | p06t_0608dec 07:24:08Z |
| P12 | Airbnb | 7-10 Dec (4) | 2 | £738 | £738.00 | £564.56 | -23.5% (-£173.44) | FLAG | p12t_0710dec 07:24:04Z |
| P12 | Airbnb | 12-13 Dec (1 n) | 2 | £296 (min 2) | not for sale | not offered | - | consistent | p12t_1213dec 07:24:06Z |
| P13 3064856 / 3090701 | Airbnb | 13-16 Dec (10) | 4 | £657 / £642 | same | £502.60 / £491.12 | -23.5% / -23.5% | FLAG | p13t_1316dec 07:23:31Z |
| P13 3064856 / 3090701 | Airbnb | 17-20 Dec (14) | 4 | £805 / £781 | same | £615.81 / £597.46 | -23.5% / -23.5% | FLAG | p13t_1720dec 07:23:33Z |
| P13 3064856 / 3090701 | Airbnb | 18-21 Dec (15) | 4 | £864 / £835 | same | £660.95 / £638.77 | -23.5% / -23.5% | FLAG | p13t_1821dec 07:23:35Z |
| P13 3064856 / 3090701 | Airbnb | 3-8 Jan, 5 n (31) | 4 | £936 / £948 | same | £758.16 / £767.88 | -19.0% / -19.0% | FLAG | p13t_0308jan 07:23:36Z |
| P13 3064856 / 3090701 | Airbnb | 12-15 Jan (40) | 4 | £545 / £551 | same | £490.50 / £495.90 | -10.0% / -10.0% | FLAG | p13t_1215jan 07:23:40Z |
| P20 | Airbnb | 14-18 Dec (11) | 2 | £1,131 | £1,131.00 | £858.33 | -24.1% (-£272.67) | FLAG | p20t_1418dec 07:23:53Z |
| P20 | Airbnb | 26-27 Dec (23) | 2 | £623 (min 1) | £623.00 | £477.36 | -23.4% (-£145.64) | FLAG | p20t_2627dec 07:24:01Z |
| P20 | Airbnb | 26-27 Dec (23) | **6** | £623 | not for sale (max 4) | £517.36 (+£40) | - | FLAG (guests) | p20t_2627dec6 07:24:02Z |
| Scott Ellis 3588993 | Airbnb | 10-13 Dec (7) | 4 | £1,145 | £1,145.00 | £797.04 | -30.4% (-£347.96) | FLAG | se_t1013dec 07:23:46Z |
| Scott Ellis | Airbnb | 14-16 Dec (11) | 4 | £625 | £625.00 | £448.56 | -28.2% (-£176.44) | FLAG | se_t1416dec 07:23:48Z |
| Scott Ellis | Airbnb | **29 Dec-2 Jan (26)** | 4 | £2,616 | £2,616.00 | **£1,861.92** | **-28.8% (-£754.08)** | FLAG | se_t2902jan 07:23:50Z |
| Scott Ellis | Airbnb | 7-10 Jan (35) | 4 | £872 | £872.00 | £627.12 | -28.1% (-£244.88) | FLAG | se_t0710jan 07:23:52Z |
| EW13 3593000 (not in id_map) | Airbnb | 7-10 Dec (4) | 2 | £567 | £567.00 | £408.24 | -28.0% (-£158.76) | FLAG | ews_0710dec 07:23:07Z |
| EW13 | Airbnb | 9-12 Dec (6) | 2 | £626 | £626.00 | £450.72 | -28.0% (-£175.28) | FLAG | ews_0912dec 07:23:11Z |
| EW13 / EW19 | Airbnb | 14-17 Dec (11) | 2 | £508 / £617 | same | £365.76 / £444.24 | -28.0% / -28.0% | FLAG | ews_1417dec 07:23:13Z |
| EW13 / EW19 | Airbnb | 14-21 Dec, 7 n (11) | 2 | £1,369 / £1,502 | £1,163.65 / £1,276.70 (weekly 15%) | £985.68 / £1,081.44 | -15.3% / -15.3% | FLAG | ews_1420dec 07:23:27Z |
| EW13 / EW19 | Airbnb | 18-22 Dec (15) | 2 | £904 / £866 | same | £650.88 / £623.52 | -28.0% / -28.0% | FLAG | ews_1822dec 07:23:17Z |
| EW13 / EW19 | Airbnb | 12-15 Jan (40) | 2 | £537 / £537 | same | **£386.64 / £386.64 (identical)** | -28.0% / -28.0% | FLAG | ews_1215jan 07:23:22Z |
| **EW19 3593001 (not in id_map)** | Airbnb | **29 Dec-3 Jan (26)** | 2 | £1,296 | £1,296.00 | £933.12 | -28.0% (-£362.88) | FLAG | ews_2903jan 07:23:05Z |
| EW19 | Airbnb | 29 Dec-3 Jan | 6 | £1,296 | £1,296.00 | £1,233.12 incl. +£300 extra guests (£933.12 ex-extra) | -28.0% ex-extra | FLAG | ews_2903jan6 07:23:20Z |
| EW13 29 Dec-3 Jan; EW19 7-10 / 9-12 Dec | Airbnb | - | 2 | booked | - | not offered | - | consistent | ews_2903jan, ews_0710dec, ews_0912dec |
| all flats incl. EW13 / EW19 / Scott Ellis | Booking.com | - | - | - | - | NOT CHECKED: AWS WAF 07:26:26Z | - | - | ch03/bk/search.html |
| P11 (example) | Booking.com live | 8-9 Dec | 2 | £259 | £298 | NOT CHECKED: AWS WAF 07:26:26Z | - | - | ch03/bk/search.html |
| P11 / P12 / P13 | Vrbo | - | - | - | - | NOT CHECKED: egress proxy refuses vrbo.com | - | - | - |
| all | Agoda | - | - | - | - | NOT CHECKED: egress proxy refuses agoda.com | - | - | - |
| all | Direct | - | - | - | - | NOT CHECKED: no URL, no checks row | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:
- Scott Ellis 29 Dec-2 Jan **£754.08** and 10-13 Dec £347.96;
- EW19 29 Dec-3 Jan £362.88;
- P20 14-18 Dec £272.67;
- EW13 18-22 Dec £253.12;
- P05 13-15 Dec £209.33.

### 8. Net to owner per £100 Smoobu base (`channel_economics`, plus observed)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb 0.900 | £90.00 | £76.05 |
| Airbnb 0.765 (default inside 28 days) | £76.50 | £64.64 |
| Airbnb 0.720 (Scott Ellis, Eagle Wharf 13/19) | £72.00 | £60.84 |
| **Airbnb Eagle Wharf 19 booking 7-13 Dec (vs Smoobu at booking £1,236)** | **£72.00** | **£60.84** |
| Airbnb Eagle Wharf 13 booking 29 Dec-3 Jan (vs PriceLabs at booking £1,293) | £68.38 | £57.78 |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- The pack's `warnings` is empty and the model ordering holds (Booking.com nets £13.25 more than Airbnb).
- Observed, Airbnb inside 28 days nets £64.64, and the new-listing flats net £57.78-£60.84, i.e. £24-£27 under the Airbnb model.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): NOT CHECKED (WAF; Vrbo and Agoda refused by proxy; no direct URL).

**`rate_leak_next_30` (kpi_pack 3 Dec; per property, top-level null), VAT-corrected**
- Booking.com nights are multiplied by 1.2, because PriceLabs booked ADR is ex-VAT for Booking.com.
- The 21 blank-ref nights (Scott Ellis, Eagle Wharf 13 and 19; pack -32.9%) are dropped.
- The unadjusted run reproduces the pack exactly (`ch03s/vat03.py`).
- **Caveat:** `booked_price` is a moving reference. On booked nights PriceLabs keeps repricing it; on Eagle Wharf 19 it is now +25.7% over the price live at booking. Gaps on flats whose prices rose after booking are overstated, e.g. P13 after the 270 base.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -36.4% (14 n) | **-34.7%** | Airbnb -37.8% (12 n); Booking.com -11.6% (2 n) |
| P11 | -34.7% (16 n) | **-21.7%** | all Booking.com |
| P12 | -24.1% (2 n) | **-8.9%** | all Booking.com |
| P13 | -34.0% (7 n) | **-27.3%** | Booking.com -34.9% (4 n); Airbnb -14.7% (3 n); reference raised by the 250 -> 270 base |

Airbnb-only flats need no correction: P05 -14.1% (19 n), P06 -32.5% (5 n), P20 -41.4% (19 n).

### 9. Fees and min stay

**Fees**
- Cards reconcile with cleaning P04 £142, P06 £129, P05 £195, P12 £150, P13/P20/Scott Ellis/Eagle Wharf £150.
- Eagle Wharf 19's booking: cleaning £150.00, the same as Smoobu.
- Eagle Wharf 13 and 19: +£15 per search guest above 2 per night.
- P20: +£40 at 6 guests searched.
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay (Airbnb vs Smoobu)**
- P04 1657 refuses 2-night stays (min 3) while **1455 sells them** (6-8, 7-9 Dec).
- P12: 12-13 Dec (1 n) is not offered, consistent with min 2.
- Eagle Wharf: every offered stay meets min 3 / 4.
- Scott Ellis 29 Dec-2 Jan (4 n) is offered (min 4).
- P20: 26 Dec min 1 offered; 14-18 Dec (min 3) offered.
- **P13 9 Dec:** Smoobu min 2 on both listings with 8 and 10 Dec closed, so the night cannot be sold. Raised for the occupancy / PriceLabs agents; not searched.
- Booking.com plan minimums: NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 layer (a-airbnb-rules), day 35: £4,662.77 confirmed / £5,377.44 incl. estimates.**
   - Today adds **+£98.88 confirmed** for Eagle Wharf 19, 7-13 Dec: £889.92 = £1,236 x 0.9 x 0.8, penny-exact.
   - The layer is live on all cards, now including Eagle Wharf 19.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment (including 3593000 and 3593001) > Default pricing rules. Remove the lead-time rule behind the 0.9; keep the visible discounts.
2. **Critical: unsynced 1455 still sells nights booked on 1657 (10-12 and 16-19 Dec, 2-3 Jan), day 34.**
   - It also sells all January stays tested (e.g. 4-11 Jan £1,184.15) while 1657 sells the same nights, and it takes 2-night stays that Smoobu refuses.
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 Dec, 16-19 Dec and 2-3 Jan now; then block everything or unlist and map to 3562176.
3. **High: both Eagle Wharf flats now sell at 0.72 of PriceLabs.**
   - 19 went live on Airbnb (listing 1831296715867275872) after 07:37Z on 2 Dec.
   - Its first booking paid **£148.32/n = £72.00 per £100 of the price at booking**, host net £60.84. The 0.573x in the brief is a moving-reference artefact; no weekly or other layer is involved.
   - Open cards are £142-£363 under Smoobu, and 12-15 Jan is priced identically on 13 and 19.
   - **a-eaglewharf-0212 not applied.** Settings (Corentin's call):
     - Airbnb host 551951609 > listings 1830618525454456201 and 1831296715867275872 > Pricing > Discounts > New listing promotion;
     - the Smoobu Airbnb rule (item 1);
     - PriceLabs 19 base 295 -> 289.
   - Eagle Wharf 13 NYE is still live (host payout £1,000.62).
4. **High: Scott Ellis Special offer 20% still on (day 12), and the Booking.com NYE stay (room £2,238.40) was cancelled on 2 Dec 19:19.**
   - Airbnb now sells 29 Dec-2 Jan at **£1,861.92 room (-£754.08 vs Smoobu; offer -£465.48)**.
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
5. **High: Booking.com cancellations 50.0% (15 of 30), unchanged; t-bcom-markup-2511 0 of 5.** Corentin to screenshot P11 8 Dec Standard: expect **£298** (Smoobu = PriceLabs £259 x1.15).
6. **High (Corentin, confirm or revert): Reyhan's 2 Dec edits.** They go against "cut PriceLabs discounts":
   - new -2% DSOs on Jan/Feb for P04, P05, P13 and P20, and P04 6-26 Dec -1%;
   - Scott Ellis 4 Jan-28 Feb -2% is still on.
   - These went with Corentin's direction (for information): P13 base 250 -> 270 (cards +8-16%), P05 7-8 / 13-14 Dec -8% / -5% -> +5% (cards +13.9% / +12.3%), and the Scott Ellis December -2% removed.
7. **High: P04 Last-minute 15%** (-£63.32 on 6-9 Dec; folded into 3 other December cards) **and Weekly 18% vs policy 15%** (-£25.76 extra on 4-11 Jan).
   - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts. Set Last-minute to 0% and Weekly to 15%.
8. **Medium: Long stay 10% on 5 nights for P13** (-£84.24 / -£85.32 on 3-8 Jan), not in policy. It is not offered on P04, Eagle Wharf or Scott Ellis.
9. **Medium: P20 capacity 6 (+£40 at 6 guests), day 15.** Setting: Airbnb listing 1791529331262420081 > Guests: 4.
10. **Info:**
    - Smoobu `/api/rates` differs from PriceLabs on P04, P05, P06, P20 and Scott Ellis 12 h after the last push, and the Airbnb cards follow PriceLabs. It is not a snapshot timing artefact.
    - P13 twin cards are 1.1-3.5% apart.

Data gaps:
1. Booking.com live prices: Standard vs Smoobu, derived-plan display, plan minimum stays, promotion layers and same-date ordering, including whether either Eagle Wharf flat is on Booking.com. All NOT CHECKED (AWS WAF 07:26:26Z, not circumvented).
2. Vrbo and Agoda: NOT CHECKED (egress proxy refuses vrbo.com / agoda.com; not retried). Direct: no URL. Vrbo +8% and Direct -10% are unconfirmed defaults; Agoda has no config entry.
3. Eagle Wharf 19 booking: Airbnb's own breakdown was not seen. The 0.9 x 0.8 split is inferred from a penny-exact fit to Smoobu values read at 07:22Z on 2 Dec, and assumes no push between 07:15:55Z and the booking at 15:56. Whether 13 and 19 use different photos: NOT CHECKED (titles differ).
4. Why Smoobu `/api/rates` differs from what Airbnb sells on P04/P05/P06/P20/Scott Ellis, and whether Booking.com holds the Smoobu or the PriceLabs value: NOT CHECKED.
5. 1455: own bookings from 20 Dec, cleaning fee and min stay: NOT CHECKED (map search only). The 6-9 Dec card is missing from the 2-adult search but present at 4 searched (ranking drop, not a closure).
6. Scott Ellis 15-16 Dec block record (2 Dec 19:26) against `/api/rates` showing 15 Dec available: the record type is NOT CHECKED.
