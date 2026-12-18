# Competitor positioning: EAST batch (D = 2026-12-18)

Batch: P01, P04, P07, P09, P12, P15 (plus 1455, the unsynced Airbnb copy of P04).
- **P01 and P07 are blocked** (P07 on purpose, policy `intentional_blocks`; P01 inside its handback block set, last night 20 Dec). Numbers only.
- **P15** has no listing of ours (reference only). **P09** was handed back on 26 Nov (numbers only).
- **P12**: policy `handbacks.P12` says the last night was 13 Dec (a-p12-handback-0412, **day 15**). Airbnb still sells P12 on every open stay. P12 is shown both ways: handback-aware (nothing proposed) and continuing.

**Method (rebuilt today on the new container; same rules as 12-17 Dec)**
- **Stored comp history before today is not available** (new container: `data/snapshots/2026-12-17` and older, incl. the comps.csv history, are gone; yesterday's `east17/bin` scripts too). The comp ids are the same as 12-17 Dec, taken from yesterday's committed section; day-over-day moves come from yesterday's committed tables ("17 Dec x" in the cells). The scraper was rewritten (scratchpad `comp-east18/bin`). Medians, percentiles and supported ranges use the same definitions as yesterday.
- **Stays:** 18-20 Dec (check-in tonight, kept for trend); **midweek 22-24 Dec**; **next Fri-Sun 25-27 Dec** (new); **30 days out 17-19 Jan** (new; replaces 16-18 Jan). P12 also 18-21 / 19-21 / 20-23 / 21-24 / 23-26 / 24-27 / 25-28 Dec, the whole gap 18-28 Dec, 6-9 / 10-13 / 14-17 / 18-21 Jan. P04 also 19-22 / 20-23 / 20-24 / 21-24 Dec, 2-4 / 3-5 Jan (1455 check), 4-7 / 9-12 / 11-14 / 13-16 / 18-21 / 25-28 Jan. P01, P07, P09, P15: the 4 core stays only. Fewer stays than yesterday (48 vs 182 searches).
- **Access:** public Airbnb pages only. **48 wide searches, 0 failures** (06:59:10-07:01:58Z, paginated to the end; boxes 1.3 km P01/P12/P15, 2.5 km P04, 1.8 km P09, 1.0 km P07; search party 4 for 2BR, 3 for 1BR). **244 rechecks** of stored comps/our listings missing from a wide search, in a 0.3 km box (0.15 km for ours), 07:11:48-07:17:32Z, 0 failures, 9 hits. **186 listing pages** read for rating, review count, capacity, Superhost (07:02:07-07:10:01Z). A first recheck pass used a wrong coordinate field and was discarded and redone. **Booking.com and Vrbo: NOT CHECKED** (no bot-check bypass). Cancellation policy: NOT CHECKED.
- **Price basis:** Airbnb prices are the search-card total / nights (after visible discounts; cleaning fee and Airbnb fee **included**; no separate taxes shown). PriceLabs (`prices.csv` 18 Dec) is **room only, cleaning excluded**. **Today Smoobu = PriceLabs on every P12 and P04 night used** (yesterday P12 Smoobu was about 5% above PriceLabs on 18-27 Dec). 18 Dec is not in `prices.csv`: 18 Dec room from `get_neighbourhood_data` `final_price` (P12 247, P04 163, P01 203, P07 192).
- **Reference band (not comps):** every Airbnb listing in the same searches with the same bedroom count, 10+ reviews (from its listing page), inside the radius; ours and anything over £1,000/n excluded.
- **Supported** = comp median x (1 + `quality_premium`) to comp median (comp n 3+; otherwise band median, labelled; n under 3 = thin), converted to a PriceLabs room price with that stay's own room/card ratio (approximate).
- **PriceLabs (read-only, 7 calls, all status 200, one per message):** `get_user_logs` (listing: P12, P04, P01, P07, P09; 17-18 Dec); `get_listing_date_overrides` P12 and P04; `get_neighbourhood_data` detail P12, P04, P01, P07 (saved in scratchpad `comp-east18/dl`). Smoobu not called.
- **Data written:** `data/snapshots/2026-12-18/comps.csv` already existed (created by comp-west today, 2,663 lines). I appended **798 rows** under `flock` on `.comps.csv.lock` (3,461 lines after, all 11 columns): **316 `comp-east`** (every stored comp x stay; NOT RETURNED rows kept with a blank price; 29297702 kept with a blank price, excluded), **383 `east-refband`** (ref `Pxx:band`), **99 `east-ours`** (ref `Pxx:ours`: Airbnb cards incl. 1455 and not-returned rows; PriceLabs room rows for P12/P04/P01/P07/P09). `date` = check-in; stay, search party, totals, strike price, check time and search URL are in `source`. No reservation guest data ("adults" in URLs is a search parameter).

## What changed since 17 Dec (this batch)
**1. Reyhan made 2 more Date Specific Overrides on 17 Dec** (`get_user_logs`; each matches the override `updated_at`; the only listing logs for P01/P04/P07/P09/P12 since 17 Dec). The two saves came from **two different IP addresses on one login**.

| created_at (17 Dec) | Listing | Dates | Change now in force | Was | Room today (17 Dec) |
|---|---|---|---|---|---|
| **16:36:48Z** | **P12** | **18-23 Dec -5%, min 2** (logged as 17-23 Dec) | in force | 18-19 Dec -5% min 2 (16 Dec); **20 Dec -2% min 3; 21-23 Dec +5% min 3** | 247/264/244/244/234/238 (253/263/246/267/259/266) |
| **16:38:16Z** | **P04** | **20-23 Dec -7%, min 2** | in force | -5% min 2 (16 Dec) | 160/160/160/162 (164/166/165/167) |

- **P12 21-23 Dec moved from +5% to -5% (a 10-point swing) and min 3 to min 2.** 22-24 Dec is now bookable on Airbnb (yesterday "not bookable, 2 n vs min 3"). Unchanged P12 DSOs: **24-25 Dec +10% min 3, 26-27 Dec +5% min 2** (15 Dec); 28 Dec-1 Jan min 5; -5% on 2-9, 15-16, 22-31 Jan and Feb; min 2 on 10-14 and 17-21 Jan.
- **P04 20-23 Dec: the third cut in three days (-2% on 15 Dec, -5% on 16 Dec, -7% on 17 Dec), each with min 2.** Unchanged: January -6% on 4-7 and 10-14 Jan, -5% on 2-3, 8-9, 15-31 Jan, all min 3; 18-19 and 24-26 Dec -5% min 3; 27 Dec-1 Jan -5% min 5/7.
- **These two saves line up with the 16:37-16:39Z pushes** (`listings.csv` `last_push`: P12 16:37:13Z, P04 16:38:32Z). The 16:38:45Z / 16:39:10Z Scott Ellis edits in the brief are not in my batch.

**2. Our Airbnb cards fell on P12 20-28 Dec** (Reyhan's -5% plus Smoobu now equal to PriceLabs): 20-23 Dec £703 (was £772, -9%); 21-24 Dec £698 (was £788, -11%); 23-26 Dec £766 (was £824); 24-27 Dec £802 (was £839); 25-28 Dec £829 (was £862); whole gap 18-28 Dec £2,397 from £2,793 (was £2,344 from £2,732, +£53, because the 18-20 Dec nights rose). **18-20 Dec rose: £560 from £636 (was £542 from £615)** while the room fell (247/264 vs 253/263). Why the card rose is NOT VERIFIED.

**3. P04 comp 1577633201778145138 is back down:** January stays £189-211/n (was £273-275 on 17 Dec, £203-241 on 16 Dec). P04 comp 985683261536682900 returned no price on any of 16 stays today (yesterday it priced most January stays at £225); listing page still live (4.82, 17 reviews). Day 1: kept, watched.

**4. Market (PriceLabs, room basis):** P12 2BR summary unchanged (162/205/248/304, n 122 vs 121). P12 18-23 Dec moved down the market: 20-23 Dec **P63** (P69), 21-24 Dec **P60** (P69), 22-24 Dec **P57** (P67). P04 20-24 Dec P46 (P49); P04 4-14 Jan still at or below P25. Booked next 30/60: P12 30%/15% vs market 36%/25% (17 Dec 30/15 vs 35/25); P04 47%/23% vs 23%/14% (17 Dec 50/25 vs 24/15).

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 18 Dec; room basis)
Market bands, not comps. Compsets: P12 NL 2-3BR (137; 2BR 162/205/248/304, n 122); P04 NL 1-3BR (184; 2BR 143/175/216/260, n 92); P01 NL (2BR 211/265/325/416, n 145); P07 NL (1BR 102/121/141/178, n 95). P09/P15: NOT CHECKED (no call; numbers only / no listing).

| Ref | Booked 30/60 vs market (`pl_kpis` 18 Dec) | Ours vs daily market (stay average, interpolated) |
|---|---|---|
| P12 | 30% / 15% vs 36% / 25% | 18-20 Dec £255.50: P69; 18-21 Dec P68; 19-21 Dec P70; 20-23 Dec £240.67: **P63**; 21-24 Dec P60; **22-24 Dec £236: P57**; 23-26 Dec P68; 24-27 Dec P74; **25-27 Dec £283.50: P73**; 25-28 Dec P77; 18-28 Dec £264.30: P69; 6-9 Jan P58; 10-13 Jan P61; 14-17 Jan P61; **17-19 Jan £205: P62**; 18-21 Jan P63 |
| P04 | 47% / 23% vs 23% / 14% | 18-20 Dec (booked) P48; 20-23 Dec £160: P47; 20-24 Dec P46; 21-24 Dec P45; **22-24 Dec £161: P44**; 25-27 Dec (booked) P48; **4-7, 9-12, 11-14 Jan £123-125: at or below P25**; 13-16 Jan P30; **17-19 Jan £137: P35**; 18-21 Jan P36; 25-28 Jan P34 |
| P01 | 100% / 100% vs 32% / 21% (blocked) | 18-20 Dec £206.50: P34; 22-24 Dec £191: at or below P25; 25-27 Dec £237: P46; 17-19 Jan £191: P47 |
| P07 | 100% / 100% vs 25% / 17% (blocked) | 18-20 Dec £196.50: **P76**; 22-24 Dec £165: P58; 25-27 Dec £193.50: P68; 17-19 Jan £191: **P84** |

## Priority 1: P12 Mile End
- **Still on Airbnb? Yes, day 15.** Airbnb 1414703602412646285, 4.27 (15), returned as bookable on **15 of 16 stays, including tonight (18-20 Dec, £560), the whole 10-night gap 18-28 Dec (£2,397 from £2,793), and now 22-24 Dec** (min 2 since Reyhan's 17 Dec save). The one miss is explained: 25-27 Dec (2 nights against min 3 on 25 Dec).
- **Quality:** `quality_premium(4.27, 4.815)` = **-0.15** (cap). Ours 4.27 from 15 reviews; comp median 4.815 from 26.5 (gap -11.5). Supported: comp (or band) median x 0.85-1.00.
- **`recommend`** (median stored-comp percentile across stays P10): 30 days **fix-listing** ("behind market -6% while already at P10: conversion/visibility problem, not price"); 60 days **fix-listing** ("behind market -10% while already at P10"). Yesterday the 30-day call was "raise +5%" at -5% lead; today's lead is -6%, just past the -5% line.

| Stay | Airbnb card (£/n all-in) | Room PriceLabs = Smoobu | Comp median (n), ours vs, pctl | Band median (n), ours vs, pctl | Supported room (basis) | Market pctl | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **18-20 Dec** (check-in tonight) | £560 from £636 (280.00) | 247/264 | none (0) | 260.00 (3), +7.7%, P67 | 202-237, **-21% to -7%** (band n 3, thin) | P69 | thin; leans about -10% |
| 18-21 Dec | £792 from £905 (264.00) | 247/264/244 | none (0) | 314.83 (2), -16.1% | 255-300, +1% to +19% (n 2, thin) | P68 | thin, conflicting |
| 19-21 Dec | £514 from £583 (257.00) | 264/244 | none (0) | 372.50 (3), -31.0%, P0 | 313-368, +23% to +45% (n 3, thin) | P70 | thin, conflicting |
| 20-23 Dec | £703 (234.33) | 244/244/234 | 297.33 (1), -21.2% | 270.66 (8), -13.4%, P25 | 236-278, **-2% to +16%** (band n 8) | P63 | **hold to +5%** |
| 21-24 Dec | £698 from £795 (232.67) | 244/234/238 | 235.84 (2), -1.3% | 256.67 (10), -9.4%, P30 | 224-263, **-6% to +10%** (band n 10) | P60 | **hold** |
| **22-24 Dec** (midweek) | £487 (243.50) | 234/238 | none (0) | 259.50 (7), -6.2%, P29 | 214-252, **-9% to +7%** (band n 7) | **P57** | **hold** |
| 23-26 Dec | £766 (255.33) | 238/285/282 | 310.67 (2), -17.8% | 262.00 (11), -2.5%, P45 | 234-275, **-13% to +3%** (band n 11) | P68 | about -5% |
| 24-27 Dec | £802 (267.33) | 285/282/285 | 383.33 (1), -30.3% | 262.00 (11), +2.0%, P64 | 237-278, **-17% to -2%** (band n 11) | P74 | **about -10%** |
| **25-27 Dec** (next Fri-Sun) | not bookable (2 n vs min 3) | 282/285 | none (0) | 262.00 (7) | n/a | **P73** | n/a |
| 25-28 Dec | £829 (276.33) | 282/285/320 | 393.33 (1), -29.7% | 266.33 (9), +3.8%, P56 | 242-285, **-18% to -4%** (band n 9) | P77 | **about -10%** |
| 18-28 Dec (whole gap, 10 n; weekly -15% in the card) | £2,397 from £2,793 (239.70) | avg 264.30 | none (0) | 271.85 (2) | not comparable | P69 | n/a |
| 6-9 Jan | £619 (206.33) | 205/202/206 | 253.50 (4), -18.6%, P0 | 223.00 (18), -7.5%, P22 | 213-251, **+4% to +23%** (comp n 4); band: -8% to +8% | P58 | hold to +5% |
| 10-13 Jan | £624 (208.00) | 207/204/208 | 222.50 (6), -6.5%, P33 | 209.67 (22), -0.8%, P50 | 188-221, **-9% to +7%** | P61 | **hold** |
| 14-17 Jan | £663 (221.00) | 211/211/211 | 230.00 (5), -3.9%, P20 | 229.00 (20), -3.5%, P30 | 187-220, **-12% to +4%** | P61 | hold |
| **17-19 Jan** (30 days out, min 2) | £494 (247.00) | 211/199 | 216.50 (2), +14.1%, P100 | 222.50 (15), +11.0%, P73 | 157-185, **-23% to -10%** (band n 15) | **P62** | **about -10%** |
| 18-21 Jan | £707 (235.67) | 199/207/212 | 222.50 (6), +5.9%, P67 | 220.00 (21), +7.1%, P71 | 165-194, **-20% to -6%** | P63 | **about -10%** |

- **Where 18-27 Dec sit (continuing view):** PriceLabs market **P57-P77**. Against the Airbnb band: **18-22 Dec** thin and contradictory (18-20 Dec band n 3 says about -10%; 19-21 Dec band n 3 says +23% or more; stored comps returned none); **20-24 Dec** at band P25-P30, 6-13% under the band median, inside the supported range: **hold**; **23-28 Dec** at band P45-P64: **about -5% on 23 Dec, about -10% on 24-27 Dec**.
- **Reyhan's 17 Dec -5% on 18-23 Dec (with min 2):** on 20-23 Dec the band (n 7-10) supports hold, and today's room sits in the lower half of the supported range (20-23 Dec -2% to +16%, 21-24 Dec -6% to +10%, 22-24 Dec -9% to +7%). So the cut is not needed on 20-23 Dec, but it is not clearly wrong either. On 18-19 Dec the evidence is too thin to call. **The +10% on 24-25 Dec and +5% on 26-27 Dec (15 Dec) still go against the evidence (supported about -10%), the same as yesterday**: removing them is supported.
- **January:** 6-16 Jan hold (6-9 Jan up to +5%); **17-21 Jan about -10%** (both comp n 6 and band n 15-21 put us at P67-P100). 17-21 Jan have no price DSO (min 2 only); the -5% on 15-16 Jan does not reach them.
- **Handback-aware view:** none of these nights is ours under policy; nothing is proposed. Reyhan's 17 Dec P12 save and the open 18-27 Dec inventory go to Corentin as "confirm handback or continuing" (day 15).

## Priority 2: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews; comp median 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **Booked next 30/60:** 47% / 23% vs market 23% / 14%. `recommend` (median stored-comp percentile P0): 30 days **raise +10%** ("booked +24% vs market but priced at P0: under-priced"); 60 days **raise +5%** ("in line with market but priced below what quality supports (P0)").
- **1657 not returned, all explained:** 18-20 and 19-22 Dec (16-20 Dec stay in progress), 25-27 Dec (24-27 Dec booked), 2-4 and 3-5 Jan (27 Dec-4 Jan booked), 17-19 Jan (2 n vs min 3).

| Stay | 1657 card (£/n all-in) | Room | Min | Comp median (n), vs, pctl | Band median (n), vs, pctl | Supported room (basis) | Market pctl |
|---|---|---|---|---|---|---|---|
| 20-23 Dec | £510 from £574 (170.00) | 160/160/160 | 2 | none (0) | 210.50 (2), -19.2%, P0 | 168-198, +5% to +24% (band n 2, thin) | P47 |
| **20-24 Dec** (whole gap) | £634 from £720 (158.50) | 160/160/160/162 | 2 | none (0) | 230.00 (1), -31.1%, P0 | 198-233, +23% to +45% (n 1, thin) | P46 |
| 21-24 Dec | £511 from £576 (170.33) | 160/160/162 | 2 | 222.00 (1), -23.3%, P0 | 226.00 (2), -24.6%, P0 | 178-209, +11% to +30% (n 1-2, thin) | P45 |
| **22-24 Dec** (midweek) | £376 (188.00) | 160/162 | 2 | 222.00 (1), -15.3%, P0 | 230.00 (3), -18.3%, P0 | 167-197, **+4% to +22%** (band n 3) | **P44** |
| **4-7 Jan** | £429 (143.00) | 126/125/123 | 3 | 193.33 (4), -26.0%, P25 | 201.33 (15), -29.0%, P20 | 143-169, **+15% to +35%** | at or below P25 |
| 9-12 Jan | £425 (141.67) | 124/122/123 | 3 | 199.00 (5), -28.8%, P0 | 203.17 (16), -30.3%, P12 | 147-173, **+19% to +41%** | at or below P25 |
| 11-14 Jan | £430 from £481 (143.33) | 123/126/127 | 3 | 202.17 (4), -29.1%, P0 | 183.33 (14), -21.8%, P21 | 150-177, **+20% to +41%** | at or below P25 |
| 13-16 Jan | £442 from £495 (147.33) | 127/131/134 | 3 | 211.33 (3), -30.3%, P0 | 196.67 (13), -25.1%, P23 | 159-187, **+22% to +43%** | P30 |
| **17-19 Jan** (30 days out) | not bookable (2 n vs min 3) | 138/136 | 3 | 199.00 (1) | 165.75 (8) | n/a | **P35** |
| 18-21 Jan | £515 (171.67) | 136/137/141 | 3 | 180.33 (4), -4.8%, P50 | 180.67 (13), -5.0%, P46 | 123-145, **-11% to +5%** | P36 |
| 25-28 Jan | £510 (170.00) | 137/135/136 | 3 | 192.17 (6), -11.5%, P33 | 191.00 (14), -11.0%, P43 | 131-154, **-4% to +13%** | P34 |

**What the evidence supports (18 Dec):**
- **20-24 Dec: about +10% (hold at minimum).** Every range starts above 0% (22-24 Dec band n 3: +4% to +22%; 20-23 / 21-24 Dec thin, +5% to +30%); market P44-P47. **Reyhan's 17 Dec move from -5% to -7% on 20-23 Dec goes further against the evidence** (reverting the -7% is about +7.5%). **Its min 2 still breaks policy `listing_facts.P04.min_stay_rule` (never under 3): confirm or revert.** The 20-23 Dec gap is 4 nights (check-out 24 Dec), so min 3 still sells it.
- **4-16 Jan: about +15%.** 1657 sits at comp P0-P25, 26-30% under the comp median (n 3-5) and 22-30% under the band (n 13-16); market at or below P25 on 4-14 Jan. Every range starts at +15% or more. This is stronger than yesterday (+10%) even though comp 1577633201778145138 fell back about £65/n; the band (n 13-16) alone gives the same answer. **Removing Reyhan's -6% (4-7, 10-14 Jan) and -5% (8-9, 15-16 Jan) is supported** and still leaves 4-16 Jan below the supported range.
- **18-21 Jan: hold** (-11% to +5%). **25-28 Jan: hold to +5%** (-4% to +13%).

### Unsynced Airbnb 1455876748739910219 (asked)
| Stay | 1455 card today | 17 Dec | Status 18 Dec | Our nights (1657; `prices.csv` 18 Dec) |
|---|---|---|---|---|
| **18-20 Dec** (check-in tonight) | **£488 from £552 (244.00)** | £451 | **bookable** | **BOOKED (16-20 Dec stay in progress)** |
| 19-22 / 20-23 / 20-24 / 21-24 / 22-24 / 25-27 Dec | not returned | not returned | closed (**24th day**) | 20-23 Dec open on 1657 |
| **2-4 Jan / 3-5 Jan** | **£452 from £511 / £420 from £473** | £452 / £420 | **bookable** | **2-3 Jan BOOKED (27 Dec-4 Jan stay)** |
| 4-7 / 9-12 / 11-14 / 13-16 / 17-19 / 18-21 / 25-28 Jan | £562 / £542 / £547 / £543 / **£449** / £616 / £618 | £562 / £542 / £547 / £567 / n/a / £616 / £618 | bookable | open on 1657 (min 3) |

- **Is 1455 still selling the booked nights? Yes (day 49).** A guest can check in on 1455 tonight (18-20 Dec, £488) while the 1657 stay is in progress, and 2-4 / 3-5 Jan are still bookable over the 27 Dec-4 Jan stay. **Nights to close on 1455: 18-19 Dec (today) and 2-3 Jan.**
- 1455's 18-20 Dec card rose again (£451 to £488, the same-day check-in pattern seen on 16 and 17 Dec). 13-16 Jan fell £24 (stays containing the night about 28 days out, seventh day). Why: NOT VERIFIED.
- **Price position:** `quality_premium(4.69, 4.83)` = -0.056 (about 6% under the comp median is supported). 1455 vs comp median: 4-7 Jan 187.33 vs 193.33 (-3.1%); 9-12 Jan 180.67 vs 199 (-9.2%); 11-14 Jan 182.33 vs 202.17 (-9.8%); 13-16 Jan 181 vs 211.33 (-14.4%); 18-21 Jan 205.33 vs 180.33 (+13.9%); 25-28 Jan 206 vs 192.17 (+7.2%). 1455 asks 20-31% more than 1657 on the same stays (4-7 Jan £562 vs £429, +31.0%; 18-21 Jan £616 vs £515, +19.6%). **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich (blocked on purpose; numbers only)
- `prices.csv` 18 Dec, every night `Blocked`: 19 Dec 201; 22-23 Dec 165/165; 25-26 Dec 189/198; 17-18 Jan 196/186 (18 Dec 192 from `final_price`). No P07 log since 17 Dec.
- **Like-for-like comps: NOT AVAILABLE** (no stored set). 1BR band within 1.0 km, search party 3: 18-20 Dec £241.50 (n 1); 22-24 Dec £188 (n 4); 25-27 Dec £169.50 (n 6); 17-19 Jan £174.25 (n 6).
- PriceLabs market only (labelled): 18-20 Dec P76, 22-24 Dec P58, 25-27 Dec P68, 17-19 Jan P84. Nothing proposed (policy).

## Priority 4: P01 Bowsprit Point (blocked; numbers only)
- Still `Blocked` (handback last night 20 Dec). Room: 18-19 Dec 203/210; 22-23 Dec 182/200; 25-26 Dec 233/241; 17-18 Jan 190/192. Not returned on Airbnb on any stay. No P01 log since 17 Dec. P01 nights after 20 Dec are not ours (policy `handbacks`).
- Listing page now **4.8 from 5 reviews** (17 Dec table: 4.75 from 4). `quality_premium(4.8, 4.82)` = -0.008.
- Comps (10; 4 core stays): 18-20 Dec none returned (band £294, n 2); 22-24 Dec £361.75 (n 2; band £323.25, n 8); 25-27 Dec £335 (n 3; band £362.50, n 6); 17-19 Jan £245 (n 3; band £234.25, n 20). Market: 18-20 Dec P34, 22-24 Dec at or below P25, 25-27 Dec P46, 17-19 Jan P47. Nothing proposed.
- 1684834789445533643: not returned for the 8th day, but its review count rose (20 to 21), so it is still active: kept.

## Priority 5: P09 Torrent Lodge (handed back; numbers only)
- Listing page now **5.0 from 5 reviews** (3 on 17 Dec). `quality_premium(5.0, 4.545)` = +0.15 (cap). Comp median rating 4.545 from 25 reviews.
- Comp medians: 18-20 Dec £166.50 (n 2; band £166.50, n 2); 22-24 Dec £248.50 (n 1; band £125.50, n 5); 25-27 Dec £228 (n 2; band £197, n 4); 17-19 Jan £172 (n 2; band £170.50, n 12). Room (Blocked): 19 Dec 135; 22-23 Dec 123/133; 25-26 Dec 141/151; 17-18 Jan 134/134. Market percentiles: NOT CHECKED. Nothing to sell.

## Priority 6: P15 Devons Road (no listing of ours; reference only)
- Comp medians: 22-24 Dec £151.25 (n 2); 17-19 Jan £174.25 (n 6); 18-20 and 25-27 Dec none returned. Band: 18-20 Dec £150 (n 1); 22-24 Dec £160 (n 6); 25-27 Dec £176.25 (n 2); 17-19 Jan £138.50 (n 10).

## Summary per property
| Ref | Ours (Airbnb card £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` (30 / 60) | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (blocked) | 245-361.75 (n 2-3) | n/a; market P25-P47 | 4.8 vs 4.82 | 5 vs 32.5 (-27.5) | -0.008 | 100%/100% vs 32%/21% | raise-signal / raise-signal | about at the median (numbers only) |
| P04 (synced 1657) | 20-23 Dec 170; 22-24 Dec 188; 4-7 Jan 143; 9-12 Jan 141.67; 13-16 Jan 147.33; 18-21 Jan 171.67; 25-28 Jan 170 | 180.33-222 (n 1-6) | comps P0-P50; band P0-P46; **market at or below P25 on 4-14 Jan**, P44-P47 on 20-24 Dec | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 47%/23% vs 23%/14% | raise +10% / raise +5% | **-15% to 0% vs median: 20-24 Dec about +10% (Reyhan's -7% and min 2 on 20-23 Dec: confirm or revert); 4-16 Jan about +15% (removing Reyhan's -5/-6% supported); 18-21 Jan hold; 25-28 Jan hold to +5%** |
| P04 unsynced 1455 | 180.67-244, incl. booked 18-20 Dec 244, 2-4 Jan 226, 3-5 Jan 210 | | -14% to +14% vs comp median | 4.69 | 26 | -0.056 | | | about -6% vs median; **close 18-19 Dec (check-in tonight possible) and 2-3 Jan now** |
| P07 | blocked on purpose | comps NOT AVAILABLE; 1BR band £169.50-241.50 | market P58-P84 (PriceLabs) | n/a | n/a | n/a | 100%/100% vs 25%/17% | n/a | nothing proposed (policy) |
| P09 | handed back | 166.50-248.50 (n 1-2) | n/a | 5.0 vs 4.545 | 5 vs 25 (-20) | +0.15 | 100%/100% vs 33%/22% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable (day 15), incl. tonight and all of 18-28 Dec**: 18-20 Dec 280; 20-23 Dec 234.33; 22-24 Dec 243.50; 24-27 Dec 267.33; 18-28 Dec 239.70; 6-9 Jan 206.33; 17-19 Jan 247; 18-21 Jan 235.67 | 216.50-393.33 (n 1-6) | comps P0-P100 (median P10); band P0-P73; **market P57-P77 on 18-27 Dec, P58-P63 in January** | 4.27 vs 4.815 | 15 vs 26.5 (-11.5) | -0.15 | **30%/15% vs 36%/25%** | fix-listing / fix-listing | **Handback-aware: nothing proposed. Continuing: 18-19 Dec thin; 20-23 Dec hold (Reyhan's -5% not needed, not clearly wrong); 23 Dec about -5%; 24-27 Dec about -10% (Reyhan's +10/+5% not supported); 6-16 Jan hold; 17-21 Jan about -10%** |
| P15 | no listing of ours | 22-24 Dec £151.25 (n 2); 17-19 Jan £174.25 (n 6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 18 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | Unconfirmed (**day 15**). 18-27 Dec open in PriceLabs and on Airbnb (whole gap £2,397 / 10 n). Reyhan's 17 Dec save moved 20-23 Dec to -5% min 2. For Corentin: confirm handback (then close 18-27 Dec everywhere) or continuing. |
| **t-p04-doublebook** | **Not fixed (day 49).** 1455 sells 18-20 Dec (check-in tonight) over the 1657 stay in progress, and 2-4 / 3-5 Jan; closed 19 Dec-1 Jan (day 24); open across January. |
| **a-reyhan / P04** | New 17 Dec 16:38Z: 20-23 Dec -7% min 2 (third cut in three days; against the evidence; min 2 against policy: confirm or revert). January -5/-6% unchanged and not supported on 4-16 Jan: confirm or revert. |
| **a-reyhan / P12** | New 17 Dec 16:36Z: 18-23 Dec -5% min 2 (replaces -2%/+5% min 3 on 20-23 Dec). Still live: 24-25 Dec +10%, 26-27 Dec +5%. Evidence (continuing): 20-23 Dec hold, 24-27 Dec about -10%, 17-21 Jan about -10%. |
| Comp sets | Unchanged ids. P04 985683261536682900 returned no price on any stay (day 1, listing live). P01 1684834789445533643 not returned (day 8) but gained a review: kept. P12 29297702 still placeholder-like (£1,032-1,085/n), excluded. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-18 06:59:10-07:17:32Z. "17 Dec x" = same comp and stay in yesterday's committed table, where different by more than £1. `*` = found by the 0.3 km (ours 0.15 km) recheck; "–" = not returned (booked/unavailable/min stay). Differentiators: carried from listing-page reads 25 Oct-15 Nov (via the 17 Dec table); Superhost/Guest favourite read today. Full source per row: `data/snapshots/2026-12-18/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Cancellation policy: NOT CHECKED.

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 17 Jan-19 Jan | 18 Dec-21 Dec | 18 Dec-28 Dec | 19 Dec-21 Dec | 20 Dec-23 Dec | 21 Dec-24 Dec | 23 Dec-26 Dec | 24 Dec-27 Dec | 25 Dec-28 Dec | 6 Jan-9 Jan | 10 Jan-13 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; today: no Superhost | – | – | – | 237.5 | – | – | – | – | – | – | – | – | 225 | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; today: no Superhost | – | – | – | – | – | – | – | 297.33 (17 Dec 306.67) | 306.67 | 351.67 | 383.33 | 393.33 | 283.33 | 280 | 290 | 276.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (81) | none listed; today: Superhost | – | – | – | – | – | – | – | – | 165 (17 Dec 170.67) | – | – | – | – | 145.33 (17 Dec 143) | 158.67 (17 Dec 160) | 146 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.82 (22) | none listed; today: Superhost | – | – | – | – | – | – | – | – | – | – | – | – | 225 | 220 | 230 | 220 |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); today: no Superhost | – | 1035 | 1035 | 1085 (17 Dec 1035) | – | – | 1035 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 1032.33 (17 Dec 1065.67) | 1032.33 | 1065.67 (17 Dec 1032.33) | 1082.33 (17 Dec 1032.33) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift; today: no Superhost | – | – | – | – | – | – | – | – | – | – | – | – | 282 | 282 | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); listing page: no air conditioning; today: Superhost | – | – | – | 195.5 | – | – | – | – | – | 269.67 | – | – | – | 185.67 | – | 185.67 |
| **Ours 1414703602412646285** | | | | | **280** (17 Dec 271) | **243.5** | not returned | **247** | **264** (17 Dec 255) | **239.7** (17 Dec 234.4) | **257** (17 Dec 268) | **234.33** (17 Dec 257.33) | **232.67** (17 Dec 262.67) | **255.33** (17 Dec 274.67) | **267.33** (17 Dec 279.67) | **276.33** (17 Dec 287.33) | **206.33** | **208** | **221** (17 Dec 231) | **235.67** |
| **Room (PriceLabs = Smoobu), avg/n** | | | | | 255.5 | 236 | 283.5 | 205 | 251.67 | 264.3 | 254 | 240.67 | 238.67 | 268.33 | 284 | 295.67 | 204.33 | 206.33 | 211 | 206 |
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | **216.5** (2) | n/a (0) | n/a (0) | n/a (0) | **297.33** (1) | **235.84** (2) | **310.67** (2) | **383.33** (1) | **393.33** (1) | **253.5** (4) | **222.5** (6) | **230** (5) | **222.5** (6) |
| **Band median (n)** | | | | | 260 (3) | 259.5 (7) | 262 (7) | 222.5 (15) | 314.83 (2) | 271.85 (2) | 372.5 (3) | 270.66 (8) | 256.67 (10) | 262 (11) | 262 (11) | 266.33 (9) | 223 (18) | 209.67 (22) | 229 (20) | 220 (21) |
| **Our pctl vs comps (vs median)** | | | | | – | – | – | P100 (+14.1%) | – | – | – | P0 (-21.2%) | P50 (-1.3%) | P0 (-17.8%) | P0 (-30.3%) | P0 (-29.7%) | P0 (-18.6%) | P33 (-6.5%) | P20 (-3.9%) | P67 (+5.9%) |
| **PriceLabs market pctl (room)** | | | | | P69 | P57 | P73 | P62 | P68 | P69 | P70 | P63 | P60 | P68 | P74 | P77 | P58 | P61 | P61 | P63 |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12)); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 17 Jan-19 Jan | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 2 Jan-4 Jan | 3 Jan-5 Jan | 4 Jan-7 Jan | 9 Jan-12 Jan | 11 Jan-14 Jan | 13 Jan-16 Jan | 18 Jan-21 Jan | 25 Jan-28 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; today: Superhost | – | – | – | – | – | – | – | – | – | – | – | 244.33 | 236* | 244.33 | 236* | 236* |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking; today: Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (32) | Free parking; today: Superhost/Guest fav | – | – | – | – | – | – | – | – | 152.5 (17 Dec 156.5) | 139 | 133.33 | – | – | – | 142.33 | 139.33 |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking; today: Superhost | – | – | – | – | – | – | – | – | 211 (17 Dec 275) | 189 (17 Dec 275) | 201.33 (17 Dec 273.33) | 207.33 (17 Dec 273.33) | 205.33 (17 Dec 273.33) | 211.33 (17 Dec 273.33) | – | 203.33 (17 Dec 248.33) |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; today: no Superhost | – | 222 | – | 199 | – | – | – | 222 | – | 207 | 207 | 199 | 199 | 199 | 199 | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (31) | Parking (in name); today: no Superhost | – | – | – | – | – | – | – | – | – | – | – | 167.33 | 161.67 | – | 161.67 | 161.67 |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.95 (20) | Free street parking; today: Superhost/Guest fav | – | – | – | – | – | – | – | – | 214 | 208 | 185.33 | 189.33 | – | – | – | 185.33 |
| **Ours 1657859794156786222** | | | | | not returned | **188** (17 Dec 191.5) | not returned | not returned | not returned | **170** (17 Dec 173.67) | **158.5** (17 Dec 162.25) | **170.33** (17 Dec 174.33) | not returned | not returned | **143** | **141.67** | **143.33** | **147.33** (17 Dec 154.33) | **171.67** | **170** |
| **1455876748739910219 (unsynced, ours)** | | | | | **244** (17 Dec 225.5) | not returned | not returned | **224.5** | not returned | not returned | not returned | not returned | **226** | **210** | **187.33** | **180.67** | **182.33*** | **181*** (17 Dec 189) | **205.33*** | **206** |
| **Room (PriceLabs = Smoobu), avg/n** | | | | | 165 | 161 | 173 | 137 | 162.33 | 160 | 160.5 | 160.67 | 138.5 | 129.5 | 124.67 | 123 | 125.33 | 130.67 | 138 | 136 |
| **Comp median (n)** | | | | | n/a (0) | **222** (1) | n/a (0) | **199** (1) | n/a (0) | n/a (0) | n/a (0) | **222** (1) | **211** (3) | **198** (4) | **193.33** (4) | **199** (5) | **202.17** (4) | **211.33** (3) | **180.33** (4) | **192.17** (6) |
| **Band median (n)** | | | | | n/a (0) | 230 (3) | 193.75 (2) | 165.75 (8) | 235 (1) | 210.5 (2) | 230 (1) | 226 (2) | 155 (7) | 165 (8) | 201.33 (15) | 203.17 (16) | 183.33 (14) | 196.67 (13) | 180.67 (13) | 191 (14) |
| **Our pctl vs comps (vs median)** | | | | | – | P0 (-15.3%) | – | – | – | – | – | P0 (-23.3%) | – | – | P25 (-26.0%) | P0 (-28.8%) | P0 (-29.1%) | P0 (-30.3%) | P50 (-4.8%) | P33 (-11.5%) |
| **PriceLabs market pctl (room)** | | | | | P48 | P44 | P48 | P35 | P49 | P47 | P46 | P45 | P34 | P30 | at or below P25 | at or below P25 | at or below P25 | P30 | P36 | P34 |

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.8 (5)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 17 Jan-19 Jan |
|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony; today: no Superhost | – | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed; today: no Superhost | – | 324 (17 Dec 357) | 309 (17 Dec 324) | 245* |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.44 (178) | none listed; today: no Superhost | – | – | – | 202.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.83 (60) | Lift; today: no Superhost | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony; today: no Superhost | – | – | – | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.96 (23) | Skyline view/Free parking/Lift/balcony; today: Superhost/Guest fav | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.48 (21) | Lift/balcony; today: no Superhost | – | – | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.84 (19) | Lift; today: no Superhost | – | – | 335 | 275 |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (48) | Lift/patio or balcony; today: Superhost/Guest fav | – | 399.5* | 430 | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view; today: Superhost/Guest fav | – | – | – | – |
| **Ours 1684808250380202589** | | | | | not returned | not returned | not returned | not returned |
| **Room (PriceLabs = Smoobu), avg/n** | | | | | 206.5 | 191 | 237 | 191 |
| **Comp median (n)** | | | | | n/a (0) | **361.75** (2) | **335** (3) | **245** (3) |
| **Band median (n)** | | | | | 294 (2) | 323.25 (8) | 362.5 (6) | 234.25 (20) |
| **Our pctl vs comps (vs median)** | | | | | – | – | – | – |
| **PriceLabs market pctl (room)** | | | | | P34 | at or below P25 | P46 | P47 |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (5)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 17 Jan-19 Jan |
|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; today: no Superhost | 168 (17 Dec 173) | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; today: no Superhost | 165 | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; today: no Superhost | – | – | – | 143.5 |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; today: Superhost/Guest fav | – | 248.5 | 248.5 | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.3 (23) | none listed; today: no Superhost | – | – | 207.5 (17 Dec 213.5) | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; today: no Superhost | – | – | – | – |
| **Ours 1681417771483132994** | | | | | not returned | not returned | not returned | not returned |
| **Room (PriceLabs = Smoobu), avg/n** | | | | | n/a | 128 | 146 | 134 |
| **Comp median (n)** | | | | | **166.5** (2) | **248.5** (1) | **228** (2) | **172** (2) |
| **Band median (n)** | | | | | 166.5 (2) | 125.5 (5) | 197 (4) | 170.5 (12) |
| **Our pctl vs comps (vs median)** | | | | | – | – | – | – |
| **PriceLabs market pctl (room)** | | | | | – | – | – | – |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no stored comp set, reference band only); 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 17 Jan-19 Jan |
|---|---|---|---|---|---|---|---|---|
| **Room (PriceLabs = Smoobu), avg/n** | | | | | 196.5 | 165 | 193.5 | 191 |
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 241.5 (1) | 188 (4) | 169.5 (6) | 174.25 (6) |
| **Our pctl vs comps (vs median)** | | | | | – | – | – | – |
| **PriceLabs market pctl (room)** | | | | | P76 | P58 | P68 | P84 |

