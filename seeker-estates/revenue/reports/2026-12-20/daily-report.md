# Seeker Estates - Daily revenue report, 2026-12-20 (Sunday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-20/kpi_pack.json` and `kpi_summary.md` (headline last 30: 161 n / £34,944.40 / 38.3% / ADR £217.05 / RevPAR £83.20; **9 check lines failing, 11 yesterday**: paid-vs-price on P04, P06, P13, P20 and "not in PriceLabs" on P15-P19).
- All seven sections in `reports/2026-12-20/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-19/daily-report.md` (yesterday), the dashboard action list (20 Dec, before this step: **65 open**), the full id list (**190 ids**), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18, 19 and 20 Dec are available** (nothing older). Day-over-day figures are true file diffs: `reservations.csv` 19 -> 20 Dec differs only by one P02 record cancelled in 2025 that aged out of the 365-day window (725 -> 724 rows; occupancy); `prices.csv` 19 vs 20 Dec compared on the 21 Dec-17 Feb overlap (pricelabs, market, comp sections).
- The kpi_pack was built before the agents wrote today's `market.csv` (9 rows, market), `comps.csv` (comp-west 1,613 + comp-central 2,096 + comp-east 1,464 rows) and `channel_checks.csv` (37 Airbnb rows, channel); `missing` lists all three as empty, so ARI, RGI and price percentiles are null in the pack. **The kpi_pack `forward_occ_30` starts 21 Dec, leaves out tonight and counts blocked nights; the forward rows here use occupancy.md (Smoobu 20 Dec-18 Jan / -17 Feb, live GET 06:57Z).**
- **`prices.csv` today starts 21 Dec.** Tonight (20 Dec) comes from the Smoobu live pull (occupancy, channel), `get_listing_prices` (SEG, pricelabs / comp-central) or `final_price` (market, comp-east), marked as such.
- Sizing uses `data/snapshots/2026-12-20/prices.csv` (21 Dec-18 Feb) and the sections. **PriceLabs = Smoobu on every open night of the 14 listings with a Smoobu column** (pricelabs M1; kpi_pack `sync_issues` empty). Not checkable for 3090701, Scott Ellis, EW13 and EW19 (no Smoobu column). One exception to read in conflict 9: P06 24-26 Dec.
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4 / 6" and "adults=" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- P02/P03/P07 blocks are intentional: numbers only. **P06 is listed under `intentional_blocks` with no date; its Smoobu block still starts 4 Jan 2027, so 20 Dec-3 Jan counts as inventory and the reopening stays with you as "confirm or revert" (day 12).** P14 gets numbers only (special setup).
- P13 is one flat (3064856 + 3090701). **The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). They now differ on 3-4 Jan (engine) and are still identical on 15 open nights, 5-19 Jan** (pricelabs M5).
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).** 20-21 Dec is now min 3 (Reyhan, 19 Dec: follows policy, recognised). **22-23 Dec is still min 2** (Reyhan, 17 Dec): "confirm or revert". No min 1 is proposed on any P04 night.
- **`darts_override_24oct`: leave the P11 darts +5%.** Reyhan's 19 Dec save puts P11 23-25 Dec at exactly +5%, so it is recognised, not re-raised.
- Not raised again: the Booking.com +15% markup and derived plans (only whether +15% is live); Visibility Booster; 15% weekly / 20% monthly stay discounts (only gaps beyond them: the EW long stays pay 0.68, not 0.80; P13 3064856 Monthly 25%); Booking.com promotion stacking (size only); P20 max 4 guests (the capacity-6 display stays confirm or revert).
- **Handbacks: P08, P09, P10 out; P01's last managed night is tonight (blocked). P12 after 13 Dec per policy, shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion. **Reyhan's edits that conflict with a standing decision or with the evidence go to you as "confirm or revert"; the ones that follow the evidence are recognised as such** (section 2).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:** new price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night. Live price = Smoobu = PriceLabs `price` (`prices.csv` 20 Dec). Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`) as run by the comp sections. Any override is stated with its reason.

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18, 19 and 20 Dec are in the container; nothing older. `reservations.csv` lost one 2025 cancelled P02 record (age-out; no KPI effect). Smoobu availability is unchanged on every night 20 Dec-17 Feb; min stay changed only on P04 20-21 Dec (2 -> 3), P12 20-22 Dec (2 -> 3) and the 17 Feb edge (occupancy).
2. **No booking anywhere since 19 Dec.** No booking was created, cancelled or repriced on any unit, mapped or unmapped (occupancy: Smoobu 922-id union identical to 19 Dec; PriceLabs `get_pms_reservations` 0 rows; channel `modifiedFrom` 19 Dec returns two records with guest-detail changes only: P20 19-26 Dec at 19 Dec 18:37:50 (Smoobu) and Scott Ellis 21-26 Dec at 21:11:43 (Smoobu)). **No mapped booking since 15 Dec; no Airbnb booking anywhere since 17 Dec; no Booking.com booking since 15 Dec.**
3. **The 19 Dec ~21:06-21:09Z push wave is explained: Reyhan's manual batch, not a scheduled sync.** Every listing pushed 19-29 s after its own save (pricelabs push table). Five sections read the same log (`get_user_logs`, 14 entries). They split the 14 differently (pricelabs 10 saves + 4 Vrbo copies; channel 9 + 5; market "7 saves + copies"; comp-east 8 on its listings; comp-central 4 on its listings). **pricelabs' 10 + 4 is used: it lists every save with its timestamp and listing** (P12 x3 with 3 Vrbo copies, P11 with 1 copy, P20, P04 x2, SEG, EW13, EW19).
4. **t-p20-cxltext-1912 is explained (channel §1):** "Cancellation Host Fee / Cancellation Payout" is Smoobu's standard Airbnb label on **141 of 141** Airbnb records (115 "modification of booking", 2 "reservation", 24 "cancellation"); the "fee" is the 15.5% commission (£302.84 / £1,953.78 = 0.1550) and the record type is "modification of booking", like the 115 live stays. comp-west: P20 is absent from both NYE searches (consistent with booked; not independent proof). **Proposed: close as done (explained).**
5. **Process:** every PriceLabs call went out read-only. **comp-central reports one slip: two read-only `get_listing_prices` calls (SEG 20-21 Dec and EW13 3 Jan) in one message**, against the one-call-per-message rule; no effect on data. All other calls went one per message (pricelabs: user logs at three levels plus four reads; market 10; comp-west 7; comp-east 6; comp-central 3 incl. the slip; occupancy 1; channel 1). No write, sync, refresh or nudge tool was used. **Booking.com live: AWS WAF challenge at 07:01:01Z (channel); not retried, not bypassed.** Vrbo refused by the proxy (403); Agoda not tried; Direct has no URL.
6. **IP count:** pricelabs, channel, market, comp-east and comp-central all report **two different IP addresses on one login** for the 19 Dec batch; the saves alternate between the two within 4 minutes. No address is printed. **Seventh day running.**
7. **Read-triggers-refresh test: not supported again** (pricelabs): P12, P11 and SEG (read about 06:57-06:59Z on 19 Dec) refreshed only at Reyhan's saves 14 h later.
8. **`market.csv`:** absent at the start; pricelabs used the 19 Dec file for its base table (M3); market wrote `data/snapshots/2026-12-20/market.csv` (9 rows) later. **Base review uses today's file** (bedroom P50s moved -£4 (Camden 297 -> 293) to +£1).
9. **Duplicate comp rows by source:** comp-east and comp-central both priced Scott Ellis and Eagle Wharf today (comp-east reused comp-central's kept ids so the trends line up). Their SEG / EW readings agree on every call. **comp-central is primary for SEG / EW in this report**; comp-east rows (`comp-east` / `east-*` tags in `comps.csv`) are a cross-check and must not be double-counted in any median.

## 1. Overnight: NO booking on any unit; Reyhan's 19 Dec batch explains the push wave

**Mapped and unmapped units: 0 created, 0 cancelled, 0 repriced** (occupancy, channel). The 7-day pickup fell to **+8 n / +£1,139.84** (P20 only) because the P13 booking made 13 Dec left the window.

| Change | Detail | View |
|---|---|---|
| Reyhan, 19 Dec 21:05:31-21:09:18Z | 10 saves + 4 Vrbo copies on P12, P11, P20, P04, SEG, EW13, EW19; 8 of 10 deepen PriceLabs discounts (section 2) | edits |
| PriceLabs engine, no log | **SEG 4 Jan-16 Feb -£282** (NYE +£106), **EW13 -£167 (3 Jan 208 -> 151)**, P04 February -£58, P11 -£57 (3 Jan +£26), P12 -£38; P13 3-4 Jan +£30 / +£62 (OBA +10%); P05 Jan-Feb +£4 (**yesterday's slide stopped**) | section 5 |
| P20 27 Dec-3 Jan Airbnb record | the cancellation text is Smoobu's standard Airbnb label (141 of 141 records) | closed (explained) |
| 1455 (unsynced P04 copy) | still sells **2-5 Jan £599.41** over the booked 2-3 Jan; closed 20 Dec-1 Jan (26th day) | row 2 |

- **19 Dec lapsed unsold: 1 mapped unit-night, P14 £565** (handback-aware; continuing adds P12 £261). **Unmapped: Scott Ellis 19 Dec (£403) and EW19 19 Dec (£252) lapsed.** **Scott Ellis 19-21 Dec did not sell on any channel** (occupancy, channel §2, pricelabs H4).
- **Tonight (20 Dec) open: P04 £153 (min 3, 20-23 Dec run, £623) and P14 £565 (min 4).** Continuing adds P12 £228 (min 3). **Unmapped: Scott Ellis £283 min 2 (one night before the 21 Dec Airbnb arrival: unsellable), EW13 £185 min 2 (Arsenal tonight), EW19 £213 / £208 (20-21 Dec, an exact 2-night run before the 22 Dec arrival).** P01's last managed night is blocked.
- **No orphan night between two mapped bookings in the next 60** (occupancy). Single bookable nights: P05 21 / 29 Dec (gap-blockers £2,070 / £2,390), P20 26 Dec £514. Exact-only: P06 24-26 Dec, P11 23-25 Dec. **Unsellable arrivals (min stay longer than the run; pricelabs M4): SEG 20 Dec, EW19 21 Dec, P04 23 Dec, P11 25 Dec, P06 26 Dec, P20 7 Jan, SEG 2 Jan, P05 5 Feb, EW13 28 Dec (min 6)** (new row 17).

## 2. Reyhan's 19 Dec batch: 14 log entries, 10 saves (new id a-reyhan-1912)

**Source:** pricelabs (What changed, H1, push table); channel §3; market §2; comp-east "What changed"; comp-central "Overnight"; comp-west P20. `get_user_logs` listing: **14 entries, all Reyhan, 19 Dec 21:05:31-21:09:18Z: 10 saves plus 4 Vrbo copies.** Group and account logs: 0. No base, min or max change on any listing. No entry between 19 Dec 07:00Z and 21:05Z, or after 21:09:18Z. **The saves came from two different IP addresses on one login (seventh day).**

**Login question (for you; no names or addresses needed): two different IP addresses on one login, the seventh day running. Does anyone else use Reyhan's PriceLabs login?** NOT CHECKED.

| Save (19 Dec, Z) | Listing | Saved (was) | Effect on open nights | Evidence | Verdict |
|---|---|---|---|---|---|
| 21:05:31 | **P12** (+Vrbo) | **20-22 Dec -10% min 3** (-8% min 2, 18 Dec) | 21 / 22 Dec 236 / 230 -> 233 / 228; min 3 removes the 2-night stays 20-22 and 22-24 Dec from Airbnb | policy `handbacks.P12`; comp-east (continuing): 21-24 Dec band n 11 supports -6% to +10%, "no cut supported" | **Fourth post-handback override. Confirm or revert with the handback (row 1); if continuing, back to -5% min 2 (row 22)** |
| 21:06:00 / 21:06:05 | **P12** (+Vrbo) | **10-14 Jan and 17-21 Jan -3% min 2** (0%) | **-£41 and -£42** (10-14 Jan 198/194/198/203/202 -> 190/186/190/194/194) | comp-east: 10-13 Jan comp n 6 supports -3% to +15% (hold to +5%); 17-21 Jan cards fall 12-15% at the 28-day edge anyway (no room cut needed) | **Handback: confirm or revert (row 1)** |
| 21:06:30 | **P11** (+Vrbo) | **23-25 Dec +5% min 2** (-4%) | 226 / 224 / 229 -> **240 / 240 / 249 (+£50)** | policy `darts_override_24oct` (+5%); market: still under mixed P50 by £32 / £35 on 24 / 25 Dec, closes the £57.6 headline; comp-central: P100 / +28% kept (n 2) | **Recognise (matches the standing darts +5%). Supersedes a-reyhan-1812's "revert to -1%"** (reconciliation below) |
| 21:07:18 | **P20** | **3-7 Jan -5% min 2** (-3%) | 232/242/237/230/230 -> 227/234/229/223/222 (**-£36**) | comp-west: 3-6 Jan **P20 / -21.5%**, -7.6% under the x0.85 line, +5.3% supported; market: CW 3 Jan +5.9 vs STLY | **Against the evidence: revert to 0% (row 12)** |
| 21:07:39 | **P04** | **20-21 Dec -10% min 3** (-7% min 2) | 21 Dec 158 -> 153 (tonight 153 Smoobu) | comp-east: 20-24 Dec ranges start at +5% to +16%, market P44-P45; market: Barking normal (37.1% vs 37.9%) | **Min 3: recognise (policy). Price: revert to +2% (row 8)** |
| 21:07:57 | **P04** | **4-31 Jan -10% min 3** (-6% / -5%; 17-31 Jan was UNKNOWN) | 28 open nights **£3,690 -> £3,442 (-£248)** | comp-east: 1657 now **P0-P25, -13% to -38% vs comp median**, ranges start at +12% to +33% on 4-18 Jan; market: under P50 28/28, **under P25 11/28** (yday 5), Barking January 8.5% (-2.8 vs STLY): "back to -5% at most" | **Against the evidence: 4-18 Jan -> +5%, 19-31 Jan -> 0% (row 8)** |
| 21:08:20 | **SEG** | **19-20 Dec -8% min 2** (-2%) | 20 Dec £367 (19 Dec file) -> **£283** live (uncustomized £262) | t-seg-bcom-1812 asked for 0% and min 1; 20 Dec is an orphan at min 2 | **Against the evidence: tonight min 1, price 0% (row 6)** |
| 21:08:48 | **EW13** | **20-23 Dec -5% min 2** (-2%) | 21-23 Dec 198/199/203 -> 180/180/186 (**-£54**, DSO + engine); cards £146.00 / £145.33 per n, under the £150 floor | comp-central: fix-listing 0%, P46-P59 wider before and after; market: N1 tonight 69.0% vs 52.0% (Arsenal) | **Against the evidence: 0% (row 7)** |
| 21:09:18 | **EW19** | **19-21 Dec -8% min 2** (-5%) | 21 Dec 215 -> 208 | comp-central: P50 / -19% kept (n 2), "the -8% was not needed"; comp-east: same-day, no move | **Revert 21 Dec to 0%; min 1 on 21 Dec if 20 Dec is unsold at 23:00 London (row 7)** |

- **Net effect of the saves on open nights in the file (21 Dec on): -£438 of cuts** (P04 -£253, P12 -£88, EW13 -£54, P20 -£36, EW19 -£7) **and +£50 of rises** (P11); SEG 20 Dec -£84 (save plus engine). **8 of the 10 saves deepen PriceLabs discounts against your direction.**

**P11 23-25 Dec +5%, one call (four sections disagree): recognise.**
- market and pricelabs: recognise; it matches `darts_override_24oct` and closes the £57.6 missed-compression headline (now £0); the nights are still **under the mixed P50 by £32 / £35** (24 / 25 Dec).
- channel: confirm (the right direction). comp-central: **P100 vs kept (+28%, n 2) and wider (+40%, n 13)**, `recommend` hold, "confirm or revert to -1%".
- **Call: recognise +5%.** Policy settles the darts +5% (do not re-raise). comp-central's P100 is on the P11 "list" basis (Smoobu x 1.15 + cleaning, **before** the stacked Booking.com promotions the guest actually gets), on kept n 2; the larger market sample (bedroom P50 n 172 and the daily mixed P50) still has these nights below the median. 24-26 Dec is P67 / +4% kept. **Review trigger:** if 23-25 Dec is still open on 22 Dec 23:00 London, that is evidence against the price and goes back to you (not a pre-approved cut).
- **What happens to a-reyhan-1812:** both of its live saves were overwritten on 19 Dec (P11 23-25 Dec -4% -> +5%; P12 20-22 Dec -8% -> -10% min 3); its P11 18 Dec item was moot. **Nothing from it is still live, so it is closed today as done (superseded); the P12 save and the login question move to a-reyhan-1912.**

**Status of Reyhan's 17 Dec batch (a-reyhan-1712), updated in place:** superseded by the 19 Dec saves: P04 20-21 Dec, SEG 19-20 Dec, EW13 20-23 Dec, EW19 19-21 Dec, P20 3-7 Jan. **Still live:** P04 **22-23 Dec -7% min 2** (policy min 3), EW13 3 Jan +10% min 1 (now £151, card £108.72), EW19 30 Dec +25% min 1 (£354), SEG 31 Dec +20%.

## 3. P12 Mile End: post-handback day 17, still on sale (CRITICAL)

**Source:** occupancy (P12); pricelabs C3; channel §3, §7; comp-east Priority 2; market §1-§2.

- **Policy: last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu still has no such block.** Day 17 undecided. Owner agreement NOT CHECKED.
- **Open inventory, three windows, one calendar (reconciled):**

| Section | Window | Open nights | £ (Smoobu = PriceLabs) |
|---|---|---|---|
| occupancy | next 30, 20 Dec-18 Jan (continuing view) | **21** = 20-27 Dec 8 n (£2,038) + 6-18 Jan 13 n (£2,496) | £4,534 |
| pricelabs | `prices.csv`, 21 Dec-18 Feb | **51** | £10,727 |
| channel | Smoobu rates, 20 Dec-20 Feb | **54** | total not given (-£149 overnight) |

  - pricelabs 51 n / £10,727 + tonight (20 Dec, £228) = **52 n / £10,955**; + 19-20 Feb (2 n, outside the price file) = **54 = channel**. The 20-27 Dec £2,038 = tonight £228 + 21-27 Dec £1,810 (pricelabs), exact; 6-18 Jan £2,496 recomputed from `prices.csv`, exact. **52 n / £10,955 is used** (the widest span with an exact £ total).
- **On sale on Airbnb 1414703602412646285:** channel 20-23 Dec room £585.65 (0.85, lead 0), 20-27 Dec £1,490.05 (Weekly), 24-27 Dec £632.65, 10-13 Jan £432.99; comp-east: **bookable on 14 of 17 stays** (the 3 misses are the 2-night stays blocked by the new min 3). Vrbo copy received all three DSOs (pushed 21:11:05Z); public page NOT CHECKED. Booking.com NOT CHECKED (WAF).
- **Reyhan's fourth post-handback override (19 Dec 21:05-21:06Z):** 20-22 Dec -10% min 3; 10-14 and 17-21 Jan -3% (-£83). Day-on-day on the same open nights **£10,629 -> £10,490 (-£139)**: -£88 saves, the rest engine and the 17 Feb edge (pricelabs C3).

| View | Next 30 (20 Dec-18 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (unchanged) | 9/60 = 15.0% | -11 n / -£2,236.85 / **-54.7%** (19 Dec -56.3%) | 20-27 Dec £2,038; 6-18 Jan £2,496 |

- **Decision (row 1, critical, day 17): (A) handed back:** close P12 everywhere **from tonight** except the booked 28 Dec-5 Jan: Smoobu > Calendar > 2699998 "Blocked channel"; Airbnb 1414703602412646285 > Calendar; Booking.com extranet > Mile End > Calendar; the Vrbo copy (stop its push in PriceLabs, close on Vrbo). Reyhan's P12 DSOs become moot. **(B) continuing:** update `policy.json handbacks.P12`, then row 22.
- **If continuing (comp-east, 20 Dec):** 20-22 Dec back to -5% **min 2** (the -10% min 3 is not supported and blocks the midweek stay); 21-24 / 23-26 / 25-28 Dec hold; **24-27 Dec about -8%** (remove the 15 Dec +10% / +5%); **6-9 Jan about +8%**; 8-11 Jan about +5%; **10-13 Jan hold to +5% (Reyhan's new -3% not supported)**; 15-18 Jan about +8%; **from 18 Jan hold the room** (the cards fall 12-15% at the 28-day Airbnb edge; cutting the room as well double-counts). `recommend` 30 d / 60 d: fix-listing. Market: Mile End is the weakest submarket (Christmas-NYE -17.6 vs STLY).
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 33): strict rule fails the twelfth night, 4/18

**Source:** pricelabs push table, C1, C2.

| Listing | Push (Z) | Push-to-push | Age at 07:00Z | Trigger |
|---|---|---|---|---|
| P07 / P10 / P09 / P01 | 20 Dec 04:57:45-04:59:01 | 23 h 49-55 m | about 2 h | nightly - **pass** (all blocked) |
| P02 / P08 | 20 Dec 00:12:13 / 05:36:34 | **24 h 01 m 03 s / 24 h 01 m 16 s** | 6 h 48 m / 1 h 23 m | nightly - **fail by 63 s / 76 s** |
| P14 | 20 Dec 04:46:00 | **24 h 06 m 45 s** | 2 h 14 m | nightly (pinned) - fail |
| P03 Channex | 20 Dec 03:09:29 | 23 h 55 m | 3 h 51 m | nightly |
| **P13 3064856 / 3090701** | 20 Dec 06:29:53 / :54 | **46 h 47 m** (previous 18 Dec 07:42Z) | 30 m | **no log** |
| P05 | 20 Dec 06:44:39 | **24 h 00 m 05 s** | 15 m | no log (daily about 06:44Z) - fail by 5 s |
| **P06** | **19 Dec 06:58:44** | 23 h 38 m | **24 h 01 m 16 s (crossed 24 h at 06:58:44Z)** | no log |
| P12 / P11 | 19 Dec 21:06:24 / 21:06:51 | 32 h 38 m | 9 h 53 m | Reyhan's saves |
| P20 / P04 / SEG / EW13 / EW19 | 19 Dec 21:07:38-21:09:40 | **36 h 48-50 m** | 9 h 50-52 m | Reyhan's saves |

- **Strict rule (b): FAIL, twelfth night: 4/18 (P07, P10, P09, P01, all blocked).** **The nightly wave (00:12-05:37Z) covered no live listing for the eighth night.** Without Reyhan's saves, P12, P11, P20, P04, SEG, EW13 and EW19 would have had no push since 18 Dec; they cross 24 h again at 21:06-21:10Z tonight unless refreshed.
- **P06 is selling 24-26 Dec on a price older than 24 h** (pricelabs C1; numbers only under the block policy, so the action is the refresh, not a price).
- **Recommendation (row 10, unchanged):** adopt the redefinition **with** a "refreshed since 00:00Z" clause; ask PriceLabs support (1) why the nightly wave covers only blocked or pinned units plus P03, (2) what triggers the unlogged daytime refreshes (P13 06:29Z, P05 06:44Z, P06 06:58Z on 19 Dec, P13 Vrbo 06:43Z), (3) why P13 went 46 h 47 m without a recorded push, (4) why the P02 Vrbo copy (last push 24 Feb 2026) is still push-on. Until answered: batch DSO edits before 00:00Z.

## 5. Engine moves overnight (not edits): what to check

**Source:** pricelabs H3 and the engine table; market §2; comp-central "Overnight"; comp-west P13; comp-east "What changed". **The market was flat:** bedroom P50s -£4 to +£1; next-30 market occupancy -1 to +1 point; no period moved more than 2.3 points (market). **No market move explains any of the cuts.**

| Listing | Move (open nights, `prices.csv` 19 vs 20 Dec) | Cause | Check |
|---|---|---|---|
| **SEG** | **4 Jan-16 Feb -£282** (29 / 26 / 28 / 30 Jan and 8 Feb -£14 to -£16 each); **NYE 29 Dec-2 Jan £3,084 -> £3,190 (+£106)**; net -£176 on 29 nights. Market measures 18 Jan-17 Feb as -£316 over 25 nights (different span, same direction) | Settings read today (pricelabs): occupancy **Market Driven**, **Booking Recency ON (default 5% -> 15%, next 30 days)**, last-minute 0% within 28 days. The cuts reach beyond 30 days, so recency alone cannot explain them. Per-night cause NOT CHECKED | 3588993 > Customizations > Booking Recency Factor off; `reason` on 29 Jan / 8 Feb |
| **EW13** | **-£167 (-4.7%) on 15 nights: 3 Jan 208 -> 151**; 24-28 Dec 225/225/232/260/296 -> 211/212/217/232/262 (-£104) | **3 Jan `reason` (pricelabs and comp-central agree): base 295, seasonality -22%, demand -6%, Orphan Day -20%, Occupancy Based Adjustment -20%, Reyhan's DSO +10% = £151, one pound over the £150 floor.** Which factor is new is NOT CHECKED | 3593000 > Orphan Day Price Factor and Occupancy profile |
| P05 | -£155, all from the 29 Dec +300% blocker (2,575 -> 2,390); 21 Dec 2,045 -> 2,070; **Jan-Feb +£4 on 27 nights: yesterday's -£595 slide has stopped** | NOT CHECKED (customizations still not read) | read once (row 15) |
| P04 | February -£58 (every night -£3 to -£5); February DSO -2% min 4 unchanged since 2 Dec | NOT CHECKED | 3562176 > Occupancy profile |
| P11 | -£57; **3 Jan 141 -> 167 (+£26, darts final now priced +£17.3 over its fortnight)** | NOT CHECKED | - |
| P13 | 3064856 +£17, 3090701 +£82; **3-4 Jan 167 / 163 -> 197 / 194 and 228 / 225** | comp-west `reason` on 3090701: **Occupancy Based Adjustment +10%** on those two nights only (why only those: NOT CHECKED) | none (it went the right way) |
| P20 | +£17; 18 Jan 204 -> 227 (the 30-day edge step up, second day) | inference | - |
| P12 | -£38; 27 Dec 297 -> 285 | NOT CHECKED | moot if handed back |

- **17 Feb edge, again:** the last day of yesterday's file fell £13-43 on P12, P11, P13 x2, P20, P04 and SEG; the new 18 Feb sits £21-43 above it. A file-edge artefact, not a market move (pricelabs, market).
- **Forecasts scored (market): 18 Jan 3 of 6** (P13 168 / 168 and P20 227 hit; P11 -£4, P12 -£17 missed; P04 confounded by Reyhan's -10%). **New forecasts (estimates), 19 Jan:** P11 155 -> about 146; P04 127 -> about 119; 3064856 171 -> about 161; 3090701 about 171; P12 about 186; P20 215 -> about 240.
- **Reading:** the engine cut **£507 of open-night price with no edit** (SEG -£282, EW13 -£167, P04 -£58), against £1,247 yesterday; P05 has stopped falling. EW13 3 Jan is the clearest case: two engine factors (orphan and occupancy, -20% each) took a gap night to the floor, and the Airbnb offer layer then took the guest price under it. Row 15 turns these layers off.

## 6. Scott Ellis Gardens (3588993, unmapped): 19-21 Dec did not sell; tonight is an orphan; NYE

**Source:** occupancy; pricelabs H4; channel §2, §6; comp-central SEG; comp-east Priority 3; market §3a.

**t-seg-bcom-1812 (your Booking.com question): the 19-21 Dec stay did not sell on any channel.** No reservation covers 19 or 20 Dec; the last Scott Ellis record created is 10 Dec (channel). Booking.com NOT CHECKED (WAF 07:01:01Z), so why the room dropped from the property page on 18 Dec is still unknown.
- **Tonight: 20 Dec £283, open, min 2, one night before the 21 Dec Airbnb arrival = an orphan that cannot sell at any price** (Smoobu 06:57:25Z; PriceLabs `unbookable` 0; Airbnb returns neither 20-21 nor 20-22 Dec). The 19 Dec advice (min 1 at 23:00 London if 19 Dec was still open) was not applied; Reyhan saved -8% min 2 at 21:08:20Z instead.
- **Fix, today only (row 6):** PriceLabs 3588993 > DSO 20 Dec: **min stay 1, DSO -8% -> 0% (283 -> about 308)**. Market: £283 is £103 under the mixed P50 (£386) with NW8 +4.4 vs STLY tonight; no cut is supported. At stake: £308 x 0.800 (lead-0 card) = **£246 upper bound** (same-day sale; estimate).
- **Booking.com test for NYE (channel §2):** (1) property page **29 Dec-2 Jan, 2 adults**: Smoobu open, min 4, 694 / 653 / 746 / 554 -> **expected Standard £799 / £751 / £858 / £638 = £3,046 before promotions** (ceil x 1.15); (2) if missing: Rates & Availability > Calendar > Room 1770470801, expand every rate plan on 29 Dec-1 Jan (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD); (3) Smoobu "resend availability", then Partner Support.

**NYE (29 Dec-2 Jan open, £3,190 = 694 / 653 / 746 / 554 / 543, min 4 / 4 / 3 / 2 / 2; yesterday £3,084):**

| Stay | Airbnb card /n (comp-central) | Rated wider (n) | 3-bed band incl. unrated (n) | Market (list room) |
|---|---|---|---|---|
| 29 Dec-2 Jan | **£517.75** (19 Dec £503.00) | **P0 / -6%** (£551, 1) | P12 / -29% (£734, 8) | over P75 on 5 of 5; NW8 NYE 67.9% vs fortnight 50.4% |
| 29 Dec-3 Jan | £492.40 | P0 / -9% (1) | P9 / -24% (11) | |
| 30 Dec-3 Jan | £490.75 | P0 / -11% (1) | P12 / -30% (8) | |
| **31 Dec-3 Jan** | **£497.33** | **P0 / -12% (£565, 3)** | P9 / -29% (11) | 31 Dec £746 vs fortnight £478.8 |
| 1-3 Jan | £477.50 | P0 / -8% (1) | P33 / -37% (6) | NW8 1-2 Jan +9.7 / +7.8 vs STLY |

**SEG NYE, one call (comp-central +10%, comp-east +6% to +10%, market hold): lift the stay to £3,392 (+6.3% on today's rooms).**
- comp-central: `recommend(0.77, 0.39, P0)` +10% on today's rooms (about 763 / 718 / 821 / 609 / 597 = **£3,509**); rated n 1-3, 0 reviews; "the engine has already recovered 2-6% of it".
- comp-east (comp-central's ids): **+6% to +10%, band n 1, THIN**.
- market: "compression; hold"; the list room is over P75 on 5 of 5, **but the market data has no 0.72 Airbnb layer**; it names yesterday's target £3,392 as +6.3% from today.
- **Call: +6.3%, the lower end of comp-east's range and yesterday's proposed target, not +10% on top of the engine's +£106.** The +10% rests on rated n 1-3 and a flat with 0 reviews; the overlap of all three readings is +6% to +6.3%. DSO **29-30 Dec +5% -> +11.6% (min 4 kept), 31 Dec +20% -> +27.6% (min 3 kept), 1-2 Jan -2% -> +4.2% (min 2 kept)** = 694 / 653 / 746 / 554 / 543 -> **738 / 694 / 793 / 589 / 577 (£3,190 -> £3,391)**. Cards (0.72 x room + £165) stay under the rated wider medians (29 Dec-2 Jan about £548/n, -1%; 31 Dec-3 Jan about £525/n, -7%); 31 Dec at £793 sits about £30 over the 19 Dec daily market P90 (£763) on the list basis (stated, accepted).
- **The 20% Special offer (day 29) stays your separate call (row 9b):** every SEG card is 0.72 x Smoobu + £165 (0.80 same day); **29 Dec-3 Jan £2,296.80 vs Smoobu £3,190 (-£893.20)**, 29 Dec-2 Jan -£741.16, 31 Dec-3 Jan -£516.04 (channel §6). **Do not stack:** if you end the offer, skip the +6.3% (ending it alone lifts the room part of the cards by about 25%).
- **January weekends (comp-east, new):** 24-27 Jan, 29 Jan-1 Feb and 5-8 Feb cannot book as 3-night stays (min 4 on 24 Jan, 29 Jan and 5 Feb; kept medians £358-£365, n 3-4). Price is not the issue there; min 3 or keep is your call (noted in row 9). 29 Jan-2 Feb card £259.50 = P0 / -26% kept (n 6): `recommend` +10% (40 days out; noted only).
- Next 30 **24/0/6 = 80.0%, £5,579.65** (19 Dec 76.7%; 18 Jan entered booked); next 60 48.3% (£6,491.24). **No Scott Ellis Airbnb booking for 21 days.** +£15 per stay on the Airbnb card (t-seg-fee-1312, day 8).

## 7. P06 Marylebone: reopening still unconfirmed (CRITICAL, day 12); push stale

**Source:** occupancy (P06); pricelabs C1; channel §7, §9; comp-central P06; market §1.
- No Smoobu change; block still from **4 Jan 2027**. Next 30: **12/15 = 80.0%, £3,098.49** (market 40%; roll only).
- **Open: 24-26 Dec (min 3 / 2 / 2: exact-only).** PriceLabs `prices.csv` 375 / 404 / 434 = **£1,213**; Smoobu live 06:57Z **£1,142** (occupancy, channel), and the Airbnb 24-27 Dec card (room £873.62 = 0.765 x £1,142) matches Smoobu, not PriceLabs (conflict 9). **The PriceLabs push is 24 h 01 m old** (C1).
- **Numbers only (policy):** comp-central 24-27 Dec card £354.33/n = **P41 / -15% wider** (n 17); 25-27 Dec P47 / -5% (n 15). Rating 4.36 (14).
- **Decision (row 4):** **(A) Confirm:** record in `policy.json intentional_blocks` (P06 blocked from 4 Jan 2027 only). **(B) Revert:** re-block 24-26 Dec in Smoobu (honour the booked stays) and remove the P06 DSOs. Either way, refresh 3288517 so Smoobu and PriceLabs agree.

## 8. P11 Camden: Christmas +5% recognised; January still under the market

**Source:** occupancy (P11); comp-central P11; market §3b, §5; pricelabs.
- Booked 19-22 Dec; open **23-25 Dec (240 / 240 / 249, min 2; section 2)** and **3-18 Jan (16 n, £2,424)**. Next 30 **11/30 = 36.7%, £3,067.00** (market 37%); **Soft**.
- **January (market): every open night under the mixed P50 (29 of 29), 13 under P25** (yday 12), while **Camden January is 23.0%, +2.1 vs STLY**; bedroom-matched 2-BR P50 £293. comp-central: **14 of 15 open stays P0-P43 vs kept (-16% to -4%); `recommend(0.40, 0.37)` +5% = removing the -5% DSO** on every open January night (29 n, **£4,656 -> about £4,902, +£246 list**). pricelabs M3: open average **£165.95 = -44.1% vs P50** on a base -3.7% (stacked OBA / recency).
- **Pace -24.9% (kpi_pack) is not used:** STLY is incomplete (Smoobu history from early Dec 2025; occupancy). Class stays on forward occupancy (Soft).
- **Sized in row 13: DSO -5% -> 0% on 3-31 Jan** (3-18 Jan £2,424 -> about £2,552; 19-31 Jan £2,232 -> about £2,350; e.g. 3 Jan 167 -> 176, 11 Jan 141 -> 148). Gated by t-p11-block2029-2311.
- 18-20 and 19-21 Jan cannot book as 2-night stays (min 3 on arrival, comp-central). P11's profile default is min 4 (read 19 Dec).
- **Missed compression headline: £0** (P11 23-25 Dec now +£9.3 / +£9.3 / +£18.3 over the fortnight; 3 Jan darts final +£17.3; market §5). Caveat: the 23-25 Dec fortnight now rests on 3 nights.

## 9. P04 Barking: 1455 day 51 (still sells booked 2-3 Jan); Reyhan's January -10%

**Source:** comp-east Priority 1 and 1455; channel §7, §9, §11; market §2, §3b; pricelabs H1, H2, M7; occupancy.

| Open stay | Today (DSO) | comp-east | Market | Sized here (row 8) |
|---|---|---|---|---|
| **20-21 Dec** | 153 / 153 (**-10% min 3**, Reyhan 19 Dec) | 20-24 / 21-24 Dec ranges start at **+13% to +16%** (THIN), market P44-P45 | Barking 20-23 Dec 37.1% vs 37.9%: normal | **DSO -10% -> +2%** (153 -> about 173 each); min 3 recognised |
| **22-23 Dec** | 157 / 160 (**-7% min 2**, Reyhan 17 Dec) | 22-24 Dec band n 3: **+5% to +24%**; min 2 breaks policy | P45 | **DSO -7% -> +2%** (157 / 160 -> about 172 / 175); **min 2 -> 3: confirm or revert** (policy) |
| **4-18 Jan** | 15 n **£1,764** (-10%) | 4-7 Jan **P25 / -24.0%** (n 4); 8-11 Jan P17 / -28.2% (n 6); 12-15 Jan P0 / -30.2%; 15-18 Jan -37.5% (n 2); ranges start at **+12% to +33%** | at or below P25 | **DSO -10% -> +5%: £1,764 -> about £2,059** |
| **19-31 Jan** | 13 n **£1,678** (-10%) | 22-25 Jan P0 / -16.4% (n 3); 25-28 Jan P20 / -12.9% (n 5); 29 Jan-1 Feb P17 / -16.0% (n 6); ranges start at -2% to +2% | P29-P31 | **DSO -10% -> 0%: £1,678 -> about £1,865** |
| February | -2% min 4 (2 Dec); engine -£58 | 5-8 Feb not bookable (min 4) | P40 | hold |

- **Stated override (unchanged):** positioning supports +12% to +33% in early January; I stop at **+5% DSO on 4-18 Jan and 0% on 19-31 Jan** (comp-east's own split) because **Barking January market occupancy is 8.5% (-2.8 vs STLY; market)** and comp 1577633201778145138 fell again (25-28 Jan £203.33 -> £185.33). Market's "back to -5% at most" is a limit on the cut, which this respects. `recommend` raise +10% (30 d) / +5% (60 d); P04 books +18 points over market on the next 30.
- **1455 (unsynced, 4.69 from 26), day 51:** **still sells 2-4 Jan (£226/n), 3-5 Jan (£210/n) and 2-5 Jan £599.41 incl. cleaning over the booked 27 Dec-4 Jan stay** (channel 07:00:09Z, comp-east). Closed 20 Dec-1 Jan (26th day; a search miss is not proof). It ignores Reyhan's January -10%, so it now asks +27% to +34% more than 1657 on the same stays. **Fix (row 2): close 2-3 Jan on 1455 now**, then block 24 Dec-4 Jan, then unlist or block everything and map it to 3562176. Price is not the action.
- **22-24 Dec (2 n) is still offered on Airbnb 1657 at £242.50** (channel §7): the min 2 on 22-23 Dec sells a stay the policy forbids.
- **Next 30: 11/30 = 36.7%, £1,421.75** (market 22%); Soft. Paid vs expected -20% on 9 nights (kpi_summary; expected uses a moving reference).

## 10. P13 Shepherd's Bush: 3-4 Jan rose by the engine; twins differ again on 3-4 Jan

**Source:** comp-west P13; pricelabs M5; channel §7; occupancy; market §3b.
- **Sold to 2 Jan; no booking change.** Next 30 **14/30 = 46.7%, £2,827.62** (market 34%); Soft (roll only). Pace +33.2% (STLY incomplete; not used).
- **Overnight: 3 / 4 Jan rose with no edit** (3064856 167 / 163 -> 197 / 194; 3090701 -> 228 / 225): `reason` on 3090701 shows **Occupancy Based Adjustment +10%** (why only those two nights: NOT CHECKED). 3-6 Jan moved **P33 -> P71 / +7.1% (3064856) and +15.9% (3090701)**, +26% / +33.5% over the quality line.
- **January positioning (comp-west), comps held (no comp moved more than 5.3%):**
  - **3-4 Jan: hold (0%), range -5% to 0%** (changes yesterday's +3%: the OBA +10% did more than the +3% asked).
  - **5-7 and 10-14 Jan: +3% (DSO -5% -> -2%), range 0% to +3%** (5-7 Jan P33 / -8.2%; 10-13 Jan P33 / -1.7%).
  - **15-20 Jan: +5% (remove the -5%), range 0% to +10%.** 15-18 Jan fell another 3.6% to **P0 / -24.2%, -10.8% / -12.7% under the quality line**, entirely from the Airbnb 28-day layer (PriceLabs rose 501 -> 504).
  - 21-27 Jan hold; 28-31 Jan hold (low confidence).
- **Twins (policy `twin_listings`):** identical on 15 open nights 5-19 Jan (pricelabs M5). **Fix in row 16:** 3064856 -5% -> -2% and 3090701 -5% -> -3% on 5-7 / 10-14 Jan; 3064856 -5% -> 0% and 3090701 -5% -> -1% on 15-20 Jan. The twins then differ by £1-£10 a night, both inside the supported range.
- **Airbnb layer (comp-west, inferred from exact fits on both areas):** card = PriceLabs x **0.765** (lead 28 days or less) or **0.900** (29+) + £150 cleaning. The bigger lever on 15-18 Jan is the layer: at 0.90 the stay would sit on the quality line (a-airbnb-rules). The PriceLabs moves stand anyway: P13 sells **51.4% on Booking.com** (occupancy booking profile).
- **Airbnb 3064856 Monthly 25% vs policy 20%:** 3-31 Jan **-£1,209.75 = 25.0% of £4,839, -£241.95 vs 20%** (channel §7); 3090701 at 20% (row 18).
- **January weekends (8-10, 15-17, 22-24, 29-31 Jan): P13 is not offered** (min 3 on those Fri-Sat nights; comp medians £207.50-£244.00, n 5-7). Reported, not proposed: weekend min stays are your call.
- **a-p13-base-0312: keep base 270 (tenth day)**; at 250, 10-13 Jan would be about £162 (P22 / -7.0%).
- Twin visibility rotates in search (cause NOT CHECKED). Missed compression 14 Feb (England v France): 3064856 £6.9 (19 Dec £11.5).

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **January -5% DSOs (4-7 and 12-31 Jan, Reyhan 14 Dec)** | 4-7 Jan 421 / 411 / 408 / 409 = £1,649; 21-28 Jan open (12-20 and 29-31 booked) | comp-central (narrowed today): 4-7 Jan **P33 / -0% kept** (n 3), without the -5% about +3.9% (inside the **+9.6% quality line**, 4.74 (42) vs 4.50 (17)); 24-27 / 25-29 Jan about +9.0% / +7.5% without it (inside); **21-24 / 22-25 Jan about +16.3% / +14.4% without it (outside the line)**, because the kept median fell £424 -> £383 when one comp re-entered | **Row 11: revert to 0% on 4-7 Jan (£1,649 -> £1,736) and 24-28 Jan (£1,901 -> £2,001); keep -5% on 21-23 Jan** |
| P05 | Engine | Jan-Feb +£4 (yesterday -£595); 29 Dec blocker 2,575 -> 2,390 | pricelabs | customizations still to read (row 15) |
| P05 | Base 580 / recommended "Unavailable" | next 30 66.7% vs 43%; q +0.096; +1.8% vs 4-BR P50 £570 | | **Hold 580 and record it** |
| P05 | 21 / 29 Dec gap-blockers | **£2,070 / £2,390** (+300%, min 1); cards £1,583.55 / £1,828.35 room | kept n 0 | confirm intent (a-reyhan-0912 / 2011) |
| P05 | Valentine's 13-16 Feb | **456 / 425 / 417 / 420 = £1,718** | no comp refresh since 15 Dec (P25 / -9% kept, supported card about £553, estimate) | **Stage 1 carried: DSO -2% -> +10% (£1,718 -> about £1,928, +£210)** (row 14); re-price the comps |
| P20 | **3-7 Jan after Reyhan's -5%** | 227 / 234 / 229 / 223 / 222 = £1,135 | comp-west: 3-6 Jan **P20 / -21.5%, -7.6% under the x0.85 line**; 5-7 Jan P33 / -10.2%; **+5.3% supported** (range 0 to +10%); market: CW 3 Jan +5.9 vs STLY | **-5% -> 0%: £1,195 (+£60)** (row 12) |
| P20 | 16-27 Jan | -5% (9 Dec), 12 open n £2,668 | 16-19 Jan **P29 / -19.0%, -4.7% under the line**; 21-24 Jan P50 / -4.0%; **+5.3% supported** (range 0 to +5%) | **-5% -> 0%: about £2,809 (+£141)** (row 12) |
| P20 | 26 Dec | **£514** (+100%, min 1); Airbnb card £544 (room £393.21) | comp-west: like-for-like n 0 (16th day), wider **P54** (n 13), hold, range -5% to 0%; market: **£214.5 over its fortnight, over P90 (£409)**, CW 26 Dec 43.3% vs 51.9% (-10.3 vs STLY), "lower" | **Hold; +100% confirm or revert; if still unsold on 23 Dec, -5% (bottom of comp-west's range)** (conflict 2) |
| P20 | 27 Dec-3 Jan Airbnb record | the "cancellation" text is Smoobu's standard Airbnb label (141 of 141 records, 15.5% commission); type "modification of booking"; absent from NYE searches | channel §1; comp-west | **Closed as done (explained).** Optional one-click check in the Airbnb host app |
| P20 | status / capacity | next 30 **70.0% (21/30)** vs 33%; rating 5.0 (5); capacity **6 (day 32)** vs policy 4 | channel §7: 26-27 Dec at 6 search guests £583.21 incl. **£40 extra guest** | confirm or revert capacity (row 19) |
| P01 | 20 Dec | **Blocked; last managed night tonight** | comp-east band 20-22 Dec £306.50 (n 6); rating 4.8 (5) | **t-p01-1820block lapses tonight (moot from 21 Dec); retire the P01 comp set** (t-comps) |
| P14 | all nights | **£565 = min = base**; 60 of 60 at the floor = £33,900 | **0% booked next 7 / 30 / 60** vs market 44 / 32 / 24%; **P100, +83% to +123% vs kept** (n 2-9) | **numbers only** |
| P02 / P03 / P07 | blocked | P02 below P25 on most December dates (19 Jan 156 -> 142); P03 31 Dec 445 -> 429; P07 band £168.50-£200 | intentional blocks | numbers only; P02 Vrbo copy push on, last push 24 Feb 2026 (t-p02-vrbo) |
| P09 | handed back | rating 5.0 (5); q +0.15 | numbers only | off the agenda |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H1, H3, M2; channel §3, §5, §8; market §2, §4-§5; comp-central Eagle Wharf; comp-east Priority 4 (cross-check).

**No new long stay; the reference stays at 18 Dec (0.68)**

| Flat | Stay (Smoobu) | Room | Per night | Paid / 18 Dec reference | Gap vs policy 0.80 |
|---|---|---|---|---|---|
| **EW13** | 4 Jan-8 Feb, 35 n | £4,251.36 | £121.47 | **0.6800 of £6,252, to the penny** | **-£750.24, exact** |
| **EW19** | 31 Dec-21 Feb, 52 n | £6,704.80 | £128.94 | 0.68 (estimate) | -£1,183.20, estimate |

- **`booked_price` moved again overnight on 195 of 215 booked nights (11 listings)** (channel §1, §9): it follows today's price, so only the 18 Dec reference is booking-time. **New (channel §4): a synced 28-night card (P13 3090701 3-31 Jan, lead 14) carries no extra 15% layer (Monthly 20% only, host side 0.800). So the EW 0.68 = 0.80 x 0.85 comes from an EW-only setting** (the EW Special offer combined with a 15% monthly, or a 15% EW last-minute rule that also hits 28+ nights; Airbnb's breakdown not seen). **Ledger unchanged: £5,887.34 confirmed / £8,486.20 incl. estimates** (day 52).
- What the stays do: EW13 next 30 **20/30 = 66.7%, £2,706.17**; EW19 next 30 **27/30 = 90.0%, £3,782.91**, next 60 95.0% (occupancy). Market N1 February 16.8% (**-6.4 vs STLY**, the weakest cell).

**Arsenal v Man Utd tonight, Sun 20 Dec 16:30 (Emirates): N1 compressed, EW13 open below the fortnight**
- Market: **N1 tonight 69.0% vs fortnight 52.0% (+8.2 vs STLY)**; **EW13 tonight £185* vs £193.8 (-£8.8)**: PriceLabs does not price the match. EW19 tonight: NOT CHECKED by market (not pulled).
- comp-central: EW13 Christmas **P46-P59 wider before and after Reyhan's -5%**, -3% to -18% vs kept; `recommend(0.14, 0.54)` **fix-listing 0%**: the gap is 0 reviews (vs 4.82 from 35.5), not price. EW19 tonight 20-22 Dec card £243.50 = **P50 / -19% kept (n 2), +6% wider**.
- **Call (one, both sources): no event premium (0 reviews; EW13 next 7 14% vs 54%), but remove Reyhan's 19 Dec cuts, which sit right on the match:** **EW13 20-23 Dec -5% -> 0%, min 2 kept** (tonight 185 -> about 195; 21-23 Dec 180 / 180 / 186 -> **189 / 189 / 196**) and **EW19 21 Dec -8% -> 0% (208 -> about 226)**. If **EW19 20 Dec is still unsold at 23:00 London, set 21 Dec min 1** (it then becomes a 1-night orphan before the 22 Dec arrival; comp-central). EW19 tonight itself: same-day arrival, no price move (comp-east).

**Open EW cards below the £150 floor (channel §5)**
- **EW13 3-4 Jan £108.72** (Smoobu 208 -> 151 by the engine, x 0.72: **£41.28 under the floor**); **EW13 20-22 Dec £146.00/n and 20-23 Dec £145.33/n** (lead 0, Special offer only, after Reyhan's -5%). EW13 24-27 Dec £153.60/n; EW19 30-31 Dec £254.88; EW19 20-22 Dec £168.40/n.
- The PriceLabs floor applies before Airbnb's layers, so it cannot protect the card. **The fix is the offer and the engine factors, not the floor.**

**EW13 3 Jan (1-night gap, min 1):** comp-central `recommend` **raise +10%**: the card £259 is P60 / +13% wider (n 20), P0 / -11% kept (n 1). **DSO +10% -> +21% (151 -> about 166)** and, with row 15, turn off the Orphan Day factor and set the occupancy profile to Market Driven on 3593000. **EW19 30 Dec £354 (min 1):** P75 / +20% wider (n 4; comps sold), above market P90: **hold**.

**Recommended setup (row 7, a-eaglewharf-0212, day 19; nothing applied except Reyhan's own edits)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | Minimum price | **150** (Reyhan 16 Dec) | **165** on both (confirm or revert) | lowest open night now £151 (EW13 3 Jan); the floor never protects the card |
| 2 | 20% Special offer | on (both) | **End** (your call; visible discount) | every EW card 0.72; EW13 cards £108.72-£146.00 < floor |
| 3 | Hidden Airbnb layers | 0.9 on short stays; **extra 15% on monthly stays (0.68), EW-only** | **Remove** on 3593000 / 3593001 (row 3) | channel §4, §5 |
| 4 | Occupancy profile / Orphan factor | OBA -20% and Orphan -20% on EW13 3 Jan | **Market Driven; Orphan Day factor off** on both (row 15) | `reason` EW13 3 Jan |
| 5 | EW13 28 Dec | min 6 | **min 1 (gap fill)** (yesterday min 2; corrected: 28 Dec can only be a 1-night arrival before the 29 Dec check-in) | pricelabs M4 |
| 6 | December DSOs | EW13 20-23 Dec -5%, 24-26 Dec +5%; EW19 19-21 Dec -8% | **0%** (min 2 kept); EW13 24-26 Dec: confirm or revert | comp-central fix-listing 0%; market Arsenal -£8.8 |
| 7 | Gap nights | EW13 3 Jan +10% min 1 (£151); EW19 30 Dec +25% min 1 (£354) | **EW13 3 Jan +21%; EW19 30 Dec hold; min 1 recognised** | comp-central `recommend` |
| 8 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | pricelabs M5 |

## Base review

`base_price` changed on **no listing** (pricelabs, `listing_data.json` 19 vs 20 Dec). No min or max change. EW13 `recommended_base_price` went "Unavailable" -> 292; P04's went 201 -> 200. Base vs bedroom-matched P50 from **today's `market.csv`** (market §1; pricelabs M3 used the 19 Dec file because today's did not exist yet: only Camden moved, 297 -> 293, and St John's Wood 573 -> 570).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | last managed night tonight (blocked) | **Off the agenda from 21 Dec** |
| P04 | **200 (your 220)** / 200 | 36.7% vs 22%; January under P50 28/28 and under P25 11/28 (after Reyhan's -10%); `recommend` +10% / +5%; +14.9% vs 2-BR P50 £174; open average -28.7% vs P50 | **Confirm 200 and record, or revert to 220.** Levers: DSOs and OBA (rows 8, 15) |
| **P05** | **580** / **"Unavailable"** | 66.7% vs 43%; q +0.096; January P25-P75 kept, inside the +9.6% line except 21-25 Jan; **+1.8% vs 4-BR P50 £570** | **Hold 580 and record it. No further rise.** Levers: the -5% DSOs (row 11) |
| P06 | 357 / 357 | reopening unconfirmed; q -0.124; -15.4% vs P50 £422 | **Hold** (numbers only) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 278 | 36.7% vs 37%; January P0-P43 kept, `recommend` +5%; **-2.4% vs P50 £293**; open average -44.1% vs P50 (stacked adjustments) | **Hold 286**; the rec 278 cut is not supported |
| P12 | 299 / 288 | +45.1% vs 2-BR P50 £206; continuing 30.0% vs 36%; `recommend` fix-listing | **Hold; handback decision first** |
| **P13** | **270** / **250** (both) | 46.7% vs 34%; January P0-P71; +24.4% vs P50 £217 | **Keep 270 and record it (tenth day). 250 not supported** |
| P14 | **565** / - | 0% vs 32%; 60 of 60 at £565; P100 | **Numbers only** |
| P20 | 330 (your 350) / 331 | 70.0% vs 33%; January P20-P57; +32.0% vs P50 £250 | **Conflict: confirm 350 or record 330.** January lever is the DSOs (row 12) |
| Scott Ellis | 450 / 450 | +15.7% vs 3-BR P50 £389; next 30 80.0%; NYE cards P0 rated (0.72 layer) | **Hold 450; record it** |
| Eagle Wharf 13 | 295 / **292** | +69.5% vs 1-BR P50 £174; next 30 66.7%; 0 reviews; PL rec now within 1% | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / Unavailable | +69.5% vs P50 £174; next 30 90.0% | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **P11 23-25 Dec +5%:** market and pricelabs "recognise (darts +5%, closes the £57.6 headline)" vs channel "confirm" vs comp-central "P100 / +28% kept (n 2), +40% wider (n 13); `recommend` hold; confirm or revert to -1%". **One call: recognise.** Policy `darts_override_24oct` settles +5%; comp-central's P100 is on the Booking.com list basis before stacked promotions and on kept n 2, while the bedroom-matched market (n 172) and the daily mixed P50 still put the nights under the median. Review trigger: unsold on 22 Dec 23:00 London goes back to you. **a-reyhan-1812's P11 item is superseded (closed with it).**
2. **P20 26 Dec:** market "lower: soft night (CW 43.3% vs 51.9%, -10.3 vs STLY), £214.5 over the fortnight, over P90" vs comp-west "hold, range -5% to 0% (like-for-like n 0, 16th day; wider P54, n 13)". **One call: hold £514 today; if still unsold on 23 Dec, -5% (the bottom of comp-west's range).** Card basis decides as on 19 Dec (the market is a list price before the 0.765 layer; at the card the night is mid-sample); the market's soft-night reading sets the review date. The +100% DSO stays confirm or revert (a-reyhan-0912).
3. **SEG NYE:** comp-central "+10% (about £3,509)", comp-east "+6% to +10% (n 1, thin)", market "hold (compressed; over P75 on the list basis; target £3,392 = +6.3%)". **One call: +6.3% to £3,391** (section 6): the overlap of the three readings; the +10% would sit on top of the engine's +£106 with rated n 1-3 and 0 reviews. The offer stays a separate call; do not stack.
4. **P12 near term:** comp-east (continuing) "20-22 Dec back to -5% min 2; 10-13 Jan hold to +5%" vs pricelabs / market / channel "a handback that should be closed; Reyhan's saves are the fourth post-handback override". **Lead with the handback decision (row 1). Only if you choose "continuing" does row 22 apply.**
5. **P12 open inventory:** occupancy 21 n (next 30, £4,534) vs pricelabs 51 n / £10,727 (21 Dec-18 Feb) vs channel 54 n (Smoobu 20 Dec-20 Feb). **Same calendar, different spans:** 51 + tonight (£228) = 52 n / £10,955; + 19-20 Feb = 54. **52 n / £10,955 used** (widest span with an exact £).
6. **SEG / EW coverage duplicated:** comp-east and comp-central both priced SEG and EW today on the same kept ids; readings agree. **comp-central is primary**; comp-east rows are not double-counted.
7. **Reyhan's batch count:** pricelabs "10 saves + 4 copies" vs channel "9 + 5" vs market "7 + copies" vs comp-east "8 on my listings" vs comp-central "4 on my listings". **All read the same 14 entries; pricelabs' 10 + 4 is used** (every save listed with its time).
8. **P04 January size:** comp-east "-10% -> +5% on 4-18 Jan, -> 0% on 19-31 Jan (ranges start at +12% to +33%)" vs market "back to -5% at most" vs the stated 19 Dec override "+5% DSO". **comp-east's split used:** it is inside the stated override, and market's line is a cap on the cut, not a target.
9. **P06 24-26 Dec price:** pricelabs `prices.csv` 375 / 404 / 434 = £1,213 (06:54Z, Smoobu column equal) vs occupancy / channel Smoobu live 06:57Z **£1,142**, and the Airbnb card (room £873.62 = 0.765 x £1,142) follows Smoobu. comp-central saw the 24-27 Dec card fall £370.67 -> £354.33 "while the room rose"; the Smoobu figure explains the fall. **Cause NOT CHECKED** (P06 has had no PriceLabs push since 19 Dec 06:58Z, so a lower Smoobu value is not a PriceLabs push). **£1,142 is used for what guests see**; P06 is numbers only, and the refresh (row 10) should bring the two back together.
10. **P05 January:** comp-central 19 Dec "revert all -5%" vs 20 Dec "revert on 4-7 and 24-31 Jan, keep on 21-23 Jan". **Today's narrower call used** (the kept median fell £424 -> £383 when one comp re-entered, so removal on 21-25 Jan would cross the +9.6% line).
11. **P13 3-4 Jan:** comp-west 19 Dec "+3%" vs 20 Dec "hold". **Hold used:** the engine's OBA +10% already took 3-6 Jan from P33 to P71.
12. **SEG engine cut size:** pricelabs "4 Jan-16 Feb -£282" vs market "18 Jan-17 Feb -£316 over 25 nights". **Different spans, same direction; pricelabs' figure is used** (it excludes the 17 Feb edge artefact).
13. **SEG / EW19 `occupancy_next_7` rises (71% / 57%):** brief "new booking?" vs occupancy / comp-east / pricelabs "window roll". **Window roll** (Smoobu reproduces all six values when PriceLabs' 7-day window starts the day before the snapshot; no new record, 0 PriceLabs reservations).
14. **EW13 28 Dec:** 19 Dec report "min 6 -> 2" vs pricelabs M4 "unsellable arrival before the 29 Dec check-in". **Corrected to min 1:** a 28 Dec arrival can only be a 1-night stay, so min 2 would still block it.
15. **Base vs market:** pricelabs M3 (19 Dec `market.csv`) vs market (20 Dec file). **Today's file used.**

## Executive summary

1. **Nothing sold or cancelled anywhere since 19 Dec**; no mapped booking since 15 Dec, no Airbnb booking anywhere since 17 Dec. Next 30 handback-aware **45.6%** (89/195); the whole drop from 48.0% is the window rolling. **Scott Ellis 19-21 Dec did not sell on any channel, and tonight (20 Dec, £283) is an orphan at min 2 that cannot sell: set min 1 at 0% now.**
2. **The 19 Dec 21:06-21:09Z push wave was Reyhan's manual batch (a-reyhan-1912): 14 log entries, 10 saves, two different IP addresses on one login (seventh day). 8 of the 10 saves deepen PriceLabs discounts (-£438 on open nights)** against the comps and your direction: P04 4-31 Jan -10% (-£248), P20 3-7 Jan -5%, SEG / EW13 / EW19 December cuts, and three more P12 DSOs (fourth post-handback override). **Recognise P11 23-25 Dec +5%** (your darts +5%); it supersedes and closes a-reyhan-1812.
3. **Still critical:** P12 day 17 (52 open nights, £10,955; Airbnb sells 14 of 17 stays); 1455 day 51 (2-3 Jan sellable over a booked stay); P06 day 12 (and selling on a push 24 h old); hidden Airbnb layers day 52 (ledger £5,887.34 / £8,486.20; the EW 0.68 is now shown to be EW-only).
4. **Closed: the P20 27 Dec-3 Jan "cancellation payout" text is Smoobu's standard Airbnb label** (141 of 141 records; 15.5% commission); the stay is live.
5. **Refresh day 33: strict FAIL 4/18 (twelfth night)**; the nightly wave covered no live listing for the eighth night; P13 went 46 h 47 m without a push.
6. **Engine cuts with no edit fell to £507** (SEG -£282, EW13 -£167 incl. 3 Jan to £151 and an Airbnb card of £108.72, under the floor; P04 February -£58). P05's slide stopped.
7. **The comps still reject the PriceLabs discounts:** P04 January (P0-P25), P20 3-7 / 16-27 Jan, P11 January (29 of 29 nights under the market P50 while Camden is +2.1 vs last year), P05 4-7 / 24-28 Jan, P13 5-20 Jan (P0 on 15-18 Jan); SEG NYE still P0 vs rated comps.

**Last 30 nights (20 Nov-19 Dec, 14 units with Smoobu history):** occupancy **38.3%**, ADR **£217.05**, RevPAR **£83.20**, revenue **£34,944.40**, **161 nights** (kpi_pack `portfolio_last30`; 19 Dec: 38.6% / £215.55 / £83.14 / £34,919.60 / 162).
- Reconciliation (occupancy): **19 Nov out 7 n / £1,420.15** (P01 £152.13, P04 £127.08, P05 £458.77, P06 £214.20, P09 £102.71, P13 £127.08, P20 £238.18); **19 Dec in 6 n / £1,444.94** (P04 £109.39, P05 £493.69, P06 £253.37, P11 £274.05, P13 £110.44, P20 £204.00). 162 - 7 + 6 = 161; £34,919.60 - £1,420.15 + £1,444.94 = £34,944.39 (pack £34,944.40, 1p rounding).
- Last 365 (20 Dec 2025-19 Dec 2026): **2,316 n, £435,478.95**, occupancy 48.8%, ADR £188.03, RevPAR £91.78 (19 Dec 2,315 / £434,679.50; **19 Dec 2025 out 4 n / £536.11, 19 Dec 2026 in 5 n / £1,335.55**; 1p rounding; P04 excluded by the pack).

**Next 30 (20 Dec-18 Jan), handback-aware: 45.6% booked (89/195), £24,284.40** (19 Dec 48.0%, 94/196, £25,516.26). **Change = window roll only:** 19 Dec out (6 booked £1,444.94, 1 open lapsed); 18 Jan in with P05 booked (£213.08) and 5 open; 94 - 6 + 1 = 89; 196 - 7 + 6 = 195; £25,516.26 - £1,444.94 + £213.08 = £24,284.40 (exact). **Continuing: 43.6% (98/225), £26,137.47.**

**Next 60 (20 Dec-17 Feb), handback-aware: 107/375 = 28.5%, £28,493.44** (roll only). **Continuing: 116/435 = 26.7%, £30,346.51.**

**7-day pickup (made 14-20 Dec), net of cancellations: +8 n / +£1,139.84** (19 Dec +15 n / +£1,912.90): gross 2 / 16 n / £2,638.17 (P20 Airbnb 8-16 Jan 8 n / £1,139.84; P12 Booking.com 20-28 Dec 8 n / £1,498.33 made 15 Dec, cancelled 17 Dec). The P13 15-22 Dec booking (made 13 Dec) left the window. **Since 19 Dec 06:57Z: 0 bookings.** Not in the portfolio: unmapped +87 n / +£10,956.16 (the two EW long stays, made 17 Dec).

## What changed since 19 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged today

Method unchanged (occupancy): stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp` from `data/snapshots/2026-12-20/reservations.csv`; cumulative. All 724 rows matched. **No booking on any unit was made, changed or cancelled since 19 Dec 06:57Z** (the aged-out P02 row was cancelled in 2025).

