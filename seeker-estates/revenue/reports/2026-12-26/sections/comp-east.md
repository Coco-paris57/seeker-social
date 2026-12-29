# Competitor positioning: EAST batch (D = 2026-12-26, Saturday, Boxing Day)

Batch: P04 (plus 1455, its unsynced Airbnb copy) and P12, with numbers only for P07, P09 and P15.
- **P01:** comp set retired (P01 left management, last night 20 Dec). No P01 search and no P01 row.
- **Not priced here:** Scott Ellis Gardens and Eagle Wharf 13/19 (comp-central covers them).
- **P07** is blocked on purpose (policy). **P09** is handed back. **P15** has no listing in this account (t-unmapped). Numbers only; nothing proposed.
- **P12:** `handbacks.P12` (last night 13 Dec) still stands, but Airbnb still sells P12 (a-p12-handback-0412, **day 23**). **Reyhan saved two more P12 overrides on 25 Dec** (below). P12 is shown two ways: handback-aware (nothing proposed) and continuing.

**Method (same as 25 Dec)**
- **Comp ids:** the stored set, unchanged. **No comp replaced today.** All 31 stored and own room pages are live (read 07:05:53-07:06:38Z).
  - Unpriced, and not replaced because we have no inventory there: P09 49956451 and 52679401 (0 of 11 stays, sixth day), and now also P09 1501211872839579235 (0 of 11). P15 1528442618668335413 (0 of 11).
- **Stays** (the same for comps and for ours; `date` in `comps.csv` = check-in):
  - Core, every ref: tonight 26-27 Dec; this weekend 26-28 Dec; midweek Tue-Thu 29-31 Dec; NYE 31 Dec-2 Jan; next Fri-Sun 1-3 Jan; 19-21, 21-24, 22-25, 23-25 and 24-26 Jan (for day-over-day comparison); **30 days out 25-27 Jan (new)**.
  - January weekends 8-11, 15-18 and 29 Jan-1 Feb (22-25 Jan is in the core list). Half-term weekend 12-15 Feb.
  - P04 extras: 2-4, 2-5 and 3-5 Jan (the 1455 checks); 4-7, 12-15, 18-21 and 25-28 Jan; 5-9 and 16-20 Feb.
  - P12 extras: 6-9, 10-13 and 18-21 Jan; 5-8 Feb. Dropped because they are now in the past: 25-26, 25-27 and 25-28 Dec.
- **Access (public Airbnb pages only, 0 failures):**
  - 14 targeted 1455/1657 searches in a 0.15 km box, 06:57:30-06:57:51Z.
  - 76 wide map searches, paginated to the end, 06:57:58-07:05:21Z.
  - 306 rechecks in a 0.3 km box (0.15 km for our own listings), 07:06:42-07:14:03Z, with 31 hits.
  - 289 listing pages (31 stored or ours, 258 band), 07:05:53-07:13:15Z.
  - **Booking.com and Vrbo: NOT CHECKED.** No bot-check bypass was tried, and the proxy refuses Vrbo (www.vrbo.com HTTP 403). Cancellation policy: NOT CHECKED.
- **Price basis:**
  - Airbnb = search-card total / nights, after visible discounts, with cleaning and the Airbnb fee **included**; taxes are not shown separately.
  - PriceLabs room = `prices.csv` of 26 Dec (room only, cleaning **excluded**; window 27 Dec-24 Feb). The P12 night of 26 Dec comes from `get_listing_prices` (£259, min 2).
  - Band = every Airbnb listing in the same searches with the same bedrooms, 10+ reviews, inside the radius.
- **Supported range:** from comp median x (1 + `quality_premium`) up to the comp median, converted to a room price with that stay's card/room ratio. It needs comp n of 3 or more; otherwise the band median is used (labelled).
- **Market:** `get_listing_neighborhood_market`, 2BR category (Nearby Listings, Airbnb). P04 89 active listings (25 Dec 92), P12 125 (126). Same tool and series as 24 and 25 Dec, so day-over-day market figures are like-for-like.
- **PriceLabs (read-only; 6 calls, each sent alone in its own message; all returned status 200):**
  1. `get_listing_neighborhood_market` P04
  2. `get_listing_neighborhood_market` P12
  3. `get_listing_date_overrides` P04 (26 Dec-24 Feb)
  4. `get_listing_date_overrides` P12 (same window)
  5. `get_user_logs` (listing log, P04 + P12, 25-26 Dec)
  6. `get_listing_prices` P12, 26-28 Dec
- **Data written:** `data/snapshots/2026-12-26/comps.csv`. Other agents had already written 5,616 lines (header identical). Under `flock data/snapshots/2026-12-26/.comps.csv.lock` I appended **1,368 rows**, giving 6,985 lines, all with 11 columns:
  - 444 `comp-east`: every stored comp x stay; NOT RETURNED rows are kept with a blank price; 29297702 is excluded as placeholder-like (over £1,000/n).
  - 759 `east-refband`.
  - 165 `east-ours`: Airbnb cards incl. 1455, PriceLabs room rows, and 28 targeted-check rows.

