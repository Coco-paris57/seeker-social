# Competitor positioning: EAST batch (D = 2026-11-29)

Batch: P01, P04, P07, P09, P12, P15.
- **P07** is blocked on purpose (policy `intentional_blocks`). Not analysed.
- **P15** has no listing of ours. Reference only.
- Nights after a handback are not inventory (policy `handbacks`: P01 last night 20 Dec; P09 26 Nov, passed; P12 13 Dec). P09 and P12 Christmas stays are comp trend only.

**Method** (same as 26-28 Nov; scripts copied from scratchpad `east28/bin` to `east29/bin`; only dates and paths changed)
- **Comp ids:** the same set as 28 Nov (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced today.**
  - P04 1733027244747346716 and 1387112821878102742: not returned on any of 37 stays (29 Nov-4 Jan), **tenth day**; the 0.3 km box checks had 0 errors. Kept; inactivity NOT VERIFIED. P04 still has 5 live comps (below the 6 minimum).
  - Not returned on any stay today, kept as booked: P01 852256049507701872; P09 958156921765583815; P12 1670196516322802487 (sixth day); P15 1371771992549776701, 1528442618668335413, 1444741453093610023. **P12 53017356 is back** (returned on 4 stays, 30 Nov-4 Dec).
  - P12 29297702 still shows a placeholder-like price (£1,032-1,060/n; £880.71/n on 7-14 Dec). Kept out of the stored medians. It also sits inside the 7-14 Dec reference band (see P12).
- **Access:** public Airbnb search pages. 87 wide searches with pagination, 0 failures (07:20:07-07:38:20Z). Then 544 comp/stay checks in a 0.3 km box (07:21:01-07:39:28Z): 7 hits, 0 errors. Box sizes: 2.5 km P04, 1.8 km P09, 1.3 km the rest. Search party 4 for 2BR, 3 for 1BR. **Booking.com: NOT CHECKED.**
- **Price basis = what guests see:** the Airbnb all-in total / nights, after discounts, with cleaning and Airbnb fees **included**; no separate taxes are shown. Ours are priced the same way. PriceLabs/Smoobu (`prices.csv` 29 Nov) are **room only, cleaning excluded**. Stays of 7+ nights include the 15% weekly discount (policy).
- **Stays (same dates for comps and us):** midweek **1-3 Dec**; next Fri-Sun **4-6 Dec**; 30 days out **29-31 Dec** (new; was 28-30 Dec); trend 18-20, 20-22, 23-25, 24-26, 25-27, 26-28 Dec. P04: the same 28 extra stays as 28 Nov, except the closure check 28 Nov-2 Dec is now 30 Nov-2 Dec. P12: the same 12 extra stays (30 Nov-4 Dec block, 7-14 Dec and its sub-stays). P01: 18-20, 18-21, 19-21 Dec.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews, inside the radius. Ours and anything over £1,000/n are excluded. P04's 1531... operator units count as one ("op").
- **"Supported room"** = band median x 0.85-1.00 (the `quality_premium` range), converted back to room with each stay's own Airbnb all-in / room ratio. Approximate.
- **Data written:** `data/snapshots/2026-11-29/comps.csv` was absent at 07:21Z. Under `flock` on `.comps.csv.lock` I copied it forward from 28 Nov (31,573 records, byte-identical, `filecmp`). Under the same lock I **appended 1,325 rows**: 644 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with a blank price), 488 `east-refband` (`Pxx:band`), 193 `east-ours` (`Pxx:ours`: Airbnb all-in rows incl. 1455, plus PriceLabs room rows). The file had 34,902 records after the append (other agents also write to it). All rows have 11 columns.
- **PriceLabs (read-only):** (1) `get_listing_date_overrides` P04 29 Nov-10 Jan; (2) `get_listing_date_overrides` P12 29 Nov-14 Dec; (3) `get_user_logs` (listing; P01, P04, P09, P12; 27-29 Nov); (4-6) `get_neighbourhood_data` detail for P12, P04, P01 (saved to scratchpad `east29/dl/nd_*_detail.json`). **Process breach:** calls 1 and 2 went out in the same message, so they ran in parallel. That breaks the "one at a time" rule. Both were reads and both returned 200. Calls 3-6 ran one at a time.
- **Smoobu: not called.** Prices come from `prices.csv` and reservations from `reservations.csv` (29 Nov). The reservations for P01, P04 and P12 are the same as on 28 Nov.

## What changed since 28 Nov (this batch)
**1. CRITICAL (day 30 of t-p04-doublebook): the unsynced P04 Airbnb 1455876748739910219 still sells nights that are booked on the synced 1657. Nobody blocked 10-12 Dec on it overnight.**
- P04 10-13 Dec is booked on the synced Airbnb 1657859794156786222 (made 27 Nov, £378.67 room + £142 cleaning, `reservations.csv` 29 Nov). 1657 is closed for it: not returned in the wide search (07:24:34-07:24:55Z) or the 0.3 km box on 10-13, 10-12, 11-13, 12-13, 10-14 and 11-14 Dec.
- **1455 is bookable for the same nights** (wide search, checked 2026-11-29 07:24:34-07:24:55Z): **10-13 Dec £601**, **10-12 Dec £438** (struck from £494), 11-13 Dec £445 (from £502), 10-14 Dec £754, 11-14 Dec £597. 12-13 Dec (1 n) is not returned. **Every 1455 price matches 28 Nov to the pound, so nothing on that listing has changed.**

**2. 1455 is still closed from the night of 20 Dec** (fifth day). 18-20 Dec is bookable at £451 (from £509). 1455 is not returned on 14-22, 19-22, 20-23, 21-24, 20-26, 20-27 Dec or any Christmas default stay. Meanwhile the synced 1657 sells **20-26 Dec at £861** (struck from £941) and 20-27 Dec at £908. Whether 1455 holds a booking from 20 Dec: NOT VERIFIED (public pages only).

