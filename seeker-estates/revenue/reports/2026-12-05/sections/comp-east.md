# Competitor positioning: EAST batch (D = 2026-12-05)

Batch: P01, P04, P07, P09, P12, P15.
- **P07** is blocked on purpose (policy `intentional_blocks`). Not analysed.
- **P15** has no listing of ours. Reference only.
- Handbacks (policy `handbacks`): P01 last night 20 Dec; P09 passed (26 Nov); **P12 last night 13 Dec in policy, still unconfirmed (a-p12-handback-0412)**. P12 is shown both ways: **handback-aware** (policy; nights after 13 Dec are not ours, nothing proposed for them) and **continuing** (Reyhan's 3 Dec set-up, which is still live).

**Method** (same as 26 Nov-4 Dec; scripts copied from scratchpad `east04/bin` to `east05/bin`; only dates, paths and the stay list changed)
- **Comp ids:** the same set as 4 Dec (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.** Not returned on any stay today, kept (inactivity NOT VERIFIED, same four as yesterday): P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413. P12 29297702 still shows a placeholder-like price (£879-1,035/n) and stays out of the medians.
- **Access:** public Airbnb search pages only. 124 wide searches with pagination, **0 failures** (07:05:14-07:32:11Z), then 741 comp/stay checks in a 0.3 km box (to 07:33:54Z): 16 hits, 0 errors. Box 2.5 km P04, 1.8 km P09, 1.3 km others. Search party 4 for 2BR, 3 for 1BR. Plus 10 P12 rechecks in a 0.15 km box around our listing (search party 2, 07:34:09-07:34:23Z). **Booking.com: NOT CHECKED** (not loaded; no bot-check bypass).
- **Price basis = what guests see:** Airbnb card total / nights, after discounts, cleaning and Airbnb fees **included**, no separate taxes shown. Ours priced the same way. PriceLabs/Smoobu (`prices.csv` 5 Dec, PriceLabs = Smoobu on every night checked here) are **room only, cleaning excluded**. Booking.com reservation amounts (`reservations.csv`) are **room only, VAT included, cleaning not in the record**. 7+ night stays include the 15% weekly discount (policy).
  - P04 card check (1657, cleaning £142): 6-9 Dec card **£484** vs room 146/150/151 -> 0.765 x room + £142 = £484.0; 20-23 Dec £573 vs 162/201/200 -> 0.766; 4-7 Jan £549 vs 175/139/138 -> 0.90. Same ratios as 1-4 Dec (inferred from card totals).
  - P12 cards are real today (Airbnb reopened, below). Card/room: December stays 0.93-0.96 (15-18 Dec £763 vs room £801), January 1.14 (6-9 Jan £722 vs £635). Implied by two January stays: about 0.91 x room + about £145 cleaning (ESTIMATE, not read from the listing).
- **Stays (same dates for comps and us):** next Fri-Sun **11-13 Dec**; midweek **8-10 Dec** (Tue-Thu); 30 days out **4-6 Jan (new)**, plus trend 3-5, 2-4, 1-3 Jan, 31 Dec-2 Jan, 18-20, 20-22, 23-25, 23-26, 24-26, 25-27, 26-28 Dec. P04: the same 30 extra stays as 4 Dec. P12: **7-15 Dec (the new sold stay)** and the 7-14 Dec run, **15-18, 15-20 (new), 16-19 (new), 18-21, 19-22, 21-24, 24-27 Dec**, 28 Dec-6 Jan, 6-9 and 11-14 Jan. P01: 18-21 and 19-21 Dec.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius; ours and >£1,000/n excluded; P04's 1531... operator units count as one ("op"). P12 7-15 Dec, 7-14 Dec and 28 Dec-6 Jan bands contain two placeholder-like listings (£879-912/n); the P12 tables quote those bands **cleaned** (<£800/n).
- **"Supported"** = band median x 0.85-1.00 (the `quality_premium` range for P04/P12, -0.15 cap), converted to room with each stay's own card/room ratio. Approximate.
- **Data written:** `data/snapshots/2026-12-05/comps.csv` was absent at 07:05Z; copied forward from 4 Dec under `flock` on `.comps.csv.lock` (byte-identical, `filecmp`). Then appended under the same lock **2,131 rows**: 918 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with blank price), 936 `east-refband` (`Pxx:band`), 277 `east-ours` (`Pxx:ours`: Airbnb all-in incl. 1455, PriceLabs room rows, 3 P04 AS SOLD rows, **2 P12 AS SOLD rows (Booking.com 7-15 Dec, new; 28 Dec-6 Jan)**, 10 P12 RECHECK rows). All rows 11 columns, no guest data.
- **PriceLabs (read-only, strictly one call at a time, 6 calls, all 200):** `get_user_logs` listing (P12, P04, P01, P09; 3-5 Dec); `get_listing_date_overrides` P04 and P12 (5 Dec-Feb); `get_neighbourhood_data` detail P12, P04, P01 (saved to scratchpad `east05/dl/nd_*_detail.json`). **Smoobu: not called** (`prices.csv` / `reservations.csv` 5 Dec).

## What changed since 4 Dec (this batch)
**1. CRITICAL - P12 Airbnb is bookable again from 15 Dec (yesterday: not bookable on any stay from 14 Dec).**
- All 10 rechecks in a 0.15 km box (07:34Z) return Airbnb 1414703602412646285 at 4.27 (15): **15-18 Dec £763 (struck from £871)**, 18-21 Dec £820, **21-24 Dec £857 (from £982)**, **23-26 Dec £866 (from £992)**, 24-27 Dec £876 (from £1,005), 15-20 Dec £1,221, 26-28 Dec £627, 6-9 Jan £722, 11-14 Jan £702, 18-21 Jan £707. The 1.3 km wide search also returns it on 11 stays from 15 Dec. 14-17 and 14-21 Dec not returned (14 Dec is now booked).
- The reopening happened between 4 Dec 07:49Z and 5 Dec 07:05Z. **No PriceLabs log entry for P12 after 3 Dec 18:14:56Z** and the overrides are unchanged (min 3 on 7-20 Dec, +5% 21-27 Dec, min 5 28 Dec-1 Jan, -2% 2 Jan-28 Feb; base 299). So the change is on the Smoobu/Airbnb side; who/when NOT VERIFIED. If policy (handback after 13 Dec) holds, Airbnb is now selling nights that are not ours. If P12 continues, this fixes the distribution gap raised yesterday.
- Some December cards carry a visible strikethrough of about 12.5% (15-18, 21-24, 23-26, 24-27 Dec) and others none (18-21, 15-20, 26-28 Dec). Source of that discount (Smoobu Airbnb rules / Airbnb promotion): NOT VERIFIED (channel agent).

**2. P12 prices up overnight on the open nights.** PriceLabs = Smoobu now (yesterday Smoobu was about 5.5% under PriceLabs). Room 15-17 Dec 226/228/237 -> **265/263/273 (+15% to +17%)**; 18-20 Dec 255/290/266 -> 297/301/277 (+4% to +16%); 21-27 Dec 297-313 -> 304-330 (+3% to +5%); 6-14 Jan about -1% to 0%. No log or override change, so this is the engine (likely the occupancy jump 30% -> 57% after the 7-15 Dec sale; cause NOT VERIFIED, pricelabs agent).

**3. P04 cut overnight. Part is Reyhan, part is the engine.** `get_user_logs`: Reyhan **5 Dec 00:08:45Z 6-26 Dec -3% min 3** (was -1% from 2 Dec 19:12Z) and **00:08:55Z 2-31 Jan -4% min 3** (was -2%). Confirmed by `get_listing_date_overrides` (updated_at matches). Room 6-9 Dec 159/160/161 -> **146/150/151 (-6% to -8%)**; 13-15 Dec 166/162/165 -> **154/148/151 (-7% to -9%)**; **20 Dec 204 -> 162 (-21%, the common 20 Dec drop)**, 21-23 Dec -2%; 11-14 Jan -3%; **4 Jan 145 -> 175 (+21%)**. The DSO change explains about 2 points (0.97/0.99); the rest is the engine (default vs final 6-9 Dec 163.3 vs 149.0, -8.8%; 13-16 Dec 187.7 vs 151.0, -19.6%; 20-23 Dec 216.0 vs 187.7, -13.1%; cause NOT VERIFIED). Cards: 6-9 Dec £510 -> **£484**; 13-16 Dec £520 -> **£489**; 20-23 Dec £611 -> **£573**. The comps barely moved (below).

**4. P12 new sale: Booking.com 7-15 Dec (8 n), room £1,512.23 = £189.03/n (VAT incl.), commission £249.33, made 4 Dec.** Treatment: **7-13 Dec = 7 nights, £1,323.20, inside the managed period** (ours in both views); **14 Dec = 1 night, £189.03, after the policy handback** (ours only in the continuing view). Positioning below.

**5. Comps:** 215 of 268 like-for-like comp/stay prices within £1 of 4 Dec. Moves >= £10, all cuts: **P01 41905186 again on every stay** (11-13 Dec 422 -> 374; 24-26 Dec 445 -> 404; 23-25 Dec 480 -> 452; 1-3 Jan 530 -> 512; 26-28 Dec 569 -> 544); P01 1316210326145130709 18-21 Dec 362.67 -> 344; P01 1418178473526356202 8-10 Dec 420 -> 398; P09 1501211872839579235 -£10 to -£14 on four stays; **P12 1383544079404594066 -£12 to -£13 on 12-18 Dec**; P15 1617544963466664181 3-5 Jan 190 -> 170.5. P04 comps: small moves only (< £10): 1601606251010507286 6-9 Dec 185.33 -> 180.33 and 6-10 Dec 177 -> 173.25; 1577633201778145138 +£9 on 2-4 / 3-5 Jan; 1733027244747346716 +£3 to +£10 in January.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 5 Dec)
Market bands, not comps. "Ours" = PriceLabs room price (`prices.csv` 5 Dec) unless stated. Compsets: P12 NL 2-3BR (135); P04 NL 1-3BR (185); P01 NL 1-3BR (284). Basis "Host-only fee"; horizon not stated. Percentiles interpolated from the stay-average P25/P50/P75/P90.

