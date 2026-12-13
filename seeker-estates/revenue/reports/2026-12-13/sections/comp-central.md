# Competitor positioning: CENTRAL/NORTH (D = 2026-12-13)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: P06 intentional block (reopening still unconfirmed, a-p06-reopen-0912 day 5, so **P06 is numbers only**), P14 special setup (numbers only), P08 handback (not searched), Booking.com Visibility Booster, stacked Booking.com promotions, the 15%/20% stay discounts, the Booking.com +15% markup and the derived rate plans.
- **Comp ids unchanged, none replaced.** All 79 kept and peer listing pages returned HTTP 200 (13 Dec 07:07–07:14Z). Two pages returned HTTP 429 at first (1399094207699964827 and 1582737718080351704); both returned 200 on a re-fetch at 07:14:18–20Z.
  - New reviews since 12 Dec: 1633989864851131941 (SEG, 4.87 (46) → 4.88 (48)), 1743011582189351056 (SEG, 4.95 (20) → 4.90 (21)), 1435253477626754812 (P14, 28 → 29), 1582737718080351704 (P17, 31 → 32), 1250512672064107419 (EW, 47 → 48), 1315190565407426549 (EW, 40 → 41).
  - **Ours unchanged:** P05 4.78 (41); SEG, EW13 and EW19 0 reviews; P06 4.38 (13).
  - Kept ids not returned on any stay today (pages live, calendars NOT CHECKED, kept): SEG 1633989864851131941, 6620546, 1165719843393058533, 1269544547244432855, 40810873; P14 1435253477626754812, 1595613237427991150; P06 1420126228540342938, 1259401393497276633, 1315177393080154583, 673753763892997438, 1018722159796386217. Every P05, P11, P17 and EW kept id was returned at least once.
- **Searches:** 106 public Airbnb map searches on airbnb.co.uk, plus 17 tight-box own-card checks at the Eagle Wharf pin. **Checked 2026-12-13 07:07:00–07:13:58Z.** No parse failures and no bot challenges. Boxes, filters and search parameters are the same as 6–12 Dec:
  - P05: adults=7, min 4 bedrooms
  - P11 and P06: adults=5
  - SEG: adults=6
  - P14 and P17: adults=3
  - EW: adults=2 and adults=4 (1–2 bed)
- **Stays (same dates for comps and us):**
  - Defaults: **Fri 18–Sun 20 Dec**, **Tue 15–Thu 17 Dec**, and **D+30 Tue 12 Jan** (12–14 Jan, plus 12–15 Jan where the minimum is 3).
  - Yesterday's stays are kept for the trend; 13–15 Dec is replaced by 14–15 Dec because 13 Dec is today.
  - **New today:**
    - P05: 4–11 Jan (7n), 21–24 Jan, 24–27 Jan, 25–29 Jan, 2–6 Feb and 3–6 Feb (the +5/+9% band)
    - P11: 14–18 Dec
    - SEG: 14–17 Dec
    - EW: **16–17 Dec (the orphan)**, 15–17 Dec and 20–23 Dec
    - P06: 24–26 Dec
- **Price basis:**
  - Comps: Airbnb total ÷ nights, after offers, **cleaning included, taxes excluded**.
  - Ours: our own Airbnb card in the same search (P05, SEG, EW, P06; EW also uses the tight box). If our card is not returned, EW uses the card model (0.72 × PriceLabs + £150) ÷ n, labelled **est.**
  - Stays where the arrival night's minimum is longer than the stay are **"not bookable"** (no percentile).
  - P11 is on Booking.com only and is compared at list: Smoobu × 1.15 + £149 ÷ n. Booking.com live is NOT CHECKED (WAF, not attempted).
  - P14 is compared at the Smoobu room price.
  - Prices come from `data/snapshots/2026-12-13/prices.csv`. P05 13–16 Feb comes from PriceLabs `get_listing_prices`: price 476/449/454/449 = **£457.00 avg** (user_price 453/426/428/421; last refreshed 13 Dec 01:32:19Z). The Airbnb card follows `price`: strikethrough £2,023 = 1,828 + £195.
- **PriceLabs (read-only, 4 calls, strictly one per message, all 200):**
  - `get_user_logs` (listing, 11–13 Dec, my 7 listings)
  - `get_listing_prices` P05 12–17 Feb
  - `get_listing_prices` reason=true P05 5 Jan
  - `get_listing_prices` reason=true P05 26 Jan

  No write tool, no sync, no Smoobu call.
- **Rows written:** `data/snapshots/2026-12-13/comps.csv` was absent. Under `flock .comps.csv.lock` I copied it forward from 2026-12-12 (117,166 data rows) and appended **2,866 rows** (→ 120,032 data rows, all 11 fields): 401 kept, 2,363 wider, 17 same-building peers, 85 `:ours` (including the SEG sold stay at the Smoobu figures). Tag: `comp-central 2026-12-13`. No guest fields and no booking references; `adults=` is the search parameter only.

## Overnight: what moved, and why (`get_user_logs` 11–13 Dec: 12 entries, all Reyhan)
- **P05 base 550 → 580: Reyhan, 13 Dec 01:31:36Z** (source "reviewPrices"). No min/max change.
- **P06: Reyhan, 13 Dec 01:32:07Z and 01:32:13Z.** 12–13 Dec +5%; 14–16 Dec +5% with min 2. This is the 14–16 Dec +5%/+8% in prices.csv (277/277/294 → 290/299/297).
- **EW13 16 Dec: Reyhan, 13 Dec 01:43:16–01:44:02Z, four DSOs in 46 seconds:** +50%, +80%, +100%, then **fixed £400, min 1**.
- No new edit on SEG, EW19, P11 or P14 since Reyhan's 11 Dec 22:43–22:45Z NYE DSOs, which are still live. **The 12 Dec 08:01Z SEG/EW19 push is not in the listing log**, so who triggered it is NOT CHECKED.
- **P05 4–11 Jan −5/−7% is the Occupancy Based Adjustment, not the base** (reason, 5 Jan): base 580 → seasonality −21% → £460 → demand −4% → £443 → **OBA −10% → £399** → DSO −2% → **£391** (was 415).
  - With base 550 and the same factors, the OBA would have been ≈ +1.5% yesterday (back-calculation, estimate). The base effect is +5.5%, but the OBA moved about −11.5 pts.
