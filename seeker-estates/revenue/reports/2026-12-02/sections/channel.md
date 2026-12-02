## Channel parity

Run date D = 2026-12-02 (Wednesday, GMT). I read `data/policy.json` first and do not re-raise what it settles:
- the 15%/20% stay discounts;
- Booking.com promotion stacking (I report its size only);
- the Visibility Booster;
- the +15% Booking.com markup (since 18 Nov) and the derived rate plans;
- P13 = one flat;
- the P02/P03/P06/P07 blocks, the P14 setup and the handbacks.

**Sources (all read-only)**
- **Smoobu GET `/api/rates`**: 18 apartments (16 mapped + 3593000/3593001), 2 Dec-28 Feb, fetched **2026-12-02T07:22:52Z** (`ch02/smoobu_rates02.json`). Re-fetched at 07:35:24Z: identical on every date to 31 Jan (`smoobu_rates02b.json`).
- **Smoobu GET `/api/reservations`** (modifiedFrom 1 Dec, with cancellations) plus `/price-elements` per stay (amounts only, guest fields dropped; `ch02/smoobu_mod02.json`). Records:
  - Eagle Wharf 13 (3593000) Airbnb 29 Dec-3 Jan, made 1 Dec 22:15 (see §2).
  - P04 Booking.com 25 Nov-2 Dec (made 20 Oct), re-modified 1 Dec 11:37; total £1,056.90, unchanged. No price elements were returned.
  - Blocks: P04 2-3 Dec (made 1 Dec 11:37, the same minute as that Booking.com modification); P13 3064856 7-9 Dec (1 Dec 17:54); 3593000 and 3593001 1-7 Dec (1 Dec 18:25).
- **P13 28 Nov-1 Dec**: separate GET (apartment 3064856, from/to window) with its price elements (`ch02/smoobu_p13alt.json`).
- **PriceLabs**, one call at a time:
  - `get_customizations` 3593000;
  - `get_user_logs` (listing, 1-2 Dec): 33 entries, all Reyhan;
  - `get_pms_reservations` (booked 1-2 Dec): 1 record, the 3593000 booking;
  - `get_neighbourhood_data` 3593000: Nearby Listings, Studio/1/2 BR, 232 comps.
- **Live Airbnb:** plain public airbnb.co.uk map searches (curl), every page read, **07:26:03Z-07:37:08Z** (`ch02/air/*.json`: URL, dates, search guests, timestamp). One room page was read at 07:26:43Z (`ch02/pg/ew_room.html`).
  - Room = first price line minus cleaning, before taxes. Cleaning: P04 £142, P06 £129, P05 £195, P12 £150 (£125 at 2 nights or fewer), P13/P20/Scott Ellis/Eagle Wharf £150.
  - `data/snapshots/2026-12-02/channel_checks.csv` already existed (another agent had copied it forward). I **appended 48 rows** under `flock .channel_checks.csv.lock` (903 lines now).
- **Method correction (important):** wide searches that reach Airbnb's 15-page cap (about 200-240 cards) can drop a listing. Today, 5 "not offered" results from wide searches all turned up as **offered** in a tight (about 650 m) box at 07:36-07:37Z:
  - P06 6-8 Dec and 12-13 Dec;
  - P12 7-10 Dec;
  - P13 3090701 3-8 Jan;
  - Scott Ellis 5-10 Jan.

  Yesterday's P06 6-8 Dec / P13 3-8 Jan / P20 14-18 Dec "not offered" findings came from 13-15-page searches and **may have been truncation artefacts**. Only "not offered" results from searches under the cap count below.