| Ref | 2BR summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 5 Dec) | Ours vs daily market (stay average) |
|---|---|---|---|
| P12 | 162/203/233/291 (121) | **57% / 32% vs 46% / 30%** (4 Dec 27% / 20%) | **7-15 Dec sold £189.03 (170.6/211.8/265.6/315.0): P36; ex-VAT £157.52: below P25**; PriceLabs on those booked nights now £304.88: P87. Open: **15-18 Dec £267: P77**; 15-20 Dec: P78; **18-21 Dec £291.67: P78**; **21-24 Dec £308: P80**; **23-26 Dec £311.67: P79**; 24-27 Dec: P80; 6-9 Jan £211.67: P60; 11-14 Jan: P59. 28 Dec-6 Jan sold £205.90: P36 |
| P04 | 140/172/212/248 (91) | 63% / 32% vs 29% / 18% | **6-9 Dec £149: P46** (4 Dec P53); 7-10 Dec: P47; **13-16 / 13-15 Dec £151: P45**; **20-23 Dec £187.67: P63** (4 Dec P72); **January:** 4-6 Jan £157: P57; 4-7 Jan: P53; 8-10 Jan: P35; 11-14 Jan: P41; 15-17 Jan: P41; 22-24 Jan: P43; 25-28 Jan: P41; 4-11 Jan: P44 |
| P01 | 219/263/329/429 (144) | 100% / 100% vs 43% / 28% | 18-20 Dec (blocked) £265.5 (196.5/230.5/312.5/438.0): **P61**; 18-21 Dec £257.33: P58; 19-21 Dec £252.5: P57 |

## Priority 1: P12 Mile End
- **Quality:** `quality_premium(4.27, 4.855)` = **-0.15** (cap). Ours 4.27 from 15 reviews; stored median 4.855 from 25.5 (gap about -10). **Supported: band median x 0.85-1.00.**
- **Booked next 30/60:** 57% / 32% vs market 46% / 30%. `recommend` = **raise +10% at 30 days** (median stored pctl P40 on the bookable stays), **hold at 60**. **Not adopted as a blanket move:** the stay-by-stay evidence splits (15-19 Dec above the band, 18-22 Dec below it, Christmas at it).

