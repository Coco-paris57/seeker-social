# Competitor positioning: EAST batch (D = 2026-12-31, Thursday, New Year's Eve)

Batch: P04 Barking (Smoobu/PriceLabs 3562176, plus the unsynced Airbnb copy 1455), P12 Mile End and P20 Waterford Court. P07, P09 and P15 get numbers only.
- **P01:** comp set retired (left management; last night 20 Dec). No search, no row.
- **P07** is blocked on purpose and **P09** is handed back (policy). **P15** is not in this account (t-unmapped). Nothing is proposed for these three.
- **P12:** `handbacks.P12` (last night 13 Dec) still stands. **The Booking.com 20 Jan-20 Feb stay is now cancelled** (a-p12-handback-0412, **day 28**). Shown both ways: handback-aware and continuing.
- Scott Ellis Gardens and Eagle Wharf 13/19 are priced by comp-central.
- **NYE (tonight):** P04, P12 and P20 are all booked tonight (P04 Airbnb 27 Dec-4 Jan, P12 Booking.com 28 Dec-6 Jan, P20 Airbnb 27 Dec-3 Jan; reservations.csv 31 Dec). No unsold NYE night in this batch.

## Headline: answers to the coordinator
**1. P04: is the synced Airbnb listing 1657859794156786222 back? No (day 4).**
- Room page **HTTP 410 at 06:57:41Z (twice) and 07:10:37Z / 07:10:39Z**.
- Absent from all **26 targeted searches** (0.15 km box, 4 adults, 06:57:42-06:58:20Z) and from all **137 wide searches** of this batch (06:58:28-07:13:25Z), including the 29 wide P04 searches.
- Who removed it and why: still NOT CHECKED (t-p04-1657gone-2812).

**2. P04: is the unsynced copy 1455876748739910219 still on sale over booked nights? Yes, day 62, on all three booked stays (t-p04-doublebook).**
These are Airbnb cards (all-in, cleaning included), 4 adults, 0.15 km box, read today. Booked status comes from Smoobu reservations.csv and PriceLabs prices.csv (31 Dec).

| Stay | 1455 card total today | 30 Dec | Checked (UTC) | Our status of those nights |
|---|---|---|---|---|
| **2-4 Jan (2 n)** | **£452** | £452 | **06:57:42-06:57:44Z** | 2-3 Jan booked (last nights of the in-house Airbnb stay 27 Dec-4 Jan; **2 days away**) |
| 2-5 Jan (3 n) | **£600** | £600 | 06:57:44-06:57:45Z | 2-3 Jan booked, 4 Jan open |
| 3-5 Jan (2 n) | **£420** (strike £473) | £420 | 06:57:45-06:57:47Z | 3 Jan booked |
| 2-3, 3-4 Jan (1 n); 1-3 Jan; 31 Dec-2 Jan; 31 Dec-1 Jan; 1-2 Jan | not returned | not returned | 06:57:47-06:57:56Z | closed or minimum stay on 1455 (cause NOT CHECKED) |
| **15-18 Jan (3 n)** | **£544** (strike £619) | £544 | **06:57:57-06:57:59Z** | Airbnb stay 15-18 Jan booked |
| 15-17 / 16-18 Jan (2 n) | **£403 / £405** | £403 / £405 | 06:57:59-06:58:01Z | booked |
| 14-17 / 16-19 / 17-20 Jan (3 n) | **£543 / £544 / £540** | same | 06:58:01-06:58:06Z | 15-17 Jan booked |
| **21-26 Jan (5 n, the Booking.com stay)** | **£829** (strike £955) | £829 | **06:58:06-06:58:07Z** | Booking.com stay 21-26 Jan, room £443.81 |
| 21-23 / 22-24 / 24-26 Jan (2 n) | **£405 / £408 / £399** | same | 06:58:07-06:58:13Z | inside the Booking.com stay |
| 23-26 Jan (3 n) | **£544** | £544 | 06:58:10-06:58:11Z | inside the Booking.com stay |
| 20-22 Jan (2 n); 19-22 Jan (3 n) | **£403; £544** | same | 06:58:13-06:58:15Z | 21 Jan booked |
| 25-28 Jan (3 n) | **£543** | £543 | 06:58:15-06:58:17Z | 25 Jan booked |
| 26-29 Jan; 18-21 Jan; 4-7 Jan (3 n) | £543; £542; £562 | £568; £542; £562 | 06:58:17-06:58:20Z; 06:57:56Z | open |

- Every total on a booked night is **identical to 30 Dec** (only the strike-through display varies). The only move is 26-29 Jan (open) £568 -> £543.
- 1455 room page (06:58:21Z): 4.69 from 26 reviews, sleeps 6, not Superhost. Unchanged.
- **Ask (critical, unchanged): block 1455 today on 2-4 Jan, 14-20 Jan and 21-26 Jan**, then unlist or map it, and restore the synced listing. 2-3 Jan is now 2 days away.
- 1455 checkout was not run: the double sale is shown by search cards only (NOT VERIFIED at checkout).

**3. New saves on P04 / P20 since 30 Dec 06:00Z? None.** `get_user_logs` 30-31 Dec returned **0 entries at listing, group and account level**. A control read of 29 Dec for P04 returned Reyhan's four known saves, so the empty result is real. The **30 Dec 08:32Z push wave was the automatic job, not a person**. P20 DSOs read today: last change 29 Dec 22:08:55Z, so nothing new.

**4. How P04 is priced today:**
- Ours = Smoobu/PriceLabs 3562176. **Smoobu GET /api/rates at 07:00:07Z equals the PriceLabs price on every night 4 Jan-28 Feb** (0 differences).
- Compared all-in as **room + £142 cleaning / nights at 1.00x Smoobu** (estimate). With 1657 gone this is a reference for the Booking.com sale, not a card any guest sees. Booking.com prices: NOT CHECKED.
- The 1455 card is shown alongside. PriceLabs does not price it.

