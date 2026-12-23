# Seeker Estates - Daily revenue report, 2026-12-23 (Wednesday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-23/kpi_pack.json` and `kpi_summary.md`. Headline last 30: 154 n / £34,105.42 / 36.7% / ADR £221.46 / RevPAR £81.20.
  - **9 check lines failing (10 yesterday).** P11 "paid vs price" moved from fail to warning (£234 paid vs £256 expected on 7 nights, -9%; yesterday -15%). It moved because PriceLabs lowered `booked_price` on booked nights, not because of a booking (channel §9; see conflict 12).
  - Still failing: paid-vs-price on P04 (-21%), P06 (-31%), P13 (-41%) and P20 (-19%); "not in PriceLabs" on P15-P19.
- All seven sections in `reports/2026-12-23/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-22/daily-report.md` (yesterday), the dashboard action list (23 Dec, before this step: **62 open**), the full id list (**194 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18-23 Dec are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 22 -> 23 Dec: **no new row**. The only change is a P02 Airbnb Dec 2025 stay that aged out of the 365-day window (723 -> 722 rows; no KPI effect; occupancy).
  - `prices.csv` 22 vs 23 Dec, compared on the 24 Dec-20 Feb overlap (pricelabs, market, comp sections).
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (comp-west 1,894 + comp-central 2,283 + comp-east 1,021 rows = 5,198) and `channel_checks.csv` (28 Airbnb rows). So the pack still lists all three as missing, and ARI, RGI and price percentiles are null in the pack.
- **`prices.csv` today starts 24 Dec.** Tonight (23 Dec) comes from the Smoobu live pull (occupancy, channel) or from PriceLabs `final_price` / `get_listing_prices` (market, pricelabs, comp-central). These are marked.
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4 / 6" and "adults" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02/P03/P07 blocks are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date. Its Smoobu block still starts 4 Jan 2027, so 23 Dec-3 Jan counts as inventory. The reopening stays with you as "confirm or revert" (day 15).
  - P14 gets numbers only (special setup).
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). **Today they are identical on 7-21 Jan** (prices.csv: both £160-£171 on every night) and differ on 3-6 Jan and from 22 Jan (comp-west). Row 17 makes them differ on every open January night.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).**
  - No min 1 or 2 is proposed on any P04 night.
  - **The unsynced copy 1455 still accepts 2-night stays (comp-east).** That breaks the rule on a listing PriceLabs cannot reach (row 2).
- **`darts_override_24oct`: not re-raised.** Only its recorded scope is asked (row 25).
- **Not raised again:**
  - the Booking.com +15% markup and derived plans (only whether +15% is live);
  - the Visibility Booster;
  - the 15% weekly / 20% monthly stay discounts (only the gaps beyond them: EW long stays at 0.68, P13 Monthly 25%);
  - Booking.com promotion stacking (size only);
  - P20 max 4 guests (the capacity-6 display stays "confirm or revert").
- **Handbacks.** P01, P08, P09 and P10 are out. **P12 is out after 13 Dec per policy and is shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **Reyhan made no logged edit after 21 Dec 12:06:39Z** (pricelabs: 0 entries at listing, group and account level for 22-23 Dec).
  - Their open edits that conflict with a standing decision or with the evidence are carried to you as "confirm or revert". The ones the evidence supports are recognised (section 2).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night.
- Live price = PriceLabs `pricelabs_price` in `prices.csv` 23 Dec. It equals Smoobu on every mapped open night: 0 mismatches today (pricelabs M1).
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Per-night results are in the rows. The scratch script is `/tmp/claude-0/s/091863761857/scratchpad/strategy23/size.py`.
- Bounds: `listings.csv` 23 Dec. Base, min and max are unchanged on all 23 listings (pricelabs).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **One record suggests Smoobu displays UTC+1** (P11 block, 20 Dec: PriceLabs `cancelled_on` 11:18:11Z vs Smoobu 12:18:10).
- **Where it matters today:** the P11 Booking.com record touched 22 Dec 20:52 (Smoobu) is about 19:52Z at UTC+1, or 20:52Z read as UTC. **Either way it is an hour or more after the P11 push in the evening wave (18:49:42Z), so it is not part of that wave.**
- London is on GMT in December, so "23:00 London" = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-23 Dec are in the container; nothing older.
   - Smoobu: **no availability or min-stay change on any open night, mapped or unmapped, 23 Dec-20 Feb** (occupancy). EW13 23-26 Dec is still min 3, EW13 28 Dec still min 2, and P11 30-31 Jan still min 3.
   - P20 26 Dec is still Blocked in Smoobu and PriceLabs (£598, min 1).
2. **No booking since 22 Dec on any channel, mapped or unmapped.** reservations.csv, the live Smoobu pull (06:58:39Z) and PriceLabs `get_pms_reservations` (0 rows, booked 22-23 Dec) all agree. No cancellation and no new block.
   - **One record touched with no visible field change:** P11 Booking.com 26 Dec-3 Jan, `modifiedAt` 22 Dec 20:52:12 (Smoobu). Dates, type, channel and price (£2,393.84) are unchanged. Channel reads it as pre-arrival details only; what changed is NOT CHECKED (occupancy).
   - It is the **third such touch in three days**, after P13 22-27 Dec (21 Dec 16:08) and P05 12-21 Jan (22 Dec 02:04).
3. **PriceLabs activity log since 22 Dec 07:00Z: 0 entries at listing, group and account level.** A control pull from 21 Dec returns the 24 known entries, the newest at 21 Dec 12:06:39Z, so the filter works (pricelabs, market). Live DSOs on EW13 and P11 have no `updated_at` after 21 Dec 12:06:38Z. **Nobody made a logged change between yesterday's run and today's.**
4. **The 22 Dec 18:38:56-18:52:01Z refresh-and-push wave has no log entry behind it (section 2).** The nightly 00:12-00:31Z wave ran only for P02 (00:11:55Z) and P12 (00:21:48Z).
5. **Process.**
   - Every PriceLabs call was read-only: pricelabs, market 16, comp-west 5, comp-east 5, comp-central 3, channel 1, occupancy 1. No write, sync, refresh or nudge tool was used.
   - **The market agent sent its 16 calls one per message.** Yesterday's breach (two calls in one message) was not repeated.
   - **Booking.com live: AWS WAF challenge at 07:03:55Z (channel)**; not retried, not bypassed. Vrbo was refused by the proxy (403). Agoda was not tried. Direct has no URL.
   - **P20 comp 757342335233586120 returned HTTP 410 twice and was replaced by 1452860543390941869** (comp-west; t-comps). No other comp was replaced.
6. **Smoobu pagination fault, day 27.** The full pull missed 3 ids and duplicated 3. Month pulls recovered them, and every affected record is outside every window (occupancy).
   - `booked_price` moved on **177 of 209 booked nights** overnight (channel), so it is still a moving reference.

## 1. Overnight: no booking; an unlogged refresh wave moved prices; no Reyhan edit

| Change | Detail | View |
|---|---|---|
| Bookings | **None** on any channel since 22 Dec 06:56Z. 7-day pickup (made 17-23 Dec, mapped) is unchanged at **2 bookings / 9 n / £1,177.95** | KPI scoreboard |
| PriceLabs log | **0 entries** (listing, group, account) since 21 Dec 12:06:39Z | section 2 |
| **PriceLabs refresh + push wave, 22 Dec 18:38:56-18:52:01Z** | 19 listings refreshed 1-2 s before each push, **incl. blocked P01, P07, P08, P09, P10**; no log entry; trigger UNKNOWN | section 2 |
| Engine, no setting change (moved at the wave) | **P11 24-25 Dec 230 / 238 -> 218 / 227** and 21 Jan 186 -> 165; **P04 6 Jan 116 -> 146** and **20 Feb 202 -> 172** (OBA -15% entering at lead 59, market inference); **P12 7 Jan 191 -> 210**; P05 29 Dec blocker 2,198 -> 2,181; **SEG NYE £3,040 -> £3,043** | section 5 |
| Nightly 00:12-00:31Z | ran **only for P02 (00:11:55Z) and P12 (00:21:48Z, no save: handback inventory fed again)** | sections 3, 4 |
| Airbnb | **P12 Christmas cards lost their strikethrough** (23-26 Dec £250 -> £276/n with the room +1.7%; 25-28 Dec too; comp-east); P13 Monthly still 25% on both listings; SEG Special offer still on (0.720) | sections 3, 6, 10 |
| 1455 (unsynced P04 copy) | **comp-east: still bookable 2-4 Jan £226/n, 2-5 Jan £200/n, 3-5 Jan £210/n (07:00:00-07:00:10Z)** over the booked 27 Dec-4 Jan stay; channel did not find it in 10 searches (conflict 1) | section 9 |

- **Lapsed unsold, 22 Dec (handback-aware): P14 £565 (min 3).**
  - Continuing adds P12 (stored £150 now; it was £209 at 22 Dec 06:56Z).
  - **Unmapped: EW13 unsold** (stored £190 at 06:58Z; it was £179 min 3 at 22 Dec 06:56Z).
  - **EW19 22 Dec was already booked**: the 22-30 Dec stay was made 6 Dec, so it is not pickup.
- **Tonight (23 Dec) open:**
  - mapped: **P11 £219 (min 2; the 23-25 Dec run is £664, exact-only)** and P14 £565;
  - continuing adds P12 £263 (min 3, not bookable);
  - **unmapped: EW13 £184 (min 3; 23-28 Dec is a 6-night open run, £1,365, min 3/3/3/3/2/2).**
  - **Market (night-level test):** neither N1 (49.2% vs fortnight 49.0) nor Camden (53.7% vs 54.0) is compressed tonight.
- **Orphans:** 0 orphan nights between bookings in the next 60, mapped or unmapped, in either P12 view (occupancy).
  - **Unsellable arrivals** (a run shorter than its min stay; occupancy, pricelabs M4): P11 30-31 Jan, P11 25 Dec, EW13 28 Dec, SEG 2 Jan, P20 7 Jan and 30 Jan, P05 11 Jan, 27-28 Jan and 5 Feb, P12 27 Dec (handback), P06 26 Dec (numbers only). All are the same as yesterday apart from price (row 21).

## 2. The 22 Dec 18:38-18:52Z wave: no logged change; person or automatic is UNKNOWN. Yesterday's Top 5: none applied

**Source:** pricelabs (activity log, wave, H1, H2, H4); market §2; comp-central / comp-west / comp-east / channel logs (all 0 entries).

**What the data shows (pricelabs):**
- **19 listings were refreshed and pushed one after another, 18:38:56Z-18:52:01Z.** Each listing was refreshed 1-2 s before its push, the same pattern as the nightly sync.
- **The order:**
  - SEG 18:38:57, EW19 18:39:00, P12 Vrbo 18:40:04;
  - P04 18:41:00, P20 18:41:01, EW13 18:41:06;
  - P13 18:44:56 / 18:45:02, P05 18:45:04, P06 18:45:10;
  - P14 18:46:20, P07 18:46:57;
  - P10 18:47:03, P01 18:47:05, P09 18:47:30, P08 18:47:58;
  - P13 Vrbo 18:49:10, P11 18:49:42, P11 Vrbo 18:52:01.
- market adds `last_refreshed_at` P04 18:40:59Z and P11 18:49:41Z.
- **It includes the blocked or handed-back listings P01, P07, P08, P09 and P10**, which nobody edits and which normally push at 04:30-05:30Z.
- **No base, min, max or DSO changed.** The prices moved through the uncustomized (market) price (H4).
- Not in the wave: P02, P12 2699998, the P02 Vrbo copy and P03 (Channex, pushed 23 Dec 06:35:49Z).

**The call: UNKNOWN.** Both readings fit the data:
- **Points to an automatic job:** there is no log entry, and the blocked listings are included.
- **Points to a person:** the hour is unusual (not the 00:12Z slot). Also, `get_user_logs` does not record a dashboard "Sync Now / refresh all" or an account-level customization save, so either would leave no entry.
- The same gap exists for the unlogged P20 / P04 refresh-and-pushes on 21 Dec at 08:07Z / 08:15Z.

**What to ask (row 11):**
- **PriceLabs support:** "What triggered the 22 Dec 18:38:56Z refresh on listing 3588993 and the sequence that followed to 18:52:01Z? The same question for the 21 Dec 08:07:15Z (3547481) and 08:15:28Z (3562176) refreshes. Do Sync Now, Refresh All or account-level customization saves appear in any log we can read?"
- **The team:** did anyone press Sync Now / refresh, or save an account-level setting, at about 18:38Z on 22 Dec? Did anyone use Reyhan's login then?

**Effect:**
- **It moved prices with no setting change** (section 5):
  - P11 Christmas -5%;
  - P04 6 Jan +£30 and 20 Feb -£30;
  - P12 7 Jan +£19;
  - SEG NYE +£3.
- **It also reset each listing's push clock to the evening.** That is why the nightly wave skipped those 19 listings (section 4).
- **Sync is clean:** the new prices reached Smoobu on every mapped open night (pricelabs M1).

**Yesterday's Top 5: applied or not** (pricelabs H2: live DSOs and 0 log entries; occupancy and channel for Smoobu and Airbnb)

| Yesterday's item | Status 23 Dec | Evidence |
|---|---|---|
| 1a. EW13 22 Dec -10% -> 0% | **Moot: lapsed unsold** | occupancy: no reservation covers 22 Dec (stored £190 at 06:58Z) |
| 1b. EW13 22-26 Dec min 3 -> 2 | **Not set (second day in the Top 5)** | Smoobu 23-26 Dec still min 3; live DSO 22-23 Dec -10% min 3, 24-26 Dec +5% min 3; channel: 23-24 and 23-25 Dec not offered on Airbnb |
| 1c. EW13 28 Dec min 1 | **Not set** | 28 Dec still min 2 (DSO updated 20 Dec 11:23:35Z) before the 29 Dec check-in (£273) |
| 1d. P11 30 Jan min 2 / 31 Jan min 1 | **Not set (second day)** | live DSO 15 Jan-28 Feb -2% **min 3** (21 Dec 12:06:38Z); 30-31 Jan £214 / £171 still unsellable as arrivals |
| 2a. a-reyhan-2112: revert EW13 8-28 Feb -3% | **Not reverted (second day)** | live DSO, created 21 Dec 11:15:55Z; 14 open nights 8-21 Feb at £210-232 |
| 2b. a-reyhan-2012: P05 Jan 0%, P04 Feb -2% / +5% / min 3 | **Not reverted (third day)** | P05 4 Jan £404 vs uncustomized £470 with -8% min 3 live; P04 1-21 Feb still -5% min 4 |
| 2c. Recognise P13 3-7 Jan -8% | Recognised (no change needed) | comp-west: hold, range -3% to 0% |
| 3a. P12 handback decision | **Undecided, day 20** | 51 open nights £10,741; nightly push 00:21:48Z |
| 3b. 1455: close 2-3 Jan | **Not done, day 54** (conflict 1) | comp-east: bookable 2-4 / 2-5 / 3-5 Jan |
| 3c. P06 reopening | **Undecided, day 15** | Smoobu block still from 4 Jan |
| 3d. Hidden Airbnb layers | **Not changed, day 55** | channel: 0.765 / 0.900 re-tested; new per-night finding |
| 3e. Both P13 Monthly 25% -> 20% | **Not done** (third day at 25% on 3090701) | channel §4: 3-31 Jan -£239.70 / -£238.30 vs 20% |
| 4. SEG NYE revert (about £3,157) | **Not done** | 29 Dec-2 Jan 669 / 656 / 674 / 525 / 519 = £3,043; no SEG save since 21 Dec 00:17:21Z |
| 5. Discounts the comps reject (a-discount-cut) | **No change** | P11 3-14 Jan still -5% (live); P04 Jan, P20 3-7 / 16-27 Jan, P13 10-20 Jan, P05 Valentine, SEG late January: no log entry |

- **Reyhan's open edits still live and against the evidence (confirm or revert, carried):**
  - EW13 8-28 Feb -3% (a-reyhan-2112);
  - P05 January -8%, P04 1-21 Feb -5% min 4, SEG 31 Dec +10% / 1-2 Jan -5%, P13 10-14 Jan -8% (a-reyhan-2012);
  - P04 4-31 Jan -10% min 3 and P20 3-7 Jan -5% (a-reyhan-1912);
  - P13 15-20 Jan -5% and P11 3-14 Jan -5% (a-reyhan-1612);
  - SEG 4 Jan-28 Feb -4% (a-reyhan-2011).
- **Recognised (the evidence supports them):**
  - P11 15 Jan-28 Feb -2% (with the 30-31 Jan min fix);
  - EW13 23 Dec -10% (tonight; comp-central);
  - P13 3-7 Jan -8%;
  - P11 23-25 Dec 0%;
  - EW13 3 Jan +20%.
- **Login question (for you; no names or addresses needed): does anyone else use Reyhan's PriceLabs login?** NOT CHECKED, tenth day. Nothing new today: there were no entries, so no new address. A third IP address on one login was seen on 21 Dec.

## 3. P12 Mile End: post-handback day 20, re-pushed again by the nightly sync (CRITICAL)

**Source:** pricelabs C1; occupancy (P12); comp-east Priority 2; channel §6; market §1, §3a.

- **Policy:** last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu still has no such block. Day 20, undecided. Owner agreement NOT CHECKED.
- **Open inventory (one calendar):**
  - pricelabs: **51 open nights, £10,741** = 24-27 Dec 4 n £1,105 (268 / 266 / 281 / 290) + 6 Jan-21 Feb 47 n £9,636. Smoobu = PriceLabs on every night.
  - Tonight: £263, min 3 (not bookable).
  - 27 Dec (£290, min 2) is still a one-night run before the 28 Dec check-in.
- **Pushed again by the nightly sync at 23 Dec 00:21:48Z with no save.** It is one of only two live listings the nightly pushed.
  - Engine +£59 on 37 of 50 nights: 24 Dec 260 -> 268, **7 Jan 191 -> 210**, 22 Jan 212 -> 202.
- **On sale:** Airbnb 1414703602412646285 is bookable on **14 of 18 stays** (comp-east).
  - **New:** the 23-26 Dec card rose £250 -> £276/n (+10.4%) while the room rose only 1.7%. **The visible strikethrough that was there yesterday (23-26 Dec £856 -> £750; 25-28 Dec £896 -> £784) is gone.** Its type and why it ended: NOT VERIFIED.
  - Booking.com and Vrbo: NOT CHECKED.

| View | Next 30 (23 Dec-21 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (unchanged) | 9/60 = 15.0% | -9 n / -£1,762.22 / **-48.7%** | 23-27 Dec 5 n £1,368 (min 3/3/3/2/2); 6-21 Jan 16 n £3,090 |

- **Decision (row 1, critical, day 20):**
  - **(A) Handed back:** close P12 everywhere from tonight except the booked 28 Dec-5 Jan:
    - Smoobu "Blocked channel" on 2699998;
    - the Airbnb calendar;
    - the Booking.com calendar;
    - PriceLabs 2699998 and the Vrbo copy `_386e…` > Sync toggle off.
    - Reyhan's P12 DSOs then become moot.
  - **(B) Continuing:** update `policy.json handbacks.P12`, then row 23.
- **If continuing (comp-east, 23 Dec; conflict 6):**
  - **Christmas:** 23-26 and 23-28 Dec now sit **about 11% and 9% above** the band-based range (band n 5-8, comp n 1: thin). The cause is the lost Airbnb strikethrough, not PriceLabs.
    - **Preferred lever:** find and restore the visible Airbnb discount (policy `airbnb_visible_discounts`).
    - The PriceLabs equivalent (23-25 Dec +2% -> about -9%, 24-25 Dec 268 / 266 -> about 239 / 237) is the fallback only.
  - **Tonight:** min 3 -> 1 (same-day; it blocks every arrival tonight).
  - 24-27 and 25-28 Dec: hold.
  - **6-9 Jan -5% -> 0%** (212 / 210 / 196 / 189 -> 223 / 221 / 206 / 199, **+£42**).
  - **10-14 Jan -5% -> 0%** (185 / 183 / 185 / 190 / 189 -> 195 / 193 / 195 / 200 / 199, **+£50**).
  - 15-16 Jan 0% optional (+£21).
  - From 18 Jan, hold the room (the 28-day layer: the 18-21 / 19-21 Jan cards fell 4.1% / 5.6% with the room flat).
  - Market: Mile End is still the weakest submarket to January (25 Dec-1 Jan -13.6, January -8.5 vs STLY).
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 36): 14/19 on the strict rule; the evening wave reset the clock

**Source:** pricelabs push freshness, H1, M1; market §2.

| Listing | Previous push (Z) | This push (Z) | Interval (upper bound) | Trigger | Strict rule |
|---|---|---|---|---|---|
| 14 of 19 non-Vrbo listings | 22 Dec 00:12-05:24 | 22 Dec 18:38-18:52 or 23 Dec 00:11-00:21 | under 24 h | evening wave or nightly | **pass** |
| **P20** 3547481 | 21 Dec 08:07:16 | 22 Dec 18:41:01 | **34 h 33 m 45 s** | evening wave (unlogged) | fail |
| **P04** 3562176 | 21 Dec 08:15:30 | 22 Dec 18:41:00 | **34 h 25 m 30 s** | evening wave | fail |
| **EW13** 3593000 | 21 Dec 11:16:26 | 22 Dec 18:41:06 | **31 h 24 m 40 s** | evening wave | fail |
| **P11** 3064196 | 21 Dec 12:07:06 | 22 Dec 18:49:42 | **30 h 42 m 36 s** | evening wave | fail |
| P03 Channex (intentional block) | 22 Dec 02:59:40 | 23 Dec 06:35:49 | 27 h 36 m 09 s | Channex | fail |
| P13 Vrbo `_3d48…` | - | 22 Dec 18:49:10 | **42 h 19 m 29 s** | wave | over 24 h |
| P11 Vrbo `_7fd3…` | - | 22 Dec 18:52:01 | 30 h 41 m 19 s | wave | over 24 h |
| P02 Vrbo `_ca1c…` | - | 24 Feb 2026 | **302 days** | none | push on, not pushing (t-p02-vrbo) |

