# Competitor positioning: EAST batch (D = 2026-12-29, Tuesday)

Batch: P04 Barking (Smoobu/PriceLabs 3562176, plus the unsynced Airbnb copy 1455), P12 Mile End and P20 Waterford Court. P07, P09 and P15 get numbers only.
- **P01:** the comp set is retired (left management; last night 20 Dec). No search, no row.
- **P07** is blocked on purpose and **P09** is handed back (policy). **P15** is not in this account (t-unmapped). Nothing is proposed for these three.
- **P12:** `handbacks.P12` (last night 13 Dec) still stands, but Airbnb still sells P12 (a-p12-handback-0412, **day 26**). I show it two ways: handback-aware (nothing proposed) and continuing.
- Scott Ellis Gardens and Eagle Wharf 13/19 are priced by comp-central.

## Headline: P04 (answers to the coordinator)
**1. Is the synced Airbnb listing 1657859794156786222 back? No.**
- Its room page returned **HTTP 410 three times today**: 06:57:22Z, 07:00:39Z and 07:00:43Z.
- It was absent from all **16 targeted searches** (0.15 km box, 4 adults, 06:57:36-06:57:59Z). Today's 4-7 Jan search returned 1455 at £562 and no 1657.
- It was absent from all **114 wide searches** of this batch, including the 26 wide P04 searches (2.5 km, 06:57Z-07:02Z).
- A 0.25 km scan around the flat (07:00:56-07:00:59Z; 4-7 Jan, 19-21 Jan, 5-9 Feb) found no new listing that looks like a relist of ours. The hosts of those listings were NOT CHECKED.
- The channel auditor reports HTTP 410 at 07:01:38Z and 0 of 28 searches. That matches my reads, but I did not make their reads (NOT CHECKED by me).
- This is the second day 1657 has been gone. Who removed it, and why, is still NOT CHECKED (t-p04-1657gone-2812).

**2. Is the unsynced copy 1455876748739910219 still on sale over booked nights? Yes, for a sixtieth day (t-p04-doublebook).** These are Airbnb cards (all-in, cleaning included), 4 adults, read in the 0.15 km box today:

| Stay | 1455 card total | Strike | Checked (UTC) | Smoobu/PriceLabs status of those nights |
|---|---|---|---|---|
| 2-4 Jan (2 n) | **£452** | £511 | 06:57:36-06:57:37Z | 2 and 3 Jan Booked |
| 2-5 Jan (3 n) | **£600** | £685 | 06:57:37-06:57:39Z | 2-3 Jan Booked, 4 Jan open |
| 3-5 Jan (2 n) | **£420** | – | 06:57:39-06:57:40Z | 3 Jan Booked, 4 Jan open |
| 2-3 Jan (1 n) | not returned | | 06:57:40-06:57:42Z | (minimum stay on 1455, NOT CHECKED) |
| 15-18 Jan (3 n) | **£544** | – | 06:57:42-06:57:43Z | 15-17 Jan Booked |
| 15-17 Jan (2 n) | **£403** | – | 06:57:43-06:57:45Z | Booked |
| 16-18 Jan (2 n) | **£405** | £455 | 06:57:45-06:57:46Z | 16-17 Jan Booked |
| 14-17 Jan (3 n) | **£543** | £618 | 06:57:46-06:57:48Z | 15-16 Jan Booked |
| 16-19 Jan (3 n) | **£544** | £619 | 06:57:48-06:57:49Z | 16-17 Jan Booked |
| 17-20 Jan (3 n) | **£540** | £614 | 06:57:49-06:57:51Z | 17 Jan Booked |
| 29-31 Dec, 31 Dec-2 Jan, 1-3 Jan, 3-4 Jan, 29-30 Dec | not returned | | 06:57:51-06:57:59Z | 1455 closed or at a minimum stay (cause NOT CHECKED) |
| 4-7 Jan (3 n, open in Smoobu) | £562 | – | 06:57:54-06:57:55Z | open |

- **All totals are identical to 28 Dec** (£452 / £600 / £420; £403-£544), for an eighth day running.
- **Read with the channel auditor's relay** (checked against my own reads):
  - **Matches what I read myself:**
    - Booked 2-3 Jan is not a separate stay. In Smoobu reservations.csv it is the last two nights of the Airbnb stay **27 Dec-4 Jan**, still `confirmed` at today's pull. The guest is in the flat now, so a sale through 1455 that includes 2 or 3 Jan would put **two parties in the flat**.
    - The **15-18 Jan** Airbnb stay is still `confirmed`.
    - 1455 was not returned on 29-31 Dec, 31 Dec-2 Jan or 1-3 Jan, and was returned from 2 Jan. That fits their "closed 30 Dec-1 Jan, opens from 2 Jan". From search results alone I cannot tell "closed" from "minimum stay".
  - **Not read by me:** their 07:01:38Z read (NOT CHECKED by me).
