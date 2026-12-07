# Competitor positioning: EAST batch (D = 2026-12-07)

Batch: P01, P04, P07, P09, P12, P15.
- **P07** is blocked on purpose (policy `intentional_blocks`). Asked about 11-12 Dec only: reported as numbers, nothing proposed.
- **P15** has no listing of ours. Reference only.
- Handbacks (policy `handbacks`): P01 last night 20 Dec (27 Dec is after it); P09 passed (26 Nov); **P12 last night 13 Dec in policy, still unconfirmed (a-p12-handback-0412)**. P12 is shown both ways: **handback-aware** (nothing after 13 Dec is ours, nothing proposed) and **continuing** (Reyhan's 3 Dec set-up, still live).

**Method** (same as 26 Nov-6 Dec; scripts copied from scratchpad `east06/bin` to `east07/bin`; only dates, paths and the stay list changed)
- **Comp ids:** the same set as 6 Dec (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.** Not returned on any stay today, kept (inactivity NOT VERIFIED, the same four as 4-6 Dec): P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413. P12 29297702 still shows a placeholder-like price (£1,032-1,057/n) and stays out of the medians. **P07 has no stored comp set** (never analysed, blocked on purpose); a 1.0 km 1BR reference band was searched for its asked dates only.
- **Access:** public Airbnb search pages only. **129 wide searches, 0 failures (07:06:18-07:34:09Z)**, then 746 comp/stay checks in a 0.3 km box (07:08:37-07:36:01Z): 18 hits, 0 errors. Box 2.5 km P04, 1.8 km P09, 1.3 km P01/P12/P15, 1.0 km P07. Search party 4 for 2BR, 3 for 1BR. Plus 12 P12 rechecks in a 0.15 km box around our listing (search party 2, 07:08:01-07:08:18Z). **Booking.com: NOT CHECKED** (not loaded; no bot-check bypass).
- **Price basis = what guests see:** Airbnb card total / nights, after discounts, cleaning and Airbnb fees **included**, no separate taxes shown. Ours priced the same way. PriceLabs/Smoobu (`prices.csv` 7 Dec; PriceLabs = Smoobu on every night used here) are **room only, cleaning excluded**. Booking.com reservation amounts are room only, VAT included, cleaning not in the record. Stays of 7+ nights include the 15% weekly discount (policy).
- **Stays (same dates for comps and us):** next Fri-Sun **11-13 Dec**; midweek Tue-Thu **8-10 Dec**; 30 days out **6-8 Jan (new)**; plus the trend stays of 6 Dec. P04 adds **5-8 Jan, 6-9 Jan, 22-24 Dec (new)** and drops 6-10 / 7-10 Dec (arrived). P01 adds **27-29 and 27-30 Dec**. P07: 11-12, 11-13, 10-12, 8-10 Dec, 6-8 Jan. P12 rechecks add 14-17 and 19-22 Dec.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius; ours and >£1,000/n excluded; P04's 1531... operator units count as one ("op").
- **"Supported"** = band median x 0.85-1.00 (the `quality_premium` range for P04/P12, -0.15 cap), converted to room with each stay's own card/room ratio. Approximate. Where the band is an artefact or n <= 3, the stored median is used and said so.
- **Data written:** `data/snapshots/2026-12-07/comps.csv` was already present (74,636 lines, copied forward by another agent). Appended under `flock` on `.comps.csv.lock` **2,310 rows**: 932 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with blank price), 1,096 `east-refband` (`Pxx:band`, incl. P07), 282 `east-ours` (Airbnb all-in incl. 1455, PriceLabs room rows incl. P07, 3 P04 AS SOLD, 2 P12 AS SOLD, 12 P12 RECHECK). Checked after the write: 76,946 lines, every row 11 columns; no guest data.
- **PriceLabs (read-only, 9 calls, strictly one at a time, all 200):** `get_listings` P07 (3288427); `get_user_logs` listing (P12, P04, P01, P07; 5-7 Dec); `get_neighbourhood_data` detail P12, P04, P01, P07 (saved to scratchpad `east07/dl/nd_*_detail.json`); `get_listing_prices` `reason=true` for P04 22 Dec, P04 6 Jan and P12 19 Dec. `get_listing_date_overrides` not called today (no log entry since 5 Dec 00:08:55Z; the reason API shows the same DSOs applied). Smoobu: not called (`prices.csv` / `reservations.csv` 7 Dec; the P01/P04/P12 reservation rows are byte-identical to 6 Dec).

## What changed since 6 Dec (this batch)
**1. P12: Airbnb is still selling from 15 Dec (third day).** 11 of 12 rechecks (07:08Z) return Airbnb 1414703602412646285 at 4.27 (15), bookable: **15-18 Dec £733 (from £835; 6 Dec £760)**, **18-21 Dec £781 (from £892; £816)**, **21-24 Dec £815 (£847)**, **23-26 Dec £847 (from £970; £856)**, 24-27 Dec £858 (from £983), 15-20 Dec £1,163 (from £1,342), 19-22 Dec £785, 26-28 Dec £618, 6-9 Jan £729, **11-14 Jan £692 (£699)**, 18-21 Jan £704. 14-17 Dec is not returned (14 Dec is booked). `reservations.csv` P12 unchanged; no PriceLabs log on P12 since 3 Dec. Nothing re-blocked it and nothing confirms the handback.
- **PriceLabs 18-22 Dec cut (-5% to -7%) = engine, not an edit.** `get_listing_prices` reason, 19 Dec: base 299, seasonality -1% -> 296, demand +1% -> 299, **Occupancy Based Adjustment -5%** -> **284** (`user_price` / last price 300). Summary: "Occupancy Based Adjustment is pushing prices down (-5%)". No DSO on that night, no log entry. Room 18-22 Dec 294/300/276/303/301 -> **279/284/261/285/280**; 15-17 Dec 263/261/273 -> 250/251/260 (-4% to -5%); Christmas -1%; January -1% to -2%. The Airbnb cards fell 1-4% with it.

**2. P04 22 Dec 200 -> 162 (-19%): engine, the same rule as 21 Dec yesterday.** Reason API 22 Dec: seasonality -1% -> 197; **Occupancy Based Adjustment -15%** -> 167; DSO -3% -> **162** (`user_price` 200, `price_with_default_discounts` 212). 22 Dec entered the 0-15 day window today, where the "Aggressive" profile gives -15% at this occupancy. **6 Jan 136 -> 166 (+22%):** seasonality -13% -> 174, demand -5% -> 165, **Occupancy Based Adjustment +5%** -> 173, DSO -4% -> **166** (last price 136). 6 Jan entered the 16-30 day window, where the same profile now gives +5%. Same pattern as 5 Jan yesterday. Other P04 nights -£1 to -£3. **No new edits:** `get_user_logs` shows nothing on P12, P04, P01 or P07 after Reyhan's 5 Dec 00:08:45Z (6-26 Dec -3%, min 3) and 00:08:55Z (2-31 Jan -4%, min 3).

**3. P07 11-12 Dec 242/254 -> 218/214** (`prices.csv` 6 -> 7 Dec). Still `Blocked`, min stay 4. No log entry on P07 (cause: reason API not pulled, NOT VERIFIED).

**4. P01 27 Dec 306 -> 332 (+8.5%)**, still `Blocked`, min 7. 18/19/20 Dec 258/261/236 -> 260/262/235.

**5. Comps:** 211 of 266 like-for-like comp/stay prices within £1 of 6 Dec. Moves of £10 or more:
- P01 1374450835187037179: 3-5, 4-6, 5-7 Jan 345 -> **275**; 41905186 Christmas 23-27 Dec down £24-37 (e.g. 24-26 Dec 404 -> 367) and 5-7 Jan 254 -> 234; 1418178473526356202 8-10 Dec 387 -> 365.
- P04 1577633201778145138: 4-6 Jan 236 -> 247, 5-7 Jan 225 -> 236 (it rose again).
- P15 1617544963466664181: 5-7 Jan 190 -> 170.5; 20-22 Dec 154 -> 137.
- P12: only the excluded placeholder 29297702 moved (+£10-25). No real P12 comp moved by £10 or more.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 7 Dec)
Market bands, not comps. "Ours" = PriceLabs room price (`prices.csv` 7 Dec). Compsets: P12 NL 2-3BR (136); P04 NL 1-3BR (184); P01 NL 1-3BR (287); P07 NL 0-2BR (204). Basis "Host-only fee"; horizon not stated. Percentiles are interpolated from the stay-average P25/P50/P75/P90.

