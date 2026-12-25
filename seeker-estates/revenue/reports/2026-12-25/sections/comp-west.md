# Competitor positioning: WEST + HERTS (D = 2026-12-25)

Batch: P02, P03, P10, P13 (twins 3064856 + 3090701), P16, P18, P19, plus P20 Waterford Court (as on 24 Dec).

## Headline
- **No PriceLabs save since yesterday's run.** `get_user_logs` for 24-25 Dec shows **0 entries** at listing level (3064856, 3090701, 3547481, 2999946), at group level and at account level. So none of these pushes had a logged save behind it:
  - P13 3064856 at 07:23:45Z and 3090701 at 07:23:50Z, both 24 Dec (wave a);
  - P20 at 08:10:52Z on 24 Dec;
  - P02 at 00:11:55Z and P03 at 05:53:48Z, both 25 Dec.
  
  The reason pulls show 3064856 / 3090701 `last_refreshed_at` 07:23:44Z / 07:23:49Z on 24 Dec, one second before each push.
- **P13: the twins have split on 3-7 Jan because of Occupancy Based Adjustment, not a save.** Both twins share base 270, seasonality -18%, demand +2% and the -8% DSO (3 Jan reason pulls).
  - **OBA is -20% on 3064856 and -6% on 3090701.** That makes 3 Jan £167 vs £195, and 3-7 Jan £802 vs £939 list (-14.6%).
  - In prices.csv the Christmas/NYE stay is Booked on 3090701 and Blocked on 3064856. That this is why OBA differs is an **inference**: PriceLabs does not say which nights OBA counts.
  - 3064856 3-6 Jan is **P25 / -4.9%**, still 11.9% over its quality line. **No price move is supported.** This is a fact for a-p13-record (record it) and a-amenities (twin rotation), not a new action.
- **P20: Reyhan's 23 Dec DSOs are still live and still unsupported** (a-p20-dec-0212, a-reyhan-2312).
  - 3-6 Jan fell from P27 to **P14 / -22.4%**, 8.7% under the x0.85 line (composition: same-id median flat at 281.00).
  - 16-19 Jan is **P25 / -22.8%**, 9.1% under the line.
  - **Supported: 3-7 Jan -10% -> 0% (£1,056 -> £1,173) and 16-21 Jan -8% -> 0% (£1,373 -> £1,492), unchanged.**
  - **New: 22-27 Jan is narrowed to -8% -> -4% (£1,285 -> about £1,341), range -8% to 0%.** Same-id comps on 21-24 Jan fell 4.9%, and at -8% we are already P62 / +6.8%.
- **One real comp move:** P20 comp 1568001017881493647 (0.3 km, terrace, free parking, 4.88 from 24 reviews) is down **exactly £90 per stay on every stay priced**, e.g. 2 nights £577 -> £487 and 3 nights £773 -> £683. A flat per-stay cut looks like a cleaning-fee change (**inference**). Every other kept comp moved less than 9%. Same-id medians are flat on 15 of 21 P13 stays and 9 of 22 P20 stays; most of the other P20 moves come from that one comp.
- **Tonight (25 Dec): P13 and P20 were both already sold**, so nothing in this batch was open tonight.
- **New Year weekend 1-3 Jan (new stay): both of ours are sold.** Like-for-like comps returned: P13 0, P20 1 (£362.50). The wider 2-bed median is £270.50 (n 15) near P13 and £373.75 (n 28) near P20.

## Sources and method

**Policy.** I read `data/policy.json` and raise nothing it settles: the P02/P03 intentional blocks, P13 as one flat listed twice, the 15% weekly / 20% monthly stay discounts, and the Booking.com booster. The P13 OBA finding is about how the engine prices each twin. It does not question the twin setup.

**Everything was read-only.** 9 PriceLabs get_* calls, one per message, all HTTP 200; no update, delete, accept, refresh or sync call:
1. `get_user_logs` listing (3064856, 3090701, 3547481, 2999946; 24-25 Dec): 0 entries.
2. `get_user_logs` group (24-25 Dec): 0 entries.
3. `get_user_logs` account (24-25 Dec): 0 entries.
4. `get_listing_neighborhood_market` P13 2-BR (n 116): 180 / **211** / 259 / 356 (24 Dec 181 / 216 / 260 / 358). The daily P50 is -1.1% on average over 60 dates; occupancy is flat (23.9% vs 23.6%).
5. `get_listing_neighborhood_market` P20 2-BR (n 151): 207 / **251** / 319 / 409 (24 Dec 205 / 252 / 319 / 411). The daily P50 is +0.4% on average; occupancy is up 1.4 points, including 26 Dec 54% -> 59%.
6. `get_listing_neighborhood_market` P02 1-BR (n 212): 156 / 191 / 231 / 274 (24 Dec 161 / 193 / 232 / 275).
7. `get_listing_neighborhood_market` P03 3-BR (n 28): 355 / 434 / 522 / 662 (24 Dec 356 / 436 / 524 / 664).
8. `get_listing_prices` 3064856, 3 Jan, reason=true.
9. `get_listing_prices` 3090701, 3 Jan, reason=true.

P20 overrides were not re-pulled: there was no save since the 24 Dec pull, and the 3-7 Jan open total is unchanged at £1,056. So yesterday's `get_listing_date_overrides` list is carried (3-7 Jan -10% min 2; 15-27 Jan -8% min 3; 26 Dec +100% min 1).

**Airbnb live searches**
- **52 map-box searches** (26 stays x 2 areas), run **2026-12-25 06:58:01-06:58:44Z**.
- 0 failed pages, 3,160 result cards, all with a price line.
- Same setup as 18-24 Dec: same centres, a box of about ±1 km, 4 adults (a search parameter, not a guest count), entire home, 2+ bedrooms, GBP.

**Listing pages:** 26 (23 comps + 3 of ours), fetched 06:58:56-06:59:15Z, **26 of 26 HTTP 200**.

**Stays priced** (today is Friday):
- tonight **25-26 Dec**;
- **25-27 Dec** (this Fri-Sun);
- 26-27 Dec;
- **29-31 Dec** (next Tue-Thu);
- NYE 30 Dec-1 Jan and 31 Dec-2 Jan;
- **1-3 Jan** (next Fri-Sun, New Year weekend; new);
- **22-24 Jan** (the weekend 30 days out; 24 Jan is D+30);
- January weekends 8-10, 15-17, 22-24 and 29-31 Jan, plus the carried January stays;
- **half-term 15-18 Feb**;
- 5-7 Feb, 12-14 Feb and 19-21 Feb.

The 24-25 and 24-26 Dec stays were dropped because they are past.

**Booking.com: NOT CHECKED** (bot check since 10 Dec; not tried, not bypassed).

