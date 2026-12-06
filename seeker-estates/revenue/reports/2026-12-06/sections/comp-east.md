# Competitor positioning: EAST batch (D = 2026-12-06)

Batch: P01, P04, P07, P09, P12, P15.
- **P07** is blocked on purpose (policy `intentional_blocks`). Not analysed.
- **P15** has no listing of ours. Reference only.
- Handbacks (policy `handbacks`): P01 last night 20 Dec; P09 passed (26 Nov); **P12 last night 13 Dec in policy, still unconfirmed (a-p12-handback-0412)**. P12 is shown both ways: **handback-aware** (policy; nights after 13 Dec are not ours, nothing proposed for them) and **continuing** (Reyhan's 3 Dec set-up, which is still live).

**Method** (same as 26 Nov-5 Dec; scripts copied from scratchpad `east05/bin` to `east06/bin`; only dates, paths and the stay list changed)
- **Comp ids:** the same set as 5 Dec (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.** Not returned on any stay today, kept (inactivity NOT VERIFIED, the same four as on 4 and 5 Dec): P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413. P12 29297702 still shows a placeholder-like price (£1,032/n) and stays out of the medians.
- **Access:** public Airbnb search pages only. 118 wide searches with pagination, **0 failures** (07:05:11-07:33:24Z), then 712 comp/stay checks in a 0.3 km box: 16 hits, 0 errors. Box 2.5 km P04, 1.8 km P09, 1.3 km others. Search party 4 for 2BR, 3 for 1BR. Plus 10 P12 rechecks in a 0.15 km box around our listing (search party 2, 07:26:21-07:26:36Z). **Booking.com: NOT CHECKED** (not loaded; no bot-check bypass).
- **Price basis = what guests see:** Airbnb card total / nights, after discounts, with cleaning and Airbnb fees **included**, no separate taxes shown. Ours priced the same way. PriceLabs/Smoobu (`prices.csv` 6 Dec, PriceLabs = Smoobu on every night checked here) are **room only, cleaning excluded**. `prices.csv` starts 7 Dec, so the 6 Dec room price (146) comes from `get_neighbourhood_data` `final_price`. Booking.com reservation amounts (`reservations.csv`) are **room only, VAT included, cleaning not in the record**. Stays of 7+ nights include the 15% weekly discount (policy).
  - P04 card check (1657, cleaning £142): 20-23 Dec card **£544** vs room 162/163/200 -> 0.765 x 525 + £142 = £543.6; 13-16 Dec £486 vs 449 -> £485.5; 4-7 Jan £574 vs 174/170/136 -> 0.90 x 480 + £142 = £574. Same ratios as 1-5 Dec (inferred from card totals).
  - P12 card/room: December 0.93-0.95 (15-18 Dec £760 vs room £797), January 1.14-1.15 (11-14 Jan £699 vs £609). Split about 0.91 x room + about £145 cleaning (ESTIMATE, carried).
- **Stays (same dates for comps and us):** next Fri-Sun **11-13 Dec**; midweek **8-10 Dec** (Tue-Thu); 30 days out **5-7 Jan (new)**, plus trend 4-6, 3-5, 2-4, 1-3 Jan, 31 Dec-2 Jan, 18-20, 20-22, 23-25, 23-26, 24-26, 25-27, 26-28 Dec. P04: the same 30 extra stays as 5 Dec plus **21-23 Dec (new)**. P12: **15-18, 18-21, 21-24, 23-26 Dec and 11-14 Jan (asked)**, plus 14-17, 14-21, 15-20, 16-19, 19-22, 24-27 Dec, 28 Dec-6 Jan, 6-9 Jan (the 7-15 Dec stays are sold and were dropped). P01: 18-21 and 19-21 Dec.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius; ours and >£1,000/n excluded; P04's 1531... operator units count as one ("op").
- **"Supported"** = band median x 0.85-1.00 (the `quality_premium` range for P04/P12, -0.15 cap), converted to room with each stay's own card/room ratio (proportional; slightly conservative because cleaning is fixed). Approximate.
- **Data written:** `data/snapshots/2026-12-06/comps.csv` was already present at 07:3xZ (copied forward by another agent; 22,064 east rows identical in count to 5 Dec). Appended under `flock` on `.comps.csv.lock` **2,072 rows**: 879 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with blank price), 928 `east-refband` (`Pxx:band`), 265 `east-ours` (`Pxx:ours`: Airbnb all-in incl. 1455, PriceLabs room rows, 3 P04 AS SOLD rows, 2 P12 AS SOLD rows, 10 P12 RECHECK rows). File checked after the write: every row has 11 columns; no guest data.
- **PriceLabs (read-only, 8 calls, all 200):** `get_user_logs` listing (P12, P04, P01; 3-6 Dec); `get_listing_date_overrides` P04 and P12 (6 Dec-Feb); `get_neighbourhood_data` detail P12, P04, P01 (saved to scratchpad `east06/dl/nd_*_detail.json`); `get_customizations` P04; `get_listing_prices` P04 21-22 Dec with `reason=true`. **Process slip: the two `get_listing_date_overrides` calls went out in one message (in parallel), against the one-at-a-time rule. Both were read-only and returned 200. Every other call went out on its own.** Smoobu: not called (`prices.csv` / `reservations.csv` 6 Dec).

## What changed since 5 Dec (this batch)
**1. P12: Airbnb is still selling from 15 Dec (second day).** All 10 rechecks (07:26Z) return Airbnb 1414703602412646285 at 4.27 (15), bookable: **15-18 Dec £760 (struck from £868)**, **18-21 Dec £816**, **21-24 Dec £847 (from £970)**, **23-26 Dec £856 (from £980)**, 24-27 Dec £867 (from £994), 15-20 Dec £1,215 (from £1,402), 26-28 Dec £623, 6-9 Jan £720, **11-14 Jan £699**, 18-21 Jan £707. All £0-10 below 5 Dec. 14-17 and 14-21 Dec are not returned (14 Dec is booked). **No PriceLabs log for P12 after 3 Dec 18:14:56Z**, the overrides are unchanged and `reservations.csv` P12 is unchanged. So nothing re-blocked it and nothing confirms the handback. Who reopened it (4-5 Dec): NOT VERIFIED (Smoobu not called).
- P12 room prices -£1 to -£5 on 15-27 Dec (e.g. 21-25 Dec 308/304/312/312/311 -> 303/301/307/308/307), January within ±£3. That is engine drift; no log or override change.

**2. P04 21 Dec 201 -> 163 (-19%): engine, not Reyhan.** `get_listing_prices` reason for 21 Dec: seasonality -2% -> 197; **Occupancy Based Adjustment -15%** -> 168; DSO -3% -> **163**. The summary says: "Occupancy Based Adjustment is pushing prices down (-15%)". 22 Dec (16 days out) still gets **+5%** from the same rule (200). The P04 occupancy profile is "Aggressive" (`get_customizations`): within 0-15 days the factors run from -30% (10% occupancy) to 0% (100%); in the 16-30 day window, 50-70% occupancy gives 0%. On 6 Dec, 21 Dec moved into the 0-15 day window. The 20 Dec drop on 5 Dec followed the same pattern, and so does the common 21 Dec drop across the portfolio. The API also shows `user_price` 201 for 21 Dec against `price` 163. `prices.csv` (PriceLabs = Smoobu) and the Airbnb card (£544 = 0.765 x 525 + 142) both reflect **163**. Also **5 Jan 139 -> 170 (+22%)**: default-customisation 176 vs 147 on 5 Dec, cause NOT VERIFIED. Other P04 nights -£1 to -£3.
- **No new edits:** `get_user_logs` shows nothing on P12, P04 or P01 after **Reyhan's 5 Dec 00:08:45Z (6-26 Dec -3% min 3) and 00:08:55Z (2-31 Jan -4% min 3)**. `get_listing_date_overrides` confirms both (updated_at matches).

**3. Comps:** 199 of 250 like-for-like comp/stay prices within £1 of 5 Dec. Moves of £10 or more:
- **P04 1577633201778145138 raised every January stay by £22-56** (11-14 Jan 185.33 -> 223.33; 8-10 / 15-17 / 22-24 Jan 205 -> 250; 4-11 Jan 149.29 -> 205.57; 4-6 Jan 187 -> 236).
- P01: 1005647070760859698 4-6 Jan 230 -> 205; 1316210326145130709 23-26 Dec 368 -> 404.33; 1418178473526356202 8-10 Dec 398 -> 387.
- P15 1617544963466664181: 4-6 Jan 190 -> 170.5; 20-22 Dec 170.5 -> 154.
- No P12 comp moved by £10 or more.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 6 Dec)
These are market bands, not comps. "Ours" = PriceLabs room price (`prices.csv` 6 Dec) unless stated. Compsets: P12 NL 2-3BR (136); P04 NL 1-3BR (184); P01 NL 1-3BR (285). Basis "Host-only fee"; horizon not stated. Percentiles are interpolated from the stay-average P25/P50/P75/P90.

