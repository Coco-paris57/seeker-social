# Competitor positioning: EAST batch (D = 2026-12-10)

Batch: P01, P04, P07, P09, P12, P15.
- **P01 and P07 are blocked** (P07 on purpose, policy `intentional_blocks`; P01 inside its handback block set to 20 Dec). Numbers only, nothing proposed.
- **P15** has no listing of ours (reference only). **P09** was handed back on 26 Nov (numbers only).
- **P12**: policy `handbacks.P12` still says last night 13 Dec; not confirmed (a-p12-handback-0412, day 8). Shown both ways: **handback-aware** (nothing after 13 Dec is ours, nothing proposed) and **continuing**. **New: Reyhan edited P12 a third time, 9 Dec 15:30:02Z: DSO -5% on 2 Jan-28 Feb** (see 1).

**Method** (same as 26 Nov-9 Dec; scripts copied from scratchpad `east09/bin` to `east10/bin`; only dates and paths changed, plus the new 30-days-out stay 9-11 Jan.)
- **Comp ids:** the same set as 9 Dec (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.** The same four comps were not returned on any stay (P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413; day 7). Kept; inactivity NOT VERIFIED. P12 29297702 still shows a placeholder-like price (£1,030-1,085/n) and stays out of the medians. P07 has no stored set (1BR reference band within 1.0 km instead).
- **Access:** public Airbnb search pages only. Wide searches **149, 0 failures (07:06:53-07:45:47Z)**; comp/stay checks in a 0.3 km box **809, 0 errors, 34 hits**; **15 P12 rechecks** in a 0.15 km box around our listing (search party 2, 07:06:52-07:07:16Z). Boxes: 2.5 km P04, 1.8 km P09, 1.3 km P01/P12/P15, 1.0 km P07. Search party 4 for 2BR, 3 for 1BR. **Booking.com: NOT CHECKED** (no bot-check bypass).
- **Price basis = what guests see:** Airbnb card total / nights, after discounts; cleaning and Airbnb fees **included**; no separate taxes shown. Ours priced the same way. PriceLabs/Smoobu prices (`prices.csv` 10 Dec; PriceLabs = Smoobu on every night used) are **room only, cleaning excluded**. 7+ night stays include the 15% weekly discount (policy).
- **Stays (same dates for comps and us):** next Fri-Sun **11-13 Dec**, midweek Tue-Thu **15-17 Dec**, 30 days out **9-11 Jan (new)**; trend stays kept. 9-12 Dec dropped (past).
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius; ours and >£1,000/n excluded; P04's 1531... operator units count as one ("op").
- **"Supported"** = comp median x 0.85-1.00 (`quality_premium` = -0.15, the cap, for P04 and P12), converted to a room price with each stay's card/room ratio (approximate).
- **Data written:** `data/snapshots/2026-12-10/comps.csv` was already present (97,899 lines, copied forward by another agent). Appended **2,774 rows** under `flock` on `.comps.csv.lock`: 1,067 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with blank price), 1,384 `east-refband`, 323 `east-ours` (Airbnb all-in incl. 1455; PriceLabs room rows incl. P01/P07/P09; AS SOLD rows; 15 P12 RECHECK rows). After: 100,673 lines, every row 11 columns. "adults=" in URLs is the search party only; no reservation guest data.
- **PriceLabs (read-only, 7 calls, strictly one at a time, all 200):** `get_user_logs` (listing; P12, P04, P01, P07, P09; 8-10 Dec); `get_listing_prices` reason=true for P12 24-25 Dec and P04 9 Jan; `get_neighbourhood_data` detail for P12, P04, P01, P07 (saved to scratchpad `east10/dl/nd_*_detail.json`). Smoobu not called (`reservations.csv` 10 Dec, byte-identical to 9 Dec per Dispatcher).

## What changed since 9 Dec (this batch)
**1. Reyhan made two more DSO edits at 9 Dec 15:30-15:32Z (`get_user_logs`). They explain the ~15:30Z pushes for P12 and P04.**
- **P12 2699998, 15:30:02Z: 2 Jan-28 Feb 2027 -5%** (no min-stay change). Every open January night fell 2-3% in `prices.csv` (9 Jan 211 -> 206; 11-14 Jan 197/202/206 -> 193/197/200). Third edit on nights after the policy handback (7 Dec +2%, 9 Dec 00:19Z +9% on 25 Dec, now this). For Corentin: **confirm handback or continuing**.
- **P04 3562176, 15:32:28Z: 2-31 Jan 2027 -5%, min 3** (was -2% since 7 Dec). January nights fell 2-3% (9 Jan **135 -> 132**; 11-14 Jan 138/141/144 -> 135/138/140). Reason API 9 Jan: base 200, seasonality -12% -> 176, demand -7% -> 164, **OBA -15% -> 139, DSO -5% -> 132**.
- Comp evidence (below) points the other way in January for P04 (-13% to -19% vs stored). **Reyhan's edit vs evidence: for Corentin, confirm or revert.**

**2. P12 25 Dec held at 311: refresh lag, not a new edit.** Reason API: `last_refreshed_at` **9 Dec 15:30:20Z** (P12 was not in the overnight waves). 25 Dec: base 299, seasonality -5% -> 284, demand +1% -> 286, **OBA +0%** (still computed at 16 days out), DSO +9% -> **311**. 24 Dec (already inside 15 days): OBA -5%, DSO +2% -> 276. When P12 is refreshed, 25 Dec should get OBA -5%: **estimate about 296** (286 x 0.95 x 1.09; NOT VERIFIED).
- Same lag on P04 (`last_refreshed_at` **9 Dec 15:32:46Z**): **9 Jan still carries OBA -15%** although it is now 30 days out. On 9 Dec the same step took 8 Jan 134 -> 159. Estimate after refresh: about 164 (164 x 1.05 x 0.95; NOT VERIFIED).