**3. No new PriceLabs edits.** `get_user_logs` for 27-29 Nov returns only Reyhan's three 27 Nov overrides: P04 6-26 Dec -5% min 3 at 15:02:33Z; P12 30 Nov-6 Dec -2% min 2 at 14:56:39Z; P12 7-10 Dec -2% min 2 at 14:56:54Z. The override lists for P04 and P12 are identical to 28 Nov (P12 11-13 Dec still min 3 with no price; 14 Dec -5%). **So nobody applied the proposed -7%/-10% on P12 or any new P04 cut. The overnight moves came from the PriceLabs engine.** Why the engine moved: NOT VERIFIED (pricelabs agent).
- In the same pull the PriceLabs NL market median for P12 fell 2-3%: 30 Nov-3 Dec P50 205.7 to 199.7; 7-14 Dec 218.0 to 213.7. P04's did not fall: 6-9 Dec P50 was 151.3 and is now 152.3. So a falling market explains at most part of P12's move, and none of P04's.

**4. P12 is down about 8% overnight on its open nights, and the Airbnb card followed.**
- Room 30 Nov-3 Dec: 252/261/275 to **249/234/245**. Room 7-13 Dec: 262/266/264/265/279/284/265 to **240/243/246/247/271/270/244** (£1,885 to £1,761, -6.6%).
- Airbnb: 30 Nov-3 Dec £742 to **£707** (-4.7%). 7-14 Dec £1,575 to **£1,498** (£214/n, struck from £1,735; -4.9%).

**5. P04's ~-5.6% overnight did NOT reach 13-26 Dec. It hit 6-12 Dec and late-Dec booked nights.**
- 6-9 Dec room 163/164/165 to **151/151/153** (-7.5%), and the Airbnb card 6-9 Dec £519 to **£491**.
- 13-14 Dec went **up** (141/135 to 158/152). 15-26 Dec is within £1 of 28 Nov.
- The P04 Airbnb cards are within £1-£9 of 28 Nov on every 13-26 Dec stay: 14-22 Dec £975 to £992; 17-20 Dec £472 to £475; 20-26 Dec £858 to £861.

**6. Comps mostly held.** 127 of 161 like-for-like comp/stay prices are within £1 of 28 Nov. The real moves of £10 or more (excluding 29297702's placeholder churn):
- P01 41905186 is down £33-47 on 18-22 Dec (18-20 Dec 410 to 377).
- P01 1418178473526356202 1-3 Dec 401 to 390.
- P12 1120913156789373408 11-14 Dec 222 to 233.33.
- P15 49353522 is down £10-15 on 18-22 Dec.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 29 Nov)
These are market bands, not comps. "Ours" = the PriceLabs room price (`final_price` = `prices.csv`). Compsets: P12 NL 2-3BR (129); P04 NL 1-3BR (185); P01 NL 1-3BR (284). Basis "Host-only fee"; horizon not stated. Percentiles are interpolated.

| Ref | 2BR summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 29 Nov) | Ours vs daily market (stay average P25/P50/P75/P90) |
|---|---|---|---|
| P12 | 166/204/235/290 (116) | 63% / 82% vs 43% / 31% | **30 Nov-3 Dec £242.67 (164.7/199.7/251.7/300.7): P71** (28 Nov P78); 30 Nov-4 Dec £244.25: P69. **7-14 Dec £251.57 (172.7/213.7/268.0/319.4): P67** (28 Nov P75); 7-10 Dec £243: P67; 8-11 Dec £245.33: P66; 10-14 Dec £258: P67; 11-14 Dec £261.67: P69 |
| P04 | 140/175/210/247 (90) | 37% / 28% vs 24% / 17% | **6-9 Dec £151.67 (122.0/152.3/200.7/239.3): P49** (28 Nov P56); 7-10 Dec £151.33: P50. 10-13 Dec as priced now £163: P52 (as sold £126.22: below P25). **13-16 Dec £148.67: P45**; **14-22 Dec £143.88 (129.8/156.8/204.2/236.9): P38**; **17-20 Dec £144.67: P35**; **20-26 Dec £147.83 (132.3/165.5/211.0/258.7): P37**; 23-26 Dec £150.33: P35 |
| P01 | 217/260/333/440 (143) | 100% / 100% vs 38% / 27% | **18-20 Dec (blocked) £274.5 (198.5/231.0/314.5/441.0): P63**; 18-21 Dec £264: P60 |

- P12 `prices_with_default_customization` vs final: 30 Nov-3 Dec £166.7 vs £242.7 (+46%); 7-14 Dec £222.4 vs £251.6 (+13%).
- P04 default vs final: 6-9 Dec £189.3 vs £151.7 (-20%); 14-22 Dec £175.6 vs £143.9 (-18%); 20-26 Dec £186.3 vs £147.8 (-21%). The -5% override explains only part of it. NOT VERIFIED (pricelabs agent).

## Priority 1: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours is 4.33 from 12 reviews (unchanged); the comp median is 4.83 from 27 reviews (gap -15). **Supported: -15% to 0% vs band median.**
- Booked next 30/60: 37% / 28% vs market 24% / 17% (60-day was 32% on 28 Nov). `recommend` = **raise +10%** at both horizons (median comp percentile P0).
- Open nights: 2 Dec (1 n, +200%, deprioritised), **6-9 Dec (4 n)**, **13-26 Dec (14 n, min 3)**.

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)

