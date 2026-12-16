# Competitor positioning: EAST batch (D = 2026-12-16)

Batch: P01, P04, P07, P09, P12, P15.
- **P01 and P07 are blocked** (P07 on purpose, policy `intentional_blocks`; P01 inside its handback block set, last night 20 Dec). Numbers only.
- **P15** has no listing of ours (reference only). **P09** was handed back on 26 Nov (numbers only).
- **P12**: policy `handbacks.P12` says the last night was 13 Dec (a-p12-handback-0412, **day 13**). A **new Booking.com stay 20-28 Dec was made on 15 Dec**, Airbnb still sells P12, and **Reyhan edited P12 three more times on 15 Dec**. P12 is shown both ways: handback-aware (nothing proposed) and continuing.

**Method** (same as 26 Nov-15 Dec; scripts copied from scratchpad `east15/bin` to `east16/bin`; only dates, paths and stay lists changed.)
- **Stays:** dropped the stays starting 15 Dec. Next Fri-Sun **18-20 Dec**; midweek Tue-Thu **22-24 Dec**; 30 days out **15-17 Jan** (all refs). Added the asked stays: P12 **20-28 Dec** (the new booking), **16-19 / 17-19 / 17-20 Dec**, 6-9 / 10-13 / 11-14 / 13-16 / 14-17 / 18-21 / 19-21 Jan; P04 **20-22 / 20-23 / 20-24 / 21-23 / 21-24 / 22-24 Dec**, 16-19 / 16-20 / 17-19 / 17-20 Dec (1455 check), 2-4 / 3-5 Jan and 4-28 Jan stays.
- **Comp ids:** the same as 12-15 Dec. **No comp was retired or added.** Returned no price on any stay today: P01 **1684834789445533643 (6th day; no activity check done; P01 is numbers only and its last night is 20 Dec, so it is kept for trend)**. P01 1316210326145130709 and P09 958156921765583815 returned on 1 stay each. P12 29297702 still shows a placeholder-like price (about £879-1,035/n) and stays excluded from medians.
- **Access:** public Airbnb search pages only. 179 wide searches, 0 failures (07:07:00-07:29:00Z); 947 comp/stay checks in a 0.3 km box, 0 errors, 44 hits; **25 P12 rechecks** in a 0.15 km box (search party 2, 07:07:03-07:07:44Z). Boxes: 2.5 km P04, 1.8 km P09, 1.3 km P01/P12/P15, 1.0 km P07; search party 4 for 2BR, 3 for 1BR. **Booking.com: NOT CHECKED** (no bot-check bypass). Cancellation policy: NOT CHECKED.
- **Price basis:** Airbnb prices are what guests see (card total / nights, after discounts, cleaning and Airbnb fees **included**, no separate taxes shown). PriceLabs/Smoobu (`prices.csv` 16 Dec; PriceLabs = Smoobu on every night used) is **room only, cleaning excluded**. 16 Dec is not in `prices.csv` (file starts 17 Dec): 16 Dec room from `get_neighbourhood_data` `final_price` (P12 246, P04 157, P01/P07 from the same call). Booking.com stays in `reservations.csv` are **room only**.
- **Reference bands (not comps):** every Airbnb listing in the same searches with the same bedroom count, 10+ reviews, inside the radius; ours and anything over £1,000/n excluded; P04's 1531... operator units count as one ("op").
- **"Supported"** = comp median x 0.85-1.00 (`quality_premium` -0.15 cap for P04 and P12), converted to a room price with each stay's card/room ratio (approximate).
- **Data written:** `data/snapshots/2026-12-16/comps.csv` was already present (copied forward by another agent; 150,979 lines). I appended **3,344 rows** under `flock` on `.comps.csv.lock` (154,323 rows after, all 11 columns): 1,238 `comp-east` (every stored comp x stay, NOT RETURNED rows kept with blank price), 1,730 `east-refband`, 376 `east-ours` (Airbnb all-in incl. 1455; PriceLabs room rows incl. P01/P07/P09; 5 AS SOLD rows: P04 16-20 Dec, 24-27 Dec, 27 Dec-4 Jan; P12 Booking.com **20-28 Dec (new)** and 28 Dec-6 Jan; 25 P12 RECHECK rows). No reservation guest data in my rows ("adults=" in URLs and "guests(search party)=" are search parameters).
- **PriceLabs (read-only, 7 calls, all status 200, strictly one per message):** `get_user_logs` (listing: P12, P04, P01, P07, P09; 15-16 Dec); `get_listing_date_overrides` P12; `get_listing_date_overrides` P04; `get_neighbourhood_data` detail P12, P04, P07, P01; `get_listing_prices` reason=true P04 7 Jan. Saved in scratchpad `east16/dl/nd_*_detail.json`. Smoobu not called (used `reservations.csv` 16 Dec).

## What changed since 15 Dec (this batch)
**1. Reyhan made 9 more Date Specific Overrides on 15 Dec** (source `get_user_logs`; each matches the override `updated_at`). These are the only listing logs for P01/P04/P07/P09/P12 on 15-16 Dec. The saves came from **three different IP addresses** on one login (13:27Z from one, 23:51-23:53Z from a second, 23:54Z from a third; addresses not reproduced).

| created_at (15 Dec) | Listing | Dates | Change now in force | Room 16 Dec (15 Dec) | Evidence today |
|---|---|---|---|---|---|
| 13:27:02-13:27:44Z | P12 | 24 Dec, 25 Dec **+10%** min 3; 21-23 Dec **+5%** min 3; 26-27 Dec **+5%** min 2 | in force, but **20-28 Dec is now booked** (Booking.com, made 15 Dec; booking time vs these edits NOT CHECKED) | 275/269/278/296/293/297/313 (225/220/224/236/250/255/276) | moot (booked) |
| **23:51:48Z** | **P04** | **20-23 Dec -2%, min 2** (replaces -5% min 3 on 20-21 and +2% min 2 on 22-23) | in force | 171/173/172/173 (166/166/177/179) | price: inside the evidence (hold to about +5%); **min 2 is against policy `listing_facts.P04.min_stay_rule` (never under 3): confirm or revert** |
| **23:53:47Z** | **P12** | **16-19 Dec: min 2, NO price** (the -5% from 14 Dec is gone) | in force | 246*/262/274/285 (198/213/231/235) | **the +19/+23% is the -5% removal plus the engine, not a +20% DSO**; 16-17 Dec now above the comps (see P12) |
| 23:53:56Z | P12 | 10-14 Jan: min 2, no price (the -5% is gone) | in force | 210/206/208/213/213 | inside the supported range: hold |
| 23:54:02Z | P12 | 17-21 Jan: min 2, no price (the -5% is gone) | in force | 210/201/207/212/208 | **above the supported range by about 5%** |

`*` 16 Dec from `final_price` (not in `prices.csv`). Unchanged P12 DSOs: -5% on 2-9, 15-16 and 22-31 Jan and 1-28 Feb (`updated_at` 9 Dec 15:30Z); -2% min 3 on 20 Dec (10 Dec); min 5 on 28 Dec-1 Jan.

**2. P04 4-13 Jan -5/-6% overnight: engine-side, not a new edit.** Reyhan's January DSOs are unchanged and still on: **-6% on 4-7 and 10-14 Jan** (`updated_at` 13 Dec 16:35Z), **-5% on 2-3, 8-9 and 15-31 Jan** (9 Dec 15:32Z), all min 3. Reason API for 7 Jan (refresh 15 Dec 23:52:10Z): base 200, seasonality -11% to 179, **Demand Factor -9% to 163 ("Low Demand", nhood occ 6.4%)**, **OBA -15% to 138**, DSO -6% to **130** (uncustomized 155). Which factor moved overnight is NOT VERIFIED (no 15 Dec reason for 7 Jan); demand factor or OBA. Also still on: -5% on 16-19 Dec and 24-26 Dec (booked nights, 7 Dec).

