# Competitor positioning: CENTRAL/NORTH (D = 2026-12-20, Sunday)

**Method**
- **Policy read first** (`data/policy.json`). Not raised: the P06 intentional block (numbers only), the P14 special setup (numbers only), the P08 handback (not searched), the Booking.com Visibility Booster, stacked Booking.com promotions, the 15%/20% stay discounts, the Booking.com +15% markup, the derived rate plans and the P11 darts override.
- **Comp ids are the same as on 16–19 Dec. None were replaced.** All 75 kept comps and peers plus our 5 own Airbnb pages returned HTTP 200 (20 Dec 07:03–07:05Z), so none are inactive. Only one rating changed: P17 836419796998711919 went 4.42 (19) → 4.45 (20). **Ours are unchanged:** P05 4.74 (42) and P06 4.36 (14); SEG, EW13 and EW19 still show "New" (0 reviews).
- **Searches:** 93 public Airbnb map searches (airbnb.co.uk), with the same centres, radii and filters as 16–19 Dec. All returned with no errors and no bot challenge. **Checked 2026-12-20 06:58:13–07:02:55Z.**
- **Stays (the same dates for comps and for us):**
  - Default stays: Fri–Sun **25–27 Dec**, midweek **Tue 22–Thu 24 Dec**, and D+30 **Tue 19–Thu 21 Jan** (new). Mon 18–Wed 20 Jan is kept for the day-over-day comparison.
  - Per-brief stays: NYE (SEG), Christmas (P11, EW), the open January nights (P05, P11).
  - **January weekends (new):** P11 8–11 / 15–18 / 22–25 Jan and 29 Jan–1 Feb; P05 22–25 Jan; SEG 29 Jan–2 Feb.
  - EW: 20–22 / 21–23 Dec, 12–16 Feb (new).
  - Dropped: 19–21 Dec (past) and the P06 January stays (blocked; numbers only).
- **Price basis:**
  - Comps: nightly = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**.
  - Ours (obs): our own Airbnb card in the same search; (est.) = card model when our card is not returned.
  - P11 (Booking.com only): Smoobu × 1.15 + £149 ÷ n ("list"). Booking.com live is NOT CHECKED.
  - P14: Smoobu room price.
  - "Kept" = the fixed comp ids. "Wider" = same bedrooms, ≥10 reviews, inside the radius. For SEG, "band" = every 3-bed ≤1.0 km, including unrated listings.
- **Prices for 20 Dec are not in today's `prices.csv` (it starts 21 Dec).** For SEG I use `get_listing_prices` (20 Dec £283, open, min 2). EW 20 Dec rooms are unknown, so the EW 20–22 Dec stays use the observed cards only.
- **PriceLabs calls (read-only, 3):**
  - `get_user_logs` (listing, 19–20 Dec, my 7 listings).
  - `get_listing_prices`: SEG 20–21 Dec, and EW13 3 Jan (`reason`).
  - **Rule slip: those two `get_listing_prices` calls went out in ONE message (parallel).** Both are read-only; I report it as a slip, as was done for comp-east on 19 Dec. No write tool, no sync, no Smoobu call.
- **Rows written:** **2,096 rows** appended to `data/snapshots/2026-12-20/comps.csv` under `flock .comps.csv.lock` (1,613 → 3,709 data rows; 11 fields each, 0 bad widths). They are tagged `comp-central 2026-12-20`; the stay, adults, set, distance, cleaning flag and check time are in `source`. The file holds no guest data and no booking references.
- **PriceLabs market percentiles (`market.csv`, 20 Dec, labelled, list rooms before channel layers)** are used as a cross-check only:
  - P11 2BR P25/P50 £236/£293; our open January rooms are £140–£199, all under P25.
  - P05 4BR P25 £450; our January rooms are £364–£446.
  - SEG 3BR P75 £486; our NYE rooms are £543–£746.
  - EW 1BR P50/P75 £174/£211; EW13 Christmas rooms are £180–£217.

## Overnight: what moved, and why
**Logged edits (`get_user_logs` 19 Dec 00:00Z → 20 Dec): 4, all by Reyhan, 19 Dec 21:06:30–21:09:18Z (web), from two different IP addresses on one login.** That is the **seventh day** with two IP addresses. **These four edits explain the 19 Dec 21:06–21:09Z push wave on P11, SEG, EW13 and EW19.** Nothing was logged on P05, P06 or P14.

| Listing | Edit (UTC) | Effect today | Against yesterday's comp evidence |
|---|---|---|---|
| **P11** | 21:06:30 **23–25 Dec −4% → +5%, min 2** | Rooms 226/224/229 → **240/240/249** (+6–9%). The 23–25 list is £333.25 → **£350.50**. | Yesterday: hold, revert to −1% (a-reyhan-1812). It is now **P100 vs kept (+28%, n 2) and vs wider (+40%, n 13)**. |
| **SEG** | 21:08:20 **19–20 Dec −2% → −8%, min 2** | 19 Dec lapsed unsold. **20 Dec £283, open, min 2: an orphan before the 21 Dec check-in, so unsellable at any price** (`get_listing_prices`). | Yesterday: no cut supported; set 20 Dec min 1 if 19 Dec was still open at 23:00. **Not done: min is still 2.** |
| **EW13** | 21:08:48 **20–23 Dec −2% → −5%, min 2** | Rooms 198/199/203 → **180/180/186** (−9%: the DSO plus the engine). Christmas cards fell 4.6–6.1%. | Yesterday: fix-listing 0%, no cut supported. |
| **EW19** | 21:09:18 **19–21 Dec −5% → −8%, min 2** | 21 Dec 215 → 208. 20–22 card £231.60 est. → **£243.50 obs**. | Yesterday: no cut; to 0%. |

