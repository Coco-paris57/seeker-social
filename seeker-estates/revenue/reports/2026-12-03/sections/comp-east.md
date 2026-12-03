# Competitor positioning: EAST batch (D = 2026-12-03)

Batch: P01, P04, P07, P09, P12, P15.
- **P07** is blocked on purpose (policy `intentional_blocks`). Not analysed.
- **P15** has no listing of ours. Reference only.
- Handbacks (policy `handbacks`): P01 last night 20 Dec; P09 passed (26 Nov); P12 last night 13 Dec. Nights after a handback are trend only.

**Method** (same as 26 Nov-2 Dec; scripts copied from scratchpad `east02/bin` to `east03/bin`; only dates, paths and the stay list changed)
- **Comp ids:** the same set as 2 Dec (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.** Not returned on any stay today, kept as booked (inactivity NOT VERIFIED; room pages still load): P01 852256049507701872; P09 958156921765583815; P12 1670196516322802487 (tenth day); P15 1371771992549776701, 1444741453093610023, 1528442618668335413. P12 29297702 still shows a placeholder-like price (£1,029-1,043/n; £879.29/n on 7-14 Dec) and stays out of the medians.
- **Access:** public Airbnb search pages only. 102 wide searches with pagination, 0 failures (07:21:52-07:45:28Z), then 646 comp/stay checks in a 0.3 km box (to 07:47:01Z): 5 hits, 0 errors. Box 2.5 km P04, 1.8 km P09, 1.3 km others. Search party 4 for 2BR, 3 for 1BR. **Booking.com: NOT CHECKED.**
- **Price basis = what guests see:** Airbnb card total / nights, after discounts, cleaning and Airbnb fees **included**, no separate taxes shown. Ours priced the same way. PriceLabs/Smoobu (`prices.csv` 3 Dec) are **room only, cleaning excluded**. 7+ night stays include the 15% weekly discount (policy).
  - Card check (P04 1657, cleaning £142): 6-9 Dec card **£501** vs room 155/156/158 -> 0.765 x room + £142 = £500.8; 4-7 Jan **£518** vs room 141/138/138 -> 0.90 x room + £142 = £517.3. Same ratios as 1-2 Dec (inference from card totals, not from an Airbnb price breakdown).
- **Stays (same dates for comps and us):** next Fri-Sun **4-6 Dec**; midweek **8-10 Dec** (Tue-Thu); 30 days out **2-4 Jan** (new) plus trend 1-3 Jan, 31 Dec-2 Jan, 18-20, 20-22, 23-25, 24-26, 25-27, 26-28 Dec. P04: 31 extra stays (every open December run, the 1455 checks, January). P12: **3-4 Dec, 4-5 Dec** and 12 stays inside 7-14 Dec. P01: 18-21 and 19-21 Dec.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius; ours and >£1,000/n excluded; P04's 1531... operator units count as one ("op").
- **"Supported room"** = band op median x 0.85-1.00 (the `quality_premium` range), converted to room with each stay's own all-in/room ratio. Approximate.
- **Data written:** `data/snapshots/2026-12-03/comps.csv` was absent at 07:21Z; copied forward from 2 Dec under `flock` on `.comps.csv.lock` (byte-identical, `filecmp`). Then appended under the same lock **1,636 rows**: 755 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with blank price), 655 `east-refband` (`Pxx:band`), 226 `east-ours` (`Pxx:ours`: Airbnb all-in incl. 1455, PriceLabs room rows, 3 P04 AS SOLD rows). All rows 11 columns, no guest data.
- **PriceLabs (read-only, strictly one call at a time, 6 calls, all 200):** `get_user_logs` listing (P01, P04, P09, P12; 1-3 Dec); `get_listing_date_overrides` P04 (3 Dec-28 Feb) and P12 (3-14 Dec); `get_neighbourhood_data` detail P04, P12, P01 (saved to scratchpad `east03/dl/nd_*_detail.json`). **Smoobu: not called** (`prices.csv` / `reservations.csv` 3 Dec; mapped reservations unchanged overnight).

## What changed since 2 Dec (this batch)
**1. CRITICAL (day 34 of t-p04-doublebook): the unsynced P04 Airbnb 1455876748739910219 still sells every booked stay it sold yesterday, at the same prices.**
- 3 Dec 07:22:24-07:24:09Z (wide search): **10-13 Dec £601** (struck from £686), **11-14 Dec £597**, **16-20 Dec £764**, **2-4 Jan £511** (07:21:59Z); sub-stays 10-12 £438, 11-13 £445, 10-14 £754, 16-19 £595, 17-20 £608, 15-19 £748, 14-17 £578, **18-20 Dec £451**, 8-10 Dec £428. **All 1455 prices are the same as 28 Nov-2 Dec.** 1657 is closed on all of these nights (booked).
- Still closed on 1455 (not returned in the wide search or the 0.3 km box): every stay with a night from 20 Dec to 1 Jan (19-22, 20-22, 20-23, 20-24, 21-24, 23-25, 23-26, 24-26, 24-27, 25-27, 26-28 Dec, 31 Dec-2 Jan, 1-3 Jan), 4-6 Dec and 12-13 Dec (1 n). Ninth day of the 20 Dec-1 Jan closure.
- January on 1455 unchanged and bookable: 4-7 £640, 8-10 £451, 11-14 £623, 15-17 £453, 22-24 £459, 25-28 £618, 4-11 £1,185 (struck from £1,303).

