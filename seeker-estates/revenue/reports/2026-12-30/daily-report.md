# Seeker Estates - Daily revenue report, 2026-12-30 (Wednesday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks, relisting and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-30/kpi_pack.json` and `kpi_summary.md`. Headline last 30: 139 n / £33,371.11 / 33.1% / ADR £240.08 / RevPAR £79.46.
  - **Failing check lines:** paid-vs-price on **P06 (-36%)** and **P20 (-20%)**; "not in PriceLabs" on P15-P19. Warnings: P04 paid-vs-price (-14%), P11 booked vs market (21% vs 31%) and paid-vs-price (-14%), P13 booked vs market (10% vs 26%). P14 100% at its £536 minimum (special setup: numbers only).
  - **The kpi_pack rate-leak lines overstate Booking.com stays** (channel §2): PriceLabs stores Booking.com revenue ex VAT (room / 1.2) and compares it with a VAT-inclusive `booked_price`. P04 -19.6% is about **-14.9%** with VAT; P11 -23.2% is about **-7.8%**. Both moved on real bookings; P05 (-10.4%) and P20 (-28.6%) moved without one. Code fix proposed as a task (row 26), not made.
  - kpi_pack still lists `market.csv`, `comps.csv` and `channel_checks.csv` as "empty" (built before the agents wrote them). ARI, RGI and price percentiles are null; `direct_share`, `channel_mix` and the portfolio `pickup_7d` are null (pickup is taken from occupancy). kpi_pack `forward_occ_30` uses its own window and denominator (P04 0.414, P05 0.448, P06 0.414, P11 0.207, P13 0.103, P20 0.552); this report uses occupancy's Smoobu figures.
- All seven sections in `reports/2026-12-30/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-29/daily-report.md` (yesterday; same structure used here), the dashboard action list (30 Dec, before this step: **66 open**), the full id list (**201 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18-30 Dec are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 29 -> 30 Dec: **723 -> 726 data rows.** Three rows were added (the three Booking.com stays made 29 Dec); none was removed or altered (occupancy row-set diff; channel `modifiedFrom` 29 Dec agrees).
  - `prices.csv` 29 vs 30 Dec on the 31 Dec-27 Feb overlap. **`prices.csv` starts 31 Dec**: tonight (30 Dec) comes from the Smoobu live pull (occupancy 06:57:46Z, channel 06:57:56Z).
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (comp-west 2,834 + comp-east 2,837 + comp-central 4,280 rows) and `channel_checks.csv` (68 Airbnb rows, channel).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4", "adults" and "sleeps" are search parameters or listing capacity; Airbnb listing ids are listing ids. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02 / P03 / P07 are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date. Its Smoobu block still starts **31 Jan 2027**. The reopened 4-30 Jan stays with you as "confirm or revert" (day 22). No P06 price is proposed; Reyhan's 29 Dec P06 saves (deeper DSOs and **minimum price 200 -> 185**) go to you as "confirm or revert" because they change a policy-blocked flat before the reopening is decided (section 7).
- **P14** gets numbers only (special setup). It pushed at 06:58:55Z today (23h58m02s): not stale.
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). They are identical on 16 open nights (14-28 Jan and 28 Feb) and on Airbnb cards for 25-28 Jan (£498.84 each, channel) and five stays (comp-west). Reyhan's 29 Dec save re-copied 3090701 from the parent. Every P13 row below keeps them distinct.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`; `price_changes` 24 Oct).** Reyhan's 29 Dec save set **18-20 Jan to min 2**: this conflicts with the standing rule and goes to you as "confirm or revert" (section 2, conflict 3). No min 1 or 2 is proposed on any P04 night. **The unsynced copy 1455 still accepts 2-night stays** (channel, comp-east; row 1).
- **`darts_override_24oct`: not re-raised.**
- **Not raised again:** the Booking.com +15% markup and derived plans; the Visibility Booster; the 15% weekly / 20% monthly stay discounts (only the gaps beyond them); Booking.com promotion stacking (size only). The three new Booking.com stays charged exactly 15.0% of room + cleaning, so there is no commission-above-15% question; whether the Camden January booster is still on is a question, not a flag (row 28).
- **Handbacks.** P01, P08, P09 and P10 are out. **P12 is out after 13 Dec per policy and is shown both ways.** Portfolio KPIs stay handback-aware until you decide. New fact: **a confirmed Booking.com stay now commits P12 to 20 Feb whatever the decision** (section 7).
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **Reyhan's login saved 31 listing entries on 29 Dec 22:05:25-22:11:34Z (one IP address on one login; 0 group, 0 account entries).** Every one deepens a PriceLabs discount or loosens a minimum, against every open proposal and against your direction (pricelabs C1; market, comp-east, comp-central and comp-west agree). They go to you under one new id, **a-reyhan-3012**, as "confirm or revert" item by item. The ones that follow the evidence are recognised as such (EW13 March -2% and EW19 21 Feb-31 Mar -5%, N1 February -13.7 vs STLY; P20 20-21 Feb min 2, the gap-fill rule; P04 26-31 Jan -15%, comp-east at or above the median).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night (the section estimates; exact where a section gives `prices.csv` arithmetic).
- Live price = PriceLabs `price` in `prices.csv` 30 Dec. It equals Smoobu on every mapped open night with a Smoobu column **except P12** (pricelabs H1: PriceLabs above Smoobu on 14 open nights, £398, at the snapshot; section 4). market confirms Smoobu stored price = `pricelabs_price` on every night it checked, and yesterday's P04 27 Feb `price` vs Your Price artefact is gone.
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Scratch arithmetic: `/tmp/claude-0/s/091863761857/scratchpad/strategy30/ev.py`.
- Bounds: `listings.csv` 30 Dec. **One bound changed: P06 minimum 200 -> 185** (Reyhan, 22:07:53Z). Base and max are unchanged on all 23 listings; recommended base moved on P05 (546 -> 580), P12 (290 -> 299) and P11 (277 -> 284).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **One record suggests Smoobu displays UTC+1** (shared brief). Today's records point the other way again: the PriceLabs feed gives the P11 booking at 29 Dec 17:44 UTC, and comp-central reads the same booking as created 17:44 (Smoobu). That fits Smoobu = UTC unless PriceLabs copies the Smoobu string unchanged: NOT CHECKED.
- **Where it could matter today, it does not:** the three bookings (13:46, 17:29, 17:44 UTC per PriceLabs) are 4.5-8.5 hours before Reyhan's 22:05-22:11Z saves on either reading, and P12's 22:04:36Z refresh is 4h35m after its booking on either reading.
- London is on GMT in December, so "tonight" = 30 Dec, 23:00 London = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-30 Dec are in the container; nothing older.
   - **Smoobu availability: the only nights that closed are the three new stays** (P04 21-25 Jan, P11 15-17 Jan, P12 20 Jan-19 Feb). No night opened; no block was added (occupancy, channel).
   - Min-stay changes on open nights all match a PriceLabs push (occupancy): P04 18-20 Jan 3 -> 2 and 1-17 Mar 7 -> 4; P06 11-12 Jan 3 -> 2; P13 both 3-7 and 10-14 Jan **2 -> 3** and February weekends 4 -> 3; P20 3-5 Jan **2 -> 3** and 20-21 Feb 3 -> 2; far-edge rows one night shorter. All but the far-edge rows are Reyhan's 29 Dec saves (pricelabs log).
2. **Pickup since 29 Dec 06:57Z: 3 bookings / 39 n / £3,865.26 room, all Booking.com, all made 29 Dec, no change or cancellation otherwise, mapped and unmapped** (occupancy: CSV diff and live Smoobu GET 06:57:46Z, 939 ids vs 936; PriceLabs feed for bookings made 29-30 Dec shows the same three; channel `modifiedFrom` 29 Dec returns only these three).

   | Unit | Stay | Nights | Room | £/n | Made (UTC, PriceLabs) | Paid / Smoobu | Paid / Standard |
   |---|---|---|---|---|---|---|---|
   | P04 | 21-26 Jan | 5 | £443.81 | £88.76 | 29 Dec 13:46 | 0.711 | 0.616 (Monthly-plan stack) |
   | P12 | 20 Jan-20 Feb | 31 | £3,051.13 | £98.42 | 29 Dec 17:29 | 0.480 | 0.416 |
   | P11 | 15-18 Jan | 3 | £370.32 | £123.44 | 29 Dec 17:44 | 0.756 | 0.655 |

   - Handback-aware share: 2 bookings / 8 n / £814.13 (P04, P11). P12's 31 n fall after its policy handback date.
   - Unmapped: Scott Ellis 5, EW13 4, EW19 3 non-block records, all unchanged. **The SEG 29 Dec-2 Jan Booking.com stay is in residence. The EW19 31 Dec-21 Feb stay arrives tomorrow; EW13's 4 Jan-8 Feb stay in 5 days.**
