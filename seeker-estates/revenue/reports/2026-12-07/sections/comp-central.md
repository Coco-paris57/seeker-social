# Competitor positioning: CENTRAL/NORTH (D = 2026-12-07)

**Method**
- **Policy read first** (`data/policy.json`). Not raised again: P06 intentional blocks (numbers only), P14 special setup (numbers only), Booking.com Visibility Booster (18% on Camden check-ins to 18 Dec), promotion stacking, 15%/20% stay discounts, Booking.com +15% markup and derived rate plans, P08 handback (not searched).
- **Comp ids: unchanged, no replacement.** All 80 kept / peer / own listing pages returned HTTP 200 (07:11:33–07:13:46Z). New reviews since 6 Dec: 2557770 (183 → 184), 654396087724294901 (74 → 75), 1513597702759149270 (19 → 20), 975294297333089697 4.44 (172) → 4.43 (173), 1582737718080351704 4.77 (30) → 4.71 (31), 1064528274936916938 4.74 (27) → 4.75 (28), 1177548305209865323 (71 → 72), 1315190565407426549 (38 → 39). Ours unchanged: **P05 4.78 (40)**, **P06 4.38 (13)**, **SEG 0**, **EW 13 0**, **EW 19 0**.
  - Kept ids not returned on any stay today (pages live, calendars NOT CHECKED, kept): P06 744585770789956203, 854346637654279747, 917140285217729256, 673753763892997438, 1018722159796386217; P14 1435253477626754812, 1659680062193836633, 1595613237427991150; P17 975294297333089697 (**25th day**); SEG 6620546, 1548502477554034012, 40810873.
- **Searches:** 85 public Airbnb map searches on airbnb.co.uk plus 10 tight-box own-card checks at the Eagle Wharf pin, **checked 2026-12-07 07:05:58–07:13:43Z**; 0 parse failures, no bot challenges. Same boxes, filters and search parameters as 6 Dec (search parameter adults=7 with min 4 bedrooms for P05, adults=5 for P06/P11, adults=6 for SEG, adults=3 for P14/P17; EW box 51.5246–51.5446 N, −0.1066 to −0.0746 E, min 1 bedroom, adults=2 and adults=4; tight box 51.5316–51.5376 N, −0.0951 to −0.0861 E).
- **Stays (same dates for comps and us):** defaults **Tue 8–Thu 10 Dec**, **Fri 11–Sun 13 Dec**, **Wed 6–Fri 8 Jan (D+30)**, plus Fri 1–Sun 3 Jan (trend). Specific: **P11 9–12 Dec (the new sale), 12–14 / 12–15 / 12–19 Dec, darts 14–19 Dec, 23–26 Dec, 28 Dec–1 Jan, January** 3–6 / 5–7 / 8–10 / 15–17 / 19–21 / 26–28; **P05 13–15, 21–22, 29–30 Dec, 4–7 Jan, Valentine's 13–17 Feb**; P06 12–13, 18–20 Dec; **SEG NYE 29 Dec–2 / –3 Jan and 30 Dec–3 Jan, 8–10 / 10–12 / 11–13 Dec (now blocked), 13–16, 18–21, 19–21 Dec, January 4–7 / 5–10 / 15–18**; **EW 13–16, 15–18, 18–21, 18–22, 23–30 Dec (19's sale), 29 Dec–3 Jan, 30 Dec–3 Jan, 31 Dec–4 Jan, 2–5 Jan, January Fri–Mon**.
- **Price basis:** comps = Airbnb total ÷ nights, after offers, **cleaning included, taxes excluded**. Ours = own Airbnb card in the same search where returned (P05, P06, SEG, EW); where not returned, an estimate on the card model (0.72 × PriceLabs + £150, labelled "est."). P11 (Booking.com only) = list Smoobu × 1.15 + £149 ÷ n (Booking.com live NOT CHECKED, WAF; not attempted); the P11 9–12 Dec sale at its paid amount. P14 = Smoobu room. Our prices from `data/snapshots/2026-12-07/prices.csv`; P05 13–16 Feb from PriceLabs `get_listing_prices` (refreshed 7 Dec 06:16:42Z).
- **PriceLabs (read-only, 6 calls, strictly one per message, all 200):** `get_user_logs` (listing, 6–7 Dec), `get_pms_reservations` (EW 19 stays 6 Dec–10 Jan; SEG stays 6 Dec–10 Jan; P11 stays 8–20 Dec: amounts, channel, dates and status only), `get_listing_prices` reason=true (EW 19 31 Dec; EW 13 3 Jan), `get_listing_prices` (P05 13–16 Feb). No write tool, no sync, no Smoobu call.
- **Rows written:** `data/snapshots/2026-12-07/comps.csv` was absent: copied forward from 2026-12-06 under `flock .comps.csv.lock`, then appended **2,242 rows** (70,247 → 72,489 data rows, all 11 fields): mapped units 1,008 (176 kept, 781 wider, 51 `:ours`), **EW 1,234** (121 kept, 27 same-pin peer, 1,007 wider, 71 `EW:ours` incl. 8 tight-box own cards). Tag `comp-central 2026-12-07`. No guest data, no booking references; `adults=` is the search parameter only.