| Ref | Summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 7 Dec) | Ours vs daily market (stay average) |
|---|---|---|---|
| P12 | 2BR 163/205/238/293 (121) | **57% / 28% vs 43% / 29%** | **15-18 Dec £253.67 (169.3/212.0/266.3/314.7): P69** (6 Dec P76); **18-21 Dec £274.67: P74** (P78); **21-24 Dec £289.67: P76** (P79); **23-26 Dec £303.67: P77** (P78); 24-27 Dec P77; **11-14 Jan £200.67 (153.3/185.0/241.0/313.3): P57** (P60); 6-9 Jan P57 |
| P04 | 2BR 140/172/211/235 (91) | 60% / 30% vs 28% / 17% | **13-15 Dec £149.50: P45**; 13-16 Dec P44; **20-23 Dec £162.00: P50** (6 Dec P57); 22 Dec alone P48; **January:** 4-7 Jan P64; 5-8 Jan P56; **6 Jan alone £166: P63**; 6-9 Jan P46; 11-14 Jan P41; 25-28 Jan P43; 4-11 Jan P50 |
| P01 | 2BR 219/262/329/430 (145) | 100% / 100% vs 40% / 25% | 18-20 Dec (blocked) £261 (194/229/314.5/432.5): **P59**; 18-21 Dec P57; 27 Dec alone £332 (202/258/367/545): **P67**; 27-29 Dec P69; 27-30 Dec P70 (after the handback) |
| P07 | 1BR 100/125/143/173 (94) | 100% / 100% vs 28% / 18% (blocked) | **11 Dec £218 (124/155/190/252): P82**; **12 Dec £214 (122/152/186/236): P83**. Before the cut (242/254): about P88 and above P90 |

## Priority 1: P12 Mile End
- **Quality:** `quality_premium(4.27, 4.855)` = **-0.15** (cap). Ours 4.27 from 15 reviews; stored comp median 4.855 from 25.5 reviews (gap about -10). **Supported: band median x 0.85-1.00.**
- **Booked next 30/60:** 57% / 28% vs market 43% / 29%. `recommend` = **raise +10% at 30 days** (median stored percentile P33), **raise +5% at 60** ("in line with market but priced below what quality supports"). **Not adopted as a blanket move:** the stays split as before. 15-18 Dec and January sit at or above the band; 18-22 Dec sits below it; Christmas sits at it.
- **Handback-aware view:** none of the asked nights is ours; nothing proposed. For Corentin: Airbnb has now sold these nights publicly for three days. **Continuing view** below.