3. **PriceLabs activity log since 29 Dec 00:00Z: 31 listing entries, 0 group, 0 account** (pricelabs, market, comp-west; comp-central on its 7 listings: 14 entries). **All 31 are Reyhan's login, one IP address on one login, web, 29 Dec 22:05:25-22:11:34Z.** No entry removes an override. Reads leave no log entry; this run made no write.
4. **Push waves since yesterday's pull (pricelabs):**
   - **(a) 29 Dec 07:00:53-08:31:17Z, automatic:** P14 07:00:53 (24h01m44s); Vrbo P11 07:37:59 (24h40m53s); P12 07:47:34; Vrbo P12 08:31:17.
   - **(b) 29 Dec 22:06:03-22:11:54Z, the saves (answer to the shared brief's question):** every push follows that listing's last save by 17-31 s (P13 3064856 / 3090701 22:06:03 / 22:06:08; P05 22:07:17; P06 22:08:13; P20 22:09:17; Vrbo P13 22:09:33, 3m47s; P04 22:10:09; SEG 22:11:07; EW13 22:11:25; EW19 22:11:54). **It was a person, not a booking refresh and not the job.** P04 and EW19 had already pushed in the morning job, so these were second pushes. **P12 refreshed at 22:04:36Z with no push and no log entry** (cause NOT CHECKED; the 31-night stay shows Booked, so a booking-triggered refresh fits).
   - **(c) 30 Dec 00:12:15-06:37:42Z, automatic:** P02, P03 Channex, P09, P08, P07, P10, P01, P11 (the job ran about 13-14 minutes earlier than on 29 Dec). **P14 06:58:55Z** (morning read, 23h58m02s). **P12 pushed 07:26:55Z** (comp-east `get_listing_data`, read 07:49Z); Smoobu after that push NOT CHECKED.
   - **No Smoobu listing was over 24 h** at the 06:54:03Z snapshot or at the 07:04Z read. sync_on True on all 23.
5. **Process.**
   - PriceLabs call discipline and the two read-only `get_pms_reservations` calls: see Data gaps, item 18 (stated once there).
   - **Booking.com live: AWS WAF challenge (HTTP 202) at 07:03:44Z (channel)**; not retried, not bypassed. Vrbo was refused by the proxy (403, 07:03:44Z). Agoda is not live. Direct has no URL.
   - `get_listing_neighborhood_market` was used by market (9 calls; EW19 reuses the EW13 payload, byte-identical 27-29 Dec), comp-central (P05, SEG), comp-west (P13, P20, P02, P03), so market figures are like-for-like with 29 Dec. **No comp was replaced today** (east 43 of 43, central 80 of 80, west 26 of 26 pages HTTP 200). **The only failed page is our own: Airbnb 1657859794156786222 (P04), HTTP 410** (section 3).
   - Event pages could not be fetched (`ENOTFOUND` on wst.tv); event dates rest on search summaries of official domains (market §3).
6. **Smoobu pagination fault, day 34.** The full pull missed the same 3 old ids; month pulls recovered them; every affected record is outside every window (occupancy).

## 1. Overnight: three Booking.com sales, then 31 deeper cuts saved in six minutes; P04's Airbnb exposure now covers three stays

| Change | Detail | View |
|---|---|---|
| **Pickup** | **3 Booking.com bookings / 39 n / £3,865.26 room** (P04 21-26 Jan £443.81; **P12 20 Jan-20 Feb 31 n £3,051.13 = £98.42/n**; P11 15-18 Jan £370.32), all made 29 Dec; no cancellation | section 0 |
| **Reyhan's 29 Dec saves (critical)** | **31 listing entries, 22:05:25-22:11:34Z, one IP address on one login; all deeper cuts**, against every open proposal: P05 -£803, SEG -£544, P13 -£530 / -£466, P06 -£162 plus **min 200 -> 185**, P04 -£136 net plus **18-20 Jan min 2**, EW19 -£99, P20 -£77; EW13 March -2%. **-£2,817 on the 60-night files** (pricelabs C1) | section 2 |
| **P04 (critical, worse)** | **Synced 1657 still HTTP 410 (day 3)**; in 0 of 42 channel and 0 of 149 comp-east searches. **Unsynced 1455 now sells all three booked windows: 2-3 Jan (in-house stay's last nights, 3 days away), 15-17 Jan, and the new Booking.com 21-26 Jan stay (£828.90)** | section 3 |
| **P12 (critical decision, now dated)** | The 31-night stay **commits P12 to 20 Feb**; paid 0.480 of Smoobu / 0.416 of Standard, **£2,810.47 under the policy expectation** (Standard less 20% monthly), **£569 not matched to any documented promotion** | section 7 |
| **P06** | Deeper DSOs (-8% / -5%, was -2%) and **min 200 -> 185**: 5 of 19 open nights now under £200 (6, 7, 10, 11, 12 Jan; £30); 19 open nights **£4,236** (was £4,398) | section 7 |
| OBA | **Still -20% on SEG, P11, P04; comp-west adds P13** (15 Jan: OBA -20%, Booking Recency -5%). **P04 OBA 0% from 14 Jan** after its bookings | section 5 |
| SEG | Still nothing sold into January (2-28 Jan 27 n £6,490 open); **Airbnb 3-24 Jan card £233.00 below the cancelled stay** (was £83.24); next 30 **10.0%** vs NW8 29% | section 6 |
| PriceLabs refresh | **P14 pushed 06:58:55Z (23h58m02s), not stale**; none over 24 h; **P12 PriceLabs above Smoobu on 14 open nights, £398**, at the snapshot (P12 pushed 07:26:55Z; Smoobu after NOT CHECKED) | section 4 |
| P05 April | 24-25 Apr (Marathon) open at 910 / 844 vs **uncustomized 1,343 / 1,202**: a customization takes about a third off; cause NOT CHECKED; do not discount | section 9 |

- **Lapsed unsold, 29 Dec:** mapped **P14 £536** (min 3). Every other unit was booked or blocked.
- **Tonight (30 Dec): open and unsold: P14 £536 (min 3) and EW19 £339 (min 1; Airbnb card £271.20 = 0.800 at lead 0).** EW19 can still sell today; if not, it lapses tonight.
- **`listing_data` occupancy moves** (occupancy reproduces each exactly from Smoobu): **sales** on P12 (next_30 30% -> 53%, next_60 15% -> 65%), P04 (30% -> 47%, 15% -> 23%) and P11 (next_30 17% -> 23%); the Vrbo copies of P11 and P12 refreshed before the sales and do not see them; everything else is window roll (P13 next_30 20% -> 17%; P20 63% -> 60%; P05 53% -> 50%; P06 50% -> 47%; SEG 17% -> 13%; EW13 97% -> 100% with the 3 Jan block counted as occupied).
- **Orphans: none between two bookings in the next 60.** **Unsellable arrivals, next 30** (occupancy; pricelabs M5): P20 7 Jan (min 2, £206); P05 11 Jan (min 2, £314), 27-28 Jan (min 3, £338 / £349); **new: P11 14 Jan (min 2, £142, before the 15 Jan arrival); P04 20 Jan (min 2, £164, created by the 18-20 Jan save); P12 19 Jan (continuing only, min 2, £189)**; numbers / policy only: P06 12 Jan (min 2, £196), P04 13-14 Jan. Next 31-60: P05 5 Feb (£413), P06 29-30 Jan, P11 30-31 Jan (£220 / £176), P20 30 Jan (£250) and 21 Feb (£254). **P20 20 Feb is no longer unsellable** (min 3 -> 2 in the save). **Single bookable nights (min 1):** EW19 30 Dec £339 (tonight); P20 16 Jan £300.

## 2. Reyhan's 29 Dec saves (a-reyhan-3012, new): the call on each. Yesterday's Top 5: what was applied

**Source:** pricelabs C1-C3 and H2 (logs, day-on-day list prices on the saved ranges, uncustomized column); market §2 and §4; comp-central "Overnight" and calls 2-6; comp-east P04 / P20; comp-west P13 / P20. **All 31 entries: Reyhan's login, one IP address on one login, 29 Dec 22:05:25-22:11:34Z.** Each row below is **confirm or revert** for you. Where a row conflicts with a standing decision it says so.

| Saved 29 Dec (Z) | Listing | Setting now live (was) | List price 29 -> 30 Dec (pricelabs) | Today's evidence | **Call** |
|---|---|---|---|---|---|
| 22:05:25-22:05:46 | **P13 3064856, copied to 3090701 and the Vrbo copy** | **3-31 Jan -10% min 3** (was -8%; 3-14 Jan were min 2); **1-28 Feb -8% min 3** (was -5% min 4) | **-£530 / -£466** (Jan 29 n £4,555 -> £4,236 on 3064856); uncustomized -£218 / -£229 | market: **SB 2-BR +0.3 to +16.8 vs STLY on 4-31 Jan, January +8.7; 1-12 Feb +3.1 to +18.6 (1-6 Feb +14.4 to +18.6)**; 3064856 3-13 Jan is £10-£24 under the 2-BR P25; comp-west: fix-listing on every stay; 15-18 Jan both £167 = P50 / -10.4% (n 4, one comp at -52%); 21-24 Jan P0 / -23.8% (n 6); February P50-P62 after the cut | **Revert, twins distinct** (section 10, conflict 6): 3-14 Jan 3064856 -8% / 3090701 -10%, min 2; 15-23 Jan 0% / -1%; 24-31 Jan -8% / -9%; 1-12 Feb back to -5%; 14-15 Feb +5% on both; 13 and 16-28 Feb **recognise -8%** (SB -9.0 to +4.7, mostly below STLY). **Untick "copy to children" on 3090701** (t-p13-parent-2712) |
| 22:06:12 | **P05** | **4-7 Jan -20% min 3** (was -15%, 27 Dec) | 4-7 Jan £1,229 -> **£1,148** | comp-central: **4-7 Jan card £285 = kept P0 / -21% (n 3)**; P0 on every January stay (-12% to -23%); `recommend` raise +19.6%, capped at +9.6%; market: 4 / 6 / 7 Jan **£36-£51 under the 4-BR P25**; SJW +1.9 / -0.7 / +2.7 | **Revert to 0%** (about 359 / 359 avg, **+£287**) (row 9) |
| 22:06:20 | **P05** | 10-11 Jan -10% min 2 (new) | -£35 | comp-central 10-12 Jan P0 / -17% | **Revert to 0% (+£71)**; min 2 on 10 Jan is fine; 11 Jan min 1 (gap fill, row 21) |
| 22:06:33 | **P05** | **21-28 Jan -20% min 3** (was -8% on 21-23, -15% on 24-28) | £2,944 -> **£2,732** | comp-central 21-24 Jan £337 = P0 / -12%, 24-27 P0 / -18%, 25-28 P0 / -20%; market SJW 21 Jan +16.1, 22-24 Jan -12.8 / -7.6 / -9.8, 25-28 Jan +2.0 / +6.4 / +8.3 / +0.9 | **21-24 Jan -8% (+£209); 25-28 Jan 0% (+£334)** (row 9; conflict 2) |
| 22:06:40 | P05 | 2-3 Feb -12% (was -8%) | £712 -> £679 | comp-central 2-6 Feb P50 / -4% (n 2), wider P25 / -10% | **Revert to 0% (+£93)** (row 9) |
| 22:06:46 | **P05** | **11-25 Feb -8% min 3** (was -1%, recognised 29 Dec) | £6,085 -> **£5,643**; **13-14 Feb 425 / 401 -> 395 / 371** | comp-central Valentine 12-16 Feb **P0 / -33%** (n 2), wider P17 / -9%; half term 15-18 Feb P20 / -23%; market **SJW 11-14 Feb +15.8 / +18.0 / +15.8 / +7.9**; P05 14 Feb missed compression £3.4 -> **£12.5** | **Revert: 11-12 Feb 0%, 13-14 Feb +10%, 15 Feb +3%, 16-25 Feb -1%** (rows 12, 14) |
| 22:07:30 / 37 / 41 | P06 3288517 | 4-10 Jan -8% min 3; 11-12 Jan -5% min 2; 21-30 Jan -5% min 3 (all were -2%) | 19 open nights **£4,398 -> £4,236** | policy intentional block | **Numbers only: confirm or revert inside a-p06-reopen-0912 (row 5)** |
| **22:07:53** | **P06** | **Minimum price 200 -> 185** | 5 of 19 nights now under £200 (6 Jan £197, 7 Jan £196, **10 Jan £187**, 11 Jan £194, 12 Jan £196; £30) | **policy intentional block; reopening undecided (day 22)**; comp-central: the new floor binds on no night; the old floor would have held those 5 (+£30) | **Conflicts with a standing decision: confirm or revert (row 5; conflict 2).** No price proposed |
| 22:08:27 | **P20** 3547481 | **3-5 Jan -15% min 3** (was -10% min 2) | £633 -> **£594** | comp-east 3-6 Jan card £201.67 = **P9** vs £260 (n 11); comp-west **P0 / -28.2%** vs £281 (n 9), 15.6% under the line; market CW **+9.4 / +4.4 / +6.3** vs STLY; min 3 makes 4-6 and 5-7 Jan unpurchasable | **Revert to 0% and min 2 (+£105)** (row 11) |
| 22:08:38 | P20 | 17-27 Jan -10% min 3 (was -8%) | 22-27 Jan £1,367 -> £1,336 | comp-east 22-25 Jan P20, 25-28 Jan P10; comp-west 24-27 P20 / -13.2%, 25-28 P0 / -17.5%; market CW -0.7 to -9.6 vs STLY | **22-23 Jan -8%, 24-27 Jan -4%** (row 11; conflict 5) |
| 22:08:45 | P20 | 1-17 Feb -8% min 4 (was -2%) | 7-17 Feb £2,599 -> £2,563 | comp-east 15-19 Feb card £253 = P45 vs £279; comp-west half term estimate P45 / -1.8%; market CW mostly below STLY | **Revert to -2% (+£167)** (row 11; conflict 5) |
| 22:08:55 | P20 | 20-21 Feb min 2, no price (was min 3) | engine +£29 | fills the 20-21 Feb gap before the 22 Feb arrival (t-gapfill-2012 asked 20 Feb min 2 / 21 Feb min 1) | **Recognised (follows the evidence)**; 21 Feb min 1 still asked (row 21) |
| 22:09:17 | **P04** 3562176 | **4-31 Jan -15% min 3** (was -10%) | 4-13 Jan £1,155 -> £1,087 | comp-east: **4-14 Jan all-in -12% to -17% vs the comp median**, at or below market P25; **26-31 Jan at or above the median (+0.3% to +8.8%)**; market Barking 4-13 Jan -2.5 to -13.9 vs STLY | **4-14 Jan: revert to 0% (+£217). 26-31 Jan: recognised (-15% supported)** (row 10; conflict 4) |
| 22:09:29 | **P04** | **18-20 Jan -5% min 2** (3-night gap between the 15-18 and the new 21-26 Jan stays) | rose £121-£125 -> **£160-£164** (OBA went to 0%, comp-east) | **policy: P04 never open for fewer than 3**; the gap is exactly 3 nights; at min 2 a 2-night sale strands a 1-night orphan (20 Jan already unsellable as an arrival); comp-east 18-21 Jan all-in +29% vs the comp median (n 5), +11% vs the band (n 16), market P51: hold the price | **Conflicts with a standing decision: confirm or revert the min 2 (revert = min 3). Hold the price** (conflict 3) |
| 22:09:35 | **P04** | **1-28 Feb -10% min 4** (was -5%) | 1-27 Feb £3,944 -> £3,697 | comp-east 5-9 Feb -8.5%, 12-15 Feb -9.2%, 15-18 Feb -11.9% vs medians; 16-20 Feb -13%; market Barking **8-10 Feb +9.3 / +8.1 / +5.5, 18-20 Feb +24.8 / +24.4 / +22.8, 26-27 Feb +7.0 / +4.7**; missed compression P04 26 / 27 Feb **£18.3 / £15.3** | **1-17 Feb -2%, 18-20 Feb +5%, 21-25 and 28 Feb -5%, 26-27 Feb 0%** (row 10); **min 4 -> 3** (P04 rule) |
| 22:09:52 | P04 | 1-31 Mar -2% min 4 (new) | outside the files | NOT CHECKED (no March price pulled for comps) | **Min 4 -> 3** (P04 rule); price: no evidence either way, your call |
| 22:10:24 | **SEG** 3588993 | **2-30 Jan -8% min 3** (was -5%, 27 Dec) | 2-30 Jan **£7,337 -> £7,056**; 2 Jan £378 -> £368 | comp-central: kept P0 on every stay but 2-5 Jan; **`recommend(0.13, 0.29)` fix-listing**; market NW8 2-6 Jan +4.0 / +7.3 / **+13.0** / +7.0 / +4.0; OBA -20% on top | **Revert to 0% (+£614)** (section 6; conflict 1) |
| 22:10:33 | SEG | 31 Jan-28 Feb -6% (new) | -£263 on 31 Jan-27 Feb | comp-central February kept P0 (-28% to -32%), fix-listing; market NW8 31 Jan-13 Feb +0.3 to +15.9, 14-18 Feb -5.9 to -11.4 | **Revert (+£500)** (section 6; conflict 1) |
| 22:10:43 | SEG | 1-31 Mar -2% (new) | outside the files | market NW8 March +8.9 vs STLY | **Revert to 0%** (size NOT CHECKED) |
| 22:11:01 | EW13 3593000 | 1-31 Mar -2% (new) | outside the files | market N1 March -4.6 vs STLY | **Recognised** |
| 22:11:34 | EW19 3593001 | 21 Feb-31 Mar -5% (new) | 21-27 Feb £1,761 -> £1,662 | market N1 21-28 Feb -12.9 to -18.7, EW19 still over P75; comp-central 22-25 / 24-28 Feb wider P55 / P48, 1-bed +33% / +24% (asks revert +£98) | **Recognised** (conflict 7) |

- **Net effect still on sale:** about **-£2,817** on the saved ranges in the 60-night files (engine included; pricelabs C1). On P05 11-25 Feb the list fell £442 while the uncustomized price rose £14, and on P06 the list fell £162 while the uncustomized fell £5: the saves, not the engine, moved these prices.
- **Earlier ids this batch supersedes:** a-reyhan-2812 (P05 January / February, SEG -5%, P06 -2% are overwritten; P20 16 Jan +50% and EW13 8-28 Feb -5% are still the 27 Dec rows); **a-reyhan-2712 is now moot** (every 26 Dec P13 row on 8-9 and 15-31 Jan was overwritten at 22:05:37Z; comp-west `get_listing_date_overrides`): closed today as done (moot).
- **Login (for you; no names or addresses needed):** the 29 Dec entries came from **one IP address on one login**. The 25 Dec question (two different IP addresses on one login) is still open under a-reyhan-2312.

**Yesterday's Top 5: applied or not** (pricelabs H2; occupancy; channel; comp sections)

| Yesterday's item | Status 30 Dec | Evidence | Day count |
|---|---|---|---|
| 1a. 1455: close 2-4 and 15-18 Jan | **Not done; same totals for a ninth day; now also sells the new 21-26 Jan stay** | channel §3; comp-east headline | day 61 |
| 1b. Why 1657 is gone; relist; then unlist or map 1455 | **Not done; 1657 still HTTP 410 (third day)** | channel §3 (07:03:43Z); comp-east (06:57:59Z, 07:26:18Z) | day 3 |
| 2a. SEG: revert Reyhan's -5% | **Not applied; deepened to -8% (22:10:24Z), plus February -6% and March -2%** | pricelabs C1, H2 | - |
| 2b. Ask PriceLabs about OBA -20% | **No answer recorded; OBA still -20% on SEG, P11, P04 (and P13)** | pricelabs H4; market §2; comp-west | - |
| 3a. P12 handback decision | **Undecided, day 27; a 31-night Booking.com stay now commits the flat to 20 Feb** | occupancy; channel §1 | day 27 |
| 3b. P06 reopening | **Not decided; re-priced instead (deeper DSOs, min 185)** | pricelabs C2 | day 22 |
| 3c. P05 18-24 Apr and P20 17-22 Jan breakdowns; a-airbnb-rules | **NOT CHECKED** (ledger unchanged) | channel §5 | day 62 |
| 3d. Both P13 Monthly 25% -> 20% | **Not done** (-£203.35 / -£217.20 per 3-31 Jan stay) | channel §8 | tenth day on 3090701 |
| 3e. 3090701 its own DSOs | **Not done; re-copied from the parent at 22:05:37Z / 22:05:46Z** | comp-west; pricelabs H2 | - |
| 4. Reyhan's 27 Dec saves | **Not reverted; most now overwritten by deeper 29 Dec rows**; P20 16 Jan +50% (£300, min 1) and EW13 8-22 Feb -5% (£3,036) still live | pricelabs H2 | - |
| 5a. Undo the PriceLabs discounts the comps reject | **None undone; all deepened** (P04 Jan -15% / Feb -10%; P20 3-5 Jan -15%, 17-27 Jan -10%; P13 Jan -10%; P05 11-25 Feb -8%) | pricelabs H2 | - |
| 5b. OBA Market Driven on P05 / P20 / P04 | **Not applied; all three still "Aggressive"** | `get_customizations` (pricelabs H2) | - |
| 5c. P11 3-14 Jan -10% -> -5% | **Not applied**; 12 n £1,712 (+£13 engine) | pricelabs H2; comp-central call 1 | - |
| Gap fill (t-gapfill-2012) | **Partly, as a side effect of the saves:** P20 20-21 Feb min 2; P06 11-12 Jan min 2. 21 Feb (P20) and 12 Jan (P06) still unsellable as arrivals | pricelabs H2, M5 | - |

## 3. P04 Barking: 1657 still gone; 1455 now sells all three booked windows, including the stay Booking.com sold yesterday (CRITICAL)

**Source:** channel §3, §6; comp-east headline; occupancy (P04); pricelabs C3, M6.

**What the sections found (channel and comp-east agree on every fact):**
- **Airbnb 1657859794156786222 (the listing synced to Smoobu 3562176) still returns HTTP 410**: channel 07:03:43Z; comp-east 06:57:59Z and 07:26:18Z. Third day gone. In **0 of 42 channel P04 searches** and **0 of 149 comp-east searches** (25 targeted, 124 wide). Who removed it and why: NOT CHECKED.
- **1455876748739910219 (unsynced) returns HTTP 200** (4.69 from 26 reviews; sleeps 6; not Superhost). It is P04's only live Airbnb listing.
- `listing_data` still shows no channel field on 3562176 (pricelabs M6), so whether 1657 is still linked is NOT CHECKED.

**1455 on sale over all three booked windows (t-p04-doublebook, day 61)**

| Stay | channel (2 and 4 search guests, incl. cleaning; 07:01:39-07:03:00Z) | comp-east (0.15 km box, 4 adults; 06:58:35-06:59:09Z) | Booked nights it overlaps |
|---|---|---|---|
| 2-5 / 2-4 / 3-5 Jan | £599.41 / £451.77 / £419.64 | £600 / £452 / £420 | **2-3 Jan (the last two nights of the in-house 27 Dec-4 Jan Airbnb stay; 3 days away)** |
| 15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan | £543.57 / £542.80 / £402.81 / £404.34 / £539.75 | £544 / £543 / £403 / £405 / £540 (+ 16-19 Jan £544) | 15, 16, 17 Jan (Airbnb 15-18 Jan, `confirmed`) |
| **21-26 Jan (the new Booking.com stay)** | **£828.90** | **£829** | **21-25 Jan (Booking.com, room £443.81)** |
| 21-24 / 22-25 / 23-26 / 24-27 Jan; 21-23 / 22-24 / 24-26 Jan; 19-22 / 20-22 / 25-28 Jan | £548.92 / £547.39 / £543.56 / £541.27 | £544 (23-26); £405 / £408 / £399; £544 / £403 / £543 | inside or touching 21-25 Jan |
| 18-21 Jan (open gap) | £541.28 | £542 | none; Smoobu £484 at min 2 |
| 4-7 / 12-15 / 26-29 Jan (open; control) | £561.16 / £545.10 / £567.51 | £562 / - / £568 | none |
| 30 Dec-2 Jan / 31 Dec-3 Jan / 1-4 Jan | not returned | not returned | closed or minimum stay: NOT CHECKED |

- **Every repeated stay is unchanged to the penny since 22 Dec** (a ninth day), at 2 and 4 guests.
- **New: a 1455 sale can now double-book three separate stays**: the guest already in the flat (2-3 Jan), the Airbnb 15-18 Jan stay and the Booking.com 21-26 Jan stay (the Booking.com guest pays £443.81 room; 1455 shows the same nights at £828.90 incl. cleaning).
- **Checkout: NOT RUN, so NOT VERIFIED.** The evidence is search-card availability and a room page that loads.
- 1455 still sells 2-night stays (2-4, 3-5, 15-17, 16-18, 21-23, 22-24, 24-26 Jan) against the P04 3-night rule.

**Call (the nights comp-east asks for, adopted today):** block **2-4 Jan, 14-20 Jan and 21-26 Jan** on 1455 (nights 2, 3, 14-19, 21-25 Jan). Yesterday's narrower 2-4 / 15-18 Jan set is widened because 18-20 Jan is now a 3-night gap that Booking.com sells through Smoobu (min 2 since the save), so every 1455 stay touching 14-20 Jan either overlaps a booked night or competes for the gap that Smoobu cannot see.
1. **Today, t-p04-doublebook:** Airbnb 1455876748739910219 > Calendar: **block 2-4, 14-20 and 21-26 Jan.**
2. **Today, t-p04-1657gone-2812 (day 3):** Airbnb hosting dashboard > Listings: **find out why 1657859794156786222 is gone** (unlisted, snoozed, suspended or removed, and by whom); check the 27 Dec-4 Jan and 15-18 Jan reservations are intact on Airbnb; **if it was a mistake, relist it and confirm the Smoobu Channel Manager link to 3562176.**
3. **Then, t-p04-doublebook:** **unlist 1455, or map it to 3562176** (26 reviews at 4.69). Until then block on 1455 every night that sells on Booking.com.

**P04 prices (comp-east, all-in estimate = room + £142 cleaning at 1.00x Smoobu; market):**
- **Forward:** next 30 **13/30 = 43.3%** vs market 17% (+5 n from the 21-26 Jan sale); next 60 13/60 = 21.7%. `recommend` 30 / 60 d **raise +5%** (1455 card P75).
- **The engine responded to the bookings:** the 13-14 Jan `reason` read shows **OBA -20% on 13 Jan but 0% from 14 Jan** (comp-east): 14 Jan £123 -> £145, 18-20 Jan £121-£125 -> £160-£164, 26-28 Jan £123-£124 -> £145-£146; meanwhile 4-13 Jan fell £6-£7 and February £8-£11 on the deeper DSOs. pricelabs reads 12 Jan at £112 = seasonality -15%, demand -3%, **OBA -20%, DSO -15%**: 0.68x the market-adjusted £165.
- **Calls (row 10), comp-east's positioning, market on the event nights (conflict 4):**
  - **4-14 Jan -15% -> 0%:** 11 n **£1,232 -> about £1,449 (+£217)**; lands about -6% vs the median, at the bottom of the supported -5.6% to 0%.
  - **18-20 Jan: hold the price** (£160 / £160 / £164; +29% vs a thin median); **min 2: confirm or revert (policy)**.
  - **21-25 Jan:** booked. **26-31 Jan: -15% recognised** (at or above the median).
  - **1-17 Feb -10% -> -2%** (£2,291 -> about £2,495, +£204); **18-20 Feb -10% -> +5%** (£463 -> about £540, +£77; Barking +24.8 / +24.4 / +22.8 vs STLY; half term and Charli XCX; P04 £26-£36 under the 2-BR P50); **21-25 and 28 Feb -10% -> -5%** (+£46, estimate); **26-27 Feb -10% -> 0%** (137 / 140 -> about 152 / 156, +£31; ExCeL motor shows, Barking +7.0 / +4.7; missed compression £18.3 / £15.3; comp-east has no priced stay there, so market's call is used).
  - **February min 4 -> 3 and March min 4 -> 3** (P04 rule: never open for fewer than 3; 27 open nights at min 4+ inside two months, pricelabs M5).
- **With 1657 gone these DSOs reach Booking.com only** (via Smoobu at +15% less its stacked promotions; the 21-26 Jan stay was priced on the Monthly plan, row 27). They do not change what 1455 charges.
- **Booking profile moved** (occupancy): Airbnb 77.6% / Booking.com 22.4% of P04 room revenue (was 84.1 / 15.9). The new demand is reaching the one channel Smoobu controls.

## 4. PriceLabs refresh (t-pl-push-1811, day 43): P14 is fine; the open item today is P12's unpushed refresh

**Source:** pricelabs (waves, M1, M2, H1, morning wave); comp-east (P12 push 07:26:55Z); comp-central (P14).

| Item | Today | Reading |
|---|---|---|
| **P14** | Pushed **30 Dec 06:58:55Z** (refresh 06:58:54Z), **23h58m02s** after 29 Dec 07:00:53Z (pricelabs morning read about 07:04Z; comp-central agrees) | **Not stale.** Smoobu £536 = PriceLabs on 60 of 60 open nights. Whether this push changed any Smoobu rate: NOT CHECKED |
| **P12 sync** | **PriceLabs above Smoobu on 14 open nights, £398** at the snapshot: 14-19 Jan **+£127** (£1,268 vs £1,141), 20-27 Feb **+£271** (£1,985 vs £1,714). The other 9 open nights match | The two runs next to the new 20 Jan-20 Feb stay; uncustomized rose £845. PriceLabs refreshed P12 at 29 Dec 22:04:36Z with no push; **comp-east saw a P12 push at 30 Dec 07:26:55Z** (`get_listing_data` read 07:49Z). Whether Smoobu now holds the higher rates: NOT CHECKED. kpi_pack does not check P12 (`sync_issues` empty, `bounds` null) |
| Vrbo P11 / Vrbo P12 | 29 Dec 07:37:59Z / 08:31:17Z | not yet due at the read; both refreshed before the sales and do not see them (occupancy) |
| Save pushes | nine listings reset to 29 Dec 22:06-22:11Z | their next 24-hour line is tonight |
| Over 24 h by minutes (29 -> 30 Dec job) | P02 24h04m28s, P03 24h01m15s, P14 24h01m44s (29 Dec); Vrbo P11 24h40m53s (28 -> 29 Dec) | the 30 Dec batch ran 23h40m-23h47m, earlier, not later |
| P02 Vrbo `_ca1c…` | last push 24 Feb 2026 | **308 days** (intentional block; t-p02-vrbo) |

- **Sync elsewhere is clean:** 0 open nights over £2 on P11 (48), P13 3064856 (57), P05 (38), P14 (60), P06 (19), P20 (31), P04 (48). Unverifiable: 3090701, SEG, EW13, EW19 (no Smoobu column), P03 (Channex).
- **What to ask (row 22):**
  - **You / Reyhan:** re-read Smoobu 2699998 rates for 14 Jan and 20 Feb after the 07:26:55Z push (expected about £199 and £261).
  - **PriceLabs support (carried):** each listing's scheduled refresh time; why the job start moves day to day (06:23:53Z on 29 Dec; P09 06:14:53Z today); whether a booking triggers a refresh without a push (P12 22:04:36Z); whether Sync Now / Refresh All are logged.

## 5. Engine moves overnight (not edits): the OBA at -20% is still the common cut; it eased where bookings landed

**Source:** pricelabs H4, H5; market §2 (`reason` SEG 4 Jan, P11 12 Jan, P04 12 Jan); comp-central (`reason` SEG 2-5 Jan, P06 4-12 Jan); comp-east (`reason` P04 13-14 Jan); comp-west (`reason` 3064856 15 Jan).

| Listing | `reason` chain today | Market on the night | Reading |
|---|---|---|---|
| **SEG** 4 / 5 Jan | uncustomized 344 -> **OBA -20%** 275 -> DSO -8% **253** (5 Jan: seasonality -27% £329, OBA -20% £263, DSO -8% **£242**) | NW8 3-BR 4 Jan **+13.0** vs STLY; `nhood_occ` 37% | against the market; £48 under P50 |
| **P11** 5 / 12 Jan | 5 Jan seasonality -30% £201, **OBA -20%** £161, DSO -10% **£145**; 12 Jan uncustomized 193 -> OBA 155 -> DSO **139** | Camden 12 Jan **+4.9** (Masters); the new 15-18 Jan booking did not lift OBA on 12 Jan | against the market; £19 under P25 |
| **P04** 12 / 13 / 14 Jan | 12 Jan seasonality -15%, demand -3% £165, **OBA -20%** £132, DSO -15% **£112**; 13 Jan OBA -20%; **14 Jan OBA 0%** (£145) | Barking 12 Jan -8.2 | with the market on 12 Jan; OBA plus DSO take 32% off; **the bookings lifted occupancy and OBA stopped cutting from 14 Jan** |
| **P13** 3064856 15 Jan | 224 after seasonality -18% / demand +2%, **OBA -20%** 180, **Booking Recency -5%** 170, DSO -10% **153** | SB +3.3 to +16.8 vs STLY on 14-31 Jan | **new: P13 joins the OBA -20% list**; 15 Jan fell 6.7% on a 2.2% DSO change; which factor moved overnight NOT CHECKED |
| P06 4-12 Jan | seasonality -27/-28%, demand -8% to +2%, **OBA -15%**, DSO -8% / -5%; min 185 | Marylebone -2.2 to +9.8 | numbers only |

- **Unlogged engine moves outside the saved ranges (pricelabs H5):** **P12 +£302** on 22 open nights (14-19 Jan +£19-£23 a night, 20-27 Feb +£21-£37; next to the new stay); **P20 +£70** (6-7 Jan, 28-30 Jan, 18-19 Feb); P05 -£56 (27 Feb £469 -> £420); EW13 -£20; P11 -£8 (29 Jan £206 -> £185); the twins and SEG fell on 27 Feb (£219 -> £178 / £176; £379 -> £300), the far-edge step (inference).
- **Reading:** the OBA reads our own occupancy, not our lead over the market. Where bookings landed (P04 from 14 Jan) it stepped off; where they did not (SEG, P11 3-14 Jan, P13), it stays at -20% on nights the market is above STLY. **The question to PriceLabs is still open (row 8).** P05, P20 and P04 are still "Aggressive" (0-15 days -30% at 10% occupancy to 0% at 100%).

## 6. Scott Ellis Gardens (3588993, unmapped): still nothing sold; the -5% became -8%, and February and March were cut too

**Source:** occupancy (SEG); channel §4; pricelabs C1, H4; comp-central SEG and call 4; market §1-§2, §4.

- **No sale and no cancellation since 26 Dec** (occupancy, channel, comp-central agree). The 29 Dec-2 Jan Booking.com stay is in residence. **2-28 Jan: 27 nights open, £6,490, all min 3** (occupancy); 2-31 Jan £7,309 in Smoobu (channel).
- **Next 30 (30 Dec-28 Jan): 3/30 = 10.0%, £1,204.31** vs NW8 29% (window roll: 29 Dec booked left). Next 60 3/60 = 5.0%.
- **Price:** Reyhan's 29 Dec rows: **2-30 Jan -8% min 3** (was -5%), **31 Jan-28 Feb -6%**, **March -2%**. 2-30 Jan £7,337 -> **£7,056**; 2 Jan £378 -> £368. PriceLabs `price` 2-23 Jan **£5,097 = 3.3% under the uncustomized £5,270** (was 0.8% under).
- **Airbnb: 0.720 on every short and 21-night stay** (hidden 0.9 x the 20% Special offer; 4 search guests): 2-6 Jan £808.56; 3-7 Jan £718.56; **3-24 Jan £3,595.68 = £233.00 BELOW the cancelled 3-24 Jan stay's £3,828.68 room** (yesterday £83.24 below). **The 28-night card (5 Jan-2 Feb, £5,337.60) lands exactly on the policy 20%: no monthly leak on SEG.** Booking.com: NOT CHECKED (WAF); expected Standard 3-6 Jan **£299 / £291 / £279 / £280**.
- **Where we sit (comp-central):** own cards kept **P0 on every stay except 2-5 Jan (P50 / -9%)**: 3-7 P0 / -13%; 3-24 P0 / -37%; 8-11 P0 / -42%; February P0 (-28% to -32%). NL 3-bed 2-30 Jan all between P25 and P50 except 11, 14, 18, 24, 25 Jan (under P25). 0 reviews vs a kept median of 4.84 (36). **`recommend(0.13, 0.29)` -> fix-listing on every stay, every set.**
- **market:** NW8 3-BR 2-6 Jan +4.0 / +7.3 / +13.0 / +7.0 / +4.0 vs STLY; January +1.8; 31 Jan-13 Feb +0.3 to +15.9; 14-18 Feb -5.9 to -11.4; March +8.9.

**SEG, one call (t-seg-cancel-2712 + a-reyhan-3012 + a-reyhan-2812; conflict 1):**
- **2-30 Jan: -8% -> 0%** (£7,056 -> about **£7,670, +£614** list, exact arithmetic on today's prices, comp-central), keeping 12 Jan at its earlier -4% if the DSO history shows it. Reason: fix-listing supports no price move either way; both Reyhan saves (-5% on 27 Dec, -8% on 29 Dec) were moves, the card now sits £233 under what the cancelled guest had agreed to pay, and SEG is already at kept P0. Yesterday's fallback ("if the pre-save rows cannot be shown, 0%") becomes the call because the 29 Dec save replaced the rows again.
- **31 Jan-28 Feb: -6% -> 0% (+£500, comp-central).** Market's "keep -6% from 14 Feb" is not taken: SEG is at kept P0 / -28% to -32% on February stays, so the cut buys nothing the comps reward; NW8's 14-18 Feb weakness is why nothing above 0% is asked.
- **March -2% -> 0%** (NW8 March +8.9; size NOT CHECKED).
- **No new or deeper offer; keep the existing 20% Special offer; 2 Jan stays min 3.** Leave the SEG OBA setting until PriceLabs answers (row 8).
- **Cancellation fee or payout on the 3-24 Jan stay: NOT CHECKED** (Booking.com extranet).
- **The fix is visibility:** the first review chance is the New Year stay that checks out 2 Jan. Cleaning on the Airbnb cards is still £165 vs £150 (t-seg-fee-1312, day 18).

## 7. P12 Mile End (handback, day 27) and P06 Marylebone (reopening, day 22) (CRITICAL)

**P12** (occupancy; channel §1; comp-east; pricelabs H1)
- **Policy:** last night 13 Dec. Day 27, undecided. No PriceLabs save on P12 since 25 Dec 12:25:38Z.
- **New: Booking.com sold 20 Jan-20 Feb (31 n) on 29 Dec, 22 days out.** Room **£3,051.13 = £98.42/n** vs P12's last-30 ADR £206.97.
  - **0.480 of Smoobu (£6,358, ±1% because of the 07:47Z push before the booking) and 0.416 of Booking.com Standard (£7,327).**
  - **£2,810.47 under the policy expectation** (Standard less 20% monthly = £5,861.60). The documented P12 layers (Monthly -20%, Last Minute 15%, Mobile 10%, Genius 15%, occupancy -5%) reach 0.494, so **£569 is not matched to any promotion in policy.** Commission £480.17 = exactly 15.0% of room + cleaning. Net **£40.79 per £100 Smoobu** vs £67.60 for an Airbnb 28+ night stay at 0.80.
  - Policy keeps the Booking.com promotions, so the action is to read the extranet price breakdown, not to cut (row 28).
- **What it does to the decision:** the stay **commits P12 to 20 Feb whatever you decide** (handing back earlier means cancelling or moving a confirmed guest). It leaves **23 open nights (£4,999 PriceLabs / £4,601 Smoobu)**: 6-19 Jan (14 n) and 20-28 Feb (9 n). Policy says blocked 14 Dec 2026-21 Oct 2027.

| View | Next 30 (30 Dec-28 Jan) | Next 60 | Pace 30 vs STLY |
|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory (unchanged)** | no inventory | n/a |
| **Continuing** | **16/30 = 53.3%, £2,327.09, ADR £145.44** (was 8/30 = 26.7%) | **38/60 = 63.3%, £4,492.41** | **-1 n / -£36.86 / -1.6%** (was -36.6%) |

- **Decision (row 4):** **(A) Hand back on 20 Feb:** record the date in `policy.json handbacks.P12`; close 6-19 Jan and 21-28 Feb (Smoobu "Blocked channel" on 2699998; Airbnb 1414703602412646285 and Booking.com calendars), honour 28 Dec-6 Jan and 20 Jan-20 Feb; revert Reyhan's 2-9 / 10-14 Jan -10%. **(B) Continue:** update `policy.json handbacks.P12`, then row 15 (comp-east: 6-9 Jan 0% +£86, 10-14 Jan -5% +£53; hold 15-19 Jan and 20-28 Feb; re-read the cards after the 07:26:55Z push).

**P06** (pricelabs C2; comp-central call 2; occupancy; market §2)
- Smoobu "Blocked channel" record still starts 31 Jan 2027; policy lists P06 as blocked with no date. **Day 22, unconfirmed.**
- **Reyhan, 29 Dec 22:07:30-22:07:53Z:** 4-10 Jan -2% -> **-8%**; 11-12 Jan -2% -> **-5% min 2**; 21-30 Jan -2% -> **-5%**; **minimum price 200 -> 185**. 19 open nights **£4,398 -> £4,236 (-£162)**: about £30 of that is the floor cut (5 nights now under the old £200: 6 Jan £197, 7 Jan £196, 10 Jan £187, 11 Jan £194, 12 Jan £196), the other £132 the DSOs. The new £185 floor binds on no night (comp-central `reason`: OBA -15% under the DSOs).
- Numbers only (policy): own Airbnb cards kept P0-P29 (-7% to -32%); `recommend` reads raise +10% on every open stay; next 30 13/30 = 43.3% vs 34%; Marylebone 4-12 Jan -2.2 to +9.8, 21-30 Jan +3.1 to +10.7 vs STLY. kpi_pack paid-vs-price -36% (carried cause: Booking.com stacking and the reopened-night stays).
- **Decision (row 5):** **(A) Confirm the reopening:** record that P06 is blocked from 31 Jan 2027 only; **state a guest-paid floor** (confirm 185 or restore 200); confirm or revert Reyhan's -8% / -5% and the 11-12 Jan min 2; say whether OBA and Booking Recency act on these nights; answer the Visibility Booster question on 13-21 Jan. **(B) Revert:** re-block the unsold 4-12 and 21-30 Jan in Smoobu and restore min 200. No P06 price is proposed (policy).

## 8. P11 Camden: one sale (15-18 Jan); 3-14 Jan still -10%; back to -5%

**Source:** occupancy (P11); comp-central P11 and call 1; market §2-§4; channel §1; pricelabs H2, H4.

- **Sold 15-18 Jan (Booking.com, made 29 Dec, 17 days out):** room £370.32 = **0.756 of Smoobu**, 0.655 of Standard (four 10% layers = 0.656; which plans: NOT CHECKED). Commission **15.0% of room + £149 cleaning**: the 18% Camden Visibility Booster that policy records for January-February does not show on this stay. Whether it is still on: NOT CHECKED (a question, row 28).
- **Forward:** next 30 **7/30 = 23.3%** vs market 31% (Soft). Next 60 13/60 = 21.7%. **Pace 30: -17 n / -£1,740.30 / -53.8%** (was -59.5%; STLY incomplete). Pace 90 -47.3%.
- **No P11 save since 25 Dec.** 3-14 Jan 12 open nights **£1,712** at -10% (+£13 engine); OBA -20% (5 Jan £145; 12 Jan £139).
- **3-14 Jan, one call per range (conflict 8): -10% -> -5%:** 3-7 Jan **+£40**; 8-9 Jan **+£17**; 10-14 Jan **+£38** (comp-central, list).
  - Evidence: comp-central `recommend` **fix-listing on every January stay** (list basis kept P14-P50 / -8% to -12%; 10-15 Jan P50 / -9%); market: **Masters snooker 10-17 Jan (verified): 12 Jan is the largest missed-compression gap after P04 26 Feb (£16.9)**, Camden 12-13 Jan +4.9 / +5.4 vs STLY.
  - market's 0% on 12-13 Jan (+£31) is **not taken**: fix-listing supports nothing above the pre-save -5%, and P11 is still 8 points behind its market. The Masters gap is why the revert is safe.
- **14 Jan (new unsellable arrival, min 2 before the 15 Jan check-in, £142): min 1** (gap fill, row 21). **30-31 Jan:** min 3 on a 2-night run (£220 / £176): **30 Jan min 2, 31 Jan min 1** (ninth day asked).
- **February: hold** (comp-central: `recommend` raise +5% is borderline, lead -4 points).
- Gate: t-p11-block2029-2311 (Camden not handed back) is still unrecorded (row 33).

## 9. P05 St John's Wood: January cut to -20% overnight against kept P0; Valentine now runs the wrong way; the Marathon nights carry an unexplained customization

**Source:** occupancy; pricelabs C1; comp-central call 3; market §2-§4.

- **Forward:** next 30 **14/30 = 46.7%** vs 33%. Next 60 23/60 = 38.3%. `quality_premium` **+0.096** (4.74 (43) vs 4.50 (17)). `recommend` **raise +19.6% on every January and February stay, capped at the +9.6% quality line** (comp-central). **PriceLabs recommended base rose 546 -> 580 = our base** (supports a-reyhan-1312 "record 580").
- **Reyhan's 29 Dec saves (a-reyhan-3012):** 4-7 Jan **-20%**; 10-11 Jan -10% min 2; 21-28 Jan **-20%**; 2-3 Feb -12%; 11-25 Feb **-8%**. **-£803 list.**

**January / February, one call per range (conflict 2; rows 9, 12, 14):**

| Range | DSO today -> proposed | Price today -> proposed | £ list | Evidence |
|---|---|---|---|---|
| **4-7 Jan** | -20% -> **0%** | £1,148 -> about £1,435 | **+£287** | comp-central 4-7 Jan card £285 = kept P0 / -21%; market: 4 / 6 / 7 Jan £36-£51 under the 4-BR P25 |
| 8-9 Jan | -10% -> **0%** | +£73 | +£73 | comp-central: every 4-12 Jan stay kept P0 (-16% to -23%) |
| 10-11 Jan | -10% -> **0%** | +£71 | +£71 | comp-central 10-12 Jan P0 / -17% |
| **21-23 Jan** | -20% -> **-8%** | £1,067 -> about £1,227 | **+£160** | comp-central 21-24 Jan P0 / -12% (wider P29); market's 22-23 Jan hold band (SJW -12.8 / -7.6) |
| 24 Jan | -20% -> **-8%** | 328 -> about 377 | +£49 | market SJW -9.8 (why not 0%) |
| **25-28 Jan** | -20% -> **0%** | 322 / 328 / 338 / 349 -> about 402 / 410 / 422 / 436 | **+£334** | comp-central 25-28 Jan P0 / -20%; market SJW +2.0 / +6.4 / +8.3 / +0.9 |
| 2-3 Feb | -12% -> **0%** | £679 -> about £772 | +£93 | comp-central 2-6 Feb P50 / -4% (n 2), wider P25 / -10% |
| 11-12 Feb | -8% -> **0%** | +£66 | +£66 | market SJW +15.8 / +18.0 |
| **13-14 Feb (Valentine)** | -8% -> **+10%** | 395 / 371 -> about 472 / 444 | **+£150** | market SJW 13 / 14 Feb +15.8 / +7.9; P05 £63-£74 under P50; England v France 14 Feb (verified); missed compression £12.5; comp-central kept P0 / -33% (n 2), wider P17 / -9% |
| 15 Feb | -8% -> **+3%** | 370 -> about 414 | +£44 | market and comp-central agree |
| 16-25 Feb | -8% -> **-1%** (29 Dec level) | £3,748 -> about £4,033 | +£285 | comp-central: half term 15-18 / 15-19 Feb P20 / -23%, `recommend` raise; market SJW 16-19 Feb +0.1 to -3.2, 20-25 Feb +3.4 to +7.4 (market recognises, no event) |
| **Total** | | | **about +£1,612 list** | every 0% / -8% card stays inside the +9.6% quality line |

- **April (new, t-p05-apr-cust-3012):** 24-25 Apr (TCS London Marathon Double, "100,000 People", verified) open at **910 / 844 vs uncustomized 1,343 / 1,202** (market ^ pull): a PriceLabs customization (DSO, max price or a far-out rule) takes about **£430 / £360** off the two Marathon nights. Cause NOT CHECKED. **Read the `reason` for 24-25 Apr; do not discount; the only stay that can sell is 24-29 Apr** (min 5 / 7; SJW 4-BR 18-24 Apr +16.4 vs STLY).
- **Unsellable arrivals:** 11 Jan (min 2, £314), 27-28 Jan (min 3, £338 / £349), 5 Feb (min 2, £413) (row 21).
- kpi_pack paid-vs-price -1% (£355 vs £358 on 12 nights): no issue.

## 10. P13 Shepherd's Bush: cut again in the strongest market in the book; twins re-copied

**Source:** comp-west P13; pricelabs C1, H3; channel §8; occupancy; market §1-§4.
- **Forward:** next 30 **4/30 = 13.3%** (market 26%), Soft. **Pace -31.2%** (-6 n / -£458.24; was -24.5%: window roll; STLY incomplete). Next 60 4/60 = 6.7%.
- **Market:** Shepherd's Bush 2-BR **January +8.7 vs STLY**; 6 Jan-12 Feb +3.1 to +18.6 on every night; **1-6 Feb +14.4 to +18.6**. The strongest forward market in the book.
- **Reyhan's 29 Dec saves (copied to 3090701 and the Vrbo copy):** **3-31 Jan -10% min 3** (was -8%; 3-14 Jan were min 2); **1-28 Feb -8% min 3** (was -5% min 4). -£530 (3064856) / -£466 (3090701). 3-31 Jan Smoobu £4,383 -> £4,067 and £4,654 -> £4,344 (channel). **Min 3 now shuts out 2-night stays such as 5-7 Jan** (comp-west).
- **Twins identical: 16 of 57 open nights** (14-28 Jan and 28 Feb; 15-24 Jan £1,535 on each). 3-13 Jan £25-£26 apart. Airbnb cards identical on **25-28 Jan (£498.84 each, channel)** and on 15-18, 16-19, 21-24, 24-27, 26-29 Jan (e.g. 21-24 Jan £508 / £508, comp-west). **"Copy to children" re-copied 3090701 at 22:05:37Z / 22:05:46Z: it undoes t-p13-parent-2712 every time a parent save is made.**
- **Engine:** 3064856 15 Jan `reason`: OBA -20% and Booking Recency -5% (section 5).
- **comp-west (fix-listing on every priced stay; lead -12 points at 60 days):** 3-6 Jan P33 / -13.6% (3064856) and P33 / -2.1% (3090701); 10-13 Jan P33 / -8.2% and P56 / +4.0%; **15-18 Jan both £167 = P50 / -10.4%** (n 4, one comp at -52%); 16-19 Jan P50 / -16.7%; **21-24 Jan both £169.33 = P0 / -23.8%** (n 6, same-id flat), 10-14% under the lines; 24-27 Jan P20 / -15.8%; 25-31 Jan P33-P62; **February P50-P62, +0.8% to +2.6%** after the cut.

**Calls, one per date block, twins kept distinct (conflict 6; rows 16, 17, 20):**
- **3-14 Jan: 3064856 -10% -> -8%, 3090701 hold -10%, min 3 -> 2** (comp-west; +£35 list on 3064856). market's 0% / -1% (+£156 / +£169) is not taken: 3064856 is already P33, above its quality line, and `recommend` reads fix-listing; the extra depth today is the OBA / Booking Recency (row 8).
- **15-23 Jan: 3064856 -10% -> 0%, 3090701 -10% -> -1%** (+£153 on 3064856). **Stated override of comp-west's -4% / -5%, unchanged from yesterday:** SB is +3.3 to +16.8 vs STLY on these nights, the n 4 median includes a -52% promotion, and at 0% the 15-18 Jan card is about £180, still about -3% under the median and above both lines.
- **24-31 Jan: 3064856 -10% -> -8%, 3090701 -10% -> -9%** (+£29; comp-west's 26 Dec level; one point apart keeps the twins distinct).
- **1-12 Feb: back to the pre-save -5% on both** (3064856 +£69). market's 0% / -1% is not taken: comp-west already has February at P50-P62, at or above the median, and fix-listing supports no move above it.
- **14-15 Feb: +5% on both** (3064856 176 / 176 -> about 201 / 201, +£50; England v France and half-term Monday; SB +4.4 / +4.0; comp-west half term at +5% P62 / +4-5%, still supported). **20 Feb +3%: withdrawn** (SB 20 Feb now -2.8 vs STLY, not compressed). **13 and 16-28 Feb: recognise -8%** (SB -9.0 to +4.7, mostly below STLY).
- **Then untick "copy to children" for DSOs on 3090701 and keep its rows one point lower than 3064856 where they would otherwise be identical** (t-p13-parent-2712, row 17).
- **Airbnb Monthly still 25% on both** (tenth day on 3090701): 3-31 Jan **3064856 -£203.35, 3090701 -£217.20 vs policy 20%** (channel §8; per-stay figure fell because Smoobu fell about 7%). One flat: about £203-£218 per 28-night stay; none on the books (row 18).
- **a-p13-base-0312: keep base 270** (twentieth day; rec 254 / 258 unchanged).

## 11. P20, P01, P14, P02 / P03 / P07 / P09

**P20 Waterford Court** (occupancy; comp-east; comp-west; market §2, §4; pricelabs C1)
- **Forward: 17/30 = 56.7%** vs 25%: **moved from Unclassifiable to Soft** on window roll (29 Dec booked left, 28 Jan open entered). Next 60 30/60 = 50.0% vs 17%. No P20 booking change.
- **Reyhan's 29 Dec saves:** 3-5 Jan -15% min 3; 17-27 Jan -10% min 3; 1-17 Feb -8% min 4; 20-21 Feb min 2 (no price). 6-7 Jan -10% min 2 and 16 Jan +50% min 1 unchanged.
- kpi_pack paid-vs-price -20% (£176 vs £219 on 14 nights): the hidden Airbnb layers and the 22-28 Feb Booking.com stack (carried; rows 7, 28).

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P20 | **3-5 Jan** | 205 / 197 / 192 (-15% min 3) | comp-east 3-6 Jan card £201.67 = **P9** vs £260 (n 11); comp-west **P0 / -28.2%** vs £281 (n 9), 15.6% under the line; market CW +9.4 / +4.4 / +6.3 | **Row 11: -15% -> 0% (about 241 / 232 / 226, +£105); min 3 -> 2** (5-7 Jan is unpurchasable at min 3) |
| P20 | 6-7 Jan | 206 / 206 (-10%) | comp-east 5-7 Jan median £243.50; 0% would be over it | **Row 11: -10% -> -5% (+£23)** |
| P20 | **16 Jan (orphan, min 1)** | **£300 (+50%)**; card £380 for 1 n | comp-east room = **market P80**; market **£31 over the CW P75 (£269); CW 14.6% (-0.6), no longer compressed**; comp-west P33 of a mostly unrated 1-night sample (n 12) | **Row 11: +50% -> 0% (about £200, near P50 £205); keep min 1** (conflict 5) |
| P20 | 22-23 Jan | -10% | comp-east 22-25 Jan card £225 = P20 vs £245.34 (n 10) | **Row 11: -10% -> -8% (+£11)** |
| P20 | **24-27 Jan** | -10% | comp-east 25-28 Jan £216 = P10; comp-west 24-27 Jan £213 = P20 / -13.2%, 25-28 Jan P0 / -17.5% | **Row 11: -10% -> -4% (+£57)** |
| P20 | 28-31 Jan | 0% | comp-east P56; comp-west P71 / +12.4%, 29-31 Jan P83 | hold |
| P20 | **7-17 Feb** | -8% min 4 | comp-east 15-19 Feb card £253 = P45 vs £279 (n 11); comp-west half term estimate P45 / -1.8%; 7-10, 12-15, 15-18 Feb not purchasable at min 4 | **Row 11: -8% -> -2% (+£167)**; the binding problem is min 4 (row 34) |
| P20 | 18-21 Feb | 267 / 273 (engine +£13-£16); 20-21 Feb min 2 | comp-east 19-22 Feb P55 vs £281; Charli XCX | hold; **20-21 Feb min 2 recognised**; 21 Feb min 1 (row 21) |
| P20 | status | 5.0 (6) vs 4.705 (20); Airbnb capacity 6 (day 42); `recommend` raise +21.8% (x0.85 line kept: 6 reviews) | comp-east; comp-west | rows 31, 34, 36 |
| P01 | handed back | pushed 30 Dec 06:34:24Z with no save | policy | off the agenda |
| P14 | all nights | **Smoobu £536 = PriceLabs on 60 of 60 open nights**; 0% booked next 30 vs market 25%; 29 Dec lapsed and tonight open (min 3); only bookable searched stay 11-15 Jan = kept P100 / +118% (£246, n 6); **pushed 30 Dec 06:58:55Z (not stale)**; rec base 531 | occupancy; pricelabs; comp-central | **numbers only; confirm or revert the £536 minimum (a-reyhan-2312, row 19)** |
| P02 / P03 / P07 | blocked | P02 1-BR below P25 on 15 of 60 dates (31 Dec -31% vs P50); P03 below the 3-BR P25 on **58 of 60** (n 28, indicative); P07 1-BR band £146.50-£222 | intentional blocks | numbers only; **P02 Vrbo copy push on, last push 24 Feb 2026 (308 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5) vs 4.545 (25.5); comps 49956451 / 52679401 / 1501211872839579235 unpriced | numbers only | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs C1; channel §7; market §1-§4; comp-central EW and calls 5-6.

- **EW19 30 Dec (tonight) is unsold at 06:57Z** (occupancy; channel 07:00:42Z): Smoobu £339 min 1; Airbnb card **£271.20 room (0.800: no hidden 0.9 at lead 0)**. The 52-night stay arrives tomorrow.
- Next 30: **EW13 29/29 = 100%** (3 Jan blocked), **EW19 29/30 = 96.7%**: Compressed by class, both on long stays sold at 0.68. **EW19 arrives 31 Dec (tomorrow); EW13 4 Jan (in 5 days).**
- Market: N1 1-BR tonight 79.4% (-5.8 vs STLY), P50 £199; **February 19.7% (-13.7 vs STLY)**, the weakest cell; March -4.6.
- **Reyhan's 29 Dec saves:** EW13 1-31 Mar -2%; EW19 21 Feb-31 Mar -5% (21-27 Feb £1,761 -> £1,662). No EW13 February save, so the 27 Dec -5% is still live (8-22 Feb £3,036).

**Long stays: the 0.68 leak is unchanged** (channel §7): EW13 4 Jan-8 Feb **-£750.24 exact**; EW19 31 Dec-21 Feb **-£1,183.20 estimate**. Both payouts are fixed; the rule matters for the next long stay (t-ew-longstay-1812).

**EW13 3 Jan:** still a Smoobu "Blocked channel" record (created 27 Dec 10:15 (Smoobu)). Author NOT CHECKED. **Confirm the block is intended; no price ask.**

**February / March (conflict 7):**
- **EW13 8-22 Feb: -5% -> 0% (£3,036 -> about £3,196, +£160)** (comp-central: own cards 8-11 Feb kept P22 / -28%, 12-16 Feb P12 / -30%, half term P18 / -30%; wider P43-P48; 1-bed +10% to +25%). market's N1 STLY weakness is why nothing above 0% is taken.
- **EW13 23-28 Feb: hold -5% (recognised).** EW13 March -2%: **recognised** (N1 March -4.6).
- **EW19 21 Feb-31 Mar -5%: recognised (market).** comp-central's revert of 21-28 Feb (+£98) is not taken: its wider set is P48-P55 (at the median) with 1-bed +24% / +33%, the same picture as EW13 23-28 Feb where the -5% is recognised, and N1 21-28 Feb runs -12.9 to -18.7 vs STLY.

**EW19 30 Dec:** comp-central hold (card £422 incl. cleaning = kept P100 / +2% (n 1), wider P100 / +29% (n 5); cleaning-led). **Call: hold £339, min 1** (gap-fill rule: min 1 with the price unchanged; the comparison is n 1-5). If unsold it lapses tonight.

**Recommended setup (rows 13, 24; a-reyhan-2112 / a-eaglewharf-0212, day 29)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 3 Jan | blocked in Smoobu | **confirm the block; no price ask** | comp-central call 5 |
| 2 | EW13 8-22 Feb | -5% (Reyhan 27 Dec) | **0%** | comp-central kept P12-P22, wider P43-P48 |
| 3 | EW13 23-28 Feb; EW13 March -2%; EW19 21 Feb-31 Mar -5% | Reyhan 27 / 29 Dec | **recognised** | market N1 -12.9 to -18.7 (Feb), -4.6 (Mar); comp-central wider P38-P55 |
| 4 | EW19 30 Dec | £339 min 1 | **hold** | comp-central hold |
| 5 | Minimum price | 150 (Reyhan 16 Dec) | **165** on both (confirm or revert) | the lowest open EW night is above £165 |
| 6 | 20% Special offer | on (both) | **end on short stays (your call; visible discount)** | every short EW card 0.720 |
| 7 | Hidden Airbnb layers | 0.9 on short stays; extra 15% on 28+ night stays (0.68) | **remove** (row 7) | channel §5, §7 |
| 8 | Occupancy profile / recency | recency on; OBA; orphan factor | **recency off; Orphan factor off; OBA Market Driven** (row 8) | 26 Dec `reason` (carried) |
| 9 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

**`base_price` changed on no listing; max did not change; one minimum changed: P06 200 -> 185** (Reyhan, 22:07:53Z; section 7). PriceLabs recommended bases moved on **P05 546 -> 580 (= base)**, **P12 290 -> 299 (= base)** and **P11 277 -> 284**.
- Base vs bedroom-matched P50 uses **today's `market.csv`** (market §1; P50 moved £2 or less). The open-night average vs P50 is pricelabs M4 (31 Dec-29 Jan, on the 29 Dec P50).

| Ref | Base / PL rec (30 Dec) | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 199 | next 30 43.3% vs 17%; **+14.9% vs 2-BR P50 £174**; open average £126.72, -27.2% vs P50; OBA 0% from 14 Jan; no Airbnb listing carries the price | **Confirm 200 and record, or revert to 220.** Fix the Airbnb listing first (rows 1-2); the levers are the DSOs and the OBA (rows 8, 10) |
| **P05** | **580 / 580** | next 30 46.7% vs 33%; q +0.096; **+2.7% vs 4-BR P50 £565**; open average £323.44, -42.4% vs P50 | **Hold 580 and record it** (a-reyhan-1312; PriceLabs now agrees). The levers are the -20% DSOs and the OBA (rows 8, 9) |
| P06 | 357 / 357; **min 185** | reopening unconfirmed; **-15.0% vs P50 £420**; open average £222.50, -46.8% vs P50 | **Hold** (numbers only); min 185 vs 200 is part of a-p06-reopen-0912 |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / **284** | 23.3% vs 31%; **-1.4% vs P50 £290**; open average £153.71, -46.6% vs P50; January fix-listing | **Hold 286** (rec 284 is within 1%) |
| P12 | 299 / **299** | **+45.1% vs 2-BR P50 £206**; continuing 53.3% vs 31%; open average £199.07 (-2.4%) | **Hold; handback date first** |
| **P13** | **270** / 254 (3064856), 258 (3090701) | 13.3% vs 26%; **+26.8% vs P50 £213**; open average £144.04 / £154.37, -32.7% / -27.9% | **Keep 270 and record it (twentieth day); a cut to the rec is not supported** |
| P14 | **565 / min 536** / rec 531 | 0% vs 25%; 60 of 60 at the minimum (special setup) | **Numbers only** |
| P20 | 330 (your 350) / 335 | 56.7% vs 25%; **+33.1% vs P50 £248**; open average £223.57, -10.2% vs P50 | **Conflict: confirm 350 or record 330.** The levers are the DSOs and the OBA (rows 8, 11) |
| Scott Ellis | 450 / 450 | **+15.4% vs 3-BR P50 £390**; next 30 **10.0% vs 29%**; open average £241.82, -37.8%; fix-listing | **Hold 450; record it.** No base cut (section 6) |
| Eagle Wharf 13 | 295 / 301 | +69.5% vs 1-BR P50 £174; next 30 100% (long stay); 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 307 | +69.5% vs P50 £174; next 30 96.7% (long stay) | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **SEG (one call).** comp-central: back to -5% (+£230) or 0% (+£614); February -6% revert (+£500). market: 2-30 Jan 0% and 31 Jan-13 Feb 0% (+£849), keep -6% from 14 Feb. **Call: 2-30 Jan 0% (+£614); 31 Jan-28 Feb 0% (+£500); March 0%.** The rule is `recommend` fix-listing: no price move from where SEG stood before Reyhan's two saves; SEG is at kept P0 on February stays too, so market's 14-28 Feb STLY weakness explains not going above 0%, not keeping a cut.
2. **P05 (one call per range).** comp-central: revert to 29 Dec levels (+£361), supported about +£1,100 January and +£537 February incl. Valentine. market: 4 / 6 / 7 and 25-28 Jan 0% (+£550), hold 5 and 21-24 Jan; 11-12 Feb 0%, 13-14 Feb +10%, 15 Feb +3% (+£260), hold 16-25 Feb.
   - **4-11 Jan -> 0% including 5 Jan** (+£431): comp-central has every 4-12 Jan stay at kept P0; 0% stays inside the +9.6% line. market's 5 Jan hold (SJW -8.9) is not taken, as yesterday.
   - **21-24 Jan -> -8% (+£209)**: market's hold on 22-24 Jan (SJW -12.8 / -7.6 / -9.8) sets the floor of the move at -8%, the level comp-central supported on 21-23 Jan yesterday; comp-central's 0% on 24 Jan is not taken for that reason.
   - **25-28 Jan -> 0% (+£334)** and **2-3 Feb -> 0% (+£93)**: both agree / no contrary call.
   - **February: 11-12 Feb 0% (+£66), 13-14 Feb +10% (+£150), 15 Feb +3% (+£44) (market and comp-central agree), 16-25 Feb back to -1% (+£285, comp-central).** market's "recognise 16-25 Feb" is not taken: the -8% is a move against `recommend` raise (half term P20 / -23%) and SJW is above STLY on 20-25 Feb; -1% is the level recognised yesterday.
   - **Total about +£1,612 list (rows 9, 12, 14).**
3. **P04 18-20 Jan.** pricelabs C3 and channel: min 2 breaks the P04 rule. comp-east: hold the price (+29% over a thin median); min stay is Corentin's call. **Call: hold the price; min 2 goes to you as "confirm or revert" (revert = min 3, which still sells the 3-night gap whole).**
4. **P04 prices.** comp-east: 4-14 Jan 0% (+£217); 26-31 Jan -15% supported; 18-20 Jan hold; 1-17 Feb -2% (+£204); 18-20 Feb +5% (+£77); 21-28 Feb -5% (+£61). market: 8-10 Feb 0%, 18-20 Feb +5%, 26-27 Feb 0% (+£154), recognise 4-13 Jan -15%. **Call: comp-east's positioning, with market's 26-27 Feb 0%** (motor shows, missed compression £18.3 / £15.3, and comp-east priced no stay there): 4-14 Jan 0%, 1-17 Feb -2% (covers 8-10 Feb), 18-20 Feb +5%, 21-25 and 28 Feb -5%, 26-27 Feb 0% (**+£574 list**). market's "recognise 4-13 Jan -15%" is not taken: comp-east puts 4-14 Jan 12-17% under the median, below the quality line.
5. **P20 (one 16 Jan call).** comp-east: 3-5 Jan 0% (+£105), 6-7 Jan -5% (+£23), 16 Jan 0% min 1, 22-23 Jan -8% (+£11), 24-27 Jan -4% (+£57), 7-17 Feb 0% (+£223). comp-west: 3-5 Jan 0% and min 2, 22-27 Jan -4%, 1-17 Feb -2%, 16 Jan hold +50% (P33 of a 1-night sample; EV £161 upper bound). market: 3-5 Jan 0% (+£105), 16 Jan 0%, recognise 17-27 Jan -10% and 1-17 Feb -8%.
   - **16 Jan: +50% -> 0% (about £200), min 1 kept.** £300 is market P80 (comp-east) and £31 over the CW P75 on a night that is no longer compressed (14.6%, -0.6 vs STLY); comp-west's P33 rests on a 1-night sample it calls mostly new or unrated.
   - **3-5 Jan 0% with min 2 (+£105):** all three agree on 0%; min 3 shuts out 4-6 and 5-7 Jan (comp-west, comp-east).
   - **6-7 Jan -5% (+£23); 22-23 Jan -8% (+£11); 24-27 Jan -4% (+£57):** comp-east's per-stay sizes (comp-west's -4% on 22-23 Jan is not taken: comp-east's 22-25 Jan card is P20, -8% is yesterday's hold level). market's "recognise -10%" is not taken: P20 is 31-35 points ahead of its market at P0-P20, and `recommend` reads raise.
   - **7-17 Feb -8% -> -2% (+£167):** comp-west's revert to the 29 Dec level. comp-east's 0% is not taken: yesterday comp-east's own estimate put the half-term stays at or above the median, and min 4 is the binding issue.
6. **P13 (twins distinct, one call per block).** comp-west: 3-14 Jan 3064856 -8%, 3090701 hold -10% and own rows, min 2; 15-20 Jan -4% / -5%; 21-24 Jan 0% / -1%; 24-31 Jan -8%; February no deeper cut (EV £24). market: January 0% / -1%, 1-12 Feb 0% / -1%, 14-15 Feb +5% (+£1,365 list).
   - **3-14 Jan: comp-west** (3064856 already P33 above its line; fix-listing).
   - **15-23 Jan: 0% / -1% (market), stated override of comp-west's -4% / -5%** (SB +3.3 to +16.8 vs STLY; n 4 median with a -52% comp; the 0% card still under the median).
   - **21-24 Jan: 0% / -1%** (both agree; inside 15-23 Jan except 24 Jan, which joins 24-31 Jan at -8% / -9%).
   - **24-31 Jan: -8% / -9%** (comp-west's 26 Dec level, one point apart).
   - **February: back to the pre-save -5% on 1-12 Feb; 14-15 Feb +5%; recognise -8% on 13 and 16-28 Feb.** market's 0% is not taken (P50-P62 already); comp-west asked "restore the pre-save rows (value NOT CHECKED) or hold -8%": yesterday's report shows the pre-save February row was -5%.
7. **EW13 / EW19.** comp-central: EW13 8-22 Feb 0% (+£160), 23-28 Feb hold, EW19 21-28 Feb revert (+£98). market: recognise the EW February / March cuts (N1 -13.7). **Call: EW13 8-22 Feb 0% (+£160; comp kept P12-P22, wider P43-P48); EW13 23-28 Feb, EW13 March and EW19 21 Feb-31 Mar recognised.** On EW19 21-28 Feb comp-central's wider position is P48-P55 (at the median, the same as EW13 23-28 Feb), so the positioning rule does not ask a revert and market's N1 -12.9 to -18.7 decides.
8. **P11.** comp-central: 3-14 Jan -10% -> -5% (+£40 / +£38; 8-9 Jan +£17); February hold. market: 12-13 Jan 0% (+£31). **Call: -5% on all three ranges (+£95); February hold.** Fix-listing supports the pre-save -5%, not a raise past it; the Masters gap (12 Jan £16.9) is why the revert is safe.
9. **P12 continuing.** comp-east: 6-9 Jan 0% (+£86), 10-14 Jan -5% (+£53), hold 15-19 Jan and 20-28 Feb. Handback-aware: nothing. **Handback-aware: nothing; if you confirm P12 continues, comp-east's list applies (row 15).**
10. **P12 push.** pricelabs (read 07:04Z): P12 not yet pushed since 29 Dec 07:47:34Z, £398 gap at the snapshot. comp-east (read 07:49Z): pushed 07:26:55Z. **Both right at their read times; comp-east's later read is used. Whether the gap closed is NOT CHECKED.**
11. **Engine totals.** pricelabs: -£2,817 on the saved ranges (engine included); market: P05 -£859 on 36 open nights, SEG -£544, P13 -£530 / -£466; occupancy (Smoobu, 30 Dec-30 Apr): P05 -£1,050, SEG -£761, 3064856 -£553, 3090701 -£489. **All right on their bases;** section 2 uses pricelabs.
12. **P13 identical nights.** pricelabs / comp-west: 16 open nights (14-28 Jan, 28 Feb); channel: 16 open Smoobu nights (17 yesterday). **Same fact.**
13. **P04 nights to block on 1455.** channel: 2-4, 15-18 and 21-26 Jan. comp-east: 2-4, 14-20 and 21-26 Jan. **Call: comp-east's set** (section 3): 18-20 Jan is now a min-2 gap sold on Booking.com, so 14-20 Jan protects the gap as well as the booked 15-17 Jan.

## Executive summary

1. **Reyhan saved 31 deeper cuts on 29 Dec 22:05-22:11Z, against every open proposal and your direction to cut PriceLabs discounts (critical).**
   - P05 January to -20% and February to -8%; SEG to -8% with new February / March cuts; P13 January to -10% (re-copied to 3090701); P04 January -15% / February -10%; P20 3-5 Jan -15%; P06 deeper and **its minimum 200 -> 185**; P04 18-20 Jan **min 2**. **-£2,817 on the 60-night files.**
   - The P06 floor and the P04 min 2 conflict with standing decisions. **Confirm or revert each line (a-reyhan-3012, section 2).** The comp evidence supports reverting P05 (+£1,612 list, EV £567), SEG (+£1,114), P04 (+£574), P20 (+£363) and P13 (+£336).
2. **Barking is now exposed on three booked stays (critical).** Synced Airbnb 1657 is gone for a third day. Unsynced 1455 sells the in-house guest's last nights (2-3 Jan, 3 days away), the 15-18 Jan stay, **and the Booking.com 21-26 Jan stay sold yesterday**. **Block 1455 on 2-4, 14-20 and 21-26 Jan today**, then find out why 1657 is gone.
3. **P12's decision now has a date:** a 31-night Booking.com stay commits the flat to 20 Feb. It paid £98.42 a night, 0.416 of Standard, **£569 beyond every documented promotion**: read the extranet breakdown. Decide: hand back on 20 Feb or continue.
4. **Scott Ellis still has nothing in January (10% vs NW8 29%).** The cut went deeper and the Airbnb 3-24 Jan card is now £233 under the stay that cancelled. The comps say fix-listing: take January and February back to 0%, keep the offer, add nothing.
5. **The engine's occupancy adjustment is still -20% on SEG, P11, P04 and now P13**, on nights the market is above STLY; on P04 it stepped off from 14 Jan once bookings landed. The question to PriceLabs is open; set OBA Market Driven on P05, P20 and P04.
6. **Decisions still open:** P06 reopening (day 22; now re-priced under a lower floor), the Airbnb hidden layers (day 62, £7,786.48 confirmed), both P13 Monthly 25% (tenth day), the twins' parent copy.
7. **Also found:** the kpi_pack rate-leak overstates Booking.com leaks (VAT; code task row 26); P05's London Marathon nights carry a customization that takes about a third off (cause NOT CHECKED; row 25).

**Last 30 nights (30 Nov-29 Dec, 14 units with Smoobu history):** occupancy **33.1%**, ADR **£240.08**, RevPAR **£79.46**, revenue **£33,371.11**, **139 nights** (kpi_pack `portfolio_last30`; 29 Dec: 140 / £33,095.22 / 33.3% / £236.39 / £78.80).
- **Reconciliation (occupancy): window roll only.**
  - **29 Nov out: 7 n / £1,115.80** (P01 £152.13, P04 £150.99, P06 £171.01, P11 £179.58, P12 £217.80, P13 £70.02, P20 £174.27).
  - **29 Dec in: 6 n / £1,391.69** (P04 £134.59, P06 £260.62, P11 £280.61, P12 £205.90, P13 £252.29, P20 £257.68; P05 blocked, P14 open).
  - 140 - 7 + 6 = 139; £33,095.22 - £1,115.80 + £1,391.69 = £33,371.11.
  - Lapsed unsold 29 Dec: P14 £536.
- **Last 365 (30 Dec 2025-29 Dec 2026): 2,331 n, £442,562.11**, occupancy 49.1%, ADR £189.86, RevPAR £93.27 (29 Dec: 2,329 / £442,105.60 / 49.1% / £189.83 / £93.17).
  - 29 Dec 2025 out: 3 n / £800.58 (P11 £229.60, P12 £366.98, P13 £204.00). 29 Dec 2026 in (excl. P04, null in the pack): 5 n / £1,257.10.
  - 2,329 - 3 + 5 = 2,331; £442,105.60 - £800.58 + £1,257.10 = £442,562.12 (pack £442,562.11, 1p).

**Next 30 (30 Dec-28 Jan), handback-aware: 68/210 = 32.4%, £14,385.24; ADR £211.55, RevPAR £68.50** (29 Dec: 65/209 = 31.1%, £14,756.90).
- 65 - 5 (29 Dec booked rolled out) + 8 (P04 5 n, P11 3 n) = 68; 209 - 6 + 7 = 210; £14,756.90 - £1,185.79 + £814.13 = £14,385.24.
- **Continuing: 84/240 = 35.0%, £16,712.33** (29 Dec 73/239 = 30.5%).

**Next 60 (30 Dec-27 Feb), handback-aware: 96/392 = 24.5%, £20,049.79; ADR £208.85, RevPAR £51.15** (29 Dec: 92/392 = 23.5%).
- 92 - 5 + 8 + 1 (P20 27 Feb, part of the 22-28 Feb stay) = 96; 392 - 6 + 6 = 392; £20,246.92 - £1,185.79 + £814.13 + £174.53 = £20,049.79.
- **Continuing: 134/452 = 29.6%, £24,542.20** (29 Dec 100/452 = 22.1%).
- **Unmapped, not in these totals:** Scott Ellis next 30 3/30 = 10.0% (£1,204.31); EW13 29/29 = 100%; EW19 29/30 = 96.7%.

**Pickup since 29 Dec: 3 Booking.com bookings / 39 n / £3,865.26 room, all made 29 Dec**: P04 21-26 Jan 5 n £443.81; P12 20 Jan-20 Feb 31 n £3,051.13 (£98.42/n); P11 15-18 Jan 3 n £370.32. No change, cancellation or block otherwise (mapped and unmapped). `total_gbp` is room only; cleaning is on top.
- **7 days (made 24-30 Dec, mapped): 9 bookings / 76 n / £13,776.82** (was 6 / 37 / £9,911.56; nothing left the window): P04 2 / 8 / £730.68; **P05 2 / 15 / £6,677.91**; P06 1 / 8 / £1,030.88; P11 1 / 3 / £370.32; **P12 1 / 31 / £3,051.13 (continuing only)**; **P20 2 / 11 / £1,915.90**. **Handback-aware 8 / 45 n / £10,725.69.** Unmapped SEG 1 / 4 / £1,605.74 gross, -£2,222.94 net of the 3-24 Jan cancellation.
- **Pace (kpi_pack `pace_30`):** **P11 -17 n / -£1,740.30 / -53.8%** (was -59.5%: the sale, less our 29 Dec and STLY 29 Dec 2025); **P13 -6 n / -£458.24 / -31.2%** (was -24.5%: roll); **P12 continuing -1 n / -£36.86 / -1.6%** (was -36.6%: the 31-night sale). No STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.

## What changed since 29 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): two raised flats sold

**Method (unchanged, occupancy):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33; room `total_gbp` from `data/snapshots/2026-12-30/reservations.csv`, joined to the 30 Dec Smoobu pull (0 unmatched); cumulative; handback-aware counts only nights up to each unit's policy handback date.

| Group | Net since the rise (30 Dec) | 29 Dec | Change |
|---|---|---|---|
| **Raised group, continuing** | **+145 n / +£31,756.69** | +111 / +£28,335.24 | **+34 n / +£3,421.45** (P11 +3, P12 +31) |
| **Raised group, handback-aware** | **+104 n / +£26,663.46** | +101 / +£26,293.14 | **+3 n / +£370.32** (P11 only) |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 42 n / £8,986.55) | **+62 n / +£17,676.91** | +59 / +£17,306.59 | +3 / +£370.32 |
| Raised, like-for-like, continuing | **+103 n / +£22,770.14** | +69 / +£19,348.69 | +34 / +£3,421.45 |
| Unraised (P02, P08, P10, P14, P20) | **+81 n / +£14,615.47** (P20 +72 / +£13,413.87, P08 +9 / +£1,201.60) | same | none |
| P04 (comparison) | **+68 n / +£8,169.09** | +63 / +£7,725.28 | **+5 / +£443.81** (21-26 Jan) |
| P13 (comparison) | +31 n / +£4,992.51 | same | none |

| Ref | Net since 18 Oct (30 Dec) | Change vs 29 Dec |
|---|---|---|
| P01 | 0 / £0 | none; handed back after 20 Dec |
| P05 | +42 / +£15,258.86 | none |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | -3 / -£244.70 | none (handed back) |
| P11 | **+6 / -£322.76** | **+3 / +£370.32** (15-18 Jan) |
| P12 | continuing **+52 / +£6,732.97**; handback-aware +11 / +£1,639.74 | continuing **+31 / +£3,051.13**; handback-aware none |

- **Reading: hold the bases.** The continuing gain is P12's 31-night stay at £98.42 a night, which is a promotion-stack result (0.416 of Standard), not evidence about the base; P11's net £ is still negative (-£322.76) though it improved by its first sale since 21 Dec.
- **Context only (occupancy; 73-day windows by `booked_on`, current status):** raised group made 49 bookings / 253 n / £53,345.50 on 19 Oct-30 Dec (35 / 194 n / £40,787.93 still confirmed), vs 98 / 564 n / £119,911.31 on 7 Aug-18 Oct (75 / 421 n / £92,536.82). Unraised 19 / 93 n / £16,887.23 vs 27 / 197 n / £25,188.82. Not handback-aware and different stay seasons, so this does not isolate the price rise.

### Per property
| Ref | Change since 29 Dec |
|---|---|
| P01 | Handed back; pushed 30 Dec 06:34:24Z with no save |
| P02 | Intentional block; push 30 Dec 00:12:15Z (24h04m28s, no save); Vrbo copy last push 24 Feb 2026 (308 days) |
| P03 | Intentional block; Channex push 05:08:07Z (no save); below the 3-BR P25 on 58 of 60 dates (was 57) |
| P04 | **Booking.com 21-26 Jan sold (5 n, £443.81, Monthly-plan stack 0.616 of Standard)**; **1657 still HTTP 410 (day 3); 1455 now on sale over three booked windows incl. 21-26 Jan (day 61)**; Reyhan: Jan -15%, **18-20 Jan min 2**, Feb -10% min 4, Mar -2%; OBA 0% from 14 Jan; next 30 43.3% |
| P05 | No sale; **Reyhan: 4-7 / 21-28 Jan -20%, 10-11 Jan -10%, 2-3 Feb -12%, 11-25 Feb -8% (-£803)**; rec base 546 -> 580 (= base); 24-25 Apr uncustomized 1,343 / 1,202 vs 910 / 844; next 30 46.7% |
| P06 | No sale; **Reyhan: -8% / -5% (was -2%) and min 200 -> 185**; 19 open nights £4,236; 5 nights under £200; next 30 43.3% |
| P07 | Intentional block; pushed 30 Dec 06:34:12Z; numbers only |
| P08 | Handed back; pushed 30 Dec 06:32:51Z |
| P09 | Handed back; pushed 30 Dec 06:14:53Z; three comps unpriced |
| P10 | Handed back; pushed 30 Dec 06:34:21Z |
| P11 | **Booking.com 15-18 Jan sold (3 n, £370.32, 0.756 of Smoobu; commission 15.0%)**; 3-14 Jan still -10% (£1,712); 14 Jan now an unsellable arrival; next 30 23.3%, pace -53.8%; rec base 277 -> 284 |
| P12 | Day 27; **Booking.com 20 Jan-20 Feb sold (31 n, £3,051.13, £98.42/n, 0.416 of Standard; £569 unmatched)**: committed to 20 Feb; 23 open nights (£4,999 PL / £4,601 Smoobu); PriceLabs above Smoobu on 14 nights (£398) at the snapshot, pushed 07:26:55Z; continuing 53.3%, pace -1.6%; rec base 290 -> 299 |
| P13 | No sale; **Reyhan: Jan -10% min 3, Feb -8% min 3, re-copied to 3090701 and Vrbo (-£530 / -£466)**; twins identical on 16 nights and on 25-28 Jan cards (£498.84); OBA -20% and Booking Recency -5% in the 15 Jan reason; Monthly 25% on both (tenth day); next 30 13.3%, pace -31.2% |
| P14 | Smoobu £536 on every open night; **pushed 30 Dec 06:58:55Z (not stale)**; 29 Dec lapsed; tonight open |
| P15 | Not connected (t-unmapped); comp 1528442618668335413 unpriced |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £128-£224 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | No sale; **Reyhan: 3-5 Jan -15% min 3, 17-27 Jan -10%, 1-17 Feb -8%, 20-21 Feb min 2**; next 30 56.7%: **Unclassifiable -> Soft** (roll); engine +£70 |
| Scott Ellis | No sale into January; **Reyhan: 2-30 Jan -8% (was -5%), 31 Jan-28 Feb -6%, March -2% (-£544)**; OBA -20%; **3-24 Jan Airbnb card £233.00 below the cancelled stay**; next 30 10.0% |
| Eagle Wharf 13 | In residence to 3 Jan; 3 Jan still blocked; long stay arrives 4 Jan; Reyhan: March -2% (recognised); 8-22 Feb still -5% (27 Dec); next 30 100% |
| Eagle Wharf 19 | **30 Dec £339 min 1 unsold at 06:57Z (Airbnb £271.20)**; 52-night stay arrives 31 Dec; Reyhan: 21 Feb-31 Mar -5% (recognised); next 30 96.7% |

### Open plan items: status today
| Item | Status 30 Dec (evidence) |
|---|---|
| t-p04-doublebook | **Not fixed, day 61, worse:** 1455 on sale over booked 2-3 Jan (in-house), 15-17 Jan **and the new Booking.com 21-26 Jan**; identical totals for a ninth day |
| t-p04-1657gone-2812 | **Not fixed, day 3:** HTTP 410 three times across two sections; 0 of 191 searches; cause NOT CHECKED |
| a-reyhan-3012 (new) | **31 saves 29 Dec 22:05:25-22:11:34Z, all deeper; -£2,817; P06 min 185 and P04 18-20 Jan min 2 against standing decisions** |
| a-p12-handback-0412 | **Day 27, undecided; committed to 20 Feb by a confirmed Booking.com stay;** 23 open nights |
| a-p06-reopen-0912 | **Day 22, unconfirmed; deeper DSOs and min 185 saved before the decision** |
| t-seg-cancel-2712 | **No sale; -5% deepened to -8%; February / March cut; 3-24 Jan card £233 below the cancelled stay;** fee / payout NOT CHECKED |
| a-airbnb-rules | **Day 62;** ledger unchanged £7,786.48 / £10,385.34; 15 of 16; no breakdown read |
| a-reyhan-2812 | Partly overwritten by a-reyhan-3012 (P05, SEG, P06); still live: P20 16 Jan +50% min 1, EW13 8-28 Feb -5% |
| **a-reyhan-2712** | **Done (moot):** every 26 Dec P13 row (8-9 and 15-31 Jan) was overwritten by the 29 Dec 22:05:37Z rows (comp-west `get_listing_date_overrides`); its P05 parts were already superseded. The live P13 question moves to a-reyhan-3012 / a-reyhan-1612 |
| a-reyhan-2312 | P11 3-14 Jan -10% still live; P14 £536 confirmation yours; login question open |
| a-reyhan-2112 / a-eaglewharf-0212 | P11 30-31 Jan min stay still open (ninth day); EW floor / offer / mapping (day 29); EW19 30 Dec hold |
| a-p20-dec-0212 / a-reyhan-1912 / a-reyhan-2011 | **3-5 Jan deepened to -15% min 3, 17-27 Jan -10%, Feb -8%** (29 Dec); 6-7 Jan -10% and 16 Jan +50% still live |
| a-reyhan-2012 / a-reyhan-1612 | **Not reverted;** P05 / P04 / P13 January rows now deeper (29 Dec) |
| a-discount-cut | **No cut removed; nine listings cut deeper** |
| t-pl-push-1811 | **Day 43: P14 not stale; none over 24 h; P12 £398 sync gap at the snapshot (pushed 07:26:55Z; Smoobu after NOT CHECKED)** |
| t-pl-1819dec-0412 | **OBA -20% on SEG, P11, P04 and now P13; P04 OBA 0% from 14 Jan;** P05 / P20 / P04 still "Aggressive"; question to PriceLabs open |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (tenth day on 3090701) |
| t-p13-parent-2712 | **Not done; re-copied by the 29 Dec save;** 16 identical nights; identical cards on five stays |
| t-feb-compression-2312 | **Re-scoped:** P13 14-15 Feb +5% kept; **20 Feb withdrawn (SB -2.8, not compressed)**; P05 and P04 February moved into rows 10, 14 |
| t-gapfill-2012 | P20 20-21 Feb min 2 applied (side effect); **new unsellable: P11 14 Jan, P04 20 Jan, P12 19 Jan (continuing)**; others carried |
| a-p04-monthly | **Fourth sign the Monthly 28-night minimum is not enforced** (21-26 Jan priced at 0.6156) |
| a-p11-bcom-stack | **New stays to read:** P12 20 Jan-20 Feb (£569 unmatched), P11 15-18 Jan (0.655), P04 21-26 Jan |
| a-tidy | P14 not stale (reconfirmed); P06 min 185 vs info pack 200 (new difference); block authors NOT CHECKED; SEG / EW not in `id_map`; pagination fault day 34 |

- **Closed today: 1** (a-reyhan-2712, moot on today's override data). No other open item is fully fixed or moot.
- **New today: 3.** **a-reyhan-3012** (Reyhan's 29 Dec saves, confirm or revert); **t-rateleak-vat-3012** (kpi_pack rate-leak compares ex-VAT Booking.com revenue with a VAT-inclusive price; code task); **t-p05-apr-cust-3012** (P05 24-25 Apr customization takes about a third off the Marathon nights; read the reason). Every other new fact belongs to an open item: the 21-26 Jan collision to **t-p04-doublebook**; the P12 stay to **a-p12-handback-0412** and **a-p11-bcom-stack**; the P04 Monthly-plan stack to **a-p04-monthly**; P13 OBA to **t-pl-1819dec-0412**; the P12 sync gap to **t-pl-push-1811**. No done, dismissed or dropped id was reused; each new id was checked against the 201-id list.
- **Open: 68** (66 - 1 + 3).

## Actions - 2026-12-30

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (the P04 double-booking exposure and the missing listing, Reyhan's 29 Dec saves, P12, P06, Scott Ellis, the hidden layers, the OBA). The rest follow by expected monthly £, then questions.

**Expected effect** = £ list change on open nights x the observed channel factor x the flat's booked share (Smoobu 30 Dec, handback-aware). These are upper bounds; elasticity is not measured. Formula and figures: `/tmp/claude-0/s/091863761857/scratchpad/strategy30/ev.py`.
- **Channel factors** (channel §5, §9; comp-west 34 of 34 card fits):
  - Airbnb **0.765** with the night at lead 1-28 (to 27 Jan) and **0.900** at lead 29+ (from 28 Jan);
  - Scott Ellis and Eagle Wharf **0.720**;
  - **P11 (Booking.com only) 0.756** (the new 15-18 Jan booking; yesterday 0.844 from 1-7 Feb);
  - **P04: booked share only, Booking.com only until an Airbnb listing carries our prices again** (rows 1-2).
- **Booked shares** (occupancy 30 Dec):
  - next 30: P04 0.433, P05 0.467, P11 0.233, P13 0.133, P20 0.567, Scott Ellis 0.100, P12 continuing 0.533;
  - next 60: P04 0.217, P05 0.383, P11 0.217, P13 0.067, P20 0.500, Scott Ellis 0.050, EW13 0.661 (EW13's share is its long stay, so its February figure is a loose upper bound).

**Bounds** (`listings.csv` 30 Dec): P04 £90-2,000; P05 £150-3,500; **P06 £185-800 (min was 200)**; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; **P14 £536-2,000**; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 24 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P04 | **t-p04-doublebook (critical, day 61): today, block 2-4 Jan, 14-20 Jan and 21-26 Jan on 1455** (nights 2, 3, 14-19, 21-25 Jan). **Booked 2-3 Jan are the in-house stay's last nights (3 days away); 15-17 Jan is an Airbnb stay; 21-25 Jan is the Booking.com stay sold yesterday.** Then: **unlist 1455, or map it to 3562176** (26 reviews at 4.69). Until then block on 1455 every night that sells on Booking.com. 1455's 2-night stays break the 3-night rule. | Airbnb host > listing 1455876748739910219 > Calendar; Smoobu > Channel Manager > Airbnb (mapping) | **channel: 2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64; 15-18 Jan £543.57; 21-26 Jan £828.90, 21-24 / 22-25 / 23-26 / 24-27 Jan £548.92-£541.27 (07:01:39-07:03:00Z); comp-east £452 / £600 / £420, £403-£544, 21-26 Jan £829 (06:58:35-06:59:09Z)**; identical since 22 Dec; Smoobu 27 Dec-4 Jan, 15-18 Jan and 21-26 Jan `confirmed`; checkout not run | Not quantified (exposure: relocation on three booked, paid stays, one with the guest in residence) | Corentin | 2026-12-30 |
| 2 | P04 | **t-p04-1657gone-2812 (critical, day 3): find out why Airbnb 1657859794156786222 is gone; check the 27 Dec-4 Jan and 15-18 Jan reservations are intact on Airbnb; if it was removed by mistake, relist it and confirm the Smoobu Channel Manager link to 3562176.** Then row 1's last step. | Airbnb hosting dashboard > Listings; Airbnb > Reservations; Smoobu > Channel Manager > Airbnb > 3562176 | **channel: HTTP 410 at 07:03:43Z, 0 of 42 P04 searches; comp-east: HTTP 410 at 06:57:59Z / 07:26:18Z, 0 of 25 targeted and 0 of 124 wide**; `listing_data` has no channel field on 3562176 | Not quantified (Airbnb was 77.6% of P04's room revenue; no Airbnb listing carries our prices) | Corentin | 2026-12-30 |
| 3 | P05 SEG P13 P06 P04 P20 EW13 EW19 | **a-reyhan-3012 (new, critical): Reyhan's 29 Dec saves, confirm or revert line by line (section 2 table).** **Two conflict with standing decisions and need your answer today: P06 minimum price 200 -> 185 (policy intentional block; reopening undecided; row 5) and P04 18-20 Jan min 2 (policy: never fewer than 3; revert = min 3, price held at £160 / £160 / £164).** Recognised as following the evidence: EW13 March -2%; EW19 21 Feb-31 Mar -5%; P20 20-21 Feb min 2; P04 26-31 Jan -15%; P13 13 and 16-28 Feb -8%. Every other line: revert as sized in rows 6, 9-12, 14, 16. **a-reyhan-2712 closes today (moot; overwritten).** | PriceLabs > each listing > Date-specific overrides; P06 3288517 > Min price; P04 3562176 > DSO 18-20 Jan min stay | **pricelabs C1-C3: 31 listing entries, 29 Dec 22:05:25-22:11:34Z, one IP address on one login; 0 group / 0 account; -£2,817 on the saved ranges**; market §2; comp-central overnight; comp-east; comp-west | Inside rows 5, 6, 9-12, 14, 16 (together about +£4,000 list) | Corentin | 2026-12-30 |
| 4 | P12 | **a-p12-handback-0412 (critical, day 27): decide, now with a date.** The confirmed Booking.com 20 Jan-20 Feb stay commits P12 to 20 Feb. **(A) Hand back after 20 Feb:** record it in `policy.json handbacks.P12`; close 6-19 Jan and 21-28 Feb (Smoobu "Blocked channel" on 2699998; Airbnb 1414703602412646285 and Booking.com calendars); honour 28 Dec-6 Jan and 20 Jan-20 Feb; revert Reyhan's 2-9 / 10-14 Jan -10%. **(B) Continue:** update `policy.json`, then row 15. **Either way, read the 20 Jan-20 Feb price breakdown (row 28).** | `policy.json`; Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End | occupancy: continuing **16/30 = 53.3%, pace -1.6%**; channel §1: **£98.42/n = 0.480 of Smoobu, 0.416 of Standard; £2,810.47 under Standard x 0.80; £569 not matched**; comp-east: 23 open nights £4,999 / £4,601 | Not quantified (a decision). Continuing adds +16 booked / +30 inventory / +£2,327.09 to next 30 | Corentin | 2026-12-30 |
| 5 | P06 | **a-p06-reopen-0912 (critical, day 22) + a-reyhan-3012 (P06): confirm or revert the reopening.** (A) Confirm: record that P06 is blocked from 31 Jan 2027 only; **state the guest-paid floor (confirm 185 or restore 200)**; confirm or revert Reyhan's -8% / -5% and 11-12 Jan min 2; say whether OBA (-15% in the `reason`) and Booking Recency act on these nights; answer the Visibility Booster question on 13-21 Jan. (B) Revert: re-block the unsold 4-12 and 21-30 Jan in Smoobu and restore min 200. | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > DSO / Min price / Customizations; Booking.com extranet | pricelabs C2: **min 185 saved 22:07:53Z; 5 of 19 open nights under £200 (£30)**; 19 open nights £4,398 -> £4,236; comp-central: floor binds on no night; own cards kept P0-P29; occupancy: next 30 13/30 = 43.3% vs 34% | Not quantified (numbers only, policy); the floor cut alone lets £30 through | Corentin | 2026-12-30 |
| 6 | SEG | **t-seg-cancel-2712 (critical) + a-reyhan-3012 (SEG) + a-reyhan-2812 (SEG).** (a) **DSO 2-30 Jan -8% -> 0%** (keep 12 Jan at -4% if the history shows it); (b) **31 Jan-28 Feb -6% -> 0%**; (c) **March -2% -> 0%**. (d) Keep the 20% Special offer; add no offer or cut; 2 Jan stays min 3. (e) **Read the cancelled 3-24 Jan Booking.com reservation: fee or payout.** (f) OBA question to PriceLabs (row 8); leave the SEG OBA setting until answered. | PriceLabs 3588993 > Date-specific overrides; Booking.com extranet > Reservations (Scott Ellis); Airbnb 1823298025501355473 > Special offer | occupancy: **27 open nights 2-28 Jan, next 30 3/30 = 10.0% vs NW8 29%**; channel: **3-24 Jan card £3,595.68 = £233.00 below the cancelled £3,828.68**; comp-central: **kept P0 on every stay but 2-5 Jan; `recommend(0.13, 0.29)` fix-listing**; market NW8 2-6 Jan +4.0 to +13.0 vs STLY; `reason` OBA -20% | £614 x 0.720 x 0.100 + £500 x 0.720 x 0.050 = **about £62** (upper bound) | Corentin | 2026-12-31 |
| 7 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 62) + t-ew-longstay-1812.** (a) **Read the Airbnb breakdowns of P05 18-24 Apr (0.765) and P20 17-22 Jan (0.850) first**, then P05 29 Apr-8 May, P04 15-18 Jan, EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan. (b) Read the Smoobu Airbnb Default pricing rules on 3166592, 3547481, 3562176, 3288517, 2699998, 3064856, 3090701, 3588993, 3593000, 3593001. (c) Then remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%; on EW13 / EW19 stop any last-minute rule on 28+ night stays. Keep visible weekly 15% / monthly 20%. Change nothing until (a) is read. **EW19 arrives tomorrow, EW13 in 5 days: their payouts are fixed.** | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules | channel §5: **ledger £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy (no new Airbnb booking)**; today's cards 0.765 inside 28 days, 0.855 straddling, 0.900 beyond, 0.720 SEG, **0.800 EW19 at lead 0**; EW long stays -£750.24 exact / -£1,183.20 est. | **£7,786.48 confirmed leak to date** (not a monthly figure) | Corentin | 2026-12-31 |
| 8 | P05 P20 P04 SEG P11 P13 EW13 EW19 P06 | **t-pl-1819dec-0412 (engine layers).** (a) **OBA -> Market Driven (or off) on 3166592 first, then 3547481 and 3562176** (booked 47% / 57% / 43% vs market 33% / 25% / 17%), then 3593000 / 3593001, 3064856, 3090701, 3288517 (P06 part of row 5). (b) **Ask PriceLabs support** why the OBA holds at -20% on SEG (4-5 Jan), P11 (5 / 12 Jan), P04 (12-13 Jan) and **P13 (15 Jan)** with no booking, why it went to 0% on P04 from 14 Jan, and which occupancy it reads (blocked nights counted?). **Leave the SEG, P11 and P13 OBA settings until the answer** (all behind their markets). (c) Booking Recency off on 3064856 / 3090701 (-5% in the 15 Jan `reason`), SEG, EW13, EW19, P11. (d) Orphan factor off on EW. | PriceLabs > each listing > Customizations > Occupancy-based adjustment / Booking recency; PriceLabs support | **`reason`: SEG 4 Jan 344 -> 275 -> 253 (NW8 +13.0); P11 12 Jan 193 -> 155 -> 139 (Camden +4.9, Masters); P04 12 Jan £165 -> £132 -> £112; P04 14 Jan OBA 0%; P13 15 Jan OBA -20%, Recency -5%** (pricelabs H4, market §2, comp-east, comp-west); P05 / P20 / P04 still "Aggressive" | Not quantified separately (overlaps rows 6, 9-11, 16, 19; on P04 12 Jan the OBA alone is £33 a night) | Corentin | 2026-12-31 |
| 9 | P05 | **a-reyhan-3012 (P05 Jan) + a-reyhan-2812 + a-reyhan-2012 (P05 January): DSO 4-7 Jan -20% -> 0%** (£1,148 -> **about £1,435**); **8-9 Jan -10% -> 0%** (+£73); **10-11 Jan -10% -> 0%** (+£71); **21-23 Jan -20% -> -8%** (£1,067 -> about £1,227); **24 Jan -20% -> -8%** (328 -> about 377); **25-28 Jan -20% -> 0%** (322 / 328 / 338 / 349 -> **about 402 / 410 / 422 / 436**); **2-3 Feb -12% -> 0%** (£679 -> about £772). Min 3 kept (10 Jan min 2 kept). With row 8 (OBA). | PriceLabs 3166592 > DSO | comp-central: **kept P0 on every January stay (-12% to -23%); 4-7 Jan £285 = P0 / -21%; 25-28 Jan P0 / -20%; 2-6 Feb P50 / -4%; `recommend` raise +19.6%, capped at +9.6%**; market: **4 / 6 / 7 Jan £36-£51 under the 4-BR P25**; SJW 25-27 Jan +2.0 / +6.4 / +8.3; 22-24 Jan -12.8 / -7.6 / -9.8 (conflict 2) | List **+£1,067**: (4-27 Jan £887) x 0.765 x 0.467 + (28 Jan £87 + 2-3 Feb £93) x 0.900 x 0.383 = **£379** (upper bound) | Corentin | 2026-12-31 |
| 10 | P04 | **a-p04-dec-0912 + a-reyhan-3012 (P04) + a-reyhan-1912 + a-reyhan-2012 (P04): DSO 4-14 Jan -15% -> 0%** (11 n £1,232 -> **about £1,449**); **18-20 Jan: hold the price** (min stay in row 3); **26-31 Jan: -15% recognised**; **1-17 Feb -10% -> -2%** (£2,291 -> about £2,495); **18-20 Feb -10% -> +5%** (£463 -> **about £540**); **21-25 and 28 Feb -10% -> -5%**; **26-27 Feb -10% -> 0%** (137 / 140 -> about 152 / 156). **February and March min 4 -> 3** (P04 rule). | PriceLabs 3562176 > DSO / min stay | comp-east: **4-14 Jan all-in -12% to -17% vs comp median, at or below market P25; 26-31 Jan at or above the median; Feb -8.5% to -13%; `recommend` 30 / 60 d raise +5%**; market: **Barking 18-20 Feb +24.8 / +24.4 / +22.8, 26-27 Feb +7.0 / +4.7 vs STLY; missed compression 26 / 27 Feb £18.3 / £15.3**; pricelabs M5: 27 open nights at min 4+ (conflict 4) | £217 x 0.433 + £357 x 0.217 = **£171 upper bound, Booking.com only** until row 2 | Corentin | 2026-12-31 |
| 11 | P20 | **a-p20-dec-0212 + a-reyhan-3012 (P20) + a-reyhan-2812 (16 Jan) + a-reyhan-2011 + a-reyhan-1912 (P20): DSO 3-5 Jan -15% -> 0% and min 3 -> 2** (205 / 197 / 192 -> **about 241 / 232 / 226**); **6-7 Jan -10% -> -5%** (+£23); **16 Jan +50% -> 0%, min 1 kept** (£300 -> **about £200**); **22-23 Jan -10% -> -8%** (+£11); **24-27 Jan -10% -> -4%** (+£57); **7-17 Feb -8% -> -2%** (+£167); 28-31 Jan hold; 20-21 Feb min 2 recognised. | PriceLabs 3547481 > DSO / min stay | comp-east: **3-6 Jan card P9 vs £260 (n 11); 22-25 Jan P20; 25-28 Jan P10; 16 Jan room = market P80; 15-19 Feb P45**; comp-west: 3-6 Jan **P0 / -28.2%**, 15.6% under the line; 24-27 Jan P20 / -13.2%; market: **16 Jan £31 over the CW P75, no longer compressed**; CW 3-5 Jan +9.4 / +4.4 / +6.3 (conflict 5) | (3-7 Jan £128 + 22-27 Jan £68) x 0.765 x 0.567 + 7-17 Feb £167 x 0.900 x 0.500 = **£160** (upper bound); 16 Jan is a -£100 list cut to make the orphan sellable (not quantified) | Corentin | 2026-12-31 |
| 12 | P05 | **a-reyhan-3012 (P05 February) + a-reyhan-2812 (P05 11-25 Feb): DSO 11-12 Feb -8% -> 0%** (+£66); **16-25 Feb -8% -> -1%** (£3,748 -> about £4,033). Min 3 kept. (13-15 Feb in row 14.) | PriceLabs 3166592 > DSO | market: **SJW 11-12 Feb +15.8 / +18.0 vs STLY**, 20-25 Feb +3.4 to +7.4; comp-central: half term 15-18 / 15-19 Feb **P20 / -23%**, `recommend` raise (conflict 2) | £351 x 0.900 x 0.383 = **£121** (upper bound) | Corentin | 2026-12-31 |
| 13 | EW13 | **a-reyhan-2812 (EW13 Feb) + a-reyhan-2112 (EW13 Feb) + a-eaglewharf-0212: DSO 8-22 Feb -5% -> 0%** (£3,036 -> **about £3,196**); **23-28 Feb hold -5%; March -2% recognised.** | PriceLabs 3593000 > DSO 8-28 Feb | comp-central: **8-11 Feb kept P22 / -28%, 12-16 Feb P12 / -30%, half term P18 / -30%; wider P43-P48; 1-bed +10% to +25%**; market N1 February -13.7 vs STLY (why not more; conflict 7) | £160 x 0.720 x 0.661 = **£76** (loose upper bound: the share is the long stay) | Corentin | 2026-12-31 |
| 14 | P05 | **t-p05-valentine-2211 (day 39) + a-reyhan-3012 (P05 Feb): DSO 13-14 Feb -8% -> +10%** (395 / 371 -> **about 472 / 444**); **15 Feb -8% -> +3%** (370 -> about 414). Min 3 kept. | PriceLabs 3166592 > DSO 13-15 Feb | market: **SJW 13 / 14 Feb +15.8 / +7.9 vs STLY; England v France 14 Feb (verified); P05 £63-£74 under P50; missed compression 14 Feb £12.5 (was £3.4 before the -8% save)**; comp-central: Valentine 12-16 Feb kept P0 / -33% (n 2), wider P17 / -9% | £194 x 0.900 x 0.383 = **£67** (upper bound) | Corentin | 2026-12-31 |
| 15 | P12 | **a-p12-hold (only if row 4 = continuing).** **6-9 Jan -10% -> 0%** (£770 -> about £856); **10-14 Jan -10% -> -5%** (£948 -> about £1,001); **15-19 Jan and 20-28 Feb: hold -5%**; re-read the cards after the 07:26:55Z push first. | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: **6-9 Jan card £198 = P0 vs £253.50 (n 4); 10-13 Jan P33 vs £217.50 (n 6); `recommend` raise +10%** (conflict 9) | Not quantified (conditional; if continuing, (£86 + £53) x 0.765 x 0.533 = £57 upper bound) | Corentin | 2026-12-31 |
| 16 | P13 | **a-reyhan-1612 (P13) + a-reyhan-3012 (P13) + a-reyhan-2012 (P13), twins distinct.** **3-14 Jan: 3064856 -10% -> -8%, 3090701 hold -10%, min 3 -> 2.** **15-23 Jan: 3064856 -10% -> 0%, 3090701 -10% -> -1%.** **24-31 Jan: 3064856 -10% -> -8%, 3090701 -10% -> -9%.** **1-12 Feb: -8% -> -5% on both** (pre-save). **13 and 16-28 Feb: hold -8% (recognised).** Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | market: **SB January +8.7 vs STLY; +3.3 to +16.8 on 14-31 Jan; 1-6 Feb +14.4 to +18.6**; comp-west: **3-6 Jan P33 / -13.6%; 15-18 Jan £167 = P50 / -10.4% (n 4, one comp at -52%); 21-24 Jan P0 / -23.8% (n 6, same-id flat); February P50-P62**; fix-listing on every stay (conflict 6) | (3-14 Jan £35 + 15-23 Jan £153 + 24-27 Jan £14) x 0.765 x 0.133 + (28-31 Jan £15 + 1-12 Feb £69) x 0.900 x 0.067 = **£26** (upper bound; one flat, sized on 3064856) | Corentin | 2026-12-31 |
| 17 | P13 | **t-p13-parent-2712 (high): untick "copy to children" for DSOs on 3090701 and give it its own rows** (otherwise every parent save re-copies them, as at 22:05:37Z / 22:05:46Z), then set the row 16 values with 3090701 one point lower than 3064856 on 15-31 Jan and 28 Feb. | PriceLabs 3090701 > Date-specific overrides / parent link | pricelabs H3 / comp-west: **16 of 57 open nights identical (14-28 Jan, 28 Feb; 15-24 Jan £1,535 each); 3090701 rows carry the parent's 29 Dec 22:05:37Z / 22:05:45-46Z times**; channel: **identical Airbnb cards 25-28 Jan, £498.84 each**; comp-west: identical cards on five stays; policy `twin_listings` | Not quantified (policy risk: Airbnb may block duplicates; visible on the cards) | Corentin / Reyhan | 2026-12-30 |
| 18 | P13 | **t-p13-monthly25-0512 (high, tenth day on 3090701): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25%. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §8: 3-31 Jan **3064856 -£203.35, 3090701 -£217.20 vs 20%**; 4 Jan-1 Feb -£205.35 / -£217.85 | **About -£203 to -£218 per 28-night stay (one flat; none on the books)** | Corentin | 2026-12-30 |
| 19 | P11 P14 | **a-discount-cut (P11) + a-reyhan-2312 (P11, P14): DSO 3-7 Jan -10% -> -5%** (+£40); **8-9 Jan -10% -> -5%** (+£17); **10-14 Jan -10% -> -5%** (+£38). **February: hold.** Gated by row 33. **P14 minimum 565 -> 536 (25 Dec): confirm or revert** (special setup: numbers only); login question (25 Dec: two different IP addresses on one login). | PriceLabs 3064196 (+Vrbo copy) > DSO; PriceLabs 3267077 > Min price; PriceLabs account users | comp-central: **`recommend` fix-listing on every January stay (next 30 23% vs 31%); kept P14-P50 / -8% to -12%; `reason` OBA -20% on DSO -10%**; market: **Masters 10-17 Jan, 12 Jan £16.9 under F** (conflict 8); P14 Smoobu £536 on 60 of 60 | £95 x 0.756 x 0.233 = **£17** (upper bound) | Corentin | 2026-12-31 |
| 20 | P13 | **t-feb-compression-2312 (eighth day), re-scoped: P13 14-15 Feb +5% on both twins** (3064856 176 / 176 -> about 201 / 201; 3090701 174 / 173 -> about 199 / 197). **Withdrawn: P13 20 Feb +3%** (SB 20 Feb -2.8 vs STLY, not compressed). P05 13-15 Feb is row 14; P04 18-20 / 26-27 Feb is row 10. | PriceLabs 3064856 / 3090701 > DSO | market §3-§4: **SB 14 / 15 Feb +4.4 / +4.0 vs STLY (England v France, verified; half-term Monday)**; comp-west: half term at +5% P62 / +4-5% | £50 x 0.900 x 0.067 = **£3** (upper bound) | Corentin | 2026-12-31 |
| 21 | P20 P11 P05 P12 | **t-gapfill-2012 + a-reyhan-2112 (P11).** Min stay 1 on the last open night of a run before a check-in (price unchanged): **P11 14 Jan min 1 (new); P11 30 Jan min 2 / 31 Jan min 1 (ninth day); P20 7 Jan, 30 Jan and 21 Feb min 1; P05 11 Jan, 28 Jan and 5 Feb min 1; P05 27 Jan min 3 -> 2; P12 19 Jan min 1 (only if continuing).** P20 20 Feb is fixed (min 2 saved 29 Dec). Not on P04 (policy; 13-14 and 20 Jan), P06 (numbers only; 12 Jan, 29-30 Jan) or P14. **P05 24-28 Apr: do not discount; only 24-29 Apr can sell** (row 25). Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy unsellable-arrival table; pricelabs M5 | Not quantified (at most the list of each night: P11 14 / 30 / 31 Jan £538; P20 7 / 30 Jan, 21 Feb £710; P05 11 / 27 / 28 Jan, 5 Feb £1,414) | Corentin | 2026-12-31 |
| 22 | Portfolio P12 | **t-pl-push-1811 (high, day 43).** (a) **Re-read Smoobu 2699998 for 14-19 Jan and 20-27 Feb** after the 30 Dec 07:26:55Z push: PriceLabs was £398 above Smoobu on those 14 nights at the snapshot (14 Jan £199 vs £179; 20 Feb £261 vs £225). (b) **Ask PriceLabs support** whether a booking triggers a refresh without a push (P12 29 Dec 22:04:36Z), each listing's scheduled refresh time, and whether Sync Now / Refresh All are logged. (c) State the rule: fixed time, within 24 h, or once per calendar day. **P14 is not stale** (06:58:55Z, 23h58m02s). | Smoobu > Rates > 2699998; PriceLabs > Sync status; PriceLabs support; `policy.json` | pricelabs H1, M1, morning wave; comp-east (P12 push 07:26:55Z); kpi_pack does not check P12 | Not quantified (lag on 14 nights, £398 list) | Corentin | 2026-12-30 |
| 23 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan (in residence); EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; carried) | Corentin | 2026-12-31 |
| 24 | EW13 EW19 | **a-eaglewharf-0212 (day 29), rest of the setup.** **EW19 30 Dec (tonight): hold £339 min 1.** EW13 3 Jan: confirm the Smoobu block is intended (no price ask). EW19 21 Feb-31 Mar -5% and EW13 March -2%: recognised. Minimum price 150 -> 165 on both; end the 20% offer on short stays (your call); map 3593000 / 3593001 as P21 / P22. | Smoobu > Calendar > 3593000; PriceLabs 3593000 / 3593001 > Min price; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts; `id_map.json` | occupancy: EW19 30 Dec unsold at 06:57Z; channel §7: **Airbnb £271.20 on £339 (0.800 at lead 0)**; comp-central: kept P100 / +2% (n 1), wider P100 / +29% (n 5), hold; market N1 tonight 79.4% (-5.8) | Not quantified (setup; EW19 30 Dec at most £271.20 room if it sells tonight) | Corentin | 2026-12-30 |
| 25 | P05 | **t-p05-apr-cust-3012 (new, high): read why 24-25 Apr sell at 910 / 844 against an uncustomized 1,343 / 1,202** (`get_listing_prices` with `reason` on 3166592 for 24-25 Apr; check DSO, max price and far-out rules). **Do not discount; only 24-29 Apr can sell.** If a rule is capping the Marathon nights, remove it (your call). | PriceLabs 3166592 > Calendar / Customizations | market §3-§4: **TCS London Marathon Double 24-25 Apr ("100,000 People", verified); SJW 4-BR 18-24 Apr +16.4 vs STLY; a customization takes about £430 / £360 off**; min 5 / 7 | Not quantified (the gap is £789 list on two nights; cause unknown) | Corentin | 2026-12-31 |
| 26 | Portfolio | **t-rateleak-vat-3012 (new, medium; code task, not made):** in `rm/audit.py` `rate_leak`, gross up Booking.com `booked_adr` by 1.2 (or compare ex-VAT with ex-VAT) so the kpi_pack paid-vs-price lines stop overstating Booking.com leaks. Until then read P04 / P06 / P11 lines as overstated. | `seeker-estates/revenue/rm/audit.py` | channel §1-§2: **PriceLabs `rental_revenue` = room / 1.2 on all three new stays; `booked_adr` 0.8333 on all 9 Booking.com stays, 1.000 on all 10 Airbnb; P04 -19.6% is about -14.9%, P11 -23.2% about -7.8% with VAT** | Not quantified (reporting accuracy) | Corentin | 2027-01-06 |
| 27 | P04 | **a-p04-monthly + t-bcom-minstay-1811.** The P04 21-26 Jan stay (5 n) was priced on the Monthly plan again: ask Booking.com why the Monthly plan's 28-night minimum does not bind; confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat. **No Booking.com discount proposed for change.** | Booking.com extranet > Rates & availability > Barking Monthly rate > restrictions; Booking.com support | channel §1: **paid £443.81 = 0.616 of Standard, within 0.13% of the Monthly-plan stack 0.6156; -£276.19 vs Standard, about £144 from the Monthly -20%; fourth sign** | **About £144 on this stay** (the Monthly -20% part; size only) | Corentin | 2026-12-31 |
| 28 | P12 P11 P04 P20 P06 SEG | **a-p11-bcom-stack + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the price breakdowns of **P12 20 Jan-20 Feb (0.416 of Standard; £569 not matched)**, **P11 15-18 Jan (0.655)** and P04 21-26 Jan; carried: P20 22-28 Feb (0.754 of Smoobu), SEG 29 Dec-2 Jan (0.713), P06 13-21 Jan, P11 1-7 Feb; the cancelled SEG 3-24 Jan and P12 20-28 Dec records (fee or payout). **Ask whether the Camden January Visibility Booster is on** (15-18 Jan charged 15.0%, policy records 18%). **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Promotions; Rate plans | channel §1, §11: **new stays net £40.79 (P12) / £60.45 (P04) / £64.24 (P11) per £100 Smoobu vs £64.64 on Airbnb at the same lead**; commission 15.0% of room + cleaning on all three; WAF 07:03:44Z | Not quantified (size only, policy); P12 £569 unmatched | Corentin | 2026-12-31 |
| 29 | SEG P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 3-6 Jan £299 / £291 / £279 / £280** (yesterday's £311 / £304 / £291 / £294 are stale); P06 13-20 Jan. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §4: 0 of 5 evidenced (WAF 07:03:44Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-31 |
| 30 | SEG | **t-seg-bcom-1112 + t-seg-fee-1312 (day 18).** Read Room 1770470801 rate-plan restrictions (min stay, min stay from arrival, max stay, min advance, CTA / CTD). Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | channel §12: SEG Airbnb still £165 (+£15) | £15 per Airbnb stay (fee); restrictions not quantified | Corentin | 2026-12-31 |
| 31 | P20 | **t-p20-guests-1911 (confirm or revert, day 42).** Capacity 6 on Airbnb vs policy max 4. | Airbnb 1791529331262420081 > Guests | comp-west / comp-east: Airbnb capacity 6 | Not quantified | Corentin | 2026-12-31 |
| 32 | P11 P20 P13 P04 P12 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec; P20 base 330 vs policy 350; P13 base 270 (rec 254 / 258) not in policy; the twins are £25-£26 apart on 3-13 Jan and identical from 14 Jan. | `policy.json` | pricelabs H3; comp-west | Not quantified (record) | Corentin | 2026-12-31 |
| 33 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 19. | `policy.json` | 15-18 Jan and 1-7 Feb bookings; 23 open nights in the next 30 | Not quantified (decision) | Corentin | 2026-12-31 |
| 34 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule. Live after the 29 Dec saves: **3-5 Jan min 3 (row 11 asks 2)**; 6-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; 1-17 Feb min 4; 18-19 Feb min 3; 20-21 Feb min 2; 22-28 Feb min 4. **5-7 Jan, 7-10, 12-15 and 15-18 Feb are not purchasable** while the comps sell them. | `policy.json`; PriceLabs 3547481 | comp-east / comp-west: stays not returned; pricelabs M5: P20 11 open nights at min 4+ inside two months | Not quantified | Corentin | 2026-12-31 |
| 35 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (twentieth day); the rec 254 / 258 is not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 21-24 Jan P0 at 270 with DSOs; +26.8% vs P50 £213 | Not quantified | Corentin | 2026-12-31 |
| 36 | P06 P13 P20 | **t-p06-review-2711 / t-p13-review-2311 / a-p20-conversion.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)** and **3090701 4.46 (13)**; read P20's sixth review (5.0 from 6); send review requests after the December stays. | Airbnb > Reviews | comp-central / comp-west / comp-east: comp medians 4.675 / 4.75 / 4.705 (no rating of ours changed) | Not quantified | Corentin | 2026-12-31 |
| 37 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); P20 17-22 Jan (0.850) and P05 18-24 Apr (0.765 = 0.90 x 0.85) show the same 15% layer; Flexible-test comparison overdue. | Airbnb > Reservations | channel §5 (carried) | **£318.33** identified (inside row 7) | Corentin | 2026-12-31 |
| 38 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? P05 18-24 Apr paid 0.765 = 0.90 x 0.85. If the long stay stays, it stacks with any early bird. | Airbnb P05 > Discounts; Smoobu > Channel Manager > Airbnb > 3166592 | channel (carried) | inside row 7 | Corentin | 2026-12-31 |
| 39 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 7, confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 34 of 34 cards fit 0.765 / 0.900 + £150 | About £87 per 5-night stay (carried) | Corentin | 2026-12-31 |
| 40 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy); last-minute 15%: keep and record, or 0%. Apply the answer to whichever P04 Airbnb listing is live after row 2. | Airbnb > P04 listing > Discounts | channel (carried) | **£244.33 realised** (carried) | Corentin | 2026-12-31 |
| 41 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, 308 days): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M1, M6 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-31 |
| 42 | Portfolio | **t-comps.** No replacement today (all stored comp pages HTTP 200). P09 49956451 / 52679401 / 1501211872839579235 and P15 1528442618668335413 unpriced. P04 comp 1561622457725657732 differentiators not read. Our own P04 1657 is gone (row 2). Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-central; comp-east; comp-west; kpi_pack RGI null | Not quantified | Corentin / comp agents | 2026-12-31 |
| 43 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-31 |
| 44 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried | **£260.30 at stake (not verified)** | Corentin | 2026-12-31 |
| 45 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-31 |
| 46 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-reyhan-1312 (P05 base 580, now equal to the PriceLabs rec; P04 200 vs 220; P20 330 vs 350), t-p20-delivery, a-amenities, a-tidy (P06 min 185 vs info pack 200, new; block authors; far-edge min-stay changes; SEG / EW not in `id_map`; pagination fault day 34), a-titles, t-p05-0609, t-p13-commission, t-unmapped:** carried questions (see JSON for today's status). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried; occupancy; pricelabs M6, M7 | Not quantified | Corentin | 2026-12-31 |

## Top 5 for today
1. **Barking: block 2-4 Jan, 14-20 Jan and 21-26 Jan on the unsynced 1455 now** (day 61). It sells the in-house guest's last nights (2-3 Jan, 3 days away), the 15-18 Jan Airbnb stay and the Booking.com 21-26 Jan stay sold yesterday. Then **find out why the synced 1657 is gone (HTTP 410, day 3) and that its stays are intact; relist it if that was a mistake, then unlist 1455 or map it to 3562176.**
2. **Reyhan's 29 Dec saves (a-reyhan-3012): confirm or revert, line by line.** 31 deeper cuts in six minutes (-£2,817 on the 60-night files) against every open proposal. Answer today the two that break standing decisions: **P06 minimum 200 -> 185** and **P04 18-20 Jan min 2** (revert = min 3). Recognised: EW13 March, EW19 21 Feb-31 Mar, P20 20-21 Feb min 2, P04 26-31 Jan, P13 13 / 16-28 Feb.
3. **P12: decide with the new date.** A confirmed Booking.com stay commits the flat to 20 Feb: hand back after 20 Feb or continue, and record it. Read that stay's extranet breakdown (£98.42 a night, 0.416 of Standard, £569 beyond every documented promotion). Also decide P06's reopening (day 22) and its floor.
4. **Undo the cuts the comps reject, largest first:** P05 4-11 Jan and 25-28 Jan / 2-3 Feb 0%, 21-24 Jan -8%, February 0% / +10% / +3% / -1% (+£1,612 list, EV £567); Scott Ellis January / February / March back to 0% (offer kept, nothing added); P04 4-14 Jan 0% and February -2% / +5% / 0% with min 3; P20 3-5 Jan 0% min 2, 16 Jan 0% min 1, 24-27 Jan -4%, February -2%; P13 15-23 Jan 0% / -1%.
5. **Engine and Airbnb layers:** ask PriceLabs why the OBA holds at -20% on SEG, P11, P04 and P13 (OBA Market Driven on P05, P20, P04); read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns, then the Smoobu rules (day 62, £7,786.48 confirmed); set both P13 Monthly to 20% (tenth day) and untick "copy to children" on 3090701.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (channel §5, §9; comp-west 34 of 34 card fits): **0.765** with every night inside 28 days; **0.855** on a stay straddling the 28-day line (P06 27-30 Jan); **0.900** at lead 29+; **0.800 at lead 0** (EW19 tonight: no hidden 0.9); 0.765 paid on P05 18-24 Apr; 0.850 paid on P20 17-22 Jan; **0.720** Scott Ellis; **0.680** paid on the EW long stays; **0.750** on P13 28-night stays (Monthly 25%); **0.800 exactly on the SEG 28-night card** (policy 20%, no leak).
  - **Owner net per £100 Smoobu** (channel §11): Airbnb model £84.50; observed £76.05 / £64.64 / £60.84 at 0.900 / 0.765 / 0.720; EW long stays £57.46; Booking.com model £97.75, **paid on the three new stays £64.24 (P11) / £60.45 (P04) / £40.79 (P12)**; carried P20 22-28 Feb £64.13, SEG £60.63, P06 £52.64, P11 £71.72; Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, weekly stays at exactly 0.85 and monthly at 0.80, by 2026-12-31** (rows 7, 18, 23, 37-39).
- **Engine-side and manual discounts (your direction).**
  - **Manual:** Reyhan's 31 saves of 29 Dec took about **£2,817** off the saved ranges in one evening (P05 -£803, SEG -£544, P13 -£530 / -£466, P06 -£162, P04 -£136, EW19 -£99, P20 -£77). **Engine:** OBA -20% on SEG, P11, P04 (to 13 Jan) and P13; Booking Recency -5% on P13; OBA "Aggressive" on P05, P20 and P04; OBA -15% on P06.
  - **Live PriceLabs cuts after the saves:** -20% P05 4-7 and 21-28 Jan; -15% P04 4-31 Jan, P20 3-5 Jan; -12% P05 2-3 Feb; -10% P13 3-31 Jan (both twins), P04 1-28 Feb, P20 6-7 and 17-27 Jan, P12 2-9 / 10-14 Jan, P11 3-14 Jan, P05 8-11 and 12-20 Jan; -8% SEG 2-30 Jan, P13 1-28 Feb, P20 15 Jan and 1-17 Feb, P05 11-25 Feb, P06 4-10 Jan; -6% SEG 31 Jan-28 Feb; -5% EW13 8-28 Feb, EW19 21 Feb-31 Mar, P12 15 Jan-28 Feb, P06 11-12 / 21-30 Jan, P04 18-20 Jan; -2% P11 15 Jan-28 Feb, P20 22-28 Feb, P04 / SEG / EW13 March.
  - **KPI:** open-night price lost with no recorded reason. **Target:** only your recorded overrides, Market Driven bands and recency off, by 2026-12-31; **a rule for who may save PriceLabs discounts and when** (rows 3, 8-16, 19).
- **Distribution (the biggest risk in the book).**
  - **P04 has no synced Airbnb listing for a third day,** and 1455 now sells three booked stays (rows 1-2). The share of P04's room revenue on Airbnb fell to 77.6% (from 84.1%) as Booking.com took the 21-26 Jan stay.
  - P12: committed to 20 Feb by a Booking.com stay; decide what happens after (row 4). P06: 19 reopened nights unconfirmed, now under a £185 floor (row 5).
  - **Unsellable arrivals** (row 21): P11 14 Jan (new), 30-31 Jan; P20 7 / 30 Jan, 21 Feb; P05 11 Jan, 27-28 Jan, 5 Feb; P12 19 Jan (continuing); policy / numbers only: P04 13-14 and 20 Jan, P06 12 Jan and 29-30 Jan. **Target: 0 outside policy by 2026-12-31.**
- **Mid-term (28+ nights) pipeline.**
  - **The month-long stays booked this week came at the bottom of every channel's ladder:** P12 31 n at £98.42 a night (0.416 of Standard) on Booking.com; EW13 / EW19 at 0.68 on Airbnb. **Scott Ellis 2-28 Jan (27 n) is still entirely open**; its 28-night Airbnb card is exactly policy (0.800).
  - The same holes exist on **P04 4-14 Jan, P11 3-14 / 18-28 Jan (23 open n), P13 3-28 Jan (26 open n), P05 4-11 / 21-28 Jan**, and **P06 4-12 / 21-30 Jan if confirmed (19 n)**.
  - **Play:** stop the hidden Airbnb layers (row 7), set both P13 Monthly to 20% (row 18), get Booking.com to enforce the Monthly plan's 28-night minimum (row 27) and read the P12 stack (row 28), so a 28+ night stay pays about 0.80 of the nightly price on every channel. Add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on SEG, P13 or P04 at 0.80 or better by 2027-01-15. 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.** Took **3 bookings / 39 n on 29 Dec alone** (£3,865.26 room, £99.11 a night), against no Airbnb booking in the mapped flats since 28 Dec (channel §13). It netted less than Airbnb on all three (row 28). Policy keeps the promotions; **the play is the extranet breakdown and the Monthly-plan minimum (rows 27-28)**. Cancellations 37 / 20 / 17 since 24 Oct (carried; recount NOT CHECKED), plus the unmapped SEG 21-night cancellation. **Target:** cancellations under 20% by 2026-12-31; every Booking.com stay matched to its documented promotions.
- **Airbnb monitoring** (made in the last 14 days vs the 14 before; channel §13): **mapped 5 / 26 n / £314.50 per n vs 6 / 44 / £190.41** (no new Airbnb booking; the per-night rise is the two April P05 stays). **Excluding P05: £136.28 vs £165.78 per night (-17.8%).** All flats incl. EW: £169.32 vs £180.39 (-6.1%). No drop of more than half in bookings (5 vs 6). 1455's bookings are not in Smoobu (NOT CHECKED).
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median. **Today:** SEG 2-5 Jan kept P50 / -9%; every other SEG stay kept P0 (-13% to -42%); EW13 February kept P12-P22, wider P38-P48; EW19 22-28 Feb wider P48-P55; EW19 30 Dec wider P100 / +29% (n 5); EW monthly sold at 0.68.
  - **Target:** -10% or better by 2026-12-31 (rows 6, 13, 24). Then 3 reviews each by 2027-01-31: **the SEG New Year stay (checks out 2 Jan) and the EW long stays (EW19 from 31 Dec, EW13 from 4 Jan) are the first review chances.**
- **Review score** (Airbnb, ours vs comp median; no rating of ours changed today):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.80 (25) |
  | P13 3090701 / 3064856 | 4.46 (13) / 4.21 (14) | 4.75 (17) |
  | P06 | 4.36 (14) | 4.675 (36.5) |
  | P04 unsynced 1455 (synced 1657 gone) | 4.69 (26) | 4.83 (30) |
  | **P05** | **4.74 (43)** | 4.50 (17) |
  | **P20** | **5.0 (6)** | 4.705 (20) |
  | Scott Ellis | 0 reviews | 4.84 (36) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.81 (35.5) |

  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **The -0.15 quality cap binds** on P12 and 3064856; 3090701 -0.116; P06 -0.126; P04 1455 -0.056. **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its reverts stop at 0% (+10% only on Valentine). **P13, P11 and SEG read fix-listing on every January stay: the rating gap and conversion, not price, is what the tool says to fix, and deeper cuts (29 Dec) do not address it.**
  - **Fixes:** read and answer the recent reviews (row 36); if 1657 cannot come back, map 1455 to keep its 26 reviews at 4.69 (rows 1-2); send review requests after the December stays (P13, P04, P06, P05, P11, P20, SEG from 2 Jan, EW13 from 3 Jan, EW19 from 21 Feb).
  - **Target:** P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - SEG January / February, P11 January and P13 every stay are fix-listing in `recommend`; for SEG comp-central's read is visibility (0 reviews, ranking), not price.
  - P13: twins identical on 16 nights and on five Airbnb stays (row 17); min 3 now shuts out 2-night stays like 5-7 Jan (row 16). No lift / view amenity is listed (a-amenities).
  - P20: capacity 6 vs policy 4 (row 31); P20 / P04 February stays not offered at min 4 (rows 10, 34); P20 5-7 Jan not offered at min 3 (row 11).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60.** Min 4+ on open nights inside 2 months (pricelabs M5): **P04 27 (row 10)**, P14 26 (special setup), SEG 12, P20 11, P05 2, EW19 2; **P13 now 0** (was 11 each; the save set February weekends to min 3).
  - **P05's April lesson (market):** at min 5 / 7 the only sellable stay around the London Marathon is 24-29 Apr, and a customization is capping those nights (row 25). Hold the price.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). **Target:** 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £40.79-£64.24 on the latest Booking.com stays and £64.64 on the latest Airbnb cards.
- **Event compression** (market §3-§4).
  - **Missed compression** (verified event + compressed night + our price at or below its fortnight): **£83.4 over 12 unit-nights** (29 Dec £64.5 / 10); **£65.0 over 8 market-backed** (excluding nights below STLY). Largest: **P04 26 Feb £18.3 and 27 Feb £15.3 (ExCeL motor shows; row 10 takes both to 0%)**, **P11 12 Jan £16.9 (Masters; row 19 restores -5%)**, **P05 14 Feb £12.5 (was £3.4 before the -8% save; row 14)**, P11 3 Jan £7.7 (below STLY), EW13 14 Feb £5.6 (N1 -14.6: no raise), P20 5 / 6 Mar £2.9 / £2.2 (below STLY: no raise), P04 10 Mar £1.1, P04 10 Feb £0.4, P13 / 3090701 14 Feb £0.3 / £0.2 (row 20).
  - **Most of the rise is the 29 Dec saves** (P05 14 Feb, P04 26-27 Feb). **Half term (same test): £51.6 over 7**; market-backed remainder £13.2 over 3 (P13 / 3090701 15 Feb, P05 16 Feb).
  - **Higher-than-default list (market): about £3,310** (P13 £1,365 + SEG £849 + P05 January £550 + P05 February £260 + P20 £105 + P11 £31 + P04 £154), before occupancy and channel factors; **not an expected-revenue figure.** The rows above take more on P05 (£1,612: 5 Jan, 8-11 Jan, 21-24 Jan, 2-3 Feb and 16-25 Feb too), SEG (£1,114 incl. 14-28 Feb), P04 (£574) and P20 (£363), and less on P13 (£336 on 3064856: 3-14 Jan -8%, 24-31 Jan -8%, February -5%) and P11 12-13 Jan (-5%, not 0%), for the reasons in conflicts 1-8.
  - **Next (verified 30 Dec unless stated):** darts final Sun 3 Jan 20:00 (CW 3 Jan +9.4 vs STLY); Arsenal v Ipswich 2 Jan; Masters snooker 10-17 Jan; EAG360 ExCeL 12-14 Jan (listing only; Barking 14 Jan +10.9); Anirudh / aespa O2 15-16 Jan; MegaCon and Arsenal v Newcastle 23 Jan (MegaCon verified 29 Dec); Festival of Genomics 27-28 Jan (no compression); Cisco Live 8-12 Feb; England v France 14 Feb; **half term 15-19 Feb**; Charli XCX O2 19-20 Feb; England v Italy and Arsenal v Fulham 20 Feb (no compression now); ExCeL motoring shows 26-28 Feb; N-Dubz O2 3-5 Mar; EPS ExCeL 3-4 Mar; Sarkodie O2 6 Mar; Tech Show 10-11 Mar; **C2C O2 12-14 Mar, England v Scotland 13 Mar, St Patrick's Festival 14 Mar**; London Book Fair 16-18 Mar; MOVE IT 19-21 Mar; Carabao Cup final 21 Mar; Easter holidays from 26 Mar; **TCS London Marathon Double 24-25 Apr**.
  - **UNVERIFIED (dropped):** Jack Whitehall (newly conflicting dates), BLOK3, Arsenal v Liverpool (6 vs 7 Feb), Lunar New Year programme, UCL knockout dates, UFC Fight Night, the 25-27 Mar O2 acts.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (30 Nov-29 Dec, 14 units) | **33.1%** (139 n; 29 Dec 33.3%, 140 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£240.08** (29 Dec £236.39) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£79.46** (29 Dec £78.80) | £129 | 2026-12-31 |
| Revenue, last 30 | **£33,371.11** (139 n; window roll: 29 Nov out 7 n / £1,115.80, 29 Dec in 6 n / £1,391.69) | - | - |
| Last 365 | **2,331 n / £442,562.11** / 49.1%, ADR £189.86, RevPAR £93.27 (29 Dec 2,329 / £442,105.60 / 49.1% / £189.83 / £93.17) | - | - |
| Booked next 30 (Smoobu, occupancy) | **32.4%** (68/210, £14,385.24) handback-aware (29 Dec 31.1%); continuing **35.0% (84/240, £16,712.33)** | each unit at least market + 10 pts | 2026-12-31 |
| Booked next 60 (Smoobu) | **24.5%** (96/392, £20,049.79; 29 Dec 23.5%); continuing **29.6% (134/452, £24,542.20)** | at least market + 10 pts | 2026-12-31 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£211.55 / £68.50**; next 60 £208.85 / £51.15 | RevPAR up with occupancy held | 2026-12-31 |
| Pickup | **3 Booking.com bookings / 39 n / £3,865.26 since 29 Dec** (handback-aware 2 / 8 / £814.13); no cancellation; 7-day mapped **9 / 76 n / £13,776.82** (handback-aware 8 / 45 / £10,725.69) | at least 10 bookings a week, net positive | 2026-12-31 |
| P04 forward | **43.3% (13/30), Soft** vs market 17%; no synced Airbnb listing (day 3) | 60%+ | 2026-12-31 |
| P05 forward | **46.7% (14/30), Soft** vs 33% | 65%+ | 2026-12-31 |
| P11 forward | **23.3% (7/30), Soft** vs 31%; pace 30 **-53.8%** (STLY incomplete) | at least market + 10 pts | 2026-12-31 |
| P13 forward | **13.3% (4/30), Soft** vs 26%; pace **-31.2%**; SB January +8.7 vs STLY | 3-28 Jan at least market + 10 pts | 2026-12-31 |
| P20 forward | **56.7% (17/30), Soft** (was on the line) vs 25%; next 60 50.0% | 60%+ at ADR not below P25 | 2026-12-31 |
| P06 (reopened) | **13/30 = 43.3%** vs 34%; 19 open nights £4,236; **min 185**; 5 nights under £200; unconfirmed (day 22) | decision recorded | 2026-12-30 |
| Scott Ellis forward (unmapped) | **10.0% (3/30, £1,204.31)** vs NW8 29%; no sale into 2-28 Jan | 3-9 Jan sold without a further cut; fee / payout read | 2026-12-31 |
| Eagle Wharf forward (unmapped) | **EW13 100% (29/29); EW19 96.7% (29/30)** (both on long stays at 0.68) | EW19 30 Dec sold or lapsed with the gap rule applied | 2026-12-30 |
| Lapsed unsold | 29 Dec: mapped P14 £536. Tonight open: P14 £536 (min 3), EW19 £339 (min 1) | 0 avoidable | 2026-12-31 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -1.6% (30 d), -2.3% (90 d)**; committed to 20 Feb | decision recorded | 2026-12-30 |
| 18 Oct raised flats, net since rise | **+145 n / +£31,756.69 continuing; +104 / +£26,663.46 handback-aware**; like-for-like +62 / +£17,676.91 and +103 / +£22,770.14; **P04 +68 / +£8,169.09**; P13 +31 / +£4,992.51; unraised +81 / +£14,615.47 | positive without P05 and reopened P06 | 2026-12-31 |
| Booking.com since 24 Oct | **37 / 20 / 17** (carried; recount NOT CHECKED) | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com paid vs Smoobu (new stays) | **P12 0.480 (£40.79 net per £100); P04 0.711 (£60.45); P11 0.756 (£64.24)**; commission 15.0% of room + cleaning on all three; carried P20 0.754, SEG 0.713, P06 0.642, P11 1-7 Feb 0.844 | size recorded per promotion; P12 £569 explained | 2026-12-31 |
| Booking.com markup applied | **NOT CHECKED (WAF 07:03:44Z); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-31 |
| Airbnb hidden layers | **£7,786.48 confirmed / £10,385.34 incl. estimates, day 62** (unchanged); 15 of 16 post-21 Oct bookings below policy | 1.00x before visible discounts; weekly 0.85; monthly 0.80 | 2026-12-31 |
| P13 Monthly discount | **25% on both listings** (tenth day on 3090701) | 20% (policy) | 2026-12-30 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-31 |
| Manual saves since 29 Dec 00:00Z | **31 (Reyhan, 29 Dec 22:05:25-22:11:34Z; one IP address on one login), all deeper; -£2,817** | each confirmed or reverted | 2026-12-30 |
| Engine layers | **OBA -20% on SEG / P11 / P04 (to 13 Jan) / P13; P04 0% from 14 Jan; Booking Recency -5% on P13; P05 / P20 / P04 "Aggressive"** | £0 where the flat is ahead of its market (Market Driven, recency off) | 2026-12-31 |
| PriceLabs refresh | **t-pl-push-1811 day 43: P14 not stale (23h58m02s); none over 24 h; job ran 13-14 min earlier; P12 refreshed 22:04:36Z without a push** | rule decided; trigger explained; 3 clean mornings | 2026-12-31 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights over £2 except P12: 14 nights, £398 at the snapshot** (pushed 07:26:55Z; after NOT CHECKED); 3090701 / SEG / EW / P03 unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 16 nights (14-28 Jan, 28 Feb); identical Airbnb cards 25-28 Jan (£498.84) and on five stays** | always different (policy) | 2026-12-30 |
| Unsellable nights (next 60) | **0 orphans; 12 unsellable arrivals outside policy / numbers-only nights** (P11 14, 30, 31 Jan; P20 7 / 30 Jan, 21 Feb; P05 11 / 27 / 28 Jan, 5 Feb; P12 19 Jan continuing) (+ P04 13-14 and 20 Jan policy; P06 12 and 29-30 Jan numbers only) | 0 outside policy | 2026-12-31 |
| Barking listing risk | **Synced 1657 gone (HTTP 410, day 3); unsynced 1455 sells booked 2-3 Jan (in-house), 15-17 Jan and 21-25 Jan (day 61)** | one synced P04 Airbnb listing; 0 booked nights on sale | 2026-12-30 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-31 |
| Eagle Wharf / SEG card vs like-for-like | **SEG kept P0 on every stay but 2-5 Jan (P50 / -9%); 3-24 Jan £233.00 below the cancelled stay; EW13 February kept P12-P22, wider P38-P48; EW monthly 0.68** | -10% or better; no card under the floor | 2026-12-31 |
| Missed compression | **£83.4 / 12 unit-nights** (£65.0 / 8 market-backed); half term £51.6 / 7 (£13.2 / 3 market-backed) | under 5 nights and under £30 | 2026-12-31 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-31; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.83; P20 5.0 (6); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **P04 Airbnb:** why 1657859794156786222 returns HTTP 410 (unlisted, snoozed, suspended or removed, and by whom), and whether the 27 Dec-4 Jan (in residence) and 15-18 Jan reservations are intact on Airbnb: NOT CHECKED. 1455's checkout step was not run, so its bookability is NOT VERIFIED; why it is not returned for 30 Dec-1 Jan, its fees, discounts and own bookings (not in Smoobu): NOT CHECKED. Whether 1657 is still linked in PriceLabs / Smoobu: NOT CHECKED. Source: Airbnb hosting dashboard > Listings and Reservations; 1455 calendar; Smoobu > Channel Manager (rows 1-2).
2. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 07:03:44Z; not retried, not bypassed). Unverified: Standard vs Smoobu (+15%), plan minimums (the P04 Monthly plan again), rate-plan restrictions (Room 1770470801), **which plans stacked on P12 20 Jan-20 Feb (£569 unmatched), P11 15-18 Jan and P04 21-26 Jan**, whether the Camden January Visibility Booster is on, whether Booking.com shows P04 18-20 Jan at min 2, and the SEG 3-24 Jan cancellation fee or payout. Source: Booking.com extranet (rows 6, 27-30).
3. **Airbnb breakdowns:** which layers make P05 18-24 Apr exactly 0.765 and P20 17-22 Jan exactly 0.850: NOT CHECKED. Source: Airbnb > Reservations > price details (row 7).
4. **P12 sync after the 07:26:55Z push:** whether Smoobu now holds the higher PriceLabs rates on 14-19 Jan and 20-27 Feb (£398 at the snapshot), and what triggered the 22:04:36Z refresh without a push: NOT CHECKED. The Smoobu rate in force at the 17:29Z booking is good to ±1%. Source: Smoobu rates; PriceLabs support (row 22).
5. **OBA:** why it holds at -20% on SEG, P11, P04 (to 13 Jan) and P13, and why it went to 0% on P04 from 14 Jan; which occupancy it reads. Which engine factor cut P13 about 4.6% overnight (no 29 Dec `reason` read). `reason` reads cover one or a few nights per listing. Source: PriceLabs support; `get_listing_prices` with `reason` (row 8).
6. **Reyhan's March rows** (P04, SEG and EW13 -2%; EW19 -5% to 31 Mar) are outside the 60-night price files and the comp windows: effect NOT CHECKED. **P13's February row before the 22:05:46Z save** was not re-read today (yesterday's report shows -5%). **SEG DSO history** before 27 Dec: only 12 Jan -4% is confirmed. Source: PriceLabs > Date-specific overrides (rows 3, 6, 16).
7. **P05 24-25 Apr customization** (uncustomized 1,343 / 1,202 vs 910 / 844): cause NOT CHECKED. Source: `get_listing_prices` with `reason` on 3166592 (row 25).
8. **Smoobu blocks and touches:** who made the EW13 3 Jan "Blocked channel" record (27 Dec 10:15 (Smoobu)) and why; the content of the P20 19-26 Dec record touch (29 Dec 04:37:05 (Smoobu)): NOT CHECKED. Source: Smoobu > Calendar > record history; you (rows 24, 46).
9. **Other authors not in the data:** who changed 3090701 Monthly 20% -> 25%; whether anyone besides Reyhan uses the PriceLabs login (25 Dec: two different IP addresses on one login; 26, 27 and 29 Dec: one IP address on one login). Source: Airbnb host activity; PriceLabs account users / you (rows 3, 18, 19).
10. **EW long stays and the Airbnb layer:** EW19's -£1,183.20 is an estimate; the 0.765 / 0.855 / 0.900 / 0.800 tiers are inferred from exact fits, not read as settings. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb > Default pricing rules (row 7).
11. **P12:** owner agreement on the handback date now that the flat is committed to 20 Feb; Booking.com and Vrbo status: NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (row 4).
12. **Vrbo** (proxy refused, 403), **Agoda** (not live) and **Direct** (no URL): NOT CHECKED. The Vrbo +8% and Direct -10% figures are unconfirmed defaults; same-date "direct is cheapest" cannot be tested.
13. **Comps:** thin samples: EW19 30 Dec kept n 1, wider n 5; SEG 2-5 Jan kept n 2, 3-24 Jan n 1; P05 Valentine kept n 2; P05 2-6 Feb kept n 2; P13 15-18 Jan n 4 (one comp at a -52% promotion); P20 16 Jan wider sample mostly unrated; P04 18-21 Jan n 5 and 16-20 Feb n 2. P04 is positioned on a room + £142 estimate (1.00x), an upper bound. NL percentiles were re-read today for P05 and SEG only (P06 / P11 / EW13 from 29 Dec). P09 / P15 comps unpriced. Booking.com comps NOT CHECKED.
14. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace is usable only for P11, P12 (continuing) and P13, where STLY is incomplete; no STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.
15. **Events:** search-result summaries from official domains (WebFetch failed on wst.tv); attendance used only where the organiser states it (London Marathon). UNVERIFIED list in Growth plays. Half-term dates verified on the Camden page; other boroughs not re-read today.
16. **Window coverage:** `prices.csv` starts 31 Dec (tonight comes from Smoobu); the 180-night floor / ceiling share is NOT CHECKED (60-night files); after 28 Feb own prices exist only for P20, P04, 3064856 and P05 April (market ^ pulls).
17. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped).
18. **Process note:** every PriceLabs call went one per message today **except one slip by comp-west: two read-only `get_user_logs` calls (listing and group) in one message; both returned 200.** No write, sync or refresh was made. The occupancy analyst and the channel auditor each used one read-only `get_pms_reservations` call (bookings made 29 Dec; no guest data copied).
19. **Data hygiene:** kpi_pack `direct_share`, `channel_mix` and the portfolio `pickup_7d` are null; **kpi_pack `rate_leak_next_30` compares ex-VAT Booking.com revenue with a VAT-inclusive price (row 26)**; `booked_price` moves daily, so paid-vs-price lines drift without a booking; kpi_pack does not check P12 sync (`sync_issues` empty, `bounds` null); the info pack (`build/properties.py`, 3 Nov) is out of date (P06 min 185 vs 200); Smoobu pagination fault day 34; **the Smoobu UTC+1 offset rests on one or two records, and today the PriceLabs feed (17:44 UTC) and Smoobu (17:44) show the same time for the P11 booking, which fits Smoobu = UTC unless PriceLabs copies the string: NOT CHECKED**; the Booking.com 37 / 20 / 17 count is carried, not recounted (a-tidy).

```json
{
 "scoreboard": {
  "note": "Last 30 = 30 Nov-29 Dec (kpi_pack); forward from Smoobu 30 Dec (occupancy); handback-aware unless stated; unmapped SEG / EW excluded",
  "items": [
   {
    "label": "Occupancy, last 30 (30 Nov-29 Dec, 14 units)",
    "value": "33.1% (139 n; 29 Dec 33.3%, 140 n)"
   },
   {
    "label": "ADR, last 30",
    "value": "£240.08 (29 Dec £236.39)"
   },
   {
    "label": "RevPAR, last 30",
    "value": "£79.46 (29 Dec £78.80)"
   },
   {
    "label": "Revenue, last 30",
    "value": "£33,371.11"
   },
   {
    "label": "Last 365",
    "value": "2,331 n / £442,562.11 / 49.1% / ADR £189.86 / RevPAR £93.27"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "32.4% (68/210, £14,385.24); continuing 35.0% (84/240)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "24.5% (96/392, £20,049.79); continuing 29.6% (134/452)"
   },
   {
    "label": "Forward ADR / RevPAR next 30",
    "value": "£211.55 / £68.50"
   },
   {
    "label": "Pickup since 29 Dec",
    "value": "3 Booking.com / 39 n / £3,865.26 (handback-aware 2 / 8 / £814.13)"
   },
   {
    "label": "Pickup 7 days (mapped)",
    "value": "9 / 76 n / £13,776.82 (handback-aware 8 / 45 / £10,725.69)"
   },
   {
    "label": "18 Oct raised flats, net since rise",
    "value": "+145 n / +£31,756.69 continuing; +104 / +£26,663.46 handback-aware"
   },
   {
    "label": "Manual saves since 29 Dec 00:00Z",
    "value": "31, all deeper, -£2,817"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£7,786.48 confirmed / £10,385.34 incl. estimates (day 62)"
   },
   {
    "label": "Barking listing risk",
    "value": "1657 HTTP 410 (day 3); 1455 sells three booked windows (day 61)"
   },
   {
    "label": "Missed compression",
    "value": "£83.4 / 12 unit-nights (£65.0 / 8 market-backed)"
   },
   {
    "label": "RGI",
    "value": "UNKNOWN (no comp occupancy)"
   },
   {
    "label": "Direct share",
    "value": "1.47% (carried)"
   }
  ]
 },
 "actions": [
  {
   "id": "a-agoda-0112",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Carried 30 Dec (row 46): before Agoda goes live, size its commission against the Booking.com net (latest stays £40.79-£64.24 per £100 Smoobu)",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 62 (row 7): ledger unchanged £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy; read the P05 18-24 Apr and P20 17-22 Jan breakdowns first, then the Smoobu Default pricing rules; change nothing until read",
   "gbp": 7786.48
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Carried 30 Dec (row 46): free Airbnb fixes (lift P13 / P04 / P12; view / balcony)",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Row 28: Booking.com 37 / 20 / 17 since 24 Oct carried (recount NOT CHECKED); SEG 3-24 Jan cancellation fee or payout NOT CHECKED (WAF 07:03:44Z); no new cancellation",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Carried 30 Dec (row 46): deadline passed (20 Nov); no decision recorded",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Row 19: no PriceLabs cut removed; nine listings cut deeper on 29 Dec; P11 3-7 / 8-9 / 10-14 Jan -10% -> -5% (+£95 list, EV £17)",
   "gbp": 17
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 29 (rows 13, 24): EW19 30 Dec hold £339 min 1 (unsold at 06:57Z); EW13 3 Jan block confirm; EW13 8-22 Feb -5% -> 0% (+£160 list, EV £76); EW13 March and EW19 21 Feb-31 Mar recognised; floor 150 -> 165; offer; mapping",
   "gbp": 76
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Carried 30 Dec (row 46): extra-guest fee setup unanswered",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Row 10: P04 4-14 Jan -15% -> 0% (+£217); 1-17 Feb -2%; 18-20 Feb +5%; 21-25 / 28 Feb -5%; 26-27 Feb 0%; Feb / Mar min 4 -> 3 (+£574 list, EV £171, Booking.com only); 26-31 Jan -15% recognised",
   "gbp": 171
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Row 27: P04 21-26 Jan (5 n) priced on the Monthly plan again (0.616 of Standard; -£276.19, about £144 from the Monthly -20%): fourth sign the 28-night minimum is not enforced",
   "gbp": 144
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Row 38: visible 12% early booking and 10% long stay on P05: yours or 0%? (P05 18-24 Apr paid 0.765)",
   "gbp": null
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 22 (row 5): reopening unconfirmed; Reyhan saved -8% / -5% and min 200 -> 185 on 29 Dec (5 of 19 open nights now under £200, £30); confirm (state the floor) or revert; numbers only",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 28: read the breakdowns of P12 20 Jan-20 Feb (0.416 of Standard; £569 unmatched), P11 15-18 Jan (0.655) and P04 21-26 Jan; ask whether the Camden January Booster is on (15.0% charged)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 27 (row 4): undecided; a confirmed Booking.com 20 Jan-20 Feb stay commits P12 to 20 Feb; 23 open nights (£4,999 PL / £4,601 Smoobu); decide hand back after 20 Feb or continue and record it",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Row 15 (only if continuing): 6-9 Jan -10% -> 0% (+£86), 10-14 Jan -10% -> -5% (+£53); hold 15-19 Jan and 20-28 Feb; conditional EV £57",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 35: keep base 270 on both twins and record it (twentieth day; rec 254 / 258 not supported)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Row 32: record darts_override_24oct scope, P20 base 330 vs 350, P13 base 270, twins distinct rule",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Row 36: P20 5.0 (6) vs 4.705; read the sixth review; capacity 6 vs policy 4 (row 31)",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 11: P20 3-5 Jan -15% -> 0% min 2; 6-7 Jan -5%; 16 Jan +50% -> 0% min 1; 22-23 Jan -8%; 24-27 Jan -4%; 7-17 Feb -2% (+£363 list, EV £160)",
   "gbp": 160
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Row 46: P05 base 580 now equals the PriceLabs rec (record it); P04 200 vs 220 and P20 330 vs 350 still to confirm",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Row 16: P13 January / February rows deepened again on 29 Dec; twins-distinct reverts (3064856 list +£336, EV £26)",
   "gbp": 26
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Rows 10-11: P04 / P20 rows deepened on 29 Dec; reverts as sized there",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Row 11: P20 rows deepened on 29 Dec; reverts as sized there",
   "gbp": null
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Rows 9, 10, 16: P05 / P04 / P13 January rows deepened on 29 Dec; not reverted",
   "gbp": null
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Rows 13, 21: P11 30 Jan min 2 / 31 Jan min 1 (ninth day); EW13 February -5% -> 0% on 8-22 Feb",
   "gbp": null
  },
  {
   "id": "a-reyhan-2312",
   "status": "open",
   "prop": "P12 SEG EW13 P20 P06 P11",
   "priority": "high",
   "title": "Row 19: P11 3-14 Jan -10% still live; P14 min 565 -> 536 confirm or revert (numbers only); login question (two different IP addresses on one login, 25 Dec) open",
   "gbp": null
  },
  {
   "id": "a-reyhan-2712",
   "status": "done",
   "prop": "P05 P13 P12 P06",
   "priority": "high",
   "title": "Done (moot) 30 Dec: every 26 Dec P13 row (8-9 and 15-31 Jan) was overwritten by the 29 Dec 22:05:37Z rows (comp-west get_listing_date_overrides); P05 parts already superseded; live P13 question moves to a-reyhan-3012 / a-reyhan-1612",
   "gbp": null
  },
  {
   "id": "a-reyhan-2812",
   "status": "open",
   "prop": "P05 P06 P20 SEG EW13",
   "priority": "high",
   "title": "Rows 6, 9, 11, 13: P05 / SEG / P06 parts overwritten by the 29 Dec saves; P20 16 Jan +50% min 1 and EW13 8-28 Feb -5% still live",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 46: P06 min 185 vs info pack 200 (new difference); block authors NOT CHECKED; SEG / EW not in id_map; pagination fault day 34; Smoobu clock offset unresolved",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Carried 30 Dec (row 46): listing titles unchanged",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Row 37: extra 15% layer (P20 27 Dec-3 Jan £318.33; P20 17-22 Jan 0.850; P05 18-24 Apr 0.765)",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Row 28: Booking.com price breakdowns still unread; three new stays added (P12, P11, P04)",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "Row 29: screenshot Standard = ceil(Smoobu x 1.15); SEG 3-6 Jan £299 / £291 / £279 / £280; 0 of 5 evidenced (WAF)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Row 27: confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 plan minimums; P04 21-26 Jan sold on the Monthly plan at 5 nights",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Carried 30 Dec (row 46): commission charged on cleaning (15.0% of room + cleaning on all three new stays)",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 42: no comp replaced today; P09 / P15 comps unpriced; enable PriceLabs Competitor Listings for RGI",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Row 7: EW long stays at 0.68: EW13 -£750.24 exact, EW19 -£1,183.20 est.; EW19 arrives 31 Dec, EW13 4 Jan; fix the rule before the next long stay",
   "gbp": 750.24
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "Row 20: P13 14-15 Feb +5% on both (EV £3); 20 Feb +3% withdrawn (SB -2.8 vs STLY); P05 / P04 February moved to rows 10 and 14",
   "gbp": 3
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Row 21: new unsellable arrivals P11 14 Jan, P04 20 Jan (policy), P12 19 Jan (continuing); P20 20 Feb fixed; min 1 asks on P11 / P20 / P05",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Row 41: P02 Vrbo copy last push 24 Feb 2026 (308 days); keep or remove",
   "gbp": null
  },
  {
   "id": "t-p04-1657gone-2812",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 3 (row 2): Airbnb 1657859794156786222 still HTTP 410 (channel 07:03:43Z; comp-east 06:57:59Z / 07:26:18Z); 0 of 42 + 149 searches; find why, check stays intact, relist and confirm the Smoobu link",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 61 (row 1): unsynced 1455 now on sale over booked 2-3 Jan (in residence), 15-17 Jan and the new Booking.com 21-25 Jan; block 2-4, 14-20 and 21-26 Jan today; then unlist or map 1455",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Row 40: P04 Weekly 18% -> 15% (policy) on whichever Airbnb listing is live; £244.33 realised",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Carried 30 Dec (row 46)",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Row 23: check P05 / P20 / P06 / EW19 Airbnb breakdowns; £1,637.68 beyond the public cards (partly estimates)",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Row 38: P05 long-stay 10% from 5 nights: keep or 0%",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Row 14: P05 13-14 Feb -8% -> +10%, 15 Feb -8% -> +3% (+£194 list, EV £67); missed compression 14 Feb £12.5",
   "gbp": 67
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Row 36: read and answer the reviews behind P06 4.36 (14) vs 4.675",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 33: confirm Camden is not handed back; record it (gates row 19)",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 45: payout on the cancelled 9-14 Dec stay (£863.61 at stake)",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 43: Booking.com 9-14 Dec reservation price for 12-13 Dec (about £345-£521 at stake, estimate)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 44: Airbnb transaction history P13 28 Nov-1 Dec (£260.30 at stake, not verified)",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Carried 30 Dec (row 46)",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Row 39: P13 long stay 10% on 5+ nights: keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 18 (tenth day on 3090701): both P13 Airbnb Monthly 25% -> 20%; 3-31 Jan -£203.35 / -£217.20 per stay",
   "gbp": 203.35
  },
  {
   "id": "t-p13-parent-2712",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 17: untick copy to children on 3090701; the 29 Dec 22:05:37Z / 22:05:46Z save re-copied it; 16 identical nights; identical cards 25-28 Jan (£498.84)",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Row 36: read and answer the reviews behind P13 4.21 (14) / 4.46 (13) vs 4.75",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Carried 30 Dec (row 46)",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 31 (day 42): P20 Airbnb capacity 6 vs policy max 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 34: state the P20 min-stay rule; 5-7 Jan (min 3) and 7-10 / 12-15 / 15-18 Feb (min 4) not purchasable",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Row 8: OBA -20% on SEG, P11, P04 (to 13 Jan) and now P13 (with Booking Recency -5%); P04 0% from 14 Jan; ask PriceLabs; OBA Market Driven on P05 / P20 / P04 (still Aggressive)",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 43 (row 22): P14 not stale (06:58:55Z, 23h58m02s); none over 24 h; P12 PriceLabs above Smoobu on 14 nights (£398) at the snapshot, pushed 07:26:55Z, Smoobu after NOT CHECKED",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Row 30: read Room 1770470801 rate-plan restrictions",
   "gbp": null
  },
  {
   "id": "t-seg-cancel-2712",
   "status": "open",
   "prop": "SEG",
   "priority": "critical",
   "title": "Row 6: no sale into 2-28 Jan (27 n, £6,490); -5% deepened to -8%, February -6%, March -2%; revert to 0% (+£1,114 list, EV £62); keep the offer; read the 3-24 Jan cancellation fee / payout",
   "gbp": 62
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Row 30 (day 18): find the extra £15 on the SEG Airbnb card (£165 vs £150 cleaning)",
   "gbp": 15
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Carried 30 Dec (row 46): P15-P19 accounts not connected",
   "gbp": null
  },
  {
   "id": "a-reyhan-3012",
   "status": "open",
   "prop": "P05 SEG P13 P06 P04 P20 EW13 EW19",
   "priority": "critical",
   "title": "New (row 3): Reyhan saved 31 listing entries on 29 Dec 22:05:25-22:11:34Z (one IP address on one login), all deeper (-£2,817); confirm or revert each; P06 min 200 -> 185 and P04 18-20 Jan min 2 conflict with standing decisions; recognised: EW13 Mar, EW19 21 Feb-31 Mar, P20 20-21 Feb min 2, P04 26-31 Jan, P13 13 / 16-28 Feb",
   "gbp": null
  },
  {
   "id": "t-rateleak-vat-3012",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "New (row 26): rm/audit.py rate_leak compares ex-VAT Booking.com revenue with a VAT-inclusive price; P04 -19.6% is about -14.9%, P11 -23.2% about -7.8% with VAT; code task, not made",
   "gbp": null
  },
  {
   "id": "t-p05-apr-cust-3012",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "New (row 25): P05 24-25 Apr (London Marathon) sell at 910 / 844 vs uncustomized 1,343 / 1,202; read the reason; do not discount",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Synced Barking Airbnb 1657859794156786222 still HTTP 410 (07:03:43Z), third day; 0 of 42 P04 searches",
   "evidence": "Airbnb room page and searches 30 Dec"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "Unsynced 1455 on sale over all three booked windows: 2-4 Jan £452, 15-17 Jan £403-£544, and the new Booking.com 21-26 Jan stay at £829; 1657 HTTP 410 at 06:57:59Z / 07:26:18Z, 0 of 149 searches",
   "evidence": "Airbnb searches 06:58:35-06:59:09Z; Smoobu reservations"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 sells 21-26 Jan £828.90, 2-4 Jan £451.77, 15-18 Jan £543.57; identical totals for a ninth day; checkout not run",
   "evidence": "Airbnb searches 07:01:39-07:03:00Z"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P05 SEG P13 P06 P04 P20 EW13 EW19",
   "title": "31 listing entries by Reyhan 29 Dec 22:05:25-22:11:34Z (one IP address on one login), all deeper cuts; -£2,817 on the saved ranges; P06 min 200 -> 185; P04 18-20 Jan min 2",
   "evidence": "get_user_logs; prices.csv 29 vs 30 Dec"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P12",
   "title": "Booking.com 20 Jan-20 Feb (31 n) at £98.42/n = 0.480 of Smoobu, 0.416 of Standard; £2,810.47 under Standard x 0.80; £569 not matched to a policy promotion; commits P12 to 20 Feb",
   "evidence": "PriceLabs reservations feed; Smoobu; policy promotions"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "P12",
   "title": "P12 continuing next 30 8/30 -> 16/30 = 53.3%, next 60 38/60; pace -36.6% -> -1.6%; handback-aware unchanged",
   "evidence": "Smoobu 30 Dec; kpi_pack pace_30"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P06",
   "title": "P06 minimum price 200 -> 185 saved 22:07:53Z; 5 of 19 open nights under £200 (£30); 19 open nights £4,398 -> £4,236",
   "evidence": "listings.csv 30 Dec; prices.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P04",
   "title": "P04 18-20 Jan set to min 2 against the 3-night rule; 20 Jan now unsellable as an arrival",
   "evidence": "get_user_logs; Smoobu min stay"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "SEG P11 P04",
   "title": "OBA -20% on SEG 4 Jan (NW8 +13.0 vs STLY), P11 12 Jan (Camden +4.9), P04 12 Jan (£165 -> £112)",
   "evidence": "get_listing_prices reason"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "P13 15 Jan reason: OBA -20% and Booking Recency -5% on top of DSO -10%; twins identical on 16 open nights and five Airbnb stays; 3090701 re-copied from the parent at 22:05:37Z / 22:05:46Z",
   "evidence": "get_listing_prices reason; get_listing_date_overrides; Airbnb cards"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG kept P0 on every stay except 2-5 Jan; recommend(0.13, 0.29) fix-listing; Reyhan -8% / -6% / -2% revert to 0% (+£614 / +£500)",
   "evidence": "Airbnb cards; rm/positioning.py"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG Airbnb 3-24 Jan card £3,595.68 = £233.00 below the cancelled stay (was £83.24); 28-night card exactly 0.800",
   "evidence": "Airbnb search 30 Dec"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "P05 kept P0 on every January stay (-12% to -23%); recommend raise +19.6% capped at +9.6%; Valentine P0 / -33%; half term P20 / -23%",
   "evidence": "Airbnb cards; rm/positioning.py"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 4-14 Jan all-in -12% to -17% vs comp median; 26-31 Jan at or above the median; recommend raise +5%; OBA 0% from 14 Jan",
   "evidence": "Airbnb cards; reason 13-14 Jan"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P20",
   "title": "P20 3-6 Jan card P9 vs £260 (n 11); 16 Jan room = market P80; 22-25 Jan P20; 25-28 Jan P10",
   "evidence": "Airbnb cards"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P12",
   "title": "P12 PriceLabs above Smoobu on 14 open nights, £398 (14-19 Jan +£127; 20-27 Feb +£271); refreshed 22:04:36Z without a push; pushed 07:26:55Z (comp-east)",
   "evidence": "prices.csv vs Smoobu; listing_data"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "Portfolio",
   "title": "PriceLabs stores Booking.com revenue ex VAT; kpi_pack rate-leak overstates Booking.com leaks (P04 -19.6% about -14.9%, P11 -23.2% about -7.8%)",
   "evidence": "PriceLabs reservations; kpi_pack"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P05",
   "title": "P05 24-25 Apr (London Marathon) at 910 / 844 vs uncustomized 1,343 / 1,202",
   "evidence": "get_listing_prices"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P04",
   "title": "P04 21-26 Jan paid 0.616 of Standard (Monthly-plan stack 0.6156); fourth sign the Monthly 28-night minimum is not enforced",
   "evidence": "PriceLabs reservations; policy promotions"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P11",
   "title": "P11 15-18 Jan paid 0.756 of Smoobu / 0.655 of Standard; commission 15.0% (Camden 18% Booster does not show)",
   "evidence": "PriceLabs reservations"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P13",
   "title": "P13 Monthly 25% on both twins (tenth day on 3090701): -£203.35 / -£217.20 per 3-31 Jan stay",
   "evidence": "Airbnb cards"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Airbnb hidden-layer ledger unchanged £7,786.48 / £10,385.34; tiers 0.765 / 0.855 / 0.900 / 0.800 (lead 0) / 0.720",
   "evidence": "Airbnb cards; reservations"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Missed compression £83.4 over 12 unit-nights (£65.0 over 8 market-backed); P04 26 / 27 Feb £18.3 / £15.3; P11 12 Jan £16.9; P05 14 Feb £12.5 (was £3.4)",
   "evidence": "market.csv; prices.csv; events"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P13",
   "title": "Shepherd's Bush 2-BR January +8.7 vs STLY; 1-6 Feb +14.4 to +18.6; P13 next 30 13.3% vs 26%",
   "evidence": "get_listing_neighborhood_market"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "EW13 EW19",
   "title": "EW13 February kept P12-P22, wider P43-P48 (revert 8-22 Feb +£160); EW19 21-28 Feb wider P48-P55; EW19 30 Dec hold",
   "evidence": "Airbnb cards"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P11",
   "title": "P11 January fix-listing (23% vs 31%); 3-14 Jan -10% -> -5% (+£95)",
   "evidence": "Airbnb cards; rm/positioning.py"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 3-6 Jan P0 / -28.2% (n 9); 24-27 Jan P20 / -13.2%; 1-17 Feb revert to -2%",
   "evidence": "Airbnb cards"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P11 P04 P12",
   "title": "New unsellable arrivals: P11 14 Jan (min 2), P04 20 Jan (min 2), P12 19 Jan (continuing); P20 20 Feb fixed",
   "evidence": "Smoobu availability and min stay"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "3 Booking.com bookings / 39 n / £3,865.26 since 29 Dec; no cancellation; next 30 handback-aware 68/210 = 32.4%",
   "evidence": "Smoobu CSV diff and live pull"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P14",
   "title": "P14 pushed 30 Dec 06:58:55Z (23h58m02s), not stale; job ran 13-14 min earlier; none over 24 h",
   "evidence": "get_listing_data; logs"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P06",
   "title": "P06 own cards kept P0-P29; new £185 floor binds on no night (numbers only)",
   "evidence": "Airbnb cards; reason"
  },
  {
   "agent": "occupancy",
   "severity": "low",
   "ref": "P20",
   "title": "P20 moved from Unclassifiable to Soft (17/30 = 56.7%) on window roll",
   "evidence": "Smoobu 30 Dec"
  },
  {
   "agent": "channel",
   "severity": "low",
   "ref": "EW19",
   "title": "EW19 30 Dec unsold at 06:57Z, £339 min 1, Airbnb card £271.20 (0.800)",
   "evidence": "Airbnb search; Smoobu"
  },
  {
   "agent": "market",
   "severity": "low",
   "ref": "Portfolio",
   "title": "Event pages could not be fetched (ENOTFOUND wst.tv); event dates from search summaries of official domains",
   "evidence": "WebFetch"
  },
  {
   "agent": "comp-west",
   "severity": "low",
   "ref": "Portfolio",
   "title": "Process slip: two read-only get_user_logs calls (listing and group) in one message; both 200",
   "evidence": "agent log"
  }
 ],
 "top5": [
  "Barking: block 2-4 Jan, 14-20 Jan and 21-26 Jan on the unsynced 1455 now (day 61; it sells the in-house stay, the 15-18 Jan stay and the Booking.com 21-26 Jan stay); then find why the synced 1657 is gone (HTTP 410, day 3), check its stays are intact, relist it if a mistake, and unlist or map 1455.",
  "Reyhan's 29 Dec saves (a-reyhan-3012, 31 deeper cuts, -£2,817): confirm or revert line by line; answer today the P06 minimum 200 -> 185 and the P04 18-20 Jan min 2 (revert = min 3), which conflict with standing decisions.",
  "P12: a confirmed Booking.com stay commits it to 20 Feb; decide hand back after 20 Feb or continue and record it; read that stay's breakdown (£98.42/n, 0.416 of Standard, £569 unmatched). Decide P06 (day 22) and its floor.",
  "Undo the cuts the comps reject: P05 January / February (+£1,612 list, EV £567); Scott Ellis January-March back to 0% (offer kept); P04 4-14 Jan 0% and February -2% / +5% / 0% with min 3; P20 3-5 Jan 0% min 2, 16 Jan 0%, 24-27 Jan -4%, February -2%; P13 15-23 Jan 0% / -1%.",
  "Engine and Airbnb layers: ask PriceLabs why the OBA holds at -20% on SEG, P11, P04 and P13 (OBA Market Driven on P05, P20, P04); read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns, then the Smoobu rules (day 62, £7,786.48); both P13 Monthly to 20%; untick copy to children on 3090701."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed 30 Dec 06:34:24Z with no save"
  },
  {
   "ref": "P02",
   "change": "Intentional block; push 30 Dec 00:12:15Z (no save); Vrbo copy last push 24 Feb 2026 (308 days)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 05:08:07Z; below the 3-BR P25 on 58 of 60 dates"
  },
  {
   "ref": "P04",
   "change": "Booking.com 21-26 Jan sold (5 n, £443.81); 1657 HTTP 410 day 3; 1455 on sale over three booked windows (day 61); Reyhan Jan -15%, 18-20 Jan min 2, Feb -10%, Mar -2%; OBA 0% from 14 Jan; next 30 43.3%"
  },
  {
   "ref": "P05",
   "change": "No sale; Reyhan 4-7 / 21-28 Jan -20%, 10-11 Jan -10%, 2-3 Feb -12%, 11-25 Feb -8% (-£803); rec base 580 = base; 24-25 Apr customization; next 30 46.7%"
  },
  {
   "ref": "P06",
   "change": "No sale; Reyhan -8% / -5% and min 200 -> 185; 19 open nights £4,236; next 30 43.3%"
  },
  {
   "ref": "P07",
   "change": "Intentional block; pushed 30 Dec 06:34:12Z; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 30 Dec 06:32:51Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; pushed 30 Dec 06:14:53Z; three comps unpriced"
  },
  {
   "ref": "P10",
   "change": "Handed back; pushed 30 Dec 06:34:21Z"
  },
  {
   "ref": "P11",
   "change": "Booking.com 15-18 Jan sold (3 n, £370.32, 0.756 of Smoobu); 3-14 Jan still -10%; 14 Jan unsellable arrival; next 30 23.3%, pace -53.8%"
  },
  {
   "ref": "P12",
   "change": "Day 27; Booking.com 20 Jan-20 Feb sold (31 n, £3,051.13, 0.416 of Standard, £569 unmatched), committed to 20 Feb; 23 open nights; PL above Smoobu £398 on 14 nights; continuing 53.3%, pace -1.6%"
  },
  {
   "ref": "P13",
   "change": "No sale; Reyhan Jan -10% / Feb -8% min 3, re-copied to 3090701 (-£530 / -£466); twins identical on 16 nights; OBA -20% + Recency -5%; Monthly 25% (tenth day); next 30 13.3%, pace -31.2%"
  },
  {
   "ref": "P14",
   "change": "Smoobu £536 on every open night; pushed 06:58:55Z (not stale); 29 Dec lapsed"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P18",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P19",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P20",
   "change": "No sale; Reyhan 3-5 Jan -15% min 3, 17-27 Jan -10%, 1-17 Feb -8%, 20-21 Feb min 2; next 30 56.7% (Unclassifiable -> Soft)"
  },
  {
   "ref": "Scott Ellis",
   "change": "No sale into January; Reyhan 2-30 Jan -8%, 31 Jan-28 Feb -6%, Mar -2% (-£544); 3-24 Jan Airbnb card £233.00 below the cancelled stay; next 30 10.0%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "In residence to 3 Jan; 3 Jan blocked; long stay from 4 Jan; Mar -2% recognised; 8-22 Feb -5% live; next 30 100%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "30 Dec £339 min 1 unsold at 06:57Z; 52-night stay from 31 Dec; 21 Feb-31 Mar -5% recognised; next 30 96.7%"
  }
 ],
 "base_review": [
  {
   "ref": "P01",
   "base": "253 / 253",
   "recommendation": "Off the agenda",
   "reason": "handed back"
  },
  {
   "ref": "P04",
   "base": "200 (your 220) / 199",
   "recommendation": "Confirm 200 and record, or revert to 220",
   "reason": "+14.9% vs P50 £174; open average -27.2%; fix the Airbnb listing first; levers are DSOs and OBA"
  },
  {
   "ref": "P05",
   "base": "580 / 580",
   "recommendation": "Hold 580 and record it",
   "reason": "+2.7% vs P50 £565; PriceLabs rec now equals base; levers are the -20% DSOs and OBA"
  },
  {
   "ref": "P06",
   "base": "357 / 357; min 185",
   "recommendation": "Hold (numbers only)",
   "reason": "-15.0% vs P50 £420; min 185 vs 200 part of a-p06-reopen-0912"
  },
  {
   "ref": "P09",
   "base": "176 / 176",
   "recommendation": "Off the agenda",
   "reason": "handed back"
  },
  {
   "ref": "P11",
   "base": "286 / 284",
   "recommendation": "Hold 286",
   "reason": "-1.4% vs P50 £290; rec within 1%; January fix-listing"
  },
  {
   "ref": "P12",
   "base": "299 / 299",
   "recommendation": "Hold; handback date first",
   "reason": "+45.1% vs P50 £206; continuing 53.3% vs 31%"
  },
  {
   "ref": "P13",
   "base": "270 / 254, 258",
   "recommendation": "Keep 270 and record it",
   "reason": "+26.8% vs P50 £213; a cut to the rec is not supported"
  },
  {
   "ref": "P14",
   "base": "565 / min 536 / rec 531",
   "recommendation": "Numbers only",
   "reason": "special setup; 60 of 60 at the minimum"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 335",
   "recommendation": "Confirm 350 or record 330",
   "reason": "+33.1% vs P50 £248; 56.7% vs 25%"
  },
  {
   "ref": "SEG",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+15.4% vs P50 £390; 10.0% vs 29%; fix-listing"
  },
  {
   "ref": "EW13",
   "base": "295 / 301",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs P50 £174; 100% on a long stay"
  },
  {
   "ref": "EW19",
   "base": "295 / 307",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs P50 £174; 96.7% on a long stay"
  }
 ]
}
```
