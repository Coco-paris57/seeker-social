# Competitor positioning: EAST batch (D = 2026-12-09)

Batch: P01, P04, P07, P09, P12, P15.
- **P01 and P07 are blocked** (P07 on purpose, policy `intentional_blocks`; P01 inside its handback block set to 20 Dec). Numbers only, nothing proposed.
- **P15** has no listing of ours (reference only). **P09** was handed back on 26 Nov (trend only).
- **P12**: policy `handbacks.P12` still says the last night is 13 Dec, and that is still not confirmed (a-p12-handback-0412). P12 is shown both ways: **handback-aware** (nothing after 13 Dec is ours, so nothing is proposed) and **continuing**. **New today: Reyhan edited P12 again at 9 Dec 00:19:55Z** (25 Dec +9%, see 2). That is the second edit in three days on nights after the policy handback.

**Method** (same as 26 Nov-8 Dec; scripts copied from scratchpad `east08/bin` to `east09/bin`. Only dates, paths and the stay list changed.)
- **Comp ids:** the same set as 8 Dec (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.**
  - Four comps were not returned on any stay today. They are the same four as 4-8 Dec: P01 852256049507701872; P12 53017356; P15 1371771992549776701 and 1528442618668335413. They are kept. Whether they are inactive is NOT VERIFIED (6th day).
  - P12 29297702 still shows a placeholder-like price and stays out of the medians.
  - P07 has no stored set. A 1BR reference band within 1.0 km was searched instead.
- **Access:** public Airbnb search pages only.
  - Wide searches: **144, 0 failures (07:06:06-07:43:17Z)**.
  - Comp/stay checks in a 0.3 km box: **790, 0 errors, 32 hits (07:08:59-07:42:58Z)**.
  - Box size by property: 2.5 km P04, 1.8 km P09, 1.3 km P01/P12/P15, 1.0 km P07. Search party: 4 for 2BR, 3 for 1BR.
  - **15 P12 rechecks** in a 0.15 km box around our listing (search party 2, 07:06:07-07:06:32Z).
  - **Booking.com: NOT CHECKED** (not loaded; no bot-check bypass).
- **Price basis is what guests see:** the Airbnb card total divided by nights, after discounts. Cleaning and Airbnb fees are **included**; no separate taxes are shown. Ours are priced the same way.
  - PriceLabs/Smoobu prices (`prices.csv` 9 Dec; PriceLabs = Smoobu on every night used here) are **room only, cleaning excluded**.
  - Stays of 7+ nights include the 15% weekly discount (policy).
- **Stays (same dates for comps and us):**
  - Defaults: next Fri-Sun **11-13 Dec**, midweek Tue-Thu **15-17 Dec**, 30 days out **8-10 Jan (new)**. The 7-9 Jan and older trend stays are kept.
  - P04 adds **8-11 Jan, 9-12 Jan and 18-21 Jan (new)**. P07 adds 8-10 Jan. P12 rechecks add 8-11 Jan.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius. Ours and anything above £1,000/n are excluded. P04's 1531... operator units count as one ("op").
- **"Supported"** means comp median x 0.85-1.00 (the `quality_premium` range for P04/P12: -0.15, at the cap). It is converted to a room price using each stay's own card/room ratio, so it is approximate.
- **Data written:** `data/snapshots/2026-12-09/comps.csv` was already present (89,744 lines; another agent had copied it forward). I appended **2,665 rows** under `flock` on `.comps.csv.lock`:
  - 1,036 `comp-east` (every stored comp x stay; NOT RETURNED rows are kept with a blank price)
  - 1,313 `east-refband` (`Pxx:band`, incl. P07)
  - 316 `east-ours`: Airbnb all-in prices incl. 1455; PriceLabs room rows incl. P01/P07; 5 AS SOLD rows; 15 P12 RECHECK rows.
  - After the write: 92,409 lines, every row 11 columns, no guest data. "guests=" in the rows is the search party only.
- **PriceLabs (read-only, 7 calls, strictly one at a time, all 200):**
  - `get_user_logs` (listing log; P12, P04, P01, P07, P09; 7-9 Dec).
  - `get_listing_prices` with `reason=true` for P04 13-14 Dec, P04 23-24 Dec and P12 24-25 Dec.
  - `get_neighbourhood_data` detail for P12, P04, P01 and P07 (saved to scratchpad `east09/dl/nd_*_detail.json`).
  - Smoobu was not called. I used `prices.csv` and `reservations.csv` from 9 Dec. The P04/P12 future reservation rows are identical to 8 Dec.

## What changed since 8 Dec (this batch)
**1. Reyhan's P04 -5% came off every open December night (`get_user_logs`; reason API).** It is still on booked nights.
- **8 Dec 17:16:39Z: DSO 13-15 Dec, 0% (no price), min stay 2.**
  - Reason API (refreshed 9 Dec 00:22:34Z) shows no DSO step on 13 or 14 Dec: base 200, seasonality, demand, last-minute -3/-4%, **OBA -15%** -> 13 Dec **153**, 14 Dec **151**.
  - Result: 146/143/143 -> **153/151/150** (+5%).
  - **Minimum stay 3 -> 2 ("2 (Listing Override)").** Airbnb 1657 now sells **13-15 Dec (2 n) at £362** and 14-16 Dec at £360.
- **8 Dec 17:16:33Z: DSO 8-9 Dec, 0%, min stay 2.** 9 Dec is not in `prices.csv` (the file starts 10 Dec). Whether 9 Dec is now sellable is NOT CHECKED. It is a one-night gap before booked 10 Dec, so a 2-night minimum cannot be met there anyway.
- **9 Dec 00:21:59Z: DSO 20-23 Dec, 0%, min stay 3.**
  - Reason API 23 Dec: base 200, seasonality -3%, demand 0%, **OBA -15%** -> **165**. There is no DSO step.
  - Result: 20-23 Dec 155/156/155/157 -> **163/164/163/165** (+5%).
- **Still live:** the 7-26 Dec -5% on the other nights. All of them are booked: 10-12 Dec, 16-19 Dec and 24-26 Dec (the 24 Dec reason shows "Date Override (Listing) -5%"). The **2-31 Jan -2%** is also still live; there is no log removing it.
- **Policy conflict, for Corentin: confirm or revert.** Min stay 2 on 13-15 Dec (and 8-9 Dec) goes against policy `listing_facts.P04.min_stay_rule` ("Never open for less than 3 nights"). It is live on Airbnb (13-15 Dec bookable at £362).
- Timing note: P04's 17:16:33-39Z edits on 8 Dec fall between the P05 push (17:16:06Z) and the P20 push (17:16:41Z) in the dispatcher's push list. That may be the "daytime refresh" asked about. NOT VERIFIED: I did not pull P05/P20 logs.

**2. P12: Reyhan set 25 Dec to +9% (9 Dec 00:19:55Z, min 3), replacing the +2% from 7 Dec on that night.**
- Reason API 25 Dec: base 299, seasonality -5% -> 284, demand 0% -> 285, **OBA +0%** (still 16 days out), **DSO +9%** -> **310** (last 288).
- **24 Dec 291 -> 276 is the engine:** seasonality -4%, demand -1% -> 285, **OBA -5%** (entered the 0-15 day window) -> 271, DSO +2% -> 276.
- 25 Dec gets the same OBA -5% tomorrow. Estimate: about 295 (NOT VERIFIED).
- This edit was made after the 13 Dec handback in policy, on nights after it. For Corentin: **confirm handback or continuing**.

**3. P04 8 Jan 134 -> 159 (+19%).** 8 Jan entered the 16-30 day window. This is the same OBA step (-15% -> +5%) that the reason API showed for 7 Jan yesterday. 8 Jan was not reason-checked today. 9-10 Jan are still at 135/136 (31+ days out).

**4. P04 24 Dec 198 -> 160 has no revenue effect.** 24 Dec is **booked**: Airbnb 24-27 Dec, made 29 Nov. Reason API: OBA -15% and DSO -5%. The asked stay 20-24 Dec covers the nights 20-23 Dec.

**5. Comps:** 249 of 350 like-for-like comp/stay prices are within £1 of 8 Dec. Moves of £10 or more:
- **P12 1077363497194834681: -£10/n on every stay** (15-18 Dec 235 -> 225; 21-24 Dec 335 -> 325; 11-13 Dec 247.5 -> 187.5).
- **P04 1577633201778145138: -£10 to -£22** (4-7 Jan 245.33 -> 223.33; 14-16 Dec 205 -> 195; 26-28 Dec 225 -> 205).
- P15 1617544963466664181: 15-17 Dec 124 -> 111; 7-9 Jan 205.5 -> 183.
- P09 1376679869251315227: 7-9 Jan 143.5 -> 155.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 9 Dec)
These are market bands, not comps. "Ours" is the PriceLabs room price from `prices.csv` 9 Dec.
- Compsets: P12 NL 2-3BR (136); P04 NL 1-3BR (183); P01 NL 1-3BR (285); P07 NL 0-2BR (206).
- Basis "Host-only fee"; the horizon is not stated.
- Percentiles are interpolated from the stay-average daily P25/P50/P75/P90.

