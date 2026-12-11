# Competitor positioning: CENTRAL/NORTH (D = 2026-12-11)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: P06 intentional block (reopening still unconfirmed, so P06 is **not priced today**, as briefed), P14 special setup (numbers only), P08 handback (not searched), Booking.com Visibility Booster, stacked Booking.com promotions (size only), 15%/20% stay discounts, the Booking.com +15% markup and derived rate plans.
- **Comp ids unchanged, none replaced.** All 79 kept and peer listing pages returned HTTP 200 (11 Dec 07:07–07:13Z; one HTTP 429 was re-fetched at 07:12:56Z and returned 200). New reviews since 10 Dec: 1242000869201075198 (93 → 94), 1633989864851131941 (45 → 46), 1250512672064107419 (46 → 47). **Ours unchanged: P05 4.78 (41), SEG 0 reviews, EW 13 0, EW 19 0** (P06 4.38 (13), page only).
  - Kept ids not returned on any of today's stays (pages live, calendars NOT CHECKED, kept): SEG 1633989864851131941, 52560423, 40810873; P14 1435253477626754812, 1460955085260023644, 1595613237427991150; P17 1182369331195783741, 975294297333089697 (**29th day**). Every P05, P11 and EW kept id returned at least once.
- **Searches:** 80 public Airbnb map searches on airbnb.co.uk plus 10 tight-box own-card checks at the Eagle Wharf pin, **checked 2026-12-11 07:06:18–07:12:42Z**. No parse failures, no bot challenges. Same boxes, filters and search parameters as 6–10 Dec: adults=7 with min 4 bedrooms for P05, adults=5 for P11, adults=6 for SEG, adults=3 for P14/P17, EW adults=2 and adults=4 (1–2 bed).
- **Stays (same dates for comps and us):** defaults today are **Fri 18–Sun 20 Dec** (next Fri–Sun), **Tue 15–Thu 17 Dec** (midweek) and **Sun 10 Jan (D+30)**: 10–12 Jan (and 10–13 Jan where the minimum is 3). Yesterday's stays are kept for the trend. **New today:** SEG **3–24 Jan** (the sold stay) plus 3–10, 10–17, 17–24 Jan, and every NYE split inside the 29 Dec–3 Jan gap; EW **18–21 Dec** (now bookable at min 3) and 18–20 Dec.
- **Price basis:** comps = Airbnb total ÷ nights, after offers, **cleaning included, taxes excluded**. Ours = our own Airbnb card in the same search (P05, SEG, EW; for EW also the tight box). Where the arrival night's minimum stay is longer than the stay, the stay is shown as **"not bookable"** and gets no percentile (no estimates for unbookable stays today). P11 is on Booking.com only and is compared at list: Smoobu × 1.15 + £149 ÷ n (Booking.com live NOT CHECKED: WAF, not attempted). P14 = Smoobu room. Prices from `data/snapshots/2026-12-11/prices.csv`. P05 13–16 Feb from PriceLabs `get_listing_prices` (user_price 454/425/418/415; last refreshed 10 Dec 18:40:19Z).
- **PriceLabs (read-only, 4 calls, strictly one per message, all 200):** `get_pms_reservations` 3588993 (SEG, stays 20 Dec–1 Feb), `get_listing_prices` reason=true SEG 31 Dec, `get_user_logs` (listing, 10–11 Dec, my 6 listings), `get_listing_prices` P05 13–16 Feb. No write tool, no sync, no Smoobu call.
- **Rows written:** `data/snapshots/2026-12-11/comps.csv` was absent. Under `flock .comps.csv.lock` I copied it forward from 2026-12-10 (100,672 data rows) and appended **2,179 rows** (→ 102,851 data rows, all 11 fields): 289 kept, 1,807 wider, 18 same-building peers, 65 `:ours` (incl. the SEG sold stay). Tag: `comp-central 2026-12-11`. No guest fields, no booking references; `adults=` is the search parameter only.

