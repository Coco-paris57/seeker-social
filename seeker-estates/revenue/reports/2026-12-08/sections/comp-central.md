# Competitor positioning: CENTRAL/NORTH (D = 2026-12-08)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: P06 intentional blocks (numbers only), P14 special setup (numbers only), Booking.com Visibility Booster, promotion stacking, 15%/20% stay discounts, Booking.com +15% markup and derived rate plans, P08 handback (not searched).
- **Comp ids unchanged, none replaced.** All 80 kept / peer / own listing pages returned HTTP 200 (8 Dec 07:06:59–07:09:07Z). New reviews since 7 Dec: 1639043256346803626 (33 → 34), 1315177393080154583 4.64 (28) → 4.66 (29), 1405104068242896146 4.77 (47) → 4.73 (48), 1659680062193836633 (21 → 22), 52560423 (380 → 381). Ours unchanged: **P05 4.78 (40)**, **P06 4.38 (13)**, **SEG 0**, **EW 13 0**, **EW 19 0**.
  - Kept ids not returned on any stay today (pages live, calendars NOT CHECKED, kept): P06 1420126228540342938, 917140285217729256, 1018722159796386217; P14 1435253477626754812, 1460955085260023644, 1595613237427991150; P17 1537937424523813717, 975294297333089697 (**26th day**); SEG 6620546, 1548502477554034012, 40810873.
- **Searches:** 73 public Airbnb map searches on airbnb.co.uk plus 6 tight-box own-card checks at the Eagle Wharf pin, **checked 2026-12-08 07:06:17–07:12:04Z**; 0 parse failures, no bot challenges. Same boxes, filters and search parameters as 6–7 Dec (search parameter adults=7 with min 4 bedrooms for P05, adults=5 for P06/P11, adults=6 for SEG, adults=3 for P14/P17; EW box 51.5246–51.5446 N, −0.1066 to −0.0746 E, min 1 bedroom, adults=2 and adults=4; tight box 51.5316–51.5376 N, −0.0951 to −0.0861 E).
- **Stays (same dates for comps and us):** defaults **Fri 11–Sun 13 Dec**, **Tue 15–Thu 17 Dec**, **Thu 7–Sat 9 Jan (D+30)**. Specific: **P11 12–15, 12–19, darts 14–19, 17–19, 23–26 Dec; January 3–6 / 5–7 / 8–10 / 15–17 / 19–21 / 26–28**; **P05 13–15 Dec, 7–12 Jan, the sold 12–21 Jan, Valentine's 13–17 Feb**; P06 12–13 Dec; **SEG NYE 29 Dec–3 Jan / 29 Dec–2 Jan / 30 Dec–3 Jan, 13–16 and 18–21 Dec, January 2–6 / 4–7 / 5–10 / 15–18**; **EW 15–18, 18–21, 18–22, 23–26, 24–26 Dec, 30 Dec–3 Jan, 31 Dec–4 Jan, 2–5, 3–6, 8–11, 15–18 Jan**.
- **Price basis:** comps = Airbnb total ÷ nights, after offers, **cleaning included, taxes excluded**. Ours = own Airbnb card in the same search where returned (P05, P06, SEG, EW); where not returned (min stay), an estimate on the card model, labelled "est." (EW/SEG 0.72 × PriceLabs + £150; P05 0.900 × Smoobu + £195). P11 (Booking.com only) = list Smoobu × 1.15 + £149 ÷ n (Booking.com live NOT CHECKED, WAF; not attempted). P14 = Smoobu room. P05 12–21 Jan = the paid amount. Our prices from `data/snapshots/2026-12-08/prices.csv`; P05 13–16 Feb from PriceLabs `get_listing_prices` (refreshed 8 Dec 06:48:48Z; user_price 462/428/420/426).
- **PriceLabs (read-only, 5 calls, strictly one per message, all 200):** `get_user_logs` (listing, 7–8 Dec), `get_listing_prices` reason=true (EW 19 31 Dec; P11 18 Dec), `get_pms_reservations` (P05 stays 12–21 Jan: amounts, channel, dates, status only), `get_listing_prices` (P05 13–16 Feb). No write tool, no sync, no Smoobu call.
- **Rows written:** `data/snapshots/2026-12-08/comps.csv` was absent: copied forward from 2026-12-07 under `flock .comps.csv.lock`, then appended **2,342 rows** (76,945 → 79,287 data rows, all 11 fields): mapped units 1,028 (172 kept, 815 wider, 41 `:ours`), **EW 1,314** (125 kept, 38 same-pin peer, 1,071 wider, 80 `EW:ours` incl. 8 tight-box own cards). Tag `comp-central 2026-12-08`. No guest data, no booking references; `adults=` is the search parameter only.