### The sold Booking.com stay 7-15 Dec vs comps on the same dates (asked)
Basis: ours = Booking.com **room** (VAT incl., cleaning not in the record); comps = Airbnb **all-in** cards (cleaning and fees included). The like-for-like gap is therefore smaller than shown by each comp's cleaning / 8 (NOT CHECKED; at a typical £100-150 cleaning, about £12-19/n: ESTIMATE).

| Basis | £/n | vs stored 1077363497194834681 £209.38 (n 1) | vs band cleaned £274.94 (n 4: 209.38 / 269.00 / 280.88 / 388.38) | Pctl in band | Market (NL) |
|---|---|---|---|---|---|
| **Sold, room, VAT incl.** | **189.03** | **-9.7%** | **-31.2%** | P0 | **P36** |
| Sold ex-VAT (÷1.2; PriceLabs booked_adr 157.52) | 157.52 | -24.8% | -42.7% | P0 | below P25 (170.6) |
| Smoobu at booking time (4 Dec `prices.csv`, room) | 247.38 | +18.1% | -10.0% | P25 | P67 |
| Our Airbnb card 7-14 Dec on 4 Dec (7 n, all-in) | 224.14 | | -18.8% vs 7-14 Dec band cleaned £276.15 (n 4) | | |

- **Supported for this stay: £233.70-274.94/n all-in** (band x 0.85-1.00, n 4 thin). **Sold 19.1% below the floor** on a room-vs-all-in basis (£357 under the floor, £687 under the band median over 8 nights, before cleaning). Inside the market's P25-P50.
- Paid £189.03 = **0.764 x Smoobu at booking** (£247.38, 4 Dec 07:xx snapshot; booking time on 4 Dec NOT VERIFIED); x 1.15 markup x 0.85 weekly = £241.81 -> paid = 0.782 of that (NR weekly 0.82 -> £233.27, paid 0.810). The remaining 19-22% would be stacked Booking.com promotions (policy: report size, not "unexplained"; channel agent).
- **Handback-aware view:** the 7 nights 7-13 Dec are ours, sold at £189.03/n room, about 19% under what the comps support. **Continuing view:** add the 14 Dec night at the same rate.
- Same pattern as the 28 Dec-6 Jan sale (room £205.90, -21.4% vs band cleaned £262.11 n 7, market P36): **both P12 Booking.com sales of 3-4 Dec cleared at the market's P36, about 20% under the comp band.**

