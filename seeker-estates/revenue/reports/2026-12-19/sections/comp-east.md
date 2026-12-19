# Competitor positioning: EAST batch (D = 2026-12-19)

Batch: P01, P04, P07, P09, P12, P15 (plus 1455, the unsynced Airbnb copy of P04).
- **P01 and P07 are blocked** (P07 on purpose, policy `intentional_blocks`; P01 inside its handback block set, last night 20 Dec). Numbers only.
- **P15** has no listing of ours (reference only). **P09** was handed back on 26 Nov (numbers only).
- **P12**: policy `handbacks.P12` says the last night was 13 Dec (a-p12-handback-0412, **day 16**). Airbnb still sells P12 on every open stay checked. P12 is shown both ways: handback-aware (nothing proposed) and continuing.

**Method (same rules and definitions as 18 Dec)**
- **Comp ids:** the same stored set as 12-18 Dec (`stored_ids.json` carried from scratchpad `comp-east18` to `comp-east19`). **No comp replaced:** all 42 stored/our listing pages are live. Day-over-day moves are against the 18 Dec rows in `data/snapshots/2026-12-18/comps.csv` and yesterday's tables. In the cells, "18 Dec x" means a move of more than £1 on the same stay.
- **Stays:** tonight **19-21 Dec** (kept for trend); **midweek Tue-Thu 22-24 Dec**; **next Fri-Sun 25-27 Dec**; **30 days out 18-20 Jan** (new; replaces 17-19 Jan, which is kept as an extra). P12 also 20-23 / 21-24 / 23-26 / 24-27 / 25-28 Dec, the remaining gap 19-28 Dec (9 n), 6-9 / 10-13 / 14-17 / 17-19 / 18-21 Jan. P04 also 20-23 / 20-24 / 21-24 Dec, 2-4 / 3-5 Jan (1455 check), 4-7 / 9-12 / 11-14 / 13-16 / 17-19 / 18-21 / 25-28 Jan. P01, P07, P09, P15: the 4 core stays only. 18-20 Dec and 18-21 Dec are dropped (check-in passed).
- **Access:** public Airbnb pages only. **47 wide searches, 0 failures** (06:57:05-07:01:33Z, paginated to the end; boxes 1.3 km P01/P12/P15, 2.5 km P04, 1.8 km P09, 1.0 km P07; search party 4 for 2BR, 3 for 1BR). **232 rechecks** of stored comps/our listings missing from a wide search, in a 0.3 km box (0.15 km for ours), 07:02:55-07:08:22Z, 0 failures, 7 hits. **336 listing pages** (42 stored/ours 06:59:00-07:00:02Z; 294 band 07:02:56-07:09:46Z, 0 failures) for rating, review count, capacity and Superhost/Guest favourite. **8 one-night 0.15 km checks** on 1455 and 1657 (19-20 Dec, 2-3 and 3-4 Jan; 07:11:39-07:11:49Z). **Booking.com and Vrbo: NOT CHECKED** (no bot-check bypass). Cancellation policy: NOT CHECKED.
- **Price basis:** Airbnb prices are the search-card total divided by nights (after visible discounts; cleaning fee and Airbnb fee **included**; no separate taxes shown). PriceLabs (`prices.csv` 19 Dec) is **room only, cleaning excluded**. **Smoobu = PriceLabs on every P12/P04 night used.** 19 Dec is not in `prices.csv`, so the 19 Dec room comes from `get_neighbourhood_data` `final_price` (P12 261, P04 168, P01 212, P07 200).
- **Reference band (not comps):** every Airbnb listing in the same searches with the same bedroom count, 10+ reviews (from its listing page), inside the radius. Ours and anything over £1,000/n are excluded.
- **Supported** = comp median x (1 + `quality_premium`) up to comp median. This needs comp n 3+; otherwise the band median is used and labelled, and n under 3 is marked thin. The range is converted to a PriceLabs room price with that stay's own room/card ratio (approximate).
- **PriceLabs (read-only, 6 calls, all status 200):** `get_user_logs` (listing: P12, P04, P01, P07, P09; 18-19 Dec); `get_listing_date_overrides` P12 and P04; `get_neighbourhood_data` detail P12, P04, P01, P07 (saved in scratchpad `comp-east19/dl`). **Rule slip:** the first two calls (`get_user_logs` and the P12 overrides) went out in one message, against the one-call-per-message rule. Both are read-only and returned normally. Every later call was sent alone. Smoobu was not called.
- **Data written:** `data/snapshots/2026-12-19/comps.csv` already existed (3,163 lines, written by other agents today). Under `flock` on `.comps.csv.lock` I appended **818 rows** (3,981 lines after, all 11 columns): **309 `comp-east`** (every stored comp x stay; NOT RETURNED rows are kept with a blank price; 29297702 is kept with a blank price and excluded), **404 `east-refband`** (ref `Pxx:band`), and **105 `east-ours`** (ref `Pxx:ours`: Airbnb cards incl. 1455, not-returned rows and the 8 one-night checks; PriceLabs room rows for P12/P04/P01/P07/P09). `date` = check-in. The stay, search party, totals, strike price, check time and search URL are in `source`. No reservation guest data ("adults" in URLs is a search parameter).

## What changed since 18 Dec (this batch)
**1. Reyhan made one more P12 Date Specific Override on 18 Dec.** This is the only listing log for P01/P04/P07/P09/P12 since 18 Dec (`get_user_logs`), and it matches the override `updated_at`.