| Listing | Stay | Airbnb total | £/n all-in | Status (checked 29 Nov) | Our nights (synced 1657; `reservations.csv` 29 Nov) |
|---|---|---|---|---|---|
| **1455 (unsynced, 4.69 (26))** | **10-13 Dec** | **£601** | **200.33** | **bookable** (wide 07:24:34Z) | **BOOKED (Airbnb, made 27 Nov)**; 1657 not returned (wide + box) |
| 1455 | **10-12 Dec** / 11-13 Dec / **11-14 Dec** / 10-14 Dec | **£438** (from £494) / £445 (from £502) / **£597** / £754 | 219.00 / 222.50 / 199.00 / 188.50 | bookable (07:24:38-07:24:55Z) | 10-12 Dec booked; 13 Dec open |
| 1455 | 12-13 Dec (1 n) | n/a | n/a | not returned | booked |
| 1455 | 6-9 / 6-10 / 7-10 Dec | £590 / £744 / £585 | 196.67 / 186.00 / 195.00 | bookable | open; 1657 sells at £491 / £605 / £490 |
| 1455 | 13-16 / 14-17 / 15-19 / 16-19 / 17-20 / 18-20 Dec | £575 / £578 / £748 / £595 / £608 / £451 | 191.67 / 192.67 / 187.00 / 198.33 / 202.67 / 225.50 | bookable | open; 1657 sells at £484 / £468 / £569 / £465 / £475; 1657 does not offer 18-20 Dec (min 3) |
| 1455 | **any stay including the night of 20 Dec or later** (14-22, 19-22, 20-23, 21-24, 20-26, 20-27 Dec, Christmas defaults) | n/a | n/a | **not returned** | **open and selling on 1657** (20-26 Dec £861; 20-27 Dec £908) |
| 1455 | 30 Nov-2 Dec, 3-6 Dec, 27 Dec-4 Jan; 1-3, 4-6 Dec | n/a | n/a | not returned | sold |

- **Is 1455 still selling 10-13 / 11-14 Dec? Yes.** At 07:24Z on 29 Nov it offered 10-13 Dec at £601 and 11-14 Dec at £597, plus 10-12, 11-13 and 10-14 Dec. Every price is the same as on 28 Nov. Nothing was blocked overnight.
- **Is it still closed from 20 Dec? Yes,** for the fifth day.
- 1455 is 20-32% above 1657 on the stays both sell: 6-9 Dec £590 vs £491 (+20.2%); 17-20 Dec £608 vs £475 (+28.0%); 15-19 Dec £748 vs £569 (+31.5%).

### 10-13 Dec as sold vs like-for-like comps
- As sold: £378.67 room (£126.22/n) + £142 cleaning = **£173.56/n before any Airbnb guest fee**.
- Same stay today: stored comp 1601606251010507286 **£202.33** (n 1), so ours is **-14.2%**. Band op **£196.67** (n 3), so ours is **-11.7%** (P0). Our own 1455 sells it at £200.33. The room was below market P25.
- That sits inside the -15% quality floor. About +7% (about £25) was left on the table. Unchanged since 27 Nov.

### Open December stays: 13-26 Dec and 6-9 Dec after the overnight move (Airbnb cards, 29 Nov)

| Stay | Ours, Airbnb all-in £/n (28 Nov) | Room (PL = Smoobu) | Stored median (n), vs | Band op median (n), vs | Pctl in band | Supported room £/n (vs today) | Market pctl |
|---|---|---|---|---|---|---|---|
| **6-9 Dec** | **163.67** (173.00) | 151/151/153 (28 Nov 163/164/165) | 222 (3), -26.3% | 209.33 (6), **-21.8%** | P33 | **165-194 (+9% to +28%)** | P49 |
| 6-10 Dec | 151.25 (160.50) | 151/151/153/150 | 222 (3), -31.9% | 206 (6), -26.6% | P17 | 175-206 (+16% to +36%) | |
| **7-10 Dec** | **163.33** (172.33) | 151/153/150 | 222 (3), -26.4% | 196.67 (7), **-17.0%** | P29 | **155-182 (+2% to +20%)** | P50 |
| **13-16 Dec** | **161.33** (158.33) | **158/152**/136 (28 Nov 141/135/135) | 222 (3), -27.3% | 196.67 (7), -18.0% | P29 | 154-181 (+4% to +22%) | P45 |
| 14-17 Dec | 156.00 (151.00) | 152/136/138 | 236.5 (4), -34.0% | 209.33 (8), -25.5% | P25 | 162-191 (+14% to +34%) | |
| **14-22 Dec (8 n)** | **124.00** (121.88) | 152/136/138/140/144/150/146/145 | 207 (1), **-40.1%** | 207 (3), **-40.1%** | P33 | **204-240 (+42% to +67%, incl. weekly 15%; n 3)** | **P38** |
| 15-19 Dec | 142.25 (141.50) | 136/138/140/144 | 253.75 (3), -43.9% | 227.88 (6), -37.6% | P0 | 190-223 (+36% to +60%) | |
| 16-19 Dec | 155.00 (154.33) | 138/140/144 | 259.67 (3), -40.3% | 228.5 (6), -32.2% | P0 | 176-207 (+25% to +47%) | |
| **17-20 Dec** | **158.33** (157.33) | 140/144/150 | 245.16 (2), **-35.4%** | 240 (3), **-34.0%** | **P0** | **186-219 (+29% to +52%)** | **P35** |
| 19-22 Dec | 160.00 (159.67) | 150/146/145 | 222 (1), -27.9% | 228.5 (2), -30.0% | P0 | 178-210 (+21% to +43%) | |
| 20-23 Dec | 158.67 (158.33) | 146/145/145 | 222 (1), -28.5% | 226 (2), -29.8% | P0 | 176-207 (+21% to +42%) | |
| 21-24 Dec | 159.67 (159.33) | 145/145/150 | 222 (1), -28.1% | 216 (5), -26.1% | P0 | 169-198 (+15% to +35%) | |
| 23-26 Dec | 162.67 (161.67) | 150/151/150 | n/a (0) | 196.67 (3), -17.3% | P0 | 154-182 (+3% to +21%) | P35 |
| 23-27 Dec | 150.50 (149.75) | 150/151/150/150 | n/a (0) | 190 (3), -20.8% | P0 | 161-190 (+7% to +26%) | |
| 24-27 Dec | 162.67 (161.67) | 151/150/150 | 268.33 (1), -39.4% | 220 (4), -26.1% | P0 | 173-203 (+15% to +35%) | |
| **20-26 Dec (6 n)** | **143.50** (143.00) | 146/145/145/150/151/150 = £887 | n/a (0) | 195.33 (2), **-26.5%** | **P0** | **171-201 (+16% to +36%)** | **P37** |
| 20-27 Dec (7 n) | 129.71 (129.14) | avg 148.14 | n/a (0) | 216.86 (1), -40.2% | P0 | 211-248 (incl. weekly 15%) | |

