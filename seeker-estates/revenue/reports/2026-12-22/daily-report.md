# Seeker Estates - Daily revenue report, 2026-12-22 (Tuesday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-22/kpi_pack.json` and `kpi_summary.md` (headline last 30: 154 n / £33,772.77 / 36.7% / ADR £219.30 / RevPAR £80.41; **10 check lines failing, 10 yesterday**: the P04 "PriceLabs = Smoobu" line is now clean, and **P11 "paid vs price" is the new one** (£234 paid vs £276 expected on 7 nights, -15%); paid-vs-price also fails on P04, P06, P13, P20; "not in PriceLabs" on P15-P19).
- All seven sections in `reports/2026-12-22/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-21/daily-report.md` (yesterday), the dashboard action list (22 Dec, before this step: **61 open**), the full id list (**193 ids**), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18-22 Dec are available** (nothing older). Day-over-day figures are true file diffs: `reservations.csv` 21 -> 22 Dec gains one row (the new P11 Booking.com booking) and loses the P12 Dec 2025 Booking.com pair that aged out of the 365-day window (724 -> 723 rows; occupancy); `prices.csv` 21 vs 22 Dec compared on the 23 Dec-19 Feb overlap (pricelabs, market, comp sections).
- `market.csv` (10 rows), `comps.csv` (comp-west 1,930 + comp-east 903 + comp-central 2,161 rows) and `channel_checks.csv` (26 Airbnb rows) were written by the agents after the kpi_pack was built, so the pack still lists all three as missing: ARI, RGI and price percentiles are null in the pack.
- **`prices.csv` today starts 23 Dec.** Tonight (22 Dec) comes from the Smoobu live pull (occupancy, channel) or PriceLabs `final_price` (market, comp-east), marked as such.
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4 / 6" and "adults" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- P02/P03/P07 blocks are intentional: numbers only. **P06 is listed under `intentional_blocks` with no date; its Smoobu block still starts 4 Jan 2027, so 22 Dec-3 Jan counts as inventory and the reopening stays with you as "confirm or revert" (day 14).** P14 gets numbers only (special setup).
- P13 is one flat (3064856 + 3090701). **The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). Today they are identical on 7-21 Jan and differ on 3-6 Jan (engine OBA)** (comp-west); row 17 makes them differ on every open January night.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).** No min 1 or 2 is proposed on any P04 night. **The unsynced copy 1455 accepts 2-night stays (comp-east): that breaks the rule on a listing PriceLabs cannot reach (row 2).**
- **`darts_override_24oct`: not re-raised.** Only its recorded scope is asked (row 24).
- Not raised again: the Booking.com +15% markup and derived plans (only whether +15% is live); Visibility Booster (the P11 booking's commission is 15.0% of room + cleaning, so no booster question); 15% weekly / 20% monthly stay discounts (only gaps beyond them: EW long stays at 0.68, P13 Monthly 25%); Booking.com promotion stacking (size only: the P11 booking paid 0.733 of Standard); P20 max 4 guests (the capacity-6 display stays confirm or revert).
- **Handbacks: P01, P08, P09, P10 out. P12 after 13 Dec per policy, shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion. **Reyhan's edits that conflict with a standing decision or with the evidence go to you as "confirm or revert"; the ones that follow the evidence are recognised as such** (section 2).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:** new price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night. Live price = PriceLabs `pricelabs_price` in `prices.csv` 22 Dec (= Smoobu on every mapped open night: 0 mismatches today, pricelabs M1). Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`) as run by the comp sections. Any override is stated with its reason. Per-night results are in the rows; the scratch script is `/tmp/claude-0/s/091863761857/scratchpad/strategy22/size.py`.

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)". **One record suggests Smoobu displays UTC+1** (P11 block, 20 Dec: PriceLabs `cancelled_on` 11:18:11Z vs Smoobu 12:18:10). **It matters today:** the new P11 booking shows 13:03 (Smoobu). If Smoobu runs at UTC+1 that is about 12:03Z, **3-4 minutes before** Reyhan's 12:06:38Z P11 save; read as UTC it is 56 minutes after (channel's reading). PriceLabs `booked_price` on 2-6 Feb equals the pre-save prices, which supports "before the save" (conflict 7).

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-22 Dec are in the container; nothing older. Smoobu availability changed only on P11 1-6 Feb (sold). **No min-stay change on any open night** (EW13 22-23 Dec still min 3; 28 Dec still min 2). **P20 26 Dec is now "Blocked" in PriceLabs too** (£600, min 1), picked up at the 21 Dec 08:07:15Z refresh; kpi_pack `blocked_next_30` for P20 is 0.034 (the a-tidy point about the pack missing this block is closed).
2. **One booking since 21 Dec: P11 Booking.com 1-7 Feb, 6 n, £834.47 room incl. VAT (£139.08/n), created 21 Dec 13:03 (Smoobu), lead 41-42 days, commission £147.52.** First Booking.com booking since 15 Dec; first booking in the 18 Oct raised group since 15 Dec. No cancellation. Two records touched with no field change (P05 Airbnb 12-21 Jan at 02:04 (Smoobu) on 22 Dec; P13 3064856 Booking.com 22-27 Dec at 16:08:17 (Smoobu) on 21 Dec, the second touch in two days); what changed is NOT CHECKED.
3. **Reyhan's log since 21 Dec 07:00Z: 5 entries (4 saves + 1 Vrbo copy), 21 Dec 11:12:53-12:06:39Z; group and account logs 0; nothing after 12:06:39Z** (pricelabs). **The P11 save came from a third IP address on one login** (three different IP addresses on one login within 12 hours). comp-central and market count "two different IP addresses" on the listings they read; pricelabs, which read every listing, is used.
4. **The 22 Dec 00:12-00:31Z wave was the automatic nightly sync** (no save after 12:06:39Z; each listing refreshed 1 s before it pushed). **It is the first night in ten that the sync pushed live listings without a save behind it** (pricelabs; comp-central, comp-west and market agree as inference). It covered exactly the listings last pushed at 21 Dec 00:15-00:19Z, each about 24 h 12 m later, and skipped the four pushed during the day (P20, P04, EW13, P11).
5. **Unlogged pushes on 21 Dec:** P20 refresh 08:07:15Z / push 08:07:16Z and P04 refresh 08:15:28Z / push 08:15:30Z have no log entry at any level. **The P04 push closed yesterday's four Smoobu vs PriceLabs mismatches** (4 Jan £149, 5 Jan £147, 20 Jan £123, 19 Feb £170 both sides), and the 1657 4-7 Jan Airbnb card rose £143.33 -> £152.67/n (comp-east). Trigger UNKNOWN.
6. **Process:** every PriceLabs call was read-only (pricelabs 11, market 12, comp-west 6, comp-east 5, comp-central 3, channel 2, occupancy 1). No write, sync, refresh or nudge tool was used. **The market agent sent two read-only PriceLabs calls in one message (P04 and P20 `get_neighbourhood_data`)**, against the one-call-per-message rule; both returned correctly (Data gaps 18). **Booking.com live: AWS WAF challenge at 06:59:38Z (channel); not retried, not bypassed.** Vrbo refused by the proxy (403); Agoda not tried; Direct has no URL. **P06 comp 854346637654279747 returned HTTP 410 twice and was replaced by 1334694419968887033** (comp-central; t-comps).
7. **Smoobu pagination fault, day 26:** the full pull missed 3 ids and duplicated 3; month pulls recovered them; every affected record is outside every window (occupancy). `booked_price` moved on **179 of 210 booked nights** overnight (channel): it is still a moving reference.

## 1. Overnight: one Booking.com booking on P11; Reyhan's daytime saves; engine cut the Scott Ellis NYE run

| Change | Detail | View |
|---|---|---|
| **P11 Booking.com 1-7 Feb** (created 21 Dec 13:03 Smoobu) | 6 n, room **£834.47 = £139.08/n incl. VAT** (ex VAT £115.90/n), cleaning £149, commission £147.52 (15.0% of room + cleaning); **0.844 x the Smoobu rate at booking £989**; 0.733 x Booking.com Standard £1,139 (promotions about 25-27%, size only) | conflict 1; P11 next 60 10 -> 15 n |
| Reyhan, 21 Dec 11:12:53-12:06:39Z | **EW13 21-23 Dec -12% -> -5% -> -10% min 3**; **EW13 8-28 Feb -3% (new)**; **P11 15 Jan-28 Feb -2% min 3** (replaces -5% on 15-31 Jan; February prior value UNKNOWN); P11 Vrbo copy | section 2 (new id a-reyhan-2112) |
| PriceLabs engine, no log | **Scott Ellis -£374 on 32 nights, NYE 29 Dec-2 Jan £3,205 -> £3,040** (1 Jan 613 -> 525: seasonality -17%); **P11 +£15-19/night from 21 Jan** (uncustomized +8-9%); P20 -£51; P13 6 Jan +£20 / +£33 (OBA), 3-5 Jan down; P05 21 Jan +£39; P12 +£83 | section 5 |
| PriceLabs / Smoobu blocks | **P20 26 Dec now Blocked in PriceLabs as well as Smoobu** (author of the 20 Dec 12:17 Smoobu block not in data) | row 12 |
| Airbnb settings (author not in data) | **P13 3090701 Monthly discount 20% -> 25%** between 21 Dec 06:59Z and 22 Dec 06:58Z: both P13 listings now 25% | row 19 |
| 1455 (unsynced P04 copy) | still sells **2-5 Jan £599.41 incl. cleaning** (now 3 x £199.80, no "Last-minute" line), 2-4 Jan £226/n and 3-5 Jan £210/n over the booked 27 Dec-4 Jan stay; still takes 2-night stays | row 2 |

