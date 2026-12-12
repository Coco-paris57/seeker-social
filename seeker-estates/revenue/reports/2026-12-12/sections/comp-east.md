# Competitor positioning: EAST batch (D = 2026-12-12)

Batch: P01, P04, P07, P09, P12, P15.
- **P01 and P07 are blocked** (P07 on purpose, policy `intentional_blocks`; P01 inside its handback block set, last night 20 Dec). Numbers only, nothing proposed.
- **P15** has no listing of ours (reference only). **P09** was handed back on 26 Nov (numbers only).
- **P12**: policy `handbacks.P12` still says last night 13 Dec; not confirmed (a-p12-handback-0412, **day 10**). Shown both ways: **handback-aware** (nothing after 13 Dec is ours, nothing proposed) and **continuing**. No new P12 edit since Reyhan's 10 Dec 18:35:15Z DSO (10-20 Dec -2%, min 3).

**Method** (same as 26 Nov-11 Dec; scripts copied from scratchpad `east11/bin` to `east12/bin`; only dates and paths changed. 11 Dec check-in stays dropped as past; today's check-in 12-14 Dec and the new 30-days-out stay **11-13 Jan** added; P12 rechecks add 11-13 Jan and 13-16 Dec.)
- **Comp ids:** same set as 11 Dec, with **two retirements and one replacement (new today)** after an activity check (see 4): **P01 852256049507701872 retired** (P01 now 10 comps; not replaced, P01 is blocked); **P12 53017356 retired and replaced by 8483407** (2BR, sleeps 6, 0.19 km, 4.81 (257), returned on 8 of 33 stays). **P15 1371771992549776701 and 1528442618668335413 are active and stay in the set.** P12 29297702 still shows a placeholder-like price (about £1,030/n) and stays out of the medians. P07 has no stored set (1BR reference band within 1.0 km instead).
- **Access:** public Airbnb search pages only. Wide searches **156, 0 failures**; comp/stay checks in a 0.3 km box **857 (+33 for the new P12 comp), 0 errors, 48 hits**; all 07:06:01-07:27:37Z (P12 new-comp box checks ~07:30Z). **18 P12 rechecks** in a 0.15 km box around our listing (search party 2, 07:06:00-07:06:33Z). **Activity check:** 4 comps x 7 stays (15 Dec-4 Feb) at search party 1 then 2, 0.3 km box, plus room-page loads. Boxes: 2.5 km P04, 1.8 km P09, 1.3 km P01/P12/P15, 1.0 km P07. Search party 4 for 2BR, 3 for 1BR. **Booking.com: NOT CHECKED** (no bot-check bypass).
- **Price basis = what guests see:** Airbnb card total / nights, after discounts; cleaning and Airbnb fees **included**; no separate taxes shown. Ours priced the same way. PriceLabs/Smoobu prices (`prices.csv` 12 Dec; PriceLabs = Smoobu on every night used here) are **room only, cleaning excluded**. 7+ night stays include the 15% weekly discount (policy).
- **Stays (same dates for comps and us):** today's check-in **12-14 Dec**, next Fri-Sun **18-20 Dec**, midweek Tue-Thu **15-17 Dec**, 30 days out **11-13 Jan (new)**; trend stays kept. Both P04 and P12 have min stay 3 on 11-13 Jan, so the asked January stay is **11-14 Jan**.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count and 10+ reviews inside the radius; ours and >£1,000/n excluded; P04's 1531... operator units count as one ("op").
- **"Supported"** = comp median x 0.85-1.00 (`quality_premium` = -0.15, the cap, for P04 and P12), converted to a room price with each stay's card/room ratio (approximate).
- **Data written:** `data/snapshots/2026-12-12/comps.csv` was already present (114,210 lines, copied forward by another agent). Appended **2,957 rows** under `flock` on `.comps.csv.lock`: 1,148 `comp-east` (every stored comp x stay incl. retired and new; NOT RETURNED rows kept with blank price; retired rows tagged RETIRED), 1,429 `east-refband`, 332 `east-ours` (Airbnb all-in incl. 1455; PriceLabs room rows incl. P01/P07/P09; AS SOLD rows; 18 P12 RECHECK rows), **48 `east-activity-check`**. After: 117,167 lines, every row 11 columns. "adults=" in URLs and "guests=" in sources are the search party only; no reservation guest data.
- **PriceLabs (read-only, 9 calls, all 200):** `get_user_logs` (listing; P12, P04, P01, P07, P09; 10-12 Dec); `get_listing_date_overrides` P12 and P04; `get_neighbourhood_data` detail for P12, P04, P01, P07 (saved to scratchpad `east12/dl/nd_*_detail.json`); `get_listing_prices` reason=true for P12 26 Dec and 15 Dec. **Process slip: the P01 and P07 `get_neighbourhood_data` calls were sent in one message (two in parallel), against the one-at-a-time rule; both read-only, both returned 200; every other call was single.** Smoobu not called (`reservations.csv` 12 Dec).

## What changed since 11 Dec (this batch)
**1. No new PriceLabs edit on any batch listing on 10-12 Dec** beyond Reyhan's P12 DSO of 10 Dec 18:35:15Z (`get_user_logs`, total 1). P12 and P04 overrides are unchanged (`get_listing_date_overrides`).

**2. P12 December fell -5 to -7% overnight because the occupancy step deepened (OBA -5% -> -10%), not because of an edit.** P12 `last_refreshed_at` **11 Dec 07:50:27Z** (the daytime refresh).
- Reason API **15 Dec 223** (was 236): base 299, seasonality -9% -> 273, demand -7% -> 253, **OBA -10% -> 228** (11 Dec: -5%), DSO -2% -> 223.
- Reason API **26 Dec 274** (was 303): seasonality -9% -> 271, demand **+7%** -> 290, **OBA -10% -> 261**, DSO +5% -> 274. Min stay 2 (listing override).
- In the same responses `user_price`/`booked_price` still read **236** (15 Dec) and **303** (26 Dec); `prices.csv` Smoobu shows 223 and 274, so the new prices reached Smoobu. Why the "Your Price" field lags: NOT VERIFIED.
- P12 booked next 30/60 **43% / 22%** (11 Dec 47% / 23%) vs market 39% / 27%.
- Airbnb followed: P12 cards fell £22-54 per stay (-3 to -5%), see Priority 1.

**3. P04: 10 Jan 133 -> 157 and 11 Jan 134 -> 159** (30-day OBA step, as on 9 Jan yesterday); Reyhan's **-5% is still on 2-31 Jan (min 3; updated 9 Dec 15:32:28Z)**. **Min stay 2 still on 13-15 Dec** (updated 8 Dec 17:16:39Z; `prices.csv` min_stay 2 on 13/14/15 Dec) and it starts **tomorrow**. December open nights -1 to -3 (13 Dec 160 -> 159; 23 Dec 173 -> 170).

**4. Activity check on the four comps not returned since 4 Dec (day 9).**
| Comp | Room page | 7 stays 15 Dec-4 Feb, party 1 then 2 | Decision |
|---|---|---|---|
| P01 852256049507701872 (2BR, sleeps 6) | loads (HTTP 200) | **0 of 7 bookable** | **Retired** (inactive by the "bookable in the next 60 days" rule); not replaced (10 comps left, P01 blocked) |
| P12 53017356 (2BR townhouse, sleeps 5) | loads (HTTP 200) | **0 of 7 bookable** | **Retired; replaced by 8483407** |
| P15 1371771992549776701 (1BR, sleeps 4) | loads | **bookable on 4 of 7** at party 1 (15-18 Dec £489, 18-21 Jan £502, 25-28 Jan £502, 1-4 Feb £535) | kept (active; not returned at search party 3) |
| P15 1528442618668335413 (1BR, sleeps 4) | loads | **bookable on 4 of 7** at party 1 (11-13 Jan £280, 18-21 / 25-28 Jan / 1-4 Feb £410); also returned today at party 3 on 11-13 Jan (£190/n) | kept (active) |
"Inactive" means not bookable on any sampled stay in the next 60 days; the hosts may have closed their calendars rather than delisted. Evidence rows: `east-activity-check` in `comps.csv`.

**5. Comps:** 316 of 394 like-for-like comp/stay prices within £1 of 11 Dec. Moves of £10 or more:
- **P12 1077363497194834681 -£13 to -£25/n** on December and New Year stays (15-18 Dec 200 -> 180; 18-20 Dec 212.5 -> 202.5; 31 Dec-2 Jan 287.5 -> 262.5); **1670196516322802487 210 -> 185** on 14-17, 15-17, 15-18 Dec. This is why the P12 15-18 Dec stored median fell 210 -> 185.
- P01 41905186 +£20 on 9-12 Jan; -£14 to -£70 on 18-30 Dec stays; 1418178473526356202 18-21 Dec 471 -> 361.33, 15-17 Dec 333 -> 316; 1316210326145130709 +£25-33 on 18-21 and 23-26 Dec; 27538942 18-21 Dec 382.67 -> 424.
- P04 1577633201778145138 -£10 on 9-11 and 10-12 Jan. P09 1376679869251315227 24-26 Dec 170 -> 159.5. P15 1617544963466664181 10-12 Jan 190 -> 170.5.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 12 Dec)
Market bands, not comps. "Ours" = PriceLabs room price (`prices.csv` 12 Dec; 12 Dec itself from `final_price`). Compsets: P12 NL 2-3BR (135); P04 NL 1-3BR (182); P01 NL 1-3BR (286); P07 NL 0-2BR (206). Percentiles interpolated from stay-average daily P25/P50/P75/P90.

