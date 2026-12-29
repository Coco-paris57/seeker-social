# Competitor positioning: EAST batch (D = 2026-12-28, Monday)

Batch: P04 Barking (Smoobu 3562176 plus the unsynced Airbnb copy 1455), P12 Mile End and P20 Waterford Court, plus numbers only for P07, P09 and P15.
- **P01:** comp set retired (it left management; last night 20 Dec). No search, no row.
- **P07** is blocked on purpose and **P09** is handed back (policy). **P15** has no listing in this account (t-unmapped). For these three: numbers only, nothing proposed.
- **P12:** `handbacks.P12` (last night 13 Dec) still stands, but Airbnb still sells P12 (a-p12-handback-0412, **day 25**). I show P12 two ways: handback-aware (nothing proposed) and continuing.
- Scott Ellis Gardens and Eagle Wharf 13/19 are priced by comp-central, not here.

## Headline: P04's synced Airbnb listing 1657859794156786222 is gone (answer to the coordinator)
- **Is 1657 in any of my P04 searches today? No: it is in none of 41.**
  - It is missing from all **25 wide P04 searches** (2.5 km box, 4 adults, 06:57:17-06:59:38Z).
  - It is missing from all **16 targeted searches** (0.15 km box around the flat, 06:56:45-06:57:07Z). That includes 4-7 Jan, which is open in Smoobu/PriceLabs. Yesterday 1657 showed on that stay at £422 (06:57:50Z).
  - Its room page returned **HTTP 410 three times**: once at 07:04:31Z (page reader, no listing data) and twice by direct GET at 07:05:06Z and 07:05:10Z (Airbnb "404 Page Not Found" title).
  - On 27 Dec the same page returned HTTP 200 (4.33 from 12 reviews) and 1657 was bookable on 13 stays.
  - This matches the channel auditor (HTTP 410 at 07:02:22Z and 07:02:31Z; absent from 23 searches).
- **The unsynced 1455876748739910219 is now the only live P04 Airbnb listing.** Its room page read 4.69 from 26 reviews (sleeps 6, quality bucket BOTTOM_10) at 07:03:59Z. It was bookable on 21 of 25 wide P04 stays.
- **What this means (inference, not verified in Airbnb or Smoobu):**
  - PriceLabs/Smoobu prices for 3562176 no longer reach any Airbnb listing.
  - Any new Airbnb booking of P04 now comes through 1455. Smoobu does not see 1455, so those bookings will not block Booking.com, and 1455 will not close when Booking.com sells.
  - The double-booking risk (t-p04-doublebook) now covers **every open P04 night**, not only 2-3 and 15-17 Jan.
  - Who removed 1657, and when, is NOT CHECKED. So is whether the two confirmed Airbnb stays (27 Dec-4 Jan, guest in residence; 15-18 Jan) are intact. Both were still `confirmed` in Smoobu at the 28 Dec pull.
- **Positioning today (as asked):** I do not use 1657 as our P04 card. P04 is priced off Smoobu/PriceLabs 3562176 (room) and, for the Airbnb guest view, the 1455 card.
  - Room is compared all-in as **room + £142 cleaning / nights at 1.00 x Smoobu** (estimate).
  - That is an upper bound for what a guest pays: on 27 Dec the 1657 card ran about 17% under it (4-7 Jan £140.67 vs £168.67 estimate). So today's percentiles are **not like-for-like** with 27 Dec's card percentiles.

## Method
- **Comp ids:** the stored set, unchanged (P04 7, P12 7, P20 12, P09 6, P15 7). **No comp replaced:** 43 of 43 stored comp pages and our 1455 / P12 / P20 / P09 pages were live, read 07:03:37-07:04:57Z. The only failure was our own 1657 (HTTP 410, above).
  - Unpriced on every stay and not replaced, because we have no inventory there: P09 49956451, 52679401, 1501211872839579235; P15 1528442618668335413.