| Ref | Summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 9 Dec) | Ours vs daily market (stay average), 8 Dec in brackets |
|---|---|---|---|
| P12 | 2BR 163/204/242/297 (121) | **50% / 25% vs 41% / 27%** (8 Dec 53% / 27%) | **15-18 Dec £254.67 (167.7/210.0/259.7/311.0): P72** (P73); **18-21 Dec £274.33: P76** (P76); **21-24 Dec £272.33: P71** (P72); **23-26 Dec £287.33: P74** (P73); 24 Dec alone £276: P68; 25 Dec alone £310: P78; **11-14 Jan £201.67 (152.7/180.3/235.0/312.3): P60** (P59) |
| P04 | 2BR 140/170/210/235 (92) | 60% / 30% vs 27% / 16% | **13-16 Dec £151.33 (124.7/159.3/195.7/235.3): P44** (P39); **20-24 Dec £163.75: P48** (P44); 20-23 Dec P49; **8 Jan alone £159: P53**; 8-11 Jan P44; 7-10 Jan P50; 4-7 Jan P61; 11-14 Jan P44; 18-21 Jan P44; 25-28 Jan P43 |
| P01 | 2BR 218/262/327/424 (144) | 100% / 100% vs 38% / 25% (blocked) | 18-20 Dec £253: **P57**; 18-21 Dec P55; 11-13 Dec £244: P56; 15-17 Dec £197.50: P35; 8-10 Jan £189.50: P43 |
| P07 | 1BR 100/124/142/172 (95) | 100% / 100% vs 28% / 18% (blocked) | 11 Dec £231: **P84**; 12 Dec £205: **P80**; 15-17 Dec £183: P77; 8-10 Jan £206: P90 |

## Priority 1: P12 Mile End
- **Is Airbnb still offering P12 from 15 Dec? Yes, for the fifth day.**
  - 13 of 15 rechecks (07:06Z) return Airbnb 1414703602412646285 at 4.27 (15) as bookable. Examples: 15-18 Dec £735, 18-21 Dec £780, 23-26 Dec £810 (from £926), 11-14 Jan £695, 18-21 Jan £701.
  - Not returned: 14-17 Dec (14 Dec is booked) and 7-9 Jan (2 nights against a min stay of 3).
  - `reservations.csv` P12 is unchanged: no new stay and no re-block.
  - The PriceLabs logs show a **new Reyhan edit on 9 Dec** (25 Dec +9%). That points to continuing.
- **Quality:** `quality_premium(4.27, 4.86)` = **-0.15** (cap). Ours is 4.27 from 15 reviews; the stored comp median is 4.86 from 26 reviews (gap -11). **Supported: comp median x 0.85-1.00.**
- **Booked next 30/60:** 50% / 25% vs market 41% / 27%. `recommend` = **hold** at both horizons ("in line with market at P50", median stored percentile P50). Yesterday it was raise +10% / +5%: occupancy fell from 53% to 50% and the percentile rose.
- **Handback-aware view:** none of the asked nights is ours, so nothing is proposed.

