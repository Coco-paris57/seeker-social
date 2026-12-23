# Competitor positioning: EAST batch (D = 2026-12-23, Wednesday)

Batch: P04 (plus 1455, its unsynced Airbnb copy) and P12, with numbers only for P07, P09 and P15.
- **P01:** no comp set (retired 21 Dec; P01 left management, last night 20 Dec). No P01 search and no P01 row.
- **Not priced here:** Scott Ellis Gardens and Eagle Wharf 13/19. comp-central covers them. No SEG or EW rows from comp-east.
- **P07** is blocked on purpose (policy). **P09** is handed back. **P15** has no listing in this account (second account, t-unmapped). For these three: numbers only, nothing proposed.
- **P12:** `handbacks.P12` puts the last night at 13 Dec. Airbnb still sells it (a-p12-handback-0412, **day 20**). It is shown two ways: handback-aware (nothing proposed) and continuing.

**Method (same as 22 Dec)**
- **Comp ids:** the stored set, unchanged. **No comp replaced today.**
  - All 31 stored and own room pages are live (read 07:06:13-07:06:57Z).
  - Every P04 and P12 comp is priced on at least 1 of 18 stays.
  - Inactive-looking, but not replaced because we sell nothing there:
    - P09 49956451 and 52679401: no price on 7 of 7 stays (third day).
    - P15 1528442618668335413: no price on 7 of 7 stays.
- **Stays** (the same stays for comps and for ours; `date` in `comps.csv` = check-in):
  - **Core, every ref:**
    - tonight 23-24 Dec;
    - next Fri-Sun 25-27 Dec;
    - **midweek Tue-Thu 29-31 Dec (new)**;
    - NYE 31 Dec-2 Jan;
    - 19-21 Jan and 21-24 Jan (kept for day-over-day);
    - **30 days out: 22-25 Jan** (Fri-Mon).
  - **January weekends:** 8-11, 15-18 and 29 Jan-1 Feb.
  - **P04 extras:**
    - the 1455 check stays 2-4, 2-5 and 3-5 Jan;
    - 4-7, 12-15 and 25-28 Jan;
    - 5-9 Feb;
    - **16-20 Feb (new; covers the 18-19 Feb item in a-reyhan-2012)**.
  - **P12 extras:**
    - **23-28 Dec (the Christmas gap; was 22-28 Dec)**;
    - 23-26, 24-27 and 25-28 Dec;
    - 6-9, 10-13 and 18-21 Jan;
    - 5-8 Feb.
  - Dropped: 22-24 and 22-28 Dec (now in the past).
- **Access (public Airbnb pages only, 0 failures):**
  - 57 wide map searches, 06:59:29-07:04:57Z, paginated to the end.
  - 228 rechecks in a 0.3 km box (0.15 km for ours), 07:06:57-07:12:22Z; 16 hits.
  - 285 listing pages (31 stored or ours, 254 band) for rating, reviews, capacity and Superhost.
  - **Booking.com and Vrbo: NOT CHECKED.** No bot-check bypass was tried, and Vrbo is not reachable from this session. Cancellation policy: NOT CHECKED.
- **Price basis:**
  - Airbnb = the search-card total divided by nights, after visible discounts. Cleaning and the Airbnb fee are **included**; taxes are not shown separately.
  - PriceLabs room = `prices.csv` 23 Dec (room only, cleaning **excluded**). 23 Dec itself = `get_neighbourhood_data` `final_price`.
  - Band = every Airbnb listing in the same searches with the same bedroom count, 10+ reviews, inside the radius.
- **Supported range:**
  - From comp median x (1 + `quality_premium`) up to the comp median.
  - Converted to a room price with that stay's own card-to-room ratio.
  - Needs comp n of 3 or more; otherwise the band median is used and labelled.
- **PriceLabs (read-only, 5 calls, each sent alone in its own message, all status 200):**
  1. `get_neighbourhood_data` detail for P04;
  2. the same for P12;
  3. `get_listing_date_overrides` for P04 (23 Dec-21 Feb);
  4. the same for P12;
  5. `get_user_logs` (listing: P04 + P12, 22-23 Dec).
- **Data written:** `data/snapshots/2026-12-23/comps.csv` already existed (4,178 lines from other agents, header identical). Under `flock data/snapshots/2026-12-23/.comps.csv.lock` I appended **1,021 rows**, making 5,199 lines, all 11 columns:
  - 343 `comp-east` (every stored comp x stay; NOT RETURNED kept with a blank price; 29297702 excluded as placeholder-like, over £1,000/n);
  - 569 `east-refband`;
  - 109 `east-ours` (Airbnb cards incl. 1455, plus PriceLabs room rows).

## What changed since 22 Dec (this batch)
1. **No new PriceLabs saves on P04 or P12.**
   - `get_user_logs` for 22-23 Dec returns 0 entries for P04 and P12.
   - `get_listing_date_overrides` matches yesterday on both listings:
     - P04 latest edit 20 Dec 11:22:09Z: -10% min 3 on 4-31 Jan; -5% min 4 on 1-21 Feb.
     - P12 latest edit 21 Dec 00:15:24Z: 23-25 Dec +2% min 3; 10-14 and 17-21 Jan -5% min 2; -5% on 2-9, 15-16 and 22 Jan-21 Feb.
   - So P04's 22 Dec 18:41:00Z push (ctx23 evening wave) has **no P04 save behind it in the listing log**. Whether a person or the system started it is for the pricelabs auditor.