**Engine moves (no edit logged):**
- **EW13 3 Jan 208 → 151, one pound over the £150 floor** (`reason`). Factors: Seasonality −22%, Demand −6%, **Orphan Day −20%**, **Occupancy Based Adjustment −20%**, DSO +10%, min stay 1.
  - The Airbnb card for 3–4 Jan is **£259** (19 Dec: £300). That equals 0.72 × £151 + £150 cleaning, so **the room on the card is £108.72, £41 under the floor.**
  - I did not read yesterday's breakdown, so which factor is new is NOT CHECKED.
- **SEG NYE rooms rose 2–6%:** 668/644/732/521/519 → **694/653/746/554/543**. The cards rose 2.9–4.5% (29 Dec–2 Jan £503.00 → **£517.75**). SEG January/February open nights fell 3–5%.
- **P05 29 Dec gap-blocker 2,575 → 2,390.** January moved ±1%, with no edit.
- **P11 3 Jan 141 → 167 (+18%).** Its January/February nights moved −1% to −3%.
- **P06** open 24–26 Dec rooms 375/404/434 are unchanged (±1). But the **24–27 Dec card fell £370.67 → £354.33** while the room rose £1,206 → £1,213. The cause (cleaning, offer or guest fee) is NOT CHECKED.

**Bookings:** none of my listings has a new booking in PriceLabs or Smoobu.
- **SEG 19–21 Dec did not sell** (t-seg-bcom-1812, t-scott-ellis-2011). 20 Dec shows open in PriceLabs, and the 21 Dec check-in is the booking made 22 Nov.
- EW19 20 Dec and EW13 20 Dec are still bookable on Airbnb today (own cards returned for 20–22 Dec).

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (key stays) | Rating ours vs kept median; review gap | Booked vs market (PriceLabs) | Supported positioning |
|---|---|---|---|---|---|
| **SEG 3BR** (not mapped) | 11 (0–6) | **NYE: P0 vs rated wider on every stay** (n 1–3), P9–P33 of the band.<br>29 Dec–2 Jan **£517.75** (19 Dec £503.00) = P0 / −6%, P12 / −29% band.<br>31 Dec–3 Jan £497.33 = P0 / −12% (n 3), P9 / −29%.<br>**29 Jan–2 Feb (new) £259.50 = P0 / −26% kept (n 6), P27 / −25% wider.**<br>Tonight 20 Dec: an orphan at min 2 (unsellable). | 0 reviews vs 4.88 (35); −35 | next 7 71% vs 53%; next 30 **77% vs 39%** | `quality_premium` 0.<br>**`recommend(0.77, 0.39, P0)` → raise +10% on 29 Dec–2 Jan rooms** (≈ 763/718/821/609/597, +£319 list, estimate). This is unchanged from 19 Dec; the engine has already recovered 2–6% of it. Capped at +10% because rated n is 1–3 and SEG has 0 reviews.<br>29 Jan–2 Feb: raise +10% (noted; 40 days out). |
| **P05 4BR** | 6 (0–4) | 4–7 Jan £381.33 = **P33 / −0%** (n 3); 4–11 P67 / +6%; 7–11 P25 / −2%; 8–11 P25 / −2%; 10–12 P25 / −6%.<br>**21–24 £426.33 = P67 / +11%** (kept median £424 → £383; n 2 → 3: 1606112160333193293 at £351 came back in).<br>22–25 (new) P67 / +10%; 24–27 P67 / +4%; 25–29 P75 / +3%.<br>Gap nights 21 Dec £1,779 and 29 Dec £2,024: kept n 0. | **4.74 (42)** vs 4.50 (17); +25 | next 30 **67% vs 43%**; next 7 86% vs 56% | `quality_premium` **+0.096**. `recommend` → raise (+19.6%), capped by the **+9.6% quality line**.<br>**Without the −5% DSO:** 4–7 Jan ≈ P100 / +3.9%, 24–27 ≈ +9.0%, 25–29 ≈ +7.5% (inside the line, so **revert to 0%**). But 21–24 ≈ **+16.3%** and 22–25 ≈ +14.4% (outside the line, so **keep −5% on 21–23 Jan**). This **narrows yesterday's "revert all"** (a-reyhan-1412). Estimate +£87 (4–7 Jan) + £100 (24–28 Jan) list. |
| **P11 2BR** (Booking.com only) | 12 (2–11) | **Christmas (list):** 23–25 **£350.50 = P100 / +28% kept** (n 2), P100 / +40% wider (n 13); 23–26 £329.12 = P100 / +6%, P100 / +17%; 24–26 £355.67 = P67 / +4%, P86 / +30%.<br>**January: 14 of 15 open stays P0–P43 vs kept (−16% to −4%)**; 29 Jan–1 Feb P67 / +18% (n 6) but P44 / −3% wider. | Booking.com only; kept median 4.66 (38.5) | next 7 57% vs 50%; next 30 40% vs 37%; next 60 20% vs 28% | `quality_premium` 0.<br>**Christmas: `recommend` → hold (no cut).** Reyhan's +5% moved 23–25 from P67 to **P100**; the evidence did not call for a raise. At −1% it is ≈ £334.73 (P50 / +22% kept, P85 wider; estimate). **Confirm or revert to −1%** (a-reyhan-1812, unchanged).<br>**January: `recommend(0.40, 0.37)` → raise +5% on 14 of 15 stays = remove the −5% DSO** (a-discount-cut, a-reyhan-1612). Without it: P25–P57 / −13% to +0% (estimate). 29 open nights, £4,656 → about £4,901 list (+£245, estimate). |
| **EW13 / EW19** (not mapped) | 12 (1–11) | **EW13 Christmas (adults=2):** 21–23 £204.60 est. = P0 / −3% (n 1), P47 wider; 22–24 £207 = P25 / −14%, P59 / +9%; 23–26 £196.33 = P20 / −15%, P53 / +6%; 24–27 £203.67 = P29 / −18%, P53 / +4%; 25–28 £208.67 = P25 / −16%, P46 / −4%. **adults=4: P20–P35 wider.**<br>**EW13 3–4 Jan £259 = P0 / −11% (n 1), P60 / +13% wider.**<br>EW19 20–22 £243.50 = P50 / −19% kept, P50 / +6% wider.<br>**EW19 30 Dec £405 = P75 / +20% wider (n 4; 19 Dec P40 / 0%, n 5).**<br>EW13 8–11 / 12–16 Feb P27–P33 / −19% to −20% kept. | 0 reviews (both) vs 4.82 (35.5) | next 7 EW13 **14%** / EW19 57% vs 54%; next 30 67% / 87% vs 41% | `quality_premium` 0.<br>**EW13 Christmas: `recommend(0.14, 0.54)` → fix-listing 0%.** Reyhan's −5% (and the engine) took the cards down 5–6% and **did not change the position** (P46–P59 wider). **No cut supported: 20–23 Dec −5% → 0%** (≈ +£29 list). The gap is 0 reviews against 35.5.<br>**EW13 3 Jan: `recommend` → raise +10%.** The engine cut to £151 (orphan −20%, OBA −20%) is not supported. The Airbnb room on the card is £108.72, under the £150 floor (a-eaglewharf-0212).<br>**EW19 30 Dec → +5% per `recommend`; hold** (n 4, the median fell as comps sold).<br>**EW19 20 Dec → hold (P50);** the −8% was not needed. **If 20 Dec does not sell today, set 21 Dec min 1** (it becomes an orphan before the 22 Dec check-in at min 2). |
| **P06 2BR** (numbers only) | 12 (0–1) | 24–27 Dec £354.33 = P41 / −15% wider (£415, n 17), kept n 1; 25–27 £385.00 = P47 / −5% (£404, n 15). 24–26 is not bookable (min 3 on 24 Dec) | 4.36 (14) vs 4.67 (35); −21 | next 7 71% vs 51%; next 30 90% vs 40% | Numbers only; no proposal (policy intentional block). |
| **P14 1BR** (numbers only) | 12 (2–9) | P100 on every stay | Not on Airbnb; kept median 4.825 (24) | 0% vs 32% (next 7 0% vs 44%) | **£565 = +83% to +123% vs kept median (£253–£308), +83% to +183% vs wider (£200–£308).** Every 2-night stay is below the min stay (3/4). |
| P17 1BR | 7 (0–4) | n/a | kept median 4.70 (56) | n/a | Reference set only (kept medians £157–£214). |
| P08 2BR | not searched | – | – | handback (13 Nov) | Moot (policy). |