| Ref | Summary 2BR/1BR P25/P50/P75/P90 (n) | Booked 30/60 vs market (`pl_kpis` 12 Dec) | Ours vs daily market (stay average); 11 Dec in brackets |
|---|---|---|---|
| P12 | 2BR 163/206/244/302 (120) | 43% / 22% vs 39% / 27% (11 Dec 47% / 23%) | **15-18 Dec £226 (164.7/210.7/259.7/313.3): P58** (P65); **18-21 Dec £247.33: P64** (P70); **21-24 Dec £247: P61** (P67); **23-26 Dec £255.67: P61** (P67); **26 Dec £274: P69**; 25 Dec £268: P64 (P70); **11-14 Jan £196.33 (151.3/180.0/236.7/313.7): P57** (P57) |
| P04 | 2BR 143/173/213/235 (91) | 53% / 27% vs 26% / 16% (11 Dec 60% / 30%) | **13-16 Dec £157.67 (127.0/160.0/201.3/241.3): P48** (P49); 13-15 Dec £158: P49; **20-24 Dec £170: P51** (P54); 4-7 Jan £160.67: P56 (P57); 9-12 Jan £157: P53 (P42); **10 Jan £157: P54; 11 Jan £159: P55**; 10-13 Jan £151.33: P50; **11-14 Jan £145.67: P46** (P40); 18-21 Jan £139.67: P40 (P39); 25-28 Jan £137.67: P38 (P40) |
| P01 | 2BR 215/262/319/412 (145) | 100% / 100% vs 36% / 24% (blocked) | 12-14 Dec £209.50: P41; 15-17 Dec £191: P31; 18-20 Dec £233: P51 (P52); 11-13 Jan £182.50: P42 |
| P07 | 1BR 102/124/145/177 (94) | 100% / 100% vs 27% / 18% (blocked) | 12 Dec £186: **P72** (P75); 15-17 Dec £181.50: P75 (P76); 18-20 Dec £239: **P86**; 11-13 Jan £194: **P85**; 10-12 Jan £190.50: P84 (P82) |

## Priority 1: P12 Mile End
- **Is Airbnb still offering P12 from 15 Dec? Yes, eighth day.** 14 of 18 rechecks (07:06:00-07:06:33Z) return Airbnb 1414703602412646285 at 4.27 (15) as bookable: 15-18 Dec **£669** (11 Dec £701), 18-21 Dec **£718** from £818 (£750), 21-24 Dec **£717** (£749), 23-26 Dec **£737** from £841 (£767), 24-27 Dec £756 (£798), 26-28 Dec £570 (£592), 17-20 Dec £719 (£751), 19-22 Dec £715 (£747), 15-20 Dec £1,057 (£1,111), 6-9 Jan £644 (£637), 8-11 Jan £672 (£687), 10-13 Jan £690 (£679), **11-14 Jan £681** (£679), 18-21 Jan £692 (£695). Not returned, all explained: 13-16 and 14-17 Dec (13-14 Dec booked: Booking.com 7-15 Dec), 7-9 and 11-13 Jan (2 nights vs min 3). `reservations.csv` P12 unchanged.
- **Quality:** `quality_premium(4.27, 4.835)` = **-0.15** (cap). Ours 4.27 from 15 reviews; comp median 4.835 from 26 (gap -11; retired 53017356 excluded, 8483407 included). **Supported: comp median x 0.85-1.00.**
- **`recommend`:** 30 days **hold** ("in line with market at P50"); 60 days **fix-listing** ("behind market -5% while already at P50"). The 60-day result is new today (22% vs 27%; yesterday 23% vs 27% gave hold): the evidence for P12 beyond 30 days points at conversion/visibility, not price.
- **Handback-aware view:** none of the asked nights is ours; nothing proposed.

