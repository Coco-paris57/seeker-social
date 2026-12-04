# Competitor positioning: EAST batch (D = 2026-12-04)

Batch: P01, P04, P07, P09, P12, P15.
- **P07** is blocked on purpose (policy `intentional_blocks`). Not analysed.
- **P15** has no listing of ours. Reference only.
- Handbacks (policy `handbacks`): P01 last night 20 Dec; P09 passed (26 Nov); **P12 last night 13 Dec in policy, but P12 now looks reopened** (below). P12 is shown in two views: handback-aware (policy, nights after 13 Dec are not ours) and continuing (Reyhan's 3 Dec set-up). Corentin to confirm and update policy.

**Method** (same as 26 Nov-3 Dec; scripts copied from scratchpad `east03/bin` to `east04/bin`; only dates, paths and the stay list changed)
- **Comp ids:** the same set as 3 Dec (P01 11, P04 7, P09 6, P12 7, P15 7). **No comp replaced.** Not returned on any stay today, kept (inactivity NOT VERIFIED): P01 852256049507701872; P12 53017356 (returned yesterday on 3-4 Dec only); P15 1371771992549776701, 1528442618668335413. **P12 1670196516322802487 is back** (first time in 11 days; now 4.85 (20)). P12 29297702 still shows a placeholder-like price (£879-1,032/n) and stays out of the medians.
- **Access:** public Airbnb search pages only. 116 wide searches with pagination, 0 failures (07:21:55-07:45:56Z), then 690 comp/stay checks in a 0.3 km box (to 07:48:39Z): 8 hits, 0 errors. Box 2.5 km P04, 1.8 km P09, 1.3 km others. Search party 4 for 2BR, 3 for 1BR. Plus 8 P12 rechecks in a 0.15 km box around our listing (search party 2, 07:49:13-07:49:25Z). **Booking.com: NOT CHECKED.**
- **Price basis = what guests see:** Airbnb card total / nights, after discounts, cleaning and Airbnb fees **included**, no separate taxes shown. Ours priced the same way. PriceLabs/Smoobu (`prices.csv` 4 Dec) are **room only, cleaning excluded**. 7+ night stays include the 15% weekly discount (policy).
  - Card check (P04 1657, cleaning £142): 6-9 Dec card **£510** vs room 159/160/161 -> 0.765 x room + £142 = £509.2; 4-7 Jan **£528** vs room 145/141/142 -> 0.90 x room + £142 = £527.2. Same ratios as 1-3 Dec (inferred from card totals).
  - P12 card check: 3-night 7-14 Dec cards = **1.00 x Smoobu room** (7-10 Dec £727 vs Smoobu 238/235/244 = £717; 10-13 Dec £798 vs £800; 11-14 Dec £796 vs £794); 7-14 Dec (7 n) = 0.919 x Smoobu. Where our Airbnb card is not available (14 Dec on), "est. card" = Smoobu room x 1.00 (x 0.919 for 7+ n). **ESTIMATE.**
- **Stays (same dates for comps and us):** next Fri-Sun **11-13 Dec**; midweek **8-10 Dec** (Tue-Thu); 30 days out **3-5 Jan** (new) plus trend 2-4, 1-3 Jan, 31 Dec-2 Jan, 18-20, 20-22, 23-25, **23-26 (new, Christmas)**, 24-26, 25-27, 26-28 Dec. P04: 30 extra stays (every open December run, the 1455 checks, January). P12: 7-14 Dec run (10 stays) plus **12-15, 14-17, 15-18, 14-21, 18-21, 19-22, 21-24, 24-27 Dec, 28 Dec-6 Jan (the sold stay), 6-9 and 11-14 Jan**. P01: 18-21 and 19-21 Dec.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius; ours and >£1,000/n excluded; P04's 1531... operator units count as one ("op"). P12 7-14 Dec and 28 Dec-6 Jan bands also contain two placeholder-like listings (£879-910/n); the P12 tables below quote those bands **cleaned** (<£800/n).
- **"Supported"** = band median x 0.85-1.00 (the `quality_premium` range for P04/P12, -0.15 cap), converted to room with each stay's own all-in/room ratio. Approximate.
- **Data written:** `data/snapshots/2026-12-04/comps.csv` was absent at 07:22Z; copied forward from 3 Dec under `flock` on `.comps.csv.lock` (byte-identical, `filecmp`). Then appended under the same lock **2,002 rows**: 859 `comp-east` (every stored comp x stay; NOT RETURNED rows kept with blank price), 884 `east-refband` (`Pxx:band`), 259 `east-ours` (`Pxx:ours`: Airbnb all-in incl. 1455, PriceLabs room rows, 3 P04 AS SOLD rows, **1 P12 AS SOLD row (Booking.com 28 Dec-6 Jan)**, 8 P12 RECHECK rows). All rows 11 columns, no guest data.
- **PriceLabs (read-only, strictly one call at a time, 5 calls, all 200):** `get_user_logs` listing (P01, P04, P09, P12; 2-4 Dec); `get_listing_date_overrides` P12 (4 Dec-28 Feb); `get_neighbourhood_data` detail P12, P04, P01 (saved to scratchpad `east04/dl/nd_*_detail.json`). P04 overrides not re-read (no P04 log entry after 2 Dec 19:12Z). **Smoobu: not called** (`prices.csv` / `reservations.csv` 4 Dec).

## What changed since 3 Dec (this batch)
**1. CRITICAL - P12 is set up to sell again from 14 Dec, but Airbnb does not sell it.**
- `get_user_logs` (Reyhan, 3 Dec): **17:56:05Z** 7-20 Dec overrides replaced by min-stay-only (min 3; this **removed the -3% on 7-11 Dec and the +3% on 12 Dec**, and moved 13 Dec min 2 -> 3); 17:56:27Z 27 Dec min 7; 17:56:32Z 28 Dec-1 Jan min 5; **17:56:36Z 2 Jan-28 Feb -2%**; 18:14:29Z **21-25 Dec +5% min 3**; 18:14:37Z **26-27 Dec +5% min 2**; **18:14:56Z base 284 -> 299** (source `reviewPrices`). Overrides confirmed by `get_listing_date_overrides` (updated_at timestamps match). This is a deliberate set-up through February, not a sync accident. The Smoobu unblock itself is not in PriceLabs logs (NOT VERIFIED who/when).
- `prices.csv` 4 Dec: 14-27 Dec **Available**, PriceLabs 233/226/228/237/255/290/266/297/296/302/299/298/310/313 (Smoobu 222/215/217/225/242/276/252/282/281/287/284/283/294/298); **6 Jan-31 Jan Available too** (3 Dec: all Blocked). 28 Dec-5 Jan Booked.
- **Airbnb 1414703602412646285 is NOT bookable on any stay from 14 Dec**: not returned in the 1.3 km search, the 0.3 km box, or a 0.15 km recheck around the listing (07:49Z) for 14-17, 15-20, 21-24, 23-26 Dec, 11-14 and 18-22 Jan; the same recheck returned it for 7-10 Dec (£727). 12-15 Dec (crosses 14 Dec) is also not returned. So the reopened nights sell only on Booking.com (sold 28 Dec-6 Jan) and possibly Vrbo (NOT CHECKED). Whether the Airbnb block is intended: for Corentin.
- **The sold stay:** Booking.com 28 Dec-6 Jan (9 n), room **£1,853.07 = £205.90/n**, commission £300.46, made 3 Dec (`reservations.csv`). PriceLabs `booked_adr` 171.58 = 205.90 / 1.2. Positioning below.

**2. P04 (day 35 of t-p04-doublebook): 1455 still sells every booked stay at the same prices.** 10-13 Dec **£601**, 11-14 Dec **£597**, 16-20 Dec **£764**, 2-4 Jan **£511**, 18-20 Dec £451, all sub-stays unchanged (07:28-07:29Z); new 30-day stay **3-5 Jan £473** (3 Jan is booked on 1657). Closed 20 Dec-1 Jan (tenth day). January open and unchanged.

**3. P04 18-19 Dec drop (asked):** PriceLabs 18/19 Dec 201/208 -> **173/178** (-14%), Smoobu 171/205 -> 173/178. Both nights are **booked** (Airbnb 16-20 Dec, made 30 Nov), so no revenue effect. Neighbourhood file: 18-20 Dec `prices_with_default_customization` 215.5 vs `final_price` 175.5 (-18.6%) while the market band did not fall (P50 161.5; stored comp 593405916827094880 still £222; 1455 still £225.50). The drop comes from customizations on booked nights, not the market; cause NOT VERIFIED (pricelabs agent).

**4. Comps:** 144 of 191 like-for-like comp/stay prices within £1 of 3 Dec. Moves >= £10: **P04 1577633201778145138 cut 11-25% on every stay** (6-9 Dec 223.33 -> 199.33; 13-16 area 262.5 -> 209; 4-7 Jan 248.33 -> 185.33; 4-11 Jan 197.57 -> 149.29); P01 41905186 cut Christmas again (24-26 Dec 560 -> **445**, 23-25 Dec 597 -> 480, 25-27 Dec 497 -> 417); P01 1418178473526356202 8-10 Dec 383.5 -> 420; P01 1316210326145130709 18-21 Dec 348.67 -> 362.67; P15 1617544963466664181 2-4 Jan 203 -> 183.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 4 Dec)
Market bands, not comps. "Ours" = PriceLabs room price (`prices.csv` 4 Dec). Compsets: P12 NL 2-3BR (134); P04 NL 1-3BR (185); P01 NL 1-3BR (284). Basis "Host-only fee"; horizon not stated. Percentiles interpolated.