**3. P04 min stay 2 is still on 13-15 Dec** (`prices.csv`: min_stay 2 on 13, 14 and 15 Dec; Airbnb 1657 sells 13-15 Dec at £362 and 14-16 Dec at £360). Policy `listing_facts.P04.min_stay_rule` says never under 3: **still for Corentin, confirm or revert (day 2).** No new P04 December edit.

**4. Comps:** 276 of 384 like-for-like comp/stay prices within £1 of 9 Dec. Moves of £10 or more:
- **P12 1077363497194834681 cut again: -£25 to -£42/n on mid-December stays and -£50 to -£75/n over Christmas**; 3-5 Jan rose 237.5 -> 255 (15-18 Dec 225 -> 200; 21-24 Dec 325 -> 250; 23-26 Dec 325 -> 250; 25-27 Dec 337.5 -> 262.5). It is the swing comp in thin Christmas medians.
- **P04 1577633201778145138: -£20/n on every January stay** (4-7 Jan 223.33 -> 203.33; 8-11 Jan 240 -> 220.33).
- P01 1439222085860877494 -£35 to -£98/n on 15-28 Dec stays; 41905186 -£22 to -£68 on 23-25 Dec, +£12-28 on 20-22 Dec / 7-10 Jan.
- P09 1501211872839579235 15-17 Dec 174 -> 156.5. P15 1617544963466664181 8-10 Jan 218 -> 195.5.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 10 Dec)
Market bands, not comps. "Ours" = PriceLabs room price (`prices.csv` 10 Dec). Compsets: P12 NL 2-3BR (136); P04 NL 1-3BR (183); P01 NL 1-3BR (286); P07 NL 0-2BR (206). Basis "Host-only fee"; horizon not stated. Percentiles interpolated from stay-average daily P25/P50/P75/P90.

| Ref | Summary 2BR/1BR P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 10 Dec) | Ours vs daily market (stay average); 9 Dec in brackets |
|---|---|---|---|
| P12 | 2BR 162/204/241/296 (121) | 50% / 25% vs 41% / 27% (unchanged) | **15-18 Dec £254.33 (164.7/208.7/257.3/310.3): P73** (P72); **18-21 Dec £276.33: P76** (P76); **21-24 Dec £274: P74** (P71); **23-26 Dec £288: P76** (P74); 24 Dec £276: P72; **25 Dec £311: P80** (P78); **11-14 Jan £196.67 (151.7/179.7/234.0/310.3): P58** (P60); 9 Jan £206: P58 |
| P04 | 2BR 140/170/210/232 (91) | 60% / 30% vs 27% / 16% (unchanged) | **13-16 Dec £151.33 (124.0/157.3/195.3/236.3): P46** (P44); **20-24 Dec £163.75: P50** (P48); **9 Jan £132: P34**; 9-12 Jan P37; 8-11 Jan P42 (P44); 7-10 Jan P48 (P50); 4-7 Jan P58 (P61); 11-14 Jan P42 (P44); 18-21 Jan P41; 25-28 Jan P41 |
| P01 | 2BR 216/260/326/423 (145) | 100% / 100% vs 38% / 25% (blocked) | 18-20 Dec £242: P54 (P57); 11-13 Dec £240.50: P55; 15-17 Dec £197.50: P36; 9-11 Jan £177.50: P38 |
| P07 | 1BR 100/122/142/172 (95) | 100% / 100% vs 28% / 18% (blocked) | 11 Dec £213: **P80** (P84); 12 Dec £192: P76 (P80); 15-17 Dec £185: P78; 9-11 Jan £193: P86 |

## Priority 1: P12 Mile End
- **Is Airbnb still offering P12 from 15 Dec? Yes, sixth day.** 13 of 15 rechecks (07:06:52-07:07:16Z) return Airbnb 1414703602412646285 at 4.27 (15) as bookable: 15-18 Dec **£734** (from £837), 18-21 Dec **£785** (from £897), 21-24 Dec **£779** (from £890), 23-26 Dec **£811** (from £928), 24-27 Dec £841, 26-28 Dec £610, 6-9 Jan £677, **11-14 Jan £681**, 18-21 Jan £688, 8-11 Jan £717. Not returned: 14-17 Dec (14 Dec booked) and 7-9 Jan (2 nights vs min 3). `reservations.csv` P12 unchanged. A new Reyhan edit on 9 Dec 15:30Z (January -5%) again points to continuing.
- **Quality:** `quality_premium(4.27, 4.86)` = **-0.15** (cap). Ours 4.27 from 15 reviews; stored comp median 4.86 from 26 (gap -11). **Supported: comp median x 0.85-1.00.**
- **Booked next 30/60:** 50% / 25% vs market 41% / 27%. `recommend` = **hold** at both horizons ("in line with market at P50"; median stored percentile P50).
- **Handback-aware view:** none of the asked nights is ours; nothing proposed.

