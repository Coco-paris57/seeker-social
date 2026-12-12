# Competitor positioning: CENTRAL/NORTH (D = 2026-12-12)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: P06 intentional block (reopening still unconfirmed, so **P06 is numbers only**, no proposal), P14 special setup (numbers only), P08 handback (not searched), Booking.com Visibility Booster, stacked Booking.com promotions (size only), the 15%/20% stay discounts, the Booking.com +15% markup and the derived rate plans.
- **Comp ids unchanged, none replaced.** All 79 kept and peer listing pages returned HTTP 200 (12 Dec 07:06–07:12Z; two HTTP 429s, 21604001 and our EW19 page, were re-fetched at 07:12:43–44Z and returned 200). New reviews since 11 Dec: 1610095240357069208 (P05 kept, 4.15 (13) → 4.07 (14)), 744585770789956203 (26), 673753763892997438 (55), 2557770 (185), 1659680062193836633 (23), peer 1794531780314498444 (3). **Ours unchanged: P05 4.78 (41), SEG 0 reviews, EW13 0, EW19 0, P06 4.38 (13).**
  - Kept ids not returned on any stay today (pages live, calendars NOT CHECKED, kept): SEG 1633989864851131941, 6620546, 1548502477554034012, 52560423, 1165719843393058533, 1269544547244432855, 40810873; P14 1435253477626754812, 1460955085260023644, 1595613237427991150; P06 1420126228540342938, 1259401393497276633, 1315177393080154583, 673753763892997438, 1018722159796386217. **P17 975294297333089697 is returned again (ends its 29-day run).** Every P05, P11, P17 and EW kept id returned at least once.
- **Searches:** 86 public Airbnb map searches on airbnb.co.uk plus 14 tight-box own-card checks at the Eagle Wharf pin, **checked 2026-12-12 07:06:45–07:12:35Z**. No parse failures, no bot challenges. Same boxes, filters and search parameters as 6–11 Dec: adults=7 with min 4 bedrooms for P05, adults=5 for P11 and P06, adults=6 for SEG, adults=3 for P14/P17, EW adults=2 and adults=4 (1–2 bed).
- **Stays (same dates for comps and us):** defaults **Fri 18–Sun 20 Dec**, **Tue 15–Thu 17 Dec**, and **D+30 Mon 11 Jan: 11–13 Jan (and 11–14 Jan where the minimum is 3)**. Yesterday's stays are kept for the trend. **New today:** SEG 17–20 / 17–21 / 19–21 Dec (the risen open nights) and 1–3 Jan (min 3 → 2); P11 3–10 Jan (7n) and 6–8 Jan; EW 13–16 / 14–17 Dec (the EW19 block) and 30 Dec–4 Jan; P06 13–17, 13–16, 14–16, 14–17, 24–27, 25–27 Dec.
- **Price basis:** comps = Airbnb total ÷ nights, after offers, **cleaning included, taxes excluded**. Ours = our own Airbnb card in the same search (P05, SEG, EW, P06; for EW also the tight box). Where our card is not returned, EW uses the card model (0.72 × PriceLabs + £150) ÷ n, labelled **est.** Stays where the arrival night's minimum is longer than the stay are **"not bookable"** (no percentile). P11 is on Booking.com only and is compared at list: Smoobu × 1.15 + £149 ÷ n (Booking.com live NOT CHECKED: WAF, not attempted). P14 = Smoobu room. Prices from `data/snapshots/2026-12-12/prices.csv`; P05 13–16 Feb from PriceLabs `get_listing_prices` (user_price 455/425/418/414; last refreshed 11 Dec 07:50:34Z).
- **PriceLabs (read-only, 6 calls, strictly one per message, all 200):** `get_listing_prices` P05 13–16 Feb; `get_user_logs` (listing, 11–12 Dec, my 7 listings); `get_listing_prices` reason=true SEG 18 Dec and SEG 31 Dec; `get_customizations` SEG (last-minute, occupancy; read only); `get_listing_prices` reason=true P11 5 Jan; `get_listing_date_overrides` P11 13 Dec–31 Jan. No write tool, no sync, no Smoobu call.
- **Rows written:** `data/snapshots/2026-12-12/comps.csv` was absent. Under `flock .comps.csv.lock` I copied it forward from 2026-12-11 (108,577 data rows) and appended **2,529 rows** (→ 111,106 data rows, all 11 fields): 327 kept, 2,107 wider, 21 same-building peers, 74 `:ours` (incl. the SEG sold stay at the Smoobu figures). Tag: `comp-central 2026-12-12`. No guest fields, no booking references; `adults=` is the search parameter only.

## Overnight: what moved, and why
- **New edits (`get_user_logs` 11–12 Dec): Reyhan, 11 Dec 22:43:28–22:45:13Z, five DSOs.** These are the "SEG and EW19 pushed 22:45Z" of the brief:
  - **SEG 29–30 Dec +20%** (was +10%), **SEG 31 Dec +30%** (was +10%), both min 4; **SEG 1–2 Jan min stay 2** (no price change). This is the "1–2 Jan min 3 → 2".
  - **EW19 29–30 Dec +20%, EW19 31 Dec +30%**, both min 4. This is the "EW19 30 Dec 291 → 350, 31 Dec 321 → 379".
  - No logged edit on P05, P06, P11, P14 or EW13. **The SEG 13–16 Dec and EW19 13 Dec blocks are not in the PriceLabs log** (blocks come from Smoobu/the channel; who and why NOT CHECKED).