- **Strict rule** (pushed by 07:00Z and under 24 h since the previous push): **14 of 19 non-Vrbo listings pass on recorded data** (yesterday 12/19).
  - The five failures are the listings the nightly skipped on 22 Dec, which the evening wave then caught 30-35 h after their previous push.
  - `last_date_pushed` keeps only the latest push, so these intervals are upper bounds. A push on 22 Dec between 06:53Z and the wave would be unseen.
- **The nightly 00:12-00:31Z wave ran only for P02 and P12.** The listings pushed in the evening were skipped, and so was the usual 04:30-05:30Z wave for P01, P07-P10 and P14.
  - **This is the second night that fits a per-listing cycle of about 24 h counted from each listing's last push, rather than a fixed nightly time** (pricelabs, inference).
  - At 07:00Z every live listing was 6 h 38 m to 12 h 21 m old.
- **Sync is clean today:** 0 open nights with a gap over £2 on P12 (51), P11 (46), P13 3064856 (50), P05 (32), P14 (60), P06 (3), P20 (35) and P04 (49) (pricelabs M1; kpi_pack `sync_issues` empty).
  - The wave's prices reached Smoobu: P04 6 Jan £146 / £146; P11 24 Dec £218 / £218.
  - Unverifiable (no Smoobu column): 3090701 (50 open nights), SEG (34), EW13 (20), EW19 (2). P03 is on Channex.
- **Recommendation (row 11):**
  - Ask the wave question in section 2.
  - State the rule: **(a) a fixed nightly time** (then raise the per-listing drift with PriceLabs support), **or (b) "every listing pushed within 24 h"**. Today: 14/19 strict, every live listing under 24 h at 07:00Z except the P02 Vrbo copy.
  - Check whether the P13 Vrbo copy (42 h 19 m) is live.
  - Ask why the P02 Vrbo copy is still push-on.

## 5. Engine moves overnight (not edits): what to check

**Source:** occupancy (Smoobu list diff on open nights, incl. tonight); pricelabs H4; market §2 (`reason` pulls); comp-central; comp-west; comp-east. **No setting changed. The prices moved at the 18:38-18:52Z refresh through the uncustomized (market) price.**

| Listing | Move on open nights (Smoobu 22 vs 23 Dec) | Cause (where read) | Check |
|---|---|---|---|
| **P11** | **-£88 on 46 nights** (PriceLabs file 24 Dec-20 Feb: -£77 on 27). **23-25 Dec £698 -> £664 (230 / 230 / 238 -> 219 / 218 / 227)**; 21 Jan 186 -> 165; 20 Feb 255 -> 227; 6 Jan 143 -> 161 | **24 Dec `reason`: base 286, seasonality -8%, demand factor -8% (STR -7%) -> £243, OBA -10% -> £218. 25 Dec: seasonality -12%, demand 0% -> £252, OBA -10% -> £227** (market). The uncustomized price fell about £12 **while Camden 23-24 Dec picked up +4.2 / +2.8 points** | none on Christmas: comp-central `recommend` says hold (section 8); `reason` on 21 Jan |
| **P04** | **+£76 on 48 nights**: **6 Jan 116 -> 146** (uncustomized 124 -> 165); **20 Feb 202 -> 172**; 21 Jan 132 -> 126; the rest +£1-3 | **20 Feb `reason`: uncustomized £213 -> OBA -15% -> Reyhan's Feb DSO -5% -> £172.** Yesterday's £202 = £213 x 0.95, so the OBA was not applied at lead 60 and **applies from lead 59** (market inference from two data points). PriceLabs tags 19-20 Feb "Charli XCX", `optimal_price` £187 / £190 | 6 Jan `reason`; 18-20 Feb in row 9 |
| **P12** | +£62 on 51 nights: **7 Jan 191 -> 210**, 22 Jan 212 -> 202, 24 Dec 260 -> 268 | NOT CHECKED | handback first (row 1) |
| **P13** | 3090701 +£66, 3064856 +£31 (+£1-3 on most nights; none of £10 or more) | NOT CHECKED | twins row 17 |
| **SEG** | +£31: **NYE 29 Dec-2 Jan £3,040 -> £3,043** (669 / 656 / 674 / 525 / 519); 2 Jan 514 -> 519; 5 Feb 330 -> 324 | NOT CHECKED; the NYE slide stopped | row 10 |
| **P20** | -£9 on 34 nights: 4 Jan 227 -> 245; **21 Jan 221 -> 242** (lead-29 step-up, third day); **20 Feb 263 -> 232** | 20 Feb fits the lead-59 OBA entry (inference, not pulled) | 20 Feb in row 18 (optional) |
| P05 | -£62 on 31 nights: **29 Dec blocker 2,198 -> 2,181**; -£1-3 a night elsewhere | NOT CHECKED | row 12 |
| EW13 | -£3 on 20 nights: 23 Dec 183 -> 184; 24-27 Dec +£1-3; February -£1-3 | NOT CHECKED | section EW |
| EW19 / P06 / P14 | +£1 (30 Dec 325 -> 326) / -£1 / 0 | - | - |

- **Unlogged cuts on open nights, summed here: about £163, handback-aware** (P11 -£88, P05 -£62, P20 -£9, EW13 -£3, P06 -£1). Yesterday it was £461.
  - Unlogged rises excl. P12: about £205 (P04 +£76, P13 +£97, SEG +£31, EW19 +£1).
  - P12 +£62 (handback).
- **The P11 Christmas cut runs against the market:** Camden 23 / 24 Dec picked up +4.2 / +2.8 points overnight.
  - The demand factor turned -8% at the refresh (market).
  - The comps still say hold, not raise (comp-central P67 / +67% kept, n 3, survivor bias; P81 / +33% wider, n 16). **Call: hold, no cut and no raise** (row 16; conflict 9).
- **Forecasts scored (market):** P20 21 Jan forecast about 245, actual 242: a miss by £3 against the ±£2 rule (0 of 1); the step-up did come. No new forecast.
- **The 20 Feb drops on P04, P11 and P20 (-£28 to -£31)** hit the last date of yesterday's file. P04's is explained (lead-59 OBA); the P11 / P20 causes are inferred, not pulled.

## 6. Scott Ellis Gardens (3588993, unmapped): NYE stopped sliding; offer day 32; customizations read

**Source:** occupancy; pricelabs H2, H5; channel §3; comp-central SEG; market §3a, §5.

- **No Scott Ellis Airbnb booking for 24 days** (last created 29 Nov).
  - Next 30: **25/30 = 83.3%, £5,533.90** (window roll: the booked 22 Dec left, the booked 21 Jan entered).
  - Next 60: 27/60 = 45.0%.
- **NYE run** (open 29 Dec-2 Jan, min 4 / 4 / 3 / 2 / 2): **669 / 656 / 674 / 525 / 519 = £3,043** (yesterday £3,040; +£3, engine). The DSOs are unchanged since Reyhan's 21 Dec 00:17Z cuts (31 Dec +10%, 1-2 Jan -5%).

| Stay (lead) | Smoobu 23 Dec (22 Dec) | Airbnb card room (channel, 0.720) | comp-central position | Market |
|---|---|---|---|---|
| **29 Dec-3 Jan (6)** | £3,043 (£3,040) | **£2,190.96 (-£852.04)** | P11 / -30% 3-bed band (n 9) | over P75 on 5 of 5 |
| 29 Dec-2 Jan (6) | £2,524 (£2,526) | £1,817.28 | **P17 / -42% band (£851, n 6)** | NW8 29-30 Dec -4.2 / -7.4 vs STLY |
| 31 Dec-3 Jan (8) | £1,718 (£1,714) | £1,236.96 | P14 / -34% band; P0 / -26% rated wider (n 1) | **NW8 31 Dec 69.0% vs fortnight 52.6% (+2.6): compression**; SEG £674 vs F £502.7 (+£171.3): priced |
| 1-3 Jan (9) | £1,044 (£1,039) | £751.68 | P33 / -54% (n 3) | **1 / 2 Jan +8.5 / +8.6 vs STLY** |

**SEG NYE, one call (conflict 3): revert Reyhan's two cuts, nothing more.**
- **The revert:** 31 Dec +10% -> +20% (674 -> about 735, min 3 kept), and 1-2 Jan -5% -> 0% (525 / 519 -> about 553 / 546, min 2 kept). Hold 29-30 Dec (669 / 656; NW8 -4.2 / -7.4 vs STLY).
  - **£3,043 -> about £3,159 (estimate, +£116).**
- **comp-central's +10% (to about £3,347, +£304 list) is not taken:**
  - `recommend(1.00, 0.59)` is capped at +10% because the rated sample is n 0-1 and SEG has 0 reviews;
  - the list price is already over the market P75 on 5 of 5 nights;
  - PriceLabs already prices NYE £171 over its fortnight (market).
- **The 20% Special offer (day 32) stays your separate call.**
  - Every SEG card is 0.720 x Smoobu + £165. **29 Dec-3 Jan: £2,190.96 vs Smoobu £3,043 (-£852.04).**
  - **Do not stack:** if you end the offer, skip this revert and the late-January rise (row 13).

**Customizations read live today (pricelabs H5; t-pl-1819dec-0412):**
- **Seasonality customization: off.** So yesterday's "seasonality -17%" on 1 Jan is PriceLabs' own seasonality, not a custom profile.
- **Booking Recency: on, default** (5% after 15 days without a booking, rising to 15% at 45 days, on the next 30 days).
  - SEG's latest `booked_date` in the price file is 10 Dec, so **recency starts about 25 Dec** (inference). That is two days before the NYE run's lead drops under a week.
  - Propose off (row 19).
- Occupancy profile: Market Driven. Last-minute: 0% within 28 days.
- **Min-stay profile:** weekday 3 / weekend **4** within 90 nights; 4 / 5 within 120; 5 / 6 within 240; 6 / 7 within 365.
  - **15 open SEG nights have min 4, including 29-30 Dec.**
  - Against the pack rule (2-3 nights; 5 from 2+ months ahead; 7 from 4+ months), weekends inside two months ask 4, and from four months SEG asks 5-6 where the rule says 7.
  - **SEG is not in the info pack: does the pack rule apply to it?** Your call (row 19).
- **24 Jan-16 Feb (comp-central):**
  - cards P0 vs kept on every stay: 24-28 Jan -34%, 29 Jan-2 Feb -29%, 12-16 Feb -26%;
  - P8-P35 wider;
  - `recommend(0.47, 0.25)` raise +10%;
  - 20 of 24 nights are under the NW8 3-bed P25 (£311).
  - Proposed under a-reyhan-2011: **DSO -4% -> +5% on 24 Jan-16 Feb (24 n, £6,794 -> £7,431, +£637**; e.g. 24 Jan 247 -> 270, 5 Feb 324 -> 354, 13 Feb 313 -> 342), with Booking Recency off. Inside bounds (£170-£4,000).
- **Booking.com test (t-seg-bcom-1812):** still NOT CHECKED (WAF).
  - Expected Standard = ceil(Smoobu x 1.15) for 29 / 30 / 31 Dec / 1 Jan: **£770 / £755 / £776 / £604** (channel §3).
  - Cleaning is £165 on Airbnb vs £150 elsewhere (t-seg-fee-1312, day 11).

## 7. P06 Marylebone: reopening still unconfirmed (CRITICAL, day 15)

**Source:** occupancy (P06); pricelabs; channel §6; comp-central P06; market §3a.
- The block still starts **4 Jan 2027**.
  - Next 30: **9/12 = 75.0%** of non-blocked nights, £2,338.37 (market 39%).
  - Open: 24-26 Dec, 351 / 361 / 383 = £1,095, exact-only (min 3 / 2 / 2). Smoobu = PriceLabs.
  - The record touched 22 Dec (P05) is not a P06 record.
- **Numbers only (policy):**
  - Airbnb 24-27 Dec card room £837.66 (0.765).
  - comp-central: 24-27 Dec **P15 / -34% wider** (£516, n 13); 25-27 Dec P46 / -0%. 24-25 and 24-26 are not bookable (min 3 on 24 Dec).
  - Rating 4.36 (14).
- **Decision (row 4):**
  - **(A) Confirm:** record in `policy.json intentional_blocks` that P06 is blocked from 4 Jan 2027 only.
  - **(B) Revert:** re-block 24-26 Dec (honour the booked stays) and remove the P06 DSOs.

## 8. P11 Camden: no pickup; engine cut Christmas 5% (hold, no cut); January / February discounts still unsupported

**Source:** occupancy (P11); channel §9, §12; comp-central P11; market §2, §3b, §5; pricelabs H2, H4, M4.

- **Forward:**
  - Next 30: **8/30 = 26.7%** vs market 35% (Soft; -1 n, window roll).
  - Next 60: **14/60 = 23.3%**.
  - **Pace 30: -18 n / -£1,716.34 / -43.3%** (22 Dec -34.8%).
  - **Most of the move is last year's side:** STLY gained 24-25 Dec 2025 (2 n, £264.62, booked 23 Dec 2025 at lead 1) and lost 22 Dec 2025. Our side lost only the booked 22 Dec night (-£274.05). STLY is incomplete, so it is not used for the class.
  - Open in the next 30: 23-25 Dec (219 / 218 / 227 = £664, min 2, exact-only; 25 Dec unsellable as an arrival) and 3-21 Jan (19 n, £2,965).
- **Booking.com record touched with no visible change:** 26 Dec-3 Jan, 22 Dec 20:52 (Smoobu). It is the third such touch in three days. The extranet view is NOT CHECKED (row 28).
- **Christmas: hold, no cut (conflict 9).**
  - The engine took 24-25 Dec 230 / 238 -> 218 / 227 (-5%) at the 18:49Z refresh.
  - comp-central `recommend(0.57, 0.53, P67-P81)`: hold. At list, 24-26 Dec is £330.38 = P67 / +67% kept (n 3, survivor bias) and P81 / +33% wider (n 16).
  - market: Camden 25 Dec -14.2 vs STLY; tonight not compressed (53.7 vs 54.0). The market offers an optional +5% on 24 Dec (about £229).
  - **Not taken:** the comps say hold, and it is 1 day out. No further cut either.
