# Competitor positioning: EAST batch (D = 2026-12-11)

Batch: P01, P04, P07, P09, P12, P15.
- **P01 and P07 are blocked** (P07 on purpose, policy `intentional_blocks`; P01 inside its handback block set, last night 20 Dec). Numbers only, nothing proposed.
- **P15** has no listing of ours (reference only). **P09** was handed back on 26 Nov (numbers only).
- **P12**: policy `handbacks.P12` still says last night 13 Dec; not confirmed (a-p12-handback-0412, day 9). Shown both ways: **handback-aware** (nothing after 13 Dec is ours, nothing proposed) and **continuing**. **New: Reyhan edited P12 a fourth time, 10 Dec 18:35:15Z: DSO 10-20 Dec -2%, min 3** (was +2% from 7 Dec). This is the 18:35Z push (see 1).

**Method** (same as 26 Nov-10 Dec; scripts copied from scratchpad `east10/bin` to `east11/bin`; only dates and paths changed, plus the new 30-days-out stay 10-12 Jan and P12 recheck 10-13 Jan. 10 Dec check-in stays dropped as past.)
- **Comp ids:** the same set as 10 Dec (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.** The same four comps were not returned on any stay (P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413; **day 8**). Kept; inactivity NOT VERIFIED. P12 29297702 still shows a placeholder-like price (about £1,030/n) and stays out of the medians. P07 has no stored set (1BR reference band within 1.0 km instead).
- **Access:** public Airbnb search pages only. Wide searches **151, 0 failures (07:05:40-07:27:24Z)**; comp/stay checks in a 0.3 km box **834, 0 errors, 47 hits (07:08:45-07:26:57Z)**; **16 P12 rechecks** in a 0.15 km box around our listing (search party 2, 07:05:34-07:06:02Z). Boxes: 2.5 km P04, 1.8 km P09, 1.3 km P01/P12/P15, 1.0 km P07. Search party 4 for 2BR, 3 for 1BR. **Booking.com: NOT CHECKED** (no bot-check bypass).
- **Price basis = what guests see:** Airbnb card total / nights, after discounts; cleaning and Airbnb fees **included**; no separate taxes shown. Ours priced the same way. PriceLabs/Smoobu prices (`prices.csv` 11 Dec; PriceLabs = Smoobu on every night used) are **room only, cleaning excluded**. 7+ night stays include the 15% weekly discount (policy).
- **Stays (same dates for comps and us):** next Fri-Sun **11-13 Dec** (today's check-in) and **18-20 Dec**, midweek Tue-Thu **15-17 Dec**, 30 days out **10-12 Jan (new)**; trend stays kept.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius; ours and >£1,000/n excluded; P04's 1531... operator units count as one ("op").
- **"Supported"** = comp median x 0.85-1.00 (`quality_premium` = -0.15, the cap, for P04 and P12), converted to a room price with each stay's card/room ratio (approximate).
- **Data written:** `data/snapshots/2026-12-11/comps.csv` was already present (105,779 lines, copied forward by another agent). Appended **2,799 rows** under `flock` on `.comps.csv.lock`: 1,084 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with blank price), 1,392 `east-refband`, 323 `east-ours` (Airbnb all-in incl. 1455; PriceLabs room rows incl. P01/P07/P09; AS SOLD rows; 16 P12 RECHECK rows). After: 108,578 lines, every row 11 columns. "adults=" in URLs is the search party only; no reservation guest data.
- **PriceLabs (read-only, 9 calls, strictly one at a time, all 200):** `get_user_logs` (listing; P12, P04, P01, P07, P09; 9-11 Dec); `get_listing_date_overrides` P12 and P04; `get_listing_prices` reason=true for P12 25 Dec and 15 Dec, P04 13 Dec and 9 Jan; `get_neighbourhood_data` detail for P12, P04, P01, P07 (saved to scratchpad `east11/dl/nd_*_detail.json`). Smoobu not called (`reservations.csv` 11 Dec).

## What changed since 10 Dec (this batch)
**1. Reyhan made a fourth P12 edit, 10 Dec 18:35:15Z (`get_user_logs`): DSO 10-20 Dec -2%, min 3** (the 7 Dec value was +2%). `get_listing_date_overrides` confirms: 11-20 Dec -2%; 21-24 Dec +2%; 25 Dec +9%; 26-27 Dec +5% min 2; 2 Jan-28 Feb -5%. P12 `last_refreshed_at` **10 Dec 18:35:36Z**: it was not refreshed in the overnight wave.
- Reason API **15 Dec 236** (was 251): base 299, seasonality -10% -> 270, demand -6% -> 254, OBA -5% -> 241, **DSO -2% -> 236**.
- Reason API **25 Dec 280** (was 311; yesterday's estimate ~296 was wrong): seasonality now **-10%** (was -5%) -> 270, demand +0% (was +1%) -> 271, **OBA -5%** (the 15-day step) -> 257, DSO +9% -> 280.
- So December fell -5 to -6% from two causes: Reyhan's +2% -> -2% on 11-20 Dec (about -4%), and market factors on the refresh (seasonality now -10% on both reasoned dates; 25 Dec was -5% on 9 Dec). On 21-31 Dec, where the DSOs did not change, the -4 to -6% is market factors plus the OBA step on 25 Dec. For Corentin: **confirm handback or continuing**; if continuing, confirm or revert the -2%.
- No new P04, P01, P07 or P09 log on 9-11 Dec beyond the edits reported yesterday.

**2. P04 9 Jan 132 -> 155: the 30-day OBA step happened; Reyhan's -5% is still on.** Reason API 9 Jan: base 200, seasonality -11% -> 177, demand -8% -> 164, **OBA +0% (was -15%) -> 164, DSO -5% -> 155** (yesterday's ~164 estimate ignored the DSO). `get_listing_date_overrides`: **2-31 Jan -5%, min 3** (updated 9 Dec 15:32:28Z). P04 `last_refreshed_at` 10 Dec 08:01:07Z.
- **P04 December open nights rose +4-5%** (13 Dec 153 -> 160; 20-23 Dec 163-165 -> 170-173). Reason API 13 Dec: seasonality -4%, demand -4%, last-minute -4%, **OBA -10%** (was -15%; P04 booked next 7 days 43% -> 57%) -> 160. No DSO price on 13-15 Dec.

**3. P04 min stay 2 is still on 13-15 Dec** (override updated 8 Dec 17:16:39Z; `prices.csv` min_stay 2 on 13, 14, 15 Dec; Airbnb 1657 sells 13-15 Dec at £373 and 14-16 Dec at £370). Policy `listing_facts.P04.min_stay_rule` says never under 3: **for Corentin, confirm or revert (day 3).** These nights are 2-4 days out.

**4. Comps:** 316 of 385 like-for-like comp/stay prices within £1 of 10 Dec. Moves of £10 or more:
- P12 1120913156789373408 **-£11 to -£15/n** on 14-17, 15-18 and 21-24 Dec (to 157.67 / 158.67 / 180.33). No other P12 comp moved £10+.
- P04 1577633201778145138 **-£15/n** on 14-16, 14-17, 15-17 Dec (195 -> 180); **+£11** on 8-10 and 9-11 Jan. 985683261536682900 11-13 / 11-14 Dec 270 -> 300. 1733027244747346716 15-17 Dec 109 -> 119.
- P01 41905186 -£12 to -£58 on 18-20 Dec, 2-4 Jan; +£25 to +£85 on 27-30 Dec, 6-8 Jan; 1316210326145130709 23-26 Dec 356 -> 308; 1418178473526356202 15-17 Dec 305.5 -> 333.
- P09 1376679869251315227 24-26 Dec 187 -> 170. P15 1617544963466664181 9-11 Jan 203 -> 183, 18-20 Dec 156 -> 140.5; 1034861651385070287 24-26 Dec 163 -> 145.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 11 Dec)
Market bands, not comps. "Ours" = PriceLabs room price (`prices.csv` 11 Dec; 11 Dec itself from `final_price`, since `prices.csv` starts 12 Dec). Compsets: P12 NL 2-3BR (135); P04 NL 1-3BR (183); P01 NL 1-3BR (285); P07 NL 0-2BR (206). Percentiles interpolated from stay-average daily P25/P50/P75/P90.