| created_at (18 Dec) | Listing | Dates | Change now in force | Was | Room today (18 Dec) |
|---|---|---|---|---|---|
| **12:27:05Z** | **P12** | **20-22 Dec -8%, min 2** | in force (P12 push 12:28:05Z, `listings.csv` `last_push`) | -5% min 2 (17 Dec 16:36Z save) | 235/236/230 (244/244/234) |

- **This is the second P12 cut on 20-22 Dec in two days** (17 Dec save: 20 Dec -2% to -5%, 21-22 Dec +5% to -5%; 18 Dec save: all three to -8%). 19 Dec and 23 Dec stay at -5% min 2. The other P12 overrides are unchanged: 24-25 Dec +10% min 3, 26-27 Dec +5% min 2 (15 Dec); 28 Dec-1 Jan min 5; -5% on 2-9, 15-16, 22-31 Jan and Feb; min 2 on 10-14 and 17-21 Jan.
- **P04 overrides are unchanged since 17 Dec** (20-23 Dec -7% min 2; 4-7 and 10-14 Jan -6%; 2-3, 8-9, 15-31 Jan -5%, min 3; 24-26 Dec -5% min 3; 27 Dec-1 Jan -5% min 5/7; 1 Jan and 1-17 Feb -2% min 4).

**2. Our P12 Airbnb cards fell 2-8% on almost every stay** (room down in PriceLabs): 20-23 Dec £687 (was £703); 21-24 Dec £684 (£698); 22-24 Dec £479 (£487); 23-26 Dec £749 (£766); 24-27 Dec £786 (£802); 25-28 Dec £803 (£829). January fell more: 6-9 Jan £597 (£619), 10-13 Jan £602 (£624), **14-17 Jan £609 (£663, -8%)**, because the room fell from 205/202/206 to 196/192/196 and from 211 to 199-202 on 14-16 Jan. **Exception: tonight's 19-21 Dec card rose to £547 from £621 (£273.50/n; 18 Dec £514 = £257/n)** while the room fell (261/235 vs 264/244). This is the same same-day pattern as on 16-18 Dec. Why: NOT VERIFIED.

**3. P04 comp 1577633201778145138 fell again:** January stays £170-183/n (18 Dec £189-211; 17 Dec £273-275). P04 comp 985683261536682900 returned no price on any of 16 stays (day 2; listing live, 4.82 from 17 reviews): kept, watched. 1387112821878102742 now shows Guest favourite. P01 comp 1418178473526356202 has 24 reviews (23 yesterday).

**4. Market (PriceLabs, room basis):** P12 2BR 162/206/248/302 (n 122; 18 Dec 162/205/248/304). P04 2BR 143/174/219/274 (n 91; 18 Dec 143/175/216/260, n 92). Booked next 30/60 (`pl_kpis` 19 Dec): **P12 30%/15% vs market 36%/25% (unchanged)**; **P04 43%/22% vs 23%/14%** (18 Dec 47%/23%). P12 22-24 Dec is now **P55** (P57), 20-23 Dec **P60** (P63) and 21-24 Dec **P57** (P60). P04 9-12 Jan is still at or below P25, and 4-14 Jan sits at P26-P27.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 19 Dec; room basis)
These are market bands, not comps. Compsets: P12 NL 2-3BR (2BR 162/206/248/302, n 122); P04 NL 1-3BR (2BR 143/174/219/274, n 91); P01 NL (2BR 212/265/328/425, n 144); P07 NL (1BR 102/122/141/178, n 95). P09/P15: NOT CHECKED (no call; numbers only / no listing).

| Ref | Booked 30/60 vs market (`pl_kpis` 19 Dec) | Ours vs daily market (stay average, interpolated) |
|---|---|---|
| P12 | 30% / 15% vs 36% / 25% | 19-21 Dec £248: P66; 20-23 Dec £233.67: **P60**; 21-24 Dec P57; **22-24 Dec £231: P55**; 23-26 Dec P65; 24-27 Dec P71; **25-27 Dec £278: P71**; 25-28 Dec P74; 19-28 Dec £258: P66; 6-9 Jan P53; 10-13 Jan P57; 14-17 Jan P55; 17-19 Jan P60; **18-20 Jan £205: P62**; 18-21 Jan P63 |
| P04 | 43% / 22% vs 23% / 14% | 19-21 Dec (booked) P49; 20-23 Dec £158: P46; 20-24 Dec P45; 21-24 Dec P45; **22-24 Dec £158.50: P44**; 25-27 Dec (booked) P47; 4-7 Jan £123.67: P27; **9-12 Jan £121.67: at or below P25**; 11-14 Jan P26; 13-16 Jan P30; 17-19 Jan P30; **18-20 Jan £135: P33**; 18-21 Jan P35; 25-28 Jan P35 |
| P01 | 100% / 100% vs 32% / 22% (blocked) | 19-21 Dec £198: P28; 22-24 Dec £191: at or below P25; 25-27 Dec £225.50: P39; 18-20 Jan £199.50: P51 |
| P07 | 100% / 100% vs 26% / 18% (blocked) | 19-21 Dec £188: **P75**; 22-24 Dec £165: P60; 25-27 Dec £191: P67; 18-20 Jan £191: **P84** |

## Priority 1: P12 Mile End
- **Still on Airbnb? Yes, day 16.** Airbnb 1414703602412646285, 4.27 (15), is bookable on **14 of 15 stays, including tonight (19-21 Dec, £547 from £621) and the whole remaining gap 19-28 Dec (9 n, £2,124 from £2,472).** The one miss has a known cause: 25-27 Dec is 2 nights against min 3 on 25 Dec. 28 Dec-5 Jan is booked (not new; reservations unchanged).
- **Quality:** `quality_premium(4.27, 4.815)` = **-0.15** (cap). Ours is 4.27 from 15 reviews; the comp median is 4.815 from 26.5 (gap -11.5). Supported: comp (or band) median x 0.85-1.00.
- **`recommend`** (median stored-comp percentile across stays P20): 30 days **fix-listing** ("behind market -6% while already at P20: conversion/visibility problem, not price"); 60 days **fix-listing** ("behind market -10% while already at P20").