- **Booking.com live: NOT CHECKED.** One plain search (Hoxton, 9-12 Dec, 2 adults) at 07:27:53Z returned HTTP 202 with an AWS WAF challenge (`ch02/bk/search.html`). I did not try to get past it.
- **Vrbo / Agoda: NOT CHECKED** (vrbo.com and agoda.com are refused by this session's egress proxy; not retried or routed around).
- **Direct: NOT CHECKED** (no URL).
  - Booking.com +15% and Airbnb 0% are in policy.
  - **Vrbo +8% and Direct -10% (`rm/config.py` CHANNELS) are still unconfirmed defaults; Corentin has not confirmed them.**

(Scratch = `/tmp/claude-0/-home-user-seeker-social/33ffe751-5682-5be6-8410-99ebc2a7045b/scratchpad/`; scripts are in `ch02s/`, card summary in `ch02s/summ.txt`.)

### 1. P13 28 Nov-1 Dec Airbnb alteration (3064856, made 18 Oct, checked out 1 Dec)

Smoobu record type "modification of booking", **modifiedAt 1 Dec 16:16:38**, i.e. after checkout. Price elements (amounts only):

| Element | Before (1 Dec snapshot) | Now |
|---|---|---|
| Base Price (room) | £517.90 | **£210.07** (-£307.83, -59.4%) |
| Cleaning fee | £100.00 | **£99.78** (-£0.22) |
| Reservation total | £617.90 | **£309.85** (-£308.05, -49.9%) |
| Commission / "Cancellation Host Fee" | £95.78 (15.5%) | **£48.03** (15.5% of £309.85) |
| "Cancellation Payout" (host net) | £522.12 | **£261.82** (-£260.30) |
| **"Total Paid Amount"** (new element) | - | **£522.12** |

- **No element is named refund, alteration or resolution.**
- "Cancellation Host Fee / Cancellation Payout" are Smoobu's standard Airbnb labels and also appear on live, uncancelled stays (P13 2-7 Dec, Eagle Wharf 29 Dec-3 Jan). They do not mean this stay was cancelled.
- The one new element, **"Total Paid Amount £522.12", equals the original host payout to the penny** (£617.90 - £95.78).
- The record therefore reads as a post-stay reduction of about half the host total, applied after £522.12 had been recorded as paid. If Airbnb has already paid out £522.12, it would recover **£260.30** from future payouts.
- Whether this is a guest refund, an alteration or a Resolution Centre claim, and whether £260.30 will be clawed back: **NOT VERIFIED**. Check Airbnb host > Earnings > Transaction history for this stay.
- **Effect on a-airbnb-rules: none.**
  - The tracker counts Airbnb bookings made after 21 Oct (policy `airbnb_discount`: manual promotions removed on 21 Oct). This stay was made on 18 Oct and was never in the total.
  - The total stays **£4,563.89 confirmed**. Including estimates it is now **£5,278.56**, because the Eagle Wharf booking adds £98.24 (§2).
- Effect elsewhere (for the occupancy / PriceLabs agents): November room revenue -£307.83 (215 n / £40,104.81 -> 215 n / £39,796.98). All 3 nights are in November.
  - The stay was made 18 Oct, so whether it is inside the "18 Oct base rises" window depends on whether that window includes 18 Oct. The P13 figure (+24 n / +£4,219.45) falls by £307.83 if it does.

### 2. NEW Eagle Wharf 13 / 19 (Smoobu 3593000 / 3593001, N1 7EH) — not in id_map, P21/P22 candidates

**Airbnb: one live listing found, and it behaves as Eagle Wharf 13.**
- Listing **1830618525454456201**, "Warehouse loft for 6 with exposed brick by Angel", 1 bedroom / 3 beds, map pin 51.5346, -0.0906 (= the Smoobu/PriceLabs coordinates).
- Room page (07:26:43Z): host 551951609, displayed as "Seeker Estates LTD". **This is the same host account as the unsynced P04 copy 1455.** `isNewListing` true, `personCapacity` 6, 0 reviews. The description says it sleeps 6 (double bed + two double sofa beds).
- **Identity:** I ran 10 searches in a 650 m box. The card is **not offered 29 Dec-3 Jan or 28 Dec-3 Jan**, which are exactly 3593000's booked nights. 3593001 is open on those dates (Smoobu £1,290, min 4) and does not appear either. It is offered on every other open stay tested. 3-6 Dec is not offered (blocked in Smoobu on both).
- **Eagle Wharf 19 (3593001): no Airbnb listing found** in 10 searches (wide and tight, 2/4/6 adults, 9 Dec-17 Jan). Either it is not live yet, or it is not public: NOT CHECKED which.
- **Booking.com, both: NOT CHECKED** (AWS WAF 07:27:53Z).

**What the cards show (search parameters only):**

| Stay (lead) | Search guests | Smoobu 3593000 | PriceLabs values pushed before 07:15Z (`user_price`) | Card room | Special offer | After offer | Source |
|---|---|---|---|---|---|---|---|
| 9-12 Dec (7) | 2 | £647 | £622 | £559.80 = **0.9000** x £622 | -£111.96 (20%) | £447.84 | `ew_0912dec` 07:26:03Z |
| 9-12 Dec | 4 | £647 | £622 | £649.80 (+£90.00) | -£111.96 | £537.84 | `ews_0912dec4` 07:35:07Z |
| 9-12 Dec | 6 | £647 | £622 | £739.80 (+£180.00) | -£111.96 | £627.84 | `ew_0912dec6` 07:27:42Z |
| 9-13 Dec (7) | 2 | £856 | £833 | £749.70 = 0.9000 x £833 | -£149.94 | £599.76 | `ew_0913dec` 07:27:46Z |
| 14-17 Dec (12) | 2 | £524 | £523 | £470.70 = 0.9000 | -£94.14 | £376.56 | `ew_1417dec` 07:29:01Z |
| 18-22 Dec (16) | 2 | £905 (3593001 £852) | £846 | £761.40 = 0.9000 | -£152.28 | £609.12 | `ews_1822dec` 07:35:08Z |
| 12-15 Jan (41) | 2 | £539 | £541 | £486.90 = 0.9000 | -£97.38 | £389.52 | `ews_1215jan` 07:35:15Z |
| 12-17 Jan, 5 n (41) | 2 | £923 | £928 | £835.20 = 0.9000 | -£167.04 | £668.16 | `ews_1217jan` 07:36:24Z |
| 4-9 Jan, 5 n (33) | 2 | £944 | £934 | £840.60 = 0.9000 | -£168.12 | £672.48 | `ews_0409jan` 07:36:28Z |
| 29 Dec-3 Jan / 28 Dec-3 Jan | 2 | booked | - | **not offered** | - | - | `ews_2903jan`, `ews_2803jan` 07:35:11-12Z |

- **Hidden 0.9 layer: YES**, at every lead tested (7-41 days), on the PriceLabs values pushed on 1 Dec at 21:28Z.
  - PriceLabs refreshed both listings at 07:15:55Z today and Smoobu already holds the new values. The Airbnb cards at 07:26-07:36Z still show the old ones.
  - Last-minute 15% does not appear: as on Scott Ellis, it does not stack with the Special offer.
- **20% new-listing promotion: YES**, shown to guests as "Special offer". It applies to the room only. **Effective 0.720 of the PriceLabs price**, and 0.692-0.724 of today's Smoobu.
  - PriceLabs has no new-listing discount of its own. Its customizations on 3593000 are occupancy-based "Aggressive" (-20% to -30% at low occupancy inside 30 days), booking-recency factor default, far-out +30% after 150 days, and last-minute "No discount". That is why nightly prices of £168-£281 sit under the 295 base.
- **+£15/guest above 2: YES.** 4 guests searched = +£30/night; 6 guests searched = +£60/night. The Special offer does not reduce it. Cleaning £150.
- **Versus the N1 market** (PriceLabs Nearby Listings, Studio/1/2 BR, 232 comps):
  - 9-11 Dec: the card after the offer is **£149.28/n**, against a market median of **£192**/n and a 25th percentile of £156/n. That is under the 25th percentile.
  - 14-16 Dec: £125.52/n vs median £181.
  - Note the comp set sleeps fewer people than this 6-sleeper.
- **Duplicate risk.**
  - On Airbnb today there is no live twin, because 19 was not found.
  - In Smoobu/PriceLabs the two are **identical on every open date except 18 Dec-1 Jan**, where 3593000 is 6-7% higher after its booking (e.g. 18 Dec £242 vs £227). The PriceLabs `user_price` values (pushed 21:28Z) were identical on every date.
  - If 19 goes live with the same photos and these prices, it repeats the P13 twin problem (policy `listing_facts.P13`: keep slightly different prices and photos).
  - Setting: PriceLabs > 19 Eagle Wharf > base price, or a standing +2-3% DSO, before its Airbnb listing goes live. Use different photos and title.

**First booking: Eagle Wharf 13, 29 Dec-3 Jan (5 n, made 1 Dec 22:15Z, lead 28) — channel Airbnb** (Smoobu `channel` Airbnb; PriceLabs `booking_channel` airbnb).

| Element | £ |
|---|---|
| Base Price (room) | **£884.16** (£176.83/n) |
| Cleaning | £150.00 |
| Additional Guest Fee | £150.00 |
| Total | £1,184.16 |
| Commission (15.5% of total) | £183.54 |
| Host payout | £1,000.62 |

- **Paid per £100 Smoobu:**
  - Against the PriceLabs values that were live just before the booking (`booked_price` 262/256/258/262/255 = **£1,293**), the guest paid **£68.38 room** and the host nets **£57.78 room** after commission.
  - Against today's Smoobu (£1,355), the guest paid £65.25 room.
- £884.16 is **exactly 0.72 x £1,228.00** (0.9 hidden x 0.8 new-listing promotion). £1,228 is the base-280 price level: £1,293 x 280/295 = £1,227.
  - Reyhan raised the base 280 -> 295 at 21:27:39Z and the push was at 21:28Z, 47 minutes before the booking.
  - So the Airbnb calendar most likely still held the base-280 prices when the guest booked, consistent with the lag seen on the cards today. Estimate, NOT VERIFIED.
- **a-airbnb-rules: +£98.24 (estimate)** for the hidden 0.9 on this stay (£982.40 without it, £884.16 with it). The 20% promotion (£245.60) is visible and separate.
- **NYE versus the N1 market (estimate):**
  - £176.83/n against a market median of £211.60/n for 29 Dec-2 Jan, a 75th percentile of £275.80 and a booked median of £182.40.
  - Left on the table: **≈£174 vs median**, **≈£409 vs the PriceLabs price at booking** (room only; the £150 extra-guest fee is on top).

### 3. t-p04-doublebook, day 33: 1455 still sells the 7 booked December nights, and January

| Stay (2 adults searched) | Smoobu 3562176 | 1455 card (incl. cleaning) | Synced 1657 | Source (`ch02/air/`) |
|---|---|---|---|---|
| 6-9 Dec | open £451 | bookable £589.47 | £343.48 room (0.9 + LM 15%) | p04_0609dec 07:30:19Z |
| **10-13 Dec** | **booked (1657)** | **bookable £600.94** | not offered | p04_1013dec 07:29:54Z |
| **11-14 Dec** | **11-12 booked** | **bookable £596.35** | not offered | p04_1114dec 07:30:00Z |
| 13-16 Dec | open £468 | bookable £574.17 | £357.25 | p04_1316dec 07:30:25Z |
| **16-19 Dec** | **booked** | **bookable £594.06** | not offered | p04_1619dec 07:30:07Z |
| **17-20 Dec** | **booked** | **bookable £607.83** | not offered | p04_1720dec 07:30:13Z |
| 20-23 Dec | open £584 | **not offered** | £449.04 (0.765) | p04_2023dec 07:30:31Z |
| 24-27 Dec | booked | not offered | not offered | p04_2427dec 07:30:37Z |
| **4-7 Jan** | open £393 | **bookable £639.20** | £356.40 (0.9) | p04_0407jan 07:30:43Z |
| **14-17 Jan** | open £402 | **bookable £617.60** | £367.20 (0.9) | p04_1417jan 07:30:51Z |

- **Yes, 1455 still sells 10-13 / 11-14 / 16-19 / 17-20 Dec**, all booked on 1657, at the same card prices as every day since 22 Nov. 1455 is **still closed from 20 Dec**.
- **January: yes, 1455 sells January nights that 1657 also sells** (4-7 Jan, 14-17 Jan). A guest can book the same January nights twice.
- These searches were 4-5 pages (46-90 cards), under the cap, so the results are reliable.
- Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 and 16-19 Dec now; then block all or unlist and map to 3562176. The same host account now also holds the Eagle Wharf listing.

### 4. P05 / P11 / P04 / P13 (Smoobu differs from PriceLabs): the Airbnb cards show the **PriceLabs price**, not Smoobu

On every open card of the listings without an overnight push, the card is exactly **0.9000 (or 0.7650) x PriceLabs `price`** (= `pricelabs_price` in `prices.csv`). Against Smoobu `/api/rates` the ratio is off by up to 4.6 points.

| Card | Smoobu | PriceLabs | Card room | Fits |
|---|---|---|---|---|
| P13 3064856 17-20 Dec | £708 (17 Dec **203**) | £744 (17 Dec **239**) | £569.15 | **0.7650 x PriceLabs** (0.8039 x Smoobu) |
| P13 3090701 13-16 Dec | £567 | £551 | £421.51 | **0.7650 x PriceLabs** (0.7434 x Smoobu) |
| P13 3064856 13-16 Dec | £580 | £579 | £521.10 | 0.9000 x PriceLabs, then LM -£78.18 |
| P04 6-9 Dec | £451 | £449 | £404.10 | 0.9000 x PriceLabs, then LM -£60.62 |
| P04 4-7 Jan / 14-17 Jan | £393 / £402 | £396 / £408 | £356.40 / £367.20 | 0.9000 x PriceLabs |
| P04 20-23 Dec | £584 | £587 | £449.04 | 0.7650 x PriceLabs |
| P05 7-9 Dec | £748 | £755 | £577.57 | 0.7650 x PriceLabs |
| P05 5-10 Jan | £1,773 | £1,790 | £1,611.00 | 0.9000 x PriceLabs, then Long stay -£161.10 |
| Scott Ellis 10-13 Dec | £1,102 | £1,063 | £956.70 | 0.9000 x PriceLabs |
| Scott Ellis 7-10 Jan | £912 | £939 | £845.10 | 0.9000 x PriceLabs |

- So the values Smoobu's API returns for these listings (e.g. P13 17 Dec £203, P11 3 Dec £187) are **not what Airbnb is selling**.
- Airbnb holds the PriceLabs `price`, which is also what Smoobu held at the 1 Dec 07:18Z read (e.g. 3064856 17 Dec £239).
- Why Smoobu's API now returns other values with no push: NOT CHECKED (for the PriceLabs agent).
- **P11 is Booking.com-only, so which price guests see on 3 Dec (£187 vs £239) is NOT CHECKED (WAF).**

### 5. Booking.com: totals unchanged; t-bcom-markup-2511 still 0 of 5

| Since 24 Oct (P04 20-23 Nov triplicate counted once; room VAT incl.) | Bookings | Room £ |
|---|---|---|
| Gross | **30** (unchanged) | £21,277.81 |
| Still confirmed | **15** (unchanged) | £10,135.82 |
| Cancelled | **15** (unchanged) | £11,141.99 (52.4%) |

- No Booking.com booking or cancellation since 1 Dec. `reservations.csv` 2 Dec differs from 1 Dec only in the P13 Airbnb alteration row. The last new Booking.com booking is still P11 4-8 Dec (28 Nov 22:28Z), now 3.4 days ago.
- The only Booking.com record touched is P04 25 Nov-2 Dec, at the same minute as a new P04 block on 2-3 Dec (amount unchanged). What changed: NOT CHECKED.
- **t-bcom-markup-2511: 0 of 5** (display NOT CHECKED, WAF 07:27:53Z).
  - Screenshot target for Corentin: **P11 8 Dec** (still a 1-night gap, min 1). Smoobu now shows **£260** (PriceLabs £270).
  - So Standard should read **£299** at x1.15 if Booking.com holds the Smoobu value, or **£311** if it holds the PriceLabs value, as Airbnb does (§4). At x1.10: £286 / £297.

### 6. Scott Ellis, P20, P04 discounts, t-airbnb-notoffered-2911, twins

**Scott Ellis 20% Special offer: still on (day 11).** Every card is 0.9 x PriceLabs x 0.8:

| Stay | Smoobu / PriceLabs | Card room | Special offer |
|---|---|---|---|
| 10-13 Dec | £1,102 / £1,063 | £765.36 | -£191.34 |
| 13-15 Dec (6 searched) | £641 / £633 | £455.76 | -£113.94 |
| **29-30 Dec (1-n orphan, min 1)** | £1,409 / £1,379 | **£992.88** | **-£248.22** |
| 5-10 Jan (4 or 6 searched, same price) | £1,497 / £1,534 | £1,104.48 | -£276.12 |
| 7-10 Jan | £912 / £939 | £676.08 | -£169.02 |

- Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion (Corentin to keep or end).
- Reyhan added four -2% DSOs on Scott Ellis at 1 Dec 21:34Z (11-12, 13-15, 16-18 Dec; 4 Jan-28 Feb). These conflict with Corentin's "cut PriceLabs discounts": **confirm or revert**.

**P20 capacity: day 14, not changed.** 26-27 Dec with **6 guests searched**: room £579.10 vs £539.10 with 2 (**+£40**). Setting: Airbnb listing 1791529331262420081 > Listing details > Guests: 4 (Corentin to confirm or revert).
- P20 min stay matches Smoobu (26 Dec min 1 offered).
- P20 min price 180 (Reyhan, 30 Nov): no P20 card today is at the floor.

**P04 (1657) discounts:** Last-minute 15% is still on: 6-9 Dec -£60.62, 13-16 Dec -£63.05; 20-23 Dec folded in (0.765).
- Weekly 18% / Long stay 10%: not re-tested today (5/7-night P04 stays not searched; both were on at 1 Dec).
- **Reyhan added P04 -5% on 6-26 Dec at 1 Dec 21:33:54Z** (a day after the -2% at 30 Nov 23:44Z). That is a PriceLabs discount against Corentin's direction: **confirm or revert**.
- Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts.

**t-airbnb-notoffered-2911: all cleared.**
- P20 14-18 Dec is **offered £841.48** (14-19 £1,112.29).
- P06 6-8 Dec **offered £409.27**.
- P13 3090701 3-8 Jan **offered £669.06** (3064856 £659.34).
- Scott Ellis 5-10 Jan **offered £1,104.48**.
- All checked in searches under the cap. As noted in Sources, the earlier "not offered" results may have been search truncation.

**P13 twins: not identical on any card today.**
- 13-16 Dec £442.92 vs £421.51 (5.1% apart).
- 17-20 Dec £569.15 vs £522.48 (8.9%).
- 3-8 Jan £659.34 vs £669.06 (1.5%).
- Smoobu/PriceLabs differ by 1-3% on 9 and 13-16 Dec.

**Long stay 10% on 5 nights, not in policy:**
- P05 5-10 Jan -£161.10;
- P13 3-8 Jan -£73.26 / -£74.34.
- Not offered on Eagle Wharf (5 n tested) or Scott Ellis.

### 7. Discount stacking seen

| Channel / flat | Active discounts seen | Effective vs PriceLabs price |
|---|---|---|
| Airbnb, synced flats, lead 4-27 days | hidden 0.9 + Last-minute 15% (visible line or folded in) | **0.765** |
| Airbnb, beyond 28 days | hidden 0.9 | 0.900 (P04 4-7 / 14-17 Jan) |
| Airbnb P05 / P13, 5 n | hidden 0.9 + Long stay 10% | 0.810 |
| Airbnb Scott Ellis | hidden 0.9 + Special offer 20% (LM does not stack) | **0.720** |
| **Airbnb Eagle Wharf 13** | hidden 0.9 + Special offer 20% (LM does not stack) + £15/guest above 2 | **0.720** (room) |
| Airbnb P20, 6 guests searched | 0.765 + £40 extra-guest charge | 0.832 on 26 Dec |
| Booking.com, all flats | Booster commission + guest-side promotions | NOT CHECKED today (WAF) |

### 8. Parity table

Expected = Smoobu x policy (Airbnb 0% markup; weekly 15% at 7+ nights; no 7-night stay tested today). Displayed = room after visible discounts, before taxes, cleaning excluded. "Search guests" is the search parameter. Every live Airbnb row's source is `ch02/air/<tag>.json` and the matching `channel_checks.csv` row (2 Dec).

| Ref | Channel | Stay (lead) | Search guests | Smoobu rate | Expected | Displayed room | Gap | Flag | Source |
|---|---|---|---|---|---|---|---|---|---|
| P04 1657 | Airbnb | 6-9 Dec (4) | 2 | £451 | £451.00 | £343.48 | -23.8% (-£107.52) | FLAG | p04_0609dec 07:30:19Z |
| P04 1657 | Airbnb | 13-16 Dec (11) | 2 | £468 | £468.00 | £357.25 | -23.7% (-£110.75) | FLAG | p04_1316dec 07:30:25Z |
| P04 1657 | Airbnb | 20-23 Dec (18) | 2 | £584 | £584.00 | £449.04 | -23.1% (-£134.96) | FLAG | p04_2023dec 07:30:31Z |
| P04 1657 | Airbnb | 4-7 Jan (33) | 2 | £393 | £393.00 | £356.40 | -9.3% (-£36.60) | FLAG | p04_0407jan 07:30:43Z |
| P04 1657 | Airbnb | 14-17 Jan (43) | 2 | £402 | £402.00 | £367.20 | -8.7% (-£34.80) | FLAG | p04_1417jan 07:30:51Z |
| **P04 unsynced 1455** | Airbnb | **10-13 / 11-14 / 16-19 / 17-20 Dec** | 2 | **booked** | not for sale | **£600.94 / £596.35 / £594.06 / £607.83 card incl. cleaning** | n/a | **FLAG (double-booking)** | p04_1013dec ... p04_1720dec |
| P04 unsynced 1455 | Airbnb | 6-9 / 13-16 Dec; **4-7 / 14-17 Jan** | 2 | open | n/a (unsynced copy) | £589.47 / £574.17 / £639.20 / £617.60 card incl. cleaning | n/a | FLAG (double-sell) | as above |
| P05 | Airbnb | 7-9 Dec (5) | 6 | £748 | £748.00 | £577.57 | -22.8% (-£170.43) | FLAG | p05_0709dec 07:31:00Z |
| P05 | Airbnb | 13-15 Dec (11) | 6 | £797 | £797.00 | £609.70 | -23.5% (-£187.30) | FLAG | p05_1315dec 07:31:07Z |
| P05 | Airbnb | 5-10 Jan, 5 n (34) | 6 | £1,773 | £1,773.00 | £1,449.90 | -18.2% (-£323.10) | FLAG | p05_0510jan 07:31:17Z |
| P06 | Airbnb | 6-8 Dec (4) | 2 | £535 | £535.00 | £409.27 | -23.5% (-£125.73) | FLAG | p06t_0608dec 07:36:58Z |
| P06 | Airbnb | 12-13 Dec (10) | 2 | £500 (min 1) | £500.00 | £382.50 | -23.5% (-£117.50) | FLAG | p06t_1213dec 07:37:02Z |
| P12 | Airbnb | 7-10 Dec (5) | 2 | £675 | £675.00 | £516.36 | -23.5% (-£158.64) | FLAG | p12t_0710dec 07:37:05Z |
| P12 | Airbnb | 12-14 Dec (10) | 2 | £545 | £545.00 | £416.92 (cleaning £125) | -23.5% (-£128.08) | FLAG | p12_1214dec 07:34:54Z |
| P13 3064856 / 3090701 | Airbnb | 13-16 Dec (11) | 4 | £580 / £567 | same | £442.92 / £421.51 | -23.6% / -25.7% | FLAG | p13_1316dec 07:31:36Z |
| P13 3064856 / 3090701 | Airbnb | 17-20 Dec (15) | 4 | £708 / £688 | same | £569.15 / £522.48 | -19.6% / -24.1% | FLAG | p13_1720dec 07:31:50Z |
| P13 3064856 / 3090701 | Airbnb | 3-8 Jan, 5 n (32) | 4 | £815 / £825 | same | £659.34 / £669.06 | -19.1% / -18.9% | FLAG | p13t_0308jan 07:37:05Z |
| P20 | Airbnb | 14-18 Dec (12) | 2 | £1,100 | £1,100.00 | £841.48 | -23.5% (-£258.52) | FLAG | p20_1418dec 07:32:22Z |
| P20 | Airbnb | 14-19 Dec, 5 n (12) | 2 | £1,454 | £1,454.00 | £1,112.29 | -23.5% (-£341.71) | FLAG | p20_1419dec 07:32:48Z |
| P20 | Airbnb | 26-27 Dec (24) | 2 | £599 (min 1) | £599.00 | £458.23 | -23.5% (-£140.77) | FLAG | p20_2627dec 07:33:12Z |
| P20 | Airbnb | 26-27 Dec (24) | **6** | £599 | not for sale (max 4) | £498.23 (+£40) | - | FLAG (guests) | p20_2627dec6 07:33:24Z |
| Scott Ellis 3588993 | Airbnb | 10-13 Dec (8) | 4 | £1,102 | £1,102.00 | £765.36 | -30.5% (-£336.64) | FLAG | se_1013dec 07:33:28Z |
| Scott Ellis 3588993 | Airbnb | 13-15 Dec (11) | 6 | £641 | £641.00 | £455.76 | -28.9% (-£185.24) | FLAG | p05_1315dec 07:31:07Z |
| Scott Ellis 3588993 | Airbnb | 29-30 Dec (27) | 4 | £1,409 (min 1) | £1,409.00 | £992.88 | -29.5% (-£416.12) | FLAG | se_2930dec 07:33:32Z |
| Scott Ellis 3588993 | Airbnb | 5-10 Jan, 5 n (34) | 6 | £1,497 | £1,497.00 | £1,104.48 | -26.2% (-£392.52) | FLAG | se_t0510jan 07:37:08Z |
| Scott Ellis 3588993 | Airbnb | 7-10 Jan (36) | 4 | £912 | £912.00 | £676.08 | -25.9% (-£235.92) | FLAG | se_0710jan 07:33:33Z |
| EW13 3593000 (not in id_map) | Airbnb | 9-12 Dec (7) | 2 | £647 | £647.00 | £447.84 | -30.8% (-£199.16) | FLAG | ew_0912dec 07:26:03Z |
| EW13 | Airbnb | 9-12 Dec (7) | 4 / 6 | £647 | £647.00 | £537.84 / £627.84 incl. +£90 / +£180 extra guests (room ex-extra £447.84) | -30.8% ex-extra | FLAG | ews_0912dec4 07:35:07Z, ew_0912dec6 07:27:42Z |
| EW13 | Airbnb | 14-17 Dec (12) | 2 | £524 | £524.00 | £376.56 | -28.1% (-£147.44) | FLAG | ew_1417dec 07:29:01Z |
| EW13 | Airbnb | 18-22 Dec (16) | 2 | £905 | £905.00 | £609.12 | -32.7% (-£295.88) | FLAG | ews_1822dec 07:35:08Z |
| EW13 | Airbnb | 12-15 Jan (41) | 2 | £539 | £539.00 | £389.52 | -27.7% (-£149.48) | FLAG | ews_1215jan 07:35:15Z |
| EW13 | Airbnb | 12-17 Jan, 5 n (41) | 2 | £923 | £923.00 | £668.16 | -27.6% (-£254.84) | FLAG | ews_1217jan 07:36:24Z |
| EW13 | Airbnb | 29 Dec-3 Jan / 28 Dec-3 Jan / 3-6 Dec | 2 | booked / blocked | - | not offered | - | consistent | ews_2903jan, ews_2803jan, ews_0306dec |
| EW19 3593001 | Airbnb | all of the above | 2/4/6 | open | - | **no listing found** | - | NOT CHECKED (not found) | 10 searches |
| EW13 / EW19 | Booking.com | - | - | - | - | NOT CHECKED: AWS WAF 07:27:53Z | - | - | ch02/bk/search.html |
| P11 (example) | Booking.com live | 8-9 Dec | 2 | £260 | £299 | NOT CHECKED: AWS WAF 07:27:53Z | - | - | ch02/bk/search.html |
| P11 / P12 | Vrbo | - | - | - | - | NOT CHECKED: egress proxy refuses vrbo.com | - | - | - |
| all | Agoda | - | - | - | - | NOT CHECKED: egress proxy refuses agoda.com | - | - | - |
| all | Direct | - | - | - | - | NOT CHECKED: no URL, no checks row | - | - | - |

The open-card gaps overlap, so do not sum them. The largest against Smoobu are:
- Scott Ellis 29-30 Dec £416.12, 5-10 Jan £392.52 and 10-13 Dec £336.64;
- P20 14-19 Dec £341.71;
- P05 5-10 Jan £323.10;
- EW13 18-22 Dec £295.88.

### 9. Net to owner per £100 Smoobu base (`channel_economics`, plus observed)

| Channel / basis | Guest pays (room) | Net |
|---|---|---|
| Booking.com model (+15%, in policy) | £115.00 | £97.75 |
| Airbnb model | £100.00 | £84.50 |
| Airbnb 0.900 | £90.00 | £76.05 |
| Airbnb 0.765 (default inside 28 days) | £76.50 | £64.64 |
| Airbnb 0.720 (Scott Ellis, Eagle Wharf 13) | £72.00 | £60.84 |
| **Airbnb Eagle Wharf 13 booking 29 Dec-3 Jan (vs PriceLabs at booking £1,293)** | **£68.38** | **£57.78** |
| Vrbo model (+8%, unconfirmed) | £108.00 | £99.36 |
| Direct model (-10%, unconfirmed) | £90.00 | £90.00 |

- The pack's `warnings` is empty and the model ordering holds (Booking.com nets £13.25 more than Airbnb on the model).
- Observed, Airbnb inside 28 days nets £64.64, and the new-listing flats net £57.78-£60.84, i.e. £24-£27 under the Airbnb model.
- Same-date ordering (direct < Airbnb / Booking / Vrbo): NOT CHECKED (WAF; Vrbo and Agoda refused by proxy; no direct URL).

**`rate_leak_next_30` (kpi_pack 2 Dec; per property, top-level null), VAT-corrected**
- PriceLabs booked ADR is ex-VAT for Booking.com, so Booking.com nights are multiplied by 1.2.
- The 15 blank-ref nights (Scott Ellis and Eagle Wharf 13; pack -31.7%) are dropped.
- The unadjusted run reproduces the pack exactly (`vat02b.py`).
- `booked_price` still drifts daily, so the gaps are measured against a moving reference.

| Flat | Pack gap | Corrected | Notes |
|---|---|---|---|
| P04 | -37.7% (13 n) | **-35.9%** | Airbnb -39.7% (11 n); Booking.com -7.4% (2 n) |
| P11 | -31.1% (15 n) | **-17.3%** | all Booking.com |
| P12 | -21.0% (2 n) | **-5.2%** | all Booking.com |
| P13 | -27.6% (8 n) | **-21.2%** | Booking.com -32.5% (4 n); Airbnb -6.4% (4 n) |

Airbnb-only flats need no correction: P05 -12.2% (18 n), P06 -30.1% (5 n), P20 -39.9% (19 n).

### 10. Fees and min stay

**Fees**
- Cards reconcile with cleaning P04 £142, P06 £129, P05 £195, P12 £150 (£125 at 2 nights), P13/P20/Scott Ellis/Eagle Wharf £150.
- Eagle Wharf: +£15 per search guest above 2 per night, consistent with Corentin's setup. Its first booking carries an Additional Guest Fee element of £150.00 and cleaning £150.
- P20: +£40 at 6 guests searched. Scott Ellis: no extra-guest charge (4 vs 6 searched, same price).
- 1455 cleaning and Booking.com fees: NOT CHECKED.

**Min stay (Airbnb vs Smoobu)**
- P20: 26 Dec min 1 offered; 14-18 Dec (4 n, min 3) offered.
- P06: 12 Dec min 1 offered; 6-8 Dec (min 2) offered.
- Scott Ellis: 29 Dec min 1 offered.
- Eagle Wharf 13: Smoobu/PriceLabs min 3 weekday / 4 weekend (6-7 on 27-28 Dec).
  - Every offered stay met it. 18-21 Dec (3 n with a Friday check-in, min 4) was not offered in a capped search; 18-22 Dec (4 n) was offered.
  - A Booking.com plan minimum is NOT CHECKED.

### Issues ordered by £ impact

1. **Critical: hidden Airbnb 0.9 layer (a-airbnb-rules), day 34: £4,563.89 confirmed / £5,278.56 incl. estimates** (+£98.24 estimate for Eagle Wharf 13, 29 Dec-3 Jan). The P13 28 Nov-1 Dec alteration does not change it (made 18 Oct, outside the post-21 Oct scope).
   - The layer is live on the new Eagle Wharf listing too, at every lead 7-41 days.
   - Setting: Smoobu > Channel Manager > Airbnb > each apartment (now including 3593000 and 3593001 when live) > Default pricing rules. Remove the lead-time rule behind the 0.9; keep the visible discounts.
2. **Critical: unsynced 1455 still sells the 7 nights booked on 1657 (10-12 and 16-19 Dec), day 33, and also sells January (4-7 Jan £639.20, 14-17 Jan £617.60) while 1657 sells the same nights.**
   - Setting: Airbnb host 551951609 > listing 1455876748739910219 > Calendar. Block 10-12 and 16-19 Dec now; then block all or unlist and map to 3562176.
3. **High: Eagle Wharf 13 sells at 0.72 of PriceLabs** (hidden 0.9 + 20% new-listing "Special offer"). Open cards are £147-£296 under Smoobu, and 9-11 Dec sits under the N1 25th percentile.
   - The first booking (NYE 29 Dec-3 Jan, Airbnb, made 1 Dec) paid £176.83/n: **£68.38 per £100 of the PriceLabs price at booking**. Estimates: ≈£409 below the PriceLabs price at booking, ≈£174 below the N1 median.
   - Settings:
     - Airbnb host 551951609 > listing 1830618525454456201 > Pricing > Discounts > New listing promotion (Corentin to keep or end; Airbnb normally ends it after 3 bookings);
     - remove the Smoobu Airbnb lead-time rule for 3593000 (item 1).
   - Eagle Wharf 19: no live Airbnb listing found. Set a 2-3% price gap and different photos before it goes live (duplicate risk; P13 policy logic).
4. **High: Scott Ellis Special offer 20% still on (day 11).** Open cards are £113.94-£276.12 under; the 29 Dec orphan sells at £992.88 room (-£248.22).
   - Setting: Airbnb > listing 1823298025501355473 > Pricing > Discounts > New listing promotion.
5. **High: Booking.com cancellations 50.0% (15 of 30), unchanged; t-bcom-markup-2511 0 of 5.** Corentin to screenshot P11 8 Dec Standard: expect £299 (Smoobu £260 x1.15) or £311 (PriceLabs £270 x1.15).
6. **High: P13 28 Nov-1 Dec Airbnb reduced after checkout: room -£307.83, host payout -£260.30.** The new "Total Paid Amount £522.12" equals the original payout, so Airbnb may claw back £260.30.
   - Check: Airbnb host > Earnings > Transaction history / Resolution Centre for this stay (P13, 28 Nov-1 Dec, Airbnb listing 1571600691689064213).
7. **High (Corentin, confirm or revert):** Reyhan's 1 Dec 21:32-21:35Z PriceLabs discounts. They go against "cut PriceLabs discounts":
   - P04 -5% 6-26 Dec;
   - P05 -8% 7-8 Dec / -5% 13-14 Dec;
   - P11 -7% 1-3 and 9-16 Dec, -3% 17-18 Dec, -2% 24-25 Dec (copied to Vrbo);
   - Scott Ellis -2% x4.

   Also Eagle Wharf base 280 -> 295 on both (Corentin was advised ~£280). P20 capacity 6 (+£40 at 6 guests), day 14.
8. **High: P04 Last-minute 15%** (-£60.62 / -£63.05 on open cards), not in policy for P04.
   - Setting: Airbnb host 660820693 > listing 1657859794156786222 > Pricing > Discounts > Last-minute 0%.
9. **Medium: Long stay 10% on 5 nights** (P05 -£161.10; P13 -£73.26 / -£74.34), not in policy.
10. **Info:**
    - Airbnb cards follow PriceLabs `price`, not Smoobu `/api/rates`, on the four listings with stale Smoobu values (§4).
    - t-airbnb-notoffered-2911 is cleared, and earlier "not offered" findings may have been search-cap truncation.
    - P13 twin cards are 1.5-8.9% apart (not identical).
    - P04 Booking.com 25 Nov-2 Dec was re-modified 1 Dec 11:37 alongside a new P04 2-3 Dec block, amount unchanged.

Data gaps:
1. Booking.com live prices: Standard vs Smoobu, derived-plan display, plan minimum stays, promotion layers and same-date ordering, including whether either Eagle Wharf flat is live there. All NOT CHECKED (AWS WAF 07:27:53Z, not circumvented).
2. Vrbo and Agoda: NOT CHECKED (egress proxy refuses vrbo.com / agoda.com; not routed around). Direct: no URL. Vrbo +8% and Direct -10% are unconfirmed defaults; Agoda has no config entry.
3. Eagle Wharf 19 (3593001) Airbnb listing: not found; whether it exists but is unlisted or not yet created: NOT CHECKED.
   - Eagle Wharf 13's identity rests on the 28/29 Dec-3 Jan unavailability (inferred, not shown on the page).
4. Eagle Wharf 13 booking: the Airbnb calendar price at booking (£1,228 inferred = 0.72 fit; £1,293 in PriceLabs) is an estimate. The N1 comparison uses a Studio/1/2 BR comp set that mostly sleeps fewer guests.
5. P13 28 Nov-1 Dec: the type of reduction (refund / alteration / resolution) and whether £260.30 will be clawed back: NOT VERIFIED (not exposed by the Smoobu API).
6. Why Smoobu `/api/rates` differs from what Airbnb shows on P04/P05/P13/Scott Ellis (and P11), and whether Booking.com holds the Smoobu or the PriceLabs value: NOT CHECKED.
7. 1455: whether it holds its own booking from 20 Dec, its cleaning fee and min stay: NOT CHECKED (map search only).
8. P04 Weekly 18% / Long stay 10%: not re-tested today.
