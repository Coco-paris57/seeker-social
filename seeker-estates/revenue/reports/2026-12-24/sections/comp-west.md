# Competitor positioning: WEST + HERTS (D = 2026-12-24)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (as on 23 Dec).

## Headline
- **P20: Reyhan saved two deeper cuts on 23 Dec at 21:02:46Z and 21:02:52Z.** 3-7 Jan went from -5% to **-10%** (min 2), and 16-27 Jan went from -5% to **-8%**, now from 15 Jan (min 3). The comp evidence pointed the other way: a-p20-dec-0212 and a-reyhan-1912 said take both to 0%. These two saves are what sat behind the 21:03:05Z P20 push in wave (b) of the brief.
  - Open 3-7 Jan: £1,151 -> **£1,056** (-8.3%). Open 16-27 Jan: £2,712 -> **£2,635** (-2.8%).
  - 3-6 Jan fell from P36 to **P27 / -22.0%**, now **8.2% under the x0.85 quality line** (was 2.7% under). 16-19 Jan is **P22 / -20.9%**, 6.9% under the line.
  - Same-id comps are flat (3-6 Jan -0.7%; every other stay ±0%).
  - **Supported: both DSOs back to 0%** (+11.1% and +8.7%). Goes to Corentin as **confirm or revert** (a-p20-dec-0212, a-reyhan-1912).
- **P13: no save** (0 log entries). The engine cut 3064856's 3-6 Jan nights by £10-11 each, and 3064856 3-6 Jan fell from P75 to **P33 / -6.2%** (still 10.4% over its line).
  - 15-18 Jan sits at **P0 for an eighth day**. Same-id comps are flat on 16 of 21 overlapping stays (the rest -1.0% to +2.2%).
  - `recommend` flipped from raise/hold to **fix-listing**. Our 60-day occupancy fell from 20% to 18% against a 23% market, so the lead is now -5.0 pts, on the tool's boundary.
  - Supported moves are unchanged in direction but narrower: 15-18 Jan still supports removing the -5%, while 16-20 Jan now sits at the line.
- **P20 has a sixth review: 5.0 (5) -> 5.0 (6)** (a-p20-conversion). Airbnb capacity is still 6 (t-p20-guests-1911, day 36).
- The Airbnb card model fits **18 of 18** of our cards today. The per-night layer is visible inside one stay: 21-24 Jan (21 Jan at lead 28, 22-23 Jan beyond it) gives 0.857 on P13 and 0.856 on P20. Each fits to within £1: £606.5 modelled vs £607 seen on P13, and £749.2 vs £750 on P20. This is more evidence for a-airbnb-rules; nothing new to decide.

## Sources and method

**Policy.** I read `data/policy.json` and raise nothing it settles: the P02/P03 blocks, P13 as one flat listed twice, the 15% weekly / 20% monthly stay discounts, and the Booking.com booster. Everything was read-only. I made 6 PriceLabs get_* calls, one per message, all HTTP 200, and no update, delete, accept, refresh or sync call. Open actions are referred to by id; no closed action is reopened.

**PriceLabs calls:**
1. **`get_user_logs`** (listing, 23-24 Dec; 3064856, 3090701, 3547481, 2999946): **2 entries, both P20, both from Reyhan's login, web**:
   - 23 Dec 21:02:46Z: "Added DSO" 3-7 Jan **-10%**, min 2.
   - 23 Dec 21:02:52Z: "Added DSO" 15-27 Jan **-8%**, min 3.
   - 0 entries on P13 (both twins) and P02. So the 08:06:57Z / 08:06:58Z P13 pushes (wave a) and the 00:13:11Z P02 push had **no save** on these listings.
2. **`get_listing_date_overrides`** P20 (24 Dec-22 Feb) confirms both are live:
   - 3-7 Jan -10% min 2;
   - 15-27 Jan -8% min 3;
   - 10-14 Jan -6% min 3 (booked);
   - 1-2, 8-9, 31 Jan -5% min 3;
   - 1-22 Feb -2% min 4;
   - 24-25 Dec -5%;
   - **26 Dec +100% min 1** (updated 18 Nov 12:17:57Z);
   - 28-30 Jan min 2;
   - 27-31 Dec min 5-6.