- **13-26 Dec: about +20% on today's room is supported** (room about £170-180/n). That means reverting Reyhan's -5% and adding about +15%. The engine did not cut these dates overnight. Every stay is P0-P33 in the band and -17% to -40% vs band op, and P35-P45 in the market. The lower bound of the supported range is +3% or more on every stay (median about +16%). Christmas evidence is thinner today (stored comps n 0-1 on 20-27 Dec, band n 1-5), so I trimmed yesterday's +25% to +20%.
- **6-9 / 6-10 Dec: about +15%.** The overnight -7.5% moved it further below the band (-21.8%; 28 Nov -17.4%). The supported range is +9% to +28%. **7-10 Dec: about +10%** (supported +2% to +20%).
- `recommend` gives +10% at both horizons. I adopted larger steps for 13-26 Dec because the comp gap is about 2-3x the formula step.
- 2 Dec (1 n, +200% min 1, deprioritised): £438 vs band op £230 (n 3). Reported only.

## Priority 2: P12 Mile End, 30 Nov-3 Dec and 7-13 Dec after today's ~-8% (last week before the 13 Dec handback)
- **Quality:** `quality_premium(4.27, 4.875)` = **-0.15** (cap). Ours is 4.27 from 15 reviews (unchanged); the comp median is 4.875 from 25 reviews (gap -10). **Supported: band median x 0.85-1.00.**
- Booked next 30/60: **63% / 82%** vs market 43% / 31%. `recommend` = mechanical **raise +10%** at both horizons (median comp percentile P40). **Not adopted:** the raise branch ignores a negative `quality_premium`, the short stays already sit at or above the band median, and nothing after 13 Dec can be sold.
- Open nights: **30 Nov-3 Dec (4 n, min 2)** and **7-13 Dec (7 n; min 2 on 7-10, min 3 on 11-13)**. 4-6 Dec is booked (Booking.com, made 24 Nov); 4-7 and 3-7 Dec are correctly closed on Airbnb.
- **Cause of the ~-8%:** no override change and no log entry since 27 Nov (see item 3). The NL market median fell 2-3% on these dates. The rest: NOT VERIFIED.

| Stay | Ours, Airbnb all-in £/n (28 Nov) | Room (PL = Smoobu; 28 Nov) | Band median (n), pctl, vs | Stored median (n), pctl, vs | Supported room £/n (vs today) | Market pctl |
|---|---|---|---|---|---|---|
| **30 Nov-3 Dec** | **235.67** (247.33; £707, 28 Nov £742) | 249/234/245 (252/261/275) | 262 (9), P33, **-10.0%** | 250.67 (5), P40, **-6.0%** | 229-270 (-6% to +11%) | **P71** |
| 30 Nov-4 Dec (4 n) | 224.50 (237.00) | 249/234/245/249 | 263 (7), P14, -14.6% | 264.75 (3), P0, -15.2% | 243-286 (0% to +17%) | P69 |
| 30 Nov-2 Dec | 247.50 (258.00) | 249/234 | 250.75 (8), P38, -1.3% | 254 (3), P0, -2.6% | 208-245 (-14% to +1%) | |
| 1-3 Dec (midweek default) | 246.00 (262.50) | 234/245 | 258 (6), P17, -4.7% | 254 (3), P0, -3.1% | 214-251 (-11% to +5%) | |
| 2-4 Dec | 251.50 (266.00) | 245/249 | 259 (6), P33, -2.9% | 268.75 (2), P0, -6.4% | 216-254 (-12% to +3%) | |
| **7-14 Dec (7 n, whole week)** | **214.00** (225.00; £1,498 struck from £1,735) | 240/243/246/247/271/270/244 = £1,761 (£1,885) | 337.28 (6) as computed, **distorted**: it includes 29297702 £880.71 and 39790006 £912.86. Without those two: **282.5 (4), -24.2%** | 210.71 (1: 1077363497194834681), P100, +1.6% | n/a (band too thin) | **P67** |
| 7-10 Dec | 236.00 (251.33) | 240/243/246 | 192.5 (8), P62, +22.6% (28 Nov band 235, n 11: a cheaper mix today) | 235 (1), P100, +0.4% | 168-198 (-31% to -18%) | P67 |
| 7-11 Dec | 224.25 (239.50) | 240/243/246/247 | 228.75 (9), P44, **-2.0%** | 228.75 (1), P0, -2.0% | 212-249 (-13% to +2%) | |
| 8-11 Dec | 238.00 (253.00) | 243/246/247 | 242.67 (10), P50, **-1.9%** | 235 (1), P100, +1.3% | 213-250 (-13% to +2%) | P66 |
| 10-14 Dec | 235.00 (242.75) | 247/271/270/244 | 230.75 (12), P58, **+1.8%** | 229.5 (3), P67, +2.4% | 215-253 (-17% to -2%) | P67 |
| 11-14 Dec | 250.33 (261.33) | 271/270/244 | 240.33 (9), P56, **+4.2%** | 235 (3), P67, +6.5% | 214-251 (-18% to -4%) | P69 |

