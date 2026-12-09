# Competitor positioning: CENTRAL/NORTH (D = 2026-12-09)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: P06 intentional blocks (blocked nights excluded; only the now-open and newly sold nights are priced), P14 special setup (numbers only), Booking.com Visibility Booster, promotion stacking, 15%/20% stay discounts, Booking.com +15% markup and derived rate plans, P08 handback (not searched).
- **Comp ids unchanged, none replaced.** All 80 kept / peer / own listing pages returned HTTP 200 (9 Dec 07:07:05–07:09:24Z). New reviews since 8 Dec: 1688600915462932837 (21 → 22), 1182369331195783741 4.94 (54) → 4.93 (55), 1537937424523813717 (67 → 68), 6620546 (315 → 316), 1591951958807740931 (26 → 27). **Ours: P05 4.78 (40 → 41)**, P06 4.38 (13), SEG 0, EW 13 0, EW 19 0.
  - Kept ids not returned on any of today's stays (pages live, calendars NOT CHECKED, kept): P06 1399094207699964827, 1420126228540342938, 1273781636585601427, 1259401393497276633, 673753763892997438, 1018722159796386217 (today's P06 stays are mostly Christmas/NYE); SEG 6620546, 1548502477554034012, 52560423, 40810873; P14 1435253477626754812, 1595613237427991150; P17 1537937424523813717, 975294297333089697 (**27th day**). EW: every kept id returned at least once.
- **Searches:** 87 public Airbnb map searches on airbnb.co.uk plus 9 tight-box own-card checks at the Eagle Wharf pin, **checked 2026-12-09 07:06:57–07:14:27Z**; 0 parse failures, no bot challenges. Same boxes, filters and search parameters as 6–8 Dec (search parameter adults=7 with min 4 bedrooms for P05, adults=5 for P06/P11, adults=6 for SEG, adults=3 for P14/P17; EW box 51.5246–51.5446 N, −0.1066 to −0.0746 E, min 1 bedroom, adults=2 and adults=4; tight box 51.5316–51.5376 N, −0.0951 to −0.0861 E).
- **Stays (same dates for comps and us):** defaults **Fri 11–Sun 13 Dec**, **Tue 15–Thu 17 Dec**, **Fri 8–Sun 10 Jan (D+30)**. Specific: **P06 12–17, 13–17, 14–16, 24–27, 25–27 Dec and the two sold stays 17–24 Dec / 27 Dec–4 Jan**; **P11 14–19, 14–16, 17–19, 20–23, 23–26, 24–26 Dec; January 3–6 / 5–7 / 7–9 / 15–17 / 19–21 / 26–28**; **P05 13–15 Dec, 4–12 / 7–12 Jan, the sold 12–21 Jan, Valentine's 13–17 Feb**; **SEG 13–16, 13–20, 18–21, 19–21 Dec; NYE 29 Dec–3 Jan / 29 Dec–2 Jan / 30 Dec–3 Jan; January 2–6 / 4–7 / 5–10 / 15–18**; **EW 15–18, 18–21, 18–22, 20–23, 23–26, 24–26, 24–27 Dec, 30 Dec–2 Jan, 30 Dec–3 Jan, 31 Dec–4 Jan, 3–6, 8–11, 15–18 Jan**.
- **Price basis:** comps = Airbnb total ÷ nights, after offers, **cleaning included, taxes excluded**. Ours = own Airbnb card in the same search where returned (P05, P06, SEG, EW); where not returned (min stay), an estimate on the card model, labelled "est." (EW/SEG 0.72 × PriceLabs + £150; P05 0.900 × Smoobu + £195; P06 0.83 × Smoobu + £129). P11 (Booking.com only) = list Smoobu × 1.15 + £149 ÷ n (Booking.com live NOT CHECKED, WAF; not attempted). P14 = Smoobu room. **Sold stays = Smoobu total ÷ nights** (P06 Airbnb incl. £129 cleaning; P06 Booking.com cleaning field blank, so whether cleaning is inside £1,773.60 is NOT CHECKED; P05 12–21 Jan = £2,112.74 all-in as yesterday). Our prices from `data/snapshots/2026-12-09/prices.csv`; P05 13–16 Feb from PriceLabs `get_listing_prices` (user_price 462/428/422/429, last refreshed 8 Dec 17:16:05Z).
- **PriceLabs (read-only, 4 calls, strictly one per message, all 200):** `get_user_logs` (listing, 8–9 Dec), `get_listing_prices` (P05 13–16 Feb), `get_listing_prices` reason=true (P11 15 Dec), `get_neighbourhood_data` (P06, summary). No write tool, no sync, no Smoobu call.
- **Rows written:** `data/snapshots/2026-12-09/comps.csv` was absent: copied forward from 2026-12-08 under `flock .comps.csv.lock`, then appended **2,703 rows** (84,375 → 87,078 data rows, all 11 fields): mapped units 1,323 (183 kept, 1,089 wider, 51 `:ours`), **EW 1,380** (133 kept, 26 same-pin peer, 1,127 wider, 84 `EW:ours` + 10 tight-box own cards). Tag `comp-central 2026-12-09`. No guest data, no booking references; `adults=` is the search parameter only.