| Ref | 2BR summary P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 4 Dec) | Ours vs daily market (stay average P25/P50/P75/P90) |
|---|---|---|---|
| P12 | 163/203/234/293 (121) | **27% / 20% vs 47% / 31%** (3 Dec 70%/85%: the denominator now includes the reopened nights) | 7-10 Dec £252: P71; 9-12 Dec £268: P75; 10-13 / 11-14 Dec: P78; 7-14 Dec: P75; **14-17 Dec £229 (167.7/204.7/257.3/304.3): P62**; 15-18 Dec: P60; 14-21 Dec: P66; **18-21 Dec £270.33: P73**; 19-22 Dec: P77; **21-24 Dec £298.33: P79**; **23-26 Dec £299.67: P77**; 24-27 Dec: P77; 6-9 Jan £213: P60; 11-14 Jan: P60. **28 Dec-6 Jan (188.2/229.2/276.1/348.4): current PL £291.78 P78; Smoobu 3 Dec £318.67 P84; sold £205.90 P36; sold ex-VAT £171.58 below P25** |
| P04 | 141/172/211/248 (91) | 63% / 35% vs 27% / 17% | 6-9 Dec £160: **P53** (3 Dec P52); 7-10 Dec: P54; 13-16 Dec £164.33: P55; 20-23 Dec £204.33: **P72**; 18-20 Dec (booked) £175.5: P57. **January:** 3-5 Jan £165.5: P61; 4-7 Jan £142.67: P47; 8-10 Jan: P39; 11-14 Jan: P45; 15-17 Jan: P44; 22-24 Jan: P45; 25-28 Jan: P45; 4-11 Jan: P43 |
| P01 | 220/263/332/433 (144) | 100% / 100% vs 41% / 27% | 18-20 Dec (blocked) £266.5 (198.5/232.5/316.5/445.5): **P60**; 18-21 Dec £257.67: P58; 19-21 Dec £254: P56 |

- P04 default vs final: 6-9 Dec 168.0 vs 160.0 (-4.8%); 13-16 Dec 189.3 vs 164.3 (-13.2%); 20-23 Dec 216.0 vs 204.3 (-5.4%); 15-17 Jan 165.5 vs 146.5 (-11.5%); 22-24 Jan 171.0 vs 148.5 (-13.2%). Cause NOT VERIFIED (pricelabs agent).
- P12 default vs final: 7-14 Dec 227.0 vs 264.6 (+16.6%: base 299 plus overrides); 28 Dec-6 Jan 308.0 vs 291.8.
- P12 PriceLabs is about 5.5% above Smoobu on every open night (e.g. 7-10 Dec 251/248/257 vs 238/235/244): the base-299 prices are not all in Smoobu (P12 last push 3 Dec 18:14Z). Airbnb cards follow Smoobu.

## Priority 1: P12 Mile End
- **Quality:** `quality_premium(4.27, 4.855)` = **-0.15** (cap). Ours 4.27 from 15 reviews; stored median 4.855 from 25.5 (gap about -10). **Supported: band median x 0.85-1.00.**
- **Booked next 30/60:** 27% / 20% vs market 47% / 31%. `recommend` = **lower -7%** (median stored pctl P100 on n 1-3). **Not adopted:** the gap is the reopened 14 Dec-6 Jan inventory, which Airbnb does not sell (distribution, not price), and against the bands (n 7-19) the open stays sit at P17-P53.