### Asked stays: price percentile vs like-for-like comps (Airbnb cards 7 Dec)
| Stay | Ours Airbnb all-in £/n (strike) (6 Dec) | Room PL = Smoobu (6 Dec) | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room (vs today) | Market pctl (room) | Evidence |
|---|---|---|---|---|---|---|---|
| **15-18 Dec** | **244.33** (from 278.33) (253.33) | 250/251/260 (263/261/273) | 235 (5), **+4.0%, P60** | 242.67 (18), **+0.7%, P50** | 214-252 (-16% to -1%) | P69 | **hold** (the overnight cut took it to the top of the supported range; yesterday about -8%) |
| **18-21 Dec** | **260.33** (from 297.33) (272.00) | 279/284/261 (294/300/276) | 293.5 (2), **-11.3%, P50** | 322.67 (9), **-19.3%, P33** | 289-340 (+5% to +24%) | P74 | **about +5%: the -5% occupancy cut went against the comps** |
| **21-24 Dec** | **271.67** (282.33) | 285/280/304 (303/301/307) | 335 (3), **-18.9%, P33** | 289.84 (14), **-6.3%, P43** | 263-309 (-9% to +7%) | P76 | **hold** |
| **23-26 Dec** | **282.33** (from 323.33) (285.33) | 304/305/302 (307/308/307) | 350 (2), **-19.3%, P0** | 286.5 (16), **-1.5%, P44** | 262-308 (-14% to +1%) | P77 | **hold** |
| **11-14 Jan** | **230.67** (233.00) | 197/200/205 (200/202/207) | 235 (5), **-1.8%, P40** | 203 (25), **+13.6%, P64** | 150-177 (-25% to -12%) | P57 | **about -12%** (yesterday -8%; the band fell from 213.83 to 203) |
| 19-22 Dec | 261.67 (274.33) | 284/261/285 | 307.16 (2), -14.8%, P0 | 314.84 (4), -16.9%, P25 | 283-333 (+2% to +20%) | | about +2% |
| 15-20 Dec (5 n) | 232.60 (from 268.40) (243.00) | 250/251/260/279/284 | 267.6 (2), -13.1%, P50 | 225 (13), +3.4%, P54 | 218-256 (-18% to -3%) | | about -3% |
| 16-19 Dec | 251.67 (261.33) | 251/260/279 | 291.67 (3), -13.7%, P33 | 235 (13), +7.1%, P54 | 209-246 (-21% to -7%) | | about -7% |
| 24-27 Dec | 286.00 (from 327.67) (289.00) | 305/302/318 | 359.16 (2), -20.4%, P0 | 288.67 (15), -0.9%, P40 | 265-311 (-14% to +1%) | P77 | hold |
| 26-28 Dec | 309.00 (311.50) | 318/326 | 347.5 (1), -11.1%, P0 | 317 (9), -2.5%, P44 | 281-330 (-13% to +3%) | | hold |
| 6-9 Jan | 243.00 (240.00) | 221/207/215 | 258.5 (4), -6.0%, P50 | 233.83 (18), +3.9%, P56 | 175-206 (-18% to -4%) | P57 | about -4% |

- Stored comps on the asked stays (Airbnb all-in £/n): 15-18 Dec 1077363497194834681 235, 1098554019818216597 291.67, 1120913156789373408 183.67, 1670196516322802487 210, 1383544079404594066 283; 18-21 Dec 235 / 352; 21-24 Dec 335 / 346.67 / 200; 23-26 Dec 335 / 365; 11-14 Jan 235 / 346.67 / 142 / 220 / 282. Stored medians at Christmas are thin (n 2-3); the bands (n 9-16) are the better read there.
- The sold stays (unchanged): Booking.com 7-15 Dec £189.03/n room and 28 Dec-6 Jan £205.90/n (both sold about 20% under the comp band; 5 Dec section). No new P12 sale.

## Priority 2: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews; stored comp median 4.83 from 29 (gap -17). **Supported: -15% to 0% vs band median.**
- **Booked next 30/60:** **60% / 30%** vs market 28% / 17%. `recommend` = **raise +10%** at both horizons (median stored-comp percentile P20).
- **Open nights** (`prices.csv` 7 Dec, `reservations.csv` unchanged): 8-9 Dec (2 nights before a booked night, min 3: not sellable), 13-15 Dec (sold only as 13-16 Dec), 20-23 Dec, January from 4 Jan (min 3).

### Asked stays (Airbnb cards 7 Dec): price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (6 Dec) | Room PL = Smoobu (6 Dec) | Stored median (n), vs, pctl | Band op median (n), vs | Pctl in band | Supported room (vs today) | Market pctl |
|---|---|---|---|---|---|---|---|
| **13-15 Dec (2 n)** | not offered (min 3) | 151/148 (151/149) | 222 (3: 270 / 222 / 216) | 222 (7) | | | P45 |
| **13-16 Dec** | **161.33** (162.00) | 151/148/148 (151/149/149) | 222 (3), **-27.3%, P0** | 222 (7), **-27.3%** | P14 | **174-205 (+17% to +38%)** | P44 |
| **20-23 Dec** | **171.33** (181.33) | 161/163/**162** (162/163/200) | 222 (1), **-22.8%, P0** | 222 (3), **-22.8%** | P33 | **178-210 (+10% to +30%)** | **P50** (P57) |
| 20-24 Dec | 167.00 (174.50) | + 201 | 222 (1), -24.8% | 222 (3), -24.8% | P33 | 194-228 (+13% to +33%) | |
| 22-24 Dec (new) | not offered (min 3) | 162/201 | 222 (1) | 222 (5) | | | P48 (22 Dec) |
| **4-7 Jan** | **191.00** (191.33) | 171/167/166 (174/170/136) | 207 (5), **-7.7%, P40** | op 160.67 (12) artefact; raw 201.83 (16), -5.4% | P44 | on stored: 155-182 (-8% to +8%) | P64 |
| **5-8 Jan (new)** | **187.00** | 167/166/132 | 194.83 (6), **-4.0%, P50** | 184.67 (12), +1.3% | P50 | 130-153 (-16% to -1%) | P56 |
| **6-9 Jan (new)** | **176.33** | **166**/132/132 | 201.67 (7), **-12.6%, P29** | 182.67 (14), **-3.5%** | P50 | 126-148 (-12% to +4%) | P46 |
| 6-8 Jan (30 days out) | not offered (min 3) | 166/132 | 203 (5) | 203 (9) | | | |
| **11-14 Jan** | **170.33** (170.33) | 134/137/138 | 223.33 (5), **-23.7%, P20** | 199.83 (10), **-14.8%** | P40 | **136-160 (0% to +17%)** | P41 |
| **25-28 Jan** | **172.67** (172.00) | 139/139/139 | 199 (7), **-13.2%, P29** | 199 (13), **-13.2%** | P38 | 136-160 (-2% to +15%) | P43 |
| 4-11 Jan (7 n, weekly 15% in) | 129.00 (£903 from £1,070) (126.86) | 171/167/166/132/132/131/132 | 189.43 (5), -31.9%, P20 | 136.71 (17), -5.6% | P41 | 133-156 (-10% to +6%) | P50 |

