# Seeker Estates - Daily revenue report, 2026-12-16 (Wednesday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them.**

**Inputs**
- `reports/2026-12-16/kpi_pack.json` and `kpi_summary.md`.
- All seven sections in `reports/2026-12-16/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-15/daily-report.md`, the dashboard action list (16 Dec, before this step: 61 open), the full id list, the overnight brief, and `data/policy.json` (read first).
- The kpi_pack was built before the agents appended today's `market.csv`, `comps.csv` and `channel_checks.csv` (`missing` lists all three as empty), so ARI, RGI and price percentiles are null in the pack; the sections use the appended rows.
- **The kpi_pack `forward_occ_30` covers 17 Dec-14 Jan (29 nights, the price-file span) and leaves out tonight. The forward rows on the scoreboard use occupancy.md (Smoobu 16 Dec-14 Jan / -13 Feb, live GET 07:06Z).**
- I made no PriceLabs, Smoobu or OTA call. Sizing uses `data/snapshots/2026-12-16/prices.csv` and the sections. **PriceLabs = Smoobu on every open night of the 14 compared listings (no difference over £2)**; not verifiable for 3090701, Scott Ellis, EW13 and EW19 (no Smoobu column). Scott Ellis 17-18 Dec differs between PriceLabs (382 / 402) and Smoobu (377 / 388) because Scott Ellis has not been pushed since 15 Dec 07:46Z (channel §4b).
- I used no guest data, no reservation guest counts and no booking or reservation reference numbers. "Search guests 2 / 4 / 6" are search parameters. No staff IP or email address is reproduced anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- P02/P03/P07 blocks are intentional; numbers only. **P06 is listed under `intentional_blocks` with no date; its Smoobu block still starts 4 Jan 2027, so 16 Dec-3 Jan is counted as inventory and the reopening stays with you as "confirm or revert" (day 8).** P14 numbers only (special setup).
- P13 is one flat (3064856 + 3090701). The two listings must differ slightly and never be identical (they differ by £0.50-£1.00/n on January cards: section 10).
- **P04 is never open for fewer than 3 nights.** Reyhan's new 20-23 Dec min 2 goes to you as "confirm or revert".
- Not raised again: Booking.com +15% markup and derived plans (only whether +15% is live); Visibility Booster; 15% weekly / 20% monthly stay discounts (only gaps beyond them); Booking.com promotion stacking (size only); P20 max 4 guests (the capacity-6 display stays confirm or revert); P11 darts +5% (`darts_override_24oct`: only whether Reyhan's -2% conflicts with it).
- **Handbacks: P08, P09, P10 out; P01 after 20 Dec. P12 after 13 Dec per policy, shown both ways.** A new Booking.com stay on P12 was taken after the handback date (section 3). Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion. **Reyhan's edits that conflict with a standing decision go to you as "confirm or revert"; the ones that follow the evidence are recognised as such** (this time most of them do: section 2).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** Reported separately; in no portfolio KPI.

**DSO sizing method used in every row:** new price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night. Live price = Smoobu = PriceLabs `price` (`prices.csv` 16 Dec). Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`) as run by the comp sections; any override is stated with its reason. Where a night sits on a PriceLabs floor, the pre-floor price is estimated from the `reason` breakdowns (labelled estimate).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".

## 0. Data reconciliation and process notes (read first)

1. **Process: comp-central sent two read-only `get_listing_prices` calls (P11 and EW13) in one message**, against the one-at-a-time rule. Both were read-only and returned 200; nothing was written. Every other PriceLabs call by every agent went out on its own (pricelabs 21, market 17, comp-west 11, comp-east 7, comp-central 4, channel and occupancy 1 each).
2. **comp-west: 0 of 871 Airbnb search pages came back without prices today** (30 yesterday, re-fetched). The audit is now a daily check line. Days before 15 Dec were not audited.
3. **Staff personal data and the IP count.** The sections disagree on how many addresses were used: pricelabs, channel, market and comp-east say **three**; comp-central and comp-west say "two", but they only looked at the 23:49-23:55Z batch. The 15 Dec saves came from **three different IP addresses on one login in total** (one for the 13:27Z batch, two alternating within the night batch). This report uses "three different IP addresses on one login" for the day and prints no address and no email.
4. **P12 handback day count: day 13 used.** comp-east says 12 in places ("day 12, including tonight") and 13 elsewhere; pricelabs C2 says "day 14". Yesterday was day 12, so today is **day 13**.
5. **P12 Booking.com stay cleaning:** the Dispatcher brief says "no cleaning line"; occupancy and channel found a £150 cleaning element in the Smoobu price elements (total £1,648.33). The empty `cleaning_gbp` cell in `reservations.csv` is a column gap. Revenue figures here are room only, as every day.
6. **`rate_leak_next_30` and `booked_price`:** `booked_price` rolled on 91 of 101 nights booked on both days (channel §12); it is neither the at-booking price nor today's price on the two new stays. Read the leak figures as "paid vs a moving reference". The pack still omits 3090701.

## 1. Overnight: TWO new stays, nothing cancelled

**Whole Smoobu account (mapped and unmapped): 2 new records, 0 removed, 1 touched** (occupancy, channel). `reservations.csv` 727 -> 728: +2 new, -1 aged out. PriceLabs `get_pms_reservations` (Smoobu, booked 15-16 Dec) returns the same two stays.

| New stay | Made | Nights | Room (per night) | Cleaning | Price at booking | Paid vs price | Where it sits | View |
|---|---|---|---|---|---|---|---|---|
| **P12 Booking.com 20-28 Dec** | 15 Dec 23:29 (Smoobu), lead 5 | 8 | **£1,498.33 (£187.29/n)** incl. VAT £249.72 | £150 (price elements) | Smoobu / PriceLabs **£1,902** (216/225/220/224/236/250/255/276, 15 Dec 07:05Z) | **0.788x** (verified); **about 0.745x** if Reyhan's 13:27Z P12 premiums had already pushed (at-booking about £2,011, estimate; NOT CHECKED, the 23:54Z push overwrote the push time) | PriceLabs market **P29**; Airbnb band **P0, -33% vs band median £280.44 all-in (n 10)**; supported £238-280/n all-in (comp-east) | **Continuing view only** (after the 13 Dec handback per policy) |
| **P20 Airbnb 8-16 Jan** | 15 Dec 16:29 (Smoobu), lead 24 | 8 | **£1,139.84 (£142.48/n)** | £150 | PriceLabs **£1,571** (194/195/180/186/192/199/208/217) | **0.726x** (verified); policy Weekly alone = 0.85 | comp-west **£161.23/n all-in = P11 of 9 comps, -36.4% vs median £253.50**; room below PriceLabs market P25 every night | Both views |

- **P20 0.726x decomposed (channel §1):** Weekly -15% (policy) -> hidden Airbnb 0.9 (shown on today's 16-23 / 16-24 Jan cards, 0.765 on 7-8 night stays at lead 31) -> **about 5.2% more that no card shows (0.948, -£61.98, estimate)**. No standard layer fits to the penny; candidates (graded last-minute, special offer, Smoobu rule, unseen price change) are NOT CHECKED. Goes to a-airbnb-rules.
- **P12 0.788x (channel §2, estimate):** best fits are **Monthly plan on an 8-night stay x one 10% promotion x -5% occupancy = £1,498.64 (31p off)**, or Weekly x a 15% promotion x -5% occupancy (£1,503.85). The Monthly fit repeats the Barking finding (`booking_monthly_rate_issue_24oct`: the 28-night minimum is not enforced). Commission £247.25 = 15.0% of £1,648.33 (no Booster excess). Extranet NOT CHECKED (WAF). Size only (policy `booking_stacked_promotions`).
- **Aged out of last-365:** a P11 Airbnb 11-15 Dec 2025 stay (£468.00). Its last night had already left the window yesterday, so no 365-day figure moved; it moves the P11 booking profile only (73 bookings).
- **Touched, no value change:** P06 Booking.com 17-24 Dec (`modifiedAt` -> 16 Dec 00:20:13, Smoobu); cause NOT CHECKED.
- **Availability / min-stay changes (16 Dec-11 Feb):** P12 20-27 Dec closed (new stay); P20 8-15 Jan closed (new stay); min 3 -> 2 on P12 16-19 Dec, 10-14 and 17-21 Jan; P20 16 Dec, 5-7 and 28-30 Jan; P11 16 Dec, 23 Dec, 3-7 and 10-14 Jan; P13 3-7 and 10-14 Jan; P04 20-21 Dec; **P06 tonight min 2 -> 1, £293 -> £251**. **All of these min-stay steps are Reyhan's 15 Dec DSO saves, not the lead-time rule** (pricelabs, market, comp-west); only the 13 Feb steps (P12, P03, P06) are the 60-day edge.
- **15 Dec lapsed unsold: 5 mapped unit-nights, £1,419 list** (P04 £134, P06 £297, P11 £170 darts, P14 £565, P20 £253); continuing adds P12 £199. EW19 £194 lapsed (unmapped).
- **Tonight (16 Dec) open: 4 mapped unit-nights, £1,255 list**: P06 £251 (min 1), P11 £190 (darts), P14 £565, P20 £249. P04, P05, P13 booked. **P12 £246 open (continuing view).** Unmapped: **EW13 £400 min 1 open**, EW19 £202 open, Scott Ellis blocked.
- **P04 checked in today** (Airbnb 16-20 Dec, made 30 Nov). The unsynced 1455 can still take a check-in tonight on top of it (section 9).

## 2. Reyhan's 15 Dec edits: 36 log entries, two batches (new id a-reyhan-1512)

**Source:** pricelabs (a), (c), H1, H3; channel §10; market §3e; comp-east "What changed"; comp-central "Overnight"; comp-west sources. `get_user_logs` listing: **36 entries, all Reyhan**, in two batches: **13:27:02-13:27:44Z (P12 premiums, 4 saves + Vrbo copies)** and **23:49:09-23:54:51Z (8 listings, 19 saves + Vrbo / twin copies)**. Group and account logs empty; no base, min or max change; no customization change on the 8 listings read. **The saves came from three different IP addresses on one login.** The 23:50-23:55Z push wave was triggered by these saves (each listing pushed 17-77 s after its last save), not by the nightly schedule.

**Login question (for you, no names or addresses needed): three different IP addresses on one login in one day, two of them alternating within seconds (same pattern as 14 Dec). Does anyone else use Reyhan's PriceLabs login?** Who was behind each address: NOT CHECKED.

**This time most edits cut PriceLabs discounts, in line with your direction.** Recorded as a new item, **a-reyhan-1512** (id checked: not in the existing id list). What is still live from the 14 Dec batch stays in a-reyhan-1412 (updated in place).

| Save (15 Dec, Z) | Listing | Edit (was) | Effect on open nights | Evidence | Verdict |
|---|---|---|---|---|---|
| 23:50:58 | **P20** | 15-17 Dec price DSO removed, min 2 (was -5% 14-16 Dec, +5% 17 Dec) | 16-18 Dec card £302.50/n | comp-west: **16-18 Dec P50 / +8.3% (n 4)**; yesterday we proposed reverting 16 Dec to 0% | **Follows the evidence: recognise** |
| 23:51:13 | **P20** | 5-7 Jan -6% removed, min 2 | 5-7 Jan 250 / 241 / 238 | comp-west: 5-7 Jan **P43 / -0.4%** (n 7); yesterday's proposal | **Follows the evidence: recognise** |
| 23:51:26 | **P20** | 28-30 Jan -5% removed, min 2 | £663 -> £696 | comp-west: late January +5% supported | **Follows the evidence: recognise** |
| 23:53:14 / :18 | **P13** 3064856 (+3090701, Vrbo) | 3-7 and 10-14 Jan -6% -> **-2%**, min 2 | 3064856 £1,960 -> £2,012; 3090701 £1,998 -> £2,024 | comp-west: both twins now **P56, within +/-3% of the median** on 3-6 and 10-14 Jan; supported 0% (range 0 to +2%) | **Follows the evidence: recognise.** The remaining -2% stays as is |
| 23:52:54 / :59 | **P11** (+Vrbo) | January -6% -> **-3% (3-7 Jan) / -2% (10-14 Jan)**, min 2 | 3-14 Jan still fell £1,883 -> £1,831 (engine cut more) | comp-central: every January stay **P14-P50, `recommend` +5%** | **Right direction, not far enough: to 0% (row 11)** |
| 23:49:09 | **EW19** | 15-17 Dec -4% -> **-2%** min 3 | 17 Dec £210 | comp-central: no EW19 cut supported | **Right direction: to 0% (row 14)** |
| 23:51:48 | **P04** | 20-21 Dec -5% -> **-2%**; 22-23 Dec +2% -> **-2%**; **min 2 on all four** | 166/166/177/179 -> **171/173/172/173** (+£1) | comp-east: 20-24 Dec £167.50/n all-in **market P52 -> hold to +5%**; 21-24 / 22-24 Dec band -7% to +10% / -12% to +4% | **Price: inside the evidence, hold.** 22-23 Dec +2% -> -2% runs against your direction (numbers only, inside the range). **Min 2: policy conflict, confirm or revert** |
| 23:52:32 | **P11** (+Vrbo) | darts 15-18 Dec -4% -> **-2%** min 2 | 16-18 Dec 190 / 200 / 233 = £623 | conflict: comps -7%, market under P50, policy +5% (section 8) | **Hold the price; policy +5% superseded? confirm or revert** |
| 23:52:40 | **P11** | 23-25 Dec **+2% min 2** (25 Dec was +9%) | 23 Dec 220 -> 233; 25 Dec 233 | comp-central: 23-25 Dec **P75 / +10% kept**, 24-26 Dec P50 / +1%: hold | **25 Dec premium cut +9% -> +2% runs against your direction; the comps support today's level: confirm or revert (hold recommended)** |
| 23:54:36 | **P06** | **16 Dec +10% min 1** (tonight; was min 2) | Smoobu £293 -> £251, min 1 | numbers only (policy block); P06 reopening undecided (day 8) | **Policy conflict: confirm or revert** with row 3 |
| 23:54:45 / :51 | **P06** | 24 Dec +10% -> **+5%** min 3; 25 Dec +15% -> **+10%**, 26 Dec **+10%** min 2 | 24-26 Dec £1,211 -> £1,165 | numbers only; market under P50 3 of 3; comp-central 24-27 Dec P14 / -33% wider | **Premium cuts run against your direction; numbers only; rest on row 3** |
| 13:27:02-13:27:44 | **P12** (+Vrbo) | 21-23 Dec +5% min 3; 24 Dec +10%; 25 Dec +10% (was +9%); 26-27 Dec +5% min 2 | **now booked** (20-28 Dec Booking.com stay); order vs the booking NOT CHECKED | post-handback | **Moot (booked); through the handback decision** |
| 23:53:47 / :56 / 23:54:02 | **P12** (+Vrbo) | 16-19 Dec, 10-14 Jan, 17-21 Jan: price DSO removed (-5% gone), min 2 | 17-19 Dec 213/231/235 -> **262/274/285** (with the engine); 10-21 Jan £2,446 -> £2,510 | continuing view (comp-east): **17 Dec about -10%, 18-19 Dec hold; 10-14 Jan hold; 17-21 Jan about -5% (removal not supported)** | **Post-handback DSOs: confirm or revert with the handback (row 1)** |

- **Follow the evidence (recognise): P20 16-17 Dec, 5-7 Jan, 28-30 Jan removals; P13 -6% -> -2%; the softening on P11 January, EW19 15-17 Dec and P04 20-21 Dec.** These are exactly the moves we proposed on 15 Dec, or part-way to them.
- **Against your direction:** P04 22-23 Dec +2% -> -2%; P06 24 Dec +10% -> +5%, 25 Dec +15% -> +10%; P11 25 Dec +9% -> +2%; P06 16 Dec +10% with min 1 (tonight).
- **Policy conflicts still live:** **P04 20-23 Dec min 2** (policy: never under 3; 20-22 Dec is on sale on Airbnb at £263.15); **EW13 16 Dec fixed £400 min 1** (tonight; a-reyhan-1312); **P06 16 Dec min 1** (tonight).
- **Most saves also set min 2.** The January "min 3 -> 2" steps are Reyhan's DSOs, not the lead-time rule.
- **Still live from a-reyhan-1412 (updated in place):** -6% on **P20 3-4 Jan** and **P04 4-7 / 10-14 Jan**; -4% on **EW13 3-7 / 10-14 Jan**; **P05 -5% on 4-7 Jan** (not supported) and **12-31 Jan** (recognised on 15 Dec); EW13 17-23 Dec -2%; SEG 29-30 Dec +5% min 4 and 31 Dec +25% min 3.

## 3. P12 Mile End: sold after the handback, still on sale (CRITICAL, escalate)

**Source:** occupancy (P12); pricelabs C2, (c); channel §2, §3; comp-east Priority 1; market §2, §3a.

- **Policy: last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu has no such block.** Day 13 undecided. Owner agreement NOT CHECKED.
- **A new Booking.com stay 20-28 Dec (£1,498.33, £187.29/n) was taken on 15 Dec 23:29 (Smoobu)**, after the handback date, at **0.788x** PriceLabs (or about 0.745x, estimate) and **market P29 / Airbnb band P0 (-33%)**. P12 is now booked 20 Dec-5 Jan without a break.
- **Still on sale on Airbnb:** comp-east **16 of 25 rechecks bookable**, including tonight: **16-19 Dec £815 all-in (£271.67/n)**, 17-19 Dec £536, 18-20 Dec £553; channel: 16-19 Dec room £664.70 (0.850, lead 0), 17-19 Dec £410.04 (0.765). Smoobu open **16-19 Dec £1,067 (246/262/274/285, min 2)** and from **6 Jan (6-14 Jan £1,862)**; PriceLabs 43 open nights 17 Dec-14 Feb, £9,105.
- **The 17-19 Dec rise (+19/+23%) is not a +20% override.** It is Reyhan's 23:53:47Z min-2 save, which removed the -5% DSO, plus the engine (OBA about -11% -> 0% after the new stay lifted P12's next-30 occupancy 33% -> 57%; 17 Dec `reason`: seasonality -10%, demand -2%, occupancy +0%, no DSO = £262). Reyhan edited P12 twice on 15 Dec after the handback (13:27Z premiums, 23:53-23:54Z min 2).
- **Vrbo copy:** last push 15 Dec 13:32:50Z; not pushed after the 23:5xZ saves; whether it still carries the old -5% / min 3: NOT CHECKED.

| View | Next 30 (16 Dec-14 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **17/30 = 56.7%, £3,351.40** (20 Dec-5 Jan) | 17/60 = 28.3% | **-6 n / -£1,172.62 / -25.9%** (15 Dec -60.3%); 90 d -55.8%; Soft | 16-19 Dec **£1,067**; 6-14 Jan £1,862 and on |

- **Escalation (critical, row 1):** the handback is now being contradicted by sales on two channels and by repricing. **Decide today: (A) handed back** - close P12 everywhere: Smoobu > Calendar > 2699998 re-create the block from **16 Dec** except the booked 20 Dec-5 Jan; Airbnb 1414703602412646285 > Calendar: close; Booking.com extranet > Mile End > Calendar: close; Vrbo copy: stop the push; Reyhan's P12 DSOs then moot. **(B) continuing** - update `policy.json handbacks.P12` (remove the 13 Dec last night and the 2027 block note), then a-p12-hold.
- **If continuing (comp-east, estimates):** **17 Dec about -10%** (262 -> about 236; Wed-Thu stays sit P67-P88 of the band with a 4.27 rating); **18-19 Dec hold**; **6-14 Jan hold** (inside the supported range); **13-21 Jan about -5%**: restore -5% on 17-21 Jan (210/201/207/212/208 = £1,038 -> about £986; the removal is not supported). `recommend` raise +10% (30 d) is driven by the sold 20 Dec-6 Jan nights; the stay-level evidence wins on the open nights.
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 29): strict rule fails the eighth night

**Source:** pricelabs (a), (b), C1, (d); market §2, §3c.

| Listing | Push (Z) | Push-to-push | Age at 07:00Z | Trigger |
|---|---|---|---|---|
| P02 / P14 | 16 Dec 00:11:37 / 05:12:32 | 23 h 58 m 40 s / 23 h 44 m 08 s | 6 h 48 m / 1 h 47 m | nightly (blocked / pinned) - **pass** |
| P07 / P10 / P01 / P09 | 05:25:39-05:26:30 | 24 h 00 m 44-53 s | 1 h 33-34 m | nightly - **miss 24 h by 44-53 s** |
| P08 | 05:40:56 | 24 h 32 m 27 s | 1 h 19 m | nightly |
| P12, P11, P13 x2, P06, P20, P04, EW19 | 15 Dec 23:50:12-23:55:09 | 29 h 03-14 m | 7 h 05-10 m | **Reyhan's saves** (17-77 s after each save) |
| **P05 / SEG / EW13** | **15 Dec 07:45:16 / 07:46:37** | 13 h 00-04 m | **23 h 13-14 m** | **no log entry of any type: UNKNOWN** (crosses 24 h at 07:45-07:47Z today) |
| P03 (Channex) | **15 Dec 18:59:55** | 26 h 09 m | 12 h 00 m | **no log entry, third day: UNKNOWN** |

- **Strict rule (b): FAIL, eighth night: 2/18 (P02, P14).** Count stays **0 of 3**. For the fourth night, no listing edited in the daytime got a push that was not triggered by a save.
- **Redefinition as written:** **18/18 by age** (oldest P05 23 h 14 m 44 s; P05 / SEG / EW13 fail after 07:47Z); **9/18 push-to-push**; **"refreshed since 00:00Z" 7/18** (the 8 save-triggered listings miss 00:00Z by 5-10 min).
- **The P05 / SEG / EW13 refresh at 07:45-07:46Z on 15 Dec** came 30-40 min after yesterday's read-only `reason` calls on those listings (market §2). Whether a `reason` call triggers a re-price is NOT CHECKED; today `reason` was called on P12, P20, P04, EW13 and SEG (07:12-07:15Z), so a daytime push on those tomorrow would support it.
- **Price effect pending:** 31 Dec enters the 0-15-day band: **SEG £865 -> about £755 (pricelabs) / £750-800 (market)**; EW19 £329 -> about £336 (both; estimates). 15 Jan enters the 16-30-day band (section "Event compression" has the market figures). **SEG 31 Dec and EW13 15 Jan step only when those listings are refreshed.**
- **Forecast record:** 14 Jan **3 of 7 within £1** (P12, EW13, EW19); 30 Dec **0 of 2** (SEG £674 forecast vs £633 actual: the 0-15-day band fell to -4%, not +1%). The misses are OBA re-ratings after new bookings (P20 up) or falling own occupancy (P04 down).
- **Recommendation (row 8, unchanged):** adopt the redefinition **with** the "refreshed since 00:00Z" clause; ask PriceLabs support (1) why daytime-touched listings drop out of the nightly push, (2) what triggered the 15 Dec 07:45Z P05 / SEG / EW13 refresh and the three unlogged P03 Channex pushes, (3) why the P02 Vrbo copy shows "Unavailable". Until answered: batch DSO edits before 00:00Z. **Who presses Sync Now or raises the ticket is your or Reyhan's call.**

## 5. Engine moves overnight (not edits): occupancy bands re-rated after the new stays

**Source:** pricelabs (c), (e); market §2; comp-central; comp-west; comp-east. **The market was flat** (bedroom P50s -£4 to +£2; next-30 market occupancy -1 to +1 point; demand cells -0.8 to +3.0 vs the 15 Dec pull): **nothing in the market explains any move of 5% or more.**

| Listing | Move | `reason` today | Cause |
|---|---|---|---|
| **P20** | **3-7 Jan 196/207/204/199/194 -> 225/235/250/241/238 (£1,000 -> £1,189)**; booked 8-14 Jan +10-17% | 3 Jan: seasonality -19%, demand -10%, **OBA +0% (was -15%)**, DSO -6% = £225 | **Engine, mainly** (new 8-16 Jan stay lifted next-30 occupancy 47% -> 67%) **plus Reyhan's 5-7 Jan removal** (+6.4%). 17 Dec 306 -> 286 (-7%) not decomposed |
| **P12** | 17-19 Dec +19/+23%; 10-14 Jan flat; 6-9 Jan -5/-6% under an unchanged -5% | 17 Dec: occupancy +0% (was about -11%, inference) | engine + Reyhan's -5% removal |
| **P04** | **4-13 Jan -5/-6% on every open night (£1,409 -> £1,334)** | 4 Jan: seasonality -7%, demand -8%, **OBA -15%**, DSO -6% = £137; 7 Jan: demand -9% ("Low Demand"), OBA -15%, DSO -6% = £130 | **Engine** (DSOs unchanged); which factor moved: NOT VERIFIED (OBA -10% -> -15% is the inference in pricelabs and market) |
| **SEG** | **29 Dec 701 -> 654, 30 Dec 734 -> 633 (-14%)**; 17-20 Dec -6/-7% (-£113) | 30 Dec: seasonality -7%, demand +50%, **OBA -4% (was about +10%)**, DSO +5% = £633 | **Engine** via the unlogged 07:46Z refresh; no SEG edit |
| **EW13** | 3-14 Jan: **11 of 12 open nights at the £165 floor** (£2,050 -> £1,982); 28 Dec 261 -> 280 (+7%) | 5 Jan: seasonality -26%, demand -2%, **OBA -20% (was -15%)**, DSO -4% = £165.1 -> floor; 28 Dec demand +44% | **Engine** (07:46Z refresh); next-30 33% -> 30% moved it to the bottom band step |
| **EW19** | 31 Dec 347 -> 329 (-5%); 14 Jan 173 -> 165 (floor) | not read | engine; 6/52 open nights at the floor |
| **P11** | 3-14 Jan £1,883 -> £1,831 although Reyhan softened the DSO; 8 Jan 170 -> 161 under an unchanged -5% | not read | engine cut more than the DSO gave back |
| **P13** | 3064856 3-13 Jan +3.1% to +4.6%; 3090701 +1.2% to +2.4% | 3090701 3 Jan: OBA -19%, DSO -2% = £169 | Reyhan's -6% -> -2% net of the engine |

- **Evidence verdicts (detail in sections 6-11 and Eagle Wharf):**
  - **P20 January rise: SUPPORTED** (3-night stays now P20-P27, -16% to -19%, still 1.2-5.0% under the x0.85 line; comps held within +/-8.6%). Room for +6.4% more on 3-4 Jan only.
  - **P04 January cut: NOT supported** (24-32% under the stored median on 5-14 Jan, market P31-P35).
  - **SEG NYE cut: NOT supported** (still P0 on every NYE stay); SEG 17-20 Dec -6/-7%: not supported (`recommend` +5%).
  - **EW13 January / EW19 31 Dec cuts: NOT supported** (fix-listing; floor holds the price, the DSO adds nothing).
  - Caveat (comp-west): about 15 points of P20's rise is the OBA step, which can step back down if occupancy changes without anyone editing.

## 6. Scott Ellis Gardens (3588993, unmapped)

**Source:** occupancy; pricelabs (c), H5, (d); channel §4; comp-central SEG; market §2, §3c.

- **No Smoobu record changed.** Next 30 (16 Dec-14 Jan, ex-blocks) **20 booked / 1 blocked / 9 open = 69.0%, £4,850.38** (15 Dec 67.9%; 14 Jan entered booked +£182.32 from the Booking.com 3-24 Jan stay). Next 60 49.2%, £6,491.24. Open 17-20 Dec and 29 Dec-2 Jan; block to the 17 Dec departure covers tonight.
- **NYE after the engine cut (comp-central, search guests 6):** 29 Dec-2 Jan card **£539.50/n (was £569.00) = P0 / -20% wider (£674, n 2)**; 29 Dec-3 Jan £518.60 P0 / -21%; **30 Dec-3 Jan £530.50 P0 / -20%**; 31 Dec-3 Jan £555.33 P0 / -13% (n 4); 1-3 Jan £521.50 P0 / -12%. Kept n 0. `recommend(0.70, 0.40, P0)` = **raise +10%**. **The 29/30 Dec cut is not supported; +10% over today's prices is supported, and the evidence does not cap it below +20%** (+20% reaches P50 / -5% on the 4-5 night stays, n 2). Thin n and 0 reviews keep the proposal at +10%.
- **Market (list basis) disagrees in level only:** 29-31 Dec £2,152 = 1.48x NW8 P50, over P75 on 3 of 3, over P90 on 31 Dec only. **Card basis decides (like-for-like), as every day.**
- **20% Special offer still on (day 25): every card = 0.72 x Smoobu** (channel §4a). **29 Dec-3 Jan sells at £2,427.12 vs Smoobu £3,371 (-£943.88)**; 29 Dec-2 Jan -£775.04; 30 Dec-3 Jan -£760.76; 31 Dec-3 Jan -£583.52; 17-20 Dec -£340.76. 30 Dec-3 Jan is now £489/n room for a 4-night NYE stay.
- **Next refresh:** 31 Dec £865 -> about **£755** (pricelabs) / **£750-800** (market) when it enters the 0-15-day band (estimates). SEG has not been pushed since 15 Dec 07:46Z, so PriceLabs (382 / 402) and Smoobu (377 / 388) differ on 17-18 Dec.
- **Proposal (two options, do not stack):**
  - **(a) End the offer** (row 6, your call; it is a visible Airbnb discount): cards move 0.72 -> 0.90 of Smoobu; 29 Dec-3 Jan about (£3,371 x 0.9 + £165) / 5 = **£639.78/n** (estimate), about P0-P50 of the wider set. Then add only the DSO revert below if the cards stay under P50.
  - **(b) If the offer stays: +10% on 29 Dec-2 Jan** (row 7): 654 / 633 / 865 / 616 / 603 = £3,371 -> about **719 / 696 / 952 / 678 / 663 = £3,708** (+£337). DSO equivalents: 29-30 Dec +5% -> **+16%** (min 4 kept), 31 Dec +25% -> **+38%** (min 3 kept), 1-2 Jan +10% on the current DSO (NOT CHECKED). Inside £170-4,000. **If tonight's refresh lands 31 Dec at about £755, re-base the 31 Dec DSO on it.**
  - **17-20 Dec: +5%** (comp-central `recommend(0.43, 0.47, P20)`; card £347.33/n = P20 / -28% wider, n 5): 382 / 402 / 452 / 387 = £1,623 -> about £1,704 (DSO 17-18 Dec 0% -> +5%, 19 Dec +2% -> +7%, 20 Dec -> +5%). A save also triggers the push SEG has missed.
- **t-seg-fee-1312 (day 4):** every line = 0.9 x Smoobu + **£165** per stay (£150 cleaning + £15); which fee NOT CHECKED. **t-seg-bcom-1112:** NOT CHECKED (WAF); Booking.com 3-24 Jan room £3,828.68 incl. VAT, cleaning £150, total £3,978.68, £182.32/n room, **£189.46/n all-in = P0 / -37% kept, P27 / -43% wider (n 11)** (survivor bias). No Booking.com discount proposed for change.
- **No SEG Airbnb booking for 17 days** (last 29 Nov; channel §7).

## 7. P06 Marylebone: reopening still unconfirmed (CRITICAL, day 8)

**Source:** occupancy (P06); pricelabs (c); channel §8; comp-central P06; market §3d.

- **No Smoobu value change** (17-24 Dec Booking.com record touched 16 Dec 00:20, identical). Block still from **4 Jan 2027**.
- **Next 30: 15/19 = 78.9%, £3,858.60** (market 41%). 15 Dec lapsed at £297.
- **Open: tonight 16 Dec £251, min 1** (Reyhan's 23:54:36Z +10% min 1; the price fell £293 -> £251 with the same-day engine, not decomposed); **24-26 Dec 366 / 389 / 410 = £1,165** (min 3 / 2 / 2): **24-26 Dec is not bookable (24 Dec min 3)**; 24-27 Dec not offered on Airbnb today.
- **Numbers only (policy):** comp-central 24-27 Dec card £360.33/n **P14 / -33% wider** (n 35); market 24-26 Dec under P50 on 3 of 3. Reyhan's 15 Dec P06 edits (16 Dec +10% min 1; 24 Dec +5% min 3; 25-26 Dec +10% min 2) cut premiums against your direction and rest on this decision. Rating 4.38 (13) -> **4.36 (14)**.
- **Decision (row 3):** **(A) Confirm:** record in `policy.json intentional_blocks` (P06 blocked from 4 Jan 2027 only); answer the Visibility Booster question. **(B) Revert:** re-block 16 Dec and 24-26 Dec in Smoobu (honour booked stays) and remove the P06 DSOs.

## 8. P11 Camden: darts unsold; comps, market and policy disagree (resolved: hold)

**Source:** occupancy (P11); pricelabs (c); market §3b, §5; comp-central P11; `policy.json`.

- **Darts R1: 15 Dec lapsed (£170); 16, 17, 18 Dec all still open**: 190 / 200 / 233 = **£623** (min 2). 19 Dec onward booked.
- **The conflict, stated:**
  - **Policy `darts_override_24oct`: +5% ("leave as it is").** Reyhan has moved it +5% -> -2% -> -4% -> **-2%** (15 Dec 23:52:32Z).
  - **comp-central (Booking.com list = Smoobu x 1.15 + £149/n):** 16-18 Dec £298.75/n **P71 / +23% kept (£242, n 7), P81 / +27% wider**; `recommend` fix-listing 0% at P71, **-7% at P81**.
  - **market (room basis):** 16-18 Dec **-£102 vs Camden P50 (£725), under P50 on 3 of 3**, over P25 on 3 of 3; Camden soft (Δ STLY -7.2 / -7.8 / -2.6).
- **Recommendation: hold today's price (keep Reyhan's -2%); no further cut, no +5%. Record the +5% darts override as superseded.** Reason (data): the comp basis is Booking.com **list**, before the stacked promotions policy keeps; at P11's last confirmed sale ratio **0.763 of list** (carried), the guest price is about £298.75 x 0.763 = **£228/n, about -6% vs the kept median £242** (estimate), so a -7% cut would be another PriceLabs discount against your direction, and +5% (16-18 Dec about £654) moves further from the market P50 gap the market agent measured. The next-7 gap (43% vs 51%) is Booking.com visibility and conversion, not price.
- **23 Dec 220 -> 233 (+6%):** Reyhan's +2% plus the engine; comp-central 23-25 Dec P75 / +10% kept: **hold**. 25 Dec +9% -> +2%: against your direction, but 24-26 Dec is P50 / +1%: **hold, confirm** (row 15).
- **January (comp-central):** every stay **P14-P50 kept, -24% to 0%**; `recommend(0.40, 0.39)` = **+5%**. Reyhan softened -6% -> -3% / -2%; the engine cut more (3-14 Jan £1,883 -> £1,831). Market: 3 Jan (darts final) 144 vs P25 168, **under P25**. Sized in row 11.
- **Next 30: 12/30 = 40.0%, £3,341.05** (market 39%); Soft. Missed compression: P11 17 Dec £31.2, 24 Dec £6.2, 3 Jan £10.7; tonight £40.8 (outside the headline).

## 9. P04 Barking: 1455 day 47 (check-in possible tonight); January cut by the engine

**Source:** comp-east Priority 2 and 1455; pricelabs (c), H2, H3; channel §5; market §2, §3d; occupancy.

| Open stay | Today | comp-east | Market | Sized here (row 12) |
|---|---|---|---|---|
| **20-23 Dec** | **171 / 173 / 172 / 173 = £689, -2% min 2** (Reyhan 23:51:48Z) | 20-24 Dec £167.50/n all-in **P52** (market); band 21-24 Dec -7% to +10%, 22-24 Dec -12% to +4%; **hold to about +5%** | at or over P50 on 4 of 4 | **Price hold. Min 2 -> 3: confirm or revert** (the 20-23 Dec run is 4 nights, so min 3 still sells it) |
| **4-5 Jan** | 137 / 134 (-6%) | 4-7 Jan band -8% to +8%, stored +15% to +35% (split): hold | P35 | **hold** (-6% stays with you as confirm or revert) |
| **6-14 Jan** | 132 / 130 / 133 / 133 / 131 / 132 / 135 / 137 / 140 (-6%, 8-9 Jan -5%) | **24-32% under the stored median, stored P0-P17; about +10% on 6-13 Jan, +5% on 11-17 Jan; removing Reyhan's -5/-6% supported on 6-17 Jan** | P31-P35; Barking January 8.4% occupied | **DSO 6-7 and 10-14 Jan -6% -> 0%, 8-9 Jan -5% -> 0%** |
| **15-17 Jan** | 143 / 144 / 140 (-5%) | 13-16 / 14-17 Jan -7% to +13% | P38 | **DSO -5% -> 0%** |
| 18-24, 25-31 Jan | unchanged | 18-21 Jan -14% to +1%; 25-28 Jan -7% to +9% | P38 | **hold** (yesterday's 25-28 Jan revert dropped: today's band reading no longer supports it) |

- **January sizing:** 6-17 Jan **£1,630 -> about £1,726 (+£96)**. **Stated override:** `positioning` gives about +10% on 6-13 Jan; I stop at removing Reyhan's DSOs (+5.3% / +6.4%) because Barking January market occupancy is 8.4% (market §1) and PriceLabs reads "Low Demand" (nhood occupancy 6.4% on 7 Jan), so the low end of the supported range is used. Review in two days.
- **1455 (unsynced, 4.69 from 26), day 47: still sells booked P04 nights, including tonight**: **16-19 Dec £647 / 16-20 Dec £835 (a guest can check in tonight on top of the 1657 stay that arrived today)**, 17-19 Dec £439, 17-20 Dec £608, 18-20 Dec £451, **2-4 Jan £452** (over the booked 27 Dec-4 Jan stay); not returned on stays with a night 20 Dec-1 Jan (22nd day); every January stay open. The 16-19 Dec card rose £52.79 (cause NOT VERIFIED). **Fix: close 16, 17, 18, 19 Dec and 2, 3 Jan now** (row 2), then unlist or block and map to 3562176. The action on 1455 is closing nights, not price.
- **Next 30: 15/30 = 50.0%, £1,859.33** (market 23%); Soft. `recommend` raise +10% (30 d and 60 d).

## 10. P13 Shepherd's Bush: January now at the median after Reyhan's -2%

**Source:** comp-west P13; pricelabs (c), (e), H4; channel §8; market §3c; occupancy.

- **Sold 15 Dec-2 Jan; no booking change.** The 15-22 Dec Airbnb stay is in residence. Next 30 **18/30 = 60.0%, £3,269.37** (market 36%); pace +54.6% (STLY incomplete, not used).
- **January after Reyhan's -6% -> -2% (comp-west):** both twins **P56 and within +/-3% of the like-for-like median** on 3-6 and 10-14 Jan (3064856 3-6 Jan £180.33 vs £177.33, +1.7%); **7-10 Jan P38 / -10%** is the exception. **Supported: hold (0%), range 0% to +2%.** **Yesterday's +6.4% is no longer supported.**
  - Why it moved: **one comp (1568189670839493789, garden, 4.27 (11)) cut 17.5-25.5% on every January stay** and pulled the 3-6 Jan median from £208.67 to £177.33; on the other 8 comps alone the median is £192.50 and 3064856 would sit at -6.3% (the median is fragile).
  - And **3064856's rating fell 4.31 (13) -> 4.21 (14)** (new review), q -0.15 (cap).
  - `recommend` "raise +10%" is not followed: the +27-point lead is December sold nights; January market occupancy is 11-24%.
- **Reyhan's -2% (3-7 / 10-14 Jan): recognised as following the evidence; the remaining -2% is not proposed for change.** 8-9 and 15-31 Jan -5% (9 Dec): hold.
- **Booking Recency still ON ("default") on both twins** (pricelabs (e), H4); returns about 28 Dec (estimate). t-p13-recency-0512 is done and stays closed; the fix is carried in **t-pl-1819dec-0412** (row 13). 3064856 Aggressive, 3090701 Market Driven.
- **Twins differ:** 3090701 £0.50-£1.00/n dearer on 3-15 Jan cards; 3064856 dearer from 14 Jan (policy met; gap now very small).
- **a-p13-base-0312: keep base 270 (sixth day); 250 not supported** (3064856 would drop to P22-P33 in January while 8 of 9 comps held).
- **Airbnb 3064856 Monthly 25% vs policy 20%: 3-31 Jan -£245.10** (channel §8); 3090701 at 20% (row 22).
- PriceLabs market: both twins P25-P50 on every 3-17 Jan night. 15 Jan: about £29-31 under P50 (market estimate).

## 11. P05, P20, P01, P14, P02 / P03 / P07 / P09

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P05 | **Engine +10/+12% on 29 Dec-12 Jan held** | 4-11 Jan 424/416/418/415/439/445/429/423; open £13,960 -> £13,886 (-£74) | comp-central: **4-12 Jan P25-P75 kept, -5% to +7%, under the +9.6% quality line**; 4-7 Jan slipped to P33 and 10-12 Jan to P25 because kept medians rose 3-4%, not because we fell | **Supported: no action** (room for about +5% more on 4-8 and 10-12 Jan; not proposed today) |
| P05 | **4-7 Jan -5% (Reyhan, 14 Dec)** | 424 / 416 / 418 / 415 = £1,673 | **P33 / -3% kept**; without it about £403/n card = +1% (estimate) | **Revert to 0%: about £1,761 (+£88)** (row 10) |
| P05 | 12-31 Jan -5% | unchanged | recognised 15 Dec | recognised |
| P05 | **Base 580**; rating **4.78 (41) -> 4.74 (42)**, q +0.112 -> **+0.096** | rec 536 | 66.7% vs 45%; +1.4% vs 4-BR P50 £572 | **Hold 580 and record it** |
| P05 | Valentine's 13-16 Feb | 13-14 Feb 477 / 448 (15-16 Feb outside today's file) | no comp refresh today (stays dropped: file ends 14 Feb); 15 Dec: P25 / -9% kept, supported card about £553 (estimate) | **Stage 1 carried: DSO 13-16 Feb -2% -> +10%** (about +£223 on the 15 Dec prices); review 17 Dec (row 17) |
| P05 | 21 / 29 Dec | **£1,988 / £2,427** (+300%, min 1) | P100 (+106% / +134% vs 1-night comps, n 1-2) | gap-blockers: confirm intent (a-reyhan-2011) |
| P20 | **January after the engine rise** | 3-7 Jan **£1,189** (was £1,000); 3-4 Jan still -6% | comp-west: **3-6 / 4-7 / 5-8 Jan P20-P27, -16% to -19%, 1.2-5.0% under the x0.85 line**; 5-7 / 6-8 Jan (2 n) P43 / -0.4% / -2.1% | **3-4 Jan -6% -> 0% (+6.4%; 225/235 -> 239/250); 5-7 Jan hold** (row 9) |
| P20 | 16-27 Jan | -5% (9 Dec), £2,610 open | P22-P45 (-15.2% to -1.4%); +5% supported (unchanged) | **-5% -> 0% (about £2,747)** (row 9) |
| P20 | **New 8-16 Jan stay** | £161.23/n all-in | **P11 / -36.4% vs £253.50 (n 9); 25.2% under the line**; room below PL market P25 every night | the leak, not demand (row 4) |
| P20 | 16-18 Dec / 26 Dec | £302.50 card **P50 / +8.3% (n 4)** / £516, Airbnb £545, like-for-like n 0 (12th day), wider P57 (£451, n 14) | hold / hold (range -5% to 0%, low confidence) | **hold; 26 Dec +100%: confirm** |
| P20 | status / capacity | next 30 **70.0% (21/30)** vs market 33%; **Soft -> Unclassifiable**; capacity **6 (day 28)** vs policy 4 | occupancy; comp-west; channel §8 | confirm or revert capacity (row 24) |
| P01 | 18-20 Dec | **Blocked**, 210 / 216 / 192 = **£618** | comp-east stored 18-20 Dec £312 (n 1; 41905186 fell 362 -> 312), band £296.75 (n 4); market P38 | reopen-ready (row 21) |
| P14 | all nights | **£565 = min = base**; rec 523; **60 of 60 at the floor = £33,900** | **0% booked next 7 / 30 / 60** vs market 44 / 34 / 25%; **P100 on every stay, +76% to +137% vs kept** | **numbers only** |
| P02 / P03 / P07 | blocked | P02 31 Dec 234 -> 211, 15 Jan 157 -> 143; P03 30 Dec 548 -> 483 (unlogged 18:59:55Z push), 13 Feb +15% (60-day edge); P07 18-20 Dec market P78, 14-17 Jan P84-P85 | intentional blocks | numbers only; P02 Vrbo copy still "Unavailable" (t-p02-vrbo) |
| P09 | handed back | stored 15-17 Jan £200.50 (n 1) | numbers only | off the agenda |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs (c), H2, H3, M2; channel §8, §11; market §2, §3c, §4; comp-central Eagle Wharf.

**EW13**
- **Tonight (16 Dec): Reyhan's fixed £400, min 1, still live and unsold at 07:06Z.** Card **£470** (0.80 x £400 + £150; room after the offer £320) = **P100 / +60% kept (£294, n 3), +69% wider (n 12)**. At the £165 floor the card would be about **£282 = P50 / +1% wider** (comp-central, estimate). `recommend` says hold (next-7 in line) but the evidence supports the floor-level card for a same-day one-night gap. **Confirm or revert: £400 -> £165, min 1 kept** (row 16). It lapses after tonight either way.
- **January: 11 of 52 open nights at the £165 floor (21.2%, above the 20% line)** (pricelabs H2): 3-7 and 9-14 Jan. The engine's OBA -20% plus Reyhan's -4% DSO give £165.1 -> floor: **the -4% adds nothing on those nights.** comp-central: **P0-P29 kept (-8% to -41%), wider P12-P27**; `recommend` fix-listing: **the cut is not supported**; at the floor there is no further price lever. **Revert 3-31 Jan DSOs to 0% and switch OBA to Market Driven** (row 14): 3-31 Jan £5,112 -> about **£5,252** (estimate; floor nights use the £172 pre-DSO level read on 5 Jan).
- **17-23 Dec -2% (Reyhan 14 Dec):** open 20-23 Dec £751 -> about £766 at 0%.
- **28 Dec 261 -> 280 (+7%, min 6): supported** (27-29 Dec card £269.50/n = P25 / -19% wider); engine (demand +44%). Min 6 makes 28 Dec sellable only inside 27-29 Dec (setup row 5).
- Next 30 **8 / 0 / 22 = 26.7%, £1,362.24** (15 Dec 27.6%). Arsenal v Man Utd (Sun 20 Dec, verified today): EW13 20 Dec £190 vs fortnight £204.5 (-£14.5).

**EW19**

| | market §2, §3c | comp-central |
|---|---|---|
| Basis | Smoobu list (room) vs N1 mixed percentiles | Guest card at 0.72 incl. cleaning vs Airbnb 1-bed cards |
| Reading | 30-31 Dec 325 / 329 = £654 over N1 P75 £592, under P90 £717 | **30 Dec-3 Jan £240.75/n: P12 / -28% wider (n 17); 31 Dec-4 Jan P0 / -33% kept (n 3)**; `recommend` fix-listing, **31 Dec -5% not supported** |

- **Resolution: decide on the card (as every day).** **NYE DSOs back to +20% / +30%** (325 / 329 -> about 355 / 356, +£57) and **end the 20% offer** (30 Dec-3 Jan room £812.16 vs Smoobu £1,128, **-£315.84**).
- **15-17 Dec -2% (Reyhan softened from -4%):** right direction; 17 Dec £210 -> about £214 at 0%.
- **January -2%: revert to 0%** (£5,131 -> about £5,236; floor nights approximate). **6 of 52 open nights at the £165 floor.**
- Next 30 **8 / 0 / 22 = 26.7%, £1,333.08** (unchanged); tonight £202 open (min 3). EW19 20 Dec £205 vs fortnight £218.2 (-£13.2).

**Recommended setup (row 14, a-eaglewharf-0212, day 15: nothing applied except Reyhan's min 3, the 13 Dec NYE cut and the EW13 16 Dec £400)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | 20% new-listing offer | on (both) | **End** (your call; visible discount) | every EW card 0.72 (0.80 same day); EW19 NYE -£315.84; EW13 tonight £320 room vs £400 |
| 2 | Hidden Airbnb 0.9 | on (lead 57 or less) | **Remove** on 3593000 / 3593001 (row 4) | channel §1 |
| 3 | Occupancy profile | **Aggressive (EW13 read today)**; EW19 assumed | **Market Driven** on both (row 13) | OBA -20% band put EW13 on the floor on 11 nights |
| 4 | Weekend min stay | 4 | **3** on both | pricelabs M3: EW19 16, EW13 13 nights at min 4+ |
| 5 | EW13 28 Dec | min 6 | **min 3** | 27-29 Dec only; 28 Dec cannot be an arrival |
| 6 | Far-out premium | +30% after 150 days | **0%** on both | carried |
| 7 | January DSOs | EW13 -4% / -2%, EW19 -2% | **0% on both** | your direction; January cards P0-P29 |
| 8 | NYE DSOs (EW19) | +10% / +20% (+ engine -5% on 31 Dec) | **+20% / +30%** | comp-central: no cut supported |
| 9 | December DSOs | EW13 17-23 Dec -2%, EW19 15-17 Dec -2% | **0%** | no cut supported |
| 10 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | pricelabs M4 |

## Base review

`base_price` changed on **no listing** (pricelabs: base, min and max identical to 15 Dec on all 23 listings). Base vs bedroom-matched P50 from pricelabs M5 (`market.csv` 15 Dec rows).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | blocked to the 20 Dec handback; -4.2% vs P50 £264 | **Hold; off the agenda** |
| P04 | **200 (your 220)** / 201 | 50.0% vs 23%; January stored P0-P17 on 5-14 Jan; `recommend` +10% / +10%; +16.3% vs P50 £172 | **Confirm 200 and record, or revert to 220.** Levers: DSOs (row 12) |
| **P05** | **580** / 536 | 66.7% vs 45%; q +0.096; 4-12 Jan P25-P75 under the +9.6% line; +1.4% vs 4-BR P50 £572 | **Hold 580 and record it. No further rise** |
| P06 | 357 / 357 | reopening unconfirmed; q -0.124; -15.0% vs P50 £420 | **Hold** |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 278 | 40.0% vs 39%; January P14-P50, `recommend` +5%; -3.7% vs P50 £297 | **Hold 286**; the rec 278 cut is not supported |
| P12 | 299 / **288** (rec fell from 299) | +46.6% vs 2-BR P50 £204; 20-28 Dec sold at P29; continuing 56.7% vs 36% | **Hold; handback decision first** |
| **P13** | **270** / **250** (both) | 60.0% vs 36% (December sold); January P56 at the median; +23.3% vs P50 £219 | **Keep 270 and record it (sixth day). 250 not supported** |
| P14 | **565** / **523** | 0% vs 34%; 60 of 60 at £565; P100 | **Numbers only** |
| P20 | 330 (your 350) / 328 | 70.0% vs 33%; January 3-night stays P20-P27, 1-5% under the line; +30.4% vs P50 £253 | **Conflict: confirm 350 or record 330.** January lever is the DSOs (row 9) |
| Scott Ellis | 450 / 446 | +15.7% vs 3-BR P50 £389 (22 Nov row); next 30 69.0% ex-blocks; NYE card P0 / -12% to -21% (0.72 layer) | **Hold 450 (rec within 1%); record it** |
| Eagle Wharf 13 | 295 / Unavailable | +69.5% vs 1-BR P50 £174; 11 of 52 nights at the £165 floor; 0 reviews | **Hold 295 and record it; fix the layers** |
| Eagle Wharf 19 | 295 / Unavailable | NYE card P0-P12 (0.72 + engine); 6 January nights at the floor | **Hold 295** |

## Conflicts resolved between sections

1. **P12 day count:** comp-east "day 12" (text) / "day 13" (header); pricelabs C2 "day 14". **Day 13 used** (yesterday day 12).
2. **IP count:** pricelabs / channel / market / comp-east "three"; comp-central / comp-west "two" (night batch only). **Three different IP addresses on one login for the day.**
3. **P12 17-19 Dec +20%:** brief "a +20% override?" vs pricelabs / channel / market / comp-east: **Reyhan's min-2 save removed the -5%, plus the engine (OBA about -11% -> 0%).** No +20% DSO exists.
4. **P12 at-booking price:** £1,902 (0.788x, verified) vs about £2,011 if the 13:27Z premiums had pushed (0.745x, estimate). **0.788x used; 0.745x shown as an estimate.**
5. **P12 cleaning:** brief "no cleaning line" vs occupancy / channel "£150 in price elements". **£150 cleaning exists; csv column gap.**
6. **P20 January:** brief "Reyhan's -6% removed?" vs pricelabs / comp-west / market: **mainly the engine (OBA -15% -> 0% after the new stay); Reyhan removed the -6% on 5-7 Jan only; 3-4 Jan -6% still live.**
7. **P05 position:** 15 Dec "P50-P75 on 4-12 Jan" vs today **P25-P75** (4-7 Jan P33, 10-12 Jan P25): comps rose 3-4%; the +10% still holds.
8. **P13:** 15 Dec "+6.4% supported" vs today "hold": one comp cut 17-26% and Reyhan softened to -2%. **Hold used.**
9. **P04 January cause:** pricelabs / market "OBA -10% -> -15% (inference)" vs comp-east "demand factor or OBA, NOT VERIFIED". **Engine; split unverified.**
10. **P11 darts:** comp-central "-7%" vs market "-£102 under P50" vs policy "+5%". **Hold; record +5% as superseded (section 8).**
11. **SEG 31 Dec at next refresh:** pricelabs about £755 vs market £750-800. **Both shown (estimates).**
12. **15 Jan forecasts:** market (step from the 14 Jan move, Reyhan's -2% removed) vs pricelabs (net band step): P11 178 / 167; 3064856 177 / 167; 3090701 179 / 168; EW13 180 / 171; EW19 176 / 172; P12 222 / 211; P04 143 / 143. **Both are estimates; shown as a range.**
13. **P06 tonight:** "+10% min 1" (log) but Smoobu £293 -> £251: the +10% sits on a lower same-day engine price (not decomposed).
14. **Airbnb hidden-layer ledger:** channel's rule adds P20's hidden 0.9 to confirmed (£5,137.10) because today's card at the same length shows it; the stricter "fit to the penny" rule gives £5,003.56. **£5,137.10 confirmed used; strict £5,003.56 shown.**
15. **Missed compression 6 / £137.2 -> 3 / £48.1:** mostly the window roll (P11 and P20 16 Dec are tonight and still under: £40.8 / £47.1). Like-for-like the 3 nights rose £45.6 -> £48.1.

## Executive summary

1. **Two new stays, nothing cancelled.** P20 Airbnb 8-16 Jan (£1,139.84, 0.726x PriceLabs, P11 of comps) and **P12 Booking.com 20-28 Dec (£1,498.33, 0.788x), taken after the P12 handback date** - continuing view only. 15 Dec lapsed 5 unit-nights (£1,419 list); tonight 4 open (£1,255).
2. **P12 (day 13) is being sold and repriced after the handback** on Booking.com and Airbnb (16 of 25; 16-19 Dec £815 tonight). **Escalated: close it everywhere or update the policy today.** 1455 can still take a check-in tonight on the booked P04 nights (day 47). P06 reopening unconfirmed (day 8).
3. **Reyhan's 15 Dec batch (36 entries, three different IP addresses on one login) mostly cut PriceLabs discounts, in line with your direction**: P20 and P12 removals, P13 / P11 / EW19 / P04 softening. Policy conflicts: P04 20-23 Dec min 2, EW13 16 Dec £400 min 1, P06 16 Dec min 1. Ask who else uses the login.
4. **The engine re-rated on occupancy:** P20 January +15-23% (supported), P04 January -5/-6% (not supported), SEG NYE -14% (not supported, still P0), EW13 January on the floor (11/52). The market was flat.
5. **Refresh day 29: strict FAIL 2/18**; P05 / SEG / EW13 unpushed since an unlogged 07:45Z refresh; SEG 31 Dec about -£110 pending.
6. **Last 30: 40.5% / ADR £207.60 / RevPAR £84.03** (window roll). **Next 30 handback-aware 50.8% (101/199, £27,381.86)**: window roll plus the new P20 stay. **Pickup +23 n / +£3,411.23 continuing (+15 n / +£1,912.90 handback-aware).**
7. **Hidden Airbnb layers £5,137.10 confirmed / £6,552.76 incl. estimates (day 48)**; SEG offer day 25 (29 Dec-3 Jan -£943.88).

**Last 30 nights (16 Nov-15 Dec, 14 units with Smoobu history):** occupancy **40.5%**, ADR **£207.60**, RevPAR **£84.03**, revenue **£35,291.97**, **170 nights** (kpi_pack `portfolio_last30`, exact; 15 Dec: 41.9% / £205.31 / £86.04 / £36,134.84 / 176).
- Reconciliation (occupancy): **15 Nov out 8 n / £1,447.00** (P01, P04, P05, P09, P10, P11, P12, P13); **15 Dec in 2 n / £604.13** (P05 £493.70, P13 £110.44). 176 - 8 + 2 = 170; £36,134.84 - £1,447.00 + £604.13 = £35,291.97 (exact). P12 has no booked night in the window after 13 Dec, so this is also the handback-aware figure.
- Last 365 (16 Dec 2025-15 Dec 2026): **2,315 n, £433,314.75**, occupancy 48.8%, ADR £187.18, RevPAR £91.32 (15 Dec 2,316 / £433,090.26; **15 Dec 2025 out 3 n / £379.66, 15 Dec 2026 in 2 n / £604.13**; 2p per-night rounding in the pack).

**Next 30 (16 Dec-14 Jan), handback-aware: 50.8% booked (101/199), £27,381.86** (15 Dec 47.5%, 95/200). **Change = window roll plus the new P20 stay (+7 n / +£997.36 in the next 30)**: 15 Dec out (2 booked £604.13, 5 open); 14 Jan in with P05 booked (£213.08), P20 booked (£142.48) and 4 open; 95 - 2 + 6 + 2 = 101; 200 - 7 + 6 = 199; exact. **Continuing: 51.5% (118/229), £30,733.26.**

**Next 60 (16 Dec-13 Feb), handback-aware: 124/379 = 32.7%, £32,585.72.** **Continuing: 141/439 = 32.1%, £35,937.12.**

**7-day pickup (made 10-16 Dec, to 07:06Z), net of cancellations: +23 n / +£3,411.23 continuing; +15 n / +£1,912.90 handback-aware.** Breakdown: P13 Airbnb 15-22 Dec 7 n / £773.06 (made 13 Dec); **P20 Airbnb 8-16 Jan 8 n / £1,139.84 (made 15 Dec)**; **P12 Booking.com 20-28 Dec 8 n / £1,498.33 (made 15 Dec; continuing only)**. 0 cancelled. Change from 15 Dec (+7 n / +£773.06): +2 bookings / +16 n / +£2,638.17. Not in the portfolio: Scott Ellis +21 n / +£3,828.68 (made 10 Dec); EW13 +3 n / +£478.08 (made 12 Dec). Tomorrow, with no new booking: unchanged.

**Orphans (next 60, mapped): 0** (both views). The new stays create none: P12 16-19 Dec is a 4-night run (min 2); P20 3-7 Jan a 5-night run (min 3/3/2/2/2). Single bookable nights: P06 16 Dec £251, P05 21 / 29 Dec (gap-blockers), P20 26 Dec £516; EW13 16 Dec £400 (unmapped). Exact-only runs: P06 24-26 Dec, P05 2-5 Feb.

## What changed since 15 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): only P12's new stay moved

Method unchanged (occupancy): stays made from 19 Oct minus stays cancelled after 18 Oct 20:33; room `total_gbp`; cumulative.

| Group | Net since the rise (16 Dec) | 15 Dec |
|---|---|---|
| **Raised group, continuing** | **+90 n / +£21,290.31** (made 43 / 190 n / £41,380.79; cancelled 19 / 100 n / £20,090.48) | +82 / +£19,791.98 |
| Raised group, handback-aware | unchanged (the new P12 stay falls after 13 Dec) | - |
| **Raised, like-for-like, handback-aware** (excl. 7 P06 reopened-night stays, 34 n / £7,955.67) | **+38 n / +£9,794.21** (unchanged) | +38 / +£9,794.21 |
| **Raised, like-for-like, continuing** | **+56 n / +£13,334.64** | +48 / +£11,836.31 |
| **Unraised (P02, P08, P10, P14, P20)** | **+70 n / +£12,699.57** (P20 new stay +8 / +£1,139.84; P20 now +61 / +£11,497.97) | +62 / +£11,559.73 |
| **P04 (comparison)** | **+57 n / +£7,094.93** (+£4,607.53 counting import-batch stays without basePrice as £0), unchanged | same |
| P13 (not a comparison unit) | +31 n / +£4,992.51, unchanged | same |

| Ref | Net since 18 Oct (n / £) | Change vs 15 Dec | Note |
|---|---|---|---|
| P01 | 0 / £0 | none | blocked to the 20 Dec handback |
| **P05** | **+27 / +£8,580.95** | none | still no stay made at the 580 base |
| **P06** | **+40 / +£9,301.44 (like-for-like +6 / +£1,345.77)** | none | 17-24 Dec record touched, values identical; block still from 4 Jan |
| P09 | -3 / -£244.70 | none | handed back; final |
| **P11** | **-3 / -£1,527.55** | none | |
| **P12** | **continuing +29 / +£5,180.17**; handback-aware +11 / +£1,639.74 | **+8 / +£1,498.33 continuing** (Booking.com 20-28 Dec, made 15 Dec, after the handback); handback-aware unchanged | |
| **Total (continuing)** | **+90 / +£21,290.31** | +8 / +£1,498.33 | like-for-like +38 / +£9,794.21 (handback-aware), +56 / +£13,334.64 (continuing) |

- **Reading: hold the bases.** The only raised-group booking since 15 Dec is P12's post-handback stay, sold at market P29 / band P0: it adds volume, not evidence that the 18 Oct bases sell at the raised level. Samples are 1-22 bookings per unit.

### Per property
| Ref | Change since 15 Dec |
|---|---|
| P01 | Blocked to 20 Dec; 18-20 Dec 214 / 218 / 194 -> 210 / 216 / 192 (£618); comp 41905186 18-20 Dec 362 -> 312; 15 Nov night left the last 30; pushed 05:25:56Z |
| P02 | Intentional block; 31 Dec 234 -> 211, 15 Jan 157 -> 143; a 15 Dec 2025 stay aged out of the 365 window; pushed 00:11:37Z (passes the strict rule); Vrbo copy still last push 24 Feb, "Unavailable" |
| P03 | Intentional block; 30 Dec 548 -> 483, 28 Dec 440 -> 465, 13 Feb +15% (60-day edge, min 4 -> 3); 18:59:55Z push with no log entry (third day) |
| P04 | Checked in today (16-20 Dec); Reyhan 23:51:48Z 20-23 Dec -2% min 2 (policy conflict); January 4-13 Jan -5/-6% engine (£1,409 -> £1,334), now 24-32% under the stored median; 1455 day 47 sells tonight over the booked stay (16-19 Dec card +£52.79); next 30 50.0% |
| P05 | No booking change; no edit; open nights -£74; 4-7 Jan slipped to P33 (comps rose); rating 4.78 (41) -> 4.74 (42); unpushed since the unlogged 15 Dec 07:45Z refresh |
| P06 | Reyhan 23:54Z: 16 Dec +10% min 1 (tonight £251), 24 Dec +5%, 25-26 Dec +10%; 24-26 Dec £1,211 -> £1,165; 17-24 Dec record touched (no change); rating 4.36 (14); next 30 78.9% (15/19); block still from 4 Jan (day 8) |
| P07 | Intentional block; numbers only; market P78-P85; pushed 05:25:39Z |
| P08 | Handed back; pushed 05:40:56Z |
| P09 | Handed back; pushed 05:26:30Z |
| P10 | Handed back; pushed 05:25:50Z |
| P11 | Reyhan 23:52Z: darts 15-18 Dec -4% -> -2% min 2, 23-25 Dec +2% min 2 (25 Dec was +9%), January -6% -> -3% / -2% min 2; 15 Dec lapsed; 16-18 Dec £623 unsold; January still fell (engine) to £1,831; a 2025 Airbnb stay aged out of the 365 window (profile 73 bookings); next 30 40.0% |
| P12 | Day 13; **new Booking.com 20-28 Dec stay (£1,498.33, 0.788x, after the handback)**; Reyhan 13:27Z 21-27 Dec +5/+10% (now booked) and 23:53-23:54Z min 2 / -5% removed on 16-19 Dec, 10-14 and 17-21 Jan; 17-19 Dec 262/274/285; Airbnb 16 of 25 incl. tonight; continuing next 30 56.7%, pace -25.9% |
| P13 | No booking change; Reyhan 23:53Z 3-7 / 10-14 Jan -6% -> -2% min 2 (twins now P56, at the median); 3064856 rating 4.31 (13) -> 4.21 (14); recency still ON; Monthly 25% gap -£245.10; next 30 60.0% |
| P14 | No edit; 60 of 60 nights £565 (£33,900); 0 / 0 / 0% booked; P100; 15 Dec lapsed, tonight open; pushed 05:12:32Z |
| P15 | Not connected (t-unmapped); reference comp 1617544963466664181 14-16 Jan 205.5 -> 183 |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference set kept medians £166-£236 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | **New Airbnb 8-16 Jan stay (£1,139.84, 0.726x, P11 of comps)**; Reyhan 23:51Z removed 15-17 Dec, 5-7 Jan, 28-30 Jan DSOs (min 2); engine OBA -15% -> 0%: 3-7 Jan £1,000 -> £1,189 (now P20-P27); 17 Dec 306 -> 286; next 30 46.7% -> 70.0%; **Soft -> Unclassifiable**; capacity 6 day 28 |
| Scott Ellis | No booking change; no edit; engine via the unlogged 07:46Z refresh: 29 Dec 701 -> 654, 30 Dec 734 -> 633, 17-20 Dec -6/-7%; NYE cards still P0 (-12% to -21%); offer day 25 (29 Dec-3 Jan -£943.88); +£15 per stay day 4; next 30 69.0% ex-blocks |
| Eagle Wharf 13 | No booking change; no edit; engine (07:46Z): 3-14 Jan 11 of 12 nights at the £165 floor, 28 Dec 261 -> 280; 16 Dec £400 min 1 still live tonight (card £470, P100); next 30 26.7% |
| Eagle Wharf 19 | Reyhan 23:49Z: 15-17 Dec -4% -> -2%; 31 Dec 347 -> 329 (engine); 14 Jan to the floor (6 of 52 nights); NYE card P12 / -28% wider; 15 Dec lapsed £194; next 30 26.7% |

### Open plan items: status today
| Item | Status 16 Dec (evidence) |
|---|---|
| a-p12-handback-0412 | **Day 13, undecided; sold on Booking.com after the handback (20-28 Dec) and still on Airbnb (16 of 25)**; Reyhan edited it twice: escalated |
| t-p04-doublebook | **Not fixed, day 47;** 1455 sells 16-19 / 16-20 Dec (check-in tonight possible) and 2-4 Jan |
| a-p06-reopen-0912 | **Day 8, unconfirmed;** tonight £251 min 1 (Reyhan), 24-26 Dec £1,165 |
| a-airbnb-rules | **£5,137.10 / £6,552.76 (day 48)** (+£133.54 confirmed, +£61.98 estimate from P20 8-16 Jan); cut-off lead 57 yes / 58 no |
| **a-reyhan-1512 (new)** | Reyhan's 15 Dec batch: 36 entries, three IP addresses on one login; most follow the evidence; three policy conflicts |
| a-reyhan-1412 | **Updated in place:** P12 15-17 Dec and P20 14-16 Dec / 5-7 Jan removed; P11 / EW19 / P04 20-21 Dec / P13 January softened; still live: P20 3-4 Jan, P04 4-7 / 10-14 Jan, EW13 January, P05 4-7 Jan |
| a-reyhan-1312 / 0912 / 2011 | **Updated in place;** P04 22-23 Dec now -2% (in 1512); EW13 16 Dec £400 lapses after tonight; P11 25 Dec +9% -> +2%; P12 25 Dec +10% (booked) |
| t-pl-push-1811 | Day 29: strict 2/18 FAIL (eighth night); 18/18 by age, 9/18 push-to-push; refresh clause 7/18 |
| **t-ew-blocks-1212** | **Done (lapsed):** the EW13 15 Dec block night has passed; the EW13 16 Dec night is carried in a-reyhan-1312 |
| **t-p05-1521-live** | **Done (lapsed):** the P05 15-21 Dec Airbnb stay arrived on 15 Dec (counted booked in Smoobu and in the last 30, £493.70 on 15 Dec) |

**Closed today: 2** (t-ew-blocks-1212 and t-p05-1521-live, both lapsed). **New today: 1 (a-reyhan-1512).** No done or dismissed id reopened. **Open: 60.**

## Actions - 2026-12-16

**Ranking:** critical decisions first (P12, double booking, P06, hidden layers), then Reyhan's new batch and the Scott Ellis offer, the refresh, then by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 16 Dec, handback-aware). Upper bounds; elasticity is not measured.
- Channel factors (channel §1, §9; comp-west): Airbnb **0.765** at lead 1-26 (and on 7-8 night stays), **0.900** at lead 29-57, **0.850** same day; Scott Ellis and Eagle Wharf **0.720** (0.80 same day; offer removal moves them to 0.900). P11 (Booking.com only) **0.763** (last confirmed sale ratio, carried). P04 sells on both channels: booked share only. P05 Valentine's (lead 60): 1.000 x 0.88 (visible Early booking 12%).
- Booked shares (Smoobu 16 Dec): next 30 P04 0.500, P05 0.667, P11 0.400, P13 0.600, P20 0.700, Scott Ellis 0.690 (20/29 ex-blocks), EW13 0.267, EW19 0.267; next 60 P04 0.250, P05 0.583, P11 0.200, P13 0.300, P20 0.483, EW13 0.133, EW19 0.133.

**Bounds** (`listings.csv` 16 Dec; unchanged): P01 £120-650; P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; P14 £565-2,000; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £165-850. **Every proposed price is inside its bounds** (EW13 16 Dec £165 = the floor).

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P12 | **a-p12-handback-0412 (critical, day 13): ESCALATED. Decide today.** (A) Handed back: re-create the block on 2699998 **from 16 Dec** except the booked 20 Dec-5 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; stop the Vrbo copy; Reyhan's P12 DSOs become moot. (B) Continuing: update `policy.json handbacks.P12`, then row 20. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; `policy.json` | occupancy / channel §2: **Booking.com 20-28 Dec £1,498.33 made 15 Dec 23:29, after the 13 Dec last night**, 0.788x; comp-east **16 of 25 Airbnb rechecks bookable, 16-19 Dec £815 tonight**; Smoobu 16-19 Dec £1,067 min 2 and from 6 Jan; pricelabs 43 open nights £9,105; Reyhan saves 13:27Z and 23:53-23:54Z; owner agreement NOT CHECKED | Not quantified (a decision). Continuing adds +17 booked / +30 inventory / +£3,351.40 next 30; open 16-19 Dec £1,067 | Corentin | 2026-12-16 |
| 2 | P04 | **t-p04-doublebook (critical, day 47). Close 16, 17, 18, 19 Dec and 2, 3 Jan on 1455 now** (a check-in tonight is possible on top of today's arrival). Then unlist 1455 (or block every night) and map it to 3562176. | Airbnb host 551951609 > listing 1455876748739910219 > Calendar | comp-east / channel §5: bookable **16-19 Dec £647, 16-20 Dec £835**, 17-19 Dec £439, 17-20 Dec £608, 18-20 Dec £451, **2-4 Jan £452**; P04 booked 16-20 Dec (arrived today) and 27 Dec-4 Jan; every January stay open | Not quantified (exposure: relocation on the booked 16-20 Dec and 27 Dec-4 Jan stays) | Corentin | 2026-12-16 |
| 3 | P06 | **a-p06-reopen-0912 (critical, day 8): confirm the reopening of 16 Dec-3 Jan, or revert.** (A) Confirm: `policy.json intentional_blocks` P06 = from 4 Jan 2027 only; answer the Visibility Booster question. (B) Revert: re-block 16 Dec and 24-26 Dec, honour booked stays, remove the P06 DSOs (incl. Reyhan's 16 Dec +10% min 1). | `policy.json`; Smoobu > Calendar > 3288517 | occupancy: block still from 4 Jan; 15/19 = 78.9%, £3,858.60; tonight £251 min 1; 24-26 Dec £1,165 (24 Dec min 3, not bookable as a 2-night) | Not quantified (a decision). At stake: £251 + £1,165 open | Corentin | 2026-12-16 |
| 4 | P20 P13 P12 P05 P06 P04 EW SEG | **a-airbnb-rules (critical, day 48).** (a) **Read the Airbnb price breakdowns of P20 8-16 Jan** (identify the off-card 0.948) **and P13 15-22 Dec**, and the P13 / P20 Smoobu Airbnb rules. (b) Find and remove the hidden **0.9 (lead 57 yes / 58 no; skipped same-day)** and the 15% last-minute rule per apartment (3562176, 3588993, 3288517, 2699998, 3547481, 3064856, 3090701, 3166592, 3593000, 3593001). Keep visible discounts. Change nothing until read. | Airbnb > Reservations > P20 8-16 Jan / P13 15-22 Dec > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §1: **P20 paid £1,139.84 = 0.726 x £1,571** = Weekly 0.85 x hidden 0.9 x off-card 0.948 (estimate); 16-23 / 16-24 Jan cards 0.765; cut-off 10-13 Feb cards 0.900 / 0.900 / 1.000 / 1.000 | **Realised £5,137.10 confirmed; £6,552.76 incl. estimates** (strict rule £5,003.56 / £6,552.76) | Corentin | 2026-12-16 |
| 5 | P20 P13 P11 P04 EW19 P06 P12 | **a-reyhan-1512 (new): Reyhan's 15 Dec batch (36 entries, 13:27Z + 23:49-23:55Z).** **Recognise (follow the evidence):** P20 15-17 Dec, 5-7 Jan, 28-30 Jan DSO removals; P13 3-7 / 10-14 Jan -6% -> -2%; P11 January and EW19 15-17 Dec softening (rows 11, 14 take them to 0%); P04 20-23 Dec price. **Confirm or revert (policy):** **P04 20-23 Dec min 2 -> 3**; **P06 16 Dec min 1** (row 3); EW13 16 Dec £400 min 1 (row 16). **Confirm or revert (against your direction):** P04 22-23 Dec +2% -> -2% (inside the evidence: hold); P06 24 Dec +10% -> +5%, 25 Dec +15% -> +10% (numbers only); P11 25 Dec +9% -> +2% (comps support today's level: hold). **P12 post-handback DSOs: with row 1.** **Ask: does anyone else use Reyhan's PriceLabs login? (three different IP addresses on one login in one day).** | PriceLabs > each listing > DSO; PriceLabs account users | pricelabs (a), H1, H3: 36 entries, all Reyhan; group / account logs 0; no base / min / max change; comp-west P20 16-18 Dec P50 / +8.3%, 5-7 Jan P43 / -0.4%; P13 P56 within +/-3%; comp-east P04 20-24 Dec P52; channel §5 20-22 Dec on sale at £263.15 (min 2) | Not quantified as a batch (price effects: P12 +£119, P20 +£161, P13 -£46, P11 -£36, P06 -£46, EW19 -£86 on open nights, pricelabs H1) | Corentin | 2026-12-16 |
| 6 | SEG | **t-scott-ellis-2011 (high, day 25). End the 20% Special offer** on Airbnb 1823298025501355473 (your call): 29 Dec-3 Jan card about **£639.78/n** (estimate). If ended, row 7 shrinks to whatever the cards still lack. Confirm property, channels, capacity, cleaning (row 19), base 450; map. | Airbnb 1823298025501355473 > Pricing > Discounts | channel §4a: 29 Dec-3 Jan **£2,427.12 vs Smoobu £3,371 (-£943.88)**; 29 Dec-2 Jan -£775.04; 30 Dec-3 Jan -£760.76; 31 Dec-3 Jan -£583.52; 17-20 Dec -£340.76; comp-central NYE P0 / -12% to -21% wider | 0.18 x £3,371 = £606.78 x 0.690 = **£419** (upper bound) | Corentin (Reyhan maps) | 2026-12-16 |
| 7 | SEG | **SEG NYE and 17-20 Dec (t-scott-ellis-2011 + a-reyhan-1412): the engine cut is not supported.** If the offer stays: **+10% on 29 Dec-2 Jan**: DSO **29-30 Dec +5% -> +16% (min 4 kept), 31 Dec +25% -> +38% (min 3 kept), 1-2 Jan +10% on the current DSO** = 654 / 633 / 865 / 616 / 603 -> about **719 / 696 / 952 / 678 / 663** (£3,371 -> £3,708); re-base 31 Dec if tonight's refresh lands it near £755. **17-20 Dec +5%**: DSO 17-18 Dec 0% -> +5%, 19 Dec +2% -> +7%, 20 Dec -> +5% (£1,623 -> about £1,704). | PriceLabs 3588993 > DSO | comp-central: 29 Dec-2 Jan card **£539.50/n P0 / -20% wider (n 2)**; 30 Dec-3 Jan P0 / -20%; `recommend` +10% (evidence up to +20%); 17-20 Dec card £347.33 **P20 / -28% (n 5)**, `recommend` +5%; pricelabs H5: 30 Dec OBA +10% -> -4% | NYE +£337 x 0.720 x 0.690 = £167 + 17-20 Dec £81 x 0.720 x 0.690 = £40 = **£207** (upper bound; offer-stays case) | Corentin | 2026-12-16 |
| 8 | Portfolio | **t-pl-push-1811 (high, day 29): decide the rule.** Adopt the redefinition **with** "refreshed since 00:00Z". Raise with PriceLabs support: daytime-touched listings drop out of the nightly push (fourth night); the unlogged 15 Dec 07:45Z P05 / SEG / EW13 refresh; the three unlogged P03 Channex pushes; P02 Vrbo copy "Unavailable". Until answered: batch DSO edits before 00:00Z. | `policy.json`; PriceLabs support | pricelabs C1: strict **FAIL 2/18 (P02, P14)**; 18/18 by age; 9/18 push-to-push; refresh clause 7/18; P05 / SEG / EW13 last push 15 Dec 07:45-07:46Z; SEG 31 Dec about -£110 pending | Not quantified (gates every open night on 11 listings) | Corentin / Reyhan | 2026-12-16 |
| 9 | P20 | **a-p20-dec-0212 + a-reyhan-1412 (P20).** **DSO 3-4 Jan -6% -> 0%** (225 / 235 -> about 239 / 250; £460 -> £489); **5-7 Jan hold** (Reyhan's removal recognised); **16-27 Jan -5% -> 0%** (£2,610 -> about £2,747). 16-18 Dec hold; 26 Dec: confirm +100%, hold £516. Min stays as set. | PriceLabs 3547481 > DSO | comp-west: **3-6 / 4-7 / 5-8 Jan P20-P27, -16% to -19%, 1.2-5.0% under the x0.85 line; supported +6.4% on 3-4 Jan only** (range 0 to +10%); 5-7 Jan P43 / -0.4%; 16-27 Jan P22-P45, +5% supported; comps held +/-8.6% | £29 x 0.765 x 0.700 + £137 x 0.900 x 0.483 = **£75** (upper bound) | Corentin | 2026-12-17 |
| 10 | P05 | **a-reyhan-1412 (P05): DSO 4-7 Jan -5% -> 0%** (424 / 416 / 418 / 415 = £1,673 -> about **£1,761**). 12-31 Jan -5%: recognised. Base 580: hold. Engine rise: no action. | PriceLabs 3166592 > DSO | comp-central: 4-7 Jan **P33 / -3% kept**; without the -5% about £403/n card = +1% (estimate); 4-12 Jan P25-P75 under the +9.6% line | +£88 x 0.765 x 0.667 = **£45** (upper bound) | Corentin | 2026-12-17 |
| 11 | P11 | **a-discount-cut + a-reyhan-1512 (P11 January).** DSO **3-7 Jan -3% -> 0%** (£751 -> about £774); **10-14 Jan -2% -> 0%** (£754 -> about £769); **8-9 Jan -5% -> 0%** (£326 -> about £343); **15-31 Jan -5% -> 0%** (£2,912 -> about £3,065). Min as set. Gated by row 29 (P11 not handed back). | PriceLabs 3064196 (+Vrbo) > DSO | comp-central: every January stay **P14-P50 kept, -24% to 0%; `recommend` +5%**; market 3 Jan under P25; 0% gives +2.0% to +5.3%, inside +5% | (£55 x 0.763 x 0.400) + (£153 x 0.763 x 0.200) = **£40** (upper bound) | Corentin | 2026-12-17 |
| 12 | P04 | **a-p04-dec-0912 + a-reyhan-1412/1512 (P04).** (a) **20-23 Dec: price hold (-2%); min stay 2 -> 3** (confirm or revert; policy). (b) **DSO 6-7 Jan -6% -> 0% (split the 4-7 Jan DSO; keep 4-5 Jan -6%), 8-9 Jan -5% -> 0%, 10-14 Jan -6% -> 0%, 15-17 Jan -5% -> 0%** (6-17 Jan £1,630 -> about £1,726). (c) 4-5, 18-31 Jan: hold. Stated override: positioning gives about +10% on 6-13 Jan; low end used (Barking January 8.4% occupied, "Low Demand"). | PriceLabs 3562176 > DSO | comp-east: 6-13 Jan 24-32% under the stored median (P0-P17), supported +5% to +33%; 20-24 Dec P52, hold to +5%; market 4-13 Jan under P50 on 10 of 10 (-£195); `recommend` +10% / +10% | +£74 x 0.500 + £22 x 0.250 = **£43** (upper bound) | Corentin | 2026-12-17 |
| 13 | P13 EW13 EW19 P11 P20 P04 P06 P05 | **t-pl-1819dec-0412 (recency + bands).** (a) **Booking Recency Factor off on 3090701 and 3064856** (still ON; returns about 28 Dec). (b) 3064856 Occupancy Based Adjustment Aggressive -> Market Driven; then Market Driven on 3593000 (Aggressive, read today), 3593001, 3547481 (Aggressive), 3562176 (Aggressive), 3064196, 3288517, 3166592 (Aggressive). Recency off portfolio-wide. P13 DSOs: hold (no revert proposed today). Keep base 270. | PriceLabs > each listing > Customizations > Occupancy Based Adjustment / Booking Recency Factor | pricelabs (e), H2, H4: recency ON on both twins; EW13 OBA -20% band put 11 of 52 nights on the £165 floor; P04 January OBA -15%; P20's band moved -15% -> 0% in one booking | Not quantified (removes engine cuts the comps reject: P04 -£75, EW13 -£68 on open nights overnight) | Corentin / Reyhan | 2026-12-18 |
| 14 | EW13 EW19 | **a-eaglewharf-0212 (day 15) + a-reyhan-1412/1512 (EW).** **End the 20% offer on EW19 and EW13**; EW19 DSO **30 Dec +10% -> +20%, 31 Dec +20% -> +30%** (325 / 329 -> about 355 / 356); EW13 DSO **3-31 Jan -> 0%** (from -4% / -2%; £5,112 -> about £5,252, estimate) and **17-23 Dec -2% -> 0%** (20-23 Dec £751 -> £766); EW19 **3-31 Jan -2% -> 0%** (£5,131 -> about £5,236) and **15-17 Dec -2% -> 0%** (17 Dec £210 -> £214); EW13 25 Dec +10%: confirm or revert; rest of the setup table. | Airbnb 1831296715867275872 / 1830618525454456201 > Discounts; PriceLabs 3593001 / 3593000 > DSO | channel §8: EW19 30 Dec-3 Jan £812.16 vs £1,128 (-£315.84); comp-central: EW19 NYE P0-P12, 31 Dec -5% not supported; EW13 January P0-P29, fix-listing; pricelabs H2: EW13 11/52 at floor | offer 0.18 x £1,128 x 0.267 = £54 + NYE £57 x 0.72 x 0.267 = £11 + EW13 Jan £140 x 0.72 x 0.133 = £13 + EW19 Jan £105 x 0.72 x 0.133 = £10 + December £19 x 0.72 x 0.267 = £4 = **£92** (upper bound) | Corentin | 2026-12-17 |
| 15 | P11 | **a-p13-record + a-reyhan-1512 (P11 darts / Christmas): hold today's price** (16-18 Dec £623; 23-25 Dec 233 / 225 / 233). **Record `darts_override_24oct` (+5%) as superseded by Reyhan's -2%**, or revert to +5% (16-18 Dec about £654; not supported). Answer ">£300" (today 16-18 Dec average £207.7): confirm or record as superseded. 25 Dec +9% -> +2%: confirm (hold). | `policy.json`; PriceLabs 3064196 (+Vrbo) > DSO | comp-central: list **P71 / +23% kept (n 7)**, `recommend` -7% at P81 wider; market **-£102 vs P50, under P50 3 of 3**; paid basis at 0.763 about £228/n = about -6% vs kept median £242 (estimate); 23-25 Dec P75, 24-26 Dec P50 | Not quantified (hold) | Corentin | 2026-12-16 |
| 16 | EW13 P04 P05 | **a-reyhan-1312 (updated in place).** (a) **EW13 16 Dec (tonight) fixed £400 -> fixed £165 (the floor), min 1 kept** (confirm or revert; lapses after tonight). (b) P04 22-23 Dec now -2% min 2: in row 12. (c) P05 base 580: recognise and record. | PriceLabs 3593000 / 3166592; `policy.json` | comp-central: EW13 card £470 **P100 / +60% kept, +69% wider (n 12)**; at the floor about £282 = **P50 / +1% wider** (estimate); unsold at 07:06Z (occupancy) | Not quantified (£320 room at £400 vs £132 at £165 per sale; sale probability not measured) | Corentin | 2026-12-16 |
| 17 | P05 | **t-p05-valentine-2211 (stage 1, 25th day).** **DSO 13-16 Feb -2% -> +10%** (15 Dec: £1,830 -> about £2,053; today 13-14 Feb 477 / 448, 15-16 Feb outside the file); review on 17 Dec for the rest. Min 4 kept. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central 15 Dec: card £451.50 **P25 / -9% kept (£497, n 4)**; supported card about £553 (estimate); no comp refresh today (stays past 14 Feb dropped) | +£223 x 1.000 x 0.88 x 0.600 = **£118** (estimate, upper bound; carried) | Corentin | 2026-12-17 |
| 18 | P13 | **t-p13-monthly25-0512 (high).** Airbnb 3064856 **Monthly 25% -> 20%** (policy). | Airbnb 1571600691689064213 > Pricing > Discounts | channel §8: 3-31 Jan Monthly **-£1,225.50 = 25.0% of £4,902; -£245.10 vs 20%**; 3090701 at 20% | **-£245.10 per 28-night stay** (none on the books) | Corentin | 2026-12-16 |
| 19 | SEG | **t-seg-fee-1312 (day 4).** Find the per-stay £165 on the Scott Ellis Airbnb card (£150 cleaning + £15; which fee NOT CHECKED); record it or revert. | Airbnb 1823298025501355473 > Pricing > Fees; Smoobu > 3588993 > fees | channel §4c: every line 0.9 x Smoobu + £165 (17-20 Dec £1,095.30 + £165) | £15 per stay (guest side) | Corentin | 2026-12-16 |
| 20 | P12 | **a-p12-hold (only if row 1 = continuing).** comp-east 16 Dec: **17 Dec about -10%** (DSO 0% -> -10%: 262 -> about 236); **18-19 Dec hold**; **6-14 Jan hold**; **17-21 Jan restore -5%** (£1,038 -> about £986). Recognise the 10-14 Jan removal. | PriceLabs 2699998 (+Vrbo) > DSO | comp-east: 16-19 / 17-19 Dec band P67-P88 (+12% to +16%); 18-20 Dec band P25 (n 4); 10-14 Jan supported -11% to +8%; 18-21 Jan supported -19% to -5%; q -0.15 | Not quantified (conditional) | Corentin | 2026-12-16 |
| 21 | P01 | **t-p01-1820block (confirm).** If the 18-20 Dec block was not intended: reopen at today's price, min 3: 210 / 216 / 192 = **£618**. | Smoobu > Calendar > Bowsprit Point; PriceLabs 3320302 | comp-east: 18-20 Dec stored £312 (n 1), band £296.75 (n 4); market P38 | £618 x 0.765 = **£473** (upper bound) | Corentin | 2026-12-16 |
| 22 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it**; 250 not supported (sixth day). | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: at 250, 3064856 3-6 Jan P33 / -3.8%, 7-10 Jan P25 / -15.2%, 11-14 Jan P22 | Not quantified | Corentin | 2026-12-17 |
| 23 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0%. | Airbnb host 660820693 > 1657859794156786222 > Discounts | channel §9: 1657 20-23 Dec / 4-7 Jan 0.765 | **£244.33 realised** (carried) | Corentin | 2026-12-16 |
| 24 | P20 | **t-p20-guests-1911 (confirm or revert, day 28).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | channel §8: 26-27 Dec at 6 search guests, line £584.74 incl. £40 extra guest; comp-west `personCapacity` 6 | Not quantified | Corentin | 2026-12-16 |
| 25 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb **and 8-16 Jan (new)**; P06 27 Dec-4 Jan; EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; new P20 8-16 Jan off-card -£61.98 (estimate) | **£1,637.68 realised beyond the public cards** (partly estimates; P20 8-16 Jan inside row 4) | Corentin | 2026-12-16 |
| 26 | P12 P04 | **t-bcom-minstay-1811 + t-bcom-breakdown-1511.** Open the P12 Booking.com 20-28 Dec reservation: rate plan and promotions applied (best fit: **Monthly plan on 8 nights** x 10% x -5% occupancy, estimate); confirm the NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums are enforced on every flat. **No Booking.com discount proposed for change.** | Booking.com extranet > Mile End > Reservations; Rate plans > minimum stay | channel §2: paid 0.684 of Standard; Monthly fit 31p off; repeats `booking_monthly_rate_issue_24oct`; WAF 07:07:52Z | **-£364.02 vs the Weekly plan on this stay** (size only; post-handback) | Corentin | 2026-12-17 |
| 27 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-17 |
| 28 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried; not re-read | **£260.30 at stake (not verified)** | Corentin | 2026-12-17 |
| 29 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 11. | `policy.json` | 3-31 Jan open (P11 18 of 30 next-30 nights open) | Not quantified (decision) | Corentin | 2026-12-16 |
| 30 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-17 |
| 31 | P06 P12 SEG P20 P11 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **P06 24 Dec £421, P06 25 Dec £448, Scott Ellis 30 Dec £728, 31 Dec £995**, P20 26 Dec £594, P11 23 Dec £268; and the P11 9-14 Dec reservation price. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §6: **0 of 5** (WAF 07:07:52Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-17 |
| 32 | P12 P11 P13 P04 P06 | **a-bcom-cancel (question).** Rate plan and reason for the 16 cancellations. | Booking.com extranet | channel §2: **35 / 19 / 16 continuing (cancelled 42.2% of £), 33 / 17 / 16 handback-aware**; the first Booking.com booking since 8 Dec is the post-handback P12 stay | Not quantified | Corentin | 2026-12-17 |
| 33 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov. | `policy.json`; PriceLabs 3547481 | 16-17 Dec, 5-7 and 28-30 Jan min 2 (Reyhan 15 Dec); 3-4 and 16-27 Jan min 3; 26 Dec min 1; Feb min 4 | Not quantified | Corentin | 2026-12-17 |
| 34 | P06 P13 | **t-p06-review-2711 / t-p13-review-2311.** Read and answer the reviews behind P06 **4.36 (14)** (new review), P13 **3064856 4.21 (14)** (new review), 3090701 4.42 (12). | Airbnb > Reviews | comp-central / comp-west: comp medians 4.67 / 4.75; both new reviews lowered the score | Not quantified | Corentin | 2026-12-17 |
| 35 | P06 P20 P05 | **t-airbnb-flex15-1611.** Open the P20 27 Dec-3 Jan breakdown; Flexible-test comparison overdue. | Airbnb > Reservations | carried | **£318.33** identified (inside row 4) | Corentin | 2026-12-17 |
| 36 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? | Airbnb P05 > Discounts | channel: far-out cards 0.880 (carried); 11-16 Feb -£220.80 | £221.88 / £220.80 per stay | Corentin | 2026-12-17 |
| 37 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 4 confirm whether the Smoobu "-10% within 14 days" (policy 21 Oct) is still set. | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | carried; current state NOT CHECKED (no API) | about £87 per 5-night stay (carried) | Corentin | 2026-12-17 |
| 38 | P02 | **t-p02-vrbo.** Vrbo copy (last push 24 Feb 2026, recommended "Unavailable"): keep or remove. | PriceLabs > Vrbo 4438728 > Sync | pricelabs M4 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-17 |
| 39 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-p11-bcom-stack, t-p04-xmas-1711, a-reyhan-0912, a-reyhan-2011, t-seg-bcom-1112, t-seg-blocks-2411:** carried questions (see JSON). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried | Not quantified | Corentin | 2026-12-17 |

**Carried medium items** (a-amenities, a-p04-monthly, a-p20-conversion, a-tidy, a-titles, t-comps, t-p05-0609, t-p13-commission, t-unmapped, t-p20-delivery) are in the JSON with today's status.
- **a-tidy gains:** Smoobu pagination fault day 20 (919 rows, 918 unique); `booked_price` rolled on 91 of 101 booked nights; `rate_leak_next_30` top level null and still omits 3090701; `user_price` differs from the pushed `price` (P12 17 Dec 177 / 262; SEG 30 Dec 734 / 633; P11 16 Dec 155 / 190; P20 16 Dec 200 / 249), meaning NOT CHECKED; SEG PriceLabs vs Smoobu differ on 17-18 Dec (no push since 07:46Z 15 Dec).

## Top 5 for today
1. **Escalation: P12 was sold on Booking.com after its handback date (20-28 Dec, £1,498.33, 0.788x) and is still on Airbnb tonight (16 of 25; 16-19 Dec £815). Close it everywhere or update `policy.handbacks.P12` today.** Close 1455 on 16-19 Dec and 2-3 Jan now (day 47; a check-in tonight is possible on top of today's arrival). Confirm or revert the P06 reopening (day 8).
2. **Reyhan's 15 Dec batch (a-reyhan-1512, 36 entries, three different IP addresses on one login) mostly cut PriceLabs discounts, in line with your direction**: recognise P20 16-17 Dec / 5-7 Jan / 28-30 Jan, P13 -2% (now P56), P11 and EW19 softening. Confirm or revert the policy conflicts (P04 20-23 Dec min 2, P06 16 Dec min 1, EW13 tonight £400 min 1) and the premium cuts (P06 24-25 Dec, P11 25 Dec, P04 22-23 Dec). Ask who else uses the login.
3. **Undo the January discounts the comps still reject:** P04 6-17 Jan to 0% (24-32% under the stored median; engine cut another 5-6%); P20 3-4 Jan -6% and 16-27 Jan -5% to 0%; P11 January to 0% (P14-P50, +5%); P05 4-7 Jan to 0% (P33); EW13 / EW19 to 0% with OBA Market Driven (EW13 11 of 52 nights on the £165 floor). P13: hold.
4. **New Year: end the 20% offers** - Scott Ellis 29 Dec-3 Jan -£943.88 (still P0 after the engine cut 734 -> 633; about £419) and EW19 NYE -£315.84; or price in +10% on SEG 29 Dec-2 Jan and revert EW19 31 Dec. EW13 tonight £400 -> £165.
5. **Hidden Airbnb layers £5,137.10 / £6,552.76 (day 48): read the P20 8-16 Jan breakdown** (0.726x, P11 of comps, an off-card 0.948). **Fix the refresh (day 29: strict FAIL 2/18)**: P05 / SEG / EW13 unpushed since an unlogged 07:45Z refresh; SEG 31 Dec about -£110 pending.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - Tiers today (channel §9): **0.765** at lead 1-26 and on 7-8 night stays; **0.900** to lead 57; 1.000 from 58 (visible Early booking 4.9-9.8%); **0.850** same day; **0.720 Scott Ellis and both Eagle Wharf flats** (0.800 same day); **paid 0.726 on P20 8-16 Jan** (new), 0.585 on P13 15-22 Dec.
  - Owner net per £100 Smoobu (channel §12): Airbnb model £84.50; observed £76.05 / £71.83 / £64.64 / £60.84 at 0.900 / 0.850 / 0.765 / 0.720; **P20 8-16 Jan £61.31**; P13 15-22 Dec £49.45; **Booking.com P12 20-28 Dec £66.96**; Booking.com Scott Ellis £57.31; Booking.com model £97.75; Direct model £90.00.
  - Target: **Airbnb 1.00x before visible discounts by 2026-12-21** (rows 4, 25, 37).
- **PriceLabs-side discounts (your direction).** Today, after Reyhan's partial removal: January -6% on P20 3-4 Jan and P04 4-7 / 10-14 Jan; -5% on P04 8-9 / 15-31 Jan, P20 16-27 Jan, P11 8-9 / 15-31 Jan, P05 4-7 / 12-31 Jan, P13 8-9 / 15-31 Jan; -3% / -2% P11 3-14 Jan; -2% P13 3-7 / 10-14 Jan; EW13 -4% / -2%, EW19 -2%, SEG -4% (4 Jan-12 Feb). The Aggressive bands: OBA -15% (P04), -20% (EW13), and +0% on P20 after one booking. Booking Recency ON everywhere. Target: only your recorded overrides, Market Driven bands and recency off by 2026-12-18 (rows 5, 9-14).
- **Booking.com.** Since 24 Oct **35 bookings / 19 confirmed / 16 cancelled (continuing; 42.2% of £)**, 33 / 17 / 16 handback-aware. The only Booking.com booking since 8 Dec is the post-handback P12 stay, sold at 0.684 of Standard (best fit: Monthly plan on 8 nights). Target: cancellations under 20% by 2026-12-31 and plan minimums enforced (rows 26, 32). P11 is Booking.com only at next-7 43% vs 51%: visibility and conversion, not price (section 8).
- **Distribution.** Nights offered that are not ours (or not sellable): P12 if handed back (row 1); 1455 sells booked P04 nights incl. tonight (row 2); P06 open nights if not confirmed (row 3); P04 20-22 Dec 2-night stay against the min-3 policy (row 12). Target 0 by 2026-12-16.
- **Airbnb monitoring (bookings made 2-15 Dec vs 18 Nov-1 Dec, mapped; channel §7):** **6 / 44 n / £190.41 per n vs 10 / 34 / £172.45** - count -40% (no alert at under half), nights +29.4%, £ +42.9%, £ per night +10.4%. P13 £110.44 and P20 £141.01 per night are the lowest. **SEG 0 vs 2 (no SEG Airbnb booking for 17 days); EW 4 vs 1** (all at 0.72). Unsynced 1455 NOT CHECKED.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).** KPI: card vs like-for-like median. Today **SEG NYE P0 / -12% to -21% wider; SEG 17-20 Dec P20 / -28%; SEG 3-24 Jan sold P0 / -37% kept; EW19 NYE P0-P12 / -28% to -41%; EW13 January P0-P29 (floor); EW13 tonight P100 / +69% (the one over-priced night)**. Target **-10% or better by 2026-12-21** (rows 6, 7, 14, 16); then 3 reviews each by 2027-01-31.
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.815 |
  | P13 3090701 / 3064856 | 4.42 (12) / **4.21 (14)** (was 4.31 (13)) | 4.75 (16) |
  | P06 | **4.36 (14)** (was 4.38 (13)) | 4.67 |
  | P04 synced 1657 | 4.33 (12) | 4.83 (unsynced 1455: 4.69 (26)) |
  | P05 | **4.74 (42)** (was 4.78 (41)) | 4.50 |
  | P01 | 4.75 (4) | 4.82 |
  | P20 | 5.0 (4) | 4.805 |
  | Scott Ellis | 0 reviews | 4.88 (35) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.82 (35.5) |
  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **Three new reviews in one day all lowered the score** (P05, P06, 3064856). The -0.15 cap binds on P12, synced P04 and now 3064856; P06 at -0.124; P05 at +0.096 is the only flat where the rating supports a premium - which is why its base 580 and the January engine rise hold.
  - Fixes: read and answer the new reviews (row 34); map 1455 to keep its 26 reviews (row 2); review requests after December / NYE stays (P13 15-22 Dec in residence; EW13 17-20 Dec next). Target: P13 twins and P06 4.6 by 2027-01-31; P20 5 reviews (now 4); Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.** P11 next-7 43% vs 51% at list P71: conversion and Booking.com visibility, not price. P12 rating 4.27 caps it at q -0.15. P13: no lift / view / balcony amenity listed (a-amenities). Eagle Wharf weekend min 4 hides January Fridays (row 14); P04 one listing, not two (row 2); P20 parking first photo and capacity (row 24); no "Free cancellation" pill on ours.
- **Gap fill and length of stay.**
  - **0 mapped orphan nights in the next 60.** Single bookable nights: P06 16 Dec £251 (min 1, tonight), P05 21 / 29 Dec (gap-blockers), P20 26 Dec £516; EW13 16 Dec £400 (row 16: £165 to sell). Exact-only runs: P06 24-26 Dec, P05 2-5 Feb.
  - Min stay below policy: **P04 20-23 Dec min 2** (row 12). Min 4+ within 60 days (pricelabs M3): P14 27 nights, EW19 16, P04 14, EW13 13 (28 Dec min 6), SEG 12, P20 8, P13 6 each, P05 5.
  - Mid-term (91+ nights): NOT CHECKED. 7-8 night stays are where the Airbnb stack bites hardest (P20 0.726, P13 0.585) and where Booking.com may be selling the Monthly plan (P12 8 nights): fix the hidden layers and plan minimums before pushing length of stay. P13 3064856 Monthly back to 20% first (row 18).
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). Target 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £61.31 on the P20 Airbnb sale and £66.96 on the P12 Booking.com sale.
- **Event compression** (market §4-§5): **3 n / £48.1** (15 Dec 6 / £137.2); **venue-event only 2 / £41.9** (15 Dec 5 / £131.6). Mostly the window roll: P11 and P20 16 Dec left the window and are tonight, still under (£40.8 / £47.1). Like-for-like (3 nights in both) **£45.6 -> £48.1**.
  - In the headline: P11 17 Dec £31.2 (darts R1), P11 24 Dec £6.2, P11 3 Jan £10.7 (darts final; under P25). P11 23 Dec became priced (+£2.2) after Reyhan's +2%.
  - Not counted: **Arsenal v Man Utd (verified Sun 20 Dec 16:30): EW13 £14.5, EW19 £13.2**; **Cisco Live 8-12 Feb: P20 £62.0 (5 n), P04 £33.6 (4 n)**; MegaCon 24 Jan P20 £5.4, P04 £0.6; EAG 12 Jan P04 £1.8; Art Fair 24 Jan EW13 £6.1, EW19 £5.1; P05 14 Feb £9.1; ExCeL 24-28 Feb P20 £48.0, P04 £17.8; ExCeL 3-5 Mar P20 £27.5.
  - **Forecasts (estimates): 31 Dec** SEG £865 -> about £750-800 (market) / £755 (pricelabs); EW19 £329 -> about £336. **15 Jan (market, with pricelabs in brackets):** P11 179 -> about 178 (167), about £17 under P50 £195; P04 143 -> 143 (143), about £18 under P50 £161; EW13 184 -> about 180 (171), about £8 over P50 £172; EW19 185 -> about 176 (172), about £4 over; P13 3064856 / 3090701 178 / 168 -> about 177 / 179 (167 / 168), both about £29-31 under P50 £208; P12 211 -> about 222 (211), about £31 over P50 £191. P20 / P05 booked.
  - **The market was flat overnight** (cells -0.8 to +3.0 points; P50s -£4 to +£4): every price move is Reyhan or the engine. Mile End weakest (Christmas-NYE -18.3 vs STLY); Barking leads Christmas (+5.7 / +7.0); Shepherd's Bush Christmas-NYE +4.0.
  - Next events (search summaries; theo2.co.uk, excel.london, help.arsenal.com and pdc.tv not fetchable: data gap): The Darkness 16 Dec (tonight), Greg Davies 17 Dec (16 vs 17 still conflicting), Kasabian 18, Amr Diab 20 Dec; darts R1 to 19 Dec, R2 20-23, R3 27-29, QF 1 Jan, SF 2 Jan, final 3 Jan (P11); **Arsenal v Man Utd Sun 20 Dec 16:30 (conflict resolved)**; Horse Show 17-21 Dec; Disney On Ice 24 Dec-3 Jan; NYE; Arsenal v Brentford 5 Jan; EAG 12-14 Jan; Source Fashion 19-21 Jan; London Art Fair 19/20-24 Jan; MegaCon 23-24 Jan; Arsenal v Newcastle 23 Jan (KO conflict); Genomics 27-28 Jan; **Cisco Live core 8-12 Feb (7 Feb early opening; resolved)**; England v France 14 Feb; England v Italy 20 Feb; motor shows 26-28 Feb; **England v Scotland 13 Mar (new)**.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (16 Nov-15 Dec, 14 units) | **40.5%** (170 n; 15 Dec 41.9%, 176 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£207.60** (15 Dec £205.31) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£84.03** (15 Dec £86.04) | £129 | 2026-12-31 |
| Revenue, last 30 | **£35,291.97** (170 n; 15 Dec £36,134.84 / 176; window roll: 15 Nov out 8 n / £1,447.00, 15 Dec in 2 n / £604.13; exact) | - | - |
| Last 365 | **2,315 n / £433,314.75** / 48.8%, ADR £187.18, RevPAR £91.32 (15 Dec 2,316 / £433,090.26; 15 Dec 2025 out 3 n / £379.66, 15 Dec 2026 in 2 n / £604.13) | - | - |
| Booked next 30 (Smoobu, occupancy.md; the kpi_pack `forward_occ_30` covers 17 Dec-14 Jan and excludes tonight) | **50.8%** (101/199, £27,381.86) handback-aware; continuing **51.5% (118/229, £30,733.26)**; change = window roll plus the new P20 stay (+7 n / +£997.36) | each unit at least market + 10 pts | 2026-12-21 |
| Booked next 60 (Smoobu) | **32.7%** (124/379, £32,585.72); continuing **32.1% (141/439, £35,937.12)** | at least market + 10 pts | 2026-12-21 |
| 7-day pickup, net | **+23 n / +£3,411.23 continuing; +15 n / +£1,912.90 handback-aware** (P13 7 / £773.06; P20 8 / £1,139.84; P12 8 / £1,498.33 continuing only); 0 cancelled | at least 10 bookings a week, net positive | 2026-12-21 |
| P20 forward | **70.0% (21/30)** vs market 33%; Soft -> Unclassifiable | 60%+ (met) at ADR not below P25 | 2026-12-21 |
| P13 forward | **60.0% (18/30)** vs market 36%; January at P56 | January 3-14 at least market + 10 pts | 2026-12-28 |
| P06 (reopened) | **15/19 = 78.9%** vs market 41%; open £251 + £1,165 | decision recorded | 2026-12-16 |
| P11 forward | **40.0% (12/30), Soft**; next-7 43% vs 51%; darts 16-18 Dec £623 unsold | at least market (39%) + 10 pts | 2026-12-21 |
| P04 forward | **50.0% (15/30), Soft** vs market 23% | 60%+ | 2026-12-21 |
| P05 forward | **66.7% (20/30)** | 65%+ (met; hold) | 2026-12-21 |
| Lapsed unsold | 15 Dec 5 unit-nights (£1,419 list); tonight 4 open (£1,255 list) | 0 avoidable | 2026-12-17 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -25.9% (30 d, Soft)** | decision recorded | 2026-12-16 |
| 18 Oct raised flats, net since rise | **+90 n / +£21,290.31 continuing; like-for-like +38 / +£9,794.21 handback-aware, +56 / +£13,334.64 continuing**; P05 +27 / +£8,580.95; P06 +40 / +£9,301.44 (lfl +6 / +£1,345.77); P11 -3 / -£1,527.55; P09 -3 / -£244.70; P01 0; P12 +29 / +£5,180.17 continuing (+11 / +£1,639.74 policy); P04 comparison +57 / +£7,094.93; P13 +31 / +£4,992.51; unraised +70 / +£12,699.57 | positive without P05 | 2026-12-21 |
| Booking.com since 24 Oct | **35 / 19 / 16 continuing; 33 / 17 / 16 handback-aware**; first booking since 8 Dec is post-handback | under 20% cancelled | 2026-12-31 |
| Booking.com markup applied | **NOT CHECKED (WAF); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-17 |
| Airbnb hidden layers | **£5,137.10 confirmed / £6,552.76 incl. estimates (day 48)** (strict rule £5,003.56 / £6,552.76); cut-off lead 57 yes / 58 no | 1.00x before visible discounts | 2026-12-21 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates) + P20 8-16 Jan off-card £61.98 (estimate) | breakdowns received | 2026-12-17 |
| PriceLabs-side discounts | Reyhan removed / softened most on 15 Dec; still live: P20 3-4 Jan, P04 January, P11 / P05 / P13 / EW / SEG January; OBA -15% / -20% on Aggressive listings; recency ON | your recorded overrides only; Market Driven; recency off | 2026-12-18 |
| PriceLabs refresh | **t-pl-push-1811 day 29: strict 2/18 FAIL (eighth night)**; 18/18 by age; 9/18 push-to-push; refresh clause 7/18 | rule decided; 3 clean mornings | 2026-12-18 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights over £2** (SEG 17-18 Dec differ, unmapped, no push) | 0 | daily |
| P13 twins distinct | **Different** (3090701 £0.50-£1.00/n dearer on 3-15 Jan; 3064856 dearer from 14 Jan) | always different (policy) | daily |
| Unsellable nights (next 60) | **0 mapped orphan nights**; EW13 28 Dec min 6 | 0 outside policy | 2026-12-17 |
| Barking two-listing risk | **1455 sells booked 16-19 / 16-20 Dec (tonight) and 2-4 Jan** + all January | 0 | 2026-12-16 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-21 |
| Eagle Wharf / SEG card vs like-for-like | **SEG NYE P0 / -12% to -21%; EW19 NYE P0-P12; EW13 January P0-P29 (floor)** | -10% or better | 2026-12-21 |
| Missed compression | **3 n / £48.1** (15 Dec 6 / £137.2; mostly window roll; like-for-like £45.6 -> £48.1); venue-event only **2 / £41.9** | under 5 nights | 2026-12-21 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-21; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74; comp medians 4.50-4.83; P20 5.0 (4); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **Process notes:** (a) **comp-central sent two read-only `get_listing_prices` calls (P11, EW13) in one message**, breaking the one-at-a-time rule (no write; both 200); every other call was one per message. (b) **comp-west: 0 of 871 Airbnb search pages came back without prices today** (30 yesterday); earlier days before 15 Dec were not audited. (c) **IP count:** the 15 Dec saves came from three different IP addresses on one login in total (one at 13:27Z, two alternating at 23:49-23:55Z); comp-central and comp-west say "two" for the night batch only. No address is printed. (d) **P12 handback day: day 13 used** (comp-east 12 / 13; pricelabs 14). **Recommend:** comp-central keeps PriceLabs calls one per message; every agent states the IP count for the whole day.
2. **P20 8-16 Jan and P13 15-22 Dec:** the Airbnb booking breakdowns (P20's off-card 0.948; P13's fourth 0.9) and the **current state of the Smoobu Airbnb rules** (the API exposes no channel pricing rules): NOT CHECKED. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb (rows 4, 25, 37).
3. **P12 Booking.com 20-28 Dec:** rate plan and promotions (Monthly-plan fit is an estimate); whether the 13:27Z premiums had pushed before 23:29 (at-booking £1,902 or about £2,011); whether the guest paid the £150 cleaning: NOT CHECKED. Source: Booking.com extranet (WAF from here); PriceLabs push history (row 26).
4. **Refresh:** cause of the 15 Dec 07:45Z P05 / SEG / EW13 refresh (whether read-only `reason` calls trigger re-pricing), the P03 pushes (13 Dec 15:52Z, 14 Dec 16:50Z, 15 Dec 18:59Z), why daytime-touched listings skip the nightly wave, the P02 Vrbo "Unavailable", and whether the P12 Vrbo copy still carries the old -5% / min 3: NOT CHECKED / UNKNOWN. Source: PriceLabs support (row 8).
5. **Login:** who was behind each of the three IP addresses on Reyhan's login: NOT CHECKED. Source: you / PriceLabs account users (row 5).
6. **P12:** owner agreement on the handback date; channel closures: NOT CHECKED. Source: you / Reyhan (row 1).
7. **Engine:** factors not read for P11, P13 (January; 3064856 14 Jan -2.3%), P12 January, EW19 31 Dec, SEG 17-20 Dec, P20 17 Dec; 15 Dec factors for P04 4 / 7 Jan and EW13 28 Dec, so band-step splits are inference. Profiles of P11, SEG, EW19 not read; P12, P20, P04, EW13 read for the first time today (change vs earlier NOT CHECKED). Customization changes are not in `get_user_logs`.
8. **`booked_price` rolls** (91 of 101 booked nights moved overnight): `rate_leak_next_30` is "paid vs a moving reference"; the pack omits 3090701. PriceLabs = Smoobu not verifiable for 3090701, SEG, EW13 and EW19 (add them to `id_map`, a-tidy). The meaning of `user_price` vs `price`: NOT CHECKED.
9. **Booking.com live and markup:** NOT CHECKED (AWS WAF 07:07:52Z; not bypassed). **Vrbo** (proxy 403), Agoda (not tried) and Direct (no URL) NOT CHECKED; Vrbo +8% and Direct -10% unconfirmed. The P11 darts paid-basis position uses the carried 0.763 ratio (estimate).
10. **1455:** own calendar and reservations NOT VERIFIED (row 2); why same-day check-in cards rose (1455 16-19 Dec +£52.79, P12 16-19 Dec) and why 1455 drops £25-26 on the night about 28 days out (fifth day): NOT VERIFIED.
11. **Comps:** SEG kept n 0 on every NYE stay (wider n 1-4); P20 26 Dec like-for-like n 0 (twelfth day); P12 December stored n 0-1; P04 20-24 Dec stored n 0, band-op n 1-4; **P13 January median fragile** (one comp moved it 208.67 -> 177.33; why it cut: NOT CHECKED). "Probably booked" readings are inference. P01 1684834789445533643 not returned for 6 days (retirement candidate). P05 Valentine's not re-priced today (file ends 14 Feb).
12. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace UNKNOWN except P12 (continuing), P11 and P13 (STLY incomplete) and P02.
13. **Events:** theo2.co.uk, excel.london, help.arsenal.com and pdc.tv do not resolve for WebFetch (search summaries only). Open conflicts: Greg Davies 16 vs 17 Dec, Amr Diab 19 vs 20 Dec (one venue snapshot), Arsenal v Newcastle KO, Art Fair public opening 19 vs 20 Jan. Resolved: Arsenal v Man Utd 20 Dec; Cisco Live core 8-12 Feb. No 16 Dec `market.csv` at pull time (copied forward and appended). Files end 14 Feb (180-night floor / ceiling shares NOT CHECKED). P15-P19 need the second-account keys (t-unmapped).

```json
{
 "scoreboard": {
  "note": "16 Dec 2026. Last 30 nights = 16 Nov-15 Dec, 14 Smoobu units (kpi_pack portfolio_last30, exact; occupancy: 176 - 8 + 2 = 170; £36,134.84 - £1,447.00 + £604.13 = £35,291.97). Last 365 from kpi_pack portfolio_last365 (2,316 - 3 + 2 = 2,315). Forward and pickup from occupancy.md (live Smoobu 07:06Z), handback-aware per policy, continuing-P12 view alongside; kpi_pack forward_occ_30 covers 17 Dec-14 Jan and excludes tonight, so occupancy.md is used for the forward rows. Two new stays overnight (P20 Airbnb 8-16 Jan; P12 Booking.com 20-28 Dec, continuing view only), nothing cancelled. Scott Ellis and Eagle Wharf 13 / 19 (unmapped) not counted. Airbnb hidden-layer cost and Booking.com totals from channel.md (Booking.com live NOT CHECKED, WAF). Refresh from pricelabs C1. Missed compression from market §5. RGI unknown: no comp occupancy.",
  "items": [
   {
    "label": "Occupancy last 30",
    "value": "40.5% (15 Dec 41.9%)"
   },
   {
    "label": "ADR last 30",
    "value": "£207.60 (15 Dec £205.31)"
   },
   {
    "label": "RevPAR last 30",
    "value": "£84.03 (15 Dec £86.04)"
   },
   {
    "label": "Revenue last 30",
    "value": "£35,291.97 (15 Dec £36,134.84; window roll: 15 Nov out 8 n / £1,447.00, 15 Dec in 2 n / £604.13)"
   },
   {
    "label": "Nights last 30",
    "value": "170 (15 Dec 176)"
   },
   {
    "label": "Last 365",
    "value": "2,315 n / £433,314.75 (15 Dec 2,316 / £433,090.26; 15 Dec 2025 out 3 n / £379.66, 15 Dec 2026 in 2 n / £604.13)"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "101/199 = 50.8% (£27,381.86); change = window roll plus the new P20 stay (+7 n / +£997.36 in next 30)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "124/379 = 32.7% (£32,585.72)"
   },
   {
    "label": "Booked next 30 / 60 (continuing P12)",
    "value": "118/229 = 51.5% (£30,733.26) / 141/439 = 32.1% (£35,937.12)"
   },
   {
    "label": "7-day pickup net",
    "value": "+23 n / +£3,411.23 continuing (+15 n / +£1,912.90 handback-aware): P13 15-22 Dec 7 n / £773.06; P20 8-16 Jan 8 n / £1,139.84; P12 20-28 Dec 8 n / £1,498.33 (continuing only); 0 cancelled"
   },
   {
    "label": "Airbnb hidden-layer cost",
    "value": "£5,137.10 confirmed / £6,552.76 incl. estimates (strict rule £5,003.56 / £6,552.76), day 48; cut-off lead 57 yes / 58 no"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "35 / 19 / 16 continuing; 33 / 17 / 16 handback-aware"
   },
   {
    "label": "Booking.com markup x1.15 evidenced",
    "value": "NOT CHECKED (WAF); 0 of 5"
   },
   {
    "label": "Missed compression",
    "value": "3 n / £48.1 (15 Dec 6 / £137.2; mostly the window roll); venue-event only 2 / £41.9"
   },
   {
    "label": "PriceLabs refresh (t-pl-push-1811)",
    "value": "Day 29: strict FAIL 2/18 (P02, P14), eighth night; 18/18 by age; 9/18 push-to-push; refresh clause 7/18"
   },
   {
    "label": "RGI",
    "value": "UNKNOWN (no comp occupancy)"
   },
   {
    "label": "Direct share",
    "value": "1.47%"
   }
  ]
 },
 "actions": [
  {
   "id": "a-agoda-0112",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Unchanged 16 Dec: Advice carried: before Agoda goes live with the 33% new-listing discount set a Smoobu Agoda markup of about +72% or at least +50%; agoda.com NOT CHECKED; not quantified",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 48, not fixed: £5,137.10 confirmed / £6,552.76 incl. estimates (strict rule £5,003.56 / £6,552.76); new P20 Airbnb 8-16 Jan paid £1,139.84 = 0.726 x PriceLabs £1,571 = Weekly 0.85 x hidden 0.9 (+£133.54 confirmed) x off-card 0.948 (+£61.98 estimate); cut-off lead 57 yes / 58 no; read the P20 8-16 Jan and P13 15-22 Dec Airbnb price breakdowns and the Smoobu Airbnb rules; then remove the hidden 0.9 and the 15% last-minute rule per apartment (3562176, 3588993, 3288517, 2699998, 3547481, 3064856, 3090701, 3166592, 3593000, 3593001); keep visible discounts; change nothing until read",
   "gbp": 5137.1
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 16 Dec: free Airbnb fixes (lift P13/P04/P12; view/balcony; P20 parking in first photo); no Free cancellation pill on ours",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P11 P12 P13 P04 P06",
   "priority": "high",
   "title": "Since 24 Oct 35 / 19 / 16 continuing (cancelled 42.2% of £), 33 / 17 / 16 handback-aware; the only Booking.com booking since 8 Dec is the post-handback P12 20-28 Dec stay; send rate plans and reasons for the 16 cancellations",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 16 Dec: Deadline passed (20 Nov); no decision recorded: £1,000 hold / waiver / ID check; record in policy",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 16 Dec (P11 January): Reyhan softened -6% to -3% (3-7 Jan) / -2% (10-14 Jan) but the engine cut more (3-14 Jan £1,883 -> £1,831); comp-central every January stay P14-P50, recommend +5%: DSO 3-7 Jan -3% -> 0% (£751 -> about £774), 10-14 Jan -2% -> 0% (£754 -> about £769), 8-9 Jan -5% -> 0% (£326 -> about £343), 15-31 Jan -5% -> 0% (£2,912 -> about £3,065); gated by t-p11-block2029-2311; Booking.com discounts kept; (£55 x 0.763 x 0.400) + (£153 x 0.763 x 0.200) = £40 upper bound",
   "gbp": 40
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 15: end the 20% offer on EW19 and EW13 (EW19 30 Dec-3 Jan £812.16 vs £1,128, -£315.84; NYE card P0-P12); EW19 DSO 30 Dec +10% -> +20%, 31 Dec +20% -> +30% (325 / 329 -> about 355 / 356; 31 Dec -5% engine not supported); EW13 3-31 Jan -> 0% (£5,112 -> about £5,252, estimate; 11 of 52 open nights at the £165 floor) and 17-23 Dec -2% -> 0%; EW19 3-31 Jan -2% -> 0% (£5,131 -> about £5,236) and 15-17 Dec -2% -> 0%; OBA Market Driven; EW13 25 Dec +10% confirm or revert; remove hidden 0.9; titles, map; next 30 26.7% each; £92 upper bound",
   "gbp": 92
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 16 Dec: P04 £120, P06 £80, P20 +£40 at 6 search guests (re-seen 16 Dec), P05 £20/night above 6, Eagle Wharf £15 per extra guest; confirm and record",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 16 Dec: 20-23 Dec now -2% min 2 (Reyhan 15 Dec): price hold (P52; hold to +5%), min 2 -> 3 confirm or revert (policy); 15 Dec min 2 lapsed; January engine cut 4-13 Jan -5/-6% (OBA -15%, demand -8/-9%), 6-14 Jan 24-32% under the stored median: DSO 6-7 and 10-14 Jan -6% -> 0%, 8-9 and 15-17 Jan -5% -> 0% (6-17 Jan £1,630 -> about £1,726); 4-5, 18-31 Jan hold (25-28 Jan revert dropped); +£74 x 0.500 + £22 x 0.250 = £43 upper bound",
   "gbp": 43
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 16 Dec: Booking.com Monthly-plan 28-night minimum not enforced on the 14-18 Nov stay; the P12 20-28 Dec stay fits the Monthly plan on 8 nights (estimate); checked under t-bcom-minstay-1811 (NOT CHECKED, WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 16 Dec: Visible 12% early booking: not in policy: yours, or 0%?; far-out cards still 0.880",
   "gbp": 221.88
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 8, unconfirmed: Smoobu block still from 4 Jan 2027; confirm the reopening of 16 Dec-3 Jan (policy intentional_blocks P06) or revert; next 30 15/19 = 78.9% (£3,858.60); tonight £251 min 1 (Reyhan 15 Dec +10% min 1); 24-26 Dec £1,165 (24 Dec min 3); Reyhan cut 24-25 Dec premiums; Visibility Booster on P06 NOT CHECKED",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 16 Dec: No change proposed (your direction); only ask: extranet breakdown of 4-8 Dec, 25-27 Nov and 9-14 Dec (still £502.80 for 5 n)",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 13, ESCALATED: Booking.com 20-28 Dec £1,498.33 (£187.29/n, 0.788x PriceLabs; market P29, Airbnb band P0 / -33%) made 15 Dec 23:29 after the 13 Dec last night; Airbnb still sells P12 (16 of 25 rechecks; 16-19 Dec £815 tonight); Reyhan edited P12 at 13:27Z and 23:53-23:54Z; Smoobu open 16-19 Dec £1,067 min 2 and from 6 Jan; continuing 17/30 = 56.7%, pace -25.9%; owner agreement NOT CHECKED; decide (A) close everywhere: re-block from 16 Dec except booked 20 Dec-5 Jan, close Airbnb and Booking.com, stop the Vrbo copy, or (B) update policy then a-p12-hold",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (comp-east 16 Dec): 17 Dec about -10% (262 -> about 236); 18-19 Dec hold; 6-14 Jan hold (10-14 Jan removal recognised); 17-21 Jan restore -5% (£1,038 -> about £986; removal not supported); 20-28 Dec sold P29 market / P0 band, supported £238-280/n all-in",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Sixth day (comp-west): keep base 270 on both twins and record it; 250 not supported (3064856 January would drop from P56 to P22-P33 while 8 of 9 comps held)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Updated 16 Dec: P11 darts 15 Dec lapsed, 16-18 Dec £623 unsold; Reyhan 15-18 Dec -4% -> -2% (third change from policy darts_override_24oct +5%); comp-central list P71 / +23% kept, -7% at P81 wider; market -£102 vs P50, under P50 3 of 3; paid basis at 0.763 about £228/n = -6% vs kept median £242 (estimate): hold today's price and record the +5% as superseded, or revert; answer '>£300' (today 16-18 Dec avg £207.7)",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Updated 16 Dec: 5.0 from 4 reviews (comp median 4.805 / 18.5); new 8-16 Jan stay sold at £161.23/n all-in = P11 / -36.4% vs £253.50 (n 9); 31 Jan-7 Feb P0 / -36.7%; target 5 reviews by 31 Jan; parking first photo; capacity 6 (t-p20-guests-1911)",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 16 Dec (comp-west): engine OBA -15% -> 0% after the new 8-16 Jan stay plus Reyhan's 5-7 Jan removal lifted 3-7 Jan £1,000 -> £1,189; 3-night stays now P20-P27, -16% to -19%, 1.2-5.0% under the x0.85 line; DSO 3-4 Jan -6% -> 0% (£460 -> about £489); 5-7 Jan hold; 16-27 Jan -5% -> 0% (£2,610 -> about £2,747); 8-15 Jan now booked; 16-18 Dec hold (P50 / +8.3%); 26 Dec +100% confirm, hold £516; £29 x 0.765 x 0.700 + £137 x 0.900 x 0.483 = £75 upper bound",
   "gbp": 75
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Updated 16 Dec: P11 25 Dec +9% -> +2% (Reyhan 15 Dec, in a-reyhan-1512); P12 25 Dec +9% -> +10% (now booked); still live: P05 21 / 29 Dec +300% min 1, P20 26 Dec +100% min 1, EW13 25 Dec +10%, EW19 3-31 Jan -2% (a-eaglewharf-0212); P04 January in a-p04-dec-0912",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Updated 16 Dec, still live: EW13 16 Dec (tonight) fixed £400 min 1 -> fixed £165 (the floor) confirm or revert (card £470 P100 / +69% wider, n 12; floor card about £282 = P50 / +1%); lapses after tonight; P04 22-23 Dec now -2% min 2 (in a-reyhan-1512); P05 base 580 recognise and record",
   "gbp": null
  },
  {
   "id": "a-reyhan-1412",
   "status": "open",
   "prop": "P04 P05 P11 P12 P13 P20 P06 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 16 Dec in place: removed by Reyhan 15 Dec: P12 15-17 Dec -5%, P20 14-16 Dec -5%, P20 5-7 Jan -6%; softened: P11 14-16 Dec -4% -> -2%, EW19 14-17 Dec -4% -> -2%, P04 20-21 Dec -5% -> -2%, P11 / P13 January -6% -> -3% / -2%. Still live: P20 3-4 Jan -6% (to 0%, a-p20-dec-0212); P04 4-7 / 10-14 Jan -6% (a-p04-dec-0912); EW13 3-7 / 10-14 Jan -4% and 17-23 Dec -2% (a-eaglewharf-0212); P05 4-7 Jan -5% (P33 / -3%: revert to 0%, £1,673 -> about £1,761, +£88 x 0.765 x 0.667 = £45) and 12-31 Jan -5% (recognised); SEG 29-30 Dec +5% min 4, 31 Dec +25% min 3 (NYE still P0: +10% supported)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1512",
   "status": "open",
   "prop": "P20 P13 P11 P04 EW19 P06 P12",
   "priority": "high",
   "title": "NEW: Reyhan's 15 Dec batch, 36 log entries (13:27:02-13:27:44Z P12 premiums; 23:49:09-23:54:51Z on 8 listings), three different IP addresses on one login; most cut PriceLabs discounts in line with Corentin's direction. Recognise (follow the evidence): P20 15-17 Dec, 5-7 Jan, 28-30 Jan removals (16-18 Dec P50 / +8.3%, 5-7 Jan P43 / -0.4%); P13 3-7 / 10-14 Jan -6% -> -2% (now P56, within +/-3%); P11 January and EW19 15-17 Dec softening; P04 20-23 Dec price (P52). Confirm or revert (policy): P04 20-23 Dec min 2; P06 16 Dec +10% min 1; (EW13 16 Dec £400 min 1 in a-reyhan-1312). Confirm or revert (against direction): P04 22-23 Dec +2% -> -2%; P06 24 Dec +10% -> +5%, 25 Dec +15% -> +10%; P11 25 Dec +9% -> +2% (hold recommended). P12 13:27Z premiums (now booked) and 23:53-23:54Z min-2 / -5% removals: with the handback. Ask who else uses the login",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Unchanged 16 Dec: confirm or revert SEG 4 Jan-12 Feb -4%, EW13 January (now -4% / -2%), P12 21-25 Dec (handback; now booked); February -2% on P04 / P05 / P20; P14 565/565, P20 min 180, P05 21 / 29 Dec +300% min 1 (£1,988 / £2,427; gap-blockers, P100)",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Hygiene: add Scott Ellis, EW13, EW19 (and a ref for 3090701) to id_map; booked_price rolled on 91 of 101 booked nights; user_price vs price differ (P12 17 Dec 177 / 262, SEG 30 Dec 734 / 633, P11 16 Dec 155 / 190, P20 16 Dec 200 / 249); SEG PriceLabs vs Smoobu differ on 17-18 Dec (no push since 15 Dec 07:46Z); Smoobu pagination fault day 20",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 16 Dec: Titles for Barking and Camden; P05 Airbnb title change date NOT CHECKED; Eagle Wharf 13 / 19 own titles (a-eaglewharf-0212)",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 16 Dec: identified extra 15% £318.33 (P20 27 Dec-3 Jan); open the reservation breakdowns; Flexible-test comparison overdue; inside a-airbnb-rules",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Updated 16 Dec: add P12 Booking.com 20-28 Dec (£1,498.33 = 0.684 of Standard; best fit Monthly plan on 8 nights x 10% x -5% occupancy, estimate); carried: P11 9-14 Dec, P06 17-24 Dec, P12 7-15 Dec, 28 Dec-6 Jan, P11 4-8 Dec, P13 22-27 Dec, P11 25-27 Nov",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (WAF 07:07:52Z); screenshot Standard = ceil(Smoobu x 1.15): P06 24 Dec £421, P06 25 Dec £448, Scott Ellis 30 Dec £728, 31 Dec £995, P20 26 Dec £594, P11 23 Dec £268; and the P11 9-14 Dec reservation price; about £136.02 room (estimate, carried)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 P12 (check all)",
   "priority": "high",
   "title": "Updated 16 Dec: not verified (WAF 07:07:52Z); the P12 Booking.com 20-28 Dec stay (8 nights) best fits the Monthly plan x 10% x -5% occupancy (31p off, estimate), repeating the unenforced 28-night minimum; confirm NR 3, Weekly 7, Monthly 28, NR Weekly 7 minimums are enforced on every flat; -£364.02 vs the Weekly plan on that stay (size only)",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Updated 16 Dec: P12 Booking.com 20-28 Dec commission £247.25 = 15.0% of £1,648.33 (room + £150 cleaning); P20 Airbnb 8-16 Jan £199.93 = 15.5% of room + cleaning; carried P11 9-14 Dec 18.0%; accept or challenge",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "16 Dec: no comp retired or added; P13 comp 1568189670839493789 cut 17.5-25.5% on every January stay and moved the 3-6 Jan median 208.67 -> 177.33 (fragile); P01 1684834789445533643 not returned 6 days (retirement candidate); SEG kept n 0 on every NYE stay; P20 26 Dec like-for-like n 0 (12th day); PriceLabs Competitor Listings not enabled, so RGI cannot be measured",
   "gbp": null
  },
  {
   "id": "t-ew-blocks-1212",
   "status": "done",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Done 16 Dec (lapsed): the EW13 15 Dec block night has passed; author still NOT CHECKED; the EW13 16 Dec £400 min 1 night is carried in a-reyhan-1312",
   "gbp": null
  },
  {
   "id": "t-p01-1820block",
   "status": "open",
   "prop": "P01",
   "priority": "high",
   "title": "18-20 Dec still blocked (210 / 216 / 192 = £618); comp-east stored 18-20 Dec £312 (n 1; 41905186 362 -> 312), band £296.75 (n 4), market P38; confirm intent or reopen at today's price min 3; £618 x 0.765 = £473 upper bound",
   "gbp": 473
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 16 Dec: Notting Hill Vrbo copy (last push 24 Feb 2026) recommended 'Unavailable', cause UNKNOWN; keep or remove the copy (P02 blocked on purpose)",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 47, not fixed: 1455 still sells booked P04 nights incl. tonight: 16-19 Dec £647 (+£52.79), 16-20 Dec £835 (check-in tonight possible on top of the 1657 stay that arrived today), 17-19 Dec £439, 17-20 Dec £608, 18-20 Dec £451, 2-4 Jan £452 (over the booked 27 Dec-4 Jan stay); every January stay open; close 16-19 Dec and 2-3 Jan now, then unlist/block and map to 3562176",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 16 Dec: Barking 1657 Weekly 18% -> 15% (-£27.81 beyond policy, carried); Last-minute 15% on 1657: keep and record or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p04-xmas-1711",
   "status": "open",
   "prop": "P04 P13",
   "priority": "high",
   "title": "Updated 16 Dec: 16-20 Dec checked in today; 24-27 Dec sold; 20-23 Dec open £689 at -2% min 2 (Reyhan 15 Dec; price hold, min 2 confirm or revert in a-p04-dec-0912); valid only if 1455 holds no booking on 16-20 Dec (t-p04-doublebook)",
   "gbp": 240.41
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 16 Dec: St John's Wood 6-9 Nov paid 0.639x PL: send the price breakdown (same request as t-p05-0611feb-0412)",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Updated 16 Dec: Check only: open the Airbnb guest breakdowns of P05 12-21 Jan (-£589.17 beyond the card), 6-11 Feb, 1 Feb night, P20 31 Jan-7 Feb (-£172.14) and 8-16 Jan (new; off-card 0.948, -£61.98 estimate), P06 27 Dec-4 Jan (-£368.36) and EW19 22 Dec; read Smoobu Airbnb rules on 3166592 / 3547481 / 3288517; change nothing",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-1521-live",
   "status": "done",
   "prop": "P05",
   "priority": "medium",
   "title": "Done 16 Dec (lapsed): the P05 Airbnb 15-21 Dec stay arrived 15 Dec and is counted booked in Smoobu and in the last 30 (£493.70 on 15 Dec); tonight booked",
   "gbp": null
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 16 Dec: Long stay 10% from 5 nights live (11-16 Feb card -£220.80); keep and record, or 0%",
   "gbp": 220.8
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "25th day: stage 1 carried: DSO 13-16 Feb -2% -> +10% (15 Dec: £1,830 -> about £2,053; today 13-14 Feb 477 / 448, 15-16 Feb outside the file); 15 Dec card P25 / -9% kept, supported card about £553 (estimate); no comp refresh today; review 17 Dec; £223 x 1.000 x 0.88 x 0.600 = £118 (estimate, upper bound)",
   "gbp": 118
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Updated 16 Dec: P06 4.38 (13) -> 4.36 (14) (new review lowered it) vs kept median 4.67; q -0.124; review text NOT READ; answer it; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 16 Dec: confirm Camden is not handed back and record it; gates the January DSO removal (a-discount-cut)",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 16 Dec: payout on cancelled 9-14 Dec and Standard terms NOT CHECKED; your call on stricter terms inside 14 days; no Booking.com discount touched",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 16 Dec: Booking.com 9-14 Dec stay: base £502.80 for 5 n; open the reservation for the 12-13 Dec price and any modification charge (extranet, WAF); about £345-£521 at stake (estimate, carried)",
   "gbp": 345
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 16 Dec: Airbnb 28 Nov-1 Dec reduced after check-out (room £517.90 -> £210.07); possible clawback £260.30 (NOT VERIFIED); check Airbnb Earnings > Transaction history",
   "gbp": 260.3
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 16 Dec: Shepherd's Bush 12-16 Oct commission 26.3%: re-test on the room + cleaning basis",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 16 Dec: Long stay 10% on 5+ nights live on both twins: keep and record, or 0%; with a-airbnb-rules confirm whether the Smoobu '-10% within 14 days' rule (on record 21 Oct) is still set",
   "gbp": 87.12
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Airbnb 3064856 Monthly 25%: 3-31 Jan -£1,225.50 = 25.0% of £4,902, -£245.10 vs policy 20% per 28-night stay (none on the books); 3090701 at 20%; set Monthly 20% on 1571600691689064213",
   "gbp": 245.1
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Updated 16 Dec: 3064856 new review, 4.31 (13) -> 4.21 (14) (q -0.15 cap); 3090701 4.42 (12); comp median 4.75; review text NOT READ; target 4.6 by 31 Jan",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 16 Dec: delivery date (or cancelled) not given; update policy listing_facts.P20.block_20_21_nov",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 28: Airbnb capacity 6 (26-27 Dec at 6 search guests, line £584.74 incl. £40 extra guest; personCapacity 6) vs policy max 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 16 Dec: policy min stay ended 30 Nov; Reyhan set min 2 on 16-17 Dec, 5-7 and 28-30 Jan (15 Dec); min 3 on 3-4 and 16-27 Jan; 26 Dec min 1; Feb min 4; Corentin to state the rule and record it",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12 P04",
   "priority": "high",
   "title": "Updated 16 Dec: Booking Recency still ON on both P13 twins (returns about 28 Dec); P13 January now hold (Reyhan -6% -> -2%, P56; no revert proposed); OBA Aggressive -> Market Driven on 3064856, then 3593000 (Aggressive, OBA -20%: 11 of 52 nights at the £165 floor), 3593001, 3547481 (Aggressive; band moved -15% -> 0% on one booking), 3562176 (Aggressive, OBA -15% on January), 3064196, 3288517, 3166592; recency off portfolio-wide; keep base 270; not quantified",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "Portfolio",
   "priority": "high",
   "title": "Day 29: strict rule FAIL eighth night, 2/18 (P02, P14); 18/18 by age, 9/18 push-to-push, refresh clause 7/18; the 23:50-23:55Z wave was save-triggered (Reyhan); P05 / SEG / EW13 last pushed at an unlogged 15 Dec 07:45-07:46Z refresh (SEG 31 Dec about -£110 pending); P03 unlogged Channex push third day (18:59:55Z); P02 Vrbo 'Unavailable'; decide the rule (redefinition with 'refreshed since 00:00Z'), raise with PriceLabs support; batch DSO edits before 00:00Z",
   "gbp": null
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Offer day 25: 29 Dec-3 Jan sells at £2,427.12 vs Smoobu £3,371 (-£943.88); 29 Dec-2 Jan -£775.04; 30 Dec-3 Jan -£760.76; 31 Dec-3 Jan -£583.52; 17-20 Dec -£340.76; engine cut 30 Dec 734 -> 633 (OBA +10% -> -4%), NYE cards still P0 / -12% to -21% (comp-central); end the 20% offer (29 Dec-3 Jan card about £639.78/n, estimate) or price in +10% on 29 Dec-2 Jan (DSO 29-30 Dec +16%, 31 Dec +38%; £3,371 -> about £3,708) and +5% on 17-20 Dec; confirm property, channels, capacity, cleaning, base 450; map; 0.18 x £3,371 x 0.690 = £419 upper bound",
   "gbp": 419
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "NOT CHECKED (WAF 07:07:52Z): Scott Ellis Booking.com 3-24 Jan, 21 n, £189.46/n all-in, P0 / -37% kept, P27 / -43% wider; -£1,730.32 (-31.1%) vs the Weekly plan; which promotions stacked, intended on long stays? No Booking.com discount proposed for change",
   "gbp": null
  },
  {
   "id": "t-seg-blocks-2411",
   "status": "open",
   "prop": "Scott Ellis Gardens 3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 16 Dec: Scott Ellis block 23 Nov-17 Dec covers tonight; who and why NOT CHECKED; 17-20 Dec now 382 / 402 / 452 / 387 after the engine cut (P20 / -28% wider; +5% supported); confirm (record) or remove",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 4: every Scott Ellis Airbnb card = 0.9 x Smoobu (offer) + £165 per stay (17-20 Dec £1,095.30 + £165); £150 cleaning + £15, which fee NOT CHECKED; record it or revert",
   "gbp": 15
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "",
   "priority": "medium",
   "title": "Unchanged 16 Dec: connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Two new stays, nothing cancelled; next 30 up on the new P20 stay",
   "evidence": "last 30 176 - 8 + 2 = 170 (40.5%, £35,291.97); next 30 95 - 2 + 6 + 2 = 101/199 = 50.8% (£27,381.86); pickup +23 n / +£3,411.23 continuing, +15 n / +£1,912.90 handback-aware"
  },
  {
   "agent": "occupancy",
   "severity": "critical",
   "ref": "P12",
   "title": "Booking.com 20-28 Dec stay taken after the 13 Dec handback",
   "evidence": "£1,498.33 room (£187.29/n), made 15 Dec 23:29 (Smoobu), 0.788x PriceLabs £1,902; continuing next 30 17/30 = 56.7%, pace -25.9%; handback-aware unchanged"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P12",
   "title": "Still bookable on Airbnb incl. tonight; new stay sold at market P29 / band P0",
   "evidence": "16 of 25 rechecks bookable; 16-19 Dec £815 all-in; 20-28 Dec £187.29/n room = band P0, -33% vs £280.44 (n 10); supported £238-280; continuing: 17 Dec about -10%, 18-19 Dec hold, 17-21 Jan removal not supported"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "1455 still sells booked P04 nights incl. tonight (day 47)",
   "evidence": "16-19 Dec £647, 16-20 Dec £835 (check-in tonight possible), 17-20 Dec £608, 18-20 Dec £451, 2-4 Jan £452; close 16-19 Dec and 2-3 Jan"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Reyhan's 15 Dec batch: 36 entries, three different IP addresses on one login; most cut PriceLabs discounts",
   "evidence": "13:27Z P12 premiums; 23:49-23:55Z 19 saves on 8 listings; removed P12 / P20 DSOs, softened P11 / P13 / EW19 / P04; against: P04 22-23 Dec, P06 24-25 Dec, P11 25 Dec, P06 16 Dec min 1; conflicts: P04 20-23 Dec min 2, EW13 16 Dec £400 min 1, P06 16 Dec min 1"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Refresh day 29: strict rule FAIL 2/18",
   "evidence": "P02, P14 pass; P05 / SEG / EW13 last pushed at an unlogged 15 Dec 07:45-07:46Z refresh; save-triggered wave 23:50-23:55Z; P03 unlogged push third day"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "EW13",
   "title": "Floor sets the January price on 11 of 52 open nights (21.2%)",
   "evidence": "5 Jan: seasonality -26%, demand -2%, OBA -20%, DSO -4% = £165.1 -> £165 floor; EW19 6/52"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "Portfolio",
   "title": "Hidden Airbnb layers £5,137.10 / £6,552.76 (day 48)",
   "evidence": "P20 8-16 Jan paid £1,139.84 = 0.726 x £1,571 = Weekly 0.85 x hidden 0.9 x off-card 0.948 (estimate); +£133.54 confirmed, +£61.98 estimate"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P12",
   "title": "Booking.com 20-28 Dec best fits the Monthly plan on 8 nights",
   "evidence": "0.684 of Standard; Monthly x 10% x -5% occupancy = £1,498.64 (31p off, estimate); -£364.02 vs the Weekly plan; extranet NOT CHECKED (WAF)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "Scott Ellis Gardens",
   "title": "20% offer day 25 on top of the engine cut",
   "evidence": "29 Dec-3 Jan £2,427.12 vs Smoobu £3,371 (-£943.88); 29 Dec-2 Jan -£775.04; 30 Dec-3 Jan -£760.76; +£165 per stay"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "Scott Ellis Gardens",
   "title": "NYE still P0 after the engine cut; +10% supported (up to +20%)",
   "evidence": "29 Dec 701 -> 654, 30 Dec 734 -> 633 (OBA +1% -> -4%); 29 Dec-2 Jan £539.50/n P0 / -20% wider (n 2); 17-20 Dec P20 / -28%, +5% supported"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "+10% held and supported; Reyhan's 4-7 Jan -5% not",
   "evidence": "4-12 Jan P25-P75, -5% to +7% vs kept, under the +9.6% line; 4-7 Jan P33 / -3%; rating 4.74 (42)"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "Darts 16-18 Dec unsold; comps -7%, market under P50, policy +5%",
   "evidence": "list P71 / +23% kept (n 7); market -£102 vs P50; Reyhan -4% -> -2%; January P14-P50, +5%; Reyhan's -3% / -2% not supported"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "Eagle Wharf 13",
   "title": "Tonight's £400 is P100; January at the floor P0-P29",
   "evidence": "card £470 = +60% kept, +69% wider; floor card about £282 = P50 (estimate); 28 Dec +7% supported; EW19 NYE P0-P12, 31 Dec -5% not supported"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "January rose overnight mainly from the engine; +6.4% supported on 3-4 Jan only",
   "evidence": "OBA -15% -> 0% after the new stay; 3-night 3-8 Jan P20-P27, -16% to -19%; 5-7 Jan P43 / -0.4%; +5% on 16-27 and 31 Jan; new 8-16 Jan stay £161.23/n all-in = P11 / -36.4%"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "January now at the median: hold (range 0 to +2%)",
   "evidence": "Reyhan -6% -> -2%; one comp cut 17-26% and moved the median 208.67 -> 177.33; twins P56, within +/-3%; 3064856 rating 4.31 (13) -> 4.21 (14); keep base 270"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "January engine cut not supported: about +10% on 6-13 Jan",
   "evidence": "4-13 Jan -5/-6% overnight (OBA -15%, demand -9%); 5-14 Jan 24-32% under the stored median, market P31-P35; 20-24 Dec P52 hold; 20-23 Dec min 2 against policy"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Market flat; missed compression 3 n / £48.1 mostly window roll",
   "evidence": "P50s -£4 to +£2; cells -0.8 to +3.0; venue-event 2 / £41.9; Arsenal v Man Utd resolved as Sun 20 Dec; P20 8-16 Jan sold under P25"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "15 Jan forecasts (estimates)",
   "evidence": "P11 179 -> 178; P04 143 -> 143; EW13 184 -> 180; EW19 185 -> 176; P13 178 / 168 -> 177 / 179; P12 211 -> 222 (pricelabs gives 167 / 143 / 171 / 172 / 167 / 168 / 211)"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P20",
   "title": "Status Soft -> Unclassifiable",
   "evidence": "next 30 46.7% -> 70.0% (21/30) with the 8-16 Jan stay; no STLY"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P06",
   "title": "Tonight min 2 -> 1 and £293 -> £251 (Reyhan +10% min 1)",
   "evidence": "next 30 15/19 = 78.9%; 24-26 Dec £1,165 exact-only; block still from 4 Jan"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Process: comp-central sent two read-only calls in one message",
   "evidence": "get_listing_prices P11 and EW13 in parallel; both 200; no write"
  }
 ],
 "top5": [
  "Escalation: P12 was sold on Booking.com after its 13 Dec handback (20-28 Dec £1,498.33, 0.788x) and is still on Airbnb tonight (16 of 25; 16-19 Dec £815): close it everywhere or update policy.handbacks.P12 today. Close 1455 on 16-19 Dec and 2-3 Jan now (day 47; check-in tonight possible). Confirm or revert the P06 reopening (day 8)",
  "Reyhan's 15 Dec batch (a-reyhan-1512: 36 entries, three different IP addresses on one login) mostly cut PriceLabs discounts in line with your direction: recognise P20 16-17 Dec / 5-7 Jan / 28-30 Jan, P13 -2% (now P56), P11 and EW19 softening; confirm or revert P04 20-23 Dec min 2, P06 16 Dec min 1, EW13 tonight £400 min 1 and the premium cuts (P06 24-25 Dec, P11 25 Dec, P04 22-23 Dec); ask who else uses the login",
  "Undo the January discounts the comps still reject: P04 6-17 Jan to 0% (24-32% under the stored median; about £43); P20 3-4 Jan and 16-27 Jan to 0% (about £75); P11 January to 0% (P14-P50; about £40); P05 4-7 Jan to 0% (P33; about £45); EW13 / EW19 to 0% with OBA Market Driven (EW13 11 of 52 nights on the floor). P13: hold",
  "New Year: end the 20% offers - Scott Ellis 29 Dec-3 Jan -£943.88 (still P0 after the engine cut 734 -> 633; about £419) and EW19 NYE -£315.84 - or price in +10% on SEG 29 Dec-2 Jan; revert EW19 31 Dec; EW13 tonight £400 -> £165",
  "Hidden Airbnb layers £5,137.10 / £6,552.76 (day 48): read the P20 8-16 Jan breakdown (0.726x, P11 of comps, off-card 0.948). Fix the refresh (day 29, strict FAIL 2/18): P05 / SEG / EW13 unpushed since an unlogged 07:45Z refresh; SEG 31 Dec about -£110 pending"
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Blocked to 20 Dec; 18-20 Dec 214 / 218 / 194 -> 210 / 216 / 192 (£618); comp 41905186 18-20 Dec 362 -> 312; pushed 05:25:56Z"
  },
  {
   "ref": "P02",
   "change": "Intentional block; 31 Dec 234 -> 211, 15 Jan 157 -> 143; a 15 Dec 2025 stay aged out of the 365 window; pushed 00:11:37Z (passes strict rule); Vrbo copy 'Unavailable'"
  },
  {
   "ref": "P03",
   "change": "Intentional block; 30 Dec 548 -> 483, 28 Dec 440 -> 465, 13 Feb +15% (60-day edge); 18:59:55Z push with no log entry (third day)"
  },
  {
   "ref": "P04",
   "change": "Checked in today (16-20 Dec); Reyhan 20-23 Dec -2% min 2 (policy conflict); January 4-13 Jan -5/-6% engine, 24-32% under stored median; 1455 day 47 sells tonight over the booked stay; next 30 50.0%"
  },
  {
   "ref": "P05",
   "change": "No booking change, no edit; 4-7 Jan slipped to P33 as comps rose; rating 4.78 (41) -> 4.74 (42); unpushed since the unlogged 15 Dec 07:45Z refresh; next 30 66.7%"
  },
  {
   "ref": "P06",
   "change": "Reyhan 16 Dec +10% min 1 (tonight £251), 24 Dec +5%, 25-26 Dec +10% (24-26 Dec £1,211 -> £1,165); 17-24 Dec record touched (no change); rating 4.36 (14); next 30 78.9%; block from 4 Jan (day 8)"
  },
  {
   "ref": "P07",
   "change": "Intentional block; numbers only; market P78-P85; pushed 05:25:39Z"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 05:40:56Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; pushed 05:26:30Z"
  },
  {
   "ref": "P10",
   "change": "Handed back; pushed 05:25:50Z"
  },
  {
   "ref": "P11",
   "change": "Reyhan darts 15-18 Dec -4% -> -2% min 2, 23-25 Dec +2% (25 Dec was +9%), January -6% -> -3% / -2% min 2; 15 Dec lapsed, 16-18 Dec £623 unsold; January still fell to £1,831 (engine); 2025 stay aged out (profile 73); next 30 40.0%"
  },
  {
   "ref": "P12",
   "change": "Day 13; new Booking.com 20-28 Dec stay £1,498.33 (0.788x) after the handback; Reyhan 13:27Z premiums (now booked) and 23:53-23:54Z min 2 / -5% removed; 17-19 Dec 262 / 274 / 285; Airbnb 16 of 25 incl. tonight; continuing 56.7%, pace -25.9%"
  },
  {
   "ref": "P13",
   "change": "No booking change; Reyhan 3-7 / 10-14 Jan -6% -> -2% min 2 (twins P56, at the median); 3064856 rating 4.31 (13) -> 4.21 (14); recency still ON; Monthly 25% gap -£245.10; next 30 60.0%"
  },
  {
   "ref": "P14",
   "change": "No edit; 60 of 60 nights £565 (£33,900); 0 / 0 / 0% booked; P100; pushed 05:12:32Z"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); reference comp 1617544963466664181 14-16 Jan 205.5 -> 183"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference set kept medians £166-£236"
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
   "change": "New Airbnb 8-16 Jan stay £1,139.84 (0.726x; P11 of comps); Reyhan removed 15-17 Dec, 5-7 Jan, 28-30 Jan DSOs (min 2); engine OBA -15% -> 0%: 3-7 Jan £1,000 -> £1,189 (P20-P27); next 30 46.7% -> 70.0%; Soft -> Unclassifiable; capacity 6 day 28"
  },
  {
   "ref": "Scott Ellis Gardens",
   "change": "No booking change, no edit; engine via unlogged 07:46Z refresh: 29 Dec 701 -> 654, 30 Dec 734 -> 633, 17-20 Dec -6/-7%; NYE still P0; offer day 25 (-£943.88 on 29 Dec-3 Jan); +£15 per stay day 4; next 30 69.0% ex-blocks"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "No booking change, no edit; engine: 3-14 Jan 11 of 12 nights at the £165 floor, 28 Dec 261 -> 280; 16 Dec £400 min 1 still live tonight (card £470, P100); next 30 26.7%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "Reyhan 15-17 Dec -4% -> -2%; 31 Dec 347 -> 329 (engine); 14 Jan to the floor (6 of 52 nights); NYE card P12 / -28% wider; 15 Dec lapsed £194; next 30 26.7%"
  }
 ],
 "base_review": [
  {
   "ref": "P01",
   "base": "253 / 253",
   "recommendation": "Hold; off the agenda",
   "reason": "blocked to the 20 Dec handback; -4.2% vs P50 £264"
  },
  {
   "ref": "P04",
   "base": "200 (your 220) / 201",
   "recommendation": "Confirm 200 and record, or revert to 220. Levers: DSOs (row 12)",
   "reason": "50.0% vs 23%; January stored P0-P17 on 5-14 Jan; recommend +10% / +10%; +16.3% vs P50 £172"
  },
  {
   "ref": "P05",
   "base": "580 / 536",
   "recommendation": "Hold 580 and record it. No further rise",
   "reason": "66.7% vs 45%; q +0.096; 4-12 Jan P25-P75 under the +9.6% line; +1.4% vs 4-BR P50 £572"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold",
   "reason": "reopening unconfirmed; q -0.124; -15.0% vs P50 £420"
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
   "reason": "40.0% vs 39%; January P14-P50, recommend +5%; -3.7% vs P50 £297"
  },
  {
   "ref": "P12",
   "base": "299 / 288",
   "recommendation": "Hold; handback decision first",
   "reason": "rec fell 299 -> 288; +46.6% vs 2-BR P50 £204; 20-28 Dec sold at market P29; continuing 56.7% vs 36%"
  },
  {
   "ref": "P13",
   "base": "270 / 250 (both)",
   "recommendation": "Keep 270 and record it (sixth day). 250 not supported",
   "reason": "60.0% vs 36% (December sold); January P56 at the median; +23.3% vs P50 £219; at 250 January drops to P22-P33"
  },
  {
   "ref": "P14",
   "base": "565 / 523",
   "recommendation": "Numbers only",
   "reason": "0% vs 34%; 60 of 60 at £565; P100"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 328",
   "recommendation": "Conflict: confirm 350 or record 330. January lever is the DSOs (row 9)",
   "reason": "70.0% vs 33%; January 3-night stays P20-P27, 1-5% under the line; +30.4% vs P50 £253"
  },
  {
   "ref": "Scott Ellis Gardens",
   "base": "450 / 446",
   "recommendation": "Hold 450 (rec within 1%); record it",
   "reason": "+15.7% vs 3-BR P50 £389 (22 Nov row); next 30 69.0% ex-blocks; NYE card P0 / -12% to -21% (0.72 layer)"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295 and record it; fix the layers",
   "reason": "+69.5% vs 1-BR P50 £174; 11 of 52 nights at the £165 floor; 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / Unavailable",
   "recommendation": "Hold 295",
   "reason": "NYE card P0-P12 (0.72 + engine); 6 January nights at the floor"
  }
 ]
}
```