## What changed since 19 Dec (comp-central)
- **New against the comps:**
  - **P11 Christmas moved from P50–P67 to P67–P100** (Reyhan +5%).
  - **EW13 3 Jan moved from P92 / +40% to P60 / +13% wider** (engine: orphan and OBA).
  - **EW19 30 Dec moved from P40 to P75** (comps sold; our price was flat).
  - **P05 21–24 Jan moved from P50 / +1% to P67 / +11%,** because the kept median fell £424 → £383 when 1606112160333193293 (£351) re-entered the set.
- **Unchanged calls:**
  - SEG NYE +10%.
  - P11 January: revert −5%.
  - EW13 Christmas: no cut, to 0%.
  - P06 and P14: numbers only.
- **Changed call:** P05 now reverts the −5% on 4–7 and 24–31 Jan, but holds it on 21–23 Jan.
- **Closed by time:** SEG 19–21 Dec (unsold) and EW19 19 Dec.

## Scott Ellis Gardens 3-bed (3588993; Airbnb 1823298025501355473; reference only, not mapped)
- **Tonight:** £283 (Reyhan −8%, plus the engine; uncustomized £262), min 2, and 21 Dec is a check-in. **The night cannot sell; min 1 would have been the only lever** (t-seg-bcom-1812).
- **NYE (29 Dec–2 Jan open; 29–30 Dec min 4, 31 Dec min 3, 1–2 Jan min 2):**

| Stay | Card/n today | 19 Dec | Rated wider (n) | Pct / vs wider | 3-bed band (n) | Pct / vs band |
|---|---|---|---|---|---|---|
| 29 Dec–2 Jan | **£517.75** | £503.00 | £551 (1) | P0 / −6% | £734 (8) | P12 / −29% |
| 29 Dec–3 Jan | £492.40 | £477.20 | £543 (1) | P0 / −9% | £652 (11) | P9 / −24% |
| 30 Dec–3 Jan | £490.75 | £476.25 | £551 (1) | P0 / −11% | £696 (8) | P12 / −30% |
| 31 Dec–3 Jan | £497.33 | £480.33 | £565 (3) | P0 / −12% | £702 (11) | P9 / −29% |
| 1–3 Jan | £477.50 | £457.00 | £516 (1) | P0 / −8% | £757 (6) | P33 / −37% |