## What changed since 25 Dec (this batch)
1. **PriceLabs now holds the P04 15-18 Jan booking.** `prices.csv` of 26 Dec shows 15 Jan "Booked (Check-In)" and 16-17 Jan "Booked" (25 Dec: all three open). This fits the P04 push of 26 Dec 06:45:20Z (ctx; P04 `last_refreshed_at` itself NOT CHECKED today). `occupancy_next_30` 37% -> **40%**: 12 of 30 nights, booking included (yesterday's 47% inference counted 25 Dec in its window). Answer for the PriceLabs auditor: **yes, registered** (a-tidy item can close on this point).
2. **1455 still sells over both booked stays, day 57, at the same totals as on 22-25 Dec** (table below).
3. **P12: two new saves by Reyhan on 25 Dec** (listing log; one IP address on one login, the same as on 24 Dec):
   - **12:25:30Z:** 25-27 Dec **-10%, min 2** (replaces the 24 Dec -20% min 3 on 25 Dec). Room 27 Dec £281 -> **£262**; tonight 26 Dec **£259** (min 2, open, unsold).
   - **12:25:38Z:** 10-14 Jan -5% -> **-10%, min 2**. Room 10-14 Jan £922 -> **£881** (-£41 on 5 nights; every night -£7 to -£9).
   - The P12 push of 25 Dec 12:26:01Z (wave b) came **23 s after the 12:25:38Z save**. So that wave had a save behind it for P12 (for the PriceLabs auditor).
   - Engine moves with no save: 9 Jan 181 -> 200 (+£19), 24 Jan 201 -> 192 (-£9), 23 Feb 212 -> 200 (min 4 -> 3). Cause NOT CHECKED (no `reason` call).
4. **P04: no save.** `get_user_logs` has 0 entries for 3562176 on 25-26 Dec, and the overrides are identical (latest edit 20 Dec 11:22:09Z). The P04 push of 26 Dec 06:45:20Z has no P04 save behind it.
   - Engine moves with no save: **4-8 Jan -£7 to -£10** (141/139/138/138/138 -> 131/130/130/131/129); **9-10 Jan +£13** (117/118 -> 130/131); **24-25 Jan -£10 / -£9**; 23 Feb -£26; Feb mostly -£1 to -£4. Cause NOT CHECKED.
5. **Comps (a quiet day):**
   - **P04:** 1733027244747346716 raised 18-21 Jan, 25-28 Jan and 29 Jan-1 Feb by £5-7/n, and is no longer returned on 2-4 Jan. 1387112821878102742 raised 24-26 Jan £170.50 -> £178.50. The other five unchanged (±£1).
   - **P12:** 1120913156789373408 +£3 (18-21 Jan, 29 Jan-1 Feb). 1383544079404594066 is now returned on 23-25 Jan (£282). Others unchanged.
   - **P15:** 1617544963466664181 24-26 Jan £190 -> £170.50; 1444741453093610023 -£2 to -£6.
   - Ratings and review counts: no change on any of the 31 pages. The Guest-favourite flag read off 1387112821878102742 and on 1601606251010507286 (page flag, could be noise; NOT VERIFIED).
6. **Market (like-for-like with 25 Dec):**
   - Base summary: P04 2BR 143/175/220/277 (25 Dec 143/174/217/273). P12 2BR 162/205/241/299 (161/205/240/300).
   - P04: 4-18 Jan occupancy **11.0% vs STLY 14.3%** (10.4% vs 13.5%); 19-31 Jan **10.4% vs 12.0%** (8.8% vs 12.0%; gap narrowed from 3.2 to 1.6 points); half term 12-20 Feb **15.3% vs 10.1%**. P25 rose £2-6 on January nights (4-18 Jan avg 129.7 -> 134.3; 19-31 Jan 128.4 -> 134.6).
   - P12: 26-27 Dec 56.8% vs STLY 76.0%; 6-18 Jan 18.4% vs 28.9% (16.7%); 19-31 Jan 15.1% vs 21.7%; February 12.8% vs 12.7%. P50 flat (±£2).
7. **Sales:** no new P04 or P12 booking and no cancellation (Smoobu reservations 25 -> 26 Dec). P12 `occupancy_next_7` 43% -> 57% is **window roll** (the 28 Dec-6 Jan stay enters the window), not a sale. P04 next_30 37% -> 40% is the calendar catching up (item 1), not a sale.
8. **Tonight (26 Dec):** P04 is booked (24-27 Dec stay). P12 is open at £259 with min 2: not returned for 26-27 Dec (a 1-night stay is blocked by min 2); the 26-28 Dec stay is on sale at £284/n (card).

## Priority 1: P04 Barking (in management)
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). 1657 has 4.33 from 12 reviews; the comp median is 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **`recommend`** (median stored-comp percentile **P25**, n 10):
  - 30 days, PriceLabs 40% vs 20%: **raise +10%** ("booked +20% vs market but priced at P25: under-priced").
  - 60 days, 20% vs 13%: **raise +5%** ("in line with market but priced below what quality supports (P25)").
- **Booked:** 24 Dec-4 Jan and 15-18 Jan.
- **60-day market position** (room vs the 2BR series, PriceLabs-open nights):
  - 4-18 Jan: **10 of 12 open nights under P25** (our median £129.50 vs P50 £156.10).
  - 19-31 Jan: **12 of 13 under P25** (25 Dec: 4 of 13; our nights fell while P25 rose). Our median £130 vs P50 £162.50.
  - 1-24 Feb: 0 of 24 (our median £142 vs P50 £165.05).