| Stay | Airbnb card (£ total, £/n all-in) | Room PriceLabs = Smoobu | Comp median (n), ours vs, pctl | Band median (n), ours vs, pctl | Supported room (basis) | Market pctl | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **19-21 Dec** (tonight) | £547 from £621 (273.50) | 261/235 | none (0) | 316.00 (2), -13.4%, P50 | 244-287, -2% to +16% (band n 2, thin) | P66 | thin; no call |
| 20-23 Dec | £687 (229.00) | 235/236/230 | 288.00 (1), -20.5% | 270.66 (8), -15.4%, P25 | 235-276, **+1% to +18%** (band n 8) | P60 | **hold to +8%: Reyhan's -8% not supported** |
| 21-24 Dec | £684 from £779 (228.00) | 236/230/232 | 231.16 (2), -1.4% | 256.50 (10), -11.1%, P30 | 222-262, **-4% to +13%** (band n 10) | P57 | **hold to +5%** |
| **22-24 Dec** (midweek) | £479 from £541 (239.50) | 230/232 | none (0) | 259.50 (7), -7.7%, P43 | 213-250, **-8% to +8%** (band n 7) | **P55** | **hold** |
| 23-26 Dec | £749 (249.67) | 232/275/275 | 310.67 (2), -19.6% | 265.84 (12), -6.1%, P42 | 236-278, **-10% to +7%** (band n 12) | P65 | hold |
| 24-27 Dec | £786 (262.00) | 275/275/281 | 383.33 (1), -31.7% | 262.00 (9), 0.0%, P44 | 235-277, **-15% to 0%** (band n 9) | P71 | **about -7%** |
| **25-27 Dec** (next Fri-Sun) | not bookable (2 n vs min 3) | 275/281 | none (0) | 250.50 (7) | n/a | **P71** | n/a |
| 25-28 Dec | £803 from £918 (267.67) | 275/281/297 | 393.33 (1), -31.9% | 264.16 (8), +1.3%, P62 | 239-281, **-16% to -1%** (band n 8) | P74 | **about -8%** |
| 19-28 Dec (remaining gap, 9 n; weekly -15% in the card) | £2,124 from £2,472 (236.00) | avg 258.00 | none (0) | 216.89 (3) | not comparable (weekly discount) | P66 | n/a |
| 6-9 Jan | £597 (199.00) | 196/192/196 | 253.50 (4), -21.5%, P0 | 225.00 (19), -11.6%, P16 | 211-248, **+8% to +27%** (comp n 4); band n 19: about -4% to +13% | P53 | **about +8%** (where comp and band overlap) |
| 10-13 Jan | £602 (200.67) | 198/194/198 | 222.50 (6), -9.8%, P33 | 204.33 (20), -1.8%, P45 | 185-218, **-6% to +11%** | P57 | **hold** |
| 14-17 Jan | £609 (203.00) | 202/199/198 | 230.00 (5), -11.7%, P20 | 228.67 (19), -11.2%, P21 | 192-226, **-4% to +13%** | P55 | hold to +5% |
| 17-19 Jan (min 2) | £487 (243.50) | 200/202 | 216.50 (2), +12.5% | 222.00 (16), +9.7%, P69 | 156-183, **-22% to -9%** (band n 16) | P60 | **about -10%** |
| **18-20 Jan** (30 days out, min 2) | £494 (247.00) | 202/208 | 216.50 (2), +14.1% | 222.00 (16), +11.3%, P69 | 157-184, **-24% to -10%** (band n 16) | **P62** | **about -10%** |
| 18-21 Jan | £711 (237.00) | 202/208/213 | 222.50 (6), +6.5%, P67 | 222.00 (20), +6.8%, P70 | 166-195, **-20% to -6%** (comp n 6) | P63 | **about -10%** |

- **Reyhan's 18 Dec -8% on 20-22 Dec goes against the evidence.** On 20-23 Dec the band (n 8) puts us at P25, 15% under its median, and the supported room is 235-276, entirely above today's 233.67. Reverting the -8% to 0% is about +8.7% and lands inside that range. On 21-24 Dec (band n 10) the evidence is hold to +5%. 22-24 Dec (band n 7, market P55): hold. **This is the second cut in two days on these nights, and P12 has no booking for them yet.** Because P12 already sits at band P25-P43 on 20-24 Dec, further cuts are not what the comps call for. That matches `recommend`: "conversion/visibility problem, not price".
- **24-28 Dec: about -7% to -8%** (band n 8-9; ranges -15% to 0% and -16% to -1%). Removing the 15 Dec +10% (24-25 Dec) and +5% (26-27 Dec) overrides is about -7% and is supported, the same conclusion as on 16-18 Dec.
- **January:** 6-9 Jan about +8% (the -5% DSO on 6-9 Jan is not supported); 10-17 Jan hold; **17-21 Jan about -10%** (band n 16-20 and comp n 6 put us at P67-P70). These nights have no price DSO (min 2 only).
- **Handback-aware view:** under policy none of these nights is ours, so nothing is proposed. Reyhan's 18 Dec P12 save and the open 19-27 Dec inventory go to Corentin as "confirm handback or continuing" (day 16).