3-6. **`get_listing_neighborhood_market`** (TOOL CHANGE; replaces get_neighbourhood_data):
   - **New format:** daily P25/P50/P75/P90 and daily market occupancy **per bedroom count** (Nearby Listings, 346-350 listings).
   - The bedroom summary bands match yesterday's:
     - P13 2-BR n=116: 181 / **216** / 260 / 358 (unchanged);
     - P20 2-BR n=150: 205 / **252** / 319 / 411 (23 Dec 204 / 250 / 320 / 410);
     - P02 1-BR n=212: 161 / **193** / 232 / 275 (23 Dec n=211, 160 / 191);
     - P03 3-BR n=28: 356 / **436** / 524 / 664 (23 Dec 354 / 430 / 522 / 660).
   - **P03 now has 3-BR daily bands** (yesterday's daily bands mixed all bedroom counts), so P03's band labels change on method, not price (below).

**Airbnb live searches:**
- **52 map-box searches** (26 stays x 2 areas), run **2026-12-24 06:57:13-06:57:57Z**, **0 failed pages**, 3,184 result cards.
- Same setup as 18-23 Dec: same centres, about ±1 km box, 4 adults (a search parameter, not a guest count), entire home, 2+ bedrooms, GBP.
- **26 listing pages** (23 comps + 3 of ours) fetched 06:58:03-06:58:21Z: **26 of 26 HTTP 200**.
- Today is Thursday. Stays priced:
  - tonight **24-25 Dec (new)**;
  - **Christmas 24-26 Dec**;
  - **25-27 Dec** (next Fri-Sun);
  - 26-27 Dec;
  - **29-31 Dec** (next Tue-Thu);
  - **NYE 30 Dec-1 Jan / 31 Dec-2 Jan**;
  - **22-24 Jan** (the weekend 30 days out, 23 Jan);
  - **January weekends 8-10, 15-17, 22-24, 29-31 Jan**;
  - the carried January stays;
  - **half-term 15-18 Feb (new)**;
  - 5-7 Feb, 12-14 Feb (Valentine's), 19-21 Feb.
  - 23-24 Dec dropped (past).
- **Booking.com: NOT CHECKED** (bot check since 10 Dec; not tried, not bypassed).

**Method** (unchanged):
- **Price** = Airbnb displayed total / nights. It **includes cleaning** and any Airbnb fee; taxes are not shown separately.
- **Quality line** = comp median x (1 + `quality_premium`):
  - P13 3090701 4.46 (13), q = -0.116;
  - P13 3064856 4.21 (14), q = -0.15 (cap);
  - P20 5.0 (6): the tool gives +0.120. I keep the judgement line x0.85, because 6 reviews prove little.
- **`recommend`** uses 60-day occupancy from `pl_kpis.csv` 24 Dec:
  - **P13 18% vs 23%** (lead -5 pts; was -3; 0.18 - 0.23 = -0.0500…02 in floating point, so it falls just past the tool's -5% line);
  - **P20 43% vs 19%** (+24 pts; was +25).
- **Day-over-day** is measured against `data/snapshots/2026-12-23/comps.csv` (comp-west rows) over **237 matching id-stay pairs**, with same-id medians, and against `prices.csv` 23 Dec.

**comps.csv.** `data/snapshots/2026-12-24/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 11-column header from 23 Dec and appended **2,026 rows**:
- kept comps: P13 114, P20 151;
- ours: `P13:ours` 12, `P20:ours` 6;
- wider 2-bed sample: `P13:wide` 812, `P20:wide` 931.

Recompute check: `snapshot.load('2026-12-24')` + `positioning.comp_summary` on the comp-west rows for "2027-01-03..2027-01-06" gives:
- **P20:** n 11, median 279.00, ours 217.67, P27, -22.0%;
- **P13:** n 6, median 193.67, ours (3064856) 181.67, P33, -6.2%.

## Comp sets
**No replacement today (t-comps).** All 23 kept comps were returned on at least 3 stays today (active), and all 26 listing pages answered HTTP 200. P13 keeps 11 ids and P20 keeps 12. Two low-return comps (P20 1316210326145130709 and 6488364, 3 stays each) are kept: both are bookable, with 60 and 18 reviews.

**Ratings:**
- **Ours:**
  - P13 3090701 4.46 (13), unchanged;
  - 3064856 4.21 (14), unchanged;
  - **P20 5.0 (5) -> 5.0 (6)** (new review; text NOT READ).
- **Comps:** one change, 1436773605049626293 4.86 (14) -> 4.87 (15).
- **Comp medians:** P13 4.75 / 16 and P20 4.70 / 20, both unchanged.
- **Review gaps:** P13 3090701 -3, 3064856 -2; **P20 -14** (was -15).

**Comp prices: flat.** Across 237 id-stay pairs:
- Only one comp moved more than 3%: P13 1411449348357673454, 20-22 Jan -8.7% (224.00 -> 204.50) and 21-24 Jan +5.8% (206.33 -> 218.33).
- Same-id medians:
  - P13: flat on 16 of 21 overlapping stays (21-24 Jan +2.2%, 31 Dec-2 Jan +2.0%, 28-31 Jan +1.1%, 5-7 Jan -1.0%, 3-6 Jan -0.5%);
  - P20: flat on 22 of 23 (3-6 Jan -0.7%).
- Every other median move below is composition (which comps were returned), not price. "Not returned" is not proof of booked.

**Airbnb card model: 18 of 18 of our cards fit** (12 P13, 6 P20): PriceLabs x **0.765** per night inside 28 days, x **0.900** beyond, + **£150**:
- P13 3-6 Jan 3064856: 516 x 0.765 + 150 = 544.7 (seen £545);
- P20 3-6 Jan: 657 x 0.765 + 150 = 652.6 (seen £653);
- P13 28-31 Jan 3090701: 529 x 0.900 + 150 = 626.1 (seen £627);
- mixed stay 21-24 Jan, which shows the per-night layer: P13 3064856 = 172 x 0.765 + (174 + 187) x 0.900 + 150 = 606.5 (seen £607); P20 = 235 x 0.765 + (243 + 223) x 0.900 + 150 = 749.2 (seen £750).

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

**No save since Reyhan's 21 Dec 00:15:57Z / 00:16:02Z edits** (0 log entries 23-24 Dec). The 23 Dec 08:06:57Z / 08:06:58Z pushes (wave a) carried engine moves only:
- **3064856 3-6 Jan -£10-11 a night** (189/182/177/177 -> 178/171/167/167).
- **7 Jan +£11 on 3064856** (160 -> 171) **and +£33 on 3090701** (160 -> 193).
- 3064856 22 Jan -£9 (183 -> 174).
- 3090701 23 Jan-20 Feb +£2-6.
- **21 Feb -£30 / -£37** on both (lead 59).
- Booked or linked-blocked 25 Dec-2 Jan: -£1-31 (moot).

The twins are identical on 8-21 Jan, and 3064856 is dearer from 22 Jan.

### Tonight, Christmas, NYE and the default stays (all sold 22 Dec-3 Jan)
| Stay | Status | Comp median (n) | Wider 2-bed median (n) | PriceLabs ours / 2-BR market P50; market occ (STLY) |
|---|---|---|---|---|
| 24-25 Dec (tonight, new) | sold (Booking.com 22-27 Dec) | - (0) | 271.50 (4) | - / 243.9; 74% (80%) |
| **24-26 Dec (Christmas)** | sold | 207.00 (1) | 226.00 (9) | 253 (25 Dec, 3090701) / 245.9; 74/70% (80/80%) |
| **25-27 Dec (Fri-Sun)** | sold | - (0) | 226.00 (9) | 224/234 (3064856), 253/265 / 257.5 |
| **29-31 Dec (Tue-Thu)** | sold (Airbnb 27 Dec-3 Jan on 3090701) | - (0) | 304.00 (5) | 277/276 / 297.2 |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | sold | 467.00 (1) / 404.50 (1) | 378.50 (5) / 368.50 (8) | 276/273/269 / 293.1-264.7; 31 Dec 70% (68%) |
| **22-24 Jan (30 days out, Fri-Sun)** | open, **not offered** (min 3) | 244.00 (5) | 241.50 (42) | 174/180 (3090701), 174/187 (3064856) / 183.5; 16/19% |

**Supported: 0% on Christmas and NYE (all sold).** No call on 22-24 Jan: min 3 blocks the 2-night weekend, and 21-24 Jan below covers it.

### January and February: our percentile vs the 11 kept comps
| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n) (yday); same-id | Pctl / vs median | vs quality line | Wider median (n) | PriceLabs avg vs 2-BR mkt P50; mkt occ |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **181.67** / not returned (190.00 / 201.00) | 193.67 (6) (177.17 (8)); same-id -0.5% | **P33 / -6.2%** | +10.4% | 216.00 (43) | 172 / 194.3 vs 185.3; 28/28/25% (3 Jan STLY 42%) |
| **5-7 Jan** | **203.00 / 219.50** (210.50 / 221.00) | 198.00 (6) (198.75 (6)); same-id -1.0% | **P67 / +2.5%; P83 / +10.9%** | +20.6% / +25.4% | 216.00 (43) | 167 / 188.5 vs 184.7 |
| 8-10 Jan (weekend) | not offered (min 3) | 238.75 (4) (200.00 (5)); same-id flat | | | 236.75 (40) | 166 vs 190.2 |
| **10-13 Jan** | **168.33 / 168.33** (not returned / 167.33) | 205.00 (8) (172.00 (8)); **same-id flat 174.33** | **P25 / -17.9%** (-3.4% vs same-id) | **-3.4% / -7.1%** | 215.67 (55) | 154.7 vs 187.1; 16-18% |
| 15-17 Jan (weekend) | not offered (min 3) | 238.75 (4); flat | | | 241.50 (44) | 171 vs 183.9 |
| **15-18 Jan** | **179.67** / not returned (178.33 / 178.33) | 235.67 (7) (240.50 (6)); same-id flat 240.50 | **P0 / -23.8%** (eighth day at P0) | **-10.3%** | 220.50 (54) | 169.3 vs 181.7; 17-23% |
| **16-19 Jan** | **179.33 / 179.33** (178.00 / 178.00) | 208.67 (7) (235.67 (5)); same-id flat 235.67 | **P29 / -14.1%** | +1.1% / -2.8% | 235.67 (53) | 169 vs 178.7 |
| 18-20 / 19-21 / 20-22 Jan | not offered (min 3) | 238.75 (6) each; flat | | | 231.25 / 238.50 / 236.00 | 170.5-172 vs 178-179 |
| **21-24 Jan** (21 Jan lead 28) | **202.33** / not returned (212.00 / 206.33) | 227.00 (8) (222.17 (6)); same-id +2.2% | **P25 / -10.9%** | +4.9% | 230.34 (58) | 177.7 / 175.3 vs 182.3; 16-19% (STLY 9-10%) |
| 22-24 Jan (weekend) | not offered (min 3) | 244.00 (5); flat | | | 241.50 (42) | 180.5 / 177 vs 183.5 |
| **28-31 Jan** | **215.00 / 209.00** (213.33 / 205.00) | 208.67 (7) (217.33 (8)); same-id +1.1% | **P57 / +3.0%; P57 / +0.2%** | +21.2% / +13.3% | 218.33 (61) | 183.3 / 176.3 vs 184.7; 12-15% |
| 29-31 Jan (weekend) | not offered (min 3) | 233.50 (7); flat | | | 236.75 (44) | 184 / 177 vs 185.9 |
| 5-7 Feb (weekend) | not offered (min 4) | 244.00 (5) (256.50 (4)); same-id flat | | | 248.00 (41) | 189 / 181.5 vs 180.8 |
| 12-14 Feb (Valentine's) | not offered (min 4) | 239.50 (3) (256.50 (4)); same-id flat | | | 243.50 (40) | 186 / 179 vs 192.9 |
| **15-18 Feb (half-term, new)** | not returned / **207.00** | 206.00 (7) (new stay) | **P57 / +0.5%** (3090701) | +13.7% | 229.17 (54) | 180.7 / 174.3 vs 193.7; 17/14/9% (STLY 13/15/14%) |
| 19-21 Feb | not offered (min 4) | 246.50 (5) (245.25 (4)); same-id flat | | | 244.00 (41) | 189 / 182 vs 194.5 |

**What moved since yesterday:**
- **3-6 Jan: 3064856 went from P75 / +7.2% to P33 / -6.2%.** We fell 4.4% (engine, -£10-11 a night). The median rose to 193.67 on composition: 1435433076956934058 (£444.67) returned, while 1436773605049626293, 1014671215040555613 and 1568189670839493789 were not returned. Same-id -0.5%. 3090701 was not returned.
- 5-7 Jan: 3064856 went from P83 to P67 (-3.6%, engine); 3090701 held P83.
- **10-13 Jan: P38 to P25 on composition only.** 1546299047990791016 (£245.33) joined and 1201539290247676065 (£141.67) dropped out. Same-id flat at 174.33, so we are -3.4% against the same ids.
- **15-18 Jan: P0 for an eighth day.** Same-id flat at 240.50.
- 16-19 Jan: P20 to P29 on composition (1568189670839493789 at £177.00 and 1014671215040555613 at £208.67 joined); same-id flat.
- **21-24 Jan: 3064856 went from P50 to P25.** We fell 4.6% (22 Jan engine -£9) while same-id rose 2.2%.
- 28-31 Jan: P50 to P57.
- **Twin rotation (a-amenities):**
  - 3090701 was missing on 3-6, 15-18 and 21-24 Jan (all offered: min 2-3);
  - 3064856 was missing on 15-18 Feb (min 3);
  - cause NOT CHECKED.

**`recommend`** (60-day lead -5.0 pts, on the boundary): **"fix-listing" (0%)** at P0-P67 on every stay, and **"lower -7%"** at P83 (3090701 5-7 Jan). Yesterday (lead -3) it gave "raise +5%" at P0-P38 and "hold" at P50-P88. The flip comes from our forward occupancy (no new P13 booking), not from comp prices. The tool reads it as a conversion problem: 4.21 / 4.46 against a comp median of 4.75 (t-p13-review-2311, a-amenities).

**Supported positioning:**
- **3-7 Jan: hold (0%), range -3% to 0%. Unchanged.** Recognise Reyhan's -8% under **a-reyhan-2012**. One line: 3064856 is P33 but still 10.4% over its line, and 3090701 is P83 / +25% over its line on 5-7 Jan, so neither a rise nor a cut is supported.
- **10-14 Jan: +3.3% (DSO -8% -> -5%), range 0% to +5%. Unchanged (a-reyhan-2012).** 3064856's open 10-14 Jan goes £782 -> about £807 list (estimate). 10-13 Jan would be about £172.18/n (P38, -16.0%; -1.2% vs same-id). One line: under the line on both twins, with same-id comps flat for a seventh day; undo only Reyhan's extra 3 points, given fix-listing.
- **15-20 Jan: +5.3% on 15-18 Jan (remove the 9 Dec -5%), range now 0% to +5% (was to +10%).** a-reyhan-1612 stands: 3064856 -5% -> 0% (£1,021 -> about £1,075), 3090701 -> -1%. Estimates: 15-18 Jan about £186.36/n (P29, -20.9%, still 7.0% under the line); 16-19 Jan about £186.09/n (P29, -10.8%, +0.9% / +4.9% vs the line). One line: 15-18 Jan is still P0 and 10% under the line on flat same-id comps; 16-19 Jan is now at the line, so the top of the range drops to +5% and nothing beyond 0% is supported there.
- **21-27 Jan: hold (0%), range 0% to +5%. Unchanged.** One line: 3064856 is P25 but +4.9% over its line, and the lead -5 points argues against a rise.
- **28-31 Jan: hold (0%), range -3% to +3%. Unchanged.** One line: P57 and 13-21% over the line in a 12-15% occupancy market.
- **15-18 Feb (half-term): t-feb-compression-2312's P13 15-16 Feb +5% is not contradicted.** Estimate 3090701 15-18 Feb about £212.13/n after the change (P57, +3.0% vs the median of 7). The 2-BR Nearby market is 17.2% on 15 Feb vs 13.5% STLY, and 14.0% vs 14.5% on 16 Feb. One line: comps put us at the median, so a 2-night +5% keeps us inside P57; only 15 Feb shows a market lift on this data.
- **a-p13-base-0312 (day 14): keep base 270.** At today's base and DSOs, 10-13 Jan is P25 and 15-18 Jan is P0, which leaves no room for 250.
- Sizing: a-reyhan-1612 £54 x 0.765 x 0.37 = **£15** upper bound (one flat; P13 next_30 37%). 10-14 Jan £25 x 0.765 x 0.37 = **£7**.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6)

**Reyhan saved two DSOs on 23 Dec (log, Reyhan's login, web):**
- **21:02:46Z: 3-7 Jan -10%, min 2** (was -5%, min 2, set 19 Dec 21:07:18Z);
- **21:02:52Z: 15-27 Jan -8%, min 3** (was 16-27 Jan -5%; 15 Jan is booked).
- PriceLabs pushed P20 at 21:03:05Z. Both DSOs are live in `get_listing_date_overrides`.
- They deepen the cuts that a-p20-dec-0212 / a-reyhan-1912 asked to remove. They are not a standing-decision conflict (policy is silent), so they go to Corentin as **confirm or revert**, with the evidence below.

**Price effect (prices.csv 23 -> 24 Dec):**
- 3-7 Jan: 251/245/218/213/224 -> **230/226/201/200/199** (£1,151 -> £1,056).
- 16-27 Jan: £2,712 -> **£2,635** (each night -£7-12, except **22 Jan +£17**, engine, 226 -> 243).
- Engine elsewhere: 28 Jan -£5, 21 Feb -£19 (238 -> 219), other February nights -£1-6. Booked holiday nights -£3-13 (moot).
- **26 Dec 598 -> 595, still Blocked** (Smoobu and PriceLabs; the +100% min 1 DSO sits behind it).

### Tonight, Christmas, NYE and the default stays
| Stay | Ours | Comp median (n) | Wider 2-bed median (n) | PriceLabs vs 2-BR market P50; market occ (STLY) |
|---|---|---|---|---|
| 24-25 Dec (tonight, new) | booked | - (0) | 468.00 (14) | - vs 260.8; 52% (67%) |
| **24-26 Dec (Christmas)** | 24-25 booked, 26 blocked | 311.00 (3) | 388.25 (24) | 261 vs 267.4; 53% (72%) |
| **25-27 Dec (Fri-Sun)** | not offered (25 and 27 Dec booked) | 350.50 (2) | 407.50 (21) | |
| **26 Dec (1 n)** | **Blocked (595, min 1)**, fourth day off Airbnb | - (0), 20th day | 453.00 (16) | 595 vs 269.8; 54% (68%) |
| **29-31 Dec (Tue-Thu)** | booked (27 Dec-3 Jan) | 390.00 (1) | 634.00 (12) | 369/367 vs 281.1 |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | booked | 390.00 (1) / 390.00 (1) | 665.00 (15) / 682.50 (13) | 367/384/353 vs 275-281; 31 Dec 72% (71%), 1 Jan 63% (52%) |
| **22-24 Jan (30 days out, Fri-Sun)** | open, **not offered** (min 3) | 247.00 (7) | 275.00 (37) | 243/223 vs 212.5; 15/14% (17%) |

**26 Dec: no change in substance.** The question stays in **a-reyhan-0912 / a-p20-dec-0212** (is the block intended?). No price call: there has been no like-for-like comp for 20 days, and the wider one-night median is £453 (n 16).

### January and February: our percentile vs the 12 kept comps
| Stay | Ours today (yday) | Comp median (n) (yday); same-id | Pctl / vs median | vs line x0.85 | Wider median (n) | PriceLabs avg vs 2-BR mkt P50; mkt occ (STLY) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **217.67** (232.33) | 279.00 (11) (281.00 (11)); same-id -0.7% | **P27 / -22.0%** | **-8.2%** | 247.33 (65) | 219 vs 205.5; 32/27/21% (3 Jan 25%) |
| **5-7 Jan** | **228.50**, strike £511 -> £457 (240.00) | 247.00 (7) (239.25 (6)); same-id flat | **P29 / -7.5%** | +8.8% | 251.50 (54) | 200.5 vs 200.8 |
| 8-10 / 10-13 / 15-17 / 15-18 Jan | sold (8-16 Jan) | 255.50 (7) / 287.84 (10) / 260.00 (6) / 287.84 (8) | | | | |
| **16-19 Jan** | **222.33**, strike £758 -> £667 (228.00) | 281.00 (9) (287.84 (8)); same-id flat | **P22 / -20.9%** | **-6.9%** | 245.00 (69) | 225 vs 201.0; 11-16% |
| 18-20 / 19-21 / 20-22 / 21-23 Jan | not offered (min 3) | 267.75 (6) / 247.00 (7) / 247.00 (7) / 247.00 (7); same-id flat | | | 253.25 / 251.50 / 253.50 / 273.00 | 221-239 vs 200-209 |
| **21-24 Jan** (21 Jan lead 28) | **250.00** (260.00) | 257.67 (11) (257.67 (9)); same-id flat | **P45 / -3.0%** | +14.1% | 257.84 (64) | 233.7 vs 210.4 |
| 22-24 Jan (weekend) | not offered (min 3) | 247.00 (7) (267.75 (6)); flat | | | 275.00 (37) | 233 vs 212.5 |
| 28-31 Jan | 256.67, strike £843 -> £770 (259.33) | 271.00 (8) (284.33 (9)); same-id flat | P38 / -5.3% | +11.4% | 257.67 (61) | 229.3 vs 212.4; 11-12% |
| **29-31 Jan (weekend)** | **286.50** (288.50) | 251.25 (6) (255.50 (7)); flat | **P67 / +14.0%** | +34.2% | 284.00 (36) | 235 vs 214.7 |
| 5-7 Feb | sold (31 Jan-7 Feb) | 303.50 (5); flat | | | 302.50 (36) | |
| 12-14 Feb (Valentine's) | not offered (min 4) | 251.00 (5); flat | | | 303.50 (33) | 243 vs 213.3; 7-10% (13%) |
| **15-18 Feb (half-term, new)** | not offered (min 4) | 281.00 (11) | | | 280.50 (72) | 221.7 vs 211.0; 8% (11-13%) |
| 19-21 Feb | not offered (min 4) | 303.50 (5); flat | | | 332.50 (32) | 236.5 vs 219.1; 11% (8%) |

**What moved since yesterday:**
- **3-6 Jan P36 -> P27, and the gap to the line widened from -2.7% to -8.2%.** We fell 6.3% (Reyhan's -10%); comps -0.7%.
- **5-7 Jan P50 -> P29.** We fell 4.8% (-10%); the median rose to 247.00 on composition (789954794593691037 at £304.50 returned).
- **16-19 Jan P25 -> P22.** We fell 2.5% (-8%); comps flat.
- 21-24 Jan P56 -> P45 (-3.8%).
- 28-31 Jan P44 -> P38: we fell 1.0% (28 Jan engine); the median fell on composition (789954794593691037 and 813089760121939738 not returned).
- 29-31 Jan P57 -> P67 (composition).
- Half-term 15-18 Feb (new): comp median £281.00 (n 11). Ours is not offered (min 4). If offered at min 3, the card would be about £249.50/n (estimate, x0.900 + £150) = P36 / -11.2%. Reported, not proposed (t-p20-minstay-2711). The 2-BR market there is below STLY (8% vs 11-13%), consistent with t-feb-compression-2312 withdrawing P20 15-17 Feb. On 20 Feb (optional +3%), the market is 11.4% vs 8.1% STLY.

**`recommend`** (60-day lead +24 pts, tool quality +0.120) says **"raise +22%"** on every priced stay. I keep the x0.85 line (a-p20-conversion; 6 reviews).

**Supported positioning (a-p20-dec-0212; now against Reyhan's 23 Dec saves):**
- **3-7 Jan: +11.1% (DSO -10% -> 0%), range +5.6% (back to -5%) to +11.1%.** Open 3-7 Jan £1,056 -> about £1,173 list. The engine also fell: yesterday's 0% target was £1,211. Estimates: 3-6 Jan about £236.15/n (P36, -15.4%, -0.4% vs the line); 5-7 Jan about £245.43/n (P43, -0.6%). One line: at -10% we are P27 and 8.2% under the line, with comps flat and the 3 Jan market at 32% vs 25% STLY, so the cut has no comp support.
- **16-27 Jan: +8.7% (DSO -8% -> 0%), range 0% (keep) to +8.7%; 15 Jan is booked, so moot.** Open 16-27 Jan (12 n) £2,635 -> about £2,864 list (16-21 Jan £1,372 -> £1,491; 22-27 Jan £1,263 -> £1,373). Estimates: 16-19 Jan about £237.09/n (P33, -15.6%, -0.7% vs the line); 21-24 Jan about £267.09/n (P55, +3.7%). One line: 16-19 Jan is P22 and 7% under the line on flat comps; 21-24 Jan lands inside yesterday's +5% ceiling.
- **28-30 Jan: hold (0%), range 0% to +5%. Unchanged.** One line: P38-P67 and 11-34% over the line.
- **12-14 / 15-18 / 19-21 Feb: no call** (min 4, t-p20-minstay-2711).
- 8-16 Jan and 31 Jan-7 Feb are sold: no action.
- Sizing (upper bound, estimate): £117 x 0.765 x 0.63 + £119 x 0.765 x 0.63 + £110 x 0.900 x 0.43 = **£156** (P20 next_30 63%, next_60 43%).

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). No logged save 23-24 Dec; the 24 Dec 00:13:11Z push was not a save on this listing.
- **Percentile, PriceLabs only** (Nearby Listings, 1-BR daily bands, n=212):

  | Date | Price today (yday) | 1-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
  |---|---|---|---|---|---|
  | 25 Dec | 117 (118) | 156.1 / 191.4 (245.5 / 296.9) | below P25 | -39% | 44% (62%) |
  | 26 Dec | 123 (124) | 160.8 / 198.0 (247.3 / 301.2) | below P25 | -38% | 51% (67%) |
  | 31 Dec | 162 (163) | 177.3 / 214.1 (270.6 / 346.8) | below P25 | -24% | 71% (69%) |
  | 1 Jan | 158 (158) | 167.8 / 198.4 (240.8 / 304.5) | below P25 | -20% | 64% (55%) |
  | 8 Jan | **128 (140)** | 139.2 / 171.8 (210.2 / 259.8) | **below P25 (was P25-P50)** | -25% | 19% (36%) |
  | 10 Jan | 134 (133) | 128.8 / 167.1 (210.8 / 249.1) | P25-P50 | -20% | 18% (33%) |
  | 15 Jan | 145 (144) | 139.0 / 171.4 (210.8 / 252.2) | P25-P50 | -15% | 20% (37%) |
  | 21 Jan | 149 (148) | 129.8 / 167.1 (210.2 / 260.2) | P25-P50 | -11% | 22% (22%) |
  | 22 Jan | 151 (150) | 133.9 / 172.9 (210.2 / 251.1) | P25-P50 | -13% | 22% (26%) |
  | 5 Feb | 168 (167) | 139.6 / 170.2 (215.3 / 258.8) | P25-P50 | -1% | 21% (18%) |
  | 12 Feb | 170 (169) | 145.1 / 175.7 (220.4 / 261.3) | P25-P50 | -3% | 21% (16%) |
  | 16 Feb (half-term) | 162 (161) | 138.8 / 174.1 (223.5 / 258.4) | P25-P50 | -7% | 19% (18%) |
  | 19 Feb | 172 (172) | 148.6 / 179.2 (227.8 / 263.9) | P25-P50 | -4% | 18% (15%) |
- Engine overnight: largest moves were 23 Jan 167 -> 153 (-8.4%) and 8 Jan 140 -> 128 (-8.6%); 2 Jan -£5; other nights ±£1-4.
- **Supported: none (0%).** One line: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). Pushed 24 Dec 05:56:21Z (brief); Channex logs were not pulled.
- **Method change, not a price change.** `get_listing_neighborhood_market` now gives **3-BR daily bands** (n=28). Yesterday's daily bands mixed all bedroom counts and put P03 at P75-P90 on most January dates. **Like-for-like, P03 is below the 3-BR P25 on 12 of 13 dates** (P25-P50 on 12 Feb):

  | Date | Price today (yday) | 3-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
  |---|---|---|---|---|---|
  | 25 Dec | 215 (226) | 387.4 / 484.7 (659.6 / 820.9) | below P25 | -56% | 59% (75%) |
  | 26 Dec | 240 (253) | 435.1 / 564.7 (778.8 / 923.1) | below P25 | -57% | 81% (75%) |
  | 31 Dec | 359 (349) | 388.2 / 618.8 (803.1 / 1025.6) | below P25 | -42% | 72% (62%) |
  | 1 Jan | 350 (360) | 386.7 / 498.0 (639.2 / 841.4) | below P25 | -30% | 60% (29%) |
  | 8 Jan | **242 (266)** | 332.5 / 348.6 (399.6 / 454.5) | below P25 | -31% | 19% (15%) |
  | 10 Jan | 237 (236) | 286.3 / 320.0 (360.2 / 451.0) | below P25 | -26% | 12% (8%) |
  | 15 Jan | 278 (282) | 321.6 / 345.1 (407.8 / 459.0) | below P25 | -19% | 24% (23%) |
  | 21 Jan | 262 (263) | 294.3 / 332.2 (366.7 / 451.4) | below P25 | -21% | 23% (36%) |
  | 22 Jan | 283 (283) | 314.1 / 340.0 (398.4 / 473.7) | below P25 | -17% | 27% (21%) |
  | 5 Feb | 309 (311) | 339.2 / 377.3 (465.1 / 538.8) | below P25 | -18% | 27% (6%) |
  | 12 Feb | 345 (349) | 341.2 / 379.6 (452.2 / 567.8) | P25-P50 | -9% | 22% (13%) |
  | 16 Feb (half-term) | 273 (275) | 317.6 / 349.0 (419.6 / 538.8) | below P25 | -22% | 0% (0%) |
  | 19 Feb | 318 (318) | 341.2 / 379.6 (465.9 / 563.1) | below P25 | -16% | 15% (7%) |
- Engine overnight: 8 Jan -£24, 27 Dec -£17, 23 Jan -£12, 31 Dec +£10; others ±£1-14.
- **Supported: none (0%).** One line: intentional block. The 3-BR set is thin (n=28; 16 Feb shows 0% occupancy), so these bands are indicative only.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-24)
- **Platform:** Airbnb. **Check date:** 2026-12-24 (per-stay times in the last row and in `source`). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** Blank = not returned for that stay (booked, min stay, or not offered).
- For ours, "P__, ±%" is our percentile and gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 24 Dec-25 Dec | 24 Dec-26 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  |  |  | 347.67 |  |  | 347.67 |  | 347.67 | 347.67 |  |  |  |  | 347.67 |  | 347.67 |  |  |  | 347.67 |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  | 207.0 |  |  |  |  |  | 198.67 | 207.0 | 244.0 | 235.67 | 244.0 | 235.67 | 235.67 | 244.0 | 244.0 | 244.0 |  | 235.67 | 244.0 | 235.67 | 244.0 | 244.0 | 244.0 | 235.67 | 244.0 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.87 (15) | no | Free parking; garden; free cancellation |  |  |  |  |  | 467.0 | 404.5 |  |  |  | 169.67 |  | 183.0 | 176.33 |  |  |  |  |  |  |  |  |  |  | 169.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4 (12) | no | Private back garden; rating 4.0 |  |  |  |  |  |  |  |  |  |  | 174.33 | 207.5 | 180.33 | 177.0 | 201.5 | 203.5 | 205.0 | 208.5 | 184.67 | 212.0 |  | 215.0 | 227.0 | 239.5 | 206.0 | 246.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 2 bath |  |  |  |  |  |  |  | 188.67 | 194.0 |  | 168.0 |  |  |  | 202.0 | 203.0 | 204.5 |  | 218.33 |  | 203.67 |  |  |  | 199.0 |  |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  |  |  |  | 141.67 | 152.5 |  |  |  |  |  |  |  |  |  |  |  | 154.67 | 175.0 |  |  |  |  |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  |  |  |  |  | 202.0 | 233.5 |  | 233.5 | 208.67 | 208.67 | 233.5 | 233.5 | 233.5 | 233.5 | 208.67 | 233.5 | 208.67 | 233.5 | 233.5 | 233.5 |  | 233.5 |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  |  |  |  | 444.67 | 459.0 | 477.0 | 444.67 | 477.0 | 456.67 | 450.67 | 459.0 | 459.0 | 459.0 | 468.0 | 447.67 | 463.5 | 430.33 | 450.0 | 450.0 |  | 419.33 | 450.0 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.47 (51) | no | 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  |  |  | 245.33 |  | 245.33 | 203.67 |  |  |  |  | 138.33 |  |  |  |  |  | 163.33 |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 |  | 269.0 | 269.0 |  |  | 269.0 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.75 (16) | no | Paid parking; garden |  |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 161.67 | 182.5 |  |  |  |  |
| **Comp median (n)** | | | | | | - (0) | **207.00** (1) | - (0) | - (0) | - (0) | **467.00** (1) | **404.50** (1) | **193.67** (6) | **198.00** (6) | **238.75** (4) | **205.00** (8) | **238.75** (4) | **235.67** (7) | **208.67** (7) | **238.75** (6) | **238.75** (6) | **238.75** (6) | **251.25** (4) | **227.00** (8) | **244.00** (5) | **208.67** (7) | **233.50** (7) | **244.00** (5) | **239.50** (3) | **206.00** (7) | **246.50** (5) |
| Wider 2-bed sample median (n) | | | | | | 271.50 (4) | 226.00 (9) | 226.00 (9) | - (0) | 304.00 (5) | 378.50 (5) | 368.50 (8) | 216.00 (43) | 216.00 (43) | 236.75 (40) | 215.67 (55) | 241.50 (44) | 220.50 (54) | 235.67 (53) | 231.25 (44) | 238.50 (43) | 236.00 (46) | 240.75 (40) | 230.33 (58) | 241.50 (42) | 218.33 (61) | 236.75 (44) | 248.00 (41) | 243.50 (40) | 229.17 (54) | 244.00 (41) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.46 (13)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **219.50** P83, +10.9% | not returned | **168.33** P25, -17.9% | not returned | not returned | **179.33** P29, -14.1% [£538 total, originally £607] | not returned | not returned | not returned | not returned | not returned | not returned | **209.00** P57, +0.2% | not returned | not returned | not returned | **207.00** P57, +0.5% | not returned |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **181.67** P33, -6.2% | **203.00** P67, +2.5% | not returned | **168.33** P25, -17.9% [£505 total, originally £568] | not returned | **179.67** P0, -23.8% [£539 total, originally £608] | **179.33** P29, -14.1% [£538 total, originally £607] | not returned | not returned | not returned | not returned | **202.33** P25, -10.9% | not returned | **215.00** P57, +3.0% | not returned | not returned | not returned | not returned | not returned |
| Check time (UTC, 24 Dec) | | | | | | 06:57:13Z-06:57:13Z | 06:57:14Z-06:57:14Z | 06:57:14Z-06:57:14Z | 06:57:14Z-06:57:14Z | 06:57:14Z-06:57:14Z | 06:57:14Z-06:57:14Z | 06:57:14Z-06:57:14Z | 06:57:15Z-06:57:18Z | 06:57:15Z-06:57:17Z | 06:57:15Z-06:57:18Z | 06:57:15Z-06:57:20Z | 06:57:18Z-06:57:21Z | 06:57:19Z-06:57:23Z | 06:57:19Z-06:57:23Z | 06:57:20Z-06:57:24Z | 06:57:22Z-06:57:24Z | 06:57:24Z-06:57:27Z | 06:57:24Z-06:57:27Z | 06:57:25Z-06:57:29Z | 06:57:25Z-06:57:28Z | 06:57:28Z-06:57:32Z | 06:57:28Z-06:57:30Z | 06:57:28Z-06:57:31Z | 06:57:30Z-06:57:32Z | 06:57:31Z-06:57:36Z | 06:57:31Z-06:57:34Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 24 Dec-25 Dec | 24 Dec-26 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  |  |  |  | 281.0 |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  |  | 281.0 |  | 284.33 |  |  |  | 281.0 |  |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | no | Terrace; free parking; free cancellation |  | 311.0 | 311.0 |  |  |  |  | 257.67 | 288.5 | 288.5 | 257.67 | 288.5 | 257.67 | 257.67 | 288.5 | 288.5 | 288.5 | 288.5 | 257.67 | 288.5 | 257.67 | 288.5 |  |  |  |  |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  |  |  |  |  | 294.67 | 304.5 | 304.5 | 294.67 | 304.5 | 294.67 | 294.67 | 304.5 | 304.5 | 304.5 | 304.5 | 294.67 | 304.5 |  |  | 359.5 |  | 349.67 | 359.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  |  |  |  |  | 279.0 |  |  | 302.67 |  |  |  |  |  |  |  |  |  |  |  |  |  | 303.67 |  |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  |  | 382.67 |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  |  | 382.67 |  | 382.67 |  |  |  | 382.67 |  |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  | 281.0 |  |  |  |  |  |  | 247.0 | 247.0 | 227.0 |  |  |  | 247.0 | 247.0 | 247.0 | 247.0 | 227.0 | 247.0 | 227.0 | 247.0 | 303.5 | 303.5 | 261.67 | 303.5 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 333.33 |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  | 333.33 |  | 333.33 |  |  |  | 333.33 |  |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 200.33 |  |  |  |  |  |  |  |  |  |  | 207.67 |  |  |  |  |  | 203.0 |  |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.78 (18) | yes | Lift/Thames view; Superhost; free cancellation |  |  |  |  |  |  |  | 183.67 | 189.0 | 188.0 |  | 188.0 | 174.67 | 174.67 | 188.0 | 188.0 | 188.0 | 188.0 | 178.0 | 193.0 | 175.33 | 192.0 |  | 197.0 | 172.33 | 201.5 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.28 | 5 | 4.57 (77) | no | Parking (title); since 23 Dec (replaced 757342335233586120) |  |  |  |  |  |  |  | 212.33 | 216.5 | 255.5 | 203.33 | 222.5 |  | 202.33 | 198.0 | 198.0 | 198.0 | 210.5 | 210.33 | 222.5 | 241.67 | 255.5 | 251.0 | 251.0 | 218.0 |  |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 390.0 | 390.0 |  | 390.0 | 390.0 | 390.0 | 298.33 | 310.0 | 335.0 | 298.33 | 335.0 | 315.0 | 306.67 | 310.0 | 310.0 | 310.0 | 322.5 | 306.67 | 335.0 | 306.67 | 335.0 | 335.0 | 335.0 | 290.0 | 335.0 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking |  |  |  |  |  |  |  | 229.0 | 231.5 | 231.5 | 229.0 | 231.5 | 229.0 | 229.0 |  | 231.5 | 231.5 | 231.5 | 229.0 | 231.5 |  | 231.5 | 231.5 | 231.5 | 229.0 | 231.5 |
| **Comp median (n)** | | | | | | - (0) | **311.00** (3) | **350.50** (2) | - (0) | **390.00** (1) | **390.00** (1) | **390.00** (1) | **279.00** (11) | **247.00** (7) | **255.50** (7) | **287.84** (10) | **260.00** (6) | **287.84** (8) | **281.00** (9) | **267.75** (6) | **247.00** (7) | **247.00** (7) | **247.00** (7) | **257.67** (11) | **247.00** (7) | **271.00** (8) | **251.25** (6) | **303.50** (5) | **251.00** (5) | **281.00** (11) | **303.50** (5) |
| Wider 2-bed sample median (n) | | | | | | 468.00 (14) | 388.25 (24) | 407.50 (21) | 453.00 (16) | 634.00 (12) | 665.00 (15) | 682.50 (13) | 247.33 (65) | 251.50 (54) | 260.75 (46) | 245.17 (68) | 260.75 (42) | 245.33 (67) | 245.00 (69) | 253.25 (46) | 251.50 (50) | 253.50 (45) | 273.00 (44) | 257.84 (64) | 275.00 (37) | 257.67 (61) | 284.00 (36) | 302.50 (36) | 303.50 (33) | 280.50 (72) | 332.50 (32) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (6)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **217.67** P27, -22.0% | **228.50** P29, -7.5% [£457 total, originally £511] | not returned | not returned | not returned | not returned | **222.33** P22, -20.9% [£667 total, originally £758] | not returned | not returned | not returned | not returned | **250.00** P45, -3.0% | not returned | **256.67** P38, -5.3% [£770 total, originally £843] | **286.50** P67, +14.0% | not returned | not returned | not returned | not returned |
| Check time (UTC, 24 Dec) | | | | | | 06:57:33Z-06:57:33Z | 06:57:33Z-06:57:34Z | 06:57:34Z-06:57:34Z | 06:57:34Z-06:57:35Z | 06:57:35Z-06:57:35Z | 06:57:35Z-06:57:36Z | 06:57:36Z-06:57:36Z | 06:57:36Z-06:57:40Z | 06:57:36Z-06:57:40Z | 06:57:37Z-06:57:39Z | 06:57:37Z-06:57:42Z | 06:57:40Z-06:57:42Z | 06:57:41Z-06:57:45Z | 06:57:41Z-06:57:45Z | 06:57:42Z-06:57:44Z | 06:57:43Z-06:57:46Z | 06:57:45Z-06:57:48Z | 06:57:45Z-06:57:48Z | 06:57:45Z-06:57:50Z | 06:57:47Z-06:57:49Z | 06:57:49Z-06:57:53Z | 06:57:49Z-06:57:51Z | 06:57:50Z-06:57:52Z | 06:57:50Z-06:57:52Z | 06:57:52Z-06:57:57Z | 06:57:53Z-06:57:55Z |

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **Reyhan's 23 Dec P20 saves:** the reason and whether Corentin asked for them are NOT CHECKED. Logs give who and when only.
3. **P20 26 Dec:** who set the block and whether it is intended are NOT CHECKED (a-reyhan-0912). No like-for-like comp for 20 days.
4. **Thin like-for-like sets** (ours are sold, blocked or not offered on all of these):
   - n=0: P13 24-25, 25-27, 26-27 and 29-31 Dec; P20 24-25 and 26-27 Dec.
   - n=1: P13 24-26 Dec and both NYE stays; P20 29-31 Dec and both NYE stays.
   - n=2-5: P20 25-27 Dec (2), 24-26 Dec (3) and the February weekends (5); P13 8-10, 15-17 and 21-23 Jan (4), 12-14 Feb (3), and 5-7 / 19-21 Feb and 22-24 Jan (5).
5. **Inferred, not seen:** the Airbnb layer (0.765 per night inside 28 days, 0.900 beyond) and the £150 cleaning come from exact fits (18 of 18 cards, including two mixed-lead stays). The Smoobu Airbnb rules and the Airbnb breakdowns are NOT CHECKED (a-airbnb-rules).
6. **Market data comes from a new tool** (`get_listing_neighborhood_market`, Nearby Listings, per-bedroom daily bands). Its daily figures are not directly comparable with yesterday's `get_neighbourhood_data` daily bands; the summary bands match. P03's band labels changed for that reason. The 3-BR set is n=28.
7. **New review texts NOT READ:** P20 (5 -> 6 reviews) and the comp 1436773605049626293. 3090701's Airbnb mapping is still "likely".
8. **"Not returned = booked" is weak.** The cause of the twin rotation is NOT CHECKED. Most median moves are composition, so same-id medians are given alongside.
9. **Supported-move figures are estimates** from the fitted card model, with the DSO change applied to every night of the stay. The P13 10-20 Jan DSO percentages (-8% / -5%) are carried from earlier pulls: no save since 21 Dec, so P13 overrides were not re-pulled.
10. **`recommend` on P13 depends on a boundary:** the lead is exactly -5 pts on rounded `pl_kpis` occupancy (18% vs 23%). A one-point move flips it between fix-listing and raise/hold.
11. **Coverage:**
    - P02 and P03 are PriceLabs only.
    - P16, P18 and P19 have no data (second account).
    - P02, P03 and P10 have no sellable nights.
    - P20 Airbnb capacity is 6 vs policy 4 (day 36); who set it is NOT CHECKED.