### Asked stays: price percentile vs like-for-like comps (Airbnb cards 9 Dec)
| Stay | Ours Airbnb all-in £/n (8 Dec) | Room PL = Smoobu (8 Dec) | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room: stored / band | Market pctl (room) | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **15-18 Dec** | **245.00** (£735 from £838) (245.67) | 252/250/262 (251/254/262) | 225 (5), **+8.9%, P60** | 228.83 (16), **+7.1%, P62** | 199-234 (-22% to -8%) / 202-238 (-21% to -7%) | P72 | **about -8%** (yesterday -5%; comp 1077363... cut £10/n) |
| **18-21 Dec** | **260.00** (£780) (258.67) | 278/283/262 (278/280/260) | 288.5 (2), **-9.9%, P50** | 321.5 (8), **-19.1%, P25** | 259-304 (-6% to +11%) / 288-339 (+5% to +24%) | P76 | **about +5%** |
| **21-24 Dec** | **258.33** (£775) (258.33) | 273/268/276 (272/268/277) | 325 (3), **-20.5%, P33** | 295.34 (12), **-12.5%, P42** | 291-343 (+7% to +26%) / 265-311 (-3% to +14%) | P71 | **about +5%** (mainly 24 Dec back toward 290) |
| **23-26 Dec** | **270.00** (£810 from £926) (268.33) | 276/**276**/**310** (277/291/288) | 345 (2), **-21.7%, P0** | 294.84 (16), **-8.4%, P38** | 312-367 (+9% to +28%) / 267-314 (-7% to +9%) | P74 | **hold to +5%**: Reyhan's +9% on 25 Dec is inside the supported range; 24 Dec at 276 is the low night |
| **11-14 Jan** | **231.67** (£695) (231.00) | 197/202/206 (196/201/206) | 225 (5), **+3.0%, P60** | 224.0 (27), **+3.4%, P63** | 166-196 (-17% to -3%) / 166-195 (-18% to -3%) | P60 | **about -7%** (unchanged) |
| 24-27 Dec | 279.33 (from 320) (277.67) | 276/310/313 | 354.16 (2), -21.1%, P0 | 295.33 (11), -5.4%, P36 | 323-380 (+8% to +27%) / 269-317 (-10% to +6%) | | hold |
| 19-22 Dec | 258.67 (257.33) | 283/262/273 | 302.16 (2), -14.4%, P50 | 306.0 (8), -15.5%, P25 | 271-319 (-1% to +17%) / 274-323 (+1% to +18%) | | about +5% |
| 16-19 Dec | 251.67 (252.67) | 250/262/278 | 290.67 (3), -13.4%, P33 | 232.67 (9), +8.2%, P56 | -2% to +15% / -21% to -8% | | hold (sources split) |
| 6-9 Jan | 240.67 (246.00) | 223/219/227 | 254.34 (4), -5.4%, P50 | 230.83 (18), +4.3%, P56 | -10% to +6% / -18% to -4% | | about -5% |

- Stored comps on the asked stays (Airbnb all-in £/n):
  - 15-18 Dec: 176.33 / 210 / 225 / 282.67 / 291.67 (1120913..., 1670196..., 1077363..., 1383544..., 1098554...).
  - 18-21 Dec: 225 / 352.
  - 21-24 Dec: 193.33 / 325 / 346.67.
  - 23-26 Dec: 325 / 365.
  - 11-14 Jan: 140.67 / 220 / 225 / 282 / 346.67.
  - The Christmas stored medians are thin (n 2-3). The bands (n 8-16) are the better read there.
- **Net on the asked stays (continuing):** the pattern is the same as yesterday. 15-18 Dec is high (about -8%). 18-24 Dec is low (about +5%, which reverses the engine's OBA -5%). 23-26 Dec holds (the 25 Dec +9% is supported). January is high (about -7%).
- Sold stays are unchanged: Booking.com 7-15 Dec at £189.03/n room and 28 Dec-6 Jan at £205.90/n.

## Priority 2: P04 Barking
- **Did Reyhan's -5% come off? Yes, on every open December night:** 13-15 Dec (8 Dec 17:16Z) and 20-23 Dec (9 Dec 00:21Z). Both were confirmed in the reason API (no DSO step). It is still on the booked nights (10-12, 16-19, 24-26 Dec). The **January -2% is still on.** **New: min stay 2 on 13-15 Dec** (policy says never under 3; confirm or revert).
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) is 4.33 from 12 reviews; the stored comp median is 4.83 from 30 (gap -18). **Supported: -15% to 0% vs comp median.**
- **Booked next 30/60:** **60% / 30%** vs market 27% / 16%. `recommend` = **raise +10%** at both horizons (median stored percentile P20).