| Group | Net since the rise (20 Dec) | 19 Dec |
|---|---|---|
| **Raised group, continuing** | **+82 n / +£19,791.98** | +82 / +£19,791.98 (unchanged) |
| **Raised group, handback-aware** | **+72 n / +£17,749.88** | unchanged |
| Raised, like-for-like, handback-aware (excl. 7 P06 reopened-night stays, 34 n / £7,955.67) | +38 n / +£9,794.21 | unchanged |
| Raised, like-for-like, continuing | +48 n / +£11,836.31 | unchanged |
| Unraised (P02, P08, P10, P14, P20) | +70 n / +£12,699.57 (P20 +61 / +£11,497.97; P08 +9 / +£1,201.60) | unchanged |
| P04 (comparison) | +57 n / +£7,094.93 (made 92 / £12,304.22, cancelled 35 / £5,209.29) | unchanged |
| P13 (comparison) | +31 n / +£4,992.51 (made 48 / £7,953.31, cancelled 17 / £2,960.80) | unchanged |

| Ref | Net since 18 Oct (n / £) | Change vs 19 Dec | Note |
|---|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none | last managed night tonight (blocked) |
| **P05** | **+27 / +£8,580.95** (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none | still no stay made at the 580 base |
| **P06** | **+40 / +£9,301.44 (like-for-like +6 / +£1,345.77)** | none | block from 4 Jan |
| P09 | -3 / -£244.70 (made 6 / £615.90, cancelled 9 / £860.60) | none | handed back |
| **P11** | **-3 / -£1,527.55** (made 43 / £7,464.59, cancelled 46 / £8,992.14) | none | |
| **P12** | **continuing +21 / +£3,681.84** (made 67 / £13,477.03, cancelled 46 / £9,795.19); handback-aware +11 / +£1,639.74 | none | |
| **Total (continuing)** | **+82 / +£19,791.98** | none | like-for-like +38 / +£9,794.21 (handback-aware), +48 / +£11,836.31 (continuing) |

- **Reading: hold the bases.** Nothing moved in the raised group for three days; samples are 1-22 bookings per unit.

### Per property
| Ref | Change since 19 Dec |
|---|---|
| P01 | Last managed night tonight, blocked; t-p01-1820block lapses (moot from 21 Dec); comp set to retire (comp-east) |
| P02 | Intentional block; 19 Jan 156 -> 142, 28 Dec 183 -> 165 (numbers only); pushed 00:12:13Z (missed 24 h by 63 s); Vrbo copy push on, last push 24 Feb 2026 |
| P03 | Intentional block; 31 Dec 445 -> 429; Channex push 03:09:29Z |
| P04 | **Reyhan 20-21 Dec -7% -> -10% min 3 (min follows policy) and 4-31 Jan -10% min 3 (-£248)**; 22-23 Dec still min 2; engine February -£58; January now under P25 on 11/28 nights; 1455 day 51 still sells 2-5 Jan over the booked 2-3 Jan; next 30 36.7% (roll) |
| P05 | **Engine slide stopped (Jan-Feb +£4)**; 29 Dec blocker 2,575 -> 2,390; comp-central narrows the revert (keep -5% on 21-23 Jan); push 24 h 00 m 05 s (missed by 5 s); next 30 66.7% |
| P06 | No edit; **push 24 h 01 m old at 07:00Z**; 24-26 Dec Smoobu £1,142 vs PriceLabs £1,213 (cause NOT CHECKED); card -£16/n; next 30 80.0% (12/15); block from 4 Jan (day 12) |
| P07 | Intentional block; numbers only |
| P08 | Handed back; pushed 05:36:34Z (missed 24 h by 76 s) |
| P09 | Handed back; numbers only |
| P10 | Handed back |
| P11 | **Reyhan 23-25 Dec -4% -> +5% min 2 (+£50; recognised, darts policy)**; engine 3 Jan 141 -> 167; booked 19-22 Dec; January 29/29 under market P50, 13 under P25; next 30 36.7% |
| P12 | Day 17; **Reyhan 20-22 Dec -10% min 3 and 10-14 / 17-21 Jan -3% (fourth post-handback override; -£83 + Vrbo copies)**; -£139 on open nights; 52 open nights £10,955; continuing next 30 30.0% |
| P13 | No booking, no edit; **engine OBA +10% on 3-4 Jan (P33 -> P71); twins now differ on 3-4 Jan, still identical 5-19 Jan (15 nights)**; 15-18 Jan to P0 (Airbnb 28-day layer); 46 h 47 m without a push; Monthly 25% gap -£241.95; next 30 46.7% |
| P14 | No edit; 60 of 60 at £565; 0 / 0 / 0% booked; P100 |
| P15 | Not connected (t-unmapped); reference comps (comp-east) £151-£168 (n 1-5) |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £157-£214 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | **Reyhan 3-7 Jan -3% -> -5% (-£36)**; 26 Dec 522 -> 514; 18 Jan 204 -> 227 (engine); **t-p20-cxltext-1912 closed (standard Smoobu label)**; capacity 6 day 32; next 30 70.0% |
| Scott Ellis | **19-21 Dec unsold; 20 Dec orphan at min 2 (£283 after Reyhan's -8%)**; engine 4 Jan-16 Feb -£282, NYE +£106 (£3,190); cards still P0 rated; offer day 29; no Airbnb booking 21 days; next 30 80.0% |
| Eagle Wharf 13 | **Reyhan 20-23 Dec -5% (-£54)**; **engine 3 Jan 208 -> 151 (orphan -20%, OBA -20%), card room £108.72 < floor**; 24-28 Dec -£104; Arsenal tonight -£8.8 vs fortnight; PL rec base 292; next 30 66.7% |
| Eagle Wharf 19 | **Reyhan 19-21 Dec -8%**; 19 Dec lapsed (£252); tonight + 21 Dec open (exact 2-night run); 30 Dec £354 P75 wider; next 30 90.0% |

### Open plan items: status today
| Item | Status 20 Dec (evidence) |
|---|---|
| a-p12-handback-0412 | **Day 17, undecided; 52 open nights / £10,955; fourth post-handback override (19 Dec 21:05-21:06Z)** |
| t-p04-doublebook | **Not fixed, day 51;** 1455 sells 2-4 / 3-5 / 2-5 Jan over the booked 2-3 Jan |
| a-p06-reopen-0912 | **Day 12, unconfirmed;** 24-26 Dec £1,142 (Smoobu) open; push stale |
| a-airbnb-rules | **Day 52; ledger unchanged**; new: synced 28-night cards carry no extra 15%, so the EW layer is EW-only; P20 fits 0.765 / 0.900 + £150 exactly (comp-west) |
| **a-reyhan-1912 (new)** | Reyhan's 19 Dec batch: 14 entries / 10 saves, two different IP addresses on one login (section 2) |
| **t-gapfill-2012 (new)** | Gap-fill rule for unsellable last nights of open runs (row 17) |
| a-reyhan-1812 | **Done (superseded):** both live saves overwritten on 19 Dec; P11 +5% recognised; P12 and the login question carried into a-reyhan-1912 |
| t-p20-cxltext-1912 | **Done (explained):** standard Smoobu Airbnb label on 141 of 141 records; type "modification of booking" |
| a-reyhan-1712 | Updated in place: superseded on P04 20-21 Dec, SEG, EW13 20-23 Dec, EW19, P20; still live: P04 22-23 Dec min 2, EW13 3 Jan, EW19 30 Dec, SEG 31 Dec |
| t-seg-bcom-1812 | 19-21 Dec unsold; tonight orphan (min 1 now); Booking.com test moves to 29 Dec-2 Jan |
| t-scott-ellis-2011 | Offer day 29; NYE call +6.3% to £3,391 (section 6) |
| t-pl-1819dec-0412 | Updated: engine £507 (SEG -£282 with recency ON, EW13 -£167 with orphan / OBA -20%, P04 -£58); P05 stopped |
| t-pl-push-1811 | Day 33: strict 4/18 FAIL (twelfth night); P13 46 h 47 m; P06 stale |
| t-p01-1820block | Lapses tonight (blocked); moot from 21 Dec |

**Closed today: 2.** **t-p20-cxltext-1912 (done: today's channel read explains the text)** and **a-reyhan-1812 (done: today's log shows both its live saves overwritten; nothing from it is live)**. **New today: 2 (a-reyhan-1912, t-gapfill-2012; each checked: not in the 190-id list).** No done, dismissed or dropped id reopened. **Open: 65** (65 - 2 + 2).

## Actions - 2026-12-20

**Ranking:** critical decisions and tonight's time-bound items first (P12, double booking, hidden layers, P06, Reyhan's batch, Scott Ellis tonight, Eagle Wharf tonight, P04 tonight), then by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 20 Dec, handback-aware). Upper bounds; elasticity is not measured.
- Channel factors (channel §4, §8; comp-west fits): Airbnb **0.765** at lead 1-28 (and 7-night stays), **0.900** at lead 29-57, **0.850** same day; Scott Ellis and Eagle Wharf **0.720** (0.800 same day). P11 (Booking.com only) **0.763** (last confirmed sale ratio, carried). P04 sells on both channels: booked share only. P05 Valentine's (lead 55+): 1.000 x 0.88 (visible Early booking, carried).
- Booked shares (occupancy 20 Dec): next 30 P04 0.367, P05 0.667, P11 0.367, P13 0.467, P20 0.700, Scott Ellis 0.800, EW13 0.667; next 60 P04 0.183, P05 0.517, P11 0.183, P13 0.233, P20 0.467. **Eagle Wharf December: next-7 shares 0.14 (EW13) / 0.57 (EW19)** (comp-central).

