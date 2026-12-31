# Seeker Estates - Daily revenue report, 2026-12-31 (Thursday, New Year's Eve)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks, relisting and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-31/kpi_pack.json` and `kpi_summary.md`. Headline last 30 (1-30 Dec): **142 n / £34,834.26 / 33.8% / ADR £245.31 / RevPAR £82.94** (30 Dec: 139 / £33,371.11 / 33.1% / £240.08 / £79.46).
  - **Failing check lines:** paid-vs-price on **P04 (-26%)**, **P06 (-37%)** and **P20 (-18%)**; "not in PriceLabs" on P15-P19. Warnings: P05 paid-vs-price (-5%), P11 booked vs market (17% vs 31%) and paid-vs-price (-14%), P13 booked vs market (7% vs 26%). P14 100% at its £536 minimum (special setup: numbers only).
  - **The rate-leak lines are not real moves today** (channel §2): no booking landed. P04 went -19.6% -> -29.5% because PriceLabs raised `booked_price` on sold nights (16-17 Jan +£22-£23, 22-25 Jan +£21-£23); with VAT on the Booking.com nights it is -24.8%. P11 -22.1% is about -6.5% with VAT. Code fix stays a task (t-rateleak-vat-3012, row 26).
  - **kpi_pack P12 is void:** PriceLabs still holds the cancelled 20 Jan-19 Feb stay as booked (section 1). kpi_pack still lists `market.csv`, `comps.csv` and `channel_checks.csv` as "empty" (built before the agents wrote them); ARI, RGI, price percentiles, `direct_share` and `channel_mix` are null. kpi_pack `forward_occ_30` uses its own window and denominator (P04 0.379, P05 0.448, P06 0.379, P11 0.172, P13 0.069, P20 0.517); this report uses occupancy's Smoobu figures.
- All seven sections in `reports/2026-12-31/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-30/daily-report.md` (yesterday; same structure used here), the dashboard action list (31 Dec, before this step: **68 open**), the full id list (**204 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18-31 Dec are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 30 -> 31 Dec: **726 -> 725 data rows.** Two rows only on 30 Dec: P12 20 Jan-20 Feb *confirmed* and P12 26-30 Dec 2025 (aged out of the export). One row only on 31 Dec: P12 20 Jan-20 Feb *cancelled* (same channel, dates, £3,051.13). Nothing else differs (occupancy).
  - `prices.csv` 30 vs 31 Dec on the 1 Jan-28 Feb overlap. **`prices.csv` starts 1 Jan**: tonight (31 Dec) comes from the Smoobu live pulls (occupancy 06:57:23Z, channel 06:57:56Z).
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (comp-west 3,042 + comp-east 3,134 + comp-central 4,825 rows) and `channel_checks.csv` (73 Airbnb rows, channel).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4", "adults" and "sleeps" are search parameters or listing capacity; Airbnb listing ids are listing ids. No staff IP address, email address or account identifier appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02 / P03 / P07 are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date. Its Smoobu block still starts **31 Jan 2027**. The reopened 4-12 and 21-30 Jan stay with you as "confirm or revert" (day 23). No P06 price is proposed; Reyhan's 29 Dec P06 saves (deeper DSOs and **minimum price 200 -> 185**) go to you as "confirm or revert" (section 7).
- **P14** gets numbers only (special setup). It pushed at 06:52:33Z today (23h53m38s): not stale.
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). They are identical on **16 open nights (15-29 Jan and 1 Mar)**, on Airbnb cards for 25-28 Jan (£496.53 each, channel) and on five stays (comp-west). Every P13 row below keeps them distinct.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).** Reyhan's 29 Dec save still has **18-20 Jan at min 2** (£158 / £158 / £162): "confirm or revert" (section 2). No min 1 or 2 is proposed on any P04 night. **The unsynced copy 1455 still sells 2-night stays** (channel, comp-east; row 1).
- **`darts_override_24oct`: not re-raised.**
- **Not raised again:** the Booking.com +15% markup and derived plans; the Visibility Booster; the 15% weekly / 20% monthly stay discounts (only the gaps beyond them); Booking.com promotion stacking (size only).
- **Handbacks.** P01, P08, P09 and P10 are out. **P12 is out after 13 Dec per policy and is shown both ways.** Portfolio KPIs stay handback-aware until you decide. **New fact: the Booking.com 20 Jan-20 Feb stay is cancelled, so yesterday's "committed to 20 Feb" point is gone; nothing holds P12 after the 6 Jan checkout** (section 1).
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **No PriceLabs save since 29 Dec 22:11:34Z** (listing, group and account logs 0 entries for 30-31 Dec; control reads from 29 Dec return the 31 known entries: pricelabs, market, comp-east, comp-central, comp-west). Reyhan's 31 saves of 29 Dec are all still live and still go to you under **a-reyhan-3012** as "confirm or revert". The two that conflict with standing decisions (P06 floor 185, P04 18-20 Jan min 2) are answered first. The ones that follow the evidence are recognised (EW13 March -2%, EW19 21 Feb-31 Mar -5%, P20 20-21 Feb min 2, P04 26-31 Jan -15%, P13 13 and 16-28 Feb -8%).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night (the section estimates).
- Live price = PriceLabs `price` in `prices.csv` 31 Dec. **It equals Smoobu on every checkable open night** (pricelabs M2; market; comp-east Smoobu GET 07:00:07Z); **yesterday's P12 £398 gap is closed** by the 30 Dec 07:26:55Z push. On two event nights PriceLabs "Your Price" differs from `price` (P20 16 Jan 300 vs 267; P04 14 Jan 145 vs 115); Smoobu holds the lower figure and every row uses it (market).
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Scratch arithmetic: `/tmp/claude-0/s/091863761857/scratchpad/strategy31/ev.py`.
- Bounds: `listings.csv` 31 Dec. **No bound changed** (P06 min still 185). Recommended base moved on **SEG 450 -> 433** (not accepted, Base review) and on the Vrbo copies of P11 (277 -> 284) and P12 (291 -> 299), which now match their parents.

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **Today's record supports Smoobu = UTC+1:** the P12 cancellation is `cancelled_on` **30 Dec 08:36:53Z** in PriceLabs and `modifiedAt` **30 Dec 09:36:53 (Smoobu)**, exactly one hour apart (occupancy, channel). Yesterday's P11 booking showed the same 17:44 in both, which fitted Smoobu = UTC. Which reading is right: NOT CHECKED (a-tidy).
- **Where it matters today:** P12's last PriceLabs refresh was 30 Dec 07:26:54Z. The cancellation came **69 minutes later** on the PriceLabs clock (2h10m later if Smoobu were UTC). On either reading PriceLabs refreshed before the cancellation, which is why its calendar still shows the nights as booked.
- London is on GMT in December: "tonight" = 31 Dec, 23:00 London = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-31 Dec are in the container; nothing older.
   - **Smoobu availability: the only change is P12 20 Jan-19 Feb reopened (31 n), now listed at £7,017**, min 2 on 20-21 Jan and 3 after (occupancy, channel, comp-east). No other night opened or closed anywhere; no block was added or removed.
   - Min-stay changes on open nights are window roll only (P12 28 Feb 4 -> 3, P14 28 Feb 5 -> 4; pricelabs M5).
