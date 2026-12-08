# Competitor positioning: EAST batch (D = 2026-12-08)

Batch: P01, P04, P07, P09, P12, P15.
- **P01 and P07 are blocked** (P07 on purpose, policy `intentional_blocks`; P01 inside its handback block set). Numbers only, nothing proposed.
- **P15** has no listing of ours. Reference only. **P09** handback passed (26 Nov). Trend only.
- **P12**: policy `handbacks.P12` says the last night is 13 Dec. That is still unconfirmed (a-p12-handback-0412). P12 is shown both ways: **handback-aware** (nothing after 13 Dec is ours, nothing proposed) and **continuing**. **New today: Reyhan edited P12 pricing on 7 Dec** (see 1). That suggests P12 is being run as continuing.

**Method** (same as 26 Nov-7 Dec; scripts copied from scratchpad `east07/bin` to `east08/bin`; only dates, paths and the stay list changed)
- **Comp ids:** the same set as 7 Dec (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.** Comps not returned on any stay today were kept. Their inactivity is NOT VERIFIED; they are the same four as 4-7 Dec: P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413. P12 29297702 still shows a placeholder-like price (£1,032-1,082/n) and stays out of the medians. P07 has no stored set; a 1.0 km 1BR reference band was searched.
- **Access:** public Airbnb search pages only.
  - Wide searches: **136, 0 failures (07:05:54-07:38:03Z)**.
  - Comp/stay checks in a 0.3 km box: **758, 0 errors, 21 hits (07:08:20-07:37:48Z)**.
  - Box size by property: 2.5 km P04, 1.8 km P09, 1.3 km P01/P12/P15, 1.0 km P07. Search party 4 for 2BR, 3 for 1BR.
  - Plus **14 P12 rechecks** in a 0.15 km box around our listing (search party 2, 07:05:29-07:05:51Z).
  - **Booking.com: NOT CHECKED** (not loaded; no bot-check bypass).
- **Price basis is what guests see:** the Airbnb card total divided by nights, after discounts, with cleaning and Airbnb fees **included** and no separate taxes shown. Ours are priced the same way.
  - PriceLabs/Smoobu prices (`prices.csv` 8 Dec; PriceLabs = Smoobu on every night used here) are **room only, cleaning excluded**.
  - Stays of 7+ nights include the 15% weekly discount (policy).
- **Stays (same dates for comps and us):**
  - Defaults: next Fri-Sun **11-13 Dec**; midweek Tue-Thu **15-17 Dec (new; 8-10 Dec has arrived)**; 30 days out **7-9 Jan (new)**; plus the trend stays from 7 Dec.
  - P04 adds **7-10 Jan and 9-12 Dec (new)**. P07: 11-12, 11-13, 10-12, 15-17 Dec, 7-9 Jan.
  - P12 rechecks add 17-20 Dec and 7-9 Jan.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius. Ours and anything above £1,000/n are excluded. P04's 1531... operator units count as one ("op").
- **"Supported"** means comp median x 0.85-1.00 (the `quality_premium` range for P04/P12, capped at -0.15), converted to a room price with each stay's own card/room ratio. Approximate. Where the band is an artefact or n <= 3, the stored median is used and noted.
- **Data written:** `data/snapshots/2026-12-08/comps.csv` was already present (81,883 lines; another agent copied it forward). I appended **2,493 rows** under `flock` on `.comps.csv.lock`:
  - 984 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with a blank price)
  - 1,210 `east-refband` (`Pxx:band`, incl. P07)
  - 299 `east-ours`: Airbnb all-in incl. 1455; PriceLabs room rows incl. P01/P07; 5 AS SOLD; 14 P12 RECHECK.
  - One of my own rows was corrected in place under the same lock: the P12 Booking.com AS SOLD stay is 7-15 Dec. A date substitution in my script had written it as 8 Dec.
  - After the write: 84,376 lines, every row 11 columns, no guest data. "guests=" in the rows is the search party only.
- **PriceLabs (read-only, 9 calls, strictly one at a time, all 200):**
  - `get_user_logs` listing (P12, P04, P01, P07; 6-8 Dec).
  - `get_listing_prices` `reason=true` for P12 21-23 Dec, P04 23 Dec and P04 7-8 Jan.
  - `get_listing_prices` (no reason) for P04 9 Dec.
  - `get_neighbourhood_data` detail for P12, P04, P01, P07 (saved to scratchpad `east08/dl/nd_*_detail.json`).
  - Smoobu: not called. Used `prices.csv` / `reservations.csv` from 8 Dec; the P04/P12 reservation rows are identical to 7 Dec.