### 15 Dec-14 Jan (after the policy handback): continuing view only. Our Airbnb card is real today
| Stay | Ours Airbnb all-in £/n (strike) | Room PL = Smoobu | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room (vs today) | Market pctl (room) | Evidence |
|---|---|---|---|---|---|---|---|
| **15-18 Dec** | **254.33** (from 290.33) | 265/263/273 | 235 (5), **+8.2%**, P60 | 235 (17), **+8.2%**, P65 | 210-247 (-21% to -8%) | P77 | **about -8%** |
| 15-20 Dec (5 n) | 244.20 | + 297/301 | 268.6 (2), -9.1% | 225.9 (12), +8.1%, P58 | 220-259 (-21% to -7%) | P78 | about -7% |
| 16-19 Dec | 262.67 | 263/273/297 | 300.67 (3), -12.6% | 236.67 (13), +11.0%, P62 | 213-250 (-23% to -10%) | | about -10% |
| **18-21 Dec** | **273.33** | 297/301/277 | 296 (2), -7.7%, P50 | 330 (8), **-17.2%**, P38 | 299-352 (+3% to +21%) | P78 | **about +3% to +5%** (20 Dec 277 sits under 19 Dec 301) |
| 19-22 Dec | 276.00 | 301/277/308 | 308.84 (2), -10.6% | 306.17 (8), -9.9%, P25 | 278-328 (-6% to +11%) | | hold |
| **21-24 Dec** | **285.67** (from 327.33) | 308/304/312 | 335 (3), -14.7%, P33 | 288.67 (11), **-1.0%**, P45 | 265-311 (-14% to +1%) | P80 | hold (Reyhan's +5% fits) |
| **23-26 Dec (Christmas)** | **288.67** (from 330.67) | 312/312/311 | 350 (2), -17.5%, P0 | 298.17 (16), **-3.2%**, P44 | 274-322 (-12% to +3%) | P79 | hold |
| 24-27 Dec | 292.00 (from 335) | 312/311/326 | 359.16 (2), -18.7% | 288.67 (13), +1.2%, P54 | 266-313 (-16% to -1%) | P80 | hold (top of range) |
| 26-28 Dec | 313.50 | 326/330 | 347.5 (1), -9.8% | 315.25 (8), -0.6% | 280-330 (-15% to +1%) | | hold |
| 6-9 Jan | 240.67 | 211/208/216 | 258.5 (4), -6.9%, P50 | 234.33 (20), +2.7%, P55 | 175-206 (-17% to -3%) | P60 | about -3% |
| 11-14 Jan | 234.00 | 202/203/208 | 235 (5), -0.4%, P40 | 213.83 (26), **+9.4%**, P65 | 159-187 (-22% to -9%) | P59 | about -5% to -9% |

- **Yesterday's estimates moved:** 15-18 Dec was "about -5%" at est. card £219; the overnight +17% took the real card to £254, now **+8% over the band** (n 17) and over the stored median (n 5). 18-21 Dec moved the other way (still -17% vs band).
- **Handback-aware view:** none of these nights is ours; nothing proposed. The point for Corentin is that Airbnb now sells them.

## Priority 2: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews; stored comp median 4.83 from 28 (gap -16). **Supported: -15% to 0% vs band median.**
- **Booked next 30/60:** **63% / 32%** vs market 29% / 18%. `recommend` = **raise +10%** at both horizons (median stored-comp percentile P0).
- **Open nights:** **6-9 Dec (4 n)**, **13-15 Dec (3 n, min 3 -> sold only as 13-16 Dec)**, **20-23 Dec (4 n, min 3)**, **January from 4 Jan** (min 3). `reservations.csv` 5 Dec unchanged for P04.

### Open stays (Airbnb cards, 5 Dec) - price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (4 Dec) | Room PL = Smoobu (4 Dec) | Stored median (n), vs, pctl | Band op median (n), vs | Pctl in band | Supported room (vs today) | Market pctl |
|---|---|---|---|---|---|---|---|
| **6-9 Dec** | **161.33** (170.00) | 146/150/151 (159/160/161) | 189.83 (2), **-15.0%**, P0 | 214.67 (4), **-24.8%** | P0 | **169-198 (+13% to +33%)** | P46 |
| 6-10 Dec | 149.50 (157.75) | + 148 | 183.38 (2), -18.5%, P0 | 211.75 (4), -29.4% | P0 | 179-211 (+20% to +42%) | |
| **7-10 Dec** | **162.00** (170.00) | 150/151/148 | 199.33 (3), **-18.7%**, P0 | 210.67 (6), **-23.1%** | P17 | **165-195 (+11% to +30%)** | P47 |
| **13-16 Dec** | **163.00** (173.33) | 154/148/151 (166/162/165) | 210.67 (2), **-22.6%**, P0 | 196.67 (5), **-17.1%** | P20 | **155-182 (+3% to +21%)** | P45 |
| 13-15 Dec (2 n) | not offered (min 3) | 154/148 | 219 (2) | 216 (6) | | | P45 |
| **20-23 Dec** | **191.00** (203.67) | **162**/201/200 (204/205/204) | 222 (1), -14.0%, P0 | 222 (3), **-14.0%** | P33 | **185-218 (-1% to +16%)** | **P63** |
| 20-24 Dec | 182.00 (192.25) | + 202 | 222 (1), -18.0% | 222 (3), -18.0% | P33 | 198-233 (+4% to +22%) | |
| 21-24 Dec | 201.33 (204.33) | 201/200/202 | 222 (1), -9.3% | 212.83 (4), -5.4% | P25 | 181-212 (-10% to +6%) | |
| **4-6 Jan (new, 30 days out)** | not offered (min 3) | 175/139 | 204.5 (4) | 197 (8) | | | P57 |
| **4-7 Jan** | **183.00** (176.00) | **175**/139/138 (145/141/142) | 185.33 (5), **-1.3%**, P20 | 170.17 (12) op artefact; 201.83 (16) raw, -9.3% | P50 | on stored: 132-156 (-12% to +3%) | P53 |
| **11-14 Jan** | **171.00** (175.00) | 135/138/139 (139/142/144) | 199 (5), **-14.1%**, P20 | 185.33 (11), **-7.7%** | P45 | **127-149 (-8% to +8%)** | P41 |
| **25-28 Jan** | **171.67** (176.00) | 138/138/138 | 185.33 (7), -7.4%, P29 | 188.33 (14), **-8.8%** | P43 | 129-151 (-7% to +10%) | P41 |
| 4-11 Jan (7 n, weekly 15% in) | 124.29 (£870 struck from £1,030) | 175/139/138/135/133/133/133 | 155 (5), -19.8%, P20 | 138.14 (16), -10.0% | P38 | 133-157 (-6% to +11%) | P44 |
| 8-10 / 15-17 / 22-24 Jan (2 n) | not offered (min 3) | 133/133; 141/143; 142/147 | 205 (5); 205 (3); 205 (3) | 199 (9); 199 (9); 200 (10) | | | P35 / P41 / P43 |

**Supported moves (evidence, 5 Dec):**
- **6-9 Dec and 7-10 Dec: about +15%** (yesterday +10%). The overnight cut moved the card down 5.1% while the stored median moved -1.3% (192.33 -> 189.83): now -15% to -19% vs stored (n 2-3) and -23% to -25% vs band (n 4-6). ESTIMATE (0.765 x room + £142): +15% room -> card about £178/n on 6-9 Dec (-6% vs stored, -17% vs band). Arrival 6 Dec is tomorrow; 7-10 Dec has two days.
- **13-15 Dec (sold as 13-16 Dec): about +10% to +12%** (supported +3% to +21%; -17% vs band n 5, -23% vs stored n 2; market P45). Restores yesterday's level and a little more.
- **20-23 Dec: restore 20 Dec (about +5% on the stay).** The 20 Dec night fell 204 -> 162 (-21%); the stay now sits at -14% vs band (n 3, thin), the bottom of the supported range; market P63.
- **January: hold at the 2 Dec level (-2%), i.e. undo the extra -2%.** 11-14 / 25-28 Jan now -7.7% to -8.8% vs bands of n 11-14 and -7% to -14% vs stored; 4-11 Jan -10%; market P41-P44. Inside the supported range either way; the deeper -4% adds nothing the comps ask for. 4 Jan (175, +21%) is a one-night jump after the 27 Dec-4 Jan booking; 4-7 Jan card +4% (£528 -> £549), -1.3% vs stored (n 5): hold.
- `recommend` +10% (P0 stored) **adopted for 6-16 Dec (+10% to +15%) and the 20 Dec night**; January hold.
- **Reyhan's 5 Dec 00:08Z DSOs (6-26 Dec -1% -> -3%; 2-31 Jan -2% -> -4%) go against the comp evidence on every open December stay. For Corentin: confirm or revert** (Corentin's direction: cut PriceLabs discounts).

### As sold vs comps (`reservations.csv` 5 Dec, unchanged)
| Stay | As sold (Airbnb, on 1657) | All-in £/n | Room £/n | Stored asks today (n), vs | Band op (n), vs | Market (room) |
|---|---|---|---|---|---|---|
| 16-20 Dec (4 n) | £437.58 room + £142 cleaning (made 30 Nov) | 144.90 | 109.40 | 222 (1), -34.7% | 222 (3), -34.7% | below P25 (134.2) |
| 24-27 Dec (3 n) | £345.01 + £142 (made 29 Nov) | 162.34 | 115.00 | 268.33 (1), -39.5% | 243.33 (3), -33.3% | below P25 (143.0) |
| 10-13 Dec (3 n) | £378.67 + £142 (made 27 Nov) | 173.56 | 126.22 | 198 (1), -12.3% | 158 (1), +9.8% | below P25 (128.7) |

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 5 Dec (check time) | Our nights (1657; `reservations.csv` 5 Dec) |
|---|---|---|---|
| **10-13 Dec** | **£601** (200.33) | **bookable** (07:14:05Z) | **BOOKED (Airbnb, made 27 Nov)**; 1657 closed |
| **11-14 Dec** | **£597** (199.00) | **bookable** (07:14:20Z) | 11-12 Dec booked; 13 Dec open |
| 10-12 / 10-14 Dec | £438 / £754 | bookable | booked nights |
| **16-20 Dec** | **£764** from £877 (191.00) | **bookable** (07:14:53Z) | **BOOKED (Airbnb, made 30 Nov)**; 1657 closed |
| 16-19 / 17-20 / 15-19 / 14-17 / **18-20 Dec** | £595 / £608 / £748 / £578 / **£451** | bookable | booked nights |
| **2-4 Jan** | **£479** (239.50; 4 Dec £511) | **bookable** (07:13:09Z) | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)**; 1657 closed |
| **3-5 Jan** | **£473** (236.50) | **bookable** (07:13:05Z) | **3 Jan BOOKED**; 4 Jan open |
| **4-6 Jan (new)** | £466 (233.00) | bookable (07:13:01Z) | open on 1657 but min 3 |
| 6-9 / 6-10 / 7-10 / 7-9 Dec | £590 / £744 / £585 / £431 | bookable | open; 1657 sells 6-9 at £484, 7-10 at £486 |
| 13-15 / 14-16 / 13-16 Dec | £422 / £422 / £575 | bookable | open; 1657 sells 13-16 Dec at £489 |
| any stay with a night from 20 Dec to 1 Jan | n/a | **not returned (eleventh day)** | 20-23 Dec open on 1657 (£573) |
| **January: 4-7 / 8-10 / 11-14 / 15-17 / 22-24 / 25-28 Jan; 4-11 Jan** | £640 / £451 / £623 / £453 / £459 / £618; £1,185 from £1,303 | **bookable** (unchanged) | all open on 1657 (£549 / min 3 / £513 / min 3 / min 3 / £515; £870) |