| Stay | 1657 card £/n (25 Dec) | Room avg | Comp median (n), ours vs, pctl | Band median (n) | Supported -> room | Market pctl |
|---|---|---|---|---|---|---|
| **1-3 Jan** (next Fri-Sun) | booked | 150.50 | 211.50 (1) | 187.5 (3) | n/a | P29 |
| 4-7 Jan | 147.33 (154) | 130.33 | 196.17 (4), -24.9%, P25 | 205.33 (14) | **+13% to +33%** -> 148-174 | P25 |
| **8-11 Jan** (Fri-Mon) | 147.00 (142.67) | 130.00 | 193.33 (7), -24.0%, P29 | 197.83 (16) | **+12% to +32%** -> 145-171 | at or below P25 |
| 12-15 Jan | 140.67 (141.33) | 122.00 | 204.50 (4), -31.2%, P25 | 199 (15) | **+24% to +45%** -> 151-177 | at or below P25 |
| **15-18 Jan** (Fri-Mon) | **SOLD** (24 Dec card 142.00) | 124.33 (now Booked in PriceLabs) | 199.00 (3); sold at -28.6%, P33 | 197.83 (12) | n/a | at or below P25 |
| 18-21 Jan | 142.00 (142.67) | 123.33 | 161.67 (5), -12.2%, P20 | 187.67 (14) | -3% to +14% -> 119-140 (inside) | at or below P25 |
| 21-24 Jan | 145.00 (152) | 127.67 | 199.00 (3), -27.1%, P33 | 200.5 (12) | **+17% to +37%** -> 149-175 | at or below P25 |
| **22-25 Jan** (Fri-Mon) | 150.00 (159.33) | 126.67 | 203.67 (4), -26.4%, P25 | 206.5 (14) | **+15% to +36%** -> 146-172 | at or below P25 |
| 24-26 / **25-27 Jan** (30 days out) | not bookable (min 3) | 123.50 / 127.50 | 199.00 (5) / 199.00 (5) | 210 (15) / 208.5 (16) | n/a | at or below P25 |
| 25-28 Jan | 163.67 (166.33) | 129.00 | 185.33 (7), -11.7%, P43 | 197.17 (16) | -4% to +13% -> 124-146 (inside) | at or below P25 |
| **29 Jan-1 Feb** (Fri-Mon) | 167.67 (168.33) | 133.67 | 193.33 (7), -13.3%, P29 | 197.83 (18) | -2% to +15% -> 131-154 (inside, low end) | at or below P25 |
| 5-9 Feb (4 n) | 165.25 (166) | 144.00 | 188.50 (5), -12.3%, P20 | 189.25 (14) | -3% to +14% -> 140-164 (inside, low end) | P32 |
| **12-15 Feb** (half-term weekend) | not bookable (min 4) | 148.67 | 205.67 (4) | 222.67 (12) | n/a | P34 |
| **16-20 Feb** (4 n, half term) | 175.00 (177.75) | 155.00 | 256.25 (1) THIN | 229 (13), -23.6%, P23 | **+11% to +31%** (band) -> 172-203 | P36 |

**P04 January call, refreshed after the 15-18 Jan sale at P33: unchanged in direction, slightly stronger.**
- The sale (made 24 Dec, card £142/n, -28.6% vs median, under market P25) shows the price was low enough to sell, not too high. Since then 1657's January cards fell again on 4-7 Jan (-£6.67/n) and 21-25 Jan (-£7 to -£9/n) through engine moves with no save, while the comps held. Every January stay outside 18-21 Jan and 25 Jan-1 Feb is still below its supported range.
- Market: January is still under STLY, but the gap narrowed on 19-31 Jan (1.6 points, was 3.2). The stated override cap (+5% / 0%, not the full +10%) is kept for that reason.
- **Reyhan's -10% on 4-31 Jan is still not supported** (a-p04-dec-0912 / a-reyhan-1912). Re-sized on today's prices (15-17 Jan now booked):
  - **4-14 Jan and 18 Jan: -10% -> +5%.** 12 open nights, £1,517 -> £1,770, **+£252** list (25 Dec +£255).
  - **19-31 Jan: -10% -> 0%.** 13 nights, £1,672 -> £1,858, **+£186** list (25 Dec +£189).
  - Upper bound at the 40% booked rate: (£252 + £186) x 0.40 = **about £175** (estimate, list prices before the Airbnb layer).
  - 18 Jan alone: 18-21 Jan sits inside its range (119-140; room £123.33). +5% on 18 Jan (£122 -> about £142) lands just above the stay's top end; leave 18 Jan at -10% or include it (about £20). Same as 25 Dec.
- **February: the 20 Dec -5% min 4 is still not supported** (a-reyhan-2012):
  - 5-9 Feb at P20, -12.3%, range starts at -3%. 1-17 Feb -5% -> -2%: £2,426 -> £2,503 (**+£77**).
  - **Half term: 18-20 Feb -5% -> +5%**, £501 -> £554 (**+£53**). Evidence: 16-20 Feb -23.6% vs band (n 13); half-term market 15.3% vs STLY 10.1%.
  - min 4 -> 3 as in a-reyhan-2012: with min 4, 12-15 Feb (comps £205.67, n 4) cannot be sold as a Fri-Mon.

### Unsynced Airbnb 1455876748739910219: does it still sell 2-5 Jan and 15-18 Jan? (t-p04-doublebook, day 57)
Own nights (Smoobu reservations and `prices.csv` of 26 Dec):
- **2-3 Jan BOOKED** (Airbnb 27 Dec-4 Jan); 4 Jan open (min 3).
- **15, 16 and 17 Jan BOOKED** (Airbnb 15-18 Jan, made 24 Dec). PriceLabs now shows them booked too.