- **Lapsed unsold, 21 Dec (handback-aware): P05 £1,952 (min 1, +300% gap-blocker) and P14 £565.** Continuing adds P12 £215 (min 3). **Unmapped: EW13 £183 (min 3) and EW19 £200 (min 1, the gap-fill night before tonight's arrival): both unsold.**
- **Tonight (22 Dec) open:** mapped P14 £565; continuing adds P12 £209 (min 3). **Unmapped: EW13 £179 (min 3; N1 compressed tonight: 60.1% vs 49.6%).** EW19 checks in tonight (22-30 Dec stay).
- **Orphans:** 0 mapped and 0 unmapped orphan nights between bookings in the next 60 (occupancy). **Unsellable arrivals** (a run shorter than its min stay; pricelabs M4): **P11 30-31 Jan (new: min 3 on a 2-night run before the new 1-7 Feb stay)**, EW13 28 Dec, SEG 2 Jan, P11 25 Dec, P20 7 Jan and 30 Jan, P05 11 Jan, 27-28 Jan and 5 Feb, P12 27 Dec (handback), P06 26 Dec (numbers only) (row 20).

## 2. Reyhan's 21 Dec daytime saves: 5 log entries (new id a-reyhan-2112)

**Source:** pricelabs (activity log, H1, H2); channel §1, §3; market §2, §5; comp-central "Overnight". `get_user_logs` listing level: **5 entries, all Reyhan, 21 Dec 11:12:53-12:06:39Z** (4 saves + 1 Vrbo copy); group and account 0. **The EW13 saves came from one of the two addresses used in the 21 Dec 00:15Z session; the P11 save came from a third, different IP address on the same login.** New id checked free: a-reyhan-2112 is not among the 193 ids.

**Login question (for you; no names or addresses needed): does anyone else use Reyhan's PriceLabs login?** NOT CHECKED, ninth day; today a third address.

| Save (Z) | Listing | Saved (was) | Effect on open nights (`prices.csv` 21 -> 22 Dec) | Evidence | Verdict (one call) |
|---|---|---|---|---|---|
| 11:12:53, then **11:15:40** | **EW13** | 21-23 Dec -12% -> -5% -> **-10% min 3** | 23 Dec 181 -> **183**; tonight **£179** (Smoobu, min 3); 21 Dec lapsed at £183 | market: **N1 tonight 60.1% vs 49.6% fortnight (+3.5 vs STLY, +4.8 overnight)**, 23 Dec 49.5% (-4.1): normal; 179 under the mixed P50 192; comp-central 23-26 Dec **P80 / +6% kept (n 5), P63 / +9% wider (n 38)**, `recommend(0.00, 0.54)` lower -7% kept / fix-listing wider; min 3 removes 22-24, 23-25, 25-27, 26-28 Dec two-night stays | **Split (row 5): tonight 22 Dec -10% -> 0% (179 -> about 199); 23 Dec recognise -10%; 22-26 Dec min 3 -> 2** (conflict 3) |
| 11:15:55 | **EW13** | **8-28 Feb -3%** (new; no min stay set) | 8-19 Feb **-£89** on 12 nights | market: **N1 February 17.0%, -8.4 vs STLY** ("fits the market: recognise"); comp-central: **8-11 / 12-16 Feb P22 / -24%, P25 / -26% kept; P53 / +5%, P46 / -6% wider**; `recommend(0.67, 0.30)` raise +10%, "at minimum revert to 0%" | **Revert to 0% (row 5), not +10%** (conflict 2) |
| 12:06:38 | **P11** (+ Vrbo copy 12:06:39) | **15 Jan-28 Feb -2% min 3** (was -5% on 15-31 Jan from a-reyhan-1612; February prior value UNKNOWN; override dates created 7 / 9 Sep) | 15-20 Jan **+£29** (save); 21-31 Jan +£176 and 7-19 Feb +£212, mostly engine | comp-central: 15-20 Jan `recommend` hold / raise, target 0%; market: "in substance a raise", Camden January +2.6, February +6.5 vs STLY; **pricelabs: min 3 makes 30-31 Jan (£216 / £173) a 2-night run before the new 1-7 Feb stay** | **Recognise the price step (it follows a-discount-cut); fix the orphan: 30 Jan min 2, 31 Jan min 1 (row 5)**; the remaining move to 0% / +3% is row 16 |

- **Net of the saves:** EW13 23 Dec +£2, EW13 February -£89, P11 15-20 Jan +£29 = **about -£58** on the saved ranges (pricelabs, prices.csv 21 -> 22 Dec).
- **The new P11 booking:** channel reads 13:03 (Smoobu) as UTC and says it came 56 minutes after the save. PriceLabs `booked_price` on 2-6 Feb (152 / 153 / 165 / 176 / 191) is the pre-save, pre-push price, and at UTC+1 the booking is about 12:03Z. **Most likely booked just before the save; the save did not produce this sale** (inference; Smoobu clock unconfirmed).

**Yesterday's proposals: applied or not** (pricelabs H2, live DSOs)

| Id | Status 22 Dec | Evidence |
|---|---|---|
| **a-reyhan-2012** | **Not reverted.** Only EW13 21-23 Dec moved (-12% -> -10%, not 0%) | live: P05 4-9 / 12-31 Jan -8% min 3; P04 1-20 Feb -5% min 4; SEG 31 Dec +10% min 3, 1-2 Jan -5% min 2; P11 23-25 Dec 0% (recognised yesterday); P13 3-7 / 10-14 Jan -8% (no log entry, not re-read) |
| **a-eaglewharf-0212** | **Not applied; February moved the opposite way** | EW13 21-23 Dec -10% min 3; 28 Dec still min 2; floor 150; occupancy profile Aggressive; Booking Recency ON; 8-28 Feb -3% new |
| **a-discount-cut** | **Partly:** P11 15-20 Jan -5% -> -2% (asked 0%) | P11 3-14 Jan still -5%; P04 4-31 Jan -10%; P20 3-7 / 16-27 Jan -5%; P05 13-16 Feb -2% |
| **t-scott-ellis-2011** | **Not applied;** no SEG save since 21 Dec 00:17:21Z | engine cut NYE £3,205 -> £3,040 |
| **a-p20-dec-0212** | **Not applied;** 26 Dec now Blocked in PriceLabs (£600) | 3-7 Jan -5% min 2, 16-27 Jan -5% min 3 live |
| t-pl-push-1811 (P04 part) | **Done in substance:** P04 pushed 21 Dec 08:15:30Z (unlogged) | Smoobu = PriceLabs on every open P04 night |
| a-p13 twins (a-reyhan-2012) | engine moved 3-6 Jan apart; 7-21 Jan still identical | comp-west |

- **Older Reyhan items still live:** a-reyhan-1912 (P04 4-31 Jan -10%, P20 3-7 Jan -5%); a-reyhan-1612 (P13 15-20 Jan -5%; P11 3-14 Jan -5%); a-reyhan-2011 (SEG 4 Jan-28 Feb -4%). None is closed today: each still has a live DSO the comps reject.

## 3. P12 Mile End: post-handback day 19, now re-pushed by the nightly sync (CRITICAL)

**Source:** pricelabs C1; occupancy (P12); comp-east Priority 2; channel §7; market §1, §3a.

- **Policy: last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu still has no such block.** Day 19 undecided. Owner agreement NOT CHECKED.
- **Open inventory (one calendar):** pricelabs **50 open nights, £10,491** (23 Dec-19 Feb; Smoobu = PriceLabs on every night) + 20 Feb + tonight £209 (Smoobu, min 3). occupancy (continuing, next 30): **22-27 Dec 6 n £1,557** (min 3 on 22-25 Dec) and **6-20 Jan 15 n £2,875**.
- **New today: the nightly sync pushed P12 at 22 Dec 00:28:42Z with no save behind it.** The handback inventory is now fed automatically every night (yesterday's pushes were Reyhan's saves). Engine +£83 on 41 nights (6 Jan 195 -> 215). No new P12 override since 21 Dec 00:15:24Z.
- **On sale:** Airbnb 1414703602412646285 bookable on **14 of 17 stays** (comp-east); channel cards 23-26 Dec £599.76 room (0.765), 10-13 Jan £423.03. The P12 18-21 / 19-21 Jan cards fell 3-5% while the room rose, as 19 Jan crossed 28 days (comp-east: the 28-day layer). Booking.com and Vrbo NOT CHECKED. 27 Dec (£285, min 2) is a one-night run before the 28 Dec check-in.

| View | Next 30 (22 Dec-20 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (unchanged) | 9/60 = 15.0% | -9 n / -£1,857.46 / **-50.1%** | 22-27 Dec £1,557; 6-20 Jan £2,875 |

- **Decision (row 1, critical, day 19): (A) handed back:** close P12 everywhere from tonight except the booked 28 Dec-5 Jan (Smoobu "Blocked channel" on 2699998; Airbnb calendar; Booking.com calendar; PriceLabs 2699998 and the Vrbo copy `_386e…` > Sync toggle off). Reyhan's P12 DSOs become moot. **(B) continuing:** update `policy.json handbacks.P12`, then row 22.
- **If continuing (comp-east, 22 Dec):** Christmas inside or at the top edge of the band-based range on every bookable stay (23-26 Dec room +1% over; band median fell £15): **hold**. **22 Dec min 3 -> 2** (same-day; it blocks tonight's 2-night stay and the only Tue-Thu stay). **6-11 Jan -5% -> 0% (about +6-8%, +£42)**; **10-14 Jan -5% -> 0% (+£49)**; 15-16 Jan 0% optional (+£21); from 18 Jan hold the room (28-day layer). `recommend` 30 d raise +5% (P27) / 60 d fix-listing. Market: Mile End is still the weakest submarket (25 Dec-1 Jan -15.9, January -7.4 vs STLY).
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 35): 12/19 on the strict rule; the nightly sync now drifts 12 minutes a day

**Source:** pricelabs push table, C2, M1.

| Listing | Last push (Z) | Push-to-push (upper bound) | Trigger | Strict rule |
|---|---|---|---|---|
| P02 / P03 / P14 / P07 / P10 / P09 / P01 / P08 | 22 Dec 00:12-05:24 | about 23 h 57 m-24 h 00 m | nightly | **pass** (P02 23h59m40s) |
| **P20** | **21 Dec 08:07:16** | 23 h 31 m | **unlogged refresh 08:07:15Z** | pass; crosses 24 h at 08:07Z today |
| **P04** | **21 Dec 08:15:30** | 20 h 53 m | **unlogged refresh 08:15:28Z** (closed the 4 mismatches) | pass; crosses 24 h at 08:15Z |
| **EW13** | 21 Dec 11:16:26 | 10 h 58 m | Reyhan's save | pass; crosses 11:16Z |
| **P11** | 21 Dec 12:07:06 | 11 h 51 m | Reyhan's save | pass; crosses 12:07Z |
| P12 / P13 x2 / P05 / P06 / SEG / EW19 | 22 Dec 00:28-00:31 | **24 h 12 m 39 s-24 h 12 m 47 s** | **nightly sync, no save** | **fail by 12-13 min** |
| **P13 Vrbo `_3d48…`** | 21 Dec 00:29:41 | **30 h 30 m at 07:00Z** | skipped by the wave | over 24 h (is it live?) |
| P11 Vrbo `_7fd3…` | 21 Dec 12:10:42 | 27 h 02 m | after Reyhan's copy | closes yesterday's "not pushed after the copy" |

- **Strict rule (pushed by 07:00Z and under 24 h since the previous push): 12 of 19 non-Vrbo listings pass on recorded data** (yesterday 9/18). The seven failures are the listings Reyhan's 00:15Z saves pushed yesterday; the nightly job then ran about 12 minutes later on the clock. **This fits a per-listing cycle of about 24 h from the last push (inference).**
- **Sync is clean today:** 0 open nights with a gap over £2 on P12, P11, P13 3064856, P05, P14, P06, P20 and P04 (pricelabs M1; kpi_pack `sync_issues` empty). **The P04 part of the push issue is closed** (4 / 5 / 20 Jan and 19 Feb now equal). Unverifiable: 3090701 (49 open nights), SEG (33), EW13 (20), EW19 (1) (no Smoobu column) and P03 (Channex).
- **Recommendation (row 11, updated):** state the rule: **(a) a fixed nightly time** (then raise the 24 h 12 m drift with PriceLabs support) **or (b) "every listing pushed within 24 h"** (today: 12/19 strict, every live listing under 24 h 13 m). Check whether the P13 Vrbo copy is live (30 h 30 m). Ask PriceLabs support what triggered the unlogged P20 08:07Z and P04 08:15Z refreshes, and why the P02 Vrbo copy (last push 24 Feb 2026) is still push-on.

## 5. Engine moves overnight (not edits): what to check

**Source:** pricelabs H3; market §2; comp-central "Engine moves"; comp-west P13 / P20; occupancy price table. **The market was flat:** no period lost more than 0.6 points; the largest pickups were N1 tonight +4.8 and 23 Dec +4.1 (market). **No market move explains the cuts.**

| Listing | Move (open nights, Smoobu / PriceLabs 21 vs 22 Dec, outside logged saves) | Cause | Check |
|---|---|---|---|
| **SEG** | **-£374 on 32 nights**: NYE 693 / 677 / 714 / 613 / 508 -> **669 / 657 / 675 / 525 / 514 (-£165)**; 24 Jan-19 Feb -£209 (31 of 31 down, third day) | **1 Jan `reason`: uncustomized 505 (demand +35%, seasonality -17%), OBA +10%, DSO -5%: the seasonality recompute, not an edit** (comp-central, pricelabs); NW8 31 Dec 68.4% vs 51.5% (+3.5), 1 / 2 Jan +8.6 / +8.2 vs STLY: **not market-driven** (market) | 3588993 > Seasonality profile and Booking Recency (not read today); row 18 |
| **P11** | **+£422 on 45 nights; +£15-19/night from 21 Jan** (21 Jan 176 -> 191 uncustomized +8-9%) | at Reyhan's 12:07Z refresh, but not explained by the -5% -> -2% save | none (right direction); `reason` on 21 Jan |
| **P20** | -£51 on 29-33 nights: 3 Jan +17, 4-5 Jan -19, 16 Jan -13, **20 Jan 222 -> 246 (lead-29 step up, second day)**, 19 Feb -28 | unlogged 08:07Z refresh | none urgent |
| **P13** | 3064856 -£24, 3090701 -£3: 3-5 Jan -£27 / -£38; **6 Jan 155 -> 175 / 188** | **OBA -10% on 5-6 Jan (comp-west `reason`)**, about -20% yesterday on 6 Jan | P13 occupancy profile (row 18) |
| P05 | +£18: 21 Jan 360 -> 399, 4 Jan +£19, 6 Jan -£17; 29 Dec blocker 2,217 -> 2,198 | not read | `reason` on 21 Jan |
| P12 / P04 / EW19 / P06 | P12 +£81-83 (6 Jan +£20); P04 +£27-29; EW19 30 Dec 334 -> 325; P06 +£4 | engine | none |

- **Unlogged cuts on open nights, summed here: about £461** (SEG -£374, P20 -£51, 3064856 -£24, EW19 -£9, 3090701 -£3; occupancy price table). Yesterday £670. Unlogged rises: P11 +£393 (net of the +£29 save), P12 +£81, P04 +£27, P05 +£18.
- **Forecasts scored (market): 20 Jan 2 of 6** (P13 twins hit; P11, P04, P12, P20 missed: the lead-29 step-down did not happen and P20 stepped up). Only one new forecast: **P20 21 Jan 221 -> about 245 (estimate)**.

## 6. Scott Ellis Gardens (3588993, unmapped): engine cut the NYE run; offer day 31

**Source:** occupancy; pricelabs H2, H3; channel §4; comp-central SEG; market §3a, §5.

- **No Scott Ellis Airbnb booking for 23 days** (last created 29 Nov). Next 30 **25/30 = 83.3%, £5,647.93** (window roll); next 60 28/60 = 46.7%.
- **NYE run (open 29 Dec-2 Jan, min 4 / 4 / 3 / 2 / 2): 669 / 657 / 675 / 525 / 514 = £3,040** (yesterday £3,205). DSOs unchanged since Reyhan's 21 Dec 00:17Z cuts (31 Dec +10%, 1-2 Jan -5%); the -£165 is the engine.

| Stay | Smoobu (21 Dec) | Airbnb card room (channel, 0.720) | comp-central position | Market |
|---|---|---|---|---|
| 29 Dec-3 Jan | £3,040 (£3,205) | **£2,188.80 (-£851.20)** | P11 / -30% band (n 9) | over P75 on 5 of 5 |
| 29 Dec-2 Jan | £2,526 (£2,697) | £1,818.72 | **P17 / -42% band (£860, n 6)**; no rated wider comp | NW8 29-30 Dec -4.4 / -8.3 vs STLY |
| 31 Dec-3 Jan | £1,714 (£1,835) | £1,234.08 | P12 / -44% band; **P0 / -26% rated wider (n 1)** | **NW8 31 Dec 68.4% vs 51.5% (+3.5)**; SEG £675 vs fortnight £501.6 |
| 1-3 Jan | £1,039 (£1,121) | £748.08 | P25 / -54% (n 4) | **1 / 2 Jan +8.6 / +8.2 vs STLY** |

**SEG NYE, one call (conflict 4): revert Reyhan's two cuts, nothing more: 31 Dec +10% -> +20% (675 -> about 737), 1-2 Jan -5% -> 0% (525 / 514 -> about 553 / 541); 29-30 Dec hold (669 / 657). £3,040 -> about £3,156-3,157 (estimate, +£117).**
- All three sections reject the cuts (market: "do not follow the engine's -£165"; comp-central: "minimum: revert"; pricelabs: revert sized at about £3,157). The revert no longer reaches yesterday's £3,329 because the engine's seasonality recompute cut the base underneath it.
- **comp-central's +10% (to about £3,344, +£304 list) is not taken:** the rated sample is n 0-1, SEG has 0 reviews, and the list price is already over the market P75 on 5 of 5 nights (market). The comp signal sits in the band incl. unrated listings.
- **The 20% Special offer (day 31) stays your separate call:** every SEG card is 0.720 x Smoobu + £165; **29 Dec-3 Jan £2,188.80 vs Smoobu £3,040 (-£851.20)**. **Do not stack:** if you end the offer, skip this revert and the late-January rise (row 13).
- **24 Jan-16 Feb (comp-central):** cards **P0 vs kept on every stay (24-28 Jan -35%, 29 Jan-2 Feb -28%, 12-16 Feb -25%), P20-P38 wider**; `recommend(0.47, 0.25, P0)` raise +10%; engine cut another 1-4% overnight; 21 of 24 nights under the NW8 3-bed P25 (£311). Proposed under a-reyhan-2011: **DSO -4% -> +5% on 24 Jan-16 Feb (24 n, £6,777 -> £7,411; e.g. 24 Jan 248 -> 271, 5 Feb 330 -> 361, 13 Feb 310 -> 339)**, with Booking Recency off (row 18). Inside bounds (£170-£4,000).
- **Booking.com test (t-seg-bcom-1812):** still NOT CHECKED (WAF). Expected Standard = ceil(Smoobu x 1.15) for 29 / 30 / 31 Dec / 1 Jan **£770 / £756 / £777 / £604** (channel §13). Cleaning £165 on Airbnb vs £150 elsewhere (t-seg-fee-1312, day 10).

## 7. P06 Marylebone: reopening still unconfirmed (CRITICAL, day 14)

**Source:** occupancy (P06); pricelabs; channel §7; comp-central P06; market §3a.
- Block still from **4 Jan 2027**. Next 30 **10/13 = 76.9%, £2,591.74** (non-blocked; market 40%). Open 24-26 Dec (352 / 361 / 383 = £1,096, exact-only min 3 / 2 / 2; Smoobu = PriceLabs).
- **Numbers only (policy):** Airbnb 24-27 Dec card room £838.43 (0.765); comp-central 24-27 Dec **P20 / -29% wider** (median £484, n 15; was P38), 25-27 Dec P38 / -13%. Rating 4.36 (14). **Comp 854346637654279747 retired (HTTP 410), replaced by 1334694419968887033** (4.68 from 56 reviews, 0.49 km).
- **Decision (row 4):** **(A) Confirm:** record in `policy.json intentional_blocks` (P06 blocked from 4 Jan 2027 only). **(B) Revert:** re-block 24-26 Dec (honour booked stays) and remove the P06 DSOs.

## 8. P11 Camden: first Booking.com sale since 15 Dec; the -2% save recognised; the rest of the January discount still unsupported

**Source:** occupancy (P11); channel §1; comp-central P11; market §2, §3b, §5; pricelabs H1, H3, H4.

**New booking, one figure (conflict 1):** 1-7 Feb, room **£834.47 = 0.844 x the Smoobu rate at booking £989 (-£154.53)**; 0.733 of Booking.com Standard (£1,139: promotions about 26.7%, size only, policy); commission 15.0% of room + cleaning. **Net to owner £709.30 = 0.717 x Smoobu (£71.72 per £100)**, below the Airbnb card at the same lead (about £76.05, estimate) but above an Airbnb booking inside 28 days (£64.64) (channel §10). **First raised-group booking since 15 Dec: P11 net since 18 Oct turns +3 n / -£693.08 (was -3 / -£1,527.55).**

- **Forward:** next 30 **9/30 = 30.0%** vs market 35% (Soft); next 60 **15/60 = 25.0%** (27% vs 27% in `pl_kpis`, was 17%). **Pace 30 -16 n / -£1,345.46 / -34.8%** (21 Dec -30.7%; roll only; STLY incomplete, not used for class). Open in the next 30: 23-25 Dec (230 / 230 / 238, min 2; 25 Dec unsellable as an arrival) and 3-20 Jan (18 n, £2,804).
- **Christmas: hold 0%** (comp-central P100 / +60% kept on 23-25 Dec, n 3, survivor bias; market Camden 25 Dec -13.8 vs STLY).
- **January / February (comp-central, horizon-matched `recommend`; market agrees on direction):**
  - **6-14 Jan: `recommend(0.33, 0.35, P0-P40)` raise +5% = DSO -5% -> 0%** (9 n £1,341 -> £1,411; e.g. 6 Jan 143 -> 151, 11 Jan 141 -> 148). 3-5 Jan hold (P56-P57).
  - **15-20 Jan: -2% -> 0%** (Reyhan's step recognised; £952 -> £971).
  - **21-31 Jan: `recommend(0.27, 0.27, P38-P60)` -> -2% -> 0%** (11 n £2,081 -> £2,124). Changed from yesterday's fix-listing because next 60 moved 17% -> 27% with the booking.
  - **7-14 Feb: kept P14-P29 -> DSO -2% -> +3%** (8 n £1,576 -> £1,658; e.g. 12 Feb 219 -> 230). The wider set says hold on 7-10 Feb, so this is the upper end.
  - **Total about +£214 list** (comp-central "about +£212"; recomputed on today's file). Market: January open nights under the mixed P50 29 -> 25, under P25 12 -> 7 after the save; Camden January +2.6, February +6.5 vs STLY.
- **30-31 Jan orphan (new, pricelabs M4):** min 3 on a 2-night run (£216 / £173) before the new 1-7 Feb stay. **30 Jan min 2, 31 Jan min 1** (t-gapfill-2012; P11 is not P04, so min 1 is allowed).
- **Engine +£15-19/night from 21 Jan (unlogged).** Right direction; no action.

## 9. P04 Barking: pushed and in sync; 1455 day 53; January and February cuts still not supported

**Source:** occupancy; channel §5, §7; comp-east Priority 1 and 1455; market §5; pricelabs M1, M4.

- **Sync closed:** the unlogged 21 Dec 08:15:30Z push set Smoobu = PriceLabs on every open night (4 Jan 149, 5 Jan 147, 20 Jan 123, 19 Feb 170), and it reached Airbnb: 1657 4-7 Jan card £143.33 -> £152.67/n (card/room 0.78; fits the 0.765 layer) (comp-east, pricelabs).
- **Forward:** next 30 **13/30 = 43.3%** vs market 22% (Soft; -1 n roll); booked 21 Dec-3 Jan. `recommend` 30 d raise +10% / 60 d raise +5% (median comp percentile P29, n 9). Quality -0.15 (4.33 (12) vs 4.83 (30)).

| Open stay | Today (DSO) | comp-east | Market | Sized here |
|---|---|---|---|---|
| **4-18 Jan** | 15 n **£1,837** (-10% min 3) | 4-7 Jan P40 / -17.6%; 8-11 Jan P29 / -29.7%; 12-15 Jan P25 / -31.7%; 15-18 Jan P33 / -29.3%; **ranges start at +3% (4-7 Jan) to +25%** | 13 of 15 nights under P25 (£122 vs P50 £153); Barking January 9.3% (-2.4 vs STLY) | **DSO -10% -> +5%: £1,837 -> £2,143** (e.g. 4 Jan 149 -> 174, 8 Jan 115 -> 134, 15 Jan 123 -> 144) |
| **19-31 Jan** | 13 n **£1,672** (-10%) | 21-24 Jan P33 / -15.9%; 22-25 Jan P25 / -18.2%; 25-28 Jan P43 / -12.4%; 29 Jan-1 Feb P29 / -15.0%; ranges start at -3% to +4% | P28-P30 | **DSO -10% -> 0%: £1,672 -> £1,858** (e.g. 22 Jan 133 -> 148) |
| **1-17 Feb** | 17 n **£2,397** (-5% min 4, Reyhan 20 Dec) | 5-9 Feb **P20 / -13.1%** (n 5), range -2% to +15% | Barking February normal (7.2%, +0.8) | **DSO -5% -> -2%: £2,397 -> £2,472** |
| **18-19 Feb** | 169 / 170 (-5%) | inside February (range starts at -2%) | **21.5% / 21.5% vs about 7% (+16.7 / +15.3 vs STLY): half term + Charli XCX O2 19-20 Feb (listed on the O2 arena page; event page not read)** | **DSO -5% -> +5%: 169 / 170 -> 187 / 188** |
| 20 Feb | 202 (-5%) | - | already +£42.4 over its fortnight | hold (market) |

- **Stated override (unchanged):** positioning supports +10% to +25% on early January stays; I stop at **+5% DSO on 4-18 Jan and 0% on 19-31 Jan** (comp-east's own split) because Barking January is 9.3% (-2.4 vs STLY) and the comp 1561622457725657732 (4.0, bottom-10% quality) prices at £110-120/n.
- **February, one call (conflict 6): -2% on 1-17 Feb (comp-east) and +5% on 18-19 Feb (market) are compatible:** comp-east's February range runs -2% to +15%, so +5% on the two compressed nights sits inside it.
- **Min 4 on 1-20 Feb (Reyhan, 20 Dec): 20 open nights at min 4 inside two months** (pricelabs M4), above the policy 2-3 band and the P04 3-night floor. **Confirm or revert to min 3** (row 9; not quantified).
- **1455 (unsynced, 4.69 from 26), day 53: still sells 2-4 Jan (£226/n), 2-5 Jan (£200/n; channel: £599.41 incl. cleaning) and 3-5 Jan (£210/n) over the booked 27 Dec-4 Jan stay, and accepts 2-night stays (2-4, 3-5, 19-21 Jan)** (comp-east 07:01Z, channel 06:58:58Z). It cut 19-21 Jan £226 -> £214/n (cause NOT VERIFIED). Fix (row 2): close 2-3 Jan now, then 24 Dec-4 Jan, then unlist or block everything and map it to 3562176.

## 10. P13 Shepherd's Bush: 3-7 Jan now supported at -8%; 10-20 Jan still under the comps; Monthly 25% on both listings

**Source:** comp-west P13; channel §6; occupancy; market §3b, §5; pricelabs H3.
- **Sold to 2 Jan; no booking change.** Next 30 **12/30 = 40.0%** (market 32%); Soft. Pace +6.7% (the swing from +28.0% is the STLY cut-off moving to 22 Dec 2025; STLY incomplete, not used).
- **Engine (comp-west `reason` on 5-6 Jan):** OBA -10% (was -5% on 5 Jan, about -20% on 6 Jan): 6 Jan 155 -> 175 / 188 (+12.9% / +21.3%), 3-5 Jan down £6-14. **The OBA moves these nights more than Reyhan's DSO does.**
- **January positioning (comp-west; comps flat except three small early-January cuts):**
  - **3-7 Jan: hold (0%) on both twins; range -3% to 0%. CHANGED from yesterday (0% to +3.3%).** Both twins sit at P67-P83 and 21-25% over the review line after the OBA move and two comp cuts on 5-7 Jan. **Reyhan's -8% here is now supported: recognise it.** Yesterday's "3090701 to -5%" is withdrawn (estimate P83 / +11.1%).
  - **10-14 Jan: +3.3% (DSO -8% -> -5%), range 0% to +5.4%** (10-13 Jan P33 / -4.2%; same-id -2.1%).
  - **15-20 Jan: +5.3% (remove the 9 Dec -5%), range 0% to +10%** (15-18 Jan P0 / -21.7%, 8-10% under the line, sixth day).
  - 21-27 Jan hold (range 0% to +5%); 28-31 Jan hold (range -5% to 0%).
- **Twins (policy `twin_listings`):** identical on 7-21 Jan today. Row 17 sets 3064856 at the comp-west level and 3090701 one point lower on 10-20 Jan, and moves 3090701 8-9 Jan to -4% (+1 point) and 7 Jan to -9% (-1 point, inside the -3% to 0% range); 3064856 21 Jan +1% (inside 0% to +5%). After that they differ by £1-£14 on every open night 3-21 Jan.
- **Airbnb Monthly 25% on both listings (new on 3090701):** 3-31 Jan **3064856 -£1,193.25 (25.0% of £4,773), -£238.65 vs 20%; 3090701 -£1,183.00 (25.0% of £4,732), -£236.60 vs 20%** (channel §6). One flat, so one exposure of about £239 per 28-night stay. Author not in the data (row 19).
- **January weekends and 5-7 / 12-14 / 19-21 Feb: P13 is not offered** (min 3 / min 4; comp medians £216.75-£248.75). Reported, not proposed (owner call).
- **a-p13-base-0312: keep base 270 (twelfth day).** Missed compression 14 Feb (England v France, SB 15.3% vs 11.0%): 3064856 182 vs 184.6 fortnight (£2.6; below the threshold for a row).

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **January after Reyhan's -8%** | open 4-11 Jan 8 n £3,187; 21-28 Jan 8 n £2,872 (12-20 and 29-31 Jan booked) | comp-central: at -8% **4-7 Jan P0 / -4%, 7-11 P0 / -5%, 8-11 P0 / -7% kept**; with no DSO every stay is inside the **+9.6% quality line** (4.74 (43) vs 4.50 (17)) except **21-24 Jan at 0% = +14.0%** (the engine raised 21 Jan +11%); market: **SJW January 26.8%, +2.9 vs STLY**, the strongest January | **Row 8: 4-9 Jan -8% -> 0%, 10-11 Jan -5% -> 0%, 22-28 Jan -8% -> 0%; 21 Jan hold -8%: +£466** |
| P05 | Valentine's 13-16 Feb | **426 / 399 / 393 / 397 = £1,615** (-2%) | comp-central: **12-16 Feb £419.50 = P0 / -19% kept (n 3), P17 / -4% wider; +10% supported** | **Row 15: DSO -2% -> +10%, £1,615 -> £1,813** |
| P05 | 29 Dec gap-blocker | £2,198 (+300%, min 1); card £1,681.47 (0.765) | kept n 0 | confirm intent (a-reyhan-0912) |
| P05 | Base 580 | +2.5% vs 4-BR P50 £566; next 30 70.0% vs 41% | still no stay made at the 580 base (occupancy) | hold and record (a-reyhan-1312) |
| P20 | **3-7 Jan** | 247 / 227 / 218 / 224 / 223 = £1,139 (-5%) | comp-west: **3-6 Jan P20 / -17.9%, 3.4% under the x0.85 line**; 5-7 Jan P29; **+5.3% supported (range 0 to +10%)**; same-id comps identical on all 19 stays | **Row 14: -5% -> 0%, £1,139 -> £1,199** |
| P20 | 16-27 Jan | -5% (9 Dec), 12 n £2,685 | **16-19 Jan P12 / -22.3%, 8.6% under the line**; 21-24 Jan P45 / -1.4% | **Row 14: -5% -> 0%, £2,685 -> £2,827** |
| P20 | **26 Dec** | **Blocked in Smoobu (20 Dec 12:17 Smoobu) and now in PriceLabs (£600, min 1; +100% DSO behind it)**; not offered on Airbnb (second day) | comp-west: like-for-like n 0 (18th day) | **Say whether the block is intended (row 12)**; yesterday's "26 Dec too high" call is moot |
| P20 | status / capacity | next 30 **19/29 = 65.5%** vs 32%; rating 5.0 (5); **capacity 6 (day 34)** vs policy 4 | comp-west `personCapacity` 6 (06:58:06Z) | confirm or revert (row 23) |
| P01 | handed back | comp set retired 21 Dec | policy | off the agenda |
| P14 | all nights | **£565 = min; 60 of 60 open nights at the floor**; 0% booked next 7 / 30 / 60 | comp-central P100, +75% to +146% vs kept | **numbers only** |
| P02 / P03 / P07 | blocked | P02 below P25 on December dates (22 Dec 107 vs P25 150; 31 Dec 174 now below P25); P03 31 Dec 374; P07 band £169-£191 | intentional blocks | numbers only; P02 Vrbo copy push on, last push 24 Feb 2026 (t-p02-vrbo) |
| P09 | handed back | 5.0 (5); two comps unpriced for a second day | numbers only | off the agenda |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H1, H2; channel §3; market §2, §3a, §5; comp-central EW.

**21 Dec: both unsold. EW13 unsold again tonight.** EW13 21 Dec lapsed at £183 (min 3); EW19 21 Dec lapsed at £200 (min 1) before tonight's 22-30 Dec arrival. **Tonight EW13 is open at £179, min 3, run 22-28 Dec (7 n, £1,535, min 3/3/3/3/3/2/2)**; `occupancy_next_7` 0%.

**Long stays: the 0.68 leak is unchanged** (channel §3)

| Flat | Stay (Smoobu) | Room | Per night | Paid / 18 Dec reference | Gap vs policy 0.80 |
|---|---|---|---|---|---|
| **EW13** | 4 Jan-8 Feb, 35 n | £4,251.36 | £121.47 | **0.6800 of £6,252** | **-£750.24, exact** |
| **EW19** | 31 Dec-21 Feb, 52 n | £6,704.80 | £128.94 | 0.68 (estimate) | -£1,183.20, estimate |

- Still no open EW 28-night run inside 28 days, so "a last-minute 15% rule applying to 28+ night stays" stays an estimate. **Setting:** Smoobu > Channel Manager > Airbnb > 3593000 / 3593001 > Default pricing rules: no last-minute rule on 28+ night stays (row 3).
- Next 30: EW13 **22/30 = 73.3%**, EW19 **29/30 = 96.7%** (compressed; it rests on the 52-night stay sold at 0.68). Market N1 February **17.0% (-8.4 vs STLY)**, the weakest cell.

**Tonight: N1 compressed; EW13 still at -10% and closed to 2-night stays**
- market: **N1 tonight 60.1% vs fortnight 49.6% (+3.5 vs STLY; +4.8 overnight)**; EW13 £179 vs £219.5 fortnight (n 2, thin): **missed compression £40.5**; 179 under the mixed P50 192.
- comp-central: 23-26 Dec card £199.33 = **P80 / +6% kept (n 5; kept median £216 -> £189 by survivor effect)**, P63 / +9% wider (n 38); `recommend(0.00, 0.54)` lower -7% on kept / fix-listing on wider: **recognise -10% on 23 Dec, no further cut; min 3 -> 2 is the lever.**
- **Call (row 5, conflict 3): split the 21-23 Dec DSO: 22 Dec (tonight) -10% -> 0% (179 -> about 199, same-day; only if done before the evening); 23 Dec keep -10% (183); 22-26 Dec min 3 -> 2** (opens 22-24, 23-25, 24-26, 25-27, 26-28 Dec). **EW13 28 Dec min 2 -> 1** (29 Dec is a check-in).
- **EW13 24-27 Dec** (218 / 221 / 227 / 234): over the mixed P50 on soft nights (N1 -4.9 to -12.5 vs STLY; market "LOWER") but P50-P67 kept (comp-central fix-listing). **Hold today with min 2; market's trigger: -5% if still unsold at 23 Dec 23:00 London (estimate).**
- **EW19 30 Dec £325 min 1: hold** (P100 / +38% wider, n 3).

**Open EW cards below the £150 floor (channel §3):** **EW13 3-4 Jan card room £131.76** (Smoobu £183 x 0.720): **£18.24 under the floor** (yesterday £132.48). EW13 24-27 Dec £159.84/n; 27-29 Dec £182.52/n; EW19 30-31 Dec £234.00; EW13 22-25 Dec (lead 0) £464.00 = 0.800. The floor applies before Airbnb's layers: **the fix is the offer and the hidden layer, not the floor.**

**EW13 February (conflict 2):** Reyhan saved -3% on 8-28 Feb (-£89). market recognises it (N1 February -8.4 vs STLY; EW13 212-234 vs N1 mixed P50 170-180 and P75 about 219-221); comp-central rejects it (**P22-P25 kept**, `recommend` raise +10%, "at minimum revert to 0%"). **Call: revert to 0% (8-19 Feb £2,638 -> £2,722, +£84 list); +10% not taken** (stated override: N1 February is the softest cell at -8.4 vs STLY and EW13 already sits over the 1-bed P75; the comp raise rests on 1-2 bed kept comps, while vs 1-bed-only wider EW13 is +17% to +31%). Your direction (cut PriceLabs discounts) and the comps agree on 0%; the market argues only against a rise.

**Recommended setup (rows 5-6, a-reyhan-2112 / a-eaglewharf-0212, day 21)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 22 Dec (tonight) | -10% min 3 (Reyhan 11:15:40Z) | **0%; min 2** | market N1 compressed (60.1% vs 49.6%) |
| 2 | EW13 23 Dec | -10% min 3 | **keep -10%; min 2** | comp-central P80 kept, no further cut |
| 3 | EW13 24-26 Dec min stay | 3 | **2** | comp-central: 2-night Christmas stays cannot book |
| 4 | EW13 28 Dec | min 2 | **min 1** | 29 Dec check-in |
| 5 | EW13 8-28 Feb | -3% (Reyhan 11:15:55Z) | **0%** | comp-central P22-P25 kept |
| 6 | Minimum price | **150** (Reyhan 16 Dec) | **165** on both (confirm or revert) | lowest open night EW13 22 Dec £179; the floor never protects the card |
| 7 | 20% Special offer | on (both) | **End** (your call; visible discount) | every EW card 0.720; EW13 3-4 Jan card £131.76 < floor |
| 8 | Hidden Airbnb layers | 0.9 on short stays; extra 15% on 28+ night stays inside 28 days (0.68) | **Remove** (row 3) | channel §3 |
| 9 | Occupancy profile / recency | **Aggressive (-30% at 10% occupancy within 15 days); Booking Recency ON** (read live 21-22 Dec) | **Market Driven; recency off; Orphan factor off** (row 18) | pricelabs `get_customizations` 3593000 |
| 10 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

`base_price` changed on **no listing**; no min or max change (pricelabs M5, `listing_data.json` 21 vs 22 Dec). Base vs bedroom-matched P50 from **today's `market.csv`** (pricelabs M3; market §1). PriceLabs recommended base: as read 21 Dec (not re-read today).

| Ref | Base / PL rec (21 Dec) | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 200 | 43.3% vs 22%; +16.3% vs 2-BR P50 £172; **open average £122.41, -28.8% vs P50**; January P25-P43 vs comps; `recommend` +10% / +5% | **Confirm 200 and record, or revert to 220.** Levers: DSOs and OBA (rows 9, 18) |
| **P05** | **580** / "Unavailable" | 70.0% vs 41%; q +0.096; +2.5% vs 4-BR P50 £566; no stay made at 580 yet | **Hold 580 and record it.** Lever: Reyhan's -8% (row 8) |
| P06 | 357 / 357 | reopening unconfirmed; q -0.124; -15.6% vs P50 £423 | **Hold** (numbers only) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 278 | 30.0% vs 35% (next 60 27% vs 27%); -1.4% vs P50 £290; **open average £166.76, -42.5% vs P50**; 6-14 Jan P0-P40 kept, `recommend` +5% | **Hold 286**; the rec 278 cut is not supported |
| P12 | 299 / 288 | +45.9% vs 2-BR P50 £205; continuing 30.0% vs 34% | **Hold; handback decision first** |
| **P13** | **270** / 250 (3064856), 254 (3090701) | 40.0% vs 32%; +24.4% vs P50 £217; open average £166.00, -23.5% vs P50; January P0-P83 | **Keep 270 and record it (twelfth day). 250 not supported** |
| P14 | **565** / 524 | 0% vs 30%; 60 of 60 at £565; P100 | **Numbers only** |
| P20 | 330 (your 350) / 331 | 65.5% vs 32%; +32.5% vs P50 £249; open average £230.30, -7.5% vs P50; January P12-P50 | **Conflict: confirm 350 or record 330.** January lever is the DSOs (row 14) |
| Scott Ellis | 450 / 450 | +16.9% vs 3-BR P50 £385; next 30 83.3% vs 37%; late January cards P0 kept (0.720 layer) | **Hold 450; record it** |
| Eagle Wharf 13 | 295 / 292 | +70.5% vs 1-BR P50 £173; next 30 73.3%; 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 308 | +70.5% vs P50 £173; next 30 96.7% | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **P11 booking paid ratio (basis).** occupancy / channel **0.844 x Smoobu / PriceLabs £989 (-£154.53)**; channel / occupancy **0.733 x Booking.com Standard £1,139** (promotions about 25-27%); comp-central **0.649 x list incl. cleaning** (£989 x 1.15 + £149) and commission **17.7% of total**; channel / occupancy commission **15.0% of room + cleaning**. **Used: 0.844 x Smoobu, with commission 15.0% of room + cleaning.** Why: every price proposal here is sized on the Smoobu / PriceLabs room rate, so paid room / Smoobu room is the factor that turns a PriceLabs move into paid revenue (used for P11 in rows 16 and 20). 0.733 measures the Booking.com promotions, which policy says to size only; 0.649 puts cleaning in the denominator, so it is not a room-to-room ratio. 17.7% is the same £147.52 over room alone; Smoobu reports commission on room + cleaning, which gives 15.0% (not above 15%, so not a booster question). Caveat: if the booking came after Reyhan's -2% (rate about £969, estimate), the ratio is 0.861; the pre-save `booked_price` supports £989.
2. **EW13 February:** market "recognise -3%" vs comp-central "+10%, at least 0%". **One call: revert to 0% (+£84 list).** The comps (P22-P25 kept) and your direction reject the cut; the market's -8.4 vs STLY argues against a rise, not for a discount (Eagle Wharf section).
3. **EW13 23 Dec (and tonight):** market / pricelabs "0%, about £203 on 23 Dec" vs comp-central "accept -10%, no further cut; min 3 -> 2". **One call: tonight 22 Dec to 0% (the only compressed N1 night: 60.1% vs 49.6%); 23 Dec keep -10% (not compressed: 49.5%, -4.1 vs STLY; comp-central P80 kept); 22-26 Dec min 3 -> 2 (both agree min stay is the lever).**
4. **SEG NYE:** revert-only (about £3,156-3,157) vs comp-central +10% (+£304 to about £3,344). **One call: revert only** (section 6). Both sources agree on the revert; the +10% rests on rated n 0-1, 0 reviews and a band incl. unrated listings, while the list is already over the market P75 on 5 of 5 nights. Not stacked with the offer.
5. **P13 3-7 Jan:** comp-west now "hold 0% (range -3% to 0%); recognise Reyhan's -8%" vs yesterday's proposals ("hold 3064856; 3090701 -8% -> -5%"). **comp-west used: recognise -8% on both; yesterday's 3090701 -5% is withdrawn** (it would now be P83 / +11.1%). The twins still differ on 3-6 Jan by engine; 7 Jan is handled in row 17.
6. **P04 February:** comp-east "-5% -> -2% (+£86) or 0% (+£144) on 1-19 Feb" vs market "exempt 18-19 Feb and +5%". **Compatible: -2% on 1-17 Feb and +5% on 18-19 Feb;** +5% sits inside comp-east's February range (-2% to +15%). 20 Feb hold (market: already +£42.4 over its fortnight).
7. **P11 booking timing:** channel "56 minutes after Reyhan's 12:06:38Z save" (Smoobu 13:03 read as UTC) vs pricelabs / occupancy "booked before the 12:07Z refresh" (`booked_price` = pre-save prices). **pricelabs / occupancy used (inference):** at the UTC+1 offset seen on one Smoobu record the booking is about 12:03Z. The save is recognised on its own evidence, not credited with the sale.
8. **P05 January size:** comp-central "4-11 and 22-31 Jan to 0%, 21 Jan hold -8% (+£465)" vs market "-5% at most, a-reyhan-2012 sizing stands". **comp-central used** (bedroom-matched comps and the +9.6% quality line; the market P50 is a mixed band). Recomputed on today's file: **+£466** (row 8).
9. **P11 21 Jan-15 Feb:** yesterday comp-central "fix-listing 0%"; today "-2% -> 0% and 7-14 Feb +3%" because next 60 moved 17% -> 27% with the booking. **Today's call used**; 7-14 Feb is the upper end (wider set says hold on 7-10 Feb).
10. **The 22 Dec 00:12-00:31Z wave:** pricelabs (nightly sync; no save after 12:06:39Z) and comp-central / comp-west / market (inference) agree. **Nightly sync.**
11. **IP count:** comp-central and market "two different IP addresses on one login" vs pricelabs "the P11 save from a third". **pricelabs used** (it read every listing's log).
12. **Engine sums:** occupancy (Smoobu list diff by unit) vs pricelabs (causes by listing). **occupancy for the £ totals, pricelabs / comp-central for the causes** (section 5).
13. **P13 Monthly:** channel today -£238.65 (3064856) vs yesterday -£239.90 (on a £4,798 base). **Today's figure used**; one flat, one exposure.

## Executive summary

1. **One booking since yesterday: P11 Booking.com 1-7 Feb, £834.47 (£139.08/n), lead 41-42 days: the first Booking.com booking since 15 Dec and the first in the 18 Oct raised group since 15 Dec.** It paid **0.844 of the Smoobu rate (-£154.53)** after stacked promotions (0.733 of Standard; policy, size only) and nets the owner £71.72 per £100. Nothing else was booked.
2. **Reyhan saved again on 21 Dec daytime (new id a-reyhan-2112; 5 entries; the P11 save from a third IP address on one login).** Recognised: **P11 15 Jan-28 Feb -5% -> -2% (+£29 on 15-20 Jan)**, but its min 3 makes **30-31 Jan an unsellable 2-night run before the new stay (30 Jan min 2, 31 Jan min 1)**. Against the evidence: **EW13 8-28 Feb -3% (-£89; revert to 0%)** and EW13 tonight still -10% min 3 on a compressed N1 night (to 0%, min 2). **Yesterday's list was not applied** (a-reyhan-2012, a-eaglewharf-0212, t-scott-ellis-2011, a-p20-dec-0212); a-discount-cut only on P11 15-20 Jan.
3. **The engine cut Scott Ellis NYE £3,205 -> £3,040 overnight with no edit** (1 Jan seasonality -17%) while NW8 is +3.5 / +8.6 / +8.2 vs STLY on 31 Dec-2 Jan. Reverting Reyhan's cuts now gives about **£3,157**, not £3,329. The offer (-£851.20 on 29 Dec-3 Jan, day 31) stays your separate call.
4. **Refresh day 35: 12/19 on the strict rule (yesterday 9/18).** The nightly sync pushed live listings without a save for the first time in ten nights, about 24 h 12 m after each listing's last push; **the P04 mismatch is closed** by an unlogged 08:15Z push. P13 Vrbo copy at 30 h 30 m.
5. **Still critical:** P12 day 19 (50 open nights £10,491, **now fed by the nightly sync**); 1455 day 53 (2-3 Jan still sellable over a booked stay, 2-night stays); P06 day 14; hidden Airbnb layers day 54 (ledger unchanged; 15 of 15 P13 / P20 cards fit 0.765 / 0.900 + £150). **New: P13 3090701 Monthly 20% -> 25% overnight (author not in data): both P13 listings now 25%.**
6. **The comps still reject the PriceLabs discounts:** P04 January (+£306 / +£186 list) and February; P05 January (+£466); P11 6 Jan-14 Feb (+£214); P20 3-7 / 16-27 Jan (+£202); P13 10-20 Jan; SEG late January (+£634); P05 Valentine (+£198). **P13 3-7 Jan is the exception: -8% is now supported (comp-west).**

**Last 30 nights (22 Nov-21 Dec, 14 units with Smoobu history):** occupancy **36.7%**, ADR **£219.30**, RevPAR **£80.41**, revenue **£33,772.77**, **154 nights** (kpi_pack `portfolio_last30`; 21 Dec: 37.6% / £219.30 / £82.50 / £34,649.41 / 158).
- Reconciliation (occupancy): **window roll only. 21 Nov out 9 n / £1,833.00** (P01 £152.13, P04 £122.40, P05 £458.77, P06 £214.20, P09 £102.71, P11 £215.06, P12 £202.47, P13 £127.08, P20 £238.18); **21 Dec in 5 n / £956.35** (P04 £114.49, P06 £253.37, P11 £274.05, P13 £110.44, P20 £204.00). 158 - 9 + 5 = 154; £34,649.41 - £1,833.00 + £956.35 = £33,772.76 (pack £33,772.77, 1p rounding). P05 21 Dec and P14 lapsed.
- Last 365 (22 Dec 2025-21 Dec 2026): **2,319 n, £436,724.85**, occupancy 48.9%, ADR £188.32, RevPAR £92.04 (21 Dec 2,318 / £436,392.29 / 48.9% / £188.26 / £91.97; 21 Dec 2025 out 3 n / £509.29, 21 Dec 2026 in 4 n / £841.86 ex P04; 1p rounding; P04 null in the pack).

**Next 30 (22 Dec-20 Jan), handback-aware: 84/192 = 43.8%, £22,762.13** (21 Dec 88/193 = 45.6%, £23,505.41). 88 - 5 + 1 = 84; 193 - 7 + 6 = 192; £23,505.41 - £956.35 + £213.08 = £22,762.14 (1p). **Continuing: 93/222 = 41.9%, £24,615.20.**

**Next 60 (22 Dec-19 Feb), handback-aware: 106/372 = 28.5%, £27,379.48** (21 Dec 105/373 = 28.2%); 105 - 5 + 6 (P11 new) = 106. **Continuing: 115/432 = 26.6%, £29,232.55.**

**Pickup: one new booking since 21 Dec (P11, 6 n, £834.47). 7 days (made 16-22 Dec, mapped): 2 bookings / 9 n / £1,177.95** (P04 Airbnb 21-24 Dec 3 n / £343.48; P11 Booking.com 1-7 Feb 6 n / £834.47), both confirmed (= kpi_pack `pickup_7d`). Net: handback-aware +9 n / +£1,177.95; continuing +1 n / -£320.38 (P12 Booking.com 20-28 Dec, made 15 Dec, cancelled 17 Dec). Unmapped +87 n / +£10,956.16 (the two EW long stays, made 17 Dec; unchanged).

## What changed since 21 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): first movement in five days, all P11

Method unchanged (occupancy): stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp` from `data/snapshots/2026-12-22/reservations.csv` joined to the 22 Dec Smoobu pull (723 of 723 rows matched); cumulative.

| Group | Net since the rise (22 Dec) | 21 Dec |
|---|---|---|
| **Raised group, continuing** | **+88 n / +£20,626.45** | +82 / +£19,791.98 |
| **Raised group, handback-aware** | **+78 n / +£18,584.35** | +72 / +£17,749.88 |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 34 n / £7,955.67) | +44 n / +£10,628.68 | +38 / +£9,794.21 |
| Raised, like-for-like, continuing | +54 n / +£12,670.78 | +48 / +£11,836.31 |
| Unraised (P02, P08, P10, P14, P20) | +70 n / +£12,699.57 | unchanged |
| P04 (comparison) | +60 n / +£7,438.41 | unchanged |
| P13 (comparison) | +31 n / +£4,992.51 | unchanged |
| **Change since 21 Dec** | **+6 n / +£834.47, all P11 (1-7 Feb)** | - |

| Ref | Net since 18 Oct (22 Dec) | Change vs 21 Dec |
|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none; handed back after 20 Dec |
| **P05** | **+27 / +£8,580.95** (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none; still no stay made at the 580 base |
| **P06** | **+40 / +£9,301.44** (like-for-like +6 / +£1,345.77) | none |
| P09 | -3 / -£244.70 | none (handed back) |
| **P11** | **+3 / -£693.08** (made 49 / £8,299.06, cancelled 46 / £8,992.14) | **+6 / +£834.47** (was -3 / -£1,527.55): net nights positive for the first time |
| **P12** | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Reading: hold the bases.** One booking moved the group; P11's net £ is still negative and its booking paid 0.844 of the rate. Samples stay at 1-22 bookings per unit. Context only (occupancy): raised group made 44 bookings / 196 n in the 64 days after the rise vs 89 / 510 n in the 64 days before, but the windows sell different seasons and are not handback-aware, so this does not isolate the price rise.

### Per property
| Ref | Change since 21 Dec |
|---|---|
| P01 | Handed back; comp set retired; pushed 04:39Z (nightly) |
| P02 | Intentional block; pushed 00:12:32Z (23h59m40s); 31 Dec now below P25; Vrbo copy push on, last push 24 Feb 2026 |
| P03 | Intentional block; Channex push 02:59:40Z |
| P04 | **Unlogged push 21 Dec 08:15:30Z closed the 4 sync mismatches (Airbnb 4-7 Jan card +£9.33/n)**; no new save; 1455 day 53 still sells 2-3 Jan and takes 2-night stays; next 30 43.3% (roll); 1-20 Feb min 4 (20 nights) |
| P05 | 21 Dec lapsed at £1,952 (gap-blocker); engine 21 Jan +£39, 29 Dec blocker £2,198; 4.74 from 43 reviews (+1); Reyhan's January -8% still live; next 30 70.0% |
| P06 | Pushed by the nightly sync 00:29:55Z; 24-26 Dec £1,096 (+£4); comp 854346637654279747 retired (HTTP 410) and replaced; block from 4 Jan (day 14) |
| P07 | Intentional block; numbers only |
| P08 | Handed back; pushed 05:24:13Z |
| P09 | Handed back; two comps unpriced (second day) |
| P10 | Handed back |
| P11 | **New Booking.com 1-7 Feb (£834.47, 0.844 of £989)**; **Reyhan 15 Jan-28 Feb -2% min 3 (recognised; 30-31 Jan orphan)**; engine +£15-19/night from 21 Jan (+£422 on 45 nights); P11 Vrbo pushed 12:10:42Z; next 30 30.0%, next 60 25.0%; pace -34.8% |
| P12 | Day 19; **re-pushed by the nightly sync with no save (00:28:42Z)**; 50 open nights £10,491; engine +£83; Christmas band median fell £15-23 |
| P13 | Engine OBA: 6 Jan 155 -> 175 / 188, 3-5 Jan down; twins identical on 7-21 Jan; **3090701 Monthly 20% -> 25% (both now 25%)**; 3-7 Jan -8% now supported (comp-west); P13 Vrbo copy 30 h 30 m; next 30 40.0% |
| P14 | No edit; 60 of 60 at £565; 0 / 0 / 0% booked |
| P15 | Not connected (t-unmapped); reference comps (comp-east) £144.50-£169.33 (n 2-6) |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £166-£214 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | **26 Dec now Blocked in PriceLabs too (£600)**; unlogged refresh / push 21 Dec 08:07Z; 20 Jan 222 -> 246 (lead-29 step), 19 Feb 270 -> 242; capacity 6 day 34; next 30 65.5% (19/29) |
| Scott Ellis | **Engine NYE £3,205 -> £3,040 (1 Jan 613 -> 525, seasonality); late January -£209**; no save; offer day 31; no Airbnb booking 23 days; next 30 83.3% |
| Eagle Wharf 13 | **21 Dec unsold; tonight unsold (£179 min 3)**; Reyhan 21-23 Dec -12% -> -10% min 3, **8-28 Feb -3% (-£89)**; 3-4 Jan card £131.76 < floor; next 30 73.3% |
| Eagle Wharf 19 | 21 Dec unsold (£200, min 1); 22-30 Dec stay checks in tonight; 30 Dec 334 -> 325 (engine); next 30 96.7% |

### Open plan items: status today
| Item | Status 22 Dec (evidence) |
|---|---|
| a-p12-handback-0412 | **Day 19, undecided; 50 open nights / £10,491; now pushed by the nightly sync** |
| t-p04-doublebook | **Not fixed, day 53;** 1455 sells 2-4 / 2-5 / 3-5 Jan over the booked 2-3 Jan; takes 2-night stays |
| a-p06-reopen-0912 | **Day 14, unconfirmed;** 24-26 Dec £1,096 open |
| a-airbnb-rules | **Day 54;** ledger unchanged £5,992.86 / £8,591.72; 15 of 15 P13 / P20 cards fit 0.765 / 0.900 + £150; P12 28-day layer visible again |
| **a-reyhan-2112 (new)** | Reyhan's 21 Dec daytime saves: 5 entries (section 2) |
| a-reyhan-2012 | **Not reverted;** only EW13 21-23 Dec moved (to -10%); P13 3-7 Jan part now supported |
| a-eaglewharf-0212 | **Not applied;** February cut instead of raised |
| a-discount-cut | **Partly** (P11 15-20 Jan -2%) |
| t-scott-ellis-2011 | **Not applied;** engine cut NYE to £3,040; revert now about £3,157 |
| a-p20-dec-0212 | **Not applied;** 26 Dec now Blocked in PriceLabs |
| t-pl-push-1811 | **Day 35: 12/19 strict; P04 part closed;** nightly sync drift 24 h 12 m; P13 Vrbo 30 h 30 m |
| t-p13-monthly25-0512 | **Worse:** 3090701 20% -> 25%; both listings 25% |
| t-gapfill-2012 | EW19 21 Dec min 1 lapsed unsold; **new candidate P11 30-31 Jan**; EW13 28 Dec still min 2 |
| t-comps | **P06 comp replaced (HTTP 410)**; no other replacement |
| a-tidy | P20 26 Dec block now in the pack (closed point); pagination fault day 26; `booked_price` moved on 179 of 210 nights |

**Closed today: 0.** No open item is fixed or moot on today's data (the P04 sync part of t-pl-push-1811 is closed, but the item stays open for the rule and the drift). **New today: 1 (a-reyhan-2112; checked: not in the 193-id list).** No done, dismissed or dropped id reused. **Open: 62** (61 + 1).

## Actions - 2026-12-22

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items first (P12, double booking, hidden layers, P06, Reyhan's saves and Eagle Wharf tonight, the SEG NYE revert, P05 / P04 January), then by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 22 Dec, handback-aware). Upper bounds; elasticity is not measured.
- Channel factors (channel §2, §8; comp-west fits): Airbnb **0.765** at lead 1-28, **0.900** at lead 29+, **0.800** EW same day; Scott Ellis and Eagle Wharf **0.720**. **P11 (Booking.com only) 0.844** (today's booking, conflict 1; was 0.763 carried). P04 sells on both channels: booked share only.
- Booked shares (occupancy 22 Dec): next 30 P04 0.433, P05 0.700, P11 0.300, P13 0.400, P20 0.655, Scott Ellis 0.833, EW13 0.733; next 60 P04 0.217, P05 0.500, P11 0.250, P13 0.200, P20 0.441, Scott Ellis 0.467, EW13 0.667.

**Bounds** (`listings.csv` 22 Dec, unchanged): P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-2,000; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (rows 5-6 ask to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P12 | **a-p12-handback-0412 (critical, day 19): decide today.** (A) Handed back: block 2699998 from tonight (22 Dec) except the booked 28 Dec-5 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; turn off Sync on 2699998 and the Vrbo copy `_386e…`. Reyhan's P12 DSOs become moot. (B) Continuing: update `policy.json handbacks.P12`, then row 22. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs 2699998 / `_386e…` > Sync; `policy.json` | pricelabs C1: **50 open nights £10,491** (23 Dec-19 Feb) + 20 Feb + tonight £209; **pushed by the nightly sync 22 Dec 00:28:42Z with no save**; comp-east: bookable on 14 of 17 stays | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 next 30 | Corentin | 2026-12-22 |
| 2 | P04 | **t-p04-doublebook (critical, day 53). Close 2-3 Jan on 1455 now**, then 24 Dec-4 Jan, then unlist 1455 (or block every night) and map it to 3562176. Its 2-night stays break the 3-night rule. | Airbnb host 551951609 > listing 1455876748739910219 > Calendar | channel §5 (06:58:58Z): **2-5 Jan £599.41 incl. cleaning bookable over the booked 27 Dec-4 Jan stay**; comp-east (07:01Z): 2-4 Jan £226/n, 3-5 Jan £210/n, 19-21 Jan 2-night stay £214/n bookable | Not quantified (exposure: relocation on a booked stay) | Corentin | 2026-12-22 |
| 3 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 54) + t-ew-longstay-1812.** (a) Read the Airbnb breakdowns of EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan, P13 15-22 Dec and P04 21-24 Dec. (b) Read Smoobu Airbnb Default pricing rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. (c) Then remove the hidden 0.9 and the 15% last-minute within 28 days; on EW13 / EW19 stop any last-minute rule applying to 28+ night stays. Keep visible discounts. Change nothing until read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §2: **0.765 at lead 1-28 on P04 1657, P05, P06, P12, P13 x2, P20; 0.900 at lead 31-34 re-tested (P05, P13 x2)**; comp-west: **15 of 15 P13 / P20 cards fit 0.765 / 0.900 + £150**; comp-east: P12 18-21 / 19-21 Jan cards -3% to -5% as 19 Jan crossed 28 days while the room rose; 11 of 12 post-21 Oct Airbnb bookings below policy | **Realised £5,992.86 confirmed; £8,591.72 incl. estimates (unchanged)** | Corentin | 2026-12-22 |
| 4 | P06 | **a-p06-reopen-0912 (critical, day 14): confirm the reopening of 22 Dec-3 Jan, or revert.** (A) Confirm: `policy.json intentional_blocks` P06 = from 4 Jan 2027 only. (B) Revert: re-block 24-26 Dec, honour booked stays, remove the P06 DSOs. | `policy.json`; Smoobu > Calendar > 3288517 | occupancy: block from 4 Jan; 10/13 = 76.9%, £2,591.74; 24-26 Dec £1,096 open (Smoobu = PriceLabs) | Not quantified (a decision). At stake: £1,096 open | Corentin | 2026-12-22 |
| 5 | EW13 P11 | **a-reyhan-2112 (new): Reyhan's 21 Dec 11:12:53-12:06:39Z saves (5 entries; the P11 save from a third IP address on one login).** **EW13, today:** split 21-23 Dec: **22 Dec (tonight) -10% -> 0% (179 -> about 199)**, **23 Dec keep -10% (183)**; **22-26 Dec min 3 -> 2**. **EW13 8-28 Feb -3% -> 0%** (8-19 Feb £2,638 -> £2,722; e.g. 8 Feb 216 -> 223, 13 Feb 234 -> 241). **P11: recognise 15 Jan-28 Feb -2%; set 30 Jan min 2 and 31 Jan min 1** (orphan before the new 1-7 Feb stay); confirm the February -2% (prior value unknown; row 16 sizes the rest). **Ask: who uses the third IP address on Reyhan's login?** | PriceLabs 3593000 > DSO 21-23 Dec / 8-28 Feb / min stay; PriceLabs 3064196 (+Vrbo copy) > DSO 30-31 Jan min stay; PriceLabs account users | pricelabs H1 (log, `get_listing_date_overrides` 3593000 / 3064196); market: **N1 tonight 60.1% vs 49.6% (+3.5), missed compression £40.5**, 23 Dec 49.5% normal; comp-central: **23-26 Dec P80 kept, recognise -10%; min 3 blocks four 2-night stays; February P22-P25 kept, at least 0%**; pricelabs M4: **P11 30-31 Jan £216 / £173 unsellable (min 3 on 2 nights)** | £20 x 0.800 x 0.733 + £84 x 0.720 x 0.667 = **£52** (upper bound; EW13 next 7 is 0%, so £0 tonight is possible). P11 orphan: not quantified (£389 list unsellable as arrivals) | Corentin / Reyhan | 2026-12-22 |
| 6 | EW13 EW19 | **a-eaglewharf-0212 (day 21), rest of the setup.** **EW13 28 Dec min 2 -> 1**; minimum price 150 -> 165 on both; occupancy profile Aggressive -> Market Driven, Booking Recency off, Orphan factor off on both (row 18); end the 20% offer (your call); EW13 24-27 Dec hold with min 2 (-5% if unsold at 23 Dec 23:00 London, market trigger, estimate); EW13 3 Jan +20% and EW19 30 Dec £325 min 1: hold. | PriceLabs 3593000 / 3593001 > DSO / Min price / Customizations; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts | pricelabs H2: 28 Dec still min 2 before a 29 Dec check-in (£273); floor 150; **Aggressive OBA and Recency ON read live**; channel §3: **EW13 3-4 Jan card £131.76, £18.24 under the floor**; comp-central EW19 30 Dec P100 / +38% wider (n 3) | Not quantified (setup; DSO effect sized in row 5) | Corentin | 2026-12-22 |
| 7 | P05 P04 P13 SEG P12 P11 P06 EW19 | **a-reyhan-2012 (Reyhan's 20-21 Dec sessions): still not reverted.** Confirm or revert: P05 January -8% (row 8); P04 February -5% min 4 (row 9); SEG 31 Dec +10% and 1-2 Jan -5% (row 10); P13 10-14 Jan -8% (row 17); P12 overrides (with row 1). **Recognise (updated):** EW13 23 Dec at -10% (moved by a-reyhan-2112); **P13 3-7 Jan -8% (comp-west now supports it)**; P11 23-25 Dec 0%; EW13 3 Jan +20%; EW19 21 Dec min 1 (lapsed unsold). | PriceLabs 3166592 / 3562176 / 3064856 / 3090701 / 3588993 / 2699998 > DSO | pricelabs H2 (live DSOs); comp-central P05 P0 / -4% to -7% kept at -8%; comp-east P04 5-9 Feb P20 / -13.1%; comp-west P13 3-7 Jan P67-P83 (hold), 10-13 Jan P33 / -4.2% | Sized in rows 8, 9 and 17 (P05 £231 + P04 February £24 + P13 10-14 Jan £8 = **£263** under this id) | Corentin | 2026-12-22 |
| 8 | P05 | **a-reyhan-2012 (P05 January): DSO 4-9 Jan -8% -> 0%** (407 / 379 / 380 / 399 / 409 / 413 -> **442 / 412 / 413 / 434 / 445 / 449**); **10-11 Jan -5% -> 0%** (404 / 396 -> 425 / 417); **22-28 Jan -8% -> 0%** (370 / 371 / 341 / 329 / 344 / 352 / 366 -> **402 / 403 / 371 / 358 / 374 / 383 / 398**); **21 Jan hold -8% (399)**. Open January excl. 21 Jan **£5,660 -> £6,126**. Min stays as set. | PriceLabs 3166592 > DSO | comp-central: **at -8% 4-11 Jan stays P0 / -4% to -7% kept; with no DSO every stay inside the +9.6% quality line (4.74 (43) vs 4.50 (17)); 21-24 Jan at 0% = +14.0% (outside), so 21 Jan holds**; market: **SJW January 26.8%, +2.9 vs STLY**; next 30 70% vs 41% | £250 x 0.765 x 0.700 + £216 x 0.900 x 0.500 = **£231** (upper bound) | Corentin | 2026-12-23 |
| 9 | P04 | **a-p04-dec-0912 + a-reyhan-1912 + a-reyhan-2012 (P04).** **(a) DSO 4-18 Jan -10% -> +5%** (£1,837 -> **£2,143**; e.g. 4 Jan 149 -> 174, 8 Jan 115 -> 134, 15 Jan 123 -> 144); **19-31 Jan -10% -> 0%** (£1,672 -> **£1,858**; e.g. 22 Jan 133 -> 148); min 3 kept. **(b) February: 1-17 Feb -5% -> -2%** (£2,397 -> £2,472), **18-19 Feb -5% -> +5%** (169 / 170 -> 187 / 188); 20 Feb hold. **(c) 1-20 Feb min 4 -> 3: confirm or revert Reyhan's min 4.** **Stated override:** positioning supports +10% to +25% on 4-18 Jan; I stop at +5% / 0% because Barking January is 9.3% (-2.4 vs STLY) and the new comp prices at £110-120/n. | PriceLabs 3562176 > DSO / min stay | comp-east: **4-18 Jan P25-P40, -17.6% to -31.7% vs comp median, ranges start at +3% to +25%; 19-31 Jan ranges start at -3% to +4%; 5-9 Feb P20 / -13.1%, range -2% to +15%**; `recommend` +10% / +5%; market: **13 of 15 nights 4-18 Jan under P25; Barking 18-19 Feb 21.5% (+16.7 / +15.3 vs STLY)**; pricelabs M4: **20 open nights at min 4 inside two months** | £306 x 0.433 + £186 x 0.217 + (£75 + £36) x 0.217 = **£197** (upper bound; £173 under a-p04-dec-0912, £24 under a-reyhan-2012) | Corentin / Reyhan | 2026-12-23 |
| 10 | SEG | **t-scott-ellis-2011 + a-reyhan-2012 (SEG NYE), one call: DSO 31 Dec +10% -> +20% (675 -> about 737, min 3 kept) and 1-2 Jan -5% -> 0% (525 / 514 -> about 553 / 541, min 2 kept); 29-30 Dec hold (669 / 657).** NYE run £3,040 -> **about £3,156-3,157 (estimate)**. The 20% Special offer (day 31) is your separate call; do not stack (if ended, skip this). | PriceLabs 3588993 > DSO; Airbnb 1823298025501355473 > Pricing > Discounts > Special offer | market: NW8 31 Dec 68.4% vs 51.5% (+3.5), 1 / 2 Jan +8.6 / +8.2 vs STLY; **engine -£165 not market-driven (1 Jan seasonality -17%)**; comp-central: band P17 / -42% (n 6), "minimum: revert" (+£117); channel §4: **29 Dec-3 Jan card £2,188.80 vs Smoobu £3,040 (-£851.20)** | £117 x 0.720 x 0.833 = **£70** (upper bound). Offer alternative, not additive: 0.18 x £3,040 x 0.833 = £456 | Corentin | 2026-12-23 |
| 11 | Portfolio | **t-pl-push-1811 (high, day 35). State the rule:** (a) fixed nightly time, or (b) every listing pushed within 24 h. Then raise with PriceLabs support: the 24 h 12 m per-listing drift (7 listings failed by 12-13 min); the unlogged P20 08:07Z and P04 08:15Z refreshes; P13 Vrbo copy 30 h 30 m; P02 Vrbo push on since 24 Feb 2026. Check whether `_units_0001_3d48…` is live. | PriceLabs > Account > Sync settings; PriceLabs support; `policy.json` | pricelabs C2: **strict 12/19** (9/18 yesterday); the nightly sync pushed live listings without a save for the first time in ten nights; **P04 mismatch closed** (M1: 0 gaps over £2) | Not quantified (gates every open night) | Corentin / Reyhan | 2026-12-23 |
| 12 | P20 P05 | **a-reyhan-0912 (updated).** **P20 26 Dec: say whether the block is intended** (Smoobu 20 Dec 12:17 Smoobu, author not in data; **now Blocked in PriceLabs too, £600, +100% min 1 DSO behind it**). If not: remove it in Smoobu and set the DSO to 0% before reopening (no like-for-like comp for 18 days; wider one-night median £429, n 15). **P05 29 Dec (£2,198) +300% min 1 gap-blocker: confirm intent** (21 Dec lapsed at £1,952). | Smoobu > Calendar > 3547481; PriceLabs 3547481 / 3166592 > DSO | occupancy / pricelabs H2: 26 Dec Blocked in both since the 21 Dec 08:07:15Z refresh; channel: not offered on Airbnb (second day); market: "moot while closed" | Not quantified | Corentin | 2026-12-23 |
| 13 | SEG | **a-reyhan-2011 (SEG -4%): DSO 24 Jan-16 Feb -4% -> +5%** (24 n £6,777 -> **£7,411**; e.g. 24 Jan 248 -> 271, 5 Feb 330 -> 361, 13 Feb 310 -> 339), with recency off (row 18). Do not stack with ending the offer. Also confirm or revert: P05 / P20 February -2% (hold), P14 565 / 565, P20 min 180. | PriceLabs 3588993 > DSO | comp-central: **24-28 Jan P0 / -35% kept (n 6), 29 Jan-2 Feb P0 / -28%, 12-16 Feb P0 / -25%; P20-P38 wider**; `recommend(0.47, 0.25, P0)` raise +10%; engine 24 Jan-19 Feb -£209 overnight; 21 of 24 nights under the 3-BR P25 £311 | £634 x 0.720 x 0.467 = **£213** (upper bound) | Corentin | 2026-12-23 |
| 14 | P20 | **a-p20-dec-0212 + a-reyhan-1912 (P20).** **DSO 3-7 Jan -5% -> 0%** (247 / 227 / 218 / 224 / 223 -> **260 / 239 / 229 / 236 / 235**; £1,139 -> £1,199); **16-27 Jan -5% -> 0%** (£2,685 -> **£2,827**; 16 Jan 234 -> 246, 19 Jan 237 -> 249, 24 Jan 205 -> 216). 28-30 Jan hold. | PriceLabs 3547481 > DSO | comp-west: **3-6 Jan P20 / -17.9%, 3.4% under the x0.85 line; 16-19 Jan P12 / -22.3%, 8.6% under; +5.3% supported (range 0 to +10% / 0 to +5.3%)**; same-id comps identical on all 19 overlapping stays | £60 x 0.765 x 0.655 + £61 x 0.765 x 0.655 + £81 x 0.900 x 0.441 = **£93** (upper bound) | Corentin | 2026-12-23 |
| 15 | P05 | **t-p05-valentine-2211 (stage 1, day 31): DSO 13-16 Feb -2% -> +10%** (426 / 399 / 393 / 397 = £1,615 -> **478 / 448 / 441 / 446 = £1,813**). Min 4 kept. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central: **12-16 Feb card £419.50 = P0 / -19% kept (n 3), P17 / -4% wider; +10% supported** | £198 x 0.900 x 0.500 = **£89** (upper bound) | Corentin | 2026-12-23 |
| 16 | P11 | **a-discount-cut (P11), updated: DSO 6-14 Jan -5% -> 0%** (9 n £1,341 -> £1,411; 6 Jan 143 -> 151, 11 Jan 141 -> 148); **15-20 Jan -2% -> 0%** (£952 -> £971); **21-31 Jan -2% -> 0%** (£2,081 -> £2,124); **7-14 Feb -2% -> +3%** (£1,576 -> £1,658; 12 Feb 219 -> 230). 3-5 Jan hold. Gated by row 25. | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: **6-14 Jan `recommend(0.33, 0.35, P0-P40)` +5%; 21 Jan-6 Feb `recommend(0.27, 0.27, P38-P60)` to 0%; 7-14 Feb P14-P29 kept (upper end; wider says hold 7-10 Feb)**; market: January under P50 25 of 29, Camden +2.6 / +6.5 vs STLY | (£70 + £19) x 0.844 x 0.300 + (£43 + £82) x 0.844 x 0.250 = **£49** (upper bound) | Corentin | 2026-12-23 |
| 17 | P13 | **a-reyhan-2012 (P13) + a-reyhan-1612 (P13), twins distinct.** **Both: 3-7 Jan hold -8% (recognise).** **3064856: 10-14 Jan -8% -> -5%** (150 / 152 / 156 / 157 / 159 -> 155 / 157 / 161 / 162 / 164); **15-20 Jan -5% -> 0%** (£1,006 -> £1,060); 21 Jan 0% -> +1% (170 -> 172). **3090701: 7 Jan -8% -> -9%** (159 -> 157); **8-9 Jan -5% -> -4%** (166 / 164 -> 168 / 166); **10-14 Jan -8% -> -6%** (-> 153 / 155 / 159 / 160 / 162); **15-20 Jan -5% -> -1%** (-> 175 / 176 / 170 / 173 / 177 / 177). Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | comp-west: **3-7 Jan P67-P83, hold (range -3% to 0%; changed)**; **10-13 Jan P33 / -4.2%, +3.3% (range 0 to +5.4%)**; **15-18 Jan P0 / -21.7%, +5.3% (range 0 to +10%)**; 21-27 Jan range 0 to +5%; **twins identical on 7-21 Jan**; policy `twin_listings` | (£25 + £54) x 0.765 x 0.400 = **£24** (upper bound; one flat, 3064856 deltas; £8 under a-reyhan-2012, £17 under a-reyhan-1612) | Corentin | 2026-12-23 |
| 18 | SEG EW13 EW19 P05 P11 P13 P20 P04 P06 | **t-pl-1819dec-0412 (engine layers), updated.** (a) **Read 3588993 seasonality profile and Booking Recency** (1 Jan seasonality -17% cut NYE £165 with NW8 +8.6 vs STLY). (b) Booking Recency off on SEG, EW13, EW19, P11, 3064856, 3090701. (c) Occupancy Based Adjustment -> Market Driven on 3593000 / 3593001 (read Aggressive), 3166592, 3064196, 3064856, 3547481, 3562176, 3288517. (d) Orphan Day factor off on EW. (e) `reason` on P11 21 Jan (+8-9% uncustomized) and P20 20 Jan (lead-29 step up). | PriceLabs > each listing > Customizations | pricelabs H3: **SEG -£374 (NYE -£165, late January -£209, third day)**; comp-west: **P13 OBA -10% on 5-6 Jan (6 Jan +12.9% / +21.3%)**; summed here: **about £461 of unlogged cuts on open nights** (yesterday £670); market flat | Not quantified (removes engine cuts the comps reject) | Corentin / Reyhan | 2026-12-23 |
| 19 | P13 | **t-p13-monthly25-0512 (high), updated: both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25% between 21 Dec 06:59Z and 22 Dec 06:58Z. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §6: 3-31 Jan **3064856 -£238.65, 3090701 -£236.60 vs 20%** (both 25.0%) | **About -£239 per 28-night stay (one flat; none on the books)** | Corentin | 2026-12-23 |
| 20 | P11 EW13 SEG P20 P05 | **t-gapfill-2012 (updated).** Min stay 1 on the last open night of a run when the next night is a check-in (price unchanged): **P11 30 Jan min 2 / 31 Jan min 1 (row 5), EW13 28 Dec (row 6), SEG 2 Jan, P11 25 Dec, P20 7 Jan and 30 Jan, P05 11 Jan, 28 Jan and 5 Feb; P05 27 Jan min 3 -> 2.** Not on P04 (policy min 3), P06 (numbers only), P12 (handback) or P14. Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | pricelabs M4: unsellable arrivals listed (P11 30-31 Jan new); EW19 21 Dec min 1 lapsed unsold | Not quantified (each night sells only as a single; e.g. P11 25 Dec £238, P20 7 Jan £223, SEG 2 Jan £514) | Corentin / Reyhan | 2026-12-23 |
| 21 | P05 P20 P06 EW19 P04 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; inside row 3) | Corentin | 2026-12-23 |
| 22 | P12 | **a-p12-hold (only if row 1 = continuing), updated.** **22 Dec min 3 -> 2**; Christmas hold; **6-11 Jan -5% -> 0% (+£42)**; **10-14 Jan -5% -> 0% (+£49)**; 15-16 Jan 0% optional (+£21); from 18 Jan hold the room. | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: 23-26 Dec room +1% over the band range (hold); **6-9 / 8-11 Jan P0 / -19.8% to -23.7% vs comps**; 10-13 Jan range -1% to +16%; 18-21 Jan card -3.2% while room +1% (28-day layer) | Not quantified (conditional) | Corentin | 2026-12-23 |
| 23 | P20 | **t-p20-guests-1911 (confirm or revert, day 34).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | comp-west `personCapacity` 6 (06:58:06Z) | Not quantified | Corentin | 2026-12-23 |
| 24 | P11 P20 P13 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec (now 0%, recognised 21 Dec); P20 base 330 vs policy 350; P13 base 250 not in policy. | `policy.json` | pricelabs M3; market Camden 25 Dec -13.8 vs STLY | Not quantified (record) | Corentin | 2026-12-23 |
| 25 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 16. | `policy.json` | new 1-7 Feb booking; 3-20 Jan 18 open nights | Not quantified (decision) | Corentin | 2026-12-23 |
| 26 | SEG | **t-seg-bcom-1812 + t-seg-bcom-1112 + t-seg-fee-1312 (day 10).** Booking.com test on **29 Dec-2 Jan, 2 adults** (expected Standard £770 / £756 / £777 / £604 before promotions); if missing: Room 1770470801 rate plans (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD); Smoobu resend availability; Partner Support. Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | channel §4, §11: WAF 06:59:38Z; SEG card cleaning £165 vs Smoobu / Booking.com £150 | Not quantified (Booking.com); £15 per stay (fee) | Corentin | 2026-12-23 |
| 27 | P11 P12 P04 | **a-p11-bcom-stack + t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the P11 1-7 Feb reservation: which promotions stacked to 0.733 of Standard (Genius / Mobile / Early booker / Country / plan). Open the cancelled P12 20-28 Dec reservation (fee or payout); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans | channel §1: **P11 paid 0.844 of Smoobu, 0.733 of Standard, nets £71.72 per £100**; Booking.com since 24 Oct **36 / 19 / 17 continuing** (35 / 18 / 17 + today's booking, computed here) | Not quantified | Corentin | 2026-12-23 |
| 28 | SEG P11 P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 29 / 30 / 31 Dec / 1 Jan £770 / £756 / £777 / £604**; P11 23 / 24 / 25 Dec £265 / £265 / £274; P11 1-6 Feb (pre-save) £175 / £175 / £176 / £190 / £203 / £220. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §13: **0 of 5** (WAF 06:59:38Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-24 |
| 29 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-24 |
| 30 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried; not re-read | **£260.30 at stake (not verified)** | Corentin | 2026-12-24 |
| 31 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-24 |
| 32 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (twelfth day); 250 not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 10-13 Jan P33, 15-18 Jan P0 at 270 with DSOs; +24.4% vs P50 £217 | Not quantified | Corentin | 2026-12-24 |
| 33 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (live: 3-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; **7-20 Feb min 4, 14 open nights inside two months**). 7 Jan and 30 Jan are unsellable arrivals (row 20). | `policy.json`; PriceLabs 3547481 | pricelabs M4; comp-west: 12-14 / 19-21 Feb not offered (min 4) | Not quantified | Corentin | 2026-12-24 |
| 34 | P06 P13 | **t-p06-review-2711 / t-p13-review-2311.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)**, 3090701 4.42 (12). | Airbnb > Reviews | comp-central / comp-west: comp medians 4.67 / 4.75; ours unchanged | Not quantified | Corentin | 2026-12-24 |
| 35 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 3) | Corentin | 2026-12-24 |
| 36 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? | Airbnb P05 > Discounts | carried (channel 20 Dec) | £221.88 / £220.80 per stay (carried) | Corentin | 2026-12-24 |
| 37 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 3 confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 15 of 15 P13 / P20 cards fit 0.765 / 0.900 + £150 | about £87 per 5-night stay (carried) | Corentin | 2026-12-24 |
| 38 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0%. | Airbnb > 1657859794156786222 > Discounts | channel: 1657 4-7 Jan card 0.765 (£315.17 on £412) | **£244.33 realised** (carried) | Corentin | 2026-12-24 |
| 39 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M5 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-24 |
| 40 | Portfolio | **t-comps (updated).** Record: **P06 comp 854346637654279747 retired (HTTP 410 twice) and replaced by 1334694419968887033**; P09 49956451 / 52679401 and P15 1528442618668335413 unpriced (no inventory, not replaced). Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-central Method; comp-east; kpi_pack RGI null | Not quantified | Corentin / comp agents | 2026-12-24 |
| 41 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-reyhan-1312, a-reyhan-1612 (P11 part), a-reyhan-1912, t-p20-delivery:** carried questions (see JSON). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried | Not quantified | Corentin | 2026-12-24 |

**Carried medium items** (a-amenities, a-p04-monthly, a-p20-conversion, a-tidy, a-titles, t-p05-0609, t-p13-commission, t-unmapped) are in the JSON with today's status.
- **a-tidy gains:** P20 26 Dec block now in kpi_pack (closed point); kpi_pack P12 check says "no PriceLabs prices pulled" although `prices.csv` has 60 P12 rows; `market_percentiles` null although `market.csv` exists; three `_unmatched` Marylebone Vrbo ids absent from PriceLabs; Smoobu pagination fault day 26; `booked_price` moved on 179 of 210 booked nights; SEG / EW13 / EW19 still not in `id_map` / `reservations.csv`.

## Top 5 for today
1. **Tonight and this morning:** EW13 (N1 compressed: 60.1% vs 49.6%; unsold) **22 Dec -10% -> 0% and 22-26 Dec min 3 -> 2; keep 23 Dec at -10%; 28 Dec min 1**. **P11 30 Jan min 2 / 31 Jan min 1** so the new 1-7 Feb stay does not leave an unsellable 2-night run.
2. **Reyhan's 21 Dec daytime saves (a-reyhan-2112; the P11 save from a third IP address on one login): recognise P11 15 Jan-28 Feb -2%; revert EW13 8-28 Feb -3% to 0%.** Yesterday's a-reyhan-2012 is still not reverted: **P05 January to 0% on 4-11 / 22-28 Jan (+£466 list)**, P04 February to -2% with +5% on 18-19 Feb and min 4 -> 3; P13 3-7 Jan -8% is now supported (recognise).
3. **Decide the critical items:** P12 day 19 (50 open nights £10,491, now pushed by the nightly sync with no save); close 1455 on 2-3 Jan now (day 53; still takes 2-night stays); confirm or revert the P06 reopening (day 14); read the Airbnb rules behind 0.765 / 0.900 / 0.68 (day 54); **set both P13 Monthly discounts back to 20%** (3090701 moved to 25% overnight).
4. **Scott Ellis NYE: the engine cut it £3,205 -> £3,040 with no edit while NW8 is +3.5 / +8.6 / +8.2 vs STLY: revert Reyhan's two cuts (31 Dec +20%, 1-2 Jan 0%: about £3,157)** and read the 3588993 seasonality / recency settings; the 20% offer (-£851.20, day 31) stays your separate call, do not stack.
5. **Undo the PriceLabs discounts the comps reject:** P04 4-18 Jan +5% / 19-31 Jan 0%; SEG 24 Jan-16 Feb +5% (+£634); P20 3-7 and 16-27 Jan to 0%; P11 6 Jan-14 Feb (+£214); P13 10-20 Jan (twins distinct); P05 Valentine +10%. Refresh day 35: state the rule (12/19 strict; 24 h 12 m drift).

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - Tiers today (channel §2, §8; comp-west fits): **0.765** at lead 1-28; **0.900** at lead 29+ (re-tested today at lead 31-34); **0.800** EW same day; **0.720 Scott Ellis and both Eagle Wharf flats**; **0.680 paid on the EW long stays booked inside 28 days**; **P13 28-night 0.750 on both listings (Monthly 25%)**.
  - Owner net per £100 Smoobu (channel §10): Airbnb model £84.50; observed £76.05 / £71.83 / £64.64 / £60.84 at 0.900 / 0.850 / 0.765 / 0.720; EW long stays £57.46; Booking.com model £97.75, **paid on today's P11 booking £71.72**; Direct model £90.00.
  - Target: **Airbnb 1.00x before visible discounts, and monthly stays at exactly 0.80, by 2026-12-24** (rows 3, 19, 21, 37).
- **Engine-side discounts (your direction).** Overnight the engine took **about £461** off open nights with no edit (Scott Ellis -£374, P20 -£51, P13 -£27, EW19 -£9); Reyhan's saves about **-£58**. Live PriceLabs cuts: **-20% P12 22 Dec; -10% EW13 21-23 Dec, P04 4-31 Jan; -8% P05 4-9 / 12-31 Jan, P13 3-7 / 10-14 Jan**; -5% P04 1-20 Feb, P11 3-14 Jan, P20 3-7 / 16-27 Jan, P13 8-9 / 15-20 Jan, SEG 1-2 Jan, P12 January; -4% SEG 4 Jan-28 Feb; **-3% EW13 8-28 Feb (new)**; -2% P11 15 Jan-28 Feb, P05 / P20 February; Aggressive OBA on EW13 (read) and others (carried); recency ON on SEG, EW13, P11. KPI: open-night price lost overnight with no edit (today about £461, yesterday £670). Target: only your recorded overrides, Market Driven bands and recency off by 2026-12-24 (rows 5-10, 13-18).
- **Mid-term (28+ nights) pipeline.** EW sold 87 nights into N1's softest months (February -8.4 vs STLY). The same holes exist on **P04 4-31 Jan (28 open n, Barking January 9.3%), P11 3-31 Jan (now cut by the 1-7 Feb stay), P13 3-20 Jan (18 n), P05 21-28 Jan**. Play: once row 3 stops the EW inside-28-days layer and row 19 sets both P13 Monthly discounts to 20%, keep the policy monthly 20% visible and add no PriceLabs cut on top. KPI: monthly stays paid at 0.80 x PriceLabs. Target: one 28+ night stay on P04 or P13 by 2027-01-15. 91+ nights: NOT CHECKED (no listing set up for it).
- **Booking.com.** **First Booking.com booking since 15 Dec (P11 1-7 Feb).** Since 24 Oct **36 bookings / 19 confirmed / 17 cancelled (continuing; computed here from yesterday's 35 / 18 / 17 + today)**. P11 (Booking.com only) and P13 (50.7% Booking.com) depend on it. Today's booking shows the stack cancels the +15% markup and more (0.733 of Standard, below the 1/1.15 = 0.870 break-even): the guest paid less than the Direct model (0.90). Policy keeps the promotions; the play is the extranet breakdown (row 27) so the markup can be sized against the stack you choose to keep. Target: cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 26-28).
- **Distribution.** Nights offered that are not ours or not sellable: P12 22-27 Dec and 6 Jan onward on three channels, now fed nightly (row 1); 1455 sells booked 2-3 Jan and takes 2-night stays (row 2); P06 24-26 Dec if not confirmed (row 4); **11 unsellable runs incl. the new P11 30-31 Jan** (row 20); EW13 22-26 Dec 2-night stays blocked by min 3 (row 5); P20 26 Dec closed by an unexplained block (row 12). Target 0 by 2026-12-23.
- **Airbnb monitoring (made 8-21 Dec vs 24 Nov-7 Dec, mapped; channel §12):** **6 / 42 n / £172.25 per n vs 6 / 20 / £201.15** - count level, nights +110%, £ per night -14.4% (identical to yesterday: no Airbnb booking created on 21 Dec). **Scott Ellis 0 vs 1 (none for 23 days); EW 3 vs 4 bookings, 90 vs 26 nights, £127.05 vs £157.78 per n (-19.5%).** Unsynced 1455 NOT CHECKED.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).** KPI: card vs like-for-like median. Today **SEG NYE P17 / -42% band (rated n 0), late January P0 kept (-25% to -35%); EW13 Christmas P50-P80 kept; EW13 3-4 Jan card £131.76 (under the floor); EW February P22-P25 kept; EW monthly sold at 0.68**. Target **-10% or better and no card under the floor by 2026-12-24** (rows 5, 6, 10, 13); then 3 reviews each by 2027-01-31 (EW13 next 7 is 0% vs 54% at mid-pack prices: comp-central reads it as a review gap, not a price gap).
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.79 (24) |
  | P13 3090701 / 3064856 | 4.42 (12) / 4.21 (14) | 4.75 (16) |
  | P06 | 4.36 (14) | 4.67 (35.5) |
  | P04 synced 1657 | 4.33 (12) | 4.83 (30) (unsynced 1455: 4.69 (26)) |
  | **P05** | **4.74 (43)** (+1 review) | 4.50 (17) |
  | P20 | 5.0 (5) | 4.805 (18.5) |
  | Scott Ellis | 0 reviews | 4.88 (35) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.81 (35.5) |
  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - The -0.15 cap binds on P12, synced P04 and 3064856; 3090701 at -0.132; P06 at -0.124; **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its January reverts stop at 0% and 21 Jan holds (row 8).
  - Fixes: read and answer the recent reviews (row 34); map 1455 to keep its 26 reviews (row 2); review requests after the December stays (P13 15-22 Dec, P04 16-20 Dec, EW13 17-20 Dec, P06 17-24 Dec, P05 15-21 Dec, P11 19-22 Dec, P20 19-26 Dec, P04 21-24 Dec, EW19 from 30 Dec). Target: P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.** EW13 Christmas gap is 0 reviews plus min 3 (fix-listing 0%; min 2 in row 5). P12 fix-listing at 60 days (if continuing). P13 twin visibility still rotates in search (3064856 missing on 5-7 / 21-24 / 28-31 Jan; 3090701 on 10-13 / 16-19 Jan; cause NOT CHECKED); no lift / view amenity listed (a-amenities). P20 parking first photo and capacity (row 23); no "Free cancellation" pill on ours. **Weekend min stays:** P13 is not offered on any January Fri-Sun nor 5-7 / 12-14 / 19-21 Feb (comp medians £216.75-£248.75); P20 12-14 / 19-21 Feb not offered (min 4): your call (reported, not proposed).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60 (mapped and unmapped).** **Unsellable last nights** (row 20): **P11 30-31 Jan (new)**, EW13 28 Dec, SEG 2 Jan, P11 25 Dec, P20 7 / 30 Jan, P05 11 Jan, 27-28 Jan, 5 Feb; P12 27 Dec and P06 26 Dec numbers only. Min-1 nights live: P05 29 Dec (gap-blocker), EW13 3 Jan £183, EW19 30 Dec £325. EW19 21 Dec (min 1) lapsed unsold.
  - Min 4+ on open nights inside 2 months (pricelabs M4): P14 26, **P04 20 (1-20 Feb; row 9)**, P20 14, SEG 14, P05 12, P13 8 each, EW13 4.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). Target 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £71.72 on today's P11 Booking.com stay and £64.64 on a 0.765 Airbnb booking. "Direct is the cheapest guest price" fails against every Airbnb card (0.72-0.90) and against today's Booking.com stay (0.844) (channel §10).
- **Event compression** (market §4-§5): **missed compression £51.6 over 4 unit-nights** (verified event + compressed market + our price not above its fortnight): **EW13 tonight £40.5** (darts R2, N1 60.1% vs 49.6%; row 5), P13 3064856 14 Feb £2.6 and 3090701 £0.6 (England v France), 3064856 14 Mar £7.9 (estimate). **Like-for-like with yesterday: £11.6 (21 Dec £20.6).**
  - **Next (verified 22 Dec):** darts R3-R4 27-30 Dec (N1 67.2 vs 49.0, NW8 71.0 vs 49.1: priced), NYE (NW8 68.4 vs 51.5: SEG priced, but cut by the engine; row 10), QF 1 Jan, SF 2 Jan, final 3 Jan (P11 +£14.9 over its fortnight: priced); Arsenal v Ipswich 2 Jan; aespa O2 16 Jan; Source Fashion 19-21 Jan; MegaCon 23-24 Jan; Genomics 27-28 Jan; Cisco Live 7-12 Feb (no CW compression); Strictly Live O2 12-14 Feb; England v France 14 Feb; **half term 15-19 Feb: Mon-Wed 15-17 Feb £439.9 under the fortnights on 24 unit-nights; market suggests +5% on P05, P11, P13, P20, P04 (estimate; not sized by positioning today, so not an action row: comps to price 15-17 Feb next)**; **Barking 18-20 Feb (half term + Charli XCX O2 19-20 Feb): +16.7 / +15.3 / +15.7 vs STLY (row 9)**; England v Italy 20 Feb; motor shows 26-28 Feb; **C2C O2 12-14 Mar and England v Scotland 13 Mar: CW 13.7 vs 6.2, priced**; London Book Fair 16-18 Mar; UFC O2 20 Mar; **Carabao Cup final, Wembley, 21 Mar (new; kick-off TBC)**; England women v France, Wembley, 6 Mar (new). Conflicts: Arsenal v Brentford 5 Jan (19:30 vs 14:30), Arsenal v Newcastle 23 Jan (15:00 vs 17:30), Arsenal v Sabah 27 Jan time. UNVERIFIED, not used: Hot Wheels O2, Disney Worlds Collide, Kasabian, Chinese New Year parade, Champions League.
  - **Market flat overnight** (no period lost more than 0.6 points): every price move is Reyhan or the engine. Mile End weakest (to January); **N1 February now -8.4 vs STLY (from -7.1)**; Shepherd's Bush leads Christmas-NYE; Camden, St John's Wood and NW8 lead January-March; Barking January -2.4.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (22 Nov-21 Dec, 14 units) | **36.7%** (154 n; 21 Dec 37.6%, 158 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£219.30** (21 Dec £219.30) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£80.41** (21 Dec £82.50) | £129 | 2026-12-31 |
| Revenue, last 30 | **£33,772.77** (154 n; window roll: 21 Nov out 9 n / £1,833.00, 21 Dec in 5 n / £956.35) | - | - |
| Last 365 | **2,319 n / £436,724.85** / 48.9%, ADR £188.32, RevPAR £92.04 (21 Dec 2,318 / £436,392.29 / 48.9% / £188.26 / £91.97) | - | - |
| Booked next 30 (Smoobu, occupancy.md) | **43.8%** (84/192, £22,762.13) handback-aware, 21 Dec 45.6% (88/193, £23,505.41); continuing **41.9% (93/222, £24,615.20)** | each unit at least market + 10 pts | 2026-12-24 |
| Booked next 60 (Smoobu) | **28.5%** (106/372, £27,379.48); continuing **26.6% (115/432, £29,232.55)** | at least market + 10 pts | 2026-12-24 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£270.98 / £118.55** (occupancy) | RevPAR up with occupancy held | 2026-12-31 |
| Pickup | **1 booking since 21 Dec (P11 Booking.com 1-7 Feb, 6 n, £834.47, lead 41-42, 0.844)**; 7-day **2 bookings / 9 n / £1,177.95** (handback-aware net +9 n / +£1,177.95); unmapped +87 n / +£10,956.16 | at least 10 bookings a week, net positive | 2026-12-24 |
| P04 forward | **43.3% (13/30), Soft** vs market 22%; booked 21 Dec-3 Jan | 60%+ | 2026-12-24 |
| P05 forward | **70.0% (21/30)** vs 41% | 65%+ (met; hold) | 2026-12-24 |
| P11 forward | **30.0% (9/30), Soft**; next 60 25.0%; pace 30 **-34.8%** | at least market (35%) + 10 pts | 2026-12-24 |
| P13 forward | **40.0% (12/30), Soft** vs 32%; 10-20 Jan P0-P33 | January 3-20 at least market + 10 pts | 2026-12-28 |
| P20 forward | **65.5% (19/29)** vs 32% (26 Dec blocked) | 60%+ (met) at ADR not below P25 | 2026-12-24 |
| P06 (reopened) | **10/13 = 76.9%** vs market 40%; open £1,096 | decision recorded | 2026-12-22 |
| Scott Ellis forward (unmapped) | **83.3% (25/30)** vs NW8 37%; NYE £3,040 open (engine -£165) | NYE sold at about £3,157+ | 2026-12-29 |
| Eagle Wharf forward (unmapped) | **EW13 73.3% (22/30); EW19 96.7% (29/30)** vs N1 40% | EW13 Christmas run sold | 2026-12-28 |
| Lapsed unsold | 21 Dec: mapped P05 £1,952, P14 £565; continuing P12 £215; unmapped EW13 £183, EW19 £200. Tonight open: P14 £565; P12 £209 (continuing); EW13 £179 | 0 avoidable | 2026-12-23 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -50.1% (30 d)** | decision recorded | 2026-12-22 |
| 18 Oct raised flats, net since rise | **+88 n / +£20,626.45 continuing; +78 / +£18,584.35 handback-aware (+6 / +£834.47, P11)**; like-for-like +44 / +£10,628.68 and +54 / +£12,670.78; P04 +60 / +£7,438.41; P13 +31 / +£4,992.51; unraised +70 / +£12,699.57 | positive without P05 | 2026-12-24 |
| Booking.com since 24 Oct | **36 / 19 / 17 continuing (computed here)**; first booking since 15 Dec | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com paid vs Smoobu | **P11 1-7 Feb 0.844 (0.733 of Standard)** | size recorded per promotion | 2026-12-24 |
| Booking.com markup applied | **NOT CHECKED (WAF); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-24 |
| Airbnb hidden layers | **£5,992.86 confirmed / £8,591.72 incl. estimates (unchanged), day 54**; 11 of 12 post-21 Oct bookings below policy | 1.00x before visible discounts; monthly at 0.80 | 2026-12-24 |
| P13 Monthly discount | **25% on both listings** (3090701 changed overnight) | 20% (policy) | 2026-12-23 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-23 |
| Engine cuts with no edit (overnight) | **about £461** (SEG -£374, P20 -£51; 21 Dec £670); Reyhan's saves about -£58 | £0 (Market Driven, recency off) | 2026-12-24 |
| PriceLabs refresh | **t-pl-push-1811 day 35: strict 12/19** (21 Dec 9/18); nightly sync drift 24 h 12 m; P13 Vrbo 30 h 30 m | rule decided; 3 clean mornings | 2026-12-23 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights differ** (P04 closed); 3090701 / SEG / EW unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 7-21 Jan** (differ 3-6 Jan by engine) | always different (policy) | 2026-12-23 |
| Unsellable nights (next 60) | **0 orphans; 11 unsellable runs** (P11 30-31 Jan new) | 0 outside policy | 2026-12-23 |
| Barking two-listing risk | **1455 sells booked 2-3 Jan and takes 2-night stays (day 53)** | 0 | 2026-12-22 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-24 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P17 / -42% band; SEG late January P0 kept; EW13 3-4 Jan card £131.76 (< floor); EW February P22-P25 kept; EW monthly 0.68** | -10% or better; no card under the floor | 2026-12-24 |
| Missed compression | **£51.6 / 4 unit-nights** (EW13 tonight £40.5); like-for-like £11.6 (21 Dec £20.6) | under 5 nights and under £30 | 2026-12-23 |
| Forecast hits (market) | 20 Jan 2 of 6 (19 Jan 5 of 6) | - | - |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-24; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.83; P20 5.0 (5); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Booking.com live:** NOT CHECKED (AWS WAF challenge 06:59:38Z; not retried, not bypassed). Which promotions stacked on the P11 1-7 Feb booking (0.733 of Standard), Scott Ellis bookability, Standard vs Smoobu (+15%), plan minimums and fees all unverified. Source: Booking.com extranet > Reservations and Room 1770470801 rate plans (rows 26-28).
2. **P11 booking timing:** which price was live (£989 pre-save vs about £969 after Reyhan's -2%) depends on the Smoobu clock (UTC vs UTC+1), confirmed on one record only. Source: Smoobu account time zone setting; PriceLabs `booked_price` history (row 27).
3. **Authors not in the data:** who changed P13 3090701 Monthly 20% -> 25%; who created the P20 26 Dec Smoobu block; who or what triggered the unlogged P20 21 Dec 08:07Z and P04 08:15Z refreshes. Source: Airbnb host activity; Smoobu activity / you; PriceLabs support (rows 11, 12, 19).
4. **Engine causes:** SEG seasonality profile and recency (1 Jan -17%), P11 +8-9% uncustomized from 21 Jan, P20 lead-29 step up (20 Jan +£24, second day), P05 21 Jan +11%, P12 6 Jan +£20. Customizations for P04, P05, P11, P12, P13, P20 and SEG not read today (EW13 read). Source: PriceLabs `get_listing_prices` with `reason`; Customizations (row 18).
5. **P11 February DSO before Reyhan's 12:06:38Z save:** UNKNOWN (override dates created 7 / 9 Sep). Source: PriceLabs 3064196 override history.
6. **EW long stays:** the inside-28-days reading of the 0.68 is an estimate (no open EW 28-night run inside 28 days); Airbnb breakdowns and Smoobu Airbnb rules on 3593000 / 3593001 NOT CHECKED; EW19 -£1,183.20 stays an estimate (`booked_price` moves). Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb (row 3).
7. **Airbnb layer (0.765 / 0.900) and the £150 Airbnb cleaning:** inferred from exact fits (15 of 15 P13 / P20 cards), not seen as a setting; Smoobu Airbnb pricing rules cannot be read through the API. Source: Smoobu > Channel Manager > Airbnb > Default pricing rules (rows 3, 37).
8. **Refresh:** `last_date_pushed` keeps only the latest push, so intervals are upper bounds; whether the P13 Vrbo copy (30 h 30 m) and other Vrbo copies are live NOT CHECKED. Source: PriceLabs > Account > Sync settings; Vrbo host dashboard (row 11).
9. **Login:** who is behind the second and third IP addresses on Reyhan's login: NOT CHECKED (ninth day). Source: you / PriceLabs account users (row 5).
10. **P12:** owner agreement on the handback date; whether Booking.com and the public Vrbo page show P12 open; Booking.com fee on the 17 Dec cancellation: NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (rows 1, 27).
11. **1455:** only searched stays tested; 20 Dec-1 Jan closure rests on search misses; its fees, min stay, and the 19-21 Jan cut (£226 -> £214) NOT VERIFIED. Source: Airbnb host 551951609 > 1455 calendar (row 2).
12. **Vrbo** (proxy refused, 403), **Agoda** (not tried) and **Direct** (no URL) NOT CHECKED; Vrbo +8% and Direct -10% unconfirmed defaults.
13. **Comps:** SEG rated n 0-1 on NYE (band incl. unrated); P20 26 Dec like-for-like n 0 (18th day); P11 Christmas kept n 2-3 (survivor bias: kept median £262 -> £212); EW13 Christmas kept n 4-6 (P20 -> P80 overnight by survivor effect); P05 kept n 2-4; P06 kept n 0-2; P12 Christmas comp n 0-1. "Not returned = booked" is weak.
14. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace UNKNOWN except P11, P12 (continuing), P13 (STLY incomplete) and P02; the kpi_pack STLY cut-off includes same-day bookings last year, which moved P13 pace from +28.0% to +6.7%.
15. **Tonight's prices:** `prices.csv` starts 23 Dec; 22 Dec prices come from Smoobu (occupancy, channel) or `final_price` (market, comp-east); EW13's post-save 22 Dec price only from Smoobu (£179). 180-night floor / ceiling share NOT CHECKED (60-night files).
16. **Events:** search-result summaries from official domains; theo2.co.uk not fetched directly; no attendance figures; new O2 dates (incl. Charli XCX 19-20 Feb) from one listing summary each; Carabao Cup kick-off TBC. Fortnights around Christmas are thin (EW13 tonight and P11 23 Dec on 2 nights).
17. **P15-P19:** second Smoobu and PriceLabs accounts not connected (t-unmapped).
18. **Process note:** the market agent sent two read-only PriceLabs calls in one message (P04 and P20 neighbourhood data, `get_neighbourhood_data`), against the one-call-per-message rule. Both were read-only and returned correctly; no write tool was involved. Every other call by every agent went out alone.
19. **Records touched with no visible change:** P05 Airbnb 12-21 Jan (22 Dec 02:04 Smoobu) and P13 3064856 Booking.com 22-27 Dec (21 Dec 16:08:17 Smoobu): what changed NOT CHECKED. Smoobu pagination fault day 26 (affected records outside every window).

```json
{
 "scoreboard": {
  "note": "22 Dec 2026. Last 30 nights = 22 Nov-21 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 158 - 9 + 5 = 154; £34,649.41 - £1,833.00 + £956.35 = £33,772.76, pack £33,772.77, 1p rounding). Last 365 from kpi_pack portfolio_last365 (2,318 - 3 + 4 = 2,319; £436,392.29 - £509.29 + £841.86 = £436,724.86, pack £436,724.85). Forward and pickup from occupancy.md (live Smoobu 06:56Z, 22 Dec-20 Jan / 19 Feb), handback-aware per policy, continuing-P12 view alongside. One booking since 21 Dec (P11 Booking.com 1-7 Feb). Scott Ellis and Eagle Wharf are unmapped and not counted. Hidden-layer ledger and P11 paid ratio (0.844 x Smoobu, chosen basis) from channel.md. Refresh from pricelabs push table. Engine moves from occupancy price table (sums) and pricelabs (causes). Missed compression from market §5. Booking.com live NOT CHECKED (WAF). RGI unknown: no comp occupancy.",
  "items": [
   {
    "label": "Occupancy last 30",
    "value": "36.7% (21 Dec 37.6%)"
   },
   {
    "label": "ADR last 30",
    "value": "£219.30 (21 Dec £219.30)"
   },
   {
    "label": "RevPAR last 30",
    "value": "£80.41 (21 Dec £82.50)"
   },
   {
    "label": "Revenue last 30",
    "value": "£33,772.77 / 154 n (window roll: -9 n / £1,833.00 out, +5 n / £956.35 in)"
   },
   {
    "label": "Last 365",
    "value": "2,319 n / £436,724.85 / 48.9% / ADR £188.32 / RevPAR £92.04"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "43.8% (84/192, £22,762.13); continuing 41.9% (93/222, £24,615.20)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "28.5% (106/372, £27,379.48); continuing 26.6% (115/432, £29,232.55)"
   },
   {
    "label": "Pickup",
    "value": "1 booking since 21 Dec (P11 Booking.com 1-7 Feb, 6 n, £834.47, lead 41-42, 0.844 of Smoobu); 7-day 2 bookings / 9 n / £1,177.95"
   },
   {
    "label": "18 Oct raised group, net",
    "value": "+88 n / +£20,626.45 continuing; +78 / +£18,584.35 handback-aware (+6 / +£834.47, all P11); P04 comparison +60 / +£7,438.41"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "36 / 19 / 17 continuing (computed here); first booking since 15 Dec"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£5,992.86 confirmed / £8,591.72 incl. estimates (unchanged), day 54"
   },
   {
    "label": "P13 Monthly discount",
    "value": "25% on both listings (3090701 changed overnight); policy 20%"
   },
   {
    "label": "Engine cuts overnight, no edit",
    "value": "about £461 (SEG -£374, P20 -£51); Reyhan's saves about -£58"
   },
   {
    "label": "PriceLabs refresh",
    "value": "Day 35: strict 12/19 (21 Dec 9/18); nightly sync drift 24 h 12 m; P13 Vrbo 30 h 30 m"
   },
   {
    "label": "PriceLabs = Smoobu",
    "value": "0 nights differ (P04 mismatch closed by the unlogged 21 Dec 08:15Z push)"
   },
   {
    "label": "Missed compression",
    "value": "£51.6 / 4 unit-nights (EW13 tonight £40.5); like-for-like £11.6"
   },
   {
    "label": "Scott Ellis NYE",
    "value": "£3,040 open (engine -£165); proposed about £3,157 (revert Reyhan's cuts); offer -£851.20 on 29 Dec-3 Jan"
   },
   {
    "label": "RGI",
    "value": "UNKNOWN (no comp occupancy)"
   },
   {
    "label": "Direct share",
    "value": "1.47% (carried)"
   },
   {
    "label": "Actions",
    "value": "62 open / 1 new / 0 done today"
   }
  ]
 },
 "actions": [
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 19, decide today: P12 still on sale after the handback: 50 open nights 23 Dec-19 Feb £10,491 + 20 Feb + tonight £209 (min 3); NEW: pushed by the nightly sync 22 Dec 00:28:42Z with no save behind it, so the handback inventory is fed automatically every night; engine +£83 (6 Jan 195 -> 215); Airbnb bookable on 14 of 17 stays (comp-east); continuing next 30 9/30 = 30.0% (£1,853.07), open 22-27 Dec £1,557 and 6-20 Jan £2,875; 27 Dec a one-night run before 28 Dec; close everywhere from 22 Dec except 28 Dec-5 Jan (Smoobu, Airbnb, Booking.com, PriceLabs Sync off on 2699998 and the Vrbo copy), or update policy.handbacks.P12",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 53, not fixed: 1455 still offers 2-5 Jan £599.41 incl. cleaning (channel 06:58:58Z; now 3 x £199.80, no last-minute line), 2-4 Jan £226/n and 3-5 Jan £210/n (comp-east 07:01Z) over the booked 27 Dec-4 Jan stay; still accepts 2-night stays (2-4, 3-5, 19-21 Jan) against listing_facts.P04.min_stay_rule; 19-21 Jan cut £226 -> £214 (cause NOT VERIFIED); close 2-3 Jan now, then 24 Dec-4 Jan, then unlist or block and map to 3562176",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04",
   "priority": "critical",
   "title": "Day 54, not fixed. No Airbnb booking created 21 Dec: ledger unchanged £5,992.86 confirmed / £8,591.72 incl. estimates; 11 of 12 post-21 Oct Airbnb bookings below PriceLabs minus policy stay discounts. Re-tested 22 Dec: 0.765 at lead 1-28 (P04 1657, P05, P06, P12, P13 x2, P20), 0.900 at lead 31-34 (P05, P13 x2); comp-west 15 of 15 P13 / P20 cards fit 0.765 / 0.900 + £150; comp-east: P12 18-21 / 19-21 Jan cards fell 3-5% while the room rose as 19 Jan crossed 28 days. Read the breakdowns and the Smoobu Airbnb rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701; then remove the hidden 0.9 and the 15% last-minute within 28 days and any last-minute rule on 28+ night EW stays; keep visible discounts; change nothing until read",
   "gbp": 5992.86
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 14, unconfirmed: Smoobu block still from 4 Jan 2027; confirm the reopening of 22 Dec-3 Jan (policy intentional_blocks P06) or revert; next 30 10/13 = 76.9% (£2,591.74); 24-26 Dec £1,096 open (352/361/383, Smoobu = PriceLabs); Airbnb 24-27 Dec card £838.43 (0.765); comp-central P20 / -29% wider (numbers only); comp 854346637654279747 retired (HTTP 410) and replaced by 1334694419968887033",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 22 Dec: check only: open the Airbnb guest breakdowns of P05 12-21 Jan (-£589.17 beyond the card; record touched 22 Dec 02:04 Smoobu with no field change), 6-11 Feb, 1 Feb night, P20 31 Jan-7 Feb (-£172.14) and 8-16 Jan (0.854, -£195.51), P06 27 Dec-4 Jan (-£368.36) and EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517; change nothing; £1,637.68 realised beyond the cards (partly estimates)",
   "gbp": 1637.68
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "NEW: Reyhan's 21 Dec daytime saves 11:12:53-12:06:39Z, 5 log entries (4 saves + P11 Vrbo copy); EW13 saves from one of the two addresses of the 00:15Z session, the P11 save from a third IP address on one login (three within 12 h). EW13 21-23 Dec -12% -> -5% -> -10% min 3 (23 Dec 181 -> 183; tonight £179 unsold): split: 22 Dec (tonight, N1 compressed 60.1% vs 49.6%, missed compression £40.5) -10% -> 0% (about 199), 23 Dec keep -10% (comp-central P80 kept), 22-26 Dec min 3 -> 2. EW13 8-28 Feb -3% new (-£89 on 8-19 Feb): revert to 0% (£2,638 -> £2,722; comp-central P22-P25 kept; market N1 Feb -8.4 vs STLY argues only against a rise). P11 15 Jan-28 Feb -2% min 3 (was -5% on 15-31 Jan; February prior UNKNOWN): recognise (+£29 on 15-20 Jan) but set 30 Jan min 2 / 31 Jan min 1 (2-night orphan £216 / £173 before the new 1-7 Feb stay). The new P11 booking most likely came before the save (booked_price = pre-save prices; Smoobu UTC+1 => about 12:03Z). Ask who uses the third address. £20 x 0.800 x 0.733 + £84 x 0.720 x 0.667 = £52 upper bound",
   "gbp": 52
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Updated 22 Dec: NOT reverted; only EW13 21-23 Dec moved (-12% -> -10%, now a-reyhan-2112). Still live and not supported: P05 4-9 / 12-31 Jan -8% (to 0% on 4-11 and 22-28 Jan, 21 Jan hold: +£466 list, comp-central); P04 1-20 Feb -5% min 4 (to -2% on 1-17 Feb, +5% on 18-19 Feb, min 4 -> 3); SEG 31 Dec +10% and 1-2 Jan -5% (revert, about £3,157, t-scott-ellis-2011); P13 10-14 Jan -8% (to -5% / -6%); P12 overrides (with the handback). Recognise (updated): P13 3-7 Jan -8% now supported (comp-west P67-P83, range -3% to 0%; yesterday's 3090701 -5% withdrawn); P11 23-25 Dec 0%; EW13 3 Jan +20%; EW19 21 Dec min 1 (lapsed unsold). Sized: P05 £231 + P04 February £24 + P13 10-14 Jan £8 = £263 upper bound",
   "gbp": 263
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 35: strict rule 12/19 on recorded data (21 Dec 9/18). The 22 Dec 00:12-00:31Z wave is the automatic nightly sync (no save after 21 Dec 12:06:39Z), the first night in ten it pushed live listings without a save; it re-pushed P12, P13 x2, P05, P06, SEG, EW19 24 h 12 m 39-47 s after their last push (fail by 12-13 min) and skipped P20 (21 Dec 08:07:16Z, unlogged refresh), P04 (08:15:30Z, unlogged), EW13 (11:16:26Z) and P11 (12:07:06Z). P04 part closed: Smoobu = PriceLabs on every open night (4 / 5 / 20 Jan, 19 Feb). P13 Vrbo copy 30 h 30 m at 07:00Z. State the rule (fixed nightly time or every listing within 24 h); raise the drift and the unlogged refreshes with PriceLabs support",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 22 Dec (prices after the 21 Dec 08:15Z push): January -10% still live and not supported: comp-east 4-18 Jan P25-P40, -17.6% to -31.7% vs comp median, ranges start at +3% to +25%; 19-31 Jan ranges start at -3% to +4%; market 13 of 15 nights 4-18 Jan under P25 (Barking January -2.4 vs STLY); 4-18 Jan -10% -> +5% (£1,837 -> £2,143), 19-31 Jan -10% -> 0% (£1,672 -> £1,858); stated override: stop at +5% / 0%; £306 x 0.433 + £186 x 0.217 = £173 upper bound",
   "gbp": 173
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Updated 22 Dec: not applied; engine cut the NYE run 29 Dec-2 Jan £3,205 -> £3,040 with no save (669/657/675/525/514; 1 Jan reason: seasonality -17%, uncustomized 505) while NW8 31 Dec 68.4% vs 51.5% (+3.5) and 1 / 2 Jan +8.6 / +8.2 vs STLY (market: not market-driven). One call: revert Reyhan's cuts only: 31 Dec +10% -> +20% (675 -> about 737), 1-2 Jan -5% -> 0% (525/514 -> about 553/541): about £3,156-3,157 (estimate, +£117); comp-central +10% (+£304) not taken (rated n 0-1, 0 reviews, over market P75 on 5 of 5). Offer day 31: 29 Dec-3 Jan card £2,188.80 vs Smoobu £3,040 (-£851.20); Corentin's separate call, do not stack (0.18 x £3,040 x 0.833 = £456); no SEG Airbnb booking for 23 days; £117 x 0.720 x 0.833 = £70",
   "gbp": 70
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 21, not applied (pricelabs H2): EW13 28 Dec still min 2 before a 29 Dec check-in (to 1); floor 150 (to 165); occupancy profile Aggressive and Booking Recency ON (to Market Driven, recency off, Orphan factor off); 20% offer on (end: your call); Reyhan cut February -3% instead of the comp +10% (now a-reyhan-2112: revert to 0%); EW13 21 Dec lapsed (£183) and tonight unsold (£179 min 3; DSO and min-stay calls in a-reyhan-2112); EW13 3-4 Jan card £131.76, £18.24 under the floor; EW13 24-27 Dec hold with min 2 (-5% if unsold at 23 Dec 23:00 London, market, estimate); EW19 30 Dec £325 min 1 hold; map as P21 / P22; DSO effect sized under a-reyhan-2112",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Unchanged 22 Dec: no new long stay; EW13 4 Jan-8 Feb (35 n, £4,251.36) and EW19 31 Dec-21 Feb (52 n, £6,704.80); -£750.24 exact (18 Dec reference) / -£1,183.20 estimate; still no open EW 28-night run inside 28 days to test the 'last-minute 15% on 28+ nights' reading (estimate); short EW cards 0.720 at lead 2-12, 0.800 at lead 0; Smoobu > Channel Manager > Airbnb > 3593000 / 3593001 > Default pricing rules: no last-minute rule on 28+ night stays; open both Airbnb breakdowns",
   "gbp": 750.24
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Updated 22 Dec: not reverted. Still live: P04 4-31 Jan -10% min 3 (a-p04-dec-0912: +5% on 4-18 Jan, 0% on 19-31 Jan) and P20 3-7 Jan -5% (a-p20-dec-0212: to 0%). Login question carried into a-reyhan-2112 (third IP address on one login)",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 22 Dec: not applied. comp-west (same-id comps identical on all 19 stays): 3-6 Jan P20 / -17.9%, 3.4% under the x0.85 line; 16-19 Jan P12 / -22.3%, 8.6% under; +5.3% supported: DSO 3-7 Jan -5% -> 0% (£1,139 -> £1,199), 16-27 Jan -5% -> 0% (£2,685 -> £2,827); 28-30 Jan hold. 26 Dec now Blocked in PriceLabs as well as Smoobu (picked up at the 21 Dec 08:07:15Z refresh): the 26 Dec price plan is moot while blocked (intent in a-reyhan-0912); £60 x 0.765 x 0.655 + £61 x 0.765 x 0.655 + £81 x 0.900 x 0.441 = £93 upper bound",
   "gbp": 93
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Updated 22 Dec: P20 26 Dec now Blocked in PriceLabs (£600, +100% min 1 DSO behind it) and in Smoobu (20 Dec 12:17 Smoobu; author not in data); not offered on Airbnb (second day): is the block intended? If not, remove it and set the DSO to 0% before reopening (like-for-like n 0 for 18 days; wider one-night median £429, n 15). P05 21 Dec gap-blocker lapsed unsold at £1,952; 29 Dec £2,198 +300% min 1 (card £1,681.47): confirm intent",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 22 Dec: partly applied: Reyhan set P11 15 Jan-28 Feb -2% (asked 0% on 15-20 Jan). comp-central (next 60 moved 17% -> 27% with the 1-7 Feb booking): 6-14 Jan recommend(0.33, 0.35, P0-P40) -5% -> 0% (£1,341 -> £1,411); 15-20 Jan -2% -> 0% (£952 -> £971); 21-31 Jan recommend(0.27, 0.27) -2% -> 0% (£2,081 -> £2,124); 7-14 Feb -2% -> +3% (£1,576 -> £1,658; upper end, wider says hold 7-10 Feb); 3-5 Jan hold; total about +£214 list; gated by t-p11-block2029-2311; Booking.com discounts kept; P11 factor 0.844 (today's booking); (£70 + £19) x 0.844 x 0.300 + (£43 + £82) x 0.844 x 0.250 = £49 upper bound",
   "gbp": 49
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 22 Dec: still live and not supported: P13 15-20 Jan -5% (comp-west 15-18 Jan P0 / -21.7%, 8-10% under the line, sixth day; range 0 to +10%): 3064856 -> 0% (£1,006 -> £1,060), 3090701 -> -1% (twins distinct); P11 3-14 Jan -5% (a-discount-cut); 15-31 Jan replaced by Reyhan's -2% (a-reyhan-2112); EW floors 150; £54 x 0.765 x 0.400 = £17 upper bound (P13)",
   "gbp": 17
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Updated 22 Dec: SEG 4 Jan-28 Feb -4%: comp-central 24-28 Jan P0 / -35% kept (n 6), 29 Jan-2 Feb P0 / -28%, 12-16 Feb P0 / -25%, P20-P38 wider; recommend(0.47, 0.25, P0) +10%; engine 24 Jan-19 Feb -£209 overnight (third day); 21 of 24 nights under the 3-BR P25 £311: DSO 24 Jan-16 Feb -4% -> +5% (24 n £6,777 -> £7,411), with recency off; do not stack with ending the offer; P05 / P20 February -2% hold; P14 565/565, P20 min 180 confirm; £634 x 0.720 x 0.467 = £213 upper bound",
   "gbp": 213
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Unchanged 22 Dec: remaining: P05 base 580 recognise and record (+2.5% vs 4-BR P50 £566; still no stay made at the 580 base, occupancy)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Unchanged 22 Dec: record whether darts_override_24oct (+5%, set 23 Oct for the 13-17 Dec darts nights) was meant to cover 23-25 Dec (now 0%, recognised 21 Dec; Camden 25 Dec -13.8 vs STLY); P20 base 330 vs policy 350; P13 base 250 not in policy",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 22 Dec: unlogged engine cuts about £461 on open nights (SEG -£374: NYE -£165 by the 1 Jan seasonality recompute, 24 Jan-19 Feb -£209 third day; P20 -£51; 3064856 -£24; EW19 -£9; 3090701 -£3); rises P11 +£15-19/night from 21 Jan (uncustomized +8-9%), P12 +£81, P05 21 Jan +£39; P13 OBA -10% on 5-6 Jan (6 Jan 155 -> 175 / 188); market flat. Read 3588993 seasonality / recency; Booking Recency off on SEG, EW13, EW19, P11, 3064856, 3090701; OBA Market Driven on 3593000, 3593001, 3166592, 3064196, 3064856, 3547481, 3562176, 3288517; Orphan factor off on EW; reason on P11 21 Jan and P20 20 Jan; not quantified",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1812",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 22 Dec: Corentin's issue (Scott Ellis dropped from the Booking.com property page 18 Dec) still NOT CHECKED (WAF 06:59:38Z). Test 29 Dec-2 Jan, 2 adults: expected Standard £770 / £756 / £777 / £604 before promotions (on today's Smoobu); then Room 1770470801 rate plans (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD), Smoobu resend availability, Partner Support",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 31: comp-central 22 Dec: 12-16 Feb card £419.50 = P0 / -19% kept (n 3), P17 / -4% wider; +10% supported; stage 1: DSO 13-16 Feb -2% -> +10% (426/399/393/397 = £1,615 -> 478/448/441/446 = £1,813); £198 x 0.900 x 0.500 = £89 upper bound",
   "gbp": 89
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Worse 22 Dec: 3090701 Airbnb Monthly changed 20% -> 25% between 21 Dec 06:59Z and 22 Dec 06:58Z (author not in data); both P13 listings now 25%: 3-31 Jan 3064856 -£1,193.25 (-£238.65 vs 20%), 3090701 -£1,183.00 (-£236.60 vs 20%); one flat, one exposure of about £239 per 28-night stay (none on the books); set Monthly 20% on 1571600691689064213 and 1587576514709814818; ask who changed 3090701",
   "gbp": 238.65
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 34: Airbnb capacity 6 (comp-west personCapacity 6, 06:58:06Z) vs policy max 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 22 Dec: live 3-7 Jan min 2, 8-9 Jan min 3, 15-27 Jan min 3, 28-30 Jan min 2, 31 Jan min 3, 7-20 Feb min 4 (14 open nights inside 2 months; 12-14 / 19-21 Feb not offered, comp-west); 26 Dec min 1 but blocked; 7 Jan and 30 Jan unsellable arrivals (t-gapfill-2012); Corentin to state the rule and record it",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 22 Dec: confirm Camden is not handed back and record it; gates a-discount-cut (P11); new 1-7 Feb booking; 3-20 Jan 18 open nights",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 22 Dec: payout on cancelled 9-14 Dec and Standard terms NOT CHECKED; your call on stricter terms inside 14 days; no Booking.com discount touched",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 22 Dec: Booking.com 9-14 Dec stay: base £502.80 for 5 n; open the reservation for the 12-13 Dec price and any modification charge (extranet, WAF); about £345-£521 at stake (estimate, carried)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 22 Dec: Airbnb 28 Nov-1 Dec reduced after check-out (room £517.90 -> £210.07); possible clawback £260.30 (NOT VERIFIED); check Airbnb Earnings > Transaction history",
   "gbp": 260.3
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com WAF 06:59:38Z); screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 29 / 30 / 31 Dec / 1 Jan £770 / £756 / £777 / £604; P11 23 / 24 / 25 Dec £265 / £265 / £274; P11 1-6 Feb (pre-save) £175 / £175 / £176 / £190 / £203 / £220 vs paid £834.47 (0.733 of Standard); about £136.02 room (estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 22 Dec: not verified (Booking.com WAF 06:59:38Z); confirm NR 3, Weekly 7, Monthly 28, NR Weekly 7 minimums are enforced on every flat; same screen as the Scott Ellis rate-plan check (t-seg-bcom-1812)",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Updated 22 Dec: no change proposed (your direction). New P11 Booking.com 1-7 Feb (6 n, room £834.47 incl. VAT, created 21 Dec 13:03 Smoobu, lead 41-42): 0.844 x Smoobu £989, 0.733 x Standard £1,139 (promotions about 25-27%, size only); commission £147.52 = 15.0% of room + cleaning; nets £71.72 per £100 (Airbnb card at the same lead about £76.05, estimate). Ask: extranet breakdown of 1-7 Feb (which promotions stacked), 4-8 Dec, 25-27 Nov and 9-14 Dec",
   "gbp": null
  },
  {
   "id": "a-agoda-0112",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Unchanged 22 Dec: advice carried: before Agoda goes live with the 33% new-listing discount set a Smoobu Agoda markup of about +72% or at least +50%; agoda.com NOT CHECKED; not quantified",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Updated 22 Dec: first Booking.com booking since 15 Dec (P11 1-7 Feb) and the first on an in-management flat since 8 Dec; since 24 Oct 36 / 19 / 17 continuing (35 / 18 / 17 + today's, computed here); send rate plans and reasons for the cancellations; P12 20-28 Dec cancellation fee NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Twelfth day (comp-west): keep base 270 on both twins and record it; 250 not supported (10-13 Jan P33, 15-18 Jan P0 at 270 with DSOs; +24.4% vs 2-BR P50 £217)",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 22 Dec: identified extra 15% £318.33 on P20 27 Dec-3 Jan stays; open the reservation breakdowns; Flexible-test comparison overdue; inside a-airbnb-rules",
   "gbp": 318.33
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 22 Dec: NOT CHECKED (WAF): Scott Ellis Booking.com 3-24 Jan, 21 n, £189.46/n all-in, P0 / -37% kept (survivor bias); which promotions stacked, intended on long stays? No Booking.com discount proposed for change",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 22 Dec: delivery date (or cancelled) not given; update policy listing_facts.P20.block_20_21_nov",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (comp-east 22 Dec): Christmas inside or at the top edge of the band range (23-26 Dec room +1% over; band median fell £15): hold; 22 Dec min 3 -> 2 (blocks tonight's 2-night stay and the only Tue-Thu stay); 6-11 Jan -5% -> 0% (about +6-8%, +£42; P0 / -19.8% to -23.7% vs comps); 10-14 Jan -5% -> 0% (+£49; range -1% to +16%); 15-16 Jan 0% optional (+£21); from 18 Jan hold the room (28-day layer: 18-21 Jan card -3.2% while room +1%); recommend raise +5% (30 d) / fix-listing (60 d); not quantified",
   "gbp": null
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Updated 22 Dec: EW19 21 Dec min 1 lapsed unsold; new candidate P11 30-31 Jan (Reyhan's min 3 on a 2-night run before the new 1-7 Feb stay: 30 Jan min 2, 31 Jan min 1, £216 / £173). Not applied: EW13 28 Dec (still min 2; to 1), SEG 2 Jan, P11 25 Dec, P20 7 Jan and 30 Jan, P05 11 Jan, 28 Jan and 5 Feb, P05 27 Jan min 3 on a 2-night run (-> 2). Not on P04 (policy min 3), P06 (numbers only), P12 (handback) or P14. Record the rule in policy.json; not quantified",
   "gbp": null
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 22 Dec: free Airbnb fixes (lift P13/P04/P12; view/balcony; P20 parking in first photo); no Free cancellation pill on ours; P13 twin visibility rotates in search (3064856 missing 5-7 / 21-24 / 28-31 Jan, 3090701 missing 10-13 / 16-19 Jan; why NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 22 Dec: deadline passed (20 Nov); no decision recorded: £1,000 hold / waiver / ID check; record in policy",
   "gbp": null
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 22 Dec: P04 £120, P06 £80, P20 +£40 at 6 search guests, P05 £20/night above 6, Eagle Wharf £15 per extra guest; confirm and record",
   "gbp": null
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 22 Dec: Booking.com Monthly-plan 28-night minimum not enforced on the 14-18 Nov stay; checked under t-bcom-minstay-1811 (NOT CHECKED, WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 22 Dec: visible 12% early booking not in policy: yours, or 0%? P05 22-25 Jan card 0.900 at lead 31; cause of the 4-11 Jan 7-night 0.765 NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Updated 22 Dec: 5.0 from 5 reviews (comp median 4.805 / 18.5); next 30 65.5% (19/29) vs 32%; January stays P12-P50; target 8 reviews by 31 Jan; parking first photo; capacity 6 (t-p20-guests-1911); review request after the 19-26 Dec stay",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 22 Dec: add Scott Ellis, EW13, EW19 (and a ref for 3090701) to id_map and the Smoobu export; kpi_pack now has the P20 26 Dec block (blocked_next_30 0.034: point closed); kpi_pack P12 check says no PriceLabs prices although prices.csv has 60 rows; market_percentiles null although market.csv exists; three _unmatched Marylebone Vrbo ids absent from PriceLabs; Smoobu pagination fault day 26; booked_price moved on 179 of 210 booked nights; Smoobu clock UTC+1 on one record (matters for the P11 1-7 Feb booking time)",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 22 Dec: titles for Barking and Camden; P05 Airbnb title change date NOT CHECKED; Eagle Wharf 13 / 19 own titles",
   "gbp": null
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Unchanged 22 Dec: P12 20-28 Dec cancelled (fee kept NOT CHECKED); P13 22-27 Dec record touched again 21 Dec 16:08:17 Smoobu with no field change; carried: P11 9-14 Dec, P06 17-24 Dec, P12 7-15 Dec, 28 Dec-6 Jan, P11 4-8 Dec, P11 25-27 Nov; new: P11 1-7 Feb breakdown (a-p11-bcom-stack)",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Updated 22 Dec: P11 1-7 Feb commission £147.52 = 15.0% of £983.47 (room + cleaning; 17.7% of room alone), cleaning £149 = all 38 P11 Booking.com records; carried P04 21-24 Dec 15.5%, P11 9-14 Dec 18.0%, EW long stays £682.21 / £1,062.50; accept or challenge",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "22 Dec: P06 comp 854346637654279747 returned HTTP 410 twice and was replaced by 1334694419968887033 (2-bed, sleeps 5, 4.68 from 56, 0.49 km); P09 49956451 / 52679401 and P15 1528442618668335413 unpriced (no inventory, not replaced); no other replacement; PriceLabs Competitor Listings not enabled, so RGI cannot be measured",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 22 Dec: Notting Hill Vrbo copy push on, last push 24 Feb 2026 (about 300 days), cause UNKNOWN; keep or remove (P02 blocked on purpose)",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 22 Dec: Barking 1657 Weekly 18% -> 15% (£244.33 realised, carried); Last-minute 15% on 1657 (4-7 Jan card 0.765): keep and record or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 22 Dec: St John's Wood 6-9 Nov paid 0.639x PL: send the price breakdown (same request as t-p05-0611feb-0412)",
   "gbp": null
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 22 Dec: long stay 10% from 5 nights live; keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 22 Dec: P06 4.36 (14) vs comp median 4.67 (35.5); q -0.124; review text NOT READ; answer it; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 22 Dec: Shepherd's Bush 12-16 Oct commission 26.3%: re-test on the room + cleaning basis",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 22 Dec: long stay 10% on 5+ nights on both twins: keep and record, or 0%; comp-west fits 0.765 inside 28 days / 0.900 beyond on 15 of 15 P13 / P20 cards (policy 21 Oct says -10% within 14 days): confirm under a-airbnb-rules",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 22 Dec: 3064856 4.21 (14) (q -0.15 cap); 3090701 4.42 (12) (q -0.132); comp median 4.75 (16); review text NOT READ; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 10: every Scott Ellis Airbnb card = 0.720 x Smoobu + £165 per stay; £150 cleaning + £15, which fee NOT CHECKED; Booking.com cleaning £150; record it or revert",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "",
   "priority": "medium",
   "title": "Unchanged 22 Dec: connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "P11",
   "title": "One new booking: P11 Booking.com 1-7 Feb, 6 n, £834.47 room incl. VAT (£139.08/n), lead 41-42 days; first Booking.com booking since 15 Dec and first raised-group booking since 15 Dec",
   "evidence": "reservations.csv 21 -> 22 Dec +1 row; Smoobu created 21 Dec 13:03 (Smoobu); PriceLabs get_pms_reservations agrees; next 60 106/372 = 28.5%; 7-day 2 bookings / 9 n / £1,177.95"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Next 30 handback-aware 84/192 = 43.8% (£22,762.13), from 45.6%: window roll only",
   "evidence": "occupancy forward table, reconciliation exact to 1p"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "EW13 and EW19 21 Dec both unsold (£183 min 3 / £200 min 1); EW13 unsold again tonight (£179 min 3)",
   "evidence": "Smoobu rates 22 Dec 06:56Z; pl_kpis occupancy_next_7 EW13 0.0"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P13",
   "title": "P13 pace 30 moved +28.0% -> +6.7% because the STLY cut-off moved to 22 Dec 2025, not because of our books",
   "evidence": "kpi_pack pace_30; STLY gained 26-27 Dec 2025 (2 n / £320.12)"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "Handback day 19: 50 open nights £10,491 still on sale; now re-pushed by the nightly sync with no save (22 Dec 00:28:42Z)",
   "evidence": "prices.csv; listings.csv last_push; get_user_logs"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "Portfolio P13-Vrbo P20 P04 EW13 P11",
   "title": "Refresh day 35: strict 12/19; 22 Dec 00:12-00:31Z wave is the nightly sync (first night in ten without a save), 24 h 12 m after each listing's last push; P20, P04, EW13, P11 skipped; P13 Vrbo 30 h 30 m",
   "evidence": "listing_data last_date_pushed; raw/prices_* last_refreshed_at; get_user_logs"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "EW13 P11",
   "title": "Reyhan 21 Dec 11:12:53-12:06:39Z, 5 entries, the P11 save from a third IP address on one login: EW13 21-23 Dec -10% min 3, EW13 8-28 Feb -3% (-£89), P11 15 Jan-28 Feb -2% min 3 (recognise; 30-31 Jan orphan)",
   "evidence": "get_user_logs listing/group/account; get_listing_date_overrides 3593000 / 3064196; prices.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P05 P04 SEG P11 P13 EW13 P20",
   "title": "Yesterday's proposals not applied: a-reyhan-2012 not reverted, a-eaglewharf-0212 not applied, a-discount-cut partly (P11 15-20 Jan), t-scott-ellis-2011 not applied, a-p20-dec-0212 not applied",
   "evidence": "get_listing_date_overrides x6; get_customizations 3593000; listings.csv; prices.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "SEG P11 P13 P20 P05",
   "title": "Unlogged engine moves: SEG -£374 (NYE -£165, 1 Jan seasonality -17%); P11 +£15-19/night from 21 Jan; P13 6 Jan +£20 / +£33; P20 -£51",
   "evidence": "raw/prices_* 21 vs 22 Dec; get_listing_prices 3588993 reason"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P04",
   "title": "Yesterday's 4 P04 sync mismatches closed by the unlogged 21 Dec 08:15:30Z push; 0 mismatches portfolio-wide",
   "evidence": "prices.csv; kpi_pack sync_issues"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Unsellable arrivals incl. new P11 30-31 Jan; min 4 inside 2 months: P04 20 nights (1-20 Feb), P20 14, SEG 14, P05 12, P13 8 each",
   "evidence": "raw/prices_*; prices.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P11 P04 P13",
   "title": "Average open price next 30 vs bedroom P50: P11 -42.5%, P04 -28.8%, P13 -23.5%",
   "evidence": "kpi_pack avg_open_price_next30; market.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P14",
   "title": "60/60 open nights at £565 min (special setup, numbers only)",
   "evidence": "prices.csv; kpi_pack bounds"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P11",
   "title": "P11 1-7 Feb paid 0.844 x Smoobu £989 (-£154.53), 0.733 x Standard £1,139; commission 15.0% of room + cleaning; nets £71.72 per £100",
   "evidence": "Smoobu reservations 06:56:35Z; Smoobu rates 21 Dec 06:56:46Z; prices.csv booked_price"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04 P05 P06 P12 P13 P20",
   "title": "Hidden Airbnb layers day 54: 0.765 at lead 1-28, 0.900 at lead 31-34 re-tested; ledger unchanged £5,992.86 / £8,591.72",
   "evidence": "live airbnb.co.uk 06:58:25Z-06:59:10Z; channel_checks.csv"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "3090701 Airbnb Monthly 20% -> 25% overnight (author not in data); both P13 listings now 25% (-£238.65 / -£236.60 vs policy, one flat)",
   "evidence": "live airbnb.co.uk p13n_01-03_01-31 06:58:42Z vs 21 Dec 06:59:31Z"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "3588993",
   "title": "Scott Ellis offer day 31: 29 Dec-3 Jan card £2,188.80 vs Smoobu £3,040 (-£851.20); no SEG Airbnb booking for 23 days",
   "evidence": "live airbnb.co.uk se4_* 06:57:54Z-06:58:05Z"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 still offers 2-5 Jan £599.41 incl. cleaning over the booked 27 Dec-4 Jan stay (day 53)",
   "evidence": "live airbnb.co.uk p04w_01-02_01-05 06:58:58Z"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "EW long stays 0.68 unchanged (-£750.24 / -£1,183.20 est.); EW13 3-4 Jan card £131.76, £18.24 under the £150 floor",
   "evidence": "live airbnb.co.uk ew2_* 06:58:08Z-06:58:22Z"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "EW13",
   "title": "N1 tonight compressed (60.1% vs 49.6%, +3.5 vs STLY, +4.8 overnight); EW13 £179 vs fortnight £219.5: missed compression £40.5 of £51.6 total",
   "evidence": "get_neighbourhood_data 3593000; prices / final_price"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "3588993",
   "title": "Scott Ellis NYE engine cut -£165 not market-driven: NW8 31 Dec 68.4% (+3.5), 1 / 2 Jan +8.6 / +8.2 vs STLY; revert lands at about £3,156",
   "evidence": "get_neighbourhood_data 3588993; prices.csv 21 vs 22 Dec"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P04",
   "title": "Barking 18-20 Feb compressed (21.5 / 21.5 / 20.8%, +16.7 / +15.3 / +15.7 vs STLY): half term + Charli XCX O2 19-20 Feb (listing summary): exempt 18-19 Feb and +5%",
   "evidence": "get_neighbourhood_data 3562176; O2 arena listing (search summary)"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Half term Mon-Wed 15-17 Feb £439.9 under the fortnights on 24 unit-nights; +5% suggested on P05, P11, P13, P20, P04 (estimate)",
   "evidence": "market §4-§5 fortnight method"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Process: two read-only PriceLabs calls (P04, P20 get_neighbourhood_data) sent in one message, against the one-call rule",
   "evidence": "market Sources"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 sells 2-4 Jan £226/n, 2-5 Jan £200/n, 3-5 Jan £210/n over the booked 2-3 Jan; still accepts 2-night stays",
   "evidence": "Airbnb rechecks 07:01:07Z / 07:01:19Z; wide search 06:57:20Z"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 January -10% and February -5% not supported: 4-18 Jan P25-P40, ranges start +3% to +25%; 5-9 Feb P20 / -13.1%; +£306 / +£186 / +£86 list",
   "evidence": "comps.csv comp-east; recommend P29 raise +10% / +5%"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P12",
   "title": "P12 still bookable on Airbnb on 14 of 17 stays (handback day 19); continuing case: Christmas hold, 22 Dec min 2, 6-14 Jan to 0%",
   "evidence": "Airbnb 1414703602412646285 searches 06:56:54-07:04:46Z"
  },
  {
   "agent": "comp-east",
   "severity": "medium",
   "ref": "P04",
   "title": "P04 push reached Airbnb: 1657 4-7 Jan card £143.33 -> £152.67/n (0.78 of the room rise)",
   "evidence": "Airbnb card vs prices.csv"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "3588993",
   "title": "SEG NYE: recommend(1.00, 0.56) +10% (+£304) vs minimum revert (+£117, about £3,157); 24 Jan-16 Feb P0 kept: -4% -> +5% (+£635)",
   "evidence": "comps.csv comp-central; get_listing_prices 3588993 reason"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "P05 at -8%: 4-11 Jan P0 / -4% to -7% kept; with no DSO all stays inside the +9.6% line except 21-24 Jan (+14.0%): 4-11 and 22-31 Jan to 0% (+£465)",
   "evidence": "comps.csv comp-central; quality_premium +0.096"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "P11 next 60 27% vs 27% after the booking: 6-14 Jan +5%, 15 Jan-6 Feb to 0%, 7-14 Feb +3% (about +£212); booking paid P0 / -54% vs Airbnb kept",
   "evidence": "comps.csv comp-central; pl_kpis 22 Dec"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "EW13",
   "title": "EW13 23-26 Dec P80 kept (n 5): recognise -10% on 23 Dec, min 3 -> 2; February -3% against the evidence (P22-P25 kept, recommend +10%, at least 0%)",
   "evidence": "comps.csv comp-central; get_user_logs"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P06",
   "title": "P06 comp 854346637654279747 HTTP 410 twice: replaced by 1334694419968887033",
   "evidence": "listing page 07:02Z / 07:03:46Z"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "P13 3-7 Jan now hold (Reyhan's -8% supported, P67-P83); 10-14 Jan +3.3%; 15-20 Jan +5.3%; twins identical on 7-21 Jan",
   "evidence": "comps.csv comp-west; get_listing_prices 3064856 reason (OBA -10%)"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "P20 3-6 Jan P20 / -17.9%, 16-19 Jan P12 / -22.3%: +5.3% supported on 3-7 / 16-27 Jan; capacity 6 day 34; 26 Dec Blocked in PriceLabs",
   "evidence": "comps.csv comp-west; personCapacity 06:58:06Z; prices.csv"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P13 P20",
   "title": "Airbnb card model fits 15 of 15 cards: PriceLabs x 0.765 (to 28 days) / 0.900 (29+) + £150",
   "evidence": "comp-west card fits"
  }
 ],
 "top5": [
  "Tonight and this morning: EW13 (N1 compressed, 60.1% vs 49.6%; unsold) 22 Dec -10% -> 0% and 22-26 Dec min 3 -> 2; keep 23 Dec at -10%; 28 Dec min 1. P11 30 Jan min 2 / 31 Jan min 1 so the new 1-7 Feb stay does not leave an unsellable 2-night run.",
  "Reyhan's 21 Dec daytime saves (a-reyhan-2112; the P11 save from a third IP address on one login): recognise P11 15 Jan-28 Feb -2%; revert EW13 8-28 Feb -3% to 0%. a-reyhan-2012 still not reverted: P05 January to 0% on 4-11 / 22-28 Jan (+£466 list), P04 February -2% with +5% on 18-19 Feb and min 4 -> 3; recognise P13 3-7 Jan -8% (now supported).",
  "Decide the critical items: P12 day 19 (50 open nights £10,491, now pushed by the nightly sync with no save); close 1455 on 2-3 Jan now (day 53); confirm or revert the P06 reopening (day 14); read the Airbnb rules behind 0.765 / 0.900 / 0.68 (day 54); set both P13 Monthly discounts back to 20% (3090701 moved to 25% overnight).",
  "Scott Ellis NYE: the engine cut it £3,205 -> £3,040 with no edit while NW8 is +3.5 / +8.6 / +8.2 vs STLY: revert Reyhan's two cuts (31 Dec +20%, 1-2 Jan 0%: about £3,157) and read the 3588993 seasonality / recency settings; the 20% offer (-£851.20, day 31) stays your separate call, do not stack.",
  "Undo the PriceLabs discounts the comps reject: P04 4-18 Jan +5% / 19-31 Jan 0%; SEG 24 Jan-16 Feb +5% (+£634); P20 3-7 and 16-27 Jan to 0%; P11 6 Jan-14 Feb (+£214); P13 10-20 Jan (twins distinct); P05 Valentine +10%. Refresh day 35: state the rule (12/19 strict; 24 h 12 m drift)."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; comp set retired; pushed 04:39Z (nightly)"
  },
  {
   "ref": "P02",
   "change": "Intentional block; pushed 00:12:32Z (23h59m40s); 31 Dec now below P25; Vrbo copy push on, last push 24 Feb 2026"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 02:59:40Z"
  },
  {
   "ref": "P04",
   "change": "Unlogged push 21 Dec 08:15:30Z closed the 4 sync mismatches (Airbnb 4-7 Jan card +£9.33/n); no new save; 1455 day 53 still sells 2-3 Jan and takes 2-night stays; next 30 43.3%; 1-20 Feb min 4 (20 nights)"
  },
  {
   "ref": "P05",
   "change": "21 Dec lapsed at £1,952 (gap-blocker); engine 21 Jan +£39, 29 Dec blocker £2,198; 4.74 from 43 reviews; Reyhan's January -8% still live; next 30 70.0%"
  },
  {
   "ref": "P06",
   "change": "Pushed by the nightly sync 00:29:55Z; 24-26 Dec £1,096; comp 854346637654279747 retired (HTTP 410) and replaced; block from 4 Jan (day 14)"
  },
  {
   "ref": "P07",
   "change": "Intentional block; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 05:24:13Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; two comps unpriced (second day)"
  },
  {
   "ref": "P10",
   "change": "Handed back"
  },
  {
   "ref": "P11",
   "change": "New Booking.com 1-7 Feb (£834.47, 0.844 of £989); Reyhan 15 Jan-28 Feb -2% min 3 (recognised; 30-31 Jan orphan); engine +£15-19/night from 21 Jan; next 30 30.0%, next 60 25.0%; pace -34.8%"
  },
  {
   "ref": "P12",
   "change": "Day 19; re-pushed by the nightly sync with no save (00:28:42Z); 50 open nights £10,491; engine +£83"
  },
  {
   "ref": "P13",
   "change": "Engine OBA: 6 Jan 155 -> 175 / 188; twins identical 7-21 Jan; 3090701 Monthly 20% -> 25% (both 25%); 3-7 Jan -8% now supported; P13 Vrbo copy 30 h 30 m; next 30 40.0%"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 at £565; 0 / 0 / 0% booked"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); reference comps £144.50-£169.33 (n 2-6)"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £166-£214"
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
   "change": "26 Dec now Blocked in PriceLabs too (£600); unlogged refresh / push 21 Dec 08:07Z; 20 Jan 222 -> 246; capacity 6 day 34; next 30 65.5% (19/29)"
  },
  {
   "ref": "Scott Ellis",
   "change": "Engine NYE £3,205 -> £3,040 (1 Jan 613 -> 525, seasonality); late January -£209; no save; offer day 31; no Airbnb booking 23 days; next 30 83.3%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "21 Dec unsold; tonight unsold (£179 min 3); Reyhan 21-23 Dec -12% -> -10% min 3, 8-28 Feb -3% (-£89); 3-4 Jan card £131.76 < floor; next 30 73.3%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "21 Dec unsold (£200, min 1); 22-30 Dec stay checks in tonight; 30 Dec 334 -> 325 (engine); next 30 96.7%"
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
   "recommendation": "Confirm 200 and record, or revert to 220. Levers: DSOs and OBA",
   "reason": "43.3% vs 22%; +16.3% vs 2-BR P50 £172; open average -28.8% vs P50; recommend +10% / +5%"
  },
  {
   "ref": "P05",
   "base": "580 / Unavailable",
   "recommendation": "Hold 580 and record it; lever is Reyhan's -8%",
   "reason": "70.0% vs 41%; q +0.096; +2.5% vs 4-BR P50 £566; no stay made at 580"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only)",
   "reason": "reopening unconfirmed; q -0.124; -15.6% vs P50 £423"
  },
  {
   "ref": "P09",
   "base": "176 / 176",
   "recommendation": "Off the agenda",
   "reason": "handed back"
  },
  {
   "ref": "P11",
   "base": "286 / 278",
   "recommendation": "Hold 286; the rec 278 cut is not supported",
   "reason": "30.0% vs 35% (next 60 27% vs 27%); -1.4% vs P50 £290; open average -42.5% vs P50"
  },
  {
   "ref": "P12",
   "base": "299 / 288",
   "recommendation": "Hold; handback decision first",
   "reason": "+45.9% vs 2-BR P50 £205; continuing 30.0% vs 34%"
  },
  {
   "ref": "P13",
   "base": "270 / 250 (3064856), 254 (3090701)",
   "recommendation": "Keep 270 and record it (twelfth day); 250 not supported",
   "reason": "40.0% vs 32%; +24.4% vs P50 £217; open average -23.5% vs P50"
  },
  {
   "ref": "P14",
   "base": "565 / 524",
   "recommendation": "Numbers only",
   "reason": "0% vs 30%; 60 of 60 at £565"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 331",
   "recommendation": "Confirm 350 or record 330; January lever is the DSOs",
   "reason": "65.5% vs 32%; +32.5% vs P50 £249; open average -7.5% vs P50"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+16.9% vs 3-BR P50 £385; next 30 83.3% vs 37%; late January cards P0 kept"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 292",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs 1-BR P50 £173; next 30 73.3%; 0 reviews"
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
