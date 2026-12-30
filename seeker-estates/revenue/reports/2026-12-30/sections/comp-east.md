# Competitor positioning: EAST batch (D = 2026-12-30, Wednesday)

Batch: P04 Barking (Smoobu/PriceLabs 3562176, plus the unsynced Airbnb copy 1455), P12 Mile End and P20 Waterford Court. P07, P09 and P15 get numbers only.
- **P01:** comp set retired (left management; last night 20 Dec). No search, no row.
- **P07** is blocked on purpose and **P09** is handed back (policy). **P15** is not in this account (t-unmapped). Nothing is proposed for these three.
- **P12:** `handbacks.P12` (last night 13 Dec) still stands, but Booking.com sold a 31-night stay into it on 29 Dec (a-p12-handback-0412, **day 27**). Shown both ways: handback-aware and continuing.
- Scott Ellis Gardens and Eagle Wharf 13/19 are priced by comp-central.

## Headline: P04 (answers to the coordinator)
**1. Is the synced Airbnb listing 1657859794156786222 back? No (day 3).**
- Room page **HTTP 410 at 06:57:59Z and 07:26:18Z**.
- Absent from all **25 targeted searches** (0.15 km box, 4 adults, 06:58:35-06:59:09Z) and from all **124 wide searches** of this batch (06:59Z-07:12Z), including the 27 wide P04 searches.
- Who removed it and why: still NOT CHECKED (t-p04-1657gone-2812).

**2. Is the unsynced copy 1455876748739910219 still on sale over booked nights? Yes, day 61, and now also over the NEW Booking.com stay 21-26 Jan (t-p04-doublebook).**
These are Airbnb cards (all-in, cleaning included), 4 adults, 0.15 km box, read today. Booked status is from Smoobu reservations.csv / PriceLabs prices.csv (30 Dec).

| Stay | 1455 card total | Strike | Checked (UTC) | Our status of those nights |
|---|---|---|---|---|
| 2-4 Jan (2 n) | **£452** | £511 | 06:58:35-06:58:36Z | 2-3 Jan booked (last nights of the in-house Airbnb stay 27 Dec-4 Jan) |
| 2-5 Jan (3 n) | **£600** | – | 06:58:36-06:58:38Z | 2-3 Jan booked, 4 Jan open |
| 3-5 Jan (2 n) | **£420** | – | 06:58:38-06:58:39Z | 3 Jan booked |
| 2-3, 3-4 Jan (1 n); 1-3 Jan; 31 Dec-2 Jan; 30-31 Dec | not returned | | 06:58:39-06:58:46Z | closed or minimum stay on 1455 (cause NOT CHECKED) |
| 15-18 Jan (3 n) | **£544** | – | 06:58:47-06:58:49Z | Airbnb stay 15-18 Jan booked |
| 15-17 / 16-18 Jan (2 n) | **£403 / £405** | – | 06:58:49-06:58:51Z | booked |
| 14-17 / 16-19 / 17-20 Jan (3 n) | **£543 / £544 / £540** | – / £619 / – | 06:58:51-06:58:55Z | 15-17 Jan booked |
| **21-26 Jan (5 n, the NEW Booking.com stay)** | **£829** | – | **06:58:55-06:58:57Z** | **Booking.com stay 21-26 Jan, booked 29 Dec (booking time NOT CHECKED), room £443.81** |
| 21-23 / 22-24 / 24-26 Jan (2 n) | **£405 / £408 / £399** | £455 / – / – | 06:58:57-06:59:02Z | inside the Booking.com stay |
| 23-26 Jan (3 n) | **£544** | – | 06:58:59-06:59:01Z | inside the Booking.com stay |
| 20-22 Jan (2 n); 19-22 Jan (3 n) | **£403; £544** | –; £619 | 06:59:02-06:59:05Z | 21 Jan booked |
| 25-28 Jan; 26-29 Jan (3 n) | **£543; £568** | –; £618 | 06:59:05-06:59:08Z | 25 Jan booked (25-28); 26-29 Jan open |
| 18-21 Jan (3 n) | £542 | £616 | 06:59:08-06:59:09Z | open (18-20 Jan) |
| 4-7 Jan (3 n) | £562 | £640 | 06:58:46-06:58:47Z | open |

- Totals on 2-5 Jan and 14-20 Jan are **identical to 29 Dec for a ninth day** (£452 / £600 / £420; £403-£544).
- **New since yesterday:** the Booking.com stay 21-26 Jan (5 n) was sold on 29 Dec while 1455 kept selling the same nights: today 1455 sells 21-26 Jan for £829 and every 2-3-night stay inside it. A sale through 1455 now **double-books three separate stays**: the guest in the flat (2-3 Jan, 3 days away), the Airbnb 15-18 Jan stay and the Booking.com 21-26 Jan stay. This matches the channel auditor's relay (21-26 Jan £828.90, 07:00-07:03Z); their checkout test was not run and neither was mine (NOT VERIFIED).
- 1455 room page: 4.69 from 26 reviews, sleeps 6, not Superhost (07:13:04Z). Unchanged.
- **Ask (critical, unchanged except the new dates): block 1455 today on 2-4 Jan, 14-20 Jan and 21-26 Jan**, then unlist or map it, and restore the synced listing.