2. **The engine moved some nights with no save** (`prices.csv` 22 -> 23 Dec; Smoobu = PriceLabs on every open P04 and P12 night):
   - **P04:**
     - 6 Jan 116 -> 146 (+£30);
     - 20 Feb 202 -> 172 (-£30);
     - 21 Jan 132 -> 126;
     - other open nights +£1-3.
   - **P12:**
     - 7 Jan 191 -> 210 (+£19);
     - 22 Jan 212 -> 202 (-£10);
     - 24 Dec 260 -> 268;
     - other nights ±£1-5.
   - Cause NOT CHECKED (no `reason` call).
3. **1455 still sells 2-3 Jan over the booked 27 Dec-4 Jan stay (day 54; details below).** Its 19-21 Jan price was cut again, £214 -> £201.50/n. Cause NOT VERIFIED (the listing is unsynced).
4. **P12:**
   - 22 Dec passed unsold.
   - **Tonight (23-24 Dec) is not bookable**: 23 Dec is min 3.
   - **The 23-26 Dec card rose £250 -> £276/n (+10.4%) while the room rose only 1.7%.**
     - Yesterday that card showed a strikethrough (£856 -> £750). Today it shows none (£828).
     - 25-28 Dec also lost its strikethrough (£896 -> £784 yesterday; £791 today, no strike).
     - So a visible Airbnb discount ended on the Christmas stays. Its type and the reason it ended are NOT VERIFIED.
   - **The invisible lead-time layer bit again** as 18-19 Jan moved deeper inside 28 days:
     - 18-21 Jan card £203 -> £194.67 (-4.1%) with the room flat (188.33 -> 189);
     - 19-21 Jan £221.50 -> £209 (-5.6%) with the room 190.5 -> 191.5.
     - Neither card shows a strikethrough (fits a-airbnb-rules: 0.765 inside 28 days, inference).
5. **P04 1657:**
   - The 4-7 Jan card rose £152.67 -> £160.33 (+5.0%). This is the 6 Jan engine rise (room 137.33 -> 147.67).
   - Other January cards +£1-2.
6. **Comps:**
   - P04:
     - 1577633201778145138 NYE £251 -> £243.50;
     - 1601606251010507286 now priced on 29-31 Dec (£227) and NYE (£233), and cut 3-5 Jan £208 -> £202;
     - 1733027244747346716 back on 2-4 Jan (£130.50), +£3-4 on late-January stays;
     - 1387112821878102742 cut 19-21 Jan £178.50 -> £170.50;
     - 593405916827094880 back on 3-5 Jan (£207).
   - P12:
     - **1098554019818216597 cut Christmas again by £12/n:** 23-26 Dec £319.33 -> £307.33; 24-27 Dec £362.67 -> £350.67; 25-28 Dec £383.33 -> £371.33.
     - 1077363497194834681: +£3-10 on 6-13 Jan, -£5 on 15-21 Jan and 29 Jan-1 Feb.
   - **Christmas band:** 23-26 Dec median £246.67 unchanged, but n fell 12 -> 8. 24-27 Dec £258 -> £262.16 (n 10). 25-28 Dec £266.33 -> £258 (n 8).
   - P09 1501211872839579235 NYE £258.50 -> £210.50.
   - 1387112821878102742's Guest favourite badge read as off today (on 22 Dec). The badge reader may be unreliable: NOT VERIFIED.
   - Ratings and review counts of all stored comps: unchanged.
7. **Market (PriceLabs, room basis):**
   - P04 2BR 142/172/217/273 (n 92), unchanged.
   - P12 2BR 162/205/243/299 (n 124; was 161/205/236/299).
   - Booked next 30/60 (`pl_kpis` 23 Dec):
     - **P04 43%/22% vs market 21%/14%** (22 Dec 47%/23% vs 22%/14%);
     - P12 30%/15% vs 34%/25% (unchanged).
   - **P04 4-18 Jan:** 9 of 15 open nights strictly under the market P25 and 3 more at P25. On 22 Dec it was 13 of 15 under; 6-7 Jan moved up.

## Priority 1: P04 Barking (in management)
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). 1657 has 4.33 from 12 reviews; the comp median is 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **`recommend`** (median stored-comp percentile **P27**, n 10):
  - 30 days: **raise +10%** ("booked +22% vs market but priced at P27: under-priced");
  - 60 days: **raise +5%** ("in line with market but priced below what quality supports (P27)").
- **Christmas, the 29-31 Dec midweek and NYE are fully booked** (21 Dec-3 Jan).
  - For the record: comps 29-31 Dec £227 (n 1) and NYE £238.25 (n 2); market P51-P62.
  - **Tonight:** 23 Dec is booked too (`occupancy_next_7` 100%; 1657 not returned).
- **60-day market position** (open nights, PriceLabs `final_price` vs the 2BR market):
  - 4-18 Jan: median **P20**; 9 of 15 nights strictly under P25 and 3 at P25; ours £121 vs market P50 £151.
  - 19-31 Jan: P31; 1 of 13 under P25.
  - 1-20 Feb: P41.