- 1455 room page: 4.69 from 26 reviews, sleeps 6, not Superhost, read at 06:58:01Z.
- **2 Jan is now 4 days away.** Ask (unchanged, critical): **block 1455 today on 2-4 Jan and 14-20 Jan**, then unlist it or map it, and relist or restore the synced listing.

**3. How P04 is priced today (as asked):**
- Our price is Smoobu/PriceLabs 3562176, compared all-in as **room + £142 cleaning / nights at 1.00 x Smoobu** (estimate).
- With 1657 gone, PriceLabs prices reach only Booking.com, which sells at the +15% Smoobu markup less its stacked promotions. This all-in figure is therefore a reference, not a card any guest sees.
- The 1455 card is shown alongside as the only P04 Airbnb card. **PriceLabs does not price it**, so it says nothing about our price levels.

## What changed since 28 Dec (reports/2026-12-28/sections/comp-east.md)
- **Bookings:** none in this batch. In reservations.csv, P04, P12 and P20 are identical on 28 and 29 Dec. The only row difference portfolio-wide is a 2025 P13 stay that rolled out of the window.
- **P04 engine cut (no save behind it):**
  - What moved: 3562176 room prices fell about 6-8% on 30 Dec-12 Jan (for example 4-7 Jan £121/121/122 -> £114/114/115; 12 Jan £128 -> £118) and on 28 Jan (£131 -> £124), with smaller moves elsewhere.
  - No DSO caused it. `get_listing_date_overrides` shows no P04 row updated since 20 Dec (4-31 Jan -10%, saved 19 Dec 21:07:57Z; 1-28 Feb -5%, 20 Dec 11:22:09Z).
  - The cause is the engine. The 12 Jan price breakdown (`get_listing_prices` reason) reads: "**Occupancy Based Adjustment is pushing prices down (-20%)**". Chain: seasonality -15%, demand -4%, last-minute 0%, OBA -20%, DSO -10%; final £118 against an uncustomised £167.
  - So the open January nights now carry OBA -20% stacked on DSO -10%.
- **P20:**
  - DSOs unchanged (the last save was 27 Dec 20:01Z: 16 Jan +50% min 1; 18-21 Feb min 3).
  - Engine moves of ±£1-15: 27 Jan £217 -> £232, 7 Jan £204 -> £196, 26 Feb £257 -> £244 (booked).
  - **Comp 789954794593691037 cut its January cards about 11%** (3-6 Jan £325 -> £288). It is the main reason the 3-6 Jan comp median fell £276 -> £262.33. 29 of 203 priced P20 cells fell by more than £1, and 10 rose.
- **P12:**
  - DSOs unchanged (last save 25 Dec 12:25:38Z).
  - Engine: 12 Jan £178 -> £197, 27 Jan £203 -> £192, 26 Feb minimum stay 4 -> 3.
  - Comps are nearly static: 83 of 89 cells within £1.
- **P04 comps:** 75 of 85 cells within £1. The 24-28 Jan comp medians fell (24-26 / 25-27 Jan £198.50 -> £184.75; 25-28 Jan £185.33 -> £176.17). That evidence moves the 19-31 Jan call (below).
- **Comp set:** no comp replaced. All 39 stored comp pages and our 1455 / P12 / P20 / P09 pages returned HTTP 200 with data (07:04:50-07:05:49Z).
  - Review counts moved on two comps: P15 1557062894259099964 4.88 (16) -> 4.83 (18); P04 1561622457725657732 4.0 (13) -> 4.0 (14).
  - The only failure was our own 1657 (HTTP 410).

## Method
- **Comp ids:** the stored set (P04 7, P12 7, P20 12, P09 6, P15 7), in `stored_ids.json`, the same as 28 Dec.
- **Stays** (the same for comps and ours; `date` in comps.csv = check-in):
  - Core: tonight 29-30 Dec; midweek Tue-Thu 29-31 Dec; NYE 31 Dec-2 Jan; next Fri-Sun 1-3 Jan; 19-21, 21-24, 22-25, 23-25, 24-26, 25-27, 26-28 and 27-29 Jan (for day-over-day comparison); **30 days out 28-30 Jan (new)**.
  - January weekends 8-11, 15-18 and 29 Jan-1 Feb.
  - Half term: Tower Hamlets half term is 15-19 Feb 2027. I used 12-15 Feb (the weekend before), 15-18 Feb, 16-20 Feb (P04) and 19-22 Feb (P20).
  - P04 extras: 2-4, 2-5, 3-5, 4-7, 12-15, 18-21 and 25-28 Jan; 5-9 Feb.
  - P12 extras: 6-9, 10-13 and 18-21 Jan; 5-8 Feb.
  - P20 extras: 3-6, 5-7, 16-17, 16-19, 17-22, 25-28, 28-31 and 29-31 Jan; 22-28 Feb.