**5. P12: the 20 Jan-20 Feb cancellation, and what it does to the decision**
- **Smoobu (GET /api/rates, 07:00:07Z): all 31 nights 20 Jan-19 Feb are available again.** Together with 6-19 Jan and 20-28 Feb, P12 now has **54 open nights in the 60-day window (£11,956 at Smoobu)**, not 23 (£4,601).
- **Airbnb is selling them now.** The P12 card is returned on 20-23, 21-24 and 22-25 Jan, 5-9 Feb, all half-term stays and 16-20 Feb (07:01-07:05Z). The 26-29 Jan, 29 Jan-1 Feb and 1-4 Feb cards came from the 0.15 km recheck. Booking.com: NOT CHECKED.
- **PriceLabs has not seen the cancellation.** prices.csv (31 Dec) still marks 20 Jan-19 Feb as Booked. listing_data still shows next_30 53% / next_60 63% (last refresh 30 Dec 07:26:54Z, last push 07:26:55Z). The real figures from Smoobu are **6 of 30 nights = 20% and 6 of 60 = 10%**: only 31 Dec-5 Jan of the 28 Dec-6 Jan stay is booked. Market is 31% / 22%. The reopened nights carry rates PriceLabs worked out while it thought they were booked (£209-255). When the cancellation was made, and any fee: NOT CHECKED (channel owns the Smoobu modified-since read).
- **Yesterday's P12 push did land.** On the 23 nights that were open both days, Smoobu = PriceLabs today. So yesterday's "PriceLabs above Smoobu on 14 nights" is closed.
- **For the decision (day 28):** the "committed to 20 Feb" point is gone. **No stay holds P12 after the 6 Jan checkout.** Handing back after 5 Jan needs no cancellation.
  - Meanwhile all 54 nights are on sale on Airbnb and in Smoobu. Each day without a decision is a day a new booking can commit the flat again, as happened on 29 Dec.
  - **If handing back:** block 6 Jan onward in Smoobu today.
  - **If continuing:** record it. PriceLabs needs to re-read the calendar before any price call on 20 Jan-19 Feb (sync_now / refresh are not mine to run).
  - The continuing figures for the 18 Oct raised group: NOT CHECKED here (the occupancy analyst owns them). Yesterday's "23 open nights, £4,999 PL / £4,601 Smoobu" is withdrawn; today it is **54 nights, £11,956 Smoobu**.

## What changed since 30 Dec (reports/2026-12-30/sections/comp-east.md)
- **Bookings (Smoobu):** P12 Booking.com 20 Jan-20 Feb (31 n, room £3,051.13) **cancelled**. No new booking on P04, P12 or P20. Nothing else changed in this batch.
- **No saves** (see 3). The price moves below are the engine (30 Dec 08:32Z refresh for P04/P20; P12 07:26Z).
- **P20 engine: Occupancy Based Adjustment -10% now applies on P20** (`get_listing_prices` reason, refreshed 30 Dec 08:32:25Z). Example: 22 Jan uncustomised £259, OBA -10% to £234, DSO -10% to £210. Effects:
  - 22-29 Jan open nights fell **£20-25 a night** (22 Jan £235 -> £210; 29 Jan £253 -> £228).
  - **16 Jan £300 -> £267.** Reason: seasonality -27%, demand +3%, **Orphan Day -20%**, OBA -10%, DSO +50%.
  - Open-night room total 1 Jan-28 Feb: £7,240 -> £7,032 (31 n).
- **P04 engine:** OBA -20% now also covers 14 Jan (14 Jan £145 -> £115; reason read). Other open nights moved -£1 to -£3, and 29 Jan rose £128 -> £148. Open-night total: £6,378 -> £6,260 (48 n).
- **P12 engine:** small moves (6-9 Jan +£1-6; 14 Jan £199 -> £190; 20-28 Feb -£7 to -£10, 28 Feb +£14). PriceLabs still treats the reopened nights as booked.
- **Comps:**
  - P04: 1 comp moved more than £1 on a repeated stay (1387112821878102742 £164-196 vs £169-187). Medians are unchanged except 12-15 Jan £194.50 -> £192.33 and 26-29 Jan £177.33 -> £174.67.
  - P12: 1077363497194834681 +£3-10 on 6-16 Jan; the 6-9 Jan median rose £253.50 -> £255.17.
  - P20: 1316210326145130709 cut 3-7 Jan £260 -> £227.67 / £250 -> £217.25; 1516006875488990547 cut £2-5 in February. The comp swap moves the January medians (see next point).
- **Comp set: one replacement.** P20 comp **813089760121939738 returned HTTP 410 twice (07:10:32Z, 07:10:34Z)** and is absent from all 37 P20 searches. It is inactive and replaced by **1268820598406826590**:
  - 0.61 km, 2 BR, sleeps 4, 4.6 (35), not Superhost, returned on 19 of 37 P20 stays.
  - It is the closest to the old comp, which was 0.58 km, 4.33 (21).
  - Differentiators: NOT READ.
  - Because of the swap and 1516006875488990547 dropping out of two stays, the P20 medians are not like-for-like with yesterday's. Excluding the new comp: 3-6 Jan £254.33 (n 8), 22-25 / 25-28 Jan £271.34 (n 8).
  - 43 of 44 stored or own pages read with data (07:09-07:11Z). The other is our 1657 (410). Review counts moved: P20 1568001017881493647 24 -> 25; P04 1733027244747346716 34 -> 35.

## Method
- **Comp ids:** P04 7, P12 7, P20 12 (one replaced), P09 6, P15 7. Stored in `comps.csv` with source.
- **Stays** (the same for comps and ours; `date` in comps.csv = check-in):
  - Core: tonight 31 Dec-1 Jan; NYE 31 Dec-2 Jan; next Fri-Sun 1-3 Jan; midweek Tue-Thu 5-7 Jan; day-over-day 19-21, 21-24, 22-25, 23-25, 24-26, 25-27, 26-28, 27-29, 28-30, 29-31 Jan; **30 days out 30 Jan-1 Feb (new)**.
  - January weekends 8-11, 15-18 and 29 Jan-1 Feb. Half term (15-19 Feb): 12-15, 15-18 and 15-19 Feb.
  - **ExCeL late Feb: 23-26 Feb (new)** for P04 and P12. P20 is booked 22-28 Feb.
  - P04 extras: 4-7, 12-15, 18-21, 25-28, 26-29 Jan; 5-9 and 16-20 Feb.
  - **P12 extras, now covering the reopened nights:** 6-9, 10-13, 13-16, 18-20, **20-23, 26-29 Jan, 1-4, 5-9, 16-20 Feb**; 20-23, 22-25, 25-28 Feb.
  - P20 extras: 3-6, 3-7, 16-17, 25-28, 28-31 Jan; 7-10, 10-12, 19-22 Feb.
- **Access** (public Airbnb pages only, 0 failures, no bot-check bypass):
  - 26 targeted P04 searches (06:57:42-06:58:20Z).
  - 137 wide map searches (06:58:28-07:13:25Z), paginated.
  - 535 rechecks in a 0.3 km box (0.15 km for ours), 07:13:58-07:27:00Z, 55 hits.
  - 45 stored or own room pages and 3 new band pages. The other 371 band listings carry rating and review count from earlier reads (labelled).
- **Booking.com and Vrbo: NOT CHECKED.** Vrbo is not reachable from this session.
- **Prices:**
  - Airbnb card = displayed stay total / nights, including cleaning and the Airbnb service fee; taxes are not shown separately.
  - Ours = PriceLabs `data/snapshots/2026-12-31/prices.csv` (1 Jan-1 Mar), checked against Smoobu GET /api/rates at 07:00:07Z.
  - P12 nights that are Booked in PriceLabs but open in Smoobu are labelled "open in Smoobu 07:00Z (PL Booked)" in comps.csv.
  - Market = `get_listing_neighborhood_market`, 2-bedroom category, Nearby Listings: P04 87 listings, P12 123, P20 152.