**3. How P04 is priced today:**
- Ours = Smoobu/PriceLabs 3562176 (Smoobu stored rate = PriceLabs price on every open night today), compared all-in as **room + £142 cleaning / nights at 1.00x Smoobu** (estimate). With 1657 gone this is a reference for the Booking.com sale, not a card a guest sees (Booking.com sells at the +15% markup less its promotions; the 21-26 Jan stay paid £443.81 room = 0.71x the 29 Dec Smoobu rates of £624, an estimate the channel auditor owns).
- The 1455 card is shown alongside. PriceLabs does not price it, so it says nothing about our levels.

## What changed since 29 Dec (reports/2026-12-29/sections/comp-east.md)
- **Bookings (Smoobu, booked 29 Dec, nothing cancelled):** P04 Booking.com 21-26 Jan (5 n, room £443.81, commission £85.92); P12 Booking.com 20 Jan-20 Feb (31 n, room £3,051.13, commission £480.17). P20: none.
- **Reyhan's 29 Dec evening saves (get_user_logs; one IP address on one login, web) explain the 22:08-22:10Z push wave for P04 and P20. All are deeper cuts except P04 18-20 Jan and P20 20-21 Feb. Confirm or revert (Corentin):**

| Listing | Saved (UTC) | Dates | Before (29 Dec read) | After | Room effect on open nights (prices.csv 29 vs 30 Dec) |
|---|---|---|---|---|---|
| P04 | 22:09:17Z | 4-31 Jan | -10% | **-15%, min 3** | 4-13 Jan £1,155 -> £1,087 (-£68, 10 n) |
| P04 | 22:09:29Z | 18-20 Jan | -10% | **-5%, min 2** (3-night gap between the 15-18 and 21-26 stays) | rose £121-125 -> £160-164 (OBA went 0%, see below) |
| P04 | 22:09:35Z | 1-28 Feb | -5% | **-10%, min 4** | 1-27 Feb £3,944 -> £3,697 (-£247, 27 n) |
| P04 | 22:09:52Z | 1-31 Mar | none | **-2%, min 4** (new) | outside the 60-day window (NOT CHECKED) |
| P20 | 22:08:27Z | 3-5 Jan | -10%, min 2 | **-15%, min 3** | £633 -> £594 (-£39) |
| P20 | 22:08:38Z | 17-27 Jan | -8% | **-10%, min 3** | 22-27 Jan £1,367 -> £1,336 (-£31); 17-21 Jan booked |
| P20 | 22:08:45Z | 1-17 Feb | -2% | **-8%, min 4** | 7-17 Feb £2,599 -> £2,563 (-£36; engine moves net part of it) |
| P20 | 22:08:55Z | 20-21 Feb | min 3 | **min 2** (no price) | 20-21 Feb £252/241 -> £268/254 (engine) |

- P20 16 Jan +50% min 1 (27 Dec 20:01:14Z) is **unchanged**. No P12 save since 25 Dec 12:25:38Z (DSOs read today).
- **P04 engine:** the 13-14 Jan price breakdown (`get_listing_prices` reason, refreshed 29 Dec 22:10:08Z) shows **OBA -20% on 13 Jan but 0% on 14 Jan** (13 Jan: seasonality -16%, demand -1%, OBA -20%, DSO -15% = £114 vs uncustomised £174; 14 Jan: OBA 0%, DSO -15% = £145). So from 14 Jan the new bookings lifted occupancy and OBA stopped cutting: 14 Jan £123 -> £145, 18-20 Jan £121-125 -> £160-164, 26-28 Jan £123-124 -> £145-146, while 4-13 Jan fell £6-7 and February £8-11 on the deeper DSOs.
- **P12 engine:** after the 31-night stay PriceLabs raised 13 Jan-28 Feb by 10-16% (15 Jan £201 -> £223; 26 Feb £235 -> £270) and cut 6-12 Jan by about 5% (6 Jan £203 -> £194). **Smoobu has not received the rises**: on 14 of the 23 open nights (14-19 Jan, 20-27 Feb) Smoobu still holds yesterday's rates (14 Jan £179 vs PriceLabs £199; 26 Feb £233 vs £270). PriceLabs then pushed P12 at **30 Dec 07:26:55Z** (`get_listing_data`, read 07:49Z), after my P12 card reads (07:05:13-07:20:04Z), so the P12 cards below show the old Smoobu rates on those nights; tomorrow's cards should be higher (Smoobu after the push NOT CHECKED).
- **P20 engine:** 6-7 Jan +£4-10, 28-30 Jan +£6-9, 18-21 Feb +£13-16 (gap-fill after the min 2 save), others -£1-9.
- **Comps:** P04 70 of 83 cells within £1 (10 down, 3 up: 1733027244747346716 cut £2-4); P12 79 of 81 within £1; P20 165 of 177 (8 down, 4 up). Medians moved little: P20 3-6 Jan £262.33 -> £260, 19-22 Feb £286 -> £281; P04 4-7 Jan £187.17 -> £186.50, 12-15 Jan £196.67 -> £194.50; P12 none.
- **Comp set:** no comp replaced. All 43 stored comp / own pages returned HTTP 200 with data (07:12:42-07:13:41Z); only our 1657 is 410. One review count moved: P15 1371771992549776701 4.93 (14) -> 4.93 (15).