## Overnight: edits, bookings and price moves
- **Edits (`get_user_logs` 6–7 Dec): none since Reyhan's P11 DSO 8–16 Dec (min 3, no price) at 6 Dec 00:01:40Z.** Nothing on P05, P06, P14, SEG or EW. So every move below is the engine.
- **P11 new Booking.com sale 9–12 Dec**, made **7 Dec 01:51Z** (after the P11 PriceLabs read at 00:27Z: `prices.csv` and listing_data still show 9–11 Dec open, which is why PriceLabs occupancy next 30 reads 43% (was 47%); Smoobu next 30 with the sale = **16/30 = 53%** vs market 47%). Amounts: Smoobu total **£502.80 (£167.60/n)**; PriceLabs feed **total_cost £651.00 (£217.00/n), rental £419.00 (£139.67/n)**. Commission £117.32 = **18.0% of £651** (the Visibility Booster rate; the cancelled 9–14 Dec stay was also 18.0% of the feed's £1,012), so **£651 is the commissioned guest total and Smoobu's £502.80 is £148.20 lower (cleaning, inferred)**. Rate plan: NOT CHECKED (extranet not opened).
- **EW 19 new Airbnb sale 23–30 Dec (7 n, incl. Christmas)**, made **6 Dec 11:25Z**: total_cost **£1,540 (£220.00/n all-in)**, rental £1,180.08 (£168.58/n = 0.719 × the 6 Dec PriceLabs prices 218/217/218/224/210/267/288), cleaning £150, £209.92 unexplained (NOT CHECKED), commission £238.71 = 15.5% (host-only fee). The brief's "23–29 Dec" are the nights; check-out is 30 Dec, so **29 Dec is sold and 19's NYE window is 30 Dec onward**.
- **EW 19 30 Dec–6 Jan +23% to +28% = Occupancy Based Adjustment, not an edit.** PriceLabs reason 31 Dec: base 295, seasonality −14% → £253, demand +32% → £333, **Occupancy Based Adjustment +0%** (was −20% on 6 Dec at 23% booked; 19 is now 43%), listing DSO +5% → **£349**. 1 ÷ 0.80 = +25%. EW 13 reason 3 Jan: seasonality −21%, demand −8% → £215, **OBA −10%** → £194. So 19 now sits 10–16% above 13 on the same dates (3–6 Jan 216/208/219/214 vs 194/187/196/194; 30 Dec–2 Jan 348/349/315/298 vs 13's booked 299/300/284/269), and it is the occupancy band, not a setting difference.
- **SEG 8–12 Dec block is a calendar block, not a booking:** `get_pms_reservations` 3588993 has no record on those dates (only old cancelled "others" one-nighters and the 21–26 / 26–29 Dec Airbnb stays). PriceLabs occupancy next 30 40% → 47% = the 2 newly blocked nights counted as occupied (2/30 = 6.7 pts); booked-only stays ≈ 40%. Cause of the block: NOT CHECKED.
- **22 Dec drops in my batch are on booked nights:** P11 22 Dec 270 → 199 and 21 Dec 217 → 199 are inside the 19–23 Dec Booking.com stay; **P11 NYE 28 Dec–1 Jan (−5% to −8%) is inside the 26 Dec–3 Jan Booking.com stay**: no revenue effect. P06 22 Dec 394 → 334 and 13–20 Dec +5–7% are on blocked nights (policy) except **12 Dec 510 → 536**. SEG 22 Dec 449 → 359 booked. EW 13 22 Dec 225 → 208: open.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (open and sold stays) | Rating ours vs kept median; review gap | Booked vs market, next 30 | Supported positioning |
|---|---|---|---|---|---|
| **P11 2BR** (priority) | 12 (2–9) | **9–12 Dec SOLD £217.00/n all-in (feed £651): P0 / −36% kept (£342, n 3), P7 / −35% wider (£333, n 15)**; at Smoobu's £167.60/n: P0 / −51% / −50%. List at the 6 Dec prices would have been £301.52 (P33 / −12% kept, P47 / −10% wider)<br>**12–15 Dec list £281.58: P0 / −32% kept (£417), P13 / −24% wider**; 12–19 Dec £241.92 P0 / −36%<br>**Darts 14–19 Dec £238.18: P14 / −32% kept (£352), P26 / −25% wider (£316)**<br>**23–26 Dec £349.43: P50 / −8% kept (£379, n 4), P56 / +2% wider**; 21–22 and 28 Dec–1 Jan booked<br>**January: P12–P50 kept / −1% to −14%; P27–P56 wider / −10% to +2%** | Booking.com only: no comparable rating (kept median 4.66, 38.5 reviews) | Smoobu 16/30 = **53% vs 47%**; PriceLabs 43% (pre-sale read) vs 47% | `quality_premium` 0; `recommend` → **raise +5%** on every open stay below P50 (lead −4 / +6 pts). **Evidence supports the comp median (0%) on 12–18 Dec; today −24% to −36%.** The sale itself went at P0–P7. Neutralising the −20% band (+25%, a-p11-rebook-0612) still leaves 12–15 Dec at ≈ £339.50 list (−19% kept) and darts at ≈ £290.28 (−18% kept, −8% wider): supported, and still under the median. 23–26 Dec: hold. January: remove the −8% (still supported). |
| **P05 4BR** | 6 (0–4) | **13–15 Dec card £436.50: P50 / 0% kept (£436, n 4; was £478), P50 / −3% wider**<br>**21–22 Dec card £1,663 (+300% DSO): wider P100 / +117% (n 2: £549, £982)**; **29–30 Dec card £2,113: n 0**<br>**Valentine's 13–17 Feb card £430.75: P25 / −12% kept (£488), P33 / −8% wider (£467)**<br>4–7 Jan £447: P75 / +17%; 6–8 Jan (D+30) est. £462.45 P100 / +13% | **4.78 (40)** vs 4.50 (17); **+23** | Smoobu 22/30 = **73% vs 51%** | `quality_premium` **+0.112**; `recommend` → **raise +21.2%** (lead +22 pts, P25–P50). **+11% vs median supported** on 13–15 Dec (card ≈ £485, room ≈ £505 vs £442.50) and Valentine's (card £519–£543, room ≈ £536–£563 vs £435.50). January: at or above quality level: hold. 21 / 29 Dec: still a question for Corentin (block or sell?), not a proposal. |
| **SEG 3BR** (reference, not mapped) | 11 (0–5) | **NYE 29 Dec–3 Jan card £438.40 (was £465): P0 / −15% wider (£517, n 3): 9% below the cheapest NYE 3-bed (£483, rated 3.14)**; 29 Dec–2 Jan £462 P0 / −29% (n 4); 30 Dec–3 Jan £436.50 P0 / −32% (n 4); kept n 0<br>**10–12 Dec (now blocked) est. £334.56 vs wider £538 (n 5): P0 / −38%**<br>13–16 Dec card £277.33 P0 / −15% kept, P20 / −16% wider; 18–21 Dec £318.67 P0 / −44% wider<br>**January: 4–7 est. £278.00 P0 / −26% kept, P28 / −9% wider; 5–10 card £244.40 P21 / −31% wider; 15–18 est. £249.20 P0 / −12% kept, P29 / −17% wider** | **0 reviews** vs 4.87 (34); −34 | PriceLabs 47% vs 47%, of which ≈ 7 pts is the new 8–12 Dec block; booked-only ≈ 40% | `quality_premium` 0; `recommend(0.40, 0.47, P0–P33)` → **fix-listing, 0%** (`recommend(0.47, …)` → raise +5%). On NYE the card is now under every 3-bed: **supported ≈ +18% (to £517, rated 4.28 = the wider median)**; January at or near P0–P29: remove the −2% DSO. Lever: the Airbnb 0.72 layer, not PriceLabs base. |
| **EW 13 / 19** (reference, not mapped) | 12 (2–11) | **19 NYE 30 Dec–3 Jan card £273.50 (strike £1,329): P50 / −16% kept (n 2: £217, £432), P19 / −29% wider (£384, n 16); 1-bed only £330 (n 8): −17%**; 31 Dec–4 Jan £249.75: P33 / −17% kept, P14 / −32% wider<br>**19 SOLD 23–30 Dec £220.00: P50 / −17% kept (n 2), P21 / −28% wider (£304, n 19)**<br>**13 18–21 Dec (Fri–Mon): no card (min 4 Fri); est. £223.52: P0 / −39% kept (£367, n 5), P15 / −19% wider (£276)**; 18–22 Dec card £206: P0 / −41% kept, P8 / −25% wider; 19 £195: P0 / −45%, P8 / −29%<br>**13 NYE SOLD £236.83: P50 / −26% kept (n 2), P19 / −38% wider** | 0 reviews (both) vs 4.82 (35) | PriceLabs 13: 40%, 19: 43% vs 51% / 50% | `quality_premium` 0; `recommend` → **fix-listing, 0%** for both (−11 / −7 pts at P0–P50). **19's +25% is supported: the NYE card is still under the wider median less a 10% new-listing allowance (£346) and under the 1-bed median. Do not cut it.** 18–22 Dec: 13 +20% / 19 +27% toward the wider median less 10% (≈ £248); 15–18 Dec already at that level (hold); weekend min 4 → 3 (a-eaglewharf-0212) so Fri–Mon (18–21 Dec) can be booked. |
| **P06 2BR** (numbers only) | 12 (0–5) | 12–13 Dec card **£560** (Smoobu 510 → 536, +5%): kept n 0; wider £1,102 (n 4: £632–£1,540) → P0 / −49% | 4.38 (13) vs 4.67 (34); −21 | 4/6 sellable; PriceLabs 93% / 49% | `quality_premium` **−0.116 → −12% vs median**. 9–11 Dec booked, 13 Dec–31 Jan blocked (policy): the +5–7% 9–20 Dec only reaches 12 Dec. |
| P08 2BR | not searched | – | – | handback | Moot (policy). |
| P14 1BR | 12 (1–6) | P100 on every kept stay | not on Airbnb; kept median 4.865 (21) | 0% vs 44% | Numbers only: **£565 = +85% to +129% vs kept median, +72% to +170% vs wider**. |
| P17 1BR | 7 (1–3) | n/a | kept median 4.69 (54) | n/a | Not in PriceLabs/Smoobu: reference set only. |

**Day-on-day (same kept ids, same stays):**
- **P11 darts 14–19 Dec:** list £237.03 → **£238.18** (room £180.20 → £181.20); kept £353 → £352: **−33% → −32%** (13th day below P30 kept). **23–26 Dec:** £353.27 → £349.43 (room £264.00 → £260.67) vs kept £342 → **£379** (n 4; 1263490105174331990 gone, 1675590787835266115 £495 → £493): +3% → **−8%**. **January** rooms −£1 to +£15 (5 Jan 191 → 193; 6 Jan 183, was 155 on 5 Dec).
- **P05 13–15 Dec:** card £437 → **£436.50**; kept median £478 → **£436** (1363636555926649515 £486 → £402; 1481043902711346984 £516 → £508): −9% → **0%**. **Valentine's** £432.00 → £430.75 vs £489 → £488: −12% → **−12%** (15th day at or below P40). 4–7 Jan £440.33 → £447.00. 21 Dec card £1,655 → £1,663; 29 Dec £2,100 → £2,113.
- **SEG:** NYE cards £491.00 / £465.00 / £458.75 → **£462.00 / £438.40 / £436.50** (−6%: PriceLabs 29 Dec–2 Jan 680/653/653/533/501 → 620/615/615/508/478, engine, no edit). 18–21 Dec £319.00 → £318.67. **4–7 Jan card not returned today** (yesterday £277; estimate £278.00; cause NOT CHECKED). 5–10 Jan £241.80 → £244.40.
- **EW:** **19's NYE card is back** (yesterday not returned): £273.50 for 30 Dec–3 Jan (the only NYE stay left, 29 Dec now sold). 19 15–18 Dec £193.33 → £194.00 (tight box); 13 18–22 Dec £204.75 → £206.00; 19 18–22 Dec £195.00 → £195.25.
- **P14:** £565 flat. **P17:** 14–16 Dec £151 → £172 (n 2); 17–19 Dec £205 → £206.

## P11 Camden (3064196; Booking.com only)

| Stay | Ours room avg 7 Dec (6 Dec) | Ours comparable (list all-in ×1.15, or paid) | Kept median (n) | **Pct / vs kept** | Wider median (n); pct / vs | Median-level Smoobu room kept / wider |
|---|---|---|---|---|---|---|
| **9–12 Dec SOLD** (made 7 Dec 01:51Z) | £219.67 (6 Dec 204/209/244 = £219.00) | **paid £217.00 (feed £651)**; Smoobu £167.60; list at 6 Dec prices £301.52 | £342 (3) | **P0 / −36%** (Smoobu basis P0 / −51%; list P33 / −12%) | £333 (15); **P7 / −35%** (list P47 / −10%) | £254 / £246 |
| 12–14 Dec (2n; min 3, not bookable alone) | £218.50 | £325.77 | £438 (5) | P0 / −26% | £424 (13); P8 / −23% | £316 / £304 |
| **12–15 Dec** | £201.67 | **£281.58** | £417 (5) | **P0 / −32%** | £372 (15); P13 / −24% | £319 / £280 |
| 12–19 Dec (7n, the whole open run) | £191.86 | £241.92 | £376 (4) | P0 / −36% | £331 (13); P15 / −27% | £308 / £270 |
| **14–19 Dec, darts** | **£181.20** (£180.20) | **£238.18** | **£352 (7)** | **P14 / −32%** | £316 (39); P26 / −25% | **£280 / £249** |
| **23–26 Dec** | £260.67 (£264.00) | £349.43 | £379 (4) | P50 / −8% | £341 (34); P56 / +2% | £286 / £253 |
| 28 Dec–1 Jan (booked) | £373.00 | £466.20 | £638 (2) | booked | £560 (13) | – |
| 3–6 Jan | £184.33 | £261.65 | £296 (8) | P25 / −12% | £265 (59); P46 / −1% | £214 / £187 |
| 5–7 Jan | £188.00 | £290.70 | £292 (8) | P50 / −1% | £285 (50); P56 / +2% | £189 / £183 |
| **6–8 Jan (D+30)** | £171.50 | £271.73 | £292 (8) | P38 / −7% | £285 (42); P40 / −5% | £189 / £183 |
| 8–10 Jan | £170.00 | £270.00 | £290 (7) | P14 / −7% | £288 (41); P27 / −6% | £187 / £186 |
| 15–17 Jan | £178.00 | £279.20 | £290 (6) | P33 / −4% | £288 (39); P36 / −3% | £187 / £186 |
| 19–21 Jan | £156.00 | £253.90 | £290 (8) | P12 / −12% | £281 (47); P34 / −10% | £187 / £180 |
| 26–28 Jan | £158.00 | £256.20 | £296 (9) | P22 / −14% | £274 (57); P42 / −7% | £193 / £174 |

- **The new sale (9–12 Dec):** paid **£217.00/n all-in = P0 of kept (3 survivors: £245, £342, £344) and P7 of wider (15; cheapest £182 rated 3.81)**. Against the list the engine was showing at sale time (£301.52) it is −28%; against the proposed +25% (a-p11-rebook-0612, not applied: rooms 255/261/305, list £364.38/n) it is −40%; against the cancelled 9–14 Dec stay it is +7% per night (£202.40 → £217.00 on the feed basis; £172.72 → £167.60 on the Smoobu basis, −3%). **The gap to list is Booking.com-side (promotions/rate plan), not PriceLabs**; size only, per policy (stacked promotions). Re-sold 3 of the 5 cancelled nights; 12–13 Dec remain open.
- **12–13 Dec is not an orphan:** 12–18 Dec is one 7-night open run (min 3 on 12–16, min 2 on 17–18; 19 Dec booked). A 12–14 stay cannot be booked (min 3), 12–15 can, at **P0 / −32% kept**.
- **Darts 14–18 Dec: P14 / −32% kept, P26 / −25% wider.** The live −5% on 17–18 Dec is Reyhan's, against Corentin's 24 Oct "+5%, leave it": **confirm or revert** (unchanged since yesterday).
- **20–27 Dec:** 19–22 and 26–27 Dec booked (22 Dec 270 → 199 is booked, no effect). **23–25 Dec open at P50 / −8% kept, P56 / +2% wider: hold.**
- **NYE:** 26 Dec–3 Jan booked (made 21 Sep); the −5% to −8% is on booked nights. For reference the 28 Dec–1 Jan list (£466.20) would be −27% kept (n 2) / −17% wider.
- **January: P12–P50 kept, P27–P56 wider with the −8% DSO (2 Jan–28 Feb).** Supported: remove the −8% (rooms +8.7%; lists then −8% to +6% vs kept median, above it only on 5–7 Jan +6% and 15–17 Jan +2%).
- `recommend(0.53 Smoobu or 0.43 PriceLabs, 0.47, P0–P38, 0)` → **raise +5%** on every open December stay and on 3–6 / 6–8 / 8–10 / 15–17 / 19–21 / 26–28 Jan; hold on 23–26 Dec and 5–7 Jan (P50).

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Stay | Smoobu room 7 Dec (6 Dec); min | Our Airbnb card all-in/night (6 Dec) | Kept median (n) | Pct / vs | Wider (n): pct / vs | +11.2% supported: card; Smoobu room |
|---|---|---|---|---|---|---|
| **13–15 Dec** (+5% DSO) | 447/438 = **£442.50** (£443.50); min 2 | **£436.50** (£437.00) | £436 (4) | **P50 / 0%** | £450 (8): P50 / −3% | **£485; £505** |
| **21–22 Dec** (+300% DSO) | **£1,918** (£1,908); min 1 | **£1,663** (£1,655) | – (0) | n = 0 | £766 (2: £549 rated 4.62, £982 rated 4.67): **P100 / +117%** | £852 card; ≈ £859 room (n 2, thin) |
| **29–30 Dec** (+300% DSO) | **£2,507** (£2,490); min 1 | **£2,113** (£2,100) | – (0) | n = 0 | – (0): no 4-bed offered | – |
| 4–7 Jan | 458/444/439 = £447.00 (£417.00); min 3 | **£447.00** (£440.33) | £381 (4) | P75 / +17% | £383 (11): P73 / +17% | hold |
| 6–8 Jan (D+30) | 439/372 = £405.50; min 3 | est. £462.45 (0.900 × Smoobu + £195/n) | £409 (3) | P100 / +13% | £414 (10): P80 / +12% | hold |
| **13–17 Feb, Valentine's** | user_price 463/431/420/428 = **£435.50** (£436.00); min 4 | **£430.75** (£432.00) | £488 (4) | **P25 / −12%** | £467 (9): P33 / −8% | **£519–£543; £536–£563** |

- Card factor (card room ÷ Smoobu): 0.766 (December), 0.877 (Feb). `quality_premium(4.78, 4.50)` = +0.112; `recommend(0.73, 0.51, P25–P50, 0.112)` → **raise +21.2%**; the comp evidence caps it at **+11% vs median** (13–14 Dec, 13–16 Feb). 4–8 Jan: at or above P75: hold.
- 21 / 29 Dec are single open nights between stays carrying +300% DSOs; whether meant to sell is a question for Corentin (raised 6 Dec), not a new proposal. Comps: 21 Dec n 2, 29 Dec n 0.
- Differentiators: 912053248917940403 (4.90, Superhost, lift, park view) and 1639043256346803626 (4.91, Superhost, terrace, parking; £742 on Valentine's) are the quality peers; the cheap end (£386–£402) is rated 3.93. Our parking/terrace: NOT CHECKED.

## P06 Marylebone 2-bed (3288517; Airbnb 1671691529957957272): numbers only (policy)
- 12–13 Dec (1n, +75% DSO, min 1, the only open night 9–20 Dec): Smoobu **£536 (was £510, +5%)**, card **£560** (was £540); kept n 0; wider £1,102 (n 4: £632 rated 4.61, £1,016, £1,187, £1,540) → P0 / −49%.
- 9–11 Dec booked; 13 Dec–31 Jan blocked (policy, excluded): the overnight +5–7% on 13–20 Dec has no effect. Reference on blocked stays: 18–20 Dec kept £438 (3), wider £664 (26); 1–3 Jan kept £510 (1), wider £599 (27).
- `quality_premium(4.38, 4.67)` = −0.116 → −12% vs median.

## SEG Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)
- **NYE (open, min 4 on 29–31 Dec):** PriceLabs 29 Dec–3 Jan **620/615/615/508/478/340** (was 680/653/653/533/501/354; engine, no edit). Card **29 Dec–3 Jan £438.40** = (0.72 × £2,836 + £150) ÷ 5. Wider 3-beds on the same stay: **£483 (rated 3.14), £517 (4.28), £729 (5.0)**: **P0 / −15% vs the median, 9% under the 3.14-rated listing.** 29 Dec–2 Jan card £462.00 vs £485 / £522 / £779 / £911 (P0 / −29%); 30 Dec–3 Jan £436.50 vs £485 / £522 / £756 / £911 (P0 / −32%). Kept n 0 on all three.
- **10–12 Dec (now blocked; no reservation record, so a calendar block):** PriceLabs 332/389; est. card £334.56 vs kept £584 (1), wider £360 (4.50) / £390 / £538 / £548 / £584 → P0 / −38%. 8–10 Dec est. £304.68: P0 / −30% wider (£436, n 5). The block is not demand; it explains PriceLabs occupancy 40% → 47%.
- **Open December:** 13–16 Dec card £277.33 vs kept £283 / £325 / £505 → P0 / −15%; wider £331 (10) P20 / −16%. 18–21 Dec card £318.67 vs wider £369 / £459 / £669 / £739 → P0 / −44%; 19–21 Dec £346.50 vs £450 (2) P0 / −23%.
- **January:** 4–7 Jan card not returned today (est. £278.00; yesterday card £277): P0 / −26% kept (£375, n 3), P28 / −9% wider (£306, n 18); 5–10 Jan card £244.40: kept n 0, P21 / −31% wider (£356); 6–8 Jan est. £288.84: P0 / −4% kept (n 1), P11 / −8% wider; 15–18 Jan est. £249.20: P0 / −12% kept (£284, n 5), P29 / −17% wider. The 4 Jan–28 Feb −2% DSO is still live.
- `quality_premium` 0 (0 reviews). `recommend(0.40 booked-only, 0.47, P0–P33)` → **fix-listing, 0%**; with PriceLabs' 47% (block counted) → raise +5%. **Supported: NYE to at least the wider median £517 (+18%, rated 4.28); January remove the −2%. Lever: the Airbnb 0.72 layer (card factor), not PriceLabs base.**

## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)

**Is 19 on Airbnb for NYE now? Yes.** 19's card is returned for **30 Dec–3 Jan at £1,094 (£273.50/n; strike £1,329)** in the wide 2-adult search, the tight box and the 4-adult search (£304/n), and for 31 Dec–4 Jan at £999 (£249.75/n). Both match 0.72 × the **new** PriceLabs prices + £150 (0.72 × £1,310 + £150 = £1,093.20; 0.72 × £1,178 + £150 = £998.16), so the +25% is live on Airbnb. 29 Dec–3 Jan cannot be offered (29 Dec is now sold). Yesterday's missing NYE card coincided with the 23–30 Dec stay confirmed at 11:25Z, ~4 h after yesterday's searches; a pending request holding the dates fits, but is NOT CHECKED.

**Is the +25% supported? Yes.** 19's NYE card is P19 / −29% of the wider 1–2 bed set (£384, n 16), −17% vs 1-bed only (£330, n 8), and P50 of a 2-listing kept sample (£217 small 1-bed, £432 lift/view 1-bed). Median less a 10% new-listing allowance = £346: the card is still under it. 19's sold 23–30 Dec (£220.00/n all-in) is P21 / −28% wider (£304, n 19) on survivors. Versus 13: 19 is 10–16% higher on the same dates because 19's occupancy band is 0% and 13's −10% (reasons above): that gap follows occupancy, not quality, and both are under the market.

| Stay | 13 card or sold (PriceLabs room) | 19 card or sold (PriceLabs room) | Kept median (n) | Wider 1–2 bed (n) | 13 pct / vs kept · wider | 19 pct / vs kept · wider |
|---|---|---|---|---|---|---|
| 13–16 Dec | part booked | **£191** (£196) | £177 (2) | £235 (41) | – | P50 / +8% · P22 / −19% |
| **15–18 Dec** | **£203** (£212) | £194 tight box (£200) | £272 (3) | £224 (55) | P0 / −25% · P31 / −10% | P0 / −29% · P27 / −14% |
| **18–21 Dec (Fri–Mon)** | **no card (min 4 Fri); est. £223.52** (£241) | no card; est. £212.48 (£226) | £367 (5) | £276 (26) | **est. P0 / −39% · P15 / −19%** | est. P0 / −42% · P8 / −23% |
| **18–22 Dec** | **£206** (£234); 4-adult £236 | **£195** (£219); 4-adult £225 | £352 (3) | £276 (24) | P0 / −41% · P8 / −25% | P0 / −45% · P8 / −29% |
| **23–30 Dec** | part booked | **SOLD £220.00** (room £168.58; made 6 Dec) | £266 (2) | £304 (19) | – | P50 / −17% · P21 / −28% |
| 29 Dec–3 Jan | **SOLD £236.83** (room £176.83) | part booked (29 Dec sold) | £318 (2) | £384 (16) | P50 / −26% · P19 / −38% | – |
| **30 Dec–3 Jan (NYE)** | booked | **£273.50** (£328); 4-adult £304 | £324 (2) | £384 (16); 1-bed £330 (8) | – | **P50 / −16% · P19 / −29%** |
| 31 Dec–4 Jan | part booked | **£249.75** (£294); 4-adult £280 | £302 (3) | £368 (21) | – | P33 / −17% · P14 / −32% |
| 2–5 Jan | part booked | no card (min 4 on 2 Jan); est. £223.28 (£241) | £285 (4) | £260 (60) | – | est. P0 / −22% · P30 / −14% |
| 6–8 Jan (D+30) | no card (min 3); est. £210.36 (£188) | no card; est. £217.20 (£198) | £280 (7) | £241 (60) | est. P29 / −25% · P35 / −13% | est. P29 / −22% · P35 / −10% |
| January Fri–Mon (8–11 / 15–18 / 22–25) | no card; est. £181–£190 | no card; est. £181–£190 | £255–£265 (5–6) | £211–£224 (55–56) | est. P0–P20 / −28% to −29% · P27–P36 / −10% to −16% | same as 13 |

- `quality_premium` 0 (0 reviews on both; kept median 4.82 (35)); `recommend(0.40, 0.51, …)` and `recommend(0.43, 0.50, …)` → **fix-listing, 0%** for both. **Supported:** keep 19's NYE (no cut); 18–22 Dec toward ≈ £248 (13 +20%, 19 +27%); weekend min 4 → 3 so Fri–Mon stays (18–21 Dec, January) can be booked; via the layers under the base (0.72 card factor, Aggressive occupancy profile), not base 295. a-eaglewharf-0212 still not applied (no log).

## P14 Primrose Hill 1-bed (3267077): special setup, numbers only
- £565 on every open night; no edit, no change overnight. Booked 0% next 30 vs market 44% (PriceLabs).
- Vs kept: 8–10 Dec +129% (1), 11–13 Dec +87% (5), 14–16 Dec +91% (6), 17–19 Dec +91% (4), 1–3 Jan +85% (4), 6–8 Jan +101% (6). Vs wider: +72% to +170%.

## P17 St John's Wood 1-bed: NOT IN SYSTEMS (reference set only)
- Kept medians: 8–10 Dec £228 (1), 11–13 Dec £315 (1), 14–16 Dec £172 (2), 17–19 Dec £206 (3), 1–3 Jan £228 (3), 6–8 Jan £210 (3). 975294297333089697 not returned for 25 days (page HTTP 200, kept).

## P08 Islington: handback, not searched (policy).

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-07 07:05:58–07:13:43Z; nightly = total ÷ nights, after offers, cleaning included, taxes excluded; rating (reviews), sleeps and bedrooms from each listing page (7 Dec 07:11:33–07:13:46Z); (±%) = change vs 6 Dec for the same stay; "n/a" = not returned. Every priced row is in `data/snapshots/2026-12-07/comps.csv` (tag `comp-central 2026-12-07`).

### P11

| Airbnb id | Dist km | Sleeps | Rating (reviews) 7 Dec | Tue 8 Dec–Thu 10 Dec (2n) | Wed 9 Dec–Sat 12 Dec (3n) | Fri 11 Dec–Sun 13 Dec (2n) | Sat 12 Dec–Mon 14 Dec (2n) | Sat 12 Dec–Tue 15 Dec (3n) | Sat 12 Dec–Sat 19 Dec (7n) | Mon 14 Dec–Sat 19 Dec (5n) | Wed 23 Dec–Sat 26 Dec (3n) | Mon 28 Dec–Fri 1 Jan (4n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Tue 5 Jan–Thu 7 Jan (2n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 6 | 4.63 (32) | £357 (-12%) | £342 | £496 (-16%) | £545 | £493 | £411 | £442 | n/a | £655 | £498 | £273 | £298 | £298 | £296 | £296 | £296 | £296 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 6 | 4.73 (184) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £412 | £288 | £262 | £262 | n/a (was £262) | £262 (-1%) | £262 | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 6 | 4.5 (12) | £262 (-21%) | £245 | £428 (-8%) | £510 | £458 | £376 | £407 | n/a | n/a | £518 | £304 | £306 | £306 | £284 | £284 | £284 | £284 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 5 | 4.69 (71) | n/a (was £338) | n/a | £438 | £438 | £417 | £375 | £400 | £417 | n/a | £512 | £317 | £288 | £288 | £338 | £362 | £438 | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 5 | 4.5 (14) | n/a (was £342) | n/a | n/a (was £372) | n/a | n/a | n/a | £336 | n/a | £620 | £658 | £247 | £272 | n/a | £272 | £272 | £272 | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 5 | 4.71 (14) | £292 (-2%) | £344 | £412 | £412 | £372 | n/a | £352 | £493 | n/a | £592 (-1%) | £402 | £358 | £358 | £358 | n/a (was £358) | £358 | £358 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 5 | 4.48 (29) | n/a | n/a | £362 | £362 | £342 | £288 | £325 | £342 | n/a | n/a | £342 | £362 | £362 | n/a (was £362) | £362 | £362 | £362 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 6 | 4.39 (67) | n/a (was £146) | n/a | n/a | n/a | n/a | n/a | £185 | n/a (was £307) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £234 | n/a (was £234) | n/a | £190 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £135) | £138 | n/a | n/a | n/a | n/a (was £160) | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 6 | 4.58 (43) | £217 | n/a | n/a | n/a | n/a | n/a | n/a | £328 | n/a | n/a | £199 (+1%) | £195 | £195 | n/a | n/a | £195 | £195 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £278 (4) | £342 (3) | £428 (5) | £438 (5) | £417 (5) | £376 (4) | £352 (7) | £379 (4) | £638 (2) | £515 (6) | £296 (8) | £292 (8) | £292 (8) | £290 (7) | £290 (6) | £290 (8) | £296 (9) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £277 (22) | £333 (15) | £424 (14) | £424 (13) | £372 (15) | £331 (13) | £316 (39) | £341 (34) | £560 (13) | £515 (22) | £265 (59) | £285 (50) | £285 (42) | £288 (41) | £288 (39) | £281 (47) | £274 (57) | |
| **Ours, room/night (status, min)** | | | | £203 Booked/Open, min 3 | £220 Booked, min 3 | £247 Booked/Open, min 3 | £218 Open, min 3 | £202 Open, min 3 | £192 Open, min 2/3 | £181 Open, min 2/3 | £261 Open, min 2/3 | £373 Booked, min 4/5 | £318 Booked, min 3/4 | £184 Open, min 3 | £188 Open, min 3 | £172 Open, min 3 | £170 Open, min 3 | £178 Open, min 3 | £156 Open, min 3 | £158 Open, min 3 | |
| **Ours, comparable basis** | | | | £308 | £217 sold | £359 | £326 | £282 | £242 | £238 | £349 | £466 | £441 | £262 | £291 | £272 | £270 | £279 | £254 | £256 | list = Smoobu ×1.15 (policy) + £149/n; 9–12 Dec = SOLD, PriceLabs feed total £651 ÷ 3 |
| **Our pct / vs kept median** | | | | excluded (not open) | P0 / -36% | excluded (not open) | P0 / -26% | P0 / -32% | P0 / -36% | P14 / -32% | P50 / -8% | excluded (not open) | excluded (not open) | P25 / -12% | P50 / -1% | P38 / -7% | P14 / -7% | P33 / -4% | P12 / -12% | P22 / -14% | |
| Our pct / vs wider median | | | | excluded (not open) | P7 / -35% | excluded (not open) | P8 / -23% | P13 / -24% | P15 / -27% | P26 / -25% | P56 / +2% | excluded (not open) | excluded (not open) | P46 / -1% | P56 / +2% | P40 / -5% | P27 / -6% | P36 / -3% | P34 / -10% | P42 / -7% | |

### P05

| Airbnb id | Dist km | Sleeps | Rating (reviews) 7 Dec | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Tue 15 Dec (2n) | Mon 21 Dec–Tue 22 Dec (1n) | Tue 29 Dec–Wed 30 Dec (1n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Wed 6 Jan–Fri 8 Jan (2n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 8 | 4.15 (13) | n/a | n/a | £469 | n/a | n/a | n/a | £379 | £419 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 8 | 4.24 (17) | n/a | n/a | n/a | n/a | n/a | n/a | £369 | £409 | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 8 | 4.9 (31) | n/a | n/a | n/a | n/a | n/a | n/a | £755 | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 8 | 3.93 (14) | n/a | n/a | £402 (-17%) | n/a | n/a | n/a | £383 | £400 | £386 (-1%) | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 8 | 4.91 (33) | n/a | n/a | £390 (+1%) | n/a | n/a | n/a | n/a | n/a | £742 (-8%) | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 8 | 4.76 (17) | n/a | n/a | £508 (-2%) | n/a | n/a | n/a | n/a | n/a | £508 | added 18 Nov |
| **Kept median (n)** | | | | – (0) | – (0) | £436 (4) | – (0) | – (0) | – (0) | £381 (4) | £409 (3) | £488 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £430 (3) | £1,048 (1) | £450 (8) | £766 (2) | – (0) | £572 (4) | £383 (11) | £414 (10) | £467 (9) | |
| **Ours, room/night (status, min)** | | | | £462 Booked/Open, min 2/3 | £553 Booked, min 3 | £442 Open, min 2 | £1,918 Open, min 1 | £2,507 Open, min 1 | £664 Booked, min 4 | £447 Open, min 3 | £406 Open, min 3 | £436 Open, min 4 | |
| **Ours, comparable basis** | | | | £451 | £521 | £436 obs | £1,663 obs | £2,113 obs | £605 | £447 obs | £462 | £431 obs | obs = own Airbnb card in same search; else 0.765/0.900 × Smoobu + £195/n |
| **Our pct / vs kept median** | | | | excluded (not open) | excluded (not open) | P50 / +0% | n = 0 | n = 0 | excluded (not open) | P75 / +17% | P100 / +13% | P25 / -12% | |
| Our pct / vs wider median | | | | excluded (not open) | excluded (not open) | P50 / -3% | P100 / +117% | n = 0 | excluded (not open) | P73 / +17% | P80 / +12% | P33 / -8% | |

### P06

| Airbnb id | Dist km | Sleeps | Rating (reviews) 7 Dec | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Sat 12 Dec–Sun 13 Dec (1n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 5 | 4.67 (15) | £314 (-2%) | n/a | n/a | £438 | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 5 | 4.72 (25) | n/a | n/a | n/a | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 6 | 4.79 (62) | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 7 | 4.63 (40) | £350 | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 6 | 4.4 (25) | £370 (-7%) | n/a | n/a | n/a (was £425) | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 7 | 4.71 (55) | n/a | n/a | n/a | £1,188 | n/a (was £1,212) | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 6 | 4.38 (13) | £556 | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 5 | 4.64 (28) | n/a | n/a | n/a | n/a | £510 (-4%) | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 5 | 4.85 (54) | n/a (was £342) | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 5 | 4.67 (60) | £307 (-4%) | n/a | n/a | £307 (-4%) | n/a | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £350 (5) | – (0) | – (0) | £438 (3) | £510 (1) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £337 (35) | £744 (18) | £1,102 (4) | £664 (26) | £599 (27) | |
| **Ours, room/night (status, min)** | | | | £324 Booked, min 3 | £458 Booked/Open, min 1/3 | £536 Open, min 1 | £356 Blocked, min 4 | £464 Blocked, min 4 | |
| **Ours, comparable basis** | | | | £334 | £445 | £560 obs | £360 | £450 | obs = own Airbnb card; sold = paid room + £129 cleaning ÷ n; else 0.83/0.900 × Smoobu + £129/n |
| **Our pct / vs kept median** | | | | excluded (not open) | excluded (not open) | n = 0 | excluded (not open) | excluded (not open) | |
| Our pct / vs wider median | | | | excluded (not open) | excluded (not open) | P0 / -49% | excluded (not open) | excluded (not open) | |

### SEG

| Airbnb id | Dist km | Sleeps | Rating (reviews) 7 Dec | Tue 8 Dec–Thu 10 Dec (2n) | Thu 10 Dec–Sat 12 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Wed 16 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Sat 19 Dec–Mon 21 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Tue 5 Jan–Sun 10 Jan (5n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 6 | 4.87 (45) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £453 (+2%) | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 7 | 4.84 (25) | n/a | n/a | n/a | £325 | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £264) | n/a (was £250) | £302 | £284 (+5%) | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 6 | 4.92 (315) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 6 | 4.91 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 6 | 4.9 (380) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £256 | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 6 | 4.81 (26) | n/a | n/a | n/a | £505 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £375 | n/a (was £338) | n/a | n/a (was £364) | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 6 | 4.75 (28) | £584 | £584 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £453 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 7 | 4.95 (20) | n/a | n/a | n/a | £283 | n/a | n/a | n/a | n/a | n/a | n/a | £306 (+1%) | n/a | n/a | £264 | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £584 (1) | £584 (1) | – (0) | £325 (3) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £375 (3) | – (0) | £302 (1) | £284 (5) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £436 (5) | £538 (5) | £390 (2) | £331 (10) | £564 (4) | £450 (2) | £650 (4) | £517 (3) | £638 (4) | £649 (4) | £306 (18) | £356 (14) | £314 (9) | £299 (21) | |
| **Ours, room/night (status, min)** | | | | £319 Blocked, min 3 | £360 Blocked, min 3 | £396 Blocked, min 3 | £315 Open, min 2/3 | £373 Open, min 2/3 | £376 Open, min 2 | £590 Open, min 3/4 | £567 Open, min 3/4 | £554 Open, min 3/4 | £493 Open, min 3 | £317 Open, min 3 | £298 Open, min 3/4 | £297 Open, min 3 | £277 Open, min 4 | |
| **Ours, comparable basis** | | | | £319 | £360 | £396 | £277 obs | £319 obs | £346 obs | £462 obs | £438 obs | £436 obs | £493 | £317 | £244 obs | £297 | £277 | obs = own Airbnb card 1823298025501355473 (all-in, after the special offer); else PriceLabs room, cleaning not added (card estimates in the SEG section) |
| **Our pct / vs kept median** | | | | excluded (not open) | excluded (not open) | excluded (not open) | P0 / -15% | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | P33 / -16% | n = 0 | P0 / -2% | P40 / -3% | |
| Our pct / vs wider median | | | | excluded (not open) | excluded (not open) | excluded (not open) | P20 / -16% | P0 / -44% | P0 / -23% | P0 / -29% | P0 / -15% | P0 / -32% | P25 / -24% | P56 / +4% | P21 / -31% | P33 / -6% | P43 / -7% | |

### P14

| Airbnb id | Dist km | Sleeps | Rating (reviews) 7 Dec | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Wed 6 Jan–Fri 8 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 4 | 4.39 (31) | n/a | n/a | £252 | n/a | n/a | £178 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 4 | 4.67 (48) | n/a | £352 | £352 | £352 | n/a | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 3 | 5.0 (20) | £246 | £260 | £246 | n/a (was £253) | £334 | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 4 | 4.77 (47) | n/a | £302 | £302 | £302 | n/a | £302 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 4 | 4.47 (19) | n/a | £302 | £302 | n/a | £302 | n/a | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 3 | 4.93 (14) | n/a | £290 | £290 | £290 | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 4 | 4.71 (28) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 4 | 4.92 (38) | n/a | n/a | n/a | n/a | £308 | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 3 | 5.0 (21) | n/a | n/a | n/a | n/a | £272 (-1%) | £235 | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 4 | 5.0 (21) | n/a | n/a | n/a | n/a | n/a (was £350) | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 3 | 4.94 (17) | n/a | n/a | n/a | £241 | n/a | £259 | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 3 | 4.81 (16) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £246 (1) | £302 (5) | £296 (6) | £296 (4) | £305 (4) | £281 (6) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £272 (12) | £306 (15) | £270 (24) | £274 (21) | £328 (15) | £210 (31) | |
| **Ours, room/night (status, min)** | | | | £565 Open, min 3 | £565 Open, min 4 | £565 Open, min 3 | £565 Open, min 3/4 | £565 Open, min 4 | £565 Open, min 3 | |
| **Ours, comparable basis** | | | | £565 | £565 | £565 | £565 | £565 | £565 | Smoobu room |
| **Our pct / vs kept median** | | | | P100 / +129% | P100 / +87% | P100 / +91% | P100 / +91% | P100 / +85% | P100 / +101% | |
| Our pct / vs wider median | | | | P100 / +108% | P100 / +84% | P100 / +110% | P100 / +107% | P100 / +72% | P100 / +170% | |

### P17

| Airbnb id | Dist km | Sleeps | Rating (reviews) 7 Dec | Tue 8 Dec–Thu 10 Dec (2n) | Fri 11 Dec–Sun 13 Dec (2n) | Mon 14 Dec–Wed 16 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Wed 6 Jan–Fri 8 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 3 | 4.5 (18) | n/a | n/a | n/a (was £150) | £160 | £206 | £156 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 4 | 4.94 (54) | n/a | £315 | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 4 | 4.54 (28) | n/a | n/a | £194 | £206 | £280 | n/a | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 4 | 4.88 (92) | n/a | n/a | n/a | n/a | n/a | £210 | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 5 | 4.69 (67) | n/a | n/a | £150 (-1%) | n/a | n/a | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 3 | 4.43 (173) | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 3 | 4.71 (31) | £228 | n/a | n/a | £228 | £228 | £228 | none listed |
| **Kept median (n)** | | | | £228 (1) | £315 (1) | £172 (2) | £206 (3) | £228 (3) | £210 (3) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £228 (1) | £315 (1) | £175 (4) | £186 (8) | £228 (11) | £192 (13) | |
| Ours | | | | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | NOT IN SYSTEMS | |

**EW comps, search parameter adults=2**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 7 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Wed 16 Dec (3n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Wed 23 Dec–Wed 30 Dec (7n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Mon 4 Jan (4n) | Sat 2 Jan–Tue 5 Jan (3n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £496 | n/a | n/a | £389 | n/a | £344 | £425 | £432 | £392 | n/a | n/a | £262 | £265 | £265 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £252 | £262 | £252 | n/a | n/a | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | £150 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £137 | £189 | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £189 | £187 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | £224 | n/a | £188 | £211 | £217 | £203 | n/a | n/a | n/a | £205 | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.58 (72) | n/a | £203 | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £270 | £280 | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £194 | £175 | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (39) | n/a | n/a | £272 | £367 | £352 | n/a | n/a | n/a | n/a | £413 | £292 | n/a | n/a | £285 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | n/a | n/a | £370 | £370 | £365 | n/a | n/a | n/a | n/a | £300 | £324 | £300 | £300 | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | n/a | £259 | £259 | £237 | n/a | n/a | n/a | n/a | n/a | n/a | £259 | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £384 | n/a | £375 | £375 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | £214 | £214 | n/a | n/a | n/a | n/a | n/a | n/a | £231 | £237 | n/a | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £216 | n/a | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (2) | n/a | £200 | £207 | n/a | n/a | n/a | n/a | n/a | n/a | £209 | n/a | £193 | n/a | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £496 (1) | £177 (2) | £272 (3) | £367 (5) | £352 (3) | £266 (2) | £318 (2) | £324 (2) | £302 (3) | £285 (4) | £280 (7) | £255 (6) | £262 (6) | £265 (5) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £381 (12) | £235 (41) | £224 (55) | £276 (26) | £276 (24) | £304 (19) | £384 (16) | £384 (16) | £368 (21) | £260 (60) | £241 (60) | £214 (55) | £224 (56) | £211 (55) | |
| Wider 1-bed only (n) | | | | | £448 (2) | £235 (13) | £197 (17) | £235 (9) | £231 (7) | £204 (5) | £229 (5) | £330 (8) | £256 (6) | £231 (23) | £185 (18) | £214 (19) | £212 (22) | £213 (18) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £274 / £256 (Booked / Booked, min 4) | £208 / £196 (Booked/Open / Open, min 3) | £212 / £200 (Open / Open, min 3) | £241 / £226 (Open / Open, min 3/4) | £234 / £219 (Open / Open, min 3/4) | £260 / £294 (Booked/Open / Booked, min 3/4/6/7) | £292 / £334 (Booked / Booked/Open, min 4) | £288 / £328 (Booked / Open, min 4) | £262 / £294 (Booked/Open / Open, min 3/4) | £217 / £241 (Booked/Open / Open, min 3/4) | £188 / £198 (Open / Open, min 3) | £182 / £182 (Open / Open, min 3/4) | £191 / £190 (Open / Open, min 3/4) | £194 / £194 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | booked | part booked | **£203** (strike £724 total) | not returned (min 4 on Fri arrival) | **£206** (strike £992 total) | part booked | booked | booked | part booked | part booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | booked | **£191** (strike £679 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | **£195** (strike £939 total) | booked | part booked | **£274** (strike £1,329 total) | **£250** (strike £1,211 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (total ÷ n, all-in)** | | | | | – | – | – | – | – | **£220** (19; room £168.58; made 6 Dec) | **£237** (13; room £176.83) | – | – | – | – | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | 19 card P50 / +8% · P22 / -19% | 13 card P0 / -25% · P31 / -10% | n/a (no card) | 13 card P0 / -41% · P8 / -25%<br>19 card P0 / -44% · P8 / -29% | sold P50 / -17% · P21 / -28% | sold P50 / -26% · P19 / -38% | 19 card P50 / -16% · P19 / -29% | 19 card P33 / -17% · P14 / -32% | n/a (no card) | n/a (no card) | n/a (no card) | n/a (no card) | n/a (no card) | |

**EW comps, search parameter adults=4**

| Airbnb id | Beds | Dist km | Sleeps | Rating (reviews) 7 Dec | Fri 11 Dec–Sun 13 Dec (2n) | Sun 13 Dec–Wed 16 Dec (3n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Wed 23 Dec–Wed 30 Dec (7n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Mon 4 Jan (4n) | Sat 2 Jan–Tue 5 Jan (3n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 1 | 0.66 | 6 | 4.91 (46) | £530 | £396 | £394 | £423 | £399 | £378 | £459 | £466 | £426 | £362 | n/a | £296 | £299 | £299 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 1 | 0.18 | 4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £312 | £302 | £302 | £302 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 1 | 0.54 | 4 | 4.85 (26) | n/a | £150 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £137 | £189 | n/a | £190 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 1 | 0.68 | 4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £182 | £197 | £189 | £187 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 1 | 0.62 | 4 | 4.83 (70) | n/a | n/a | n/a | £264 | n/a | £228 | £251 | £257 | £243 | n/a | n/a | £241 | £245 | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 2 | 0.17 | 6 | 4.58 (72) | n/a | £203 | n/a | n/a | n/a | n/a | n/a | n/a | £302 | n/a | £280 | n/a | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 2 | 0.22 | 5 | 4.82 (38) | n/a | n/a | £243 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £194 | £175 | n/a | £188 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 2 | 0.09 | 6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £276 | n/a | £276 | parking (title), sleeps 6, Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 2 | 0.51 | 6 | 4.79 (39) | n/a | n/a | £292 | £387 | £372 | n/a | n/a | n/a | £567 | £433 | £312 | n/a | n/a | £305 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 2 | 0.18 | 4 | 4.63 (32) | n/a | n/a | £370 | £370 | £365 | n/a | n/a | n/a | n/a | £300 | £324 | £300 | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 2 | 0.19 | 4 | 4.61 (18) | n/a | £259 | £259 | £259 | £237 | n/a | n/a | n/a | n/a | n/a | n/a | £259 | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 2 | 0.37 | 4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £444 | £435 | £435 | £435 | penthouse (title), 185 reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer, <10 reviews) | 1 | 0.01 | 5 | 5 (7) | n/a | £214 | £214 | n/a | n/a | n/a | n/a | n/a | n/a | £231 | £237 | £231 | £231 | £231 | SAME PIN (0.01 km), pool table, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer, <10 reviews) | 1 | 0.04 | 6 | 5 (6) | n/a | £233 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £176 | £216 | £216 | £216 | SAME PIN (0.04 km), snooker |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer, <10 reviews) | 1 | 0.04 | 5 | 5 (2) | n/a | £200 | £207 | n/a | n/a | n/a | n/a | n/a | n/a | £209 | n/a | £193 | n/a | n/a | 0.04 km, pool table, New (1 review), Superhost |
| **Kept median (n)** | | | | | £530 (1) | £231 (4) | £292 (5) | £370 (5) | £368 (4) | £303 (2) | £355 (2) | £362 (2) | £364 (4) | £332 (4) | £296 (8) | £267 (10) | £284 (8) | £276 (11) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | | £396 (12) | £245 (46) | £245 (59) | £306 (26) | £309 (29) | £335 (20) | £400 (15) | £400 (17) | £382 (22) | £273 (61) | £257 (71) | £245 (89) | £249 (80) | £243 (84) | |
| Wider 1-bed only (n) | | | | | £465 (2) | £235 (17) | £225 (18) | £265 (10) | £252 (8) | £233 (5) | £255 (5) | £316 (7) | £282 (7) | £235 (25) | £233 (22) | £215 (26) | £235 (21) | £226 (25) | |
| PriceLabs room 13 / 19 (status 13 / 19) | | | | | £274 / £256 (Booked / Booked, min 4) | £208 / £196 (Booked/Open / Open, min 3) | £212 / £200 (Open / Open, min 3) | £241 / £226 (Open / Open, min 3/4) | £234 / £219 (Open / Open, min 3/4) | £260 / £294 (Booked/Open / Booked, min 3/4/6/7) | £292 / £334 (Booked / Booked/Open, min 4) | £288 / £328 (Booked / Open, min 4) | £262 / £294 (Booked/Open / Open, min 3/4) | £217 / £241 (Booked/Open / Open, min 3/4) | £188 / £198 (Open / Open, min 3) | £182 / £182 (Open / Open, min 3/4) | £191 / £190 (Open / Open, min 3/4) | £194 / £194 (Open / Open, min 3/4) | |
| **13: Airbnb card 1830618525454456201, all-in/night** | | | | | booked | part booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | **£236** (strike £1,112 total) | part booked | booked | booked | part booked | part booked | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **19: Airbnb card 1831296715867275872, all-in/night** | | | | | booked | **£221** (strike £769 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | **£225** (strike £1,059 total) | booked | part booked | **£304** (strike £1,449 total) | **£280** (strike £1,331 total) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (open in PriceLabs, no new booking in the Smoobu feed; cause NOT CHECKED) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | not returned (min 4 on Fri arrival) | |
| **Sold (total ÷ n, all-in)** | | | | | – | – | – | – | – | **£220** (19; room £168.58; made 6 Dec) | **£237** (13; room £176.83) | – | – | – | – | – | – | – | |
| **Our pct / vs kept · vs wider** | | | | | n/a (no card) | 19 card P50 / -4% · P33 / -10% | n/a (no card) | n/a (no card) | 13 card P0 / -36% · P17 / -24%<br>19 card P0 / -39% · P10 / -27% | sold P0 / -27% · P10 / -34% | sold P0 / -33% · P7 / -41% | 19 card P50 / -16% · P18 / -24% | 19 card P25 / -23% · P23 / -27% | n/a (no card) | n/a (no card) | n/a (no card) | n/a (no card) | n/a (no card) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list (Smoobu × 1.15 per policy) + £149 ÷ n. **P11 9–12 Dec rate plan and the promotions behind the −28% vs list: NOT CHECKED** (extranet not opened). Which P11 total is the guest price (Smoobu £502.80 vs PriceLabs feed £651.00) is inferred from the commission (18.0% of £651); the £148.20 difference as cleaning is an inference.
- **EW 19 23–30 Dec:** £209.92 of the £1,540 total is unexplained (not rental, not the £150 cleaning): NOT CHECKED. Why 19's NYE card was missing on 6 Dec (pending request?) NOT CHECKED.
- **SEG 8–12 Dec block: cause NOT CHECKED** (no reservation record). **SEG 4–7 Jan card not returned today** (open, min 3 met): cause NOT CHECKED; estimate used.
- **Estimates** (0.72 × PriceLabs + £150 ÷ n; +£30/n at adults=4): EW Fri–Mon stays (18–21 Dec, January), EW 2–5 / 6–8 Jan, SEG 8–12 Dec, 4–7 / 6–8 / 15–18 Jan; P05 6–8 Jan (0.900 × Smoobu + £195/n).
- **Sold-stay gaps (P11 9–12 Dec, EW 19 23–30 Dec, EW 13 NYE) use comps still bookable on 7 Dec:** survivors, so an upper bound on the gap. P11 9–12 kept n 3; EW NYE kept n 2.
- **Thin samples:** P05 December kept n 0–4 (21 Dec wider n 2, 29 Dec n 0); SEG kept n 0 on all December/NYE stays (wider n 2–5); P06 kept n 0–5; P17 n 1–3; P11 23–26 Dec kept n 4, 28 Dec–1 Jan n 2.
- **EW identity** (13 = 1830618525454456201, 19 = 1831296715867275872) is by elimination, not from the host dashboard. EW Booking.com listings: NOT CHECKED. EW 19 3 Jan OBA 0% is inferred (216 ≈ uncustomised £215); only 31 Dec (19) and 3 Jan (13) reasons were called.
- **Comp calendars NOT CHECKED** for 12 kept ids not returned today (P06 5, P14 3, P17 1, SEG 3); pages HTTP 200, kept.
- PriceLabs Nearby Listings / Market Dashboard percentiles not called. Whether Airbnb comp prices include VAT: NOT CHECKED. P05 parking/terrace: NOT CHECKED. P05 29 Jan–2 Feb extension paid/night: not in this lane. P11 18 Oct base-rise recompute: not in this lane.
- `market.csv` belongs to the market agent; nothing written to it. P17 not in systems; P08 handback not searched.