| Stay | 1657 card £/n | Room avg | Comp median (n), ours vs, pctl | Band median (n) | Supported -> room | Market pctl |
|---|---|---|---|---|---|---|
| **4-7 Jan** | 160.33 (22 Dec 152.67) | 147.67 | 196.17 (4), -18.3%, P25 | 207 (13) | **+4% to +22%** -> 154-181 | P49 |
| **8-11 Jan** (Fri-Mon) | 136.33 | 116.33 | 193.33 (7), -29.5%, P29 | 196.67 (17) | **+21% to +42%** -> 140-165 | at or below P25 |
| 12-15 Jan | 140.67 | 121.67 | 204.50 (4), -31.2%, P25 | 199 (15) | **+24% to +45%** -> 150-177 | at or below P25 |
| **15-18 Jan** (Fri-Mon) | 142.00 | 123.67 | 199.00 (3), -28.6%, P33 | 197.83 (12) | **+19% to +40%** -> 147-173 | at or below P25 |
| 19-21 Jan | not bookable (min 3) | 123.50 | 170.50 (3) | 176 (9) | n/a | at or below P25 |
| 21-24 Jan | 167.00 | 132.67 | 199.00 (3), -16.1%, P33 | 199.33 (13) | +1% to +19% -> 134-158 | P29 |
| **22-25 Jan** (30 days out, Fri-Mon) | 168.00 | 134.00 | 203.67 (4), -17.5%, P25 | 223.83 (10) | +3% to +21% -> 138-162 | P31 |
| 25-28 Jan | 163.67 | 129.00 | 185.33 (7), -11.7%, P43 | 195.33 (15) | -4% to +13% -> 124-146 | P32 |
| **29 Jan-1 Feb** (Fri-Mon) | 166.67 | 132.33 | 193.33 (7), -13.8%, P29 | 196.67 (15) | -1% to +16% -> 130-153 | P31 |
| 5-9 Feb (4 n) | 166.00 | 145.00 | 188.50 (5), -11.9%, P20 | 194.5 (18) | -4% to +14% -> 140-165 | P41 |
| 16-20 Feb (4 n, new) | 178.50 | 158.75 | 237.50 (1) THIN | 230 (13), -22.4%, P31 | +10% to +29% (band) -> 174-205 | P47 |