### Asked stays: price percentile vs like-for-like comps (Airbnb cards 12 Dec)
| Stay | Ours Airbnb all-in £/n (11 Dec) | Room PL = Smoobu (11 Dec) | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room: stored / band | Market pctl (room) | Evidence (continuing) |
|---|---|---|---|---|---|---|---|
| **15-18 Dec** | **223.00** (£669) (233.67) | 223/219/236 (236/235/249) | 185 (5), **+20.5%, P60** | 218 (15), **+2.3%, P53** | 159-187 (-29% to -17%) / 188-221 (-17% to -2%) | P58 | **about -5%** (band top -2%; stored lower after two comps cut £20-25) |
| **18-21 Dec** | **239.33** (£718 from £818) (250.00) | 253/254/235 (266/270/248) | 272.67 (2), **-12.2%, P50** | 319.67 (8), **-25.1%, P25** | 240-282 (-3% to +14%) / 281-330 (+14% to +34%) | P64 | **about +5% to +10%** (both ranges reach +14%; stored n 2) |
| **21-24 Dec** | **239.00** (£717) (249.67) | 249/243/249 (262/258/263) | 250 (3), **-4.4%, P33** | 241.33 (10), **-1.0%, P50** | 220-258 (-11% to +5%) / 212-249 (-14% to +1%) | P61 | **hold** |
| **23-26 Dec** | **245.67** (£737 from £841) (255.67) | 249/250/**268** (263/263/280) | 269.67 (3), **-8.9%, P0** | 270.67 (13), **-9.2%, P31** | 239-281 (-7% to +10%) / 239-282 (-6% to +10%) | P61 | **hold to +5%** (both sources agree) |
| **26 Dec (26-28 Dec)** | 285.00 (£570) (296.00) | **274**/307 (303/307) | 262.5 (1), +8.6%, P100 | 296 (7), -3.7%, P43 | n 1 / 256-302 (-12% to +4%) | P69 (26 Dec) | **hold** (274 inside the band range) |
| **11-14 Jan** | **227.00** (£681) (226.33) | 193/195/201 (192/194/201) | 222.5 (6), **+2.0%, P67** | 224 (26), **+1.3%, P58** | 164-192 (-17% to -2%) / 165-194 (-16% to -1%) | P57 | **about -5%** (unchanged) |
| 24-27 Dec | 252.00 (266.00) | 250/268/274 | 316.66 (2), -20.4%, P50 | 289.16 (10), -12.9%, P30 | +7% to +26% / -2% to +15% | | hold to +5% |
| 16-19 Dec | 230.67 (241.33) | 219/236/253 | 286 (3), -19.3%, P33 | 270.67 (12), -14.8%, P25 | +5% to +24% / 0% to +17% | | +5% |
| 6-9 Jan | 214.67 (212.33) | 215/212/218 | 253.5 (4), -15.3%, P0 | 230.33 (22), -6.8%, P32 | 0% to +18% / -9% to +7% | | hold |

- Stored comps on the asked stays (all-in £/n): 15-18 Dec 161.67 / 180 / 185 / 282 / 291.67; 18-21 Dec 193.33 / 352; 21-24 Dec 178 / 250 / 346.67; 23-26 Dec 250 / 269.67 (new 8483407) / 365; 11-14 Jan 141.67 / 185.67 (new) / 220 / 225 / 282 / 346.67.
- **Net (continuing):** 15-18 Dec still a little high (about -5%; the overnight OBA step took -5.5%); 18-21 Dec now low after the cut (about +5-10%); 21-26 Dec in line (hold; 23-26 up to +5%); 26 Dec 274 supported; January high (about -5%). Overall the overnight December cut went slightly too far on 18-26 Dec and not quite far enough on 15-18 Dec.
- Sold stays unchanged: Booking.com 7-15 Dec £189.03/n room and 28 Dec-6 Jan £205.90/n.

## Priority 2: P04 Barking
- **13-16 Dec:** room 159/157/157 (11 Dec 160/158/157); **min stay 2 still on 13-15 Dec and starts tomorrow** (confirm or revert, day 4). **20-24 Dec:** room 170/171/169/170 (171/172/170/173). **January:** Reyhan's **-5% still on** (2-31 Jan, min 3); 10 Jan 133 -> 157, 11 Jan 134 -> 159 after the 30-day OBA step.
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews; stored comp median 4.83 from 30 (gap -18). **Supported: -15% to 0% vs comp median.**
- **Booked next 30/60:** **53% / 27%** vs market 26% / 16%. `recommend` = **raise +10%** at both horizons (median stored percentile P18).

