# Competitor positioning: EAST batch (D = 2026-12-27, Sunday)

Batch: P04 (plus 1455, its unsynced Airbnb copy), P12 and **P20 Waterford Court** (added today after its new 17-22 Jan Airbnb booking), with numbers only for P07, P09 and P15.
- **P01:** comp set retired (P01 left management; last night 20 Dec). No P01 search, no P01 row.
- **Not priced here:** Scott Ellis Gardens and Eagle Wharf 13/19 (comp-central).
- **P07** is blocked on purpose and **P09** is handed back (policy). **P15** has no listing in this account (t-unmapped). Numbers only; nothing proposed.
- **P12:** `handbacks.P12` (last night 13 Dec) still stands, but Airbnb still sells P12 (a-p12-handback-0412, **day 24**). Reyhan saved one more P12 override on 26 Dec (below). P12 is shown two ways: handback-aware (nothing proposed) and continuing.

**Method (same as 26 Dec)**
- **Comp ids:** the stored set, unchanged. P20 uses the 12 ids comp-west kept on 26 Dec, so the P20 trend stays like-for-like. **No comp replaced today.** All 44 stored and own room pages were live (HTTP 200, read 07:09:22-07:10:29Z).
  - Unpriced on every stay and not replaced, because we have no inventory there: P09 49956451, 52679401 and 1501211872839579235 (0 of 11). P15 1528442618668335413 (0 of 11).