## Overnight: what moved, and why (`get_user_logs` 8–9 Dec; all by Reyhan)
- **P06, 8 Dec 17:12–17:14Z:** removed the **12 Dec +75%** DSO (min 1) and the 13 Dec −2%; added **+15% on 12 Dec–3 Jan**, plus +15% single-night DSOs with stepped min stays 27 Dec (min 7), 28 (6), 29 (5), 30–31 (4), 1–3 Jan (3). **9 Dec 00:21Z:** +15% min 2 on 14–16 Dec and 25–26 Dec, then **+20% min 2 on 25 Dec**. So **13 Dec 331 → 380 (+15%) and 25 Dec 431 → 485 (+12.5%) are Reyhan's DSOs**, not the engine; 12 Dec 532 → 428 is the +75% removal. Both new P06 stays were made on 8 Dec; whether before or after 17:13Z is NOT CHECKED (booked date only).
- **P11, 9 Dec 00:20Z:** **25 Dec +9%, min 2** (also on the Vrbo copy): 25 Dec 270 → 285. **14–18 Dec +5–7% has no edit:** PriceLabs reason 15 Dec: base 286, seasonality −9% → £261, demand −20% → £209, **Occupancy Based Adjustment −10%** (was −15% on 8 Dec) → **£188**. The band eased with the 9–14 Dec record (next-30 50% → 57%). 24 Dec 262 → 233 = engine 15-day step; 8 Jan 174 → 203 = 30-day boundary.
- **SEG, 9 Dec 00:22Z:** 31 Dec +10%, min 4 (31 Dec 603 → 612; the rest of NYE fell 1–4% on the engine). 12–20 Dec +5–6% and 22 Dec 359 → 419 (booked) have no edit (engine).
- **EW 13, 9 Dec 00:22Z:** 25 Dec +15%, min 3 (259 → 268). 15–24 Dec −4 to −12% is the engine (no edit). **EW 19:** 8 Dec 17:17Z **3–31 Jan −2%**; 9 Dec 00:23Z **31 Dec +15%, min 4** → **31 Dec 316 → 356**.
- **P05:** 8 Dec 17:15Z 10–11 Jan min 2 (no price). Prices flat (P05 not pushed since 8 Dec 17:16Z).

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (open and sold stays) | Rating ours vs kept median; review gap | Booked vs market, next 30 (PriceLabs) | Supported positioning |
|---|---|---|---|---|---|
| **P06 2BR** (priority; block lifted) | 12 (0–4) | **Open 13–17 Dec est. £333: P67 / +2% kept (£326, n 3), P43 / −10% wider (£371, n 60)**; 12–17 card £333: P19 / −32% wider (n 26); **14–16 card £358: P100 / +9% kept (n 4), P58 / +5% wider**; 15–17 est. £362: P100 / +11%, P57 / +9%<br>**Open 24–27 Dec est. £427: P0 / −47% kept (n 1), P35 / −15% wider (£502, n 40); 25–27 card £457.50: P44 / −4% wider (£474, n 34)**<br>**SOLD 17–24 Dec Booking.com £253.37/n: P0 / −45% wider (£459, n 25; cheapest £262 rated 4.0)**<br>**SOLD 27 Dec–4 Jan Airbnb £260.63/n all-in: P0 / −68% wider (£807, n 20; cheapest £467 rated 4.33)** | **4.38 (13)** vs 4.67 (34.5); −21.5 | 73% vs 47% (next 60 87% vs 32%) | `quality_premium` **−0.116 → −12% vs median**; `recommend(0.73, 0.47, P0–P100)` → raise +10% where under P75. **Evidence supports ~12% under the wider median**: 13–17 / 12–17 Dec (−10% / −32%) and 24–27 Dec (−15%) are there or below: **hold**; **14–16 Dec after the +15% is +5% wider / P100 kept: not supported, ≈ £300 card (−16%)**; 25–27 Dec (+20% on 25 Dec) at −4%: ≈ £417 card supported (−9%). **Both new stays sold at P0**, 37% (17–24 Dec, vs £404) and 63% (27 Dec–4 Jan, vs £710) under the −12% level (survivor comps: upper bound). |
| **P11 2BR** | 12 (4–9) | **14–19 Dec darts £266.70: P17 / −20% kept (£332, n 6), P31 / −15% wider**; 14–16 £289.55 P33 / −20%; 15–17 £295.30 P22 / −18%, P48 / −2% wider; 17–19 £339.00 P17 / −25%<br>**20–23 Dec: booked (Booking.com 19–23 Dec, made 24 Sep)**: the +14–18% on 21–22 Dec is on sold nights (list would be P17 / −27%)<br>**23–26 Dec £342.15: P60 / 0% kept (£342, n 5); 24–26 Dec £372.35: P50 / −7% kept (£400, n 4), P59 / +7% wider**<br>**January: P25–P71 kept / −10% to +4%; 8–10 Jan (8 Jan 174 → 203) £291.27: P56 / 0% kept (£290, n 9), P54 / +1% wider** | Booking.com only: no comparable rating (kept median 4.66, 38.5 reviews) | **57% vs 45%** (next 60 28% vs 30%) | `quality_premium` 0; `recommend(0.57, 0.45, P17–P71)` → **raise +10%** on every open stay under P75. **14–19 Dec: evidence supports the kept median (0%), rooms ≈ £263 darts / £326 (17–19) vs £206 / £230: today still −18% to −25% on list.** 23–26 / 24–26 Dec at the median: **hold** (no case for a further cut or rise). January: on next-60 (28% vs 30%, in line) `recommend` → hold at P50+, +5% below P50: 3–6, 19–21, 26–28 Jan +5%; 8–10 Jan at P56 / 0%: **hold**. |
| **P05 4BR** | 6 (1–4) | **13–15 Dec card £420.00: P50 / −3% kept (£434, n 4), P38 / −7% wider (£450, n 8)**<br>**12–21 Jan SOLD £234.75/n all-in: P0 / −35% kept (£361, n 3), P0 / −35% wider (£360, n 8)**; 21% under the cheapest (£296, rated 4.15)<br>**Valentine's 13–17 Feb card £431.50: P25 / −12% kept (£489, n 4), P33 / −7% wider (£462, n 9)**<br>4–12 Jan card £347.88 (8n, weekly): P67 / +16% kept (n 3), P56 / +5% wider; 7–12 Jan card £380.20: P75 / +6%, P64 / +4% | **4.78 (41)** vs 4.50 (17); **+24** | **73% vs 49%** (next 60 58% vs 33%) | `quality_premium` **+0.112**; `recommend(0.73, 0.49, P25–P50, 0.112)` → **raise +21.2%**; comp evidence caps it at **+11% vs median**: **13–15 Dec card ≈ £482 (room ≈ £503 vs £421.50), Valentine's card ≈ £543 (room ≈ £562 vs £435.25)**. January open run at P56–P75 / +4–6%: inside the +11%, hold. The 12–21 Jan sale stays at P0. |
| **SEG 3BR** (reference, not mapped) | 11 (0–4) | **12–23 Dec (open 13–20): 13–16 card £289.67 P33 / −11% kept (£325, n 3), P33 / −14% wider; 15–17 card £308 P33 / −13% kept, P30 / −17% wider; 18–21 card £332.33 P0 / −36% wider (£518, n 5); 13–20 (7n) card £278 P0 / −43% wider (n 6)**<br>**NYE 29 Dec–3 Jan card £424.80: P0 / −39% wider (£694, n 3: £483 rated 3.14, £694 4.67, £903 4.75)**; 29 Dec–2 Jan £451 P0 / −35% (n 2); 30 Dec–3 Jan £419 P0 / −40% (n 3); kept n 0<br>**January: 2–6 £278.50 P0 / −20% kept; 4–7 £258.67 P0 / −20% kept (£325, n 4), P45 / −6% wider; 5–10 £237.80 P0 / −31%; 8–10 est. £283.44 P0 / −41% (n 1), P0 / −16% wider; 15–18 est. £242.48 P0 / −34% kept (£366, n 4), P37 / −20% wider** | **0 reviews** vs 4.87 (34); −34 | 40% vs 45% | `quality_premium` 0; `recommend(0.40, 0.45, P0–P45)` → **raise +5%**. **The +5–17% on 12–23 Dec is supported**: still P0–P33, −11% to −43%. **NYE: supported ≥ £483 card (+14%, the 3.14-rated 3-bed); the cheaper 4.28-rated one is no longer returned.** **January: every stay P0 of kept: remove Reyhan's −4%.** |
| **EW 13 / 19** (reference, not mapped) | 12 (1–6) | **13, 10–24 Dec (cut 5–8%): 15–18 card £194.33 P20 / −27% kept (£264, n 5), P28 / −17% wider, +2% vs 1-bed (£191); 18–22 card £193.25 P0 / −47% kept (£362, n 3), P4 / −31% wider (£280, n 25), −21% vs 1-bed (£246); 20–23 card £193.33 P25 / −28% kept, P15 / −31% wider, −11% vs 1-bed; 23–26 £218.33 P60 / +4% kept, P27 / −17% wider; 24–27 £231.33 P50 / −5% kept, P33 / −9% wider**<br>**19 NYE 30 Dec–3 Jan card £259.50 (was £250.50): P0 / −38% kept (n 1: £421), P10 / −31% wider (£373, n 20), −16% vs 1-bed (£310, n 7)**; 4-adult £290.00 P0 / −36% kept, P12 / −31% wider; 31 Dec–4 Jan £235.00 P0 / −36% kept, P10 / −36% wider | 0 reviews (both) vs 4.82 (35) | 13: 37%, 19: 40% vs 50% | `quality_premium` 0; `recommend(0.37 / 0.40, 0.50, P0–P60)` → **fix-listing, 0%** for both. **13's 10–24 Dec cut is not supported on 18–23 Dec** (P0–P25 kept, −21% / −11% vs 1-bed): supported **back to at least 8 Dec (+5–8%)**, up to the 1-bed median on 18–22 (+27%, £246). 15–18 Dec at the 1-bed median: the cut is neutral there. **19 NYE +15% (31 Dec) is supported and still short:** −31% wider; supported up to the wider median less a 10% new-listing allowance (£336, +29%). |
| **P14 1BR** (numbers only) | 12 (3–8) | P100 on every kept stay | not on Airbnb; kept median 4.865 (22) | 0% vs 43% | **£565 = +85% to +95% vs kept median, +72% to +136% vs wider.** |
| P17 1BR | 7 (1–3) | n/a | kept median 4.69 (55) | n/a | Not in PriceLabs/Smoobu: reference set only. |
| P08 2BR | not searched | – | – | handback | Moot (policy). |

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): block lifted, open nights and new stays
Calendar today: 10–11 Dec booked; **12–16 Dec open** (12–13 min 4, 14–16 min 2); 17–23 Dec Booking.com; **24–26 Dec open** (24 min 3, 25–26 min 2); 27 Dec–3 Jan Airbnb; 4 Jan onward blocked (policy; excluded).