### Asked stays (Airbnb cards 12 Dec): price percentile vs like-for-like comps
| Stay | Ours, 1657 all-in £/n (11 Dec) | Room PL = Smoobu (11 Dec) | Stored median (n), vs, pctl | Band op median (n), vs, pctl | Supported room: stored / band | Market pctl |
|---|---|---|---|---|---|---|
| **13-16 Dec** | **168.00** (£504 from £568) (168.67) | 159/157/157 (160/158/157) | 222 (3: 179.33 / 222 / 270), **-24.3%, P0** | 230 (5), -27.0%, P0 | **177-208 (+12% to +32%)** / 183-216 (+16% to +37%) | P48 |
| 13-15 Dec (2 n, min 2) | 185.50 (£371 from £414) (186.50) | 159/157 | 222 (3), -16.4%, P0 | 230 (5), -19.3%, P0 | 161-189 (+2% to +20%) / +5% to +24% | P49 |
| 14-16 Dec (2 n) | 185.00 (£370) (185.00) | 157/157 | 211.5 (4), -12.5%, P25 | 226 (6), -18.1%, P17 | -3% to +14% / +4% to +22% | |
| **20-24 Dec** | **165.75** (£663) (166.75) | 170/171/169/170 (171/172/170/173) | 222 (1), **-25.3%, P0** | 222 (3), -25.3%, P33 | **194-228 (+14% to +34%)** (n 1-3, thin) | P51 |
| 20-23 Dec | 177.67 (£533) (178.33) | 170/171/169 | 222 (1), -20.0%, P0 | 222 (3), -20.0%, P33 | +6% to +25% | |
| 21-24 Dec | 177.67 (£533 from £601) (178.67) | 171/169/170 | 222 (1), -20.0%, P0 | 178.67 (5), -0.6%, P40 | +6% to +25% / -15% to +1% | |
| 4-7 Jan | 170.33 (£511 from £576) (169.67) | 164/159/159 | 203.33 (5), -16.2%, P20 | 155 (13), +9.9%, P54 | +1% to +19% / -23% to -9% | P56 |
| 6-9 Jan | 167.67 (£503 from £566) (167.00) | 159/156/156 | 201.67 (7), -16.9%, P29 | 167.33 (15), +0.2%, P53 | +2% to +20% / -15% to 0% | |
| 7-10 Jan | 167.00 (£501 from £564) (173.33) | 156/156/156 | 199 (7), -16.1%, P14 | 165 (14), +1.2%, P50 | +1% to +19% / -16% to -1% | |
| **9-12 Jan** | **182.00** (£546) (174.00) | 156/**157**/**159** (155/133/134) | 212 (6), **-14.2%, P17** | 197.83 (12), -8.0%, P42 | -1% to +16% / -8% to +9% | P53 |
| 10-12 / 11-13 Jan (30 days out) | not sellable (2 n vs min 3) | 157/159/138 | 202 (5) | 199 / 202 (8-9) | | P50 (10-13 Jan) |
| **11-14 Jan** | **178.67** (£536) (171.00) | **159**/138/140 (134/138/140) | 203.33 (5), **-12.1%, P20** | 199 (11), -10.2%, P36 | -3% to +14% / -5% to +11% | P46 |
| 18-21 Jan | 173.33 (£520) (171.67) | 138/139/142 | 199 (5), -12.9%, P40 | 175 (12), -1.0%, P50 | -2% to +15% / -14% to +1% | P40 |
| 25-28 Jan | 171.33 (£514) (171.67) | 139/137/137 | 199 (7), -13.9%, P29 | 192 (14), -10.8%, P43 | -1% to +16% / -5% to +12% | P38 |
| 4-11 Jan (7 n, weekly 15% in) | 137.00 (£959 from £1,139) (134.00) | 164/159/159/156/156/156/157 | 172.43 (5), -20.5%, P20 | 132.57 (15), +3.3%, P53 | +7% to +26% / -18% to -3% | |

**What the evidence supports (12 Dec):**
- **13-16 Dec: about +12%** (the bottom of the stored range; both sources start at +12-16%; first night is tomorrow). -24% vs stored (n 3), -27% vs band (n 5); market P48.
- **20-24 Dec: about +6% to +14%** (was +13-15%). Stored n 1 and band op n 3 say +14% to +34%; the 21-24 Dec band (n 5) says -15% to +1%. Thin and split, so the lower end.
- **January: removing Reyhan's -5% (about +5%) is supported from 9 Jan on** (9-14 and 25-28 Jan: stored -3% to +16%, band -8% to +12%), **not on 4-8 Jan** (band -23% to 0%; stored +1% to +20%). 18-21 Jan: stored yes, band no (-14% to +1%). For Corentin: confirm or revert the -5%.
- `recommend` +10% (P18) is consistent with 13-16 Dec and the top of the 20-24 Dec range; for January only partly (stored yes, band mixed).

### Unsynced Airbnb 1455876748739910219 (asked)
| Stay | 1455 Airbnb total (£/n all-in) | Status 12 Dec (07:06-07:27Z) | Our nights (1657; `reservations.csv` 12 Dec) |
|---|---|---|---|
| **12-14 Dec (new)** | **£471** from £532 (235.50) | **bookable** | **12 Dec BOOKED (Airbnb 10-13 Dec, made 27 Nov), in stay now** |
| **16-20 Dec** | **£764** (191.00) | **bookable** | **BOOKED (Airbnb 16-20 Dec, made 30 Nov)** |
| 15-19 / 16-19 / 17-20 / **18-20 Dec** | £748 / £595 / £608 / **£451** | bookable | booked nights 16-19 Dec |
| **2-4 Jan / 3-5 Jan** | **£452 / £420** | **bookable** | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)** |
| 13-15 / 13-16 / 14-16 / 14-17 / 15-17 Dec | £422 / £575 / £422 / £578 / £428 (unchanged) | bookable | open; 1657 sells 13-15 £371, 13-16 £504, 14-16 £370 |
| any stay with a night 19 Dec-1 Jan | n/a | **not returned (18th day)** | 20-24 Dec open on 1657 (£663) |
| **January:** 4-6 / 4-7 / 5-7 / 5-8 / 6-8 / 6-9 / 7-9 / **7-10** / **8-10** / **8-11** / **9-11** / **9-12** / 10-12 / **11-13 (new)** / 11-14 / 15-17 / 18-21 / 22-24 / 25-28 Jan; 4-11 Jan | £414 / £562 / £414 / £556 / £409 / £550 / £403 / **£543** (568) / **£401** (426) / **£566** (591) / **£425** (450) / **£591** (616) / £451 / **£453** / £623 / £453 / £616 / £459 / £618; £1,185 from £1,303 | **bookable** | all open on 1657 (min 3) |

- **Is 1455 still selling the booked Dec/Jan nights? Yes (day 43).** 12-14 Dec £471 covers tonight (booked on 1657); 16-20 Dec £764, 18-20 Dec £451, 2-4 Jan £452 unchanged. Nights to close on 1455: **12 Dec, 16-19 Dec, 2-3 Jan**.
- **January: every night open and bookable on 1455**; a booking there would not reach Smoobu. Stays containing 9-10 Jan fell **£25** overnight (5 stays).
- **Price position:** `quality_premium(4.69, 4.83)` = **-0.056** -> **about -6% vs comp median**. 1455 vs stored: 13-16 Dec -13.7% (P0); 4-7 Jan -7.9%; 9-12 Jan -7.1%; 11-14 Jan +2.1%; 25-28 Jan +3.5%. It asks 8-16% more than 1657 on shared stays (13-16 Dec £575 vs £504, +14.1%; 9-12 Jan £591 vs £546, +8.2%; 11-14 Jan £623 vs £536, +16.2%). **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich (blocked on purpose; numbers only)
- `prices.csv` 12 Dec, every night `Blocked`: 12 Dec **186** (PriceLabs `final_price`; 11 Dec file 191), 13 Dec 179 -> 175, 15-17 Dec 180/183 (182/186), 18-19 Dec 232/246 (242/252), 28-31 Dec **293-311** (302-318), 11-13 Jan 190/198 (184/195), 15-16 Jan 217/229 -> 193/202. No P07 PriceLabs log on 10-12 Dec.
- **Like-for-like comps: NOT AVAILABLE** (no stored set). 1BR band within 1.0 km, search party 3: 12-13 Dec n 0; 12-14 Dec n 1 (£241.50); 15-17 Dec n 5, median **£172**; **11-13 Jan n 5, median £172**; 10-12 Jan n 5, £172; 9-11 Jan n 5, £176.50.
- **PriceLabs market only (labelled):** 12 Dec **P72**, 15-17 Dec P75, 18-20 Dec **P86**, 11-13 Jan **P85**, 10-12 Jan P84. Nothing proposed (policy).