### Asked stays (Airbnb cards 9 Dec): price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (8 Dec) | Room PL = Smoobu (8 Dec) | Stored median (n), vs, pctl | Band op median (n), vs | Supported room on stored (vs today) | Market pctl |
|---|---|---|---|---|---|---|
| **13-16 Dec** | **163.33** (£490 from £551) (157.67) | **153/151/150** (146/143/143) | 222 (3: 193.33 / 222 / 270), **-26.4%, P0** | 213.33 (6), -23.4% | **175-206 (+16% to +36%)** | P44 |
| 13-15 Dec (2 n, new with min 2) | 181.00 (£362 from £403) | 153/151 | 222 (3), -18.5%, P0 | 222 (7), -18.5% | 158-186 (+4% to +23%) | |
| 14-16 Dec (2 n) | 180.00 (£360) | 151/150 | 216 (4), -16.7%, P0 | 216 (8), -16.7% | 154-181 (+2% to +20%) | |
| **20-24 Dec** | **161.00** (£644 from £732) (154.75) | **163/164/163/165** (155/156/155/157) | 222 (1), **-27.5%, P0** | 222 (3), -27.5% | **192-226 (+17% to +38%)** (n 1-3, thin) | P48 |
| 20-23 Dec | 172.33 (£517 from £583) (166.33) | 163/164/163 | 222 (1), -22.4%, P0 | 222 (3), -22.4% | 179-210 (+9% to +29%) | P49 |
| 21-24 Dec | 173.00 (£519) (167.00) | 164/163/165 | 222 (1), -22.1%, P0 | 191 (5), -9.4% | 179-210 (+9% to +28%) | |
| 24 Dec | booked (Airbnb 24-27 Dec, made 29 Nov) | 160 (198) | | | nothing to sell | |
| 4-7 Jan | 172.67 (£518 from £584) (185.33) | 167/162/162 (173/169/169) | 207 (5), -16.6%, P20 | op 158.67 (13) artefact; raw 207 (17), -16.6% | 167-196 (+2% to +20%) | P61 |
| 7-10 Jan | 184.00 (£552) (177.67) | 161/**159**/135 (166/134/134) | 199 (7), -7.5%, P29 | op 155 (13) artefact | 139-164 (-8% to +8%) | P50 |
| **8-11 Jan (new)** | **176.33** (£529) | **159**/135/136 | 199 (7), **-11.4%, P29** | 182 (14), -3.1% | 137-162 (-4% to +13%) | **P44 (8 Jan alone P53)** |
| 9-12 Jan (new) | 170.33 (£511) | 135/136/138 | 212 (6), -19.7%, P0 | 182 (10), -6.4% | 144-170 (+6% to +24%) | |
| **11-14 Jan** | **174.33** (£523) (173.67) | 138/141/144 | 223.33 (5), **-21.9%, P20** | 199 (11), -12.4% | 154-181 (+9% to +28%) | P44 |
| 18-21 Jan (new) | 175.33 (£526) | 140/141/145 | 199 (5), -11.9%, P40 | 192.5 (12), -8.9% | 137-161 (-4% to +14%) | P44 |
| 25-28 Jan | 174.00 (£522) (173.67) | 142/140/140 | 199 (7), -12.6%, P29 | 195.5 (14), -11.0% | 137-161 (-3% to +14%) | P43 |
| 4-11 Jan (7 n, weekly 15% in) | 134.43 (£941 from £1,116) (134.29) | 167/162/162/161/159/135/136 | 189.43 (5), -29.0%, P20 | 136.71 (15), -1.7% | | |

**What the evidence supports (9 Dec):**
- **13-16 Dec: about +15% to +20%.** Removing the -5% added 5% (£473 -> £490). The stay still sits -26% vs stored (n 3) and -23% vs band; market P44. The rest of the gap is the engine's **OBA -15%** (0-15 days), not demand.
- **20-24 Dec: about +17% to +20%.** Removing the -5% added 4% (£619 -> £644). The stay still sits -27.5% vs comps (n 1-3, thin); market P48. The remaining cut is OBA -15% (reason API 23 Dec).
- **8 Jan 134 -> 159: hold.** 8-11 Jan sits at -11.4% vs stored (n 7), inside the supported -15% to 0%. 7-10 Jan is at -7.5%: hold.
- **Rest of January: +2% (Reyhan's -2% DSO back to 0), and about +9% on 11-14 Jan.** 11-14 Jan is -22% vs stored and -12% vs band. 9-12 Jan is -20% vs stored. 18-21 / 25-28 Jan are -12% / -13%.
- `recommend` +10% (P20) is **adopted for 13-16 Dec and 20-24 Dec**. The January steps are smaller.
- **For Corentin: confirm or revert.** Min stay 2 on 13-15 Dec (and 8-9 Dec) conflicts with policy. The January -2% DSO is still on; comp evidence supports removing it.

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 9 Dec (07:12-07:17Z) | Our nights (1657; `reservations.csv` 9 Dec) |
|---|---|---|---|
| **9-12 Dec** | **£644** from £736 (214.67) (8 Dec £591) | **bookable** | 9 Dec not in prices.csv; **10-11 Dec BOOKED** |
| **10-13 Dec** | **£601** from £686 (200.33) | **bookable** | **BOOKED (Airbnb, made 27 Nov)** |
| 10-12 / 10-14 / 11-13 / 11-14 Dec | £438 / £754 / £445 from £502 / £597 from £681 | bookable | booked nights |
| **16-20 Dec** | **£764** from £877 (191.00) | **bookable** | **BOOKED (Airbnb, made 30 Nov)** |
| 16-19 / 17-20 / 18-20 / 15-19 / 14-17 Dec | £595 / £608 / £451 / £748 / £578 | bookable | booked nights |
| **2-4 Jan** | **£452** (226.00) | **bookable** | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)** |
| **3-5 Jan** | **£420** from £473 (210.00) | **bookable** | **3 Jan BOOKED** |
| 13-15 / 13-16 / 14-16 / 15-17 Dec | £422 from £475 / £575 from £655 / £422 / £428 | bookable | open; 1657 sells 13-15 £362, 13-16 £490, 14-16 £360 |
| any stay with a night from 19 Dec to 1 Jan | n/a | **not returned (15th day)** | 20-24 Dec open on 1657 (£644) |
| **January:** 4-6 / 4-7 / 5-7 / 5-8 / 6-8 / 6-9 / 7-9 / 7-10 / 8-10 / 8-11 / 9-12 / 11-14 / 15-17 / 18-21 / 22-24 / 25-28 Jan; 4-11 Jan | £414 / £562 / £414 / £581 / £435 / £600 / £452 / £618 / £451 / £615 / £616 / £623 / £453 / £616 / £459 / £618; £1,185 from £1,303 | **bookable** | all open on 1657 (min 3 / £518 / min 3 / £535 / min 3 / £554 / min 3 / £552 / min 3 / £529 / £511 / £523 / min 3 / £526 / min 3 / £522; £941) |

- **Is 1455 still selling the booked Dec/Jan nights? Yes (day 40).** 10-13 Dec £601, 11-14 Dec £597, 16-20 Dec £764, 18-20 Dec £451, 2-4 Jan £452 and 3-5 Jan £420 are unchanged. 9-12 Dec rose from £591 to £644 and still covers booked 10-11 Dec. Nights to close on 1455: **9-12 Dec, 16-19 Dec, 2-3 Jan**.
- **January: every night is open and bookable on 1455.** A booking there would not reach Smoobu. Several January stays fell £26 again (4-7 Jan £588 -> £562; 5-7 Jan £440 -> £414; 6-8 Jan £461 -> £435).
- **Price position:** `quality_premium(4.69, 4.83)` = **-0.056**, so the evidence supports **about -6% vs comp median**.
  - 1455 sits between -14% and +4% vs stored: 13-16 Dec -13.7% (P0); 4-7 Jan -9.5%; 7-10 Jan +3.5%; 8-11 Jan +3.0%; 11-14 Jan -7.0%; 25-28 Jan +3.5%. That is about where its quality puts it.
  - It asks 6-21% more than 1657 on shared stays: 13-16 Dec £575 vs £490 (+17.3%); 4-7 Jan £562 vs £518 (+8.5%); 8-11 Jan £615 vs £529 (+16.3%); 11-14 Jan £623 vs £523 (+19.1%).
  - **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich (blocked on purpose; numbers only)