### P15 Devons Road 1BR, sleeps 4; 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 17 Jan-19 Jan |
|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.73 (11) | none listed; today: no Superhost | – | – | – | 190 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; today: Superhost/Guest fav | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.87 (15) | Paid parking; today: Superhost | – | 135 | – | 135 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; today: no Superhost | – | 167.5 | – | 167.5 |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (25) | Free parking; today: Guest fav | – | – | – | 181* |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; today: Superhost | – | – | – | 124 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; today: no Superhost | – | – | – | 190 |
| **Room (PriceLabs = Smoobu), avg/n** | | | | | n/a | n/a | n/a | n/a |
| **Comp median (n)** | | | | | n/a (0) | **151.25** (2) | n/a (0) | **174.25** (6) |
| **Band median (n)** | | | | | 150 (1) | 160 (6) | 176.25 (2) | 138.5 (10) |
| **Our pctl vs comps (vs median)** | | | | | – | – | – | – |
| **PriceLabs market pctl (room)** | | | | | – | – | – | – |


Data gaps:
- Stored comp history before 18 Dec is not available on this container (snapshot folders 17 Dec and older are gone); day-over-day comparisons use yesterday's committed tables only.
- Booking.com and Vrbo (all refs, incl. whether P12 is still on sale there for 18-27 Dec): NOT CHECKED (bot check / proxy; no bypass).
- Cancellation policy and listing-page differentiators (view, balcony, lift, parking, floor): NOT CHECKED today; carried from 25 Oct-15 Nov reads. Superhost/Guest favourite and ratings/review counts read today.
- Fewer stays than yesterday (48 vs 182 wide searches): no P12/P04 stays beyond those listed; 16-18 Jan dropped for the new 30-day stay 17-19 Jan.
- Thin samples: P12 18-22 Dec (stored comps n 0, band n 2-3, contradictory); P12 Christmas stored comps n 0-2; P04 20-24 Dec (stored n 0-1, band n 1-3). P01/P09/P15 comp medians n 1-3.
- Why Airbnb cards move without a room move (P12 18-20 Dec up while room fell; 1455 same-day stay up again; 1455's -£24/stay on the night about 28 days out): NOT VERIFIED.
- P04 985683261536682900 returned no price on any stay today (listing live): cause NOT CHECKED.
- P09 and P15 market percentiles: NOT CHECKED (no PriceLabs call / no listing).
- 18 Dec room prices come from `get_neighbourhood_data` `final_price` (not in `prices.csv`).
- Supported ranges convert all-in medians to room prices with our own card/room ratio per stay: approximate.