**What the evidence supports (23 Dec; same call as 21-22 Dec, sized on today's prices):**
- **January: Reyhan's 19 Dec -10% on 4-31 Jan is still not supported.**
  - 1657 sits at P25-P43 vs comps, -12% to -31% under the comp median.
  - The market is at or below P25 on 8-21 Jan.
  - P04 is booked 22 points over market on the next 30 days.
  - Every 4-18 Jan range starts at +4% or higher.
  - Within the stated override cap in a-p04-dec-0912:
    - **4-18 Jan -10% -> +5%:** 15 nights, £1,883 -> £2,197, **+£314** list;
    - **19-31 Jan -10% -> 0%:** 13 nights, £1,689 -> £1,877, **+£188** list.
  - These are list-price deltas, not expected values.
- **February: Reyhan's 20 Dec -2% -> -5% is still not supported.**
  - 5-9 Feb is at P20 / -11.9%, and its range starts at -4%.
  - Confirm or revert (a-reyhan-2012), keeping min 4:
    - back to -2% on 1-19 Feb: £2,779 -> £2,867, +£88;
    - or to 0%: +£146.
  - **18-19 Feb:** the new 16-20 Feb stay is at -22% vs the band (n 13; comp n 1), range +10% to +29%. That supports the +5% on 18-19 Feb in a-reyhan-2012 (band basis, labelled).
  - The engine cut 20 Feb by £30 overnight (202 -> 172), cause NOT CHECKED.

### Unsynced Airbnb 1455876748739910219: does it still sell 2-5 Jan? (t-p04-doublebook, day 54)
| Stay | 1455 card today (£/n) | 22 Dec | Our nights (`prices.csv`, Smoobu) |
|---|---|---|---|
| 23-24 / 25-27 / 29-31 Dec, 31 Dec-2 Jan | not returned | not returned | all BOOKED (21 Dec-3 Jan) |
| **2-4 Jan** | **226.00, bookable** (wide search 07:00:00Z; £452 total, strikethrough £511) | 226.00 | **2-3 Jan BOOKED** (Airbnb 27 Dec-4 Jan) |
| **2-5 Jan** | **200.00, bookable** (wide search 07:00:04Z; £600 total, strikethrough £685) | 200.00 | 2-3 Jan BOOKED, 4 Jan open |
| **3-5 Jan** | **210.00, bookable** (wide search 07:00:10Z; £420 total, strikethrough £473) | 210.00 | 3 Jan BOOKED, 4 Jan open |
| **19-21 Jan** (2 n) | **201.50, bookable** (06:59:39Z) | 214.00 | open on 1657, min 3 |
| 4-7 / 8-11 / 12-15 / 15-18 / 21-24 / 22-25 / 25-28 Jan, 29 Jan-1 Feb, 5-9 / 16-20 Feb | 187.33 / 180.33 / 182 / 181.33 / 208.33 / 207.67 / 206 / 209 / 205.25 / 211 | same | open on 1657 |

- **Answer: yes. 1455 still sells 2-5 Jan, and with it 2-3 Jan, over the booked 27 Dec-4 Jan stay (day 54).**
  - Three different stays across those nights were bookable today, at the same prices as yesterday.
  - **Close 2-3 Jan on 1455 now.**
- It still accepts **2-night stays** (2-4 Jan, 3-5 Jan, 19-21 Jan), below `listing_facts.P04.min_stay_rule` (never under 3).
- It shows a visible strikethrough of about 11-12% on these cards. The type of discount is NOT VERIFIED.
- It was not returned on any Christmas or NYE stay. That is the 29th day it looks closed on 20 Dec-1 Jan, but a search miss does not prove the nights are closed.
- **Price (for the record):**
  - `quality_premium(4.69, 4.83)` = -0.056.
  - 1455 is above the comp median on 9 of 14 priced stays (-11% to +18%).
  - On the same stays it asks **+17% to +32%** more than 1657 (8-11 Jan £180.33 vs £136.33).
- **The action on 1455 is closing nights, not price.**

## Priority 2: P12 Mile End (handback unconfirmed, day 20)
- **Still on Airbnb? Yes.** 1414703602412646285, 4.27 (15), is bookable on 14 of 18 stays.
  - The misses:
    - tonight 23-24 Dec (min 3);
    - 25-27 Dec (min 3 on 25 Dec);
    - 29-31 Dec and NYE (booked 28 Dec-5 Jan).
  - No new saves since 21 Dec 00:15:24Z.
- **Quality:** `quality_premium(4.27, 4.79)` = **-0.15** (cap). The comp median is 4.79 from 24 reviews (gap -9).
- **`recommend`** (median stored-comp percentile **P27**, n 14):
  - 30 days: **raise +5%** ("in line with market but priced below what quality supports (P27)");
  - 60 days: **fix-listing** ("behind market -10% while already at P27").
- **60-day market position** (PriceLabs `final_price`):
  - Christmas 23-27 Dec median **P72** (£268 vs market P50 £230);
  - 4-18 Jan P55;
  - 19-31 Jan P60;
  - 1-20 Feb P63;
  - no night under P25.

| Stay | Card £/n | Room avg | Comp median (n), vs, pctl | Band median (n), vs, pctl | Supported (basis) -> room | Market | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **23-24 Dec** (tonight) | not bookable (min 3) | 263.00 | none | 260 (2) THIN | n/a | P69 | min 3 blocks tonight |
| 23-28 Dec (gap) | 262.60 | 273.60 | 326.40 (1) THIN | 239.60 (5), +9.6%, P80 | -15% to 0% (band) -> 212-250 | P73 | **above the range** (room about 9% over) |
| **23-26 Dec** | **276.00** (22 Dec 250.00; strikethrough gone) | 265.67 | 307.33 (1) THIN | 246.67 (8), +11.9%, P62 | -15% to 0% (band) -> 202-237 | P70 | **above the range** (room about 11% over) |
| 24-27 Dec | 258.00 | 271.67 | 350.67 (1) THIN | 262.16 (10), -1.6%, P40 | -15% to 0% -> 235-276 | P73 | inside, top: hold |
| **25-27 Dec** (Fri-Sun) | not bookable (min 3) | 273.50 | none | 245.50 (7) | n/a | P74 | min 3 on 25 Dec |
| 25-28 Dec | 263.67 (strikethrough gone) | 279.00 | 371.33 (1) THIN | 258.00 (8), +2.2%, P50 | -15% to 0% -> 232-273 | P75 | room 2% over the top: hold |
| 29-31 Dec / **NYE** | booked | 317 / 312 | none | 308.75 (4) / 402 (3) | n/a | P77 / P80 | sold |
| 6-9 Jan | 207.67 (203.33) | 206.00 | 255.17 (4), -18.6%, P0 | 221 (19) | **+4% to +23%** -> 215-253 | P60 | 6-9 Jan -5% -> 0%: £807 -> £849 (+£42) |
| **8-11 Jan** (Fri-Mon) | 195.67 | 190.00 | 258.50 (4), -24.3%, P0 | 229.83 (22) | **+12% to +32%** -> 213-251 | P54 | same DSO removal |
| 10-13 Jan | 191.33 | 184.33 | 227.50 (6), -15.9%, P33 | 205.67 (27) | +1% to +19% -> 186-219 | P54 | **Reyhan's -5% not supported: to 0%** (10-14 Jan £932 -> £981, +£49) |
| **15-18 Jan** (Fri-Mon) | 201.33 | 197.67 | 230.00 (5), -12.5%, P20 | 223.5 (22) | -3% to +14% -> 192-226 | P59 | inside, low end; 15-16 Jan -5% -> 0% optional (+£21) |
| 18-21 Jan | 194.67 (203.00) | 189.00 | 222.50 (6), -12.5%, P33 | 211.67 (25) | -3% to +14% -> 184-216 | P57 | hold (card -4.1%, layer) |
| 19-21 Jan | 209.00 (221.50) | 191.50 | 237.50 (3), -12.0%, P33 | 222 (16) | -3% to +14% -> 185-218 | P58 | hold (card -5.6%, layer) |
| 21-24 Jan | 232.67 (235.00) | 202.67 | 230.00 (5), +1.2%, P60 | 224.5 (24) | -16% to -1% -> 170-200 | P61 | room 1% over; hold (the card falls about 15% as nights cross 28 days) |
| **22-25 Jan** (30 days out, Fri-Mon) | 236.00 (238.33) | 206.33 | 230.00 (5), +2.6%, P60 | 227.5 (24) | -17% to -3% -> 171-201 | P63 | hold room (layer) |
| **29 Jan-1 Feb** (Fri-Mon) | 233.67 | 204.00 | 230.00 (5), +1.6%, P60 | 219.83 (24) | -16% to -2% -> 171-201 | P60 | hold room (layer) |
| 5-8 Feb | 242.00 | 213.00 | 253.50 (4), -4.5%, P50 | 234.5 (24) | -11% to +5% -> 190-223 | P63 | inside: hold |

- **Continuing case (updates a-p12-hold):**
  - **Christmas changed:** 23-26 Dec and 23-28 Dec are now **above** the band-based range, by about 11% and 9% on the room.
    - The room barely moved (+1.7%). The card rose because the visible Airbnb strikethrough that was there yesterday (23-26 Dec £856 -> £750; 25-28 Dec £896 -> £784) is gone today.
    - The lever is on Airbnb, not in PriceLabs. If P12 continues, find what that visible discount was and why it ended (NOT VERIFIED), and restore it in preference to a PriceLabs cut (`airbnb_visible_discounts`).
    - The PriceLabs equivalent would be 23-25 Dec +2% -> about -9% (797 -> about 711, -£86 list). Band n is 5-8 and comp n is 1, so this is thin.
  - **Tonight:** min 3 on 23 Dec makes the night unsellable. Min 1 tonight if continuing (same-day; no price call).
  - 24-27 and 25-28 Dec: hold.
  - January, unchanged from 22 Dec:
    - 6-9 Jan -5% -> 0% (+£42);
    - 10-14 Jan -5% -> 0% (+£49);
    - 15-16 Jan 0% optional (+£21);
    - from 18 Jan hold the room (the lead-time layer).
- **Handback-aware view:** under policy none of these nights is ours, so nothing is proposed. P12 goes to Corentin with a-p12-handback-0412 (day 20): confirm the handback, or record that P12 continues.

## Numbers only: P01 (retired), P07, P09, P15
- **P01:** comp set retired 21 Dec (P01 left management after 20 Dec). Nothing searched.
- **P07 Woolwich** (blocked on purpose):
  - 1BR band:
    - 23-24 Dec £197 (n 3);
    - 25-27 Dec £191 (5);
    - 29-31 Dec £232.75 (2);
    - NYE none;
    - 19-21 Jan £174.25 (6);
    - 21-24 / 22-25 Jan £176.83 (8).
  - Room (Blocked): 176.5 / 219.5 / 234 / 208.5 / 216 / 214.33.
  - Nothing proposed (policy).
- **P09 Greenwich** (handed back):
  - Comp medians:
    - 29-31 Dec £243.50 (n 1);
    - NYE £210.50 (1; 22 Dec £258.50);
    - 19-21 Jan £172 (2);
    - 21-24 / 22-25 Jan £196.67 (3).
  - Ours 5.0 (5) vs 4.545 (25.5): `quality_premium` +0.15. Not returned on any stay. Nothing to sell.
  - 49956451 and 52679401 have no price on any stay (third day). Not replaced (no inventory of ours).
- **P15 Devons Road** (second account):
  - Comp medians: 23-24 Dec £191 (n 1); 19-21 Jan £167.50 (5); 21-24 / 22-25 Jan £169.33 (6).
  - Band: £191 (3), £175 (3), none, £204.75 (2), £144.50 (10), £155.67 (8), £179 (7).
  - Comp median rating 4.84 (14).
  - 1528442618668335413 is unpriced on 7 of 7 stays.

## Summary per property
| Ref | Ours (Airbnb card £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P04 (1657) | 4-7 Jan 160.33; 8-11 Jan 136.33; 15-18 Jan 142; 22-25 Jan 168; 29 Jan-1 Feb 166.67; 5-9 Feb 166; 16-20 Feb 178.5 | 170.50-204.50 (n 3-7) | comps P20-P43 on stays with comp n 3+ (median P27); market P20 on 4-18 Jan | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 43%/22% vs 21%/14% | raise +10% / raise +5% | **-15% to 0% vs median. Christmas/NYE sold. 4-18 Jan -10% -> +5% (+£314); 19-31 Jan -10% -> 0% (+£188); Feb -5% -> -2% (+£88) or 0% (+£146); 18-19 Feb +5% supported (band)** |
| P04 1455 (unsynced) | 180.33-226; 2-4 Jan 226, 2-5 Jan 200, 3-5 Jan 210 (over booked nights); 2-night stays accepted | same | -11% to +18% vs comp median | 4.69 | 26 | -0.056 | | | **Close 2-3 Jan now (day 54); never under 3 nights** |
| P12 | 23-26 Dec 276; 23-28 Dec 262.6; 24-27 Dec 258; 6-9 Jan 207.67; 8-11 Jan 195.67; 22-25 Jan 236 | 222.50-371.33 (n 1-6) | comps P0-P60 (median P27); market P54-P80 | 4.27 vs 4.79 | 15 vs 24 (-9) | -0.15 | 30%/15% vs 34%/25% | raise +5% / fix-listing | **Handback-aware: nothing. Continuing: 23-26 / 23-28 Dec now about 9-11% over the band range (lost strikethrough: restore it on Airbnb, or about -9% on 23-25 Dec); min 1 tonight; 6-11 Jan to 0% (+£42); 10-14 Jan to 0% (+£49); from 18 Jan hold the room** |
| P01 | retired | n/a | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired 21 Dec |
| P07 | blocked on purpose | none (band £174-233) | n/a | n/a | n/a | n/a | n/a | n/a | nothing (policy) |
| P09 | handed back | 172-243.50 (n 1-3) | n/a | 5.0 vs 4.545 | 5 vs 25.5 | +0.15 | n/a | n/a | nothing to sell |
| P15 | second account | 167.50-191 (n 1-6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 23 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 54).** 1455 sells 2-4 Jan £226/n, 2-5 Jan £200/n and 3-5 Jan £210/n over the booked 27 Dec-4 Jan stay, the same as 22 Dec. It still takes 2-night stays. |
| **a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012 (P04)** | No change since 20 Dec 11:22:09Z. January -10% and February -5% are still not supported (+£314 / +£188 / +£88 list). 18-19 Feb +5% is supported (band, new stay). |
| **a-p12-handback-0412 / a-p12-hold** | Day 20, unconfirmed. No new P12 saves. **New:** the Christmas cards lost their visible strikethrough, so 23-26 / 23-28 Dec now sit above the band range (continuing case). |
| **a-airbnb-rules** | P12 18-21 / 19-21 Jan cards fell another 4-6% with the room flat and no strikethrough (lead-time layer, inference). P04 4-7 Jan card moved with the room (+£7.67 card / +£10.33 room). |
| **t-pl-push-1811 (P04 part)** | Smoobu = PriceLabs on every open P04 and P12 night today. The P04 18:41:00Z push on 22 Dec has no P04 save in the listing log. |
| **t-comps** | No comp replaced. P09 49956451 / 52679401 (third day) and P15 1528442618668335413 unpriced (no inventory of ours; not replaced). PriceLabs Competitor Listings not enabled, so RGI cannot be measured. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-23 06:59:29-07:12:22Z.
- "(22 Dec x)" = the same comp and stay on 22 Dec, where it differs by more than £1.
- `*` = found by the 0.3 km recheck (0.15 km for ours). "–" = not returned (booked, unavailable or min stay).
- Differentiators are carried from listing-page reads (25 Oct-15 Nov). Superhost, Guest favourite, rating, reviews and capacity were read today.
- Full source per row (platform, URL, stay dates, search party, displayed total, cleaning included, check time): `data/snapshots/2026-12-23/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Cancellation policy: NOT CHECKED.

### P04 Barking 2BR, sleeps 6 (ours: synced 1657859794156786222, 4.33 (12); unsynced 1455876748739910219, 4.69 (26)); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 23 Dec-24 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 2 Jan-4 Jan | 2 Jan-5 Jan | 3 Jan-5 Jan | 4 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 25 Jan-28 Jan | 29 Jan-1 Feb | 5 Feb-9 Feb | 16 Feb-20 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | – | – | – | – | – | – | 252.33 | 236 | 252.33 | – | 252.33 | 252.33 | 236 | 252.33 | 243.5 | 237.5* |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (13) | added 21 Dec (replaced 985683261536682900); differentiators NOT READ; - | – | – | – | – | – | 121.33 (22 Dec 120) | – | 115.33* (22 Dec 114) | 117.67 | 110.33 | 115.33 | 119 | 115.33 | 115.67 | 111 | 118.33* | 112 | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (33) | Free parking; Superhost/Guest fav | – | – | – | – | 130.5 | – | – | – | 131 (22 Dec 128) | – | – | – | – | – | 138.33 (22 Dec 135.33) | 143.33 (22 Dec 139) | – | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.74 (43) | Free parking; Superhost | – | – | – | 243.5 (22 Dec 251) | 211.5 | 210 | 211.5 | 210 | 210* | 210 | – | – | – | 208.33 | 208.33 | 208.33* | 188.5 | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | – | – | – | – | – | – | 207 | 207 | 199 | 199 | 199 | 199 | 199 | 199 | 199* | 199 | 199 | – |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (31) | Parking (in name); - | – | – | – | – | – | – | – | – | 172.67 | – | – | 170.5 (22 Dec 178.5) | – | – | 161.67 | 172.67 | 168.5 | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.95 (20) | Free street parking; Superhost/Guest fav | – | – | 227 | 233 | 214.5 | 193.67 | 202 (22 Dec 208) | 185.33 | 193.33 | – | – | – | – | – | 185.33 | 193.33 | – | – |
| **Ours 1657859794156786222 (synced)** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **160.33** (22 Dec 152.67) | **136.33** | **140.67** | **142** (22 Dec 140.67) | not returned | **167** | **168** (22 Dec 166.67) | **163.67** (22 Dec 162.33) | **166.67** (22 Dec 164.33) | **166** (22 Dec 163.75) | **178.5** |
| Room (PriceLabs), avg/n | | | | | 162 | 176 | 194 | 201 | 173 | 165 | 156.5 | 147.67 | 116.33 | 121.67 | 123.67 | 123.5 | 132.67 | 134 | 129 | 132.33 | 145 | 158.75 |
| **1455876748739910219 (unsynced, ours)** | | | | | not returned | not returned | not returned | not returned | **226** | **200** | **210** | **187.33** | **180.33*** | **182** | **181.33** | **201.5** (22 Dec 214) | **208.33** | **207.67** | **206** | **209** | **205.25** | **211** |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **227** (1) | **238.25** (2) | **211.5** (3) | **193.67** (3) | **207** (3) | **196.17** (4) | **193.33** (7) | **204.5** (4) | **199** (3) | **170.5** (3) | **199** (3) | **203.67** (4) | **185.33** (7) | **193.33** (7) | **188.5** (5) | **237.5** (1) |
| **Band median (n)** | | | | | 202 (2) | 170.25 (2) | 264 (1) | 243.5 (1) | 182.5 (7) | 171.67 (7) | 185.5 (7) | 207 (13) | 196.67 (17) | 199 (15) | 197.83 (12) | 176 (9) | 199.33 (13) | 223.83 (10) | 195.33 (15) | 196.67 (15) | 194.5 (18) | 230 (13) |
| **Pctl vs comps (vs median)** | | | | | – | – | – | – | – | – | – | P25 (-18.3%) | P29 (-29.5%) | P25 (-31.2%) | P33 (-28.6%) | – | P33 (-16.1%) | P25 (-17.5%) | P43 (-11.7%) | P29 (-13.8%) | P20 (-11.9%) | P0 (-24.8%) |
| PriceLabs market pctl (room) | | | | | P48 | P51 | P59 | P62 | P59 | P57 | P54 | P49 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P29 | P31 | P32 | P31 | P41 | P47 |
| **Pctl vs comps (vs median) 1455** | | | | | – | – | – | – | P100 (+6.9%) | P67 (+3.3%) | P67 (+1.4%) | P50 (-4.5%) | P43 (-6.7%) | P25 (-11.0%) | P33 (-8.9%) | P100 (+18.2%) | P67 (+4.7%) | P50 (+2.0%) | P71 (+11.2%) | P86 (+8.1%) | P80 (+8.9%) | P0 (-11.2%) |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 23 Dec-24 Dec | 23 Dec-26 Dec | 23 Dec-28 Dec | 24 Dec-27 Dec | 25 Dec-27 Dec | 25 Dec-28 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | – | – | – | – | – | – | – | – | 228.33 (22 Dec 225) | 235 (22 Dec 225) | 235 (22 Dec 225) | 225 (22 Dec 230) | 225 (22 Dec 230) | 237.5 (22 Dec 242.5) | 225 (22 Dec 226.67) | 225 | 225 (22 Dec 230) | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | – | 307.33 (22 Dec 319.33) | 326.4 | 350.67 (22 Dec 362.67) | – | 371.33 (22 Dec 383.33) | – | – | 283.33 | 293.33 | 280 | 293.33 | 276.67 | – | 290 | 293.33 | 293.33 | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.87 (82) | none listed; Superhost | – | – | – | – | – | – | – | – | – | – | 143 | 158.33 | 150 (22 Dec 147.33) | – | – | – | 144 | 158 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.79 (24) | none listed; Superhost | – | – | – | – | – | – | – | – | 225 | 230 | 220 | 230 | 220 | – | 230 | 230 | 230 | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | – | – | – | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1035 (excl.) (22 Dec 1047.5) | 1032.33 (excl.) (22 Dec 1049) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - | – | – | – | – | – | – | – | – | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | – | – | – | – | – | – | – | – | – | 185.67 | – | 185.67 | 195.5 | 199.67 | 199.67 | – | – |
| **Ours 1414703602412646285** | | | | | not returned | **276** (22 Dec 250) | **262.6** | **258** (22 Dec 255) | not returned | **263.67** (22 Dec 261.33) | not returned | not returned | **207.67** (22 Dec 203.33) | **195.67** | **191.33** | **201.33** | **194.67*** (22 Dec 203) | **209** (22 Dec 221.5) | **232.67** (22 Dec 235) | **236** (22 Dec 238.33) | **233.67*** | **242** (22 Dec 240.33) |
| Room (PriceLabs), avg/n | | | | | 263 | 265.67 | 273.6 | 271.67 | 273.5 | 279 | 317 | 312 | 206 | 190 | 184.33 | 197.67 | 189 | 191.5 | 202.67 | 206.33 | 204 | 213 |
| **Comp median (n)** | | | | | **–** (0) | **307.33** (1) | **326.4** (1) | **350.67** (1) | **–** (0) | **371.33** (1) | **–** (0) | **–** (0) | **255.17** (4) | **258.5** (4) | **227.5** (6) | **230** (5) | **222.5** (6) | **237.5** (3) | **230** (5) | **230** (5) | **230** (5) | **253.5** (4) |
| **Band median (n)** | | | | | 260 (2) | 246.67 (8) | 239.6 (5) | 262.16 (10) | 245.5 (7) | 258 (8) | 308.75 (4) | 402 (3) | 221 (19) | 229.83 (22) | 205.67 (27) | 223.5 (22) | 211.67 (25) | 222 (16) | 224.5 (24) | 227.5 (24) | 219.83 (24) | 234.5 (24) |
| **Pctl vs comps (vs median)** | | | | | – | P0 (-10.2%) | P0 (-19.5%) | P0 (-26.4%) | – | P0 (-29.0%) | – | – | P0 (-18.6%) | P0 (-24.3%) | P33 (-15.9%) | P20 (-12.5%) | P33 (-12.5%) | P33 (-12.0%) | P60 (+1.2%) | P60 (+2.6%) | P60 (+1.6%) | P50 (-4.5%) |
| PriceLabs market pctl (room) | | | | | P69 | P70 | P73 | P73 | P74 | P75 | P77 | P80 | P60 | P54 | P54 | P59 | P57 | P58 | P61 | P63 | P60 | P63 |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (5); handed back); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 23 Dec-24 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | – | – | – | 143.5 | 131.67 | 131.67 |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | – | – | – | – | 200.5 | 196.67* | 196.67 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.29 (24) | none listed; - | – | – | 243.5 | 210.5 (22 Dec 258.5) | – | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | – | – | – | – | 242.67* | 242.67* |
| **Ours 1681417771483132994** | | | | | not returned | not returned | not returned | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | | – | 138.5 | 193.5 | 204.5 | 141 | 141.67 | 134.67 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **243.5** (1) | **210.5** (1) | **172** (2) | **196.67** (3) | **196.67** (3) |
| **Band median (n)** | | | | | 142 (5) | 172.5 (1) | 243.5 (1) | 210.5 (1) | 188 (12) | 146 (15) | 154.5 (18) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no stored comps, band only); 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 23 Dec-24 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Room (PriceLabs, Blocked), avg/n | | | | | – | 176.5 | 219.5 | 234 | 208.5 | 216 | 214.33 |
| **Comp median (n)** | | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) |
| **Band median (n)** | | | | | 197 (3) | 191 (5) | 232.75 (2) | – (0) | 174.25 (6) | 176.83 (8) | 176.83 (8) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 23 Dec-24 Dec | 25 Dec-27 Dec | 29 Dec-31 Dec | 31 Dec-2 Jan | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - | – | – | – | – | 170.5* | 191.33 (22 Dec 206.33) | 204.67 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | none listed; Superhost/Guest fav | – | – | – | – | – | 179 | 179 |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.87 (15) | Paid parking; Superhost | – | – | – | – | 135 | 151.67 | 151.67* |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | 191 | – | – | – | 167.5 | 159.67 | 159.67* |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (25) | Free parking; Guest fav | – | – | – | – | 181 | 181* | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | – | – | – | 122.5 | 115.67 | 116.67 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **191** (1) | **–** (0) | **–** (0) | **–** (0) | **167.5** (5) | **169.33** (6) | **169.33** (6) |
| **Band median (n)** | | | | | 191 (3) | 175 (3) | – (0) | 204.75 (2) | 144.5 (10) | 155.67 (8) | 179 (7) |

Data gaps:
- **Booking.com and Vrbo, all refs: NOT CHECKED.** This includes whether P12 and 1455's nights are on sale there. No bot-check bypass was attempted; Vrbo is not reachable from this session.
- **Cancellation policy and listing-page differentiators** (view, balcony, lift, parking, floor): NOT CHECKED today. They are carried from 25 Oct-15 Nov reads. P04 comp 1561622457725657732's differentiators have never been read. The Guest favourite badge reader may be unreliable (1387112821878102742 flipped): NOT VERIFIED.
- **1455 calendar:**
  - Only the searched stays were tested.
  - That 20 Dec-1 Jan is closed rests on search misses (NOT VERIFIED).
  - The cause of the 19-21 Jan cut (£214 -> £201.50) and the type of its strikethrough: NOT VERIFIED.
- **P12 Christmas cards:** what the visible discount was that ended between 22 and 23 Dec (23-26 / 25-28 Dec), and why it ended: NOT VERIFIED. It would need the Airbnb or Smoobu promotion settings.
- **Engine moves:** P04 6 Jan +£30 and 20 Feb -£30, P12 7 Jan +£19: cause NOT CHECKED (no `reason` call).
- The 28-day lead-time layer is inferred from cards; the Airbnb/Smoobu rule itself was not read (a-airbnb-rules).
- **Thin samples:**
  - P04 Christmas/NYE: comp n 0-2 (sold anyway);
  - P04 16-20 Feb: comp n 1 (band n 13 used, labelled);
  - P12 Christmas: comp n 0-1 (decisions rest on the band, n 5-10);
  - P09 and P15: n 0-6;
  - P07: band only.
- Rechecks covered the stored comps and ours on stays where the wide search missed them (228 rechecks). A not-returned row can be booked, unavailable or min-stay; which one is NOT VERIFIED.
- Market percentiles for P07, P09 and P15: NOT CHECKED (no call; nothing to sell).
- Supported ranges convert all-in medians to room prices with our own card/room ratio per stay. They are approximate.