- `prices.csv` 9 Dec: **11 Dec 212 -> 231**, 12 Dec 213 -> 205, 14-17 Dec 188/204/208/212 -> 178/172/194/199 (-5% to -16%), 28-31 Dec 321/321/318/311 -> 297 each (-5% to -7%), 8 Jan 207 -> 203. Every night is `Blocked`. No P07 PriceLabs log on 7-9 Dec.
- **Like-for-like comps: NOT AVAILABLE** (no stored set). 1BR Airbnb listings with 10+ reviews within 1.0 km, search party 3:
  - 11-12 Dec: n 0.
  - 11-13 Dec and 10-12 Dec: n 1 (899133562638012967, 4.79 (14), £241.50/n all-in).
  - 15-17 Dec: n 4, median £146 (117 / 120 / 172 / 241.5).
  - 8-10 Jan: n 5, median £153 (115-191).
  - 7-9 Jan: n 5, median £145.
- **PriceLabs market only (labelled):** 11 Dec = **P84** and 12 Dec = **P80** of the NL 0-2BR market (206); 15-17 Dec P77; 8-10 Jan P90. Nothing proposed (policy).

## Priority 4: P01 Bowsprit Point (blocked; numbers only)
- **Still `Blocked`.** Room 18/19/20 Dec is **243/263/227** (8 Dec 249/269/233); 11-12 Dec 243/245; 27 Dec 302 (312). Not returned on Airbnb. No P01 log on 7-9 Dec.
- Comps: 18-20 Dec stored **£339** (n 3: 290.5 / 339 / 528), band £400.25 (n 8). 18-21 Dec stored **£311.67** (n 7), band £333.33 (n 13).
- If reopened at today's room price + £149 cleaning (carried), before any Airbnb guest fee:
  - 18-20 Dec: **£327.50/n (-3.4% vs stored, P33)**.
  - 18-21 Dec: £294.00/n (-5.7%, P43).
  - Market P57 / P55.
- `quality_premium(4.75, 4.81)` = -0.024 on 4 reviews, so about -2% vs median. Nothing proposed (numbers only, as asked). Nights after 20 Dec are after the handback (policy).