## Priority 2: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) is 4.33 from 12 reviews; the comp median is 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **Booked next 30/60:** 43% / 22% vs market 23% / 14%. `recommend` (median stored-comp percentile P0): 30 days **raise +10%** ("booked +20% vs market but priced at P0: under-priced"); 60 days **raise +5%** ("in line with market but priced below what quality supports (P0)").
- **Stays where 1657 was not returned, all explained:** 19-21 Dec (16-20 Dec stay in progress), 25-27 Dec (24-27 Dec booked), 2-4 and 3-5 Jan (27 Dec-4 Jan booked), 17-19 and 18-20 Jan (2 n vs min 3).

| Stay | 1657 card (£ total, £/n all-in) | Room | Min | Comp median (n), vs, pctl | Band median (n), vs, pctl | Supported room (basis) | Market pctl |
|---|---|---|---|---|---|---|---|
| 20-23 Dec | £505 from £569 (168.33) | 159/158/157 | 2 | none (0) | 230.00 (1), -26.8%, P0 | 184-216, +16% to +37% (band n 1, thin) | P46 |
| **20-24 Dec** (whole gap) | £627 from £713 (156.75) | 159/158/157/160 | 2 | none (0) | 230.00 (1), -31.8%, P0 | 198-233, +25% to +47% (n 1, thin) | P45 |
| 21-24 Dec | £506 from £570 (168.67) | 158/157/160 | 2 | 222.00 (1), -24.0%, P0 | 226.00 (2), -25.4%, P0 | 177-208, +12% to +32% (n 1-2, thin) | P45 |
| **22-24 Dec** (midweek) | £372 (186.00) | 157/160 | 2 | 222.00 (1), -16.2%, P0 | 230.00 (3), -19.1%, P0 | 167-196, **+5% to +24%** (band n 3) | **P44** |
| **4-7 Jan** | £426 (142.00) | 125/125/121 | 3 | 179.33 (4), -20.8%, P25 | 173.33 (17), -18.1%, P29 | 133-156, **+7% to +26%** | P27 |
| 9-12 Jan | £422 (140.67) | 123/121/121 | 3 | 189.33 (5), -25.7%, P0 | 187.50 (14), -25.0%, P21 | 139-164, **+14% to +35%** | at or below P25 |
| 11-14 Jan | £427 from £477 (142.33) | 121/124/127 | 3 | 186.17 (4), -23.5%, P0 | 185.00 (16), -23.1%, P19 | 138-162, **+11% to +31%** | P26 |
| 13-16 Jan | £441 (147.00) | 127/130/133 | 3 | 199.00 (3), -26.1%, P0 | 197.83 (16), -25.7%, P19 | 150-176, **+15% to +35%** | P30 |
| **18-20 Jan** (30 days out) | not bookable (2 n vs min 3) | 134/136 | 3 | 184.75 (2) | 165.50 (8) | n/a | **P33** |
| 18-21 Jan | £511 (170.33) | 134/136/140 | 3 | 180.33 (4), -5.5%, P50 | 199.00 (15), -14.4%, P33 | 123-145, **-10% to +6%** | P35 |
| 25-28 Jan | £510 (170.00) | 137/135/136 | 3 | 192.17 (6), -11.5%, P33 | 199.00 (15), -14.6%, P33 | 131-154, **-4% to +13%** | P35 |

**What the evidence supports (19 Dec):**
- **20-24 Dec: about +10% (at minimum, hold).** Every range starts above 0% (22-24 Dec band n 3: +5% to +24%; 20-23 / 21-24 Dec are thin at +12% to +37%), and the market is at P44-P46. **Reyhan's 17 Dec -7% on 20-23 Dec goes against the evidence** (reverting it is about +7.5%). **Its min 2 still breaks policy `listing_facts.P04.min_stay_rule` (never under 3): confirm or revert.** The gap is 4 nights (check-out 24 Dec), so min 3 still sells it.
- **4-16 Jan: about +15% (4-7 Jan about +10%).** 1657 sits at comp P0-P25, 21-26% under the comp median (n 3-5) and 18-26% under the band (n 14-17); the market is at P25-P30. The ranges start at +7% (4-7 Jan) and +11% to +15% (9-16 Jan). This holds even though comp 1577633201778145138 fell another £15-36/n, and the band alone (n 14-17) gives the same answer. **Removing Reyhan's -6% (4-7, 10-14 Jan) and -5% (8-9, 15-16 Jan) is supported**, and even then 4-16 Jan stays below the supported range.
- **18-21 Jan: hold** (-10% to +6%). **25-28 Jan: hold to +5%** (-4% to +13%).

### Unsynced Airbnb 1455876748739910219 (asked)
| Stay | 1455 card today | 18 Dec | Status 19 Dec | Our nights (1657; `prices.csv` 19 Dec) |
|---|---|---|---|---|
| 19-21 Dec / 19-20 Dec (1 n, parties 2 and 4) | not returned | (18-20 Dec £488, bookable) | not returned; the 1-night search cannot tell closed from min-stay | 19 Dec BOOKED (16-20 Dec stay in progress) |
| 20-23 / 20-24 / 21-24 / 22-24 / 25-27 Dec | not returned | not returned | closed (**25th day**) | 20-23 Dec open on 1657 |
| **2-4 Jan / 3-5 Jan** | **£452 / £420 from £473** | £452 / £420 | **bookable** | **2-3 Jan BOOKED (27 Dec-4 Jan stay)** |
| 2-3 Jan / 3-4 Jan (1 n) | not returned | n/a | 1-night search: min stay likely | 2-3 Jan BOOKED |
| 4-7 / 9-12 / 11-14 / 13-16 / 17-19 / 18-20 / 18-21 / 25-28 Jan | £562 from £640 / £542 / £547 / £543 from £617 / £449 / £449 / £616 / £618 | £562 / £542 / £547 / £543 / £449 / n/a / £616 / £618 | bookable | open on 1657 (min 3) |