| Ref | Summary 2BR/1BR P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 11 Dec) | Ours vs daily market (stay average); 10 Dec in brackets |
|---|---|---|---|
| P12 | 2BR 163/206/245/302 (120) | 47% / 23% vs 39% / 27% (10 Dec 50% / 25% vs 41% / 27%) | **15-18 Dec £240 (165.0/210.7/260.0/314.0): P65** (P73); **18-21 Dec £261.33: P70** (P76); **21-24 Dec £261: P67** (P74); **23-26 Dec £268.67: P67** (P76); **25 Dec £280: P70** (P80); **11-14 Jan £195.67 (151.7/180.0/236.7/314.3): P57** (P58); 10-12 Jan £196.50: P56 |
| P04 | 2BR 142/172/213/235 (91) | 60% / 30% vs 27% / 16% (unchanged) | **13-16 Dec £158.33 (125.3/159.3/197.3/239.3): P49** (P46); 13-15 Dec £159: P50; **20-24 Dec £171.50: P54** (P50); 4-7 Jan £159.67: P57; **9 Jan £155: P52** (P34); 9-12 Jan £140.67: P42 (P37); 10-12 Jan £133.50: P36; **11-14 Jan £137.33: P40** (P42); 18-21 Jan P39; 25-28 Jan P40 |
| P01 | 2BR 217/262/327/426 (143) | 100% / 100% vs 37% / 24% (blocked) | 18-20 Dec £237.50: P52 (P54); 11-13 Dec £221: P47; 15-17 Dec £194: P33; 10-12 Jan £175.50: P37 |
| P07 | 1BR 102/124/144/175 (94) | 100% / 100% vs 28% / 18% (blocked) | 11 Dec £208: **P79** (P80); 12 Dec £191: P75; 15-17 Dec £184: P76; 10-12 Jan £186.50: **P82**; 9-11 Jan £195: P86 |

## Priority 1: P12 Mile End
- **Is Airbnb still offering P12 from 15 Dec? Yes, seventh day.** 14 of 16 rechecks (07:05:34-07:06:02Z) return Airbnb 1414703602412646285 at 4.27 (15) as bookable: 15-18 Dec **£701** (from £798; 10 Dec £734), 18-21 Dec **£750** (£785), 21-24 Dec **£749** (£779), 23-26 Dec **£767** (£811), 24-27 Dec £798, 26-28 Dec £592, 17-20 Dec £751, 19-22 Dec £747, 15-20 Dec £1,111, 6-9 Jan £637, 8-11 Jan £687, **11-14 Jan £679** (£681), 10-13 Jan £679 (new), 18-21 Jan £695. Not returned: 14-17 Dec (14 Dec booked) and 7-9 Jan (2 nights vs min 3). `reservations.csv` P12 unchanged. Reyhan's 10 Dec edit (14-20 Dec, after the policy handback) again points to continuing.
- **Quality:** `quality_premium(4.27, 4.86)` = **-0.15** (cap). Ours 4.27 from 15 reviews; stored comp median 4.86 from 26 (gap -11). **Supported: comp median x 0.85-1.00.**
- **Booked next 30/60:** 47% / 23% vs market 39% / 27%. `recommend` = **hold** at both horizons ("in line with market at P50"; median stored percentile P50).
- **Handback-aware view:** none of the asked nights is ours; nothing proposed.