- **Is 1455 still selling the booked Dec / Jan nights? Yes (day 36)**: 10-13 Dec £601, 11-14 Dec £597, 16-20 Dec £764, 2-4 Jan £479, 3-5 Jan £473. Only change since 4 Dec: 2-4 Jan £511 -> £479. Nights that need closing on 1455: **10-12 Dec, 16-19 Dec, 2-3 Jan**.
- **January: all open and bookable on 1455** at the same prices; a January booking there would not reach Smoobu.
- 1455 now asks 17-22% more than 1657 on shared stays (1657 fell overnight, 1455 did not): 6-9 Dec £590 vs £484 (+21.9%); 13-16 Dec £575 vs £489 (+17.6%); 4-7 Jan £640 vs £549 (+16.6%); 11-14 Jan £623 vs £513 (+21.4%); 25-28 Jan £618 vs £515 (+20.0%). Its 4.69 (26) supports about -5.6% (`quality_premium(4.69, 4.83)`). The action on 1455 is closing nights, not price.

## Priority 3: P01 Bowsprit Point 18-20 Dec (blocked, before the 20 Dec handback)
- **Still `Blocked`** (`prices.csv` 5 Dec): room 18/19/20 Dec **267/264/241** (4 Dec 265/268/240), min 3. Not returned on Airbnb.
- Comps today: 18-20 Dec stored **£345** (n 3; 4 Dec £347), band £345 (n 7); 18-21 Dec stored **£325** (n 7; £326.33), band £325 (n 13); 19-21 Dec stored £335 (n 3), band £335 (n 5). 1316210326145130709 cut 18-21 Dec 362.67 -> 344; 41905186 cut 18-20 Dec 347 -> 345.
- **If reopened** at today's room + £149 cleaning (carried), before any Airbnb guest fee: 18-20 Dec **£340.00/n** (-1.4% vs stored and band); 18-21 Dec £307.00/n (-5.5% stored and band); 19-21 Dec £327.00/n (-2.4%). Market P57-P61.
- **Supported: about -2% vs comp median** (`quality_premium(4.75, 4.81)` = -0.024, on 4 reviews). Reopened at today's room it sits at the supported level on 18-20 and 19-21 Dec; 18-21 Dec could take about +3%.
- **For Corentin (carried):** £772 of room nights (267 + 264 + 241) stay blocked; policy says before the date, maximise revenue normally.