- **Is 1455 still selling the booked nights? Yes on 2-3 Jan (day 50).** 2-4 Jan (£452) and 3-5 Jan (£420) are still bookable over the 27 Dec-4 Jan stay. **Tonight (19 Dec):** 1455 was not returned for 19-21 Dec (20 Dec onward is closed) or for a one-night 19-20 Dec search, so there is no evidence today that tonight can be booked over the stay in progress. Being absent from search does not prove the night is closed (NOT VERIFIED). **Nights to close on 1455: 2-3 Jan, and 19 Dec if it is still open.**
- 1455's January cards are unchanged vs 18 Dec on every stay checked on both days.
- **Price position:** `quality_premium(4.69, 4.83)` = -0.056 (about 6% under the comp median is supported). 1455 vs the comp median: 4-7 Jan 187.33 vs 179.33 (+4.5%); 9-12 Jan 180.67 vs 189.33 (-4.6%); 11-14 Jan 182.33 vs 186.17 (-2.1%); 13-16 Jan 181 vs 199 (-9.0%); 18-21 Jan 205.33 vs 180.33 (+13.9%); 25-28 Jan 206 vs 192.17 (+7.2%). 1455 asks 21-32% more than 1657 on the same stays (4-7 Jan £562 vs £426, +31.9%; 18-21 Jan £616 vs £511, +20.5%). **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich (blocked on purpose; numbers only)
- `prices.csv` 19 Dec shows every night as `Blocked`: 20 Dec 176; 22-23 Dec 165/165; 25-26 Dec 186/196; 18-19 Jan 185/197 (19 Dec 200 from `final_price`). No P07 log since 18 Dec.
- **Like-for-like comps: NOT AVAILABLE** (no stored set). 1BR band within 1.0 km, search party 3: 19-21 Dec £241.50 (n 1); 22-24 Dec £197.50 (n 3); 25-27 Dec £168.50 (n 6); 18-20 Jan £176.50 (n 4).
- PriceLabs market only (labelled): 19-21 Dec P75, 22-24 Dec P60, 25-27 Dec P67, 18-20 Jan P84. Nothing proposed (policy).

## Priority 4: P01 Bowsprit Point (blocked; numbers only)
- Still `Blocked` (handback last night 20 Dec). Room: 19-20 Dec 212/184; 22-23 Dec 183/199; 25-26 Dec 218/233; 18-19 Jan 192/207. Not returned on Airbnb on any stay. No P01 log since 18 Dec. P01 nights after 20 Dec are not ours (policy `handbacks`).
- Listing page: 4.8 from 5 reviews (unchanged). `quality_premium(4.8, 4.82)` = -0.008.
- Comps (10; 4 core stays): 19-21 Dec none returned (band £327.75, n 2); 22-24 Dec £350.75 (n 2; band £317, n 9); 25-27 Dec £335 (n 3; band £362.50, n 6); 18-20 Jan £275 (n 3; band £250.25, n 20). Market: 19-21 Dec P28, 22-24 Dec at or below P25, 25-27 Dec P39, 18-20 Jan P51. Nothing proposed.
- 1684834789445533643: not returned for the 9th day, review count unchanged (21), listing page live: kept, watched (replace if still not returned and no new review by 21 Dec).

## Priority 5: P09 Torrent Lodge (handed back; numbers only)
- Listing page: 5.0 from 5 reviews (unchanged). `quality_premium(5.0, 4.545)` = +0.15 (cap). Comp median rating 4.545 from 25 reviews.
- Comp medians: 19-21 Dec £166.50 (n 2; band £166.50, n 2); 22-24 Dec £248.50 (n 1; band £127.75, n 4); 25-27 Dec £219.75 (n 2; band £191, n 3); 18-20 Jan £172 (n 2; band £189, n 13). Room (Blocked): 20 Dec 123; 22-23 Dec 121/130; 25-26 Dec 138/143; 18-19 Jan 133/136. Market percentiles: NOT CHECKED. Nothing to sell.

## Priority 6: P15 Devons Road (no listing of ours; reference only)
- Comp medians: 22-24 Dec £151.25 (n 2); 18-20 Jan £174.25 (n 6); 19-21 and 25-27 Dec none returned. Band: 19-21 Dec £150 (n 1); 22-24 Dec £152.50 (n 7); 25-27 Dec £175 (n 3); 18-20 Jan £154.75 (n 10).