### 7-13 Dec (last week before the policy handback) - our Airbnb cards, 4 Dec
| Stay | Ours, Airbnb all-in £/n (3 Dec) | Room PL / Smoobu | Band (n), pctl, vs | Stored (n), vs | Supported card | Market pctl |
|---|---|---|---|---|---|---|
| 7-10 Dec | **242.33** (238.33) | 251/248/257 / 238/235/244 | 242.67 (8), P50, **-0.1%** | 235 (1), +3.1% | 206-243 | P71 |
| 7-11 Dec | 230.75 (226.25) | + 259 / + 246 | 243.5 (7), P43, -5.2% | 228.75 (1), +0.9% | 207-244 | |
| 8-11 Dec | 243.67 (239.33) | | 250.33 (7), P43, -2.7% | 235 (1), +3.7% | 213-250 | |
| 9-12 Dec | 255.00 (247.67) | 257/259/288 / 244/246/273 | 306.84 (6), P17, **-16.9%** | 275.5 (2), -7.4% | 261-307 | P75 |
| 10-13 Dec | 266.00 (259.33) | 259/288/296 / 246/273/281 | 332.67 (7), P43, **-20.0%** | 235 (3), +13.2% | 283-333 | P78 |
| 10-14 Dec | 248.25 (243.50) | | 267.88 (8), P50, -7.3% | 228.75 (3), +8.5% | 228-268 | |
| 11-14 Dec | 265.33 (261.67) | 288/296/253 / 273/281/240 | 312.33 (7), P43, -15.0% | 235 (3), +12.9% | 266-312 | P78 |
| 7-14 Dec (7 n) | 224.14 (219.86) | | 276.15 cleaned (4), P25, -18.8% | 210.71 (1), +6.4% | 235-276 | P75 |
| 11-13 / 12-14 Dec | not offered (min 3 from 3 Dec 17:56Z) | | 337.5 (3) / 310.5 (5) | | | |

- **Hold 7-11 Dec at today's card** (at the band median, -0.1% to -5.2%, n 7-8; stored n 1 +1% to +4%). When the pending PriceLabs prices (+5.5% over Smoobu) reach Smoobu, the 7-10 Dec card goes to about £252-256/n, **+4% to +5% over the band (ESTIMATE)**, above the supported range: the -3% that Reyhan removed at 17:56Z was supported by the evidence for 7-11 Dec.
- **9-13 Dec: the +5.5% push is supported** (band -15% to -20%, n 6-7; market P75-P78; stored n 2-3 mixed -7% to +13%).