**2. Reyhan cut the P04 and P12 discounts on the evening of 2 Dec (`get_user_logs`; override `updated_at` timestamps match).** These follow Corentin's direction (cut PriceLabs discounts) and yesterday's evidence, so they are reported as changes, not as "confirm or revert".
- **P04, 19:12:36-19:12:47Z:** 6-26 Dec **-5% -> -1%** (min 3); 2-31 Jan **-8% -> -2%** (min 3); **NEW 1-28 Feb -2%, min 4**. Unchanged: 3-5 Dec -8% (booked), 27-31 Dec -5% (booked), 1 Jan -2% min 4.
- **P12:** at 12:52Z Reyhan first deepened 7-11 Dec to **-10%** (and 2-6 Dec -5%, 12 Dec +3%), then at **19:02Z** set 7-11 Dec **-3%** (from -8% on 30 Nov), 2-6 Dec -1%, 12 Dec +3% min 2; at **20:42Z** set **3 Dec +10%, min 1** (from -4% min 2). 13 Dec still min 2 (29 Nov), 14 Dec -5% (blocked).
- Room effect (`prices.csv` 3 Dec vs 2 Dec): P04 6-9 Dec 149/150/150 -> **155/156/158**; 13-15 Dec 158/154/155 -> **165/161/162**; 20-23 Dec 197/197/193 -> **203/203/203**; 4-7 Jan 134/131/131 -> **141/138/138**. P12 7-10 Dec 225/221/229 -> **244/243/251** (+8.4%: about +5.4% from the override, the rest engine); 11-13 Dec 259/291/254 -> 276/296/257.
- 1657 cards: 6-9 Dec £486 -> **£501**; 13-16 Dec £500 -> **£516**; 20-23 Dec £592 -> **£608**; 4-7 Jan £499 -> **£518**; 11-14 Jan £496 -> £515; 25-28 Jan £502 -> £518; 4-11 Jan £811 -> £847.

**3. Comps mostly held:** 163 of 186 like-for-like comp/stay prices within £1 of 2 Dec. Moves >= £10: P01 41905186 cut Christmas hard (24-26 Dec 767 -> **560**, 23-25 Dec 767 -> 597, 20-22 Dec 474 -> 345, 18-20 Dec 375 -> 357) but rose on 8-10 Dec (409 -> 455); P01 1439222085860877494 18-21 Dec 524 -> 510.67; P04 1577633201778145138 1-3 Jan 250 -> 262.5; P12 1120913156789373408 -£10 on 10-13 and 11-14 Dec. No other P04 or P12 stored comp moved by £10 or more.
- **P04 4-7 Jan band note:** today's band op median 152.5 (n 10) against 201.83 yesterday is a sampling artefact: two £225-248 listings (1577633201778145138, 985683261536682900) were found only in the 0.3 km box, and two cheaper ones appeared (1018837964371871553 £114.67, 1733027244747346716 £134.67). Positioning below uses the stored median (207, n 5) for 4-7 Jan and the 11-14 / 25-28 Jan bands (n 12 / 14), which held.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 3 Dec)
Market bands, not comps. "Ours" = PriceLabs room price (`prices.csv` 3 Dec; P12 3 Dec = neighbourhood `final_price` 286, not in prices.csv). Compsets: P04 NL 1-3BR (185); P12 NL 2-3BR (134); P01 NL 1-3BR (281). Basis "Host-only fee"; horizon not stated. Percentiles interpolated.

| Ref | 2BR summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 3 Dec) | Ours vs daily market (stay average P25/P50/P75/P90) |
|---|---|---|---|
| P04 | 141/171/210/247 (91) | 63% / 37% vs 27% / 17% | 6-9 Dec £156.33 (123.3/152.0/201.0/245.3): **P52** (2 Dec P49); 7-10 Dec £156: P53; 13-16 Dec £162.67: **P55** (P52); 20-23 Dec £203: **P73** (P69). **January:** 4-7 Jan £139: **P45** (P40); 8-10 Jan £134: P37; 11-14 Jan £138: P43; 15-17 Jan: P42; 22-24 Jan: P44; 25-28 Jan £139: P43; 4-11 Jan £136.29: P41. As sold (room/n): 16-20 Dec £109.40, 24-27 Dec £115.00, 10-13 Dec £126.22: all at or below P25 (132.8 / 142.3 / 127.7) |
| P12 | 162/204/235/292 (120) | 70% / 85% vs 46% / 31% | **3-4 Dec £286: P80**; 7-14 Dec £259.29: **P72** (2 Dec P64); 7-13 Dec: P71; 7-10 Dec £246: P68 (P58); 7-11 Dec: P67; 9-12 Dec £258.33: P69; 10-13 Dec £273.33: P75; 11-14 Dec: P77; 12-14 Dec: P77; 13-14 Dec £257: P73 |
| P01 | 219/261/327/429 (143) | 100% / 100% vs 41% / 27% | 18-20 Dec (blocked) £265.5 (200.0/232.0/312.5/439.5): **P60**; 18-21 Dec £257.33: P58; 19-21 Dec £254: P57 |

- P04 default vs final (nd file): 6-9 Dec £174.0 vs £158.7 (-8.8%); 13-16 Dec £187.7 vs £162.7 (-13.3%); 20-23 Dec £213.7 vs £202.0 (-5.5%); 15-17 Jan £166.5 vs £145.0 (-12.9%); 22-24 Jan £172.0 vs £147.0 (-14.5%). The -1%/-2% overrides explain only a small part. Cause NOT VERIFIED (pricelabs agent).
- The neighbourhood `final_price` for P12 differs from the 3 Dec `prices.csv` on 11-12 Dec (281/306 vs 276/296): the engine moved between the snapshot and this call. Percentiles above use `prices.csv`.