## What changed since 7 Dec (this batch)
**1. Reyhan made new PriceLabs DSO edits on 7 Dec (`get_user_logs`). They were not in yesterday's report, which saw nothing after 5 Dec.**
- **P04 (Barking) 7-26 Dec: -5%, min 3** (09:53:14Z). This replaces the -3% from 5 Dec. **This is the cause of the 17-18 Dec -5%** (155/159 -> 147/151) and of the -2% to -5% on every P04 December night.
- **P04 2-31 Jan: -2%, min 3** (09:53:24Z). This replaces the -4% from 5 Dec, so January rose +1% to +3%.
- **P12 21-25 Dec: +2%, min 3** (09:48:10Z). This was **made after the 13 Dec handback in policy**, on nights after it. For Corentin: **confirm handback or continuing** (and update `policy.json handbacks.P12`). The P12 edit is in line with the comp evidence. The deeper P04 December cut is not. **Confirm or revert** (Corentin's direction is to cut PriceLabs discounts).

**2. P12 23 Dec 304 -> 277 (-8.9%): engine, against Reyhan's +2%.** Reason API for 23 Dec (refreshed 06:48:21Z):
- Base 299, seasonality -2% -> 292, demand -2% -> 286, **Occupancy Based Adjustment -5%** -> 271, **DSO +2%** -> **277**. Last price was 295; `price_with_default_discounts` 264.
- 21 and 22 Dec work the same way (OBA -5%; demand -4% / -6%) -> 272 / 268 (from 285/280). On 22 Dec the summary reads "Demand Factor is pushing prices down (-6%)".
- 21-25 Dec moved -4% to -9% even with Reyhan's +2%: the occupancy -5% now reaches these nights (15 days out or less) and the market demand factor fell.

**3. P04 23 Dec 201 -> 157 (-22%): engine plus Reyhan's DSO.** Reason API: base 200, seasonality -3% -> 194, demand 0%, **OBA -15%** -> 165, **DSO -5%** -> **157** (`user_price` 197, `price_with_default_discounts` 211). Summary: "Occupancy Based Adjustment is pushing prices down (-15%)". This is the same 0-15 day rule seen on 21 and 22 Dec.

**4. P04 7 Jan 132 -> 166 (+26%): engine.**
- Reason API: seasonality -13% -> 174, demand -7% -> 161, **OBA +5%** -> 169, DSO -2% -> **166** (last price 137).
- 7 Jan entered the 16-30 day window. 8 Jan is still 31+ days out and gets **OBA -15%** -> 137 -> DSO -2% -> **134**. This is the same step as 5 and 6 Jan.

**5. P04 9 Dec is now unavailable.**
- `get_listing_prices` 9 Dec: **`unbookable` = 1**, `booking_status` blank, price 118 (`user_price` 142).
- No Smoobu reservation, and no PriceLabs log entry touches it.
- It is a one-night gap (8 Dec is tonight) before the 10-13 Dec Airbnb stay, with a min stay of 3. **It could not be sold on 1657 either way.** What set `unbookable` (orphan-gap rule, channel block or Smoobu) is NOT VERIFIED.
- **The unsynced 1455 still sells it:** 9-12 Dec £591 (£197/n) is bookable and includes booked 10-11 Dec.

**6. Comps:** 231 of 300 like-for-like comp/stay prices are within £1 of 7 Dec. Moves of £10 or more:
- P01 41905186: Christmas/NYE -£14 to -£28 (2-4 Jan 405 -> 382, 1-3 Jan 512 -> 484); 18-22 Dec +£11 to +£25 (19-21 Dec 332 -> 357); 26-28 / 27-29 Dec +£30-32.
- P01 1684834789445533643: 18-25 Dec -£12 to -£13 (18-20 Dec 315.5 -> 302.5).
- P04 1577633201778145138: 5-7 / 6-8 Jan +£11 (it rose again).
- P15 1617544963466664181 6-8 Jan 190 -> 170.5.
- P12: only the excluded placeholder 29297702 moved. **No real P12 comp moved by £10 or more.**

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 8 Dec)
These are market bands, not comps. "Ours" is the PriceLabs room price from `prices.csv` 8 Dec.
- Compsets: P12 NL 2-3BR (137); P04 NL 1-3BR (183); P01 NL 1-3BR (286); P07 NL 0-2BR (204).
- Basis "Host-only fee"; horizon not stated.
- Percentiles are interpolated from the stay-average daily P25/P50/P75/P90.

| Ref | Summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 8 Dec) | Ours vs daily market (stay average) |
|---|---|---|---|
| P12 | 2BR 161/203/237/292 (122) | **53% / 27% vs 42% / 28%** (7 Dec 57% / 28%) | **15-18 Dec £255.67 (167.7/210.0/260.3/311.7): P73** (7 Dec P69); **18-21 Dec £272.67: P76** (P74); **21-24 Dec £272.33: P72** (P76); **23-26 Dec £285.33: P73** (P77); 23 Dec alone £277: P71; 24-27 Dec P75; **11-14 Jan £201.00 (153.0/180.7/235.7/312.7): P59** (P57); 6-9 Jan P62 |
| P04 | 2BR 140/172/211/235 (92) | 60% / 30% vs 28% / 17% (unchanged) | **13-16 Dec £144.00: P39** (P44); **17-18 Dec £147 (booked): P38**; **20-24 Dec £155.75: P44**; 20-23 Dec P44 (P50); **23 Dec alone £157: P42**; 9 Dec £118: below P25 (unbookable); **January:** **7 Jan alone £166: P62**; 7-10 Jan P45; 4-7 Jan P66; 11-14 Jan P43 (P41); 25-28 Jan P43 |
| P01 | 2BR 219/263/328/431 (145) | 100% / 100% vs 39% / 25% (blocked) | 18-20 Dec £259 (193/229/314/430): **P59**; 18-21 Dec P56; 11-13 Dec £247: P56; 15-17 Dec £198: P35; 7-9 Jan £186.50: P41; 27 Dec alone £312: P62 |
| P07 | 1BR 100/124/142/173 (93) | 100% / 100% vs 28% / 18% (blocked) | 11 Dec £212: **P80**; 12 Dec £213: **P82**; 15-17 Dec £206: P84; 7-9 Jan £206: P88 |

## Priority 1: P12 Mile End
- **Is Airbnb still offering P12 from 15 Dec? Yes, for the fourth day.**
  - 12 of 14 rechecks (07:05Z) return Airbnb 1414703602412646285 at 4.27 (15) as bookable. The other two: 14-17 Dec is not returned (14 Dec is booked), and 7-9 Jan is not returned (2 nights against a min stay of 3).
  - `reservations.csv` P12 is unchanged (no new stay, no re-block).
  - The only P12 PriceLabs log is Reyhan's +2% on 21-25 Dec (7 Dec), which points to continuing.
- **Quality:** `quality_premium(4.27, 4.86)` = **-0.15** (cap). Ours is 4.27 from 15 reviews; the stored comp median is 4.86 from 26 reviews (gap about -11). **Supported: comp median x 0.85-1.00.**
- **Booked next 30/60:** 53% / 27% vs market 42% / 28%. `recommend` = **raise +10% at 30 days** (median stored percentile P33) and **raise +5% at 60** ("in line with market but priced below what quality supports"). **Not adopted as a blanket move:** 15-18 Dec and January sit above the band; 18-24 Dec sits below it.
- **Handback-aware view:** none of the asked nights is ours, so nothing is proposed.