### Asked stays: price percentile vs like-for-like comps (Airbnb cards 11 Dec)
| Stay | Ours Airbnb all-in £/n (10 Dec) | Room PL = Smoobu (10 Dec) | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room: stored / band | Market pctl (room) | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **15-18 Dec** | **233.67** (£701 from £798) (244.67) | 236/235/249 (251/250/262) | 210 (5), **+11.3%, P60** | 218 (13), **+7.2%, P54** | 183-216 (-24% to -10%) / 190-224 (-21% to -7%) | P65 | **about -8%** (yesterday -10%; room already -5%) |
| **18-21 Dec** | **250.00** (£750 from £856) (261.67) | 266/270/248 (280/285/264) | 276 (2), **-9.4%, P50** | 344 (5), **-27.3%, P20** | 245-289 (-6% to +10%) / 306-360 (+17% to +38%) | P70 | **hold to +5%** (sources split; stored n 2) |
| **21-24 Dec** | **249.67** (£749 from £855) (259.67) | 262/258/263 (275/270/277) | 250 (3), **-0.1%, P33** | 250 (13), **-0.1%, P46** | 222-261 (-15% to 0%) / same | P67 | **hold** (at the top of the supported range) |
| **23-26 Dec** | **255.67** (£767) (270.33) | 263/263/**280** (277/276/311) | 307.5 (2), **-16.9%, P50** | 278.67 (15), **-8.3%, P33** | 275-323 (+2% to +20%) / 249-293 (-7% to +9%) | P67 | **hold to +5%**: 25 Dec 280 is inside both ranges |
| **11-14 Jan** | **226.33** (£679) (227.00) | 192/194/201 (193/197/200) | 225 (5), **+0.6%, P60** | 213.83 (26), **+5.8%, P62** | 165-195 (-15% to -1%) / 157-185 (-20% to -6%) | P57 | **about -5%** (unchanged) |
| 10-13 Jan (30 days out) | 226.33 (£679) (new) | 201/192/194 | | | | P56 (10-12 Jan) | as 11-14 Jan |
| 24-27 Dec | 266.00 (280.33) | 263/280/303 | 316.66 (2), -16.0%, P50 | 285.67 (12), -6.9%, P33 | +1% to +19% / -9% to +7% | | hold |
| 19-22 Dec | 249.00 (260.33) | 270/248/262 | 281.33 (2), -11.5%, P50 | 302.17 (8), -17.6%, P25 | -4% to +13% / +3% to +21% | | hold to +5% |
| 16-19 Dec | 241.33 (252.00) | 235/249/266 | 287.67 (3), -16.1%, P33 | 287.67 (11), -16.1%, P36 | +1% to +19% / same | | hold to +5% |
| 6-9 Jan | 212.33 (225.67) | 212/209/215 | 253.5 (4), -16.2%, P0 | 226.5 (22), -6.3%, P36 | +1% to +19% / -9% to +7% | | hold (sources split) |

- Stored comps on the asked stays (all-in £/n): 15-18 Dec 158.67 / 200 / 210 / 282 / 291.67 (1120913..., 1077363..., 1670196..., 1383544..., 1098554...); 18-21 Dec 200 / 352; 21-24 Dec 180.33 / 250 / 346.67; 23-26 Dec 250 / 365; 11-14 Jan 141.33 / 220 / 225 / 282 / 346.67. Christmas stored medians are n 2-3; the bands (n 5-15) are the better read there.
- **Net (continuing):** 15-18 Dec still high (about -8%, the overnight cut covered part); 18-21 Dec low (hold to +5%); 21-26 Dec in line (hold; 25 Dec 280 supported); January high (about -5% more).
- Sold stays unchanged: Booking.com 7-15 Dec £189.03/n room and 28 Dec-6 Jan £205.90/n.

## Priority 2: P04 Barking
- **13-16 Dec:** room 160/158/157 (+7 each, OBA -15% -> -10%); **min stay 2 still on 13-15 Dec** (confirm or revert, day 3). **20-24 Dec:** room 171/172/170/173 (+8 each). **January:** Reyhan's **-5% still on** (2-31 Jan); 9 Jan 132 -> 155 after the OBA step.
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews; stored comp median 4.83 from 30 (gap -18). **Supported: -15% to 0% vs comp median.**
- **Booked next 30/60:** **60% / 30%** vs market 27% / 16%. `recommend` = **raise +10%** at both horizons (median stored percentile P14).

### Asked stays (Airbnb cards 11 Dec): price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (10 Dec) | Room PL = Smoobu (10 Dec) | Stored median (n), vs, pctl | Band op median (n), vs, pctl | Supported room on stored | Market pctl |
|---|---|---|---|---|---|---|
| **13-16 Dec** | **168.67** (£506) (163.33) | 160/158/157 (153/151/150) | 222 (3: 184.33 / 222 / 270), **-24.0%, P0** | 226 (6), -25.4%, P0 | **177-208 (+12% to +32%)** | P49 |
| 13-15 Dec (2 n, min 2) | 186.50 (£373 from £416) (181.00) | 160/158 | 222 (3), -16.0%, P0 | 226 (6), -17.5%, P17 | 161-189 (+1% to +19%) | P50 |
| 14-16 Dec (2 n) | 185.00 (£370 from £413) (180.00) | 158/157 | 211.5 (4), -12.5%, P25 | 222 (7), -16.7%, P28 | 153-180 (-3% to +14%) | |
| **20-24 Dec** | **166.75** (£667 from £760) (161.00) | 171/172/170/173 (163/164/163/165) | 222 (1), **-24.9%, P0** | 222 (3), -24.9%, P33 | **194-228 (+13% to +33%)** (n 1-3, thin) | P54 |
| 20-23 Dec | 178.33 (£535) (172.33) | 171/172/170 | 222 (1), -19.7%, P0 | 222 (3), -19.7%, P33 | 181-213 (+6% to +24%) | |
| 21-24 Dec | 178.67 (£536) (173.00) | 172/170/173 | 222 (1), -19.5%, P0 | 179 (5), -0.2%, P40 | 181-213 (+6% to +24%) | |
| 4-7 Jan | 169.67 (£509) (169.33) | 163/158/158 | 203.33 (5), -16.6%, P20 | 150 (11), +13.1%, P55 | 163-191 (+2% to +20%) | P57 |
| 6-9 Jan | 167.00 (£501 from £565) (174.00) | 158/156/155 | 201.67 (7), -17.2%, P14 | 167.33 (15), -0.2%, P47 | 160-189 (+3% to +21%) | |
| 7-10 Jan | 173.33 (£520) (173.33) | 156/155/155 | 199 (7), -12.9%, P14 | 163.83 (14), +5.8%, P57 | 152-178 (-2% to +15%) | |
| 8-11 Jan | 173.33 (£520) (173.33) | 155/155/133 | 199 (7), -12.9%, P14 | 184.67 (14), -6.1%, P50 | 144-170 (-2% to +15%) | |
| **9-12 Jan (9 Jan 132 -> 155)** | **174.00** (£522) (167.33) | **155**/133/134 (132/133/135) | 209.17 (6), **-16.8%, P0** | 196.67 (11), -11.5%, P45 | 144-169 (+2% to +20%) | P42 (9 Jan alone P52) |
| 10-12 Jan (30 days out) | not sellable (2 n vs min 3) | 133/134 | 202 (5) | 190.5 (8) | | P36 |
| **11-14 Jan** | **171.00** (£513) (171.33) | 134/138/140 (135/138/140) | 203.33 (5), **-15.9%, P20** | 182 (10), -6.0%, P50 | 139-163 (+1% to +19%) | P40 |
| 18-21 Jan | 171.67 (£515) (172.33) | 136/137/141 | 199 (5), -13.7%, P40 | 183 (13), -6.2%, P46 | 136-160 (-1% to +16%) | P39 |
| 25-28 Jan | 171.67 (£515) (171.33) | 139/137/138 | 199 (7), -13.7%, P28 | 187 (13), -8.2%, P46 | 136-160 (-1% to +16%) | P40 |
| 4-11 Jan (7 n, weekly 15% in) | 134.00 (£938 from £1,113) (131.43) | 163/158/158/156/155/155/133 | 172.43 (5), -22.3%, P20 | 127.86 (15), +4.8%, P53 | | |

