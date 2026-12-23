# Competitor positioning: CENTRAL/NORTH (D = 2026-12-23, Wednesday)

**Method**
- **Policy read first** (`data/policy.json`). I do not raise what it settles: the P06 intentional block (numbers only), the P14 special setup (numbers only), the P08 handback (not searched), the Booking.com Visibility Booster, the 15% / 20% stay discounts, and stacked Booking.com promotions.
- **The comp ids are the same as 22 Dec. Nothing was replaced today.** All 80 kept comps, peers and own pages returned **HTTP 200** (07:02:21–07:03:56Z), so none has gone inactive.
  - Ratings that moved: 1165719843393058533 4.81 (27) → **4.82 (28)**; P17 comp 975294297333089697 4.44 (174) → 4.43 (175).
  - **Ours, unchanged:** P05 **4.74 (43)**, P06 **4.36 (14)**. SEG, EW13 and EW19 still show "New" (0 reviews).
- **Searches:** 105 public Airbnb map searches (airbnb.co.uk), with the same centres, radii, filters and adults as 16–22 Dec. **0 errors and no bot challenge.** Checked **2026-12-23 06:59:29–07:04:50Z.**
- **Stays (the same dates for comps and for us):**
  - Defaults: Fri–Sun **25–27 Dec**, midweek **Tue 29–Thu 31 Dec** (new), D+30 **Fri 22–Sun 24 Jan** (new), plus Mon 18–Wed 20 and Tue 19–Thu 21 Jan for continuity.
  - The Christmas, NYE, January-weekend and February stays are kept from 22 Dec. **New today:** EW 23–24 / 23–25 Dec (tonight), P06 24–25 / 25–28 Dec. **Dropped** (in the past): all stays that start on 22 Dec.
- **Price basis:**
  - Comps: nightly = Airbnb card total ÷ nights, after offers, **cleaning included, taxes excluded**.
  - Ours, "obs" = our own Airbnb card in the same search; "est." = card model (0.72 or 0.765 × room + cleaning).
  - P11 is on Booking.com only, so it is shown as "list" = Smoobu × 1.15 + £149 ÷ n. **Booking.com live: NOT CHECKED** (no bot-check bypass).
  - P14: Smoobu room price.
- **Occupancy for `recommend`:** `pl_kpis.csv` 23 Dec, matched to the stay's horizon (next 7 / 30 / 60).
  - SEG 100/59, 83/36, 47/25.
  - P05 100/61, 70/40, 50/30.
  - P11 57/53, **30/35, 25/27**.
  - EW13 **0/56**, 73/40, 67/30.
  - EW19 100/56, 97/40, 98/30.
  - P06 57/56, 90/39, 95/29.
- **PriceLabs calls (read-only; 3 calls, one per message):**
  1. `get_user_logs` (listing, 22–23 Dec, my 8 listings);
  2. `get_listing_date_overrides` (P11, 23 Dec–28 Feb);
  3. `get_listing_prices` (EW13, 23–28 Dec).
  - I made no write call, no sync call and no Smoobu call.
- **Rows written:** **2,283 rows** appended to `data/snapshots/2026-12-23/comps.csv` under `flock .comps.csv.lock` (1,894 → 4,177 data rows; 11 fields each, 0 bad widths). They are tagged `comp-central 2026-12-23`, and stay, adults, set, distance, cleaning flag and check time are in `source`. The rows hold no guest data.

## Overnight: what moved, and why
- **`get_user_logs` 22–23 Dec: 0 entries on SEG, P05, P06, P11, P14, EW13, EW19 and P08.** No save has been logged on my listings since Reyhan's 21 Dec 12:06:38Z save.
  - So the 22 Dec 18:38–18:52Z push wave carried **no logged edit** on my listings (SEG 18:38, EW19 18:39, EW13 18:41:06, P05 18:45:04, P06 18:45:10, P14 18:46, P08 18:47:58, P11 18:49:42).
  - EW13's last refresh, read today, is 22 Dec 18:41:05Z. Whether the wave was a person's refresh or automatic is for the pricelabs auditor.
- **P11 overrides (read today):**
  - 23–25 Dec: **min 2 with no price DSO** (set 21 Dec 00:15:42Z; already recognised in a-reyhan-2012).
  - 3–14 Jan: −5% (2 / 8 / 9 Jan min 3, the rest min 2).
  - 15 Jan–28 Feb: −2% min 3 (21 Dec 12:06:38Z).
  - 28 Dec–1 Jan: −2%; 26–27 Dec: +1%.
  - **So every P11 move below is the engine, not an edit.**