## Priority 4: P01 Bowsprit Point (blocked; numbers only)
- **Still `Blocked`.** Room 13 Dec 205 (210); 18/19/20 Dec **227/239/208** (229/246/216); 30-31 Dec 381/381 -> **372/372**; 11-12 Jan 177/188. Not returned on Airbnb. No P01 log on 10-12 Dec.
- Comps (10 after retiring 852256049507701872): 12-14 Dec stored £294 (n 1), band £310 (n 3); 15-17 Dec stored £312.50 (n 4); 18-20 Dec stored **£406.50** (n 3), band £377 (n 5); 18-21 Dec stored £344.33 (n 7); **11-13 Jan stored £257 (n 3), band £237.50 (n 21)**; 10-12 Jan £266 (n 4).
- `quality_premium(4.75, 4.825)` = -0.03 (4 reviews): about -3% vs median. Market P41 (12-14 Dec), P51 (18-20 Dec), P42 (11-13 Jan). Nothing proposed; nights after 20 Dec are after the handback (policy).

## Priority 5: P09 Torrent Lodge (handed back; numbers only)
- Stored medians: 12-14 Dec £166.50 (n 2), 15-17 Dec £166.50 (n 4), 18-20 Dec £168 (n 3), 10-12 Jan £174.50 (n 2), **11-13 Jan £200.50 (n 1; band £164, n 11)**.
- Room (Blocked): 15-17 Dec 133/131; 18-19 Dec 158/175; 11-12 Jan 132/128; 30-31 Dec 259/271 (264/280).
- `quality_premium(5.0, 4.535)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours (Airbnb all-in £/n) | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (blocked) | stored 257-406.5 (n 1-7) | n/a; market P41-P51 | 4.75 vs 4.825 | 4 vs 32.5 (-28.5) | -0.03 | 100%/100% vs 36%/24% | raise-signal | about -3% vs median (numbers only) |
| P04 (synced 1657) | 13-16 Dec 168; 13-15 Dec 185.50; 20-24 Dec 165.75; 9-12 Jan 182; 11-14 Jan 178.67; 25-28 Jan 171.33 | stored 199-222 (n 1-7) | **P0 in December; P14-P40 in January** | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 53%/27% vs 26%/16% | raise +10% (both) | **-15% to 0% vs median: 13-16 Dec about +12%; 20-24 Dec about +6-14%; January remove Reyhan's -5% from 9 Jan on, hold 4-8 Jan** |
| P04 unsynced 1455 | 169-236 on 12 Dec-28 Jan (169 = 7-night 4-11 Jan), incl. booked 12-14 Dec 235.50, 16-20 Dec 191, 2-4 Jan 226 | | -14% to +4% vs stored | 4.69 | 26 | -0.056 | | | about -6% vs median (where it sits); **close 12 Dec, 16-19 Dec, 2-3 Jan now**; January open: map, close or unlist |
| P07 | blocked on purpose; room 12/13 Dec 186/175 | comps NOT AVAILABLE; 1BR band £172-176.50 | market P72-P86 (PriceLabs) | n/a | n/a | n/a | 100%/100% (blocked) | n/a | nothing proposed (policy) |
| P09 | handed back | 166.50-200.50 (n 1-4) | n/a | 5.0 vs 4.535 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 37%/24% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable from 15 Dec (day 8)**: 15-18 Dec 223; 18-21 Dec 239.33; 21-24 Dec 239; 23-26 Dec 245.67; 11-14 Jan 227 | stored 185-272.67 (n 2-6); band 218-319.67 (n 8-26) | stored P0-P67; band P25-P58 | 4.27 vs 4.835 | 15 vs 26 (-11) | -0.15 | 43%/22% vs 39%/27% | **hold** (30) / **fix-listing** (60) | **Handback-aware: nothing after 13 Dec is ours. Continuing: 15-18 Dec about -5%; 18-21 Dec about +5-10%; 21-24 Dec hold; 23-26 Dec hold to +5%; 26 Dec 274 hold; 11-14 Jan about -5%** |
| P15 | no listing of ours | 11-13 Jan stored £174.25 (n 6); 15-17 Dec £138.50 (n 3) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 12 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | Still unconfirmed (day 10). Airbnb sells P12 from 15 Dec (14 of 18 rechecks bookable; the 4 misses are booked nights or min stay). No new edit since 10 Dec 18:35:15Z. For Corentin: confirm handback or continuing; if continuing, confirm or revert Reyhan's 10-20 Dec -2%. |
| P12 overnight cut | OBA -5% -> -10% at the 11 Dec 07:50Z refresh (15 Dec 236 -> 223; 26 Dec 303 -> 274). Inside the supported range on 21-26 Dec; slightly too deep on 18-21 Dec; not quite deep enough on 15-18 Dec. |
| **t-p04-doublebook** | **Not fixed (day 43).** 1455 still sells booked 12-14 Dec (£471), 16-20 Dec (£764), 18-20 Dec (£451), 2-4 Jan (£452). Closed 19 Dec-1 Jan (day 18). Open across January (new 11-13 Jan £453). |
| **a-reyhan / P04** | Min 2 on 13-15 Dec still live and starts tomorrow (policy min 3): confirm or revert (day 4). January DSO -5% still on; evidence supports removing it from 9 Jan on, not on 4-8 Jan: confirm or revert. |
| P04 10-11 Jan | 133/134 -> 157/159: OBA 30-day step; DSO -5% still applied. Now P54-P55 vs market. |
| Comp sets | **Two comps retired as inactive (P01 852256049507701872, P12 53017356); P12 replacement 8483407 added.** P15's two long-missing comps confirmed active and kept. |
| P01 / P07 / P09 | Blocked / handed back; numbers only. |

## Comp tables
Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-12 07:06:01-07:27:37Z. "11 Dec x" = same comp and stay on 11 Dec where it differs by more than £1. `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable). Full source for every row: `data/snapshots/2026-12-12/comps.csv` (`comp-east`, `east-refband`, `east-ours`, `east-activity-check`), each row with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators from listing-page reads on 25 Oct-15 Nov (8483407: 12 Dec).

### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 12 Dec-14 Dec | 11 Jan-13 Jan | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 27 Dec-29 Dec | 27 Dec-30 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | – | 205 | – | – | – | – | – | – | – | – | – | – | – | 240 | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 294 | 257* | 309* | 257* (11 Dec 237) | 262 (11 Dec 242) | 249 | 252 | 257 | 244 | 232* | 297 | 374 | 497 (11 Dec 494) | 727 (11 Dec 724) | 334 (11 Dec 362) | 319 (11 Dec 344) | 369 | 369 (11 Dec 385.67) | 369 | 377 (11 Dec 397) | 432 (11 Dec 502) | 344.33 (11 Dec 357.67) | 364 (11 Dec 359) | 677 (11 Dec 742) | 723 (11 Dec 764.33) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (175) | none listed | – | 220 | – | 219* | 237 | 255 | 235 | 214.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.85 (59) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 341 (11 Dec 308) | – | – | – | 318.33 (11 Dec 293.33) | – | – | – |
| [852256049507701872](https://www.airbnb.co.uk/rooms/852256049507701872) | 0.56 (earlier read) | 6 | 4.6 (30) | **RETIRED 12 Dec (inactive)**; Lift/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 382.67 | – | – | – | 424 (11 Dec 382.67) | – | – | 382.67 |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.95 (22) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | – | 316 (11 Dec 333) | 346 | 346 | 346 | 346 | 346 | 346 | – | – | – | – | – | – | – | – | – | – | 406.5 | – | 361.33 (11 Dec 471) | 367 | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 (earlier read) | 4 | 4.45 (20) | Lift/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.84 (19) | Lift | – | 275 | 295 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | – | – | – | – | – | 335 | – | – | – | – | – | – | 345 | 336.67 |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (47) | Lift/patio or balcony/Superhost/Guest fav | – | – | 405.5 | – | – | – | 375 | – | – | – | – | – | – | – | – | – | 497.5 | 518.33 | 441 | 441 | 509 | 433 | 441 | – | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 281 | – | – | – | 281* | – | – | 281 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **294** (1) | **257** (3) | **312.5** (4) | **266** (4) | **268.5** (4) | **265** (4) | **275** (5) | **266** (4) | **275** (3) | **232** (3) | **286** (2) | **374** (1) | **497** (1) | **727** (1) | **334** (1) | **319** (1) | **369** (3) | **369** (5) | **405** (2) | **406.5** (3) | **470.5** (2) | **344.33** (7) | **367** (3) | **511** (2) | **359.67** (4) |
| **Band median (n)** | | | | | 310 (3) | 237.5 (21) | 305.5 (10) | 247 (19) | 254.25 (22) | 255.25 (20) | 252 (23) | 247 (22) | 247 (23) | 237 (21) | 276.25 (16) | 276.25 (14) | 326 (7) | 558.5 (2) | 390 (5) | 409.5 (4) | 376 (9) | 337.16 (18) | 326 (7) | 377 (5) | 432 (5) | 326 (14) | 364 (5) | 390 (7) | 393.33 (9) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 12 Dec-14 Dec | 11 Jan-13 Jan | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 13 Dec-15 Dec | 13 Dec-16 Dec | 14 Dec-16 Dec | 14 Dec-17 Dec | 15 Dec-19 Dec | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 21 Dec-23 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 11 Jan-14 Jan | 15 Jan-17 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 22 Dec-24 Dec | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 18 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 243 (11 Dec 252) | – | 236 | – | – | 236 | – | – | 244.33 | – | 252.33 | 252.33 | 244.33 | 236 |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | 300 | 225 | 270 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | – | – | – | – | – | – | 270 | – | 270 | 270 | 270 | 270 | 270 | 270 | 270 | 270 | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 202.57 | 225 | 225 | – | 225* | 225 | 225 | 225* |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (30) | Free parking/Superhost/Guest fav | – | – | 110 (11 Dec 119) | – | – | – | – | – | – | – | – | 143.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 122.67 | – | – | – | 129.67 (11 Dec 132.33) | 106.43 | 124 (11 Dec 122.33) | 125 (11 Dec 123) | – | 126 (11 Dec 124.67) | 125.67 | – | 134.67 (11 Dec 136) |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | 205 | 175 (11 Dec 180) | 215 (11 Dec 205) | 239* (11 Dec 229) | 241.5 | 217.5 | 205 | 205 | 205 | 205 | 215 | 225 | – | – | – | – | – | – | – | – | – | – | 175 (11 Dec 180) | 173.33 (11 Dec 178.33) | – | – | – | – | – | – | – | – | – | – | 203.33 | 203.33 | – | 230.5 | 203.33 | 172.43 | 203.33 | 211.67 | – | 227.67 | 234.33 (11 Dec 227.67) | 226 (11 Dec 219.33) | – |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | 199 | 222 | 199 | 199 | 199 | 199 | 203 | 207 | 207 | 207 | – | – | – | – | – | 228 | – | 222 | 222 | – | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | 222 | – | 207 | 199 | 199 | 199 | 199 | 189.43* | 204.33 | 201.67 | 222 | 199 | 199 | 199 | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.84 (31) | Parking (in name) | – | 170.5 | – | 178.5 (11 Dec 177) | 187 (11 Dec 191) | 187 (11 Dec 196) | 179 (11 Dec 182) | 170.5 (11 Dec 177) | 170.5 (11 Dec 177) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 161.67 (11 Dec 168) | – | – | 161.67 (11 Dec 168) | – | 161.67 (11 Dec 168) | 167.33 (11 Dec 171.33) | – | 172.67 (11 Dec 180.67) | 178 (11 Dec 180.67) | 172.67 (11 Dec 177.33) | 161.67 (11 Dec 168) |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 5.0 (19) | Free street parking/Superhost | 189 | 202 | 201 | 202 | 209.5 | 217 | 209.5 | 202 | 202 | 202 | 212 | 222 | – | – | – | – | – | – | – | – | – | 193.5 (11 Dec 201) | 179.33 (11 Dec 184.33) | 201 | 184.33 | – | – | – | – | – | – | – | – | – | – | 185.33 | – | – | – | 185.33 | 155 | 185.33 | 190.33 | – | 195.33 | 195.33 | 190.33 | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **185.5** | **168** | **185** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **177.67** | **165.75** | **177.67** | not bookable | not bookable | **170.33** | **178.67** | not bookable | not bookable | **171.33** | **137** | **168.33** | **167.67** | not bookable | **167** | **174** | **182** | **173.33** |
| 1455876748739910219 (unsynced, ours) | | | | | **235.5** | **226.5** | **214** | **225.5** | **212.5** | **200.5** | **201.5** | **204.5** | **207** | **207** | **210** | **226** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **225.5** | not bookable | **211** | **191.67** | **211** | **192.67** | **187** | **191** | **198.33** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **187.33** | **207.67** | **226.5** | **229.5** | **206** | **169.29** | **185.33** | **183.33** | not bookable | **181** | **188.67** | **197** | **205.33** |
| **Comp median (n)** | | | | | **244.5** (2) | **202** (5) | **201** (5) | **202** (5) | **209.5** (5) | **217** (5) | **209.5** (5) | **203** (5) | **205** (5) | **206** (4) | **209.5** (4) | **218.5** (4) | **225** (2) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | **222** (1) | **246** (2) | n/a (0) | **222** (3) | **222** (3) | **211.5** (4) | **203.17** (4) | **246** (2) | **246** (2) | **246** (2) | **246** (2) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **222** (1) | **243** (1) | **203.33** (5) | **203.33** (5) | **212** (2) | **225** (3) | **199** (7) | **172.43** (5) | **194.33** (6) | **201.67** (7) | **222** (1) | **199** (7) | **199** (7) | **212** (6) | **199** (5) |
| **Band median (n)** | | | | | 300 (1) | 202 (8) | 210 (9) | 199 (9) | 199 (9) | 204.5 (8) | 199 (9) | 203 (9) | 205 (9) | 206 (8) | 205 (7) | 168 (8) | 204.5 (5) | n/a (0) | 177 (1) | 174 (3) | 198 (4) | 197.83 (2) | 222 (3) | 222 (3) | 192 (1) | 230 (5) | 230 (5) | 226 (6) | 226 (6) | 190 (7) | 219.69 (4) | 209.33 (6) | 231 (4) | 222 (3) | 222 (3) | 222 (3) | 178.67 (5) | 180 (5) | 222.67 (3) | 155 (13) | 199 (11) | 178.5 (8) | 196.75 (10) | 192 (14) | 132.57 (15) | 167.33 (13) | 167.33 (15) | 203.25 (6) | 165 (14) | 172.67 (15) | 197.83 (12) | 175 (12) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-16.4%) | P0 (-24.3%) | P25 (-12.5%) | – | – | – | – | – | – | P0 (-20.0%) | P0 (-25.3%) | P0 (-20.0%) | – | – | P20 (-16.2%) | P20 (-12.1%) | – | – | P28 (-13.9%) | P20 (-20.5%) | P33 (-13.4%) | P28 (-16.9%) | – | P14 (-16.1%) | P14 (-12.6%) | P17 (-14.2%) | P40 (-12.9%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 12 Dec-14 Dec | 11 Jan-13 Jan | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | – | 168 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 168 | 168 | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 165 | – | 165 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 165 | 165 | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | 148.5* (11 Dec 143.5) | – | – | 161.5* | – | – | – | – | – | – | – | – | 159.5* (11 Dec 170) | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | – | 200.5 | 248.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5* | 200.5* | 200.5 | – | – | – | 248.5 | 248.5 | 248.5 | 244.67 | 248.5* | 248.5* | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | – | 157.5 | – | – | – | – | – | – | – | – | 158 (11 Dec 161) | – | – | 203 (11 Dec 210.5) | 190 (11 Dec 199.5) | 178.5 (11 Dec 187.5) | 166 (11 Dec 175) | – | – | 211.5 (11 Dec 221) |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.65 (17) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 242.67 (11 Dec 244.67) | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **166.5** (2) | **200.5** (1) | **166.5** (4) | **174.5** (2) | **200.5** (1) | **200.5** (1) | **181** (2) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **158** (1) | n/a (0) | n/a (0) | **225.75** (2) | **190** (3) | **213.5** (2) | **242.67** (3) | **168** (3) | **168** (3) | **211.5** (1) |
| **Band median (n)** | | | | | 166.5 (2) | 164 (11) | 157.5 (9) | 157 (12) | 171.5 (11) | 176.75 (10) | 193.5 (7) | 174.5 (9) | 157 (10) | 130 (8) | 130 (8) | 166.25 (6) | 202 (3) | 230.5 (2) | 213 (5) | 210.5 (6) | 178.5 (5) | 166 (7) | 171.75 (8) | 166.5 (4) | 211.5 (3) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 12 Dec-14 Dec | 11 Jan-13 Jan | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec | 14 Dec-17 Dec | 15 Dec-18 Dec | 15 Dec-20 Dec | 16 Dec-19 Dec | 14 Dec-21 Dec | 18 Dec-21 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 11 Jan-14 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | 187.5 | 237.5 | 192.5 (11 Dec 212.5) | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5* | 255 | 267.5* (11 Dec 280) | 262.5 (11 Dec 287.5) | 262.5* (11 Dec 287.5) | 262.5 | 262.5 | 262.5 | 250 | 237.5 | 202.5 (11 Dec 212.5) | 262.5 (11 Dec 275) | 180 (11 Dec 200) | 180 (11 Dec 200) | 174* (11 Dec 190) | 180 (11 Dec 200) | 163.43 (11 Dec 177) | 193.33 (11 Dec 200) | 216.67* | 250 | 250* | 217.89 (11 Dec 233.78) | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 365* | – | – | – | 283* (11 Dec 291.67) | 291.67 | 310.2 | 316 | 258.71 | 352 | 346 | 346.67 | 383.33 | – | 352.67 | 346.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (81) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 157 | 161.67 (11 Dec 158.67) | – | – | – | – | – | 178 (11 Dec 180.33) | – | – | – | 141.67 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.86 (21) | Superhost/Guest fav | – | – | 185 (11 Dec 210) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 185 (11 Dec 210) | 185 (11 Dec 210) | – | – | – | – | – | – | – | – | 225 | 220 |
| [53017356](https://www.airbnb.co.uk/rooms/53017356) | 0.92 (earlier read) | 5 | 4.92 (121) | **RETIRED 12 Dec (inactive)**; Superhost/balcony/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | – | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035* | 1032.33* | 1035 | 1035 | 1035 | 1032.33 | 1032.33 | 1030.2 | 1032.33 | 879.29 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 878.78 | 1032.33 | 1032.33 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | – | 282 | – | 282 | 282 | 282 | 282 | 282 | 282 | – | – | – | – | – | – | – | – | 282 | – | – | 282 | 282 | – | 286 (11 Dec 287.67) | – | – | – | – | – | – | 282 | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); listing page: no air conditioning | – | 195.5 | 243.5 | 195.5 | 206 | – | – | – | – | – | – | – | – | – | – | 279.5 | 279.5 | 269.67 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 185.67 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **245.67** | not bookable | not bookable | **285** | not bookable | **223** | **211.4** | **230.67** | not bookable | **239.33** | **238.33** | **239** | **252** | not bookable | **214.67** | **227** |
| **Comp median (n)** | | | | | **187.5** (1) | **216.5** (2) | **218** (4) | **216.5** (2) | **237.5** (3) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **255** (1) | **267.5** (1) | **262.5** (1) | **262.5** (1) | **262.5** (1) | **271** (2) | **271** (2) | **269.67** (3) | **259.75** (2) | **202.5** (1) | **262.5** (1) | **185** (5) | **185** (5) | **242.1** (2) | **286** (3) | **211.07** (2) | **272.67** (2) | **281.33** (2) | **250** (3) | **316.66** (2) | **217.89** (1) | **253.5** (4) | **222.5** (6) |
| **Band median (n)** | | | | | 265 (2) | 237.5 (17) | 234.5 (13) | 222.5 (17) | 241.25 (20) | 251.5 (18) | 237.5 (13) | 248.5 (17) | 253 (13) | 253.5 (15) | 254.75 (12) | 276.75 (12) | 313 (12) | 382.5 (6) | 302.5 (9) | 279.5 (11) | 279.5 (11) | 270.67 (13) | 273.5 (9) | 303.5 (6) | 296 (7) | 203.5 (12) | 218 (15) | 241.8 (9) | 270.67 (12) | 247.07 (12) | 319.67 (8) | 314.84 (6) | 241.33 (10) | 289.16 (10) | 259.56 (9) | 230.33 (22) | 224 (26) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-8.9%) | – | – | P100 (+8.6%) | – | P60 (+20.5%) | P50 (-12.7%) | P33 (-19.3%) | – | P50 (-12.2%) | P50 (-15.3%) | P33 (-4.4%) | P50 (-20.4%) | – | P0 (-15.3%) | P67 (+2.0%) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no Airbnb listing id of ours on file); reference band only, 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 12 Dec-13 Dec | 12 Dec-14 Dec | 15 Dec-17 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 172 (5) | 172 (5) | 176.5 (5) | n/a (0) | 241.5 (1) | 172 (5) | 176.5 (5) | 176.5 (5) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 12 Dec-14 Dec | 11 Jan-13 Jan | 15 Dec-17 Dec | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 18 Dec-20 Dec | 26 Dec-28 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | 190 | – | 170.5* (11 Dec 190) | 183 | 195.5 | 183* | 170.5* | 170.5 | 170.5 | 170.5 | 183 | – | – | – | – | – | – | – | – | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.77 (earlier read) | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | – | 135 | 135* | 135* | 147.5* | 160 | 147.5 | 135 | 135 | 135 | 135 | 147.5 | 160 | – | – | – | 135 | – | – | – | – |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | – | 167.5 | – | 167.5* | 167.5 | 167.5 | 167.5 | 167.5* | 167.5 | 167.5 | 167.5* | – | – | – | – | 167.5 | 167.5 | 159.67 | 167.5 | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | 181 | 145 | 181* | 181 | 181 | 181 | 181 | 181 | 181 | 181 | 181 | – | – | – | 145 | – | – | – | – | – |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (206) | Garden view/Lift/Paid parking off/Superhost | – | 122.5 | 138.5 | 124* | 125.5* | 125.5 | 124 | 122.5 | 122.5 | 122.5 | 149 | 175.5 | – | – | – | – | – | – | – | – | – |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 | 4 | 4.64 (14) | Lift | – | 190 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | n/a (0) | **174.25** (6) | **138.5** (3) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | n/a (0) | **156.25** (2) | **151.25** (2) | **159.67** (1) | **167.5** (1) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 150 (1) | 144 (11) | 139.5 (6) | 129 (4) | 146.75 (8) | 163.75 (12) | 146.25 (10) | 132 (8) | 143 (12) | 142 (11) | 144 (9) | 175.5 (7) | 160 (3) | n/a (0) | 256 (3) | 157.25 (6) | 157.25 (6) | 159.67 (5) | 167.5 (3) | 150 (1) | 227 (3) |