- **Access** (public Airbnb pages only, 0 failures, no bot-check bypass):
  - 16 targeted P04 searches (06:57:36-06:57:59Z).
  - 114 wide map searches (06:57Z-07:04Z), paginated.
  - 481 rechecks in a 0.3 km box (0.15 km for ours), 07:06:12-07:17:54Z, with 56 hits.
  - 43 stored/own room pages and 3 new band pages. The other 355 band listings carry rating and review count from the 28 Dec reads (labelled).
- **Booking.com and Vrbo: NOT CHECKED.**
- **Prices:**
  - Airbnb card = displayed stay total / nights, with cleaning and the Airbnb service fee included and taxes not shown separately.
  - Ours = PriceLabs `data/snapshots/2026-12-29/prices.csv` (30 Dec-27 Feb), plus 29 Dec from `get_listing_prices` (all three flats are booked tonight).
  - Market = `get_listing_neighborhood_market`, 2-bedroom category, Nearby Listings: P04 87 listings, P12 124, P20 155.
- **Positioning:**
  - `quality_premium`: P12 4.27 vs 4.80 gives -0.15. P04 1455 4.69 vs 4.83 gives -0.056 (1657's 4.33 no longer applies). P20 5.0 vs 4.705 gives +0.118 from the tool, but with only 6 reviews I keep the x0.85 line as in previous days.
  - `recommend` uses listing_data occupancy: P04 30% / 15% vs market 18% / 13%; P12 30% / 15% vs 32% / 23%; P20 63% / 50% vs 27% / 18%.

## Summary per property
| Ref | Ours (avg £/n) | Comp median range (n) | Our pctl vs comps | Rating ours vs comp median | Reviews (gap) | `quality_premium` | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|
| P04 (3562176, all-in est. at 1.00x Smoobu) | open stays £161.66-201; 1455 card £180.33-226.50 | £161.67-208.38 (2-7) | all-in P25-P80 (P25-P29 on 4-15 Jan); market at or below P25 on every January stay, P33-P35 in February | 1455 4.69 vs 4.83 (1657 gone) | 26 vs 30 (-4) | -0.056 | raise +5% (P75 on the 1455 card) / hold | **-5.6% to 0% vs median.** 4-14 Jan at -13% to -15% (under the line); 19-31 Jan about at the median (-13% to +14%); February -4% to -9% |
| P20 | card 3-6 Jan £211.67; 22-25 Jan £227.33; 25-28 Jan £232; 28-31 Jan £265.33; 19-22 Feb £274.67; 16-17 Jan £379 (1 n) | £242.60-286 (6-12) | cards P18-P83 (median P40); market P52-P64 open January, P80 on 16 Jan | 5.0 vs 4.705 | 6 vs 20 (-14) | tool +0.118; x0.85 line used | raise +21.8% / raise +21.8% | **x0.85 line to the median** (-15% to 0%) |
| P12 | card 6-9 Jan £205.67; 10-13 Jan £201.33; 15-18 Jan £201; 22-25 Jan £201.67; 12-15 Feb £246.67 | £217.50-282 (3-6) | cards P0-P60 (median P33); market P60-P68 | 4.27 vs 4.80 | 15 vs 25 (-10) | -0.15 | raise +5% / fix-listing | **Handback-aware: nothing.** Continuing: -15% to 0% vs median |
| P07 | blocked on purpose | band £146.50-241.50 (1BR) | n/a | n/a | n/a | n/a | n/a | nothing (policy) |
| P09 | handed back | comp £172-200.50 (n 1-3); band £146-188 | n/a | 5.0 vs 4.545 | 5 vs 25.5 | +0.15 | n/a | nothing to sell |
| P15 | second account | comp £160-167.50 (n 1-6) | n/a | n/a vs 4.83 | n/a vs 14 | n/a | n/a | reference only |
| P01 | retired | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired |

## Calls refreshed today (proposals; nothing changed)
**P04: January and February (a-p04-dec-0912, a-reyhan-1912, a-reyhan-2012)**
- **4-14 Jan + 18 Jan: DSO -10% -> 0%. Kept.**
  - Today's prices: 12 open nights **£1,399 -> about £1,554 (+£155, estimate as price / 0.9)**. Yesterday it was £1,479 -> £1,644; it is lower today because of the OBA cut.
  - Evidence: all-in £161.66-167.66 = **-13% to -15% vs the comp median** (P25-P29), and at or below market P25. Removing the -10% lands about -3% to -5%, inside the supported -5.6% to 0%.
  - OBA -20% is the larger cut on these nights. OBA Market Driven for P04 is the PriceLabs auditor's call (t-pl-1819dec-0412).
- **19-31 Jan: revised from "-10% -> 0%" to "-10% -> -5%".**
  - Today the stays sit about at the median (median gap about 0%; -13% to +14%; 24-28 Jan comp medians fell £9-14).
  - 0% would put us about +11% over the median, which is not supported. -5% puts us about +5%, which matches `recommend` +5% at 30 days (P04 booked +12% vs market).
  - 13 open nights **£1,645 -> about £1,736 (+£91)**, against +£183 for 0%.
- **1-17 Feb: -5% -> -2%. Kept.**
  - 17 nights £2,443 -> about £2,520 (+£77). All-in is -4% to -5% vs median on 5-9 and 12-15 Feb; +3% lands inside the line.
- **18-20 Feb: -5% -> +5%. Kept.**
  - 3 nights £495 -> about £547 (+£52). The 16-20 Feb stay is -9.1% vs the comp median (n 2, thin) and -13% vs the band (£217.75, n 12).
- **Order:** these move the Booking.com price only, while 1657 is gone. Fix 1455 / 1657 first (t-p04-doublebook, t-p04-1657gone-2812). The +5% for "once an Airbnb listing sells our prices" stays withdrawn until then.

**P12 (a-p12-handback-0412, day 26; a-p12-hold)**
- Handback-aware: nothing proposed. Policy says handed back after 13 Dec, but reservations.csv still shows a confirmed Booking.com stay 28 Dec-6 Jan and Airbnb is bookable. **53 open nights (30 Dec-27 Feb) price at £10,828.** Yesterday it was 52 nights / £10,577 on a window one day earlier.
- The P12 Airbnb card was returned on 11 of 21 stays. It was not returned on the 2-night stays from 23 Jan, which sit at min 3, or on the booked New Year stays.
- **If P12 continues:**
  - **6-9 Jan -10% -> 0%:** 4 nights £812 -> about £902 (+£90). Card £205.67 = P0 vs median £253.50 (n 4); line £215-253.50.
  - **10-14 Jan -10% -> -5%:** 5 nights £953 -> about £1,006 (+£53). Card £201.33 = P33 vs £217.50; line £185-217.50.
  - **Hold from 15 Jan:** cards -5% to -10% vs median, inside the line.
  - Unchanged from 28 Dec except +£1.

**P20 (a-p20-dec-0212, a-reyhan-2812, a-reyhan-2011)**
- **3-7 Jan -10%: refined.**
  - 3-6 Jan: card £211.67 = **P18** vs median £262.33 (n 11); line £223-262. 0% lands about £235.
  - 5-7 Jan (2 n): card £230.50 = P29 vs £243.50. 0% lands about £256, over the median.
  - So: **3-5 Jan 0% (+£70) and 6-7 Jan -5% (+£22)**, about +£92 in total, against +£115 for 0% across 3-7 Jan. Room £1,031 for 5 nights.
- **16 Jan +50% (Reyhan 27 Dec 20:01:14Z, min 1): -> 0%, keep min 1.**
  - Room £299 = **market P80** (P50 £204.30); card £379 for 1 night against a thin band of £248 (n 2).
  - 0% gives about £199, just under market P50. Most likely to sell the orphan night.
  - This matches the a-p20-dec-0212 text. It replaces my 28 Dec "-8%", which the coordinator had already folded to 0%.
  - Confirm or revert (a-reyhan-2812).
- **22-23 Jan: hold -8%.** 22-25 Jan card £227.33 = P30 vs £245.34; inside the line.
- **24-27 Jan: -8% -> -4%. Kept.** 4 nights £888 -> about £927 (+£39). 25-28 Jan card £232 = P50 vs £245.34.
- **28-31 Jan (no DSO): hold.** 3-night card £265.33 = the median. The 2-night cards (P83) are inflated by the £150 cleaning.
- **February:**
  - 7-17 Feb -2% -> 0%: +£53 on 11 nights.
  - 12-15 and 15-18 Feb were **not purchasable on Airbnb** at min 4 (card not returned). Estimated all-in is +5% to +8% vs comp medians of £271-276 on 3-night stays the comps sell. The minimum-stay rule is t-p20-minstay-2711.
  - 19-22 Feb card £274.67 = P36 vs £286: supported. Reyhan's 18-21 Feb min 3 stands.
  - 22-28 Feb is booked.
- **`recommend` says raise +21.8%** (booked +36% / +32% vs market at P40). The x0.85 line caps the supported move at the comp median per stay, so the per-date calls above are the supported size.

## Comp tables
These are Airbnb all-in £/night including cleaning, checked 2026-12-29 06:57Z-07:17:54Z.
- "(x)" = the same comp and stay on 28 Dec, where it differs by more than £1.
- `*` = found by the 0.3 km recheck (0.15 km for ours).
- "–" = not returned (booked, unavailable or minimum stay).
- Differentiators (view, balcony, lift, parking, Superhost, cancellation) are carried from the listing-page reads of 25 Oct-28 Dec. Rating and reviews were re-read today.

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 3 Jan-6 Jan | 5 Jan-7 Jan | 16 Jan-17 Jan | 17 Jan-22 Jan | 22 Jan-25 Jan | 25 Jan-28 Jan | 27 Jan-29 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 12 Feb-15 Feb | 15 Feb-18 Feb | 19 Feb-22 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Superhost/Guest fav | 281 (286) | – | – | 277.8* | 281* | 281 | – | 281 | – | 281 | 281* | 286 (281) | 280.33 (277) |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.34 | 4 | 4.88 (24) | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec (held); Guest fav | 227.67 | 243.5 | – | 215 | 227.67* | 227.67 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 227.67 | 216.5* (221.33) |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking; - | 288.33 (325) | 271.5 (304.5) | – | 253.6 (286.6) | 261.67 (294.67) | 261.67* (294.67) | 271.5 (304.5) | 265.33 | 277.5 | – | 349.67 | 349.67* | 376 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | Lift; 2 bath; - | 262.33 (266) | – | – | – | – | – | – | – | – | 307.33 (304.33) | 293.67* (291.33) | 302.33 (298.33) | 282.83* (290.33) |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath; - | 424 | – | – | 378.6 | 382.67 | 382.67 | – | 382.67 | – | 382.67 | 382.67 | 382.67 | 419 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.55 | 4 | 4.41 (17) | Paid parking; - | – | 247 | – | 231.6 (211.2) | 227 | 227 | 247 | 227 | 247 | 276.33* | 261.67 | 276.33 | 274.17 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony; - | 368.67 | – | – | 327.8 | 333.33 | 333.33 | – | 333.33 | – | 333.33 | 333.33 | 333.33* | 361.83 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | Lift/paid parking/balcony; - | 219.33 | – | – | – | – | – | – | – | – | 220 | 200.33 (202.33) | 218 | 226 (228.67) |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | Lift/Thames view; Superhost; free cancellation; Superhost | 174.67* | 188 | – | 164* | 176.33 | 174.67* (176) | 187 (189) | – | – | 184.67 | 176.33* (178.33) | 187.33 (190) | 172.17 (177.17) |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.27 | 5 | 4.58 (78) | Parking (title); kept since 23 Dec; - | 202.67 (205.67) | 211.5 (216.5) | – | 190.8 | 210.33 | 222 | 226 | 241.67* | 255.5 | 237.33* | 218 | – | 223.67 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Superhost/Guest fav | 298.33 | 310 | – | 279* | 315* | 290 | 310 | 306.67* | 335 | 315 | 290 | 315 | 278.33 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.58 | 4 | 4.33 (21) | Lift/balcony/paid parking; - | 238 | 240.5 | – | 223 | 229 | 229 | 231.5 | 229 | 231.5 | 229 | 229 | 229 | 221.5* |
| **Ours 1791529331262420081** card | | | | | 211.67 | 230.5 | 379 | – | 227.33 | 232 | – | 265.33 | 296 | – | – | 274.67 | – |
| Room (PriceLabs), avg/n | | | | | 211 | 203 | 299 | 223.8 | 231.67 | 224 | 229 | 239 | 245.5 | 248 | 234 | 249.33 | 236.83 |
| PriceLabs market pctl (room) | | | | | P52 | P52 | P80 | P60 | P62 | P59 | P61 | P62 | P64 | P63 | P59 | P63 | P58 |
| **Comp median (n)** [27 Dec] | | | | | **262.33** (11) [276] | **243.5** (7) [243.5] | **–** (0) [–] | **242.6** (10) [250.4] | **245.34** (10) [255] | **245.34** (10) [255] | **243.5** (7) [243.5] | **265.33** (9) [261.33] | **251.25** (6) [247] | **276.33** (11) [276.33] | **271.34** (12) [271.34] | **286** (11) [281] | **276.25** (12) [275.59] |
| Band median (n) | | | | | 237 (27) | 250 (23) | 248 (2) | 231.6 (33) | 238 (25) | 243.33 (30) | 247 (19) | 259.16 (26) | 261.5 (17) | 278 (28) | 263.33 (33) | 281.16 (24) | 269.5 (33) |

#### P04

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 2 Jan-4 Jan | 4 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 22 Jan-25 Jan | 25 Jan-28 Jan | 27 Jan-29 Jan | 29 Jan-1 Feb | 5 Feb-9 Feb | 12 Feb-15 Feb | 16 Feb-20 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | 261 | 261* | 261 | 261* | 261 | 261 | – | 261 | 256.25 | 260 | 256.25 |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (14) | added 21 Dec (replaced 985683261536682900); differentiators NOT READ; - | – | 112.33 | 115.67 (119.67) | 114.33 (111.33) | – | 110.33* | 115.33 | 110.33 | 120.5 | 117.67 | 112.75 | 123.33 (121.67) | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (34) | Free parking; Superhost/Guest fav | – | – | 124.67 | – | – | 146 | – | 145.33* | – | 152.67 | – | – | 160.5 |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.74 (43) | Free parking; Superhost | 200 | 198.33 | 198.33 | 198.33 | – | – | 196.67 | – | 198.5 | 196.67* | 188.5 | 212.33 | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | – | 191 (192.33) | 186.33 | 195 (199) | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | – |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (32) | Parking (in name); - | – | – | 184 | – | – | 161.67 | – | 167 | 182* (174) | 172.67 | 168.5 | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.9 (21) | Free street parking; Superhost/Guest fav | 205 (208) | 183.33 | 190.67 (193.33) | – | – | – | – | 185.33 | 202 | 193.33 | – | – | – |
| **Ours 1455876748739910219** card | | | | | 226 | 187.33 | 180.33* | 182 | 181.33 | 180.67 | 182.67 | 189.33 | 225.5 | 209 | 205.25 | 215.33 | 211 |
| Room (PriceLabs), avg/n | | | | | 125 | 114.33 | 115 | 120.33 | 124.33 | 122.67 | 125 | 123.67 | 124 | 134.33 | 145.75 | 148.67 | 154 |
| PriceLabs market pctl (room) | | | | | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P33 | P35 | P35 |
| Comp median (n) [27 Dec] | | | | | **202.5** (2) [204] | **187.17** (4) [187.83] | **186.33** (7) [186.33] | **196.67** (4) [198.67] | **230** (2) [199] | **161.67** (5) [161.67] | **197.83** (4) [197.83] | **176.17** (6) [185.33] | **198.5** (5) [198.5] | **193.33** (7) [193.33] | **188.5** (5) [188.5] | **205.67** (4) [205.67] | **208.38** (2) [208.88] |
| Band median (n) | | | | | 197.5 (7) | 196.67 (15) | 182.33 (18) | 197.5 (14) | 214.67 (11) | 197.83 (12) | 197.83 (14) | 199 (13) | 184.5 (11) | 196.67 (15) | 194.5 (18) | 213.5 (14) | 217.75 (12) |

#### P12

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 29 Dec-30 Dec | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 22 Jan-25 Jan | 27 Jan-29 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb | 12 Feb-15 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | – | 225 | 225* | 225 | 225 | 225 | 225 | 237.5 | 225 | 230 (225) | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | – | 283.33 | 293.33 | 280 | 293.33* | 276.67 | 293.33 | – | 293.33 | 358.67 | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.87 (82) | none listed; Superhost | – | – | – | 144.67 (146.33) | 161 (159.67) | 154 (151.33) | – | – | 148 (146.67) | 162.33 (160.33) | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.8 (25) | none listed; Superhost | – | 210 | 210 | 210 | 210 | 210 | 210* | 210 | 218.33 | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | – | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - | – | 282 | 282 | 282 | 282 | 282 | 282* | 282 | 282 | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | – | – | 185.67 | – | 185.67 | 199.67 | 195.5 | – | – | – |
| **Ours 1414703602412646285** card | | | | | – | 205.67 | 205.33 | 201.33 | 201 | 195.67 | 201.67 | – | 236 | 239* | 246.67 |
| Room (PriceLabs), avg/n | | | | | 341 | 203.33 | 202.67 | 197.67 | 197.33 | 190 | 198 | 198.5 | 206.33 | 209.67 | 218.33 |
| PriceLabs market pctl (room) | | | | | P88 | P64 | P64 | P63 | P62 | P60 | P62 | P64 | P66 | P64 | P68 |
| **Comp median (n)** [27 Dec] | | | | | **–** (0) [–] | **253.5** (4) [253.5] | **253.5** (4) [253.5] | **217.5** (6) [217.5] | **225** (5) [225] | **217.5** (6) [217.5] | **225** (5) [225] | **223.75** (4) [223.75] | **225** (5) [225] | **256** (4) [253.5] | **282** (3) [282] |
| Band median (n) | | | | | 324 (2) | 221 (21) | 211.67 (19) | 201 (21) | 215.33 (21) | 210.83 (22) | 215 (20) | 203.25 (18) | 217 (22) | 236.5 (22) | 251.83 (18) |

#### P09

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 24 Jan-26 Jan | 27 Jan-29 Jan |
|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | 131.67 | 131.67 | 143.5 | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | 200.5 | 196.67 | 196.67* | 200.5 | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.29 (24) | none listed; - | – | – | – | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | 242.67* | 242.67* | – | – |
| **Ours 1681417771483132994** card | | | | | – | – | – | – | – |
| Room (PriceLabs), avg/n | | | | | 146 | 145 | 137.67 | 124.5 | 139.5 |
| PriceLabs market pctl (room) | | | | | – | – | – | – | – |
| **Comp median (n)** [27 Dec] | | | | | **200.5** (1) [200.5] | **196.67** (3) [196.67] | **196.67** (3) [196.67] | **172** (2) [172] | **200.5** (1) [200.5] |
| Band median (n) | | | | | 180.75 (10) | 155.67 (12) | 146 (17) | 170.25 (14) | 188 (10) |

#### P15

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 1 Jan-3 Jan | 19 Jan-21 Jan | 22 Jan-25 Jan | 24 Jan-26 Jan | 27 Jan-29 Jan |
|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - | – | 170.5 | 176.33 | 170.5 | 170.5 (190) |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; Superhost/Guest fav | – | – | 172.33 | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.83 (18) | Paid parking; Superhost | 160 | 135 | 151.67 | 135 | 135 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | – | 167.5 | 159.67* (165.67) | 167.5 (173.5) | 167.5 (173.5) |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (26) | Free parking; Guest fav | – | 181 | 181* | 181* | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | 122.5 | 116.67 | 124 | 122.5 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – |
| **Comp median (n)** [27 Dec] | | | | | **160** (1) [160] | **167.5** (5) [167.5] | **166** (6) [169] | **167.5** (5) [170.5] | **167.5** (5) [173.5] |
| Band median (n) | | | | | 157.5 (3) | 130.5 (12) | 162 (8) | 133.5 (12) | 129.5 (13) |

#### P07, P09, P15 (numbers only)
- **P07 Woolwich** (blocked on purpose; 1BR band only). Band medians:
  - 29-30 Dec £241.50 (n 2); 29-31 Dec £220.75 (2); NYE £222 (1); 1-3 Jan £146.50 (5).
  - 19-21 Jan £176.50 (5); 21-24 / 22-25 Jan £169 (7); 23-25 Jan £184 (4); 24-28 Jan and 27-29 Jan £174.25 (6); 28-30 Jan £179 (6).
- **P09 Greenwich** (handed back):
  - Comp medians: £200.50 (n 1) on most January stays; 21-24 / 22-25 Jan £196.67 (3); 24-26 and 28-30 Jan £172 (2).
  - Ours 5.0 (5) vs comp median 4.545 (25.5). Ours is not returned (blocked).
- **P15 Devons Road** (second account):
  - Comp medians: 1-3 Jan £160 (1); 19-21 and 23-30 Jan £167.50 (5); 21-24 Jan £162.33 (6); 22-25 Jan £166 (6).
  - Comp median rating 4.83 (14).

## Plan items in this batch (status 29 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Day 60, not fixed.** 1455 is bookable over booked 2-3 Jan (£452 / £600 / £420, 06:57:36-06:57:40Z) and booked 15-17 Jan (£403-£544, 06:57:42-06:57:51Z). Totals have been identical for eight days. 2-3 Jan belong to the in-house 27 Dec-4 Jan stay. |
| **t-p04-1657gone-2812** | **Not fixed.** 1657 is HTTP 410 three times (06:57:22Z, 07:00:39Z, 07:00:43Z) and in 0 of 16 targeted and 0 of 114 wide searches. |
| **a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012** | No P04 save since 20 Dec. The engine added OBA -20%. 4-14 + 18 Jan 0% (+£155) kept; **19-31 Jan revised to -5% (+£91)**; Feb +£77 / +£52 kept. |
| **a-p20-dec-0212 / a-reyhan-2812 / a-reyhan-2011** | No P20 save since 27 Dec. **3-5 Jan 0% / 6-7 Jan -5% (+£92)**; 16 Jan +50% -> 0% min 1 (P80 -> about P49); 24-27 Jan -4% (+£39); 7-17 Feb 0% (+£53). |
| **a-p12-handback-0412 / a-p12-hold** | Day 26, no P12 save since 25 Dec. Continuing: +£90 / +£53; hold from 15 Jan. |
| **t-pl-1819dec-0412** | New evidence: P04 OBA -20% on 12 Jan (reason breakdown). OBA Market Driven on P04 is worth adding to the P05 / P20 ask. |
| **t-p20-minstay-2711** | 12-15 and 15-18 Feb (3 n) not purchasable at min 4; the comps sell those stays. |
| **t-comps** | No replacement: 39 of 39 comp pages live. Our own 1657 is gone. Unpriced and not replaced (no inventory): P09 49956451, 52679401, 1501211872839579235; P15 1528442618668335413 (status re-read today, see the tables). |

## Files
- Rows appended: `/home/user/seeker-social/seeker-estates/revenue/data/snapshots/2026-12-29/comps.csv`, 2,533 comp-east rows (834 comp, 1,482 band, 217 ours / targeted). Every row carries platform, URL, stay, adults, the displayed total and whether cleaning is included, plus the check time and search URL.
- Scratch: `/tmp/claude-0/s/091863761857/scratchpad/comp-east29/raw/` (`analysis.json`, `check1455.json`, `p04_local_scan.json`, `search_log.tsv`, `recheck.json`) and `.../comp-east29/dl/` (market extracts, P04/P12/P20).

```json
{"findings":[
{"ref":"P04","severity":"critical","finding":"Unsynced Airbnb copy 1455876748739910219 still bookable over booked nights, day 60: 2-4 Jan £452, 2-5 Jan £600, 3-5 Jan £420 (06:57:36-06:57:40Z); 15-18 Jan £544, 15-17 £403, 16-18 £405, 14-17 £543, 16-19 £544, 17-20 £540 (06:57:42-06:57:51Z); totals identical for 8 days. 2-3 Jan are the last nights of the in-house 27 Dec-4 Jan Airbnb stay, so a sale would put two parties in the flat. Block 1455 on 2-4 and 14-20 Jan today.","source":"Airbnb public search, 0.15 km box, 4 adults, 29 Dec; reservations.csv 29 Dec"},
{"ref":"P04","severity":"critical","finding":"Synced Airbnb listing 1657859794156786222 is still gone: HTTP 410 at 06:57:22Z, 07:00:39Z, 07:00:43Z; absent from 16 targeted and 114 wide searches; no relist-like listing within 0.25 km. PriceLabs prices for 3562176 now reach Booking.com only.","source":"Airbnb room page and searches, 29 Dec"},
{"ref":"P04","severity":"high","finding":"Engine cut with no save: 3562176 fell 6-8% on 30 Dec-12 Jan and 28 Jan (12 Jan £128 -> £118). The 12 Jan breakdown shows Occupancy Based Adjustment -20% stacked on DSO -10% (uncustomised £167). Open 4-15 Jan stays are all-in -13% to -15% vs the comp median and at or below market P25.","source":"get_listing_prices reason 12 Jan; get_listing_date_overrides (no P04 DSO updated since 20 Dec); prices.csv 28 vs 29 Dec"},
{"ref":"P04","severity":"high","finding":"Calls: 4-14 + 18 Jan DSO -10% -> 0% (+£155 est., 12 nights £1,399); 19-31 Jan revised to -10% -> -5% (+£91; 0% would sit about +11% over the median after 24-28 Jan comp medians fell £9-14); 1-17 Feb -5% -> -2% (+£77); 18-20 Feb -5% -> +5% (+£52). Fix 1455/1657 first.","source":"comp-east Airbnb comp set (7 comps) and PriceLabs market, 29 Dec"},
{"ref":"P20","severity":"high","finding":"3-6 Jan card £211.67 = P18 vs comp median £262.33 (n 11), so 3-5 Jan -10% -> 0% (+£70); 5-7 Jan is P29 vs £243.50, so 6-7 Jan -10% -> -5% (+£22). 16 Jan +50% room £299 = market P80, so 0% (about £199, just under P50) with min 1 kept. 24-27 Jan -8% -> -4% (+£39); 7-17 Feb -2% -> 0% (+£53). 12-15 and 15-18 Feb are not purchasable on Airbnb at min 4.","source":"comp-east Airbnb comp set (12 comps), get_listing_date_overrides, neighbourhood market 29 Dec"},
{"ref":"P12","severity":"high","finding":"Day 26 of the handback decision: 53 open nights price at £10,828; Airbnb card returned on 11 of 21 stays. Only if continuing: 6-9 Jan -10% -> 0% (+£90; card P0 vs £253.50), 10-14 Jan -10% -> -5% (+£53); hold from 15 Jan.","source":"comp-east Airbnb comp set (7 comps); prices.csv 29 Dec; policy handbacks.P12"}
],
"gaps":["Booking.com and Vrbo comp prices NOT CHECKED","Who removed P04 1657 and why NOT CHECKED","1455 closed vs minimum stay on 29 Dec-1 Jan and 2-3 Jan (1 n) NOT CHECKED","Hosts of listings within 0.25 km of Barking NOT CHECKED","355 band listings carry rating and reviews from 28 Dec","P09 three and P15 one stored comp unpriced on every stay","P04 differentiators for 1561622457725657732 NOT READ","DSO revenue effects are estimates (price / DSO factor); OBA interaction not modelled"]}
```

Data gaps:
- Booking.com and Vrbo: NOT CHECKED (Airbnb only).
- Why 1657 is gone and who removed it: NOT CHECKED. The 0.25 km scan found nothing that looks like a relist, but the hosts were NOT CHECKED.
- Whether 1455 was closed or at a minimum stay on 29 Dec-1 Jan and on 2-3 Jan (1 night): NOT CHECKED from search results.
- The channel auditor's 07:01:38Z read was not made by me: NOT CHECKED by me.
- 355 of 358 band listings carry rating and review count from 28 Dec (3 new pages read).
- Still unpriced on every stay: P09 49956451, 52679401 and 1501211872839579235, and P15 1528442618668335413. P04 comp 1561622457725657732 differentiators NOT READ.
- The P04 all-in figure (room + £142 / nights at 1.00x Smoobu) is an estimate and not a card any guest sees. The Booking.com guest price is NOT CHECKED.
- DSO £ effects are estimates (price / DSO factor). The P04 OBA -20% interaction is not modelled.