## Summary per property
| Ref | Ours (Airbnb card £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` (30 / 60) | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (blocked) | 275-350.75 (n 2-3) | n/a; market P25-P51 | 4.8 vs 4.82 | 5 vs 32.5 (-27.5) | -0.008 | 100%/100% vs 32%/22% | raise-signal / raise-signal | about at the median (numbers only) |
| P04 (synced 1657) | 20-23 Dec 168.33; 22-24 Dec 186; 4-7 Jan 142; 9-12 Jan 140.67; 13-16 Jan 147; 18-21 Jan 170.33; 25-28 Jan 170 | 179.33-222 (n 1-6) | comps P0-P50; band P0-P33; **market P25-P30 on 4-16 Jan**, P44-P46 on 20-24 Dec | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 43%/22% vs 23%/14% | raise +10% / raise +5% | **-15% to 0% vs median: 20-24 Dec about +10% (Reyhan's -7% and min 2 on 20-23 Dec: confirm or revert); 4-16 Jan about +15% (removing Reyhan's -5/-6% supported); 18-21 Jan hold; 25-28 Jan hold to +5%** |
| P04 unsynced 1455 | 180.67-226, incl. booked 2-4 Jan 226 and 3-5 Jan 210 | | -9% to +22% vs comp median | 4.69 | 26 | -0.056 | | | about -6% vs median; **close 2-3 Jan now (and 19 Dec if open)** |
| P07 | blocked on purpose | comps NOT AVAILABLE; 1BR band £168.50-241.50 | market P60-P84 (PriceLabs) | n/a | n/a | n/a | 100%/100% vs 26%/18% | n/a | nothing proposed (policy) |
| P09 | handed back | 166.50-248.50 (n 1-2) | n/a | 5.0 vs 4.545 | 5 vs 25 (-20) | +0.15 | 100%/100% vs 32%/22% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable (day 16), incl. tonight and all of 19-28 Dec**: 19-21 Dec 273.50; 20-23 Dec 229; 22-24 Dec 239.50; 24-27 Dec 262; 19-28 Dec 236; 6-9 Jan 199; 18-20 Jan 247 | 216.50-393.33 (n 1-6) | comps P0-P100 (median P20); band P16-P70; **market P55-P74 on 19-28 Dec, P53-P63 in January** | 4.27 vs 4.815 | 15 vs 26.5 (-11.5) | -0.15 | **30%/15% vs 36%/25%** | fix-listing / fix-listing | **Handback-aware: nothing proposed. Continuing: 19-21 Dec thin; 20-23 Dec hold to +8% (Reyhan's 18 Dec -8% not supported); 21-24 Dec hold to +5%; 22-24 Dec hold; 24-28 Dec about -7 to -8% (the +10/+5% overrides not supported); 6-9 Jan about +8%; 10-17 Jan hold; 17-21 Jan about -10%** |
| P15 | no listing of ours | 22-24 Dec £151.25 (n 2); 18-20 Jan £174.25 (n 6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 19 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | Unconfirmed (**day 16**). 19-27 Dec is open in PriceLabs and on Airbnb (remaining gap £2,124 / 9 n). Reyhan's 18 Dec 12:27Z save moved 20-22 Dec to -8% min 2. For Corentin: confirm handback (then close 19-27 Dec everywhere) or continuing. |
| **t-p04-doublebook** | **Not fixed (day 50).** 1455 still sells 2-4 / 3-5 Jan over the 27 Dec-4 Jan stay. 19-21 Dec and 1-night 19-20 Dec were not returned today. Closed 20 Dec-1 Jan (day 25); open across January. |
| **a-reyhan / P04** | No new save since 17 Dec. 20-23 Dec -7% min 2 goes against the evidence (about +10% supported), and min 2 is against policy: confirm or revert. January -5/-6% is still not supported on 4-16 Jan: confirm or revert. |
| **a-reyhan / P12** | **New 18 Dec 12:27Z: 20-22 Dec -8% min 2 (was -5%; second cut in two days).** Evidence (continuing): 20-23 Dec hold to +8%, so the cut is not supported. Still live: 24-25 Dec +10%, 26-27 Dec +5% (about -7% supported). |
| Comp sets | Unchanged ids; no replacement (all 42 pages live). P04 985683261536682900 returned no price on any stay (day 2, listing live). P01 1684834789445533643 not returned (day 9, no new review). P12 29297702 is still placeholder-like (£1,032-1,085/n), excluded. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-19 06:57:05-07:08:22Z. "18 Dec x" = the same comp and stay on 18 Dec, where different by more than £1. `*` = found by the 0.3 km (ours 0.15 km) recheck; "–" = not returned (booked/unavailable/min stay). Differentiators are carried from listing-page reads 25 Oct-15 Nov; Superhost/Guest favourite, rating, reviews and capacity were read today. Full source per row: `data/snapshots/2026-12-19/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Cancellation policy: NOT CHECKED.

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 19 Dec-21 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 18 Jan-20 Jan | 19 Dec-28 Dec | 20 Dec-23 Dec | 21 Dec-24 Dec | 23 Dec-26 Dec | 24 Dec-27 Dec | 25 Dec-28 Dec | 6 Jan-9 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 17 Jan-19 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; today: no Superhost | – | – | – | 237.5 | – | – | – | – | – | – | 225 | 225 | 225 | 237.5 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; today: no Superhost | – | – | – | – | – | 288 (18 Dec 297.33) | 297.33 (18 Dec 306.67) | 351.67 | 383.33 | 393.33 | 283.33 | 280 | 290 | – | 276.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (81) | none listed; today: Superhost | – | – | – | – | – | – | 165 | – | – | – | – | 145 | 158.33 | – | 146.67 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.82 (22) | none listed; today: Superhost | – | – | – | – | – | – | – | – | – | – | 225 | 220* | 230 | – | 220 |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); today: no Superhost | – | 1085 (18 Dec 1035) | 1035 | 1035 | – | 1082.33 (18 Dec 1032.33) | 1082.33 (18 Dec 1032.33) | 1065.67 (18 Dec 1032.33) | 1049 (18 Dec 1032.33) | 1032.33 | 1032.33 | 1032.33 | 1032.33 (18 Dec 1065.67) | 1035 (18 Dec 1085) | 1032.33 (18 Dec 1082.33) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift; today: no Superhost | – | – | – | – | – | – | – | – | – | – | 282 | 282 | 282 | – | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); listing page: no air conditioning; today: Superhost | – | – | – | 195.5 | – | – | – | 269.67 | – | – | – | 185.67 | – | 195.5 | 185.67 |
| **Ours 1414703602412646285** | | | | | **273.5** (18 Dec 257) | **239.5** (18 Dec 243.5) | not returned | **247** | **236** | **229** (18 Dec 234.33) | **228** (18 Dec 232.67) | **249.67** (18 Dec 255.33) | **262** (18 Dec 267.33) | **267.67** (18 Dec 276.33) | **199** (18 Dec 206.33) | **200.67** (18 Dec 208) | **203** (18 Dec 221) | **243.5** (18 Dec 247) | **237** (18 Dec 235.67) |
| **Room (PriceLabs = Smoobu), avg/n** | | | | | 248 | 231 | 278 | 205 | 258 | 233.67 | 232.67 | 260.67 | 277 | 284.33 | 194.67 | 196.67 | 199.67 | 201 | 207.67 |
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | **216.5** (2) | n/a (0) | **288** (1) | **231.16** (2) | **310.67** (2) | **383.33** (1) | **393.33** (1) | **253.5** (4) | **222.5** (6) | **230** (5) | **216.5** (2) | **222.5** (6) |
| **Band median (n)** | | | | | 316 (2) | 259.5 (7) | 250.5 (7) | 222 (16) | 216.89 (3) | 270.66 (8) | 256.5 (10) | 265.84 (12) | 262 (9) | 264.16 (8) | 225 (19) | 204.33 (20) | 228.67 (19) | 222 (16) | 222 (20) |
| **Our pctl vs comps (vs median)** | | | | | – | – | – | P100 (+14.1%) | – | P0 (-20.5%) | P50 (-1.4%) | P0 (-19.6%) | P0 (-31.7%) | P0 (-31.9%) | P0 (-21.5%) | P33 (-9.8%) | P20 (-11.7%) | P100 (+12.5%) | P67 (+6.5%) |
| **PriceLabs market pctl (room)** | | | | | P66 | P55 | P71 | P62 | P66 | P60 | P57 | P65 | P71 | P74 | P53 | P57 | P55 | P60 | P63 |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12)); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 19 Dec-21 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 18 Jan-20 Jan | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 2 Jan-4 Jan | 3 Jan-5 Jan | 4 Jan-7 Jan | 9 Jan-12 Jan | 11 Jan-14 Jan | 13 Jan-16 Jan | 17 Jan-19 Jan | 18 Jan-21 Jan | 25 Jan-28 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; today: Superhost | – | – | – | – | – | – | – | – | – | – | 244.33 | 236* | 244.33 | – | 236 | 236 |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking; today: Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (32) | Free parking; today: Superhost/Guest fav | – | – | – | – | – | – | – | – | 138 | 132.67 | – | – | – | – | 140.67 (18 Dec 142.33) | 137.67 (18 Dec 139.33) |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking; today: Superhost | – | – | – | – | – | – | – | 175 (18 Dec 211) | 170 (18 Dec 189) | 173.33 (18 Dec 201.33) | 178.33 (18 Dec 207.33) | 173.33 (18 Dec 205.33) | 183.33 (18 Dec 211.33) | – | – | 203.33* |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; today: no Superhost | – | 222 | – | 199 | – | – | 222 | – | 207 | 207 | 199 | 199 | 199 | 199 | 199 | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (31) | Parking (in name); today: Guest fav | – | – | – | 170.5 | – | – | – | – | – | – | 167.33 | 161.67 | – | – | 161.67 | 161.67 |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.95 (20) | Free street parking; today: Superhost/Guest fav | – | – | – | – | – | – | – | 214 | 208 | 185.33 | 189.33 | – | – | – | – | 185.33 |
| **Ours 1657859794156786222** | | | | | not returned | **186** (18 Dec 188) | not returned | not returned | **168.33** (18 Dec 170) | **156.75** (18 Dec 158.5) | **168.67** (18 Dec 170.33) | not returned | not returned | **142** | **140.67** | **142.33** | **147** | not returned | **170.33** (18 Dec 171.67) | **170** |
| **1455876748739910219 (unsynced, ours)** | | | | | not returned | not returned | not returned | **224.5** | not returned | not returned | not returned | **226** | **210** | **187.33*** | **180.67** | **182.33*** | **181*** | **224.5** | **205.33** | **206** |
| **Room (PriceLabs = Smoobu), avg/n** | | | | | 163.5 | 158.5 | 171.5 | 135 | 158 | 158.5 | 158.33 | 158.5 | 129 | 123.67 | 121.67 | 124 | 130 | 131.5 | 136.67 | 136 |
| **Comp median (n)** | | | | | n/a (0) | **222** (1) | n/a (0) | **184.75** (2) | n/a (0) | n/a (0) | **222** (1) | **194.5** (2) | **188.5** (4) | **179.33** (4) | **189.33** (5) | **186.17** (4) | **199** (3) | **199** (1) | **180.33** (4) | **192.17** (6) |
| **Band median (n)** | | | | | 217.5 (2) | 230 (3) | 189.75 (2) | 165.5 (8) | 230 (1) | 230 (1) | 226 (2) | 174 (6) | 162.5 (8) | 173.33 (17) | 187.5 (14) | 185 (16) | 197.83 (16) | 165 (8) | 199 (15) | 199 (15) |
| **Our pctl vs comps (vs median)** | | | | | – | P0 (-16.2%) | – | – | – | – | P0 (-24.0%) | – | – | P25 (-20.8%) | P0 (-25.7%) | P0 (-23.5%) | P0 (-26.1%) | – | P50 (-5.5%) | P33 (-11.5%) |
| **PriceLabs market pctl (room)** | | | | | P49 | P44 | P47 | P33 | P46 | P45 | P45 | P50 | P31 | P27 | at or below P25 | P26 | P30 | P30 | P35 | P35 |

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.8 (5)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 19 Dec-21 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 18 Jan-20 Jan |
|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony; today: Guest fav | – | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed; today: no Superhost | – | 302 (18 Dec 324) | 327 (18 Dec 309) | 295 |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.44 (178) | none listed; today: no Superhost | – | – | – | 202.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.83 (60) | Lift; today: no Superhost | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony; today: no Superhost | – | – | – | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.96 (24) | Skyline view/Free parking/Lift/balcony; today: Superhost/Guest fav | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.48 (21) | Lift/balcony; today: no Superhost | – | – | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.84 (19) | Lift; today: no Superhost | – | – | 335 | 275 |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (48) | Lift/patio or balcony; today: Superhost/Guest fav | – | 399.5 | 430 | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view; today: Superhost/Guest fav | – | – | – | – |
| **Ours 1684808250380202589** | | | | | not returned | not returned | not returned | not returned |
| **Room (PriceLabs = Smoobu), avg/n** | | | | | 198 | 191 | 225.5 | 199.5 |
| **Comp median (n)** | | | | | n/a (0) | **350.75** (2) | **335** (3) | **275** (3) |
| **Band median (n)** | | | | | 327.75 (2) | 317 (9) | 362.5 (6) | 250.25 (20) |
| **Our pctl vs comps (vs median)** | | | | | – | – | – | – |
| **PriceLabs market pctl (room)** | | | | | P28 | at or below P25 | P39 | P51 |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (5)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 19 Dec-21 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 18 Jan-20 Jan |
|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; today: no Superhost | 168 | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; today: no Superhost | 165 | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; today: no Superhost | – | – | – | 143.5* |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; today: Superhost/Guest fav | – | 248.5 | 248.5 | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.3 (23) | none listed; today: no Superhost | – | – | 191 (18 Dec 207.5) | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; today: no Superhost | – | – | – | – |
| **Ours 1681417771483132994** | | | | | not returned | not returned | not returned | not returned |
| **Room (PriceLabs = Smoobu), avg/n** | | | | | n/a | 125.5 | 140.5 | 134.5 |
| **Comp median (n)** | | | | | **166.5** (2) | **248.5** (1) | **219.75** (2) | **172** (2) |
| **Band median (n)** | | | | | 166.5 (2) | 127.75 (4) | 191 (3) | 189 (13) |
| **Our pctl vs comps (vs median)** | | | | | – | – | – | – |
| **PriceLabs market pctl (room)** | | | | | – | – | – | – |

