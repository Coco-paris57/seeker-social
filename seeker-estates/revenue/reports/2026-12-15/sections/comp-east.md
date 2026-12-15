# Competitor positioning: EAST batch (D = 2026-12-15)

Batch: P01, P04, P07, P09, P12, P15.
- **P01 and P07 are blocked** (P07 on purpose, policy `intentional_blocks`; P01 is inside its handback block set). Numbers only, nothing proposed.
- **P15** has no listing of ours (reference only). **P09** was handed back on 26 Nov (numbers only).
- **P12**: policy `handbacks.P12` says the last night was 13 Dec. The systems still show P12 as live (a-p12-handback-0412, **day 13**). The Booking.com 7-15 Dec stay checked out today, and Airbnb sells P12 from tonight. **Reyhan edited P12 again on 14 Dec at 18:38Z.** P12 is shown both ways: **handback-aware** (nothing after 13 Dec is ours, so nothing is proposed) and **continuing**.

**Method** (same as 26 Nov-14 Dec; scripts copied from scratchpad `east14/bin` to `east15/bin`; only dates, paths and stay lists changed.)
- **Stays:**
  - Dropped the stays starting 14 Dec.
  - Added the 30-days-out stay **14-16 Jan** (all refs), P04 **15-16 Dec** (asked) and **14-17 Jan**, P12 **14-17 Jan**, and P07 15-16 Dec.
  - Next Fri-Sun is **18-20 Dec**; midweek Tue-Thu is **15-17 Dec** (today's check-in).
- **Comp ids:** the same as 12-14 Dec. **No comp was retired or added.** Four comps returned no price on any stay today:
  - P01 1684834789445533643: no price for the **5th day** (since 11 Dec);
  - P01 1316210326145130709: none today (3 stays yesterday);
  - P09 958156921765583815: none today (1 yesterday);
  - P12 29297702: placeholder-like price (about £1,032-1,060/n), still excluded from medians.

  P01 and P09 are numbers only, so their comps are kept for trend. I did no activity check on 1684834789445533643. It is the first retirement candidate if it is still missing tomorrow.
- **Access:** public Airbnb search pages only.
  - 170 wide searches, 0 failures (07:05:51-07:21:52Z).
  - 909 comp/stay checks in a 0.3 km box, 0 errors, 46 hits.
  - **25 P12 rechecks** in a 0.15 km box around our listing (search party 2, 07:05:50-07:06:34Z).
  - Boxes: 2.5 km P04, 1.8 km P09, 1.3 km P01/P12/P15, 1.0 km P07. Search party is 4 for 2BR and 3 for 1BR.
  - **Booking.com: NOT CHECKED** (no bot-check bypass).
- **Price basis:**
  - Airbnb prices are what guests see: the card total divided by nights, after discounts, with cleaning and Airbnb fees **included** (no separate taxes shown). Our Airbnb listings are priced the same way.
  - PriceLabs/Smoobu prices (`prices.csv` 15 Dec; PriceLabs = Smoobu on every night used) are **room only, cleaning excluded**.
  - 15 Dec is not in `prices.csv` (the file starts 16 Dec), so the 15 Dec room price comes from `get_neighbourhood_data` `final_price`: P04 134, P12 199, P01 176, P07 165.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count, 10+ reviews and inside the radius. Our listings and anything over £1,000/n are excluded. P04's 1531... operator units count as one ("op").
- **"Supported"** means comp median x 0.85-1.00. `quality_premium` is -0.15 (the cap) for P04 and P12. The range is converted to a room price using each stay's card/room ratio, so it is approximate.
- **Data written:** `data/snapshots/2026-12-15/comps.csv` was already present (141,430 lines; copied forward by another agent). I appended **3,083 rows** under `flock` on `.comps.csv.lock`. After the append the file has 144,513 lines, and every row has 11 columns. My rows contain no reservation guest data; "adults=" in URLs and "guests(search party)=" are search parameters only.
  - 1,178 `comp-east` rows: every stored comp x stay. NOT RETURNED rows are kept with a blank price.
  - 1,543 `east-refband` rows.
  - 362 `east-ours` rows: Airbnb all-in incl. 1455; PriceLabs room rows incl. P01/P07/P09; 3 AS SOLD rows; 25 P12 RECHECK rows. The past P12 7-15 Dec AS SOLD row was dropped.
- **PriceLabs (read-only, 8 calls, all status 200, strictly one per message):**
  1. `get_user_logs` (listing: P12, P04, P01, P07, P09; 14-15 Dec);
  2. `get_listing_date_overrides` P04;
  3. `get_listing_date_overrides` P12;
  4. `get_neighbourhood_data` detail P12;
  5. `get_neighbourhood_data` detail P04;
  6. `get_neighbourhood_data` detail P07;
  7. `get_neighbourhood_data` detail P01;
  8. `get_listing_prices` reason=true P12 27 Dec.

  Responses are saved in scratchpad `east15/dl/nd_*_detail.json`. Smoobu was not called. I used `reservations.csv` 15 Dec; the batch's reservations are identical to 14 Dec except that a 2025 P12 record aged out.

## What changed since 14 Dec (this batch)
**1. The 14 Dec 18:40Z wave: Reyhan made two more Date Specific Overrides.** Source: `get_user_logs`, Reyhan's account; both match the overrides' `updated_at`. These are the only listing logs for P01/P04/P07/P09/P12 on 14-15 Dec.

| created_at (14 Dec) | Listing | Dates | Change | Room now (14 Dec file) | Evidence today |
|---|---|---|---|---|---|
| 18:38:28Z | P12 | 15-17 Dec | **-5%** (was -4% from 13 Dec; -2% from 10 Dec), min 3 | 199/198/213 (205/203/217) | inside or under the supported range (15-18 Dec: stored -17% to -2%, band -20% to -6%), so **not against the evidence** |
| 18:43:01Z | P04 | **20-21 Dec** | **-5%** (was -3% from 13 Dec), min 3 | 166/166 (163/162; the engine rose more than the DSO cut) | **against the evidence:** 20-24 Dec supported +13% to +35% (n 1-2, thin); 20-23 Dec +6% to +27% |

- The P12 18:40:08Z and P04 18:43:50Z pushes in the dispatcher's wave line up with these saves. P12 `last_refreshed_at` is 14 Dec 18:40:06Z.
- **The brief's "Reyhan's 20-21 Dec -3%" is now -5%.** It is the second cut in two days on nights that every source puts below the market. **Confirm or revert** (a revert is about +5%).
- P04 January overrides are unchanged since 13 Dec:
  - -6% on 4-7 and 10-14 Jan;
  - -5% on 2-3, 8-9 and 15-31 Jan;
  - all min 3.
- Still live and against policy `listing_facts.P04.min_stay_rule` (confirm or revert):
  - **min 2 on 15 Dec** (`updated_at` 8 Dec 17:16:39Z; tonight);
  - **22-23 Dec +2%, min 2** (13 Dec 01:35:50Z).

**2. P12 27 Dec 259 to 276 (reason API, 14 Dec 18:40Z refresh):**
- base 299;
- seasonality -13% to 260;
- **Demand Factor +19% to 310** (STR demand +18%, "High Demand", nhood occ 43%);
- **OBA -15% to 263**;
- DSO +5% (3 Dec) to 276.

`user_price`/`booked_price` read 278; min 2. **The +7% comes from the market demand factor, not from an edit.** OBA still takes 15% off.

**3. P04 13 Jan 138 to 145 (+5%).** The -6% DSO on 13 Jan is unchanged (`updated_at` 13 Dec 16:35:27Z), so the step is engine-side.

**4. Comps: 343 of 393 like-for-like comp/stay prices are within £1 of 14 Dec.** Moves of £10 or more:
- **P01 41905186 reversed yesterday's Christmas rise:**
  - 18-20 Dec 565 to 362;
  - 27-29 Dec 849 to 649;
  - 23-26 Dec 416 to 366;
  - January -£18.
- P04:
  - 985683261536682900: 15-17 / 15-19 Dec 270 to 300;
  - 1577633201778145138: +£10 on 12-14 / 13-15 Jan.
- P09 1501211872839579235: +£23-27 over Christmas.
- P15:
  - 1617544963466664181: 13-15 Jan 190 to 170.5;
  - 1034861651385070287: 15-17 Dec 145 to 161.
- **P12: no comp moved by £10 or more.** 1098554019818216597 is still not returned on 18-21 Dec, so that stay's stored median is still n 0.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 15 Dec)
These are market bands, not comps. "Ours" is the PriceLabs room price. Compsets:
- P12: NL 2-3BR (134); summary 2BR 161/204/246/306 (119).
- P04: NL 1-3BR; 2BR 142/172/213/236 (91).
- P01: NL 1-3BR (291); 2BR 215/264/323/415 (146).
- P07: NL 0-2BR (208); 1BR 101/122/143/176 (95).

| Ref | Booked 30/60 vs market (`pl_kpis` 15 Dec) | Ours vs daily market (stay average P25/P50/P75/P90 interpolated); 14 Dec in brackets |
|---|---|---|
| P12 | 33% / 17% vs 35% / 25% (14 Dec 37% / 18%) | 15-18 Dec £203.33: P49 (P49); 18-21 Dec £227.33: P54 (P56); 21-24 Dec £223: P51 (P51); 23-26 Dec £236.67: P53 (P54); 26-28 Dec £265.50: **P64** (P60); 27-28 Dec £276: **P68** (P61); 11-14 Jan £208.67: **P63** (P61); 14-16 Jan £206.50: P59 |
| P04 | 50% / 25% vs 24% / 15% (unchanged) | 15-16 Dec £134: **P33**; 20-24 Dec £172: P53 (P49); 20-22 Dec £166: P51; 22-24 Dec £178: P54; 4-7 Jan £142.33: P44 (P43); 9-12 Jan £139: P38 (P39); 11-14 Jan £142: P41 (P40); 13-16 Jan £142.67: P40 (P40); 14-16 Jan £141.50: P39; 18-21 Jan £138: P38; 25-28 Jan £136.33: P37 (P37) |
| P01 | 100% / 100% vs 33% / 22% (blocked) | 15 Dec £176: <=P25; 15-17 Dec £182: P26 (P28); 18-20 Dec £216: P40 (P45); 14-16 Jan £195.50: P48 |
| P07 | 100% / 100% vs 25% / 17% (blocked) | 15 Dec £165: P66; 15-17 Dec £165: P65 (P66); 18-20 Dec £212: **P80** (P82); 14-16 Jan £192.50: **P85** |

## Priority 1: P12 Mile End
- **Is Airbnb still offering P12? Yes, for the 11th day, and tonight (15 Dec) is the first night after the Booking.com stay.** 17 of 25 rechecks (07:05:50-07:06:34Z) return Airbnb 1414703602412646285 at 4.27 (15) as bookable:

  | Stay | Today | 14 Dec |
  |---|---|---|
  | **15-18 Dec** (check-in tonight) | **£669** from £760 | £629 from £713 |
  | **18-21 Dec** | **£672** | £681 |
  | **21-24 Dec** | **£662** | £662 |
  | **23-26 Dec** | **£694** from £789 | £695 |
  | 24-27 Dec | £717 | £720 |
  | **26-28 Dec** | **£532** | £519 |
  | 15-20 Dec | £1,065 from £1,226 | £990 |
  | 17-20 Dec | £670 | £678 |
  | 19-22 Dec | £668 | £674 |
  | 6-9 Jan | £646 from £734 | £642 |
  | 8-11 Jan | £641 | £640 |
  | 10-13 Jan | £628 | £656 |
  | **11-14 Jan** | **£658** | £675 |
  | 12-15 Jan | £683 | £699 |
  | 13-16 Jan | £714 | £702 |
  | 14-17 Jan (new) | £712 | n/a |
  | 18-21 Jan | £681 | £685 |

  All 8 misses are explained:
  - **27-28 Dec:** one night against min 2;
  - **27-29 Dec:** 28 Dec is booked (Booking.com 28 Dec-6 Jan);
  - **15-17 and 16-18 Dec**, and **7-9, 11-13, 13-15 and 14-16 Jan:** 2 nights against min 3.

  `reservations.csv` P12 is unchanged; the only difference is a 2025 record that aged out.
- **Why the 15-18 Dec card rose £40 (and the pre-discount total £47) while the room fell £15 (625 to 610): NOT VERIFIED.** 1657 showed the same pattern on its same-day check-in yesterday. Airbnb-side rules may be the cause.
- **Quality:** `quality_premium(4.27, 4.815)` = **-0.15** (cap). Ours is 4.27 from 15 reviews; the comp median is 4.815 from 26.5 (gap -11.5). **Supported: comp median x 0.85-1.00.**
- **`recommend`** (median stored percentile P33):
  - 30 days: **raise +5%** ("in line with market but priced below what quality supports (P33)");
  - 60 days: **fix-listing** ("behind market -8% while already at P33").
- **Handback-aware view:** none of the asked nights is ours, so nothing is proposed.

### Asked stays: price percentile vs like-for-like comps (Airbnb cards 15 Dec)
| Stay | Ours Airbnb all-in £/n (14 Dec) | Room PL = Smoobu (14 Dec) | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room: stored / band | Market pctl (room) | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **15-18 Dec** | **223.00** (£669) (209.67) | 199*/198/213 (205/203/217) | 218.17 (2: 154.33 / 282), **+2.2%, P50** | 209.33 (11), **+6.5%, P64** | 169-199 (-17% to -2%) / 162-191 (-20% to -6%) | P49 | **about -5%** (Reyhan's -5% is the right direction; the card rose anyway) |
| **18-21 Dec** | **224.00** (£672) (227.00) | 231/235/216 (235/238/221) | **none returned (0)** | 332.67 (5), **-32.7%, P0** | n/a / 287-338 (+26% to +49%) | P54 | **at least +15%** (band only, n 5, third day; the band rose from 306.67) |
| **21-24 Dec** | **220.67** (£662) (220.67) | 225/220/224 (unchanged) | 241.67 (2: 176.67 / 306.67), **-8.7%, P50** | 262.00 (11), **-15.8%, P18** | 208-244 (-7% to +10%) / 225-265 (+1% to +19%) | P51 | **about +5%** (the sources overlap at +1% to +10%) |
| **23-26 Dec** | **231.33** (£694) (231.67) | 224/236/250 (223/237/252) | 310.67 (2: 269.67 / 351.67), **-25.5%, P0** | 263.67 (11), **-12.3%, P18** | 270-318 (+14% to +34%) / 229-270 (-3% to +14%) | P53 | **about +10%** (the band's upper half; stored says more) |
| **26-28 Dec** | **266.00** (£532) (259.50) | 255/**276** (255/259) | none returned (0) | 350.50 (3), **-24.1%, P33** | n/a / about 297-350 (+12% to +32%) | **P64** | **about +10%** (band n 3, thin). The 27 Dec +7% (demand factor) goes the right way. |
| **27-28 Dec** (1 night) | not sellable (min 2; 28 Dec booked) | **276** (259) | none returned | 309.50 (4) | n/a | **P68** | 27 Dec only sells inside 26-28 Dec (orphan before the 28 Dec Booking.com check-in) |
| **11-14 Jan** | **219.33** (£658) (225.00) | 205/208/213 (206/206/202; 13 Jan +5%) | 222.5 (6), **-1.4%, P33** | 210.50 (24), **+4.2%, P54** | 180-212 (-14% to +1%) / 170-200 (-18% to -4%) | **P63** | **about -5%** (unchanged) |
| 14-17 Jan (30 days out, min 3) | 237.33 (£712) | 202/211/211 | 230.00 (5), +3.2%, P60 | 232.67 (20), +2.0%, P55 | 171-202 (-18% to -3%) / 173-204 (-17% to -2%) | P59 (14-16 Jan) | about -5% to -10% |
| 16-19 Dec | 214.00 (217.33) | 198/213/231 | 282 (1), -24.1%, P0 | 249.67 (9), -14.3%, P22 | 240-282 / 212-250 (-1% to +17%) | | about +5% |
| 6-9 Jan | 215.33 (214.00) | 217/213/218 | 253.5 (4), -15.1%, P0 | 225.00 (23), -4.3%, P39 | 216-254 (0% to +18%) / | | hold |

`*` 15 Dec room from `get_neighbourhood_data` `final_price` (not in `prices.csv`).

- Stored comps on the asked stays (all-in £/n):
  - 15-18 Dec: 154.33 / 282;
  - 21-24 Dec: 176.67 / 306.67;
  - 23-26 Dec: 269.67 / 351.67;
  - 11-14 Jan: 143 / 185.67 / 220 / 225 / 276.67 / 282.
- **Net (continuing):**
  - Reyhan's 14 Dec -5% on 15-17 Dec stays inside the evidence.
  - 18-21, 21-24, 23-26 and 26-28 Dec are below the comps, by about +15% (band only), +5%, +10% and +10%.
  - 11-16 Jan is high, by about -5% to -10%.
  - The Christmas cut is still OBA -15% (27 Dec reason).
- Sold stay still ahead: Booking.com 28 Dec-6 Jan, £205.90/n room. The 7-15 Dec stay (£189.03/n room) checked out today.

## Priority 2: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) is 4.33 from 12 reviews; the stored comp median is 4.83 from 30 (gap -18). **Supported: -15% to 0% vs the comp median.**
- **Booked next 30/60:** **50% / 25%** vs market 24% / 15%. `recommend` (median stored percentile P0):
  - 30 days: **raise +10%** ("booked +26% vs market but priced at P0: under-priced");
  - 60 days: **raise +10%**.

### Asked stays (Airbnb cards 15 Dec): price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (14 Dec) | Room PL = Smoobu (14 Dec) | Min stay | Stored median (n), vs, pctl | Band op median (n), vs, pctl | Supported room: stored / band | Market pctl |
|---|---|---|---|---|---|---|---|
| **15-16 Dec** (1 night, tonight) | **not sellable on 1657**: min 2 override on 15 Dec, 16 Dec is a booked check-in | 134* | 2 | 261 (2: 222 / 300) | 226 (4) | n/a | **P33** |
| 15-17 Dec | not sellable (16 Dec booked) | 134*/155 | | 222 (3) | 230 (5) | n/a | |
| **20-24 Dec** | **167.25** (£669) (162.75) | **166/166**/177/179 (163/162/169/171); 20-21 Dec DSO **-5%** | 3/3/2/2 | 222 (1), **-24.7%, P0** | 226 (2), **-26.0%, P0** | 194-228 (+13% to +33%) / 198-232 (+15% to +35%) (n 1-2, thin) | P53 |
| 20-23 Dec | 177.33 (£532) (173.33) | 166/166/177 | | 222 (1), -20.1%, P0 | 226 (2), -21.5%, P0 | 181-212 (+6% to +25%) / 184-216 (+8% to +27%) | P51 (20-22 Dec) |
| 21-24 Dec | 180.67 (£542) (175.67) | 166/177/179 | | 222 (1), -18.6%, P0 | 198.17 (4), **-8.8%, P50** | 182-214 (+4% to +23%) / 162-191 (-7% to +10%) | |
| **22-24 Dec (min 2)** | **201.00** (£402 from £450) (195.00) | 177/179 (+2% DSO) (169/171) | **2/2** | 222 (1), -9.5%, P0 | 222 (5), **-9.5%, P40** | 167-197 (-6% to +10%) / same | P54 |
| **4-7 Jan** | **156.33** (£469) (157.00) | 145/142/140 (146/143/141); DSO -6% | 3 | 203.33 (5), -23.1%, P20 | 155.00 (13), **+0.9%, P54** | 157-185 (+11% to +30%) / 120-141 (-16% to -1%) | P44 |
| **9-12 Jan** | **153.67** (£461 from £518) (155.00) | 140/138/139 (141/139/141); DSO -5/-6/-6% | 3 | 212 (6), **-27.5%, P0** | 199.00 (11), **-22.8%, P36** | 163-192 (+17% to +38%) / 153-180 (+10% to +29%) | P38 |
| **11-14 Jan** | **162.67** (£488 from £526) (168.00) | 139/142/**145** (141/144/138); DSO -6% | 3 | 223.33 (5), **-27.2%, P0** | 185.83 (12), **-12.5%, P42** | 166-195 (+17% to +37%) / 138-162 (-3% to +14%) | P41 |
| 12-15 Jan | 169.33 (£508) (174.33) | 142/145/140 | 3 | 220.83 (4), -23.3%, P0 | 175.33 (10), -3.4%, P50 | 158-186 (+11% to +30%) / 125-147 (-12% to +4%) | |
| **13-16 Jan** | **176.00** (£528) (174.33) | **145**/140/143 (138/141/144) | 3 | 221.83 (4), **-20.7%, P0** | 199.33 (11), **-11.7%, P36** | 153-180 (+7% to +26%) / 137-162 (-4% to +13%) | P40 |
| **14-17 Jan (30 days out)** | **175.33** (£526) | 140/143/143 | 3 | 238.67 (2), -26.5%, P0 | 198.00 (9), -11.4%, P44 | 164-193 (+16% to +36%) / 136-160 (-4% to +13%) | P39 (14-16 Jan) |
| 18-21 Jan | 171.67 (£515) (172.00) | 136/137/141 | 3 | 193.33 (4), -11.2%, P50 | 167.33 (11), +2.6%, P55 | / 114-135 (-17% to -3%) | P38 |
| 25-28 Jan | 170.33 (£511) (170.67) | 137/135/137 | 3 | 199 (7), -14.4%, P29 | 197.83 (12), -13.9%, P33 | / 135-158 (-1% to +16%) | P37 |
| 4-11 Jan (7 n, weekly 15% in) | 124.00 (£868 from £1,027) (124.71) | 145/142/140/138/140/140/138 | 3 | 172.43 (5), -28.1%, P20 | 127.57 (11), -2.8%, P45 | / 123-144 (-13% to +3%) | |

`*` 15 Dec room from `get_neighbourhood_data` `final_price`. The 1657 card on 11-14 Jan fell £16 (£504 to £488) while the room rose £3. **Why is NOT VERIFIED.** 1455 moved the same way on the same stays (see below).

**What the evidence supports (15 Dec):**
- **15-16 Dec:** our room (134) is at market P33 and below every comp (stored 222/300, band op 226). But the night **cannot be sold on 1657**: it is a one-night orphan before the 16 Dec check-in, and the 15 Dec min-2 override blocks it. 1455 does not return it either. No price action helps tonight. **Min 2 on 15 Dec: confirm or revert (day 7; it lapses after tonight).**
- **20-24 Dec: about +10% (thin, n 1-4).** 20-23 and 20-24 Dec point to +6% to +35% (stored n 1, band n 2); 21-24 Dec band (n 4) points to -7% to +10%. **Reyhan's 20-21 Dec cut deepened from -3% to -5% on 14 Dec 18:43Z and goes the wrong way. Confirm or revert** (a revert is about +5%). 22-23 Dec +2% stays inside the range (-6% to +10%). Its min 2 conflicts with policy: confirm or revert (day 3).
- **January: removing Reyhan's -5/-6% (about +5-6%) is supported on 9-14 Jan, 13-17 Jan and 25-28 Jan.**
  - 9-12 Jan: band +10% to +29%, stored +17% to +38%.
  - 11-14 Jan: band -3% to +14%, stored +17% to +37%.
  - 13-16 Jan: band -4% to +13%, stored +7% to +26%.
  - 14-17 Jan: band -4% to +13%, stored +16% to +36%.
  - 25-28 Jan: band -1% to +16%.

  **Hold on 4-8 Jan, 12-15 Jan and 18-21 Jan, and on the weekly 4-11 Jan.**
  - 4-7 Jan: band -16% to -1% against stored +11% to +30% (split).
  - 12-15 Jan: band -12% to +4%.
  - 18-21 Jan: band -17% to -3%.
  - 4-11 Jan (weekly): band -13% to +3%.

  The 13 Jan +5% engine step (138 to 145) is consistent with this. The market percentile for January stays at P37-P44.
- `recommend` +10% (P0) is consistent with 20-24 Dec and 9-17 Jan.

### Unsynced Airbnb 1455876748739910219 (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 15 Dec (07:05-07:22Z) | Our nights (1657; `reservations.csv` 15 Dec) |
|---|---|---|---|
| **16-20 Dec** | **£764** (191.00), unchanged | **bookable** | **BOOKED (Airbnb 16-20 Dec, made 30 Nov)** |
| **15-19 / 16-19 / 17-20 / 18-20 Dec** | **£817** (was £748) / **£595 / £608 / £451**, unchanged | **bookable** | booked nights 16-19 Dec |
| 15-17 Dec | £462 (was £428) | bookable | 15 Dec open but unsellable on 1657; 16 Dec booked |
| 15-16 Dec | not returned | | |
| **2-4 Jan / 3-5 Jan** | **£452 / £420**, unchanged | **bookable** | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)** |
| any stay with a night 20 Dec-1 Jan | n/a | **not returned (21st day)** | 20-24 Dec open on 1657 (£669) |
| **January:** 4-6 / 4-7 / 5-7 / 5-8 / 6-8 / 6-9 / 7-9 / 7-10 / 8-10 / 8-11 / 9-11 / 9-12 / 10-12 / **11-13** / **11-14** / **12-14** / **12-15** / 13-15 / 13-16 / **14-16 (new)** / **14-17 (new)** / 15-17 / 18-21 / 22-24 / 25-28 Jan; 4-11 Jan | £414 / £562 / £414 / £556 / £409 / £550 / £403 / £543 / £401 / £541 / £400 / £542 / £401 / **£403** (428) / **£573** (598) / **£431** (456) / **£596** (621) / £453 / £617 / **£448** / **£618** / £453 / £616 / £459 / £618; £1,185 | **bookable** | all open on 1657 (min 3) |

- **Is 1455 still selling the booked Dec/Jan nights? Yes (day 46).** 16-20 Dec £764, 18-20 Dec £451 and 2-4 Jan £452 are unchanged. The nights to close on 1455 are **16-19 Dec and 2-3 Jan**. A guest can check in on 1455 tomorrow (16 Dec) on top of the confirmed 1657 stay.
- **January: every night is open and bookable on 1455**, and a booking there would not reach Smoobu.
  - For the **fourth day running**, stays containing 12-13 Jan fell **£25 per stay** overnight (11-13, 11-14, 12-14, 12-15 Jan). 1657 fell £16 on 11-14 Jan the same night.
  - **Whether 1455 follows PriceLabs/Smoobu in any way, or is edited by hand, is NOT VERIFIED.**
- **Price position:** `quality_premium(4.69, 4.83)` = **-0.056**, so 1455 should sit **about 6% below the comp median**. 1455 vs stored:

  | Stay | 1455 £/n | Stored median £/n | Gap |
  |---|---|---|---|
  | 4-7 Jan | 187.33 | 203.33 | -7.9% |
  | 9-12 Jan | 180.67 | 212 | -14.8% |
  | 11-14 Jan | 191.00 | 223.33 | -14.5% |
  | 13-16 Jan | 205.67 | 221.83 | -7.3% |
  | 14-17 Jan | 206.00 | 238.67 | -13.7% |
  | 25-28 Jan | 206.00 | 199 | +3.5% |

  1455 asks 17-20% more than 1657 on the same stays:
  - 4-7 Jan: £562 vs £469 (+19.8%);
  - 11-14 Jan: £573 vs £488 (+17.4%);
  - 13-16 Jan: £617 vs £528 (+16.9%).

  **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich (blocked on purpose; numbers only)
- `prices.csv` 15 Dec, every night `Blocked`:
  - 15 Dec **165** (`final_price`);
  - 16-17 Dec 165/174;
  - 18-19 Dec **209/215** (14 Dec 218/223);
  - 11-16 Jan 185/193/194/195/190/198.

  No P07 PriceLabs log for 14-15 Dec.
- **Like-for-like comps: NOT AVAILABLE** (no stored set). 1BR band within 1.0 km, search party 3:
  - 15-16 Dec: n 3, £194;
  - 15-17 Dec: n 6, £153.50;
  - 18-20 Dec: n 2, £193.75;
  - **14-16 Jan: n 4, £176.50**;
  - 13-15 Jan: n 5, £176.50.
- **PriceLabs market only (labelled):** 15 Dec P66, 15-17 Dec P65, 18-20 Dec **P80**, 14-16 Jan **P85**. Nothing proposed (policy).

## Priority 4: P01 Bowsprit Point (blocked; numbers only)
- **Still `Blocked`.** Room:
  - 15 Dec 176 (`final_price`);
  - 16-17 Dec 188/211;
  - 18/19 Dec **214/218** (14 Dec 222/224);
  - 14-15 Jan 189/202.

  Not returned on Airbnb. No P01 log for 14-15 Dec.
- Comps (10; 1684834789445533643 has not been returned since 11 Dec, and 1316210326145130709 was not returned today):
  - 15-17 Dec: stored £287.50 (n 3), band £274.50 (n 7);
  - 18-20 Dec: stored **£381.25** (n 2; 41905186 fell 565 to 362), band £362 (n 3);
  - 18-21 Dec: stored £367.67 (n 5);
  - **14-16 Jan: stored £239 (n 3), band £268.25 (n 20)**.
- `quality_premium(4.75, 4.825)` = -0.03 (4 reviews), so about -3% vs the median. Market:
  - 15 Dec <=P25;
  - 15-17 Dec P26;
  - 18-20 Dec P40;
  - 14-16 Jan P48.

  Nothing proposed.

## Priority 5: P09 Torrent Lodge (handed back; numbers only)
- Stored medians:
  - 15-17 Dec: £167.50 (n 2; band £157.50, n 4);
  - 18-20 Dec: £168 (n 3; band £168, n 5);
  - **14-16 Jan: £172 (n 2; band £150, n 9)**.

  958156921765583815 was not returned today.
- Room (Blocked): 15-17 Dec 128 (15 Dec)/132; 18-19 Dec 143/144; 14-15 Jan 131/138.
- `quality_premium(5.0, 4.545)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (blocked) | stored 239-381.25 (n 2-5) | n/a; market <=P25-P48 | 4.75 vs 4.825 | 4 vs 32.5 (-28.5) | -0.03 | 100%/100% vs 33%/22% | raise-signal | about -3% vs median (numbers only) |
| P04 (synced 1657) | 15-16 Dec not sellable (room 134); 20-24 Dec 167.25; 22-24 Dec 201; 4-7 Jan 156.33; 9-12 Jan 153.67; 11-14 Jan 162.67; 13-16 Jan 176; 14-17 Jan 175.33 | stored 199-238.67 (n 1-7) | **P0 on 20-24 Dec (n 1); P0-P29 in January (stored); band op P33-P54** | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 50%/25% vs 24%/15% | raise +10% (30) / +10% (60) | **-15% to 0% vs median:** 15 Dec unsellable (min 2 orphan); **20-24 Dec about +10%** (Reyhan's 20-21 Dec -5%: confirm or revert); 22-23 Dec hold; **January: remove Reyhan's -5/-6% on 9-17 Jan and 25-28 Jan (about +5-6%)**; hold 4-8, 12-15 and 18-21 Jan |
| P04 unsynced 1455 | 169-231 on 15 Dec-28 Jan (169 = 7-night 4-11 Jan), incl. booked 16-20 Dec 191 and 2-4 Jan 226 | | -15% to +4% vs stored (January) | 4.69 | 26 | -0.056 | | | about -6% vs median; **close 16-19 Dec and 2-3 Jan now**; January is open: map, close or unlist |
| P07 | blocked on purpose; room 15 Dec 165 | comps NOT AVAILABLE; 1BR band £153.50-194 | market P65-P85 (PriceLabs) | n/a | n/a | n/a | 100%/100% (blocked) | n/a | nothing proposed (policy) |
| P09 | handed back | 167.50-200.50 (n 1-3) | n/a | 5.0 vs 4.545 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 34%/22% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable (day 11), incl. tonight**: 15-18 Dec 223; 18-21 Dec 224; 21-24 Dec 220.67; 23-26 Dec 231.33; 26-28 Dec 266; 11-14 Jan 219.33; 14-17 Jan 237.33 | stored 218.17-310.67 (n 0-6); band 209.33-350.50 (n 3-24) | stored P0-P60; band P0-P64 | 4.27 vs 4.815 | 15 vs 26.5 (-11.5) | -0.15 | 33%/17% vs 35%/25% | **raise +5%** (30) / **fix-listing** (60) | **Handback-aware: nothing after 13 Dec is ours. Continuing: 15-18 Dec about -5% (Reyhan's -5% in place); 18-21 Dec at least +15%; 21-24 Dec about +5%; 23-26 Dec about +10%; 26-28 Dec about +10%; 27-28 Dec not sellable alone; 11-14 Jan about -5%; 14-17 Jan about -5 to -10%** |
| P15 | no listing of ours | 15-17 Dec £141.25 (n 2); 13-15 Jan £169 (n 6); 14-16 Jan £174.25 (n 6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 15 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | Still unconfirmed (**day 13**). The Booking.com 7-15 Dec stay checked out today. **Airbnb sells P12 from tonight** (17 of 25 rechecks bookable; all 8 misses explained). **Reyhan edited P12 again on 14 Dec 18:38Z** (15-17 Dec -5%). For Corentin: confirm handback or continuing. If continuing, the price evidence does not object to 15-17 Dec -5%. 18-28 Dec is below every comp source. |
| P12 Christmas gap | OBA -15% (27 Dec reason). 18-21, 23-26 and 26-28 Dec are below the comps (about +15%, +10% and +10%). The 27 Dec +7% came from the demand factor. |
| **t-p04-doublebook** | **Not fixed (day 46).** 1455 still sells the booked 16-20 Dec (£764; check-in tomorrow), 18-20 Dec (£451) and 2-4 Jan (£452). It is closed 20 Dec-1 Jan (day 21) and open across January (new 14-16 Jan £448, 14-17 Jan £618). |
| **a-reyhan / P04** | **New 14 Dec 18:43Z: 20-21 Dec deepened to -5%** (from -3%). Not supported: confirm or revert. 4-7 and 10-14 Jan -6% plus -5% on 2-3, 8-9 and 15-31 Jan are unchanged. Not supported on 9-17 and 25-28 Jan: confirm or revert. Min 2 on 15 Dec (day 7, last night) and 22-23 Dec +2% min 2 (day 3) are against policy min 3: confirm or revert. |
| P04 January | 13 Jan +5% engine step landed. Market P37-P44. 1657 and 1455 cards fell £16 and £25 on 11-14 Jan with no matching room move (NOT VERIFIED). |
| Comp sets | Unchanged (no retirements). P01 1684834789445533643 has not been returned for 5 days and is the first retirement candidate. P01 1316210326145130709 and P09 958156921765583815 were not returned today. |
| P01 / P07 / P09 | Blocked / handed back; numbers only. |

## Comp tables
These are Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-15 07:05:51-07:21:52Z.
- "14 Dec x" is the same comp and stay on 14 Dec, shown where the two differ by more than £1.
- `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable).
- The full source for every row is `data/snapshots/2026-12-15/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each with stay, search party, basis, check time and search URL.
- Cancellation policy: NOT CHECKED.
- Differentiators come from listing-page reads on 25 Oct-15 Nov (8483407: 12 Dec).

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 15 Dec-17 Dec | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 27 Dec-29 Dec | 27 Dec-30 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | – | – | – | 205 | – | – | – | – | – | – | – | – | – | – | – | 270 (14 Dec 303.33) | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 299 | 235* | 255 | 275 | 257 (14 Dec 275) | 237 (14 Dec 255) | 242 | 249* | 252* | 257 | 244* | 234 (14 Dec 237) | 299 (14 Dec 305) | 374 (14 Dec 382) | 449 (14 Dec 494) | 679 (14 Dec 719) | 345 (14 Dec 360) | 317 (14 Dec 335) | 367 (14 Dec 417) | 366.33 (14 Dec 416.33) | 379 | 362 (14 Dec 565) | 492 (14 Dec 577) | 367.67 | 402 | 649 (14 Dec 849) | 661 (14 Dec 841) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (175) | none listed | – | 239 | 219* | 217.5 (14 Dec 219) | 216.5 | 215.5 | 234 | 252 (14 Dec 253.5) | 232 (14 Dec 233.5) | 213 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 (earlier read) | 5 | 4.85 (59) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 424 | – | – | 382.67 |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | 274.5 (14 Dec 285.5) | – | – | – | – | 346 | 346 | 346 | 346 | 346 | 346 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 (earlier read) | 4 | 4.45 (20) | Lift/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.84 (19) | Lift | – | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (48) | Lift/patio or balcony/Superhost/Guest fav | 287.5 | – | – | – | – | – | – | – | 375 | – | – | – | – | – | – | – | – | – | 458 | 447.33 | 418.5 | 400.5 | 509 | 406 | 441 | – | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 281 | – | – | – | 281 | – | – | 281 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **287.5** (3) | **239** (3) | **255** (3) | **275** (3) | **257** (3) | **256** (4) | **258.5** (4) | **263.5** (4) | **275** (5) | **266** (4) | **275** (3) | **234** (3) | **287** (2) | **374** (1) | **449** (1) | **679** (1) | **345** (1) | **317** (1) | **412.5** (2) | **366.33** (3) | **398.75** (2) | **381.25** (2) | **500.5** (2) | **367.67** (5) | **421.5** (2) | **649** (1) | **382.67** (3) |
| **Band median (n)** | | | | | 274.5 (7) | 268.25 (20) | 255 (19) | 235.5 (21) | 251 (23) | 226.25 (18) | 237 (19) | 253 (19) | 249 (24) | 237 (25) | 237 (21) | 231.5 (19) | 251 (21) | 281.25 (12) | 325.75 (8) | 534.5 (2) | 303.5 (5) | 317 (3) | 321.75 (6) | 314 (11) | 301.25 (6) | 362 (3) | 390 (5) | 350.17 (10) | 402 (3) | 343.5 (6) | 370 (7) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 15 Dec-17 Dec | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 13 Jan-16 Jan | 15 Dec-16 Dec | 14 Jan-17 Jan | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 21 Dec-23 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 22 Dec-24 Dec | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 18 Jan-21 Jan | 12 Jan-15 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 244.33 | – | 252.33 | – | – | – | – | – | – | – | – | – | 243 | – | 236* | – | – | 236 | – | – | 244.33 | – | 252.33 | 252.33 | 244.33 | 236* | 236 |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | 300 (14 Dec 270) | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225* | 225 | 225 | – | 225 | 225 | – | – | – | – | – | – | 270 | – | 225 | 300 | 225 | 300 (14 Dec 270) | 270 | 270 | 270 | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 202.57 | 225 | 225 | – | 225 | 225 | 225 | 225 | 225 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (30) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | 128.5 | – | 146 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 123 | – | – | – | 132.33 (14 Dec 130.67) | 107.29 | 124 | 126 | – | 127.67 (14 Dec 126.33) | 127.67 (14 Dec 126.33) | – | 135.33 (14 Dec 132.67) | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | 218 | 215 (14 Dec 205) | 225 (14 Dec 215) | 225 | 225 | 239 | 241.5 | 217.5 | 205 | 205 | 205 | – | 215 | 225 | – | – | – | – | – | – | – | – | 218.67 (14 Dec 212) | – | – | – | – | – | – | – | – | – | – | – | – | 203.33 | 223.33 (14 Dec 216.67) | – | 230.5 | 203.33 | 172.43 | 203.33 | 211.67* | – | 227.67* | 234.33* | 232.67 | – | 216.67* (14 Dec 210) |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | 222 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 203 | 207* | 207* | 207 | – | – | – | – | – | 228 | – | 222 | 222 | – | 199 | 222 | – | 222 | 222 | – | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199 | 189.43 | 204.33 | 201.67* | 222 | 199* | 199 | 199 | – | 199* |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.84 (31) | Parking (in name) | – | – | – | 178.5 | 170.5 (14 Dec 178.5) | 170.5 | 179 | 187 | 179 | 170.5 | 170.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 167 | – | – | 161.67 | – | 161.67 | 167.33 | – | 172.67 | 172.67 | 167.33 | 161.67 | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.95 (20) | Free street parking/Superhost | 175.5 (14 Dec 185) | – | – | – | 202 | 202 | 209.5 | 217 | 209.5 | 202 | 202 | 202 | – | 222 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 185.33 | – | – | – | 185.33* | 155 | 185.33 | 190.33 | – | 195.33 | 195.33 | 190.33 | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **176** | not bookable | **175.33** | not bookable | not bookable | not bookable | not bookable | not bookable | **177.33** | **167.25** | **180.67** | not bookable | not bookable | **156.33** | **162.67** | not bookable | not bookable | **170.33** | **124** | **154.67** | **154** | **201** | **154** | **154** | **153.67** | **171.67** | **169.33** |
| 1455876748739910219 (unsynced, ours) | | | | | **231** | **224** | **226.5** | **215.5** | **201.5** | **200.5** | **200** | **200.5** | **201.5** | **204.5** | **207** | **207** | **210** | **226** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **205.67** | not bookable | **206** | **204.25** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **187.33** | **191** | **226.5** | **229.5** | **206** | **169.29** | **185.33** | **183.33** | not bookable | **181** | **180.33** | **180.67** | **205.33** | **198.67** |
| **Comp median (n)** | | | | | **222** (3) | **218** (3) | **215** (3) | **212** (4) | **202** (5) | **202** (5) | **209.5** (5) | **217** (5) | **209.5** (5) | **203** (5) | **205** (5) | **205** (5) | **207** (1) | **218.5** (4) | **225** (2) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **246** (2) | n/a (0) | **221.83** (4) | **261** (2) | **238.67** (2) | **261** (2) | **246** (2) | **270** (1) | **246** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **243** (1) | **203.33** (5) | **223.33** (5) | **212** (2) | **225** (3) | **199** (7) | **172.43** (5) | **194.33** (6) | **201.67** (7) | **222** (1) | **199** (7) | **199** (7) | **212** (6) | **193.33** (4) | **220.83** (4) |
| **Band median (n)** | | | | | 230 (5) | 205.5 (8) | 214 (7) | 199 (9) | 199 (9) | 199 (9) | 206.5 (10) | 199 (9) | 199 (9) | 189.5 (8) | 190.5 (8) | 205 (7) | 207 (1) | 159 (7) | 200.5 (4) | n/a (0) | 194.5 (2) | 242.5 (1) | 189 (5) | 187.33 (3) | 226 (2) | 246 (2) | 213.25 (2) | 199.33 (11) | 226 (4) | 198 (9) | 222 (5) | 237.5 (3) | 196 (4) | 240 (3) | 228.5 (2) | 226 (2) | 226 (2) | 198.17 (4) | 198.75 (4) | 197.83 (4) | 155 (13) | 185.83 (12) | 199 (7) | 195 (10) | 197.83 (12) | 127.57 (11) | 161.17 (14) | 167.33 (11) | 222 (5) | 158.67 (12) | 167.33 (13) | 199 (11) | 167.33 (11) | 175.33 (10) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-20.7%) | – | P0 (-26.5%) | – | – | – | – | – | P0 (-20.1%) | P0 (-24.7%) | P0 (-18.6%) | – | – | P20 (-23.1%) | P0 (-27.2%) | – | – | P28 (-14.4%) | P20 (-28.1%) | P17 (-20.4%) | P14 (-23.6%) | P0 (-9.5%) | P14 (-22.6%) | P14 (-22.6%) | P0 (-27.5%) | P50 (-11.2%) | P0 (-23.3%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 15 Dec-17 Dec | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 170 (14 Dec 168) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 165 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | 143.5 | – | – | – | – | – | – | 159.5 | – | – | – | – | – | – | – | – | 172.5 (14 Dec 166.5) | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | – | 200.5 | 200.5 | 200.5 | – | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | – | – | – | 248.5 | 248.5 | – | 244.67 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | – | – | – | – | – | – | – | – | – | – | – | – | 164 (14 Dec 157.5) | – | – | 225 (14 Dec 198.5) | 210 (14 Dec 186) | – | 185 (14 Dec 162) | – | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **167.5** (2) | **172** (2) | **200.5** (1) | **200.5** (1) | n/a (0) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **180** (2) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **164** (1) | n/a (0) | n/a (0) | **236.75** (2) | **210** (3) | n/a (0) | **214.83** (2) | **168** (3) | **168** (3) | n/a (0) |
| **Band median (n)** | | | | | 157.5 (4) | 150 (9) | 169.25 (10) | 189 (9) | 157 (8) | 164 (13) | 139.75 (8) | 179 (11) | 183.5 (8) | 174.5 (7) | 164 (11) | 169.25 (6) | 162.25 (10) | 169.25 (6) | 176.5 (2) | 230.25 (2) | 230.25 (4) | 208 (7) | 108.5 (1) | 165 (6) | 183.25 (8) | 168 (5) | n/a (0) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 15 Dec-17 Dec | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 27 Dec-28 Dec | 27 Dec-29 Dec | 13 Jan-16 Jan | 15 Dec-18 Dec | 15 Dec-20 Dec | 16 Dec-19 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 14 Jan-17 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | – | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | 225 | – | – | – | – | – | – | – | – | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 351.67* | – | – | – | – | – | 283.33 | – | – | – | – | – | 306.67 | 383.33 | – | 290 | 283.33 | 276.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (81) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 151 | 154.33 (14 Dec 157.33) | – | – | – | – | 176.67 (14 Dec 171) | – | – | 158 | – | 143 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.82 (22) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 225* | – | – | – | – | – | – | – | – | 230 | 225 | 220 |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | – | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1032.33* | 1035 | 1035 | 1035 | 1043 | 1035 | 1032.33 | – | – | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 878.78 | 1032.33 | 1032.33 | 1032.33 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | 282 | – | – | 282 | 282 | 282 | 282 | 282* | 282* | 282 | 282 | 282 | – | – | – | – | – | – | – | – | 282 | – | – | – | – | 282 | 282 | – | 282* | – | – | – | – | – | 282 | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); listing page: no air conditioning | – | – | 195.5 | 195.5 | 195.5 | 195.5 | 206 | – | – | – | – | – | – | – | – | – | – | 279.5 | 279.5 | 269.67 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 185.67 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **231.33** | not bookable | not bookable | **266** | not bookable | not bookable | **238** | **223** | **213** | **214** | **224** | **222.67** | **220.67** | **239** | not bookable | **237.33** | **215.33** | **219.33** |
| **Comp median (n)** | | | | | **282** (1) | **237.5** (1) | **216.5** (2) | **237.5** (3) | **237.5** (3) | **237.5** (3) | **237.5** (3) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | **279.5** (1) | **279.5** (1) | **310.67** (2) | **282** (1) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | **225** (5) | **218.17** (2) | n/a (0) | **282** (1) | n/a (0) | n/a (0) | **241.67** (2) | **383.33** (1) | n/a (0) | **230** (5) | **253.5** (4) | **222.5** (6) |
| **Band median (n)** | | | | | 210.5 (9) | 254.5 (13) | 229 (19) | 237.5 (19) | 233.25 (20) | 229 (21) | 238 (21) | 231.5 (13) | 246 (14) | 237.5 (19) | 237.5 (17) | 230 (16) | 238.5 (12) | 267 (12) | 324.75 (10) | 411.5 (6) | 289.75 (8) | 272 (10) | 279.5 (9) | 263.67 (11) | 272 (8) | 361 (4) | 350.5 (3) | 309.5 (4) | 328.25 (4) | 233.17 (20) | 209.33 (11) | 218.8 (5) | 249.67 (9) | 332.67 (5) | 331.67 (4) | 262 (11) | 270.33 (9) | 271.06 (8) | 232.67 (20) | 225 (23) | 210.5 (24) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-25.5%) | – | – | – | – | – | P60 (+5.8%) | P50 (+2.2%) | – | P0 (-24.1%) | – | – | P50 (-8.7%) | P0 (-37.7%) | – | P60 (+3.2%) | P0 (-15.1%) | P33 (-1.4%) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no Airbnb listing id of ours on file); reference band only, 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 15 Dec-16 Dec | 15 Dec-17 Dec | 14 Jan-16 Jan | 13 Jan-15 Jan | 18 Dec-20 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 174.25 (4) | 176.5 (4) | 176.5 (5) | 194 (3) | 153.5 (6) | 176.5 (4) | 176.5 (5) | 193.75 (2) | 176.5 (5) | 176.5 (5) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 15 Dec-17 Dec | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | 205.5 | 170.5 (14 Dec 190) | 170.5* | 170.5* | 170.5 | 183* | 195.5 | 183* | 170.5 | 170.5 | 170.5 | 170.5 | 183 | – | – | – | – | – | – | – | – | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 203.5* (14 Dec 212.5) | 199.67* (14 Dec 212) | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 121.5 (14 Dec 128.5) | 147.5 | 135 | 135 | 135* | 135 | 147.5 | 160 | 147.5* | 135 | 135 | 135 | 135 | 147.5 | 160 | – | – | – | 135 | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | – | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5* | 167.5 | 167.5 | 167.5* | 167.5 | 167.5 | 167.5* | – | – | – | – | 167.5 (14 Dec 170.5) | 167.5 (14 Dec 173.5) | 159.67* (14 Dec 163.67) | 167.5 (14 Dec 173.5) | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | 161 (14 Dec 145) | 181 | 181 | 181* | 181* | 181 | 181 | 181 | 181 | 181 | 181 | 181 | 181 | 181 | – | – | – | 145 | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off/Superhost | – | 124 | 122.5 | 122.5 | 122.5* | 124 | 125.5 | 125.5 | 124 | 122.5 | 122.5 | 122.5 | 149 | 175.5 | – | – | – | – | – | – | – | – | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 | 4 | 4.64 (14) | Lift | – | 195 | 190 | 190 | 190 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **141.25** (2) | **174.25** (6) | **169** (6) | **169** (6) | **169** (6) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | n/a (0) | **156.25** (2) | **167.5** (3) | **179.67** (2) | **167.5** (1) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 143.25 (6) | 174.25 (10) | 167.5 (11) | 129 (7) | 129 (5) | 151.25 (10) | 142.75 (8) | 163.75 (12) | 145 (9) | 138.5 (10) | 143 (12) | 139.5 (10) | 144 (9) | 175.25 (8) | 160 (3) | n/a (0) | 177.5 (3) | 156.25 (6) | 153.5 (6) | 138 (3) | 150 (3) | 150 (1) | 177.5 (3) |

Data gaps:
- Booking.com: NOT CHECKED (not loaded; no bot-check bypass). Comp prices are Airbnb only.
- Christmas stored medians are thin:
  - P04: n 0-1 on 20-26 Dec (band op n 2-5);
  - P12: n 0-2 on 18-28 Dec (bands n 3-11).

  P12 18-21 Dec and 26-28 Dec rest on the band only (n 5 and n 3). P04 20-24 Dec rests on n 1-4.
- P12 `recommend` uses the median stored percentile across bookable stays (P33), which the thin Christmas stays dominate.
- P12 29297702 shows a placeholder-like price and is excluded from the medians.
- P01 1684834789445533643: not returned for 5 days. No activity check was run, so it is not retired yet.
- Card moves without a matching room move are NOT VERIFIED (Airbnb-side rules? hand edits on 1455?):
  - P12 15-18 Dec +£40 (room -£15);
  - 1657 11-14 Jan -£16 (room +£3);
  - 1455 -£25 on stays with 12-13 Jan (4th day).
- 15 Dec room prices for P01/P04/P07/P12 come from PriceLabs `final_price` (`prices.csv` starts 16 Dec).
- Cancellation policies of comps: NOT CHECKED. On AS SOLD rows the Airbnb guest fee is not added (a host-only fee is assumed, NOT VERIFIED).
- Process: all 8 PriceLabs calls today were made one per message (no parallel calls). No write tools were used.