### 14 Dec-6 Jan (reopened): continuing view only. Our Airbnb is NOT bookable; est. card = Smoobu room x 1.00 (ESTIMATE)
| Stay | Room PL / Smoobu avg | Est. card £/n | Stored median (n), vs, pctl | Band cleaned (n), vs, pctl | Supported card | Market pctl (PL room) | Evidence |
|---|---|---|---|---|---|---|---|
| **14-17 Dec** | 229.00 / 218.00 | 218.00 | 235 (5), -7.2%, P40 | 211.67 (19), **+3.0%**, P53 | 180-212 | P62 | **about -3% to -5%** |
| 15-18 Dec | 230.33 / 219.00 | 219.00 | 235 (5), -6.8%, P40 | 209.33 (17), **+4.6%**, P59 | 178-209 | P60 | about -5% |
| 14-21 Dec (7 n) | 247.86 / 235.57 | 216.49 | 234.71 (2), -7.8% | 211.93 (12), +2.2%, P58 | 180-212 | P66 | about -2% to -5% |
| **18-21 Dec** | 270.33 / 256.67 | 256.67 | 293.5 (2), -12.5%, P50 | 325.84 (8), **-21.2%**, P38 | 277-326 | P73 | **about +8-10%** |
| 19-22 Dec | 284.33 / 270.00 | 270.00 | 307.16 (2), -12.1% | 306.17 (8), -11.8%, P25 | 260-306 | P77 | hold |
| **21-24 Dec** | 298.33 / 283.33 | 283.33 | 335 (3), -15.4%, P33 | 302 (13), **-6.2%**, P38 | 257-302 | P79 | hold (Reyhan's +5% fits) |
| **23-26 Dec (Christmas)** | 299.67 / 284.67 | 284.67 | 350 (2), -18.7%, P0 | 307.33 (17), **-7.4%**, P41 | 261-307 | P77 | hold |
| 24-27 Dec | 302.33 / 287.00 | 287.00 | 359.16 (2), -20.1% | 292.5 (14), -1.9%, P36 | 249-293 | P77 | hold |
| 26-28 Dec | 311.50 / 296.00 | 296.00 | 347.5 (1) | 317 (9), -6.6% | 269-317 | | hold |
| 6-9 Jan | 213.00 / 202.00 | 202.00 | 258.5 (4), -21.9%, P0 | 234.33 (20), -13.8%, P20 | 199-234 | P60 | hold (at the floor) |
| 11-14 Jan | 205.33 / 195.00 | 195.00 | 235 (5), -17.0%, P20 | 214 (26), -8.9%, P35 | 182-214 | P60 | hold |

### The sold Booking.com stay 28 Dec-6 Jan vs comps on the same dates
| Basis | £/n | vs band cleaned 262.11 (n 7: 240.11-388.33) | vs stored 1077363497194834681 271.67 (n 1) | Market (NL) |
|---|---|---|---|---|
| **Sold, room (Booking.com, cleaning not in the record)** | **205.90** | **-21.4%**, P0 | -24.2% | P36 |
| Sold ex-VAT (PriceLabs booked_adr) | 171.58 | -34.5% | -36.8% | below P25 (188.2) |
| PriceLabs now (room) | 291.78 | +11.3% | +7.4% | P78 |
| Smoobu 3 Dec when blocked (room) | 318.67 | +21.6% | +17.3% | P84 |
| Est. Airbnb card if open (Smoobu now 277.00 x 0.919) | 254.56 | -2.9%, P29 | -6.3% | |

- **Supported for this stay: £222.79-262.11/n all-in** (band x 0.85-1.00). **Sold 7.6% below the floor**: £152 (9 x 16.89) under the floor and £506 (9 x 56.21) under the band median, before any cleaning the Booking.com guest may have paid separately (NOT VERIFIED; with cleaning the gap is smaller). Comps' 9-night cards include their weekly discounts, like ours.
- Paid £205.90 = 0.646 x the 3 Dec Smoobu £318.67 and **0.743 x today's Smoobu £277.00 (£2,493)**; x 1.15 markup x 0.85 weekly = £270.76 -> paid = 0.760 of that (NR weekly 0.82 -> £261.18, paid 0.788). The rest (21-24%) would be stacked Booking.com promotions (policy: report size, not "unexplained"). Which Smoobu prices applied at booking time: NOT VERIFIED (channel agent).
- **Handback-aware view:** not our revenue (policy last night 13 Dec); pricing evidence only. **Continuing view:** the stay is ours at 21% under the band, inside the market's P25-P50.

## Priority 2: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews; stored comp median 4.83 from 28 (gap -16). **Supported: -15% to 0% vs band median.**
- **Booked next 30/60:** **63% / 35%** vs market 27% / 17%. `recommend` = **raise +10%** at both horizons (median stored-comp percentile P0).
- **Open nights:** **6-9 Dec (4 n)**, **13-15 Dec (3 n, min 3 -> sold only as 13-16 Dec)**, **20-23 Dec (4 n, min 3)**, **January from 4 Jan** (min 3). Booked: 3-6 Dec (Booking.com), 10-13, 16-20, 24-27 Dec and 27 Dec-4 Jan (Airbnb); `reservations.csv` 4 Dec unchanged for P04.

### Open stays (Airbnb cards, 4 Dec) - price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (3 Dec) | Room PL = Smoobu (3 Dec) | Stored median (n), vs, pctl | Band op median (n), vs | Pctl in band | Supported room (vs today) | Market pctl |
|---|---|---|---|---|---|---|---|
| **6-9 Dec** | **170.00** (167.00) | 159/160/161 (155/156/158) | 192.33 (2), -11.6%, P0 | 214.67 (4), **-20.8%** | P0 | **172-202 (+7% to +26%)** | P53 |
| 6-10 Dec | 157.75 (154.75) | + 159 | 185.25 (2), -14.8%, P0 | 211.75 (4), -25.5% | P0 | 182-214 (+14% to +34%) | |
| **7-10 Dec** | **170.00** (167.00) | 160/161/159 | 199.33 (3), -14.7%, P0 | 210.67 (6), **-19.3%** | P17 | **169-198 (+5% to +24%)** | P54 |
| **13-16 Dec** | **173.33** (172.00) | 166/162/165 (165/161/162) | 210.67 (2), -17.7%, P0 | 211.33 (6), **-18.0%** | P17 | **170-200 (+4% to +22%)** | P55 |
| 13-15 Dec (2 n) | not offered (min 3) | 166/162 | 219 (2) | 218 (6) | | | |
| **20-23 Dec** | **203.67** (202.67) | 204/205/204 (203/203/203) | 222 (1), -8.3%, P0 | 222 (3), **-8.3%** | P33 | **189-223 (-7% to +9%)** | **P72** |
| 20-24 Dec | 192.25 (191.75) | + 206 | 222 (1), -13.4% | 222 (3), -13.4% | P33 | | |
| 21-24 Dec | 204.33 (203.67) | 205/204/206 | 222 (1), -8.0% | 200.33 (6), +2.0% | P67 | | |
| **4-7 Jan** | **176.00** (172.67) | 145/141/142 (141/138/138) | 185.33 (5), **-5.0%**, P20 | 155 (11) op artefact; 196.67 (15) raw | P55 | on stored: 133-156 (-7% to +9%) | P47 |
| **11-14 Jan** | **175.00** (171.67) | 139/142/144 | 199 (5), -12.1%, P20 | 196.67 (11), **-11.0%** | P36 | **135-159 (-4% to +12%)** | P45 |
| **25-28 Jan** | **176.00** (172.67) | 143/142/143 | 185.33 (7), -5.0%, P29 | 192.33 (13), **-8.5%** | P46 | 133-156 (-7% to +9%) | P45 |
| 4-11 Jan (7 n, weekly 15% in) | 123.43 (121.00; £864 struck from £1,023) | 145/141/142/138/137/137/138 | 155 (5), -20.4%, P20 | 138.43 (17), -10.8% | P35 | 133-157 (-5% to +12%) | P43 |
| 8-10 / 15-17 / 22-24 Jan (2 n) | not offered (min 3) | 137/137; 146/147; 146/151 | 205 (5); 205 (3); 205 (3) | 199 (9); 199 (9); 200.75 (10) | | | P39 / P44 / P45 |

**Supported moves (evidence, 4 Dec):**
- **6-9 Dec and 7-10 Dec: about +10%.** Still -19% to -21% vs band (n 4-6) and -12% to -15% vs stored (n 2-3) after +£3/n overnight. ESTIMATE (0.765 x room + £142): +10% room -> card about £182/n (6-9 Dec: -15.2% vs band, -5.4% vs stored; 7-10 Dec: -13.6% / -8.7%). Yesterday's "+15%" on 6-9 Dec is now +10%, because 1577633201778145138 cut 11% (stored median 204.33 -> 192.33).
- **13-15 Dec (sold as 13-16 Dec): about +10%** (supported +4% to +22%; -18.0% vs band n 6; market P55). Estimated card about £185.6/n (-12.2% vs band).
- **20-23 Dec: hold.** -8.3% vs band (n 3, thin), inside -15% to 0%; market P72.
- **January: hold.** 11-14 / 25-28 / 4-11 Jan at -8.5% to -11.0% vs bands of n 11-17; 4-7 Jan -5.0% vs stored (n 5, after the 1577 cut); market P43-P47.
- `recommend` +10% at both horizons (P0 stored) is **adopted for 6-16 Dec only**; 20-23 Dec and January are inside the supported range.

### As sold vs comps (`reservations.csv` 4 Dec, unchanged)
| Stay | As sold (Airbnb, on 1657) | All-in £/n | Room £/n | Stored asks today (n), vs | Band op (n), vs | Market (room) |
|---|---|---|---|---|---|---|
| 16-20 Dec (4 n) | £437.58 room + £142 cleaning (made 30 Nov) | 144.90 | 109.40 | 222 (1), -34.7% | 222 (3), -34.7% | below P25 (133.2) |
| 24-27 Dec (3 n) | £345.01 + £142 (made 29 Nov) | 162.34 | 115.00 | 268.33 (1), -39.5% | 196.67 (5), -17.5% | below P25 (143.0) |
| 10-13 Dec (3 n) | £378.67 + £142 (made 27 Nov) | 173.56 | 126.22 | 198 (1), -12.3% | 159.33 (1), +8.9% | just below P25 (128.3) |

### Unsynced Airbnb 1455876748739910219: what it sells now (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 4 Dec | Our nights (1657; `reservations.csv` 4 Dec) |
|---|---|---|---|
| **10-13 Dec** | **£601** from £686 (200.33) | **bookable** (07:28:05Z) | **BOOKED (Airbnb, made 27 Nov)**; 1657 closed |
| **11-14 Dec** | **£597** (199.00) | **bookable** (07:28:21Z) | 11-12 Dec booked; 13 Dec open |
| 10-12 / 11-13 / 10-14 Dec | £438 / £445 / £754 | bookable | booked nights |
| **16-20 Dec** | **£764** from £877 (191.00) | **bookable** (07:28:56Z) | **BOOKED (Airbnb, made 30 Nov)**; 1657 closed |
| 16-19 / 17-20 / 15-19 / 14-17 / **18-20 Dec** | £595 / £608 / £748 / £578 / **£451** (225.50) | bookable | booked nights |
| **2-4 Jan** | **£511** (255.50) | **bookable** (07:27:06Z) | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)**; 1657 closed |
| **3-5 Jan (new)** | **£473** (236.50) | **bookable** (07:27:01Z) | **3 Jan BOOKED**; 4 Jan open |
| 6-9 / 6-10 / 7-10 / 7-9 / 8-10 Dec | £590 / £744 / £585 / £431 / £428 | bookable | open; 1657 sells 6-9 and 7-10 at £510 |
| 13-15 / 14-16 / 13-16 Dec | £422 / £422 / £575 | bookable | open; 1657 sells 13-16 Dec at £520 |
| any stay with a night from 20 Dec to 1 Jan | n/a | **not returned (tenth day)** | 20-23 Dec open on 1657 (£611) |
| **January: 4-7 / 8-10 / 11-14 / 15-17 / 22-24 / 25-28 Jan; 4-11 Jan** | £640 / £451 / £623 / £453 / £459 / £618; £1,185 from £1,303 | **bookable** (unchanged) | all open on 1657 (£528 / min 3 / £525 / min 3 / min 3 / £528; £864) |