**3. P12 6-9 Jan -5/-6%:** DSO unchanged (-5% since 9 Dec), so engine-side.

**4. Comps: 331 of 389 like-for-like comp/stay prices are within £1 of 15 Dec.** Moves of £10 or more: P01 41905186 (18-20 Dec 362 to 312; January +£15 to +£50; 26-28 Dec 492 to 400; 27-29 Dec 649 to 560); P01 1418178473526356202 5-11 Jan 346 to 323; P01 1439222085860877494 26-28 Dec 509 to 384.5; P04 985683261536682900 16-19/16-20 Dec 270 to 300; P04 1577633201778145138 +£10 on 13-16 Jan; P04 1733027244747346716 +£10 on 4-6 and 18-21 Jan; **P12 1383544079404594066 16-19 Dec 282 to 269.33 (the only P12 move)**; P15 1617544963466664181 14-16 Jan 205.5 to 183.

## PriceLabs market percentiles (`get_neighbourhood_data` detail, 16 Dec; room basis)
Market bands, not comps. Compsets: P12 NL 2-3BR (136; 2BR summary 160/204/246/302, n 121); P04 NL 1-3BR (183; 2BR 142/174/213/245, n 91); P01 NL 1-3BR; P07 NL 0-2BR (208; 1BR 101/122/143/177).

| Ref | Booked 30/60 vs market (`pl_kpis` 16 Dec) | Ours vs daily market (stay average P25/P50/P75/P90, interpolated) |
|---|---|---|
| P12 | 57% / 28% vs 36% / 25% (15 Dec 33% / 17%; the 20-28 Dec stay) | 16-19 Dec £260.67: **P75**; 17-19 Dec £268: **P76**; 18-20 Dec £279.50: **P78**; **20-28 Dec as sold £187.29: P29** (PL at booking £237.75: P57; PL today £284.38: P76); 28 Dec-6 Jan as sold £205.90: P39; 6-9 Jan £204.33: P58; 10-13 Jan £208: P63; 11-14 Jan £209: P64; 14-17 Jan £211.67: P62; 15-17 Jan £211: P61; 18-21 Jan £206.67: P63; 19-21 Jan £209.50: P65 |
| P04 | 50% / 25% vs 23% / 15% | 16-19 Dec (booked) £161.33: P48; **20-24 Dec £172.25: P52** (15 Dec P53); 20-22 Dec £172: P54; 22-24 Dec £172.50: P50; 2-4 Jan (booked) £148.50: P41; **4-7 Jan £134.33: P35** (P44); 4-11 Jan £132.86: P32; **9-12 Jan £132: P31** (P38); 11-14 Jan £134.67: P35 (P41); 13-16 Jan £140: P38 (P40); 15-17 Jan £143.50: P38; 18-21 Jan £140: P38; 25-28 Jan £138: P38 (P37) |
| P01 | 100% / 100% vs 32% / 21% (blocked) | 18-20 Dec £213: P38; 22-24 Dec £197.50: P27; 14-16 Jan £197: P49; 15-17 Jan £201: P49 |
| P07 | 100% / 100% vs 25% / 17% (blocked) | 18-20 Dec £204.50: **P78**; 22-24 Dec £166.50: P59; 14-16 Jan £193.50: **P84**; 15-17 Jan £194.50: **P85** |

## Priority 1: P12 Mile End
- **Still on Airbnb? Yes, day 12, including tonight (16 Dec check-in).** 16 of 25 rechecks return Airbnb 1414703602412646285 at 4.27 (15) as bookable; all 9 misses are explained:

  | Stay | Airbnb card today (£/n) | 15 Dec | Room (PL = Smoobu) |
  |---|---|---|---|
  | **16-19 Dec** (check-in tonight) | **£815 from £932 (271.67)** | 16-19 Dec £642 (214.00) | 246*/262/274 |
  | 16-18 Dec | £557 (278.50) | n/a | 246*/262 |
  | **17-19 Dec** | **£536 (268.00)** | n/a | 262/274 |
  | 17-20 Dec | £779 (259.67) | £670 | 262/274/285 |
  | **18-20 Dec** | **£553 (276.50)** | n/a | 274/285 |
  | 6-9 Jan | £619 (206.33) | £646 | 206/201/206 |
  | 8-11 Jan | £621 (207.00) | £641 | 206/199/210 |
  | 10-12 Jan | £444 from £500 (222.00) | n/a (min 3) | 210/206 |
  | 10-13 Jan | £628 from £712 (209.33) | £628 | 210/206/208 |
  | 11-13 Jan | £442 from £498 (221.00) | n/a (min 3) | 206/208 |
  | 11-14 Jan | £630 (210.00) | £658 | 206/208/213 |
  | 12-15 Jan | £664 (221.33) | £683 | 208/213/213 |
  | 13-16 Jan | £695 (231.67) | £714 | 213/213/211 |
  | 14-17 Jan | £722 (240.67) | £712 | 213/211/211 |
  | 18-21 Jan | £708 (236.00) | £681 | 201/207/212 |
  | 19-21 / 20-22 Jan | £503 / £503 (251.50) | n/a | 207/212 / 212/208 |

  Misses: **19-21, 20-22, 22-24 and 26-28 Dec** (20 Dec-5 Jan booked: Booking.com 20-28 Dec and 28 Dec-6 Jan); **5-7 Jan** (5 Jan booked); **6-8, 7-9 Jan and 15-17 Jan** (2 nights against min 3). The 10-13 / 10-12 / 11-13 Jan cards show a struck-through price (about -12%) that 14-21 Jan do not; why is NOT VERIFIED (Airbnb-side layers).