## Priority 1: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews (unchanged); stored comp median 4.83 from 28 (gap -16). **Supported: -15% to 0% vs band median.**
- **Booked next 30/60:** **63% / 37%** vs market 27% / 17%. `recommend` = **raise +10%** at both horizons (median stored-comp percentile P0).
- **Open nights:** **6-9 Dec (4 n)**, **13-15 Dec (3 n, min 3 -> sold only as 13-16 Dec)**, **20-23 Dec (4 n, min 3)**, **January from 4 Jan** (min 3). Booked: 3-6 Dec (Booking.com), 10-13, 16-20, 24-27 Dec and 27 Dec-4 Jan (Airbnb); `reservations.csv` 3 Dec unchanged.

### Open stays (Airbnb cards, 3 Dec) - price percentile vs like-for-like comps

| Stay | Ours, 1657 all-in £/n (2 Dec) | Room PL (Smoobu) | Stored median (n), vs, pctl | Band op median (n), vs | Pctl in band | Supported room (vs today) | Market pctl |
|---|---|---|---|---|---|---|---|
| **6-9 Dec** | **167.00** (162.00) | 155/156/158 (157/159/160) | 204.33 (2), -18.3%, P0 | 223.33 (5), **-25.2%** | P20 | **178-209 (+14% to +34%)** | P52 |
| 6-10 Dec | 154.75 (149.75) | 155/156/158/154 | 200.38 (2), -22.8%, P0 | 223.75 (5), -30.8% | P20 | 191-225 (+23% to +45%) | |
| **7-10 Dec** | **167.00** (161.67) | 156/158/154 (159/160/156) | 222 (3), -24.8%, P0 | 209.33 (8), **-20.2%** | P25 | **166-196 (+7% to +25%)** | P53 |
| **13-16 Dec** | **172.00** (166.67) | 165/161/162 (165/162/161) | 210.67 (2), -18.4%, P0 | 211.33 (6), **-18.6%** | P17 | **170-200 (+4% to +23%)** | P55 |
| 13-15 / 14-16 Dec (2 n) | not offered (min 3) | 165/161; 161/162 | 219 (2); 222 (3) | 218 (6); 222 (7) | | | P55 |
| **20-23 Dec** | **202.67** (197.33) | 203/203/203 (202/202/202) | 222 (1), -8.7%, P0 | 222 (3), **-8.7%** | P33 | **189-222 (-7% to +10%)** | **P73** |
| 20-24 Dec | 191.75 (186.75) | 203/203/203/207 | 222 (1), -13.6%, P0 | 222 (3), -13.6% | P33 | 201-236 (-2% to +16%) | P73 |
| 21-24 Dec | 203.67 (198.67) | 203/203/207 | 222 (1), -8.3% | 201.67 (6), +1.0% | P50 | 172-202 (-16% to -1%) | |
| **4-7 Jan** | **172.67** (166.33) | 141/138/138 (142/138/139) | 207 (5), **-16.6%**, P20 | 152.5 (10) artefact (see above) | P60 | on stored: 142-167 (+2% to +20%) | P45 |
| **11-14 Jan** | **171.67** (165.33) | 135/138/141 | 225 (5), -23.7%, P20 | 197.83 (12), **-13.2%** | P42 | **135-159 (-2% to +15%)** | P43 |
| **25-28 Jan** | **172.67** (167.33) | 140/138/139 | 199 (7), -13.2%, P29 | 193.33 (14), **-10.7%** | P43 | 132-156 (-5% to +12%) | P43 |
| 4-11 Jan (7 n, weekly 15% in) | 121.00 (115.86; £847 struck from £1,001) | 141/138/138/134/134/134/135 | 189.43 (5), -36.1%, P20 | 138.43 (17), **-12.6%** | P29 | 133-156 (-3% to +14%) | P41 |
| 8-10 / 15-17 / 22-24 Jan (Fri-Sun, 2 n) | **not offered (min 3)** | 134/134; 142/144; 143/147 | 217 (5); 225 (3); 225 (3) | 199 (9); 199 (9); 199.5 (10) | | | P37 / P42 / P44 |

**Supported moves (evidence, 3 Dec):**
- **6-9 Dec: about +15%.** Reyhan's -5% -> -1% added about 4% room, but the card is still -25.2% vs band (n 5) and -18.3% vs stored (n 2). ESTIMATE (0.765 x room + £142): +10% room -> card about £178.9/n (-19.9% vs band); +15% -> about £184.9/n (-17.2%); the -15% floor needs about +20%.
- **7-10 Dec: about +10%** (supported +7% to +25%; -20.2% vs band n 8). Estimated card about £178.6/n (-14.7%).
- **13-15 Dec (sold as 13-16 Dec): about +10%** (supported +4% to +23%; -18.6% vs band n 6; market P55). Estimated card about £184.2/n (-12.8%).
- **20-23 Dec: hold.** -8.7% vs band (n 3, thin) is inside the -15% to 0% range; market P73. Yesterday's "+3% (undo -5%)" is done by Reyhan's -1%.
- **January: hold (optionally remove the -2%, +2%).** After Reyhan's -8% -> -2% and the engine, 11-14 / 25-28 / 4-11 Jan sit -13.2% / -10.7% / -12.6% vs bands of n 12-17, inside the quality range; 4-7 Jan is -16.6% vs stored (n 5). Market P37-P45. Yesterday's "about +8%" is now done.
- `recommend` +10% at both horizons (P0 stored) is **adopted for 6-16 Dec (+10-15%); not for 20-23 Dec or January**, which are inside the supported range.
- New **February -2% min 4**: no February comps priced today (NOT CHECKED).