- **January / February (comp-central, horizon-matched `recommend`; market agrees on direction: January open nights 25 of 29 under the mixed P50, 5 under P25; Camden January +2.6, February +6.3 vs STLY):**
  - **6-14 Jan: `recommend(0.30, 0.35, P0-P38)` raise +5% = DSO -5% -> 0%** (9 n £1,367 -> £1,440; e.g. 6 Jan 161 -> 169, 10 Jan 144 -> 152). Hold 3-5 Jan (P62 / +2.6% at 0%).
  - **15-20 Jan: -2% -> 0%** (Reyhan's step recognised; £949 -> £968). 18-21 Jan is P14 / -16% kept after the engine's 21 Jan -11%.
  - **21-28 Jan: -2% -> 0%** (£1,466 -> £1,496). **29-31 Jan: hold** (29 Jan-1 Feb P56 / +14% kept; both sets say hold; narrowed from yesterday's 21-31 Jan).
  - **7-14 Feb: -2% -> +3%** (8 n £1,578 -> £1,660; e.g. 12 Feb 220 -> 231). This is the upper end: the wider set says hold on 7-10 Feb.
  - **Total: +£204 list sized here** (comp-central "about +£202"; per-night rounding).
- **30-31 Jan (unsellable arrivals):** min 3 on a 2-night run (£214 / £171) before the 1-7 Feb stay. **Set 30 Jan min 2 and 31 Jan min 1** (t-gapfill-2012 / a-reyhan-2112; P11 is not P04, so min 1 is allowed). Second day asked.
- **Half term 17-18 Feb (market, night level):** Camden 19.0 / 19.7% vs fortnight 17.6, +4.0 / +4.4 vs STLY. **+5% (198 / 204 -> 208 / 214)** in row 18.

## 9. P04 Barking: 1455 still sells booked nights (day 54); January and February cuts still not supported; 20 Feb lost £30

**Source:** occupancy; channel §5, §6; comp-east Priority 1 and 1455; market §2, §5; pricelabs M1, M4.

- **Forward:**
  - Next 30: **12/30 = 40.0%** vs market 21% (Soft; -1 n, window roll). Booked 21 Dec-3 Jan, tonight included.
  - `recommend` 30 d raise +10% / 60 d raise +5% (median comp percentile P27, n 10).
  - Quality -0.15 (cap; 4.33 (12) vs 4.83 (30)).
- **60-day market position** (comp-east): 4-18 Jan median **P20** (9 of 15 nights strictly under P25, 3 at P25; ours £121 vs P50 £151); 19-31 Jan P31; 1-20 Feb P41.

| Open stay | Today (DSO) | comp-east | Market | Sized here |
|---|---|---|---|---|
| **4-18 Jan** | 15 n **£1,883** (-10% min 3) | 4-7 Jan P25 / -18.3% (range +4% to +22%); 8-11 Jan P29 / -29.5% (+21% to +42%); 12-15 Jan P25 / -31.2% (+24% to +45%); 15-18 Jan P33 / -28.6% (+19% to +40%) | 4-18 Jan P20; Barking January 10.1% (-1.5 vs STLY) | **DSO -10% -> +5%: £1,883 -> £2,195** (e.g. 4 Jan 149 -> 174, 8 Jan 116 -> 135, 15 Jan 125 -> 146) |
| **19-31 Jan** | 13 n **£1,689** (-10%) | 21-24 Jan P33 / -16.1% (+1% to +19%); 22-25 Jan P25 / -17.5% (+3% to +21%); 25-28 Jan P43 / -11.7% (-4% to +13%); 29 Jan-1 Feb P29 / -13.8% (-1% to +16%) | P29-P32 | **DSO -10% -> 0%: £1,689 -> £1,875** (e.g. 22 Jan 135 -> 150) |
| **1-17 Feb** | 17 n **£2,436** (-5% min 4, Reyhan 20 Dec) | 5-9 Feb **P20 / -11.9%** (n 5), range -4% to +14% | Barking February 7.3% (+0.9) | **DSO -5% -> -2%: £2,436 -> £2,513** (0% would be £2,564) |
| **18-20 Feb** | 171 / 172 / 172 (-5%; **20 Feb was 202 yesterday**) | 16-20 Feb **-22.4% vs band (n 13; comp n 1, thin), range +10% to +29%** | **Barking 21.5 / 21.5 / 20.8% vs about 6-7% (+16.7 / +15.3 / +15.7 vs STLY): half term + Charli XCX, O2, 19-20 Feb**; PriceLabs `optimal_price` 187 / 190 on 19-20 Feb | **DSO -5% -> +5%: 171 / 172 / 172 -> 189 / 190 / 190 (+£54)** |

- **Stated override (unchanged):** positioning supports +4% to +45% on the 4-18 Jan stays. I stop at **+5% DSO on 4-18 Jan and 0% on 19-31 Jan** (comp-east's own split). The reasons:
  - Barking January is 10.1% (-1.5 vs STLY);
  - comp 1561622457725657732 (4.0) prices at £110-121/n;
  - P04's quality line is the -15% cap.
- **February, one call (conflict 4): -2% on 1-17 Feb (comp-east) and +5% on 18-20 Feb (market) are compatible.**
  - comp-east's 16-20 Feb range (+10% to +29%, band basis) contains +5% on all three nights.
  - The 5-9 Feb range (-4% to +14%) contains -2%.
  - **Changed from yesterday:** 20 Feb moves from "hold" to +5%. Yesterday it sat £42.4 over its fortnight. Today the OBA's -15% reached it at lead 59 (202 -> 172), and it sits £18 under PriceLabs' own `optimal_price`.
- **Min 4 on 1-21 Feb (Reyhan, 20 Dec): 21 open nights at min 4 inside two months** (pricelabs M4). That is above the policy 2-3 band and the P04 3-night floor. **Confirm or revert to min 3** (row 9; not quantified).
- **1455 (unsynced, 4.69 from 26), day 54 (conflict 1): still sells 2-3 Jan over the booked 27 Dec-4 Jan stay.**
  - Bookable in comp-east's wide searches: **2-4 Jan £226/n (£452 total, strikethrough £511; 07:00:00Z), 2-5 Jan £200/n (£600; 07:00:04Z), 3-5 Jan £210/n (£420; 07:00:10Z).** These are the same prices as yesterday.
  - Channel's room page for 2-5 Jan is live (HTTP 200, 07:01:47Z), with "Save £84 with a last-minute discount".
  - It still accepts **2-night stays** (2-4, 3-5 and 19-21 Jan). 19-21 Jan was cut again, £214 -> £201.50/n (cause NOT VERIFIED).
  - **Fix (row 2):** close 2-3 Jan now, then 24 Dec-4 Jan, then unlist it or block everything and map it to 3562176.

## 10. P13 Shepherd's Bush: 15-20 Jan at P0 for a seventh day; twins identical on 7-21 Jan; Monthly 25% on both; a new review

**Source:** comp-west P13; channel §4; occupancy; market §3b, §4, §5; pricelabs H4.
- **Booked to 2 Jan; no booking change.**
  - Next 30: **11/30 = 36.7%** (market 32%); Soft.
  - Pace +7.9% (STLY incomplete, not used).
- **Engine:** +£1-3 on most open nights (3064856 +£31, 3090701 +£66). **The twins are identical on 7-21 Jan** (both £160-£171), differ on 3-6 Jan (3090701 dearer) and from 22 Jan (3064856 dearer).
- **January positioning (comp-west; same-id comp medians flat on 15 of 20 stays):**
  - **3-7 Jan: hold (0%) on both twins; range -3% to 0%. Unchanged.** 3-6 Jan P75 / P88 and 5-7 Jan P83 / P83, 25-28% over the review line after a further comp cut on 5-7 Jan. **Reyhan's -8% is supported: recognise it.**
  - **10-14 Jan: +3.3% (DSO -8% -> -5%), range 0% to +5%.** 10-13 Jan P38 / -2.7%; same-id comps flat for a sixth day.
  - **15-20 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +10%. Seventh day at P0** (15-18 Jan P0 / -25.9%; 16-19 Jan P20 / -24.5%; 11-16% under the line). The same-id median is flat at £245.33.
  - 21-27 Jan: hold (range 0% to +5%). 28-31 Jan: hold (range now -3% to +3%).
- **Twins (policy `twin_listings`), row 17:**
  - 3064856 at the comp-west level, 3090701 one point lower on 10-20 Jan.
  - 3090701 7 Jan -8% -> -9% (160 -> 158) and 8-9 Jan -5% -> -4% (167 / 165 -> 169 / 167).
  - 3064856 21 Jan 0% -> +1% (171 -> 173).
  - After that the twins differ on every open night 3-21 Jan.
- **Airbnb Monthly is still 25% on both listings** (third day on 3090701).
  - 3-31 Jan: **3064856 -£1,198.50 (25.0% of £4,794), -£239.70 vs 20%; 3090701 -£1,191.50 (25.0% of £4,766), -£238.30 vs 20%** (channel §4).
  - One flat, so one exposure of about £239 per 28-night stay. None is on the books. The author is not in the data (row 20).
- **Reviews:** **3090701 4.42 (12) -> 4.46 (13)** (one new review; text NOT READ). 3064856 is 4.21 (14). Comp median 4.75 (16). `quality_premium` -0.116 / -0.15 (cap) (row 35).
- **Events (market):**
  - **15-16 Feb half term:** SB 16.2 / 13.7% vs fortnight 10.4. +5%: 3064856 182 -> 191, 3090701 172 -> 181 (row 18).
  - **20 Feb England v Italy:** SB +4.2 vs STLY; 3064856 189 vs fortnight 200.5. +6% -> about 200 (row 18).
  - **14 Feb England v France:** -£1.9 / -£2.9 under the fortnight. Below the threshold for a row.
- **January weekends and the 5-7 / 12-14 / 19-21 Feb weekends: P13 is not offered** (min 3 / min 4; comp medians £200.00-£256.50). Reported, not proposed (owner call).
- **a-p13-base-0312: keep base 270 (thirteenth day).** 10-13 Jan at P38 and 15-18 Jan at P0 with today's base and DSOs leave no room for 250.

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **January after Reyhan's -8%** | open 4-11 Jan 8 n £3,172; 21-28 Jan 8 n £2,858 | comp-central: at -8%, **4-7 Jan P0 / -4%, 7-11 P0 / -4%, 8-11 P0 / -4% kept**; with no DSO every stay is inside the **+9.6% quality line** (4.74 (43) vs 4.50 (17)) except **21-24 Jan at 0% = +13.4%**; market: SJW January 26.5%, +1.6 vs STLY | **Row 8: 4-9 Jan -8% -> 0%, 10-11 Jan -5% -> 0%, 22-28 Jan -8% -> 0%; 21 Jan hold -8%: +£463 sized here** (comp-central +£490) |
| P05 | Valentine 13-16 Feb | **426 / 397 / 392 / 395 = £1,610** (-2%) | comp-central: **12-16 Feb £418.75 = P0 / -30% kept (n 2), P20 / -7% wider; +10% supported** | **Row 15: DSO -2% -> +10%, £1,610 -> £1,807 (+£197)** |
| P05 | Half term 18-19 Feb | 406 / 417 (-2%) | market: **SJW Thu-Fri 23.1 / 22.9% vs 18.8**; 15-17 Feb withdrawn (18.0-19.4 vs 18.8) | **Row 18: -2% -> +3% (406 / 417 -> 427 / 438, +£42)** |
| P05 | 29 Dec gap-blocker | £2,181 (+300%, min 1); card £1,668.46 (0.765) | kept n 0 | confirm intent (a-reyhan-0912) |
| P05 | Base 580 | +1.9% vs 4-BR P50 £569 (market.csv 23 Dec); **PriceLabs recommended base now 546** (was "Unavailable"); next 30 66.7% vs 40% | still no stay made at the 580 base (occupancy) | hold and record (a-reyhan-1312) |
| P20 | **3-7 Jan** | 251 / 245 / 218 / 213 / 224 = £1,151 (-5%) | comp-west: **3-6 Jan P36 / -17.3%, 2.7% under the x0.85 line**; 5-7 Jan P50 / +0.3%; +5.3% supported (range 0 to +10%) | **Row 14: -5% -> 0%, £1,151 -> £1,211** (comp-west about £1,212) |
| P20 | 16-27 Jan | -5% (9 Dec), 12 n £2,712 | **16-19 Jan P25 / -20.8%, 6.8% under the line**; 21-24 Jan P56 / +0.9% | **Row 14: -5% -> 0%, £2,712 -> £2,856** (comp-west about £2,855) |
| P20 | 20 Feb (Charli XCX, O2) | 232 (263 yesterday; lead-59 drop) | market: CW 10.5% vs 6.5; £4.4 under its fortnight; P20 above the mixed P50 every night | **Row 18 (optional): +3% -> about 239 (+£7)** |
| P20 | **26 Dec** | **Blocked in Smoobu and PriceLabs (£598, min 1)**; not offered on Airbnb (third day) | comp-west: like-for-like n 0 (19th day); wider one-night median £479 (n 14) | **Say whether the block is intended (row 12)** |
| P20 | status / capacity | next 30 **18/29 = 62.1%** vs 30%; rating 5.0 (5); **capacity 6 (day 35)** vs policy 4; comp median now 4.70 (20) after the replacement | comp-west `personCapacity` 6 (07:00:02Z) | confirm or revert (row 24) |
| P01 | handed back | no comp set; pushed in the 22 Dec evening wave (18:47:05Z) | policy | off the agenda |
| P14 | all nights | **£565 = min; 60 of 60 open nights at the floor**; 0% booked next 7 / 30 / 60 | comp-central: +122% to +131% vs kept median (£245-£254) | **numbers only** |
| P02 / P03 / P07 | blocked | P02 31 Dec 163 (below P25 177), 1 Jan 158 now below P25; P03 31 Dec 349, 1 Jan 360; P07 1-bed band £174-£233 | intentional blocks | numbers only; **P02 Vrbo copy push on, last push 24 Feb 2026 (302 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5); comps 49956451 / 52679401 unpriced on 7 of 7 stays (third day) | numbers only | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H2, H3, M4; channel §2; market §1, §3a, §5; comp-central EW.

**22 Dec: EW13 lapsed unsold. EW19 22 Dec was already booked** (the 22-30 Dec stay, made 6 Dec, checked in 22 Dec; not pickup).
- **Tonight EW13 is open at £184, min 3.** The 23-28 Dec run is 6 n, £1,365 (184 / 220 / 222 / 229 / 237 / 273), min 3/3/3/3/2/2, before the 29 Dec arrival. `occupancy_next_7` is 0%.
- Next 30: EW13 **23/30 = 76.7%** (the booked 21 Jan entered); EW19 **29/30 = 96.7%** (compressed; it rests on the 52-night stay sold at 0.68).
- Market: N1 February is **16.5% (-10.4 vs STLY; from -8.4)**, the weakest cell, and N1 tonight is 49.2% vs fortnight 49.0 (not compressed).

**Long stays: the 0.68 leak is unchanged** (channel §2)

| Flat | Stay (Smoobu) | Room | Per night | Paid / 18 Dec reference | Gap vs policy 0.80 |
|---|---|---|---|---|---|
| **EW13** | 4 Jan-8 Feb, 35 n | £4,251.36 | £121.47 | **0.6800 of £6,252** | **-£750.24, exact** |
| **EW19** | 31 Dec-21 Feb, 52 n | £6,704.80 | £128.94 | 0.68 (estimate) | -£1,183.20, estimate |

- Short EW cards show **no last-minute line**: 0.720 at lead 1-11 (hidden 0.9 x Special offer 20%) and 0.800 at lead 0. So the extra 0.85 on the long stays is still unexplained.
- Today's new finding (the 15% last-minute applies per night within 28 days, section a-airbnb-rules) would touch only the nights inside 28 days of booking. **"Last-minute 15% on 28+ nights" stays an estimate.** There is still no open EW 28-night run inside 28 days to test it.
- **Setting:** Smoobu > Channel Manager > Airbnb > 3593000 / 3593001 > Default pricing rules: no last-minute rule on 28+ night stays (row 3).

**Tonight and Christmas (conflict 2)**
- **Tonight (23 Dec): keep Reyhan's -10% (£184).** All three sources agree:
  - market: N1 not compressed, hold;
  - comp-central: 23-26 Dec card £217/n = **P67 / +1% kept (n 3)**, P67 / +29% wider (n 42);
  - channel: 23-26 Dec room £500.80 at the lead-0 layer 0.800.
  - A 1-night release at min 1 would show about £297 (0.8 x 184 + £150) = wider P89 / +66%. It would sell on cleaning, not price, so it is not proposed.
- **23-26 Dec min 3 -> 2 (today).** It opens 23-25, 24-26, 25-27 and 26-28 Dec, the four 2-night stays the min blocks.
  - comp-central: the 2-night cards would be about £237-£243 = wider P52-P71; at adults 4, 23-25 Dec is P50 / +0% wider.
  - `recommend(0.00, 0.56)` -> fix-listing on both sets: **no price cut is supported**.
- **24-27 Dec price: hold (220 / 222 / 229 / 237). Market's -5% trigger (about 209 / 211 / 218 / 225, estimate) is not fired tonight.**
  - The trigger was set on 2 Dec as "hold with min 2, -5% if unsold at 23 Dec 23:00 London". Min 2 never went live, so 2-night Christmas stays have not been offered yet, and a price cut would test the wrong lever.
  - The comps put 24-27 Dec at kept P67 / +12% and 25-28 Dec at P50 / -16%. The market's "LOWER" rests on the mixed P50 (195-203) and N1 Δ STLY -8.0 to -13.3.
  - **Review 24 Dec on the comps, with min 2 live.**
- **28 Dec: min 2 -> 1** (29 Dec is a check-in; £273; held, N1 69.0%, -0.4 vs STLY).
- **EW19 30 Dec £326 min 1: hold** (wider P100 / +26%, n 4; a one-night orphan; the card is led by cleaning).
- **EW13 3 Jan +20% min 1 (£183): hold.** comp-central: wider P78 / +28% (n 18); the 1-night card is led by cleaning.
  - **The 3-4 Jan card room is £131.76 (Smoobu £183 x 0.720): £18.24 under the £150 floor** (channel §2, unchanged). The floor applies before Airbnb's layers, so **the fix is the offer and the hidden layer, not the floor.**

**EW13 February (conflict 8):** Reyhan's -3% on 8-28 Feb is still live.
- comp-central: 8-11 / 12-16 Feb **P27 / -24%, P11 / -28% kept**; P50 / -0%, P49 / -3% wider; `recommend(0.67, 0.30)` raise +10%. "Minimum: -3% -> 0%."
- market: N1 February weakened again to **-10.4 vs STLY**. EW13 February is £210-232 vs the N1 1-bed P75 £209.
- **Call: revert to 0% only.** On today's file that is 8-21 Feb, 14 open nights: **£3,066 -> £3,163, +£97** (comp-central, 8-19 Feb: +£81). E.g. 8 Feb 215 -> 222, 13 Feb 232 -> 239.
- **+10% (+£412 on the file; comp-central upper +£352) is not taken.** The stated override: N1 February is the softest cell and worsening, EW13 already sits over the 1-bed P75, and the comp raise rests on 1-2 bed kept comps (vs 1-bed-only wider, EW13 is +20% to +27%).

**Recommended setup (rows 5-6, a-reyhan-2112 / a-eaglewharf-0212, day 22)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 23 Dec (tonight) | -10% min 3 (Reyhan 21 Dec 11:15:40Z) | **keep -10%** | market: not compressed; comp-central P67 / +1% kept |
| 2 | EW13 23-26 Dec min stay | 3 | **2** | comp-central: 2-night Christmas stays cannot book; fix-listing |
| 3 | EW13 24-27 Dec price | 220 / 222 / 229 / 237 | **hold; review 24 Dec** | comp-central kept P67 / +12%; market trigger not fired (precondition min 2 not met) |
| 4 | EW13 28 Dec | min 2 | **min 1** | 29 Dec check-in |
| 5 | EW13 8-28 Feb | -3% (Reyhan 21 Dec 11:15:55Z) | **0%** | comp-central P11-P27 kept |
| 6 | Minimum price | **150** (Reyhan 16 Dec) | **165** on both (confirm or revert) | lowest open EW night is £183; the floor never protects the card |
| 7 | 20% Special offer | on (both) | **End** (your call; visible discount) | every EW card 0.720; EW13 3-4 Jan card £131.76 < floor |
| 8 | Hidden Airbnb layers | 0.9 on short stays; extra 15% on 28+ night stays inside 28 days (0.68) | **Remove** (row 3) | channel §1-§2 |
| 9 | Occupancy profile / recency | Aggressive; Booking Recency ON (read live 21-22 Dec; not re-read today) | **Market Driven; recency off; Orphan factor off** (row 19) | pricelabs (carried) |
| 10 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

**`base_price` changed on no listing; min and max did not change either** (pricelabs, `listings.csv` 22 vs 23 Dec).
- Base vs bedroom-matched P50 comes from **today's `market.csv`** (market §1; computed here). The open-night average vs P50 is pricelabs M3 (on the 22 Dec P50).
- PriceLabs recommended base was re-read today for P12 (288 -> 290), P11 (278 -> 277) and **P05 ("Unavailable" -> 546)**. The rest are as read 21 Dec.

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 200 | next 30 40.0% vs 21%; +16.3% vs 2-BR P50 £172; **open average £125.33, -27.1% vs P50**; January P20-P43 vs comps; `recommend` +10% / +5% | **Confirm 200 and record, or revert to 220.** The levers are the DSOs and the OBA (rows 9, 19) |
| **P05** | **580** / **546 (new)** | next 30 66.7% vs 40%; q +0.096; **+1.9% vs 4-BR P50 £569**; no stay made at 580 yet | **Hold 580 and record it.** The rec 546 cut is not supported: the comps sit P0 / -4% at -8% and every 0% stay but one is inside the +9.6% line. The lever is Reyhan's -8% (row 8) |
| P06 | 357 / 357 | reopening unconfirmed; q -0.124; -15.4% vs P50 £422 | **Hold** (numbers only) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / **277** | 26.7% vs 35% (next 60 23.3% vs 27%); -1.0% vs P50 £289; **open average £162.38, -44.0% vs P50**; 6-14 Jan P0-P38 kept, `recommend` +5% | **Hold 286**; the rec 277 cut is not supported |
| P12 | 299 / **290** | +45.9% vs 2-BR P50 £205; continuing 30.0% vs 34% | **Hold; handback decision first** |
| **P13** | **270** / 250 (3064856), 254 (3090701) | 36.7% vs 32%; +25.0% vs P50 £216; open average £167.11, -23.0% vs P50; January P0-P88 | **Keep 270 and record it (thirteenth day). 250 not supported** |
| P14 | **565** / 524 | 0% vs 29%; 60 of 60 at £565 | **Numbers only** |
| P20 | 330 (your 350) / 331 | 62.1% vs 30%; +32.0% vs P50 £250; open average £233.55, -6.2% vs P50; January P25-P57 | **Conflict: confirm 350 or record 330.** The January lever is the DSOs (row 14) |
| Scott Ellis | 450 / 450 | +16.0% vs 3-BR P50 £388; next 30 83.3% vs 36%; late January cards P0 kept (0.720 layer) | **Hold 450; record it** |
| Eagle Wharf 13 | 295 / 292 | +70.5% vs 1-BR P50 £173; next 30 76.7%; 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 308 | +70.5% vs P50 £173; next 30 96.7% | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **1455 on 2-5 Jan (t-p04-doublebook).**
   - channel: "not returned on any of 10 Barking searches; bookability NOT VERIFIED".
   - comp-east: "returned and bookable: 2-4 Jan £226/n (£452 total, strikethrough £511) at 07:00:00Z, 2-5 Jan £200/n (£600) at 07:00:04Z, 3-5 Jan £210/n (£420) at 07:00:10Z".
   - **comp-east used: 1455 still sells 2-3 Jan over the booked stay; critical, day 54.** comp-east has specific, timestamped observations with totals and strikethroughs, on three different stays, at the same prices as yesterday. channel's absence is not proof of a block: each search returns at most 18 results, the boxes and search parties differ, and channel itself found the 2-5 Jan room page live (HTTP 200) with a last-minute offer.
2. **EW13 tonight and 24-27 Dec.**
   - comp-central: keep -10% tonight, no price cut, fix min stay.
   - market: hold tonight; -5% on 24-27 Dec if unsold at 23:00 London.
   - **Tonight: both say hold -10% (no conflict). 24-27 Dec: comp-central used. Min 3 -> 2 now; the -5% trigger is not fired.** The trigger's own precondition (hold *with min 2*) was never met, so 2-night Christmas stays have not been offered. The comps place 24-27 Dec at P67 / +12% kept, so no cut is supported. Review on 24 Dec.
3. **SEG NYE.**
   - revert-only (about £3,159, +£116) vs comp-central +10% (about £3,347, +£304).
   - **One call: revert only.** The +10% rests on a rated sample of n 0-1, SEG has 0 reviews, the list is over the market P75 on 5 of 5 nights, and PriceLabs already prices 31 Dec £171 over its fortnight (market). It is not stacked with the offer.
4. **P04 February.**
   - comp-east: -5% -> -2% on 1-19 Feb (+£88) or 0% (+£146); 18-19 Feb +5% supported (band).
   - market: 18-20 Feb +5% (three nights, +£54).
   - **Compatible: -2% on 1-17 Feb and +5% on 18-20 Feb.** comp-east's 16-20 Feb stay range (+10% to +29%, band n 13) contains +5% on all three nights, and the 5-9 Feb range (-4% to +14%) contains -2%. 20 Feb joins because the OBA cut it £30 overnight.
5. **Half term.**
   - yesterday: "+5% on Mon-Wed 15-17 Feb on P05, P11, P13, P20, P04" (a market suggestion, not an action row).
   - market today: compressed nights only: P13 15-16, P05 18-19, P11 17-18 Feb; P04 / P20 / P05 15-17 Feb withdrawn.
   - **Market's revised night-level call adopted** (new id t-feb-compression-2312, row 18). The test is stricter (+1.0 point over the fortnight's mean on the night), and the withdrawn nights fail it (Barking 2.5 / 3.1 / 7.5% vs 7.4%; CW 6.7% = F; SJW 18.0-19.4 vs 18.8).
6. **P12 Christmas (continuing case).**
   - comp-east: 23-26 / 23-28 Dec about 9-11% over the band range after the lost strikethrough; restore it, or about -9% on 23-25 Dec.
   - handback: nothing proposed.
   - **Handback-aware: nothing.** If you record that P12 continues, restore the visible Airbnb discount first (policy `airbnb_visible_discounts`). The PriceLabs -9% is the fallback, on a thin band (n 5-8, comp n 1).
7. **The 22 Dec 18:38-18:52Z wave.**
   - pricelabs: person vs automatic UNKNOWN. market: matches refreshes, not saves. comp-central / comp-west / comp-east / channel: 0 log entries on their listings.
   - **All agree there was no logged save. Trigger: UNKNOWN; ask PriceLabs support and the team** (section 2).
8. **EW13 February size.**
   - comp-central: minimum 0% (+£81) vs upper +10% (+£352).
   - market: N1 February -10.4 vs STLY (weaker than yesterday).
   - **0% only.** Sized on today's file over 8-21 Feb (14 nights, +£97); comp-central's +£81 covers 8-19 Feb (12 nights).
9. **P11 Christmas.**
   - market: do not follow the engine on 24 Dec, optional +5% (about £229); hold 23 and 25 Dec.
   - comp-central: hold (no cut supported; the engine already took -5%).
   - **Hold: no DSO change.** comp-central's horizon-matched `recommend` says hold, the Booking.com live price is NOT CHECKED, and the stay is 1 day out.
10. **Engine sums.** occupancy (Smoobu, incl. tonight, P11 -£88) vs pricelabs (PriceLabs file 24 Dec-20 Feb, P11 -£77). The difference is tonight (230 -> 219, -£11). **occupancy for the £ totals, pricelabs / market for the causes** (section 5).
11. **P11 total.** comp-central "about +£202" vs sized here **+£204** (per-night rounding on today's file). **Sized here used.**
12. **`rate_leak_next_30` and the kpi_pack P11 check.**
    - kpi_pack: P11 -27.9% -> -22.5%, P20 -36.5% -> -30.8%; P11 paid-vs-price -15% -> -9%.
    - channel: both moves come from PriceLabs lowering `booked_price` on already-booked nights (P11 reference £324.29 -> £301.71; P20 £310.44 -> £284.53), not from any booking.
    - **channel used: not a real gain.**
13. **P05 January size.** comp-central "+£490 list" vs sized here **+£463** on today's file (4-9 Jan -8%, 10-11 Jan -5%, 22-28 Jan -8% -> 0%; 21 Jan hold). comp-central's figure applies 0% across 4-11 Jan from the -8% card model. **Sized here used** (per-night, on the live DSOs).

## Executive summary

1. **No booking since yesterday on any channel; no PriceLabs edit since 21 Dec 12:06:39Z.**
   - The last 30 nights are unchanged at 154 n; only the window moved.
   - **Next 30 fell to 40.8% (78/191) by the window roll** (22 Dec left with 6 booked nights).
   - 7-day pickup is 2 bookings / 9 n / £1,177.95.
2. **An unlogged refresh-and-push wave ran on 22 Dec 18:38:56-18:52:01Z** across 19 listings, incl. the blocked P01 / P07-P10. Whether a person or an automatic job triggered it is UNKNOWN. Ask PriceLabs support and the team.
   - It moved prices with no setting change: **P11 Christmas -5%** while Camden picked up +4.2 / +2.8 points; P04 6 Jan +£30 and **20 Feb -£30 (the OBA entering at lead 59)**; P12 7 Jan +£19.
   - The nightly then pushed only P02 and P12. Refresh day 36: **14/19 strict**.
3. **None of yesterday's Top 5 was applied:**
   - EW13 22 Dec lapsed unsold;
   - **EW13 tonight is unsold at £184 with min 3 still blocking the 2-night Christmas stays** (set 23-26 Dec min 2 today; keep -10%; no price cut);
   - P11 30-31 Jan still min 3;
   - a-reyhan-2112 / a-reyhan-2012 not reverted;
   - SEG NYE not reverted (£3,043; revert gives about £3,159);
   - no PriceLabs discount cut.
4. **Still critical:**
   - P12 day 20 (51 open nights £10,741, pushed again by the nightly);
   - **1455 day 54: still bookable 2-4 / 2-5 / 3-5 Jan over the booked stay** (comp-east; conflict 1);
   - P06 day 15;
   - hidden Airbnb layers day 55. **New: the 15% last-minute layer is applied per night within 28 days** (P04 1657 19-22 Jan: -£33.35 = 15% x 0.9 x (£122 + £125)). The ledger is unchanged at £5,992.86 / £8,591.72.
5. **The comps still reject the PriceLabs discounts:**
   - P04 January (+£312 / +£186 list) and February (-2%, with +5% on 18-20 Feb);
   - P05 January (+£463);
   - P11 6 Jan-14 Feb (+£204);
   - P20 3-7 / 16-27 Jan (+£204);
   - P13 10-20 Jan (seventh day at P0);
   - SEG late January (+£637);
   - P05 Valentine (+£197).
   - **Half term is now priced night by night** (new id t-feb-compression-2312).
6. **Quality and setup:**
   - P13 3090701 has a new review (4.46 from 13);
   - P13 Monthly is still 25% on both listings;
   - P20 capacity is still 6 (day 35);
   - the P20 comp 757342335233586120 was retired (HTTP 410) and replaced;
   - the P02 Vrbo copy has not pushed for 302 days.

**Last 30 nights (23 Nov-22 Dec, 14 units with Smoobu history):** occupancy **36.7%**, ADR **£221.46**, RevPAR **£81.20**, revenue **£34,105.42**, **154 nights** (kpi_pack `portfolio_last30`; 22 Dec: 154 / £33,772.77 / 36.7% / £219.30 / £80.41).
- **Reconciliation (occupancy): window roll only.**
  - **22 Nov out: 6 n / £1,328.26** (P01 £152.13, P04 £122.40, P05 £621.47, P09 £102.71, P12 £202.47, P13 £127.08).
  - **22 Dec in: 6 n / £1,660.91** (P04 £114.49, P05 £646.85, P06 £253.37, P11 £274.05, P13 £168.15, P20 £204.00).
  - 154 - 6 + 6 = 154; £33,772.77 - £1,328.26 + £1,660.91 = £34,105.42 (exact).
  - P14 22 Dec (£565) and continuing P12 22 Dec lapsed unsold.
- **Last 365 (23 Dec 2025-22 Dec 2026): 2,321 n, £437,688.32**, occupancy 48.9%, ADR £188.58, RevPAR £92.24 (22 Dec: 2,319 / £436,724.85 / 48.9% / £188.32 / £92.04).
  - 22 Dec 2025 out: 3 n / £582.95. 22 Dec 2026 in: 5 n / £1,546.42 (P04 is null in the pack).
  - 2,319 - 3 + 5 = 2,321; £436,724.85 - £582.95 + £1,546.42 = £437,688.32 (exact).

**Next 30 (23 Dec-21 Jan), handback-aware: 78/191 = 40.8%, £21,101.21; ADR £270.53, RevPAR £110.48** (22 Dec: 84/192 = 43.8%, £22,762.13).
- 84 - 6 + 0 = 78; 192 - 7 + 6 = 191; £22,762.13 - £1,660.92 = £21,101.21.
- **Continuing: 87/221 = 39.4%, £22,954.28.**

**Next 60 (23 Dec-20 Feb), handback-aware: 100/371 = 27.0%, £25,718.56** (22 Dec: 106/372 = 28.5%).
- 106 - 6 = 100; 372 - 7 + 6 = 371.
- **Continuing: 109/431 = 25.3%, £27,571.63.**

**Pickup: none since 22 Dec** (reservations.csv, live Smoobu and PriceLabs agree).
- **7 days (made 17-23 Dec, mapped): 2 bookings / 9 n / £1,177.95** (P04 Airbnb 21-24 Dec, 3 n / £343.48; P11 Booking.com 1-7 Feb, 6 n / £834.47), both confirmed (= kpi_pack `pickup_7d`).
- Net: handback-aware +9 n / +£1,177.95; continuing +1 n / -£320.38 (P12 Booking.com 20-28 Dec, cancelled 17 Dec).
- Unmapped: +87 n / +£10,956.16 (the two EW long stays, made 17 Dec; they leave the 7-day window tomorrow).

## What changed since 22 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged since 22 Dec

**Method (unchanged, occupancy):**
- Stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` from `data/snapshots/2026-12-23/reservations.csv`, joined to the 23 Dec Smoobu pull (722 of 722 rows matched).
- Cumulative.
- Handback-aware counts only nights up to each unit's policy handback date.

| Group | Net since the rise (23 Dec) | 22 Dec |
|---|---|---|
| **Raised group, continuing** | **+88 n / +£20,626.45** | same |
| **Raised group, handback-aware** | **+78 n / +£18,584.35** | same |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 34 n / £7,955.67) | +44 n / +£10,628.68 | same |
| Raised, like-for-like, continuing | +54 n / +£12,670.78 | same |
| Unraised (P02, P08, P10, P14, P20) | +70 n / +£12,699.57 (P20 +61 / +£11,497.97, P08 +9 / +£1,201.60) | same |
| P04 (comparison) | +60 n / +£7,438.41 | same |
| P13 (comparison) | +31 n / +£4,992.51 | same |
| **Change since 22 Dec** | **none (no booking, no cancellation)** | - |

| Ref | Net since 18 Oct (23 Dec) | Change vs 22 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none; handed back after 20 Dec |
| **P05** | **+27 / +£8,580.95** (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| **P06** | **+40 / +£9,301.44** (like-for-like +6 / +£1,345.77) | none |
| P09 | -3 / -£244.70 | none (handed back) |
| **P11** | **+3 / -£693.08** (made 49 / £8,299.06, cancelled 46 / £8,992.14) | none |
| **P12** | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Reading: hold the bases.** Nothing moved. P11's net £ is still negative. The last raised-group booking is still P11 1-7 Feb (21 Dec).
- **Context only (occupancy; 65 days each, by `booked_on`, current status):**
  - Raised group made 44 bookings / 196 n / £42,215.26 on 19 Oct-22 Dec (30 / 137 n / £29,657.69 still confirmed), vs 89 / 510 n / £108,589.53 on 15 Aug-18 Oct (67 / 368 n / £81,411.65).
  - These windows sell different seasons and are not handback-aware, so this does not isolate the price rise.

### Per property
| Ref | Change since 22 Dec |
|---|---|
| P01 | Handed back; **pushed in the evening wave 18:47:05Z** (normally 04:30-05:30Z) |
| P02 | Intentional block; nightly push 23 Dec 00:11:55Z; 46 nights moved by the engine (1 Jan 172 -> 158, now below P25); **Vrbo copy last push 24 Feb 2026 (302 days)**; one Dec 2025 stay aged out of the 365-day window |
| P03 | Intentional block; Channex push 23 Dec 06:35:49Z (27 h 36 m); 31 Dec 374 -> 349, 1 Jan 344 -> 360 |
| P04 | **6 Jan 116 -> 146 and 20 Feb 202 -> 172 (OBA at lead 59) with no save**; pushed in the wave 18:41:00Z; 1455 day 54 still sells 2-3 Jan and takes 2-night stays (19-21 Jan cut to £201.50); next 30 40.0% (roll); 1-21 Feb min 4 (21 nights) |
| P05 | 29 Dec blocker 2,198 -> 2,181; -£62 on open nights; **PriceLabs recommended base now 546**; record 12-21 Jan touched 22 Dec 02:04 (Smoobu, no field change); next 30 66.7% (roll) |
| P06 | Pushed in the wave 18:45:10Z; 24-26 Dec £1,095 (-£1); block from 4 Jan (day 15) |
| P07 | Intentional block; pushed in the wave 18:46:57Z; numbers only |
| P08 | Handed back; pushed in the wave 18:47:58Z |
| P09 | Handed back; pushed in the wave 18:47:30Z; two comps unpriced (third day) |
| P10 | Handed back; pushed in the wave 18:47:03Z |
| P11 | **Christmas 24-25 Dec -5% and 21 Jan -11% by the engine at the 18:49Z refresh (no save)**; Booking.com 26 Dec-3 Jan record touched 22 Dec 20:52 (Smoobu, no field change); next 30 26.7%, next 60 23.3%; pace -43.3% (mostly STLY side); rate-leak line improved only because `booked_price` fell |
| P12 | Day 20; **pushed by the nightly 00:21:48Z with no save**; 51 open nights £10,741; engine +£59 (7 Jan 191 -> 210); **Christmas cards lost the visible strikethrough (23-26 Dec card +10.4%)** |
| P13 | Engine +£1-3; **twins identical on 7-21 Jan**; **3090701 new review: 4.46 (13)**; Monthly still 25% on both; P13 Vrbo copy 42 h 19 m interval; next 30 36.7% |
| P14 | No edit; 60 of 60 at £565; 22 Dec lapsed; 0 / 0 / 0% booked |
| P15 | Not connected (t-unmapped); comp 1528442618668335413 unpriced on 7 of 7 stays |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £162-£226 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | **Comp 757342335233586120 retired (HTTP 410) and replaced by 1452860543390941869**; engine 4 Jan +18, 21 Jan +21, 20 Feb -31; 26 Dec still Blocked; capacity 6 day 35; next 30 62.1% (18/29) |
| Scott Ellis | NYE £3,040 -> £3,043 (engine; the slide stopped); **customizations read: seasonality off, Booking Recency ON, min-stay profile 3/4 within 90 n**; offer day 32; no Airbnb booking for 24 days; next 30 83.3% |
| Eagle Wharf 13 | **22 Dec lapsed unsold; tonight unsold at £184 min 3**; no min-stay change; February -3% still live; next 30 76.7% |
| Eagle Wharf 19 | 22 Dec already booked (stay made 6 Dec); 30 Dec 325 -> 326; next 30 96.7% |

### Open plan items: status today
| Item | Status 23 Dec (evidence) |
|---|---|
| a-p12-handback-0412 | **Day 20, undecided;** 51 open nights / £10,741; pushed by the nightly with no save; Christmas strikethrough gone |
| t-p04-doublebook | **Not fixed, day 54;** 1455 sells 2-4 / 2-5 / 3-5 Jan over the booked 2-3 Jan (comp-east); takes 2-night stays |
| a-p06-reopen-0912 | **Day 15, unconfirmed;** 24-26 Dec £1,095 open |
| a-airbnb-rules | **Day 55;** ledger unchanged £5,992.86 / £8,591.72; **new: 15% applied per night within 28 days**; 17 of 17 P13 / P20 cards fit 0.765 / 0.900 + £150 |
| a-reyhan-2112 | **Not applied (second day):** EW13 February -3% live; 23-26 Dec min 3; P11 30-31 Jan min 3 |
| a-reyhan-2012 | **Not reverted (third day)** |
| a-eaglewharf-0212 | **Not applied, day 22;** 22 Dec lapsed; 28 Dec still min 2 |
| a-discount-cut | **No change** |
| t-scott-ellis-2011 | **Not applied;** NYE £3,043; revert now about £3,159 |
| a-p20-dec-0212 | **Not applied;** 26 Dec still Blocked |
| t-pl-push-1811 | **Day 36: 14/19 strict;** unlogged evening wave; nightly only P02 / P12 |
| t-pl-1819dec-0412 | **SEG customizations read** (seasonality off, recency on, min-stay profile); the rest NOT CHECKED |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (third day on 3090701) |
| t-gapfill-2012 | EW13 28 Dec still min 2; P11 30-31 Jan still min 3; the list is unchanged |
| t-comps | **P20 comp replaced (HTTP 410)**; P09 / P15 unpriced comps kept (no inventory) |
| t-p13-review-2311 | **3090701 4.42 (12) -> 4.46 (13)** (text NOT READ) |
| **t-feb-compression-2312 (new)** | Night-level February compression: half term P13 15-16, P05 18-19, P11 17-18 Feb; P13 20 Feb; P20 20 Feb |

- **Closed today: 0.** No open item is fixed or moot on today's data. EW13 22 Dec (a part of a-reyhan-2112) is moot because it lapsed, but the id stays open for its other parts.
- **New today: 1 (t-feb-compression-2312**; checked: not in the 194-id list). No done, dismissed or dropped id was reused.
- **Open: 63** (62 + 1).

## Actions - 2026-12-23

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (P12, double booking, hidden layers, P06, EW13 tonight, SEG NYE, the refresh wave). The rest follow by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 23 Dec, handback-aware). These are upper bounds; elasticity is not measured.
- **Channel factors** (channel §1, §7; comp-west fits):
  - Airbnb **0.765** at lead 1-28 (nights to 20 Jan) and **0.900** at lead 29+ (from 21 Jan);
  - Scott Ellis and Eagle Wharf **0.720**;
  - **P11 (Booking.com only) 0.844** (the 1-7 Feb booking);
  - P04 sells on both channels, so it gets the booked share only.
- **Booked shares** (occupancy 23 Dec):
  - next 30: P04 0.400, P05 0.667, P11 0.267, P13 0.367, P20 0.621, Scott Ellis 0.833, EW13 0.767;
  - next 60: P04 0.200, P05 0.483, P11 0.233, P13 0.183, P20 0.424, Scott Ellis 0.450, EW13 0.667.

**Bounds** (`listings.csv` 23 Dec, unchanged): P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-2,000; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 6 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P12 | **a-p12-handback-0412 (critical, day 20): decide today.** (A) Handed back: block 2699998 from tonight (23 Dec) except the booked 28 Dec-5 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; turn off Sync on 2699998 and the Vrbo copy `_386e…`. Reyhan's P12 DSOs become moot. (B) Continuing: update `policy.json handbacks.P12`, then row 23. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs 2699998 / `_386e…` > Sync; `policy.json` | pricelabs C1: **51 open nights £10,741** (24-27 Dec £1,105; 6 Jan-21 Feb £9,636); **pushed by the nightly 23 Dec 00:21:48Z with no save**; comp-east: bookable on 14 of 18 stays | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 to next 30 | Corentin | 2026-12-23 |
| 2 | P04 | **t-p04-doublebook (critical, day 54). Close 2-3 Jan on 1455 now**, then 24 Dec-4 Jan, then unlist 1455 (or block every night) and map it to 3562176. Its 2-night stays break the 3-night rule. | Airbnb host 551951609 > listing 1455876748739910219 > Calendar | **comp-east (wide search, 07:00:00-07:00:10Z): 2-4 Jan £226/n (£452), 2-5 Jan £200/n (£600), 3-5 Jan £210/n (£420) bookable over the booked 27 Dec-4 Jan stay**; 19-21 Jan 2-night stay £201.50/n; channel: room page live (HTTP 200, 07:01:47Z) with a £84 last-minute offer (conflict 1) | Not quantified (exposure: relocation on a booked stay; 22 Dec sale value £599.41 for 2-5 Jan) | Corentin | 2026-12-23 |
| 3 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 55) + t-ew-longstay-1812.** (a) Read the Airbnb breakdowns of EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan, P13 15-22 Dec and P04 21-24 Dec. (b) Read the Smoobu Airbnb Default pricing rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. (c) Then remove the hidden 0.9 and the 15% last-minute within 28 days (now known to apply **per night**); on EW13 / EW19 stop any last-minute rule applying to 28+ night stays. Keep visible discounts. Change nothing until read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §1: **0.765 within 28 days on P04 1657, P05, P06, P12, P13 x2, P20; 0.900 at lead 30-33 (P05, P13 x2, P20)**; **new: P04 1657 19-22 Jan line -£33.35 = 15.0% x 0.9 x (£122 + £125), card 0.811**; comp-west 17 of 17 P13 / P20 cards fit 0.765 / 0.900 + £150; 11 of 12 post-21 Oct Airbnb bookings below policy | **Realised £5,992.86 confirmed; £8,591.72 incl. estimates (unchanged)** | Corentin | 2026-12-23 |
| 4 | P06 | **a-p06-reopen-0912 (critical, day 15): confirm the reopening of 23 Dec-3 Jan, or revert.** (A) Confirm: `policy.json intentional_blocks` P06 = from 4 Jan 2027 only. (B) Revert: re-block 24-26 Dec, honour booked stays, remove the P06 DSOs. | `policy.json`; Smoobu > Calendar > 3288517 | occupancy: block from 4 Jan; 9/12 = 75.0%, £2,338.37; 24-26 Dec £1,095 open (Smoobu = PriceLabs); comp-central 24-27 Dec P15 / -34% wider (numbers only) | Not quantified (a decision). At stake: £1,095 open | Corentin | 2026-12-23 |
| 5 | EW13 P11 | **a-reyhan-2112 (second day): today.** **EW13: keep 23 Dec -10% (£184); 23-26 Dec min 3 -> 2; 24-27 Dec price hold (market's -5% trigger not fired: its min-2 precondition was never met; review 24 Dec); EW13 8-28 Feb -3% -> 0%** (open 8-21 Feb £3,066 -> £3,163; e.g. 8 Feb 215 -> 222, 13 Feb 232 -> 239, 19 Feb 231 -> 238). **P11: keep 15 Jan-28 Feb -2% (recognised); set 30 Jan min 2 and 31 Jan min 1.** Ask who uses the third IP address on Reyhan's login. | PriceLabs 3593000 > DSO 23-26 Dec min stay / 8-28 Feb; PriceLabs 3064196 (+Vrbo copy) > DSO 30-31 Jan min stay; PriceLabs account users | pricelabs H2 (live DSOs: 22-23 Dec -10% min 3, 24-26 Dec +5% min 3; 8-28 Feb -3%); comp-central: **23-26 Dec P67 / +1% kept, fix-listing, no cut; 2-night stays not bookable; February P11-P27 kept, at least 0%**; market: N1 tonight 49.2 vs 49.0 (not compressed), **N1 February -10.4 vs STLY**; occupancy: **P11 30-31 Jan £214 / £171 unsellable (min 3 on 2 nights)** | £97 x 0.720 x 0.667 = **£47** (upper bound; EW13 February). Tonight and min stays: not quantified (23-28 Dec £1,365 open; P11 £385 list unsellable as arrivals) | Corentin / Reyhan | 2026-12-23 |
| 6 | EW13 EW19 | **a-eaglewharf-0212 (day 22), rest of the setup.** **EW13 28 Dec min 2 -> 1**; minimum price 150 -> 165 on both; occupancy profile -> Market Driven, Booking Recency off, Orphan factor off on both (row 19); end the 20% offer (your call); EW13 3 Jan +20% min 1 and EW19 30 Dec £326 min 1: hold. | PriceLabs 3593000 / 3593001 > DSO / Min price / Customizations; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts | pricelabs H2: 28 Dec still min 2 before a 29 Dec check-in (£273); floor 150; channel §2: **EW13 3-4 Jan card £131.76, £18.24 under the floor**; comp-central EW19 30 Dec P100 / +26% wider (n 4) | Not quantified (setup; the DSO effect is sized in row 5) | Corentin | 2026-12-23 |
| 7 | P05 P04 P13 SEG P12 P11 P06 EW19 | **a-reyhan-2012 (Reyhan's 20-21 Dec sessions; third day): still not reverted.** Confirm or revert: P05 January -8% (row 8); P04 1-21 Feb -5% min 4 (row 9); SEG 31 Dec +10% and 1-2 Jan -5% (row 10); P13 10-14 Jan -8% (row 17); P12 overrides (with row 1). **Recognise:** P13 3-7 Jan -8%; P11 23-25 Dec 0%; EW13 3 Jan +20%. | PriceLabs 3166592 / 3562176 / 3064856 / 3090701 / 3588993 / 2699998 > DSO | pricelabs H2 (live DSOs; 0 log entries); comp-central P05 P0 / -4% kept at -8%; comp-east P04 5-9 Feb P20 / -11.9%; comp-west P13 3-7 Jan P75-P88 (hold), 10-13 Jan P38 / -2.7% | Sized in rows 8, 9 and 17: P05 £220 + P04 February £26 + P13 10-14 Jan £7 = **£253** under this id | Corentin | 2026-12-23 |
| 8 | P05 | **a-reyhan-2012 (P05 January): DSO 4-9 Jan -8% -> 0%** (404 / 378 / 379 / 396 / 407 / 410 -> **439 / 411 / 412 / 430 / 442 / 446**); **10-11 Jan -5% -> 0%** (402 / 396 -> 423 / 417); **22-28 Jan -8% -> 0%** (368 / 368 / 340 / 330 / 343 / 350 / 363 -> **400 / 400 / 370 / 359 / 373 / 380 / 395**); **21 Jan hold -8% (396)**. Open January excl. 21 Jan **£5,634 -> £6,097 (+£463)**. Min stays as set. | PriceLabs 3166592 > DSO | comp-central: **at -8% 4-11 Jan stays P0 / -4% kept; with no DSO every stay inside the +9.6% quality line (4.74 (43) vs 4.50 (17)); 21-24 Jan at 0% = +13.4% (outside), so 21 Jan holds**; market: SJW January 26.5%, +1.6 vs STLY; next 30 66.7% vs 40% | £248 x 0.765 x 0.667 + £215 x 0.900 x 0.483 = **£220** (upper bound) | Corentin | 2026-12-24 |
| 9 | P04 | **a-p04-dec-0912 + a-reyhan-1912 + a-reyhan-2012 (P04).** **(a) DSO 4-18 Jan -10% -> +5%** (£1,883 -> **£2,195**; e.g. 4 Jan 149 -> 174, 8 Jan 116 -> 135, 15 Jan 125 -> 146); **19-31 Jan -10% -> 0%** (£1,689 -> **£1,875**; e.g. 22 Jan 135 -> 150); min 3 kept. **(b) February: 1-17 Feb -5% -> -2%** (£2,436 -> £2,513), **18-20 Feb -5% -> +5%** (171 / 172 / 172 -> **189 / 190 / 190**). **(c) 1-21 Feb min 4 -> 3: confirm or revert Reyhan's min 4.** **Stated override:** positioning supports +4% to +45% on 4-18 Jan; I stop at +5% / 0% because Barking January is 10.1% (-1.5 vs STLY), the 4.0-rated comp prices at £110-121/n and the quality line is at the -15% cap. | PriceLabs 3562176 > DSO / min stay | comp-east: **4-18 Jan P25-P33, -18.3% to -31.2% vs comp median, ranges start at +4% to +24%; 19-31 Jan ranges start at -4% to +3%; 5-9 Feb P20 / -11.9% (range -4% to +14%); 16-20 Feb -22.4% vs band (range +10% to +29%)**; `recommend` +10% / +5%; market: **4-18 Jan P20; Barking 18-20 Feb 21.5 / 21.5 / 20.8% (+16.7 / +15.3 / +15.7 vs STLY); 20 Feb 202 -> 172 by the OBA at lead 59**; pricelabs M4: **21 open nights at min 4 inside two months** | £312 x 0.400 + £28 x 0.400 + £158 x 0.200 + (£77 + £54) x 0.200 = **£194** (upper bound; £168 under a-p04-dec-0912, £26 under a-reyhan-2012) | Corentin / Reyhan | 2026-12-24 |
| 10 | SEG | **t-scott-ellis-2011 + a-reyhan-2012 (SEG NYE), one call: DSO 31 Dec +10% -> +20% (674 -> about 735, min 3 kept) and 1-2 Jan -5% -> 0% (525 / 519 -> about 553 / 546, min 2 kept); 29-30 Dec hold (669 / 656).** NYE run £3,043 -> **about £3,159 (estimate)**. The 20% Special offer (day 32) is your separate call; do not stack (if ended, skip this). | PriceLabs 3588993 > DSO; Airbnb 1823298025501355473 > Pricing > Discounts > Special offer | market: **NW8 31 Dec 69.0% vs 52.6% (+2.6), 1 / 2 Jan +8.5 / +8.6 vs STLY**; comp-central: band P17 / -42% (n 6), "minimum: revert" (+£116); channel §3: **29 Dec-3 Jan card £2,190.96 vs Smoobu £3,043 (-£852.04)**; no SEG Airbnb booking for 24 days | £116 x 0.720 x 0.833 = **£70** (upper bound). Offer alternative, not additive: 0.18 x £3,043 x 0.833 = £456 | Corentin | 2026-12-24 |
| 11 | Portfolio | **t-pl-push-1811 (high, day 36).** (a) **Ask PriceLabs support what triggered the 22 Dec 18:38:56Z refresh on 3588993 and the sequence to 18:52:01Z (19 listings incl. blocked P01 / P07-P10; no log entry)**, and the 21 Dec 08:07:15Z / 08:15:28Z refreshes on 3547481 / 3562176; ask whether Sync Now / Refresh All / account-level saves are logged anywhere. (b) Ask the team whether anyone pressed Sync Now or saved an account setting at about 18:38Z. (c) State the rule: fixed nightly time, or every listing within 24 h. (d) Check whether the Vrbo copies `_3d48…` (42 h 19 m) and `_7fd3…` are live. | PriceLabs support; PriceLabs > Account > Sync settings; `policy.json` | pricelabs: **wave 18:38:56-18:52:01Z, refresh 1-2 s before each push, 0 log entries at any level**; nightly ran only for P02 (00:11:55Z) and P12 (00:21:48Z); **strict 14/19** (fails P20 34 h 33 m, P04 34 h 25 m, EW13 31 h 24 m, P11 30 h 42 m, P03 27 h 36 m); M1: 0 sync gaps over £2 | Not quantified (gates every open night; the wave moved prices with no setting change) | Corentin / Reyhan | 2026-12-24 |
| 12 | P20 P05 | **a-reyhan-0912.** **P20 26 Dec: say whether the block is intended** (Smoobu 20 Dec 12:17 (Smoobu), author not in data; Blocked in PriceLabs too, £598, +100% min 1 DSO behind it; third day not on Airbnb). If not: remove it in Smoobu and set the DSO to 0% before reopening. **P05 29 Dec (£2,181) +300% min 1 gap-blocker: confirm intent.** | Smoobu > Calendar > 3547481; PriceLabs 3547481 / 3166592 > DSO | occupancy / pricelabs M7; comp-west: like-for-like n 0 (19th day), wider one-night median £479 (n 14); channel: P05 29-30 Dec card £1,668.46 | Not quantified | Corentin | 2026-12-24 |
| 13 | SEG | **a-reyhan-2011 (SEG -4%): DSO 24 Jan-16 Feb -4% -> +5%** (24 n £6,794 -> **£7,431**; e.g. 24 Jan 247 -> 270, 5 Feb 324 -> 354, 13 Feb 313 -> 342), with recency off (row 19). Do not stack with ending the offer. Also confirm or revert: P05 / P20 February -2% (hold), P14 565 / 565, P20 min 180. | PriceLabs 3588993 > DSO | comp-central: **24-28 Jan P0 / -34% kept (n 7), 29 Jan-2 Feb P0 / -29%, 12-16 Feb P0 / -26%; P8-P35 wider**; `recommend(0.47, 0.25)` raise +10%; 20 of 24 nights under the 3-BR P25 £311 | £637 x 0.720 x 0.450 = **£206** (upper bound) | Corentin | 2026-12-24 |
| 14 | P20 | **a-p20-dec-0212 + a-reyhan-1912 (P20).** **DSO 3-7 Jan -5% -> 0%** (251 / 245 / 218 / 213 / 224 -> **264 / 258 / 229 / 224 / 236**; £1,151 -> £1,211); **16-27 Jan -5% -> 0%** (£2,712 -> **£2,856**; 16 Jan 247 -> 260, 19 Jan 235 -> 247, 24 Jan 203 -> 214). 28-30 Jan hold. | PriceLabs 3547481 > DSO | comp-west: **3-6 Jan P36 / -17.3%, 2.7% under the x0.85 line; 16-19 Jan P25 / -20.8%, 6.8% under; +5.3% supported (range 0 to +10% / 0 to +5.3%)**; same-id comps flat except 3-6 Jan (-3.1%) | £60 x 0.765 x 0.621 + £62 x 0.765 x 0.621 + £82 x 0.900 x 0.424 = **£89** (upper bound) | Corentin | 2026-12-24 |
| 15 | P05 | **t-p05-valentine-2211 (stage 1, day 32): DSO 13-16 Feb -2% -> +10%** (426 / 397 / 392 / 395 = £1,610 -> **478 / 446 / 440 / 443 = £1,807**). Min 4 kept. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central: **12-16 Feb card £418.75 = P0 / -30% kept (n 2), P20 / -7% wider; +10% supported** | £197 x 0.900 x 0.483 = **£86** (upper bound) | Corentin | 2026-12-24 |
| 16 | P11 | **a-discount-cut (P11): DSO 6-14 Jan -5% -> 0%** (9 n £1,367 -> £1,440; 6 Jan 161 -> 169, 10 Jan 144 -> 152); **15-20 Jan -2% -> 0%** (£949 -> £968); **21-28 Jan -2% -> 0%** (£1,466 -> £1,496); **29-31 Jan hold**; **7-14 Feb -2% -> +3%** (£1,578 -> £1,660; 12 Feb 220 -> 231). 3-5 Jan hold; **Christmas 23-25 Dec hold (no cut, no raise)**. Gated by row 26. | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: **6-14 Jan `recommend(0.30, 0.35, P0-P38)` +5%; 15-20 / 21-28 Jan to 0%; 29 Jan-1 Feb P56 / +14% hold; 7-14 Feb P12-P29 kept (upper end; wider hold 7-10 Feb); Christmas `recommend(0.57, 0.53)` hold**; market: January 25 of 29 under the mixed P50, Camden +2.6 / +6.3 vs STLY | (£73 + £19) x 0.844 x 0.267 + (£30 + £82) x 0.844 x 0.233 = **£43** (upper bound) | Corentin | 2026-12-24 |
| 17 | P13 | **a-reyhan-2012 (P13) + a-reyhan-1612 (P13), twins distinct.** **Both: 3-7 Jan hold -8% (recognise).** **3064856: 10-14 Jan -8% -> -5%** (151 / 152 / 156 / 157 / 159 -> 156 / 157 / 161 / 162 / 164); **15-20 Jan -5% -> 0%** (£1,012 -> £1,066); 21 Jan 0% -> +1% (171 -> 173). **3090701: 7 Jan -8% -> -9%** (160 -> 158); **8-9 Jan -5% -> -4%** (167 / 165 -> 169 / 167); **10-14 Jan -8% -> -6%** (-> 154 / 155 / 159 / 160 / 162); **15-20 Jan -5% -> -1%** (£1,012 -> £1,054). Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | comp-west: **3-7 Jan P75-P88, hold (range -3% to 0%)**; **10-13 Jan P38 / -2.7%, +3.3% (range 0 to +5%)**; **15-18 Jan P0 / -25.9% (seventh day), +5.3% (range 0 to +10%)**; 21-27 Jan range 0 to +5%; **twins identical on 7-21 Jan** (prices.csv); policy `twin_listings` | (£25 + £54) x 0.765 x 0.367 = **£22** (upper bound; one flat, 3064856 deltas; £7 under a-reyhan-2012, £15 under a-reyhan-1612) | Corentin | 2026-12-24 |
| 18 | P05 P11 P13 P20 | **t-feb-compression-2312 (NEW): price the compressed February nights only (market's night-level test).** Half term: **P05 18-19 Feb DSO -2% -> +3%** (406 / 417 -> 427 / 438); **P11 17-18 Feb -2% -> +3%** (198 / 204 -> 208 / 214); **P13 15-16 Feb +5% on both twins** (3064856 182 -> 191; 3090701 172 -> 181; current February DSO on these dates NOT CHECKED: apply as +5% on today's price). **P13 3064856 20 Feb (England v Italy) +6%** (189 -> about 200; 3090701 179 hold). Optional: **P20 20 Feb (Charli XCX) +3%** (232 -> 239). Not on P04 / P20 / P05 15-17 Feb (withdrawn), Scott Ellis or EW (below STLY). P04 18-20 Feb is in row 9. | PriceLabs 3166592 / 3064196 / 3064856 / 3090701 / 3547481 > DSO | market §5: **SJW Thu-Fri 23.1 / 22.9% vs 18.8; Camden Wed-Thu 19.0 / 19.7% vs 17.6 (+4.0 / +4.4 vs STLY); SB Mon-Tue 16.2 / 13.7% vs 10.4; SB 20 Feb +4.2 vs STLY, 3064856 £11.5 under F; CW 20 Feb 10.5 vs 6.5**; half-term gap £145.4 over 13 unit-nights; half term verified on three borough pages | £42 x 0.900 x 0.483 + £20 x 0.844 x 0.233 + (£18 + £11) x 0.900 x 0.183 + £7 x 0.900 x 0.424 = **£30** (upper bound) | Corentin / Reyhan | 2026-12-28 |
| 19 | SEG EW13 EW19 P05 P11 P13 P20 P04 P06 | **t-pl-1819dec-0412 (engine layers), updated.** (a) **SEG: Booking Recency off** (read ON today; latest booking 10 Dec, so recency starts about 25 Dec, inference); seasonality customization is off (read), so the 1 Jan -17% is PriceLabs' own seasonality. (b) **SEG min-stay profile (3/4 within 90 n, 4/5 within 120, 5/6 within 240, 6/7 within 365; 15 open nights at min 4 incl. 29-30 Dec): does the pack rule (2-3; 5 from 2+ months; 7 from 4+ months) apply to SEG?** Your call. (c) Booking Recency off on EW13, EW19, P11, 3064856, 3090701. (d) Occupancy Based Adjustment -> Market Driven on 3593000 / 3593001, 3166592, 3064196, 3064856, 3547481, **3562176 (the -15% OBA cut P04 20 Feb £30 at lead 59)**, 3288517. (e) Orphan Day factor off on EW. (f) `reason` on P11 21 Jan, P04 6 Jan, P20 21 Jan. | PriceLabs > each listing > Customizations | pricelabs H5 (live `get_customizations` 3588993); market §2 (`reason` P04 20 Feb: uncustomized £213 -> OBA -15% -> DSO -5% -> £172; P11 24 Dec: demand factor -8%, OBA -10%); occupancy: **about £163 of unlogged cuts on open nights** (yesterday £461) | Not quantified (removes engine cuts the comps reject) | Corentin / Reyhan | 2026-12-24 |
| 20 | P13 | **t-p13-monthly25-0512 (high): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25% between 21 Dec 06:59Z and 22 Dec 06:58Z. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §4: 3-31 Jan **3064856 -£239.70, 3090701 -£238.30 vs 20%** (both 25.0%; third day on 3090701) | **About -£239.70 per 28-night stay (one flat; none on the books)** | Corentin | 2026-12-23 |
| 21 | P11 EW13 SEG P20 P05 | **t-gapfill-2012.** Min stay 1 on the last open night of a run when the next night is a check-in (price unchanged): **P11 30 Jan min 2 / 31 Jan min 1 (row 5), EW13 28 Dec (row 6), SEG 2 Jan, P11 25 Dec, P20 7 Jan and 30 Jan, P05 11 Jan, 28 Jan and 5 Feb; P05 27 Jan min 3 -> 2.** Not on P04 (policy min 3), P06 (numbers only), P12 (handback) or P14. Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy orphan table (unchanged list; 0 true orphans); pricelabs M4 | Not quantified (each night sells only as a single; e.g. P11 25 Dec £227, P20 7 Jan £224, SEG 2 Jan £519) | Corentin / Reyhan | 2026-12-24 |
| 22 | P05 P20 P06 EW19 P04 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan (record touched 22 Dec 02:04 Smoobu), 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; inside row 3) | Corentin | 2026-12-24 |
| 23 | P12 | **a-p12-hold (only if row 1 = continuing), updated.** **Restore the visible Airbnb discount on the Christmas stays first** (it ended between 22 and 23 Dec; type NOT VERIFIED); fallback 23-25 Dec DSO +2% -> -9% (24 / 25 Dec 268 / 266 -> about 239 / 237). **Tonight min 3 -> 1.** 24-27 / 25-28 Dec hold; **6-9 Jan -5% -> 0% (+£42)**; **10-14 Jan -5% -> 0% (+£50)**; 15-16 Jan 0% optional (+£21); from 18 Jan hold the room. | Airbnb 1414703602412646285 > Pricing > Discounts; PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: **23-26 Dec card £250 -> £276/n with the room +1.7% (strikethrough £856 -> £750 gone); 23-26 / 23-28 Dec about 11% / 9% over the band range (n 5-8, comp n 1)**; 6-9 / 8-11 Jan P0 / -18.6% / -24.3% vs comps; 10-13 Jan range +1% to +19% | Not quantified (conditional) | Corentin | 2026-12-24 |
| 24 | P20 | **t-p20-guests-1911 (confirm or revert, day 35).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | comp-west `personCapacity` 6 (07:00:02Z) | Not quantified | Corentin | 2026-12-24 |
| 25 | P11 P20 P13 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec (now 0%, recognised); P20 base 330 vs policy 350; P13 base 250 not in policy. | `policy.json` | pricelabs M3; market Camden 25 Dec -14.2 vs STLY | Not quantified (record) | Corentin | 2026-12-24 |
| 26 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 16. | `policy.json` | 1-7 Feb booking; 3-21 Jan 19 open nights | Not quantified (decision) | Corentin | 2026-12-24 |
| 27 | SEG | **t-seg-bcom-1812 + t-seg-bcom-1112 + t-seg-fee-1312 (day 11).** Booking.com test on **29 Dec-2 Jan, 2 adults** (expected Standard £770 / £755 / £776 / £604 before promotions); if missing: Room 1770470801 rate plans (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD); Smoobu resend availability; Partner Support. Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | channel §3, §10: WAF 07:03:55Z; SEG card cleaning £165 vs Smoobu / Booking.com £150 | Not quantified (Booking.com); £15 per stay (fee) | Corentin | 2026-12-24 |
| 28 | P11 P12 P04 | **a-p11-bcom-stack + t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the P11 1-7 Feb reservation (which promotions stacked to 0.733 of Standard) and the P11 26 Dec-3 Jan record touched 22 Dec 20:52 (Smoobu) with no field change; open the cancelled P12 20-28 Dec reservation (fee or payout); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans | channel §12: P11 paid 0.844 of Smoobu, 0.733 of Standard, nets £71.72 per £100; occupancy: third record touched in three days; Booking.com since 24 Oct 36 / 19 / 17 continuing (unchanged) | Not quantified | Corentin | 2026-12-24 |
| 29 | SEG P11 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 29 / 30 / 31 Dec / 1 Jan £770 / £755 / £776 / £604**; **P11 23 / 24 / 25 Dec £252 / £251 / £262** (yesterday £265 / £265 / £274, after the wave cut). | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §12: **0 of 5** (WAF 07:03:55Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-24 |
| 30 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-28 |
| 31 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried; not re-read | **£260.30 at stake (not verified)** | Corentin | 2026-12-28 |
| 32 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-28 |
| 33 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (thirteenth day); 250 not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 10-13 Jan P38, 15-18 Jan P0 at 270 with DSOs; +25.0% vs P50 £216 | Not quantified | Corentin | 2026-12-24 |
| 34 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (live: 3-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; **7-21 Feb min 4, 15 open nights inside two months**). 7 Jan and 30 Jan are unsellable arrivals (row 21). | `policy.json`; PriceLabs 3547481 | pricelabs M4; comp-west: 12-14 / 19-21 Feb not offered (min 4) | Not quantified | Corentin | 2026-12-28 |
| 35 | P06 P13 | **t-p06-review-2711 / t-p13-review-2311.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)**, **3090701 4.46 (13) (one new review today)**. | Airbnb > Reviews | comp-central / comp-west: comp medians 4.67 / 4.75 | Not quantified | Corentin | 2026-12-24 |
| 36 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 3) | Corentin | 2026-12-28 |
| 37 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? | Airbnb P05 > Discounts | carried (channel 20 Dec) | £221.88 / £220.80 per stay (carried) | Corentin | 2026-12-28 |
| 38 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 3, confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 17 of 17 P13 / P20 cards fit 0.765 / 0.900 + £150 | About £87 per 5-night stay (carried) | Corentin | 2026-12-28 |
| 39 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0% (now known to apply per night within 28 days). | Airbnb > 1657859794156786222 > Discounts | channel §1: 1657 4-7 / 6-9 Jan cards 0.765; 19-22 Jan 0.811 | **£244.33 realised** (carried) | Corentin | 2026-12-28 |
| 40 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, 302 days): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M5 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-28 |
| 41 | Portfolio | **t-comps (updated).** Record: **P20 comp 757342335233586120 retired (HTTP 410 twice) and replaced by 1452860543390941869** (2-bed, sleeps 5, 4.57 from 77, 0.28 km); P09 49956451 / 52679401 (third day) and P15 1528442618668335413 unpriced (no inventory, not replaced). Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-west; comp-east; kpi_pack RGI null | Not quantified | Corentin / comp agents | 2026-12-28 |
| 42 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-reyhan-1312, a-reyhan-1612 (P11 part), a-reyhan-1912, t-p20-delivery:** carried questions (see JSON). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried | Not quantified | Corentin | 2026-12-28 |

**Carried medium items** (a-amenities, a-p04-monthly, a-p20-conversion, a-tidy, a-titles, t-p05-0609, t-p13-commission, t-unmapped) are in the JSON with today's status.
- **a-tidy gains:**
  - kpi_pack P12 check says "no PriceLabs prices pulled" although `prices.csv` has 60 P12 rows;
  - `market_percentiles` is null and there was no `market.csv` when the pack was built;
  - the three `_unmatched` Marylebone Vrbo ids are absent from PriceLabs;
  - Smoobu pagination fault, day 27;
  - `booked_price` moved on 177 of 209 booked nights;
  - the P13 rate-leak line still leaves out 3090701;
  - SEG / EW13 / EW19 are still not in `id_map` / `reservations.csv`.

## Top 5 for today
1. **EW13 tonight and Christmas (unsold; 23-28 Dec £1,365 open): set 23-26 Dec min 3 -> 2 and 28 Dec min 1 today; keep 23 Dec at -10% (£184); no price cut on 24-27 Dec** (the comps put it at kept P67; review 24 Dec). **P11 30 Jan min 2 / 31 Jan min 1.** All of these were asked yesterday and not applied.
2. **Decide the critical items:**
   - P12 day 20 (51 open nights £10,741, pushed again by the nightly with no save);
   - **close 1455 on 2-3 Jan now** (day 54; comp-east found 2-4 / 2-5 / 3-5 Jan bookable at 07:00Z);
   - confirm or revert the P06 reopening (day 15);
   - read the Airbnb rules behind 0.765 / 0.900 / 0.68 (day 55; the 15% applies per night within 28 days);
   - set both P13 Monthly discounts back to 20%.
3. **Scott Ellis NYE (arrival in 6 days, no Airbnb booking for 24 days): revert Reyhan's two cuts (31 Dec +20%, 1-2 Jan 0%: £3,043 -> about £3,159)** and turn Booking Recency off on SEG before it starts (about 25 Dec, inference). The 20% offer (-£852.04, day 32) stays your separate call; do not stack.
4. **Reyhan's open edits: confirm or revert** (no new edit since 21 Dec 12:06:39Z):
   - EW13 February -3% -> 0% (+£97 list);
   - P05 January to 0% on 4-11 / 22-28 Jan (+£463 list);
   - P04 February -2% with **+5% on 18-20 Feb** (Charli XCX + half term; the OBA cut 20 Feb £30 overnight) and min 4 -> 3;
   - P13 10-14 Jan -5%.
   - **Ask PriceLabs support and the team what triggered the 22 Dec 18:38Z refresh wave.**
5. **Undo the PriceLabs discounts the comps reject:**
   - P04 4-18 Jan +5% / 19-31 Jan 0% (+£312 / +£186 list);
   - SEG 24 Jan-16 Feb +5% (+£637);
   - P20 3-7 and 16-27 Jan to 0% (+£204);
   - P11 6 Jan-14 Feb (+£204);
   - P13 10-20 Jan (twins distinct);
   - P05 Valentine +10% (+£197);
   - the half-term compressed nights only (t-feb-compression-2312).

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (channel §1, §7; comp-west fits):
    - **0.765** with every night inside 28 days;
    - **0.811** on a stay straddling the 28-day line (new: the 15% applies only to the nights inside 28 days);
    - **0.900** at lead 29+;
    - **0.800** EW same day;
    - **0.720** Scott Ellis and both Eagle Wharf flats (hidden 0.9 x Special offer 20%);
    - **0.680** paid on the EW long stays;
    - **0.750 P13 28-night on both listings** (Monthly 25%).
  - **Owner net per £100 Smoobu** (channel §9):
    - Airbnb model £84.50; observed £76.05 / £68.53 / £67.60 / £64.64 / £60.84 at 0.900 / 0.811 / 0.800 / 0.765 / 0.720; EW long stays £57.46;
    - Booking.com model £97.75, paid on the P11 1-7 Feb stay £71.72;
    - Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, and monthly stays at exactly 0.80, by 2026-12-31** (rows 3, 20, 22, 38).
- **Engine-side discounts (your direction).**
  - Overnight, with no setting change, the engine took **about £163** off open nights (P11 -£88, P05 -£62, P20 -£9) and added about £205 elsewhere. Yesterday it took £461.
  - **The P04 20 Feb case shows the mechanism:** the Occupancy Based Adjustment's -15% entered at lead 59 on a night the market rates +15.7 vs STLY (Charli XCX + half term).
  - **Live PriceLabs cuts:** -10% EW13 22-23 Dec and P04 4-31 Jan; -8% P05 4-9 / 12-31 Jan and P13 3-7 / 10-14 Jan; -5% P04 1-21 Feb, P11 3-14 Jan, P20 3-7 / 16-27 Jan, P13 8-9 / 15-20 Jan, SEG 1-2 Jan, P12 January; -4% SEG 4 Jan-28 Feb; -3% EW13 8-28 Feb; -2% P11 15 Jan-28 Feb, P05 / P20 February. Booking Recency is ON on SEG (read today).
  - **KPI:** open-night price lost overnight with no edit (today about £163). **Target:** only your recorded overrides, Market Driven bands and recency off, by 2026-12-31 (rows 5-10, 13-19).
- **Mid-term (28+ nights) pipeline.**
  - EW sold 87 nights into N1's softest months (February now -10.4 vs STLY).
  - The same holes exist on **P04 4-31 Jan (28 open n, Barking January 10.1%), P11 3-31 Jan (19 open n in the next 30), P13 3-21 Jan (19 n), P05 21-28 Jan**.
  - **Play:** once row 3 stops the EW inside-28-days layer and row 20 sets both P13 Monthly discounts to 20%, keep the policy monthly 20% visible and add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on P04 or P13 by 2027-01-15.
  - 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.**
  - **No booking since the P11 1-7 Feb stay (21 Dec).** Since 24 Oct: **36 bookings / 19 confirmed / 17 cancelled** (continuing; unchanged).
  - P11 (Booking.com only) and P13 (50.7% Booking.com) depend on it.
  - The P11 booking showed the stack cancels the +15% markup and more (0.733 of Standard, below the 1/1.15 = 0.870 break-even).
  - Policy keeps the promotions. **The play is the extranet breakdown** (row 28), so the markup can be sized against the stack you choose to keep.
  - **Target:** cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 27-29).
- **Distribution.** Nights offered that are not ours or not sellable:
  - P12 24-27 Dec and 6 Jan onward on three channels, fed nightly (row 1);
  - 1455 sells booked 2-3 Jan and takes 2-night stays (row 2);
  - P06 24-26 Dec if not confirmed (row 4);
  - **11 unsellable runs** (row 21);
  - EW13 23-26 Dec 2-night stays blocked by min 3 (row 5);
  - P20 26 Dec closed by an unexplained block (row 12).
  - **Target: 0 by 2026-12-24.**
- **Airbnb monitoring** (made 9-22 Dec vs 25 Nov-8 Dec, mapped; channel §11):
  - **3 / 18 n / £125.35 per n vs 9 / 44 / £204.57: count -6, £ per night -38.7%.** This is mostly window movement: three bookings created 8 Dec moved into the prior window, and no Airbnb booking was created on 22 Dec.
  - Scott Ellis 0 vs 1 (none for 24 days).
  - EW 3 vs 4 bookings, 90 vs 26 nights, £127.05 vs £157.78 per n (-19.5%).
  - Unsynced 1455: NOT CHECKED.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median.
  - **Today:** SEG NYE P17 / -42% band (rated n 0-1); SEG late January / February P0 kept (-26% to -34%); EW13 Christmas P50-P67 kept; EW13 3-4 Jan card £131.76 (under the floor); EW February P11-P27 kept; EW monthly sold at 0.68.
  - **Target:** -10% or better and no card under the floor, by 2026-12-31 (rows 5, 6, 10, 13). Then 3 reviews each by 2027-01-31.
  - EW13 next 7 is 0% vs the 56% market at mid-pack prices. comp-central reads it as a review and min-stay gap, not a price gap.
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.79 (24) |
  | **P13 3090701** / 3064856 | **4.46 (13) (+1 review today)** / 4.21 (14) | 4.75 (16) |
  | P06 | 4.36 (14) | 4.67 (35.5) |
  | P04 synced 1657 | 4.33 (12) | 4.83 (30) (unsynced 1455: 4.69 (26)) |
  | **P05** | **4.74 (43)** | 4.50 (17) |
  | P20 | 5.0 (5) | **4.70 (20)** (was 4.805 / 18.5; comp replaced) |
  | Scott Ellis | 0 reviews | 4.88 (35) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.81 (35.5) |

  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **The -0.15 cap binds** on P12, synced P04 and 3064856. 3090701 improved to -0.116 (from -0.132); P06 is at -0.124.
  - **P05 at +0.096 is the only flat where the rating supports a premium.** That is why its January reverts stop at 0% and 21 Jan holds (row 8).
  - **The rating gap caps the premium:** at -0.15, P04 and P12's supported range tops out at the comp median, and P13 3064856 sits 11-16% under its line on 15-20 Jan only because of the DSOs.
  - **Fixes:**
    - read and answer the recent reviews, incl. today's new 3090701 review (row 35);
    - map 1455 to keep its 26 reviews (row 2);
    - send review requests after the December stays (P13 15-22 Dec, P04 16-20 Dec, EW13 17-20 Dec, P06 17-24 Dec, P05 15-21 Dec, P11 19-22 Dec, P20 19-26 Dec, P04 21-24 Dec, EW19 from 30 Dec).
  - **Target:** P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - EW13's Christmas gap is 0 reviews plus min 3 (fix-listing; min 2 in row 5). P12 is fix-listing at 60 days (if continuing).
  - P13: twin visibility rotation was milder today (only 3064856 missing, on 10-13 Jan; cause NOT CHECKED). No lift / view amenity is listed (a-amenities).
  - P20: parking in the first photo; capacity (row 24). There is no "Free cancellation" pill on ours.
  - **Weekend min stays:** P13 is not offered on any January Fri-Sun nor on 5-7 / 12-14 / 19-21 Feb (comp medians £200.00-£256.50). P20 12-14 / 19-21 Feb are not offered (min 4). Your call (reported, not proposed).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60** (mapped and unmapped).
  - **Unsellable last nights** (row 21): P11 30-31 Jan, P11 25 Dec, EW13 28 Dec, SEG 2 Jan, P20 7 / 30 Jan, P05 11 Jan, 27-28 Jan, 5 Feb; P12 27 Dec and P06 26 Dec are numbers only.
  - Min-1 nights live: P05 29 Dec (gap-blocker), EW13 3 Jan £183, EW19 30 Dec £326.
  - **Min 4+ on open nights inside 2 months** (pricelabs M4): P14 27, **P04 21 (1-21 Feb; row 9)**, P20 15, SEG 15, P05 12, P13 9 each, EW13 4.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field).
  - **Target:** 5% by 2027-06-30.
  - A direct guest at -10% nets £90 per £100, against £71.72 on the P11 Booking.com stay and £64.64 on a 0.765 Airbnb booking.
  - "Direct is the cheapest guest price" fails against every Airbnb card (0.72-0.90) (channel §9).
- **Event compression** (market §4-§5).
  - **Missed compression** (verified event + compressed market on the night + our price at or below its fortnight): **£54.2 over 9 unit-nights; £30.9 over 8 without the notional EW13 3 Jan line.**
    - EW13 3 Jan (darts final) £23.3, notional: 4-10 Jan is booked;
    - P13 3064856 20 Feb £11.5 (England v Italy);
    - 3064856 14 Mar £8.4 (estimate);
    - P20 20 Feb £4.4 (Charli XCX);
    - P13 14 Feb £2.9 / £1.9;
    - P04 21 Jan / 7 Feb / 14 Jan under £1 each.
    - **Half term (same test): £145.4 over 13 unit-nights** (row 18 prices the compressed ones).
  - **Next (verified 23 Dec):**
    - darts R3-R4 27-30 Dec (N1 67.5 vs 48.2, NW8 71.2 vs 49.9: priced);
    - **NYE (NW8 69.0 vs 52.6: priced; row 10)**;
    - QF 1 Jan, SF 2 Jan, final 3 Jan;
    - England v France 14 Feb;
    - **half term 15-19 Feb (night level)**;
    - **Charli XCX O2 19-20 Feb (Barking +15.3 / +15.7 vs STLY; row 9)**;
    - England v Italy 20 Feb;
    - C2C O2 12-14 Mar and England v Scotland 13 Mar (CW 13.2 vs 6.2, P20 priced).
  - **Carried, NOT CHECKED today:** Arsenal fixtures, ExCeL shows (EAG360 12-14 Jan, Source Fashion 19-21 Jan, MegaCon 23-24 Jan, Genomics 27-28 Jan, Cisco Live 7-12 Feb), other O2 dates, Wembley, Carabao Cup, Disney On Ice.
  - **New conflict:** the O2 arena listing summary also shows Charli XCX on 24 Feb and 3-5 Mar (not used; no compression on those dates).
  - **Market overnight:** short-dated pickup only (Camden 23 Dec +4.2, Shepherd's Bush 23 Dec +3.8, Mile End 27-29 Dec +3.7 to +4.0); nothing structural. **N1 February weakened to -10.4 vs STLY.** Shepherd's Bush and NW8 lead Christmas-NYE; Camden, St John's Wood and Marylebone lead January-March.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (23 Nov-22 Dec, 14 units) | **36.7%** (154 n; 22 Dec 36.7%, 154 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£221.46** (22 Dec £219.30) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£81.20** (22 Dec £80.41) | £129 | 2026-12-31 |
| Revenue, last 30 | **£34,105.42** (154 n; window roll: 22 Nov out 6 n / £1,328.26, 22 Dec in 6 n / £1,660.91) | - | - |
| Last 365 | **2,321 n / £437,688.32** / 48.9%, ADR £188.58, RevPAR £92.24 (22 Dec 2,319 / £436,724.85 / 48.9% / £188.32 / £92.04) | - | - |
| Booked next 30 (Smoobu, occupancy.md) | **40.8%** (78/191, £21,101.21) handback-aware (22 Dec 43.8%); continuing **39.4% (87/221, £22,954.28)** | each unit at least market + 10 pts | 2026-12-31 |
| Booked next 60 (Smoobu) | **27.0%** (100/371, £25,718.56); continuing **25.3% (109/431, £27,571.63)** | at least market + 10 pts | 2026-12-31 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£270.53 / £110.48** (occupancy) | RevPAR up with occupancy held | 2026-12-31 |
| Pickup | **none since 22 Dec**; 7-day **2 bookings / 9 n / £1,177.95** (handback-aware net +9 n / +£1,177.95); unmapped +87 n / +£10,956.16 | at least 10 bookings a week, net positive | 2026-12-30 |
| P04 forward | **40.0% (12/30), Soft** vs market 21%; booked 21 Dec-3 Jan | 60%+ | 2026-12-31 |
| P05 forward | **66.7% (20/30)** vs 40% | 65%+ (met; hold) | 2026-12-31 |
| P11 forward | **26.7% (8/30), Soft**; next 60 23.3%; pace 30 **-43.3%** (mostly the STLY side) | at least market (35%) + 10 pts | 2026-12-31 |
| P13 forward | **36.7% (11/30), Soft** vs 32%; 15-20 Jan P0 (seventh day) | 3-21 Jan at least market + 10 pts | 2026-12-31 |
| P20 forward | **62.1% (18/29)** vs 30% (26 Dec blocked) | 60%+ (met) at ADR not below P25 | 2026-12-31 |
| P06 (reopened) | **9/12 = 75.0%** vs market 39%; open £1,095 | decision recorded | 2026-12-23 |
| Scott Ellis forward (unmapped) | **83.3% (25/30)** vs NW8 36%; NYE £3,043 open | NYE sold at about £3,159+ | 2026-12-29 |
| Eagle Wharf forward (unmapped) | **EW13 76.7% (23/30); EW19 96.7% (29/30)** vs N1 40% | EW13 Christmas run sold | 2026-12-28 |
| Lapsed unsold | 22 Dec: mapped P14 £565; continuing P12; unmapped EW13 (£179 at 06:56Z). Tonight open: P11 £219 (min 2), P14 £565; P12 £263 (continuing, min 3); EW13 £184 (min 3) | 0 avoidable | 2026-12-24 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -48.7% (30 d)** | decision recorded | 2026-12-23 |
| 18 Oct raised flats, net since rise | **+88 n / +£20,626.45 continuing; +78 / +£18,584.35 handback-aware (unchanged)**; like-for-like +44 / +£10,628.68 and +54 / +£12,670.78; P04 +60 / +£7,438.41; P13 +31 / +£4,992.51; unraised +70 / +£12,699.57 | positive without P05 | 2026-12-31 |
| Booking.com since 24 Oct | **36 / 19 / 17 continuing** (unchanged) | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com paid vs Smoobu | **P11 1-7 Feb 0.844 (0.733 of Standard)** | size recorded per promotion | 2026-12-28 |
| Booking.com markup applied | **NOT CHECKED (WAF); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-28 |
| Airbnb hidden layers | **£5,992.86 confirmed / £8,591.72 incl. estimates (unchanged), day 55**; 11 of 12 post-21 Oct bookings below policy; 15% applied per night within 28 days (new) | 1.00x before visible discounts; monthly at 0.80 | 2026-12-31 |
| P13 Monthly discount | **25% on both listings** (third day on 3090701) | 20% (policy) | 2026-12-23 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-24 |
| Engine cuts with no setting change (overnight) | **about £163** (P11 -£88, P05 -£62; 22 Dec £461); no Reyhan save | £0 (Market Driven, recency off) | 2026-12-31 |
| PriceLabs refresh | **t-pl-push-1811 day 36: strict 14/19** (22 Dec 12/19); unlogged evening wave 18:38-18:52Z; nightly only P02 / P12; P13 Vrbo 42 h 19 m | rule decided; trigger explained; 3 clean mornings | 2026-12-24 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights differ**; 3090701 / SEG / EW unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 7-21 Jan** (differ 3-6 Jan and from 22 Jan) | always different (policy) | 2026-12-24 |
| Unsellable nights (next 60) | **0 orphans; 11 unsellable runs** (unchanged list) | 0 outside policy | 2026-12-24 |
| Barking two-listing risk | **1455 sells booked 2-3 Jan and takes 2-night stays (day 54)** | 0 | 2026-12-23 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-31 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P17 / -42% band; SEG late January P0 kept; EW13 3-4 Jan card £131.76 (< floor); EW February P11-P27 kept; EW monthly 0.68** | -10% or better; no card under the floor | 2026-12-31 |
| Missed compression | **£54.2 / 9 unit-nights** (£30.9 / 8 without notional EW13 3 Jan); half term £145.4 / 13 | under 5 nights and under £30 | 2026-12-31 |
| Forecast hits (market) | P20 21 Jan 0 of 1 (£3 miss; the step-up came) | - | - |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-31; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43; **3090701 4.46 from 13**); comp medians 4.50-4.83; P20 5.0 (5); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 07:03:55Z; not retried, not bypassed).
   - Unverified: which promotions stacked on the P11 1-7 Feb booking (0.733 of Standard), Scott Ellis bookability, Standard vs Smoobu (+15%), plan minimums and fees.
   - The P11 26 Dec-3 Jan record touch (22 Dec 20:52 Smoobu) is also unverified.
   - Source: Booking.com extranet > Reservations and the Room 1770470801 rate plans (rows 27-29).
2. **Trigger of the 22 Dec 18:38:56-18:52:01Z refresh wave** (and of the 21 Dec 08:07Z / 08:15Z refreshes): UNKNOWN. `get_user_logs` does not list Sync Now / Refresh All or account-level customization saves. Source: PriceLabs support; the team (row 11).
3. **Authors not in the data:**
   - who changed P13 3090701 Monthly 20% -> 25%;
   - who created the P20 26 Dec Smoobu block;
   - what ended the P12 Christmas strikethrough on Airbnb.
   - Source: Airbnb host activity; Smoobu activity / you (rows 12, 20, 23).
4. **Engine causes:**
   - P04 6 Jan +£30, P11 21 Jan -£21 and 6 Jan +£18, P20 21 Jan +£21 and 4 Jan +£18, P05 29 Dec, P12 7 Jan, SEG February: NOT CHECKED (no `reason` call).
   - "OBA from lead 59" rests on P04 (two data points) and is inferred for P11 / P20 20 Feb.
   - Customizations were read live only on SEG today. P04, P05, P11, P12, P13, P20 and EW are not re-read (no log entry).
   - Source: PriceLabs `get_listing_prices` with `reason`; Customizations (row 19).
5. **SEG recency start** (about 25 Dec) is an inference from `booked_date` in the 60-day price file. Bookings outside the file are not seen.
6. **1455:**
   - only the searched stays were tested;
   - comp-east and channel disagree on visibility (conflict 1; comp-east used);
   - the 20 Dec-1 Jan closure rests on search misses;
   - its fees, its min stay, and the 19-21 Jan cut (£214 -> £201.50) are NOT VERIFIED.
   - Source: Airbnb host 551951609 > 1455 calendar (a one-line screenshot of 2-5 Jan settles it) (row 2).
7. **EW long stays:** the inside-28-days reading of the 0.68 is an estimate (no open EW 28-night run inside 28 days). The Airbnb breakdowns and the Smoobu Airbnb rules on 3593000 / 3593001 are NOT CHECKED. EW19's -£1,183.20 stays an estimate. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb (row 3).
8. **The Airbnb layer** (0.765 / 0.900, per night within 28 days) and the £150 Airbnb cleaning are inferred from exact fits (17 of 17 P13 / P20 cards plus the P04 1657 19-22 Jan line), not seen as a setting. The Smoobu Airbnb pricing rules cannot be read through the API. Source: Smoobu > Channel Manager > Airbnb > Default pricing rules (rows 3, 38).
9. **Refresh:** `last_date_pushed` keeps only the latest push, so the intervals are upper bounds. Whether the P13 / P11 / P02 Vrbo copies are live: NOT CHECKED. Source: PriceLabs > Account > Sync settings; Vrbo host dashboard (rows 11, 40).
10. **Login:** who is behind the second and third IP addresses on Reyhan's login: NOT CHECKED (tenth day). Source: you / PriceLabs account users (row 5).
11. **P12:**
    - owner agreement on the handback date;
    - whether Booking.com and the public Vrbo page show P12 open;
    - the Booking.com fee on the 17 Dec cancellation.
    - All NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (rows 1, 28).
12. **Vrbo** (proxy refused, 403), **Agoda** (not tried) and **Direct** (no URL): NOT CHECKED. The Vrbo +8% and Direct -10% figures are unconfirmed defaults.
13. **Comps:**
    - SEG: rated n 0-1 on NYE (the band includes unrated listings).
    - P20: 26 Dec like-for-like n 0 (19th day); P20 replacement 1452860543390941869 has no history.
    - P11: Christmas kept n 3, with survivor bias (kept median £273 -> £198).
    - EW13: Christmas kept n 3-4.
    - P05: kept n 2-4. P06: kept n 0-3. P12: Christmas comp n 0-1. P04: 16-20 Feb comp n 1 (band used).
    - "Not returned = booked" is weak.
14. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard).
    - Pace is UNKNOWN except P11, P12 (continuing) and P13, where STLY is incomplete.
    - The kpi_pack STLY cut-off includes same-day bookings last year, which moved P11 pace from -34.8% to -43.3%.
15. **Tonight's prices:** `prices.csv` starts 24 Dec. 23 Dec prices come from Smoobu (occupancy, channel), PriceLabs `get_listing_prices` (EW13) or `final_price` (market). P11's 23 Dec Booking.com price is NOT CHECKED (WAF). The 180-night floor / ceiling share is NOT CHECKED (60-night files). P13 February DSOs (row 18) are NOT CHECKED.
16. **Events:**
    - These are search-result summaries from official domains. theo2.co.uk could not be fetched directly, and no attendance figures were used.
    - Charli XCX: date conflict (19-20 Feb vs 24 Feb / 3-5 Mar on the arena listing). England v Italy: kick-off conflict (16:40 vs TBC).
    - Arsenal, ExCeL, other O2 dates, Wembley, Carabao Cup and Disney On Ice were carried from 22 Dec and NOT CHECKED today.
    - Fortnights around Christmas are thin.
17. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped).
18. **Process note:** yesterday's breach (the market agent sending two calls in one message) **was not repeated today**: the market agent made 16 read-only PriceLabs calls, one per message. Every other agent's calls also went out alone. No write, sync, refresh or nudge tool was used.
19. **Records touched with no visible change:** P11 Booking.com 26 Dec-3 Jan (22 Dec 20:52 Smoobu), P05 Airbnb 12-21 Jan (22 Dec 02:04 Smoobu) and P13 3064856 Booking.com 22-27 Dec (21 Dec 16:08 Smoobu). What changed: NOT CHECKED. Smoobu pagination fault, day 27 (the affected records are outside every window). The Smoobu clock offset (UTC+1) is confirmed on one record only.

```json
{
 "scoreboard": {
  "note": "23 Dec 2026. Last 30 nights = 23 Nov-22 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 154 - 6 + 6 = 154; £33,772.77 - £1,328.26 + £1,660.91 = £34,105.42). Last 365 from kpi_pack portfolio_last365 (2,319 - 3 + 5 = 2,321; £436,724.85 - £582.95 + £1,546.42 = £437,688.32). Forward and pickup from occupancy.md (live Smoobu, 23 Dec-21 Jan / 20 Feb), handback-aware per policy, continuing-P12 view alongside. No booking since 22 Dec. Scott Ellis and Eagle Wharf are unmapped and not counted. Hidden-layer ledger from channel.md. Refresh from the pricelabs push table. Engine moves from the occupancy price table (sums) and pricelabs / market (causes). Missed compression from market §5. Booking.com live NOT CHECKED (WAF). RGI unknown: no comp occupancy. Clock UTC (Z); Smoobu times marked (Smoobu).",
  "items": [
   {
    "label": "Occupancy last 30",
    "value": "36.7% (154 n)"
   },
   {
    "label": "ADR last 30",
    "value": "£221.46"
   },
   {
    "label": "RevPAR last 30",
    "value": "£81.20"
   },
   {
    "label": "Revenue last 30",
    "value": "£34,105.42"
   },
   {
    "label": "Last 365",
    "value": "2,321 n / £437,688.32 / 48.9% / ADR £188.58 / RevPAR £92.24"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "40.8% (78/191, £21,101.21); continuing 39.4% (87/221, £22,954.28)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "27.0% (100/371, £25,718.56); continuing 25.3% (109/431, £27,571.63)"
   },
   {
    "label": "Forward ADR / RevPAR next 30",
    "value": "£270.53 / £110.48"
   },
   {
    "label": "Pickup",
    "value": "none since 22 Dec; 7-day 2 bookings / 9 n / £1,177.95"
   },
   {
    "label": "18 Oct raised group net",
    "value": "+88 n / +£20,626.45 continuing; +78 / +£18,584.35 handback-aware (unchanged)"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£5,992.86 confirmed / £8,591.72 incl. estimates (day 55)"
   },
   {
    "label": "Engine cuts overnight, no edit",
    "value": "about £163"
   },
   {
    "label": "PriceLabs refresh (strict)",
    "value": "14/19, day 36; unlogged wave 22 Dec 18:38-18:52Z"
   },
   {
    "label": "1455 double-booking risk",
    "value": "bookable over booked 2-3 Jan (day 54)"
   },
   {
    "label": "P12 post-handback",
    "value": "day 20; 51 open nights £10,741"
   },
   {
    "label": "Missed compression",
    "value": "£54.2 / 9 unit-nights; half term £145.4 / 13"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "36 / 19 / 17 (continuing)"
   },
   {
    "label": "RGI",
    "value": "UNKNOWN (no comp occupancy)"
   },
   {
    "label": "Rating (Airbnb)",
    "value": "4.21-4.74 vs comp 4.50-4.83; SEG / EW 0 reviews"
   },
   {
    "label": "Direct share",
    "value": "1.47% (carried)"
   },
   {
    "label": "Actions",
    "value": "63 open / 1 new / 0 done today"
   }
  ]
 },
 "actions": [
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 20, decide today: P12 still on sale after the handback: 51 open nights £10,741 (24-27 Dec £1,105; 6 Jan-21 Feb £9,636), tonight £263 min 3; pushed again by the nightly sync 23 Dec 00:21:48Z with no save; engine +£59 (7 Jan 191 -> 210); Airbnb bookable on 14 of 18 stays; Christmas strikethrough gone (23-26 Dec card £250 -> £276/n); continuing next 30 9/30 = 30.0% (£1,853.07); close everywhere from tonight except 28 Dec-5 Jan (Smoobu, Airbnb, Booking.com, PriceLabs Sync off on 2699998 and the Vrbo copy), or update policy.handbacks.P12",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 54, not fixed: comp-east wide searches 07:00:00-07:00:10Z found 1455 bookable 2-4 Jan £226/n (£452), 2-5 Jan £200/n (£600) and 3-5 Jan £210/n (£420) over the booked 27 Dec-4 Jan stay (channel did not find it in 10 searches capped at 18 results, but its 2-5 Jan room page is live with a £84 last-minute offer: comp-east used); still accepts 2-night stays (19-21 Jan cut to £201.50/n); close 2-3 Jan now, then 24 Dec-4 Jan, then unlist or block and map to 3562176",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04",
   "priority": "critical",
   "title": "Day 55, not fixed. No Airbnb booking since 21 Dec: ledger unchanged £5,992.86 confirmed / £8,591.72 incl. estimates; 11 of 12 post-21 Oct Airbnb bookings below PriceLabs minus policy stay discounts. NEW 23 Dec: the 15% last-minute is applied per night within 28 days (P04 1657 19-22 Jan line -£33.35 = 15% x 0.9 x (£122 + £125); card 0.811). Re-tested: 0.765 within 28 days (P04 1657, P05, P06, P12, P13 x2, P20), 0.900 at lead 30-33 (P05, P13 x2, P20); comp-west 17 of 17 cards fit. Read the breakdowns and the Smoobu Airbnb rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701; then remove the hidden 0.9 and the per-night 15% within 28 days and any last-minute rule on 28+ night EW stays; keep visible discounts; change nothing until read",
   "gbp": 5992.86
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 15, unconfirmed: Smoobu block still from 4 Jan 2027; confirm the reopening of 23 Dec-3 Jan (policy intentional_blocks P06) or revert; next 30 9/12 = 75.0% (£2,338.37); 24-26 Dec £1,095 open (351/361/383, exact-only, Smoobu = PriceLabs); Airbnb 24-27 Dec card £837.66 (0.765); comp-central P15 / -34% wider (numbers only)",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 23 Dec: check only: open the Airbnb guest breakdowns of P05 12-21 Jan (-£589.17 beyond the card; record touched 22 Dec 02:04 Smoobu with no field change), 6-11 Feb, 1 Feb night, P20 31 Jan-7 Feb (-£172.14) and 8-16 Jan (0.854, -£195.51), P06 27 Dec-4 Jan (-£368.36) and EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517; change nothing; £1,637.68 realised beyond the cards (partly estimates)",
   "gbp": 1637.68
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Second day, not applied (0 log entries since 21 Dec 12:06:39Z). EW13 22 Dec part moot (lapsed unsold). Today: EW13 23 Dec keep -10% (£184; market not compressed, comp-central P67 / +1% kept); 23-26 Dec min 3 -> 2 (2-night Christmas stays not bookable; fix-listing, no price cut); 24-27 Dec hold (market -5% trigger not fired: its min-2 precondition never met; review 24 Dec); EW13 8-28 Feb -3% -> 0% (8-21 Feb £3,066 -> £3,163; comp-central P11-P27 kept; N1 February -10.4 vs STLY argues only against a rise). P11 15 Jan-28 Feb -2% recognised; set 30 Jan min 2 / 31 Jan min 1 (£214 / £171 unsellable). Ask who uses the third IP address on one login. £97 x 0.720 x 0.667 = £47 upper bound",
   "gbp": 47
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Third day, NOT reverted (0 log entries). Still live and not supported: P05 4-9 / 12-31 Jan -8% (to 0% on 4-11 and 22-28 Jan, 21 Jan hold: +£463 list on today's file); P04 1-21 Feb -5% min 4 (to -2% on 1-17 Feb, +5% on 18-20 Feb incl. 20 Feb after the OBA cut 202 -> 172, min 4 -> 3); SEG 31 Dec +10% and 1-2 Jan -5% (revert, about £3,159, t-scott-ellis-2011); P13 10-14 Jan -8% (to -5% / -6%); P12 overrides (with the handback). Recognise: P13 3-7 Jan -8% (comp-west P75-P88 hold); P11 23-25 Dec 0%; EW13 3 Jan +20%. Sized: P05 £220 + P04 February £26 + P13 10-14 Jan £7 = £253 upper bound",
   "gbp": 253
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 36: strict rule 14/19 on recorded data (22 Dec 12/19). NEW: a refresh+push wave 22 Dec 18:38:56-18:52:01Z on 19 listings incl. blocked P01 / P07-P10, each refreshed 1-2 s before its push, with 0 log entries at listing, group and account level: person vs automatic UNKNOWN. The nightly 00:12-00:31Z ran only for P02 (00:11:55Z) and P12 (00:21:48Z). Fails: P20 34 h 33 m, P04 34 h 25 m, EW13 31 h 24 m, P11 30 h 42 m, P03 27 h 36 m; P13 Vrbo 42 h 19 m. Sync clean (0 gaps over £2). Ask PriceLabs support what triggered the 18:38:56Z refresh on 3588993 (and 21 Dec 08:07Z / 08:15Z); ask the team about Sync Now / account saves at about 18:38Z; state the rule (fixed nightly time or every listing within 24 h)",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 23 Dec: January -10% still live and not supported: comp-east 4-18 Jan P25-P33, -18.3% to -31.2% vs comp median, ranges start at +4% to +24%; 19-31 Jan ranges start at -4% to +3%; market 4-18 Jan P20 (9 of 15 nights under P25; Barking January 10.1%, -1.5 vs STLY); 4-18 Jan -10% -> +5% (£1,883 -> £2,195), 19-31 Jan -10% -> 0% (£1,689 -> £1,875); stated override: stop at +5% / 0%; £312 x 0.400 + £28 x 0.400 + £158 x 0.200 = £168 upper bound",
   "gbp": 168
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Updated 23 Dec: not applied; NYE 29 Dec-2 Jan £3,043 (669/656/674/525/519; engine +£3, slide stopped); NW8 31 Dec 69.0% vs 52.6% (+2.6), 1 / 2 Jan +8.5 / +8.6 vs STLY. One call: revert Reyhan's cuts only: 31 Dec +10% -> +20% (674 -> about 735), 1-2 Jan -5% -> 0% (525/519 -> about 553/546): about £3,159 (estimate, +£116); comp-central +10% (+£304) not taken (rated n 0-1, 0 reviews, over market P75 on 5 of 5, PriceLabs already prices NYE +£171 over F). Offer day 32: 29 Dec-3 Jan card £2,190.96 vs Smoobu £3,043 (-£852.04); separate call, do not stack (0.18 x £3,043 x 0.833 = £456); no SEG Airbnb booking for 24 days; £116 x 0.720 x 0.833 = £70",
   "gbp": 70
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 22, not applied: EW13 22 Dec lapsed unsold; tonight £184 min 3 unsold (6-night open run 23-28 Dec £1,365); 23-26 Dec still min 3 and 28 Dec still min 2 (to 2 and 1); 24-27 Dec hold, -5% trigger not fired (min 2 never live; comp-central kept P67 / +12%); floor 150 (to 165); OBA Market Driven, recency off, Orphan factor off (not re-read today); 20% offer on (end: your call); February -3% -> 0% in a-reyhan-2112; EW13 3-4 Jan card £131.76, £18.24 under the floor; EW13 3 Jan +20% and EW19 30 Dec £326 min 1 hold; map as P21 / P22",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Unchanged 23 Dec: no new long stay; EW13 4 Jan-8 Feb (35 n, £4,251.36) and EW19 31 Dec-21 Feb (52 n, £6,704.80); -£750.24 exact / -£1,183.20 estimate; short EW cards 0.720 at lead 1-11, 0.800 at lead 0, no last-minute line; today's per-night 15% finding would touch only nights inside 28 days, so 'last-minute 15% on 28+ nights' stays an estimate; Smoobu > Channel Manager > Airbnb > 3593000 / 3593001 > Default pricing rules: no last-minute rule on 28+ night stays; open both Airbnb breakdowns",
   "gbp": 750.24
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Unchanged 23 Dec: not reverted. Still live: P04 4-31 Jan -10% min 3 (a-p04-dec-0912: +5% on 4-18 Jan, 0% on 19-31 Jan) and P20 3-7 Jan -5% (a-p20-dec-0212: to 0%). Login question carried in a-reyhan-2112",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 23 Dec: not applied. comp-west: 3-6 Jan P36 / -17.3%, 2.7% under the x0.85 line; 16-19 Jan P25 / -20.8%, 6.8% under; +5.3% supported: DSO 3-7 Jan -5% -> 0% (£1,151 -> £1,211), 16-27 Jan -5% -> 0% (£2,712 -> £2,856); 28-30 Jan hold; comp 757342335233586120 retired (HTTP 410) and replaced; 26 Dec still Blocked (intent in a-reyhan-0912); £60 x 0.765 x 0.621 + £62 x 0.765 x 0.621 + £82 x 0.900 x 0.424 = £89 upper bound",
   "gbp": 89
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "NEW 23 Dec (market night-level test, replaces yesterday's +5% on 15-17 Feb suggestion): price only the compressed February nights: half term P05 18-19 Feb DSO -2% -> +3% (406/417 -> 427/438; SJW 23.1 / 22.9% vs 18.8), P11 17-18 Feb -2% -> +3% (198/204 -> 208/214; Camden 19.0 / 19.7% vs 17.6), P13 15-16 Feb +5% on both twins (182 -> 191, 172 -> 181; SB 16.2 / 13.7% vs 10.4); P13 3064856 20 Feb England v Italy +6% (189 -> about 200; SB +4.2 vs STLY); optional P20 20 Feb Charli XCX +3% (232 -> 239); withdrawn: P04 / P20 / P05 15-17 Feb; P04 18-20 Feb sits in a-reyhan-2012; £42 x 0.900 x 0.483 + £20 x 0.844 x 0.233 + £29 x 0.900 x 0.183 + £7 x 0.900 x 0.424 = £30 upper bound",
   "gbp": 30
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Updated 23 Dec: P20 26 Dec still Blocked in Smoobu and PriceLabs (£598, +100% min 1 DSO behind it), third day not on Airbnb: is the block intended? If not, remove it and set the DSO to 0% before reopening (like-for-like n 0 for 19 days; wider one-night median £479, n 14). P05 29 Dec £2,181 +300% min 1 gap-blocker (card £1,668.46): confirm intent",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 23 Dec: no change (0 log entries). P11 (comp-central, horizon-matched): 6-14 Jan recommend(0.30, 0.35, P0-P38) -5% -> 0% (£1,367 -> £1,440); 15-20 Jan -2% -> 0% (£949 -> £968); 21-28 Jan -2% -> 0% (£1,466 -> £1,496); 29-31 Jan hold (P56 / +14%); 7-14 Feb -2% -> +3% (£1,578 -> £1,660; upper end); 3-5 Jan and Christmas hold (engine took -5% on 24-25 Dec; no cut); total +£204 list sized here; gated by t-p11-block2029-2311; Booking.com discounts kept; (£73 + £19) x 0.844 x 0.267 + (£30 + £82) x 0.844 x 0.233 = £43 upper bound",
   "gbp": 43
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 23 Dec: still live and not supported: P13 15-20 Jan -5% (comp-west 15-18 Jan P0 / -25.9%, 11-16% under the line, seventh day; range 0 to +10%): 3064856 -> 0% (£1,012 -> £1,066), 3090701 -> -1% (£1,054; twins distinct); P11 3-14 Jan -5% (a-discount-cut); EW floors 150; £54 x 0.765 x 0.367 = £15 upper bound (P13)",
   "gbp": 15
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Updated 23 Dec: SEG 4 Jan-28 Feb -4%: comp-central 24-28 Jan P0 / -34% kept (n 7), 29 Jan-2 Feb P0 / -29%, 12-16 Feb P0 / -26%, P8-P35 wider; recommend(0.47, 0.25) +10%; 20 of 24 nights under the 3-BR P25 £311: DSO 24 Jan-16 Feb -4% -> +5% (24 n £6,794 -> £7,431), with recency off (read ON today); do not stack with ending the offer; P05 / P20 February -2% hold; P14 565/565, P20 min 180 confirm; £637 x 0.720 x 0.450 = £206 upper bound",
   "gbp": 206
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Unchanged 23 Dec: remaining: P05 base 580 recognise and record (+1.9% vs 4-BR P50 £569; PriceLabs recommended base now 546; still no stay made at the 580 base)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Unchanged 23 Dec: record whether darts_override_24oct was meant to cover 23-25 Dec (now 0%, recognised; Camden 25 Dec -14.2 vs STLY); P20 base 330 vs policy 350; P13 base 250 not in policy",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 23 Dec: SEG customizations read live: seasonality customization off (the 1 Jan -17% is PriceLabs' own seasonality), Booking Recency ON default (latest booked_date 10 Dec, so it starts about 25 Dec, inference), OBA Market Driven, last-minute 0%, min-stay profile 3/4 within 90 n, 4/5 within 120, 5/6 within 240, 6/7 within 365 (15 open nights at min 4 incl. 29-30 Dec) vs pack rule 2-3 / 5 / 7: does the pack rule apply to SEG? Engine at the 22 Dec 18:38-18:52Z wave with no setting change: P11 Christmas -5% (demand factor -8%, OBA -10%), P04 20 Feb 202 -> 172 (OBA -15% entering at lead 59, inference); about £163 unlogged cuts on open nights. Booking Recency off on SEG, EW13, EW19, P11, 3064856, 3090701; OBA Market Driven on 3593000, 3593001, 3166592, 3064196, 3064856, 3547481, 3562176, 3288517; Orphan factor off on EW; reason on P11 21 Jan, P04 6 Jan, P20 21 Jan; not quantified",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1812",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 23 Dec: Corentin's issue (Scott Ellis dropped from the Booking.com property page 18 Dec) still NOT CHECKED (WAF 07:03:55Z). Test 29 Dec-2 Jan, 2 adults: expected Standard £770 / £755 / £776 / £604 before promotions; then Room 1770470801 rate plans (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD), Smoobu resend availability, Partner Support",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 32: comp-central 23 Dec: 12-16 Feb card £418.75 = P0 / -30% kept (n 2), P20 / -7% wider; +10% supported; stage 1: DSO 13-16 Feb -2% -> +10% (426/397/392/395 = £1,610 -> 478/446/440/443 = £1,807); £197 x 0.900 x 0.483 = £86 upper bound",
   "gbp": 86
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 23 Dec (third day on 3090701): both P13 listings Airbnb Monthly 25%; 3-31 Jan 3064856 -£1,198.50 (-£239.70 vs 20%), 3090701 -£1,191.50 (-£238.30 vs 20%); one flat, one exposure of about £239.70 per 28-night stay (none on the books); set Monthly 20% on 1571600691689064213 and 1587576514709814818; ask who changed 3090701",
   "gbp": 239.7
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 35: Airbnb capacity 6 (comp-west personCapacity 6, 07:00:02Z) vs policy max 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 23 Dec: live 3-7 Jan min 2, 15-27 Jan min 3, 28-30 Jan min 2, 7-21 Feb min 4 (15 open nights inside 2 months; 12-14 / 19-21 Feb not offered, comp-west); 26 Dec min 1 but blocked; 7 Jan and 30 Jan unsellable arrivals (t-gapfill-2012); Corentin to state the rule and record it",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 23 Dec: confirm Camden is not handed back and record it; gates a-discount-cut (P11); 3-21 Jan 19 open nights",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 23 Dec: payout on cancelled 9-14 Dec and Standard terms NOT CHECKED; your call on stricter terms inside 14 days; no Booking.com discount touched",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 23 Dec: Booking.com 9-14 Dec stay: base £502.80 for 5 n; open the reservation for the 12-13 Dec price and any modification charge (extranet, WAF); about £345-£521 at stake (estimate, carried)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 23 Dec: Airbnb 28 Nov-1 Dec reduced after check-out (room £517.90 -> £210.07); possible clawback £260.30 (NOT VERIFIED); check Airbnb Earnings > Transaction history",
   "gbp": 260.3
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com WAF 07:03:55Z); screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 29 / 30 / 31 Dec / 1 Jan £770 / £755 / £776 / £604; P11 23 / 24 / 25 Dec £252 / £251 / £262 (after the evening-wave cut; 22 Dec £265 / £265 / £274); about £136.02 room (estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 23 Dec: not verified (Booking.com WAF 06:59:38Z); confirm NR 3, Weekly 7, Monthly 28, NR Weekly 7 minimums are enforced on every flat; same screen as the Scott Ellis rate-plan check (t-seg-bcom-1812)",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 23 Dec: no change proposed (your direction). P11 Booking.com 1-7 Feb: 0.844 x Smoobu £989, 0.733 x Standard £1,139 (promotions about 25-27%, size only); nets £71.72 per £100. Ask: extranet breakdown of 1-7 Feb (which promotions stacked), 4-8 Dec, 25-27 Nov and 9-14 Dec; no Booking.com booking since 21 Dec",
   "gbp": null
  },
  {
   "id": "a-agoda-0112",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Unchanged 23 Dec: advice carried: before Agoda goes live with the 33% new-listing discount set a Smoobu Agoda markup of about +72% or at least +50%; agoda.com NOT CHECKED; not quantified",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Unchanged 23 Dec: first Booking.com booking since 15 Dec (P11 1-7 Feb) and the first on an in-management flat since 8 Dec; since 24 Oct 36 / 19 / 17 continuing (35 / 18 / 17 + today's, computed here); send rate plans and reasons for the cancellations; P12 20-28 Dec cancellation fee NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Thirteenth day (comp-west): keep base 270 on both twins and record it; 250 not supported (10-13 Jan P38, 15-18 Jan P0 at 270 with DSOs; +25.0% vs 2-BR P50 £216)",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 23 Dec: identified extra 15% £318.33 on P20 27 Dec-3 Jan stays; open the reservation breakdowns; Flexible-test comparison overdue; inside a-airbnb-rules",
   "gbp": 318.33
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 23 Dec: NOT CHECKED (WAF): Scott Ellis Booking.com 3-24 Jan, 21 n, £189.46/n all-in, P0 / -37% kept (survivor bias); which promotions stacked, intended on long stays? No Booking.com discount proposed for change",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 23 Dec: delivery date (or cancelled) not given; update policy listing_facts.P20.block_20_21_nov",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (comp-east 23 Dec): the Christmas cards lost their visible strikethrough (23-26 Dec £250 -> £276/n, room +1.7%), so 23-26 / 23-28 Dec sit about 11% / 9% over the band range (n 5-8, comp n 1): restore the visible Airbnb discount first (policy airbnb_visible_discounts), fallback 23-25 Dec +2% -> about -9%; tonight min 3 -> 1; 24-27 / 25-28 Dec hold; 6-9 Jan -5% -> 0% (+£42); 10-14 Jan -5% -> 0% (+£50); 15-16 Jan 0% optional (+£21); from 18 Jan hold the room (28-day layer); recommend raise +5% (30 d) / fix-listing (60 d); not quantified",
   "gbp": null
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Updated 23 Dec: not applied; unchanged list (0 true orphans in the next 60): P11 30 Jan min 2 / 31 Jan min 1 (£214 / £171), EW13 28 Dec (min 2 -> 1, £273), SEG 2 Jan (£519), P11 25 Dec (£227), P20 7 Jan (£224) and 30 Jan (£238), P05 11 Jan (£396), 28 Jan and 5 Feb, P05 27 Jan min 3 -> 2. Not on P04 (policy min 3), P06 (numbers only), P12 (handback) or P14. Record the rule in policy.json; not quantified",
   "gbp": null
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 23 Dec: free Airbnb fixes (lift P13/P04/P12; view/balcony; P20 parking in first photo); no Free cancellation pill on ours; P13 twin visibility rotates in search (3064856 missing 5-7 / 21-24 / 28-31 Jan, 3090701 missing 10-13 / 16-19 Jan; why NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 23 Dec: deadline passed (20 Nov); no decision recorded: £1,000 hold / waiver / ID check; record in policy",
   "gbp": null
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 23 Dec: P04 £120, P06 £80, P20 +£40 at 6 search guests, P05 £20/night above 6, Eagle Wharf £15 per extra guest; confirm and record",
   "gbp": null
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 23 Dec: Booking.com Monthly-plan 28-night minimum not enforced on the 14-18 Nov stay; checked under t-bcom-minstay-1811 (NOT CHECKED, WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 23 Dec: visible 12% early booking not in policy: yours, or 0%? P05 22-25 Jan card 0.900 at lead 31; cause of the 4-11 Jan 7-night 0.765 NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Updated 23 Dec: 5.0 from 5 reviews (comp median now 4.70 / 20 after the replacement); next 30 62.1% (18/29) vs 30%; January stays P25-P57; target 8 reviews by 31 Jan; parking first photo; capacity 6 (t-p20-guests-1911); review request after the 19-26 Dec stay",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 23 Dec: add Scott Ellis, EW13, EW19 (and a ref for 3090701) to id_map and the Smoobu export; kpi_pack P12 check says no PriceLabs prices although prices.csv has 60 rows; market_percentiles null and no market.csv at pack time; three _unmatched Marylebone Vrbo ids absent from PriceLabs; Smoobu pagination fault day 27; booked_price moved on 177 of 209 booked nights; P13 rate-leak line leaves out 3090701; Smoobu clock UTC+1 on one record",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 23 Dec: titles for Barking and Camden; P05 Airbnb title change date NOT CHECKED; Eagle Wharf 13 / 19 own titles",
   "gbp": null
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Updated 23 Dec: NEW P11 Booking.com 26 Dec-3 Jan record touched 22 Dec 20:52 (Smoobu) with no field change (third such touch in three days; channel reads it as pre-arrival details only); P12 20-28 Dec cancelled (fee kept NOT CHECKED); carried: P11 9-14 Dec, P06 17-24 Dec, P12 7-15 Dec, 28 Dec-6 Jan, P11 4-8 Dec, P11 25-27 Nov, P11 1-7 Feb breakdown (a-p11-bcom-stack)",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Unchanged 23 Dec: P11 1-7 Feb commission £147.52 = 15.0% of £983.47 (room + cleaning; 17.7% of room alone), cleaning £149 = all 38 P11 Booking.com records; carried P04 21-24 Dec 15.5%, P11 9-14 Dec 18.0%, EW long stays £682.21 / £1,062.50; accept or challenge",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "23 Dec: P20 comp 757342335233586120 returned HTTP 410 twice and was replaced by 1452860543390941869 (2-bed, sleeps 5, 4.57 from 77, 0.28 km; P20 comp median rating 4.70 / 20); P09 49956451 / 52679401 (third day) and P15 1528442618668335413 unpriced (no inventory, not replaced); no other replacement (80 of 80 central pages and 31 of 31 east pages HTTP 200); PriceLabs Competitor Listings not enabled, so RGI cannot be measured",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Updated 23 Dec: Notting Hill Vrbo copy push on, last push 24 Feb 2026 (302 days), cause UNKNOWN; keep or remove (P02 blocked on purpose)",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Updated 23 Dec: Barking 1657 Weekly 18% -> 15% (£244.33 realised, carried); Last-minute 15% on 1657 (now known to apply per night within 28 days: 4-7 / 6-9 Jan cards 0.765, 19-22 Jan 0.811): keep and record or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 23 Dec: St John's Wood 6-9 Nov paid 0.639x PL: send the price breakdown (same request as t-p05-0611feb-0412)",
   "gbp": null
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 23 Dec: long stay 10% from 5 nights live; keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 23 Dec: P06 4.36 (14) vs comp median 4.67 (35.5); q -0.124; review text NOT READ; answer it; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 23 Dec: Shepherd's Bush 12-16 Oct commission 26.3%: re-test on the room + cleaning basis",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 23 Dec: long stay 10% on 5+ nights on both twins: keep and record, or 0%; comp-west fits 0.765 inside 28 days / 0.900 beyond on 15 of 15 P13 / P20 cards (policy 21 Oct says -10% within 14 days): confirm under a-airbnb-rules",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Updated 23 Dec: 3090701 4.42 (12) -> 4.46 (13), one new review (text NOT READ; q -0.116); 3064856 4.21 (14) (q -0.15 cap); comp median 4.75 (16); read and answer; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 11: every Scott Ellis Airbnb card = 0.720 x Smoobu + £165 per stay; £150 cleaning + £15, which fee NOT CHECKED; Booking.com cleaning £150; record it or revert",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "",
   "priority": "medium",
   "title": "Unchanged 23 Dec: connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "No booking or cancellation since 22 Dec on any channel; next 30 handback-aware 78/191 = 40.8% (£21,101.21) from 43.8% by the window roll only",
   "evidence": "reservations.csv 22 -> 23 Dec no new row; live Smoobu and PriceLabs get_pms_reservations agree; 84 - 6 = 78; £22,762.13 - £1,660.92 = £21,101.21"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Last 30 unchanged at 154 n; £34,105.42, ADR £221.46, RevPAR £81.20 (window roll: 22 Nov out 6 n / £1,328.26, 22 Dec in 6 n / £1,660.91)",
   "evidence": "kpi_pack portfolio_last30; reconciliation exact"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "EW13",
   "title": "EW13 22 Dec lapsed unsold; tonight unsold at £184 min 3; 23-28 Dec 6 n £1,365 open before the 29 Dec arrival",
   "evidence": "Smoobu rates 23 Dec; pl_kpis occupancy_next_7 EW13 0.0"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Engine cut about £163 off open nights overnight with no setting change (P11 -£88 incl. tonight, P05 -£62, P20 -£9); about £205 added elsewhere",
   "evidence": "occupancy price table 22 vs 23 Dec; 0 log entries"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P11 P05",
   "title": "Two records touched with no field change: P11 Booking.com 26 Dec-3 Jan (22 Dec 20:52 Smoobu) and P05 Airbnb 12-21 Jan (22 Dec 02:04 Smoobu)",
   "evidence": "Smoobu modified_at; all fields equal to 22 Dec pull"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "Portfolio",
   "title": "Unlogged refresh+push wave 22 Dec 18:38:56-18:52:01Z on 19 listings incl. blocked P01 / P07-P10; person vs automatic UNKNOWN",
   "evidence": "last_refreshed / last_date_pushed 1-2 s apart on each listing; get_user_logs 0 entries at listing, group and account level"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Refresh rule day 36: strict 14/19; nightly ran only for P02 (00:11:55Z) and P12 (00:21:48Z); fails P20 34 h 33 m, P04 34 h 25 m, EW13 31 h 24 m, P11 30 h 42 m, P03 27 h 36 m",
   "evidence": "listings.csv last_date_pushed 23 Dec; t-pl-push-1811"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 pushed by the nightly 23 Dec 00:21:48Z with no save, 20 days after the handback; 51 open nights £10,741",
   "evidence": "listings.csv push time; prices.csv 2699998"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P11",
   "title": "Engine cut P11 Christmas 24-25 Dec by 5% at the 18:49Z refresh (demand factor -8%, OBA -10%) while Camden picked up +4.2 / +2.8 points",
   "evidence": "prices.csv 22 vs 23 Dec; reason output; market Camden 23-24 Dec"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P04",
   "title": "P04 20 Feb 202 -> 172 with no save: OBA -15% entered at lead 59 (uncustomized £213 -> OBA -15% -> DSO -5% -> £172)",
   "evidence": "prices.csv; market reason call 3562176 20 Feb"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P02",
   "title": "P02 Vrbo copy last push 24 Feb 2026 (302 days); P13 Vrbo copy 42 h 19 m",
   "evidence": "listings.csv Vrbo rows"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG customizations read: seasonality off, Booking Recency ON (starts about 25 Dec, inference), min-stay profile 3/4 within 90 n (15 open nights at min 4 incl. 29-30 Dec)",
   "evidence": "get_customizations 3588993 (live, read-only)"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P04 P20",
   "title": "Charli XCX O2 19-20 Feb plus half term: Barking 18-20 Feb 21.5 / 21.5 / 20.8% (+16.7 / +15.3 / +15.7 vs STLY); P04 priced 171-172 after the OBA cut",
   "evidence": "market.csv 23 Dec; event pages"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P05 P11 P13",
   "title": "Half-term compression is night-level: SJW Thu-Fri 23.1 / 22.9% vs 18.8; Camden Wed-Thu 19.0 / 19.7% vs 17.6; SB Mon-Tue 16.2 / 13.7% vs 10.4; P04 / P20 / P05 15-17 Feb fail the test (withdrawn)",
   "evidence": "market §5 fortnight test; new id t-feb-compression-2312"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "EW13 EW19",
   "title": "N1 February 16.5%, -10.4 vs STLY (from -8.4): the weakest cell",
   "evidence": "market.csv N1 Feb"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Missed compression £54.2 over 9 unit-nights (£30.9 over 8 without notional EW13 3 Jan); half term £145.4 over 13",
   "evidence": "market §5"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "SEG",
   "title": "NW8 NYE 69.0% vs 52.6% (+2.6 vs STLY); 1 / 2 Jan +8.5 / +8.6; PriceLabs already prices NYE £171 over its fortnight",
   "evidence": "market.csv NW8"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "EW13",
   "title": "EW13 23-26 Dec P67 / +1% kept (n 3); 24-27 Dec P67 / +12%; 2-night Christmas stays not bookable at min 3; recommend fix-listing, no price cut",
   "evidence": "comp-central EW13 searches 23 Dec"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "EW13",
   "title": "EW13 February P11-P27 kept (P50 / -0% wider) at -3%: revert to 0% supported (+£97 on the file, 8-21 Feb)",
   "evidence": "comp-central 8-11 / 12-16 Feb; recommend(0.67, 0.30)"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG NYE band P17 / -42% (rated n 0-1); late January / February P0 kept (-26% to -34%); 20 of 24 nights under 3-BR P25 £311",
   "evidence": "comp-central SEG; market.csv"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "P05 January at -8% P0 / -4% kept; every 0% stay but 21-24 Jan inside the +9.6% quality line; Valentine 12-16 Feb P0 / -30% kept",
   "evidence": "comp-central P05; quality_premium 4.74 (43) vs 4.50 (17)"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "P11 6-14 Jan P0-P38 (recommend +5%); 7-14 Feb P12-P29 kept; Christmas hold",
   "evidence": "comp-central P11; recommend(0.30, 0.35)"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P06",
   "title": "P06 24-27 Dec P15 / -34% wider (numbers only; reopening unconfirmed)",
   "evidence": "comp-central P06"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "P13 15-18 Jan P0 / -25.9% for a seventh day; 10-13 Jan P38 / -2.7%; 3-7 Jan P75-P88 (hold); twins identical on 7-21 Jan",
   "evidence": "comp-west P13; prices.csv 3064856 vs 3090701"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "P20 3-6 Jan P36 / -17.3%; 16-19 Jan P25 / -20.8%; +5.3% supported",
   "evidence": "comp-west P20 cards"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 comp 757342335233586120 retired (HTTP 410 twice), replaced by 1452860543390941869; P20 comp median rating now 4.70 (20)",
   "evidence": "comp-west fetch log"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P13",
   "title": "P13 3090701 new review: 4.42 (12) -> 4.46 (13); text NOT READ",
   "evidence": "comp-west listing page"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13 P20",
   "title": "17 of 17 P13 / P20 cards fit 0.765 inside 28 days / 0.900 beyond, plus £150 cleaning",
   "evidence": "comp-west card fits"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 still bookable over the booked 27 Dec-4 Jan stay: 2-4 Jan £226/n, 2-5 Jan £200/n, 3-5 Jan £210/n (07:00:00-07:00:10Z); takes 2-night stays (19-21 Jan £201.50/n); day 54",
   "evidence": "comp-east wide searches 23 Dec"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 4-18 Jan P25-P33 (-18.3% to -31.2% vs comp median); 5-9 Feb P20 / -11.9%; 16-20 Feb -22.4% vs band",
   "evidence": "comp-east P04 cards"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P12",
   "title": "P12 Christmas cards lost the visible strikethrough (23-26 Dec card £250 -> £276/n, room +1.7%); still bookable on 14 of 18 stays",
   "evidence": "comp-east P12 cards"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "Portfolio",
   "title": "Hidden Airbnb layers day 55; new: the 15% last-minute applies per night within 28 days (P04 1657 19-22 Jan -£33.35 = 15% x 0.9 x (£122 + £125), card 0.811); ledger unchanged £5,992.86 / £8,591.72",
   "evidence": "channel §1 card breakdowns 23 Dec"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "EW long stays still at 0.68 (EW13 -£750.24 exact, EW19 -£1,183.20 estimate); EW13 3-4 Jan card £131.76, £18.24 under the £150 floor",
   "evidence": "channel §2"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "P13 Monthly 25% on both listings (third day on 3090701): about -£239.70 per 28-night stay vs policy 20%",
   "evidence": "channel §4 3-31 Jan quotes"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG 20% Special offer day 32: 29 Dec-3 Jan card £2,190.96 vs Smoobu £3,043 (-£852.04)",
   "evidence": "channel §3"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P11 P20",
   "title": "rate_leak_next_30 \"improvement\" (P11 -27.9% -> -22.5%, P20 -36.5% -> -30.8%) is PriceLabs lowering booked_price on booked nights, not a real gain",
   "evidence": "channel; kpi_pack rate_leak"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Booking.com live NOT CHECKED (AWS WAF challenge 07:03:55Z; not retried, not bypassed)",
   "evidence": "channel §10"
  }
 ],
 "top5": [
  "EW13 tonight and Christmas (unsold; 23-28 Dec £1,365 open): set 23-26 Dec min 3 -> 2 and 28 Dec min 1 today; keep 23 Dec at -10% (£184); no price cut on 24-27 Dec (comps kept P67; review 24 Dec). P11 30 Jan min 2 / 31 Jan min 1. All asked yesterday and not applied.",
  "Decide the critical items: P12 day 20 (51 open nights £10,741, pushed again by the nightly with no save); close 1455 on 2-3 Jan now (day 54; bookable 2-4 / 2-5 / 3-5 Jan at 07:00Z); confirm or revert the P06 reopening (day 15); read the Airbnb rules behind 0.765 / 0.900 / 0.68 (day 55; the 15% applies per night within 28 days); both P13 Monthly back to 20%.",
  "Scott Ellis NYE (arrival in 6 days, no Airbnb booking for 24 days): revert Reyhan's two cuts (31 Dec +20%, 1-2 Jan 0%: £3,043 -> about £3,159) and turn Booking Recency off on SEG before it starts (about 25 Dec, inference). The 20% offer (-£852.04, day 32) is your separate call; do not stack.",
  "Reyhan's open edits, confirm or revert (no new edit since 21 Dec 12:06:39Z): EW13 February -3% -> 0% (+£97); P05 January to 0% on 4-11 / 22-28 Jan (+£463); P04 February -2% with +5% on 18-20 Feb and min 4 -> 3; P13 10-14 Jan -5%. Ask PriceLabs support and the team what triggered the 22 Dec 18:38Z refresh wave.",
  "Undo the PriceLabs discounts the comps reject: P04 4-18 Jan +5% / 19-31 Jan 0% (+£312 / +£186); SEG 24 Jan-16 Feb +5% (+£637); P20 3-7 and 16-27 Jan to 0% (+£204); P11 6 Jan-14 Feb (+£204); P13 10-20 Jan (twins distinct); P05 Valentine +10% (+£197); the half-term compressed nights only (t-feb-compression-2312)."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed in the evening wave 18:47:05Z (normally 04:30-05:30Z)"
  },
  {
   "ref": "P02",
   "change": "Intentional block; nightly push 23 Dec 00:11:55Z; 46 nights moved by the engine (1 Jan 172 -> 158, now below P25); Vrbo copy last push 24 Feb 2026 (302 days); one Dec 2025 stay aged out of the 365-day window"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 23 Dec 06:35:49Z (27 h 36 m); 31 Dec 374 -> 349, 1 Jan 344 -> 360"
  },
  {
   "ref": "P04",
   "change": "6 Jan 116 -> 146 and 20 Feb 202 -> 172 (OBA at lead 59) with no save; pushed in the wave 18:41:00Z; 1455 day 54 still sells 2-3 Jan and takes 2-night stays (19-21 Jan cut to £201.50); next 30 40.0% (roll); 1-21 Feb min 4 (21 nights)"
  },
  {
   "ref": "P05",
   "change": "29 Dec blocker 2,198 -> 2,181; -£62 on open nights; PriceLabs recommended base now 546; record 12-21 Jan touched 22 Dec 02:04 (Smoobu, no field change); next 30 66.7% (roll)"
  },
  {
   "ref": "P06",
   "change": "Pushed in the wave 18:45:10Z; 24-26 Dec £1,095 (-£1); block from 4 Jan (day 15)"
  },
  {
   "ref": "P07",
   "change": "Intentional block; pushed in the wave 18:46:57Z; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed in the wave 18:47:58Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; pushed in the wave 18:47:30Z; two comps unpriced (third day)"
  },
  {
   "ref": "P10",
   "change": "Handed back; pushed in the wave 18:47:03Z"
  },
  {
   "ref": "P11",
   "change": "Christmas 24-25 Dec -5% and 21 Jan -11% by the engine at the 18:49Z refresh (no save); Booking.com 26 Dec-3 Jan record touched 22 Dec 20:52 (Smoobu, no field change); next 30 26.7%, next 60 23.3%; pace -43.3% (mostly STLY side); rate-leak line improved only because `booked_price` fell"
  },
  {
   "ref": "P12",
   "change": "Day 20; pushed by the nightly 00:21:48Z with no save; 51 open nights £10,741; engine +£59 (7 Jan 191 -> 210); Christmas cards lost the visible strikethrough (23-26 Dec card +10.4%)"
  },
  {
   "ref": "P13",
   "change": "Engine +£1-3; twins identical on 7-21 Jan; 3090701 new review: 4.46 (13); Monthly still 25% on both; P13 Vrbo copy 42 h 19 m interval; next 30 36.7%"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 at £565; 22 Dec lapsed; 0 / 0 / 0% booked"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); comp 1528442618668335413 unpriced on 7 of 7 stays"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £162-£226"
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
   "change": "Comp 757342335233586120 retired (HTTP 410) and replaced by 1452860543390941869; engine 4 Jan +18, 21 Jan +21, 20 Feb -31; 26 Dec still Blocked; capacity 6 day 35; next 30 62.1% (18/29)"
  },
  {
   "ref": "Scott Ellis",
   "change": "NYE £3,040 -> £3,043 (engine; the slide stopped); customizations read: seasonality off, Booking Recency ON, min-stay profile 3/4 within 90 n; offer day 32; no Airbnb booking for 24 days; next 30 83.3%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "22 Dec lapsed unsold; tonight unsold at £184 min 3; no min-stay change; February -3% still live; next 30 76.7%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "22 Dec already booked (stay made 6 Dec); 30 Dec 325 -> 326; next 30 96.7%"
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
   "base": "200 (your 220) / 200",
   "recommendation": "Confirm 200 and record, or revert to 220. The levers are the DSOs and the OBA (rows 9, 19)",
   "reason": "next 30 40.0% vs 21%; +16.3% vs 2-BR P50 £172; open average £125.33, -27.1% vs P50; January P20-P43 vs comps; `recommend` +10% / +5%"
  },
  {
   "ref": "P05",
   "base": "580 / 546 (new)",
   "recommendation": "Hold 580 and record it. The rec 546 cut is not supported: the comps sit P0 / -4% at -8% and every 0% stay but one is inside the +9.6% line. The lever is Reyhan's -8% (row 8)",
   "reason": "next 30 66.7% vs 40%; q +0.096; +1.9% vs 4-BR P50 £569; no stay made at 580 yet"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only)",
   "reason": "reopening unconfirmed; q -0.124; -15.4% vs P50 £422"
  },
  {
   "ref": "P09",
   "base": "176 / 176",
   "recommendation": "Off the agenda",
   "reason": "handed back"
  },
  {
   "ref": "P11",
   "base": "286 / 277",
   "recommendation": "Hold 286; the rec 277 cut is not supported",
   "reason": "26.7% vs 35% (next 60 23.3% vs 27%); -1.0% vs P50 £289; open average £162.38, -44.0% vs P50; 6-14 Jan P0-P38 kept, `recommend` +5%"
  },
  {
   "ref": "P12",
   "base": "299 / 290",
   "recommendation": "Hold; handback decision first",
   "reason": "+45.9% vs 2-BR P50 £205; continuing 30.0% vs 34%"
  },
  {
   "ref": "P13",
   "base": "270 / 250 (3064856), 254 (3090701)",
   "recommendation": "Keep 270 and record it (thirteenth day). 250 not supported",
   "reason": "36.7% vs 32%; +25.0% vs P50 £216; open average £167.11, -23.0% vs P50; January P0-P88"
  },
  {
   "ref": "P14",
   "base": "565 / 524",
   "recommendation": "Numbers only",
   "reason": "0% vs 29%; 60 of 60 at £565"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 331",
   "recommendation": "Conflict: confirm 350 or record 330. The January lever is the DSOs (row 14)",
   "reason": "62.1% vs 30%; +32.0% vs P50 £250; open average £233.55, -6.2% vs P50; January P25-P57"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+16.0% vs 3-BR P50 £388; next 30 83.3% vs 36%; late January cards P0 kept (0.720 layer)"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 292",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs 1-BR P50 £173; next 30 76.7%; 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / 308",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs P50 £173; next 30 96.7%"
  }
 ]
}
```