| Stay (adults 4) | Targeted 0.15 km search, 26 Dec (UTC, total) | Wide search, 26 Dec (UTC, total) | 25 Dec | Overlap with booked nights |
|---|---|---|---|---|
| **2-4 Jan** (2 n) | **bookable**, 06:57:30-06:57:32Z, **£452 (£226/n)**, strike £511 | bookable, 06:58:49-06:58:53Z, £452 | £452 | 2 and 3 Jan |
| **2-5 Jan** (3 n) | **bookable**, 06:57:32-06:57:33Z, **£600 (£200/n)** | bookable, 06:58:53-06:59:00Z, £600 (strike £685) | £600 | 2 and 3 Jan |
| **3-5 Jan** (2 n) | **bookable**, 06:57:33-06:57:35Z, **£420 (£210/n)**, strike £473 | bookable, 06:59:00-06:59:04Z, £420 | £420 | 3 Jan |
| 2-3 Jan (1 n) | not returned, 06:57:35-06:57:36Z | – | not returned | (min stay or closed, NOT VERIFIED) |
| **15-18 Jan** (3 n) | **bookable**, 06:57:36-06:57:38Z, **£544 (£181.33/n)** | bookable, 06:59:45-06:59:52Z, £544 (strike £619) | £544 | **15, 16, 17 Jan** |
| 15-17 Jan (2 n) | **bookable**, 06:57:38-06:57:39Z, £403 | – | £403 | 15, 16 Jan |
| 16-18 Jan (2 n) | **bookable**, 06:57:39-06:57:41Z, £405 | – | £405 | 16, 17 Jan |
| 14-17 Jan (3 n) | **bookable**, 06:57:41-06:57:42Z, £543 | – | £543 | 15, 16 Jan |
| 16-19 Jan (3 n) | **bookable**, 06:57:42-06:57:44Z, £544 | – | £544 | 16, 17 Jan |
| 17-20 Jan (3 n) | **bookable**, 06:57:44-06:57:45Z, £540 | – | £540 | 17 Jan |
| 29-31 Dec, 31 Dec-2 Jan, 1-3 Jan | not returned, 06:57:45-06:57:51Z | not returned | not returned | booked |
| 4-7 Jan (control, open) | 1455 £562 (strike £640); **1657 £442** (strike £494), 06:57:48-06:57:50Z | 1455 £562; 1657 £442 | – | none |

- **Answer: yes on both, unchanged.** On 26 Dec at 06:57:30-06:57:35Z, 1455 was bookable on three stays covering the booked 2-3 Jan (£452 / £600 / £420). At 06:57:36-06:57:45Z it was bookable on six stays covering the booked 15-17 Jan (£403-£544). Every total is the same as on 25 Dec. The synced 1657 is correctly closed on all of them (not returned in the same searches or in the 0.15 km recheck).
- 1455 still takes **2-night stays** (2-4, 3-5, 15-17, 16-18 Jan, and 19-21, 23-25, 24-26, 25-27 Jan in the wide searches). That breaks `listing_facts.P04.min_stay_rule` (never under 3).
- **Close 2-3 Jan and 15-17 Jan on 1455 today**, then close everything booked on 3562176, then unlist or block 1455 and map it to 3562176 (t-p04-doublebook).
- Price, for the record: `quality_premium(4.69, 4.83)` = -0.056. 1455 asks +23% to +27% over 1657 on the same open stays (4-7 Jan £187.33 vs £147.33; 8-11 Jan £180.33 vs £147). The action is closing nights, not price.

## Priority 2: P12 Mile End (handback unconfirmed, day 23)
- **Still on Airbnb? Yes.** Listing 1414703602412646285, 4.27 (15), is bookable on 13 of 19 stays.
  - Not bookable: tonight 26-27 Dec (min 2); 29-31 Dec, NYE and 1-3 Jan (booked 28 Dec-6 Jan); 23-25, 24-26 and 25-27 Jan (min 3).
- **Quality:** `quality_premium(4.27, 4.80)` = **-0.15** (cap). Comp median 4.80 from 25 reviews (gap -10).
- **`recommend`** (median stored-comp percentile **P25**, n 11):
  - 30 days, 30% vs 33%: **raise +5%** ("in line with market but priced below what quality supports (P25)").
  - 60 days, 15% vs 24%: **fix-listing** ("behind market -9% while already at P25: conversion/visibility problem, not price").
- **60-day market position:** no open night under P25. 27 Dec-18 Jan median £191.50 vs P50 £172.90; February median £209 vs P50 £178.10. 51 open nights 27 Dec-24 Feb = £10,369 (25 Dec £10,481), plus tonight £259.

| Stay | Card £/n (25 Dec) | Room avg | Comp median (n), vs, pctl | Band median (n), vs | Supported (basis) -> room | Market | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **26-27 Dec** (tonight) | not bookable (min 2) | 259.00 | none | 255.5 (2) | n/a | P69 | unsold |
| **26-28 Dec** (this weekend) | **284.00** (276) | 260.50 | none | 225 (3), +26.2%, P67 | -21% to -8% (band) -> 175-206 | P69 | band thin and recomposed (25 Dec 313.75, n 4); see note |
| 29 Dec-3 Jan | booked | 321 / 319 / 276.5 | – | 299.25 (4) / 402 (3) / 302 (8) | n/a | P79-P83 | sold |
| **6-9 Jan** | 203.00 (202.67) | 200.00 | 253.50 (4), **-19.9%, P0** | 221 (21) | **+6% to +25%** -> 212-250 | P62 | Reyhan's -10% (24 Dec) goes against the comps |
| **8-11 Jan** (Fri-Mon) | 198.67 (195.33) | 194.00 | 253.50 (4), -21.6%, P0 | 224.33 (22) | **+9% to +28%** -> 210-248 | P59 | same DSO |
| **10-13 Jan** | **184.67 (190.33)** | **175.67** (183.33) | 217.50 (6), **-15.1%, P17** | 199.33 (23) | **0% to +18%** -> 176-207 | P52 | **Reyhan's new -10% (25 Dec) pushed it out of the range** |
| **15-18 Jan** (Fri-Mon) | 199.67 (198.67) | 195.33 | 225.00 (5), -11.3%, P20 | 218.67 (20) | -4% to +13% -> 187-220 | P60 | inside, low end |
| 18-21 Jan | 194.33 (192.33) | 188.67 | 217.50 (6), -10.7%, P33 | 205.67 (23) | -5% to +12% -> 179-211 | P60 | inside |
| 19-21 Jan | 209.50 (207) | 192.00 | 223.75 (4), -6.4%, P25 | 222.5 (15) | -9% to +7% -> 174-205 | P62 | inside |
| 21-24 Jan | 201.33 (210) | 197.67 | 225.00 (5), -10.5%, P20 | 214.67 (25) | -5% to +12% -> 188-221 | P62 | inside |
| **22-25 Jan** (Fri-Mon) | 210.67 (222) | 198.33 | 225.00 (5), -6.4%, P40 | 215.33 (25) | -9% to +7% -> 180-212 | P62 | inside |
| 24-26 / **25-27 Jan** (30 days out) | not bookable (min 3) | 195.5 / 200 | 223.75 (4) / 223.75 (4) | 196.5 (19) / 196.5 (20) | n/a | P63 / P66 | – |
| **29 Jan-1 Feb** (Fri-Mon) | 234.33 (233) | 204.67 | 225.00 (5), +4.1%, P60 | 218.33 (23) | -18% to -4% -> 167-197 | P64 | card above range; hold room (28-day layer) |
| 5-8 Feb | 239.33 (240) | 210.33 | 253.50 (4), -5.6%, P50 | 240 (22) | -10% to +6% -> 189-223 | P65 | inside: hold |
| **12-15 Feb** (half-term weekend) | 246.33 (247.67) | 218.00 | 282.00 (3), -12.6%, P33 | 243.33 (21) | -3% to +14% -> 212-250 | P67 | inside: hold |