| Ref | 2BR summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 6 Dec) | Ours vs daily market (stay average) |
|---|---|---|---|
| P12 | 163/204/232/293 (122) | **57% / 30% vs 45% / 30%** (KPI pack, handback-aware: 100% / 45%) | **15-18 Dec £265.67 (170.3/209.3/260.7/315.0): P76**; **18-21 Dec £290.00: P78**; **21-24 Dec £303.67: P79**; **23-26 Dec £307.33: P78**; 15-20 Dec: P77; 24-27 Dec: P78; **11-14 Jan £203.00 (152.0/182.7/234.3/314.0): P60**; 6-9 Jan: P59. As sold: 7-15 Dec £189.03 P36; 28 Dec-6 Jan £205.90 P36 |
| P04 | 140/172/212/248 (91) | 63% / 32% vs 29% / 18% | **6-9 Dec £146.67: P44**; 7-10 Dec: P46; **13-15 Dec £150: P45**; 13-16 Dec: P44; **20-23 Dec £175.00: P57** (5 Dec P63); 21-24 Dec: P62; 21-23 Dec: P59; **January:** 4-7 Jan P59; 5-7 Jan P54; 8-10 Jan P34; 11-14 Jan P41; 15-17 Jan P41; 22-24 Jan P43; 25-28 Jan P42; 4-11 Jan P47 |
| P01 | 219/262/329/430 (145) | 100% / 100% vs 41% / 26% | 18-20 Dec (blocked) £259.5 (195.5/230.5/314.5/434.5): **P59**; 18-21 Dec £251.67: P56; 19-21 Dec £248.5: P55 |

## Priority 1: P12 Mile End
- **Quality:** `quality_premium(4.27, 4.855)` = **-0.15** (cap). Ours 4.27 from 15 reviews; stored median 4.855 from 25.5 reviews (gap about -10). **Supported: band median x 0.85-1.00.**
- **Booked next 30/60:** 57% / 30% vs market 45% / 30%. `recommend` = **raise +10% at 30 days** (median stored percentile P40 on the bookable stays), **hold at 60**. **Not adopted as a blanket move:** the stay-by-stay evidence splits. 15-19 Dec and January sit above the band; 18-22 Dec sits below it; Christmas sits at it.
- **Handback-aware view:** none of the asked nights (15 Dec onward) is ours; nothing proposed. For Corentin, the point is that Airbnb has now sold these nights publicly for two days. **Continuing view** below.