- **Positioning:**
  - `quality_premium`: P12 4.27 vs 4.80 = -0.15; P04 1455 4.69 vs 4.83 = -0.056; P20 5.0 vs 4.705 = +0.118 from the tool. With only 6 reviews I keep the x0.85 line for P20, as on previous days.
  - `recommend` occupancy inputs: P04 43% / 22% vs market 17% / 12% (listing_data); P20 57% / 50% vs 25% / 17% (listing_data); **P12 20% / 10% from Smoobu** vs 31% / 22%. PriceLabs' 53% / 63% for P12 is stale.

## Summary per property
| Ref | Ours (avg £/n) | Comp median range (n) | Our pctl vs comps | Rating ours vs comp median | Reviews (gap) | `quality_premium` | `recommend` 30 / 60 | Supported position |
|---|---|---|---|---|---|---|---|---|
| P04 (3562176 all-in est., 1.00x Smoobu) | open stays £152.33-231; 1455 card £180.33-230.50 | £157.50-230 (2-7; 15-19 Feb £256.25, n 1) | all-in P0-P100. **4-15 Jan P25-P29 at -17% to -18%.** Market at or below P25 on 4-14 Jan and from 29 Jan; P27-P28 mid-Feb | 1455 4.69 vs 4.83 | 26 vs 30 (-4) | -0.056 | raise +5% / raise +5% (1455 card P75) | **-5.6% to 0% vs median.** 4-14 Jan -17% to -18% (under the line); 18-21 Jan +28% (comp n 5) / +10% (band n 14); 26 Jan-1 Feb -7% to +9%; February -10% to -14% |
| P20 | card 3-6 Jan £201.67; 3-7 Jan £190.50; 22-25 Jan £207.67; 25-28 Jan £201.33; 28-31 Jan £248.33; 15-19 Feb £252; 19-22 Feb £287; 16-17 Jan £355 (1 n) | £217.50-281 (6-12) | cards P0-P67 (median P33); market P44-P46 on 3-7 Jan, P73 on 16 Jan, P46-P67 later | 5.0 vs 4.705 | 6 vs 22 (-16) | tool +0.118; x0.85 line used | raise +21.8% / raise +21.8% | **x0.85 line to the median** (-15% to 0%) |
| P12 | card 6-9 Jan £200.67; 10-13 Jan £192.67; 15-18 Jan £217.67; 20-23 Jan £217; 29 Jan-1 Feb £252; 5-9 Feb £244.75; 15-19 Feb £249; 25-28 Feb £275.67 | £222.50-282 (3-6) | cards P0-P60 (median P40); market P57-P79 | 4.27 vs 4.80 | 15 vs 25 (-10) | -0.15 | **fix-listing 0% / fix-listing 0%** (real occupancy 20% / 10% vs market 31% / 22% at P40) | **Handback-aware: nothing.** Continuing: -15% to 0% vs median |
| P07 | blocked on purpose | band £151.75-183.75 (1BR) | n/a | n/a | n/a | n/a | n/a | nothing (policy) |
| P09 | handed back | comp £172-200.50 (n 1-3); band £149.83-192.50 | n/a | 5.0 vs 4.545 | 5 vs 25.5 | +0.15 | n/a | nothing to sell |
| P15 | second account | comp £135-170.50 (n 1-6) | n/a | n/a vs 4.83 | n/a vs 15 | n/a | n/a | reference only |
| P01 | retired | n/a | n/a | n/a | n/a | n/a | n/a | comp set retired |