- **Note on 26-28 Dec:** comp n is 0 (no stored comp is on sale this weekend). The band is 3 listings at £225 median, and it changed make-up overnight (25 Dec: £313.75 from 4). P12's card is above it (+26%) at market P69. So Reyhan's 25-27 Dec -10% is **not contradicted** by the thin evidence; no move proposed. Card minus room: £284 vs £260.50 room (ratio 1.09).
- **Continuing case (updates a-p12-hold):**
  - **6-9 Jan: Reyhan's -10% (24 Dec 14:57:41Z) is still not supported** (P0, -19.9%; range starts at +6%). Back to 0%: 4 open nights, £800 -> £889, **+£89** list (25 Dec +£87).
  - **10-14 Jan: Reyhan's new -10% min 2 (25 Dec 12:25:38Z) is not supported.** 10-13 Jan fell from P33 / -12.5% to **P17 / -15.1%**, and the room (£175.67) now sits just under the range (176-207). Back to 0%: 5 nights, £881 -> £979, **+£98** list (replaces the 25 Dec "-5% -> 0%, +£50"). The min 2 is new; whether it was intended goes with the save (confirm or revert).
  - 15 Jan onwards: hold (inside the range). 26-28 Dec: hold (see note).
  - Estimates assume the engine applies the percentage before any floor (`price / 0.9`); exact results NOT CHECKED.
- **Handback-aware view:** under policy none of these nights is ours, so nothing is proposed. **Reyhan's two 25 Dec saves on P12 join the 23 and 24 Dec saves (a-reyhan-2312) for Corentin, as "confirm or revert".** This sits with a-p12-handback-0412 (day 23): confirm the handback and close P12, or record that P12 continues.

## Numbers only: P01 (retired), P07, P09, P15
- **P01:** comp set retired. Nothing searched.
- **P07 Woolwich** (blocked on purpose): 1BR band only (no stored comps).
  - Band medians: 26-27 Dec £191 (n 3); 26-28 Dec £181.50 (5); 29-31 Dec £232.50 (2); NYE £222 (1); 1-3 Jan £176.50 (5); 19-21 Jan £176.50 (5); 21-24 / 22-25 Jan £169 (7); 23-25 Jan £179 (6); 24-26 / 25-27 Jan £174.25 (6).
  - Nothing proposed (policy).
- **P09 Greenwich** (handed back):
  - Comp medians: 19-21 Jan £172 (n 2); 21-24 / 22-25 Jan £196.67 (3); 23-25 Jan £200.50 (1); 24-26 / 25-27 Jan £172 (2); none on 26 Dec-3 Jan.
  - Ours 5.0 (5) vs comp median 4.545 (25.5 reviews): `quality_premium` +0.15. Ours is not returned on any stay (blocked).
  - 49956451, 52679401 and 1501211872839579235 are unpriced on every stay. Not replaced (no inventory of ours).
- **P15 Devons Road** (second account):
  - Comp medians: 1-3 Jan £160 (n 1); 19-21 Jan £167.50 (5); 21-24 / 22-25 Jan £168 (6); 23-25, 24-26 and 25-27 Jan £167.50 (5).
  - Comp median rating 4.84 (14 reviews). 1528442618668335413 is unpriced on 11 of 11 stays.