## Method
- **Comp ids:** stored set unchanged (P04 7, P12 7, P20 12, P09 6, P15 7).
- **Stays** (same for comps and ours; `date` in comps.csv = check-in):
  - Core: tonight 30-31 Dec; NYE 31 Dec-2 Jan; next Fri-Sun 1-3 Jan; midweek Tue-Thu 5-7 Jan; 19-21, 21-24, 22-25, 23-25, 24-26, 25-27, 26-28, 27-29, 28-30 Jan (day-over-day); **30 days out 29-31 Jan (new)**.
  - January weekends 8-11, 15-18, 29 Jan-1 Feb; half term (15-19 Feb): 12-15, 15-18 and **15-19 Feb (new)**.
  - P04 extras: 4-7, 12-15, 18-21, 25-28, 26-29 Jan; 5-9, 16-20 Feb. P12 extras: 6-9, 10-13, 13-16, 18-20 Jan; 20-23, 22-25, 25-28 Feb (the nights still open). P20 extras: 3-6, 3-7, 16-17, 25-28, 28-31 Jan; 7-10, 10-12, 19-22 Feb.
- **Access** (public Airbnb pages only, 0 failures, no bot-check bypass): 25 targeted P04 searches (06:58:35-06:59:09Z); 124 wide map searches (06:59Z-07:12Z), paginated; 488 rechecks in a 0.3 km box (0.15 km for ours), 07:13:59-07:26Z, 56 hits; 43 stored/own room pages and 13 new band pages. The other 358 band listings carry rating and review count from earlier reads (labelled).
- **Booking.com and Vrbo: NOT CHECKED** (Vrbo is not reachable from this session).
- **Prices:** Airbnb card = displayed stay total / nights, with cleaning and Airbnb service fee, taxes not shown separately. Ours = PriceLabs `data/snapshots/2026-12-30/prices.csv` (31 Dec-28 Feb). Market = `get_listing_neighborhood_market`, 2-bedroom category, Nearby Listings: P04 86 listings, P12 124, P20 154.
- **Positioning:** `quality_premium`: P12 4.27 vs 4.80 = -0.15; P04 1455 4.69 vs 4.83 = -0.056; P20 5.0 vs 4.705 = +0.118 from the tool, but with 6 reviews I keep the x0.85 line as on previous days. `recommend` uses listing_data occupancy: P04 47% / 23% vs market 17% / 12%; P12 53% / 65% vs 31% / 22%; P20 60% / 50% vs 25% / 17%.

## Summary per property
| Ref | Ours (avg £/n) | Comp median range (n) | Our pctl vs comps | Rating ours vs comp median | Reviews (gap) | `quality_premium` | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|
| P04 (3562176 all-in est., 1.00x Smoobu) | open stays £155-208.66; 1455 card £180.33-230.50 | £161.67-206.25 (2-7) | all-in P25-P80; 4-15 Jan P25-P29 at -12% to -17%; market at or below P25 on 4-13 Jan and 29 Jan-1 Feb, P26-P29 in February | 1455 4.69 vs 4.83 | 26 vs 30 (-4) | -0.056 | raise +5% / raise +5% (1455 card P75) | **-5.6% to 0% vs median.** 4-14 Jan -12% to -17% (under the line); 18-21 Jan +29% (comp n 5) / +11% (band n 16); 26-31 Jan 0% to +9%; February -9% to -13% |
| P20 | card 3-6 Jan £201.67; 3-7 Jan £190.50; 22-25 Jan £225; 25-28 Jan £216; 28-31 Jan £271.67; 15-19 Feb £253; 19-22 Feb £288.67; 16-17 Jan £380 (1 n) | £243.50-281 (6-11) | cards P9-P83 (median P45); market P43-P46 on 3-7 Jan, P80 on 16 Jan, P54-P68 later | 5.0 vs 4.705 | 6 vs 20 (-14) | tool +0.118; x0.85 line used | raise +21.8% / raise +21.8% | **x0.85 line to the median** (-15% to 0%) |
| P12 | card 6-9 Jan £198; 10-13 Jan £193; 15-18 Jan £201; 18-20 Jan £204.50; 20-23 Feb £239; 22-25 Feb £232.67; 25-28 Feb £252.67 | £217.50-282 (3-6) | cards P0-P50 (median P25); market P57-P81 (room is PriceLabs, ahead of Smoobu on 14 nights) | 4.27 vs 4.80 | 15 vs 25 (-10) | -0.15 | raise +10% / raise +10% | **Handback-aware: nothing.** Continuing: -15% to 0% vs median |
| P07 | blocked on purpose | band £146.50-222 (1BR) | n/a | n/a | n/a | n/a | n/a | nothing (policy) |
| P09 | handed back | comp £172-200.50 (n 1-3); band £137-187 | n/a | 5.0 vs 4.545 | 5 vs 25.5 | +0.15 | n/a | nothing to sell |
| P15 | second account | comp £135-168 (n 1-6) | n/a | n/a vs 4.83 | n/a vs 15 | n/a | n/a | reference only |
| P01 | retired | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired |

## Calls refreshed today (proposals; nothing changed)
**P04 (a-p04-dec-0912, a-reyhan-1912, a-reyhan-2012; Reyhan's 29 Dec saves are confirm or revert)**
- **4-14 Jan: -15% -> 0%** (was "-10% -> 0%"). 11 open nights **£1,232 -> about £1,449 (+£217, estimate price / 0.85)**. All-in £155-171 = **-12% to -17% vs the comp median** (4-7 Jan £186.50 n 4; 8-11 Jan £186.33 n 7; 12-15 Jan £194.50 n 4) and at or below market P25; 0% lands about -6% (4-7 Jan £174.60), at the bottom of the supported line. The -15% save is not supported; reverting only to -10% is +£72. OBA -20% still applies to 4-13 Jan (t-pl-1819dec-0412).
- **18-20 Jan -5% min 2: hold the price, query the minimum.** The gap night price rose to £160-164 because OBA went 0%. 18-21 Jan all-in £208.66 is +29% vs the comp median (£161.67, n 5, pulled down by 1561622457725657732 at £110.67) and +11% vs the band (£187.67, n 16); market P51. No further cut is supported, and min 2 against the 3-night policy minimum is Corentin's call.
- **26-31 Jan -15%: supported, confirm.** 26-29 Jan all-in £193 = +8.8% vs £177.33 (n 6); 29-31 Jan £199 = +0.3% vs £198.50 (n 5). That is at or above the median, so 0% or -10% is not supported here (my 29 Dec "-5%" for 19-31 Jan is withdrawn for 26-31 Jan; 21-25 Jan is now booked).
- **1-17 Feb: -10% -> -2%.** 17 nights £2,291 -> about £2,495 (+£204). All-in 5-9 Feb £172.50 = -8.5% vs £188.50; 12-15 Feb £186.66 = -9.2% vs £205.67; 15-18 Feb £180.66 = -11.9% vs £205.17. -2% lands about -2% to -6%, inside the line. (-5% = +£127.)
- **18-20 Feb: -10% -> +5%.** 3 nights £463 -> about £540 (+£77). 16-20 Feb all-in £179.50 = -13% vs the comp median (£206.25, n 2, thin) and -17.6% vs the band (£217.75, n 14).
- **21-28 Feb: -10% -> -5%** (+£61, 8 n). No stay priced inside it beyond 16-20 Feb; sized on the February pattern above (estimate).
- **March -2% min 4: NOT CHECKED** (outside the price window).
- **Order:** these move the Booking.com price only while 1657 is gone. Block 1455 first (t-p04-doublebook, t-p04-1657gone-2812).

**P12 (a-p12-handback-0412, day 27; a-p12-hold)**
- **What the 31-night stay does:**
  - Handback-aware view: the policy says P12 was handed back after 13 Dec and its nights are not inventory. In fact Booking.com has now sold **31 of the 60 nights** (20 Jan-20 Feb) and the 28 Dec-6 Jan stay is still confirmed, so the flat is in our books until 20 Feb. Handing back now would mean cancelling or honouring a £3,051.13 room stay. That is Corentin's decision; I propose no price for P12 under this view.
  - Continuing view: open nights fall from 53 (£10,828) to **23 nights, £4,999 at PriceLabs / £4,601 at Smoobu** (6-19 Jan 14 n; 20-28 Feb 9 n). next_30 53% / next_60 65% vs market 31% / 22% (`recommend` raise +10%).
- **If P12 continues:**
  - **6-9 Jan -10% -> 0%:** 4 nights £770 -> about £856 (+£86). Card £198 = P0 vs median £253.50 (n 4); line £215.50-253.50.
  - **10-14 Jan -10% -> -5%:** 5 nights £948 -> about £1,001 (+£53). Card £193 = P33 vs £217.50 (n 6); line £185-217.50.
  - **15-19 Jan: hold -5%.** Cards £195.33-204.50 = P20-P25 vs £223.75-225 (line £190-225). PriceLabs already raised these nights £19-23; once the push lands the cards should sit near the median.
  - **20-28 Feb: hold -5%.** Cards £232.67-252.67 vs medians £253.50-282 (n 3-4), but Smoobu is about 15% under PriceLabs here; after the push the 25-28 Feb card would be over the median (estimate), so no cut and no raise.
  - The push landed at 30 Dec 07:26:55Z; re-read the cards tomorrow before any further P12 call.

**P20 (a-p20-dec-0212, a-reyhan-2812, a-reyhan-2011; Reyhan's 29 Dec saves are confirm or revert)**
- **3-5 Jan: -15% min 3 -> 0%** (yesterday "-10% -> 0%"). 3 nights £594 -> about £699 (+£105). Card 3-6 Jan £201.67 = **P9** vs median £260 (n 11), line £221-260; 3-7 Jan £190.50 = P9 vs £250. The save moved us further below the line. The min 2 -> 3 change makes 5-7 Jan unpurchasable (card not returned).
- **6-7 Jan: -10% -> -5%** (+£23). Unchanged call.
- **16 Jan +50% min 1 -> 0%, keep min 1** (-£100 list, about £200). Room £300 = market P80; card £380 for 1 night vs band £243 (n 2). Unchanged call; it is the orphan night between two booked stays.
- **22-23 Jan: -10% -> -8%** (+£11). 22-25 Jan card £225 = P20 vs £245.34 (n 10); line £208.50-245.34.
- **24-27 Jan: -10% -> -4%** (+£57; -8% = +£19). 25-28 Jan card £216 = P10 vs £245.34, down £16 on the save.
- **28-31 Jan (no DSO): hold.** 3-night card £271.67 = P56 vs £265.33.
- **7-17 Feb: -8% -> 0%** (+£223; -2% = +£167). 15-19 Feb card £253 = P45 vs £279 (n 11). 7-10, 12-15 and 15-18 Feb are **not purchasable on Airbnb at min 4** (cards not returned) while the comps sell them (medians £271.34-276.33); the minimum-stay rule is t-p20-minstay-2711.
- **18-21 Feb:** 19-22 Feb card £288.67 = P55 vs £281 (n 11), up £14 on the engine. Hold. Reyhan's 20-21 Feb min 2 matches the t-gapfill-2012 gap fill: recognise it.
- `recommend` says raise +21.8% (booked +35% / +33% vs market at P45). The x0.85 line caps the supported move at the comp median per stay, so the per-date calls above are the supported size.

## Comp tables
Airbnb all-in £/night including cleaning, checked 2026-12-30 06:59Z-07:26Z. "(x)" = the same comp and stay on 29 Dec where it differs by more than £1; `*` = found by the 0.3 km recheck (0.15 km for ours); "–" = not returned (booked, unavailable or minimum stay). Differentiators are carried from the listing-page reads of 25 Oct-29 Dec; rating and reviews were re-read today.

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 3 Jan-6 Jan | 3 Jan-7 Jan | 5 Jan-7 Jan | 16 Jan-17 Jan | 22 Jan-25 Jan | 25 Jan-28 Jan | 27 Jan-29 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 7 Feb-10 Feb | 12 Feb-15 Feb | 15 Feb-18 Feb | 15 Feb-19 Feb | 19 Feb-22 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Superhost/Guest fav | 281* | 279 | – | – | 281 | 281 | – | 281 | – | 281 | 281 | 281 | 279 | 281* (286) |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.34 | 4 | 4.88 (24) | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec (held); Guest fav | 227.67 | 219.75 | 243.5 | – | 227.67 | 227.67 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 227.67 | 219.75 | 227.67 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking; - | 288.33 | 283.25 | 298 (271.5) | – | 261.67 | 261.67 | 271.5* | 265.33 | 277.5 | – | – | 349.67 | 344.5 | 349.67 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | Lift; 2 bath; - | 260 (262.33) | 250 | – | – | – | – | – | – | – | 299 | 305.67 (307.33) | 290.67 (293.67) | 283.25 | 303 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath; - | 424 | 421.5 | – | – | 382.67 | 382.67* | – | 382.67 | – | 382.67 | 382.67 | 382.67 | 380.25 | 382.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.55 | 4 | 4.41 (17) | Paid parking; - | – | – | 267.5 (247) | – | 227 | 227* | 247 | 227 | 247 | 261.67 | 276.33 | 261.67 | 251.5 | 276.33 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony; - | 368.67 | 365.25 | – | – | 333.33 | 333.33 | – | 333.33 | – | 333.33 | 333.33 | 333.33 | 329.75 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | Lift/paid parking/balcony; - | 219.33 | 217.25 | – | – | – | – | – | – | – | 212.67 | 226.67 (220) | 201.67 (200.33) | 204 | 219 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | Lift/Thames view; Superhost; free cancellation; Superhost | 174.67 | 168 | 188 | – | 176.33 | 174.67 | 188 | – | – | – | 185 | 175.67 | 171.5 | 187 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.27 | 5 | 4.58 (78) | Parking (title); kept since 23 Dec; - | 202.67 | 200.5 | 206.5 (211.5) | – | 210.33* | 222 | 226 | 241.67* | 255.5 | 218 | 237.33 | 218 | – | – |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Superhost/Guest fav | 298.33* | 286.25 | 310 | – | 315 | 290* | 310* | 306.67 | 335 | 298.33 | 315 | 290 | 280 | 315 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.58 | 4 | 4.33 (21) | Lift/balcony/paid parking; - | 229 (238) | 225.25 | 231.5 (240.5) | – | 229 | 229 | 231.5 | 229 | 231.5 | 229 | 229 | 229 | 225.25* | 229 |
| **Ours 1791529331262420081** card | | | | | 201.67 | 190.5 | – | 380 | 225 | 216 | – | 271.67 | 301.5 | – | – | – | 253 | 288.67 |
| Room (PriceLabs), avg/n | | | | | 198 | 200 | 199 | 300 | 228.67 | 216.67 | 229 | 246 | 251.5 | 230.67 | 245 | 230 | 239.25 | 265 |
| PriceLabs market pctl (room) | | | | | P43 | P45 | P46 | P80 | P60 | P54 | P60 | P66 | P66 | P58 | P62 | P57 | P60 | P68 |
| **Comp median (n)** [29 Dec] | | | | | **260** (11) [262.33] | **250** (11) [–] | **243.5** (7) [243.5] | **–** (0) [–] | **245.34** (10) [245.34] | **245.34** (10) [245.34] | **243.5** (7) [243.5] | **265.33** (9) [265.33] | **251.25** (6) [251.25] | **271.34** (10) [–] | **276.33** (11) [276.33] | **271.34** (12) [271.34] | **279** (11) [–] | **281** (11) [286] |
| Band median (n) | | | | | 237 (27) | 228 (27) | 250 (23) | 243 (2) | 241.67 (25) | 239.33 (29) | 245.25 (16) | 261.67 (23) | 261.5 (15) | 261.67 (31) | 276 (31) | 280 (33) | 267 (30) | 285.67 (27) |

#### P04

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 4 Jan-7 Jan | 5 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 26 Jan-29 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 5 Feb-9 Feb | 12 Feb-15 Feb | 15 Feb-19 Feb | 16 Feb-20 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | 261 | 261 | 261 | 261* | 261 | – | 261 | 256.25 | 260 | 256.25 | 256.25 |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (14) | added 21 Dec (replaced 985683261536682900); differentiators NOT READ; - | 114.33 (112.33) | – | 114* (115.67) | 115.67 (114.33) | – | 110.67 | 111* | 130 | 118 | 112.75 | 123.33 | – | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (34) | Free parking; Superhost/Guest fav | – | – | 121.67 (124.67) | – | – | 144.33 (146) | 145.33 | – | 150.67 (152.67) | – | – | – | 156.25 (160.5) |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.74 (43) | Free parking; Superhost | 198.33 | 200 | 198.33 | 198.33 | – | – | – | 198.5 | 196.67 | 188.5 | 212.33 | – | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | 189.67 (191) | 189.5 | 186.33 | 190.67 (195) | 199 | 199 | 199 | 199 | 199 | 199 | 199 | – | – |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (32) | Parking (in name); - | – | 170.5 | 184 | – | – | 161.67 | 169.33 | 187 | 172.67 | 168.5 | – | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.9 (21) | Free street parking; Superhost/Guest fav | 183.33 | 200 | 190.67 | – | – | – | 185.33 | 214 | 193.33 | – | – | – | – |
| **Ours 1455876748739910219** card | | | | | 187.33 | 207 | 180.33 | 182 | 181.33 | 180.67* | 189.33 | 230.5 | 209* | 205.25 | 215.33 | 207 | 211 |
| Room (PriceLabs), avg/n | | | | | 107.67 | 107.5 | 107.67 | 123.67 | 147 | 161.33 | 145.67 | 128 | 126 | 137 | 139.33 | 138.25 | 144 |
| PriceLabs market pctl (room) | | | | | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P31 | P51 | P36 | at or below P25 | at or below P25 | P26 | P27 | P28 | P29 |
| Comp median (n) [29 Dec] | | | | | **186.5** (4) [187.17] | **194.75** (4) [–] | **186.33** (7) [186.33] | **194.5** (4) [196.67] | **230** (2) [230] | **161.67** (5) [161.67] | **177.33** (6) [–] | **198.5** (5) [–] | **193.33** (7) [193.33] | **188.5** (5) [188.5] | **205.67** (4) [205.67] | **256.25** (1) [–] | **206.25** (2) [208.38] |
| Band median (n) | | | | | 197.5 (14) | 176 (9) | 198.33 (13) | 204.67 (15) | 233.17 (12) | 187.67 (16) | 199 (15) | 176 (11) | 196.67 (16) | 190 (19) | 214.67 (13) | 210.5 (13) | 217.75 (14) |

#### P12

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 13 Jan-16 Jan | 15 Jan-18 Jan | 18 Jan-20 Jan | 20 Feb-23 Feb | 22 Feb-25 Feb | 25 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | 225 | 225 | 225 | 225 | 225 | 237.5 | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | 283.33 | 293.33 | 280 | 283.33 | 293.33 | – | 352.67 | 346.67* | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.87 (82) | none listed; Superhost | – | – | 144.33 | 154.33 | 162.33 (161) | – | – | 151.33 | 171 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.8 (25) | none listed; Superhost | 210 | 210 | 210 | 210 | 210 | 210 | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1049 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - | 282* | 282 | 282 | 282 | 282 | 282 | 282 | 282* | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | – | 185.67 | – | – | 195.5 | – | – | – |
| **Ours 1414703602412646285** card | | | | | 198* | 196.67 | 193 | 195.33* | 201 | 204.5* | 239 | 232.67 | 252.67 |
| Room (PriceLabs), avg/n | | | | | 193.33 | 191.67 | 186.67 | 203.67 | 219 | 206 | 243 | 234.67 | 260.67 |
| PriceLabs market pctl (room) | | | | | P58 | P58 | P57 | P64 | P71 | P68 | P78 | P76 | P81 |
| **Comp median (n)** [29 Dec] | | | | | **253.5** (4) [253.5] | **253.5** (4) [253.5] | **217.5** (6) [217.5] | **225** (5) [–] | **225** (5) [225] | **223.75** (4) [–] | **282** (3) [–] | **253.5** (4) [–] | **253.5** (4) [–] |
| Band median (n) | | | | | 211.67 (17) | 211.67 (21) | 200.67 (26) | 207.33 (21) | 215.67 (23) | 208.25 (18) | 235 (22) | 211.5 (22) | 238 (22) |

#### P09

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 24 Jan-26 Jan | 27 Jan-29 Jan | 29 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | 131.67 | 131.67 | 143.5 | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | 200.5* | 196.67* | 196.67* | 200.5 | 200.5* | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.29 (24) | none listed; - | – | – | – | – | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | 244.67* (242.67) | 245.67* (242.67) | – | – | – |
| **Ours 1681417771483132994** card | | | | | – | – | – | – | – | – |
| Room (PriceLabs), avg/n | | | | | 145 | 146.67 | 139 | 125.5 | 140 | 145.5 |
| PriceLabs market pctl (room) | | | | | – | – | – | – | – | – |
| **Comp median (n)** [29 Dec] | | | | | **200.5** (1) [200.5] | **196.67** (3) [196.67] | **196.67** (3) [196.67] | **172** (2) [172] | **200.5** (1) [200.5] | **200.5** (1) [–] |
| Band median (n) | | | | | 169 (9) | 137.17 (12) | 146 (15) | 171.5 (13) | 187 (9) | 187 (13) |

#### P15

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 1 Jan-3 Jan | 5 Jan-7 Jan | 19 Jan-21 Jan | 22 Jan-25 Jan | 24 Jan-26 Jan | 27 Jan-29 Jan | 29 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - | – | 111 | 170.5 | 176.33 | 170.5 | 170.5 | 218 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (15) | none listed; Superhost/Guest fav | – | – | – | 183.67 (172.33) | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.83 (18) | Paid parking; Superhost | 160 | 135* | 135* | 151.67 | 135 | 135 | 160* |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | – | 167.5* | 167.5 | 159.67* | 167.5 | 167.5 | 167.5 |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (26) | Free parking; Guest fav | – | 145 | 181 | 181* | 181 | 181* | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | 122.5* | 122.5 | 116.67 | 124 | 122.5 | 125.5 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – | – | – |
| **Comp median (n)** [29 Dec] | | | | | **160** (1) [160] | **135** (5) [–] | **167.5** (5) [167.5] | **168** (6) [166] | **167.5** (5) [167.5] | **167.5** (5) [167.5] | **167.5** (5) [–] |
| Band median (n) | | | | | 160 (3) | 135.25 (8) | 130.5 (10) | 151.67 (7) | 133.5 (12) | 132 (11) | 162.5 (8) |

#### P07, P09, P15 (numbers only)
- **P07 Woolwich** (blocked on purpose; 1BR band only). Band medians: 30-31 Dec £200 (n 3); NYE £222 (1); 1-3 Jan £146.50 (5); 5-7 Jan £181 (3); 19-21 Jan £172 (5); 21-24 Jan £171 (7); 22-25 Jan £169 (7); 23-25 / 28-30 Jan £181.50 (5); 24-26 / 27-29 Jan £174.25 (6); 29-31 Jan £176.50 (5).
- **P09 Greenwich** (handed back): comp medians £200.50 (n 1) on most January stays; 21-24 / 22-25 Jan £196.67 (3); 24-26 Jan £172 (2). Ours 5.0 (5) vs comp median 4.545 (25.5); ours not returned (blocked).
- **P15 Devons Road** (second account): comp medians 1-3 Jan £160 (1); 5-7 Jan £135 (5); 19-21 and 24-31 Jan £167.50 (5); 22-25 Jan £168 (6). Comp median rating 4.83 (15).

## Plan items in this batch (status 30 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Day 61, not fixed, worse.** 1455 sells booked 2-3 Jan (£452 / £600 / £420, 06:58:35-06:58:39Z), booked 15-17 Jan (£403-£544, 06:58:47-06:58:55Z) and **the new Booking.com 21-26 Jan stay (£829 for 5 n, 06:58:55Z; £399-£544 inside it)**. Block 2-4, 14-20 and 21-26 Jan today. |
| **t-p04-1657gone-2812** | **Day 3, not fixed.** HTTP 410 at 06:57:59Z and 07:26:18Z; 0 of 25 targeted and 0 of 124 wide searches. |
| **a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012** | Reyhan saved deeper P04 cuts on 29 Dec 22:09:17-22:09:52Z (Jan -15%, Feb -10%, Mar -2%; 18-20 Jan -5% min 2): confirm or revert. Evidence: 4-14 Jan -> 0% (+£217); 26-31 Jan -15% supported; 1-17 Feb -> -2% (+£204); 18-20 Feb -> +5% (+£77); 21-28 Feb -> -5% (+£61). |
| **a-p20-dec-0212 / a-reyhan-2812 / a-reyhan-2011** | Reyhan saved deeper P20 cuts on 29 Dec 22:08:27-22:08:55Z: confirm or revert. Evidence: 3-5 Jan -> 0% (+£105); 6-7 Jan -> -5% (+£23); 16 Jan +50% -> 0% min 1 (unchanged); 22-23 Jan -> -8% (+£11); 24-27 Jan -> -4% (+£57); 7-17 Feb -> 0% (+£223); 20-21 Feb min 2 recognised. |
| **a-p12-handback-0412 / a-p12-hold** | Day 27. The 31-night Booking.com stay leaves 23 open nights (£4,999 PriceLabs / £4,601 Smoobu). Continuing: 6-9 Jan +£86, 10-14 Jan +£53, hold 15-19 Jan and 20-28 Feb; P12 PriceLabs rises not yet in Smoobu. |
| **t-pl-1819dec-0412** | P04 OBA: -20% on 13 Jan, 0% from 14 Jan (reason read). |
| **t-p20-minstay-2711** | 7-10, 12-15 and 15-18 Feb (3 n) not purchasable at min 4; 5-7 Jan now unpurchasable at min 3. |
| **t-comps** | No replacement: 43 of 43 stored pages live. Still unpriced on every stay: P09 49956451, 52679401, 1501211872839579235; P15 1528442618668335413. |

## Files
- Rows appended: `/home/user/seeker-social/seeker-estates/revenue/data/snapshots/2026-12-30/comps.csv`, 2,837 comp-east rows (896 comp, 1,690 band, 201 ours, 50 targeted 1455/1657 rows), appended under `flock .comps.csv.lock`. Each row has platform, URL, stay, adults, displayed total, whether cleaning is included, check time and search URL.
- Scratch: `/tmp/claude-0/s/091863761857/scratchpad/comp-east30/raw/` (`analysis.json`, `check1455.json`, `search_log.tsv`, `recheck.json`, `rooms_stored.json`, `tables.md`) and `.../comp-east30/dl/` (market extracts P04/P12/P20).

```json
{"findings":[
{"ref":"P04","severity":"critical","finding":"Unsynced Airbnb copy 1455876748739910219 still bookable over booked nights, day 61, and now also over the NEW Booking.com stay 21-26 Jan (booked 29 Dec): 21-26 Jan £829 (06:58:55Z), 21-23 £405, 22-24 £408, 23-26 £544, 24-26 £399. Also 2-4 Jan £452, 2-5 £600, 3-5 £420 (06:58:35-06:58:39Z; 2-3 Jan are the last nights of the in-house stay, 3 days away) and 15-18 Jan £544, 15-17 £403, 16-18 £405 (06:58:47-06:58:51Z). Block 1455 on 2-4, 14-20 and 21-26 Jan today.","source":"Airbnb public search, 0.15 km box, 4 adults, 30 Dec; reservations.csv 30 Dec"},
{"ref":"P04","severity":"critical","finding":"Synced Airbnb listing 1657859794156786222 still gone, day 3: HTTP 410 at 06:57:59Z and 07:26:18Z; absent from 25 targeted and 124 wide searches. PriceLabs prices for 3562176 reach Booking.com only.","source":"Airbnb room page and searches, 30 Dec"},
{"ref":"P04","severity":"high","finding":"Reyhan's 29 Dec saves (22:09:17-22:09:52Z) deepened P04 cuts: 4-31 Jan -10% -> -15% min 3, 1-28 Feb -5% -> -10% min 4, 1-31 Mar -2% (new), 18-20 Jan -10% -> -5% min 2. Room 4-13 Jan -£68, Feb -£247. Evidence: 4-14 Jan all-in -12% to -17% vs comp median, so -15% -> 0% (+£217 est.); 26-31 Jan -15% is supported (0% to +9% vs median); 1-17 Feb -> -2% (+£204); 18-20 Feb -> +5% (+£77); 21-28 Feb -> -5% (+£61). Confirm or revert.","source":"get_user_logs and get_listing_date_overrides 30 Dec; comp-east Airbnb comp set (7 comps); prices.csv 29 vs 30 Dec"},
{"ref":"P20","severity":"high","finding":"Reyhan's 29 Dec saves (22:08:27-22:08:55Z) deepened P20 cuts: 3-5 Jan -10% -> -15% min 3, 17-27 Jan -8% -> -10%, 1-17 Feb -2% -> -8%; 20-21 Feb min 2. Card 3-6 Jan £201.67 = P9 vs comp median £260 (n 11); 25-28 Jan £216 = P10 vs £245.34; 15-19 Feb £253 = P45 vs £279. Calls: 3-5 Jan 0% (+£105), 6-7 Jan -5% (+£23), 16 Jan +50% -> 0% min 1, 22-23 Jan -8% (+£11), 24-27 Jan -4% (+£57), 7-17 Feb 0% (+£223); 20-21 Feb min 2 recognised. Confirm or revert.","source":"get_user_logs, get_listing_date_overrides, comp-east Airbnb comp set (12 comps), neighbourhood market 30 Dec"},
{"ref":"P12","severity":"high","finding":"Day 27: the Booking.com 20 Jan-20 Feb stay (31 n, room £3,051.13) leaves 23 open nights (£4,999 PriceLabs, £4,601 Smoobu); handing back now would mean cancelling or honouring it. PriceLabs raised 13 Jan-28 Feb by 10-16% Smoobu had the old rates on 14 open nights at the snapshot; PriceLabs pushed P12 at 07:26:55Z, after the card reads. Only if continuing: 6-9 Jan -10% -> 0% (+£86; card P0 vs £253.50), 10-14 Jan -10% -> -5% (+£53); hold 15-19 Jan and 20-28 Feb.","source":"reservations.csv and prices.csv 30 Dec; comp-east Airbnb comp set (7 comps); policy handbacks.P12"}
],
"gaps":["Booking.com and Vrbo comp prices NOT CHECKED (Vrbo not reachable)","Who removed P04 1657 and why NOT CHECKED","Booking time of the P04 21-26 Jan and P12 20 Jan-20 Feb stays NOT CHECKED (date only)","1455 checkout not run: double-sale NOT VERIFIED beyond search cards","1455 closed vs minimum stay on 30 Dec-1 Jan and 1-night stays NOT CHECKED","358 band listings carry rating and reviews from earlier reads","P09 three and P15 one stored comp unpriced on every stay","P04 March -2% outside the price window","DSO revenue effects are estimates (price / DSO factor); OBA interaction not modelled","P04 all-in at 1.00x Smoobu is an estimate; the Booking.com guest price NOT CHECKED"]}
```

Data gaps:
- Booking.com and Vrbo: NOT CHECKED (Airbnb only; Vrbo is not reachable from this session).
- Why 1657 is gone and who removed it: NOT CHECKED.
- Booking times of the new P04 21-26 Jan and P12 20 Jan-20 Feb stays: reservations.csv gives the date only (29 Dec); time NOT CHECKED.
- 1455 checkout not run, so the double sale is shown by search cards only (NOT VERIFIED at checkout). Closed vs minimum stay on 30 Dec-1 Jan and 1-night stays: NOT CHECKED.
- 358 of 371 band listings carry rating and review count from earlier reads (13 new pages read today).
- Still unpriced on every stay: P09 49956451, 52679401 and 1501211872839579235, and P15 1528442618668335413. P04 comp 1561622457725657732 differentiators NOT READ.
- The P04 all-in figure (room + £142 / nights at 1.00x Smoobu) is an estimate, not a card any guest sees.
- DSO £ effects are estimates (price / DSO factor). The OBA interaction is not modelled. P04 March -2% is outside the price window (NOT CHECKED).