**Supported moves (evidence, 7 Dec):**
- **13-15 Dec (sold as 13-16 Dec): about +17%** (yesterday +19%). -27% vs stored (n 3) and vs band (n 7); market P44.
- **20-23 Dec: restore 21 and 22 Dec (163/162 -> about 200; about +15% on the stay; supported +10% to +30%).** Both drops are the 0-15 day occupancy rule (-15%), not demand. The card fell another 5.5% (£544 -> £514) while the comps stayed flat (222, n 1-3, thin). Market P50.
- **6 Jan 136 -> 166: inside the evidence.** 6-9 Jan sits -12.6% vs stored (n 7) and -3.5% vs band (n 14), supported -12% to +4%; 4-7 Jan sits -7.7% vs stored, inside -8% to +8%. Hold the 6 Jan rise; it is the 7-14 Jan nights at 131-138 that sit low.
- **Rest of January: about +4% (Reyhan's -4% DSO back to 0)**, as yesterday: 11-14 Jan -24% vs stored / -15% vs band, 25-28 Jan -13% / -13%, supported up to +15-17%. Market P41-P43.
- `recommend` +10% (P20 stored) **adopted for 13-16 Dec (+17%) and the 21-22 Dec nights**; January steps are smaller.
- **Reyhan's 5 Dec DSOs (6-26 Dec -3%; 2-31 Jan -4%) are still live and still go against the comp evidence on every open stay. For Corentin: confirm or revert** (Corentin's direction: cut PriceLabs discounts). Comp evidence supports **revert**.

### As sold vs comps (`reservations.csv` 7 Dec, unchanged)
| Stay | As sold (Airbnb, on 1657) | All-in £/n | Room £/n | Market (room) |
|---|---|---|---|---|
| 10-13 Dec (3 n) | £378.67 room + £142 cleaning (made 27 Nov) | 173.56 | 126.22 | below P25 |
| 16-20 Dec (4 n) | £437.58 + £142 (made 30 Nov) | 144.90 | 109.40 | below P25 |
| 24-27 Dec (3 n) | £345.01 + £142 (made 29 Nov) | 162.34 | 115.00 | below P25 |

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 7 Dec (07:06-07:15Z) | Our nights (1657; `reservations.csv` 7 Dec) |
|---|---|---|---|
| **10-13 Dec** | **£601** (200.33) | **bookable** | **BOOKED (Airbnb, made 27 Nov)**; 1657 closed |
| **11-13 / 11-14 Dec** | **£445** (222.50) / **£597** from £681 (199.00) | **bookable** | 11-12 Dec booked |
| 10-12 / 10-14 Dec | £438 / £754 from £866 | bookable | booked nights |
| **16-20 Dec** | **£764** from £877 (191.00) | **bookable** | **BOOKED (Airbnb, made 30 Nov)**; 1657 closed |
| 16-19 / 17-20 / 15-19 / 14-17 / **18-20 Dec** | £595 / £608 / £748 / £578 / **£451** from £509 | bookable | booked nights |
| **2-4 Jan** | **£452** (226.00) | **bookable** (0.3 km pass) | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)**; 1657 closed |
| **3-5 Jan** | **£420** (210.00; 6 Dec £446) | **bookable** | **3 Jan BOOKED** |
| 8-10 / 13-15 / 13-16 / 14-16 Dec | £428 / £422 / £575 / £422 | bookable | open; 1657 sells 13-16 at £484 |
| any stay with a night from 19/20 Dec to 1 Jan | n/a | **not returned (thirteenth day)** | 20-23 Dec open on 1657 (£514) |
| **January: 4-7 / 5-7 / 5-8 / 6-8 / 6-9 / 8-10 / 11-14 / 15-17 / 22-24 / 25-28 Jan; 4-11 Jan** | £614 / £466 / £633 / £461 / £626 / £451 / £623 / £453 / £459 / £618; £1,185 from £1,303 | **bookable** | all open on 1657 (£573 / min 3 / £561 / min 3 / £529 / min 3 / £511 / min 3 / min 3 / £518; £903) |