Data gaps:
- Booking.com: NOT CHECKED (not loaded; no bot-check bypass). Comp prices are Airbnb only.
- Retired comps (P01 852256049507701872, P12 53017356): "inactive" = not bookable on 7 sampled stays 15 Dec-4 Feb at search party 1-2, and not returned on any stay since 4 Dec. Their room pages still load; whether they are delisted or just closed is NOT VERIFIED. The new P12 comp 8483407 has no trend before 12 Dec.
- P15 1371771992549776701 is bookable at search party 1 but not returned at party 3 (listing capacity 4 on its page): why is NOT VERIFIED.
- P12 29297702 shows a placeholder-like price and is excluded from the medians.
- Christmas stored medians are thin: P04 n 0-3, P12 n 1-3 (bands P04 n 1-6, P12 n 7-13). The P04 20-24 Dec signal rests on n 1-5 and the sources disagree.
- P07: no stored comp set and no Airbnb id of ours on file; market percentiles PriceLabs only. 12 Dec room prices for P01/P07 from PriceLabs `final_price` (`prices.csv` starts 13 Dec).
- P12 `get_listing_prices` `user_price`/`booked_price` still show the pre-refresh values (236 on 15 Dec, 303 on 26 Dec) while `price` and Smoobu show 223/274: the meaning of the lag is NOT VERIFIED.
- P12 overnight cut reasoned for 15 Dec and 26 Dec only; other dates inferred (same OBA step, no override change).
- 1657 Airbnb card vs Smoobu room price: the card/room ratio varies by stay; whether 1657 takes prices from Smoobu or is managed in the other Airbnb account is NOT VERIFIED (policy `listing_facts.P04.airbnb`).
- Cancellation policies of comps: NOT CHECKED. Airbnb guest fee on AS SOLD rows not added (host-only fee assumed, NOT VERIFIED).
- Process: two PriceLabs `get_neighbourhood_data` calls (P01, P07) were sent in parallel once, against the one-at-a-time rule (read-only, both 200).
