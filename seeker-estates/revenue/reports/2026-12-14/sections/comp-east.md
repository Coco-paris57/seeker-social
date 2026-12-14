# Competitor positioning: EAST batch (D = 2026-12-14)

Batch: P01, P04, P07, P09, P12, P15.
- **P01 and P07 are blocked** (P07 on purpose, policy `intentional_blocks`; P01 is inside its handback block set, last night 20 Dec). Numbers only, nothing proposed.
- **P15** has no listing of ours (reference only). **P09** was handed back on 26 Nov (numbers only).
- **P12**: policy `handbacks.P12` says the last night was 13 Dec and "blocked 14 Dec 2026 to 21 Oct 2027". That is not what the systems show (a-p12-handback-0412, **day 12**). Airbnb still sells P12 from 15 Dec. Booking.com 28 Dec-6 Jan is confirmed. **Reyhan edited P12 prices again on 13 Dec at 16:30Z.** Shown both ways: **handback-aware** (nothing after 13 Dec is ours, nothing proposed) and **continuing**.

**Method** (same as 26 Nov-13 Dec; scripts copied from scratchpad `east13/bin` to `east14/bin`; only dates, paths and stay lists changed.)
- **Stays:** dropped the stays that start 13 Dec (past). Added today's check-in **14-16 Dec** (P07 also 14-15 Dec) and the 30-days-out stay **13-15 Jan**. Also added for P04 **13-16 Jan** (min 3), and for P12 **27-28 Dec, 27-29 Dec, 13-16 Jan**. Next Fri-Sun is **18-20 Dec** and midweek Tue-Thu is **15-17 Dec**. Trend stays are kept.
- **Comp ids:** the same as 12 and 13 Dec. **No comp was retired or added today.** P12 29297702 still shows a placeholder-like price (about £1,032-1,060/n) and stays out of the medians. P12 1077363497194834681 is again not returned on any December stay. It is bookable in January (11-14 Jan £225), so it is kept. P07 has no stored set, so a 1BR reference band within 1.0 km is used instead.
- **Access:** public Airbnb search pages only. **168 wide searches, 0 failures. 892 comp/stay checks in a 0.3 km box, 0 errors, 36 hits.** All ran 07:06:23-07:26:03Z. **21 P12 rechecks** ran in a 0.15 km box around our listing (search party 2, 07:06:19-07:06:54Z). Boxes: 2.5 km P04, 1.8 km P09, 1.3 km P01/P12/P15, 1.0 km P07. Search party is 4 for 2BR and 3 for 1BR. **Booking.com: NOT CHECKED** (no bot-check bypass).
- **Price basis is what guests see:** the Airbnb card total divided by nights, after discounts. Cleaning and Airbnb fees are **included**; no separate taxes are shown. Our listings are priced the same way. PriceLabs/Smoobu prices (`prices.csv` 14 Dec; PriceLabs = Smoobu on every night used here) are **room only, cleaning excluded**. 14 Dec is not in `prices.csv` (the file starts 15 Dec), so the 14 Dec room price comes from `get_neighbourhood_data` `final_price` (P04 156, P12 214, P01 185, P07 165).
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count, 10+ reviews and inside the radius. Our listings and anything over £1,000/n are excluded. P04's 1531... operator units count as one ("op").
- **"Supported"** = comp median x 0.85-1.00 (`quality_premium` = -0.15, the cap, for P04 and P12). It is converted to a room price using each stay's card/room ratio, so it is approximate.
- **Data written:** `data/snapshots/2026-12-14/comps.csv` was already present (132,429 lines; copied forward by another agent). I appended **3,092 rows** under `flock` on `.comps.csv.lock`:
  - 1,164 `comp-east` rows (every stored comp x stay; NOT RETURNED rows are kept with a blank price);
  - 1,574 `east-refband` rows;
  - 354 `east-ours` rows (Airbnb all-in incl. 1455; PriceLabs room rows incl. P01/P07/P09; 4 AS SOLD rows; 21 P12 RECHECK rows).

  After the append the file has 135,521 lines, and every row has 11 columns. "adults=" in URLs and "guests(search party)=" in sources are search parameters only; no reservation guest data is stored.