| Listing | Engine move overnight (no edit logged) | Effect on position |
|---|---|---|
| **P11** | Christmas **24 Dec 230 → 218, 25 Dec 238 → 227 (−5%)**. 26 Dec–2 Jan −5% to −12% (booked nights). **6 Jan 143 → 161 (+13%)**. **21 Jan 186 → 165 (−11%)**. 20 Feb 255 → 227. | 24–26 Dec list £343.60 → **£330.38**: kept P100 / +26% → **P67 / +67%** (n 3, kept median £273 → £198, survivors); wider P93 → **P81 / +33%** (n 16). 18–21 Jan kept P25 → **P14 / −16%**. |
| **EW13** | Christmas +1% (24 Dec 218 → 220). 23 Dec (tonight) **£184, min 3, not booked** in PriceLabs. **22–26 Dec still min 3; 28 Dec still min 2.** | Tonight's 23–26 Dec card is **£217/n vs £199 yesterday**, at the same room. The lead-0 layer is **0.800 × room + £150** (£651 = 0.8 × £626 + £150; it was 0.72 at lead 1). |
| **SEG** | Flat (−1 to +6 per night): NYE 669/656/674/525/**519**; 24 Jan–16 Feb within ±2%. | NYE band P11–P33 (unchanged); Jan / Feb P0 vs kept. |
| **P05 / P06 / EW19** | −0.1% to −1.3% drift (P05 28 Dec −8, 29 Dec 2,198 → 2,181; P06 7 Feb −13). | No change of call. |
| **P14** | Unchanged: £565 every night. | — |

**Bookings:** none new on my listings. My prices.csv booked / open status matches 22 Dec except that the past night dropped out. The Smoobu unmapped counts are as in the brief (SEG 4, EW13 4, EW19 3).
- **EW13 tonight (23 Dec):** unsold per PriceLabs (`booking_status` empty in the `get_listing_prices` read made this run). It was still bookable on Airbnb at 07:03:20Z, since it appears in the 23–26 Dec search. Smoobu GET: NOT CHECKED by me.
- **EW13 / EW19 22 Dec:** NOT CHECKED (past night, Smoobu only).

## Summary

| Ref | Comps kept (n per stay) | Our pct vs kept / wider (key stays) | Rating ours vs kept median; review gap | Booked vs market (pl_kpis 23 Dec) | Supported positioning (`quality_premium`, `recommend`) |
|---|---|---|---|---|---|
| **SEG 3BR** (not mapped) | 11 (0–7) | **NYE:** 29 Dec–2 Jan **£495.75 = P17 / −42% vs 3-bed band** (£851, n 6); 29 Dec–3 Jan P11 / −30% (n 9); 30 Dec–3 Jan P17 / −42%; 31 Dec–3 Jan P14 / −34% band, P0 / −26% rated wider (n 1); 1–3 Jan P33 / −54% (n 3). 29–31 Dec not bookable (min 4).<br>**Jan / Feb:** 24–28 Jan £220.00 = **P0 / −34% kept** (n 7), P27 / −21% wider (n 22); 29 Jan–2 Feb **P0 / −29%**, **P8 / −29%** wider (was P20); 12–16 Feb P0 / −26%, P35 / −17%. | 0 reviews vs 4.88 (35); −35 | next 7 100% vs 59%; next 30 **83% vs 36%**; next 60 47% vs 25% | q 0 (no rating).<br>**NYE: `recommend(1.00, 0.59, P11–P33 band)` → raise +10%** = 3,043 → about 3,347 (**+£304 list**, estimate). It is capped at +10% because the rated sample is n 0–1 and SEG has 0 reviews.<br>**Minimum (t-scott-ellis-2011): revert Reyhan's cuts only.** 31 Dec +10% → +20% (674 → about 735) and 1–2 Jan −5% → 0% (525 / 519 → about 553 / 546). That gives **£3,043 → about £3,159 (+£116)**.<br>**24 Jan–16 Feb: `recommend(0.47, 0.25, P0 kept / P8–P35 wider)` → raise +10%.** 20 of 24 open nights are under the 3-BR P25 £311 (market.csv 23 Dec). DSO −4% → +5% = 24 n **£6,794 → about £7,431 (+£637)** (a-reyhan-2011). |
| **P05 4BR** | 6 (2–4) | **At Reyhan's −8%:** 4–7 Jan £361.33 = **P0 / −4%** (n 3); 7–11 P0 / −4%; 8–11 P0 / −4%; 10–12 P25 / −9%; 4–11 P33 / +0%; 21–24 P67 / +6%; 22–25 P67 / +1%; 24–27 P33 / −4%; 25–28 P25 / −6%; 2–6 Feb P50 / +1% (n 2).<br>**12–16 Feb £418.75 = P0 / −30% kept (n 2), P20 / −7% wider (n 5).** | **4.74 (43)** vs 4.50 (17); +26 | next 30 **70% vs 40%**; next 60 50% vs 30% | `quality_premium` **+0.096**. `recommend` → raise +19.6%, capped at the **+9.6% quality line**.<br>**With no DSO (card model):** 4–7 Jan +2.7%, 4–11 +8.0%, 7–11 +2.8%, 8–11 +2.3%, 22–25 +8.6%, 24–27 +3.2%, 25–28 +0.8%, 25–29 +1.4%, 10–12 −5.7%. **All are inside the line.**<br>**21–24 Jan at 0% = +13.4%**, outside the line, so 21 Jan holds at −8%.<br>**Supported: 4–11 Jan and 22–28 Jan → 0%.** 15 open n **£5,634 → about £6,124 (+£490 list**, estimate; a-reyhan-2012). 29–31 Jan are no longer open.<br>**13–16 Feb: +10% supported** (t-p05-valentine-2211: −2% → +10%, £1,610 → about £1,807, +£197). |
| **P11 2BR** (Booking.com only) | 12 (0–11) | **Christmas (list, 0%):** 24–26 Dec **£330.38 = P67 / +67% kept (n 3), P81 / +33% wider (n 16)**. 23–25 / 23–26: no 23 Dec price in prices.csv.<br>**3–14 Jan (−5%):** 3–5 P38 / −1%; 3–6 P17 / −8%; 4–7 P29 / −5%; 4–11 P33 / −11%; 6–8 P33 / −3%; **8–11, 10–12, 11–13 at P0–P17 (−12% to −16%)**; 12–14 P25 / −11%; 13–16 P38 / −8%.<br>**15 Jan on (−2%):** 14–16 P25 / −6%; 15–18 P43 / −2% (wider P29); **18–21 P14 / −16%**; 22–25 P29 / −4% (wider P53); 24–27 P25 / −12% (wider P54); 29 Jan–1 Feb P56 / +14%; **7–10 Feb P29 / −22%** (wider P52 / +3%); **12–15 Feb P12 / −17%** (wider P44 / −8%).<br>**Booked 1–7 Feb paid £139.08 = P0 / −53% kept, P3 / −44% wider.** | Booking.com only; kept median 4.66 (39) | next 7 57% vs 53%; next 30 **30% vs 35%** (was 33%); next 60 25% vs 27% (was 27%) | q 0.<br>**Christmas: `recommend(0.57, 0.53, P67–P81)` → hold.** No cut is supported; the engine already took −5% overnight.<br>**6–14 Jan: `recommend(0.30, 0.35, P0–P38)` → raise +5% = remove the −5% DSO** (9 n £1,367 → about £1,439, +£72). At 0% the stays sit P17–P56. 3–5 Jan: hold (P62 / +2.6% at 0%).<br>**15–20 Jan: −2% → 0%** (15–18 P43 at 0%; 18–21 P14): +£19.<br>**21–28 Jan: −2% → 0%** (kept raise, wider hold): +£30. **29–31 Jan: hold** (P56 / +14%; both sets say hold; yesterday's "0% on 21–31 Jan" is narrowed).<br>**7–14 Feb: −2% → +3%** on kept (P12–P29 raise). The wider set says hold on 7–10 Feb, so this is the upper end (+£81).<br>**Total about +£202 list** (estimate; a-discount-cut, gated by t-p11-block2029-2311). |
| **EW13 / EW19** (not mapped) | 12 (0–11) | **EW13 tonight / Christmas (adults 2):** 23–26 £217.00 = **P67 / +1% kept (n 3)**, P67 / +29% wider (n 42); 24–27 £211 est. = P67 / +12%, P61 / +12%; 25–28 £215.33 = P50 / −16%, P59 / +13%. 1-bed-only: +19% to +49%.<br>**Not bookable because of min 3:** 23–24, 23–25, 25–27 and 26–28 (2-night cards est. £237–£243 = wider P52–P71). At adults 4, 23–25 is **P50 / +0% wider** (n 22).<br>**EW13 3–4 Jan £282 = P78 / +28% wider** (n 18); kept n 1 P0 / −3%.<br>**EW13 8–11 / 12–16 Feb £205.33 / £197.50 = P27 / −24%, P11 / −28% kept; P50 / −0%, P49 / −3% wider.**<br>**EW19 30 Dec £385 = P100 / +26% wider (n 4).** | 0 reviews (both) vs 4.81 (35.5) | next 7 EW13 **0%** / EW19 100% vs 56%; next 30 73% / 97% vs 40%; next 60 67% / 98% vs 30% | q 0.<br>**EW13 Christmas: `recommend(0.00, 0.56, P50–P67)` → fix-listing on both sets.** It is behind the market but not above P75, so **no price cut is supported.** The lever is min stay: **22–26 Dec min 3 → 2**, so 23–25, 24–26, 25–27 and 26–28 can book (a-eaglewharf-0212 / a-reyhan-2112, still not applied; not quantified).<br>**Tonight 23 Dec:** keep Reyhan's −10% (£184). A 1-night stay at min 1 would show about **£297** (0.8 × 184 + £150) = wider P89 / +66%, so a 1-night release sells on cleaning, not price.<br>**EW13 3 Jan:** hold +20% (`recommend` +5% on wider; the 1-night card is led by cleaning).<br>**EW13 Feb: `recommend(0.67, 0.30, P11–P27 kept / P49–P50 wider)` → raise +10%. Reyhan's −3% is not supported.** Minimum: 8–19 Feb −3% → 0% (12 n **£2,627 → about £2,708, +£81**). Upper: +10% (about £2,979, +£352). See a-reyhan-2112.<br>**EW19 30 Dec:** `recommend` +5% (P100, n 4). **Hold** (n 4 survivors, one-night orphan; the card is led by cleaning). |
| **P06 2BR** (numbers only) | 12 (0–3) | 24–27 Dec **£342.33 = P15 / −34% wider** (£516, n 13), kept n 1 P0 / −35%; 25–27 £369.50 = **P46 / −0%** (£370, n 13). 24–25 and 24–26: not bookable (min 3 on 24 Dec); 25 Dec is min 2. | 4.36 (14) vs 4.67 (35.5); −21.5 (`quality_premium` −0.124) | next 7 57% vs 56%; next 30 90% vs 39% | Numbers only; no proposal (policy intentional block; a-p06-reopen-0912). |
| **P14 1BR** (numbers only) | 12 (0–6) | Every stay is below min stay (3 / 4); room £565/n | Not on Airbnb; kept median 4.825 (24) | 0% vs 48% / 29% / 23% | **£565 = +122% to +131% vs the kept median (£245–£254), +81% to +217% vs wider (£178–£312).** Numbers only (policy special setup). |
| P17 1BR | 7 (0–6) | n/a | kept median 4.69 (56) | n/a (second account) | Reference set only (kept medians £162–£226). |
| P08 2BR | not searched | – | – | handback | Moot (policy). |

**PriceLabs Nearby Listings cross-check** (`market.csv` 23 Dec; room basis, all dates, mixed bands; context only):
- **P11** 2-BR P25 / P50 / P75 = £235 / £289 / £330. **All 46 open rooms (£144–£227) are under P25**, including Christmas (£218 / £227).
- **P05** 4-BR = £450 / £569 / £703. 31 of 32 open rooms are under P25; the exception is the 29 Dec gap-blocker at £2,181 (a-reyhan-0912).
- **SEG** 3-BR = £311 / £388 / £477. NYE rooms are £519–£674; 24 Jan–16 Feb: 20 of 24 under P25.
- **EW** 1-BR = £141 / £173 / £209. EW13 open rooms are £183–£273, all above P25; February is £210–£232.
- **P06** 2-BR = £328 / £422 / £530; the open 24–26 Dec rooms are £351–£383.

## What changed since 22 Dec (comp-central)
- **Moved by the engine, with no edit logged on any of my listings:**
  - **P11 Christmas −5%:** 24–26 Dec wider P93 → P81. The kept set went P100 → P67 because a cheap survivor appeared (kept median £273 → £198).
  - **P11 21 Jan −11%:** 18–21 Jan kept P25 → P14.
  - **P11 6 Jan +13%:** 6–8 Jan P40 / −7% → P33 / −3%.
- **Moved by the clock:** EW13 tonight's card went **£199 → £217/n**, because the lead-0 layer is 0.800 instead of 0.720. Kept P80 → P67, wider P63 → P67 / +29%.
- **Moved by the comps (survivor effects):**
  - EW13 25–28 Dec kept P50 / +1% → P50 / −16% (kept median £213 → £256);
  - SEG 29 Jan–2 Feb wider P20 → P8;
  - P05 12–16 Feb kept n 3 → 2 (P0 / −19% → −30%);
  - P06 25–27 Dec wider P38 / −13% → P46 / −0%;
  - EW19 30 Dec wider +38% → +26% (n 3 → 4).
- **Changed calls:**
  - **P11 21 Jan–6 Feb:** "−2% → 0% on 21–31 Jan" is now **21–28 Jan → 0%, and hold on 29–31 Jan**. 29 Jan–1 Feb is P56 / +14% kept and both sets say hold. P11 total +£214 → **+£202**.
  - **P05 revert:** 4–11 and 22–28 Jan (29–31 Jan are no longer open): **+£490** (was +£465).
  - **SEG** revert +£116 (was +£117); +10% NYE +£304 (unchanged); 24 Jan–16 Feb +£637 (was +£635).
  - **EW13 Feb minimum** +£81 (was +£82).
- **Unchanged:**
  - P11 Christmas hold;
  - P05 Valentine +10%;
  - EW13 Christmas: no cut, min 3 → 2;
  - EW13 3 Jan hold;
  - EW19 30 Dec hold;
  - P06 and P14 numbers only.
- **Comp set:** no replacement today (80 of 80 pages HTTP 200).
- **Yesterday's comp-central asks that the data shows were not applied:**
  - EW13 22–26 Dec min 3 → 2: **not applied** (still min 3);
  - EW13 February −3% → 0%: **not applied**;
  - P11 6–14 Jan / 15–20 Jan to 0%: **not applied**;
  - P05 January 0%: **not applied** (rooms moved only −0.5%, which is drift);
  - SEG NYE revert: **not applied** (31 Dec still 674);
  - P05 Valentine: **not applied**.
  - The source for all six is `get_user_logs`: 0 entries.

## Comp tables

**Source for every comp row:** Airbnb public search (airbnb.co.uk), checked 2026-12-23 06:59:29–07:04:50Z.
- Nightly = card total ÷ nights, after offers, cleaning included, taxes excluded.
- Rating (reviews) and sleeps come from each listing page (23 Dec 07:02:21–07:03:56Z). "n/a" = not returned in the search (booked or filtered).
- Every priced row is in `data/snapshots/2026-12-23/comps.csv` (tag `comp-central 2026-12-23`), with its URL, stay, adults and check time in `source`.
- EW4 = the same EW kept set at adults 4.
- EW13 room totals for stays that include 23 Dec use the PriceLabs `get_listing_prices` read (23 Dec £184, min 3), because prices.csv starts on 24 Dec.

### SEG

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 23 Dec | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Tue 29 Dec–Sat 2 Jan (4n) | Tue 29 Dec–Sun 3 Jan (5n) | Wed 30 Dec–Sun 3 Jan (4n) | Thu 31 Dec–Sun 3 Jan (3n) | Fri 1 Jan–Sun 3 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Sun 24 Jan–Wed 27 Jan (3n) | Sun 24 Jan–Thu 28 Jan (4n) | Fri 29 Jan–Tue 2 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1633989864851131941](https://www.airbnb.co.uk/rooms/1633989864851131941) | 0.35 | 3/6 | 4.88 (49) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £347 | £329 | £352 | n/a | cinema room, garden, Guest favourite |
| [1498503422089605343](https://www.airbnb.co.uk/rooms/1498503422089605343) | 0.43 | 3/7 | 4.84 (25) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £292 | £296 | £355 | £269 | £257 | n/a | £338 | ground floor, refurbished (title), Superhost |
| [6620546](https://www.airbnb.co.uk/rooms/6620546) | 0.62 | 3/6 | 4.92 (317) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £326 | £378 | n/a | 4-acre garden, Guest favourite, Superhost |
| [1548502477554034012](https://www.airbnb.co.uk/rooms/1548502477554034012) | 0.62 | 3/6 | 4.91 (35) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £335 | £340 | £335 | 2 bath, A/C, Guest favourite (title says sleeps 8; page capacity 6), Superhost |
| [52560423](https://www.airbnb.co.uk/rooms/52560423) | 0.8 | 3/6 | 4.9 (384) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite, Superhost |
| [1165719843393058533](https://www.airbnb.co.uk/rooms/1165719843393058533) | 0.82 | 3/6 | 4.82 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Little Venice (title), Superhost |
| [897028868119653426](https://www.airbnb.co.uk/rooms/897028868119653426) | 0.87 | 3/6 | 4.65 (23) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £374 | £374 | £397 | £363 | £346 | £346 | £356 | family home near Little Venice (title) |
| [1269544547244432855](https://www.airbnb.co.uk/rooms/1269544547244432855) | 0.89 | 3/6 | 4.71 (62) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £367 | £350 | £350 | £350 | A/C, rooftop (title) |
| [1064528274936916938](https://www.airbnb.co.uk/rooms/1064528274936916938) | 0.91 | 3/6 | 4.75 (28) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | £484 | £484 | £453 | £438 | £438 | £438 | by Paddington station (title) |
| [40810873](https://www.airbnb.co.uk/rooms/40810873) | 0.93 | 3/6 | 4.95 (92) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | penthouse, Little Venice (title), Superhost; ADDED 27 Nov replacing 1648663792586887168 (HTTP 410) |
| [1743011582189351056](https://www.airbnb.co.uk/rooms/1743011582189351056) | 0.92 | 3/7 | 4.9 (21) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £294 | near Little Venice & tube (title), Superhost; ADDED 29 Nov replacing 11056472 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | – (0) | £374 (3) | £374 (3) | £397 (3) | £363 (5) | £335 (7) | £351 (6) | £344 (6) | |
| Wider: 3 bed, ≥10 reviews, ≤1.0 km (n) | | | | £388 (1) | – (0) | – (0) | – (0) | – (0) | £633 (1) | – (0) | £275 (10) | £292 (8) | £359 (6) | £292 (17) | £278 (22) | £351 (12) | £306 (17) | |
| 3-bed ≤1.0 km incl. new/unrated (n) | | | | £498 (9) | £1,002 (3) | £851 (6) | £677 (9) | £815 (6) | £708 (7) | £1,002 (3) | £301 (22) | £323 (20) | £384 (16) | £355 (35) | £334 (42) | £364 (31) | £337 (40) | |
| **SEG: room total (status)** | | | | £1,062 (not open (Booked/Booked (Check-In))) | £1,325 (not bookable (min 4 on arrival)) | £2,524 (open) | £3,043 (open) | £2,374 (open) | £1,718 (open) | £1,044 (open) | £639 (not open (Booked)) | £644 (not open (Booked)) | £595 (not open (Booked)) | £737 (not bookable (min 4 on arrival)) | £992 (open) | £1,153 (open) | £1,185 (open) | PriceLabs/Smoobu prices.csv 23 Dec |
| **SEG: comparable /n** | | | | – | – | £496 obs | £471 obs | £469 obs | £467 obs | £458 obs | – | – | – | – | £220 obs | £249 obs | £255 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| SEG: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | – | P0 / -34% | P0 / -29% | P0 / -26% | |
| SEG: pct / vs wider | | | | – | – | – | – | – | P0 / -26% | – | – | – | – | – | P27 / -21% | P8 / -29% | P35 / -17% | |
| SEG: pct / vs 3-bed band | | | | – | – | P17 / -42% | P11 / -30% | P17 / -42% | P14 / -34% | P33 / -54% | – | – | – | – | P14 / -34% | P3 / -32% | P20 / -24% | |

### P05

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 23 Dec | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Wed 30 Dec (1n) | Tue 29 Dec–Thu 31 Dec (2n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Mon 4 Jan–Tue 12 Jan (8n) | Thu 7 Jan–Mon 11 Jan (4n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Thu 21 Jan–Sun 24 Jan (3n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Mon 25 Jan–Thu 28 Jan (3n) | Mon 25 Jan–Fri 29 Jan (4n) | Tue 2 Feb–Sat 6 Feb (4n) | Fri 12 Feb–Tue 16 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1610095240357069208](https://www.airbnb.co.uk/rooms/1610095240357069208) | 0.56 | 4/8 | 4.13 (15) | n/a | n/a | n/a | £377 | £331 | £327 | £374 | £399 | £450 | n/a | £450 | n/a | n/a | n/a | n/a | £410 | £390 | £427 | n/a | parking listed |
| [1606112160333193293](https://www.airbnb.co.uk/rooms/1606112160333193293) | 0.55 | 4/8 | 4.24 (17) | n/a | n/a | n/a | £367 | £321 | £317 | £363 | £389 | £439 | £391 | £391 | £351 | £391 | £351 | £351 | £351 | £331 | n/a | £516 | parking listed, balcony/patio/terrace |
| [912053248917940403](https://www.airbnb.co.uk/rooms/912053248917940403) | 0.78 | 4/8 | 4.97 (31) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift, Park view, Guest favourite |
| [1363636555926649515](https://www.airbnb.co.uk/rooms/1363636555926649515) | 1.23 | 4/8 | 3.93 (14) | £400 | n/a | n/a | £383 | £364 | £362 | £375 | £383 | £400 | £400 | £400 | £383 | £400 | £383 | £383 | £383 | £375 | £375 | n/a | balcony/patio/terrace |
| [1639043256346803626](https://www.airbnb.co.uk/rooms/1639043256346803626) | 0.94 | 4/8 | 4.89 (37) | n/a | n/a | n/a | n/a | n/a | n/a | £455 | £455 | n/a | £529 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £680 | Superhost, parking listed, balcony/patio/terrace (house) |
| [1481043902711346984](https://www.airbnb.co.uk/rooms/1481043902711346984) | 1.16 | 4/8 | 4.76 (17) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £484 | £497 | £500 | £474 | n/a | £448 | £407 | £408 | £401 | n/a | n/a | added 18 Nov |
| **Kept median (n)** | | | | £400 (1) | – (0) | – (0) | £377 (3) | £331 (3) | £327 (3) | £374 (4) | £394 (4) | £444 (4) | £448 (4) | £425 (4) | £383 (3) | £395 (2) | £383 (3) | £383 (3) | £396 (4) | £382 (4) | £401 (2) | £598 (2) | |
| Wider: 4 bed, ≥10 reviews, ≤1.25 km (n) | | | | £400 (1) | – (0) | – (0) | £380 (6) | £348 (6) | £344 (6) | £375 (7) | £394 (8) | £402 (7) | £400 (7) | £395 (8) | £383 (7) | £395 (6) | £383 (7) | £367 (8) | £367 (10) | £353 (10) | £427 (3) | £450 (5) | |
| **P05: room total (status)** | | | | £1,172 (not open (Booked)) | £2,181 (open) | £2,811 (not open (Booked (Check-In))) | £1,161 (open) | £2,776 (open) | £3,172 (open) | £1,615 (open) | £1,219 (open) | £798 (open) | £757 (not open (Booked)) | £765 (not open (Booked)) | £1,132 (open) | £736 (not bookable (min 3 on arrival)) | £1,076 (open) | £1,013 (open) | £1,023 (open) | £1,386 (open) | £1,576 (open) | £1,644 (open) | PriceLabs/Smoobu prices.csv 23 Dec |
| **P05: comparable /n** | | | | – | £1,864 obs | – | £361 obs | £331 obs | £328 obs | £358 obs | £376 obs | £403 obs | – | – | £405 obs | – | £388 obs | £369 obs | £372 obs | £361 obs | £404 obs | £419 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P05: pct / vs kept | | | | – | – | – | P0 / -4% | P33 / +0% | P67 / +0% | P0 / -4% | P0 / -4% | P25 / -9% | – | – | P67 / +6% | – | P67 / +1% | P33 / -4% | P25 / -6% | P25 / -6% | P50 / +1% | P0 / -30% | |
| P05: pct / vs wider | | | | – | – | – | P17 / -5% | P33 / -5% | P50 / -5% | P14 / -4% | P25 / -4% | P57 / +0% | – | – | P57 / +6% | – | P57 / +1% | P50 / +0% | P50 / +1% | P50 / +2% | P33 / -5% | P20 / -7% | |

### P11

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 23 Dec | Wed 23 Dec–Fri 25 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sat 26 Dec (2n) | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Sun 3 Jan–Tue 5 Jan (2n) | Sun 3 Jan–Wed 6 Jan (3n) | Mon 4 Jan–Thu 7 Jan (3n) | Mon 4 Jan–Mon 11 Jan (7n) | Wed 6 Jan–Fri 8 Jan (2n) | Fri 8 Jan–Mon 11 Jan (3n) | Sun 10 Jan–Tue 12 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Tue 12 Jan–Thu 14 Jan (2n) | Wed 13 Jan–Sat 16 Jan (3n) | Thu 14 Jan–Sat 16 Jan (2n) | Fri 15 Jan–Mon 18 Jan (3n) | Mon 18 Jan–Wed 20 Jan (2n) | Mon 18 Jan–Thu 21 Jan (3n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Fri 22 Jan–Mon 25 Jan (3n) | Sun 24 Jan–Wed 27 Jan (3n) | Fri 29 Jan–Mon 1 Feb (3n) | Mon 1 Feb–Sun 7 Feb (6n) | Sun 7 Feb–Wed 10 Feb (3n) | Fri 12 Feb–Mon 15 Feb (3n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1542815721953379556](https://www.airbnb.co.uk/rooms/1542815721953379556) | 0.4 | 2/6 | 4.63 (32) | n/a | n/a | n/a | n/a | n/a | £296 | £272 | £272 | £244 | £296 | £286 | £316 | £316 | £316 | £292 | £316 | n/a | £316 | £292 | £316 | £316 | £292 | £292 | n/a | n/a | £445 | £441 | lift, balcony/patio/terrace |
| [2557770](https://www.airbnb.co.uk/rooms/2557770) | 0.31 | 2/6 | 4.73 (187) | n/a | n/a | n/a | n/a | n/a | £325 | £288 | £247 | n/a | £262 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £262 | £247 | £262 | £268 | £253 | £253 | n/a | n/a | £251 | £297 | none listed |
| [1543632408013225027](https://www.airbnb.co.uk/rooms/1543632408013225027) | 0.32 | 2/6 | 4.46 (13) | n/a | n/a | n/a | n/a | n/a | £262 | £237 | n/a | £210 | n/a | £251 | n/a | £282 | £282 | £258 | £282 | n/a | £294 | £274 | £306 | £306 | £281 | £281 | £281 | £285 | n/a | £406 | lift |
| [1159915905276842600](https://www.airbnb.co.uk/rooms/1159915905276842600) | 0.43 | 2/5 | 4.69 (71) | n/a | n/a | n/a | n/a | n/a | £362 | £317 | £267 | £246 | £288 | £300 | £288 | £288 | £288 | £267 | £288 | £367 | £438 | n/a | £438 | £438 | £417 | £417 | £417 | n/a | £367 | £367 | none listed |
| [1542960049319560709](https://www.airbnb.co.uk/rooms/1542960049319560709) | 0.49 | 2/5 | 4.5 (14) | n/a | n/a | n/a | n/a | n/a | £252 | £221 | £208 | £180 | £232 | n/a | £250 | £250 | £250 | £225 | £250 | £254 | £292 | £268 | £292 | £423 | £381 | £336 | £382 | £350 | £410 | £406 | none listed |
| [1675590787835266115](https://www.airbnb.co.uk/rooms/1675590787835266115) | 0.5 | 2/5 | 4.73 (15) | £333 | £303 | £333 | £333 | n/a | n/a | n/a | £330 | £296 | £360 | £330 | £360 | n/a | £360 | £330 | £360 | £330 | £360 | £330 | £360 | £360 | £330 | £330 | £330 | £300 | £330 | £330 | balcony/patio/terrace |
| [1480693526878012391](https://www.airbnb.co.uk/rooms/1480693526878012391) | 0.56 | 2/5 | 4.48 (29) | £172 | £165 | £198 | n/a | n/a | £262 | £242 | £242 | £198 | £262 | £242 | £262 | £262 | n/a | £242 | £262 | £242 | £262 | £242 | £262 | £262 | £242 | £242 | £242 | £321 | £342 | £342 | none listed |
| [1263490105174331990](https://www.airbnb.co.uk/rooms/1263490105174331990) | 0.08 | 2/6 | 4.4 (68) | £146 | £151 | £160 | n/a | n/a | £112 | n/a | £127 | n/a | n/a | n/a | n/a | n/a | n/a | £144 | £151 | £141 | £126 | n/a | £141 | n/a | n/a | n/a | £141 | n/a | n/a | n/a | none listed |
| [1090528454481682946](https://www.airbnb.co.uk/rooms/1090528454481682946) | 0.08 | 2/5 | 4.7 (90) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £160 | n/a | £163 | n/a | £160 | n/a | n/a | n/a | £160 | n/a | n/a | n/a | n/a | n/a | £151 | n/a | n/a | n/a | none listed |
| [654396087724294901](https://www.airbnb.co.uk/rooms/654396087724294901) | 0.13 | 2/5 | 4.69 (75) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £102 | n/a | n/a | n/a | n/a | n/a | n/a | £163 | n/a | n/a | n/a | n/a | n/a | n/a | £201 | £173 | n/a | n/a | Superhost, lift |
| [1568808216094734994](https://www.airbnb.co.uk/rooms/1568808216094734994) | 0.16 | 2/6 | 4.59 (44) | n/a | n/a | n/a | n/a | n/a | £190 | n/a | n/a | n/a | n/a | £192 | n/a | n/a | £173 | £178 | n/a | £207 | £173 | £163 | £173 | n/a | n/a | £186 | £228 | £225 | £233 | £240 | balcony/patio/terrace |
| [1515051936255130803](https://www.airbnb.co.uk/rooms/1515051936255130803) | 0.19 | 2/6 | 4.76 (34) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £270 | n/a | n/a | £270 | £270 | n/a | £270 | n/a | £270 | n/a | £270 | £270 | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| **Kept median (n)** | | | | £172 (3) | £165 (3) | £198 (3) | £333 (1) | – (0) | £262 (8) | £257 (6) | £247 (7) | £227 (6) | £262 (9) | £268 (6) | £275 (6) | £276 (6) | £276 (8) | £250 (8) | £276 (8) | £242 (7) | £270 (11) | £268 (7) | £281 (10) | £311 (8) | £292 (7) | £287 (8) | £242 (9) | £293 (6) | £342 (7) | £354 (8) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £238 (14) | £233 (10) | £248 (16) | £326 (5) | £440 (7) | £252 (35) | £240 (34) | £242 (39) | £234 (35) | £263 (31) | £261 (33) | £256 (36) | £256 (36) | £260 (39) | £240 (41) | £264 (36) | £258 (34) | £216 (43) | £245 (46) | £260 (39) | £288 (31) | £278 (51) | £240 (48) | £267 (47) | £250 (40) | £259 (44) | £319 (43) | |
| **P11: room total (status)** | | | | no price data | no price data | £445 (open) | £475 (not open (Booked (Check-In))) | £636 (not open (Booked)) | £321 (open) | £484 (open) | £482 (open) | £1,096 (open) | £313 (open) | £462 (open) | £288 (open) | £292 (open) | £297 (open) | £470 (open) | £321 (open) | £490 (open) | £296 (not bookable (min 3 on arrival)) | £459 (open) | £314 (not bookable (min 3 on arrival)) | £415 (not bookable (min 3 on arrival)) | £599 (open) | £527 (open) | £589 (open) | £1,081 (not open (Booked/Booked (Check-In))) | £567 (open) | £639 (open) | PriceLabs/Smoobu prices.csv 23 Dec |
| **P11: comparable /n** | | | | – | – | £330 list | – | – | £259 list | £235 list | £234 list | £201 list | £254 list | £227 list | £240 list | £242 list | £245 list | £230 list | £259 list | £238 list | – | £226 list | – | – | £279 list | £252 list | £275 list | – | £267 list | £295 list | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P11: pct / vs kept | | | | – | – | P67 / +67% | – | – | P38 / -1% | P17 / -8% | P29 / -5% | P33 / -11% | P33 / -3% | P17 / -16% | P17 / -13% | P0 / -12% | P25 / -11% | P38 / -8% | P25 / -6% | P43 / -2% | – | P14 / -16% | – | – | P29 / -4% | P25 / -12% | P56 / +14% | – | P29 / -22% | P12 / -17% | |
| P11: pct / vs wider | | | | – | – | P81 / +33% | – | – | P54 / +3% | P44 / -2% | P46 / -3% | P34 / -14% | P39 / -3% | P24 / -13% | P44 / -6% | P44 / -6% | P44 / -6% | P37 / -4% | P42 / -2% | P29 / -8% | – | P33 / -8% | – | – | P53 / +0% | P54 / +5% | P55 / +3% | – | P52 / +3% | P44 / -8% | |

### EW

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 23 Dec | Wed 23 Dec–Thu 24 Dec (1n) | Wed 23 Dec–Fri 25 Dec (2n) | Wed 23 Dec–Sat 26 Dec (3n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 25 Dec–Mon 28 Dec (3n) | Sat 26 Dec–Mon 28 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Mon 8 Feb–Thu 11 Feb (3n) | Fri 12 Feb–Tue 16 Feb (4n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | £304 | n/a | £216 | n/a | £352 | £320 | n/a | £434 | n/a | n/a | n/a | n/a | n/a | £305 | £300 | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £291 | £262 | £262 | £262 | £252 | £247 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (28) | n/a | n/a | n/a | n/a | n/a | £179 | £188 | n/a | n/a | n/a | £122 | n/a | n/a | £130 | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | £161 | £142 | £146 | £168 | n/a | n/a | n/a | n/a | n/a | £171 | £171 | £197 | £167 | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | n/a | n/a | n/a | £188 | n/a | £191 | n/a | n/a | n/a | n/a | n/a | £188 | £199 | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £280 | £280 | n/a | £270 | £265 | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | £234 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £170 | n/a | n/a | £188 | £191 | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | n/a | £330 | £330 | £350 | £330 | £350 | n/a | n/a | n/a | £292 | £292 | £292 | £283 | £273 | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £269 | £301 | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £324 | £324 | £324 | £350 | £337 | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £271 | £249 | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £260 | £260 | £260 | £315 | £307 | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £237 | £237 | £237 | £231 | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £750 | £1,000 | n/a | £176 | £176 | n/a | £176 | £206 | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (4) | £223 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £269 (2) | £161 (1) | £216 (3) | £188 (3) | £350 (3) | £256 (4) | £269 (2) | £434 (1) | – (0) | £291 (1) | £261 (8) | £262 (7) | £261 (6) | £270 (11) | £273 (9) | |
| Wider: 1–2 bed, ≥10 reviews, ≤1.0 km (n) | | | | £180 (18) | £165 (28) | £168 (42) | £188 (33) | £199 (30) | £191 (22) | £234 (21) | £320 (11) | £306 (4) | £220 (18) | £182 (65) | £195 (72) | £196 (61) | £206 (94) | £204 (85) | |
| Wider 1-bed only (n) | | | | £159 (15) | £138 (18) | £146 (28) | £148 (20) | £168 (21) | £181 (16) | £188 (13) | £280 (6) | – (0) | £119 (10) | £145 (35) | £150 (37) | £149 (36) | £162 (50) | £165 (50) | |
| **EW13: room total (status)** | | | | £184 (not bookable (min 3 on arrival)) | £404 (not bookable (min 3 on arrival)) | £626 (open) | £671 (open) | £451 (not bookable (min 3 on arrival)) | £688 (open) | £466 (not bookable (min 3 on arrival)) | £558 (not open (Booked/Booked (Check-In))) | £278 (not open (Booked)) | £183 (open) | £477 (not open (Booked)) | £481 (not open (Booked)) | £449 (not open (Booked)) | £646 (open) | £888 (open) | PriceLabs/Smoobu prices.csv 23 Dec |
| **EW13: comparable /n** | | | | – | – | £217 obs | £211 est. | – | £215 obs | – | – | – | £282 obs | – | – | – | £205 obs | £198 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13: pct / vs kept | | | | – | – | P67 / +1% | P67 / +12% | – | P50 / -16% | – | – | – | P0 / -3% | – | – | – | P27 / -24% | P11 / -28% | |
| EW13: pct / vs wider | | | | – | – | P67 / +29%; 1-bed +49% | P61 / +12%; 1-bed +43% | – | P59 / +13%; 1-bed +19% | – | – | – | P78 / +28%; 1-bed +137% | – | – | – | P50 / -0%; 1-bed +27% | P49 / -3%; 1-bed +20% | |
| **EW19: room total (status)** | | | | no price data | no price data | no price data | £788 (not open (Booked)) | £530 (not open (Booked)) | £795 (not open (Booked)) | £534 (not open (Booked)) | £689 (not open (Booked)) | £326 (open) | £215 (not open (Booked)) | £467 (not open (Booked)) | £471 (not open (Booked)) | £527 (not open (Booked)) | £799 (not open (Booked)) | £1,098 (not open (Booked)) | PriceLabs/Smoobu prices.csv 23 Dec |
| **EW19: comparable /n** | | | | – | – | – | – | – | – | – | – | £385 obs | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | |
| EW19: pct / vs wider | | | | – | – | – | – | – | – | – | – | P100 / +26% | – | – | – | – | – | – | |

### EW4

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 23 Dec | Wed 23 Dec–Thu 24 Dec (1n) | Wed 23 Dec–Fri 25 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Wed 30 Dec–Thu 31 Dec (1n) | Sun 3 Jan–Mon 4 Jan (1n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1250512672064107419](https://www.airbnb.co.uk/rooms/1250512672064107419) | 0.66 | 1/6 | 4.92 (49) | £338 | £260 | £318 | £386 | n/a | n/a | lift, 'great view' (title), Guest favourite, Superhost |
| [908023029198584073](https://www.airbnb.co.uk/rooms/908023029198584073) | 0.18 | 1/4 | 4.93 (29) | n/a | n/a | n/a | n/a | n/a | £341 | Peloton (title), Guest favourite, Superhost |
| [1591951958807740931](https://www.airbnb.co.uk/rooms/1591951958807740931) | 0.54 | 1/4 | 4.79 (28) | n/a | n/a | £175 | £190 | n/a | n/a | sleeps 4 (title), Superhost |
| [1497778940378931365](https://www.airbnb.co.uk/rooms/1497778940378931365) | 0.68 | 1/4 | 4.76 (17) | n/a | £161 | £146 | £168 | n/a | n/a | near Regent's Canal (title), Superhost |
| [21604001](https://www.airbnb.co.uk/rooms/21604001) | 0.62 | 1/4 | 4.83 (70) | n/a | n/a | £228 | n/a | n/a | n/a | 2 min to Old Street (title) |
| [1177548305209865323](https://www.airbnb.co.uk/rooms/1177548305209865323) | 0.17 | 2/6 | 4.59 (73) | n/a | n/a | n/a | n/a | n/a | n/a | Old Street (title) |
| [1334184983505020614](https://www.airbnb.co.uk/rooms/1334184983505020614) | 0.22 | 2/5 | 4.82 (38) | £234 | n/a | n/a | n/a | n/a | n/a | next to Shoreditch Park (title), Superhost |
| [1460307647966165190](https://www.airbnb.co.uk/rooms/1460307647966165190) | 0.09 | 2/6 | 4.82 (11) | n/a | £350 | £330 | £350 | n/a | n/a | parking (title), Superhost |
| [1315190565407426549](https://www.airbnb.co.uk/rooms/1315190565407426549) | 0.51 | 2/6 | 4.8 (41) | n/a | n/a | n/a | n/a | n/a | n/a | loft, panoramic views (title) |
| [1257933263893456479](https://www.airbnb.co.uk/rooms/1257933263893456479) | 0.18 | 2/4 | 4.64 (33) | n/a | n/a | n/a | n/a | n/a | n/a | balcony and view (title) |
| [1173817458872246465](https://www.airbnb.co.uk/rooms/1173817458872246465) | 0.19 | 2/4 | 4.61 (18) | n/a | n/a | n/a | n/a | n/a | n/a | on the canal (title), Veeve-managed |
| [27434288](https://www.airbnb.co.uk/rooms/27434288) | 0.37 | 2/4 | 4.93 (186) | n/a | n/a | n/a | n/a | n/a | n/a | penthouse (title), 185+ reviews, Superhost |
| [1737611669891687343](https://www.airbnb.co.uk/rooms/1737611669891687343) (peer) | 0.01 | 1/5 | 5 (8) | n/a | n/a | n/a | n/a | n/a | n/a | SAME PIN, pool table; <10 reviews: peer only, Superhost |
| [1749995046222715731](https://www.airbnb.co.uk/rooms/1749995046222715731) (peer) | 0.04 | 1/6 | 5 (6) | n/a | n/a | n/a | n/a | £1,000 | n/a | SAME PIN, snooker; <10 reviews: peer only |
| [1794531780314498444](https://www.airbnb.co.uk/rooms/1794531780314498444) (peer) | 0.04 | 1/5 | 5 (4) | £223 | n/a | n/a | n/a | n/a | n/a | 0.04 km, pool table; <10 reviews: peer only, Superhost |
| **Kept median (n)** | | | | £286 (2) | £260 (3) | £228 (5) | £270 (4) | – (0) | £341 (1) | |
| Wider: 1 bed, ≥10 reviews, ≤1.0 km (n) | | | | £272 (11) | £236 (22) | £273 (20) | £289 (16) | £309 (4) | £286 (8) | |
| **EW13@4: room total (status)** | | | | £184 (not bookable (min 3 on arrival)) | £404 (not bookable (min 3 on arrival)) | £671 (open) | £451 (not bookable (min 3 on arrival)) | £278 (not open (Booked)) | £183 (open) | PriceLabs/Smoobu prices.csv 23 Dec |
| **EW13@4: comparable /n** | | | | – | – | £241 obs | – | – | £312 obs | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW13@4: pct / vs kept | | | | – | – | P60 / +6% | – | – | P0 / -8% | |
| EW13@4: pct / vs wider | | | | – | – | P35 / -12%; 1-bed +9% | – | – | P62 / +9%; 1-bed +19% | |
| **EW19@4: room total (status)** | | | | no price data | no price data | £788 (not open (Booked)) | £530 (not open (Booked)) | £326 (open) | £215 (not open (Booked)) | PriceLabs/Smoobu prices.csv 23 Dec |
| **EW19@4: comparable /n** | | | | – | – | – | – | £415 obs | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| EW19@4: pct / vs kept | | | | – | – | – | – | – | – | |
| EW19@4: pct / vs wider | | | | – | – | – | – | P100 / +34% | – | |

### P06

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 23 Dec | Thu 24 Dec–Fri 25 Dec (1n) | Thu 24 Dec–Sat 26 Dec (2n) | Thu 24 Dec–Sun 27 Dec (3n) | Fri 25 Dec–Sun 27 Dec (2n) | Fri 25 Dec–Mon 28 Dec (3n) | Tue 29 Dec–Thu 31 Dec (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|
| [1700204078606711134](https://www.airbnb.co.uk/rooms/1700204078606711134) | 0.16 | 2/5 | 4.67 (15) | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, lift |
| [744585770789956203](https://www.airbnb.co.uk/rooms/744585770789956203) | 0.56 | 2/5 | 4.73 (26) | n/a | £350 | n/a | n/a | n/a | n/a | Superhost |
| [1399094207699964827](https://www.airbnb.co.uk/rooms/1399094207699964827) | 0.87 | 2/7 | 4.61 (41) | n/a | n/a | n/a | n/a | n/a | n/a | lift, parking listed |
| [1420126228540342938](https://www.airbnb.co.uk/rooms/1420126228540342938) | 0.89 | 2/6 | 4.35 (26) | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [1273781636585601427](https://www.airbnb.co.uk/rooms/1273781636585601427) | 0.93 | 2/7 | 4.71 (55) | n/a | n/a | n/a | n/a | n/a | n/a | lift |
| [917140285217729256](https://www.airbnb.co.uk/rooms/917140285217729256) | 1.0 | 2/5 | 4.59 (22) | n/a | £498 | £524 | n/a | n/a | n/a | lift |
| [1259401393497276633](https://www.airbnb.co.uk/rooms/1259401393497276633) | 0.11 | 2/6 | 4.38 (13) | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [1315177393080154583](https://www.airbnb.co.uk/rooms/1315177393080154583) | 0.11 | 2/5 | 4.67 (30) | n/a | n/a | n/a | n/a | n/a | n/a | none listed |
| [673753763892997438](https://www.airbnb.co.uk/rooms/673753763892997438) | 0.42 | 2/5 | 4.85 (55) | n/a | n/a | n/a | n/a | n/a | £714 | Guest favourite |
| [1018722159796386217](https://www.airbnb.co.uk/rooms/1018722159796386217) | 0.67 | 2/6 | 4.88 (90) | n/a | n/a | n/a | n/a | n/a | n/a | parking listed |
| [1359564141963961112](https://www.airbnb.co.uk/rooms/1359564141963961112) | 0.76 | 2/5 | 4.67 (60) | n/a | n/a | n/a | n/a | n/a | n/a | near Edgware Rd & Marylebone stations (title); ADDED 6 Dec replacing 1452940332365117153 (page HTTP 410 = inactive) |
| [1334694419968887033](https://www.airbnb.co.uk/rooms/1334694419968887033) | 0.49 | 2/5 | 4.68 (56) | n/a | £272 | n/a | n/a | n/a | n/a | Luxury 2-bed (title); ADDED 22 Dec replacing 854346637654279747 (page HTTP 410 = inactive) |
| **Kept median (n)** | | | | – (0) | £350 (3) | £524 (1) | – (0) | – (0) | £714 (1) | |
| Wider: 2 bed, ≥10 reviews, ≤1.25 km (n) | | | | £415 (13) | £373 (26) | £516 (13) | £370 (13) | £474 (4) | £647 (6) | |
| **P06: room total (status)** | | | | £351 (not bookable (min 3 on arrival)) | £712 (not bookable (min 3 on arrival)) | £1,095 (open) | £744 (open) | £1,180 (not open (Booked (Check-In))) | £948 (not open (Booked)) | PriceLabs/Smoobu prices.csv 23 Dec |
| **P06: comparable /n** | | | | – | – | £342 obs | £370 obs | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P06: pct / vs kept | | | | – | – | P0 / -35% | – | – | – | |
| P06: pct / vs wider | | | | – | – | P15 / -34% | P46 / -0% | – | – | |

### P14

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 23 Dec | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1248499039857613537](https://www.airbnb.co.uk/rooms/1248499039857613537) | 0.82 | 1/4 | 4.38 (32) | n/a | n/a | n/a | n/a | £178 | £178 | £252 | £252 | £252 | none listed |
| [1039993866991009459](https://www.airbnb.co.uk/rooms/1039993866991009459) | 0.84 | 1/4 | 4.67 (48) | n/a | n/a | n/a | n/a | £278 | £278 | £278 | n/a | n/a | parking listed |
| [1513597702759149270](https://www.airbnb.co.uk/rooms/1513597702759149270) | 0.96 | 1/3 | 5 (21) | £304 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1405104068242896146](https://www.airbnb.co.uk/rooms/1405104068242896146) | 0.97 | 1/4 | 4.73 (48) | n/a | n/a | n/a | n/a | £248 | £248 | n/a | n/a | n/a | none listed |
| [1477465073811441968](https://www.airbnb.co.uk/rooms/1477465073811441968) | 0.98 | 1/4 | 4.47 (19) | n/a | n/a | £302 | £248 | £248 | £248 | £248 | £248 | £248 | none listed |
| [1459390808864489268](https://www.airbnb.co.uk/rooms/1459390808864489268) | 1.0 | 1/3 | 4.93 (14) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, Guest favourite |
| [1435253477626754812](https://www.airbnb.co.uk/rooms/1435253477626754812) | 0.22 | 1/4 | 4.72 (29) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | £264 | n/a | balcony/patio/terrace |
| [1075245497252121738](https://www.airbnb.co.uk/rooms/1075245497252121738) | 0.38 | 1/4 | 4.92 (38) | n/a | n/a | n/a | £308 | £308 | £308 | £308 | n/a | n/a | Superhost, Canal view, City skyline view, Garden view, Guest favourite |
| [1688600915462932837](https://www.airbnb.co.uk/rooms/1688600915462932837) | 0.46 | 1/3 | 5 (23) | n/a | n/a | £206 | n/a | n/a | n/a | n/a | n/a | n/a | Guest favourite |
| [1659680062193836633](https://www.airbnb.co.uk/rooms/1659680062193836633) | 0.65 | 1/4 | 4.96 (25) | n/a | n/a | n/a | £225 | £200 | £212 | £200 | £200 | £225 | Guest favourite |
| [1460955085260023644](https://www.airbnb.co.uk/rooms/1460955085260023644) | 0.83 | 1/3 | 4.94 (18) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, parking listed, balcony/patio/terrace, Guest favourite |
| [1595613237427991150](https://www.airbnb.co.uk/rooms/1595613237427991150) | 1.0 | 1/3 | 4.59 (17) | £186 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | balcony/patio/terrace |
| **Kept median (n)** | | | | £246 (2) | – (0) | £254 (2) | £248 (3) | £248 (6) | £248 (6) | £252 (5) | £250 (4) | £248 (3) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £262 (4) | £312 (1) | £292 (6) | £248 (10) | £200 (20) | £248 (17) | £178 (23) | £223 (15) | £222 (14) | |
| **P14: room total (status)** | | | | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 3 on arrival)) | £1,130 (not bookable (min 4 on arrival)) | PriceLabs/Smoobu prices.csv 23 Dec |
| **P14: comparable /n** | | | | – | – | – | – | – | – | – | – | – | obs = own Airbnb card; est. = card model; list = Smoobu ×1.15 + £149/n; room = Smoobu room |
| P14: pct / vs kept | | | | – | – | – | – | – | – | – | – | – | |
| P14: pct / vs wider | | | | – | – | – | – | – | – | – | – | – | |

### P17

| Airbnb id | Dist km | Bed/Sleeps | Rating (reviews) 23 Dec | Fri 25 Dec–Sun 27 Dec (2n) | Tue 29 Dec–Thu 31 Dec (2n) | Fri 1 Jan–Sun 3 Jan (2n) | Fri 8 Jan–Sun 10 Jan (2n) | Mon 11 Jan–Wed 13 Jan (2n) | Thu 14 Jan–Sat 16 Jan (2n) | Mon 18 Jan–Wed 20 Jan (2n) | Tue 19 Jan–Thu 21 Jan (2n) | Fri 22 Jan–Sun 24 Jan (2n) | Differentiators |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [836419796998711919](https://www.airbnb.co.uk/rooms/836419796998711919) | 0.7 | 1/3 | 4.5 (22) | £204 | n/a | n/a | £156 | £156 | £156 | £176 | n/a | £176 | lift |
| [1182369331195783741](https://www.airbnb.co.uk/rooms/1182369331195783741) | 0.29 | 1/4 | 4.93 (56) | n/a | n/a | n/a | n/a | £182 | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1304473419588771105](https://www.airbnb.co.uk/rooms/1304473419588771105) | 1.31 | 1/4 | 4.54 (28) | n/a | n/a | £240 | £194 | £194 | n/a | £194 | n/a | £194 | none listed |
| [1242000869201075198](https://www.airbnb.co.uk/rooms/1242000869201075198) | 0.3 | 1/4 | 4.88 (94) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | Superhost, Guest favourite |
| [1537937424523813717](https://www.airbnb.co.uk/rooms/1537937424523813717) | 0.68 | 1/5 | 4.69 (70) | n/a | n/a | n/a | n/a | £158 | £172 | £175 | £181 | £192 | lift |
| [975294297333089697](https://www.airbnb.co.uk/rooms/975294297333089697) | 1.38 | 1/3 | 4.43 (175) | n/a | n/a | n/a | n/a | £82 | n/a | n/a | n/a | n/a | parking listed |
| [1582737718080351704](https://www.airbnb.co.uk/rooms/1582737718080351704) | 1.0 | 1/3 | 4.74 (34) | £200 | n/a | £212 | n/a | £165 | £177 | £164 | n/a | £192 | none listed |
| **Kept median (n)** | | | | £202 (2) | – (0) | £226 (2) | £175 (2) | £162 (6) | £172 (3) | £176 (4) | £181 (1) | £192 (4) | |
| Wider: 1 bed, ≥10 reviews, ≤1.25 km (n) | | | | £200 (4) | £312 (1) | £235 (7) | £136 (8) | £152 (11) | £164 (8) | £153 (11) | £154 (7) | £188 (10) | |

Data gaps:
- **Booking.com live prices: NOT CHECKED** (no bot-check bypass).
  - P11 is compared at list (Smoobu × 1.15 + £149 ÷ n), before derived plans and stacked promotions. The 1–7 Feb booking shows the real paid level is far lower (0.649 × list).
  - SEG Booking.com is NOT CHECKED.
- **P11 23 Dec (tonight) and the 23–25 / 23–26 Dec stays have no price:** prices.csv starts on 24 Dec, and I spent no PriceLabs call on P11 23 Dec.
- **No cause was read for the P11 engine moves** (Christmas −5%, 6 Jan +13%, 21 Jan −11%). A `reason` call was not made.
- **EW13 / EW19 22 Dec sold or not, and EW13 23 Dec in Smoobu:** NOT CHECKED (Smoobu GET not in my tools). EW13 23 Dec is unsold per PriceLabs and still on Airbnb at 07:03Z.
- **Overrides were read only for P11.** For SEG, P05, EW13, EW19 and P06, today's DSOs are inferred from 0 log entries plus earlier sections.
- **Thin samples:**
  - SEG NYE: rated n 0–1; the band includes unrated listings.
  - P05: kept n 2–4 (Valentine n 2).
  - P11 Christmas: kept n 3.
  - EW13 Christmas: kept n 3–4; 3 Jan kept n 1.
  - EW19 30 Dec: wider n 4.
  - P06: kept n 0–3.
- **Survivor bias:** comps are whatever is still bookable on 23 Dec. This matters most for P11 Christmas (kept median £273 → £198 overnight), EW13 25–28 Dec and SEG NYE.
- **Estimates:** all "no DSO" and +% figures, and all £ impacts. These are list room, before channel layers and stay discounts.
  - P05 uses the card model (0.765 × room + £195 inside 28 days).
  - EW13 24–27 Dec (adults 2) uses 0.72 × room + £150 (own card not returned).
  - The EW13 1- and 2-night figures use 0.80 / 0.72.
- **Not covered:**
  - P17: no PriceLabs/Smoobu listing in this account.
  - P11, P14 and P17 have no own Airbnb pin.
  - Whether Airbnb comp prices include VAT: NOT CHECKED.
  - PriceLabs Competitor Listings are not enabled, so RGI cannot be measured.