## Summary per property
| Ref | Ours (Airbnb card £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P04 (1657) | 4-7 Jan 147.33; 8-11 Jan 147; 12-15 Jan 140.67; 15-18 Jan sold at 142; 22-25 Jan 150; 29 Jan-1 Feb 167.67; 5-9 Feb 165.25; 16-20 Feb 175 | 161.67-204.50 (n 3-7) | comps P20-P43 (median P25); market: 22 of 25 open January nights under P25 | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 40%/20% vs 20%/13% | raise +10% / raise +5% | **-15% to 0% vs median; today -12% to -31%. 4-14 and 18 Jan -10% -> +5% (+£252); 19-31 Jan -10% -> 0% (+£186); 1-17 Feb -5% -> -2% (+£77); 18-20 Feb +5% (band, +£53)** |
| P04 1455 (unsynced) | 180.33-226; sells over booked 2-3 Jan (£200-226/n) and booked 15-17 Jan (£180-202.50/n) | same | -18% to +18% vs comp median | 4.69 | 26 | -0.056 | | | **Close 2-3 Jan and 15-17 Jan now (day 57); never under 3 nights** |
| P12 | 26-28 Dec 284; 6-9 Jan 203; 8-11 Jan 198.67; 10-13 Jan 184.67; 15-18 Jan 199.67; 22-25 Jan 210.67; 12-15 Feb 246.33 | 217.50-282 (n 3-6) | comps P0-P60 (median P25); market P52-P83 | 4.27 vs 4.80 | 15 vs 25 (-10) | -0.15 | 30%/15% vs 33%/24% | raise +5% / fix-listing | **Handback-aware: nothing; Reyhan's 25 Dec saves (25-27 Dec -10% min 2; 10-14 Jan -10% min 2) go to Corentin (confirm or revert). Continuing: 6-9 Jan -10% -> 0% (+£89); 10-14 Jan -10% -> 0% (+£98); 26-28 Dec and from 15 Jan hold** |
| P01 | retired | n/a | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired |
| P07 | blocked on purpose | none (band £169-232.50) | n/a | n/a | n/a | n/a | n/a | n/a | nothing (policy) |
| P09 | handed back | 172-200.50 (n 1-3) | n/a | 5.0 vs 4.545 | 5 vs 25.5 | +0.15 | n/a | n/a | nothing to sell |
| P15 | second account | 160-168 (n 1-6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 26 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 57).** On 26 Dec at 06:57:30-06:57:35Z, 1455 sold 2-4 Jan £452, 2-5 Jan £600 and 3-5 Jan £420 over the booked 27 Dec-4 Jan stay; at 06:57:36-06:57:45Z it sold 15-18 Jan £544 and five other stays (£403-£544) over the booked 15-18 Jan stay. Totals identical to 25 Dec. Still takes 2-night stays. |
| **a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012 (P04)** | No P04 save since 20 Dec 11:22:09Z (0 log entries 25-26 Dec). Engine cut 4-8 Jan by £7-10 and 24-25 Jan by £9-10 with no save; 19-31 Jan now 12 of 13 nights under market P25. Re-sized: +£252 (4-14 and 18 Jan) / +£186 (19-31 Jan) / +£77 (1-17 Feb) / +£53 (18-20 Feb) list. |
| **a-p12-handback-0412 / a-p12-hold / a-reyhan-2312** | Day 23, unconfirmed. **New: Reyhan saved 25-27 Dec -10% min 2 (12:25:30Z) and 10-14 Jan -10% min 2 (12:25:38Z).** Continuing: 6-9 Jan to 0% (+£89), 10-14 Jan to 0% (+£98); 26-28 Dec hold. P12 sold nothing on 25 or 26 Dec. |
| **a-tidy** | PriceLabs P04 calendar now holds 15-18 Jan (booked). That part can close. |
| **t-pl-push-1811 (P04/P12 part)** | The P12 push of 25 Dec 12:26:01Z came 23 s after Reyhan's 12:25:38Z save. The P04 push of 26 Dec 06:45:20Z has no P04 save. |
| **t-comps** | No comp replaced; all 31 pages live. P09 49956451 / 52679401 (sixth day) and now 1501211872839579235, plus P15 1528442618668335413, unpriced; not replaced (no inventory of ours). PriceLabs Competitor Listings not enabled, so RGI cannot be measured. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-26 06:57:30-07:14:03Z.
- "(25 Dec x)" = the same comp and stay on 25 Dec, where it differs by more than £1.
- `*` = found by the 0.3 km recheck (0.15 km for ours). "–" = not returned (booked, unavailable or min stay).
- Differentiators are carried from listing-page reads (25 Oct-15 Nov). Superhost, Guest favourite, rating, reviews and capacity were read today.
- Full source per row (platform, URL, stay dates, search party, displayed total, cleaning included, check time): `data/snapshots/2026-12-26/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Cancellation policy: NOT CHECKED.

### P04 Barking 2BR, sleeps 6 (ours: synced 1657859794156786222, 4.33 (12); unsynced 1455876748739910219, 4.69 (26)); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 26 Dec-27 Dec | 26 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 2 Jan-4 Jan | 2 Jan-5 Jan | 3 Jan-5 Jan | 4 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan | 25 Jan-28 Jan | 29 Jan-1 Feb | 5 Feb-9 Feb | 12 Feb-15 Feb | 16 Feb-20 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | – | – | – | – | – | – | – | 261 | 261 | 261* | 261* | – | 261 | 261 | – | – | – | 261 | 261 | 256.25* | 260 | 256.25 |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (13) | added 21 Dec (replaced 985683261536682900); differentiators NOT READ; - | – | – | – | – | – | – | 121 | – | 115 | 118.67 | 110.33 | 114.67 | 109.33 | 119 | 115.33 | 115.67 | 124 | 120.5 | 121 | 111.67 | 118.67 | 112.5 | 121.67* | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (34) | Free parking; Superhost/Guest fav | – | – | – | – | – | – | – | – | – | 124.33 (25 Dec 125.67) | – | – | 146.67 (25 Dec 140.67) | – | – | – | – | – | – | 143 (25 Dec 137.67) | 151 (25 Dec 143.67) | – | – | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.74 (43) | Free parking; Superhost | – | – | – | – | 211.5 | 211.5 | 210 | 211.5 | 210 | 210 | 210 | – | – | – | – | 208.33 | 210 | 210 | 210 | 208.33 | 208.33 | 188.5 | 212.33 | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | – | – | – | – | – | – | – | 207 | 207 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | – |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (32) | Parking (in name); - | – | – | – | – | – | – | – | – | – | 184 | – | – | 161.67* | 170.5 | – | – | – | 178.5 (25 Dec 170.5) | 170.5 | 161.67 | 172.67 | 168.5 | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.9 (21) | Free street parking; Superhost/Guest fav | – | – | – | – | – | 214.5 | 193.67 | 202 | 185.33 | 193.33 | – | – | – | – | – | – | 208 | 202 | 202 | 185.33 | 193.33 | – | – | – |
| **Ours 1657859794156786222 (synced)** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **147.33** (25 Dec 154) | **147** (25 Dec 142.67) | **140.67** | not returned | **142** | not returned | **145** (25 Dec 152) | **150** (25 Dec 159.33) | not returned | not returned | not returned | **163.67*** (25 Dec 166.33) | **167.67** | **165.25** | not returned | **175** (25 Dec 177.75) |
| Room (PriceLabs), avg/n | | | | | – | – | 155.5 | 159 | 150.5 | 142.5 | 138.67 | 136 | 130.33 | 130 | 122 | 124.33 | 123.33 | 124 | 127.67 | 126.67 | 126.5 | 123.5 | 127.5 | 129 | 133.67 | 144 | 148.67 | 155 |
| **1455876748739910219 (unsynced, ours)** | | | | | not returned | not returned | not returned | not returned | not returned | **226** | **200** | **210** | **187.33** | **180.33** | **182** | **181.33** | **180.67*** | **201.5** | **183** (25 Dec 191.67) | **191** (25 Dec 199.33) | **214.5** (25 Dec 227) | **224.5*** | **226*** | **206** | **209** | **205.25** | **215.33** | **211** |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **211.5** (1) | **213** (2) | **193.67** (3) | **207** (3) | **196.17** (4) | **193.33** (7) | **204.5** (4) | **199** (3) | **161.67** (5) | **170.5** (3) | **199** (3) | **203.67** (4) | **203.5** (4) | **199** (5) | **199** (5) | **185.33** (7) | **193.33** (7) | **188.5** (5) | **205.67** (4) | **256.25** (1) |
| **Band median (n)** | | | | | – (0) | 217.5 (2) | 257 (1) | 192.5 (1) | 187.5 (3) | 197.5 (7) | 179.67 (8) | 185.5 (7) | 205.33 (14) | 197.83 (16) | 199 (15) | 197.83 (12) | 187.67 (14) | 186.5 (7) | 200.5 (12) | 206.5 (14) | 208.5 (12) | 210 (15) | 208.5 (16) | 197.17 (16) | 197.83 (18) | 189.25 (14) | 222.67 (12) | 229 (13) |
| **Pctl vs comps (vs median)** | | | | | – | – | – | – | – | – | – | – | P25 (-24.9%) | P29 (-24.0%) | P25 (-31.2%) | – | P20 (-12.2%) | – | P33 (-27.1%) | P25 (-26.4%) | – | – | – | P43 (-11.7%) | P29 (-13.3%) | P20 (-12.3%) | – | P0 (-31.7%) |
| PriceLabs market pctl (room) | | | | | – | – | P28 | P30 | P29 | P31 | P30 | P31 | P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P32 | P34 | P36 |
| **Pctl vs comps (vs median) 1455** | | | | | – | – | – | – | – | P100 (+6.1%) | P67 (+3.3%) | P67 (+1.4%) | P50 (-4.5%) | P29 (-6.7%) | P25 (-11.0%) | P33 (-8.9%) | P60 (+11.8%) | P100 (+18.2%) | P33 (-8.0%) | P25 (-6.2%) | P100 (+5.4%) | P100 (+12.8%) | P100 (+13.6%) | P71 (+11.2%) | P86 (+8.1%) | P80 (+8.9%) | P75 (+4.7%) | P0 (-17.7%) |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 26 Dec-27 Dec | 26 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb | 12 Feb-15 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | – | – | – | – | – | 225 | 225 | 225 | 225* | 225 | 237.5* | 225 | 225 | 237.5 | 237.5 | 237.5 | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | – | – | – | – | – | 283.33 | 293.33 | 280 | 293.33* | 276.67 | – | 290 | 293.33 | – | – | – | 293.33 | 358.67 | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.87 (82) | none listed; Superhost | – | – | – | – | – | – | – | 145.33 | 161.33 | 152.33 (25 Dec 149) | – | – | – | – | – | – | 145.67 (25 Dec 143) | 159 | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.8 (25) | none listed; Superhost | – | – | – | – | – | 210 | 210* | 210 | 210 | 210 | 210 | 210 | 210 | 210 | 210 | 210 | 218.33 | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | – | – | 1035 (excl.) | 1035 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1035 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33* (excl.) | 1032.33 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - | – | – | – | – | – | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | – | – | – | – | – | – | 185.67 | – | 185.67 | 195.5 | 199.67 | 199.67 | 206 | 195.5 | 195.5 | – | – | – |
| **Ours 1414703602412646285** | | | | | not returned | **284** (25 Dec 276) | not returned | not returned | not returned | **203*** | **198.67** (25 Dec 195.33) | **184.67** (25 Dec 190.33) | **199.67** | **194.33** (25 Dec 192.33) | **209.5** (25 Dec 207) | **201.33*** (25 Dec 210) | **210.67** (25 Dec 222) | not returned | not returned | not returned | **234.33** (25 Dec 233) | **239.33** | **246.33** (25 Dec 247.67) |
| Room (PriceLabs), avg/n | | | | | 259 | 260.5 | 321 | 319 | 276.5 | 200 | 194 | 175.67 | 195.33 | 188.67 | 192 | 197.67 | 198.33 | 197.5 | 195.5 | 200 | 204.67 | 210.33 | 218 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **253.5** (4) | **253.5** (4) | **217.5** (6) | **225** (5) | **217.5** (6) | **223.75** (4) | **225** (5) | **225** (5) | **223.75** (4) | **223.75** (4) | **223.75** (4) | **225** (5) | **253.5** (4) | **282** (3) |
| **Band median (n)** | | | | | 255.5 (2) | 225 (3) | 299.25 (4) | 402 (3) | 302 (8) | 221 (21) | 224.33 (22) | 199.33 (23) | 218.67 (20) | 205.67 (23) | 222.5 (15) | 214.67 (25) | 215.33 (25) | 226 (19) | 196.5 (19) | 196.5 (20) | 218.33 (23) | 240 (22) | 243.33 (21) |
| **Pctl vs comps (vs median)** | | | | | – | – | – | – | – | P0 (-19.9%) | P0 (-21.6%) | P17 (-15.1%) | P20 (-11.3%) | P33 (-10.7%) | P25 (-6.4%) | P20 (-10.5%) | P40 (-6.4%) | – | – | – | P60 (+4.1%) | P50 (-5.6%) | P33 (-12.6%) |
| PriceLabs market pctl (room) | | | | | P69 | P69 | P80 | P83 | P79 | P62 | P59 | P52 | P60 | P60 | P62 | P62 | P62 | P64 | P63 | P66 | P64 | P65 | P67 |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (5); handed back); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 26 Dec-27 Dec | 26 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – | – | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – | – | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | – | – | – | – | 143.5* | 131.67 | 131.67 | – | 143.5 | 143.5* |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | – | – | – | – | – | 200.5 | 196.67 | 196.67 | 200.5 | 200.5 | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.29 (24) | none listed; - | – | – | – | – | – | – | – | – | – | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | – | – | – | – | – | 242.67* | 242.67* | – | – | – |
| **Ours 1681417771483132994** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | | – | – | 183.5 | 189.5 | 175 | 144.5 | 143.67 | 135.67 | 132.5 | 121 | 121 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **172** (2) | **196.67** (3) | **196.67** (3) | **200.5** (1) | **172** (2) | **172** (2) |
| **Band median (n)** | | | | | 143 (2) | – (0) | – (0) | – (0) | 154.5 (2) | 187 (11) | 155.33 (15) | 136.17 (16) | 187 (13) | 182 (14) | 174.5 (13) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no stored comps, band only); 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 26 Dec-27 Dec | 26 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Room (PriceLabs, Blocked), avg/n | | | | | – | – | 206.5 | 219 | 210 | 215.5 | 222.67 | 219.33 | 218.5 | 208.5 | 207.5 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) |
| **Band median (n)** | | | | | 191 (3) | 181.5 (5) | 232.5 (2) | 222 (1) | 176.5 (5) | 176.5 (5) | 169 (7) | 169 (7) | 179 (6) | 174.25 (6) | 174.25 (6) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 26 Dec-27 Dec | 26 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - | – | – | – | – | – | 170.5 | 176.33 | 176.33* | 183 | 170.5 (25 Dec 190) | 190 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; Superhost/Guest fav | – | – | – | – | – | – | 179 | 179 | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.87 (15) | Paid parking; Superhost | – | – | – | – | 160 | 135* | 151.67 | 151.67 | 147.5 | 135 | 135* |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | – | – | – | – | – | 167.5 (25 Dec 173.5) | 159.67* (25 Dec 161.67) | 159.67* | 167.5 | 167.5 | 167.5* |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (26) | Free parking; Guest fav | – | – | – | – | – | 181* | 181 | 181 | 181 | 181 | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | – | – | – | – | 122.5* | 115.67* | 116.67* | 125.5* | 124 | 122.5 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **160** (1) | **167.5** (5) | **168** (6) | **168** (6) | **167.5** (5) | **167.5** (5) | **167.5** (5) |
| **Band median (n)** | | | | | 150 (1) | 175 (1) | – (0) | – (0) | 160 (3) | 143 (8) | 177.67 (8) | 165.33 (6) | 167.5 (7) | 135 (11) | 153.5 (8) |

Data gaps:
- **Booking.com and Vrbo, all refs: NOT CHECKED.** This includes whether P12's nights and 1455's booked nights are on sale there. No bot-check bypass was tried; the proxy refuses Vrbo (HTTP 403).
- **P04 `last_refreshed_at`** was not read today; that PriceLabs registered 15-18 Jan is read from `prices.csv` booking status, and linking it to the 06:45:20Z push is inference.
- **1455 calendar:** only the searched stays were tested. Whether the 2-3 Jan one-night miss is min stay or closed: NOT VERIFIED.
- **P12 26-27 Dec setting before Reyhan's 25 Dec save** (25-27 Dec -10% min 2) is not in the log I pulled; the 27 Dec room fell £281 -> £262. The 26 Dec room before the save: NOT CHECKED.
- **Engine moves** (P04 4-8 Jan -£7 to -£10, 9-10 Jan +£13, 24-25 Jan -£9/-£10, 23 Feb -£26; P12 9 Jan +£19, 24 Jan -£9, 23 Feb -£12): cause NOT CHECKED (no `reason` call).
- **Sized deltas** use `price / (1 + current %) x (1 + new %)` on today's PriceLabs prices, before Airbnb's layers and any min-price floor. These are estimates.
- **Cancellation policy and listing-page differentiators** (view, balcony, lift, parking, floor): NOT CHECKED today; carried from 25 Oct-15 Nov. The differentiators of P04 comp 1561622457725657732 have never been read. The Guest-favourite flag changes on 1387112821878102742 / 1601606251010507286 are NOT VERIFIED.
- **Thin samples:**
  - P04: Christmas, NYE and 1-3 Jan comp n 0-2; 16-20 Feb comp n 1 (band n 13 used, labelled).
  - P12: 26-28 Dec comp n 0, band n 3 that changed make-up overnight.
  - P09 and P15: n 0-6. P07: band only.
- A not-returned row can mean booked, unavailable or min stay; which one is NOT VERIFIED (306 rechecks run). P09 1501211872839579235 is not returned on any of 11 stays; whether it is inactive is NOT VERIFIED (page live).
- Market percentiles for P07, P09 and P15: NOT CHECKED (no call; nothing to sell).
- Supported ranges convert all-in medians to room prices with our own card/room ratio per stay, so they are approximate.