- **PriceLabs (read-only, 8 calls, all status 200, strictly one per message; no parallel calls today):**
  1. `get_user_logs` (listing; P12, P04, P01, P07, P09; 12-14 Dec);
  2. `get_listing_date_overrides` P04;
  3. `get_listing_date_overrides` P12;
  4. `get_neighbourhood_data` detail P12;
  5. `get_neighbourhood_data` detail P04;
  6. `get_listing_prices` reason=true P04 11 Jan;
  7. `get_listing_prices` reason=true P12 18 Dec;
  8. `get_neighbourhood_data` detail P07, then P01 (one each, in separate messages).

  Responses are saved in scratchpad `east14/dl/nd_*_detail.json`. Smoobu was not called (I used `reservations.csv` 14 Dec; the batch's reservations are identical to 13 Dec).

## What changed since 13 Dec (this batch)
**1. Reyhan made six new Date Specific Overrides in the 13 Dec daytime push wave** (`get_user_logs`, account reyhan@; the overrides' `updated_at` values match). None moved a price by 5% or more, so the dispatcher's ">=5%" screen missed them.

| created_at (13 Dec) | Listing | Dates | Change | Room now vs 13 Dec file | Evidence today |
|---|---|---|---|---|---|
| 16:30:10Z | P12 | 15-17 Dec | **-4%** (was -2% from 10 Dec), min 3 | 205/203/217 (209/207/221) | inside the supported range (15-18 Dec -12% to +4%) |
| 16:30:21Z | P12 | 21-23 Dec | **price override removed**, min 3 kept | 225/220/223 (230/225/228), about -2% | inside the range (21-24 Dec -10% to +5%) |
| 16:34:59Z | P04 | 13 Dec | -3%, min 3 | past | n/a |
| 16:35:08Z | P04 | **20-21 Dec** | **-3%**, min 3 | 163/162 (168/167) | **against the evidence:** 20-23 Dec supported +11% to +30% (n 1-2, thin) |
| 16:35:18Z | P04 | **4-7 Jan** | **-6%** (replaces Reyhan's -5%), min 3 | 146/143/141/139 (147/144/143/140) | split sources: hold |
| 16:35:27Z | P04 | **10-14 Jan** | **-6%** (replaces -5%), min 3 | 139/141/144/138/141 (140/142/145/140/143) | **against the evidence:** 9-12 Jan supported +8% to +27%, 11-14 Jan 0% to +17% |

The 16:30-16:35Z P12/P04 pushes in the dispatcher's wave line up with these saves (P12 `last_refreshed_at` 13 Dec 16:30:50Z, P04 16:35:43Z). There are no logs for P01/P07/P09. **Reyhan's January cut on P04 is not just still on: it was deepened to -6% on 4-7 and 10-14 Jan, and -5% remains on 2-3, 8-9 and 15-31 Jan.** That is the opposite of yesterday's proposal (remove it from 9 Jan). Per the brief, this goes to Corentin as **confirm or revert**. Two older P04 overrides are also still live:
- min 2 on 14-15 Dec (`updated_at` 8 Dec 17:16:39Z; tonight is in it);
- 22-23 Dec +2%, min 2 (13 Dec 01:35:50Z).

Both conflict with policy `listing_facts.P04.min_stay_rule` (confirm or revert).

**2. Why the prices are what they are (reason API, 13 Dec 16:30-16:35Z refresh):**
- **P04 11 Jan £141:** base 200, seasonality -12% to 175, demand -5% to 166, **OBA -10% to 150**, **DSO -6% (Reyhan) to 141**. `user_price`/`booked_price` read 142. Min stay 3 (listing override). `optimal_price` 121. Market occupancy for the night is 6.4% ("Low Demand").
- **P12 18 Dec £235:** base 299, seasonality -8% to 274, demand +3% to 282, **OBA -15% to 240**, DSO -2% (Reyhan, 10 Dec) to 235. `optimal_price` 228. Market occupancy 43%.

**3. Comps: 318 of 389 like-for-like comp/stay prices are within £1 of 13 Dec.** Moves of £10 or more:
- **P12 1098554019818216597: -£40 to -£69/n on 21-24 Dec and January** (21-24 Dec 346.67 to 306.67; 6-9 Jan 352.67 to 283.33; 11-14 Jan 346.67 to 276.67). It is +£13 on 23-26 Dec (351.67) and **not returned on 18-21 Dec** (313.33 yesterday), so the P12 18-21 Dec stored median is now n 0.
- P04:
  - 985683261536682900: 14-16 / 14-17 Dec 270 to 300;
  - 1577633201778145138: 14-16 Dec 175 to 158, and +£10 on 11-13 / 12-14 Jan;
  - 1601606251010507286: -£11 to -£13 on 14-17 Dec;
  - 1733027244747346716: 15-17 Dec 125 to 98.
- P01:
  - 41905186 is **up again** on Christmas (18-20 Dec 407 to 565; 23-25 Dec 362 to 417; 26-28 Dec 532 to 577; 27-29 Dec 794 to 849);
  - 1439222085860877494 is down £23-110 (15-17 Dec 397.5 to 287.5).
- P15: 1617544963466664181 12-14 Jan 190 to 170.5.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 14 Dec)
These are market bands, not comps. "Ours" is the PriceLabs room price (`prices.csv` 14 Dec; the 14 Dec price itself is from `final_price`). Compsets: P12 NL 2-3BR (134); P04 NL 1-3BR (183); P01 NL 1-3BR (287); P07 NL 0-2BR (208). Percentiles are interpolated from the stay-average daily P25/P50/P75/P90.

| Ref | Summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 14 Dec) | Ours vs daily market (stay average); 13 Dec in brackets |
|---|---|---|---|
| P12 | 2BR 161/204/244/304 (119) | 37% / 18% vs 36% / 25% (13 Dec 37% / 18%) | 15-18 Dec £208.33: P49 (P51); 18-21 Dec £231.33: P56 (P56); 21-24 Dec £222.67: P51 (P53); 23-26 Dec £237.33: P54 (P54); 26-28 Dec £257: P60; 27-28 Dec £259: P61; 11-14 Jan £204.67: P61 (P61); 13-16 Jan £204.33: P59 |
| P04 | (1-3BR set) | 50% / 25% vs 24% / 16% (13 Dec 50% / 25%) | 14-16 Dec £155: P47 (P46); 20-24 Dec £166.25: **P49** (P50); 20-22 Dec £162.50: P49; 22-24 Dec £170: P50; 4-7 Jan £143.33: **P43** (P46); 9-12 Jan £140.33: **P39** (P42); 11-14 Jan £141: **P40** (P43); 13-16 Jan £141: P40; 18-21 Jan £138.33: P39; 25-28 Jan £137: P37 (P38) |
| P01 | 2BR (1-3BR set) | 100% / 100% vs 34% / 22% (blocked) | 14 Dec £185: P28; 15-17 Dec £186.50: P28 (P30); 18-20 Dec £223: P45 (P48); 13-15 Jan £192: P48 |
| P07 | 1BR (0-2BR set) | 100% / 100% vs 26% / 17% (blocked) | 14 Dec £165: P68 (13 Dec P76); 15-17 Dec £169: P66 (P72); 18-20 Dec £220.50: **P82** (P84); 11-13 Jan £186.50: P83 (P84); 13-15 Jan £193: **P85** |

## Priority 1: P12 Mile End
- **Is Airbnb still offering P12 from 15 Dec? Yes, for the tenth day.** 16 of 21 rechecks (07:06:19-07:06:54Z) return Airbnb 1414703602412646285 at 4.27 (15) as bookable:

  | Stay | Today | 13 Dec |
  |---|---|---|
  | **15-18 Dec** | **£629** from £713 | £638 |
  | **18-21 Dec** | **£681** | £681 |
  | **21-24 Dec** | **£662** from £752 | £673 |
  | **23-26 Dec** | **£695** from £791 | £699 |
  | 24-27 Dec | £720 | £720 |
  | **26-28 Dec** | **£519** | £519 |
  | 15-20 Dec | £990 | £1,000 |
  | 16-19 Dec | £652 | n/a |
  | 17-20 Dec | £678 | £681 |
  | 19-22 Dec | £674 | £678 |
  | 6-9 Jan | £642 | £642 |
  | 8-11 Jan | £640 | £640 |
  | 10-13 Jan | **£656** | £683 |
  | **11-14 Jan** | **£675** | £703 |
  | 12-15 Jan | £699 | £699 |
  | **13-16 Jan** | **£702** (new) | n/a |
  | 18-21 Jan | £685 | £685 |

  All five misses are explained:
  - **27-28 Dec:** one night against min 2;
  - **27-29 Dec:** 28 Dec is booked (Booking.com 28 Dec-6 Jan);
  - 7-9, 11-13 and 13-15 Jan: 2 nights against min 3.

  `reservations.csv` P12 is unchanged.
- **Why 11-14 Jan fell £28 on the card while the room price did not move (206/206/202 both days): NOT VERIFIED** (Airbnb-side rules on the listing?).
- **Quality:** `quality_premium(4.27, 4.815)` = **-0.15** (cap). Ours is 4.27 from 15 reviews; the comp median is 4.815 from 26.5 (gap -11.5). **Supported: comp median x 0.85-1.00.**
- **`recommend`:**
  - 30 days: **raise +5%** ("in line with market but priced below what quality supports (P25)");
  - 60 days: **fix-listing** ("behind market -7% while already at P25").

  The P25 median is pulled down by the thin Christmas stays; the stay table below is the real guide.
- **Handback-aware view:** none of the asked nights is ours, so nothing is proposed.

### Asked stays: price percentile vs like-for-like comps (Airbnb cards 14 Dec)
| Stay | Ours Airbnb all-in £/n (13 Dec) | Room PL = Smoobu (13 Dec) | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room: stored / band | Market pctl (room) | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **15-18 Dec** | **209.67** (£629 from £713) (212.67) | 205/203/217 (209/207/221) | 219.67 (2: 157.33 / 282), **-4.6%, P50** | 217.33 (14), **-3.5%, P43** | 186-219 (-11% to +5%) / 184-216 (-12% to +4%) | P49 | **hold** (Reyhan's -4% is inside the range) |
| **18-21 Dec** | **227.00** (£681) (227.00) | 235/238/221 (unchanged) | **none returned (0)** (13 Dec 313.33, n 1) | 306.67 (5), **-26.0%, P0** | n/a / 266-313 (+15% to +35%) | P56 | **about +15%** (band only, n 5, all of them at or above £249.67; second day) |
| **21-24 Dec** | **220.67** (£662 from £752) (224.33) | 225/220/223 (230/225/228) | 238.84 (2: 171 / 306.67), **-7.6%, P50** | 232.67 (9), **-5.2%, P22** | 204-240 (-8% to +8%) / 200-235 (-10% to +5%) | P51 | **hold to +5%** (removing Reyhan's 21-23 Dec override was neutral) |
| **23-26 Dec** | **231.67** (£695 from £791) (233.00) | 223/237/252 (228/237/252) | 310.67 (2: 269.67 / 351.67), **-25.4%, P0** | 268.34 (12), **-13.7%, P17** | 271-318 (+14% to +34%) / 234-275 (-2% to +16%) | P54 | **about +10% to +15%** (the sources overlap at +14% to +16%) |
| **26-28 Dec** | **259.50** (£519) (259.50) | 255/259 (unchanged) | none returned (0) | 314.25 (6), **-17.4%, P33** | n/a / 265-311 (+3% to +21%) | P60 | **about +5% to +10%** (band only, n 6) |
| **27-28 Dec** (1 night) | not sellable (min 2; 28 Dec booked) | 259 | none returned | 309.50 (4) | n/a | P61 | 27 Dec only sells inside 26-28 Dec (orphan before the 28 Dec Booking.com check-in) |
| **11-14 Jan** | **225.00** (£675) (234.33) | 206/206/202 (unchanged) | 222.5 (6), **+1.1%, P50** | 220.00 (25), **+2.3%, P60** | 172-202 (-16% to -1%) / 170-200 (-17% to -2%) | P61 | **about -5%** (was -8%; the card fell £28, the room did not move) |
| 13-16 Jan (30 days out, min 3) | 234.00 (£702) | 202/201/210 | 225.00 (5), +4.0%, P60 | 228.00 (19), +2.6%, P58 | 167-197 (-18% to -4%) / 169-199 (-17% to -3%) | P59 | about -5% to -10% |
| 16-19 Dec | 217.33 | 203/217/235 | 282 (1), -22.9%, P0 | 249.67 (9), -13.0%, P11 | / 213-251 (-2% to +15%) | | about +5% |
| 6-9 Jan | 214.00 (214.00) | 216/211/216 | 253.5 (4), -15.6%, P0 | 225.00 (21), -4.9%, P38 | / 192-225 (-11% to +5%) | | hold |

- Stored comps on the asked stays (all-in £/n):
  - 15-18 Dec: 157.33 / 282;
  - 21-24 Dec: 171 / 306.67;
  - 23-26 Dec: 269.67 (8483407) / 351.67;
  - 11-14 Jan: 143 / 185.67 / 220 / 225 / 276.67 / 282.
- **Net (continuing):**
  - Reyhan's 13 Dec P12 edits (15-17 Dec -4%, 21-23 Dec override removed) stay inside the supported range, so no conflict on price.
  - 18-21, 23-26 and 26-27 Dec are still below every comp source, by about +15%, +10-15% and +5-10% (unchanged from 13 Dec).
  - January 11-16 is high, by about -5% to -10%.
  - **The cutting is done by the occupancy-based adjustment (OBA -15% on 18 Dec).**
- Sold stays are unchanged: Booking.com 7-15 Dec £189.03/n room and 28 Dec-6 Jan £205.90/n.

## Priority 2: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) is 4.33 from 12 reviews; the stored comp median is 4.83 from 30 (gap -18). **Supported: -15% to 0% vs the comp median.**
- **Booked next 30/60:** **50% / 25%** vs market 24% / 16%. `recommend`:
  - 30 days: **raise +10%** ("booked +26% vs market but priced at P14: under-priced");
  - 60 days: **raise +5%**.

### Asked stays (Airbnb cards 14 Dec): price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (13 Dec) | Room PL = Smoobu (13 Dec) | Min stay | Stored median (n), vs, pctl | Band op median (n), vs, pctl | Supported room: stored / band | Market pctl |
|---|---|---|---|---|---|---|---|
| **14-16 Dec** (check-in today) | **196.50** (£393 from £439) (183.50) | 156*/154 (156/154) | 2/2 | 178 (3: 158 / 178 / 300), **+10.4%, P67** | 230 (5), **-14.6%, P40** | 119-140 (-23% to -10%) / 154-181 (-1% to +17%) | P47 |
| **20-24 Dec** | **162.75** (£651 from £741) (164.75) | **163/162**/169/171 (168/167/169/171) | 3/3/2/2 | 222 (1), **-26.7%, P0** | 226 (2), -28.0%, P0 | 193-227 (+16% to +36%) / 196-231 (+18% to +39%) (n 1-2, thin) | P49 |
| 20-23 Dec | 173.33 (£520) (176.00) | 163/162/169 | | 222 (1), -21.9%, P0 | 226 (2), -23.3%, P0 | +11% to +30% | P49 (20-22 Dec) |
| 21-24 Dec | 175.67 (£527) (176.67) | 162/169/171 | | 222 (1), -20.9%, P0 | 199.17 (4), -11.8%, P25 | +7% to +26% / 161-190 (-4% to +13%) | |
| **22-24 Dec (min 2)** | **195.00** (£390 from £435) (195.00) | 169/171 (+2% DSO) | **2/2** | 222 (1), -12.2%, P0 | 206.5 (4), **-5.6%, P50** | 165-194 (-3% to +14%) / 153-180 (-10% to +6%) | P50 |
| **4-7 Jan** | **157.00** (£471 from £529) (158.00) | **146/143/141** (147/144/143); DSO -6% | 3 | 203.33 (5), -22.8%, P20 | 175.83 (12), **-10.7%, P50** | 158-186 (+10% to +30%) / 136-161 (-5% to +12%) | P43 |
| 6-9 Jan | 155.00 (£465) (155.67) | 141/139/141 | 3 | 201.67 (7), -23.1%, P14 | 167.33 (13), -7.4%, P46 | +10% to +30% / 129-151 (-8% to +8%) | |
| **9-12 Jan** | **155.00** (£465 from £521) (161.67) | 141/139/141 (141/140/142); DSO -5/-6/-6% | 3 | 212 (6), **-26.9%, P0** | 196.67 (11), **-21.2%, P27** | 163-192 (+16% to +37%) / 151-178 (+8% to +27%) | P39 |
| **11-14 Jan** | **168.00** (£504) (175.67) | 141/144/138 (142/145/140); DSO -6% | 3 | 216.67 (5), **-22.5%, P20** | 196.67 (13), **-14.6%, P38** | 155-182 (+10% to +29%) / 140-165 (0% to +17%) | P40 |
| 12-15 Jan | 174.33 (£523) (176.00) | 144/138/141 | 3 | 217.5 (4), -19.8%, P0 | 175.83 (12), -0.9%, P50 | +7% to +25% / 121-142 (-14% to +1%) | |
| **13-16 Jan (30 days out)** | **174.33** (£523) | 138/141/144 | 3 | 218.5 (4), **-20.2%, P0** | 199 (11), **-12.4%, P36** | 150-177 (+7% to +25%) / 137-161 (-3% to +14%) | P40 |
| 18-21 Jan | 172.00 (£516) (172.00) | 136/138/141 | 3 | 199 (5), -13.6%, P40 | 172.83 (10), -0.5%, P50 | / 118-139 (-15% to 0%) | P39 |
| 25-28 Jan | 170.67 (£512) (170.67) | 138/136/137 | 3 | 199 (7), -14.2%, P29 | 196.67 (13), -13.2%, P38 | / 134-158 (-2% to +15%) | P37 |
| 4-11 Jan (7 n, weekly 15% in) | 124.71 (£873 from £1,033) (125.43) | 146/143/141/139/141/141/139 | 3 | 172.43 (5), -27.7%, P20 | 138.14 (14), -9.7%, P29 | / 133-157 (-6% to +11%) | |

`*` 14 Dec room from `get_neighbourhood_data` `final_price` (it is not in `prices.csv`). **The 1657 card for 14-16 Dec rose £26 (£367 to £393) while the room price did not move. NOT VERIFIED why** (yesterday 13-16 Dec did the same; it may be Airbnb-side rules on 1657). 20-21 Dec on the card fell £8 (-3% DSO).

**What the evidence supports (14 Dec):**
- **14-16 Dec: hold.** The sources split: stored n 3 says -23% to -10%, the band says -1% to +17%. Yesterday's "+12% on 14-15 Dec" was overtaken by the card itself rising to £393. Tonight is same-day. **Min stay 2 on 14-15 Dec is still live against policy: confirm or revert (day 6).**
- **20-24 Dec: about +10% (thin, n 1-4).** 20-23 / 20-24 Dec point to +11% to +39% (stored n 1, band n 2); 21-24 Dec band (n 4) points to -4% to +13%. **Reyhan's new 20-21 Dec -3% goes the wrong way. Confirm or revert** (a revert is about +3%). 22-23 Dec +2% stays inside the range (band -10% to +6%). The min stay 2 part conflicts with policy: confirm or revert (day 2).
- **January: removing Reyhan's -5/-6% (about +5-6%) is supported on 9-14 Jan, on 13-16 Jan and on 25-28 Jan. Not on 4-8 Jan, 12-15 Jan or 18-21 Jan (hold).**
  - 9-12 Jan: band +8% to +27%, stored +16% to +37%.
  - 11-14 Jan: band 0% to +17%, stored +10% to +29%.
  - 13-16 Jan: band -3% to +14%, stored +7% to +25%.
  - 25-28 Jan: band -2% to +15%.
  - Hold: 4-7 Jan band -5% to +12% against stored +10% to +30% (split); 5-8 Jan band -13% to +2%; 7-10 Jan -12% to +4%; 12-15 Jan -14% to +1%; 18-21 Jan -15% to 0%.

  **Reyhan's 13 Dec deepening to -6% on 10-14 Jan runs against both sources. Confirm or revert.** Yesterday's proposal (remove from 9 Jan) still stands, with holds on 12-15 and 18-21 Jan. The market percentile for January fell to P37-P43 (13 Dec P38-P46).
- `recommend` +10% (P14) is consistent with 20-24 Dec and 9-14 Jan.

### Unsynced Airbnb 1455876748739910219 (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 14 Dec (07:06-07:26Z) | Our nights (1657; `reservations.csv` 14 Dec) |
|---|---|---|---|
| **16-20 Dec** | **£764** (191.00), unchanged | **bookable** | **BOOKED (Airbnb 16-20 Dec, made 30 Nov)** |
| **15-19 / 16-19 / 17-20 / 18-20 Dec** | **£748 / £595 / £608 / £451**, unchanged | **bookable** | booked nights 16-19 Dec |
| 14-16 / 14-17 / 15-17 Dec | **£456** (was £422) / **£629** (was £578) / £428 | bookable | open on 1657 (14-16 £393) |
| **2-4 Jan / 3-5 Jan** | **£452 / £420**, unchanged | **bookable** | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)** |
| any stay with a night 19 Dec-1 Jan | n/a | **not returned (20th day)** | 20-24 Dec open on 1657 (£651) |
| **January:** 4-6 / 4-7 / 5-7 / 5-8 / 6-8 / 6-9 / 7-9 / 7-10 / 8-10 / 8-11 / 9-11 / **9-12** / **10-12** / **11-13** / **11-14** / 12-14 / 12-15 / **13-15 (new)** / **13-16 (new)** / 15-17 / 18-21 / 22-24 / 25-28 Jan; 4-11 Jan | £414 / £562 / £414 / £556 / £409 / £550 / £403 / £543 / £401 / £541 / £400 / **£542** (567) / **£401** (426) / **£428** (453) / **£598** (623) / £456 / £621 / **£453** / **£617** / £453 / £616 / £459 / £618; £1,185 | **bookable** | all open on 1657 (min 3) |

- **Is 1455 still selling the booked Dec/Jan nights? Yes (day 45).** 16-20 Dec £764, 18-20 Dec £451 and 2-4 Jan £452 are unchanged. The nights to close on 1455 are **16-19 Dec and 2-3 Jan**.
- **January: every night is open and bookable on 1455**, and a booking there would not reach Smoobu. For the third day running, stays containing 10-13 Jan fell **£25 per stay** overnight (4 stays). Today's dates match Reyhan's 10-14 Jan -6% on PriceLabs. **Whether 1455 follows PriceLabs/Smoobu in any way, or is edited by hand, is NOT VERIFIED.** 14-16 Dec rose £34 and 14-17 Dec £51 (tonight's check-in), the same pattern as 1657.
- **Price position:** `quality_premium(4.69, 4.83)` = **-0.056**, so 1455 should sit **about 6% below the comp median**. 1455 vs stored:

  | Stay | 1455 £/n | Stored median £/n | Gap |
  |---|---|---|---|
  | 14-16 Dec | 228 | 178 | +28.1% (n 3) |
  | 4-7 Jan | 187.33 | 203.33 | -7.9% |
  | 9-12 Jan | 180.67 | 212 | -14.8% |
  | 11-14 Jan | 199.33 | 216.67 | -8.0% |
  | 13-16 Jan | 205.67 | 218.5 | -5.9% |
  | 25-28 Jan | 206 | 199 | +3.5% |

  1455 asks 16-19% more than 1657 on the same stays:
  - 14-16 Dec: £456 vs £393 (+16.0%);
  - 4-7 Jan: £562 vs £471 (+19.3%);
  - 11-14 Jan: £598 vs £504 (+18.7%);
  - 13-16 Jan: £617 vs £523 (+18.0%).

  **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich (blocked on purpose; numbers only)
- `prices.csv` 14 Dec, every night `Blocked`: 14 Dec **165** (`final_price`; 13 Dec file 170), 15-17 Dec 168/170/181, 18-19 Dec **218/223** (13 Dec 226/236), 11-14 Jan 182/191/193/193. There is no P07 PriceLabs log for 12-14 Dec.
- **Like-for-like comps: NOT AVAILABLE** (no stored set). 1BR band within 1.0 km, search party 3:
  - 14-15 Dec: n 2, £242;
  - 14-16 Dec: n 5, £172;
  - 15-17 Dec: n 5, £139;
  - 18-20 Dec: n 4, £168.50;
  - **13-15 Jan: n 6, £174.25**;
  - 11-13 Jan: n 6, £174.25.
- **PriceLabs market only (labelled):** 14 Dec P68, 15-17 Dec P66, 18-20 Dec **P82**, 11-13 Jan **P83**, 13-15 Jan **P85**. Nothing proposed (policy).

## Priority 4: P01 Bowsprit Point (blocked; numbers only)
- **Still `Blocked`.** Room 14 Dec 185 (`final_price`); 15-17 Dec 180/193/221; 18/19 Dec **222/224** (13 Dec 228/228); 13-14 Jan 194/190. Not returned on Airbnb. There is no P01 log for 12-14 Dec.
- Comps (10):
  - 14-16 Dec: stored £278.75 (n 2), band £258 (n 8);
  - 15-17 Dec: stored £286.50 (n 4);
  - 18-20 Dec: stored **£482.75** (n 2), band £367.75 (n 4);
  - 18-21 Dec: stored £303.33 (n 5);
  - **13-15 Jan: stored £255 (n 3), band £233 (n 21)**.
- `quality_premium(4.75, 4.825)` = -0.03 (4 reviews): about -3% vs the median. Market P28 (14 Dec), P28 (15-17 Dec), P45 (18-20 Dec), P48 (13-15 Jan). Nothing proposed; nights after 20 Dec are after the handback (policy).

## Priority 5: P09 Torrent Lodge (handed back; numbers only)
- Stored medians:
  - 14-16 Dec: £166.50 (n 2);
  - 15-17 Dec: £166.50 (n 2);
  - 18-20 Dec: £168 (n 3);
  - **13-15 Jan: £200.50 (n 1; band £164, n 7)**;
  - 11-13 Jan: £200.50 (n 1; band £181.75, n 10).
- Room (Blocked): 15-17 Dec 128/129; 18-19 Dec 144/148; 13-14 Jan 134/132.
- `quality_premium(5.0, 4.545)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (blocked) | stored 255-482.75 (n 2-5) | n/a; market P28-P48 | 4.75 vs 4.825 | 4 vs 32.5 (-28.5) | -0.03 | 100%/100% vs 34%/22% | raise-signal | about -3% vs median (numbers only) |
| P04 (synced 1657) | 14-16 Dec 196.50; 20-24 Dec 162.75; 22-24 Dec 195; 4-7 Jan 157; 9-12 Jan 155; 11-14 Jan 168; 13-16 Jan 174.33 | stored 178-222 (n 1-7) | **P67 on 14-16 Dec (n 3); P0 on 20-24 Dec (n 1); P0-P40 in January** | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 50%/25% vs 24%/16% | raise +10% (30) / +5% (60) | **-15% to 0% vs median: 14-16 Dec hold; 20-24 Dec about +10% (revert Reyhan's 20-21 Dec -3%: confirm or revert); January remove Reyhan's -5/-6% on 9-14 Jan, 13-16 Jan and 25-28 Jan (about +5-6%), hold 4-8, 12-15 and 18-21 Jan** |
| P04 unsynced 1455 | 169-228 on 14 Dec-28 Jan (169 = 7-night 4-11 Jan), incl. booked 16-20 Dec 191, 2-4 Jan 226 | | -15% to +28% vs stored | 4.69 | 26 | -0.056 | | | about -6% vs median; **close 16-19 Dec and 2-3 Jan now**; January is open: map, close or unlist |
| P07 | blocked on purpose; room 14 Dec 165 | comps NOT AVAILABLE; 1BR band £139-242 | market P66-P85 (PriceLabs) | n/a | n/a | n/a | 100%/100% (blocked) | n/a | nothing proposed (policy) |
| P09 | handed back | 166.50-200.50 (n 1-3) | n/a | 5.0 vs 4.545 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 35%/23% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable from 15 Dec (day 10)**: 15-18 Dec 209.67; 18-21 Dec 227; 21-24 Dec 220.67; 23-26 Dec 231.67; 26-28 Dec 259.50; 11-14 Jan 225; 13-16 Jan 234 | stored 219.67-310.67 (n 0-6); band 217.33-314.25 (n 5-25) | stored P0-P60; band P0-P60 | 4.27 vs 4.815 | 15 vs 26.5 (-11.5) | -0.15 | 37%/18% vs 36%/25% | **raise +5%** (30) / **fix-listing** (60) | **Handback-aware: nothing after 13 Dec is ours. Continuing: 15-18 Dec hold; 18-21 Dec about +15%; 21-24 Dec hold to +5%; 23-26 Dec about +10-15%; 26-27 Dec about +5-10%; 27-28 Dec not sellable alone; 11-14 Jan about -5%; 13-16 Jan about -5 to -10%** |
| P15 | no listing of ours | 13-15 Jan stored £174.25 (n 6); 14-16 Dec £141.25 (n 2); 15-17 Dec £138.50 (n 3) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 14 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | Still unconfirmed (**day 12**). Policy says the last night was 13 Dec and that P12 is blocked from 14 Dec. Instead, Airbnb sells P12 from 15 Dec (16 of 21 rechecks bookable; all 5 misses explained), **and Reyhan edited P12 on 13 Dec 16:30Z** (15-17 Dec -4%; 21-23 Dec price override removed). For Corentin: confirm handback or continuing. If continuing, confirm or revert Reyhan's 15-17 Dec -4% and 18-20 Dec -2% (the price evidence does not object to 15-17 Dec; 18-20 Dec is below every comp source). |
| P12 Christmas gap | OBA -15% (18 Dec reason). 18-21, 23-26 and 26-27 Dec are below every comp source (about +15%, +10-15%, +5-10%), unchanged from 13 Dec. |
| **t-p04-doublebook** | **Not fixed (day 45).** 1455 still sells booked 16-20 Dec (£764), 18-20 Dec (£451) and 2-4 Jan (£452). Closed 19 Dec-1 Jan (day 20). Open across January (new 13-15 Jan £453, 13-16 Jan £617). |
| **a-reyhan / P04** | **New 13 Dec 16:35Z: 20-21 Dec -3%; 4-7 Jan and 10-14 Jan -6% (replacing -5%).** Not supported on 20-21 Dec or 10-14 Jan: confirm or revert. Still live: min 2 on 14-15 Dec (day 6) and 22-23 Dec +2% min 2 (day 2), both against policy min 3: confirm or revert. -5% still on 2-3, 8-9 and 15-31 Jan. |
| P04 January | OBA -10% + DSO -6% (11 Jan reason: 166 to 150 to 141; `optimal_price` 121). Market P37-P43. |
| Comp sets | Unchanged (no retirements). P12 1077363497194834681 is not returned on December stays but is active in January (kept). P12 1098554019818216597 cut its prices £40-69/n. |
| P01 / P07 / P09 | Blocked / handed back; numbers only. |

## Comp tables
These are Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-14 07:06:23-07:26:03Z. "13 Dec x" = the same comp and stay on 13 Dec where it differs by more than £1. `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable). The full source for every row is `data/snapshots/2026-12-14/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators come from listing-page reads on 25 Oct-15 Nov (8483407: 12 Dec).

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 14 Dec-16 Dec | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 27 Dec-29 Dec | 27 Dec-30 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | – | – | – | 205 | – | – | – | – | – | – | – | – | – | – | – | 303.33 (13 Dec 286.67) | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 287 | 255 | 275 (13 Dec 272) | 275 (13 Dec 272) | 299 | 255* | 242 | 249 | 252* | 257 | 244 | 237 (13 Dec 232) | 305 (13 Dec 300) | 382 | 494 (13 Dec 507) | 719 | 360* (13 Dec 370) | 335 | 417 (13 Dec 362) | 416.33 (13 Dec 379.67) | – | 565 (13 Dec 407) | 577 (13 Dec 532) | – | – | 849 (13 Dec 794) | 841 |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (175) | none listed | – | 220 | 219 | 217.5 (13 Dec 219) | – | 216.5 | 235 | 253.5 | 233.5 | 213.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.85 (59) | Lift | – | – | – | – | 250.5 (13 Dec 260) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 314 (13 Dec 317) | – | – | – | 294 (13 Dec 298.33) | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 382.67 | – | – | – | 424 | – | – | 382.67 |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | – | – | – | 285.5 (13 Dec 302) | 346 | 346 | 346 | 346 | 346 | 346 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 (earlier read) | 4 | 4.45 (20) | Lift/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.84 (19) | Lift | – | 275 | 275 | 275 | – | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | – | – | – | – | – | 295 | – | – | – | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | 270.5 | – | – | – | 287.5 (13 Dec 397.5) | – | – | – | 375 | – | – | – | – | – | – | – | – | – | 458 (13 Dec 497.5) | 447.33 (13 Dec 518.33) | 418.5 (13 Dec 441) | 400.5 (13 Dec 441) | 509 | 406 (13 Dec 433) | 441 | – | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 281 | – | – | – | 281 | – | – | 281 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **278.75** (2) | **255** (3) | **275** (3) | **275** (3) | **286.5** (4) | **265** (4) | **258.5** (4) | **264.25** (4) | **275** (5) | **266** (4) | **275** (3) | **237** (3) | **290** (2) | **382** (1) | **494** (1) | **719** (1) | **360** (1) | **335** (1) | **417** (3) | **382.67** (5) | **418.5** (1) | **482.75** (2) | **543** (2) | **303.33** (5) | **441** (1) | **849** (1) | **382.67** (3) |
| **Band median (n)** | | | | | 258 (8) | 233 (21) | 237 (21) | 254.25 (22) | 272.75 (10) | 232.5 (20) | 242 (23) | 252 (22) | 247 (23) | 237 (23) | 240.5 (24) | 234.25 (22) | 251 (19) | 281 (14) | 324.5 (8) | 554.5 (2) | 279.5 (4) | 313.75 (4) | 326.5 (9) | 312.84 (14) | 253 (5) | 367.75 (4) | 400.75 (4) | 312 (11) | 330.5 (3) | 337 (6) | 376.34 (8) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 14 Dec-16 Dec | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 13 Jan-16 Jan | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 21 Dec-23 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 22 Dec-24 Dec | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 18 Jan-21 Jan | 12 Jan-15 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 244.33 | – | – | – | – | – | – | – | – | – | – | 243 | – | 236 | – | – | 236 | – | – | 244.33* | – | 252.33 | 252.33 | 244.33 | 236 | 236 |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | 300 (13 Dec 270) | 225 | 225 | 225 | 270 | 225 | 225 | 225 | 225* | 225 | 225 | 225 | 225 | 225 | 225 | – | – | – | – | – | – | 270 | – | 225 | 300 (13 Dec 270) | 270 | 270 | 270 | 270 | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 202.57* | 225 | 225 | – | 225 | 225 | 225 | 225* | 225 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (30) | Free parking/Superhost/Guest fav | – | – | – | – | 98 (13 Dec 125) | – | – | – | – | – | – | – | 128.5 | 145 (13 Dec 143) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 122.33 | – | – | – | 130.67 (13 Dec 129.33) | 106.43 | 123.33 | 125 (13 Dec 123.67) | – | 126.33 (13 Dec 125) | 126.33 (13 Dec 125) | – | 132.67 (13 Dec 134.33) | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | 158 (13 Dec 175) | 205 | 215 (13 Dec 205) | 225 (13 Dec 215) | 170 (13 Dec 175) | 225* | 239 | 241.5* | 217.5 | 205 | 205 | 205 | 205 | 215 | 225 | – | – | – | – | – | – | – | – | 212 | 162 (13 Dec 173.33) | – | – | – | – | – | – | – | – | – | – | 203.33 | 216.67 (13 Dec 210) | – | 230.5 | 203.33 | 172.43 | 203.33 | 211.67 | – | 227.67* | 234.33 | 232.67 | – | 210 (13 Dec 203.33) |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | 199 | 199 | 199 | 222 | 199 | 199 | 199 | 199 | 203 | 207 | 207* | 207 | – | – | – | – | – | 228 | – | 222 | 222 | – | 199 | – | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199 | 189.43 | 204.33* | 201.67 | 222* | 199 | 199 | 199 | 199 | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.84 (31) | Parking (in name) | – | – | 178.5 (13 Dec 170.5) | 178.5 | – | 170.5 (13 Dec 178.5) | 179 | 187 | 179 | 170.5 | 170.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 167 | – | – | 161.67 | – | 161.67 | 167.33 | – | 172.67 | 172.67 | 167.33 (13 Dec 172.67) | 161.67 | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.95 (20) | Free street parking/Superhost | 178 (13 Dec 191) | – | – | 202 | 185 (13 Dec 198) | 202 | 209.5 | 217 | 209.5 | 202 | 202 | 202 | 212 | 222 | – | – | – | – | – | – | – | – | – | – | 166 (13 Dec 176.67) | – | – | – | – | – | – | – | – | – | – | 185.33 | – | – | – | 185.33 | 155 | 185.33 | 190.33 | – | 195.33 | 195.33 | 190.33 | – | – |
| **Ours** | | | | | **196.5** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **174.33** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **173.33** | **162.75** | **175.67** | not bookable | not bookable | **157** | **168** | not bookable | not bookable | **170.67** | **124.71** | **155.33** | **155** | **195** | **155** | **155** | **155** | **172** | **174.33** |
| 1455876748739910219 (unsynced, ours) | | | | | **228** | **226.5** | **228** | **214** | **214** | **200.5** | **200** | **200.5** | **201.5** | **204.5** | **207** | **207** | **210** | **226** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **205.67** | **209.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **187.33** | **199.33** | **226.5** | **229.5** | **206** | **169.29** | **185.33** | **183.33** | not bookable | **181** | **180.33** | **180.67** | **205.33** | **207** |
| **Comp median (n)** | | | | | **178** (3) | **205** (3) | **207** (4) | **202** (5) | **185** (5) | **202** (5) | **209.5** (5) | **217** (5) | **209.5** (5) | **203** (5) | **205** (5) | **206** (4) | **207** (5) | **218.5** (4) | **225** (2) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **246** (2) | n/a (0) | **218.5** (4) | **166** (3) | **246** (2) | **246** (2) | **246** (2) | **246** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **243** (1) | **203.33** (5) | **216.67** (5) | **212** (2) | **225** (3) | **199** (7) | **172.43** (5) | **194.33** (6) | **201.67** (7) | **222** (1) | **199** (7) | **199** (7) | **212** (6) | **199** (5) | **217.5** (4) |
| **Band median (n)** | | | | | 230 (5) | 205 (7) | 199 (9) | 204.5 (8) | 214 (9) | 199 (7) | 204.5 (10) | 187.5 (8) | 199 (7) | 203 (9) | 205 (9) | 207.5 (6) | 180 (8) | 163.5 (7) | 205.25 (4) | n/a (0) | 198.25 (2) | 187.25 (4) | 191 (5) | 189.33 (3) | 226 (2) | 246 (2) | 219 (2) | 199 (11) | 230 (5) | 193 (7) | 237.5 (3) | 210.67 (6) | 240 (3) | 228.5 (2) | 226 (2) | 226 (2) | 199.17 (4) | 199.75 (4) | 209.5 (4) | 175.83 (12) | 196.67 (13) | 177 (8) | 204.5 (8) | 196.67 (13) | 138.14 (14) | 158.67 (10) | 167.33 (13) | 206.5 (4) | 161.17 (14) | 196.67 (13) | 196.67 (11) | 172.83 (10) | 175.83 (12) |
| **Our pctl (vs comp median)** | | | | | P67 (+10.4%) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-20.2%) | – | – | – | – | – | – | P0 (-21.9%) | P0 (-26.7%) | P0 (-20.9%) | – | – | P20 (-22.8%) | P20 (-22.5%) | – | – | P28 (-14.2%) | P20 (-27.7%) | P17 (-20.1%) | P14 (-23.1%) | P0 (-12.2%) | P14 (-22.1%) | P14 (-22.1%) | P0 (-26.9%) | P40 (-13.6%) | P0 (-19.8%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 14 Dec-16 Dec | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | – | – | – | 168 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 168 (13 Dec 170) | 168 (13 Dec 170) | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 165 | – | – | – | 165* | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | – | – | 154.5 | – | – | 160 | – | – | – | – | – | – | – | – | 166.5 (13 Dec 157.5) | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | – | 200.5* | 200.5 | 200.5 | – | 200.5 | 200.5 | 200.5 | 200.5 | 200.5* | 200.5 | 200.5 | 200.5 | – | – | – | 248.5 | 248.5 | 248.5 | 244.67 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | – | – | – | – | – | – | – | – | – | – | – | – | 157.5 | – | – | 198.5 | 186 | 174.5 | 162 | – | – | 204.5 |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 242.67 | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **166.5** (2) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **166.5** (2) | **177.5** (2) | **200.5** (1) | **200.5** (1) | **180.25** (2) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **157.5** (1) | n/a (0) | n/a (0) | **223.5** (2) | **186** (3) | **211.5** (2) | **242.67** (3) | **168** (3) | **168** (3) | **204.5** (1) |
| **Band median (n)** | | | | | 150 (5) | 164 (7) | 174.5 (11) | 181.75 (10) | 141 (5) | 154.5 (15) | 160.75 (12) | 185.75 (10) | 173 (10) | 174.5 (7) | 174.5 (9) | 150 (9) | 130 (10) | 166 (6) | 202 (3) | 230.5 (2) | 204 (5) | 206.5 (7) | 174.5 (5) | 162 (7) | 185 (8) | 168 (5) | 181.5 (3) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 14 Dec-16 Dec | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 27 Dec-28 Dec | 27 Dec-29 Dec | 13 Jan-16 Jan | 15 Dec-18 Dec | 15 Dec-20 Dec | 16 Dec-19 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | – | 237.5 | 237.5 | 237.5 | – | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | 225 | – | – | – | – | – | – | – | – | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 351.67 (13 Dec 365) | – | – | – | – | – | 283.33 | – | – | – | – | – | 306.67* (13 Dec 346.67) | 383.33 | – | 283.33 (13 Dec 352.67) | 276.67 (13 Dec 346.67) |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (81) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 152 | 157.33 (13 Dec 158.67) | – | – | – | – | 171 (13 Dec 176.67) | – | – | – | 143 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.82 (22) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 225 | – | – | – | – | – | – | – | – | 225 | 220 |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | – | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035* | 1035 | 1035 | 1035 | 1035 (13 Dec 1047.5) | 1035* (13 Dec 1060) | 1032.33* (13 Dec 1049) | 1035 (13 Dec 1060) | 1035 (13 Dec 1060) | 1035 | 1043 | 1035 | 1032.33 | 1032.33 | 1030.2 (13 Dec 1040.2) | 1032.33 (13 Dec 1040.67) | 1032.33 (13 Dec 1057.33) | 1032.33 (13 Dec 1057.33) | 1032.33 (13 Dec 1057.33) | 1032.33 (13 Dec 1040.67) | 878.78 | 1032.33 | 1032.33 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | 282 | – | – | 282 | 282* | 282 | 282 | 282 | 282 | 282 | 282 | 282 | – | – | – | – | – | – | – | – | 282 | – | – | – | – | 282 | 282 | – | 282* | – | – | – | – | – | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); listing page: no air conditioning | – | 195.5 | 195.5 | 195.5 | – | 195.5 | 206 | – | – | – | – | – | – | – | – | – | – | 279.5 | 279.5 | 269.67 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 185.67 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **231.67** | not bookable | not bookable | **259.5** | not bookable | not bookable | **234** | **209.67** | **198** | **217.33** | **227** | **224.67** | **220.67** | **240** | not bookable | **214** | **225** |
| **Comp median (n)** | | | | | **282** (1) | **216.5** (2) | **216.5** (2) | **237.5** (3) | **282** (1) | **237.5** (3) | **237.5** (3) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | **279.5** (1) | **279.5** (1) | **310.67** (2) | **282** (1) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | **225** (5) | **219.67** (2) | n/a (0) | **282** (1) | n/a (0) | n/a (0) | **238.84** (2) | **383.33** (1) | n/a (0) | **253.5** (4) | **222.5** (6) |
| **Band median (n)** | | | | | 240.5 (8) | 229 (17) | 237.5 (17) | 237.5 (19) | 234.5 (11) | 229 (19) | 240.5 (20) | 254.5 (19) | 246 (16) | 237.5 (17) | 237.5 (15) | 253.5 (15) | 254.25 (12) | 268.25 (10) | 327.5 (10) | 377.75 (6) | 311.5 (7) | 279.5 (9) | 279.5 (9) | 268.34 (12) | 272 (8) | 320 (5) | 314.25 (6) | 309.5 (4) | 328.25 (4) | 228 (19) | 217.33 (14) | 266.8 (8) | 249.67 (9) | 306.67 (5) | 302.17 (6) | 232.67 (9) | 283 (9) | 259.56 (7) | 225 (21) | 220 (25) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-25.4%) | – | – | – | – | – | P60 (+4.0%) | P50 (-4.6%) | – | P0 (-22.9%) | – | – | P50 (-7.6%) | P0 (-37.4%) | – | P0 (-15.6%) | P50 (+1.1%) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no Airbnb listing id of ours on file); reference band only, 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 14 Dec-15 Dec | 14 Dec-16 Dec | 13 Jan-15 Jan | 18 Dec-20 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 176.5 (4) | 174.25 (6) | 176.5 (4) | 242 (2) | 172 (5) | 174.25 (6) | 168.5 (4) | 139 (5) | 176.5 (6) | 176.5 (6) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 14 Dec-16 Dec | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | 190 | 170.5 (13 Dec 190) | 170.5* | – | 170.5 | 183 | 195.5 | 183 | 170.5 | 170.5 | 170.5 | 170.5 | 183 | – | – | – | – | – | – | – | – | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 212.5 | 212* | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 121.5 | 135 | 135 | 135 | 128.5* (13 Dec 135) | 135 | 147.5 | 160 | 147.5 | 135 | 135 | 135 | 135 | 147.5 | 160 | – | – | – | 135 | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | – | 167.5 | 167.5 | 167.5* | – | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | – | – | – | – | 170.5 (13 Dec 167.5) | 173.5 (13 Dec 167.5) | 163.67* (13 Dec 159.67) | 173.5 (13 Dec 167.5) | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | 161* | 181 | 181 | 181* | 145* | 181 | 181 | 181* | 181 | 181 | 181 | 181 | 181 | 181 | – | – | – | 145 | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (207) | Garden view/Lift/Paid parking off/Superhost | – | 122.5 | 122.5 | 122.5* | 138.5 | 124 | 125.5 | 125.5 | 124 | 122.5 | 122.5 | 122.5 | 149 | 175.5 | – | – | – | – | – | – | – | – | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 | 4 | 4.64 (14) | Lift | – | 190 | 190 | 190 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **141.25** (2) | **174.25** (6) | **169** (6) | **169** (6) | **138.5** (3) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | n/a (0) | **157.75** (2) | **173.5** (3) | **187.83** (2) | **173.5** (1) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 138 (4) | 167.5 (11) | 169 (10) | 132 (6) | 138.5 (5) | 155.75 (10) | 148.5 (12) | 160 (11) | 147.5 (11) | 142 (11) | 143 (12) | 144 (9) | 146.5 (10) | 175.25 (8) | 160 (3) | n/a (0) | 256 (3) | 158.75 (6) | 190.25 (6) | 165.83 (4) | 190.25 (2) | 150 (1) | 227 (3) |

Data gaps:
- Booking.com: NOT CHECKED (not loaded; no bot-check bypass). Comp prices are Airbnb only.
- Christmas stored medians are thin: P04 n 0-1 on 20-26 Dec, P12 n 0-2 on 18-28 Dec (bands: P04 n 2-5, P12 n 4-12). The P12 +15% (18-21 Dec) rests on band n 5 only, because the one stored comp that priced it yesterday (1098554019818216597) was not returned. The P04 20-24 Dec signal rests on n 1-4.
- P12 `recommend` uses the median stored percentile across bookable stays (P25), which the thin Christmas stays dominate.
- P12 29297702 shows a placeholder-like price and is excluded from the medians. Whether P12 1077363497194834681 is booked or closed for December is NOT VERIFIED.
- Card moves without a room move: P12 11-14 Jan -£28 and 10-13 Jan -£27; 1657 14-16 Dec +£26. The cause (Airbnb-side rules, the other Airbnb account for P04) is NOT VERIFIED. Whether 1455's £25 step on 10-13 Jan stays is linked to Reyhan's 10-14 Jan -6% is NOT VERIFIED.
- P07: there is no stored comp set and no Airbnb id of ours on file, so its market percentiles come from PriceLabs only. 14 Dec room prices for P01/P04/P07/P12 come from PriceLabs `final_price` (`prices.csv` starts 15 Dec); P09 has no 14 Dec room price in this analysis.
- Prior value of the P12 21-23 Dec price override (removed 13 Dec 16:30:21Z): not in today's API responses. The -2% room move suggests about +2%, NOT VERIFIED.
- Cancellation policies of comps: NOT CHECKED. On AS SOLD rows the Airbnb guest fee is not added (a host-only fee is assumed, NOT VERIFIED).
- Process: all 8 PriceLabs calls today were made one per message (no parallel calls).