### Asked stays: price percentile vs like-for-like comps (Airbnb cards 6 Dec)
| Stay | Ours Airbnb all-in £/n (strike) (5 Dec) | Room PL = Smoobu | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room (vs today) | Market pctl (room) | Evidence |
|---|---|---|---|---|---|---|---|
| **15-18 Dec** | **253.33** (from 289.33) (254.33) | 263/261/273 | 235 (5), **+7.8%, P60** | 233.83 (18), **+8.3%, P67** | 208-245 (-22% to -8%) | P76 | **about -8%** |
| **18-21 Dec** | **272.00** (273.33) | 294/300/276 | 296 (2), **-8.1%, P50** | 335.34 (8), **-18.9%, P38** | 304-358 (+5% to +23%) | P78 | **about +5%** (20 Dec 276 still sits under 19 Dec 300) |
| **21-24 Dec** | **282.33** (from 323.33) (285.67) | 303/301/307 | 335 (3), **-15.7%, P33** | 288.67 (13), **-2.2%, P46** | 264-310 (-13% to +2%) | P79 | **hold** (Reyhan's +5% fits) |
| **23-26 Dec** | **285.33** (from 326.67) (288.67) | 307/308/307 | 350 (2), **-18.5%, P0** | 304.67 (17), **-6.3%, P41** | 279-328 (-9% to +7%) | P78 | **hold** |
| **11-14 Jan** | **233.00** (234.00) | 200/202/207 | 235 (5), **-0.9%, P40** | 213.83 (24), **+9.0%, P58** | 158-186 (-22% to -8%) | P60 | **about -8%** |
| 15-20 Dec (5 n) | 243.00 (from 280.40) | + 294/300 | 268.6 (2), -9.5%, P50 | 225.9 (12), +7.6%, P58 | 220-259 (-21% to -7%) | P77 | about -7% |
| 16-19 Dec | 261.33 | 261/273/294 | 297 (3), -12.0%, P33 | 228.83 (10), +14.2%, P70 | 205-242 (-26% to -12%) | | about -12% |
| 19-22 Dec | 274.33 | 300/276/303 | 308.84 (2), -11.2%, P50 | 310.84 (8), -11.7%, P25 | 282-332 (-4% to +13%) | | hold to +5% |
| 24-27 Dec | 289.00 (from 331.33) | 308/307/322 | 359.16 (2), -19.5%, P0 | 295.33 (15), -2.1%, P47 | 271-319 (-13% to +2%) | P78 | hold |
| 26-28 Dec | 311.50 | 322/328 | 347.5 (1), -10.4%, P0 | 317 (9), -1.7%, P33 | 281-331 (-13% to +2%) | | hold |
| 6-9 Jan | 240.00 | 210/208/215 | 258.5 (4), -7.2%, P50 | 233.17 (20), +2.9%, P60 | 174-205 (-17% to -3%) | P59 | about -3% |

- **Versus 5 Dec:** the same picture. Cards are £1-3/n lower, comps are unchanged (no move of £10 or more on any P12 comp). Stored medians thin out at Christmas (n 2-3) and are lifted by 1098554019818216597 (4.89, £346-365); the bands (n 13-17) are the better read there.
- The sold stays (unchanged, `reservations.csv` 6 Dec): Booking.com 7-15 Dec £189.03/n room (market P36; 7-13 Dec is inside the managed period, 14 Dec is not) and 28 Dec-6 Jan £205.90/n (P36). Both were sold about 20% under the comp band (5 Dec section). No new P12 sale.

## Priority 2: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews; stored comp median 4.83 from 28 (gap -16). **Supported: -15% to 0% vs band median.**
- **Booked next 30/60:** **63% / 32%** vs market 29% / 18%. `recommend` = **raise +10%** at both horizons (median stored-comp percentile P0).
- **Open nights** (`prices.csv` 6 Dec; `reservations.csv` unchanged): 6-9 Dec, 13-15 Dec (min 3 -> sold only as 13-16 Dec), 20-23 Dec, January from 4 Jan (min 3).

### Asked stays (Airbnb cards 6 Dec): price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (5 Dec) | Room PL = Smoobu (5 Dec) | Stored median (n), vs, pctl | Band op median (n), vs | Pctl in band | Supported room (vs today) | Market pctl |
|---|---|---|---|---|---|---|---|
| **6-9 Dec** (arrival today) | **not returned today** (5 Dec £161.33). ESTIMATE at 0.765 x room + £142/3: £159.53 | 146/148/148 (146/150/151) | 173.33 (1) -> ESTIMATE -8.0%, P0 | 235.83 (2) -> -32% | | n 1-2: too thin | P44 |
| **7-10 Dec** | **160.33** (162.00) | 148/148/146 (150/151/148) | 200.17 (2), **-19.9%, P0** | 222 (5), **-27.8%** | P20 | **173-204 (+18% to +38%)** | P46 |
| **13-15 Dec (2 n)** | not offered (min 3) | 151/149 (154/148) | 222 (3) | 226 (6) | | | P45 |
| **13-16 Dec** | **162.00** (163.00) | 151/149/149 (154/148/151) | 222 (3), **-27.0%, P0** | 226 (6), **-28.3%** | P0 | **177-209 (+19% to +40%)** | P44 |
| **20-23 Dec** | **181.33** (191.00) | 162/**163**/200 (162/201/200) | 222 (1), **-18.3%, P0** | 222 (3), **-18.3%** | P33 | **182-214 (+4% to +22%)** | **P57** (P63) |
| 20-24 Dec | 174.50 (182.00) | + 201 | 222 (1), -21.4% | 222 (3), -21.4% | P33 | 196-231 (+8% to +27%) | |
| 21-24 Dec | 191.33 (201.33) | 163/200/201 | 222 (1), -13.8% | 210.5 (4), -9.1% | P25 | 176-207 (-6% to +10%) | P62 |
| 21-23 Dec (new) | not offered (min 3) | 163/200 | 222 (1) | 199.5 (5) | | | P59 |
| **4-7 Jan** | **191.33** (183.00) | 174/**170**/136 (175/139/138) | 207 (5), **-7.6%, P40** | 155 (11) op artefact; raw 201.83 (14), -5.2% | P55 | on stored: 147-173 (-8% to +8%) | P59 |
| **5-7 Jan (new, 30 days out)** | not offered (min 3) | 170/136 | 207 (5) | 208.5 (8) | | | P54 |
| **11-14 Jan** | **170.33** (171.00) | 134/137/139 (135/138/139) | 223.33 (5), **-23.7%, P20** (5 Dec 199, -14.1%) | 199 (11), **-14.4%** | P36 | **136-160 (-1% to +17%)** | P41 |
| **25-28 Jan** | **172.00** (171.67) | 139/137/139 | 199 (7), **-13.6%, P29** | 194 (13), **-11.3%** | P46 | 133-156 (-4% to +13%) | P42 |
| 4-11 Jan (7 n, weekly 15% in) | 126.86 (£888 from £1,051) (124.29) | 174/170/136/133/132/132/133 | 189.43 (5), -33.0%, P20 | 144.71 (13), -12.3% | P23 | 140-165 (-3% to +14%) | P47 |
| 8-10 / 15-17 / 22-24 Jan (2 n) | not offered (min 3) | 132/132; 141/142; 143/148 | 217 (5); 225 (3); 225 (3) | 187.5 (8); 199 (9); 199.25 (10) | | | P34 / P41 / P43 |

**Supported moves (evidence, 6 Dec):**
- **7-10 Dec: about +18%** (yesterday +15%). The card is down another 1% and sits -20% vs stored (n 2) and -28% vs band (n 5). 6-9 Dec arrives today and 1657 was not returned for it: nothing to move.
- **13-15 Dec (sold as 13-16 Dec): about +19%** (yesterday +10-12%). The stored median rose to 222 (n 3) as 985683261536682900 (£270) came back. Ours is -27% vs stored and -28% vs band. Market P44.
- **20-23 Dec: restore 21 Dec (163 -> about 200, about +7% on the stay; supported +4% to +22%).** The 21 Dec drop is the 0-15 day occupancy rule (-15%), not demand. The card fell 5.1% (£573 -> £544) while the comps stayed flat (222, n 1-3, thin). 20 Dec (162) is still under the band the same way.
- **January: about +4% on 8-31 Jan, i.e. take Reyhan's -4% back to 0.** On 11-14, 25-28 and 4-11 Jan ours is -8% to -33% vs stored (n 5-7) and -11% to -14% vs band (n 11-13). The comps rose overnight (1577633201778145138 +£22-56 on every January stay), so the evidence moved up from yesterday's "hold at -2%". Market P41-P47. **4-7 Jan: hold** (5 Jan jumped +22% on its own; -7.6% vs stored n 5 is inside the supported range).
- `recommend` +10% (P0 stored) **is adopted for 7-16 Dec (+18-19%) and the 21 Dec night**; the January step is smaller.
- **Reyhan's 5 Dec 00:08Z DSOs (6-26 Dec -1% -> -3%; 2-31 Jan -2% -> -4%) are still live and still go against the comp evidence on every open stay. For Corentin: confirm or revert** (Corentin's direction: cut PriceLabs discounts). Comp evidence supports **revert**: December +18-19% is supported and January about +4%.