## Overnight: what moved, and why
- **Edits (`get_user_logs` 7–8 Dec): Reyhan, 7 Dec 09:48–09:57Z (after yesterday's pulls), so today's prices are the first to carry them.** In my batch:
  - **P11:** 17–18 Dec DSO now has no price (min 2 kept): **the −5% is gone** (yesterday's "confirm or revert" item is resolved in the direction of Corentin's 24 Oct "+5%, leave it"). 23 Dec +2% (min 3); 24–25 Dec +2% (min 2); **2 Jan–28 Feb −5% (was −8%)**, min 3. Same on the Vrbo copy.
  - **P05:** 13–14 Dec DSO now has no price (min 2): **the +5% on 13–14 Dec was removed** (447/438 → 422/422). Also min-stay DSOs 7–8 Dec, 3 Feb (−2%), 4–5 Feb, 15–18 Mar.
  - **SEG:** **4 Jan–28 Feb −4% (was −2%)**.
  - **EW 13:** **24–26 Dec +10%, min 3**; 3–31 Jan −2%. **EW 19:** 21–22 Dec fixed-type DSO, min 2 (no price in the log).
  - P06: 7 Dec +10% min 1 (past). Nothing on P14.
- **P11 12–18 Dec +5–12% = Reyhan's −5% removal on 17–18 Dec plus the occupancy band easing.** PriceLabs reason 18 Dec: base 286, seasonality −9% → £261, demand +8% → £283, **Occupancy Based Adjustment −15%** (was −20% before the 9–12 Dec rebook) → **£240**; no DSO price. 12–16 Dec +2–6% is the band alone.
- **EW 19 23 Dec–6 Jan −10% = Occupancy Based Adjustment 0% → −10% (engine, no edit).** PriceLabs reason 31 Dec: base 295, seasonality −14% → £253, demand +33% → £335, **OBA −10%** → £301, listing DSO +5% → **£316** (yesterday OBA 0% → £349). So it reverses most of yesterday's +25%. Why the band moved back with 19 more booked (22 Dec now booked): NOT CHECKED.
- **P05 12–21 Jan sale (made 8 Dec 04:51Z, before the 06:48Z push, so priced at the 7 Dec rates):** PriceLabs feed rental **£1,917.74 (£213.08/n room)** + cleaning £195 = **£2,112.74 all-in (£234.75/n)**; commission £327.48 = 15.5% of £2,112.74 (host-only fee). The 7 Dec Smoobu prices for those nights were 358/362/369/384/391/357/350/350/356 = **£364.11/n**: room paid = **0.585 ×**. After the policy Weekly 15% (£309.50) the gap is **−31%**; after Weekly and the hidden 0.9 layer (£278.55) it is still **−23.5% unexplained** (Monthly does not apply at 9 n). Size only here; the paid-vs-price lane owns the cause.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (open and sold stays) | Rating ours vs kept median; review gap | Booked vs market, next 30 | Supported positioning |
|---|---|---|---|---|---|
| **P11 2BR** (priority) | 12 (3–9) | **12–15 Dec list £290.40: P0 / −28% kept (£404, n 4), P24 / −17% wider**; 12–19 Dec £256.21 P0 / −32%<br>**Darts 14–19 Dec £254.74: P14 / −24% kept (£336, n 7), P28 / −23% wider (£330)**; 17–19 Dec £326.35 P14 / −25%, P33 / −14%; 15–17 Dec £283.80 P12 / −23%, P47 / −2%<br>**23–26 Dec £344.83: P60 / +1% kept (£342, n 5), P60 / +1% wider (£341)**<br>**January: P17–P67 kept / −20% to +4%; P40–P61 wider / −6% to +5%; 7–9 Jan (D+30) £284.95 P38 / −4%** | Booking.com only: no comparable rating (kept median 4.66, 38.5 reviews) | PriceLabs **50% vs 46%** (Smoobu 15/30 open-basis) | `quality_premium` 0; `recommend(0.50, 0.46, P0–P43)` → **raise +5%** on every open stay below P50; hold 23–26 Dec (P60) and 5–7 Jan (P67). **Evidence supports the kept median (0%) on 12–18 Dec: today −24% to −32%** (median-level rooms £266–£316 vs £182–£219). 23–26 Dec is now at the median after 23 Dec 272 → 238: **hold**. January: remove the remaining −5% (lists then −17% to +8% vs kept). |
| **P05 4BR** | 6 (1–4) | **12–21 Jan SOLD £234.75/n all-in: P0 / −35% kept (£361, n 3), P0 / −34% wider (£358, n 8)**; 21% under the cheapest 4-bed (£296, rated 4.15)<br>**7–12 Jan card £377.60 (+11% rise live): P75 / +5% kept (£358), P64 / +6% wider**; 7–9 Jan est. £478.20 P100 / +17% (no card, min 3)<br>**13–15 Dec card £420.50 (was £436.50): P50 / −3% kept (£434), P43 / −2% wider**<br>**Valentine's 13–17 Feb card £432.00: P25 / −12% kept (£489), P33 / −8% wider (£467)** | **4.78 (40)** vs 4.50 (17); **+23** | PriceLabs **73% vs 49%** (next 60 58% vs 33%) | `quality_premium` **+0.112**; `recommend(0.73, 0.49, P25–P75, 0.112)` → **raise +21.2%**; comp evidence caps it at **+11% vs median**: 13–15 Dec card ≈ £483 (room ≈ £503 vs £422), Valentine's card £519–£544 (room ≈ £533–£561 vs £434). **7–12 Jan +5–6% after the +11%: inside the supported +11%, hold.** The 12–21 Jan sale went at P0. |
| **SEG 3BR** (reference, not mapped) | 11 (0–6) | **NYE 29 Dec–3 Jan card £429.40 (was £438.40): P20 / −38% wider (£694, n 5)**; 29 Dec–2 Jan £455.50 P25 / −25% (£605, n 4); 30 Dec–3 Jan £423.25 P25 / −29% (£594, n 4); kept n 0<br>**January: 2–6 card £283.50 P0 / −20% kept (n 2), P21 / −15% wider; 4–7 £263.67 P0 / −22% kept (£337, n 4), P39 / −12%; 5–10 £238.80 P0 / −31% (n 1), P25 / −30%; 7–9 est. £282.00 P0 / −42% (n 1), P14 / −14%; 15–18 est. £244.40 P0 / −25% kept (£324, n 6), P25 / −17%**<br>13–16 Dec card £277 P0 / −15%; 15–17 Dec £295 P0 / −17% kept, P12 / −21% wider; 18–21 Dec £319 P0 / −36% wider | **0 reviews** vs 4.87 (34); −34 | PriceLabs 43% vs 46% (block counted); booked-only 8/26 = 31% | `quality_premium` 0; `recommend(0.43, 0.46, P0–P39)` → **raise +5%**; on booked-only 31% → fix-listing, 0%. **NYE supported ≥ £483 card (+12%: the 3.14-rated 3-bed; the 4.28-rated one cut £517 → £399, so yesterday's +18% target no longer holds); January: remove Reyhan's −4% (was −2%), every January stay is P0 of kept.** Lever: the Airbnb 0.72 layer, not base. |
| **EW 13 / 19** (reference, not mapped) | 12 (1–8) | **19 NYE 30 Dec–3 Jan card £250.50 (was £273.50, −8%): P0 / −41% kept (n 1: £425), P17 / −35% wider (£384, n 18), −24% vs 1-bed only (£331, n 8)**; 4-adult £280.50 P19 / −31% wider; 31 Dec–4 Jan £229.00 P0 / −32% kept, P7 / −39% wider<br>**13 18–22 Dec card £202.75 (both cards same price): P0 / −44% kept (£365, n 3), P12 / −36% wider (£318, n 25), −18% vs 1-bed (£246)**; 18–21 Dec est. £219.68 (no card, min 4 Fri) P0 / −38% kept, P17 / −20% wider<br>**13 24–26 Dec (+10% DSO; 2 n not bookable at min 3): est. £260.40 P50 / −17% kept (£313, n 4), P35 / −10% wider (£289)**; 23–26 Dec card £226.33 P50 / −19% kept, P32 / −14% wider<br>3–6 Jan cards 13 £185.33 / 19 £188.00: P0 / −32% kept, P20–P22 / −23% wider | 0 reviews (both) vs 4.82 (35) | PriceLabs 13: 40%, 19: 43% vs 50% | `quality_premium` 0; `recommend(0.40 / 0.43, 0.50, P0–P50)` → **fix-listing, 0%** for both. **19's NYE cut is not supported:** yesterday's £273.50 was already −29% wider; today's £250.50 is −35%. Supported: back to ≥ £273.50 (undo the OBA −10%), up to the wider median less a 10% new-listing allowance (£346). **18–22 Dec: +21% to the 1-bed median (£246).** **13's +10% on 24–26 Dec is supported** (still −10% to −17%). |
| **P06 2BR** (numbers only) | 12 (0–9) | 12–13 Dec card **£556** (Smoobu 536 → 532): kept n 0; wider £1,540 (n 7) → P0 / −64% | 4.38 (13) vs 4.67 (34.5); −21.5 | PriceLabs 97% (brief) / 47% market | `quality_premium` **−0.116 → −12% vs median**. 12 Dec is the only open night to 31 Jan; 13 Dec–31 Jan blocked (policy). |
| P08 2BR | not searched | – | – | handback | Moot (policy). |
| **P14 1BR** (numbers only) | 12 (4–5) | P100 on every kept stay | not on Airbnb; kept median 4.865 (21.5) | 0% vs 43% | **£565 = +72% to +87% vs kept median, +72% to +136% vs wider.** Calendar is open (0 blocked next 30); "100%" in the KPI pack is the share of open nights at the £565 minimum, not blocked nights. |
| P17 1BR | 7 (1–4) | n/a | kept median 4.69 (54) | n/a | Not in PriceLabs/Smoobu: reference set only. |

**Day-on-day (same kept ids, same stays):**
- **P11 darts 14–19 Dec:** list £238.18 → **£254.74** (room £181.20 → £195.60, +8%); kept median £352 → £336: **−32% → −24%** (14th day below P30 kept). **12–15 Dec:** £281.58 → £290.40; kept £417 → £404: −32% → **−28%**. **23–26 Dec:** £349.43 → £344.83 (room £260.67 → £256.67: 23 Dec 272 → 238, 24–25 Dec 251/259 → 262/270) vs kept £379 → **£342** (n 5): −8% → **+1%**. **January** rooms +2% to +4% (the −8% → −5% DSO); 7 Jan 160 → 192 (+20%, 30-day boundary).
- **P05 13–15 Dec:** card £436.50 → **£420.50** (+5% DSO removed); kept £436 → £434: 0% → **−3%**. **Valentine's** £430.75 → £432.00 vs £488 → £489: −12% → −12% (16th day at or below P40). **7–12 Jan** rooms 375.4 → 417.8 (+11%).
- **SEG:** NYE cards £462.00 / £438.40 / £436.50 → **£455.50 / £429.40 / £423.25** (−1% to −3%). The 4.28-rated NYE 3-bed (yesterday £517) is now £399–£410; two new pricier 3-beds (£694 rated 4.67, £903 rated 4.75) lift the wider median. **4–7 Jan** £278 est. → **£263.67 card** (room 316.67 → 296.67, −6%: Reyhan's −4% plus engine).
- **EW:** **19 NYE £273.50 → £250.50** (PriceLabs 1,310 → 1,183; 0.72 × 1,183 + £150 = £1,001.76 = card £1,002). 31 Dec–4 Jan £249.75 → £229.00. 13 18–22 Dec £206.00 → £202.75. 19 15–18 Dec £194.00 → £202.67.
- **P14:** £565 flat. **P17:** 11–13 Dec £315 → £304 (n 1); 1–3 Jan £228 → £217 (n 2).

## P11 Camden (3064196; Booking.com only)

| Stay | Ours room avg 8 Dec (7 Dec) | Ours list all-in (×1.15 + £149/n) | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs | Median-level Smoobu room kept / wider |
|---|---|---|---|---|---|---|
| Fri 11–Sun 13 Dec | £255.50 (11 Dec booked) | £368.32 | £383 (4) | not open | £403 (12) | – |
| **12–15 Dec** | £209.33 (£201.67) | **£290.40** | £404 (4) | **P0 / −28%** | £351 (17); P24 / −17% | £308 / £262 |
| 12–19 Dec (7 n, the whole open run) | £204.29 (£191.86) | £256.21 | £376 (3) | P0 / −32% | £348 (11); P18 / −26% | £308 / £284 |
| **14–19 Dec, darts** | **£195.60** (£181.20) | **£254.74** | **£336 (7)** | **P14 / −24%** | £330 (36); P28 / −23% | **£266 / £261** |
| 15–17 Dec (midweek default) | £182.00 | £283.80 | £370 (8) | P12 / −23% | £291 (53); P47 / −2% | £257 / £188 |
| 17–19 Dec | £219.00 (178/215 → 198/240) | £326.35 | £438 (7) | P14 / −25% | £380 (36); P33 / −14% | £316 / £266 |
| **23–26 Dec** | £256.67 (£260.67) | **£344.83** | £342 (5) | **P60 / +1%** | £341 (35); P60 / +1% | £254 / £253 |
| 3–6 Jan | £190.67 (£184.33) | £268.93 | £296 (8) | P25 / −9% | £273 (61); P49 / −2% | £214 / £194 |
| 5–7 Jan | £194.50 (£188.00) | £298.17 | £288 (9) | P67 / +4% | £285 (51); P61 / +5% | £186 / £183 |
| **7–9 Jan (D+30)** | £183.00 (192/174) | £284.95 | £296 (8) | P38 / −4% | £285 (46); P46 / 0% | £193 / £183 |
| 8–10 Jan | £173.50 (£170.00) | £274.02 | £290 (7) | P29 / −6% | £290 (43); P40 / −6% | £187 / £187 |
| 15–17 Jan | £183.00 (£178.00) | £284.95 | £296 (7) | P43 / −4% | £295 (41); P41 / −3% | £193 / £192 |
| 19–21 Jan | £160.00 (£156.00) | £258.50 | £322 (6) | P17 / −20% | £269 (51); P41 / −4% | £215 / £169 |
| 26–28 Jan | £162.00 (£158.00) | £260.80 | £296 (9) | P22 / −12% | £262 (57); P49 / −1% | £193 / £163 |

- **12–18 Dec (raised 5–12% overnight): still P0–P14 of kept, −23% to −32%.** The rise is Reyhan's −5% removal (17–18 Dec) plus OBA −20% → −15%; it closes 7–8 pts of the gap, not the gap. Supported: the kept median (0%), i.e. rooms ≈ £266 (darts) to £308–£316 (12–15, 17–19); `recommend` gives the next step, +5%.
- **23–26 Dec (23 Dec 272 → 238): now P60 / +1% of kept and wider.** The drop was the engine (Reyhan's +2% on 23–25 Dec is inside it). At the median: **hold**; no evidence for a further cut or a rise.
- **January (7 Jan 160 → 192): P17–P67 kept, P40–P61 wider, with the −5% DSO.** 7–9 Jan is P38 / −4%. Supported: remove the remaining −5% (rooms +5.3%): lists then −17% (19–21 Jan) to +8% (5–7 Jan) vs kept, at or under the median except 5–7 Jan.
- 19–23 Dec and 26 Dec–3 Jan booked; 24–25 Dec min 2 with 26 Dec booked: 23–26 Dec is the only full open window.

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Stay | Smoobu room 8 Dec (7 Dec); min | Our Airbnb card all-in/night | Kept median (n) | Pct / vs | Wider (n): pct / vs | +11.2% supported: card; Smoobu room |
|---|---|---|---|---|---|---|
| **13–15 Dec** | 422/422 = **£422.00** (£442.50); min 2 | **£420.50** (£436.50) | £434 (4) | **P50 / −3%** | £430 (7): P43 / −2% | **£483; ≈ £503** |
| 15–17 Dec | booked | – | £400 (1) | not open | £415 (4) | – |
| **7–12 Jan** (+11%) | 415/431/438/406/399 = **£417.80** (£375.40); min 3 | **£377.60** (5 n) | £358 (4) | **P75 / +5%** | £357 (11): P64 / +6% | hold (inside +11%) |
| 7–9 Jan (D+30) | 415/431 = £423.00; min 3 | est. £478.20 (no card: min 3) | £409 (3) | P100 / +17% | £419 (11): P82 / +14% | hold |
| **12–21 Jan SOLD** (made 8 Dec 04:51Z) | sale-time (7 Dec) £364.11; today £406.44 (booked) | **paid £234.75 all-in** (room £213.08) | £361 (3: £296 rated 4.15, £361 rated 3.93, £642 rated 4.91) | **P0 / −35%** (room-only P0 / −41%) | £358 (8; £296–£642): **P0 / −34%** | – |
| **13–17 Feb, Valentine's** | user_price 462/428/420/426 = **£434.00** (£435.50); min 4 | **£432.00** (£430.75) | £489 (4) | **P25 / −12%** | £467 (9): P33 / −8% | **£519–£544; ≈ £533–£561** |

- **The new 12–21 Jan stay sold at P0 of every 4-bed on those dates**, 21% under the cheapest (£296, rated 4.15). What the list should have produced after the policy Weekly 15% and the hidden 0.9 layer (est. card £300.21/n) would have been **P33 / −17% kept, P25 / −16% wider**: already under median, then 23.5% more off (unexplained; see Overnight). Sale-time room £364.11 itself sat at the median (P67 / +1%).
- **7–12 Jan +11% is supported**: P75 / +5% kept, P64 / +6% wider, inside the +11.2% quality premium.
- **13–15 Dec**: removing the +5% DSO moved the card from P50 / 0% to P50 / −3%; evidence supports +11% (card ≈ £483).
- **Valentine's**: P25 / −12% for the 16th day; supported +11% vs median.
- Differentiators: 912053248917940403 (4.90, Superhost, lift, park view) and 1639043256346803626 (4.91, Superhost, terrace, parking; £642 on 12–21 Jan, £742 on Valentine's) are the quality peers; the cheap end (£296–£361) is rated 3.93–4.15. Our parking/terrace: NOT CHECKED.

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): numbers only (policy)
- 12–13 Dec (1 n, min 1, the only open night to 31 Jan): Smoobu **£532** (was £536), card **£556** (was £560); kept n 0; wider £1,540 (n 7) → P0 / −64%. 11–13 Dec: 11 Dec booked.
- Reference on blocked stays (excluded): 15–17 Dec kept £340 (3), wider £340 (69); 7–9 Jan kept £328 (9), wider £352 (70).
- `quality_premium(4.38, 4.67)` = −0.116 → −12% vs median.

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)
- **NYE (open, min 4 on 29–31 Dec):** PriceLabs 29 Dec–3 Jan **630/602/603/486/452** (was 620/615/615/508/478); card **29 Dec–3 Jan £429.40** = (0.72 × £2,773 + £150) ÷ 5. Wider 3-beds on the same stay: **£399 (rated 4.28), £483 (3.14), £694 (4.67), £729 (5.0), £903 (4.75)**: **P20 / −38% vs the median**; 8% above the 4.28-rated listing, 11% under the 3.14-rated one. 29 Dec–2 Jan £455.50 vs £410 / £485 / £724 / £911 (P25 / −25%); 30 Dec–3 Jan £423.25 vs £400 / £485 / £703 / £911 (P25 / −29%). Kept n 0 on all three.
- **January (the −5% on 2–6 Jan = Reyhan's 4 Jan–28 Feb −2% → −4% plus engine on 2–3 Jan):** 2–6 Jan card £283.50: P0 / −20% kept (£357, n 2), P21 / −15% wider (£333, n 14); 4–7 Jan card £263.67: P0 / −22% kept (£337, n 4), P39 / −12% wider; 5–10 Jan card £238.80: P0 / −31% (n 1), P25 / −30% wider; 7–9 Jan est. £282.00 (no card: min 3): P0 / −42% (n 1), P14 / −14% wider; 15–18 Jan est. £244.40 (no card: min 4 Fri): P0 / −25% kept (£324, n 6), P25 / −17% wider.
- **December:** 13–16 Dec card £277 P0 / −15% kept; 15–17 Dec card £295 P0 / −17% kept, P12 / −21% wider; 18–21 Dec card £319 P0 / −36% wider (n 4). 10–12 Dec still blocked (no reservation record; cause NOT CHECKED).
- `quality_premium` 0 (0 reviews). `recommend(0.43, 0.46, P0–P39)` → **raise +5%**; booked-only 31% → fix-listing. **Supported: NYE card ≥ £483 (+12%); January remove the −4% (every January stay is P0 of kept).** The −4% deepens yesterday's "remove the −2%" in the other direction.

## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)

**Where is 19's NYE now? Card £1,002 for 30 Dec–3 Jan (£250.50/n; strike £1,215), returned in the wide 2-adult search, the tight box and the 4-adult search (£280.50/n).** It matches 0.72 × the new PriceLabs prices + £150 (0.72 × £1,183 + £150 = £1,001.76), so the −10% is live on Airbnb. **P17 / −35% of the wider 1–2 bed set (£384, n 18), −24% vs 1-bed only (£331, n 8), P0 of kept (n 1: 1250512672064107419, lift/view, £425).** 31 Dec–4 Jan £229.00: P0 / −32% kept (n 2), P7 / −39% wider (£374, n 15).

**Is the cut supported? No.** Yesterday's £273.50 was already P19 / −29% wider; at today's comps it would be −29% wider / −17% 1-bed. The cut came from the occupancy band (OBA 0% → −10%), not from any comp move: the wider NYE median is unchanged (£384). Supported: back to at least £273.50 (undo the −10%), up to the wider median less a 10% new-listing allowance (£346).

| Stay | 13 card (PriceLabs room) | 19 card (PriceLabs room) | Kept median (n) | Wider 1–2 bed (n); 1-bed (n) | 13 pct / vs kept · wider | 19 pct / vs kept · wider |
|---|---|---|---|---|---|---|
| 15–17 Dec | no card (min 3); est. £226.20 (£210) | same | £271 (6) | £250 (56); £213 (18) | est. P33 / −17% · P38 / −10% | same |
| **15–18 Dec** | tight box £202.67 (£212) | **£202.67** (£212) | £268 (5) | £235 (57); £217 (21) | P20 / −24% · P28 / −14% | P20 / −24% · P28 / −14% |
| **18–21 Dec (Fri–Mon)** | no card (min 4 Fri); est. £219.68 (£236) | same | £352 (3) | £275 (24); £239 (9) | est. P0 / −38% · P17 / −20% | same |
| **18–22 Dec** | **£202.75** (£230); 4-adult £232.75 | tight box £202.75 (£230) | £365 (3) | £318 (25); £246 (9) | **P0 / −44% · P12 / −36%** | same |
| **23–26 Dec** | **£226.33** (£245); 4-adult £256.33 | booked | £280 (4) | £264 (44); £219 (20) | P50 / −19% · P32 / −14% | – |
| **24–26 Dec** (+10% DSO) | no card (min 3); est. £260.40 (£258) | booked | £313 (4) | £289 (37); £231 (14) | **est. P50 / −17% · P35 / −10%** | – |
| **30 Dec–3 Jan (NYE)** | booked | **£250.50** (£296); 4-adult £280.50 | £425 (1) | £384 (18); £331 (8) | – | **P0 / −41% · P17 / −35%** |
| 31 Dec–4 Jan | part booked | **£229.00** (£266); 4-adult £259.00 | £338 (2) | £374 (15); £328 (6) | – | P0 / −32% · P7 / −39% |
| 2–5 Jan | part booked | no card (min 4 on 2 Jan); est. £205.52 (£216) | £288 (4) | £251 (52) | – | est. P0 / −29% · P19 / −18% |
| 3–6 Jan | **£185.33** (£188) | **£188.00** (£192) | £276 (5) | £242 (60); £228 (22) | P0 / −33% · P20 / −23% | P0 / −32% · P22 / −22% |
| 7–9 Jan (D+30) | no card (min 3); est. £207.84 (£184) | no card; est. ≈ same (£188) | £280 (7) | £243 (60) | est. P29 / −26% · P33 / −14% | same |
| 8–11 / 15–18 Jan (Fri–Mon) | no card (min 4 Fri); est. £178–£184 | same | £230–£267 (6–8) | £225–£229 (55–60) | est. P0–P25 / −20% to −33% · P22 / −20% | same |

- **EW 13 18–22 Dec: P0 / −44% kept, P12 / −36% wider**; both 13 and 19 now show the same card (£202.75), identical PriceLabs prices 240/246/221/211. Supported: +21% to the 1-bed median (£246). 18–21 Dec (Fri–Mon) still cannot be booked (min 4 on Fri).
- **EW 13 24–26 Dec (+5–11% = Reyhan's +10% DSO, min 3): supported.** Even raised, the estimate is P50 / −17% kept, P35 / −10% wider; at the 4-adult search it is P60 / +5% kept, P47 / −3% wider. But with min 3 a 24–26 stay cannot be booked; 23–26 Dec is the bookable window (card £226.33, P50 / −19%).
- `quality_premium` 0; `recommend` → **fix-listing, 0%** for both (−10 / −7 pts behind market at P0–P50). Lever: the layers under the base (0.72 card factor, occupancy profile), not base 295.

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- £565 on every open night (calendar open, min 3–4); no edit. Booked 0% next 30 vs market 43%.
- Vs kept: 11–13 Dec +87% (4), 15–17 Dec +87% (5), 1–3 Jan +83% (5), 7–9 Jan +72% (5). Vs wider: +72% to +136%.

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)
- Kept medians: 11–13 Dec £304 (1), 15–17 Dec £172 (2), 1–3 Jan £217 (2), 7–9 Jan £210 (4). 975294297333089697 not returned for 26 days (page HTTP 200, kept).

## P08 Islington: handback, not searched (policy).

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-08 07:06:17–07:12:04Z; nightly = total ÷ nights, after offers, cleaning included, taxes excluded; rating (reviews), sleeps and bedrooms from each listing page (8 Dec 07:06:59–07:09:07Z); (±%) = change vs 7 Dec for the same stay; "n/a" = not returned. Every priced row is in `data/snapshots/2026-12-08/comps.csv` (tag `comp-central 2026-12-08`). In the EW tables, "not returned (open in PriceLabs …)" on 2-night stays (15–17 Dec, 24–26 Dec, 7–9 Jan) means the stay is shorter than the min stay of 3.

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 8 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Sat 12 Dec–Tue 15 Dec (3n) | Sat 12 Dec–Sat 19 Dec (7n) | Mon 14 Dec–Sat 19 Dec (5n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Sun 3 Jan–Wed 6 Jan (3n) | Tue 5 Jan–Thu 7 Jan (2n) | Thu 7 Jan–Sat 9 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | £448 (-10%) | £493 | £411 | £442 | £459 | £524 | n/a | £273 | £298 | £297 | n/a (was £296) | £296 | n/a (was £296) | £296 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (184) | n/a | n/a | n/a | n/a | £312 | n/a | n/a | £288 | £262 | £262 | n/a | £262 | £262 | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | £403 (-6%) | £458 | £376 | £407 | £424 | £490 | n/a | £304 | £306 | £295 | £284 | £284 | £284 | £284 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.69 (71) | £338 (-23%) | £350 (-16%) | £348 (-7%) | £400 | £438 | £438 | £417 | £317 | £288 | £338 | £338 | £362 | £438 | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | n/a | n/a | n/a | £336 | £378 | £384 | n/a | £247 | £272 | £272 | £272 | £272 | n/a (was £272) | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | n/a (was £412) | n/a (was £372) | n/a | £329 (-7%) | £330 | £463 | £509 (+3%) | £417 (+4%) | £360 (+1%) | £360 | £360 (+1%) | £360 | £360 (+1%) | £360 (+1%) | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.48 (29) | £362 | £342 | n/a (was £288) | £325 | £362 | £362 | £342 | £342 | £362 | £362 | £362 | £362 | £362 | £362 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (67) | n/a | n/a | n/a | £185 | £192 | £192 | £307 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £220 (-6%) | n/a | n/a | £180 (-5%) | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £130 | £165 | n/a | n/a | n/a | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.58 (43) | n/a | n/a | n/a | n/a | n/a | n/a | £317 (-3%) | £197 (-1%) | £195 | n/a | n/a | n/a | £184 (-6%) | £184 (-6%) | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £383 (4) | £404 (4) | £376 (3) | £336 (7) | £370 (8) | £438 (7) | £342 (5) | £296 (8) | £288 (9) | £296 (8) | £290 (7) | £296 (7) | £322 (6) | £296 (9) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £403 (12) | £351 (17) | £348 (11) | £330 (36) | £291 (53) | £380 (36) | £341 (35) | £273 (61) | £285 (51) | £285 (46) | £290 (43) | £295 (41) | £269 (51) | £262 (57) | |
| **Ours, room/night (status, min)** | | | | £256 Booked/Open, min 3 | £209 Open, min 3 | £204 Open, min 2/3 | £196 Open, min 2/3 | £182 Open, min 3 | £219 Open, min 2 | £257 Open, min 2/3 | £191 Open, min 3 | £194 Open, min 3 | £183 Open, min 3 | £174 Open, min 3 | £183 Open, min 3 | £160 Open, min 3 | £162 Open, min 3 | |
| **Ours, comparable basis** | | | | £368 | £290 | £256 | £255 | £284 | £326 | £345 | £269 | £298 | £285 | £274 | £285 | £258 | £261 | list = Smoobu ×1.15 (policy) + £149/n |
| **Our pct / vs kept median** | | | | excluded (not open) | P0 / -28% | P0 / -32% | P14 / -24% | P12 / -23% | P14 / -25% | P60 / +1% | P25 / -9% | P67 / +4% | P38 / -4% | P29 / -6% | P43 / -4% | P17 / -20% | P22 / -12% | |
| Our pct / vs wider median | | | | excluded (not open) | P24 / -17% | P18 / -26% | P28 / -23% | P47 / -2% | P33 / -14% | P60 / +1% | P49 / -2% | P61 / +5% | P46 / -0% | P40 / -6% | P41 / -3% | P41 / -4% | P49 / -1% | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 8 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 7 Jan–Sat 9 Jan (2n) | Thu 7 Jan–Tue 12 Jan (5n) | Tue 12 Jan–Thu 21 Jan (9n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | n/a | £469 | n/a | £419 | £347 | £296 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | n/a | n/a | n/a | £409 | £337 | n/a | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.9 (31) | £678 | £648 | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | n/a | £400 (-1%) | £400 | £400 | £370 | £361 | £387 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (34) | n/a | £390 | n/a | n/a | £576 | £642 | £742 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | n/a | n/a (was £508) | n/a | n/a | n/a | n/a | £511 (+1%) | added 18 Nov |
| **Kept median (n)** | | | | £678 (1) | £434 (4) | £400 (1) | £409 (3) | £358 (4) | £361 (3) | £489 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £863 (2) | £430 (7) | £415 (4) | £419 (11) | £357 (11) | £358 (8) | £467 (9) | |
| **Ours, room/night (status, min)** | | | | £555 Booked, min 3 | £422 Open, min 2 | £522 Booked, min 3 | £423 Open, min 3 | £418 Open, min 3 | £406 Booked, min 3 | £434 Open, min 4 | |
| **Ours, comparable basis** | | | | £522 | £420 obs | £497 | £478 | £378 obs | £235 sold | £432 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | excluded (not open) | P50 / -3% | excluded (not open) | P100 / +17% | P75 / +5% | P0 / -35% | P25 / -12% | |
| Our pct / vs wider median | | | | excluded (not open) | P43 / -2% | excluded (not open) | P82 / +14% | P64 / +6% | P0 / -34% | P33 / -8% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 8 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Sat 12 Dec–Sun 13 Dec (1n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 7 Jan–Sat 9 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.67 (15) | n/a | n/a | £406 | £400 | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | n/a | n/a | £340 | £296 | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (62) | n/a | n/a | n/a | £255 | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | n/a | n/a | n/a | £328 | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.71 (55) | n/a | n/a | n/a | £620 | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | n/a | n/a | n/a | £481 | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.66 (29) | n/a | n/a | n/a | £310 | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | n/a | n/a | n/a | £370 | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (90) | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 5 | 4.67 (60) | n/a | n/a | £286 | £242 | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | – (0) | £340 (3) | £328 (9) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £640 (17) | £1,540 (7) | £340 (69) | £352 (70) | |
| **Ours, room/night (status, min)** | | | | £456 Booked/Open, min 1/3 | £532 Open, min 1 | £312 Blocked, min 3 | £308 Blocked, min 3/4 | |
| **Ours, comparable basis** | | | | £443 | £556 obs | £323 | £342 | obs = own Airbnb card; sold = paid room + £129 cleaning ÷ n; else 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | excluded (not open) | n = 0 | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | excluded (not open) | P0 / -64% | excluded (not open) | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 8 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Wed 16 Dec (3n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Sat 2 Jan–Wed 6 Jan (4n) | Mon 4 Jan–Thu 7 Jan (3n) | Tue 5 Jan–Sun 10 Jan (5n) | Thu 7 Jan–Sat 9 Jan (2n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.87 (45) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £462 (+2%) | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | n/a | £325 | £355 | n/a | n/a | n/a | n/a | n/a | £264 | n/a | n/a | £284 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (381) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £256 | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.81 (26) | n/a | £505 | £540 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | n/a | n/a | £350 | n/a | n/a | n/a | n/a | £364 | £375 | £344 | n/a | £364 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | £453 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (20) | n/a | £292 (+3%) | n/a | n/a | n/a | n/a | n/a | £349 | £299 (-2%) | n/a | n/a | £263 | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £325 (3) | £355 (3) | – (0) | – (0) | – (0) | – (0) | £357 (2) | £337 (4) | £344 (1) | £484 (1) | £324 (6) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £368 (2) | £332 (8) | £374 (8) | £499 (4) | £605 (4) | £694 (5) | £594 (4) | £333 (14) | £301 (18) | £338 (16) | £326 (7) | £294 (20) | |
| **Ours, room/night (status, min)** | | | | £394 Blocked, min 3 | £315 Open, min 2/3 | £305 Open, min 2 | £373 Open, min 2/3 | £580 Open, min 3/4 | £555 Open, min 3/4 | £536 Open, min 3/4 | £342 Open, min 3/4 | £297 Open, min 3 | £290 Open, min 3/4 | £288 Open, min 3/4 | £270 Open, min 4 | |
| **Ours, comparable basis** | | | | £359 est. | £277 obs | £295 obs | £319 obs | £456 obs | £429 obs | £423 obs | £284 obs | £264 obs | £239 obs | £282 est. | £244 est. | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); est. = card model (0.72 × PriceLabs + £150) ÷ n where no card (min stay) |
| **Our pct / vs kept median** | | | | excluded (not open) | P0 / -15% | P0 / -17% | n = 0 | n = 0 | n = 0 | n = 0 | P0 / -20% | P0 / -22% | P0 / -31% | est. P0 / -42% | est. P0 / -25% | |
| Our pct / vs wider median | | | | excluded (not open) | P25 / -17% | P12 / -21% | P0 / -36% | P25 / -25% | P20 / -38% | P25 / -29% | P21 / -15% | P39 / -12% | P25 / -30% | est. P14 / -14% | est. P25 / -17% | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 8 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Thu 7 Jan–Sat 9 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | n/a | £252 | n/a | n/a | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | £352 | £352 | n/a | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (20) | n/a (was £260) | n/a | £334 | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.73 (48) | £302 | £302 | n/a | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | £302 | £302 | £302 | £328 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | £290 | £290 | n/a | £334 | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | £308 | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (21) | n/a | n/a | £278 (+2%) | £236 | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (22) | n/a | n/a | £350 | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (17) | n/a | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.81 (16) | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £302 (4) | £302 (5) | £308 (5) | £328 (5) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £309 (14) | £286 (22) | £328 (15) | £239 (26) | |
| **Ours, room/night (status, min)** | | | | £565 Open, min 4 | £565 Open, min 3 | £565 Open, min 4 | £565 Open, min 3/4 | |
| **Ours, comparable basis** | | | | £565 | £565 | £565 | £565 | Smoobu room |
| **Our pct / vs kept median** | | | | P100 / +87% | P100 / +87% | P100 / +83% | P100 / +72% | |
| Our pct / vs wider median | | | | P100 / +83% | P100 / +97% | P100 / +72% | P100 / +136% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 8 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Thu 7 Jan–Sat 9 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | n/a | £150 | £206 | £156 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.94 (54) | £304 (-3%) | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | £194 | n/a (was £280) | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (92) | n/a | n/a | n/a | £224 | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.69 (67) | n/a | n/a | n/a | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.43 (173) | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.71 (31) | n/a | n/a | £228 | £228 | none listed |
| **Kept median (n)** | | | | £304 (1) | £172 (2) | £217 (2) | £210 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £280 (2) | £161 (6) | £275 (12) | £202 (13) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |


**EW comps, search parameter adults=2**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 8 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Mon 4 Jan (4n) | Sat 2 Jan–Tue 5 Jan (3n) | Sun 3 Jan–Wed 6 Jan (3n) | Thu 7 Jan–Sat 9 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £492 | £416 | £367 | n/a | £366 | £381 | £430 | £425 | £374 | n/a | n/a | £332 | £283 | £286 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £252 | £252 | £262 | £252 | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | £158 | £140 | n/a | n/a | £178 | £196 | n/a | n/a | n/a | n/a | £146 | n/a | £139 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | £170 | £196 | n/a | n/a | n/a | n/a | £206 | £198 | £189 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | £239 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £204 | £208 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.58 (72) | n/a | £222 | n/a | n/a | n/a | n/a | n/a | n/a | £302 | n/a | £270 | £280 | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | n/a | £252 | £243 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £181 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £276 | £276 | n/a | n/a | n/a | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (39) | n/a | £291 | £268 | £352 | £340 | £435 | £480 | n/a | n/a | £412 | n/a | £291 | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | n/a | £394 | £370 | £370 | £365 | n/a | n/a | n/a | n/a | £300 | £300 | n/a | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £392 | £400 | £392 | £375 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | £220 | £214 | n/a | n/a | £262 | £268 | n/a | n/a | £231 | £231 | £237 | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £176 | £190 | £216 | n/a | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (2) | n/a | £204 | £199 | n/a | n/a | £212 | n/a | n/a | n/a | £209 | n/a | n/a | £193 | £193 | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £492 (1) | £271 (6) | £268 (5) | £352 (3) | £365 (3) | £280 (4) | £313 (4) | £425 (1) | £338 (2) | £288 (4) | £276 (5) | £280 (7) | £267 (6) | £230 (8) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £381 (10) | £250 (56) | £235 (57) | £275 (24) | £318 (25) | £264 (44) | £289 (37) | £384 (18) | £374 (15) | £251 (52) | £242 (60) | £243 (60) | £225 (60) | £229 (55) | |
| Wider 1-bed only (n) | | | | | £446 (2) | £213 (18) | £217 (21) | £239 (9) | £246 (9) | £219 (20) | £231 (14) | £331 (8) | £328 (6) | £231 (21) | £228 (22) | £217 (20) | £206 (20) | £233 (18) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £276 / £276 (Booked / Booked, min 4) | £210 / £210 (Open / Open, min 3) | £212 / £212 (Open / Open, min 3) | £236 / £236 (Open / Open, min 3/4) | £230 / £230 (Open / Open, min 2/3/4) | £245 / £241 (Open / Booked, min 3/4) | £258 / £246 (Open / Booked, min 3/4) | £288 / £296 (Booked / Open, min 4) | £261 / £266 (Booked/Open / Open, min 3/4) | £213 / £216 (Booked/Open / Open, min 3/4) | £188 / £192 (Open / Open, min 3) | £184 / £188 (Open / Open, min 3/4) | £178 / £182 (Open / Open, min 3/4) | £186 / £190 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | **£203** (strike £977 total) | **£226** (strike £811 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | booked | part booked | part booked | **£185** (strike £657 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£203** (strike £723 total) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | booked | booked | **£250** (strike £1,215 total) | **£229** (strike £1,107 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£188** (strike £668 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (total ÷ n, all-in)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | n/a (no card) | 19 card P20 / -24% · P28 / -14% | n/a (no card) | 13 card P0 / -44% · P12 / -36% | 13 card P50 / -19% · P32 / -14% | n/a (no card) | 19 card P0 / -41% · P17 / -35% | 19 card P0 / -32% · P7 / -39% | n/a (no card) | 13 card P0 / -33% · P20 / -23%<br>19 card P0 / -32% · P22 / -22% | n/a (no card) | n/a (no card) | n/a (no card) | |

**EW comps, search parameter adults=4**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 8 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Mon 4 Jan (4n) | Sat 2 Jan–Tue 5 Jan (3n) | Sun 3 Jan–Wed 6 Jan (3n) | Thu 7 Jan–Sat 9 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £528 | £452 | £403 | £428 | n/a | £417 | £466 | £461 | £410 | £357 | £317 | £368 | £319 | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £302 | £312 | £302 | £302 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | £158 | £140 | n/a | n/a | £178 | £196 | n/a | n/a | n/a | n/a | £146 | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | £170 | £196 | n/a | n/a | n/a | n/a | £206 | £198 | £189 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | £279 | £264 | £268 | n/a | n/a | n/a | n/a | n/a | £260 | £244 | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.58 (72) | n/a | £222 | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £270 | n/a | £280 | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | n/a | n/a | £243 | n/a | n/a | £256 | £276 | n/a | n/a | n/a | n/a | n/a | n/a | £181 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £276 | £276 | n/a | n/a | £276 | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (39) | n/a | £311 | £288 | £372 | £360 | £455 | £500 | n/a | £563 | £432 | £317 | £311 | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | n/a | £394 | £370 | £370 | £365 | n/a | n/a | n/a | n/a | £300 | £300 | n/a | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £460 | £452 | n/a | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | £220 | £214 | n/a | n/a | £262 | £268 | n/a | n/a | £231 | £231 | £237 | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £176 | £190 | £216 | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (2) | n/a | £204 | £199 | n/a | n/a | £212 | n/a | n/a | n/a | £209 | £193 | n/a | £193 | £193 | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £528 (1) | £311 (5) | £288 (5) | £371 (4) | £360 (3) | £262 (6) | £276 (5) | £461 (1) | £410 (3) | £301 (6) | £302 (5) | £296 (8) | £300 (7) | £270 (7) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £393 (9) | £262 (60) | £242 (58) | £305 (26) | £320 (27) | £270 (47) | £299 (36) | £404 (16) | £389 (21) | £276 (62) | £253 (60) | £258 (70) | £247 (78) | £250 (78) | |
| Wider 1-bed only (n) | | | | | £464 (2) | £220 (17) | £223 (19) | £272 (10) | £252 (8) | £235 (19) | £253 (13) | £364 (7) | £335 (6) | £250 (21) | £235 (21) | £237 (21) | £233 (22) | £228 (18) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £276 / £276 (Booked / Booked, min 4) | £210 / £210 (Open / Open, min 3) | £212 / £212 (Open / Open, min 3) | £236 / £236 (Open / Open, min 3/4) | £230 / £230 (Open / Open, min 2/3/4) | £245 / £241 (Open / Booked, min 3/4) | £258 / £246 (Open / Booked, min 3/4) | £288 / £296 (Booked / Open, min 4) | £261 / £266 (Booked/Open / Open, min 3/4) | £213 / £216 (Booked/Open / Open, min 3/4) | £188 / £192 (Open / Open, min 3) | £184 / £188 (Open / Open, min 3/4) | £178 / £182 (Open / Open, min 3/4) | £186 / £190 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£233** (strike £813 total) | not returned (min 4 on Fri arrival) | **£233** (strike £1,097 total) | **£256** (strike £901 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | booked | part booked | part booked | **£215** (strike £747 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£233** (strike £813 total) | not returned (min 4 on Fri arrival) | **£233** (strike £1,097 total) | booked | booked | **£280** (strike £1,335 total) | **£259** (strike £1,227 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | **£218** (strike £758 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (total ÷ n, all-in)** | | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | n/a (no card) | 13 card P20 / -19% · P45 / -4%<br>19 card P20 / -19% · P45 / -4% | n/a (no card) | 13 card P0 / -35% · P19 / -27%<br>19 card P0 / -35% · P19 / -27% | 13 card P50 / -2% · P38 / -5% | n/a (no card) | 19 card P0 / -39% · P19 / -30% | 19 card P0 / -37% · P10 / -33% | n/a (no card) | 13 card P0 / -29% · P32 / -15%<br>19 card P0 / -28% · P32 / -14% | n/a (no card) | n/a (no card) | n/a (no card) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list (Smoobu × 1.15 per policy) + £149 ÷ n; the real Booking.com sell price after promotions/rate plans is not observed.
- **P05 12–21 Jan: the 23.5% gap below price after Weekly 15% and the 0.9 layer is unexplained** (Airbnb pricing rules / promotions on P05 NOT CHECKED; Airbnb host dashboard not opened). The total_cost £2,112.00 vs rental + cleaning £2,112.74 (−£0.74) is not explained.
- **EW 19 OBA 0% → −10%** with more nights booked: cause NOT CHECKED (only 31 Dec reason called). EW 19 22 Dec now booked: whether the 23–30 Dec stay was extended or a new one: NOT CHECKED (reservations not called for EW today).
- **Estimates** (labelled est.): EW stays without a card (min stay), SEG 7–9 and 15–18 Jan, SEG 11–13 Dec (blocked), P05 7–9 Jan.
- **Sold-stay gap (P05 12–21 Jan) uses comps still bookable on 8 Dec**: survivors, so an upper bound on the gap (kept n 3).
- **Thin samples:** P05 December kept n 1–4, 12–21 Jan n 3; SEG kept n 0 on December/NYE stays (wider n 2–5), January kept n 1–6; EW NYE kept n 1–3; P06 kept n 0–9; P17 n 1–4; P11 12–19 Dec kept n 3.
- **Comp calendars NOT CHECKED** for 11 kept ids not returned today (P06 3, P14 3, P17 2, SEG 3); pages HTTP 200, kept.
- **EW identity** (13 = 1830618525454456201, 19 = 1831296715867275872) is by elimination, not from the host dashboard. EW Booking.com listings: NOT CHECKED.
- PriceLabs Nearby Listings / Market Dashboard percentiles not called. Whether Airbnb comp prices include VAT: NOT CHECKED. P05 parking/terrace: NOT CHECKED. `market.csv` belongs to the market agent; nothing written to it.
