# Competitor positioning: EAST batch (D = 2026-12-22, Tuesday)

Batch: P04 (plus 1455, its unsynced Airbnb copy) and P12, with numbers only for P07, P09 and P15. P01 has no comp set (retired 21 Dec: handed back, last night 20 Dec). No P01 search or row.
- **Scott Ellis Gardens and Eagle Wharf 13/19 are not priced here.** comp-central covers them. No SEG or EW rows from comp-east.
- **P07** is blocked on purpose (policy). **P09** is handed back. **P15** has no listing in this account (it is in the second account, t-unmapped). For these three: numbers only, nothing proposed.
- **P12:** `handbacks.P12` puts the last night at 13 Dec (a-p12-handback-0412, **day 19**). Airbnb still sells it. It is shown two ways: handback-aware (nothing proposed) and continuing.

**Method (same as 21 Dec)**
- **Comp ids:** the stored set, unchanged. **No comp replaced today.**
  - All 31 stored and own pages are live (room pages read 06:59:23-07:00:07Z).
  - Every P04 and P12 comp is priced on 5-15 of 16-17 stays.
  - Inactive-looking, but not replaced because nothing is sold there:
    - P09 49956451 and 52679401: no price on 5 of 5 stays, second day.
    - P15 1528442618668335413: 0 of 5 stays.