- **Is 1455 still selling 10-13 / 11-14 / 16-20 Dec and 2-4 Jan? Yes** (day 35), every price identical to 28 Nov-3 Dec. Nights that need closing on 1455: **10-12 Dec, 16-19 Dec, 2-3 Jan**.
- **January: yes, all open and bookable on 1455**; a January booking there would not reach Smoobu.
- 1455 asks 11-21% more than 1657 on shared stays: 6-9 Dec £590 vs £510 (+15.7%); 13-16 Dec £575 vs £520 (+10.6%); 4-7 Jan £640 vs £528 (+21.2%); 11-14 Jan £623 vs £525 (+18.7%); 25-28 Jan £618 vs £528 (+17.0%). Its 4.69 (26) supports about -5.6% (`quality_premium(4.69, 4.83)`). The action on 1455 is closing nights, not price.

## Priority 3: P01 Bowsprit Point 18-20 Dec (blocked, before the 20 Dec handback)
- **Still `Blocked`** (`prices.csv` 4 Dec): room 18/19/20 Dec **265/268/240** (3 Dec 264/267/241; Smoobu 266/271/243), min 3. Not returned on Airbnb.
- Comps today: 18-20 Dec stored **£347** (n 3; 3 Dec £336.25 n 2), band £347 (n 7); 18-21 Dec stored **£326.33** (n 7; £333), band £320.33 (n 12); 19-21 Dec stored £324.5 (n 2), band £322.25 (n 4). 41905186 cut 18-20 Dec 357 -> 347.
- **If reopened** at today's room + £149 cleaning (carried), before any Airbnb guest fee: 18-20 Dec **£341.00/n** (-1.7% stored and band); 18-21 Dec £307.33/n (-5.8% stored, -4.1% band); 19-21 Dec £328.50/n (+1.2% stored, +1.9% band). Market P56-P60.
- **Supported: about -2% vs comp median** (`quality_premium(4.75, 4.81)` = -0.024, on 4 reviews). Reopened at today's room it sits at the supported level on 18-20 and 19-21 Dec; 18-21 Dec could take about +3-4%.
- **For Corentin (carried):** £773 of room nights (265 + 268 + 240) stay blocked; policy says before the date, maximise revenue normally.

## Priority 4: P09 Torrent Lodge
- Handback passed (26 Nov). Trend only: 18-20 Dec stored £168 (n 3), band £180.25 (n 6); 23-26 Dec stored £242.67 (n 3); 24-26 Dec stored £227 (n 3); 8-10 Dec band £159 (n 4). `quality_premium(5.0, 4.535)` = +0.15 on 3 reviews. 958156921765583815 now 4.65 (17).

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (18-20 Dec blocked) | stored 324.5-347 (n 2-7) on 18-21 Dec | n/a (reopened: -6% to +1% stored, -4% to +2% band) | 4.75 vs 4.81 | 4 vs 31 (-27) | -0.024 | 100%/100% vs 41%/27% | raise-signal | **-2% vs median**; reopen at today's price |
| P04 (synced 1657...) | 6-9 Dec 170.00; 7-10 Dec 170.00; 13-16 Dec 173.33; 20-23 Dec 203.67; 4-7 Jan 176.00; 11-14 Jan 175.00; 25-28 Jan 176.00; 4-11 Jan 123.43. As sold 144.90 / 162.34 / 173.56 | stored 155-268 (n 1-7); band op 138-223 (n 3-17) | P0 vs stored in December; P20-P29 January; band P0-P46 | 4.33 vs 4.83 | 12 vs 28 (-16) | -0.15 | 63%/35% vs 27%/17% | raise +10% (both) | **-15% to 0% vs band: 6-9, 7-10, 13-15 Dec about +10%; 20-23 Dec hold; January hold** |
| P04 unsynced 1455... | 186-256 on 6 Dec-28 Jan, **incl. booked 10-13 Dec 200.33, 16-20 Dec 191, 2-4 Jan 255.50, 3-5 Jan 236.50** | | | 4.69 | 26 | -0.056 | | | **close 10-12 Dec, 16-19 Dec, 2-3 Jan now**; January open: map, close or unlist |
| P09 | handback passed | 168-247 (n 1-3) | n/a | 5.0 vs 4.535 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 44%/28% | raise-signal | nothing to sell |
| P12 | 7-13 Dec cards 224.14-266.00; **14 Dec-6 Jan not bookable on Airbnb** (est. card 195-296); sold 28 Dec-6 Jan 205.90 room | band cleaned 209-333 (n 4-26); stored 210.71-359.16 (n 1-5) | band P17-P59; stored P0-P100 | 4.27 vs 4.855 | 15 vs 25.5 (-10) | -0.15 | **27%/20% vs 47%/31%** | lower -7% (P100 stored): **not adopted** | **7-11 Dec hold at today's card; 9-13 Dec take the pending +5.5%; if continuing: 14-18 Dec about -3% to -5%, 18-21 Dec about +8-10%, 21-27 Dec and January hold; sold 28 Dec-6 Jan 21% under the band (7.6% under the supported floor)** |
| P15 | no listing of ours | reference (8-10 Dec 135, n 1) | n/a | n/a vs 4.84 | n/a | n/a | n/a | n/a | reference only |
| P07 | blocked on purpose (policy); not analysed | | | | | | | | |