**Method** (unchanged from 24 Dec)
- **Price** = Airbnb displayed total / nights. It **includes cleaning** and any Airbnb fee; taxes are not shown separately.
- **Quality line** = comp median x (1 + `quality_premium`):
  - P13 3090701 4.46 (13): q = **-0.12** (was -0.116, because the comp median rating rose to 4.76);
  - 3064856 4.21 (14): q = -0.15 (cap);
  - P20 5.0 (6): the tool gives +0.118. I keep the judgement line x0.85, because 6 reviews prove little (a-p20-conversion).
- **`recommend`** uses 60-day occupancy from `pl_kpis.csv` 25 Dec:
  - **P13 17% vs 23%** (lead -6 pts, now clearly past the -5 boundary);
  - **P20 42% vs 19%** (+23 pts).
- **Day-over-day** is measured against the comp-west rows in `data/snapshots/2026-12-24/comps.csv`: **247 matching id-stay pairs**, with same-id medians.

**Airbnb card model: 19 of 19 of our cards fit to within £1** (13 P13, 6 P20). The fit is PriceLabs x **0.765** per night inside 28 days, x **0.900** beyond, plus **£150**. Examples:
- P20 3-6 Jan: 658 x 0.765 + 150 = 653.4 (seen £654);
- P13 3064856 3-6 Jan: 484 x 0.765 + 150 = 520.3 (seen £521);
- 28-31 Jan 3064856: 550 x 0.900 + 150 = 645.0 (seen £645).

The 21-24 Jan stay now has **two nights inside 28 days** (21 and 22 Jan). It fits as (172 + 174) x 0.765 + 176 x 0.900 + 150 = 573.1 (seen £574) on P13, and (236 + 243) x 0.765 + 249 x 0.900 + 150 = 740.5 (seen £741) on P20. The per-night layer is seen again; no new decision (a-airbnb-rules).

**comps.csv.** `data/snapshots/2026-12-25/comps.csv` did not exist. I created it under `flock .comps.csv.lock` with the 24 Dec 11-column header and appended **1,970 rows**:
- kept comps: P13 115, P20 136;
- ours: `P13:ours` 13, `P20:ours` 6;
- wider 2-bed sample: `P13:wide` 773, `P20:wide` 927.

Recompute check: `snapshot.load('2026-12-25')` + `positioning.comp_summary` on the comp-west rows for "2027-01-03..2027-01-06":
- **P20:** n 7, median 281.00, ours 218.00, P14, -22.4%;
- **P13:** n 8, median 182.67, ours (3064856) 173.67, P25, -4.9%.

## Comp sets
**No replacement today (t-comps).** All 23 kept comps were returned on at least 3 stays (active), and all 26 listing pages answered HTTP 200. P13 keeps 11 ids and P20 keeps 12.

**Ratings:**
- **Ours (unchanged):** P13 3090701 4.46 (13), 3064856 4.21 (14); P20 5.0 (6).
- **Comps, three new reviews:**
  - 1598588327559113265 (P13): 4.75 (16) -> 4.76 (17);
  - 1546299047990791016 (P13): 4.47 (51) -> 4.46 (52);
  - 1516006875488990547 (P20): 4.78 (18) -> 4.79 (19).
- **Comp medians:** P13 **4.76 / 17** (was 4.75 / 16); P20 **4.705 / 20** (was 4.70 / 20).
- **Review gaps:** P13 3090701 **-4** and 3064856 **-3** (were -3 / -2); P20 -14 (unchanged).

**Outlier kept, flagged:** P20 comp 6488364 shows £455.50 a night on 22-24 Jan, against about £200 on its other stays. It is in the 22-24 Jan median (245.25); without it the median is 243.50. That stay is not offered for us (min 3), so no call depends on it.

## P13 Shepherd's Bush, 2-bed sleeps 6 (3064856 + 3090701 = one flat, per policy)

**No save since Reyhan's 21 Dec 00:15:57Z / 00:16:02Z edits** (0 log entries 24-25 Dec, at any level). The 24 Dec 07:23:45Z / 07:23:50Z pushes carried engine moves only (prices.csv 24 -> 25 Dec):
- **3064856, 3-7 Jan: -£10-11 a night for a second day** (178/171/167/167/171 -> 167/160/157/157/161, open £854 -> **£802**).
- **3090701, 3-7 Jan: -£4-6** (£965 -> **£939**).
- **3090701, 8 Jan: +£29** (167 -> 196; not offered, min 3).
- 23 Jan: -£11 on 3064856 and -£4 on 3090701.
- **22 Feb: -£33 / -£40** on both (lead 59).
- Other nights ±£1-3. Booked or linked-blocked 26 Dec-2 Jan: -£6-21 (moot).

The twins are identical on 10-21 Jan (10-14 Jan £783 each, 15-20 Jan £1,018 each).

**Why the twins differ on 3-7 Jan** (reason pulls, 3 Jan):

| | Base | Seasonality | Demand | **OBA** | DSO | Final |
|---|---|---|---|---|---|---|
| 3064856 | 270 | -18% (221) | +2% (227) | **-20% (181)** | -8% | **167** |
| 3090701 | 270 | -18% (221) | +2% (227) | **-6% (212)** | -8% | **195** |

- The OBA gap is the whole difference.
- prices.csv shows the stay running from Christmas through NYE as **Booked on 3090701** (27 Dec-2 Jan) and **Blocked on 3064856**. So the two listings feed different occupancy into OBA. That this is the mechanism is an **inference**: the reason payload gives no occupancy basis.
- Guests searching 3-7 Jan see the cheaper twin first, so the flat's effective price is 3064856's.
- **No price change is supported here:** 3064856 is still 11.9% over its quality line.
- Record it under **a-p13-record** (the OBA treats the twins as separate listings). The 3-7 Jan -8% DSO is Reyhan's, recognised under a-reyhan-2012.

### Holiday stays and default stays (P13 is sold 25 Dec-2 Jan)
| Stay | Status | Comp median (n) | Wider 2-bed median (n) | 2-BR market P50; market occ (STLY) |
|---|---|---|---|---|
| 25-26 Dec (tonight, new) | sold | - (0) | 225.00 (1) | 246.3; 72% (80%) |
| **25-27 Dec (this Fri-Sun)** | sold | - (0) | 245.50 (7) | 253.2; 72/76% |
| **29-31 Dec (next Tue-Thu)** | sold | - (0) | 305.25 (4) | 289.7; 77/72% |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | sold | 467.00 (1) / 404.50 (1); same-id flat | 422.75 (4) / 404.50 (7) | 287.8 / 261.8; 31 Dec 71% (68%), 1 Jan 59% (51%) |
| **1-3 Jan (New Year weekend, new)** | sold | - (0) | 270.50 (15) | 223.4; 59/44% |
| **22-24 Jan (30 days out, Fri-Sun)** | open, **not offered** (min 3) | 244.00 (5); same-id flat | 243.00 (43) | 182.6; 16/19% |