- **Is 1455 still selling the booked Dec / Jan nights? Yes (day 38).** 10-13 Dec £601, 11-14 Dec £597, 16-20 Dec £764 and 18-20 Dec £451 are unchanged; 3-5 Jan fell £26 to £420. Nights to close on 1455: **10-12 Dec, 16-19 Dec, 2-3 Jan**.
- **January: all open and bookable on 1455**; a booking there would not reach Smoobu. 4-7 Jan fell £26 (£640 -> £614).
- **Price position:** `quality_premium(4.69, 4.83)` = **-0.056** -> the evidence supports **about -6% vs comp median**. 1455 sits at -14% to +4%: 13-16 Dec 191.67 vs 222 (-13.7%); 4-7 Jan 204.67 vs 207 (-1.1%); 6-9 Jan 208.67 vs 201.67 (+3.5%); 11-14 Jan 207.67 vs 223.33 (-7.0%); 25-28 Jan 206 vs 199 (+3.5%). About where its quality puts it. Against 1657 it asks 7-23% more on shared stays (13-16 Dec £575 vs £484, +18.8%; 4-7 Jan £614 vs £573, +7.2%; 11-14 Jan £623 vs £511, +21.9%; 25-28 Jan £618 vs £518, +19.3%). **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich 11-12 Dec (blocked on purpose; numbers only)
- `prices.csv` 7 Dec: 11 Dec **218**, 12 Dec **214** (6 Dec 242/254), both `Blocked`, min stay 4 (a 1-night 11-12 Dec stay could not be sold even if open). No PriceLabs log on P07.
- **Like-for-like comps: NOT AVAILABLE.** No stored set. Airbnb 1BR within 1.0 km, search party 3: **11-12 Dec 0 listings with 10+ reviews** (only two new, unrated listings: 1809336754467902749 £135 and 938960312209449846 £200 for the night, all-in); 11-13 Dec n 1 (899133562638012967, 4.79 (14), £241.50/n all-in); 10-12 Dec n 1 (same, £241.50). Percentile vs comps: not computable (n 0-1).
- **PriceLabs market only (labelled):** 11 Dec 218 = **P82**, 12 Dec 214 = **P83** of the NL 0-2BR market (204); the 1BR summary is P50 125 / P90 173. The cut moved P07 from about P88 / above P90 down to about P82-83. Nothing proposed (policy `intentional_blocks`).

## Priority 4: P01 Bowsprit Point 18-20 Dec (blocked, before the 20 Dec handback) and 27 Dec
- **Still `Blocked`**: room 18/19/20 Dec **260/262/235** (6 Dec 258/261/236), min 3. Not returned on Airbnb. No P01 log since 3 Dec.
- Comps: 18-20 Dec stored **£350** (n 3: 41905186 350, 1684834789445533643 315.5, 1439222085860877494 528; unchanged), band £422.25 (n 8); 18-21 Dec stored **£326.33** (n 7; 6 Dec 328.33), band £333.33 (n 15).
- **If reopened** at today's room + £149 cleaning (carried), before any Airbnb guest fee: 18-20 Dec **£335.50/n (-4.1% vs stored, P33)**; 18-21 Dec £302.00/n (-7.5%, P29). Market P59 / P57.
- **Supported: about -2% vs comp median** (`quality_premium(4.75, 4.81)` = -0.024, on 4 reviews). On reopening, room could take about **+2% (18-20 Dec)** and +6.5% (18-21 Dec).
- **27 Dec: after the 20 Dec handback (policy) -> not inventory, nothing proposed.** For reference: room 332 (6 Dec 306), min 7, `Blocked`. 27-30 Dec stored £443 (n 4: 728.33 / 503.33 / 382.67 / 283.67); ours at room + £149 = £405.33/n (-8.5%, P50); 27-29 Dec stored £700 (n 1, 41905186). Market P67-P70.
- **For Corentin (carried):** £522 of room nights on 18-19 Dec (£757 incl. 20 Dec) stay blocked; policy says to maximise revenue normally before the date.