### As sold vs comps (unchanged in `reservations.csv` 3 Dec)
| Stay | As sold (Airbnb, on 1657) | All-in £/n | Room £/n | Stored asks today (n), vs | Band op (n), vs | Market (room) |
|---|---|---|---|---|---|---|
| 16-20 Dec (4 n) | £437.58 room + £142 cleaning (made 30 Nov) | 144.90 | 109.40 | 222 (1), -34.7% | 222 (3), -34.7% | below P25 (132.8) |
| 24-27 Dec (3 n) | £345.01 + £142 (made 29 Nov) | 162.34 | 115.00 | 268.33 (1), -39.5% | 196.67 (5), -17.5% | below P25 (142.3) |
| 10-13 Dec (3 n) | £378.67 + £142 (made 27 Nov) | 173.56 | 126.22 | 198 (1), -12.3% | 179.83 (2), -3.5% | just below P25 (127.7) |

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)

| Listing | Stay | Airbnb total | £/n all-in | Status (checked 3 Dec) | Our nights (1657; `reservations.csv` 3 Dec) |
|---|---|---|---|---|---|
| **1455 (unsynced, 4.69 (26))** | **10-13 Dec** | **£601** (from £686) | **200.33** | **bookable** (wide 07:22:58Z) | **BOOKED (Airbnb, made 27 Nov)**; 1657 closed |
| 1455 | **11-14 Dec** | **£597** | **199.00** | **bookable** (07:23:21Z) | 11-12 Dec booked; 13 Dec open |
| 1455 | 10-12 / 11-13 / 10-14 Dec | £438 (from £494) / £445 (from £502) / £754 (from £866) | 219.00 / 222.50 / 188.50 | bookable | booked nights |
| 1455 | **16-20 Dec** | **£764** | **191.00** | **bookable** (07:23:57Z) | **BOOKED (Airbnb, made 30 Nov)**; 1657 closed |
| 1455 | 16-19 / 17-20 / 15-19 / 14-17 / 18-20 Dec | £595 / £608 (from £695) / £748 / £578 / £451 | 198.33 / 202.67 / 187.00 / 192.67 / 225.50 | bookable (07:22:24-07:24:09Z) | booked nights |
| 1455 | **2-4 Jan** | **£511** | **255.50** | **bookable** (07:21:59Z) | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan, made 18 Nov)**; 1657 closed |
| 1455 | 6-9 / 6-10 / 7-10 / 7-9 / 8-10 Dec | £590 (from £673) / £744 / £585 / £431 / £428 | 196.67 / 186.00 / 195.00 / 215.50 / 214.00 | bookable | open; 1657 sells 6-9 at £501, 7-10 at £501 |
| 1455 | 13-15 / 14-16 / 13-16 Dec | £422 / £422 / £575 | 211.00 / 211.00 / 191.67 | bookable | open; 1657 sells 13-16 Dec at £516 |
| 1455 | 4-6 Dec; 12-13 Dec (1 n) | n/a | n/a | not returned | 4-5 Dec booked (Booking.com 3-6 Dec) - not exposed |
| 1455 | **any stay with a night from 20 Dec to 1 Jan** | n/a | n/a | **not returned (ninth day)** | 20-23 Dec open on 1657 (£608); 24-27 Dec and 27 Dec-4 Jan booked |
| 1455 | **January: 4-7 / 8-10 / 11-14 / 15-17 / 22-24 / 25-28 Jan; 4-11 Jan** | £640 / £451 / £623 / £453 / £459 / £618; £1,185 (from £1,303) | 213.33 / 225.50 / 207.67 / 226.50 / 229.50 / 206.00; 169.29 | **bookable** (unchanged) | all open on 1657 (£518 / min 3 / £515 / min 3 / min 3 / £518; £847) |

- **Is 1455 still selling 10-13 / 11-14 / 16-20 Dec and 2-4 Jan? Yes** (day 34), at £601 / £597 / £764 / £511, unchanged. Nights that need closing on 1455: **10-12 Dec, 16-19 Dec, 2-3 Jan**.
- **January: yes, all open and bookable on 1455** on nights 1657 also sells; a January booking on 1455 would not reach Smoobu (same double-sale exposure).
- 1455 now asks 11-24% more than 1657 on shared stays (the gap narrowed because 1657 rose and 1455 did not): 6-9 Dec £590 vs £501 (+17.8%); 13-16 Dec £575 vs £516 (+11.4%); 4-7 Jan £640 vs £518 (+23.6%); 11-14 Jan £623 vs £515 (+21.0%); 25-28 Jan £618 vs £518 (+19.3%).
- 1455 vs comps: 6-9 Dec -11.9% vs band op; 13-16 Dec -9.3%; 4-7 Jan +3.1% vs stored; 11-14 Jan +5.0% vs band; 25-28 Jan +6.6%. Its 4.69 (26) supports about -5.6% (`quality_premium(4.69, 4.83)`). Positioning only: the action on 1455 is closing nights.

## Priority 2: P12 Mile End, 3-4 Dec and 7-13 Dec (last week before the 13 Dec handback)
- **Quality:** `quality_premium(4.27, 4.875)` = **-0.15** (cap). Ours 4.27 from 15 reviews (unchanged); stored median 4.875 from 25 (gap -10). **Supported: band median x 0.85-1.00.**
- **Booked next 30/60:** **70% / 85%** vs market 46% / 31%. `recommend` = **raise +5%** (median stored pctl P100 on n 1-3). **Not adopted** across the board: the raise branch ignores a negative `quality_premium`, and most 3-4-night stays are now at or near the top of the supported range.
- **Open nights: 8**: **3 Dec (tonight, now min 1 at +10%)** and **7-13 Dec (7 n)**. 4-6 Dec booked (Booking.com, made 24 Nov).