### Asked stays: price percentile vs like-for-like comps (Airbnb cards 10 Dec)
| Stay | Ours Airbnb all-in £/n (9 Dec) | Room PL = Smoobu (9 Dec) | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room: stored / band | Market pctl (room) | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **15-18 Dec** | **244.67** (£734 from £837) (245.00) | 251/250/262 (252/250/262) | 210 (5), **+16.5%, P60** | 224.67 (17), **+8.9%, P59** | 186-218 (-27% to -14%) / 199-234 (-22% to -8%) | P73 | **about -10%** (yesterday -8%; comp 1077363... cut £25/n) |
| **18-21 Dec** | **261.67** (£785) (260.00) | 280/285/264 (278/283/262) | 276 (2), **-5.2%, P50** | 325.34 (6), **-19.6%, P17** | 248-291 (-10% to +5%) / 292-344 (+6% to +24%) | P76 | **hold to +5%** (sources split; stored n 2) |
| **21-24 Dec** | **259.67** (£779 from £890) (258.33) | 275/270/277 (273/268/276) | 250 (3), **+3.9%, P67** | 269.34 (14), **-3.6%, P50** | 224-264 (-18% to -4%) / 242-284 (-12% to +4%) | P74 | **hold to -5%** (was +5% yesterday: 1077363... 325 -> 250) |
| **23-26 Dec** | **270.33** (£811 from £928) (270.00) | 277/276/**311** (276/276/310) | 307.5 (2), **-12.1%, P50** | 278.67 (15), **-3.0%, P47** | 278-328 (-3% to +14%) / 252-297 (-12% to +3%) | P76 | **hold**: 25 Dec 311 is inside both ranges; the expected OBA step to ~296 also is |
| **11-14 Jan** | **227.00** (£681) (231.67) | 193/197/200 (197/202/206) | 225 (5), **+0.9%, P60** | 222.0 (28), **+2.3%, P61** | 166-195 (-16% to -1%) / 163-192 (-17% to -2%) | P58 | **about -5% more** (Reyhan's -5% DSO moved the card only -2%) |
| 24-27 Dec | 280.33 (279.33) | 276/311/315 | 316.66 (2), -11.5%, P50 | 288.67 (13), -2.9%, P38 | -4% to +13% / -12% to +3% | | hold |
| 19-22 Dec | 260.33 (258.67) | 285/264/275 | 281.33 (2), -7.5%, P50 | 303.34 (8), -14.2%, P25 | -8% to +8% / -1% to +17% | | hold to +5% |
| 16-19 Dec | 252.00 (251.67) | 250/262/280 | 292.33 (3), -13.8%, P33 | 274.5 (12), -8.2%, P42 | -1% to +16% / -7% to +9% | | hold to +5% |
| 6-9 Jan | 225.67 (240.67) | 216/213/220 | 253.5 (4), -11.0%, P50 | 225.0 (20), +0.3%, P55 | -5% to +12% / -15% to 0% | | hold (sources split) |

- Stored comps on the asked stays (all-in £/n): 15-18 Dec 170 / 200 / 210 / 283 / 291.67 (1120913..., 1077363..., 1670196..., 1383544..., 1098554...); 18-21 Dec 200 / 352; 21-24 Dec 195 / 250 / 346.67; 23-26 Dec 250 / 365; 11-14 Jan 142.33 / 220 / 225 / 282 / 346.67. Christmas stored medians are n 2-3; the bands (n 6-15) are the better read there.
- **Net (continuing):** 15-18 Dec high (about -10%); 18-21 Dec low (hold to +5%); 21-26 Dec now in line (hold; Reyhan's 25 Dec +9% stays supported); January high (about -5% more after Reyhan's -5%).
- Sold stays unchanged: Booking.com 7-15 Dec £189.03/n room and 28 Dec-6 Jan £205.90/n.

## Priority 2: P04 Barking
- **13-16 Dec and 20-24 Dec: no change since 9 Dec.** The December -5% stays off the open nights; **min stay 2 still on 13-15 Dec** (confirm or revert). January: Reyhan's DSO widened from -2% to **-5%** (9 Dec 15:32:28Z).
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews; stored comp median 4.83 from 30 (gap -18). **Supported: -15% to 0% vs comp median.**
- **Booked next 30/60:** **60% / 30%** vs market 27% / 16%. `recommend` = **raise +10%** at both horizons (median stored percentile P14).

### Asked stays (Airbnb cards 10 Dec): price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (9 Dec) | Room PL = Smoobu (9 Dec) | Stored median (n), vs, pctl | Band op median (n), vs | Supported room on stored | Market pctl |
|---|---|---|---|---|---|---|
| **13-16 Dec** | **163.33** (£490 from £551) (163.33) | 153/151/150 (same) | 222 (3: 188.33 / 222 / 270), **-26.4%, P0** | 226 (6), -27.7% | **175-206 (+16% to +36%)** | P46 |
| 13-15 Dec (2 n, min 2) | 181.00 (£362 from £403) | 153/151 | 222 (3), -18.5%, P0 | 226 (6), -19.9% | 158-186 (+4% to +23%) | P46 |
| 14-16 Dec (2 n) | 180.00 (£360) | 151/150 | 213.5 (4), -15.7%, P0 | 216 (8), -16.7% | 152-179 (+1% to +19%) | |
| **20-24 Dec** | **161.00** (£644 from £732) (161.00) | 163/164/163/165 (same) | 222 (1), **-27.5%, P0** | 222 (3), -27.5% | **192-226 (+17% to +38%)** (n 1-3, thin) | P50 |
| 20-23 Dec | 172.33 (£517) | 163/164/163 | 222 (1), -22.4%, P0 | 222 (3), -22.4% | 179-210 (+9% to +29%) | P50 |
| 4-7 Jan | 169.33 (£508 from £573) (172.67) | 162/158/158 (167/162/162) | 203.33 (5), -16.7%, P20 | 175.83 (12), -3.7% | 163-191 (+2% to +20%) | P58 |
| 7-10 Jan | 173.33 (£520) (184.00) | 156/155/132 (161/159/135) | 199 (7), -12.9%, P14 | 163.83 (14), +5.8% | 144-170 (-2% to +15%) | P48 |
| 8-11 Jan | 173.33 (£520) (176.33) | 155/132/133 (159/135/136) | 199 (7), -12.9%, P14 | 184.67 (14), -6.1% | 137-161 (-2% to +15%) | P42 |
| **9-12 Jan (9 Jan 135 -> 132)** | **167.33** (£502) (170.33) | **132**/133/135 (135/136/138) | 205.5 (6), **-18.6%, P0** | 197.83 (12), -15.4% | 139-164 (+4% to +23%) | P37 (9 Jan alone P34) |
| **11-14 Jan** | **171.33** (£514) (174.33) | 135/138/140 (138/141/144) | 203.33 (5), **-15.7%, P20** | 197.83 (12), -13.4% | 139-163 (+1% to +19%) | P42 |
| 18-21 Jan | 172.33 (£517) (175.33) | 137/138/141 | 199 (5), -13.4%, P40 | 178.67 (11), -3.5% | 136-160 (-2% to +15%) | P41 |
| 25-28 Jan | 171.33 (£514) (174.00) | 138/137/138 | 199 (7), -13.9%, P29 | 191.17 (12), -10.4% | 136-160 (-1% to +16%) | P41 |
| 4-11 Jan (7 n, weekly 15% in) | 131.43 (£920) (134.43) | 162/158/158/156/155/132/133 | 172.43 (5), -23.8%, P20 | 133.85 (14), -1.8% | | |