- **Supported: +10% on 29 Dec–2 Jan** (≈ 763/718/821/609/597, an estimate on today's rooms). Reyhan's 31 Dec +20% and 1–2 Jan −2% are still **not supported: confirm or revert** (t-scott-ellis-2011). The rated-wider n is 1–3, so this rests mainly on demand (77% vs 39%) and the band.
- 29 Jan–2 Feb: £259.50 = P0 / −26% kept (n 6), P27 / −25% wider. `recommend` → +10% (note only).

## P05 St John's Wood 4-bed (3166592; Airbnb 1618929775762183214)
- Base 580; last push 20 Dec 06:44Z; no logged edit. The open nights are 21 Dec (2,070, +300% gap-blocker), 29 Dec (2,390), 4–11 Jan and 21–28 Jan.
- **Cards:** inside 28 days they follow 0.765 × room + £195. Our observed cards today are 4–7 Jan £1,144 and 21–24 Jan £1,279 total.
- **Overrides:** the −5% DSOs on 4–7 Jan and 12–31 Jan are **unchanged (no log entry since 19 Dec; overrides not re-read today).**
- **Position:** January sits at P25–P75 vs kept (−6% to +11%). Remove the −5% where that still leaves us under the +9.6% quality line: **4–7 Jan (→ +3.9%) and 24–31 Jan (→ +7.5% to +9.0%).** Keep it on **21–23 Jan**, where removal gives +14% to +16% (kept n 3). These are estimates on the card model.

## P11 Camden (3064196; Booking.com only)
- **Christmas (23, 24 and 25 Dec open, min 2):** 23–25 is P100 / +28% kept (n 2), +40% wider; 24–26 is P67 / +4% kept.
  - The kept median for 23–25 fell £328 → £274 because 1480693526878012391 (£328) dropped out and the other two kept cards fell (1675590787835266115 £360 → £346.50; 1263490105174331990 £211 → £201.50).
  - `recommend` → hold. **Reyhan's +5% is not what the comps called for: confirm or revert to −1%.**
- **January:** P0–P43 kept on 14 of 15 stays. **Revert the −5% DSO** (gated by t-p11-block2029-2311). 3 Jan 141 → 167 (engine).
- 18–20 and 19–21 Jan are not bookable (min 3 on arrival).

## Eagle Wharf, N1 7EH (3593000 "13", 3593001 "19"; reference only, NOT in id_map)
- **Open:** EW13 20–28 Dec (28 Dec min 6), 3 Jan (min 1), and from 8 Feb. EW19 20–21 Dec and 30 Dec.
- **EW13 Christmas:** −3% to −18% vs kept and P46–P59 wider. At adults=4 it is P20–P35 (−5% to −14%). We are already cheap against 2-beds and +4% to +25% against 1-bed-only comps. **No cut supported.**
- **EW13 3 Jan:** room 151; card £259 (adults=2) / £289 (adults=4). Raise per `recommend`, and the floor issue is in a-eaglewharf-0212.
- **EW19 30 Dec:** £405 (adults=2) / £435 (adults=4); the £30 gap is consistent with the £15/guest fee (cause NOT CHECKED). P75 wider at n 4. Hold.
- Peers (same pin, <10 reviews) are priced where returned; they are not used in the medians.

## P06 Marylebone (3288517; Airbnb 1671691529957957272): numbers only
- Open 24–26 Dec (375/404/434). The 24–27 card is £354.33 (P41 / −15% wider) and 25–27 is £385 (P47 / −5%). 4 Jan–12 Feb is blocked. No proposal (policy; a-p06-reopen-0912 open).

## P14 Primrose Hill (3267077): numbers only
- £565 every night (min 3/4); 0% booked for the next 7/30/60 days. **P100, +83% to +123% vs kept**, +83% to +183% vs wider.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-20 06:58:13–07:02:55Z. Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded. Rating (reviews) and sleeps come from each listing page (20 Dec 07:03–07:05Z, all HTTP 200). "n/a" = not returned in the search (booked or filtered). Every priced row is in `data/snapshots/2026-12-20/comps.csv` (tag `comp-central 2026-12-20`), with its URL, stay, adults and check time in `source`. EW4 = the same EW kept set at adults=4. Our 20 Dec room is not in prices.csv, so "no price data" appears there.

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 20 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Sun 24 Jan–Wed 27 Jan (3n) | Fri 29 Jan–Tue 2 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (49) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £292 | £296 | £269 | £306 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (317) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £378 | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.91 (35) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £344 | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (383) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.81 (26) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £363 | £346 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.7 (61) | £484 | £670 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | £350 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | £484 | £453 | £438 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (92) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £484 (1) | £670 (1) | – (0) | – (0) | – (0) | – (0) | – (0) | £388 (2) | £390 (2) | £365 (4) | £348 (6) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | £259 (6) | £574 (3) | £551 (1) | £543 (1) | £551 (1) | £565 (3) | £516 (1) | £228 (8) | £275 (6) | £270 (18) | £344 (15) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £406 (16) | £560 (11) | £734 (8) | £652 (11) | £696 (8) | £702 (11) | £757 (6) | £292 (19) | £300 (17) | £330 (32) | £346 (35) | |
| **SEG: room total (status)** | | | | £800 (not open (Booked)) | £924 (not open (Booked/Booked (Check-In))) | £2,647 (open) | £3,190 (open) | £2,496 (open) | £1,843 (open) | £1,097 (open) | £581 (not open (Booked)) | £531 (not open (Booked)) | £792 (not bookable (min 4 on arrival)) | £1,212 (open) | PriceLabs/Smoobu prices.csv 20 Dec |
| **SEG: comparable /n** | | | | – | – | £518 obs | £492 obs | £491 obs | £497 obs | £478 obs | – | – | – | £260 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | P0 / -26% | |
| SEG: pct / vs wider | | | | – | – | P0 / -6% | P0 / -9% | P0 / -11% | P0 / -12% | P0 / -8% | – | – | – | P27 / -25% | |
| SEG: pct / vs 3-bed band | | | | – | – | P12 / -29% | P9 / -24% | P12 / -30% | P9 / -29% | P33 / -37% | – | – | – | P17 / -25% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 20 Dec | Mon 21 Dec–Tue 22 Dec (1n) | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Wed 30 Dec (1n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Mon 4 Jan–Tue 12 Jan (8n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | n/a | £400 | n/a | n/a | £388 | £331 | £327 | £390 | £410 | £450 | £450 | £450 | n/a | n/a | n/a | £390 | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | n/a | £378 | £321 | £317 | £379 | £399 | £439 | £391 | £391 | £351 | £351 | £351 | £331 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | n/a | £400 | £434 | n/a | £383 | £364 | £362 | £375 | £383 | £400 | £400 | £400 | £383 | £383 | £383 | £375 | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.89 (37) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £455 | £455 | n/a | £568 | £529 | n/a | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £510 | n/a | n/a | £474 | £458 | £409 | £402 | added 18 Nov |
| **Kept median (n)** | | | | – (0) | £400 (2) | £434 (1) | – (0) | £383 (3) | £331 (3) | £327 (3) | £384 (4) | £404 (4) | £444 (4) | £425 (4) | £425 (4) | £383 (3) | £383 (3) | £383 (3) | £382 (4) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | – (0) | £400 (2) | £434 (1) | – (0) | £380 (6) | £326 (6) | £322 (6) | £379 (7) | £391 (8) | £402 (7) | £400 (7) | £395 (8) | £382 (6) | £372 (6) | £361 (7) | £331 (9) | |
| **P05: room total (status)** | | | | £2,070 (open) | £1,199 (not open (Booked/Booked (Check-In))) | £1,236 (not open (Booked)) | £2,390 (open) | £1,240 (open) | £2,953 (open) | £3,370 (open) | £1,713 (open) | £1,304 (open) | £843 (open) | £789 (not open (Booked)) | £776 (not open (Booked)) | £1,204 (open) | £1,182 (open) | £1,115 (open) | £1,529 (open) | PriceLabs/Smoobu prices.csv 20 Dec |
| **P05: comparable /n** | | | | £1,779 obs | – | – | £2,024 obs | £381 obs | £351 obs | £347 obs | £376 obs | £398 obs | £420 obs | – | – | £426 obs | £420 obs | £400 obs | £393 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | – | – | – | P33 / -0% | P67 / +6% | P67 / +6% | P25 / -2% | P25 / -2% | P25 / -6% | – | – | P67 / +11% | P67 / +10% | P67 / +4% | P75 / +3% | |
| P05: pct / vs wider | | | | – | – | – | – | P50 / +0% | P67 / +8% | P67 / +8% | P43 / -1% | P50 / +2% | P57 / +4% | – | – | P83 / +12% | P83 / +13% | P71 / +11% | P78 / +19% | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 20 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Wed 23 Dec–Fri 25 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Sun 3 Jan–Tue 5 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Wed 13 Jan–Sat 16 Jan (3n) | Thu 14 Jan–Sat 16 Jan (2n) | Fri 15 Jan–Mon 18 Jan (3n) | Mon 18 Jan–Wed 20 Jan (2n) | Mon 18 Jan–Thu 21 Jan (3n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Fri 29 Jan–Mon 1 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | £267 | n/a | n/a | n/a | n/a | £296 | £272 | £279 | £244 | £318 | £292 | £316 | £316 | £316 | £292 | n/a | £292 | £316 | n/a | £316 | £292 | £292 | n/a | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (186) | £288 | n/a | n/a | n/a | n/a | £325 | £288 | n/a | n/a | £262 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £262 | £247 | £262 | £249 | £247 | n/a | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | n/a | n/a | n/a | n/a | n/a | £262 | £237 | £244 | £210 | £282 | n/a | £282 | £282 | £282 | £258 | £282 | n/a | £294 | £274 | £306 | £281 | n/a | £281 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | n/a | n/a | n/a | n/a | n/a | £362 | £317 | £267 | £246 | £288 | £300 | £288 | £288 | £288 | £267 | £288 | n/a | £438 | n/a | n/a | £417 | £417 | £417 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | £242 | n/a | n/a | n/a | n/a | £252 | £221 | £214 | n/a | £250 | £225 | n/a | n/a | £250 | £225 | £250 | £254 | £292 | £268 | £292 | £381 | n/a | n/a | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.73 (15) | £298 | £346 | £321 | £360 | £360 | £466 | £400 | £330 | n/a | £360 | £330 | £360 | £360 | £360 | £330 | £360 | £330 | £360 | n/a | £360 | £330 | n/a | n/a | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | n/a | n/a | £312 | £342 | n/a | £262 | £242 | £242 | £198 | £262 | £242 | £262 | £262 | £262 | £242 | £262 | £242 | £262 | n/a | n/a | n/a | £242 | n/a | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.39 (67) | n/a | £202 | £201 | £211 | n/a | £112 | £124 | £141 | n/a | £161 | n/a | n/a | £136 | £161 | £157 | £161 | £141 | £136 | £141 | £161 | n/a | n/a | £141 | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £160 | £151 | £163 | £160 | £160 | n/a | n/a | n/a | £160 | n/a | n/a | n/a | n/a | £151 | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £101 | n/a | £112 | n/a | n/a | n/a | n/a | n/a | n/a | £166 | n/a | n/a | n/a | £187 | £147 | £216 | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.58 (43) | n/a | n/a | n/a | n/a | n/a | £190 | n/a | n/a | n/a | n/a | £192 | £195 | £173 | £173 | £178 | n/a | £207 | £173 | £163 | £173 | n/a | £186 | £224 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | n/a | n/a | £270 | £270 | n/a | £270 | n/a | £270 | n/a | £270 | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £277 (4) | £274 (2) | £312 (3) | £342 (3) | £360 (1) | £262 (9) | £257 (8) | £243 (8) | £227 (4) | £262 (11) | £242 (7) | £282 (7) | £270 (9) | £266 (10) | £250 (8) | £270 (7) | £242 (7) | £270 (11) | £247 (5) | £281 (8) | £292 (7) | £244 (6) | £220 (6) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £267 (15) | £250 (13) | £281 (10) | £272 (14) | £345 (6) | £248 (35) | £242 (37) | £242 (37) | £239 (33) | £266 (32) | £267 (39) | £260 (38) | £260 (39) | £250 (41) | £251 (42) | £265 (33) | £263 (39) | £236 (45) | £241 (46) | £262 (37) | £281 (45) | £235 (44) | £267 (41) | |
| **P11: room total (status)** | | | | £459 (not open (Booked)) | £480 (open) | £729 (open) | £489 (open) | £510 (not open (Booked (Check-In))) | £309 (open) | £456 (open) | £434 (open) | £1,048 (open) | £298 (open) | £461 (open) | £284 (open) | £289 (open) | £299 (open) | £468 (open) | £317 (open) | £478 (open) | £295 (not bookable (min 3 on arrival)) | £462 (open) | £322 (not bookable (min 3 on arrival)) | £546 (open) | £483 (open) | £547 (open) | PriceLabs/Smoobu prices.csv 20 Dec |
| **P11: comparable /n** | | | | – | £350 list | £329 list | £356 list | – | £252 list | £224 list | £216 list | £193 list | £246 list | £226 list | £238 list | £241 list | £246 list | £229 list | £257 list | £233 list | – | £227 list | – | £259 list | £235 list | £259 list | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | P100 / +28% | P100 / +6% | P67 / +4% | – | P33 / -4% | P25 / -13% | P38 / -11% | P0 / -15% | P27 / -6% | P43 / -6% | P29 / -16% | P33 / -11% | P30 / -7% | P38 / -8% | P29 / -5% | P43 / -4% | – | P40 / -8% | – | P29 / -11% | P33 / -4% | P67 / +18% | |
| P11: pct / vs wider | | | | – | P100 / +40% | P100 / +17% | P86 / +30% | – | P54 / +2% | P43 / -7% | P32 / -11% | P27 / -19% | P34 / -8% | P26 / -15% | P47 / -9% | P49 / -7% | P49 / -1% | P40 / -9% | P42 / -3% | P28 / -11% | – | P43 / -6% | – | P31 / -8% | P50 / -0% | P44 / -3% | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 20 Dec | Sun 20 Dec–Tue 22 Dec (2n) | Mon 21 Dec–Tue 22 Dec (1n) | Mon 21 Dec–Wed 23 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 25 Dec–Mon 28 Dec (3n) | Sat 26 Dec–Mon 28 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Mon 4 Jan–Mon 8 Feb (35n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Mon 8 Feb–Thu 11 Feb (3n) | Fri 12 Feb–Tue 16 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | n/a | n/a | n/a | n/a | £230 | £281 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £328 | £320 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £291 | n/a | £262 | £262 | £252 | £247 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | n/a | n/a | n/a | n/a | n/a | £175 | £190 | £179 | n/a | n/a | n/a | n/a | £140 | £142 | £153 | £160 | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | n/a | £166 | £162 | £172 | £180 | n/a | n/a | n/a | n/a | n/a | £171 | £171 | £167 | £198 | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £213 | £275 | £212 | £212 | £206 | £215 | n/a | £219 | n/a | n/a | n/a | n/a | £194 | £221 | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £175 | n/a | £280 | £270 | £265 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | n/a | £230 | £249 | £272 | £279 | £314 | n/a | n/a | n/a | £176 | £180 | £198 | £201 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | n/a | £308 | n/a | £318 | £338 | £298 | £308 | n/a | n/a | £151 | £287 | £287 | £283 | £273 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | £270 | £247 | £269 | £306 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £279 | £304 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | £388 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £152 | £324 | £324 | £350 | £337 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £271 | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £329 | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £196 | £196 | £231 | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | £250 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | n/a | £176 | £176 | £176 | £206 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | n/a | £223 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £300 (2) | £275 (1) | £212 (1) | £241 (4) | £230 (5) | £249 (7) | £272 (5) | £249 (4) | £311 (2) | – (0) | £291 (1) | £152 (3) | £194 (7) | £241 (8) | £271 (11) | £265 (9) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £229 (16) | £199 (11) | £212 (17) | £190 (32) | £184 (51) | £196 (40) | £198 (31) | £217 (26) | £236 (18) | £338 (4) | £230 (20) | £152 (46) | £192 (66) | £172 (65) | £201 (94) | £210 (89) | |
| Wider 1-bed only (n) | | | | £188 (10) | £182 (6) | £174 (13) | £166 (23) | £170 (36) | £175 (29) | £178 (20) | £184 (19) | £198 (12) | – (0) | £154 (11) | £124 (24) | £146 (38) | £145 (40) | £158 (54) | £170 (50) | |
| **EW13: room total (status)** | | | | no price data | £180 (not bookable (min 2 on arrival)) | £360 (open) | £366 (open) | £609 (open) | £640 (open) | £429 (not bookable (min 3 on arrival)) | £661 (open) | £449 (not bookable (min 3 on arrival)) | £300 (not open (Booked)) | £151 (open) | £8,045 (not open (Booked/Booked (Check-In))) | £467 (not open (Booked)) | £466 (not open (Booked)) | £704 (open) | £969 (open) | PriceLabs/Smoobu prices.csv 20 Dec |
| **EW13: comparable /n** | | | | £221 obs | – | £205 est. | £207 obs | £196 obs | £204 obs | – | £209 obs | – | – | £259 obs | – | – | – | £219 obs | £212 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | P50 / -26% | – | P0 / -3% | P25 / -14% | P20 / -15% | P29 / -18% | – | P25 / -16% | – | – | P0 / -11% | – | – | – | P27 / -19% | P33 / -20% | |
| EW13: pct / vs wider | | | | P50 / -4%; 1-bed +18% | – | P47 / -3%; 1-bed +18% | P59 / +9%; 1-bed +25% | P53 / +6%; 1-bed +16% | P53 / +4%; 1-bed +17% | – | P46 / -4%; 1-bed +14% | – | – | P60 / +13%; 1-bed +68% | – | – | – | P57 / +9%; 1-bed +39% | P53 / +1%; 1-bed +25% | |
| **EW19: room total (status)** | | | | no price data | £208 (not bookable (min 2 on arrival)) | £434 (not open (Booked (Check-In))) | £471 (not open (Booked/Booked (Check-In))) | £747 (not open (Booked)) | £759 (not open (Booked)) | £509 (not open (Booked)) | £770 (not open (Booked)) | £518 (not open (Booked)) | £354 (open) | £196 (not open (Booked)) | £8,608 (not open (Booked)) | £489 (not open (Booked)) | £520 (not open (Booked)) | £807 (not open (Booked)) | £1,107 (not open (Booked)) | PriceLabs/Smoobu prices.csv 20 Dec |
| **EW19: comparable /n** | | | | £244 obs | – | – | – | – | – | – | – | – | £405 obs | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | P50 / -19% | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | |
| EW19: pct / vs wider | | | | P50 / +6%; 1-bed +30% | – | – | – | – | – | – | – | – | P75 / +20% | – | – | – | – | – | – | |

### EW4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 20 Dec | Sun 20 Dec–Tue 22 Dec (2n) | Mon 21 Dec–Wed 23 Dec (2n) | Tue 22 Dec–Thu 24 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | n/a | n/a | n/a | £323 | n/a | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | £341 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.85 (27) | n/a | n/a | n/a | £175 | £190 | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | n/a | £166 | n/a | £180 | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | £253 | £252 | £252 | £255 | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | n/a | n/a | n/a | £249 | £272 | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | £308 | £318 | £338 | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | £290 | £289 | £326 | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | £388 | n/a | n/a | n/a | n/a | n/a | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | £1,000 | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (3) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £320 (2) | £252 (1) | £271 (4) | £272 (6) | £272 (5) | – (0) | £341 (1) | |
| Wider: 1 bed, ≥10 reviews, ≤1.0 km (n) | | | | £278 (9) | £274 (10) | £251 (20) | £268 (23) | £272 (17) | £338 (4) | £291 (11) | |
| **EW13@4: room total (status)** | | | | no price data | £360 (open) | £366 (open) | £640 (open) | £429 (not bookable (min 3 on arrival)) | £300 (not open (Booked)) | £151 (open) | PriceLabs/Smoobu prices.csv 20 Dec |
| **EW13@4: comparable /n** | | | | £251 obs | £235 obs | £237 obs | £234 obs | – | – | £289 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13@4: pct / vs kept | | | | P0 / -22% | P0 / -7% | P25 / -12% | P17 / -14% | – | – | P0 / -15% | |
| EW13@4: pct / vs wider | | | | P33 / -10%; 1-bed -1% | P20 / -14%; 1-bed -7% | P30 / -6%; 1-bed +26% | P35 / -13%; 1-bed +6% | – | – | P45 / -1%; 1-bed +4% | |
| **EW19@4: room total (status)** | | | | no price data | £434 (not open (Booked (Check-In))) | £471 (not open (Booked/Booked (Check-In))) | £759 (not open (Booked)) | £509 (not open (Booked)) | £354 (open) | £196 (not open (Booked)) | PriceLabs/Smoobu prices.csv 20 Dec |
| **EW19@4: comparable /n** | | | | £274 obs | – | – | – | – | £435 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19@4: pct / vs kept | | | | P50 / -15% | – | – | – | – | – | – | |
| EW19@4: pct / vs wider | | | | P44 / -1%; 1-bed +8% | – | – | – | – | P75 / +29% | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 20 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Thu 24 Dec–Sat 26 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 2/5 | 4.67 (15) | n/a | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.73 (26) | £390 | £390 | n/a | n/a | Superhost |
| [854346637654279747](https://www.airbnb.co.uk/rooms/854346637654279747) | 0.66 | 2/6 | 4.79 (62) | n/a | n/a | n/a | n/a | parking listed |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.63 (40) | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | n/a | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | n/a | £763 | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.67 (30) | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (60) | n/a | n/a | n/a | n/a | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | £390 (1) | £390 (1) | £763 (1) | – (0) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £390 (15) | £390 (27) | £415 (17) | £404 (15) | |
| **P06: room total (status)** | | | | £764 (not open (Booked)) | £779 (not bookable (min 3 on arrival)) | £1,213 (open) | £838 (open) | PriceLabs/Smoobu prices.csv 20 Dec |
| **P06: comparable /n** | | | | – | – | £354 obs | £385 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | – | P0 / -54% | – | |
| P06: pct / vs wider | | | | – | – | P41 / -15% | P47 / -5% | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 20 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | n/a | n/a | n/a | n/a | £178 | n/a | £252 | £252 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a | n/a | n/a | £302 | £278 | £278 | £278 | £278 | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (21) | £304 | £304 | £334 | £284 | £284 | £284 | £284 | n/a | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | n/a | n/a | £248 | £248 | £248 | £248 | £248 | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | n/a | £302 | £248 | £248 | £248 | £248 | £248 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | n/a | n/a | n/a | £334 | n/a | £334 | £334 | £334 | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.72 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £264 | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | £308 | £308 | £308 | £308 | £308 | £308 | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (23) | n/a | n/a | £206 | £203 | n/a | n/a | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 4.96 (25) | £298 | £298 | £350 | n/a | £200 | £212 | £200 | £200 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (18) | n/a | n/a | n/a | £259 | £259 | £259 | £259 | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.59 (17) | n/a | £210 | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £301 (2) | £298 (3) | £308 (5) | £272 (8) | £253 (8) | £268 (8) | £259 (9) | £258 (8) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £224 (10) | £300 (6) | £308 (9) | £248 (15) | £200 (25) | £248 (19) | £223 (28) | £226 (25) | |
| **P14: room total (status)** | | | | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | PriceLabs/Smoobu prices.csv 20 Dec |
| **P14: comparable /n** | | | | – | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 20 Dec | Tue 22 Dec–Thu 24 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.45 (20) | n/a | £186 | £186 | £156 | £156 | £156 | n/a | £176 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (56) | n/a | n/a | n/a | n/a | £182 | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | n/a | £210 | £242 | n/a | n/a | £194 | £194 | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.88 (94) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.7 (69) | n/a | n/a | n/a | n/a | £157 | £176 | £176 | £183 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.44 (174) | n/a | n/a | £262 | n/a | £82 | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.73 (33) | n/a | £206 | £174 | £174 | £160 | £160 | £160 | £160 | none listed |
| **Kept median (n)** | | | | – (0) | £206 (3) | £214 (4) | £164 (2) | £157 (5) | £168 (4) | £176 (3) | £180 (4) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £180 (2) | £196 (4) | £232 (7) | £150 (9) | £152 (14) | £158 (10) | £167 (11) | £159 (12) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (bot check not attempted). P11 is compared at list (Smoobu × 1.15 + £149 ÷ n), before derived plans and stacked promotions. SEG on Booking.com is NOT CHECKED.
- **20 Dec rooms:** not in today's `prices.csv`. SEG comes from `get_listing_prices`; EW13 and EW19 20 Dec rooms are unknown (cards observed).
- **EW13 3 Jan:** yesterday's PriceLabs breakdown was not read, so which factor (orphan or OBA) is new is NOT CHECKED.
- **P06:** the 24–27 Dec card fell £16/n while the room rose; cause NOT CHECKED.
- **P05/P11 overrides were not re-read today.** That they are unchanged is inferred from an empty change log since 19 Dec.
- **Thin samples:**
  - SEG: NYE rated n 1–3.
  - P05: kept n 3–4; the 21–24 median moved because one card re-entered.
  - P11: Christmas kept n 2–3.
  - EW: 30 Dec n 4; 3 Jan and 21–23 Dec kept n 1.
  - P06: kept n 0–1.
- **Survivor bias:** comps are whatever is still bookable on 20 Dec. This matters most for SEG NYE, P11 Christmas and EW19 30 Dec.
- **Estimates:** SEG +10% rooms; P05/P11 "without DSO" figures; P11 23–25 at −1%; EW13 21–23 (card model); £ impacts are list, before channel layers.
- **Rule slip:** two read-only PriceLabs `get_listing_prices` calls were sent in one message.
- Whether Airbnb comp prices include VAT is NOT CHECKED. P11, P14 and P17 have no own Airbnb pin.
