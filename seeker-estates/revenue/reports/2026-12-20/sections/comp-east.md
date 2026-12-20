# Competitor positioning: EAST batch (D = 2026-12-20, Sunday)

Batch: P01, P04 (plus 1455, its unsynced Airbnb copy), P07, P09, P12, P15, and the unmapped Scott Ellis Gardens (SEG, 3588993), Eagle Wharf 13 (EW13, 3593000) and Eagle Wharf 19 (EW19, 3593001).
- **SEG / EW were not in yesterday's comp-east section.** comp-central covered them on 19 Dec, and does again today. I reuse comp-central's kept comp ids (11 SEG, 12 EW) so the two trends line up. My rows are tagged `comp-east` / `east-*` in `source`. comp-central's 20 Dec SEG/EW reading agrees with mine on every point below.
- **P07 is blocked on purpose** (policy `intentional_blocks`). **P01's last managed night is tonight** (policy `handbacks`). **P09 was handed back** (26 Nov). **P15** has no listing of ours. These four are numbers only.
- **P12**: policy `handbacks.P12` says the last night was 13 Dec (a-p12-handback-0412, **day 17**). Airbnb still sells it. I show P12 both ways: handback-aware (nothing proposed) and continuing.

**Method (same rules as 19 Dec)**
- **Comp ids:** the same stored set as on 12-19 Dec, plus comp-central's SEG/EW set. **No comp was replaced.** All 68 stored and own listing pages returned live (07:03-07:05Z).
- **Stays:**
  - Core, for every ref: tonight **20-22 Dec**, midweek **Tue-Thu 22-24 Dec**, next **Fri-Sun 25-27 Dec**, and 30 days out **Tue-Thu 19-21 Jan**.
  - **January weekends** are priced **Fri-Mon** (8-11, 15-18, 22-25 Jan and 29 Jan-1 Feb), because P12 and P04 have min 3 on Fridays, so a Fri-Sun stay cannot book.
  - P12 extras: Christmas 21-24, 23-26, 24-27 and 25-28 Dec, the 21-28 Dec gap, 6-9, 10-13 and 18-21 Jan, and 5-8 Feb.
  - P04 extras: 20-24 and 21-24 Dec, the 1455 check stays 2-4 and 3-5 Jan, 4-7, 12-15 and 25-28 Jan, and 5-8 Feb.
  - SEG extras: tonight for one night (20-21 Dec), NYE 29 Dec-2 Jan, 30 Dec-2 Jan, 31 Dec-2 Jan, 29 Dec-3 Jan and 1-3 Jan, then 24-27 Jan, 29 Jan-1 Feb and 5-8 Feb.
  - EW extras (search party 2): 21-22, 21-23, 23-26, 24-27 and 26-28 Dec, 30-31 Dec, 3-4 Jan, 8-11 and 12-15 Feb. Search party 4 on 21-23, 22-24 and 24-27 Dec, 30-31 Dec and 3-4 Jan.