**What the evidence supports (11 Dec):**
- **13-16 Dec: about +12% to +15%** (was +15-20%; the overnight +4.6% covered part). -24% vs stored (n 3), -25% vs band; market P49.
- **20-24 Dec: about +13% to +15%** (was +17-20%). -25% vs stored (n 1, thin) and band op (n 3); market P54.
- **January: undo Reyhan's -5% (about +5%); a further +5% on 9-14 Jan is supported by the stored comps only.** Every January stay sits -13% to -17% vs stored (P0-P40). The band op median moved down today (4-7 Jan 175.83 -> 150 as two mid-priced listings dropped out) and now sits P45-P57, so the extra step beyond undoing the -5% is less firm than yesterday. Market P36-P57.
- `recommend` +10% (P14) is adopted for 13-16 Dec and 20-24 Dec; for January the stored comps support it, the band does not fully.

### Unsynced Airbnb 1455876748739910219 (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 11 Dec (07:05-07:27Z) | Our nights (1657; `reservations.csv` 11 Dec) |
|---|---|---|---|
| **11-13 Dec / 11-14 Dec** | **£481** from £544 (240.50) / **£650** from £743 (216.67) (10 Dec £445 / £597) | **bookable** | **11-12 Dec BOOKED (Airbnb 10-13 Dec, made 27 Nov), in stay now** |
| **16-20 Dec** | **£764** (191.00) | **bookable** | **BOOKED (Airbnb 16-20 Dec, made 30 Nov)** |
| 15-17 / 15-19 / 16-19 / 17-20 / **18-20 Dec** | £428 / £748 / £595 / £608 / **£451** from £509 | bookable | booked nights 16-19 Dec |
| **2-4 Jan / 3-5 Jan** | **£452 / £420** | **bookable** | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)** |
| 13-15 / 13-16 / 14-16 / 14-17 Dec | £422 / £575 / £422 / £578 (unchanged) | bookable | open; 1657 sells 13-15 £373, 13-16 £506, 14-16 £370 |
| any stay with a night 19 Dec-1 Jan | n/a | **not returned (17th day)** | 20-24 Dec open on 1657 (£667) |
| **January:** 4-6 / 4-7 / 5-7 / 5-8 / 6-8 / 6-9 / 7-9 / 7-10 / 8-10 / 8-11 / 9-11 / 9-12 / **10-12 (new)** / 11-14 / 15-17 / 18-21 / 22-24 / 25-28 Jan; 4-11 Jan | £414 / £562 / £414 / £556 / £409 / **£550** (575) / **£403** (427) / **£568** (593) / **£426** (451) / **£591** (615) / £450 / £616 / **£451** / £623 / £453 / £616 / £459 / £618; £1,185 from £1,303 | **bookable** | all open on 1657 (min 3) |