## Priority 5: P09 Torrent Lodge
- Handback passed (26 Nov); trend only. Stored medians: 11-13 Dec £166.50 (n 2), 15-17 Dec £168 (n 5), 18-20 Dec £168 (n 3), 8-10 Jan £200.50 (n 1), 7-9 Jan £177.75 (n 2).
- Room (Blocked): 14-16 Dec 130/139/141 (8 Dec 143/147/149); 29 Dec 230 -> 252.
- `quality_premium(5.0, 4.535)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (blocked) | stored 309-339 (n 3-7) on 15-21 Dec | n/a (if reopened: P33, -3.4% on 18-20 Dec) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 38%/25% | raise-signal | about -2% vs median (numbers only) |
| P04 (synced 1657...) | 13-16 Dec 163.33; 13-15 Dec 181; 20-24 Dec 161; 20-23 Dec 172.33; 8-11 Jan 176.33; 7-10 Jan 184; 11-14 Jan 174.33; 25-28 Jan 174 | stored 194-246 (n 1-7) | **P0 in December; P0-P40 in January** | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 60%/30% vs 27%/16% | raise +10% (both) | **-15% to 0% vs median: 13-16 Dec about +15-20%; 20-24 Dec about +17-20% (the -5% is already off; the gap is OBA -15%); 8 Jan hold; rest of January +2% (drop the -2% DSO), 11-14 Jan about +9%** |
| P04 unsynced 1455... | 187-227 on 9 Dec-28 Jan, **incl. booked 9-12 Dec 214.67, 10-13 Dec 200.33, 16-20 Dec 191, 2-4 Jan 226, 3-5 Jan 210** | | -14% to +4% vs stored | 4.69 | 26 | -0.056 | | | **about -6% vs median (where it sits); close 9-12 Dec, 16-19 Dec, 2-3 Jan now**; January open: map, close or unlist |
| P07 | blocked on purpose; room 11/12 Dec 231/205 | comps NOT AVAILABLE (n 0-1 on 10-13 Dec) | market P80-P84 (labelled PriceLabs) | n/a | n/a | n/a | 100%/100% (blocked) | n/a | nothing proposed (policy) |
| P09 | handback passed | 166.50-200.50 (n 1-5) | n/a | 5.0 vs 4.535 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 40%/25% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable from 15 Dec (day 5)**: 15-18 Dec 245; 18-21 Dec 260; 21-24 Dec 258.33; 23-26 Dec 270; 11-14 Jan 231.67 | band 224-321.5 (n 8-27); stored 225-345 (n 2-5) | stored P0-P60; band P25-P63 | 4.27 vs 4.86 | 15 vs 26 (-11) | -0.15 | **50%/25% vs 41%/27%** | **hold** (P50) | **Handback-aware: nothing after 13 Dec is ours. Continuing: 15-18 Dec about -8%; 18-24 Dec about +5%; 23-26 Dec hold to +5% (Reyhan's 25 Dec +9% is supported); 11-14 Jan about -7%** |
| P15 | no listing of ours | reference (tables) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 9 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | **Still unconfirmed, and contradicted again:** Reyhan set 25 Dec +9% on 9 Dec 00:19:55Z, after the +2% on 21-25 Dec on 7 Dec. Airbnb still sells P12 from 15 Dec (13 of 15 rechecks bookable, day 5). For Corentin: confirm handback or continuing. |
| P12 24/25 Dec | 24 Dec 291 -> 276: engine OBA -5% entering the 0-15 day window (DSO +2% still applies). 25 Dec 288 -> 310: Reyhan's DSO +9%; OBA -5% is due tomorrow (estimate about 295). |
| **t-p04-doublebook** | **Not fixed (day 40).** 1455 still sells booked 9-12 Dec (£644), 10-13 Dec (£601), 11-14 Dec (£597), 16-20 Dec (£764), 18-20 Dec (£451), 2-4 Jan (£452) and 3-5 Jan (£420). Closed 19 Dec-1 Jan (day 15). Open across January. |
| **a-reyhan / P04 DSOs** | **The December -5% came off the open nights:** 13-15 Dec (8 Dec 17:16:39Z) and 20-23 Dec (9 Dec 00:21:59Z); reason API confirms. **New: min stay 2 on 13-15 Dec and 8-9 Dec. This conflicts with policy (min 3): confirm or revert.** The January -2% is still on: removal supported. |
| P04 24 Dec 198 -> 160 | Booked night (Airbnb 24-27 Dec). OBA -15% plus the remaining DSO -5%. No revenue effect. |
| P04 8 Jan 134 -> 159 | Engine OBA step entering 16-30 days, as forecast. 8-11 Jan sits at -11.4% vs stored: hold. |
| P01 / P07 | Blocked; numbers only. |
| P04 comp set | 7 of 7 live. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-09 07:06:06-07:43:17Z.
- "8 Dec x" = the same comp and stay on 8 Dec, shown where it differs by more than £1.
- `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable).
- Band median = the op-collapsed band as computed. P12 bands exclude 29297702 only when it is above £1,000/n.
- Full source for every row: `data/snapshots/2026-12-09/comps.csv` (`comp-east`, `east-refband`, `east-ours`). Each row has the stay, search party, basis, check time and search URL.
- Cancellation policy: NOT CHECKED. Differentiators come from listing-page reads on 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 27 Dec-29 Dec | 27 Dec-30 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | 205 | – | – | – | – | – | – | – | – | – | – | – | 256.67 | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 359 | 309 | 247* | 232 (8 Dec 229) | 235 (8 Dec 232) | 237 | 244 | 307 | 405 (8 Dec 382) | 507 (8 Dec 484) | 709 | 384 (8 Dec 387) | 362 (8 Dec 365) | 435 | 429.67 (8 Dec 431.67) | 329 (8 Dec 359) | 339 (8 Dec 342) | 509 (8 Dec 577) | 335.67* (8 Dec 337.67) | 354 (8 Dec 357) | 654 (8 Dec 730) | 677.67 (8 Dec 739.67) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (173) | none listed | – | – | 258 | 238 | 217.5 (8 Dec 219) | – | – | – | – | – | – | – | – | – | – | 212 | – | – | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.85 (59) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 374.33 (8 Dec 398) | – | – | – | 311.67 (8 Dec 338.67) | – | – | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 382.67* | – | – | – | 382.67 | – | – | 382.67 |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | 311 (8 Dec 436) | 346 | 346 (8 Dec 408) | 346 (8 Dec 408) | 346 (8 Dec 408) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | – | 272 (8 Dec 283.5) | 232 | 222 | 212 | 212 | 212 | 212 | – | – | – | – | – | 280.5 (8 Dec 292) | – | 287.5 (8 Dec 299.5) | 290.5 (8 Dec 302.5) | – | 289.33 (8 Dec 301.33) | 289 (8 Dec 301) | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | – | 295 | 275 | 275 | 275 | 275 | 275 | 275 | – | – | – | – | – | 335 | – | – | – | – | – | – | 345 | 336.67 |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | – | 472 | – | 375 | – | – | – | – | – | – | – | – | – | 533 | 556.33 (8 Dec 552) | 539.5 | 528 | 545.5 | 524 | 534 | – | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 284.67 | – | – | – | 281 | – | – | 292.33 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **359** (1) | **309** (5) | **258** (5) | **256.5** (6) | **235** (5) | **256** (4) | **228** (4) | **275** (3) | **405** (1) | **507** (1) | **709** (1) | **384** (1) | **362** (1) | **385** (4) | **382.67** (5) | **308.25** (4) | **339** (3) | **527.25** (2) | **311.67** (7) | **354** (3) | **499.5** (2) | **359.67** (4) |
| **Band median (n)** | | | | | 359 (3) | 302 (14) | 249.5 (24) | 241 (25) | 236 (26) | 237 (26) | 231.5 (25) | 249.25 (20) | 241 (13) | 371.75 (10) | 646.5 (4) | 390 (5) | 376 (6) | 369.25 (10) | 302.67 (15) | 329 (9) | 400.25 (8) | 492.5 (6) | 333.33 (13) | 367 (7) | 396.75 (8) | 382.67 (13) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 9 Dec-12 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 21 Dec-23 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 22 Dec-24 Dec | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 268.33 | – | 236 | – | – | 236 | – | – | 244.33 | – | 252.33 | 252.33 | 244.33* | 236 |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | 270 | 270 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | – | – | – | – | – | – | 270 | – | – | – | – | 270 | – | 270 | 270 | 270 | 270 | 270 | 270 | 270 | 270 | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 202.57 | 225 | 225* | – | 225 | 225 | 225 | 225 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (30) | Free parking/Superhost/Guest fav | – | 118 (8 Dec 130) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 131 (8 Dec 133.33) | – | – | – | 140.33 (8 Dec 143.67) | 114.29 (8 Dec 115.71) | 131.33 (8 Dec 134) | 133 (8 Dec 134.67) | – | 135.67 | 135.67 | – | 134.33 |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | 195 (8 Dec 205) | 250 | 237.5* | 225 (8 Dec 236) | 225 (8 Dec 247) | 225 (8 Dec 247) | 225 (8 Dec 236) | 237.5 | 250 | – | – | – | – | – | – | – | 205 (8 Dec 225) | – | – | – | – | – | – | – | 195 (8 Dec 205) | 193.33 (8 Dec 203.33) | – | – | – | – | – | – | – | – | – | – | 223.33 (8 Dec 245.33) | 223.33 | – | 250 | 223.33 | 192.71 (8 Dec 203.29) | 223.33 (8 Dec 238) | 231.67 (8 Dec 239) | – | 240* | 240 | 231.67 | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | 222 | 199 | 199 | 203 | 207 | 207 | 207 | 207 | – | – | – | – | 228 | – | 222 | 222 | – | – | – | – | – | – | 222 | 222* | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199 | 189.43 | 204.33 | 201.67 | 222 | 199 | 199 | 199 | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.84 (31) | Parking (in name) | – | – | 187 | 190.5 (8 Dec 182) | 185.5 | 177 (8 Dec 185.5) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 168 | – | – | 168 | – | 173.67 | 177 | – | 180.33 (8 Dec 174.67) | 174.67 | 171.33 | 168 |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | – | 210 (8 Dec 212) | 217 | 209.5 | 202 | 202 | 202 | 212 | 222 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 210 (8 Dec 212) | 193.33 (8 Dec 195.33) | 210 (8 Dec 212) | 193.33 (8 Dec 195.33) | – | – | – | – | – | – | – | – | – | – | 185.33 | – | – | – | 185.33 | 155 | 185.33 | 190.33 | – | 195.33 | 195.33 | 190.33 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **181** | **163.33** | **180** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **172.33** | **161** | **173** | not bookable | not bookable | **172.67** | **174.33** | not bookable | not bookable | **174** | **134.43** | **178.33** | **184.67** | not bookable | **184** | **176.33** | **170.33** | **175.33** |
| 1455876748739910219 (unsynced, ours) | | | | | **222.5** | **214** | **225.5** | **226** | **217.5** | **207** | **207** | **210** | **226** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **200.33** | **219** | **188.5** | **199** | **214.67** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **187.33** | **207.67** | **226.5** | **229.5** | **206** | **169.29** | **193.67** | **200** | not bookable | **206** | **205** | **205.33** | **205.33** |
| **Comp median (n)** | | | | | **270** (1) | **210** (5) | **217** (5) | **209.5** (5) | **203** (5) | **207** (5) | **216** (4) | **218.5** (4) | **223.5** (4) | **237.5** (2) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **246** (2) | **205** (1) | n/a (0) | n/a (0) | n/a (0) | **270** (1) | n/a (0) | **222** (3) | **222** (3) | **216** (4) | **207.67** (4) | **246** (2) | **246** (2) | **246** (2) | **246** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **268.33** (1) | **207** (5) | **223.33** (5) | **212** (2) | **225** (3) | **199** (7) | **189.43** (5) | **194.83** (6) | **201.67** (7) | **222** (1) | **199** (7) | **199** (7) | **212** (6) | **199** (5) |
| **Band median (n)** | | | | | 270 (1) | 204.25 (10) | 199 (9) | 191.75 (8) | 203 (9) | 207 (9) | 208.5 (8) | 207 (7) | 198.25 (8) | 218 (5) | n/a (0) | 204.25 (2) | 196 (4) | 205.5 (4) | 194.33 (3) | 222 (3) | 222 (3) | 205 (3) | n/a (0) | 237.5 (1) | n/a (0) | 270 (1) | 235 (1) | 222 (7) | 213.33 (6) | 216 (8) | 209.33 (8) | 190 (7) | 229.75 (4) | 209.33 (6) | 231 (4) | 222 (3) | 222 (3) | 222 (3) | 191 (5) | 192 (5) | 226.33 (4) | 158.67 (13) | 199 (11) | 199 (7) | 200 (10) | 195.5 (14) | 136.71 (15) | 165.33 (14) | 163.83 (14) | 209 (6) | 155 (13) | 182 (14) | 182 (10) | 192.5 (12) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-18.5%) | P0 (-26.4%) | P0 (-16.7%) | – | – | – | – | – | – | P0 (-22.4%) | P0 (-27.5%) | P0 (-22.1%) | – | – | P20 (-16.6%) | P20 (-21.9%) | – | – | P28 (-12.6%) | P20 (-29.0%) | P33 (-8.5%) | P28 (-8.4%) | – | P28 (-7.5%) | P28 (-11.4%) | P0 (-19.7%) | P40 (-11.9%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | 168 | – | – | – | – | – | – | – | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 165 | 165 | – | – | – | – | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | 150.5* (8 Dec 146.5) | – | 155 (8 Dec 143.5) | – | – | – | – | – | – | – | – | 198.5 (8 Dec 196) | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | – | 248.5 | 200.5* | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | – | – | – | 248.5 | 248.5 | 248.5 | 244.67 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | 174 | – | – | – | – | – | – | 162 (8 Dec 164.5) | – | – | 215 (8 Dec 220) | 204 (8 Dec 209.5) | 189.5 (8 Dec 195.5) | 178.33 (8 Dec 184) | – | – | 224.5 (8 Dec 227.5) |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.65 (17) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 245 (8 Dec 242.67) | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **166.5** (2) | **168** (5) | **200.5** (1) | **177.75** (2) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **162** (1) | n/a (0) | n/a (0) | **231.75** (2) | **204** (3) | **219** (2) | **244.67** (3) | **168** (3) | **168** (3) | **224.5** (1) |
| **Band median (n)** | | | | | 168 (3) | 166.5 (8) | 174.5 (9) | 174.5 (11) | 174.5 (9) | 150 (11) | 127.75 (10) | 174.75 (8) | 156 (8) | 181.5 (4) | 206.5 (3) | 225.25 (6) | 206 (8) | 189.5 (5) | 174.5 (8) | 174.5 (8) | 168 (5) | 224.5 (3) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 15 Dec-20 Dec | 16 Dec-19 Dec | 14 Dec-21 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 187.5 (8 Dec 247.5) | 237.5 (8 Dec 247.5) | 237.5* | 237.5 (8 Dec 247.5) | 237.5 (8 Dec 247.5) | 237.5 (8 Dec 247.5) | 237.5* (8 Dec 247.5) | 237.5 (8 Dec 247.5) | 287.5 (8 Dec 297.5) | 337.5 (8 Dec 347.5) | 337.5 (8 Dec 347.5) | 337.5 (8 Dec 347.5) | 337.5 (8 Dec 347.5) | 337.5 (8 Dec 347.5) | 325 (8 Dec 335) | 287.5 (8 Dec 297.5) | 237.5 (8 Dec 247.5) | 337.5* (8 Dec 347.5) | 225 (8 Dec 235) | 225 (8 Dec 235) | 215 (8 Dec 225) | 225 (8 Dec 235) | 200.71* (8 Dec 210.71) | 225 (8 Dec 235) | 258.33 (8 Dec 268.33) | 325 (8 Dec 335) | 325 (8 Dec 335) | 261.67 (8 Dec 271.67) | 225 (8 Dec 235) | 225 (8 Dec 235) |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 365 | – | – | – | 291.67 | 291.67 | 310.2 | 316 | 258.71 | 352 | 346 | 346.67 | 383.33* | – | 352.67 | 346.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 172.33 (8 Dec 179.67) | 176.33 (8 Dec 185.67) | – | – | – | – | – | 193.33 (8 Dec 198.33) | – | – | – | 140.67 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.86 (21) | Superhost/Guest fav | – | 210 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 210 | 210 | – | – | – | – | – | – | – | – | 225* | 220 |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 (earlier read) | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1085 | 1060 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1032.33 | 1035 | 1035 | 1035 | 1032.33 | 1032.33 | 1030.2 | 1032.33 | 879.29 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 878.78 | 1049 | 1082.33 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | 282 | – | – | 284.5* | 283.5 (8 Dec 287) | 286 | – | – | – | – | – | – | – | – | 282 | – | – | 282 | 282.67 (8 Dec 285.67) | – | 290.67* (8 Dec 296.33) | – | – | – | – | – | – | 283.67 | 282 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **270** | not bookable | not bookable | **304** | not bookable | **245** | **232.8** | **251.67** | not bookable | **260** | **258.67** | **258.33** | **279.33** | not bookable | **240.67** | **231.67** |
| **Comp median (n)** | | | | | **187.5** (1) | **237.5** (3) | **237.5** (1) | **237.5** (1) | **261** (2) | **260.5** (2) | **261.75** (2) | **237.5** (1) | **287.5** (1) | **337.5** (1) | **337.5** (1) | **337.5** (1) | **337.5** (1) | **337.5** (1) | **345** (2) | **284.75** (2) | **237.5** (1) | **337.5** (1) | **225** (5) | **225** (5) | **262.6** (2) | **290.67** (3) | **229.71** (2) | **288.5** (2) | **302.16** (2) | **325** (3) | **354.16** (2) | **261.67** (1) | **254.34** (4) | **225** (5) |
| **Band median (n)** | | | | | 372.5 (3) | 240.5 (14) | 243 (14) | 240.5 (16) | 233.25 (18) | 254.5 (15) | 241.75 (16) | 257 (14) | 281.25 (14) | 317 (13) | 361.5 (7) | 315 (10) | 305.75 (12) | 309.75 (12) | 294.84 (16) | 287.5 (9) | 311 (7) | 311.5 (6) | 233.17 (16) | 228.83 (16) | 241.1 (12) | 232.67 (9) | 247.07 (10) | 321.5 (8) | 306 (8) | 295.34 (12) | 295.33 (11) | 262.11 (9) | 230.83 (18) | 224 (27) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-21.7%) | – | – | P0 (-9.9%) | – | P60 (+8.9%) | P50 (-11.3%) | P33 (-13.4%) | – | P50 (-9.9%) | P50 (-14.4%) | P33 (-20.5%) | P0 (-21.1%) | – | P50 (-5.4%) | P60 (+3.0%) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no Airbnb listing id of ours on file); reference band only, 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-12 Dec | 11 Dec-13 Dec | 10 Dec-12 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan |
|---|---|---|---|---|---|---|---|---|---|---|
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | n/a (0) | 241.5 (1) | 241.5 (1) | 146 (4) | 153 (5) | 145 (5) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | 111 (8 Dec 124) | 218* | 183 (8 Dec 205.5) | 170.5 | 170.5 | 170.5 | 170.5 | 183* | – | – | – | – | – | – | 137 | 156 | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 160 | 135 | 160 | 147.5 | 135 | 135* | 135* | 135 | 147.5* | 160 | – | – | – | 135 | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | – | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | – | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | 145 | 181 | 181* | 181 | 181 | 181* | 181 | 181 | – | – | – | 181 | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (206) | Garden view/Lift/Paid parking off/Superhost | – | 138.5 | 125.5 | 124 | 122.5 | 122.5* | 122.5* | 149 | 175.5* | – | – | 140.5 | 140.5 | 140.5 | 131.67 | 140.5 | 140.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **160** (1) | **138.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | **140.5** (1) | **160.75** (2) | **137.75** (2) | **131.67** (1) | **138.75** (2) | **148.25** (2) | n/a (0) |
| **Band median (n)** | | | | | 155 (2) | 139 (10) | 163.75 (10) | 147.5 (9) | 142 (11) | 155.75 (8) | 143 (6) | 146.5 (10) | 161 (4) | 160 (3) | n/a (0) | 175 (3) | 168.25 (8) | 152.5 (8) | 154.33 (7) | 150 (5) | 150 (3) | 188.5 (3) |

Data gaps:
- Booking.com: NOT CHECKED (not loaded; no bot-check bypass). Comp prices are Airbnb only.
- Four stored comps were not returned on any stay (P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413), day 6. Inactivity NOT VERIFIED; not replaced.
- P12 29297702 shows a placeholder-like price and is excluded from the medians.
- The P04 Christmas stored medians are n 1-3, and the P12 Christmas stored medians are n 2-3. The bands are thin as well (P04 20-24 Dec op n 3).
- P07: no stored comp set and no Airbnb id of ours on file. Market percentiles are PriceLabs only.
- P04 9 Dec after the 8-9 Dec min 2 DSO: NOT CHECKED (9 Dec is not in `prices.csv`; no listing-prices call for 9 Dec).
- P04 8 Jan: not reason-checked today. The OBA step is inferred from the 7 Jan reason of 8 Dec.
- P12 25 Dec OBA -5% tomorrow: estimate only.
- Cancellation policies of comps: NOT CHECKED.
- Airbnb guest fee on our AS SOLD rows: not added (host-only fee assumed, NOT VERIFIED).
- P05/P20 8 Dec 17:16Z push vs Reyhan's P04 edits: timing match only; P05/P20 logs not pulled by me.