- **Stays** (the same stays for comps and for ours; `date` in `comps.csv` = check-in):
  - Core, every ref:
    - tonight / midweek Tue-Thu 22-24 Dec;
    - next Fri-Sun 25-27 Dec;
    - NYE 31 Dec-2 Jan;
    - 19-21 Jan (kept for day-over-day);
    - **30 days out: 21-24 Jan** (3 nights, so P04's min 3 can book).
  - January weekends (Fri-Mon): 8-11, 15-18 and 22-25 Jan, and 29 Jan-1 Feb.
  - P04 extras:
    - the 1455 check stays 2-4, **2-5** (new) and 3-5 Jan;
    - 4-7, 12-15 and 25-28 Jan;
    - 5-9 Feb (P04 has min 4 in February).
  - P12 extras:
    - 22-28 Dec (the Christmas gap), 23-26, 24-27 and 25-28 Dec;
    - 6-9, 10-13 and 18-21 Jan;
    - 5-8 Feb.
- **Access (public Airbnb pages only, 0 failures):**
  - 48 wide map searches, 06:56:54-06:58:44Z, paginated to the end.
  - 185 rechecks in a 0.3 km box (0.15 km for ours), 07:00:20-07:04:46Z, with 16 hits.
  - 283 listing pages (31 stored or ours, 252 band) for rating, reviews, capacity, Superhost and Guest favourite.
  - **Booking.com and Vrbo: NOT CHECKED** (no bot-check bypass; Vrbo is not reachable from this session). Cancellation policy: NOT CHECKED.
- **Price basis:**
  - Airbnb = search-card total divided by nights, after visible discounts. Cleaning and the Airbnb fee are **included**; no separate taxes are shown.
  - PriceLabs room = `prices.csv` 22 Dec (room only, cleaning **excluded**). 22 Dec itself = `get_neighbourhood_data` `final_price`.
  - Band = every Airbnb listing in the same searches with the same bedroom count, 10+ reviews, inside the radius.
- **Supported range:**
  - From comp median x (1 + `quality_premium`) up to the comp median.
  - Converted to a room price with that stay's own card-to-room ratio.
  - Needs comp n of 3 or more; otherwise the band median is used and labelled.
- **PriceLabs (read-only, 5 calls, each sent alone, all status 200):**
  - `get_neighbourhood_data` detail for P04, then for P12;
  - `get_listing_date_overrides` for P04, then for P12 (22 Dec-20 Feb);
  - `get_user_logs` (listing: P04 + P12, 21-22 Dec).
- **Data written:** `data/snapshots/2026-12-22/comps.csv` already existed (1,931 lines from other agents, header identical). Under `flock data/snapshots/2026-12-22/.comps.csv.lock` I appended **903 rows**, making 2,834 lines, all 11 columns:
  - 296 `comp-east` (every stored comp x stay; NOT RETURNED kept with a blank price; 29297702 excluded as placeholder-like, over £1,000/n);
  - 512 `east-refband`;
  - 95 `east-ours` (Airbnb cards incl. 1455, plus PriceLabs room rows).

## What changed since 21 Dec (this batch)
1. **No new PriceLabs saves on P04 or P12.**
   - `get_user_logs` for 21-22 Dec returns only Reyhan's two P12 saves at 21 Dec 00:15:19Z and 00:15:24Z, both already reported yesterday.
   - `get_listing_date_overrides` matches yesterday on both listings:
     - P04: -10% min 3 on 4-31 Jan; -5% min 4 on 1-20 Feb.
     - P12: 22 Dec -20% min 3; 23-25 Dec +2% min 3; 10-14 and 17-21 Jan -5% min 2.
2. **P04 is pushed and in sync, and the push reached Airbnb.**
   - Smoobu = PriceLabs on every open P04 night today: 4 Jan 149/149, 5 Jan 147/147, 20 Jan 123/123, 19 Feb 170/170. Yesterday these were 148/141, 148/119, 123/130 and 166/196.
   - This is the 21 Dec 08:15Z push (ctx22).
   - The 1657 4-7 Jan card rose from **£143.33 to £152.67/n (+£9.33)**. The Smoobu room rose £12/n (125.33 -> 137.33), so card/room = 0.78. That fits the 0.765 inside-28-days layer (inference).
   - The t-pl-push-1811 P04 mismatch is **closed**.
3. **1455 still sells over the booked 27 Dec-4 Jan stay (day 53; details below).** It also cut 19-21 Jan from £226 to £214/n, cause NOT VERIFIED (it is unsynced).
4. **P12:**
   - 21 Dec passed unsold.
   - Tonight 22-24 Dec is still not bookable (min 3 on 22 Dec).
   - The lead-time layer moved again, as predicted yesterday:
     - 18-21 Jan card £209.67 -> £203 (-3.2%) while the room rose £186.33 -> £188.33;
     - 19-21 Jan card £233 -> £221.5 (-4.9%) while the room rose £189 -> £190.5.
     - 19 Jan is now 28 days out.
   - The engine raised 6 Jan from 195 to 215 (DSO unchanged; cause NOT CHECKED). The 6-9 Jan card rose £198.33 -> £203.33.
5. **Comps:**
   - P04:
     - 593405916827094880 not returned on 22-24 Dec (was £222; probably booked).
     - 1733027244747346716 cut again: 3-5 Jan £119 -> £115.5; 4-7 Jan £122 -> £113.67.
     - 1193087690344044898 back on 25-28 Jan at £236.
     - 1561622457725657732 now priced on 11 of 16 stays (£110-120).
     - 1577633201778145138 4.76 (42) -> 4.74 (43).
   - P12:
     - **1098554019818216597 cut Christmas by £10-21/n:** 23-26 Dec £342.33 -> £319.33; 24-27 Dec £383.33 -> £362.67; 25-28 Dec £393.33 -> £383.33.
     - 1077363497194834681 +£5/n on January stays.
     - 1120913156789373408 4.86 (81) -> 4.87 (82).
   - **The P12 Christmas band median fell:** 23-26 Dec £262 -> £246.67 (n 12); 25-28 Dec £289.16 -> £266.33 (n 9).
   - P09 1501211872839579235 no longer returned on 25-27 Dec (was £165).
6. **Market (PriceLabs, room basis):**
   - P04 2BR 142/172/217/273 (n 92), unchanged.
   - P12 2BR 161/205/236/299 (n 124; was 160/205/236/302, n 122).
   - Booked next 30/60 (`pl_kpis` 22 Dec): **P04 47%/23% vs market 22%/14%** (unchanged); P12 30%/15% vs 34%/25%.

## Priority 1: P04 Barking (in management)
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). 1657 has 4.33 from 12 reviews; the comp median is 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **`recommend`** (median stored-comp percentile **P29**, n 9):
  - 30 days **raise +10%** ("booked +25% vs market but priced at P29: under-priced");
  - 60 days **raise +5%**.
- **Christmas and NYE are fully booked** (21 Dec-3 Jan). For the record: comps NYE £251 (n 1); market P47-P64.
- **60-day market position** (open nights, PriceLabs `final_price` vs the 2BR market):
  - 4-18 Jan: **median P25, with 13 of 15 nights under P25** (£122 vs market P50 £153).
  - 19-31 Jan: P29, 2 of 13 under P25.
  - 1-19 Feb: P38.