- **Is 1455 still selling the booked Dec/Jan nights? Yes (day 42).** 11-13 Dec rose £445 -> £481 and 11-14 Dec £597 -> £650 (both cover nights in today's stay); 16-20 Dec £764, 18-20 Dec £451, 2-4 Jan £452, 3-5 Jan £420 unchanged. Nights to close on 1455: **11-12 Dec, 16-19 Dec, 2-3 Jan**.
- **January: every night open and bookable on 1455**; a booking there would not reach Smoobu. Five January stays fell £24-25 overnight (6-9, 7-9, 7-10, 8-10, 8-11 Jan).
- **Price position:** `quality_premium(4.69, 4.83)` = **-0.056** -> **about -6% vs comp median**. 1455 sits -28% to +12% vs stored (-28% and -24% on 11-14 and 15-19 Dec, which include booked nights): 13-16 Dec -13.7% (P0); 4-7 Jan -7.9%; 9-12 Jan -1.8%; 10-12 Jan +11.6%; 11-14 Jan +2.1%; 25-28 Jan +3.5%. It asks 14-21% more than 1657 on shared stays (13-16 Dec £575 vs £506, +13.6%; 9-12 Jan £616 vs £522, +18.0%; 11-14 Jan £623 vs £513, +21.4%). **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich (blocked on purpose; numbers only)
- `prices.csv` 11 Dec, every night `Blocked`: 11 Dec **208** (PriceLabs `final_price`; 10 Dec file 213), 12 Dec 192 -> 191, 15-17 Dec 182/186 (16 Dec 188 -> 186), 19 Dec 254 -> 252, 28-31 Dec 291-295 -> **302-318**, 9 Jan 199 -> 201, 10-11 Jan 189/184. No P07 PriceLabs log on 9-11 Dec.
- **Like-for-like comps: NOT AVAILABLE** (no stored set). 1BR band within 1.0 km, search party 3: 11-12 Dec n 0; 11-13 Dec n 1 (£241.50); 15-17 Dec n 5, median **£172** (117 / 120 / 172 / 201 / 241.5); **10-12 Jan n 5, median £172 (100 / 122.5 / 172 / 176.5 / 300)**; 9-11 Jan n 5, £176.50.
- **PriceLabs market only (labelled):** 11 Dec **P79**, 12 Dec P75, 15-17 Dec P76, 10-12 Jan **P82**, 9-11 Jan P86. Nothing proposed (policy).

## Priority 4: P01 Bowsprit Point (blocked; numbers only)
- **Still `Blocked`.** Room 18/19/20 Dec **229/246/216** (10 Dec 234/250/217); 12 Dec 242 -> 214; 30-31 Dec 348/353 -> **381/381**. Not returned on Airbnb. No P01 log on 9-11 Dec.
- Comps: 18-20 Dec stored **£419** (n 2), band £345.25 (n 6); 18-21 Dec stored £357.67 (n 7), band £312 (n 15); 15-17 Dec stored £321 (n 4); 10-12 Jan stored £256 (n 4), band £246 (n 23).
- `quality_premium(4.75, 4.81)` = -0.024 (4 reviews): about -2% vs median. Market P52 (18-20 Dec), P37 (10-12 Jan). Nothing proposed; nights after 20 Dec are after the handback (policy).

## Priority 5: P09 Torrent Lodge (handed back; numbers only)
- Stored medians: 11-13 Dec £166.50 (n 2), 15-17 Dec £166.50 (n 4), 18-20 Dec £168 (n 3), 10-12 Jan £172 (n 2; band £146.75, n 14), 9-11 Jan £200.50 (n 1).
- Room (Blocked): 15-17 Dec 135/136; 10-11 Jan 125/130; 30-31 Dec 246/257 -> 264/280; 1 Jan 212 -> 245.
- `quality_premium(5.0, 4.535)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (blocked) | stored 256-419 (n 2-7) | n/a; market P52 18-20 Dec | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 37%/24% | raise-signal | about -2% vs median (numbers only) |
| P04 (synced 1657) | 13-16 Dec 168.67; 13-15 Dec 186.50; 20-24 Dec 166.75; 9-12 Jan 174; 11-14 Jan 171; 25-28 Jan 171.67 | stored 199-222 (n 1-7) | **P0 in December; P0-P40 in January** | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 60%/30% vs 27%/16% | raise +10% (both) | **-15% to 0% vs median: 13-16 Dec about +12-15%; 20-24 Dec about +13-15%; January undo Reyhan's -5% (+5%), 9-14 Jan up to +5% more (stored only)** |
| P04 unsynced 1455 | 169-241 on 11 Dec-28 Jan (169 = 7-night 4-11 Jan), incl. booked 11-13 Dec 240.50, 16-20 Dec 191, 2-4 Jan 226, 3-5 Jan 210 | | -28% to +12% vs stored | 4.69 | 26 | -0.056 | | | about -6% vs median (where it sits); **close 11-12 Dec, 16-19 Dec, 2-3 Jan now**; January open: map, close or unlist |
| P07 | blocked on purpose; room 11/12 Dec 208/191 | comps NOT AVAILABLE; 1BR band £172-176.50 | market P75-P86 (PriceLabs) | n/a | n/a | n/a | 100%/100% (blocked) | n/a | nothing proposed (policy) |
| P09 | handed back | 166.50-200.50 (n 1-4) | n/a | 5.0 vs 4.535 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 38%/24% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable from 15 Dec (day 7)**: 15-18 Dec 233.67; 18-21 Dec 250; 21-24 Dec 249.67; 23-26 Dec 255.67; 11-14 Jan 226.33 | stored 210-307.5 (n 2-5); band 213.83-344 (n 5-26) | stored P33-P60; band P20-P62 | 4.27 vs 4.86 | 15 vs 26 (-11) | -0.15 | 47%/23% vs 39%/27% | **hold** (P50) | **Handback-aware: nothing after 13 Dec is ours. Continuing: 15-18 Dec about -8%; 18-21 Dec hold to +5%; 21-24 Dec hold; 23-26 Dec hold to +5% (25 Dec 280 supported); 11-14 Jan about -5%** |
| P15 | no listing of ours | reference (tables) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 11 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | Still unconfirmed and contradicted again: Reyhan set 10-20 Dec -2% (min 3) on 10 Dec 18:35:15Z (fourth edit after the policy handback). Airbnb sells P12 from 15 Dec (14 of 16 rechecks bookable, day 7). For Corentin: confirm handback or continuing. |
| P12 25 Dec | 311 -> 280 (OBA -5% step plus seasonality -5% -> -10%); DSO +9% still on. Inside the supported range. P12 not refreshed since 10 Dec 18:35:36Z. |
| **t-p04-doublebook** | **Not fixed (day 42).** 1455 still sells booked 11-13 Dec (£481), 11-14 Dec (£650), 16-20 Dec (£764), 18-20 Dec (£451), 2-4 Jan (£452), 3-5 Jan (£420). Closed 19 Dec-1 Jan (day 17). Open across January (new 10-12 Jan £451). |
| **a-reyhan / P04** | Min 2 on 13-15 Dec still live (policy min 3): confirm or revert (day 3). January DSO -5% still on (9 Dec 15:32:28Z); stored comps (-13% to -17%) support removing it: confirm or revert. |
| P04 9 Jan 132 -> 155 | OBA -15% -> +0% (30-day step) after the 10 Dec 08:01Z refresh; DSO -5% still applied (164 -> 155). |
| P01 / P07 / P09 | Blocked / handed back; numbers only. |
| Comp sets | No comp replaced; same four never returned (day 8). |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-11 07:05:40-07:27:24Z. "10 Dec x" = same comp and stay on 10 Dec where it differs by more than £1. `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable). Full source for every row: `data/snapshots/2026-12-11/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each row with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators from listing-page reads on 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 27 Dec-29 Dec | 27 Dec-30 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | 205 | – | – | – | – | – | – | – | – | – | – | – | 240 (10 Dec 256.67) | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 372 (10 Dec 367) | 309 | 237 | 242 (10 Dec 257) | 249 (10 Dec 262) | 252 (10 Dec 244) | 257 (10 Dec 232) | 244 (10 Dec 237) | 232 (10 Dec 244) | 297 (10 Dec 307) | 374 (10 Dec 405) | 494 (10 Dec 507) | 724 (10 Dec 709) | 362* (10 Dec 392) | 344 (10 Dec 339) | 369 (10 Dec 367) | 385.67 (10 Dec 384.33) | 369* (10 Dec 357) | 397 (10 Dec 339) | 502 (10 Dec 517) | 357.67 (10 Dec 335.67) | 359 (10 Dec 354) | 742 (10 Dec 657) | 764.33 (10 Dec 681) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (175) | none listed | – | – | 220 | 238* | 256 | 235.5 | 215.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.85 (59) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 308 (10 Dec 356) | – | – | – | 293.33 (10 Dec 314) | – | – | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 382.67 | – | – | – | 382.67 | – | – | 382.67 |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | 333 (10 Dec 305.5) | 346 | 346 | 346 | 346 | 346 | 346 | – | – | – | – | – | – | – | – | – | – | – | – | 471 | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 (earlier read) | 4 | 4.45 (20) | Lift/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.84 (19) | Lift | – | 295 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | – | – | – | – | – | 335 | – | – | – | – | – | – | 345 | 336.67 |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | – | 405.5 | – | – | – | 375* | – | – | – | – | – | – | – | – | – | 497.5 | 518.33 | 441 | 441 | 509 | 433 | 441 | – | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 281 (10 Dec 284.67) | – | – | – | 281 | – | – | 281.33* (10 Dec 292.33) |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **372** (1) | **321** (4) | **256** (4) | **258.5** (4) | **265.5** (4) | **275** (5) | **266** (4) | **275** (3) | **232** (3) | **286** (2) | **374** (1) | **494** (1) | **724** (1) | **362** (1) | **344** (1) | **369** (3) | **382.67** (5) | **405** (2) | **419** (2) | **505.5** (2) | **357.67** (7) | **400** (2) | **543.5** (2) | **359.67** (4) |
| **Band median (n)** | | | | | 311 (3) | 302 (14) | 246 (23) | 241 (19) | 255.75 (20) | 247 (21) | 247 (25) | 240.5 (22) | 236.25 (24) | 261.5 (19) | 241 (15) | 326 (9) | 390 (3) | 409.5 (4) | 390 (5) | 378 (10) | 333.33 (17) | 322.5 (5) | 345.25 (6) | 431.25 (6) | 312 (15) | 330.5 (5) | 396.75 (8) | 393.33 (11) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 11 Dec-14 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 21 Dec-23 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 22 Dec-24 Dec | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 252 (10 Dec 260.67) | – | 236 | – | – | 236 | – | – | 244.33 | – | 252.33 | 252.33 | 244.33 | 236 |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | 300 (10 Dec 270) | 270 | 225 | 225 | 225 | 225* | 225 | 225 | 225 | 225 | 225 | 225 | – | – | – | – | – | – | 270 | – | 300 (10 Dec 270) | 270 | 270 | 270 | 270 | 270 | 270 | 270 | 270 | – | – | – | – | – | – | 225 | 225* | 225 | 225 | 225 | 202.57 | 225* | 225 | – | 225 | 225 | 225* | 225 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (30) | Free parking/Superhost/Guest fav | – | 119 (10 Dec 109) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 121.67 (10 Dec 125.67) | – | – | – | 132.33 | 105.43 (10 Dec 109.29) | 122.33 (10 Dec 126) | 123 (10 Dec 127.33) | – | 124.67 (10 Dec 129) | 125 (10 Dec 129.67) | – | 136 (10 Dec 134.33) |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | 180 (10 Dec 195) | 205 | 229* (10 Dec 218) | 241.5 (10 Dec 230.5) | 217.5 | 205 | 205 | 205 | 205 | 215 (10 Dec 217.5) | 225 (10 Dec 230) | – | – | – | – | – | – | – | – | – | – | – | 180 (10 Dec 195) | 178.33 (10 Dec 193.33) | – | – | – | – | – | – | – | – | – | – | 203.33 | 203.33* | – | 230.5 | 203.33 | 172.43 | 203.33 | 211.67 | – | 227.67 (10 Dec 220.33) | 227.67 (10 Dec 220.33) | 219.33 (10 Dec 212) | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | 222 | 199* | 199 | 199 | 199 | 203 | 207 | 207 | 207 | – | – | – | – | – | 228 | – | 222 | 222 | – | – | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199* | 189.43* | 204.33 | 201.67 | 222* | 199 | 199 | 199 | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.84 (31) | Parking (in name) | – | – | 177 | 191 (10 Dec 182) | 196 | 182 (10 Dec 191) | 177 | 177 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 168 | – | – | 168 | – | 168 | 171.33 (10 Dec 177.33) | – | 180.67 | 180.67 | 177.33 (10 Dec 171.33) | 168 |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | – | 201 (10 Dec 205) | 202 | 209.5 | 217 | 209.5 | 202 | 202 | 202 | 212 | 222 | – | – | – | – | – | – | – | – | – | – | 201 (10 Dec 205) | 184.33 (10 Dec 188.33) | 201 (10 Dec 205) | 184.33 (10 Dec 188.33) | – | – | – | – | – | – | – | – | – | – | 185.33 | – | – | – | 185.33 | 155 | 185.33 | 190.33 | – | 195.33 | 195.33 | 190.33 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **186.5** | **168.67** | **185** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **178.33** | **166.75** | **178.67** | not bookable | not bookable | **169.67** | **171** | not bookable | not bookable | **171.67** | **134** | **168** | **167** | not bookable | **173.33** | **173.33** | **174** | **171.67** |
| 1455876748739910219 (unsynced, ours) | | | | | **240.5** | **214** | **225.5** | **225** | **213** | **201.5** | **204.5** | **207** | **207** | **210** | **226** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **216.67** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **187.33** | **207.67** | **226.5** | **229.5** | **206** | **169.29** | **185.33** | **183.33** | not bookable | **189.33** | **197** | **205.33** | **205.33** |
| **Comp median (n)** | | | | | **300** (1) | **201** (5) | **202** (5) | **209.5** (5) | **217** (5) | **209.5** (5) | **203** (5) | **205** (5) | **206** (4) | **209.5** (4) | **222** (3) | **225** (2) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **246** (2) | n/a (0) | **300** (1) | **222** (3) | **222** (3) | **211.5** (4) | **203.17** (4) | **246** (2) | **246** (2) | **246** (2) | **246** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **252** (1) | **203.33** (5) | **203.33** (5) | **212** (2) | **225** (3) | **199** (7) | **172.43** (5) | **194.33** (6) | **201.67** (7) | **222** (1) | **199** (7) | **199** (7) | **209.17** (6) | **199** (5) |
| **Band median (n)** | | | | | 300 (1) | 195.75 (10) | 190.5 (8) | 199 (9) | 199 (9) | 187.5 (8) | 203 (9) | 205 (9) | 206 (8) | 206 (6) | 187.75 (6) | 176 (5) | n/a (0) | 184 (1) | 183 (3) | 202 (4) | 202.33 (2) | 222 (3) | 222 (3) | 194 (1) | 300 (1) | 226 (6) | 226 (6) | 222 (7) | 222 (7) | 190 (7) | 229.75 (4) | 209.33 (6) | 231 (4) | 222 (3) | 222 (3) | 222 (3) | 179 (5) | 180.5 (5) | 229.67 (3) | 150 (11) | 182 (10) | 184.75 (8) | 204.5 (8) | 187 (13) | 127.86 (15) | 161.17 (12) | 167.33 (15) | 185 (5) | 163.83 (14) | 184.67 (14) | 196.67 (11) | 183 (13) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-16.0%) | P0 (-24.0%) | P25 (-12.5%) | – | – | – | – | – | – | P0 (-19.7%) | P0 (-24.9%) | P0 (-19.5%) | – | – | P20 (-16.6%) | P20 (-15.9%) | – | – | P28 (-13.7%) | P20 (-22.3%) | P17 (-13.5%) | P14 (-17.2%) | – | P14 (-12.9%) | P14 (-12.9%) | P0 (-16.8%) | P40 (-13.7%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | 168 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 165 | 165 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | 143.5 | – | – | 162* (10 Dec 164.5) | – | – | – | – | – | – | – | – | 170 (10 Dec 187) | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | – | 248.5 | 200.5 | 200.5* | 200.5 | 200.5 | 200.5 | 200.5 | 200.5* | 200.5 | – | – | – | 248.5 | 248.5 | 248.5 | 244.67 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | 156.5 | – | – | – | – | – | – | – | – | 161 | – | – | 210.5 | 199.5 | 187.5 | 175 | – | – | 221 |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.65 (17) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 244.67* (10 Dec 242.67) | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **166.5** (2) | **166.5** (4) | **172** (2) | **200.5** (1) | **200.5** (1) | **181.25** (2) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **161** (1) | n/a (0) | n/a (0) | **229.5** (2) | **199.5** (3) | **218** (2) | **244.67** (3) | **168** (3) | **168** (3) | **221** (1) |
| **Band median (n)** | | | | | 168 (3) | 156.5 (7) | 146.75 (14) | 160.75 (12) | 192.5 (9) | 183.5 (10) | 174.5 (9) | 169.25 (10) | 130 (8) | 183 (8) | 167.75 (6) | 202 (3) | 258 (2) | 235.5 (5) | 208 (7) | 187.5 (5) | 175 (5) | 177 (9) | 168 (5) | 221 (3) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 15 Dec-20 Dec | 16 Dec-19 Dec | 14 Dec-21 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 187.5 | 212.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 255 | 280 | 287.5 | 287.5 | 262.5 | 262.5 | 262.5 | 250 | 237.5 | 212.5 | 275 | 200 | 200* | 190 | 200* | 177 | 200* | 216.67 | 250 | 250 | 233.78 | 225 | 225* |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 365 | – | – | – | 291.67 | 291.67 | 310.2 | 316 | 258.71 | 352 | 346 | 346.67 | 383.33* | – | 352.67 | 346.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (81) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 157.67 (10 Dec 169.67) | 158.67 (10 Dec 170) | – | – | – | – | – | 180.33 (10 Dec 195) | – | – | – | 141.33 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.86 (21) | Superhost/Guest fav | – | 210 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 210 | 210 | – | – | – | – | – | – | – | – | 225* | 220 |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 (earlier read) | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | – | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1032.33 | 1035 | 1035 | 1035 | 1032.33 | 1032.33 | 1030.2 | 1032.33 | 879.29 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 878.78 | 1032.33 | 1032.33 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | 282 | – | – | 282* | 282 | 282* | 282 | 282 | – | – | – | – | – | – | – | – | 282 | – | – | 282 | 282 | – | 287.67 (10 Dec 292.33) | – | – | – | – | – | – | 282 | 282 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **255.67** | not bookable | not bookable | **296** | not bookable | **233.67** | **222.2** | **241.33** | not bookable | **250** | **249** | **249.67** | **266** | not bookable | **212.33** | **226.33** |
| **Comp median (n)** | | | | | **187.5** (1) | **212.5** (3) | **237.5** (1) | **237.5** (1) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **255** (1) | **280** (1) | **287.5** (1) | **287.5** (1) | **262.5** (1) | **262.5** (1) | **262.5** (1) | **307.5** (2) | **259.75** (2) | **212.5** (1) | **275** (1) | **210** (5) | **210** (5) | **250.1** (2) | **287.67** (3) | **217.85** (2) | **276** (2) | **281.33** (2) | **250** (3) | **316.66** (2) | **233.78** (1) | **253.5** (4) | **225** (5) |
| **Band median (n)** | | | | | 280 (2) | 243.5 (13) | 229 (19) | 237.5 (15) | 254.5 (17) | 246 (18) | 229 (17) | 237.5 (13) | 229 (13) | 254.5 (13) | 278 (14) | 313 (13) | 348.25 (6) | 303.25 (10) | 279.5 (11) | 271 (10) | 278.67 (15) | 278.5 (10) | 304.5 (6) | 304.5 (8) | 250.17 (14) | 218 (13) | 241.8 (11) | 287.67 (11) | 235.43 (11) | 344 (5) | 302.17 (8) | 250 (13) | 285.67 (12) | 259.56 (9) | 226.5 (22) | 213.83 (26) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P50 (-16.9%) | – | – | P100 (+7.6%) | – | P60 (+11.3%) | P50 (-11.2%) | P33 (-16.1%) | – | P50 (-9.4%) | P50 (-11.5%) | P33 (-0.1%) | P50 (-16.0%) | – | P0 (-16.2%) | P60 (+0.6%) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no Airbnb listing id of ours on file); reference band only, 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 10 Jan-12 Jan | 9 Jan-11 Jan | 11 Dec-12 Dec | 11 Dec-13 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 172 (5) | 176.5 (5) | n/a (0) | 241.5 (1) | 172 (5) | 176.5 (5) | 176.5 (5) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | 119.5 (10 Dec 111) | 190 | 183 (10 Dec 203) | 195.5 | 183 | 170.5 | 170.5 | 170.5* | 170.5 | 183 | – | – | – | – | – | – | 137 | 140.5 (10 Dec 156) | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | – | 135* | 135 | 147.5 | 160* | 147.5* | 135 | 135 | 135 | 135 | 147.5 | 160 | – | – | – | 135* | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | – | – | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | – | – | – | – | 167.5 | 167.5* | 159.67* | 167.5 | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | 145 | 181 | 181 | 181 | 181* | 181 | 181* | 181 | 181 | 181 | – | – | – | 145 (10 Dec 163) | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (206) | Garden view/Lift/Paid parking off/Superhost | – | 138.5 | 124* | 125.5 | 125.5* | 124 | 122.5 | 122.5 | 122.5* | 149 | 175.5 | – | – | 140.5 | 140.5* | 140.5* | 131.67* | 140.5 | 140.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | n/a (0) | **136.75** (4) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | **140.5** (1) | **145** (3) | **140.5** (3) | **145.67** (2) | **140.5** (3) | **140.5** (2) | n/a (0) |
| **Band median (n)** | | | | | 150 (1) | 138.5 (7) | 155.75 (8) | 149.5 (11) | 162.25 (8) | 144.5 (8) | 142 (11) | 143 (10) | 138.5 (8) | 149 (9) | 175.25 (8) | 160 (3) | n/a (0) | 175 (3) | 157.25 (6) | 181 (4) | 170.67 (4) | 147 (6) | 140.5 (3) | 188.5 (3) |

Data gaps:
- Booking.com: NOT CHECKED (not loaded; no bot-check bypass). Comp prices are Airbnb only.
- Four stored comps not returned on any stay (P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413), day 8. Inactivity NOT VERIFIED; not replaced.
- P12 29297702 shows a placeholder-like price and is excluded from the medians.
- Christmas stored medians are thin: P04 n 0-3, P12 n 2-3 (bands P04 n 1-6, P12 n 5-15). The P04 January band op median is sensitive to two or three listings entering or leaving (4-7 Jan 175.83 -> 150 overnight).
- P07: no stored comp set and no Airbnb id of ours on file; market percentiles PriceLabs only. 11 Dec room prices for P01/P07 from PriceLabs `final_price` (`prices.csv` starts 12 Dec).
- P12 December -5 to -6%: reasoned for 15 Dec and 25 Dec only; other dates inferred from the override list and the seasonality step.
- Why P12 (pushed 10 Dec 18:35Z) was not in the overnight refresh: not established here.
- 1657 Airbnb card vs Smoobu room price: the card/room ratio varies by stay (0.87-1.25); whether 1657 takes prices from Smoobu or is managed in the other Airbnb account is NOT VERIFIED (policy `listing_facts.P04.airbnb`).
- Cancellation policies of comps: NOT CHECKED. Airbnb guest fee on AS SOLD rows not added (host-only fee assumed, NOT VERIFIED).
