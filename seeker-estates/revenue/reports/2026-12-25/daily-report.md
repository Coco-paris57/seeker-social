# Seeker Estates - Daily revenue report, 2026-12-25 (Friday, Christmas Day)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-25/kpi_pack.json` and `kpi_summary.md`. Headline last 30: 151 n / £33,890.20 / 36.0% / ADR £224.44 / RevPAR £80.69.
  - **9 check lines failing (9 yesterday):** paid-vs-price on P06 (-19%), P13 (-40%) and P20 (-19%); **new: P06 "43% of open nights at the £200 minimum"**; "not in PriceLabs" on P15-P19. P04 paid-vs-price moved from failing (-20%) to a warning (-12%). Warnings: P06 booked vs market (28% vs 38%), P11 booked vs market (28% vs 34%), **P20 "3% of next 30 nights blocked (reason unknown)"** = the 26 Dec block (a-reyhan-0912).
  - These paid-vs-price lines use today's `booked_price`, which PriceLabs moved on 45 of 51 window nights overnight (channel §9). They are not new leaks or gains.
- All seven sections in `reports/2026-12-25/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-24/daily-report.md` (yesterday), the dashboard action list (25 Dec, before this step: **64 open**), the full id list (**196 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18-25 Dec are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 24 -> 25 Dec: **+2 rows (723)**, both Airbnb, both made 24 Dec: P04 15-18 Jan and P05 29 Apr-8 May (occupancy). No cancellation.
  - `prices.csv` 24 vs 25 Dec on the 26 Dec-22 Feb overlap (pricelabs, market, comp sections). **`prices.csv` today starts 26 Dec**: tonight (25 Dec) comes from the Smoobu live pull (occupancy, channel) or PriceLabs `get_listing_prices` (pricelabs). These are marked.
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (comp-west 1,970 + comp-central 3,135 + comp-east 1,306 = 6,411 rows) and `channel_checks.csv` (57 Airbnb rows). So the pack still lists all three as missing, and ARI, RGI and price percentiles are null.
- **Two corrections to the shared brief, taken from the sections:** `total_gbp` is **room only** (Smoobu `basePrice`; cleaning is on top), so the P04 room is £286.87, not about £145 (occupancy, channel). And the 24 Dec morning wave did **not** run while our agents were calling PriceLabs: our last 24 Dec call was 07:03:26.9Z and the wave began 07:16:27Z (pricelabs).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4 / 6" and "adults" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02 / P03 / P07 are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date. Its Smoobu block still starts **31 Jan 2027** (modified 23 Dec 16:33:57 Smoobu, unchanged). **PriceLabs now prices 4-30 Jan** and 12 of those 27 nights sit at the £200 floor (section 7). The reopening stays with you as "confirm or revert" (day 17). No P06 price is proposed.
  - P14 gets numbers only (special setup).
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). Today they are identical on 10-21 Jan and £27-£29 apart on 3-8 Jan (comp-west, pricelabs H6). Row 17 keeps them distinct on every changed night.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).** No min 1 or 2 is proposed on any P04 night, including the new unsellable 13-14 Jan. **The unsynced copy 1455 still accepts 2-night stays** (channel, comp-east), on a listing PriceLabs cannot reach (row 1).
- **`darts_override_24oct`: not re-raised.** Only its recorded scope is asked (row 25).
- **Not raised again:** the Booking.com +15% markup and derived plans (only whether +15% is live); the Visibility Booster; the 15% weekly / 20% monthly stay discounts (only the gaps beyond them: P04 / P05 bookings, EW long stays at 0.68, P13 Monthly 25%); Booking.com promotion stacking (size only); P20 max 4 guests (the capacity-6 display stays "confirm or revert").
- **Handbacks.** P01, P08, P09 and P10 are out. **P12 is out after 13 Dec per policy and is shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **Reyhan saved 12 listing-level date overrides on 24 Dec, 14:57:30-15:01:59Z** (pricelabs; 0 group / account entries; no base, min or max change). **All 12 are deeper cuts.**
  - Each goes to you as **"confirm or revert"** under **a-reyhan-2312** (updated, no duplicate id): P12 (handback), P06 (block), SEG New Year, EW13 Christmas, P11 January (section 2). Where the market supports the cut (EW13 24-26 Dec soft nights, P12 / P06 soft nights) that is stated beside it.
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night.
- Live price = PriceLabs `pricelabs_price` in `prices.csv` 25 Dec. It equals Smoobu on every mapped open night checked: 0 mismatches over £2, now including the newly priced P06 4-30 Jan (pricelabs M1).
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Per-night results are in the rows. Scratch script: `/tmp/claude-0/s/091863761857/scratchpad/strategy25/size.py`.
- Bounds: `listings.csv` 25 Dec. Base, min, max and sync are unchanged on all 23 listings (pricelabs; the only change in the file is P20's recommended base 331 -> 335).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **One record suggests Smoobu displays UTC+1** (P11 block, 20 Dec: PriceLabs `cancelled_on` 11:18:11Z vs Smoobu 12:18:10).
- **Where it matters today: the two new bookings were created 24 Dec 11:42 and 14:13 (Smoobu).** Read as UTC or as UTC+1 (10:42Z / 13:13Z), both came after their listing's morning push (P04 07:17:51Z, P05 07:24:09Z) and neither listing was pushed again. So today's Smoobu rates are the rates the guests booked at, and PriceLabs (P04 last refreshed 07:17:50Z) has simply not refreshed since the P04 sale (inference; pricelabs H4, channel §1).
- London is on GMT in December, so "23:00 London" = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-25 Dec are in the container; nothing older.
   - Smoobu: **one availability change: P04 15-17 Jan (the sale).** The P06 4-30 Jan opening still stands (block from 31 Jan). Min-stay changes: P12 22 Feb 4 -> 3 and P14 22 Feb 4 -> 3 (new window-edge nights). Three records were touched with no visible field change: P20 8-16 Jan (24 Dec 10:20:28 Smoobu), P04 24-27 Dec (12:54:15), P06 27 Dec-4 Jan (17:50:20); what changed is NOT CHECKED (occupancy).
   - P20 26 Dec is still Blocked in Smoobu and PriceLabs (£576, +100% min 1 DSO behind it): **it is tomorrow** (row 18).
2. **Pickup: +2 bookings / +12 n / +£4,105.99 room, the first since 21 Dec, no cancellation** (reservations.csv, live Smoobu and PriceLabs `get_pms_reservations` agree): P04 Airbnb 15-18 Jan (3 n, **£286.87 room = £95.62 / n**, cleaning £142 on top) and P05 Airbnb 29 Apr-8 May (9 n, **£3,819.12 = £424.35 / n**, cleaning £195 on top). Scott Ellis / EW13 / EW19 record counts are unchanged (4 / 4 / 3), so there was no unmapped sale.
3. **PriceLabs activity log since 24 Dec 07:00Z: 12 listing-level entries, all Reyhan's login, all date-specific overrides, from one IP address. 0 group-level and 0 account-level entries; 0 entries on 25 Dec** (pricelabs, market, comp-central, comp-east, comp-west agree).
   - **PriceLabs login question for Corentin: see the run summary (not recorded in the repo).** Reads leave no log entry; this run made no write.
4. **Three push waves since yesterday's pull (pricelabs):**
   - **(a) 24 Dec 07:16:27-07:26:32Z (+ P20 08:10:52Z): automatic, no save at any level.** Each listing came 23h16m17s-23h16m59s after its 23 Dec morning push, **in the same order** (EW19, P04, P13 x2, P05, P14, P07, P10, P01, P09, P08), each 1 s after a refresh. A queued or scheduled job (inference). The cadence is not 24 h (22 Dec 18:38Z -> 23 Dec 08:00Z was 13h21m, then 23h16m).
   - **(b) 24 Dec 14:58:03-15:05:51Z: a person.** Each push came 17-27 s after Reyhan's last save on that listing (Vrbo copies 3m45s / 7m35s).
   - **(c) Nightly:** P02 25 Dec 00:11:55Z (23h58m44s), P03 Channex 05:53:48Z (23h57m27s).
5. **Process.**
   - Every PriceLabs call today was read-only (no write, sync, refresh or nudge tool). One breach of the one-call-per-message rule is recorded in Data gaps (item 18).
   - **Booking.com live: AWS WAF challenge at 07:04:19Z (channel)**; not retried, not bypassed. Vrbo was refused by the proxy (403). Agoda was not tried. Direct has no URL.
   - `get_listing_neighborhood_market` (bedroom-matched daily bands) was used by every agent, **so daily market figures are like-for-like with 24 Dec from today** (market). No comp was replaced (central 80/80, east 31/31, west 26/26 pages HTTP 200).
6. **Smoobu pagination fault, day 29.** The full pull missed 3 ids; month pulls recovered them; every affected record is outside every window (occupancy).

## 1. Overnight: two Airbnb bookings (both below policy); Reyhan cut five listings again; PriceLabs now prices P06 January

| Change | Detail | View |
|---|---|---|
| Bookings | **P04 15-18 Jan (lead 22, £286.87 room = 0.765 x £375) and P05 29 Apr-8 May (lead 126, £3,819.12 = 0.7225 x £5,286)**; both Airbnb, made 24 Dec; no cancellation | section 9, row 4 |
| PriceLabs log | **12 DSO saves by Reyhan, 24 Dec 14:57:30-15:01:59Z**, all deeper cuts: P12, P11, P06, SEG, EW13; one IP address | section 2 |
| Push waves | **07:16-07:26Z no save (job, ~23h16m cadence); 14:58-15:05Z = Reyhan's saves; nightly P02 / P03** | section 4 |
| **P06 in PriceLabs** | **4-30 Jan now priced: 27 n £7,738 -> £5,642 (-£2,096), 12 nights at the £200 min; Smoobu = PriceLabs; live on Airbnb (4-7 Jan £482.71 = 0.765 x £631)** | section 7 |
| **1455** | **on sale over booked 2-3 Jan (day 56) and over the new booked 15-17 Jan** (channel and comp-east agree) | section 9, row 1 |
| Engine, no setting change | **SEG -£275 on 33 nights** (24 Jan-21 Feb -£4 to -£12 a night); P13 3064856 -£101 / 3090701 -£45 (twins £27-£29 apart on 3-8 Jan); P12 -£89; P06 26 Dec -£80 (OBA); P05 29 Dec blocker £2,116 -> £2,154; P04 +£31 (8 Jan 116 -> 138) | section 5 |
| Airbnb | P13 Monthly still 25% on both (fifth day on 3090701); SEG offer still on (card 0.720) on top of deeper SEG cuts; P05 long-lead booking shows a second 15% layer (new) | sections 6, 9, 10 |

- **Lapsed unsold, 24 Dec (handback-aware): P06 £310 -> £226, P11 £205 -> £156, P14 £565.** Continuing adds P12 £233 -> £210. **Unmapped: EW13 24 Dec did not sell** (£200 -> £202, min 3). Stored price "before -> after" is the 24 Dec pull vs the after-the-fact read (occupancy).
- **Tonight (25 Dec): nothing sold where open** (occupancy, channel, pricelabs, comp-central agree): **P06 £233 (min 2), P11 £169 (min 2, one night before the 26 Dec check-in: unsellable), P14 £565 (min 4), EW13 £205 (min 3)**; continuing adds **P12 £212 (min 3)**. SEG, P05, EW19, P04, P13 and P20 are booked tonight. **EW13 did not sell on 24 or 25 Dec.**
- **`listing_data` occupancy moves are window rolls except P06 and the P04 sale** (occupancy, pricelabs M8, comp-central agree):
  - window roll: P12 next_7 29% -> 43%, P11 57% -> 71%, SEG 86% -> 71%, **EW13 14% -> 29% (29-30 Dec booked = 2/7, not a 24 / 25 Dec sale)**, EW19 100% -> 86%; next_30 P04 40% -> 37%, P13 37% -> 33%, P05 67% -> 63%, P20 63% -> 60%, EW13 77% -> 80%;
  - **calendar change:** P06 next_30 90% -> 27%, next_60 95% -> 50% (4-30 Jan opened in PriceLabs);
  - **sale not counted:** P04's 37% excludes the 15-17 Jan sale (PriceLabs has not ingested it; with it 47%, inference).
- **Orphans:** 0 orphan nights between bookings in the next 60, mapped or unmapped, either P12 view. **Unsellable arrivals** (run shorter than its min): P11 25 Dec, 30-31 Jan; EW13 28 Dec; SEG 2 Jan; P20 7 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; **new: P04 13 and 14 Jan** (min 3 before the 15 Jan arrival; policy 3-night rule, so no change proposed); numbers only: P12 27 Dec, P06 26 Dec and 29-30 Jan (row 20).

## 2. Reyhan's 24 Dec saves: all deeper cuts; the call on each. Yesterday's Top 5: none applied

**Source:** pricelabs (activity log, C1, C2, H1-H3); channel; market §2; comp-central, comp-east (their log pulls agree). All under **a-reyhan-2312** (updated).

| Time (24 Dec, Z) | Listing | Saved (was) | Price effect | Evidence | **Call** |
|---|---|---|---|---|---|
| 14:57:30 | **P12** 2699998 + Vrbo copy | 24-25 Dec **-20%** min 3 (-12%) | **25 Dec £232 -> £212, open, unsold** | `handbacks.P12` last night 13 Dec; Mile End 25 Dec 50.0% (-10.4 vs STLY) | **Conflicts with a standing decision: confirm or revert with the P12 decision (row 2)** |
| 14:57:41 | **P12** + Vrbo copy | **NEW 2-9 Jan -10%** (none; a-p12-hold asked 0%) | open 6-9 Jan **£807 -> £779** (211 / 210 / 196 / 190 -> 196 / 198 / 204 / 181) | comp-east: 6-9 Jan P0 / -20.1% vs comps, range +6% to +25%; market: Mile End 5-9 Jan -2.5 to -12.9 vs STLY | **Confirm or revert with row 2; if P12 continues, revert to 0% (row 23)** |
| 14:58:04 | **P11** 3064196 + Vrbo copy | 24-25 Dec -2% min 2 | 25 Dec £215 -> **£169**, a one-night run before the 26 Dec check-in | occupancy: unsellable at any price | **Moot after tonight; the fix was min 1 (t-gapfill-2012)** |
| 14:58:16 | **P11** + Vrbo copy | 3-7 Jan **-8%** min 2 (-5%, inference) | **£768 -> £747 (-£21)** while the uncustomized price rose £1-£5 a night | comp-central: `recommend` fix-listing on every 3-24 Jan stay; market: Camden 4-7 Jan -3.8 to -12.5 vs STLY | **Confirm or revert; recommended: revert to -5% (conflict 5, row 15)** |
| 14:58:54 | **P06** 3288517 | 24-25 Dec **-18%** min 2 (-10%) | 25 Dec £320 -> **£233, open, unsold** | policy intentional block; Marylebone 25 Dec 66.7% (-9.7 vs STLY) | **Numbers only; confirm or revert with row 3** |
| 15:00:19 / 15:00:26 | **SEG** 3588993 | 29 Dec **-8%** min 4; 30 Dec **-8%** min 3 (both -5%) | **NYE run £2,821 -> £2,738** (608 / 599 / 579 / 525 / 510 -> 580 / 527 / 592 / 526 / 513; 31 Dec +£13 engine) | market: NW8 29 Dec 76.5% (+0.4 vs STLY), 30 Dec 72.5% (-4.0); comp-central: `recommend(0.71, 0.65)` hold, "neither reading says lower" | **29 Dec: revert to -5%. 30 Dec: recognised (with the market). One NYE figure in row 6 (conflict 1)** |
| 15:01:59 | **EW13** 3593000 | 24-26 Dec **-12%** min 3 (-8% min 3; **fourth save at min 3**) | tonight £205 open, unsold; 26 Dec 211 -> 215 (engine rose under it) | market: N1 25-26 Dec 52.6% / 54.2% (-16.8 / -24.1 vs STLY): "with the market"; comp-central: fix-listing, "not asked for, but hold" | **-12% recognised on the soft nights (hold, no further cut). Min 3: confirm intent; the evidence says 26 Dec min 2 with 28 Dec min 1 (conflict 3, row 5)** |

- **Login (for you; no names or addresses needed):** today's 12 saves came from **one IP address on one login**. Does anyone else use Reyhan's PriceLabs login? A separate login question is in the run summary (not recorded in the repo) (row 8).

**Yesterday's Top 5: applied or not** (pricelabs H5; occupancy; channel)

| Yesterday's item | Status 25 Dec | Evidence | Day count |
|---|---|---|---|
| 1a. EW13 24-26 Dec min 3 -> 2 | **Not applied; cut to -12% and min 3 re-saved (fourth time)** | DSO `updated_at` 15:01:59Z; channel: 25-26 / 25-27 / 26-28 Dec not offered | fourth day asked |
| 1b. EW13 28 Dec min 1 | **Not applied** | still -2% min 2 on a one-night run (£296) | fourth day |
| 1c. P11 30 Jan min 2 / 31 Jan min 1 | **Not applied** | min 3 / 3 (£213 / £175) | fourth day |
| 2a. P12 handback decision | **Undecided, day 22; cut again by hand** | section 3 | day 22 |
| 2b. P06 reopening | **Not decided; PriceLabs now prices 4-30 Jan** (calendar part fixed) | section 7 | day 17 |
| 2c. 1455: close 2-3 Jan | **Not done, day 56; now also over 15-17 Jan** | section 9 | day 56 |
| 2d. Hidden Airbnb layers | **Not changed, day 57; two new bookings at 0.765 / 0.7225** | channel §1 | day 57 |
| 2e. Both P13 Monthly 25% -> 20% | **Not done** (fifth day on 3090701) | channel §4: -£236.00 / -£241.90 | fifth day |
| 3a. SEG NYE 31 Dec +5% / 1 Jan -3% (about £2,879) | **Not applied; 29-30 Dec cut further: £2,738** | pricelabs H1 | - |
| 3b. SEG Booking Recency off | **Not applied** (`booking_factor_on` true; still no recency line in the NYE `reason`) | pricelabs H1; comp-central | - |
| 3c. SEG offer (separate) | **Still on, day 34** (card 0.720, £1,971.36 for 29 Dec-3 Jan) | channel §3 | day 34 |
| 4. a-reyhan-2312 (P12, SEG, P20 to 0%, P06) | **None reverted; P12, SEG, P06 and EW13 made deeper**; P20 3-7 Jan still £1,056 | pricelabs H5 | - |
| 4. Push-wave trigger | **Not answered; a third unlogged wave ran at 07:16Z** | section 4 | - |
| 5. a-discount-cut | **No cut removed; new or deeper cuts on P11, P12, P06, SEG, EW13** | pricelabs H5 | - |
| 5. a-reyhan-2112 EW13 February 0% | **Not applied** (8 Feb £213) | pricelabs H5 | fourth day |
| 5. a-reyhan-2012 (P05 January, P04 February, P13 10-14 Jan) | **Not reverted** (P05 4 Jan £401; P04 1-22 Feb min 4; P13 10 Jan £153 both) | pricelabs H5 | fifth day |
| 5. t-feb-compression-2312 | **Not applied** (no February log) | pricelabs H5 | third day |

## 3. P12 Mile End: post-handback day 22, cut again by hand (CRITICAL)

**Source:** pricelabs C1; occupancy (P12); comp-east Priority 2; channel §8; market §2.

- **Policy:** last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu still has no such block. Day 22, undecided. Owner agreement NOT CHECKED.
- **24 Dec: someone priced the flat again.** Reyhan saved **24-25 Dec -12% -> -20% min 3 (14:57:30Z)** and a **new 2-9 Jan -10% (14:57:41Z)**, both copied to the Vrbo copy `_386e…`. The 14:58:03Z P12 push followed 22 s later.
- **Open inventory (pricelabs): 51 nights 26 Dec-23 Feb, £10,481** (26-27 Dec £557; 6 Jan-23 Feb £9,924), plus tonight £212. Smoobu = PriceLabs on every night.
  - Tonight: **£212, min 3, open, unsold**; the -20% did not sell it. 27 Dec £281 min 2 is a one-night run before the 28 Dec check-in.
- **On sale:** Airbnb 1414703602412646285 is bookable on **13 of 20 stays** (comp-east). Card vs room for tonight: about **£252 on the card vs £212 room** (25-28 Dec minus 26-28 Dec; inference, NOT VERIFIED; same pattern as 24 Dec).
  - Booking.com and Vrbo: NOT CHECKED.

| View | Next 30 (25 Dec-23 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (unchanged) | 9/60 = 15.0% | -9 n / -£1,571.71 / **-45.9%** (STLY side moved) | 25-27 Dec 3 n £769 (min 3/2/2); 6-23 Jan 18 n £3,433 |

- **Decision (row 2, critical, day 22):**
  - **(A) Handed back:** revert Reyhan's five P12 saves (23-25 Dec -20%, 26-27 Dec -3%, 2-9 Jan -10%; moot once closed) and close P12 everywhere except the booked 28 Dec-5 Jan: Smoobu "Blocked channel" on 2699998; Airbnb calendar; Booking.com calendar; PriceLabs 2699998 and `_386e…` > Sync off.
  - **(B) Continuing:** update `policy.json handbacks.P12` (that confirms or replaces Reyhan's saves), then row 23.
- **If continuing (comp-east; conflict 8):** **6-9 Jan -10% -> 0%** (196 / 198 / 204 / 181 -> 218 / 220 / 227 / 201; **£779 -> £866, +£87**; P0 / -20.1% vs comps, range +6% to +25%); **10-14 Jan -5% -> 0%** (184 / 182 / 184 / 186 / 186 -> 194 / 192 / 194 / 196 / 196; **+£50**); 26-28 Dec and from 15 Jan hold (inside the range). The 24-25 Dec min-stay step is moot (tonight is the last of it).
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 38): 19/19 under 24 h at 07:00Z; a third unlogged morning wave; our reads did not trigger it

**Source:** pricelabs (waves, read-coincidence test, refresh rule).

| Wave | Listings | Push (Z) | Since previous push | Trigger |
|---|---|---|---|---|
| **(a)** | EW19, P04, P13 x2, P05, P14, P07, P10, P01, P09, P08 (+ P13 Vrbo); then P20 | 24 Dec 07:16:27-07:26:32; P20 08:10:52 | **23h16m17s-23h16m59s, same order as 23 Dec** (P13 Vrbo 23h12m49s; P20 11h07m47s after its save push) | **no save at any level; each push 1 s after a refresh (job, inference)** |
| **(b)** | P12, P11, P06, SEG, P12 Vrbo, EW13, P11 Vrbo | 24 Dec 14:58:03-15:05:51 | - | **Reyhan's saves, 17-27 s before each push** (Vrbo copies 3m45s / 7m35s) |
| **(c)** | P02; P03 Channex | 25 Dec 00:11:55; 05:53:48 | 23h58m44s; 23h57m27s | nightly |
| P02 Vrbo `_ca1c…` | - | 24 Feb 2026 07:31:33 | **303 days 23 h** | push on, not pushing (t-p02-vrbo) |

- **Rule today:** at 07:00Z **all 19 non-Vrbo listings were pushed within 24 h** (oldest EW19 23h43m33s). **Interval test: 18 of 19 pass** (23 Dec 15/19). **P11 fails at 30h47m29s** (23 Dec 08:11:04Z -> 24 Dec 14:58:33Z), an upper bound because `last_date_pushed` keeps only the latest push. **"Pushed by 07:00Z" fails for the 12 wave-(a) listings**, which breach 24 h at 07:16:27Z (EW19) to 08:10:52Z (P20) today unless the job repeats.
- **Read-coincidence test (evidence, not a conclusion; pricelabs):**
  - **Against our reads triggering pushes:** our last 24 Dec PriceLabs call was **07:03:26.9Z**; the wave began **07:16:27Z** (13m00s later), with no call from our session between 07:03:27Z on 24 Dec and 06:53:50Z on 25 Dec. On 23 Dec the gap was 56m26s. **Vrbo copies we never read were pushed in both waves.** No read could have triggered the 22 Dec 18:38Z evening wave (our calls run only 06:xx-07:xx Z). Push times follow each listing's previous push (23h16m +/- 21 s), and our 24 Dec read order (P05 first, EW19 last) is the reverse of the wave order (EW19 first).
  - **Today:** about 70 reads from 06:53:50Z to 07:04:17Z; the final `get_listing_data` at 07:04:17Z showed **no `last_date_pushed` after 06:56Z** on any of 23 listings.
  - **Limit:** the test ended before 07:16Z, so whether today's job ran is UNSEEN. Reads leave no log entry.
- **Sync is clean:** 0 open nights with a gap over £2 on P12 (51), P11 (46), P13 3064856 (52), P05 (34), P14 (60), **P06 (28, including the newly priced 4-30 Jan)**, P20 (37), P04 (51) (pricelabs M1). Unverifiable: 3090701, SEG, EW13, EW19 (no Smoobu column), P03 (Channex).
- **What to ask (row 8):**
  - **PriceLabs support:** "What schedules the job that pushed EW19 at 07:16:27Z on 24 Dec and then P04, P13, P05, P14, P07, P10, P01, P09, P08 in the same order as 23 Dec 08:00:07Z, 23h16m later, each 1 s after a refresh with no log entry? Is it a queued re-run, a schedule, or account-level? Are Sync Now / Refresh All logged anywhere we can read?"
  - **You:** a PriceLabs login question is in the run summary (not recorded in the repo).
  - **Check tomorrow** whether the wave-(a) listings were pushed again after 07:16Z today.
  - State the rule: (a) fixed nightly time, or (b) every listing pushed within 24 h.

## 5. Engine moves overnight (not edits): what to check

**Source:** pricelabs H6 (engine only: open nights on both days, 26 Dec-22 Feb, excluding the dates saved on 24 Dec); occupancy (Smoobu list diff on all open nights, incl. saved dates); market §2 (lead-time steps); comp-west (P13 `reason`).

| Listing | Engine-only move (pricelabs) | All moves on open nights (occupancy) | Notable nights | Check |
|---|---|---|---|---|
| **SEG** | **-£275 on 33 nights** | -£375 on 35 nights (incl. the saved 29-30 Dec, -£100) | 24 Jan-21 Feb -£4 to -£12 a night under the unchanged -4% DSO (7 Feb 307 -> 296); 22 Feb 329 -> 272; 31 Dec +£13 | `reason` on 7 Feb (row 19); row 10 is sized on today's lower prices |
| **P06** | 26 Dec -£80 (OBA) | **-£2,263 on 29 nights** (4-30 Jan first priced, -£2,096) | 26 Dec 384 -> 304 (one-night run, unsellable) | section 7 |
| **P13** | 3064856 **-£101**; 3090701 -£45 | same | 3064856 3-7 Jan -£10-11 each (OBA -20% vs -6% on 3090701; comp-west `reason`); **3090701 8 Jan 167 -> 196**; twins **£27-£29 apart on 3-8 Jan** | record (row 25) |
| P12 | -£89 on 46 nights | -£137 on 51 (incl. saved 6-9 Jan) | 23 Jan 215 -> 202 | numbers / conditional |
| P11 | -£20 | -£87 (incl. 25 Dec 215 -> 169 and the 3-7 Jan save) | 23 Jan 211 -> 188 | - |
| P20 | -£13 | -£13 | 8 Jan 220 -> 209; **23 Jan 223 -> 249** | row 12 sized on today's prices |
| P04 | +£31 | +£26 | **8 Jan 116 -> 138**; 22 Feb 168 -> 144 | row 9 sized on today's prices |
| P05 | +£9 | +£9 | **29 Dec blocker £2,116 -> £2,154**; 8 Jan 403 -> 382; 23 Jan 365 -> 407 | row 18 |
| EW13 / EW19 | +£30 / +£49 | +£35 / +£49 | **EW13 27 / 28 Dec 227 / 279 -> 242 / 296 with no save** (£20 / £47 over the 1-BR P75); EW19 30 Dec 316 -> 327 | Eagle Wharf section |

- **The pattern (pricelabs, market; inference):** the same lead-time steps as yesterday, moved on one day: **lead-14 step now 8 Jan, lead-29 step now 23 Jan, the far edge 22 Feb.** Lead-time logic, not a setting change.
- **Unlogged cuts on open nights today: about £623** (SEG -£275, P13 -£146, P12 -£89, P06 26 Dec -£80, P11 -£20, P20 -£13, against +£119 of rises on P04, P05, EW13, EW19), against about £275 yesterday. SEG's February slide is the largest, on unmapped inventory with Booking Recency still on.
- **P13 twin split is the OBA (comp-west reason pulls, 3 Jan):** both twins share base 270, seasonality -18%, demand +2% and the -8% DSO; **OBA is -20% on 3064856 and -6% on 3090701** (3 Jan £167 vs £195). That the cause is the Christmas stay sitting as Booked on 3090701 and Blocked on 3064856 is an inference. No price move (3064856 3-6 Jan P25 / -4.9%, still 11.9% over its quality line); record it (row 25).

## 6. Scott Ellis Gardens (3588993, unmapped): New Year cut again while the offer stays on; arrival in 4 days

**Source:** occupancy; pricelabs H1; channel §3; comp-central SEG (incl. `reason`, refresh 24 Dec 15:00:52Z); market §2, §4.

- **No Scott Ellis Airbnb booking for 26 days** (last created 29 Nov). Next 30: **25/30 = 83.3%, £5,305.83** (window roll). Next 60: 25/60 = 41.7%.
- **NYE run (open 29 Dec-2 Jan, min 4 / 3 / 3 / 2 / 2): 580 / 527 / 592 / 526 / 513 = £2,738** (24 Dec £2,821; 24 Dec morning £3,043).
- **`reason` (comp-central):** 29 Dec demand +28% / OBA +9% / DSO -8% -> 580; 30 Dec +34% / +9% / -8% -> 527; 31 Dec +57% / +9% / none -> 592; 1 Jan +53% / +9% / -8% -> 526; 2 Jan +51% / +9% / -8% -> 513. **Engine without DSOs 630 / 572 / 592 / 572 / 557 = £2,923. Still no Booking Recency line on any NYE night.**

| Stay (lead) | Smoobu 25 Dec (24 Dec) | Airbnb card room (channel, 0.720) | comp-central position | Market (NW8 3-BR, bedroom-matched) |
|---|---|---|---|---|
| **29 Dec-3 Jan (4)** | **£2,738 (£2,821)** | **£1,971.36 (-£766.64)** | P17 / -33% vs 3-bed band (n 6); kept n 0 | rooms **between P50 and P75 on 5 of 5 nights** (P75 631 / 632 / 607 / 559 / 516) |
| 29 Dec-2 Jan (4) | £2,225 (£2,311) | £1,602.00 | P25 / -48% band (n 4) | 29 Dec 76.5% (+0.4 vs STLY), 30 Dec 72.5% (-4.0) |
| 31 Dec-3 Jan (6) | £1,631 (£1,614) | £1,174.32 | P17 / -48% band; P0 / -30% rated wider (n 1) | **31 Dec 73.2% vs F 54.4 (+4.7 vs STLY, +1.7 pickup today): compressed; SEG 592 vs F 486.5** |
| 1-3 Jan (7) | £1,039 (£1,035) | £748.08 | P33 / -54% (n 3) | **1 / 2 Jan 66.1% / 52.0% (+5.3 / +4.1 vs STLY)** |

**SEG NYE, one call (conflict 1): 29 Dec -8% -> -5%, 31 Dec 0% -> +2%, 1 Jan -8% -> -3%; hold 30 Dec and 2 Jan at -8%.**
- Per night: **580 -> 599** / 527 / **592 -> 604** / **526 -> 555** / 513. **£2,738 -> about £2,798 (+£60, estimate)**, inside the 3-BR P75 (631 / 632 / 607 / 559 / 516) on all five nights.
- **Why this figure:** it takes each night where the evidence agrees. 1 Jan -3%: both sections (NW8 +5.3 vs STLY). 31 Dec +2%: market (compressed, +4.7 vs STLY, still filling); comp-central withdrew only the +5% because it crosses P75 (622 > 607), and +2% does not. 29 Dec back to -5%: comp-central (`recommend` hold; neither reading says lower) and market shows the night compressed at STLY (+0.4). 30 Dec hold -8%: market (-4.0 vs STLY). 2 Jan hold: both. comp-central's £2,801 and market's £2,779 differ from this only on 30 Dec and 31 Dec (conflict 1). Yesterday's £2,879 is withdrawn (31 Dec rose to 592 on its own).
- **Booking Recency: turn it off on SEG** (still ON, default: 5% after 15 days without a booking, to 15% at 45 days; no recency line yet, so this prevents a cut rather than lifts a price; row 19).
- **The 20% Special offer (day 34) stays your separate call. Do not stack.** Today the 23 Dec and 24 Dec DSO cuts sit on top of the offer: the guest pays **£59.76 less than yesterday and £219.60 less than on 23 Dec** for 29 Dec-3 Jan. If you end the offer (card 0.720 -> 0.900 x Smoobu), skip this DSO change: the offer alone is worth about 0.18 x £2,738 x 0.833 = **£411** (alternative, not additive).
- **24 Jan-16 Feb (a-reyhan-2011):** comp-central P0 kept on every stay (24-28 Jan -30%, 29 Jan-2 Feb -31%, 12-16 Feb -29%, half term 15-18 Feb -41%), P12-P40 wider; 19 of 24 open nights under the date's 3-bed P50 and 0 under P25; `recommend` raise +10%. **DSO -4% -> +5%: 24 n £6,409 -> £7,011 (+£602)** on today's prices, which the engine lowered again overnight (row 10).
- **Booking.com (t-seg-bcom-1812):** NOT CHECKED (WAF). Expected Standard = ceil(Smoobu x 1.15) for 29 / 30 / 31 Dec / 1 Jan: **£667 / £607 / £681 / £605** (yesterday £700 / £689 / £666 / £604). Airbnb cleaning £165 vs £150 elsewhere (t-seg-fee-1312, day 13).
- **Min stays:** 29 Dec min 4, 30-31 Dec min 3, 1-2 Jan min 2; 2 Jan is a one-night run (£513), unsellable (row 20). 14 open SEG nights have min 4 inside two months (pricelabs M4).

## 7. P06 Marylebone: PriceLabs now prices the reopened January, at the floor on 12 nights (CRITICAL, day 17)

**Source:** occupancy (P06, "What changed"); pricelabs C2, M1, M2; channel §6; comp-central P06; market §2.

- **The block is unchanged:** the Smoobu "Blocked channel" record on 3288517 still starts **31 Jan 2027** (`modifiedAt` 23 Dec 16:33:57 Smoobu). **Who changed it on 23 Dec: NOT CHECKED.** 4-30 Jan (27 n) plus 25-26 Dec stay open and unconfirmed under policy `intentional_blocks`.
- **New: PriceLabs now prices 4-30 Jan** (refresh 24 Dec 14:59:17Z, pushed 14:59:18Z). The nights went from "unavailable, occupancy 1" to open:
  - **27 n £7,738 -> £5,642 (-£2,096, -27.1%)**; **12 of 27 nights at the £200 minimum** (7, 10-15 and 17-21 Jan); 42.9% of the 28 open P06 nights at the floor (kpi_pack `at_min_share` 0.429, over the 20% threshold).
  - **Why (15 Jan `reason`):** base £357, seasonality -28% (£257), demand +3% (£264), **Occupancy Based Adjustment -20% (£211)**, **Booking Recency (custom) -5%**, then the £200 min applies. The OBA turned into a discount because `occupancy_next_30` fell 90% -> 27% when the nights opened.
  - Smoobu = PriceLabs on all 28 open nights, so these prices are what the channels receive. **The PriceLabs-calendar part of a-p06-reopen-0912 is fixed** (channel).
- **On sale on Airbnb (channel, 2 search guests):** 4-7 Jan **£482.71 = 0.765 x Smoobu £631** (yesterday £593.64 of £776); 4-30 Jan 26 n **£4,127.92** (Weekly -£728.48 plus the hidden 0.9); 25-28 / 27-30 / 28-31 Jan at 0.900. comp-central own cards: **kept P11-P25 (-14% to -30%), wider P16-P38**; NL 2-bed date level: **27 of 27 nights under the 2-BR P25 (£236-£251)**; Marylebone January is +3.9 vs STLY (market).
- **Also (numbers only):** Reyhan's 24-25 Dec -10% -> -18% (25 Dec £320 -> **£233**, open, unsold); 26 Dec 384 -> 304 (engine, one-night run, unsellable); 29-30 Jan min 4 on a 2-night run up to the 31 Jan block (£244 / £246, unsellable); the booked 27 Dec-4 Jan record was touched 24 Dec 17:50:20 (Smoobu), change NOT CHECKED. `rate_leak_next_30` -41.5% -> -31.4% is PriceLabs re-pricing sold nights (-£459), not a gain (channel §9).
- Next 30 (Smoobu view): **8/30 = 26.7%**, £2,085.00; market 38%. Class Soft (inventory).
- **Decision (row 3):**
  - **(A) Confirm the reopening:** record in `policy.json intentional_blocks` that P06 is blocked from 31 Jan 2027 only. **Then state the floor you want for 4-30 Jan**: today the £200 minimum sets the price on 12 nights and every night sits under the 2-BR P25 (fact, not a proposal: policy keeps P06 at numbers only until you decide). Say whether OBA and Booking Recency should act on these nights. Confirm or revert Reyhan's 24-25 Dec -18%.
  - **(B) Revert:** re-block 4-30 Jan (and 25-26 Dec) in Smoobu, honour any booked stay, remove the 24-25 Dec DSO.
  - Numbers only either way: no P06 price is proposed (policy).

## 8. P11 Camden: Reyhan cut 3-7 Jan; revert to -5%; February stays a raise

**Source:** occupancy (P11); comp-central P11; market §2-§4; pricelabs H3, M4.

- **Forward:** next 30 **8/30 = 26.7%** vs market 34% (Soft; unchanged, 24 Dec lapsed open). Next 60 14/60 = 23.3%. **Pace 30: -19 n / -£1,811.47 / -44.7%** (STLY incomplete). No P11 booking since 21 Dec.
- **24 Dec saves (Reyhan, copied to the Vrbo copy):** 3-7 Jan -5% -> **-8% min 2** (149 / 143 / 150 / 148 / 157 = **£747**, was £768) and 24-25 Dec -2% min 2 (tonight £169, unsellable: one night before the 26 Dec check-in).
- **3-7 Jan, one call (conflict 5): revert to -5%** (149 / 143 / 150 / 148 / 157 -> **154 / 148 / 155 / 153 / 162; £747 -> £772, +£25**). comp-central: `recommend` fix-listing on every 3-24 Jan stay (next 30 27% vs 34%), so no price move is supported, and the cut is a move; list positions P12-P25 kept (3-5 Jan P25 / -8%; 4-7 Jan P17 / -9%). market: recognises the -8% (Camden 4-7 Jan -3.8 to -12.5 vs STLY), but **3 Jan (darts final) is compressed and P11 sits £3.7 under its fortnight**. Your direction (cut PriceLabs discounts) and the fix-listing reading both point to the pre-save -5%. Confirm or revert under a-reyhan-2312.
- **February: DSO 7-16 Feb -2% -> +3%** (188 / 192 / 188 / 181 / 191 / 217 / 226 / 188 / 193 / 195 -> 198 / 202 / 198 / 190 / 201 / 228 / 238 / 198 / 203 / 205; **£1,959 -> £2,061, +£102**). comp-central: 7-10 Feb P29 / -27% kept (wider P53 / +5%), 12-15 Feb P14 / -20%, half term 15-18 Feb P20 / -20%; `recommend` raise +5%; market: Camden February +4.6 vs STLY (row 15).
- **Masters snooker (Ally Pally, 10-17 Jan, new):** P11 12 Jan £151 vs F £160.6 (Camden +2.5 vs STLY): **noted, not proposed** (fix-listing on January stays; £9.6).
- **30-31 Jan (unsellable arrivals):** min 3 on a 2-night run (£213 / £175) before the 1-7 Feb stay. **Set 30 Jan min 2 and 31 Jan min 1** (fourth day asked; a-reyhan-2112 / t-gapfill-2012).
- Booking.com live NOT CHECKED (WAF): expected Standard 25 Dec **£195** (channel §12).

## 9. P04 Barking: sold 15-18 Jan at 0.765; 1455 now sells over two booked stays (day 56); the January raise is stronger

**Source:** occupancy; channel §1, §5; comp-east Priority 1 and 1455; market §1, §3, §4; pricelabs H4.

- **The sale:** Airbnb 1657, 15-18 Jan, made 24 Dec at lead 22. **Room £286.87 = 0.765 x the stored £375 (126 / 126 / 123), to the penny** (occupancy, channel: Smoobu price elements; cleaning £142 separate; commission £66.48 = 15.5% of £428.87). **-£88.13 vs policy, a real leak under a-airbnb-rules** (conflict 7). The £375 already holds Reyhan's January -10%; PriceLabs `uncustomized_price` was £440 (149 / 149 / 142), so paid vs uncustomized is 0.652.
  - comp-east: the 24 Dec card for that stay was **£426 (£142 / n), P33 / -28.6% vs the comp median £199 (n 3), all three nights under market P25**. It sold on the cheaper of our two Barking listings (£426 vs £544 on 1455).
- **PriceLabs has not registered it** (pricelabs H4): 15 / 16 / 17 Jan still read open at £126 / £126 / £123 (live 07:03:37Z), last refresh 24 Dec 07:17:50Z. So PriceLabs P04 `occupancy_next_30` 37% excludes it (47% with it, inference) and the `rate_leak_next_30` line misses it. Smoobu holds the nights closed, and the synced 1657 is not returned on any stay touching 15-17 Jan (comp-east) (row 1, a-tidy).
- **Forward:** next 30 **13/30 = 43.3%** vs market 21% (+2 n: sale +3, roll -1). `recommend` 30 d raise +10% (also with the sale), 60 d raise +5% (median comp percentile P27, n 10). Quality -0.15 (cap; 4.33 (12) vs 4.83 (30)).
- **New unsellable arrivals: 13 and 14 Jan** (min 3 on the 2-night run before the 15 Jan arrival; £122 / £125). **No change proposed** (policy 3-night rule); these nights sell only inside an 11-14 or 12-15 Jan stay.
- **No P04 save since 20 Dec 11:22:09Z.** Engine: 8 Jan 116 -> 138 (lead-14 step), 22 Feb 168 -> 144.

| Open stay | Today (DSO) | comp-east | Market | Sized here |
|---|---|---|---|---|
| **4-14 Jan and 18 Jan** | 12 n **£1,537** (-10% min 3) | 4-7 Jan P25 / -21.5% (range +8% to +27%); 8-11 Jan P29 / -26.2% (+15% to +36%); 12-15 Jan P25 / -30.9% (+23% to +45%); 18-21 Jan P40 / -11.8% (-4% to +13%) | Barking 2-BR 4-18 Jan 10.4% vs STLY 13.5%; **EAG360 ExCeL 14 Jan 19.0% (+7.7 vs STLY)**, P04 13 / 14 Jan £5.3 / £2.3 under F | **DSO -10% -> +5%: £1,537 -> £1,792 (+£255)** (4 Jan 141 -> 164, 9 Jan 117 -> 136, 14 Jan 125 -> 146, 18 Jan 122 -> 142) |
| **19-31 Jan** | 13 n **£1,701** (-10%) | 21-24 Jan P33 / -23.6% (+11% to +31%); 22-25 Jan P25 / -21.8% (+9% to +28%); 25-28 Jan P43 / -10.3% (-5% to +11%); 29 Jan-1 Feb P29 / -12.9% (-2% to +15%) | 19-31 Jan 8.8% vs STLY 12.0% | **DSO -10% -> 0%: £1,701 -> £1,890 (+£189)** (22 Jan 129 -> 143, 29 Jan 136 -> 151) |
| **1-17 Feb** | 17 n **£2,441** (-5% min 4, Reyhan 20 Dec) | 5-9 Feb **P20 / -11.9%** (n 5), range -4% to +14% | Cisco Live ExCeL 8-12 Feb: Barking compressed 8-10 / 12 Feb; P04 9 / 10 Feb £0.1 / £1.1 under F | **DSO -5% -> -2%: £2,441 -> £2,518 (+£77)** |
| **18-20 Feb** | 169 / 171 / 171 (-5%) | 16-20 Feb **-22.4% vs band (n 13; comp n 1, thin)**, range +10% to +29% | **Barking 30.0 / 30.0 / 28.7% (+23.3 / +23.0 / +21.4 vs STLY), +1.2-1.3 more today: half term + Charli XCX (O2)**; P04 under the 2-BR P50 (180 / 182 / 175) | **DSO -5% -> +5%: 169 / 171 / 171 -> 187 / 189 / 189 (+£54)**, still under P75 (224 / 218 / 214) |

- **What the sale does to the call (comp-east): it strengthens it and removes three nights.** The stay sold at P33 / -28.6% and under P25: a price low enough to sell, not one too high. It lifts P04's next-30 lead to +22 points (Smoobu 43.3% vs 21%).
- **Stated override (unchanged):** positioning supports +8% to +45% on 4-15 Jan. I stop at **+5% DSO on 4-14 / 18 Jan and 0% on 19-31 Jan** (comp-east's own split): Barking January is below STLY (10.4% vs 13.5%; 8.8% vs 12.0%), comp 1561622457725657732 (4.0) prices at £109-124 / n, and P04's quality line is at the -15% cap.
- **February (compatible, comp-east and market):** -2% on 1-17 Feb and +5% on 18-20 Feb. The 16-20 Feb range (+10% to +29%) contains +5%; the 5-9 Feb range (-4% to +14%) contains -2%.
- **Min 4 on 1-22 Feb (Reyhan, 20 Dec): 22 open nights at min 4 inside two months** (pricelabs M4), above the P04 3-night floor; 12-15 Feb (half-term weekend) cannot be sold as a Fri-Mon (comp median £205.67, n 4). **Confirm or revert to min 3** (row 9).

### Unsynced 1455: on sale over both booked windows (t-p04-doublebook, CRITICAL, day 56)

| Stay | channel (07:01:55-07:02:46Z) | comp-east targeted 0.15 km (06:58:43-06:58:58Z) | Booked nights it overlaps |
|---|---|---|---|
| 2-5 Jan / 2-4 Jan / 3-5 Jan | £599.41 / £451.77 / £419.64 | £600 / £452 / £420 | 2-3 Jan (Airbnb 27 Dec-4 Jan) |
| **15-18 Jan** | **£543.57** | **£544** | **15, 16, 17 Jan (new 24 Dec booking)** |
| 14-17 / 15-17 / 16-18 / 17-20 Jan | £542.80 / £402.81 / £404.34 / £539.75 | £543 / £403 / £405 / £540 (+ 16-19 Jan £544) | 15-17 Jan |

- **The two sections agree** (rounding only; conflict 6). The 2-3 Jan totals are identical to 22 and 24 Dec, so 1455 does not follow Smoobu. **The synced 1657 is correctly closed on every stay touching 15-17 Jan** (comp-east, 07:09:02Z recheck). 1455 also accepts 2-night stays (2-4, 3-5, 15-17, 16-18 Jan) against the 3-night rule.
- **Checkout: NOT VERIFIED** (the widget is client-side; the 15-18 Jan page carries "Save £74 with a last-minute discount").
- **Fix (row 1):** block **2-4 Jan and 15-18 Jan today** on Airbnb 1455876748739910219; then block every night booked on 3562176; then unlist 1455 or map it to 3562176 so Barking has one calendar (it keeps its 26 reviews, 4.69).

## 10. P13 Shepherd's Bush: twins split by the OBA; 15-18 Jan at P0 for a ninth day; `recommend` now fix-listing on every stay

**Source:** comp-west P13; channel §4; occupancy; market §3-§4; pricelabs H6.
- **Booked to 2 Jan; no booking change.** Next 30 **9/30 = 30.0%** (market 32%), Soft. Pace -11.6% (-6 n / -£275.12; STLY incomplete).
- **No P13 save since 21 Dec.** Engine: 3064856 3-7 Jan -£10-11 a night (OBA -20% vs -6% on 3090701, section 5); 3090701 8 Jan 167 -> 196. Twins identical on 10-21 Jan (10-14 Jan £783 each, 15-20 Jan £1,018 each).
- **`recommend` now returns fix-listing on every stay, clearly past the line** (60-day lead -6 points, 17% vs 23%). The tool reads it as conversion: 4.21 / 4.46 against a comp median of 4.76, review gaps -3 / -4.
- **Stated override (comp-west, narrowed):** fix-listing means no price move, but the moves below only undo Reyhan's extra PriceLabs discounts (your direction) and leave every stay **under** the quality line on flat same-id comps (10-13 Jan 2.8% under at -5%; 15-18 Jan 10.9% under at 0%, still P20). Nothing above 0% is proposed.
  - **3-7 Jan: hold (0%), range -3% to 0%.** 3064856 P25 / -4.9%, still 11.9% over its line; 3090701 P75 / +21%. **Recognise Reyhan's -8%.**
  - **10-14 Jan: DSO -8% -> -5% on 3064856** (153 / 154 / 158 / 158 / 160 -> 158 / 159 / 163 / 163 / 165, +£25) **and -8% -> -6% on 3090701** (-> 156 / 157 / 161 / 161 / 163, +£15). comp-west: 10-13 Jan P22 / -19.2%, 4.9% under the line, same-id flat.
  - **15-20 Jan: 3064856 -5% -> 0%** (£1,018 -> £1,072); **3090701 -5% -> -1%** (£1,018 -> £1,060). 15-18 Jan is **P0 / -26.9% for a ninth day**, 14.0% / 16.9% under the line, same-id flat; 16-19 Jan at 0% lands at +2.3% over the line, so nothing above 0%.
  - 21-27 Jan hold (range 0 to +3%); 28-31 Jan hold (P57, 20-28% over the line).
- **February events (market):** half term 15-16 Feb (SB 17.2 / 14.0% vs F 10.3) **+5% on both twins** (3064856 183 / 184 -> 192 / 193; 3090701 176 / 177 -> 185 / 186; **+£36**); **20 Feb England v Italy: 3064856 +5%** (188 -> 197, +£9; £8.4 under F); 3090701 20 Feb hold (181 vs F 180.6). **14 Feb England v France: both twins back under F by £0.1 / £0.2 (noise; no move).** comp-west: half term +5% "still not contradicted" (3090701 15-18 Feb P43 / +0.0%).
- **Airbnb Monthly is still 25% on both listings** (fifth day on 3090701): 3-31 Jan **3064856 -£236.00, 3090701 -£241.90 vs policy 20%** (channel §4). One flat: one exposure of about £240 per 28-night stay; none on the books (row 14).
- **Twin rotation (a-amenities):** 3090701 not returned on 5-7 and 10-13 Jan, 3064856 not on 16-19 Jan, though all are open and offered; cause NOT CHECKED.
- **Reviews:** 3090701 4.46 (13), 3064856 4.21 (14); comp median 4.76 (17). `quality_premium` -0.12 / -0.15 (cap).
- **a-p13-base-0312: keep base 270 (fifteenth day).** 10-13 Jan P22 and 15-18 Jan P0 at today's base and DSOs leave no room for 250.

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **New booking 29 Apr-8 May** (lead 126, 9 n) | **room £3,819.12 = £424.35 / n = 0.7225 x £5,286** (= 0.85 x 0.85) | **policy expects 0.85 (weekly 15%) = £4,493.10: -£673.98**; the second 15% fits the Smoobu early-bird 60+ day rule (inference, NOT CHECKED); **first P05 stay made at the 580 base**; STLY ADR on those nights £321.90-£396.90 | row 4 (a-airbnb-rules); conflict 2 |
| P05 | **January after Reyhan's -8%** | open 4-11 Jan 8 n £3,117; 21-23 Jan £1,210 (start of the 21-28 Jan run) | comp-central (own cards): **4-7 Jan P0 / -4%, 7-11 P25 / -5%, 8-11 P25 / -3% kept**; at 0% every stay is inside the **+9.6% quality line** (4.74 (43) vs 4.50 (17)) except 21-24 / 22-25 Jan (+9.8% / +9.7%); market SJW 2-31 Jan 29.3% (+3.6 vs STLY); the April booking does not change the call | **Row 11: 4-9 Jan -8% -> 0%** (401 / 379 / 380 / 374 / 382 / 406 -> 436 / 412 / 413 / 407 / 415 / 441); **24-28 Jan -8% -> 0%** (336 / 327 / 340 / 349 / 360 -> 365 / 355 / 370 / 379 / 391); **21-23 Jan hold -8%**. **£4,034 -> £4,384 (+£350)** |
| P05 | Valentine 13-16 Feb | 422 / 394 / 389 / 393 = £1,598 (-2%) | comp-central: **12-16 Feb £415.25 = P0 / -31% kept (n 2), P20 / -3% wider (n 5); +10% supported**; market SJW 13 / 14 Feb +17.3 / +11.7 vs STLY, **P05 14 Feb £8.9 under F** (England v France) | **Row 13: -2% -> +10%: £1,598 -> £1,794 (+£196)** |
| P05 | Half term **17-18 Feb** | 395 / 403 (-2%) | market: SJW 4-BR 23.8 / 23.8% (+1.6 / +0.1 vs STLY), 11-16% under the 4-BR P50 | **Row 16: -2% -> +3%: 395 / 403 -> 415 / 424 (+£41)** |
| P05 | 29 Dec gap-blocker | **£2,154** (+300%, min 1; engine +£38); card £1,647.81 (0.765) | kept n 0 | confirm intent (row 18) |
| P05 | Base 580 | +2.1% vs 4-BR P50 £568 (24 Dec; today £563); PriceLabs rec 546; next 30 60.0% vs 39% | **first stay made at 580 (24 Dec)** | record it (a-reyhan-1312; Base review) |
| P20 | **3-7 Jan** | **231 / 225 / 202 / 201 / 197 = £1,056 (-10%, Reyhan 23 Dec)** | comp-west: **3-6 Jan P14 / -22.4%, 8.7% under the x0.85 line** (same-id median flat at 281.00); market: CW 3-6 Jan **+8.0 / +4.6 / +4.5 / +2.9 vs STLY**, 3 Jan compressed, +1.2 pickup today | **Row 12: -10% -> 0%: £1,056 -> £1,173** (257 / 250 / 224 / 223 / 219) |
| P20 | **16-21 Jan** | 6 n £1,373 (-8%) | comp-west: **16-19 Jan P25 / -22.8%, 9.1% under the line**, same-id flat; market 16-17 Jan +6.0 / +4.2 | **Row 12: -8% -> 0%: £1,373 -> £1,494** (239 / 219 / 217 / 226 / 236 / 236 -> 260 / 238 / 236 / 246 / 257 / 257) |
| P20 | **22-27 Jan** | 6 n £1,285 (-8%) | comp-west: **narrowed to -4%** (one comp's flat -£90 per stay pulled same-id 21-24 Jan down 4.9%; at -8% we are P62 / +6.8%); range -8% to 0%; market: **27 Jan Genomics ExCeL / Arsenal v Sabah: CW +2.6 vs STLY, P20 £10.7 under F** | **Row 12: 22-26 Jan -8% -> -4%** (243 / 249 / 195 / 197 / 194 -> 254 / 260 / 203 / 206 / 202); **27 Jan -8% -> 0%** (207 -> 225); **£1,285 -> £1,350 (+£65)** (conflict 4) |
| P20 | 26 Dec (tomorrow) | **Blocked in Smoobu and PriceLabs (£576, +100% min 1 DSO since 18 Nov); fifth day off Airbnb** | comp-west: like-for-like n 0 (21st day); wider one-night median £453 (n 16); **CW 26 Dec 59% (was 54%)** | **Say today whether the block is intended (row 18)** |
| P20 | status | next 30 **16/29 = 55.2%** vs 28% (window roll); class Soft; 5.0 (6); capacity 6 (day 37); rec base 331 -> 335 | comp-west; occupancy; pricelabs | rows 24, 35 |
| P01 | handed back | pushed in wave (a) (07:25:51Z) with no save | policy | off the agenda |
| P14 | all nights | **£565 = min; 60 of 60 open nights at the floor**; 0% booked next 7 / 30 / 60; 22 Feb min 4 -> 3; tonight unsold | comp-central: +87% to +128% vs kept median (£248-£303) | **numbers only** |
| P02 / P03 / P07 | blocked | P02 1-BR below P25 on 26 Dec, 31 Dec, 1 and 8 Jan; P03 below the 3-BR P25 on 11 of 12 dates (n 28, indicative); P07 1-BR band £169-£232.50 | intentional blocks | numbers only; **P02 Vrbo copy push on, last push 24 Feb 2026 (303 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5); comps 49956451 / 52679401 unpriced (fifth day) | numbers only | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H2, M4; channel §2; market §1-§4; comp-central EW (incl. `reason` 26-28 Dec).

**EW13 did not sell on 24 or 25 Dec** (Smoobu: no reservation touching 24-28 Dec; `next_7` 14% -> 29% is the window roll onto the booked 29-30 Dec). **Tonight £205, min 3, open.** The 25-28 Dec run is 4 n, **£958** (205 / 215 / 242 / 296), min 3 / 3 / 2 / 2, before the 29 Dec arrival.
- Reyhan's 24 Dec save: **24-26 Dec -8% -> -12%, min 3 kept (fourth time)**. 27-28 Dec rose with no save: **242 / 296, £20 / £47 over the 1-BR P75** (222 / 249) (`reason`: demand +7% / +31%, OBA -5%, DSO -2%).
- Next 30: EW13 **25/30 = 83.3%** (the booked 23 Jan entered); EW19 **29/30 = 96.7%** (rests on the 52-night stay sold at 0.68).
- Market: N1 1-BR tonight 52.6% (-16.8 vs STLY); 26-28 Dec 54.2 / 58.6 / 69.7% (-24.1 / -18.3 / -3.3); **February 18.4% (-11.3 vs STLY)**, the weakest cell.

**Long stays: the 0.68 leak is unchanged** (channel §2)

| Flat | Stay (Smoobu) | Room | Per night | Paid / 18 Dec reference | Gap vs policy 0.80 |
|---|---|---|---|---|---|
| **EW13** | 4 Jan-8 Feb, 35 n (arrives in 10 days) | £4,251.36 | £121.47 | **0.6800 of £6,252** | **-£750.24, exact** |
| **EW19** | 31 Dec-21 Feb, 52 n (arrives in 6 days) | £6,704.80 | £128.94 | 0.68 (estimate) | -£1,183.20, estimate |

- Both payouts are fixed. Short EW cards still show **no last-minute line**: 0.720 at lead 2-9 (hidden 0.9 x Special offer 20%), 0.800 at lead 0. The P05 long-lead booking shows the rules can add a second 15% layer, but that is a different rule; "last-minute 15% on 28+ nights" stays an estimate.
- **EW13 3-4 Jan (min 1): Smoobu £204 (was £193), card £146.88: £3.12 under the £150 floor** (yesterday £11.04 under). The floor applies before Airbnb's layers, so the fix is the offer and the hidden layer, not the floor.

**Tonight and Christmas (conflict 3): hold every price; fix the min stay.**
- **comp-central:** `recommend(0.29, 0.60, P0-P62)` -> fix-listing on all 12 readings. Reyhan's -12% "is not asked for by the comps", but undoing it one day out is not worth it: **hold, no further cut.** All three sellable stays (25-29, 26-29, 27-29 Dec) sit at or under the wider P50, so price is not what blocks them (0 reviews).
- **market:** recognise the -12% on 24-26 Dec (soft nights); **withdraw yesterday's optional 28 Dec -2% -> 0%** (the engine already put 27-28 Dec over P75; the darts compress them, so no cut either).
- **Compatible.** Both hold the price. The lever is the min stay, which neither contradicts:
  - **26 Dec min 3 -> 2 together with 28 Dec min 2 -> 1** (opens 26-28 Dec, wider P60 / kept P50, and the 28-29 night, without leaving a 28 Dec orphan; open run 26-28 Dec room £753). Reyhan has saved min 3 four times, so **confirm intent first**; the evidence says 2.
  - Tonight (25 Dec) is same-day: only 25-28 and 25-29 Dec are offered (card £680, P50 / +8% kept at 3 n).
- **EW19 30 Dec £327 min 1: hold** (wider P100 / +24%, n 4; one-night orphan; cleaning-led).
- **EW13 3 Jan +20% min 1 (£204): hold** (1-night, cleaning-led; P90 / +52% wider).

**EW13 February (conflict 13):** Reyhan's -3% on 8-28 Feb is still live (21 Dec 11:15:55Z).
- comp-central: 8-11 Feb P33 / -22% kept, P51 / +4% wider; 12-16 Feb P30 / -24%; half term 15-18 Feb P22 / -25%, P52 / +1%; `recommend(0.67, 0.28)` raise +10%; "minimum -3% -> 0%".
- market: N1 February -11.3 vs STLY.
- **Call: revert to 0% only: 8-22 Feb, 15 open nights, £3,254 -> £3,356 (+£102)** (8 Feb 213 -> 220, 13 Feb 229 -> 236). **+10% is not taken:** N1 February is the softest cell, and the comp raise rests on 1-2 bed kept comps (vs 1-bed-only wider, EW13 is +16% to +28%).

**Recommended setup (rows 5 and 22, a-reyhan-2112 / a-eaglewharf-0212, day 24)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 24-26 Dec price | -12% min 3 (Reyhan 24 Dec 15:01:59Z) | **hold (recognised on soft nights; no further cut)** | market N1 -16.8 / -24.1 vs STLY; comp-central fix-listing |
| 2 | EW13 26 Dec min stay | 3 (saved four times) | **2** (confirm intent) | comp-central: opens 26-28 Dec at wider P60 / kept P50 |
| 3 | EW13 28 Dec | -2% min 2 (one-night run, £296) | **min 1; price hold** (0% idea withdrawn) | 29 Dec check-in; £47 over P75 already |
| 4 | EW13 8-28 Feb | -3% (Reyhan 21 Dec) | **0%** | comp-central P22-P33 kept |
| 5 | Minimum price | 150 (Reyhan 16 Dec) | **165** on both (confirm or revert) | lowest open EW night is £204; the floor never protects the card |
| 6 | 20% Special offer | on (both) | **End** (your call; visible discount) | every short EW card 0.720; EW13 3-4 Jan card £146.88 < floor |
| 7 | Hidden Airbnb layers | 0.9 on short stays; extra 15% on 28+ night stays (0.68) | **Remove** (row 4) | channel §1-§2 |
| 8 | Occupancy profile / recency | carried: recency on, OBA Market Driven per t-pl-1819dec-0412 (EW13 OBA -5% in the 26-28 Dec `reason`) | **recency off; Orphan factor off** (row 19) | pricelabs (carried); comp-central `reason` |
| 9 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

**`base_price` changed on no listing; min, max and sync did not change either** (pricelabs; `listings.csv` 24 vs 25 Dec identical on those columns). PriceLabs recommended base is unchanged on every listing except **P20 (331 -> 335)**.
- Base vs bedroom-matched P50 uses **today's `market.csv`** (market §1). The open-night average vs P50 is pricelabs M3 (26 Dec-24 Jan, on the 24 Dec P50, carried; P50 moved £0-£5).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 200 | next 30 43.3% vs 21% (with the 15-18 Jan sale); +14.9% vs 2-BR P50 £174; **open average £127.76, -26.6% vs P50**; January P25-P43 vs comps; sold 15-18 Jan at P33 | **Confirm 200 and record, or revert to 220.** The levers are the DSOs and the OBA (rows 9, 19) |
| **P05** | **580** / 546 | next 30 60.0% vs 39%; q +0.096; **+3.0% vs 4-BR P50 £563**; **first stay made at 580 (29 Apr-8 May, £424.35 / n room, above STLY ADR £321.90-£396.90)** | **Hold 580 and record it** (a-reyhan-1312). The rec 546 cut is not supported: at -8% the comps sit P0-P33 / -2% to -6% and every 0% stay but 21-25 Jan is inside the +9.6% line. The lever is Reyhan's -8% (row 11) |
| P06 | 357 / 357 | reopening unconfirmed; 4-30 Jan open average at the floor on 12 nights; open average £209.68, **-50.3% vs the 24 Dec P50 £422** | **Hold** (numbers only; the floor is part of the a-p06-reopen-0912 decision) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 277 | 26.7% vs 34% (next 60 23.3% vs 27%); -0.3% vs P50 £287; **open average £158.55, -45.1% vs the 24 Dec P50 £289**; January `recommend` fix-listing | **Hold 286**; the rec 277 cut is not supported (fix-listing = no price move) |
| P12 | 299 / 290 | +45.9% vs 2-BR P50 £205; continuing 30.0% vs 34% | **Hold; handback decision first** |
| **P13** | **270** / 250 (3064856), 254 (3090701) | 30.0% vs 32%; +28.0% vs P50 £211; open average £165.14 / £172.36, -23.5% / -20.2% vs the 24 Dec P50 £216; January P0-P75 | **Keep 270 and record it (fifteenth day). 250 not supported** |
| P14 | **565** / 524 | 0% vs 28%; 60 of 60 at £565 | **Numbers only** |
| P20 | 330 (your 350) / **335 (was 331)** | 55.2% vs 28%; +31.5% vs P50 £251; open average £222.57, -11.7% vs the 24 Dec P50 £252 (after Reyhan's cuts); January P14-P80 | **Conflict: confirm 350 or record 330.** The January lever is the DSOs (row 12) |
| Scott Ellis | 450 / 450 | +15.7% vs 3-BR P50 £389; next 30 83.3% vs 35%; late January / February cards P0 kept (0.720 layer) | **Hold 450; record it** |
| Eagle Wharf 13 | 295 / 292 | +70.5% vs 1-BR P50 £173; next 30 83.3%; 0 reviews; open average £239.25 (4 nights) | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 308 | +70.5% vs P50 £173; next 30 96.7% | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **SEG NYE (one call).**
   - comp-central: 29-30 Dec back to -5%, 1 Jan -8% -> -3%, withdraw 31 Dec +5% (31 Dec rose to £592 on its own; +5% = 622 > P75 607): **£2,801 (+£63)**.
   - market: 31 Dec +2% (about £604), 1 Jan -3% (about £555), hold 29-30 Dec and 2 Jan: **about £2,779 (+£41)**.
   - yesterday: about £2,879 (31 Dec +5%, 1 Jan -3%).
   - **Call: 29 Dec -5%, 30 Dec -8% (hold), 31 Dec +2%, 1 Jan -3%, 2 Jan -8% (hold) = about £2,798 (+£60; row 6).** The two sections agree on 1 Jan and 2 Jan and on not going past P75. They differ on two nights, settled night by night: **29 Dec** back to -5% (comp-central's `recommend` is hold and neither reading supports a cut; market shows 29 Dec compressed at +0.4 vs STLY, so it gives no case for the cut either); **30 Dec** hold -8% (market: -4.0 vs STLY, the only below-STLY night); **31 Dec** +2% (market: compressed, +4.7 vs STLY, +1.7 pickup today; comp-central withdrew only the +5% that crosses P75, and 604 stays under 607). Yesterday's £2,879 is withdrawn. Every night stays inside the 3-BR P75 (631 / 632 / 607 / 559 / 516). Not stacked with the offer decision.
2. **P05 29 Apr-8 May paid ratio.** occupancy and channel: **0.7225 of £5,286** (room £3,819.12 = £424.35 / n); comp-central: £402.68 / n = 0.686.
   - Arithmetic: £3,819.12 / 9 = **£424.35** (checks). 0.7225 x £5,286 = £3,819.14, within per-night rounding of the reservation.
   - **0.7225 is used: it reconciles to `reservations.csv`.** comp-central subtracted £195 cleaning from £3,819.12, but `total_gbp` is already room only (Smoobu `basePrice`; Smoobu `price` £4,014.12 = £3,819.12 + £195). So comp-central removed cleaning twice: (£3,819.12 - £195) / 9 = £402.68. Its 0.686 "fit" (0.900 x 0.85 x 0.90) therefore rests on the wrong base and is dropped. Which layers make up 0.85 x 0.85 stays NOT CHECKED (inference: weekly 15% + the Smoobu early-bird 15% at 60+ days).
3. **EW13 24-28 Dec.** comp-central: hold the -12% (not supported, but not worth undoing one day out); 26 Dec min 3 -> 2 with 28 Dec min 2 -> 1. market: with the market on 24-26 Dec; 27-28 Dec now £20 / £47 over P75 after an engine rise; withdraw the 28 Dec -2% -> 0% idea.
   - **Compatible: both hold every price; neither objects to the min-stay fix.** Recognise the -12% on the soft nights (no further cut), leave 27-28 Dec as priced (no raise, no cut), set 26 Dec min 2 and 28 Dec min 1 (row 5).
4. **P20 22-27 Jan.** comp-west: narrowed to -8% -> -4% (+£56; range -8% to 0%); market: 27 Jan -8% -> 0% (+£18; Genomics / Arsenal v Sabah, CW +2.6 vs STLY, £10.7 under F).
   - **Combined: 22-26 Jan -4%, 27 Jan 0% (+£65; row 12).** 0% on 27 Jan is inside comp-west's own range, and it is the only night of the six with a verified event and a compression reading. 3-7 and 16-21 Jan to 0% are common to both (market: CW 3-6 Jan +8.0 / +4.6 / +4.5 / +2.9, 16-17 Jan +6.0 / +4.2 vs STLY).
5. **P11 3-7 Jan.** market: Reyhan's -8% is with the market (Camden 4-7 Jan -3.8 to -12.5 vs STLY), at a cost of £3.7 on the darts-final night; comp-central: back to -5% (+£24), because `recommend` is fix-listing (no price move) on every January stay.
   - **Call: revert to -5% (+£25 on today's prices; row 15).** Under the sizing rule fix-listing is no price move in either direction, and the cut is a move. Your direction is to cut PriceLabs discounts, the 3 Jan night is compressed (darts final) and under its fortnight, and the -8% has sold nothing since it was saved. Market's below-STLY reading is real and is why this stays a "confirm or revert" for you, not a raise.
6. **1455 (P04 unsynced copy):** channel £599.41 / £451.77 / £419.64 (2-5 / 2-4 / 3-5 Jan) and £543.57 / £542.80 / £402.81 / £404.34 / £539.75 (15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan) vs comp-east £600 / £452 / £420 and £544 / £543 / £403 / £405 / £540 (+ 16-19 Jan £544). **Same stays, same prices (rounding only): they agree.** Critical, day 56 (row 1).
7. **P04 15-18 Jan paid.** channel / occupancy: room £286.87 = 0.765 x the stored £375, a real leak under a-airbnb-rules. comp-east: "what `total_gbp` holds vs the £426 card is NOT CHECKED, not called a leak".
   - **channel / occupancy used.** They read the Smoobu price elements: `basePrice` £286.87 (room), cleaning £142 separate, commission £66.48 = 15.5% of £428.87. comp-east compared a room figure with an all-in card (£426 includes cleaning and the Airbnb fee), so its open question is answered. **-£88.13 vs policy (row 4).**
8. **P12 continuing case.** comp-east: 6-9 Jan -10% -> 0% (+£87; P0 / -20.1%, range +6% to +25%), 10-14 Jan -5% -> 0% (+£50), hold 26-28 Dec and from 15 Jan. market: recognises the 2-9 Jan -10% as with a soft market (Mile End 5-9 Jan -2.5 to -12.9 vs STLY), numbers only.
   - **Handback-aware: nothing; Reyhan's two 24 Dec P12 saves go to you as confirm or revert (row 2).** **If you confirm P12 continues, comp-east's list applies (row 23):** the sizing rule is the comp positioning (`recommend` raise +5% at 30 days), and market gives "no case either way" for a raise only on a flat that is ours. Same-day Airbnb night reads about £252 vs £212 room: NOT VERIFIED (a-airbnb-rules).
9. **Engine sums.** occupancy (Smoobu list, all open nights: SEG -£375 on 35) vs pricelabs (engine only, saved dates excluded: SEG -£275 on 33). **The £100 difference is exactly the saved 29-30 Dec** (608 -> 580, 599 -> 527). occupancy is used for the £ totals of all moves, pricelabs / market for the engine-only figures and causes (section 5).
10. **The shared brief vs the sections.** The brief said `total_gbp` includes cleaning and that the 24 Dec morning wave ran while our agents were calling. **The sections are used:** `total_gbp` is room only (`rm/snapshot.py` line 200; Smoobu price elements), and the last 24 Dec call was 07:03:26.9Z vs the wave at 07:16:27Z.
11. **P13 `recommend` fix-listing vs comp-west's supported moves.** Today the lead is -6 points, clearly past the line (no longer a rounding boundary). **comp-west used, narrowed, as a stated override (row 17):** the moves only take back Reyhan's extra PriceLabs cuts (10-14 Jan -8% -> -5% / -6%; 15-20 Jan -5% -> 0% / -1%), every changed stay stays under the quality line on flat same-id comps, and nothing goes above 0%.
12. **P04 January size.** comp-east: upper bound about £209 ((£255 + £189) x 0.47 booked). Here: **£192**, because the nights split across the 30- and 60-day windows (4-22 Jan x 0.433, 23 Jan-20 Feb x 0.217; Smoobu booked shares). Same direction, same list deltas; method difference only.
13. **EW13 February.** comp-central: minimum 0% (+£101; 8-22 Feb), upper +10%; market: N1 February -11.3 vs STLY. **0% only (+£102 on today's prices; row 5).**
14. **`rate_leak_next_30`.** kpi_pack P04 -29.9% -> -23.9%, P06 -41.5% -> -31.4%, P11 -22.5% -> -18.4%. channel: PriceLabs lowered `booked_price` on sold nights (-£111 / -£459 / -£104; 45 of 51 window nights moved), and the new P04 booking is missing from the line. **Not a gain or a loss.**

## Executive summary

1. **Two Airbnb bookings arrived (the first since 21 Dec), and both leaked to the hidden Airbnb layers.**
   - **P04 15-18 Jan: £286.87 room = 0.765 x £375 (-£88.13).** **P05 29 Apr-8 May: £3,819.12 = 0.7225 x £5,286 (-£673.98 vs policy weekly 15%)**, a second 15% at lead 126 that is not in policy.
   - Ledger now **£6,754.97 confirmed / £9,353.83 incl. estimates; 13 of 14 post-21 Oct Airbnb bookings below policy** (day 57).
   - Last 30: 151 n / 36.0% / ADR £224.44 / RevPAR £80.69 (window roll only). **Next 30 handback-aware 72/209 = 34.4%** (73 - 4 rolled out + 3 sold).
2. **The unsynced Barking copy 1455 now sells over two paid stays:** 2-3 Jan (day 56) and the new 15-17 Jan (channel and comp-east agree). Block 2-4 and 15-18 Jan on 1455 today (critical).
3. **Reyhan saved 12 more cuts on 24 Dec (14:57:30-15:01:59Z, one IP address), all deeper.** None of yesterday's proposals was applied. Calls (a-reyhan-2312, confirm or revert):
   - **P12 (handback day 22): 24-25 Dec -20%, new 2-9 Jan -10%; tonight £212 unsold. Decide: P12 continues (update policy) or close.**
   - **SEG NYE: 29-30 Dec -8%: £2,821 -> £2,738, offer still on, no booking for 26 days.** One call: about **£2,798** (29 Dec -5%, 31 Dec +2%, 1 Jan -3%), inside the 3-BR P75; recency off.
   - **EW13 24-26 Dec -12% (recognised on soft nights; hold), min 3 for the fourth time: set 26 Dec min 2 and 28 Dec min 1.**
   - **P11 3-7 Jan -8%: revert to -5%.** P06 24-25 Dec -18%: numbers only.
4. **P06: PriceLabs now prices the reopened 4-30 Jan, and the floor sets the price on 12 nights** (£7,738 -> £5,642, OBA -20%, recency -5%; every night under the 2-BR P25). Confirm the reopening and state the floor, or revert (critical, day 17).
5. **The 24 Dec morning push wave was a job, not our reads** (23h16m after the 23 Dec wave in the same order; our last read 13 min before; Vrbo copies we never read were pushed). PriceLabs login question for Corentin: see the run summary (not recorded in the repo).) gets its own login.
6. **The comps still reject the PriceLabs discounts** (list, today's prices): **P04 January +£255 / +£189 (stronger after the sale at P33)** and February +£77 / +£54; SEG 24 Jan-16 Feb +£602; P05 January +£350 and Valentine +£196; P20 +£303 (3-7 / 16-21 Jan to 0%, 22-26 Jan -4%, 27 Jan 0%); EW13 February +£102; P11 February +£102 and 3-7 Jan +£25; P13 10-20 Jan (twins distinct); half term P05 17-18 Feb and P13 15-16 / 20 Feb.

**Last 30 nights (25 Nov-24 Dec, 14 units with Smoobu history):** occupancy **36.0%**, ADR **£224.44**, RevPAR **£80.69**, revenue **£33,890.20**, **151 nights** (kpi_pack `portfolio_last30`; 24 Dec: 153 / £34,164.01 / 36.4% / £223.29 / £81.34).
- **Reconciliation (occupancy): window roll only.**
  - **24 Nov out: 6 n / £1,407.82** (P01 £152.13, P05 £621.47, P06 £201.96, P09 £102.71, P12 £202.47, P13 £127.08).
  - **24 Dec in: 4 n / £1,134.00** (P04 £115.00, P05 £646.85, P13 £168.15, P20 £204.00).
  - 153 - 6 + 4 = 151; £34,164.01 - £1,407.82 + £1,134.00 = £33,890.19 (pack £33,890.20, 1p rounding).
  - Lapsed unsold 24 Dec: P06 £226, P11 £156, P14 £565 (continuing P12 £210; unmapped EW13 £202).
- **Last 365 (25 Dec 2025-24 Dec 2026): 2,323 n, £439,017.08**, occupancy 49.0%, ADR £188.99, RevPAR £92.52 (24 Dec: 2,323 / £438,545.53 / 49.0% / £188.78 / £92.42).
  - 24 Dec 2025 out: 3 n / £547.46. 24 Dec 2026 in (excl. P04, null in the pack): 3 n / £1,019.00.
  - 2,323 - 3 + 3 = 2,323; £438,545.53 - £547.46 + £1,019.00 = £439,017.07 (1p rounding).

**Next 30 (25 Dec-23 Jan), handback-aware: 72/209 = 34.4%, £18,867.22; ADR £262.04, RevPAR £90.27** (24 Dec: 73/209 = 34.9%, £19,714.35).
- 73 - 4 (24 Dec rolled out) + 3 (P04 sale) = 72; 209 - 7 + 7 = 209; £19,714.35 - £1,134.00 + £286.87 = £18,867.22.
- **Continuing: 81/239 = 33.9%, £20,720.29** (24 Dec 82/239 = 34.3%).

**Next 60 (25 Dec-22 Feb), handback-aware: 94/396 = 23.7%, £23,484.57; ADR £249.84, RevPAR £59.30** (24 Dec: 95/397 = 23.9%).
- 95 - 4 + 3 = 94; 397 - 7 + 6 (22 Feb; P06 blocked) = 396.
- **Continuing: 103/456 = 22.6%, £25,337.64.**

**Pickup: +2 bookings / +12 n / +£4,105.99 room since 24 Dec, the first since 21 Dec, no cancellation** (reservations.csv, live Smoobu and PriceLabs agree). `total_gbp` is room only; cleaning (£337.00) is on top; commission £688.67.
- **7 days (made 19-25 Dec, mapped): 4 bookings / 21 n / £5,283.94** (P04 2 / 6 n / £630.35; P05 1 / 9 / £3,819.12; P11 1 / 6 / £834.47), = kpi_pack `pickup_7d`. No cancellation in the window; unmapped 0.
- Net next 30: +3 n / +£286.87 (P04 only); the P05 stay is outside every window.

## What changed since 24 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): changed today by the P05 stay

**Method (unchanged, occupancy):**
- Stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` from `data/snapshots/2026-12-25/reservations.csv`, joined to the 25 Dec Smoobu pull.
- Cumulative. Handback-aware counts only nights up to each unit's policy handback date.

| Group | Net since the rise (25 Dec) | 24 Dec |
|---|---|---|
| **Raised group, continuing** | **+97 n / +£24,445.57** | +88 n / +£20,626.45 |
| **Raised group, handback-aware** | **+87 n / +£22,403.47** | +78 n / +£18,584.35 |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 34 n / £7,955.67) | +53 n / +£14,447.80 | +44 n / +£10,628.68 |
| Raised, like-for-like, continuing | +63 n / +£16,489.90 | +54 n / +£12,670.78 |
| Unraised (P02, P08, P10, P14, P20) | +70 n / +£12,699.57 (P20 +61 / +£11,497.97, P08 +9 / +£1,201.60) | same |
| P04 (comparison) | **+63 n / +£7,725.28** (+3 / +£286.87: the 15-18 Jan stay) | +60 n / +£7,438.41 |
| P13 (comparison) | +31 n / +£4,992.51 | same |
| **Change since 24 Dec** | **+9 n / +£3,819.12 (P05 29 Apr-8 May), both views** | - |

| Ref | Net since 18 Oct (25 Dec) | Change vs 24 Dec |
|---|---|---|
| P01 | 0 / £0 | none; handed back after 20 Dec |
| **P05** | **+36 / +£12,400.07** | **+9 / +£3,819.12** (made 24 Dec, lead 126 d, £424.35 per night): **the first P05 stay made at the 580 base** |
| **P06** | **+40 / +£9,301.44** (like-for-like +6 / +£1,345.77) | none; 4-30 Jan open and now priced, unsold |
| P09 | -3 / -£244.70 | none (handed back) |
| **P11** | **+3 / -£693.08** | none |
| **P12** | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Reading: hold the bases.** The only change is the P05 April stay, which sold above the STLY ADR on those dates (£321.90-£396.90) even after the 0.7225 layer. P11's net £ is still negative.
- **Context only (occupancy; 67 days each, by `booked_on`, current status):** raised group made **45 bookings / 205 n / £46,034.38** on 19 Oct-24 Dec (31 / 146 n / £33,476.81 still confirmed), vs **93 / 525 n / £113,374.99 on 13 Aug-18 Oct (70 / 382 n / £86,000.50)**. These windows sell different seasons and are not handback-aware, so this does not isolate the price rise.

### Per property
| Ref | Change since 24 Dec |
|---|---|
| P01 | Handed back; pushed in wave (a) (07:25:51Z) with no save |
| P02 | Intentional block; nightly push 25 Dec 00:11:55Z (23h58m); engine 24 Jan -£14, 9 Jan -£13; **Vrbo copy last push 24 Feb 2026 (303 days)** |
| P03 | Intentional block; Channex push 25 Dec 05:53:48Z (23h57m); below the 3-BR P25 on 11 of 12 dates (n 28, indicative) |
| P04 | **Sold 15-18 Jan on Airbnb (lead 22, £286.87 room = 0.765 x £375, -£88.13)**; PriceLabs has not registered it (15-17 Jan still open at £126 / £126 / £123); **1455 on sale over booked 2-3 Jan (day 56) and over 15-17 Jan**; new unsellable 13-14 Jan; next 30 43.3%; engine 8 Jan 116 -> 138; no save since 20 Dec |
| P05 | **Sold 29 Apr-8 May (lead 126, £3,819.12 = 0.7225 x £5,286; -£673.98 vs policy); first stay at the 580 base**; 29 Dec blocker £2,116 -> £2,154; next 30 60.0% (roll; exactly on the 60% line) |
| P06 | **PriceLabs now prices 4-30 Jan: £7,738 -> £5,642, 12 nights at the £200 min (OBA -20%, recency -5%)**; Reyhan 24-25 Dec -18% (25 Dec 320 -> 233), unsold; 26 Dec 384 -> 304 (unsellable); next_30 90% -> 27% (calendar); block from 31 Jan unchanged |
| P07 | Intentional block; wave (a) 07:25:42Z; numbers only |
| P08 | Handed back; wave (a) 07:26:32Z |
| P09 | Handed back; wave (a) 07:26:07Z; two comps unpriced (fifth day) |
| P10 | Handed back; wave (a) 07:25:46Z |
| P11 | **Reyhan 3-7 Jan -8% (£768 -> £747) and 24-25 Dec -2% (tonight £169, unsellable)**; 24 Dec lapsed (£156); interval fail 30h47m (upper bound); 30-31 Jan still min 3; pace -44.7% |
| P12 | Day 22; **Reyhan 24-25 Dec -20% (25 Dec 232 -> 212, unsold) and new 2-9 Jan -10% (6-9 Jan £807 -> £779)**, copied to the Vrbo copy; 51 open nights £10,481 |
| P13 | No save; engine 3064856 -£101 / 3090701 -£45; **twins split £27-£29 on 3-8 Jan by OBA (-20% vs -6%)**; 15-18 Jan P0 ninth day; `recommend` fix-listing on every stay (lead -6); Monthly 25% on both (fifth day on 3090701) |
| P14 | No edit; 60 of 60 at £565; 24 Dec and tonight unsold; 22 Feb min 4 -> 3 |
| P15 | Not connected (t-unmapped); comp 1528442618668335413 unpriced 10 of 10 |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £158-£194 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | No save; **26 Dec (tomorrow) still Blocked (£576)**; 3-7 Jan P14 / -22.4% (composition); one comp cut £90 per stay (fee change, inference); rec base 331 -> 335; next 30 55.2% (roll) |
| Scott Ellis | **Reyhan 29-30 Dec -8%: NYE £2,821 -> £2,738**; offer still on (day 34; card £1,971.36); recency on, no recency line yet; engine 24 Jan-21 Feb -£4 to -£12 a night (-£275 engine-only); no Airbnb booking for 26 days |
| Eagle Wharf 13 | **24 and 25 Dec unsold**; Reyhan 24-26 Dec -12% min 3 (fourth min-3 save); 27-28 Dec engine 242 / 296 (over P75); 28 Dec still min 2 (unsellable); 3-4 Jan card £146.88 < floor; next 30 83.3% |
| Eagle Wharf 19 | 30 Dec 316 -> 327 (min 1); next 30 96.7% |

### Open plan items: status today
| Item | Status 25 Dec (evidence) |
|---|---|
| t-p04-doublebook | **Not fixed, day 56, and wider:** 1455 on sale over booked 2-3 Jan and over the new booked 15-17 Jan (channel and comp-east agree) |
| a-p12-handback-0412 | **Day 22, undecided; cut again by hand** (24-25 Dec -20%, 2-9 Jan -10%); 51 open nights £10,481 |
| a-p06-reopen-0912 | **Day 17, unconfirmed; PriceLabs-calendar part fixed** (4-30 Jan now priced, £5,642, 12 nights at £200); confirm and state the floor, or revert |
| a-airbnb-rules | **Day 57;** two new bookings below policy (P04 0.765 -£88.13; P05 0.7225 -£673.98); ledger £6,754.97 / £9,353.83; 13 of 14 |
| a-reyhan-2312 | **Updated:** 12 more saves on 24 Dec (P12, P11, P06, SEG, EW13), all deeper; none of the 23 Dec saves reverted |
| a-reyhan-2112 | **Not applied (fourth day):** EW13 February -3% live; EW13 min 3 re-saved; P11 30-31 Jan min 3 |
| a-reyhan-2012 | **Not reverted (fifth day)** |
| a-eaglewharf-0212 | **Day 24;** -12% recognised on soft nights; 26 Dec min 2 / 28 Dec min 1 still to do; 28 Dec 0% idea withdrawn |
| t-scott-ellis-2011 | **Cut further by Reyhan: £2,738;** one call now about £2,798 |
| a-p20-dec-0212 / a-reyhan-1912 | **Unchanged since 23 Dec;** revert 3-7 / 16-21 Jan to 0%, 22-26 Jan to -4%, 27 Jan to 0% |
| a-discount-cut | **No cut removed; new or deeper cuts on P11, P12, P06, SEG, EW13; P11 3-7 Jan back to -5% added** |
| t-pl-push-1811 | **Day 38: 19/19 under 24 h at 07:00Z; interval 18/19 (P11);** wave (a) evidence is against our reads; PriceLabs login question for Corentin: see the run summary (not recorded in the repo).|
| t-pl-1819dec-0412 | SEG recency still on (no recency line yet); P06 shows Booking Recency (custom) -5% on 15 Jan; SEG engine -£275 |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (fifth day on 3090701) |
| t-feb-compression-2312 | **Not applied (third day);** unchanged in shape |
| t-gapfill-2012 | Not applied; P04 13-14 Jan added (numbers only: 3-night rule) |
| a-p12-hold | Christmas min-stay step moot (lapsed); 6-9 Jan now -10% -> 0% (+£87) |
| a-reyhan-1312 | **P05: first stay made at 580** (29 Apr-8 May); record the base |
| a-tidy | New: PriceLabs P04 calendar does not hold the 15-18 Jan booking |

- **Closed today: 0.** No open item is fixed or moot on today's data. The PriceLabs-calendar part of a-p06-reopen-0912 is fixed and the a-p12-hold Christmas step is moot, but both ids stay open for their other parts.
- **New today: 0.** Reyhan's 24 Dec saves are added to **a-reyhan-2312** (no duplicate id). No done, dismissed or dropped id was reused.
- **Open: 64.**


## Actions - 2026-12-25

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (the double booking, P12, P06, hidden layers, EW13 tonight / tomorrow, SEG NYE in 4 days, Reyhan's saves, the push job). The rest follow by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 25 Dec, handback-aware). These are upper bounds; elasticity is not measured.
- **Channel factors** (channel §1, §7; comp-west 19 of 19 card fits):
  - Airbnb **0.765** with the night at lead 1-28 (to 22 Jan) and **0.900** at lead 29+ (from 23 Jan);
  - Scott Ellis and Eagle Wharf **0.720**;
  - **P11 (Booking.com only) 0.844** (the 1-7 Feb booking);
  - P04 sells on both channels, so it gets the booked share only.
- **Booked shares** (occupancy 25 Dec):
  - next 30: P04 0.433, P05 0.600, P11 0.267, P13 0.300, P20 0.552, Scott Ellis 0.833, EW13 0.833;
  - next 60: P04 0.217, P05 0.450, P11 0.233, P13 0.150, P20 0.390, Scott Ellis 0.417, EW13 0.667.

**Bounds** (`listings.csv` 25 Dec, unchanged): P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-2,000; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 22 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P04 | **t-p04-doublebook (critical, day 56): block 2-4 Jan and 15-18 Jan on 1455 today**, then every night booked on 3562176, then unlist 1455 (or block every night) and map it to 3562176. Its 2-night stays break the 3-night rule. **Also (a-tidy): make PriceLabs refresh 3562176 so 15-17 Jan read booked.** | Airbnb host > listing 1455876748739910219 > Calendar; PriceLabs 3562176 > calendar | **channel: 2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64 and 15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan £543.57 / £542.80 / £402.81 / £404.34 / £539.75 (07:01:55-07:02:46Z); comp-east: the same stays bookable at £600 / £452 / £420 and £544 / £543 / £403 / £405 / £540 in 0.15 km searches (06:58:43-06:58:58Z)** (conflict 6); Smoobu booked 24 Dec-3 Jan and 15-17 Jan; pricelabs H4: 15-17 Jan open in PriceLabs; checkout not run | Not quantified (exposure: relocation on two booked, paid stays) | Corentin | 2026-12-25 |
| 2 | P12 | **a-p12-handback-0412 (critical, day 22) + a-reyhan-2312 (P12 part): decide today.** (A) Handed back: revert Reyhan's 24-25 Dec -20% and 2-9 Jan -10% (and the 23 Dec 26-27 Dec -3%; moot once closed); block 2699998 from tonight except the booked 28 Dec-5 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; Sync off on 2699998 and `_386e…`. (B) Continuing: update `policy.json handbacks.P12` (that confirms or replaces Reyhan's saves), then row 23. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs 2699998 / `_386e…` > DSO / Sync; `policy.json` | pricelabs C1: **24-25 Dec -12% -> -20% min 3 (14:57:30Z), new 2-9 Jan -10% (14:57:41Z); 25 Dec £232 -> £212, open, unsold; 6-9 Jan £807 -> £779; 51 open nights £10,481**; comp-east: bookable on 13 of 20 stays | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 to next 30 | Corentin | 2026-12-25 |
| 3 | P06 | **a-p06-reopen-0912 (critical, day 17) + a-reyhan-2312 (P06 part): confirm or revert the reopening (25-26 Dec + 4-30 Jan).** (A) Confirm: record in `policy.json intentional_blocks` that P06 is blocked from 31 Jan 2027 only; **state the floor for 4-30 Jan (today the £200 min sets the price on 12 of 27 nights)** and whether OBA / Booking Recency should act on these nights; confirm or revert Reyhan's 24-25 Dec -18%. (B) Revert: re-block 4-30 Jan and 25-26 Dec in Smoobu, honour booked stays, remove the 24-25 Dec DSO. Tell us who moved the block (23 Dec 16:33:57 Smoobu). | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > Min price / Customizations / DSO | pricelabs C2: **4-30 Jan £7,738 -> £5,642, 12 nights at £200; 15 Jan reason OBA -20%, Booking Recency (custom) -5%, min applied; at_min_share 0.429**; channel: 4-7 Jan Airbnb £482.71 (0.765 x £631), 4-30 Jan 26 n £4,127.92; comp-central: 27 of 27 nights under the 2-BR P25 (£236-£251) | Not quantified (a decision; P06 numbers only). At stake: £5,642 list on sale at the floor | Corentin | 2026-12-25 |
| 4 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 57) + t-ew-longstay-1812.** (a) Read the Airbnb breakdowns of **P05 29 Apr-8 May (names the second 15%)**, **P04 15-18 Jan**, EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan. (b) Read the Smoobu Airbnb Default pricing rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. (c) Then remove the hidden -10%, the Last-minute 15% within 28 days and **the 60+ day early-bird 15%**; on EW13 / EW19 stop any last-minute rule on 28+ night stays. Keep visible weekly / monthly discounts. Change nothing until read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §1: **P04 15-18 Jan £286.87 = 0.765 x £375 (-£88.13); P05 29 Apr-8 May £3,819.12 = 0.7225 x £5,286 (-£673.98 vs policy £4,493.10)**; cards 0.765 / 0.852 / 0.900 / 0.850; comp-west 19 of 19 fits; **13 of 14 post-21 Oct Airbnb bookings below policy** | **Realised £6,754.97 confirmed (+£762.11 today); £9,353.83 incl. estimates** | Corentin | 2026-12-25 |
| 5 | EW13 P11 | **a-reyhan-2112 + a-eaglewharf-0212 (fourth day): today.** **EW13: hold every Christmas price (recognise the -12% on 24-26 Dec; no further cut); 26 Dec min 3 -> 2 together with 28 Dec min 2 -> 1 (confirm your intent on min 3 first); 28 Dec 0% idea withdrawn; 8-28 Feb -3% -> 0%** (8-22 Feb £3,254 -> £3,356; e.g. 8 Feb 213 -> 220, 13 Feb 229 -> 236). **P11: 30 Jan min 2, 31 Jan min 1.** | PriceLabs 3593000 > DSO 26-28 Dec / 8-28 Feb; PriceLabs 3064196 (+Vrbo copy) > DSO 30-31 Jan | comp-central: **`recommend(0.29, 0.60)` fix-listing on all 12 readings; 26-28 Dec would open at wider P60 / kept P50; February P22-P33 kept, at least 0%**; market: **N1 25-26 Dec -16.8 / -24.1 vs STLY (with the market); 27-28 Dec £20 / £47 over P75; N1 February -11.3**; channel: 25-26 / 25-27 / 26-28 Dec not offered (min 3); occupancy: P11 30-31 Jan £213 / £175 unsellable | £102 x 0.720 x 0.667 = **£49** (upper bound; EW13 February). Christmas min stays: not quantified (26-28 Dec room £753 open) | Corentin / Reyhan | 2026-12-25 |
| 6 | SEG | **t-scott-ellis-2011 + a-reyhan-2312 (SEG part), one call: DSO 29 Dec -8% -> -5% (580 -> 599), 31 Dec 0% -> +2% (592 -> 604), 1 Jan -8% -> -3% (526 -> 555); hold 30 Dec (-8%, 527) and 2 Jan (-8%, 513).** NYE run £2,738 -> **about £2,798 (estimate)**, inside the 3-BR P75 on all five nights. **Booking Recency off on 3588993 today** (row 19). The 20% Special offer (day 34) is your separate call; do not stack (if ended, skip this DSO change). | PriceLabs 3588993 > DSO / Customizations; Airbnb 1823298025501355473 > Pricing > Discounts > Special offer | market: **NW8 29 Dec 76.5% (+0.4 vs STLY), 30 Dec -4.0, 31 Dec 73.2% (+4.7, +1.7 pickup), 1 / 2 Jan +5.3 / +4.1; P75 631 / 632 / 607 / 559 / 516**; comp-central: `recommend(0.71, 0.65)` hold, "neither reading says lower", +5% on 31 Dec crosses P75; channel §3: **29 Dec-3 Jan card £1,971.36 vs Smoobu £2,738 (-£766.64)**; no SEG Airbnb booking for 26 days (conflict 1) | £60 x 0.720 x 0.833 = **£36** (upper bound). Offer alternative, not additive: 0.18 x £2,738 x 0.833 = £411 | Corentin | 2026-12-25 |
| 7 | P12 P11 P06 SEG EW13 P20 | **a-reyhan-2312 (updated): Reyhan's saves of 23 and 24 Dec, confirm or revert.** **24 Dec (12 entries, 14:57:30-15:01:59Z):** P12 24-25 Dec -20% and 2-9 Jan -10% (row 2); P06 24-25 Dec -18% (row 3); SEG 29-30 Dec -8% (row 6: revert 29 Dec, keep 30 Dec); EW13 24-26 Dec -12% (recognised, hold; min 3 -> row 5); **P11 3-7 Jan -8% -> revert to -5%** (row 15); P11 24-25 Dec -2% (moot after tonight). **23 Dec (carried):** P20 3-7 Jan -10% / 15-27 Jan -8% (row 12); SEG 31 Dec 0% / 1-2 Jan -8% (row 6). **Ask who else uses Reyhan's login** (today one IP address; PriceLabs login question for Corentin: see the run summary (not recorded in the repo).). | PriceLabs 2699998 / 3064196 / 3288517 / 3588993 / 3593000 / 3547481 > DSO; PriceLabs account users | pricelabs activity log (12 entries 24 Dec; 0 group / account; 0 on 25 Dec); each save preceded its listing's 14:58-15:05Z push by 17-27 s | Sized in rows 6, 12 and 15 (SEG £36, P20 £124, P11 £6) | Corentin | 2026-12-25 |
| 8 | Portfolio | **t-pl-push-1811 (high, day 38).** (a) **Ask PriceLabs support what schedules the job that pushed EW19 at 07:16:27Z on 24 Dec and then P04, P13 x2, P05, P14, P07, P10, P01, P09, P08 in the 23 Dec order, 23h16m later, each 1 s after a refresh, with no log entry**; ask whether Sync Now / Refresh All are logged anywhere. ( PriceLabs login question for Corentin: see the run summary (not recorded in the repo).). (c) State the rule: fixed nightly time, or every listing within 24 h. (d) Check tomorrow whether wave (a) repeated after 07:16Z today. | PriceLabs support; PriceLabs > Account > Users / Sync settings; `policy.json` | pricelabs: **19/19 under 24 h at 07:00Z; interval 18/19 (P11 30h47m29s, upper bound); read test: last 24 Dec call 07:03:26.9Z vs wave 07:16:27Z; never-read Vrbo copies pushed; 07:04:17Z read showed no push after 06:56Z** | Not quantified (the unlogged job moved about £623 off open nights today) | Corentin / Reyhan | 2026-12-28 |
| 9 | P04 | **a-p04-dec-0912 + a-reyhan-1912 + a-reyhan-2012 (P04).** **(a) DSO 4-14 Jan and 18 Jan -10% -> +5%** (12 n £1,537 -> **£1,792**; 4 Jan 141 -> 164, 9 Jan 117 -> 136, 14 Jan 125 -> 146, 18 Jan 122 -> 142); **19-31 Jan -10% -> 0%** (13 n £1,701 -> **£1,890**; 22 Jan 129 -> 143, 29 Jan 136 -> 151); min 3 kept. **(b) February: 1-17 Feb -5% -> -2%** (£2,441 -> £2,518), **18-20 Feb -5% -> +5%** (169 / 171 / 171 -> **187 / 189 / 189**). **(c) 1-22 Feb min 4 -> 3: confirm or revert Reyhan's min 4.** **Stated override:** positioning supports +8% to +45% on 4-15 Jan; I stop at +5% / 0% (Barking January below STLY, 10.4% vs 13.5% and 8.8% vs 12.0%; the 4.0-rated comp at £109-124 / n; quality line at the -15% cap). | PriceLabs 3562176 > DSO / min stay | comp-east: **15-18 Jan sold at the 24 Dec card £426 = P33 / -28.6%, under market P25 ("strengthens the call"); 4-15 Jan P25-P29, -21.5% to -30.9% vs comp median, ranges +8% to +45%; 5-9 Feb P20 / -11.9%; 16-20 Feb -22.4% vs band (+10% to +29%)**; `recommend` +10% / +5%; market: **Barking 18-20 Feb 30.0 / 30.0 / 28.7% (+23.3 / +23.0 / +21.4 vs STLY)**; pricelabs M4: 22 open nights at min 4 | (£255 + £56) x 0.433 + £133 x 0.217 + (£77 + £54) x 0.217 = **£192** (upper bound; £164 under a-p04-dec-0912, £28 under a-reyhan-2012) | Corentin / Reyhan | 2026-12-28 |
| 10 | SEG | **a-reyhan-2011 (SEG -4%): DSO 24 Jan-16 Feb -4% -> +5%** (24 n **£6,409 -> £7,011**; 24 Jan 230 -> 252, 5 Feb 307 -> 336, 13 Feb 298 -> 326), with recency off (row 19). Do not stack with ending the offer. Also confirm or revert: P05 / P20 February -2% (hold), P14 565 / 565, P20 min 180. | PriceLabs 3588993 > DSO | comp-central: **24-28 Jan P0 / -30% kept (n 6), 29 Jan-2 Feb P0 / -31%, 12-16 Feb P0 / -29%, half term 15-18 Feb P0 / -41%; P12-P40 wider; 19 of 24 nights under the 3-bed P50, 0 under P25**; `recommend` raise +10%; pricelabs H6: engine took -£4 to -£12 a night overnight | £602 x 0.720 x 0.417 = **£181** (upper bound) | Corentin | 2026-12-28 |
| 11 | P05 | **a-reyhan-2012 (P05 January): DSO 4-9 Jan -8% -> 0%** (401 / 379 / 380 / 374 / 382 / 406 -> **436 / 412 / 413 / 407 / 415 / 441**); **24-28 Jan -8% -> 0%** (336 / 327 / 340 / 349 / 360 -> **365 / 355 / 370 / 379 / 391**); **21-23 Jan hold -8%**. 11 n **£4,034 -> £4,384 (+£350)**. Min stays as set. | PriceLabs 3166592 > DSO | comp-central (own cards): **4-7 Jan P0 / -4%, 7-11 P25 / -5%, 8-11 P25 / -3% kept; at 0% every stay inside the +9.6% line (4.74 (43) vs 4.50 (17)) except 21-24 / 22-25 Jan (+9.8% / +9.7%)**; market SJW January +3.6 vs STLY; next 30 60.0% vs 39%; the April booking does not change the call | £202 x 0.765 x 0.600 + £148 x 0.900 x 0.450 = **£153** (upper bound) | Corentin | 2026-12-28 |
| 12 | P20 | **a-p20-dec-0212 + a-reyhan-1912 + a-reyhan-2312 (P20): DSO 3-7 Jan -10% -> 0%** (231 / 225 / 202 / 201 / 197 -> **257 / 250 / 224 / 223 / 219**; £1,056 -> £1,173); **16-21 Jan -8% -> 0%** (£1,373 -> **£1,494**; 16 Jan 239 -> 260, 19 Jan 226 -> 246); **22-26 Jan -8% -> -4%** (243 / 249 / 195 / 197 / 194 -> 254 / 260 / 203 / 206 / 202); **27 Jan -8% -> 0%** (207 -> 225). 28-30 Jan hold. List +£303. | PriceLabs 3547481 > DSO | comp-west: **3-6 Jan P14 / -22.4%, 8.7% under the x0.85 line (same-id median flat 281.00); 16-19 Jan P25 / -22.8%, 9.1% under; 22-27 Jan narrowed (one comp's -£90 per stay; P62 / +6.8% at -8%)**; market: **CW 3-6 Jan +8.0 / +4.6 / +4.5 / +2.9 vs STLY, 16-17 Jan +6.0 / +4.2, 27 Jan Genomics / Sabah +2.6, £10.7 under F** (conflict 4) | (£117 + £121 + £11) x 0.765 x 0.552 + (£36 + £18) x 0.900 x 0.390 = **£124** (upper bound) | Corentin | 2026-12-28 |
| 13 | P05 | **t-p05-valentine-2211 (stage 1, day 34): DSO 13-16 Feb -2% -> +10%** (422 / 394 / 389 / 393 = £1,598 -> **474 / 442 / 437 / 441 = £1,794**). Min 4 kept. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central: **12-16 Feb £415.25 = P0 / -31% kept (n 2), P20 / -3% wider (n 5); +10% supported**; market: SJW 13 / 14 Feb +17.3 / +11.7 vs STLY, **P05 14 Feb £8.9 under F** (England v France) | £196 x 0.900 x 0.450 = **£79** (upper bound) | Corentin | 2026-12-28 |
| 14 | P13 | **t-p13-monthly25-0512 (high): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25%. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §4: 3-31 Jan **3064856 -£236.00, 3090701 -£241.90 vs 20%** (both 25.0%; fifth day on 3090701) | **About -£240 per 28-night stay (one flat; none on the books)** | Corentin | 2026-12-25 |
| 15 | P11 | **a-discount-cut (P11) + a-reyhan-2312 (P11): DSO 3-7 Jan -8% -> -5%** (149 / 143 / 150 / 148 / 157 -> **154 / 148 / 155 / 153 / 162**; £747 -> £772); **7-16 Feb -2% -> +3%** (£1,959 -> **£2,061**; 12 Feb 217 -> 228, 13 Feb 226 -> 238). Gated by row 26. | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: **3-24 Jan `recommend` fix-listing (next 30 27% vs 34%): the -8% is not supported; 7-10 Feb P29 / -27% kept (wider P53); 12-15 Feb P14 / -20%; 15-18 Feb P20 / -20%; raise +5%**; market: 3 Jan darts final compressed, P11 £3.7 under F; Camden 4-7 Jan below STLY (conflict 5) | £25 x 0.844 x 0.267 + £102 x 0.844 x 0.233 = **£26** (upper bound) | Corentin | 2026-12-28 |
| 16 | P05 P13 | **t-feb-compression-2312 (third day): price the compressed February nights only.** **P05 17-18 Feb DSO -2% -> +3%** (395 / 403 -> 415 / 424); **P13 15-16 Feb +5% on both twins** (3064856 183 / 184 -> 192 / 193; 3090701 176 / 177 -> 185 / 186); **P13 3064856 20 Feb (England v Italy) +5%** (188 -> 197; 3090701 181 hold). P04 18-20 Feb is in row 9. | PriceLabs 3166592 / 3064856 / 3090701 > DSO | market §4: **SJW 4-BR 17-18 Feb 23.8 / 23.8% (+1.6 / +0.1 vs STLY), 11-16% under the 4-BR P50; SB 15-16 Feb 17.2 / 14.0% vs F 10.3; SB 20 Feb 12.9 vs 10.9 (C), 3064856 £8.4 under F**; comp-west: half term +5% not contradicted | £41 x 0.900 x 0.450 + (£18 + £9) x 0.900 x 0.150 = **£20** (upper bound) | Corentin / Reyhan | 2026-12-28 |
| 17 | P13 | **a-reyhan-2012 (P13) + a-reyhan-1612 (P13), twins distinct.** **Both: 3-7 Jan hold -8% (recognise).** **3064856: 10-14 Jan -8% -> -5%** (153 / 154 / 158 / 158 / 160 -> 158 / 159 / 163 / 163 / 165); **15-20 Jan -5% -> 0%** (£1,018 -> £1,072). **3090701: 10-14 Jan -8% -> -6%** (-> 156 / 157 / 161 / 161 / 163); **15-20 Jan -5% -> -1%** (£1,018 -> £1,060). Keep base 270. **Stated override of fix-listing:** see conflict 11. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | comp-west: **3-6 Jan P25 / -4.9% (11.9% over the line): hold; 10-13 Jan P22 / -19.2%, 4.9% under the line, same-id flat; 15-18 Jan P0 / -26.9% (ninth day), 14.0% under**; `recommend` fix-listing (lead -6); twins identical on 10-21 Jan today (policy `twin_listings`) | (£25 + £54) x 0.765 x 0.300 = **£18** (upper bound; one flat, 3064856 deltas; £6 under a-reyhan-2012, £12 under a-reyhan-1612) | Corentin | 2026-12-28 |
| 18 | P20 P05 | **a-reyhan-0912. P20 26 Dec is tomorrow: say today whether the block is intended** (Blocked in Smoobu and PriceLabs, £576, +100% min 1 DSO since 18 Nov; fifth day off Airbnb). If not: remove it in Smoobu and set the DSO to 0% before reopening. **P05 29 Dec (£2,154) +300% min 1 gap-blocker: confirm intent.** | Smoobu > Calendar > 3547481; PriceLabs 3547481 / 3166592 > DSO | comp-west: like-for-like n 0 (21st day), wider one-night median £453 (n 16); **market CW 26 Dec 59% (was 54%)**; channel: P05 29-30 Dec card £1,647.81; kpi_summary P20 "3% blocked (reason unknown)" | Not quantified | Corentin | 2026-12-25 |
| 19 | SEG EW13 EW19 P05 P11 P13 P20 P04 P06 | **t-pl-1819dec-0412 (engine layers).** (a) **SEG: Booking Recency off now** (ON default; no SEG booking for 26 days; no recency line yet in the 24 Dec 15:00Z `reason`). (b) **SEG min-stay profile (3/4 within 90 n ... 6/7 within 365; 14 open nights at min 4 inside 2 months): does the pack rule apply to SEG?** (c) Booking Recency off on EW13, EW19, P11, 3064856, 3090701 (**P06 15 Jan shows Booking Recency (custom) -5%**: part of row 3). (d) OBA -> Market Driven on 3593000 / 3593001, 3166592, 3064196, 3064856 (OBA -20% vs -6% on the twins), 3547481, 3562176, 3288517. (e) Orphan factor off on EW. (f) `reason` on SEG 7 Feb, 3064856 3 Jan follow-up, P04 8 Jan (lead-14 step). | PriceLabs > each listing > Customizations | pricelabs H1, H6, C2 (live `get_customizations` 3588993); **about £623 of unlogged cuts on open nights overnight** (SEG -£275, P13 -£146, P12 -£89, P06 -£80; yesterday £275 on three listings); comp-west OBA `reason` | Not quantified (removes engine cuts the comps reject) | Corentin / Reyhan | 2026-12-28 |
| 20 | P11 EW13 SEG P20 P05 | **t-gapfill-2012.** Min stay 1 on the last open night of a run when the next night is a check-in (price unchanged): **P11 30 Jan min 2 / 31 Jan min 1 (row 5), EW13 28 Dec (row 5), SEG 2 Jan, P20 7 Jan and 30 Jan, P05 11 Jan, 28 Jan and 5 Feb; P05 27 Jan min 3 -> 2.** Not on P04 (policy min 3; new 13-14 Jan), P06 (numbers only; 26 Dec, 29-30 Jan), P12 (handback) or P14. P11 25 Dec is moot after tonight. Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy unsellable-arrival table (0 true orphans); pricelabs M4 | Not quantified (each night sells only as a single; e.g. P20 7 Jan £197, SEG 2 Jan £513, P05 11 Jan £393) | Corentin / Reyhan | 2026-12-28 |
| 21 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan (record touched 24 Dec 17:50:20 Smoobu); EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; inside row 4) | Corentin | 2026-12-28 |
| 22 | EW13 EW19 | **a-eaglewharf-0212 (day 24), rest of the setup.** Minimum price 150 -> 165 on both; end the 20% offer (your call); EW13 3 Jan +20% min 1 (£204) and EW19 30 Dec £327 min 1: hold; map 3593000 / 3593001 as P21 / P22. | PriceLabs 3593000 / 3593001 > Min price; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts; `id_map.json` | channel §2: **EW13 3-4 Jan card £146.88, £3.12 under the floor**; comp-central EW19 30 Dec P100 / +24% wider (n 4) | Not quantified (setup; DSO effect in row 5) | Corentin | 2026-12-28 |
| 23 | P12 | **a-p12-hold (only if row 2 = continuing), updated.** **6-9 Jan -10% -> 0%** (196 / 198 / 204 / 181 -> 218 / 220 / 227 / 201; +£87); **10-14 Jan -5% -> 0%** (184 / 182 / 184 / 186 / 186 -> 194 / 192 / 194 / 196 / 196; +£50); 26-28 Dec and from 15 Jan hold (inside the range). The Christmas min-stay step is moot. | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: **6-9 Jan P0 / -20.1% (range +6% to +25%); 8-11 Jan P0 / -22.9%; 10-13 Jan P33 / -12.5%; 26-28 Dec P50 inside; `recommend` 30 d raise +5%**; market: Mile End 5-9 Jan -2.5 to -12.9 vs STLY (conflict 8) | Not quantified (conditional; if continuing, (£87 + £50) x 0.765 x 0.300 = £31 upper bound) | Corentin | 2026-12-25 |
| 24 | P20 | **t-p20-guests-1911 (confirm or revert, day 37).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | comp-west: Airbnb capacity 6 | Not quantified | Corentin | 2026-12-28 |
| 25 | P11 P20 P13 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec; P20 base 330 vs policy 350; P13 base 250 not in policy; **new: the OBA prices the P13 twins as separate listings (3 Jan -20% vs -6%: £167 vs £195), so the flat's effective price is the cheaper twin's**. | `policy.json` | pricelabs M3; comp-west 3 Jan `reason` pulls | Not quantified (record) | Corentin | 2026-12-28 |
| 26 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 15. | `policy.json` | 1-7 Feb booking; 3-23 Jan 21 open nights | Not quantified (decision) | Corentin | 2026-12-28 |
| 27 | SEG | **t-seg-bcom-1812 + t-seg-bcom-1112 + t-seg-fee-1312 (day 13).** Booking.com test on **29 Dec-2 Jan, 2 adults** (expected Standard £667 / £607 / £681 / £605 before promotions); if missing: Room 1770470801 rate plans (min stay, min stay from arrival, max stay, min advance, CTA / CTD); Smoobu resend availability; Partner Support. Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | channel §3, §10, §12: WAF 07:04:19Z; SEG card cleaning £165 vs £150 | Not quantified (Booking.com); £15 per stay (fee) | Corentin | 2026-12-28 |
| 28 | P11 P12 P04 | **a-p11-bcom-stack + t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the P11 1-7 Feb reservation (which promotions stacked to 0.733 of Standard) and the P11 26 Dec-3 Jan record touched 22 Dec 20:52 (Smoobu); the cancelled P12 20-28 Dec (fee or payout); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans | channel §12: P11 paid 0.844 of Smoobu, 0.733 of Standard, £71.72 net per £100; no Booking.com booking since 21 Dec | Not quantified | Corentin | 2026-12-28 |
| 29 | SEG P11 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 29 / 30 / 31 Dec / 1 Jan £667 / £607 / £681 / £605; P11 25 Dec £195.** | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §12: **0 of 5** (WAF 07:04:19Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-28 |
| 30 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-28 |
| 31 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried | **£260.30 at stake (not verified)** | Corentin | 2026-12-28 |
| 32 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-28 |
| 33 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (fifteenth day); 250 not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 10-13 Jan P22, 15-18 Jan P0 at 270 with DSOs; +28.0% vs P50 £211 | Not quantified | Corentin | 2026-12-28 |
| 34 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (live: 3-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; **7-21 Feb min 4**, 16 open nights at min 4 inside two months; half term 15-18 Feb not offered, comp median £245.34 (n 10); at min 3 the card would be about P50 / +1.1%, estimate). 7 Jan and 30 Jan are unsellable arrivals (row 20). | `policy.json`; PriceLabs 3547481 | pricelabs M4; comp-west | Not quantified | Corentin | 2026-12-28 |
| 35 | P06 P13 P20 | **t-p06-review-2711 / t-p13-review-2311 / a-p20-conversion.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)** and **3090701 4.46 (13)** (review gaps now -3 / -4); read **P20's sixth review (5.0 from 6)**; send review requests after the December stays. | Airbnb > Reviews | comp-central / comp-west: comp medians 4.675 / 4.76 / 4.705 | Not quantified | Corentin | 2026-12-28 |
| 36 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 4) | Corentin | 2026-12-28 |
| 37 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? **New evidence:** the P05 29 Apr-8 May booking paid 0.7225, which fits neither (12% would give 0.748; 10% from 5 nights x weekly x 0.9 would give 0.689), but fits a hidden early-bird 15% (row 4). | Airbnb P05 > Discounts; Smoobu > Channel Manager > Airbnb > 3166592 | channel §1: 0.7225 = 0.85 x 0.85 to the penny; comp-central's 0.689 fit rests on a double-counted cleaning fee (conflict 2) | carried per stay; -£673.98 on this booking (inside row 4) | Corentin | 2026-12-28 |
| 38 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 4, confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 19 of 19 cards fit 0.765 / 0.900 + £150 | About £87 per 5-night stay (carried) | Corentin | 2026-12-28 |
| 39 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0% (per night within 28 days; it took £88.13 off the 15-18 Jan booking). | Airbnb > 1657859794156786222 > Discounts | channel §1: 1657 4-7 / 12-15 / 19-22 Jan 0.765; booking 15-18 Jan 0.765 | **£244.33 realised** (carried) | Corentin | 2026-12-28 |
| 40 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, 303 days): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M5 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-28 |
| 41 | Portfolio | **t-comps.** No replacement today (all pages HTTP 200); P09 49956451 / 52679401 (fifth day) and P15 1528442618668335413 unpriced (no inventory, not replaced). Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-west; comp-east; comp-central; kpi_pack RGI null | Not quantified | Corentin / comp agents | 2026-12-28 |
| 42 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-reyhan-1312 (P05 base 580: first stay made at it; record), t-p20-delivery, a-p04-monthly, a-amenities, a-tidy (P04 calendar, P12 check, pack timing), a-titles, t-p05-0609, t-p13-commission, t-unmapped:** carried questions (see JSON for today's status). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried; occupancy (P05 580); pricelabs H4, M5 (a-tidy) | Not quantified | Corentin | 2026-12-28 |

- **a-tidy gains:** PriceLabs P04 calendar does not hold the 15-18 Jan booking (15-17 Jan open; `occupancy_next_30` 37% understated); kpi_pack P12 check still says "no PriceLabs prices pulled" (prices.csv has 60 P12 rows); the pack was built before market / comps / channel_checks were written; Smoobu pagination fault day 29; `booked_price` moved on 45 of 51 window nights; P13 rate-leak line still leaves out 3090701; SEG / EW13 / EW19 still not in `id_map` / `reservations.csv`; seven `pricelabs_other` ids in `id_map` no longer exist in PriceLabs.

## Top 5 for today
1. **Close the double booking now: block 2-4 Jan and 15-18 Jan on the unsynced Barking listing 1455** (day 56; it sells over two paid stays, both sections found it bookable), then unlist or map it.
2. **Decide the critical items:** P12 day 22 (cut again: 24-25 Dec -20%, 2-9 Jan -10%; continues or close); **P06: PriceLabs now prices 4-30 Jan at the £200 floor on 12 nights** (confirm and state the floor, or revert); read the Airbnb rules behind 0.765 / 0.7225 / 0.68 (day 57; today's two bookings lost £762.11); set both P13 Monthly discounts to 20%.
3. **Scott Ellis NYE (arrival in 4 days, no Airbnb booking for 26 days): one call, 29 Dec -5%, 31 Dec +2%, 1 Jan -3%, hold 30 Dec and 2 Jan (£2,738 -> about £2,798, inside the 3-BR P75), Booking Recency off today.** The 20% offer is your separate call; do not stack.
4. **Reyhan's saves (a-reyhan-2312): confirm or revert all 12 of 24 Dec; EW13 26 Dec min 2 and 28 Dec min 1 (fourth day; keep the -12%); P11 3-7 Jan back to -5%, 30 Jan min 2 / 31 Jan min 1; P20 26 Dec block (tomorrow).** Ask PriceLabs what schedules the 07:16Z job (a login question is in the run summary).
5. **Undo the PriceLabs discounts the comps reject:** P04 January +5% / 0% (+£255 / +£189; the 15-18 Jan sale at P33 strengthens it) and February -2% / +5% on 18-20 Feb; SEG 24 Jan-16 Feb +5% (+£602); P05 January 0% (+£350) and Valentine +10% (+£196); P20 3-7 / 16-21 Jan 0%, 22-26 Jan -4%, 27 Jan 0% (+£303); EW13 February 0% (+£102); P11 February +3% (+£102); P13 10-20 Jan (twins distinct); half term P05 17-18 Feb and P13 15-16 / 20 Feb.


## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (channel §1, §7; comp-west 19 of 19 card fits):
    - **0.765** with every night inside 28 days (the P04 15-18 Jan booking paid exactly this);
    - **per night** on a stay that crosses the 28-day line (P05 22-25 Jan 0.852);
    - **0.900** at lead 29-60;
    - **0.7225 at lead 126 on a 9-night stay (new: weekly 15% x a second 15%; the hidden 0.9 is not in it)**;
    - **0.850 at lead 0** (P06, P12);
    - **0.720** Scott Ellis and both Eagle Wharf flats (hidden 0.9 x Special offer 20%);
    - **0.680** paid on the EW long stays;
    - **0.750** on P13 28-night stays on both listings (Monthly 25%).
  - **Owner net per £100 Smoobu** (channel §9): Airbnb model £84.50; observed £76.05 / £64.64 / £60.84 at 0.900 / 0.765 / 0.720; **P05 long-lead booking £61.05**; EW long stays £57.46; Booking.com model £97.75, paid on P11 1-7 Feb £71.72; Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, weekly stays at exactly 0.85 and monthly at 0.80, by 2026-12-31** (rows 4, 14, 21, 37-39).
- **Engine-side and manual discounts (your direction).**
  - Overnight, with no setting change, the engine took **about £623** off open nights (SEG -£275, P13 -£146, P12 -£89, P06 -£80, P11 -£20, P20 -£13; +£119 of rises). Reyhan's 24 Dec saves cut a further **£83 on SEG NYE, £87 on P06 25 Dec, £28 on P12 6-9 Jan, £20 on P12 25 Dec, £21 on P11 3-7 Jan and £46 on P11 25 Dec**, plus EW13 24-26 Dec -12%.
  - **Live PriceLabs cuts:** -20% P12 24-25 Dec; -18% P06 24-25 Dec; -12% EW13 24-26 Dec; -10% P04 4-31 Jan, P20 3-7 Jan, P12 2-9 Jan; -8% P05 4-9 / 12-31 Jan, P13 3-7 / 10-14 Jan, P20 15-27 Jan, SEG 29-30 Dec and 1-2 Jan, P11 3-7 Jan; -5% P04 1-22 Feb, P11 8-14 Jan, P13 15-20 Jan, P12 10-20 Jan; -4% SEG 4 Jan-28 Feb; -3% EW13 8-28 Feb, P12 26-27 Dec; -2% P11 15 Jan-28 Feb and 24-25 Dec, P05 / P20 February, EW13 27-28 Dec. Booking Recency ON on SEG; Booking Recency (custom) -5% seen on P06.
  - **KPI:** open-night price lost with no recorded reason. **Target:** only your recorded overrides, Market Driven bands and recency off, by 2026-12-31 (rows 7-19).
- **Mid-term (28+ nights) pipeline.**
  - EW sold 87 nights into N1's softest month (February now **-11.3 vs STLY**).
  - The same holes exist on **P04 4-14 / 18-31 Jan (Barking January 8.8-10.4%), P11 3-23 Jan (21 open n), P13 January (21 open n), P05 21-28 Jan**, and **P06 4-30 Jan if confirmed (27 n; on Airbnb at 0.765 including the weekly line)**.
  - **Play:** once row 4 stops the inside-28-days and early-bird layers and row 14 sets both P13 Monthly discounts to 20%, keep the policy monthly 20% visible and add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on P04 or P13 by 2027-01-15.
  - 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.**
  - **No booking since the P11 1-7 Feb stay (21 Dec).** Since 24 Oct: 36 bookings / 19 confirmed / 17 cancelled (unchanged).
  - The P11 booking showed the stack cancels the +15% markup and more (0.733 of Standard, below the 1/1.15 = 0.870 break-even). Policy keeps the promotions. **The play is the extranet breakdown** (row 28). On paid stays the P11 Booking.com stay (£71.72 net per £100) still beats both new Airbnb bookings (£64.64 and £61.05).
  - **Target:** cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 27-29).
- **Distribution.** Nights offered that are not ours or not sellable:
  - **1455 sells two booked stays (2-3 Jan and 15-17 Jan) and takes 2-night stays (row 1)**;
  - P12: 51 open nights on Airbnb (13 of 20 stays bookable), still being cut by hand (row 2);
  - **P06: 4-30 Jan unconfirmed, live on Airbnb, now priced at the floor on 12 nights (row 3)**;
  - **unsellable arrivals** (row 20): P11 30-31 Jan; EW13 28 Dec; SEG 2 Jan; P20 7 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; policy / numbers only: **P04 13-14 Jan (new)**, P12 27 Dec, P06 26 Dec and 29-30 Jan;
  - EW13 26 Dec 2-night stays blocked by min 3 (row 5);
  - P20 26 Dec (tomorrow) closed by an unexplained block (row 18).
  - **Target: 0 by 2026-12-28.**
- **Airbnb monitoring** (made in the last 14 days vs the 14 before, mapped; channel §11): **5 / 30 n / £212.08 per n vs 8 / 43 / £199.42.** The rise is mix (one 9-night April P05 stay at £424 / n). **Excluding P05: £121.11 vs £178.28 per night (-32.1%).** P04's new 15-18 Jan stay is the lowest at £95.62 / n. Scott Ellis none for 26 days. Unsynced 1455: NOT CHECKED (its bookings are not in Smoobu).
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median.
  - **Today:** SEG NYE P17 / -33% band (kept n 0, rated n 0-1); SEG late January / February P0 kept (-29% to -41%); EW13 Christmas P0-P50 kept (fix-listing); EW13 3-4 Jan card £146.88 (under the floor); EW February P22-P33 kept; EW monthly sold at 0.68.
  - **Target:** -10% or better and no card under the floor, by 2026-12-31 (rows 5, 6, 10, 22). Then 3 reviews each by 2027-01-31.
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.80 (25) |
  | P13 3090701 / 3064856 | 4.46 (13) / 4.21 (14) | 4.76 (17) |
  | P06 | 4.36 (14) | 4.675 (36.5) |
  | P04 synced 1657 | 4.33 (12) | 4.83 (30) (unsynced 1455: 4.69 (26)) |
  | **P05** | **4.74 (43)** | 4.50 (17) |
  | **P20** | **5.0 (6)** | 4.705 (20) |
  | Scott Ellis | 0 reviews | 4.88 (36) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.81 (35.5) |

  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **The -0.15 quality cap binds** on P12, synced P04 and 3064856; 3090701 -0.12; P06 -0.126. **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its January reverts stop at 0% and 21-23 Jan holds (row 11). **P13's `recommend` is now fix-listing on every stay: the rating gap, not price, is what the tool says to fix.**
  - **Fixes:** read and answer the recent reviews (row 35); map 1455 to keep its 26 reviews (row 1); send review requests after the December stays (P13, P04, EW13, P06, P05, P11, P20, EW19 from 30 Dec).
  - **Target:** P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - EW13's Christmas gap is 0 reviews plus min 3 (fix-listing on all 12 readings; row 5). P11 January and P13 every stay are fix-listing in `recommend`.
  - P13: twin visibility rotation continues (3090701 missing 5-7 and 10-13 Jan, 3064856 missing 16-19 Jan; cause NOT CHECKED), and the OBA prices the twins apart (row 25). No lift / view amenity is listed (a-amenities).
  - P20: capacity 6 vs policy 4 (row 24); P04 / P20 February weekends not offered at min 4 (rows 9, 34).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60** (occupancy; mapped and unmapped).
  - **Min 4+ on open nights inside 2 months** (pricelabs M4): **P04 22 (1-22 Feb; row 9)**, P20 16, SEG 14, P05 13, **P06 11 (new)**, P13 9 each, EW13 4.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). **Target:** 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £71.72 on the P11 Booking.com stay and £61.05-£64.64 on today's two Airbnb bookings.
- **Event compression** (market §3-§4).
  - **Missed compression** (verified event + compressed night + our price at or below its fortnight): **£64.0 over 15 unit-nights** (yesterday £49.1 / 11; like-for-like on method, but the window and event list changed). Largest: **P20 27 Jan £10.7 (row 12 prices it), P11 12 Jan Masters £9.6 (noted), P05 14 Feb £8.9 (row 13), P13 3064856 20 Feb £8.4 (row 16)**, P04 13 Jan EAG360 £5.3 (row 9).
  - **Half term (same test): £102.4 over 12 unit-nights** (yesterday £141.1 / 16); rows 9, 13, 16 price the compressed ones.
  - **Next (verified 25 Dec):** darts R3-R4 27-30 Dec (priced over F); **NYE (NW8 73.2 vs 54.4, +4.7 vs STLY, still filling; SEG +£105.5 over F; row 6)**; darts QF / SF 1-2 Jan and Arsenal v Ipswich 2 Jan; darts final 3 Jan; **Masters snooker, Alexandra Palace 10-17 Jan (new)**; EAG360 ExCeL 12-14 Jan; O2 15-16 Jan; MegaCon / Arsenal 23 Jan; Genomics / Arsenal v Sabah 27 Jan; Cisco Live 8-12 Feb; half term 15-19 Feb; Charli XCX O2 19-20 Feb; England v Italy 20 Feb.
  - **Conflicts:** Jack Whitehall O2 30 or 31 Jan (new conflict); Arsenal v Brentford 19:30 vs 19:15; Arsenal v Fulham 12:30 or 20:00. UNVERIFIED events dropped (Lunar New Year, UCL knockouts).
  - **Market overnight:** P50 flat to down £0-£7; NYE picked up +1.1 to +1.7 points in a day; **Barking 18-20 Feb +1.2-1.3 more**; N1 February -11.3 vs STLY.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (25 Nov-24 Dec, 14 units) | **36.0%** (151 n; 24 Dec 36.4%, 153 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£224.44** (24 Dec £223.29) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£80.69** (24 Dec £81.34) | £129 | 2026-12-31 |
| Revenue, last 30 | **£33,890.20** (151 n; window roll: 24 Nov out 6 n / £1,407.82, 24 Dec in 4 n / £1,134.00) | - | - |
| Last 365 | **2,323 n / £439,017.08** / 49.0%, ADR £188.99, RevPAR £92.52 (24 Dec 2,323 / £438,545.53 / 49.0% / £188.78 / £92.42) | - | - |
| Booked next 30 (Smoobu, occupancy) | **34.4%** (72/209, £18,867.22) handback-aware (24 Dec 34.9%); continuing **33.9% (81/239, £20,720.29)** | each unit at least market + 10 pts | 2026-12-31 |
| Booked next 60 (Smoobu) | **23.7%** (94/396, £23,484.57; 24 Dec 23.9%); continuing **22.6% (103/456, £25,337.64)** | at least market + 10 pts | 2026-12-31 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£262.04 / £90.27**; next 60 £249.84 / £59.30 | RevPAR up with occupancy held | 2026-12-31 |
| Pickup | **+2 bookings / +12 n / +£4,105.99 room since 24 Dec (first since 21 Dec), no cancellation**; 7-day **4 bookings / 21 n / £5,283.94** | at least 10 bookings a week, net positive | 2026-12-30 |
| P04 forward | **43.3% (13/30), Soft** vs market 21% (PriceLabs 37% excludes the sale) | 60%+ | 2026-12-31 |
| P05 forward | **60.0% (18/30)** vs 39% (on the 60% line) | 65%+ | 2026-12-31 |
| P11 forward | **26.7% (8/30), Soft** vs 34%; next 60 23.3%; pace 30 **-44.7%** (STLY incomplete) | at least market + 10 pts | 2026-12-31 |
| P13 forward | **30.0% (9/30), Soft** vs 32%; 15-18 Jan P0 (ninth day); pace -11.6% | 3-21 Jan at least market + 10 pts | 2026-12-31 |
| P20 forward | **55.2% (16/29), Soft** vs 28% (26 Dec blocked) | 60%+ at ADR not below P25 | 2026-12-31 |
| P06 (reopened) | **8/30 = 26.7%** vs market 38%; 4-30 Jan priced at £5,642, 12 nights at the £200 floor; unconfirmed | decision recorded | 2026-12-25 |
| Scott Ellis forward (unmapped) | **83.3% (25/30)** vs NW8 35%; NYE £2,738 open (card £1,971.36) | NYE sold at about £2,798 | 2026-12-29 |
| Eagle Wharf forward (unmapped) | **EW13 83.3% (25/30); EW19 96.7% (29/30)** | EW13 26-28 Dec run sold | 2026-12-28 |
| Lapsed unsold | 24 Dec: mapped P06 £226, P11 £156, P14 £565; continuing P12 £210; unmapped EW13 £202. Tonight open: EW13 £205 (min 3), P06 £233 (min 2, numbers only), P11 £169 (unsellable), P14 £565; P12 £212 (continuing, min 3) | 0 avoidable | 2026-12-26 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -45.9% (30 d)** | decision recorded | 2026-12-25 |
| 18 Oct raised flats, net since rise | **+97 n / +£24,445.57 continuing; +87 / +£22,403.47 handback-aware** (+9 / +£3,819.12 today, P05); like-for-like +53 / +£14,447.80 and +63 / +£16,489.90; P04 +63 / +£7,725.28; P13 +31 / +£4,992.51; unraised +70 / +£12,699.57 | positive without P05 | 2026-12-31 |
| Booking.com since 24 Oct | **36 / 19 / 17** (unchanged) | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com paid vs Smoobu | **P11 1-7 Feb 0.844 (0.733 of Standard)** | size recorded per promotion | 2026-12-28 |
| Booking.com markup applied | **NOT CHECKED (WAF 07:04:19Z); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-28 |
| Airbnb hidden layers | **£6,754.97 confirmed / £9,353.83 incl. estimates (+£762.11 today), day 57**; 13 of 14 post-21 Oct bookings below policy; new tier 0.7225 at lead 126 | 1.00x before visible discounts; weekly 0.85; monthly 0.80 | 2026-12-31 |
| P13 Monthly discount | **25% on both listings** (fifth day on 3090701) | 20% (policy) | 2026-12-25 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-28 |
| Engine cuts with no setting change (overnight) | **about £623** (SEG -£275, P13 -£146, P12 -£89, P06 -£80, P11 -£20, P20 -£13) | £0 (Market Driven, recency off) | 2026-12-31 |
| Manual cuts saved 24 Dec (a-reyhan-2312) | **12 saves**: P06 25 Dec -£87, SEG -£83, P11 25 Dec -£46, P12 6-9 Jan -£28, P11 3-7 Jan -£21, P12 25 Dec -£20; EW13 -12% | each confirmed or reverted | 2026-12-25 |
| PriceLabs refresh | **t-pl-push-1811 day 38: 19/19 under 24 h at 07:00Z; interval 18/19 (P11 30h47m)**; wave (a) unlogged (~23h16m job); read test against our reads | rule decided; trigger explained; 3 clean mornings | 2026-12-28 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights differ by more than £2** (incl. P06 4-30 Jan); 3090701 / SEG / EW unverifiable; **P04 15-17 Jan booked in Smoobu, open in PriceLabs** | 0 | daily |
| P13 twins distinct | **Identical on 10-21 Jan; £27-£29 apart on 3-8 Jan (OBA)**; row 17 makes them distinct on every changed night | always different (policy) | 2026-12-28 |
| Unsellable nights (next 60) | **0 orphans; 10 unsellable arrivals outside policy / numbers-only nights** (+ P04 13-14 Jan, policy) | 0 outside policy | 2026-12-28 |
| Barking two-listing risk | **1455 sells booked 2-3 Jan and 15-17 Jan and takes 2-night stays (day 56; two sections agree)** | 0 | 2026-12-25 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-31 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P17 / -33% band; SEG late January P0 kept; EW13 Christmas P0-P50 kept; EW13 3-4 Jan card £146.88 (< floor); EW February P22-P33 kept; EW monthly 0.68** | -10% or better; no card under the floor | 2026-12-31 |
| Missed compression | **£64.0 / 15 unit-nights**; half term £102.4 / 12 | under 5 nights and under £30 | 2026-12-31 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-31; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.83; P20 5.0 (6); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 07:04:19Z; not retried, not bypassed). Unverified: the promotions behind P11's 0.733 of Standard, Scott Ellis bookability, Standard vs Smoobu (+15%), plan minimums and fees, whether P04 15-17 Jan and P06 4-30 Jan show correctly. Source: Booking.com extranet > Reservations and Room 1770470801 rate plans (rows 27-29).
2. **Schedule of the ~23h16m morning job** (24 Dec 07:16:27-07:26:32Z, + P20 08:10:52Z, and the 23 Dec 08:00Z / 22 Dec 18:38Z waves): UNKNOWN. `get_user_logs` does not list Sync Now / Refresh All. Today's test ended at 07:04:17Z, before 07:16Z, so whether the job repeated today is UNSEEN. Source: PriceLabs support (row 8).
3. **P06:** who moved the Smoobu block on 23 Dec (16:33:57 Smoobu): NOT CHECKED. What changed on the 27 Dec-4 Jan record touched 24 Dec 17:50:20 (Smoobu): NOT CHECKED. Booking.com status of 4-30 Jan: NOT CHECKED. Source: Smoobu activity / you; Booking.com extranet (row 3).
4. **P05 29 Apr-8 May second 15%:** which rule made 0.85 x 0.85 (early-bird 60+ fits; inference). Source: Airbnb > Reservations > price details for that stay; Smoobu > Channel Manager > Airbnb > 3166592 > Default pricing rules (rows 4, 37).
5. **P04 15-17 Jan in PriceLabs:** still open after the sale (last refresh 24 Dec 07:17:50Z). Whether the next refresh picks it up, and which system `prices.csv` `available` comes from: UNKNOWN. Source: PriceLabs 3562176 calendar after the next refresh (row 1, a-tidy).
6. **Other authors not in the data:** who changed P13 3090701 Monthly 20% -> 25%; who created the P20 26 Dec Smoobu block; whether anyone besides Reyhan uses the PriceLabs login (today one IP address). Source: Airbnb host activity; Smoobu activity; PriceLabs account users / you (rows 7, 8, 14, 18).
7. **Engine causes:** `reason` was pulled only on SEG 29 Dec-2 Jan and 30 Dec, EW13 26-28 Dec, P06 15 Jan and P13 3 Jan (both twins). SEG's February -£275, P12 -£89, EW13 27-28 Dec rise (+£15 / +£17), and the lead-14 / lead-29 steps are NOT CHECKED (inference). That the P13 OBA split comes from Booked vs Blocked on the twins is an inference. Source: PriceLabs `get_listing_prices` with `reason`; Customizations (row 19).
8. **1455:** checkout step not run (client-side widget), so bookability is NOT VERIFIED; its fees, its own bookings (not in Smoobu) and why 1-4 Jan is not returned: NOT CHECKED. Source: Airbnb host 551951609 > 1455 calendar (a one-line screenshot of 2-5 and 15-18 Jan settles it) (row 1).
9. **EW long stays and the Airbnb layer:** no open EW 28-night run to reproduce the 0.68; EW19's -£1,183.20 is an estimate; the 0.765 / 0.852 / 0.900 / 0.850 / 0.7225 tiers are inferred from exact fits, not read as settings. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb > Default pricing rules (row 4).
10. **Refresh:** `last_date_pushed` keeps only the latest push, so the P11 interval fail (30h47m) is an upper bound and P11 may have been in wave (a) unseen. Whether the Vrbo copies are live: NOT CHECKED. Source: PriceLabs > Account > Sync settings; Vrbo host dashboard (rows 8, 40).
11. **P12:** owner agreement on the handback date; Booking.com and Vrbo status; the same-day card (about £252 vs £212 room, inference). All NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (row 2).
12. **Vrbo** (proxy refused, 403), **Agoda** (not tried) and **Direct** (no URL): NOT CHECKED. The Vrbo +8% and Direct -10% figures are unconfirmed defaults.
13. **Comps:** SEG rated n 0-1 and kept n 0 on NYE (survivor bias); EW13 25-29 Dec kept n 1-2; P20 26 Dec like-for-like n 0 (21st day); P05 kept n 1-5 (Valentine n 2); P04 16-20 Feb comp n 1 (band used); P12 Christmas comp n 0-1. One P20 comp's flat -£90 per stay is read as a fee change (inference). P09 49956451 / 52679401 and P15 1528442618668335413 unpriced.
14. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace is usable only for P11, P12 (continuing) and P13, where STLY is incomplete.
15. **Events:** search-result summaries from official domains; pdc.tv, london.gov.uk and sixnationsrugby.com could not be fetched directly (outside the network allowlist); no attendance figures. Conflicts: Jack Whitehall 30 vs 31 Jan; Arsenal v Brentford 19:30 vs 19:15; Arsenal v Fulham 12:30 or 20:00; England v France kick-off TBC. UNVERIFIED events dropped.
16. **Tonight's prices:** `prices.csv` starts 26 Dec; 25 Dec prices come from Smoobu (occupancy, channel) and live PriceLabs reads (P12, EW13, P06, P11, P14 only). The 180-night floor / ceiling share is NOT CHECKED (60-night files).
17. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped).
18. **Process note:** the PriceLabs auditor sent two read-only `get_user_logs` calls (group and account) **in one message at 06:59:38-06:59:39Z**, breaching the one-call-per-message rule. Every other PriceLabs call by every agent went alone, and no write, sync or refresh was made.
19. **Data hygiene:** kpi_pack `missing` lists market / comps / channel_checks as "empty" (the pack was built before those files were written); P12 check still says "no PriceLabs prices pulled" (prices.csv has 60 P12 rows); `booked_price` moved on 45 of 51 window nights; Smoobu pagination fault day 29; the Smoobu UTC+1 offset rests on one record (a-tidy).

```json
{
 "scoreboard": {
  "note": "25 Dec 2026. Last 30 nights = 25 Nov-24 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 153 - 6 + 4 = 151; £34,164.01 - £1,407.82 + £1,134.00 = £33,890.19, pack £33,890.20). Last 365 from kpi_pack portfolio_last365 (2,323 - 3 + 3 = 2,323; £438,545.53 - £547.46 + £1,019.00 = £439,017.07, pack £439,017.08; P04 null in pack). Forward and pickup from occupancy.md (live Smoobu, 25 Dec-23 Jan / 22 Feb), handback-aware per policy, continuing-P12 view alongside; next 30 73 - 4 + 3 = 72 nights; £19,714.35 - £1,134.00 + £286.87 = £18,867.22. total_gbp is room only (Smoobu basePrice); cleaning is on top. Pickup +2 bookings / +12 n / +£4,105.99 (first since 21 Dec). Scott Ellis and Eagle Wharf are unmapped and not counted. Hidden-layer ledger from channel.md. Refresh from the pricelabs push table. Engine moves from occupancy (sums) and pricelabs / market (causes). Missed compression from market §4. Booking.com live NOT CHECKED (WAF). RGI unknown: no comp occupancy. Clock UTC (Z); Smoobu times marked (Smoobu), which appears to run at UTC+1 on one record.",
  "items": [
   {
    "label": "Occupancy, last 30 (25 Nov-24 Dec, 14 units)",
    "value": "36.0% (151 n; 24 Dec 36.4%, 153 n)"
   },
   {
    "label": "ADR, last 30",
    "value": "£224.44 (24 Dec £223.29)"
   },
   {
    "label": "RevPAR, last 30",
    "value": "£80.69 (24 Dec £81.34)"
   },
   {
    "label": "Revenue, last 30",
    "value": "£33,890.20 (151 n; window roll: 24 Nov out 6 n / £1,407.82, 24 Dec in 4 n / £1,134.00)"
   },
   {
    "label": "Last 365",
    "value": "2,323 n / £439,017.08 / 49.0%, ADR £188.99, RevPAR £92.52 (24 Dec 2,323 / £438,545.53 / 49.0% / £188.78 / £92.42)"
   },
   {
    "label": "Booked next 30 (Smoobu, occupancy)",
    "value": "34.4% (72/209, £18,867.22) handback-aware (24 Dec 34.9%); continuing 33.9% (81/239, £20,720.29)"
   },
   {
    "label": "Booked next 60 (Smoobu)",
    "value": "23.7% (94/396, £23,484.57; 24 Dec 23.9%); continuing 22.6% (103/456, £25,337.64)"
   },
   {
    "label": "Forward ADR / RevPAR on the books (next 30, handback-aware)",
    "value": "£262.04 / £90.27; next 60 £249.84 / £59.30"
   },
   {
    "label": "Pickup",
    "value": "+2 bookings / +12 n / +£4,105.99 room since 24 Dec (first since 21 Dec), no cancellation; 7-day 4 bookings / 21 n / £5,283.94"
   },
   {
    "label": "P04 forward",
    "value": "43.3% (13/30), Soft vs market 21% (PriceLabs 37% excludes the sale)"
   },
   {
    "label": "P05 forward",
    "value": "60.0% (18/30) vs 39% (on the 60% line)"
   },
   {
    "label": "P11 forward",
    "value": "26.7% (8/30), Soft vs 34%; next 60 23.3%; pace 30 -44.7% (STLY incomplete)"
   },
   {
    "label": "P13 forward",
    "value": "30.0% (9/30), Soft vs 32%; 15-18 Jan P0 (ninth day); pace -11.6%"
   },
   {
    "label": "P20 forward",
    "value": "55.2% (16/29), Soft vs 28% (26 Dec blocked)"
   },
   {
    "label": "P06 (reopened)",
    "value": "8/30 = 26.7% vs market 38%; 4-30 Jan priced at £5,642, 12 nights at the £200 floor; unconfirmed"
   },
   {
    "label": "Scott Ellis forward (unmapped)",
    "value": "83.3% (25/30) vs NW8 35%; NYE £2,738 open (card £1,971.36)"
   },
   {
    "label": "Eagle Wharf forward (unmapped)",
    "value": "EW13 83.3% (25/30); EW19 96.7% (29/30)"
   },
   {
    "label": "Lapsed unsold",
    "value": "24 Dec: mapped P06 £226, P11 £156, P14 £565; continuing P12 £210; unmapped EW13 £202. Tonight open: EW13 £205 (min 3), P06 £233 (min 2, numbers only), P11 £169 (unsellable), P14 £565; P12 £212 (continuing, min 3)"
   },
   {
    "label": "P12 pace vs STLY",
    "value": "handback-aware: no inventory; continuing -45.9% (30 d)"
   },
   {
    "label": "18 Oct raised flats, net since rise",
    "value": "+97 n / +£24,445.57 continuing; +87 / +£22,403.47 handback-aware (+9 / +£3,819.12 today, P05); like-for-like +53 / +£14,447.80 and +63 / +£16,489.90; P04 +63 / +£7,725.28; P13 +31 / +£4,992.51; unraised +70 / +£12,699.57"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "36 / 19 / 17 (unchanged)"
   },
   {
    "label": "Booking.com paid vs Smoobu",
    "value": "P11 1-7 Feb 0.844 (0.733 of Standard)"
   },
   {
    "label": "Booking.com markup applied",
    "value": "NOT CHECKED (WAF 07:04:19Z); 0 of 5 evidenced"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£6,754.97 confirmed / £9,353.83 incl. estimates (+£762.11 today), day 57; 13 of 14 post-21 Oct bookings below policy; new tier 0.7225 at lead 126"
   },
   {
    "label": "P13 Monthly discount",
    "value": "25% on both listings (fifth day on 3090701)"
   },
   {
    "label": "Airbnb gaps beyond the public card",
    "value": "£1,637.68 (partly estimates; carried)"
   },
   {
    "label": "Engine cuts with no setting change (overnight)",
    "value": "about £623 (SEG -£275, P13 -£146, P12 -£89, P06 -£80, P11 -£20, P20 -£13)"
   },
   {
    "label": "Manual cuts saved 24 Dec (a-reyhan-2312)",
    "value": "12 saves: P06 25 Dec -£87, SEG -£83, P11 25 Dec -£46, P12 6-9 Jan -£28, P11 3-7 Jan -£21, P12 25 Dec -£20; EW13 -12%"
   },
   {
    "label": "PriceLabs refresh",
    "value": "t-pl-push-1811 day 38: 19/19 under 24 h at 07:00Z; interval 18/19 (P11 30h47m); wave (a) unlogged (~23h16m job); read test against our reads"
   },
   {
    "label": "PriceLabs = Smoobu (mapped open nights)",
    "value": "0 nights differ by more than £2 (incl. P06 4-30 Jan); 3090701 / SEG / EW unverifiable; P04 15-17 Jan booked in Smoobu, open in PriceLabs"
   },
   {
    "label": "P13 twins distinct",
    "value": "Identical on 10-21 Jan; £27-£29 apart on 3-8 Jan (OBA); row 17 makes them distinct on every changed night"
   },
   {
    "label": "Unsellable nights (next 60)",
    "value": "0 orphans; 10 unsellable arrivals outside policy / numbers-only nights (+ P04 13-14 Jan, policy)"
   },
   {
    "label": "Barking two-listing risk",
    "value": "1455 sells booked 2-3 Jan and 15-17 Jan and takes 2-night stays (day 56; two sections agree)"
   },
   {
    "label": "Unmapped live listings",
    "value": "3 (Scott Ellis; Eagle Wharf 13 / 19)"
   },
   {
    "label": "Eagle Wharf / SEG card vs like-for-like",
    "value": "SEG NYE P17 / -33% band; SEG late January P0 kept; EW13 Christmas P0-P50 kept; EW13 3-4 Jan card £146.88 (< floor); EW February P22-P33 kept; EW monthly 0.68"
   },
   {
    "label": "Missed compression",
    "value": "£64.0 / 15 unit-nights; half term £102.4 / 12"
   },
   {
    "label": "RGI",
    "value": "UNKNOWN (no comp occupancy; kpi_pack RGI null)"
   },
   {
    "label": "Rating (Airbnb, 9+ reviews)",
    "value": "4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.83; P20 5.0 (6); SEG / EW 0 reviews"
   },
   {
    "label": "Direct share",
    "value": "1.47% (carried)"
   },
   {
    "label": "Search placement (Booking.com, 24 Oct, policy)",
    "value": "P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured)"
   }
  ]
 },
 "actions": [
  {
   "id": "a-agoda-0112",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 42): before Agoda goes live, size its commission against the Booking.com net",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 57 (row 4): two new Airbnb bookings below policy: P04 15-18 Jan room £286.87 = 0.765 x £375 (-£88.13); P05 29 Apr-8 May £3,819.12 = 0.7225 x £5,286 (-£673.98 vs weekly 15%; second 15% fits the Smoobu early-bird 60+ rule, inference). Ledger £6,754.97 confirmed (+£762.11) / £9,353.83 incl. estimates; 13 of 14 post-21 Oct bookings below policy. Read breakdowns and Smoobu Default pricing rules, then remove hidden layers; change nothing until read",
   "gbp": 6754.97
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Updated 25 Dec (row 42): free Airbnb fixes (lift P13 / P04 / P12; view / balcony); P13 twin rotation (3090701 missing 5-7 and 10-13 Jan, 3064856 missing 16-19 Jan; cause NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 28): since 24 Oct 36 bookings / 19 confirmed / 17 cancelled; read the cancelled P12 20-28 Dec record (fee or payout)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 42): deadline passed (20 Nov); no decision recorded",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 25 Dec (row 15): no cut removed; new or deeper cuts on P11, P12, P06, SEG, EW13 (a-reyhan-2312). P11 3-7 Jan -8% -> -5% (£747 -> £772, +£25; fix-listing = no move, the cut is a move); 7-16 Feb -2% -> +3% (£1,959 -> £2,061, +£102). Expected £25 x 0.844 x 0.267 + £102 x 0.844 x 0.233 = £26",
   "gbp": 26
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 24 (rows 5, 22): EW13 24 and 25 Dec unsold; -12% recognised on soft nights (hold); still to do: 26 Dec min 2 and 28 Dec min 1, minimum price 150 -> 165 on both, end the 20% offer (your call; EW13 3-4 Jan card £146.88, £3.12 under the floor), map 3593000 / 3593001",
   "gbp": null
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 42): extra-guest fees carried (P04 £120, P06 £80, P20 +£40 at 6 guests)",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 25 Dec (row 9): the 15-18 Jan sale at P33 / -28.6% strengthens the call. DSO 4-14 Jan and 18 Jan -10% -> +5% (12 n £1,537 -> £1,792, +£255); 19-31 Jan -10% -> 0% (13 n £1,701 -> £1,890, +£189). Stated override stops at +5% / 0% (Barking January below STLY 10.4% vs 13.5%, 8.8% vs 12.0%; quality cap -0.15). Expected (£255 + £56) x 0.433 + £133 x 0.217 = £164",
   "gbp": 164
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 42): Booking.com Monthly-plan 28-night minimum not evidenced as enforced",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Updated 25 Dec (row 37): visible 12% early booking not in policy: yours, or 0%; the P05 29 Apr-8 May booking paid 0.7225, which fits a hidden early-bird 15% (row 4), not the visible 12%",
   "gbp": null
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 17 (row 3): PriceLabs-calendar part fixed: 4-30 Jan now priced as open, £7,738 -> £5,642, 12 of 27 nights at the £200 min (OBA -20%, Booking Recency (custom) -5%), every night under the 2-BR P25 (£236-£251); on Airbnb 4-7 Jan £482.71 (0.765 x £631). Block still from 31 Jan (23 Dec 16:33:57 Smoobu, author NOT CHECKED). (A) confirm, record and state the floor and whether OBA / recency act on these nights; confirm or revert Reyhan's 24-25 Dec -18%, or (B) revert. Numbers only",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 28): no Booking.com discount change proposed (policy); open the P11 1-7 Feb reservation to see which promotions stacked to 0.733 of Standard (0.844 of Smoobu, £71.72 net per £100)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 22, decide today (row 2): cut again by Reyhan 24 Dec: 24-25 Dec -12% -> -20% min 3 (14:57:30Z), new 2-9 Jan -10% (14:57:41Z); 25 Dec £232 -> £212 open, unsold; 6-9 Jan £807 -> £779; 51 open nights £10,481. (A) close everywhere except booked 28 Dec-5 Jan and Sync off on 2699998 / _386e..., or (B) update policy.handbacks.P12 and apply row 23",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (row 23): Christmas min-stay step moot (lapsed); 6-9 Jan -10% -> 0% (+£87; P0 / -20.1%, range +6% to +25%); 10-14 Jan -5% -> 0% (+£50); 26-28 Dec and from 15 Jan hold; market Mile End 5-9 Jan below STLY (noted)",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Fifteenth day (row 33): keep base 270 on both twins and record it; 250 not supported (10-13 Jan P22 and 15-18 Jan P0 at 270 with DSOs; +28.0% vs P50 £211)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Updated 25 Dec (row 25): record darts_override_24oct scope; P20 base 330 vs policy 350; P13 base 250 not in policy; new: the OBA prices the P13 twins as separate listings (3 Jan £167 vs £195)",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 35): 5.0 (6) vs comp median 4.705 (20); read and answer the sixth review; capacity question in t-p20-guests-1911",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 25 Dec (row 12): DSO 3-7 Jan -10% -> 0% (£1,056 -> £1,173), 16-21 Jan -8% -> 0% (£1,373 -> £1,494), 22-26 Jan -8% -> -4%, 27 Jan -8% -> 0% (Genomics / Arsenal v Sabah); comp-west 3-6 Jan P14 / -22.4%, 16-19 Jan P25 / -22.8%; market CW 3-6 Jan +8.0 to +2.9 vs STLY. List +£303. Expected (£117 + £121 + £11) x 0.765 x 0.552 + (£36 + £18) x 0.900 x 0.390 = £124",
   "gbp": 124
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Updated 25 Dec (row 18): P20 26 Dec (tomorrow) still Blocked in Smoobu and PriceLabs (£576, +100% min 1 DSO since 18 Nov; fifth day off Airbnb): say today whether intended; P05 29 Dec gap-blocker £2,154 (+300% min 1): confirm intent",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Updated 25 Dec (row 42): P05 base 580: first stay made at it (29 Apr-8 May, £424.35 / n room): record it; P04 base 200 vs your 220 and P20 330 vs 350: confirm or record (Base review)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 25 Dec (row 17): P13 15-18 Jan at P0 / -26.9% for a ninth day; 3064856 15-20 Jan -5% -> 0% (£1,018 -> £1,072), 3090701 -5% -> -1% (£1,018 -> £1,060), twins distinct; stated override of fix-listing (lead -6): moves only undo PriceLabs cuts and stay under the quality line. Expected £54 x 0.765 x 0.300 = £12",
   "gbp": 12
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Updated 25 Dec (rows 9, 12): P04 4-31 Jan -10% still live (row 9); P20 3-7 Jan -10% / 15-27 Jan -8% unchanged (row 12)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Updated 25 Dec (row 10): SEG 24 Jan-16 Feb -4% -> +5% (24 n £6,409 -> £7,011, +£602 on today's engine-lowered prices); comp-central P0 kept on every stay (-29% to -41%), 19 of 24 nights under the 3-bed P50; raise +10% supported. Expected £602 x 0.720 x 0.417 = £181. Other parts carried: P05 / P20 February -2% hold, P14 565 / 565, P20 min 180",
   "gbp": 181
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Fifth day, not reverted (rows 9, 11, 17): P05 4-9 and 24-28 Jan -8% -> 0% (£4,034 -> £4,384, +£350; 21-23 Jan hold); P04 1-17 Feb -5% -> -2% (+£77), 18-20 Feb -5% -> +5% (+£54), 1-22 Feb min 4 -> 3 confirm or revert; P13 10-14 Jan -8% -> -5% / -6% (twins distinct). Expected P05 £153 + P04 £28 + P13 £6 = £187 (upper bound)",
   "gbp": 187
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Fourth day, not applied (row 5): EW13 hold Christmas prices (recognise -12% on 24-26 Dec), 26 Dec min 3 -> 2 with 28 Dec min 2 -> 1 (confirm intent; min 3 saved four times); 28 Dec 0% idea withdrawn; EW13 8-28 Feb -3% -> 0% (8-22 Feb £3,254 -> £3,356, +£102); P11 30 Jan min 2 / 31 Jan min 1. Expected £102 x 0.720 x 0.667 = £49",
   "gbp": 49
  },
  {
   "id": "a-reyhan-2312",
   "status": "open",
   "prop": "P12 SEG EW13 P20 P06 P11",
   "priority": "high",
   "title": "Updated 25 Dec (row 7): 12 more saves on 24 Dec 14:57:30-15:01:59Z (one IP address), all deeper: P12 24-25 Dec -20% / 2-9 Jan -10%; P06 24-25 Dec -18%; SEG 29-30 Dec -8%; EW13 24-26 Dec -12% min 3; P11 3-7 Jan -8% (revert to -5%) and 24-25 Dec -2%; plus the 23 Dec P20 and SEG saves. Confirm or revert each; ask who else uses the login. Sized in rows 6, 12, 15",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 25 Dec: PriceLabs P04 calendar does not hold the 15-18 Jan booking (15-17 Jan open); kpi_pack P12 check still says no PriceLabs prices; pack built before market / comps / channel_checks; Smoobu pagination fault day 29; booked_price moved on 45 of 51 window nights; add SEG, EW13, EW19 to id_map / reservations.csv",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 42): titles for Barking and Camden; P05 Airbnb title",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 36): identified extra 15% £318.33 on P20 27 Dec-3 Jan; Flexible-test comparison overdue",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 28): P11 Booking.com 26 Dec-3 Jan record touched 22 Dec 20:52 (Smoobu): what changed NOT CHECKED (WAF)",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com WAF 07:04:19Z) (row 29): screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 29 / 30 / 31 Dec / 1 Jan £667 / £607 / £681 / £605; P11 25 Dec £195 (about £136.02 room, estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 28): not verified (WAF 07:04:19Z); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 42): P11 1-7 Feb commission £147.52 = 15.0% of £983.47 (room + cleaning); P04 15-18 Jan commission £66.48 = 15.5% of £428.87 (room + cleaning)",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 25 Dec (row 41): no replacement today (all pages HTTP 200); P09 49956451 / 52679401 unpriced (fifth day), P15 1528442618668335413 unpriced; enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 4): EW13 4 Jan-8 Feb 35 n £4,251.36 = 0.6800 of £6,252 (-£750.24 exact); EW19 31 Dec-21 Feb 52 n £6,704.80 (-£1,183.20 estimate); payouts fixed, arrivals in 10 and 6 days",
   "gbp": 750.24
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "Third day, not applied (row 16): P05 17-18 Feb -2% -> +3% (395 / 403 -> 415 / 424, +£41); P13 15-16 Feb +5% on both twins (+£36); 3064856 20 Feb +5% (188 -> 197, +£9). Expected £41 x 0.900 x 0.450 + (£18 + £9) x 0.900 x 0.150 = £20",
   "gbp": 20
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Updated 25 Dec, not applied (row 20): 0 orphans; min stay 1 on the last open night before a check-in: P11 30 Jan min 2 / 31 Jan min 1, EW13 28 Dec, SEG 2 Jan, P20 7 and 30 Jan, P05 11 Jan, 28 Jan, 5 Feb; P05 27 Jan min 3 -> 2; P04 13-14 Jan new (no change: policy 3-night rule); P11 25 Dec moot after tonight",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 40): Notting Hill Vrbo copy push on, last push 24 Feb 2026 (303 days): keep or remove",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 56, not fixed and wider (row 1): unsynced 1455 on sale over booked 2-3 Jan (2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64) and over the new booked 15-17 Jan (15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan £543.57 / £542.80 / £402.81 / £404.34 / £539.75); comp-east finds the same stays at £600 / £452 / £420 and £544 / £543 / £403 / £405 / £540 (rounding). Block 2-4 and 15-18 Jan on 1455 today, then unlist or map it to 3562176",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Updated 25 Dec (row 39): Barking 1657 Weekly 18% -> 15% (policy; £244.33 realised, carried); last-minute 15% within 28 days took £88.13 off the 15-18 Jan booking: keep and record, or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 42): St John's Wood 6-9 Nov paid 0.639x PriceLabs: send the price breakdown",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 25 Dec (row 21): check only: Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan (record touched 24 Dec 17:50:20 Smoobu); EW19 22 Dec; £1,637.68 beyond the public cards (partly estimates, inside a-airbnb-rules)",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 37): long stay 10% from 5 nights live; keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 34, stage 1 (row 13): DSO 13-16 Feb -2% -> +10% (£1,598 -> £1,794, +£196); comp-central 12-16 Feb £415.25 = P0 / -31% kept (n 2), P20 / -3% wider; market SJW 13 / 14 Feb +17.3 / +11.7 vs STLY, P05 14 Feb £8.9 under F. Expected £196 x 0.900 x 0.450 = £79",
   "gbp": 79
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 35): P06 4.36 (14) vs comp median 4.675; q -0.126",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 26): confirm Camden is not handed back and record it; gates the P11 moves (row 15)",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 32): payout on the cancelled 9-14 Dec stay and Standard terms NOT CHECKED (£863.61 at stake); your call on stricter terms inside 14 days",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 30): Booking.com 9-14 Dec stay, £502.80 for 5 n: open the reservation for 12-13 Dec price and any modification charge (about £345-£521 at stake, estimate)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 31): Airbnb 28 Nov-1 Dec reduced after check-out; check Earnings > Transaction history (£260.30 at stake, not verified)",
   "gbp": 260.3
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 42): Shepherd's Bush 12-16 Oct commission 26.3%: re-test",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 38): long stay 10% on 5+ nights on both twins: keep and record, or 0% (about £87 per 5-night stay)",
   "gbp": null
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 25 Dec (fifth day on 3090701) (row 14): Airbnb Monthly 25% on both P13 listings: 3-31 Jan -£236.00 (3064856) / -£241.90 (3090701) vs policy 20%; one flat, about £240 per 28-night stay, none on the books. Set both to 20%; ask who changed 3090701",
   "gbp": 236.0
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Updated 25 Dec (row 35): 3090701 4.46 (13), 3064856 4.21 (14) vs comp median 4.76 (17); review gaps -3 / -4; recommend now fix-listing on every stay; read and answer",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 42): delivery date (or cancelled) not given; update policy",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 37 (row 24): Airbnb capacity 6 vs policy max 4 guests: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 34): live 3-7 Jan min 2, 15-27 Jan min 3, 28-30 Jan min 2, 7-21 Feb min 4 (16 open nights at min 4 inside two months; half term 15-18 Feb not offered, comp median £245.34); 7 and 30 Jan unsellable arrivals: state the rule",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 25 Dec (row 19): SEG Booking Recency still ON (no recency line yet) -> off now; P06 15 Jan shows Booking Recency (custom) -5%; P13 twins split by OBA (-20% vs -6% on 3 Jan); about £623 of unlogged engine cuts on open nights overnight (SEG -£275, P13 -£146, P12 -£89, P06 -£80); OBA Market Driven and Orphan factor off on the listed flats",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 38 (row 8): 19/19 under 24 h at 07:00Z; interval 18/19 (P11 30h47m, upper bound). Wave (a) 24 Dec 07:16:27-07:26:32Z (+ P20 08:10:52Z) ran 23h16m after the 23 Dec wave in the same order, no save, 13 min after our last read (07:03:26.9Z), and pushed Vrbo copies we never read: a job, not our reads. Ask PriceLabs support what schedules it; PriceLabs login question for Corentin: see the run summary (not recorded in the repo).) gets its own login; state the rule",
   "gbp": null
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Cut further by Reyhan 24 Dec 15:00Z (row 6): NYE 29 Dec-2 Jan £2,821 -> £2,738 (29-30 Dec -8%). One call: 29 Dec -5% (599), 31 Dec +2% (604), 1 Jan -3% (555), hold 30 Dec (527) and 2 Jan (513) = about £2,798 (estimate), inside the 3-BR P75 (631 / 632 / 607 / 559 / 516); recency off today; offer separate, not stacked (0.18 x £2,738 x 0.833 = £411, alternative). Expected £60 x 0.720 x 0.833 = £36",
   "gbp": 36
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 27): NOT CHECKED (WAF 07:04:19Z): Scott Ellis Booking.com bookability and rate-plan restrictions",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1812",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 25 Dec (row 27): NOT CHECKED (Booking.com WAF 07:04:19Z); test 29 Dec-2 Jan, 2 adults, expected Standard £667 / £607 / £681 / £605; else read Room 1770470801 rate-plan restrictions",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 13 (row 27): every Scott Ellis Airbnb card = 0.720 x Smoobu + £165 per stay vs £150 cleaning elsewhere: find the extra £15",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Unchanged 25 Dec (row 42): connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04 P05",
   "title": "Two new Airbnb bookings made 24 Dec both below PriceLabs minus policy stay discounts: P04 15-18 Jan room £286.87 (basePrice; cleaning £142 separate) vs Smoobu/PriceLabs £375 = 0.765 (hidden 0.9 x Last-minute 15%), -£88.13; P05 29 Apr-8 May room £3,819.12 vs £5,286 = 0.7225 (weekly 15% x a second 15% at lead 126, fits Smoobu early-bird 60+ rule, inference) vs policy £4,493.10, -£673.98; a-airbnb-rules day 57 ledger £6,754.97 confirmed / £9,353.83 incl. estimates; 13 of 14 post-21 Oct Airbnb bookings below policy",
   "evidence": "Smoobu reservations + priceElements 2026-12-25T06:58:06Z; Smoobu rates 06:58:05Z; PriceLabs listing_data last_date_pushed 3562176 07:17:51Z / 3166592 07:24:09Z; get_listing_prices 3166592 (refreshed 2026-12-24T07:24:08Z); raw/prices_3562176.json"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Unsynced 1455 on sale over both booked windows: 2-5 Jan £599.41, 2-4 Jan £451.77, 3-5 Jan £419.64 (unchanged since 22 Dec) and the new 24 Dec booking's nights 15-17 Jan: 15-18 Jan £543.57, 14-17 £542.80, 15-17 £402.81, 16-18 £404.34, 17-20 £539.75 (incl. cleaning, 2 and 4 guests); accepts 2-night stays; checkout not run = NOT VERIFIED; day 56",
   "evidence": "live airbnb.co.uk p04t4_*/p04t2_* 2026-12-25T07:01:55Z-07:02:46Z; airbnb.co.uk/rooms/1455876748739910219 07:04:27Z/07:04:30Z; Smoobu rates 06:58:05Z"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "Handback day 22, cut again by Reyhan 24 Dec: 24-25 Dec -12% -> -20% min 3 (14:57:30Z), new 2-9 Jan -10% (14:57:41Z); 25 Dec £232 -> £212 open unsold; open 6-9 Jan £807 -> £779 (a-p12-hold asked 0%, +£42); 51 open nights 26 Dec-23 Feb £10,481; copied to Vrbo copy; confirm or revert (continue and update policy.handbacks.P12, or close)",
   "evidence": "get_user_logs; get_listing_date_overrides 2699998; get_listing_prices 25 Dec; raw/prices_2699998.json 24 vs 25 Dec"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P06",
   "title": "PriceLabs now prices 4-30 Jan: 27 nights changed from unavailable to open, £5,642 (24 Dec ghost list £7,738), 12 of 27 at the £200 min (7, 10-15, 17-21 Jan); reason 15 Jan: seasonality -28%, OBA -20%, Booking Recency (custom) -5%, min price applied; Smoobu = PriceLabs on all 28 open nights; 26 Dec 384 -> 304 one-night run unsellable; 29-30 Jan min 4 on 2 nights; Reyhan 24-25 Dec -10% -> -18% (14:58:54Z), tonight £320 -> £233; numbers only, decide a-p06-reopen-0912; confirm or revert the -18%",
   "evidence": "raw/prices_3288517.json 24 vs 25 Dec; get_listing_prices reason 15 Jan; get_listing_date_overrides 3288517; get_user_logs; kpi_pack at_min_share 0.429"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 bookable over booked 2-3 Jan (£600 / £452 / £420) and over the new booked 15-17 Jan (15-18 Jan £544; 14-17 £543; 15-17 £403; 16-18 £405; 17-20 £540; 16-19 £544) in 0.15 km searches (06:58:43-06:58:58Z); synced 1657 correctly closed (day 56)",
   "evidence": "Airbnb searches; Smoobu 3562176; 07:09:02Z recheck"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "3588993",
   "title": "Scott Ellis Special offer 20% still on (day 34) and Reyhan cut again 24 Dec 15:00:19-26Z (29-30 Dec -5% -> -8%): Smoobu 29 Dec-2 Jan £2,821 -> £2,738; Airbnb card £1,971.36 (0.720), -£766.64 vs Smoobu; NYE 31 Dec-3 Jan card £1,174.32; no Scott Ellis Airbnb booking for 26 days, arrival in 4; Corentin to confirm or revert",
   "evidence": "live airbnb.co.uk se4_* 2026-12-25T07:00:33Z-07:00:44Z; Smoobu rates 06:58:05Z; PriceLabs get_user_logs 24 Dec"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "EW long stays 0.68 unchanged (-£750.24 exact / -£1,183.20 estimate), payouts fixed; short EW cards 0.720 / 0.800; EW13 3-4 Jan card £146.88, £3.12 under the £150 floor",
   "evidence": "live airbnb.co.uk ew2_* 2026-12-25T07:00:47Z-07:01:07Z; Smoobu reservations and rates 06:58Z"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Airbnb Monthly still 25% on both P13 listings: 3-31 Jan -£1,180.00 (3064856) / -£1,209.50 (3090701) = -£236.00 / -£241.90 vs policy 20% (one flat)",
   "evidence": "live airbnb.co.uk p13n_01-03_01-31 2026-12-25T07:01:27Z; Smoobu rates 06:58:05Z"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "3588993",
   "title": "SEG NYE cut again (Reyhan 15:00:19/15:00:26Z): 29 Dec -5% -> -8% min 4, 30 Dec -5% -> -8% min 3; 31 Dec 0% and 1-2 Jan -8% unchanged; 29 Dec-2 Jan £2,821 -> £2,738 (-£83; about £141 under the ~£2,879 proposal, estimate); 30 Dec reason: demand +34%, OBA +9%, DSO -8% = £527, no recency line yet; Booking Recency still ON default; 2 Jan min 2 one-night £513 unsellable; arrival in 4 days; confirm or revert",
   "evidence": "get_user_logs; get_listing_date_overrides 3588993; get_customizations 3588993; get_listing_prices reason 30 Dec"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "3593000",
   "title": "EW13 24-26 Dec -8% -> -12% min 3 (Reyhan 15:01:59Z, fourth save at min 3); tonight £205 open unsold at 15:02Z refresh; 26 Dec £215, 27 Dec £242, 28 Dec £296 still -2% min 2 one-night run unsellable; next_7 14% -> 29% = window roll (29-30 Dec booked), not a 24/25 Dec sale (inference); min 2 / min 1 proposal not applied; confirm or revert",
   "evidence": "get_user_logs; get_listing_date_overrides 3593000; get_listing_prices 25 Dec; raw/prices_3593000.json"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P11",
   "title": "New PriceLabs cuts by Reyhan: 3-7 Jan -8% min 2 (14:58:16Z) £768 -> £747 (-£21) while uncustomized rose; 24-25 Dec -2% min 2 (14:58:04Z), tonight £215 -> £169 on a one-night run before the 26 Dec check-in (unsellable); 30-31 Jan still min 3 (£213/£175); copied to Vrbo copy; against a-discount-cut; confirm or revert",
   "evidence": "get_user_logs; get_listing_date_overrides 3064196; get_listing_prices 25 Dec; raw/prices_3064196.json"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P04",
   "title": "New Airbnb booking 15-18 Jan (booked 24 Dec, confirmed in Smoobu) not in PriceLabs: 15/16/17 Jan still open at £126/£126/£123, last refresh 24 Dec 07:17:50Z, no push since; prices.csv shows them available True with Smoobu = PriceLabs (origin of 'available' UNKNOWN); check channel calendars are closed",
   "evidence": "reservations.csv; get_listing_prices 3562176 14-18 Jan; raw/listing_data.json; prices.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Push waves: (a) 24 Dec 07:16:27-07:26:32Z + P20 08:10:52Z automatic, no save at any level, each listing 23h16m17s-23h16m59s after its 23 Dec push in the same order; (b) 14:58:03-15:05:51Z person, each push 17-27 s after Reyhan's last save (Vrbo copies 3m45s/7m35s); (c) P02 00:11:55Z (23h58m44s), P03 05:53:48Z (23h57m27s). Rule: all 19 under 24 h at 07:00Z; interval 18/19 (P11 30h47m29s, upper bound); 12 wave-(a) listings breach at 07:16-08:10Z unless repeated. Read test: our last 24 Dec call 07:03:26.9Z, wave 13m00s later, no call 07:03:27Z 24 Dec-06:53:50Z 25 Dec; 23 Dec gap 56m26s; never-read Vrbo copies pushed; no reads at the 22 Dec 18:38Z wave; 25 Dec reads 06:53:50-07:04:17Z with no push after 06:56Z = evidence against read-triggered pushes. 12 log entries from one IP address on one login ( PriceLabs login question for Corentin: see the run summary (not recorded in the repo).)",
   "evidence": "raw/listing_data.json 23/24/25 Dec; get_listing_data 07:04:17Z; get_user_logs listing/group/account; subagent transcripts (timestamps only)"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "EW13 P11 SEG P05 P04 P13 P20 P12 P06",
   "title": "None of yesterday's proposals applied: EW13 min 2 / 28 Dec min 1 not set (-12% instead); P11 30-31 Jan still min 3; SEG 31 Dec +5% / 1 Jan -3% not set (29-30 Dec cut to -8%); SEG recency still on; a-reyhan-2312 none reverted (P12, SEG, P06, EW13 deeper; P20 3-7 Jan still £1,056); a-reyhan-2112 EW13 Feb -3% live (8 Feb £213); a-reyhan-2012 not reverted (P05 4 Jan £401; P04 1-22 Feb min 4); a-discount-cut no cut removed; t-feb-compression-2312 not applied; t-p13-monthly25-0512 not visible in PriceLabs",
   "evidence": "get_user_logs; get_listing_date_overrides; raw/prices_*.json"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "3588993 P13 P12 P05 P04",
   "title": "Unlogged engine moves 24 -> 25 Dec (open nights outside saved ranges): SEG -£275 on 33 nights (24 Jan-21 Feb -£4 to -£12 under unchanged -4% DSO; 22 Feb 329 -> 272; 31 Dec +£13); P13 3064856 -£101 / 3090701 -£45, twins now £27-£29 apart on 3-8 Jan (3 Jan 167 vs 195); P12 -£89; P06 26 Dec -£80 (OBA); P05 29 Dec blocker £2,116 -> £2,154; P04 +£31; lead-time jumps at 8 Jan / 23 Jan / 22 Feb (inference)",
   "evidence": "raw/prices_*.json 2026-12-24 vs 2026-12-25"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "First pickup since 21 Dec: +2 bookings / +12 n / +£4,105.99 room, no cancellation (P04 Airbnb 15-18 Jan 3 n £286.87; P05 Airbnb 29 Apr-8 May 9 n £3,819.12); next 30 handback-aware 72/209 = 34.4% (£18,867.22) from 34.9% by window roll",
   "evidence": "reservations.csv 24 -> 25 Dec; 73 - 4 + 3 = 72; £19,714.35 - £1,134.00 + £286.87 = £18,867.22"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "3588993",
   "title": "NW8 NYE still filling: 31 Dec 73.2% (+4.7 vs STLY, +1.7 pickup today), 1 / 2 Jan +5.3 / +4.1, 30 Dec -4.0; SEG 31 Dec +2% and 1 Jan -3%, hold 29-30 Dec and 2 Jan; all inside the 3-BR P75 (631 / 632 / 607 / 559 / 516)",
   "evidence": "get_listing_neighborhood_market 3-BR NW8; market.csv 25 Dec"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P04 P05 P13",
   "title": "February compression strengthening: Barking 18-20 Feb 30.0 / 30.0 / 28.7% (+23.3 / +23.0 / +21.4 vs STLY, +1.2-1.3 today; half term + Charli XCX); SJW 17-18 Feb 23.8%; SB 15-16 Feb 17.2 / 14.0% and 20 Feb (England v Italy); N1 February 18.4% (-11.3 vs STLY)",
   "evidence": "market §3-§4"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 15-18 Jan sold at the 24 Dec card £426 = P33 / -28.6% vs comp median £199 (n 3), all nights under P25: strengthens the January raise; 4-15 Jan P25-P29 (-21.5% to -30.9%), ranges +8% to +45%; recommend 30 d +10% / 60 d +5%",
   "evidence": "Airbnb comp cards; get_listing_neighborhood_market"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "3588993",
   "title": "SEG 24 Jan-16 Feb P0 kept on every stay (-29% to -41%), 19 of 24 nights under the 3-bed P50, 0 under P25; recommend raise +10%; NYE recommend(0.71, 0.65) hold, +5% on 31 Dec would cross P75",
   "evidence": "Airbnb own cards vs kept comps; market.csv 25 Dec"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P06",
   "title": "P06 4-30 Jan: all 27 nights under the NL 2-BR P25 (£236-£251) after PriceLabs priced them; own cards P11-P25 kept (-14% to -30%), P16-P38 wider",
   "evidence": "get_listing_prices 3288517; Airbnb own cards"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "P20 3-6 Jan P14 / -22.4%, 8.7% under the x0.85 line; 16-19 Jan P25 / -22.8%, 9.1% under (same-id medians flat): revert to 0%; 22-27 Jan narrowed to -4% (one comp's flat -£90 per stay, fee change inference)",
   "evidence": "Airbnb 4-adult cards; comp sets"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "P13 15-18 Jan at P0 / -26.9% for a ninth day (14.0% under the line); 10-13 Jan P22 / -19.2%; recommend now fix-listing on every stay (60-day lead -6 points); twins split £27-£29 on 3-8 Jan by OBA",
   "evidence": "Airbnb cards; pl_kpis; get_listing_prices reason 3 Jan"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "EW13",
   "title": "EW13 24 Dec lapsed and 25 Dec unsold; Reyhan 24 Dec 15:01:59Z deepened 24-26 Dec to -12% and kept min 3 (fourth min-3 save), so 25-26/25-27/26-28 Dec not offered; 28 Dec still min 2; only 25-28 Dec offered at £529.60 (0.800)",
   "evidence": "PriceLabs get_user_logs 3593000 24 Dec; Smoobu rates 06:58:05Z; live airbnb ew2_12-25_* 07:00:47Z-07:00:56Z"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P06",
   "title": "P06 4-30 Jan now priced by PriceLabs as open and engine-cut £7,738 -> £5,642 (12 of 27 nights at £200, no January save); live on Airbnb 4-7 Jan £482.71 (0.765), 4-30 Jan 26 n £4,127.92 (hidden 0.9 x Weekly 15%); 24-25 Dec DSO -10% -> -18% (24 Dec 14:58:54Z); policy block, numbers only (a-p06-reopen-0912)",
   "evidence": "Smoobu rates 2026-12-25T06:58:05Z vs 24 Dec; raw/prices_3288517.json; live airbnb p06w_* 07:02:54Z-07:03:12Z; PriceLabs get_user_logs"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Airbnb bookings made 11-24 Dec vs 27 Nov-10 Dec: mapped 5 / 30 n / £6,362.37 (£212.08/n) vs 8 / 43 / £8,575.10 (£199.42/n); excl. P05 April stay £121.11 vs £178.28 (-32.1%); all incl. SEG+EW 8 / 120 / £148.31 vs 13 / 72 / £192.47; nothing sold tonight on P06, P11, P14, EW13, P12",
   "evidence": "data/snapshots/2026-12-25/reservations.csv; Smoobu all reservations and rates 2026-12-25T06:58Z"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P04 P06 P11",
   "title": "rate_leak_next_30 'improvements' are not gains: P04 -29.9% -> -23.9%, P06 -41.5% -> -31.4%, P11 -22.5% -> -18.4% from PriceLabs lowering booked_price on sold nights (-£111 / -£459 / -£104; 45 of 51 window nights moved); the new P04 15-17 Jan booking is not yet marked booked in PriceLabs so is missing from the line",
   "evidence": "reports/2026-12-25/kpi_pack.json vs 2026-12-24; data/snapshots/2026-12-24 and 2026-12-25 prices.csv; raw/prices_3562176.json"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Sync: 0 open nights over £2 on P12, P11, P13 3064856, P05, P14, P06 (28 incl. 4-30 Jan), P20, P04; unverifiable on 3090701 (52), SEG (36), EW13 (20), EW19 (4), P03",
   "evidence": "prices.csv; kpi_pack sync_issues"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P06 P14",
   "title": "Floor share (60 nights): P06 12/28 = 42.9% at £200 min (>20%); P14 60/60 at £565 (special setup, numbers only); all others 0 at min and 0 at max; closest P20 26 Jan £194 vs £180 (1.08x)",
   "evidence": "raw/prices_*.json; listings.csv; kpi_pack bounds"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P11 P06 P04 P13 P20",
   "title": "Average open price 26 Dec-24 Jan vs bedroom P50 (24 Dec market.csv, carried): P06 £209.68 vs £422 -50.3%, P11 £158.55 vs £289 -45.1%, P04 £127.76 vs £174 -26.6%, P13 £165.14 vs £216 -23.5%, P20 £222.57 vs £252 -11.7%; bases EW +70.5%, P12 +45.1%, P20 +31.0% vs P50",
   "evidence": "raw/prices_*.json; data/snapshots/2026-12-24/market.csv; listings.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Unsellable arrivals: P11 25 Dec £169, 30-31 Jan; EW13 28 Dec £296; SEG 2 Jan £513; P20 7 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; P12 27 Dec; P06 26 Dec, 29-30 Jan. Min 4 inside 2 months: P04 22 (1-22 Feb vs 3-night rule), P20 16, SEG 14, P05 13, P06 11, P13 9 each, EW13 4; 23 Feb min 3-4 vs policy 5",
   "evidence": "raw/prices_*.json"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 1455",
   "title": "23 listings, all push on; P02 Vrbo last push 24 Feb 2026 (303 d 23 h; held medium, P02 blocked on purpose); Vrbo copies push separately and inherit DSOs (P11 and P12 copies carry Reyhan's 24 Dec saves); _unmatched Marylebone Vrbo ids and 7 id_map pricelabs_other ids absent from PriceLabs; SEG/EW13/EW19 not in id_map; P15-P19 no listing; 1455 day 56 no PriceLabs listing; kpi_pack P12 check fault",
   "evidence": "raw/listing_data.json; data/id_map.json; kpi_pack"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P05",
   "title": "18 Oct base-rise group +9 n / +£3,819.12 today (P05 29 Apr-8 May, lead 126): continuing +97 n / +£24,445.57, handback-aware +87 / +£22,403.47; first P05 stay made at the 580 base, above STLY ADR £321.90-£396.90 on those dates",
   "evidence": "reservations.csv 25 Dec joined to Smoobu; base-rise method unchanged"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Last 30 (25 Nov-24 Dec) 151 n / £33,890.20 / 36.0% / ADR £224.44 / RevPAR £80.69: window roll only (24 Nov out 6 n / £1,407.82; 24 Dec in 4 n / £1,134.00)",
   "evidence": "kpi_pack portfolio_last30; reconciliation 153 - 6 + 4 = 151"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P04",
   "title": "New unsellable arrivals P04 13 and 14 Jan (min 3 on the 2-night run before the 15 Jan arrival; £122 / £125); policy 3-night rule, no change",
   "evidence": "Smoobu 25 Dec; prices.csv min stay"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Missed compression £64.0 over 15 unit-nights (P20 27 Jan £10.7, P11 12 Jan Masters £9.6, P05 14 Feb £8.9, P13 20 Feb £8.4); half term £102.4 over 12",
   "evidence": "market §4"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P20",
   "title": "27 Jan Genomics ExCeL / Arsenal v Sabah: CW +2.6 vs STLY, P20 £10.7 under F: 27 Jan -8% -> 0%; CW 3-6 Jan +8.0 / +4.6 / +4.5 / +2.9 and 16-17 Jan +6.0 / +4.2 vs STLY",
   "evidence": "market §3-§4"
  },
  {
   "agent": "comp-east",
   "severity": "medium",
   "ref": "P12",
   "title": "P12 (if continuing): 6-9 Jan P0 / -20.1% (range +6% to +25%), 10-13 Jan P33 / -12.5%; 6-9 Jan -10% -> 0% (+£87), 10-14 Jan -5% -> 0% (+£50); bookable on 13 of 20 Airbnb stays",
   "evidence": "Airbnb listing 1414703602412646285 cards; band"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "EW13",
   "title": "EW13 recommend(0.29, 0.60) fix-listing on all 12 readings: hold the -12%, no further cut; 26 Dec min 2 with 28 Dec min 1 opens 26-28 Dec at wider P60 / kept P50; February P22-P33 kept, at least 0%",
   "evidence": "get_listing_prices 3593000 with reason 26-28 Dec; Airbnb cards"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P11",
   "title": "P11 January recommend fix-listing on every 3-24 Jan stay (next 30 27% vs 34%): Reyhan's 3-7 Jan -8% not supported, back to -5%; February 7-16 Feb P14-P29 kept, raise +5%",
   "evidence": "recommend horizon-matched; Airbnb cards"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P05",
   "title": "P05 January at -8%: 4-7 Jan P0 / -4%, 7-11 P25 / -5%, 8-11 P25 / -3% kept; at 0% every stay inside the +9.6% quality line except 21-25 Jan; Valentine 12-16 Feb P0 / -31% kept, +10% supported",
   "evidence": "own Airbnb cards; quality line 4.74 (43) vs 4.50 (17)"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 26 Dec like-for-like n 0 (21st day), wider one-night median £453 (n 16); Airbnb capacity 6 vs policy 4 (day 37)",
   "evidence": "Airbnb listing 1791529331262420081"
  },
  {
   "agent": "market",
   "severity": "low",
   "ref": "Portfolio",
   "title": "Event list: Masters snooker Alexandra Palace 10-17 Jan added; Jack Whitehall O2 30 or 31 Jan (sources conflict); UNVERIFIED events dropped",
   "evidence": "official-domain search summaries, verified 25 Dec"
  }
 ],
 "top5": [
  "Close the double booking now: block 2-4 Jan and 15-18 Jan on the unsynced Barking listing 1455 (day 56; it sells over two paid stays, both sections found it bookable), then unlist or map it.",
  "Decide the critical items: P12 day 22 (cut again: 24-25 Dec -20%, 2-9 Jan -10%; continues or close); P06: PriceLabs now prices 4-30 Jan at the £200 floor on 12 nights (confirm and state the floor, or revert); read the Airbnb rules behind 0.765 / 0.7225 / 0.68 (day 57; today's two bookings lost £762.11); set both P13 Monthly discounts to 20%.",
  "Scott Ellis NYE (arrival in 4 days, no Airbnb booking for 26 days): one call, 29 Dec -5%, 31 Dec +2%, 1 Jan -3%, hold 30 Dec and 2 Jan (£2,738 -> about £2,798, inside the 3-BR P75), Booking Recency off today. The 20% offer is your separate call; do not stack.",
  "Reyhan's saves (a-reyhan-2312): confirm or revert all 12 of 24 Dec; EW13 26 Dec min 2 and 28 Dec min 1 (fourth day; keep the -12%); P11 3-7 Jan back to -5%, 30 Jan min 2 / 31 Jan min 1; P20 26 Dec block (tomorrow). Ask PriceLabs what schedules the 07:16Z job (a login question is in the run summary).",
  "Undo the PriceLabs discounts the comps reject: P04 January +5% / 0% (+£255 / +£189; the 15-18 Jan sale at P33 strengthens it) and February -2% / +5% on 18-20 Feb; SEG 24 Jan-16 Feb +5% (+£602); P05 January 0% (+£350) and Valentine +10% (+£196); P20 3-7 / 16-21 Jan 0%, 22-26 Jan -4%, 27 Jan 0% (+£303); EW13 February 0% (+£102); P11 February +3% (+£102); P13 10-20 Jan (twins distinct); half term P05 17-18 Feb and P13 15-16 / 20 Feb."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed in wave (a) (07:25:51Z) with no save"
  },
  {
   "ref": "P02",
   "change": "Intentional block; nightly push 25 Dec 00:11:55Z (23h58m); engine 24 Jan -£14, 9 Jan -£13; Vrbo copy last push 24 Feb 2026 (303 days)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 25 Dec 05:53:48Z (23h57m); below the 3-BR P25 on 11 of 12 dates (n 28, indicative)"
  },
  {
   "ref": "P04",
   "change": "Sold 15-18 Jan on Airbnb (lead 22, £286.87 room = 0.765 x £375, -£88.13); PriceLabs has not registered it (15-17 Jan still open at £126 / £126 / £123); 1455 on sale over booked 2-3 Jan (day 56) and over 15-17 Jan; new unsellable 13-14 Jan; next 30 43.3%; engine 8 Jan 116 -> 138; no save since 20 Dec"
  },
  {
   "ref": "P05",
   "change": "Sold 29 Apr-8 May (lead 126, £3,819.12 = 0.7225 x £5,286; -£673.98 vs policy); first stay at the 580 base; 29 Dec blocker £2,116 -> £2,154; next 30 60.0% (roll; exactly on the 60% line)"
  },
  {
   "ref": "P06",
   "change": "PriceLabs now prices 4-30 Jan: £7,738 -> £5,642, 12 nights at the £200 min (OBA -20%, recency -5%); Reyhan 24-25 Dec -18% (25 Dec 320 -> 233), unsold; 26 Dec 384 -> 304 (unsellable); next_30 90% -> 27% (calendar); block from 31 Jan unchanged"
  },
  {
   "ref": "P07",
   "change": "Intentional block; wave (a) 07:25:42Z; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; wave (a) 07:26:32Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; wave (a) 07:26:07Z; two comps unpriced (fifth day)"
  },
  {
   "ref": "P10",
   "change": "Handed back; wave (a) 07:25:46Z"
  },
  {
   "ref": "P11",
   "change": "Reyhan 3-7 Jan -8% (£768 -> £747) and 24-25 Dec -2% (tonight £169, unsellable); 24 Dec lapsed (£156); interval fail 30h47m (upper bound); 30-31 Jan still min 3; pace -44.7%"
  },
  {
   "ref": "P12",
   "change": "Day 22; Reyhan 24-25 Dec -20% (25 Dec 232 -> 212, unsold) and new 2-9 Jan -10% (6-9 Jan £807 -> £779), copied to the Vrbo copy; 51 open nights £10,481"
  },
  {
   "ref": "P13",
   "change": "No save; engine 3064856 -£101 / 3090701 -£45; twins split £27-£29 on 3-8 Jan by OBA (-20% vs -6%); 15-18 Jan P0 ninth day; `recommend` fix-listing on every stay (lead -6); Monthly 25% on both (fifth day on 3090701)"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 at £565; 24 Dec and tonight unsold; 22 Feb min 4 -> 3"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); comp 1528442618668335413 unpriced 10 of 10"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £158-£194"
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
   "change": "No save; 26 Dec (tomorrow) still Blocked (£576); 3-7 Jan P14 / -22.4% (composition); one comp cut £90 per stay (fee change, inference); rec base 331 -> 335; next 30 55.2% (roll)"
  },
  {
   "ref": "Scott Ellis",
   "change": "Reyhan 29-30 Dec -8%: NYE £2,821 -> £2,738; offer still on (day 34; card £1,971.36); recency on, no recency line yet; engine 24 Jan-21 Feb -£4 to -£12 a night (-£275 engine-only); no Airbnb booking for 26 days"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "24 and 25 Dec unsold; Reyhan 24-26 Dec -12% min 3 (fourth min-3 save); 27-28 Dec engine 242 / 296 (over P75); 28 Dec still min 2 (unsellable); 3-4 Jan card £146.88 < floor; next 30 83.3%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "30 Dec 316 -> 327 (min 1); next 30 96.7%"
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
   "reason": "next 30 43.3% vs 21% (with the 15-18 Jan sale); +14.9% vs 2-BR P50 £174; open average £127.76, -26.6% vs P50; January P25-P43 vs comps; sold 15-18 Jan at P33"
  },
  {
   "ref": "P05",
   "base": "580 / 546",
   "recommendation": "Hold 580 and record it (a-reyhan-1312). The rec 546 cut is not supported: at -8% the comps sit P0-P33 / -2% to -6% and every 0% stay but 21-25 Jan is inside the +9.6% line. The lever is Reyhan's -8% (row 11)",
   "reason": "next 30 60.0% vs 39%; q +0.096; +3.0% vs 4-BR P50 £563; first stay made at 580 (29 Apr-8 May, £424.35 / n room, above STLY ADR £321.90-£396.90)"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only; the floor is part of the a-p06-reopen-0912 decision)",
   "reason": "reopening unconfirmed; 4-30 Jan open average at the floor on 12 nights; open average £209.68, -50.3% vs the 24 Dec P50 £422"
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
   "recommendation": "Hold 286; the rec 277 cut is not supported (fix-listing = no price move)",
   "reason": "26.7% vs 34% (next 60 23.3% vs 27%); -0.3% vs P50 £287; open average £158.55, -45.1% vs the 24 Dec P50 £289; January `recommend` fix-listing"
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
   "recommendation": "Keep 270 and record it (fifteenth day). 250 not supported",
   "reason": "30.0% vs 32%; +28.0% vs P50 £211; open average £165.14 / £172.36, -23.5% / -20.2% vs the 24 Dec P50 £216; January P0-P75"
  },
  {
   "ref": "P14",
   "base": "565 / 524",
   "recommendation": "Numbers only",
   "reason": "0% vs 28%; 60 of 60 at £565"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 335 (was 331)",
   "recommendation": "Conflict: confirm 350 or record 330. The January lever is the DSOs (row 12)",
   "reason": "55.2% vs 28%; +31.5% vs P50 £251; open average £222.57, -11.7% vs the 24 Dec P50 £252 (after Reyhan's cuts); January P14-P80"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+15.7% vs 3-BR P50 £389; next 30 83.3% vs 35%; late January / February cards P0 kept (0.720 layer)"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 292",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs 1-BR P50 £173; next 30 83.3%; 0 reviews; open average £239.25 (4 nights)"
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
