# Seeker Estates - Daily revenue report, 2026-12-19 (Saturday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them.**

**Inputs**
- `reports/2026-12-19/kpi_pack.json` and `kpi_summary.md` (headline last 30: 162 n / £34,919.60 / 38.6% / ADR £215.55 / RevPAR £83.14; 11 check lines failing, 10 yesterday).
- All seven sections in `reports/2026-12-19/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-18/daily-report.md` (yesterday), the dashboard action list (19 Dec, before this step: **63 open**), the full id list (188 ids), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Yesterday's snapshot `data/snapshots/2026-12-18/` is available today** (snapshots before 18 Dec are not), so the day-over-day figures are true file diffs: `reservations.csv` 19 Dec is byte-identical to 18 Dec (725 rows, occupancy); `prices.csv` 18 vs 19 Dec compared on the 20 Dec-16 Feb overlap (pricelabs, market, comp-central).
- The kpi_pack was built before the agents wrote today's `market.csv`, `comps.csv` and `channel_checks.csv` (`missing` lists all three as empty), so ARI, RGI and price percentiles are null in the pack. **The kpi_pack `forward_occ_30` runs 20 Dec-17 Jan (29 nights), leaves out tonight and counts blocked nights in the denominator. The forward rows on the scoreboard use occupancy.md (Smoobu 19 Dec-17 Jan / -16 Feb, live GET 06:57Z).**
- I made no PriceLabs, Smoobu or OTA call. Sizing uses `data/snapshots/2026-12-19/prices.csv` (20 Dec-17 Feb) and the sections. **PriceLabs = Smoobu on every open night of the 14 listings with a Smoobu column** (pricelabs M1; kpi_pack `sync_issues` empty). It cannot be checked for 3090701, Scott Ellis, EW13 and EW19 (no Smoobu column).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4 / 6" and "adults=" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- P02/P03/P07 blocks are intentional, so they get numbers only. **P06 is listed under `intentional_blocks` with no date; its Smoobu block still starts 4 Jan 2027, so 19 Dec-3 Jan counts as inventory and the reopening stays with you as "confirm or revert" (day 11).** P14 gets numbers only (special setup).
- P13 is one flat (3064856 + 3090701). **The two listings must differ slightly and never be identical. They are identical on 16 open nights today** (3-17 Jan and 17 Feb; pricelabs H3).
- **P04 is never open for fewer than 3 nights.** 20-23 Dec is still min 2 from Reyhan's 17 Dec save. That goes to you as "confirm or revert".
- Not raised again: the Booking.com +15% markup and derived plans (only whether +15% is live); Visibility Booster; 15% weekly / 20% monthly stay discounts (only gaps beyond them: the EW long stays pay 0.68, not 0.80); Booking.com promotion stacking (size only); P20 max 4 guests (the capacity-6 display stays confirm or revert); P11 darts +5% (`darts_override_24oct`: only whether Reyhan's edits conflict with it).
- **Handbacks: P08, P09, P10 out; P01 after 20 Dec. P12 after 13 Dec per policy, shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion. **Reyhan's edits that conflict with a standing decision or with the evidence go to you as "confirm or revert". The ones that follow the evidence are recognised as such** (section 2).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:** new price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night. Live price = Smoobu = PriceLabs `price` (`prices.csv` 19 Dec). Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`) as run by the comp sections. Any override is stated with its reason.

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** `data/snapshots/2026-12-18/` is back in the container; everything older is still gone. Every section diffed today's files against it. Night-level min stay changed on two cells only (16 Feb 4 -> 3 on P12 open and P06 blocked; occupancy, pricelabs).
2. **No booking anywhere since 18 Dec.** No booking was created, cancelled or repriced on any unit, mapped or unmapped (occupancy: Smoobu 922-record union identical to 18 Dec; PriceLabs `get_pms_reservations` 0 rows; channel `modifiedFrom` 18 Dec returns one record, see 3).
3. **One record touched, P20 Airbnb 27 Dec-3 Jan:** `modifiedAt` 18 Dec 15:03 (Smoobu), no field change in the payload (dates, £1,953.78 incl. cleaning, room £1,803.78, commission £302.84 unchanged). Its Smoobu price-details text reads "Cancellation Host Fee £302.84 / Cancellation Payout £1,650.94" while the record type and PriceLabs say booked (the same text was in yesterday's pull). **Status on Airbnb: NOT CHECKED** (section 11, row 7).
4. **PriceLabs `price` vs `user_price`.** comp-central: on SEG, `get_listing_prices` returns `price` (matches `prices.csv` and the live Airbnb cards to the pound) and `user_price` (still the pre-08:19Z 18 Dec values). **Every section used `price`:** pricelabs (`prices.csv` `pricelabs_price`, and flags `user_price` meaning NOT CHECKED, M1), channel and occupancy (Smoobu rates = `price`), market (`prices.csv` plus `final_price` for tonight), comp-east and comp-west (`prices.csv`). `user_price` is used nowhere in this report.
5. **Process:** every PriceLabs call went out read-only. **comp-east reports one slip: two read-only calls (`get_user_logs` and the P12 overrides) in one message**, against the one-call-per-message rule; no effect on data. All other calls went one per message (pricelabs 7, market 10, comp-west 7, comp-central 5, comp-east 6, occupancy 1, channel 1). No write, sync or refresh tool was used. **Booking.com live: refused by this session's permission check at about 07:00Z (channel); not bypassed.** Vrbo refused; Agoda not tried.
6. **IP count:** pricelabs, channel, market and the Reyhan entries in comp-central report **two different IP addresses on one login** for the 18 Dec batch (the P12 save from one, both P11 saves 23-33 s later from the other). No address is printed. **Sixth day running.**
7. **Read-triggers-refresh test: not supported** (pricelabs). The SEG reads at about 07:00Z on 18 Dec were followed by a SEG refresh at 08:19:37Z together with four listings that were not read. Today's test: whether P12, P11, P05 or SEG refresh outside the nightly wave after today's reads.
8. **`market.csv`:** pricelabs ran before market created today's file and used the 18 Dec file; market wrote `data/snapshots/2026-12-19/market.csv` (9 rows) later. **Base review uses today's file** (bedroom P50s moved -£4 to +£8).

## 1. Overnight: NO booking on any unit; Reyhan's 18 Dec batch; engine cuts

**Mapped and unmapped units: 0 created, 0 cancelled, 0 repriced** (occupancy, channel). The 7-day pickup is unchanged.

| Change | Detail | View |
|---|---|---|
| Reyhan, 18 Dec 12:27:05-12:27:38Z | 3 saves + Vrbo copies: P12 20-22 Dec -8%, P11 23-25 Dec -4%, P11 18 Dec +10% min 1 (section 2) | edits |
| PriceLabs engine, no log | **P05 -£595 (28/28 open nights down), SEG -£447 (29/30), P12 -£205 (45/50)**, EW13 -£91, P11 -£66, P04 -£63, P13 3064856 -£45, P20 -£15 (17 Jan +£24), EW19 +£35 (30 Dec 326 -> 356) | section 5 |
| P20 Airbnb 27 Dec-3 Jan | modified 18 Dec 15:03 (Smoobu), no field change; "Cancellation Payout" text on a booked record | NOT CHECKED (row 7) |
| 1455 (unsynced P04 copy) | no longer shows 19-21 Dec; still sells **2-5 Jan £599.41 over the booked 2-3 Jan** | row 2 |

- **18 Dec lapsed unsold: 3 mapped unit-nights, £991 list** (P11 £181 min 2, P14 £565, P20 £245 min 2; occupancy). The continuing view adds P12 £247. **Unmapped: Scott Ellis 18 Dec (£388) and EW19 18 Dec (£247) lapsed.** Market: realised P11 £55.9 and P20 £47.1 under the fortnight.
- **Tonight (19 Dec) open: 1 mapped unit-night, P14 £565 (min 4).** The continuing view adds P12 £261 (min 2; on Airbnb at a £421.60 room). P11 and P20 are in house, so yesterday's two unsellable nights are gone. **Unmapped: Scott Ellis open £403 (min 2; 19-21 Dec is the last stay in your 18-20 Dec window), EW19 open £252 (min 2; 19-21 Dec run £687)**; EW13 booked.
- **No orphan night between two mapped bookings in the next 60** (occupancy). Single bookable nights: P05 21 / 29 Dec (gap-blockers £2,045 / £2,575), P20 26 Dec £522. Exact-only: P06 24-26 Dec. Unmapped min-1 gap fills: EW19 30 Dec £356, EW13 3 Jan £208.

## 2. Reyhan's 18 Dec batch: 6 log entries, 3 saves (new id a-reyhan-1812)

**Source:** pricelabs (What changed, H1); channel §5, §14; market §2, §5; comp-east "What changed"; comp-central "Overnight". `get_user_logs` listing: **6 entries, all Reyhan, 18 Dec 12:27:05-12:27:38Z: 3 saves, each copied to the Vrbo copy.** Group and account logs: 0. No base, min or max change on any listing. **The saves came from two different IP addresses on one login** (sixth day). No entry between 18 Dec 07:00Z and 12:27Z or after 12:27:38Z. Pushes followed at 12:28:05Z (P12) and 12:28:14Z (P11).

**Login question (for you; no names or addresses needed): two different IP addresses on one login, the sixth day running. Does anyone else use Reyhan's PriceLabs login?** Who was behind each address: NOT CHECKED.

| Save (18 Dec, Z) | Listing | Edit (was) | Effect on open nights | Evidence | Verdict |
|---|---|---|---|---|---|
| 12:27:05 | **P12** (+Vrbo copy) | **20-22 Dec -8% min 2** (-5% min 2, 17 Dec 16:36:48Z) | 244 / 244 / 234 -> **235 / 236 / 230 (-£21)**; 20-27 Dec £2,132 -> £2,061 (-£71 incl. engine) | policy `handbacks.P12`; comp-east (continuing): 20-23 Dec band n 8, we are P25 / -15.4%, supported room 235-276 = **+1% to +18%**: "Reyhan's -8% not supported"; market Mile End 19-24 Dec 47.5% (-5.1 vs STLY) | **Conflict: third post-handback P12 override, and against the comps. Confirm or revert with the handback (row 1); if continuing, back to -5% (row 23)** |
| 12:27:28 | **P11** (+Vrbo copy) | **23-25 Dec -4% min 2** (-1% min 2, 16 Dec 21:41:37Z) | 233 / 230 / 236 -> **226 / 224 / 229 (-£20)**; list 23-25 £340.72 -> £333.25 | comp-central: 23-25 Dec **P67 / +2% kept (n 3) before and after**; `recommend` hold; market: 24 / 25 Dec under P50 by £50 / £56, missed compression on the darts block £57.6; channel: fills the 22/26 Dec gap | **Against your direction and not needed by the comps: revert to -1% (226 / 224 / 229 -> 233 / 231 / 236, +£21). Reconciliation below** |
| 12:27:38 | **P11** (+Vrbo copy) | **18 Dec +10% min 1** (-7% min 2, 17 Dec) | 18 Dec passed unsold (no reservation covers it) | yesterday's row 17 proposed min 1 on this night (1-night gap before the 19 Dec arrival) | **Min 1 follows the evidence (recognise); the +10% on a same-day night was not supported. Moot now** |

**P11 23-25 Dec, one call (three sections disagree): revert -4% to -1%.**
- market counts the block as missed compression (£57.6 total; about £20 of the +£27.9 overnight is this cut), but by its own caveat Camden is **not** compressed on 23 Dec (44.1% vs fortnight 56.1%, -3.8 vs STLY) and 25 Dec is soft (-13.4 vs STLY). So the market evidence says "no reason to cut" (we are under P50), not "raise".
- channel calls it a gap fill needing no action. The gap fill is the **min 2**, which was already set on 16 Dec at -1%. The extra -3 points do not change what can be booked.
- comp-central: P67 / +2% kept (n 3) before and after; `recommend` hold. The comps did not require it.
- **Call: revert to the 16 Dec level (-1%, min 2 kept).** It is a PriceLabs cut against your direction, the comps do not need it and the market puts the nights under P50. Whether `darts_override_24oct` (+5%) covers 23-25 Dec: NOT CHECKED (record question, row 19). Size: +£21 x 0.763 x 0.400 = **£6** (upper bound).

**P12 20-22 Dec -8% (comp-east, continuing view):** not supported (band P25, supported +1% to +18%). Handback-aware: moot. If you keep P12: **revert to -5% (235 / 236 / 230 -> about 243 / 244 / 237)**, inside the supported range (row 23).

**Status of Reyhan's 17 Dec batch (a-reyhan-1712), still live:** P04 20-23 Dec -7% min 2 (policy min 3; +10% supported); EW13 3 Jan +10% min 1 (card £149.76 < £150 floor); EW19 30 Dec +25% min 1 (now £356 after an engine +£30); EW19 17-21 Dec -5% and EW13 20-23 Dec -2% (no cut supported); SEG 19-20 Dec -2% min 2; SEG 31 Dec +20%. **Moot:** P11 and P20 18 Dec min 2 (night passed; P11 later set min 1 by Reyhan).

## 3. P12 Mile End: post-handback day 16, still on sale (CRITICAL)

**Source:** occupancy (P12); pricelabs C2; channel §5; comp-east Priority 1; market §1.

- **Policy: last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu still has no such block** (the 14 Dec 2026-29 Jun 2029 Blocked-channel record is still a cancellation). Day 16 undecided. Owner agreement NOT CHECKED.
- **Open inventory, three windows, one calendar (reconciled):**

| Section | Window | Open nights | £ (Smoobu = PriceLabs) |
|---|---|---|---|
| occupancy | next 30, 19 Dec-17 Jan | **21** = 19-27 Dec 9 n (£2,322) + 6-17 Jan 12 n (£2,366) | £4,688 |
| pricelabs | `prices.csv`, 20 Dec-17 Feb | **51** = 20-27 Dec 8 n (£2,061) + 6 Jan-17 Feb 43 n (£8,803) | £10,864 |
| channel | Smoobu rates, 19 Dec-20 Feb | **55** | £11,850 |

  - pricelabs + tonight (19 Dec, £261) = 52 n / £11,125; + 18-20 Feb (3 n, £725, outside the price file) = **55 n / £11,850 = channel, exact.** The 20-27 Dec £2,061 + tonight £261 = occupancy's £2,322, exact. **55 / £11,850 is used** (widest span).
- **On sale on Airbnb 1414703602412646285 tonight:** channel 19-21 Dec **£421.60 room** (0.850, lead 0), 20-27 Dec £1,349.44 (Weekly), 24-27 Dec £635.70; comp-east: bookable on 14 of 15 stays including tonight (card £547) and the whole 19-28 Dec gap (£2,124; the miss is 25-27 Dec at min 3). Vrbo copy pushed 18 Dec 12:27:53Z with the new DSO; public page NOT CHECKED. Booking.com NOT CHECKED (Smoobu open, so Standard most likely open: inference).
- **Engine: P12 -£205 overnight** (6-17 Jan -£8 to -£13 a night; 24-27 Dec 285 / 282 / 285 / 320 -> 275 / 275 / 281 / 297 with the DSOs unchanged). Cause NOT CHECKED.

| View | Next 30 (19 Dec-17 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (unchanged) | 9/60 = 15.0% | -12 n / -£2,383.01 / **-56.3%** (18 Dec -57.7%) | 19-27 Dec £2,322; 6-17 Jan £2,366 |

- **Decision (row 1, critical, day 16): (A) handed back:** close P12 everywhere **from tonight** except the booked 28 Dec-5 Jan: Smoobu > Calendar > 2699998 "Blocked channel"; Airbnb 1414703602412646285 > Calendar; Booking.com extranet > Mile End > Calendar; the Vrbo copy (stop its push in PriceLabs, close on Vrbo). Reyhan's P12 DSOs become moot. **(B) continuing:** update `policy.json handbacks.P12`, then row 23.
- **If continuing (comp-east):** 19-21 Dec thin (no call); **20-22 Dec back to -5%** (Reyhan's -8% not supported); 21-24 Dec hold to +5%; 22-24 Dec hold; **24-28 Dec about -7% to -8%** = remove the 15 Dec +10% (24-25 Dec) / +5% (26-27 Dec) premiums (275 / 275 / 281 / 297 -> about 250 / 250 / 268 / 283); **6-9 Jan about +8%** (the -5% DSO there is not supported); 10-17 Jan hold; **17-21 Jan about -10%** (band n 16-20 P67-P70). `recommend` 30 d / 60 d: fix-listing.
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 32): strict rule fails the eleventh night, 5/18

**Source:** pricelabs push table and C1.

| Listing | Push (Z) | Push-to-push | Age at 07:00Z | Trigger |
|---|---|---|---|---|
| P02 / P14 / P07 / P10 / P01 | 19 Dec 00:11:10-05:03:14 | 23 h 52 m-23 h 59 m 56 s | 1 h 57 m-6 h 49 m | nightly - **pass** (blocked or pinned) |
| **P09 / P08** | 19 Dec 05:09:09 / 05:35:18 | **24 h 01 m 10 s / 24 h 00 m 51 s** | 1 h 25-51 m | nightly - **fail by 70 s / 51 s** |
| P03 (Channex) | 19 Dec 03:13:46 | 24 h 01 m 33 s | 3 h 46 m | no log |
| **P05** | **19 Dec 06:44:34** | **47 h 27 m 37 s** (previous recorded 17 Dec 07:16:57Z) | 15 m | **no log; skipped 18 Dec** |
| P13 Vrbo copy | 19 Dec 06:28:28 | 44 h 47 m 59 s | 32 m | no log |
| **P06** | 18 Dec 07:20:23 | 23 h 54 m | 23 h 40 m (crosses 24 h at 07:20Z) | no log |
| **P13 3064856 / 3090701** | 18 Dec 07:42:32 / :31 | 23 h 17 m | 23 h 17 m (crosses at 07:42Z) | no log |
| **P20 / P04 / SEG / EW13 / EW19** | 18 Dec 08:19:33-52 | 15 h 38-41 m | 22 h 40 m (cross at 08:19Z) | **no log** (exactly the 17 Dec save set minus P11 / P12) |
| P12 / P11 | 18 Dec 12:28:05 / 12:28:14 | 19 h 50 m | 18 h 32 m | Reyhan's saves |

- **Strict rule (b): FAIL, eleventh night: 5/18 (P02, P14, P07, P10, P01).** All passes are blocked or pinned. **No listing with live demand has had a scheduled overnight push for seven nights.** Clean mornings: **0 of 3**.
- **P05 had no recorded push for 47 h 27 m** and its prices fell £595 on 28 open nights in that time (section 5). `last_date_pushed` keeps only the latest push, so all gaps are upper bounds.
- **Redefinition as written:** by age 18/18 (but P06, P13 x2, P20, P04, SEG, EW13, EW19 cross 24 h between 07:20Z and 08:20Z today unless refreshed); PriceLabs = Smoobu 14/14.
- **Recommendation (row 10, unchanged):** adopt the redefinition **with** a "refreshed since 00:00Z" clause; ask PriceLabs support (1) why the nightly wave (00:11-05:35Z) covers only blocked or pinned units plus P03, (2) what triggers the unlogged daytime refreshes (P06 07:20Z, P13 07:42Z, the five at 08:19Z, P05 06:44Z, P13 Vrbo 06:22Z / 06:28Z, P03 Channex 03:13Z), (3) why P05 skipped 18 Dec, (4) why the P02 Vrbo copy shows "Unavailable". Until answered: batch DSO edits before 00:00Z.

## 5. Engine moves overnight (not edits): what to check

**Source:** pricelabs H2, M7; market §2; comp-central "Overnight"; comp-west. **The market was flat:** bedroom P50s -£4 to +£8 (SEG +£8 is a compset change, n 146 -> 144); next-30 market occupancy -1 to +1 points; the only short-dated pickup was Camden / Mile End / Barking 19-24 Dec (+3.0 to +4.1 points). **No market move explains any of the cuts.** No DSO changed on P05, SEG or P12 (overrides read live).

| Listing | Move (open nights, `prices.csv` 18 vs 19 Dec) | Cause | Check |
|---|---|---|---|
| **P05** | **£15,956 -> £15,361 (-£595), 28/28 down**: 21-28 Jan -£24 to -£36 each; 2-5 and 11-16 Feb -£24 to -£29 each (Valentine's 13-16 Feb £1,821 -> £1,713); 21 Dec 2,056 -> 2,045; 29 Dec 2,628 -> 2,575 | **NOT CHECKED** (no `reason` pull; customizations not read). No push for 47 h, so two days of engine moves landed at once | PriceLabs > 3166592 > Customizations > Occupancy-based adjustment and Booking Recency Factor; `get_listing_prices` with `reason` on 21-28 Jan and 13-16 Feb |
| **SEG** | **£11,327 -> £10,880 (-£447), 29/30 down**: **2 Jan 608 -> 519**; 29 / 30 / 31 Dec 699 / 675 / 768 -> 668 / 644 / 732; 20 Dec 380 -> 367; 24 Jan-16 Feb -£5 to -£23 | **comp-central `reason`: Occupancy Based Adjustment -7% -> -11% on 29 Dec-1 Jan; 2 Jan +10% -> -11%** (yesterday's +10% came from 3 Jan being booked). Demand factors flat or up (+68 / +63 / +63 / +42 / +42%). pricelabs attributes it to "the engine": **the same thing, with comp-central naming the component.** Booking Recency also ON (20 days without an Airbnb booking) | 3588993 > Customizations > OBA profile; Booking Recency Factor off (row 18) |
| **P12** | **£10,840 -> £10,635 (-£205)**: 6-17 Jan -£8 to -£13; 24-27 Dec -£7 to -£23 (DSOs unchanged) | NOT CHECKED | moot if handed back (row 1) |
| P11 | -£66 (23-25 Dec save; 17 Jan 157 -> 148) | 17 Jan crossed the about-30-day edge | P11 settings read today (pricelabs H2): **OBA Aggressive** (within 15 days -30% at 10% occupancy; 16-30 days -20% to -10%; 31-60 days to -15%), **Booking Recency ON**, far-out +30% after 150 days. P11 open next 30 average **£164.33 vs 2-BR P50 £297 (-44.7%) with a base only -3.7% under P50: the stacked adjustments, not the base** |
| P04 / P13 / P20 | P04 17 Jan 138 -> 129; 3064856 173 -> 163; **P20 17 Jan 202 -> 226** | the about-30-day edge (inference; band table not read) | as row 18 |
| EW19 | 30 Dec 326 -> 356 (+£30; min 1 gap night) | engine | hold (comp-central P40 / 0% wider, n 5) |

- **Forecasts scored (market): 17 Jan 4 of 6** (P11 148, P04 129, both P13 twins 163 hit; P12 -£11 and P20 +£24 missed). The x0.94 step held a third time on P11, P04 and 3064856; **P20 moves up at the same edge** (+£23 on 16 Jan, +£24 on 17 Jan).
- **New forecasts (market, estimates), 18 Jan crossing tomorrow:** P11 153 -> about 144; P04 134 -> about 125; 3064856 177 -> about 167; 3090701 169; P12 202; P20 204 -> about 228.
- **Reading:** three listings lost £1,247 of open-night price overnight with no edit and no market move. Two of the three mechanisms are named (OBA on SEG; Aggressive OBA plus recency on P11), and they are the PriceLabs-side discounts you asked to cut. Row 18 turns them off.

## 6. Scott Ellis Gardens (3588993, unmapped): your Booking.com question tonight, and NYE

**Source:** occupancy; pricelabs H4, M7; channel §3, §4, §7; comp-central SEG; market §3a, §4.

**19-21 Dec on Booking.com (t-seg-bcom-1812): the last stay left in the window. Booking.com NOT CHECKED (live check refused today).**
- **18 Dec lapsed unsold** (no reservation on any channel covers it; the only nearby Blocked-channel record is 17-18 Dec, created 17 Dec 15:59 (Smoobu)).
- **Smoobu (06:57:05Z): 19 Dec £403 and 20 Dec £367, both open, min 2; 21-28 Dec booked** (Airbnb 21-26 and 26-29 Dec). So **19-21 Dec (2 nights, arrival today) is the only stay left**. PriceLabs agrees: `unbookable` 0, DSO 19-20 Dec -2% min 2 unchanged (pricelabs H4).
- **Airbnb 1823298025501355473 sells 19-21 Dec at search guests 2, 4 and 6: £781 total** (room £616.00 = 0.80 of Smoobu after the Special offer at lead 0, cleaning £165). 20-21 Dec alone is not offered (fits min 2). Smoobu availability, min stay and capacity are accepted downstream.
- **Expected Booking.com Standard** (ceil(Smoobu x 1.15), before promotions, cleaning £150 separate): **19 / 20 Dec £464 / £423 = £887**; NR £798.30; Weekly / Monthly cannot sell 2 nights. Booking.com works for this flat on other dates (3-24 Jan made 10 Dec, confirmed).
- **Price is not the blocker:** comp-central tonight **£390.50/n = P20 / -44% of the 3-bed band (£698, n 5)**, kept n 0, rated wider n 0; "the cheapest or second-cheapest 3-bed left". Market: NW8 tonight 64.2% (+8.2 vs STLY); 20 Dec 57.6% (+2.7), now £15 under the mixed P50. **Hold; no cut supported.** Revert Reyhan's -2% on 20 Dec (367 -> about 374), keep min 2.
- **New min-stay risk (comp-central):** if tonight does not sell, **20 Dec becomes a 1-night orphan before the 21 Dec check-in and min 2 makes it unsellable at any price.** Proposal: **if 19 Dec is still open at 23:00 London, set 20 Dec min stay 2 -> 1** (PriceLabs 3588993 > DSO 20 Dec). Setting it earlier would let a 20-21 Dec booking orphan tonight.
- **Your check list, in order (channel §3 plus yesterday's list; extranet screens or guest-side tests; I cannot reach Booking.com):**
  1. **Property page, 19-21 Dec, 2 adults.**
  2. If the room is dropped: **Rates & Availability > Calendar > Room 1770470801**, expand every rate plan (Standard, Non-refundable, Weekly, Monthly, NR Weekly) on 19 and 20 Dec: open/closed, min stay, min stay from arrival, max stay, **min advance reservation**, CTA/CTD (does Standard still hold the old min 3?).
  3. **Test 29 Dec-2 Jan** (open in Smoobu, min 4 / 4 / 3 / 2 / 2, lead 10, Standard £2,952 before promotions). If that works and 19-21 does not, the cause is **lead time / same-day cut-off**: Property > Policies (booking cut-off, request-to-book), or Partner Support.
  4. Name the "other open dates" that worked for you on 18 Dec.
  5. If nothing shows: Smoobu **resend availability** for 3588993, then **Booking.com Partner Support** with Room 1770470801 and the dates.
- At stake tonight: Booking.com Standard **£887** before promotions; Airbnb sells the same stay at a £616 room.

**NYE (29 Dec-2 Jan open, £3,084 = 668 / 644 / 732 / 521 / 519, min 4 / 4 / 3 / 2 / 2; yesterday £3,270):**

| Stay | Airbnb card /n (comp-central) | Rated wider (n) | 3-bed band incl. unrated (n) | Market (PriceLabs Nearby Listings, list) |
|---|---|---|---|---|
| 29 Dec-2 Jan | £503.00 (18 Dec £520.50) | **P0 / -9%** (£551, 1) | P12 / -31% (£734, 8) | room £2,565 vs P50 £2,211 / P75 £2,761 (stay) |
| 29 Dec-3 Jan | £477.20 | P0 / -12% (1) | P9 / -27% (11) | |
| 30 Dec-3 Jan | £476.25 | P0 / -14% (1) | P12 / -32% (8) | |
| **31 Dec-3 Jan** | **£480.33** (£510.33) | **P0 / -15% (£565, 3)** | P9 / -32% (11) | 31 Dec £732, under P90 £763 |
| 1-3 Jan | £457.00 | P0 / -7% (1) | P33 / -34% (6) | |

**SEG NYE, one call (pricelabs / comp-central / market disagree): +10% on 29 Dec-2 Jan (DSO), offer kept as your separate call.**
- **What fell:** pricelabs says "engine"; comp-central's `reason` pull names it: OBA -7% -> -11% (29 Dec-1 Jan) and 2 Jan +10% -> -11%. Same event; the OBA explanation is used.
- **Sources weighed:**
  - market: **over P75 on 5 of 5** (PriceLabs Nearby Listings, 3-bed, n 144; **list room price before Airbnb's 0.72 layer**). Big sample, but not what a guest pays: x0.72 the stay is £2,220 room, **at the market P50 (£2,211)**. NYE compression is real: NW8 31 Dec 67.9% vs fortnight 49.9%; 1-2 Jan +10.0 / +7.6 vs STLY.
  - comp-central: **guest-facing card incl. the 20% special offer**, cheapest rated listing on every NYE stay (rated n 1-3, thin) **and** P9-P33 / -27% to -34% of the full 3-bed band (n 6-11, larger, includes unrated). Two card-basis samples agree.
  - next 30 SEG 76.7% vs market 40%; no SEG Airbnb booking for 20 days (recency ON).
- **Call: card basis decides (like-for-like with what the guest compares), and the market agrees once its list price is taken through the 0.72 layer. +10%, capped by the thin rated n 1-3 and 0 reviews:** DSO **29-30 Dec +5% -> +15.5% (min 4 kept), 31 Dec +20% -> +32% (min 3 kept), 1-2 Jan -2% -> +7.8% (min 2 kept)** = 668 / 644 / 732 / 521 / 519 -> **735 / 708 / 805 / 573 / 571 (£3,084 -> £3,392)**. Cards land at about -7% to +1% vs rated wider, still -20% to -28% vs the band. This restores the overnight OBA cut "and then some" (comp-central). 31 Dec at £805 sits about £42 over market P90 on the list basis; on the card it is £523/n, under the rated median (stated, accepted).
- **The 20% Special offer (day 28) stays your call (row 9b):** every SEG card is 0.72 x Smoobu + £165 (0.80 same day); 29 Dec-3 Jan **£2,220.48 vs Smoobu £3,084 (-£863.52)**, 31 Dec-3 Jan -£496.16. **Do not stack:** if you end the offer, skip the +10% (ending it alone lifts the cards about 25% on the room part, past the rated median).
- Next 30 **23/0/7 = 76.7%, £5,397.33** (18 Dec 73.3%); next 60 48.3% (£6,491.24). +£15 per stay on the Airbnb card (t-seg-fee-1312, day 7).

## 7. P06 Marylebone: reopening still unconfirmed (CRITICAL, day 11)

**Source:** occupancy (P06); channel §10; comp-central P06; market §1.
- No Smoobu change; block still from **4 Jan 2027**. The Booking.com 17-24 Dec stay is in house.
- **Next 30: 13/16 = 81.2%, £3,351.86** (market 40%; roll only).
- **Open: 24-26 Dec 374 / 403 / 429 = £1,206** (min 3 / 2 / 2: exact-only). On Airbnb 24-27 Dec **£1,051.58 total (room £922.58 = 0.765)**.
- **Numbers only (policy):** comp-central 24-27 Dec card £370.67/n = **P32 / -14% wider** (n 19); 25-27 Dec P27 / -13% (n 15). Rating 4.36 (14).
- **Decision (row 4):** **(A) Confirm:** record in `policy.json intentional_blocks` (P06 blocked from 4 Jan 2027 only). **(B) Revert:** re-block 24-26 Dec in Smoobu (honour the booked stays) and remove the P06 DSOs.

## 8. P11 Camden: January under the market while Camden is ahead of last year

**Source:** occupancy (P11); comp-central P11; market §3b, §5; pricelabs H2, M7.
- **In house from 19 Dec; 18 Dec (£181) lapsed.** Open: 23-25 Dec (226 / 224 / 229, min 2; section 2) and 3-17 Jan (15 n, £2,279). Next 30 **12/30 = 40.0%, £3,341.05** (market 38%); Soft.
- **January (market): every open night under the mixed P50 (29 of 29), 12 under P25**, while Camden January market occupancy is **22.7%, +2.9 vs STLY** (the bedroom-matched gap is wider: 2-BR P50 £297 year-round). comp-central: **11 of 12 stays P17-P43 vs kept, -20% to 0%; `recommend(0.40, 0.38)` = +5% = removing the -5% DSO now on every night 2-31 Jan** (7 Dec and 16 Dec). pricelabs: open average £164.33 vs P50 £297 is the stacked OBA / recency, not the base.
- **Pace -19.3% (kpi_pack, kpi_summary -19%) is a STLY artefact, not used:** the 6-20 Jan 2026 Airbnb stay (14 n, £1,594.95) was booked on 19 Dec 2025, so its 12 nights to 17 Jan entered STLY today (+12 n / +£1,367.10). 18 Dec read +20.5%. P11's Smoobu history starts early Dec 2025; the class stays on forward occupancy (Soft).
- **Sized in row 15: DSO -5% -> 0% on 3-31 Jan** (3-16 Jan £2,131 -> £2,244; 17-31 Jan £2,552 -> £2,686; 3 Jan darts final 141 -> 148, market: £9.1 under the fortnight). Gated by t-p11-block2029-2311.
- **23-25 Dec:** revert Reyhan's -4% to -1% (section 2). Christmas list: 23-25 P67 / +2% kept, 23-26 P33 / -1%, 24-26 P50 / +17%; `recommend` hold.
- **Darts record (row 19):** the 18 Dec night is gone. Reyhan's last darts edit was +10% min 1 (seventh value on that night). Record `darts_override_24oct` as superseded or say which dates it covers.

## 9. P04 Barking: 1455 day 50 (still sells booked 2-3 Jan); January under P50 on 28 of 28

**Source:** comp-east Priority 2 and 1455; channel §6; market §3b, §4; occupancy.

| Open stay | Today | comp-east | Market | Sized here (row 13) |
|---|---|---|---|---|
| **20-23 Dec** | **159 / 158 / 157 / 160 = £634, -7% min 2** (Reyhan 17 Dec) | about **+10%** (22-24 Dec band n 3: +5% to +24%; 20-23 / 21-24 thin +12% to +37%); reverting -7% alone = +7.5% | P44-P46; Horse Show / Amr Diab £35.2 under the fortnight (Barking normal) | **DSO -7% -> +2% (£634 -> about £694, +9.7%). Min 2 -> 3: confirm or revert** (the 4-night gap still sells at min 3) |
| **4-7 Jan** | 125 / 125 / 121 / 121 (-6%) | comp P25 / -20.8% (n 4), band P29; **+7% to +26%** | P27 | **DSO -6% -> +5%** |
| **8-9 Jan** | 122 / 123 (-5%) | 9-12 Jan comp P0 / -25.7% (n 5); **+14% to +35%** | at or below P25 | **DSO -5% -> +5%** |
| **10-14 Jan** | 121 / 121 / 124 / 127 / 130 (-6%) | 11-14 Jan P0 / -23.5%; **+11% to +31%** | P26 | **DSO -6% -> +5%** |
| **15-16 Jan** | 133 / 132 (-5%) | 13-16 Jan P0 / -26.1%; **+15% to +35%** | P30 | **DSO -5% -> +5%** |
| 17-21 / 25-28 Jan | 129-140 | 18-21 Jan -10% to +6% (hold); 25-28 Jan -4% to +13% (hold to +5%) | P33-P35 | **hold** |

- **January sizing:** 4-16 Jan **£1,625 -> about £1,810 (+£185, +11.4%)**. **Stated override (unchanged):** positioning gives about +15% (4-7 Jan about +10%); I stop at +5% DSO (+10.5% to +11.7%) because **Barking January market occupancy is 8.2% (-0.8 vs STLY)** and comp 1577633201778145138 fell another £15-36/n overnight (£273 -> £189-211 -> £170-183 in two days), so the comp median n 3-5 is fragile. The band alone (n 14-17) still gives the same direction. Market: **under the mixed P50 on 28 of 28 open January nights, under P25 on 5**: "engine OBA, not the market".
- **1455 (unsynced, 4.69 from 26), day 50:** **no longer shows 19-21 Dec** (channel, comp-east; why NOT CHECKED: a block, cut-off or its own min stay; absence from search does not prove closed). **Still sells 2-4 Jan £452, 3-5 Jan £420 and 2-5 Jan £599.41 over the booked 27 Dec-4 Jan stay**; every January stay open (£449-£618). **Fix (row 2): close 2-3 Jan on 1455 now** (and 19 Dec if it is still open), then block 24 Dec-4 Jan, then unlist or block everything and map it to 3562176. Price is not the action.
- **Next 30: 12/30 = 40.0%, £1,531.14** (market 23%); Soft. `recommend` raise +10% (30 d) / +5% (60 d). Paid vs expected -18% on 9 nights (kpi_summary; expected uses a moving reference).

## 10. P13 Shepherd's Bush: twins identical on 16 nights; an Airbnb rule inferred at -15% within 28 days

**Source:** comp-west P13; pricelabs H3; channel §10; occupancy.
- **Sold 15 Dec-2 Jan; no booking change.** Next 30 **15/30 = 50.0%, £2,938.06** (market 35%); Soft (roll only). Pace +38.5% (STLY incomplete; not used).
- **Comp set:** 1016465248942791796 retired (not bookable in 60 days, inferred from 60 searches over 3 days); replaced by 1546299047990791016 (2 BR, sleeps 6, 4.47 (51), 0.79 km). Both the 11-id median and the 10 continuing ids are shown (comp-west).
- **January positioning (comp-west), comps held (max move 3%):**
  - **3-7 and 10-14 Jan: +3% (back to -2%), range 0% to +3%.** Both twins P30-P33.
  - **15-20 Jan: +5% (remove the 9 Dec -5%), range 0% to +8% - new today.** 15-18 Jan fell 4-5% overnight with flat comps to **P29 / -21.4%**, under the review-discounted line for the first time (-7.5% / -9.4%).
  - 21-27 Jan hold; 28-31 Jan hold (low confidence).
- **Airbnb rule (comp-west, inferred from an exact fit, setting not seen):** every P13 card is **0.90 x PriceLabs on nights more than 28 days out and 0.90 x 0.85 inside 28 days** (15-18 Jan: (168 + 170) x 0.765 + 163 x 0.90 = £405.3 vs £406 seen). That is the **old** Smoobu rule (Last-minute -15% within 28 days), which policy records as changed on 21 Oct to -10% within 14 days. Channel reads the same 0.765 as "hidden 0.9 x Last-minute 15%". **Same number; the attribution is inferred.** It goes into a-airbnb-rules (row 3) and t-p13-los5: open Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 > pricing rules.
- **Why the PriceLabs moves stand anyway:** P13 sells **51.4% on Booking.com** (occupancy booking profile), where the Airbnb rule does not apply and the Smoobu price is what goes out. comp-west asks to check the rule first; if the rule is a leftover and is removed, Airbnb cards rise about 15% inside 28 days and the +3% on 3-14 Jan becomes optional for Airbnb only.
- **Twins identical on 16 open nights (policy `twin_listings`):** 3-17 Jan and 17 Feb (pricelabs H3); channel cards **3-6 Jan £527.13 on both, 3-10 Jan £1,030.50 on both**; comp-west identical totals on 3-6, 5-7 and 15-18 Jan. **Fix in row 17:** 3064856 -5% -> -2% and 3090701 -5% -> -3% on 3-7 / 10-14 Jan; 3064856 -5% -> 0% and 3090701 -5% -> -1% on 15-20 Jan. The twins then differ by £1-£11 a night, both inside the supported range.
- **Airbnb 3064856 Monthly 25% vs policy 20%:** 3-31 Jan **-£1,201.75 = 25.0% of £4,807, -£240.35 vs 20%** (channel §10); 3090701 at 20% (row 22).
- **a-p13-base-0312: keep base 270 (ninth day)**; at 250, 3-6 Jan would be about £163 = P22 / -11% (comp-west).
- Twin visibility rotates in search (3064856 not returned on 10-13 / 16-19 Jan; 3090701 not returned on 28-31 Jan); cause NOT CHECKED.
- Missed compression 14 Feb (England v France): 3064856 £11.5, 3090701 £3.7 (not in the headline).

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **January -5% DSOs (4-7 and 12-31 Jan, Reyhan 14 Dec)** + **engine -£595** | 4-7 Jan 421 / 408 / 407 / 408 = £1,644; 21-28 Jan open £3,111 (12-20 and 29-31 booked); 21-28 Jan fell £24-£36 a night overnight | comp-central: 4-7 Jan card £380.33 = **P0 / -2% kept** (n 3); without the -5% about £396.93 = P67 / +2%; 21-24 about £447.11 (+5%), 24-27 about £417.63 (+9%), 25-29 about £410.86 (+7%) (estimates), all inside the **+9.6% quality line** (4.74 (42) vs 4.50 (17)); next 30 66.7% vs 44% | **Combined call (row 12): revert both -5% to 0% (4-7 Jan £1,644 -> £1,729; 21-28 Jan £3,111 -> £3,275) and read the P05 OBA / recency settings that took £595 overnight (row 18).** The -5% revert alone (+£249) recovers less than half the engine cut |
| P05 | Card factor | 21-29 Jan cards back to about 0.90 (yesterday 0.86) | comp-central | carried in a-p05-earlybird (cause NOT CHECKED) |
| P05 | Base 580 / recommended "Unavailable" | next 30 66.7% vs 44%; q +0.096; +1.2% vs 4-BR P50 £573 | | **Hold 580 and record it** |
| P05 | 21 / 29 Dec gap-blockers | **£2,045 / £2,575** (+300%, min 1); cards £1,564.42 / £1,969.87 room | market 2.6x P90 on 29 Dec; kept n 0 | confirm intent (a-reyhan-0912 / 2011) |
| P05 | Valentine's 13-16 Feb | **457 / 423 / 417 / 416 = £1,713** (18 Dec £1,821; engine -£108) | no comp refresh since 15 Dec (P25 / -9% kept, supported card about £553, estimate) | **Stage 1 carried: DSO -2% -> +10% (£1,713 -> about £1,923, +£210)** (row 14); re-price the comps |
| P20 | **3-7 Jan after Reyhan's -3%** | 232 / 242 / 237 / 230 / 230 = £1,171 | comp-west: 3-6 Jan **P20 / -18.9%, -4.6% under the x0.85 line**; 5-7 Jan P43 / -3.8%; **+3.1% supported** (range 0 to +10%); one comp (6488364) cut 3-6 Jan 28.8%, median moved only -0.9% | **-3% -> 0%: £1,206 (+£35)** (row 16) |
| P20 | 16-27 Jan | -5% (9 Dec), £2,645 open | 16-19 Jan P25 / -16.2%, on the line; 21-24 Jan P40 / -5.7%; **+5.3% supported** (range 0 to +5%); 17 Jan engine +£24 not yet pushed (last push 18 Dec 08:19Z) | **-5% -> 0%: about £2,785 (+£140)** (row 16) |
| P20 | 26 Dec | **£522** (+100%, min 1; was £539); Airbnb £549.33 total (room £399.33) | comp-west: like-for-like n 0 (15th day), wider P60 (n 15), **hold, low confidence**; market: **£110 over P90 (£412)**, "unlikely to sell" (estimate) | **hold; +100% confirm** (reconciled: card basis decides) |
| P20 | **27 Dec-3 Jan Airbnb record** | modified 18 Dec 15:03 (Smoobu), no field change; price-details text "Cancellation Host Fee £302.84 / Cancellation Payout £1,650.94"; record type and PriceLabs: booked | occupancy; channel §0 | **Confirm the stay is live on Airbnb (row 7). If not: P20 next 30 falls 7 n / £1,803.78 (73.3% -> 50.0%) and 27 Dec-2 Jan needs prices and min stays** |
| P20 | status / capacity | next 30 **73.3% (22/30)** vs 32%; rating 5.0 (5); capacity **6 (day 31)** vs policy 4 | channel §10: 26-27 Dec at 6 search guests £589.33 incl. **£40 extra guest** | confirm or revert capacity (row 21) |
| P01 | 19-20 Dec | **Blocked**, 212 / 184 = **£396** (last managed night 20 Dec) | comp-east band 19-21 Dec £327.75 (n 2); market P28; rating 4.8 (5) | last chance: reopen 19-21 Dec at min 2, or confirm (row 8) |
| P14 | all nights | **£565 = min = base**; 60 of 60 at the floor = £33,900 | **0% booked next 7 / 30 / 60** vs market 45 / 33 / 25%; **P100 on every stay, +75% to +128% vs kept** | **numbers only** |
| P02 / P03 / P07 | blocked | P02 below P25 on most dates (3 Jan 145 -> 132); P03 31 Dec 487 -> 445 (-8.6%); P07 market P60-P84 | intentional blocks | numbers only; P02 Vrbo copy still "Unavailable" (t-p02-vrbo) |
| P09 | handed back | rating 5.0 (5); q +0.15 | numbers only | off the agenda |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H4, M3; channel §1, §9, §12; market §3a, §4, §5; comp-central Eagle Wharf.

**No new long stay; the reference stays at 18 Dec (0.68)**

| Flat | Stay (Smoobu) | Room | Per night | Paid / 18 Dec `booked_price` | Today's `booked_price` | Gap vs policy 0.80 |
|---|---|---|---|---|---|---|
| **EW13** | 4 Jan-8 Feb, 35 n | £4,251.36 | £121.47 | **0.6800 of £6,252, to the penny** | **£8,248 (would read 0.515)** | **-£750.24, exact** |
| **EW19** | 31 Dec-21 Feb, 52 n | £6,704.80 | £128.94 | 0.68 (48 of 52 nights in the file) | 48 nights £8,951 -> £12,463 | -£1,183.20, estimate |

- **PriceLabs rewrote `booked_price` overnight** (channel §1): each booked EW night now carries the 18 Dec `price` for that night (4 Jan 165 -> 227, 5 Jan 166 -> 228, ...). **So `booked_price` is not a booking-time price.** The 18 Dec reference is kept because **0.6800 matched it to the penny on 35 nights**, which is strong evidence it was the price Airbnb used at booking; a ratio to a field that moves after booking (0.515 today, 0.52-0.53 in pricelabs H4) measures nothing. The EW19 estimate cannot be tightened (its last 4 nights were outside the 18 Dec file). The pack's `rate_leak_*` uses today's moving `booked_price` (it says so).
- **0.68 = 0.80 x 0.85**: policy monthly 20% plus one more 15% layer, most likely the Smoobu last-minute rule (estimate; Airbnb's breakdown not seen; the same 0.85 comp-west infers on P13). **Ledger unchanged: £5,887.34 confirmed / £8,486.20 incl. estimates** (day 51).
- What the stays do: EW13 next 30 **20/30 = 66.7%, £2,744.06**, next 60 68.3%; EW19 next 30 **26/30 = 86.7%, £3,653.97**, next 60 93.3% (occupancy). Market N1 February 15.0% (**-7.9 vs STLY**, the weakest cell).

**Arsenal v Man Utd, Sun 20 Dec 16:30 (Emirates): N1 compressed, both flats open below the fortnight**
- Market: **N1 64.8% vs fortnight 54.0% (+6.0 vs STLY, +10.8 points)**; **EW13 20 Dec £203 vs £213.7 (-£10.7); EW19 £220 vs £237.6 (-£17.6)**: PriceLabs does not price the match.
- comp-central: EW13 20-22 Dec card £219.50 = P50 / -27% kept (n 2), P53 / +2% wider; adults=4 £249.50 P30 / -18% wider. **EW19 tonight 19-21 Dec £264.00 = P50 / -13% kept and wider** (adults=4 P29 / -20%). Next 7: EW13 29% / EW19 43% vs 56%. `recommend` **fix-listing 0%: the gap is 0 reviews (vs 4.82 from 35.5), not price; no cut supported.**
- **Call (one, both sources): no event premium (0 reviews, next-7 behind), but remove Reyhan's December cuts, which sit right on the match:** **EW19 17-21 Dec -5% -> 0%** (20 / 21 Dec 220 / 215 -> about 232 / 226; 20 Dec then -£6 vs the fortnight) and **EW13 20-23 Dec -2% -> 0%** (203 / 198 / 199 / 203 -> about 207 / 202 / 203 / 207), min 2 kept. That closes most of the measured gap with evidence the comps accept (row 11).

**Open EW13 cards below the £150 floor (channel §9)**
- **EW13 20-22 Dec £144.36/n, 20-23 Dec £144.00/n, 3-4 Jan £149.76** (min 1 orphan, Reyhan +10%). Every EW card is 0.72 x Smoobu (hidden 0.9 x Special offer 20%).
- The PriceLabs floor (£150) applies to the nightly price before Airbnb's layers; it never binds (lowest open night to 16 Feb £198, EW13 21 Dec; comp-central). **Restoring £165 costs nothing in the window.** The cards go under £150 because of the offer layer: **the fix is the offer, not the floor.**

**Single nights and later:** EW19 30 Dec £356 (engine +£30), card £407 = **P40 / 0% wider (n 5)**: hold (at most +5%). EW13 3 Jan £208, card £300 = P92 / +40% wider (n 24): hold, min 1 recognised. EW13 28 Dec min 6 (cannot be an arrival: 29 Dec booked) -> min 2. EW13 8-11 Feb P25 / -19% kept, `recommend` +10% (51 days out; noted only).

**Recommended setup (row 11, a-eaglewharf-0212, day 18; nothing applied except Reyhan's own edits)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | Minimum price | **150** (Reyhan 16 Dec) | **165** on both (confirm or revert) | comp-central: never bound; lowest open night £198 |
| 2 | 20% Special offer | on (both) | **End** (your call; visible discount) | every EW card 0.72; EW13 cards £144.00-£149.76 < floor |
| 3 | Hidden Airbnb layers | 0.9 on short stays; **extra 15% on monthly stays (0.68)** | **Remove** on 3593000 / 3593001 (row 3) | channel §1, §9 |
| 4 | Occupancy profile | Aggressive | **Market Driven** on both (row 18) | carried |
| 5 | EW13 28 Dec | min 6 | **min 2** | 28 Dec cannot be an arrival |
| 6 | December DSOs | EW13 20-23 Dec -2%, 24-26 Dec +5%; **EW19 17-21 Dec -5%** | **0%** (min 2 kept); EW13 24-26 Dec: confirm or revert | comp-central fix-listing 0%; market Arsenal -£10.7 / -£17.6 |
| 7 | Gap nights | EW13 3 Jan +10% min 1; EW19 30 Dec +25% min 1 (now £356) | **hold price, recognise min 1** | comp-central P40-P92 wider |
| 8 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | pricelabs M4 |

## Base review

`base_price` changed on **no listing** (pricelabs, `listing_data.json` 18 vs 19 Dec). No min or max change. Base vs bedroom-matched P50 from **today's `market.csv`** (market §1; pricelabs M5 used the 18 Dec file because today's did not exist yet - the P50s differ by -£4 to +£8).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | blocked to the 20 Dec handback | **Hold; off the agenda** |
| P04 | **200 (your 220)** / 201 | 40.0% vs 23%; January under P50 28/28; `recommend` +10% / +5%; +14.9% vs 2-BR P50 £174 | **Confirm 200 and record, or revert to 220.** Levers: DSOs and OBA (rows 13, 18) |
| **P05** | **580** / **"Unavailable"** | 66.7% vs 44%; q +0.096; January P0-P75 under the +9.6% line; +1.2% vs 4-BR P50 £573 | **Hold 580 and record it. No further rise.** The levers are the -5% DSOs and the OBA (rows 12, 18) |
| P06 | 357 / 357 | reopening unconfirmed; q -0.124; -15.2% vs P50 £421 | **Hold** (numbers only) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 278 | 40.0% vs 38%; January P17-P43, `recommend` +5%; -3.7% vs P50 £297; open average -44.7% vs P50 (stacked adjustments) | **Hold 286**; the rec 278 cut is not supported |
| P12 | 299 / 288 | +45.1% vs 2-BR P50 £206; continuing 30.0% vs 36%; `recommend` fix-listing | **Hold; handback decision first** |
| **P13** | **270** / **250** (both) | 50.0% vs 35%; January P29-P33; +24.4% vs P50 £217 | **Keep 270 and record it (ninth day). 250 not supported** |
| P14 | **565** / **523** | 0% vs 33%; 60 of 60 at £565; P100 | **Numbers only** |
| P20 | 330 (your 350) / 331 | 73.3% vs 32%; January P20-P43; +32.0% vs P50 £250 | **Conflict: confirm 350 or record 330.** January lever is the DSOs (row 16) |
| Scott Ellis | 450 / 450 | +15.7% vs 3-BR P50 £389; next 30 76.7%; NYE card P0 (0.72 layer) | **Hold 450; record it** |
| Eagle Wharf 13 | 295 / Unavailable | +69.5% vs 1-BR P50 £174; next 30 66.7%; 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / Unavailable | +69.5% vs P50 £174; next 30 86.7% | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **P12 open inventory:** occupancy 21 n (next 30, £4,688) vs pricelabs 51 n / £10,864 (20 Dec-17 Feb) vs channel 55 n / £11,850 (19 Dec-20 Feb). **Same calendar, different spans:** 51 + tonight (£261) + 18-20 Feb (3 n, £725) = 55 / £11,850 exact. **55 used.**
2. **P11 23-25 Dec -4%:** market "missed compression, £57.6 on a darts block" vs channel "gap fill, no action" vs comp-central "P67 before and after, not required". **One call: revert to -1%.** Market's own caveat (23 Dec not compressed, 25 Dec -13.4 vs STLY) makes it a "do not cut" signal; the gap fill is the min 2 set on 16 Dec, not the -3 points (section 2).
3. **PriceLabs `price` vs `user_price`:** comp-central "cards match `price`, `user_price` lags". **Every section used `price`** (pricelabs `prices.csv`, channel / occupancy Smoobu, market `prices.csv` + `final_price`, comp-east / comp-west `prices.csv`). `user_price` unused.
4. **SEG NYE:** pricelabs "engine -£447" vs comp-central "OBA -7% -> -11%, 2 Jan +10% -> -11%": **same event, OBA named.** Market "over P75 on 5/5" (list, n 144, before the 0.72 layer) vs comp-central "cheapest rated on every stay" (card, rated n 1-3; band n 6-11 P9-P33): **card basis decides; x0.72 the market stay sits at P50. +10% DSO** (section 6). The offer is a separate call; do not stack.
5. **P05 January:** pricelabs H2 "engine -£595, check customizations" + comp-central "revert the -5% DSOs on 4-7 and 12-31 Jan": **combined in row 12 (revert the DSOs on the open nights 4-7 and 21-28 Jan) and row 18 (read and switch the OBA / recency that caused the -£595).**
6. **P12 20-22 Dec -8%:** comp-east "not supported (hold to +8%)" vs Reyhan's save. **Handback-aware: moot. Continuing: back to -5%** (row 23).
7. **EW paid ratio:** channel 0.68 (18 Dec `booked_price`) vs today's file 0.515 vs pricelabs H4 "about 0.52x". **0.68 used:** `booked_price` was rewritten to the 18 Dec nightly prices overnight, so only the 18 Dec reference is booking-time.
8. **EW Arsenal 20 Dec:** market "not priced for a compressed night (-£10.7 / -£17.6)" vs comp-central "fix-listing 0%, no cut". **One call: no premium; remove Reyhan's -5% / -2%** (inside both readings).
9. **P20 26 Dec:** market "£110 over P90, unlikely to sell" vs comp-west "wider P60 on the card, hold (like-for-like n 0, 15th day)". **Hold; card basis decides; +100% stays confirm or revert.**
10. **P11 pace:** kpi_summary "-19%" vs occupancy "STLY artefact (one 2025 stay entered STLY today)". **Not used; class on forward occupancy (Soft).**
11. **Scott Ellis window:** brief / channel "19-21 Dec" vs occupancy "19-20 Dec run". **Same stay:** nights 19 and 20 Dec, check-out 21 Dec.
12. **Missed compression £29.7 -> £57.6 (market):** about £20 is Reyhan's -4% on 23-25 Dec; the rest is the fortnight rising £2.7 (tonight now at `final_price` 270). Headline used with the caveat in conflict 2.
13. **P13 twins identical:** pricelabs "16 open nights" vs channel "3-6 / 3-10 Jan cards identical" vs comp-west "identical totals 3-6, 5-7, 15-18 Jan". **Same fact; pricelabs' 16 used.**
14. **P13 Airbnb factor:** channel "0.765 = hidden 0.9 x Last-minute 15%" vs comp-west "0.90 x 0.85 within 28 days = the old Smoobu -15% rule". **Same number; the setting is unseen.** Policy says it was changed on 21 Oct, so it is an unexplained gap: row 3.
15. **1455 tonight:** channel "no longer shows tonight" vs comp-east "absence does not prove closed". **Close 2-3 Jan now, and 19 Dec if still open.**
16. **P04 January size:** comp-east "+15% (4-7 Jan +10%)" vs my stated override "+5% DSO (+10.5% to +11.7%)". **+5% DSO used** (Barking January market 8.2%; a comp fell £15-36/n overnight, second day).
17. **Base vs market:** pricelabs M5 (18 Dec `market.csv`) vs market (19 Dec file). **Today's file used.**

## Executive summary

1. **Nothing sold or cancelled anywhere overnight.** Last 30 fell on the window roll only; next 30 handback-aware **48.0%** (94/196). Three flats lost **£1,247 of open-night price with no edit and no market move** (P05 -£595, SEG -£447, P12 -£205): the OBA / recency settings you asked to cut are doing it (SEG's OBA -7% -> -11% is named; P11 runs Aggressive OBA and recency).
2. **Scott Ellis 19-21 Dec is the last stay in your Booking.com window, and it is tonight.** Smoobu and PriceLabs have it open at min 2 (£403 / £367); Airbnb sells it (£781). Booking.com NOT CHECKED (live check refused). Your check list is in section 6; if tonight does not sell, set 20 Dec min 1 at 23:00 London or it becomes an unsellable orphan.
3. **Reyhan's 18 Dec batch (a-reyhan-1812; two different IP addresses on one login, sixth day):** P12 20-22 Dec cut again to -8% although handed back and not supported by the comps; P11 23-25 Dec -4% not needed (revert to -1%); P11 18 Dec min 1 followed yesterday's advice (night unsold).
4. **Still critical:** P12 day 16 (55 open nights, £11,850; Airbnb sells tonight); 1455 day 50 (2-3 Jan sellable over a booked stay); P06 day 11; hidden Airbnb layers day 51 (ledger £5,887.34 / £8,486.20). **New: the P20 27 Dec-3 Jan record carries a "Cancellation Payout" text while booked: confirm it is live (7 n / £1,803.78).**
5. **Refresh day 32: strict FAIL 5/18 (eleventh night); P05 went 47 h without a recorded push.**
6. **The comps still reject the PriceLabs discounts:** SEG NYE +10%; P05 January (revert -5%); P04 20-23 Dec and January; P20 January; P11 January (29 of 29 nights under the market P50 while Camden is +2.9 vs last year); P13 (+3% / +5%, twins made distinct).

**Last 30 nights (19 Nov-18 Dec, 14 units with Smoobu history):** occupancy **38.6%**, ADR **£215.55**, RevPAR **£83.14**, revenue **£34,919.60**, **162 nights** (kpi_pack `portfolio_last30`; 18 Dec: 39.3% / £213.58 / £83.91 / £35,240.62 / 165).
- Reconciliation (occupancy): **18 Nov out 7 n / £1,287.93** (P01 £152.13, P04 £127.08, P05 £458.77, P06 £214.20, P09 £102.71, P10 £105.96, P13 £127.08); **18 Dec in 4 n / £966.89** (P04 £109.39, P05 £493.69, P06 £253.37, P13 £110.44). 165 - 7 + 4 = 162; £35,240.62 - £1,287.93 + £966.89 = £34,919.58 (pack £34,919.60, 2p rounding).
- Last 365 (19 Dec 2025-18 Dec 2026): **2,315 n, £434,679.50**, occupancy 48.8%, ADR £187.77, RevPAR £91.61 (18 Dec 2,315 / £434,190.31; **18 Dec 2025 out 3 n / £368.31, 18 Dec 2026 in 3 n / £857.50**; exact).

**Next 30 (19 Dec-17 Jan), handback-aware: 48.0% booked (94/196), £25,516.26** (18 Dec 49.2%, 97/197). **Change = window roll only:** 18 Dec out (4 booked £966.89, 3 open lapsed); 17 Jan in with P05 booked (£213.08) and 5 open; 97 - 4 + 1 = 94; 197 - 7 + 6 = 196 (2p rounding). **Continuing: 45.6% (103/226), £27,369.33.**

**Next 60 (19 Dec-16 Feb), handback-aware: 113/376 = 30.1%, £29,938.39** (roll only). **Continuing: 122/436 = 28.0%, £31,791.46.**

**7-day pickup (made 13-19 Dec, to 06:57Z), net of cancellations: +15 n / +£1,912.90, unchanged** (gross 3 / 23 n / £3,411.23: P13 Airbnb 15-22 Dec 7 n / £773.06; P20 Airbnb 8-16 Jan 8 n / £1,139.84; P12 Booking.com 20-28 Dec 8 n / £1,498.33 made 15 Dec, cancelled 17 Dec). **Tomorrow, with no new booking, it drops to +8 n / +£1,139.84** (the P13 booking made 13 Dec leaves). Not in the portfolio: unmapped +87 n / +£10,956.16 (the two EW long stays; the EW13 17-20 Dec stay left the window).

## What changed since 18 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged today

Method unchanged (occupancy): stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp`; cumulative. All 725 rows matched. **No booking on any unit was made, changed or cancelled since 18 Dec 06:57Z.**

| Group | Net since the rise (19 Dec) | 18 Dec |
|---|---|---|
| **Raised group, continuing** | **+82 n / +£19,791.98** | +82 / +£19,791.98 (unchanged) |
| **Raised group, handback-aware** | **+72 n / +£17,749.88** | unchanged |
| Raised, like-for-like, handback-aware (excl. 7 P06 reopened-night stays, 34 n / £7,955.67) | +38 n / +£9,794.21 | unchanged |
| Raised, like-for-like, continuing | +48 n / +£11,836.31 | unchanged |
| Unraised (P02, P08, P10, P14, P20) | +70 n / +£12,699.57 (P20 +61 / +£11,497.97; P08 +9 / +£1,201.60) | unchanged |
| P04 (comparison) | +57 n / +£7,094.93 (made 92 / £12,304.22, cancelled 35 / £5,209.29) | unchanged |
| P13 (comparison) | +31 n / +£4,992.51 (made 48 / £7,953.31, cancelled 17 / £2,960.80) | unchanged |

| Ref | Net since 18 Oct (n / £) | Change vs 18 Dec | Note |
|---|---|---|---|
| P01 | 0 / £0 (made 3 / £720.90, cancelled 3 / £720.90) | none | handback after 20 Dec |
| **P05** | **+27 / +£8,580.95** (made 31 / £9,800.93, cancelled 4 / £1,219.98) | none | still no stay made at the 580 base |
| **P06** | **+40 / +£9,301.44 (like-for-like +6 / +£1,345.77)** | none | block from 4 Jan |
| P09 | -3 / -£244.70 | none | handed back |
| **P11** | **-3 / -£1,527.55** (made 43 / £7,464.59, cancelled 46 / £8,992.14) | none | |
| **P12** | **continuing +21 / +£3,681.84** (made 67 / £13,477.03, cancelled 46 / £9,795.19); handback-aware +11 / +£1,639.74 | none | |
| **Total (continuing)** | **+82 / +£19,791.98** | none | like-for-like +38 / +£9,794.21 (handback-aware), +48 / +£11,836.31 (continuing) |

- **Reading: hold the bases.** Nothing moved in the raised group for two days; samples are 1-22 bookings per unit.

### Per property
| Ref | Change since 18 Dec |
|---|---|
| P01 | 19-20 Dec blocked (212 / 184 = £396); last managed night 20 Dec; 18 Nov night left the last 30; pushed 05:03Z (numbers only) |
| P02 | Intentional block; 3 Jan 145 -> 132, 18 Jan 152 -> 140; pushed 00:11:10Z; Vrbo copy still "Unavailable" |
| P03 | Intentional block; 31 Dec 487 -> 445 (-8.6%); unlogged Channex push 03:13:46Z |
| P04 | No edit; 20-23 Dec £642 -> £634 (engine), -7% min 2 still live; 17 Jan 138 -> 129; January under P50 28/28; 1455 day 50 no longer shows 19-21 Dec but sells 2-5 Jan over a booked night; next 30 40.0% (roll) |
| P05 | **Engine -£595 on 28/28 open nights, no edit; no recorded push for 47 h 27 m (pushed 06:44:34Z)**; Valentine's £1,821 -> £1,713; -5% DSOs confirmed live (4-7, 12-31 Jan); next 30 66.7% |
| P06 | 18 Dec booked night left; 24-26 Dec £1,206 open (Airbnb £1,051.58); unlogged 07:20:23Z refresh; next 30 81.2% (13/16); block from 4 Jan (day 11) |
| P07 | Intentional block; numbers only; market P60-P84 |
| P08 | Handed back; pushed 05:35:18Z (missed 24 h by 51 s) |
| P09 | Handed back; pushed 05:09:09Z (missed 24 h by 70 s) |
| P10 | Handed back; 18 Nov night left the last 30 |
| P11 | **Reyhan 23-25 Dec -1% -> -4% min 2 (-£20) and 18 Dec +10% min 1 (unsold)**; in house from 19 Dec; January 29/29 under market P50; pace -19.3% is a STLY artefact; next 30 40.0% |
| P12 | Day 16; **Reyhan 20-22 Dec -5% -> -8% min 2 (-£21)**; engine -£205; Airbnb sells tonight (£421.60 room); 55 open nights £11,850; 16 Feb min 4 -> 3; continuing next 30 30.0% |
| P13 | No booking, no edit; unlogged 07:42Z refresh; **twins identical on 16 open nights (15 yesterday)**; 15-18 Jan cards -4% to -5% (Airbnb 28-day rule + engine); comp 1016465248942791796 replaced by 1546299047990791016; Monthly 25% gap -£240.35; next 30 50.0% |
| P14 | No edit; 60 of 60 at £565; 0 / 0 / 0% booked; P100; tonight open |
| P15 | Not connected (t-unmapped); reference comps 18-20 Jan £174.25 (n 6) |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £143-£238 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | No edit; in house from 19 Dec; 18 Dec lapsed (£245); 26 Dec 539 -> 522; 17 Jan 202 -> 226 (engine, not pushed); **27 Dec-3 Jan record modified 18 Dec 15:03 (Smoobu) with a cancellation-payout text (status NOT CHECKED)**; capacity 6 day 31; next 30 73.3% |
| Scott Ellis | 18 Dec lapsed unsold; 19-20 Dec open £403 / £367 min 2 (Airbnb £781; Booking.com NOT CHECKED); **engine -£447 (OBA -7% -> -11%; 2 Jan 608 -> 519)**; NYE £3,270 -> £3,084, cards -3.4% to -6.5%, still P0 rated; offer day 28; no Airbnb booking for 20 days; next 30 76.7% |
| Eagle Wharf 13 | No booking change; `booked_price` rewritten (£6,252 -> £8,248 on the 35 booked nights); engine -£91; open 20-28 Dec and 3 Jan; Arsenal 20 Dec -£10.7 vs fortnight; cards £144.00-£149.76 under the floor; next 30 66.7% |
| Eagle Wharf 19 | No booking change; 18 Dec lapsed (£247); 30 Dec 326 -> 356 (engine); tonight open £252; Arsenal 20 Dec -£17.6; next 30 86.7% |

### Open plan items: status today
| Item | Status 19 Dec (evidence) |
|---|---|
| a-p12-handback-0412 | **Day 16, undecided; 55 open nights / £11,850; Airbnb sells tonight; Reyhan edited it a third time (18 Dec 12:27:05Z)** |
| t-p04-doublebook | **Not fixed, day 50;** 1455 no longer shows tonight but sells 2-4 / 3-5 / 2-5 Jan over the booked 2-3 Jan |
| a-p06-reopen-0912 | **Day 11, unconfirmed;** 24-26 Dec £1,206 open |
| a-airbnb-rules | **Day 51; ledger £5,887.34 / £8,486.20 unchanged**; P13 0.85-within-28-days fit added (comp-west); EW reference kept at 18 Dec |
| **a-reyhan-1812 (new)** | Reyhan's 18 Dec batch: 6 entries / 3 saves, two different IP addresses on one login (section 2) |
| **t-p20-cxltext-1912 (new)** | P20 27 Dec-3 Jan Airbnb record: cancellation-payout text on a booked record; confirm live |
| a-reyhan-1712 | Updated in place: P11 / P20 18 Dec min 2 moot (night passed); the rest still live |
| t-seg-bcom-1812 | 18 Dec lapsed; 19-21 Dec last stay; Booking.com NOT CHECKED; 20 Dec orphan rule added |
| t-scott-ellis-2011 | Offer day 28; NYE +10% DSO is the call (section 6) |
| t-pl-1819dec-0412 | Updated: engine cuts P05 -£595 / SEG -£447 (OBA named) / P12 -£205; P11 Aggressive + recency read |
| t-pl-push-1811 | Day 32: strict 5/18 FAIL (eleventh night); P05 47 h 27 m |

**Closed today: 0.** No open item is fixed by today's data (the P11 / P20 18 Dec unsellable nights passed unsold; that is not a fix). **New today: 2 (a-reyhan-1812, t-p20-cxltext-1912; each checked: not in the id list).** No done, dismissed or dropped id reopened. **Open: 65.**

## Actions - 2026-12-19

**Ranking:** critical decisions and tonight's time-bound items first (P12, double booking, hidden layers, P06, Reyhan's batch, Scott Ellis tonight, the P20 record), then by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 19 Dec, handback-aware). Upper bounds; elasticity is not measured.
- Channel factors (channel §1, §11): Airbnb **0.765** at lead 1-28 (and 7-night stays), **0.900** at lead 29-57, **0.850** same day; Scott Ellis and Eagle Wharf **0.720** (0.800 same day). P11 (Booking.com only) **0.763** (last confirmed sale ratio, carried). P04 sells on both channels: booked share only. P05 Valentine's (lead 56+): 1.000 x 0.88 (visible Early booking, carried).
- Booked shares (occupancy 19 Dec): next 30 P04 0.400, P05 0.667, P11 0.400, P13 0.500, P20 0.733, Scott Ellis 0.767; next 60 P04 0.200, P05 0.533, P11 0.200, P13 0.250, P20 0.483. **Eagle Wharf December: next-7 shares 0.29 (EW13) / 0.43 (EW19)** (comp-central).

**Bounds** (`listings.csv` 19 Dec): P01 £120-650; P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-2,000; P20 £180-1,800; Scott Ellis £170-4,000; **Eagle Wharf £150-850 (row 11 asks to restore 165 first; every open EW night is £198+)**. **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P12 | **a-p12-handback-0412 (critical, day 16): decide today.** (A) Handed back: re-create the block on 2699998 **from tonight (19 Dec)** except the booked 28 Dec-5 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; stop the Vrbo copy (12038157); Reyhan's P12 DSOs become moot. (B) Continuing: update `policy.json handbacks.P12`, then row 23. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs Vrbo copy; `policy.json` | channel §5: **55 open nights, £11,850** (= pricelabs 51 / £10,864 + tonight + 18-20 Feb); Airbnb tonight **£421.60 room**, 20-27 Dec £1,349.44; comp-east 14 of 15 stays bookable; Reyhan 18 Dec 12:27:05Z -8% | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 next 30; open 19-27 Dec £2,322 | Corentin | 2026-12-19 |
| 2 | P04 | **t-p04-doublebook (critical, day 50). Close 2-3 Jan on 1455 now** (and 19 Dec if it is still open), then block 24 Dec-4 Jan, then unlist 1455 (or block every night) and map it to 3562176. | Airbnb host 551951609 > listing 1455876748739910219 > Calendar | channel §6 / comp-east: **2-4 Jan £452, 3-5 Jan £420, 2-5 Jan £599.41 bookable over the booked 27 Dec-4 Jan stay**; 19-21 Dec not returned (not proof of closed) | Not quantified (exposure: relocation on a booked stay) | Corentin | 2026-12-19 |
| 3 | P20 P13 P12 P05 P06 P04 EW SEG | **a-airbnb-rules (critical, day 51) + t-ew-longstay-1812.** (a) Read the Airbnb price breakdowns of EW13 4 Jan-8 Feb and EW19 31 Dec-21 Feb (which layer adds the extra 15%), P20 8-16 Jan and P13 15-22 Dec. (b) Read the Smoobu Airbnb Default pricing rules per apartment (3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3064856, 3090701, 3166592): **is "Last-minute -15% within 28 days" still set on P13** (policy says it became -10% within 14 days on 21 Oct)? (c) Then remove the hidden 0.9 and the 15% last-minute rule, and keep any last-minute rule off 28+ night stays. Keep visible discounts. Change nothing until read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §1: EW13 **0.6800 of the 18 Dec `booked_price` exactly (-£750.24)**, EW19 0.68 (-£1,183.20, estimate); every synced card 0.765 at lead 1-28; comp-west: P13 cards fit **0.90 x 0.85 inside 28 days** exactly (15-18 Jan £405.3 vs £406) | **Realised £5,887.34 confirmed; £8,486.20 incl. estimates** (unchanged) | Corentin | 2026-12-19 |
| 4 | P06 | **a-p06-reopen-0912 (critical, day 11): confirm the reopening of 19 Dec-3 Jan, or revert.** (A) Confirm: `policy.json intentional_blocks` P06 = from 4 Jan 2027 only. (B) Revert: re-block 24-26 Dec, honour booked stays, remove the P06 DSOs. | `policy.json`; Smoobu > Calendar > 3288517 | occupancy: block from 4 Jan; 13/16 = 81.2%, £3,351.86; 24-26 Dec £1,206 open; channel: Airbnb 24-27 Dec £1,051.58 | Not quantified (a decision). At stake: £1,206 open | Corentin | 2026-12-19 |
| 5 | P12 P11 | **a-reyhan-1812 (new): Reyhan's 18 Dec batch (6 entries / 3 saves, 12:27:05-12:27:38Z).** Confirm or revert: **P12 20-22 Dec -8% min 2** (handed back; comps say not supported); **P11 23-25 Dec -4% -> -1%** (revert: 226 / 224 / 229 -> 233 / 231 / 236, min 2 kept). Recognise: P11 18 Dec min 1 (followed yesterday's advice; +10% moot). **Ask: does anyone else use Reyhan's PriceLabs login? (two different IP addresses on one login, sixth day).** | PriceLabs 2699998 / 3064196 (+Vrbo copies) > DSO; PriceLabs account users | pricelabs H1; comp-east: P12 20-23 Dec band P25, supported +1% to +18%; comp-central: P11 23-25 P67 / +2% kept before and after, `recommend` hold; market: 24 / 25 Dec under P50 by £50 / £56, 23 Dec not compressed; channel: min 2 already filled the gap | P11 revert: +£21 x 0.763 x 0.400 = **£6** (upper bound). P12: moot if handed back | Corentin | 2026-12-19 |
| 6 | SEG | **t-seg-bcom-1812 (your question; tonight is the last stay).** Run the check list in section 6: (1) property page 19-21 Dec, 2 adults; (2) Room 1770470801, every rate plan on 19-20 Dec (open/closed, min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD); (3) test 29 Dec-2 Jan (lead time / cut-off); (4) name the dates that worked; (5) Smoobu resend availability, then Partner Support. **Price: hold; revert Reyhan's -2% on 20 Dec (367 -> 374), keep min 2. If 19 Dec is still open at 23:00 London: 20 Dec min stay 2 -> 1** (else it is an unsellable orphan before the 21 Dec check-in). | Booking.com extranet > Rates & Availability > Room 1770470801; Property > Policies; Smoobu > 3588993 > Booking.com; PriceLabs 3588993 > DSO 20 Dec | occupancy / channel §3: Smoobu 19-20 Dec open, min 2, £403 / £367, 21 Dec booked; Airbnb sells £781 (room £616); expected Standard £464 / £423 = £887; comp-central: P20 / -44% of the band, hold, no cut; 20 Dec orphan risk; market NW8 +8.2 vs STLY tonight | Not quantified (cause unknown). At stake tonight: Standard £887 before promotions; 20 Dec alone £367 x 0.800 = £294 if sold same day (upper bound) | Corentin | 2026-12-19 |
| 7 | P20 | **t-p20-cxltext-1912 (new): confirm the 27 Dec-3 Jan Airbnb stay is live.** Open the reservation on Airbnb and in Smoobu: why the price details read "Cancellation Host Fee £302.84 / Cancellation Payout £1,650.94" on a booked record modified 18 Dec 15:03 (Smoobu). If it is cancelled: reopen 27 Dec-2 Jan in Smoobu and set prices / min stays (the current DSOs set min 5-6 on those nights). Change nothing until read. | Airbnb host > Reservations; Smoobu > Bookings > 3547481 | occupancy: record type "modification of booking", room £1,803.78, commission £302.84, same text in the 18 Dec pull; PriceLabs shows 27 Dec-2 Jan booked; channel §0 | Not quantified. At stake: **7 n / £1,803.78 room** in P20 next 30 (73.3% -> 50.0% if cancelled) | Corentin | 2026-12-19 |
| 8 | P01 | **t-p01-1820block (last chance, tonight).** If the 19-20 Dec block was not intended: reopen **19-21 Dec at min 2** at today's prices **212 / 184 = £396**. Otherwise confirm; after 20 Dec P01 is handed back. | Smoobu > Calendar > Bowsprit Point; PriceLabs 3320302 | comp-east: band 19-21 Dec £327.75/n (n 2); market P28; rating 4.8 (5); occupancy: 19-20 Dec blocked, last managed night 20 Dec | £396 x 0.850 = **£337** (upper bound, same-day sale) | Corentin | 2026-12-19 |
| 9 | SEG | **(a) SEG NYE (t-scott-ellis-2011 + a-reyhan-1412 / 1712), the call: +10% on 29 Dec-2 Jan**: DSO **29-30 Dec +5% -> +15.5% (min 4 kept), 31 Dec +20% -> +32% (min 3 kept), 1-2 Jan -2% -> +7.8% (min 2 kept)** = 668 / 644 / 732 / 521 / 519 -> **735 / 708 / 805 / 573 / 571** (£3,084 -> £3,392). **(b) The 20% Special offer (day 28) is your separate call; do not stack** (if ended, skip (a)). Confirm property, channels, capacity, cleaning, base 450; map. | PriceLabs 3588993 > DSO; Airbnb 1823298025501355473 > Pricing > Discounts > Special offer | comp-central: cards **P0 vs rated wider on every NYE stay (-7% to -15%, n 1-3); P9-P33 / -27% to -34% of the band (n 6-11)**; `recommend` +10%; `reason`: OBA -7% -> -11%, 2 Jan +10% -> -11%; market: list over P75 (n 144) = P50 after the 0.72 layer; NW8 NYE 67.9% vs 49.9%; channel §4: 29 Dec-3 Jan -£863.52 vs Smoobu | (a) +£308 x 0.720 x 0.767 = **£170** (upper bound). (b) alternative, not additive: 0.18 x £3,084 x 0.767 = £426 | Corentin (Reyhan maps) | 2026-12-20 |
| 10 | Portfolio | **t-pl-push-1811 (high, day 32): decide the rule.** Adopt the redefinition **with** "refreshed since 00:00Z". Raise with PriceLabs support: the nightly wave covers only blocked / pinned units; unlogged daytime refreshes (P06 07:20Z, P13 07:42Z, P20 / P04 / SEG / EW13 / EW19 08:19Z, P05 06:44Z, P13 Vrbo 06:22-06:28Z) and P03 Channex 03:13Z; **why P05 skipped 18 Dec (47 h 27 m)**; P02 Vrbo "Unavailable". Until answered: batch DSO edits before 00:00Z. | `policy.json`; PriceLabs support | pricelabs C1: **strict FAIL 5/18 (eleventh night; P09 / P08 missed by 70 s / 51 s)**; no live listing pushed overnight for seven nights | Not quantified (gates every open night on 11 listings) | Corentin / Reyhan | 2026-12-20 |
| 11 | EW13 EW19 | **a-eaglewharf-0212 (day 18) + a-reyhan-1712 (EW).** **EW19 17-21 Dec DSO -5% -> 0%** (20 / 21 Dec 220 / 215 -> about 232 / 226); **EW13 20-23 Dec -2% -> 0%, min 2 kept** (203 / 198 / 199 / 203 -> about 207 / 202 / 203 / 207); **minimum price 150 -> 165 on both** (costs nothing); **end the 20% offer on both** (your call); EW13 28 Dec min 6 -> 2; gap nights (EW13 3 Jan, EW19 30 Dec): hold price, recognise min 1; EW13 24-26 Dec +5%: confirm or revert; OBA Market Driven. | PriceLabs 3593000 / 3593001 > Min price / DSO; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts | market: **Arsenal v Man Utd 20 Dec, N1 64.8% vs 54.0%; EW13 -£10.7, EW19 -£17.6 vs the fortnight**; comp-central: fix-listing 0%, no cut, EW19 tonight P50 / -13%, floor never binds (lowest open £198); channel §9: **EW13 cards £144.36 / £144.00 / £149.76 under the floor** (0.72) | DSOs: £23 x 0.72 x 0.43 + £16 x 0.72 x 0.29 = £10; offer: 0.18 x £2,249 x 0.29 + 0.18 x £791 x 0.43 = £179; **£189** (upper bound) | Corentin | 2026-12-20 |
| 12 | P05 | **a-reyhan-1412 (P05) + t-pl-1819dec-0412 (P05), combined: DSO 4-7 Jan -5% -> 0%** (421 / 408 / 407 / 408 -> **443 / 429 / 428 / 429**, £1,644 -> £1,729) **and 21-28 Jan -5% -> 0%** (£3,111 -> £3,275; e.g. 21 Jan 393 -> 414, 25 Jan 364 -> 383). Booked 12-20 / 29-31 Jan unaffected. Then read why P05 fell £595 overnight (row 18). Base 580: hold and record. | PriceLabs 3166592 > DSO; > Customizations | comp-central: 4-7 Jan **P0 / -2% kept**; without the -5%: P67 / +2% (4-7), +5% (21-24), +9% (24-27), +7% (25-29), all under the **+9.6% quality line**; `recommend` +19.6%; pricelabs H2: **-£595 on 28/28, no DSO change** | £85 x 0.765 x 0.667 + £164 x 0.900 x 0.533 = **£122** (upper bound) | Corentin | 2026-12-20 |
| 13 | P04 | **a-p04-dec-0912 + a-reyhan-1712 (P04).** (a) **20-23 Dec: DSO -7% -> +2%** (159 / 158 / 157 / 160 -> about **174 / 173 / 172 / 175**; £634 -> £694); **min stay 2 -> 3** (confirm or revert; policy). (b) **DSO 4-7 Jan -6% -> +5%, 8-9 Jan -5% -> +5%, 10-14 Jan -6% -> +5%, 15-16 Jan -5% -> +5%** (4-16 Jan £1,625 -> about **£1,810**; e.g. 4 Jan 125 -> 140, 10 Jan 121 -> 135, 16 Jan 132 -> 146). (c) 17-31 Jan: hold. **Stated override:** positioning gives about +15% in January; I stop at +5% DSO (+10.5% to +11.7%) because Barking January market occupancy is 8.2% and a comp lost £15-36/n overnight for the second day; the OBA step is in row 18. | PriceLabs 3562176 > DSO / min stay | comp-east: 20-24 Dec about +10% (band n 3 +5% to +24%), market P44-P46; **4-16 Jan comp P0-P25, -21% to -26% vs median (n 3-5), band -18% to -26% (n 14-17); ranges start at +7% to +15%**; market under P50 28/28; `recommend` +10% / +5% | £60 x 0.400 + £185 x 0.400 = **£98** (upper bound) | Corentin | 2026-12-20 |
| 14 | P05 | **t-p05-valentine-2211 (stage 1, 28th day).** **DSO 13-16 Feb -2% -> +10%** (457 / 423 / 417 / 416 = £1,713 -> about **513 / 475 / 468 / 467 = £1,923**). Min 4 kept. Re-price the comps (no refresh since 15 Dec). | PriceLabs 3166592 > DSO 13-16 Feb | comp-central 15 Dec: card £451.50 **P25 / -9% kept (£497, n 4)**; supported card about £553 (estimate); engine took £108 off these nights overnight | +£210 x 1.000 x 0.88 x 0.533 = **£98** (estimate, upper bound) | Corentin | 2026-12-20 |
| 15 | P11 | **a-discount-cut + a-reyhan-1612 (P11 January).** DSO **3-31 Jan -5% -> 0%** (3-16 Jan £2,131 -> about £2,244; 17-31 Jan £2,552 -> about £2,686; 3 Jan darts final 141 -> 148). Min as set. Gated by row 26 (P11 not handed back). | PriceLabs 3064196 (+Vrbo copy) > DSO | market: **29 of 29 open January nights under the mixed P50, 12 under P25, Camden January +2.9 vs STLY**; comp-central: 11 of 12 stays **P17-P43 kept, -20% to 0%; `recommend` +5%**; pricelabs: open average -44.7% vs P50 (stacked OBA / recency) | (£113 x 0.763 x 0.400) + (£134 x 0.763 x 0.200) = **£55** (upper bound) | Corentin | 2026-12-20 |
| 16 | P20 | **a-p20-dec-0212 + a-reyhan-1712 (P20).** **DSO 3-7 Jan -3% -> 0%** (232 / 242 / 237 / 230 / 230 -> about **239 / 249 / 244 / 237 / 237**; £1,171 -> £1,206; completes Reyhan's own move); **16-27 Jan -5% -> 0%** (£2,645 -> about £2,785; 16 Jan 244 -> 257, 21 Jan 223 -> 235). 26 Dec: hold £522, +100% confirm. 28-30 Jan: hold. | PriceLabs 3547481 > DSO | comp-west: **3-6 Jan P20 / -18.9%, 4.6% under the x0.85 line; +3.1% supported (range 0 to +10%)**; 16-19 Jan P25 on the line, 21-24 Jan P40; **+5.3% supported**; comps held (one comp -28.8%, median -0.9%) | £35 x 0.765 x 0.733 + £140 x 0.900 x 0.483 = **£80** (upper bound) | Corentin | 2026-12-20 |
| 17 | P13 | **a-reyhan-1612 (P13) + twins distinct.** **3-7 and 10-14 Jan: 3064856 DSO -5% -> -2%, 3090701 -5% -> -3%** (3064856 £1,623 -> about £1,673; 3090701 about £1,654). **15-20 Jan: 3064856 -5% -> 0%, 3090701 -5% -> -1%** (3064856 £1,040 -> about £1,096; 3090701 £1,016 -> about £1,058). Twins then differ by £1-£11 a night. Hold 21-31 Jan. Keep base 270. Check the Airbnb 28-day rule first (row 3); the moves stand for Booking.com (51% of P13's bookings). | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | comp-west: both twins **P30-P33 on 3-14 Jan (+3%, range 0 to +3%)**; **15-18 Jan P29 / -21.4%, under the quality line (+5%, range 0 to +8%; new)**; pricelabs H3: **identical on 16 open nights**; policy `twin_listings` | (£50 + £27) x 0.765 x 0.500 + £29 x 0.900 x 0.250 = **£36** (upper bound; one flat, 3064856 deltas) | Corentin | 2026-12-20 |
| 18 | P05 SEG P12 P11 P13 EW13 EW19 P20 P04 P06 | **t-pl-1819dec-0412 (recency + bands), updated with today's engine cuts.** (a) **Read** PriceLabs > Customizations (OBA profile, Booking Recency Factor) and `get_listing_prices` `reason` on **P05 3166592 (-£595 overnight, cause unknown)**; SEG's cause is named (OBA -7% -> -11%). (b) **Booking Recency Factor off on Scott Ellis (20 days without an Airbnb booking), P11 (ON, read today), 3090701 and 3064856.** (c) Occupancy Based Adjustment Aggressive -> **Market Driven** on 3166592, 3588993, 3064196, 3064856, 3593000, 3593001, 3547481, 3562176, 3288517. | PriceLabs > each listing > Customizations | pricelabs H2: **P05 -£595, SEG -£447, P12 -£205, no DSO change**; P11 Aggressive (within 15 days -30% at 10% occupancy) + recency ON; open average -44.7% vs P50 on a base -3.7%; comp-central SEG `reason`; market: the 30-day edge cut P11 / P04 / 3064856 x0.94 a third time | Not quantified (removes engine cuts the comps reject; P05 + SEG + P12 lost £1,247 of open-night price overnight) | Corentin / Reyhan | 2026-12-20 |
| 19 | P11 | **a-p13-record + a-reyhan-1712 / 1812 (P11 darts).** Record `darts_override_24oct` (+5%) as superseded, or say which dates it covers (does it include 23-25 Dec and 3 Jan?). The 18 Dec night is gone (Reyhan's seventh value on it: +10% min 1). | `policy.json`; PriceLabs 3064196 | pricelabs H1, M7 (+1% on 19-22 / 26-27 Dec; -4% 23-25 Dec); comp-central hold on Christmas | Not quantified (record) | Corentin | 2026-12-20 |
| 20 | P13 | **t-p13-monthly25-0512 (high).** Airbnb 3064856 **Monthly 25% -> 20%** (policy). | Airbnb 1571600691689064213 > Pricing > Discounts | channel §10: 3-31 Jan Monthly **-£1,201.75 = 25.0% of £4,807; -£240.35 vs 20%**; 3090701 at 20% | **-£240.35 per 28-night stay** (none on the books) | Corentin | 2026-12-20 |
| 21 | P20 | **t-p20-guests-1911 (confirm or revert, day 31).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | channel §10: 26-27 Dec at 6 search guests £589.33 incl. £40 extra guest; comp-west `personCapacity` 6 | Not quantified | Corentin | 2026-12-20 |
| 22 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657 (now shown as a line on the card): keep and record, or 0%. | Airbnb host 660820693 > 1657859794156786222 > Discounts | channel §6, §11: 1657 cards 0.765 | **£244.33 realised** (carried) | Corentin | 2026-12-20 |
| 23 | P12 | **a-p12-hold (only if row 1 = continuing).** comp-east 19 Dec: **20-22 Dec back to -5%** (235 / 236 / 230 -> about 243 / 244 / 237); 21-24 Dec hold to +5%; 22-24 Dec hold; **24-28 Dec about -7% to -8%**: remove the 15 Dec premiums (24-25 Dec +10% -> 0%, 26-27 Dec +5% -> 0%: 275 / 275 / 281 / 297 -> about 250 / 250 / 268 / 283); **6-9 Jan about +8%** (remove the -5%); 10-17 Jan hold; **17-21 Jan about -10%**. | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: 20-23 Dec band P25 (n 8); 24-28 Dec band n 8-9, -16% to 0%; 6-9 Jan comp P0 (n 4); 17-21 Jan band P67-P70 (n 16-20); market P53-P74; `recommend` fix-listing | Not quantified (conditional) | Corentin | 2026-12-20 |
| 24 | SEG | **t-seg-fee-1312 (day 7).** Find the per-stay £165 on the Scott Ellis Airbnb card (£150 cleaning + £15; which fee NOT CHECKED); record it or revert. | Airbnb 1823298025501355473 > Pricing > Fees | channel §4, §14: every card 0.72 (0.80 same day) x Smoobu + £165; Booking.com cleaning £150 | £15 per stay (guest side) | Corentin | 2026-12-20 |
| 25 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; inside row 3) | Corentin | 2026-12-20 |
| 26 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 15. | `policy.json` | 3-17 Jan open (15 of 18 next-30 open nights) | Not quantified (decision) | Corentin | 2026-12-20 |
| 27 | P12 P04 | **t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the cancelled P12 Booking.com 20-28 Dec reservation (fee or payout); confirm the NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums are enforced on every flat (same screen as row 6); rate plan and reason for the 17 cancellations. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans > minimum stay | channel §2: **35 / 18 / 17 continuing (cancelled 47.5% of £)**, 33 / 17 / 16 handback-aware; no Booking.com booking since 15 Dec, none on an in-management flat since 8 Dec | Not quantified | Corentin | 2026-12-21 |
| 28 | SEG P11 P20 P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 19 / 20 Dec £464 / £423, 30 Dec £741, 31 Dec £842**; P20 26 Dec £601; P11 23 / 24 / 25 Dec £260 / £258 / £264; P06 24 Dec £431; and the P11 9-14 Dec reservation price. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §7: **0 of 5** (live check refused ~07:00Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-21 |
| 29 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-21 |
| 30 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried; not re-read | **£260.30 at stake (not verified)** | Corentin | 2026-12-21 |
| 31 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-21 |
| 32 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it**; 250 not supported (ninth day). | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: at 250, 3-6 Jan about £163 = P22 / -11% with comps steady | Not quantified | Corentin | 2026-12-21 |
| 33 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (now: min 2 on 3-7 and 28-30 Jan; min 3 on 16-27 Jan; 26 Dec min 1; 27-31 Dec min 5-6; Feb min 4 on 11 nights). | `policy.json`; PriceLabs 3547481 | comp-west overrides list; pricelabs M3 | Not quantified | Corentin | 2026-12-21 |
| 34 | P06 P13 | **t-p06-review-2711 / t-p13-review-2311.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)**, 3090701 4.42 (12). | Airbnb > Reviews | comp-central / comp-west: comp medians 4.67 / 4.75; no rating change today | Not quantified | Corentin | 2026-12-21 |
| 35 | P06 P20 P05 | **t-airbnb-flex15-1611.** Open the P20 27 Dec-3 Jan breakdown (same reservation as row 7); Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 3) | Corentin | 2026-12-21 |
| 36 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? P05 21-29 Jan card factor back to about 0.90 (0.86 yesterday): record the cause when row 3 is read. | Airbnb P05 > Discounts | comp-central P05; channel: 4-11 Jan 7-night card 0.765 (-10% vs Weekly policy) | £221.88 / £220.80 per stay (carried) | Corentin | 2026-12-21 |
| 37 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 3 confirm whether the Smoobu last-minute rule is -15% within 28 days (comp-west fit) or -10% within 14 days (policy 21 Oct). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west fit 0.765 inside 28 days; channel 3-10 Jan card 0.765 (-10% vs Weekly policy) | about £87 per 5-night stay (carried) | Corentin | 2026-12-21 |
| 38 | P02 | **t-p02-vrbo.** Vrbo copy (last push 24 Feb 2026, recommended "Unavailable"): keep or remove. | PriceLabs > Vrbo 4438728 > Sync | pricelabs M4 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-21 |
| 39 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-p11-bcom-stack, t-p04-xmas-1711, a-reyhan-0912, a-reyhan-1312, a-reyhan-1512, a-reyhan-1712, a-reyhan-2011, t-seg-bcom-1112:** carried questions (see JSON). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried | Not quantified | Corentin | 2026-12-21 |

**Carried medium items** (a-amenities, a-p04-monthly, a-p20-conversion, a-tidy, a-titles, t-comps, t-p05-0609, t-p13-commission, t-unmapped, t-p20-delivery) are in the JSON with today's status.
- **a-tidy gains:** `booked_price` is rewritten after booking (EW long stays), so the pack's `rate_leak_*` compares to a moving reference; `user_price` lags `price` (comp-central) and must not be used; Smoobu pagination fault day 23; SEG / EW13 / EW19 still missing from `id_map` and `reservations.csv`; kpi_pack `forward_occ_30` counts blocked nights and starts tomorrow.

## Top 5 for today
1. **Scott Ellis 19-21 Dec (your Booking.com question) is tonight and the last stay in the window.** Smoobu and PriceLabs have it open at min 2 (£403 / £367); Airbnb sells it (£781). Check the property page with 2 adults, then the rate plans on Room 1770470801, then test 29 Dec-2 Jan (lead time / cut-off). Hold the price; if tonight is still open at 23:00 London set 20 Dec min 1. For NYE: +10% DSO on 29 Dec-2 Jan (£3,084 -> £3,392), because the cards are P0 vs rated comps after an overnight OBA cut; the 20% offer stays your separate call (do not stack).
2. **P12 day 16: 55 open nights (£11,850), Airbnb sells tonight (£421.60 room), and Reyhan cut 20-22 Dec again (-8%).** Close it everywhere or update `policy.handbacks.P12` today. Close 1455 on 2-3 Jan now (day 50; sellable over a booked stay). Confirm or revert the P06 reopening (day 11).
3. **Confirm the P20 27 Dec-3 Jan Airbnb stay is live** (record modified 18 Dec 15:03 (Smoobu) with a "Cancellation Payout" text; 7 n / £1,803.78 at stake). **Reyhan's 18 Dec batch (two different IP addresses on one login, sixth day):** revert P11 23-25 Dec -4% to -1%; P12 -8% goes with the handback decision. Ask who else uses the login.
4. **Turn off the engine cuts you asked to stop:** P05 -£595, SEG -£447 (OBA -7% -> -11%), P12 -£205 overnight with no edit. Read P05's customizations; recency off and OBA Market Driven on the live flats. Refresh day 32 FAIL 5/18; P05 went 47 h without a push.
5. **Undo the PriceLabs discounts the comps reject:** P05 4-7 and 21-28 Jan to 0% (+£249); P04 20-23 Dec to +2% (min 3) and 4-16 Jan to +5%; P20 3-7 and 16-27 Jan to 0%; P11 January to 0% (29 of 29 nights under the market P50); P13 to -2% / -3% and 15-20 Jan to 0% / -1% (twins distinct again). EW: remove Reyhan's December cuts before the Arsenal night; floor back to 165.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - Tiers today (channel §1, §11): **0.765** at lead 1-28 and on 7-night stays (now with a visible "Last-minute discount" line on P04 1657, P05, P12, P20); **0.900** to lead 57; 0.947 at 58 (visible Early booking 5.3%); **0.850** same day; **0.720 Scott Ellis and both Eagle Wharf flats** (0.800 same day); **0.680 paid on the EW long stays**; P13 28-night 0.750 / 0.800. comp-west: P13 fits 0.90 x 0.85 inside 28 days.
  - Owner net per £100 Smoobu (channel §13): Airbnb model £84.50; observed £76.05 / £71.83 / £64.64 / £60.84 at 0.900 / 0.850 / 0.765 / 0.720; EW long stays £57.46; Booking.com model £97.75; Direct model £90.00.
  - Target: **Airbnb 1.00x before visible discounts, and monthly stays at exactly 0.80, by 2026-12-23** (rows 3, 25, 37).
- **Engine-side discounts (your direction).** Overnight the engine alone took **£1,247** off P05, SEG and P12 open nights. Live PriceLabs cuts: -8% P12 20-22 Dec; -7% P04 20-23 Dec; -6% P04 4-7 / 10-14 Jan; -5% P04 8-9 / 15-31 Jan, P20 16-27 Jan, P11 2-31 Jan, P05 4-7 / 12-31 Jan, P13 2-31 Jan, P12 19 / 23 Dec and January, EW19 17-21 Dec; -4% P11 23-25 Dec, SEG 4 Jan-28 Feb; -3% P20 3-7 Jan; -2% SEG 19-20 Dec and 1-2 Jan, EW13 20-23 Dec; OBA Aggressive on 9 listings; recency ON (SEG, P11). KPI: open-night price lost overnight with no edit (today £1,247). Target: only your recorded overrides, Market Driven bands and recency off by 2026-12-21 (rows 5, 9, 11-18).
- **Mid-term (28+ nights) pipeline.** EW sold 87 nights into N1's softest months (February -7.9 vs STLY). The same holes exist on **P04 4-17 Jan (14 open n, Barking January 8.2%), P11 3-17 Jan (15 n), P13 3-17 Jan (15 n), P20 16-17 Jan onward**. Play: once row 3 removes the extra 15% layer on 28+ nights and row 20 sets P13 Monthly to 20%, keep the policy monthly 20% visible and add no PriceLabs cut on top. KPI: monthly stays paid at 0.80 x PriceLabs (today 0.68). Target: one 28+ night stay on P04 or P11 by 2027-01-15. 91+ nights: NOT CHECKED (no listing set up for it).
- **Booking.com.** Since 24 Oct **35 bookings / 18 confirmed / 17 cancelled (continuing; 47.5% of £)**, unchanged; **no Booking.com booking since 15 Dec, none on an in-management flat since 8 Dec**. Scott Ellis shows a room can drop off the property page while the calendar looks open; run the same rate-plan check on P11 (Booking.com only) and P13 (51% Booking.com). Target: cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 6, 27).
- **Distribution.** Nights offered that are not ours or not sellable: P12 19-27 Dec and 6 Jan onward on three channels (row 1); 1455 sells booked 2-3 Jan (row 2); P06 24-26 Dec if not confirmed (row 4); P04 20-22 Dec 2-night stay against the min-3 policy (row 13); Scott Ellis tonight on Booking.com unverified and 20 Dec at risk of an orphan (row 6); the P20 27 Dec-3 Jan status (row 7). Target 0 by 2026-12-20.
- **Airbnb monitoring (made 5-18 Dec vs 21 Nov-4 Dec, mapped; channel §8):** **5 / 39 n / £176.69 per n vs 8 / 26 / £204.03** - count -38%, nights +50%, £ per night -13.4%. **No Airbnb booking on any flat since 17 Dec; Scott Ellis none for 20 days; EW 4 vs 3 bookings, 98 vs 18 nights, £130.28 vs £153.84 per n (-15.3%).** Unsynced 1455 NOT CHECKED.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).** KPI: card vs like-for-like median. Today **SEG NYE P0 / -7% to -15% rated, SEG tonight P20 / -44% of the band; EW December P17-P59; EW monthly sold at 0.68**. Target **-10% or better by 2026-12-21** (rows 9, 11); then 3 reviews each by 2027-01-31 (EW13 17-20 Dec stay checks out tomorrow; ask after checkout).
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.815 (26.5) |
  | P13 3090701 / 3064856 | 4.42 (12) / 4.21 (14) | 4.75 (16) |
  | P06 | 4.36 (14) | 4.67 (35) |
  | P04 synced 1657 | 4.33 (12) | 4.83 (30) (unsynced 1455: 4.69 (26)) |
  | P05 | 4.74 (42) | 4.50 (17) |
  | P01 | 4.8 (5) | 4.82 (32.5) |
  | P20 | 5.0 (5) | 4.805 (18.5) |
  | Scott Ellis | 0 reviews | 4.88 (35) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.82 (35.5) |
  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - The -0.15 cap binds on P12, synced P04 and 3064856; 3090701 at -0.132; P06 at -0.124; P05 at +0.096 is the only flat where the rating supports a premium, which is why its January DSOs should go (row 12).
  - Fixes: read and answer the recent reviews (row 34); map 1455 to keep its 26 reviews (row 2); review requests after the December stays (P13 15-22 Dec, P04 16-20 Dec, EW13 17-20 Dec, P06 17-24 Dec, P05 15-21 Dec, P11 / P20 from 19 Dec). Target: P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.** P12 `recommend` fix-listing (comp P20, behind market). EW December gap is 0 reviews, not price (fix-listing 0%). P13 twin visibility rotates in search (cause NOT CHECKED); no lift / view amenity listed (a-amenities). P04 one listing, not two (row 2); P20 parking first photo and capacity (row 21); no "Free cancellation" pill on ours (comps 30-75%).
- **Gap fill and length of stay.**
  - **0 mapped orphan nights between bookings in the next 60.** Watch: SEG 20 Dec (orphan if tonight is unsold, row 6). EW13 3 Jan and EW19 30 Dec are min-1 gap fills (recognised). Single bookable nights: P05 21 / 29 Dec (gap-blockers £2,045 / £2,575), P20 26 Dec £522. Exact-only: P06 24-26 Dec.
  - Min stay below policy: **P04 20-23 Dec min 2** (row 13). Min 4+ on open nights (pricelabs M3): P14 25, P04 17 (1-17 Feb), SEG 12, P20 11, P05 8, P13 6 each, EW13 3 (28 Dec min 6), P12 1. **P11's listing profile is min 4 on every day** (5 within 240 days): any date without a DSO falls back to 4, above the 2-3 policy.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). Target 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £57.46 on the EW Airbnb long stays. Every Airbnb card today (0.765-0.90) is at or below the Direct model, so direct must not be cheaper than that to stay rational (channel §13).
- **Event compression** (market §4-§5): **headline 4 n / £57.6** (18 Dec 4 / £29.7; about £20 of the rise is Reyhan's -4% on 23-25 Dec); **nights with play 2 / £25.6**. All verified misses: **£172.5 over 18 nights** (£176.2 over 19 with 3090701).
  - In the headline: P11 23 Dec £16.5 (darts R2; Camden not compressed that night), 24 Dec £18.5, 25 Dec £13.5, 3 Jan £9.1 (darts final).
  - Not in the headline: **Arsenal v Man Utd 20 Dec (N1 compressed): EW13 £10.7, EW19 £17.6** (row 11); Horse Show / Amr Diab 20-23 Dec: P04 £35.2 (Barking normal; row 13); **Cisco Live 8-12 Feb: P20 £24.3, P04 £15.6** (no CW compression yet); England v France 14 Feb: P13 £11.5 / £3.7; half-term Mon-Tue 15-16 Feb £197.6 across 5 units (not counted).
  - **Next (verified 19 Dec):** darts R2 to 23 Dec, R3-R4 27-30 Dec, QF 1 Jan, SF 2 Jan 19:30, final 3 Jan 20:00; Arsenal v Man Utd 20 Dec 16:30, v Ipswich 2 Jan 15:00, v Brentford Tue 5 Jan (kick-off 19:15 vs 19:30: conflict), v Newcastle 23 Jan; Disney On Ice 24 Dec-3 Jan; NYE (Ticketmaster only); Hot Wheels O2 9-10 Jan; EAG 12-14 Jan; Source Fashion 19-21 Jan; MegaCon 23-24 Jan; Genomics 27-28 Jan; **Cisco Live 8-12 Feb**; Eng v France 14 Feb; half term 15-19 Feb; Eng v Italy 20 Feb; ExCeL motor shows 26-28 Feb; EPS / PA Show 3-4 Mar; **C2C at the O2 12-14 Mar and Eng v Scotland 13 Mar: CW 14.5% vs 5.9%, compression, priced**; London Book Fair 16-18 Mar. UNVERIFIED, not used: Kasabian, Anirudh 15 vs 16 Jan, Chinese New Year parade.
  - **Market flat overnight** (periods moved under 4.1 points; P50s -£3.2 to +£2.3): every price move is Reyhan or the engine. Mile End weakest (Christmas-NYE -17.7 vs STLY), N1 February -7.9; Shepherd's Bush leads Christmas-NYE; St John's Wood and Camden lead January-March.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (19 Nov-18 Dec, 14 units) | **38.6%** (162 n; 18 Dec 39.3%, 165 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£215.55** (18 Dec £213.58) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£83.14** (18 Dec £83.91) | £129 | 2026-12-31 |
| Revenue, last 30 | **£34,919.60** (162 n; window roll: 18 Nov out 7 n / £1,287.93, 18 Dec in 4 n / £966.89) | - | - |
| Last 365 | **2,315 n / £434,679.50** / 48.8%, ADR £187.77, RevPAR £91.61 (18 Dec 2,315 / £434,190.31) | - | - |
| Booked next 30 (Smoobu, occupancy.md) | **48.0%** (94/196, £25,516.26) handback-aware, 18 Dec 49.2%; continuing **45.6% (103/226, £27,369.33)**; roll only | each unit at least market + 10 pts | 2026-12-21 |
| Booked next 60 (Smoobu) | **30.1%** (113/376, £29,938.39); continuing **28.0% (122/436, £31,791.46)** | at least market + 10 pts | 2026-12-21 |
| 7-day pickup, net | **+15 n / +£1,912.90, unchanged** (drops to +8 / +£1,139.84 tomorrow without a booking); unmapped +87 n / +£10,956.16 | at least 10 bookings a week, net positive | 2026-12-21 |
| P20 forward | **73.3% (22/30)** vs market 32% (50.0% if the 27 Dec-3 Jan record is a cancellation) | 60%+ (met) at ADR not below P25 | 2026-12-21 |
| P13 forward | **50.0% (15/30)** vs market 35%; January P29-P33 | January 3-14 at least market + 10 pts | 2026-12-28 |
| P06 (reopened) | **13/16 = 81.2%** vs market 40%; open £1,206 | decision recorded | 2026-12-19 |
| P11 forward | **40.0% (12/30), Soft**; January 29/29 under market P50 | at least market (38%) + 10 pts | 2026-12-21 |
| P04 forward | **40.0% (12/30), Soft** vs market 23% | 60%+ | 2026-12-21 |
| P05 forward | **66.7% (20/30)** vs 44% | 65%+ (met; hold) | 2026-12-21 |
| Scott Ellis forward (unmapped) | **76.7% (23/30)** vs NW8 40%; tonight open £403 | tonight sold or 20 Dec at min 1 | 2026-12-19 |
| Lapsed unsold | 18 Dec 3 unit-nights (£991 list); tonight 1 mapped open (P14 £565); unmapped SEG £403, EW19 £252 | 0 avoidable | 2026-12-20 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -56.3% (30 d)** | decision recorded | 2026-12-19 |
| 18 Oct raised flats, net since rise | **+82 n / +£19,791.98 continuing (unchanged); +72 / +£17,749.88 handback-aware**; like-for-like +38 / +£9,794.21 (handback-aware), +48 / +£11,836.31 (continuing); P05 +27 / +£8,580.95; P06 +40 / +£9,301.44; P11 -3 / -£1,527.55; P12 +21 / +£3,681.84 continuing; unraised +70 / +£12,699.57 | positive without P05 | 2026-12-21 |
| Booking.com since 24 Oct | **35 / 18 / 17 continuing; 33 / 17 / 16 handback-aware** (unchanged); none since 15 Dec | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com markup applied | **NOT CHECKED (live check refused); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-21 |
| Airbnb hidden layers | **£5,887.34 confirmed / £8,486.20 incl. estimates** (strict £5,753.80 / £8,486.20), day 51 | 1.00x before visible discounts; monthly at 0.80 | 2026-12-23 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-20 |
| Engine cuts with no edit (overnight) | **£1,247** (P05 -£595, SEG -£447, P12 -£205) | £0 (Market Driven, recency off) | 2026-12-21 |
| PriceLabs refresh | **t-pl-push-1811 day 32: strict 5/18 FAIL (eleventh night)**; P05 47 h 27 m without a recorded push | rule decided; 3 clean mornings | 2026-12-20 |
| PriceLabs = Smoobu (mapped open nights) | **0 gaps on 14 listings**; 3090701 / SEG / EW unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 16 open nights** (15 yesterday) | always different (policy) | 2026-12-20 |
| Unsellable nights (next 60) | **0 mapped orphans**; SEG 20 Dec at risk tonight; EW13 28 Dec min 6 | 0 outside policy | 2026-12-20 |
| Barking two-listing risk | **1455 sells booked 2-3 Jan** (2-4 / 3-5 / 2-5 Jan) + all January | 0 | 2026-12-19 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-21 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P0 / -7% to -15% rated; EW December P17-P59; EW monthly sold at 0.68** | -10% or better | 2026-12-21 |
| Missed compression | **headline 4 n / £57.6** (18 Dec £29.7); nights with play 2 / £25.6; all verified £172.5 / 18 n | under 5 nights and under £30 | 2026-12-21 |
| Forecast hits (market) | 17 Jan 4 of 6 (16 Jan 5 of 6) | - | - |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-21; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74; comp medians 4.50-4.83; P20 5.0 (5); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Scott Ellis 19-21 Dec on Booking.com:** NOT CHECKED (live check refused ~07:00Z; 18 Dec WAF; not bypassed). Rate-plan restrictions, lead time / cut-off and guest count unverified; whether you ran yesterday's tests is not recorded. Source: Booking.com extranet > Room 1770470801 (row 6).
2. **P20 27 Dec-3 Jan record:** live or cancelled on Airbnb NOT CHECKED; what the 18 Dec 15:03 (Smoobu) modification changed NOT CHECKED. Source: Airbnb host > Reservations; Smoobu booking detail (row 7).
3. **Engine causes:** P05 -£595 and P12 -£205 (no `reason` pull, customizations not read); P20's upward step at the 30-day edge; the 16 / 17 Feb file-edge values. SEG is named (OBA). Source: PriceLabs `get_listing_prices` with `reason`; Customizations (row 18).
4. **EW long stays:** Airbnb's breakdown of the 0.68 and the Smoobu Airbnb rules on 3593000 / 3593001: NOT CHECKED. **`booked_price` is rewritten after booking**, so no booking-time price is available from PriceLabs; EW19 -£1,183.20 stays an estimate. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb (row 3).
5. **P13 Airbnb rule:** -15% within 28 days is inferred from an exact numeric fit, not seen. Source: Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 (rows 3, 37).
6. **Unmapped units in the pack:** Scott Ellis, EW13 and EW19 are not in `id_map.json` or `reservations.csv`. Source: add them to `id_map` and the Smoobu export (a-tidy; row 11 setup #8).
7. **Refresh:** why the nightly wave skips live listings; what triggers the unlogged daytime refreshes; why P05 skipped 18 Dec. Source: PriceLabs support (row 10).
8. **Login:** who was behind each of the two IP addresses on Reyhan's login: NOT CHECKED. Source: you / PriceLabs account users (row 5).
9. **P12:** owner agreement on the handback date; whether the public Vrbo page and Booking.com show 19-27 Dec open; whether Booking.com kept a fee on the 17 Dec cancellation: NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (rows 1, 27).
10. **1455:** why it stopped showing 19-21 Dec and whether 19 Dec is closed: NOT VERIFIED (search absence only). Source: Airbnb host 551951609 > 1455 calendar (row 2).
11. **Booking.com live and markup:** NOT CHECKED. **Vrbo** (refused), Agoda (not tried) and Direct (no URL) NOT CHECKED; Vrbo +8% and Direct -10% unconfirmed. P11 positions use the list basis and the carried 0.763 ratio (estimate).
12. **Comps:** SEG kept n 0 on tonight and every NYE stay (rated n 0-3); P20 26 Dec like-for-like n 0 (15th day); P12 Christmas stored comps n 0-2 (decisions rest on the band n 7-12); P04 20-24 Dec n 0-3; P04 985683261536682900 no price (day 2); P01 1684834789445533643 not returned day 9 (replace if still absent with no new review by 21 Dec); "not returned = booked" weakened (comps reappeared). P05 Valentine's not re-priced since 15 Dec.
13. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace UNKNOWN except P12 (continuing), P11 and P13 (STLY incomplete: P11's swing to -19.3% is an artefact) and P02.
14. **Events:** search-result summaries from official domains only; no attendance figures. Fortnight for 23-25 Dec rests on 4 non-holiday nights. P15-P19 need the second-account keys (t-unmapped).
15. **Smoobu clock** (UTC vs CET): NOT RESOLVED; Smoobu times quoted as shown.

```json
{
 "scoreboard": {
  "note": "19 Dec 2026. Last 30 nights = 19 Nov-18 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 165 - 7 + 4 = 162; £35,240.62 - £1,287.93 + £966.89 = £34,919.58, pack £34,919.60, 2p rounding). Last 365 from kpi_pack portfolio_last365 (2,315 - 3 + 3 = 2,315; £434,190.31 - £368.31 + £857.50 = £434,679.50, exact). Forward and pickup from occupancy.md (live Smoobu 06:57Z, 19 Dec-17 Jan / 16 Feb), handback-aware per policy, continuing-P12 view alongside; kpi_pack forward_occ_30 covers 20 Dec-17 Jan, excludes tonight and counts blocked nights, so occupancy.md is used. No booking created, cancelled or repriced on any unit since 18 Dec; reservations.csv byte-identical to 18 Dec. Scott Ellis and Eagle Wharf are unmapped and not counted. Hidden-layer ledger from channel.md (EW reference kept at the 18 Dec booked_price, which PriceLabs rewrote overnight). Refresh from pricelabs C1. Engine cuts from pricelabs H2 / comp-central reason. Missed compression from market §5. Booking.com live NOT CHECKED (refused). RGI unknown: no comp occupancy.",
  "items": [
   {
    "label": "Occupancy last 30",
    "value": "38.6% (18 Dec 39.3%)"
   },
   {
    "label": "ADR last 30",
    "value": "£215.55 (18 Dec £213.58)"
   },
   {
    "label": "RevPAR last 30",
    "value": "£83.14 (18 Dec £83.91)"
   },
   {
    "label": "Revenue last 30",
    "value": "£34,919.60, 162 n (18 Nov out 7 n / £1,287.93; 18 Dec in 4 n / £966.89)"
   },
   {
    "label": "Last 365",
    "value": "2,315 n / £434,679.50 / 48.8% / ADR £187.77 / RevPAR £91.61"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "48.0% (94/196, £25,516.26; 18 Dec 49.2%); continuing 45.6% (103/226, £27,369.33)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "30.1% (113/376, £29,938.39); continuing 28.0% (122/436, £31,791.46)"
   },
   {
    "label": "7-day pickup, net",
    "value": "+15 n / +£1,912.90 unchanged (tomorrow +8 / +£1,139.84 without a booking); unmapped +87 n / +£10,956.16"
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
    "value": "£5,887.34 confirmed / £8,486.20 incl. estimates (day 51, unchanged)"
   },
   {
    "label": "Engine cuts overnight, no edit",
    "value": "£1,247 (P05 -£595, SEG -£447, P12 -£205)"
   },
   {
    "label": "PriceLabs refresh",
    "value": "day 32: strict FAIL 5/18 (eleventh night); P05 47 h 27 m without a recorded push; PriceLabs = Smoobu 14/14"
   },
   {
    "label": "Missed compression",
    "value": "headline 4 n / £57.6 (18 Dec £29.7); all verified £172.5 / 18 n"
   },
   {
    "label": "Scott Ellis tonight",
    "value": "19-21 Dec open (£403 / £367, min 2); Airbnb £781; Booking.com NOT CHECKED"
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
    "value": "65 open (63 carried + 2 new: a-reyhan-1812, t-p20-cxltext-1912); 0 done"
   }
  ]
 },
 "actions": [
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04",
   "priority": "critical",
   "title": "Day 51, not fixed; ledger unchanged £5,887.34 confirmed / £8,486.20 incl. estimates (strict £5,753.80 / £8,486.20). Every synced card 0.765 at lead 1-28 (now with a visible Last-minute line on P04 1657, P05, P12, P20), 0.90 at 29-57, cut-off lead 57/58. New: comp-west fits P13 cards exactly to 0.90 x 0.85 inside 28 days = the old Smoobu Last-minute -15% within 28 days (policy says changed to -10% within 14 days on 21 Oct; inferred, setting not seen). EW reference kept at 18 Dec (PriceLabs rewrote booked_price overnight). Read the EW13 / EW19 / P20 8-16 Jan / P13 15-22 Dec breakdowns and the Smoobu Airbnb rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3064856, 3090701, 3166592; then remove the hidden 0.9 and the 15% last-minute rule (and keep it off 28+ night stays); keep visible discounts; change nothing until read",
   "gbp": 5887.34
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 11, unconfirmed: Smoobu block still from 4 Jan 2027; confirm the reopening of 19 Dec-3 Jan (policy intentional_blocks P06) or revert; next 30 13/16 = 81.2% (£3,351.86); 24-26 Dec £1,206 open (min 3/2/2), Airbnb 24-27 Dec £1,051.58 (room 0.765); comp-central P32 / -14% wider (numbers only)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 16, decide today: P12 still on sale after the handback: 55 open nights 19 Dec-20 Feb, £11,850 (= pricelabs 51 n / £10,864 + tonight £261 + 18-20 Feb £725; occupancy next 30 21 n / £4,688); Airbnb sells tonight 19-21 Dec at a £421.60 room and 14 of 15 stays (comp-east); Vrbo copy pushed 18 Dec 12:27:53Z; Booking.com NOT CHECKED; Reyhan cut 20-22 Dec to -8% on 18 Dec 12:27:05Z (third post-handback override); engine -£205 overnight; close everywhere from 19 Dec except 28 Dec-5 Jan, or update policy.handbacks.P12",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 50, not fixed: 1455 no longer shows 19-21 Dec (why NOT CHECKED; absence from search is not proof of closed) but still sells 2-4 Jan £452, 3-5 Jan £420 and 2-5 Jan £599.41 over the booked 27 Dec-4 Jan stay; every January stay open (£449-£618); close 2-3 Jan now (and 19 Dec if open), then block 24 Dec-4 Jan, then unlist/block and map to 3562176",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 19 Dec: check only: open the Airbnb guest breakdowns of P05 12-21 Jan (-£589.17 beyond the card), 6-11 Feb, 1 Feb night, P20 31 Jan-7 Feb (-£172.14) and 8-16 Jan (0.854, -£195.51), P06 27 Dec-4 Jan (-£368.36) and EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517; change nothing; £1,637.68 realised beyond the cards (partly estimates)",
   "gbp": 1637.68
  },
  {
   "id": "a-reyhan-1712",
   "status": "open",
   "prop": "P12 P11 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 19 Dec: moot: P11 and P20 18 Dec min 2 (night passed unsold; P11 later set min 1). Still live, confirm or revert: P04 20-23 Dec -7% min 2 (policy min 3; +10% supported); EW13 3 Jan +10% min 1 (card £149.76 < £150 floor); EW19 30 Dec +25% min 1 (now £356 after an engine +£30; hold price, recognise min 1); EW19 17-21 Dec -5% and EW13 20-23 Dec -2% (no cut supported; Arsenal 20 Dec: to 0%); SEG 19-20 Dec -2% (revert on 20 Dec); SEG 31 Dec +20% (+10% step proposed). Recognise: P20 3-7 Jan -3% (complete to 0%), SEG min 2, EW min-1 gap fills",
   "gbp": null
  },
  {
   "id": "a-reyhan-1812",
   "status": "open",
   "prop": "P12 P11",
   "priority": "high",
   "title": "NEW: Reyhan's 18 Dec batch, 12:27:05-12:27:38Z, 6 log entries / 3 saves (+Vrbo copies), two different IP addresses on one login (sixth day). Confirm or revert: P12 20-22 Dec -5% -> -8% min 2 (235/236/230, -£21; third post-handback override; comp-east: band P25, supported +1% to +18%, not supported; if continuing back to -5%); P11 23-25 Dec -1% -> -4% min 2 (226/224/229, -£20): revert to -1% (comp-central P67 / +2% kept before and after, recommend hold; market under P50 and 23 Dec not compressed; the gap fill is the min 2 set 16 Dec); recognise P11 18 Dec min 1 (followed the 18 Dec advice; night unsold; +10% moot). Ask who else uses the login. +£21 x 0.763 x 0.400 = £6",
   "gbp": 6
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Updated 19 Dec: no new long stay; EW13 4 Jan-8 Feb (35 n, £4,251.36) and EW19 31 Dec-21 Feb (52 n, £6,704.80) unchanged. PriceLabs rewrote booked_price overnight (EW13 35 n £6,252 -> £8,248 = the 18 Dec nightly prices), so booked_price is not a booking-time price; keep the 18 Dec reference (0.68 matched it to the penny): -£750.24 exact, -£1,183.20 estimate (cannot be tightened). Open both Airbnb breakdowns and the Smoobu Airbnb rules on 3593000 / 3593001 and stop the extra 15% layer stacking on 28+ night stays",
   "gbp": 1933.44
  },
  {
   "id": "t-p20-cxltext-1912",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "NEW: P20 Airbnb 27 Dec-3 Jan record modified 18 Dec 15:03 (Smoobu) with no field change; its Smoobu price-details text reads 'Cancellation Host Fee £302.84 / Cancellation Payout £1,650.94' while the record type and PriceLabs say booked (same text in the 18 Dec pull). Confirm the stay is live on Airbnb; if cancelled, reopen 27 Dec-2 Jan and set prices and min stays. At stake 7 n / £1,803.78 room (P20 next 30 73.3% -> 50.0%); not quantified",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1812",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Updated 19 Dec (Corentin's issue): 18 Dec lapsed unsold; 19-21 Dec is the only stay left in the window, open in Smoobu and PriceLabs at min 2 (£403 / £367, unbookable 0); Airbnb sells it (£781 total, room £616 = 0.80); Booking.com NOT CHECKED (live check refused ~07:00Z); expected Standard £464 / £423 = £887. Check list: property page 19-21 Dec 2 adults; Room 1770470801 every rate plan on 19-20 Dec (min stay, min stay from arrival, max stay, min advance reservation, CTA/CTD); test 29 Dec-2 Jan (lead time / cut-off); name the dates that worked; resend availability, then Partner Support. Price hold (comp-central P20 / -44% of the band); revert Reyhan's -2% on 20 Dec (367 -> 374), keep min 2; if 19 Dec still open at 23:00 London set 20 Dec min 1 (orphan before the 21 Dec check-in)",
   "gbp": null
  },
  {
   "id": "a-agoda-0112",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Unchanged 19 Dec: advice carried: before Agoda goes live with the 33% new-listing discount set a Smoobu Agoda markup of about +72% or at least +50%; agoda.com NOT CHECKED; not quantified",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Unchanged 19 Dec: since 24 Oct 35 / 18 / 17 continuing (cancelled 47.5% of £), 33 / 17 / 16 handback-aware; no Booking.com booking since 15 Dec and none on an in-management flat since 8 Dec; send rate plans and reasons for the cancellations; P12 cancellation fee NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 19 Dec (P11 January): market: 29 of 29 open January nights under the mixed P50, 12 under P25, while Camden January is +2.9 vs STLY; comp-central 11 of 12 stays P17-P43 kept, recommend +5% = the -5% DSO on 2-31 Jan; pricelabs: open average £164.33 vs P50 £297 (-44.7%) on a base -3.7% (stacked OBA / recency): DSO 3-31 Jan -5% -> 0% (3-16 Jan £2,131 -> about £2,244; 17-31 Jan £2,552 -> about £2,686); gated by t-p11-block2029-2311; Booking.com discounts kept; (£113 x 0.763 x 0.400) + (£134 x 0.763 x 0.200) = £55 upper bound",
   "gbp": 55
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 18: Arsenal v Man Utd 20 Dec (N1 64.8% vs 54.0%): EW13 £203 / EW19 £220 under the fortnight (-£10.7 / -£17.6), both open; comp-central fix-listing 0% (0 reviews), no cut: EW19 17-21 Dec -5% -> 0% (220 / 215 -> about 232 / 226), EW13 20-23 Dec -2% -> 0% min 2 kept (£803 -> about £819); EW13 cards 20-22 Dec £144.36/n, 20-23 Dec £144.00/n, 3 Jan £149.76 under the £150 floor because of the 0.72 offer layer: end the 20% offer (your call); floor 150 -> 165 (never binds; lowest open £198); EW13 28 Dec min 6 -> 2; gap nights hold (EW19 30 Dec £356 P40 / 0% wider; EW13 3 Jan P92), min 1 recognised; EW13 24-26 Dec +5% confirm or revert; OBA Market Driven; map as P21 / P22; £189 upper bound",
   "gbp": 189
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 19 Dec: 20-23 Dec 159/158/157/160 = £634 at -7% min 2 (Reyhan 17 Dec); comp-east about +10% (22-24 Dec band n 3 +5% to +24%), market P44-P46: DSO -7% -> +2% (£634 -> about £694), min 2 -> 3 confirm or revert (policy); January +15% supported (comp P0-P25, -21% to -26%; band n 14-17 -18% to -26%; market under P50 28/28): DSO 4-7 / 10-14 Jan -6% -> +5%, 8-9 / 15-16 Jan -5% -> +5% (4-16 Jan £1,625 -> about £1,810); stated override: stop at +5% DSO (Barking January 8.2%; comp 1577633201778145138 down again £15-36/n); £60 x 0.400 + £185 x 0.400 = £98 upper bound",
   "gbp": 98
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 19 Dec: no change proposed (your direction); only ask: extranet breakdown of 4-8 Dec, 25-27 Nov and 9-14 Dec (still £502.80 for 5 n)",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (comp-east 19 Dec): 20-22 Dec back to -5% (Reyhan's -8% not supported: band P25, +1% to +18%); 21-24 Dec hold to +5%; 22-24 Dec hold; 24-28 Dec about -7% to -8% = remove the 15 Dec +10% / +5% premiums (275/275/281/297 -> about 250/250/268/283); 6-9 Jan about +8%; 10-17 Jan hold; 17-21 Jan about -10%; market P53-P74; recommend fix-listing; not quantified",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Ninth day (comp-west): keep base 270 on both twins and record it; 250 not supported (3-6 Jan would be about £163, P22 / -11%, comps steady)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Updated 19 Dec: P11 darts: the 18 Dec night passed unsold (Reyhan's last value +10% min 1); Reyhan 23-25 Dec -1% -> -4% (18 Dec 12:27:28Z): record darts_override_24oct +5% as superseded or say which dates it covers (23-25 Dec? 3 Jan?); carried: P20 base 350 -> 330 vs policy; P13 base 250 (Reyhan 24 Oct) not in policy",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 19 Dec: comps held (one comp 6488364 -28.8% on 3-6 Jan, median -0.9%): 3-6 Jan P20 / -18.9%, 4.6% under the x0.85 line: DSO 3-7 Jan -3% -> 0% (£1,171 -> about £1,206), 16-27 Jan -5% -> 0% (£2,645 -> about £2,785; 17 Jan engine +£24 not yet pushed); 26 Dec £522 hold, +100% confirm; £35 x 0.765 x 0.733 + £140 x 0.900 x 0.483 = £80 upper bound",
   "gbp": 80
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Unchanged 19 Dec: still live: P05 21 / 29 Dec +300% min 1 (now £2,045 / £2,575; cards £1,564.42 / £1,969.87 room), P20 26 Dec +100% min 1 (£522); P12 24-25 Dec +10% live (with the handback)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Unchanged 19 Dec: remaining: P05 base 580 recognise and record",
   "gbp": null
  },
  {
   "id": "a-reyhan-1412",
   "status": "open",
   "prop": "P04 P05 P11 P12 P13 P20 P06 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 19 Dec, still live: P04 4-7 / 10-14 Jan -6% (a-p04-dec-0912); P05 4-7 Jan and 12-31 Jan -5% (comp-central: not supported; without them P67 / +2% to +9%, inside the +9.6% line; combined with the engine -£595: revert on open nights 4-7 Jan £1,644 -> £1,729 and 21-28 Jan £3,111 -> £3,275; £85 x 0.765 x 0.667 + £164 x 0.900 x 0.533 = £122); SEG 29-30 Dec +5% min 4 (NYE +10% step proposed); EW13 January moot (booked)",
   "gbp": 122
  },
  {
   "id": "a-reyhan-1512",
   "status": "open",
   "prop": "P20 P13 P11 P04 EW19 P06 P12",
   "priority": "high",
   "title": "Unchanged 19 Dec: still live from 15 Dec: P20 28-30 Jan removal (recognised), P12 24-27 Dec premiums (with the handback), P06 24 Dec +5%, 25-26 Dec +10% min 2 (with a-p06-reopen-0912); P04 20-23 Dec min 2 now re-saved in a-reyhan-1712",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 19 Dec: still live and not supported: P11 3-31 Jan -5% (to 0%); P13 3-7 / 10-14 Jan -5% (P30-P33; twins identical on 16 nights: 3064856 -2%, 3090701 -3%) and 15-20 Jan -5% (P29 / -21.4%, under the quality line: 3064856 0%, 3090701 -1%); SEG 1-2 Jan -2%; EW floors 150; (£50 + £27) x 0.765 x 0.500 + £29 x 0.900 x 0.250 = £36 (P13)",
   "gbp": 36
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Unchanged 19 Dec: confirm or revert SEG 4 Jan-28 Feb -4%, P12 21-25 Dec (handback); February -2% on P04 / P05 / P20; P14 565/565, P20 min 180, P05 21 / 29 Dec +300% min 1 (£2,045 / £2,575; gap-blockers); EW13 January moot (booked)",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 19 Dec: identified extra 15% £318.33 (P20 27 Dec-3 Jan; the same reservation now carries a cancellation-payout text, t-p20-cxltext-1912); open the reservation breakdowns; Flexible-test comparison overdue; inside a-airbnb-rules",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com live check refused ~07:00Z); screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 19 / 20 Dec £464 / £423, 30 Dec £741, 31 Dec £842; P20 26 Dec £601; P11 23 / 24 / 25 Dec £260 / £258 / £264; P06 24 Dec £431; and the P11 9-14 Dec reservation price; about £136.02 room (estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 19 Dec: not verified (Booking.com unreachable); confirm NR 3, Weekly 7, Monthly 28, NR Weekly 7 minimums are enforced on every flat; same screen as the Scott Ellis 19-20 Dec rate-plan check (t-seg-bcom-1812)",
   "gbp": null
  },
  {
   "id": "t-p01-1820block",
   "status": "open",
   "prop": "P01",
   "priority": "high",
   "title": "Last chance: 18 Dec lapsed blocked; 19-20 Dec still blocked (212 / 184 = £396), last managed night 20 Dec; comp-east band 19-21 Dec £327.75 (n 2), market P28; confirm intent or reopen 19-21 Dec at min 2; £396 x 0.850 = £337 upper bound (same-day sale)",
   "gbp": 337
  },
  {
   "id": "t-p04-xmas-1711",
   "status": "open",
   "prop": "P04 P13",
   "priority": "high",
   "title": "Updated 19 Dec: 16-20 Dec in progress; 24-27 Dec sold; 20-23 Dec open £634 at -7% min 2 (+2% DSO and min 3 proposed in a-p04-dec-0912); 1455 no longer shows 19-21 Dec (closure not verified)",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "28th day: engine took £108 off 13-16 Feb overnight (£1,821 -> £1,713 = 457/423/417/416); stage 1 carried: DSO -2% -> +10% (about £1,923); no comp refresh since 15 Dec (P25 / -9% kept, supported card about £553, estimate); re-price comps; £210 x 1.000 x 0.88 x 0.533 = £98 (estimate, upper bound)",
   "gbp": 98
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 19 Dec: confirm Camden is not handed back and record it; gates the January DSO removal (a-discount-cut)",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 19 Dec: payout on cancelled 9-14 Dec and Standard terms NOT CHECKED; your call on stricter terms inside 14 days; no Booking.com discount touched",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 19 Dec: Booking.com 9-14 Dec stay: base £502.80 for 5 n; open the reservation for the 12-13 Dec price and any modification charge (extranet, WAF); about £345-£521 at stake (estimate, carried)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 19 Dec: Airbnb 28 Nov-1 Dec reduced after check-out (room £517.90 -> £210.07); possible clawback £260.30 (NOT VERIFIED); check Airbnb Earnings > Transaction history",
   "gbp": 260.3
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Still live 19 Dec: Airbnb 3064856 Monthly 25%: 3-31 Jan -£1,201.75 = 25.0% of £4,807, -£240.35 vs policy 20% per 28-night stay (none on the books); 3090701 at 20%; set Monthly 20% on 1571600691689064213",
   "gbp": 240.35
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 19 Dec: delivery date (or cancelled) not given; update policy listing_facts.P20.block_20_21_nov",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 31: Airbnb capacity 6 (26-27 Dec at 6 search guests £589.33 incl. £40 extra guest; personCapacity 6) vs policy max 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 19 Dec: policy min stay ended 30 Nov; live: 3-7 and 28-30 Jan min 2; 16-27 Jan min 3; 26 Dec min 1; 27-31 Dec min 5-6; Feb min 4 (11 nights); Corentin to state the rule and record it",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 19 Dec: unlogged overnight engine cuts with no DSO change: P05 -£595 (28/28 open nights; cause NOT CHECKED), SEG -£447 (comp-central reason: OBA -7% -> -11% on 29 Dec-1 Jan, 2 Jan +10% -> -11%), P12 -£205; P11 customizations read: OBA Aggressive (-30% at 10% occupancy within 15 days) + Booking Recency ON; P11 open average -44.7% vs P50 on a base -3.7%. Read P05 customizations and reason; Booking Recency off on SEG, P11, 3064856, 3090701; OBA Market Driven on 3166592, 3588993, 3064196, 3064856, 3593000, 3593001, 3547481, 3562176, 3288517; not quantified (£1,247 of open-night price lost overnight)",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 32: strict rule FAIL eleventh night, 5/18 (all blocked or pinned; P09 / P08 missed by 70 s / 51 s); P05 no recorded push for 47 h 27 m (17 Dec 07:16:57Z -> 19 Dec 06:44:34Z) while it lost £595; no live listing pushed overnight for seven nights; P06, P13 x2, P20, P04, SEG, EW13, EW19 cross 24 h at 07:20-08:20Z today; read-triggers-refresh test not supported; decide the rule, raise with PriceLabs support",
   "gbp": null
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Offer day 28: every SEG card 0.72 x Smoobu + £165; 29 Dec-3 Jan £2,220.48 vs Smoobu £3,084 (-£863.52); 31 Dec-3 Jan -£496.16. NYE call (reconciled): +10% DSO on 29 Dec-2 Jan (29-30 Dec +5% -> +15.5%, 31 Dec +20% -> +32%, 1-2 Jan -2% -> +7.8%; £3,084 -> £3,392; cards P0 / -7% to -15% vs rated, P9-P33 of the band; market list over P75 = P50 after the 0.72 layer; OBA -7% -> -11% overnight); +£308 x 0.720 x 0.767 = £170. Offer is Corentin's separate call (0.18 x £3,084 x 0.767 = £426), do not stack; no SEG Airbnb booking for 20 days; confirm property, channels, capacity, cleaning, base 450; map",
   "gbp": 170
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 19 Dec: NOT CHECKED (WAF): Scott Ellis Booking.com 3-24 Jan, 21 n, £189.46/n all-in, P0 / -37% kept (survivor bias); which promotions stacked, intended on long stays? No Booking.com discount proposed for change",
   "gbp": null
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 19 Dec: free Airbnb fixes (lift P13/P04/P12; view/balcony; P20 parking in first photo); no Free cancellation pill on ours; P13 twin visibility rotates in search (3064856 missing 10-13 / 16-19 Jan, 3090701 missing 28-31 Jan; why NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 19 Dec: deadline passed (20 Nov); no decision recorded: £1,000 hold / waiver / ID check; record in policy",
   "gbp": null
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 19 Dec: P04 £120 (fee element now on the 24-27 Dec record), P06 £80, P20 +£40 at 6 search guests, P05 £20/night above 6, Eagle Wharf £15 per extra guest; confirm and record",
   "gbp": null
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 19 Dec: Booking.com Monthly-plan 28-night minimum not enforced on the 14-18 Nov stay; checked under t-bcom-minstay-1811 (NOT CHECKED, WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Updated 19 Dec: visible 12% early booking not in policy: yours, or 0%?; far-out cards 0.880; P05 21-29 Jan card factor back to about 0.90 (0.86 on 18 Dec) after the room fell 6-8%; cause NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Unchanged 19 Dec: 5.0 from 5 reviews (comp median 4.805 / 18.5); target 8 reviews by 31 Jan; parking first photo; capacity 6 (t-p20-guests-1911); review request after the stay in house from 19 Dec",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 19 Dec: add Scott Ellis, EW13, EW19 (and a ref for 3090701) to id_map and the Smoobu export; Smoobu pagination fault day 23 (922 rows, 920 unique); PriceLabs booked_price is rewritten after booking (EW), so rate_leak_* uses a moving reference; user_price lags price (comp-central) and must not stand in for Smoobu; rate_leak_next_30 top level null and omits 3090701; forward_occ_30 counts blocked nights and starts tomorrow",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 19 Dec: titles for Barking and Camden; P05 Airbnb title change date NOT CHECKED; Eagle Wharf 13 / 19 own titles",
   "gbp": null
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Unchanged 19 Dec: P12 20-28 Dec cancelled (fee kept NOT CHECKED); carried: P11 9-14 Dec, P06 17-24 Dec, P12 7-15 Dec, 28 Dec-6 Jan, P11 4-8 Dec, P13 22-27 Dec, P11 25-27 Nov",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Unchanged 19 Dec: EW long stays commission £682.21 / £1,062.50 (15.5%); P20 Airbnb 8-16 Jan 15.5% of room + cleaning; carried P11 9-14 Dec 18.0%; accept or challenge",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "19 Dec: P13 comp 1016465248942791796 retired (not bookable in 60 days, inferred) and replaced by 1546299047990791016 (4.47 (51), 0.79 km); P04 985683261536682900 no price day 2 (listing live); P01 1684834789445533643 not returned day 9 (replace by 21 Dec if no new review); 'not returned = booked' weakened (comps reappeared on P20 / P13); SEG kept n 0 on tonight and every NYE stay; P20 26 Dec like-for-like n 0 (15th day); comp-east sent two read-only calls in one message (rule slip); PriceLabs Competitor Listings not enabled, so RGI cannot be measured",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 19 Dec: Notting Hill Vrbo copy (last push 24 Feb 2026) recommended 'Unavailable', cause UNKNOWN; keep or remove (P02 blocked on purpose)",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 19 Dec: Barking 1657 Weekly 18% -> 15% (£244.33 realised, carried); Last-minute 15% on 1657 (now shown as a card line): keep and record or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 19 Dec: St John's Wood 6-9 Nov paid 0.639x PL: send the price breakdown (same request as t-p05-0611feb-0412)",
   "gbp": null
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 19 Dec: long stay 10% from 5 nights live (11-16 Feb card -£220.80); keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 19 Dec: P06 4.36 (14) vs kept median 4.67 (35); q -0.124; review text NOT READ; answer it; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 19 Dec: Shepherd's Bush 12-16 Oct commission 26.3%: re-test on the room + cleaning basis",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Updated 19 Dec: long stay 10% on 5+ nights on both twins (3-10 Jan card 0.765, -10% vs Weekly policy): keep and record, or 0%; comp-west fit says the Smoobu last-minute rule is still -15% within 28 days (policy 21 Oct: -10% within 14 days): confirm under a-airbnb-rules",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 19 Dec: 3064856 4.21 (14) (q -0.15 cap); 3090701 4.42 (12) (q -0.14); comp median 4.75; review text NOT READ; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 7: every Scott Ellis Airbnb card = 0.72 (0.80 same day) x Smoobu + £165 per stay; £150 cleaning + £15, which fee NOT CHECKED; Booking.com cleaning £150; record it or revert",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Unchanged 19 Dec: connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "No booking created, cancelled or repriced on any unit; forward change is window roll only",
   "evidence": "reservations.csv byte-identical to 18 Dec; last 30 165 - 7 + 4 = 162 (38.6%, £34,919.60); next 30 handback-aware 97 - 4 + 1 = 94/196 = 48.0% (£25,516.26); continuing 103/226 = 45.6%; pickup +15 n / +£1,912.90 unchanged"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "P20",
   "title": "27 Dec-3 Jan Airbnb record carries a cancellation-payout text while booked",
   "evidence": "modifiedAt 18 Dec 15:03 (Smoobu), no field change; price-details text 'Cancellation Host Fee £302.84 / Cancellation Payout £1,650.94'; room £1,803.78, 7 n in next 30; PriceLabs shows booked; status NOT CHECKED"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P11",
   "title": "Pace swing to -19.3% is a STLY artefact",
   "evidence": "6-20 Jan 2026 stay (14 n, £1,594.95) booked 19 Dec 2025 entered STLY today (+12 n / +£1,367.10); 18 Dec +20.5%; history from Dec 2025; not used to classify"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "Portfolio",
   "title": "Refresh day 32: strict rule FAIL 5/18 (eleventh night); P05 47 h without a push",
   "evidence": "passes all blocked or pinned; P09 / P08 missed by 70 s / 51 s; P05 17 Dec 07:16:57Z -> 19 Dec 06:44:34Z = 47 h 27 m; unlogged refreshes P06 07:20Z, P13 07:42Z, five listings 08:19Z, P05 06:44Z, P13 Vrbo 06:28Z, P03 03:13Z; PriceLabs = Smoobu 14/14"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 still on sale after the handback; Reyhan cut 20-22 Dec again",
   "evidence": "51 open nights 20 Dec-17 Feb, £10,864 (Smoobu = PriceLabs); 18 Dec 12:27:05Z 20-22 Dec -5% -> -8% min 2 (-£21); engine -£205"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P12 P11",
   "title": "Reyhan's 18 Dec batch: 6 entries, 3 saves, two different IP addresses on one login (sixth day)",
   "evidence": "12:27:05-12:27:38Z; P12 20-22 Dec -8% min 2; P11 23-25 Dec -1% -> -4% min 2 (-£20); P11 18 Dec +10% min 1 (unsold); Vrbo copies updated"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P05 SEG P12",
   "title": "Unlogged overnight engine cuts against the cut-PriceLabs-discounts direction",
   "evidence": "P05 £15,956 -> £15,361 (-£595, 28/28), SEG £11,327 -> £10,880 (-£447; 2 Jan 608 -> 519), P12 -£205; no DSO change; P11 OBA Aggressive + Booking Recency ON; P11 open average £164.33 vs P50 £297 (-44.7%) on a base -3.7%"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P04 P13",
   "title": "Standing-policy conflicts still live",
   "evidence": "P04 20-23 Dec min 2 (159/158/157/160) vs min_stay_rule 3; P13 twins identical on 16 open nights (3-17 Jan and 17 Feb) vs twin_listings"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG",
   "title": "Scott Ellis 19-21 Dec is the last stay in the Booking.com window; Airbnb sells it",
   "evidence": "Smoobu 19 / 20 Dec £403 / £367 open, min 2; 18 Dec unsold; Airbnb £781 total (room £616 = 0.80) at search guests 2/4/6; expected Standard £464 / £423 = £887; Booking.com NOT CHECKED (live check refused ~07:00Z)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG",
   "title": "Scott Ellis 20% Special offer day 28 on NYE",
   "evidence": "29 Dec-3 Jan £2,220.48 vs Smoobu £3,084 (-£863.52); 29 Dec-2 Jan -£718.20; 31 Dec-3 Jan -£496.16; no SEG Airbnb booking for 20 days; +£15 per stay day 7"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "EW13 EW19",
   "title": "PriceLabs rewrote booked_price on the EW long stays; 0.68 reference kept",
   "evidence": "EW13 35 booked nights £6,252 -> £8,248 (= 18 Dec nightly prices); EW19 48 nights £8,951 -> £12,463; paid £4,251.36 = 0.6800 of the 18 Dec value to the penny; ledger £5,887.34 / £8,486.20 unchanged"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 on sale post-handback, including tonight",
   "evidence": "55 open nights £11,850 (Smoobu 19 Dec-20 Feb); Airbnb 19-21 Dec £421.60 room (0.850), 20-27 Dec £1,349.44; Vrbo copy pushed 18 Dec 12:27:53Z; Booking.com NOT CHECKED"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 still sells booked P04 nights (day 50)",
   "evidence": "2-5 Jan £599.41 over the booked 2-3 Jan; 19-21 Dec no longer shown (cause NOT CHECKED)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13",
   "title": "Open EW13 Airbnb cards below the £150 floor",
   "evidence": "20-22 Dec £144.36/n, 20-23 Dec £144.00/n, 3-4 Jan £149.76 (0.72 x Smoobu); floor is the PriceLabs min, applied before the Airbnb layers"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "3064856 Monthly 25% vs policy 20%; twins identical on the cards",
   "evidence": "3-31 Jan Monthly -£1,201.75 = 25.0% of £4,807, -£240.35 vs 20%; 3-6 Jan £527.13 and 3-10 Jan £1,030.50 on both twins"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P11",
   "title": "P11 January under the market on every open night while Camden is ahead of last year",
   "evidence": "29 of 29 open January nights under the mixed P50, 12 under P25; Camden January 22.7% (+2.9 vs STLY)"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P11",
   "title": "Missed compression 4 n / £57.6 on the darts block (was £29.7)",
   "evidence": "P11 23 / 24 / 25 Dec £16.5 / £18.5 / £13.5, 3 Jan £9.1; about £20 from Reyhan's -4%; caveat: Camden not compressed on 23 Dec (44.1% vs 56.1%), 25 Dec -13.4 vs STLY"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "Arsenal v Man Utd 20 Dec: N1 compressed, both EW flats open under the fortnight",
   "evidence": "N1 64.8% vs 54.0% (+6.0 vs STLY); EW13 £203 vs £213.7 (-£10.7); EW19 £220 vs £237.6 (-£17.6)"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "SEG",
   "title": "SEG NYE over P75 on the list basis; 31 Dec now under P90",
   "evidence": "29 Dec-2 Jan £3,084 vs P50 £2,211 / P75 £2,761; 31 Dec £732 vs P90 £763; NW8 31 Dec 67.9% vs fortnight 49.9%"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P04",
   "title": "P04 January under P50 on 28 of 28 nights",
   "evidence": "Barking January 8.2% (-0.8 vs STLY); engine OBA, not the market; 5 nights under P25"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Forecasts 17 Jan hit 4 of 6",
   "evidence": "P11 148, P04 129, P13 163 / 163 hit; P12 -£11 and P20 +£24 missed; P20 moves up at the 30-day edge"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 bookable on Airbnb on 14 of 15 stays, day 16; Reyhan's -8% not supported",
   "evidence": "tonight £547 card; 19-28 Dec gap £2,124; 20-23 Dec band P25 / -15.4% (n 8), supported room 235-276 (+1% to +18%); 24-28 Dec about -7% to -8%; recommend fix-listing"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 January +15% supported; 20-24 Dec about +10%",
   "evidence": "4-16 Jan comp P0-P25, -21% to -26% vs median (n 3-5), band -18% to -26% (n 14-17); 22-24 Dec band n 3 +5% to +24%; market P44-P46; comp 1577633201778145138 down £15-36/n again"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 sells 2-4 / 3-5 Jan over the booked stay",
   "evidence": "2-4 Jan £452, 3-5 Jan £420; 19-21 Dec and 1-night 19-20 Dec not returned (not proof of closed)"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG NYE P0 vs rated comps after an OBA cut; +10% supported; tonight hold",
   "evidence": "reason: OBA -7% -> -11% (29 Dec-1 Jan), 2 Jan +10% -> -11%; 29 Dec-2 Jan £503.00 P0 / -9%; 31 Dec-3 Jan £480.33 P0 / -15% (n 3); band P9-P33 (n 6-11); tonight P20 / -44% of the band; 20 Dec orphan if tonight unsold"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "P05 January -5% DSOs not supported",
   "evidence": "4-7 Jan £380.33 P0 / -2% kept; without -5%: P67 / +2%, 21-24 +5%, 24-27 +9%, 25-29 +7%, all inside the +9.6% quality line"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "P11 23-25 Dec -4% not needed; January -5% not supported",
   "evidence": "23-25 Dec P67 / +2% kept before and after, recommend hold; 11 of 12 January stays P17-P43, recommend +5%"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "PriceLabs price, not user_price, matches the live cards",
   "evidence": "SEG 19-21 Dec £781 = 0.80 x (403 + 367) + £165; user_price still shows pre-08:19Z 18 Dec values"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "EW December: fix-listing 0%, no cut; floor never binds",
   "evidence": "EW19 tonight P50 / -13%; EW13 20-22 Dec P53 / +2% wider; next 7 29% / 43% vs 56%; lowest open night £198; EW19 30 Dec £407 P40 / 0% wider (n 5)"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "P13 15-20 Jan under the quality line; +5% supported; Airbnb 0.85 inside 28 days inferred",
   "evidence": "15-18 Jan P29 / -21.4% (-7.5% / -9.4% vs the line) after a 4-5% overnight fall with flat comps; cards fit 0.90 x 0.85 inside 28 days exactly (old Smoobu -15% rule); 3-14 Jan P30-P33, +3%"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "P20 January still under the line",
   "evidence": "3-6 Jan P20 / -18.9%, -4.6% under x0.85; +3.1% supported; 16-19 Jan P25 on the line, +5.3% supported; capacity 6 day 31"
  }
 ],
 "top5": [
  "Scott Ellis 19-21 Dec (Corentin's Booking.com question) is tonight and the last stay in the window: Smoobu and PriceLabs open at min 2 (£403 / £367), Airbnb sells it (£781). Check the property page with 2 adults, then the rate plans on Room 1770470801, then test 29 Dec-2 Jan (lead time / cut-off). Hold the price; if still open at 23:00 London set 20 Dec min 1. NYE: +10% DSO on 29 Dec-2 Jan (£3,084 -> £3,392); the 20% offer is a separate call, do not stack.",
  "P12 day 16: 55 open nights (£11,850), Airbnb sells tonight (£421.60 room), Reyhan cut 20-22 Dec again (-8%): close it everywhere or update policy.handbacks.P12 today. Close 1455 on 2-3 Jan now (day 50). Confirm or revert the P06 reopening (day 11).",
  "Confirm the P20 27 Dec-3 Jan Airbnb stay is live (modified 18 Dec 15:03 (Smoobu) with a 'Cancellation Payout' text; 7 n / £1,803.78). Reyhan's 18 Dec batch (a-reyhan-1812, two different IP addresses on one login, sixth day): revert P11 23-25 Dec -4% to -1%; P12 -8% goes with the handback decision; ask who else uses the login.",
  "Turn off the engine cuts: P05 -£595, SEG -£447 (OBA -7% -> -11%), P12 -£205 overnight with no edit. Read P05's customizations; Booking Recency off and OBA Market Driven on the live flats. Refresh day 32 FAIL 5/18; P05 47 h without a push.",
  "Undo the PriceLabs discounts the comps reject: P05 4-7 and 21-28 Jan to 0% (+£249); P04 20-23 Dec to +2% (min 3) and 4-16 Jan to +5%; P20 3-7 and 16-27 Jan to 0%; P11 January to 0% (29 of 29 nights under the market P50); P13 -2% / -3% and 15-20 Jan 0% / -1% (twins distinct). EW: remove Reyhan's December cuts before the Arsenal night; floor back to 165."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "19-20 Dec blocked (212 / 184 = £396); last managed night 20 Dec; reopen or confirm (last chance); numbers only otherwise"
  },
  {
   "ref": "P02",
   "change": "Intentional block; 3 Jan 145 -> 132, 18 Jan 152 -> 140; pushed 00:11:10Z; Vrbo copy still 'Unavailable'"
  },
  {
   "ref": "P03",
   "change": "Intentional block; 31 Dec 487 -> 445 (-8.6%); unlogged Channex push 03:13:46Z"
  },
  {
   "ref": "P04",
   "change": "No edit; 20-23 Dec £634 at -7% min 2 (+10% supported; min 2 vs policy); January under P50 28/28 (+15% supported); 1455 day 50 no longer shows 19-21 Dec but sells 2-5 Jan over a booked night; next 30 40.0%"
  },
  {
   "ref": "P05",
   "change": "Engine -£595 on 28/28 open nights with no edit; no recorded push for 47 h 27 m; -5% DSOs on 4-7 / 12-31 Jan not supported; Valentine's £1,713; next 30 66.7%"
  },
  {
   "ref": "P06",
   "change": "24-26 Dec £1,206 open (Airbnb £1,051.58); unlogged 07:20Z refresh; next 30 81.2% (13/16); block from 4 Jan (day 11)"
  },
  {
   "ref": "P07",
   "change": "Intentional block; numbers only; market P60-P84"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 05:35:18Z (missed 24 h by 51 s)"
  },
  {
   "ref": "P09",
   "change": "Handed back; rating 5.0 (5); pushed 05:09:09Z (missed 24 h by 70 s)"
  },
  {
   "ref": "P10",
   "change": "Handed back"
  },
  {
   "ref": "P11",
   "change": "Reyhan 23-25 Dec -1% -> -4% min 2 (revert to -1%) and 18 Dec +10% min 1 (unsold); in house from 19 Dec; January 29/29 under market P50 while Camden +2.9 vs STLY; pace -19.3% is a STLY artefact; next 30 40.0%"
  },
  {
   "ref": "P12",
   "change": "Day 16; Reyhan 20-22 Dec -5% -> -8% min 2 (-£21); engine -£205; Airbnb sells tonight (£421.60 room); 55 open nights £11,850; continuing next 30 30.0%"
  },
  {
   "ref": "P13",
   "change": "No booking, no edit; twins identical on 16 open nights; 15-18 Jan P29 / -21.4% (+5% supported, new); Airbnb 0.90 x 0.85 inside 28 days inferred; comp replaced; Monthly 25% gap -£240.35; next 30 50.0%"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 nights £565; 0 / 0 / 0% booked; P100; tonight open; numbers only"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); reference comps 18-20 Jan £174.25 (n 6)"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £143-£238"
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
   "change": "No edit; in house from 19 Dec; 26 Dec 539 -> 522; 17 Jan 202 -> 226 (engine); 27 Dec-3 Jan record with a cancellation-payout text (status NOT CHECKED); capacity 6 day 31; next 30 73.3%"
  },
  {
   "ref": "Scott Ellis",
   "change": "18 Dec unsold; 19-20 Dec open £403 / £367 min 2 (Airbnb £781; Booking.com NOT CHECKED); engine -£447 (OBA -7% -> -11%); NYE £3,084, cards P0 vs rated; offer day 28; no Airbnb booking 20 days; next 30 76.7%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "No booking change; booked_price rewritten (£6,252 -> £8,248; 0.68 reference kept); open 20-28 Dec and 3 Jan; Arsenal 20 Dec -£10.7 vs fortnight; cards £144.00-£149.76 under the floor; next 30 66.7%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "No booking change; 18 Dec lapsed; tonight open £252; 30 Dec 326 -> 356 (engine); Arsenal 20 Dec -£17.6; next 30 86.7%"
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
   "reason": "40.0% vs 23%; January under P50 28/28; recommend +10% / +5%; +14.9% vs 2-BR P50 £174"
  },
  {
   "ref": "P05",
   "base": "580 / Unavailable",
   "recommendation": "Hold 580 and record it; no further rise; levers are the -5% DSOs and the OBA",
   "reason": "66.7% vs 44%; q +0.096; January P0-P75 under the +9.6% line; +1.2% vs 4-BR P50 £573"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only)",
   "reason": "reopening unconfirmed; q -0.124; -15.2% vs P50 £421"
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
   "reason": "40.0% vs 38%; January P17-P43, recommend +5%; -3.7% vs P50 £297; open average -44.7% vs P50 from stacked adjustments"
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
   "recommendation": "Keep 270 and record it (ninth day); 250 not supported",
   "reason": "50.0% vs 35%; January P29-P33; at 250 3-6 Jan about £163 = P22 / -11%; +24.4% vs P50 £217"
  },
  {
   "ref": "P14",
   "base": "565 / 523",
   "recommendation": "Numbers only",
   "reason": "0% vs 33%; 60 of 60 at £565; P100"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 331",
   "recommendation": "Conflict: confirm 350 or record 330; January lever is the DSOs",
   "reason": "73.3% vs 32%; January P20-P43; +32.0% vs P50 £250"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+15.7% vs 3-BR P50 £389; next 30 76.7%; NYE card P0 (0.72 layer)"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs 1-BR P50 £174; next 30 66.7%; 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs P50 £174; next 30 86.7%"
  }
 ]
}
```