### P07 Woolwich 1BR, sleeps 4; 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 19 Dec-21 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 18 Jan-20 Jan |
|---|---|---|---|---|---|---|---|---|
| **Room (PriceLabs = Smoobu), avg/n** | | | | | 188 | 165 | 191 | 191 |
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 241.5 (1) | 197.5 (3) | 168.5 (6) | 176.5 (4) |
| **Our pctl vs comps (vs median)** | | | | | – | – | – | – |
| **PriceLabs market pctl (room)** | | | | | P75 | P60 | P67 | P84 |

### P15 Devons Road 1BR, sleeps 4; 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 19 Dec-21 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 18 Jan-20 Jan |
|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.73 (11) | none listed; today: no Superhost | – | – | – | 190 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; today: Superhost/Guest fav | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.87 (15) | Paid parking; today: Superhost | – | 135 | – | 135 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; today: no Superhost | – | 167.5 | – | 167.5 |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (25) | Free parking; today: Guest fav | – | – | – | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; today: Superhost | – | – | – | 122.5 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; today: no Superhost | – | – | – | 190 |
| **Room (PriceLabs = Smoobu), avg/n** | | | | | n/a | n/a | n/a | n/a |
| **Comp median (n)** | | | | | n/a (0) | **151.25** (2) | n/a (0) | **174.25** (6) |
| **Band median (n)** | | | | | 150 (1) | 152.5 (7) | 175 (3) | 154.75 (10) |
| **Our pctl vs comps (vs median)** | | | | | – | – | – | – |
| **PriceLabs market pctl (room)** | | | | | – | – | – | – |