- **Is P12 now in line with Mile End 2-beds? Mostly, yes.**
  - The 3-4-night stays inside 7-13 Dec now sit -2.0% to +4.2% vs the band (P44-P58, n 9-12). On 28 Nov they were +1% to +11%. The whole week is £214/n, level with the one stored comp (+1.6%) and well under the thin band.
  - 30 Nov-3 Dec is -6.0% vs stored (n 5) and -10.0% vs band (n 9). That is inside the supported -15% to 0%.
  - In the PriceLabs market the room is now P66-P71 (28 Nov P74-P78).
- **Supported now:** hold 30 Nov-3 Dec and 7-10 Dec. **About -5% more on 11-13 Dec only** (11-14 Dec is +4.2% vs band and +6.5% vs stored, against a 0% quality ceiling; supported room -4% to -18%). Yesterday's "about -8%" has been delivered on 7-10 Dec (-8.0% room, -6.1% Airbnb card). It has only partly reached 11-13 Dec (271/270/244 vs 279/284/265, -5.2%).
- The overnight cut came from the engine, not Reyhan's -2% overrides (which are unchanged). Nothing new for Corentin to confirm or revert on P12 today. The 27 Nov -2% "confirm or revert" stands, and the evidence says keep it.
- **Orphan risk (min stay belongs to the occupancy agent):** the mix of min 2 on 7-10 Dec and min 3 on 11-13 Dec is unchanged.

## Priority 3: P01 Bowsprit Point 18-20 Dec (blocked, before the 20 Dec handback)
- **Still blocked:** 18-19 Dec `Blocked`, room 275/274 (20 Dec 243), min 3. Not returned on Airbnb.
- Comps today:
  - 18-20 Dec: stored **£377** (n 3; 28 Nov £410), band £356 (n 8).
  - 18-21 Dec: stored £376.33 (n 7), band £333.33 (n 15).
  - 19-21 Dec: stored £395 (n 3), band £333.5 (n 7).
  - The drop is mostly 41905186, which fell £33-47 on 18-22 Dec.
- **If reopened** at today's room plus £149 cleaning (a carried figure), before any Airbnb guest fee:
  - 18-20 Dec: £349/n, -7.4% vs stored and -2.0% vs band.
  - 18-21 Dec: £313.67/n, -16.7% vs stored and -5.9% vs band.
  - 19-21 Dec: £333/n, -15.7% vs stored and -0.1% vs band.
  - PriceLabs NL: P63 / P60.
- **Supported: about -2% vs the comp median** (`quality_premium(4.75, 4.81)` = -0.024, on only 4 reviews). That is about **0% to +8% on the room if reopened** (18-20 Dec: 0% against the band, +7.5% against stored). It was about +10% on 28 Nov, but comps fell.
- **For Corentin (carried):** the handback policy says "before the date, maximise revenue normally", but £792 of room nights (275 + 274 + 243) stay blocked.

## Priority 4: P09 Torrent Lodge
- The handback has passed (26 Nov). Nothing to position. Trend only: 1-3 Dec stored median £156.75 (n 2); `quality_premium(5.0, 4.56)` = +0.15 (on 3 reviews).

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (18-20 Dec blocked) | stored 376-395 (n 3-7) on 18-21 Dec | n/a (would be -7% to -17% stored, 0% to -6% band) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 38%/27% | raise-signal | **-2% vs median**; about 0 to +8% on the room if reopened |
| P04 (synced 1657...) | 6-9 Dec 163.67; 7-10 Dec 163.33; 13-16 Dec 161.33; **14-22 Dec 124**; **17-20 Dec 158.33**; **20-26 Dec 143.50**; 10-13 Dec sold 173.56 (room 126.22) | stored 207-268 (n 0-4); band op 190-240 (n 1-8) | P0 stored on every open stay; band op P0-P33 | 4.33 vs 4.83 | 12 vs 27 (-15) | -0.15 | 37%/28% vs 24%/17% | raise +10% (both) | **-15% to 0% vs band: 13-26 Dec about +20% on today's room (revert the -5%, then about +15%); 6-10 Dec about +15%; 7-10 Dec about +10%** |
| P04 unsynced 1455... | 186-225.5 on 6-20 Dec, **incl. booked 10-13 Dec £200.33 and 11-14 Dec £199** | | | 4.69 | 26 | n/a | | | **close 10-12 Dec now**; then map, close or unlist; check its calendar from 20 Dec |
| P09 | handback passed | 156.75-301 (n 1-3) | n/a | 5.0 vs 4.56 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 42%/29% | raise-signal | nothing to sell |
| P12 | 7-14 Dec 214 (7 n); 3-4-night 7-14 Dec stays 224.25-250.33; 30 Nov-3 Dec 235.67 | band 228.75-263 (7-14 Dec week 282.5 cleaned, n 4); stored 210.71-268.75 | sub-stays P44-P62 band; 30 Nov-3 Dec P33 band / P40 stored | 4.27 vs 4.875 | 15 vs 25 (-10) | -0.15 | 63%/82% vs 43%/31% | raise +10% (P40): **not adopted** | **-15% to 0% vs band: now in line. Hold 30 Nov-3 Dec and 7-10 Dec; about -5% more on 11-13 Dec only** |
| P15 | no listing of ours | reference only | n/a | n/a vs 4.84 | n/a | n/a | n/a | n/a | reference only |
| P07 | blocked on purpose (policy); not analysed | | | | | | | | |