## Calls refreshed today (proposals; nothing changed)
**P04 (a-p04-dec-0912, a-reyhan-1912, a-reyhan-2012, a-reyhan-3012; Reyhan's 29 Dec saves are confirm or revert)**
- **4-14 Jan: -15% -> 0%.** 11 open nights **£1,181 -> about £1,389 (+£208, estimate price / 0.85)**.
  - All-in £152.33-159.66 = **-17% to -18% vs the comp median**: 4-7 Jan £186.50 (n 4); 8-11 Jan £186.33 (n 7); 12-15 Jan £192.33 (n 4).
  - That is at or below market P25. OBA -20% now covers 14 Jan as well.
  - 0% lands about -8% (4-7 Jan about £170.90), still at the bottom of the line. Reverting only to -10% is +£69.
- **18-20 Jan -5% min 2: hold the price, query the minimum.** 18-21 Jan all-in £206.66 = +28% vs £161.67 (n 5) and +10% vs the band (£187.67, n 14); market P50. Min 2 against the 3-night policy minimum is Corentin's call.
- **26-31 Jan -15%: supported, confirm.** 26-29 Jan £190.33 = +9.0% vs £174.67 (n 6); 29-31 Jan £208 = +4.8% vs £198.50; **30 Jan-1 Feb (30 days out) £194.50 = -2.0% vs £198.50 (n 5)**; 29 Jan-1 Feb £179 = -7.4% vs £193.33 (n 7).
- **1-17 Feb: -10% -> -2%.** 17 nights £2,255 -> about £2,455 (+£200).
  - 5-9 Feb £170.25 = -12.1% vs £193.75 (n 4); 12-15 Feb £184 = -10.5% vs £205.67; 15-18 Feb £179.66 = -12.4% vs £205.17.
  - -2% lands about -6%, at the bottom of the line.
- **18-20 Feb: -10% -> +5%.** 3 nights £460 -> about £537 (+£77). 16-20 Feb all-in £178.50 = -13.5% vs £206.25 (n 2, thin) and -20.7% vs the band (£225, n 15).
- **21-28 Feb (ExCeL late Feb): -10% -> 0%** (was "-> -5%"). 8 nights £1,062 -> about £1,180 (+£118).
  - 23-26 Feb all-in £178 = -10.6% vs £199 (n 5) and -10% vs the band (£197.83, n 16).
  - -5% lands about -6.9%, just under the line; 0% lands about -3.3%. Taking it only to -5% is +£59.
- **March -2% min 4: NOT CHECKED** (outside the price window).
- **Order:** these move the Booking.com price only while 1657 is gone. Block 1455 first (t-p04-doublebook, t-p04-1657gone-2812).

**P12 (a-p12-handback-0412, day 28; a-p12-hold)**
- **Handback-aware:** the policy's last night is 13 Dec. The only stay that remains ends 6 Jan. I propose no price; the action is the decision and, if it is a handback, a block from 6 Jan.
- **Continuing only** (current DSOs, read today and unchanged since 25 Dec: 2-9 Jan -10%; 10-14 Jan -10% min 2; 15-16 Jan -5%; 17-21 Jan -5% min 2; 22 Jan-28 Feb -5%):
  - **6-9 Jan -10% -> 0%:** 4 nights £782 -> about £869 (+£87). Card £200.67 = P0 vs £255.17 (n 4); line £216.89-255.17.
  - **10-14 Jan -10% -> -5%:** 5 nights £939 -> about £991 (+£52). Card £192.67 = P33 vs £222.50 (n 6); line £189.12-222.50.
  - **13-19 Jan: hold.** Cards £204.33-220 vs £223.75-231.67 (-2% to -12%, inside the line).
  - **Reopened 20-28 Jan: hold -5%.** Cards £211.67-219.33 vs £225 (n 5), -2.5% to -6%.
  - **Reopened 29 Jan-9 Feb: no new DSO until PriceLabs re-reads the calendar.** Cards £244.75-252 are **+7.6% to +12% over the median** (£225-227.50, n 5), above the line (£191-227.50). These rates were set while PriceLabs thought the nights were booked. If they are still over the median after the refresh, -5% -> -10% is supported (estimate).
  - **Half term 12-20 Feb and 20-28 Feb: hold -5%.** Cards £249-268.33 vs £251-282 (in line); 25-28 Feb £275.67 vs £253.50 (+8.7%, n 4) is the one stay over the median. Re-check after the refresh.
  - `recommend` with the real occupancy (20% / 10% vs market 31% / 22%) says **fix-listing 0%**, not raise: P12 is behind market at P40, a conversion problem (4.27 from 15 reviews).

**P20 (a-p20-dec-0212, a-reyhan-2812, a-reyhan-2011, a-reyhan-3012; Reyhan's 29 Dec saves are confirm or revert)**
- **3-5 Jan: -15% min 3 -> -5%** (yesterday "-> 0%"). 3 nights £594 -> about £664 (+£70; 0% = +£105).
  - Card 3-6 Jan £201.67 = P11 vs median £227.67 (n 9); like-for-like without the new comp £254.33 (n 8).
  - Comp 1316210326145130709 cut £32 today, so 0% (card about £237) would sit over the 9-comp median. -5% (card about £225) is inside both lines.
- **6-7 Jan: -10% -> -5%** (+£23). Unchanged call. 5-7 Jan is still not purchasable at min 3 (card not returned); comp median £255.50 (n 6).
- **16 Jan +50% min 1 -> 0%, keep min 1.** Room **£267** (was £300); Orphan Day -20% and OBA -10% now apply under the +50%.
  - At 0% the night falls to the £180 minimum (-£87; card about £268, estimate).
  - Card today £355 for 1 night vs band £245.50 (n 2, thin); market P73.
- **22-27 Jan: -10% -> 0%** (yesterday "-8% / -4%"). 6 nights £1,211 -> about £1,346 (+£135; -5% = +£67).
  - Cards 22-25 Jan £207.67 and 25-28 Jan £201.33 = **P0** vs £261.67 (n 9). Against yesterday's like-for-like £245.34 that is -15% / -18%.
  - Cause: OBA -10% (engine) is now stacked on the -10% DSO. 0% lands the card about £231, inside the line on either median.
- **28-31 Jan (no DSO): hold.** Card £248.33 = P33 vs £265.33 (n 9); 29-31 Jan £290.50 vs £266.50 (n 6); 28-30 Jan £260 vs £260.50.
- **7-17 Feb: -8% -> 0%** (+£223; -2% = +£167). Card 15-19 Feb £252 = P45 vs £279 (n 11). 7-10, 12-15 and 15-18 Feb are **not purchasable on Airbnb at min 4** (cards not returned) while the comps sell them (medians £271.34-281); the minimum-stay rule is t-p20-minstay-2711.
- **18-21 Feb: hold.** 19-22 Feb card £287 = P55 vs £281 (n 11).
- `recommend` says raise +21.8% (booked +32% / +33% vs market at P33). The x0.85 line caps the supported move at the comp median per stay, so the per-date calls above are the supported size.

## Comp tables
Airbnb all-in £/night including cleaning, checked 2026-12-31 06:58Z-07:27Z.
- "(x)" = the same comp and stay on 30 Dec, where it differs by more than £1.
- `*` = found by the 0.3 km recheck (0.15 km for ours).
- "–" = not returned (booked, unavailable or minimum stay).
- Differentiators are carried from the listing-page reads of 25 Oct-30 Dec. Rating and reviews were re-read today.

#### P20

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 3 Jan-6 Jan | 3 Jan-7 Jan | 5 Jan-7 Jan | 16 Jan-17 Jan | 22 Jan-25 Jan | 25 Jan-28 Jan | 27 Jan-29 Jan | 28 Jan-31 Jan | 29 Jan-31 Jan | 30 Jan-1 Feb | 7 Feb-10 Feb | 12 Feb-15 Feb | 15 Feb-18 Feb | 15 Feb-19 Feb | 19 Feb-22 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [944872208662374170](https://www.airbnb.co.uk/rooms/944872208662374170) | 0.12 | 4 | 4.89 (55) | Houseboat, marina view; Superhost; Superhost/Guest fav | 281 | 279 | – | – | 281* | 281 | – | 281 | – | – | 281* | 281 | 281* | 279 | 281 |
| [1568001017881493647](https://www.airbnb.co.uk/rooms/1568001017881493647) | 0.34 | 4 | 4.88 (25) | Terrace; free parking; free cancellation; -£90 per stay since 24 Dec (held); Guest fav | 224.67 (227.67) | 217.5 (219.75) | 243.5 | – | 227.67 | 227.67 | 243.5 | 227.67 | 243.5 | 243.5 | 227.67 | 227.67 | 227.67 | 219.75 | 227.67 |
| [789954794593691037](https://www.airbnb.co.uk/rooms/789954794593691037) | 0.48 | 4 | 4.89 (19) | Paid parking; - | – | – | 298* | – | 261.67* | 261.67 | 271.5 | 265.33 | 277.5 | 277.5 | – | – | 349.67 | 344.5 | 349.67 |
| [1316210326145130709](https://www.airbnb.co.uk/rooms/1316210326145130709) | 0.5 | 5 | 4.83 (60) | Lift; 2 bath; - | 227.67 (260) | 217.25 (250) | – | – | – | – | – | – | – | – | 299.67 | 306.33 | 291 | 283.75 | 303 |
| [27538942](https://www.airbnb.co.uk/rooms/27538942) | 0.51 | 5 | 4.6 (10) | Lift/paid parking/river view/balcony; 2 bath; - | 424 | 421.5 | – | – | 382.67 | 382.67 | – | 382.67 | – | – | 382.67 | 382.67 | 382.67 | 380.25 | 382.67 |
| [790672189611831800](https://www.airbnb.co.uk/rooms/790672189611831800) | 0.55 | 4 | 4.41 (17) | Paid parking; - | – | – | 267.5 | – | 227 | 227 | 247 | 227 | 247 | 247 | 261.67 | 276.33 | 261.67 | 251.5 | 276.33 |
| [51380799](https://www.airbnb.co.uk/rooms/51380799) | 0.61 | 4 | 4.62 (13) | Lift/paid parking/balcony; - | 368.67 | 365.25* | – | – | 333.33* | 333.33 | – | 333.33 | – | – | 333.33 | 333.33 | 333.33 | 329.75 | 333.33 |
| [6488364](https://www.airbnb.co.uk/rooms/6488364) | 0.61 | 4 | 4.58 (19) | Lift/paid parking/balcony; - | 219.33 | 217.25 | – | – | – | – | – | – | – | – | 210.67 (212.67) | 226.33 | 202 | 204.5 | 219.67 |
| [1516006875488990547](https://www.airbnb.co.uk/rooms/1516006875488990547) | 0.64 | 4 | 4.79 (19) | Lift/Thames view; Superhost; free cancellation; Superhost | – | – | – | – | – | – | 188.5 | – | – | – | – | 180.33 (185) | 173.33 (175.67) | 169.25 (171.5) | 183.67 (187) |
| [1452860543390941869](https://www.airbnb.co.uk/rooms/1452860543390941869) | 0.27 | 5 | 4.58 (78) | Parking (title); kept since 23 Dec; - | 202.67 | 200.5 | 206.5 | – | 210.33 | 222* | 226 | 241.67 | 255.5 | 241 | 218* | 237.33 | 218 | – | – |
| [1343981071946969781](https://www.airbnb.co.uk/rooms/1343981071946969781) | 0.76 | 4 | 5.0 (25) | Balcony; Superhost; Superhost/Guest fav | 298.33* | 286.25 | 310 | – | 315 | 290 | 310 | 306.67 | 335 | 335 | 298.33 | 315 | 290 | 280* | 315 |
| [1268820598406826590](https://www.airbnb.co.uk/rooms/1268820598406826590) | 0.61 | 4 | 4.6 (35) | added 31 Dec (replaces 813089760121939738, HTTP 410); differentiators NOT READ (title: riverside); - | 198.67 | 186.75 | 223 | – | 229.33 | 221.33 | 245.5 | 261.67 | 307 | 251.5 | – | 241 | 233 | 221 | 260 |
| **Ours 1791529331262420081** card | | | | | 201.67 | 190.5 | – | 355 | 207.67 | 201.33 | – | 248.33 | 290.5 | – | – | – | – | 252 | 287 |
| Room (PriceLabs), avg/n | | | | | 198 | 199.75 | 198 | 267 | 206 | 197.67 | 209 | 231 | 239 | 236.5 | 232.67 | 245.67 | 229.67 | 238.25 | 263 |
| PriceLabs market pctl (room) | | | | | P44 | P46 | P46 | P73 | P52 | P46 | P51 | P59 | P61 | P62 | P59 | P63 | P57 | P60 | P67 |
| **Comp median (n)** [30 Dec] | | | | | **227.67** (9) [260] | **217.5** (9) [250] | **255.5** (6) [243.5] | **–** (0) [–] | **261.67** (9) [245.34] | **261.67** (9) [245.34] | **245.5** (7) [243.5] | **265.33** (9) [265.33] | **266.5** (6) [251.25] | **249.25** (6) [–] | **281** (9) [271.34] | **276.33** (11) [276.33] | **271.34** (12) [271.34] | **279** (11) [279] | **281** (11) [281] |
| Band median (n) | | | | | 233 (23) | 225.38 (26) | 246.75 (20) | 245.5 (2) | 237.5 (22) | 241.67 (29) | 246.25 (16) | 261.34 (28) | 275 (13) | 251.5 (13) | 275 (27) | 276.33 (30) | 277.5 (34) | 263.88 (30) | 285.84 (26) |

#### P04

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 4 Jan-7 Jan | 5 Jan-7 Jan | 8 Jan-11 Jan | 12 Jan-15 Jan | 15 Jan-18 Jan | 18 Jan-21 Jan | 26 Jan-29 Jan | 29 Jan-31 Jan | 29 Jan-1 Feb | 30 Jan-1 Feb | 5 Feb-9 Feb | 12 Feb-15 Feb | 15 Feb-19 Feb | 16 Feb-20 Feb | 23 Feb-26 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1193087690344044898](https://www.airbnb.co.uk/rooms/1193087690344044898) | 0.25 | 6 | 4.83 (18) | none listed; Superhost | – | – | 261 | 261 | 261 | 261 | 261 | – | 261 | – | 256.25 | 260 | 256.25 | 256.25 | 260 |
| [1561622457725657732](https://www.airbnb.co.uk/rooms/1561622457725657732) | 1.51 | 6 | 4.0 (14) | added 21 Dec (replaced 985683261536682900); differentiators NOT READ; - | 114.33 | – | 114.67 | 116.33 | – | 110.67 | 110 | 129 | 117 | 125.5 | 111.5 (112.75) | 122.33 | – | – | 115.33 |
| [1733027244747346716](https://www.airbnb.co.uk/rooms/1733027244747346716) | 1.74 | 5 | 4.97 (35) | Free parking; Superhost/Guest fav | – | – | 121.67 | – | – | 144.33 | 145.33 | – | 150.67 | – | – | – | – | 156.25 | – |
| [1577633201778145138](https://www.airbnb.co.uk/rooms/1577633201778145138) | 1.95 | 5 | 4.74 (43) | Free parking; Superhost | 198.33* | 200 | 198.33* | 198.33 | – | – | – | 198.5 | 196.67 | 198.5 | 188.5 | 212.33 | – | – | 185.33 |
| [593405916827094880](https://www.airbnb.co.uk/rooms/593405916827094880) | 2.02 | 5 | 4.13 (30) | none listed; - | 189.67 | 189.5 | 186.33 | 186.33 (190.67) | 199 | 199 | 199 | 199 | 199 | 199 | 199 | 199 | – | – | 199 |
| [1387112821878102742](https://www.airbnb.co.uk/rooms/1387112821878102742) | 2.57 | 6 | 4.84 (32) | Parking (in name); - | – | 170.5 | 184 | – | – | 161.67 | 164 (169.33) | 196 (187) | 178.67 (172.67) | 179 | – | – | – | – | – |
| [1601606251010507286](https://www.airbnb.co.uk/rooms/1601606251010507286) | 2.68 | 5 | 4.9 (21) | Free street parking; Superhost/Guest fav | 183.33 | 200 | 190.67 | – | – | – | 185.33 | 214 | 193.33 | 208 | – | – | – | – | 204.33 |
| **Ours 1455876748739910219** card | | | | | 187.33* | 207 | 180.33* | 182 | 181.33 | 180.67 | 181 | 230.5 | 209 | 229 | 205.25 | 215.33 | 207 | 211 | 210.33 |
| Room (PriceLabs), avg/n | | | | | 105 | 105 | 106 | 112.33 | 145 | 159.33 | 143 | 137 | 131.67 | 123.5 | 134.75 | 136.67 | 137.25 | 143 | 130.67 |
| PriceLabs market pctl (room) | | | | | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P28 | P50 | P34 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | at or below P25 | P27 | P28 | at or below P25 |
| Comp median (n) [30 Dec] | | | | | **186.5** (4) [186.5] | **194.75** (4) [194.75] | **186.33** (7) [186.33] | **192.33** (4) [194.5] | **230** (2) [230] | **161.67** (5) [161.67] | **174.67** (6) [177.33] | **198.5** (5) [198.5] | **193.33** (7) [193.33] | **198.5** (5) [–] | **193.75** (4) [188.5] | **205.67** (4) [205.67] | **256.25** (1) [256.25] | **206.25** (2) [206.25] | **199** (5) [–] |
| Band median (n) | | | | | 196.67 (12) | 176 (9) | 186.33 (15) | 197.5 (14) | 225.33 (10) | 187.67 (14) | 183 (17) | 184.5 (9) | 189 (15) | 195.75 (14) | 199 (17) | 212.33 (13) | 217.75 (12) | 225 (15) | 197.83 (16) |

#### P12

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 6 Jan-9 Jan | 10 Jan-13 Jan | 13 Jan-16 Jan | 15 Jan-18 Jan | 18 Jan-20 Jan | 20 Jan-23 Jan | 22 Jan-25 Jan | 26 Jan-29 Jan | 29 Jan-1 Feb | 1 Feb-4 Feb | 5 Feb-9 Feb | 12 Feb-15 Feb | 15 Feb-19 Feb | 16 Feb-20 Feb | 20 Feb-23 Feb | 23 Feb-26 Feb | 25 Feb-28 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1077363497194834681](https://www.airbnb.co.uk/rooms/1077363497194834681) | 0.5 | 5 | 4.43 (14) | none listed; - | 228.33 (225) | 235 (225) | 231.67 (225) | 225 | 237.5 | 225 | 225 | 225 | 225 | 225 | 218.75 | 225 | 218.75 | 218.75 | 225 | 225 | 225 |
| [1098554019818216597](https://www.airbnb.co.uk/rooms/1098554019818216597) | 0.55 | 5 | 4.89 (19) | Paid parking; - | 283.33 | 280 | 283.33 | 293.33 | – | 283.33 | 293.33 | 276.67 | 293.33 | 346.67 | 349 | 358.67* | 340 | 344.5 | 352.67 | 346.67 | 358.67 |
| [1120913156789373408](https://www.airbnb.co.uk/rooms/1120913156789373408) | 0.79 | 5 | 4.87 (82) | none listed; Superhost | – | 144 | 153 (154.33) | 160.33 (162.33) | – | – | – | – | 151.33 | 143.67 | 160.75 | – | – | – | – | 154.33 | 170 |
| [1670196516322802487](https://www.airbnb.co.uk/rooms/1670196516322802487) | 0.83 | 6 | 4.8 (25) | none listed; Superhost | 210* | 210 | 210* | 210 | 210* | 210 | 210* | 210 | 218.33 | – | 227.5 | – | 220 | 223.75* | – | – | – |
| [29297702](https://www.airbnb.co.uk/rooms/29297702) | 1.0 | 6 | 4.54 (13) | Paid parking/balcony (placeholder price, excluded); - | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1035 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1031 (excl.) | 1032.33 (excl.) | 1031 (excl.) | 1031 (excl.) | 1032.33 (excl.) | 1032.33 (excl.) | 1065.67 (excl.) |
| [1383544079404594066](https://www.airbnb.co.uk/rooms/1383544079404594066) | 1.15 | 7 | 4.59 (32) | Lift; - | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282 | 282* | 282 |
| [8483407](https://www.airbnb.co.uk/rooms/8483407) | 0.19 | 6 | 4.81 (257) | added 12 Dec (replaces 53017356); Superhost | – | 185.67 | – | – | 195.5 | 192.67 | 199.67 | 185.67 | – | 185.67 | – | – | – | – | – | – | – |
| **Ours 1414703602412646285** card | | | | | 200.67 | 192.67 | 204.33 | 217.67 | 220 | 217 | 219.33 | 211.67* | 252* | 247.67* | 244.75 | 268.33 | 249 | 254.75 | 260.67 | 256.67 | 275.67 |
| Room (PriceLabs), avg/n | | | | | 196.67 | 186.33 | 201.33 | 219 | 205.5 | 218 | 221 | 211.33 | 224.33 | 219.33 | 230.25 | 242.33 | 235 | 241.25 | 234 | 229.33 | 250.67 |
| PriceLabs market pctl (room) | | | | | P60 | P57 | P63 | P72 | P67 | P72 | P73 | P69 | P74 | P72 | P74 | P78 | P77 | P78 | P76 | P75 | P79 |
| **Comp median (n)** [30 Dec] | | | | | **255.17** (4) [253.5] | **222.5** (6) [217.5] | **231.67** (5) [225] | **225** (5) [225] | **223.75** (4) [223.75] | **225** (5) [–] | **225** (5) [225] | **225** (5) [–] | **225** (5) [225] | **225** (5) [–] | **227.5** (5) [–] | **282** (3) [282] | **251** (4) [251] | **252.88** (4) [–] | **282** (3) [282] | **253.5** (4) [–] | **253.5** (4) [253.5] |
| Band median (n) | | | | | 212.67 (17) | 198.33 (22) | 207.33 (21) | 215.33 (21) | 206.5 (17) | 217.83 (24) | 219.67 (20) | 203.33 (24) | 220 (24) | 207.67 (27) | 227.5 (28) | 232.67 (17) | 220.75 (26) | 224 (23) | 228.83 (22) | 202 (22) | 235.33 (23) |

#### P09

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 19 Jan-21 Jan | 21 Jan-24 Jan | 22 Jan-25 Jan | 24 Jan-26 Jan | 27 Jan-29 Jan | 29 Jan-31 Jan |
|---|---|---|---|---|---|---|---|---|---|---|
| [49956451](https://www.airbnb.co.uk/rooms/49956451) | 0.15 | 4 | 4.22 (27) | balcony; - | – | – | – | – | – | – |
| [52679401](https://www.airbnb.co.uk/rooms/52679401) | 0.24 | 4 | 4.42 (89) | none listed; - | – | – | – | – | – | – |
| [1376679869251315227](https://www.airbnb.co.uk/rooms/1376679869251315227) | 0.32 | 3 | 4.7 (23) | none listed; - | – | 131.67 | 131.67* | 143.5* | – | – |
| [1224431716304626406](https://www.airbnb.co.uk/rooms/1224431716304626406) | 0.47 | 3 | 4.93 (30) | balcony; Superhost/Guest fav | 200.5 | 196.67 | 196.67 | 200.5 | 200.5 | 200.5 |
| [1501211872839579235](https://www.airbnb.co.uk/rooms/1501211872839579235) | 0.68 | 3 | 4.29 (24) | none listed; - | – | – | – | – | – | – |
| [958156921765583815](https://www.airbnb.co.uk/rooms/958156921765583815) | 0.93 | 3 | 4.67 (18) | Skyline view/balcony; - | – | 244.67* | 245.67* | – | – | – |
| **Ours 1681417771483132994** card | | | | | – | – | – | – | – | – |
| Room (PriceLabs), avg/n | | | | | 142.5 | 142.67 | 135.67 | 124 | 140.5 | 144.5 |
| PriceLabs market pctl (room) | | | | | – | – | – | – | – | – |
| **Comp median (n)** [30 Dec] | | | | | **200.5** (1) [200.5] | **196.67** (3) [196.67] | **196.67** (3) [196.67] | **172** (2) [172] | **200.5** (1) [200.5] | **200.5** (1) [200.5] |
| Band median (n) | | | | | 188 (10) | 149.83 (16) | 150.33 (15) | 171.5 (13) | 187 (13) | 192.5 (9) |

#### P15

| Airbnb id | km | Sleeps | Rating (n) | Differentiators; badges | 1 Jan-3 Jan | 5 Jan-7 Jan | 19 Jan-21 Jan | 22 Jan-25 Jan | 24 Jan-26 Jan | 27 Jan-29 Jan | 29 Jan-31 Jan | 30 Jan-1 Feb |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1617544963466664181](https://www.airbnb.co.uk/rooms/1617544963466664181) | 0.64 | 5 | 4.58 (12) | none listed; - | – | 111 | 170.5 | 176.33 | 170.5 | 170.5* | 195.5 (218) | 203 |
| [1371771992549776701](https://www.airbnb.co.uk/rooms/1371771992549776701) | 0.74 | 4 | 4.93 (15) | none listed; Superhost/Guest fav | – | – | – | 183.67 | – | – | – | – |
| [1557062894259099964](https://www.airbnb.co.uk/rooms/1557062894259099964) | 0.8 | 3 | 4.83 (18) | Paid parking; Superhost | 152 (160) | 135 | 135 | 151.67 | 135 | 135 | 160 | 147.5* |
| [1444741453093610023](https://www.airbnb.co.uk/rooms/1444741453093610023) | 0.84 | 4 | 4.71 (14) | Lift/Paid parking; - | – | 167.5 | 170.5 (167.5) | 159.67 | 167.5 | 167.5* | 167.5 | 167.5 |
| [1034861651385070287](https://www.airbnb.co.uk/rooms/1034861651385070287) | 0.85 | 4 | 4.92 (26) | Free parking; Guest fav | – | 145 | 181 | 181 | 181* | 181 | 181 | 181* |
| [49353522](https://www.airbnb.co.uk/rooms/49353522) | 0.96 | 3 | 4.84 (208) | Garden view/Lift/Paid parking off; Superhost | – | 122.5 | 122.5 | 116.67* | 124 | 122.5 | 125.5* | 125.5* |
| [1528442618668335413](https://www.airbnb.co.uk/rooms/1528442618668335413) | 1.04 | 4 | 4.64 (14) | Lift; - | – | – | – | – | – | – | – | – |
| **Comp median (n)** [30 Dec] | | | | | **152** (1) [160] | **135** (5) [135] | **170.5** (5) [167.5] | **168** (6) [168] | **167.5** (5) [167.5] | **167.5** (5) [167.5] | **167.5** (5) [167.5] | **167.5** (5) [–] |
| Band median (n) | | | | | 152 (3) | 133 (12) | 128.25 (12) | 176.33 (7) | 128.25 (10) | 128 (11) | 160 (9) | 154 (7) |

#### P07, P09, P15 (numbers only)
- **P07 Woolwich** (blocked on purpose; 1BR band only). Band medians: tonight / NYE none returned; 1-3 Jan £165.25 (n 4); 5-7 Jan £151.75 (2); 19-21 Jan £172 (5); 21-24 / 22-25 Jan £169 (7); 23-25 Jan £181.50 (5); 24-26 Jan £179.25 (4); 25-27 / 26-28 / 27-29 Jan £174.25 (6); 28-30 Jan and 30 Jan-1 Feb £179 (6); 29-31 Jan £183.75 (6).
- **P09 Greenwich** (handed back): comp medians £200.50 (n 1) on most January stays; 21-24 / 22-25 Jan £196.67 (3); 24-26 Jan £172 (2). Ours 5.0 (5) vs comp median 4.545 (25.5). Ours not returned (blocked).
- **P15 Devons Road** (second account): comp medians 1-3 Jan £152 (1); 5-7 Jan £135 (5); 19-21 Jan £170.50 (5); 22-25 Jan £168 (6); 24-31 Jan and 30 Jan-1 Feb £167.50 (5). Comp median rating 4.83 (15).

## Plan items in this batch (status 31 Dec)
| Item | Status |
|---|---|
| **t-p04-doublebook** | **Day 62, not fixed.** 1455 sells booked 2-3 Jan (£452 / £600 / £420, 06:57:42-06:57:47Z; 2 days away), booked 15-17 Jan (£403-£544, 06:57:57-06:58:06Z) and the Booking.com 21-26 Jan stay (£829, 06:58:06Z; £399-£544 inside it). Totals are identical to 30 Dec. Block 2-4, 14-20 and 21-26 Jan today. |
| **t-p04-1657gone-2812** | **Day 4, not fixed.** HTTP 410 at 06:57:41Z and 07:10:37Z; 0 of 26 targeted and 0 of 137 wide searches. |
| **a-p04-dec-0912 / a-reyhan-1912 / a-reyhan-2012 / a-reyhan-3012 (P04)** | No new save. Evidence: 4-14 Jan -15% -> 0% (+£208); 18-20 Jan hold price, query min 2; 26-31 Jan -15% supported; 1-17 Feb -> -2% (+£200); 18-20 Feb -> +5% (+£77); **21-28 Feb -> 0% (+£118; was -5%)**. |
| **a-p20-dec-0212 / a-reyhan-2812 / a-reyhan-2011 / a-reyhan-3012 (P20)** | No new save; **OBA -10% now applies (engine)**. Evidence: **3-5 Jan -> -5% (+£70; was 0%)**; 6-7 Jan -> -5% (+£23); 16 Jan +50% -> 0% min 1 (-£87, to the £180 floor); **22-27 Jan -> 0% (+£135; was -8% / -4%)**; 7-17 Feb -> 0% (+£223); 20-21 Feb min 2 recognised. |
| **a-p12-handback-0412 / a-p12-hold** | **Day 28. The 31-night stay is cancelled: no stay holds P12 after 6 Jan.** 54 nights (£11,956 Smoobu) are open and on sale on Airbnb. PriceLabs still counts them as booked (53% / 63% vs a real 20% / 10%). Decide; if handing back, block from 6 Jan. If continuing: 6-9 Jan +£87, 10-14 Jan +£52, hold the rest until PriceLabs re-reads the calendar. |
| **t-pl-1819dec-0412** | P04 OBA -20% now through 14 Jan; **P20 OBA -10% now active** (both from reason reads today). |
| **t-pl-push-1811** | P12 Smoobu = PriceLabs on all 23 nights open both days (yesterday's 14-night gap closed). P12 has not refreshed since the cancellation. |
| **t-p20-minstay-2711** | 7-10, 12-15 and 15-18 Feb are still not purchasable at min 4; 5-7 Jan is still not purchasable at min 3. |
| **t-comps** | **1 replacement: P20 813089760121939738 (HTTP 410) -> 1268820598406826590.** Still unpriced on every stay: P09 49956451, 52679401 and 1501211872839579235; P15 1528442618668335413. |

## Files
- Rows appended: `/home/user/seeker-social/seeker-estates/revenue/data/snapshots/2026-12-31/comps.csv`, **3,134 comp-east rows** (984 comp, 1,880 band, 218 ours, 52 targeted 1455/1657 rows), appended under `flock .comps.csv.lock`. Each row has platform, URL, stay, adults, displayed total, whether cleaning is included, check time and search URL.
- Scratch:
  - `/tmp/claude-0/s/091863761857/scratchpad/comp-east31/raw/` (`analysis.json`, `check1455.json`, `search_log.tsv`, `recheck.json`, `rooms_stored.json`, `tables.md`, `support.txt`, `cmp.txt`).
  - `/tmp/claude-0/s/091863761857/scratchpad/comp-east31/dl/` (market extracts P04/P12/P20 and `smoobu_rates.json`).

```json
{"findings":[
{"ref":"P04","severity":"critical","finding":"Unsynced Airbnb copy 1455876748739910219 is still bookable over all three booked stays, day 62, at totals identical to 30 Dec. Booked 2-3 Jan (2 days away): 2-4 Jan £452 (06:57:42Z), 2-5 £600, 3-5 £420. Booked 15-17 Jan: 15-18 £544 (06:57:57Z), 15-17 £403, 16-18 £405. Booking.com 21-26 Jan stay: 21-26 £829 (06:58:06Z), 21-23 £405, 22-24 £408, 23-26 £544, 24-26 £399. Block 1455 on 2-4, 14-20 and 21-26 Jan today.","source":"Airbnb public search, 0.15 km box, 4 adults, 31 Dec 06:57:42-06:58:20Z; reservations.csv 31 Dec"},
{"ref":"P04","severity":"critical","finding":"Synced Airbnb listing 1657859794156786222 is still gone, day 4: HTTP 410 at 06:57:41Z and 07:10:37Z; absent from 26 targeted and 137 wide searches. PriceLabs prices for 3562176 reach Booking.com only. Smoobu = PriceLabs on every night 4 Jan-28 Feb (GET /api/rates 07:00:07Z).","source":"Airbnb room page and searches, 31 Dec; Smoobu GET"},
{"ref":"P12","severity":"critical","finding":"Day 28. With the Booking.com 20 Jan-20 Feb stay cancelled, no stay holds P12 after the 6 Jan checkout, so the 'committed to 20 Feb' point is gone. Smoobu shows all 31 nights open again: 54 open nights in the 60-day window (£11,956 at Smoobu), and Airbnb is selling them (cards returned on 20-25 Jan and 5-28 Feb). PriceLabs still treats 20 Jan-19 Feb as Booked (next_30 53% / next_60 63%, last refresh 30 Dec 07:26:54Z); the real figures are 20% / 10%. Decide today. If handing back, block from 6 Jan before a new booking commits the flat again. If continuing, 6-9 Jan -10% -> 0% (+£87) and 10-14 Jan -10% -> -5% (+£52); make no new DSO on the reopened nights until PriceLabs re-reads the calendar (29 Jan-9 Feb cards are +7.6% to +12% over the median).","source":"reservations.csv 30 vs 31 Dec; Smoobu GET /api/rates 07:00:07Z; listing_data and prices.csv 31 Dec; get_listing_date_overrides; comp-east Airbnb comp set (7 comps)"},
{"ref":"P04","severity":"high","finding":"No new save since 30 Dec (get_user_logs 30-31 Dec: 0 entries at listing, group and account level; the 29 Dec control read returns the known saves), so the 30 Dec 08:32Z wave was the automatic job. Evidence on Reyhan's 29 Dec cuts (confirm or revert): 4-14 Jan -15% -> 0% (+£208; all-in -17% to -18% vs comp median, market at or below P25, OBA -20% now through 14 Jan); 26-31 Jan -15% supported (-7% to +9%); 1-17 Feb -> -2% (+£200); 18-20 Feb -> +5% (+£77); 21-28 Feb (ExCeL) -> 0% (+£118; 23-26 Feb all-in -10.6% vs £199, n 5); 18-20 Jan hold price, min 2 for Corentin.","source":"get_user_logs; get_listing_prices reason 14 Jan; comp-east Airbnb comp set (7 comps); prices.csv 31 Dec"},
{"ref":"P20","severity":"high","finding":"No save since 29 Dec 22:08:55Z, but the engine now applies OBA -10% on P20 (refresh 30 Dec 08:32:25Z). 22-29 Jan fell £20-25 a night, and 16 Jan fell £300 -> £267 (Orphan -20%, OBA -10%, DSO +50%). Cards 22-25 Jan £207.67 / 25-28 Jan £201.33 = P0 vs £261.67 (n 9). Calls: 3-5 Jan -15% -> -5% (+£70; a comp cut £32 so 0% is no longer supported); 6-7 Jan -> -5% (+£23); 16 Jan +50% -> 0% min 1 (to the £180 floor, -£87); 22-27 Jan -10% -> 0% (+£135); 7-17 Feb -8% -> 0% (+£223); hold 28-31 Jan and 18-21 Feb. Comp 813089760121939738 went inactive (HTTP 410) and was replaced by 1268820598406826590.","source":"get_user_logs; get_listing_date_overrides; get_listing_prices reason 16-22 Jan; comp-east Airbnb comp set (12 comps); neighbourhood market 31 Dec"}
],
"gaps":["Booking.com and Vrbo comp and own prices NOT CHECKED (Vrbo not reachable; no Booking.com bot-check bypass)","Who removed P04 1657 and why NOT CHECKED","P12 cancellation time, who cancelled and any fee or payout NOT CHECKED (channel owns the Smoobu modified-since read)","P12 18 Oct raised-group continuing figures NOT CHECKED here (occupancy)","1455 checkout not run: double sale shown by search cards only (NOT VERIFIED)","1455 closed vs minimum stay on 31 Dec-3 Jan 1- and 2-night stays NOT CHECKED","371 band listings carry rating and reviews from earlier reads","New P20 comp 1268820598406826590 and P04 comp 1561622457725657732 differentiators NOT READ","P09 three and P15 one stored comp unpriced on every stay","P04 March -2% outside the price window","DSO revenue effects are estimates (price / DSO factor); OBA and orphan interaction not modelled","P04 all-in at 1.00x Smoobu is an estimate; the Booking.com guest price NOT CHECKED","P12 OBA setting NOT CHECKED, so how far the reopened-night prices fall after a PriceLabs refresh is unknown"]}
```

Data gaps:
- Booking.com and Vrbo: NOT CHECKED (Airbnb only; Vrbo is not reachable from this session).
- Why P04 1657 is gone and who removed it: NOT CHECKED.
- P12 cancellation time, who cancelled it, and any fee or payout: NOT CHECKED here (channel). The P12 18 Oct raised-group continuing figures: NOT CHECKED here (occupancy).
- 1455 checkout was not run, so the double sale is shown by search cards only (NOT VERIFIED at checkout). Whether 1455 is closed or under a minimum stay on the 31 Dec-3 Jan 1- and 2-night stays: NOT CHECKED.
- 371 of 374 band listings carry rating and review count from earlier reads (3 new pages read today).
- Differentiators NOT READ for the new P20 comp 1268820598406826590 and for P04 comp 1561622457725657732. Still unpriced on every stay: P09 49956451, 52679401 and 1501211872839579235, and P15 1528442618668335413.
- The P04 all-in figure (room + £142 / nights at 1.00x Smoobu) is an estimate, not a card any guest sees.
- DSO £ effects are estimates (price / DSO factor). The OBA and orphan interaction is not modelled. P04 March -2% is outside the price window (NOT CHECKED). P12 OBA setting: NOT CHECKED.