| Stay | Smoobu room avg 9 Dec (8 Dec) | Ours, comparable | Kept median (n) | Pct / vs kept | Wider median (n); pct / vs | −12% level (quality) |
|---|---|---|---|---|---|---|
| 12–17 Dec (5n) | £375.40 (12 Dec 532 → 428; 13–16 were blocked) | card **£333.00** | – (0) | n = 0 | £488 (26); **P19 / −32%** | £429: below it, hold |
| **13–17 Dec (4n)** | £362.25 (13 Dec 331 → 380) | est. £332.92 (no card) | £326 (3) | **P67 / +2%** | £371 (60); **P43 / −10%** | £326: at it, hold |
| **14–16 Dec (2n)** | £357.00 (+15% DSO) | card **£358.00** | £328 (4) | **P100 / +9%** | £341 (64); P58 / +5% | **£300: card −16%** |
| 15–17 Dec (2n, default midweek) | £358.50 | est. £362.06 | £328 (4) | P100 / +11% | £334 (65); P57 / +9% | £294 |
| **24–27 Dec (3n)** | £463.00 | est. £427.29 (no card although open, min 3: cause NOT CHECKED) | £801 (1) | P0 / −47% | £502 (40); **P35 / −15%** | £442: below it, hold |
| **25–27 Dec (2n)** | £487.50 (25 Dec 431 → 485, 26 Dec 455 → 490) | card **£457.50** | – (0) | n = 0 | £474 (34); **P44 / −4%** | **£417: card −9%** |
| **17–24 Dec SOLD Booking.com** | today £394.43 (8 Dec, then blocked: £345.29) | **paid £253.37/n** | – (0) | n = 0 | £459 (25; min £262 rated 4.0); **P0 / −45%** | £404 |
| **27 Dec–4 Jan SOLD Airbnb** | today £522.62 (8 Dec: £479.88) | **paid £260.63/n all-in** (room £244.50) | – (0) | n = 0 | £807 (20; min £467 rated 4.33); **P0 / −68%** | £710 |

- **Paid vs list (size only; the paid-vs-price lane owns the cause):** Booking.com 17–24 Dec: Standard = today's Smoobu × 1.15 = £453.59, after Weekly −15% = £385.55; **paid £253.37 = 0.657×** (−34%; on the 8 Dec pre-edit prices 0.751×, −25%). Whether £1,773.60 includes cleaning: NOT CHECKED; Booking.com promotions on P06: NOT CHECKED (policy: stacked promotions explain a gap; size reported). Airbnb 27 Dec–4 Jan: room £244.50 = **0.468× today's Smoobu** (0.550× after Weekly 15%, 0.612× after Weekly and the 0.9 layer); on the 8 Dec prices 0.510× / 0.599× / 0.666×. Same order as the P05 12–21 Jan sale (0.585×).
- **PriceLabs Nearby Listings (labelled reference, `get_neighbourhood_data`, 9 Dec; compset NL, 1–3 BR, 314 listings; period not stated in the payload):** 2 BR P25 £322 / P50 £414 / P75 £523 / P90 £692 (n 214); "27–31 Dec market prices +30.5% vs surrounding dates"; occupancy surge 28 Dec–1 Jan +23%. Our open-night rooms £352–£362 (14–16 Dec) sit P25–P50; 25–26 Dec £485–£490 sit P50–P75.
- `quality_premium(4.38, 4.67)` = **−0.116**. `recommend(0.73, 0.47, …)` says raise +10% under P75 on demand; comps and rating say ~12% under the median. Reconciled: hold where we already sit near −12% (12–17, 13–17, 24–27 Dec), take back 14–16 Dec and trim 25–27 Dec. Both new stays were sold far below any of these levels.