- **Access (public Airbnb pages only, 0 failures):**
  - 80 wide map searches (85 requests; 5 were duplicated by parallel workers), 06:58:59-07:02:54Z, paginated to the end.
  - 261 rechecks in a 0.3 km box (0.15 km for our own listings), 07:04:54-07:11:21Z, with 18 hits. Today these cover our own listings on every stay and stored comps on the core stays only. That is down from yesterday's all-stays recheck, which found 7 hits in 232.
  - 519 listing pages for rating, reviews, capacity and Superhost/Guest favourite: 68 stored/ours and 451 band.
  - **Booking.com and Vrbo: NOT CHECKED** (no bot-check bypass; the Vrbo host is also refused by this session's proxy). Cancellation policy: NOT CHECKED.
- **Price basis:**
  - Airbnb = the search-card total divided by nights, after visible discounts. Cleaning and the Airbnb fee are **included**; no separate taxes are shown.
  - PriceLabs room prices come from `prices.csv` 20 Dec (room only, cleaning **excluded**; Smoobu = PriceLabs on every night used). 20 Dec is not in `prices.csv`, so tonight's room comes from `get_neighbourhood_data` `final_price`.
  - SEG and EW cards follow 0.72 x room + cleaning (SEG £165 / EW £150 per stay; EW +£15 per guest per night above 2). This was checked to the pound on EW13 22-24 Dec and 3 Jan.
- **Reference band (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews, inside the radius. **EW at search party 2 has no band:** at that size Airbnb's cards omit the bedroom count.
- **Supported range:**
  - Comp median x (1 + `quality_premium`) up to the comp median. This needs comp n 3+; otherwise the band median is used and labelled, and n under 3 is marked THIN.
  - The range is converted to a room price with that stay's own card/room ratio (approximate).
  - SEG/EW have 0 reviews, so `quality_premium` = 0 and the comp median itself is the reference.
- **PriceLabs (read-only, 6 calls, each sent alone, all status 200):**
  - `get_user_logs` (listing: P12, P04, SEG, EW13, EW19, P01, P07, P09; 19-20 Dec).
  - `get_neighbourhood_data` detail for P12, P04, SEG and EW13. EW19 shares EW13's market.
  - `get_listing_date_overrides` for P12 and P04.
  - Smoobu was not called.
- **Data written:** `data/snapshots/2026-12-20/comps.csv` already existed (3,710 lines). Under `flock` on `.comps.csv.lock` I appended **1,464 rows** (5,174 lines after; all rows have 11 columns):
  - **682 `comp-east`**: every stored comp x stay. NOT RETURNED rows are kept with a blank price; 29297702 is kept with a blank price and excluded (placeholder-like, over £1,000/n).
  - **599 `east-refband`** (ref `Pxx:band`, `SEG:band`, `EW:band`).
  - **183 `east-ours`**: our Airbnb cards incl. 1455 and not-returned rows, plus the PriceLabs room rows.
  - `date` = check-in. The stay, search party, totals, strike price, check time and search URL are in `source`. No reservation guest data ("adults" is a search parameter).

## What changed since 19 Dec (this batch)
**1. The 19 Dec 21:05-21:09Z push wave on my listings is Reyhan's batch: 8 Date Specific Overrides in 4 minutes, web, from two different IP addresses on one login.** Nothing else was logged on these listings since 19 Dec. `get_listing_date_overrides` confirms that P12 and P04 now carry exactly these values.

| created_at (19 Dec, Z) | Listing | Dates | Now | Was | Room effect (`prices.csv` 19 -> 20 Dec) | Evidence today |
|---|---|---|---|---|---|---|
| 21:05:31 | **P12** | 20-22 Dec | **-10%, min 3** | -8% min 2 (18 Dec) | 21-22 Dec 236/230 -> 233/228; **min 2 -> 3** | **4th post-handback override.** Min 3 makes the 2-night stays 20-22 and 22-24 Dec unbookable on Airbnb (not returned). 21-24 Dec band n 11 supports -6% to +10%, so no cut is supported. |
| 21:06:00 | **P12** | 10-14 Jan | -3%, min 2 | 0%, min 2 | 10-14 Jan -£8/n (198/194/198/203/202 -> 190/186/190/194/194) | 10-13 Jan comp n 6: -3% to +15%. **Not supported** (hold to +5%). |
| 21:06:05 | **P12** | 17-21 Jan | -3%, min 2 | 0%, min 2 | 18 Jan 202 -> 185; 19-21 Jan -£6/n | Direction is right (18-21 Jan -17% to -3%), but see the lead-time note under P12. |
| 21:07:39 | **P04** | 20-21 Dec | **-10%, min 3** | -7% min 2 (17 Dec) | 21 Dec 158 -> 153; min 2 -> 3 | 20-24 Dec band supports +5% to +37% (n 1-3). **Not supported.** 22-23 Dec is still -7% **min 2 (policy min 3)**. |
| 21:07:57 | **P04** | **4-31 Jan** | **-10%, min 3** | -6% (4-7, 10-14 Jan), -5% (8-9, 15-31 Jan) | **4-31 Jan room £3,690 -> £3,442 (-£248, -6.7%)**; 1657 4-7 Jan card £142.00 -> £136.33 | **1657 is now P0-P25 of comps, -13% to -38% vs the comp median, with the market at or below P25 on 4-18 Jan. Not supported.** |
| 21:08:20 | SEG | 19-20 Dec | -8%, min 2 | -2% min 2 | 20 Dec final_price 283 | **20 Dec is an orphan before the 21 Dec check-in: at min 2 it cannot sell** (1-night search: not returned). The 19 Dec advice (t-seg-bcom-1812: min 1 if 19 Dec still open at 23:00) was not done. |
| 21:08:48 | EW13 | 20-23 Dec | -5%, min 2 | -2% min 2 | 21-23 Dec 198/199/203 -> 180/180/186 (-9%: DSO plus engine) | Cards are P0-P50 vs kept (-3% to -15%). **No cut supported.** |
| 21:09:18 | EW19 | 19-21 Dec | -8%, min 2 | -5% min 2 | 21 Dec 215 -> 208 | Tonight's 20-22 Dec card is £243.50 = P50 / -19% vs kept (n 2, thin). **No cut supported.** |

**2. Engine moves with no DSO change:**
- **EW13 24-28 Dec room -6% to -11%** (225/225/232/260/296 -> 211/212/217/232/262).
- **EW13 3 Jan 208 -> 151** (£150 floor). comp-central read the `reason`: orphan -20% and OBA -20%. The Airbnb card is now £259 for 1 night, adults 2: 0.72 x 151 = **£108.72 room, under the £150 floor** (a-eaglewharf-0212).
- **SEG NYE rooms +2-6%** (29 Dec-2 Jan 668/644/732/521 -> 694/653/746/554). SEG late-Jan/Feb open nights fell 3-5%.
- **P12 27 Dec-2 Jan** moved -£16 to +£5 (booked nights from 28 Dec).
- P04 24 Dec-2 Jan booked nights moved too (cosmetic).

**3. Our Airbnb cards (same stays):**
- **P12:** 23-26 Dec £250.00 (£249.67); 24-27 Dec £261 (£262); 25-28 Dec £263.67 (£267.67); 6-9 Jan £198.33 (£199); **10-13 Jan £194.33 (£200.67, -3.2%)**; **18-21 Jan £228.33 (£237, -3.7%)**.
- **P04 1657:** 21-24 Dec £167.33 (£168.67); 22-24 Dec £186 (£186); **4-7 Jan £136.33 (£142, -4.0%)**; **25-28 Jan £161.33 (£170, -5.1%)**.
  - 20-24 Dec rose to £168/n from £156.75 while the room fell (155.75 vs 158.50): the same same-day pattern as on 16-19 Dec. Why: NOT VERIFIED.
- **SEG NYE:** 29 Dec-2 Jan **£517.75** (£503.00); 29 Dec-3 Jan £492.40 (£477.20); 1-3 Jan £477.50 (£457.00).
- **EW13 (adults 2):** 22-24 Dec **£207 (£220, -5.9%)**; **3-4 Jan £259 (£300, -13.7%)**; 8-11 Feb £219 (£219.67).
- **EW13 (adults 4):** 22-24 Dec £237 (£250); 24-27 Dec £233.67 (£244).
- **EW19 30-31 Dec:** £405 (£407).

**4. Comps:** none replaced; all pages live.
- P04 1577633201778145138 25-28 Jan £203.33 -> £185.33.
- P04 1733027244747346716 -£3 to -£10 on January stays.
- P12 1098554019818216597 21-24 Dec £297.33 -> £288.
- **P12 6-9 Jan comp median 253.50 -> 282.00 (n 4 -> 3) is composition, not price:** 1670196516322802487 (£225) dropped out, probably booked.
- 1387112821878102742 (P04) and 1005647070760859698 (P01) lost Guest favourite.
- Watched: **P04 985683261536682900 returned no price on any of 16 stays (day 3; page live, 4.82 (17)).** P01 1684834789445533643 was not returned for the 10th day, with no new review (21).

**5. Market (PriceLabs, room basis):**
- P12 2BR 161/206/240/302 (n 122; 19 Dec 162/206/248/302).
- P04 2BR 142/174/219/274 (n 91; unchanged).
- SEG 3BR 311/389/486/660 (n 144).
- EW 1BR 143/174/211/245 (n 187).
- Booked next 30/60 (`pl_kpis` 20 Dec):
  - P12 30%/15% vs 36%/25% (unchanged).
  - **P04 40%/20% vs 22%/14%** (19 Dec 43%/22%).
  - SEG 77%/48% vs 39%/26%.
  - EW13 67%/68% vs 41%/31%.
  - EW19 87%/93% vs 41%/31%.
- **Next-7 moves are the window rolling, not sales.** `listing_data` was refreshed 19 Dec ~21:08Z, so its 7-night window is 19-25 Dec:
  - SEG 71% = 5/7: 19 and 20 Dec are unsold, 21-25 Dec are booked. On 19 Dec it was 4/7 over 18-24 Dec.
  - EW19 57% = 4/7: 19-21 Dec are open, 22-25 Dec are booked.
  - **SEG 19-21 Dec did not sell** (t-seg-bcom-1812, t-scott-ellis-2011).

## Priority 1: P04 Barking (in management)
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). 1657 has 4.33 from 12 reviews; the comp median is 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **`recommend`** (median stored-comp percentile across priced stays: **P0**, n 9):
  - 30 days **raise +10%** ("booked +18% vs market but priced at P0: under-priced").
  - 60 days **raise +5%** ("in line with market but priced below what quality supports (P0)").
- **1657 was not returned on 4 stays, all explained:**
  - 20-22 Dec: 2 n vs the new min 3.
  - 25-27 Dec: 24-27 Dec is booked.
  - 2-4 and 3-5 Jan: 27 Dec-4 Jan is booked.
  - 19-21 Jan: 2 n vs min 3.
  - 5-8 Feb: 3 n vs min 4.

| Stay | 1657 card £/n | Room avg | Comp median (n), ours vs, pctl | Band median (n), ours vs, pctl | Supported (basis) -> room | Market pctl |
|---|---|---|---|---|---|---|
| 20-24 Dec (whole gap) | 168.00 | 155.75 | none (0) | 230.00 (1), -27.0%, P0 | +16% to +37% (band n 1, THIN) -> 181-213 | P44 |
| 21-24 Dec | 167.33 | 156.67 | 222.00 (1), -24.6%, P0 | 226.00 (2), -26.0% | +13% to +33% (THIN) -> 177-208 | P45 |
| **22-24 Dec** (midweek) | 186.00 | 158.50 | 222.00 (1), -16.2%, P0 | 230.00 (3), -19.1%, P0 | **+5% to +24%** (band n 3) -> 167-196 | **P45** |
| **4-7 Jan** | 136.33 | 116.33 | 179.33 (4), -24.0%, P25 | 185.00 (16), -26.3%, P31 | **+12% to +32%** -> 130-153 | at or below P25 |
| **8-11 Jan** (Fri-Mon) | 134.67 | 114.00 | 187.50 (6), -28.2%, P17 | 175.83 (18), -23.4%, P28 | **+18% to +39%** -> 135-159 | at or below P25 |
| 12-15 Jan | 139.00 | 119.67 | 199.00 (3), -30.2%, P0 | 196.67 (17), -29.3%, P24 | **+22% to +43%** -> 146-171 | at or below P25 |
| **15-18 Jan** (Fri-Mon) | 141.00 | 122.33 | 225.67 (2), -37.5% | 220.33 (12), -36.0%, P17 | **+33% to +56%** (band n 12) -> 162-191 | at or below P25 |
| **19-21 Jan** (30 days out) | not bookable (min 3) | 128.50 | 184.75 (2) | 176.00 (9) | n/a | **P29** |
| **22-25 Jan** (Fri-Mon) | 166.33 | 132.00 | 199.00 (3), -16.4%, P0 | 199.00 (13), -16.4%, P31 | +2% to +20% -> 134-158 | P30 |
| 25-28 Jan | 161.33 | 126.67 | 185.33 (5), -12.9%, P20 | 185.33 (13), -12.9%, P31 | -2% to +15% -> 124-146 | P31 |
| **29 Jan-1 Feb** (Fri-Mon) | 164.00 | 129.33 | 195.33 (6), -16.0%, P17 | 197.33 (15), -16.9%, P27 | +1% to +19% -> 131-154 | P30 |
| 5-8 Feb | not bookable (min 4) | 144.00 | 198.17 (4) | 199.00 (15) | n/a | P40 |

**What the evidence supports (20 Dec):**
- **20-23 Dec: about +10%; at minimum back to 0%.** Every range starts above 0%, and the market is at P44-P45. **Reyhan's 19 Dec -10% (20-21 Dec) and 17 Dec -7% (22-23 Dec) are not supported: confirm or revert** (a-reyhan-1712, a-p04-dec-0912).
  - Reverting both to 0% takes 21-23 Dec from 153/157/160 = £470 to about 170/169/172 = £511.
  - **22-23 Dec min 2 still breaks policy `listing_facts.P04.min_stay_rule`** (never under 3). The new 20-21 Dec save already uses min 3.
- **January: the new -10% on 4-31 Jan is not supported. It deepens a position that was already P0-P25.** The supported range on 4-18 Jan starts at +12% to +33%, and the market sits at or below P25.
  - Proposal within the stated override in a-p04-dec-0912 ("stop at +5% DSO"): **4-18 Jan -10% -> +5%** (15 open nights, £1,764 -> about £2,059) and **19-31 Jan -10% -> 0%** (13 open nights, £1,678 -> about £1,865). This is a list-price delta of about +£482 before occupancy (not an expected value).
  - 22 Jan-1 Feb is still supported at 0% to +20% once the -10% is removed.
  - The cut runs against `recommend` (raise) and against Barking booking +18 points over market on the next 30 days.
- February (min 4): 5-8 Feb could not be priced (min 4). Nothing new.

### Unsynced Airbnb 1455876748739910219 (t-p04-doublebook, day 51)
| Stay | 1455 card today (£/n) | 19 Dec | Our nights (1657 / `prices.csv`) |
|---|---|---|---|
| 20-22 / 20-24 / 21-24 / 22-24 / 25-27 Dec | not returned | not returned | 20-23 Dec open on 1657; 24-27 Dec booked |
| **2-4 Jan** | **226.00** (bookable) | 226.00 | **2-3 Jan BOOKED (27 Dec-4 Jan stay)** |
| **3-5 Jan** | **210.00** (bookable) | 210.00 | **3 Jan BOOKED**, 4 Jan open |
| 4-7 / 8-11 / 12-15 / 15-18 / 19-21 / 22-25 / 25-28 Jan / 29 Jan-1 Feb / 5-8 Feb | 187.33* / 180.33 / 182.00 / 181.33 / 226.00 / 207.67 / 206.00 / 209.00 / 215.33 | 4-7 Jan 187.33; 25-28 Jan 206.00 | open on 1657 |

- **1455 is still bookable over the booked nights of 2-3 Jan (day 51). Close 2-3 Jan on 1455 now.**
- It has been closed 20 Dec-1 Jan for the 26th day. It was not returned for 20-22 or 20-24 Dec, so there is no evidence it can be booked over tonight. A search miss does not prove the night is closed.
- 1455's cards are unchanged vs 19 Dec on every shared stay. It ignores Reyhan's January -10% (unsynced), so it now asks **+27% to +34% more than 1657** on the same stays (4-7 Jan £187.33 vs £136.33; 8-11 Jan £180.33 vs £134.67).
- **Price position:** `quality_premium(4.69, 4.83)` = -0.056, so about -6% to 0% vs the comp median is supported. 1455 sits between -20% (15-18 Jan) and +22% (19-21 Jan, comp n 2) vs the comp median; on comp n 3+ stays it is -9% to +12%.
- **The action on 1455 is closing nights, not price.**

## Priority 2: P12 Mile End (handback unconfirmed, day 17)
- **Still on Airbnb? Yes.** Airbnb 1414703602412646285, 4.27 (15), is bookable on **14 of 17 stays.** The three misses are the 2-night stays 20-22 Dec, 22-24 Dec and 25-27 Dec, which are blocked by **min 3 on 20, 22 and 25 Dec**. Two of those min 3s are new tonight (Reyhan's 19 Dec save). The whole 21-28 Dec gap sells as one stay (£1,535 = £219.29/n, with the weekly discount in the card).
- **Quality:** `quality_premium(4.27, 4.81)` = **-0.15** (cap). The comp median is 4.81 from 22 reviews (gap -7).
- **`recommend`** (median stored-comp percentile P33, n 13): 30 days **fix-listing** ("behind market -6% while already at P33: conversion/visibility problem, not price"); 60 days **fix-listing** ("behind market -10%").

| Stay | Card £/n | Room avg | Comp median (n), vs, pctl | Band median (n), vs, pctl | Supported (basis) -> room | Market | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **20-22 Dec** (tonight) | not bookable (min 3) | 230.50 | 260.50 (1) | 260.50 (5) | n/a | P60 | min 3 blocks it |
| 21-24 Dec | 228.00 | 232.67 | 226.50 (2), +0.7% | 251.33 (11), -9.3%, P36 | **-6% to +10%** (band n 11) -> 218-256 | P57 | **hold: the -10% is not supported (back to -5%)** |
| **22-24 Dec** (midweek) | not bookable (min 3) | 232.50 | none (0) | 260.75 (6) | n/a | P56 | min 3 blocks it: **min 2** |
| 23-26 Dec | 250.00 | 261.33 | 310.67 (2), -19.5% | 269.67 (11), -7.3%, P45 | -8% to +8% (band n 11) -> 240-282 | P65 | hold |
| 24-27 Dec | 261.00 | 275.67 | none (0) | 258.00 (9), +1.2%, P56 | **-16% to -1%** (band n 9) -> 232-273 | P71 | **about -8%** (remove the +10% / +5%) |
| **25-27 Dec** (Fri-Sun) | not bookable (min 3) | 276.00 | none (0) | 250.50 (7) | n/a | P71 | n/a |
| 25-28 Dec | 263.67 | 279.00 | 393.33 (1), -33.0% | 289.16 (8), -8.8%, P38 | -7% to +10% (band n 8) -> 260-306 | P72 | **hold** (19 Dec: about -8%; the band median rose 264 -> 289 as cheaper listings sold) |
| 6-9 Jan | 198.33 | 193.67 | 282.00 (3), -29.7%, P0 | 221.00 (17), -10.3%, P18 | comp +21% to +42%; band -5% to +11% | P53 | **about +8%** (DSO -5% to 0%); comp jump is composition |
| **8-11 Jan** (Fri-Mon) | 196.67 | 191.33 | 230.00 (3), -14.5%, P0 | 226.00 (20), -13.0%, P15 | **-1% to +17%** -> 190-224 | P52 | about +5% (8-9 Jan -5% DSO to 0%) |
| 10-13 Jan | 194.33 | 188.67 | 222.50 (6), -12.7%, P33 | 224.00 (21), -13.2%, P24 | **-3% to +15%** -> 184-216 | P53 | **hold to +5%: Reyhan's new -3% not supported** |
| **15-18 Jan** (Fri-Mon) | 200.00 | 195.67 | 253.50 (4), -21.1%, P25 | 223.50 (18), -10.5%, P17 | **+8% to +27%** -> 211-248 | P55 | **about +8%** (15-16 Jan -5% DSO to 0%) |
| 18-21 Jan | 228.33 | 198.00 | 222.50 (6), +2.6%, P67 | 215.83 (18), +5.8%, P67 | -17% to -3% -> 164-193 | P60 | hold room (lead-time layer, below) |
| **19-21 Jan** (30 days out) | 247.00 | 204.50 | 216.50 (2), +14.1% | 222.00 (14), +11.3%, P71 | -24% to -10% (band n 14) -> 156-184 | **P62** | hold room (lead-time layer, below) |
| **22-25 Jan** (Fri-Mon) | 237.00 | 207.67 | 227.50 (4), +4.2%, P75 | 219.67 (20), +7.9%, P65 | -18% to -4% -> 169-199 | P62 | hold room |
| **29 Jan-1 Feb** (Fri-Mon) | 233.00* | 203.33 | 225.00 (3), +3.6%, P100 | 225.00 (21), +3.6%, P67 | -18% to -3% -> 167-196 | P59 | hold room |
| 5-8 Feb | 239.33 | 210.33 | 225.00 (3), +6.4%, P67 | 234.50 (20), +2.1%, P60 | -20% to -6% -> 168-198 | P61 | hold room |

- **Lead-time note (new reading of a-airbnb-rules):** card/room is about 1.02 on stays within 28 days (6-18 Jan) and about 1.14-1.16 on stays 29+ days out (18 Jan onward). That fits the 0.765 vs 0.900 layers already in a-airbnb-rules.
  - So the cards from 18 Jan onward will fall by roughly 12-15% without any room change as each stay crosses 28 days out (18-21 Jan from tomorrow).
  - The "-10% to -18%" readings from 18 Jan onward are mostly that layer, so **cutting the room on top would double-count.** Reyhan's -3% on 17-21 Jan is therefore not needed (inference; the layer itself is NOT VERIFIED).
- **Reyhan's 19 Dec -10% min 3 on 20-22 Dec is the 4th post-handback override and is not supported.** 21-24 Dec sits at band P36, and the supported room is 218-256, which brackets today's 232.67.
  - The min 3 also removes the only Tue-Thu midweek stay (22-24 Dec) and tonight's 2-night stay from sale.
  - If continuing: back to -5%, min 2.
- **Handback-aware view:** under policy none of these nights is ours, so nothing is proposed. Reyhan's 19 Dec P12 saves go to Corentin with a-p12-handback-0412 as "confirm handback or continuing" (day 17). a-p12-hold (continuing case) is updated by the table above.

## Priority 3: Scott Ellis Gardens 3BR (3588993; unmapped)
- **Open:** tonight 20 Dec (orphan); 29 Dec-2 Jan (29-30 Dec min 4, 31 Dec min 3, 1-2 Jan min 2); from 24 Jan. 21-28 Dec and 3-23 Jan are booked (no change since 19 Dec).
- **Quality:** New, 0 reviews vs the kept median 4.88 (35). `quality_premium` = 0 (no rating). `recommend` = raise-signal at both horizons (booked +38 / +22 points vs market). There is no comp percentile because every kept comp is sold on the NYE stays.
- **Tonight (20 Dec):** £283 room, min 2, before the 21 Dec check-in. **It cannot sell at any price** (the 1-night search did not return it). Only min 1 would help. Same reading as comp-central.
- **NYE:**

| Stay | SEG card £/n | Room avg | Kept median (n) | Band median (n), vs, pctl | Market pctl (room) |
|---|---|---|---|---|---|
| 29 Dec-2 Jan | **517.75** (19 Dec 503.00) | 661.75 | none (0) | 551.25 (1), -6.1%, P0 | P81 |
| 29 Dec-3 Jan | 492.40 (477.20) | 638.00 | none (0) | 543.00 (1), -9.3%, P0 | P81 |
| 30 Dec-2 Jan | not bookable (30 Dec min 4) | 651.00 | none (0) | 565.00 (1) | P82 |
| 31 Dec-2 Jan | not bookable (31 Dec min 3) | 650.00 | none (0) | 562.00 (1) | P83 |
| 1-3 Jan | 477.50 (457.00) | 548.50 | none (0) | 516.00 (1), -7.5%, P0 | P79 |

  - **Supported: about +6% to +10% on 29 Dec-2 Jan (band n 1, THIN).** Through the 0.72 + £165 card model that is a room of about 705-708 avg, against 661.75 today. This agrees with comp-central's +10% (t-scott-ellis-2011).
  - The market shows the list room above P75 because the 0.72 Airbnb layer is not in the market data. Do not stack with the offer decision.
- **January weekends (new):** 24-27 Jan, 29 Jan-1 Feb and 5-8 Feb cannot book as 3-night stays (min 4 on 24 Jan, 29 Jan and 5 Feb). The kept medians are £365 (n 4), £365 (n 4) and £358.33 (n 3). No SEG card was observed; an estimate at 0.72 x room + £165 gives about £245 / £279 / £300 per night (about -33% to -16%, estimate). Price is not the problem on those stays: min 4 vs 3-night searches. Corentin to choose min 3 or keep.

## Priority 4: Eagle Wharf 13 / 19 (3593000 / 3593001; unmapped)
- **Open:** EW13 20-28 Dec (28 Dec min 6), 3 Jan (min 1), from 8 Feb. EW19 tonight 20-21 Dec and 30 Dec (min 1). The rest is booked, including the long stays (t-ew-longstay-1812, unchanged).
- **Quality:** both New, 0 reviews vs the kept median 4.82 (35.5). `quality_premium` = 0.
- **`recommend`:** EW13 next 30 67% vs 41% -> raise +10% (P25, n 10); **next 7 14% vs 54% -> fix-listing** (P25). EW19 next 30 87% vs 41% -> raise +10% (n 1). For Christmas I read the near-term signal: **no cut supported**.

| Stay (search party) | EW13 card £/n | EW13 room | Kept median (n), vs, pctl | Band (party 4) median (n), vs | Market pctl (room) |
|---|---|---|---|---|---|
| 20-22 Dec (2) | 221.00 | 182.50 | 300.50 (2), -26.5%, P50 | n/a | P45 |
| 21-23 Dec (2) / (4) | 205.00 / 235.00* | 180.00 | 211.50 (1), -3.1% / 251.50 (1), -6.6% | – / 246.00 (8), -4.5%, P38 | P43 |
| **22-24 Dec** (2) / (4) | **207.00** (19 Dec 220) / 237.00* (250) | 183.00 | **240.75 (4), -14.0%, P25** / 270.75 (4), -12.5%, P25 | – / 203.00 (11), +16.7%, P64 | P46 |
| 23-26 Dec (2) | 196.33 | 203.00 | 230.33 (5), -14.8%, P20 | n/a | P55 |
| 24-27 Dec (2) / (4) | 203.67 / 233.67 (244) | 213.33 | 221.83 (4), -8.2%, P50 / 255.33 (7), -8.5%, P29 | – / 220.00 (13), +6.2%, P62 | P57 |
| **25-27 Dec** (2) | not bookable (25 Dec min 3) | 214.50 | 272.00 (5) | n/a | P56 |
| 3-4 Jan (2) / (4) | 259.00 (300) / 289.00 | 151.00 | none / 341.00 (1), -15.2% | – / 262.50 (2), +10.1% | P30 |
| 8-11 Feb (2) | 219.00* | 234.67 | 238.34 (2), -8.1% | n/a | P82 |

- **EW13 Christmas is at P0-P50 vs kept (-3% to -15%), with the market at P43-P57. No cut is supported. Reyhan's -5% on 20-23 Dec: back to 0%** (a-eaglewharf-0212 / a-reyhan-1712), which takes 21-23 Dec from 180/180/186 to about 189/189/196.
- **EW19 tonight (20-22 Dec):** £243.50 = P50 / -19% vs kept (n 2, THIN). Reyhan's -8% is not supported, but it is a same-day arrival, so there is no move today.
- **EW19 30-31 Dec:** £405 (adults 2) / £435 (adults 4). Kept n 0 (all sold). The room is above market P90. Hold.
- **EW13 3 Jan:** the room fell to 151 (engine orphan/OBA). The card is £259, so the 0.72 layer puts the Airbnb room at £108.72, under the floor. Carried in a-eaglewharf-0212; nothing new to propose here.

## Numbers only: P01, P07, P09, P15
- **P01 Bowsprit Point (last managed night tonight, blocked):**
  - Comp medians: 20-22 Dec £306.50 (n 2); 22-24 Dec £305 (3; 19 Dec £350.75, n 2); 25-27 Dec £335 (3); 19-21 Jan £275 (3). Band: £306.50 (6), £305 (9), £362.50 (8), £254.25 (22).
  - Room (Blocked): 22-24 Dec 190.50; 25-27 Dec 219; 19-21 Jan 215.
  - Ours 4.8 (5): `quality_premium` -0.008. Market percentiles NOT CHECKED (no call; nothing to sell).
  - **From 21 Dec no P01 night is ours: I propose retiring the P01 comp set rather than replacing 1684834789445533643 (t-comps).**
- **P07 Woolwich (blocked on purpose):** no stored comps. 1BR band: £169.75 (n 4), £200 (3), £168.50 (6), £174.25 (6). Room (Blocked) 22-24 Dec 165; 25-27 Dec 183; 19-21 Jan 208. Market NOT CHECKED today. Nothing proposed (policy).
- **P09 Greenwich (handed back):**
  - Comp medians: £166.50 (n 2), none (22-24 Dec; band £130, n 3), £216.50 (2), £172 (2).
  - Ours 5.0 (5) vs 4.545 (25): `quality_premium` +0.15.
  - Nothing to sell.
- **P15 Devons Road (no listing of ours):**
  - Comp medians: £167.50 (n 1), £151.25 (2), none, £167.50 (5).
  - Band: £150 (5), £140 (7), £175 (3), £132 (10).
  - Comp median rating 4.84 (14).

## Summary per property
| Ref | Ours (Airbnb card £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P04 (1657) | 22-24 Dec 186; 4-7 Jan 136.33; 8-11 Jan 134.67; 15-18 Jan 141; 22-25 Jan 166.33; 29 Jan-1 Feb 164 | 179.33-225.67 (n 1-6) | comps P0-P25 (median P0); band P0-P31; **market at or below P25 on 4-18 Jan**, P44-P45 on 20-24 Dec | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 40%/20% vs 22%/14% | raise +10% / raise +5% | **-15% to 0% vs median. 20-23 Dec about +10% (at least revert the -10% / -7%; min 2 on 22-23 Dec vs policy); 4-18 Jan -10% -> +5% (cap); 19-31 Jan -10% -> 0%** |
| P04 1455 (unsynced) | 180.33-226; incl. booked 2-4 Jan 226 and 3-5 Jan 210 | same | -20% to +22% vs comp median (-9% to +12% where n 3+) | 4.69 | 26 | -0.056 | | | about -6% to 0% vs median; **close 2-3 Jan now** |
| P12 | 21-24 Dec 228; 23-26 Dec 250; 24-27 Dec 261; 6-9 Jan 198.33; 15-18 Jan 200; 19-21 Jan 247 | 216.50-393.33 (n 1-6) | comps P0-P100 (median P33); band P15-P71; market P52-P72 | 4.27 vs 4.81 | 15 vs 22 (-7) | -0.15 | 30%/15% vs 36%/25% | fix-listing / fix-listing | **Handback-aware: nothing. Continuing: 20-22 Dec back to -5% min 2; 21-24 / 23-26 / 25-28 Dec hold; 24-27 Dec about -8%; 6-9 Jan about +8%; 8-11 Jan about +5%; 10-13 Jan hold to +5% (new -3% not supported); 15-18 Jan about +8%; from 18 Jan hold room (lead-time layer)** |
| SEG | NYE 29 Dec-2 Jan 517.75; 29 Dec-3 Jan 492.40; 1-3 Jan 477.50 | kept n 0 on NYE; Jan £358-365 (n 3-4) | band P0 on NYE (n 1) | New vs 4.88 | 0 vs 35 (-35) | 0 | 77%/48% vs 39%/26% | raise-signal / raise-signal | **+6% to +10% on 29 Dec-2 Jan (THIN); tonight unsellable at min 2; January weekends blocked by min 4** |
| EW13 | 22-24 Dec 207; 23-26 Dec 196.33; 24-27 Dec 203.67; 3-4 Jan 259 | 211.50-300.50 (n 1-5) | kept P0-P50 (median P25); market P43-P57 | New vs 4.82 | 0 vs 35.5 | 0 | 67%/68% vs 41%/31% (next 7 14% vs 54%) | raise +10% / raise +10% (near term fix-listing) | **No cut: 20-23 Dec -5% -> 0%; hold the rest** |
| EW19 | 20-22 Dec 243.50; 30-31 Dec 405 | 300.50 (n 2) | P50 (thin) | New vs 4.82 | 0 vs 35.5 | 0 | 87%/93% vs 41%/31% | raise +10% / raise +10% | hold (30 Dec above market P90; tonight same-day) |
| P01 | blocked; last night tonight | 275-335 (n 2-3) | n/a | 4.8 vs 4.82 | 5 vs 32.5 | -0.008 | n/a | n/a | numbers only; retire set from 21 Dec |
| P07 | blocked on purpose | none (band £168.50-200) | n/a | n/a | n/a | n/a | n/a | n/a | nothing proposed (policy) |
| P09 | handed back | 166.50-216.50 (n 2) | n/a | 5.0 vs 4.545 | 5 vs 25 | +0.15 | n/a | n/a | nothing to sell |
| P15 | no listing | 151.25-167.50 (n 1-5) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 20 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 51).** 1455 still sells 2-4 Jan (£226/n) and 3-5 Jan (£210/n) over the 27 Dec-4 Jan stay. Closed 20 Dec-1 Jan (day 26). Open across January at £180-226/n. |
| **a-p04-dec-0912 / a-reyhan-1712 / t-p04-xmas-1711** | **New 19 Dec 21:07Z: 20-21 Dec -10% min 3; 4-31 Jan -10% min 3.** Both go against the evidence. 22-23 Dec -7% min 2 is still in force. Proposals are in Priority 1. |
| **a-p12-handback-0412 / a-p12-hold** | Day 17, unconfirmed. **New 19 Dec 21:05-21:06Z: 20-22 Dec -10% min 3 (4th override; blocks the 2-night stays 20-22 and 22-24 Dec), 10-14 and 17-21 Jan -3%.** Continuing-case table updated. |
| **t-seg-bcom-1812 / t-scott-ellis-2011** | 19-21 Dec did not sell. Tonight is unsellable at min 2 (the min 1 advice was not done; Reyhan saved -8% min 2 instead at 21:08Z). NYE cards are up 3-4.5% from the engine; +6-10% is still supported (thin). Booking.com NOT CHECKED. |
| **a-eaglewharf-0212** | EW13 20-23 Dec -5% (new) is not supported: to 0%. The EW13 3 Jan Airbnb room is £108.72 under the £150 floor (engine dropped the room to 151). EW19 19-21 Dec -8% (new), tonight only. |
| **a-airbnb-rules** | P12 card/room ratios show the 28-day lead step (1.02 inside, 1.14-1.16 outside), consistent with 0.765 / 0.900 (inference). |
| **t-comps** | No comp replaced (all 68 pages live). P04 985683261536682900: no price on 16 of 16 stays (day 3): replace on 21 Dec if still none. P01 1684834789445533643: day 10; P01 leaves management tonight, so retire the P01 set. 29297702 still placeholder-like, excluded. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-20 06:58:59-07:11:21Z.
- "(19 Dec x)" = the same comp and stay on 19 Dec, where different by more than £1.
- `*` = found by the 0.3 km recheck (0.15 km for ours). "–" = not returned (booked, unavailable or min stay).
- Differentiators are carried from listing-page reads (25 Oct-15 Nov, comp-east; comp-central's kept notes for SEG/EW). Superhost, Guest favourite, rating, reviews and capacity were read today.
- Full source per row: `data/snapshots/2026-12-20/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Cancellation policy: NOT CHECKED.

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | Sleeps | Rating (n) | Notes | 20 Dec-22 Dec | 21 Dec-24 Dec | 21 Dec-28 Dec | 22 Dec-24 Dec | 23 Dec-26 Dec | 24 Dec-27 Dec | 25 Dec-27 Dec | 25 Dec-28 Dec | 6 Jan-9 Jan | 8 Jan-11 Jan | 10 Jan-13 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan | 22 Jan-25 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 5 | 4.43 (14) | none listed; - | – | – | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 237.5 | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 5 | 4.89 (19) | Paid parking; - | – | 288 (19 Dec 297.33) | 285.86 | – | 351.67 | – | – | 393.33 | 283.33 | – | 280 | 293.33 | 276.67 | – | 293.33 | – | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 5 | 4.86 (81) | none listed; Superhost | – | 165 | – | – | – | – | – | – | – | – | 142.67 (19 Dec 145) | 158 | 147.67 | – | – | 145.67 | 151.33 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 6 | 4.82 (22) | none listed; Superhost | – | – | – | – | – | – | – | – | – | 230 | 220 | – | 220 | – | 230 | 230 | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | – | 1032.33 (excl.) (19 Dec 1082.33) | 879.29 (excl.) | 1035 (excl.) (19 Dec 1085) | 1032.33 (excl.) (19 Dec 1065.67) | 1032.33 (excl.) (19 Dec 1049) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 7 | 4.58 (31) | Lift; - | 260.5 | – | – | – | – | – | – | – | 282 | 282 | 282 | 282 | 282 | – | – | – | – |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); listing page: no air condi; Superhost | – | – | – | – | 269.67 | – | – | – | – | – | 185.67 | – | 185.67 | 195.5 | 199.67 | – | – |
| **Ours 1414703602412646285** | | | | not returned | **228** | **219.29** | not returned | **250** | **261** | not returned | **263.67** (19 Dec 267.67) | **198.33** | **196.67** | **194.33** (19 Dec 200.67) | **200** | **228.33** (19 Dec 237) | **247** | **237** | **233*** | **239.33** |
| Room (PriceLabs), avg/n | | | | 230.5 | 232.67 | 258.57 | 232.5 | 261.33 | 275.67 | 276 | 279 | 193.67 | 191.33 | 188.67 | 195.67 | 198 | 204.5 | 207.67 | 203.33 | 210.33 |
| **Comp median (n)** | | | | **260.5** (1) | **226.5** (2) | **285.86** (1) | **–** (0) | **310.67** (2) | **–** (0) | **–** (0) | **393.33** (1) | **282** (3) | **230** (3) | **222.5** (6) | **253.5** (4) | **222.5** (6) | **216.5** (2) | **227.5** (4) | **225** (3) | **225** (3) |
| **Band median (n)** | | | | 260.5 (5) | 251.33 (11) | 257.5 (10) | 260.75 (6) | 269.67 (11) | 258 (9) | 250.5 (7) | 289.16 (8) | 221 (17) | 226 (20) | 224 (21) | 223.5 (18) | 215.83 (18) | 222 (14) | 219.67 (20) | 225 (21) | 234.5 (20) |
| **Pctl vs comps (vs median)** | | | | – | P50 (+0.7%) | P0 (-23.3%) | – | P0 (-19.5%) | – | – | P0 (-33.0%) | P0 (-29.7%) | P0 (-14.5%) | P33 (-12.7%) | P25 (-21.1%) | P67 (+2.6%) | P100 (+14.1%) | P75 (+4.2%) | P100 (+3.6%) | P67 (+6.4%) |
| PriceLabs market pctl (room) | | | | P60 | P57 | P65 | P56 | P65 | P71 | P71 | P72 | P53 | P52 | P53 | P55 | P60 | P62 | P62 | P59 | P61 |

### P04 Barking 2BR, sleeps 6 (ours: synced 1657859794156786222, 4.33 (12); unsynced 1455876748739910219, 4.69 (26)); 2.5 km box, search party 4

| Airbnb id | Sleeps | Rating (n) | Notes | 20 Dec-22 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 2 Jan-4 Jan | 3 Jan-5 Jan | 4 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 19 Jan-21 Jan | 22 Jan-25 Jan | 25 Jan-28 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 6 | 4.83 (18) | none listed; Superhost | – | – | – | – | – | – | – | – | 252.33 | 236 | 252.33 | – | 252.33 | – | 252.33 | 251.33 |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 5 | 4.82 (17) | Paid street parking; Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 5 | 4.97 (32) | Free parking; Superhost/Guest fav | – | – | – | – | – | – | 128.5 (19 Dec 138) | 130 (19 Dec 132.67) | 129 | – | – | – | – | 134.67 (19 Dec 137.67) | 139 | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 5 | 4.76 (42) | Free parking; Superhost | – | – | – | – | – | 175 | 170 | 173.33 | 181.67 | 173.33 | – | – | 191.33 | 185.33 (19 Dec 203.33) | 197.33 | 197.33 |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 5 | 4.13 (30) | none listed; - | – | – | 222 | 222 | – | – | 207 | 207 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 6 | 4.84 (31) | Parking (in name); - (19 Dec 4.84 (31), GF) | – | – | – | – | – | – | – | – | 172.67 | – | – | 170.5 | – | 161.67 | 172.67 | 174.67 |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 5 | 4.95 (20) | Free street parking; Superhost/Guest fav | – | – | – | – | – | 214 | 208 | 185.33 | 193.33 | – | – | – | – | 185.33 | 193.33 | – |
| **Ours 1657859794156786222 (synced)** | | | | not returned | **168** (19 Dec 156.75) | **167.33** (19 Dec 168.67) | **186** | not returned | not returned | not returned | **136.33** (19 Dec 142) | **134.67** | **139** | **141** | not returned | **166.33** | **161.33** (19 Dec 170) | **164** | not returned |
| Room (PriceLabs), avg/n | | | | 153 | 155.75 | 156.67 | 158.5 | 167.5 | 171.5 | 137.5 | 116.33 | 114 | 119.67 | 122.33 | 128.5 | 132 | 126.67 | 129.33 | 144 |
| **1455876748739910219 (unsynced, ours)** | | | | not returned | not returned | not returned | not returned | not returned | **226** | **210** | **187.33*** | **180.33** | **182** | **181.33** | **226** | **207.67** | **206** | **209** | **215.33** |
| **Comp median (n)** | | | | **–** (0) | **–** (0) | **222** (1) | **222** (1) | **–** (0) | **194.5** (2) | **188.5** (4) | **179.33** (4) | **187.5** (6) | **199** (3) | **225.67** (2) | **184.75** (2) | **199** (3) | **185.33** (5) | **195.33** (6) | **198.17** (4) |
| **Band median (n)** | | | | 210.5 (2) | 230 (1) | 226 (2) | 230 (3) | 186.25 (2) | 181.75 (6) | 162.5 (8) | 185 (16) | 175.83 (18) | 196.67 (17) | 220.33 (12) | 176 (9) | 199 (13) | 185.33 (13) | 197.33 (15) | 199 (15) |
| **Pctl vs comps (vs median)** | | | | – | – | P0 (-24.6%) | P0 (-16.2%) | – | – | – | P25 (-24.0%) | P17 (-28.2%) | P0 (-30.2%) | P0 (-37.5%) | – | P0 (-16.4%) | P20 (-12.9%) | P17 (-16.0%) | – |
| PriceLabs market pctl (room) | | | | P43 | P44 | P45 | P45 | P44 | P58 | P38 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P29 | P30 | P31 | P30 | P40 |

### Scott Ellis Gardens 3BR, sleeps 6 (ours: Airbnb 1823298025501355473, New, 0 reviews); 1.05 km box, search party 6; kept ids = comp-central's set

| Airbnb id | Sleeps | Rating (n) | Notes | 20 Dec-21 Dec | 20 Dec-22 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 29 Dec-2 Jan | 29 Dec-3 Jan | 30 Dec-2 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 19 Jan-21 Jan | 24 Jan-27 Jan | 29 Jan-1 Feb | 5 Feb-8 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 6 | 4.88 (49) | cinema room, garden, Guest favourite; Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 7 | 4.84 (25) | ground floor, refurbished (title), Superhost; Superhost | – | – | – | – | – | – | – | – | – | 295.5 | 269 | 318 | 358.33 |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 6 | 4.92 (317) | 4-acre garden, Guest favourite, Superhost; Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 6 | 4.91 (35) | 2 bath, A/C, Guest favourite (title says sleeps 8; page capa; Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 6 | 4.9 (383) | Guest favourite, Superhost; Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | 275.67 |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 6 | 4.81 (26) | Little Venice (title), Superhost; Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 6 | 4.65 (23) | family home near Little Venice (title); - | – | – | – | – | – | – | – | – | – | – | 363.33 | 363.33 | 364 |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 6 | 4.7 (61) | A/C, rooftop (title); - | – | 484 | 484 | 670 | – | – | – | – | – | – | 366.67 | 366.67 | – |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 6 | 4.75 (28) | by Paddington station (title); - | – | – | – | – | – | – | – | – | – | 484 | 453.33 | 453.33 | – |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 6 | 4.95 (92) | penthouse, Little Venice (title), Superhost; ADDED 27 Nov re; Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 7 | 4.9 (21) | near Little Venice & tube (title), Superhost; ADDED 29 Nov r; Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Ours SEG 1823298025501355473** | | | | not returned | not returned | not returned | not returned | **517.75** | **492.4** | not returned | not returned | **477.5** | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | 283 | 334.5 | 400 | 462 | 661.75 | 638 | 651 | 650 | 548.5 | 265.5 | 264 | 311.33 | 339.67 |
| **Comp median (n)** | | | | **–** (0) | **484** (1) | **484** (1) | **670** (1) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **–** (0) | **389.75** (2) | **365** (4) | **365** (4) | **358.33** (3) |
| **Band median (n)** | | | | – (0) | 467.75 (2) | 259.25 (6) | 574.5 (3) | 551.25 (1) | 543 (1) | 565 (1) | 562 (1) | 516 (1) | 287.5 (7) | 256.5 (18) | 325 (13) | 289.67 (14) |
| **Pctl vs comps (vs median)** | | | | – | – | – | – | – | – | – | – | – | – | – | – | – |
| PriceLabs market pctl (room) | | | | at or below P25 | P35 | P52 | P55 | P81 | P81 | P82 | P83 | P79 | P47 | P49 | P59 | P63 |

### Eagle Wharf 1BR, sleeps 6 (ours: EW13 1830618525454456201 / EW19 1831296715867275872, New, 0 reviews); 1.05 km box, search party 2; kept ids = comp-central's set (1-2BR)

| Airbnb id | Sleeps | Rating (n) | Notes | 20 Dec-22 Dec | 21 Dec-22 Dec | 21 Dec-23 Dec | 22 Dec-24 Dec | 23 Dec-26 Dec | 24 Dec-27 Dec | 25 Dec-27 Dec | 26 Dec-28 Dec | 30 Dec-31 Dec | 3 Jan-4 Jan | 19 Jan-21 Jan | 8 Feb-11 Feb | 12 Feb-15 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 6 | 4.92 (49) | lift, 'great view' (title), Guest favourite, Superhost; Superhost | – | – | – | – | 230.33 | 281.33 | – | – | – | – | – | – | – |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 4 | 4.93 (29) | Peloton (title), Guest favourite, Superhost; Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | 261.5* | – | – |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 4 | 4.85 (27) | sleeps 4 (title), Superhost; Superhost | – | – | – | – | – | 174.67 | 189.5 | 188 | – | – | 142* | – | – |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 4 | 4.76 (17) | near Regent's Canal (title), Superhost; Superhost | – | – | – | 166 | 162 | 171.67 | 180.5 | – | – | – | 171* | – | – |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 4 | 4.83 (70) | 2 min to Old Street (title); - | 213 | 275 | 211.5 | 211.5 | 206.33 | – | – | – | – | – | 221* | – | – |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 6 | 4.59 (73) | Old Street (title); - | – | – | – | – | – | – | – | – | – | – | 280* | – | – |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 5 | 4.82 (38) | next to Shoreditch Park (title), Superhost; Superhost | – | – | – | – | 230.33 | – | 272* | 313.5 | – | – | 179.5 | 198 | – |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 6 | 4.82 (11) | parking (title), Superhost; Superhost | – | – | – | 308.5* | – | – | 338 | 308.5 | – | – | 287* | – | – |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 6 | 4.8 (41) | loft, panoramic views (title); - | – | – | – | 270 | 246.67 | 269 | 306 | – | – | – | – | 278.67 | 323.67 |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 4 | 4.64 (33) | balcony and view (title); - | 388 | – | – | – | – | – | – | – | – | – | 324.5* | – | – |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 4 | 4.61 (18) | on the canal (title), Veeve-managed; - | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 4 | 4.93 (186) | penthouse (title), 185+ reviews, Superhost; Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | 260.5 | – | 314.67 |
| **Ours EW13 1830618525454456201** | | | | **221** | not returned | **205** | **207** | **196.33** | **203.67** | not returned | not returned | not returned | **259** | not returned | **219*** | not returned |
| Room (PriceLabs), avg/n EW13 | | | | 182.5 | 180 | 180 | 183 | 203 | 213.33 | 214.5 | 224.5 | 300 | 151 | 233 | 234.67 | 248 |
| **Ours EW19 1831296715867275872** | | | | **243.5** | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **405** | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n EW19 | | | | 196.5 | 208 | 217 | 235.5 | 249 | 253 | 254.5 | 259 | 354 | 196 | 260 | 269 | 283.33 |
| **Comp median (n)** | | | | **300.5** (2) | **275** (1) | **211.5** (1) | **240.75** (4) | **230.33** (5) | **221.83** (4) | **272** (5) | **308.5** (3) | **–** (0) | **–** (0) | **260.5** (9) | **238.34** (2) | **319.17** (2) |
| **Band median (n)** | | | | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) | n/a (cards omit bedrooms) |
| **Pctl vs comps (vs median) EW13** | | | | P50 (-26.5%) | – | P0 (-3.1%) | P25 (-14.0%) | P20 (-14.8%) | P50 (-8.2%) | – | – | – | – | – | P50 (-8.1%) | – |
| PriceLabs market pctl (room) EW13 | | | | P45 | P43 | P43 | P46 | P55 | P57 | P56 | P61 | P76 | P30 | P85 | P82 | P84 |
| **Pctl vs comps (vs median) EW19** | | | | P50 (-19.0%) | – | – | – | – | – | – | – | – | – | – | – | – |
| PriceLabs market pctl (room) EW19 | | | | P54 | P62 | P68 | P76 | P77 | P76 | P76 | P77 | above P90 | P61 | above P90 | above P90 | above P90 |

### Eagle Wharf, search party 4 (same kept ids)

| Airbnb id | Sleeps | Rating (n) | Notes | 21 Dec-23 Dec | 22 Dec-24 Dec | 24 Dec-27 Dec | 30 Dec-31 Dec | 3 Jan-4 Jan |
|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 6 | 4.92 (49) | lift, 'great view' (title), Guest favourite, Superhost; Superhost | – | – | 323.33 | – | – |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 4 | 4.93 (29) | Peloton (title), Guest favourite, Superhost; Superhost/Guest fav | – | – | – | – | 341 |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 4 | 4.85 (27) | sleeps 4 (title), Superhost; Superhost | – | – | 174.67 | – | – |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 4 | 4.76 (17) | near Regent's Canal (title), Superhost; Superhost | – | 166 | 171.67 | – | – |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 4 | 4.83 (70) | 2 min to Old Street (title); - | 251.5 | 251.5 | 255.33 | – | – |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 6 | 4.59 (73) | Old Street (title); - | – | – | – | – | – |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 5 | 4.82 (38) | next to Shoreditch Park (title), Superhost; Superhost | – | – | 248.67 | – | – |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 6 | 4.82 (11) | parking (title), Superhost; Superhost | – | 308.5 | 318 | – | – |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 6 | 4.8 (41) | loft, panoramic views (title); - | – | 290 | 289 | – | – |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 4 | 4.64 (33) | balcony and view (title); - | – | – | – | – | – |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 4 | 4.61 (18) | on the canal (title), Veeve-managed; - | – | – | – | – | – |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 4 | 4.93 (186) | penthouse (title), 185+ reviews, Superhost; Superhost/Guest fav | – | – | – | – | – |
| **Ours EW13 1830618525454456201** | | | | **235*** | **237*** | **233.67** | not returned | **289** |
| **Ours EW19 1831296715867275872** | | | | not returned | not returned | not returned | **435** | not returned |
| **Comp median (n)** | | | | **251.5** (1) | **270.75** (4) | **255.33** (7) | **–** (0) | **341** (1) |
| **Band median (n)** | | | | 246 (8) | 203 (11) | 220 (13) | – (0) | 262.5 (2) |
| **Pctl vs comps (vs median)** | | | | P0 (-6.6%) | P25 (-12.5%) | P29 (-8.5%) | – | P0 (-15.2%) |
| **Pctl vs comps (vs median)** | | | | – | – | – | – | – |

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.8 (5)); 1.3 km box, search party 4

| Airbnb id | Sleeps | Rating (n) | Notes | 20 Dec-22 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 19 Jan-21 Jan |
|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 4 | 4.81 (31) | balcony; - (19 Dec 4.81 (31), GF) | – | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 6 | 4.38 (34) | none listed; - | 275 | 305 (19 Dec 302) | 327 | 320 |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 6 | 4.44 (178) | none listed; - | – | – | – | 202.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 5 | 4.83 (60) | Lift; - | – | 293 | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony; - | – | – | – | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 6 | 4.96 (24) | Skyline view/Free parking/Lift/balcony; Superhost/Guest fav | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 4 | 4.48 (21) | Lift/balcony; - | – | – | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 4 | 4.84 (19) | Lift; - | – | – | 335 | 275 |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 5 | 4.94 (48) | Lift/patio or balcony; Superhost/Guest fav | 338 | 338 (19 Dec 399.5) | 430 | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 4 | 4.89 (55) | Marina view; Superhost/Guest fav | – | – | – | – |
| **Ours 1684808250380202589** | | | | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | – | 190.5 | 219 | 215 |
| **Comp median (n)** | | | | **306.5** (2) | **305** (3) | **335** (3) | **275** (3) |
| **Band median (n)** | | | | 306.5 (6) | 305 (9) | 362.5 (8) | 254.25 (22) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (5)); 1.8 km box, search party 3

| Airbnb id | Sleeps | Rating (n) | Notes | 20 Dec-22 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 19 Jan-21 Jan |
|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 4 | 4.22 (27) | balcony; - | 168 | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 4 | 4.42 (89) | none listed; - | 165 | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 3 | 4.7 (23) | none listed; - | – | – | – | 143.5* |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 3 | 4.93 (30) | balcony; Superhost/Guest fav | – | – | 248.5* | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 3 | 4.3 (23) | none listed; - | – | – | 184.5 (19 Dec 191) | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 3 | 4.67 (18) | Skyline view/balcony; - | – | – | – | – |
| **Ours 1681417771483132994** | | | | not returned | not returned | not returned | not returned |
| Room (PriceLabs), avg/n | | | | – | 126 | 141.5 | 141.5 |
| **Comp median (n)** | | | | **166.5** (2) | **–** (0) | **216.5** (2) | **172** (2) |
| **Band median (n)** | | | | 168 (5) | 130 (3) | 183.75 (2) | 190.25 (10) |

### P07 Woolwich 1BR, sleeps 4 (no stored comps; band only); 1.0 km box, search party 3

| Airbnb id | Sleeps | Rating (n) | Notes | 20 Dec-22 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 19 Jan-21 Jan |
|---|---|---|---|---|---|---|---|
| Room (PriceLabs, Blocked), avg/n | | | | – | 165 | 183 | 208 |
| **Comp median (n)** | | | | **–** (0) | **–** (0) | **–** (0) | **–** (0) |
| **Band median (n)** | | | | 169.75 (4) | 200 (3) | 168.5 (6) | 174.25 (6) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | Sleeps | Rating (n) | Notes | 20 Dec-22 Dec | 22 Dec-24 Dec | 25 Dec-27 Dec | 19 Jan-21 Jan |
|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 5 | 4.73 (11) | none listed; - | – | – | – | 190* |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 4 | 4.93 (14) | none listed; Superhost/Guest fav | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 3 | 4.87 (15) | Paid parking; Superhost | – | 135 | – | 135 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 4 | 4.71 (14) | Lift/Paid parking; - | 167.5 | 167.5* | – | 167.5 |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 4 | 4.92 (25) | Free parking; Guest fav | – | – | – | 181 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | – | – | 122.5 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 4 | 4.64 (14) | Lift; - | – | – | – | – |
| **Comp median (n)** | | | | **167.5** (1) | **151.25** (2) | **–** (0) | **167.5** (5) |
| **Band median (n)** | | | | 150 (5) | 140 (7) | 175 (3) | 132 (10) |

Data gaps:
- Booking.com and Vrbo, all refs: NOT CHECKED. This includes whether P12 is still on sale there, and Scott Ellis on Booking.com (t-seg-bcom-1812). No bot-check bypass was attempted, and the Vrbo host is refused by this session's proxy.
- Cancellation policy and listing-page differentiators (view, balcony, lift, parking, floor): NOT CHECKED today; carried from 25 Oct-15 Nov reads and comp-central's kept notes. Superhost, Guest favourite, rating, reviews and capacity were read today.
- Stored-comp rechecks covered the core stays only (our own listings were rechecked on every stay). Comp n on the extra stays may be slightly understated.
- EW at search party 2 has no reference band: Airbnb's cards at that size omit the bedroom count.
- Thin samples:
  - SEG NYE: kept n 0, band n 1.
  - P04 20-24 Dec: comp n 0-1, band n 1-3.
  - P12 Christmas: comp n 0-2 (decisions rest on the band, n 8-11).
  - EW19: n 0-2.
  - P01, P09 and P15 medians: n 1-5.
- The P12 lead-time layer (card/room 1.02 within 28 days vs 1.14-1.16 beyond) is an inference from the cards. The Airbnb/Smoobu rule itself was not read (a-airbnb-rules).
- Why the P04 20-24 Dec card rose while the room fell (same-day pattern): NOT VERIFIED.
- P04 985683261536682900 returned no price on any stay (day 3, page live): cause NOT CHECKED.
- 20 Dec room prices come from `get_neighbourhood_data` `final_price`, not `prices.csv`. The status of 20 Dec for SEG/EW/P12/P04 comes from Airbnb returns and comp-central's `get_listing_prices` (SEG).
- P01, P07 and P09 market percentiles: NOT CHECKED today (no call; nothing to sell). The SEG and EW markets are PriceLabs list-room percentiles, which do not include the 0.72 Airbnb layer.
- Supported ranges convert all-in medians to room prices with our own card/room ratio per stay: approximate. The SEG/EW conversions also use the 0.72 + cleaning model.
- SEG and EW are also covered by comp-central today, so rows for the same ids exist twice in `comps.csv` (tagged by source).