| Stay | 1657 card £/n | Room avg | Comp median (n), ours vs, pctl | Band median (n) | Supported -> room | Market pctl |
|---|---|---|---|---|---|---|
| **4-7 Jan** | 152.67 (21 Dec 143.33) | 137.33 | 185.33 (5), -17.6%, P40 | 207 (15) | **+3% to +21%** -> 142-167 | P39 |
| **8-11 Jan** (Fri-Mon) | 136.00 | 115.67 | 193.33 (7), -29.7%, P29 | 185 (18) | **+21% to +42%** -> 140-164 | at or below P25 |
| 12-15 Jan | 139.67 | 120.67 | 204.50 (4), -31.7%, P25 | 197.83 (14) | **+25% to +46%** -> 150-177 | at or below P25 |
| **15-18 Jan** (Fri-Mon) | 140.67 | 122.00 | 199.00 (3), -29.3%, P33 | 241.67 (13) | **+20% to +42%** -> 147-173 | at or below P25 |
| 19-21 Jan | not bookable (min 3) | 122.00 | 178.50 (3) | 169.75 (8) | n/a | at or below P25 |
| **21-24 Jan** (30 days out) | 167.33 | 133.33 | 199.00 (3), -15.9%, P33 | 196.67 (11) | +1% to +19% -> 135-159 | P28 |
| **22-25 Jan** (Fri-Mon) | 166.67 | 132.33 | 203.67 (4), -18.2%, P25 | 208.33 (11) | +4% to +22% -> 137-162 | P29 |
| 25-28 Jan | 162.33 | 127.67 | 185.33 (7), -12.4%, P43 | 199 (17) | -3% to +14% -> 124-146 | P30 |
| **29 Jan-1 Feb** (Fri-Mon) | 164.33 | 129.67 | 193.33 (7), -15.0%, P29 | 195.33 (15) | 0% to +18% -> 130-153 | P29 |
| 5-9 Feb (4 n) | 163.75 | 142.50 | 188.50 (5), -13.1%, P20 | 190 (19) | -2% to +15% -> 139-164 | P38 |