- **Stays** (the same for comps and ours; `date` in `comps.csv` = check-in):
  - Core, every ref: tonight 27-28 Dec; midweek Tue-Thu 29-31 Dec; NYE 31 Dec-2 Jan; next Fri-Sun 1-3 Jan; 19-21, 21-24, 22-25, 23-25, 24-26 and 25-27 Jan (for day-over-day comparison); **30 days out 26-28 Jan (new)**.
  - January weekends 8-11, 15-18 and 29 Jan-1 Feb. Half-term weekend 12-15 Feb.
  - P04 extras: 2-4, 2-5 and 3-5 Jan (the 1455 checks); 4-7, 12-15, 18-21 and 25-28 Jan; 5-9 and 16-20 Feb.
  - P12 extras: 6-9, 10-13 and 18-21 Jan; 5-8 Feb.
  - P20 extras: 3-6, 5-7, 16-19, **17-22 Jan (the new booking's stay)**, 25-28, 28-31 and 29-31 Jan; 15-18 Feb (half term).
- **Access (public Airbnb pages only, 0 failures):**
  - 15 targeted 1455/1657 searches in a 0.15 km box, 06:57:32-06:57:55Z.
  - 99 wide map searches, paginated to the end, 06:58:02-07:08:44Z.
  - 418 rechecks in a 0.3 km box (0.15 km for our own listings), 07:12:57-07:23:50Z, with 37 hits.
  - 44 stored/own room pages (07:09:22-07:10:29Z) and 99 new band pages. The other 254 band listings carry their rating and review count from the 26 Dec page read (labelled in the source).
  - **Booking.com and Vrbo: NOT CHECKED.** I did not try any bot-check bypass. The proxy refuses Vrbo (www.vrbo.com HTTP 403). Cancellation policy: NOT CHECKED.
- **Price basis:**
  - Airbnb = search-card total / nights, after visible discounts, with cleaning **included**. Taxes are not shown separately.
  - PriceLabs room = `prices.csv` of 27 Dec (room only, cleaning **excluded**; window 28 Dec-25 Feb). P12 tonight (27 Dec) comes from `get_listing_prices`.
  - Band = every Airbnb listing in the same searches with the same bedroom count and 10+ reviews, inside the radius.
- **Supported range:** from comp median x (1 + `quality_premium`) up to the comp median, converted to a room price with that stay's card/room ratio. It needs a comp n of 3 or more; otherwise the band median is used (labelled). For P20 the floor is the x0.85 judgement line comp-west used. The reason is that P20 has only 6 reviews (a-p20-conversion). The tool's own value is +0.118 and is used only in `recommend`.
- **Market:** `get_listing_neighborhood_market`, 2BR category (Nearby Listings, Airbnb). Active listings: P04 89 (26 Dec 89), P12 124 (125), P20 153 (comp-west 26 Dec: 151). Same tool and series as 26 Dec.
- **PriceLabs (read-only; 7 calls, each sent alone in its own message; all returned status 200):**
  1. `get_listing_neighborhood_market` P04
  2. `get_listing_neighborhood_market` P12
  3. `get_listing_neighborhood_market` P20
  4. `get_user_logs` (listing log for P04, P12 and P20, 26-27 Dec)
  5. `get_listing_prices` P12, 27-29 Dec
  6. `get_listing_date_overrides` P20 (27 Dec-25 Feb)
  7. `get_listing_date_overrides` P04 (same window)
- **Data written:** `data/snapshots/2026-12-27/comps.csv`. Other agents had already written 5,659 lines (header identical). Under `flock data/snapshots/2026-12-27/.comps.csv.lock` I appended **2,233 rows**, giving 7,892 lines, all with 11 columns:
  - 720 comp rows (ref `P04` / `P12` / `P20` / `P09` / `P15`; source `comp-east`). Every stored comp x stay is included, and NOT RETURNED rows keep a blank price. P12 29297702 is excluded as placeholder-like (over £1,000/n).
  - 1,298 `east-refband` rows.
  - 215 `east-ours` rows: Airbnb cards including 1455, PriceLabs room rows and 30 targeted-check rows.
  - The P20 rows carry ref `P20` with source `comp-east`. If comp-west also wrote P20 today, filter on the source.

## What changed since 26 Dec (this batch)
1. **New P20 booking, Airbnb 17-22 Jan (5 n), made 26 Dec.** Room £868.70 (£173.74/n), plus £150 cleaning; commission £157.90.
   - It paid **0.8500 of the Smoobu/PriceLabs price exactly**: 196 + 194 + 205 + 214 + 213 = £1,022, and £1,022 x 0.85 = £868.70.
   - Against comps it sold at **P20 / -18.6%**. Detail below.
   - **PriceLabs had not registered it at the 27 Dec pull** (06:54Z): 17-21 Jan are still open at min 3. The last P20 push was 26 Dec 07:25:21Z, so the pull came before any push that could carry the booking.
2. **P20: 16 Jan is now a one-night orphan.** It sits between the 8-16 Jan stay (check-out 16 Jan) and the new 17 Jan check-in. Min stay is 3, so the night cannot be sold (£213).
3. **P12: one new save by Reyhan, 26 Dec 19:55:46Z** (listing log; one IP address on one login). It sets **27 Dec (tonight) +15%, min 1**, replacing the 25 Dec -10% min 2.
   - `get_listing_prices`: price **£336** (`user_price` 261, uncustomized 198), last refreshed 19:56:12Z.
   - The P12 push at 19:56:13Z (ctx wave b) came **27 s after the save**, so that wave had a save behind it for P12.
   - The Airbnb card for 27-28 Dec (1 night, 4 guests) reads **£411 (strike £461)** at 07:00:36Z. That fits £336 x 0.85 + £125 cleaning (inference). Unsold at 07:00Z.
4. **P04: no save.** The log has 0 entries for 3562176 on 26-27 Dec, and the overrides are identical (latest edit 20 Dec 11:22:09Z). So the P04 push of 27 Dec 06:32:51Z had no P04 save behind it.
   - **Engine cut 4-10 Jan by another £6-9 a night** (131/130/130/131/129/130/131 -> 122/121/123/123/123/124/124). 11 Jan +£8; 26 Jan -£7; February +£1 to +£3. Cause NOT CHECKED (no `reason` call).
   - 1657's 4-7 Jan card fell £442 -> **£422**. 4-18 Jan is now **12 of 12 open nights under market P25** (26 Dec: 10 of 12).
5. **P12 engine moves (no save):** 10 Jan 177 -> **198** (+£21), so the 10-14 Jan room went £881 -> £906. 25 Jan -£10; 24 Feb -£9 (min 4 -> 3).
6. **P20: no save.** Overrides are unchanged since 23 Dec 21:02:52Z (Reyhan's DSOs). The engine moved -£1 to -£7 on most January nights (3 Jan 224 -> 219, 4 Jan 228 -> 221).
7. **1455 still sells over both booked stays (day 58)**, at the same totals as on 22-26 Dec (table below). Its own later-January cards fell £8-12 a night with no link to us (22-25 Jan £191 -> £182.67/n; 23-25 Jan £214.50 -> £202; 24-26 Jan £224.50 -> £212). The cause is Airbnb-side pricing on the unsynced copy (NOT VERIFIED).
8. **Comps: a quiet day.** The same-id median moved 0.0% on every P20 stay (the largest single move was +3.9%).
   - P04: 1733027244747346716 -£1 to -£3; 1387112821878102742 25-28 Jan +£5.33; 1561622457725657732 -£2.
   - P12: 1120913156789373408 +£1 to +£2.
   - P15: 1371771992549776701 -£7 to -£14; 1444741453093610023 +£4 to +£6.
   - Ratings and reviews: no change on any P04/P12/P09/P15 page. P20 comps: 1452860543390941869 4.57 (77) -> 4.58 (78); 6488364 4.56 (18) -> 4.58 (19).
9. **Market (like-for-like with 26 Dec):**
   - P04 base summary 143/175/220/277 (unchanged). 4-18 Jan occupancy **12.0% vs STLY 14.3%** (11.0%); 19-31 Jan **11.5% vs 12.0%** (10.4%; the gap is down to 0.5 points); half term 12-20 Feb 16.3% vs 10.1% (15.3%).
   - P12 base 162/206/241/299 (162/205/241/299). Tonight 60.2% vs STLY 82.4%; 6-18 Jan 20.4% vs 28.9% (18.4%); 19-31 Jan 15.6% vs 21.7%; February 13.3% vs 12.7%. P50 within ±£1.
   - P20 base 204/251/318/401 (comp-west 26 Dec 206/252/319/410). 3 Jan 34.6% vs STLY 26.8%; 17-21 Jan 11-14% vs STLY 10-23%; 15 Feb 7.5% vs 12.5%.
10. **Sales:** P20 sold 17-22 Jan (above). No new P04 or P12 booking and no cancellation. P12 `occupancy_next_7` 57% -> 71% is the window roll (one more booked night of the 28 Dec-6 Jan stay enters the 7-day window), not a sale. P04 next_30 40% -> 37% is the window roll (a booked night out, an open one in). P20 next_30 57% -> 53% was pushed before its booking.

## Priority 1: P20 Waterford Court, the new 17-22 Jan booking (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6, policy max 4)
**What it paid vs PriceLabs / Smoobu and vs policy**

| Basis (17-21 Jan, 5 nights) | Total | Paid £868.70 as share | Gap |
|---|---|---|---|
| Smoobu = PriceLabs after the 26 Dec 07:25:21Z push (196/194/205/214/213; 27 Dec `prices.csv`) | £1,022 | **0.8500 (exact)** | -£153.30 |
| Same nights before that push (26 Dec `prices.csv`, 198/196/207/215/215) | £1,031 | 0.8426 | -£162.30 |
| PriceLabs without Reyhan's -8% DSO (23 Dec 21:02:52Z), estimate £1,022 / 0.92 | about £1,111 | about 0.782 | about -£242 |
| PriceLabs without the DSO and without the OBA -10% (comp-west inference), estimate | about £1,234 | about 0.704 | about -£366 |

- **Policy (`channel_pricing.airbnb_discount`):** a 5-night stay gets no weekly discount, so paid should be close to 1.00 x PriceLabs. The **15% (£153.30) is not explained by policy.** It matches the 15% visible strike on today's P20 cards. For example, 22-25 Jan reads £733 -> £645, and the room part is (645 - 150) / (733 - 150) = 0.849.
  - At a 22-day lead it is outside P20's recorded 0-14 day last-minute window (`listing_facts.P20.airbnb_discounts_22oct`). Which Airbnb or Smoobu rule produced it is NOT CHECKED. This belongs to **a-airbnb-rules**.
  - It paid **more than today's card model inside 28 days** (0.765 x Smoobu + cleaning). So the hidden 0.9 layer seen on 3-night cards did not apply to this 5-night stay (cause NOT CHECKED).
- **Commission** £157.90 = 15.5% of room + cleaning (£1,018.70), or 18.2% of room only.
- **Against comps, same stay 17-22 Jan, 4 guests, checked 27 Dec 07:04:08Z:**
  - The guest paid all-in (room + cleaning) £1,018.70 = **£203.74/n**.
  - Comp median **£250.40 (n 10)**, so the stay sits at **P20 / -18.6%**. That is **4.3% under the x0.85 line** (£212.84). Band median £223.20 (n 35): -8.7%.
  - At the policy price (1.00 x Smoobu) it would have been £234.40/n = P50 / -6.4%. Without the -8% DSO as well: about £252/n, at the median.
  - Market: room £173.74/n against the 17-21 Jan 2BR P25 £168 / P50 £200.2 is **about P29**. Market occupancy is 11-14% (STLY 10-23%).
- **Read:** the stay sold 22 days out at the bottom fifth of its comps, below the quality line. P20 30-day occupancy is 53% against a 28% market. The evidence says P20 left about £153 (policy layer) plus about £89 (Reyhan's DSO, estimate) on this stay. That strengthens **a-p20-dec-0212** and does not support Reyhan's 23 Dec January cuts (confirm or revert under a-reyhan-2312 / a-reyhan-1912).

**P20 calls refreshed** (`quality_premium` tool +0.118; floor at the x0.85 line; `recommend` 30 days 53% vs 28% and 60 days 38% vs 19%: **raise +21.8%** both, median stored-comp percentile P40, n 6)

| Stay | Card £/n (26 Dec, comp-west) | Room avg | Comp median (n), ours vs, pctl | Band median (n) | Supported -> room | Market pctl |
|---|---|---|---|---|---|---|
| 3-6 Jan | 214.67 (217.33) | 215.00 | 274.34 (10), **-21.8%, P30** | 245.17 (28) | **+8.6% to +27.8%** -> 234-275 | P55 |
| 5-7 Jan | 231.50 (231.50) | 204.50 | 243.50 (7), -4.9%, P29 | 259.50 (23) | -10.6% to +5.2% -> 183-215 (inside) | P53 |
| 8-16 Jan / 15-18 Jan | sold / 15 Jan sold, 16 Jan orphan | 202.67 / 206.67 | 256.33 (11) / 281.00 (9) | | n/a | P51-P52 |
| **17-22 Jan** | **SOLD 26 Dec at £203.74/n all-in** | 204.40 (still open in PriceLabs) | 250.40 (10); sold at -18.6%, P20 | 223.20 (35) | n/a | about P29 (paid room) |
| **22-25 Jan** (Fri-Mon) | 215.00 (new stay) | 215.67 | 255.00 (10), **-15.7%, P20** | 259.17 (28) | **+0.8% to +18.6%** -> 217-256 | P55 |
| 25-28 Jan | 233.33 (233.33) | 203.67 | 255.00 (10), -8.5%, P50 | 251.67 (31) | -7.1% to +9.3% -> 189-223 (inside) | P49 |
| **26-28 Jan** (30 days out) | not offered (min 3) | 204.50 | 243.50 (7) | 245.25 (20) | n/a | P49 |
| 28-31 Jan | 256.33 (258.67) | 229.00 | 241.67 (9), +6.1%, P56 | 245.33 (29) | -19.9% to -5.7% (above) | P58 |
| 29-31 Jan (wknd) | 285.50 (288.00) | 233.50 | 245.25 (6), +16.4%, P83 | 251.25 (14) | above | P59 |
| **12-15 / 15-18 Feb** (half term) | not offered (min 4) | 234.00 / 219.00 | 276.33 (11) / 271.34 (12); same-id -3.9% max | 253.83 / 258.34 | n/a | P58 / P53 |

- **3-7 Jan: DSO -10% -> 0%** (+£117 list, £1,053 -> about £1,170). 3-6 Jan would be about £235/n room, at the bottom of its range. Same-id comps are flat; the 3 Jan market is 34.6% vs 26.8% STLY. Unchanged from comp-west's 26 Dec call.
- **16 Jan: min 3 -> 1** (gap-fill, t-gapfill-2012), and **-8% -> 0%** on that night (+£19). It is a one-night orphan at £213 that nobody can book.
- **22-23 Jan: -8% -> 0%** (+£39). 22-25 Jan is P20 / -15.7% and the range starts at +0.8%.
- **24-26 Jan: -8% -> -4%** (+£26). **27 Jan: -8% -> 0%** (+£18). 25-28 Jan sits inside its range at P50.
- **28-31 Jan: hold.** P56-P83, above the comp median; the +25-point lead is what keeps it from a cut.
- **February: no call** (min 4; t-p20-minstay-2711).
- **Sizing (estimate):** £117 + £39 + £26 + £18 = **£200 list x 0.765 x 0.53 = about £81**, plus 16 Jan £232 x 0.765 x 0.53 = about £94 if the orphan sells (upper bound).
  - The 16-21 Jan part of a-p20-dec-0212 (+£109) is **gone**: those nights sold at the cut price.
  - The OBA offset upper bound (comp-west £89) now applies only to 16, 22 and 23 Jan. Re-sizing it is NOT CHECKED.
- **Comp set:** 12 ids (comp-west 26 Dec). Comp median rating 4.705 (20 reviews). Ours 5.0 (6): gap -14 reviews.

## Priority 2: P04 Barking (in management)
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). 1657 has 4.33 from 12 reviews against a comp median of 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **`recommend`** (median stored-comp percentile **P25**, n 10):
  - 30 days, 37% vs 19%: **raise +10%** ("booked +18% vs market but priced at P25: under-priced").
  - 60 days, 18% vs 13%: **raise +5%** ("in line with market but priced below what quality supports (P25)").
- **Booked:** 24 Dec-4 Jan and 15-18 Jan.
- **60-day market position** (room vs the 2BR series, PriceLabs-open nights):
  - 4-18 Jan: **12 of 12 under P25** (our median £123 vs P50 £155.90).
  - 19-31 Jan: **11 of 13 under P25** (£128 vs £160.60).
  - 1-25 Feb: 0 of 25 (£144 vs £166.40).

| Stay | 1657 card £/n (26 Dec) | Room avg | Comp median (n), ours vs, pctl | Band median (n) | Supported -> room | Market pctl |
|---|---|---|---|---|---|---|
| 1-3 Jan (next Fri-Sun) | booked | 141.50 | 211.50 (1) | 183.25 (2) | n/a | at or below P25 |
| **4-7 Jan** | **140.67** (147.33) | 122.00 | 196.17 (4), **-28.3%, P25** | 205.33 (14) | **+19% to +40%** -> 145-170 | at or below P25 |
| **8-11 Jan** (Fri-Mon) | 142.00 (147.00) | 123.67 | 193.33 (7), -26.6%, P29 | 197.83 (16) | **+16% to +36%** -> 143-168 | at or below P25 |
| 12-15 Jan | 141.33 (140.67) | 122.67 | 204.50 (4), -30.9%, P25 | 204.50 (16) | **+23% to +45%** -> 151-177 | at or below P25 |
| 15-18 Jan (Fri-Mon) | SOLD | 125.67 (Booked) | 199.00 (3) | 220.33 (14) | n/a | at or below P25 |
| 18-21 Jan | 143.00 (142.00) | 125.00 | 161.67 (5), -11.5%, P20 | 196.67 (17) | -4% to +13% -> 120-141 (inside) | at or below P25 |
| 21-24 Jan | 145.67 (145.00) | 128.33 | 199.00 (3), -26.8%, P33 | 202.00 (13) | **+16% to +37%** -> 149-175 | at or below P25 |
| **22-25 Jan** (Fri-Mon) | 144.67 (150.00) | 127.00 | 203.67 (4), -29.0%, P25 | 206.50 (12) | **+20% to +41%** -> 152-179 | at or below P25 |
| 25-28 Jan | 162.33 (163.67) | 127.67 | 185.33 (7), -12.4%, P29 | 199.00 (17) | -3% to +14% -> 124-146 (inside) | at or below P25 |
| **26-28 Jan** (30 days out) | not bookable (min 3) | 128.50 | 199.00 (5) | 208.50 (14) | n/a | at or below P25 |
| **29 Jan-1 Feb** (Fri-Mon) | 169.33 (167.67) | 135.33 | 193.33 (7), -12.4%, P29 | 199.00 (15) | -3% to +14% -> 131-155 (inside, low end) | at or below P25 |
| 5-9 Feb (4 n) | 166.75 (165.25) | 145.75 | 188.50 (5), -11.5%, P20 | 190.00 (15) | -4% to +13% -> 140-165 (inside, low end) | P33 |
| **12-15 Feb** (half-term weekend) | not bookable (min 4) | 149.33 | 205.67 (4) | 225.00 (13) | n/a | P35 |
| **16-20 Feb** (4 n, half term) | 176.00 (175.00) | 156.00 | 256.25 (1) THIN | 230.88 (14), -23.8%, P29 | **+12% to +31%** (band) -> 174-205 | P37 |

**P04 January / February calls, refreshed: unchanged in direction and stronger for 4-14 Jan.**
- The engine took another £6-9 a night off 4-10 Jan with no save. Comps held (same-id moves ±£3). Every January stay outside 18-21 Jan and 25 Jan-1 Feb is still below its supported range; 4-7 Jan is now 28.3% under the median.
- The market keeps closing on STLY (19-31 Jan 11.5% vs 12.0%). The stated cap (+5% / 0%, not the full +10%) is kept.
- **Reyhan's -10% on 4-31 Jan is still not supported** (a-p04-dec-0912 / a-reyhan-1912). Re-sized on today's prices:
  - **4-14 Jan and 18 Jan: -10% -> +5%.** 12 open nights, £1,476 -> £1,722, **+£246** list (26 Dec +£252; today's prices are lower).
  - **19-31 Jan: -10% -> 0%.** 13 nights, £1,682 -> £1,869, **+£187** (26 Dec +£186).
  - Upper bound at the 37% booked rate: £433 x 0.37 = **about £160** (estimate, list prices before the Airbnb layer).
  - At +5%, 4-7 Jan would be about £142/n room, still just under its range (145-170).
- **February: the 20 Dec -5% min 4 is still not supported** (a-reyhan-2012):
  - 1-17 Feb -5% -> -2%: £2,450 -> £2,527 (**+£77**). 5-9 Feb is P20 / -11.5%.
  - Half term 18-20 Feb -5% -> +5%: £505 -> £558 (**+£53**). 16-20 Feb is -23.8% vs band (n 14); the half-term market is 16.3% vs STLY 10.1%.
  - min 4 -> 3: with min 4, 12-15 Feb (comps £205.67, n 4) cannot be sold as a Fri-Mon.
  - Feb expected: £130 x 0.18 = about £23 (estimate).

### Unsynced Airbnb 1455876748739910219: does it still sell 2-4 Jan and 15-18 Jan? (t-p04-doublebook, day 58)
Own nights (Smoobu reservations and `prices.csv` of 27 Dec):
- **2 and 3 Jan BOOKED** (Airbnb 27 Dec-4 Jan); 4 Jan open (min 3).
- **15, 16 and 17 Jan BOOKED** (Airbnb 15-18 Jan); PriceLabs shows them Booked.

| Stay (adults 4) | Targeted 0.15 km search, 27 Dec (UTC, total) | Wide search, 27 Dec | 26 Dec | Overlap with booked nights |
|---|---|---|---|---|
| **2-4 Jan** (2 n) | **bookable**, 06:57:32-06:57:34Z, **£452 (£226/n)**, strike £511 | found by 0.15 km recheck, £452 | £452 | 2 and 3 Jan |
| **2-5 Jan** (3 n) | **bookable**, 06:57:34-06:57:36Z, **£600 (£200/n)** | bookable, 06:59:04Z, £600 (strike £685) | £600 | 2 and 3 Jan |
| **3-5 Jan** (2 n) | **bookable**, 06:57:36-06:57:37Z, **£420 (£210/n)**, strike £473 | found by 0.15 km recheck, £420 | £420 | 3 Jan |
| 2-3 Jan (1 n) | not returned, 06:57:37-06:57:39Z | – | not returned | (min stay or closed, NOT VERIFIED) |
| 3-4 Jan (1 n, new) | not returned, 06:57:53-06:57:55Z | – | – | (same) |
| **15-18 Jan** (3 n) | **bookable**, 06:57:39-06:57:40Z, **£544 (£181.33/n)** | bookable, 06:59:56Z, £544 | £544 | **15, 16, 17 Jan** |
| 15-17 Jan (2 n) | **bookable**, 06:57:40-06:57:41Z, £403 | – | £403 | 15, 16 Jan |
| 16-18 Jan (2 n) | **bookable**, 06:57:41-06:57:43Z, £405 (strike £455) | – | £405 | 16, 17 Jan |
| 14-17 Jan (3 n) | **bookable**, 06:57:43-06:57:44Z, £543 (strike £618) | – | £543 | 15, 16 Jan |
| 16-19 Jan (3 n) | **bookable**, 06:57:44-06:57:46Z, £544 (strike £619) | – | £544 | 16, 17 Jan |
| 17-20 Jan (3 n) | **bookable**, 06:57:46-06:57:47Z, £540 (strike £614) | – | £540 | 17 Jan |
| 29-31 Dec, 31 Dec-2 Jan, 1-3 Jan | not returned, 06:57:47-06:57:53Z | not returned | not returned | booked |
| 4-7 Jan (control, open) | 1455 £562 (strike £640); **1657 £422** (strike £472), 06:57:50-06:57:52Z | 1455 £562; 1657 £422 | 1657 £442 | none |

- **Answer: yes on both, for the sixth day at identical totals.**
  - On 27 Dec at 06:57:32-06:57:37Z, 1455 was bookable on three stays covering the booked 2-3 Jan (£452 / £600 / £420).
  - At 06:57:39-06:57:47Z it was bookable on six stays covering the booked 15-17 Jan (£403-£544).
  - The synced 1657 is correctly closed on all of them.
- 1455 still takes **2-night stays** (2-4, 3-5, 15-17 and 16-18 Jan, plus 19-21 / 23-25 / 24-26 / 25-27 / 26-28 Jan in the wide searches). That breaks `listing_facts.P04.min_stay_rule` (never under 3).
- **Close 2-3 Jan and 15-17 Jan on 1455 today.** Then unlist or block 1455, or map it to 3562176 (t-p04-doublebook). The 2-4 Jan stay starts in 6 days.
- Price, for the record: `quality_premium(4.69, 4.83)` = -0.056. 1455 asks +26% to +33% over 1657 on the same open stays (4-7 Jan £187.33 vs £140.67). The action is closing nights, not price.

## Priority 3: P12 Mile End (handback unconfirmed, day 24)
- **Still on Airbnb? Yes.** Listing 1414703602412646285, 4.27 (15), quality bucket BOTTOM_10, is bookable on 12 of 19 stays. That includes **tonight 27-28 Dec at £411** (now min 1).
  - Not bookable: 29-31 Dec, NYE and 1-3 Jan (booked 28 Dec-6 Jan, Booking.com); 23-25, 24-26, 25-27 and 26-28 Jan (min 3).
- **Quality:** `quality_premium(4.27, 4.80)` = **-0.15** (cap). Comp median 4.80 from 25 reviews (gap -10).
- **`recommend`** (median stored-comp percentile **P25**, n 11):
  - 30 days, 30% vs 33%: **raise +5%**.
  - 60 days, 15% vs 24%: **fix-listing** ("behind market -9% while already at P25: conversion/visibility problem, not price").
- **60-day market position:** no open night under P25, and all 51 open nights are above P50 (median £195-208 vs P50 £171-179). 51 open nights 6 Jan-25 Feb = **£10,348** (26 Dec £10,369 to 24 Feb). Tonight's £336 is extra.

| Stay | Card £/n (26 Dec) | Room avg | Comp median (n), vs, pctl | Band median (n), vs | Supported (basis) -> room | Market | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **27-28 Dec** (tonight) | **411.00** (26-28 Dec 284) | **336.00** (+15% DSO, min 1) | none | 360 (1) THIN, +14.2% | (band n 1) -> 250-294 | **P88**; occ 60.2% vs STLY 82.4% | **Reyhan's +15% (26 Dec) sits above the only comparable and the market** |
| 29 Dec-3 Jan | booked | 331.5 / 318 / 276.5 | – | 337.5 (3) / 402 (3) / 311.5 (9) | n/a | P79-P83 | sold |
| **6-9 Jan** | 204.00 (203.00) | 201.00 | 253.50 (4), **-19.5%, P0** | 228.83 (16) | **+6% to +24%** -> 212-250 | P62 | Reyhan's -10% (24 Dec) goes against the comps |
| **8-11 Jan** (Fri-Mon) | 204.00 (198.67) | 201.00 | 253.50 (4), -19.5%, P0 | 220.33 (22) | **+6% to +24%** -> 212-250 | P62 | same DSO |
| **10-13 Jan** | 190.33 (184.67) | 183.33 (175.67) | 217.50 (6), **-12.5%, P33** | 201.00 (21) | -3% to +14% -> 178-210 (**now inside**) | P56 | engine +£21 on 10 Jan put it back inside |
| **15-18 Jan** (Fri-Mon) | 200.33 (199.67) | 196.33 | 225.00 (5), -11.0%, P20 | 223.00 (22) | -5% to +12% -> 187-221 | P60 | inside, low end |
| 18-21 Jan | 194.33 (194.33) | 188.67 | 217.50 (6), -10.7%, P33 | 211.67 (21) | -5% to +12% -> 179-211 | P60 | inside |
| 22-25 Jan (Fri-Mon) | 201.67 (210.67) | 198.00 | 225.00 (5), -10.4%, P20 | 224.00 (23) | -5% to +12% -> 188-221 | P62 | inside (card fell £9/n as 23-24 Jan entered the 28-day layer) |
| 26-28 Jan (30 days out) | not bookable (min 3) | 201.50 | 223.75 (4) | 196.50 (23) | n/a | P66 | – |
| **29 Jan-1 Feb** (Fri-Mon) | 236.00 (234.33) | 206.33 | 225.00 (5), +4.9%, P60 | 218.33 (21) | -19% to -5% -> 167-197 | P65 | card above range; hold room (28-day layer) |
| 5-8 Feb | 239.33 (239.33) | 210.33 | 253.50 (4), -5.6%, P50 | 236.67 (23) | -10% to +6% -> 189-223 | P64 | inside: hold |
| **12-15 Feb** (half-term weekend) | 247.00 (246.33) | 218.67 | 282.00 (3), -12.4%, P33 | 234.67 (18) | -3% to +14% -> 212-250 | P67 | inside: hold |

- **Tonight (27 Dec):** Reyhan's 26 Dec 19:55:46Z save (+15%, min 1) is live on Airbnb at £411. The evidence is thin: no stored comp is on sale, the band is one listing at £360, the market is P88 at 60% occupancy vs 82% STLY, and it was unsold at 07:00Z. It is **not supported by the comps**, but it is moot after tonight. It goes to Corentin with the other Reyhan P12 saves (a-reyhan-2312) as "confirm or revert". Under policy, nothing is proposed.
- **Continuing case (updates a-p12-hold):**
  - **6-9 Jan: Reyhan's -10% is still not supported** (P0, -19.5%; range starts at +6%). Back to 0%: 4 open nights, £803 -> £892, **+£89** list.
  - **10-14 Jan: weaker than on 26 Dec.** The engine raised 10 Jan by £21, so 10-13 Jan (£183.33) sits inside its range again (178-210) at P33. Undoing the -10% is still inside the range: -10% -> 0% gives £906 -> £1,007 (+£101); -10% -> -5% gives +£50. The minimum supported move is **-5%** (`recommend` 30-day raise +5%).
  - 15 Jan onwards: hold (inside).
  - Conditional expected (estimate): (£89 + £50) x 0.765 x 0.30 = **about £32** (26 Dec £43).
- **Handback-aware view:** under policy none of these nights is ours, so nothing is proposed. This sits with a-p12-handback-0412 (day 24): confirm the handback and close P12, or record that P12 continues.

## Numbers only: P01 (retired), P07, P09, P15
- **P01:** comp set retired. Nothing searched.
- **P07 Woolwich** (blocked on purpose; 1BR band only, no stored comps). Band medians: 27-28 Dec £161 (n 2); 29-31 Dec £230.75 (2); NYE £222 (1); 1-3 Jan £183.75 (4); 19-21 Jan £178.25 (4); 21-24 Jan £169 (5); 22-25 Jan £164.50 (6); 23-25 Jan £181.50 (5); 24-26 Jan £180.50 (4); 25-27 Jan £179.75 (4); 26-28 Jan £174.25 (6). Nothing proposed (policy).
- **P09 Greenwich** (handed back):
  - Comp medians: 19-21 Jan £200.50 (n 1; 1376679869251315227 not returned, was £143.50); 21-24 / 22-25 Jan £196.67 (3); 23-25 / 25-27 / 26-28 Jan £200.50 (1); 24-26 Jan £172 (2); none 27 Dec-3 Jan.
  - Ours 5.0 (5) vs comp median 4.545 (25.5 reviews): `quality_premium` +0.15. Ours is not returned on any stay (blocked).
  - 49956451, 52679401 and 1501211872839579235 are unpriced on every stay; 958156921765583815 is priced on 2 of 11.
- **P15 Devons Road** (second account):
  - Comp medians: 1-3 Jan £160 (n 1); 19-21 Jan £167.50 (5); 21-24 Jan £164.33 (6); 22-25 Jan £169 (6); 23-25 Jan £173.50 (5); 24-26 / 25-27 Jan £170.50 (5); 26-28 Jan £173.50 (5).
  - Comp median rating 4.84 (14 reviews). 1528442618668335413 unpriced on 11 of 11; 1371771992549776701 priced on 2 of 11.

## Summary per property
| Ref | Ours (Airbnb card £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P20 | 3-6 Jan 214.67; 5-7 Jan 231.50; 22-25 Jan 215; 25-28 Jan 233.33; 28-31 Jan 256.33; **17-22 Jan sold at 203.74 all-in** | 241.67-281 (n 6-12) | comps P20-P83 (median P40); market P47-P59 | 5.0 vs 4.705 | 6 vs 20 (-14) | tool +0.118; line x0.85 used | 53%/38% vs 28%/19% | raise +21.8% / raise +21.8% | **x0.85 line to median. 3-7 Jan -10% -> 0% (+£117); 16 Jan min 1 and 0% (orphan); 22-23 Jan -8% -> 0% (+£39); 24-26 Jan -4% (+£26); 27 Jan 0% (+£18). The new booking paid 0.850 x Smoobu (-£153.30 vs policy)** |
| P04 (1657) | 4-7 Jan 140.67; 8-11 Jan 142; 12-15 Jan 141.33; 22-25 Jan 144.67; 29 Jan-1 Feb 169.33; 5-9 Feb 166.75; 16-20 Feb 176 | 161.67-204.50 (n 3-7) | comps P20-P33 (median P25); market: 23 of 25 open January nights under P25 | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 37%/18% vs 19%/13% | raise +10% / raise +5% | **-15% to 0% vs median; today -11.5% to -30.9%. 4-14 and 18 Jan -10% -> +5% (+£246); 19-31 Jan -10% -> 0% (+£187); 1-17 Feb -5% -> -2% (+£77); 18-20 Feb +5% (band, +£53)** |
| P04 1455 (unsynced) | 180.33-226.50; sells over booked 2-3 Jan (£200-226/n) and booked 15-17 Jan (£180-202.50/n) | same | -18% to +18% vs comp median | 4.69 | 26 | -0.056 | | | **Close 2-3 Jan and 15-17 Jan now (day 58); never under 3 nights** |
| P12 | tonight 411; 6-9 / 8-11 Jan 204; 10-13 Jan 190.33; 15-18 Jan 200.33; 22-25 Jan 201.67; 12-15 Feb 247 | 217.50-282 (n 3-6) | comps P0-P60 (median P25); market P56-P88 | 4.27 vs 4.80 | 15 vs 25 (-10) | -0.15 | 30%/15% vs 33%/24% | raise +5% / fix-listing | **Handback-aware: nothing; Reyhan's 26 Dec +15% min 1 tonight goes to Corentin (confirm or revert, moot after tonight). Continuing: 6-9 Jan -10% -> 0% (+£89); 10-14 Jan -10% -> -5% (+£50; 0% also inside the range); from 15 Jan hold** |
| P01 | retired | n/a | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired |
| P07 | blocked on purpose | none (band £161-230.75) | n/a | n/a | n/a | n/a | n/a | n/a | nothing (policy) |
| P09 | handed back | 172-200.50 (n 1-3) | n/a | 5.0 vs 4.545 | 5 vs 25.5 | +0.15 | n/a | n/a | nothing to sell |
| P15 | second account | 160-173.50 (n 1-6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 27 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 58).** 27 Dec 06:57:32-06:57:37Z: 1455 sold 2-4 Jan £452, 2-5 Jan £600 and 3-5 Jan £420 over the booked 27 Dec-4 Jan stay. At 06:57:39-06:57:47Z it sold 15-18 Jan £544 and five other stays (£403-£544) over the booked 15-18 Jan stay. Totals are identical to 22-26 Dec, and it still takes 2-night stays. |
| **a-p20-dec-0212 / a-reyhan-1912 / a-reyhan-2312 (P20)** | New booking 17-22 Jan at 0.850 x Smoobu, P20 of comps, 4.3% under the line; the 16-21 Jan part is mostly sold. Re-sized: 3-7 Jan +£117, 22-23 Jan +£39, 24-26 Jan +£26, 27 Jan +£18 (£200 list, about £81 expected); 16 Jan orphan min 1. |
| **a-airbnb-rules** | Add the P20 17-22 Jan booking: 15% (£153.30) under policy at a 22-day lead, matching the visible strike on the cards; the rule behind it is NOT CHECKED. |
| **t-gapfill-2012** | New: P20 16 Jan is a one-night orphan (min 3, £213). |
| **a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012 (P04)** | No P04 save since 20 Dec 11:22:09Z. The engine cut 4-10 Jan by £6-9 more; 4-18 Jan is now 12 of 12 under market P25. Re-sized: +£246 / +£187 / +£77 / +£53 list. |
| **a-p12-handback-0412 / a-p12-hold / a-reyhan-2312** | Day 24, unconfirmed. **New: Reyhan saved 27 Dec +15% min 1 (26 Dec 19:55:46Z)**, live at £411, P88, unsold at 07:00Z. Continuing: 6-9 Jan to 0% (+£89); 10-14 Jan now inside its range after an engine +£21, so -5% minimum (+£50). P12 sold nothing on 26 or 27 Dec (to 06:54Z). |
| **a-tidy / PriceLabs auditor** | P20 17-21 Jan is still open in PriceLabs at the 27 Dec pull (06:54Z). The last P20 push (26 Dec 07:25:21Z) came before the booking. Not registered yet. |
| **t-pl-push-1811 (batch part)** | The P12 push at 26 Dec 19:56:13Z came 27 s after Reyhan's save. The P04 push at 27 Dec 06:32:51Z had no P04 save behind it. |
| **t-comps** | No comp replaced; all 44 pages live. P09 49956451 / 52679401 / 1501211872839579235 and P15 1528442618668335413 are unpriced; not replaced (no inventory of ours). PriceLabs Competitor Listings is not enabled, so RGI cannot be measured. |

## Comp tables
Airbnb all-in £/night incl. cleaning, checked 2026-12-27 06:57:32-07:23:50Z.
- "(26 Dec x)" = the same comp and stay on 26 Dec where it differs by more than £1 (for P20, from comp-west's 26 Dec rows).
- `*` = found by the 0.3 km recheck (0.15 km for ours). "–" = not returned (booked, unavailable or min stay).
- Differentiators are carried from listing-page reads (25 Oct-26 Dec). Superhost, Guest favourite, rating, reviews and capacity were read today.
- Full source per row (platform, URL, stay dates, search party, displayed total, cleaning included, check time): `data/snapshots/2026-12-27/comps.csv`. Cancellation policy: NOT CHECKED.

### P20 Waterford Court 2BR, Airbnb capacity 6 (policy max 4) (ours: Airbnb 1791529331262420081, 5.0 (6)); 1.0 km box, search party 4; comp ids as comp-west 26 Dec

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 27 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-11 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 17 Jan-22 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan | 25 Jan-28 Jan | 26 Jan-28 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 12 Feb-15 Feb | 15 Feb-18 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Superhost/Guest fav | – | – | – | – | 281 | – | 281 | 281* | 281 | 277.8 | – | 281 | 281 | – | – | – | 281 | – | 281 | – | 281 | 281 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.34 | 4 | 4.88 (24) | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec (held); Guest fav | – | – | – | – | – | 243.5 | 227.67 | 227.67 | 227.67 | 215 | 243.5 | 227.67 | 227.67 | 243.5 | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 | 243.5 | 227.67 | 227.67 | 227.67* |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking; - | – | – | – | – | 294.67* | 304.5 | 294.67* | 294.67* | 294.67 | 286.6 | 304.5 | 294.67 | 294.67 | 304.5 | 304.5 | 304.5 | 294.67 | 304.5 | – | – | – | – | 349.67 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | Lift; 2 bath; - | – | – | – | – | 267.67 (26 Dec 276.33) | – | 256.33 | – | – | – | – | – | – | – | – | – | – | – | – | – | 295 | 304.33 | 291.33* (26 Dec 303) |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath; - | – | – | – | – | 382.67 | – | 382.67 | 382.67 | 382.67 | 378.6 | – | 382.67* | 382.67 | – | – | – | 382.67 | – | 382.67 | – | 382.67 | 382.67 | 382.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.55 | 4 | 4.41 (17) | Paid parking; - | – | – | – | – | – | 247 | 227 | – | – | 211.2 | 247 | 227 | 227 | 247 | 247 | 247* | 227 | 247 | 227 | 247 | 227 | 276.33 | 261.67 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony; - | – | – | – | – | 333.33 | – | 333.33 | 333.33 | 333.33 | 327.8 | – | 333.33 | 333.33 | – | – | – | 333.33 | – | 333.33 | – | 333.33 | 333.33 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | Lift/paid parking/balcony; - | – | – | – | – | 200.33 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 218.67 | 202 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | Lift/Thames view; Superhost; free cancellation; Superhost | – | – | – | – | 174.67 | 188 | 174.67 | 174.67 | 174.67 | 164 | 188 | 178.33 | 178.33 | 192.5 | 188 | 184.5 | 172 (26 Dec 169.67) | 184 | 172.67 | 188.5 | 172.33 | 178.67 | 169.67 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.27 | 5 | 4.58 (78) | Parking (title); kept since 23 Dec; - | – | – | – | – | 209 (26 Dec 212.33) | 216.5 | 231 | 210.33 | 202.33 | 190.8 | 198 | 210.33 | 210.33 | 210.5 | 212* | 226 | 222 | 226 | 241.67 | 255.5 | 241.67 | 237.33 | 218 |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Superhost/Guest fav | – | 390 | 390 | 362.5 | 298.33 | 310 | 315 | 315 | 306.67 | 279 | 310 | 306.67 | 315 | 335 | 322.5 | 310* | 290 | 310 | 306.67 | 335 | 315 | 315 | 290 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.58 | 4 | 4.33 (21) | Lift/balcony/paid parking; - | – | – | – | – | 238* (26 Dec 229) | 240.5 (26 Dec 231.5) | 229 | 229* (26 Dec 233) | 229 | 223 | 231.5 | 229 (26 Dec 230.33) | 229* | 231.5 | 231.5 | 231.5 | 229 | 231.5 | 229 | 231.5 | 229 | 229 | 229 |
| **Ours 1791529331262420081** | | | | | not returned | not returned | not returned | not returned | **214.67** | **231.5** | not returned | not returned | not returned | not returned | not returned | not returned | **215** | not returned | not returned | not returned | **233.33** | not returned | **256.33** | **285.5** | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | | – | 375.5 | 376 | 331 | 215 | 204.5 | 202.67 | 206.67 | 201 | 204.4 | 209.5 | 220.33 | 215.67 | 212.5 | 200.5 | 200.5 | 203.67 | 204.5 | 229 | 233.5 | 224.67 | 234 | 219 |
| **Comp median (n)** | | | | | **–** (0) | **390** (1) | **390** (1) | **362.5** (1) | **274.34** (10) | **243.5** (7) | **256.33** (11) | **281** (9) | **281** (9) | **250.4** (10) | **243.5** (7) | **255** (10) | **255** (10) | **243.5** (7) | **243.5** (7) | **243.5** (7) | **255** (10) | **243.5** (7) | **241.67** (9) | **245.25** (6) | **261.33** (10) | **276.33** (11) | **271.34** (12) |
| **Band median (n)** | | | | | 401 (1) | 417.5 (2) | 436 (2) | 312.25 (10) | 245.17 (28) | 259.5 (23) | 245.33 (33) | 245 (29) | 245 (31) | 223.2 (35) | 250 (20) | 242.17 (30) | 259.17 (28) | 259.5 (19) | 247 (21) | 237 (19) | 251.67 (31) | 245.25 (20) | 245.33 (29) | 251.25 (14) | 245.33 (27) | 253.83 (30) | 258.34 (32) |
| **Pctl vs comps (vs median)** | | | | | – | – | – | – | P30 (-21.8%) | P29 (-4.9%) | – | – | – | – | – | – | P20 (-15.7%) | – | – | – | P50 (-8.5%) | – | P56 (+6.1%) | P83 (+16.4%) | – | – | – |
| PriceLabs market pctl (room) | | | | | – | P75 | P77 | P76 | P55 | P53 | P52 | P51 | P51 | P52 | P54 | P56 | P55 | P54 | P49 | P47 | P49 | P49 | P58 | P59 | P56 | P58 | P53 |

### P04 Barking 2BR, sleeps 6 (ours: synced 1657859794156786222, 4.33 (12); unsynced 1455876748739910219, 4.69 (26)); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 27 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 2 Jan-4 Jan | 2 Jan-5 Jan | 3 Jan-5 Jan | 4 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan | 25 Jan-28 Jan | 26 Jan-28 Jan | 29 Jan-1 Feb | 5 Feb-9 Feb | 12 Feb-15 Feb | 16 Feb-20 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | – | – | – | – | – | – | 261 | 261 | 261 | 261 | – | 261 | 261 | – | – | – | 261 | – | 261 | 256.25 | 260 | 256.25 |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (13) | added 21 Dec (replaced 985683261536682900); differentiators NOT READ; - | – | – | – | – | – | 118.67 (26 Dec 121) | – | 113 (26 Dec 115) | 119.67 | 111.33 | 115.33 | 109.33 | 119 | 115.33 | 115.67 | 124 | 120 | 120.5* | 111 | 121 | 118 | 112.25 | 121.67* | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (34) | Free parking; Superhost/Guest fav | – | – | – | – | – | – | – | – | 121.33 (26 Dec 124.33) | – | – | 143.67 (26 Dec 146.67) | – | – | – | – | – | – | 140.33 (26 Dec 143) | – | 149.67 (26 Dec 151) | – | – | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.74 (43) | Free parking; Superhost | – | – | – | 211.5 | 211.5 | 210 | 211.5 | 210 | 210 | 210 | – | – | – | – | 208.33 | 210 | 210 | 210 | 208.33 | 210 | 208.33 | 188.5 | 212.33 | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | – | – | – | – | – | – | 207 | 207 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | – |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (32) | Parking (in name); - | – | – | – | – | – | – | – | – | 184 | – | – | 161.67 | 170.5 | – | – | – | 178.5 | 178.5 (26 Dec 170.5) | 167 (26 Dec 161.67) | 170.5 | 172.67 | 168.5 | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.9 (21) | Free street parking; Superhost/Guest fav | – | – | – | – | 214.5 | 193.67 | 202 | 185.33 | 193.33 | – | – | – | – | – | – | 208 | 202 | 202 | 185.33 | 202 | 193.33 | – | – | – |
| **Ours 1657859794156786222 (synced)** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **140.67** (26 Dec 147.33) | **142** (26 Dec 147) | **141.33** | not returned | **143** | not returned | **145.67** | **144.67** (26 Dec 150) | not returned | not returned | not returned | **162.33** (26 Dec 163.67) | not returned | **169.33** (26 Dec 167.67) | **166.75** (26 Dec 165.25) | not returned | **176** |
| Room (PriceLabs), avg/n | | | | | – | 144.5 | 149 | 141.5 | 133 | 129.33 | 126 | 122 | 123.67 | 122.67 | 125.67 | 125 | 126 | 128.33 | 127 | 126.5 | 125 | 125 | 127.67 | 128.5 | 135.33 | 145.75 | 149.33 | 156 |
| **1455876748739910219 (unsynced, ours)** | | | | | not returned | not returned | not returned | not returned | **226*** | **200** | **210*** | **187.33** | **180.33** | **182** | **181.33** | **180.67** | **201.5** | **183*** | **182.67** (26 Dec 191) | **202** (26 Dec 214.5) | **212** (26 Dec 224.5) | **226** | **206** | **226.5** | **209** | **205.25** | **215.33** | **211** |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **211.5** (1) | **213** (2) | **193.67** (3) | **207** (3) | **196.17** (4) | **193.33** (7) | **204.5** (4) | **199** (3) | **161.67** (5) | **170.5** (3) | **199** (3) | **203.67** (4) | **203.5** (4) | **199** (5) | **199** (5) | **185.33** (7) | **199** (5) | **193.33** (7) | **188.5** (5) | **205.67** (4) | **256.25** (1) |
| **Band median (n)** | | | | | 230 (1) | 257 (1) | – (0) | 183.25 (2) | 197.5 (7) | 178 (8) | 185.5 (7) | 205.33 (14) | 197.83 (16) | 204.5 (16) | 220.33 (14) | 196.67 (17) | 165.5 (8) | 202 (13) | 206.5 (12) | 214 (14) | 207 (15) | 208.5 (14) | 199 (17) | 208.5 (14) | 199 (15) | 190 (15) | 225 (13) | 230.88 (14) |
| **Pctl vs comps (vs median)** | | | | | – | – | – | – | – | – | – | P25 (-28.3%) | P29 (-26.6%) | P25 (-30.9%) | – | P20 (-11.5%) | – | P33 (-26.8%) | P25 (-29.0%) | – | – | – | P29 (-12.4%) | – | P29 (-12.4%) | P20 (-11.5%) | – | P0 (-31.3%) |
| PriceLabs market pctl (room) | | | | | – | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P33 | P35 | P37 |
| **Pctl vs comps (vs median) 1455** | | | | | – | – | – | – | P100 (+6.1%) | P67 (+3.3%) | P67 (+1.4%) | P50 (-4.5%) | P29 (-6.7%) | P25 (-11.0%) | P33 (-8.9%) | P60 (+11.8%) | P100 (+18.2%) | P33 (-8.0%) | P25 (-10.3%) | P50 (-0.7%) | P100 (+6.5%) | P100 (+13.6%) | P71 (+11.2%) | P100 (+13.8%) | P86 (+8.1%) | P80 (+8.9%) | P75 (+4.7%) | P0 (-17.7%) |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 27 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan | 26 Jan-28 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb | 12 Feb-15 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 237.5 | 225 | 225 | 237.5 | 237.5 | 237.5 | 237.5 | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | – | – | – | – | 283.33* | 293.33 | 280* | 293.33 | 276.67 | – | 290 | 293.33 | – | – | – | – | 293.33 | 358.67 | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.87 (82) | none listed; Superhost | – | – | – | – | – | – | 147.67 (26 Dec 145.33) | 162.33 | 151.67 | – | – | – | – | – | – | – | 147 (26 Dec 145.67) | 161.33 (26 Dec 159) | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.8 (25) | none listed; Superhost | – | – | – | – | 210* | 210* | 210* | 210 | 210 | 210 | 210 | 210 | 210 | 210 | 210 | 210 | 218.33 | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | – | 1035 (excl.) | 1035 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035* (excl.) | 1035 (excl.) | 1035 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - | – | – | – | – | 282 | 282 | 282 | 282 | 282 | 282* | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | – | – | – | – | – | 185.67 | – | 185.67 | 195.5 | 199.67 | 199.67 | 206 | 195.5 | 195.5 | 195.5 | – | – | – |
| **Ours 1414703602412646285** | | | | | **411** | not returned | not returned | not returned | **204** | **204** (26 Dec 198.67) | **190.33** (26 Dec 184.67) | **200.33** | **194.33** | **209.5** | **201.33** | **201.67** (26 Dec 210.67) | not returned | not returned | not returned | not returned | **236** (26 Dec 234.33) | **239.33** | **247** |
| Room (PriceLabs), avg/n | | | | | 336 | 331.5 | 318 | 276.5 | 201 | 201 | 183.33 | 196.33 | 188.67 | 192 | 197.67 | 198 | 197 | 190 | 194.5 | 201.5 | 206.33 | 210.33 | 218.67 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **253.5** (4) | **253.5** (4) | **217.5** (6) | **225** (5) | **217.5** (6) | **223.75** (4) | **225** (5) | **225** (5) | **223.75** (4) | **223.75** (4) | **223.75** (4) | **223.75** (4) | **225** (5) | **253.5** (4) | **282** (3) |
| **Band median (n)** | | | | | 360 (1) | 337.5 (3) | 402 (3) | 311.5 (9) | 228.83 (16) | 220.33 (22) | 201 (21) | 223 (22) | 211.67 (21) | 210 (13) | 215.33 (23) | 224 (23) | 226 (17) | 206.5 (17) | 203.25 (18) | 196.5 (23) | 218.33 (21) | 236.67 (23) | 234.67 (18) |
| **Pctl vs comps (vs median)** | | | | | – | – | – | – | P0 (-19.5%) | P0 (-19.5%) | P33 (-12.5%) | P20 (-11.0%) | P33 (-10.7%) | P25 (-6.4%) | P20 (-10.5%) | P20 (-10.4%) | – | – | – | – | P60 (+4.9%) | P50 (-5.6%) | P33 (-12.4%) |
| PriceLabs market pctl (room) | | | | | P88 | P83 | P83 | P79 | P62 | P62 | P56 | P60 | P60 | P61 | P61 | P62 | P63 | P60 | P63 | P66 | P65 | P64 | P67 |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (5); handed back); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 27 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan | 26 Jan-28 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – | – | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – | – | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | – | – | – | – | 131.67* | 131.67 | – | 143.5 | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | – | – | – | – | 200.5 | 196.67 | 196.67 | 200.5 | 200.5 | 200.5 | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.29 (24) | none listed; - | – | – | – | – | – | – | – | – | – | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | – | – | – | – | 242.67* | 242.67* | – | – | – | – |
| **Ours 1681417771483132994** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | | – | 191.5 | 187.5 | 173 | 144.5 | 144.67 | 137 | 134 | 123.5 | 123.5 | 130.5 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **200.5** (1) | **196.67** (3) | **196.67** (3) | **200.5** (1) | **172** (2) | **200.5** (1) | **200.5** (1) |
| **Band median (n)** | | | | | – (0) | – (0) | – (0) | 154 (2) | 188 (10) | 155 (15) | 153.83 (14) | 189.25 (14) | 189.5 (10) | 181.75 (12) | 180.75 (14) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no stored comps, band only); 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 27 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan | 26 Jan-28 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Room (PriceLabs, Blocked), avg/n | | | | | – | 202.5 | 215.5 | 206 | 214 | 221 | 218.67 | 217.5 | 209.5 | 207.5 | 211 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) |
| **Band median (n)** | | | | | 161 (2) | 230.75 (2) | 222 (1) | 183.75 (4) | 178.25 (4) | 169 (5) | 164.5 (6) | 181.5 (5) | 180.5 (4) | 179.75 (4) | 174.25 (6) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 27 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 1 Jan-3 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 23 Jan-25 Jan | 24 Jan-26 Jan | 25 Jan-27 Jan | 26 Jan-28 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - | – | – | – | – | 170.5 | 176.33 | 176.33 | 183 | 170.5 | 170.5 (26 Dec 190) | 190* |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; Superhost/Guest fav | – | – | – | – | – | 165 (26 Dec 179) | 172.33 (26 Dec 179) | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.87 (15) | Paid parking; Superhost | – | – | – | 160 | 135* | 151.67 | 151.67 | 147.5 | 135 | 135* | 135 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | – | – | – | – | 167.5 | 163.67 (26 Dec 159.67) | 165.67 (26 Dec 159.67) | 173.5* (26 Dec 167.5) | 173.5* (26 Dec 167.5) | 173.5 (26 Dec 167.5) | 173.5 |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (26) | Free parking; Guest fav | – | – | – | – | 181 | 181* | 181* | 181 | 181 | 181 | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | – | – | – | 122.5* | 115.67 | 116.67* | 125.5 | 124 | 122.5 | 122.5 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **160** (1) | **167.5** (5) | **164.33** (6) | **169** (6) | **173.5** (5) | **170.5** (5) | **170.5** (5) | **173.5** (5) |
| **Band median (n)** | | | | | – (0) | – (0) | – (0) | 160 (3) | 154 (11) | 157.67 (8) | 169 (8) | 147.5 (7) | 139.5 (12) | 149.75 (8) | 130.5 (12) |

Data gaps:
- **Booking.com and Vrbo, all refs: NOT CHECKED.** This includes whether P12's nights, P20's 17-21 Jan and 1455's booked nights are on sale there. I did not try any bot-check bypass; the proxy refuses Vrbo (HTTP 403).
- **P20 17-22 Jan booking:**
  - The booking time is NOT CHECKED. That it was priced off the post-07:25:21Z Smoobu rates (£1,022) is inferred from the exact 0.8500 match.
  - Which Airbnb/Smoobu rule took the 15% is NOT CHECKED (the Airbnb price breakdown was not read).
  - The no-DSO and no-OBA figures are estimates.
  - Whether PriceLabs has registered the booking since 06:54Z is NOT CHECKED.
- **P12 tonight:** that Smoobu/Airbnb carry £336 (and not `user_price` £261) is inferred from the £411 / £461 card with £125 cleaning. P12's cleaning fee on this stay is NOT VERIFIED.
- **1455 calendar:** only the searched stays were tested. Whether the 2-3 / 3-4 Jan one-night misses are min stay or closed: NOT VERIFIED. The cause of 1455's own £8-12/n falls on 22-26 Jan: NOT CHECKED.
- **Engine moves** (P04 4-10 Jan -£6 to -£9, 11 Jan +£8, 26 Jan -£7; P12 10 Jan +£21, 25 Jan -£10, 24 Feb -£9; P20 -£1 to -£7): cause NOT CHECKED (no `reason` call). The P20 OBA size is carried from comp-west (inference).
- **Sized deltas** use `price / (1 + current %) x (1 + new %)` on today's PriceLabs prices, before Airbnb's layers and any min-price floor. These are estimates.
- **Band ratings:** 254 of 353 band listings carry their rating and review count from the 26 Dec page read; 99 were read today.
- **Cancellation policy and listing-page differentiators** (view, balcony, lift, parking, floor): NOT CHECKED today; carried from 25 Oct-26 Dec. The differentiators of P04 comp 1561622457725657732 have never been read.
- **Thin samples:**
  - P04: NYE and 1-3 Jan comp n 0-2; 16-20 Feb comp n 1 (band n 14 used, labelled).
  - P12: tonight comp n 0, band n 1.
  - P20: 29 Dec-3 Jan comp n 0-1.
  - P09 and P15: n 0-6. P07: band only.
- A not-returned row can mean booked, unavailable or min stay; which one is NOT VERIFIED (418 rechecks run). P09 1501211872839579235 and P15 1528442618668335413 are not returned on any stay; whether they are inactive is NOT VERIFIED (pages live).
- **P20 overlap with comp-west:** if comp-west also priced P20 today, `comps.csv` holds two P20 row sets (filter on source `comp-east`).
- Market percentiles for P07, P09 and P15: NOT CHECKED (no call; nothing to sell).