### Asked stays: price percentile vs like-for-like comps (Airbnb cards 8 Dec)
| Stay | Ours Airbnb all-in £/n (strike) (7 Dec) | Room PL = Smoobu (7 Dec) | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room (vs today) | Market pctl (room) | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **15-18 Dec** | **245.67** (from 280.33) (244.33) | 251/254/262 (250/251/260) | 235 (5), **+4.5%, P60** | 233.83 (16), **+5.1%, P62** | 207-243 (-19% to -5%) | P73 | **about -5%** (the band fell 242.67 -> 233.83) |
| **18-21 Dec** | **258.67** (from 295.67) (260.33) | 278/280/260 (279/284/261) | 293.5 (2), **-11.9%, P50** | 306.67 (9), **-15.7%, P33** | 275-323 (+1% to +19%) | P76 | **about +5%** (undo the occupancy -5%) |
| **21-24 Dec** | **258.33** (from 295.33) (271.67) | 272/268/277 (285/280/304) | 335 (3), **-22.9%, P33** | 288.67 (13), **-10.5%, P38** | 259-304 (-5% to +12%) | P72 | **about +5%** (yesterday hold; today's -4% to -9% took it below the band) |
| **23-26 Dec** | **268.33** (from 307.00) (282.33) | **277**/291/288 (304/305/302) | 350 (2), **-23.3%, P0** | 292.34 (16), **-8.2%, P31** | 264-311 (-7% to +9%) | P73 | **hold to +5%; restore 23 Dec to about 295** (its last price; +2% on the stay) |
| **11-14 Jan** | **231.00** (230.67) | 196/201/206 (197/200/205) | 235 (5), **-1.7%, P40** | 213.83 (28), **+8.0%, P64** | 158-186 (-21% to -7%) | P59 | **about -7%** (yesterday -12%; the band rose 203 -> 213.83) |
| 17-20 Dec (recheck only) | 259.33 (from 296) | 262/278/280 | not in the P12 comp stay list | | | | for reference |
| 19-22 Dec | 257.33 (261.67) | 280/260/272 | 307.16 (2), -16.2%, P0 | 306.17 (8), -16.0%, P12 | 274-322 (+1% to +19%) | | about +5% |
| 15-20 Dec (5 n) | 232.80 (232.60) | 251/254/262/278/280 | 267.6 (2), -13.0%, P50 | 225 (13), +3.5%, P54 | 218-256 (-18% to -3%) | | about -3% |
| 16-19 Dec | 252.67 (from 288.33) (251.67) | 254/262/278 | 296.33 (3), -14.7%, P33 | 245.17 (14), +3.1%, P50 | 218-257 (-18% to -3%) | | about -3% |
| 24-27 Dec | 277.67 (from 317.67) (286.00) | 291/288/313 | 359.16 (2), -22.7%, P0 | 298.16 (14), -6.9%, P29 | 271-319 (-9% to +7%) | P75 | hold |
| 26-28 Dec | 303.50 (from 346) (309.00) | 313/317 | 347.5 (1), -12.7%, P0 | 332.25 (8), -8.7%, P25 | 293-345 (-7% to +9%) | | hold |
| 6-9 Jan | 246.00 (243.00) | 221/218/214 | 259.34 (4), -5.1%, P50 | 234.33 (18), +5.0%, P61 | 176-207 (-19% to -5%) | P62 | about -5% |

- Stored comps on the asked stays (Airbnb all-in £/n):
  - 15-18 Dec: 1077363497194834681 235, 1098554019818216597 291.67, 1120913156789373408 185.67, 1670196516322802487 210, 1383544079404594066 285.67.
  - 18-21 Dec: 235 / 352.
  - 21-24 Dec: 335 / 346.67 / 198.33.
  - 23-26 Dec: 335 / 365.
  - 11-14 Jan: 235 / 346.67 / 141.67 / 220 / 282.
  - The Christmas stored medians are thin (n 2-3); the bands (n 9-16) are the better read there.
- **Net on the asked stays (continuing):** December before Christmas is split. 15-18 Dec is slightly high (-5%); 18-24 Dec is low (+5%, which reverses the engine's -5% occupancy cut, not Reyhan's +2%). Christmas holds. January is high (-5% to -7%).
- The sold stays are unchanged: Booking.com 7-15 Dec at £189.03/n room and 28 Dec-6 Jan at £205.90/n. No new P12 sale.

## Priority 2: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) is 4.33 from 12 reviews; the stored comp median is 4.83 from 29 (gap -17). **Supported: -15% to 0% vs comp median.**
- **Booked next 30/60:** **60% / 30%** vs market 28% / 17%. `recommend` = **raise +10%** at both horizons (median stored-comp percentile P20).
- **Open nights** (`prices.csv` 8 Dec):
  - 13-15 Dec (sold only as 13-16 Dec, min 3).
  - 20-23 Dec.
  - January from 4 Jan.
  - 9 Dec: `unbookable` (see 5).
  - 17-18 Dec: **booked** (Airbnb 16-20 Dec, made 30 Nov). The -5% on 17-18 Dec changes nothing that can be sold.

### Asked stays (Airbnb cards 8 Dec): price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (7 Dec) | Room PL = Smoobu (7 Dec) | Stored median (n), vs, pctl | Band op median (n), vs | Supported room (vs today) | Market pctl |
|---|---|---|---|---|---|---|
| **13-16 Dec** | **157.67** (£473 total) (161.33) | 146/143/143 (151/148/148) | 222 (3: 270 / 222 / 195.33), **-29.0%, P0** | 226 (6), **-30.2%** | **172-203 (+20% to +41%)** | P39 |
| **17-18 Dec** | booked (16-20 Dec, Airbnb) | 147/151 (155/159; -5% = Reyhan's DSO) | 17-20 Dec: 246 (2: 270 / 222) | 231 (4) | nothing to sell | P38 |
| **20-24 Dec** | **154.75** (£619) (167.00) | 155/156/155/**157** (161/163/162/**201**) | 222 (1), **-30.3%, P0** | 222 (3), **-30.3%** | **190-223 (+22% to +43%)** (n 1-3, thin) | P44 |
| 20-23 Dec | 166.33 (£499) (171.33) | 155/156/155 | 222 (1), -25.1%, P0 | 222 (3), -25.1% | 176-207 (+13% to +33%) | P44 |
| 21-24 Dec | 167.00 (£501 from £564) (181.67) | 156/155/157 | 222 (1), -24.8%, P0 | 207 (4), -19.3% | 164-193 (+5% to +24%) | |
| 23 Dec alone | min 3 | **157** (201) | | | | P42 |
| **7-10 Jan (new)** | **177.67** (£533) | **166**/134/134 | 199 (7), **-10.7%, P29** | 182 (14), -2.4% | on stored: 138-163 (-5% to +12%) | P45 (7 Jan alone P62) |
| 6-9 Jan | 188.33 (176.33) | 169/**166**/134 (166/132/132) | 201.67 (7), -6.6%, P29 | 166.17 (14) op artefact; raw 199.17 (18), -5.4% | on stored: 142-167 (-9% to +7%) | |
| 5-8 Jan | 191.00 (187.00) | 169/169/166 | 194.83 (6), -2.0%, P50 | raw 200.5 (18), -4.7% | on stored: 146-171 (-13% to +2%) | |
| 4-7 Jan | 185.33 (191.00) | 173/169/169 | 207 (5), -10.5%, P20 | op 162 (13) artefact; raw 207 (17), -10.5% | on stored: 162-190 (-5% to +12%) | P66 |
| **11-14 Jan** | **173.67** (170.33) | 138/141/142 (134/137/138) | 223.33 (5), **-22.2%, P20** | 199 (11), -12.7% | on stored: 153-180 (+9% to +29%); on band 137-161 (-3% to +15%) | P43 |
| 25-28 Jan | 173.67 (172.67) | 140/140/141 | 199 (7), -12.7%, P29 | 192.67 (11), -9.9% | on stored: 137-161 (-3% to +15%) | P43 |
| 4-11 Jan (7 n, weekly 15% in) | 134.29 (£940 from £1,114) (129.00) | 173/169/169/166/134/134/135 | 189.43 (5), -29.1%, P20 | 143.14 (15), -6.2% | 140-164 (-9% to +7%) | |

**What the evidence supports (8 Dec):**
- **13-16 Dec: about +20%.** It sits -29% vs stored (n 3) and -30% vs the band (n 6); market P39. Reyhan's -5% took the card from £484 to £473.
- **20-24 Dec: restore 21-23 Dec (155/157 -> about 195-200) and remove the -5% DSO. That is about +20% on the stay, with +13% to +43% supported.** All three drops come from the 0-15 day occupancy rule (-15%) plus Reyhan's DSO, not from demand. The comps stayed flat at 222 (n 1-3, thin). Market P44.
- **17-18 Dec: booked. Nothing to price.** The -5% is Reyhan's 7 Dec DSO (-3% -> -5%).
- **7 Jan 132 -> 166: hold.** 7-10 Jan sits at -10.7% vs stored (n 7), inside the supported -15% to 0%. The low nights are 8-10 Jan at 134 (OBA -15% at 31+ days).
- **Rest of January: +2% (Reyhan's -2% DSO back to 0), and about +9% on 11-14 Jan.** 11-14 Jan is -22% vs stored and -13% vs band; 25-28 Jan is -13% / -10%. Market P43.
- `recommend` +10% (P20 stored) is **adopted for 13-16 Dec and 20-24 Dec**. The January steps are smaller.
- **Reyhan's 7 Dec DSOs (7-26 Dec -5%, 2-31 Jan -2%) are live. For Corentin: confirm or revert.** The December -5% goes against the comp evidence on every open stay; revert supported. The January -2% is smaller than the -4% it replaced; removing it is supported.

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 8 Dec (07:11-07:22Z) | Our nights (1657; `reservations.csv` 8 Dec) |
|---|---|---|---|
| **9-12 Dec (new)** | **£591** (197.00) | **bookable** | 9 Dec `unbookable` on 1657; **10-11 Dec BOOKED** |
| **10-13 Dec** | **£601** from £686 (200.33) | **bookable** | **BOOKED (Airbnb, made 27 Nov)** |
| 10-12 / 10-14 / 11-13 / 11-14 Dec | £438 / £754 from £866 / £445 / £597 | bookable | booked nights |
| **16-20 Dec** | **£764** from £877 (191.00) | **bookable** | **BOOKED (Airbnb, made 30 Nov)** |
| 16-19 / 17-20 / 18-20 / 15-19 / 14-17 Dec | £595 / £608 / £451 / £748 / £578 from £659 | bookable | booked nights |
| **2-4 Jan** | **£452** (226.00) | **bookable** | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)** |
| **3-5 Jan** | **£420** from £473 (210.00) | **bookable** | **3 Jan BOOKED** |
| 13-15 / 13-16 / 14-16 / 15-17 Dec | £422 / £575 from £655 / £422 from £476 / £428 | bookable | open; 1657 sells 13-16 Dec at £473 |
| any stay with a night from 20 Dec to 1 Jan | n/a | **not returned (fourteenth day)** | 20-24 Dec open on 1657 (£619) |
| **January:** 4-6 / 4-7 / 5-7 / 5-8 / 6-8 / 6-9 / 7-9 / 7-10 / 8-10 / 11-14 / 15-17 / 22-24 / 25-28 Jan; 4-11 Jan | £414 / £588 from £640 / £440 / £607 / £461 / £626 / £452 / £618 / £451 / £623 / £453 / £459 / £618; £1,185 from £1,303 | **bookable** | all open on 1657 (min 3 / £556 / min 3 / £573 / min 3 / £565 / min 3 / £533 / min 3 / £521 / min 3 / min 3 / £521; £940) |

- **Is 1455 still selling the booked Dec/Jan nights? Yes (day 39).** These booked stays are unchanged: 10-13 Dec £601, 11-14 Dec £597, 16-20 Dec £764, 18-20 Dec £451, 2-4 Jan £452, 3-5 Jan £420. 9-12 Dec (£591) is newly returned and also covers booked 10-11 Dec. Nights to close on 1455: **9-12 Dec, 16-19 Dec, 2-3 Jan**.
- **January: every night is open and bookable on 1455.** A booking there would not reach Smoobu. 4-7 Jan fell £26 again (£614 -> £588).
- **Price position:** `quality_premium(4.69, 4.83)` = **-0.056**, so the evidence supports **about -6% vs comp median**.
  - 1455 sits between -14% and +8% vs stored: 13-16 Dec -13.7% (P0); 4-7 Jan -5.3% (P40); 7-10 Jan +3.5% (P57); 11-14 Jan -7.0% (P40); 25-28 Jan +3.5% (P57). Its quality explains about that.
  - Against 1657 it asks 7-22% more on shared stays: 13-16 Dec £575 vs £473 (+21.6%); 4-7 Jan £588 vs £556 (+5.8%); 7-10 Jan £618 vs £533 (+15.9%); 11-14 Jan £623 vs £521 (+19.6%).
  - **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich (blocked on purpose; numbers only)
- `prices.csv` 8 Dec: 11 Dec **212**, 12 Dec **213** (7 Dec 218/214); 15/16 Dec 204/208; 7/8 Jan 205/207. All `Blocked`, min stay 3-4. No PriceLabs log on P07.
- **Like-for-like comps: NOT AVAILABLE** (no stored set). 1BR Airbnb listings with 10+ reviews within 1.0 km, search party 3:
  - 11-12 Dec: n 0.
  - 11-13 Dec and 10-12 Dec: n 1 (899133562638012967, 4.79 (14), £241.50/n all-in).
  - 15-17 Dec: n 5, median £149 (119.5 / 120 / 149 / 172 / 221.5).
  - 7-9 Jan: n 6, median £143.50 (107.5-181.5).
  - Percentile vs comps cannot be computed for 11-12 Dec (n 0).
- **PriceLabs market only (labelled):** 11 Dec = **P80**, 12 Dec = **P82** of the NL 0-2BR market (204); 15-17 Dec P84; 7-9 Jan P88. Room 206 vs the 1BR reference band median 149 on 15-17 Dec (n 5) and 143.50 on 7-9 Jan (n 6) is not comparable (cleaning excluded on ours, included on theirs). Nothing proposed (policy).

## Priority 4: P01 Bowsprit Point (blocked; numbers only)
- **Still `Blocked`.** Room 18/19/20 Dec is **249/269/233** (7 Dec 260/262/235); 11-12 Dec 247/247; 27 Dec 312 (332). Not returned on Airbnb. No P01 log since 3 Dec.
- Comps: 18-20 Dec stored **£342** (n 3: 41905186 342, 1684834789445533643 302.5, 1439222085860877494 528), band £374.50 (n 6). 18-21 Dec stored **£337.67** (n 7), band £333.33 (n 13).
- If reopened at today's room + £149 cleaning (carried), before any Airbnb guest fee: 18-20 Dec **£333.50/n (-2.5% vs stored, P33)**; 18-21 Dec £300.00/n (-11.2%, P29). Market P59 / P56.
- `quality_premium(4.75, 4.81)` = -0.024 on 4 reviews: about -2% vs median. Nothing proposed (numbers only, as asked). 27 Dec is after the 20 Dec handback (policy).

## Priority 5: P09 Torrent Lodge
- Handback passed (26 Nov). Trend only: 11-13 Dec stored £168 (n 3), 15-17 Dec £168 (n 5), 18-20 Dec £168 (n 3), 7-9 Jan £172 (n 2). `quality_premium(5.0, 4.535)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (blocked) | stored 309-342 (n 3-7) on 15-21 Dec | n/a (if reopened: P33, -2.5% on 18-20 Dec) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 39%/25% | raise-signal | about -2% vs median (numbers only) |
| P04 (synced 1657...) | 13-16 Dec 157.67; 20-24 Dec 154.75; 20-23 Dec 166.33; 4-7 Jan 185.33; 7-10 Jan 177.67; 11-14 Jan 173.67; 25-28 Jan 173.67 | stored 189-246 (n 1-7) | **P0 in December; P20-P50 in January** | 4.33 vs 4.83 | 12 vs 29 (-17) | -0.15 | 60%/30% vs 28%/17% | raise +10% (both) | **-15% to 0% vs median: 13-16 Dec about +20%; 20-24 Dec about +20% (restore 21-23 Dec, drop the -5% DSO); 7 Jan hold; rest of January +2%, 11-14 Jan about +9%** |
| P04 unsynced 1455... | 187-231 on 9 Dec-28 Jan, **incl. booked 9-12 Dec 197, 10-13 Dec 200.33, 16-20 Dec 191, 2-4 Jan 226, 3-5 Jan 210** | | -14% to +8% vs stored | 4.69 | 26 | -0.056 | | | **about -6% vs median (where it sits); close 9-12 Dec, 16-19 Dec, 2-3 Jan now**; January open: map, close or unlist |
| P07 | blocked on purpose; room 11/12 Dec 212/213 | comps NOT AVAILABLE (n 0-1 on 11-13 Dec) | market P80-P82 (labelled PriceLabs) | n/a | n/a | n/a | 100%/100% (blocked) | n/a | nothing proposed (policy) |
| P09 | handback passed | 168-172 (n 2-5) | n/a | 5.0 vs 4.535 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 40%/25% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable from 15 Dec (day 4)**: 15-18 Dec 245.67; 18-21 Dec 258.67; 21-24 Dec 258.33; 23-26 Dec 268.33; 11-14 Jan 231.00 | band 213.83-306.67 (n 9-28); stored 235-350 (n 2-5) | stored P0-P60; band P31-P64 | 4.27 vs 4.86 | 15 vs 26 (-11) | -0.15 | **53%/27% vs 42%/28%** | raise +10% (30 d) / +5% (60 d): **not adopted as a blanket move** | **Handback-aware: nothing after 13 Dec is ours. Continuing: 15-18 Dec about -5%; 18-24 Dec about +5%; 23-26 Dec hold to +5% (23 Dec back to about 295); 11-14 Jan about -7%** |
| P15 | no listing of ours | reference (tables) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 8 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | **Still unconfirmed, and now contradicted by a live edit:** Reyhan set +2% on 21-25 Dec on 7 Dec 09:48Z. Airbnb still sells P12 from 15 Dec (12 of 14 rechecks bookable, day 4). For Corentin: confirm handback or continuing. |
| P12 18-25 Dec cuts | **Engine: OBA -5% (reason API 21-23 Dec) plus demand -2% to -6%.** 18-24 Dec now sits -10% to -16% vs band: about +5% supported if continuing. |
| **t-p04-doublebook** | **Not fixed (day 39).** 1455 still sells booked 9-12 Dec (new, £591), 10-13 Dec (£601), 11-14 Dec (£597), 16-20 Dec (£764), 18-20 Dec (£451), 2-4 Jan (£452), 3-5 Jan (£420). Closed from 20 Dec to 1 Jan (day 14). Open across January. |
| a-reyhan / P04 DSOs | **New edits on 7 Dec 09:53Z:** 7-26 Dec -5% (was -3%) and 2-31 Jan -2% (was -4%). **Confirm or revert**; comp evidence supports revert (December) and removal (January). |
| P04 23 Dec cut (201 -> 157) | **Engine OBA -15% on entering 0-15 days, plus DSO -5%.** 20-24 Dec sits -30% vs comps (n 1-3): restore. |
| P04 7 Jan rise (132 -> 166) | **Engine OBA +5% on entering 16-30 days, plus the DSO change from -4% to -2%.** 7-10 Jan sits -10.7% vs stored: hold. |
| P04 9 Dec | `unbookable` = 1, no booking, no log. A one-night gap under min 3: cannot be sold on 1657 either way. Cause NOT VERIFIED. 1455 sells it. |
| P04 17-18 Dec -5% | Reyhan's DSO; nights are booked. No effect on revenue. |
| P01 / P07 | Blocked; numbers only. |
| P04 comp set | 7 of 7 live. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-08 07:05:54-07:38:03Z.
- "7 Dec x" = same comp and stay on 7 Dec, shown where it differs by more than £1.
- `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable).
- Band median = op-collapsed band as computed. The P04 4-7 Jan op 162 and 5-8 / 6-9 Jan op 166-167 are sampling artefacts; positioning uses the stored median. P12 bands exclude 29297702 only when it is above £1,000/n.
- Full source for every row: `data/snapshots/2026-12-08/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each with stay, search party, basis, check time and search URL.
- Cancellation policy: NOT CHECKED. Differentiators come from listing-page reads 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 27 Dec-29 Dec | 27 Dec-30 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | 205 | – | – | – | – | – | – | – | – | – | – | – | 256.67 (7 Dec 253.33) | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | – | 309 | 229 | 232 (7 Dec 229) | 237* (7 Dec 234) | 244 | 307 | 382 (7 Dec 405) | 484 (7 Dec 512) | 709 (7 Dec 714) | 387 (7 Dec 385) | 365 (7 Dec 367) | 435 (7 Dec 449) | 431.67 (7 Dec 441) | 359 (7 Dec 334) | 342 (7 Dec 350) | 577 (7 Dec 545) | 337.67 (7 Dec 326.33) | 357 (7 Dec 332) | 730 (7 Dec 700) | 739.67 (7 Dec 728.33) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (173) | none listed | – | – | 239 | 219 | – | – | – | – | – | – | – | – | – | – | 212.5 | – | – | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.85 (59) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | 398 (7 Dec 403.33) | – | – | – | 338.67 (7 Dec 345.33) | – | – | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | 382.67 | – | – | – | 382.67 | – | – | 382.67 |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | 436 | 408 | 408 (7 Dec 417) | 408 (7 Dec 417) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | – | 283.5* | 222 | 212 | 212 | 212 | 212 | – | – | – | – | – | 292 (7 Dec 304.5) | – | 299.5 (7 Dec 312) | 302.5 (7 Dec 315.5) | – | 301.33 (7 Dec 314.33) | 301 (7 Dec 314) | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | – | 295 | 275 | 275 | 275 | 275 | 275 | – | – | – | – | – | 335 | – | – | – | – | – | – | 345 | 336.67 |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | – | 472 | 375 | – | – | – | – | – | – | – | – | – | – | 552 | 539.5 | 528 | – | 524 | 534 | – | 503.33 |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | 284.67 (7 Dec 282) | – | – | – | 281 | – | – | 292.33 (7 Dec 283.67) |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | n/a (0) | **309** (5) | **257** (6) | **232** (5) | **256** (4) | **228** (4) | **275** (3) | **382** (1) | **484** (1) | **709** (1) | **387** (1) | **365** (1) | **335** (3) | **398** (5) | **329.25** (4) | **342** (3) | **577** (1) | **337.67** (7) | **357** (3) | **537.5** (2) | **382.67** (5) |
| **Band median (n)** | | | | | 304.5 (4) | 304.25 (10) | 244 (26) | 232 (25) | 237 (23) | 237.25 (26) | 250.75 (22) | 304 (16) | 407 (9) | 646.5 (4) | 390 (5) | 365 (5) | 362.5 (10) | 351.66 (18) | 299.5 (9) | 374.5 (6) | 496 (3) | 333.33 (13) | 357 (5) | 396.75 (8) | 448.33 (12) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 9 Dec-12 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 21 Dec-23 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 8 Jan-10 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 22 Dec-24 Dec | 7 Jan-10 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 268.33 | – | – | 236 | – | – | 236 | – | – | 244.33* | – | 252.33 |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | 270 | 270 | 225* | 225 | 225 | 225 | 225 | 225 | 225 | – | – | – | – | – | – | 270 | – | – | – | – | 270 | – | 270 | 270 | 270 | 270 | 270 | 270 | 270 | 270 | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 225 | 202.57 | 225 | 225 | – | 225 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (29) | Free parking/Superhost/Guest fav | – | 130 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 133.33 | – | – | – | – | 143.67 (7 Dec 141) | 115.71 | 134 | 134.67 | – | 136.67 |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | 205 | 237.5 | 236 (7 Dec 225) | 247 (7 Dec 236) | 247* | 236 | 237.5 | 250 | – | – | – | – | – | – | – | 225 | – | – | – | – | – | – | – | 205 | 203.33 | – | – | – | – | – | – | – | – | – | – | 245.33 (7 Dec 238) | 250 | 223.33 | 250 | 250 | 223.33* | 203.29 | 238 (7 Dec 230.67) | 239 (7 Dec 231.67) | – | 240 |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | 222 | 199 | 203 | 207 | 207 | 207 | 207 | 220.5 | – | – | – | 228 | – | 222 | 222 | – | – | – | – | – | – | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199 | 199* | 189.43 | 204.33 | 201.67 | 222 | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.84 (31) | Parking (in name) | – | – | 182 | 185.5 (7 Dec 177) | 185.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 187 | 168 | – | – | 168 | – | 173.67 | 177 (7 Dec 171.33) | – | 174.67 |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | – | 212 | 209.5 | 202 | 202 | 202 | 212 | 222 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 212 (7 Dec 216) | 195.33 (7 Dec 199.33) | 212 (7 Dec 216) | 195.33 (7 Dec 199.33) | – | – | – | – | – | – | – | – | – | – | 185.33 | 217 | – | – | – | 185.33 | 155 | 185.33 | 190.33 | – | 195.33 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **157.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **166.33** | **154.75** | **167** | not bookable | not bookable | **185.33** | not bookable | **173.67** | not bookable | not bookable | **173.67** | **134.29** | **191** | **188.33** | not bookable | **177.67** |
| 1455876748739910219 (unsynced, ours) | | | | | **222.5** | **214** | **226** | **230.5** | **220** | **207** | **210** | **226** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **200.33** | **219** | **188.5** | **199** | **197** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **196** | **225.5** | **207.67** | **226.5** | **229.5** | **206** | **169.29** | **202.33** | **208.67** | not bookable | **206** |
| **Comp median (n)** | | | | | **270** (1) | **212** (5) | **209.5** (5) | **203** (5) | **207** (5) | **216** (4) | **218.5** (4) | **223.5** (4) | **225** (3) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **246** (2) | **225** (1) | n/a (0) | n/a (0) | n/a (0) | **270** (1) | n/a (0) | **222** (3) | **222** (3) | **217** (4) | **212.67** (4) | **246** (2) | **246** (2) | **246** (2) | **246** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **268.33** (1) | **207** (5) | **217** (5) | **223.33** (5) | **225** (3) | **225** (3) | **199** (7) | **189.43** (5) | **194.83** (6) | **201.67** (7) | **222** (1) | **199** (7) |
| **Band median (n)** | | | | | 270 (1) | 207.5 (10) | 187.5 (8) | 206.5 (8) | 195.75 (8) | 207 (7) | 207 (7) | 199.25 (8) | 220.75 (6) | n/a (0) | 185 (1) | 182 (3) | 228 (3) | 203.17 (2) | 222 (3) | 222 (3) | 212.25 (2) | n/a (0) | 200.25 (2) | n/a (0) | 270 (1) | 235 (1) | 226 (6) | 226 (6) | 216 (8) | 212.67 (8) | 190 (7) | 229.75 (4) | 209.33 (6) | 231 (4) | 222 (3) | 222 (3) | 222 (3) | 207 (4) | 192 (5) | 243.33 (3) | 162 (13) | 199 (9) | 199 (11) | 199 (9) | 199.25 (10) | 192.67 (11) | 143.14 (15) | 167.33 (14) | 166.17 (14) | 222 (5) | 182 (14) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-29.0%) | – | – | – | – | – | – | – | P0 (-25.1%) | P0 (-30.3%) | P0 (-24.8%) | – | – | P20 (-10.5%) | – | P20 (-22.2%) | – | – | P28 (-12.7%) | P20 (-29.1%) | P50 (-2.0%) | P28 (-6.6%) | – | P28 (-10.7%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | 168 | – | – | – | – | – | – | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 165 | 165 | – | – | – | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | 146.5 | 143.5 | – | – | – | – | – | – | – | – | 196* (7 Dec 201) | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | 248.5 | 248.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | – | – | – | 248.5 | 248.5 | 248.5* | 244.67 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | 174 | – | – | – | – | – | 164.5 (7 Dec 167.5) | – | – | 220 (7 Dec 228) | 209.5 (7 Dec 217) | 195.5 (7 Dec 202.5) | 184 (7 Dec 191.33) | – | – | 227.5 (7 Dec 236) |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.65 (17) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | 242.67 | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **168** (3) | **168** (5) | **172** (2) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **164.5** (1) | n/a (0) | n/a (0) | **234.25** (2) | **209.5** (3) | **222** (2) | **242.67** (3) | **168** (3) | **168** (3) | **227.5** (1) |
| **Band median (n)** | | | | | 184 (4) | 161.25 (10) | 173 (12) | 174.5 (9) | 150 (11) | 150 (9) | 161.5 (11) | 169.5 (8) | 202 (5) | 206.5 (3) | 227.75 (6) | 209.5 (7) | 135 (6) | 170.67 (9) | 174.5 (8) | 168 (5) | 227.5 (3) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 15 Dec-20 Dec | 16 Dec-19 Dec | 14 Dec-21 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 247.5 | 247.5 | 247.5 | 247.5 | 247.5 | 247.5 | 247.5 | 297.5 | 347.5 | 347.5 | 347.5 | 347.5* | 347.5 | 335 | 297.5 | 247.5* | 347.5 | 235* | 235 | 225 | 235 | 210.71 | 235 | 268.33 | 335 | 335 | 271.67 | 235 | 235 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | 365* | – | – | – | 291.67 | 291.67 | 310.2 | 316 | 258.71 | 352 | 346 | 346.67* | 383.33 | – | 352.67 | 346.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 179.67 | 185.67 (7 Dec 183.67) | – | – | – | – | – | 198.33 (7 Dec 200) | – | – | – | 141.67 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.86 (21) | Superhost/Guest fav | – | 210 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 210 | 210 | – | – | – | – | – | – | – | – | 225* | 220 |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 (earlier read) | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1060 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 (7 Dec 1047.5) | 1035 (7 Dec 1060) | 1032.33 (7 Dec 1049) | 1035 (7 Dec 1060) | 1035 (7 Dec 1060) | 1035 | 1032.33 | 1032.33 | 1030.2 (7 Dec 1040.2) | 1032.33 (7 Dec 1040.67) | 879.29 (7 Dec 888.43) | 1032.33 (7 Dec 1057.33) | 1032.33 (7 Dec 1057.33) | 1032.33 (7 Dec 1057.33) | 1032.33 (7 Dec 1040.67) | 878.78 | 1049* (7 Dec 1032.33) | 1082.33 (7 Dec 1032.33) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | 283 | – | – | 287 | 286.5 | – | – | – | – | – | – | – | – | 282 | – | – | 282.67 | 285.67 (7 Dec 283) | – | 296.33 (7 Dec 291.67) | – | – | – | – | – | – | 283.67 (7 Dec 282) | 282 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **268.33** | not bookable | not bookable | **303.5** | not bookable | **245.67** | **232.8** | **252.67** | not bookable | **258.67** | **257.33** | **258.33** | **277.67** | not bookable | **246** | **231** |
| **Comp median (n)** | | | | | **247.5** (1) | **247.5** (3) | **247.5** (1) | **247.5** (1) | **267.25** (2) | **267** (2) | **247.5** (1) | **297.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **350** (2) | **289.75** (2) | **247.5** (1) | **347.5** (1) | **235** (5) | **235** (5) | **267.6** (2) | **296.33** (3) | **234.71** (2) | **293.5** (2) | **307.16** (2) | **335** (3) | **359.16** (2) | **271.67** (1) | **259.34** (4) | **235** (5) |
| **Band median (n)** | | | | | 372.5 (3) | 243.5 (13) | 248.5 (13) | 229 (13) | 251 (16) | 247.5 (17) | 257 (14) | 278.5 (13) | 313 (11) | 347.5 (7) | 317 (11) | 308 (12) | 300.5 (13) | 292.34 (16) | 299.5 (10) | 301.5 (6) | 332.25 (8) | 232.67 (15) | 233.83 (16) | 225 (13) | 245.17 (14) | 235.43 (13) | 306.67 (9) | 306.17 (8) | 288.67 (13) | 298.16 (14) | 271.67 (9) | 234.33 (18) | 213.83 (28) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-23.3%) | – | – | P0 (-12.7%) | – | P60 (+4.5%) | P50 (-13.0%) | P33 (-14.7%) | – | P50 (-11.9%) | P0 (-16.2%) | P33 (-22.9%) | P0 (-22.7%) | – | P50 (-5.1%) | P40 (-1.7%) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no Airbnb listing id of ours on file); reference band only, 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-12 Dec | 11 Dec-13 Dec | 10 Dec-12 Dec | 15 Dec-17 Dec | 7 Jan-9 Jan |
|---|---|---|---|---|---|---|---|---|---|
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | n/a (0) | 241.5 (1) | 241.5 (1) | 149 (5) | 147 (6) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 15 Dec-17 Dec | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | 124 | 205.5 | 170.5 (7 Dec 190) | 170.5 | 170.5 | 170.5 | 183 | – | – | – | – | – | – | 137 | – | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 160 | 135* | 147.5 | 135 | 135 | 135 | 135 | 147.5 | 160 | – | – | – | 135 | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | – | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | – | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | 145 | 181 | 181 | 181 | 181 | 181 | 181 | – | – | – | 181 | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (205) | Garden view/Lift/Paid parking off/Superhost | – | 138.5 | 124 | 122.5 | 122.5 | 122.5 | 149 | 175.5 | – | – | 140.5 | 140.5 | 140.5 | 131.67 | 140.5 (7 Dec 143) | 140.5 (7 Dec 145.5) | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **160** (1) | **138.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | **140.5** (1) | **160.75** (2) | **137.75** (2) | **131.67** (1) | **138.75** (2) | **140.5** (1) | n/a (0) |
| **Band median (n)** | | | | | 155 (2) | 139 (8) | 148.5 (10) | 138.5 (10) | 143 (12) | 142 (11) | 149 (9) | 175.25 (8) | 160 (3) | n/a (0) | 175 (3) | 161.5 (6) | 157 (7) | 159.17 (6) | 150 (5) | 145.25 (2) | 241.25 (2) |

Data gaps:
- **Booking.com: NOT CHECKED** for every comp and for our listings (Airbnb public search pages only). P12 Booking.com / Vrbo availability from 15 Dec: NOT CHECKED.
- **P12 handback status: NOT VERIFIED.** Reyhan's 7 Dec P12 DSO points to continuing; there is no written confirmation. Smoobu not called.
- **P04 9 Dec `unbookable`: cause NOT VERIFIED** (no booking, no PriceLabs log; orphan rule, channel block or Smoobu not distinguished).
- **P12 and P04 strikethroughs (about 12-15%) on some Airbnb cards:** source NOT VERIFIED (likely the Smoobu Airbnb pricing rules). P12/P04 card-to-room splits are ESTIMATES.
- **P07 like-for-like comps: NOT AVAILABLE** (no stored set; 0-1 qualifying 1BR within 1 km on 11-13 Dec). P07 percentiles are PriceLabs market only, from a 0-2BR compset.
- **1455's own calendar and bookings: NOT VERIFIED** (public pages only). The 20 Dec-1 Jan closure is unexplained.
- **Comp "asks" are not achieved rates.** Thin coverage: P04 20-24 Dec stored n 1 / band n 3; P04 13-16 Dec stored n 3; P12 18-27 Dec stored n 2-3; P01 18-20 Dec stored n 3.
- **The P04 January band op medians (4-7 Jan 162, 5-8 / 6-9 Jan 166-167) are sampling artefacts**; January positioning uses the stored median (n 5-7).
- **Card-to-room ratios** are inferred from card totals. The "supported room" ranges use proportional conversion, which is slightly conservative because cleaning is fixed.
- **Comps not returned on any stay today** (kept; inactivity NOT VERIFIED, sixth day): P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413. If any of these is still missing on 9 Dec, a room-page check is needed before replacing it.
- P01 cleaning £149 is carried, not re-read. P04 31 Dec-2 Jan has no stored comp returned (n 0). February not priced.
- Comp cancellation policies, band-listing sleeps and current lift/view/parking: NOT CHECKED today (carried from listing reads 25 Oct-15 Nov).
- NL percentiles: horizon not stated, host-only-fee basis, 1-3BR (P04, P01), 2-3BR (P12) or 0-2BR (P07). Market bands, not like-for-like.