**What the evidence supports (22 Dec; same call as 21 Dec, sizes on today's prices):**
- **January: Reyhan's 19 Dec -10% on 4-31 Jan is still not supported.**
  - 1657 is at P25-P43 vs comps and -12% to -32% vs the comp median.
  - The market is at or below P25 on 8-21 Jan.
  - P04 is booked +25 points over market on the next 30 days.
  - Every 4-18 Jan range starts at +3% (4-7 Jan, after the push) or +20% and higher.
  - Within the stated override cap in a-p04-dec-0912:
    - **4-18 Jan -10% -> +5%:** 15 nights, £1,837 -> £2,143, **+£306** list.
    - **19-31 Jan -10% -> 0%:** 13 nights, £1,672 -> £1,858, **+£186** list.
  - These are list-price deltas, not expected values.
- **February: Reyhan's 20 Dec -2% -> -5% is still not supported.** 5-9 Feb is P20 / -13.1%, and the range starts at -2%. Confirm or revert (a-reyhan-2012), keeping min 4:
  - back to -2% on 1-19 Feb: £2,736 -> £2,822, +£86;
  - or to 0%: +£144.

### Unsynced Airbnb 1455876748739910219: does it still sell 2-4 Jan? (t-p04-doublebook, day 53)
| Stay | 1455 card today (£/n) | 21 Dec | Our nights (`prices.csv`, Smoobu) |
|---|---|---|---|
| 22-24 / 25-27 Dec, 31 Dec-2 Jan | not returned | not returned | all BOOKED (21 Dec-3 Jan) |
| **2-4 Jan** | **226.00, bookable** (0.15 km recheck 07:01:07Z) | 226.00 | **2-3 Jan BOOKED** (Airbnb 27 Dec-4 Jan) |
| **2-5 Jan** (new) | **200.00, bookable** (wide search 2026-12-22T06:57:20Z) | not priced | 2-3 Jan BOOKED, 4 Jan open |
| **3-5 Jan** | **210.00, bookable** (0.15 km recheck 07:01:19Z) | 210.00 | 3 Jan BOOKED, 4 Jan open |
| **19-21 Jan** (2 n) | **214.00, bookable** (was 226) | 226.00 | open on 1657, min 3 |
| 4-7 / 8-11 / 12-15 / 15-18 / 21-24 / 22-25 / 25-28 Jan, 29 Jan-1 Feb, 5-9 Feb | 187.33 / 180.33 / 182 / 181.33 / 208.33 / 207.67 / 206 / 209 / 205.25 | same | open on 1657 |

- **Answer: yes. 1455 still sells 2-3 Jan, over the booked 27 Dec-4 Jan stay (day 53). Close 2-3 Jan on 1455 now.** Three different stays across those nights were bookable today.
- It still accepts **2-night stays** (2-4 Jan, 3-5 Jan, 19-21 Jan), below `listing_facts.P04.min_stay_rule` (never under 3).
- It was not returned on any Christmas or NYE stay (closed 20 Dec-1 Jan for the 28th day; a search miss does not prove the nights are closed).
- **Price (for the record):**
  - `quality_premium(4.69, 4.83)` = -0.056.
  - 1455 is above the comp median on 11 of 14 priced stays (-11% to +28%).
  - It asks **+30% to +34%** more than 1657 on the same January stays (8-11 Jan £180.33 vs £136).
- **The action on 1455 is closing nights, not price.**

## Priority 2: P12 Mile End (handback unconfirmed, day 19)
- **Still on Airbnb? Yes.** 1414703602412646285, 4.27 (15), is bookable on 14 of 17 stays.
  - The misses:
    - 22-24 Dec (min 3 on 22 Dec);
    - 25-27 Dec (min 3 on 25 Dec);
    - NYE (booked 28 Dec-5 Jan).
  - No new saves since 21 Dec 00:15:24Z.
- **Quality:** `quality_premium(4.27, 4.79)` = **-0.15** (cap). The comp median is 4.79 from 24 reviews (gap -9).
- **`recommend`** (median stored-comp percentile **P27**, n 14):
  - 30 days **raise +5%** ("in line with market but priced below what quality supports (P27)");
  - 60 days **fix-listing** ("behind market -10% while already at P27").
- **60-day market position** (PriceLabs `final_price`):
  - Christmas 22-27 Dec median **P69** (£260 vs market P50 £225);
  - 4-18 Jan P55;
  - 19-31 Jan P60;
  - 1-19 Feb P63;
  - no night under P25.

| Stay | Card £/n | Room avg | Comp median (n), vs, pctl | Band median (n), vs, pctl | Supported (basis) -> room | Market | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **22-24 Dec** (tonight, Tue-Thu) | not bookable (min 3) | 234.50 | none | 259.50 (5) | n/a | P58 | min 3 still blocks the only Tue-Thu stay |
| 22-28 Dec (gap) | 245.67 | 259.50 | 316.17 (1) THIN | 253.75 (6), -3.2%, P50 | -12% to +3% (band) -> 228-268 | P67 | inside: hold |
| 23-26 Dec | 250.00 (251.67) | 261.33 | 319.33 (1) THIN | 246.67 (12), +1.3%, P58 | -16% to -1% (band) -> 219-258 | P68 | **at the top edge (room +1% over)**; band fell £15; hold (2 days out, a cut is not supported by a +1% gap) |
| 24-27 Dec | 255.00 | 267.67 | 362.67 (1) THIN | 258.00 (11), -1.2%, P45 | -14% to +1% -> 230-271 | P71 | inside: hold |
| **25-27 Dec** (Fri-Sun) | not bookable (min 3) | 271.50 | none | 245.50 (7) | n/a | P73 | min 3 on 25 Dec |
| 25-28 Dec | 261.33 | 276.00 | 383.33 (1) THIN | 266.33 (9), -1.9%, P44 | -13% to +2% -> 239-281 | P74 | inside: hold |
| **31 Dec-2 Jan** (NYE) | booked | 317.00 | none | 402.00 (3) | n/a | P82 | sold |
| 6-9 Jan | 203.33 (198.33) | 200.33 | 253.50 (4), -19.8%, P0 | 212.67 (17) | **+6% to +25%** -> 212-250 | P58 | about +6% (6-9 Jan -5% -> 0%: £790 -> £832) |
| **8-11 Jan** (Fri-Mon) | 195.33 | 189.67 | 256.00 (4), -23.7%, P0 | 228.00 (23) | **+11% to +31%** -> 211-249 | P54 | about +8% (same DSO removal) |
| 10-13 Jan | 191.33 | 184.33 | 222.50 (6), -14.0%, P33 | 207.67 (21) | -1% to +16% -> 182-214 | P54 | **Reyhan's -5% not supported: to 0%** (10-14 Jan £931 -> £980) |
| **15-18 Jan** (Fri-Mon) | 200.33 | 196.33 | 230.00 (5), -12.9%, P20 | 230.00 (21) | -2% to +15% -> 192-225 | P58 | inside, low end; 15-16 Jan -5% -> 0% optional (+£21) |
| 18-21 Jan | 203.00 (209.67) | 188.33 | 225.00 (6), -9.8%, P33 | 203.33 (22) | -6% to +11% -> 177-209 | P57 | hold (layer now biting) |
| 19-21 Jan | 221.50 (233) | 190.50 | 242.50 (3), -8.7%, P33 | 221.50 (15) | -7% to +10% -> 177-209 | P58 | hold |
| **21-24 Jan** (30 days out) | 235.00 | 205.33 | 230.00 (5), +2.2%, P60 | 225.33 (24) | -17% to -2% -> 171-201 | P62 | room 2% over; hold (card falls about 15% as nights cross 28 days) |
| **22-25 Jan** (Fri-Mon) | 238.33 | 209.00 | 230.00 (5), +3.6%, P60 | 224.00 (23) | -18% to -4% -> 171-202 | P64 | hold room (layer) |
| **29 Jan-1 Feb** (Fri-Mon) | 234.33 | 204.67 | 230.00 (5), +1.9%, P60 | 229.00 (22) | -17% to -2% -> 171-201 | P61 | hold room (layer) |
| 5-8 Feb | 240.33 | 211.33 | 253.50 (4), -5.2%, P50 | 236.67 (21) | -10% to +6% -> 189-223 | P63 | inside: hold |

- **Continuing case (updates a-p12-hold):**
  - Christmas is inside or at the top edge of the band-based range on every bookable stay. Hold.
  - The P12 Christmas comp n is 1 and the band median fell £12-23. A cut is not supported because the gap is +1% at most.
  - **Min 3 on 22 Dec removes tonight's 2-night stay and the only Tue-Thu stay. Min 2 if continuing** (same-day; no price call).
  - January: 6-11 Jan about +6-8% (remove the -5% DSOs: +£42); **10-14 Jan -5% -> 0% (+£49)**; 15-16 Jan optional 0% (+£21); from 18 Jan hold the room (layer).
- **Handback-aware view:** under policy none of these nights is ours, so nothing is proposed. P12 goes to Corentin with a-p12-handback-0412 (day 19): confirm the handback, or record that P12 continues.

## Numbers only: P01 (retired), P07, P09, P15
- **P01:** comp set retired 21 Dec (handed back after 20 Dec). Nothing searched.
- **P07 Woolwich** (blocked on purpose):
  - 1BR band: 22-24 Dec £171.25 (n 4); 25-27 Dec £191 (5); NYE none; 19-21 Jan £174.25 (6); 21-24 Jan £169 (5).
  - Room (Blocked): 176.5 / 234.5 / 208.5 / 216.67.
  - Nothing proposed (policy).
- **P09 Greenwich** (handed back):
  - Comp medians: none; 25-27 Dec £248.50 (n 1); NYE £258.50 (1); 19-21 Jan £172 (2); 21-24 Jan £196.67 (3).
  - Ours 5.0 (5) vs 4.545 (25.5): `quality_premium` +0.15. Not returned on any stay. Nothing to sell.
  - 49956451 and 52679401 have no price on any stay (second day). Not replaced (no inventory).
- **P15 Devons Road** (second account):
  - Comp medians: £144.50 (n 2); none; none; £167.50 (5); £169.33 (6).
  - Band: £140 (8), £175 (3), £217.50 (1), £133.50 (12), £159.67 (9).
  - Comp median rating 4.84 (14).

## Summary per property
| Ref | Ours (Airbnb card £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P04 (1657) | 4-7 Jan 152.67; 8-11 Jan 136; 15-18 Jan 140.67; 21-24 Jan 167.33; 22-25 Jan 166.67; 29 Jan-1 Feb 164.33; 5-9 Feb 163.75 | 178.50-204.50 (n 3-7) | comps P20-P43 (median P29); market P25 on 4-18 Jan | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 47%/23% vs 22%/14% | raise +10% / raise +5% | **-15% to 0% vs median. Christmas/NYE sold. 4-18 Jan -10% -> +5% (+£306); 19-31 Jan -10% -> 0% (+£186); Feb -5% -> -2% (+£86) or 0% (+£144). Push mismatch closed** |
| P04 1455 (unsynced) | 180.33-226; 2-4 Jan 226, 2-5 Jan 200, 3-5 Jan 210 (over booked nights); 2-night stays accepted | same | -11% to +28% vs comp median | 4.69 | 26 | -0.056 | | | **Close 2-3 Jan now (day 53); never under 3 nights** |
| P12 | 22-28 Dec 245.67; 23-26 Dec 250; 24-27 Dec 255; 6-9 Jan 203.33; 8-11 Jan 195.33; 21-24 Jan 235 | 222.50-383.33 (n 1-6) | comps P0-P60 (median P27); market P54-P74 | 4.27 vs 4.79 | 15 vs 24 (-9) | -0.15 | 30%/15% vs 34%/25% | raise +5% / fix-listing | **Handback-aware: nothing. Continuing: Christmas hold, min 2 on 22 Dec; 6-11 Jan about +6-8%; 10-14 Jan -5% -> 0%; from 18 Jan hold room** |
| P01 | retired | n/a | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired 21 Dec |
| P07 | blocked on purpose | none (band £169-191) | n/a | n/a | n/a | n/a | n/a | n/a | nothing (policy) |
| P09 | handed back | 172-258.50 (n 1-3) | n/a | 5.0 vs 4.545 | 5 vs 25.5 | +0.15 | n/a | n/a | nothing to sell |
| P15 | second account | 144.50-169.33 (n 2-6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 22 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 53).** 1455 sells 2-4 Jan £226/n, 2-5 Jan £200/n and 3-5 Jan £210/n over the booked 27 Dec-4 Jan stay. It still takes 2-night stays. |
| **a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012 (P04)** | No change since 20 Dec 11:22:09Z. January -10% and February -5% are still not supported (+£306 / +£186 / +£86 list). |
| **t-pl-push-1811 (P04 part)** | **P04 mismatch closed:** Smoobu = PriceLabs on every open night, and Airbnb reflects it (4-7 Jan card +£9.33/n). |
| **a-p12-handback-0412 / a-p12-hold** | Day 19, unconfirmed. No new P12 saves. Continuing-case table updated (Christmas hold; 10-14 Jan to 0%). |
| **a-airbnb-rules** | The P12 18-21 / 19-21 Jan cards fell 3-5% while the room rose, as 19 Jan crossed 28 days. The P04 4-7 Jan card moved 0.78 x the room rise. Both fit the 0.765 inside-28-days layer (inference). |
| **t-comps** | No comp replaced. P09 49956451 / 52679401 and P15 1528442618668335413 unpriced (no inventory of ours; not replaced). PriceLabs Competitor Listings not enabled, so RGI cannot be measured. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-22 06:56:54-07:04:46Z.
- "(21 Dec x)" = the same comp and stay on 21 Dec, where it differs by more than £1.
- `*` = found by the 0.3 km recheck (0.15 km for ours). "–" = not returned (booked, unavailable or min stay).
- Differentiators are carried from listing-page reads (25 Oct-15 Nov). Superhost, Guest favourite, rating, reviews and capacity were read today.
- Full source per row (platform, URL, stay dates, search party, displayed total, cleaning included, check time): `data/snapshots/2026-12-22/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Cancellation policy: NOT CHECKED.

### P04 Barking 2BR, sleeps 6 (ours: synced 1657859794156786222, 4.33 (12); unsynced 1455876748739910219, 4.69 (26)); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 22 Dec-24 Dec | 25 Dec-27 Dec | 31 Dec-2 Jan | 2 Jan-4 Jan | 2 Jan-5 Jan | 3 Jan-5 Jan | 4 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 25 Jan-28 Jan | 29 Jan-1 Feb | 5 Feb-9 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | – | – | – | – | – | 252.33 | 236 | 252.33 | – | 252.33* | 252.33 | 236 | 252.33 | 243.5 |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (13) | added 21 Dec (replaced 985683261536682900); differentiators NOT READ; - | – | – | – | – | 120 | – | 114 | 116.67 | 110.33 | 115.67 | 120 | 115.67 | 115.67 | 111.33 | 118 | 111.5 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (33) | Free parking; Superhost/Guest fav | – | – | – | – | 117.33 | 115.5 (21 Dec 119) | 113.67 (21 Dec 122) | 128 | – | – | – | – | – | 135.33 | 139 | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.74 (43) | Free parking; Superhost (21 Dec 4.76 (42)) | – | – | 251 | 211.5 | 210 | 211.5 | 210 | 210 | 210 | – | – | – | 208.33 | 208.33 | 208.33* | 188.5 |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | – | – | – | – | – | 207 | 207 | 199 | 199 | 199 | 199* | 199 | 199 | 199 | 199* | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (31) | Parking (in name); Guest fav | – | – | – | – | – | – | – | 172.67 | – | – | 178.5 | – | – | 161.67 | 172.67 | 168.5 |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.95 (20) | Free street parking; Superhost/Guest fav | – | – | – | 214 | 193.33 | 208 | 185.33 | 193.33 | – | – | – | – | – | 185.33 | 193.33 | – |
| **Ours 1657859794156786222 (synced)** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | **152.67** (21 Dec 143.33) | **136** | **139.67** | **140.67** | not returned | **167.33** | **166.67** | **162.33*** | **164.33** | **163.75** |
| Room (PriceLabs), avg/n | | | | | 160 | 176.5 | 206.5 | 178.5 | 168.67 | 157 | 137.33 | 115.67 | 120.67 | 122 | 122 | 133.33 | 132.33 | 127.67 | 129.67 | 142.5 |
| **1455876748739910219 (unsynced, ours)** | | | | | not returned | not returned | not returned | **226*** | **200** | **210*** | **187.33** | **180.33*** | **182** | **181.33** | **214** (21 Dec 226) | **208.33** | **207.67** | **206*** | **209** | **205.25** |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **251** (1) | **212.75** (2) | **156.67** (4) | **207.5** (4) | **185.33** (5) | **193.33** (7) | **204.5** (4) | **199** (3) | **178.5** (3) | **199** (3) | **203.67** (4) | **185.33** (7) | **193.33** (7) | **188.5** (5) |
| **Band median (n)** | | | | | 238.75 (2) | 175.75 (2) | 251 (1) | 195.75 (6) | 167.17 (8) | 170.25 (8) | 207 (15) | 185 (18) | 197.83 (14) | 241.67 (13) | 169.75 (8) | 196.67 (11) | 208.33 (11) | 199 (17) | 195.33 (15) | 190 (19) |
| **Pctl vs comps (vs median)** | | | | | – | – | – | – | – | – | P40 (-17.6%) | P29 (-29.7%) | P25 (-31.7%) | P33 (-29.3%) | – | P33 (-15.9%) | P25 (-18.2%) | P43 (-12.4%) | P29 (-15.0%) | P20 (-13.1%) |
| PriceLabs market pctl (room) | | | | | P47 | P51 | P64 | P62 | P58 | P54 | P39 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P28 | P29 | P30 | P29 | P38 |
| **Pctl vs comps (vs median) 1455** | | | | | – | – | – | P100 (+6.2%) | P75 (+27.7%) | P75 (+1.2%) | P60 (+1.1%) | P43 (-6.7%) | P25 (-11.0%) | P33 (-8.9%) | P100 (+19.9%) | P67 (+4.7%) | P50 (+2.0%) | P71 (+11.2%) | P86 (+8.1%) | P80 (+8.9%) |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 22 Dec-24 Dec | 22 Dec-28 Dec | 23 Dec-26 Dec | 24 Dec-27 Dec | 25 Dec-27 Dec | 25 Dec-28 Dec | 31 Dec-2 Jan | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | – | – | – | – | – | – | – | 225 | 225 | 225 | 230 (21 Dec 225) | 230 (21 Dec 225) | 242.5 (21 Dec 237.5) | 226.67 | 225 | 230 (21 Dec 225) | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | – | 316.17 | 319.33 (21 Dec 342.33) | 362.67 (21 Dec 383.33) | – | 383.33 (21 Dec 393.33) | – | 283.33 | 293.33 | 280 | 293.33 | 276.67 | – | 290 | 293.33 | 293.33 | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.87 (82) | none listed; Superhost (21 Dec 4.86 (81)) | – | – | – | – | – | – | – | – | – | 142.33 | 157.33 (21 Dec 156) | 147.33 | – | – | – | 143.67 | 157.67 (21 Dec 155.67) |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.79 (24) | none listed; Superhost | – | – | – | – | – | – | – | 225* | 230 | 220 | 230 | 220 | – | 230 | 230 | 230 | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | – | – | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1047.5 (excl.) (21 Dec 1035) | 1049 (excl.) (21 Dec 1032.33) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33* (excl.) | 1032.33 (excl.) | 1032.33 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - | – | – | – | – | – | – | – | 282 | 282 | 282* | 282 | 282 | 282 | 282 | 282 | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | – | – | – | – | – | – | – | – | 185.67 | – | 185.67 | 195.5 | 199.67 | 199.67 | – | – |
| **Ours 1414703602412646285** | | | | | not returned | **245.67** | **250** (21 Dec 251.67) | **255** | not returned | **261.33** | not returned | **203.33** (21 Dec 198.33) | **195.33** | **191.33** (21 Dec 190) | **200.33*** (21 Dec 198.33) | **203** (21 Dec 209.67) | **221.5** (21 Dec 233) | **235** | **238.33** (21 Dec 236.67) | **234.33** (21 Dec 231.67) | **240.33** |
| Room (PriceLabs), avg/n | | | | | 234.5 | 259.5 | 261.33 | 267.67 | 271.5 | 276 | 317 | 200.33 | 189.67 | 184.33 | 196.33 | 188.33 | 190.5 | 205.33 | 209 | 204.67 | 211.33 |
| **Comp median (n)** | | | | | **–** (0) | **316.17** (1) | **319.33** (1) | **362.67** (1) | **–** (0) | **383.33** (1) | **–** (0) | **253.5** (4) | **256** (4) | **222.5** (6) | **230** (5) | **225** (6) | **242.5** (3) | **230** (5) | **230** (5) | **230** (5) | **253.5** (4) |
| **Band median (n)** | | | | | 259.5 (5) | 253.75 (6) | 246.67 (12) | 258 (11) | 245.5 (7) | 266.33 (9) | 402 (3) | 212.67 (17) | 228 (23) | 207.67 (21) | 230 (21) | 203.33 (22) | 221.5 (15) | 225.33 (24) | 224 (23) | 229 (22) | 236.67 (21) |
| **Pctl vs comps (vs median)** | | | | | – | P0 (-22.3%) | P0 (-21.7%) | P0 (-29.7%) | – | P0 (-31.8%) | – | P0 (-19.8%) | P0 (-23.7%) | P33 (-14.0%) | P20 (-12.9%) | P33 (-9.8%) | P33 (-8.7%) | P60 (+2.2%) | P60 (+3.6%) | P60 (+1.9%) | P50 (-5.2%) |
| PriceLabs market pctl (room) | | | | | P58 | P67 | P68 | P71 | P73 | P74 | P82 | P58 | P54 | P54 | P58 | P57 | P58 | P62 | P64 | P61 | P63 |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (5); handed back); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 22 Dec-24 Dec | 25 Dec-27 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan |
|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | – | – | 143.5 | 131.67 |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | – | 248.5 | – | 200.5 | 196.67 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.29 (24) | none listed; - (21 Dec 4.3 (23)) | – | – | 258.5 | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | – | – | – | 242.67* |
| **Ours 1681417771483132994** | | | | | not returned | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | | – | 138.5 | 204.5 | 141 | 141.67 |
| **Comp median (n)** | | | | | **–** (0) | **248.5** (1) | **258.5** (1) | **172** (2) | **196.67** (3) |
| **Band median (n)** | | | | | 105.5 (1) | 210.5 (2) | 258.5 (1) | 189 (11) | 142.17 (14) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no stored comps, band only); 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 22 Dec-24 Dec | 25 Dec-27 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan |
|---|---|---|---|---|---|---|---|---|---|
| Room (PriceLabs, Blocked), avg/n | | | | | – | 176.5 | 234.5 | 208.5 | 216.67 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) |
| **Band median (n)** | | | | | 171.25 (4) | 191 (5) | – (0) | 174.25 (6) | 169 (5) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 22 Dec-24 Dec | 25 Dec-27 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan |
|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - | – | – | – | 170.5* | 206.33* |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; Superhost/Guest fav | – | – | – | – | 179 |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.87 (15) | Paid parking; Superhost | 121.5 (21 Dec 128.5) | – | – | 135 | 151.67 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | 167.5 | – | – | 167.5 | 159.67 |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (25) | Free parking; Guest fav | – | – | – | 181 | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | – | – | 122.5 | 115.67 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – |
| **Comp median (n)** | | | | | **144.5** (2) | **–** (0) | **–** (0) | **167.5** (5) | **169.33** (6) |
| **Band median (n)** | | | | | 140 (8) | 175 (3) | 217.5 (1) | 133.5 (12) | 159.67 (9) |

Data gaps:
- Booking.com and Vrbo, all refs: NOT CHECKED. This includes whether P12 and 1455's nights are on sale there. No bot-check bypass was attempted; Vrbo is not reachable from this session.
- Cancellation policy and listing-page differentiators (view, balcony, lift, parking, floor): NOT CHECKED today. They are carried from 25 Oct-15 Nov reads. The differentiators of P04 comp 1561622457725657732 have not been read.
- 1455 calendar: only searched stays were tested. Whether 20 Dec-1 Jan is closed on 1455 rests on search misses (NOT VERIFIED). Cause of 1455's 19-21 Jan cut (£226 -> £214): NOT VERIFIED.
- P12 6 Jan engine rise (195 -> 215) and the P04 night-level moves: cause NOT CHECKED (no `reason` call).
- The 28-day lead-time layer is inferred from cards; the Airbnb/Smoobu rule itself was not read (a-airbnb-rules).
- Thin samples:
  - P04 Christmas/NYE: comp n 0-1 (sold anyway).
  - P12 Christmas: comp n 0-1 (decisions rest on the band, n 5-12).
  - P09 and P15: n 0-6.
  - P07: band only.
- Rechecks covered the stored comps and ours on stays where the wide search missed them (185 rechecks). Not-returned rows can be booked, unavailable or min-stay; which of these is NOT VERIFIED.
- Market percentiles for P07, P09 and P15: NOT CHECKED (no call; nothing to sell).
- Supported ranges convert all-in medians to room prices with our own card/room ratio per stay. They are approximate.