## Plan items in this batch (status 29 Nov)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 30):** 1455 still sells the booked 10-13 Dec (£601), 10-12 (£438), 11-13 (£445), 10-14 (£754) and 11-14 Dec (£597) at 07:24Z on 29 Nov. Prices are unchanged since 28 Nov. It is still closed from 20 Dec while 1657 sells 20-26 Dec (£861). |
| a-p04-dec-1611 | **Not fixed:** Reyhan's -5% on 6-26 Dec is still live. 13-26 Dec is P0-P33 in the band and -17% to -40% vs band op; about +20% is supported. The engine cut 6-9 Dec by 7.5% overnight; about +15% is now supported there. |
| t-p04-xmas-1711 | 20-26 Dec room £887; Airbnb £861 (P0, -26.5% vs band op, n 2). About +20% is supported. |
| a-p12-trim | **Delivered by the engine on 7-10 Dec and 30 Nov-3 Dec** (no edit). About -5% is still supported on 11-13 Dec only. |
| t-p01-1820block | **Not fixed** (still `Blocked`). For Corentin. |
| a-reyhan (new edits since 28 Nov) | **None** (`get_user_logs` 27-29 Nov: only the three 27 Nov entries). The confirm-or-revert on P04 -5% (revert) and P12 -2% (keep) stands. |

## Critical / high findings
- **CRITICAL: P04 unsynced 1455 still sells booked nights (day 30).** 10-13 Dec £601, 10-12 Dec £438, 11-13 Dec £445, 10-14 Dec £754 and 11-14 Dec £597 were all bookable at 07:24Z on 29 Nov. P04 10-13 Dec was sold on 1657 on 27 Nov (£378.67 room). Not blocked overnight. Prices are unchanged.
- **HIGH: P04 1455 is still closed from 20 Dec** while 1657 sells 20-26 Dec at £861. If 1455 holds a booking, that is a double sale. NOT VERIFIED.
- **HIGH: P04 13-26 Dec is still deeply under-priced, and Reyhan's -5% is still live.** 17-20 Dec is £158.33/n vs band op £240 (n 3), -34.0%. 14-22 Dec is £124 vs £207 (n 3), -40.1%. 20-26 Dec is £143.50 vs £195.33 (n 2), -26.5%. Market P35-P38. About +20% is supported. The engine also cut 6-9 Dec 7.5% overnight (-21.8% vs band op, n 6). For Corentin: confirm or revert the -5%.
- **HIGH: P12 is now in line with Mile End 2-beds after an engine-driven ~-8%** (no override or log change). The 7-13 Dec sub-stays are -2.0% to +4.2% vs the band (n 9-12; 28 Nov +1% to +11%). The week is £214/n (£1,498), level with the stored comp. 30 Nov-3 Dec is £235.67, -6.0% vs stored (n 5). Only 11-13 Dec still supports about -5%.
- **MEDIUM (for Corentin, carried): P01 18-20 Dec is still blocked.** Reopened at today's prices it would be 0-6% below the band and 7-17% below stored comps. £792 of room nights are held.
- **MEDIUM (process): two PriceLabs read calls (both `get_listing_date_overrides`) ran in parallel**, against the one-at-a-time rule.