9-11 Jan (the new 30-days-out stay) is not sellable on 1657 (2 nights vs min 3).

**What the evidence supports (10 Dec):**
- **13-16 Dec: about +15% to +20%** (unchanged). -26% vs stored (n 3), -28% vs band; market P46. The gap is the engine's OBA -15% (0-15 days), not demand.
- **20-24 Dec: about +17% to +20%** (unchanged). -27.5% vs comps (n 1-3, thin); market P50.
- **January: undo Reyhan's -5% (about +5%), and about +10% on 9-14 Jan.** Every January stay sits -13% to -19% vs stored (P0-P40). 9-12 Jan is -18.6% (P0) and 11-14 Jan -15.7%; market P34-P42. The pending OBA step on 9 Jan (estimate ~164 after refresh) would cover part of 9-12 Jan.
- `recommend` +10% (P14) is adopted for 13-16 Dec, 20-24 Dec and 9-14 Jan.

### Unsynced Airbnb 1455876748739910219 (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 10 Dec (07:13-07:25Z) | Our nights (1657; `reservations.csv` 10 Dec) |
|---|---|---|---|
| **10-13 Dec** | **£655** (218.33) (9 Dec £601) | **bookable** | **BOOKED (Airbnb 10-13 Dec, made 27 Nov), check-in today** |
| 10-12 / 10-14 Dec | £473 / £824 (9 Dec £438 / £754) | bookable | booked nights |
| **11-13 / 11-14 Dec** | **£445** from £502 / **£597** | **bookable** | 11-12 Dec BOOKED |
| **16-20 Dec** | **£764** from £877 (191.00) | **bookable** | **BOOKED (Airbnb 16-20 Dec, made 30 Nov)** |
| 16-19 / 17-20 / 18-20 / 15-19 Dec | £595 / £608 / £451 / £748 | bookable | booked nights |
| **2-4 Jan / 3-5 Jan** | **£452 / £420** | **bookable** | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)** |
| 13-15 / 13-16 / 14-16 / 14-17 / 15-17 Dec | £422 from £475 / £575 / £422 / £578 / £428 | bookable | open; 1657 sells 13-15 £362, 13-16 £490, 14-16 £360 |
| any stay with a night 19 Dec-1 Jan | n/a | **not returned (16th day)** | 20-24 Dec open on 1657 (£644) |
| **January:** 4-6 / 4-7 / 5-7 / 5-8 / 6-8 / 6-9 / 7-9 / 7-10 / 8-10 / 8-11 / **9-11 (new)** / 9-12 / 11-14 / 15-17 / 18-21 / 22-24 / 25-28 Jan; 4-11 Jan | £414 / £562 / £414 / **£556** (581) / **£409** (435) / **£575** (600) / **£427** (452) / **£593** (618) / £451 / £615 / **£450** / £616 / £623 / £453 / £616 / £459 / £618; £1,185 from £1,303 | **bookable** | all open on 1657 (min 3; 1657 sells 4-7 £508, 5-8 £504, 6-9 £522, 7-10 £520, 8-11 £520, 9-12 £502, 11-14 £514, 18-21 £517, 25-28 £514; 4-11 £920) |

- **Is 1455 still selling the booked Dec/Jan nights? Yes (day 41).** 10-13 Dec rose £601 -> £655 and covers tonight's check-in; 11-14 Dec £597, 16-20 Dec £764, 18-20 Dec £451, 2-4 Jan £452, 3-5 Jan £420 unchanged. Nights to close on 1455: **11-12 Dec, 16-19 Dec, 2-3 Jan** (10 Dec now in progress).
- **January: every night open and bookable on 1455**; a booking there would not reach Smoobu. Five January stays fell £25 overnight (5-8, 6-8, 6-9, 7-9, 7-10 Jan).
- **Price position:** `quality_premium(4.69, 4.83)` = **-0.056** -> **about -6% vs comp median**. 1455 sits -14% to +4% vs stored: 13-16 Dec -13.7% (P0); 4-7 Jan -7.9%; 8-11 Jan +3.0%; 9-12 Jan -0.1%; 11-14 Jan +2.1%; 25-28 Jan +3.5%. It asks 13-23% more than 1657 on shared stays (13-16 Dec £575 vs £490, +17.3%; 9-12 Jan £616 vs £502, +22.7%; 11-14 Jan £623 vs £514, +21.2%). **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich (blocked on purpose; numbers only)
- `prices.csv` 10 Dec, every night `Blocked`: 11 Dec 231 -> **213**, 12 Dec 205 -> 192, 15-17 Dec 172/194/199 -> 182/188/203, 19 Dec 227 -> 254, 22-23 Dec 217/219 -> 201/200, 28-31 Dec 297 -> 291-295, 9 Jan 209 -> 199. No P07 PriceLabs log on 8-10 Dec.
- **Like-for-like comps: NOT AVAILABLE** (no stored set). 1BR band within 1.0 km, search party 3: 11-12 Dec n 0; 11-13 Dec n 1 (£241.50); 15-17 Dec n 4, median £146 (117 / 120 / 172 / 241.5); **9-11 Jan n 4, median £141.50 (107.5 / 138 / 145 / 176.5)**; 8-10 Jan n 4, £149.
- **PriceLabs market only (labelled):** 11 Dec **P80**, 12 Dec P76, 15-17 Dec P78, 9-11 Jan **P86**. Nothing proposed (policy).