**Bounds** (`listings.csv` 20 Dec): P01 £120-650; P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-565; P20 £180-1,800; Scott Ellis £170-4,000; **Eagle Wharf £150-850 (row 7 asks to restore 165; the only open EW night under 165 is EW13 3 Jan at £151, which row 7 lifts to about 166)**. **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P12 | **a-p12-handback-0412 (critical, day 17): decide today.** (A) Handed back: re-create the block on 2699998 **from tonight (20 Dec)** except the booked 28 Dec-5 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; stop the Vrbo copy; Reyhan's five P12 DSOs (18 and 19 Dec) become moot. (B) Continuing: update `policy.json handbacks.P12`, then row 22. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs Vrbo copy; `policy.json` | pricelabs C3: **51 open nights £10,727** (21 Dec-18 Feb) + tonight £228 = **52 n / £10,955**; channel: 54 open in Smoobu to 20 Feb, Airbnb 20-23 Dec £585.65 room; comp-east: bookable on 14 of 17 stays; Reyhan 19 Dec 21:05-21:06Z: fourth post-handback override | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 next 30; open 20-27 Dec £2,038 | Corentin | 2026-12-20 |
| 2 | P04 | **t-p04-doublebook (critical, day 51). Close 2-3 Jan on 1455 now**, then block 24 Dec-4 Jan, then unlist 1455 (or block every night) and map it to 3562176. | Airbnb host 551951609 > listing 1455876748739910219 > Calendar | channel §7 (07:00:09Z): **2-5 Jan £599.41 incl. cleaning bookable over the booked 27 Dec-4 Jan stay**; comp-east: 2-4 Jan £226/n, 3-5 Jan £210/n; closed 20 Dec-1 Jan (26th day) | Not quantified (exposure: relocation on a booked stay) | Corentin | 2026-12-20 |
| 3 | P20 P13 P12 P05 P06 P04 EW SEG | **a-airbnb-rules (critical, day 52) + t-ew-longstay-1812.** (a) Read the Airbnb price breakdowns of EW13 4 Jan-8 Feb and EW19 31 Dec-21 Feb (which layer adds the extra 15%), P20 8-16 Jan and P13 15-22 Dec. (b) Read the Smoobu Airbnb Default pricing rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. (c) Then remove the hidden 0.9 and the 15% last-minute rule; on EW13 / EW19 remove whatever stacks 15% on 28+ night stays (EW-only: the synced P13 28-night card has none). Keep visible discounts. Change nothing until read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §4-§5: **every synced card 0.765 at lead 1-28** (P04 1657, P05, P06, P12, P13 x2, P20), 0.90 at 29-57; **P13 3090701 3-31 Jan Monthly 20% only (0.800)**, so the EW 0.68 is EW-only; EW13 **0.6800 of the 18 Dec reference (-£750.24)**, EW19 -£1,183.20 (estimate); comp-west: P20 and P13 cards fit 0.765 / 0.900 + £150 exactly | **Realised £5,887.34 confirmed; £8,486.20 incl. estimates** (unchanged) | Corentin | 2026-12-20 |
| 4 | P06 | **a-p06-reopen-0912 (critical, day 12): confirm the reopening of 20 Dec-3 Jan, or revert.** (A) Confirm: `policy.json intentional_blocks` P06 = from 4 Jan 2027 only. (B) Revert: re-block 24-26 Dec, honour booked stays, remove the P06 DSOs. Either way: refresh 3288517 (push 24 h 01 m old) and say why Smoobu shows £1,142 vs PriceLabs £1,213. | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > Sync | occupancy: block from 4 Jan; 12/15 = 80.0%, £3,098.49; 24-26 Dec open; pricelabs C1: last push 19 Dec 06:58:44Z; channel: Airbnb 24-27 Dec room £873.62 = 0.765 x £1,142 | Not quantified (a decision). At stake: £1,142 open (Smoobu) | Corentin | 2026-12-20 |
| 5 | P04 P20 SEG EW13 EW19 P12 P11 | **a-reyhan-1912 (new): Reyhan's 19 Dec batch (14 entries / 10 saves, 21:05:31-21:09:18Z). Confirm or revert:** P04 20-21 Dec -10% (price; min 3 recognised) and **4-31 Jan -10% min 3** (row 8); **P20 3-7 Jan -5%** (row 12); **SEG 19-20 Dec -8% min 2** (row 6); **EW13 20-23 Dec -5%, EW19 19-21 Dec -8%** (row 7); **P12 20-22 Dec -10% min 3, 10-14 / 17-21 Jan -3%** (with the handback, row 1). **Recognise: P11 23-25 Dec +5% min 2** (darts policy; review if unsold on 22 Dec 23:00 London). **Ask: does anyone else use Reyhan's PriceLabs login? (two different IP addresses on one login, seventh day).** | PriceLabs 3562176 / 3547481 / 3588993 / 3593000 / 3593001 / 2699998 (+Vrbo) / 3064196 > DSO; PriceLabs account users | pricelabs H1: **8 of 10 saves cut; -£438 on open nights, +£50 (P11)**; comp-east P04 P0-P25 after the cut; comp-west P20 P20 / -21.5%; comp-central EW / SEG no cut supported; market P11 still under mixed P50 | Not quantified here (the reverts are sized in rows 6-8 and 12; P12 moot if handed back) | Corentin | 2026-12-20 |
| 6 | SEG | **t-seg-bcom-1812 (tonight): 20 Dec min stay 2 -> 1 and DSO -8% -> 0% (283 -> about 308).** 19-21 Dec did not sell; 20 Dec is a 1-night orphan before the 21 Dec Airbnb arrival. Then run the Booking.com test on **29 Dec-2 Jan, 2 adults** (expected Standard £799 / £751 / £858 / £638 = £3,046 before promotions); if missing: Room 1770470801, every rate plan on 29 Dec-1 Jan (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD); then Smoobu resend availability, then Partner Support. | PriceLabs 3588993 > DSO 20 Dec; Booking.com extranet > Rates & Availability > Room 1770470801; Smoobu > 3588993 | occupancy / channel §2: no reservation covers 19-20 Dec; Smoobu 20 Dec £283 min 2, 21 Dec booked; Airbnb returns neither 20-21 nor 20-22 Dec; market: £283 is £103 under mixed P50 £386, NW8 +4.4 vs STLY; comp-central / comp-east: "only min 1 would help" | 20 Dec: £308 x 0.800 = **£246** (upper bound, same-day sale); Booking.com: not quantified | Corentin | 2026-12-20 |
| 7 | EW13 EW19 | **a-eaglewharf-0212 (day 19) + a-reyhan-1912 (EW), Arsenal tonight.** **EW13 20-23 Dec DSO -5% -> 0%, min 2 kept** (185 / 180 / 180 / 186 -> about 195 / 189 / 189 / 196); **EW19 21 Dec -8% -> 0% (208 -> about 226); if EW19 20 Dec is unsold at 23:00 London, 21 Dec min 2 -> 1**; **EW13 3 Jan DSO +10% -> +21% (151 -> about 166)**; **EW13 28 Dec min 6 -> 1** (gap fill); **minimum price 150 -> 165 on both**; **end the 20% offer on both** (your call); EW13 24-26 Dec +5%: confirm or revert; EW19 30 Dec hold. | PriceLabs 3593000 / 3593001 > DSO / Min price; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts | market: **N1 tonight 69.0% vs 52.0% (+8.2); EW13 £185 vs £193.8 (-£8.8)**; comp-central: fix-listing 0%, P46-P59 wider before and after the cut; EW19 tonight P50 / -19% kept; **EW13 3 Jan `reason` orphan -20% + OBA -20% = £151, card room £108.72 (< floor)**, `recommend` +10%; channel §5: EW13 cards £146.00 / £145.33 / £108.72 under the floor | DSOs: £38 x 0.72 x 0.14 + £18 x 0.72 x 0.57 + £15 x 0.72 x 0.667 = £18; offer: 0.18 x £2,016 x 0.14 + 0.18 x £775 x 0.57 = £130; **£148** (upper bound) | Corentin | 2026-12-20 |
| 8 | P04 | **a-p04-dec-0912 + a-reyhan-1712 / 1912 (P04).** (a) **20-21 Dec DSO -10% -> +2%** (153 / 153 -> about 173 / 173), min 3 kept; **22-23 Dec DSO -7% -> +2%** (157 / 160 -> about 172 / 175) and **min stay 2 -> 3** (confirm or revert; policy) = 20-23 Dec £623 -> about £693. (b) **4-18 Jan DSO -10% -> +5%** (£1,764 -> about £2,059; e.g. 4 Jan 118 -> 138, 10 Jan 114 -> 133, 15 Jan 124 -> 145), **19-31 Jan -10% -> 0%** (£1,678 -> about £1,865; e.g. 22 Jan 133 -> 148), min 3 kept. (c) February: hold. **Stated override:** positioning supports +12% to +33% on 4-18 Jan; I stop at +5% / 0% because Barking January market occupancy is 8.5% (-2.8 vs STLY) and a comp fell again (£203.33 -> £185.33). | PriceLabs 3562176 > DSO / min stay | comp-east: **20-24 Dec ranges start at +5% to +16%, market P44-P45; 4-18 Jan 1657 P0-P25, -24% to -38% vs comp median, ranges start at +12% to +33%; 19-31 Jan ranges start at -2% to +2%**; market: **under P50 28/28, under P25 11/28** after the -10%; `recommend` +10% / +5%; channel: 22-24 Dec 2-night stay offered at £242.50 (policy min 3) | £70 x 0.367 + £295 x 0.367 + £187 x 0.183 = **£168** (upper bound) | Corentin | 2026-12-20 |
| 9 | SEG | **(a) SEG NYE (t-scott-ellis-2011 + a-reyhan-1412 / 1712), the call: lift 29 Dec-2 Jan to £3,391 (+6.3%)**: DSO **29-30 Dec +5% -> +11.6% (min 4 kept), 31 Dec +20% -> +27.6% (min 3 kept), 1-2 Jan -2% -> +4.2% (min 2 kept)** = 694 / 653 / 746 / 554 / 543 -> **738 / 694 / 793 / 589 / 577**. **(b) The 20% Special offer (day 29) is your separate call; do not stack** (if ended, skip (a)). (c) January weekends: min 4 on 24 Jan, 29 Jan and 5 Feb blocks 3-night stays: min 3 or keep (your call). Confirm property, channels, capacity, cleaning, base 450; map. | PriceLabs 3588993 > DSO; Airbnb 1823298025501355473 > Pricing > Discounts > Special offer | comp-central: cards **P0 vs rated wider on every NYE stay (-6% to -12%, n 1-3); P9-P33 / -24% to -37% of the band (n 6-11)**; `recommend` +10%; comp-east +6% to +10% (thin); market: list over P75 (no 0.72 layer), NW8 NYE 67.9% vs 50.4%; channel §6: **29 Dec-3 Jan £2,296.80 vs Smoobu £3,190 (-£893.20)** | (a) +£201 x 0.720 x 0.800 = **£116** (upper bound). (b) alternative, not additive: 0.18 x £3,190 x 0.800 = £459 | Corentin (Reyhan maps) | 2026-12-21 |
| 10 | Portfolio | **t-pl-push-1811 (high, day 33): decide the rule.** Adopt the redefinition **with** "refreshed since 00:00Z". Raise with PriceLabs support: the nightly wave covers only blocked / pinned units (eighth night); unlogged daytime refreshes (P13 06:29Z, P05 06:44Z, P06 06:58Z on 19 Dec, P13 Vrbo 06:43Z); **why P13 went 46 h 47 m without a push**; P02 Vrbo push on since 24 Feb 2026. Until answered: batch DSO edits before 00:00Z; refresh P06 today. | `policy.json`; PriceLabs support | pricelabs C1-C2: **strict FAIL 4/18 (twelfth night; P02 / P08 / P05 missed by 63 s / 76 s / 5 s)**; seven listings pushed only by Reyhan's saves (32-37 h push-to-push); P06 stale | Not quantified (gates every open night on 11 listings) | Corentin / Reyhan | 2026-12-21 |
| 11 | P05 | **a-reyhan-1412 (P05), narrowed today: DSO 4-7 Jan -5% -> 0%** (421 / 411 / 408 / 409 -> **443 / 433 / 429 / 431**, £1,649 -> £1,736) **and 24-28 Jan -5% -> 0%** (372 / 364 / 379 / 386 / 400 -> **392 / 383 / 399 / 406 / 421**, £1,901 -> £2,001). **Keep -5% on 21-23 Jan.** Booked 12-20 / 29-31 Jan unaffected. Base 580: hold and record. | PriceLabs 3166592 > DSO | comp-central: 4-7 Jan **P33 / -0% kept** (n 3), without the -5% about +3.9%; 24-27 / 25-29 Jan about +9.0% / +7.5%, all inside the **+9.6% quality line**; 21-24 / 22-25 Jan about +16.3% / +14.4% (outside, so keep); next 30 67% vs 43% | £87 x 0.765 x 0.667 + £100 x 0.900 x 0.517 = **£91** (upper bound) | Corentin | 2026-12-21 |
| 12 | P20 | **a-p20-dec-0212 + a-reyhan-1912 (P20).** **DSO 3-7 Jan -5% -> 0%** (227 / 234 / 229 / 223 / 222 -> about **239 / 246 / 241 / 235 / 234**; £1,135 -> £1,195); **16-27 Jan -5% -> 0%** (£2,668 -> about £2,809; 16 Jan 245 -> 258, 21 Jan 223 -> 235). 26 Dec: hold £514 (+100% confirm or revert); if unsold on 23 Dec, -5%. 28-30 Jan: hold. | PriceLabs 3547481 > DSO | comp-west: **3-6 Jan P20 / -21.5%, -7.6% under the x0.85 line; 5-7 Jan P33; +5.3% supported (range 0 to +10%)**; 16-19 Jan P29 / -19.0%, -4.7% under the line; 21-24 Jan P50; comps held; market: CW 3 Jan +5.9 vs STLY | £60 x 0.765 x 0.700 + £141 x 0.900 x 0.467 = **£91** (upper bound) | Corentin | 2026-12-21 |
| 13 | P11 | **a-discount-cut + a-reyhan-1612 (P11 January).** DSO **3-31 Jan -5% -> 0%** (3-18 Jan £2,424 -> about £2,552; 19-31 Jan £2,232 -> about £2,350; 3 Jan darts final 167 -> 176). Min as set. Gated by row 24 (P11 not handed back). | PriceLabs 3064196 (+Vrbo copy) > DSO | market: **29 of 29 open January nights under the mixed P50, 13 under P25, Camden January +2.1 vs STLY**; comp-central: **14 of 15 stays P0-P43 kept (-16% to -4%); `recommend` +5%**; pricelabs M3: open average **-44.1% vs P50** on a base -2.4% (today's P50) | (£128 x 0.763 x 0.367) + (£118 x 0.763 x 0.183) = **£52** (upper bound) | Corentin | 2026-12-21 |
| 14 | P05 | **t-p05-valentine-2211 (stage 1, 29th day).** **DSO 13-16 Feb -2% -> +10%** (456 / 425 / 417 / 420 = £1,718 -> about **512 / 477 / 468 / 471 = £1,928**). Min 4 kept. Re-price the comps (no refresh since 15 Dec). | PriceLabs 3166592 > DSO 13-16 Feb | comp-central 15 Dec: card £451.50 **P25 / -9% kept (£497, n 4)**; supported card about £553 (estimate); market: half-term Mon-Wed 15-17 Feb under the fortnight on P05 (-£72.6) | +£210 x 1.000 x 0.88 x 0.517 = **£96** (estimate, upper bound) | Corentin | 2026-12-21 |
| 15 | SEG EW13 P04 P05 P11 P13 P20 P06 EW19 | **t-pl-1819dec-0412 (engine layers), updated.** (a) **Booking Recency Factor off on SEG** (read ON, default 5% -> 15%), P11 (ON), 3064856, 3090701. (b) **Occupancy Based Adjustment -> Market Driven** on 3166592, 3064196, 3064856, 3593000, 3593001, 3547481, 3562176, 3288517 (SEG already Market Driven). (c) **Orphan Day Price Factor off on 3593000 / 3593001.** (d) **Read** P05, P04, P12, P13, P20, EW13 customizations once, and `reason` on SEG 29 Jan / 8 Feb. | PriceLabs > each listing > Customizations | pricelabs H3: **SEG -£282 (4 Jan-16 Feb), EW13 -£167 (3 Jan to £151: orphan -20%, OBA -20%), P04 February -£58; no DSO change**; P05 stopped (+£4); comp-west: OBA +10% on P13 3-4 Jan (the same layer, upward) | Not quantified (removes engine cuts the comps reject; £507 of open-night price lost overnight) | Corentin / Reyhan | 2026-12-21 |
| 16 | P13 | **a-reyhan-1612 (P13) + twins distinct.** **3-4 Jan: hold.** **5-7 and 10-14 Jan: 3064856 DSO -5% -> -2%, 3090701 -5% -> -3%** (3064856 £1,289 -> about £1,329; 3090701 about £1,313). **15-20 Jan: 3064856 -5% -> 0%, 3090701 -5% -> -1%** (3064856 £1,024 -> about £1,079; 3090701 £1,016 -> about £1,058). Twins then differ by £1-£10 a night. Hold 21-31 Jan. Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | comp-west: **3-6 Jan P71 after the OBA +10% (hold); 5-7 / 10-13 Jan P33 (+3%, range 0 to +3%); 15-18 Jan P0 / -24.2%, -10.8% / -12.7% under the quality line (+5%, range 0 to +10%)**; pricelabs M5: **identical on 15 open nights (5-19 Jan)**; policy `twin_listings` | (£40 + £36) x 0.765 x 0.467 + £19 x 0.900 x 0.233 = **£31** (upper bound; one flat, 3064856 deltas) | Corentin | 2026-12-21 |
| 17 | SEG EW19 EW13 P11 P20 P05 | **t-gapfill-2012 (new): gap-fill rule.** Min stay 1 on the last open night of a run when the next night is a check-in, so the night can sell as a single: **SEG 20 Dec (row 6, tonight), EW19 21 Dec (row 7, conditional), EW13 28 Dec (row 7), P11 25 Dec, P20 7 Jan, SEG 2 Jan, P05 5 Feb.** Not on P04 (policy min 3), P06 (numbers only) or P14 (special setup). Price unchanged. Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay (or Customizations > Orphan / gap-fill min stay without the orphan price cut) | pricelabs M4: **unsellable arrivals (min stay longer than the open run): SEG 20 Dec, EW19 21 Dec, P04 23 Dec, P11 25 Dec, P06 26 Dec, P20 7 Jan, SEG 2 Jan, P05 5 Feb; EW13 28 Dec min 6**; channel / comp sections: SEG 20 Dec not returned on Airbnb | Not quantified (each night can sell only as a single; list value e.g. P11 25 Dec £249, P20 7 Jan £222) | Corentin / Reyhan | 2026-12-21 |
| 18 | P13 | **t-p13-monthly25-0512 (high).** Airbnb 3064856 **Monthly 25% -> 20%** (policy). | Airbnb 1571600691689064213 > Pricing > Discounts | channel §7: 3-31 Jan Monthly **-£1,209.75 = 25.0% of £4,839; -£241.95 vs 20%**; 3090701 at 20% | **-£241.95 per 28-night stay** (none on the books) | Corentin | 2026-12-21 |
| 19 | P20 | **t-p20-guests-1911 (confirm or revert, day 32).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | channel §7: 26-27 Dec at 6 search guests £583.21 incl. £40 extra guest; comp-west `personCapacity` 6 | Not quantified | Corentin | 2026-12-21 |
| 20 | P11 | **a-p13-record (P11 darts) + a-reyhan-1912 (P11).** Record that `darts_override_24oct` (+5%) covers 23-25 Dec (Reyhan's 19 Dec save is exactly +5%) and say whether it covers 3 Jan (now engine-priced 167, +£17.3 over its fortnight). Carried: P20 base 350 -> 330 vs policy; P13 base 250 not in policy. | `policy.json`; PriceLabs 3064196 | pricelabs H1; market §5 (headline £0); comp-central P100 (list basis) | Not quantified (record) | Corentin | 2026-12-21 |
| 21 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657 (shown as a line on some cards): keep and record, or 0%. | Airbnb host 660820693 > 1657859794156786222 > Discounts | channel §4, §8: 1657 cards 0.765 | **£244.33 realised** (carried) | Corentin | 2026-12-21 |
| 22 | P12 | **a-p12-hold (only if row 1 = continuing).** comp-east 20 Dec: **20-22 Dec back to -5% min 2**; 21-24 / 23-26 / 25-28 Dec hold; **24-27 Dec about -8%** (remove the 15 Dec +10% / +5%); **6-9 Jan about +8%**; 8-11 Jan about +5%; **10-13 Jan hold to +5% (remove Reyhan's -3%)**; 15-18 Jan about +8%; from 18 Jan hold the room (Airbnb 28-day layer; remove the 17-21 Jan -3%). | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: 21-24 Dec band n 11 -6% to +10%; 10-13 Jan comp n 6 -3% to +15%; card/room 1.02 inside 28 days vs 1.14-1.16 beyond; market P52-P72; `recommend` fix-listing | Not quantified (conditional) | Corentin | 2026-12-21 |
| 23 | SEG | **t-seg-fee-1312 (day 8).** Find the per-stay £165 on the Scott Ellis Airbnb card (£150 cleaning + £15; which fee NOT CHECKED); record it or revert. | Airbnb 1823298025501355473 > Pricing > Fees | channel §6, §11: every card 0.72 x Smoobu + £165; Booking.com cleaning £150 | £15 per stay (guest side) | Corentin | 2026-12-21 |
| 24 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 13. | `policy.json` | 3-18 Jan open (16 of 19 next-30 open nights) | Not quantified (decision) | Corentin | 2026-12-21 |
| 25 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51; channel §12) | **£1,637.68 realised beyond the public cards** (partly estimates; inside row 3) | Corentin | 2026-12-21 |
| 26 | P12 P04 | **t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the cancelled P12 Booking.com 20-28 Dec reservation (fee or payout); confirm the NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums are enforced on every flat (same screen as row 6); rate plan and reason for the 17 cancellations. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans > minimum stay | channel §13: **35 / 18 / 17 continuing (cancelled 47.5% of £)**, 33 / 17 / 16 handback-aware; no Booking.com booking since 15 Dec, none on an in-management flat since 8 Dec | Not quantified | Corentin | 2026-12-22 |
| 27 | SEG P11 P20 P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 29 / 30 / 31 Dec / 1 Jan £799 / £751 / £858 / £638**; P11 23 / 24 / 25 Dec £276 / £276 / £287; P20 26 Dec £592; P06 24 Dec £411; and the P11 9-14 Dec reservation price. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §13: **0 of 5** (WAF 07:01:01Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-22 |
| 28 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-22 |
| 29 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried; not re-read | **£260.30 at stake (not verified)** | Corentin | 2026-12-22 |
| 30 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-22 |
| 31 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it**; 250 not supported (tenth day). | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: at 250, 10-13 Jan about £162 = P22 / -7.0%, 5-7 Jan about £189 = P33 / -12.6% with comps steady | Not quantified | Corentin | 2026-12-22 |
| 32 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (now: min 2 on 3-7 and 28-30 Jan; min 3 on 16-27 Jan; 26 Dec min 1; Feb min 4 on 12 nights). | `policy.json`; PriceLabs 3547481 | comp-west overrides list; pricelabs M4 | Not quantified | Corentin | 2026-12-22 |
| 33 | P06 P13 | **t-p06-review-2711 / t-p13-review-2311.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)**, 3090701 4.42 (12). | Airbnb > Reviews | comp-central / comp-west: comp medians 4.67 / 4.75; one P13 comp fell to 4.0 (12); ours unchanged | Not quantified | Corentin | 2026-12-22 |
| 34 | P06 P20 P05 | **t-airbnb-flex15-1611.** The "cancellation payout" angle is gone (t-p20-cxltext-1912 closed); the extra-15% question on P20 27 Dec-3 Jan stays; Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 3) | Corentin | 2026-12-22 |
| 35 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? P05 4-11 Jan 7-night card 0.765 (-10% vs Weekly policy). | Airbnb P05 > Discounts | channel §7, §9 | £221.88 / £220.80 per stay (carried) | Corentin | 2026-12-22 |
| 36 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 3 confirm the Smoobu last-minute rule (comp-west fit 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | channel §9: 3-10 Jan 7-night cards 0.765 (-10% vs Weekly policy) | about £87 per 5-night stay (carried) | Corentin | 2026-12-22 |
| 37 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, about 299 days): keep or remove. | PriceLabs > Vrbo 4438728 > Sync | pricelabs M5 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-22 |
| 38 | P01 Portfolio | **t-p01-1820block + t-comps.** P01's last managed night (20 Dec) lapses blocked; **retire the P01 comp set from 21 Dec** instead of replacing 1684834789445533643 (day 10). Replace P04 comp 985683261536682900 on 21 Dec if it still returns no price (day 3). | comps config | comp-east: P01 leaves management tonight; 985683261536682900 no price on 16 of 16 stays | Not quantified | Corentin / comp agents | 2026-12-21 |
| 39 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-p11-bcom-stack, t-p04-xmas-1711, a-reyhan-0912, a-reyhan-1312, a-reyhan-1512, a-reyhan-1712, a-reyhan-2011, t-seg-bcom-1112, t-p20-delivery:** carried questions (see JSON). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried | Not quantified | Corentin | 2026-12-22 |

**Carried medium items** (a-amenities, a-p04-monthly, a-p20-conversion, a-tidy, a-titles, t-comps, t-p05-0609, t-p13-commission, t-unmapped) are in the JSON with today's status.
- **a-tidy gains:** P06 Smoobu (£1,142) vs PriceLabs (£1,213) on 24-26 Dec with no push in between (cause NOT CHECKED); `booked_price` moved on 195 of 215 booked nights overnight; Smoobu pagination fault day 24; SEG / EW13 / EW19 still missing from `id_map` and `reservations.csv`; kpi_pack `forward_occ_30` starts tomorrow and counts blocked nights; `rate_leak_next_30` omits 3090701.

## Top 5 for today
1. **Tonight, four settings:** Scott Ellis 20 Dec is an unsellable orphan (19-21 Dec did not sell): **min 1 and 0% (£283 -> about £308)**. Arsenal tonight (N1 69% vs 52%): **EW13 20-23 Dec back to 0%**; **EW19 21 Dec to 0%, and min 1 if 20 Dec is still unsold at 23:00 London**. **P04 20-23 Dec to +2% (about £693 for the run) and 22-23 Dec min 3 (policy).**
2. **Reyhan's 19 Dec batch (a-reyhan-1912, two different IP addresses on one login, seventh day) explains the 21:06-21:09Z push wave; 8 of 10 saves deepen PriceLabs discounts (-£438).** Confirm or revert: P04 4-31 Jan -10% (to +5% on 4-18 Jan, 0% on 19-31 Jan), P20 3-7 Jan -5% (to 0%), SEG / EW cuts, three more P12 DSOs. **Recognise P11 23-25 Dec +5% (your darts +5%); a-reyhan-1812 is closed as superseded.** Ask who else uses the login.
3. **Decide the critical items:** P12 day 17 (52 open nights, £10,955; fourth post-handback override): close it everywhere or update `policy.handbacks.P12`. Close 1455 on 2-3 Jan now (day 51). Confirm or revert the P06 reopening (day 12) and refresh P06 (push 24 h old; Smoobu £1,142 vs PriceLabs £1,213). Read the Airbnb rules behind the 0.765 / 0.68 layers (day 52; the EW 0.68 is EW-only).
4. **Scott Ellis NYE: one call, lift 29 Dec-2 Jan from £3,190 to £3,391 (+6.3%)**; the 20% offer (29 Dec-3 Jan -£893.20) stays your separate call, do not stack. Test Booking.com on 29 Dec-2 Jan with 2 adults (Standard £3,046 expected). **t-p20-cxltext-1912 is closed: the "cancellation" text is Smoobu's standard Airbnb label; the P20 NYE stay is live.**
5. **Undo the PriceLabs discounts the comps reject:** P05 4-7 and 24-28 Jan to 0% (keep 21-23 Jan); P20 3-7 and 16-27 Jan to 0%; P11 January to 0% (29 of 29 nights under the market P50); P13 5-14 Jan to -2% / -3% and 15-20 Jan to 0% / -1% (twins distinct); turn off recency on SEG and the orphan / OBA cuts on EW13 (3 Jan at £151, card £108.72). Refresh day 33: FAIL 4/18.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - Tiers today (channel §4, §8; comp-west fits): **0.765** at lead 1-28 and on 7-night stays (a "Last-minute discount" line shows on some cards, not others); **0.900** to lead 57; **0.946** at 58 (visible Early booking 5.4%); **0.850** same day; **0.720 Scott Ellis and both Eagle Wharf flats** (0.800 same day); **0.680 paid on the EW long stays (EW-only layer)**; P13 28-night 0.750 (3064856, Monthly 25%) / 0.800 (3090701).
  - Owner net per £100 Smoobu (channel §10): Airbnb model £84.50; observed £76.05 / £71.83 / £64.64 / £60.84 at 0.900 / 0.850 / 0.765 / 0.720; EW long stays £57.46; Booking.com model £97.75; Direct model £90.00.
  - Target: **Airbnb 1.00x before visible discounts, and monthly stays at exactly 0.80, by 2026-12-23** (rows 3, 25, 36).
- **Engine-side discounts (your direction).** Overnight the engine alone took **£507** off SEG, EW13 and P04 open nights (£1,247 yesterday), and Reyhan's saves another **£438**. Live PriceLabs cuts: **-10% P04 20-21 Dec and 4-31 Jan, P12 20-22 Dec**; -8% SEG 19-20 Dec, EW19 19-21 Dec; -7% P04 22-23 Dec; -5% P04 24-31 Dec / 2-3 Jan, P20 3-7 / 16-27 Jan, P11 3-31 Jan, P05 4-7 / 12-31 Jan, P13 2-31 Jan, EW13 20-23 Dec, P12 January; -4% SEG 4 Jan-28 Feb; -3% P12 10-14 / 17-21 Jan; -2% SEG 1-2 Jan, February on P04 / P05 / P20; OBA Aggressive on 8 listings; recency ON (SEG, P11); orphan -20% on EW13. KPI: open-night price lost overnight with no edit (today £507). Target: only your recorded overrides, Market Driven bands and recency off by 2026-12-22 (rows 5, 7-9, 11-16).
- **Mid-term (28+ nights) pipeline.** EW sold 87 nights into N1's softest months (February -6.4 vs STLY). The same holes exist on **P04 4-18 Jan (15 open n, Barking January 8.5%), P11 3-18 Jan (16 n), P13 3-18 Jan (16 n), P20 16-18 Jan onward**. Play: once row 3 removes the EW-only 15% layer and row 18 sets P13 Monthly to 20%, keep the policy monthly 20% visible and add no PriceLabs cut on top. KPI: monthly stays paid at 0.80 x PriceLabs (today 0.68 on EW; synced P13 card 0.80). Target: one 28+ night stay on P04 or P11 by 2027-01-15. 91+ nights: NOT CHECKED (no listing set up for it).
- **Booking.com.** Since 24 Oct **35 bookings / 18 confirmed / 17 cancelled (continuing; 47.5% of £)**, unchanged; **no Booking.com booking since 15 Dec (5 days), none on an in-management flat since 8 Dec (12 days)**. Scott Ellis shows a room can drop off the property page while the calendar looks open; run the same rate-plan check on P11 (Booking.com only) and P13 (51% Booking.com). Target: cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 6, 26).
- **Distribution.** Nights offered that are not ours or not sellable: P12 20-27 Dec and 6 Jan onward on three channels (row 1); 1455 sells booked 2-3 Jan (row 2); P06 24-26 Dec if not confirmed (row 4); P04 22-24 Dec 2-night stay against the min-3 policy (row 8); **9 unsellable last nights of open runs** (row 17, new). Target 0 by 2026-12-21.
- **Airbnb monitoring (made 6-19 Dec vs 22 Nov-5 Dec, mapped; channel §12):** **5 / 39 n / £176.69 per n vs 8 / 26 / £204.03** - count -38%, nights +50%, £ per night -13.4%. **No Airbnb booking on any flat since 17 Dec; Scott Ellis none for 21 days; EW 4 vs 3 bookings, 98 vs 18 nights, £130.28 vs £153.84 per n (-15.3%).** Unsynced 1455 NOT CHECKED.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).** KPI: card vs like-for-like median. Today **SEG NYE P0 / -6% to -12% rated; EW13 Christmas P46-P59 wider, -3% to -18% kept; EW13 3 Jan card room £108.72; EW monthly sold at 0.68**. Target **-10% or better and no card under the floor by 2026-12-22** (rows 7, 9); then 3 reviews each by 2027-01-31 (ask after the December checkouts; EW13's next-7 is 14% vs 54%: comp-central reads it as a review gap, not a price gap).
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.81 (22) |
  | P13 3090701 / 3064856 | 4.42 (12) / 4.21 (14) | 4.75 (16) |
  | P06 | 4.36 (14) | 4.67 (35) |
  | P04 synced 1657 | 4.33 (12) | 4.83 (30) (unsynced 1455: 4.69 (26)) |
  | P05 | 4.74 (42) | 4.50 (17) |
  | P01 | 4.8 (5) | 4.82 (32.5) |
  | P20 | 5.0 (5) | 4.805 (18.5) |
  | Scott Ellis | 0 reviews | 4.88 (35) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.82 (35.5) |
  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - The -0.15 cap binds on P12, synced P04 and 3064856; 3090701 at -0.132; P06 at -0.124; **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its January DSOs go where they stay under the line (row 11).
  - Fixes: read and answer the recent reviews (row 33); map 1455 to keep its 26 reviews (row 2); review requests after the December stays (P13 15-22 Dec, P04 16-20 Dec, EW13 17-20 Dec, P06 17-24 Dec, P05 15-21 Dec, P11 19-22 Dec, P20 19-26 Dec). Target: P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.** P12 `recommend` fix-listing (comp P33, behind market). EW December gap is 0 reviews, not price (fix-listing 0%). P13 twin visibility rotates in search (cause NOT CHECKED); no lift / view amenity listed (a-amenities). P04 one listing, not two (row 2); P20 parking first photo and capacity (row 19); no "Free cancellation" pill on ours. **Weekend min stays:** P13 is not offered on any January Fri-Sun (min 3 on Fri-Sat; comp medians £207.50-£244.00) and SEG late-January 3-night stays hit min 4: your call (row 9 for SEG; P13 noted only, no row).
- **Gap fill and length of stay.**
  - **0 mapped orphan nights between bookings in the next 60.** **9 unsellable last nights** (row 17): SEG 20 Dec (tonight), EW19 21 Dec, P04 23 Dec (policy), P11 25 Dec, P06 26 Dec (numbers only), P20 7 Jan, SEG 2 Jan, P05 5 Feb, EW13 28 Dec (min 6). Min-1 gap fills already live: P05 21 / 29 Dec (gap-blockers £2,070 / £2,390), P20 26 Dec £514, EW19 30 Dec £354, EW13 3 Jan £151.
  - Min stay below policy: **P04 22-23 Dec min 2** (row 8). Min 4+ on open nights (pricelabs M4): P14 24, P04 18 (1-18 Feb), P20 12, SEG 12, P05 9, P13 6 each, EW13 3, P12 1. P11's profile default min 4 (read 19 Dec).
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). Target 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £57.46 on the EW Airbnb long stays. Every Airbnb card today (0.72-0.85) is at or below the Direct model, so direct must not be cheaper than that to stay rational (channel §10).
- **Event compression** (market §4-§5): **headline £0** (19 Dec 4 n / £57.6: P11 23-25 Dec now priced by Reyhan's +5%, 3 Jan by the engine); **all verified misses £73.2 over 12 nights** (19 Dec £176.2 over 19). Only two sit on nights the market actually compresses: **EW13 tonight £8.8 (Arsenal v Man Utd; row 7) and P13 3064856 14 Feb £6.9 (England v France)**. The rest are verified events without compression yet: P04 20-23 Dec £31.0, Cisco Live 9-11 Feb P20 £17.8 / P04 £8.7.
  - **Next (verified 20 Dec):** Darts R2 to 23 Dec, R3-R4 27-30 Dec, QF 1 Jan, SF 2 Jan 19:30, final 3 Jan 20:00; Disney On Ice 24 Dec-3 Jan; NYE (NW8 67.9% vs 50.4%, priced on SEG); Arsenal v Ipswich 2 Jan 15:00, v Brentford Tue 5 Jan (19:15 vs 19:30 conflict), v Newcastle 23 Jan; Hot Wheels O2 9-10 Jan; EAG360 12-14 Jan; **aespa O2 16 Jan (new; CW +8.3 vs STLY, priced)**; Source Fashion 19-21 Jan; MegaCon 23-24 Jan; Genomics 27-28 Jan; **Cisco Live 8-12 Feb (no CW compression yet)**; Eng v France 14 Feb; **half term 15-19 Feb (Mon-Wed 15-17 Feb under the fortnight on P05 / P11 / P13 / P20 / P04, £305 over 15 unit-nights; market suggests +5%, estimate)**; Eng v Italy 20 Feb; ExCeL motor shows 26-28 Feb; EPS / PA Show 3-4 Mar; **C2C at the O2 12-14 Mar and Eng v Scotland 13 Mar: CW 14.3% vs 5.9%, compression, priced**; London Book Fair 16-18 Mar; MOVE IT 19-21 Mar. UNVERIFIED, not used: Kasabian, Anirudh, Chinese New Year parade, Champions League dates; Disney Worlds Collide 15-16 vs 19-20 Feb (date conflict).
  - **Market flat overnight** (no period moved more than 2.3 points; P50s -£4.4 to +£1.9): every price move is Reyhan or the engine. Mile End weakest (Christmas-NYE -17.6 vs STLY), N1 February -6.4; Shepherd's Bush leads Christmas-NYE (+4.2 / +4.6); St John's Wood (+3.9) and Camden (+2.1) lead January; Barking January now -2.8.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (20 Nov-19 Dec, 14 units) | **38.3%** (161 n; 19 Dec 38.6%, 162 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£217.05** (19 Dec £215.55) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£83.20** (19 Dec £83.14) | £129 | 2026-12-31 |
| Revenue, last 30 | **£34,944.40** (161 n; window roll: 19 Nov out 7 n / £1,420.15, 19 Dec in 6 n / £1,444.94) | - | - |
| Last 365 | **2,316 n / £435,478.95** / 48.8%, ADR £188.03, RevPAR £91.78 (19 Dec 2,315 / £434,679.50) | - | - |
| Booked next 30 (Smoobu, occupancy.md) | **45.6%** (89/195, £24,284.40) handback-aware, 19 Dec 48.0% (94/196, £25,516.26); continuing **43.6% (98/225, £26,137.47)**; roll only | each unit at least market + 10 pts | 2026-12-22 |
| Booked next 60 (Smoobu) | **28.5%** (107/375, £28,493.44); continuing **26.7% (116/435, £30,346.51)** | at least market + 10 pts | 2026-12-22 |
| 7-day pickup, net | **+8 n / +£1,139.84** (19 Dec +15 / +£1,912.90; the P13 booking made 13 Dec left the window); 0 bookings since 19 Dec; unmapped +87 n / +£10,956.16 | at least 10 bookings a week, net positive | 2026-12-22 |
| P20 forward | **70.0% (21/30)** vs market 33% (27 Dec-3 Jan stay confirmed live by the label read) | 60%+ (met) at ADR not below P25 | 2026-12-22 |
| P13 forward | **46.7% (14/30)** vs market 34%; January P0-P71 | January 3-18 at least market + 10 pts | 2026-12-28 |
| P06 (reopened) | **12/15 = 80.0%** vs market 40%; open £1,142 (Smoobu); push 24 h old | decision recorded | 2026-12-20 |
| P11 forward | **36.7% (11/30), Soft**; January 29/29 under market P50 | at least market (37%) + 10 pts | 2026-12-22 |
| P04 forward | **36.7% (11/30), Soft** vs market 22% | 60%+ | 2026-12-22 |
| P05 forward | **66.7% (20/30)** vs 43% | 65%+ (met; hold) | 2026-12-22 |
| Scott Ellis forward (unmapped) | **80.0% (24/30)** vs NW8 39%; tonight an unsellable orphan (£283 min 2) | tonight min 1; NYE sold | 2026-12-20 |
| Lapsed unsold | 19 Dec: 1 mapped unit-night (P14 £565); unmapped SEG £403, EW19 £252. Tonight open: P04 £153, P14 £565; SEG £283 (orphan), EW13 £185, EW19 £213 | 0 avoidable | 2026-12-21 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -54.7% (30 d)** | decision recorded | 2026-12-20 |
| 18 Oct raised flats, net since rise | **+82 n / +£19,791.98 continuing (unchanged); +72 / +£17,749.88 handback-aware**; like-for-like +38 / +£9,794.21 (handback-aware), +48 / +£11,836.31 (continuing); P05 +27 / +£8,580.95; P06 +40 / +£9,301.44; P11 -3 / -£1,527.55; P12 +21 / +£3,681.84 continuing; unraised +70 / +£12,699.57 | positive without P05 | 2026-12-22 |
| Booking.com since 24 Oct | **35 / 18 / 17 continuing; 33 / 17 / 16 handback-aware** (unchanged); none since 15 Dec | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com markup applied | **NOT CHECKED (WAF); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-22 |
| Airbnb hidden layers | **£5,887.34 confirmed / £8,486.20 incl. estimates** (strict £5,753.80 / £8,486.20), day 52 | 1.00x before visible discounts; monthly at 0.80 | 2026-12-23 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-21 |
| Engine cuts with no edit (overnight) | **£507** (SEG -£282, EW13 -£167, P04 -£58; 19 Dec £1,247); Reyhan's saves -£438 | £0 (Market Driven, recency off) | 2026-12-22 |
| PriceLabs refresh | **t-pl-push-1811 day 33: strict 4/18 FAIL (twelfth night)**; P13 46 h 47 m without a push; P06 stale 24 h 01 m | rule decided; 3 clean mornings | 2026-12-21 |
| PriceLabs = Smoobu (mapped open nights) | **0 gaps on 14 listings (prices.csv)**; P06 24-26 Dec Smoobu live £1,142 vs £1,213 (NOT CHECKED); 3090701 / SEG / EW unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 15 open nights (5-19 Jan)** (16 yesterday); differ on 3-4 Jan | always different (policy) | 2026-12-21 |
| Unsellable nights (next 60) | **0 mapped orphans; 9 unsellable last nights** (pricelabs M4) | 0 outside policy | 2026-12-21 |
| Barking two-listing risk | **1455 sells booked 2-3 Jan** (2-4 / 3-5 / 2-5 Jan) + all January | 0 | 2026-12-20 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-22 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P0 / -6% to -12% rated; EW13 Christmas P46-P59 wider; EW13 3 Jan room £108.72 (< floor); EW monthly 0.68** | -10% or better; no card under the floor | 2026-12-22 |
| Missed compression | **headline £0** (19 Dec £57.6); all verified £73.2 / 12 n; on compressed nights £15.7 (EW13 tonight £8.8, P13 14 Feb £6.9) | under 5 nights and under £30 (met) | 2026-12-22 |
| Forecast hits (market) | 18 Jan 3 of 6 (17 Jan 4 of 6) | - | - |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-22; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74; comp medians 4.50-4.83; P20 5.0 (5); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Booking.com live:** NOT CHECKED (AWS WAF challenge 07:01:01Z; not retried, not bypassed). Why Scott Ellis dropped from the property page on 18 Dec, Standard vs Smoobu (+15%), promotions in force, plan minimums and fees all unverified. Source: Booking.com extranet > Room 1770470801 and rate plans (rows 6, 26, 27).
2. **P06 Smoobu vs PriceLabs on 24-26 Dec** (£1,142 live vs £1,213 in `prices.csv`, no push in between): cause NOT CHECKED. Source: Smoobu > Rates > 3288517 history; PriceLabs > 3288517 > Sync (row 4).
3. **Engine causes:** SEG -£282 per night (recency explains only 30 days), why the P13 OBA turned +10% on 3-4 Jan only, which EW13 3 Jan factor is new, P11 3 Jan +£26, the 17 Feb file-edge resets. Customizations for P05, P04, P12, P13, P20 and EW13 not read. Source: PriceLabs `get_listing_prices` with `reason`; Customizations (row 15).
4. **EW long stays:** Airbnb's breakdown of the 0.68 and the Smoobu Airbnb rules on 3593000 / 3593001 NOT CHECKED; a live EW 28-night card was not returned (capped results). `booked_price` moves after booking (195 of 215 nights overnight), so EW19 -£1,183.20 stays an estimate. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb (row 3).
5. **Airbnb layer (0.765 / 0.900) and P20's £150 Airbnb cleaning:** inferred from exact numeric fits, not seen. Source: Smoobu > Channel Manager > Airbnb > Default pricing rules (rows 3, 36).
6. **Unmapped units in the pack:** Scott Ellis, EW13 and EW19 are not in `id_map.json` or `reservations.csv`. Source: add them to `id_map` and the Smoobu export (a-tidy; row 7 setup #8).
7. **Refresh:** why the nightly wave skips live listings (eighth night); what triggers the unlogged daytime refreshes; why P13 went 46 h 47 m. Source: PriceLabs support (row 10).
8. **Login:** who was behind each of the two IP addresses on Reyhan's login: NOT CHECKED. Source: you / PriceLabs account users (row 5).
9. **P12:** owner agreement on the handback date; whether the public Vrbo page and Booking.com show 20-27 Dec open; whether Booking.com kept a fee on the 17 Dec cancellation: NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (rows 1, 26).
10. **1455:** closure of 20 Dec-1 Jan is inferred from search misses only (26th day). Source: Airbnb host 551951609 > 1455 calendar (row 2).
11. **Vrbo** (proxy refused, 403), **Agoda** (not tried) and **Direct** (no URL) NOT CHECKED; Vrbo +8% and Direct -10% unconfirmed. P11 positions use the list basis and the carried 0.763 ratio (estimate).
12. **Comps:** SEG rated n 1-3 on NYE (kept n 0); P20 26 Dec like-for-like n 0 (16th day); P11 Christmas kept n 2; P05 kept n 3-4 (median moved by composition); EW 30 Dec n 4 and 3 Jan kept n 1; P04 985683261536682900 no price (day 3); P01 set to retire. "Not returned = booked" is weak. P05 Valentine's not re-priced since 15 Dec. **SEG / EW rows exist twice in `comps.csv` (comp-central and comp-east); comp-central is primary.**
13. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace UNKNOWN except P12 (continuing), P11 and P13 (STLY incomplete) and P02.
14. **Tonight's prices:** `prices.csv` starts 21 Dec. P04, P12, EW13 and EW19 20 Dec prices after the saves come from the Smoobu live pull (occupancy, channel) or `final_price` (market), not PriceLabs reads; EW19 tonight was not pulled by market.
15. **Events:** search-result summaries from official domains only; no attendance figures. Fortnights around Christmas are thin (23-25 Dec on 3 nights; P04 20-23 Dec on 2). P15-P19 need the second-account keys (t-unmapped).
16. **Smoobu clock** (UTC vs CET): NOT RESOLVED; Smoobu times quoted as shown. Smoobu pagination fault day 24 (all affected records outside every window).
17. **Process note:** comp-central sent two read-only PriceLabs calls (`get_listing_prices` for SEG and EW13) in one message, against the one-call-per-message rule (rule slip, no data effect).

```json
{
 "scoreboard": {
  "note": "20 Dec 2026. Last 30 nights = 20 Nov-19 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 162 - 7 + 6 = 161; £34,919.60 - £1,420.15 + £1,444.94 = £34,944.39, pack £34,944.40, 1p rounding). Last 365 from kpi_pack portfolio_last365 (2,315 - 4 + 5 = 2,316; £434,679.50 - £536.11 + £1,335.55 = £435,478.94, pack £435,478.95). Forward and pickup from occupancy.md (live Smoobu 06:57Z, 20 Dec-18 Jan / 17 Feb), handback-aware per policy, continuing-P12 view alongside; kpi_pack forward_occ_30 starts 21 Dec, excludes tonight and counts blocked nights, so occupancy.md is used. No booking created, cancelled or repriced on any unit since 19 Dec. Scott Ellis and Eagle Wharf are unmapped and not counted. Hidden-layer ledger from channel.md (EW reference kept at 18 Dec). Refresh from pricelabs push table. Engine moves from pricelabs (prices.csv 19 vs 20 Dec). Missed compression from market §5. Booking.com live NOT CHECKED (WAF). RGI unknown: no comp occupancy.",
  "items": [
   {
    "label": "Occupancy last 30",
    "value": "38.3% (19 Dec 38.6%)"
   },
   {
    "label": "ADR last 30",
    "value": "£217.05 (19 Dec £215.55)"
   },
   {
    "label": "RevPAR last 30",
    "value": "£83.20 (19 Dec £83.14)"
   },
   {
    "label": "Revenue last 30",
    "value": "£34,944.40, 161 n (19 Nov out 7 n / £1,420.15; 19 Dec in 6 n / £1,444.94)"
   },
   {
    "label": "Last 365",
    "value": "2,316 n / £435,478.95 / 48.8% / ADR £188.03 / RevPAR £91.78"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "45.6% (89/195, £24,284.40; 19 Dec 48.0%, 94/196); continuing 43.6% (98/225, £26,137.47)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "28.5% (107/375, £28,493.44); continuing 26.7% (116/435, £30,346.51)"
   },
   {
    "label": "7-day pickup, net",
    "value": "+8 n / +£1,139.84 (P20 only; 19 Dec +15 / +£1,912.90); 0 bookings since 19 Dec; unmapped +87 n / +£10,956.16"
   },
   {
    "label": "18 Oct raised group, net",
    "value": "+82 n / +£19,791.98 continuing; +72 / +£17,749.88 handback-aware; unchanged"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "35 / 18 / 17 continuing; 33 / 17 / 16 handback-aware; none since 15 Dec"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£5,887.34 confirmed / £8,486.20 incl. estimates (day 52, unchanged)"
   },
   {
    "label": "Engine cuts overnight, no edit",
    "value": "£507 (SEG -£282, EW13 -£167, P04 -£58; 19 Dec £1,247); Reyhan's saves -£438"
   },
   {
    "label": "PriceLabs refresh",
    "value": "day 33: strict FAIL 4/18 (twelfth night); P13 46 h 47 m; P06 stale 24 h 01 m; PriceLabs = Smoobu 14/14 in prices.csv"
   },
   {
    "label": "Missed compression",
    "value": "headline £0 (19 Dec £57.6); all verified £73.2 / 12 n"
   },
   {
    "label": "Scott Ellis tonight",
    "value": "20 Dec orphan at min 2 (£283); 19-21 Dec unsold; Booking.com NOT CHECKED (WAF)"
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
    "value": "65 open (65 carried - 2 done + 2 new: a-reyhan-1912, t-gapfill-2012); 2 done (t-p20-cxltext-1912 explained, a-reyhan-1812 superseded)"
   }
  ]
 },
 "actions": [
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04",
   "priority": "critical",
   "title": "Day 52, not fixed; ledger unchanged £5,887.34 confirmed / £8,486.20 incl. estimates (strict £5,753.80 / £8,486.20); no Airbnb booking anywhere since 17 Dec. Every synced card 0.765 at lead 1-28 (P04 1657, P05, P06, P12, P13 x2, P20), 0.90 at 29-57, 0.946 at 58 (visible Early booking), cut-off 57/58. New: synced P13 3090701 28-night card carries Monthly 20% only (0.800), so the EW 0.68 layer is EW-only; comp-west fits P20 and P13 cards exactly to 0.765 / 0.900 + £150. Read the EW13 / EW19 / P20 8-16 Jan / P13 15-22 Dec breakdowns and the Smoobu Airbnb rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701; then remove the hidden 0.9 and the 15% last-minute rule and the EW-only 15% on 28+ nights; keep visible discounts; change nothing until read",
   "gbp": 5887.34
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 12, unconfirmed: Smoobu block still from 4 Jan 2027; confirm the reopening of 20 Dec-3 Jan (policy intentional_blocks P06) or revert; next 30 12/15 = 80.0% (£3,098.49); 24-26 Dec open (min 3/2/2) at Smoobu £1,142 vs PriceLabs £1,213 (cause NOT CHECKED); PriceLabs push 24 h 01 m old at 07:00Z (19 Dec 06:58:44Z): refresh 3288517; Airbnb 24-27 Dec room £873.62 = 0.765 x £1,142; comp-central P41 / -15% wider (numbers only)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 17, decide today: P12 still on sale after the handback: 51 open nights 21 Dec-18 Feb £10,727 (pricelabs) + tonight £228 = 52 n / £10,955 (54 n in Smoobu to 20 Feb; occupancy next 30 continuing 21 n / £4,534); Airbnb sells 14 of 17 stays (comp-east), 20-23 Dec room £585.65; Reyhan's fourth post-handback override 19 Dec 21:05-21:06Z (20-22 Dec -10% min 3; 10-14 and 17-21 Jan -3%, -£83; Vrbo copies); -£139 on open nights day-on-day; Booking.com NOT CHECKED; close everywhere from 20 Dec except 28 Dec-5 Jan, or update policy.handbacks.P12",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 51, not fixed: 1455 still sells 2-4 Jan (£226/n), 3-5 Jan (£210/n) and 2-5 Jan £599.41 incl. cleaning over the booked 27 Dec-4 Jan stay (channel 07:00:09Z, comp-east); closed 20 Dec-1 Jan (26th day; search miss only); ignores Reyhan's January -10% so asks +27% to +34% over 1657; close 2-3 Jan now, then block 24 Dec-4 Jan, then unlist/block and map to 3562176",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 20 Dec: check only: open the Airbnb guest breakdowns of P05 12-21 Jan (-£589.17 beyond the card), 6-11 Feb, 1 Feb night, P20 31 Jan-7 Feb (-£172.14) and 8-16 Jan (0.854, -£195.51), P06 27 Dec-4 Jan (-£368.36) and EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517; change nothing; £1,637.68 realised beyond the cards (partly estimates)",
   "gbp": 1637.68
  },
  {
   "id": "a-reyhan-1712",
   "status": "open",
   "prop": "P12 P11 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 20 Dec: superseded by Reyhan's 19 Dec saves (a-reyhan-1912): P04 20-21 Dec, SEG 19-20 Dec, EW13 20-23 Dec, EW19 19-21 Dec, P20 3-7 Jan; moot: P11 / P20 18 Dec. Still live, confirm or revert: P04 22-23 Dec -7% min 2 (policy min 3; +2% and min 3 proposed); EW13 3 Jan +10% min 1 (engine took it to £151, card room £108.72 < floor: +21% proposed); EW19 30 Dec +25% min 1 (£354, P75 wider: hold, recognise min 1); SEG 31 Dec +20% (NYE call +6.3% on the stay)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1812",
   "status": "done",
   "prop": "P12 P11",
   "priority": "high",
   "title": "Done 20 Dec (superseded by today's log): both live saves were overwritten by Reyhan on 19 Dec: P11 23-25 Dec -4% -> +5% min 2 at 21:06:30Z (recognised: matches darts_override_24oct; the -1% revert is withdrawn) and P12 20-22 Dec -8% -> -10% min 3 at 21:05:31Z (now in a-reyhan-1912 with the handback); P11 18 Dec item moot; the login question moves to a-reyhan-1912",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Updated 20 Dec: no new long stay; EW13 4 Jan-8 Feb (35 n, £4,251.36) and EW19 31 Dec-21 Feb (52 n, £6,704.80) unchanged; -£750.24 exact (18 Dec reference) / -£1,183.20 estimate; booked_price moved again on 195 of 215 booked nights (not booking-time). New: the synced P13 3090701 28-night card shows Monthly 20% only, so the extra 15% (0.68 = 0.80 x 0.85) is an EW-only setting (EW Special offer with a 15% monthly, or an EW last-minute rule that hits 28+ nights; estimate). Open both Airbnb breakdowns and the Smoobu Airbnb rules on 3593000 / 3593001",
   "gbp": 1933.44
  },
  {
   "id": "t-p20-cxltext-1912",
   "status": "done",
   "prop": "P20",
   "priority": "high",
   "title": "Done 20 Dec (explained by today's channel read): 'Cancellation Host Fee / Cancellation Payout' is Smoobu's standard Airbnb label on 141 of 141 Airbnb records (115 modification of booking, 2 reservation, 24 cancellation); the 'fee' is the 15.5% commission (£302.84 / £1,953.78); the 27 Dec-3 Jan record type is 'modification of booking' like the 115 live stays; comp-west: P20 absent from both NYE searches (consistent). Stay live: 7 n / £1,803.78 not at risk. Optional one-click check in the Airbnb host app",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1812",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Updated 20 Dec (Corentin's issue): 19-21 Dec did not sell on any channel (no reservation covers 19-20 Dec); 20 Dec is now a 1-night orphan at min 2 before the 21 Dec Airbnb arrival (£283 after Reyhan's -8% at 19 Dec 21:08:20Z; the min 1 advice was not applied): tonight set 20 Dec min 1, DSO -8% -> 0% (about £308; £308 x 0.800 = £246 upper bound). Booking.com NOT CHECKED (WAF 07:01:01Z); cause of the 18 Dec drop unknown. Next test 29 Dec-2 Jan, 2 adults: expected Standard £799 / £751 / £858 / £638 = £3,046 before promotions; then Room 1770470801 rate plans (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD), resend availability, Partner Support",
   "gbp": 246
  },
  {
   "id": "a-agoda-0112",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Unchanged 20 Dec: advice carried: before Agoda goes live with the 33% new-listing discount set a Smoobu Agoda markup of about +72% or at least +50%; agoda.com NOT CHECKED; not quantified",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Unchanged 20 Dec: since 24 Oct 35 / 18 / 17 continuing (cancelled 47.5% of £), 33 / 17 / 16 handback-aware; no Booking.com booking since 15 Dec (5 days) and none on an in-management flat since 8 Dec (12 days); send rate plans and reasons for the cancellations; P12 cancellation fee NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 20 Dec (P11 January): market: 29 of 29 open January nights under the mixed P50, 13 under P25, Camden January +2.1 vs STLY; comp-central 14 of 15 stays P0-P43 kept (-16% to -4%), recommend +5% = remove the -5% DSO; pricelabs: open average -44.1% vs P50: DSO 3-31 Jan -5% -> 0% (3-18 Jan £2,424 -> about £2,552; 19-31 Jan £2,232 -> about £2,350; +£246 list); gated by t-p11-block2029-2311; Booking.com discounts kept; (£128 x 0.763 x 0.367) + (£118 x 0.763 x 0.183) = £52 upper bound",
   "gbp": 52
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 19: Arsenal v Man Utd tonight (N1 69.0% vs 52.0%; EW13 £185 vs £193.8 fortnight); Reyhan cut EW13 20-23 Dec to -5% and EW19 19-21 Dec to -8% (19 Dec); comp-central fix-listing 0%, P46-P59 wider before and after: EW13 20-23 Dec -5% -> 0% min 2 kept (185/180/180/186 -> about 195/189/189/196), EW19 21 Dec -8% -> 0% (208 -> about 226) and min 1 if 20 Dec unsold at 23:00 London; EW13 3 Jan engine 208 -> 151 (orphan -20%, OBA -20%), card room £108.72 < £150 floor: DSO +10% -> +21% (about 166), Orphan factor off, OBA Market Driven; EW13 28 Dec min 6 -> 1 (gap fill); floor 150 -> 165; end the 20% offer (your call; cards £108.72-£146.00 under the floor); EW19 30 Dec £354 hold; EW13 24-26 Dec +5% confirm or revert; map as P21 / P22; DSOs £18 + offer £130 = £148 upper bound",
   "gbp": 148
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 20 Dec: Reyhan 19 Dec saved 20-21 Dec -10% min 3 and 4-31 Jan -10% min 3 (-£248); comp-east: 20-24 Dec ranges start at +5% to +16% (market P44-P45); 4-18 Jan 1657 P0-P25, -24% to -38% vs comp median, ranges start at +12% to +33%; 19-31 Jan ranges start at -2% to +2%; market under P50 28/28, under P25 11/28: 20-21 Dec -10% -> +2% (min 3 kept), 22-23 Dec -7% -> +2% and min 2 -> 3 (policy; confirm or revert) = 20-23 Dec £623 -> about £693; 4-18 Jan -10% -> +5% (£1,764 -> about £2,059); 19-31 Jan -10% -> 0% (£1,678 -> about £1,865); stated override: stop at +5% / 0% (Barking January 8.5%, -2.8 vs STLY; a comp fell again); £70 x 0.367 + £295 x 0.367 + £187 x 0.183 = £168 upper bound",
   "gbp": 168
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 20 Dec: no change proposed (your direction); only ask: extranet breakdown of 4-8 Dec, 25-27 Nov and 9-14 Dec (still £502.80 for 5 n)",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (comp-east 20 Dec): 20-22 Dec back to -5% min 2 (Reyhan's -10% min 3 not supported: 21-24 Dec band n 11 -6% to +10%; min 3 blocks the midweek stay); 21-24 / 23-26 / 25-28 Dec hold; 24-27 Dec about -8% (remove the 15 Dec +10% / +5%); 6-9 Jan about +8%; 8-11 Jan about +5%; 10-13 Jan hold to +5% (remove Reyhan's -3%); 15-18 Jan about +8%; from 18 Jan hold the room (Airbnb 28-day layer; remove the 17-21 Jan -3%); recommend fix-listing; not quantified",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Tenth day (comp-west): keep base 270 on both twins and record it; 250 not supported (10-13 Jan would be about £162, P22 / -7.0%; 5-7 Jan about £189, P33 / -12.6%; comps steady)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Updated 20 Dec: Reyhan set P11 23-25 Dec to exactly +5% (19 Dec 21:06:30Z), matching darts_override_24oct: record that the darts +5% covers 23-25 Dec and say whether it covers 3 Jan (now engine-priced 167, +£17.3 over its fortnight); carried: P20 base 350 -> 330 vs policy; P13 base 250 (Reyhan 24 Oct) not in policy",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 20 Dec: Reyhan 19 Dec 21:07:18Z cut 3-7 Jan -3% -> -5% (-£36); comp-west: 3-6 Jan P20 / -21.5%, -7.6% under the x0.85 line; 16-19 Jan P29 / -19.0%, -4.7% under; +5.3% supported; comps held: DSO 3-7 Jan -5% -> 0% (£1,135 -> about £1,195), 16-27 Jan -5% -> 0% (£2,668 -> about £2,809); 26 Dec £514 hold (+100% confirm; if unsold on 23 Dec, -5%); £60 x 0.765 x 0.700 + £141 x 0.900 x 0.467 = £91 upper bound",
   "gbp": 91
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Unchanged 20 Dec: still live: P05 21 / 29 Dec +300% min 1 (now £2,070 / £2,390; cards £1,583.55 / £1,828.35 room), P20 26 Dec +100% min 1 (£514; hold, -5% if unsold on 23 Dec); P12 24-25 Dec +10% live (with the handback)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Unchanged 20 Dec: remaining: P05 base 580 recognise and record",
   "gbp": null
  },
  {
   "id": "a-reyhan-1412",
   "status": "open",
   "prop": "P04 P05 P11 P12 P13 P20 P06 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 20 Dec, still live: P04 January now superseded by -10% (a-reyhan-1912); P05 4-7 Jan and 12-31 Jan -5% (comp-central narrowed today: revert on 4-7 Jan £1,649 -> £1,736 and 24-28 Jan £1,901 -> £2,001, inside the +9.6% line; keep -5% on 21-23 Jan, where removal gives +14% to +16%); £87 x 0.765 x 0.667 + £100 x 0.900 x 0.517 = £91; SEG 29-30 Dec +5% min 4 (NYE +6.3% call); EW13 January moot (booked)",
   "gbp": 91
  },
  {
   "id": "a-reyhan-1512",
   "status": "open",
   "prop": "P20 P13 P11 P04 EW19 P06 P12",
   "priority": "high",
   "title": "Unchanged 20 Dec: still live from 15 Dec: P20 28-30 Jan removal (recognised), P12 24-27 Dec premiums (with the handback), P06 24 Dec +5%, 25-26 Dec +10% min 2 (with a-p06-reopen-0912); P04 22-23 Dec min 2 (a-reyhan-1712)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 20 Dec: still live and not supported: P11 3-31 Jan -5% (to 0%, a-discount-cut); P13 5-7 / 10-14 Jan -5% (P33: 3064856 -2%, 3090701 -3%) and 15-20 Jan -5% (15-18 Jan P0 / -24.2%, under the quality line: 3064856 0%, 3090701 -1%); P13 3-4 Jan hold (engine OBA +10% took 3-6 Jan to P71); twins identical on 15 nights 5-19 Jan; SEG 1-2 Jan -2%; EW floors 150; (£40 + £36) x 0.765 x 0.467 + £19 x 0.900 x 0.233 = £31 (P13)",
   "gbp": 31
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Unchanged 20 Dec: confirm or revert SEG 4 Jan-28 Feb -4%, P12 21-25 Dec (handback); February -2% on P04 / P05 / P20; P14 565/565, P20 min 180, P05 21 / 29 Dec +300% min 1 (£2,070 / £2,390; gap-blockers); EW13 January moot (booked)",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Updated 20 Dec: the cancellation-payout angle is closed (t-p20-cxltext-1912: standard Smoobu label); identified extra 15% £318.33 on P20 27 Dec-3 Jan stays; open the reservation breakdowns; Flexible-test comparison overdue; inside a-airbnb-rules",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com WAF 07:01:01Z); screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 29 / 30 / 31 Dec / 1 Jan £799 / £751 / £858 / £638; P11 23 / 24 / 25 Dec £276 / £276 / £287; P20 26 Dec £592; P06 24 Dec £411; and the P11 9-14 Dec reservation price; about £136.02 room (estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 20 Dec: not verified (Booking.com WAF); confirm NR 3, Weekly 7, Monthly 28, NR Weekly 7 minimums are enforced on every flat; same screen as the Scott Ellis 29 Dec-2 Jan rate-plan check (t-seg-bcom-1812)",
   "gbp": null
  },
  {
   "id": "t-p01-1820block",
   "status": "open",
   "prop": "P01",
   "priority": "high",
   "title": "20 Dec: P01's last managed night (20 Dec) lapses blocked; no reopening possible after tonight; moot from 21 Dec (handback per policy); comp-east proposes retiring the P01 comp set (t-comps)",
   "gbp": null
  },
  {
   "id": "t-p04-xmas-1711",
   "status": "open",
   "prop": "P04 P13",
   "priority": "high",
   "title": "Updated 20 Dec: 24-27 Dec sold; 20-23 Dec open £623 (20-21 Dec -10% min 3, 22-23 Dec -7% min 2); +2% DSO and 22-23 Dec min 3 proposed (a-p04-dec-0912); 1657 still offers 22-24 Dec 2 n at £242.50; 1455 closed 20 Dec-1 Jan (search miss only)",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "29th day: 13-16 Feb 456/425/417/420 = £1,718 (engine flat overnight); stage 1 carried: DSO -2% -> +10% (about £1,928); no comp refresh since 15 Dec (P25 / -9% kept, supported card about £553, estimate); market: half-term Mon-Wed 15-17 Feb under the fortnight (P05 -£72.6); re-price comps; £210 x 1.000 x 0.88 x 0.517 = £96 (estimate, upper bound)",
   "gbp": 96
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 20 Dec: confirm Camden is not handed back and record it; gates the January DSO removal (a-discount-cut); 3-18 Jan 16 open nights",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 20 Dec: payout on cancelled 9-14 Dec and Standard terms NOT CHECKED; your call on stricter terms inside 14 days; no Booking.com discount touched",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 20 Dec: Booking.com 9-14 Dec stay: base £502.80 for 5 n; open the reservation for the 12-13 Dec price and any modification charge (extranet, WAF); about £345-£521 at stake (estimate, carried)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 20 Dec: Airbnb 28 Nov-1 Dec reduced after check-out (room £517.90 -> £210.07); possible clawback £260.30 (NOT VERIFIED); check Airbnb Earnings > Transaction history",
   "gbp": 260.3
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Still live 20 Dec: Airbnb 3064856 Monthly 25%: 3-31 Jan -£1,209.75 = 25.0% of £4,839, -£241.95 vs policy 20% per 28-night stay (none on the books); 3090701 at 20% (host side 0.800); set Monthly 20% on 1571600691689064213",
   "gbp": 241.95
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 20 Dec: delivery date (or cancelled) not given; update policy listing_facts.P20.block_20_21_nov",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 32: Airbnb capacity 6 (26-27 Dec at 6 search guests £583.21 incl. £40 extra guest; personCapacity 6) vs policy max 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 20 Dec: policy min stay ended 30 Nov; live: 3-7 Jan min 2 (Reyhan re-saved 19 Dec), 28-30 Jan min 2; 16-27 Jan min 3; 26 Dec min 1; 1-16 Feb min 4; 7 Jan is an unsellable last night (t-gapfill-2012); Corentin to state the rule and record it",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 20 Dec: unlogged engine cuts £507: SEG 4 Jan-16 Feb -£282 (Booking Recency ON default 5% -> 15%, OBA Market Driven; cuts reach beyond 30 days, per-night cause NOT CHECKED), EW13 -£167 (3 Jan 208 -> 151: Orphan Day -20% + OBA -20%), P04 February -£58; P05 slide stopped (+£4); P13 3-4 Jan OBA +10% (upward). Booking Recency off on SEG, P11, 3064856, 3090701; OBA Market Driven on 3166592, 3064196, 3064856, 3593000, 3593001, 3547481, 3562176, 3288517; Orphan factor off on EW; read P05, P04, P12, P13, P20, EW13 customizations; not quantified",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 33: strict rule FAIL twelfth night, 4/18 (P07/P10/P09/P01, all blocked; P02 / P08 / P05 missed by 63 s / 76 s / 5 s); nightly wave covered no live listing for the eighth night; P13 twins 46 h 47 m without a recorded push; P06 24 h 01 m stale at 07:00Z; P12/P11/P20/P04/SEG/EW pushed only by Reyhan's 19 Dec saves (32-37 h push-to-push); read-triggers-refresh not supported; decide the rule, raise with PriceLabs support",
   "gbp": null
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Offer day 29: every SEG card 0.72 x Smoobu + £165; 29 Dec-3 Jan £2,296.80 vs Smoobu £3,190 (-£893.20); 31 Dec-3 Jan -£516.04. NYE call (reconciled: comp-central +10%, comp-east +6% to +10% thin, market hold): lift 29 Dec-2 Jan to £3,391 (+6.3%): DSO 29-30 Dec +5% -> +11.6%, 31 Dec +20% -> +27.6%, 1-2 Jan -2% -> +4.2% (694/653/746/554/543 -> 738/694/793/589/577); cards P0 / -6% to -12% vs rated; engine +£106 overnight; +£201 x 0.720 x 0.800 = £116. Offer is Corentin's separate call (0.18 x £3,190 x 0.800 = £459), do not stack; January weekends blocked by min 4 (min 3 or keep); no SEG Airbnb booking for 21 days; confirm property, channels, capacity, cleaning, base 450; map",
   "gbp": 116
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 20 Dec: NOT CHECKED (WAF): Scott Ellis Booking.com 3-24 Jan, 21 n, £189.46/n all-in, P0 / -37% kept (survivor bias); which promotions stacked, intended on long stays? No Booking.com discount proposed for change",
   "gbp": null
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 20 Dec: free Airbnb fixes (lift P13/P04/P12; view/balcony; P20 parking in first photo); no Free cancellation pill on ours; P13 twin visibility rotates in search (today 3064856 returned on 10-13 Jan, 3090701 not; 3090701 missing 28-31 Jan, 3064856 16-19 Jan; why NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 20 Dec: deadline passed (20 Nov); no decision recorded: £1,000 hold / waiver / ID check; record in policy",
   "gbp": null
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 20 Dec: P04 £120, P06 £80, P20 +£40 at 6 search guests (26-27 Dec £583.21), P05 £20/night above 6, Eagle Wharf £15 per extra guest; confirm and record",
   "gbp": null
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 20 Dec: Booking.com Monthly-plan 28-night minimum not enforced on the 14-18 Nov stay; checked under t-bcom-minstay-1811 (NOT CHECKED, WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Updated 20 Dec: visible 12% early booking not in policy: yours, or 0%?; far-out cards 0.880; P05 4-11 Jan 7-night card 0.765 (-10% vs Weekly policy); cause NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Unchanged 20 Dec: 5.0 from 5 reviews (comp median 4.805 / 18.5); target 8 reviews by 31 Jan; parking first photo; capacity 6 (t-p20-guests-1911); review request after the 19-26 Dec stay",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 20 Dec: add Scott Ellis, EW13, EW19 (and a ref for 3090701) to id_map and the Smoobu export; Smoobu pagination fault day 24; booked_price moved on 195 of 215 booked nights overnight (rate_leak_* uses a moving reference); P06 24-26 Dec Smoobu live £1,142 vs prices.csv £1,213 with no push in between (cause NOT CHECKED); comps.csv holds SEG/EW rows from both comp-central and comp-east (comp-central primary); rate_leak_next_30 top level null and omits 3090701; forward_occ_30 counts blocked nights and starts tomorrow",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 20 Dec: titles for Barking and Camden; P05 Airbnb title change date NOT CHECKED; Eagle Wharf 13 / 19 own titles",
   "gbp": null
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Unchanged 20 Dec: P12 20-28 Dec cancelled (fee kept NOT CHECKED); carried: P11 9-14 Dec, P06 17-24 Dec, P12 7-15 Dec, 28 Dec-6 Jan, P11 4-8 Dec, P13 22-27 Dec, P11 25-27 Nov",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Unchanged 20 Dec: EW long stays commission £682.21 / £1,062.50 (15.5%); every Smoobu Airbnb record carries 15.5% as 'Cancellation Host Fee' (channel); P20 Airbnb 8-16 Jan 15.5% of room + cleaning; carried P11 9-14 Dec 18.0%; accept or challenge",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "20 Dec: no comp replaced (all pages live on every section); comp-east proposes retiring the P01 set from 21 Dec (P01 leaves management tonight) instead of replacing 1684834789445533643 (day 10); P04 985683261536682900 no price on 16 of 16 stays (day 3): replace on 21 Dec; P13 comp 1568189670839493789 rating 4.27 -> 4.0; SEG/EW priced by both comp-central and comp-east on the same ids (comp-central primary; no double-counting); comp-central sent two read-only calls in one message (rule slip); PriceLabs Competitor Listings not enabled, so RGI cannot be measured",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 20 Dec: Notting Hill Vrbo copy push on, last push 24 Feb 2026 (about 299 days), cause UNKNOWN; keep or remove (P02 blocked on purpose)",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 20 Dec: Barking 1657 Weekly 18% -> 15% (£244.33 realised, carried); Last-minute 15% on 1657 (shown as a card line on some dates): keep and record or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 20 Dec: St John's Wood 6-9 Nov paid 0.639x PL: send the price breakdown (same request as t-p05-0611feb-0412)",
   "gbp": null
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 20 Dec: long stay 10% from 5 nights live (11-16 Feb card -£220.80); keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 20 Dec: P06 4.36 (14) vs kept median 4.67 (35); q -0.124; review text NOT READ; answer it; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 20 Dec: Shepherd's Bush 12-16 Oct commission 26.3%: re-test on the room + cleaning basis",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Updated 20 Dec: long stay 10% on 5+ nights on both twins (3-10 Jan cards 0.765, -10% vs Weekly policy): keep and record, or 0%; comp-west fits 0.765 inside 28 days / 0.900 beyond on P13 and P20 (policy 21 Oct says -10% within 14 days): confirm under a-airbnb-rules",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 20 Dec: 3064856 4.21 (14) (q -0.15 cap); 3090701 4.42 (12) (q -0.132); comp median 4.75; one comp fell to 4.0 (12); review text NOT READ; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 8: every Scott Ellis Airbnb card = 0.72 (0.80 same day) x Smoobu + £165 per stay; £150 cleaning + £15, which fee NOT CHECKED; Booking.com cleaning £150; record it or revert",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Unchanged 20 Dec: connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "NEW: Reyhan's 19 Dec batch, 21:05:31-21:09:18Z, 14 log entries / 10 saves (+4 Vrbo copies), two different IP addresses on one login (seventh day); explains the 19 Dec 21:06-21:09Z push wave (each listing pushed 19-29 s after its save). 8 of 10 saves deepen PriceLabs discounts (-£438 on open nights). Confirm or revert: P04 20-21 Dec -7% -> -10% (min 3 recognised; price to +2%) and 4-31 Jan -10% min 3 (-£248; to +5% on 4-18 Jan, 0% on 19-31 Jan); P20 3-7 Jan -3% -> -5% (-£36; to 0%); SEG 19-20 Dec -2% -> -8% min 2 (20 Dec £283 orphan: min 1, 0%); EW13 20-23 Dec -2% -> -5% (-£54; to 0%); EW19 19-21 Dec -5% -> -8% (21 Dec to 0%); P12 20-22 Dec -10% min 3 and 10-14 / 17-21 Jan -3% (fourth post-handback override; with the handback). Recognise: P11 23-25 Dec -4% -> +5% min 2 (+£50; darts_override_24oct; review if unsold on 22 Dec). Ask who else uses the login. Reverts sized in a-p04-dec-0912, a-p20-dec-0212, t-seg-bcom-1812, a-eaglewharf-0212",
   "gbp": null
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "NEW: gap-fill rule: min stay 1 on the last open night of a run when the next night is a check-in (price unchanged): SEG 20 Dec (tonight), EW19 21 Dec (if 20 Dec unsold), EW13 28 Dec (min 6), P11 25 Dec, P20 7 Jan, SEG 2 Jan, P05 5 Feb; not on P04 (policy min 3; 23 Dec stays unsellable as an arrival), P06 (numbers only, 26 Dec) or P14; pricelabs M4: 9 unsellable last nights in the next 60; record the rule in policy.json; not quantified",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "No booking created, cancelled or repriced on any unit; forward change is window roll only",
   "evidence": "Smoobu 922-id union identical to 19 Dec; PriceLabs get_pms_reservations 0 rows; last 30 162 - 7 + 6 = 161 (38.3%, £34,944.40); next 30 handback-aware 94 - 6 + 1 = 89/195 = 45.6% (£24,284.40); continuing 98/225 = 43.6%; pickup +8 n / +£1,139.84"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "SEG",
   "title": "Scott Ellis 19 Dec lapsed unsold; 20 Dec is an orphan at min 2",
   "evidence": "no reservation covers 19-20 Dec; Smoobu 20 Dec £283 min 2, 21 Dec Airbnb arrival; next 30 24/30 = 80.0%"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P04 P12",
   "title": "Min stay 2 -> 3 overnight on P04 20-21 Dec and P12 20-22 Dec",
   "evidence": "Smoobu rates 19 vs 20 Dec; author identified by pricelabs as Reyhan's 19 Dec saves"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "SEG EW19",
   "title": "occupancy_next_7 rises are the window rolling, not bookings",
   "evidence": "SEG 0.57 -> 0.71, EW19 0.43 -> 0.57 reproduced exactly from Smoobu nights with PriceLabs' window starting the day before the snapshot; no new record"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "Portfolio",
   "title": "Refresh day 33: strict rule FAIL 4/18 (twelfth night); P13 46 h 47 m without a push",
   "evidence": "passes P07/P10/P09/P01 only (all blocked); P02 / P08 / P05 missed by 63 s / 76 s / 5 s; nightly wave covered no live listing for the eighth night; seven listings pushed only by Reyhan's saves (32-37 h push-to-push)"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P06",
   "title": "P06 push stale: 24 h 01 m at 07:00Z",
   "evidence": "last push 19 Dec 06:58:44Z; 24-26 Dec open 375/404/434 = £1,213 in prices.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 still on sale after the handback; Reyhan's fourth post-handback override",
   "evidence": "51 open nights 21 Dec-18 Feb £10,727 + tonight; 19 Dec 21:05-21:06Z: 20-22 Dec -10% min 3, 10-14 and 17-21 Jan -3% (-£83), Vrbo copies; -£139 day-on-day"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P04 P20 SEG EW13 EW19 P12 P11",
   "title": "Reyhan's 19 Dec batch explains the push wave; 8 of 10 saves deepen PriceLabs discounts",
   "evidence": "14 entries (10 saves + 4 Vrbo copies), 21:05:31-21:09:18Z, two different IP addresses on one login (seventh day); each listing pushed 19-29 s after its save; -£438 cuts (P04 -£253, P12 -£88, EW13 -£54, P20 -£36, EW19 -£7), +£50 P11"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P04",
   "title": "P04 22-23 Dec still min 2 against the min-3 policy",
   "evidence": "get_listing_date_overrides 3562176: 22-23 Dec -7% min 2 (Reyhan 17 Dec); 23 Dec unsellable arrival"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "SEG EW13 P04",
   "title": "Unlogged engine cuts £507; P05 stabilised",
   "evidence": "SEG 4 Jan-16 Feb -£282 (Booking Recency ON default, OBA Market Driven); EW13 -£167 incl. 3 Jan 208 -> 151 (orphan -20%, OBA -20%, DSO +10%); P04 February -£58; P05 Jan-Feb +£4"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Nine unsellable last nights of open runs",
   "evidence": "min stay longer than the open run: SEG 20 Dec, EW19 21 Dec, P04 23 Dec, P11 25 Dec, P06 26 Dec, P20 7 Jan, SEG 2 Jan, P05 5 Feb; EW13 28 Dec min 6"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P14",
   "title": "P14 60/60 open nights at the £565 minimum",
   "evidence": "special setup, numbers only; £33,900"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P20",
   "title": "P20 27 Dec-3 Jan cancellation text is Smoobu's standard Airbnb label (closed)",
   "evidence": "141 of 141 Airbnb records carry 'Cancellation Host Fee / Payout'; fee = 15.5% commission (£302.84 / £1,953.78); record type modification of booking"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG",
   "title": "Scott Ellis Special offer 20% day 29 on NYE",
   "evidence": "29 Dec-3 Jan £2,296.80 vs Smoobu £3,190 (-£893.20); 29 Dec-2 Jan -£741.16; 31 Dec-3 Jan -£516.04; no SEG Airbnb booking for 21 days"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "EW13 EW19",
   "title": "EW long stays at 0.68: the extra 15% layer is EW-only",
   "evidence": "synced P13 3090701 3-31 Jan 28-night card Monthly 20% only (0.800); EW13 -£750.24 exact, EW19 -£1,183.20 estimate; booked_price moved on 195 of 215 booked nights"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13",
   "title": "EW13 cards below the £150 floor; new low £108.72",
   "evidence": "3-4 Jan room £108.72 (Smoobu 151 x 0.72); 20-22 Dec £146.00/n, 20-23 Dec £145.33/n"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 still sells booked P04 nights (day 51)",
   "evidence": "2-5 Jan £599.41 incl. cleaning over the booked 2-3 Jan (07:00:09Z)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "3064856 Monthly 25% vs policy 20%",
   "evidence": "3-31 Jan -£1,209.75 = 25.0% of £4,839, -£241.95 vs 20%; twins now differ on 3-6 Jan cards (£423.04 vs £470.47)"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P06",
   "title": "P06 Smoobu live £1,142 vs PriceLabs £1,213 on 24-26 Dec",
   "evidence": "Airbnb 24-27 Dec room £873.62 = 0.765 x £1,142; occupancy Smoobu -£64 on 3 nights; no PriceLabs push since 19 Dec 06:58Z; cause NOT CHECKED"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P04",
   "title": "P04 January moved further under the market by Reyhan's -10%",
   "evidence": "28 open nights £3,690 -> £3,442; under mixed P50 28/28, under P25 11/28 (yday 5); Barking January 8.5% (-2.8 vs STLY): back to -5% at most"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P11",
   "title": "P11 January under the market on every open night while Camden is ahead of last year",
   "evidence": "29 of 29 under the mixed P50, 13 under P25; Camden January 23.0% (+2.1 vs STLY)"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "EW13",
   "title": "Arsenal v Man Utd tonight: N1 compressed, EW13 below its fortnight",
   "evidence": "N1 69.0% vs 52.0% (+8.2 vs STLY); EW13 £185 vs £193.8 (-£8.8)"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P11",
   "title": "Missed-compression headline closed (£57.6 -> £0)",
   "evidence": "P11 23-25 Dec +5% (Reyhan) and 3 Jan +£26 (engine); all verified misses £73.2 over 12 nights (19 Dec £176.2 over 19)"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 26 Dec a soft night priced over P90",
   "evidence": "CW 43.3% vs 51.9% (-10.3 vs STLY); £514 vs fortnight £299.5 (+£214.5); over mixed P90"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Forecasts 18 Jan hit 3 of 6",
   "evidence": "P13 168 / 168 and P20 227 hit; P11 -£4, P12 -£17 missed; P04 confounded by Reyhan's -10%"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 bookable on Airbnb on 14 of 17 stays, day 17; Reyhan's -10% min 3 not supported",
   "evidence": "21-24 Dec band n 11 -6% to +10%; min 3 blocks 20-22 and 22-24 Dec; 10-13 Jan comp n 6 -3% to +15%; card/room 1.02 inside 28 days vs 1.14-1.16 beyond; recommend fix-listing"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 January -10% deepens a P0-P25 position",
   "evidence": "4-18 Jan 1657 P0-P25, -24% to -38% vs comp median, ranges start at +12% to +33%; 19-31 Jan ranges -2% to +2%; 20-24 Dec ranges start at +5% to +16%; recommend +10% / +5%"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 sells 2-4 / 3-5 Jan over the booked stay",
   "evidence": "2-4 Jan £226/n, 3-5 Jan £210/n; 20 Dec-1 Jan not returned (26th day; not proof of closed)"
  },
  {
   "agent": "comp-east",
   "severity": "medium",
   "ref": "P01",
   "title": "Retire the P01 comp set",
   "evidence": "P01's last managed night is tonight; 1684834789445533643 not returned day 10"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG NYE still P0 vs rated comps; +10% supported; tonight unsellable",
   "evidence": "29 Dec-2 Jan £517.75 P0 / -6% (n 1); 31 Dec-3 Jan £497.33 P0 / -12% (n 3); band P9-P33; recommend(0.77, 0.39) +10%; 20 Dec orphan at min 2"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "P05 January: revert -5% on 4-7 and 24-31 Jan, keep on 21-23 Jan",
   "evidence": "4-7 Jan P33 / -0% kept; without -5%: 4-7 +3.9%, 24-27 +9.0%, 25-29 +7.5% (inside the +9.6% line); 21-24 +16.3%, 22-25 +14.4% (outside)"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "P11 Christmas P100 on the list basis after Reyhan's +5%; January -5% not supported",
   "evidence": "23-25 Dec P100 / +28% kept (n 2), +40% wider (n 13); January 14 of 15 stays P0-P43 kept; recommend +5% (+£245 list)"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "EW December: fix-listing 0%, no cut; EW13 3 Jan engine cut to £151",
   "evidence": "EW13 Christmas P46-P59 wider before and after; EW13 3 Jan reason orphan -20% + OBA -20%, card room £108.72, recommend +10%; EW19 tonight P50 / -19% kept; EW19 30 Dec P75 / +20% wider (n 4)"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "P20 3-7 Jan pushed further under the line by Reyhan's -5%",
   "evidence": "3-6 Jan P20 / -21.5%, -7.6% under the x0.85 line; 16-19 Jan P29 / -19.0%; +5.3% supported; P20 absent from NYE searches (consistent with booked)"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "P13 3-4 Jan rose by the engine (OBA +10%); 15-18 Jan at P0",
   "evidence": "3-6 Jan P33 -> P71; 15-18 Jan P0 / -24.2%, -10.8% / -12.7% under the quality line; 5-7 / 10-13 Jan P33 (+3%); card fits 0.765 / 0.900 + £150"
  }
 ],
 "top5": [
  "Tonight, four settings: Scott Ellis 20 Dec is an unsellable orphan (19-21 Dec did not sell): min 1 and 0% (£283 -> about £308). Arsenal tonight (N1 69% vs 52%): EW13 20-23 Dec back to 0%; EW19 21 Dec to 0%, and min 1 if 20 Dec is still unsold at 23:00 London. P04 20-23 Dec to +2% (about £693 for the run) and 22-23 Dec min 3 (policy).",
  "Reyhan's 19 Dec batch (a-reyhan-1912, two different IP addresses on one login, seventh day) explains the 21:06-21:09Z push wave; 8 of 10 saves deepen PriceLabs discounts (-£438). Confirm or revert: P04 4-31 Jan -10% (to +5% on 4-18 Jan, 0% on 19-31 Jan), P20 3-7 Jan -5% (to 0%), SEG / EW cuts, three more P12 DSOs. Recognise P11 23-25 Dec +5% (darts policy); a-reyhan-1812 closed as superseded. Ask who else uses the login.",
  "Decide the critical items: P12 day 17 (52 open nights, £10,955; fourth post-handback override): close it everywhere or update policy.handbacks.P12. Close 1455 on 2-3 Jan now (day 51). Confirm or revert the P06 reopening (day 12) and refresh P06 (push 24 h old; Smoobu £1,142 vs PriceLabs £1,213). Read the Airbnb rules behind the 0.765 / 0.68 layers (day 52; the EW 0.68 is EW-only).",
  "Scott Ellis NYE: one call, lift 29 Dec-2 Jan from £3,190 to £3,391 (+6.3%); the 20% offer (29 Dec-3 Jan -£893.20) stays a separate call, do not stack. Test Booking.com on 29 Dec-2 Jan with 2 adults (Standard £3,046 expected). t-p20-cxltext-1912 closed: the cancellation text is Smoobu's standard Airbnb label; the P20 NYE stay is live.",
  "Undo the PriceLabs discounts the comps reject: P05 4-7 and 24-28 Jan to 0% (keep 21-23 Jan); P20 3-7 and 16-27 Jan to 0%; P11 January to 0% (29 of 29 nights under the market P50); P13 5-14 Jan to -2% / -3% and 15-20 Jan to 0% / -1% (twins distinct); recency off on SEG and orphan / OBA cuts off on EW13 (3 Jan £151, card £108.72). Refresh day 33: FAIL 4/18."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Last managed night tonight, blocked; t-p01-1820block lapses (moot from 21 Dec); retire the P01 comp set"
  },
  {
   "ref": "P02",
   "change": "Intentional block; 19 Jan 156 -> 142, 28 Dec 183 -> 165 (numbers only); push missed 24 h by 63 s; Vrbo copy push on, last push 24 Feb 2026"
  },
  {
   "ref": "P03",
   "change": "Intentional block; 31 Dec 445 -> 429; Channex push 03:09:29Z"
  },
  {
   "ref": "P04",
   "change": "Reyhan 20-21 Dec -10% min 3 and 4-31 Jan -10% min 3 (-£248): confirm or revert (+2% / +5% / 0% proposed); 22-23 Dec still min 2 vs policy; January under P25 11/28; 1455 day 51 sells 2-5 Jan over a booked night; next 30 36.7%"
  },
  {
   "ref": "P05",
   "change": "Engine slide stopped (Jan-Feb +£4); revert -5% on 4-7 and 24-28 Jan, keep 21-23 Jan; Valentine's £1,718; next 30 66.7%"
  },
  {
   "ref": "P06",
   "change": "Push 24 h 01 m old; 24-26 Dec Smoobu £1,142 vs PriceLabs £1,213 (cause NOT CHECKED); next 30 80.0% (12/15); block from 4 Jan (day 12)"
  },
  {
   "ref": "P07",
   "change": "Intentional block; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; push missed 24 h by 76 s"
  },
  {
   "ref": "P09",
   "change": "Handed back; rating 5.0 (5); numbers only"
  },
  {
   "ref": "P10",
   "change": "Handed back"
  },
  {
   "ref": "P11",
   "change": "Reyhan 23-25 Dec -4% -> +5% (recognised, darts policy); engine 3 Jan 141 -> 167; January 29/29 under market P50 (revert -5%); next 30 36.7%"
  },
  {
   "ref": "P12",
   "change": "Day 17; Reyhan's fourth post-handback override (20-22 Dec -10% min 3; 10-14 / 17-21 Jan -3%); 52 open nights £10,955; continuing next 30 30.0%"
  },
  {
   "ref": "P13",
   "change": "Engine OBA +10% on 3-4 Jan (P33 -> P71; twins differ there); identical on 15 nights 5-19 Jan; 15-18 Jan P0; 46 h 47 m without a push; Monthly 25% gap -£241.95; next 30 46.7%"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 nights £565; 0 / 0 / 0% booked; P100; numbers only"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); reference comps £151-£168 (n 1-5)"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £157-£214"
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
   "change": "Reyhan 3-7 Jan -3% -> -5% (revert to 0%); 26 Dec £514 hold (-5% if unsold on 23 Dec); t-p20-cxltext-1912 closed (standard label); capacity 6 day 32; next 30 70.0%"
  },
  {
   "ref": "Scott Ellis",
   "change": "19-21 Dec unsold; 20 Dec orphan at min 2 (£283): min 1 tonight; engine 4 Jan-16 Feb -£282, NYE +£106 (£3,190 -> £3,391 proposed); offer day 29; no Airbnb booking 21 days; next 30 80.0%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "Reyhan 20-23 Dec -5% (to 0%, Arsenal tonight); engine 3 Jan 208 -> 151 (card room £108.72 < floor; +21% proposed); 28 Dec min 6 -> 1; next 30 66.7%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "Reyhan 19-21 Dec -8% (21 Dec to 0%; min 1 if 20 Dec unsold); 19 Dec lapsed; 30 Dec £354 hold; next 30 90.0%"
  }
 ],
 "base_review": [
  {
   "ref": "P01",
   "base": "253 / 253",
   "recommendation": "Off the agenda from 21 Dec",
   "reason": "last managed night tonight (blocked)"
  },
  {
   "ref": "P04",
   "base": "200 (your 220) / 200",
   "recommendation": "Confirm 200 and record, or revert to 220. Levers: DSOs and OBA",
   "reason": "36.7% vs 22%; January under P50 28/28, P25 11/28; recommend +10% / +5%; +14.9% vs 2-BR P50 £174"
  },
  {
   "ref": "P05",
   "base": "580 / Unavailable",
   "recommendation": "Hold 580 and record it; no further rise; lever is the -5% DSOs",
   "reason": "66.7% vs 43%; q +0.096; +1.8% vs 4-BR P50 £570"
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
   "base": "286 / 278",
   "recommendation": "Hold 286; the rec 278 cut is not supported",
   "reason": "36.7% vs 37%; January P0-P43, recommend +5%; -2.4% vs P50 £293; open average -44.1% vs P50"
  },
  {
   "ref": "P12",
   "base": "299 / 288",
   "recommendation": "Hold; handback decision first",
   "reason": "+45.1% vs 2-BR P50 £206; continuing 30.0% vs 36%; recommend fix-listing"
  },
  {
   "ref": "P13",
   "base": "270 / 250 (both)",
   "recommendation": "Keep 270 and record it (tenth day); 250 not supported",
   "reason": "46.7% vs 34%; at 250 10-13 Jan about £162 = P22 / -7.0%; +24.4% vs P50 £217"
  },
  {
   "ref": "P14",
   "base": "565 / -",
   "recommendation": "Numbers only",
   "reason": "0% vs 32%; 60 of 60 at £565; P100"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 331",
   "recommendation": "Conflict: confirm 350 or record 330; January lever is the DSOs",
   "reason": "70.0% vs 33%; January P20-P57; +32.0% vs P50 £250"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+15.7% vs 3-BR P50 £389; next 30 80.0%; NYE cards P0 rated"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 292",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs 1-BR P50 £174; next 30 66.7%; 0 reviews; PL rec within 1%"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs P50 £174; next 30 90.0%"
  }
 ]
}
```