## Comp tables
Airbnb all-in £/night, incl. cleaning and fees, checked 2026-11-29 07:20:07-07:39:28Z.
- "28 Nov x" = the same comp and stay on 28 Nov, where the two differ by more than £1.
- `*` = found by the 0.3 km second pass.
- "–" = not returned in the wide search or the 0.3 km box (booked or unavailable).
- "(earlier read)" = km from an earlier day.
- Full source for every row: `data/snapshots/2026-11-29/comps.csv` (`comp-east`, `east-refband`, `east-ours`).
- Cancellation policy: NOT CHECKED. Differentiators come from listing-page reads on 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 1 Dec-3 Dec | 4 Dec-6 Dec | 29 Dec-31 Dec | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | – | 253.33 | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | – | – | 619 | 587 (28 Nov 590) | 695* | 737* (28 Nov 732) | 550 (28 Nov 587) | 377 (28 Nov 410) | – | 383 (28 Nov 429.67) | 395 (28 Nov 432) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.44 (168) | none listed | – | – | – | – | – | – | 193 | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.84 (58) | Lift | 326 | – | – | – | – | – | – | – | – | 376.33 (28 Nov 375) | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | 382.67 | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | 390 (28 Nov 401) | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.42 (19) | Lift/balcony | 299.5 | – | 375.5 | 350 | 332.5 | 324 | 332 | 334.5 | 362.5 | 333.67 | 333.5 |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | – | – | – | – | – | 335 | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.93 (46) | Lift/patio or balcony/Superhost/Guest fav | – | – | 523 | 601.5 | 590 | 539.5 | 539.5* | 528 | 545.5 | 524 | 534 |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.91 (54) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | 281 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **326** (3) | n/a (0) | **523** (3) | **587** (3) | **590** (3) | **437.25** (4) | **435.75** (4) | **377** (3) | **454** (2) | **376.33** (7) | **395** (3) |
| **Band median (n)** | | | | | 299.5 (7) | 310 (1) | 523 (5) | 488.5 (6) | 332.5 (7) | 329.5 (10) | 281.5 (7) | 356 (8) | 390 (5) | 333.33 (15) | 333.5 (7) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 1 Dec-3 Dec | 4 Dec-6 Dec | 29 Dec-31 Dec | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 30 Nov-2 Dec | 2 Dec-3 Dec | 3 Dec-6 Dec | 6 Dec-9 Dec | 6 Dec-10 Dec | 7 Dec-10 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 11 Dec-13 Dec | 12 Dec-13 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 13 Dec-14 Dec | 13 Dec-16 Dec | 14 Dec-17 Dec | 14 Dec-22 Dec | 15 Dec-19 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 21 Dec-24 Dec | 23 Dec-26 Dec | 23 Dec-27 Dec | 24 Dec-27 Dec | 20 Dec-26 Dec | 20 Dec-27 Dec | 27 Dec-4 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | 235.67 | – | – | – | – | – | – | – | – | – | – | 243.33 (28 Nov 251) | 251 | – | 253.75 | 259.67 | 268.33 | – | – | – | – | – | 268.33 | – | – | – |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | – | 225 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 (earlier read) | 5 | 5.0 (28) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | 225 | – | – | – | – | – | – | – | 263.5 | 225 | 250 | – | 223.33 | 223.75 | 231.67 | – | 225 | – | – | – | – | – | – | 265 | – | 267.5 | 273.33 | – | – | – | – | – | – | – | – | – | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | 222 | 222 | 222 | – | – | 228 | 222 | 222 | – | 222 | 222 | 222 | 222 | 222 | 222 | – | – | – | 222 | – | – | 222 | 222 | 222 | 207 | 222 | 222 | 222 | 222 | 222 | 222 | – | – | – | – | – | – |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 (earlier read) | 6 | 4.85 (27) | Parking (in name) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | 198 | – | – | – | – | – | – | – | – | 191 | – | – | 190.33 | 182 | 190.33 | 202.33 | 216 | 225 | – | 193.25 | 205.33 | – | 199.33 | 199.33 | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **438** | not bookable | **163.67** | **151.25** | **163.33** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **161.33** | **156** | **124** | **142.25** | **155** | **158.33** | **160** | **158.67** | **159.67** | **162.67** | **150.5** | **162.67** | **143.5** | **129.71** | not bookable |
| 1455876748739910219 (unsynced, ours) | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | not bookable | not bookable | not bookable | **196.67** | **186** | **195** | **200.33** | **219** | **222.5** | not bookable | **188.5** | **199** | not bookable | **191.67** | **192.67** | not bookable | **187** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **222** (3) | **223.5** (2) | **222** (1) | n/a (0) | n/a (0) | **228** (1) | **222** (1) | **222** (1) | **263.5** (1) | **222** (3) | **236** (2) | **228.83** (2) | **222** (3) | **222** (3) | **222** (3) | **202.33** (1) | **220.5** (2) | **225** (1) | **222** (1) | **193.25** (1) | **205.33** (1) | **222** (1) | **222** (3) | **236.5** (4) | **207** (1) | **253.75** (3) | **259.67** (3) | **245.16** (2) | **222** (1) | **222** (1) | **222** (1) | n/a (0) | n/a (0) | **268.33** (1) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 222 (5) | 223.5 (2) | 229.25 (2) | 202.5 (2) | 198 (4) | 219 (4) | 226 (2) | 222 (1) | 210 (3) | 216 (6) | 230 (3) | 228.83 (2) | 209.33 (6) | 206 (6) | 196.67 (7) | 196.67 (3) | 217.5 (4) | 209.75 (2) | 222 (1) | 190 (3) | 196.67 (3) | 226 (2) | 196.67 (7) | 209.33 (8) | 207 (3) | 227.88 (6) | 228.5 (6) | 240 (3) | 228.5 (2) | 226 (2) | 216 (5) | 196.67 (3) | 190 (3) | 220 (4) | 195.33 (2) | 216.86 (1) | n/a (0) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | P100 (+85.6%) | – | P0 (-26.3%) | P0 (-31.9%) | P0 (-26.4%) | – | – | – | – | – | – | – | P0 (-27.3%) | P0 (-34.0%) | P0 (-40.1%) | P0 (-43.9%) | P0 (-40.3%) | P0 (-35.4%) | P0 (-27.9%) | P0 (-28.5%) | P0 (-28.1%) | – | – | P0 (-39.4%) | – | – | – |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 1 Dec-3 Dec | 4 Dec-6 Dec | 29 Dec-31 Dec | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | – | – | – | – | – | – | 170.5 | 169 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | 157 (28 Nov 150) | – | – | – | 195 (28 Nov 188.5) | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | – | 248.5 | – | 248.5 | 248.5 | 248.5 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.27 (22) | none listed | 156.5 | – | 301 | 227.5 | 212.5 | 192.5 | – | – | 233.5 |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 (earlier read) | 3 | 4.75 (16) | Skyline view/balcony | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **156.75** (2) | **248.5** (1) | **301** (1) | **238** (2) | **212.5** (3) | **220.5** (2) | **170.5** (3) | **169** (3) | **233.5** (1) |
| **Band median (n)** | | | | | 156.75 (8) | 248.5 (1) | 285 (2) | 235.5 (5) | 212.5 (7) | 163.75 (6) | 181.5 (6) | 211.25 (6) | 251.25 (2) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 1 Dec-3 Dec | 4 Dec-6 Dec | 29 Dec-31 Dec | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 30 Nov-3 Dec | 30 Nov-4 Dec | 30 Nov-2 Dec | 2 Dec-4 Dec | 4 Dec-7 Dec | 3 Dec-7 Dec | 7 Dec-14 Dec | 7 Dec-10 Dec | 7 Dec-11 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 8 Dec-11 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 247.5 | – | 347.5 | 347.5 | 347.5 | 347.5 | 297.5 | 247.5 | 347.5 | 235 | – | 247.5 | – | – | – | 210.71* | 235* | 228.75 | 228.75 | 235 | 235 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | 266.33 (28 Nov 275) | 264.75 (28 Nov 271.25) | – | – | – | – | – | – | – | 330.25 | 352 | – |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | 171.67 (28 Nov 173) | – | – | – | – | – | – | – | – | 229.5 (28 Nov 220) | 233.33 (28 Nov 222) | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 (earlier read) | 6 | 4.94 (16) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 | 5 | 4.92 (121) | Superhost/balcony/Guest fav | 254 | – | – | – | – | – | – | – | – | 250.67 | 243.75 | 254 | 254 | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 (28 Nov 1046) | 1054.5 (28 Nov 1035) | 1052 | 1035 | 1054 (28 Nov 1035) | 1060.5 (28 Nov 1035) | 1035* | 1035 | 1035 | 1039.33 | 1036.25 | 1045.5 (28 Nov 1035) | 1035 (28 Nov 1046) | 1055.67 (28 Nov 1032.33) | 1048.5 (28 Nov 1031) | 880.71 (28 Nov 879.29) | 1032.33 | 1033.75 (28 Nov 1031) | 1033.75 (28 Nov 1031) | 1032.33 | 1036 (28 Nov 1032.33) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | 282 | – | – | – | – | – | 282 | – | – | 282 | 282.75 | 282 | 283.5 (28 Nov 282) | – | – | – | – | – | – | – | – |
| **Ours** | | | | | **246** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **235.67** | **224.5** | **247.5** | **251.5** | not bookable | not bookable | **214** | **236** | **224.25** | **235** | **250.33** | **238** |
| **Comp median (n)** | | | | | **254** (3) | n/a (0) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **289.75** (2) | **247.5** (1) | **347.5** (1) | **250.67** (5) | **264.75** (3) | **254** (3) | **268.75** (2) | n/a (0) | n/a (0) | **210.71** (1) | **235** (1) | **228.75** (1) | **229.5** (3) | **235** (3) | **235** (1) |
| **Band median (n)** | | | | | 258 (6) | 372.5 (1) | 335 (6) | 316.25 (12) | 304.5 (13) | 303.5 (13) | 270.25 (12) | 316 (7) | 324 (9) | 262 (9) | 263 (7) | 250.75 (8) | 259 (6) | 338.84 (2) | 317.88 (2) | 337.28 (6) | 192.5 (8) | 228.75 (9) | 230.75 (12) | 240.33 (9) | 242.67 (10) |
| **Our pctl (vs comp median)** | | | | | P0 (-3.1%) | – | – | – | – | – | – | – | – | P40 (-6.0%) | P0 (-15.2%) | P0 (-2.6%) | P0 (-6.4%) | – | – | P100 (+1.6%) | P100 (+0.4%) | P0 (-2.0%) | P67 (+2.4%) | P67 (+6.5%) | P100 (+1.3%) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 1 Dec-3 Dec | 4 Dec-6 Dec | 29 Dec-31 Dec | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.7 (10) | none listed | – | – | – | 195.5 | 183 | 170.5 | 170.5 | 195.5 | 183 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 135 | – | – | – | – | 135 | 135 | 160 | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 (earlier read) | 4 | 4.71 (14) | Lift/Paid parking | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | – | – | – | 181 | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (204) | Garden view/Lift/Paid parking off/Superhost | 135.5 (28 Nov 140.5) | – | – | 140.5 | 143 (28 Nov 145.5) | 145.5 (28 Nov 150.5) | 145.5* (28 Nov 155.5) | 145.5 (28 Nov 160.5) | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **135.25** (2) | n/a (0) | n/a (0) | **168** (2) | **181** (3) | **145.5** (3) | **145.5** (3) | **160** (3) | **183** (1) |
| **Band median (n)** | | | | | 135 (5) | n/a (0) | 272.25 (2) | 192 (5) | 182 (8) | 170.5 (7) | 170.5 (5) | 160 (5) | 179 (4) |