- **P05 21 Jan–10 Feb +5/+9% is the base** (reason, 26 Jan): 580 → seasonality −24% → £442 → demand −3% → £431 → **OBA +0%** → DSO −2% → **£423** (was 399; 580/550 = +5.5%).
- P05 29 Dec £2,407 → £2,232 (−7%). The card is £1,903 (was £2,037), strikethrough £2,204.

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider | Rating ours vs kept median; review gap | Booked vs market, next 30 (PriceLabs) | Supported positioning |
|---|---|---|---|---|---|
| **P05 4BR** (priority) | 6 (0–5) | **4–7 Jan £366.00 (was £384.67): P0 / −4%, P27 / −3%**; 4–11 Jan (7n) £328.86: P67 / +8%, P44 / −2%; 7–12 Jan £355.60: P67 / +2%, P60 / +2%; 10–12 Jan £417.00 (was £463): P50 / +1%, P55 / +2%<br>**21 Jan–6 Feb (base band): 21–24 £471.33: P0 / −2% (n 1), P71 / +15%; 24–27 £438.33: P100 / +14%, P100 / +19%; 25–29 £432.25: P100 / +18%, P92 / +20%; 2–6 Feb £449.00: P100 / +14%, P86 / +14%; 3–6 Feb £470.67: P100 / +14%, P86 / +14%**<br>**Valentine's 13–17 Feb £451.00 (was £426): P25 / −8% (£490, n 4), P38 / −3% (£466, n 8)**<br>**29–30 Dec 1n £1,903 (room £2,232): P100 / +74% (n 1, £1,096)**; 21–22 Dec 1n £1,719: P100 / +141% wider (n 2) | **4.78 (41)** vs 4.50 (17); **+24** | **60% vs 46%** (was 67% vs 47%); next 60 60% vs 33% | `quality_premium` **+0.112**. `recommend(0.60, 0.46, P0–P67, 0.112)` → raise +21.2%; at P100 → +5%. The comps cap this at **+11% vs the kept median**. **£580 is supported as a base, but not above it.** At the +11% line the implied base is **£596–£715** on 4–12 Jan and Valentine's (estimate), where the −10% OBA keeps those dates under the line. It is **£543–£566** on 24 Jan–6 Feb (OBA 0%), where P05 is already +14% to +18% vs kept (P86–P100). The median implied base is ≈ £596, and the PriceLabs nearby 4-bed P50 is £571 (market.csv 12 Dec). **Rec base 536 is below what comps support for 4–12 Jan and Valentine's.** Hold £580; raise nothing further on 24 Jan–6 Feb (≈ 3–6% over the line). 29 Dec is a gap-blocker (n 1). |
| **SEG 3BR** (reference, not mapped) | 11 (0–4) | **NYE (Reyhan's +20/+30%): 29 Dec–3 Jan £599.80 (was £590.60): P0 / −25% wider (£798, n 2)**; 29 Dec–2 Jan £652.50: P0 / −20%; 30 Dec–3 Jan £587.75: P0 / −19% (£723, n 2); 1–3 Jan £525.50: P0 / −24% (£690, n 2); **31 Dec–3 Jan not bookable (31 Dec min 4; 3 Jan booked), comps £750 (n 4)**; kept n 0 on every NYE stay<br>17–20 Dec £386.67: P25 / −34%; 18–21 £390.00: P0 / −37%; 17–21 £368.75 and 19–21 £422.00: P0 (n 1)<br>**SOLD 3–24 Jan (Booking.com, Smoobu £3,978.68 = £189.46/n all-in; £182.32/n room): P0 / −42% kept (£329, n 1), P15 / −46% wider (£350, n 13)**<br>14–16 Dec: Blocked (numbers only) | 0 reviews vs 4.88 (34); −34 | **70% vs 42%** | `quality_premium` 0. `recommend(0.70, 0.42, P0)` → **raise +10%**. **NYE: Reyhan's DSOs are supported, with room for up to +10% more** (≈ £660/n card on 29 Dec–3 Jan, still −17% under £798, n 2: thin, hold or test). **The 31 Dec min 4 can never sell** because 3 Jan is booked (3–24 Jan), so a 31 Dec arrival is impossible; comps sell 31 Dec–3 Jan at £750/n (n 4) vs our est. £570.56/n (P0 / −24%). **Confirm or revert** (Reyhan edit, 11 Dec 22:43:33Z). 17–21 Dec: hold (block-driven OBA, see 12 Dec). |
| **P11 2BR** (Booking.com only) | 12 (2–10) | **Darts 14–19 Dec list £249.91 (room £957 = 175/178/184/194/226; was £946): P50 / −15% kept (£293, n 2), P50 / −7% wider (£270, n 22)**; 14–18 £247.41: P60 / +7%, P56 / +7%; 14–16 P67 / +29%, P63 / +18%; 15–17 P62 / +10%, P60 / +12%; 17–19 P0 / −16%, P44 / −3%<br>**January: 3–6 Jan £235.97: P29 / −5%, P40 / −4%; 3–10 Jan (7n) £216.46: P43 / −4%, P36 / −9%; 6–8 P60 / +2%, P56 / +2%; 8–10 P60 / +5%, P48 / 0%; 10–12 P38 / −3%, P50 / +3%; 11–13 P29 / −10%, P51 / 0%; 12–14 Jan (D+30) £260.80: P44 / −4%, P48 / −2%; 12–15 P38 / −3%, P52 / +2%** | Booking.com only: no comparable rating (kept median 4.66, 38.5) | 43% vs 42%; next 7 **29% vs 49%** | `quality_premium` 0. **Darts: `recommend(0.29, 0.49, P50)` → fix-listing, 0%: hold £957** (it already sits at the wider median). Corentin's ">£300 average" is still not supported by comps. **January: `recommend(0.43, 0.42, P29–P48)` → +5% on 3–6 Jan and 10–15 Jan; hold 6–10 Jan (P48–P60).** |
| **EW 13 / 19** (reference, not mapped) | 12 (1–10) | **EW13 16–17 Dec orphan card £438 (strike £510) = 0.72 × £400 + £150 to the pound: P67 / +89% kept (£232, n 3), P89 / +68% wider (£261, n 18), +83% vs 1-bed (£240, n 6)**; adults=4 £468: P88 / +70%<br>**EW13 27–28 Dec −10% (254/293 → 228/263): 25–28 card £649 = £216.33 (was £222.33): P50 / −7% kept, P33 / −24% wider, +9% vs 1-bed**; 24–27 £215.00 (unchanged); 20–23 £191.33: P0 / −12% (n 1), P12 / −30%<br>**EW19 NYE: 30 Dec–3 Jan £1,015 = £253.75/n (was £255.50): P0 / −35% kept (n 1), P0 / −35% wider (£390, n 18), −35% vs 1-bed (£388, n 5)**; 31 Dec–4 Jan £222.50: P0 / −49% (n 2), P5 / −40%; 30 Dec–4 Jan £227.00: P5 / −34%<br>D+30 12–15 Jan: EW13 £178.67 P29 / −27%, P27 / −20%; EW19 £176.67 P29 / −28%, P25 / −21% | 0 reviews (both) vs 4.82 (35) | 13: 37%, 19: 33% vs 46% | `quality_premium` 0. `recommend(0.37 / 0.33, 0.46, P0–P50)` → **fix-listing, 0%: no price cut.** **EW13 16 Dec: the live price is £400** (card); `user_price` 165 is not what guests see. At P89, `recommend` → lower. **Supported is the £165 floor (card £268.80, P56 / +3% wider)**: Reyhan edit, **confirm or revert**. **EW13 27–28 Dec −10%: not supported** (25–28 was already −24% wider); neutral, hold. **EW19 NYE: hold Reyhan's DSOs. Live list is 341/370, not 350/379** (the algorithm under the DSO fell £9). |
| **P06 2BR** (numbers only: reopening unconfirmed) | 12 (1–3) | 14–17 Dec card £867 = £289.00 (was £279.33; Reyhan +5%): P100 / +16% kept (n 1), P44 / −4% wider (£300, n 52); 15–17 £312.50: P67 / +17% (n 3), P44 / −4% (£326, n 57); 13–17 £1,227 = £306.75: P50 / +6% (n 2), P35 / −16% (£365, n 34)<br>24–26 Dec (379/406/410): 24–26 not bookable (24 Dec min 3); **24–27 and 25–27: our card not returned** (yesterday 25–27 £378); est. 0.765 × room + £195 = £369.73/n vs wider £496 (n 27), −26% (estimate) | 4.38 (13) vs 4.67 (34.5); −21.5 | 77% vs 43% | Numbers only, no proposal. For reference, `quality_premium` = −0.116, and 14–17 Dec sits at −4% wider. |
| **P14 1BR** (numbers only) | 12 (3–10) | P100 on every stay | not on Airbnb; kept median 4.865 (22.5) | 0% vs 38% | **£565 = +83% to +179% vs kept median, +72% to +170% vs wider.** |
| P17 1BR | 7 (2–5) | n/a | kept median 4.69 (55) | n/a | Reference set only (kept medians £187–£231). |
| P08 2BR | not searched | – | – | handback | Moot (policy). |

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214): is £580 supported?
- **Who and when:** Reyhan, 13 Dec 01:31:36Z (`get_user_logs`), base 550 → 580. PriceLabs rec base 536. Pushed 01:32:19Z. The cards below follow `price` (0.765 × room + £195 at ≤28 days, 0.900 at 39–55 days, 0.880 at 62 days with strikethrough on Valentine's).
- **Card per stay vs the +11.2% line (`quality_premium` 4.78 vs 4.50):**

| Stay | Room avg 13 Dec (12 Dec) | Card/n (12 Dec) | Kept median (n); pct / vs | Wider (n); pct / vs | Implied base at +11.2% vs kept (estimate) |
|---|---|---|---|---|---|
| 4–7 Jan | £393.33 (£417.67) | **£366.00** (£384.67) | £381 (4); P0 / −4% | £379 (11); P27 / −3% | £691 |
| 4–11 Jan (7n) | £393.29 | £328.86 (strike £2,673) | £303 (3); P67 / +8% | £336 (9); P44 / −2% | £596 |
| 7–12 Jan | £390.80 (£413.00) | £355.60 (£373.60) | £347 (3); P67 / +2% | £347 (10); P60 / +2% | £635 |
| 10–12 Jan | £383.50 (£406.00) | £417.00 (£463.00) | £414 (4); P50 / +1% | £409 (11); P55 / +2% | £659 |
| 21–24 Jan | £451.33 | £471.33 | £479 (1); P0 / −2% | £410 (7); P71 / +15% | (n 1) £558 on wider |
| **24–27 Jan** | £414.67 | £438.33 | £383 (3); **P100 / +14%** | £369 (8); P100 / +19% | **£561** |
| **25–29 Jan** | £426.00 | £432.25 | £367 (4); **P100 / +18%** | £359 (12); P92 / +20% | **£543** |
| **2–6 Feb** | £444.50 | £449.00 | £392 (3); **P100 / +14%** | £392 (7); P86 / +14% | **£561** |
| **3–6 Feb** | £450.67 | £470.67 | £415 (3); **P100 / +14%** | £415 (7); P86 / +14% | **£566** |
| **13–17 Feb** | £457.00 (£428.00 user_price) | **£451.00** (£426.00), strike £2,023 | £490 (4); **P25 / −8%** | £466 (8); P38 / −3% | £715 |
| 29–30 Dec (1n) | £2,232 (£2,407) | £1,903 (£2,037), strike £2,204 | £1,096 (1); P100 / +74% | same 1 | gap-blocker |
| 21–22 Dec (1n) | £1,991 (£1,947) | £1,719 (£1,685) | – (0) | £713 (2); P100 / +141% | gap-blocker |
| 14–15 Dec (1n) | £450, min 2 | not bookable (15 Dec booked) | – | £430 (3) | orphan |

- **Verdict:** the evidence supports **+11% vs the kept median**. £580 lands under that line on 4–12 Jan and Valentine's because the OBA is −10% there. It lands 3–7 pts over the line on 24 Jan–6 Feb, where P05 is P86–P100 with OBA 0%.
  - **£580 is supported as a level. Rec base 536 would put 4–12 Jan and Valentine's further under what comps support** (e.g. 4–7 Jan card ≈ £343, −10% kept; estimate).
  - Do not raise further. If anything, trim 24 Jan–6 Feb ≈ 3–6% by date (estimate), not the base.
  - Valentine's is still under (−8% kept; 22nd day under the line). The supported card is ≈ £545 (room ≈ £563, estimate).
- **14 Dec (tomorrow) is an orphan:** open at £450 with min 2, and 15 Dec is booked, so it cannot sell. The 1-night 4-bed median is £430 (n 3). Numbers only.
- Implied bases assume room scales with base (other layers fixed). They are estimates.

## Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)

**NYE (Reyhan, 11 Dec 22:43Z: 29–30 Dec +20%, 31 Dec +30%, min 4; 1–2 Jan min 2). PriceLabs 900/867/939/689/541 (12 Dec 894/863/934/661/540).** Cards checked 07:07:13–07:07:45Z:

| Stay | Card | Strikethrough | Per night | 12 Dec | Wider median (n) | Pct / vs wider |
|---|---|---|---|---|---|---|
| 29 Dec–3 Jan | £2,999 | £3,708 | **£599.80** | £590.60 (+2%) | £798 (2) | P0 / −25% |
| 29 Dec–2 Jan | £2,610 | £3,221 | £652.50 | £641.00 | £818 (2) | P0 / −20% |
| 30 Dec–3 Jan | £2,351 | £2,898 | £587.75 | £577.25 | £723 (2) | P0 / −19% |
| 1–3 Jan (min 2) | £1,051 | £1,272 | £525.50 | £507.50 | £690 (2) | P0 / −24% |
| 31 Dec–3 Jan | – | – | **not bookable** (min 4; 3 Jan booked) | – | £750 (4) | est. £570.56: P0 / −24% |

- Rated 3-beds returned: 1297224538939171267 £694–£724 (4.67), 1283336868206417586 £903–£925 (4.75), 1815298587621494687 £692–£749 (5.0), 1721776831027957904 £688–£751 (4.5), 1369414283544549378 £633 (4.7, 31 Dec–3 Jan only). Kept n 0 on all NYE stays.
- **Supported? Yes.** SEG is P0 on every stay, and £94/n under the cheapest rated 3-bed on 29 Dec–3 Jan (£694). `recommend(0.70, 0.42, P0)` → raise +10%. **Recognise Reyhan's 29–31 Dec DSOs.** Up to +10% more (≈ £660/n card) still sits −17% under the wider median, but n is 2 and SEG has 0 reviews: hold, or test.
- **31 Dec min 4: confirm or revert (Reyhan edit).** With 3 Jan booked, no 31 Dec arrival can ever meet min 4. NYE can only be sold as a 29 or 30 Dec arrival. Comps sell the 3-night 31 Dec–3 Jan at £750/n (n 4).
- **Card does not reconcile to today's PriceLabs by about +£15 per stay:** 1–3 Jan £1,051 vs model £1,035.60; 29 Dec–3 Jan £2,999 vs £2,983.92; 17–20 Dec £1,160 vs £1,144.32. It is the same at adults=2, 4 and 6 (extra tight-box check 07:17:02–04Z), so it is not a guest fee. SEG was last pushed 12 Dec 08:01Z (not tonight). Smoobu values NOT CHECKED.

**3–24 Jan Booking.com stay (Smoobu figures, per brief):** room £3,828.68 incl. VAT + cleaning £150 = **£3,978.68 → £189.46/n all-in (£182.32/n room)**.
- Same 21 nights: kept **P0 / −42%** (897028868119653426 £329, 4.65 (23), unchanged); wider **P15 / −46%** (rated 3-beds ≤ 1 km, median £350, n 13; was £325).
- Survivor bias: the comps are still unsold, so this is an upper bound on the gap.

**13–16 Dec block (numbers only):** Blocked, PriceLabs 14–16 Dec 383/371/384 (avg £379.33; 13 Dec is outside today's window).
- 13–16 Dec: kept £308 (n 2), wider £345 (n 5).
- 14–17 Dec: kept £297 (n 4), wider £324 (n 13).
- 15–17 Dec: kept £355 (n 3), wider £362 (n 9).

Who set the block and why: NOT CHECKED (not in the PriceLabs log).

**17–21 Dec (open):** cards are 17–20 £1,160 = £386.67 (was £378), 18–21 £1,170 = £390.00, 17–21 £368.75, 19–21 £844 = £422.00. Position P0–P25, −26% to −43% wider (n 1–4). Hold. As yesterday, the level comes from an OBA lifted by the block.

## P11 Camden (3064196; Booking.com only)
- **Darts 14–19 Dec (starts tomorrow):** room 175/178/184/194/226 = **£957** (12 Dec £946, +1.2%; no logged edit, no override). List all-in £249.91/n.
  - **Kept P50 / −15%** (£293, n 2; only 2 of the 5 ids priced yesterday were returned).
  - **Wider P50 / −7%** (£270, n 22).
  - The 4-night 14–18 Dec is P60 / +7% kept (£231, n 5) and P56 / +7% wider (£232, n 32).
  - Next 7: 29% vs 49% → `recommend` fix-listing: **hold.**
  - Corentin's ">£300/night average" (policy 21 Oct) is ≈ +24% on the room (≈ £235). That is P64+ wider and not supported. Corentin still has to confirm the 21 Oct figure or record it as superseded.
- **January (no change in level: 3 Jan 156 → 155, 12 Jan 152 → 163):**
  - P29–P44 kept / P40–P52 wider on 3–6 Jan and 10–15 Jan → `recommend(0.43, 0.42)` gives **+5%**.
  - 6–10 Jan is P48–P60 → **hold**.
  - The 7-night 3–10 Jan Standard list £216.46 (P43 / −4% kept) is not cut further; the derived Weekly plan is estimated at −15%.
- Booking.com live: NOT CHECKED (WAF; not attempted).

## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)
- **EW13 16 Dec orphan:**
  - **What happened:** Reyhan set four DSOs, 13 Dec 01:43:16–01:44:02Z: +50% → +80% → +100% → **fixed £400, min 1**. PriceLabs `price` is 400; `user_price` is 165.
  - **The card shows £438 (strikethrough £510) for 16–17 Dec at adults=2. That is 0.72 × £400 + £150 to the pound, so £400 is live on Airbnb.** At adults=4 the card is £468.
  - **Position:** P67 / +89% kept (£232, n 3), **P89 / +68% wider** (£261, n 18; range £191–£556), +83% vs 1-bed (£240, n 6). `recommend(0.37, 0.46, P89)` → lower.
  - **Supported level:** the wider median would need a room price of ≈ £154, which is under the £165 floor. **At the floor the card is £268.80, P56 / +3% wider. That is the supported price.** Min 1 is right; £400 works as a gap-blocker. This is a Reyhan edit, so it goes to Corentin as **confirm or revert**.
  - 15 Dec Blocked and 17–19 Dec Booked (Airbnb, booked 12 Dec) are now in PriceLabs.
- **EW13 27–28 Dec −10% (254/293 → 228/263; no logged edit):**
  - The 25–28 Dec card is £649 = £216.33/n (was £222.33, −2.7%): P50 / −7% kept (£234, n 4), P33 / −24% wider (£284, n 21), +9% vs 1-bed (£199, n 7).
  - The cut is not supported by comps (the stay already sat −24% wider), but `recommend` gives fix-listing at 0%: **neutral, no further cut.**
  - 28 Dec min 6 with 29 Dec booked means 28 Dec can never be an arrival night.
- **EW19 NYE:**
  - **Live is 341/370, not 350/379.** 350/379 is `user_price`; the algorithm under Reyhan's +20/+30% fell £9.
  - 30 Dec–3 Jan card £1,015 (strike £1,231) = £253.75/n (was £255.50). That is 0.72 × £1,201 + £150 to the pound.
  - 31 Dec–4 Jan £890 = £222.50/n. 30 Dec–4 Jan £1,135 = £227.00/n.
  - Position: P0 kept, P0–P5 wider (−34% to −40%), −19% to −35% vs 1-bed.
  - `recommend(0.33, 0.46, P0)` → fix-listing, 0%. **Hold the DSOs, no cut.** The wider 1-bed median (£275–£388, n 5–6) is the upper bound of what the evidence would support.
  - Same-pin peers: none returned on NYE stays.
- **EW19 14–17 Dec (first open arrival):** card £594 = £198.00/n, P60 / +20% kept (£165, n 5), P38 / −13% wider, +4% vs 1-bed.
- **D+30 12–15 Jan:**
  - EW13 card £178.67/n: P29 / −27% kept, P27 / −20% wider, −10% vs 1-bed.
  - EW19 card £176.67/n: P29 / −28% kept, P25 / −21% wider, −11% vs 1-bed. At adults=4 the EW19 card was not returned (est. £176.48, P20 / −24% wider).

## P06 Marylebone (3288517; Airbnb 1671691529957957272): numbers only
- **Reyhan, 13 Dec 01:32Z:** 12–13 Dec +5%; 14–16 Dec +5% with min 2. PriceLabs = Smoobu 290/299/297 on 14–16 Dec (was 277/277/294; the 12 Dec mismatch is gone).
- 13–16 Dec cards:
  - 14–17 Dec £867 (strike £987) = £289.00/n: P100 / +16% kept (n 1), P44 / −4% wider (£300, n 52).
  - 15–17 Dec £625 = £312.50/n: P67 / +17% kept (n 3), P44 / −4% wider (£326, n 57).
  - 13–17 Dec £1,227 (strike £1,406) = £306.75/n: P50 / +6% (n 2), P35 / −16% (£365, n 34).
  - 14–16 Dec: card not returned (search hit the 15-page cap).
- 24–26 Dec 379/406/410 (were 357/381/386):
  - 24–26 Dec is not bookable (24 Dec min 3).
  - **Our card was not returned on 24–27 or 25–27 Dec.** Those searches ended naturally at 13 and 10 pages; yesterday 25–27 showed £378. Why is NOT CHECKED.
  - Estimate 0.765 × room + £195 = £369.73/n vs wider £496 (n 27) on 24–27 Dec: −26% (estimate). Kept £697 (n 2).
- No proposal (policy intentional block; reopening unconfirmed).

## P14 Primrose Hill (3267077): numbers only
- £565 every night (min 3/4). Kept medians are £202.50–£308 (n 3–10), wider £209.50–£328 (n 16–34).
- **P100 on every stay: +83% to +179% vs kept, +72% to +170% vs wider.** Occupancy next 30 is 0% vs 38%.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-13 07:07:00–07:13:58Z.
- Nightly = total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews), bedrooms and sleeps come from each listing page (13 Dec 07:07–07:14Z).
- (±%) = change vs 12 Dec for the same stay and id. "n/a" = not returned.
- Every priced row is in `data/snapshots/2026-12-13/comps.csv` (tag `comp-central 2026-12-13`).

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 13 Dec | Mon 14 Dec–Wed 16 Dec (2n) | Mon 14 Dec–Fri 18 Dec (4n) | Mon 14 Dec–Sat 19 Dec (5n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Sun 3 Jan–Sun 10 Jan (7n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Sun 10 Jan–Wed 13 Jan (3n) | Mon 11 Jan–Wed 13 Jan (2n) | Mon 11 Jan–Thu 14 Jan (3n) | Tue 12 Jan–Thu 14 Jan (2n) | Tue 12 Jan–Fri 15 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | n/a (was £288) | n/a | n/a (was £316) | £332 (-4%) | £408 | £408 | n/a | n/a | n/a (was £273) | £227 | n/a (was £298) | £296 | n/a (was £296) | £272 | £296 | £272 | £296 | £272 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (185) | £290 | £267 | n/a | £290 | n/a | n/a | n/a | n/a | £288 | £239 (-1%) | £262 | £262 (-2%) | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.5 (12) | n/a | n/a | n/a | £222 (-4%) | £327 | £416 | n/a | n/a | £238 | £192 | £262 | £262 | £262 | £238 | n/a (was £262) | £238 | n/a | £238 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | £338 | £331 | £340 | £338 | £438 | £438 | £367 | £388 | £317 | £267 | £288 | £338 | £288 | £267 | £288 | £267 | £288 | £267 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | n/a | n/a | n/a | n/a | n/a | £384 | n/a | n/a | £247 | £200 | £272 | £272 | £272 | £247 | n/a (was £272) | £247 | £272 | £247 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.71 (14) | n/a (was £300) | £230 | n/a (was £276) | £252 (-16%) | £342 (-9%) | £342 (-19%) | £469 | £523 | £403 | n/a (was £307) | £360 | £360 | £360 | £330 | £360 | £330 | £360 | n/a | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | £212 (-32%) | £231 | £245 (-14%) | £262 (-16%) | n/a (was £338) | n/a | £312 | £342 | n/a (was £342) | £288 | n/a (was £362) | £362 | £362 | n/a | £362 | £342 | £362 | £342 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.39 (67) | £128 (-26%) | £136 | n/a (was £178) | £138 (-25%) | n/a (was £192) | n/a | n/a (was £307) | £211 (-32%) | £124 | n/a | £161 | £161 | n/a | £124 | n/a | £141 | £161 | £157 | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | £200 | n/a | n/a | £200 | n/a | n/a | n/a | n/a | n/a | n/a | £180 | £200 | £190 | £172 | £180 | £165 | £180 | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £122 | n/a | £117 (-4%) | £111 (-3%) | £122 | £114 | £122 | £114 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.58 (43) | £217 | n/a | n/a | n/a | n/a | n/a | £313 | n/a | £185 | £180 | £184 | n/a | £195 | £178 | n/a (was £173) | £163 | £173 | £163 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | £270 | n/a | n/a | £270 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £215 (6) | £231 (5) | £292 (2) | £257 (8) | £375 (4) | £408 (5) | £340 (4) | £365 (4) | £247 (7) | £227 (7) | £262 (10) | £271 (10) | £267 (8) | £238 (9) | £288 (7) | £243 (10) | £272 (9) | £243 (8) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £236 (35) | £232 (32) | £270 (22) | £252 (42) | £327 (27) | £397 (19) | £312 (28) | £318 (29) | £246 (50) | £237 (53) | £262 (45) | £285 (44) | £250 (56) | £238 (63) | £258 (49) | £232 (64) | £265 (48) | £232 (61) | |
| **P11: room/night (status, min)** | | | | £176 Open, min 3 | £183 Open, min 2/3 | £191 Open, min 2/3 | £181 Open, min 3 | £210 Open, min 2 | £236 Booked/Open, min 2/4 | £225 Open, min 2/3 | £226 Open, min 2 | £162 Open, min 3 | £170 Open, min 3 | £169 Open, min 3 | £182 Open, min 3 | £160 Open, min 3 | £161 Open, min 3 | £160 Open, min 3 | £161 Open, min 3 | £162 Open, min 3 | £162 Open, min 3 | PriceLabs/Smoobu prices.csv 13 Dec |
| **P11: comparable** | | | | £277 | £247 | £250 | £283 | £316 | not open (Booked/Open) | £308 | £334 | £236 | £216 | £269 | £284 | £258 | £235 | £259 | £234 | £261 | £236 | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P11: pct / vs kept | | | | P67 / +29% | P60 / +7% | P50 / -15% | P62 / +10% | P0 / -16% | – | P0 / -9% | P25 / -8% | P29 / -5% | P43 / -4% | P60 / +2% | P60 / +5% | P38 / -3% | P44 / -2% | P29 / -10% | P40 / -4% | P44 / -4% | P38 / -3% | |
| P11: pct / vs wider | | | | P63 / +18% | P56 / +7% | P50 / -8% | P60 / +12% | P44 / -3% | – | P46 / -1% | P55 / +5% | P40 / -4% | P36 / -9% | P56 / +2% | P48 / -0% | P50 / +3% | P48 / -2% | P51 / +0% | P52 / +1% | P48 / -2% | P52 / +2% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 13 Dec | Mon 14 Dec–Tue 15 Dec (1n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Mon 21 Dec–Tue 22 Dec (1n) | Tue 29 Dec–Wed 30 Dec (1n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Thu 7 Jan–Tue 12 Jan (5n) | Sun 10 Jan–Tue 12 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Tue 2 Feb–Sat 6 Feb (4n) | Wed 3 Feb–Sat 6 Feb (3n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.07 (14) | n/a | n/a | n/a | n/a | n/a | £379 | £303 | £347 | £419 | £419 | n/a | n/a | £359 | £392 | £415 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | n/a | n/a | £369 | £294 | £337 | £409 | £409 | n/a | £325 | £305 | n/a | n/a | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | n/a | £1,096 | £755 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | n/a | £400 | £400 (-1%) | n/a | n/a | £383 | £364 | n/a (was £370) | £400 | £400 | n/a | £383 | £375 | £375 | £383 | £384 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.91 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £574 (-3%) | n/a | £517 | n/a | n/a | n/a | n/a | n/a | £718 (-3%) | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £488 (+3%) | £460 | £479 | £432 | £428 | £442 | £467 | £512 (+1%) | added 18 Nov |
| **Kept median (n)** | | | | – (0) | £400 (1) | £400 (1) | – (0) | £1,096 (1) | £381 (4) | £303 (3) | £347 (3) | £414 (4) | £419 (5) | £479 (1) | £383 (3) | £367 (4) | £392 (3) | £415 (3) | £490 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £430 (3) | £430 (3) | £724 (2) | £712 (2) | £1,096 (1) | £379 (11) | £336 (9) | £347 (10) | £409 (11) | £414 (12) | £410 (7) | £369 (8) | £359 (12) | £392 (7) | £415 (7) | £466 (8) | |
| **P05: room/night (status, min)** | | | | £450 Open, min 2 | £548 Booked, min 3 | £600 Booked, min 3 | £1,991 Open, min 1 | £2,232 Open, min 1 | £393 Open, min 3 | £393 Open, min 2/3 | £391 Open, min 2/3 | £384 Open, min 2 | £402 Booked, min 3 | £451 Open, min 3 | £415 Open, min 3 | £426 Open, min 3 | £444 Open, min 2/3/4 | £451 Open, min 2/3 | £457 Open, min 4 | PriceLabs/Smoobu prices.csv 13 Dec |
| **P05: comparable** | | | | not bookable (min 2 on arrival) | not open (Booked) | not open (Booked) | £1,719 obs | £1,903 obs | £366 obs | £329 obs | £356 obs | £417 obs | not open (Booked) | £471 obs | £438 obs | £432 obs | £449 obs | £471 obs | £451 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P05: pct / vs kept | | | | – | – | – | n = 0 | P100 / +74% | P0 / -4% | P67 / +8% | P67 / +2% | P50 / +1% | – | P0 / -2% | P100 / +14% | P100 / +18% | P100 / +14% | P100 / +14% | P25 / -8% | |
| P05: pct / vs wider | | | | – | – | – | P100 / +141% | P100 / +74% | P27 / -3% | P44 / -2% | P60 / +2% | P55 / +2% | – | P71 / +15% | P100 / +19% | P92 / +20% | P86 / +14% | P86 / +14% | P38 / -3% | |

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 13 Dec | Sun 13 Dec–Wed 16 Dec (3n) | Mon 14 Dec–Thu 17 Dec (3n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 17 Dec–Sun 20 Dec (3n) | Thu 17 Dec–Mon 21 Dec (4n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Sat 19 Dec–Mon 21 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Sun 3 Jan–Sun 24 Jan (21n) | Tue 12 Jan–Thu 14 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (48) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | £345 (+9%) | £324 | £355 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £291 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (316) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.91 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £368 | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (381) | n/a | £186 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.81 (26) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | £325 | £362 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £329 | n/a | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | £270 | £270 | £279 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £308 (2) | £297 (4) | £355 (3) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £329 (1) | £368 (3) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £345 (5) | £324 (13) | £362 (9) | £583 (4) | £652 (1) | £472 (2) | £614 (4) | £572 (1) | £818 (2) | £798 (2) | £723 (2) | £750 (4) | £690 (2) | £350 (13) | £304 (8) | |
| **SEG: room/night (status, min)** | | | | n/a | £379 Blocked, min 2 | £378 Blocked, min 2 | £460 Open, min 2/3 | £455 Open, min 2/3 | £478 Open, min 2/3 | £465 Open, min 2/3 | £472 Open, min 2 | £849 Open, min 2/4 | £787 Open, min 2/4 | £759 Open, min 2/4 | £723 Open, min 2/4 | £615 Open, min 2 | £350 Booked, min 3/4 | £330 Booked, min 3 | PriceLabs/Smoobu prices.csv 13 Dec |
| **SEG: comparable** | | | | n/a | not open (Blocked) | not open (Blocked) | £387 obs | £369 obs | not bookable (min 3 on arrival) | £390 obs | £422 obs | £652 obs | £600 obs | £588 obs | not bookable (min 4 on arrival) | £526 obs | £189 SOLD | not open (Booked) | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | n = 0 | n = 0 | – | n = 0 | n = 0 | n = 0 | n = 0 | n = 0 | – | n = 0 | P0 / -42% | – | |
| SEG: pct / vs wider | | | | – | – | – | P25 / -34% | P0 / -43% | – | P0 / -36% | P0 / -26% | P0 / -20% | P0 / -25% | P0 / -19% | – | P0 / -24% | P15 / -46% | – | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 13 Dec | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.39 (31) | £202 | n/a | n/a | n/a | £178 | £178 | £178 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a (was £258) | £352 | n/a | £302 | £278 | £278 | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (20) | n/a | n/a | £334 | £334 | £334 | £334 | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | £302 | n/a | £328 | £302 | £302 | £302 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a (was £232) | n/a | £302 | £328 | £302 | £302 | n/a | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | £290 | £290 | n/a | £334 | £334 | £334 | £334 | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.72 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | £308 | £308 | £308 | £308 | n/a | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (22) | n/a | n/a | £236 (-3%) | £236 | £236 | £236 | £236 | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 5 (23) | £183 | n/a | £350 | £225 | £200 | £200 | £200 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (17) | n/a | n/a | n/a | £259 | £259 | £259 | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.81 (16) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £202 (3) | £302 (3) | £308 (5) | £308 (9) | £290 (10) | £290 (10) | £278 (7) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £210 (17) | £302 (19) | £328 (16) | £242 (27) | £224 (34) | £237 (28) | £211 (28) | |
| **P14: room/night (status, min)** | | | | £565 Open, min 3 | £565 Open, min 4 | £565 Open, min 4 | £565 Open, min 4 | £565 Open, min 3/4 | £565 Open, min 3 | £565 Open, min 3 | PriceLabs/Smoobu prices.csv 13 Dec |
| **P14: comparable** | | | | £565 | £565 | £565 | £565 | £565 | £565 | £565 | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P14: pct / vs kept | | | | P100 / +179% | P100 / +87% | P100 / +83% | P100 / +83% | P100 / +95% | P100 / +95% | P100 / +104% | |
| P14: pct / vs wider | | | | P100 / +170% | P100 / +87% | P100 / +72% | P100 / +133% | P100 / +152% | P100 / +139% | P100 / +168% | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 13 Dec | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.5 (18) | £164 | n/a (was £160) | £206 | n/a (was £156) | £156 | £156 | £156 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (55) | n/a | n/a | n/a | n/a | n/a | £206 | £211 | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | £210 | £218 (-3%) | £246 | n/a (was £194) | £194 | £194 | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.88 (94) | n/a | n/a | n/a | £232 | £222 | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.69 (68) | n/a | n/a | n/a | n/a | £171 | n/a (was £170) | n/a | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.44 (174) | n/a | n/a | n/a | n/a | n/a | £82 | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.72 (32) | n/a | £182 | £228 | £228 | £228 | £228 | £228 | none listed |
| **Kept median (n)** | | | | £187 (2) | £200 (2) | £228 (3) | £230 (2) | £194 (5) | £194 (5) | £203 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £182 (6) | £246 (2) | £241 (9) | £204 (11) | £183 (14) | £200 (11) | £182 (10) | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 13 Dec | Sun 13 Dec–Wed 16 Dec (3n) | Sun 13 Dec–Thu 17 Dec (4n) | Mon 14 Dec–Wed 16 Dec (2n) | Mon 14 Dec–Thu 17 Dec (3n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Thu 24 Dec–Sat 26 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 2/5 | 4.67 (15) | n/a (was £330) | n/a (was £321) | n/a (was £356) | n/a (was £336) | n/a (was £356) | £320 (-16%) | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.73 (26) | £340 | £340 | n/a (was £340) | n/a (was £340) | £340 | n/a | £390 | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 2/6 | 4.79 (62) | n/a | n/a | n/a (was £255) | n/a (was £242) | £255 | n/a | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.63 (40) | n/a | n/a | n/a | n/a | n/a | n/a | £539 | £546 | £622 | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.4 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | n/a | n/a | £710 (-20%) | n/a | n/a | n/a | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £847 (-5%) | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.66 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (60) | £250 (-5%) | £241 (-5%) | £266 (-5%) | £250 (-5%) | £266 (-5%) | £266 (-5%) | n/a | n/a | n/a | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £295 (2) | £290 (2) | £266 (1) | £250 (1) | £266 (3) | £320 (3) | £464 (2) | £697 (2) | £622 (1) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £334 (48) | £365 (34) | £334 (42) | £300 (52) | £326 (57) | £562 (21) | £420 (38) | £496 (27) | £616 (27) | |
| **P06: room/night (status, min)** | | | | n/a | n/a | £294 Open, min 2 | £295 Open, min 2 | £298 Open, min 2 | £380 Booked, min 4 | £392 Open, min 2/3 | £398 Open, min 2/3 | £408 Open, min 2 | PriceLabs/Smoobu prices.csv 13 Dec |
| **P06: comparable** | | | | n/a | n/a | no card | £289 obs | £312 obs | not open (Booked) | not bookable (min 3 on arrival) | no card | no card | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P06: pct / vs kept | | | | – | – | – | P100 / +16% | P67 / +17% | – | – | – | – | |
| P06: pct / vs wider | | | | – | – | – | P44 / -4% | P44 / -4% | – | – | – | – | |

### EW adults=2

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 13 Dec | Mon 14 Dec–Thu 17 Dec (3n) | Tue 15 Dec–Thu 17 Dec (2n) | Tue 15 Dec–Fri 18 Dec (3n) | Wed 16 Dec–Thu 17 Dec (1n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Sun 20 Dec–Wed 23 Dec (3n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Mon 28 Dec (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Wed 30 Dec–Mon 4 Jan (5n) | Thu 31 Dec–Mon 4 Jan (4n) | Sun 3 Jan–Wed 6 Jan (3n) | Sun 10 Jan–Wed 13 Jan (3n) | Mon 11 Jan–Thu 14 Jan (3n) | Tue 12 Jan–Fri 15 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (48) | £306 | £361 | n/a | £469 | n/a | £347 (+1%) | n/a | £334 | £349 (+2%) | n/a (was £358) | £388 (-2%) | £346 (-1%) | n/a (was £344) | £249 (+1%) | £244 (+2%) | £245 (+2%) | £246 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £252 | £252 | £252 | £252 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | £148 | £158 | £140 | £191 | n/a | n/a | n/a | £156 | £171 | £183 (-4%) | n/a | n/a | n/a | n/a | n/a (was £129) | n/a (was £133) | £136 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £163 (-1%) | £173 (-1%) | n/a | n/a | n/a | n/a | n/a | £165 | £160 | £159 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | n/a | n/a | n/a | n/a | n/a (was £250) | £226 | £216 | n/a (was £195) | £197 | £199 (+1%) | n/a | n/a | n/a | n/a | £184 | n/a (was £197) | £204 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.58 (72) | £147 | £165 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | n/a (was £270) | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | £165 (-1%) | £182 | £170 (-3%) | £232 | n/a | n/a | n/a | £238 (-2%) | £247 (-2%) | £268 | n/a | n/a | n/a | n/a | n/a | £171 (+2%) | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £432 (+20%) | £432 (+20%) | £396 (+19%) | n/a | n/a | n/a | £303 (+17%) | n/a | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | £286 | n/a | n/a | n/a | n/a | n/a | £371 (-4%) | £398 (-4%) | n/a | n/a | n/a | £567 (+1%) | £300 (+1%) | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.63 (32) | £354 (-1%) | n/a | n/a (was £364) | n/a | £394 | £370 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £300 | n/a (was £300) | n/a (was £300) | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £259) | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £375 | £375 | n/a (was £375) | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £230) | n/a | n/a | n/a | n/a | n/a | n/a | £190 | £190 | £190 | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £176) | £176 | n/a (was £176) | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £193 (-17%) | n/a | n/a | n/a | n/a | n/a | n/a | £193 | £193 | £193 | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £165 (5) | £182 (5) | £155 (2) | £232 (3) | £394 (1) | £347 (3) | £216 (1) | £286 (6) | £247 (7) | £234 (4) | £388 (1) | £346 (1) | £435 (2) | £300 (6) | £244 (5) | £245 (5) | £246 (7) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | £226 (37) | £245 (44) | £222 (36) | £261 (18) | £288 (18) | £278 (20) | £272 (26) | £252 (45) | £270 (30) | £284 (21) | £390 (18) | £346 (19) | £372 (20) | £241 (44) | £197 (57) | £194 (54) | £223 (59) | |
| Wider 1-bed only (n) | | | | £191 (13) | £206 (11) | £209 (10) | £240 (6) | £256 (3) | £250 (7) | £218 (9) | £204 (20) | £205 (13) | £199 (7) | £388 (5) | £341 (5) | £275 (6) | £238 (19) | £184 (18) | £181 (18) | £198 (20) | |
| **EW13: room/night (status, min)** | | | | £261 Blocked/Booked/Open, min 1/3 | £296 Blocked/Open, min 1/3 | £265 Blocked/Booked/Open, min 1/3 | £400 Open, min 1 | £226 Booked, min 3 | £218 Booked/Open, min 3 | £196 Open, min 3 | £218 Open, min 3 | £229 Open, min 3 | £231 Open, min 2/3 | £298 Booked, min 4 | £276 Booked/Open, min 3/4 | £264 Booked/Open, min 3/4 | £188 Open, min 3 | £180 Open, min 3 | £179 Open, min 3 | £179 Open, min 3 | PriceLabs/Smoobu prices.csv 13 Dec |
| **EW13: comparable** | | | | not open (Blocked/Booked/Open) | not open (Blocked/Open) | not open (Blocked/Booked/Open) | £438 obs | not open (Booked) | not open (Booked/Open) | £191 obs | £207 obs | £215 obs | £216 obs | not open (Booked) | not open (Booked/Open) | not open (Booked/Open) | £185 obs | £180 obs | £179 obs | £179 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW13: pct / vs kept | | | | – | – | – | P67 / +89% | – | – | P0 / -12% | P33 / -28% | P43 / -13% | P50 / -8% | – | – | – | P0 / -38% | P20 / -26% | P40 / -27% | P29 / -27% | |
| EW13: pct / vs wider | | | | – | – | – | P89 / +68%; 1-bed +83% | – | – | P12 / -30%; 1-bed -12% | P27 / -18%; 1-bed +1% | P27 / -20%; 1-bed +5% | P33 / -24%; 1-bed +8% | – | – | – | P23 / -23%; 1-bed -22% | P28 / -9%; 1-bed -2% | P35 / -8%; 1-bed -1% | P27 / -20%; 1-bed -10% | |
| **EW19: room/night (status, min)** | | | | £205 Open, min 3 | £207 Open, min 3 | £209 Open, min 3 | £211 Open, min 3 | £240 Open, min 3 | £230 Open, min 3 | £208 Booked/Open, min 2/3 | £225 Booked, min 3/4 | £229 Booked, min 3/4 | £228 Booked, min 4/7 | £300 Open, min 4 | £274 Open, min 3/4 | £257 Open, min 3/4 | £167 Open, min 3 | £168 Open, min 3 | £172 Open, min 3 | £176 Open, min 3 | PriceLabs/Smoobu prices.csv 13 Dec |
| **EW19: comparable** | | | | £198 obs | not bookable (min 3 on arrival) | £201 obs | not bookable (min 3 on arrival) | not bookable (min 3 on arrival) | £216 obs | not open (Booked/Open) | not open (Booked) | not open (Booked) | not open (Booked) | £254 obs | £227 obs | £222 obs | £171 obs | £171 obs | £174 obs | £177 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW19: pct / vs kept | | | | P60 / +20% | – | P100 / +30% | – | – | P0 / -38% | – | – | – | – | P0 / -35% | P0 / -34% | P0 / -49% | P0 / -43% | P20 / -30% | P40 / -29% | P29 / -28% | |
| EW19: pct / vs wider | | | | P38 / -12%; 1-bed +4% | – | P31 / -10%; 1-bed -4% | – | – | P10 / -22%; 1-bed -14% | – | – | – | – | P0 / -35%; 1-bed -35% | P5 / -34%; 1-bed -33% | P5 / -40%; 1-bed -19% | P18 / -29%; 1-bed -28% | P21 / -13%; 1-bed -7% | P30 / -10%; 1-bed -4% | P25 / -21%; 1-bed -11% | |

### EW adults=4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 13 Dec | Mon 14 Dec–Thu 17 Dec (3n) | Tue 15 Dec–Thu 17 Dec (2n) | Tue 15 Dec–Fri 18 Dec (3n) | Wed 16 Dec–Thu 17 Dec (1n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Sun 20 Dec–Wed 23 Dec (3n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Mon 28 Dec (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Wed 30 Dec–Mon 4 Jan (5n) | Thu 31 Dec–Mon 4 Jan (4n) | Sun 3 Jan–Wed 6 Jan (3n) | Sun 10 Jan–Wed 13 Jan (3n) | Mon 11 Jan–Thu 14 Jan (3n) | Tue 12 Jan–Fri 15 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (48) | £334 | £389 | £351 | £497 | n/a | £375 (+1%) | n/a | £362 | £377 (+1%) | £396 | £416 (-1%) | £374 (-1%) | £367 (-1%) | £277 (+1%) | £272 | n/a (was £269) | £274 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £302 | £302 | £302 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | £148 | n/a | £140 | £191 | n/a | n/a | £146 | n/a (was £156) | £171 | £183 (-4%) | n/a | n/a | n/a | n/a | n/a | £133 | £136 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £163 (-1%) | £173 (-1%) | n/a | n/a | n/a | n/a | n/a | n/a (was £165) | £160 | £159 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | n/a | n/a | n/a | n/a | £291 | £266 | £256 | n/a | n/a (was £236) | £239 (+1%) | n/a | n/a | n/a | n/a | n/a | £237 | £244 | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.58 (72) | £147 (-28%) | £165 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £270 | £270 | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | £165 (-1%) | £182 | £170 (-3%) | £232 | n/a | n/a | n/a | £238 (-2%) | £247 (-2%) | £268 (-4%) | n/a | n/a | n/a | n/a | £175 (+2%) | £171 (+2%) | £165 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £432 | n/a (was £360) | £396 (+19%) | n/a | n/a | n/a | n/a (was £260) | £303 (+17%) | £303 (+17%) | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | £306 | n/a | n/a | n/a | n/a | n/a | £391 | £418 (-4%) | n/a | n/a | n/a | £587 (+1%) | £320 (+1%) | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.63 (32) | £354 (-1%) | n/a | £359 (-1%) | n/a | £394 | £370 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £300 | £300 | n/a (was £300) | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £259) | n/a (was £259) | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £435 | £435 | £435 | £435 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £230 | n/a | n/a | n/a | n/a | n/a | n/a | £190 | £190 | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £176) | £176 | £176 | £176 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £193 (-17%) | n/a | n/a | n/a | n/a | n/a | n/a | £193 | £193 | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £165 (5) | £244 (4) | £260 (4) | £232 (3) | £343 (2) | £370 (3) | £201 (2) | £362 (5) | £247 (5) | £268 (5) | £416 (1) | £374 (1) | £367 (3) | £301 (6) | £300 (7) | £254 (8) | £264 (10) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | £234 (43) | £262 (41) | £236 (39) | £275 (17) | £308 (18) | £304 (24) | £273 (29) | £252 (53) | £268 (34) | £300 (28) | £409 (18) | £372 (20) | £381 (22) | £260 (66) | £235 (73) | £226 (79) | £232 (74) | |
| Wider 1-bed only (n) | | | | £190 (12) | £214 (8) | £235 (9) | £258 (6) | £274 (4) | £258 (6) | £251 (11) | £230 (23) | £235 (15) | £235 (11) | £312 (7) | £341 (5) | £367 (5) | £239 (22) | £193 (21) | £193 (23) | £225 (22) | |
| **EW13: room/night (status, min)** | | | | £261 Blocked/Booked/Open, min 1/3 | £296 Blocked/Open, min 1/3 | £265 Blocked/Booked/Open, min 1/3 | £400 Open, min 1 | £226 Booked, min 3 | £218 Booked/Open, min 3 | £196 Open, min 3 | £218 Open, min 3 | £229 Open, min 3 | £231 Open, min 2/3 | £298 Booked, min 4 | £276 Booked/Open, min 3/4 | £264 Booked/Open, min 3/4 | £188 Open, min 3 | £180 Open, min 3 | £179 Open, min 3 | £179 Open, min 3 | PriceLabs/Smoobu prices.csv 13 Dec |
| **EW13: comparable** | | | | not open (Blocked/Booked/Open) | not open (Blocked/Open) | not open (Blocked/Booked/Open) | £468 obs | not open (Booked) | not open (Booked/Open) | £221 obs | £207 est. | £245 obs | £246 obs | not open (Booked) | not open (Booked/Open) | not open (Booked/Open) | £215 obs | £210 obs | £209 obs | £209 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW13: pct / vs kept | | | | – | – | – | P67 / +102% | – | – | P50 / +10% | P20 / -43% | P40 / -1% | P40 / -8% | – | – | – | P0 / -28% | P14 / -30% | P38 / -18% | P30 / -21% | |
| EW13: pct / vs wider | | | | – | – | – | P88 / +70%; 1-bed +81% | – | – | P17 / -19%; 1-bed -12% | P17 / -18%; 1-bed -10% | P35 / -9%; 1-bed +4% | P32 / -18%; 1-bed +5% | – | – | – | P26 / -17%; 1-bed -10% | P36 / -10%; 1-bed +9% | P41 / -7%; 1-bed +8% | P38 / -10%; 1-bed -7% | |
| **EW19: room/night (status, min)** | | | | £205 Open, min 3 | £207 Open, min 3 | £209 Open, min 3 | £211 Open, min 3 | £240 Open, min 3 | £230 Open, min 3 | £208 Booked/Open, min 2/3 | £225 Booked, min 3/4 | £229 Booked, min 3/4 | £228 Booked, min 4/7 | £300 Open, min 4 | £274 Open, min 3/4 | £257 Open, min 3/4 | £167 Open, min 3 | £168 Open, min 3 | £172 Open, min 3 | £176 Open, min 3 | PriceLabs/Smoobu prices.csv 13 Dec |
| **EW19: comparable** | | | | £228 obs | not bookable (min 3 on arrival) | £231 obs | not bookable (min 3 on arrival) | not bookable (min 3 on arrival) | £246 obs | not open (Booked/Open) | not open (Booked) | not open (Booked) | not open (Booked) | £284 obs | £257 obs | £252 obs | £201 obs | £201 obs | £204 obs | £176 est. | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW19: pct / vs kept | | | | P60 / +38% | – | P50 / -12% | – | – | P0 / -34% | – | – | – | – | P0 / -32% | P0 / -31% | P0 / -31% | P0 / -33% | P14 / -33% | P38 / -19% | P30 / -33% | |
| EW19: pct / vs wider | | | | P44 / -3%; 1-bed +20% | – | P44 / -2%; 1-bed -2% | – | – | P33 / -19%; 1-bed -5% | – | – | – | – | P22 / -31%; 1-bed -9% | P15 / -31%; 1-bed -25% | P9 / -34%; 1-bed -31% | P24 / -23%; 1-bed -16% | P36 / -14%; 1-bed +4% | P41 / -10%; 1-bed +6% | P20 / -24%; 1-bed -22% | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list (Smoobu × 1.15 per policy) + £149 ÷ n.
- **SEG card +£15 per stay vs today's PriceLabs** (all guest counts): unexplained. SEG was not pushed tonight, and Smoobu values are NOT CHECKED.
- **P05 implied bases and OBA back-calculations are estimates** (they assume room scales with base, other layers fixed). The yesterday OBA of ≈ +1.5% on 5 Jan is back-calculated.
- **Thin samples:**
  - SEG: kept n 0 on every NYE and 17–21 Dec stay (wider n 1–4); kept n 1 on 3–24 Jan.
  - P05: 29–30 Dec n 1; 21–22 Dec wider n 2; 21–24 Jan kept n 1.
  - P11 darts 14–19 Dec: kept n 2.
  - EW19 NYE: kept n 1–2.
  - P06: kept n 1–3.
- **Own cards not returned:** P06 14–16, 24–27 and 25–27 Dec; EW19 12–15 Jan and EW13 23–26 Dec at adults=4 (shown as card-model est.).
- **Blocks:** who set the SEG 13–16 Dec and EW13 15 Dec blocks, and why, is NOT CHECKED (not in the PriceLabs log). Who triggered the 12 Dec 08:01Z SEG/EW19 push is NOT CHECKED (not in the listing log).
- **Comp calendars NOT CHECKED** for the 12 kept ids not returned today (SEG 5, P06 5, P14 2). Their pages return HTTP 200, so they are kept.
- **Sold-stay percentile (SEG 3–24 Jan)** uses comps still bookable on 13 Dec (survivors). The amounts are the Smoobu figures given in the brief, not re-read from Smoobu today.
- **Other NOT CHECKED:**
  - EW identity (13 = 1830618525454456201, 19 = 1831296715867275872) rests on elimination plus card-model matches (16–17 Dec and NYE to the pound), not on the host dashboard.
  - EW Booking.com listings.
  - Whether Airbnb comp prices include VAT.
  - `market.csv` belongs to the market agent; I wrote nothing to it. The PriceLabs 4-bed P50 £571 quoted above is its 12 Dec row.