**Supported: 0% on every holiday stay (all sold).** No call on 22-24 Jan, because min 3 blocks the 2-night weekend; 21-24 Jan below covers it.

### January and February: our percentile vs the 11 kept comps
| Stay | Ours 3064856 / 3090701 (yday) | Comp median (n) (yday); same-id | Pctl / vs median | vs quality line | Wider median (n) | PriceLabs avg vs 2-BR mkt P50; mkt occ |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **173.67** / **194.67** (181.67 / not returned) | 182.67 (8) (193.67 (6)); same-id -0.4% | **P25 / -4.9%; P75 / +6.6%** | +11.9% / +21.1% | 200.00 (48) | 161.3 / 189 vs 184.8; 28/28/25% (3 Jan STLY 42%) |
| **5-7 Jan** | **195.50** / not returned, offered (203.00 / 219.50) | 201.50 (7) (198.00 (6)); same-id +0.3% | **P43 / -3.0%** | +14.1% | 218.50 (40) | 157 vs 184.2; 25/22% |
| 8-10 Jan (weekend) | not offered (min 3) | 218.00 (5) (238.75 (4)); **same-id -7.1%** | | | 225.00 (43) | - vs 189.6 |
| **10-13 Jan** | **168.67** / not returned, offered (168.33 / 168.33) | 208.67 (9) (205.00 (8)); same-id flat 205.00 | **P22 / -19.2%** | **-4.9%** | 215.67 (59) | 155 vs 186.5; 16-18% |
| 15-17 Jan (weekend) | not offered (min 3) | 238.75 (4); flat | | | 233.50 (39) | 170.5 vs 183.4 |
| **15-18 Jan** | **179.33 / 179.33** (179.67 / not returned) | 245.33 (5) (235.67 (7)); same-id flat | **P0 / -26.9%, ninth day at P0** | **-14.0% / -16.9%** | 235.67 (47) | 168.7 vs 181.1; 17-23% |
| **16-19 Jan** | not returned, offered / **179.00** (179.33 / 179.33) | 206.17 (6) (208.67 (7)); same-id flat | **P33 / -13.2%** | -1.3% | 226.67 (46) | 168.3 vs 178.3; 20-23% |
| 18-20 / 19-21 / 20-22 Jan | not offered (min 3) | 238.75 (6) each; flat | | | 240.75 / 236.00 / 233.50 | 170-172 vs 178-179 |
| **21-24 Jan** (21 and 22 Jan inside 28 days) | **191.33 / 191.33** (202.33 / not returned) | 222.17 (8) (227.00 (8)); same-id -2.1% | **P25 / -13.9%** | +1.3% / -2.1% | 225.00 (53) | 174 vs 181.6; 16-19% |
| 22-24 Jan (weekend) | not offered (min 3) | 244.00 (5); flat | | | 243.00 (43) | 176 vs 182.6 |
| **28-31 Jan** | **215.00 / 209.00** (same) | 198.00 (7) (208.67 (7)); same-id -1.3% | **P57 / +8.6%; P57 / +5.6%** | +27.7% / +19.9% | 230.33 (54) | 183.3 / 176.3 vs 182.3; 13-16% |
| 29-31 Jan (weekend) | not offered (min 3) | 233.50 (7); flat | | | 233.50 (41) | |
| 5-7 Feb / 12-14 Feb (Valentine's) | not offered (min 4) | 238.75 (4) / 244.00 (5); same-id flat | | | 244.00 / 244.00 | 177.5 / 189.8 mkt |
| **15-18 Feb (half-term)** | **215.00 / 208.67** (not returned / 207.00) | 208.67 (7) (206.00 (7)); same-id flat | **P57 / +3.0%; P43 / +0.0%** | +21.2% / +13.6% | 215.67 (55) | 183 / 176 vs 189.5; 17/14/9% (STLY 13/15/14%) |
| 19-21 Feb | not offered (min 4) | 257.75 (4) (246.50 (5)); same-id flat | | | 244.00 (40) | 188 / 181 vs 191.2 |

**What moved since yesterday:**
- **3-6 Jan: 3064856 went from P33 to P25.** We fell 4.4% (OBA, engine). The median fell to 182.67 on composition: 1436773605049626293 (£193.33), 1568189670839493789 (£177.33) and 1014671215040555613 (£177.00) returned, while 18518346 (£347.67) did not. Same-id -0.4%. 3090701 returned at P75.
- 5-7 Jan: 3064856 went from P67 to P43 (-3.7%, engine).
- 8-10 Jan: **same-id -7.1%**. 1599999559812004118 is down 7.6% and 1014671215040555613 down 6.6%. We are not offered (min 3).
- **15-18 Jan: P0 for a ninth day.** Same-id flat. The median rose to 245.33 because two cheaper comps were not returned.
- **21-24 Jan: 3064856 fell 5.4%** (202.33 -> 191.33). 22 Jan moved inside 28 days (x0.765) and 23 Jan fell £11. Same-id -2.1% (1411449348357673454 -8.6%). Our percentile is unchanged at P25.
- **Twin rotation (a-amenities):** 3090701 was not returned on 5-7 and 10-13 Jan, and 3064856 not on 16-19 Jan, although all are open and offered. 3090701 came back on 3-6, 15-18 and 21-24 Jan, and 3064856 on 15-18 Feb. Cause NOT CHECKED.

**`recommend`** (60-day lead -6 pts; was -5.0 on the boundary): **"fix-listing" (0%) on every priced stay**, now clearly past the boundary.
- The flip is driven by our forward occupancy (next_60 18% -> 17%, no new P13 booking), not by comp prices.
- The tool reads it as conversion: 4.21 / 4.46 against a comp median of 4.76, and review gaps now -3 / -4 (t-p13-review-2311).

**Supported positioning (unchanged in direction):**
- **3-7 Jan: hold (0%), range -3% to 0%.** One line: 3064856 is P25 but 11.9% over its line, and 3090701 is P75 / +21% over its line, so neither a rise nor a cut is supported.
- **10-14 Jan: +3.3% (DSO -8% -> -5%), range 0% to +5% (a-reyhan-2012).** £783 -> about £809 list on each twin (estimate). 10-13 Jan would be about £172.44/n: P33 / -17.4%, still 2.8% under 3064856's line. One line: under the line on flat same-id comps for an eighth day; undo only Reyhan's extra 3 points, given fix-listing.
- **15-20 Jan: +5.3% on 3064856 (-5% -> 0%) and +4.2% on 3090701 (-5% -> -1%), range 0% to +5% (a-reyhan-1612).** 3064856 goes £1,018 -> about £1,072 and 3090701 -> about £1,061 (estimates). 15-18 Jan would then sit at about £185.82/n: P20 / -24.3%, still 10.9% under the line. One line: P0 for nine days and 14% under the line on flat comps; 16-19 Jan at 0% lands at +2.3% vs the line, so nothing above 0% is supported.
- **21-27 Jan: hold (0%), range 0% to +3% (was to +5%).** One line: P25 and within ±2% of the line, so with a -6 pt lead a rise is not supported.
- **28-31 Jan: hold (0%), range -3% to +3%.** One line: P57 and 20-28% over the line in a 13-16% market.
- **15-18 Feb (half-term): t-feb-compression-2312's +5% on 15-16 Feb is still not contradicted.** 3090701 would be about £213.70/n: P57, +2.4%. The 2-BR market is 17.2% on 15 Feb vs 13.5% STLY.
- **a-p13-base-0312 (day 15): keep base 270.** 10-13 Jan is P22 and 15-18 Jan P0 at today's base and DSOs, which leaves no room for 250.
- **Sizing:**
  - a-reyhan-1612: £54 x 0.765 x 0.33 = **£14** (P13 next_30 33%, was 37%).
  - 10-14 Jan: £26 x 0.765 x 0.33 = **£7**.

## P20 Waterford Court, 2-bed (Airbnb 1791529331262420081, 5.0 from 6 reviews; Airbnb capacity 6)

**No save since Reyhan's 23 Dec 21:02:46Z / 21:02:52Z DSOs** (0 log entries 24-25 Dec). The 24 Dec 08:10:52Z push carried engine moves only:
- **3-7 Jan: flat at £1,056** (231/225/202/201/197, ±£1-2 a night). That confirms the -10% DSO is still in place.
- **16-27 Jan: £2,635 -> £2,658** (+£23), mainly **23 Jan +£26** (223 -> 249).
- 22 Feb -£22 (lead 59). February nights ±£1-3.
- **26 Dec 595 -> 576, still Blocked** in Smoobu and PriceLabs (+100% min 1 DSO). Fifth day off Airbnb.

### Holiday stays and default stays
| Stay | Ours | Comp median (n) | Wider 2-bed median (n) | 2-BR market P50; market occ (STLY) |
|---|---|---|---|---|
| 25-26 Dec (tonight, new) | sold | - (0) | 529.00 (13) | 266.6; 57% (74%) |
| **25-27 Dec (this Fri-Sun)** | 25 booked, 26 blocked | 328.00 (2) (350.50 (2)); same-id -6.4% (1568001017881493647 -£90) | 427.50 (16) | 268.2; 57/59% |
| **26 Dec (1 n)** | **Blocked (576, min 1)**, fifth day off Airbnb | - (0), 21st day | 453.00 (16) | 269.8; **59% (was 54%)** (STLY 71%) |
| **29-31 Dec (next Tue-Thu)** | sold (27 Dec-3 Jan) | 390.00 (1) | 583.00 (14) | 280.4 |
| 30 Dec-1 Jan / 31 Dec-2 Jan (NYE) | sold | 390.00 (1) / 390.00 (1) | 696.25 (16) / 682.50 (17) | 31 Dec 73% (71%), 1 Jan 64% (52%) |
| **1-3 Jan (New Year weekend, new)** | sold | 362.50 (1) | 373.75 (28) | 251.6; 64/47% |
| **22-24 Jan (30 days out, Fri-Sun)** | open, **not offered** (min 3) | 245.25 (8) (247.00 (7)); same-id -1.4% | 280.00 (41) | 212.7; 17/17% |

**26 Dec: no change in substance.** The question stays in a-reyhan-0912 / a-p20-dec-0212: is the block intended? No price call, because there is no like-for-like comp.

### January and February: our percentile vs the 12 kept comps
| Stay | Ours today (yday) | Comp median (n) (yday); same-id | Pctl / vs median | vs line x0.85 | Wider median (n) | PriceLabs avg vs 2-BR mkt P50; mkt occ (STLY) |
|---|---|---|---|---|---|---|
| **3-6 Jan** | **218.00**, strike £743 -> £654 (217.67) | 281.00 (7) (279.00 (11)); same-id flat 281.00 | **P14 / -22.4%** | **-8.7%** | 249.33 (57) | 219.3 vs 206.4; 33/28/23% (3 Jan 25%) |
| **5-7 Jan** | **229.50**, strike £513 -> £459 (228.50) | 245.25 (6) (247.00 (7)); same-id -8.4% | **P33 / -6.4%** | +10.1% | 253.25 (50) | 201.5 vs 201.8 |
| 8-10 / 10-13 / 15-17 / 15-18 Jan | sold (8-16 Jan) | 245.25 (6) / 255.00 (10) / 243.50 (5) / 287.84 (8) | | | | |
| **16-19 Jan** | **222.33** (222.33) | 287.84 (8) (281.00 (9)); same-id flat | **P25 / -22.8%** | **-9.1%** | 241.67 (65) | 225 vs 201.5; 13-19% |
| 18-20 / 19-21 / 20-22 / 21-23 Jan | not offered (min 3) | 243.50 (7) / 239.25 (6) / 243.50 (7) / 243.50 (7); same-id -8.4% / flat / -1.4% / -1.4% | | | 248.50-260.00 | 218-243 vs 200-210 |
| **21-24 Jan** (21-22 Jan inside 28 days) | **247.00**, strike £806 -> £741 (250.00) | 231.33 (8) (257.67 (11)); **same-id -4.9%** | **P62 / +6.8%** | +25.6% | 251.67 (59) | 242.7 vs 210.6; 17% |
| 22-24 Jan (weekend) | not offered (min 3) | 245.25 (8); same-id -1.4% | | | 280.00 (41) | 246 vs 212.7 |
| 28-31 Jan | 255.33, strike £839 -> £766 (256.67) | 256.50 (8) (271.00 (8)); same-id -1.2% | P50 / -0.5% | +17.1% | 251.67 (63) | 228 vs 214.4; 12-14% |
| **29-31 Jan (weekend)** | **285.50** (286.50) | 247.00 (5) (251.25 (6)); flat | **P80 / +15.6%** | +36.0% | 279.50 (31) | 233.5 vs 216.4 |
| 5-7 Feb | sold (31 Jan-7 Feb) | 277.25 (4); flat | | | 299.00 (33) | |
| 12-14 Feb (Valentine's) | not offered (min 4) | 251.00 (5); flat | | | 301.25 (34) | 233.5 vs 215.2; 8-11% |
| **15-18 Feb (half-term)** | not offered (min 4) | 245.34 (10) (281.00 (11)); same-id flat 261.67 | | | 275.00 (73) | 220 vs 212.7; **7% (STLY 11-13%)** |
| 19-21 Feb | not offered (min 4) | 303.50 (5); flat | | | 332.50 (30) | 234.5 vs 221.7; 10-11% (8%) |

**What moved since yesterday:**
- **3-6 Jan went from P27 to P14** on composition only. Our price is flat (+0.2%), the same-id median is flat at 281.00, and four comps were not returned (1516006875488990547 £183.67, 1452860543390941869 £212.33, 1568001017881493647 £257.67, 1343981071946969781 £298.33). We stay 8.7% under the line (was 8.2%).
- **The 1568001017881493647 flat cut of £90 per stay** pulls same-id medians down: 5-7 Jan -8.4%, 15-17 Jan -15.6%, 18-20 Jan -8.4%, 21-24 Jan -4.9%. It is one comp, and the same cut appears on every stay, so I treat it as a **fee change (inference)**, not a market signal. The 2-BR market P50 is flat (+0.4%).
- 16-19 Jan: P22 -> P25 (composition; same-id flat).
- **21-24 Jan: P45 -> P62.** We fell 1.2% (22 Jan now x0.765); same-id comps fell 4.9%.
- 28-31 Jan: P38 -> P50. 29-31 Jan: P67 -> P80 (composition).
- Half-term 15-18 Feb: the median fell to 245.34 (n 10) on composition; same-id flat. The 2-BR market there is still under STLY (7% vs 11-13%). We are not offered (min 4, t-p20-minstay-2711). At min 3 the card would be about £248.00/n (estimate: 660 x 0.900 + 150 = £744) = P50 / +1.1%. This is reported, not proposed.

**`recommend`** (60-day lead +23 pts, tool quality +0.118) says **"raise +21.8%"** on every priced stay. I keep the x0.85 line (a-p20-conversion; 6 reviews).

**Supported positioning (a-p20-dec-0212; against Reyhan's 23 Dec saves, confirm or revert under a-reyhan-2312):**
- **3-7 Jan: +11.1% (DSO -10% -> 0%), range +5.6% (back to -5%) to +11.1%. Unchanged.** £1,056 -> about £1,173 list. Estimate: 3-6 Jan about £236.43/n = P29 / -15.9%, still 1.0% under the line. One line: at -10% we are P14 and 8.7% under the line, with same-id comps flat and the 3 Jan market at 33% vs 25% STLY, so even 0% is not fully up to the line.
- **16-21 Jan: +8.7% (DSO -8% -> 0%), range 0% to +8.7%. Unchanged.** £1,373 -> about £1,492. Estimate: 16-19 Jan about £237.09/n = P38 / -17.6%, 3.1% under the line. One line: P25 and 9% under the line on flat same-id comps; 16 Jan market 19% vs 13% STLY.
- **22-27 Jan: NARROWED to +4.3% (DSO -8% -> -4%), range 0% (keep -8%) to +8.7% (0%).** £1,285 -> about £1,341. Estimate: 21-24 Jan would be about £255.40/n = P62 / +10.4% (at 0%, £263.96 = +14.1%). One line: one comp's £90 cut took the 21-24 Jan same-id median down 4.9%, and at -8% we are already P62, so only half the cut is clearly unsupported. The full 0% rests on our +23 pt occupancy lead, not on comps.
- **28-30 Jan: hold (0%), range 0% to +5%. Unchanged.** One line: P50-P80 and 17-36% over the line.
- **12-14 / 15-18 / 19-21 Feb: no call** (min 4, t-p20-minstay-2711).
- **Sizing (upper bound, estimate):** £117 x 0.765 x 0.60 + £119 x 0.765 x 0.60 + £56 x 0.900 x 0.42 = **£130** (P20 next_30 60%, next_60 42%; yesterday £156 with 16-27 Jan at 0%).

## P02 Ladbroke Grove, 1-bed (2999946): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). No logged save 24-25 Dec; the 25 Dec 00:11:55Z push had no save behind it.
- **Percentile, PriceLabs only** (Nearby Listings, 1-BR daily bands, n=212):

  | Date | Price today (yday) | 1-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
  |---|---|---|---|---|---|
  | 26 Dec | 124 (123) | 157.8 / 195.9 (247.5 / 300.3) | below P25 | -37% | 52% (68%) |
  | 31 Dec | 161 (162) | 175.2 / 215.0 (269.8 / 346.0) | below P25 | -25% | 72% (69%) |
  | 1 Jan | 155 (158) | 167.3 / 197.4 (239.1 / 303.8) | below P25 | -21% | 64% (55%) |
  | 8 Jan | 126 (128) | 137.6 / 171.2 (210.1 / 258.3) | below P25 | -26% | 18% (36%) |
  | 10 Jan | 133 (134) | 128.2 / 166.6 (209.6 / 248.0) | P25-P50 | -20% | 17% (33%) |
  | 15 Jan | 144 (145) | 136.4 / 169.7 (209.6 / 250.5) | P25-P50 | -15% | 19% (37%) |
  | 21 Jan | 148 (149) | 129.8 / 166.6 (209.6 / 259.4) | P25-P50 | -11% | 22% (22%) |
  | 22 Jan | 151 (151) | 135.3 / 172.4 (209.2 / 250.3) | P25-P50 | -12% | 22% (26%) |
  | 5 Feb | 168 (168) | 138.8 / 168.9 (211.1 / 258.0) | P25-P50 | -1% | 21% (18%) |
  | 12 Feb | 170 (170) | 144.9 / 174.8 (217.2 / 258.4) | P25-P50 | -3% | 21% (16%) |
  | 16 Feb (half-term) | 161 (162) | 138.4 / 173.6 (222.8 / 256.8) | P25-P50 | -7% | 19% (18%) |
  | 19 Feb | 171 (172) | 148.2 / 178.7 (227.1 / 263.1) | P25-P50 | -4% | 19% (15%) |
- Engine overnight: 24 Jan -£14 and 9 Jan -£13; other nights ±£1-4.
- **Supported: none (0%).** One line: intentional block.

## P03 Bayswater, 3-bed (Channex 518457d0...): numbers only
- **Blocked on purpose** (policy `intentional_blocks`). Pushed 25 Dec 05:53:48Z (brief). Channex logs are outside the listing filter; the account and group logs show 0 entries.
- **Like-for-like (3-BR daily bands, n=28): below P25 on 11 of 12 dates** (P25-P50 on 12 Feb):

  | Date | Price today (yday) | 3-BR P25 / P50 (P75 / P90) | Band | vs P50 | Market occ (STLY) |
  |---|---|---|---|---|---|
  | 26 Dec | 233 (240) | 433.8 / 563.0 (776.5 / 920.3) | below P25 | -59% | 81% (75%) |
  | 31 Dec | 345 (359) | 387.1 / 616.9 (800.7 / 1022.4) | below P25 | -44% | 72% (69%) |
  | 1 Jan | 339 (350) | 385.5 / 496.5 (637.3 / 838.8) | below P25 | -32% | 60% (36%) |
  | 8 Jan | 238 (242) | 331.5 / 347.6 (390.0 / 443.4) | below P25 | -32% | 19% (15%) |
  | 10 Jan | 242 (237) | 268.4 / 319.0 (359.1 / 446.9) | below P25 | -24% | 12% (8%) |
  | 15 Jan | 280 (278) | 320.6 / 344.0 (406.6 / 455.4) | below P25 | -19% | 24% (23%) |
  | 21 Jan | 261 (262) | 293.4 / 325.7 (349.7 / 450.0) | below P25 | -20% | 23% (36%) |
  | 22 Jan | 288 (283) | 313.2 / 339.0 (397.2 / 471.9) | below P25 | -15% | 27% (21%) |
  | 5 Feb | 316 (309) | 338.2 / 376.1 (463.7 / 533.3) | below P25 | -16% | 27% (6%) |
  | 12 Feb | 345 (345) | 340.1 / 378.5 (450.8 / 563.3) | P25-P50 | -9% | 22% (13%) |
  | 16 Feb (half-term) | 275 (273) | 316.7 / 348.0 (415.2 / 534.4) | below P25 | -21% | 0% (0%) |
  | 19 Feb | 317 (318) | 340.1 / 378.5 (464.5 / 553.9) | below P25 | -16% | 15% (7%) |
- Engine overnight: 9 Jan -£23, 3 Jan -£15, 31 Dec -£14, 1 Jan -£11; February +£2-10.
- **Supported: none (0%).** One line: intentional block. The 3-BR set is thin (n=28), so the bands are indicative only.

## P10 Hanger Lane, 1-bed (3318177)
Handed back (last night 18 Nov, policy `handbacks.P10`). No positioning.

## P16 Little Venice, P18 Fulham, P19 Kings Langley
Not in this PriceLabs or Smoobu account (second account, t-unmapped). Price, percentile, rating gap and premium are **NOT CHECKED**; no comps were built.

## Comp tables (Airbnb all-in £/night, 4-adult search, checked 2026-12-25)
- **Platform:** Airbnb. **Check date:** 2026-12-25 (per-stay times in the last row and in `source`). Guests: 4 adults (search parameter).
- **Cleaning is INCLUDED in every cell.** Blank = not returned for that stay (booked, min stay, or not offered).
- For ours, "P__, ±%" is our percentile and gap vs the kept-comp median.

#### P13

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 25 Dec-26 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18518346](https://www.airbnb.co.uk/rooms/18518346) | 0.89 | 5 | 4.64 (130) | yes | Patio; Superhost |  |  |  |  |  |  |  |  |  |  | 347.67 |  | 347.67 |  |  |  |  |  | 347.67 |  | 347.67 |  |  |  | 347.67 |  |
| [1599999559812004118](https://www.airbnb.co.uk/rooms/1599999559812004118) | 0.25 | 6 | 4.86 (14) | no | Paid parking; free cancellation |  |  |  |  |  |  |  | 198.67 | 207.0 | 225.5 | 235.67 | 244.0 | 235.67 | 235.67 | 244.0 | 244.0 | 244.0 | 244.0 | 235.67 | 244.0 | 235.67 | 244.0 | 244.0 | 244.0 |  | 244.0 |
| [1436773605049626293](https://www.airbnb.co.uk/rooms/1436773605049626293) | 0.38 | 6 | 4.87 (15) | no | Free parking; garden; free cancellation |  |  |  |  | 467.0 | 404.5 |  | 193.33 |  |  | 169.67 |  | 183.0 | 176.33 |  |  |  |  |  |  |  |  |  |  | 169.67 |  |
| [1568189670839493789](https://www.airbnb.co.uk/rooms/1568189670839493789) | 0.52 | 6 | 4 (12) | no | Private back garden; rating 4.0 |  |  |  |  |  |  |  | 177.33 | 201.5 | 200.0 | 174.33 | 207.5 |  | 177.0 | 201.5 | 203.5 | 205.0 | 208.5 | 184.67 | 212.0 | 188.0 | 215.0 | 227.0 | 239.5 | 206.0 | 246.5 |
| [1411449348357673454](https://www.airbnb.co.uk/rooms/1411449348357673454) | 0.58 | 6 | 4.75 (56) | yes | Superhost; 2 bath; 2 bath |  |  |  |  |  |  |  | 188.0 | 195.0 |  | 166.33 |  |  |  | 202.5 | 204.0 | 206.0 |  | 199.67 |  | 198.0 |  |  |  |  |  |
| [1201539290247676065](https://www.airbnb.co.uk/rooms/1201539290247676065) | 0.81 | 7 | 4.45 (22) | no | Garden |  |  |  |  |  |  |  | 141.67 | 152.5 |  |  |  |  |  |  |  |  |  |  |  | 154.67 | 175.0 |  |  |  |  |
| [1014671215040555613](https://www.airbnb.co.uk/rooms/1014671215040555613) | 0.84 | 5 | 4.79 (19) | no | none listed |  |  |  |  |  |  |  | 177.0 | 202.0 | 218.0 | 208.67 | 233.5 |  | 208.67 | 233.5 | 233.5 | 233.5 |  | 208.67 | 233.5 |  | 233.5 | 233.5 | 233.5 | 208.67 |  |
| [1435433076956934058](https://www.airbnb.co.uk/rooms/1435433076956934058) | 0.86 | 5 | 5 (10) | no | Lift; skyline view |  |  |  |  |  |  |  | 428.0 | 459.0 | 477.0 | 444.67 | 477.0 | 456.67 | 450.67 | 459.0 | 459.0 | 459.0 | 468.0 | 456.67 | 477.0 | 430.33 | 450.0 |  | 450.0 | 419.33 | 450.0 |
| [1546299047990791016](https://www.airbnb.co.uk/rooms/1546299047990791016) | 0.79 | 6 | 4.46 (52) | no | 1.5 bath; newly refurbished |  |  |  |  |  |  |  |  |  |  | 245.33 |  | 245.33 | 203.67 |  |  |  |  | 136.33 |  |  |  |  |  | 162.67 |  |
| [1205241472054931937](https://www.airbnb.co.uk/rooms/1205241472054931937) | 0.91 | 5 | 5 (14) | no | Lift/paid parking/balcony/panoramic view; free cancellation |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 269.0 | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 |  | 269.0 | 269.0 | 269.0 | 254.33 | 269.0 |
| [1598588327559113265](https://www.airbnb.co.uk/rooms/1598588327559113265) | 0.94 | 7 | 4.76 (17) | no | Paid parking; garden |  |  |  |  |  |  |  | 141.67 | 152.5 | 182.5 | 141.67 |  |  |  |  |  |  |  |  |  | 161.67 | 182.5 |  |  |  |  |
| **Comp median (n)** | | | | | | - (0) | - (0) | - (0) | - (0) | **467.00** (1) | **404.50** (1) | - (0) | **182.67** (8) | **201.50** (7) | **218.00** (5) | **208.67** (9) | **238.75** (4) | **245.33** (5) | **206.17** (6) | **238.75** (6) | **238.75** (6) | **238.75** (6) | **256.50** (4) | **222.17** (8) | **244.00** (5) | **198.00** (7) | **233.50** (7) | **238.75** (4) | **244.00** (5) | **208.67** (7) | **257.75** (4) |
| Wider 2-bed sample median (n) | | | | | | 225.00 (1) | 245.50 (7) | - (0) | 305.25 (4) | 422.75 (4) | 404.50 (7) | 270.50 (15) | 200.00 (48) | 218.50 (40) | 225.00 (43) | 215.67 (59) | 233.50 (39) | 235.67 (47) | 226.67 (46) | 240.75 (42) | 236.00 (38) | 233.50 (41) | 243.00 (41) | 225.00 (53) | 243.00 (43) | 230.33 (54) | 233.50 (41) | 244.00 (41) | 244.00 (39) | 215.67 (55) | 244.00 (40) |
| **Ours 3090701 (Airbnb 1587576514709814818) 4.46 (13)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **194.67** P75, +6.6% | not returned | not returned | not returned | not returned | **179.33** P0, -26.9% [£538 total, originally £606] | **179.00** P33, -13.2% [£537 total, originally £605] | not returned | not returned | not returned | not returned | **191.33** P25, -13.9% | not returned | **209.00** P57, +5.6% | not returned | not returned | not returned | **208.67** P43, +0.0% | not returned |
| **Ours 3064856 (Airbnb 1571600691689064213) 4.21 (14)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **173.67** P25, -4.9% | **195.50** P43, -3.0% [£391 total, originally £433] | not returned | **168.67** P22, -19.2% | not returned | **179.33** P0, -26.9% | not returned | not returned | not returned | not returned | not returned | **191.33** P25, -13.9% [£574 total, originally £620] | not returned | **215.00** P57, +8.6% | not returned | not returned | not returned | **215.00** P57, +3.0% | not returned |
| Check time (UTC, 25 Dec) | | | | | | 06:58:02Z-06:58:02Z | 06:58:02Z-06:58:02Z | 06:58:02Z-06:58:02Z | 06:58:02Z-06:58:02Z | 06:58:03Z-06:58:03Z | 06:58:02Z-06:58:02Z | 06:58:03Z-06:58:04Z | 06:58:03Z-06:58:06Z | 06:58:03Z-06:58:06Z | 06:58:03Z-06:58:06Z | 06:58:04Z-06:58:08Z | 06:58:07Z-06:58:10Z | 06:58:07Z-06:58:11Z | 06:58:07Z-06:58:11Z | 06:58:09Z-06:58:13Z | 06:58:11Z-06:58:13Z | 06:58:11Z-06:58:14Z | 06:58:12Z-06:58:15Z | 06:58:14Z-06:58:18Z | 06:58:14Z-06:58:17Z | 06:58:15Z-06:58:19Z | 06:58:15Z-06:58:18Z | 06:58:18Z-06:58:20Z | 06:58:18Z-06:58:21Z | 06:58:19Z-06:58:23Z | 06:58:20Z-06:58:22Z |

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Superhost | Differentiators | 25 Dec-26 Dec | 25 Dec-27 Dec | 26 Dec-27 Dec | 29 Dec-31 Dec | 30 Dec-1 Jan | 31 Dec-2 Jan | 1 Jan-3 Jan | 3 Jan-6 Jan | 5 Jan-7 Jan | 8 Jan-10 Jan | 10 Jan-13 Jan | 15 Jan-17 Jan | 15 Jan-18 Jan | 16 Jan-19 Jan | 18 Jan-20 Jan | 19 Jan-21 Jan | 20 Jan-22 Jan | 21 Jan-23 Jan | 21 Jan-24 Jan | 22 Jan-24 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 5 Feb-7 Feb | 12 Feb-14 Feb | 15 Feb-18 Feb | 19 Feb-21 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | yes | Houseboat, marina view; Superhost |  |  |  |  |  |  |  | 281.0 |  |  | 281.0 |  | 281.0 | 281.0 |  |  |  |  |  |  | 281.0 |  |  |  | 281.0 |  |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.3 | 4 | 4.88 (24) | no | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec |  | 266.0 |  |  |  |  |  |  | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 |  | 243.5 |  | 243.5 | 243.5 | 227.67 | 243.5 | 227.67 |  |  |  | 227.67 |  |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | no | Paid parking |  |  |  |  |  |  |  | 294.67 | 304.5 | 304.5 | 294.67 | 304.5 | 294.67 | 294.67 | 304.5 | 304.5 | 304.5 | 304.5 | 294.67 | 304.5 |  |  |  |  | 349.67 | 359.5 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | no | Lift; 2 bath |  |  |  |  |  |  |  | 278.67 |  |  | 303.67 |  |  |  |  |  |  |  |  |  |  |  |  |  | 306.67 |  |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | no | Lift/paid parking/river view/balcony; 2 bath |  |  |  |  |  |  |  | 382.67 |  |  | 382.67 |  | 382.67 | 382.67 |  |  |  |  | 382.67 |  | 382.67 |  |  |  |  |  |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.56 | 4 | 4.41 (17) | no | Paid parking |  |  |  |  |  |  |  |  | 247.0 | 247.0 | 227.0 |  |  |  | 247.0 | 247.0 | 247.0 | 247.0 | 227.0 | 247.0 | 227.0 | 247.0 | 303.5 | 303.5 | 261.67 | 303.5 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 333.33 |  |  | 333.33 |  | 333.33 | 333.33 |  |  |  |  | 333.33 |  | 333.33 |  |  |  |  |  |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.56 (18) | no | Lift/paid parking/balcony |  |  |  |  |  |  |  | 200.33 |  |  |  |  |  |  |  |  |  |  |  | 455.5 |  |  |  |  | 203.33 |  |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | yes | Lift/Thames view; Superhost; free cancellation |  |  |  |  |  |  |  |  | 191.0 | 188.0 | 174.67 | 188.0 | 174.67 | 174.67 | 188.0 | 188.0 | 188.0 | 188.0 | 177.0 | 191.5 | 173.67 | 190.5 |  | 196.5 | 171.33 | 199.0 |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.28 | 5 | 4.57 (77) | no | Parking (title); kept since 23 Dec |  |  |  |  |  |  |  |  | 216.5 |  | 203.33 | 222.5 | 210.33 | 202.33 | 198.0 | 198.0 | 198.0 | 210.5 | 210.33 | 222.5 |  | 255.5 | 251.0 | 251.0 | 218.0 |  |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5 (25) | yes | Balcony; Superhost |  | 390.0 |  | 390.0 | 390.0 | 390.0 | 362.5 |  | 310.0 | 335.0 |  | 335.0 | 315.0 | 306.67 | 310.0 | 310.0 | 310.0 | 322.5 |  | 335.0 | 306.67 | 335.0 | 335.0 | 335.0 | 290.0 | 335.0 |
| [813089760121939738](https://www.airbnb.co.uk/rooms/813089760121939738) | 0.59 | 4 | 4.33 (21) | no | Lift/balcony/paid parking |  |  |  |  |  |  |  | 229.0 |  | 231.5 | 229.0 |  |  | 229.0 | 231.5 | 231.5 | 231.5 | 236.0 | 235.0 | 240.5 | 232.0 | 231.5 | 231.5 | 231.5 | 229.0 | 231.5 |
| **Comp median (n)** | | | | | | - (0) | **328.00** (2) | - (0) | **390.00** (1) | **390.00** (1) | **390.00** (1) | **362.50** (1) | **281.00** (7) | **245.25** (6) | **245.25** (6) | **255.00** (10) | **243.50** (5) | **287.84** (8) | **287.84** (8) | **243.50** (7) | **239.25** (6) | **243.50** (7) | **243.50** (7) | **231.33** (8) | **245.25** (8) | **256.50** (8) | **247.00** (5) | **277.25** (4) | **251.00** (5) | **245.34** (10) | **303.50** (5) |
| Wider 2-bed sample median (n) | | | | | | 529.00 (13) | 427.50 (16) | 453.00 (16) | 583.00 (14) | 696.25 (16) | 682.50 (17) | 373.75 (28) | 249.33 (57) | 253.25 (50) | 260.75 (46) | 241.67 (71) | 261.50 (43) | 245.67 (67) | 241.67 (65) | 248.50 (47) | 251.50 (46) | 253.25 (44) | 260.00 (43) | 251.67 (59) | 280.00 (41) | 251.67 (63) | 279.50 (31) | 299.00 (33) | 301.25 (34) | 275.00 (73) | 332.50 (30) |
| **Ours 3547481 (Airbnb 1791529331262420081) 5 (6)** | | 6 | | no | | not returned | not returned | not returned | not returned | not returned | not returned | not returned | **218.00** P14, -22.4% [£654 total, originally £743] | **229.50** P33, -6.4% [£459 total, originally £513] | not returned | not returned | not returned | not returned | **222.33** P25, -22.8% | not returned | not returned | not returned | not returned | **247.00** P62, +6.8% [£741 total, originally £806] | not returned | **255.33** P50, -0.5% [£766 total, originally £839] | **285.50** P80, +15.6% | not returned | not returned | not returned | not returned |
| Check time (UTC, 25 Dec) | | | | | | 06:58:21Z-06:58:21Z | 06:58:22Z-06:58:22Z | 06:58:22Z-06:58:22Z | 06:58:23Z-06:58:23Z | 06:58:23Z-06:58:24Z | 06:58:23Z-06:58:24Z | 06:58:24Z-06:58:24Z | 06:58:25Z-06:58:28Z | 06:58:25Z-06:58:28Z | 06:58:25Z-06:58:27Z | 06:58:25Z-06:58:30Z | 06:58:28Z-06:58:30Z | 06:58:29Z-06:58:33Z | 06:58:29Z-06:58:34Z | 06:58:31Z-06:58:33Z | 06:58:31Z-06:58:34Z | 06:58:34Z-06:58:36Z | 06:58:34Z-06:58:37Z | 06:58:34Z-06:58:38Z | 06:58:35Z-06:58:37Z | 06:58:37Z-06:58:41Z | 06:58:37Z-06:58:39Z | 06:58:38Z-06:58:41Z | 06:58:39Z-06:58:41Z | 06:58:40Z-06:58:44Z | 06:58:41Z-06:58:43Z |

## Data gaps:
1. **Booking.com: NOT CHECKED** (bot check; not tried, not bypassed). This covers Booking.com comps, our Booking.com prices and P20's Booking.com capacity.
2. **P13 OBA mechanism:** that the -20% / -6% gap comes from Booked vs Blocked on the two twins is an **inference**. PriceLabs gives no occupancy basis for OBA. Only 3 Jan was reason-pulled, and only on 3064856 and 3090701.
3. **P20 comp 1568001017881493647, -£90 per stay:** the cause (cleaning fee, other fee or nightly rate) is NOT CHECKED. Read its price breakdown to confirm.
4. **P20 26 Dec:** who set the block and whether it is intended are NOT CHECKED (a-reyhan-0912). No like-for-like comp for 21 days.
5. **P20 overrides were not re-pulled today.** They are carried from 24 Dec because no save was logged since, and the 3-7 Jan total is unchanged.
6. **Thin like-for-like sets** (ours are sold, blocked or not offered on most of these):
   - n=0: P13 25-26, 25-27, 26-27 and 29-31 Dec and 1-3 Jan; P20 25-26 and 26-27 Dec.
   - n=1: P13 both NYE stays; P20 29-31 Dec, both NYE stays and 1-3 Jan.
   - n=2-5: P20 25-27 Dec (2), 5-7 Feb (4), and 15-17 Jan, 29-31 Jan, 12-14 Feb and 19-21 Feb (5); P13 15-17 Jan, 21-23 Jan, 5-7 Feb and 19-21 Feb (4), and 8-10 Jan, 15-18 Jan, 22-24 Jan and 12-14 Feb (5).
7. **Outlier:** P20 comp 6488364 shows £455.50/n on 22-24 Jan (about £200 elsewhere). It is kept in that median (+£1.75); the cause is NOT CHECKED.
8. **Inferred, not seen:** the Airbnb layer (0.765 per night inside 28 days, 0.900 beyond) and the £150 cleaning come from exact fits (19 of 19 cards, including two-night-inside 21-24 Jan stays). The Smoobu Airbnb rules and the Airbnb breakdowns are NOT CHECKED (a-airbnb-rules).
9. **Review texts NOT READ:** P20 (sixth review) and the three comps with a new review today. 3090701's Airbnb mapping is still "likely".
10. **"Not returned = booked" is weak.** The cause of the twin rotation (3090701 missing 5-7 and 10-13 Jan, 3064856 missing 16-19 Jan, all offered) is NOT CHECKED. Median moves are mostly composition, so same-id medians are given alongside.
11. **Supported-move figures are estimates** from the fitted card model, with the DSO change applied to every night of the stay. The P13 10-20 Jan DSO percentages (-8% / -5%) are carried from earlier pulls; the 3 Jan reason pull confirms -8% on 3-7 Jan.
12. **Coverage:**
    - P02 and P03 are PriceLabs only.
    - P16, P18 and P19 have no data (second account).
    - P02, P03 and P10 have no sellable nights.
    - P20 Airbnb capacity is 6 vs policy 4 (day 37, t-p20-guests-1911); who set it is NOT CHECKED.
13. I did not make the end-of-run `get_listing_data` push check. That belongs to the PriceLabs auditor. My PriceLabs calls today ran after 06:59Z (logs, then 4 market reads, then 2 price-reason reads on 3064856 / 3090701 for 3 Jan), so the auditor can compare those listings' `last_date_pushed` against them.