### As sold vs comps (`reservations.csv` 6 Dec, unchanged)
| Stay | As sold (Airbnb, on 1657) | All-in £/n | Room £/n | Stored asks today (n), vs | Band op (n), vs | Market (room) |
|---|---|---|---|---|---|---|
| 10-13 Dec (3 n) | £378.67 room + £142 cleaning (made 27 Nov) | 173.56 | 126.22 | 196.67 (1), -11.8% | n/a (0) | below P25 (127.3) |
| 16-20 Dec (4 n) | £437.58 + £142 (made 30 Nov) | 144.90 | 109.40 | 246 (2), -41.1% | 229.75 (4), -36.9% | below P25 (134.0) |
| 24-27 Dec (3 n) | £345.01 + £142 (made 29 Nov) | 162.34 | 115.00 | 268.33 (1), -39.5% | 243.33 (3), -33.3% | below P25 (142.3) |

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 6 Dec (07:10-07:20Z) | Our nights (1657; `reservations.csv` 6 Dec) |
|---|---|---|---|
| **10-13 Dec** | **£601** (200.33) | **bookable** | **BOOKED (Airbnb, made 27 Nov)**; 1657 closed |
| **11-14 Dec** | **£597** from £681 (199.00) | **bookable** | 11-12 Dec booked; 13 Dec open |
| 10-12 / 10-14 Dec | £438 / £754 | bookable | booked nights |
| **16-20 Dec** | **£764** from £877 (191.00) | **bookable** | **BOOKED (Airbnb, made 30 Nov)**; 1657 closed |
| 16-19 / 17-20 / 15-19 / 14-17 / **18-20 Dec** | £595 / £608 / £748 / £578 / **£451** | bookable | booked nights |
| **2-4 Jan** | **£452** (226.00; 5 Dec £479) | **bookable** | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)**; 1657 closed |
| **3-5 Jan** | **£446** (223.00; 5 Dec £473) | **bookable** | **3 Jan BOOKED**; 4 Jan open |
| 6-9 / 7-10 / 13-15 / 13-16 Dec | £642 / £585 / £422 / £575 | bookable | open; 1657 sells 7-10 at £481, 13-16 at £486 |
| any stay with a night from 20 Dec to 1 Jan | n/a | **not returned (twelfth day)** | 20-23 Dec open on 1657 (£544) |
| **January: 4-7 / 5-7 / 8-10 / 11-14 / 15-17 / 22-24 / 25-28 Jan; 4-11 Jan** | £640 / £466 / £451 / £623 / £453 / £459 / £618; £1,185 from £1,303 | **bookable** (unchanged except 2-5 Jan) | all open on 1657 (£574 / min 3 / min 3 / £511 / min 3 / min 3 / £516; £888) |