## Plan items in this batch (status 4 Dec)
| Item | Status |
|---|---|
| **P12 handback** | **Appears reversed by Reyhan on 3 Dec 17:56-18:14Z** (min stays 7 Dec-1 Jan, -2% 2 Jan-28 Feb, +5% 21-27 Dec, base 284 -> 299); Smoobu/PriceLabs open 14-27 Dec and 6-31 Jan; Booking.com sold 28 Dec-6 Jan; **Airbnb not bookable from 14 Dec.** For Corentin: confirm and update `policy.json handbacks.P12`. |
| **t-p04-doublebook** | **Not fixed (day 35).** 1455 still sells booked 10-13 Dec (£601), 11-14 Dec (£597), 16-20 Dec (£764), 2-4 Jan (£511), 3-5 Jan (£473, new check) and every sub-stay; prices unchanged since 28 Nov. Closed 20 Dec-1 Jan (tenth day). Open across January. |
| a-reyhan-2011 / P12 edits | Reyhan's 3 Dec P12 edits removed the 7-11 Dec -3% and 12 Dec +3% (now min-stay-only). Evidence: the -3% on 7-11 Dec was supported (cards at the band median); 9-13 Dec can take the rise. **Confirm or revert** for Corentin because they sit on nights after the policy handback. |
| a-p04-dec-1611 | Still under the band: 6-9 Dec -20.8%, 7-10 Dec -19.3%, 13-16 Dec -18.0% (+10% supported). 20-23 Dec inside range: hold. |
| P04 January | Hold: -5% to -11% vs stored/band (n 5-17), market P43-P47. |
| P04 18-19 Dec drop | Booked nights; customization-driven (default 215.5 vs final 175.5); no market move. No revenue effect. |
| t-p01-1820block | **Not fixed** (still `Blocked`). For Corentin. |
| P04 comp set | 7 of 7 live (all returned on at least one stay). |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-04 07:21:55-07:48:39Z. "3 Dec x" = same comp and stay on 3 Dec where different by more than £1; `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable); "(earlier read)" = km from an earlier day. Band median = op-collapsed band as computed (P12 7-14 Dec and 28 Dec-6 Jan include two placeholder-like listings; cleaned 276.15 (n 4) and 262.11 (n 7); P04 4-7 Jan op 155 is a sampling artefact, raw 196.67 (n 15)). Full source for every row: `data/snapshots/2026-12-04/comps.csv` (`comp-east`, `east-refband`, `east-ours`), each with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators from listing-page reads 25 Oct-15 Nov.

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | 253.33 | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 422 | – | 309 | 412 (3 Dec 422) | 530 (3 Dec 540) | 727 (3 Dec 732) | 417 (3 Dec 497) | 445 (3 Dec 560) | 480 (3 Dec 597) | 485 | 342 (3 Dec 345) | 347 (3 Dec 357) | 569 | 326.33 (3 Dec 333) | 335 |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.44 (171) | none listed | – | – | – | – | – | – | – | – | – | – | 213.5 (3 Dec 215) | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.84 (58) | Lift | – | – | – | – | – | – | – | – | – | 369 | – | – | – | 362.67 (3 Dec 348.67) | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | 382.67 | – | – | – | 382.67* | – |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | 420 (3 Dec 383.5) | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 | 4 | 4.45 (20) | Lift/balcony | – | – | 212 | – | – | – | 329 | 313 | 304.5 | 312.67 | 312 | 315.5 | – | 314.33 | 314 |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.83 (18) | Lift | – | – | 345 | – | – | – | – | – | 335 | – | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | – | 349 (3 Dec 360) | – | – | – | – | – | – | – | 552 | – | 521.5 | – | 515.33 (3 Dec 510.67) | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.91 (54) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | 283 | – | – | – | 281* | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **422** (1) | **384.5** (2) | **309** (3) | **412** (1) | **530** (1) | **727** (1) | **373** (2) | **379** (2) | **335** (3) | **375.84** (6) | **312** (3) | **347** (3) | **569** (1) | **326.33** (7) | **324.5** (2) |
| **Band median (n)** | | | | | 345.5 (3) | 244.5 (9) | 234.25 (20) | 251 (14) | 370.75 (8) | 558.5 (2) | 359.5 (4) | 313 (5) | 321.25 (8) | 369 (15) | 269.25 (6) | 347 (7) | 390 (3) | 320.33 (12) | 322.25 (4) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 6 Dec-9 Dec | 6 Dec-10 Dec | 7 Dec-10 Dec | 7 Dec-9 Dec | 10 Dec-13 Dec | 10 Dec-12 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 8 Jan-10 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 268.33 | – | – | 236 | – | – | 236 | – |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | – | – | 225 | 225 | 225 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 225* | 225 | 225 | 225 | 225 | 225 | 202.57 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 5.0 (28) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 131.33 (3 Dec 134.67) | – | – | – | – | 135.67 (3 Dec 137.33) | 114.14 (3 Dec 117.29) |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | 201 (3 Dec 237.5) | 187 | 206 (3 Dec 250) | 225 (3 Dec 262.5) | – | – | – | – | – | – | – | 225 (3 Dec 263.5) | 199.33 (3 Dec 223.33) | 193.5 (3 Dec 223.75) | 199.33 (3 Dec 231.67) | 201 (3 Dec 225) | – | 201 (3 Dec 225) | – | – | – | – | 209 (3 Dec 262.5) | 207.33 (3 Dec 265) | 201.5 (3 Dec 267.5) | – | 207.33 (3 Dec 273.33) | – | – | – | – | – | – | 185.33 (3 Dec 248.33) | 205 (3 Dec 250) | 185.33 (3 Dec 248.33) | 205 (3 Dec 250) | 205 (3 Dec 250) | 185.33* (3 Dec 248.33) | 149.29 (3 Dec 197.57) |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | 222 | 207 | 207 | 220.5 | – | – | – | 228 | – | 222 | 222 | – | – | – | 222 | 222 | – | – | – | – | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199 | 199 | 189.43 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.83 (29) | Parking (in name) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 187 | 168 | – | – | 168 | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | 221 | 202 | 212 | 222 | – | – | – | – | – | – | – | – | – | 185.33 | 177 | 185.33 | 202 | 198 | 211.5 | 190 | 202.67 | 216 | 199.33 | 216 | 199.33 | – | – | – | – | – | – | – | – | – | 185.33 | 217 | – | – | – | 185.33 | 155 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **170** | **157.75** | **170** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **173.33** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **203.67** | **192.25** | **204.33** | not bookable | **176** | not bookable | **175** | not bookable | not bookable | **176** | **123.43** |
| 1455876748739910219 (unsynced, ours) | | | | | **222.5** | **214** | **236.5** | **255.5** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **196.67** | **186** | **195** | **215.5** | **200.33** | **219** | **188.5** | **199** | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | **213.33** | **225.5** | **207.67** | **226.5** | **229.5** | **206** | **169.29** |
| **Comp median (n)** | | | | | **221** (1) | **202** (3) | **209.5** (4) | **214.5** (4) | **225** (3) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **222** (1) | **225** (1) | **192.33** (2) | **185.25** (2) | **199.33** (3) | **202** (3) | **198** (1) | **206.25** (2) | **190** (1) | **202.67** (1) | **219** (2) | **210.67** (2) | **216** (3) | **207.33** (3) | **211.75** (2) | **222** (1) | **214.67** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **268.33** (1) | **185.33** (5) | **205** (5) | **199** (5) | **205** (3) | **205** (3) | **185.33** (7) | **155** (5) |
| **Band median (n)** | | | | | 164 (1) | 210 (7) | 187 (7) | 206 (9) | 214.25 (6) | n/a (0) | 206 (2) | 201 (4) | 210 (5) | 191.33 (4) | 222 (3) | 205.75 (2) | 210 (3) | 214.67 (4) | 211.75 (4) | 210.67 (6) | 216 (6) | 159.33 (1) | 201 (3) | 157 (1) | 159.33 (1) | 218 (6) | 211.33 (6) | 214 (7) | 207.33 (7) | 197.25 (6) | 222 (3) | 203.33 (6) | 222 (3) | 222 (3) | 222 (3) | 222 (3) | 200.33 (6) | 196.67 (5) | 155 (11) | 199 (9) | 196.67 (11) | 199 (9) | 200.75 (10) | 192.33 (13) | 138.43 (17) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-11.6%) | P0 (-14.8%) | P0 (-14.7%) | – | – | – | – | – | – | P0 (-17.7%) | – | – | – | – | – | – | – | P0 (-8.3%) | P0 (-13.4%) | P0 (-8.0%) | – | P20 (-5.0%) | – | P20 (-12.1%) | – | – | P28 (-5.0%) | P20 (-20.4%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | – | – | – | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 165 | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | – | – | – | – | 202 (3 Dec 204) | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | 248.5 | 248.5 | 200.5 | – | – | – | 248.5 | 248.5 | 248.5 | 244.67 | 248.5 | 248.5 | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.27 (22) | none listed | – | – | – | 174.5 (3 Dec 172.5) | – | – | 242.5 (3 Dec 238.5) | 227 (3 Dec 223) | 206.5 (3 Dec 202) | 198.67 | – | – | 247 (3 Dec 242) |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.65 (17) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | 242.67 | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **168** (3) | **248.5** (1) | **200.5** (1) | **174.5** (1) | n/a (0) | n/a (0) | **245.5** (2) | **227** (3) | **227.5** (2) | **242.67** (3) | **168** (3) | **168** (3) | **247** (1) |
| **Band median (n)** | | | | | 176 (4) | 159 (4) | 128.75 (10) | 162.25 (6) | 220 (2) | 258 (2) | 239 (6) | 208 (9) | 138.75 (8) | 198.67 (7) | 192.5 (9) | 180.25 (6) | 258 (2) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 7 Dec-14 Dec | 7 Dec-13 Dec | 7 Dec-10 Dec | 7 Dec-11 Dec | 8 Dec-11 Dec | 9 Dec-12 Dec | 10 Dec-13 Dec | 10 Dec-14 Dec | 11 Dec-14 Dec | 12 Dec-14 Dec | 12 Dec-15 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 14 Dec-21 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 247.5 | 247.5 | 247.5 | 297.5 | 347.5 | 347.5 | 347.5 | 347.5 | 347.5 | 335 | 297.5 | 247.5 | 347.5 | 210.71 | 222.5 | 235 | 228.75 | 235 | 235 | 235 | 228.75 | 235 | 247.5 | 235 | 235 | 235 | 210.71 | 235 | 268.33 | 335 | 335 | 271.67 | 235 | 235 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | 365 | – | – | – | – | – | – | – | – | 316 | 340.33 | 330.25 | 352 | – | 327.67 | 291.67 | 291.67 | 258.71 | 352 | 346 | 346.67 | 383.33* | – | 352.67 | 346.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (80) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 223 (3 Dec 228.33) | 221.5 (3 Dec 226.5) | 227.33 (3 Dec 234.67) | – | 209.33 | 182.33 | 182.67 | – | – | – | 200.67 | – | – | – | 145.67 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.85 (20) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 210 | 210 | – | – | – | – | – | – | 225 | 220 |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 (earlier read) | 5 | 4.92 (121) | Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1032.33 | 1035 | 1035 | 1035 | 879.29 | 1029.67 | 1032.33 | 1031 | 1032.33 | 1032.33 | 1032.33 | 1031 | 1032.33 | 1035 | 1032.33 | 1032.33 | 1032.33 | 879.29 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 878.78 | 1032.33 | 1032.33 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | – | – | – | – | – | – | – | – | – | 297 | – | – | – | – | – | – | – | – | – | – | – | 336.5 | 325.33 | 303 | 305.67 | – | – | – | – | – | – | 282 | 282 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **224.14** | **229** | **242.33** | **230.75** | **243.67** | **255** | **266** | **248.25** | **265.33** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **247.5** (1) | **247.5** (1) | **247.5** (1) | **297.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **347.5** (1) | **350** (2) | **297.25** (2) | **247.5** (1) | **347.5** (1) | **210.71** (1) | **222.5** (1) | **235** (1) | **228.75** (1) | **235** (1) | **275.5** (2) | **235** (3) | **228.75** (3) | **235** (3) | **292** (2) | **280.16** (4) | **235** (5) | **235** (5) | **234.71** (2) | **293.5** (2) | **307.16** (2) | **335** (3) | **359.16** (2) | **271.67** (1) | **258.5** (4) | **235** (5) |
| **Band median (n)** | | | | | 337.5 (3) | 247.5 (9) | 254.5 (13) | 278.5 (13) | 317 (11) | 345.5 (8) | 312.75 (10) | 312.5 (14) | 307 (13) | 307.33 (17) | 297 (11) | 313.75 (8) | 317 (9) | 333.43 (6) | 297.09 (4) | 242.67 (8) | 243.5 (7) | 250.33 (7) | 306.84 (6) | 332.67 (7) | 267.88 (8) | 312.33 (7) | 310.5 (5) | 297.67 (9) | 211.67 (19) | 209.33 (17) | 235.92 (14) | 325.84 (8) | 306.17 (8) | 302 (13) | 292.5 (14) | 271.67 (9) | 234.33 (20) | 214 (26) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | P100 (+6.4%) | P100 (+2.9%) | P100 (+3.1%) | P100 (+0.9%) | P100 (+3.7%) | P50 (-7.4%) | P67 (+13.2%) | P67 (+8.5%) | P67 (+12.9%) | – | – | – | – | – | – | – | – | – | – | – | – |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Dec-13 Dec | 8 Dec-10 Dec | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | – | 190 | 183 (3 Dec 203) | – | – | – | – | – | – | 170.5 | – | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | 160 | 135 | 135 | 147.5 | 160 | – | – | – | 135 | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | 167.5 | – | 167.5 | – | – | – | – | – | – | – | – | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | – | 181 | 181 | – | – | – | 181 | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (205) | Garden view/Lift/Paid parking off/Superhost | – | – | 149 | 175.5 | – | – | 140.5 | 143 | 145.5 | 135 | 145.5 | 145.5 | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 (earlier read) | 4 | 4.64 (14) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | **163.75** (2) | **135** (1) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | **140.5** (1) | **162** (2) | **140.25** (2) | **135** (1) | **158** (2) | **145.5** (1) | n/a (0) |
| **Band median (n)** | | | | | 160 (3) | 148.25 (2) | 149 (9) | 175.25 (8) | 160 (3) | n/a (0) | 175 (3) | 172 (7) | 167 (7) | 166.83 (6) | 169.5 (5) | 147.75 (2) | 241.25 (2) |

Data gaps:
- **Booking.com: NOT CHECKED** for every comp and for our listings (Airbnb public search pages only). P12's Booking.com and Vrbo availability for 14-27 Dec and January: NOT CHECKED.
- **P12 handback status: NOT VERIFIED.** PriceLabs logs show Reyhan's 3 Dec set-up; who unblocked Smoobu and when, and whether Airbnb is closed on purpose from 14 Dec, are not visible here. Booking time of the 28 Dec-6 Jan stay (before or after 17:56-18:14Z) NOT VERIFIED.
- **P12 est. cards from 14 Dec** use the 7-14 Dec card/Smoobu ratio (1.00; 0.919 for 7+ n); Airbnb's last-minute/early-bird rules and cleaning for P12 not read. ESTIMATES.
- **P12 sold stay basis:** Booking.com room £205.90/n vs Airbnb all-in comp cards; whether a cleaning fee was charged on the Booking.com stay is not in the record (NOT VERIFIED).
- **P12 PriceLabs-vs-Smoobu gap (~5.5%)** on all open nights: push status NOT VERIFIED here (pricelabs agent).
- **1455's own calendar and bookings: NOT VERIFIED** (public pages only). 20 Dec-1 Jan closure unexplained.
- **Comp "asks" are not achieved rates.** Thin coverage: P04 20-23 Dec stored n 1 / band n 3; P04 6-9 Dec stored n 2 / band n 4; P12 sold-stay stored n 1 / band n 7 (cleaned); P12 week stays band n 4; P12 18-21 / 23-26 Dec stored n 2; P01 18-20 Dec stored n 3.
- **P04 4-7 Jan band op median (155, n 11) is a sampling artefact**; 4-7 Jan positioning uses the stored median (n 5).
- **Card-to-room ratios** (P04 0.765 in December, ~0.90 in January, + £142 cleaning) are inferred from card totals; the P04 +10% card estimates depend on them.
- **PriceLabs default-vs-final gaps** on P04 (-4.8% to -18.6%, incl. the booked 18-19 Dec): cause NOT VERIFIED.
- **As-sold all-in** = room + cleaning from Smoobu; Airbnb guest fee not added (host-only fee assumed, NOT VERIFIED).
- **Comps not returned on any stay today** (kept; inactivity NOT VERIFIED): P01 852256049507701872; P12 53017356; P15 1371771992549776701, 1528442618668335413.
- P01 cleaning £149 carried, not re-read. P04 31 Dec-2 Jan, 23-26, 24-26, 25-27 Dec have no stored comp returned (n 0). February not priced.
- Comp cancellation policies, band-listing sleeps and current lift/view/parking: NOT CHECKED today (carried from 25 Oct-15 Nov listing reads).
- NL percentiles: horizon not stated, host-only-fee basis, 1-3BR (P04, P01) or 2-3BR (P12). Market bands, not like-for-like.