## P11 Camden (3064196; Booking.com only)

| Stay | Ours room avg 9 Dec (8 Dec) | List all-in (×1.15 + £149/n) | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs |
|---|---|---|---|---|---|
| Fri 11–Sun 13 Dec | £271.00 (booked) | £386.15 | £370 (4) | not open | £368 (12) |
| **14–19 Dec, darts** | **£206.00** (£195.60) | **£266.70** | £332 (6) | **P17 / −20%** | £315 (32); P31 / −15% |
| 14–16 Dec | £187.00 (£177.50) | £289.55 | £362 (9) | P33 / −20% | £312 (45); P40 / −7% |
| 15–17 Dec (default midweek) | £192.00 (£182.00) | £295.30 | £362 (9) | P22 / −18% | £302 (56); P48 / −2% |
| 17–19 Dec | £230.00 (£219.00) | £339.00 | £449 (6) | P17 / −25% | £384 (31); P32 / −12% |
| 20–23 Dec | £240.67 (21 Dec 219 → 249, 22 Dec 208 → 245) | £326.43 | £444 (6) | **booked** (ref. P17 / −27%) | £359 (31) |
| **23–26 Dec** | £254.33 (£256.67) | £342.15 | £342 (5) | **P60 / 0%** | £334 (32); P56 / +2% |
| **24–26 Dec** | £259.00 (24 Dec 262 → 233, 25 Dec 270 → 285) | £372.35 | £400 (4) | **P50 / −7%** | £348 (32); P59 / +7% |
| 3–6 Jan | £189.67 | £267.78 | £296 (8) | P25 / −10% | £269 (54); P50 / 0% |
| 5–7 Jan | £195.50 | £299.32 | £288 (7) | P71 / +4% | £285 (41); P63 / +5% |
| 7–9 Jan | £197.50 (£183.00) | £301.62 | £290 (7) | P71 / +4% | £290 (39); P56 / +4% |
| **8–10 Jan (D+30)** | **£188.50** (£173.50; 8 Jan 174 → 203) | £291.27 | £290 (9) | **P56 / 0%** | £288 (46); P54 / +1% |
| 15–17 Jan | £182.00 | £283.80 | £290 (8) | P50 / −2% | £295 (43); P42 / −4% |
| 19–21 Jan | £160.50 | £259.07 | £272 (7) | P29 / −5% | £256 (53); P53 / +1% |
| 26–28 Jan | £162.00 | £260.80 | £262 (7) | P43 / −1% | £259 (49); P51 / +1% |

- **14–18 Dec (+5–7% again, engine: OBA −15% → −10%): P17–P33 of kept, −18% to −25%** (darts −24% → −20%). The rise closes 4 pts; the kept median is still supported. 12–13 Dec are now inside the 9–14 Dec booking.
- **20–23 Dec is sold** (Booking.com 19–23 Dec): the 21–22 Dec +14–18% has no revenue effect.
- **24–26 Dec: P50 / −7% kept after the engine's 24 Dec −11% and Reyhan's +9% on 25 Dec**; 23–26 at P60 / 0%: hold.
- **January: 8 Jan +17% (30-day boundary) lands 8–10 Jan at the median (P56 / 0%).** Kept medians fell for 19–21 Jan (£322 → £272) and 26–28 Jan (£296 → £262): those stays are now at the median without any change on our side.

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Stay | Smoobu room 9 Dec (8 Dec); min | Our Airbnb card all-in/night | Kept median (n) | Pct / vs | Wider (n): pct / vs | +11.2% supported: card; room |
|---|---|---|---|---|---|---|
| **13–15 Dec** | 421/422 = **£421.50** (£422.00); min 2 | **£420.00** (£420.50) | £434 (4) | **P50 / −3%** | £450 (8): P38 / −7% | **£482; ≈ £503** |
| 4–12 Jan (8n, the open run) | £422.88; min 2–3 | £347.88 (weekly in card) | £299 (3) | P67 / +16% | £331 (9): P56 / +5% | hold |
| 7–12 Jan | £421.00 (£417.80); min 2–3 | £380.20 | £358 (4) | P75 / +6% | £365 (11): P64 / +4% | hold |
| 8–10 Jan (D+30) | £434.50; min 3 | est. £488.55 (no card) | £409 (3) | P100 / +19% | £419 (10): P90 / +17% | hold |
| **12–21 Jan SOLD** | sale-time (7 Dec) £364.11; today £404.67 | **paid £234.75 all-in** | £361 (3: £296 rated 4.15, £361 3.93, £634 4.91) | **P0 / −35%** | £360 (8): **P0 / −35%** | – |
| **13–17 Feb, Valentine's** | user_price 462/428/422/429 = **£435.25** (£434.00); min 4 | **£431.50** (£432.00) | £489 (4) | **P25 / −12%** | £462 (9): P33 / −7% | **£543; ≈ £562** |