- **Is 1455 still selling the booked Dec / Jan nights? Yes (day 37).** 10-13 Dec £601, 11-14 Dec £597, 16-20 Dec £764 and 18-20 Dec £451 are unchanged; 2-4 Jan £452 and 3-5 Jan £446 are about £27 lower than 5 Dec. Nights that need closing on 1455: **10-12 Dec, 16-19 Dec, 2-3 Jan**.
- **January: all open and bookable on 1455**; a booking there would not reach Smoobu.
- **Price position:** `quality_premium(4.69, 4.83)` = **-0.056**, so the evidence supports **about -6% vs comp median**. 1455 sits at -3% to -14% on December stays (7-10 Dec 195 vs 200.17 stored, -2.6%; 13-16 Dec 191.67 vs 222, -13.7%) and -7% / +4% in January (11-14 Jan 207.67 vs 223.33; 25-28 Jan 206 vs 199). That is about where its quality puts it. Against 1657 it asks 12-22% more on shared stays (7-10 Dec £585 vs £481, +21.6%; 13-16 Dec £575 vs £486, +18.3%; 4-7 Jan £640 vs £574, +11.5%; 11-14 Jan £623 vs £511, +21.9%; 25-28 Jan £618 vs £516, +19.8%). **The action on 1455 is closing nights, not price.**

## Priority 3: P01 Bowsprit Point 18-20 Dec (blocked, before the 20 Dec handback)
- **Still `Blocked`** (`prices.csv` 6 Dec): room 18/19/20 Dec **258/261/236** (5 Dec 267/264/241), min 3. Not returned on Airbnb. No P01 log entry since 3 Dec.
- Comps today: 18-20 Dec stored **£350** (n 3: 315.5 / 350 / 528; 5 Dec £345), band £404.25 (n 6); 18-21 Dec stored **£328.33** (n 7; 5 Dec £325), band £330.83 (n 12); 19-21 Dec stored £335 (n 3), band £335 (n 5).
- **If reopened** at today's room + £149 cleaning (carried), before any Airbnb guest fee: 18-20 Dec **£334.00/n (-4.6% vs stored, P33)**; 18-21 Dec £301.33/n (-8.2%, P43); 19-21 Dec £323.00/n (-3.6%, P33). Market P59 / P56 / P55.
- **Supported: about -2% vs comp median** (`quality_premium(4.75, 4.81)` = -0.024, on 4 reviews). On reopening, room could take about **+3.5% (18-20 Dec)**, +8% (18-21 Dec), +2% (19-21 Dec).
- **For Corentin (carried):** £519 of room nights on 18-19 Dec (£755 incl. 20 Dec) stay blocked; policy says to maximise revenue normally before the date.

