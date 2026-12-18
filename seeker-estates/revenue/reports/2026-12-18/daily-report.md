# Seeker Estates - Daily revenue report, 2026-12-18 (Friday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them.**

**Inputs**
- `reports/2026-12-18/kpi_pack.json` and `kpi_summary.md` (headline last 30: 165 n / £35,240.62 / 39.3% / ADR £213.58 / RevPAR £83.91).
- All seven sections in `reports/2026-12-18/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-17/daily-report.md` (yesterday), the dashboard action list (18 Dec, before this step: 60 open), the full id list (185 ids), the overnight brief, and `data/policy.json` and `data/id_map.json` (read first).
- **New container (section 0):** the snapshot folders before 18 Dec, the `comps.csv` / `market.csv` / `channel_checks.csv` history and the old scratch files are gone. Every day-over-day comparison in this report comes from yesterday's committed report and sections. Today's `comps.csv`, `market.csv` and `channel_checks.csv` were created fresh by the agents.
- The kpi_pack was built before the agents wrote today's `market.csv`, `comps.csv` and `channel_checks.csv` (`missing` lists all three as empty), so ARI, RGI and price percentiles are null in the pack. **The kpi_pack `forward_occ_30` runs 19 Dec-16 Jan (29 nights), leaves out tonight and counts blocked nights in the denominator. The forward rows on the scoreboard use occupancy.md (Smoobu 18 Dec-16 Jan / -15 Feb, live GET 06:57Z).**
- I made no PriceLabs, Smoobu or OTA call. Sizing uses `data/snapshots/2026-12-18/prices.csv` (19 Dec-16 Feb) and the sections. **PriceLabs = Smoobu on every open night of the 14 listings with a Smoobu column** (pricelabs M1; yesterday's P12 +5% gap was cleared by the 17 Dec 16:37:13Z push). It cannot be checked for 3090701, Scott Ellis, EW13 and EW19 (no Smoobu column).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4 / 6" and "adults=" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- P02/P03/P07 blocks are intentional, so they get numbers only. **P06 is listed under `intentional_blocks` with no date; its Smoobu block still starts 4 Jan 2027, so 18 Dec-3 Jan counts as inventory and the reopening stays with you as "confirm or revert" (day 10).** P14 gets numbers only (special setup).
- P13 is one flat (3064856 + 3090701). **The two listings must differ slightly and never be identical. They are identical on 15 open nights today** (3-16 Jan and 16 Feb; pricelabs H3).
- **P04 is never open for fewer than 3 nights.** Reyhan re-saved 20-23 Dec at min 2 on 17 Dec, the third day running. That goes to you as "confirm or revert".
- Not raised again: the Booking.com +15% markup and derived plans (only whether +15% is live); Visibility Booster; 15% weekly / 20% monthly stay discounts (only gaps beyond them: the EW long stays pay 0.68, not 0.80); Booking.com promotion stacking (size only); P20 max 4 guests (the capacity-6 display stays confirm or revert); P11 darts +5% (`darts_override_24oct`: only whether Reyhan's -7% conflicts with it).
- **Handbacks: P08, P09, P10 out; P01 after 20 Dec. P12 after 13 Dec per policy, shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion. **Reyhan's edits that conflict with a standing decision or with the evidence go to you as "confirm or revert". The ones that follow the evidence are recognised as such** (section 2).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:** new price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night. Live price = Smoobu = PriceLabs `price` (`prices.csv` 18 Dec). Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`) as run by the comp sections. Any override is stated with its reason.

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".

## 0. Data reconciliation and process notes (read first)

1. **New container.** Earlier snapshot folders (17 Dec and older), the comp/market/channel-check history and all earlier scratch files are not available. Day-over-day figures in every section, and here, come from the committed `reports/2026-12-17/` report and sections. Night-level min-stay changes on mapped units and what was modified on the P04 24-27 Dec record are NOT CHECKED for that reason (occupancy).
2. **"No booking on 16, 17 or 18 Dec" is true for the MAPPED units only.** Two unmapped Eagle Wharf long stays were booked on Airbnb on 17 Dec (occupancy, channel §1, pricelabs H2, comp-central). They are in Smoobu, but `reservations.csv` leaves out unmapped units, so the pack does not see them.
3. **Smoobu export vs Smoobu API (comp-central vs channel).** comp-central says the Smoobu export has no Eagle Wharf or Scott Ellis rows; channel read the EW and SEG reservations through the Smoobu API directly. **Both are right:** `reservations.csv` is built for mapped refs only and leaves out 3588993, 3593000 and 3593001.
4. **Smoobu clock.** Smoobu `created-at` 14:33 and 17:20 on the EW stays match PriceLabs `booked_date` 14:33Z / 17:20Z exactly, which points to Smoobu stamping in UTC and conflicts with yesterday's CET inference. **NOT RESOLVED**; the P12 cancellation keeps the PriceLabs time 17 Dec 04:37:58Z.
5. **Process:** every PriceLabs call by every agent today went out one per message (pricelabs 7, market 10, comp-west 7, comp-east 7, comp-central 3, occupancy 1, channel 2). No write, sync or refresh tool was used. Booking.com was not bypassed (WAF 07:04:08Z); Vrbo proxy 403.
6. **IP count:** pricelabs, channel, market, comp-west, comp-east and comp-central all report **two different IP addresses on one login** for the 17 Dec batch. No address is printed. Fifth day running.
7. **Read-only calls and refreshes (test running):** pricelabs read SEG at about 06:58-07:00Z. If SEG's `last_refreshed_at` moves to about 07:00Z, read calls trigger refreshes (yesterday's P05 / P13 reads were followed by unlogged refreshes). Correlation only, not established.

## 1. Overnight: NO new mapped stay; TWO unmapped Eagle Wharf long stays (87 nights)

**Mapped units: 0 created, 0 cancelled** (occupancy; PriceLabs `get_pms_reservations` agrees). `reservations.csv` went 727 -> 725: two P12 Booking.com records departing 17 Dec 2025 aged out (one stay, one cancellation), profile only.

| Change | Detail | View |
|---|---|---|
| **EW13 (3593000) Airbnb 4 Jan-8 Feb, NEW** | 35 n, room **£4,251.36 (£121.47/n)**, made 17 Dec 14:33 (Smoobu); cleaning £150, commission £682.21 | Unmapped (not in portfolio KPIs) |
| **EW19 (3593001) Airbnb 31 Dec-21 Feb, NEW** | 52 n, room **£6,704.80 (£128.94/n)**, made 17 Dec 17:20 (Smoobu); cleaning £150, commission £1,062.50 | Unmapped |
| P04 Airbnb 24-27 Dec | record modified 17 Dec 19:02 (Smoobu): a £120 additional-guest fee element added; **room £345.01 unchanged** | no KPI effect |
| Scott Ellis 17 Dec | "Blocked channel" record for the night of 17 Dec, created 17 Dec 15:59 (Smoobu); 17 Dec taken off sale on the day. Who and why: NOT CHECKED | Unmapped |

- **17 Dec lapsed unsold: 3 mapped unit-nights, £1,037 list** (P11 £200 darts, P14 £565, P20 £272). The continuing view adds P12 £250. EW19 17 Dec (£170) lapsed.
- **Tonight (18 Dec) open: 3 mapped unit-nights, £991 list**: P11 £181 and P20 £245 are **single nights before a 19 Dec arrival at min 2, so neither can sell as configured** (Reyhan's 17 Dec saves); P14 £565. The continuing view adds P12 £247 (min 2, on Airbnb at £434.35 room). Unmapped: **Scott Ellis open £388 (min 2; the 18-20 Dec run)**, EW19 open £247 (min 2), EW13 booked.
- **Min-stay / availability changes (unmapped):** EW19 18-20 Dec now min 2 in Smoobu (was min 3; EW19 was pushed at 16:41:43Z); Scott Ellis 18-20 Dec open, min 2, £388 / £422 / £380.

## 2. Reyhan's 17 Dec batch: 13 log entries, 11 saves (new id a-reyhan-1712)

**Source:** pricelabs (What changed), H1, H3, H4; channel §5, §6, §9, §13; market §2; comp-west sources; comp-east "What changed"; comp-central "Overnight". `get_user_logs` listing: **13 entries, all Reyhan, 17 Dec 16:36:48-16:41:22Z: 11 saves plus 2 copies to Vrbo (P12, P11).** Group and account logs: 0. No base, min or max change. **The saves came from two different IP addresses on one login, interleaved** (fifth day). No entry between 17 Dec 07:00Z and 16:36Z or after 16:41:22Z. Each listing was pushed 16-25 s after its last save.

**Login question (for you; no names or addresses needed): two different IP addresses on one login again, the fifth day running. Does anyone else use Reyhan's PriceLabs login?** Who was behind each address: NOT CHECKED.

| Save (17 Dec, Z) | Listing | Edit (was) | Effect on open nights | Evidence | Verdict |
|---|---|---|---|---|---|
| 16:36:48 | **P12** (+Vrbo copy) | **17-23 Dec -5% min 2** (17-19 Dec -5% min 2; 20 Dec -2% min 3; **21-23 Dec +5% min 3**) | 19-23 Dec £1,301 -> £1,224 (-£77); 21 / 22 / 23 Dec 267 / 259 / 266 -> 244 / 234 / 238 | comp-east (continuing): 20-23 Dec hold, "the cut is not needed, but not clearly wrong"; 18-19 Dec thin; policy `handbacks.P12` | **Conflict: P12 is handed back per policy. Confirm or revert with the handback (row 1)** |
| 16:37:10 | **P11** (+Vrbo copy) | **17-18 Dec -7% min 2** (was -5%) | 17 Dec lapsed; **18 Dec £181 cannot sell: a 1-night gap before the 19 Dec arrival at min 2** | policy `darts_override_24oct` +5%; market: 18 Dec under P25 (£181 vs P50 £264); comp-central: a min-stay matter, price irrelevant | **Conflict: fifth change against the policy +5% (+5 -> -2 -> -4 -> -2 -> -5 -> -7), and min 2 next to a booked night. Confirm or revert** |
| 16:37:40 | **P20** | 18 Dec **+5% removed, min 2 kept** | 18 Dec 311 -> 245 (the rest of the -21% is the engine's same-day logic, inferred); **cannot sell: min 2, 19 Dec booked** | comp-west: price hold; "min 1 was the lever" | **Price removal follows your direction (recognise). Min 2 next to a booked night: conflict, confirm or revert (row 17)** |
| 16:38:02 | **P20** | **3-7 Jan -3% min 2** (3-4 Jan -6% min 3; 5-7 Jan -5% min 2) | 3-7 Jan now 233 / 244 / 240 / 232 / 230; 5-7 Jan £694 -> £702 (+£8); 3-6 Jan card P10 -> P20 | comp-west: **+3.1% more (to 0%) supported**; range 0 to +10% | **Follows the evidence (half of yesterday's supported move): recognise, and complete to 0% (row 13)** |
| 16:38:16 | **P04** | **20-23 Dec -7% min 2** (was -5% min 2; -2% on 15 Dec) | 164 / 166 / 165 / 167 -> **160 / 160 / 160 / 162** (-£20); 2-night 20-22 Dec on sale on 1657 at £244.80 room | comp-east: about **+10%** supported (22-24 Dec band n 3: +4% to +22%), market P44-P47; `listing_facts.P04.min_stay_rule` | **Conflict, third time: min 2 against policy (min 3), and a third cut against the evidence. Confirm or revert (row 12)** |
| 16:38:45 | **Scott Ellis** | **18-20 Dec -2% min 2** (17-18 Dec -2% min 3; 19-20 Dec min 2) | 18 Dec £388 (was min 3); **19 Dec 443 -> 422 (-£21)**; 20 Dec £380 | comp-central: hold, **no cut supported** (P0-P33 of the 3-bed band); market: NW8 ahead of STLY +4.2 to +8.4, prices at P50; Airbnb now sells 18-20 / 18-21 / 19-21 | **Min 2 follows the evidence (it opened the 18-21 gap on Airbnb): recognise. The -2% is a PriceLabs cut against your direction: revert to 0% on 19-20 Dec (row 6)** |
| 16:39:10 | **Scott Ellis** | **31 Dec +20% min 3** (was +25%) | 31 Dec 773 -> 768 (-£5; the demand factor rose +60% -> +64% and hid the cut) | comp-central: NYE still **P0 / -19% rated wider**, `recommend` raise +10%; market (list) 31 Dec at P90 | **Conflict with the evidence (a premium cut where +10% is supported): confirm or revert (row 8)** |
| 16:39:53 | **EW13** | **3 Jan +10% min 1** (new) | 3 Jan £208, min 1: orphan night before the new 4 Jan arrival; **Airbnb room £149.76, under the £150 floor** (0.72 offer layer) | comp-central: P95 / +54% wider (n 21), +3% vs the one kept card; "neither higher nor a cut supported" | **Min 1 (gap fill) follows the evidence. Conflict: the Airbnb card sells the night below the floor. Confirm or revert; the fix is the offer (row 10)** |
| 16:40:26 | **EW19** | **17-21 Dec -5% min 2** (was 16-21 Dec -2% min 2) | 19-21 Dec 253 / 217 / 213 (17 Dec values not recorded); 18-20 Dec now offered on Airbnb (room £400) | comp-central: 18-24 Dec arrivals `recommend` **fix-listing 0%** (0 reviews, not price); market: Arsenal v Man Utd 20 Dec, N1 compression, EW19 -£22.2 vs fortnight | **Against your direction (a deeper PriceLabs cut the comps do not support): revert to 0% (row 10)** |
| 16:40:36, then 16:41:22 | **EW19** | **30 Dec +15%, then +25% min 1** (new) | 30 Dec £326, min 1: orphan night between the 22-30 Dec stay and the new 31 Dec arrival; Airbnb room £234.72 (0.72) | comp-central: card £385 = P67 / +38% vs wider (n 3), kept n 0; `recommend` +10% but "the evidence does not support going higher" | **Min 1 follows the evidence. The +25% (saved twice in 46 s) is above what n 3 can support and is sold at 0.72 anyway: confirm or revert (my reading: hold the price, recognise min 1)** |

- **Follows the evidence (recognise):** P20 3-7 Jan -3% (complete to 0%); P20 18 Dec +5% removal; Scott Ellis 18-20 Dec min 2; EW13 3 Jan and EW19 30 Dec min 1 (gap fills).
- **Policy conflicts:** **P04 20-23 Dec min 2** (third save; `listing_facts.P04.min_stay_rule`); **P11 17-18 Dec -7%** (`darts_override_24oct`, fifth change); **P12 17-23 Dec** (`handbacks.P12`); **P11 and P20 18 Dec min 2 next to a booked night (tonight unsellable on both)**; **EW13 3 Jan room £149.76 < £150 floor**; **EW19 30 Dec +25% min 1**.
- **Against your direction (deeper PriceLabs discounts):** P04 20-23 Dec -7%, EW19 17-21 Dec -5%, Scott Ellis 18-20 Dec -2%, Scott Ellis 31 Dec premium cut +25% -> +20%.
- **P13 twins: identical on 15 open nights now (10 yesterday).** No log entry: both twins were refreshed at 17 Dec 08:25:30-31Z without a save. The identical prices come from Reyhan's shared 16 Dec -5% (a-reyhan-1612).
- **Measured effect on open nights (pricelabs, market):** P12 -£77; P04 -£20; Scott Ellis 19 Dec -£21, 31 Dec -£5; P20 5-7 Jan +£8.

## 3. P12 Mile End: post-handback day 15, still on sale everywhere (CRITICAL)

**Source:** occupancy (P12); pricelabs C2; channel §5; comp-east Priority 1; market §1.

- **Policy: last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu still has no such block.** Day 15 undecided. Owner agreement NOT CHECKED.
- **Open inventory (three spans, one fact):** channel **56 open nights 18 Dec-20 Feb, £12,286 at Smoobu rates**; pricelabs 51 nights 19 Dec-16 Feb, £11,104 (leaves out tonight and 17-20 Feb); occupancy next 30: 18-27 Dec 10 n £2,643 + 6-16 Jan 11 n £2,276. **56 used** (Smoobu, the widest span). Booked: 28 Dec-5 Jan (Booking.com, £1,853.07, continuing view only).
- **PriceLabs = Smoobu now on all 51 open nights** (the 17 Dec 16:37:13Z push, triggered by Reyhan's save, cleared yesterday's +5% gap). **The Vrbo copy (12038157) is no longer stale**: refreshed 16:37:12Z, pushed 16:41:53Z, and now shows **18-27 Dec open** (245-320). Public Vrbo page: NOT CHECKED (proxy 403).
- **On sale on Airbnb 1414703602412646285:** comp-east 15 of 16 stays bookable (the miss is min stay). Channel cards: **18-20 Dec (tonight) £434.35 room (0.850)**; 20-23 Dec £552.33; **20-27 Dec £1,386.17** (Weekly -£244.63); 24-27 Dec £651.77; 10-13 Jan £473.53. Booking.com: NOT CHECKED (WAF); Smoobu has 18-27 Dec open, so Standard is most likely open (inference).
- **Reyhan's 16:36:48Z save (17-23 Dec -5% min 2)** replaced 20 Dec -2% min 3 and 21-23 Dec +5% min 3; 19-23 Dec -£77. Still live: 24-25 Dec +10% min 3, 26-27 Dec +5% min 2 (15 Dec).
- **Market (numbers only):** Mile End is still the weakest submarket (Christmas-NYE -17.9 vs STLY). P12 18-27 Dec sits at market P57-P77 (comp-east). `recommend` 30 d and 60 d: **fix-listing** (behind market -6% / -10% while at comp P10).

| View | Next 30 (18 Dec-16 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (unchanged) | 9/60 = 15.0% | **-13 n / -£2,529.17 / -57.7%**; 90 d -75.1% (unchanged) | 18-27 Dec **£2,643**; 6-16 Jan £2,276 (Smoobu) |

- **Decision (row 1, critical, day 15): (A) handed back:** close P12 everywhere from **18 Dec** except the booked 28 Dec-5 Jan: Smoobu > Calendar > 2699998 "Blocked channel"; Airbnb 1414703602412646285 > Calendar; Booking.com extranet > Mile End > Calendar; the Vrbo copy (stop its push in PriceLabs, close on Vrbo). Reyhan's P12 DSOs become moot. **(B) continuing:** update `policy.json handbacks.P12` (remove the 13 Dec last night and the 2027 block note), then a-p12-hold.
- **If continuing (comp-east, continuing view):** **20-23 Dec hold** (Reyhan's -5% "not needed, not clearly wrong": confirm); 18-19 Dec too thin to call; **23 Dec about -5%; 24-27 Dec about -10%**, which means removing Reyhan's 15 Dec +10% / +5% premiums (24-27 Dec 285 / 282 / 285 / 320); **6-16 Jan hold**; **17-21 Jan about -10%**.
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 31): strict rule fails the tenth night, 6/18

**Source:** pricelabs push table and C1.

| Listing | Push (Z) | Push-to-push | Age at 07:00Z | Trigger |
|---|---|---|---|---|
| P14 / P07 / P10 / P01 / P09 / P08 | 18 Dec 04:46:36-05:34:27 | 23 h 37 m-23 h 55 m 47 s | 1 h 26 m-2 h 13 m | nightly - **pass** (all blocked or pinned) |
| **P02** | 18 Dec 00:11:46 | **24 h 00 m 49 s** | 6 h 48 m | nightly - **fails the strict rule by 49 s** |
| P03 (Channex) | 18 Dec 03:12:13 | 23 h 30 m 30 s | 3 h 48 m | **no log entry** (fifth unlogged Channex push) |
| **P05** | **17 Dec 07:16:57** | 23 h 56 m 40 s | **23 h 43 m** (crosses 24 h at 07:16:57Z today) | **no log entry** |
| **P06** | **17 Dec 07:26:20** | 23 h 28 m 24 s | **23 h 34 m** (crosses 24 h at 07:26:20Z) | **no log entry** |
| **P13 3064856 / 3090701** | **17 Dec 08:25:32 / :31** | 10 h 42 m 43 s | 22 h 34 m | **no log entry** (Vrbo copy pushed 09:40:29Z) |
| P12 / P11 / P20 / P04 / SEG / EW13 | 17 Dec 16:37:13-16:40:17 | 18 h 54-55 m | 14 h 20-23 m | Reyhan's saves (+16-25 s) |
| **EW19** | 17 Dec 16:41:43 | **32 h 43 m 48 s** | 14 h 18 m | Reyhan's save (+21 s). **Yesterday's stale-push issue is closed** |

- **Strict rule (b): FAIL, tenth night: 6/18 (P14, P07, P10, P01, P09, P08).** All passes are blocked or pinned. **No listing with live demand has had a scheduled overnight push for six nights.** Count of clean mornings stays **0 of 3**.
- **Redefinition as written:** **by age 18/18** (P05 and P06 fail minutes after 07:00Z); **push-to-push under 24 h 30 m 17/18** (EW19); **"refreshed since 00:00Z" 7/18**. **PriceLabs = Smoobu: 14/14 clean** (first day without a gap since 15 Dec).
- **Recommendation (row 9, unchanged):** adopt the redefinition **with** the "refreshed since 00:00Z" clause; ask PriceLabs support (1) why the nightly wave (00:11-05:34Z) covers only blocked or pinned units and P03, (2) what triggers the unlogged daytime P05 / P06 / P13 refreshes and the P03 Channex pushes, (3) whether read-only API calls trigger a refresh (SEG test, section 0), (4) why the P02 Vrbo copy shows "Unavailable". Until answered: batch DSO edits before 00:00Z.

## 5. Engine moves overnight (not edits)

**Source:** pricelabs; market §2; comp-central "Overnight"; comp-west. **The market was flat:** bedroom P50s -£2 to +£3; next-30 market occupancy -1 to +1 points; every demand cell 0.0 to +1.8 points. **No market move explains any price move.**

| Listing | Move | Cause |
|---|---|---|
| **Scott Ellis** | **1 Jan 594 -> 520 (-12%)**; 2 Jan 584 -> 608; 29 / 30 Dec 687 / 649 -> 699 / 675 | comp-central `reason`: 1 Jan demand factor fell to +36%, OBA -7%, Reyhan's 16 Dec -2% unchanged; 2 Jan OBA flipped to +10% because 3 Jan is booked; 29 / 30 Dec demand +69% / +64% |
| **P20** | 16 Jan 221 -> 244; 18 Dec 311 -> 245 | engine, cause NOT CHECKED (no `reason` pull); 18 Dec also lost Reyhan's +5% |
| **P13** | 15-18 Jan cards -3.5% (3090701) / -5.2% (3064856); 16-17 Jan 176.5 -> 171.0 on 3064856 | engine, inferred (no log); the "about 30-day OBA edge" pattern |
| **P11** | 23 / 24 / 25 Dec 237 / 231 / 238 -> 233 / 230 / 236 | engine drift (Reyhan's -7% covers 17-18 Dec only) |
| **P04** | 4-15 Jan £1,517 -> £1,505 | engine (OBA -20% carried) |
| **P03** (numbers only) | 31 Dec 452 -> 487 (+7.7%) | unlogged Channex push 03:12:13Z |

- **Forecasts scored (market): 16 Jan hit 5 of 6** (P11 172, P04 134, both P13 twins, P12 211; missed P20 +£23); 1 Jan Scott Ellis **0 of 1** (forecast about 585, actual 520; pricelabs' about 502 was closer). Yesterday's 15 Jan check was 0 of 7. **The "about 30-day OBA edge" inference held** on P11, P04 and 3064856 (x0.944 on 16 Jan as predicted; band table still not read).
- **New forecasts (market, estimates), 17 Jan crossing the same edge tomorrow:** P11 157 -> about 148 (P50 187); P04 138 -> about 130; 3064856 173 -> about 163, 3090701 164 -> about 164; P12 211 and P20 202 unchanged.

## 6. Scott Ellis Gardens (3588993, unmapped): your 18-20 Dec Booking.com question, and NYE

**Source:** occupancy; pricelabs H4, M7; channel §3, §4, §7, §13; comp-central SEG; market §3c.

**18-20 Dec on Booking.com (your issue) - the call: the fault is on the Booking.com side; PriceLabs and Smoobu are not the cause. Cause NOT CHECKED (WAF).**
- **Smoobu (06:57:47Z): 18 / 19 / 20 Dec open, available 1, min 2 on each night, £388 / £422 / £380**; 21-27 Dec booked. The 17 Dec "Blocked channel" record covers the night of 17 Dec only.
- **PriceLabs:** DSO 18-20 Dec -2% min 2 (saved 16:38:45Z, pushed 16:39:33Z); `get_listing_prices` 18 / 19 / 20 Dec £388 / £422 / £380, min 2, `unbookable` 0. PriceLabs sends only price and min stay through Smoobu; **no PriceLabs setting closes arrival or departure**. The listing profile (weekday 3 / weekend 4) is overridden by the DSO on these nights.
- **Airbnb 1823298025501355473 sells the stay at search guests 2, 4 and 6:** 18-20 Dec **£813 total** (room £648 = 0.800), 18-21 Dec **£1,117**, 19-21 Dec **£742.44** (0.720) - the same totals you saw at 22:03 London. So Smoobu's availability, min stay and max guests are accepted downstream; Booking.com alone drops the room.
- **Check list for you, in order (channel §3; extranet screens or guest-side tests; I cannot reach Booking.com):**
  1. **Rate-plan restrictions on Room 1770470801:** Rates & Availability > Calendar > expand every rate plan (Standard, Non-refundable, Weekly, Monthly, NR Weekly) on 18, 19 and 20 Dec and read open/closed, min stay, min stay from arrival, max stay, **min advance reservation**, CTA/CTD. Booking.com hides the room when no plan is sellable; Smoobu writes only to the Standard plan. If Standard still holds the old min 3 (18 Dec was min 3 until 16:38:45Z) or is closed while the room row shows min 2, this is the result. Weekly (7) and Monthly (28) can never sell 2 nights.
  2. **Request-to-book lead time:** the page shows "Send an enquiry / not instantly confirmed". Test 19-21 Dec (lead 1) against 29 Dec-2 Jan (lead 11). If only the later stay works, check Property > Policies (**booking cut-off** / same-day bookings) and the request-to-book setting.
  3. **Guest count:** repeat 18-20 Dec with **2 adults** (Airbnb accepted 2, 4 and 6).
  4. Name the "other open dates" that worked, so the test separates lead time from a date-specific restriction.
  5. If nothing shows: in Smoobu, **resend availability** for 3588993 to Booking.com, then **Booking.com Partner Support** with Room 1770470801 and the dates.
- **Expected Booking.com Standard** (ceil(Smoobu x 1.15), before promotions, cleaning £150 separate): 18 / 19 / 20 Dec **£447 / £486 / £437**; 18-20 £933.
- **Price is not the blocker:** comp-central puts 18-20 Dec at P33 / -32% of the 3-bed band (n 6), 18-21 at P0 / -46%; market has the nights at about P50 with NW8 ahead of STLY (+5.5 / +8.4 / +4.2). **Hold; no cut supported.** Reyhan's -2%: revert on 19-20 Dec (422 / 380 -> 431 / 388), keep min 2 (row 6).

**NYE (29 Dec-2 Jan open, £3,270 = 699 / 675 / 768 / 520 / 608, min 4 / 4 / 3 / 2 / 2):**
- **Cards still P0 vs rated wider on every bookable stay, and fell another 0.5-3.6%** (comp-central): 29 Dec-2 Jan **£520.50/n** (was £528.00) P0 / -16%; 30 Dec-3 Jan £504.25 P0 / -19%; **31 Dec-3 Jan £510.33** (was £523.33) **P0 / -19% (n 3)**; 1-3 Jan £489.00 P0 / -4%. `recommend(0.73, 0.40, P0-P12)` = **raise +10%**, up to +20% before the rated-wider medians.
- **Market (list basis) disagrees in level only:** over P75 on 5 of 5, 31 Dec exactly at P90 (768). **Card basis decides (like-for-like), as every day:** the market reads the room before the 0.72 offer layer. 31 Dec-3 Jan on Airbnb is £455/n room (channel §4).
- **20% Special offer still on (day 27):** every card 0.72 x Smoobu + £165 (0.80 same day). **29 Dec-3 Jan £2,354.40 vs Smoobu £3,270 (-£915.60)**; 29 Dec-2 Jan -£745.36; 30 Dec-3 Jan -£719.88; **31 Dec-3 Jan -£530.88**; 1-3 Jan -£315.84.
- **Proposal (two options, do not stack):**
  - **(a) End the offer** (row 7, your call; it is a visible Airbnb discount): cards 0.72 -> 0.90 of Smoobu. 0.18 x £3,270 x 0.733 = **£431** (upper bound).
  - **(b) If the offer stays: +10% on 29 Dec-2 Jan** (row 8): 699 / 675 / 768 / 520 / 608 -> about **769 / 743 / 845 / 572 / 669 = £3,598** (+£327). DSO equivalents: **29-30 Dec +5% -> +15.5% (min 4 kept), 31 Dec +20% -> +32% (min 3 kept; reverts Reyhan's 17 Dec cut and adds +10%), 1-2 Jan -2% -> +7.8% (min 2 kept)**. Inside £170-4,000.
- **Next 30: 22/0/8 = 73.3%, £5,215.01** (17 Dec 70.0%); next 60 48.3%. **No SEG Airbnb booking for 19 days.** +£15 per stay (t-seg-fee-1312, day 6). Booking Recency ON (pricelabs M7: 5% after 15 booking-free days), which is why a 19-day gap is now cutting SEG's price on its own (row 18).

## 7. P06 Marylebone: reopening still unconfirmed (CRITICAL, day 10)

**Source:** occupancy (P06); channel §9; comp-central P06; market §1.
- No Smoobu value change; block still from **4 Jan 2027**. The Booking.com 17-24 Dec stay is in house.
- **Next 30: 14/17 = 82.4%, £3,605.23** (market 41%; 17 Dec 15/18, window roll only).
- **Open: 24-26 Dec 373 / 404 / 430 = £1,207** (min 3 / 2 / 2: exact-only). On Airbnb 24-27 Dec **£1,052.35 total (room £923.35 = 0.765)**.
- **Numbers only (policy):** comp-central 24-27 Dec card £371.00/n = **P33 / -18% wider** (n 24); 25-27 Dec P33 / -12%. Rating 4.36 (14).
- **Decision (row 4):** **(A) Confirm:** record in `policy.json intentional_blocks` (P06 blocked from 4 Jan 2027 only). **(B) Revert:** re-block 24-26 Dec in Smoobu (honour the booked stays) and remove the P06 DSOs.

## 8. P11 Camden: tonight unsellable; darts policy conflict (fifth change); January under the comps

**Source:** occupancy (P11); comp-central P11; market §3b, §5; `policy.json`.
- **Darts: 17 Dec (£200) lapsed. Tonight 18 Dec (£181, Reyhan's -7% min 2) is a 1-night gap before the 19 Dec arrival and cannot sell at any price** (occupancy, comp-central). Market: £181 vs Camden P50 £264, under P25; missed £55.9 vs the fortnight (not in the headline).
- **The conflict, stated:** policy `darts_override_24oct` +5% ("leave as it is"); Reyhan has moved it +5% -> -2% -> -4% -> -2% -> -5% -> **-7%** (17 Dec 16:37:10Z): **the fifth change against the policy.** The question today is no longer price: the night only sells at min 1. **Recommendation: 18 Dec min stay 2 -> 1 (same-day only, row 17); record the +5% darts override as superseded, or revert to it (your call; row 19).**
- **23-25 Dec 233 / 230 / 236 (min 2):** comp-central 23-25 Dec list **P0 / -13% kept (n 1), P90 / +33% wider**; 24-26 Dec **P67 / +8% kept (n 3)**; `recommend` **hold**. Market (room basis, mixed bedrooms) -£31 / -£44 / -£49 vs P50; missed compression 23-25 Dec £20.4. **List basis decides: hold.**
- **January:** 9 of 10 bookable stays **P12-P43 kept, -4% to -22%**; `recommend(0.40, 0.38)` = **+5%**; market 3 Jan (darts final) **under P25 (-£27)**. Reyhan's 3-7 / 10-14 Jan -5% (16 Dec) still live. **Sized in row 15: -5% -> 0% on 3-31 Jan (+5.3%).** Gated by t-p11-block2029-2311.
- **Next 30: 12/30 = 40.0%, £3,341.05** (market 38%); Soft. Booked next 7 57% vs 51%.

## 9. P04 Barking: 1455 day 49 (check-in tonight possible); January now +15% supported

**Source:** comp-east Priority 2 and 1455; channel §6; market §3d; occupancy.

| Open stay | Today | comp-east | Market | Sized here (row 12) |
|---|---|---|---|---|
| **20-23 Dec** | **160 / 160 / 160 / 162 = £642, -7% min 2** (Reyhan 16:38:16Z) | about **+10%** (22-24 Dec band n 3 +4% to +22%; 20-23 / 21-24 thin +5% to +30%); reverting the -7% alone = +7.5% | P44-P47 | **DSO -7% -> +2% (£642 -> about £703, +9.7%). Min 2 -> 3: confirm or revert** (the 4-night run still sells at min 3) |
| **4-7 Jan** | 126 / 125 / 123 / 121 (-6%) | comp P25 / -26.0%, band P20 / -29.0%; supported **+15% to +35%** | at or below P25 | **DSO -6% -> +5%** |
| **8-9 Jan** | 123 / 124 (-5%) | 9-12 Jan comp P0 / -28.8%; **+19% to +41%** | at or below P25 | **DSO -5% -> +5%** |
| **10-14 Jan** | 122 / 123 / 126 / 127 / 131 (-6%) | 11-14 Jan comp P0 / -29.1%; **+20% to +41%** | at or below P25 | **DSO -6% -> +5%** |
| **15-16 Jan** | 134 / 134 (-5%) | 13-16 Jan comp P0 / -30.3%; **+22% to +43%** | P30 | **DSO -5% -> +5%** |
| 18-21 / 25-28 Jan | 136-144 | -11% to +5% / -4% to +13% | P34-P36 | **hold** |

- **January sizing:** 4-16 Jan **£1,639 -> about £1,824 (+£185, +11.3%)**. **Stated override:** positioning gives about +15% (every range starts at +15%, stronger than yesterday's +10%; the band n 13-16 alone gives the same answer). I stop at +5% DSO (+10.5% to +11.7%) because Barking January market occupancy is **8.0% (-0.8 vs STLY)** (market) and comp 1577633201778145138 fell back about £65/n overnight, so the comp median n 3-5 is fragile. Removing the DSOs only (£1,738) would still leave every night under the supported range. The OBA -20% step is the bigger lever (row 18).
- **20-23 Dec override check:** +2% DSO = +9.7%, inside the "about +10%" call; the floor of the proposal is the revert to 0% (£690).
- **1455 (unsynced, 4.69 from 26), day 49: still sells booked P04 nights, including tonight** (comp-east, channel §6): **18-20 Dec £487.05-£488 (check-in tonight possible over the 16-20 Dec stay in progress)**; **2-5 Jan £599.41, 2-4 Jan £452, 3-5 Jan £420** (over the booked 27 Dec-4 Jan stay); every January stay open (£542-£618). **Fix (row 2): close nights 18-19 Dec and 24 Dec-3 Jan on 1455 now** (at the very least 18-19 Dec and 2-3 Jan, the ones on sale today), then unlist or block and map to 3562176. The action on 1455 is closing nights, not price.
- **Next 30: 13/30 = 43.3%, £1,640.54** (market 23%); Soft. `recommend` raise +10% (30 d) / +5% (60 d). Paid vs expected -19% on 10 nights (kpi_summary).

## 10. P13 Shepherd's Bush: twins identical on 15 nights; January P33

**Source:** comp-west P13; pricelabs H3; channel §9; occupancy.
- **Sold 15 Dec-2 Jan; no booking change.** Next 30 **16/30 = 53.3%, £3,048.50** (market 35%); Soft (window roll).
- **January (comp-west): comps held (max move 2.0%); both twins P33 on 3-14 Jan** (3-6 Jan £176.67 = P33 / -5.0%; 10-13 Jan £171.33 = P33 / -1.7%; 5-7 Jan P33 / -1.5%), 10-16% above the review-discounted lines. **Supported: +3% on 3-7 and 10-14 Jan (back to -2%), range 0% to +3%.** `recommend` "raise +10%" not followed (the +22-point lead is sold December; January market occupancy 13-26%).
- **15-31 Jan: hold** (P33-P40, -6% to -16% vs thin sets n 5-6; above the line except 3090701 on 21-24 Jan).
- **Twins identical (policy `twin_listings`):** Smoobu / PriceLabs prices equal on 15 open nights; 3-6 Jan card **£529.43 on both** (channel §9). **Fix in row 16: 3064856 DSO -5% -> -2%, 3090701 DSO -5% -> -3% on 3-7 / 10-14 Jan** (both inside the 0% to +3% range; about £1.90/n apart).
- **a-p13-base-0312: keep base 270 (eighth day); 250 not supported** (3-6 Jan would be about £163.6, P22 / -12%).
- **Airbnb 3064856 Monthly 25% vs policy 20%: 3-31 Jan -£1,205.00 = 25.0% of £4,820, -£241.00** (channel §9); 3090701 at 20% (row 20).
- Missed compression 14 Feb (England v France): P13 £12.9 (not in the headline).

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **4-7 Jan -5% (Reyhan, 14 Dec)** | 422 / 411 / 411 / 412 = £1,656 | comp-central: card £382.00 = **P0 / -4% kept** (n 3); without it about £398.92 = P33 / 0% (estimate); quality line +9.6% | **Revert to 0%: about £1,744 (+£88)** (row 14) |
| P05 | 4-12 Jan generally | P0-P67 kept, -5% to +7%, under the +9.6% line | room for about +5% on 4-8 and 10-12 Jan | not proposed (no change since 16 Dec) |
| P05 | 21-24 / 24-27 Jan cards -4% to -5% with room unchanged | card factor about 0.90 -> 0.86 at 34-37 days | cause NOT CHECKED (Airbnb or Smoobu rule) | into a-airbnb-rules |
| P05 | Base 580 / recommended "Unavailable" | next 30 66.7% vs 43%; q +0.096; +1.2% vs 4-BR P50 £573 (market.csv today) | | **Hold 580 and record it** |
| P05 | 21 / 29 Dec gap-blockers | **£2,056 / £2,628** (+300%, min 1) | P100 (29-30 Dec +124% kept, n 1) | confirm intent (a-reyhan-0912 / 2011) |
| P05 | Valentine's 13-16 Feb | 481 / 449 / 446 / **445 (16 Feb now in the file)** = £1,821 | no comp refresh (15 Dec: P25 / -9% kept, supported card about £553, estimate) | **Stage 1 carried: DSO -2% -> +10% (£1,821 -> about £2,044, +£223)** (row 11); re-price comps now that 16 Feb is in the file |
| P20 | **3-7 Jan after Reyhan's -3%** | 233 / 244 / 240 / 232 / 230 = £1,179 | comp-west: 3-6 Jan **P20 / -19.0%, -4.7% under the x0.85 line**; 5-7 Jan P43 / -3.0%; **+3.1% supported** (range 0 to +10%) | **-3% -> 0%: £1,215 (+£36)** (row 13) |
| P20 | 16-27 Jan | -5% (9 Dec), £2,616 open | 16-19 Jan P25 / -15.0%, on the line; 21-24 Jan P40 / -5.7%; **+5.3% supported** | **-5% -> 0%: about £2,755 (+£139)** (row 13) |
| P20 | **18 Dec (tonight)** | £245, no DSO now, **min 2; 19 Dec booked = unsellable** | comp-west: price hold, min 1 the lever; market P50-P75 | **min 2 -> 1 (same-day only)** (row 17) |
| P20 | 26 Dec | £539 (+100%, min 1); Airbnb £563 card | comp-west: wider P56 (n 16), like-for-like n 0 (14th day), hold, low confidence; market: **£129 over P90** | **hold; +100% confirm** (reconciled: card basis decides) |
| P20 | status / capacity | next 30 **73.3% (22/30)** vs 32%; rating **5.0 (5 reviews, was 4)**; capacity **6 (day 30)** vs policy 4 | occupancy; comp-west; channel §9 (+£40 at 6 search guests) | confirm or revert capacity (row 21) |
| P01 | 18-20 Dec | **Blocked**, 203 / 210 / 185 = **£598** | comp-east band 18-20 Dec £294 (n 2); market P34; rating 4.8 (5) | numbers only (handback 20 Dec); block confirm carried (row 22) |
| P14 | all nights | **£565 = min = base**; 60 of 60 at the floor = £33,900 | **0% booked next 7 / 30 / 60** vs market 45 / 34 / 25%; **P100 on every stay, +83% to +135% vs kept** | **numbers only** |
| P02 / P03 / P07 | blocked | P02 below P25 on most dates; P03 31 Dec 452 -> 487 (unlogged Channex push 03:12:13Z); P07 market P58-P84 | intentional blocks | numbers only; P02 Vrbo copy still "Unavailable" (t-p02-vrbo) |
| P09 | handed back | rating 5.0 (5) | numbers only | off the agenda |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H2, M3; channel §1, §8, §9, §13; market §3a; comp-central Eagle Wharf.

**The two long stays booked on 17 Dec (Airbnb, unmapped, not in the pack)**

| Flat | Stay (Smoobu) | Room | Per night | Paid / PriceLabs `booked_price` | Expected at policy monthly 20% | Gap |
|---|---|---|---|---|---|---|
| **EW13** | **4 Jan-8 Feb, 35 n** | £4,251.36 | £121.47 | **0.6800 exactly** (£6,252 x 0.68) | £5,001.60 | **-£750.24, exact** |
| **EW19** | **31 Dec-21 Feb, 52 n** | £6,704.80 | £128.94 | 0.68 (48 of 52 nights in the price file) | £7,888.00 (estimate) | **-£1,183.20, estimate** |

- **0.68 = 0.80 x 0.85**: the policy monthly 20% plus one more 15% layer, most likely the Smoobu last-minute rule (-15% within 28 days; both made 14 and 18 days out). **Estimate**: Airbnb's own breakdown was not seen. The 28-night P13 cards show no hidden 0.9, so the 0.9 does not explain this.
- **Hidden-layer ledger now £5,887.34 confirmed / £8,486.20 incl. estimates** (was £5,137.10 / £6,552.76; strict rule £5,753.80 / £8,486.20).
- **What the stays did for the flats:** EW13 next 30 **20/30 = 66.7%, £2,781.96** (was 26.7%), next 60 70.0%; EW19 next 30 **25/30 = 83.3%, £3,525.03** (was 26.7%), next 60 91.7%. **Unmapped pickup 12-18 Dec: +90 n / +£11,434.24 room.** Market: N1 2-31 Jan 26.6% (-2.9 vs STLY), 1-28 Feb 15.2% (**-7.6**, the weakest cell): the stays fill the two softest months.
- **Price vs market:** market: £121 = **0.71x the N1 mixed P50 (£170)** and 0.51x the PriceLabs notional; comp-central: £121.47 = **P0 / -31% kept, P34 / -20% wider** for the same dates (guest-facing equivalent about £147.19 = P0 / -16% kept, P47 / -3% wider, estimate; survivor bias).
- **Net to owner per £100 Smoobu: £57.46** (channel §12), level with the one Booking.com example (£57.31) and below P20's Airbnb stay (£61.31).
- **Call (t-ew-longstay-1812, new):** the volume is right for January-February, the price layering is not. Do not cancel or re-price booked stays. Find the extra 15% layer: open both Airbnb reservations > price details, and Smoobu > Channel Manager > Airbnb > 3593000 / 3593001 > Default pricing rules (last-minute and LOS rules). If it is the last-minute rule stacking on a monthly stay, remove it for 28+ nights so future mid-term stays pay 0.80, not 0.68 (+£1,933.44 on these two stays had it been 0.80; £750.24 exact).

**Floor (three readings, one fact)**
- channel: both stays pay **under £150 per night** (£121.47 / £128.94) - that is the paid ADR after the monthly 20% and the extra 15%.
- comp-central: **no booked night's PriceLabs price was under £158**; only £24 (EW13) and £25 (EW19) of room sits under the old £165; every open night to 16 Feb is £196 or more.
- **Both are true: the PriceLabs floor applies to the nightly price before the stay discounts.** The floor never bound; the discounts did. **Restoring 165 costs nothing in the window** and fits the demand lead (next 30 67-80% vs 42%). Not supported: Reyhan's 165 -> 150 (16 Dec).
- The only night that sells under £150 on a card today is **EW13 3 Jan: room £149.76 = 0.72 x £208** (Reyhan's +10% min 1). The PriceLabs price is £208; the 0.72 offer layer takes it under. The fix is the offer, not the floor.

**Open nights now:** EW13 20-28 Dec (200 / 196 / 197 / 203 / 223 / 224 / 237 / 272 / 296; min 2-6) and 3 Jan (£208, min 1); EW19 18-21 Dec (247 / 253 / 217 / 213, min 2) and 30 Dec (£326, min 1).
- **20-24 Dec arrivals:** `recommend` fix-listing 0% (next 7 43% / 29% vs 55%; 0 reviews vs 4.82 (35.5)); EW13 20-22 Dec P0 / -31% kept, P41 / -11% wider; EW19 19-21 Dec P0 / -22% kept. **No cut supported**: Reyhan's EW19 17-21 Dec -5% and EW13 20-23 Dec -2% go to 0% (EW19 19-21 Dec £683 -> about £718; EW13 £796 -> about £812). EW13 min 2 kept.
- **23-29 Dec arrivals:** `recommend` +10% (ceiling, not proposed: the next-30 lead is the January stays, not Christmas demand). EW13 24-26 Dec +5%: confirm or revert (carried). Arsenal v Man Utd (Sun 20 Dec 16:30): EW13 -£12.7, EW19 -£22.2 vs the fortnight (market; not in the headline).
- **Single nights:** EW19 30 Dec P67 / +38% wider (n 3); EW13 3 Jan P95 / +54% wider (n 21). Hold the prices; recognise min 1 (section 2).

**Recommended setup (row 10, a-eaglewharf-0212, day 17; nothing applied except Reyhan's own edits)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | Minimum price | **150** (Reyhan 16 Dec) | **165** on both (confirm or revert) | comp-central: never bound; restoring costs £0 to 16 Feb |
| 2 | 20% Special offer | on (both) | **End** (your call; visible discount) | every EW card 0.72; EW13 3 Jan room £149.76 < floor |
| 3 | Hidden Airbnb layers | 0.9 on short stays; **extra 15% on monthly stays (0.68)** | **Remove** on 3593000 / 3593001 (rows 3, 10) | channel §1 |
| 4 | Occupancy profile | Aggressive | **Market Driven** on both (row 18) | carried |
| 5 | EW13 28 Dec | min 6 | **min 2** | 28 Dec cannot be an arrival (29 Dec booked) |
| 6 | December DSOs | EW13 20-23 Dec -2% (min 2), 24-26 Dec +5%; **EW19 17-21 Dec -5%** (min 2) | **0%** (min 2 kept); EW13 24-26 Dec: confirm or revert | comp-central fix-listing 0% |
| 7 | Gap nights | EW13 3 Jan +10% min 1; EW19 30 Dec +25% min 1 | **hold price, recognise min 1** | comp-central: neither higher nor a cut supported |
| 8 | January DSOs | EW13 -4% / -2%, EW19 -4% | **moot: booked** | occupancy |
| 9 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | pricelabs M4 |

## Base review

`base_price` changed on **no listing** (pricelabs). No min or max change. Base vs bedroom-matched P50 from today's `market.csv` (market §1, created 07:0xZ; pricelabs M5 marked this UNKNOWN because it ran before the file existed - market's figures are used).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | blocked to the 20 Dec handback | **Hold; off the agenda** |
| P04 | **200 (your 220)** / 201 | 43.3% vs 23%; January at or below market P25; `recommend` +10% / +5%; +14.3% vs 2-BR P50 £175 | **Confirm 200 and record, or revert to 220.** Levers: DSOs and OBA (rows 12, 18) |
| **P05** | **580** / **"Unavailable"** | 66.7% vs 43%; q +0.096; 4-12 Jan P0-P67 under the +9.6% line; +1.2% vs 4-BR P50 £573 | **Hold 580 and record it. No further rise.** Ask PriceLabs why the recommendation is unavailable |
| P06 | 357 / 357 | reopening unconfirmed; q -0.124; -16.0% vs P50 £425 | **Hold** (numbers only) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 278 | 40.0% vs 38%; January P12-P43, `recommend` +5%; -3.7% vs P50 £297 | **Hold 286**; the rec 278 cut is not supported |
| P12 | 299 / 288 | +45.9% vs 2-BR P50 £205; continuing 30.0% vs 36%; `recommend` fix-listing | **Hold; handback decision first** |
| **P13** | **270** / **250** (both) | 53.3% vs 35%; January P33; +25.0% vs P50 £216 | **Keep 270 and record it (eighth day). 250 not supported** |
| P14 | **565** / **523** | 0% vs 34%; 60 of 60 at £565; P100 | **Numbers only** |
| P20 | 330 (your 350) / 331 | 73.3% vs 32%; January P20-P43; +31.0% vs P50 £252 | **Conflict: confirm 350 or record 330.** January lever is the DSOs (row 13) |
| Scott Ellis | 450 / 450 | +18.1% vs 3-BR P50 £381; next 30 73.3%; NYE card P0 (0.72 layer) | **Hold 450; record it** |
| Eagle Wharf 13 | 295 / Unavailable | +70.5% vs 1-BR P50 £173; next 30 66.7%; 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / Unavailable | +70.5% vs P50 £173; next 30 83.3% | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **EW13 end date:** channel "4 Jan-8 Feb, 35 n" (Smoobu check-out date) vs comp-central / pricelabs "4 Jan-7 Feb" (PriceLabs last booked night). **Same stay: 8 Feb is the check-out, 7 Feb the last night; 35 nights either way.** The Smoobu form is used.
2. **EW19 end date:** channel "31 Dec-21 Feb" (Smoobu) vs comp-central "16 Feb or later" (the PriceLabs file ends 16 Feb). **Smoobu used: 31 Dec-21 Feb, 52 nights.**
3. **EW floor:** channel "both stays pay under the £150 floor" vs comp-central "no booked night was priced under £158; the floor never bound". **Both true: the floor applies to the nightly price before the stay discounts** (Eagle Wharf section).
4. **EW Smoobu data:** comp-central "the Smoobu export has no EW rows" vs channel "read through the Smoobu API". **Both right: `reservations.csv` leaves out unmapped units.**
5. **EW paid ratio:** channel **0.68** of PriceLabs `booked_price` (price at booking) vs pricelabs **0.52-0.53** of today's notional nightly prices (£8,248 / £12,246) vs market 0.51 of the notional average. **0.68 used**: booked nights' notional prices roll after booking, so only `booked_price` is like-for-like.
6. **P12 open inventory:** channel 56 n / £12,286 (18 Dec-20 Feb) vs pricelabs 51 n / £11,104 (19 Dec-16 Feb) vs occupancy 21 n in the next 30. **Same calendar, different spans; 56 used** (the difference is tonight plus 17-20 Feb).
7. **SEG NYE:** comp-central card basis P0 (+10% supported) vs market list basis "over P75, 31 Dec at P90". **Card basis decides**, as every day.
8. **SEG 1 Jan forecast:** market about £585 vs pricelabs about £502; actual **£520**. Market's score: 0 of 1.
9. **P20 26 Dec:** market "£129 over P90, unlikely to sell" vs comp-west "wider P56 on the card, hold (low confidence, like-for-like n 0)". **Hold; card basis decides; +100% stays confirm or revert.**
10. **P11 23-25 Dec:** market "-£31 to -£49 vs P50 (room, mixed bedrooms)" vs comp-central list P67-P90 wider, `recommend` hold. **Hold.**
11. **P04 January size:** comp-east "+15%" vs yesterday's "+10%" and my stated override (+5% DSO, +10.5% to +11.7%). **+5% DSO used** (Barking January market 8.0%; fragile comp median).
12. **P12 20-23 Dec (continuing view):** comp-east "hold; the -5% not needed, not clearly wrong" vs yesterday's "revert the -5%". **Hold (confirm) if continuing.**
13. **1455 nights to close:** channel "block 18-20 Dec and 24 Dec-4 Jan" (stays) vs comp-east "18-19 Dec and 2-3 Jan" (nights on sale). **Close nights 18-19 Dec and 24 Dec-3 Jan; 18-19 Dec and 2-3 Jan first.**
14. **P13 twins identical:** pricelabs "15 open nights" vs channel "19 open nights (3-15 Jan and some Feb nights)". Different counts of the same fact (pricelabs counts the 45 shared open nights in its file). **Pricelabs' 15 used.**
15. **Base vs market:** pricelabs "UNKNOWN (no market.csv)" vs market's `market.csv` written later today. **Market's P50s used.**
16. **Missed compression 4 n / £27.4 -> 4 n / £29.7:** P11 prices fell £1-4 (engine drift) and the fortnight fell about £1 (market).

## Executive summary

1. **No new mapped stay; two unmapped Eagle Wharf long stays (87 nights, £10,956.16 room) were booked on Airbnb on 17 Dec** at 0.68 of PriceLabs, not the 0.80 the monthly policy implies (-£750.24 exact; -£1,183.20 estimate). They fill N1's softest months; the extra 15% layer must go before the next mid-term stay. Hidden-layer ledger now **£5,887.34 / £8,486.20**.
2. **Scott Ellis 18-20 Dec on Booking.com: the fault is on the Booking.com side.** Smoobu has the nights open at min 2, PriceLabs pushed min 2, Airbnb sells them at all search sizes. Cause NOT CHECKED (WAF): check the rate-plan restrictions on Room 1770470801 first, then request-to-book lead time, booking cut-off, 2 adults, resend availability / Partner Support.
3. **Reyhan's 17 Dec batch (a-reyhan-1712: 13 entries, 11 saves, two different IP addresses on one login):** P04 20-23 Dec min 2 a third time; P11 and P20 18 Dec min 2 next to a booked night (tonight unsellable on both); EW13 3 Jan sells under the floor on Airbnb; EW19 30 Dec +25% min 1; P12 (handed back) 17-23 Dec -5%; P11 darts -7% (fifth change vs policy). Recognise P20 3-7 Jan -3% (complete to 0%), SEG min 2 and the EW min-1 gap fills.
4. **P12 (day 15) is on sale on Airbnb, Vrbo (copy now open 18-27 Dec) and probably Booking.com: 56 open nights, £12,286.** 1455 can take a check-in tonight on booked P04 nights (day 49). P06 reopening unconfirmed (day 10).
5. **Refresh day 31: strict FAIL 6/18 (tenth night; P02 missed by 49 s).** PriceLabs = Smoobu on all 14 checked listings (first clean day since 15 Dec).
6. **Last 30: 39.3% / ADR £213.58 / RevPAR £83.91** (window roll). **Next 30 handback-aware 49.2% (97/197, £26,270.09)**, window roll only; continuing 46.7%. **Pickup +15 n / +£1,912.90 in both views, unchanged.**
7. **The comps still reject the PriceLabs discounts:** P04 January (+15% supported), P20 3-27 Jan, P11 January, P13 January, P05 4-7 Jan, SEG NYE (+10%, or end the offer: about £431).

**Last 30 nights (18 Nov-17 Dec, 14 units with Smoobu history):** occupancy **39.3%**, ADR **£213.58**, RevPAR **£83.91**, revenue **£35,240.62**, **165 nights** (kpi_pack `portfolio_last30`, exact; 17 Dec: 39.5% / £210.68 / £83.27 / £34,973.24 / 166).
- Reconciliation (occupancy): **17 Nov out 5 n / £699.51** (P01, P04, P09, P10, P11); **17 Dec in 4 n / £966.89** (P04 £109.39, P05 £493.69, P06 £253.37, P13 £110.44). 166 - 5 + 4 = 165; £34,973.24 - £699.51 + £966.89 = £35,240.62 (exact).
- Last 365 (18 Dec 2025-17 Dec 2026): **2,315 n, £434,190.31**, occupancy 48.8%, ADR £187.56, RevPAR £91.50 (17 Dec 2,314 / £433,554.94; **17 Dec 2025 out 2 n / £222.15, 17 Dec 2026 in 3 n / £857.50**; 2p rounding).

**Next 30 (18 Dec-16 Jan), handback-aware: 49.2% booked (97/197), £26,270.09** (17 Dec 50.5%, 100/198). **Change = window roll only:** 17 Dec out (4 booked £966.89, 3 open); 16 Jan in with P05 booked (£213.08) and 5 open; 100 - 4 + 1 = 97; 198 - 7 + 6 = 197; exact. **Continuing: 46.7% (106/227), £28,123.16.**

**Next 60 (18 Dec-15 Feb), handback-aware: 117/377 = 31.0%, £30,905.29** (roll only). **Continuing: 126/437 = 28.8%, £32,758.36.**

**7-day pickup (made 12-18 Dec, to 06:57Z), net of cancellations: +15 n / +£1,912.90 in both views, unchanged.** Gross 3 bookings / 23 n / £3,411.23 (P13 Airbnb 15-22 Dec 7 n / £773.06; P20 Airbnb 8-16 Jan 8 n / £1,139.84; P12 Booking.com 20-28 Dec 8 n / £1,498.33); cancelled in the window 1 / 8 n / £1,498.33 (the P12 stay). Not in the portfolio: **+90 n / +£11,434.24 unmapped** (EW13 3 n / £478.08 and 35 n / £4,251.36; EW19 52 n / £6,704.80). Tomorrow, with no new booking: unchanged.

**Orphans (next 60, mapped): 0 between two bookings.** **Unsellable tonight: P11 18 Dec (£181) and P20 18 Dec (£245), 1-night runs before an arrival at min 2.** Single bookable nights: P05 21 / 29 Dec (gap-blockers), P20 26 Dec £539. Exact-only: P06 24-26 Dec. Unmapped: EW19 30 Dec and EW13 3 Jan (min 1, bookable).

## What changed since 17 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged today

Method unchanged (occupancy): stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp`; cumulative. All 725 rows matched. **No raised-group booking was made, changed or cancelled since 17 Dec 07:05Z.**

| Group | Net since the rise (18 Dec) | 17 Dec |
|---|---|---|
| **Raised group, continuing** | **+82 n / +£19,791.98** | +82 / +£19,791.98 (unchanged) |
| **Raised group, handback-aware** | **+72 n / +£17,749.88** | unchanged |
| Raised, like-for-like, handback-aware (excl. 7 P06 reopened-night stays, 34 n / £7,955.67) | +38 n / +£9,794.21 | unchanged |
| Raised, like-for-like, continuing | +48 n / +£11,836.31 | unchanged |
| Unraised (P02, P08, P10, P14, P20) | +70 n / +£12,699.57 (P20 +61 / +£11,497.97; P08 +9 / +£1,201.60) | unchanged |
| P04 (comparison) | +57 n / +£7,094.93 (made 92 / £12,304.22, cancelled 35 / £5,209.29) | unchanged |
| P13 (comparison) | +31 n / +£4,992.51 | unchanged |

| Ref | Net since 18 Oct (n / £) | Change vs 17 Dec | Note |
|---|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none | blocked to the 20 Dec handback |
| **P05** | **+27 / +£8,580.95** (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none | still no stay made at the 580 base |
| **P06** | **+40 / +£9,301.44 (like-for-like +6 / +£1,345.77)** | none | block still from 4 Jan |
| P09 | -3 / -£244.70 | none | handed back; final |
| **P11** | **-3 / -£1,527.55** (made 43 / £7,464.59, cancelled 46 / £8,992.14) | none | |
| **P12** | **continuing +21 / +£3,681.84** (made 67 / £13,477.03, cancelled 46 / £9,795.19); handback-aware +11 / +£1,639.74 | none | |
| **Total (continuing)** | **+82 / +£19,791.98** | none | like-for-like +38 / +£9,794.21 (handback-aware), +48 / +£11,836.31 (continuing) |

- **Reading: hold the bases.** Nothing moved in the raised group for a day; samples are 1-22 bookings per unit.

### Per property
| Ref | Change since 17 Dec |
|---|---|
| P01 | Blocked to 20 Dec; 18-20 Dec 203 / 210 / 185 (£598); rating 4.8 (5); 17 Nov night left the last 30; pushed 05:03Z (numbers only) |
| P02 | Intentional block; prices within ±2.3%; pushed 00:11:46Z (missed the 24 h push-to-push by 49 s); Vrbo copy still "Unavailable" |
| P03 | Intentional block; 31 Dec 452 -> 487; fifth unlogged Channex push 03:12:13Z |
| P04 | Reyhan 16:38:16Z 20-23 Dec -5% -> -7% min 2 (third save; 160-162; +10% supported; min 2 against policy); 24-27 Dec record modified (fee element, room unchanged); January £1,505 (+15% now supported); 1455 day 49 sells 18-20 Dec (tonight) and 2-5 Jan; next 30 43.3% |
| P05 | No booking change, no edit; unlogged 07:16:57Z refresh-push; 21 Dec 1,994 -> 2,056, 29 Dec 2,593 -> 2,628; 21-27 Jan cards -4% to -5% (room unchanged); 16 Feb entered the file (445); next 30 66.7% |
| P06 | 17 Dec booked night left; Booking.com stay in house; 24-26 Dec £1,207 (Airbnb 24-27 £1,052.35); unlogged 07:26:20Z refresh-push; next 30 82.4% (14/17); block still from 4 Jan (day 10) |
| P07 | Intentional block; numbers only; market P58-P84 |
| P08 | Handed back; pushed 05:34:27Z |
| P09 | Handed back; rating 5.0 (5); pushed 05:07:59Z |
| P10 | Handed back; pushed 05:03Z |
| P11 | Reyhan 16:37:10Z darts 17-18 Dec -5% -> -7% (fifth change vs policy +5%); 17 Dec lapsed; **18 Dec unsellable (1-night gap, min 2)**; 23-25 Dec 233 / 230 / 236 (engine); January unchanged (P12-P43); next 30 40.0% |
| P12 | Day 15; Reyhan 16:36:48Z 17-23 Dec -5% min 2 (21-23 Dec was +5% min 3; -£77); PriceLabs = Smoobu again (push 16:37:13Z); Vrbo copy now open 18-27 Dec; Airbnb sells 15 of 16 stays incl. tonight (£434.35); continuing next 30 30.0% (unchanged); profile 72 bookings (one aged out) |
| P13 | No booking change; no edit; unlogged 08:25Z refresh-push; **twins identical on 15 open nights (10 yesterday)**; 15-18 Jan -3.5% / -5.2% (engine); Monthly 25% gap -£241.00; next 30 53.3% |
| P14 | No edit; 60 of 60 nights £565; 0 / 0 / 0% booked; P100; 17 Dec lapsed, tonight open; pushed 04:46:36Z |
| P15 | Not connected (t-unmapped); reference comps 17-19 Jan £174.25 (n 6) |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference medians £163.50-£240 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | Reyhan 16:37:40Z 18 Dec +5% removed, min 2 kept (**tonight unsellable**); 16:38:02Z 3-7 Jan -3% (+£8; P10 -> P20 on 3-6 Jan); 16 Jan 221 -> 244 (engine); rating 5.0 from 5 reviews (was 4); capacity 6 day 30; next 30 73.3% |
| Scott Ellis | Reyhan 18-20 Dec -2% min 2 (now sold on Airbnb; dropped on Booking.com, cause NOT CHECKED) and 31 Dec +25% -> +20%; 17 Dec blocked on the day (Smoobu 15:59); 1 Jan 594 -> 520 (engine); NYE cards -0.5% to -3.6%, still P0; offer day 27; no Airbnb booking for 19 days; next 30 73.3% |
| Eagle Wharf 13 | **Airbnb 4 Jan-8 Feb, 35 n, £4,251.36 (0.68)**; Reyhan 3 Jan +10% min 1 (Airbnb room £149.76 < floor); next 30 26.7% -> 66.7% |
| Eagle Wharf 19 | **Airbnb 31 Dec-21 Feb, 52 n, £6,704.80 (0.68)**; pushed 16:41:43Z (stale push closed); Reyhan 17-21 Dec -5% min 2, 30 Dec +25% min 1; next 30 26.7% -> 83.3% |

### Open plan items: status today
| Item | Status 18 Dec (evidence) |
|---|---|
| a-p12-handback-0412 | **Day 15, undecided; 56 open nights / £12,286 (Smoobu); Vrbo copy now open 18-27 Dec; PriceLabs = Smoobu**; Reyhan edited it again (17 Dec 16:36:48Z) |
| t-p04-doublebook | **Not fixed, day 49;** 1455 sells 18-20 Dec (check-in tonight possible) and 2-4 / 3-5 / 2-5 Jan |
| a-p06-reopen-0912 | **Day 10, unconfirmed;** 24-26 Dec £1,207 open (Airbnb £1,052.35) |
| a-airbnb-rules | **Day 50; ledger £5,887.34 / £8,486.20** (+£750.24 EW13 exact, +£1,183.20 EW19 estimate); cut-off lead 57 yes / 58 no |
| **a-reyhan-1712 (new)** | Reyhan's 17 Dec batch: 13 entries / 11 saves, two different IP addresses on one login (section 2) |
| **t-seg-bcom-1812 (new)** | Scott Ellis 18-20 Dec dropped on Booking.com; Booking.com-side; check list in section 6 |
| **t-ew-longstay-1812 (new)** | EW long stays at 0.68 vs 0.80; find and remove the extra 15% layer on 28+ nights |
| a-reyhan-1612 | Updated in place: the P04 20-23 Dec, P11 darts, P12 and EW19 December items moved into a-reyhan-1712; EW19 3-31 Jan -4% and EW13 January moot (booked) |
| a-eaglewharf-0212 | Day 17: floor 165 (costs £0), offer, December DSOs to 0%, January moot; EW19 push closed |
| a-p20-dec-0212 | Updated: Reyhan moved 3-7 Jan to -3% (recognised); complete to 0%; 16-27 Jan -5% -> 0% |
| t-pl-push-1811 | Day 31: strict 6/18 FAIL (tenth night); by age 18/18; push-to-push 17/18; refresh clause 7/18; PriceLabs = Smoobu 14/14 |

**Closed today: 0.** No open item is fixed by today's data (the EW19 stale push and the P12 sync gap were sub-points of t-pl-push-1811 / a-p12-handback-0412, which stay open). **New today: 3 (a-reyhan-1712, t-seg-bcom-1812, t-ew-longstay-1812; each checked: not in the id list).** No done, dismissed or dropped id reopened. **Open: 63.**

## Actions - 2026-12-18

**Ranking:** critical decisions first (P12, double booking, hidden layers incl. the EW long stays, P06), then Reyhan's new batch and your Scott Ellis question, then by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 18 Dec, handback-aware). Upper bounds; elasticity is not measured.
- Channel factors (channel §1, §10): Airbnb **0.765** at lead 1-28 (and 7-night stays), **0.900** at lead 29-57, **0.850** same day; Scott Ellis and Eagle Wharf **0.720** (0.800 same day; offer removal moves them to 0.900). P11 (Booking.com only) **0.763** (last confirmed sale ratio, carried). P04 sells on both channels: booked share only. P05 Valentine's (lead 57+): 1.000 x 0.88 (visible Early booking, carried).
- Booked shares (Smoobu 18 Dec): next 30 P04 0.433, P05 0.667, P11 0.400, P13 0.533, P20 0.733, Scott Ellis 0.733; next 60 P04 0.217, P05 0.550, P11 0.200, P13 0.267, P20 0.483. **Eagle Wharf December: next-7 shares 0.43 / 0.29** (comp-central), because their next-30 shares (0.667 / 0.833) come from the January long stays, not December demand.

**Bounds** (`listings.csv` 18 Dec): P01 £120-650; P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-2,000; P20 £180-1,800; Scott Ellis £170-4,000; **Eagle Wharf £150-850 (row 10 asks to restore 165 first; every open EW night is £196+)**. **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P12 | **a-p12-handback-0412 (critical, day 15): decide today.** (A) Handed back: re-create the block on 2699998 **from 18 Dec** except the booked 28 Dec-5 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; stop the Vrbo copy (12038157); Reyhan's P12 DSOs become moot. (B) Continuing: update `policy.json handbacks.P12`, then row 23. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs Vrbo copy; `policy.json` | channel §5: **56 open nights, £12,286**; Airbnb 18-20 Dec £434.35 (tonight), 20-27 Dec £1,386.17; **Vrbo copy now open 18-27 Dec**; comp-east 15 of 16 stays bookable; pricelabs C2: PriceLabs = Smoobu on 51; Reyhan save 17 Dec 16:36:48Z | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 next 30; open 18-27 Dec £2,643 | Corentin | 2026-12-18 |
| 2 | P04 | **t-p04-doublebook (critical, day 49). Close nights 18-19 Dec and 24 Dec-3 Jan on 1455 now** (at the very least 18-19 Dec and 2-3 Jan, on sale today; a check-in tonight is possible over the stay in progress). Then unlist 1455 (or block every night) and map it to 3562176. | Airbnb host 551951609 > listing 1455876748739910219 > Calendar | comp-east / channel §6: bookable **18-20 Dec £487.05-£488**, **2-5 Jan £599.41, 2-4 Jan £452, 3-5 Jan £420**; P04 booked 16-20 Dec (in progress), 24-27 Dec, 27 Dec-4 Jan | Not quantified (exposure: relocation on the booked stays) | Corentin | 2026-12-18 |
| 3 | P20 P13 P12 P05 P06 P04 EW SEG | **a-airbnb-rules (critical, day 50) + t-ew-longstay-1812 (new).** (a) Read the Airbnb price breakdowns of **EW13 4 Jan-8 Feb and EW19 31 Dec-21 Feb** (which layer gives the extra 15% on a monthly stay), P20 8-16 Jan and P13 15-22 Dec. (b) Read the Smoobu Airbnb Default pricing rules per apartment (3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3064856, 3090701, 3166592). (c) Then remove the hidden 0.9 and the 15% last-minute rule, and make sure no last-minute rule applies to 28+ night stays. Keep visible discounts. Change nothing until read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §1: **EW13 paid 0.6800 of `booked_price` exactly (-£750.24 vs policy 0.80); EW19 0.68 (-£1,183.20, estimate)**; lead 1-28 0.765, 29-57 0.900, 58+ 0.948 (visible); market: EW13 at 0.71x N1 P50 | **Realised £5,887.34 confirmed; £8,486.20 incl. estimates** (strict £5,753.80 / £8,486.20) | Corentin | 2026-12-18 |
| 4 | P06 | **a-p06-reopen-0912 (critical, day 10): confirm the reopening of 18 Dec-3 Jan, or revert.** (A) Confirm: `policy.json intentional_blocks` P06 = from 4 Jan 2027 only. (B) Revert: re-block 24-26 Dec, honour booked stays, remove the P06 DSOs. | `policy.json`; Smoobu > Calendar > 3288517 | occupancy: block still from 4 Jan; 14/17 = 82.4%, £3,605.23; 24-26 Dec £1,207 open; channel §9: Airbnb 24-27 Dec £1,052.35 | Not quantified (a decision). At stake: £1,207 open | Corentin | 2026-12-18 |
| 5 | P12 P11 P20 P04 SEG EW13 EW19 | **a-reyhan-1712 (new): Reyhan's 17 Dec batch (13 entries / 11 saves, 16:36:48-16:41:22Z). Confirm or revert per line (section 2).** Conflicts: **P04 20-23 Dec min 2 (third time, policy min 3)**; **P11 and P20 18 Dec min 2 next to a booked 19 Dec (tonight unsellable)**; **EW13 3 Jan +10% min 1 (Airbnb room £149.76 < £150 floor)**; **EW19 30 Dec +25% min 1**; **P12 17-23 Dec -5% min 2 (handed back)**; P11 17-18 Dec -7% (fifth change vs `darts_override_24oct`); SEG 31 Dec +25% -> +20%. Against your direction: P04 -7%, EW19 17-21 Dec -5%, SEG 18-20 Dec -2%. **Recognise:** P20 3-7 Jan -3% (complete in row 13), P20 18 Dec +5% removal, SEG 18-20 Dec min 2, EW min-1 gap fills. Replacements in rows 6, 8, 10, 12, 13, 17, 19. **Ask: does anyone else use Reyhan's PriceLabs login? (two different IP addresses on one login, fifth day).** | PriceLabs > each listing > DSO; PriceLabs account users | pricelabs H1, H3: 13 entries, all Reyhan; group / account 0; comp-east P04 +10% supported; comp-central SEG NYE P0, EW gap nights hold, EW December fix-listing 0%; comp-west P20 +3.1% more supported; channel §13: P11 / P20 18 Dec unsellable, EW13 £149.76 | Measured on open nights: P12 -£77, P04 -£20, SEG -£26, P20 +£8. Tonight's two unsellable nights: £426 list | Corentin | 2026-12-18 |
| 6 | SEG | **t-seg-bcom-1812 (new, your question): Scott Ellis 18-20 Dec dropped on Booking.com. Not PriceLabs, not Smoobu.** Check in order: (1) Rates & Availability > Calendar > **Room 1770470801**: every rate plan on 18-20 Dec - open/closed, min stay, min stay from arrival, max stay, **min advance reservation**, CTA/CTD (does Standard still hold min 3?); (2) **request-to-book lead time**: test 19-21 Dec vs 29 Dec-2 Jan; Property > Policies **booking cut-off**; (3) repeat with **2 adults**; (4) name the dates that worked; (5) Smoobu **resend availability** for 3588993, then **Partner Support**. **Price: hold;** revert Reyhan's -2% on 19-20 Dec (422 / 380 -> 431 / 388), keep min 2. | Booking.com extranet > Rates & Availability > Room 1770470801; Property > Policies; Smoobu > 3588993 > Booking.com; PriceLabs 3588993 > DSO | occupancy / channel §3: Smoobu 18-20 Dec open, min 2, £388 / £422 / £380; pricelabs H4: pushed 16:39:33Z, min 2, unbookable 0; Airbnb sells £813 / £1,117 / £742.44 (same as your 22:03 check); expected Standard £447 / £486 / £437; comp-central: no cut supported (band P0-P33); market NW8 +4.2 to +8.4 vs STLY | Not quantified (cause unknown). At stake: Standard £933 for 18-20 Dec before promotions; the -2% revert +£17 on 19-20 Dec | Corentin | 2026-12-18 |
| 7 | SEG | **t-scott-ellis-2011 (high, day 27). End the 20% Special offer** on Airbnb 1823298025501355473 (your call): cards 0.72 -> 0.90 of Smoobu. If ended, row 8 shrinks to whatever the cards still lack. Confirm property, channels, capacity, cleaning (row 24), base 450; map. | Airbnb 1823298025501355473 > Pricing > Discounts > Special offer | channel §4: **29 Dec-3 Jan £2,354.40 vs Smoobu £3,270 (-£915.60)**; 29 Dec-2 Jan -£745.36; 30 Dec-3 Jan -£719.88; 31 Dec-3 Jan -£530.88; comp-central NYE P0 / -16% to -19% rated wider | 0.18 x £3,270 x 0.733 = **£431** (upper bound) | Corentin (Reyhan maps) | 2026-12-18 |
| 8 | SEG | **SEG NYE (t-scott-ellis-2011 + a-reyhan-1412/1712).** If the offer stays: **+10% on 29 Dec-2 Jan**: DSO **29-30 Dec +5% -> +15.5% (min 4 kept), 31 Dec +20% -> +32% (min 3 kept), 1-2 Jan -2% -> +7.8% (min 2 kept)** = 699 / 675 / 768 / 520 / 608 -> about **769 / 743 / 845 / 572 / 669** (£3,270 -> £3,598). | PriceLabs 3588993 > DSO | comp-central: 29 Dec-2 Jan card **£520.50/n P0 / -16% wider**; 31 Dec-3 Jan P0 / -19% (n 3); `recommend` +10% (evidence up to +20%); 1 Jan engine 594 -> 520; market list P90 on 31 Dec (list basis, reconciled) | +£327 x 0.720 x 0.733 = **£173** (upper bound; offer-stays case) | Corentin | 2026-12-18 |
| 9 | Portfolio | **t-pl-push-1811 (high, day 31): decide the rule.** Adopt the redefinition **with** "refreshed since 00:00Z". Raise with PriceLabs support: the nightly wave covers only blocked / pinned units; unlogged daytime refreshes (P05 07:16:57Z, P06 07:26:20Z, P13 08:25:31-32Z, P13 Vrbo 09:40:29Z) and P03 Channex 03:12:13Z; do read-only API calls trigger a refresh (SEG test); P02 Vrbo "Unavailable". Until answered: batch DSO edits before 00:00Z. | `policy.json`; PriceLabs support | pricelabs C1: **strict FAIL 6/18 (tenth night; P02 missed by 49 s)**; by age 18/18; push-to-push 17/18; refresh clause 7/18; no live listing pushed overnight for six nights | Not quantified (gates every open night on 11 listings) | Corentin / Reyhan | 2026-12-19 |
| 10 | EW13 EW19 | **a-eaglewharf-0212 (day 17) + a-reyhan-1712 (EW).** **Minimum price 150 -> 165 on both** (costs nothing to 16 Feb). **End the 20% offer on both.** **EW19 17-21 Dec DSO -5% -> 0%** (19-21 Dec 253 / 217 / 213 -> about 266 / 228 / 224); **EW13 20-23 Dec -2% -> 0%, min 2 kept** (£796 -> £812); EW13 28 Dec min 6 -> 2; gap nights (EW13 3 Jan, EW19 30 Dec): hold price, recognise min 1; EW13 24-26 Dec +5%: confirm or revert; OBA Market Driven. January DSOs: moot (booked). | PriceLabs 3593000 / 3593001 > Min price / DSO; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts | comp-central: floor never bound (no booked night under £158; lowest open night £196); December arrivals fix-listing 0%, EW13 20-22 Dec P0 / -31% kept; gap nights P67-P95 wider; channel §9: every card 0.72, **EW13 3 Jan room £149.76**; occupancy: open EW13 £2,256, EW19 £1,009 | offer 0.18 x £2,256 x 0.43 + 0.18 x £1,009 x 0.29 = £227; December DSOs £16 x 0.72 x 0.43 + £35 x 0.72 x 0.29 = £12; **£240** (upper bound) | Corentin | 2026-12-19 |
| 11 | P05 | **t-p05-valentine-2211 (stage 1, 27th day).** **DSO 13-16 Feb -2% -> +10%** (481 / 449 / 446 / 445 = £1,821 -> about **540 / 504 / 501 / 499 = £2,044**). Min 4 kept. Re-price the comps now that 16 Feb is in the file. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central 15 Dec: card £451.50 **P25 / -9% kept (£497, n 4)**; supported card about £553 (estimate); no comp refresh since | +£223 x 1.000 x 0.88 x 0.550 = **£108** (estimate, upper bound) | Corentin | 2026-12-19 |
| 12 | P04 | **a-p04-dec-0912 + a-reyhan-1712 (P04).** (a) **20-23 Dec: DSO -7% -> +2%** (160 / 160 / 160 / 162 -> about **175 / 175 / 175 / 178**; £642 -> £703); **min stay 2 -> 3** (confirm or revert; policy). (b) **DSO 4-7 Jan -6% -> +5%, 8-9 Jan -5% -> +5%, 10-14 Jan -6% -> +5%, 15-16 Jan -5% -> +5%** (4-16 Jan £1,639 -> about **£1,824**; e.g. 4 Jan 126 -> 141, 10 Jan 122 -> 136, 16 Jan 134 -> 148). (c) 17-31 Jan: hold. **Stated override:** positioning gives about +15% in January; I stop at +5% DSO (+10.5% to +11.7%) because Barking January market occupancy is 8.0% and the comp median (n 3-5) lost £65/n on one comp overnight; the OBA step is in row 18. | PriceLabs 3562176 > DSO / min stay | comp-east: 20-24 Dec about +10% (band n 3 +4% to +22%), market P44-P47; **4-16 Jan comp P0-P25, -26% to -30% vs median, band -22% to -30%; every range starts at +15%**; market under P50 12 of 12, under P25 6 of 12; `recommend` +10% / +5% | £61 x 0.433 + £185 x 0.433 = **£107** (upper bound) | Corentin | 2026-12-19 |
| 13 | P20 | **a-p20-dec-0212 + a-reyhan-1712 (P20).** **DSO 3-7 Jan -3% -> 0%** (233 / 244 / 240 / 232 / 230 -> about **240 / 252 / 247 / 239 / 237**; £1,179 -> £1,215; completes Reyhan's own move); **16-27 Jan -5% -> 0%** (£2,616 -> about £2,755; 16 Jan 244 -> 257, 21 Jan 222 -> 234). 26 Dec: hold £539, +100% confirm. 28-30 Jan: hold. | PriceLabs 3547481 > DSO | comp-west: **3-6 Jan P20 / -19.0%, 4.7% under the x0.85 line; 5-7 Jan P43 / -3.0%; +3.1% supported (range 0 to +10%)**; 16-19 Jan P25 on the line, 21-24 Jan P40; **+5.3% supported**; comps held (max ±0.7%) | £36 x 0.765 x 0.733 + £139 x 0.900 x 0.483 = **£81** (upper bound) | Corentin | 2026-12-19 |
| 14 | P05 | **a-reyhan-1412 (P05): DSO 4-7 Jan -5% -> 0%** (422 / 411 / 411 / 412 = £1,656 -> about **444 / 433 / 433 / 434 = £1,744**). 12-31 Jan -5%: recognised. Base 580: hold and record. | PriceLabs 3166592 > DSO | comp-central: 4-7 Jan card £382.00 **P0 / -4% kept**; without it about £398.92 = P33 / 0% (estimate); quality line +9.6% | +£88 x 0.765 x 0.667 = **£45** (upper bound) | Corentin | 2026-12-19 |
| 15 | P11 | **a-discount-cut + a-reyhan-1612 (P11 January).** DSO **3-31 Jan -5% -> 0%** (3-16 Jan £2,134 -> about £2,246; 17-31 Jan £2,570 -> about £2,705; 3 Jan darts final 141 -> 148). Min as set. Gated by row 26 (P11 not handed back). | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: 9 of 10 January stays **P12-P43 kept, -4% to -22%; `recommend` +5%**; market 3 Jan under P25 (-£27); missed compression 3 Jan £9.3 | (£112 x 0.763 x 0.400) + (£135 x 0.763 x 0.200) = **£55** (upper bound) | Corentin | 2026-12-19 |
| 16 | P13 | **a-reyhan-1612 (P13): 3-7 and 10-14 Jan: 3064856 DSO -5% -> -2%, 3090701 DSO -5% -> -3%** (3064856 £1,628 -> about £1,678; 3090701 about £1,659; the twins differ by about £1.90/n again, both inside the supported range). Hold 15-31 Jan. Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | comp-west: both twins **P33** on 3-14 Jan, comps held (max 2.0%); **+3% supported, range 0 to +3%**; pricelabs H3: **identical on 15 open nights**; policy `twin_listings` | +£50 x 0.765 x 0.533 = **£20** (upper bound; one flat) | Corentin | 2026-12-19 |
| 17 | P20 P11 | **a-reyhan-1712 (tonight): 18 Dec min stay 2 -> 1 on P20 and P11** (same-day sale only; prices hold at £245 / £181). Then a standing rule: no min stay above the gap length on a night next to a booked one. | PriceLabs 3547481 / 3064196 > DSO 18 Dec min stay | occupancy: both are 1-night runs before a 19 Dec arrival; channel §9 / §13: P20 18-19 Dec not offered; comp-west / comp-central: price irrelevant, min stay the lever; market: P20 £47.1, P11 £55.9 under the fortnight | If sold tonight: £245 x 0.850 = £208 (P20) and £181 x 0.763 = £138 (P11) (upper bound, one night each) | Corentin | 2026-12-18 |
| 18 | P13 SEG EW13 EW19 P11 P20 P04 P06 P05 P12 | **t-pl-1819dec-0412 (recency + bands).** (a) **Booking Recency Factor off on Scott Ellis (ON, 19 days without an Airbnb booking), 3090701 and 3064856.** (b) Occupancy Based Adjustment Aggressive -> **Market Driven** on 3064856, 3593000, 3593001, 3547481, 3562176, 3064196, 3288517, 3166592. Recency off portfolio-wide. | PriceLabs > each listing > Customizations | pricelabs M7: SEG recency ON (5% after 15 days, up to 15% at 45); OBA -20% carried on P04 January; market: the 30-day OBA edge cut P11 / P04 / 3064856 x0.944 on 16 Jan and will cut 17 Jan (forecast) | Not quantified (removes engine cuts the comps reject) | Corentin / Reyhan | 2026-12-19 |
| 19 | P11 | **a-p13-record + a-reyhan-1712 (P11 darts).** Record `darts_override_24oct` (+5%) as superseded by Reyhan's -7%, or revert to +5%. The darts nights left are tonight (min-stay matter, row 17) and 3 Jan (row 15). 23-25 Dec: hold. | `policy.json`; PriceLabs 3064196 | comp-central: 24-26 Dec P67 / +8% kept, `recommend` hold; market 3 Jan under P25; fifth change vs policy | Not quantified (record) | Corentin | 2026-12-18 |
| 20 | P13 | **t-p13-monthly25-0512 (high).** Airbnb 3064856 **Monthly 25% -> 20%** (policy). | Airbnb 1571600691689064213 > Pricing > Discounts | channel §9: 3-31 Jan Monthly **-£1,205.00 = 25.0% of £4,820; -£241.00 vs 20%**; 3090701 at 20% | **-£241.00 per 28-night stay** (none on the books) | Corentin | 2026-12-18 |
| 21 | P20 | **t-p20-guests-1911 (confirm or revert, day 30).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | channel §9: 26-27 Dec at 6 search guests £602.33 incl. £40 extra guest; comp-west `personCapacity` 6 | Not quantified | Corentin | 2026-12-18 |
| 22 | P01 | **t-p01-1820block (confirm, last chance).** If the 18-20 Dec block was not intended: reopen at today's price, min 3: 203 / 210 / 185 = **£598**. Numbers only otherwise (handback 20 Dec). | Smoobu > Calendar > Bowsprit Point; PriceLabs 3320302 | comp-east: band 18-20 Dec £294 (n 2); market P34; rating 4.8 (5) | £598 x 0.765 = **£457** (upper bound) | Corentin | 2026-12-18 |
| 23 | P12 | **a-p12-hold (only if row 1 = continuing).** comp-east 18 Dec: **20-23 Dec hold** (confirm Reyhan's -5%); 18-19 Dec no call (thin); **23 Dec about -5%; 24-27 Dec about -10%**: remove Reyhan's 15 Dec premiums (24-25 Dec +10% -> 0%, 26-27 Dec +5% -> 0%); **6-16 Jan hold**; **17-21 Jan about -10%**. | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: 20-24 Dec band P25-P30 (n 7-10); 24-28 Dec band P45-P64, supported -18% to -2%; 17-21 Jan comp P67-P100; market P57-P77; `recommend` fix-listing | Not quantified (conditional) | Corentin | 2026-12-18 |
| 24 | SEG | **t-seg-fee-1312 (day 6).** Find the per-stay £165 on the Scott Ellis Airbnb card (£150 cleaning + £15; which fee NOT CHECKED); record it or revert. | Airbnb 1823298025501355473 > Pricing > Fees | channel §13: every card = 0.72 (0.80 same day) x Smoobu + £165; Booking.com cleaning £150 | £15 per stay (guest side) | Corentin | 2026-12-18 |
| 25 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0%. | Airbnb host 660820693 > 1657859794156786222 > Discounts | channel §6: 1657 20-23 Dec / 4-7 Jan 0.765 | **£244.33 realised** (carried) | Corentin | 2026-12-18 |
| 26 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 15. | `policy.json` | 3-31 Jan open (18 of 30 next-30 nights open) | Not quantified (decision) | Corentin | 2026-12-18 |
| 27 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; inside row 3) | Corentin | 2026-12-18 |
| 28 | P12 P04 | **t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the cancelled P12 Booking.com 20-28 Dec reservation (fee or payout); confirm the NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums are enforced on every flat (the same screen as row 6); rate plan and reason for the 17 cancellations. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans > minimum stay | channel §2: **35 / 18 / 17 continuing (cancelled 47.5% of £)**, 33 / 17 / 16 handback-aware; no in-management booking since 8 Dec; WAF 07:04:08Z | Not quantified | Corentin | 2026-12-19 |
| 29 | P06 P11 SEG P20 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 18 / 19 / 20 Dec £447 / £486 / £437, 30 Dec £777, 31 Dec £884**; P20 26 Dec £620; P11 23 Dec £268; P06 24 Dec £429; and the P11 9-14 Dec reservation price. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §7: **0 of 5** (WAF 07:04:08Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-19 |
| 30 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-19 |
| 31 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried; not re-read | **£260.30 at stake (not verified)** | Corentin | 2026-12-19 |
| 32 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-19 |
| 33 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it**; 250 not supported (eighth day). | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: at 250, 3-6 Jan about £163.6 = P22 / -12% with comps steady | Not quantified | Corentin | 2026-12-19 |
| 34 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (now: min 2 on 18 Dec (unbookable gap), 3-7 and 28-30 Jan; min 3 on 16-27 Jan; 26 Dec min 1; Feb min 4). | `policy.json`; PriceLabs 3547481 | comp-west overrides list; pricelabs M3 (10 nights at min 4+) | Not quantified | Corentin | 2026-12-19 |
| 35 | P06 P13 | **t-p06-review-2711 / t-p13-review-2311.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)**, 3090701 4.42 (12). | Airbnb > Reviews | comp-central / comp-west: comp medians 4.67 / 4.75; no rating change today | Not quantified | Corentin | 2026-12-19 |
| 36 | P06 P20 P05 | **t-airbnb-flex15-1611.** Open the P20 27 Dec-3 Jan breakdown; Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 3) | Corentin | 2026-12-19 |
| 37 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? Also: why P05 21-27 Jan cards fell 4-5% with the room unchanged (card factor about 0.90 -> 0.86). | Airbnb P05 > Discounts | comp-central P05; channel: far-out cards 0.880 (carried); 11-16 Feb -£220.80 | £221.88 / £220.80 per stay | Corentin | 2026-12-19 |
| 38 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 3 confirm whether the Smoobu "-10% within 14 days" (policy 21 Oct) is still set. | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | carried; 3-10 Jan card 0.765 (channel §9) | about £87 per 5-night stay (carried) | Corentin | 2026-12-19 |
| 39 | P02 | **t-p02-vrbo.** Vrbo copy (last push 24 Feb 2026, recommended "Unavailable"): keep or remove. | PriceLabs > Vrbo 4438728 > Sync | pricelabs M4 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-19 |
| 40 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-p11-bcom-stack, t-p04-xmas-1711, a-reyhan-0912, a-reyhan-1312, a-reyhan-1512, a-reyhan-2011, t-seg-bcom-1112:** carried questions (see JSON). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried | Not quantified | Corentin | 2026-12-19 |

**Carried medium items** (a-amenities, a-p04-monthly, a-p20-conversion, a-tidy, a-titles, t-comps, t-p05-0609, t-p13-commission, t-unmapped, t-p20-delivery) are in the JSON with today's status.
- **a-tidy gains:** add Scott Ellis, EW13, EW19 to `id_map` and the Smoobu export (the EW long stays were invisible to the pack); Smoobu pagination fault day 22 (922 rows, 920 unique); kpi_pack `rate_leak_next_30` top level null and still omits 3090701; `forward_occ_30` counts blocked nights in the denominator; `user_price` is not the Smoobu rate (P12 19 Dec 264 vs 230).

## Top 5 for today
1. **Scott Ellis 18-20 Dec (your question): the fault is on Booking.com, not PriceLabs or Smoobu** (Smoobu open min 2, PriceLabs pushed min 2, Airbnb sells it). Check the rate-plan restrictions on Room 1770470801 for 18-20 Dec first (old min 3 on Standard? min advance reservation?), then request-to-book lead time / booking cut-off, then 2 adults; then resend availability and Partner Support. Hold the price.
2. **P12 (day 15) is on sale on Airbnb, the now-open Vrbo copy and probably Booking.com (56 nights, £12,286): close it everywhere or update `policy.handbacks.P12` today.** Close 1455 on 18-19 Dec and 24 Dec-3 Jan now (day 49; check-in tonight possible). Confirm or revert the P06 reopening (day 10).
3. **Eagle Wharf filled January-February (87 nights, £10,956.16) at 0.68 of PriceLabs, not 0.80: -£750.24 exact, -£1,183.20 estimate (ledger £5,887.34 / £8,486.20).** Read the two Airbnb breakdowns and the Smoobu last-minute rule on 3593000 / 3593001 and stop it stacking on 28+ night stays. Restore the 165 floor (costs nothing) and end the EW / Scott Ellis 20% offers (SEG NYE about £431; or +10% on SEG 29 Dec-2 Jan).
4. **Reyhan's 17 Dec batch (a-reyhan-1712, two different IP addresses on one login, fifth day):** P04 20-23 Dec min 2 a third time; P11 and P20 18 Dec min 2 next to booked nights (set min 1 tonight); EW13 3 Jan sells under the floor; EW19 30 Dec +25%; P12 cut although handed back; P11 darts -7% (fifth change vs policy). Confirm or revert. Ask who else uses the login.
5. **Undo the discounts the comps reject:** P04 20-23 Dec to +2% and 4-16 Jan to +5% DSO (+15% supported); P20 3-7 and 16-27 Jan to 0%; P11 January to 0%; P13 to -2% / -3% (twins distinct); P05 4-7 Jan to 0%. Refresh day 31 still FAIL 6/18.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - Tiers today (channel §10): **0.765** at lead 1-26 and on 7-night stays; **0.900** to lead 57; 0.948 at 58 (visible Early booking 5.2%); **0.850** same day; **0.720 Scott Ellis and both Eagle Wharf flats** (0.800 same day); **0.680 paid on the EW long stays (new)**; P13 28-night 0.750 / 0.800.
  - Owner net per £100 Smoobu (channel §12): Airbnb model £84.50; observed £76.05 / £71.83 / £64.64 / £60.84 at 0.900 / 0.850 / 0.765 / 0.720; **EW long stays £57.46**; P20 8-16 Jan £61.31; Booking.com Scott Ellis £57.31; Booking.com model £97.75; Direct model £90.00.
  - Target: **Airbnb 1.00x before visible discounts, and monthly stays at exactly 0.80, by 2026-12-21** (rows 3, 27, 38).
- **Mid-term (28+ nights) pipeline - new evidence.** In one day Airbnb sold 87 EW nights in N1's two softest months (2-31 Jan 26.6%, Feb 15.2% at -7.6 vs STLY). The same demand exists for the other flats with January holes: **P04 4-16 Jan (13 open n, market 8.0%), P11 3-31 Jan (open), P13 3-31 Jan (open), P20 16-27 Jan**. Play: once row 3 removes the extra 15% layer on 28+ night stays, keep the policy monthly 20% visible on those flats and do not add PriceLabs cuts on top. KPI: monthly stays paid at 0.80 x PriceLabs (today 0.68). Target: one 28+ night stay on P04 or P11 by 2027-01-15. 91+ nights: NOT CHECKED (no listing set up for it).
- **PriceLabs-side discounts (your direction).** Live today: -7% P04 20-23 Dec, P11 17-18 Dec; -6% P04 4-7 / 10-14 Jan; -5% P04 8-9 / 15-31 Jan, P20 16-27 Jan, **P11 3-31 Jan**, P05 4-7 / 12-31 Jan, **P13 3-31 Jan**, P12 17-23 Dec, **EW19 17-21 Dec**; -3% P20 3-7 Jan; -2% SEG 18-20 Dec, 1-2 Jan, 4 Jan-12 Feb (-4%), EW13 20-23 Dec; SEG 31 Dec premium cut to +20%; EW floors 150; OBA Aggressive on 8 listings; recency ON (SEG confirmed). Target: only your recorded overrides, Market Driven bands and recency off by 2026-12-19 (rows 5, 8, 10, 12-18).
- **Booking.com.** Since 24 Oct **35 bookings / 18 confirmed / 17 cancelled (continuing; 47.5% of £)**, 33 / 17 / 16 handback-aware, unchanged. **No Booking.com booking on an in-management flat since 8 Dec.** Today's Scott Ellis case shows a room can drop off the property page while the calendar looks open: the same rate-plan check (row 6) should be run on P11 (Booking.com only, next 7 57%) and P20. Target: cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (row 28).
- **Distribution.** Nights offered that are not ours or not sellable: P12 18-27 Dec and 6 Jan onward on three channels (row 1); 1455 sells booked P04 nights incl. tonight (row 2); P06 24-26 Dec if not confirmed (row 4); P04 20-22 Dec 2-night stay against the min-3 policy (row 12); Scott Ellis 18-20 Dec not sellable on Booking.com (row 6); **P11 and P20 tonight unsellable at min 2 (row 17)**. Target 0 by 2026-12-19.
- **Airbnb monitoring (made 4-17 Dec vs 20 Nov-3 Dec, mapped; channel §8):** **6 / 44 n / £190.41 per n vs 7 / 21 / £181.80** - count -14%, nights +110%, £ per night +4.7%. **SEG 0 vs 2 (no Airbnb booking for 19 days); EW 5 vs 2 bookings, 105 vs 11 nights, £131.07 vs £161.28 per n (-18.7%).** Unsynced 1455 NOT CHECKED.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).** KPI: card vs like-for-like median. Today **SEG NYE P0 / -16% to -19% rated wider; SEG 18-21 Dec P0-P33 of the band; EW December P0-P50 kept; EW monthly sold P0 / -31% kept**. Target **-10% or better by 2026-12-21** (rows 7, 8, 10); then 3 reviews each by 2027-01-31: the EW13 17-20 Dec stay checks out on 20 Dec, and the EW long-stay guests can leave reviews in January / February - ask after checkout.
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.815 (26.5) |
  | P13 3090701 / 3064856 | 4.42 (12) / 4.21 (14) | 4.75 (16) |
  | P06 | 4.36 (14) | 4.67 (35) |
  | P04 synced 1657 | 4.33 (12) | 4.83 (30) (unsynced 1455: 4.69 (26)) |
  | P05 | 4.74 (42) | 4.50 (17) |
  | P01 | 4.8 (5) | 4.82 (32.5) |
  | P20 | **5.0 (5, was 4)** | 4.805 (18.5) |
  | Scott Ellis | 0 reviews | 4.88 (35) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.82 (35.5) |
  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - The -0.15 cap binds on P12, synced P04 and 3064856; 3090701 at -0.14; P06 at -0.124; P05 at +0.096 is the only flat where the rating supports a premium, which is why its base 580 holds. P20's fifth review moves it toward a measurable premium (tool +0.078; held at x0.85 until more reviews).
  - Fixes: read and answer the recent reviews (row 35); map 1455 to keep its 26 reviews (row 2); review requests after the December stays (P13 15-22 Dec, P04 16-20 Dec, EW13 17-20 Dec, P06 17-24 Dec, P05 15-21 Dec). Target: P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.** P12 `recommend` fix-listing (comp P10, behind market). EW December gap is 0 reviews, not price (fix-listing 0%). P13: no lift / view amenity listed (a-amenities); 3064856 not returned on 28-31 Jan although open (why NOT CHECKED). P04 one listing, not two (row 2); P20 parking first photo and capacity (row 21); no "Free cancellation" pill on ours (comps 30-75%).
- **Gap fill and length of stay.**
  - **0 mapped orphan nights between bookings in the next 60.** **Tonight P11 and P20 are unsellable at min 2 (row 17)**. EW13 3 Jan and EW19 30 Dec are now min-1 gap fills (recognised). Single bookable nights: P05 21 / 29 Dec (gap-blockers), P20 26 Dec £539. Exact-only: P06 24-26 Dec.
  - Min stay below policy: **P04 20-23 Dec min 2** (row 12). Min 4+ on open nights (pricelabs M3): P14 26, P04 16 (1-16 Feb), SEG 12, P20 10, P05 7, P13 6 each, EW13 3 (28 Dec min 6), P12 1. SEG's own profile (weekday 3 / weekend 4) is above the 2-3 policy (SEG not in policy: your call).
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). Target 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £57.46 on the EW Airbnb long stays and £57.31 on the Scott Ellis Booking.com sale. The EW long-stay guests (87 nights) are the obvious first repeat-direct audience.
- **Event compression** (market §4-§5): **4 n / £29.7** (17 Dec 4 / £27.4); **nights with play 2 / £16.1** (14.4). The +£2.3 is P11 engine drift plus a £1 lower fortnight.
  - In the headline: P11 23 Dec £6.8 (darts R2), 24 Dec £9.8, 25 Dec £3.8, 3 Jan £9.3 (darts final; under P25).
  - Not counted: **tonight P11 £55.9 (unsellable at min 2) and P20 £47.1 (unsellable; CW -9.3 vs STLY)**; Arsenal v Man Utd (Sun 20 Dec 16:30): EW13 £12.7, EW19 £22.2; Horse Show / Amr Diab / darts R2: P04 20-23 Dec £30.0; **Cisco Live 8-12 Feb: P20 £34.7 (3 n), P04 £20.0 (4 n)** (CW shows no compression yet); England v France 14 Feb: P13 £12.9. Sum with the headline £265.2 over 20 nights, £103.0 of it tonight.
  - **Next (verified 18 Dec):** darts R2 to 23 Dec, R3-R4 27-30 Dec, QF 1 Jan, SF 2 Jan, final 3 Jan; Arsenal v Man Utd 20 Dec, v Ipswich 2 Jan, v Brentford **Tue 5 Jan (moved from 6 Jan)**; Disney On Ice 24 Dec-3 Jan; NYE (Ticketmaster only); EAG 12-14 Jan; MegaCon 23-24 Jan; **Cisco Live 8-12 Feb**; Eng v France 14 Feb; half term 15-19 Feb; Eng v Italy 20 Feb; ExCeL 24-28 Feb; **EPS 3-4 Mar and PA Show 3-5 Mar (two shows: conflict resolved)**; **C2C at the O2 12-14 Mar and Eng v Scotland 13 Mar: CW 14.8% vs 6.4%, compression, priced**. Kasabian 18 vs 19 Dec: UNVERIFIED.
  - **The market was flat overnight** (cells 0.0 to +1.8 points; P50s -£2 to +£3): every price move is Reyhan or the engine. Mile End weakest (Christmas-NYE -17.9 vs STLY); Shepherd's Bush (+3.6) and Barking (+3.5) lead Christmas-NYE; St John's Wood and Camden lead January-March.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (18 Nov-17 Dec, 14 units) | **39.3%** (165 n; 17 Dec 39.5%, 166 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£213.58** (17 Dec £210.68) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£83.91** (17 Dec £83.27) | £129 | 2026-12-31 |
| Revenue, last 30 | **£35,240.62** (165 n; window roll: 17 Nov out 5 n / £699.51, 17 Dec in 4 n / £966.89; exact) | - | - |
| Last 365 | **2,315 n / £434,190.31** / 48.8%, ADR £187.56, RevPAR £91.50 (17 Dec 2,314 / £433,554.94) | - | - |
| Booked next 30 (Smoobu, occupancy.md) | **49.2%** (97/197, £26,270.09) handback-aware, 17 Dec 50.5%; continuing **46.7% (106/227, £28,123.16)**; window roll only | each unit at least market + 10 pts | 2026-12-21 |
| Booked next 60 (Smoobu) | **31.0%** (117/377, £30,905.29); continuing **28.8% (126/437, £32,758.36)** | at least market + 10 pts | 2026-12-21 |
| 7-day pickup, net | **+15 n / +£1,912.90 in both views, unchanged** (gross 3 / 23 n / £3,411.23; cancelled 1 / 8 n / £1,498.33); unmapped +90 n / +£11,434.24 | at least 10 bookings a week, net positive | 2026-12-21 |
| P20 forward | **73.3% (22/30)** vs market 32% | 60%+ (met) at ADR not below P25 | 2026-12-21 |
| P13 forward | **53.3% (16/30)** vs market 35%; January P33 | January 3-14 at least market + 10 pts | 2026-12-28 |
| P06 (reopened) | **14/17 = 82.4%** vs market 41%; open £1,207 | decision recorded | 2026-12-18 |
| P11 forward | **40.0% (12/30), Soft**; tonight unsellable | at least market (38%) + 10 pts | 2026-12-21 |
| P04 forward | **43.3% (13/30), Soft** vs market 23% | 60%+ | 2026-12-21 |
| P05 forward | **66.7% (20/30)** vs 43% | 65%+ (met; hold) | 2026-12-21 |
| Lapsed unsold | 17 Dec 3 unit-nights (£1,037 list); tonight 3 open (£991 list), 2 of them unsellable as configured | 0 avoidable | 2026-12-19 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -57.7% (30 d)** | decision recorded | 2026-12-18 |
| 18 Oct raised flats, net since rise | **+82 n / +£19,791.98 continuing (unchanged); +72 / +£17,749.88 handback-aware**; like-for-like +38 / +£9,794.21 (handback-aware), +48 / +£11,836.31 (continuing); P05 +27 / +£8,580.95; P06 +40 / +£9,301.44; P11 -3 / -£1,527.55; P12 +21 / +£3,681.84 continuing; unraised +70 / +£12,699.57 | positive without P05 | 2026-12-21 |
| Booking.com since 24 Oct | **35 / 18 / 17 continuing; 33 / 17 / 16 handback-aware** (unchanged); no in-management booking since 8 Dec; SEG 18-20 Dec dropped on the property page | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com markup applied | **NOT CHECKED (WAF); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-19 |
| Airbnb hidden layers | **£5,887.34 confirmed / £8,486.20 incl. estimates** (strict £5,753.80 / £8,486.20), day 50; +£750.24 / +£1,183.20 from the EW long stays | 1.00x before visible discounts; monthly at 0.80 | 2026-12-21 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-19 |
| PriceLabs-side discounts | Reyhan deepened on 17 Dec: P04 -7%, P11 -7%, EW19 -5%, SEG -2%, P12 -5%; loosened P20 3-7 Jan to -3%; OBA Aggressive on 8; recency ON | your recorded overrides only; Market Driven; recency off | 2026-12-19 |
| PriceLabs refresh | **t-pl-push-1811 day 31: strict 6/18 FAIL (tenth night; P02 missed by 49 s)**; by age 18/18; push-to-push 17/18; refresh clause 7/18 | rule decided; 3 clean mornings | 2026-12-19 |
| PriceLabs = Smoobu (mapped open nights) | **0 gaps on 14 listings** (17 Dec: 11 P12 nights, +£155); 3090701 / SEG / EW unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 15 open nights** (policy breach; 10 yesterday) | always different (policy) | 2026-12-19 |
| Unsellable nights (next 60) | **0 mapped orphan nights between bookings; P11 and P20 tonight unsellable at min 2**; EW13 28 Dec min 6 | 0 outside policy | 2026-12-18 |
| Barking two-listing risk | **1455 sells booked 18-20 Dec (tonight) and 2-4 / 3-5 / 2-5 Jan** + all January | 0 | 2026-12-18 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19); 87 EW nights invisible to the pack | 0 | 2026-12-21 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P0 / -16% to -19%; EW December P0-P50 kept; EW monthly sold P0 / -31% kept** | -10% or better | 2026-12-21 |
| Missed compression | **4 n / £29.7** (17 Dec 4 / £27.4); nights with play **2 / £16.1** | under 5 nights | 2026-12-21 |
| Forecast hits (market) | 16 Jan 5 of 6 (15 Jan 0 of 7); 1 Jan SEG 0 of 1 | - | - |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-21; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74; comp medians 4.50-4.83; P20 5.0 (5); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **New container:** snapshots, comp / market / channel-check history and scratch files before 18 Dec are gone. Night-level min-stay changes on mapped units and the content of the P04 24-27 Dec modification are NOT CHECKED. Source: none (comparisons use the committed 17 Dec report).
2. **Scott Ellis 18-20 Dec on Booking.com:** cause NOT CHECKED (WAF 07:04:08Z; not bypassed). Rate-plan restrictions, request-to-book lead time, booking cut-off and guest count unverified; the dates that worked for you are not recorded. Source: Booking.com extranet > Room 1770470801 (row 6).
3. **EW long stays:** Airbnb's breakdown of the 0.68 (which layer adds the extra 15%), and the Smoobu Airbnb rules on 3593000 / 3593001: NOT CHECKED. EW19's last 4 nights (17-20 Feb) are outside the PriceLabs file, so -£1,183.20 is an estimate. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb (row 3).
4. **Unmapped units in the pack:** Scott Ellis, EW13 and EW19 are not in `id_map.json` or `reservations.csv`; the pack missed 87 booked nights. Source: add them to `id_map` and the Smoobu export (a-tidy; row 10 setup #9).
5. **P20 8-16 Jan and P13 15-22 Dec:** Airbnb breakdowns and the current Smoobu Airbnb rules (the API exposes no channel pricing rules): NOT CHECKED (rows 3, 27, 38).
6. **Refresh:** why the nightly wave skips live listings; what triggers the unlogged P05 / P06 / P13 / P13 Vrbo refreshes and P03 Channex pushes; whether read-only calls trigger refreshes (SEG test tomorrow). Source: PriceLabs support (row 9).
7. **Login:** who was behind each of the two IP addresses on Reyhan's login: NOT CHECKED. Source: you / PriceLabs account users (row 5).
8. **P12:** owner agreement on the handback date; whether the public Vrbo page and Booking.com show 18-27 Dec open; whether Booking.com kept a fee on the 17 Dec cancellation: NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (rows 1, 28).
9. **Engine:** no `reason` pull today except SEG. Unexplained: P20 16 Jan +£23, P20 18 Dec 311 -> 245 beyond the 5%, P13 15-18 Jan -3.5% / -5.2%, P05 21-27 Jan card factor 0.90 -> 0.86. The 30-day OBA band table is not read (inference held). DSO lists were not re-read for P05, P11, P13 beyond 3064856, P06. Customization changes are not in `get_user_logs`.
10. **Smoobu clock:** UTC (EW `created-at` matches PriceLabs) vs CET (yesterday's inference): NOT RESOLVED.
11. **Booking.com live and markup:** NOT CHECKED (WAF). **Vrbo** (proxy 403), Agoda (not tried) and Direct (no URL) NOT CHECKED; Vrbo +8% and Direct -10% unconfirmed. P11 positions use the list basis and the carried 0.763 ratio (estimate).
12. **1455:** own calendar and reservations NOT VERIFIED (row 2); why same-day cards rose (£451 -> £488) and 13-16 Jan fell £24: NOT VERIFIED.
13. **Comps:** SEG kept n 0 on every December / NYE stay (rated wider n 0-3); P20 26 Dec like-for-like n 0 (14th day) and 18 Dec n 0; P13 18-20 Dec n 0; EW gap nights n 1-3; P13 comp 1016465248942791796 not returned for two days (replacement candidate); P04 985683261536682900 returned no price today; P01 1684834789445533643 not returned 8 days but gained a review. EW adults=4 searches not run. "Not returned = booked" is inference. P05 Valentine's not re-priced (16 Feb now in the file).
14. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace UNKNOWN except P12 (continuing), P11 and P13 (STLY incomplete) and P02.
15. **Events:** domain-restricted search summaries only (WebFetch to pdc.tv refused). Kasabian 18 vs 19 Dec UNVERIFIED; Chinese New Year parade UNVERIFIED and not used. Files end 16 Feb (180-night floor / ceiling shares NOT CHECKED). P15-P19 need the second-account keys (t-unmapped).

```json
{
 "scoreboard": {
  "note": "18 Dec 2026. Last 30 nights = 18 Nov-17 Dec, 14 Smoobu units (kpi_pack portfolio_last30, exact: 166 - 5 + 4 = 165; £34,973.24 - £699.51 + £966.89 = £35,240.62). Last 365 from kpi_pack portfolio_last365 (2,314 - 2 + 3 = 2,315). Forward and pickup from occupancy.md (live Smoobu 06:57Z), handback-aware per policy, continuing-P12 view alongside; kpi_pack forward_occ_30 covers 19 Dec-16 Jan, excludes tonight and counts blocked nights, so occupancy.md is used. No new mapped stay; two unmapped Eagle Wharf Airbnb long stays (87 n, £10,956.16) booked 17 Dec are not counted (Scott Ellis and Eagle Wharf are unmapped). New container: day-over-day from the committed 17 Dec report. Hidden-layer ledger from channel.md (Booking.com live NOT CHECKED, WAF). Refresh from pricelabs C1. Missed compression from market §5. RGI unknown: no comp occupancy.",
  "items": [
   {
    "label": "Occupancy last 30",
    "value": "39.3% (17 Dec 39.5%)"
   },
   {
    "label": "ADR last 30",
    "value": "£213.58 (17 Dec £210.68)"
   },
   {
    "label": "RevPAR last 30",
    "value": "£83.91 (17 Dec £83.27)"
   },
   {
    "label": "Revenue last 30",
    "value": "£35,240.62, 165 n (17 Nov out 5 n / £699.51; 17 Dec in 4 n / £966.89; exact)"
   },
   {
    "label": "Last 365",
    "value": "2,315 n / £434,190.31 / 48.8% / ADR £187.56 / RevPAR £91.50"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "49.2% (97/197, £26,270.09; 17 Dec 50.5%); continuing 46.7% (106/227, £28,123.16)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "31.0% (117/377, £30,905.29); continuing 28.8% (126/437, £32,758.36)"
   },
   {
    "label": "7-day pickup, net",
    "value": "+15 n / +£1,912.90 both views, unchanged; unmapped +90 n / +£11,434.24"
   },
   {
    "label": "18 Oct raised group, net",
    "value": "+82 n / +£19,791.98 continuing; +72 / +£17,749.88 handback-aware; unchanged"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "35 / 18 / 17 continuing; 33 / 17 / 16 handback-aware; unchanged"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£5,887.34 confirmed / £8,486.20 incl. estimates (day 50)"
   },
   {
    "label": "PriceLabs refresh",
    "value": "day 31: strict FAIL 6/18 (tenth night); PriceLabs = Smoobu 14/14"
   },
   {
    "label": "Missed compression",
    "value": "4 n / £29.7 (17 Dec 4 / £27.4)"
   },
   {
    "label": "Unsellable tonight",
    "value": "P11 £181 and P20 £245 (min 2 before an arrival)"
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
    "value": "63 open (60 carried + 3 new: a-reyhan-1712, t-seg-bcom-1812, t-ew-longstay-1812); 0 done"
   }
  ]
 },
 "actions": [
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04",
   "priority": "critical",
   "title": "Day 50, not fixed. NEW realised leak: EW13 Airbnb 4 Jan-8 Feb (35 n, £4,251.36) paid 0.6800 of PriceLabs booked_price exactly vs 0.80 policy monthly (-£750.24); EW19 31 Dec-21 Feb (52 n, £6,704.80) 0.68 (-£1,183.20, estimate); 0.68 = 0.80 x 0.85, extra 15% most likely the Smoobu last-minute rule (estimate). Ledger £5,887.34 confirmed / £8,486.20 incl. estimates (strict £5,753.80 / £8,486.20); cut-off lead 57 yes / 58 no. Read the EW13 / EW19 / P20 8-16 Jan / P13 15-22 Dec breakdowns and the Smoobu Airbnb rules; then remove the hidden 0.9 and the 15% last-minute rule (and keep it off 28+ night stays) on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3064856, 3090701, 3166592; keep visible discounts; change nothing until read",
   "gbp": 5887.34
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 10, unconfirmed: Smoobu block still from 4 Jan 2027; confirm the reopening of 18 Dec-3 Jan (policy intentional_blocks P06) or revert; next 30 14/17 = 82.4% (£3,605.23); 24-26 Dec £1,207 open (min 3/2/2), Airbnb 24-27 Dec £1,052.35 (room 0.765); comp-central P33 / -18% wider (numbers only)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 15, decide today: P12 still fully on sale after the handback: Smoobu 56 open nights 18 Dec-20 Feb, £12,286; Airbnb 15 of 16 stays bookable incl. tonight 18-20 Dec £434.35 room and 20-27 Dec £1,386.17; Vrbo copy now open 18-27 Dec (pushed 17 Dec 16:41:53Z); Booking.com NOT CHECKED; PriceLabs = Smoobu on all 51 PriceLabs nights (17 Dec push); Reyhan edited it again 17 Dec 16:36:48Z (17-23 Dec -5% min 2, -£77); close everywhere from 18 Dec except 28 Dec-5 Jan, or update policy.handbacks.P12",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 49, not fixed: 1455 still sells booked P04 nights incl. tonight: 18-20 Dec £487.05-£488 (check-in tonight possible over the 16-20 Dec stay in progress), 2-5 Jan £599.41, 2-4 Jan £452, 3-5 Jan £420 (over the booked 27 Dec-4 Jan stay); every January stay open; close nights 18-19 Dec and 24 Dec-3 Jan now (at least 18-19 Dec and 2-3 Jan), then unlist/block and map to 3562176",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 18 Dec: check only: open the Airbnb guest breakdowns of P05 12-21 Jan (-£589.17 beyond the card), 6-11 Feb, 1 Feb night, P20 31 Jan-7 Feb (-£172.14) and 8-16 Jan (0.854, -£195.51), P06 27 Dec-4 Jan (-£368.36) and EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517; change nothing; £1,637.68 realised beyond the cards (partly estimates)",
   "gbp": 1637.68
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "NEW: EW13 Airbnb 4 Jan-8 Feb (35 n, £4,251.36, £121.47/n) and EW19 31 Dec-21 Feb (52 n, £6,704.80, £128.94/n) booked 17 Dec at 0.68 of PriceLabs vs 0.80 policy monthly: -£750.24 exact, -£1,183.20 estimate (in the a-airbnb-rules ledger); paid ADR below the £150 floor although no nightly price was under £158 (the floor applies before stay discounts); fill N1's softest months (Feb -7.6 vs STLY); 0.71x N1 P50. Do not touch the booked stays; open both Airbnb breakdowns and the Smoobu Airbnb rules on 3593000 / 3593001 and stop the extra 15% layer stacking on 28+ night stays",
   "gbp": 1933.44
  },
  {
   "id": "t-seg-bcom-1812",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "NEW (Corentin's issue): Scott Ellis 18-20 Dec dropped on the Booking.com property page; Smoobu open min 2 (£388 / £422 / £380), PriceLabs pushed min 2 (16:39:33Z, unbookable 0), Airbnb sells it (£813 / £1,117 / £742.44): fault is Booking.com-side, cause NOT CHECKED (WAF). Check in order: rate-plan restrictions on Room 1770470801 for 18-20 Dec (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD, does Standard still hold min 3), request-to-book lead time (19-21 Dec vs 29 Dec-2 Jan) and booking cut-off, 2 adults, name the dates that worked; then Smoobu resend availability and Partner Support. Price hold (no cut supported); revert Reyhan's -2% on 19-20 Dec, keep min 2. Expected Standard £447 / £486 / £437",
   "gbp": null
  },
  {
   "id": "a-reyhan-1712",
   "status": "open",
   "prop": "P12 P11 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "NEW: Reyhan's 17 Dec batch, 16:36:48-16:41:22Z, 13 log entries / 11 saves (+2 Vrbo copies), two different IP addresses on one login (fifth day). Confirm or revert: P04 20-23 Dec -7% min 2 (third time; policy min 3; +10% supported); P11 and P20 18 Dec min 2 next to a booked 19 Dec (tonight unsellable: set min 1); EW13 3 Jan +10% min 1 (Airbnb room £149.76 < £150 floor); EW19 30 Dec +25% min 1 (saved twice; hold price, recognise min 1); P12 17-23 Dec -5% min 2 (handed back; -£77); P11 17-18 Dec -7% (fifth change vs darts_override_24oct); SEG 31 Dec +25% -> +20% (+10% supported); EW19 17-21 Dec -5% and SEG 18-20 Dec -2% (no cut supported: to 0%). Recognise: P20 3-7 Jan -3% (complete to 0%), P20 18 Dec +5% removal, SEG 18-20 Dec min 2, EW min-1 gap fills. Ask who else uses the login",
   "gbp": null
  },
  {
   "id": "a-agoda-0112",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Unchanged 18 Dec: advice carried: before Agoda goes live with the 33% new-listing discount set a Smoobu Agoda markup of about +72% or at least +50%; agoda.com NOT CHECKED; not quantified",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Unchanged 18 Dec: since 24 Oct 35 / 18 / 17 continuing (cancelled 47.5% of £), 33 / 17 / 16 handback-aware; no Booking.com booking since 15 Dec (cancelled) and none on an in-management flat since 8 Dec; send rate plans and reasons for the cancellations; P12 cancellation fee NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 18 Dec (P11 January): Reyhan's -5% on 3-31 Jan still live; comp-central 9 of 10 January stays P12-P43 kept, -4% to -22%, recommend +5%; market 3 Jan under P25: DSO 3-31 Jan -5% -> 0% (3-16 Jan £2,134 -> about £2,246; 17-31 Jan £2,570 -> about £2,705); gated by t-p11-block2029-2311; Booking.com discounts kept; (£112 x 0.763 x 0.400) + (£135 x 0.763 x 0.200) = £55 upper bound",
   "gbp": 55
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 17: both flats sold January-February as Airbnb long stays on 17 Dec (EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb); January DSOs moot. Floor 150 -> 165 (never bound: no booked night under £158; restoring costs £0 to 16 Feb); end the 20% offer (EW13 3 Jan room £149.76 < floor); EW19 17-21 Dec -5% -> 0% (£683 -> about £718), EW13 20-23 Dec -2% -> 0% min 2 kept (£796 -> £812); EW13 28 Dec min 6 -> 2; gap nights hold price, min 1 recognised; EW13 24-26 Dec +5% confirm or revert; OBA Market Driven; map as P21 / P22; EW19 stale push closed (pushed 17 Dec 16:41:43Z); £240 upper bound",
   "gbp": 240
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 18 Dec: Reyhan 20-23 Dec -5% -> -7% min 2 (17 Dec 16:38:16Z; 160/160/160/162 = £642); comp-east about +10% (band n 3 +4% to +22%), market P44-P47: DSO -7% -> +2% (£642 -> about £703), min 2 -> 3 confirm or revert (policy); January now +15% supported (comp P0-P25, -26% to -30%; market under P50 12/12): DSO 4-7 / 10-14 Jan -6% -> +5%, 8-9 / 15-16 Jan -5% -> +5% (4-16 Jan £1,639 -> about £1,824); stated override: stop at +5% DSO (Barking January market 8.0%; fragile comp median); £61 x 0.433 + £185 x 0.433 = £107 upper bound",
   "gbp": 107
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 18 Dec: no change proposed (your direction); only ask: extranet breakdown of 4-8 Dec, 25-27 Nov and 9-14 Dec (still £502.80 for 5 n)",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (comp-east 18 Dec): 20-23 Dec hold (Reyhan's -5% not needed, not clearly wrong: confirm); 18-19 Dec too thin; 23 Dec about -5%; 24-27 Dec about -10% = remove the 15 Dec +10% / +5% premiums; 6-16 Jan hold; 17-21 Jan about -10%; market P57-P77; recommend fix-listing; not quantified",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Eighth day (comp-west): keep base 270 on both twins and record it; 250 not supported (3-6 Jan would be about £163.6, P22 / -12%, comps steady)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Updated 18 Dec: P11 darts: Reyhan -5% -> -7% (17 Dec 16:37:10Z) = fifth change from policy darts_override_24oct +5%; 17 Dec lapsed; 18 Dec unsellable (1-night gap, min 2): record the +5% as superseded or revert; 23-25 Dec hold (24-26 Dec P67 / +8% kept); carried: P20 base 350 -> 330 vs policy; P13 base 250 (Reyhan 24 Oct) not in policy",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 18 Dec: Reyhan moved 3-7 Jan to -3% min 2 (17 Dec 16:38:02Z; follows the evidence, recognised); comp-west 3-6 Jan P20 / -19.0%, 4.7% under the x0.85 line: DSO 3-7 Jan -3% -> 0% (£1,179 -> about £1,215), 16-27 Jan -5% -> 0% (£2,616 -> about £2,755); 18 Dec +5% removed but min 2 next to booked 19 Dec (unsellable: min 1, a-reyhan-1712); 26 Dec +100% confirm, hold £539; £36 x 0.765 x 0.733 + £139 x 0.900 x 0.483 = £81 upper bound",
   "gbp": 81
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Updated 18 Dec: still live: P05 21 / 29 Dec +300% min 1 (now £2,056 / £2,628), P20 26 Dec +100% min 1 (£539); P12 24-25 Dec +10% live (with the handback)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Unchanged 18 Dec: remaining: P05 base 580 recognise and record",
   "gbp": null
  },
  {
   "id": "a-reyhan-1412",
   "status": "open",
   "prop": "P04 P05 P11 P12 P13 P20 P06 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 18 Dec, still live: P04 4-7 / 10-14 Jan -6% (a-p04-dec-0912); P05 4-7 Jan -5% (P0 / -4% kept: revert to 0%, £1,656 -> about £1,744, +£88 x 0.765 x 0.667 = £45) and 12-31 Jan -5% (recognised); SEG 29-30 Dec +5% min 4 (NYE still P0: +10% supported); EW13 January DSOs moot (booked)",
   "gbp": 45
  },
  {
   "id": "a-reyhan-1512",
   "status": "open",
   "prop": "P20 P13 P11 P04 EW19 P06 P12",
   "priority": "high",
   "title": "Unchanged 18 Dec: still live from 15 Dec: P20 28-30 Jan removal (recognised), P12 24-27 Dec premiums (with the handback), P06 24 Dec +5%, 25-26 Dec +10% min 2 (with a-p06-reopen-0912); P04 20-23 Dec min 2 now re-saved in a-reyhan-1712",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 18 Dec: still live and still not supported: P11 3-31 Jan -5% (P12-P43; to 0%), P13 3-7 / 10-14 Jan -5% (P33; twins identical on 15 nights: 3064856 -2%, 3090701 -3%), SEG 1-2 Jan -2%, EW floors 150; moved into a-reyhan-1712: P04 20-23 Dec, P11 darts, P12 17-23 Dec, EW19 December; moot: EW19 3-31 Jan -4% (booked)",
   "gbp": 20
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Unchanged 18 Dec: confirm or revert SEG 4 Jan-12 Feb -4%, P12 21-25 Dec (handback); February -2% on P04 / P05 / P20; P14 565/565, P20 min 180, P05 21 / 29 Dec +300% min 1 (£2,056 / £2,628; gap-blockers, P100); EW13 January moot (booked)",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 18 Dec: identified extra 15% £318.33 (P20 27 Dec-3 Jan); open the reservation breakdowns; Flexible-test comparison overdue; inside a-airbnb-rules",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (WAF 07:04:08Z); screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 18 / 19 / 20 Dec £447 / £486 / £437, 30 Dec £777, 31 Dec £884; P20 26 Dec £620; P11 23 Dec £268; P06 24 Dec £429; and the P11 9-14 Dec reservation price; about £136.02 room (estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Updated 18 Dec: not verified (WAF); confirm NR 3, Weekly 7, Monthly 28, NR Weekly 7 minimums are enforced on every flat; same screen as the Scott Ellis 18-20 Dec rate-plan check (t-seg-bcom-1812)",
   "gbp": null
  },
  {
   "id": "t-p01-1820block",
   "status": "open",
   "prop": "P01",
   "priority": "high",
   "title": "18-20 Dec still blocked (203 / 210 / 185 = £598); last chance (handback after 20 Dec); comp-east band 18-20 Dec £294 (n 2), market P34; confirm intent or reopen at today's price min 3; £598 x 0.765 = £457 upper bound",
   "gbp": 457
  },
  {
   "id": "t-p04-xmas-1711",
   "status": "open",
   "prop": "P04 P13",
   "priority": "high",
   "title": "Updated 18 Dec: 16-20 Dec in progress; 24-27 Dec sold; 20-23 Dec open £642 at -7% min 2 (Reyhan 17 Dec; +2% DSO and min 3 proposed in a-p04-dec-0912); valid only if 1455 holds no booking on 18-20 Dec (t-p04-doublebook)",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "27th day: stage 1 carried: DSO 13-16 Feb -2% -> +10% (481 / 449 / 446 / 445 = £1,821 -> about £2,044; 16 Feb now in the file); no comp refresh since 15 Dec (P25 / -9% kept, supported card about £553, estimate); re-price comps now; £223 x 1.000 x 0.88 x 0.550 = £108 (estimate, upper bound)",
   "gbp": 108
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 18 Dec: confirm Camden is not handed back and record it; gates the January DSO removal (a-discount-cut)",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 18 Dec: payout on cancelled 9-14 Dec and Standard terms NOT CHECKED; your call on stricter terms inside 14 days; no Booking.com discount touched",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 18 Dec: Booking.com 9-14 Dec stay: base £502.80 for 5 n; open the reservation for the 12-13 Dec price and any modification charge (extranet, WAF); about £345-£521 at stake (estimate, carried)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 18 Dec: Airbnb 28 Nov-1 Dec reduced after check-out (room £517.90 -> £210.07); possible clawback £260.30 (NOT VERIFIED); check Airbnb Earnings > Transaction history",
   "gbp": 260.3
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Still live 18 Dec: Airbnb 3064856 Monthly 25%: 3-31 Jan -£1,205.00 = 25.0% of £4,820, -£241.00 vs policy 20% per 28-night stay (none on the books); 3090701 at 20%; set Monthly 20% on 1571600691689064213",
   "gbp": 241.0
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 18 Dec: delivery date (or cancelled) not given; update policy listing_facts.P20.block_20_21_nov",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 30: Airbnb capacity 6 (26-27 Dec at 6 search guests £602.33 incl. £40 extra guest; personCapacity 6) vs policy max 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 18 Dec: policy min stay ended 30 Nov; Reyhan kept 18 Dec min 2 with 19 Dec booked (unsellable tonight; min 1 in a-reyhan-1712) and set 3-7 Jan min 2 (17 Dec); min 3 on 16-27 Jan; 26 Dec min 1; Feb min 4 (10 nights); Corentin to state the rule and record it",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 18 Dec: Booking Recency ON on Scott Ellis (pricelabs M7: 5% after 15 booking-free days; no SEG Airbnb booking for 19 days) and on both P13 twins (17 Dec read); OBA Aggressive; the about-30-day OBA edge cut P11 / P04 / 3064856 x0.944 on 16 Jan and is forecast to cut 17 Jan; Market Driven on 3064856, 3593000, 3593001, 3547481, 3562176, 3064196, 3288517, 3166592; recency off portfolio-wide; not quantified",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 31: strict rule FAIL tenth night, 6/18 (all blocked or pinned; P02 missed by 49 s); by age 18/18 (P05 / P06 cross 24 h at 07:16Z / 07:26Z); push-to-push 17/18; refresh clause 7/18; PriceLabs = Smoobu 14/14 (P12 gap cleared, EW19 stale push closed); unlogged refreshes P05 07:16:57Z, P06 07:26:20Z, P13 08:25Z, P13 Vrbo 09:40Z, P03 Channex 03:12Z; read-call refresh test on SEG; decide the rule, raise with PriceLabs support",
   "gbp": null
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Offer day 27: 29 Dec-3 Jan £2,354.40 vs Smoobu £3,270 (-£915.60); 29 Dec-2 Jan -£745.36; 30 Dec-3 Jan -£719.88; 31 Dec-3 Jan -£530.88; NYE cards fell 0.5-3.6% more, still P0 / -16% to -19% rated wider; 1 Jan 594 -> 520 (engine); Reyhan 31 Dec +25% -> +20%: end the 20% offer (0.18 x £3,270 x 0.733 = £431) or +10% on 29 Dec-2 Jan (DSO 29-30 Dec +5% -> +15.5%, 31 Dec +20% -> +32%, 1-2 Jan -2% -> +7.8%; £3,270 -> about £3,598; £173); no SEG Airbnb booking for 19 days; confirm property, channels, capacity, cleaning, base 450; map",
   "gbp": 431
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 18 Dec, NOT CHECKED (WAF): Scott Ellis Booking.com 3-24 Jan, 21 n, £189.46/n all-in, P0 / -37% kept (survivor bias); which promotions stacked, intended on long stays? No Booking.com discount proposed for change",
   "gbp": null
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 18 Dec: free Airbnb fixes (lift P13/P04/P12; view/balcony; P20 parking in first photo); no Free cancellation pill on ours; 3064856 not returned on 28-31 Jan although open (why NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 18 Dec: deadline passed (20 Nov); no decision recorded: £1,000 hold / waiver / ID check; record in policy",
   "gbp": null
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 18 Dec: P04 £120 (fee element now on the 24-27 Dec record), P06 £80, P20 +£40 at 6 search guests, P05 £20/night above 6, Eagle Wharf £15 per extra guest; confirm and record",
   "gbp": null
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 18 Dec: Booking.com Monthly-plan 28-night minimum not enforced on the 14-18 Nov stay; checked under t-bcom-minstay-1811 (NOT CHECKED, WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 18 Dec: visible 12% early booking not in policy: yours, or 0%?; far-out cards 0.880; new: P05 21-27 Jan cards fell 4-5% with room unchanged (card factor about 0.90 -> 0.86; cause NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Updated 18 Dec: 5.0 from 5 reviews (was 4; comp median 4.805 / 18.5); target 8 reviews by 31 Jan; parking first photo; capacity 6 (t-p20-guests-1911)",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 18 Dec: add Scott Ellis, EW13, EW19 (and a ref for 3090701) to id_map and the Smoobu export: the pack missed 87 EW nights booked 17 Dec; Smoobu pagination fault day 22 (922 rows, 920 unique); rate_leak_next_30 top level null and omits 3090701; forward_occ_30 counts blocked nights in the denominator; user_price is not the Smoobu rate (P12 19 Dec 264 vs 230)",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 18 Dec: titles for Barking and Camden; P05 Airbnb title change date NOT CHECKED; Eagle Wharf 13 / 19 own titles",
   "gbp": null
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Unchanged 18 Dec: P12 20-28 Dec cancelled (fee kept NOT CHECKED); carried: P11 9-14 Dec, P06 17-24 Dec, P12 7-15 Dec, 28 Dec-6 Jan, P11 4-8 Dec, P13 22-27 Dec, P11 25-27 Nov",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Unchanged 18 Dec: EW long stays commission £682.21 / £1,062.50 (15.5%); P20 Airbnb 8-16 Jan 15.5% of room + cleaning; carried P11 9-14 Dec 18.0%; accept or challenge",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "18 Dec: comp ids unchanged in every batch; new container: no stored comp history before today; P13 1016465248942791796 not returned 2 days (replacement candidate); P04 985683261536682900 no price today (day 1); P01 1684834789445533643 not returned 8 days but gained a review (kept); SEG kept n 0 on every December / NYE stay; P20 26 Dec like-for-like n 0 (14th day); PriceLabs Competitor Listings not enabled, so RGI cannot be measured",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 18 Dec: Notting Hill Vrbo copy (last push 24 Feb 2026) recommended 'Unavailable', cause UNKNOWN; keep or remove (P02 blocked on purpose)",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 18 Dec: Barking 1657 Weekly 18% -> 15% (£244.33 realised, carried); Last-minute 15% on 1657: keep and record or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 18 Dec: St John's Wood 6-9 Nov paid 0.639x PL: send the price breakdown (same request as t-p05-0611feb-0412)",
   "gbp": null
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 18 Dec: long stay 10% from 5 nights live (11-16 Feb card -£220.80); keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 18 Dec: P06 4.36 (14) vs kept median 4.67 (35); q -0.124; review text NOT READ; answer it; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 18 Dec: Shepherd's Bush 12-16 Oct commission 26.3%: re-test on the room + cleaning basis",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 18 Dec: long stay 10% on 5+ nights live on both twins (3-10 Jan card 0.765): keep and record, or 0%; with a-airbnb-rules confirm whether the Smoobu '-10% within 14 days' rule (on record 21 Oct) is still set",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 18 Dec: 3064856 4.21 (14) (q -0.15 cap); 3090701 4.42 (12) (q -0.14); comp median 4.75; review text NOT READ; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 6: every Scott Ellis Airbnb card = 0.72 (0.80 same day) x Smoobu + £165 per stay; £150 cleaning + £15, which fee NOT CHECKED; Booking.com cleaning £150; record it or revert",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Unchanged 18 Dec: connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "No new mapped stay; forward change is window roll only",
   "evidence": "last 30 166 - 5 + 4 = 165 (39.3%, £35,240.62, exact); next 30 handback-aware 100 - 4 + 1 = 97/197 = 49.2% (£26,270.09); continuing 106/227 = 46.7%; pickup +15 n / +£1,912.90 both views, unchanged"
  },
  {
   "agent": "occupancy",
   "severity": "critical",
   "ref": "EW13 EW19",
   "title": "Two unmapped Airbnb long stays booked 17 Dec, invisible to the pack",
   "evidence": "EW13 4 Jan-8 Feb 35 n £4,251.36; EW19 31 Dec-21 Feb 52 n £6,704.80; EW13 next 30 26.7% -> 66.7%, EW19 26.7% -> 83.3%; unmapped pickup +90 n / +£11,434.24"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "P11 P20",
   "title": "Tonight unsellable: 1-night runs before an arrival at min 2",
   "evidence": "P11 18 Dec £181 and P20 18 Dec £245, min 2, 19 Dec booked on both; 17 Dec lapsed 3 unit-nights £1,037 list"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "EW13 EW19",
   "title": "EW long stays paid 0.68 of PriceLabs, not 0.80",
   "evidence": "EW13 0.6800 of booked_price £6,252 exactly (-£750.24); EW19 0.68 (-£1,183.20, estimate); 0.68 = 0.80 x 0.85; ledger £5,887.34 / £8,486.20 (strict £5,753.80 / £8,486.20)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG",
   "title": "Scott Ellis 18-20 Dec: Airbnb fine, Booking.com drops the room",
   "evidence": "Smoobu open min 2 £388 / £422 / £380; Airbnb £813 / £1,117 / £742.44 at search guests 2/4/6 (same as Corentin's 22:03 check); expected Standard £447 / £486 / £437; Booking.com NOT CHECKED (WAF 07:04:08Z)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG",
   "title": "Scott Ellis 20% Special offer day 27 on NYE",
   "evidence": "29 Dec-3 Jan £2,354.40 vs Smoobu £3,270 (-£915.60); 31 Dec-3 Jan -£530.88; no SEG Airbnb booking for 19 days; +£15 per stay day 6"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 on sale post-handback on Airbnb and the Vrbo copy",
   "evidence": "56 open nights £12,286 (Smoobu 18 Dec-20 Feb); Airbnb 18-20 Dec £434.35, 20-27 Dec £1,386.17; Vrbo copy open 18-27 Dec (pushed 16:41:53Z); Booking.com NOT CHECKED"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 sells booked P04 nights incl. tonight (day 49)",
   "evidence": "18-20 Dec £487.05 over the 16-20 Dec stay in progress; 2-5 Jan £599.41 over the 27 Dec-4 Jan stay"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "3064856 Monthly 25% vs policy 20%; twins identical",
   "evidence": "3-31 Jan Monthly -£1,205.00 = 25.0% of £4,820, -£241.00; 3-6 Jan £529.43 on both twins"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "Portfolio",
   "title": "Refresh day 31: strict rule FAIL 6/18 (tenth night)",
   "evidence": "passes all blocked or pinned; P02 missed by 49 s; P05 / P06 cross 24 h at 07:16:57Z / 07:26:20Z; unlogged P05 / P06 / P13 / P13 Vrbo / P03 refresh-pushes; PriceLabs = Smoobu 14/14"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P12 P11 P20 P04 SEG EW13 EW19",
   "title": "Reyhan's 17 Dec batch: 13 entries, 11 saves, two different IP addresses on one login",
   "evidence": "16:36:48-16:41:22Z; P12 17-23 Dec -5% (-£77); P04 20-23 Dec -7% min 2 (-£20); P11 17-18 Dec -7%; SEG 18-20 Dec -2% min 2, 31 Dec +20%; EW13 3 Jan +10% min 1; EW19 17-21 Dec -5%, 30 Dec +25% min 1; P20 18 Dec min 2, 3-7 Jan -3%"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P04 P13",
   "title": "Standing-policy conflicts still live",
   "evidence": "P04 20-23 Dec min 2 (third save) vs min_stay_rule 3; P13 twins identical on 15 open nights (10 yesterday) vs twin_listings"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "SEG",
   "title": "Scott Ellis Booking Recency ON; listing min-stay profile above policy",
   "evidence": "get_customizations: recency 5% after 15 booking-free days up to 15% at 45; weekday 3 / weekend 4 within 90 days; DSO 18-20 Dec min 2 pushed 16:39:33Z, unbookable 0"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P04",
   "title": "P04 January under P50 on 12 of 12",
   "evidence": "4-15 Jan £1,505 vs P50 £1,846 (-£341); under P25 on 6 of 12; Barking January 8.0% (-0.8 vs STLY); engine OBA, not market"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P11",
   "title": "Missed compression 4 n / £29.7; tonight P11 £55.9 and P20 £47.1 outside the headline",
   "evidence": "P11 23 / 24 / 25 Dec £6.8 / £9.8 / £3.8, 3 Jan £9.3; nights with play 2 / £16.1; market flat overnight (cells 0.0 to +1.8 points)"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Forecasts 16 Jan hit 5 of 6; SEG 1 Jan missed",
   "evidence": "P11 172, P04 134, P13 169 / 169, P12 211 hit; P20 +£23 missed; SEG 1 Jan forecast about 585, actual 520"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 January now +15% supported; 20-24 Dec about +10%",
   "evidence": "4-16 Jan comp P0-P25, -26% to -30% vs median (n 3-5), band -22% to -30% (n 13-16), every range starts at +15%; 22-24 Dec band n 3 +4% to +22%, market P44-P47"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 bookable on Airbnb on 15 of 16 stays, day 15",
   "evidence": "18-20 Dec £560 card, whole gap 18-28 Dec £2,397; market P57-P77; recommend fix-listing; continuing: 20-23 Dec hold, 24-27 Dec about -10%, 17-21 Jan about -10%"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG NYE still P0 vs rated wider; +10% supported; no cut on 18-21 Dec",
   "evidence": "29 Dec-2 Jan £520.50/n P0 / -16%; 31 Dec-3 Jan £510.33 P0 / -19% (n 3); recommend +10%; 18-20 Dec P33 / -32% of the 3-bed band (n 6)"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "EW floor never bound; restoring 165 costs nothing",
   "evidence": "no booked night priced under £158; £24 / £25 under the old £165; lowest open night £196 to 16 Feb; EW13 monthly ADR P0 / -31% kept, P34 / -20% wider"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11 P05",
   "title": "P11 January and P05 4-7 Jan discounts not supported",
   "evidence": "P11 9 of 10 January stays P12-P43 kept, recommend +5%; P05 4-7 Jan card £382 P0 / -4% kept, without the -5% about £398.92 P33"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "P20 January under the line; Reyhan's -3% is half the supported move",
   "evidence": "3-6 Jan P20 / -19.0%, -4.7% under x0.85; +3.1% more supported; 16-27 Jan +5.3% supported; comps held (max ±0.7%); rating 5.0 (5)"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "P13 January P33; +3% supported; base 270 holds",
   "evidence": "3-6 Jan £176.67 P33 / -5.0%; 10-13 Jan P33 / -1.7%; comps held (max 2.0%); at 250 3-6 Jan P22 / -12%"
  }
 ],
 "top5": [
  "Scott Ellis 18-20 Dec (Corentin's question): the fault is on Booking.com, not PriceLabs or Smoobu (Smoobu open min 2, PriceLabs pushed min 2 at 16:39:33Z, Airbnb sells £813 / £1,117 / £742.44). Check the rate-plan restrictions on Room 1770470801 for 18-20 Dec first (old min 3 on Standard? min advance reservation?), then request-to-book lead time / booking cut-off, then 2 adults; then resend availability and Partner Support. Hold the price (t-seg-bcom-1812).",
  "P12 (day 15) on sale on Airbnb, the now-open Vrbo copy and probably Booking.com (56 nights, £12,286): close it everywhere or update policy.handbacks.P12 today. Close 1455 on 18-19 Dec and 24 Dec-3 Jan now (day 49; check-in tonight possible). Confirm or revert the P06 reopening (day 10).",
  "Eagle Wharf filled January-February (87 nights, £10,956.16) at 0.68 of PriceLabs, not 0.80: -£750.24 exact, -£1,183.20 estimate (ledger £5,887.34 / £8,486.20). Read the two Airbnb breakdowns and the Smoobu last-minute rule on 3593000 / 3593001; stop it stacking on 28+ night stays. Restore the 165 floor (costs nothing); end the EW / Scott Ellis 20% offers (SEG NYE about £431) or +10% on SEG 29 Dec-2 Jan.",
  "Reyhan's 17 Dec batch (a-reyhan-1712, two different IP addresses on one login, fifth day): P04 20-23 Dec min 2 a third time; P11 and P20 18 Dec min 2 next to booked nights (set min 1 tonight); EW13 3 Jan sells under the floor; EW19 30 Dec +25%; P12 cut although handed back; P11 darts -7% (fifth change vs policy). Confirm or revert; ask who else uses the login.",
  "Undo the discounts the comps reject: P04 20-23 Dec DSO to +2% and 4-16 Jan to +5% (+15% supported); P20 3-7 and 16-27 Jan to 0%; P11 January to 0%; P13 to -2% / -3% (twins distinct); P05 4-7 Jan to 0%. Refresh day 31 still FAIL 6/18."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Blocked to 20 Dec; 18-20 Dec 203 / 210 / 185 (£598); rating 4.8 (5); 17 Nov night left the last 30; numbers only"
  },
  {
   "ref": "P02",
   "change": "Intentional block; prices within ±2.3%; pushed 00:11:46Z (missed 24 h push-to-push by 49 s); Vrbo copy still 'Unavailable'"
  },
  {
   "ref": "P03",
   "change": "Intentional block; 31 Dec 452 -> 487; fifth unlogged Channex push 03:12:13Z"
  },
  {
   "ref": "P04",
   "change": "Reyhan 20-23 Dec -5% -> -7% min 2 (third save; +10% supported; min 2 vs policy); 24-27 Dec record modified (fee element, room unchanged); January £1,505, +15% now supported; 1455 day 49 sells 18-20 Dec and 2-5 Jan; next 30 43.3%"
  },
  {
   "ref": "P05",
   "change": "No booking change, no edit; unlogged 07:16:57Z refresh; 21 Dec 2,056, 29 Dec 2,628; 21-27 Jan cards -4% to -5% (room unchanged); 16 Feb entered the file; next 30 66.7%"
  },
  {
   "ref": "P06",
   "change": "17 Dec booked night left; 24-26 Dec £1,207 open (Airbnb £1,052.35); unlogged 07:26:20Z refresh; next 30 82.4% (14/17); block still from 4 Jan (day 10)"
  },
  {
   "ref": "P07",
   "change": "Intentional block; numbers only; market P58-P84"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 05:34:27Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; rating 5.0 (5)"
  },
  {
   "ref": "P10",
   "change": "Handed back"
  },
  {
   "ref": "P11",
   "change": "Reyhan darts 17-18 Dec -5% -> -7% (fifth change vs policy +5%); 17 Dec lapsed; 18 Dec unsellable (1-night gap, min 2); 23-25 Dec 233 / 230 / 236 (engine); January P12-P43 unchanged; next 30 40.0%"
  },
  {
   "ref": "P12",
   "change": "Day 15; Reyhan 17-23 Dec -5% min 2 (21-23 Dec was +5% min 3; -£77); PriceLabs = Smoobu again; Vrbo copy now open 18-27 Dec; Airbnb sells 15 of 16 stays incl. tonight; continuing next 30 30.0% unchanged"
  },
  {
   "ref": "P13",
   "change": "No booking change; no edit; unlogged 08:25Z refresh; twins identical on 15 open nights (10 yesterday); 15-18 Jan -3.5% / -5.2% (engine); Monthly 25% gap -£241.00; next 30 53.3%"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 nights £565; 0 / 0 / 0% booked; P100; numbers only"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); reference comps 17-19 Jan £174.25 (n 6)"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference medians £163.50-£240"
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
   "change": "Reyhan 18 Dec +5% removed, min 2 kept (tonight unsellable); 3-7 Jan -3% (+£8; 3-6 Jan P10 -> P20); 16 Jan 221 -> 244 (engine); rating 5.0 (5, was 4); capacity 6 day 30; next 30 73.3%"
  },
  {
   "ref": "Scott Ellis",
   "change": "Reyhan 18-20 Dec -2% min 2 (sold on Airbnb; dropped on Booking.com, cause NOT CHECKED) and 31 Dec +25% -> +20%; 17 Dec blocked on the day; 1 Jan 594 -> 520 (engine); NYE cards still P0; offer day 27; no Airbnb booking 19 days; next 30 73.3%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "Airbnb 4 Jan-8 Feb 35 n £4,251.36 at 0.68; Reyhan 3 Jan +10% min 1 (Airbnb room £149.76 < floor); next 30 26.7% -> 66.7%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "Airbnb 31 Dec-21 Feb 52 n £6,704.80 at 0.68; pushed 16:41:43Z (stale push closed); Reyhan 17-21 Dec -5% min 2, 30 Dec +25% min 1; next 30 26.7% -> 83.3%"
  }
 ],
 "base_review": [
  {
   "ref": "P01",
   "base": "253 / 253",
   "recommendation": "Hold; off the agenda",
   "reason": "blocked to the 20 Dec handback"
  },
  {
   "ref": "P04",
   "base": "200 (your 220) / 201",
   "recommendation": "Confirm 200 and record, or revert to 220. Levers: DSOs and OBA",
   "reason": "43.3% vs 23%; January at or below market P25; recommend +10% / +5%; +14.3% vs 2-BR P50 £175"
  },
  {
   "ref": "P05",
   "base": "580 / Unavailable",
   "recommendation": "Hold 580 and record it; no further rise; ask PriceLabs why the recommendation is unavailable",
   "reason": "66.7% vs 43%; q +0.096; 4-12 Jan P0-P67 under the +9.6% line; +1.2% vs 4-BR P50 £573"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only)",
   "reason": "reopening unconfirmed; q -0.124; -16.0% vs P50 £425"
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
   "reason": "40.0% vs 38%; January P12-P43, recommend +5%; -3.7% vs P50 £297"
  },
  {
   "ref": "P12",
   "base": "299 / 288",
   "recommendation": "Hold; handback decision first",
   "reason": "+45.9% vs 2-BR P50 £205; continuing 30.0% vs 36%; recommend fix-listing"
  },
  {
   "ref": "P13",
   "base": "270 / 250 (both)",
   "recommendation": "Keep 270 and record it (eighth day); 250 not supported",
   "reason": "53.3% vs 35%; January P33; at 250 3-6 Jan P22 / -12%; +25.0% vs P50 £216"
  },
  {
   "ref": "P14",
   "base": "565 / 523",
   "recommendation": "Numbers only",
   "reason": "0% vs 34%; 60 of 60 at £565; P100"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 331",
   "recommendation": "Conflict: confirm 350 or record 330; January lever is the DSOs",
   "reason": "73.3% vs 32%; January P20-P43; +31.0% vs P50 £252"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+18.1% vs 3-BR P50 £381; next 30 73.3%; NYE card P0 (0.72 layer)"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs 1-BR P50 £173; next 30 66.7%; 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs P50 £173; next 30 83.3%"
  }
 ]
}
```