## Priority 4: P09 Torrent Lodge
- Handback passed (26 Nov). Trend only: 18-20 Dec stored £168 (n 3), band £167 (n 4); 23-26 Dec stored £244.67 (n 3); 24-26 Dec stored £217 (n 3; 1501211872839579235 cut 227 -> 217); 8-10 Dec band £133.75 (n 4). `quality_premium(5.0, 4.535)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (18-20 Dec blocked) | stored 325-345 (n 3-7) on 18-21 Dec | n/a (reopened: -6% to -1% vs stored and band) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 43%/28% | raise-signal | **-2% vs median**; reopen at today's price |
| P04 (synced 1657...) | 6-9 Dec 161.33; 7-10 Dec 162.00; 13-16 Dec 163.00; 20-23 Dec 191.00; 4-7 Jan 183.00; 11-14 Jan 171.00; 25-28 Jan 171.67; 4-11 Jan 124.29. As sold 144.90 / 162.34 / 173.56 | stored 155-268 (n 1-7); band op 138-243 (n 3-16) | P0 vs stored in December; P20-P29 January; band P0-P50 | 4.33 vs 4.83 | 12 vs 28 (-16) | -0.15 | 63%/32% vs 29%/18% | raise +10% (both) | **-15% to 0% vs band: 6-10 Dec about +15%, 13-15 Dec about +10-12%, 20 Dec night restore (~+5% on 20-23 Dec); January hold at -2% (undo the extra -2%)** |
| P04 unsynced 1455... | 186-240 on 6 Dec-28 Jan, **incl. booked 10-13 Dec 200.33, 16-20 Dec 191, 2-4 Jan 239.50, 3-5 Jan 236.50** | | | 4.69 | 26 | -0.056 | | | **close 10-12 Dec, 16-19 Dec, 2-3 Jan now**; January open: map, close or unlist |
| P09 | handback passed | 168-245 (n 1-3) | n/a | 5.0 vs 4.535 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 44%/28% | raise-signal | nothing to sell |
| P12 | **Airbnb bookable again from 15 Dec**: 15-18 Dec 254.33; 18-21 Dec 273.33; 21-24 Dec 285.67; 23-26 Dec 288.67; 6-9 Jan 240.67; 11-14 Jan 234.00. **Sold Booking.com 7-15 Dec 189.03 room** (28 Dec-6 Jan 205.90 room) | band 213.83-330 (n 8-26); stored 235-359.16 (n 2-5); 7-15 Dec band cleaned 274.94 (n 4) | band P25-P65; stored P0-P60; 7-15 Dec sold P0 (band) / market P36 | 4.27 vs 4.855 | 15 vs 25.5 (-10) | -0.15 | **57%/32% vs 46%/30%** | raise +10% (30 d) / hold (60 d): **not adopted as a blanket move** | **Handback-aware: only 7-13 Dec is ours (sold 19% under the supported floor). Continuing: 15-20 Dec about -7% to -10%, 18-21 Dec about +3-5%, 19-27 Dec hold, January about -3% to -9%** |
| P15 | no listing of ours | reference (8-10 Dec 135, n 1; 4-6 Jan 167.5, n 5) | n/a | n/a vs 4.84 | n/a | n/a | n/a | n/a | reference only |
| P07 | blocked on purpose (policy); not analysed | | | | | | | | |

## Plan items in this batch (status 5 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | **Still unconfirmed.** No PriceLabs change since 3 Dec 18:14:56Z. **New: Airbnb now sells P12 from 15 Dec** (all 10 rechecks bookable), and Booking.com sold 7-15 Dec (8 n, made 4 Dec), the second sale after the handback date. For Corentin: confirm handback or continuing and update `policy.json handbacks.P12`; if handback holds, the Airbnb and Booking.com calendars from 14 Dec need closing. |
| **t-p04-doublebook** | **Not fixed (day 36).** 1455 still sells booked 10-13 Dec (£601), 11-14 Dec (£597), 16-20 Dec (£764), 2-4 Jan (£479, was £511), 3-5 Jan (£473) and every sub-stay. Closed 20 Dec-1 Jan (eleventh day). Open across January. |
| a-reyhan-2011 / P04 DSOs | **New: Reyhan 5 Dec 00:08Z deepened P04 6-26 Dec to -3% and January to -4%.** Against the comp evidence on December (+10-15% supported). **Confirm or revert** for Corentin. |
| a-reyhan-2011 / P12 edits | Unchanged since 3 Dec. 21-27 Dec +5% sits inside the supported range today; 7-11 Dec question is moot (sold). |
| a-p04-dec-1611 | Further under the band after the overnight cut: 6-9 Dec -24.8%, 7-10 Dec -23.1%, 13-16 Dec -17.1% (+10% to +15% supported). 20-23 Dec -14% after the 20 Dec drop: restore 20 Dec. |
| P04 January | Hold at the 2 Dec level: -7.7% to -14.1% vs stored/band (n 5-16), market P41-P57. |
| t-p01-1820block | **Not fixed** (still `Blocked`). For Corentin. |
| P04 comp set | 7 of 7 live (all returned on at least one stay). |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-05 07:05:14-07:33:54Z. "4 Dec x" = same comp and stay on 4 Dec where different by more than £1; `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable); "(earlier read)" = km from an earlier day. Band median = op-collapsed band as computed (P12 7-15 Dec, 7-14 Dec and 28 Dec-6 Jan include two placeholder-like listings; cleaned 274.94 (n 4), 276.15 (n 4) and 262.11 (n 7); P04 4-7 Jan op 170.17 is a sampling artefact, raw 201.83 (n 16)). Full source for every row: `data/snapshots/2026-12-05/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators from listing-page reads 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | 230 | – | – | – | – | – | – | – | – | – | – | – | 253.33 | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 374 (4 Dec 422) | – | 244* | 304 (4 Dec 309) | 399 (4 Dec 412) | 512 (4 Dec 530) | 717 (4 Dec 727) | 419 (4 Dec 417) | 404 (4 Dec 445) | 452 (4 Dec 480) | 467.67* (4 Dec 485) | 337 (4 Dec 342) | 345 (4 Dec 347) | 544 (4 Dec 569) | 325 (4 Dec 326.33) | 335 |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (173) | none listed | – | – | – | – | – | – | – | – | – | – | – | 213.5 | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.85 (59) | Lift | – | – | – | – | – | – | – | – | – | – | 368 | – | – | – | 344 (4 Dec 362.67) | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | 382.67 | – | – | – | 382.67 | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | 398 (4 Dec 420) | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | – | – | 212 | 212 | – | – | – | – | – | 304.5 | – | 312 | 315.5 | – | 314.33 | 314 |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | – | – | 345 | 345 | – | – | – | – | – | 335 | – | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | – | 349 | – | – | – | – | – | – | – | – | 552 | – | 528 (4 Dec 521.5) | – | 519.67 (4 Dec 515.33) | 527 |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.91 (54) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | 283 | – | – | – | 281 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **374** (1) | **373.5** (2) | **237** (4) | **304** (3) | **399** (1) | **512** (1) | **717** (1) | **419** (1) | **404** (1) | **335** (3) | **382.67** (5) | **312** (3) | **345** (3) | **544** (1) | **325** (7) | **335** (3) |
| **Band median (n)** | | | | | 310 (3) | 265.75 (10) | 230 (23) | 254.25 (18) | 241.5 (11) | 359 (8) | 553.5 (2) | 390 (3) | 341.25 (4) | 305 (7) | 369 (12) | 269.25 (6) | 345 (7) | 390 (3) | 325 (13) | 335 (5) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 6 Dec-9 Dec | 6 Dec-10 Dec | 7 Dec-10 Dec | 7 Dec-9 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 8 Jan-10 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 268.33 | – | – | 236* | – | – | 236 | – |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | – | – | 225 | 225 | 225 | 225 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 225 | 202.57 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 5.0 (28) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 134.33 (4 Dec 131.33) | – | – | – | – | 145.33 (4 Dec 135.67) | 116.57 (4 Dec 114.14) |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | 201 | 187 | 196 (4 Dec 187) | 215 (4 Dec 206) | 225 | – | – | – | – | – | – | – | 225 | 199.33 | 193.5 | 199.33 | 201 | – | 201 | – | – | – | – | 209 | 207.33 | 201.5 | – | 207.33 | – | – | – | – | – | – | 185.33 | 205 | 185.33 | 205 | 205 | 185.33 | 149.29 |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | 222 | 207 | 207 | – | – | – | – | – | 228 | – | 222 | 222 | – | – | – | 222 | 222 | – | – | – | – | 222 | 222* | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199 | 199 | 189.43 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.83 (29) | Parking (in name) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 187 | 168 | – | – | 168 | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | 221 | 202 | 202 | 212 | 222 | – | – | – | – | – | – | – | – | – | 180.33 (4 Dec 185.33) | 173.25 (4 Dec 177) | 185.33 | 202 | 198 | 211.5 | 190 | 202.67 | 216 | 199.33 | 216 | 199.33 | – | – | – | – | – | – | – | – | – | 185.33 | 217 | – | – | – | 185.33 | 155 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **161.33** | **149.5** | **162** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **163** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **191** | **182** | **201.33** | not bookable | **183** | not bookable | **171** | not bookable | not bookable | **171.67** | **124.29** |
| 1455876748739910219 (unsynced, ours) | | | | | **222.5** | **214** | **233** | **236.5** | **239.5** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **196.67** | **186** | **195** | **215.5** | **200.33** | **219** | **188.5** | **199** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | **213.33** | **225.5** | **207.67** | **226.5** | **229.5** | **206** | **169.29** |
| **Comp median (n)** | | | | | **221** (1) | **202** (3) | **204.5** (4) | **209.5** (4) | **222** (3) | **225** (2) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **222** (1) | **225** (1) | **189.83** (2) | **183.38** (2) | **199.33** (3) | **202** (3) | **198** (1) | **206.25** (2) | **190** (1) | **202.67** (1) | **219** (2) | **210.67** (2) | **216** (3) | **207.33** (3) | **211.75** (2) | **222** (1) | **214.67** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **268.33** (1) | **185.33** (5) | **205** (5) | **199** (5) | **205** (3) | **205** (3) | **185.33** (7) | **155** (5) |
| **Band median (n)** | | | | | 162 (1) | 210 (7) | 197 (8) | 196 (7) | 206.25 (8) | 225 (5) | n/a (0) | n/a (0) | 181 (3) | 228 (3) | 202.67 (2) | 222 (3) | 215 (2) | 225 (1) | 214.67 (4) | 211.75 (4) | 210.67 (6) | 216 (6) | 158 (1) | 201 (3) | 156 (1) | 158 (1) | 216 (6) | 196.67 (5) | 210 (7) | 207.33 (7) | 195.75 (6) | 222 (3) | 202 (6) | 222 (3) | 222 (3) | 222 (3) | 222 (3) | 212.83 (4) | 243.33 (3) | 170.17 (12) | 199 (9) | 185.33 (11) | 199 (9) | 200 (10) | 188.33 (14) | 138.14 (16) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-15.0%) | P0 (-18.5%) | P0 (-18.7%) | – | – | – | – | – | – | P0 (-22.6%) | – | – | – | – | – | – | – | P0 (-14.0%) | P0 (-18.0%) | P0 (-9.3%) | – | P20 (-1.3%) | – | P20 (-14.1%) | – | – | P28 (-7.4%) | P20 (-19.8%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | – | – | – | – | – | – | – | – | – | – | 168 | 168* | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 170 (4 Dec 165) | – | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | – | – | – | – | – | 202.5 | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | 248.5 | 248.5 | 200.5 | 200.5 | – | – | – | 248.5 | 248.5 | 248.5 | 244.67 | 248.5 | 248.5* | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | – | – | – | 161 (4 Dec 174.5) | – | – | 228.5 (4 Dec 242.5) | 217 (4 Dec 227) | 201.5 (4 Dec 206.5) | 190.67 (4 Dec 198.67) | – | – | 234.5 (4 Dec 247) |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.65 (17) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | 244.67 (4 Dec 242.67) | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **170** (3) | **248.5** (1) | **200.5** (1) | **200.5** (1) | **161** (1) | n/a (0) | n/a (0) | **238.5** (2) | **217** (3) | **225** (2) | **244.67** (3) | **168** (3) | **168** (3) | **234.5** (1) |
| **Band median (n)** | | | | | 170 (3) | 133.75 (4) | 150 (9) | 127.75 (10) | 139.75 (6) | 202 (3) | 206.5 (3) | 232 (6) | 208 (9) | 140.25 (8) | 167.33 (8) | 173 (8) | 167 (4) | 251.75 (2) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 7 Dec-15 Dec | 7 Dec-14 Dec | 7 Dec-13 Dec | 7 Dec-10 Dec | 7 Dec-11 Dec | 8 Dec-11 Dec | 9 Dec-12 Dec | 10 Dec-13 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 12 Dec-14 Dec | 12 Dec-15 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 15 Dec-20 Dec | 16 Dec-19 Dec | 14 Dec-21 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 247.5 | 247.5 | 247.5 | 247.5 | 297.5 | 347.5 | 347.5 | 347.5 | 347.5 | 347.5 | 335 | 300 (4 Dec 297.5) | 252.5 (4 Dec 247.5) | 347.5* | 209.38 | 210.71 | 222.5 | 235 | 228.75 | 235 | 235* | 235 | 228.75 | 235 | 247.5 | 235 | 235 | 235 | 227 | 236.67 | 212.86 (4 Dec 210.71) | 240 (4 Dec 235) | 271.67 (4 Dec 268.33) | 335 | 335 | 271.67 | 235 | 235 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | 365 | – | – | – | – | – | – | – | – | – | 316 | 340.33 | 330.25 | 352 | – | 327.67 | 291.67 | 291.67 | 310.2 | 316 | 258.71 | 352 | 346 | 346.67* | 383.33 | – | 352.67 | 346.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 223.33 | 219 (4 Dec 221.5) | 225 (4 Dec 227.33) | – | 203.67 (4 Dec 209.33) | 179.67 (4 Dec 182.33) | 185.33 (4 Dec 182.67) | – | – | – | – | – | 199.67 | – | – | – | 143.67 (4 Dec 145.67) |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.85 (20) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 210 | 210 | – | – | – | – | – | – | – | – | 225 | 220 |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 (earlier read) | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1035* | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1032.33 | 1035 | 1035 | 1035 | 879 | 879.29 | 1029.67 | 1032.33 | 1031 | 1032.33 | 1032.33 | 1032.33 | 1031 | 1032.33* | 1035 | 1032.33 | 1032.33 | 1032.33 | 1030.2 | 1032.33 | 879.29 | 1032.33 | 1032.33 | 1032.33* | 1032.33 | 878.78 | 1032.33 | 1032.33 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | – | – | – | – | – | – | – | – | – | – | 294 (4 Dec 297) | – | – | – | – | – | – | – | – | – | – | – | – | 323 (4 Dec 336.5) | 312.33 (4 Dec 325.33) | 291.33 (4 Dec 303) | 293.33 (4 Dec 305.67) | – | 300.67 | – | – | – | – | – | – | 282 | 282 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **288.67** | not bookable | not bookable | **313.5** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **254.33** | **244.2** | **262.67** | not bookable | **273.33** | **276** | **285.67** | **292** | not bookable | **240.67** | **234** |
| **Comp median (n)** | | | | | **247.5** (1) | **247.5** (1) | **247.5** (1) | **247.5** (1) | **297.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **350** (2) | **297** (2) | **252.5** (1) | **347.5** (1) | **209.38** (1) | **210.71** (1) | **222.5** (1) | **235** (1) | **228.75** (1) | **235** (1) | **275.5** (2) | **235** (3) | **228.75** (3) | **235** (3) | **285.25** (2) | **273.66** (4) | **235** (5) | **235** (5) | **268.6** (2) | **300.67** (3) | **235.78** (2) | **296** (2) | **308.84** (2) | **335** (3) | **359.16** (2) | **271.67** (1) | **258.5** (4) | **235** (5) |
| **Band median (n)** | | | | | 372.5 (3) | 247.5 (9) | 222.5 (13) | 254.5 (13) | 278.5 (13) | 328 (12) | 345.5 (8) | 314 (12) | 303.25 (12) | 306.5 (13) | 298.17 (16) | 297 (10) | 305.5 (7) | 315.25 (8) | 334.63 (6) | 333.43 (6) | 297.09 (4) | 235 (7) | 243.5 (7) | 256.5 (8) | 316 (5) | 340.33 (5) | 307 (7) | 338.84 (6) | 310.5 (5) | 304.34 (8) | 233.67 (19) | 235 (17) | 225.9 (12) | 236.67 (13) | 235.92 (12) | 330 (8) | 306.17 (8) | 288.67 (11) | 288.67 (13) | 271.67 (9) | 234.33 (20) | 213.83 (26) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | P0 (-17.5%) | – | – | P0 (-9.8%) | – | – | – | – | – | – | – | – | – | – | – | – | – | P60 (+8.2%) | P50 (-9.1%) | P33 (-12.6%) | – | P50 (-7.7%) | P50 (-10.6%) | P33 (-14.7%) | P0 (-18.7%) | – | P50 (-6.9%) | P40 (-0.4%) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | – | 190 | 170.5 (4 Dec 190) | 183 | – | – | – | – | – | – | 170.5 | – | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 160 | 135 | 135 | 135 | 147.5 | 160 | – | – | – | 135 | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | 167.5 | – | 167.5 | 167.5 | – | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | – | 181 | 181 | 181 | – | – | – | 181 | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (205) | Garden view/Lift/Paid parking off/Superhost | – | – | 122.5 | 149 | 175.5 | – | – | 140.5 | 140.5 (4 Dec 143) | 140.5 (4 Dec 145.5) | 131.67* (4 Dec 135) | 143 (4 Dec 145.5) | 145.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **163.75** (2) | **135** (1) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | **140.5** (1) | **160.75** (2) | **137.75** (2) | **131.67** (1) | **156.75** (2) | **145.5** (1) | n/a (0) |
| **Band median (n)** | | | | | 160 (3) | 135 (1) | 142 (9) | 149 (9) | 175.25 (8) | 160 (3) | n/a (0) | 175 (3) | 172 (7) | 166.5 (7) | 167.33 (5) | 166.5 (5) | 147.75 (2) | 241.25 (2) |

Data gaps:
- **Booking.com: NOT CHECKED** for every comp and for our listings (Airbnb public search pages only). P12 Booking.com / Vrbo availability for 15-27 Dec and January: NOT CHECKED.
- **P12 handback status: NOT VERIFIED.** Who reopened P12 on Airbnb (between 4 Dec 07:49Z and 5 Dec 07:05Z) is not visible in PriceLabs logs (no P12 entry after 3 Dec 18:14:56Z); Smoobu not called. Booking time of the 7-15 Dec sale on 4 Dec, and so which Smoobu prices applied, NOT VERIFIED (4 Dec 07:xx `prices.csv` used).
- **P12 sold-stay basis:** Booking.com room (VAT incl.) vs Airbnb all-in comp cards; whether cleaning was charged on either Booking.com stay is not in the record; comps' cleaning fees NOT CHECKED (the £12-19/n adjustment is an ESTIMATE). 7-15 Dec band n 4 and stored n 1: thin.
- **P12 strikethrough (~12.5%) on some December Airbnb cards:** source NOT VERIFIED. P12 card/room split (about 0.91 x room + about £145 cleaning) is inferred from two January cards: ESTIMATE.
- **Overnight engine moves** (P12 open nights +3% to +17%; P04 beyond Reyhan's -2 points; P04 20 Dec -21%, 4 Jan +21%): cause NOT VERIFIED (pricelabs agent).
- **1455's own calendar and bookings: NOT VERIFIED** (public pages only). 20 Dec-1 Jan closure unexplained.
- **Comp "asks" are not achieved rates.** Thin coverage: P04 20-23 Dec stored n 1 / band n 3; P04 6-9 Dec stored n 2 / band n 4; P12 18-27 Dec stored n 2-3; P01 18-20 Dec stored n 3.
- **P04 4-7 Jan band op median (170.17, n 12) is a sampling artefact**; 4-7 Jan positioning uses the stored median (n 5).
- **Card-to-room ratios** (P04 0.765 in December, ~0.90 in January, + £142 cleaning) are inferred from card totals; the P04 +15% card estimate depends on them.
- **As-sold all-in** = room + cleaning from Smoobu; Airbnb guest fee not added (host-only fee assumed, NOT VERIFIED).
- **Comps not returned on any stay today** (kept; inactivity NOT VERIFIED): P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413.
- P01 cleaning £149 carried, not re-read. P04 31 Dec-2 Jan and 25-27 Dec have no stored comp returned (n 0). February not priced.
- Comp cancellation policies, band-listing sleeps and current lift/view/parking: NOT CHECKED today (carried from 25 Oct-15 Nov listing reads).
- NL percentiles: horizon not stated, host-only-fee basis, 1-3BR (P04, P01) or 2-3BR (P12). Market bands, not like-for-like.