- 13–15 Dec flat on yesterday (P50 / −3%); **Valentine's P25 / −12% for the 17th day**. Supported +11% vs median on both (quality +0.112; booked 73% vs 49%).
- 12–21 Jan sale: unchanged, P0 of every 4-bed on those dates. No further P05 Airbnb booking in today's feed.
- Quality peers: 912053248917940403 (4.90, Superhost, lift, park view; £648 on 13–15 Dec) and 1639043256346803626 (4.91, Superhost, terrace, parking; £742 Valentine's). Cheap end £296–£400 is rated 3.93–4.15.

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)
- **12–23 Dec (+5–17%; 12 Dec blocked, 21–23 Dec booked):** open 13–20 Dec. Cards 13–16 £277 → **£289.67** (P33 / −11% kept), 15–17 £295 → **£308** (P33 / −13% kept, P30 / −17% wider), 18–21 £319 → **£332.33** (wider n 5: £338 rated 4.5, £474, £518, £669, £701 → P0 / −36%), 19–21 **£361.50** (wider n 1, £522), 13–20 **£278** (7n: P0 / −43% wider, n 6). **The rise is supported; still under every like-for-like median.**
- **NYE 29 Dec–3 Jan card £424.80** (was £429.40; 0.72 × £2,741 + £150 = £2,123.52 = card £2,124). Wider 3-beds: **£483 (rated 3.14), £694 (4.67), £903 (4.75)** → P0 / −39%. The 4.28-rated 3-bed (£399–£410 yesterday) is no longer returned. 29 Dec–2 Jan £451 vs £485 / £911; 30 Dec–3 Jan £419 vs £485 / £703 / £911. Reyhan's 31 Dec +10% is net +1.5% after the engine. **Supported: ≥ £483 card (+14%).**
- **January (Reyhan's −4% from 4 Jan):** 2–6 £278.50 P0 / −20% kept (n 2), P30 / −20% wider; 4–7 £258.67 P0 / −20% kept (£325, n 4), P45 / −6% wider; 5–10 £237.80 P0 / −31% (n 1), P21 / −31% wider; 8–10 est. £283.44 P0 / −41% (n 1), P0 / −16% wider (n 5); 15–18 est. £242.48 P0 / −34% kept (£366, n 4), P37 / −20% wider. **Supported: remove the −4%** (every January stay is P0 of kept).
- `quality_premium` 0 (0 reviews). `recommend(0.40, 0.45, P0–P45)` → raise +5%.

## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)
- **13, 10–24 Dec cut 5–8% (engine; no edit):** cards now differ from 19 (13 £194.33 vs 19 £203.67 on 15–18 Dec; both = 0.72 × PriceLabs + £150). **18–22 Dec £193.25 (was £202.75): P0 / −47% kept (£362, n 3: 1250512672064107419 lift/view £362, 1315190565407426549 loft £330, 1257933263893456479 balcony £365), P4 / −31% wider (£280, n 25), −21% vs 1-bed (£246, n 7).** 20–23 Dec £193.33: P25 / −28% kept, −11% vs 1-bed. 15–18 Dec £194.33: P20 / −27% kept, +2% vs 1-bed (£191). 23–26 Dec £218.33: P60 / +4% kept, at the 1-bed median. 24–27 Dec £231.33 (Reyhan +15% on 25 Dec): P50 / −5% kept, P33 / −9% wider. **The cut is not supported on 18–23 Dec**; neutral on 15–18 and 23–27 Dec.
- **19 NYE 30 Dec–3 Jan card £259.50 (was £250.50; 31 Dec 316 → 356 = Reyhan +15%; 0.72 × £1,232 + £150 = £1,037.04 = card £1,038): P0 / −38% kept (n 1, £421), P10 / −31% wider (£373, n 20), −16% vs 1-bed (£310, n 7).** 4-adult £290.00: −36% kept, P12 / −31% wider. 31 Dec–4 Jan £235.00: P0 / −36% kept (£369, n 3), P10 / −36% wider. **Supported: the rise, and more**: up to £336 (wider median less a 10% new-listing allowance).
- `recommend` → **fix-listing, 0%** for both (13 at 37%, 19 at 40% vs 50%); the lever is the layers under the base (0.72 card factor, occupancy band), not base 295.

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- £565 on every open night (min 3–4); 0% booked next 30 vs market 43%. Vs kept: 11–13 Dec +87% (n 4), 15–17 Dec +95% (n 3), 1–3 Jan +85% (n 4), 8–10 Jan +85% (n 8). Vs wider: +72% to +136%.

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)
- Kept medians: 11–13 Dec £304 (1), 15–17 Dec £210 (1), 1–3 Jan £228 (1), 8–10 Jan £194 (3).