## Priority 4: P09 Torrent Lodge
- Handback passed (26 Nov). Trend only: 18-20 Dec stored £168 (n 3), band £170 (n 6); 23-26 Dec stored £244.67 (n 3); 24-26 Dec stored £215.5 (n 3); 11-13 Dec stored £170 (n 3). `quality_premium(5.0, 4.535)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (18-20 Dec blocked) | stored 328-350 (n 3-7) on 18-21 Dec | n/a (reopened: P33-P43, -4% to -8% vs stored) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 41%/26% | raise-signal | **-2% vs median**; reopen, room +2% to +8% |
| P04 (synced 1657...) | 7-10 Dec 160.33; 13-16 Dec 162.00; 20-23 Dec 181.33; 21-24 Dec 191.33; 4-7 Jan 191.33; 11-14 Jan 170.33; 25-28 Jan 172.00; 4-11 Jan 126.86. As sold 144.90 / 162.34 / 173.56 | stored 189-268 (n 1-7); band op 145-243 (n 3-13) | P0 vs stored in December; P20-P40 January | 4.33 vs 4.83 | 12 vs 28 (-16) | -0.15 | 63%/32% vs 29%/18% | raise +10% (both) | **-15% to 0% vs band: 7-10 Dec about +18%, 13-15 Dec about +19%, 21 Dec night restore (~+7% on 20-23 Dec); January about +4% (Reyhan's -4% back to 0), 4-7 Jan hold** |
| P04 unsynced 1455... | 187-233 on 6 Dec-28 Jan, **incl. booked 10-13 Dec 200.33, 16-20 Dec 191, 2-4 Jan 226, 3-5 Jan 223** | | -14% to +4% vs stored | 4.69 | 26 | -0.056 | | | **about -6% vs median (where it sits); close 10-12 Dec, 16-19 Dec, 2-3 Jan now**; January open: map, close or unlist |
| P09 | handback passed | 168-245 (n 1-3) | n/a | 5.0 vs 4.535 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 43%/27% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable from 15 Dec**: 15-18 Dec 253.33; 18-21 Dec 272.00; 21-24 Dec 282.33; 23-26 Dec 285.33; 11-14 Jan 233.00. Sold Booking.com 7-15 Dec 189.03 room; 28 Dec-6 Jan 205.90 room | band 213.83-335.34 (n 8-24); stored 235-359.16 (n 2-5) | stored P0-P60; band P38-P67 | 4.27 vs 4.855 | 15 vs 25.5 (-10) | -0.15 | **57%/30% vs 45%/30%** | raise +10% (30 d) / hold (60 d): **not adopted as a blanket move** | **Handback-aware: nothing after 13 Dec is ours. Continuing: 15-18 Dec about -8%, 18-21 Dec about +5%, 21-27 Dec hold, 11-14 Jan about -8%** |
| P15 | no listing of ours | reference (8-10 Dec, 11-13 Dec, 5-7 Jan in tables) | n/a | n/a vs 4.84 | n/a | n/a | n/a | n/a | reference only |
| P07 | blocked on purpose (policy); not analysed | | | | | | | | |

## Plan items in this batch (status 6 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | **Still unconfirmed.** No PriceLabs change since 3 Dec 18:14:56Z; no new reservation. **Airbnb is still selling P12 from 15 Dec (all 10 rechecks bookable, second day).** For Corentin: confirm handback or continuing and update `policy.json handbacks.P12`. If the handback holds, the Airbnb and Booking.com calendars from 14 Dec need closing. |
| **t-p04-doublebook** | **Not fixed (day 37).** 1455 still sells booked 10-13 Dec (£601), 11-14 Dec (£597), 16-20 Dec (£764), 18-20 Dec (£451), 2-4 Jan (£452), 3-5 Jan (£446). Closed 20 Dec-1 Jan (twelfth day). Open across January. |
| a-reyhan-2011 / P04 DSOs | **No new edits since 5 Dec 00:08:55Z.** The 6-26 Dec -3% and January -4% are live. **Confirm or revert** for Corentin; the comp evidence supports revert. |
| P04 21 Dec cut | **Engine: occupancy-based -15% on entering 0-15 days (reason API).** The stay is -18% vs comps (n 1-3): restore. |
| a-p04-dec-1611 | Further under: 7-10 Dec -28% vs band, 13-16 Dec -28%; +18-19% supported. |
| P04 January | Comps up overnight; about +4% supported (undo the -4% DSO); 4-7 Jan hold. |
| t-p01-1820block | **Not fixed** (still `Blocked`). For Corentin. |
| P04 comp set | 7 of 7 live (all returned on at least one stay). |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-06 07:05:11-07:33:24Z. "5 Dec x" = same comp and stay on 5 Dec, shown where it differs by more than £1; `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable); "(earlier read)" = km from an earlier day. Band median = op-collapsed band as computed (P04 4-7 Jan op 155 is a sampling artefact, raw 201.83 (n 14); P12 bands exclude 29297702 only when above £1,000/n). Full source for every row: `data/snapshots/2026-12-06/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators are from listing-page reads 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | 205 (5 Dec 230) | – | – | – | – | – | – | – | – | – | – | – | 253.33 | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 379 (5 Dec 374) | – | 254 | 244 | 307 (5 Dec 304) | 402 (5 Dec 399) | 512 | 717 | 422* (5 Dec 419) | 404 | 449 (5 Dec 452) | 465.67 (5 Dec 467.67) | 337 | 350 (5 Dec 345) | 550 (5 Dec 544) | 328.33 (5 Dec 325) | 335 |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (173) | none listed | – | – | – | – | – | – | – | – | – | – | – | – | 213 | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.85 (59) | Lift | – | – | – | – | – | – | – | – | – | – | – | 404.33 (5 Dec 368) | – | – | – | 340.33 (5 Dec 344) | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | 382.67 | – | – | – | 382.67 | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | 387 (5 Dec 398) | 417 | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | – | – | 212 | 212 | 212 | – | – | – | – | – | 304.5 | – | 312 | 315.5 | – | 314.33 | 314 |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | – | – | 345 | 345 | 345 | – | – | – | – | – | 335 | – | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | – | 349 | – | – | – | – | – | – | – | – | – | 552 | 533 | 528 | – | 524 (5 Dec 519.67) | 534 (5 Dec 527) |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.91 (54) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | 283 | – | – | – | 281 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **379** (1) | **368** (2) | **299.5** (4) | **228** (4) | **307** (3) | **402** (1) | **512** (1) | **717** (1) | **422** (1) | **404** (1) | **335** (3) | **404.33** (5) | **324.5** (4) | **350** (3) | **550** (1) | **328.33** (7) | **335** (3) |
| **Band median (n)** | | | | | 379 (3) | 273 (10) | 236.25 (24) | 236.25 (22) | 237.25 (20) | 262.25 (12) | 354.25 (8) | 553.5 (2) | 346.75 (2) | 341.25 (4) | 304.5 (7) | 376.34 (14) | 324.5 (8) | 404.25 (6) | 390 (3) | 330.83 (12) | 335 (5) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 6 Dec-9 Dec | 6 Dec-10 Dec | 7 Dec-10 Dec | 7 Dec-9 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 21 Dec-23 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 8 Jan-10 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 268.33 | – | – | 236 | – | – | 236 | – |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | 270 | – | 225 | 225 | 225 | 225 | 225 | – | – | – | – | – | – | 270 | – | – | – | – | – | – | – | – | 270 | 270 | 270 | 270 | 270 | 270 | 270 | 270 | 270 | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 225 | 202.57 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 5.0 (28) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 133 (5 Dec 134.33) | – | – | – | – | 141.33 (5 Dec 145.33) | 115.14 (5 Dec 116.57) |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | – | 225 | 236 (5 Dec 187) | 236 (5 Dec 196) | 237.5 (5 Dec 215) | 250 (5 Dec 225) | – | – | – | – | – | – | – | 225 | – | – | – | – | – | – | – | – | – | – | 205 (5 Dec 209) | 203.33 (5 Dec 207.33) | – | – | – | – | – | – | – | – | – | – | 230.67 (5 Dec 185.33) | 250* (5 Dec 205) | 223.33 (5 Dec 185.33) | 250 (5 Dec 205) | 250 (5 Dec 205) | 223.33 (5 Dec 185.33) | 205.57 (5 Dec 149.29) |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | 222 | 207 | 207 | 207 | – | – | – | – | – | 228 | – | 222 | 222 | – | – | – | 222 | 222 | – | – | – | – | 222 | 222 | 222 | 222* | 222 | 222 | 222* | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199 | 199 | 189.43 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.83 (29) | Parking (in name) | – | – | 177 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 187 | 168 | – | – | 168 | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | 219 (5 Dec 221) | 200 (5 Dec 202) | 202 | 202 | 212 | 222 | – | – | – | – | – | – | – | – | – | 173.33 (5 Dec 180.33) | 167.5 (5 Dec 173.25) | 178.33 (5 Dec 185.33) | 192.5 (5 Dec 202) | 196.67 (5 Dec 198) | 210.5 | 189 | 201.33 (5 Dec 202.67) | 216 | 199.33 | 216 | 199.33 | – | – | – | – | – | – | – | – | – | – | 185.33 | 217 | – | – | – | 185.33 | 155 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **160.33** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **162** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **181.33** | **174.5** | **191.33** | not bookable | not bookable | **191.33** | not bookable | **170.33** | not bookable | not bookable | **172** | **126.86** |
| 1455876748739910219 (unsynced, ours) | | | | | **222.5** | **214** | **233** | **233** | **223** | **226** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **214** | **203.25** | **195** | **215.5** | **200.33** | **219** | **188.5** | **199** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **213.33** | **225.5** | **207.67** | **226.5** | **229.5** | **206** | **169.29** |
| **Comp median (n)** | | | | | **244.5** (2) | **211** (2) | **207** (5) | **216** (4) | **218.5** (4) | **225** (3) | **237.5** (2) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **246** (2) | **225** (1) | **173.33** (1) | **167.5** (1) | **200.17** (2) | **207.25** (2) | **196.67** (1) | **210.5** (1) | **189** (1) | **235.67** (2) | **222** (3) | **222** (3) | **219** (4) | **212.67** (4) | **246** (2) | **246** (2) | **246** (2) | **246** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **268.33** (1) | **207** (5) | **217** (5) | **223.33** (5) | **225** (3) | **225** (3) | **199** (7) | **189.43** (5) |
| **Band median (n)** | | | | | 270 (1) | 226 (4) | 208.5 (8) | 208.5 (8) | 207 (7) | 211.25 (8) | 224 (5) | n/a (0) | 184.5 (1) | 180.5 (3) | 228 (3) | 202.67 (2) | 222 (3) | 222 (3) | 225 (1) | 235.83 (2) | 233.75 (2) | 222 (5) | 222 (5) | n/a (0) | 202 (2) | n/a (0) | 270 (1) | 226 (6) | 226 (6) | 216 (8) | 203.33 (7) | 190 (7) | 229.75 (4) | 215.83 (4) | 231 (4) | 222 (3) | 222 (3) | 222 (3) | 210.5 (4) | 199.5 (5) | 243.33 (3) | 155 (11) | 187.5 (8) | 199 (11) | 199 (9) | 199.25 (10) | 194 (13) | 144.71 (13) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-19.9%) | – | – | – | – | – | – | P0 (-27.0%) | – | – | – | – | – | – | – | P0 (-18.3%) | P0 (-21.4%) | P0 (-13.8%) | – | – | P40 (-7.6%) | – | P20 (-23.7%) | – | – | P28 (-13.6%) | P20 (-33.0%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | – | – | – | – | – | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 170 | – | – | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | – | – | – | – | – | – | 200 (5 Dec 202.5) | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | 248.5 | – | 200.5 | 200.5 | 200.5 | – | – | – | 248.5 | 248.5 | 248.5 | 244.67 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | – | – | – | – | 162 | – | – | 227 (5 Dec 228.5) | 215.5 (5 Dec 217) | 200.5 | 189.67 | – | – | 233 (5 Dec 234.5) |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.65 (17) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – | 244.67 | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **170** (3) | n/a (0) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **162** (1) | n/a (0) | n/a (0) | **237.75** (2) | **215.5** (3) | **224.5** (2) | **244.67** (3) | **168** (3) | **168** (3) | **233** (1) |
| **Band median (n)** | | | | | 185 (4) | 132.5 (1) | 135.5 (12) | 127.75 (10) | 105.5 (9) | 156 (6) | 181.5 (4) | 206.5 (3) | 231.25 (6) | 204 (8) | 138.75 (8) | 189.67 (7) | 181.5 (8) | 170 (6) | 233 (3) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 15 Dec-20 Dec | 16 Dec-19 Dec | 14 Dec-21 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 247.5 | 247.5 | 247.5 | 247.5 | 247.5 | 297.5 | 347.5 | 347.5 | 347.5 | 347.5 | 347.5* | 335 | 300 | 252.5 | 347.5 | 235 | 235 | 227 | 236.67* | 212.86 | 240 | 271.67 | 335 | 335 | 271.67 | 235 | 235 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | 365 | – | – | – | 291.67 | 291.67 | 310.2 | 316* | 258.71 | 352 | 346 | 346.67 | 383.33 | – | 352.67 | 346.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 179.67 | 183.33 (5 Dec 185.33) | – | – | – | – | – | 199.33 | – | – | – | 142 (5 Dec 143.67) |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.85 (20) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 210 | 210 | – | – | – | – | – | – | – | – | 225 | 220 |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 (earlier read) | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1035* | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1032.33 | 1035 | 1035 | 1035 | 1032.33 | 1032.33 | 1030.2 | 1032.33 | 879.29 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 878.78 | 1032.33 | 1032.33 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | 288 (5 Dec 294) | – | – | 286 (5 Dec 291.33) | 288.67 (5 Dec 293.33) | – | 297 (5 Dec 300.67) | – | – | – | – | – | – | 282 | 282 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **285.33** | not bookable | not bookable | **311.5** | not bookable | **253.33** | **243** | **261.33** | not bookable | **272** | **274.33** | **282.33** | **289** | not bookable | **240** | **233** |
| **Comp median (n)** | | | | | **247.5** (1) | **247.5** (1) | **247.5** (1) | **247.5** (1) | **247.5** (1) | **297.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **350** (2) | **294** (2) | **252.5** (1) | **347.5** (1) | **235** (5) | **235** (5) | **268.6** (2) | **297** (3) | **235.78** (2) | **296** (2) | **308.84** (2) | **335** (3) | **359.16** (2) | **271.67** (1) | **258.5** (4) | **235** (5) |
| **Band median (n)** | | | | | 372.5 (3) | 250.5 (8) | 223.75 (14) | 223.75 (14) | 257 (14) | 284.25 (14) | 319 (13) | 347.5 (9) | 314.25 (10) | 312 (14) | 300.5 (11) | 304.67 (17) | 303 (10) | 304 (7) | 317 (9) | 233.67 (19) | 233.83 (18) | 225.9 (12) | 228.83 (10) | 235.92 (12) | 335.34 (8) | 310.84 (8) | 288.67 (13) | 295.33 (15) | 277.12 (10) | 233.17 (20) | 213.83 (24) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | P0 (-18.5%) | – | – | P0 (-10.4%) | – | P60 (+7.8%) | P50 (-9.5%) | P33 (-12.0%) | – | P50 (-8.1%) | P50 (-11.2%) | P33 (-15.7%) | P0 (-19.5%) | – | P50 (-7.2%) | P40 (-0.9%) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | – | 190 | 170.5 (5 Dec 190) | 170.5 | 183 | – | – | – | – | – | – | 154 (5 Dec 170.5) | – | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 160 | 135 | 135 | 135 | 135* | 147.5 | 160 | – | – | – | 135 | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | 167.5 | – | 167.5 | 167.5 | 167.5* | – | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | – | 181 | 181 | 181* | 181 | – | – | – | 181 | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (205) | Garden view/Lift/Paid parking off/Superhost | – | – | 122.5 | 122.5 | 149 | 175.5 | – | – | 140.5 | 140.5 | 140.5* | 131.67 | 143 | 145.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **163.75** (2) | **135** (1) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | **140.5** (1) | **160.75** (2) | **137.75** (2) | **131.67** (1) | **148.5** (2) | **145.5** (1) | n/a (0) |
| **Band median (n)** | | | | | 160 (3) | 135 (1) | 142 (9) | 138.5 (10) | 146.5 (6) | 175.25 (8) | 160 (3) | n/a (0) | 175 (3) | 172 (7) | 167 (5) | 166.67 (6) | 154 (5) | 147.75 (2) | 241.25 (2) |

Data gaps:
- **Booking.com: NOT CHECKED** for every comp and for our listings (Airbnb public search pages only). P12 Booking.com / Vrbo availability for 15-27 Dec and January: NOT CHECKED.
- **P12 handback status: NOT VERIFIED.** Who reopened P12 on Airbnb (between 4 Dec 07:49Z and 5 Dec 07:05Z) does not appear in the PriceLabs logs (no P12 entry after 3 Dec 18:14:56Z). Smoobu was not called.
- **P12 strikethrough (~12.5%) on some December Airbnb cards:** source NOT VERIFIED. The P12 card/room split (about 0.91 x room + about £145 cleaning) is an ESTIMATE.
- **P04 5 Jan +22% (139 -> 170):** cause NOT VERIFIED (reason API not pulled for it). For 21 Dec the API shows `user_price` 201 against `price` 163; `prices.csv` and the Airbnb card both reflect 163.
- **P04 6-9 Dec:** 1657 was not returned for an arrival today (same-day cut-off or advance-notice setting: NOT VERIFIED). The 6 Dec room price is taken from `get_neighbourhood_data` (`prices.csv` starts 7 Dec); the 6-9 Dec card is an ESTIMATE; comps n 1-2.
- **1455's own calendar and bookings: NOT VERIFIED** (public pages only). The 20 Dec-1 Jan closure is unexplained.
- **Comp "asks" are not achieved rates.** Thin coverage: P04 20-24 Dec stored n 1 / band n 3-5; P04 6-10 Dec stored n 1-2; P12 18-27 Dec stored n 2-3; P01 18-20 Dec stored n 3.
- **The P04 4-7 Jan band op median (155, n 11) is a sampling artefact**; 4-7 Jan positioning uses the stored median (n 5).
- **Card-to-room ratios** (P04 0.765 in December, ~0.90 in January, + £142 cleaning) are inferred from card totals. The "supported room" ranges use proportional conversion, which is slightly conservative.
- **As-sold all-in** = room + cleaning from Smoobu; the Airbnb guest fee is not added (host-only fee assumed, NOT VERIFIED).
- **Comps not returned on any stay today** (kept; inactivity NOT VERIFIED): P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413.
- P01 cleaning £149 is carried, not re-read. P04 31 Dec-2 Jan, 24-26, 25-27 and 23-26 Dec have no stored comp returned (n 0). February not priced.
- Comp cancellation policies, band-listing sleeps and current lift/view/parking: NOT CHECKED today (carried from listing reads 25 Oct-15 Nov).
- NL percentiles: horizon not stated, host-only-fee basis, 1-3BR (P04, P01) or 2-3BR (P12). These are market bands, not like-for-like.
- Process: the two `get_listing_date_overrides` calls (P04, P12) went out in parallel, against the one-at-a-time rule. Both were read-only and returned 200.