## Overnight: what moved, and why
- **Edits (`get_user_logs` 10–11 Dec):** Reyhan, **10 Dec 18:38:44–18:39:44Z**, four DSOs. These explain the daytime pushes of P06, EW13 and EW19:
  - **EW13** 15–23 Dec: min stay 3, no price change. **EW19** 13–19 Dec: min stay 3, no price change. **This is the "18–19 Dec min 4 → 3".**
  - **P06** 12–13 Dec +10%, and **P06 14–16 Dec +10% with min 2** (yesterday's file showed +15% on 14–16 Dec). Both are on nights inside the unconfirmed P06 reopening, so they go to Corentin as **confirm or revert**, not as proposals.
  - No edit on SEG, P05 or P11. **P05 was pushed 10 Dec 18:40:19Z with no logged edit**; cause NOT CHECKED.
- **SEG (reason, 31 Dec):** base 450 → seasonality −5% → £426 → demand +53% → £653 → **Occupancy Based Adjustment +10%** → £718 → the recognised +10% DSO → **£790** (`last_price` 620). Occupancy next 30 days went from 37% to 57% after the new booking, so the OBA flipped to a premium. Yesterday's OBA is not in today's payload: a back-calculation from 620 points to about −14% (estimate). The other dates in the brief:
  - **27 Dec 617 and 28 Dec 776 are booked nights** (Airbnb 26–29 Dec, made 29 Nov), so they have no revenue effect.
  - Open nights: 29 Dec 620 → 780, 30 Dec 592 → 754, 31 Dec 620 → 790, 1 Jan 495 → 659, 2 Jan 420 → 540.
  - **The live Airbnb card carries the new prices:** 29 Dec–2 Jan card £2,298 = 0.72 × £2,983 + £150.
- **P11:** 10 Jan 151 → **179** (30-day step, as forecast). **26 Dec 285 → 245 is a booked night** (26 Dec check-in, already booked on 10 Dec): no effect. Mid-December is flat (14–18 Dec 175/175/182/194/233, ±£2).
- **P05:** every open night −1% to −3% (13–14 Dec 447/448 → 439/436; 21 Dec 2,057 → 1,955; 29 Dec 2,470 → 2,442; Valentine's 434.75 → 428.00 avg). **20 Dec 640 → 603 is a booked night** (no effect).
- **EW13:** 26 Dec held at 258 (min 3). **The 15-day step did not land, as the brief says.** **EW19:** NYE 30 Dec–2 Jan 288/317/263/246 → 291/321/266/247 (+1%).

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (open and sold stays) | Rating ours vs kept median; review gap | Booked vs market, next 30 (PriceLabs) | Supported positioning |
|---|---|---|---|---|---|
| **SEG 3BR** (priority; reference, not mapped) | 11 (0–4) | **SOLD 3–24 Jan, Booking.com, £189.43/n all-in: P0 / −38% kept (£308, n 1), P8 / −42% wider (£325, n 13)**<br>**NYE open gap 29 Dec–3 Jan (card now carries the +25–33%):** 29 Dec–3 Jan card **£537.40** (was £425.60): **P0 / −33% wider** (£798, n 2); 29 Dec–2 Jan card **£574.50**: P0 / −30% (£818, n 2); 30 Dec–3 Jan card **£531.25** (was £420.50): P0 / −33% (£791, n 3); kept n 0. 3-night splits (29 Dec–1 Jan, 30 Dec–2 Jan, 31 Dec–3 Jan) are **not bookable** (min 4)<br>27–28 Dec (617/776): **booked**, no effect<br>13–16 card £285.33 P33 / −12% kept; 15–17 card £305.50 P25 / −13% kept; 18–21 card £334.00 P0 / −36% wider (n 5) | **0 reviews** vs 4.87 (34); −34 | **57% vs 44%** (was 37% vs 45%) | `quality_premium` 0. `recommend(0.57, 0.44, P0)` → **raise +10%** (lead +13 pts; yesterday fix-listing). **NYE: the new level is supported.** Every rated 3-bed returned is still dearer: £694 (4.67), £791 (5.0), £903 (4.75). The 3.14-rated £483 comp from yesterday is not returned today. **Supported: hold the rise and add up to +10%** (≈ £591 card on 29 Dec–3 Jan), which stays under the cheapest rated 3-bed (£694). Thin: n 2–3. **3–24 Jan sold at the bottom of the market** (−42% vs wider). |
| **P11 2BR** | 12 (4–8) | **14–19 Dec darts £250.37 (yesterday £249.45): P20 / −12% kept (£285, n 5), P47 / −5% wider (£263, n 30)**<br>14–16 £275.75 P40 / −8% kept, P51 / +2% wider; 15–17 £279.77 P20 / −10% kept, P52 / +1% wider; 17–19 £320.02 P17 / −10% kept, P42 / −2% wider<br>**26 Dec 285 → 245: booked** (26 Dec–2 Jan, booked before 10 Dec), no effect; 23–26 £310.33 P20 / −1% kept, P47 / −1% wider; 24–26 £334.97 P25 / −8% kept, P55 / +8% wider<br>**January: 10–12 Jan (10 Jan 151 → 179) £261.95: P29 / −4% kept (£272, n 7), P49 / 0% wider (£262, n 51)**; 10–13 Jan £233.28 P25 / −9% kept, P46 / −2% wider; 8–10 P62 / +8% kept, P62 / +7% wider; 9–11 P57 / +2% kept, P60 / +5% wider; 3–6 / 15–17 / 19–21 / 26–28 Jan P12–P38 / −5% to −16% kept, P39–P51 / −5% to +2% wider | Booking.com only: no comparable rating (kept median 4.66, 38.5 reviews) | **50% vs 43%** (was 53% vs 44%); next 60 25% vs 30% | `quality_premium` 0, so the supported position is **the comp median (0%)**. `recommend(0.50, 0.43, P20–P47)` → **raise +5%**. **Darts: the "−26% vs kept" of yesterday is now −12%. That change is composition only: the same five ids have a median of £285 on both days, and two dearer ids (£407, £336 yesterday) were not returned today.** At −5% vs wider and −12% vs kept, **+5% on 14–18 Dec is supported** (room avg ≈ £201, list ≈ £261, −1% vs wider). **10 Jan step to 179 lands exactly at the wider median (P49): supported, hold.** 24–26 Dec is above the wider median (+8%): hold. |
| **P05 4BR** | 6 (0–4) | **13–15 Dec card £432.50 (room 437.50, was 447.50): P50 / −0% kept (£434, n 4), P50 / −4% wider (£450, n 8)**<br>**20 Dec 640 → 603: booked**, no effect<br>**21–22 Dec single night card £1,691 (room £1,955, min 1): kept n 0; P100 / +131% wider (n 2: £481 rated 4.62, £982 rated 4.67)**<br>**29–30 Dec single night card £2,064 (room £2,442, min 1): no rated 4-bed returned (n 0)**<br>**Valentine's 13–17 Feb card £425.50 (room avg £428.00): P25 / −13% kept (£488, n 4), P22 / −9% wider (£466, n 9)**<br>4–7 Jan £385 P75 / +1% kept; 7–12 Jan £374 P75 / +4%; 10–12 Jan £462.50 P100 / +12% kept, P91 / +10% wider | **4.78 (41)** vs 4.50 (17); **+24** | **70% vs 47%** (next 60 60% vs 33%) | `quality_premium` **+0.112**; `recommend(0.70, 0.47, P25–P50, 0.112)` → raise +21.4%. Comp evidence caps it at **+11% vs median**. **13–15 Dec: card ≈ £483, room ≈ £489 vs £437.50** (the −2% overnight moved it away). **Valentine's: card ≈ £543, room ≈ £546 vs £428** (20th day at P25). **21 Dec single night: +131% vs a 2-comp wider median is not supported as a price**; the +11% level is ≈ £814 card (thin, n 2). **29 Dec: no comps (NOT CHECKED).** January 4–12: at or above +11% on 10–12 Jan; hold. |
| **EW 13 / 19** (reference, not mapped) | 12 (1–11) | **13, 26 Dec 258 (not stepped): 24–27 Dec card £221.67 (adults=2, tight box): P60 / +12% kept (£198, n 5), P31 / −18% wider (£270, n 32), +8% vs 1-bed (£205); 25–28 card £228.67: P67 / +14% kept (£201, n 3), P26 / −21% wider (£290, n 23), +6% vs 1-bed**; adults=4: £251.67 P40 / −5% kept, P31 / −9% wider; £258.67 P67 / +8%, P30 / −11%<br>**18–21 Dec, now bookable (min 4 → 3): 13 card £208.33 P0 / −43% kept (£364, n 3), P8 / −24% wider (£275, n 26), −14% vs 1-bed; 19 card £218.33 P0 / −40%, P12 / −21%, −10% vs 1-bed**; adults=4 13 £238.33 / 19 £248.33 P0 / −28% / −25% kept, P22 / P30 wider. 18–20 Dec (2n): not bookable (min 3)<br>**19 NYE 30 Dec–3 Jan card £240.00 (was £238.25): P0 / −41% kept (n 1: £405), P12 / −39% wider (£392, n 17), −41% vs 1-bed (£405, n 7)**; adults=4 £270 P0 / −38% kept, P6 / −35% wider; **31 Dec–4 Jan £220.00 (was £218.75): P0 / −33% kept (£327, n 2), P5 / −34% wider (£334, n 19), −30% vs 1-bed**; 30 Dec–2 Jan not bookable (min 4) | 0 reviews (both) vs 4.82 (35) | 13: 33%, 19: 37% vs 48% | `quality_premium` 0; `recommend(0.33 / 0.37, 0.48, P0–P67)` → **fix-listing, 0%** for both: no price cut. **13, 26 Dec: the cards sit at the 1-bed median (+6% to +8%) and −18% to −21% under the 1–2 bed median. Whether 26 Dec steps (to ≈ £227, est.) or not moves the 25–28 card by about −3%: neutral, hold.** **18–21 Dec: the min-stay change opens a Fri–Mon at P0 of kept and −21% to −24% wider: price not supported as low; hold, do not cut.** **19 NYE: still not supported.** It needs ≥ the wider median less a 10% new-listing allowance (≈ £353 card, +47%); at minimum go back to £259.50. |
| **P14 1BR** (numbers only) | 12 (3–7) | P100 on every kept stay | not on Airbnb; kept median 4.865 (22) | 0% vs 40% | **£565 = +83% to +143% vs kept median, +72% to +154% vs wider.** |
| P17 1BR | 7 (0–5) | n/a | kept median 4.69 (55) | n/a | Not in PriceLabs/Smoobu: reference set only (kept medians £182–£228). |
| P06 2BR | 12 (not searched) | not priced | 4.38 (13) | 73% vs 45% (PriceLabs) | **Reopening unconfirmed: not priced today (brief).** Reyhan's new 10 Dec DSOs (12–13 Dec +10%; 14–16 Dec +10%, min 2) and 26 Dec 508 (not stepped) go to Corentin as confirm or revert. |
| P08 2BR | not searched | – | – | handback | Moot (policy). |

## Scott Ellis Gardens 3-bed (PriceLabs 3588993; Airbnb 1823298025501355473; reference only, not mapped)

**The new stay (PriceLabs `get_pms_reservations` 3588993, 11 Dec; amounts and channel only)**
- **Booking.com, check-in Sun 3 Jan, check-out Sun 24 Jan 2027: 21 nights.** Booked **10 Dec 09:45Z**. Amounts:
  - total_cost **£3,978.00 = £189.43/night**
  - rental_revenue **£3,190.57 = £151.93/night** (= PriceLabs booked ADR)
  - commission **£596.80** (15.0% of the total)
  - cleaning field 0, so **whether cleaning is inside the total is NOT CHECKED**
- It matches the PriceLabs pickup (+21 nights) and the 3 → 4 Smoobu record count. The difference between total and rental (£787.43) is NOT CHECKED.
- **Against our price at booking:** PriceLabs prices on 10 Dec for 3–23 Jan sum to **£5,679 (£270.43/n)**.
  - Paid total = **0.700 ×** that.
  - Against Standard × 1.15 × weekly 0.85 (£5,551), it is **−28.3%**. Policy says stacked Booking.com promotions explain this: size only.
  - Whether the +15% markup and the derived weekly plan apply to SEG (not in id_map): NOT CHECKED.
- **The 20% Special offer and the hidden Airbnb layers do not apply.** This is a Booking.com stay, so it adds nothing to the hidden-Airbnb-layers total (a-airbnb-rules).
- **Against comps for the same 21 nights (Airbnb totals ÷ 21, after the comps' own weekly/monthly discounts, cleaning included):**
  - **kept P0 / −38%** (only 897028868119653426 returned, £308, rated 4.65 (23))
  - **wider P8 / −42%** (rated 3-beds ≤ 1 km, median £325, n 13)
  - Only one rated 3-bed was cheaper: £150, rated 4.39.
  - Weekly slices: 3–10 Jan wider £332 (n 12), 10–17 Jan £297 (n 20) / kept £324 (n 3), 17–24 Jan £326 (n 25) / kept £327 (n 4).
- For reference: our own Airbnb card for these dates at the 10 Dec prices would have been about **£202/n** (card model 0.72 × £5,679 + £150, **estimate**). That is also ≈ −38% wider. The low position was already in the list price, and the Booking.com promotions took it lower.

**Late December / NYE**
- **Open nights now: only the 29 Dec–3 Jan gap** (5 nights, between the 26–29 Dec Airbnb stay and the new 3 Jan check-in). The minimum is 4 on 29–31 Dec, so only 29 Dec–2/3 Jan and 30 Dec–3 Jan can be booked.
- **27 Dec (617) and 28 Dec (776) are booked:** the rises there change nothing.
- **Cards (checked 07:06:22–07:06:39Z):**

  | Stay | Card | Strikethrough | Per night | Yesterday |
  |---|---|---|---|---|
  | 29 Dec–3 Jan | £2,687 | £3,321 | £537.40 | £425.60 (+26%) |
  | 30 Dec–3 Jan | £2,125 | £2,619 | £531.25 | £420.50 (+26%) |
  | 29 Dec–2 Jan | £2,298 | £2,835 | £574.50 | – |
- **Rated 3-beds returned on these dates (wider, ≤ 1 km):** 1297224538939171267 £694–£747 (4.67), 1815298587621494687 £791–£903 (5.0), 1721776831027957904 £812 (4.78, 31 Dec–3 Jan only), 1283336868206417586 £903–£925 (4.75). No kept id returned (n 0).
- **Supported?** Yes. After the rise SEG is still P0 and −30% to −33% under the rated 3-bed median, and £150–£172/n under the cheapest rated 3-bed on each stay. Yesterday's floor ("≥ £483 card", the 3.14-rated comp) is passed, and that comp is not returned today. With occupancy now +13 pts over the market, `recommend` gives +10%: ≈ £591 card on 29 Dec–3 Jan, still under £694. Thin sample (n 2–3).

## P11 Camden (3064196; Booking.com only)

| Stay | Room avg 11 Dec (10 Dec) | List all-in 11 Dec (10 Dec) | Kept: pct / vs (median, n) | 10 Dec | Wider: pct / vs (median, n) | 10 Dec |
|---|---|---|---|---|---|---|
| **14–19 Dec, darts** | £191.80 (£191.00) | **£250.37** (£249.45) | **P20 / −12%** (£285, 5) | P14 / −26% (£336, 7) | **P47 / −5%** (£263, 30) | P33 / −11% |
| 14–16 Dec | £175.00 (£174.50) | £275.75 (£275.17) | P40 / −8% (£300, 5) | P30 / −12% | P51 / +2% (£270, 37) | P40 / −8% |
| 15–17 Dec | £178.50 (£178.00) | £279.77 (£279.20) | P20 / −10% (£312, 5) | P22 / −11% | P52 / +1% (£276, 44) | P41 / −9% |
| 17–19 Dec | £213.50 (£212.50) | £320.02 (£318.88) | P17 / −10% (£356, 6) | P17 / −22% | P42 / −2% (£328, 31) | P43 / −7% |
| 18–20 Dec (default Fri–Sun) | £241.50 | – | 19 Dec booked: excluded | – | – (kept £420, wider £405) | – |
| 23–26 Dec | £226.67 (£227.33) | £310.33 | P20 / −1% (£313, 5) | P25 / −1% | P47 / −1% (£312, 32) | P45 / −2% |
| 24–26 Dec | £226.50 (£227.00) | £334.97 | P25 / −8% (£365, 4) | P25 / −8% | P55 / +8% (£311, 29) | P52 / +5% |
| 26 Dec | 245 (285), **booked** | – | – | – | – | – |
| 3–6 Jan | £183.00 | £260.12 | P38 / −7% (£281, 8) | P29 / −8% | P51 / +2% (£256, 55) | P51 / 0% |
| 8–10 Jan | £201.00 | £305.65 | P62 / +8% (£284, 8) | P62 / +4% | P62 / +7% (£285, 39) | P56 / +6% |
| 9–11 Jan | £191.00 (£176.50) | £294.15 | P57 / +2% (£288, 7) | P38 / −3% | P60 / +5% (£280, 40) | P48 / −2% |
| **10–12 Jan (D+30; 10 Jan 151 → 179)** | £163.00 | **£261.95** | **P29 / −4%** (£272, 7) | new | **P49 / 0%** (£262, 51) | new |
| 10–13 Jan (meets min 3) | £159.67 | £233.28 | P25 / −9% (£257, 8) | new | P46 / −2% (£238, 78) | new |
| 15–17 / 19–21 / 26–28 Jan | £178.50 / £162.50 / £164.00 | £279.77 / £261.38 / £263.10 | P33 −5% / P12 −9% / P25 −16% | | P39 −5% / P50 0% / P51 0% | |

- **Darts, same-id check:** 1542815721953379556 £442 → £435, 1159915905276842600 £340, 1675590787835266115 £276, 1480693526878012391 £285, 1263490105174331990 £185 → £181. The median of these five is £285 on both days. 1543632408013225027 (£407) and 1542960049319560709 (£336) were not returned today. The kept gap narrowed for that reason, not because of our price.
- **Booking.com live price: NOT CHECKED** (WAF; not attempted). The comparison is at list.

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)

| Stay | Room 11 Dec (10 Dec); min | Airbnb card all-in/n | Kept median (n); pct / vs | Wider (n); pct / vs | +11.2% supported: card; room |
|---|---|---|---|---|---|
| **13–15 Dec** | 439/436 = **£437.50** (£447.50); min 2 | **£432.50** (£440.00) | £434 (4); **P50 / −0%** | £450 (8); P50 / −4% | **£483; ≈ £489** |
| 20 Dec | 603 (640), **booked** | – | – | – | no effect |
| **21–22 Dec (1n)** | **£1,955** (£2,057); min 1 | **£1,691** (£1,769) | – (0) | £732 (2: £481 rated 4.62, £982 rated 4.67); **P100 / +131%** | ≈ £814 (thin) |
| **29–30 Dec (1n)** | **£2,442** (£2,470); min 1 | **£2,064** (£2,085) | – (0) | n = 0 | NOT CHECKED |
| 4–7 Jan | £418.00; min 3 | £385.00 | £381 (4); P75 / +1% | £379 (11); P64 / +2% | hold |
| 7–12 Jan | £413.40; min 2–3 | £374.00 | £358 (4); P75 / +4% | £354 (11); P64 / +6% | hold |
| 10–12 Jan (D+30) | £405.50; min 2 | £462.50 | £414 (4); P100 / +12% | £419 (11); P91 / +10% | at the level: hold |
| **13–17 Feb, Valentine's** | user_price 454/425/418/415 = **£428.00** (£434.75); min 4 | **£425.50** (£430.25) | £488 (4); **P25 / −13%** | £466 (9); P22 / −9% | **£543; ≈ £546** |

- 21 and 29 Dec are still single-night gaps between bookings. On 21 Dec the £1,691 card is 1.7× the dearer 1-night 4-bed (£982) and 3.5× the cheaper one (£481). Read these prices as gap-blockers, not as prices that will sell.

## Eagle Wharf, N1 7EH (PriceLabs/Smoobu 3593000 "13", 3593001 "19"; 1 bed, sleeps 6; reference only, NOT in id_map)
- **13, 26 Dec 258 (not stepped):** 26 Dec sits in the only 3-night-plus open stays (24–27, 25–28); 28 Dec min 6 and 29 Dec on are booked.
  - Cards (adults=2, tight box): 24–27 £665 (£221.67/n), 25–28 £686 (£228.67/n). Both are above the kept and 1-bed medians (+6% to +14%) but −18% to −21% under the 1–2 bed median.
  - A step to the forecast ≈ £227 (estimate) would take the 25–28 card to ≈ £221/n (−3%; card model, estimate). **Either way the position is neutral: hold.**
- **18–19 Dec min 4 → 3 = Reyhan's DSO of 10 Dec 18:39Z** (EW13 15–23 Dec min 3; EW19 13–19 Dec min 3; prices unchanged).
  - Fri 18–Mon 21 Dec is now bookable and both cards show (tight box): 13 £625 (£208.33/n, strike £744), 19 £655 (£218.33/n, strike £781). Both are P0 of kept and P8–P12 / −21% to −24% wider.
  - Fri–Sun 18–20 Dec is still not bookable (min 3).
- **19 NYE:** 30 Dec–3 Jan card £960 (strike £1,163) = 0.72 × £1,125 + £150; 31 Dec–4 Jan £880 (strike £1,062).
  - **P0 of kept and P5–P12 / −34% to −39% wider, −30% to −41% vs 1-bed.**
  - Same-pin peer 1749995046222715731 is still on 30 Dec–2 Jan at £1,000/n.
  - The comps moved −1% to −2% overnight; our +1% does not close the gap.
- 3–6 Jan: 13 £184.33, 19 £177.00 (P0 kept, −23% / −26% wider). 10–13 Jan both £174.00 (P43 / −31% kept, P23 / −12% wider, +1% vs 1-bed).
- Both cards still show a strikethrough, and the hidden-layer model (0.72 × PriceLabs + £150) still reproduces them to the pound.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-11 07:06:18–07:12:42Z. Nightly = total ÷ nights, after offers, cleaning included, taxes excluded. Rating (reviews), bedrooms and sleeps are from each listing page (11 Dec 07:07–07:13Z). (±%) = change vs 10 Dec for the same stay and id. "n/a" = not returned. Every priced row is in `data/snapshots/2026-12-11/comps.csv` (tag `comp-central 2026-12-11`).

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 11 Dec | Mon 14 Dec–Wed 16 Dec (2n) | Mon 14 Dec–Sat 19 Dec (5n) | Tue 15 Dec–Thu 17 Dec (2n) | Thu 17 Dec–Sat 19 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Fri 8 Jan–Sun 10 Jan (2n) | Sat 9 Jan–Mon 11 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Sun 10 Jan–Wed 13 Jan (3n) | Fri 15 Jan–Sun 17 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Tue 26 Jan–Thu 28 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | n/a (was £460) | £435 (-2%) | n/a (was £459) | £524 | £560 | n/a | n/a | £273 | £296 | £296 | n/a | £272 | £296 | £296 | £296 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (184) | £312 | n/a | £312 | n/a | n/a | n/a | n/a | £288 | £262 | n/a (was £262) | n/a | n/a | n/a (was £262) | £262 | £262 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.5 (12) | n/a (was £425) | n/a (was £407) | n/a (was £424) | £327 (-33%) | £416 | n/a | n/a | £238 (-22%) | £262 (-7%) | £262 (-7%) | £262 | £238 | n/a (was £284) | £284 | n/a (was £284) | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | £338 | £340 | £338 | £438 | £438 | £367 | £388 | £317 | £338 | £288 | £288 | £267 | £362 | £438 | £438 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | n/a (was £372) | n/a (was £336) | n/a (was £378) | n/a (was £384) | £384 | n/a | n/a | £247 | £272 | £272 | £272 | £247 | £272 | £272 | £333 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.71 (14) | £300 | £276 | £300 | £375 | £420 | £475 | £532 (-4%) | £403 (-3%) | £360 | £360 | £360 | £330 | n/a (was £360) | n/a (was £360) | £360 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | n/a (was £312) | £285 | £312 | £338 | n/a | £312 | £342 | £342 | £362 | £362 | £362 | £342 | £362 | £362 | £362 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.39 (67) | n/a (was £192) | £181 (-2%) | n/a (was £192) | £192 | n/a | £307 | £311 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | £200 | n/a | £200 | n/a | n/a | n/a | n/a | n/a | £220 | £200 | n/a | n/a | £220 | n/a (was £180) | n/a (was £180) | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £122 | £114 | n/a | n/a | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.58 (43) | £217 (-7%) | n/a | n/a | n/a | n/a | £313 (-1%) | n/a | £188 (-4%) | n/a | n/a | £195 | £178 | n/a | £178 (-3%) | £181 (-2%) | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £290) | n/a | n/a | n/a | £290 | £290 | £290 | lift, parking listed |
| **Kept median (n)** | | | | £300 (5) | £285 (5) | £312 (5) | £356 (6) | £420 (5) | £313 (5) | £365 (4) | £281 (8) | £284 (8) | £288 (7) | £272 (7) | £257 (8) | £293 (6) | £287 (8) | £315 (8) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £270 (37) | £263 (30) | £276 (44) | £328 (31) | £405 (18) | £312 (32) | £311 (29) | £256 (55) | £285 (39) | £280 (40) | £262 (51) | £238 (78) | £295 (41) | £261 (46) | £262 (53) | |
| **P11: room/night (status, min)** | | | | £175 Open, min 3 | £192 Open, min 2/3 | £178 Open, min 3 | £214 Open, min 2 | £242 Booked/Open, min 2/4 | £227 Open, min 2/3 | £226 Open, min 2 | £183 Open, min 3 | £201 Open, min 3 | £191 Open, min 3 | £163 Open, min 3 | £160 Open, min 3 | £178 Open, min 3 | £162 Open, min 3 | £164 Open, min 3 | PriceLabs/Smoobu prices.csv 11 Dec |
| **P11: comparable** | | | | £276 | £250 | £280 | £320 | not open (Booked/Open) | £310 | £335 | £260 | £306 | £294 | £262 | £233 | £280 | £261 | £263 | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P11: pct / vs kept | | | | P40 / -8% | P20 / -12% | P20 / -10% | P17 / -10% | – | P20 / -1% | P25 / -8% | P38 / -7% | P62 / +8% | P57 / +2% | P29 / -4% | P25 / -9% | P33 / -5% | P12 / -9% | P25 / -16% | |
| P11: pct / vs wider | | | | P51 / +2% | P47 / -5% | P52 / +1% | P42 / -2% | – | P47 / -1% | P55 / +8% | P51 / +2% | P62 / +7% | P60 / +5% | P49 / -0% | P46 / -2% | P39 / -5% | P50 / +0% | P51 / +0% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 11 Dec | Sun 13 Dec–Tue 15 Dec (2n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Mon 21 Dec–Tue 22 Dec (1n) | Tue 29 Dec–Wed 30 Dec (1n) | Mon 4 Jan–Thu 7 Jan (3n) | Thu 7 Jan–Tue 12 Jan (5n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Sat 13 Feb–Wed 17 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.15 (13) | £469 | n/a | n/a | n/a | n/a | £379 | £347 | £419 | £419 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | n/a | n/a | £369 | £337 | £409 | £409 | £467 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | £720 (+18%) | n/a | n/a | n/a | n/a | £755 | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | £400 | £400 | £414 | n/a | n/a | £383 | £370 | £400 | £400 | £386 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.91 (34) | £390 | n/a | n/a | n/a | n/a | n/a | £596 | n/a | n/a | £742 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £454 | £508 (-1%) | added 18 Nov |
| **Kept median (n)** | | | | £434 (4) | £400 (1) | £414 (1) | – (0) | – (0) | £381 (4) | £358 (4) | £409 (3) | £414 (4) | £488 (4) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £450 (8) | £415 (4) | £684 (2) | £732 (2) | – (0) | £379 (11) | £354 (11) | £419 (9) | £419 (11) | £466 (9) | |
| **P05: room/night (status, min)** | | | | £438 Open, min 2 | £532 Booked, min 3 | £591 Booked, min 3 | £1,955 Open, min 1 | £2,442 Open, min 1 | £418 Open, min 3 | £413 Open, min 2/3 | £424 Open, min 3 | £406 Open, min 2 | £428 Open, min 4 | PriceLabs/Smoobu prices.csv 11 Dec |
| **P05: comparable** | | | | £432 obs | not open (Booked) | not open (Booked) | £1,691 obs | £2,064 obs | £385 obs | £374 obs | not bookable (min 3 on arrival) | £462 obs | £426 obs | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P05: pct / vs kept | | | | P50 / -0% | – | – | n = 0 | n = 0 | P75 / +1% | P75 / +4% | – | P100 / +12% | P25 / -13% | |
| P05: pct / vs wider | | | | P50 / -4% | – | – | P100 / +131% | n = 0 | P64 / +2% | P64 / +6% | – | P91 / +10% | P22 / -9% | |

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 11 Dec | Sun 13 Dec–Wed 16 Dec (3n) | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Tue 29 Dec–Fri 1 Jan (3n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sat 2 Jan (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Sun 3 Jan–Sun 10 Jan (7n) | Sun 3 Jan–Sun 24 Jan (21n) | Sun 10 Jan–Sun 17 Jan (7n) | Sun 17 Jan–Sun 24 Jan (7n) | Sun 24 Jan–Wed 27 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.87 (46) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | £325 | £355 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £215 | n/a | £269 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (316) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £324 | n/a | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.91 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £321 | n/a | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (381) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.81 (26) | £482 (-4%) | £516 (-4%) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | £344 (-2%) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £331 | £308 | n/a | £326 | £364 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.7 (61) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £329 | £367 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £388 | £388 | n/a | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (91) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.95 (20) | £270 (-3%) | £279 (-4%) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £325 (3) | £350 (4) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £331 (1) | £308 (1) | £324 (3) | £327 (4) | £364 (3) | |
| Wider: same bedrooms, rated, ≤1.0 km (n) | | | | £330 (8) | £350 (12) | £522 (1) | £518 (5) | £836 (2) | £818 (2) | £798 (2) | £903 (3) | £791 (3) | £808 (4) | £332 (12) | £325 (13) | £297 (20) | £326 (25) | £272 (20) | |
| **SEG: room/night (status, min)** | | | | £327 Open, min 2/3 | £320 Open, min 2 | £404 Open, min 2/3 | £394 Open, min 2/3 | £775 Open, min 4 | £746 Open, min 3/4 | £705 Open, min 3/4 | £734 Open, min 3/4 | £686 Open, min 3/4 | £663 Open, min 3/4 | £358 Booked, min 3/4 | £356 Booked, min 3/4 | £352 Booked, min 3/4 | £358 Booked, min 3/4 | £323 Open, min 3/4 | PriceLabs/Smoobu prices.csv 11 Dec |
| **SEG: comparable** | | | | £285 obs | £306 obs | not bookable (min 3 on arrival) | £334 obs | not bookable (min 4 on arrival) | £574 obs | £537 obs | not bookable (min 4 on arrival) | £531 obs | not bookable (min 4 on arrival) | not open (Booked) | £189 SOLD | not open (Booked) | not open (Booked) | not bookable (min 4 on arrival) | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| SEG: pct / vs kept | | | | P33 / -12% | P25 / -13% | – | n = 0 | – | n = 0 | n = 0 | – | n = 0 | – | – | P0 / -38% | – | – | – | |
| SEG: pct / vs wider | | | | P38 / -14% | P33 / -13% | – | P0 / -36% | – | P0 / -30% | P0 / -33% | – | P0 / -33% | – | – | P8 / -42% | – | – | – | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 11 Dec | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.39 (31) | n/a (was £202) | n/a | n/a | £178 | £178 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a (was £258) | £352 | n/a | £302 | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (20) | n/a | n/a | £334 | £334 | £334 | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | £302 | n/a | £328 | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | £232 | n/a | n/a (was £302) | £328 | n/a | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | £290 | £290 | n/a | n/a (was £334) | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.71 (28) | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | £308 | £308 | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (22) | n/a | n/a | £248 (-1%) | n/a (was £236) | £235 | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 5 (22) | £183 | £208 | n/a (was £350) | £225 | £200 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (17) | n/a | n/a | n/a | n/a (was £259) | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.81 (16) | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £232 (3) | £296 (4) | £308 (3) | £308 (7) | £256 (6) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £233 (21) | £298 (20) | £328 (14) | £244 (26) | £222 (29) | |
| **P14: room/night (status, min)** | | | | £565 Open, min 3 | £565 Open, min 4 | £565 Open, min 4 | £565 Open, min 4 | £565 Open, min 3/4 | PriceLabs/Smoobu prices.csv 11 Dec |
| **P14: comparable** | | | | £565 | £565 | £565 | £565 | £565 | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| P14: pct / vs kept | | | | P100 / +143% | P100 / +91% | P100 / +83% | P100 / +83% | P100 / +120% | |
| P14: pct / vs wider | | | | P100 / +142% | P100 / +90% | P100 / +72% | P100 / +132% | P100 / +154% | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 11 Dec | Tue 15 Dec–Thu 17 Dec (2n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Sun 10 Jan–Tue 12 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.5 (18) | n/a (was £150) | £160 | £206 | £156 | £156 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (55) | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | n/a (was £210) | £206 | £248 (-3%) | £194 | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.88 (94) | n/a | n/a | n/a | n/a (was £232) | £222 | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.69 (68) | n/a | n/a | n/a | n/a | £166 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.44 (174) | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.71 (31) | n/a | £182 | £228 | £228 | £228 | none listed |
| **Kept median (n)** | | | | – (0) | £182 (3) | £228 (3) | £194 (3) | £194 (5) | |
| Wider: same bedrooms, rated, ≤1.25 km (n) | | | | £158 (3) | £182 (3) | £280 (11) | £204 (13) | £167 (15) | |

### EW adults=2

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 11 Dec | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Sun 20 Dec–Wed 23 Dec (3n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Mon 28 Dec (3n) | Wed 30 Dec–Sat 2 Jan (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Mon 4 Jan (4n) | Sun 3 Jan–Wed 6 Jan (3n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Wed 13 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.91 (47) | £339 (-4%) | n/a | £364 (-3%) | n/a | £352 (-3%) | £351 | £362 | n/a (was £392) | £443 (-1%) | £405 (-1%) | £352 (-2%) | £257 (-2%) | £254 (-4%) | n/a | £258 (-3%) | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £252 | n/a | £252 | n/a (was £252) | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | £140 | n/a | n/a | n/a | £146 | n/a (was £165) | £180 (-5%) | £200 (-4%) | n/a | n/a | n/a | n/a | £138 | £129 | n/a (was £139) | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | £166 | £175 | n/a | n/a | n/a | n/a | n/a | £198 | £165 | £176 (-6%) | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | n/a | £254 | £231 (-2%) | n/a (was £215) | n/a (was £207) | n/a (was £198) | £198 (-4%) | £201 | n/a | n/a | n/a | n/a | £169 (-11%) | n/a | £211 (+1%) | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.58 (72) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £270 | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | £184 (-6%) | n/a | n/a | n/a | n/a | n/a | n/a (was £284) | £289 (-7%) | n/a | n/a | n/a | n/a | n/a | £168 | £177 (-5%) | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £276) | n/a | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (40) | n/a | n/a | n/a | n/a | n/a | £400 (-2%) | £428 (-3%) | n/a | n/a | n/a | n/a (was £534) | £295 | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.63 (32) | £370 | £394 | £370 | £365 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £300 | £300 | £300 | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £259 | £259 | n/a (was £259) | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £375) | n/a (was £375) | £375 | £375 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | £230 | n/a | n/a | n/a | n/a | n/a | n/a (was £231) | £190 (-18%) | £190 | n/a (was £231) | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | n/a | £176 | £216 | n/a | n/a (was £216) | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (2) | n/a | n/a | n/a | n/a | n/a | £226 (+11%) | n/a | n/a | n/a | n/a | n/a | n/a (was £193) | £193 | £193 | n/a (was £193) | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £262 (4) | £324 (2) | £364 (3) | £365 (1) | £249 (2) | £351 (3) | £198 (5) | £201 (3) | £443 (1) | £405 (1) | £327 (2) | £270 (5) | £226 (6) | £252 (7) | £211 (5) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | £235 (53) | £285 (19) | £275 (26) | £270 (24) | £272 (26) | £260 (47) | £270 (32) | £290 (23) | £432 (20) | £392 (17) | £334 (19) | £240 (49) | £222 (60) | £198 (56) | £215 (55) | |
| Wider 1-bed only (n) | | | | £200 (15) | £254 (5) | £242 (8) | £231 (5) | £235 (11) | £208 (22) | £205 (13) | £216 (8) | £422 (9) | £405 (7) | £317 (6) | £225 (19) | £189 (20) | £172 (14) | £211 (15) | |
| **EW13: room/night (status, min)** | | | | £199 Open, min 3 | £230 Open, min 3 | £220 Open, min 3 | £213 Open, min 3 | £195 Open, min 3 | £219 Open, min 3 | £238 Open, min 3 | £248 Open, min 2/3 | £290 Booked, min 4 | £282 Booked, min 4 | £256 Booked/Open, min 3/4 | £186 Open, min 3 | £182 Open, min 3/4 | £172 Open, min 3 | £184 Open, min 3/4 | PriceLabs/Smoobu prices.csv 11 Dec |
| **EW13: comparable** | | | | £193 obs | not bookable (min 3 on arrival) | £208 obs | £191 obs | £190 obs | £208 obs | £222 obs | £229 obs | not open (Booked) | not open (Booked) | not open (Booked/Open) | £184 obs | not bookable (min 4 on arrival) | £174 obs | not bookable (min 4 on arrival) | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW13: pct / vs kept | | | | P50 / -26% | – | P0 / -43% | P0 / -48% | P50 / -24% | P33 / -41% | P60 / +12% | P67 / +14% | – | – | – | P0 / -32% | – | P43 / -31% | – | |
| EW13: pct / vs wider | | | | P21 / -18%; 1-bed -3% | – | P8 / -24%; 1-bed -14% | P4 / -29%; 1-bed -17% | P15 / -30%; 1-bed -19% | P26 / -20%; 1-bed -0% | P31 / -18%; 1-bed +8% | P26 / -21%; 1-bed +6% | – | – | – | P22 / -23%; 1-bed -18% | – | P23 / -12%; 1-bed +1% | – | |
| **EW19: room/night (status, min)** | | | | £211 Open, min 3 | £245 Open, min 3 | £234 Open, min 3 | £226 Open, min 2/3 | £207 Booked/Open, min 2/3 | £225 Booked, min 3/4 | £228 Booked, min 3/4 | £229 Booked, min 4/7 | £293 Open, min 4 | £281 Open, min 4 | £253 Open, min 3/4 | £176 Open, min 3 | £175 Open, min 3/4 | £172 Open, min 3 | £184 Open, min 3/4 | PriceLabs/Smoobu prices.csv 11 Dec |
| **EW19: comparable** | | | | £202 obs | not bookable (min 3 on arrival) | £218 obs | £201 obs | not open (Booked/Open) | not open (Booked) | not open (Booked) | not open (Booked) | not bookable (min 4 on arrival) | £240 obs | £220 obs | £177 obs | not bookable (min 4 on arrival) | £174 obs | not bookable (min 4 on arrival) | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW19: pct / vs kept | | | | P50 / -23% | – | P0 / -40% | P0 / -45% | – | – | – | – | – | P0 / -41% | P0 / -33% | P0 / -34% | – | P43 / -31% | – | |
| EW19: pct / vs wider | | | | P26 / -14%; 1-bed +1% | – | P12 / -21%; 1-bed -10% | P8 / -26%; 1-bed -13% | – | – | – | – | – | P12 / -39%; 1-bed -41% | P5 / -34%; 1-bed -30% | P16 / -26%; 1-bed -21% | – | P23 / -12%; 1-bed +1% | – | |

### EW adults=4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 11 Dec | Tue 15 Dec–Fri 18 Dec (3n) | Fri 18 Dec–Sun 20 Dec (2n) | Fri 18 Dec–Mon 21 Dec (3n) | Fri 18 Dec–Tue 22 Dec (4n) | Sun 20 Dec–Wed 23 Dec (3n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Mon 28 Dec (3n) | Wed 30 Dec–Sat 2 Jan (3n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Mon 4 Jan (4n) | Sun 3 Jan–Wed 6 Jan (3n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Wed 13 Jan (3n) | Fri 15 Jan–Mon 18 Jan (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.91 (47) | n/a | n/a | £394 (-3%) | £372 (-3%) | £382 (-4%) | £381 (-4%) | £392 (-4%) | n/a (was £424) | £473 (-1%) | £435 (-1%) | £382 (-2%) | £287 (-3%) | £284 | £281 | £288 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £302 | £302 | £302 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | £140 | n/a | n/a | n/a | £146 | £156 (-5%) | n/a (was £189) | £200 (-4%) | n/a | n/a | n/a | n/a | n/a (was £138) | n/a | £139 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | £166 | £175 | n/a | n/a | n/a | n/a | n/a | £198 | £165 | £176 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | n/a | £294 | £271 (-1%) | n/a (was £255) | £253 | n/a (was £238) | £238 (-3%) | £241 (-5%) | n/a | n/a | n/a | n/a | £209 (-9%) | £223 | £251 (+1%) | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.58 (72) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £302 | £270 | £270 | £270 | £270 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | £184 (-6%) | n/a | n/a | n/a | n/a | £253 (-5%) | £265 (-7%) | £289 (-7%) | n/a | n/a | n/a | n/a | n/a | £168 | £177 (-5%) | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £276 | £276 | £276 | £276 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (40) | n/a | n/a | n/a | n/a | n/a | n/a (was £428) | £448 (-3%) | n/a | n/a | n/a | n/a | £315 | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.63 (32) | £370 | £394 | n/a (was £370) | £365 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £300 | n/a (was £300) | £300 | £300 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (was £259) | £259 | £259 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (185) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £452 (+4%) | £435 | £435 | £435 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | £230 (-12%) | n/a | n/a | n/a | n/a | n/a | n/a | £190 (-18%) | n/a | n/a (was £231) | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | n/a | £176 | £216 | £176 | £216 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (2) | n/a | n/a | n/a | n/a | n/a | £226 (+11%) | n/a | n/a | n/a | n/a | n/a | n/a (was £193) | £193 | n/a | n/a (was £193) | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £184 (3) | £344 (2) | £332 (2) | £368 (2) | £253 (3) | £210 (4) | £265 (5) | £241 (3) | £473 (1) | £435 (1) | £342 (2) | £300 (7) | £276 (7) | £273 (10) | £270 (11) | |
| Wider: 1–2 bed, rated, ≤1.0 km (n) | | | | £234 (44) | £317 (20) | £289 (23) | £312 (22) | £281 (24) | £253 (53) | £277 (35) | £290 (23) | £490 (17) | £418 (17) | £382 (21) | £258 (70) | £247 (69) | £229 (81) | £250 (82) | |
| Wider 1-bed only (n) | | | | £215 (15) | £268 (5) | £271 (7) | £315 (4) | £259 (8) | £228 (24) | £258 (14) | £238 (8) | £473 (7) | £408 (7) | £382 (7) | £225 (19) | £208 (20) | £223 (23) | £235 (23) | |
| **EW13: room/night (status, min)** | | | | £199 Open, min 3 | £230 Open, min 3 | £220 Open, min 3 | £213 Open, min 3 | £195 Open, min 3 | £219 Open, min 3 | £238 Open, min 3 | £248 Open, min 2/3 | £290 Booked, min 4 | £282 Booked, min 4 | £256 Booked/Open, min 3/4 | £186 Open, min 3 | £182 Open, min 3/4 | £172 Open, min 3 | £184 Open, min 3/4 | PriceLabs/Smoobu prices.csv 11 Dec |
| **EW13: comparable** | | | | £223 obs | not bookable (min 3 on arrival) | £238 obs | £221 obs | £190 est. | £238 obs | £252 obs | £259 obs | not open (Booked) | not open (Booked) | not open (Booked/Open) | £214 obs | not bookable (min 4 on arrival) | £204 obs | not bookable (min 4 on arrival) | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW13: pct / vs kept | | | | P67 / +21% | – | P0 / -28% | P0 / -40% | P33 / -25% | P50 / +13% | P40 / -5% | P67 / +8% | – | – | – | P0 / -28% | – | P20 / -25% | – | |
| EW13: pct / vs wider | | | | P43 / -5%; 1-bed +4% | – | P22 / -17%; 1-bed -12% | P9 / -29%; 1-bed -30% | P4 / -32%; 1-bed -27% | P40 / -6%; 1-bed +4% | P31 / -9%; 1-bed -2% | P30 / -11%; 1-bed +9% | – | – | – | P30 / -17%; 1-bed -5% | – | P38 / -11%; 1-bed -8% | – | |
| **EW19: room/night (status, min)** | | | | £211 Open, min 3 | £245 Open, min 3 | £234 Open, min 3 | £226 Open, min 2/3 | £207 Booked/Open, min 2/3 | £225 Booked, min 3/4 | £228 Booked, min 3/4 | £229 Booked, min 4/7 | £293 Open, min 4 | £281 Open, min 4 | £253 Open, min 3/4 | £176 Open, min 3 | £175 Open, min 3/4 | £172 Open, min 3 | £184 Open, min 3/4 | PriceLabs/Smoobu prices.csv 11 Dec |
| **EW19: comparable** | | | | £232 obs | not bookable (min 3 on arrival) | £248 obs | £231 obs | not open (Booked/Open) | not open (Booked) | not open (Booked) | not open (Booked) | not bookable (min 4 on arrival) | £270 obs | £250 obs | £207 obs | not bookable (min 4 on arrival) | £204 obs | not bookable (min 4 on arrival) | obs = own Airbnb card all-in; est. = card model; P11 = Smoobu ×1.15 + £149/n; P14 = Smoobu room |
| EW19: pct / vs kept | | | | P67 / +26% | – | P0 / -25% | P0 / -37% | – | – | – | – | – | P0 / -38% | P0 / -27% | P0 / -31% | – | P20 / -25% | – | |
| EW19: pct / vs wider | | | | P48 / -1%; 1-bed +8% | – | P30 / -14%; 1-bed -8% | P14 / -26%; 1-bed -27% | – | – | – | – | – | P6 / -35%; 1-bed -34% | P5 / -34%; 1-bed -34% | P29 / -20%; 1-bed -8% | – | P38 / -11%; 1-bed -8% | – | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (AWS WAF; not attempted). P11 is compared at list (Smoobu × 1.15 per policy) + £149 ÷ n.
- **SEG sold stay:** for the £787.43 gap between total_cost and rental_revenue, it is NOT CHECKED whether it holds cleaning, VAT, city tax or Booking.com payment charges. For the −28.3% vs Standard × weekly, these are NOT CHECKED: which Booking.com promotions applied, and whether the +15% markup and derived plans exist on SEG.
- **SEG:** kept n 0 on every NYE stay and 18–21 Dec (wider n 1–5), and kept n 1 on 3–24 Jan. The OBA value of 10 Dec is a back-calculation (estimate).
- **Not priced: P06** (reopening unconfirmed, per brief). P06 comp ids were page-checked only (HTTP 200).
- **P05 29–30 Dec:** no rated 4-bed returned (n 0). **21–22 Dec:** wider n 2, kept n 0. P05's 10 Dec 18:40Z push without a logged edit: cause NOT CHECKED.
- **Sold-stay percentile (SEG 3–24 Jan) uses comps still bookable on 11 Dec** (survivors), so it is an upper bound on the gap.
- **Estimates:** SEG own-card for 3–24 Jan at 10 Dec prices; the EW13 26 Dec step effect. Stays not bookable under the arrival minimum are shown as "not bookable", with no estimate.
- **Comp calendars NOT CHECKED** for 8 kept ids not returned today (SEG 3, P14 3, P17 2). Their pages return HTTP 200, so they are kept. P17's 975294297333089697 has not been returned for 29 days.
- **EW identity** (13 = 1830618525454456201, 19 = 1831296715867275872) rests on elimination and the card-model match, not the host dashboard. EW Booking.com listings: NOT CHECKED.
- Whether Airbnb comp prices include VAT: NOT CHECKED. `market.csv` belongs to the market agent; nothing written to it.