## P08 Islington: handback, not searched (policy).

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-09 07:06:57–07:14:27Z; nightly = total ÷ nights, after offers, cleaning included, taxes excluded; rating (reviews), sleeps and bedrooms from each listing page (9 Dec 07:07:05–07:09:24Z); (±%) = change vs 8 Dec for the same stay; "n/a" = not returned. Every priced row is in `data/snapshots/2026-12-09/comps.csv` (tag `comp-central 2026-12-09`).

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 9 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Mon 14 Dec–Sat 19 Dec (5n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Sun 20 Dec–Wed 23 Dec (3n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Tue 5 Jan–Thu 7 Jan (2n) | Thu 7 Jan–Sat 9 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | £422 (-6%) | £460 | n/a (was £442) | £459 | £524 | £536 | n/a | n/a | £273 | £298 | n/a (was £297) | £296 | £296 | £296 | n/a (was £296) | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (184) | n/a | £312 | n/a | £312 | n/a | n/a | n/a | n/a | £288 | £262 | £262 | £262 | £262 | £262 | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | £378 (-6%) | £425 | £407 | £424 | £490 | £501 | n/a | n/a | £304 | £306 | £295 | £284 | £284 | £284 | £284 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.69 (71) | £338 | £438 | £400 | £438 | £438 | £417 | £417 | £438 | £317 | £288 | £338 | £338 | £362 | £438 | n/a (was £438) | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | n/a | £372 | £336 | £378 | £384 | £359 | n/a | n/a | £247 | £272 | £272 | £272 | £272 | £272 | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | n/a | n/a | £328 | £330 | £460 (-1%) | £471 | £507 | £550 | £415 | n/a (was £360) | £360 | £360 | £360 | n/a (was £360) | £360 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.48 (29) | £362 | £362 | £325 | £362 | n/a (was £362) | n/a | £342 | £362 | £342 | £362 | n/a (was £362) | £362 | £362 | n/a (was £362) | n/a (was £362) | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (67) | n/a | £192 | £185 | £192 | £192 | n/a | £307 | £311 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.7 (90) | n/a | £200 | n/a | £200 | n/a | n/a | n/a | n/a | n/a | n/a | £200 | £220 | £220 | £180 | £180 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £130) | n/a (was £165) | n/a | n/a | n/a | £152 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.58 (43) | n/a | £252 | n/a | n/a | n/a | £262 | £317 | n/a | £197 | £195 | n/a | n/a | n/a | £184 | £184 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | £290 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £370 (4) | £362 (9) | £332 (6) | £362 (9) | £449 (6) | £444 (6) | £342 (5) | £400 (4) | £296 (8) | £288 (7) | £290 (7) | £290 (9) | £290 (8) | £272 (7) | £262 (7) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £368 (12) | £312 (45) | £315 (32) | £302 (56) | £384 (31) | £359 (31) | £334 (32) | £348 (32) | £269 (54) | £285 (41) | £290 (39) | £288 (46) | £295 (43) | £256 (53) | £259 (49) | |
| **Ours, room/night (status, min)** | | | | £271 Booked, min 3 | £187 Open, min 3 | £206 Open, min 2/3 | £192 Open, min 3 | £230 Open, min 2 | £241 Booked, min 4 | £254 Open, min 2/3 | £259 Open, min 2 | £190 Open, min 3 | £196 Open, min 3 | £198 Open, min 3 | £188 Open, min 3 | £182 Open, min 3 | £160 Open, min 3 | £162 Open, min 3 | |
| **Ours, comparable basis** | | | | £386 | £290 | £267 | £295 | £339 | £326 | £342 | £372 | £268 | £299 | £302 | £291 | £284 | £259 | £261 | list = Smoobu ×1.15 (policy) + £149/n |
| **Our pct / vs kept median** | | | | excluded (not open) | P33 / -20% | P17 / -20% | P22 / -18% | P17 / -24% | excluded (not open) | P60 / +0% | P50 / -7% | P25 / -10% | P71 / +4% | P71 / +4% | P56 / +0% | P50 / -2% | P29 / -5% | P43 / -1% | |
| Our pct / vs wider median | | | | excluded (not open) | P40 / -7% | P31 / -15% | P48 / -2% | P32 / -12% | excluded (not open) | P56 / +2% | P59 / +7% | P50 / -0% | P63 / +5% | P56 / +4% | P54 / +1% | P42 / -4% | P53 / +1% | P51 / +1% | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 9 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Mon 4 Jan–Tue 12 Jan (8n) | Thu 7 Jan–Tue 12 Jan (5n) | Fri 8 Jan–Sun 10 Jan (2n) | Tue 12 Jan–Thu 21 Jan (9n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | n/a | £469 | n/a | £299 | £347 | £419 | £296 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | n/a | n/a | n/a | £290 | £337 | £409 | n/a | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.9 (31) | £678 | £648 | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | n/a | £400 | £400 | £362 | £370 | £400 | £361 | £388 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (34) | n/a | £390 | n/a | n/a | £596 (+4%) | n/a | £634 (-1%) | £742 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £511 | added 18 Nov |
| **Kept median (n)** | | | | £678 (1) | £434 (4) | £400 (1) | £299 (3) | £358 (4) | £409 (3) | £361 (3) | £489 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £863 (2) | £450 (8) | £415 (4) | £331 (9) | £365 (11) | £419 (10) | £360 (8) | £462 (9) | |
| **Ours, room/night (status, min)** | | | | £554 Booked, min 3 | £422 Open, min 2 | £522 Booked, min 3 | £423 Open, min 2/3 | £421 Open, min 2/3 | £434 Open, min 3 | £405 Booked, min 3 | £435 Open, min 4 | |
| **Ours, comparable basis** | | | | £521 est. | £420 obs | £496 est. | £348 obs | £380 obs | £489 est. | £235 sold | £432 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | excluded (not open) | P50 / -3% | excluded (not open) | P67 / +16% | P75 / +6% | P100 / +19% | P0 / -35% | P25 / -12% | |
| Our pct / vs wider median | | | | excluded (not open) | P38 / -7% | excluded (not open) | P56 / +5% | P64 / +4% | P90 / +17% | P0 / -35% | P33 / -7% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 9 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Sat 12 Dec–Thu 17 Dec (5n) | Sun 13 Dec–Thu 17 Dec (4n) | Mon 14 Dec–Wed 16 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 17 Dec–Thu 24 Dec (7n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 27 Dec–Mon 4 Jan (8n) | Fri 8 Jan–Sun 10 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.67 (15) | n/a | n/a | £326 | £356 | £356 (-12%) | n/a | n/a | n/a | n/a | £400 | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | n/a | n/a | £340 | £340 | £340 | n/a | n/a | n/a | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (62) | n/a | n/a | n/a | £315 | £315 | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.71 (55) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | £801 | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.66 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £306 | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 5 | 4.67 (60) | n/a | n/a | £261 | £286 | £286 | n/a | n/a | n/a | n/a | £242 | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | – (0) | £326 (3) | £328 (4) | £328 (4) | – (0) | £801 (1) | – (0) | – (0) | £306 (3) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £633 (18) | £488 (26) | £371 (60) | £341 (64) | £334 (65) | £459 (25) | £502 (40) | £474 (34) | £807 (20) | £346 (46) | |
| **Ours, room/night (status, min)** | | | | £400 Booked/Open, min 3/4 | £375 Open, min 2/4 | £362 Open, min 2/4 | £357 Open, min 2 | £358 Open, min 2 | £394 Booked, min 3/4 | £463 Open, min 2/3 | £488 Open, min 2 | £523 Booked, min 3/4/5/6/7 | £298 Blocked, min 4 | |
| **Ours, comparable basis** | | | | £397 est. | £333 obs | £333 est. | £358 obs | £362 est. | £253 sold | £427 est. | £458 obs | £261 sold | £333 est. | obs = own Airbnb card; sold = Smoobu total ÷ n (Airbnb incl. £129 cleaning; Booking.com cleaning inclusion NOT CHECKED); else est. 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | excluded (not open) | n = 0 | P67 / +2% | P100 / +9% | P100 / +11% | n = 0 | P0 / -47% | n = 0 | n = 0 | excluded (not open) | |
| Our pct / vs wider median | | | | excluded (not open) | P19 / -32% | P43 / -10% | P58 / +5% | P57 / +9% | P0 / -45% | P35 / -15% | P44 / -4% | P0 / -68% | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 9 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Wed 16 Dec (3n) | Sun 13 Dec–Sun 20 Dec (7n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Sat 19 Dec–Mon 21 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Sat 2 Jan–Wed 6 Jan (4n) | Mon 4 Jan–Thu 7 Jan (3n) | Tue 5 Jan–Sun 10 Jan (5n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.87 (45) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £462 | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | n/a | £325 | n/a | £355 | n/a | n/a | n/a | n/a | n/a | n/a | £264 | n/a | n/a | n/a (was £284) | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (316) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (381) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £256) | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.81 (26) | n/a | £504 | n/a | £540 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | n/a | n/a | n/a | n/a (was £350) | n/a | n/a | n/a | n/a | n/a | £364 | £364 (-3%) | £344 | n/a | £364 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | £453 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (20) | n/a | £286 (-2%) | n/a | £296 | n/a | n/a | n/a | n/a | n/a | £333 (-5%) | £285 (-4%) | n/a | n/a | £268 (+2%) | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £325 (3) | – (0) | £355 (3) | – (0) | – (0) | – (0) | – (0) | – (0) | £349 (2) | £325 (4) | £344 (1) | £484 (1) | £366 (4) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £379 (3) | £335 (9) | £490 (6) | £369 (10) | £518 (5) | £522 (1) | £698 (2) | £694 (3) | £703 (3) | £349 (10) | £274 (20) | £344 (19) | £338 (5) | £304 (19) | |
| **Ours, room/night (status, min)** | | | | £414 Blocked, min 3 | £333 Open, min 2/3 | £356 Open, min 2/3 | £323 Open, min 2 | £392 Open, min 2/3 | £398 Open, min 2 | £574 Open, min 3/4 | £548 Open, min 3/4 | £530 Open, min 3/4 | £334 Open, min 3/4 | £290 Open, min 3 | £289 Open, min 3/4 | £290 Open, min 4 | £267 Open, min 4 | |
| **Ours, comparable basis** | | | | £414 | £290 obs | £278 obs | £308 obs | £332 obs | £362 obs | £451 obs | £425 obs | £419 obs | £278 obs | £259 obs | £238 obs | £283 est. | £242 est. | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); else est. (0.72 × PriceLabs + £150) ÷ n |
| **Our pct / vs kept median** | | | | excluded (not open) | P33 / -11% | n = 0 | P33 / -13% | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | P0 / -20% | P0 / -20% | P0 / -31% | P0 / -41% | P0 / -34% | |
| Our pct / vs wider median | | | | excluded (not open) | P33 / -14% | P0 / -43% | P30 / -16% | P0 / -36% | P0 / -31% | P0 / -35% | P0 / -39% | P0 / -40% | P30 / -20% | P45 / -6% | P21 / -31% | P0 / -16% | P37 / -20% | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 9 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | n/a | £252 | n/a | £178 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | £352 | n/a (was £352) | n/a | £302 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (20) | n/a | n/a | n/a (was £334) | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.73 (48) | £302 | £302 | n/a | £328 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | £302 | n/a (was £302) | £302 | £328 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | £290 | £290 | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | £308 | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (22) | n/a | n/a | £258 (-8%) | £235 | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (22) | n/a | n/a | £350 | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (17) | n/a | n/a | n/a | £259 | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.81 (16) | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £302 (4) | £290 (3) | £305 (4) | £305 (8) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £302 (13) | £266 (21) | £328 (15) | £240 (26) | |
| **Ours, room/night (status, min)** | | | | £565 Open, min 4 | £565 Open, min 3 | £565 Open, min 4 | £565 Open, min 4 | |
| **Ours, comparable basis** | | | | £565 | £565 | £565 | £565 | Smoobu room |
| **Our pct / vs kept median** | | | | P100 / +87% | P100 / +95% | P100 / +85% | P100 / +85% | |
| Our pct / vs wider median | | | | P100 / +87% | P100 / +112% | P100 / +72% | P100 / +136% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 9 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | n/a | n/a (was £150) | n/a (was £206) | £156 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.93 (55) | £304 | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | £210 (+8%) | n/a | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (92) | n/a | n/a | n/a | £232 | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.69 (68) | n/a | n/a | n/a | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.43 (173) | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.71 (31) | n/a | n/a | £228 | n/a | none listed |
| **Kept median (n)** | | | | £304 (1) | £210 (1) | £228 (1) | £194 (3) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £304 (1) | £180 (5) | £326 (7) | £208 (12) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |

**EW comps, search parameter adults=2**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 9 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Sun 20 Dec–Wed 23 Dec (3n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Wed 30 Dec–Sat 2 Jan (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Mon 4 Jan (4n) | Sun 3 Jan–Wed 6 Jan (3n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £486 | n/a | £360 | £385 | £362 | £382 | n/a | £422 | £388 | £462 | £421 | £369 | £273 | n/a | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £262 | £252 | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (27) | n/a | n/a | £140 | n/a | n/a | £146 | £171 | £196 | £195 | n/a | n/a | n/a | n/a | £155 | £138 | £139 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | £170 | £196 | £184 | n/a | n/a | n/a | n/a | £232 | £198 | £189 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | n/a | n/a | £201 | £210 | n/a | £220 | n/a | n/a | n/a | n/a | £219 | £200 | £208 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.58 (72) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | n/a | £280 | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | n/a | £212 | £202 | n/a | n/a | n/a | £262 | n/a | £266 | n/a | n/a | n/a | n/a | n/a | n/a | £188 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £276 | n/a | n/a | n/a | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (39) | n/a | £286 | £264 | £341 | £330 | £335 | £405 | £442 | £449 | n/a | n/a | £535 | £295 | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | n/a | £394 | £370 | £370 | £365 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £300 | £324 | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £375 | £384 | £375 | £375 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | n/a | n/a | n/a | n/a | n/a | £262 | £268 | n/a | n/a | n/a | n/a | £231 | £237 | £231 | n/a | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | n/a | £176 | £236 | £216 | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (2) | n/a | n/a | n/a | n/a | n/a | n/a | £211 | n/a | n/a | n/a | n/a | n/a | £193 | n/a | £193 | £193 | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £486 (1) | £286 (3) | £264 (5) | £370 (3) | £362 (3) | £268 (4) | £210 (5) | £309 (4) | £243 (6) | £462 (1) | £421 (1) | £369 (3) | £295 (5) | £262 (7) | £252 (7) | £230 (8) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £392 (7) | £248 (54) | £235 (53) | £299 (24) | £280 (25) | £281 (26) | £262 (51) | £278 (39) | £255 (33) | £442 (18) | £373 (20) | £368 (21) | £244 (56) | £241 (58) | £229 (58) | £216 (67) | |
| Wider 1-bed only (n) | | | | | £486 (1) | £205 (15) | £191 (18) | £250 (7) | £246 (7) | £218 (11) | £217 (22) | £232 (16) | £218 (15) | £348 (7) | £310 (7) | £282 (5) | £225 (19) | £222 (22) | £200 (21) | £211 (21) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £258 / £275 (Booked / Booked, min 4) | £198 / £210 (Open / Open, min 3) | £200 / £213 (Open / Open, min 3) | £223 / £237 (Open / Open, min 3/4) | £216 / £230 (Open / Open, min 2/3/4) | £199 / £211 (Open / Booked/Open, min 2/3) | £233 / £234 (Open / Booked, min 3/4) | £247 / £238 (Open / Booked, min 3/4) | £252 / £242 (Open / Booked, min 3/4) | £301 / £322 (Booked / Open, min 4) | £292 / £308 (Booked / Open, min 4) | £262 / £274 (Booked/Open / Open, min 3/4) | £187 / £187 (Open / Open, min 3) | £185 / £184 (Open / Open, min 4) | £181 / £180 (Open / Open, min 3/4) | £185 / £185 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£194** (strike £691 total) | not returned (min 4 on Fri arrival) | **£193** (strike £929 total) | **£193** (strike £687 total) | **£218** (strike £779 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£231** (strike £830 total) | booked | booked | part booked | **£185** (strike £655 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£204** (strike £726 total) | not returned (min 4 on Fri arrival) | **£203** (strike £978 total) | part booked | booked | booked | booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£260** (strike £1,259 total) | **£235** (strike £1,137 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (total ÷ n, all-in)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | n/a (no card) | 13 card P20 / -26% · P28 / -17%<br>19 card P40 / -23% · P36 / -13% | n/a (no card) | 13 card P0 / -47% · P4 / -31%<br>19 card P0 / -44% · P8 / -28% | 13 card P25 / -28% · P15 / -31% | 13 card P60 / +4% · P27 / -17% | n/a (no card) | 13 card P50 / -5% · P33 / -9% | n/a (no card) | 19 card P0 / -38% · P10 / -30% | 19 card P0 / -36% · P10 / -36% | 13 card P0 / -37% · P14 / -24% | n/a (no card) | n/a (no card) | n/a (no card) | |

**EW comps, search parameter adults=4**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 9 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Sun 20 Dec–Wed 23 Dec (3n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Wed 30 Dec–Sat 2 Jan (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Mon 4 Jan (4n) | Sun 3 Jan–Wed 6 Jan (3n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £520 | £440 | £394 | £419 | £396 | £416 | £409 | £456 | £422 | £496 | £455 | £403 | £307 | n/a | £311 | £314 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (27) | n/a | n/a | n/a | n/a | n/a | n/a | £171 | £196 | £195 | n/a | n/a | n/a | n/a | £155 | £138 | £139 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | £170 | £196 | £184 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | £266 | n/a | £241 | £250 | n/a | £260 | n/a | n/a | n/a | n/a | £259 | £240 | £248 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.58 (72) | n/a | £175 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | £280 | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | n/a | £212 | £202 | n/a | n/a | n/a | £262 | £276 | £266 | n/a | n/a | n/a | n/a | n/a | n/a | £188 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £276 | n/a | n/a | £276 | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (39) | n/a | £306 | £284 | £361 | £350 | £355 | n/a | £462 | £469 | n/a | n/a | £555 | £315 | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | n/a | £394 | £370 | £370 | £365 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £300 | £324 | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £435 | n/a | £435 | £435 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | n/a | n/a | n/a | n/a | n/a | £262 | £268 | n/a | n/a | n/a | n/a | £231 | £237 | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £176 | n/a | n/a | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (2) | n/a | n/a | n/a | n/a | n/a | n/a | £211 | n/a | n/a | n/a | n/a | n/a | £193 | n/a | £193 | £193 | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £520 (1) | £306 (5) | £327 (4) | £365 (4) | £365 (3) | £355 (3) | £250 (5) | £276 (5) | £263 (6) | £496 (1) | £455 (1) | £479 (2) | £303 (6) | £270 (4) | £270 (7) | £273 (10) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £400 (8) | £254 (56) | £243 (50) | £304 (22) | £313 (24) | £302 (28) | £266 (52) | £283 (43) | £272 (32) | £421 (18) | £420 (16) | £388 (21) | £260 (67) | £257 (61) | £245 (82) | £243 (88) | |
| Wider 1-bed only (n) | | | | | £520 (1) | £208 (15) | £218 (18) | £266 (8) | £252 (6) | £266 (9) | £236 (22) | £254 (17) | £235 (13) | £368 (7) | £314 (5) | £282 (5) | £233 (20) | £215 (20) | £231 (19) | £226 (23) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £258 / £275 (Booked / Booked, min 4) | £198 / £210 (Open / Open, min 3) | £200 / £213 (Open / Open, min 3) | £223 / £237 (Open / Open, min 3/4) | £216 / £230 (Open / Open, min 2/3/4) | £199 / £211 (Open / Booked/Open, min 2/3) | £233 / £234 (Open / Booked, min 3/4) | £247 / £238 (Open / Booked, min 3/4) | £252 / £242 (Open / Booked, min 3/4) | £301 / £322 (Booked / Open, min 4) | £292 / £308 (Booked / Open, min 4) | £262 / £274 (Booked/Open / Open, min 3/4) | £187 / £187 (Open / Open, min 3) | £185 / £184 (Open / Open, min 4) | £181 / £180 (Open / Open, min 3/4) | £185 / £185 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£224** (strike £781 total) | not returned (min 4 on Fri arrival) | **£223** (strike £1,049 total) | **£223** (strike £777 total) | **£248** (strike £869 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£261** (strike £920 total) | booked | booked | part booked | **£215** (strike £745 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£234** (strike £816 total) | not returned (min 4 on Fri arrival) | **£233** (strike £1,098 total) | part booked | booked | booked | booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£290** (strike £1,379 total) | **£265** (strike £1,257 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (total ÷ n, all-in)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | n/a (no card) | 13 card P25 / -31% · P36 / -8%<br>19 card P25 / -28% · P42 / -4% | n/a (no card) | 13 card P0 / -39% · P8 / -29%<br>19 card P0 / -36% · P17 / -26% | 13 card P0 / -37% · P11 / -26% | 13 card P40 / -1% · P31 / -7% | n/a (no card) | 13 card P50 / -1% · P41 / -4% | n/a (no card) | 19 card P0 / -36% · P12 / -31% | 19 card P0 / -45% · P10 / -32% | 13 card P0 / -29% · P28 / -17% | n/a (no card) | n/a (no card) | n/a (no card) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list (Smoobu × 1.15 per policy) + £149 ÷ n; P06 17–24 Dec Booking.com promotions/rate plan used: NOT CHECKED; whether its £1,773.60 includes cleaning: NOT CHECKED.
- **P06 new stays:** booking times on 8 Dec (before or after Reyhan's 17:13Z +15%) NOT CHECKED, so the sale-time list price is bracketed (8 Dec snapshot vs today). Airbnb pricing rules/promotions on P06: NOT CHECKED.
- **P06 24–27 Dec own card not returned** although open with min 3 in PriceLabs: cause NOT CHECKED (estimate used).
- **Sold-stay percentiles use comps still bookable on 9 Dec** (survivors): an upper bound on the gap (P06 17–24 Dec n 25, 27 Dec–4 Jan n 20; P05 12–21 Jan kept n 3).
- **Estimates** (labelled est.): P06 13–17, 15–17, 24–27 Dec; P05 8–10 Jan; SEG 8–10 and 15–18 Jan; EW stays without a card.
- **Thin samples:** P06 kept n 0–4 (6 kept ids not returned on Christmas/NYE stays); SEG kept n 0 on December/NYE stays (wider n 1–6); EW NYE kept n 1–3; P05 kept n 1–4; P17 n 1–3.
- **Comp calendars NOT CHECKED** for 14 kept ids not returned today (P06 6, SEG 4, P14 2, P17 2); pages HTTP 200, kept.
- **EW identity** (13 = 1830618525454456201, 19 = 1831296715867275872) is by elimination and card-model match, not from the host dashboard. EW Booking.com listings: NOT CHECKED.
- PriceLabs Nearby Listings percentiles (P06 only) have no stated date window in the payload. Whether Airbnb comp prices include VAT: NOT CHECKED. P05 parking/terrace: NOT CHECKED. `market.csv` belongs to the market agent; nothing written to it.