## Priority 5: P09 Torrent Lodge
- Handback passed (26 Nov). Trend only: 18-20 Dec stored £168 (n 3), band £170 (n 6); 23-26 Dec stored £242.67 (n 3); 24-26 Dec stored £217 (n 3); 11-13 Dec stored £168 (n 3). `quality_premium(5.0, 4.535)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (18-20 Dec blocked; 27 Dec after handback) | stored 326-350 (n 3-7) on 18-21 Dec | n/a (reopened: P29-P33, -4% to -8% vs stored) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 40%/25% | raise-signal | **-2% vs median**; reopen 18-20 Dec, room +2% to +6.5% |
| P04 (synced 1657...) | 13-16 Dec 161.33; 20-23 Dec 171.33; 4-7 Jan 191.00; 5-8 Jan 187.00; 6-9 Jan 176.33; 11-14 Jan 170.33; 25-28 Jan 172.67; 4-11 Jan 129.00. As sold 144.90 / 162.34 / 173.56 | stored 189-268 (n 1-7); band op 137-243 (n 3-17) | P0 vs stored in December; P20-P50 January | 4.33 vs 4.83 | 12 vs 29 (-17) | -0.15 | 60%/30% vs 28%/17% | raise +10% (both) | **-15% to 0% vs band: 13-15 Dec about +17%; 21-22 Dec restore (~+15% on 20-23 Dec); 6 Jan rise hold; rest of January about +4% (Reyhan's -4% back to 0)** |
| P04 unsynced 1455... | 187-233 on 8 Dec-28 Jan, **incl. booked 10-13 Dec 200.33, 16-20 Dec 191, 2-4 Jan 226, 3-5 Jan 210** | | -14% to +4% vs stored | 4.69 | 26 | -0.056 | | | **about -6% vs median (where it sits); close 10-12 Dec, 16-19 Dec, 2-3 Jan now**; January open: map, close or unlist |
| P07 | blocked on purpose; room 11/12 Dec 218/214 | comps n 0-1 (NOT AVAILABLE) | market P82-P83 (labelled PriceLabs) | n/a | n/a | n/a | 100%/100% (blocked) | n/a | nothing proposed (policy) |
| P09 | handback passed | 168-243 (n 1-3) | n/a | 5.0 vs 4.535 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 42%/26% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable from 15 Dec (day 3)**: 15-18 Dec 244.33; 18-21 Dec 260.33; 21-24 Dec 271.67; 23-26 Dec 282.33; 11-14 Jan 230.67. Sold Booking.com 7-15 Dec 189.03 room; 28 Dec-6 Jan 205.90 room | band 203-322.67 (n 9-25); stored 235-359.16 (n 2-5) | stored P0-P60; band P33-P64 | 4.27 vs 4.855 | 15 vs 25.5 (-10) | -0.15 | **57%/28% vs 43%/29%** | raise +10% (30 d) / +5% (60 d): **not adopted as a blanket move** | **Handback-aware: nothing after 13 Dec is ours. Continuing: 15-18 Dec hold, 18-22 Dec about +2-5% (undo the occupancy cut), 21-27 Dec hold, 11-14 Jan about -12%** |
| P15 | no listing of ours | reference (tables) | n/a | n/a vs 4.84 | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 7 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | **Still unconfirmed.** No PriceLabs edit since 3 Dec; no new reservation. **Airbnb still sells P12 from 15 Dec (11 of 12 rechecks bookable, third day).** For Corentin: confirm handback or continuing and update `policy.json handbacks.P12`. |
| P12 18-22 Dec cut | **Engine: Occupancy Based Adjustment -5% (reason API 19 Dec).** 18-21 Dec now -19% vs band (n 9): evidence supports undoing it (+5%) if continuing. |
| **t-p04-doublebook** | **Not fixed (day 38).** 1455 still sells booked 10-13 Dec (£601), 11-14 Dec (£597), 16-20 Dec (£764), 18-20 Dec (£451), 2-4 Jan (£452), 3-5 Jan (£420). Closed 20 Dec-1 Jan (thirteenth day). Open across January. |
| a-reyhan-2011 / P04 DSOs | **No new edits since 5 Dec 00:08:55Z.** -3% (6-26 Dec) and -4% (January) live. **Confirm or revert**; comp evidence supports revert. |
| P04 22 Dec cut | **Engine: occupancy-based -15% on entering 0-15 days (reason API), + DSO -3%.** 20-23 Dec is -23% vs comps (n 1-3): restore. |
| P04 6 Jan rise | **Engine: occupancy-based +5% on entering 16-30 days.** Inside the comp evidence; hold. |
| t-p01-1820block | **Not fixed** (still `Blocked`). For Corentin. |
| P07 11-12 Dec cut | Blocked on purpose; numbers only (market P82-83). |
| P04 comp set | 7 of 7 live (all returned on at least one stay). |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-07 07:06:18-07:36:01Z. "6 Dec x" = same comp and stay on 6 Dec where it differs by more than £1; `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable). Band median = op-collapsed band as computed (P04 4-7 Jan op 160.67 is a sampling artefact, raw 201.83 (n 16); P12 bands exclude 29297702 only when above £1,000/n). Full source for every row: `data/snapshots/2026-12-07/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators are from listing-page reads 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 27 Dec-29 Dec | 27 Dec-30 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | 205 | – | – | – | – | – | – | – | – | – | – | – | 253.33 | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 377 (6 Dec 379) | – | 229* | 234 (6 Dec 254) | 244* | 307 | 405 (6 Dec 402) | 512 | 714 (6 Dec 717) | 385 (6 Dec 422) | 367 (6 Dec 404) | 449 | 441 (6 Dec 465.67) | 334* (6 Dec 337) | 350 | 545 (6 Dec 550) | 326.33 (6 Dec 328.33) | 332 (6 Dec 335) | 700 | 728.33 |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (173) | none listed | – | – | 220* | – | – | – | – | – | – | – | – | – | – | 213 | – | – | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.85 (59) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | 403.33 | – | – | – | 345.33 (6 Dec 340.33) | – | – | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | 382.67 | – | – | – | 382.67 | – | – | 382.67* |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | 365 (6 Dec 387) | 417 | 417 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | – | – | 212 | 212 | 212 | 212 | – | – | – | – | – | 304.5 | – | 312 | 315.5 | – | 314.33 | 314 | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | – | – | 275 | 275 (6 Dec 345) | 275 (6 Dec 345) | 275 (6 Dec 345) | – | – | – | – | – | 335 | – | – | – | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | – | 349 | – | – | – | – | – | – | – | – | – | – | 552 | 539.5 (6 Dec 533) | 528 | – | 524 | 534 | – | 503.33 |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | – | 282 | – | – | – | 281 | – | – | 283.67 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **377** (1) | **357** (2) | **229** (5) | **254.5** (4) | **228** (4) | **275** (3) | **405** (1) | **512** (1) | **714** (1) | **385** (1) | **367** (1) | **335** (3) | **403.33** (5) | **323** (4) | **350** (3) | **545** (1) | **326.33** (7) | **332** (3) | **700** (1) | **443** (4) |
| **Band median (n)** | | | | | 377 (7) | 276.75 (12) | 221.5 (20) | 247 (23) | 221.5 (20) | 255 (22) | 293.5 (16) | 396 (8) | 646.5 (4) | 390 (5) | 378.5 (6) | 390 (9) | 403.33 (15) | 312 (7) | 422.25 (8) | 439.5 (4) | 333.33 (15) | 367 (5) | 390 (7) | 507 (11) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 21 Dec-23 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 8 Jan-10 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 22 Dec-24 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 268.33 | – | – | 236 | – | – | 236 | – | – | 244.33 | – |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | 270 | – | 225 | 225 | 225* | 225 | 225 | 225 | – | – | – | – | – | – | 270 | – | – | – | – | 270 | 270 | 270 | 270 | 270 | 270 | 270 | 270 | 270 | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 225 | 202.57 | 225 | 225 | – |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (29) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 132.67 | – | – | – | – | 141 | 115.14 | 133 | 134.33 | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | – | 225 | 236 (6 Dec 225) | 247 (6 Dec 236) | 236 | 237.5 | 250 | – | – | – | – | – | – | – | 225 | – | – | – | – | – | – | 205 | 203.33 | – | – | – | – | – | – | – | – | – | – | 238 (6 Dec 230.67) | 250 | 223.33 | 250 | 250 | 223.33 | 203.29 (6 Dec 205.57) | 230.67 | 231.67 | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | – | 203 | 207 | 207 | 207 | 207 | 220.5 | – | – | – | 228 | – | 222 | 222 | – | – | – | – | – | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199 | 199 | 189.43 | 204.33 | 201.67 | 222 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.84 (31) | Parking (in name) | – | – | 177 | 185.5 (6 Dec 177) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 187 | 168 | – | – | 168 | – | 173.67 | 171.33 | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | – | – | 202 | 202 | 202 | 212 | 222 | – | – | – | – | – | – | – | – | – | – | – | – | – | 216 | 199.33 | 216 | 199.33 | – | – | – | – | – | – | – | – | – | – | 185.33 | 217 | – | – | – | 185.33 | 155 | 185.33 | 190.33 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **161.33** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **171.33** | **167** | **181.67** | not bookable | not bookable | **191** | not bookable | **170.33** | not bookable | not bookable | **172.67** | **129** | **187** | **176.33** | not bookable |
| 1455876748739910219 (unsynced, ours) | | | | | **222.5** | **214** | **230.5** | **233** | **220** | **210** | **226** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **200.33** | **219** | **188.5** | **199** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **204.67** | **225.5** | **207.67** | **226.5** | **229.5** | **206** | **169.29** | **211** | **208.67** | not bookable |
| **Comp median (n)** | | | | | **270** (1) | n/a (0) | **203** (5) | **207** (5) | **216** (4) | **218.5** (4) | **223.5** (4) | **225** (3) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **246** (2) | **225** (1) | n/a (0) | n/a (0) | n/a (0) | **270** (1) | **222** (3) | **222** (3) | **219** (4) | **212.67** (4) | **246** (2) | **246** (2) | **246** (2) | **246** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **268.33** (1) | **207** (5) | **217** (5) | **223.33** (5) | **225** (3) | **225** (3) | **199** (7) | **189.43** (5) | **194.83** (6) | **201.67** (7) | **222** (1) |
| **Band median (n)** | | | | | 226.75 (2) | 220 (4) | 203 (9) | 207 (9) | 207 (7) | 216 (6) | 207 (9) | 222.5 (7) | 301 (1) | 182 (1) | 178.5 (3) | 228 (3) | 201.67 (2) | 222 (3) | 222 (3) | 206.5 (2) | 173.33 (1) | 204 (2) | 170.5 (1) | 223.17 (2) | 222 (7) | 222 (7) | 216 (8) | 212.67 (8) | 190 (7) | 229.75 (4) | 209.33 (6) | 231 (4) | 222 (3) | 222 (3) | 222 (3) | 209.17 (4) | 196 (5) | 243.33 (3) | 160.67 (12) | 199 (9) | 199.83 (10) | 199 (9) | 199.5 (10) | 199 (13) | 136.71 (17) | 184.67 (12) | 182.67 (14) | 222 (5) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-27.3%) | – | – | – | – | – | – | – | P0 (-22.8%) | P0 (-24.8%) | P0 (-18.2%) | – | – | P40 (-7.7%) | – | P20 (-23.7%) | – | – | P28 (-13.2%) | P20 (-31.9%) | P50 (-4.0%) | P28 (-12.6%) | – |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | – | – | – | – | – | – | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 165 (6 Dec 170) | – | – | – | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | – | – | – | – | – | – | – | 201 | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | 248.5 | – | 200.5 | 200.5* | 200.5 | 200.5 | – | – | – | 248.5 | 248.5 | 248.5* | 244.67 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | – | – | – | – | – | 167.5 (6 Dec 162) | – | – | 228 | 217 (6 Dec 215.5) | 202.5 (6 Dec 200.5) | 191.33 (6 Dec 189.67) | – | – | 236 (6 Dec 233) |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.65 (17) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | 242.67 (6 Dec 244.67) | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **168** (3) | n/a (0) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **167.5** (1) | n/a (0) | n/a (0) | **238.25** (2) | **217** (3) | **225.5** (2) | **242.67** (3) | **168** (3) | **168** (3) | **236** (1) |
| **Band median (n)** | | | | | 195.5 (5) | 127 (1) | 157 (10) | 120.5 (10) | 127.75 (10) | 150 (11) | 167.5 (9) | 202 (5) | 206.5 (3) | 231.75 (6) | 208 (9) | 135 (5) | 144 (7) | 171 (10) | 170 (6) | 236 (3) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 15 Dec-20 Dec | 16 Dec-19 Dec | 14 Dec-21 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 247.5 | 247.5 | 247.5 | 247.5 | 247.5 | 247.5 | 297.5 | 347.5 | 347.5 | 347.5 | 347.5 | 347.5 | 335* | 297.5 (6 Dec 300) | 247.5 (6 Dec 252.5) | 347.5 | 235 | 235 | 225 (6 Dec 227) | 235 (6 Dec 236.67) | 210.71 (6 Dec 212.86) | 235 (6 Dec 240) | 268.33* (6 Dec 271.67) | 335 | 335 | 271.67 | 235 | 235 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | 365 | – | – | – | 291.67 | 291.67 | 310.2 | 316* | 258.71 | 352 | 346 | 346.67 | 383.33 | – | 352.67 | 346.67* |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 180 | 183.67 | – | – | – | – | – | 200 | – | – | – | 142 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.85 (20) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 210 | 210 | – | – | – | – | – | – | – | – | 225 | 220 |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 (earlier read) | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1047.5 (6 Dec 1035) | 1060 (6 Dec 1035) | 1049 (6 Dec 1032.33) | 1060 (6 Dec 1035) | 1060 (6 Dec 1035) | 1035 | 1032.33 | 1032.33 | 1040.2 (6 Dec 1030.2) | 1040.67 (6 Dec 1032.33) | 888.43 (6 Dec 879.29) | 1057.33 (6 Dec 1032.33) | 1057.33 (6 Dec 1032.33) | 1057.33 (6 Dec 1032.33) | 1040.67 (6 Dec 1032.33) | 878.78 | 1032.33 | 1032.33 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | – | – | – | 287.5 | – | – | – | – | – | – | – | – | 282 (6 Dec 288) | – | – | 282 (6 Dec 286) | 283 (6 Dec 288.67) | – | 291.67 (6 Dec 297) | – | – | – | – | – | – | 282* | 282 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **282.33** | not bookable | not bookable | **309** | not bookable | **244.33** | **232.6** | **251.67** | not bookable | **260.33** | **261.67** | **271.67** | **286** | not bookable | **243** | **230.67** |
| **Comp median (n)** | | | | | **247.5** (1) | **247.5** (1) | **247.5** (1) | **247.5** (1) | **267.5** (2) | **247.5** (1) | **297.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **350** (2) | **289.75** (2) | **247.5** (1) | **347.5** (1) | **235** (5) | **235** (5) | **267.6** (2) | **291.67** (3) | **234.71** (2) | **293.5** (2) | **307.16** (2) | **335** (3) | **359.16** (2) | **271.67** (1) | **258.5** (4) | **235** (5) |
| **Band median (n)** | | | | | 372.5 (3) | 250.5 (8) | 229 (19) | 227 (16) | 229 (17) | 257 (14) | 277.5 (14) | 315 (12) | 347 (8) | 312.25 (12) | 289.5 (13) | 300.5 (13) | 286.5 (16) | 307.25 (8) | 310.25 (8) | 317 (9) | 234.33 (20) | 242.67 (18) | 225 (13) | 235 (13) | 235.43 (13) | 322.67 (9) | 314.84 (4) | 289.84 (14) | 288.67 (15) | 262.11 (7) | 233.83 (18) | 203 (25) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-19.3%) | – | – | P0 (-11.1%) | – | P60 (+4.0%) | P50 (-13.1%) | P33 (-13.7%) | – | P50 (-11.3%) | P0 (-14.8%) | P33 (-18.9%) | P0 (-20.4%) | – | P50 (-6.0%) | P40 (-1.8%) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no Airbnb listing id of ours on file); reference band only, 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-12 Dec | 11 Dec-13 Dec | 10 Dec-12 Dec | 8 Dec-10 Dec | 6 Jan-8 Jan |
|---|---|---|---|---|---|---|---|---|---|
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | n/a (0) | 241.5 (1) | 241.5 (1) | 191.5 (2) | 146 (6) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | – | 190* | 170.5 (6 Dec 190) | 170.5 | 170.5 | 183 | – | – | – | – | – | – | 137 (6 Dec 154) | – | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 160 | 128.5 (6 Dec 135) | 135 | 135 | 135 | 135 | 147.5 | 160 | – | – | – | 135 | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | – | – | 167.5* | 167.5 | 167.5 | 167.5 | – | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | – | 181 | 181 | 181 | 181 | 181 | – | – | – | 181 | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (205) | Garden view/Lift/Paid parking off/Superhost | – | – | 122.5 | 122.5 | 122.5 | 149 | 175.5 | – | – | 140.5 | 140.5 | 140.5 | 131.67* | 143 | 145.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **160** (1) | **128.5** (1) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | **140.5** (1) | **160.75** (2) | **137.75** (2) | **131.67** (1) | **140** (2) | **145.5** (1) | n/a (0) |
| **Band median (n)** | | | | | 155 (2) | 128.5 (1) | 135 (7) | 132.5 (8) | 142 (11) | 146.5 (10) | 175.5 (7) | 160 (3) | n/a (0) | 175 (3) | 168 (7) | 148.75 (6) | 168.33 (5) | 150 (5) | 147.75 (2) | 241.25 (2) |

Data gaps:
- **Booking.com: NOT CHECKED** for every comp and for our listings (Airbnb public search pages only). P12 Booking.com / Vrbo availability from 15 Dec: NOT CHECKED (the Vrbo copy 12038157 has not been pushed since 6 Dec 00:31:28Z per the brief).
- **P12 handback status: NOT VERIFIED.** Who reopened P12 on Airbnb (4-5 Dec) is not in the PriceLabs logs. Smoobu not called.
- **P12 strikethrough (~12-13%) on some December Airbnb cards:** source NOT VERIFIED. P12 card/room split is an ESTIMATE.
- **P07 like-for-like comps: NOT AVAILABLE** (no stored set; 0-1 qualifying 1BR within 1 km on 11-13 Dec). P07 percentile is PriceLabs market only, from a 0-2BR compset. Cause of the P07 11-12 Dec cut: NOT VERIFIED (reason API not pulled).
- **1455's own calendar and bookings: NOT VERIFIED** (public pages only). The 20 Dec-1 Jan closure is unexplained.
- **Comp "asks" are not achieved rates.** Thin coverage: P04 20-24 Dec stored n 1 / band n 3; P04 13-16 Dec stored n 3; P12 18-27 Dec stored n 2-3; P01 18-20 Dec stored n 3; P01 27-29 Dec n 1.
- **The P04 4-7 Jan band op median (160.67, n 12) is a sampling artefact**; 4-7 Jan positioning uses the stored median (n 5).
- **Card-to-room ratios** are inferred from card totals; "supported room" ranges use proportional conversion (slightly conservative because cleaning is fixed).
- **As-sold all-in** = room + cleaning from Smoobu; Airbnb guest fee not added (host-only fee assumed, NOT VERIFIED).
- **Comps not returned on any stay today** (kept; inactivity NOT VERIFIED, fifth day): P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413.
- P01 cleaning £149 is carried, not re-read. P04 31 Dec-2 Jan, 24-26, 25-27 and 23-26 Dec have no stored comp returned (n 0). February not priced.
- Comp cancellation policies, band-listing sleeps and current lift/view/parking: NOT CHECKED today (carried from listing reads 25 Oct-15 Nov).
- NL percentiles: horizon not stated, host-only-fee basis, 1-3BR (P04, P01), 2-3BR (P12) or 0-2BR (P07). Market bands, not like-for-like.