## Priority 4: P01 Bowsprit Point (blocked; numbers only)
- **Still `Blocked`.** Room 18/19/20 Dec **234/250/217** (9 Dec 243/263/227); 11-12 Dec 239/242; 27 Dec 296. Not returned on Airbnb. No P01 log on 8-10 Dec.
- Comps: 18-20 Dec stored **£339** (n 3), band £332.50 (n 6); 18-21 Dec stored £314 (n 7), band £312 (n 15); 15-17 Dec stored £305.50 (n 5); 9-11 Jan stored £257 (n 5), band £241 (n 21).
- `quality_premium(4.75, 4.81)` = -0.024 (4 reviews): about -2% vs median. Market P54 (18-20 Dec), P38 (9-11 Jan). Nothing proposed; nights after 20 Dec are after the handback (policy).

## Priority 5: P09 Torrent Lodge (handed back; numbers only)
- Stored medians: 11-13 Dec £166.50 (n 2), 15-17 Dec £166.50 (n 4), 18-20 Dec £168 (n 3), 9-11 Jan £200.50 (n 1; band £160.75, n 10), 7-9 Jan £182.50 (n 2).
- Room (Blocked): 15-17 Dec 136/138 (9 Dec 139/141); 9-10 Jan 146/127; 19 Dec 174 -> 180; 30 Dec 238 -> 246.
- `quality_premium(5.0, 4.535)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (blocked) | stored 257-339 (n 3-7) | n/a; market P54 18-20 Dec | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 38%/25% | raise-signal | about -2% vs median (numbers only) |
| P04 (synced 1657) | 13-16 Dec 163.33; 13-15 Dec 181; 20-24 Dec 161; 9-12 Jan 167.33; 11-14 Jan 171.33; 25-28 Jan 171.33 | stored 194-222 (n 1-7) | **P0 in December; P0-P40 in January** | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 60%/30% vs 27%/16% | raise +10% (both) | **-15% to 0% vs median: 13-16 Dec about +15-20%; 20-24 Dec about +17-20%; January undo Reyhan's -5%, 9-14 Jan about +10%** |
| P04 unsynced 1455 | 187-226 on 10 Dec-28 Jan, incl. booked 10-13 Dec 218.33, 16-20 Dec 191, 2-4 Jan 226, 3-5 Jan 210 | | -14% to +4% vs stored | 4.69 | 26 | -0.056 | | | about -6% vs median (where it sits); **close 11-12 Dec, 16-19 Dec, 2-3 Jan now**; January open: map, close or unlist |
| P07 | blocked on purpose; room 11/12 Dec 213/192 | comps NOT AVAILABLE; 1BR band £141.50-146 | market P76-P86 (PriceLabs) | n/a | n/a | n/a | 100%/100% (blocked) | n/a | nothing proposed (policy) |
| P09 | handed back | 166.50-200.50 (n 1-4) | n/a | 5.0 vs 4.535 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 39%/25% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable from 15 Dec (day 6)**: 15-18 Dec 244.67; 18-21 Dec 261.67; 21-24 Dec 259.67; 23-26 Dec 270.33; 11-14 Jan 227 | stored 210-307.5 (n 2-5); band 222-325 (n 6-28) | stored P50-P67; band P17-P61 | 4.27 vs 4.86 | 15 vs 26 (-11) | -0.15 | 50%/25% vs 41%/27% | **hold** (P50) | **Handback-aware: nothing after 13 Dec is ours. Continuing: 15-18 Dec about -10%; 18-21 Dec hold to +5%; 21-26 Dec hold (25 Dec 311 supported); 11-14 Jan about -5% more** |
| P15 | no listing of ours | reference (tables) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 10 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | Still unconfirmed and contradicted again: Reyhan set 2 Jan-28 Feb -5% on 9 Dec 15:30:02Z (third edit after the policy handback). Airbnb sells P12 from 15 Dec (13 of 15 rechecks bookable, day 6). For Corentin: confirm handback or continuing. |
| P12 25 Dec 311 | Not refreshed since 9 Dec 15:30:20Z, so OBA still +0% on 25 Dec; expected ~296 after refresh (estimate). Inside the supported range either way. |
| **t-p04-doublebook** | **Not fixed (day 41).** 1455 still sells booked 10-13 Dec (£655), 11-14 Dec (£597), 16-20 Dec (£764), 18-20 Dec (£451), 2-4 Jan (£452), 3-5 Jan (£420). Closed 19 Dec-1 Jan (day 16). Open across January (new 9-11 Jan £450). |
| **a-reyhan / P04** | Min 2 on 13-15 Dec still live (policy min 3): confirm or revert. **New: January DSO -2% -> -5% (9 Dec 15:32:28Z)**; comp evidence (-13% to -19% vs stored) supports removing it: confirm or revert. |
| P04 9 Jan 135 -> 132 | Reyhan's -5% DSO. Not refreshed since 9 Dec 15:32:46Z, so the 30-day OBA step (-15% -> +5%) is still pending on 9 Jan (estimate ~164 after refresh). |
| P01 / P07 / P09 | Blocked / handed back; numbers only. |
| Comp sets | No comp replaced; same four never returned (day 7). |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-10 07:06:53-07:45:47Z. "9 Dec x" = same comp and stay on 9 Dec where it differs by more than £1. `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable). Full source for every row: `data/snapshots/2026-12-10/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each row with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators from listing-page reads on 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 27 Dec-29 Dec | 27 Dec-30 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | 205 | – | – | – | – | – | – | – | – | – | – | – | 256.67 | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 367 (9 Dec 359) | 309 | 257 | 262 (9 Dec 247) | 244 (9 Dec 232) | 232 (9 Dec 235) | 237 | 244 | 307* | 405 | 507* | 709 | 392 (9 Dec 384) | 339 (9 Dec 362) | 367 (9 Dec 435) | 384.33 (9 Dec 429.67) | 357 (9 Dec 329) | 339 | 517 (9 Dec 509) | 335.67 | 354 | 657 (9 Dec 654) | 681* (9 Dec 677.67) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (174) | none listed | – | – | 239* | 257 | 236.5* (9 Dec 238) | 216.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.85 (59) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 356 (9 Dec 374.33) | – | – | – | 314 (9 Dec 311.67) | – | – | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 382.67 | – | – | – | 382.67 | – | – | 382.67 |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | 305.5 (9 Dec 311) | 346 | 346 | 346 | 346 | 346 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | – | 272* | 232 | 232 | 222 | 212 | 212 | 212 | 212 | – | – | – | – | – | 280.5 | – | 287.5 | 290.5 | – | 289.33 | 289 | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.84 (19) | Lift | – | 295 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | – | – | – | – | – | 335 | – | – | – | – | – | – | 345 | 336.67 |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | – | 405.5 (9 Dec 472) | – | – | 375 | – | – | – | – | – | – | – | – | – | 497.5 (9 Dec 533) | 518.33 (9 Dec 556.33) | 441 (9 Dec 539.5) | 441 (9 Dec 528) | 509 (9 Dec 545.5) | 433 (9 Dec 524) | 441 (9 Dec 534) | – | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 284.67 | – | – | – | 281 | – | – | 292.33 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **367** (1) | **305.5** (5) | **257** (5) | **262** (5) | **259.5** (6) | **232** (5) | **256** (4) | **228** (4) | **275** (3) | **405** (1) | **507** (1) | **709** (1) | **392** (1) | **339** (1) | **351** (4) | **382.67** (5) | **357** (3) | **339** (3) | **513** (2) | **314** (7) | **354** (3) | **501** (2) | **359.67** (4) |
| **Band median (n)** | | | | | 342 (4) | 295 (13) | 241 (21) | 256.25 (24) | 244 (25) | 232 (25) | 247 (23) | 234.25 (26) | 231.5 (19) | 313 (15) | 326 (7) | 390 (3) | 391 (6) | 339 (7) | 367 (11) | 333.33 (17) | 324.25 (8) | 332.5 (6) | 429 (7) | 312 (15) | 328.25 (6) | 396.75 (8) | 382.67 (11) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 21 Dec-23 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 22 Dec-24 Dec | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 260.67 (9 Dec 268.33) | – | 236 | – | – | 236 | – | – | 244.33 | – | 252.33 | 252.33 | 244.33 | 236 |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | 270 | 270 | 225 | 225* | 225 | 225 | 225 | 225 | 225 | 225 | 225 | – | – | – | – | – | – | 270 | – | – | – | – | 270 | 270 | 270 | 270 | 270 | 270 | 270 | 270* | 270 | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 202.57* | 225 | 225 | – | 225* | 225 | 225 | 225 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (30) | Free parking/Superhost/Guest fav | – | 109 (9 Dec 118) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 125.67 (9 Dec 131) | – | – | – | 133.33 (9 Dec 140.33) | 109.29 (9 Dec 114.29) | 126 (9 Dec 131.33) | 127.33 (9 Dec 133) | – | 129 (9 Dec 135.67) | 129.67 (9 Dec 135.67) | – | 134.33 |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | 195 | 218 | 230.5* (9 Dec 250) | 217.5* (9 Dec 237.5) | 205 (9 Dec 225) | 205 (9 Dec 225) | 205 (9 Dec 225) | 205 (9 Dec 225) | 217.5 (9 Dec 237.5) | 230 (9 Dec 250) | – | – | – | – | – | – | – | 195 (9 Dec 205) | – | – | – | – | – | – | 195 | 193.33 | – | – | – | – | – | – | – | – | – | – | 203.33 (9 Dec 223.33) | 203.33 (9 Dec 223.33) | – | 230.5 (9 Dec 250) | 203.33 (9 Dec 223.33) | 172.43 (9 Dec 192.71) | 203.33 (9 Dec 223.33) | 211.67 (9 Dec 231.67) | – | 220.33 (9 Dec 240) | 220.33 (9 Dec 240) | 212 (9 Dec 231.67) | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | 222 | 199 | 199 | 199 | 203 | 207 | 207 | 207 | 207 | – | – | – | – | 228 | – | 222 | 222 | – | – | – | – | – | 222 | 222 | 222 | 222 | 222* | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199* | 189.43 | 204.33 | 201.67 | 222 | 199 | 199 | 199 | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.84 (31) | Parking (in name) | – | – | 182 | 196 (9 Dec 187) | 191 | 177 (9 Dec 185.5) | 177 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 168 | – | – | 168 | – | 168 (9 Dec 173.67) | 177.33 | – | 180.67 | 180.67 (9 Dec 174.67) | 171.33 | 168 |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | – | 205 (9 Dec 210) | 209.5 | 217 | 209.5 | 202 | 202 | 202 | 212 | 222 | – | – | – | – | – | – | – | – | – | – | – | – | – | 205 (9 Dec 210) | 188.33 (9 Dec 193.33) | 205 (9 Dec 210) | 188.33 (9 Dec 193.33) | – | – | – | – | – | – | – | – | – | – | 185.33 | – | – | – | 185.33 | 155 | 185.33 | 190.33 | – | 195.33 | 195.33 | 190.33 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **181** | **163.33** | **180** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **172.33** | **161** | **173** | not bookable | not bookable | **169.33** | **171.33** | not bookable | not bookable | **171.33** | **131.43** | **168** | **174** | not bookable | **173.33** | **173.33** | **167.33** | **172.33** |
| 1455876748739910219 (unsynced, ours) | | | | | **222.5** | **214** | **225** | **225.5** | **213.5** | **204.5** | **207** | **207** | **210** | **226** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **218.33** | **236.5** | **206** | **199** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **187.33** | **207.67** | **226.5** | **229.5** | **206** | **169.29** | **185.33** | **191.67** | not bookable | **197.67** | **205** | **205.33** | **205.33** |
| **Comp median (n)** | | | | | **270** (1) | **205** (5) | **209.5** (5) | **217** (5) | **209.5** (5) | **203** (5) | **205** (5) | **206** (4) | **209.5** (4) | **219.75** (4) | **227.5** (2) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **246** (2) | **195** (1) | n/a (0) | n/a (0) | n/a (0) | **270** (1) | **222** (3) | **222** (3) | **213.5** (4) | **207.67** (4) | **246** (2) | **246** (2) | **246** (2) | **246** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **260.67** (1) | **203.33** (5) | **203.33** (5) | **212** (2) | **225** (3) | **199** (7) | **172.43** (5) | **194.33** (6) | **201.67** (7) | **222** (1) | **199** (7) | **199** (7) | **205.5** (6) | **199** (5) |
| **Band median (n)** | | | | | 270 (1) | 202.5 (10) | 204.5 (10) | 184.5 (7) | 199 (7) | 203 (9) | 206 (8) | 206 (8) | 205 (7) | 184.5 (8) | 182 (5) | n/a (0) | 183.5 (2) | 179.75 (4) | 202 (4) | 171.33 (3) | 222 (3) | 222 (3) | 194 (3) | n/a (0) | 237.5 (1) | n/a (0) | 270 (1) | 226 (6) | 226 (6) | 216 (8) | 209.33 (8) | 177.38 (6) | 229.75 (4) | 196.67 (5) | 231 (4) | 222 (3) | 222 (3) | 222 (3) | 182.33 (5) | 183.5 (5) | 207.83 (4) | 175.83 (12) | 197.83 (12) | 177.25 (8) | 195.75 (10) | 191.17 (12) | 133.85 (14) | 158.67 (12) | 172.67 (15) | 205 (6) | 163.83 (14) | 184.67 (14) | 197.83 (12) | 178.67 (11) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-18.5%) | P0 (-26.4%) | P0 (-15.7%) | – | – | – | – | – | – | P0 (-22.4%) | P0 (-27.5%) | P0 (-22.1%) | – | – | P20 (-16.7%) | P20 (-15.7%) | – | – | P28 (-13.9%) | P20 (-23.8%) | P17 (-13.5%) | P14 (-13.7%) | – | P14 (-12.9%) | P14 (-12.9%) | P0 (-18.6%) | P40 (-13.4%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | 168 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 168* | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 165 | 165 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | – | 164.5 (9 Dec 155) | – | – | – | – | – | – | – | – | 187 (9 Dec 198.5) | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | – | 248.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5* | – | – | – | 248.5 | 248.5 | 248.5 | 244.67 | 248.5 | 248.5* | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | 156.5* (9 Dec 174) | – | – | – | – | – | – | – | 161 | – | – | 210.5 (9 Dec 215) | 199.5 (9 Dec 204) | 187.5 (9 Dec 189.5) | 175 (9 Dec 178.33) | – | – | 221 (9 Dec 224.5) |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.65 (17) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 242.67* (9 Dec 245) | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **166.5** (2) | **166.5** (4) | **200.5** (1) | **200.5** (1) | **182.5** (2) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **161** (1) | n/a (0) | n/a (0) | **229.5** (2) | **199.5** (3) | **218** (2) | **242.67** (3) | **168** (3) | **168** (3) | **221** (1) |
| **Band median (n)** | | | | | 168 (3) | 163.75 (6) | 160.75 (10) | 175 (9) | 174.5 (11) | 175 (7) | 164 (11) | 150 (11) | 142.25 (8) | 167.75 (6) | 202 (3) | 206.5 (3) | 235.5 (5) | 208 (7) | 187.5 (5) | 168.33 (6) | 186.5 (8) | 165 (3) | 221 (3) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 15 Dec-20 Dec | 16 Dec-19 Dec | 14 Dec-21 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 187.5 | 212.5 (9 Dec 237.5) | 237.5* | 237.5 | 237.5 | 237.5 | 237.5 | 237.5* | 255 (9 Dec 237.5) | 280 (9 Dec 287.5) | 287.5 (9 Dec 337.5) | 287.5 (9 Dec 337.5) | 262.5 (9 Dec 337.5) | 262.5 (9 Dec 337.5) | 262.5 (9 Dec 337.5) | 250 (9 Dec 325) | 237.5 (9 Dec 287.5) | 212.5 (9 Dec 237.5) | 275 (9 Dec 337.5) | 200 (9 Dec 225) | 200 (9 Dec 225) | 190 (9 Dec 215) | 200 (9 Dec 225) | 177 (9 Dec 200.71) | 200* (9 Dec 225) | 216.67 (9 Dec 258.33) | 250 (9 Dec 325) | 250 (9 Dec 325) | 233.78 (9 Dec 261.67) | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 365 | – | – | – | 291.67 | 291.67 | 310.2 | 316 | 258.71 | 352 | 346 | 346.67 | 383.33 | – | 352.67* | 346.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 169.67 (9 Dec 172.33) | 170 (9 Dec 176.33) | – | – | – | – | – | 195 (9 Dec 193.33) | – | – | – | 142.33 (9 Dec 140.67) |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.86 (21) | Superhost/Guest fav | – | 210 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 210 | 210 | – | – | – | – | – | – | – | – | 225 | 220 |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 (earlier read) | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1035 | 1035 (9 Dec 1085) | 1035 (9 Dec 1060) | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1032.33 | 1035 | 1035 | 1035 | 1032.33 | 1032.33 | 1030.2 | 1032.33 | 879.29 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 878.78 | 1032.33 (9 Dec 1049) | 1032.33 (9 Dec 1082.33) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | 282 | – | – | 282 | 282 (9 Dec 284.5) | 282 (9 Dec 283.5) | 282 (9 Dec 286) | – | – | – | – | – | – | – | – | 282 | – | – | 282 | 283 | – | 292.33 (9 Dec 290.67) | – | – | – | – | – | – | 282 (9 Dec 283.67) | 282 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **270.33** | not bookable | not bookable | **305** | not bookable | **244.67** | **233.2** | **252** | not bookable | **261.67** | **260.33** | **259.67** | **280.33** | not bookable | **225.67** | **227** |
| **Comp median (n)** | | | | | **187.5** (1) | **212.5** (3) | **237.5** (1) | **237.5** (1) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **255** (1) | **280** (1) | **287.5** (1) | **287.5** (1) | **262.5** (1) | **262.5** (1) | **262.5** (1) | **307.5** (2) | **259.75** (2) | **212.5** (1) | **275** (1) | **210** (5) | **210** (5) | **250.1** (2) | **292.33** (3) | **217.85** (2) | **276** (2) | **281.33** (2) | **250** (3) | **316.66** (2) | **233.78** (1) | **253.5** (4) | **225** (5) |
| **Band median (n)** | | | | | 372.5 (3) | 228 (14) | 241.5 (17) | 251.5 (18) | 249 (16) | 237.5 (19) | 237.5 (17) | 241.25 (16) | 254.75 (14) | 280.5 (13) | 315 (12) | 382.75 (6) | 305 (10) | 279.5 (11) | 293.25 (12) | 278.67 (15) | 286 (10) | 299 (7) | 309.25 (8) | 233.67 (17) | 224.67 (17) | 237 (12) | 274.5 (12) | 247.07 (12) | 325.34 (6) | 303.34 (8) | 269.34 (14) | 288.67 (13) | 259.56 (9) | 225 (20) | 222 (28) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P50 (-12.1%) | – | – | P100 (+10.9%) | – | P60 (+16.5%) | P50 (-6.8%) | P33 (-13.8%) | – | P50 (-5.2%) | P50 (-7.5%) | P67 (+3.9%) | P50 (-11.5%) | – | P50 (-11.0%) | P60 (+0.9%) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no Airbnb listing id of ours on file); reference band only, 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 9 Jan-11 Jan | 11 Dec-12 Dec | 11 Dec-13 Dec | 10 Dec-12 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 141.5 (4) | n/a (0) | 241.5 (1) | 241.5 (1) | 146 (4) | 149 (4) | 145 (5) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | 111 | 203 | 195.5 (9 Dec 218) | 183 | 170.5 | 170.5 | 170.5 | 170.5* | 183 | – | – | – | – | – | – | 137 | 156 | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 152 (9 Dec 160) | 135 | 147.5 | 160 | 147.5 | 135 | 135 | 135 | 135* | 147.5 | 160 | – | – | – | 135 | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | – | 167.5 | 167.5 | 167.5 | 167.5 | 167.5* | 167.5 | 167.5 | 167.5 | – | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | 145 | 181 | 181 | 181 | 181 | 181 | 181 | 181* | 181 | – | – | – | 163 (9 Dec 181) | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (206) | Garden view/Lift/Paid parking off/Superhost | – | 138.5* | 125.5 | 125.5 | 124 | 122.5 | 122.5 | 122.5 | 149* | 175.5 | – | – | 140.5 | 140.5* | 140.5 | 131.67 | 140.5 | 140.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **152** (1) | **138.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | **140.5** (1) | **151.75** (2) | **137.75** (2) | **131.67** (1) | **138.75** (2) | **148.25** (2) | n/a (0) |
| **Band median (n)** | | | | | 152.5 (2) | 137.25 (8) | 149.5 (11) | 167.5 (11) | 147.5 (11) | 135 (9) | 143 (12) | 143 (10) | 142 (5) | 175.25 (8) | 160 (3) | n/a (0) | 181.75 (4) | 163 (7) | 148 (8) | 148 (5) | 144 (5) | 150 (3) | 188.5 (3) |

Data gaps:
- Booking.com: NOT CHECKED (not loaded; no bot-check bypass). Comp prices are Airbnb only.
- Four stored comps not returned on any stay (P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413), day 7. Inactivity NOT VERIFIED; not replaced.
- P12 29297702 shows a placeholder-like price and is excluded from the medians.
- Christmas stored medians are thin: P04 n 1-3, P12 n 2-3 (bands P04 n 3-6, P12 n 6-15).
- P07: no stored comp set and no Airbnb id of ours on file; market percentiles PriceLabs only.
- P12 25 Dec ~296 and P04 9 Jan ~164 after the next refresh: estimates (both listings last refreshed 9 Dec ~15:30Z).
- P12 January -2 to -3% vs the -5% DSO: not reason-checked (only 24-25 Dec reasoned for P12).
- Cancellation policies of comps: NOT CHECKED. Airbnb guest fee on AS SOLD rows not added (host-only fee assumed, NOT VERIFIED).