- **The new Booking.com stay 20-28 Dec at £187.29/n room (£1,498.33, 8 n): where it sits.**
  - **PriceLabs market (room basis, like-for-like): P29** (stay P25 £180.80 / P50 £222.00). PriceLabs at booking time (£237.75/n) would have been P57; PriceLabs today £284.38 (P76, after Reyhan's 13:27Z +5/+10%).
  - **Airbnb comps for the same 8 nights (all-in, cleaning and fees included):** stored 1098554019818216597 £279.88 (n 1); **band median £280.44 (n 10)**, band range £196.25-£911.12. The room rate is **below every band listing (P0)** and 33% under the band median. Allowing for cleaning in the band cards does not close the gap: the lowest band listing is £196.25/n all-in.
  - **Supported (q -0.15): comp median x 0.85-1.00 = about £238-280/n all-in.** The sale sits well below what the evidence supports for 20-28 Dec. As sold = 0.788x PriceLabs at booking (dispatcher). Standard = Smoobu x1.15 (policy), weekly -15% derived: about £232/n, so a further about -19% came from Booking.com promotions; **which plan/promotions: NOT CHECKED (extranet/WAF)**. Policy `booking_stacked_promotions`: report the size, do not call it unexplained.
  - Handback-aware: the stay was taken after the 13 Dec handback date in policy; nothing is proposed. Corentin to confirm handback or continuing (day 13).
- **16-19 Dec now +19/+23% with min 2 (the -5% removed, engine up):**
  - 16-19 Dec: card £271.67 vs stored £269.33 (n 1; 1383544079404594066 fell 282 to 269.33) **+0.9%**, band £234.33 (n 8) **+15.9%, P88**; market P75.
  - 17-19 Dec: £268 vs stored £272.50 (n 1) -1.7%; band £238.50 (n 9) **+12.4%, P67**; market P76.
  - 17-20 Dec: £259.67 vs band £306.67 (n 7) -15.3%, P43. 18-20 Dec: £276.50 vs band £361 (n 4) -23.4%, P25; market P78.
  - **Supported (q -0.15) room:** 16-19 Dec £191-225 (-27% to -14%); 17-19 Dec £203-238 (-24% to -11%); 17-20 Dec £275-323 (0% to +18%); 18-20 Dec £310-365 (+11% to +31%, band n 4).
  - **Net (continuing): Thu 17 Dec about -10%; Fri-Sat 18-19 Dec hold.** Wed-Thu stays sit above the band (P67-P88) with a 4.27 rating; the weekend band (n 4-7, thin) is higher. Tonight (16 Dec) cannot be repriced in time.
- **January:**

  | Stay | Ours Airbnb all-in £/n | Room | Stored median (n), vs, pctl | Band (n), vs, pctl | Supported room | Market pctl | Evidence (continuing) |
  |---|---|---|---|---|---|---|---|
  | **6-9 Jan** (engine -5/-6%) | 206.33 (214.00) | 206/201/206 | 253.50 (4), -18.6%, P0 | 225.00 (19), -8.3%, P26 | 189-223 (-7% to +9%) | P58 | **hold** (the cut stays inside the range) |
  | **10-13 Jan** (min 2 now, -5% removed) | 209.33 | 210/206/208 | 222.50 (6), -5.9%, P33 | 226.50 (22), -7.6%, P36 | 191-225 (-8% to +8%) | P63 | **hold** |
  | **11-14 Jan** | 210.00 (219.33) | 206/208/213 | 222.50 (6), -5.6%, P33 | 220.00 (23), -4.5%, P43 | 186-219 (-11% to +5%) | P64 | **hold** |
  | 13-16 Jan | 231.67 | 213/213/211 | 225.00 (5), +3.0%, P60 | 228.00 (17), +1.6%, P53 | 178-209 (-16% to -2%) | | about -5% |
  | 14-17 Jan | 240.67 (237.33) | 213/211/211 | 230.00 (5), +4.6%, P60 | 232.67 (21), +3.4%, P52 | 174-205 (-18% to -3%) | P62 | about -5% to -10% |
  | 15-17 Jan (30 days out, min 3) | not bookable (2 n vs min 3) | 211/211 | 237.50 (1) | 258.00 (11) | n/a | P61 | n/a |
  | **18-21 Jan** (min 2 now, -5% removed) | 236.00 (227.00) | 201/207/212 | 225.00 (5), +4.9%, P60 | 224.50 (18), +5.1%, P61 | 167-197 (-19% to -5%) | P63 | **about -5% (restore the removed -5%)** |
  | 19-21 Jan | 251.50 | 207/212 | 237.50 (1), +5.9% | 237.50 (13), +5.9%, P62 | 168-198 (-20% to -6%) | P65 | about -5% to -10% |

- **Quality:** `quality_premium(4.27, 4.815)` = **-0.15** (cap). Ours 4.27 from 15 reviews; comp median 4.815 from 26.5 (gap -11.5). Supported: comp median x 0.85-1.00.
- **`recommend`** (median stored percentile P46.5): 30 days **raise +10%** ("booked +21% vs market but priced at P46: under-priced"); 60 days **hold** ("in line with market at P46"). The 30-day "raise" is driven by the 20 Dec-6 Jan bookings, which are sold; on the open nights the comps point to -10% (17 Dec) and -5% (13-21 Jan), so the stay-level evidence wins.
- **Handback-aware view:** none of these nights is ours; nothing is proposed.

## Priority 2: P04 Barking
- **Quality:** `quality_premium(4.33, 4.83)` = **-0.15** (cap). Ours (1657) 4.33 from 12 reviews; comp median 4.83 from 30 (gap -18). Supported: -15% to 0% vs the comp median.
- **Booked next 30/60:** 50% / 25% vs market 23% / 15%. `recommend` (median stored percentile P0): 30 days **raise +10%** ("booked +27% vs market but priced at P0: under-priced"); 60 days **raise +10%** ("booked +10% vs market").
- **Reyhan's DSOs still on? Yes:** January -6% (4-7, 10-14 Jan) and -5% (2-3, 8-9, 15-31 Jan) unchanged since 9/13 Dec. New on 15 Dec 23:51Z: 20-23 Dec -2% min 2.

| Stay | Ours, 1657 all-in £/n (15 Dec) | Room (15 Dec) | Min | Stored median (n), vs, pctl | Band op median (n), vs, pctl | Supported room | Market pctl |
|---|---|---|---|---|---|---|---|
| **20-24 Dec** | **167.50** (£670) (167.25) | 171/173/172/173 (166/166/177/179) | 2 | none returned (0) | 230.00 (1), -27.2%, P0 | 201-237 (+17% to +37%; n 1, thin) | P52 (P53) |
| 20-22 Dec (min 2) | 196.50 (£393) | 171/173 | 2 | none (0) | 230.00 (1), -14.6%, P0 | 171-201 (-1% to +17%) | P54 |
| 20-23 Dec | 179.00 (£537 from £607) (177.33) | 171/173/172 | 2 | none (0) | 230.00 (1), -22.2%, P0 | 188-221 (+9% to +28%) | |
| **21-24 Dec** | 179.67 (£539 from £609) (180.67) | 173/172/173 | 2 | 222 (1), -19.1%, P0 | **197.33 (4), -8.9%, P50** | 161-190 (-7% to +10%) | |
| 21-23 Dec | 196.50 (£393) | 173/172 | 2 | 222 (1), -11.5%, P0 | 198.50 (4), -1.0%, P50 | 148-174 (-14% to +1%) | |
| **22-24 Dec** (midweek) | 196.50 (£393) (201.00) | 172/173 | 2 | 222 (1), -11.5%, P0 | 204.50 (4), -3.9%, P50 | 153-180 (-12% to +4%) | P50 |
| **4-7 Jan** | **150.33** (£451 from £505) (156.33) | 137/134/132 (145/142/140) | 3 | 203.33 (5), -26.1%, P20 | 162.50 (10), -7.5%, P40 | 123-145 (-8% to +8%) | **P35** (P44) |
| 5-8 Jan | 148.33 | 134/132/130 | 3 | 194.33 (6), -23.7%, P17 | 168.67 (12), -12.1%, P33 | 128-150 (-3% to +14%) | |
| 6-9 Jan | 148.33 | 132/130/133 | 3 | 201.67 (7), -26.4%, P14 | 183.33 (14), -19.1%, P21 | 138-163 (+5% to +24%) | |
| 7-10 Jan | 148.33 | 130/133/133 | 3 | 199.00 (7), -25.5%, P14 | 183.33 (14), -19.1%, P29 | 139-163 (+5% to +24%) | |
| 8-11 Jan | 148.67 | 133/133/131 | 3 | 199.00 (7), -25.3%, P14 | 168.67 (14), -11.9%, P29 | 128-150 (-4% to +13%) | |
| **9-12 Jan** | **148.33** (153.67) | 133/131/132 (140/138/139) | 3 | 212.00 (6), -30.0%, P0 | 183.33 (14), -19.1%, P21 | 139-163 (+5% to +24%) | **P31** (P38) |
| 10-13 Jan | 149.00 | 131/132/135 | 3 | 211.17 (6), -29.4%, P0 | 197.83 (12), -24.7%, P17 | 150-176 (+13% to +33%) | |
| **11-14 Jan** | **150.67** (£452 from £506) (162.67) | 132/135/137 (139/142/145) | 3 | 223.33 (5), -32.5%, P0 | 183.33 (10), -17.8%, P20 | 139-164 (+3% to +22%) | P35 (P41) |
| 12-15 Jan | 159.00 (169.33) | 135/137/140 | 3 | 224.17 (4), -29.1%, P0 | 183.33 (12), -13.3%, P42 | 135-158 (-2% to +15%) | |
| **13-16 Jan** | 167.33 (176.00) | 137/140/143 | 3 | 225.17 (4), -25.7%, P0 | 183.33 (12), -8.7%, P42 | 130-153 (-7% to +10%) | P38 |
| 14-17 Jan | 175.67 (175.33) | 140/143/144 | 3 | 225.00 (3), -21.9%, P0 | 197.83 (10), -11.2%, P40 | 136-160 (-4% to +13%) | |
| 15-17 Jan (30 days out) | not bookable on 1657 (2 n vs min 3) | 143/144 | 3 | 212 (2) | 181.50 (9) | n/a | P38 |
| 18-21 Jan | 173.33 (171.67) | 138/139/143 | 3 | 199.00 (5), -12.9%, P40 | 175.00 (11), -1.0%, P45 | 120-141 (-14% to +1%) | P38 |
| 25-28 Jan | 171.67 (170.33) | 139/137/138 | 3 | 199.00 (7), -13.7%, P29 | 187.33 (12), -8.4%, P42 | 128-151 (-7% to +9%) | P38 |
| 4-11 Jan (7 n, weekly 15% in) | 118.43 (£829 from £979) (124.00) | 137...131 | 3 | 172.43 (5), -31.3%, P20 | 140.71 (14), -15.8%, P29 | 134-158 (+1% to +19%) | P32 |

**What the evidence supports (16 Dec):**
- **20-24 Dec: hold to about +5%.** The only 20-24 Dec band read is n 1 (+17% to +37%); the 21-24 and 22-24 Dec bands (n 4) give -7% to +10% and -12% to +4%. Reyhan's new -2% (a revert is +2%) is inside the noise; **its min 2 on 20-23 Dec breaks policy min 3: confirm or revert.** The 20-23 Dec gap (24 Dec check-in) is 4 nights, so min 3 still sells it.
- **January: the engine cut 5-6% more off 4-13 Jan overnight, and 1657 now sits 12-25% under the band-op median and 24-32% under the stored median on 5-14 Jan (stored P0-P17, market P31-P35).** Supported: **about +10% on 6-13 Jan** (ranges +5% to +33%); **about +5% on 5-8, 11-17 Jan and the weekly 4-11 Jan**; **hold on 4-7 Jan** (band-op -8% to +8%, stored +15% to +35%, split), **18-21 Jan** (-14% to +1%) and **25-28 Jan** (-7% to +9%).
  - So **removing Reyhan's -6% (4-7, 10-14 Jan) and -5% (8-9, 15-17 Jan) is supported on 6-17 Jan**, and on 6-13 Jan it would still leave the listing below the range middle. Confirm or revert (a-reyhan, day 3 of the -6%).
  - The engine's part (demand factor -9% "Low Demand" and OBA -15% on 7 Jan) goes against the comps on 6-13 Jan.

### Unsynced Airbnb 1455876748739910219 (asked)
| Stay | 1455 total (£/n all-in) today | 15 Dec | Status 16 Dec (07:07-07:29Z) | Our nights (1657; `reservations.csv` 16 Dec) |
|---|---|---|---|---|
| **16-19 Dec** (check-in today) | **£647 from £740 (215.67)** | £595 | **bookable** | **BOOKED (Airbnb 16-20 Dec, check-in today)** |
| **16-20 Dec** | **£835 from £961 (208.75)** | £764 | **bookable** | BOOKED |
| 17-19 / 17-20 / 18-20 Dec | £439 (new) / £608 / £451 | n/a / £608 / £451 | **bookable** | BOOKED |
| 19-22 Dec and every stay with a night 20 Dec-1 Jan | n/a | n/a | **not returned (22nd day)** | 20-23 Dec open on 1657 |
| **2-4 Jan / 3-5 Jan** | **£452 / £420** | £452 / £420 | **bookable** | **2-3 Jan BOOKED (Airbnb 27 Dec-4 Jan)** |
| January: 4-6 / 4-7 / 5-7 / 5-8 / 6-8 / 6-9 / 7-9 / 7-10 / 8-10 / 8-11 / 9-11 / 9-12 / 10-12 / 10-13 / 11-13 / **11-14** / **12-14** / **12-15** / **13-15** / **13-16** / 14-16 / 14-17 / 15-17 (new) / 18-21 / 22-24 / 25-28 Jan; 4-11 Jan | £414 / £562 / £414 / £556 / £409 / £550 / £403 / £543 / £401 / £541 / £400 / £542 / £401 / £543 / £403 / **£547** (573) / **£406** (431) / **£570** (596) / **£428** (453) / **£592** (617) / £448 / £618 / £453 / £616 / £459 / £618; £1,185 | | **bookable** | all open on 1657 (min 3) |

- **Is 1455 still selling the booked nights? Yes (day 47).** **A guest can check in on 1455 tonight (16-19 Dec £647, 16-20 Dec £835) on top of the 1657 stay that checks in today.** 2-4 Jan (£452) is still bookable over the 27 Dec-4 Jan stay. Nights to close on 1455: **16-19 Dec and 2-3 Jan**.
- The same-day check-in stays rose (16-19 Dec +£52, 16-20 Dec +£71) while 17-20 / 18-20 Dec did not move; P12's Airbnb card did the same on its same-day check-in. Why is NOT VERIFIED.
- **Fifth day running, stays containing the night about 28 days out fell £25-26 per stay** (today: those containing 13 Jan: 11-14, 12-14, 12-15, 13-15, 13-16 Jan). 1657 fell on the same stays from the engine cut. Whether 1455 follows PriceLabs/Smoobu in any way: NOT VERIFIED.
- **Price position:** `quality_premium(4.69, 4.83)` = -0.056, so about 6% below the comp median is supported. 1455 vs stored: 4-7 Jan 187.33 vs 203.33 (-7.9%); 9-12 Jan 180.67 vs 212 (-14.8%); 11-14 Jan 182.33 vs 223.33 (-18.4%); 13-16 Jan 197.33 vs 225.17 (-12.4%); 14-17 Jan 206 vs 225 (-8.4%); 25-28 Jan 206 vs 199 (+3.5%). 1455 asks 21-25% more than 1657 on the same January stays (4-7 Jan £562 vs £451, +24.6%; 6-9 Jan £550 vs £445, +23.6%; 11-14 Jan £547 vs £452, +21.0%). **The action on 1455 is closing nights, not price.**

## Priority 3: P07 Woolwich (blocked on purpose; numbers only)
- `prices.csv` 16 Dec, every night `Blocked`: 17-19 Dec 168/200/209; 22-23 Dec 167/166; 14-17 Jan 196/191/198. No P07 log 15-16 Dec.
- **Like-for-like comps: NOT AVAILABLE** (no stored set). 1BR band within 1.0 km, search party 3: 17-19 Dec £211.50 (n 4); 18-20 Dec £193.75 (n 2); 22-24 Dec £187.50 (n 4); 14-16 Jan £179 (n 4); **15-17 Jan £183.25 (n 4)**.
- PriceLabs market only (labelled): 18-20 Dec P78, 22-24 Dec P59, 14-16 Jan P84, 15-17 Jan P85. Nothing proposed (policy).

## Priority 4: P01 Bowsprit Point (blocked; numbers only)
- Still `Blocked` (handback last night 20 Dec). Room: 17-19 Dec 212/210/216; 22-23 Dec 188/207; 14-16 Jan 191/203/199. Not returned on Airbnb. No P01 log 15-16 Dec.
- Comps (10; 1684834789445533643 not returned for the 6th day): 18-20 Dec stored £312 (n 1; 41905186 fell 362 to 312), band £296.75 (n 4); 22-24 Dec stored £433.75 (n 2), band £334.50 (n 7); 15-17 Jan stored £260 (n 3), band £268.25 (n 18); 14-16 Jan stored £257 (n 3), band £261.50 (n 21).
- `quality_premium(4.75, 4.82)` = -0.028 (4 reviews). Market: 18-20 Dec P38, 22-24 Dec P27, 14-16 Jan P49, 15-17 Jan P49. Nothing proposed.

## Priority 5: P09 Torrent Lodge (handed back; numbers only)
- Stored medians: 18-20 Dec £166.50 (n 2; band £166.50, n 4); 22-24 Dec £248.50 (n 1; band £130, n 3); **15-17 Jan £200.50 (n 1; band £174.50, n 7)**; 14-16 Jan £176.50 (n 2; band £162, n 10).
- Room (Blocked): 18-19 Dec 144/143; 22-23 Dec 123/138; 15-16 Jan 137/142. `quality_premium(5.0, 4.545)` = +0.15 on 3 reviews.

## Summary per property
| Ref | Ours | Comp median range | Our pctl | Rating ours vs comp median | Reviews ours vs median (gap) | `quality_premium` | Booked 30/60 vs market | `recommend` | Supported position |
|---|---|---|---|---|---|---|---|---|---|
| P01 | nothing open (blocked) | stored 257-433.75 (n 1-5) | n/a; market P27-P49 | 4.75 vs 4.82 | 4 vs 32.5 (-28.5) | -0.028 | 100%/100% vs 32%/21% | raise-signal | about -3% vs median (numbers only) |
| P04 (synced 1657) | 20-24 Dec 167.50; 22-24 Dec 196.50; 4-7 Jan 150.33; 9-12 Jan 148.33; 11-14 Jan 150.67; 13-16 Jan 167.33; 14-17 Jan 175.67 | stored 194.33-225.17 (n 1-7); band-op 162.50-230 | stored P0-P40; band-op P0-P50; market P31-P54 | 4.33 vs 4.83 | 12 vs 30 (-18) | -0.15 | 50%/25% vs 23%/15% | raise +10% (30) / +10% (60) | **-15% to 0% vs median: 20-24 Dec hold to +5% (min 2 on 20-23 Dec: confirm or revert); January about +10% on 6-13 Jan, +5% on 5-8 / 11-17 Jan; hold 4-7, 18-21, 25-28 Jan; removing Reyhan's -5/-6% supported on 6-17 Jan** |
| P04 unsynced 1455 | 169-229.50 on 16 Dec-28 Jan, incl. booked 16-19 Dec 215.67 and 2-4 Jan 226 | | -18% to +4% vs stored | 4.69 | 26 | -0.056 | | | about -6% vs median; **close 16-19 Dec (check-in tonight possible) and 2-3 Jan now** |
| P07 | blocked on purpose | comps NOT AVAILABLE; 1BR band £179-211.50 | market P59-P85 (PriceLabs) | n/a | n/a | n/a | 100%/100% | n/a | nothing proposed (policy) |
| P09 | handed back | 166.50-248.50 (n 1-2) | n/a | 5.0 vs 4.545 | 3 vs 25 (-22) | +0.15 | 100%/100% vs 34%/22% | raise-signal | nothing to sell |
| P12 | **Airbnb still bookable (day 12), incl. tonight**: 16-19 Dec 271.67; 17-19 Dec 268; 18-20 Dec 276.50; 6-9 Jan 206.33; 10-13 Jan 209.33; 11-14 Jan 210; 14-17 Jan 240.67; 18-21 Jan 236. **Sold Booking.com 20-28 Dec £187.29/n room** | stored 222.50-279.88 (n 1-6); band 220-361 (n 4-23) | **20-28 Dec sale: market P29, band P0 (-33% vs band median 280.44)**; open nights stored P0-P60, band P26-P88 | 4.27 vs 4.815 | 15 vs 26.5 (-11.5) | -0.15 | 57%/28% vs 36%/25% | raise +10% (30) / hold (60) | **Handback-aware: nothing proposed. Continuing: 20-28 Dec sold well under the supported £238-280 all-in; 17 Dec about -10%, 18-19 Dec hold; 6-14 Jan hold; 13-21 Jan about -5% (the 17-21 Jan -5% removal is not supported)** |
| P15 | no listing of ours | 22-24 Dec £151.25 (n 2); 15-17 Jan £174.25 (n 6) | n/a | n/a | n/a | n/a | n/a | n/a | reference only |

## Plan items in this batch (status 16 Dec)
| Item | Status |
|---|---|
| **P12 handback (a-p12-handback-0412)** | Unconfirmed (**day 13**). New Booking.com 20-28 Dec stay (made 15 Dec, £187.29/n room, market P29, below every Airbnb band listing). Airbnb still sells P12 incl. tonight. Reyhan edited P12 at 13:27Z and 23:53-23:54Z on 15 Dec. For Corentin: confirm handback or continuing. |
| **t-p04-doublebook** | **Not fixed (day 47).** 1455 sells 16-19/16-20 Dec (check-in tonight over the 1657 stay), 17-20/18-20 Dec and 2-4 Jan; closed 19 Dec-1 Jan (day 22); open across January. |
| **a-reyhan / P04** | New 15 Dec 23:51Z: 20-23 Dec -2% min 2 (price fine; min 2 against policy: confirm or revert). January -5/-6% unchanged and not supported on 6-17 Jan: confirm or revert. |
| **a-reyhan / P12** | 16-19 Dec -5% removed (min 2 only); 10-14 and 17-21 Jan -5% removed (min 2 only); 21-27 Dec +5/+10% (now booked). Evidence: 17 Dec now high (about -10%); 17-21 Jan removal not supported (about -5%); 10-14 Jan fine. |
| P04 January engine cut | 4-13 Jan -5/-6% overnight with DSOs unchanged (demand factor -9% / OBA -15% on 7 Jan). Market now P31-P35 on 4-14 Jan. |
| Comp sets | Unchanged. P01 1684834789445533643 not returned for 6 days (first retirement candidate; P01 handback 20 Dec). |

## Comp tables
These are Airbnb all-in £/night incl. cleaning and fees, checked 2026-12-16 07:07:00-07:29:00Z. "15 Dec x" = same comp and stay on 15 Dec, where different by more than £1. `*` = found by the 0.3 km second pass; "–" = not returned (booked/unavailable). Full source per row: `data/snapshots/2026-12-16/comps.csv` (`comp-east`, `east-refband`, `east-ours`), with stay, search party, basis, check time and search URL. Cancellation policy: NOT CHECKED. Differentiators from listing-page reads 25 Oct-15 Nov (8483407: 12 Dec).


### P01 Canary Wharf 2BR, sleeps 5 (ours: Airbnb 1684808250380202589, 4.75 (4)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 15 Jan-17 Jan | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 26 Dec-28 Dec | 17 Dec-19 Dec | 18 Dec-21 Dec | 19 Dec-21 Dec | 27 Dec-29 Dec | 27 Dec-30 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1005647070760859698](https://www.airbnb.co.uk/rooms/1005647070760859698) | 0.23 | 4 | 4.81 (31) | balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | 205 | – | – | – | – | – | – | – | – | – | – | – | 270 | – | – | – |
| [41905186](https://www.airbnb.co.uk/rooms/41905186) | 0.38 | 6 | 4.38 (34) | none listed | 312 (15 Dec 362) | 440 | 260 | 257 (15 Dec 235) | 302 (15 Dec 255) | 325 (15 Dec 275) | 300 (15 Dec 257) | 255 (15 Dec 237) | 262 (15 Dec 242) | 269 (15 Dec 249) | 252* | 242 (15 Dec 257) | 229 (15 Dec 244) | 234 | 299 | 374 | 474 (15 Dec 449) | 704 (15 Dec 679) | 345 | 317 | 337 (15 Dec 367) | 346.33 (15 Dec 366.33) | – | 400 (15 Dec 492) | 274 | – | – | 560 (15 Dec 649) | 601.67 (15 Dec 661) |
| [1467264633617185891](https://www.airbnb.co.uk/rooms/1467264633617185891) | 0.42 | 6 | 4.45 (175) | none listed | – | – | 240.5 | 238 | 217.5 (15 Dec 219) | 216.5 | 215.5 | 214.5 | 232.5* (15 Dec 234) | 250.5 (15 Dec 252) | 231 | 212 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.53 | 5 | 4.83 (60) | Lift | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 306.67 | – | – | – | – | – | – | – |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.56 | 5 | 4.6 (10) | Lift/Paid parking/River view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 382.67 | – | – | – | 410.33 (15 Dec 424) | – | – | 382.67 |
| [1418178473526356202](https://www.airbnb.co.uk/rooms/1418178473526356202) | 0.59 | 6 | 4.96 (23) | Skyline view/Free parking/Lift/Superhost/balcony/Guest fav | – | – | – | – | – | – | – | 323 (15 Dec 346) | 323 (15 Dec 346) | 323 (15 Dec 346) | 323 (15 Dec 346) | 323 (15 Dec 346) | 323 (15 Dec 346) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1684834789445533643](https://www.airbnb.co.uk/rooms/1684834789445533643) | 0.6 (earlier read) | 4 | 4.45 (20) | Lift/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1374450835187037179](https://www.airbnb.co.uk/rooms/1374450835187037179) | 0.62 | 4 | 4.84 (19) | Lift | – | – | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | 275 | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| [1439222085860877494](https://www.airbnb.co.uk/rooms/1439222085860877494) | 0.7 | 5 | 4.94 (48) | Lift/patio or balcony/Superhost/Guest fav | – | 427.5 | – | – | – | – | – | – | – | – | 375 | – | – | – | – | – | – | – | – | – | 458 | 447.33 | 396 (15 Dec 418.5) | 384.5 (15 Dec 509) | 304 | – | – | – | – |
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.76 | 4 | 4.89 (55) | Marina view/Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 281 | – | – | – | 281 | – | – | 281 |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **312** (1) | **433.75** (2) | **260** (3) | **257** (3) | **275** (3) | **275** (3) | **275** (3) | **265** (4) | **268.5** (4) | **272** (4) | **275** (5) | **258.5** (4) | **275** (3) | **234** (3) | **287** (2) | **374** (1) | **474** (1) | **704** (1) | **345** (1) | **317** (1) | **397.5** (2) | **346.33** (5) | **396** (1) | **392.25** (2) | **289** (2) | **281** (3) | n/a (0) | **560** (1) | **382.67** (3) |
| **Band median (n)** | | | | | 296.75 (4) | 334.5 (7) | 268.25 (18) | 261.5 (21) | 261.5 (21) | 249 (20) | 247 (23) | 252 (22) | 251 (19) | 253 (23) | 252 (20) | 239.5 (26) | 237 (23) | 235.5 (22) | 237 (19) | 259.75 (14) | 321.25 (8) | 547 (2) | 303.5 (5) | 304.75 (4) | 304.75 (6) | 306.67 (13) | 279 (7) | 384.5 (5) | 271.5 (8) | 310 (9) | 312 (2) | 390 (5) | 382.67 (7) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P04 Barking 2BR, sleeps 6 (ours: synced Airbnb 1657859794156786222, 4.33 (12); unsynced 1455876748739910219 4.69 (26) shown separately); 2.5 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 15 Jan-17 Jan | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 26 Dec-28 Dec | 17 Dec-19 Dec | 13 Jan-16 Jan | 14 Jan-17 Jan | 16 Dec-20 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 20 Dec-23 Dec | 20 Dec-24 Dec | 21 Dec-24 Dec | 21 Dec-23 Dec | 24 Dec-27 Dec | 4 Jan-7 Jan | 11 Jan-14 Jan | 22 Jan-24 Jan | 25 Jan-28 Jan | 4 Jan-11 Jan | 5 Jan-8 Jan | 6 Jan-9 Jan | 7 Jan-10 Jan | 8 Jan-11 Jan | 9 Jan-12 Jan | 10 Jan-13 Jan | 18 Jan-21 Jan | 12 Jan-15 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 244.33 | 252.33 | – | – | – | – | – | – | – | – | 243 | – | 236 | – | 236 | – | – | 244.33 | 252.33 | 252.33 | 244.33 | 236 | 236* | 236 |
| [985683261536682900](https://www.airbnb.co.uk/rooms/985683261536682900) | 0.61 | 5 | 4.82 (17) | Paid street parking/Superhost | 270 | – | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | 225 | – | – | – | – | – | – | – | 270 | 225 | 225 | 300 (15 Dec 270) | 300 (15 Dec 270) | 270 | – | – | – | – | – | – | 225 | 225* | 225 | 225 | 202.57 | 225 | 225 | 225 | 225* | 225 | 225 | 225 | 225 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (30) | Free parking/Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | 138.5 | 138.5 (15 Dec 128.5) | 139 | 155.5 (15 Dec 146) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 132.33* (15 Dec 123) | – | – | 141.67 (15 Dec 132.33) | 115.86 (15 Dec 107.29) | 133.33 (15 Dec 124) | 135.33* (15 Dec 126) | 137.67 (15 Dec 127.67) | 137.67 (15 Dec 127.67) | – | – | 145.33 (15 Dec 135.33) | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.76 (42) | Free parking/Superhost | – | – | – | 228 (15 Dec 218) | 225 (15 Dec 215) | 225 | 225 | 225* | 239* | 241.5 | 217.5 | 205 | 205 | 205 | 205 | 215 | 225 | – | – | – | – | – | – | – | – | 225.33 (15 Dec 218.67) | – | – | – | – | – | – | – | – | – | – | 203.33* | 223.33 | 230.5 | 203.33 | 172.43 | 203.33 | 211.67 | 227.67 | 234.33 | 232.67 | 223.33 | – | 223.33 (15 Dec 216.67) |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed | – | 222* | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 203* | 207 | 207 | 207 | – | – | – | – | – | 228 | – | – | – | – | 199* | 199 | – | – | – | – | – | – | 222 | 222 | – | 207* | 199* | 199 | 199* | 189.43 | 204.33* | 201.67 | 199 | 199 | 199 | 199 | 199 | 199* |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.58 | 6 | 4.84 (31) | Parking (in name) | – | – | – | – | – | 170.5 (15 Dec 178.5) | 170.5 | 170.5 | 179 | 187 | 179 | 170.5 | 170.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 161.67 (15 Dec 167) | – | 161.67 | – | 161.67 | 167.33 | 172.67 | 172.67 | 167.33 | 161.67 | 161.67 | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.95 (20) | Free street parking/Superhost | – | – | – | – | – | – | 202 | 202 | 209.5 | 217 | 209.5 | 202 | 202 | 202 | 210 | 218 (15 Dec 222) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 185.33 | – | – | 185.33 | 155 | 185.33 | 190.33 | 195.33* | 195.33 | 190.33 | 185.33 | – | – |
| **Ours** | | | | | not bookable | **196.5** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **196.5** | not bookable | not bookable | **167.33** | **175.67** | not bookable | not bookable | not bookable | not bookable | **179** | **167.5** | **179.67** | **196.5** | not bookable | **150.33** | **150.67** | not bookable | **171.67** | **118.43** | **148.33** | **148.33** | **148.33** | **148.67** | **148.33** | **149** | **173.33** | **159** |
| 1455876748739910219 (unsynced, ours) | | | | | **225.5** | not bookable | **226.5** | **224** | **214** | **203** | **201.5** | **200.5** | **200** | **200.5** | **201.5** | **204.5** | **207** | **207** | **210** | **226** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **219.5** | **197.33** | **206** | **208.75** | **215.67** | **202.67** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **187.33** | **182.33** | **229.5** | **206** | **169.29** | **185.33** | **183.33** | **181** | **180.33** | **180.67** | **181** | **205.33** | **190** |
| **Comp median (n)** | | | | | **270** (1) | **222** (1) | **212** (2) | **225** (3) | **225** (3) | **212** (4) | **202** (5) | **202** (5) | **209.5** (5) | **217** (5) | **209.5** (5) | **203** (5) | **203.5** (6) | **205** (5) | **207** (5) | **216.5** (4) | **225** (2) | n/a (0) | n/a (0) | n/a (0) | **228** (1) | n/a (0) | n/a (0) | n/a (0) | **270** (1) | **225.17** (4) | **225** (3) | **300** (1) | **300** (1) | **270** (1) | n/a (0) | n/a (0) | n/a (0) | **222** (1) | **222** (1) | **243** (1) | **203.33** (5) | **223.33** (5) | **225** (3) | **199** (7) | **172.43** (5) | **194.33** (6) | **201.67** (7) | **199** (7) | **199** (7) | **212** (6) | **211.17** (6) | **199** (5) | **224.17** (4) |
| **Band median (n)** | | | | | 270 (1) | 204.5 (4) | 181.5 (9) | 199 (9) | 199 (9) | 199 (9) | 187.5 (10) | 187.5 (8) | 187.5 (10) | 187.5 (10) | 187.5 (10) | 176 (9) | 176 (11) | 190 (10) | 175 (9) | 155.5 (7) | 197 (4) | n/a (0) | 194.75 (2) | 184.5 (4) | 185.5 (5) | 184.33 (3) | 230 (1) | 209 (3) | 223.75 (4) | 183.33 (12) | 197.83 (10) | 258.69 (2) | 235 (3) | 255 (2) | 235 (1) | 230 (1) | 230 (1) | 197.33 (4) | 198.5 (4) | 207.17 (4) | 162.5 (10) | 183.33 (10) | 193.75 (10) | 187.33 (12) | 140.71 (14) | 168.67 (12) | 183.33 (14) | 183.33 (14) | 168.67 (14) | 183.33 (14) | 197.83 (12) | 175 (11) | 183.33 (12) |
| **Our pctl (vs comp median)** | | | | | – | P0 (-11.5%) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-25.7%) | P0 (-21.9%) | – | – | – | – | – | – | P0 (-19.1%) | P0 (-11.5%) | – | P20 (-26.1%) | P0 (-32.5%) | – | P28 (-13.7%) | P20 (-31.3%) | P17 (-23.7%) | P14 (-26.4%) | P14 (-25.5%) | P14 (-25.3%) | P0 (-30.0%) | P0 (-29.4%) | P40 (-12.9%) | P0 (-29.1%) |

### P09 Greenwich 1BR, sleeps 4 (ours: Airbnb 1681417771483132994, 5.0 (3)); 1.8 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 15 Jan-17 Jan | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 26 Dec-28 Dec | 17 Dec-19 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony | 168 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 168 | – | 168 |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed | 165 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 165 | – | 165 |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed | – | – | – | 152.5 (15 Dec 143.5) | – | – | – | 155.5 | – | – | 160.5 | – | – | – | – | – | – | – | – | 179.5 (15 Dec 172.5) | – | – | – | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | Superhost/balcony/Guest fav | – | 248.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5* | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | 200.5 | – | – | – | 248.5 | 248.5 | 248.5 | 244.67 | 248.5 | – | – |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.69 | 3 | 4.3 (23) | none listed | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 163 | – | – | 219.5 (15 Dec 225) | 205.5 (15 Dec 210) | 193.5 | 181.33 (15 Dec 185) | – | 227 | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 242.67 | – | – | – |
| **Ours** | | | | | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable |
| **Comp median (n)** | | | | | **166.5** (2) | **248.5** (1) | **200.5** (1) | **176.5** (2) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **178** (2) | **200.5** (1) | **200.5** (1) | **180.5** (2) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **200.5** (1) | **163** (1) | n/a (0) | n/a (0) | **234** (2) | **205.5** (3) | **221** (2) | **242.67** (3) | **168** (3) | **227** (1) | **166.5** (2) |
| **Band median (n)** | | | | | 166.5 (4) | 130 (3) | 174.5 (7) | 162 (10) | 174.5 (9) | 169.25 (10) | 132.25 (12) | 155.5 (15) | 160.75 (14) | 183.5 (8) | 183.5 (8) | 183.5 (10) | 174.5 (11) | 128.25 (12) | 150 (13) | 174.5 (9) | 202 (5) | 229.5 (3) | 203 (4) | 186.5 (7) | 144.5 (5) | 175.67 (6) | 168 (9) | 161 (3) | 147.5 (5) |
| **Our pctl (vs comp median)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |

### P12 Mile End 2BR, sleeps 6 (ours: Airbnb 1414703602412646285, 4.27 (15)); 1.3 km box, search party 4

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 15 Jan-17 Jan | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 26 Dec-28 Dec | 17 Dec-19 Dec | 20 Dec-28 Dec | 16 Dec-19 Dec | 17 Dec-20 Dec | 19 Dec-22 Dec | 21 Dec-24 Dec | 24 Dec-27 Dec | 27 Dec-29 Dec | 28 Dec-6 Jan | 6 Jan-9 Jan | 10 Jan-13 Jan | 11 Jan-14 Jan | 13 Jan-16 Jan | 14 Jan-17 Jan | 18 Jan-21 Jan | 19 Jan-21 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed | – | – | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | 237.5 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 225 | 225 | 225 | 225 | 225 | 225 | 237.5 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 351.67 | – | – | – | 279.88 | – | – | – | 306.67* | 383.33* | – | – | 283.33 | 280 | 276.67 | 283.33* | 290 | 276.67 | – |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.86 (81) | Superhost | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 175 (15 Dec 176.67) | – | – | – | – | 144 | 143.33 | 152 | 160 (15 Dec 158) | 146.67 | – |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.82 (22) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 225 | 220 | 220 | 225* | 230 | 220 | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded) | 1035 | 1035 | 1035 | 1035* | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1035 | 1032.33 | 1035 | 1035 | 1035 | 879 | – | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 1035 | 878.78 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 1032.33 | 1035 |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.58 (31) | Lift | – | – | – | – | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | – | – | – | – | – | – | – | – | 282 | – | 272.5* | – | 269.33 (15 Dec 282) | – | – | – | – | – | – | 282 | 282 | 282 | 282 | 282 | 282 | – |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); listing page: no air conditioning | – | – | – | – | 195.5 | 195.5 | 195.5 | 195.5 | 206 | – | – | – | – | – | – | – | – | – | – | 279.5 | 279.5 | 269.67 | – | – | – | – | – | – | – | – | – | – | – | – | 185.67 | 185.67 | – | – | – | – |
| **Ours** | | | | | **276.5** | not bookable | not bookable | **253.5** | **240** | **224** | **221** | **222** | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | not bookable | **268** | not bookable | **271.67** | **259.67** | not bookable | not bookable | not bookable | not bookable | not bookable | **206.33** | **209.33** | **210** | **231.67** | **240.67** | **236** | **251.5** |
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | **237.5** (1) | **237.5** (1) | **237.5** (3) | **237.5** (3) | **237.5** (3) | **237.5** (3) | **237.5** (3) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | **259.75** (2) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | **279.5** (1) | **279.5** (1) | **310.67** (2) | **282** (1) | n/a (0) | **272.5** (1) | **279.88** (1) | **269.33** (1) | n/a (0) | n/a (0) | **240.84** (2) | **383.33** (1) | n/a (0) | n/a (0) | **253.5** (4) | **222.5** (6) | **222.5** (6) | **225** (5) | **230** (5) | **225** (5) | **237.5** (1) |
| **Band median (n)** | | | | | 361 (4) | 299.75 (6) | 258 (11) | 251.5 (14) | 233.25 (20) | 237.5 (19) | 233.25 (18) | 237.5 (19) | 243.5 (19) | 258 (15) | 248.5 (15) | 251 (16) | 245.25 (16) | 237.5 (17) | 222.5 (11) | 260.5 (10) | 303.5 (10) | 407.25 (6) | 273.75 (8) | 265 (9) | 279.5 (9) | 270.17 (12) | 272 (8) | 315 (6) | 238.5 (9) | 280.44 (10) | 234.33 (8) | 306.67 (7) | 306.67 (5) | 232.67 (9) | 261 (9) | 328.25 (4) | 282.56 (7) | 225 (19) | 226.5 (22) | 220 (23) | 228 (17) | 232.67 (21) | 224.5 (18) | 237.5 (13) |
| **Our pctl (vs comp median)** | | | | | – | – | – | P100 (+6.7%) | P67 (+1.1%) | P33 (-5.7%) | P33 (-6.9%) | P33 (-6.5%) | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | P0 (-1.7%) | – | P100 (+0.9%) | – | – | – | – | – | – | P0 (-18.6%) | P33 (-5.9%) | P33 (-5.6%) | P60 (+3.0%) | P60 (+4.6%) | P60 (+4.9%) | P100 (+5.9%) |

### P07 Woolwich 1BR, sleeps 4 (blocked on purpose; no Airbnb listing id of ours on file); reference band only, 1.0 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 15 Jan-17 Jan | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 17 Dec-19 Dec | 8 Jan-10 Jan | 7 Jan-9 Jan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Comp median (n)** | | | | | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) | n/a (0) |
| **Band median (n)** | | | | | 193.75 (2) | 187.5 (4) | 183.25 (4) | 179 (4) | 176.5 (4) | 176.5 (3) | 176.5 (4) | 176.5 (4) | 211.5 (4) | 183.75 (4) | 179 (4) |

### P15 Devons Road 1BR, sleeps 4 (no listing of ours); 1.3 km box, search party 3

| Airbnb id | km | Sleeps | Rating (n) | Differentiators | 18 Dec-20 Dec | 22 Dec-24 Dec | 15 Jan-17 Jan | 14 Jan-16 Jan | 13 Jan-15 Jan | 12 Jan-14 Jan | 11 Jan-13 Jan | 10 Jan-12 Jan | 9 Jan-11 Jan | 8 Jan-10 Jan | 7 Jan-9 Jan | 6 Jan-8 Jan | 5 Jan-7 Jan | 4 Jan-6 Jan | 3 Jan-5 Jan | 2 Jan-4 Jan | 1 Jan-3 Jan | 31 Dec-2 Jan | 25 Dec-27 Dec | 24 Dec-26 Dec | 23 Dec-25 Dec | 23 Dec-26 Dec | 20 Dec-22 Dec | 26 Dec-28 Dec | 17 Dec-19 Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.65 | 5 | 4.73 (11) | none listed | – | – | 218 | 183* (15 Dec 205.5) | 170.5 | 170.5 | 170.5 | 170.5* | 183 | 195.5 | 183 | 170.5 | 170.5 | 170.5 | 170.5 | 183 | – | – | – | – | – | – | – | – | – |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (14) | Superhost/Guest fav | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | 198* (15 Dec 199.67) | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.81 | 3 | 4.87 (15) | Paid parking/Superhost | – | 135 | 160 | 147.5 | 135 | 135 | 135 | 135 | 147.5 | 160 | 147.5 | 135 | 135 | 135 | 135 | 147.5 | 160 | – | – | – | 135 | – | – | – | 141 |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.85 | 4 | 4.71 (14) | Lift/Paid parking | – | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5 | 167.5* | 167.5* | – | – | – | – | 167.5 | 167.5 | 159.67 | 167.5 | – | – |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.84 | 4 | 4.92 (25) | Free parking/Guest fav | – | – | 181 | 181 | 181 | 181 | 181 | 181 | 181 | 181 | 181 | 181* | 181 | 181* | 181 | 181* | – | – | – | 145 | – | – | – | – | 145 |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.97 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off/Superhost | – | – | 125.5 | 124 | 122.5 | 122.5 | 122.5 | 124 | 125.5 | 125.5 | 124* | 122.5 | 122.5 | 122.5 | 149 | 175.5 | – | – | – | – | – | – | – | – | 139.5 |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.03 | 4 | 4.64 (14) | Lift | – | – | 200 | 195 | 190 | 190 | 190 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| **Comp median (n)** | | | | | n/a (0) | **151.25** (2) | **174.25** (6) | **174.25** (6) | **169** (6) | **169** (6) | **169** (6) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **167.5** (5) | **178.25** (4) | **160** (1) | n/a (0) | n/a (0) | **156.25** (2) | **151.25** (2) | **178.83** (2) | **167.5** (1) | n/a (0) | **141** (3) |
| **Band median (n)** | | | | | 150 (1) | 153.5 (6) | 167.5 (12) | 167.5 (9) | 167.5 (11) | 169 (10) | 169 (10) | 135 (9) | 149.5 (11) | 160 (11) | 149.5 (9) | 138.5 (10) | 143 (12) | 138.5 (8) | 144 (9) | 175 (7) | 160 (3) | n/a (0) | 176.25 (2) | 167.5 (5) | 167.5 (7) | 175 (4) | 150 (3) | 177.5 (3) | 140.25 (4) |

Data gaps:
- Booking.com (all refs, incl. which rate plan/promotions produced P12's £187.29/n on 20-28 Dec): NOT CHECKED (AWS WAF; no bypass). Booking time of the 20-28 Dec stay vs Reyhan's 13:27Z P12 edits: NOT CHECKED.
- Cancellation policy, Superhost and current listing-page differentiators: NOT CHECKED today (carried from 25 Oct-15 Nov reads).
- P04 7 Jan: which factor (demand factor or OBA) moved overnight is NOT VERIFIED (no 15 Dec reason call for that date).
- Why Airbnb cards move without a room move (P12 16-19 Dec and 1455 16-19/16-20 Dec on same-day check-in; struck-through prices on P12 10-13 Jan; 1455's daily -£25 on the night about 28 days out): NOT VERIFIED.
- Thin samples: P12 Dec stored comps n 0-1 (band n 4-10); P04 20-24 Dec stored n 0, band-op n 1-4. Christmas stays mostly sold out among comps.
- P07: no stored comp set (band only). P15: no listing of ours. P09/P01: numbers only.
- P01 1684834789445533643: not returned for 6 days; no activity check today.
- 16 Dec room prices come from `get_neighbourhood_data` `final_price` (not in `prices.csv`).
- Supported ranges convert all-in medians to room prices with our own card/room ratio per stay: approximate.