- **SEG 31 Dec (reason):** base 450 → seasonality −5% → £428 → demand +53% → £653 → Occupancy Based Adjustment +10% → £719 → **Reyhan's DSO +30% → £934** (`last_price` 790). The algorithm part is unchanged since yesterday; the whole NYE rise is the DSO.
- **SEG 17–20 Dec (reason, 18 Dec):** base 450 → seasonality +3% → £464 → demand −6% → £438 → **OBA +2% → £449** (`last_price` 384). Last-minute is "no discount within 28 days" (`get_customizations`), so the only layer that moved is the OBA: **384 ÷ 438 ≈ −12% yesterday (back-calculated, estimate) → +2% today.** Next-30 occupancy went 57% → 70%. **The 13–16 Dec block is 4 of those 30 nights (≈ 13 pts),** so the +17% on 17–20 Dec comes from a block, not from a booking.
- **P11 January (reason, 5 Jan):** base 286 → seasonality −26% → £210 → demand −5% → £200 → **OBA −10% → £180** → DSO −5% (in place since 7 Dec, all of 2–31 Jan) → **£171** (`last_price` 192). 192 ÷ (200 × 0.95) ≈ +1% OBA yesterday (estimate). So the −10/−11% is an OBA flip (next-7 occupancy 43% → 29% vs 51% market). **No price override exists on the darts nights 13–18 Dec** (min stay only), so Corentin's 21 Oct ">£300 average" is not in PriceLabs today.
- **P05:** open nights −1% to −2% (13–14 Dec 439/436 → 440/434; 21 Dec 1,955 → 1,947; 29 Dec 2,442 → 2,407); Valentine's 428.00 avg (unchanged).
- **EW13 26 Dec 258 → 229 (the 15-day step landed).** **P06:** 13–16 Dec 335/310/322/318 → 311/289/296/294 (PriceLabs; Smoobu 299/277/277/294), 24–26 Dec 387/411/508 → 357/381/386.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (open and sold stays) | Rating ours vs kept median; review gap | Booked vs market, next 30 (PriceLabs) | Supported positioning |
|---|---|---|---|---|---|
| **SEG 3BR** (priority; reference, not mapped) | 11 (0–2) | **NYE gap, card after Reyhan's 11 Dec DSOs:** 29 Dec–3 Jan **£590.60** (was £537.40, +10%): **P0 / −26% wider** (£798, n 2); 29 Dec–2 Jan £641.00 (was £574.50): P0 / −22% (£818, n 2); 30 Dec–3 Jan £577.25 (was £531.25): P0 / −27% (£786, n 3); **1–3 Jan (new, min 2) £507.50: P33 / −31%** (£739, n 3); 31 Dec–3 Jan not bookable (min 4); kept n 0 on all<br>**17–21 Dec (+14–18% overnight):** 17–20 £378 P25 / −36% (n 4); 17–21 £362 P0 / −38%; 18–21 £382 (was £334) P0 / −38% (£619, n 4); 19–21 £411 P0 / −21% (n 1); 18–20 not bookable (min 3)<br>**SOLD 3–24 Jan (Booking.com, Smoobu £3,978.68 = £189.46/n incl. £150 cleaning): P0 / −42% kept (£329, n 1), P23 / −42% wider (£325, n 13)**<br>13–16 Dec: **Blocked** (numbers only) | **0 reviews** vs 4.87 (34); −34 | **70% vs 44%** (was 57%); the 13–16 Dec block is ≈ 13 pts of it | `quality_premium` 0. `recommend(0.70, 0.44, P0)` → raise +10% (ex-block ≈ 57%: still +10%). **NYE: the new level is supported.** It lands exactly on yesterday's "+10% ≈ £591" and is still £103/n under the cheapest rated 3-bed (£694, 4.67). Up to +10% more (≈ £650 card on 29 Dec–3 Jan) stays under £694 but n is 2–3: **hold, recognise Reyhan's DSOs.** **17–21 Dec: supported as a level** (P0–P25, −21% to −38%), but it comes from an OBA lifted by the block, not by demand (ex-block next 7 ≈ 29% vs 45%, `recommend` → fix-listing): **hold, no further rise.** |
| **P11 2BR** | 12 (4–10) | **14–19 Dec darts list £247.38 (was £250.37): P20 / −13% kept (£285, n 5), P44 / −10% wider (£276, n 25)**<br>14–16 £273.45 P38 / −5%, P49 / −4%; 15–17 £278.05 P38 / −6%, P57 / +6%; 17–19 £316.00 P17 / −11%, P45 / −3%<br>**January after the −10/−11%: 3–6 Jan £237.88 P14 / −18% kept (£288, n 7), P34 / −6% wider (£252, n 58)** (was P51 / +2%); **3–10 Jan (7n) Standard £217.28 P38 / −7% both; with the derived Weekly plan £187.88 (estimate) P12–P18 / −20%**; 6–8 P33 / −1%, P49 / 0%; 8–10 P56 / +4%, P46 / −1%; **11–13 Jan (D+30) £251.02 P30 / −7%, P47 / −4%**; 11–14 P33 / −8%, P41 / −7% | Booking.com only: no comparable rating (kept median 4.66, 38.5 reviews) | **47% vs 42%** (was 50% vs 43%); next 7 **29% vs 51%**; next 60 23% vs 29% | `quality_premium` 0. **Darts (next 7): `recommend(0.29, 0.51, P44)` → fix-listing, 0%. Yesterday's +5% is inside the comp range (≈ £258 list, P48 / −7% wider) but demand does not support it: hold £247.** Corentin's >£300 = P64 / +9% wider, room ≈ £235 (+24%): not supported. **January (next 30): `recommend(0.47, 0.42, P34)` → +5%. The full −10/−11% is not supported; +5% is (3–6 Jan ≈ £247 list, −2% wider).** Do not cut 3–10 Jan further: the Weekly plan already sits −20% under both medians. |
| **P05 4BR** | 6 (0–4) | **13–15 Dec card £432.00 (room £437.00): P50 / +2% kept (£422, n 4), P43 / −3% wider (£444, n 7)**<br>**21–22 Dec 1n card £1,685 (room £1,947): kept n 0; P100 / +130% wider (n 2: £481 rated 4.62, £982 rated 4.67)**<br>**29–30 Dec 1n card £2,037 (room £2,407): n 0**<br>**Valentine's 13–17 Feb card £426.00 (room avg £428.00): P25 / −13% kept (£487, n 4), P29 / −8% wider (£462, n 7)**<br>4–7 Jan £384.67 P75 / +1%; 7–12 Jan £373.60 P75 / +4%; 10–12 Jan £463 P75 / +12% kept, P82 / +10% wider | **4.78 (41)** vs 4.50 (17); **+24** | **67% vs 47%** (next 7 71% vs 49%) | `quality_premium` **+0.112**; `recommend(0.67, 0.47, P50, 0.112)` → raise +21.2%; comp evidence caps it at **+11% vs kept median**. **13–15 Dec: card ≈ £469, room ≈ £474 vs £437** (the kept median fell £434 → £422, so the target is lower than yesterday's £483). **Valentine's: card ≈ £541, room ≈ £544 vs £428** (21st day at P25). **21 Dec: +130% vs a 2-comp median is a gap-blocker, not a price;** the +11% level is ≈ £814 card (thin). **29 Dec: no comps (NOT CHECKED).** January 4–12: at or above +11% on 10–12 Jan; hold. |
| **EW 13 / 19** (reference, not mapped) | 12 (1–8) | **13, 26 Dec 258 → 229: 24–27 Dec card £215.00 (was £221.67): P33 / −28% kept (£298, n 6), P22 / −17% wider (£260, n 32), +10% vs 1-bed (£195); 25–28 £222.33 (was £228.67): P50 / −16% kept, P23 / −23% wider, +4% vs 1-bed;** 23–26 £208.33 P43 / −14%, P22 / −17%<br>**19 NYE card (after Reyhan's +20/+30%): 30 Dec–3 Jan £1,022 = £255.50/n (was £240.00): P0 / −35% kept (n 1), P13 / −32% wider (£376, n 23), −14% vs 1-bed (£298, n 9); 31 Dec–4 Jan £222.50 (was £220.00): P0 / −35% kept (£344, n 3), P4 / −41% wider, −35% vs 1-bed; 30 Dec–4 Jan £228.40: P0 / −40% wider**<br>**19, 13 Dec blocked (numbers only); 14–17 Dec card £199.33: P50 / −16% kept, P29 / −22% wider, +1% vs 1-bed**<br>18–21 Dec: 19 card £219.33 P0 / −36% kept, P10 / −19% wider; 13 est. £208.88 | 0 reviews (both) vs 4.82 (35) | 13: 30%, 19: 37% vs 47% | `quality_premium` 0; `recommend(0.30 / 0.37, 0.47, P13–P50)` → **fix-listing, 0%** for both: no price cut. **13, 26 Dec: the step moved the card −3% (forecast ≈ −3%); it now sits at the 1-bed median (+4% to +10%) and −17% to −23% under the 1–2 bed median: neutral, hold.** **19 NYE: Reyhan's rise follows the evidence (recognise), but the 0.72 Airbnb layer turns +18–20% list into only +6% on the card. Still −32% wider. The supported minimum is the 1-bed median, ≈ £298/n card (+17%); the 1–2 bed median less 10% for a new listing (≈ £338/n, +32%) is the upper end.** |
| **P14 1BR** (numbers only) | 12 (3–8) | P100 on every kept stay | not on Airbnb; kept median 4.865 (22.5) | 0% vs 39% | **£565 = +78% to +119% vs kept median, +77% to +200% vs wider.** |
| P17 1BR | 7 (2–6) | n/a | kept median 4.69 (55) | n/a | Not in PriceLabs/Smoobu: reference set only (kept medians £182–£217). |
| **P06 2BR** (numbers only: reopening unconfirmed) | 12 (1–4) | **13–17 Dec card £271.75: P33 / −15% kept (£321, n 3), P29 / −26% wider (£368, n 48); 14–16 £296.50: P50 / −4%, P33 / −15%; 14–17 £279.33: P50 / −7%, P46 / −4%**; 13–16 not bookable (min 4); 15–17 card not returned<br>**25–27 Dec card £378.00 (Smoobu 381/386): P0 / −39% kept (n 1, £622), P12 / −27% wider (£514, n 33)**; 24–27 card not returned | 4.38 (13) vs 4.67 (34.5); −21.5 | 73% vs 45% | Numbers only, no proposal (policy intentional block; reopening unconfirmed). For reference, `quality_premium` = −0.116: the 13–17 Dec card (−15% kept) is near that line. |
| P08 2BR | not searched | – | – | handback | Moot (policy). |

## Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)

**Correction: the 3–24 Jan Booking.com stay (Smoobu figures, per brief)**
- **Room £3,828.68 incl. VAT + cleaning £150 = total £3,978.68 → £189.46/n all-in (£182.32/n room only).** Yesterday's £3,978.00 with cleaning 0 (£189.43/n, from the PriceLabs feed) was wrong: cleaning is inside the total.
- **Against comps for the same 21 nights** (Airbnb totals ÷ 21, after the comps' own weekly/monthly discounts, cleaning included): **kept P0 / −42%** (only 897028868119653426 returned, £329, 4.65 (23), was £308); **wider P23 / −42%** (rated 3-beds ≤ 1 km, median £325, n 13). Three rated 3-beds are cheaper: 1400987999038560817 £150 (4.39), 1375430096296479481 £166 (3.89), 1686933798277040904 £187 (5.0). Former kept id 11056472 (dropped 29 Nov when its page returned HTTP 410) is in search again (4.26, £363 on 3–24 Jan, £477 on 15–17 Dec): it stays out of the kept set to keep ids stable. The percentile rose from P8 because more cheap 3-beds are returned today, not because of our price. Survivor bias: these comps are still unsold, so −42% is an upper bound on the gap.
- No new SEG reservation (Smoobu count unchanged at 4, per brief).

**17–21 Dec (open; +14–18% overnight)**
- Prices 17–20 Dec: 359/384/425/373 → **420/449/497/436**. Cause (reason 18 Dec): the OBA went from ≈ −12% (estimate) to +2%. That followed next-30 occupancy 57% → 70%, and the new 13–16 Dec block is ≈ 13 pts of that. **A block raised these prices, not a booking.**
- Cards (checked 07:07:56–07:08:26Z): 17–20 Dec £1,134 (strike £1,380) = £378/n; 17–21 Dec £1,448 (strike £1,772) = £362/n; 18–21 Dec £1,146 (strike £1,394) = £382/n (was £334); 19–21 Dec £822 (strike £990) = £411/n. All are 0.72 × PriceLabs + £150.
- Rated 3-beds returned (wider, ≤ 1 km): 1724914983670402382 £522–£572 (4.78), 1283336868206417586 £607–£669 (4.75), 1297224538939171267 £723–£739 (4.67), 1776901964714868561 £335–£379 (4.6, 17–20 / 18–20 only), 42595369 £461 (4.33), 1437500079368794264 £520 (4.33). Kept n 0.
- **Verdict:** P0–P25, −21% to −38%. **The level is supported. The trigger is not demand:** PriceLabs next-7 is 86% vs 45%, but 4 of those nights are the block; ex-block ≈ 29% (estimate), so `recommend` says fix-listing. Hold, and no further rise. If the block is lifted, the OBA will fall back (≈ −12%, estimate).

**13–16 Dec block (numbers only)**
- Blocked nights 13–16 Dec, PriceLabs 403/379/368/382 (avg £383; they were open yesterday at 345/323/312/328). Who and why NOT CHECKED (not in the PriceLabs log). Same-stay comps today: 13–16 kept £294 (n 2), wider £317 (n 5); 15–17 kept £320 (n 2), wider £477 (n 7). Yesterday's open card for 13–16 was £285.33 (P33 kept).

**NYE (29 Dec–3 Jan gap)**
- **Reyhan, 11 Dec 22:43Z: 29–30 Dec +20%, 31 Dec +30% (were +10%), 1–2 Jan min 2.** Prices 894/863/934/661/540.
- Cards (checked 07:06:49–07:07:23Z):

  | Stay | Card | Strikethrough | Per night | 11 Dec | Wider median (n) | Pct / vs wider |
  |---|---|---|---|---|---|---|
  | 29 Dec–3 Jan | £2,953 | £3,653 | **£590.60** | £537.40 (+10%) | £798 (2) | P0 / −26% |
  | 29 Dec–2 Jan | £2,564 | £3,167 | £641.00 | £574.50 (+12%) | £818 (2) | P0 / −22% |
  | 30 Dec–3 Jan | £2,309 | £2,849 | £577.25 | £531.25 (+9%) | £786 (3) | P0 / −27% |
  | 1–3 Jan (new, min 2) | £1,015 | £1,231 | £507.50 | – | £739 (3) | P33 / −31% |
  | 31 Dec–3 Jan | – | – | not bookable (min 4) | – | £802 (5) | – |

- Rated 3-beds returned: 1297224538939171267 £694–£724 (4.67), 1815298587621494687 £739–£802 (5.0), 1721776831027957904 £752–£810 (4.78), 1283336868206417586 £903–£925 (4.75), 1369414283544549378 £633 (4.7, 31 Dec–3 Jan only), 1583319553504219138 £382 (4.34, 1–3 Jan only).
- **Still supported vs rated 3-beds? Yes.** After the DSO, SEG is P0 on every 4–5-night stay, and £83–£126/n under the cheapest rated 3-bed (£103 on 29 Dec–3 Jan). **Recognise Reyhan's DSOs**: they follow the evidence, and they hit yesterday's +10% level. Up to +10% more (≈ £650 card) would still be under £694, but n is 2–3 and SEG has 0 reviews. **1–3 Jan (min 2) opens a 2-night split at P33 / −31%.** It is the only stay with a rated 3-bed cheaper (£382, 4.34).

## P11 Camden (3064196; Booking.com only)

| Stay | Room avg 12 Dec (11 Dec) | List all-in 12 Dec (11 Dec) | Kept: pct / vs (median, n) | 11 Dec | Wider: pct / vs (median, n) | 11 Dec |
|---|---|---|---|---|---|---|
| **14–19 Dec, darts** | £189.20 (£191.80) | **£247.38** (£250.37) | **P20 / −13%** (£285, 5) | P20 / −12% | **P44 / −10%** (£276, 25) | P47 / −5% |
| 14–16 Dec | £173.00 (£175.00) | £273.45 | P38 / −5% (£289, 8) | P40 / −8% | P49 / −4% (£286, 41) | P51 / +2% |
| 15–17 Dec | £177.00 (£178.50) | £278.05 | P38 / −6% (£295, 8) | P20 / −10% | P57 / +6% (£262, 42) | P52 / +1% |
| 17–19 Dec | £210.00 (£213.50) | £316.00 | P17 / −11% (£356, 6) | P17 / −10% | P45 / −3% (£327, 29) | P42 / −2% |
| 18–20 Dec | 19 Dec booked | – | – (kept £416) | – | – (wider £412) | – |
| 23–26 Dec | £224.00 (£226.67) | £307.27 | P25 / −2% (£312, 4) | P20 / −1% | P36 / −5% (£322, 28) | P47 / −1% |
| 24–26 Dec | £224.00 (£226.50) | £332.10 | P25 / −9% (£365, 4) | P25 / −8% | P53 / +5% (£317, 30) | P55 / +8% |
| **3–6 Jan** | **£163.67 (£183.00)** | **£237.88** (£260.12) | **P14 / −18%** (£288, 7) | P38 / −7% | **P34 / −6%** (£252, 58) | P51 / +2% |
| **3–10 Jan (7n)** | £170.43 | Standard £217.28; Weekly −15% **£187.88 (estimate)** | P38 / −7% (£234, 8); Weekly P12 / −20% | new | P37 / −7% (£234, 49); Weekly P18 / −20% | new |
| 6–8 Jan | £169.50 | £269.42 | P33 / −1% (£272, 9) | new | P49 / 0% (£270, 49) | new |
| 8–10 Jan | £181.50 (£201.00) | £283.23 (£305.65) | P56 / +4% (£272, 9) | P62 / +8% | P46 / −1% (£285, 46) | P62 / +7% |
| 10–12 Jan | £157.50 (£163.00) | £255.62 | P33 / −6% (£272, 9) | P29 / −4% | P47 / −2% (£260, 59) | P49 / 0% |
| 10–13 Jan | £155.67 (£159.67) | £228.68 | P38 / −6% (£243, 8) | P25 / −9% | P43 / −4% (£238, 75) | P46 / −2% |
| **11–13 Jan (D+30)** | £153.50 | £251.02 | P30 / −7% (£271, 10) | new | P47 / −4% (£260, 59) | new |
| 11–14 Jan | £155.33 | £228.30 | P33 / −8% (£247, 9) | new | P41 / −7% (£247, 71) | new |

- **Darts, same ids as yesterday:** the five kept ids priced on 14–19 Dec have a median of £285 again. The wider median rose £263 → £276 while ours fell 1%, so the wider gap went −5% → −10%.
- **Booking.com live price: NOT CHECKED** (WAF; not attempted). The comparison is at list. The Weekly plan figure assumes the derived −15% plan exists on P11 (policy 18 Nov); not verified live.

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Stay | Room 12 Dec (11 Dec); min | Airbnb card all-in/n (11 Dec) | Kept median (n); pct / vs | Wider (n); pct / vs | +11.2% supported: card; room |
|---|---|---|---|---|---|
| **13–15 Dec** | 440/434 = **£437.00** (£437.50); min 2 | **£432.00** (£432.50), strike £982 total | £422 (4); **P50 / +2%** | £444 (7); P43 / −3% | **£469; ≈ £474** |
| **21–22 Dec (1n)** | **£1,947** (£1,955); min 1 | **£1,685** (£1,691) | – (0) | £732 (2: £481 rated 4.62, £982 rated 4.67); **P100 / +130%** | ≈ £814 (thin) |
| **29–30 Dec (1n)** | **£2,407** (£2,442); min 1 | **£2,037** (£2,064) | – (0) | n = 0 | NOT CHECKED |
| 4–7 Jan | £417.67; min 3 | £384.67 | £381 (4); P75 / +1% | £379 (11); P64 / +2% | hold |
| 7–12 Jan | £413.00; min 2–3 | £373.60 | £358 (4); P75 / +4% | £351 (11); P64 / +6% | hold |
| 10–12 Jan | £406.00; min 2 | £463.00 | £414 (4); P75 / +12% | £419 (11); P82 / +10% | at the level: hold |
| **13–17 Feb, Valentine's** | user_price 455/425/418/414 = **£428.00** (£428.00); min 4 | **£426.00** (£425.50), strike £1,909 total | £487 (4); **P25 / −13%** | £462 (7); P29 / −8% | **£541; ≈ £544** |

- 21 and 29 Dec are still single-night gaps between bookings. Read their prices as gap-blockers, not as prices that will sell. 13 Dec arrival is tomorrow: the +11% applies only if it is changed today.

## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)
- **EW13 26 Dec 258 → 229 (15-day step landed).** Cards (tight box, adults=2):
  - 23–26 £625 (strike £744) = £208.33/n
  - 24–27 £645 (strike £769) = £215.00/n (was £221.67)
  - 25–28 £667 (strike £796) = £222.33/n (was £228.67)

  That is −3%, as forecast yesterday. Positions: P22–P23 / −17% to −23% vs the 1–2 bed median, +4% to +10% vs the 1-bed median. The kept median moved because a different kept set was returned (24–27: £198 n 5 → £298 n 6). **Neutral: hold, no further cut.**
- **EW19 NYE (Reyhan 11 Dec 22:45Z: 29–30 Dec +20%, 31 Dec +30%; 30/31 Dec 350/379 list).** The card shows the rise:
  - 30 Dec–3 Jan £1,022 (strike £1,239) = 0.72 × £1,210 + £150, to the pound
  - 31 Dec–4 Jan £890 (strike £1,075)
  - 30 Dec–4 Jan £1,142 (strike £1,390)

  Per night £255.50 / £222.50 / £228.40. 1–8 Jan fell 5–7% overnight, so the 31 Dec–4 Jan card is only +1%. Positions: **P0 kept, P0–P13 wider (−32% to −41%), −14% to −41% vs 1-bed.** Same-pin peers (1737611669891687343, 1749995046222715731, 1794531780314498444): none returned on NYE stays today (1749995046222715731 was £1,000/n on 30 Dec–2 Jan yesterday).
- **EW19 13 Dec block (numbers only):** PriceLabs 214, unchanged; Blocked. Who and why NOT CHECKED. Same-stay comps 13–16 Dec: kept £193 (n 3), wider £220 (n 35), 1-bed £196 (n 14). The first open arrival is now 14 Dec: 14–17 card £598 (strike £710) = £199.33/n, P50 / −16% kept, P29 / −22% wider, +1% vs 1-bed.
- 18–21 Dec: EW19 card £658 (£219.33/n, was £218.33), P0 / −36% kept, P10 / −19% wider. The EW13 card was not returned (est. £208.88). 3–6 Jan: 13 £184.00, 19 £170.00 (P0 kept, −23% / −29% wider). 11–14 Jan (D+30) both ≈ £175.50, P43 / −11% kept, P31 / −11% wider.

## P06 Marylebone (3288517; Airbnb 1671691529957957272) — numbers only
- PriceLabs 13–16 Dec 311/289/296/294; **Smoobu 299/277/277/294.** The card follows Smoobu.
  - 13–17 Dec card £1,087 = £271.75/n: P33 / −15% kept (£321, n 3), P29 / −26% wider (£368, n 48).
  - 14–16 Dec £593 = £296.50/n: P50 / −4% kept, P33 / −15% wider.
  - 14–17 Dec £838 (strike £953) = £279.33/n: P50 / −7%, P46 / −4%.
  - 13–16 Dec is not bookable (13 Dec min 4). 15–17 Dec: card not returned.
- 24–26 Dec 357/381/386 (26 Dec was 508). 25–27 Dec card £756 = £378/n: P0 / −39% kept (n 1, £622), P12 / −27% wider (£514, n 33). 24–27 Dec: card not returned.
- No proposal (policy intentional block; reopening unconfirmed).

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-12 07:06:45–07:12:35Z. Nightly = total ÷ nights, after offers, cleaning included, taxes excluded. Rating (reviews), bedrooms and sleeps come from each listing page (12 Dec 07:06–07:12Z). (±%) = change vs 11 Dec for the same stay and id. "n/a" = not returned. Every priced row is in `data/snapshots/2026-12-12/comps.csv` (tag `comp-central 2026-12-12`).

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 12 Dec | Mon 14 Dec–Wed 16 Dec (2n) | Mon 14 Dec–Sat 19 Dec (5n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Sun 3 Jan–Sun 10 Jan (7n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Sun 10 Jan–Wed 13 Jan (3n) | Mon 11 Jan–Wed 13 Jan (2n) | Mon 11 Jan–Thu 14 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | £288 | £316 (-27%) | £348 | £408 (-22%) | £408 (-27%) | n/a | n/a | £273 | £227 | £298 | £296 | £296 | £272 | £296 | £272 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (185) | £290 (-7%) | n/a | £290 (-7%) | n/a | n/a | n/a | n/a | £288 | £241 | £262 | £268 (+2%) | n/a | n/a | n/a | n/a | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.5 (12) | n/a | n/a | £230 | £327 | £416 | n/a | n/a | n/a (was £238) | £192 | n/a | £262 | £262 | £238 | £262 | £238 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | £338 | £340 | £338 | £438 | £438 | £367 | £388 | £317 | £267 | £288 | £338 | £288 | £267 | £288 | £267 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | n/a | n/a | n/a | n/a | £384 | n/a | n/a | £247 | £200 | £272 | £272 | £272 | £247 | £272 | £247 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.71 (14) | £300 | £276 | £300 | £375 | £420 | n/a (was £475) | £526 (-1%) | £405 | £307 | £360 | £360 | £360 | £330 | £360 | £330 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | £312 | £285 | £312 | £338 | n/a | £312 | £342 | £342 | £288 | £362 | £362 | £362 | n/a (was £342) | £362 | £342 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.39 (67) | £174 | £178 (-2%) | £183 | £192 | n/a | £307 | £311 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | £200 | n/a | £200 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £200 (-9%) | £190 | £172 | £180 | £165 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £122 | n/a | £122 | £114 | £122 | £114 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.58 (43) | £217 | n/a | n/a | n/a | n/a | £313 | n/a | £185 (-2%) | £180 | £184 | n/a | £195 | £178 | £173 | £163 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | £270 | n/a | n/a | £270 | n/a | lift, parking listed |
| **Kept median (n)** | | | | £289 (8) | £285 (5) | £295 (8) | £356 (6) | £416 (5) | £312 (4) | £365 (4) | £288 (7) | £234 (8) | £272 (9) | £272 (9) | £272 (9) | £243 (8) | £271 (10) | £247 (9) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £286 (41) | £276 (25) | £262 (42) | £327 (29) | £412 (17) | £322 (28) | £317 (30) | £252 (58) | £234 (49) | £270 (49) | £285 (46) | £260 (59) | £238 (75) | £260 (59) | £247 (71) | |
| **P11: room/night (status, min)** | | | | £173 Open, min 3 | £189 Open, min 2/3 | £177 Open, min 3 | £210 Open, min 2 | £238 Booked/Open, min 2/4 | £224 Open, min 2/3 | £224 Open, min 2 | £164 Open, min 3 | £170 Open, min 3 | £170 Open, min 3 | £182 Open, min 3 | £158 Open, min 3 | £156 Open, min 3 | £154 Open, min 3 | £155 Open, min 3 | PriceLabs/Smoobu prices.csv 12 Dec |
| **P11: comparable** | | | | £273 | £247 | £278 | £316 | not open (Booked/Open) | £307 | £332 | £238 | £217 | £269 | £283 | £256 | £229 | £251 | £228 | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P11: pct / vs kept | | | | P38 / -5% | P20 / -13% | P38 / -6% | P17 / -11% | – | P25 / -2% | P25 / -9% | P14 / -18% | P38 / -7% | P33 / -1% | P56 / +4% | P33 / -6% | P38 / -6% | P30 / -7% | P33 / -8% | |
| P11: pct / vs wider | | | | P49 / -4% | P44 / -10% | P57 / +6% | P45 / -3% | – | P36 / -4% | P53 / +5% | P34 / -6% | P37 / -7% | P49 / -0% | P46 / -1% | P47 / -2% | P43 / -4% | P47 / -4% | P41 / -7% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 12 Dec | Sun 13 Dec–Tue 15 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Mon 21 Dec–Tue 22 Dec (1n) | Tue 29 Dec–Wed 30 Dec (1n) | Mon 4 Jan–Thu 7 Jan (3n) | Thu 7 Jan–Tue 12 Jan (5n) | Sun 10 Jan–Tue 12 Jan (2n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.07 (14) | £444 (-5%) | n/a | n/a | n/a | n/a | £379 | £347 | £419 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | n/a | n/a | £369 | £337 | £409 | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | £720 | n/a | n/a | n/a | n/a | £755 | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | £400 | £400 | £404 (-2%) | n/a | n/a | £383 | £370 | £400 | £384 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.91 (34) | £348 (-11%) | n/a | n/a | n/a | n/a | n/a | £594 | n/a | £742 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £474 (+4%) | £506 | added 18 Nov |
| **Kept median (n)** | | | | £422 (4) | £400 (1) | £404 (1) | – (0) | – (0) | £381 (4) | £358 (4) | £414 (4) | £487 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £444 (7) | £415 (4) | £726 (2) | £732 (2) | – (0) | £379 (11) | £351 (11) | £419 (11) | £462 (7) | |
| **P05: room/night (status, min)** | | | | £437 Open, min 2 | £528 Booked, min 3 | £584 Booked, min 3 | £1,947 Open, min 1 | £2,407 Open, min 1 | £418 Open, min 3 | £413 Open, min 2/3 | £406 Open, min 2 | £428 Open, min 4 | PriceLabs/Smoobu prices.csv 12 Dec |
| **P05: comparable** | | | | £432 obs | not open (Booked) | not open (Booked) | £1,685 obs | £2,037 obs | £385 obs | £374 obs | £463 obs | £426 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P05: pct / vs kept | | | | P50 / +2% | – | – | n = 0 | n = 0 | P75 / +1% | P75 / +4% | P75 / +12% | P25 / -12% | |
| P05: pct / vs wider | | | | P43 / -3% | – | – | P100 / +130% | n = 0 | P64 / +2% | P64 / +6% | P82 / +10% | P29 / -8% | |

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 12 Dec | Sun 13 Dec–Wed 16 Dec (3n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 17 Dec–Sun 20 Dec (3n) | Thu 17 Dec–Mon 21 Dec (4n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Sat 19 Dec–Mon 21 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Sun 24 Jan (21n) | Mon 11 Jan–Wed 13 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.87 (46) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | £317 (-2%) | n/a (was £355) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £290 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (316) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.91 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (381) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.81 (26) | n/a (was £482) | n/a (was £516) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | £362 (+5%) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £329 (+7%) | n/a | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.95 (20) | £270 | £279 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £294 (2) | £320 (2) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £329 (1) | £387 (2) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £317 (5) | £477 (7) | £588 (4) | £581 (4) | £476 (2) | £619 (4) | £522 (1) | £818 (2) | £798 (2) | £786 (3) | £802 (5) | £739 (3) | £325 (13) | £314 (7) | |
| **SEG: room/night (status, min)** | | | | £383 Blocked, min 2/3 | £375 Blocked, min 2 | £455 Open, min 2/3 | £450 Open, min 2/3 | £473 Open, min 2/3 | £461 Open, min 2/3 | £466 Open, min 2 | £838 Open, min 2/4 | £778 Open, min 2/4 | £750 Open, min 2/4 | £712 Open, min 2/4 | £600 Open, min 2 | £356 Booked, min 3/4 | £328 Booked, min 3 | PriceLabs/Smoobu prices.csv 12 Dec |
| **SEG: comparable** | | | | not open (Blocked) | not open (Blocked) | £378 obs | £362 obs | not bookable (min 3 on arrival) | £382 obs | £411 obs | £641 obs | £591 obs | £577 obs | not bookable (min 4 on arrival) | £508 obs | £189 SOLD | not open (Booked) | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| SEG: pct / vs kept | | | | – | – | n = 0 | n = 0 | – | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | – | n = 0 | P0 / -42% | – | |
| SEG: pct / vs wider | | | | – | – | P25 / -36% | P0 / -38% | – | P0 / -38% | P0 / -21% | P0 / -22% | P0 / -26% | P0 / -27% | – | P33 / -31% | P23 / -42% | – | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 12 Dec | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.39 (31) | n/a | n/a | n/a | n/a (was £178) | n/a (was £178) | £178 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | £258 | £352 | n/a | £302 | £278 | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (20) | n/a | n/a | £334 | £334 | n/a (was £334) | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | £302 | n/a | £328 | £302 | £302 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | £232 | n/a | £302 | £328 | £302 | £302 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | £290 | £290 | n/a | £334 | £334 | £334 | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.71 (28) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | £308 | £308 | n/a (was £308) | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (22) | n/a | n/a | £244 (-2%) | £235 | £235 | £235 | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 5 (23) | n/a (was £183) | n/a (was £208) | £350 | £225 | n/a (was £200) | n/a | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (17) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.81 (16) | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £258 (3) | £302 (3) | £308 (5) | £318 (8) | £302 (5) | £302 (8) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £242 (20) | £310 (19) | £318 (16) | £246 (22) | £188 (29) | £224 (34) | |
| **P14: room/night (status, min)** | | | | £565 Open, min 3 | £565 Open, min 4 | £565 Open, min 4 | £565 Open, min 4 | £565 Open, min 3/4 | £565 Open, min 3 | PriceLabs/Smoobu prices.csv 12 Dec |
| **P14: comparable** | | | | £565 | £565 | £565 | £565 | £565 | £565 | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P14: pct / vs kept | | | | P100 / +119% | P100 / +87% | P100 / +83% | P100 / +78% | P100 / +87% | P100 / +87% | |
| P14: pct / vs wider | | | | P100 / +133% | P100 / +83% | P100 / +77% | P100 / +130% | P100 / +200% | P100 / +152% | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 12 Dec | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.5 (18) | £164 | £160 | £206 | £156 | £156 | £156 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (55) | n/a | n/a | n/a | n/a | n/a | £206 | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | £210 | £224 (+8%) | n/a (was £248) | £194 | £194 | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.88 (94) | n/a | n/a | n/a | £232 | £222 | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.69 (68) | n/a | n/a | n/a | n/a | £171 (+3%) | £170 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.44 (174) | n/a | n/a | n/a | n/a | n/a | £82 | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.71 (31) | n/a | £182 | £228 | £228 | £228 | £228 | none listed |
| **Kept median (n)** | | | | £187 (2) | £182 (3) | £217 (2) | £212 (4) | £194 (5) | £182 (6) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £182 (6) | £182 (3) | £287 (12) | £208 (14) | £171 (15) | £170 (15) | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 12 Dec | Sun 13 Dec–Wed 16 Dec (3n) | Sun 13 Dec–Thu 17 Dec (4n) | Mon 14 Dec–Wed 16 Dec (2n) | Mon 14 Dec–Thu 17 Dec (3n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 2/5 | 4.67 (15) | £330 | £321 | £356 | £336 | £356 | £382 | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.73 (26) | £340 | £340 | £340 | £340 | £340 | n/a | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 2/6 | 4.79 (62) | n/a | n/a | £255 | £242 | £255 | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.63 (40) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £622 | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.4 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | n/a | n/a | £890 | n/a | n/a | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | £893 | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.66 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (60) | £263 | £254 | £280 | £263 | £280 | £280 | n/a | n/a | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £330 (3) | £321 (3) | £310 (4) | £299 (4) | £310 (4) | £382 (3) | £893 (1) | £622 (1) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £335 (50) | £368 (48) | £350 (49) | £290 (52) | £340 (57) | £818 (26) | £541 (37) | £514 (33) | |
| **P06: room/night (status, min)** | | | | £284 Open, min 2/4 | £287 Open, min 2/4 | £277 Open, min 2 | £283 Open, min 2 | £286 Open, min 2 | £353 Booked, min 4 | £375 Open, min 2/3 | £384 Open, min 2 | PriceLabs/Smoobu prices.csv 12 Dec |
| **P06: comparable** | | | | not bookable (min 4 on arrival) | £272 obs | £296 obs | £279 obs | no card | not open (Booked) | no card | £378 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P06: pct / vs kept | | | | – | P33 / -15% | P50 / -4% | P50 / -7% | – | – | – | P0 / -39% | |
| P06: pct / vs wider | | | | – | P29 / -26% | P33 / -15% | P46 / -4% | – | – | – | P12 / -26% | |

### EW adults=2

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 12 Dec | Sun 13 Dec–Wed 16 Dec (3n) | Mon 14 Dec–Thu 17 Dec (3n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Mon 28 Dec (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Wed 30 Dec–Mon 4 Jan (5n) | Thu 31 Dec–Mon 4 Jan (4n) | Sun 3 Jan–Wed 6 Jan (3n) | Sun 10 Jan–Wed 13 Jan (3n) | Mon 11 Jan–Thu 14 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.91 (47) | £251 | £306 | n/a (was £339) | n/a | £345 (-5%) | £334 (-5%) | £344 (-5%) | £358 | £394 (-3%) | £350 | £344 (-2%) | £245 (-5%) | £240 | £241 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £252) | n/a (was £252) | n/a | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | £150 | £148 | £140 | n/a | n/a | £156 | £171 (-5%) | £191 (-5%) | n/a | n/a | n/a | n/a | £129 | £133 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | £165 (-1%) | £174 (-1%) | n/a | n/a | n/a | n/a | n/a | £165 | £160 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | n/a | n/a | n/a | £250 (-2%) | £226 (-2%) | £195 | n/a (was £198) | £198 (-1%) | n/a | n/a | n/a | n/a | n/a | £197 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.58 (72) | £193 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £270 | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | £167 | £174 (-5%) | n/a | n/a | £243 | £253 | n/a (was £289) | n/a | n/a | n/a | n/a | n/a (was £168) | £167 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | £360 | £360 | £332 | n/a | n/a | n/a | £260 | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (40) | n/a | n/a | n/a | n/a | n/a | £387 (-3%) | £414 (-3%) | n/a | n/a | n/a | £559 | £297 (+1%) | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.63 (32) | n/a | £359 | £364 (-1%) | £394 | £370 | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £300) | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £259 | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £375 | £375 | £375 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | £214 | n/a | n/a | n/a | n/a | £230 | n/a | n/a | n/a | n/a | n/a | n/a | £190 | £190 | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £176 | £176 | £176 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | £193 | n/a | n/a | n/a | n/a | £233 (+3%) | n/a | n/a | n/a | n/a | n/a | n/a | £193 | £193 | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £193 (3) | £236 (4) | £174 (3) | £322 (2) | £345 (3) | £243 (7) | £298 (6) | £265 (4) | £394 (1) | £350 (1) | £344 (3) | £270 (5) | £250 (6) | £197 (7) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | £220 (35) | £257 (42) | £223 (45) | £284 (18) | £270 (21) | £252 (59) | £260 (32) | £290 (26) | £376 (23) | £380 (20) | £376 (23) | £240 (52) | £194 (58) | £197 (65) | |
| Wider 1-bed only (n) | | | | £196 (14) | £197 (12) | £188 (12) | £253 (4) | £238 (4) | £218 (26) | £195 (11) | £213 (9) | £298 (9) | £389 (4) | £344 (7) | £203 (16) | £176 (18) | £185 (23) | |
| **EW13: room/night (status, min)** | | | | £195 Booked/Open, min 3 | £195 Booked/Open, min 3 | £199 Open, min 3 | £230 Open, min 3 | £221 Open, min 3 | £220 Open, min 3 | £229 Open, min 3 | £239 Open, min 2/3 | £302 Booked, min 4 | £279 Booked/Open, min 3/4 | £266 Booked/Open, min 3/4 | £186 Open, min 3 | £175 Open, min 3 | £174 Open, min 3 | PriceLabs/Smoobu prices.csv 12 Dec |
| **EW13: comparable** | | | | not open (Booked/Open) | not open (Booked/Open) | £194 est. | not bookable (min 3 on arrival) | £209 est. | £208 obs | £215 obs | £222 obs | not open (Booked) | not open (Booked/Open) | not open (Booked/Open) | £184 obs | £176 obs | £175 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW13: pct / vs kept | | | | – | – | P67 / +11% | – | P0 / -40% | P43 / -14% | P33 / -28% | P50 / -16% | – | – | – | P0 / -32% | P33 / -29% | P43 / -11% | |
| EW13: pct / vs wider | | | | – | – | P22 / -13%; 1-bed +3% | – | P10 / -23%; 1-bed -12% | P22 / -17%; 1-bed -4% | P22 / -17%; 1-bed +10% | P23 / -23%; 1-bed +4% | – | – | – | P21 / -23%; 1-bed -9% | P33 / -9%; 1-bed +0% | P31 / -11%; 1-bed -5% | |
| **EW19: room/night (status, min)** | | | | £207 Blocked/Open, min 3 | £207 Open, min 3 | £212 Open, min 3 | £245 Open, min 3 | £235 Open, min 3 | £225 Booked, min 3/4 | £228 Booked, min 3/4 | £225 Booked, min 4/7 | £302 Open, min 4 | £275 Open, min 3/4 | £257 Open, min 3/4 | £167 Open, min 3 | £169 Open, min 3 | £174 Open, min 3 | PriceLabs/Smoobu prices.csv 12 Dec |
| **EW19: comparable** | | | | not open (Blocked/Open) | £199 obs | £203 obs | not bookable (min 3 on arrival) | £219 obs | not open (Booked) | not open (Booked) | not open (Booked) | £256 obs | £228 obs | £222 obs | £170 obs | £172 obs | £176 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW19: pct / vs kept | | | | – | P50 / -16% | P67 / +16% | – | P0 / -36% | – | – | – | P0 / -35% | P0 / -35% | P0 / -35% | P0 / -37% | P33 / -31% | P43 / -11% | |
| EW19: pct / vs wider | | | | – | P29 / -22%; 1-bed +1% | P31 / -9%; 1-bed +8% | – | P10 / -19%; 1-bed -8% | – | – | – | P13 / -32%; 1-bed -14% | P0 / -40%; 1-bed -41% | P4 / -41%; 1-bed -35% | P13 / -29%; 1-bed -16% | P26 / -11%; 1-bed -2% | P31 / -11%; 1-bed -5% | |

### EW adults=4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 12 Dec | Sun 13 Dec–Wed 16 Dec (3n) | Mon 14 Dec–Thu 17 Dec (3n) | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Mon 28 Dec (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Wed 30 Dec–Mon 4 Jan (5n) | Thu 31 Dec–Mon 4 Jan (4n) | Sun 3 Jan–Wed 6 Jan (3n) | Sun 10 Jan–Wed 13 Jan (3n) | Mon 11 Jan–Thu 14 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.91 (47) | n/a | £334 | £351 | n/a | £373 (-5%) | £362 (-5%) | £372 (-5%) | n/a | £422 (-3%) | £378 | £372 (-2%) | £273 (-5%) | n/a (was £281) | £269 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £302 | n/a | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | £150 | £148 | £140 | n/a | n/a | £156 | n/a | £191 (-5%) | n/a | n/a | n/a | n/a | n/a | £133 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | £165 (-1%) | £174 (-1%) | n/a | n/a | n/a | n/a | n/a | £165 | £160 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | n/a | n/a | n/a | £290 (-2%) | £266 (-2%) | n/a | £236 (-1%) | £238 (-1%) | n/a | n/a | n/a | n/a | n/a (was £223) | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.58 (72) | £193 | £205 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £270 | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | £167 | £174 (-5%) | n/a | n/a | £243 (-4%) | £253 (-4%) | £281 (-3%) | n/a | n/a | n/a | n/a | £171 (+2%) | £167 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | £360 | £332 | n/a | n/a | n/a | £260 (-6%) | £260 (-6%) | £260 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (40) | n/a | n/a | n/a | n/a | n/a | n/a | £434 (-3%) | n/a | n/a | n/a | £579 | £317 (+1%) | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.63 (32) | n/a | £359 | £364 (-1%) | £394 | £370 | n/a | n/a | n/a | n/a | n/a | n/a | £300 | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £452) | £435 | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | £214 | n/a | n/a | n/a | n/a | £230 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £190 | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | £233 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £176 | £176 | £176 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | £193 | n/a | n/a | n/a | n/a | £233 (+3%) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £193 | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £172 (2) | £205 (5) | £263 (4) | £342 (2) | £370 (3) | £204 (4) | £306 (6) | £259 (4) | £422 (1) | £378 (1) | £372 (3) | £286 (6) | £265 (8) | £260 (8) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | £230 (34) | £235 (45) | £234 (49) | £319 (19) | £320 (24) | £252 (55) | £277 (39) | £300 (26) | £415 (22) | £387 (22) | £376 (25) | £247 (70) | £225 (69) | £217 (79) | |
| Wider 1-bed only (n) | | | | £204 (14) | £218 (16) | £219 (14) | £273 (4) | £266 (7) | £227 (23) | £248 (16) | £238 (7) | £318 (9) | £378 (7) | £372 (7) | £235 (25) | £176 (15) | £190 (23) | |
| **EW13: room/night (status, min)** | | | | £195 Booked/Open, min 3 | £195 Booked/Open, min 3 | £199 Open, min 3 | £230 Open, min 3 | £221 Open, min 3 | £220 Open, min 3 | £229 Open, min 3 | £239 Open, min 2/3 | £302 Booked, min 4 | £279 Booked/Open, min 3/4 | £266 Booked/Open, min 3/4 | £186 Open, min 3 | £175 Open, min 3 | £174 Open, min 3 | PriceLabs/Smoobu prices.csv 12 Dec |
| **EW13: comparable** | | | | not open (Booked/Open) | not open (Booked/Open) | £194 est. | not bookable (min 3 on arrival) | £209 est. | £238 obs | £215 est. | £252 obs | not open (Booked) | not open (Booked/Open) | not open (Booked/Open) | £214 obs | £206 obs | £205 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW13: pct / vs kept | | | | – | – | P50 / -26% | – | P0 / -44% | P50 / +17% | P17 / -30% | P50 / -3% | – | – | – | P0 / -25% | P25 / -22% | P38 / -21% | |
| EW13: pct / vs wider | | | | – | – | P20 / -17%; 1-bed -12% | – | P8 / -35%; 1-bed -22% | P42 / -5%; 1-bed +5% | P8 / -22%; 1-bed -13% | P23 / -16%; 1-bed +6% | – | – | – | P34 / -13%; 1-bed -9% | P45 / -8%; 1-bed +17% | P46 / -6%; 1-bed +8% | |
| **EW19: room/night (status, min)** | | | | £207 Blocked/Open, min 3 | £207 Open, min 3 | £212 Open, min 3 | £245 Open, min 3 | £235 Open, min 3 | £225 Booked, min 3/4 | £228 Booked, min 3/4 | £225 Booked, min 4/7 | £302 Open, min 4 | £275 Open, min 3/4 | £257 Open, min 3/4 | £167 Open, min 3 | £169 Open, min 3 | £174 Open, min 3 | PriceLabs/Smoobu prices.csv 12 Dec |
| **EW19: comparable** | | | | not open (Blocked/Open) | £229 obs | £203 est. | not bookable (min 3 on arrival) | £219 est. | not open (Booked) | not open (Booked) | not open (Booked) | £286 obs | £258 obs | £252 obs | £200 obs | £202 obs | £206 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW19: pct / vs kept | | | | – | P60 / +12% | P50 / -23% | – | P0 / -41% | – | – | – | P0 / -32% | P0 / -32% | P0 / -32% | P0 / -30% | P25 / -24% | P38 / -21% | |
| EW19: pct / vs wider | | | | – | P44 / -2%; 1-bed +5% | P27 / -13%; 1-bed -8% | – | P8 / -32%; 1-bed -18% | – | – | – | P18 / -31%; 1-bed -10% | P18 / -33%; 1-bed -32% | P8 / -33%; 1-bed -32% | P30 / -19%; 1-bed -15% | P43 / -10%; 1-bed +15% | P46 / -5%; 1-bed +8% | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list (Smoobu × 1.15 per policy) + £149 ÷ n. The P11 Weekly-plan figure (3–10 Jan) is an estimate that assumes the derived −15% plan.
- **Blocks:** who set the SEG 13–16 Dec and EW19 13 Dec blocks, and why, is NOT CHECKED (they are not in the PriceLabs log; no Smoobu call). The SEG ex-block occupancy (≈ 57% next 30, ≈ 29% next 7) and yesterday's OBA values (SEG ≈ −12%, P11 ≈ +1%) are back-calculations (estimates).
- **Thin samples:** for SEG, kept n is 0 on every NYE and 17–21 Dec stay (wider n 1–5) and kept n is 1 on 3–24 Jan. For P05, 29–30 Dec has n 0 and 21–22 Dec has wider n 2. For P06 25–27 Dec, kept n is 1. For EW19 NYE, kept n is 1–3.
- **Sold-stay percentile (SEG 3–24 Jan)** uses comps still bookable on 12 Dec (survivors), so it is an upper bound on the gap. Amounts are the Smoobu figures given in the brief (room £3,828.68 incl. VAT, cleaning £150), not re-read from Smoobu today.
- **Own cards not returned:** EW13 15–18 and 18–21 Dec (shown as card-model est.), P06 15–17 and 24–27 Dec (no estimate).
- **Comp calendars NOT CHECKED** for the 15 kept ids not returned today (SEG 7, P06 5, P14 3). Their pages return HTTP 200, so they are kept.
- **EW identity** (13 = 1830618525454456201, 19 = 1831296715867275872) rests on elimination and the card-model match, not on the host dashboard. EW Booking.com listings: NOT CHECKED.
- Whether Airbnb comp prices include VAT: NOT CHECKED. `market.csv` belongs to the market agent; nothing was written to it.