Data gaps:
- **Booking.com: NOT CHECKED** for every comp and for our listings (Airbnb only).
- **1455's own calendar and bookings: NOT VERIFIED.** Only public search pages were read. Its closure from 20 Dec is unexplained.
- **Why the engine cut P12 by ~8% and P04 6-12 Dec by ~7%: NOT VERIFIED.** No override or log changed. The NL market median fell 2-3% for P12 and not for P04.
- **P04 comp set is below the 6-comp minimum in practice:** 5 of 7 stored comps were returned. 1733027244747346716 and 1387112821878102742 have not been returned for 10 days on any of 37 stays. Inactivity NOT VERIFIED, so they are not replaced. Stored n = 0-4 per stay; band op n = 1-8 (thin on 20-27 Dec). Replacement candidates are carried but were not re-read: 1072316558208098643, 1245634494660468861, 43709205, 934755638180855305.
- **P12 stored-comp coverage is thin:** 1-5 of 6 usable comps per open stay. 1670196516322802487 has not been returned for 6 days. On 7-14 Dec only one stored comp is available. The 7-14 Dec reference band includes two placeholder-like listings (£880.71 and £912.86/n); without them it is n 4.
- **P12 7-10 Dec band moved from 235 (n 11) to 192.5 (n 8)** because cheaper listings appeared in the results. Treated as noise, not as support for a further cut.
- **10-13 Dec as-sold all-in** (£173.56/n) = room + cleaning from Smoobu. The Airbnb guest-fee model is NOT VERIFIED.
- P01 cleaning fee £149 is carried, not re-read. P04 4-10 Jan was not priced against comps.
- Comp cancellation policies, band-listing sleeps and current lift/view/parking: NOT CHECKED today (carried from the 25 Oct-15 Nov reads).
- NL percentiles: horizon not stated, host-only-fee basis, 1-3BR (P04, P01) or 2-3BR (P12). These are market bands, not like-for-like.
- Process: two PriceLabs reads ran in parallel (rule breach; both returned 200).