| Stay | Ours, Airbnb all-in £/n (2 Dec) | Room PL = Smoobu (2 Dec) | Band op (n), pctl, vs | Stored (n), vs, pctl | Supported room (vs today) | Market pctl |
|---|---|---|---|---|---|---|
| **3-4 Dec (1 n, tonight)** | **336.00** (not offered) | 286 (neighbourhood final; 212) | 284 (3: £200/£284/£325), P100, **+18.3%** | 284 (1: 53017356), +18.3%, P100 | card £241-284 (-15% to -28% vs £336) | **P80** |
| 4-5 Dec (booked) | booked | 300 | 309 (4) | n/a | | |
| **7-14 Dec (7 n, weekly 15% in)** | **219.86** (208.14; £1,539 struck from £1,784) | 244/243/251/248/276/296/257 | 333.43 (6) as computed incl. 29297702 £879.29 and 39790006 £912.86; **without them 276.15 (4), -20.4%** | 210.71 (1), +4.3%, P100 | 277-326 on n 4 (+7% to +26%) | **P72** |
| **7-13 Dec (6 n)** | **223.67** (210.50; £1,342 struck from £1,553) | 244/243/251/248/276/296 | 297.09 (4), P25, **-24.7%** | 222.5 (1), +0.5% | 293-345 (+13% to +33%) | P71 |
| 7-10 Dec | **238.33** (222.33) | 244/243/251 (225/221/229) | 235 (9), P56, **+1.4%** | 235 (1), +1.4% | 206-243 (-16% to -1%) | P68 |
| 7-11 Dec | 226.25 (210.50) | 244/243/251/248 | 236.12 (8), P38, -4.2% | 228.75 (1), -1.1% | 219-257 (-11% to +4%) | P67 |
| 8-11 Dec | 239.33 (223.33) | 243/251/248 | 250.33 (9), P44, -4.4% | 235 (1), +1.8% | 220-259 (-11% to +5%) | P67 |
| **9-12 Dec** | 247.67 (233.00) | 251/248/276 | 306.84 (6), P17, **-19.3%** | 275.5 (2), -10.1% | **272-320 (+5% to +24%)** | P69 |
| 10-13 Dec | 259.33 (248.67) | 248/276/296 | 277.83 (8), P50, -6.7% | 235 (3), +10.4% | 249-293 (-9% to +7%) | P75 |
| 10-14 Dec | 243.50 (235.25) | 248/276/296/257 | 231.88 (10), P60, **+5.0%** | 228.75 (3), +6.4% | 218-256 (-19% to -5%) | |
| 11-14 Dec | 261.67 (255.33) | 276/296/257 | 277.83 (8), P50, -5.8% | 235 (3), +11.3% | 249-293 (-10% to +6%) | P77 |
| 12-14 Dec | 274.50 (271.00) | 296/257 | 301 (4), P25, -8.8% | 247.5 (1), +10.9% | 258-303 (-7% to +10%) | P77 |
| 11-13 / 13-14 Dec | not offered (min 3 on 11 Dec; min 2 on 13 Dec) | | 337.5 (3); 284 (5) | | | P73 (13-14) |

- **3-4 Dec (tonight): the +10% is not supported.** £336 is +18.3% over the 3-listing band and the one stored comp (both £284), at market P80, with a -0.15 quality gap. Supported card £241-284/n. Evidence: remove the +10% at least (the card would still be about +7% over the band, ESTIMATE, card ratio for 1-night stays unknown); min 1 is what lets the night sell at all.
- **7-13 Dec 3-4-night stays: at the supported level.** Band -9% to +5% (n 8-10), stored -1% to +11% (n 1-3), market P67-P77. 7-10 Dec at +1.4% vs band and 10-14 Dec at +5.0% sit just above the quality range. **Hold Reyhan's -3% on 7-11 Dec** (the 12:52Z -10% was rightly undone at 19:02Z).
- **9-12 Dec still under the band (-19.3%, n 6): about +5-10% on 9-11 Dec** (supported +5% to +24%). Stored comps (n 2) show -10.1%.
- **Week stays (6-7 n): -20% to -25% vs a thin band (n 4)** but level with the one stored comp (+0.5% / +4.3%), with the 15% weekly discount in. No change from this evidence (band too thin).

## Priority 3: P01 Bowsprit Point 18-20 Dec (blocked, before the 20 Dec handback)
- **Still `Blocked`** (`prices.csv` 3 Dec): room 18/19/20 Dec **264/267/241** (2 Dec 270/273/238), min 3. Not returned on Airbnb.
- Comps today: 18-20 Dec stored **£336.25** (n 2; 2 Dec £375 n 3), band £335 (n 5); 18-21 Dec stored **£333** (n 7; £348), band £323.66 (n 14); 19-21 Dec stored £324.5 (n 2), band £322.25 (n 4). 41905186 cut 18-20 Dec 375 -> 357.
- **If reopened** at today's room + £149 cleaning (carried), before any Airbnb guest fee: 18-20 Dec **£340.00/n** (+1.1% stored, +1.5% band); 18-21 Dec £307.00/n (-7.8% stored, -5.1% band); 19-21 Dec £328.50/n (+1.2% stored, +1.9% band). Market P57-P60.
- **Supported: about -2% vs comp median** (`quality_premium(4.75, 4.81)` = -0.024, on 4 reviews). Reopened at today's room it sits at the supported level on 18-20 and 19-21 Dec; 18-21 Dec could take about +5%.
- **For Corentin (carried):** £772 of room nights (264 + 267 + 241) stay blocked; policy says before the date, maximise revenue normally.