2. **Pickup since 30 Dec 06:57Z: 0 bookings; 1 cancellation** (occupancy: CSV row-set diff and live Smoobu GET 06:57:23Z, 939 ids = 939 on 30 Dec, 0 new, 0 gone; `modifiedFrom=2026-12-30` returns 1 record; channel `modifiedFrom` 30 Dec agrees; PriceLabs `get_pms_reservations` for bookings made 29-31 Dec shows the same three 29 Dec stays and nothing newer).

   | Unit | Stay | Nights | Room | Made | Cancelled | Fee / payout |
   |---|---|---|---|---|---|---|
   | P12 (Booking.com) | 20 Jan-20 Feb | 31 | £3,051.13 | 29 Dec | **30 Dec 08:36:53Z (PriceLabs) / 09:36:53 (Smoobu)**, about 16 h after it was made, 21 days before arrival | **NOT CHECKED.** Smoobu has no cancellation-fee element and `price-paid` "No"; who cancelled is not recorded (occupancy, channel) |

   - Handback-aware: 0 / 0 n / £0 (all 31 nights fall after policy's 13 Dec last night).
   - Unmapped: Scott Ellis 5, EW13 4, EW19 3 non-block records, all identical to 30 Dec. **The SEG 29 Dec-2 Jan stay is in residence; EW19's 31 Dec-21 Feb (52 n) stay arrives today, intact; EW13 is in residence to 3 Jan and its 4 Jan-8 Feb stay arrives in 4 days.**
3. **PriceLabs activity log since 30 Dec 00:00Z: 0 listing, 0 group, 0 account entries** (pricelabs, market, comp-east, comp-central, comp-west; each confirmed the endpoint with a control read from 29 Dec that returns 31). Reads leave no log entry; this run made no write.
4. **Push waves since yesterday's pull (pricelabs):**
   - **(a) 30 Dec 06:58-07:27Z, automatic:** P14 06:58:55Z; P12 refresh 07:26:54Z / push 07:26:55Z; Vrbo P12 refresh 07:21:58Z / push 07:26:42Z.
   - **(b) 30 Dec 08:32:14-08:54:30Z: NOT saves (0 log entries). Each listing refreshed, then pushed within 1 s:** P06 08:32:14/15, P20 08:32:25/26, P04 08:32:26/27, SEG 08:32:40/41, EW13 08:32:54/55, EW19 08:32:55/56, P13 3064856 08:36:53/54, 3090701 08:36:57/58, P05 08:36:57/58, Vrbo P13 08:49:34 / 08:54:30. Exactly the nine listings (plus Vrbo P13) that Reyhan's 29 Dec saves had pushed, 10h21m-10h45m after those pushes. **Trigger (scheduled job, reservation sync, or a manual Sync Now, which is not a logged action) is NOT CHECKED.** comp-east and comp-west call it "the automatic job"; pricelabs, market and comp-central leave the trigger open. This report states only what is shown: a PriceLabs refresh + push with no save. **It contains the second PriceLabs recorded the P12 cancellation (08:36:53Z = the 3064856 refresh), but P12 itself was not in the wave.**
   - **(c) 31 Dec 00:10-06:52Z, automatic, no save:** P02 00:10:58; P03 Channex 04:37:44; P07 05:57:31; P10 05:57:34; P01 05:57:44; P11 06:01:10; P08 06:12:42; P09 06:19:52 (24h04m59s; handback flat, 0 open); Vrbo P11 06:30:01; **P14 06:52:33Z**. The job ran about 20-37 minutes earlier than on 30 Dec.
   - **No Smoobu listing was over 24 h at the 06:53:52Z snapshot** (P12 23h26m57s, due 07:26:55Z; wave-b listings 21h59m-22h21m, due from 08:32Z). push_enabled True on all 23. pricelabs' last read (about 07:08-07:13Z; sandbox clock not monotonic) was identical to the snapshot: **P12 had not refreshed and still showed next_30 53% / next_60 63%.** Whether P12 refreshed after 07:26:55Z: NOT CHECKED.
5. **Process.** PriceLabs call discipline and the two read-only `get_pms_reservations` calls: see Data gaps, item 18 (stated once there).
   - **Booking.com live: AWS WAF challenge (HTTP 202) at 07:02:35Z (channel)**; not retried, not bypassed. **Vrbo was refused by the network (403, 07:02:35Z).** Agoda is not live. Direct has no URL.
   - `get_listing_neighborhood_market` was used by market (10 calls incl. EW19, byte-identical to EW13), comp-central (P05, SEG, P11, P06) and comp-west (P13, P20, P02, P03), so market figures are like-for-like with 30 Dec.
   - **One comp replaced, differently in two sets (section 11):** P20 comp **813089760121939738 is delisted (HTTP 410)**. comp-west replaced it with **1400776055994877540** (4.79 (14), Superhost, 0.82 km); comp-east with **1268820598406826590** (4.6 (35), 0.61 km). Both are noted; P20 medians are not like-for-like with 30 Dec in either set. Every other stored comp page returned HTTP 200 (central 80 of 80, west 25 of 26, east 43 of 44; the other east failure is our own P04 1657).
   - Events: WebSearch summaries of official domains (market §3).
6. **Smoobu pagination fault, day 35.** The full pull missed the same 3 old ids; month pulls recovered them; every affected record is outside every window (occupancy).

## 1. P12 Mile End: the 31-night Booking.com stay is cancelled; nothing commits the flat after 6 Jan; PriceLabs has not seen it (CRITICAL)

**Source:** occupancy; pricelabs C1, morning wave; channel §1, §8; comp-east headline 5 and P12 calls; market §1-§2. **All five sections agree on every fact below.**

**What happened**
- The Booking.com 20 Jan-20 Feb stay (31 n, room £3,051.13, made 29 Dec 17:29Z) is **cancelled**: PriceLabs `cancelled_on` 30 Dec 08:36:53Z; Smoobu `modifiedAt` 30 Dec 09:36:53 (Smoobu). Who cancelled and any fee or payout: **NOT CHECKED** (Smoobu: no fee element, price-paid "No"; read the Booking.com extranet, row 3).
- **Yesterday's "a confirmed stay commits P12 to 20 Feb" no longer holds.** P12's last confirmed stay is 28 Dec-6 Jan. **No stay holds P12 after the 6 Jan checkout** (comp-east, occupancy). From 6 Jan every night to 30 Apr is open in Smoobu (115 n, list £29,362; occupancy).
- **Smoobu reopened 20 Jan-19 Feb at £7,017** (£202-£255 a night; 30 Dec £6,302). These rates came from the 30 Dec 07:26:55Z push, which ran while PriceLabs still treated the nights as booked (pricelabs C1, channel §1).
- **54 open nights in the 60-day window, £11,956 at Smoobu** (comp-east; yesterday 23 n / £4,601).
- **Airbnb is selling them now** (channel §1; comp-east): 20-23 Jan £500.30 and 24-27 Jan £481.94 room (0.765 of Smoobu); 1-8 Feb £1,207.16 (0.765 incl. weekly 15%); **the 31 nights 20 Jan-20 Feb at £5,262.75 host side = Monthly 25.0% (-£1,754.25), not the policy 20% (£5,613.60): -£350.85** (new finding; first P12 monthly test). Booking.com NOT CHECKED (WAF); expected Standard £8,085.

**PriceLabs has recorded the cancellation but its calendar has not**
- `get_pms_reservations`: status cancelled, `cancelled_on` 30 Dec 08:36:53Z, rental revenue £2,542.61 (= £3,051.13 / 1.2, ex VAT).
- Calendar (raw 31 Dec; live `get_listing_prices` about 06:58Z (pricelabs) and about 07:03Z (channel)): `last_refreshed_at` still **30 Dec 07:26:54Z, 69 minutes before** the cancellation. **20 Jan (Check-In) to 19 Feb still "Booked", ADR £82.02, `user_price` -1.** P12 was not in wave (b) and not in this morning's job before the snapshot.
- **Effect:** P12 `listing_data` / `pl_kpis` **next_30 53% / next_60 63% are void** (the Vrbo copy now shows the same). **Real figures from Smoobu: 6/30 = 20% and 6/60 = 10%** (31 Dec-5 Jan of the 28 Dec-6 Jan stay). Market 31% / 22%. The 31 nights are not priced as open nights (no OBA or last-minute logic applied), and any P12 leak or pace figure built from PriceLabs is wrong until P12 refreshes.
- Market (numbers only): Mile End 2-BR over 20 Jan-19 Feb mean **17.8% (+0.5 vs STLY)**, P25 £149, P50 £177; 4-31 Jan -6.8 vs STLY.

| View | Next 30 (31 Dec-29 Jan) | Next 60 | Pace 30 / 90 vs STLY |
|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory (unchanged)** | no inventory | n/a |
| **Continuing** | **6/30 = 20.0%, £1,235.38** (was 16/30 = 53.3%) | **6/60 = 10.0%** (was 38/60 = 63.3%) | **-12 n / -£1,263.11 / -50.6%; 90 d -73.1%** (was -1.6% / -2.3%) |

**The call (row 3; a-p12-handback-0412, day 28): decide today.**
- **Why today:** all 54 nights are on sale on Airbnb and in Smoobu; each day without a decision is a day a new booking can commit the flat again, as happened on 29 Dec (comp-east).
- **(A) Hand back:** record the date in `policy.json handbacks.P12`; **block every night from 6 Jan in Smoobu (2699998, "Blocked channel") before a new booking commits it**; honour 28 Dec-6 Jan. No cancellation is needed.
- **(B) Continue:** update `policy.json handbacks.P12`, then row 15:
  - **6-9 Jan DSO -10% -> 0%** (4 n £782 -> about £869, **+£87**; card £200.67 = P0 vs £255.17, n 4);
  - **10-14 Jan -10% -> -5%** (5 n £939 -> about £991, **+£52**; card P33 vs £222.50, n 6);
  - hold 13-19 Jan and 20-28 Jan -5%; **no new DSO on the reopened nights until PriceLabs re-reads the calendar** (29 Jan-9 Feb cards are +7.6% to +12% over the median on rates set while PriceLabs thought the nights were booked; if still over after the refresh, -5% -> -10% is supported, estimate);
  - **Airbnb 1414703602412646285 > Discounts > Monthly 25% -> 20%** (+£350.85 on this 31-night stay; new id **t-p12-monthly25-3112**);
  - `recommend` with the real occupancy (20% / 10% vs 31% / 22%, at P40) reads **fix-listing 0%**, not raise (comp-east): P12's issue is conversion (4.27 from 15 reviews).
- **Either way:** after P12's next PriceLabs refresh, check that 20 Jan-19 Feb shows open and priced and re-read next_30 / next_60 (new id **t-p12-plcal-3112**; a push without a refresh that picks up the cancellation would not fix it). Read the cancellation and payout in the Booking.com extranet (a-bcom-cancel).
- **18 Oct raised group (occupancy):** continuing **+114 n / +£28,705.56** (was +145 / +£31,756.69; **-31 n / -£3,051.13**, the cancellation reverses yesterday's P12 gain); P12 continuing **+21 / +£3,681.84** (was +52 / +£6,732.97). Handback-aware unchanged (+104 / +£26,663.46; P12 +11 / +£1,639.74).

## 2. Reyhan's 29 Dec saves (a-reyhan-3012): nothing applied or reverted; two still conflict with standing decisions. Yesterday's Top 5: what was applied

**Source:** pricelabs C2, H1; market §2; comp-central call 1; comp-east headline 3; comp-west headline. **No listing, group or account log entry since 29 Dec 22:11:34Z** (control reads confirm). None of yesterday's proposals was applied or reverted; **all 31 saves are still live** (reason reads show SEG 5 Jan -8%, P04 14 Jan -15%, P13 14 Jan -10%, P06 21 Jan -5%; comp-west `get_listing_date_overrides` shows every P13 and P20 row unchanged since 29 Dec 22:05:37Z-22:08:55Z).

**The two that conflict with standing decisions: confirm or revert today**

| Setting live (saved 29 Dec) | Standing decision | Today's evidence | Call |
|---|---|---|---|
| **P06 3288517 minimum price 200 -> 185** (22:07:53Z) | `intentional_blocks` P06; reopening undecided (day 23); info pack min 200 | **5 open nights under £200: 6 Jan £199, 7 Jan £198, 10 Jan £191, 11 Jan £196, 12 Jan £198** (occupancy; pricelabs C2); **the £185 floor binds on no night** (lowest £191); a £200 floor would lift those five by **+£18** (comp-central call 3; yesterday £30) | **Confirm or revert** (revert = min 200, +£18 list). Part of row 5 |
| **P04 3562176 18-20 Jan DSO -5% min 2** (22:09:29Z) | `listing_facts.P04.min_stay_rule`: never fewer than 3 | Smoobu 18 / 19 / 20 Jan **min 2 at £158 / £158 / £162** (channel §6; pricelabs C2); the gap is exactly 3 nights; 20 Jan still unsellable as an arrival (occupancy); whether Booking.com shows min 2: NOT CHECKED (WAF); comp-east: 18-21 Jan all-in +28% vs £161.67 (n 5), +10% vs the band (n 14), market P50 | **Confirm or revert the min 2 (revert = min 3, which still sells the gap whole). Hold the price** |

**The other 29 rows:** unchanged from yesterday's table. Today's calls per range are in rows 6, 9-14, 16, 19 (P05, SEG, P04, P20, P13, EW13). **Recognised as following the evidence (unchanged):** EW13 March -2%; EW19 21 Feb-31 Mar -5%; P20 20-21 Feb min 2; P04 26-31 Jan -15%; P13 13 and 16-28 Feb -8%.

**Yesterday's Top 5: applied or not** (pricelabs H1; occupancy; channel; comp sections)

| Yesterday's item | Status 31 Dec | Evidence | Day count |
|---|---|---|---|
| 1a. 1455: block 2-4, 14-20, 21-26 Jan | **Not done; same totals for a tenth day** | channel §3; comp-east headline 2 | day 62 |
| 1b. Why 1657 is gone; relist; then unlist or map 1455 | **Not done; 1657 still HTTP 410 (fourth day)** | channel 07:02:26Z; comp-east 06:57:41Z / 07:10:37Z | day 4 |
| 2. a-reyhan-3012 confirm or revert; P06 min 185; P04 18-20 Jan min 2 | **Neither confirmed nor reverted** | pricelabs C2 | - |
| 3a. P12 decision | **Undecided, day 28; the stay that dated it is cancelled** | section 1 | day 28 |
| 3b. P06 reopening and floor | **Not decided; floor still 185** | `listings.csv` | day 23 |
| 4. Undo the cuts the comps reject | **None undone** (P05 Jan / Feb still -20% / -12% / -8%; SEG 2-30 Jan -8%; P04 4-14 Jan -15%, Feb -10% min 4; P20 3-5 Jan -15% min 3, 16 Jan +50%; P13 15-23 Jan -10%) | pricelabs H1 | - |
| 5a. OBA question to PriceLabs; OBA Market Driven on P05 / P20 / P04 | **No answer recorded; all three (and P13 3064856) still "Aggressive"** | `get_customizations` (pricelabs H1) | - |
| 5b. P05 Apr / P20 17-22 Jan Airbnb breakdowns; Smoobu Airbnb rules | **NOT CHECKED** (ledger unchanged) | channel §5 | day 63 |
| 5c. Both P13 Monthly 25% -> 20% | **Not done** (-£200.60 / -£212.95 per 3-31 Jan stay) | channel §8 | eleventh day on 3090701 |
| 5d. Untick copy-to-children on 3090701 | **Not done** (no save; DSO rows identical to 28 Feb) | comp-west; pricelabs H4 | - |
| P11 3-14 Jan -10% -> -5% | **Not applied** (12 n £1,718) | comp-central call 4 | - |

## 3. P04 Barking: 1657 still gone (day 4); 1455 still sells all three booked windows, 2 days before the first collision (CRITICAL)

**Source:** channel §3, §6; comp-east headline 1-2, 4; occupancy (P04); pricelabs H1, M6.

**What the sections found (channel and comp-east agree on every fact):**
- **Airbnb 1657859794156786222 (synced to Smoobu 3562176) still returns HTTP 410**: channel 07:02:26Z; comp-east 06:57:41Z (twice) and 07:10:37Z / 07:10:39Z. Fourth day gone. **In 0 of 46 channel P04 searches, 0 of 26 targeted and 0 of 137 wide comp-east searches.** Who removed it and why: NOT CHECKED. PriceLabs prices for 3562176 reach Booking.com only.
- **1455876748739910219 (unsynced) returns HTTP 200** (4.69 from 26 reviews; sleeps 6; not Superhost). P04's only live Airbnb listing.
- In Smoobu the P04 stays 27 Dec-4 Jan, 15-18 Jan and 21-26 Jan are intact; no P04 block was added (occupancy).

**1455 on sale over all three booked windows (t-p04-doublebook, day 62): totals identical to 30 Dec**

| Stay | channel (2 and 4 search guests, incl. cleaning; 06:59:59-07:01:17Z) | comp-east (0.15 km box, 4 adults; 06:57:42-06:58:17Z) | Booked nights it overlaps |
|---|---|---|---|
| **2-5 / 2-4 / 3-5 Jan** | £599.41 / £451.77 / £419.64 | £600 / £452 / £420 | **2-3 Jan: the last two nights of the in-house 27 Dec-4 Jan Airbnb stay; a sale collides on the night of 2 Jan, 2 days from now** |
| 15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan | £543.57 / £542.80 / £402.81 / £404.34 / £539.75 | £544 / £543 / £403 / £405 / £540 | 15, 16, 17 Jan (Airbnb stay) |
| **21-26 Jan (the Booking.com stay)** | **£828.90** | **£829** | 21-25 Jan (Booking.com, room £443.81) |
| 21-24 / 22-25 / 23-26 / 24-27 Jan; 21-23 / 22-24 / 24-26 Jan; 19-22 / 20-22 / 25-28 Jan | £548.92 / £547.39 / £543.56 / £541.27 | £544 (23-26); £405 / £408 / £399; £544 / £403 / £543 | inside or touching 21-25 Jan |
| 18-21 Jan (open gap) | £541.28 | £542 | none; Smoobu £478 at min 2 |
| 4-7 / 12-15 / 26-29 Jan (open; control) | £561.16 / £545.10 / £542.80 (was £567.51) | £562 / - / £543 | none |

- **Checkout was not run, so the double sale is NOT VERIFIED** (search cards plus a room page that loads). 1455 still sells 2-night stays against the P04 minimum of 3.
- **Call (row 1, unchanged, now 2 days from the first collision):** block 1455 on **2-4 Jan, 14-20 Jan and 21-26 Jan today** (nights 2, 3, 14-19, 21-25 Jan); then find why 1657 is gone, check its stays are intact on Airbnb, relist it if that was a mistake and confirm the Smoobu link to 3562176; then unlist 1455 or map it. 14-20 Jan (comp-east's set, kept from yesterday's conflict 13) protects the 18-20 Jan gap too.
- **P04 `rate_leak` -19.6% -> -29.5% is not real** (no booking; PriceLabs raised the reference on sold nights; -24.8% incl. VAT; channel §2).

## 4. PriceLabs refresh (t-pl-push-1811, day 44): P14 is fine; P12's calendar is the open item

**Source:** pricelabs (waves, M1, M2, morning wave); occupancy; channel §1; comp-east.

| Item | Today | Reading |
|---|---|---|
| **P14** | Pushed **31 Dec 06:52:33Z**, 23h53m38s after 30 Dec 06:58:55Z | **Not stale.** Smoobu £536 = PriceLabs on 60 of 60 open nights |
| **P12 calendar** | last refresh **30 Dec 07:26:54Z**; 20 Jan-19 Feb still Booked (ADR £82.02); next_30 53% / next_60 63% at the about 07:08-07:13Z read | **Stale on the cancellation (section 1; t-p12-plcal-3112).** Push crosses 24 h at 07:26:55Z; whether the next refresh picked up the cancellation: NOT CHECKED |
| **P12 sync** | **Yesterday's £398 gap is closed:** Smoobu = PriceLabs on 14-19 Jan (£1,258; Smoobu was £1,141) and 20-27 Feb (£1,909; was £1,714) | the 30 Dec 07:26:55Z push delivered it (pricelabs M2; comp-east) |
| Wave (b) | refresh then push within 1 s, no save | trigger NOT CHECKED (row 22 question to PriceLabs) |
| Over 24 h | P09 24h04m59s (handback, 0 open); Vrbo P11 46h52m between visible pushes (a 30 Dec push NOT CHECKED); **P02 Vrbo last push 24 Feb 2026 (309 days)** | intentional block (t-p02-vrbo) |

- **Sync elsewhere is clean:** 0 open nights over £2 on P12 (24), P11 (49), P13 3064856 (58), P05 (39), P14 (60), P06 (19), P20 (32), P04 (49). Unverifiable: 3090701, SEG, EW13, EW19 (no Smoobu column), P03 (Channex).
- **What to ask PriceLabs support (row 22):** what triggered the 30 Dec 08:32-08:55Z refresh + push on exactly the nine listings saved the night before; whether a cancellation triggers a refresh (P12 did not refresh after 08:36:53Z); each listing's scheduled refresh time; whether Sync Now / Refresh All are logged.

## 5. Engine moves overnight (not edits): -£1,225 on open nights; OBA now deeper on P13 and new on P20, P06 and EW13 February

**Source:** pricelabs H2, H3; market §2 (`reason` SEG 4 Jan, P11 12 Jan, P04 12 / 14 Jan, P13 5 Jan, P20 16 Jan, P05 24 Apr); comp-central (`reason` P06 21 Jan, EW13 8 Feb, SEG 8 Jan); comp-east (P20 22 Jan, P04 14 Jan); comp-west (P20 24 Jan).

**Unlogged engine moves 30 -> 31 Dec on open nights: -£1,225 list** (pricelabs H3; no save, so all engine, mostly the 30 Dec 08:32-08:36Z refresh): **EW13 -£253** (8-27 Feb -£10 to -£14 a night; 28 Feb £199 -> £179); **P20 -£208** (16 Jan £300 -> £267; 22-29 Jan -£18 to -£25 a night); **P06 -£178** (21-28 Jan -£24 to -£27 a night); P13 3090701 -£145 / 3064856 -£102 (**14 Jan £150 -> £131**); **P04 -£118 (14 Jan £145 -> £115)**; SEG -£88; P12 -£60; P05 -£59; P11 -£27 (30 Jan £220 -> £194); EW19 +£13; P14 £0. 28 Feb fell on most listings (far-edge step; inference). **Smoobu holds all of these.**

**OBA (t-pl-1819dec-0412), `reason` reads today:**

| Listing / night | Chain | Market on the night | Reading |
|---|---|---|---|
| **SEG** 4 / 5 / 8 Jan | uncustomized 344 -> **OBA -20%** 275 -> DSO -8% **253** (5 Jan £243, 0.74x; 8 Jan base 450, OBA -20%, DSO -8% -> £243) | NW8 3-BR 4 Jan **+12.4** vs STLY | against the market; £48 under P50 |
| **P11** 5 / 12 Jan | 12 Jan uncustomized 195 -> **OBA -20%** 156 -> DSO -10% **140** (5 Jan £146, 0.72x) | Camden 12 Jan **+4.5** (Masters) | against the market; £17 under P25 |
| **P04** 12 / **14 Jan** | 12 Jan 162 -> OBA -20% 129 -> DSO -15% 110; **14 Jan 169 -> OBA -20% 135 -> DSO -15% 115 (was 145: yesterday OBA 0% from 14 Jan)** | Barking 12 Jan -7.1; **14 Jan +10.6 (EAG360, ExCeL)** | **14 Jan is now missed compression (£13.4)**; the OBA band reaching 14 Jan fits it moving into 0-15 days (inference) |
| **P13 3064856** 5 / 14 Jan | **5 Jan 212 -> OBA -30% 148 -> Booking Recency -5% 140 -> DSO -10% 126**; 14 Jan OBA -30%, recency -5%, DSO -10% -> £131 (0.60x) | SB 6-13 Jan **+6.6 to +13.9**; January +9.7 | **OBA is -30%, not the -20% the open action stated** (first P13 reason read; earlier figures were inference). The Aggressive 0-15-day step at 10% occupancy. 3090701 NOT CHECKED |
| **P20** 16 / 22 / 24 Jan | **new OBA -10%**: 16 Jan 247 -> **Orphan -20%** 198 -> OBA -10% 178 -> DSO +50% **267**; 22 Jan 259 -> 234 -> 210; 24 Jan 236 -> 213 -> 192 | CW 16 Jan 17.0% (+0.4); 17-27 Jan -2.0 | Reyhan's -10% on 17-27 Jan now stacks with OBA -10% |
| **P06** 21 Jan | 265 -> **OBA -10%** 238 -> DSO -5% **226** (was 253) | Marylebone 21-30 Jan +1.1 to +9.1 | numbers only |
| **EW13** 8 Feb | 219 -> **OBA -10%** 197 -> DSO -5% **187** (was 198; previous about -5%, inferred) | N1 Feb -14.2 | **an OBA cut on a listing at 67% vs a 26% market** (comp-central) |

- **OBA setting** (`get_customizations`): still **"Aggressive"** on P04, P05, P20 and P13 3064856 (0-15 days -30% at 10% occupancy to 0% at 100%; 16-30 days -20% to +10%; 31-60 days -15% to +20%).
- **Reading:** the OBA reads our own occupancy, not our lead over the market. **Ask PriceLabs why** it holds -20% on SEG, P11 and P04 (now through 14 Jan), -30% on P13, and now -10% on P20, P06 and EW13 February when P20 (+33 points) and EW13 (+41 points) lead their markets (row 8).

## 6. Scott Ellis Gardens (3588993, unmapped): still nothing sold into January; do not accept the new recommended base

**Source:** occupancy; channel §4; pricelabs H2, M4; comp-central SEG and call 5; market §1-§2, §4.

- **No sale and no cancellation since 26 Dec** (occupancy, channel, comp-central agree). The 29 Dec-2 Jan stay is in residence. **2-29 Jan: 28 nights open, £6,770, min 3** (occupancy); 2-30 Jan 29 n £7,051 (comp-central); 31 Jan-28 Feb 29 open, £7,743.
- **Next 30 (31 Dec-29 Jan): 2/30 = 6.7%, £802.87** vs NW8 28% (roll: 30 Dec booked left). PriceLabs `occupancy_next_30` shows 10% on its own 30 Dec window. Next 60 2/60 = 3.3%.
- **Price:** Reyhan's 29 Dec rows still live: **2-30 Jan -8% min 3**, **31 Jan-28 Feb -6%**, **March -2%**; OBA -20% under them (4 Jan 344 -> 275 -> 253). **Recommended base 450 -> 433** (listing_data); the 8 Jan reason shows base 450, so it is not applied.
- **Airbnb: exactly 0.720 on every short and 21-night stay** (hidden 0.9 x the 20% Special offer; 4 search guests): 2-23 Jan £3,667.68; **3-24 Jan £3,594.96 = £233.72 below the cancelled 3-24 Jan stay's room £3,828.68** (yesterday £233.00). 28-29-night cards land exactly on 20% (no monthly leak). Booking.com NOT CHECKED (WAF); expected Standard 3-6 Jan **£302 / £291 / £280 / £280**.
- **Where we sit (comp-central):** own cards **kept P0 on every stay except 2-5 Jan (P50 / -8%)**; wider P0-P53; NL 3-bed P25-P50 on every January night except 11 and 25 Jan. 0 reviews vs 4.84 (36). **`recommend(0.10, 0.28)` -> fix-listing on every stay, every set.**
- **market:** NW8 2-6 Jan +3.7 / +6.7 / **+12.4** / +6.3 / +3.5 vs STLY; 31 Jan-13 Feb +0.5 to +15.4 (**7 Feb Chinese New Year +15.4**); 14-18 Feb -7.1 to -10.9; March +8.3.

**SEG, one call (reconciliation; row 6):** comp-central -8% -> -5% (+£230) or 0% (+£613), February 0% (+£494), do NOT accept base 433 (about -£560 to 28 Feb) vs market (£847: 2-30 Jan 0% +£613 and 31 Jan-13 Feb 0% +£234; keep -6% from 14 Feb).
- **2-30 Jan: -8% -> 0%** (£7,051 -> about **£7,664, +£613**). Both sections agree on 0%.
- **31 Jan-28 Feb: -6% -> 0% (+£494, comp-central's figure).** market's "keep -6% from 14 Feb" is not taken: SEG is at kept P0 on February stays (12-16 Feb -29%, half term -31%), so the cut buys nothing the comps reward; NW8's 14-18 Feb weakness is why nothing above 0% is asked.
- **March -2% -> 0%** (NW8 March +8.3; size NOT CHECKED, no March pull).
- **Base: hold 450; do not accept 433** (about -3.8% on every night, about -£560 on the 58 open nights to 28 Feb, estimate; the comps say price is not the constraint).
- **Keep the 20% Special offer; add no offer or cut; leave the SEG OBA until PriceLabs answers (row 8).** Cancellation fee or payout on the 3-24 Jan stay: NOT CHECKED (extranet).
- **The fix is visibility:** first review chance is the New Year stay that checks out 2 Jan. Airbnb cleaning still £165 vs £150 (t-seg-fee-1312, day 19).

## 7. P06 Marylebone (reopening, day 23): numbers only

**Source:** pricelabs C2, H2; comp-central call 3; occupancy; market §2.
- Smoobu "Blocked channel" record still starts 31 Jan 2027; policy lists P06 as blocked with no date. **Day 23, unconfirmed.** The 27 Dec-4 Jan stay is in residence; nothing new sold.
- **19 open nights (4-12 and 21-30 Jan): £4,058** (30 Dec £4,236): **-£178**, almost all from the 30 Dec 08:32Z refresh putting **OBA -10% on 21-30 Jan** (21 Jan £253 -> £226; -£196 there; 4-12 Jan +£18 engine).
- **Floor:** min **185** (Reyhan, 29 Dec 22:07:53Z) binds on no night (lowest £191, 10 Jan). Five nights under the old £200: 6 Jan £199, 7 Jan £198, 10 Jan £191, 11 Jan £196, 12 Jan £198 (**+£18** if restored).
- Numbers only (policy): own Airbnb cards kept P10-P20 (-16% to -38%); NL under P25 on 17 of 19 nights; `recommend` reads raise +5% to +10%; next 30 12/30 = 40.0% vs 34%. Unsellable arrivals: 12 Jan (min 2, £198), **29 Jan (min 3, £245, new in the window)**, 30 Jan (min 3, £229).
- **Decision (row 5):** **(A) Confirm the reopening:** record that P06 is blocked from 31 Jan 2027 only; **state the guest-paid floor (confirm 185 or restore 200)**; confirm or revert Reyhan's -8% / -5% and 11-12 Jan min 2; say whether OBA (-10% on 21-30 Jan) and Booking Recency should act on these nights. **(B) Revert:** re-block the unsold 4-12 and 21-30 Jan in Smoobu and restore min 200. No P06 price is proposed.

## 8. P11 Camden: nothing new; 3-14 Jan still -10%; back to -5%

**Source:** occupancy (P11); comp-central P11 and call 4; market §1-§4; pricelabs H2.
- **Forward:** next 30 **6/30 = 20.0%** vs market 31% (Soft). Next 60 12/60 = 20.0%. **Pace 30: -17 n / -£1,791.31 / -59.6%** (was -53.8%; roll only; STLY incomplete). Pace 90 -51.2%.
- **No P11 save since 25 Dec** (`get_listing_date_overrides`: 3-14 Jan -10%, min 2; 8-9 Jan min 3; last updated 25 Dec 12:26Z). **12 of 12 nights open, £1,718.** OBA -20% (12 Jan £140).
- **Reconciliation (row 19):** comp-central -10% -> -5% on 3-14 Jan (+£96), no Masters premium in the comps, February hold vs market 12-13 Jan 0% (+£31; 12 Jan missed compression £16.4).
  - **Call: -5% on 3-7 Jan (+£40), 8-9 Jan (+£17), 10-14 Jan (+£39) = +£96; February hold.**
  - market's 0% on 12-13 Jan is **not taken**: comp-central finds **no Masters compression in the comps** (10-13 Jan kept £241 vs £262 on 5-7 Jan; NL P50 £196-£204 on 10-14 Jan vs £203-£216 on 3-9 Jan) and `recommend` reads fix-listing on every stay; the market's +4.5 / +4.9 and the £16.4 gap are why the revert to -5% is safe, not a case for more.
- **Unsellable arrivals:** 14 Jan (min 2, £143, before the 15 Jan arrival): min 1; 30 Jan (min 3, £194) and 31 Jan (min 3, £176): 30 Jan min 2, 31 Jan min 1 (row 21; tenth day asked).
- **Chinese New Year Sun 7 Feb (new, verified Visit London):** Camden 20.9% (+11.0 vs STLY); P11 £188 vs F £188.1 (£0.1 under): marginal, no move.
- Gate: t-p11-block2029-2311 (Camden not handed back) is still unrecorded (row 33).

## 9. P05 St John's Wood: still kept P0 on every January stay; Valentine still the wrong way; the April "customization" was a misread

**Source:** occupancy; pricelabs H1; comp-central call 2; market §2-§4.
- **Forward:** next 30 **14/30 = 46.7%** vs 33% (+14). Next 60 22/60 = 36.7%. `quality_premium` **+0.096** (4.74 (43) vs 4.50 (17)). `recommend` **raise +19.6% on every stay from 7 Jan**, capped at the +9.6% quality line (+5% on 4-7 Jan). **Base 580 = recommended 580.** 38 open nights to 28 Feb, £13,519. No booking, no save.
- **Reyhan's 29 Dec saves still live:** 4-7 Jan -20%; 10-11 Jan -10%; 21-28 Jan -20%; 2-3 Feb -12%; 11-25 Feb -8%.

**Reconciliation (one call per range; rows 9, 12, 14):** comp-central (pre-save levels +£402; supported line +£1,098 January and +£537 February incl. 13-14 Feb +10%; kept P0 on every January stay) vs market (£810: 4 / 6 / 7 and 25-28 Jan 0% £550, 25-28 Jan weaker today; 11-15 Feb £260; hold 5 and 21-24 Jan; hold 16-25 Feb).

| Range | DSO today -> proposed | Price today -> proposed | £ list | Which figure and why |
|---|---|---|---|---|
| **4-7 Jan** | -20% -> **0%** | £1,148 -> about £1,435 | **+£287** | comp-central: 4-7 Jan card £285 = **kept P0 / -21%**; market: 4 / 6 / 7 Jan £35-£39 under the 4-BR P25; 0% stays inside the line. market's 5 Jan hold (SJW -6.5) is not taken, as on 29-30 Dec: every 4-12 Jan stay is kept P0 |
| 8-9 Jan | -10% -> **0%** | +£73 | +£73 | comp-central (P0 / -16% to -19%); no contrary call |
| 10-11 Jan | -10% -> **0%** | +£70 | +£70 | comp-central 10-12 Jan £339 = P0 / -17% |
| **21-23 Jan** | -20% -> **-8%** | £1,067 -> about £1,227 | **+£160** | both: comp-central supports -8%; market holds 22-24 Jan (SJW -15.6 / -11.5 / -14.2), so the move stops at -8% |
| **24-28 Jan** | -20% -> **-8%** | 328 / 321 / 328 / 338 / 348 -> about 377 / 369 / 377 / 389 / 400 | **+£249** | **changed from yesterday's 0% on 25-28 Jan.** comp-central's 0% (+£416) rests on kept P0 / -18% to -20%; **market's figures weakened today (SJW 25-28 Jan -1.9 / +2.2 / +4.4 / -1.0, was +2.0 / +6.4 / +8.3 / +0.9) and 24 Jan is -14.2**, so this report takes market's -8% compromise: still a +15% list move, still under the kept median |
| 2-3 Feb | -12% -> **0%** | £679 -> about £771 | +£92 | comp-central 2-6 Feb P50 / -5% (n 2), wider P25 / -11%; no contrary call |
| 11-12 Feb | -8% -> **0%** | +£66 | +£66 | both (SJW +17.0 / +18.0) |
| **13-14 Feb** | -8% -> **+10%** | 395 / 372 -> about 472 / 445 | **+£150** | both: SJW +15.8 / +7.9; England v France 14 Feb (verified); P05 £59-£63 under P50; missed compression 14 Feb **£11.6**; comp-central Valentine kept P0 / -33% (n 2), wider P17 / -8% |
| 15 Feb | -8% -> **+3%** | +£44 | +£44 | both |
| 16-25 Feb | -8% -> **-1%** | +£285 | +£285 | comp-central (half term 15-18 / 15-19 Feb P20 / -23%; NL P25-P50 on every night; `recommend` raise). market's hold at -8% is not taken: the -8% is a move against `recommend`; -1% is the level recognised on 29 Dec |
| **Total** | | | **about +£1,476 list** | every proposed card stays inside the +9.6% quality line |

- **April correction (t-p05-apr-cust-3012: done, moot):** yesterday's "a customization takes about £430 off 24 Apr" was a misread (market §4). **Today's 24 Apr `reason` shows no pricing customization and no DSO** (`pricing_customizations` {}, `dso_flag` 0): base 580 x seasonality -1% x **Demand Factor (Conservative) +59% = 918**. The 1,358 was `price_with_default_discounts` (PriceLabs' defaults), not a cap. **918 / 848 already sit over the SJW 4-BR P75 (876 / 786)** and under P90 (1,220 / 1,127); SJW 4-BR 18-24 Apr +17.5 vs STLY. **Hold; do not discount; only 24-29 Apr can sell (min 5).** That the Conservative demand-factor setting causes the gap is inference (NOT CHECKED).
- **Unsellable arrivals:** 11 Jan (min 2, £312), 27-28 Jan (min 3, £338 / £348), 5 Feb (min 2, £411) (row 21).
- kpi_pack paid-vs-price -5% (£329 vs £347 on 11 nights): roll and reference move, not real (channel §2).

## 10. P13 Shepherd's Bush: OBA -30% in the strongest market in the book; twins still identical

**Source:** comp-west P13; pricelabs H2, H4; channel §8; occupancy; market §1-§4.
- **Forward:** next 30 **3/30 = 10.0%** (market 26%), Soft. **Pace -40.1%** (-6 n / -£506.52; was -31.2%: roll; STLY incomplete). Next 60 3/60 = 5.0%.
- **Market:** Shepherd's Bush 2-BR **January +9.7 vs STLY**; **1-6 Feb +13.4 to +17.6**; SB 19-22 Feb fell 2.1-3.1 overnight. The strongest forward market in the book.
- **Rows live (both twins, unchanged since 29 Dec 22:05:37Z / 22:05:45-46Z):** 3-31 Jan -10% min 3; 1-28 Feb -8% min 3. **Engine on top: OBA -30% and Booking Recency -5%** (5 Jan 212 -> 126). 3064856 3-13 Jan is 124-130, £12-£25 under the 2-BR P25.
- **Twins identical on 16 open nights: 15-29 Jan and 1 Mar** (15-23 Jan £1,381 on each); 3-14 Jan £20-£21 apart. **Airbnb cards identical on 25-28 Jan (£496.53 each, channel) and on 15-18, 16-19, 21-24, 24-27, 27-30 Jan (21-24 Jan £507 / £507, comp-west).** Smoobu: 86 open nights identical incl. every open night 1 Mar-10 May (channel).
- **comp-west** (fix-listing on every priced stay; lead -13 points at 60 days): 3-6 Jan P25 / -11.0% (3064856) and P50 / -1.5% (3090701); 10-13 Jan P33 / -14.0%; **15-18 Jan both £166.33 = P33 / -25.1% vs £222.17 (n 6), or -10.7% vs the flat same-id £186.33 (n 4)**; **21-24 Jan both £169.00 = P0 / -31.0%** (same-id -28%); 24-27 Jan P22 / -6.6%; 28-31 Jan P17 / -13.4%; February P44-P50, -1.3% to +4.3%. The 15-24 Jan medians rose only because different comps were returned (composition).

**Reconciliation (twins distinct, one call per block; rows 16, 17, 20):** comp-west (3-14 Jan 3064856 -8%, 3090701 hold, min 3 -> 2; 15-20 Jan -4% / -5%; 21-24 Jan 0% / -1%; 24-31 Jan -8%; February no deeper cut; EV £18) vs market (£1,348: 3 Jan-12 Feb 0% / -1%, 14-15 Feb +5%).
- **3-14 Jan: comp-west.** 3064856 -10% -> -8%, 3090701 hold -10%, **min 3 -> 2** (5-7 Jan Tue-Thu is still not offered, now 5 days out). market's 0% / -1% (+£156 / +£163) is not taken: 3090701 is already P50, 11% over its line; 3064856 at -8% is P25-P33 above its line; the extra depth today is the OBA (row 8).
- **15-23 Jan: 3064856 -10% -> 0%, 3090701 -10% -> -1%** (+£153 on 3064856). **Stated override of comp-west's -4% / -5% on 15-20 Jan, unchanged from 29-30 Dec:** SB +3.3 to +16.8 vs STLY on these nights; comp-west puts us 12-15% under both quality lines on 15-18 Jan; 21-24 Jan is P0 on every set, where comp-west itself asks 0% / -1%.
- **24-31 Jan: 3064856 -10% -> -8%, 3090701 -10% -> -9%** (+£27; comp-west's level; one point apart keeps the twins distinct).
- **1-12 Feb: back to the pre-save -5% on both** (3064856 +£69). market's 0% / -1% is not taken: comp-west has February at P44-P50 already. comp-west's "restore the pre-save February value (NOT CHECKED)" is answered from the 29 Dec report: -5%.
- **14-15 Feb: +5% on both** (England v France and the half-term Monday; SB +4.4 / +4.0; missed compression 14 Feb £0.3; comp-west: +5% still supported, 15-18 Feb would be P56). **13 and 16-28 Feb: recognise -8%** (SB 13-28 Feb mean -2.0).
- **Total on 3064856 about +£333 list** (one flat; sized on 3064856). **Then untick "copy to children" on 3090701** and keep its rows one point lower where they would otherwise match (t-p13-parent-2712, row 17).
- **Airbnb Monthly still 25% on both (eleventh day on 3090701):** 3-31 Jan **3064856 -£200.60, 3090701 -£212.95** vs policy 20%; 4 Jan-1 Feb -£202.60 / -£213.80 (channel §8). One flat: about £201-£214 per 28-night stay; none on the books (row 18).
- **a-p13-base-0312: keep base 270** (twenty-first day; rec 254 / 258 unchanged).

## 11. P20, P01, P14, P02 / P03 / P07 / P09

**P20 Waterford Court** (occupancy; comp-east; comp-west; market §2, §4; pricelabs H2)
- **Forward: 16/30 = 53.3%** vs 25% (Soft); next 60 29/60 = 48.3% vs 17%. No P20 booking change. DSOs unchanged since 29 Dec 22:08:55Z.
- **Engine (new): OBA -10% now applies** (30 Dec 08:32:25Z refresh): 22-29 Jan fell £20-£25 a night; **16 Jan £300 -> £267** (Orphan -20%, OBA -10% under the +50%). Airbnb shows it: 24-27 Jan £596 (was £639), 16-17 Jan £355 (was £380). Open-night total 1 Jan-28 Feb £7,240 -> £7,032 (comp-east).
- **Comp set:** comp 813089760121939738 delisted (HTTP 410 at 07:10:32Z / 07:10:34Z, comp-east; 06:58:53-06:59:07Z, comp-west). **comp-west replaced it with 1400776055994877540; comp-east with 1268820598406826590.** Both noted; neither set is like-for-like with 30 Dec. comp-east excluding its new comp: 3-6 Jan £254.33 (n 8), 22-28 Jan £271.34 (n 8).

**Reconciliation (one 16 Jan call, one 3-5 Jan call; row 10):** comp-east (3-5 Jan -5% +£70; 6-7 Jan -5% +£23; 16 Jan +50% -> 0% min 1 to the £180 floor -£87; 22-27 Jan 0% +£135; 7-17 Feb 0% +£223) vs comp-west (3-5 Jan 0% and min 3 -> 2; 6-7 Jan -5%; 22-27 Jan 0%; February -2%; hold 16 Jan +50%; EV £190 upper bound) vs market (3-5 Jan 0% +£105; 16 Jan hold at 267, the engine already offsets it; recognise 17-27 Jan -10% and 1-17 Feb -8%).
- **16 Jan: HOLD +50% at today's £267, min 1 kept** (changed from yesterday's 0%). market and comp-west agree: the engine has already taken it from £300 to £267 (Orphan -20%, OBA -10%); **at 0% it would fall to about £178-£180, under the CW 2-BR P50 (£201)**, because 0% also removes the offset; £267 sits at the P75 (£272) on a night CW is 17.0% (+0.4) with aespa at The O2 (verified). comp-east's 0% rests on a 1-night band of n 2 (market P73). Not a missed night.
- **3-5 Jan: -15% -> -5%, min 3 -> 2** (204 / 199 / 191 -> about 228 / 222 / 213, **+£70**). comp-east's size is taken because a comp cut £32 overnight and at 0% the card (about £237) would sit **over** comp-east's 9-comp median (£227.67), outside the "x0.85 line to the median" range P20 is held to (6 reviews). comp-west's 0% lands at its median (£228.20 vs £236.50, n 6) and market's CW +10.7 / +6.3 / +7.4 is stronger today, so -5% is the step both sets support; **min 2 is comp-west's (min 3 shuts out 4-6 and 5-7 Jan inside a 5-night gap that starts in 3 days).**
- **6-7 Jan -10% -> -5% (+£23):** all three agree.
- **22-27 Jan -10% -> 0% (£1,211 -> about £1,346, +£135):** comp-east and comp-west both moved to 0% today: OBA -10% now stacks on the -10% DSO and the cards are **P0 vs £261.67 (n 9) / £253.50 (n 8)**; at 0% they stay P0-P22, 12-17% under the median. market's "recognise -10%" (CW -2.0) is not taken: P20 is 33 points ahead of its market and `recommend` reads raise.
- **7-17 Feb -8% -> -2% (+£167):** comp-west's revert to the pre-save level (half term estimate P36 -> P45). comp-east's 0% (+£223) is not taken: on 29-30 Dec comp-east's own estimate put the half-term stays at or above the median, and **min 4 is the binding issue** (7-10, 12-15, 15-18 Feb not purchasable; t-p20-minstay-2711).
- **Hold:** 28-31 Jan (P33-P57; 29-31 Jan P83), 18-21 Feb (19-22 Feb P55), 20-21 Feb min 2 recognised; 21 Feb min 1 (row 21).
- kpi_pack paid-vs-price -18% (£170 vs £208 on 13 nights): the hidden Airbnb layers and the 22-28 Feb Booking.com stack (carried; rows 7, 28).
- Status: 5.0 (6) vs comp median 4.79 (19) (comp-west, after its swap) / 4.705 (comp-east); Airbnb capacity 6 vs policy 4 (day 43); base 330 vs your 350 (a-reyhan-1312).

| Ref | Item | Today | Evidence | Call |
|---|---|---|---|---|
| P01 | handed back | pushed 31 Dec 05:57:44Z with no save | policy | off the agenda |
| P14 | all nights | **Smoobu £536 = PriceLabs on 60 of 60 open nights**; NYE open at £536 min 3 (the only unsold NYE night in the account); 30 Dec lapsed; 0% booked vs market 24%; 11-15 Jan kept P100 / +142%, Masters 14-17 Jan P100 / +112%; pushed 06:52:33Z (not stale); rec base 531 | occupancy; pricelabs; comp-central | **numbers only; confirm or revert the £536 minimum (a-reyhan-2312, row 19)** |
| P02 / P03 / P07 | blocked | P02 1-BR below P25 on 15 of 60 dates; P03 below the 3-BR P25 on **58 of 60** (n 28, indicative); P07 1-BR band £151.75-£183.75 | intentional blocks | numbers only; **P02 Vrbo copy push on, last push 24 Feb 2026 (309 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5) vs 4.545 (25.5); comps 49956451 / 52679401 / 1501211872839579235 unpriced | numbers only | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H3; channel §7; market §1-§4; comp-central EW and calls 6-7.

- **EW19's 31 Dec-21 Feb (52 n) stay arrives today, intact** (occupancy, channel, comp-central). **The 30 Dec orphan night lapsed unsold** at £339-£344 (min 1; occupancy read £344 at 31 Dec 06:57Z, £339 on 30 Dec).
- **EW13:** in residence to 3 Jan; **3 Jan still a Smoobu "Blocked channel" record** (created 27 Dec 10:15 (Smoobu); author NOT CHECKED); the 4 Jan-8 Feb stay arrives in 4 days.
- Next 30 (31 Dec-29 Jan): **EW13 29/29 = 100%** (3 Jan blocked), **EW19 30/30 = 100%**: both Compressed by class, on long stays sold at 0.68. Next 60: EW13 38/59 = 64.4%, EW19 52/60 = 86.7%.
- **Market:** N1 1-BR 1 Jan 69.0% (-2.1); **February 19.8% (-14.2 vs STLY)**, the weakest cell; March -4.4.
- **Engine:** EW13 February **OBA now -10%** (8 Feb 219 -> 197 -> DSO -5% -> 187; was 198): **-£253 on 21 open February nights** although EW13's next 60 is 67% vs a 26% market (comp-central; row 8).
- **Long stays: the 0.68 leak is unchanged** (channel §7): EW13 4 Jan-8 Feb **-£750.24 exact**; EW19 31 Dec-21 Feb **-£1,183.20 estimate**. Both payouts are fixed. **The next 28-night windows (EW13 8 Feb-8 Mar £5,572, EW19 21 Feb-21 Mar £6,217) are fully open but were not returned in the 28-night searches**, so whether the 0.68 layer still applies is untested (NOT CHECKED; policy expectation 0.80 = £4,457.60 / £4,973.60).

**Reconciliation (rows 13, 24):** comp-central (EW13 8-28 Feb -5% -> 0% +£212, the 23-28 Feb hold withdrawn; EW19 21-28 Feb revert +£99; ask PriceLabs about EW13 Feb OBA -10%) vs market (N1 Feb -14.2 is the weakest market; recognise the EW February / March cuts).
- **EW13 8-28 Feb: -5% -> 0% (£4,029 -> about £4,241, +£212)** (comp-central's figure). On every February stay EW13 is kept P0-P29 / -28% to -33% and wider P31-P47 (below the median); comp-central withdrew yesterday's 23-28 Feb hold because 24-28 Feb is now wider P31 / -18%, 1-bed +3%. The overnight OBA -10% took £253 off these nights with no booking reason. market's N1 -14.2 is why nothing above 0% is taken.
- **EW19 21-28 Feb: -5% recognised (market), comp-central's revert (+£99) not taken.** EW19 sits at the median on the wider set (22-25 Feb P54 / +3%, 24-28 Feb P45 / -4%) with 1-bed +21% / +35%, so the positioning rule does not ask for a revert; N1 21-28 Feb at -10.7 to -20.5 decides.
- **EW13 March -2% and EW19 March -5%: recognised** (N1 March -4.4; outside the comp window).

**Recommended setup (rows 13, 24; a-eaglewharf-0212, day 30)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 3 Jan | blocked in Smoobu | **confirm the block; no price ask** | comp-central call 6 |
| 2 | EW13 8-28 Feb | -5% (Reyhan 27 Dec); OBA -10% | **0%** (+£212); ask PriceLabs about the OBA | comp-central kept P0-P29, wider P31-P47 |
| 3 | EW19 21 Feb-31 Mar -5%; EW13 March -2% | Reyhan 29 Dec | **recognised** | market N1 Feb -14.2, March -4.4; EW19 wider P45-P54 |
| 4 | Minimum price | 150 (Reyhan 16 Dec) | **165** on both (confirm or revert) | the lowest open EW night is above £165 (EW13 28 Feb £179) |
| 5 | 20% Special offer | on (both) | **end on short stays (your call; visible discount)** | every short EW card 0.720 (carried) |
| 6 | Hidden Airbnb layers | 0.9 on short stays; extra 15% on 28+ night stays (0.68) | **remove before the next long stay** (row 7) | channel §5, §7 |
| 7 | Occupancy profile / recency | OBA now -10% in February; recency on; orphan factor | **OBA Market Driven or off; recency off; orphan factor off** (row 8) | comp-central EW13 8 Feb reason |
| 8 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

**`base_price`, min and max changed on no listing** (`listings.csv` 31 Dec = 30 Dec; P06 min still 185). PriceLabs recommended base moved on **SEG 450 -> 433** (not applied; the 8 Jan reason still uses 450) and on the Vrbo copies of P11 (277 -> 284) and P12 (291 -> 299), which now match their parents.
- Base vs bedroom-matched P50 uses **today's `market.csv`** (market §1; P50 moved £2 or less). The open-night average vs P50 is pricelabs M4 (1-30 Jan, on the 30 Dec P50).

| Ref | Base / PL rec (31 Dec) | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 199 | next 30 40.0% vs 17%; **+14.3% vs 2-BR P50 £175**; open average £124.32, -28.6% vs P50; OBA -20% now through 14 Jan; no Airbnb listing carries the price | **Confirm 200 and record, or revert to 220.** Fix the Airbnb listing first (rows 1-2); the levers are the DSOs and the OBA (rows 8, 11) |
| **P05** | **580 / 580** | next 30 46.7% vs 33%; q +0.096; **+2.8% vs 4-BR P50 £564**; open average £323.19, -42.8% vs P50 | **Hold 580 and record it** (a-reyhan-1312). The levers are the -20% DSOs and the OBA (rows 8, 9) |
| P06 | 357 / 357; **min 185** | reopening unconfirmed; **-15.2% vs P50 £421**; open average £213.58, -49.1% vs P50 | **Hold** (numbers only); min 185 vs 200 is part of a-p06-reopen-0912 |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 284 | 20.0% vs 31%; **-1.4% vs P50 £290**; open average £155.88, -46.2% vs P50; fix-listing in January and February | **Hold 286** (rec 284 is within 1%) |
| P12 | 299 / 299 | **+45.1% vs 2-BR P50 £206**; real occupancy 20% / 10% vs 31% / 22% (PriceLabs' 53% / 63% stale); open average £199.21 (-3.3%) | **Hold; handback decision first (row 3)** |
| **P13** | **270** / 254 (3064856), 258 (3090701) | 10.0% vs 26%; **+25.6% vs P50 £215**; open average £143.29 / £152.11, -32.7% / -28.6%; every January night under P25 | **Keep 270 and record it (twenty-first day); a cut to the rec is not supported** (the gap is the DSO + OBA -30% stack) |
| P14 | **565 / min 536** / rec 531 | 0% vs 24%; 60 of 60 at the minimum (special setup) | **Numbers only** |
| P20 | 330 (your 350) / 335 | 53.3% vs 25%; **+32.5% vs P50 £249**; open average £211.67, -14.7% vs P50 | **Conflict: confirm 350 or record 330.** The levers are the DSOs and the OBA (rows 8, 10) |
| Scott Ellis | 450 / **433 (was 450)** | **+15.7% vs 3-BR P50 £389**; next 30 **6.7% vs 28%**; open average £243.14, -37.7%; fix-listing on every stay | **Hold 450; do not accept 433** (about -£560 to 28 Feb, estimate; comp-central). No base cut (section 6) |
| Eagle Wharf 13 | 295 / 301 | +69.5% vs 1-BR P50 £174; next 30 100% (long stay); 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 307 | +69.5% vs P50 £174; next 30 100% (long stay) | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **SEG (one call).** comp-central: -8% -> -5% (+£230) or 0% (+£613); February -6% -> 0% (+£494); do not accept base 433. market: 2-30 Jan and 31 Jan-13 Feb 0% (+£847), keep -6% from 14 Feb. **Call: 2-30 Jan 0% (+£613); 31 Jan-28 Feb 0% (+£494); March 0%; base 450 held.** Why: `recommend` fix-listing supports no move from where SEG stood before Reyhan's two saves; SEG is at kept P0 on February stays too, so market's 14-28 Feb STLY weakness explains not going above 0%, not keeping a cut.
2. **P05 (one call per range; section 9).** comp-central's supported line (+£1,098 January, +£537 February) vs market (£810).
   - **4-11 Jan 0% including 5 Jan (+£430):** comp-central (every 4-12 Jan stay kept P0). market's 5 Jan hold (SJW -6.5) is not taken, as on 29-30 Dec.
   - **21-23 Jan -8% (+£160):** both.
   - **24-28 Jan -8% (+£249), not comp-central's 0% (+£416):** stated override. market's 25-28 Jan figures weakened today (SJW -1.9 / +2.2 / +4.4 / -1.0, from +2.0 / +6.4 / +8.3 / +0.9) and 24 Jan is -14.2; -8% is market's own compromise and the level this report already uses where SJW is at or below STLY.
   - **2-3 Feb 0% (+£92):** comp-central; no contrary call.
   - **February: 11-12 Feb 0% (+£66), 13-14 Feb +10% (+£150), 15 Feb +3% (+£44): both agree. 16-25 Feb -1% (+£285): comp-central** (half term P20 / -23%, `recommend` raise); market's hold at -8% is not taken.
   - **Total about +£1,476 list (rows 9, 12, 14).**
3. **P13 (twins distinct; section 10).** comp-west (3-14 Jan 3064856 -8%, 3090701 hold, min 3 -> 2; 15-20 Jan -4% / -5%; 21-24 Jan 0% / -1%; 24-31 Jan -8%; February no deeper cut; EV £18) vs market (£1,348: 3 Jan-12 Feb 0% / -1%, 14-15 Feb +5%).
   - **3-14 Jan: comp-west** (3090701 already P50, 3064856 above its line at -8%).
   - **15-23 Jan 0% / -1%: market, stated override of comp-west's -4% / -5% on 15-20 Jan** (SB +3.3 to +16.8 vs STLY; we sit 12-15% under both quality lines; 21-24 Jan comp-west itself asks 0% / -1%).
   - **24-31 Jan -8% / -9%: comp-west.**
   - **1-12 Feb: back to the pre-save -5% (neither section's figure):** comp-west asks "restore the pre-save value (NOT CHECKED) or hold -8%"; the 29 Dec report shows the pre-save row was -5%. market's 0% / -1% is not taken (P44-P50 already).
   - **14-15 Feb +5%: market and comp-west agree. 13 and 16-28 Feb: recognise -8%.**
4. **P04 (section 3; row 11).** comp-east (4-14 Jan 0% +£208; 26-31 Jan -15% supported; 1-17 Feb -2% +£200; 18-20 Feb +5% +£77; 21-28 Feb 0% +£118; 18-20 Jan hold price, min for you) vs market (14 Jan 0% +£20; event nights £172: 8-10 Feb 0%, 18-20 Feb +5%, 26-27 Feb 0%; recognise 4-13 Jan -15%). **Call: comp-east's full set (+£603 list).** It contains every market event night (14 Jan, 8-10 Feb inside -2%, 18-20 Feb +5%, 26-27 Feb inside 0%). market's "recognise 4-13 Jan -15%" is not taken: comp-east puts 4-15 Jan 17-18% under the comp median, at or below market P25, below the quality line.
5. **P20 (section 11; row 10).** **16 Jan: hold +50% at £267, min 1** (market and comp-west; at 0% the night drops to about £178-£180, under P50 £201, because 0% also removes the orphan / OBA offset). **3-5 Jan: -5% with min 2** (comp-east's size: at 0% the card would sit over its 9-comp median; comp-west's min 2). 6-7 Jan -5%; **22-27 Jan 0%** (both comp sections); **7-17 Feb -2%** (comp-west; min 4 is the binding issue).
6. **P11 (section 8).** comp-central -5% on 3-14 Jan (+£96) vs market 12-13 Jan 0% (+£31). **Call: -5% on 3-14 Jan; February hold.** comp-central finds no Masters compression in the comps; fix-listing supports nothing above the pre-save -5%.
7. **EW13 / EW19.** comp-central: EW13 8-28 Feb 0% (+£212), EW19 21-28 Feb revert (+£99), ask PriceLabs about EW13 Feb OBA -10%. market: N1 February -14.2. **Call: EW13 8-28 Feb 0% (EW13 is below the median on every February stay, and the OBA cut has no booking reason); EW19 21-28 Feb -5% recognised** (at the median on the wider set; N1 decides). Ask PriceLabs about the EW13 OBA (row 8).
8. **P06 (numbers only).** comp-central: OBA -10% on 21-30 Jan (-£196), £185 floor binds nowhere, £200 floor +£18. occupancy / pricelabs: the same five nights. **Same fact; no price proposed.**
9. **The 30 Dec 08:32-08:55Z wave.** comp-east / comp-west: "the automatic job". pricelabs / market / comp-central: a refresh + push with no save, trigger NOT CHECKED. **This report uses the narrower reading** (no save; trigger NOT CHECKED): Sync Now is not a logged action type, so 0 log entries rule out a save, not a manual refresh.
10. **P20 comp replacement.** comp-west chose 1400776055994877540; comp-east chose 1268820598406826590. **Both kept as each section's set; noted under t-comps.** The P20 medians in each set are not like-for-like with 30 Dec.
11. **P12 open nights.** pricelabs: 24 open nights in the 1 Jan-1 Mar file (55 once the 31 re-open). comp-east: 54 open in the 60-day window, £11,956 Smoobu. occupancy: 24 open in the next 30 (continuing), 115 to 30 Apr. **Same calendar, different windows and sources;** section 1 uses comp-east's Smoobu figure for the 60-day window.
12. **SEG next 30.** occupancy (Smoobu, 31 Dec-29 Jan): 2/30 = 6.7%. pricelabs `occupancy_next_30`: 10% (its window starts at its 30 Dec refresh). **Occupancy's figure is used.**
13. **P13 identical nights.** pricelabs / comp-west: 16 open PriceLabs nights (15-29 Jan, 1 Mar). channel: 86 identical open Smoobu nights (15-29 Jan plus every open night 1 Mar-10 May). **Same fact, longer window in channel.**
14. **P04 nights to block on 1455.** channel and comp-east both: 2-4, 14-20 and 21-26 Jan. **Agreed.**

## Executive summary

1. **P12's Booking.com 20 Jan-20 Feb stay (31 n, £3,051.13) cancelled on 30 Dec (critical).** Nothing commits the flat after the 6 Jan checkout; 54 nights in the next 60 (£11,956) are back on sale on Airbnb and in Smoobu. **Decide the handback today** (day 28): if handing back, block from 6 Jan before a new booking commits it; if continuing, 6-9 Jan 0%, 10-14 Jan -5%, Airbnb Monthly 25% -> 20% (-£350.85 on the 31-night card), and no new DSO on the reopened nights until PriceLabs re-reads its calendar, which still shows them booked (next_30 53% vs a real 20%).
2. **Barking: the first double-booking collision is 2 days away (critical).** Synced Airbnb 1657 is gone for a fourth day; unsynced 1455 still sells 2-3 Jan (the in-house guest's last nights), 15-17 Jan and the Booking.com 21-25 Jan stay, at totals unchanged for ten days. **Block 1455 on 2-4, 14-20 and 21-26 Jan today.**
3. **Nobody has changed PriceLabs since Reyhan's 31 saves of 29 Dec.** All are still live. Two conflict with standing decisions and need your answer today: **P06 floor 200 -> 185** (5 nights under £200, £18) and **P04 18-20 Jan min 2** (revert = min 3).
4. **The engine took another £1,225 off open nights overnight**, mostly in a 30 Dec 08:32-08:55Z refresh + push on the same nine listings (not saves; trigger NOT CHECKED). The OBA is now **-30% on P13** (not -20%), still -20% on SEG / P11 / P04 (now through 14 Jan, an ExCeL event night, missed compression £13.4), and **new -10% on P20, P06 21-30 Jan and EW13 February**, where P20 and EW13 lead their markets by 33 and 41 points. Ask PriceLabs why; set OBA Market Driven on P05, P20 and P04.
5. **Scott Ellis still has nothing sold into January (6.7% vs NW8 28%).** The comps say fix-listing; take January and February back to 0%, keep the offer, and **do not accept PriceLabs' new recommended base of 433**.
6. **Undo the cuts the comps reject (about +£4,220 list across P05 £1,476, SEG £1,107, P04 £603, P20 £395, P13 £333, EW13 £212 and P11 £96; EV about £1,010, upper bound).** P05 is still at kept P0 on every January stay with next 30 at +14 points over market.
7. **Correction:** P05's London Marathon nights carry no customization (yesterday's reading was wrong); 918 / 848 already sit over P75. Hold; t-p05-apr-cust-3012 closes as done (moot).
8. **Decisions still open:** P06 reopening (day 23), the Airbnb hidden layers (day 63, £7,786.48 confirmed), both P13 Monthly 25% (eleventh day) and the twins' parent copy.

**Last 30 nights (1-30 Dec, 14 units with Smoobu history):** occupancy **33.8%**, ADR **£245.31**, RevPAR **£82.94**, revenue **£34,834.26**, **142 nights** (kpi_pack `portfolio_last30`; 30 Dec: 139 / £33,371.11 / 33.1% / £240.08 / £79.46).
- **Reconciliation (occupancy): window roll only.**
  - **30 Nov out: 4 n / £566.29** (P04 £150.99, P06 £171.01, P13 £70.02, P20 £174.27).
  - **30 Dec in: 7 n / £2,029.43** (P04 £134.59, P05 £637.74, P06 £260.62, P11 £280.61, P12 £205.90, P13 £252.29, P20 £257.68).
  - 139 - 4 + 7 = 142; £33,371.11 - £566.29 + £2,029.43 = £34,834.25 (pack £34,834.26, 1p).
  - **Lapsed unsold 30 Dec:** P14 £536 (min 3) and EW19 £344 (min 1, unmapped).
- **Last 365 (31 Dec 2025-30 Dec 2026): 2,335 n, £444,023.35**, occupancy 49.2%, ADR £190.16, RevPAR £93.58 (30 Dec: 2,331 / £442,562.11 / 49.1% / £189.86 / £93.27).
  - 30 Dec 2025 out: 2 n / £433.60 (P11 £229.60, P13 £204.00). 30 Dec 2026 in (excl. P04, null in the pack): 6 n / £1,894.84. 2,331 - 2 + 6 = 2,335; £442,562.11 - £433.60 + £1,894.84 = £444,023.35 (exact). The P12 26-30 Dec 2025 row left the export; its last night had already left the window.

**Next 30 (31 Dec-29 Jan), handback-aware: 63/210 = 30.0%, £12,891.82; ADR £204.63, RevPAR £61.39** (30 Dec: 68/210 = 32.4%, £14,385.24).
- 68 - 6 (30 Dec booked rolled out) + 1 (P05 29 Jan) = 63; 210 - 7 + 7 = 210; £14,385.24 - £1,823.53 + £330.10 = £12,891.81 (computed £12,891.82, 1p).
- **Continuing: 69/240 = 28.7%, £14,127.20** (30 Dec 84/240 = 35.0%; -9 n / -£885.81 from the cancellation on 20-28 Jan).

**Next 60 (31 Dec-28 Feb), handback-aware: 90/391 = 23.0%, £18,226.27; ADR £202.51, RevPAR £46.61** (30 Dec: 96/392 = 24.5%).
- 96 - 6 = 90; 392 - 7 + 6 = 391; £20,049.79 - £1,823.53 = £18,226.26 (computed £18,226.27, 1p).
- **Continuing: 96/451 = 21.3%, £19,461.65** (30 Dec 134/452 = 29.6%; -31 n / -£3,051.13 from the cancellation).
- **Unmapped, not in these totals:** Scott Ellis next 30 2/30 = 6.7% (£802.87); EW13 29/29 = 100%; EW19 30/30 = 100%.

**Pickup since 30 Dec: 0 bookings; 1 cancellation** (P12 Booking.com 20 Jan-20 Feb, -31 n / -£3,051.13, continuing view only). No other change, cancellation or block (mapped and unmapped: SEG 5, EW13 4, EW19 3 records identical). `total_gbp` is room only; cleaning is on top.
- **7 days (made 25-31 Dec, mapped, net of cancellations): 6 bookings / 33 n / £6,619.70** (was 9 / 76 / £13,776.82): -1 / -31 n / -£3,051.13 for the P12 cancellation; P04 15-18 Jan (3 n, £286.87) and P05 29 Apr-8 May (9 n, £3,819.12), both made 24 Dec, left the window. Per unit: P04 1 / 5 / £443.81; P05 1 / 6 / £2,858.79; P06 1 / 8 / £1,030.88; P11 1 / 3 / £370.32; P20 2 / 11 / £1,915.90. **Handback-aware: the same 6 / 33 / £6,619.70.** Unmapped SEG 1 / 4 / £1,605.74 gross, -£2,222.94 net of the 3-24 Jan cancellation (unchanged).
- **Pace (kpi_pack `pace_30`):** **P12 continuing -12 n / -£1,263.11 / -50.6%** (was -1.6%; pace_90 -73.1%, was -2.3%: the cancellation); **P11 -17 n / -£1,791.31 / -59.6%** (was -53.8%: roll); **P13 -6 n / -£506.52 / -40.1%** (was -31.2%: roll). No STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.

## What changed since 30 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): the P12 cancellation reverses yesterday's gain

**Method (unchanged, occupancy):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33; room `total_gbp` from `data/snapshots/2026-12-31/reservations.csv`, joined to the 31 Dec Smoobu pull (0 unmatched); cumulative; handback-aware counts only nights up to each unit's policy handback date.

| Group | Net since the rise (31 Dec) | 30 Dec | Change |
|---|---|---|---|
| **Raised group, continuing** | **+114 n / +£28,705.56** | +145 / +£31,756.69 | **-31 n / -£3,051.13** (the P12 cancellation) |
| **Raised group, handback-aware** | **+104 n / +£26,663.46** | same | none (the cancelled nights were never in this view) |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 42 n / £8,986.55) | **+62 n / +£17,676.91** | same | none |
| Raised, like-for-like, continuing | **+72 n / +£19,719.01** | +103 / +£22,770.14 | -31 / -£3,051.13 |
| Unraised (P02, P08, P10, P14, P20) | **+81 n / +£14,615.47** (P20 +72 / +£13,413.87, P08 +9 / +£1,201.60) | same | none |
| P04 (comparison) | **+68 n / +£8,169.09** | same | none |
| P13 (comparison) | +31 n / +£4,992.51 | same | none |

| Ref | Net since 18 Oct (31 Dec) | Change vs 30 Dec |
|---|---|---|
| P01 | 0 / £0 | none; handed back after 20 Dec |
| P05 | +42 / +£15,258.86 | none |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | -3 / -£244.70 | none (handed back) |
| P11 | +6 / -£322.76 | none |
| P12 | continuing **+21 / +£3,681.84**; handback-aware +11 / +£1,639.74 | continuing **-31 / -£3,051.13** (cancellation); handback-aware none |

- **Reading: hold the bases.** Yesterday's continuing jump was one Booking.com stay at a promotion-stack price (0.416 of Standard); it is gone. P11's net £ is still negative (-£322.76).
- **Context only (occupancy; 74-day windows by `booked_on`, current status):** raised group made 49 bookings / 253 n / £53,345.50 on 19 Oct-31 Dec (**34 / 163 n / £37,736.80 still confirmed**, was 35 / 194 / £40,787.93), vs 98 / 564 n / £119,911.31 on 6 Aug-18 Oct (75 / 421 n / £92,536.82). Not handback-aware and different stay seasons, so this does not isolate the price rise.

### Per property
| Ref | Change since 30 Dec |
|---|---|
| P01 | Handed back; pushed 31 Dec 05:57:44Z with no save |
| P02 | Intentional block; push 31 Dec 00:10:58Z (no save); Vrbo copy last push 24 Feb 2026 (309 days) |
| P03 | Intentional block; Channex push 04:37:44Z (no save); below the 3-BR P25 on 58 of 60 dates |
| P04 | No booking change; **1657 still HTTP 410 (day 4); 1455 still on sale over three booked windows (day 62), 2 days from the first collision**; OBA -20% now reaches 14 Jan (£145 -> £115, EAG360, missed compression £13.4); 18-20 Jan still min 2; rate_leak -29.5% not real; next 30 40.0% |
| P05 | No sale, no save; 29 Dec cuts still live; engine -£59; **24 Apr: no customization (correction; t-p05-apr-cust-3012 done)**; next 30 46.7% |
| P06 | No sale; **OBA -10% now on 21-30 Jan (-£196); 19 open nights £4,058**; min 185 binds nowhere; 5 nights under £200 (£18); next 30 40.0% |
| P07 | Intentional block; pushed 31 Dec 05:57:31Z; numbers only |
| P08 | Handed back; pushed 31 Dec 06:12:42Z |
| P09 | Handed back; pushed 31 Dec 06:19:52Z (24h04m59s, 0 open) |
| P10 | Handed back; pushed 31 Dec 05:57:34Z |
| P11 | No sale; 3-14 Jan still -10% (£1,718); OBA -20%; pace -59.6%; next 30 20.0%; CNY 7 Feb (Camden +11.0) marginal |
| P12 | **Day 28; Booking.com 20 Jan-20 Feb cancelled (30 Dec 08:36:53Z PriceLabs / 09:36:53 Smoobu); 31 nights reopened at £7,017; 54 open in 60 days (£11,956); PriceLabs calendar still shows them booked (53% / 63% vs real 20% / 10%); Airbnb Monthly 25% (-£350.85, new); £398 sync gap closed**; continuing pace -50.6% |
| P13 | No sale; **OBA -30% + Booking Recency -5%** (first reason read); twins identical on 16 nights (15-29 Jan, 1 Mar) and five Airbnb stays; Monthly 25% on both (eleventh day); next 30 10.0%, pace -40.1% |
| P14 | Smoobu £536 on every open night; **pushed 31 Dec 06:52:33Z (not stale)**; 30 Dec lapsed; NYE open (the only unsold NYE night) |
| P15 | Not connected (t-unmapped); comp 1528442618668335413 unpriced |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £135-£208 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | No sale; **engine OBA -10% new (-£208; 16 Jan £300 -> £267; 22-29 Jan -£20-£25 a night)**; comp 813089760121939738 delisted, replaced (two different ids); next 30 53.3% |
| Scott Ellis | No sale into January; **recommended base 450 -> 433 (do not accept)**; OBA -20%; 3-24 Jan Airbnb card £233.72 below the cancelled stay; next 30 6.7% |
| Eagle Wharf 13 | In residence to 3 Jan; 3 Jan still blocked; long stay arrives 4 Jan; **February OBA now -10% (-£253)**; next 30 100% |
| Eagle Wharf 19 | **30 Dec lapsed unsold (£339-£344); 52-night stay arrives today, intact**; next 30 100% |

### Open plan items: status today
| Item | Status 31 Dec (evidence) |
|---|---|
| t-p04-doublebook | **Not fixed, day 62:** 1455 on sale over booked 2-3 Jan (in-house; collision in 2 days), 15-17 Jan and 21-25 Jan; identical totals for a tenth day |
| t-p04-1657gone-2812 | **Not fixed, day 4:** HTTP 410 in two sections at four times; 0 of 209 searches; cause NOT CHECKED |
| a-p12-handback-0412 | **Day 28; the dating stay is cancelled; decide today;** 54 nights on sale |
| t-p12-plcal-3112 (new) | PriceLabs calendar still shows 20 Jan-19 Feb booked (last refresh 69 min before the cancellation) |
| t-p12-monthly25-3112 (new) | P12 Airbnb Monthly 25% (-£350.85 on 20 Jan-20 Feb); only if continuing |
| a-reyhan-3012 | **All 31 saves still live; no answer; P06 min 185 and P04 18-20 Jan min 2 still conflict** |
| a-p06-reopen-0912 | **Day 23, unconfirmed; OBA -10% now on 21-30 Jan** |
| t-seg-cancel-2712 | **No sale; rec base 433 (do not accept);** card £233.72 below the cancelled stay; fee / payout NOT CHECKED |
| a-airbnb-rules | **Day 63;** ledger unchanged £7,786.48 / £10,385.34; 15 of 16; EW 28-night layer untested (not returned in search) |
| t-pl-1819dec-0412 | **Widened: P13 OBA -30%; new OBA -10% on P20, P06 21-30 Jan, EW13 February; P04 -20% now through 14 Jan;** P04 / P05 / P20 / P13 still "Aggressive"; question open |
| t-pl-push-1811 | **Day 44: P14 not stale; none over 24 h; P12 £398 gap closed; 30 Dec 08:32Z wave trigger NOT CHECKED** |
| **t-p05-apr-cust-3012** | **Done (moot):** today's 24 Apr reason shows no customization and no DSO; 918 = 580 x 0.99 x 1.59; the 1,358 was PriceLabs' default-discount price; 918 / 848 over P75; nothing takes £430 off (market §4) |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (eleventh day on 3090701) |
| t-p13-parent-2712 | **Not done;** DSO rows identical to 28 Feb; 16 identical nights; identical cards on five stays |
| a-eaglewharf-0212 / a-reyhan-2112 | Day 30; EW13 8-28 Feb 0% (+£212); floor / offer / mapping; P11 30-31 Jan min stay (tenth day) |
| a-p20-dec-0212 / a-reyhan-1912 / a-reyhan-2011 / a-reyhan-2812 | No save; **16 Jan now held (engine already at £267)**; 3-5 Jan -5% min 2; 22-27 Jan 0% |
| a-reyhan-2012 / a-reyhan-1612 | Not reverted; P05 / P04 / P13 rows as sized today |
| a-discount-cut | **No cut removed;** P11 3-14 Jan -10% -> -5% (+£96) |
| t-feb-compression-2312 | P13 14-15 Feb +5% kept; P05 / P04 February inside rows 12, 14, 11 |
| t-gapfill-2012 | **P12 19 Jan gone (20 Jan arrival cancelled); P06 29 Jan new in the window;** others carried |
| t-rateleak-vat-3012 | **Add: drop stays Smoobu marks cancelled** (PriceLabs lags; P12) |
| t-comps | **P20 comp delisted; two different replacements** |
| a-bcom-cancel | **New cancellation to read: P12 20 Jan-20 Feb** (fee / payout) |
| a-tidy | Smoobu clock: today's record supports UTC+1; P06 min 185 vs info pack 200; pagination fault day 35 |

- **Closed today: 1** (t-p05-apr-cust-3012, moot on today's reason read). No other open item is fully fixed or moot.
- **New today: 2.** **t-p12-plcal-3112** (PriceLabs P12 calendar still holds the cancelled 31 nights as booked; check after the next refresh; no DSO on them until then) and **t-p12-monthly25-3112** (P12 Airbnb Monthly 25% -> 20%, conditional on continuing). Every other new fact belongs to an open item: the cancellation to **a-p12-handback-0412** and **a-bcom-cancel**; the OBA moves to **t-pl-1819dec-0412**; the 30 Dec wave to **t-pl-push-1811**; the P04 14 Jan event night to **a-p04-dec-0912**; the comp swap to **t-comps**; the rate-leak artefact to **t-rateleak-vat-3012**; SEG base 433 to **t-seg-cancel-2712**. No done, dismissed or dropped id was reused; both new ids were checked against the 204-id list (0 matches).
- **Open: 69** (68 - 1 + 2).

## Actions - 2026-12-31

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (the P04 double-booking exposure and the missing listing, P12, Reyhan's 29 Dec saves, P06, Scott Ellis, the hidden layers, the OBA). The rest follow by expected monthly £, then questions.

**Expected effect** = £ list change on open nights x the observed channel factor x the flat's booked share (Smoobu 31 Dec, handback-aware). These are upper bounds; elasticity is not measured. Formula and figures: `/tmp/claude-0/s/091863761857/scratchpad/strategy31/ev.py`.
- **Channel factors** (channel §5, §9; comp-west 33 of 33 card fits):
  - Airbnb **0.765** with the night at lead 1-28 (to 28 Jan) and **0.900** at lead 29+;
  - Scott Ellis and Eagle Wharf **0.720**;
  - **P11 (Booking.com only) 0.756** (15-18 Jan booking);
  - **P04: booked share only, Booking.com only until an Airbnb listing carries our prices again** (rows 1-2).
- **Booked shares** (occupancy 31 Dec):
  - next 30: P04 0.400, P05 0.467, P11 0.200, P13 0.100, P20 0.533, Scott Ellis 0.067, P12 continuing 0.200;
  - next 60: P04 0.200, P05 0.367, P11 0.200, P13 0.050, P20 0.483, Scott Ellis 0.033, EW13 0.644 (EW13's share is its long stay, so its February figure is a loose upper bound).

**Bounds** (`listings.csv` 31 Dec, unchanged): P04 £90-2,000; P05 £150-3,500; **P06 £185-800 (min was 200)**; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; **P14 £536-2,000**; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 24 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P04 | **t-p04-doublebook (critical, day 62): today, block 2-4 Jan, 14-20 Jan and 21-26 Jan on 1455** (nights 2, 3, 14-19, 21-25 Jan). **Booked 2-3 Jan are the in-house stay's last nights: a 1455 sale collides on the night of 2 Jan, 2 days from now.** 15-17 Jan is an Airbnb stay; 21-25 Jan the Booking.com stay. Then **unlist 1455, or map it to 3562176** (26 reviews at 4.69). 1455's 2-night stays break the 3-night rule. | Airbnb host > listing 1455876748739910219 > Calendar; Smoobu > Channel Manager > Airbnb (mapping) | **channel: 2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64; 15-18 Jan £543.57; 21-26 Jan £828.90 (06:59:59-07:01:17Z); comp-east £600 / £452 / £420, £403-£544, 21-26 Jan £829 (06:57:42-06:58:17Z)**; identical to 30 Dec; Smoobu 27 Dec-4 Jan, 15-18 Jan, 21-26 Jan intact (occupancy); checkout not run | Not quantified (exposure: relocation on three booked, paid stays, one with the guest in residence) | Corentin | 2026-12-31 |
| 2 | P04 | **t-p04-1657gone-2812 (critical, day 4): find out why Airbnb 1657859794156786222 is gone; check the 27 Dec-4 Jan and 15-18 Jan reservations are intact on Airbnb; if it was removed by mistake, relist it and confirm the Smoobu Channel Manager link to 3562176.** Then row 1's last step. | Airbnb hosting dashboard > Listings; Airbnb > Reservations; Smoobu > Channel Manager > Airbnb > 3562176 | **channel: HTTP 410 at 07:02:26Z, 0 of 46 P04 searches; comp-east: HTTP 410 at 06:57:41Z / 07:10:37Z, 0 of 26 targeted and 0 of 137 wide**; `listing_data` no channel field on 3562176 | Not quantified (Airbnb was 77.6% of P04's room revenue; no Airbnb listing carries our prices) | Corentin | 2026-12-31 |
| 3 | P12 | **a-p12-handback-0412 (critical, day 28) + t-p12-plcal-3112 (new) + a-bcom-cancel: decide today; nothing holds P12 after the 6 Jan checkout.** **(A) Hand back:** record it in `policy.json handbacks.P12`; **block every night from 6 Jan** (Smoobu "Blocked channel" on 2699998, all channels) **before a new booking commits it**; honour 28 Dec-6 Jan. **(B) Continue:** update `policy.json`, then row 15. **Either way:** after P12's next PriceLabs refresh, check that 20 Jan-19 Feb shows open and priced and re-read next_30 / next_60 (t-p12-plcal-3112); read the cancellation and any fee / payout in the Booking.com extranet. | `policy.json`; Smoobu > Calendar > 2699998; PriceLabs 2699998 > Calendar; Booking.com extranet > Reservations | occupancy: **stay cancelled 30 Dec 08:36:53Z (PriceLabs) / 09:36:53 (Smoobu); continuing next 30 6/30 = 20.0%, pace -50.6%**; comp-east: **54 open nights in 60 days, £11,956, on sale on Airbnb**; pricelabs C1: **calendar last refreshed 07:26:54Z, 20 Jan-19 Feb still Booked (ADR £82.02), next_30 53% / next_60 63% void (real 20% / 10%)** | Not quantified (a decision). Continuing, the 54 open nights list at £11,956 in Smoobu | Corentin | 2026-12-31 |
| 4 | P06 P04 P05 SEG P13 P20 EW13 EW19 | **a-reyhan-3012 (critical): Reyhan's 29 Dec saves, confirm or revert line by line (29 Dec report section 2 table; today's sizes in rows 6, 9-14, 16, 19). Answer today the two that conflict with standing decisions: P06 minimum price 185 (revert = 200; policy intentional block, reopening undecided; row 5) and P04 18-20 Jan min 2 (revert = min 3; hold the price £158 / £158 / £162).** Recognised as following the evidence: EW13 March -2%; EW19 21 Feb-31 Mar -5%; P20 20-21 Feb min 2; P04 26-31 Jan -15%; P13 13 and 16-28 Feb -8%. | PriceLabs 3288517 > Min price; 3562176 > DSO 18-20 Jan min stay; each listing > Date-specific overrides | **pricelabs C2: 0 log entries since 29 Dec 22:11:34Z (control read 31); P06 5 of 19 open nights under £200 (£18); P04 18-20 Jan min 2 in Smoobu (channel §6)**; comp-central call 3 (floor binds nowhere) | Inside rows 5, 6, 9-14, 16, 19 (together about +£4,220 list) | Corentin | 2026-12-31 |
| 5 | P06 | **a-p06-reopen-0912 (critical, day 23) + a-reyhan-3012 (P06): confirm or revert the reopening.** (A) Confirm: record that P06 is blocked from 31 Jan 2027 only; **state the guest-paid floor (confirm 185 or restore 200)**; confirm or revert Reyhan's -8% / -5% and 11-12 Jan min 2; say whether OBA (-10% on 21-30 Jan since 30 Dec) and Booking Recency act on these nights. (B) Revert: re-block the unsold 4-12 and 21-30 Jan in Smoobu and restore min 200. | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > DSO / Min price / Customizations | comp-central: **19 open nights £4,236 -> £4,058 (OBA -10% on 21-30 Jan, -£196); floor binds nowhere; £200 floor +£18**; own cards kept P10-P20; occupancy next 30 12/30 = 40.0% vs 34% | Not quantified (numbers only, policy); restoring 200 lets £18 back | Corentin | 2026-12-31 |
| 6 | SEG | **t-seg-cancel-2712 (critical) + a-reyhan-3012 (SEG) + a-reyhan-2812 (SEG).** (a) **DSO 2-30 Jan -8% -> 0%** (£7,051 -> about £7,664); (b) **31 Jan-28 Feb -6% -> 0%**; (c) **March -2% -> 0%**; (d) **base: hold 450, do not accept the recommended 433**. Keep the 20% Special offer; add no offer or cut; 2 Jan stays min 3. (e) Read the cancelled 3-24 Jan reservation: fee or payout. (f) OBA question to PriceLabs (row 8). | PriceLabs 3588993 > Date-specific overrides / Base; Booking.com extranet > Reservations (Scott Ellis); Airbnb 1823298025501355473 > Special offer | occupancy: **28 open nights 2-29 Jan, next 30 2/30 = 6.7% vs NW8 28%**; channel: **3-24 Jan card £3,594.96 = £233.72 below the cancelled £3,828.68**; comp-central: **kept P0 on every stay but 2-5 Jan; `recommend(0.10, 0.28)` fix-listing; base 433 = about -£560 to 28 Feb**; market NW8 2-6 Jan +3.7 to +12.4, 7 Feb CNY +15.4 | £613 x 0.720 x 0.067 + £494 x 0.720 x 0.033 = **about £41** (upper bound) | Corentin | 2027-01-01 |
| 7 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 63) + t-ew-longstay-1812.** (a) **Read the Airbnb breakdowns of P05 18-24 Apr (0.765) and P20 17-22 Jan (0.850) first**, then P05 29 Apr-8 May, P04 15-18 Jan, EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan. (b) Read the Smoobu Airbnb Default pricing rules on 3166592, 3547481, 3562176, 3288517, 2699998, 3064856, 3090701, 3588993, 3593000, 3593001. (c) Then remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%; on EW13 / EW19 stop any last-minute rule on 28+ night stays. Keep visible weekly 15% / monthly 20%. Change nothing until (a) is read. **EW19 arrived today, EW13 in 4 days: their payouts are fixed; the next EW 28-night windows (8 Feb, 21 Feb) are open.** | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules | channel §5: **ledger £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy (no new Airbnb booking)**; today's cards 0.765 inside 28 days (P05, P06, P12, P13 x2, P20), 0.814 straddling, 0.900 beyond, 0.720 SEG; EW long stays -£750.24 exact / -£1,183.20 est.; EW 28-night windows not returned in search (NOT CHECKED) | **£7,786.48 confirmed leak to date** (not a monthly figure) | Corentin | 2027-01-01 |
| 8 | P05 P20 P04 SEG P11 P13 EW13 EW19 P06 | **t-pl-1819dec-0412 (engine layers).** (a) **OBA -> Market Driven (or off) on 3166592 first, then 3547481 and 3562176** (booked 47% / 53% / 40% vs market 33% / 25% / 17%), then 3593000 / 3593001 (EW13 February now -10% at 67% vs 26%), 3064856, 3090701, 3288517 (P06 part of row 5). (b) **Ask PriceLabs support** why the OBA holds at -20% on SEG (4-8 Jan), P11 (5 / 12 Jan) and P04 (12-14 Jan), **-30% on P13 (5 / 14 Jan)**, and **why it newly cut P20 (-10%), P06 21-30 Jan (-10%) and EW13 February (-10%)** with no booking change; which occupancy it reads (blocked nights counted?). **Leave the SEG, P11 and P13 OBA settings until the answer** (all behind their markets). (c) Booking Recency off on 3064856 / 3090701 (-5% in the 5 and 14 Jan `reason`), SEG, EW13, EW19, P11. (d) Orphan factor off on EW; on P20 16 Jan it is already offset by the +50% (row 10). | PriceLabs > each listing > Customizations > Occupancy-based adjustment / Booking recency; PriceLabs support | **`reason`: SEG 4 Jan 344 -> 275 -> 253 (NW8 +12.4); P11 12 Jan 195 -> 156 -> 140 (Camden +4.5, Masters); P04 14 Jan 169 -> 135 -> 115 (Barking +10.6, EAG360); P13 5 Jan 212 -> OBA -30% 148 -> recency 140 -> 126 (SB +6.6 to +13.9 on 6-13 Jan); P20 22 Jan 259 -> 234 -> 210; P06 21 Jan 265 -> 238 -> 226; EW13 8 Feb 219 -> 197 -> 187** (market §2, comp-central, comp-east, comp-west, pricelabs H2); P04 / P05 / P20 / P13 "Aggressive"; engine -£1,225 overnight (pricelabs H3) | Not quantified separately (overlaps rows 6, 9-14, 16, 19; P13 5 Jan alone: the OBA is £64 a night) | Corentin | 2027-01-01 |
| 9 | P05 | **a-reyhan-3012 (P05 Jan) + a-reyhan-2812 + a-reyhan-2012 (P05 January): DSO 4-7 Jan -20% -> 0%** (£1,148 -> **about £1,435**); **8-9 Jan -10% -> 0%** (+£73); **10-11 Jan -10% -> 0%** (+£70); **21-23 Jan -20% -> -8%** (£1,067 -> about £1,227); **24-28 Jan -20% -> -8%** (328 / 321 / 328 / 338 / 348 -> **about 377 / 369 / 377 / 389 / 400**). Min 3 kept (10 Jan min 2 kept). With row 8 (OBA). | PriceLabs 3166592 > DSO | comp-central: **kept P0 on every January stay (-12% to -21%); 4-7 Jan £285 = P0 / -21%; `recommend` raise +19.6%, capped at +9.6%; next 30 47% vs 33%**; market: **4 / 6 / 7 Jan £35-£39 under the 4-BR P25**; SJW 25-28 Jan -1.9 / +2.2 / +4.4 / -1.0 and 22-24 Jan -15.6 / -11.5 / -14.2 (why -8%, conflict 2) | List **+£839** x 0.765 x 0.467 = **£300** (upper bound) | Corentin | 2027-01-01 |
| 10 | P20 | **a-p20-dec-0212 + a-reyhan-3012 (P20) + a-reyhan-2812 (16 Jan) + a-reyhan-2011 + a-reyhan-1912 (P20): DSO 3-5 Jan -15% -> -5% and min 3 -> 2** (204 / 199 / 191 -> **about 228 / 222 / 213**); **6-7 Jan -10% -> -5%** (+£23); **16 Jan: hold +50% at £267, min 1** (changed from yesterday's 0%); **22-27 Jan -10% -> 0%** (£1,211 -> **about £1,346**); **7-17 Feb -8% -> -2%** (+£167); 28-31 Jan hold; 20-21 Feb min 2 recognised. | PriceLabs 3547481 > DSO / min stay | comp-east: **3-6 Jan card P11 vs £227.67 (n 9; a comp cut £32), 22-25 / 25-28 Jan P0 vs £261.67 (n 9); OBA -10% now stacks**; comp-west: **3-6 Jan P0 / -14.7%; 24-27 Jan P0 / -21.6%; at 0% still P0-P22**; market: **16 Jan engine already 300 -> 267 (orphan -20%, OBA -10%); 0% would be about £178, under P50 £201**; CW 3-5 Jan +10.7 / +6.3 / +7.4 (conflict 5) | (3-7 Jan £93 + 22-27 Jan £135) x 0.765 x 0.533 + 7-17 Feb £167 x 0.900 x 0.483 = **£166** (upper bound) | Corentin | 2027-01-01 |
| 11 | P04 | **a-p04-dec-0912 + a-reyhan-3012 (P04) + a-reyhan-1912 + a-reyhan-2012 (P04): DSO 4-14 Jan -15% -> 0%** (11 n £1,181 -> **about £1,389**; includes **14 Jan 115 -> about 135**, EAG360); **18-20 Jan: hold the price** (min stay in row 4); **26-31 Jan: -15% recognised**; **1-17 Feb -10% -> -2%** (£2,255 -> about £2,455); **18-20 Feb -10% -> +5%** (£460 -> **about £537**); **21-28 Feb -10% -> 0%** (£1,062 -> about £1,180). **February and March min 4 -> 3** (P04 rule). | PriceLabs 3562176 > DSO / min stay | comp-east: **4-15 Jan all-in -17% to -18% vs comp median, at or below market P25; 26-31 Jan -7% to +9%; February -10% to -14%; 23-26 Feb -10.6% vs £199 (n 5); `recommend` raise +5%**; market: **14 Jan Barking +10.6 vs STLY, missed compression £13.4 (new); 18-20 Feb +24.4 / +24.0 / +22.4; 26-27 Feb +6.8 / +4.5, missed £18.2 / £16.2**; pricelabs M5: 28 open nights at min 4+ (conflict 4) | £208 x 0.400 + £395 x 0.200 = **£162 upper bound, Booking.com only** until row 2 | Corentin | 2027-01-01 |
| 12 | P05 | **a-reyhan-3012 (P05 February) + a-reyhan-2812 (P05 11-25 Feb): DSO 2-3 Feb -12% -> 0%** (£679 -> about £771); **11-12 Feb -8% -> 0%** (+£66); **16-25 Feb -8% -> -1%** (+£285). Min 3 kept. (13-15 Feb in row 14.) | PriceLabs 3166592 > DSO | comp-central: **2-6 Feb P50 / -5% (n 2), wider P25 / -11%; half term 15-18 / 15-19 Feb P20 / -23%; NL P25-P50 on 11-25 Feb, market 21-29% vs STLY 8-21% on 11-16 Feb**; market: **SJW 11-12 Feb +17.0 / +18.0 vs STLY** (conflict 2) | £443 x 0.900 x 0.367 = **£146** (upper bound) | Corentin | 2027-01-01 |
| 13 | EW13 EW19 | **a-reyhan-2812 (EW13 Feb) + a-reyhan-2112 (EW13 Feb) + a-eaglewharf-0212: EW13 DSO 8-28 Feb -5% -> 0%** (21 n £4,029 -> **about £4,241**). **EW19 21 Feb-31 Mar -5% and EW13 March -2%: recognised.** Ask PriceLabs about the EW13 February OBA -10% (row 8). | PriceLabs 3593000 > DSO 8-28 Feb | comp-central: **8-11 Feb kept P12 / -32%, wider P47; 12-16 Feb P11 / -33%; half term P29 / -33%; 24-28 Feb P0 / -30%, wider P31 / -18%; OBA -10% took -£253 overnight**; EW19 22-28 Feb wider P45-P54, 1-bed +21% / +35%; market N1 February -14.2 (why not more; conflict 7) | £212 x 0.720 x 0.644 = **£98** (loose upper bound: the share is the long stay) | Corentin | 2027-01-01 |
| 14 | P05 | **t-p05-valentine-2211 (day 40) + a-reyhan-3012 (P05 Feb): DSO 13-14 Feb -8% -> +10%** (395 / 372 -> **about 472 / 445**); **15 Feb -8% -> +3%** (+£44). Min 3 kept. | PriceLabs 3166592 > DSO 13-15 Feb | market: **SJW 13 / 14 Feb +15.8 / +7.9 vs STLY; England v France 14 Feb (verified); P05 £59-£63 under P50; missed compression 14 Feb £11.6**; comp-central: Valentine 12-16 Feb kept P0 / -33% (n 2), wider P17 / -8% | £194 x 0.900 x 0.367 = **£64** (upper bound) | Corentin | 2027-01-01 |
| 15 | P12 | **a-p12-hold + t-p12-monthly25-3112 (new) (only if row 3 = continuing).** **6-9 Jan -10% -> 0%** (£782 -> about £869); **10-14 Jan -10% -> -5%** (£939 -> about £991); hold 13-19 Jan and 20-28 Jan / 20-28 Feb -5%; **no new DSO on the reopened 20 Jan-19 Feb until PriceLabs re-reads the calendar** (row 3); **Airbnb Monthly 25% -> 20%**. | PriceLabs 2699998 (+Vrbo copy) > DSO; Airbnb 1414703602412646285 > Pricing > Discounts > Monthly | comp-east: **6-9 Jan card £200.67 = P0 vs £255.17 (n 4); 10-13 Jan P33 vs £222.50 (n 6); 29 Jan-9 Feb cards +7.6% to +12% over the median on rates set while booked; real occupancy reads fix-listing**; channel §1, §8: **20 Jan-20 Feb Airbnb £5,262.75 host side = Monthly 25.0% vs £5,613.60 at 20% (-£350.85)** | Conditional: (£87 + £52) x 0.765 x 0.200 = **£21**; **+£350.85 per 31-night Airbnb stay** (none on the books) | Corentin | 2027-01-01 |
| 16 | P13 | **a-reyhan-1612 (P13) + a-reyhan-3012 (P13) + a-reyhan-2012 (P13), twins distinct.** **3-14 Jan: 3064856 -10% -> -8%, 3090701 hold -10%, min 3 -> 2.** **15-23 Jan: 3064856 -10% -> 0%, 3090701 -10% -> -1%.** **24-31 Jan: 3064856 -10% -> -8%, 3090701 -10% -> -9%.** **1-12 Feb: -8% -> -5% on both** (pre-save). **13 and 16-28 Feb: hold -8% (recognised).** Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | market: **SB January +9.7 vs STLY; 1-6 Feb +13.4 to +17.6; 3064856 3-13 Jan £12-£25 under P25; OBA -30%**; comp-west: **15-18 Jan both £166.33 = P33 / -25.1% (n 6) or -10.7% (same-id n 4), 12-15% under the lines; 21-24 Jan P0 / -31.0%; February P44-P50**; fix-listing on every stay (conflict 3) | (3-14 Jan £34 + 15-23 Jan £153 + 24-28 Jan £17) x 0.765 x 0.100 + (29-31 Jan £10 + 1-12 Feb £69) x 0.900 x 0.050 = **£19** (upper bound; one flat, sized on 3064856) | Corentin | 2027-01-01 |
| 17 | P13 | **t-p13-parent-2712 (high): untick "copy to children" for DSOs on 3090701 and give it its own rows**, then set the row 16 values with 3090701 one point lower than 3064856 on 15-31 Jan and 1 Mar. | PriceLabs 3090701 > Date-specific overrides / parent link | comp-west: **DSO rows identical on every date 31 Dec-28 Feb (updated 29 Dec 22:05:37Z / 22:05:45-46Z)**; pricelabs H4: **16 open nights identical (15-29 Jan, 1 Mar; 15-23 Jan £1,381 each)**; channel: **identical Airbnb cards 25-28 Jan (£496.53 each), 86 identical open Smoobu nights to 10 May**; policy `twin_listings` | Not quantified (policy risk: Airbnb may block duplicates; visible on the cards) | Corentin / Reyhan | 2026-12-31 |
| 18 | P13 | **t-p13-monthly25-0512 (high, eleventh day on 3090701): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25%. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §8: 3-31 Jan **3064856 -£200.60, 3090701 -£212.95 vs 20%**; 4 Jan-1 Feb -£202.60 / -£213.80 | **About -£201 to -£214 per 28-night stay (one flat; none on the books)** | Corentin | 2026-12-31 |
| 19 | P11 P14 | **a-discount-cut (P11) + a-reyhan-2312 (P11, P14): DSO 3-7 Jan -10% -> -5%** (+£40); **8-9 Jan -10% -> -5%** (+£17); **10-14 Jan -10% -> -5%** (+£39). **February: hold.** Gated by row 33. **P14 minimum 565 -> 536 (25 Dec): confirm or revert** (special setup: numbers only); login question (25 Dec: two different IP addresses on one login). | PriceLabs 3064196 (+Vrbo copy) > DSO; PriceLabs 3267077 > Min price; PriceLabs account users | comp-central: **`recommend` fix-listing on every stay (next 30 20% vs 31%); kept P14-P40 / -9% to -16%; NL under P25 on every night 3-14 Jan; no Masters compression in the comps**; market: **12 Jan missed compression £16.4, Camden +4.5** (conflict 6); P14 Smoobu £536 on 60 of 60 | £96 x 0.756 x 0.200 = **£15** (upper bound) | Corentin | 2027-01-01 |
| 20 | P13 | **t-feb-compression-2312: P13 14-15 Feb +5% on both twins** (3064856 176 / 174 -> about 201 / 199; 3090701 about 199 / 195). P05 13-15 Feb is row 14; P04 18-20 / 26-27 Feb is row 11. | PriceLabs 3064856 / 3090701 > DSO | market §3-§4: **SB 14 / 15 Feb +4.4 / +4.0 vs STLY (England v France, verified; half-term Monday)**; missed compression 14 Feb £0.3; comp-west: +5% supported (15-18 Feb P56) | £50 x 0.900 x 0.050 = **£2** (upper bound) | Corentin | 2027-01-01 |
| 21 | P20 P11 P05 P06 | **t-gapfill-2012 + a-reyhan-2112 (P11).** Min stay 1 on the last open night of a run before a check-in (price unchanged): **P11 14 Jan min 1; P11 30 Jan min 2 / 31 Jan min 1 (tenth day); P20 7 Jan, 30 Jan and 21 Feb min 1; P05 11 Jan, 28 Jan and 5 Feb min 1; P05 27 Jan min 3 -> 2.** **P12 19 Jan is gone** (its 20 Jan arrival was cancelled). Not on P04 (policy; 13-14 and 20 Jan), P06 (numbers only; 12, 29, 30 Jan) or P14. **P05 24-28 Apr: do not discount; only 24-29 Apr can sell.** Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy unsellable-arrival table; pricelabs M5 | Not quantified (at most the list of each night: P11 14 / 30 / 31 Jan £513; P20 7 / 30 Jan, 21 Feb £713; P05 11 / 27 / 28 Jan, 5 Feb £1,409) | Corentin | 2027-01-01 |
| 22 | Portfolio P12 | **t-pl-push-1811 (high, day 44).** (a) **Ask PriceLabs support** what triggered the 30 Dec 08:32-08:55Z refresh + push on exactly the nine listings saved the night before (0 log entries); whether a reservation cancellation triggers a refresh (P12 did not refresh after 08:36:53Z); each listing's scheduled refresh time; whether Sync Now / Refresh All are logged. (b) State the rule: fixed time, within 24 h, or once per calendar day. **P14 is not stale** (06:52:33Z, 23h53m38s). P12 £398 gap closed. | PriceLabs support; `policy.json` | pricelabs waves (b), M1, M2, morning wave; comp-east (P12 Smoobu = PriceLabs on 23 nights) | Not quantified (process) | Corentin | 2027-01-01 |
| 23 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan (in residence); EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; carried) | Corentin | 2027-01-01 |
| 24 | EW13 EW19 | **a-eaglewharf-0212 (day 30), rest of the setup.** EW13 3 Jan: confirm the Smoobu block is intended (no price ask). Minimum price 150 -> 165 on both; end the 20% offer on short stays (your call); map 3593000 / 3593001 as P21 / P22. EW19 30 Dec lapsed unsold (£339-£344): no action. | Smoobu > Calendar > 3593000; PriceLabs 3593000 / 3593001 > Min price; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts; `id_map.json` | occupancy: EW19 30 Dec lapsed; long stay arrived; comp-central call 6: 3 Jan block created 27 Dec 10:15 (Smoobu), author NOT CHECKED | Not quantified (setup) | Corentin | 2027-01-01 |
| 25 | P05 | **t-p05-apr-cust-3012: DONE (moot).** Today's 24 Apr `reason` shows **no pricing customization and no DSO**; 918 = base 580 x seasonality -1% x Demand Factor (Conservative) +59%; the 1,358 was PriceLabs' `price_with_default_discounts`, not a cap. 918 / 848 sit over the SJW 4-BR P75 (876 / 786). **Hold; do not discount.** Whether to move P05's demand-factor setting to PriceLabs' default is your call; no evidence asks for it (prices already over P75). | PriceLabs 3166592 > Customizations (read only) | market §4: `pricing_customizations` {}, `dso_flag` 0; SJW 4-BR 18-24 Apr +17.5 vs STLY; P90 £1,220 / £1,127 | None (closed) | Corentin | 2026-12-31 |
| 26 | Portfolio | **t-rateleak-vat-3012 (medium; code task, not made):** in `rm/audit.py` `rate_leak`, gross up Booking.com `booked_adr` by 1.2 (or compare ex-VAT with ex-VAT) **and drop stays Smoobu marks cancelled** (PriceLabs lags; P12). Until then read the P04 / P06 / P11 lines as overstated. | `seeker-estates/revenue/rm/audit.py` | channel §2: **P04 -19.6% -> -29.5% with no booking (booked_price +£21-£23 on sold nights); -24.8% incl. VAT; P11 -22.1% about -6.5% incl. VAT; P12 prices.csv still shows cancelled nights booked** | Not quantified (reporting accuracy) | Corentin | 2027-01-06 |
| 27 | P04 | **a-p04-monthly + t-bcom-minstay-1811.** The P04 21-26 Jan stay (5 n) was priced on the Monthly plan: ask Booking.com why the Monthly plan's 28-night minimum does not bind; confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat; whether Booking.com shows P04 18-20 Jan at min 2. **No Booking.com discount proposed for change.** | Booking.com extranet > Rates & availability > Barking Monthly rate > restrictions; Booking.com support | channel (carried): paid £443.81 = 0.616 of Standard, within 0.13% of the Monthly-plan stack; -£276.19 vs Standard; fourth sign | **About £144 on this stay** (the Monthly -20% part; size only) | Corentin | 2027-01-01 |
| 28 | P12 P11 P04 P20 P06 SEG | **a-p11-bcom-stack + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the **P12 20 Jan-20 Feb cancellation** (who cancelled, fee kept, payout; the Booking.com note on the record mentions a pre-payment with a £51.22 payment charge); price breakdowns of **P11 15-18 Jan (0.655)** and **P04 21-26 Jan**; carried: P20 22-28 Feb (0.754 of Smoobu), SEG 29 Dec-2 Jan (0.713), P06 13-21 Jan, P11 1-7 Feb; the cancelled SEG 3-24 Jan and P12 20-28 Dec records (fee or payout). **Ask whether the Camden January Visibility Booster is on** (15-18 Jan charged 15.0%, policy records 18%). **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Promotions; Rate plans | occupancy / channel §1: **P12 cancelled 30 Dec; Smoobu price-paid "No", no fee element**; channel §11: P11 £64.24 / P04 £60.45 net per £100 Smoobu vs £64.64 on Airbnb at the same lead; WAF 07:02:35Z | Not quantified (size only, policy); P12 payout £0-£3,051.13 at stake (NOT CHECKED) | Corentin | 2027-01-01 |
| 29 | SEG P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 3-6 Jan £302 / £291 / £280 / £280** (yesterday's £299 / £291 / £279 / £280 are stale); P06 13-20 Jan. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §4: 0 of 5 evidenced (WAF 07:02:35Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2027-01-01 |
| 30 | SEG | **t-seg-bcom-1112 + t-seg-fee-1312 (day 19).** Read Room 1770470801 rate-plan restrictions (min stay, min stay from arrival, max stay, min advance, CTA / CTD). Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | channel §12: SEG Airbnb still £165 (+£15); monthly cards Smoobu + £165 | £15 per Airbnb stay (fee); restrictions not quantified | Corentin | 2027-01-01 |
| 31 | P20 | **t-p20-guests-1911 (confirm or revert, day 43).** Capacity 6 on Airbnb vs policy max 4. | Airbnb 1791529331262420081 > Guests | comp-west: Airbnb capacity 6 | Not quantified | Corentin | 2027-01-01 |
| 32 | P11 P20 P13 P04 P12 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec; P20 base 330 vs policy 350; P13 base 270 (rec 254 / 258) not in policy; the twins are £20-£21 apart on 3-14 Jan and identical from 15 Jan. | `policy.json` | pricelabs H4; comp-west | Not quantified (record) | Corentin | 2027-01-01 |
| 33 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 19. | `policy.json` | 15-18 Jan and 1-7 Feb bookings; 24 open nights in the next 30 | Not quantified (decision) | Corentin | 2027-01-01 |
| 34 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule. Live: **3-5 Jan min 3 (row 10 asks 2)**; 6-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; 1-17 Feb min 4; 18-19 Feb min 3; 20-21 Feb min 2; 22-28 Feb min 4. **5-7 Jan, 7-10, 12-15 and 15-18 Feb are not purchasable** while the comps sell them. | `policy.json`; PriceLabs 3547481 | comp-east / comp-west: stays not returned (kept medians £264.50-£281); pricelabs M5: P20 12 open nights at min 4+ inside two months | Not quantified | Corentin | 2027-01-01 |
| 35 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (twenty-first day); the rec 254 / 258 is not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 21-24 Jan P0 at 270 with DSOs and OBA -30%; +25.6% vs P50 £215 | Not quantified | Corentin | 2027-01-01 |
| 36 | P06 P13 P20 | **t-p06-review-2711 / t-p13-review-2311 / a-p20-conversion.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)** and **3090701 4.46 (13)**; read P20's sixth review (5.0 from 6); send review requests after the December stays. | Airbnb > Reviews | comp-central / comp-west / comp-east: comp medians 4.675 / 4.75 / 4.705-4.79 (no rating of ours changed) | Not quantified | Corentin | 2027-01-01 |
| 37 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); P20 17-22 Jan (0.850) and P05 18-24 Apr (0.765 = 0.90 x 0.85) show the same 15% layer; Flexible-test comparison overdue. | Airbnb > Reservations | channel §5 (carried) | **£318.33** identified (inside row 7) | Corentin | 2027-01-01 |
| 38 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? P05 18-24 Apr paid 0.765 = 0.90 x 0.85. | Airbnb P05 > Discounts; Smoobu > Channel Manager > Airbnb > 3166592 | channel (carried) | inside row 7 | Corentin | 2027-01-01 |
| 39 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 7, confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 33 of 33 cards fit 0.765 / 0.900 + £150 | About £87 per 5-night stay (carried) | Corentin | 2027-01-01 |
| 40 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy); last-minute 15%: keep and record, or 0%. Apply the answer to whichever P04 Airbnb listing is live after row 2. | Airbnb > P04 listing > Discounts | channel (carried) | **£244.33 realised** (carried) | Corentin | 2027-01-01 |
| 41 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, 309 days): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M1, M6 | Not quantified (P02 blocked on purpose) | Corentin | 2027-01-01 |
| 42 | Portfolio P20 | **t-comps.** **P20 comp 813089760121939738 delisted (HTTP 410): comp-west replaced it with 1400776055994877540, comp-east with 1268820598406826590**; agree one replacement for both sets (differentiators of 1268820598406826590 NOT READ). P09 49956451 / 52679401 / 1501211872839579235 and P15 1528442618668335413 unpriced. P04 comp 1561622457725657732 differentiators not read. Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-east; comp-west; comp-central (0 replaced); kpi_pack RGI null | Not quantified | Corentin / comp agents | 2027-01-01 |
| 43 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2027-01-01 |
| 44 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried | **£260.30 at stake (not verified)** | Corentin | 2027-01-01 |
| 45 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2027-01-01 |
| 46 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-reyhan-1312 (P05 base 580 = rec; P04 200 vs 220; P20 330 vs 350), t-p20-delivery, a-amenities, a-tidy (Smoobu clock: today's P12 record supports UTC+1; P06 min 185 vs info pack 200; block authors; SEG / EW not in `id_map`; pagination fault day 35), a-titles, t-p05-0609, t-p13-commission, t-unmapped:** carried questions (see JSON for today's status). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried; occupancy; pricelabs M6, M7 | Not quantified | Corentin | 2027-01-01 |

## Top 5 for today
1. **Barking: block 2-4 Jan, 14-20 Jan and 21-26 Jan on the unsynced 1455 now** (day 62). It sells the in-house guest's last nights (2-3 Jan: a collision on the night of 2 Jan, 2 days away), the 15-18 Jan Airbnb stay and the Booking.com 21-26 Jan stay. Then **find out why the synced 1657 is gone (HTTP 410, day 4) and that its stays are intact; relist it if that was a mistake, then unlist 1455 or map it to 3562176.**
2. **P12: decide the handback today (day 28).** The 31-night Booking.com stay cancelled, so nothing holds the flat after 6 Jan and 54 nights (£11,956) are on sale. Hand back = block from 6 Jan before a new booking commits it. Continue = 6-9 Jan 0%, 10-14 Jan -5%, Airbnb Monthly 25% -> 20%, and no new DSO on 20 Jan-19 Feb until PriceLabs re-reads its calendar (it still shows them booked). Read the cancellation / payout in the extranet.
3. **Reyhan's 29 Dec saves (a-reyhan-3012): still all live; answer the two that break standing decisions today:** **P06 minimum 185** (revert = 200; 5 nights under £200, £18) and **P04 18-20 Jan min 2** (revert = min 3; hold the price). Also decide P06's reopening (day 23).
4. **Undo the cuts the comps reject, largest first:** P05 4-11 Jan 0%, 21-28 Jan -8%, 2-3 Feb 0%, 11-12 Feb 0%, 13-14 Feb +10%, 15 Feb +3%, 16-25 Feb -1% (+£1,476 list, EV £510); Scott Ellis January / February / March back to 0% and base kept at 450 (not 433); P04 4-14 Jan 0% and February -2% / +5% / 0% with min 3; P20 3-5 Jan -5% min 2, 22-27 Jan 0%, February -2%, 16 Jan held; P13 15-23 Jan 0% / -1%; EW13 8-28 Feb 0%.
5. **Engine and Airbnb layers:** ask PriceLabs why the OBA is -30% on P13, -20% on SEG / P11 / P04 and newly -10% on P20, P06 and EW13 February (OBA Market Driven on P05, P20, P04); read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns, then the Smoobu rules (day 63, £7,786.48 confirmed); set both P13 Monthly to 20% (eleventh day) and untick "copy to children" on 3090701.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (channel §5, §9; comp-west 33 of 33 card fits): **0.765** with every night inside 28 days (P05, P06, P12, P13 x2, P20); **0.814** on a stay straddling the 28-day line (P06 27-30 Jan); **0.900** at lead 29+ (P20 15-19 Feb); 0.765 at lead 29+ with the visible weekly 15% (P12 1-8 Feb); **0.750 on 28+ night stays at Monthly 25%** (P13 both, **and now P12**); **0.720** Scott Ellis short and 21-night stays; **0.800 on SEG 28-29-night cards** (policy, no leak); 0.680 paid on the EW long stays.
  - **Owner net per £100 Smoobu** (channel §11): Airbnb model £84.50; observed £76.05 / £64.64 / £63.38 / £60.84 at 0.900 / 0.765 / 0.750 / 0.720; EW long stays £57.46; Booking.com model £97.75, **paid on the two remaining new stays £64.24 (P11) / £60.45 (P04)**; the cancelled P12 stay would have netted £40.79 (the P12 31-night Airbnb card nets £63.38); carried P20 22-28 Feb £64.13, SEG £60.63, P06 £52.64, P11 £71.72; Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, weekly stays at exactly 0.85 and monthly at 0.80, by 2027-01-15** (rows 7, 15, 18, 23, 37-39).
- **Engine-side and manual discounts (your direction).**
  - **Manual:** Reyhan's 31 saves of 29 Dec (about £2,817 off the saved ranges) are all still live; nobody has saved since. **Engine:** -£1,225 more on open nights overnight with no save; OBA -30% on P13, -20% on SEG / P11 / P04, -10% on P20 / P06 / EW13 February; Booking Recency -5% on P13; Orphan -20% on P20 16 Jan; OBA "Aggressive" on P04, P05, P20, P13.
  - **Live PriceLabs cuts:** -20% P05 4-7 and 21-28 Jan; -15% P04 4-31 Jan, P20 3-5 Jan; -12% P05 2-3 Feb; -10% P13 3-31 Jan (both twins), P04 1-28 Feb, P20 6-7 and 17-27 Jan, P12 2-14 Jan, P11 3-14 Jan, P05 8-11 Jan; -8% SEG 2-30 Jan, P13 1-28 Feb, P20 15 Jan and 1-17 Feb, P05 11-25 Feb, P06 4-10 Jan; -6% SEG 31 Jan-28 Feb; -5% EW13 8-28 Feb, EW19 21 Feb-31 Mar, P12 15 Jan-28 Feb, P06 11-12 / 21-30 Jan, P04 18-20 Jan; -2% P11 15 Jan-28 Feb, P20 22-28 Feb, P04 / SEG / EW13 March.
  - **KPI:** open-night price lost with no recorded reason. **Target:** only your recorded overrides, Market Driven bands and recency off, by 2027-01-07; **a rule for who may save PriceLabs discounts and when** (rows 4, 8-16, 19).
- **Distribution (the biggest risk in the book).**
  - **P04 has no synced Airbnb listing for a fourth day,** and 1455 sells three booked stays, the first collision 2 days out (rows 1-2). Airbnb was 77.6% of P04's room revenue.
  - **P12: 54 nights back on sale with no decision** (row 3); P06: 19 reopened nights unconfirmed under a £185 floor (row 5).
  - **Unsellable arrivals** (row 21): P11 14, 30, 31 Jan; P20 7 / 30 Jan, 21 Feb; P05 11 Jan, 27-28 Jan, 5 Feb; policy / numbers only: P04 13-14 and 20 Jan, P06 12, 29, 30 Jan. **Target: 0 outside policy by 2027-01-07.**
- **Mid-term (28+ nights) pipeline.**
  - **Every month-long stay this month came at the bottom of its channel's ladder:** the P12 31-night Booking.com stay at £98.42 a night (0.416 of Standard) has now cancelled; EW13 / EW19 at 0.68 on Airbnb. **Scott Ellis 2-29 Jan (28 n) is still entirely open**; its 28-night Airbnb card is exactly policy (0.800). **P12's 31 nights 20 Jan-20 Feb are on Airbnb at 0.750 (Monthly 25%)** if it continues.
  - The same holes exist on **P04 4-14 Jan, P11 3-14 / 18-29 Jan (24 open n), P13 3-29 Jan (27 open n), P05 4-11 / 21-28 Jan**, EW13 8 Feb-8 Mar and EW19 21 Feb-21 Mar (fully open, not returned in 28-night searches), and **P06 4-12 / 21-30 Jan if confirmed (19 n)**.
  - **Play:** stop the hidden Airbnb layers (row 7), set P13 (and P12 if continuing) Monthly to 20% (rows 15, 18), get Booking.com to enforce the Monthly plan's 28-night minimum (row 27), so a 28+ night stay pays about 0.80 of the nightly price on every channel. Add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on SEG, P13 or P04 at 0.80 or better by 2027-01-15. 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.** No booking since 29 Dec; **the 31-night P12 stay cancelled about 16 hours after it was made.** Policy keeps the promotions; **the play is the extranet: the P12 cancellation / payout, the remaining breakdowns and the Monthly-plan minimum (rows 27-28)**. Cancellations 37 / 20 / 17 since 24 Oct (carried; recount NOT CHECKED) plus SEG 3-24 Jan and now P12 20 Jan-20 Feb. **Target:** cancellations under 20% by 2027-01-31; every Booking.com stay matched to its documented promotions.
- **Airbnb monitoring** (made 18-31 Dec vs 4-17 Dec; channel §14): **mapped 5 / 26 n / £314.50 per n vs 6 / 44 / £190.41** (no new Airbnb booking; the per-night rise is the two April P05 stays). **Excluding P05: £136.28 vs £165.78 per night (-17.8%).** All incl. EW: 5 / 26 vs 11 / 149 (the EW long stays made 17 Dec rolled into the prior window; not a demand change). No drop of more than half in bookings (5 vs 6).
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median. **Today:** SEG 2-5 Jan kept P50 / -8%; every other SEG stay kept P0 (-13% to -42%); EW13 February kept P0-P29, wider P31-P47; EW19 22-28 Feb wider P45-P54; EW monthly sold at 0.68.
  - **Target:** -10% or better by 2027-01-07 (rows 6, 13, 24). Then 3 reviews each by 2027-01-31: **the SEG New Year stay (checks out 2 Jan), EW13's stay (checks out 3 Jan) and the EW long stays (EW19 from today, EW13 from 4 Jan) are the first review chances.**
- **Review score** (Airbnb, ours vs comp median; no rating of ours changed today):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.80 (25) |
  | P13 3090701 / 3064856 | 4.46 (13) / 4.21 (14) | 4.75 (17) |
  | P06 | 4.36 (14) | 4.675 (37) |
  | P04 unsynced 1455 (synced 1657 gone) | 4.69 (26) | 4.83 (30) |
  | **P05** | **4.74 (43)** | 4.50 (17) |
  | **P20** | **5.0 (6)** | 4.79 (19) comp-west / 4.705 (22) comp-east |
  | Scott Ellis | 0 reviews | 4.84 (36) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.815 (36) |

  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **The -0.15 quality cap binds** on P12 and 3064856; 3090701 -0.116; P06 -0.126; P04 1455 -0.056. **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its reverts stop at 0% (+10% only on Valentine). **P13, P11, SEG and now P12 (on its real occupancy) read fix-listing: the rating gap and conversion, not price, is what the tool says to fix, and deeper cuts do not address it.**
  - **Fixes:** read and answer the recent reviews (row 36); if 1657 cannot come back, map 1455 to keep its 26 reviews at 4.69 (rows 1-2); send review requests after the December stays (P13, P04, P06, P05, P11, P20, SEG from 2 Jan, EW13 from 3 Jan, EW19 from 21 Feb).
  - **Target:** P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - SEG January / February, P11 January and February, P13 every stay and P12 (real occupancy) are fix-listing in `recommend`; for SEG comp-central's read is visibility (0 reviews, ranking), not price.
  - P13: twins identical on 16 nights and on five Airbnb stays (row 17); min 3 shuts out 2-night stays like 5-7 Jan and 13-15 Feb (row 16). No lift / view amenity is listed (a-amenities).
  - P20: capacity 6 vs policy 4 (row 31); P20 / P04 February stays not offered at min 4 (rows 11, 34); P20 5-7 Jan not offered at min 3 (row 10).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60.** Min 4+ on open nights inside 2 months (pricelabs M5): **P04 28 (row 11)**, P14 27 (special setup), SEG 13, P20 12, P05 3, EW19 2.
  - **P05's April:** at min 5 the only sellable stay around the London Marathon is 24-29 Apr; 918 / 848 already over P75. Hold the price.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). **Target:** 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £60.45-£64.24 on the latest Booking.com stays and £64.64 on the latest Airbnb cards.
- **Event compression** (market §3-§4).
  - **Missed compression** (verified event + compressed night + our price at or below its fortnight): **£86.5 over 10 unit-nights** (30 Dec £83.4 / 12); **£76.8 over 8 excluding the two nights below STLY** (P11 3 Jan £4.7, EW13 14 Feb £5.1). Largest: **P04 26 Feb £18.2 and 27 Feb £16.2 (ExCeL motor shows; row 11 takes 21-28 Feb to 0%)**, **P11 12 Jan £16.4 (Masters; row 19 restores -5%)**, **P04 14 Jan £13.4 (EAG360, new: the 30 Dec refresh dropped it to OBA -20% x DSO -15%; row 11 takes 4-14 Jan to 0%)**, **P05 14 Feb £11.6 (row 14)**, P04 10 Feb £0.5, P13 14 Feb £0.3 (row 20), **P11 7 Feb £0.1 (Chinese New Year, new row)**.
  - **Half term (same test): £38.1 over 6** (30 Dec £51.6 / 7); market-backed remainder £23.5 over 4 (P13 / 3090701 15 Feb £2.9 / £3.4, P05 15 / 16 Feb £10.1 / £7.1).
  - **Higher-than-default list (market): about £3,313** (P13 £1,348 + SEG £847 + P05 January £550 + P05 February £260 + P20 £105 + P11 £31 + P04 £172), before occupancy and channel factors; **not an expected-revenue figure.** The rows above take more on P05 (£1,476), SEG (£1,107), P04 (£603) and P20 (£395), and less on P13 (£333 on 3064856) and P11 12-13 Jan (-5%, not 0%), for the reasons in conflicts 1-6.
  - **Next (verified 31 Dec unless stated):** darts QF / SF 1-2 Jan and final Sun 3 Jan 20:00 (time conflicts with a 19:00 GMT listing); Arsenal v Ipswich 2 Jan; Masters snooker 10-17 Jan; EAG360 ExCeL 12-14 Jan (listing only; Barking 14 Jan +10.6); Anirudh / aespa O2 15-16 Jan; MegaCon and Arsenal v Newcastle 23 Jan; Festival of Genomics 27-28 Jan (no compression); **Chinese New Year, Trafalgar Square, Sun 7 Feb (new; Visit London; Camden +11.0, NW8 +15.4)**; Cisco Live 8-12 Feb; England v France 14 Feb; **half term 15-19 Feb**; Charli XCX O2 19-20 Feb; England v Italy and Arsenal v Fulham 20 Feb (soft); ExCeL motoring shows 26-28 Feb; Tech Show 10-11 Mar; **C2C O2 12-14 Mar, England v Scotland 13 Mar**; London Book Fair 16-18 Mar; MOVE IT 19-21 Mar; Carabao Cup final 21 Mar; Easter holidays from 26 Mar; **TCS London Marathon Double 24-25 Apr**.
  - **UNVERIFIED (dropped from the test today):** N-Dubz, Sarkodie, ENHYPEN, EPS, 100% Optical, RUSH, UFC Fight Night, St Patrick's (14 Mar), the 25-27 Mar O2 acts (not re-read today; removes yesterday's P20 5 / 6 Mar items, which were below STLY anyway); still UNVERIFIED: BLOK3, Jack Whitehall, Arsenal v Liverpool (6 vs 7 Feb), Arsenal "Sabah 27 Jan", UCL knockout dates.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (1-30 Dec, 14 units) | **33.8%** (142 n; 30 Dec 33.1%, 139 n) | at least 68% while ADR rises | 2027-01-31 |
| ADR, last 30 | **£245.31** (30 Dec £240.08) | £205 (met; hold) | 2027-01-31 |
| RevPAR, last 30 | **£82.94** (30 Dec £79.46) | £129 | 2027-01-31 |
| Revenue, last 30 | **£34,834.26** (142 n; window roll: 30 Nov out 4 n / £566.29, 30 Dec in 7 n / £2,029.43) | - | - |
| Last 365 | **2,335 n / £444,023.35** / 49.2%, ADR £190.16, RevPAR £93.58 (30 Dec 2,331 / £442,562.11 / 49.1% / £189.86 / £93.27) | - | - |
| Booked next 30 (Smoobu, occupancy) | **30.0%** (63/210, £12,891.82) handback-aware (30 Dec 32.4%); continuing **28.7% (69/240, £14,127.20)** (30 Dec 35.0%) | each unit at least market + 10 pts | 2027-01-15 |
| Booked next 60 (Smoobu) | **23.0%** (90/391, £18,226.27; 30 Dec 24.5%); continuing **21.3% (96/451, £19,461.65)** (30 Dec 29.6%) | at least market + 10 pts | 2027-01-31 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£204.63 / £61.39**; next 60 £202.51 / £46.61 | RevPAR up with occupancy held | 2027-01-15 |
| Pickup | **0 bookings since 30 Dec; 1 cancellation (P12 31 n / £3,051.13, continuing only)**; 7-day mapped net **6 / 33 n / £6,619.70** (30 Dec 9 / 76 / £13,776.82); handback-aware the same | at least 10 bookings a week, net positive | 2027-01-07 |
| P04 forward | **40.0% (12/30), Soft** vs market 17%; no synced Airbnb listing (day 4) | 60%+ | 2027-01-15 |
| P05 forward | **46.7% (14/30), Soft** vs 33% | 65%+ | 2027-01-15 |
| P11 forward | **20.0% (6/30), Soft** vs 31%; pace 30 **-59.6%** (STLY incomplete) | at least market + 10 pts | 2027-01-15 |
| P13 forward | **10.0% (3/30), Soft** vs 26%; pace **-40.1%**; SB January +9.7 vs STLY | 3-29 Jan at least market + 10 pts | 2027-01-15 |
| P20 forward | **53.3% (16/30), Soft** vs 25%; next 60 48.3% | 60%+ at ADR not below P25 | 2027-01-15 |
| P06 (reopened) | **12/30 = 40.0%** vs 34%; 19 open nights £4,058; **min 185**; 5 nights under £200 (£18); unconfirmed (day 23) | decision recorded | 2026-12-31 |
| P12 (handback decision) | **handback-aware: no inventory; continuing 20.0% (6/30), pace -50.6% (30 d) / -73.1% (90 d)**; stay cancelled; 54 nights on sale; PriceLabs calendar stale (53% / 63%) | decision recorded; PriceLabs calendar re-read | 2026-12-31 |
| Scott Ellis forward (unmapped) | **6.7% (2/30, £802.87)** vs NW8 28%; no sale into 2-29 Jan | 3-9 Jan sold without a further cut; fee / payout read | 2027-01-07 |
| Eagle Wharf forward (unmapped) | **EW13 100% (29/29); EW19 100% (30/30)** (both on long stays at 0.68) | next 28+ night stay at 0.80 | 2027-02-08 |
| Lapsed unsold | 30 Dec: mapped P14 £536; unmapped EW19 £344. **Tonight (NYE) open: P14 £536 (min 3) only** | 0 avoidable | 2027-01-07 |
| 18 Oct raised flats, net since rise | **+114 n / +£28,705.56 continuing (was +145 / +£31,756.69); +104 / +£26,663.46 handback-aware (unchanged)**; like-for-like +62 / +£17,676.91 and +72 / +£19,719.01; **P04 +68 / +£8,169.09**; P13 +31 / +£4,992.51; unraised +81 / +£14,615.47 | positive without P05 and reopened P06 | 2027-01-31 |
| Booking.com since 24 Oct | **37 / 20 / 17** (carried; recount NOT CHECKED) + P12 20 Jan-20 Feb cancelled 30 Dec | under 20% cancelled; every open night sellable | 2027-01-31 |
| Booking.com paid vs Smoobu (new stays) | **P04 0.711 (£60.45 net per £100); P11 0.756 (£64.24)**; P12 0.480 (cancelled); carried P20 0.754, SEG 0.713, P06 0.642, P11 1-7 Feb 0.844 | size recorded per promotion | 2027-01-07 |
| Booking.com markup applied | **NOT CHECKED (WAF 07:02:35Z); 0 of 5 evidenced** | x1.15 on every flat | 2027-01-07 |
| Airbnb hidden layers | **£7,786.48 confirmed / £10,385.34 incl. estimates, day 63** (unchanged); 15 of 16 post-21 Oct bookings below policy | 1.00x before visible discounts; weekly 0.85; monthly 0.80 | 2027-01-15 |
| Airbnb Monthly discount | **25% on both P13 listings (eleventh day on 3090701) and on P12** | 20% (policy) | 2026-12-31 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2027-01-07 |
| Manual saves since 30 Dec 00:00Z | **0** (Reyhan's 31 of 29 Dec still live, none confirmed or reverted) | each confirmed or reverted | 2026-12-31 |
| Engine layers | **OBA -30% P13; -20% SEG / P11 / P04 (to 14 Jan); -10% P20 / P06 21-30 Jan / EW13 Feb; Booking Recency -5% P13; P04 / P05 / P20 / P13 "Aggressive"; -£1,225 overnight** | £0 where the flat is ahead of its market (Market Driven, recency off) | 2027-01-07 |
| PriceLabs refresh | **t-pl-push-1811 day 44: P14 not stale (23h53m38s); none over 24 h at the snapshot; 30 Dec 08:32Z wave trigger NOT CHECKED; P12 calendar not refreshed since before the cancellation** | rule decided; trigger explained; 3 clean mornings | 2027-01-07 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights over £2 anywhere checkable** (P12 £398 gap closed); 3090701 / SEG / EW / P03 unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 16 nights (15-29 Jan, 1 Mar); identical Airbnb cards 25-28 Jan (£496.53) and on five stays** | always different (policy) | 2026-12-31 |
| Unsellable nights (next 60) | **0 orphans; 11 unsellable arrivals outside policy / numbers-only nights** (P11 14, 30, 31 Jan; P20 7 / 30 Jan, 21 Feb; P05 11 / 27 / 28 Jan, 5 Feb) (+ P04 13-14 and 20 Jan policy; P06 12, 29, 30 Jan numbers only) | 0 outside policy | 2027-01-07 |
| Barking listing risk | **Synced 1657 gone (HTTP 410, day 4); unsynced 1455 sells booked 2-3 Jan (in-house; collision in 2 days), 15-17 Jan and 21-25 Jan (day 62)** | one synced P04 Airbnb listing; 0 booked nights on sale | 2026-12-31 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2027-01-07 |
| Eagle Wharf / SEG card vs like-for-like | **SEG kept P0 on every stay but 2-5 Jan (P50 / -8%); 3-24 Jan £233.72 below the cancelled stay; EW13 February kept P0-P29, wider P31-P47; EW monthly 0.68** | -10% or better; no card under the floor | 2027-01-07 |
| Missed compression | **£86.5 / 10 unit-nights** (£76.8 / 8 market-backed); half term £38.1 / 6 (£23.5 / 4 market-backed) | under 5 nights and under £30 | 2027-01-15 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2027-01-15; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.84; P20 5.0 (6); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2027-01-31 |

## Data gaps (get the data)
1. **P12 cancellation:** who cancelled, any fee kept and any payout: NOT CHECKED (Smoobu has no fee element and price-paid "No"). Which clock is right (PriceLabs 08:36:53Z vs Smoobu 09:36:53): NOT CHECKED. Source: Booking.com extranet > Reservations (row 28); Smoobu support (a-tidy).
2. **P12 PriceLabs calendar:** whether P12 refreshed after 07:26:55Z and re-opened 20 Jan-19 Feb: NOT CHECKED (last read about 07:08-07:13Z). P12 OBA setting NOT CHECKED, so how far the reopened-night prices move after a refresh is unknown. Source: PriceLabs 2699998 > Calendar / Customizations (rows 3, 15).
3. **P04 Airbnb:** why 1657859794156786222 returns HTTP 410 (unlisted, snoozed, suspended or removed, and by whom), and whether the 27 Dec-4 Jan (in residence) and 15-18 Jan reservations are intact on Airbnb: NOT CHECKED. 1455's checkout step was not run, so its bookability is NOT VERIFIED; its fees, discounts and own bookings (not in Smoobu): NOT CHECKED. Source: Airbnb hosting dashboard > Listings and Reservations; 1455 calendar; Smoobu > Channel Manager (rows 1-2).
4. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 07:02:35Z; not retried, not bypassed). Unverified: Standard vs Smoobu (+15%), plan minimums, rate-plan restrictions (Room 1770470801), which plans stacked on P11 15-18 Jan and P04 21-26 Jan, whether the Camden January Visibility Booster is on, whether Booking.com shows P04 18-20 Jan at min 2, the P12 reopened nights, and the SEG 3-24 Jan cancellation fee or payout. Source: Booking.com extranet (rows 6, 27-30).
5. **Airbnb breakdowns:** which layers make P05 18-24 Apr exactly 0.765 and P20 17-22 Jan exactly 0.850: NOT CHECKED. Whether the 0.68 layer still applies to a 28+ night EW stay: NOT CHECKED (EW13 8 Feb-8 Mar and EW19 21 Feb-21 Mar not returned in search). Why P12 10-13 Feb was not returned: NOT CHECKED. Source: Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > Default pricing rules (row 7).
6. **30 Dec 08:32-08:55Z wave:** its trigger (scheduled job, reservation sync or manual Sync Now, which is not a logged action): NOT CHECKED. Source: PriceLabs support (row 22).
7. **OBA:** why it holds at -20% on SEG, P11 and P04, -30% on P13, and newly -10% on P20, P06 and EW13 February; which occupancy it reads; 3090701's OBA; the OBA levels before the 30 Dec refresh on P20 and EW13 (EW13's -5% is inferred). `reason` reads cover a few nights per listing. Source: PriceLabs support; `get_listing_prices` with `reason` (row 8).
8. **P05 demand factor:** that the Conservative demand-factor setting separates 24 Apr's 918 from the default 1,358 is inference (Customizations not read). Source: PriceLabs 3166592 > Customizations (row 25).
9. **Reyhan's March rows** (P04, SEG and EW13 -2%; EW19 -5% to 31 Mar) are outside the 60-night price files and the comp windows: effect NOT CHECKED. DSO lists were re-read today only for P11, P12, P13 (both) and P20 (`get_listing_date_overrides`); others are carried from the 29 Dec log. Source: PriceLabs > Date-specific overrides (rows 4, 6, 13).
10. **Smoobu blocks and touches:** who made the EW13 3 Jan "Blocked channel" record (27 Dec 10:15 (Smoobu)) and why: NOT CHECKED. Source: Smoobu > Calendar > record history; you (row 24).
11. **Other authors not in the data:** who changed 3090701 Monthly 20% -> 25% (and whether P12's 25% was ever set to 20%); whether anyone besides Reyhan uses the PriceLabs login (25 Dec: two different IP addresses on one login; 26, 27 and 29 Dec: one IP address on one login). Source: Airbnb host activity; PriceLabs account users / you (rows 4, 18, 19).
12. **Vrbo** (refused by the network, 403), **Agoda** (not live) and **Direct** (no URL): NOT CHECKED. Whether the P12 / P13 / P11 Vrbo copies are live on Vrbo: NOT CHECKED. The Vrbo +8% and Direct -10% figures are unconfirmed defaults; same-date "direct is cheapest" cannot be tested.
13. **Comps:** thin samples: SEG 3-24 Jan kept n 0, 3-10 Jan n 1; P05 Valentine kept n 2; P05 2-6 Feb kept n 2; P20 16 Jan 1-night band n 2 (comp-east) / n 12 mostly unrated (comp-west); P04 18-21 Jan n 5 and 16-20 Feb n 2; P13 15-24 Jan medians moved on composition only. **P20's replacement comp differs between comp-east (1268820598406826590, differentiators NOT READ) and comp-west (1400776055994877540).** P04 is positioned on a room + £142 estimate (1.00x), an upper bound. EW13 / EW19 NL not re-read today. P09 / P15 comps unpriced. Booking.com comps NOT CHECKED.
14. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace is usable only for P11, P12 (continuing) and P13, where STLY is incomplete; no STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.
15. **Events:** WebSearch summaries of official domains, not full page reads; attendance used only where the organiser states it (London Marathon). Darts final time and some Arsenal kick-off times conflict. UNVERIFIED list in Growth plays.
16. **Window coverage:** `prices.csv` starts 1 Jan (tonight comes from Smoobu); the 180-night floor / ceiling share is NOT CHECKED (60-night files); after 1 Mar own prices exist only for P20, P04, 3064856 and P05 April (market ^ pulls); no SEG / 3090701 / EW / P11 March prices.
17. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped).
18. **Process note:** every PriceLabs call went one per message today; no write, sync or refresh was made. The occupancy analyst and the PriceLabs auditor each used one read-only `get_pms_reservations` call (no guest data copied). Booking.com hit a bot check (not bypassed); Vrbo is refused by the network.
19. **Data hygiene:** kpi_pack `direct_share`, `channel_mix` are null; **kpi_pack `rate_leak_next_30` compares ex-VAT Booking.com revenue with a VAT-inclusive, daily-moving `booked_price` and still counts the cancelled P12 nights (row 26)**; kpi_pack does not check P12 sync (`bounds` null); the info pack (`build/properties.py`, 3 Nov) is out of date (P06 min 185 vs 200); Smoobu pagination fault day 35; **the Smoobu clock offset: today's P12 record (exactly 1 h apart) supports UTC+1, yesterday's P11 record fitted UTC: NOT CHECKED**; the Booking.com 37 / 20 / 17 count is carried, not recounted (a-tidy).

```json
{
 "scoreboard": {
  "note": "Last 30 = 1-30 Dec (kpi_pack); forward from Smoobu 31 Dec (occupancy); handback-aware unless stated; unmapped SEG / EW excluded",
  "items": [
   {
    "label": "Occupancy, last 30 (1-30 Dec, 14 units)",
    "value": "33.8% (142 n; 30 Dec 33.1%, 139 n)"
   },
   {
    "label": "ADR, last 30",
    "value": "£245.31 (30 Dec £240.08)"
   },
   {
    "label": "RevPAR, last 30",
    "value": "£82.94 (30 Dec £79.46)"
   },
   {
    "label": "Revenue, last 30",
    "value": "£34,834.26 (window roll: out 4 n £566.29, in 7 n £2,029.43)"
   },
   {
    "label": "Last 365",
    "value": "2,335 n / £444,023.35 / 49.2% / ADR £190.16 / RevPAR £93.58"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "30.0% (63/210, £12,891.82); continuing 28.7% (69/240, £14,127.20)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "23.0% (90/391, £18,226.27); continuing 21.3% (96/451, £19,461.65)"
   },
   {
    "label": "Forward ADR / RevPAR next 30",
    "value": "£204.63 / £61.39 (next 60 £202.51 / £46.61)"
   },
   {
    "label": "Pickup since 30 Dec",
    "value": "0 bookings; 1 cancellation (P12 31 n / £3,051.13, continuing only)"
   },
   {
    "label": "Pickup 7 days (mapped)",
    "value": "6 / 33 n / £6,619.70 (was 9 / 76 / £13,776.82); handback-aware the same"
   },
   {
    "label": "18 Oct raised flats, net since rise",
    "value": "+114 n / +£28,705.56 continuing (was +145 / +£31,756.69); +104 / +£26,663.46 handback-aware"
   },
   {
    "label": "Pace 30 (STLY incomplete)",
    "value": "P12 continuing -50.6%; P11 -59.6%; P13 -40.1%"
   },
   {
    "label": "Manual saves since 30 Dec 00:00Z",
    "value": "0 (Reyhan's 31 of 29 Dec still live)"
   },
   {
    "label": "Engine moves overnight",
    "value": "-£1,225 on open nights; OBA -30% P13, -20% SEG / P11 / P04, -10% P20 / P06 / EW13 Feb"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£7,786.48 confirmed / £10,385.34 incl. estimates (day 63)"
   },
   {
    "label": "Barking listing risk",
    "value": "1657 gone (day 4); 1455 sells booked 2-3, 15-17, 21-25 Jan (day 62)"
   },
   {
    "label": "Missed compression",
    "value": "£86.5 / 10 unit-nights (£76.8 / 8 market-backed)"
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
   "title": "Carried 31 Dec (row 46): before Agoda goes live, size its commission against the Booking.com net (latest stays £60.45-£64.24 per £100 Smoobu)",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 63 (row 7): ledger unchanged £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16; read the P05 18-24 Apr and P20 17-22 Jan breakdowns first, then the Smoobu Default pricing rules; EW 28-night windows untested",
   "gbp": 7786.48
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Carried 31 Dec (row 46): free Airbnb fixes (lift P13 / P04 / P12; view / balcony)",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Row 28: new cancellation to read: P12 Booking.com 20 Jan-20 Feb (cancelled 30 Dec 08:36:53Z; fee / payout NOT CHECKED); SEG 3-24 Jan fee / payout NOT CHECKED (WAF 07:02:35Z)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Carried 31 Dec (row 46): deadline passed (20 Nov); no decision recorded",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Row 19: no PriceLabs cut removed; P11 3-7 / 8-9 / 10-14 Jan -10% -> -5% (+£96 list, EV £15); February hold",
   "gbp": 15
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 30 (rows 13, 24): EW19 30 Dec lapsed unsold; EW13 3 Jan block confirm; EW13 8-28 Feb -5% -> 0% (+£212 list, EV £98); EW19 21-28 Feb and March recognised; floor 150 -> 165; offer; mapping",
   "gbp": 98
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Carried 31 Dec (row 46): extra-guest fee setup unanswered",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Row 11: P04 4-14 Jan -15% -> 0% (incl. 14 Jan EAG360, 115 -> about 135); 1-17 Feb -2%; 18-20 Feb +5%; 21-28 Feb 0%; Feb / Mar min 4 -> 3 (+£603 list, EV £162, Booking.com only); 26-31 Jan -15% recognised",
   "gbp": 162
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Row 27: P04 21-26 Jan (5 n) priced on the Monthly plan (0.616 of Standard; about £144 from the Monthly -20%): ask why the 28-night minimum does not bind",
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
   "title": "Day 23 (row 5): reopening unconfirmed; OBA -10% now on 21-30 Jan (-£196); min 185 binds nowhere; 5 nights under £200 (£18); confirm (state the floor) or revert; numbers only",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 28: read the P12 20 Jan-20 Feb cancellation, the P11 15-18 Jan (0.655) and P04 21-26 Jan breakdowns; ask whether the Camden January Booster is on (15.0% charged)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 28 (row 3): the Booking.com 20 Jan-20 Feb stay cancelled; nothing holds P12 after 6 Jan; 54 open nights in 60 days (£11,956) on sale; decide today (hand back = block from 6 Jan)",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Row 15 (only if continuing): 6-9 Jan -10% -> 0% (+£87), 10-14 Jan -10% -> -5% (+£52); no new DSO on 20 Jan-19 Feb until PriceLabs re-reads; conditional EV £21",
   "gbp": 21
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 35: keep base 270 on both twins and record it (twenty-first day; rec 254 / 258 not supported)",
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
   "title": "Row 36: P20 5.0 (6) vs 4.79 / 4.705; read the sixth review; capacity 6 vs policy 4 (row 31)",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 10: P20 3-5 Jan -15% -> -5% min 2; 6-7 Jan -5%; 16 Jan hold +50% at £267 min 1 (changed); 22-27 Jan 0%; 7-17 Feb -2% (+£395 list, EV £166)",
   "gbp": 166
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Row 46: P05 base 580 equals the PriceLabs rec (record it); P04 200 vs 220 and P20 330 vs 350 still to confirm",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Row 16: P13 rows still deepened since 29 Dec; twins-distinct reverts (3064856 list about +£333, EV £19)",
   "gbp": 19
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
   "title": "Row 10: P20 rows deepened on 29 Dec; reverts as sized there",
   "gbp": null
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Rows 9, 11, 16: P05 / P04 / P13 January rows deepened on 29 Dec; not reverted",
   "gbp": null
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Rows 13, 21: P11 30 Jan min 2 / 31 Jan min 1 (tenth day); EW13 February -5% -> 0% on 8-28 Feb",
   "gbp": null
  },
  {
   "id": "a-reyhan-2312",
   "status": "open",
   "prop": "P12 SEG EW13 P20 P06 P11",
   "priority": "high",
   "title": "Row 19: P11 3-14 Jan -10% still live; P14 min 565 -> 536 confirm or revert (numbers only); login question (two different IP addresses on one login, 25 Dec)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2812",
   "status": "open",
   "prop": "P05 P06 P20 SEG EW13",
   "priority": "high",
   "title": "Rows 6, 9, 10, 13: P05 / SEG parts overwritten by the 29 Dec saves; P20 16 Jan +50% min 1 now held; EW13 8-28 Feb -5% -> 0%",
   "gbp": null
  },
  {
   "id": "a-reyhan-3012",
   "status": "open",
   "prop": "P05 SEG P13 P06 P04 P20 EW13 EW19",
   "priority": "critical",
   "title": "Row 4: Reyhan's 31 saves of 29 Dec all still live, none confirmed or reverted (0 log entries since 22:11:34Z); answer today P06 min 185 (revert 200) and P04 18-20 Jan min 2 (revert 3)",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 46: Smoobu clock (today's P12 record exactly 1 h apart supports UTC+1); P06 min 185 vs info pack 200; block authors NOT CHECKED; SEG / EW not in id_map; pagination fault day 35",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Carried 31 Dec (row 46): listing titles unchanged",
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
   "title": "Row 28: Booking.com price breakdowns still unread (P11 15-18 Jan, P04 21-26 Jan; P12 now cancelled)",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "Row 29: screenshot Standard = ceil(Smoobu x 1.15); SEG 3-6 Jan £302 / £291 / £280 / £280; 0 of 5 evidenced (WAF 07:02:35Z)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Row 27: confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 plan minimums; whether Booking.com shows P04 18-20 Jan at min 2",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Carried 31 Dec (row 46): commission charged on cleaning (15.0% of room + cleaning)",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 42: P20 comp 813089760121939738 delisted; replaced by 1400776055994877540 (comp-west) and 1268820598406826590 (comp-east): agree one; P09 / P15 comps unpriced; enable Competitor Listings for RGI",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Row 7: EW long stays at 0.68 (EW13 -£750.24 exact, EW19 -£1,183.20 est.); EW19 arrived 31 Dec, EW13 arrives 4 Jan; next 28-night windows open but untested",
   "gbp": 750.24
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "Row 20: P13 14-15 Feb +5% on both (EV £2); P05 / P04 February in rows 11, 12, 14",
   "gbp": 2
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Row 21: P12 19 Jan gone (20 Jan arrival cancelled); P06 29 Jan new (numbers only); min 1 asks on P11 14 / 31 Jan, P20 7 / 30 Jan / 21 Feb, P05 11 / 28 Jan / 5 Feb",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Row 41: P02 Vrbo copy last push 24 Feb 2026 (309 days); keep or remove",
   "gbp": null
  },
  {
   "id": "t-p04-1657gone-2812",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 4 (row 2): Airbnb 1657859794156786222 still HTTP 410 (channel 07:02:26Z; comp-east 06:57:41Z / 07:10:37Z); 0 of 46 + 26 + 137 searches; find why, check stays intact, relist",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 62 (row 1): unsynced 1455 still on sale over booked 2-3 Jan (in residence; collision 2 days away), 15-17 Jan and 21-25 Jan at identical totals; block 2-4, 14-20 and 21-26 Jan today",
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
   "title": "Carried 31 Dec (row 46)",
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
   "id": "t-p05-apr-cust-3012",
   "status": "done",
   "prop": "P05",
   "priority": "high",
   "title": "Done (moot), row 25: today's 24 Apr reason shows no customization and no DSO (580 x 0.99 x Demand Factor 1.59 = 918); the 1,358 was price_with_default_discounts; 918 / 848 over the SJW P75; hold",
   "gbp": null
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
   "title": "Row 14: P05 13-14 Feb -8% -> +10%, 15 Feb -8% -> +3% (+£194 list, EV £64); missed compression 14 Feb £11.6",
   "gbp": 64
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
   "title": "Carried 31 Dec (row 46)",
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
   "title": "Row 18 (eleventh day on 3090701): both P13 Airbnb Monthly 25% -> 20%; 3-31 Jan -£200.60 / -£212.95 per stay",
   "gbp": 212.95
  },
  {
   "id": "t-p13-parent-2712",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 17: untick copy to children on 3090701; DSO rows identical to 28 Feb; 16 identical nights (15-29 Jan, 1 Mar); identical cards 25-28 Jan (£496.53) and on five stays",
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
   "title": "Carried 31 Dec (row 46)",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 31 (day 43): P20 Airbnb capacity 6 vs policy max 4: confirm or revert",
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
   "title": "Row 8: OBA -30% on P13 (first reason read) plus Booking Recency -5%; -20% on SEG, P11, P04 (now through 14 Jan); new -10% on P20, P06 21-30 Jan and EW13 February; ask PriceLabs; OBA Market Driven on P05 / P20 / P04",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 44 (row 22): P14 not stale (06:52:33Z, 23h53m38s); none over 24 h; P12 £398 gap closed; 30 Dec 08:32-08:55Z refresh + push wave with no save, trigger NOT CHECKED; ask PriceLabs",
   "gbp": null
  },
  {
   "id": "t-rateleak-vat-3012",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 26: rm/audit.py rate_leak: gross up Booking.com booked_adr by 1.2 and drop stays Smoobu marks cancelled; P04 -29.5% is -24.8% incl. VAT and not a real move",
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
   "title": "Row 6: no sale into 2-29 Jan (next 30 6.7% vs 28%); 2-30 Jan -8% -> 0%, February -6% -> 0%, March 0% (+£1,107 list, EV £41); do not accept rec base 433; keep the offer; read the 3-24 Jan fee / payout",
   "gbp": 41
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Row 30 (day 19): find the extra £15 on the SEG Airbnb card (£165 vs £150 cleaning)",
   "gbp": 15
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Carried 31 Dec (row 46): P15-P19 accounts not connected",
   "gbp": null
  },
  {
   "id": "t-p12-plcal-3112",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "New (row 3): PriceLabs P12 calendar still shows the cancelled 20 Jan-19 Feb as Booked (last refresh 30 Dec 07:26:54Z, 69 min before the cancellation; next_30 53% / next_60 63% void, real 20% / 10%); check it re-opens after the next refresh; no new DSO until then",
   "gbp": null
  },
  {
   "id": "t-p12-monthly25-3112",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "New (row 15, only if continuing): P12 Airbnb 1414703602412646285 Monthly 25% -> 20% (policy); 20 Jan-20 Feb card £5,262.75 vs £5,613.60 (-£350.85)",
   "gbp": 350.85
  }
 ],
 "finds": [
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "PriceLabs has recorded the P12 Booking.com 20 Jan-20 Feb (31 n) cancellation (get_pms_reservations: status cancelled, cancelled_on 30 Dec 08:36:53Z, rental revenue £2,542.61 = £3,051.13/1.2), but the calendar is ...",
   "evidence": "get_pms_reservations 2699998; get_listing_prices 2699998; raw/prices_2699998.json; listing_data; reservations.csv | PriceLabs has recorded the P12 Booking.com 20 Jan-20 Feb (31 n) cancellation (get_pms_reservations: status cancelled, cancelled_on 30 Dec 08:36:53Z, rental revenue £2,542.61 = £3,051.13/1.2), but the calendar is still last refreshed 30 Dec 07:26:54Z (69 min before). 20 Jan-19 Feb are still 'Booked' (ADR £82.02) in raw 31 Dec and in a live read at about 06:58Z, and are not priced as open nights. next_30 53% / next_60 63% (listing_data, pl_kpis; Vrbo copy the same) are overstated; my estimate without the stay is about 20% / 10%. Smoobu holds £7,017 on those 31 nights (£213-£255; £6,302 on 30 Dec). Smoobu availability NOT CHECKED. Last push 30 Dec 07:26:55Z: 23h26m57s at the snapshot, under 24 h at my last read (about 07:08-07:13Z). Check P12 Calendar 20 Jan-19 Feb re-opens after the next refresh"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P06 P04 P05 SEG P13 P20 EW13 EW19",
   "title": "Reyhan's 31 saves of 29 Dec 22:05-22:11Z are all still live;",
   "evidence": "get_user_logs listing/group/account from 2026-12-30; listings.csv; raw/prices_3288517.json, prices_3562176.json; reason reads | Reyhan's 31 saves of 29 Dec 22:05-22:11Z are all still live; 0 listing / group / account log entries since (control read from 29 Dec returns 31). Confirm or revert, for Corentin: P06 min 185 (5 of 19 open nights under £200: 6 Jan £199, 7 Jan £198, 10 Jan £191, 11 Jan £196, 12 Jan £198; P06 intentional block, reopening undecided day 23, pack min 200); P04 18-20 Jan min 2 at £158 / £158 / £162 against the P04 3-night rule (20 Jan still unsellable). The other rows show in the reason reads (SEG 5 Jan -8%, P04 14 Jan -15%, P13 14 Jan -10%, P06 21 Jan -5%)"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "No proposal applied.",
   "evidence": "get_user_logs; get_customizations 3562176/3166592/3547481/3064856; raw; reason reads | No proposal applied. Not done: 1455 / 1657 (not in PriceLabs; P04 no channel_listing_details); a-reyhan-3012 not confirmed or reverted; no P12 / P06 action; comps-rejected cuts not undone (P20 3-5 Jan still min 3 at £204 / £199 / £191, 16 Jan +50% min 1 £267; SEG 2-30 Jan -8%; P04 4-14 Jan -15%, Feb -10% min 4; P13 15-23 Jan -10%, £1,381 each twin); P11 3-14 Jan -10% (£1,718, 12 n); OBA Market Driven not set (P04 / P05 / P20 / P13 all 'Aggressive'). Not visible in PriceLabs: both P13 Monthly 25% -> 20%, P05 Apr / P20 17-22 Jan breakdowns, Smoobu Airbnb rules"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "SEG P11 P04 P13 P20 P06",
   "title": "OBA still on: SEG 5 Jan -20% (£243, 0.74x the market-adjusted price);",
   "evidence": "get_listing_prices reason=true; get_customizations | OBA still on: SEG 5 Jan -20% (£243, 0.74x the market-adjusted price); P11 5 Jan -20% (£146, 0.72x); P04 14 Jan -20% now reaching 14 Jan (£145 -> £115, 0.68x); P13 3064856 14 Jan OBA -30% plus booking recency -5% and DSO -10% (£150 -> £131, 0.60x); P20 16 Jan orphan -20% and OBA -10% under the +50% DSO (£300 -> £267); P06 21 Jan OBA -10% (£253 -> £226)"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "EW13 P20 P06 P13 P04 SEG P12 P05 P11",
   "title": "Unlogged engine moves 30 -> 31 Dec on open nights: -£1,225 list.",
   "evidence": "raw/prices_*.json 30 vs 31 Dec; prices.csv | Unlogged engine moves 30 -> 31 Dec on open nights: -£1,225 list. EW13 -£253 (8-27 Feb -£10 to -£14 a night); P20 -£208 (16 Jan -£33, 22-29 Jan -£170); P06 -£178 (21-28 Jan -£205, OBA -10%); P13 3090701 -£145 / 3064856 -£102 (14 Jan £150 -> £131); P04 -£118 (14 Jan -£30, 29 Jan +£20); SEG -£88; P12 -£60; P05 -£59; P11 -£27 (30 Jan £220 -> £194); EW19 +£13; P14 £0. 28 Feb far-edge falls on most listings (inference). Most from the 30 Dec 08:32-08:36Z refresh; Smoobu holds them all"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "The 30 Dec 08:32:14-08:54:30Z wave (P06, P20, P04, SEG, EW13, EW19, P13 x2, P05, Vrbo P13;",
   "evidence": "listing_data 30/31 Dec; get_user_logs; get_pms_reservations | The 30 Dec 08:32:14-08:54:30Z wave (P06, P20, P04, SEG, EW13, EW19, P13 x2, P05, Vrbo P13; each refresh then push 1 s later, 10h21m-10h45m after the 29 Dec save-pushes) was not saves: 0 log entries. Automatic job vs reservation sync vs manual Sync Now is NOT CHECKED. PriceLabs records the P12 cancellation at 08:36:53Z, the same second as the P13 3064856 refresh. P12 itself was not refreshed in it"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P13",
   "title": "Twins still priced identically on 16 open nights: 15-29 Jan and 1 Mar (15-23 Jan £1,381 each), against policy listing_facts.P13.",
   "evidence": "raw/prices_3064856.json, prices_3090701.json; policy.json | Twins still priced identically on 16 open nights: 15-29 Jan and 1 Mar (15-23 Jan £1,381 each), against policy listing_facts.P13. 3-14 Jan is £20-£21 apart. No save, so the copy-to-children link (t-p13-parent-2712) is unchanged"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Push freshness: no Smoobu listing over 24 h at the snapshot (P12 23h26m57s, wave-b listings 21h59m-22h21m).",
   "evidence": "listing_data; listings.csv; prices.csv 30/31 Dec | Push freshness: no Smoobu listing over 24 h at the snapshot (P12 23h26m57s, wave-b listings 21h59m-22h21m). P09 interval 24h04m59s (handback flat, 0 open). Vrbo P11 46h52m between visible pushes (30 Dec push NOT CHECKED). P02 Vrbo 309 d 23 h (intentional block). push_enabled True on all 23. Early job about 20-37 min earlier than 30 Dec. The P12 £398 sync gap is closed: Smoobu = PriceLabs on 14-19 Jan £1,258 and 20-27 Feb £1,909; 0 nights over £2 on every checkable listing"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Floor: P14 60/60 at £536 (special setup);",
   "evidence": "raw; listings.csv; data/snapshots/2026-12-30/market.csv | Floor: P14 60/60 at £536 (special setup); P06 0/19 at £185; none at max. Avg open 1-30 Jan vs P50 (30 Dec market.csv): P06 -49.1%, P11 -46.2%, P05 -42.8%, SEG -37.7%, P13 -32.7% / -28.6%, P04 -28.6%, P20 -14.7%, P12 -3.3%. Base vs P50: EW +69.5%, P12 +45.1%, P20 +33.1%, P13 +26.8%, SEG +15.4%, P04 +14.9%, P05 +2.7%, P11 -1.4%, P06 -15.0%. SEG rec base 450 -> 433"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P12 P11 P20 P06 P05 P04",
   "title": "Unsellable arrivals: P12 19 Jan £209 min 2 (clears if 20 Jan re-opens);",
   "evidence": "raw/prices_*.json 2026-12-31 | Unsellable arrivals: P12 19 Jan £209 min 2 (clears if 20 Jan re-opens); P11 14 Jan £143 min 2, 30/31 Jan min 3; P20 7 Jan, 30 Jan, 21 Feb min 2; P06 12 Jan min 2, 29/30 Jan min 3; P05 11 Jan, 27/28 Jan, 5 Feb; P04 13/14 Jan (own rule), 20 Jan (min 2 save). Min 4+ inside 2 months: P04 28, P14 27, SEG 13, P20 12, P05 3, EW19 2. Gap-fill would sell the min-1 / min-2 fixes listed in the section"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 P04 P03",
   "title": "Hygiene unchanged: 23 listings, push on;",
   "evidence": "listing_data; data/id_map.json; build/properties.py | Hygiene unchanged: 23 listings, push on; P02 Vrbo 309 d; Vrbo copies push separately (P12 copy also shows 53% / 63%); 3090701 DSO child; EW13 / EW19 same coordinates; P03 via Channex; 3 _unmatched and 7 pricelabs_other ids absent; SEG / EW13 / EW19 not in id_map; P15-P19 no listing; 1455 day 62 and 1657 not in PriceLabs. Info pack (3 Nov) out of date: P06 min 185 vs 200, P14 536 vs 400 (special), P04 base 200 vs 220"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "Portfolio (a-airbnb-rules)",
   "title": "Day 63: no new Airbnb booking (Smoobu modifiedFrom 30 Dec returns only the P12 Booking.com cancellation), so the ledger is carried at £7,786.48 confirmed / £10,385.34 incl.",
   "evidence": "data/snapshots/2026-12-31/channel_checks.csv (airbnb.co.uk searches 2026-12-31T06:58:40Z-07:02:15Z); Smoobu rates 06:57:56Z; Smoobu reservations modifiedFrom 30 Dec 06:57:57Z | Day 63: no new Airbnb booking (Smoobu modifiedFrom 30 Dec returns only the P12 Booking.com cancellation), so the ledger is carried at £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy. Synced cards are still 0.765 of Smoobu within 28 days (P05, P06, P12, P13 x2, P20), 0.814 straddling, 0.900 at lead 29+; 28+ night cards carry no hidden layer. Remove the hidden -10%, last-minute 15% and early-bird 15% in Smoobu Airbnb Default pricing rules after reading the P05 18-24 Apr and P20 17-22 Jan breakdowns"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Synced Airbnb 1657859794156786222 still HTTP 410 (day 4) and in 0 of 46 P04 searches;",
   "evidence": "airbnb.co.uk/rooms/1657859794156786222 HTTP 410 2026-12-31T07:02:26Z; /rooms/1455876748739910219 HTTP 200 07:02:27Z; p04t4_*/p04t2_* 06:59:59Z-07:01:33Z; p04x_* 06:59:45Z-06:59:56Z; Smoobu rates 06:57:56Z | Synced Airbnb 1657859794156786222 still HTTP 410 (day 4) and in 0 of 46 P04 searches; unsynced 1455876748739910219 (HTTP 200) still on sale over all three booked windows at prices unchanged since 30 Dec, incl. cleaning, 2 and 4 search guests: 2-3 Jan (2-5 £599.41, 2-4 £451.77, 3-5 £419.64; the in-house stay's last nights, collision on the night of 2 Jan in 2 days), 15-17 Jan (£543.57/£542.80/£402.81/£404.34/£539.75) and the Booking.com 21-25 Jan stay (21-26 £828.90, 21-24 £548.92, 22-25 £547.39, 23-26 £543.56, 24-27 £541.27); still sells 2-night stays vs min 3; checkout not run = NOT VERIFIED; block 2-4, 14-20 and 21-26 Jan on 1455 today"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P12",
   "title": "Booking.com 20 Jan-20 Feb (31 n, room £3,051.13) is type 'cancellation' in Smoobu, modifiedAt 2026-12-30 09:36:53 (Smoobu clock, offset unresolved), about 16 h after it was made;",
   "evidence": "Smoobu reservations modifiedFrom 30 Dec and all-reservations diff 2026-12-31T06:57:57Z; Smoobu rates 06:57:56Z; PriceLabs get_listing_prices 2699998 19 Jan-21 Feb; p12_* 06:59:11Z-07:02:12Z | Booking.com 20 Jan-20 Feb (31 n, room £3,051.13) is type 'cancellation' in Smoobu, modifiedAt 2026-12-30 09:36:53 (Smoobu clock, offset unresolved), about 16 h after it was made; who cancelled and any fee/payout NOT CHECKED (Smoobu still shows price £3,201.13, commission £480.17, price-paid No, no fee field; note says pre-paid with a £51.22 payment charge). All 31 nights are open again in Smoobu at £7,017 (min 2 on 20-21 Jan, 3 after), set by the 30 Dec 07:26:55Z push. PriceLabs still shows 20 Jan-19 Feb as Booked at ADR £82.02 (last refresh 30 Dec 07:26:54Z), so P12 next_30/next_60 and leak figures are void. Airbnb sells 20-23 Jan £500.30 and 24-27 Jan £481.94 (0.765) and the 31 nights at £5,262.75 host side; Booking.com NOT CHECKED (WAF). The 20 Feb commitment is gone: the handback decision (day 28) is open again"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P12 (Airbnb monthly)",
   "title": "New: P12 Airbnb 1414703602412646285 applies Monthly stay discount 25.0% (-£1,754.25 on Smoobu £7,017, 20 Jan-20 Feb) vs policy 20%: host side £5,262.75 vs £5,613.60 (-£350.85);",
   "evidence": "p12_01-20_02-20 2026-12-31T07:02:04Z (data/snapshots/2026-12-31/channel_checks.csv); Smoobu rates 06:57:56Z | New: P12 Airbnb 1414703602412646285 applies Monthly stay discount 25.0% (-£1,754.25 on Smoobu £7,017, 20 Jan-20 Feb) vs policy 20%: host side £5,262.75 vs £5,613.60 (-£350.85); change to 20% only if P12 continues"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG (3588993)",
   "title": "Nothing sold;",
   "evidence": "Smoobu rates 2026-12-31T06:57:56Z; se4_* 06:58:40Z-07:02:15Z | Nothing sold; all 30 nights 2-31 Jan open in Smoobu (2 Jan-1 Feb £7,302; 2-23 Jan £5,094; 3-24 Jan £4,993), min 3; Airbnb exactly 0.720 on all short and 21-night stays (2-23 Jan £3,667.68; 3-24 Jan £3,594.96 = £233.72 below the cancelled stay's £3,828.68 room); 28-29 night cards land on 20% (no monthly leak); cleaning still £165 vs £150; Booking.com expected Standard 3-6 Jan £302/£291/£280/£280 NOT CHECKED (WAF); revert the 29 Dec deeper DSOs (confirm or revert)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Airbnb Monthly 25% on both listings (eleventh day on 3090701): 3-31 Jan -£200.60 (3064856) / -£212.95 (3090701) vs policy 20%;",
   "evidence": "p13n_01-03_01-31 2026-12-31T06:59:30Z, p13n_01-04_02-01 06:59:32Z, p13n_01-25_01-28 06:59:37Z; Smoobu rates 06:57:56Z | Airbnb Monthly 25% on both listings (eleventh day on 3090701): 3-31 Jan -£200.60 (3064856) / -£212.95 (3090701) vs policy 20%; identical Airbnb cards 25-28 Jan (£496.53 each) for the third day; 86 open Smoobu nights carry identical prices on both twins (15-29 Jan and all of 1 Mar-10 May)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13 / EW19 (unmapped)",
   "title": "EW19 52-night stay arrives today (31 Dec-1 Jan not returned);",
   "evidence": "Smoobu rates and reservations 2026-12-31T06:57:56Z-06:57:57Z; ew2_* 06:59:08Z-07:01:58Z | EW19 52-night stay arrives today (31 Dec-1 Jan not returned); 30 Dec orphan went unsold; long stays fixed at 0.68 (EW13 -£750.24 exact, EW19 -£1,183.20 est.); next 28-night windows EW13 8 Feb-8 Mar (£5,572) and EW19 21 Feb-21 Mar (£6,217) are open but were not returned, so whether the 0.68 layer still applies is NOT CHECKED"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P04 (min stay)",
   "title": "18-20 Jan still min 2 in Smoobu at £158/£158/£162 (30 Dec £160/£160/£164), against policy P04 'never open for less than 3 nights';",
   "evidence": "Smoobu rates 2026-12-31T06:57:56Z | 18-20 Jan still min 2 in Smoobu at £158/£158/£162 (30 Dec £160/£160/£164), against policy P04 'never open for less than 3 nights'; floor 3 in PriceLabs 3562176"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio (rate_leak_next_30)",
   "title": "P04 -19.6% -> -29.5% with no booking: roll dropped 31 Dec and PriceLabs raised booked_price on sold nights 16-17 Jan (+£23/+£22) and 22-25 Jan (+£21-£23);",
   "evidence": "reports/2026-12-30 and 2026-12-31 kpi_pack.json; data/snapshots/2026-12-30 and 2026-12-31 prices.csv and reservations.csv | P04 -19.6% -> -29.5% with no booking: roll dropped 31 Dec and PriceLabs raised booked_price on sold nights 16-17 Jan (+£23/+£22) and 22-25 Jan (+£21-£23); incl. VAT on the Booking.com nights it is -24.8%. P05 -10.4% -> -15.2% (roll dropped a night paid above reference), P06 -46.3% (-41.1% incl. VAT), P11 -22.1% (-6.5% incl. VAT), P20 -27.0%: all roll or reference moves, none real. P12 prices.csv still holds the cancelled nights as booked"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio (channel_economics)",
   "title": "Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100;",
   "evidence": "reports/2026-12-31/kpi_pack.json; rm/config.py CHANNELS; Smoobu reservations | Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100; warnings empty); paid Booking.com nets £64.24 (P11) / £60.45 (P04) per £100 Smoobu vs £64.64 on Airbnb cards; Direct is not the cheapest; Vrbo +8% / Direct -10% are unconfirmed defaults"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio (Airbnb bookings 14 d)",
   "title": "Made 18-31 Dec vs 4-17 Dec: mapped 5 / 26 n / £8,176.96 / £314.50 per night vs 6 / 44 / £8,378.14 / £190.41 (unchanged;",
   "evidence": "data/snapshots/2026-12-31/reservations.csv; Smoobu all reservations 2026-12-31T06:57:57Z | Made 18-31 Dec vs 4-17 Dec: mapped 5 / 26 n / £8,176.96 / £314.50 per night vs 6 / 44 / £8,378.14 / £190.41 (unchanged; per-night rise is P05 April mix; excl. P05 -17.8%); both EW long stays (made 17 Dec) rolled into the prior window, so all incl. EW is 5 / 26 vs 11 / 149 / £22,140.50 / £148.59; no Airbnb booking and no cancellation since 29 Dec"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "Unsynced Airbnb copy 1455876748739910219 is still bookable over all three booked stays, day 62, at totals identical to 30 Dec.",
   "evidence": "Airbnb public search, 0.15 km box, 4 adults, 31 Dec 06:57:42-06:58:20Z; reservations.csv 31 Dec | Unsynced Airbnb copy 1455876748739910219 is still bookable over all three booked stays, day 62, at totals identical to 30 Dec. Booked 2-3 Jan (2 days away): 2-4 Jan £452 (06:57:42Z), 2-5 £600, 3-5 £420. Booked 15-17 Jan: 15-18 £544 (06:57:57Z), 15-17 £403, 16-18 £405. Booking.com 21-26 Jan stay: 21-26 £829 (06:58:06Z), 21-23 £405, 22-24 £408, 23-26 £544, 24-26 £399. Block 1455 on 2-4, 14-20 and 21-26 Jan today."
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "Synced Airbnb listing 1657859794156786222 is still gone, day 4: HTTP 410 at 06:57:41Z and 07:10:37Z;",
   "evidence": "Airbnb room page and searches, 31 Dec; Smoobu GET | Synced Airbnb listing 1657859794156786222 is still gone, day 4: HTTP 410 at 06:57:41Z and 07:10:37Z; absent from 26 targeted and 137 wide searches. PriceLabs prices for 3562176 reach Booking.com only. Smoobu = PriceLabs on every night 4 Jan-28 Feb (GET /api/rates 07:00:07Z)."
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P12",
   "title": "Day 28.",
   "evidence": "reservations.csv 30 vs 31 Dec; Smoobu GET /api/rates 07:00:07Z; listing_data and prices.csv 31 Dec; get_listing_date_overrides; comp-east Airbnb comp set (7 comps) | Day 28. With the Booking.com 20 Jan-20 Feb stay cancelled, no stay holds P12 after the 6 Jan checkout, so the 'committed to 20 Feb' point is gone. Smoobu shows all 31 nights open again: 54 open nights in the 60-day window (£11,956 at Smoobu), and Airbnb is selling them (cards returned on 20-25 Jan and 5-28 Feb). PriceLabs still treats 20 Jan-19 Feb as Booked (next_30 53% / next_60 63%, last refresh 30 Dec 07:26:54Z); the real figures are 20% / 10%. Decide today. If handing back, block from 6 Jan before a new booking commits the flat again. If continuing, 6-9 Jan -10% -> 0% (+£87) and 10-14 Jan -10% -> -5% (+£52); make no new DSO on the reopened nights until PriceLabs re-reads the calendar (29 Jan-9 Feb cards are +7.6% to +12% over the median)."
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "No new save since 30 Dec (get_user_logs 30-31 Dec: 0 entries at listing, group and account level;",
   "evidence": "get_user_logs; get_listing_prices reason 14 Jan; comp-east Airbnb comp set (7 comps); prices.csv 31 Dec | No new save since 30 Dec (get_user_logs 30-31 Dec: 0 entries at listing, group and account level; the 29 Dec control read returns the known saves), so the 30 Dec 08:32Z wave was the automatic job. Evidence on Reyhan's 29 Dec cuts (confirm or revert): 4-14 Jan -15% -> 0% (+£208; all-in -17% to -18% vs comp median, market at or below P25, OBA -20% now through 14 Jan); 26-31 Jan -15% supported (-7% to +9%); 1-17 Feb -> -2% (+£200); 18-20 Feb -> +5% (+£77); 21-28 Feb (ExCeL) -> 0% (+£118; 23-26 Feb all-in -10.6% vs £199, n 5); 18-20 Jan hold price, min 2 for Corentin."
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P20",
   "title": "No save since 29 Dec 22:08:55Z, but the engine now applies OBA -10% on P20 (refresh 30 Dec 08:32:25Z).",
   "evidence": "get_user_logs; get_listing_date_overrides; get_listing_prices reason 16-22 Jan; comp-east Airbnb comp set (12 comps); neighbourhood market 31 Dec | No save since 29 Dec 22:08:55Z, but the engine now applies OBA -10% on P20 (refresh 30 Dec 08:32:25Z). 22-29 Jan fell £20-25 a night, and 16 Jan fell £300 -> £267 (Orphan -20%, OBA -10%, DSO +50%). Cards 22-25 Jan £207.67 / 25-28 Jan £201.33 = P0 vs £261.67 (n 9). Calls: 3-5 Jan -15% -> -5% (+£70; a comp cut £32 so 0% is no longer supported); 6-7 Jan -> -5% (+£23); 16 Jan +50% -> 0% min 1 (to the £180 floor, -£87); 22-27 Jan -10% -> 0% (+£135); 7-17 Feb -8% -> 0% (+£223); hold 28-31 Jan and 18-21 Feb. Comp 813089760121939738 went inactive (HTTP 410) and was replaced by 1268820598406826590."
  },
  {
   "agent": "comp-central",
   "severity": "critical",
   "ref": "P05",
   "title": "No save since 29 Dec 22:11:34Z;",
   "evidence": "get_user_logs listing/group/account 30-31 Dec; prices.csv 31 Dec; Airbnb search 31 Dec 06:57-07:10Z; get_listing_neighborhood_market P05 31 Dec | No save since 29 Dec 22:11:34Z; the 29 Dec cuts (4-7 Jan -20%, 10-11 Jan -10%, 21-28 Jan -20%, 2-3 Feb -12%, 11-25 Feb -8%) are still live. P05 kept P0 on every January stay (-12% to -21%), NL under P25 on 4-7 / 10-11 Jan and 2-3 Feb; Valentine 12-16 Feb kept P0 / -33% (wider P17 / -8%), NL 11-25 Feb P25-P50 with market 21-29% vs STLY 8-21% on 11-16 Feb; next 30 47% vs 33%; recommend raise (q +0.096). Confirm or revert: pre-save levels about +£402; supported line about +£1,098 January and about +£537 February incl. 13-14 Feb +10% (estimates)."
  },
  {
   "agent": "comp-central",
   "severity": "critical",
   "ref": "SEG",
   "title": "Still no sale into 2-30 Jan (29 of 29 open, £7,051).",
   "evidence": "get_listing_prices SEG 8 Jan reason; listing_data 31 Dec; Smoobu GET 31 Dec; Airbnb search; NL SEG 31 Dec | Still no sale into 2-30 Jan (29 of 29 open, £7,051). Chain 8 Jan: base 450 (rec 433 not applied), OBA -20%, DSO -8%. Kept P0 on every stay but 2-5 Jan; NL P25-P50; recommend fix-listing (next 30 10% vs 28%). Confirm or revert: -8% -> -5% +£230 (0% +£613); February -6% -> 0% +£494. Do not accept base 433 (about -3.8% on every night, about -£560 to 28 Feb, estimate)."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P06",
   "title": "Numbers only (policy).",
   "evidence": "get_user_logs; get_listing_prices P06 21-22 Jan reason; prices.csv 30 vs 31 Dec; NL P06 31 Dec; Airbnb search | Numbers only (policy). No new save; the 30 Dec 08:32Z PriceLabs run (no logged save) put Occupancy Based Adjustment -10% on 21-30 Jan (21 Jan £253 -> £226), -£196 there; 19 open nights £4,236 -> £4,058. Min £185 binds nowhere (low £191 10 Jan); a £200 floor would add +£18. Kept P10-P20, NL under P25 on 17 of 19 nights. a-p06-reopen-0912: confirm (state the floor) or revert."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "EW13",
   "title": "3 Jan still Smoobu-blocked (confirm).",
   "evidence": "get_listing_prices EW13 8 Feb reason; Smoobu GET; prices.csv; Airbnb search | 3 Jan still Smoobu-blocked (confirm). February OBA deepened to -10% in the 30 Dec 08:32Z run (8 Feb £198 -> £187; -£253 on 21 open nights) although EW13 next 60 is 67% vs 26%. Revised: 8-28 Feb -5% -> 0% (+£212; the 23-28 Feb hold is withdrawn, 24-28 Feb now wider P31 / 1-bed +3%). Ask PriceLabs about OBA."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "3-14 Jan still -10% (overrides last updated 25 Dec), 12 of 12 open, £1,718.",
   "evidence": "get_listing_date_overrides P11; NL P11 31 Dec; Airbnb search; prices.csv | 3-14 Jan still -10% (overrides last updated 25 Dec), 12 of 12 open, £1,718. Kept P14-P40 / -9% to -16%, NL under P25 on every night; recommend fix-listing (next 30 20% vs 31%). No Masters compression in the comps or NL. Call -10% -> -5%: +£40 / +£17 / +£39. February: hold (30 Dec borderline raise gone)."
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "EW19",
   "title": "The 52-night stay arrives today;",
   "evidence": "Smoobu GET reservations / rates 31 Dec; Airbnb search | The 52-night stay arrives today; the 30 Dec orphan night went unsold (£339 list). 21-28 Feb -5%: wider P45-P54, 1-bed +21% / +35%, next 60 87% vs 26%: revert (+£99)."
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "The 30 Dec 08:32-08:37Z push wave (P05, P06, SEG, EW13, EW19) was a PriceLabs recalculation, not a save: listing, group and account logs have 0 entries for 30-31 Dec.",
   "evidence": "get_user_logs x4; listing_data 31 Dec; Smoobu GET rates 31 Dec | The 30 Dec 08:32-08:37Z push wave (P05, P06, SEG, EW13, EW19) was a PriceLabs recalculation, not a save: listing, group and account logs have 0 entries for 30-31 Dec. Those five listings had not refreshed again by the 31 Dec pull (about 22.5 h); recheck after 08:37Z. NYE sold on all my listings except P14."
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P14",
   "title": "Numbers only.",
   "evidence": "listing_data 31 Dec; Smoobu GET rates; Airbnb search | Numbers only. Pushed 31 Dec 06:52:33Z (not stale). 59 of 59 nights to 28 Feb open at £536 incl. NYE; 11-15 Jan kept P100 / +142%, Masters 14-17 Jan P100 / +112%."
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "The 30 Dec 08:32Z P20 push was the automatic job, with no save (get_user_logs 30-31 Dec: 0 listing / group / account entries;",
   "evidence": "get_user_logs listing / group / account 30-31 Dec and listing 29-31 Dec; get_listing_prices 3547481 2027-01-24 reason=true; get_listing_date_overrides 3547481; prices.csv 30 / 31 Dec; Airbnb searches 31 Dec 06:58Z; comps.csv 31 Dec | The 30 Dec 08:32Z P20 push was the automatic job, with no save (get_user_logs 30-31 Dec: 0 listing / group / account entries; a control read of 29-31 Dec still returns the 31 entries of 29 Dec). It cut 14-29 Jan by 7-12% (16 Jan 300 -> 267, 22 Jan 235 -> 210, 24 Jan 212 -> 192, 29 Jan 253 -> 228). The 24 Jan reason: uncustomized 236, OBA -10% -> 213, DSO -10% -> 192 (base 330, min 180). Airbnb already shows it: 24-27 Jan £596 (was £639) = P0 / -21.6% vs £253.50 (n 8, same-id flat £261.67); 25-28 P0 / -23.5%; 26-29 P0 / -21.3%. Even with the DSO at 0%, 22-27 Jan sits at P0-P22, 12-17% under the median. Call strengthened: 22-27 Jan -10% -> 0% (was -4%). The other calls stand: 3-5 Jan -15% -> 0% and min 3 -> 2 (3-6 Jan £201.67 = P0 / -14.7%; at 0% £228.20 = P50); 6-7 Jan -10% -> -5%; 1-17 Feb -8% -> -2% (half term estimate P36 -> P45); hold 16 Jan +50% min 1 (£355, P25 of the 1-night sample). EV £190 (estimate, upper bound). Confirm or revert (a-reyhan-3012 / a-p20-dec-0212)"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "The twins are still identical (t-p13-parent-2712 not done): the DSO rows of 3064856 and 3090701 match on every date 31 Dec-28 Feb (updated_at 29 Dec 22:05:37Z / 22:05:45-46Z).",
   "evidence": "get_listing_date_overrides 3064856 and 3090701 (31 Dec-1 Mar); get_user_logs 30-31 Dec; prices.csv 31 Dec; Airbnb searches 31 Dec | The twins are still identical (t-p13-parent-2712 not done): the DSO rows of 3064856 and 3090701 match on every date 31 Dec-28 Feb (updated_at 29 Dec 22:05:37Z / 22:05:45-46Z). 16 open nights carry the same PriceLabs price (15-29 Jan plus 1 Mar), and the Airbnb cards are identical on 5 stays (15-18, 16-19, 21-24, 24-27, 27-30 Jan; e.g. 21-24 Jan £507 / £507). No new save on either twin"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "Reyhan's 29 Dec P13 rows (3-31 Jan -10% min 3;",
   "evidence": "get_listing_date_overrides 3064856 / 3090701; prices.csv 30 / 31 Dec; pl_kpis.csv 31 Dec; Airbnb searches 31 Dec; comps.csv 31 Dec | Reyhan's 29 Dec P13 rows (3-31 Jan -10% min 3; 1-28 Feb -8% min 3) are unchanged, and the same-id comp market is flat (19 of 27 stays). The calls stand: 3-14 Jan 3064856 -10% -> -8%, 3090701 hold, min 3 -> 2 (5-7 Jan Tue-Thu is still not offered, now 5 days out); 15-20 Jan -10% -> -4% / -5% (15-18 Jan both £166.33 = P33 / -25.1% vs £222.17 n 6, or -10.7% vs the flat same-id £186.33; 12-15% under the lines); 21-24 Jan -10% -> 0% / -1% (both £169.00 = P0 / -31.0%, same-id -28%); 24-31 Jan -10% -> -8% (28-31 Jan P17 / -13.4% after the engine took £10-11 off 28-29 Jan); February no deeper cut (P44-P50, -1.3% to +4.3%). Six Nations 13-15 Feb is not offered (min 3; kept median £244, n 5). EV £18 (estimate; next_30 13%). Confirm or revert (a-reyhan-3012 / a-reyhan-1612)"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P20",
   "title": "Comp replaced: P20 comp 813089760121939738 is delisted (HTTP 410, not returned in any search).",
   "evidence": "Airbnb listing pages 31 Dec 06:58:53-06:59:33Z; Airbnb searches 31 Dec | Comp replaced: P20 comp 813089760121939738 is delisted (HTTP 410, not returned in any search). It is replaced by 1400776055994877540 (2-bed, sleeps 4, 4.79 from 14 reviews, Superhost, lift / balcony / skyline view, 0.82 km, returned on 27 of 33 stays). P20 keeps 12 comps and P13 keeps 11; all other kept comps returned HTTP 200"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P02 P03 P13 P20",
   "title": "No booking was new, changed or cancelled in this batch (reservation rows for P02 / P03 / P10 / P13 / P20 are identical on 30 and 31 Dec).",
   "evidence": "reservations.csv 30 / 31 Dec; get_user_logs; get_listing_neighborhood_market P02 / P03; prices.csv 31 Dec | No booking was new, changed or cancelled in this batch (reservation rows for P02 / P03 / P10 / P13 / P20 are identical on 30 and 31 Dec). No unsold New Year's Eve night: P13 and P20 are occupied, and P02 / P03 are intentional blocks. P02 is below the 1-BR P25 on 15 of 60 dates and P03 below the 3-BR P25 on 58 of 60 (n 28); their 31 Dec 00:10Z / 04:37Z pushes were engine-only. Numbers only, no move"
  },
  {
   "agent": "occupancy",
   "severity": "critical",
   "ref": "P12",
   "title": "Booking.com 20 Jan-20 Feb (31 n, £3,051.13) cancelled 30 Dec 08:36:53Z (PriceLabs) / 09:36:53 (Smoobu); continuing next 30 53.3% -> 20.0%, pace_30 -50.6%",
   "evidence": "reservations.csv 30 vs 31 Dec row diff; Smoobu GET 06:57:23Z; kpi_pack pace_30"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "0 bookings since 30 Dec; 7-day mapped pickup 6 / 33 n / £6,619.70 (was 9 / 76 / £13,776.82)",
   "evidence": "Smoobu live pull 939 ids = 939; modifiedFrom 30 Dec returns 1 record"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P06 P11 P20 P05 P04",
   "title": "Unsellable arrivals next 60: P06 29 Jan new in the window; P12 19 Jan gone with the cancellation",
   "evidence": "occupancy unsellable-arrival table"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P04",
   "title": "P04 14 Jan (EAG360, Barking +10.6 vs STLY) is new missed compression (£13.4): the 30 Dec refresh put OBA -20% under DSO -15% (145 -> 115)",
   "evidence": "market §2, §4; reason read 14 Jan"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Missed compression £86.5 over 10 unit-nights (£76.8 / 8 excluding nights below STLY); half term £38.1 / 6",
   "evidence": "market §4"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P05",
   "title": "Correction: P05 24 Apr has no customization and no DSO; 918 = 580 x 0.99 x 1.59; 1,358 was price_with_default_discounts; 918 / 848 over the SJW P75",
   "evidence": "market §4; get_listing_prices reason 24 Apr"
  },
  {
   "agent": "market",
   "severity": "low",
   "ref": "P11 SEG",
   "title": "Chinese New Year Sun 7 Feb added (Visit London): Camden +11.0, NW8 +15.4 vs STLY; several acts dropped as UNVERIFIED",
   "evidence": "market §3"
  }
 ],
 "top5": [
  "Barking: block 2-4, 14-20 and 21-26 Jan on the unsynced 1455 now (day 62; it sells the in-house stay's 2-3 Jan, a collision 2 days away, plus 15-17 Jan and the Booking.com 21-25 Jan); then find why the synced 1657 is gone (HTTP 410, day 4), check its stays, relist it if that was a mistake, then unlist or map 1455",
  "P12: decide the handback today (day 28): the 31-night Booking.com stay cancelled, nothing holds the flat after 6 Jan and 54 nights (£11,956) are on sale. Hand back = block from 6 Jan; continue = 6-9 Jan 0%, 10-14 Jan -5%, Airbnb Monthly 25% -> 20%, no new DSO on 20 Jan-19 Feb until PriceLabs re-reads its calendar; read the cancellation / payout in the extranet",
  "Reyhan's 29 Dec saves (a-reyhan-3012): all still live; answer today P06 minimum 185 (revert 200; 5 nights under £200, £18) and P04 18-20 Jan min 2 (revert 3; hold the price); decide P06's reopening (day 23)",
  "Undo the cuts the comps reject: P05 4-11 Jan 0%, 21-28 Jan -8%, February 0% / +10% / +3% / -1% (+£1,476 list, EV £510); Scott Ellis Jan-Mar back to 0%, base held at 450 (not 433); P04 4-14 Jan 0% and February -2% / +5% / 0% with min 3; P20 3-5 Jan -5% min 2, 22-27 Jan 0%, 7-17 Feb -2%, 16 Jan held; P13 15-23 Jan 0% / -1%; EW13 8-28 Feb 0%",
  "Engine and Airbnb layers: ask PriceLabs why the OBA is -30% on P13, -20% on SEG / P11 / P04 and newly -10% on P20, P06 and EW13 February (OBA Market Driven on P05, P20, P04); read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns, then the Smoobu rules (day 63); both P13 Monthly to 20% and untick copy-to-children on 3090701"
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed 31 Dec 05:57:44Z with no save"
  },
  {
   "ref": "P02",
   "change": "Intentional block; push 31 Dec 00:10:58Z (no save); Vrbo copy last push 24 Feb 2026 (309 days)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 04:37:44Z (no save); below the 3-BR P25 on 58 of 60 dates"
  },
  {
   "ref": "P04",
   "change": "No booking change; 1657 still HTTP 410 (day 4); 1455 still on sale over three booked windows (day 62), 2 days from the first collision; OBA -20% now reaches 14 Jan (£145 -> £115, EAG360, missed compression £13.4); 18-20 Jan still min 2; rate_leak -29.5% not real; next 30 40.0%"
  },
  {
   "ref": "P05",
   "change": "No sale, no save; 29 Dec cuts still live; engine -£59; 24 Apr: no customization (correction; t-p05-apr-cust-3012 done); next 30 46.7%"
  },
  {
   "ref": "P06",
   "change": "No sale; OBA -10% now on 21-30 Jan (-£196); 19 open nights £4,058; min 185 binds nowhere; 5 nights under £200 (£18); next 30 40.0%"
  },
  {
   "ref": "P07",
   "change": "Intentional block; pushed 31 Dec 05:57:31Z; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 31 Dec 06:12:42Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; pushed 31 Dec 06:19:52Z (24h04m59s, 0 open)"
  },
  {
   "ref": "P10",
   "change": "Handed back; pushed 31 Dec 05:57:34Z"
  },
  {
   "ref": "P11",
   "change": "No sale; 3-14 Jan still -10% (£1,718); OBA -20%; pace -59.6%; next 30 20.0%; CNY 7 Feb (Camden +11.0) marginal"
  },
  {
   "ref": "P12",
   "change": "Day 28; Booking.com 20 Jan-20 Feb cancelled (30 Dec 08:36:53Z PriceLabs / 09:36:53 Smoobu); 31 nights reopened at £7,017; 54 open in 60 days (£11,956); PriceLabs calendar still shows them booked (53% / 63% vs real 20% / 10%); Airbnb Monthly 25% (-£350.85, new); £398 sync gap closed; continuing pace -50.6%"
  },
  {
   "ref": "P13",
   "change": "No sale; OBA -30% + Booking Recency -5% (first reason read); twins identical on 16 nights (15-29 Jan, 1 Mar) and five Airbnb stays; Monthly 25% on both (eleventh day); next 30 10.0%, pace -40.1%"
  },
  {
   "ref": "P14",
   "change": "Smoobu £536 on every open night; pushed 31 Dec 06:52:33Z (not stale); 30 Dec lapsed; NYE open (the only unsold NYE night)"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); comp 1528442618668335413 unpriced"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £135-£208"
  },
  {
   "ref": "P18",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P19",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P20",
   "change": "No sale; engine OBA -10% new (-£208; 16 Jan £300 -> £267; 22-29 Jan -£20-£25 a night); comp 813089760121939738 delisted, replaced (two different ids); next 30 53.3%"
  },
  {
   "ref": "Scott Ellis",
   "change": "No sale into January; recommended base 450 -> 433 (do not accept); OBA -20%; 3-24 Jan Airbnb card £233.72 below the cancelled stay; next 30 6.7%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "In residence to 3 Jan; 3 Jan still blocked; long stay arrives 4 Jan; February OBA now -10% (-£253); next 30 100%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "30 Dec lapsed unsold (£339-£344); 52-night stay arrives today, intact; next 30 100%"
  }
 ],
 "base_review": [
  {
   "ref": "P01",
   "base": "253 / 253",
   "recommendation": "Off the agenda",
   "reason": "handed back (last night 20 Dec)"
  },
  {
   "ref": "P04",
   "base": "200 (your 220) / 199",
   "recommendation": "Confirm 200 and record, or revert to 220. Fix the Airbnb listing first (rows 1-2); the levers are the DSOs and the OBA (rows 8, 11)",
   "reason": "next 30 40.0% vs 17%; +14.3% vs 2-BR P50 £175; open average £124.32, -28.6% vs P50; OBA -20% now through 14 Jan; no Airbnb listing carries the price"
  },
  {
   "ref": "P05",
   "base": "580 / 580",
   "recommendation": "Hold 580 and record it (a-reyhan-1312). The levers are the -20% DSOs and the OBA (rows 8, 9)",
   "reason": "next 30 46.7% vs 33%; q +0.096; +2.8% vs 4-BR P50 £564; open average £323.19, -42.8% vs P50"
  },
  {
   "ref": "P06",
   "base": "357 / 357; min 185",
   "recommendation": "Hold (numbers only); min 185 vs 200 is part of a-p06-reopen-0912",
   "reason": "reopening unconfirmed; -15.2% vs P50 £421; open average £213.58, -49.1% vs P50"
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
   "recommendation": "Hold 286 (rec 284 is within 1%)",
   "reason": "20.0% vs 31%; -1.4% vs P50 £290; open average £155.88, -46.2% vs P50; fix-listing in January and February"
  },
  {
   "ref": "P12",
   "base": "299 / 299",
   "recommendation": "Hold; handback decision first (row 3)",
   "reason": "+45.1% vs 2-BR P50 £206; real occupancy 20% / 10% vs 31% / 22% (PriceLabs' 53% / 63% stale); open average £199.21 (-3.3%)"
  },
  {
   "ref": "P13",
   "base": "270 / 254 (3064856), 258 (3090701)",
   "recommendation": "Keep 270 and record it (twenty-first day); a cut to the rec is not supported (the gap is the DSO + OBA -30% stack)",
   "reason": "10.0% vs 26%; +25.6% vs P50 £215; open average £143.29 / £152.11, -32.7% / -28.6%; every January night under P25"
  },
  {
   "ref": "P14",
   "base": "565 / min 536 / rec 531",
   "recommendation": "Numbers only",
   "reason": "0% vs 24%; 60 of 60 at the minimum (special setup)"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 335",
   "recommendation": "Conflict: confirm 350 or record 330. The levers are the DSOs and the OBA (rows 8, 10)",
   "reason": "53.3% vs 25%; +32.5% vs P50 £249; open average £211.67, -14.7% vs P50"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 433 (was 450)",
   "recommendation": "Hold 450; do not accept 433 (about -£560 to 28 Feb, estimate; comp-central). No base cut (section 6)",
   "reason": "+15.7% vs 3-BR P50 £389; next 30 6.7% vs 28%; open average £243.14, -37.7%; fix-listing on every stay"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 301",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs 1-BR P50 £174; next 30 100% (long stay); 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / 307",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs P50 £174; next 30 100% (long stay)"
  }
 ]
}
```