- **Stays** (the same for comps and ours; `date` in comps.csv = check-in):
  - Core for every ref: tonight 28-29 Dec; midweek Tue-Thu 29-31 Dec; NYE 31 Dec-2 Jan; next Fri-Sun 1-3 Jan; 19-21, 21-24, 22-25, 23-25, 24-26, 25-27 and 26-28 Jan (for day-over-day comparison); **30 days out 27-29 Jan (new)**.
  - January weekends 8-11, 15-18 and 29 Jan-1 Feb.
  - Half term: Tower Hamlets half term is **15-19 Feb 2027** ([council page](https://www.towerhamlets.gov.uk/lgnl/education_and_learning/schools/term_and_holiday_dates.aspx), [calendar-uk](https://www.calendar-uk.co.uk/school-calendars/england/tower-hamlets/)). Other boroughs not checked. Stays used: 12-15 Feb (the weekend before), 15-18 Feb, 16-20 Feb (P04) and 19-22 Feb (P20, new).
  - P04 extras: 2-4, 2-5 and 3-5 Jan; 4-7, 12-15, 18-21 and 25-28 Jan; 5-9 Feb.
  - P12 extras: 6-9, 10-13 and 18-21 Jan; 5-8 Feb.
  - P20 extras: 3-6, 5-7, 16-19 and 17-22 Jan; **16-17 Jan (1 night, the orphan, new)**; 25-28, 28-31 and 29-31 Jan; **22-28 Feb (the new Booking.com stay, new)**.
- **Access (public Airbnb pages only, 0 failures, no bot-check bypass):**
  - 16 targeted P04 searches, 06:56:45-06:57:07Z.
  - 108 wide map searches, paginated, 06:57:17-07:08:15Z (`search_log.tsv`).
  - 449 rechecks in a 0.3 km box (0.15 km for ours), 07:08:45-07:21:15Z, with 45 hits. The first pass was stopped at the 10-minute limit; it resumed and completed.
  - 44 stored/own room pages and 11 new band pages. The other 353 band listings carry their rating and review count from the 26-27 Dec reads (labelled).
  - **Booking.com and Vrbo: NOT CHECKED.** The proxy refuses Vrbo (HTTP 403). Cancellation policy: NOT CHECKED.
- **Price basis:**
  - Airbnb = search-card total / nights, after visible discounts, with cleaning **included**; taxes not shown separately.
  - PriceLabs room = `data/snapshots/2026-12-28/prices.csv` (room only, cleaning **excluded**; window 29 Dec-26 Feb). P20 27 Feb comes from `get_listing_prices` (28 Dec call).
- **Supported range:** from comp median x (1 + `quality_premium`) up to the comp median. It needs comp n of 3 or more, otherwise the band is used (labelled).
  - P20 uses the x0.85 judgement line: only 6 reviews. The tool's +0.118 is used only in `recommend`.
  - P04 uses -0.15: 1657's 4.33 (12), the listing that carried our prices until yesterday. The tool value on 1455 (4.69) is -0.056.
- **Market:** `get_listing_neighborhood_market`, 2BR, Nearby Listings (Airbnb). Active listings: P04 87 (27 Dec 89), P12 124 (124), P20 153 (153).
- **PriceLabs (read-only; 7 calls, each sent alone in its own message; all returned status 200):**
  1. `get_user_logs` (listing log for P04, P12 and P20, 27-28 Dec)
  2. `get_listing_neighborhood_market` P04
  3. `get_listing_neighborhood_market` P12
  4. `get_listing_neighborhood_market` P20
  5. `get_listing_prices` P20, 22-28 Feb
  6. `get_listing_date_overrides` P20, 28 Dec-28 Feb
  7. `get_listing_prices` P20, 23 Jan, `reason=true`
- **Data written:** `data/snapshots/2026-12-28/comps.csv`. Under `flock data/snapshots/2026-12-28/.comps.csv.lock` I appended **2,480 rows** (6,028 -> 8,508 lines; every row has 11 columns):
  - 795 comp rows (source `comp-east`). NOT RETURNED rows keep a blank price; P12 29297702 is excluded as placeholder-like.
  - 1,477 `east-refband` rows.
  - 175 `east-ours` rows.
  - 32 targeted P04 rows. They include **1657 NOT RETURNED on all 16 targeted stays**.
  - 1 Booking.com paid row for P20 22-28 Feb.
  - P20 rows carry ref `P20`, source `comp-east`.

## What changed since 27 Dec (this batch)
1. **P04: the synced Airbnb listing 1657 is gone** (HTTP 410; in none of 41 searches). See the headline above.
2. **1455 still sells over both booked P04 stays (day 59)** at the same totals as on 22-27 Dec. Table below.
3. **P20: new Booking.com booking, 22-28 Feb (6 n), made 27 Dec.** Room £1,047.20 (£174.53/n); commission £179.58. Analysis below.
4. **P20: three saves by Reyhan on 27 Dec** (listing log; one IP address on one login):
   - **20:01:02Z:** 16 Jan +25%, min 1.
   - **20:01:14Z:** 16 Jan **+50%**, min 1. This replaced the 20:01:02Z save.
   - **20:01:25Z:** 18-21 Feb min 3, with no price. That removes the -2% on those four nights (it was -2%, min 4).
   - Live in the override list (`get_listing_date_overrides`, updated_at 20:01:14Z / 20:01:25Z).
   - **The P20 push at 20:01:46Z (ctx wave b) had a save behind it:** it came 21 s after the last save. PriceLabs last refreshed P20 at 20:01:45Z.
5. **P20: PriceLabs has registered both new bookings.**
   - 17-21 Jan reads `Booked` in the 28 Dec `prices.csv`; on 27 Dec those nights were open at min 3.
   - 22-27 Feb reads `Booked`, booked_date 2026-12-27 (`get_listing_prices`).
   - next_30 53% -> 67% is the 5 sold nights of 17-21 Jan (+16.7 points) less the window roll (-3.3).
6. **P20: the engine raised every open night from 12 Jan by £7-20, with no price save behind it** (the only 27 Dec saves were 16 Jan and 18-21 Feb).
   - Examples: 22 Jan 222 -> 241, 23 Jan 226 -> 245, 26 Jan 199 -> 217, 7-17 Feb +£10 to +£17.
   - The `reason` call for 23 Jan shows **Occupancy Based Adjustment +0%** (uncustomized 266, then DSO -8% -> 245; seasonality -27%, demand +10%).
   - comp-west inferred an OBA of -10% before. So the rise fits the OBA cut being lifted once the bookings registered (inference; no 27 Dec `reason` call to compare).
7. **P04: no save** (0 log entries for 3562176 on 27-28 Dec). Engine moves were -£1 to -£3 on most nights, with 12 Jan +£7. **4-18 Jan: 11 of 12 open nights are under market P25** (27 Dec: 12 of 12), and 19-31 Jan 13 of 13.
8. **P12: no save** (0 log entries). The engine moved +£1 to +£3 on most January nights, 11 Jan +£21 (176 -> 197) and 26 Jan -£10. Reyhan's 27 Dec +15% min 1 night (£336) **passed unsold**: no new P12 booking in `reservations.csv`.
   - `occupancy_next_7` 71% -> 86% is the window roll: the 28 Dec-6 Jan Booking.com stay fills more of the window. It is not a sale.
9. **P04 `occupancy_next_30` 37% -> 33%** is the window roll: booked 28 Dec drops out, open 27 Jan enters. No P04 sale or cancellation.
10. **Comps: quiet, with two P04 cuts.**
    - P04 1577633201778145138 is -£10 to -£12 a night on 14 stays (e.g. 1-3 Jan 211.50 -> 200). 593405916827094880 is -£13 to -£17 on 3-11 Jan stays (e.g. 4-7 Jan 207 -> 192.33). So the P04 comp median fell £6-8 on 4-15 Jan stays (4-7 Jan 196.17 -> 187.83).
    - P20 3-6 Jan comps rose (27538942 +£41, 51380799 +£35, 789954794593691037 +£30, 6488364 +£19), but the median only moved 274.34 -> 276. 1516006875488990547 moved -£2 to +£7.
    - P12: 1120913156789373408 -£1 to -£3.
    - Ratings: no change on any stored comp except P15 1557062894259099964, 4.87 (15) -> 4.88 (16).
11. **Market (like-for-like with 27 Dec):**
    - P04 base 143/175/223/279 (27 Dec 143/175/220/277). 4-18 Jan 12.1% vs STLY 14.7%; 19-31 Jan 11.6% vs 12.3%; half term 12-20 Feb 16.5% vs 10.4%.
    - P12 base 163/206/242/300 (162/206/241/299). 6-18 Jan 21.4% vs 29.4%; 19-31 Jan 16.2% vs 22.2%; February 13.1% vs 12.7%.
    - P20 base 204/251/318/402 (unchanged). 3-7 Jan 25.4% vs STLY 22.3%; 16 Jan 16.2% vs 14.9%; 22-27 Jan 10.5% vs 12.7%; half term 15-19 Feb 8.9% vs 10.6%; 22-27 Feb 6.0% vs 7.7%.

## Priority 1: P04 Barking. The unsynced 1455 still sells booked nights (t-p04-doublebook, day 59)
Own nights, from Smoobu reservations and the 28 Dec `prices.csv`:
- **2 and 3 Jan are BOOKED** (Airbnb 27 Dec-4 Jan; guest in residence). 4 Jan is open (min 3).
- **15, 16 and 17 Jan are BOOKED** (Airbnb 15-18 Jan).

| Stay (adults 4) | Targeted 0.15 km search, 28 Dec (UTC), 1455 total | 27 Dec | 1657 (synced) | Overlap with booked nights |
|---|---|---|---|---|
| **2-4 Jan** (2 n) | **bookable, 06:56:45-06:56:46Z, £452 (£226/n), strike £511** | £452 | not returned | 2 and 3 Jan |
| **2-5 Jan** (3 n) | **bookable, 06:56:46-06:56:48Z, £600 (£200/n), strike £685** | £600 | not returned | 2 and 3 Jan |
| **3-5 Jan** (2 n) | **bookable, 06:56:48-06:56:49Z, £420 (£210/n), strike £473** | £420 | not returned | 3 Jan |
| 2-3 Jan / 3-4 Jan (1 n) | not returned, 06:56:49-06:56:51Z / 06:57:05-06:57:06Z | not returned | not returned | (min stay or closed, NOT VERIFIED) |
| **15-18 Jan** (3 n) | **bookable, 06:56:51-06:56:52Z, £544 (£181.33/n), strike £619** | £544 | not returned | **15, 16, 17 Jan** |
| 15-17 Jan (2 n) | bookable, 06:56:52-06:56:53Z, £403, strike £453 | £403 | not returned | 15, 16 Jan |
| 16-18 Jan (2 n) | bookable, 06:56:53-06:56:54Z, £405, strike £455 | £405 | not returned | 16, 17 Jan |
| 14-17 Jan (3 n) | bookable, 06:56:54-06:56:56Z, £543, strike £618 | £543 | not returned | 15, 16 Jan |
| 16-19 Jan (3 n) | bookable, 06:56:56-06:56:57Z, £544 (no strike today) | £544 | not returned | 16, 17 Jan |
| 17-20 Jan (3 n) | bookable, 06:56:57-06:56:59Z, £540, strike £614 | £540 | not returned | 17 Jan |
| 28-29 Dec, 29-31 Dec, 31 Dec-2 Jan, 1-3 Jan | not returned, 06:56:59-06:57:07Z | not returned | not returned | booked |
| 4-7 Jan (control, open) | 1455 £562, strike £640, 06:57:02-06:57:03Z | 1455 £562; **1657 £422** | **not returned (27 Dec £422)** | none |

- **Answer: yes on both, for the seventh day at identical totals.**
  - On 28 Dec at 06:56:45-06:56:49Z, 1455 was bookable on three stays covering the booked 2-3 Jan (£452 / £600 / £420).
  - At 06:56:51-06:56:59Z it was bookable on six stays covering the booked 15-17 Jan (£403-£544).
  - **The 2-4 Jan stay starts in 5 days.** 1455 still takes 2-night stays (2-4, 3-5, 15-17, 16-18 Jan; 19-21, 24-26, 26-28 and 27-29 Jan in the wide searches), which breaks `listing_facts.P04.min_stay_rule`.
- **Today the risk is wider.** With 1657 gone, 1455 is the only P04 Airbnb listing, and nothing links it to Smoobu. **Close 2-3 and 15-17 Jan on 1455 now.** Then decide on one of these:
  - (a) map 1455 to Smoobu 3562176 (it is now the listing with reviews and demand), or
  - (b) restore or relist the synced listing and unlist 1455.
  - Until then, every P04 night is exposed to a double booking between 1455 and Booking.com. That is t-p04-doublebook, raised to "today".

### P04 positioning (Smoobu 3562176 room and the 1455 card; 1657 not used)
- **Quality:** we use -0.15 (1657 had 4.33 from 12 reviews against a comp median of 4.83 from 30). 1455 has 4.69 (26): tool -0.056, review gap -4.
- **`recommend`** on the room + cleaning estimate (median stored-comp percentile **P40**, n 16 open stays):
  - 30 days, 33% vs 18%: **raise +10%** ("booked +15% vs market but priced at P40: under-priced").
  - 60 days, 17% vs 13%: **hold**.
- **Market:** 4-18 Jan 11 of 12 open nights under P25 (our median £122.5 vs P50 £160.0); 19-31 Jan 13 of 13 (£126 vs £161.7); February 0 of 26.

| Stay | Room avg (PriceLabs) | Est. all-in at 1.00 x Smoobu (+£142/stay) | 1455 card £/n | Comp median (n) [27 Dec] | Est. vs median, pctl | Supported room (-15% to median) | Market pctl |
|---|---|---|---|---|---|---|---|
| 4-7 Jan | 121.33 | 168.66 | 187.33 | 187.83 (4) [196.17] | -10.2%, P25 | 112-140 (inside, low half) | at or below P25 |
| 8-11 Jan (Fri-Mon) | 123.67 | 171.00 | 180.33 | 186.33 (7) [193.33] | -8.2%, P29 | 111-139 (inside) | at or below P25 |
| 12-15 Jan | 125.00 | 172.33 | 182.00 | 198.67 (4) [204.50] | -13.3%, P25 | 122-151 (bottom) | at or below P25 |
| 15-18 Jan | booked | | 181.33 (over booked nights) | 199.00 (3) | n/a | n/a | at or below P25 |
| 18-21 Jan | 123.67 | 171.00 | 180.67 | 161.67 (5) | +5.8%, P60 | 90-114 (above) | at or below P25 |
| 22-25 Jan (Fri-Mon) | 125.67 | 173.00 | 182.67 | 197.83 (4) [203.67] | -12.6%, P25 | 121-150 (bottom) | at or below P25 |
| 25-28 Jan | 124.00 | 171.33 | 197.67 | 185.33 (7) | -7.6%, P43 | 110-138 (inside) | at or below P25 |
| **27-29 Jan** (30 days out) | 128.00 | 199.00 | 225.50 | 198.50 (5) | +0.3%, P60 | 98-128 (top) | at or below P25 |
| 29 Jan-1 Feb (Fri-Mon) | 134.00 | 181.33 | 209.00 | 193.33 (7) | -6.2%, P43 | 117-146 (inside) | at or below P25 |
| 5-9 Feb | 144.00 | 179.50 | 205.25 | 188.50 (5) | -4.8%, P40 | 125-153 (inside) | P32 |
| 12-15 Feb (weekend before half term) | 148.33 (min 4: not bookable as 3 n) | 195.66 | 215.33 | 205.67 (4) | -4.9%, P25 | 127-158 (inside) | P35 |
| 16-20 Feb (half term) | 155.00 | 190.50 | 211.00 | 208.88 (2) THIN; band 229 (15) | -16.8% vs band | 159-194 (band; below) | P36 |

**P04 January / February calls, refreshed.**
- **On the room basis the case is weaker than yesterday's card basis, but it still points up.**
  - The 4-15 and 22-25 Jan stays sit at the bottom of their comp ranges (P25-P29).
  - 11 of 12 nights on 4-18 Jan and 13 of 13 on 19-31 Jan are under market P25.
  - `recommend` says raise +10% at 30 days.
  - The comp median also fell £6-8 on early-January stays, because two comps cut.
- **Reyhan's -10% on 4-31 Jan is still not supported** (a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012):
  - **4-14 Jan and 18 Jan: -10% -> 0%** as the minimum, on 12 open nights: £1,479 -> £1,644, **+£165** list.
  - +5% (yesterday's call; +£246) is kept as the upper step. It is conditional on P04 being sellable on Airbnb again, because no Airbnb listing currently shows these prices.
  - **19-31 Jan: -10% -> 0%** on 13 nights: £1,657 -> £1,841, **+£184**.
  - Upper bound at 33% booked: (£165 + £184) x 0.33 = **about £115** (estimate, list before channel layers).
  - **Hold 18-21 Jan and 27-29 Jan.** They are at or above the comp median on the 1.00x estimate.
- **February:** 1-17 Feb -5% -> -2%: £2,425 -> £2,502 (**+£77**). Half term 18-20 Feb -5% -> +5%: £501 -> £554 (**+£53**; -16.8% vs band, market 16.5% vs STLY 10.4%).
  - The 20 Dec min 4 is still not supported: 12-15 Feb cannot sell as a Fri-Mon.
- **1455's own prices** run +8% to +14% over the comp median on later-January stays (P60-P100 on 19-21, 24-29 Jan) and about level on 4-15 Jan. They are not ours to set until 1455 is mapped.

## Priority 2: P20 Waterford Court (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6, policy max 4)
### New Booking.com booking, 22-28 Feb (6 n), made 27 Dec: what it paid
This stay is **the week after Tower Hamlets half term** (15-19 Feb), not inside it.

| Basis (22-27 Feb nights) | Total | Paid £1,047.20 as share |
|---|---|---|
| PriceLabs `booked_price` (price at booking, 215/216/219/224/256/260; `get_listing_prices`) | £1,390 | **0.7534** |
| PriceLabs now (227/229/231/237/257/261; after the OBA lift) | £1,442 | 0.7262 |
| Uncustomized (no -2% DSO; 244/246/248/254/263/267) | £1,522 | 0.6880 |
| Booking.com Standard, estimate: ceil(booked_price x 1.15) = 248/249/252/258/295/299 | about £1,601 | about 0.654 |

- **Booking.com layers (policy: keep them):**
  - Paid / Standard (estimate) = 0.654. That fits **NR -10% x Mobile 10% x Genius 15% x the NR occupancy-pricing -5% step = 0.6541** (£1,601 x 0.6541 = £1,047.17). This is inference: the reservation breakdown is NOT CHECKED.
  - The stay is 6 nights, so no Weekly plan. It was 57 days out, so no Last Minute.
  - Under `channel_pricing.booking_stacked_promotions` this is explained.
- **Commission:** £179.58 = **exactly 15.0% of (room £1,047.20 + £150)**. That fits 15% charged on room plus a £150 cleaning fee (cleaning on this stay inferred, not read). It is not above 15%, so there is nothing to flag (t-cleaning-commission context).
- **PriceLabs-side cut on this stay:** the -2% Feb DSO (since 2 Dec), about £28 list. The OBA in force at booking time is NOT CHECKED. Today it reads +0%, and `booked_price` sits about 4-6% under today's price on 22-25 Feb, which fits an OBA cut that has since been lifted (inference).
- **Against comps, same stay 22-28 Feb, search party 4, searched 07:04:28-07:04:37Z:**
  - Comp median **£275.59 (n 12)**; band £260.17 (n 30); x0.85 line £234.25.
  - The guest paid room £174.53/n, about **£199.53/n with the inferred £150 cleaning**. That is **P8 / -27.6% vs the comp median** and 14.8% under the x0.85 line; vs the band, -23.3% (P20).
  - Room only: **below market P25** (22-27 Feb P25 £181.8 / P50 £214.0). Market occupancy 6.0% vs STLY 7.7%, 57 days out.
- **Read:**
  - Most of the gap is Booking.com's own stack (0.654 of Standard), which policy keeps.
  - The PriceLabs-side part is small: -2% DSO, plus an OBA at booking that is not measured.
  - On Booking.com, P20 sells this week at the bottom of its Airbnb comps. The comps' Booking.com prices are NOT CHECKED, so this is a cross-channel comparison (labelled).
  - Nothing new is proposed on Booking.com discounts. **The P20 February -2% DSO (a-reyhan-2011) stays unsupported:** remaining open nights 7-17 Feb, -2% -> 0%, about +£55 list (estimate).

### P20 January and the 16 Jan orphan
- **16 Jan (one-night orphan between the 8-16 and 17-22 Jan stays):**
  - Reyhan applied yesterday's **min 3 -> 1** (half of a-p20-dec-0212, row 11), but with **+50%** on the same save. The night now costs **£303 room** (uncustomized about £202), and the Airbnb card for 16-17 Jan is **£382** for 1 night (search 07:04:45-07:04:47Z). That is about 0.765 x £303 + £150 cleaning (inference).
  - Evidence: no stored comp is offered for 16-17 Jan. The band is 2 listings at a £249 median (THIN), so we sit at **P100 / +53.4%**. Market P80, 16.2% vs STLY 14.9%. Supported room (band, thin) is £168-198.
  - **The +50% is not supported.** It goes to Corentin as confirm or revert.
  - Recommended: **+50% -> -8%** to match its neighbours: £303 -> about £186, inside the range, card about £292. Keep min 1.
  - An orphan priced at +50% is unlikely to fill (t-gapfill-2012).
- **3-7 Jan: DSO -10% -> 0%** (+£116 list; £1,047 -> about £1,163). 3-6 Jan is card £212.67 vs comp median £276 (n 10): **-22.9%, P20**. The range starts at +10.3% (room 234-276). Same-id comps rose. Market 25.4% vs 22.3% STLY. Unchanged call.
- **22-27 Jan: weaker than yesterday after the engine lift.**
  - 22-25 Jan card £229.67 vs £255 (n 10): -9.9%, P50, **inside its range** (-5.6% to +11%). 25-28 Jan £237 vs £255: -7.1%, P50, inside.
  - Undoing the -8% stays inside the range, and `recommend` (30 days 67% vs 27%, 60 days 50% vs 18%, P50) says **raise +21.8%**. So I keep the calls:
    - 22-23 Jan -8% -> 0%: +£42.
    - 24-26 Jan -8% -> -4%: +£29.
    - 27 Jan -8% -> 0%: +£19.
- **28-31 Jan / 29-31 Jan: hold.** P50 / P80; the card is above the median on 29-31 Jan.
- **18-21 Feb:** Reyhan's 27 Dec min 4 -> 3 and -2% -> 0% **is supported.** 19-22 Feb card £274 vs £281 (n 11), -2.5%, P36, inside (-12.8% to +2.6%). Market half term 8.9% vs 10.6%. Record it.
- **Sizing (estimate):** £116 + £42 + £29 + £19 = **£206 list x 0.765 x 0.67 = about £106**. The 16 Jan revert is a cut (-£117 list) to make the night sellable.
- **Comp set:** 12 ids. Comp median rating 4.705 (20 reviews). Ours 5.0 (6): gap -14 reviews.
- **The 17-22 Jan booking (yesterday):** unchanged at **0.850 x Smoobu** (a-airbnb-rules), P20 / -18.6% vs comps (£203.74/n all-in vs £250.40, n 10).

## Priority 3: P12 Mile End (handback unconfirmed, day 25)
- **Still on Airbnb? Yes.** Listing 1414703602412646285, 4.27 (15), BOTTOM_10. It is bookable on 11 of 20 stays: 6 Jan onward except 23-29 Jan (min 3). 28 Dec-6 Jan is booked (Booking.com).
- Reyhan's 27 Dec +15% min 1 (£336) **passed unsold**. It is moot now; it stays in the confirm-or-revert list (a-reyhan-2712).
- **Quality:** `quality_premium(4.27, 4.80)` = **-0.15**. Comp median 4.80 from 25 reviews (gap -10).
- **`recommend`** (median stored-comp percentile **P33**, n 11):
  - 30 days, 30% vs 33%: **raise +5%**.
  - 60 days, 15% vs 24%: **fix-listing**.
- **Market:** 52 open nights 6 Jan-26 Feb = **£10,577** (27 Dec £10,348 to 25 Feb). All are above market P50.

| Stay | Card £/n | Room avg | Comp median (n), vs, pctl | Supported -> room | Market | Continuing evidence |
|---|---|---|---|---|---|---|
| **6-9 Jan** | 204.33 | 201.67 | 253.50 (4), **-19.4%, P0** | +5.5% to +24.1% -> 213-250 | P62 | Reyhan's -10% goes against the comps |
| 8-11 Jan (Fri-Mon) | 205.33 | 202.67 | 253.50 (4), -19.0%, P0 | +4.9% to +23.5% -> 213-250 | P63 | same |
| 10-13 Jan | 196.67 | 191.67 | 217.50 (6), -9.6%, P33 | -6% to +10.6% -> 180-212 (inside) | P60 | 11 Jan engine +£21 |
| 15-18 Jan | 201.67 | 198.00 | 225.00 (5), -10.4%, P20 | -5.2% to +11.6% -> 188-221 (inside) | P61 | inside |
| 18-21 Jan | 195.67 | 190.00 | 217.50 (6), -10.0%, P33 | -5.5% to +11.2% -> 180-211 (inside) | P60 | inside |
| 22-25 Jan | 201.67 | 198.00 | 225.00 (5), -10.4%, P20 | -5.2% to +11.6% -> 188-221 (inside) | P62 | inside |
| 27-29 Jan (30 days out) | not bookable (min 3) | 204.00 | 223.75 (4) | n/a | P66 | – |
| 29 Jan-1 Feb | 236.00 | 206.33 | 225.00 (5), +4.9%, P60 | -19% to -4.7% (above) | P65 | hold |
| 5-8 Feb | 239.00 | 209.67 | 253.50 (4), -5.7%, P50 | -9.8% to +6.1% (inside) | P63 | hold |
| 12-15 Feb | 246.33 | 218.00 | 282.00 (3), -12.6%, P33 | -2.7% to +14.5% -> 212-250 (inside) | P68 | hold |

- **Continuing case (a-p12-hold):**
  - **6-9 Jan -10% -> 0%** (+£90 list; £807 -> about £897).
  - **10-14 Jan -10% -> -5%** (+£52; £935 -> about £987). 0% also stays inside the range.
  - Hold from 15 Jan.
  - Conditional expected (estimate): (£90 + £52) x 0.765 x 0.30 = **about £33**.
- **Handback-aware view:** none of these nights is ours under policy, so nothing is proposed (a-p12-handback-0412, day 25: confirm the handback and close P12, or record that it continues).

## Numbers only: P01 (retired), P07, P09, P15
- **P01:** comp set retired.
- **P07 Woolwich** (blocked on purpose; 1BR band only). Band medians:
  - 28-29 Dec £241.50 (n 2); 29-31 Dec £220.75 (2); NYE £222 (1); 1-3 Jan £183.75 (4).
  - 19-21 Jan £176.50 (5); 21-24 / 22-25 Jan £169 (7); 23-25 Jan £179 (6); 24-26 Jan £174.25 (6); 25-27 Jan £179.75 (4); 26-28 Jan £174.25 (6); 27-29 Jan £176.50 (5).
- **P09 Greenwich** (handed back):
  - Comp medians: 19-21, 23-25, 25-27, 26-28 and 27-29 Jan £200.50 (n 1); 21-24 / 22-25 Jan £196.67 (3); 24-26 Jan £172 (2).
  - Ours 5.0 (5) vs comp median 4.545 (25.5): `quality_premium` +0.15. Ours is not returned (blocked).
- **P15 Devons Road** (second account):
  - Comp medians: 1-3 Jan £160 (1); 19-21 Jan £167.50 (5); 21-24 Jan £164.33 (6); 22-25 Jan £169 (6); 23-25 / 27-29 Jan £173.50 (5); 24-26 / 25-27 / 26-28 Jan £170.50 (5).
  - Comp median rating 4.84 (14).

## Summary per property
| Ref | Ours | Comp median range | Our pctl | Rating ours vs comp median | Reviews (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P20 | card 3-6 Jan 212.67; 22-25 Jan 229.67; 25-28 Jan 237; 29-31 Jan 295.50; 16-17 Jan 382 (1 n); **22-28 Feb Booking.com paid £174.53 room (about £199.53 all-in)** | 243.50-281 (n 5-12) | comps P20-P80 (median P50); 22-28 Feb paid P8; market P53-P80 | 5.0 vs 4.705 | 6 vs 20 (-14) | tool +0.118; x0.85 line | 67%/50% vs 27%/18% | raise +21.8% / raise +21.8% | **x0.85 line to median. 3-7 Jan -10% -> 0% (+£116); 16 Jan +50% -> -8% (confirm or revert; keep min 1); 22-23 Jan 0% (+£42); 24-26 Jan -4% (+£29); 27 Jan 0% (+£19); 18-21 Feb save supported; Feb -2% -> 0%** |
| P04 (3562176; Airbnb only via unsynced 1455) | est. all-in at 1.00x 168.66-199; 1455 card 180.33-225.50 | 161.67-205.67 (n 3-7) | est. P25-P60 (median P40); market: 24 of 25 open January nights under P25 | 1657 4.33 (gone); 1455 4.69 vs 4.83 | 1455 26 vs 30 (-4) | -0.15 used (1455 -0.056) | 33%/17% vs 18%/13% | raise +10% / hold | **-15% to 0% vs median. 4-14 + 18 Jan -10% -> 0% (+£165; +5% once Airbnb sells our prices again); 19-31 Jan 0% (+£184); 1-17 Feb -2% (+£77); 18-20 Feb +5% (+£53). First: close 1455 on 2-3 and 15-17 Jan and fix the Airbnb listing** |
| P12 | 6-9 Jan 204.33; 10-13 Jan 196.67; 15-18 Jan 201.67; 22-25 Jan 201.67; 12-15 Feb 246.33 | 217.50-282 (n 3-6) | comps P0-P60 (median P33); market P60-P68 | 4.27 vs 4.80 | 15 vs 25 (-10) | -0.15 | 30%/15% vs 33%/24% | raise +5% / fix-listing | **Handback-aware: nothing. Continuing: 6-9 Jan 0% (+£90); 10-14 Jan -5% (+£52); hold from 15 Jan** |
| P01 | retired | n/a | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired |
| P07 | blocked on purpose | band £169-241.50 | n/a | n/a | n/a | n/a | n/a | n/a | nothing (policy) |
| P09 | handed back | 172-200.50 (n 1-3) | n/a | 5.0 vs 4.545 | 5 vs 25.5 | +0.15 | n/a | n/a | nothing to sell |
| P15 | second account | 160-173.50 (n 1-6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 28 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 59), and wider.** 1455 is bookable over booked 2-3 Jan (06:56:45-06:56:49Z: £452 / £600 / £420) and booked 15-17 Jan (06:56:51-06:56:59Z: £403-£544). Totals are identical for a seventh day. **New: synced 1657 is HTTP 410 and in none of 41 searches**, so 1455 is the only P04 Airbnb listing and is unsynced. |
| **a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012** | No P04 save. Re-sized on the room basis: 4-14 + 18 Jan 0% (+£165; +5% +£246 conditional), 19-31 Jan +£184, Feb +£77 / +£53. |
| **a-p20-dec-0212 / a-reyhan-2312 / a-reyhan-1912** | Reyhan applied 16 Jan min 1 but at +50% (£303; card £382). Recommend +50% -> -8%. Other calls kept: 3-7 Jan +£116; 22-27 Jan +£90 (now inside the range after the engine lift). |
| **New: P20 18-21 Feb (Reyhan 27 Dec 20:01:25Z)** | min 4 -> 3 and -2% removed: supported (P36, inside the range). Record it. |
| **a-reyhan-2011 (P20 Feb -2%)** | The 22-28 Feb booking sold with the -2% DSO (about £28 list). Remaining 7-17 Feb -2% -> 0% (about +£55). |
| **a-airbnb-rules** | No new Airbnb booking in this batch. The P20 17-22 Jan 0.850 is carried. |
| **a-p12-handback-0412 / a-p12-hold / a-reyhan-2712** | Day 25. 27 Dec +15% night unsold (moot). Continuing: +£90 / +£52. |
| **t-pl-push-1811 / PriceLabs auditor (batch)** | The P20 20:01:46Z push had a save behind it (21 s). P04 06:32:59Z: no P04 save. P12 08:10:36Z (27 Dec): no P12 save in the log. PriceLabs registered P20 17-21 Jan and 22-27 Feb. |
| **t-comps** | No comp replaced; 43 of 43 comp pages live. Our own P04 1657 is gone (HTTP 410). |

## Comp tables
Airbnb all-in £/night including cleaning, checked 2026-12-28 06:57:17-07:21:15Z.
- "(x)" = the same comp and stay on 27 Dec where it differs by more than £1. `*` = found by the 0.3 km recheck (0.15 km for ours). "–" = not returned (booked, unavailable or min stay).
- Differentiators are carried from listing-page reads (25 Oct-27 Dec). Superhost, rating, reviews and capacity were read today.
- Full source per row (platform, URL, stay dates, search party, displayed total, cleaning included, check time): `data/snapshots/2026-12-28/comps.csv`. Cancellation policy: NOT CHECKED.
- **P04: the synced 1657859794156786222 was not returned on any stay** (its page is HTTP 410). Its row is omitted. Our P04 rows are the unsynced 1455 card and the PriceLabs room.

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 3 Jan-6 Jan | 5 Jan-7 Jan | 16 Jan-17 Jan | 17 Jan-22 Jan | 22 Jan-25 Jan | 25 Jan-28 Jan | 27 Jan-29 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 12 Feb-15 Feb | 15 Feb-18 Feb | 19 Feb-22 Feb | 22 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Superhost/Guest fav | 286 (281) | – | – | 277.8 | 281 | 281 | – | 281 | – | 281 | 281 | 281* | 277 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.34 | 4 | 4.88 (24) | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec (held); Guest fav | – | 243.5 | – | 215 | 227.67 | 227.67 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 227.67 | 221.33 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking; - | 325 (294.67) | 304.5 | – | 286.6 | 294.67 | 294.67 | 304.5 | – | – | – | 349.67 | 349.67 | 376 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | Lift; 2 bath; - | 266 (267.67) | – | – | – | – | – | – | – | – | 304.33 | 291.33 | 298.33 | 290.33 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath; - | 424 (382.67) | – | – | 378.6 | 382.67 | 382.67 | – | 382.67* | – | 382.67 | 382.67 | 382.67 | 419* |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.55 | 4 | 4.41 (17) | Paid parking; - | – | 247 | – | 211.2 | 227 | 227 | 247 | 227 | 247 | 276.33 | 261.67 | 276.33 | 274.17 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony; - | 368.67 (333.33) | – | – | 327.8 | 333.33 | 333.33* | – | 333.33* | – | 333.33 | 333.33 | 333.33 | 361.83 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | Lift/paid parking/balcony; - | 219.33 (200.33) | – | – | – | – | – | – | – | – | 220.33 (218.67) | 202.33 | 217 | 228.67 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | Lift/Thames view; Superhost; free cancellation; Superhost | 174.67 | 188 | – | 164 | 176.67 (178.33) | 176 (172) | 189 | – | – | 185.33 (178.67) | 178.33 (169.67) | 190 | 177.17 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.27 | 5 | 4.58 (78) | Parking (title); kept since 23 Dec; - | 205.67 (209) | 216.5 | – | 190.8 | 210.33 | 222 | 226 | 241.67* | 255.5 | 237.33 | 218 | – | 223.67* |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Superhost/Guest fav | 298.33 | 310* | – | 279* | 315 | 290 | 310* | 306.67 | 335 | 315 | 290 | 315 | 278.33 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.58 | 4 | 4.33 (21) | Lift/balcony/paid parking; - | 238 | 240.5 | – | 223 | 229 | 229 | 231.5 | 229 | 231.5 | 229 | 229 | 229 | 221.5 |
| **Ours 1791529331262420081** card | | | | | 212.67 | 232.5 | 382 | – | 229.67 | 237 | – | 265.33 | 295.5 | – | – | 274 | – |
| Room (PriceLabs), avg/n | | | | | 212.33 | 205.5 | 303 | 225.2 | 234.67 | 218.67 | 222 | 239 | 245 | 248 | 233.67 | 248.67 | 240.33 |
| PriceLabs market pctl (room) | | | | | P53 | P53 | P80 | P61 | P63 | P56 | P58 | P63 | P63 | P63 | P58 | P62 | P59 |
| **Comp median (n)** [27 Dec] | | | | | **276** (10) [274.34] | **243.5** (7) [243.5] | **–** (0) [–] | **250.4** (10) [250.4] | **255** (10) [255] | **255** (10) [255] | **243.5** (7) [–] | **261.33** (8) [241.67] | **247** (5) [245.25] | **276.33** (11) [276.33] | **271.34** (12) [271.34] | **281** (11) [–] | **275.59** (12) [–] |
| Band median (n) | | | | | 238.67 (32) | 255.5 (22) | 249 (2) | 223 (35) | 242.17 (30) | 252 (30) | 247 (17) | 245.17 (22) | 255.5 (15) | 253.83 (30) | 277.5 (36) | 281.67 (29) | 260.17 (30) |

#### P04

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 2 Jan-4 Jan | 4 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 22 Jan-25 Jan | 25 Jan-28 Jan | 27 Jan-29 Jan | 29 Jan-1 Feb | 5 Feb-9 Feb | 12 Feb-15 Feb | 16 Feb-20 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | 261* | 261 | 261* | 261 | 261 | 261 | – | 261 | 256.25* | 260 | 256.25 |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (13) | added 21 Dec (replaced 985683261536682900); differentiators NOT READ; - | – | 113 | 119.67 | 111.33 | 115.67 | 110.33 | 115.67 | 111 | 121.5 | 118 | 112.25 | 121.67 | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (34) | Free parking; Superhost/Guest fav | – | – | 124.33 (121.33) | – | – | 147 (143.67) | – | 145 (140.33) | – | 153 (149.67) | – | – | 161.5 |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.74 (43) | Free parking; Superhost | 200 (211.5) | 198.33 (210) | 198.33 (210) | 198.33 (210) | – | – | 196.67 (208.33) | 196.67 (208.33) | 198.5 | 196.67 (208.33) | 188.5 | 212.33 | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | – | 192.33 (207) | 186.33 (199) | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | – |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (32) | Parking (in name); - | – | – | 184 | – | – | 161.67 | – | 167 | 174 | 172.67 | 168.5 | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.9 (21) | Free street parking; Superhost/Guest fav | 208 (214.5) | 183.33 (185.33) | 193.33 | – | – | – | – | 185.33 | 202 | 193.33 | – | – | – |
| **Ours 1455876748739910219** card | | | | | 226 | 187.33 | 180.33 | 182 | 181.33 | 180.67 | 182.67* | 197.67 | 225.5 | 209 | 205.25 | 215.33 | 211 |
| Room (PriceLabs), avg/n | | | | | 132.5 | 121.33 | 123.67 | 125 | 126 | 123.67 | 125.67 | 124 | 128 | 134 | 144 | 148.33 | 155 |
| PriceLabs market pctl (room) | | | | | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P32 | P35 | P36 |
| Comp median (n) [27 Dec] | | | | | **204** (2) [213] | **187.83** (4) [196.17] | **186.33** (7) [193.33] | **198.67** (4) [204.5] | **199** (3) [199] | **161.67** (5) [161.67] | **197.83** (4) [203.67] | **185.33** (7) [185.33] | **198.5** (5) [–] | **193.33** (7) [193.33] | **188.5** (5) [188.5] | **205.67** (4) [205.67] | **208.88** (2) [256.25] |
| Band median (n) | | | | | 197.5 (7) | 192.33 (15) | 182.33 (16) | 199 (15) | 197.83 (12) | 196.67 (15) | 196.67 (13) | 196.67 (18) | 198.75 (16) | 196.67 (17) | 188.5 (17) | 205.67 (12) | 229 (15) |

#### P12

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 28 Dec-29 Dec | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 22 Jan-25 Jan | 27 Jan-29 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb | 12 Feb-15 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | – | 225 | 225 | 225 | 225 | 225 | 225 | 237.5 | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | – | 283.33 | 293.33* | 280 | 293.33* | 276.67 | 293.33 | – | 293.33 | 358.67 | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.87 (82) | none listed; Superhost | – | – | – | 146.33 (147.67) | 159.67 (162.33) | 151.33 | – | – | 146.67 | 160.33 | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.8 (25) | none listed; Superhost | – | 210 | 210 | 210 | 210 | 210 | 210 | 210 | 218.33 | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | – | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - | – | 282 | 282 | 282 | 282 | 282* | 282 | 282 | 282 | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | – | – | 185.67 | – | 185.67 | 199.67 | 195.5 | – | – | – |
| **Ours 1414703602412646285** card | | | | | – | 204.33 | 205.33 | 196.67 | 201.67 | 195.67* | 201.67 | – | 236 | 239 | 246.33* |
| Room (PriceLabs), avg/n | | | | | – | 201.67 | 202.67 | 191.67 | 198 | 190 | 198 | 204 | 206.33 | 209.67 | 218 |
| PriceLabs market pctl (room) | | | | | – | P62 | P63 | P60 | P61 | P60 | P62 | P66 | P65 | P63 | P68 |
| **Comp median (n)** [27 Dec] | | | | | **–** (0) [–] | **253.5** (4) [253.5] | **253.5** (4) [253.5] | **217.5** (6) [217.5] | **225** (5) [225] | **217.5** (6) [217.5] | **225** (5) [225] | **223.75** (4) [–] | **225** (5) [225] | **253.5** (4) [253.5] | **282** (3) [282] |
| Band median (n) | | | | | 318.5 (2) | 221 (21) | 219.5 (18) | 200.33 (25) | 215.67 (21) | 210 (23) | 219.67 (22) | 203.25 (20) | 217 (24) | 236.33 (23) | 243.33 (19) |

#### P09

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 24 Jan-26 Jan | 27 Jan-29 Jan |
|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | 131.67 | 131.67 | 143.5* | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | 200.5 | 196.67* | 196.67* | 200.5 | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.29 (24) | none listed; - | – | – | – | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | 242.67* | 242.67* | – | – |
| **Ours 1681417771483132994** card | | | | | – | – | – | – | – |
| Room (PriceLabs), avg/n | | | | | 145.5 | 146.67 | 139.67 | 126.5 | 140 |
| PriceLabs market pctl (room) | | | | | – | – | – | – | – |
| **Comp median (n)** [27 Dec] | | | | | **200.5** (1) [200.5] | **196.67** (3) [196.67] | **196.67** (3) [196.67] | **172** (2) [172] | **200.5** (1) [–] |
| Band median (n) | | | | | 180.75 (12) | 138.33 (15) | 142.17 (16) | 182 (12) | 187 (11) |

#### P15

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 1 Jan-3 Jan | 19 Jan-21 Jan | 22 Jan-25 Jan | 24 Jan-26 Jan | 27 Jan-29 Jan |
|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - | – | 170.5 | 176.33* | 170.5* | 190 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; Superhost/Guest fav | – | – | 172.33 | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.88 (16) | Paid parking; Superhost | 160 | 135 | 151.67* | 135* | 135 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | – | 167.5 | 165.67 | 173.5 | 173.5 |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (26) | Free parking; Guest fav | – | 181 | 181 | 181 | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | 122.5 | 116.67 | 124 | 122.5 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – |
| **Comp median (n)** [27 Dec] | | | | | **160** (1) [160] | **167.5** (5) [167.5] | **169** (6) [169] | **170.5** (5) [170.5] | **173.5** (5) [–] |
| Band median (n) | | | | | 160 (3) | 135 (13) | 169 (8) | 143 (10) | 135 (11) |

Data gaps:
- **P04 1657:** why, when and by whom it was removed is NOT CHECKED (no Airbnb host or Smoobu channel view). Whether the 27 Dec-4 Jan and 15-18 Jan Airbnb reservations are intact on Airbnb is NOT CHECKED (Smoobu still lists both as confirmed). That PriceLabs prices reach no Airbnb listing is inference.
- **P04 positioning** uses an estimate: room + £142 cleaning at 1.00 x Smoobu. The Airbnb layers on a synced P04 card cannot be measured today. Percentiles are not like-for-like with 27 Dec.
- **1455:** only the searched stays were tested. Whether the 1-night misses are min stay or closed is NOT VERIFIED.
- **P20 22-28 Feb booking:**
  - The Booking.com breakdown (which plans and promotions stacked), the cleaning fee on this stay and the booking time are NOT CHECKED. The 0.6541 stack and the £150 cleaning are inferences from exact matches.
  - The OBA at booking time is NOT CHECKED.
  - The comps' Booking.com prices are NOT CHECKED: the paid-vs-comps check compares Booking.com paid with Airbnb cards.
- **P20 engine lift (+£7-20 from 12 Jan):** OBA +0% today is from one `reason` call (23 Jan). That it was about -10% before is comp-west's inference.
- **Booking.com and Vrbo: NOT CHECKED for all refs** (no bot-check bypass; the proxy refuses Vrbo with HTTP 403).
- **Sized deltas** use price / (1 + current %) x (1 + new %) on today's PriceLabs prices, before channel layers. Estimates.
- **Thin samples:** P04 1-5 Jan comp n 1-3 and 16-20 Feb n 2 (band used); P20 16-17 Jan band n 2 and 29 Dec-3 Jan comp n 1; P12 tonight band n 2; P09 and P15 n 0-6; P07 band only.
- **Band ratings:** 353 of 364 band listings carry their rating and review count from the 26-27 Dec reads.
- **Differentiators and cancellation policy:** NOT CHECKED today (carried). P04 comp 1561622457725657732 differentiators have never been read.
- **Recheck run:** the first pass was stopped at the 10-minute background limit; it resumed and completed (449 of 449).
- **Market percentiles for P07, P09 and P15:** NOT CHECKED.

```json
{"findings":[
{"ref":"P04","severity":"critical","finding":"Synced P04 Airbnb listing 1657859794156786222 is gone: room page HTTP 410 at 07:04:31Z, 07:05:06Z and 07:05:10Z on 28 Dec (HTTP 200, 4.33 (12) on 27 Dec); returned in 0 of 25 wide P04 searches (06:57:17-06:59:38Z) and 0 of 16 targeted 0.15 km searches (06:56:45-06:57:07Z), including open 4-7 Jan where it showed £422 on 27 Dec. The unsynced 1455876748739910219 is now the only live P04 Airbnb listing, so every open P04 night is exposed to a 1455 vs Booking.com double booking","source":"Airbnb public room page and search, 28 Dec; comps.csv east-ours TARGETED rows"},
{"ref":"P04","severity":"critical","finding":"Day 59: unsynced 1455 still bookable over booked 2-3 Jan (2-4 Jan £452 06:56:45Z, 2-5 Jan £600 06:56:46Z, 3-5 Jan £420 06:56:48Z) and booked 15-17 Jan (15-18 Jan £544 06:56:51Z plus 5 more stays £403-£544 to 06:56:59Z); identical totals for a seventh day; 2-night stays still accepted; the 2-4 Jan stay starts in 5 days","source":"Airbnb search 0.15 km box, 28 Dec; Smoobu reservations.csv"},
{"ref":"P20","severity":"high","finding":"Reyhan saved 16 Jan +50% min 1 (27 Dec 20:01:14Z, after a +25% at 20:01:02Z): orphan night now £303 room, Airbnb card £382 for 1 n vs band £249 (n 2, P100), market P80; min 1 is the supported half, +50% is not: confirm or revert, recommend -8% (about £186)","source":"get_user_logs; get_listing_date_overrides; prices.csv 28 Dec; Airbnb search 07:04:45Z"},
{"ref":"P20","severity":"high","finding":"New Booking.com 22-28 Feb (made 27 Dec, the week after Tower Hamlets half term) paid £1,047.20 = 0.7534 of PriceLabs booked_price £1,390 and about 0.654 of Standard (ceil x1.15, estimate), fitting NR x Mobile x Genius 15% x NR occupancy -5% (0.6541, inference; Booking.com layers kept per policy); commission £179.58 = exactly 15% of room + £150; room £174.53/n below market P25 (£181.8); about £199.53/n all-in = P8 / -27.6% vs comp median £275.59 (n 12); PriceLabs-side -2% Feb DSO about £28","source":"reservations.csv 28 Dec; get_listing_prices 22-28 Feb; comps.csv P20 22 Feb rows; neighbourhood market"},
{"ref":"P20","severity":"medium","finding":"PriceLabs registered 17-21 Jan and 22-27 Feb; engine lifted every open night from 12 Jan by £7-20 with no price save (OBA +0% in the 23 Jan reason call), putting 22-28 Jan inside the comp range at P50; calls kept: 3-7 Jan -10% -> 0% (+£116, P20 / -22.9%), 22-23 Jan 0% (+£42), 24-26 Jan -4% (+£29), 27 Jan 0% (+£19); Reyhan's 18-21 Feb min 3 / -2% removed is supported (P36)","source":"prices.csv 27 vs 28 Dec; get_listing_prices reason 23 Jan; comps.csv"},
{"ref":"P04","severity":"high","finding":"No P04 save; Reyhan's -10% on 4-31 Jan still not supported: 11 of 12 open 4-18 Jan nights and 13 of 13 on 19-31 Jan under market P25; room-basis estimate P25-P29 on 4-15 and 22-25 Jan; recommend raise +10% at 30 days; 4-14 + 18 Jan -> 0% (+£165; +5% conditional on Airbnb selling our prices), 19-31 Jan -> 0% (+£184), 1-17 Feb -2% (+£77), 18-20 Feb +5% (+£53)","source":"prices.csv 28 Dec; get_listing_neighborhood_market P04; comps.csv"},
{"ref":"P12","severity":"high","finding":"Handback day 25: still on Airbnb, bookable on 11 of 20 stays; Reyhan's 27 Dec +15% night passed unsold; continuing case 6-9 Jan -10% -> 0% (+£90, P0 / -19.4%), 10-14 Jan -> -5% (+£52); 52 open nights £10,577","source":"Airbnb search 28 Dec; prices.csv; reservations.csv"}
],
"gaps":["Why/when 1657 was removed and whether its two Airbnb reservations are intact: NOT CHECKED","P04 room-basis positioning is an estimate (1.00 x Smoobu + £142)","P20 22-28 Feb Booking.com breakdown, cleaning and OBA at booking: NOT CHECKED (inferred)","Booking.com and Vrbo: NOT CHECKED all refs","Differentiators and cancellation policy carried, not re-read"]}
```