Data gaps:
- Booking.com and Vrbo (all refs, incl. whether P12 is still on sale there for 19-27 Dec): NOT CHECKED (bot check; no bypass).
- Cancellation policy and listing-page differentiators (view, balcony, lift, parking, floor): NOT CHECKED today; carried from 25 Oct-15 Nov reads. Superhost/Guest favourite, ratings, review counts and capacity were read today.
- Whether 1455 can be booked tonight (19 Dec): not returned for 19-21 Dec or for one night 19-20 Dec, but a search miss cannot separate closed from min-stay. NOT VERIFIED.
- Thin samples: P12 19-21 Dec (stored comps n 0, band n 2); P12 Christmas stored comps n 0-2 (decisions rest on the band, n 7-12); P04 20-24 Dec (stored n 0-1, band n 1-3); P04 18-20 Jan comp n 2. P01/P09/P15 comp medians n 1-3.
- Why Airbnb cards move without a matching room move (P12 tonight 19-21 Dec up 6% while the room fell): NOT VERIFIED.
- P04 985683261536682900 returned no price on any stay (day 2, listing live): cause NOT CHECKED.
- P09 and P15 market percentiles: NOT CHECKED (no PriceLabs call / no listing).
- 19 Dec room prices come from `get_neighbourhood_data` `final_price` (not in `prices.csv`).
- Supported ranges convert all-in medians to room prices with our own card/room ratio per stay: approximate.
- Process: two read-only PriceLabs calls were sent in one message (rule is one per message); no effect on the data.