## Priority 4: P09 Torrent Lodge
- Handback passed (26 Nov). Trend only: 18-20 Dec stored £168 (n 3), band £193.5 (n 7); 24-26 Dec stored £223 (n 3); 25-27 Dec stored £243.5 (n 2); 8-10 Dec band £185.5 (n 3). `quality_premium(5.0, 4.56)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (18-20 Dec blocked) | stored 324.5-336.25 (n 2-7) on 18-21 Dec | n/a (reopened: -8% to +1% stored, -5% to +2% band) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 41%/27% | raise-signal | **-2% vs median**; reopen at today's price (band level) |
| P04 (synced 1657...) | 6-9 Dec 167.00; 7-10 Dec 167.00; 13-16 Dec 172.00; 20-23 Dec 202.67; 4-7 Jan 172.67; 11-14 Jan 171.67; 25-28 Jan 172.67; 4-11 Jan 121.00. As sold 144.90 / 162.34 / 173.56 | stored 189-268 (n 1-7); band op 138-224 (n 3-17) | P0 vs stored on December stays; P20-P29 January; band P17-P43 | 4.33 vs 4.83 | 12 vs 28 (-16) | -0.15 | 63%/37% vs 27%/17% | raise +10% (both) | **-15% to 0% vs band: 6-9 Dec about +15%; 7-10 / 13-15 Dec about +10%; 20-23 Dec hold; January hold** |
| P04 unsynced 1455... | 186-256 on 6 Dec-28 Jan, **incl. booked 10-13 Dec £200.33, 16-20 Dec £191, 2-4 Jan £255.50** | | | 4.69 | 26 | -0.056 | | | **close 10-12 Dec, 16-19 Dec and 2-3 Jan now**; open across January: map, close or unlist |
| P09 | handback passed | 168-248.5 (n 1-3) | n/a | 5.0 vs 4.56 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 44%/28% | raise-signal | nothing to sell |
| P12 | 3-4 Dec 336.00; 7-14 Dec 219.86 (7 n); 7-13 Dec 223.67; 3-4-night stays 226.25-274.50 | band 231.88-306.84 (week 276.15 cleaned, n 4); stored 210.71-284 | band P17-P100; stored P0-P100 (n 1-3) | 4.27 vs 4.875 | 15 vs 25 (-10) | -0.15 | 70%/85% vs 46%/31% | raise +5% (P100): **not adopted** | **3 Dec: remove the +10% (+18% over comps); 7-13 Dec hold (Reyhan's -3% fits); about +5-10% on 9-11 Dec** |
| P15 | no listing of ours | reference (8-10 Dec 135, n 1; 24-26 Dec 162, n 2; 18-20 Dec 170.5, n 2) | n/a | n/a vs 4.84 | n/a | n/a | n/a | n/a | reference only |
| P07 | blocked on purpose (policy); not analysed | | | | | | | | |

## Plan items in this batch (status 3 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Not fixed (day 34).** 1455 still sells booked 10-13 Dec (£601), 11-14 Dec (£597), 16-20 Dec (£764), 2-4 Jan (£511) and every sub-stay; prices unchanged since 28 Nov-2 Dec. Closed 20 Dec-1 Jan (ninth day). Open across January. |
| a-reyhan-2011 / a-discount-cut | **Reyhan cut discounts on 2 Dec evening:** P04 6-26 Dec -5% -> -1%, 2-31 Jan -8% -> -2%, new Feb -2% min 4; P12 7-11 Dec -8% -> -3% (after a -10% at 12:52Z), 2-6 Dec -1%, 12 Dec +3%, **3 Dec +10% min 1**. All in the direction the evidence supported, except P12 3 Dec +10% (+18% over comps). |
| a-p04-dec-1611 | Still under the band after the cut: 6-9 Dec -25.2% (+15% supported), 7-10 Dec -20.2% (+10%), 13-16 Dec -18.6% (+10%). 20-23 Dec now inside range: hold. |
| P04 January | **Now hold**: 11-14 / 25-28 / 4-11 Jan -10.7% to -13.2% vs bands of n 12-17, market P37-P45. 2-night weekends still closed by min 3 (occupancy agent). |
| a-p12-trim | 7-13 Dec at the supported level; 9-12 Dec still -19.3%. 3 Dec +10% not supported. |
| t-p01-1820block | **Not fixed** (still `Blocked`). For Corentin. |
| P04 comp set | 7 of 7 live (all returned on at least one stay). |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-03 07:21:52-07:47:01Z. "2 Dec x" = same comp and stay on 2 Dec where different by more than £1; `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable); "(earlier read)" = km from an earlier day. Band median = op-collapsed band (P12 7-14 Dec includes two placeholder-like listings; 276.15 (n 4) without them; P04 4-7 Jan 152.5 is a sampling artefact). Full source for every row: `data/snapshots/2026-12-03/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators from listing-page reads 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | – | – | – | 253.33 | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 455 (2 Dec 409) | – | 422 | 540 (2 Dec 559) | 732 | 497 (2 Dec 589) | 560 (2 Dec 767) | 597 (2 Dec 767) | 345 (2 Dec 474) | 357 (2 Dec 375) | 569 (2 Dec 589) | 333 (2 Dec 366.33) | 335 (2 Dec 367) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.44 (168) | none listed | – | – | – | – | – | – | – | – | 215 | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.84 (58) | Lift | – | – | – | – | – | – | – | – | – | – | – | 348.67 | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | 382.67 | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | 383.5 | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | – | – | – | – | – | 329 | 313 | 304.5 | 312 | 315.5 | – | 314.33 | 314 |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | – | – | – | – | – | – | – | 335 | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | 360 | – | – | – | – | – | – | – | – | – | – | 510.67 (2 Dec 524) | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.91 (54) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | 281 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **383.5** (3) | n/a (0) | **422** (1) | **540** (1) | **732** (1) | **413** (2) | **436.5** (2) | **335** (3) | **312** (3) | **336.25** (2) | **569** (1) | **333** (7) | **324.5** (2) |
| **Band median (n)** | | | | | 285.5 (14) | 310 (1) | 241 (13) | 371 (8) | 561 (2) | 359.5 (4) | 313 (5) | 323.25 (8) | 269.25 (6) | 335 (5) | 390 (3) | 323.66 (14) | 322.25 (4) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 6 Dec-9 Dec | 6 Dec-10 Dec | 7 Dec-10 Dec | 7 Dec-9 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 11 Dec-13 Dec | 12 Dec-13 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 23 Dec-26 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 8 Jan-10 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 268.33 | – | – | 236 | – | – | 236 | – |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | – | – | 225 | 225 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 225* | 225 | 225 | 225 | 225 | 225 | 202.57 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 5.0 (28) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 134.67 | – | – | – | – | 137.33 (2 Dec 132) | 117.29 |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | 237.5 | – | 250 | 262.5 (2 Dec 250) | – | – | – | – | – | – | 263.5 | 223.33 | 223.75 | 231.67 | 225 | – | 225 | – | – | – | – | – | – | 262.5 | 265 | 267.5* | – | 273.33 | – | – | – | – | – | – | – | 248.33* | 250 | 248.33 | 250 | 250 | 248.33 | 197.57 |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | 222 | – | 207 | 220.5 | – | – | – | 228 | 222 | 222 | – | – | – | 222 | 222 | – | – | – | 222 | – | – | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | – | 207 | 199 | 199 | 199 | 199 | 199 | 189.43 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.83 (29) | Parking (in name) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 187 | 168 | – | – | 168 | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | 202 (2 Dec 204) | – | 222 | – | – | – | – | – | – | – | – | 185.33 (2 Dec 187.33) | 177 (2 Dec 179) | 185.33 (2 Dec 187.33) | 202 (2 Dec 204) | 198 | 211.5 | 221 | – | 190 | 202.67 | 216 | 199.33 | 216 | 199.33 | – | – | – | – | – | – | – | – | – | – | 185.33 | 217 | – | – | – | 185.33 | 155 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **167** | **154.75** | **167** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **172** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **202.67** | **191.75** | **203.67** | not bookable | not bookable | **172.67** | not bookable | **171.67** | not bookable | not bookable | **172.67** | **121** |
| 1455876748739910219 (unsynced, ours) | | | | | **214** | not bookable | **255.5** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **196.67** | **186** | **195** | **215.5** | **200.33** | **219** | **222.5** | not bookable | **188.5** | **199** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **213.33** | **225.5** | **207.67** | **226.5** | **229.5** | **206** | **169.29** |
| **Comp median (n)** | | | | | **222** (3) | n/a (0) | **223.5** (4) | **225** (3) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | **222** (1) | **222** (1) | **263.5** (1) | **204.33** (2) | **200.38** (2) | **222** (3) | **222** (3) | **198** (1) | **218.25** (2) | **221** (1) | **222** (1) | **190** (1) | **202.67** (1) | **219** (2) | **210.67** (2) | **222** (3) | **222** (3) | **244.75** (2) | **222** (1) | **247.66** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | n/a (0) | **268.33** (1) | **207** (5) | **217** (5) | **225** (5) | **225** (3) | **225** (3) | **199** (7) | **189.43** (5) |
| **Band median (n)** | | | | | 216 (8) | n/a (0) | 207 (9) | 211 (6) | n/a (0) | 207.25 (2) | 201.75 (4) | 219 (4) | 222 (3) | 206 (2) | 210 (3) | 223.33 (5) | 223.75 (5) | 209.33 (8) | 216 (8) | 179.83 (2) | 225 (3) | 165.5 (1) | 222 (1) | 177.5 (2) | 179.83 (2) | 218 (6) | 211.33 (6) | 222 (7) | 222 (7) | 193 (5) | 222 (3) | 210.67 (6) | 222 (3) | 222 (3) | 222 (3) | 222 (3) | 201.67 (6) | 192 (4) | 196.67 (5) | 152.5 (10) | 199 (9) | 197.83 (12) | 199 (9) | 199.5 (10) | 193.33 (14) | 138.43 (17) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | P0 (-18.3%) | P0 (-22.8%) | P0 (-24.8%) | – | – | – | – | – | – | – | – | P0 (-18.4%) | – | – | – | – | – | – | – | P0 (-8.7%) | P0 (-13.6%) | P0 (-8.3%) | – | – | P20 (-16.6%) | – | P20 (-23.7%) | – | – | P28 (-13.2%) | P20 (-36.1%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | – | – | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | – | – | – | 204 (2 Dec 209) | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | 248.5 | – | – | – | – | 248.5 | 248.5 | 248.5 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.27 (22) | none listed | – | – | 172.5 | – | – | 238.5 | 223 | 202 | – | – | 242 |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 (earlier read) | 3 | 4.75 (16) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **248.5** (1) | n/a (0) | **172.5** (1) | n/a (0) | n/a (0) | **243.5** (2) | **223** (3) | **225.25** (2) | **168** (3) | **168** (3) | **242** (1) |
| **Band median (n)** | | | | | 185.5 (3) | n/a (0) | 161.25 (6) | 151 (1) | 258 (2) | 237 (6) | 215.5 (8) | 171 (6) | 192.5 (9) | 193.5 (7) | 255.5 (2) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 3 Dec-4 Dec | 4 Dec-5 Dec | 7 Dec-14 Dec | 7 Dec-13 Dec | 7 Dec-10 Dec | 7 Dec-11 Dec | 8 Dec-11 Dec | 9 Dec-12 Dec | 10 Dec-13 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 11 Dec-13 Dec | 12 Dec-14 Dec | 13 Dec-14 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 247.5 | – | 297.5 | 347.5 | 347.5 | 347.5 | 347.5 | 347.5 | 297.5 | 247.5 | 347.5 | – | – | 210.71 | 222.5 | 235 | 228.75 | 235 | 235 | 235 | 228.75 | 235 | 247.5 | 247.5 | – |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 316 | 340.33 | 330.25 | 352 | – | – | – |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 228.33 (2 Dec 238.33) | 226.5 (2 Dec 233.75) | 234.67 (2 Dec 244.67) | – | – | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 (earlier read) | 6 | 4.94 (16) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | – | 284 | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | – | 1043 | 879.29 | 1029.67 | 1032.33 | 1031 | 1032.33 | 1032.33 | 1032.33 | 1031 | 1032.33 | 1035 | 1035 | 1043 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | – | – | – | – | – | – | – | 298 (2 Dec 299.5) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **336** | not bookable | **219.86** | **223.67** | **238.33** | **226.25** | **239.33** | **247.67** | **259.33** | **243.5** | **261.67** | not bookable | **274.5** | not bookable |
| **Comp median (n)** | | | | | **247.5** (1) | n/a (0) | **297.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **297.75** (2) | **247.5** (1) | **347.5** (1) | **284** (1) | n/a (0) | **210.71** (1) | **222.5** (1) | **235** (1) | **228.75** (1) | **235** (1) | **275.5** (2) | **235** (3) | **228.75** (3) | **235** (3) | **247.5** (1) | **247.5** (1) | n/a (0) |
| **Band median (n)** | | | | | 249 (10) | 372.5 (1) | 280.5 (13) | 317 (11) | 356.5 (9) | 308 (13) | 304.5 (15) | 301.5 (14) | 297.5 (11) | 301.5 (7) | 312.5 (10) | 284 (3) | 309 (4) | 333.43 (6) | 297.09 (4) | 235 (9) | 236.12 (8) | 250.33 (9) | 306.84 (6) | 277.83 (8) | 231.88 (10) | 277.83 (8) | 337.5 (3) | 301 (4) | 284 (5) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | P100 (+18.3%) | – | P100 (+4.3%) | P100 (+0.5%) | P100 (+1.4%) | P0 (-1.1%) | P100 (+1.8%) | P50 (-10.1%) | P67 (+10.4%) | P67 (+6.4%) | P67 (+11.3%) | – | P100 (+10.9%) | – |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 8 Dec-10 Dec | 4 Dec-6 Dec | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | – | 203 | – | – | – | – | – | 170.5 | 195.5 | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 135 | – | 147.5 | 160 | – | – | – | 135 | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 (earlier read) | 4 | 4.71 (14) | Lift/Paid parking | – | – | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | – | 181 | – | – | – | 181 | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (205) | Garden view/Lift/Paid parking off/Superhost | – | – | 175.5 | – | – | 140.5 | 143 | 145.5 | 145.5 | 145.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **135** (1) | n/a (0) | **178.25** (4) | **160** (1) | n/a (0) | **140.5** (1) | **162** (2) | **140.25** (2) | **158** (2) | **170.5** (2) | n/a (0) |
| **Band median (n)** | | | | | 148.25 (2) | n/a (0) | 175 (9) | 148.75 (4) | n/a (0) | 175 (3) | 172 (7) | 167 (7) | 169 (5) | 150 (3) | 241.25 (2) |

Data gaps:
- **Booking.com: NOT CHECKED** for every comp and for our listings (Airbnb public search pages only).
- **1455's own calendar and bookings: NOT VERIFIED** (public pages only). The 20 Dec-1 Jan closure is unexplained. That the 10-13 / 16-20 Dec and 27 Dec-4 Jan bookings sit on 1657 is inferred from Smoobu (3562176) plus 1657 being closed, not read from the Airbnb host side.
- **Comp "asks" are not achieved rates.** Thin coverage on key stays: P04 20-23 Dec stored n 1 / band n 3; P12 3-4 Dec band n 3 / stored n 1; P12 week stays stored n 1 / band n 4; P01 18-20 Dec stored n 2.
- **P04 4-7 Jan band (152.5, n 10) is a sampling artefact** (two comps found only in the 0.3 km box, two cheaper listings appeared); 4-7 Jan positioning uses the stored median (n 5).
- **Card-to-room ratios** (0.765 in December, ~0.90 in January, + £142 cleaning) are inferred from card totals, not from Airbnb price breakdowns; the P04 +10-15% card estimates depend on them. P12 1-night card ratio unknown (3-4 Dec estimate).
- **P12 3 Dec room price** comes from the neighbourhood `final_price` (286); `prices.csv` starts 4 Dec. PriceLabs prices moved between the snapshot and the neighbourhood call (P12 11-12 Dec).
- **PriceLabs default-vs-final gaps** on P04 (-5.5% to -14.5%): cause NOT VERIFIED (pricelabs agent).
- **As-sold all-in** = room + cleaning from Smoobu; Airbnb guest fee not added (host-only fee assumed, NOT VERIFIED).
- **Comps not returned on any stay today** (kept; inactivity NOT VERIFIED): P01 852256049507701872; P09 958156921765583815; P12 1670196516322802487 (tenth day); P15 1371771992549776701, 1444741453093610023, 1528442618668335413.
- P01 cleaning £149 is carried, not re-read. P04 4-6 Dec, 31 Dec-2 Jan, 23-26 Dec, 24-26 and 25-27 Dec have no stored comp returned (n 0). February (new P04 -2% min 4) not priced.
- Comp cancellation policies, band-listing sleeps and current lift/view/parking: NOT CHECKED today (carried from 25 Oct-15 Nov listing reads).
- NL percentiles: horizon not stated, host-only-fee basis, 1-3BR (P04, P01) or 2-3BR (P12). Market bands, not like-for-like.
