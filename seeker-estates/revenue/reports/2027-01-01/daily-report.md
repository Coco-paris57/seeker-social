# Seeker Estates - Daily revenue report, 2027-01-01 (Friday, New Year's Day)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks, relisting and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2027-01-01/kpi_pack.json` and `kpi_summary.md`. Headline last 30 (2-31 Dec): **146 n / £36,367.43 / 34.8% / ADR £249.09 / RevPAR £86.59** (31 Dec: 142 / £34,834.26 / 33.8% / £245.31 / £82.94). Window roll only.
  - **Failing check lines:** paid-vs-price on **P04 (-30%)**, **P06 (-33%)**, **P11 (-17%)** and **P20 (-15%)**; "not in PriceLabs" on P15-P19. Warnings: P05 paid-vs-price (-9%); **P11 calendar 28% of the next 30 blocked, "reason unknown"** (the new 3-10 Jan block, section 5) and booked 14% vs market 31%; P13 booked 3% vs 23%. P14 100% of open nights at its £536 minimum (special setup: numbers only).
  - **The rate-leak lines are not real moves today** (channel §7): no mapped booking landed. P04 -29.5% -> -31.8% is the roll plus `booked_price` moves (-26.5% incl. VAT); P06 and P20 "improve" only because `booked_price` fell with the 31 Dec saves; P11 -22.2% is -6.6% incl. VAT. Code fix stays a task (t-rateleak-vat-3012).
  - kpi_pack lists `market.csv`, `comps.csv` and `channel_checks.csv` as "empty" (built before the agents wrote them); ARI, RGI, price percentiles, `direct_share` and `channel_mix` are null. kpi_pack `forward_occ_30` uses its own window and denominator (P04 0.345, P05 0.448, P06 0.345, **P11 0.138**, P13 0.034, P20 0.483; P12 null); this report uses occupancy's Smoobu figures.
- All seven sections in `reports/2027-01-01/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-31/daily-report.md` (yesterday; same structure used here), the dashboard action list (1 Jan, before this step: **69 open**), the full id list (**206 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18 Dec-1 Jan are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 31 Dec -> 1 Jan: **725 -> 725 rows, identical as row sets** (occupancy). The live Smoobu GET (06:57:18Z) shows **2 new records and nothing else**: the Scott Ellis Airbnb stay 17-22 Jan and a "Blocked channel" record on P11 3-10 Jan (occupancy, channel, comp-central agree).
  - `prices.csv` 31 Dec vs 1 Jan on the 2 Jan-1 Mar overlap (pricelabs, market `dod.py`).
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (created by comp-west with 4,015 rows; comp-central +4,932; comp-east +3,351) and `channel_checks.csv` (54 Airbnb rows, channel).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4", "adults" and "sleeps" are search parameters or listing capacity; Airbnb listing ids are listing ids. No staff IP address, email address or account identifier appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02 / P03 / P07 are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date; its Smoobu block still starts 31 Jan 2027 and the reopened 4-12 / 21-30 Jan stay with you as "confirm or revert" (**day 24**). No P06 price is proposed. Reyhan's new 31 Dec P06 rows (-15% on 4-7 and 24-28 Jan) and the £185 floor, **which now binds on 6, 7 and 25 Jan**, go to you as "confirm or revert" (sections 1, 11).
- **P14** gets numbers only (special setup). It pushed 1 Jan 06:39:07Z: not stale. NYE (31 Dec) lapsed unsold at £536; **tonight (1 Jan) P14 is the only unsold night in the account (£536, min 4).**
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). **Reyhan's 31 Dec rows were copied from parent to child again: the twins are identical on 16 open nights (16-30 Jan and 2 Mar)** and on five Airbnb stays (comp-west; channel: 25-28 Jan £471.30 each). Every P13 row below keeps them distinct.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`). Reyhan re-saved 18-20 Jan at min 2 on 31 Dec 16:49:20Z** (now -10%, £150 / £150 / £153): "confirm or revert" (section 1). No min 1 or 2 is proposed on any P04 night. **The unsynced copy 1455 still sells 2-night stays** (channel, comp-east).
- **`darts_override_24oct`: not re-raised.**
- **Not raised again:** the Booking.com +15% markup and derived plans; the Visibility Booster; the 15% weekly / 20% monthly stay discounts (only the gaps beyond them); Booking.com promotion stacking (size only).
- **Handbacks.** P01, P08, P09 and P10 are out. **P12 is out after 13 Dec per policy and is shown both ways;** portfolio KPIs stay handback-aware until you decide. Nothing holds P12 after the 6 Jan checkout (section 3).
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **Reyhan saved 26 new PriceLabs DSO rows (45 log entries with copies) on 31 Dec 16:43:53-16:50:12Z, one IP address on one login; group and account logs empty** (pricelabs, market, comp-west, comp-central, comp-east agree). Every row deepens or holds a PriceLabs discount, against your direction and against yesterday's proposals. They go to you under a **new id, a-reyhan-0101**, as "confirm or revert" (section 1). Reyhan's 29 Dec rows stay under a-reyhan-3012; where the 31 Dec rows overlap them, the 31 Dec rows are what is live.
  - **Recognised as following the evidence:** P20 7-11 Feb min 4 -> 3 (7-10 Feb is now purchasable; comp-east, comp-west); the P04 18-20 Jan **price** (-10%; comp-east +11.6% vs the comp median) but not its min 2; the SEG and P11 rows skip the nights that were sold or blocked (17-21 Jan, 3-10 Jan). From the 29 Dec set (unchanged): EW13 March -2%; EW19 21 Feb-31 Mar -5%; P20 20-21 Feb min 2; P04 26-31 Jan -15%; P13 13 and 16-28 Feb -8%.
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night (the section estimates).
- Live price = PriceLabs `price` in `prices.csv` 1 Jan. **It equals Smoobu on every open night of all 18 Smoobu apartments** (channel; pricelabs M1: 0 nights over £2 on every checkable listing, including all 31 reopened P12 nights at £5,928).
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Current DSOs: the 29 Dec and 31 Dec log entries, confirmed by `get_listing_date_overrides` on P04, P12, P13 (both) and P20 and by `reason` reads (P11 12 Jan, P13 5 Jan, SEG 4 Jan, P20 9 Feb, P12 22-25 Jan). Where two 31 Dec windows overlap on P11 (22 Jan-28 Feb -5% vs 24-28 Jan -10%), the later save is taken to win (market; NOT CHECKED).
- Scratch arithmetic: `/tmp/claude-0/s/091863761857/scratchpad/strategy01/ev.py`.
- Bounds: `listings.csv` 1 Jan. **No bound changed** (P06 min still 185). Recommended base moved on **P20 335 -> 342** only.

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **Today's record supports Smoobu = UTC+1 (inference):** the SEG stay was created 31 Dec 17:37 (Smoobu) and the P11 block 17:39 (Smoobu), but PriceLabs already counted both at its refreshes of 16:50:28Z (SEG next_30 27%) and 16:46:10Z (P11 next_30 47%). They fit 16:37Z / 16:39Z. PriceLabs' SEG `booked_date` "17:37:00Z" looks like Smoobu local time copied with a Z (occupancy). Yesterday's P12 cancellation (08:36:53Z PriceLabs vs 09:36:53 (Smoobu)) pointed the same way. Not confirmed by Smoobu (a-tidy).
- **Where it matters today:** on the UTC+1 reading Reyhan's saves (from 16:43:53Z) started about 6 minutes after the SEG sale and the P11 block. Whether they were a response to them: NOT CHECKED.
- London is on GMT in January: "tonight" = 1 Jan, 23:00 London = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18 Dec-1 Jan are in the container; nothing older.
   - **Smoobu availability: only two changes. P11 3-10 Jan closed (8 n, listed £1,161 on 31 Dec) and SEG 17-22 Jan closed (6 n). No night opened anywhere** (occupancy).
   - Min-stay changes on open nights come from the 31 Dec saves (P11 11-14 Jan 2 -> 3; P12 10-14 / 17-21 Jan 2 -> 3; P20 28 Jan 2 -> 3 and 7-11 Feb 4 -> 3) plus window roll (SEG 31 Jan 4 -> 3; P12 1 Mar 4 -> 3) (pricelabs M5, channel §11).
2. **Pickup since 31 Dec 06:57Z: mapped 0 bookings, 0 cancellations** (occupancy: CSV row-set diff; live GET 941 ids, 2 new, 0 gone, 0 changed; `modifiedFrom=2026-12-31` returns the same 2 records; `modifiedFrom=2027-01-01` returns 0; PriceLabs `get_pms_reservations` for bookings made 31 Dec-1 Jan shows only the SEG stay).

   | Unit | Record | Nights | Room | Made | Reading |
   |---|---|---|---|---|---|
   | **SEG (Airbnb, unmapped)** | stay 17-23 Jan | **6 (17-22 Jan)** | **£903.96 (ADR £150.66)** + £150 cleaning + £15 `PASS_THROUGH_LINEN_FEE` | 31 Dec 17:37 (Smoobu), lead 17 days | **0.648 of PriceLabs `booked_price` £1,395 = 0.9 x 0.8 x 0.9 exactly** (channel §1); host fee £165.69 (15.5% of room + cleaning + linen) |
   | **P11 (Smoobu block)** | "Blocked channel" 3-11 Jan | 8 (3-10 Jan) | £0 | 31 Dec 17:39 (Smoobu) | not a booking; author and reason NOT CHECKED (Smoobu has no author field; no label or notice) |

   - Handback-aware mapped pickup: 0 / 0 n / £0.
   - Unmapped: **SEG 6 non-block records (was 5): 4 live, 2 cancelled**; EW13 4, EW19 3, identical to 31 Dec.
3. **PriceLabs activity log since 31 Dec 00:00Z: 45 listing entries, 0 group, 0 account** (pricelabs, market, comp-east, comp-central, comp-west). All are Reyhan's "Added Date Specific Override" (26 saves + 19 "copied from parent" rows on 3090701 and the Vrbo copies), 31 Dec 16:43:53-16:50:12Z, one IP address on one login, web. No base, min, max or push change was logged; nothing after 16:50:12Z. Yesterday's 07:00Z reads (0 entries) came before these saves, so they are consistent.
4. **Push waves since yesterday's pull (pricelabs):**
   - **(a) 31 Dec 08:15-08:18Z: EW13 08:15:40/41, EW19 08:15:43/44, P05 08:18:06Z. No log entry, so not saves; trigger (scheduled job or reservation sync) NOT CHECKED.**
   - **(b) 31 Dec 16:44:59-16:53:16Z: save-triggered.** Each listing refreshed 13-17 s after its own last save and pushed 1 s later: P12 16:44:59/16:45:00; P11 16:46:10/11; P13 x2 16:47:00/01; P06 16:47:55/56; P20 16:48:40/41; P04 16:49:33/34; SEG 16:50:28/29. Vrbo copies followed (P12 16:46:03, P11 16:47:27, P13 16:53:16). **These refreshes are what re-read the P12 cancellation, the SEG sale and the P11 block.** This closes yesterday's question about what a save does (a DSO save triggers refresh + push within about 15 s).
   - **P05 refreshed at 16:46:59Z with no save and no push** (last push still 08:18:06Z); Smoobu still matches P05 on all 40 open nights. Trigger NOT CHECKED.
   - **(c) 1 Jan early job:** P02 00:12:59; P03 Channex 04:10:31; P08 05:46:21; P09 06:09:13; P07 06:16:36; P10 06:16:43; P01 06:16:47; **P14 06:39:07Z**. Only the listings that had not pushed since the previous morning ran; consistent with a roughly 24-hour interval per listing (inference).
   - **No listing was over 24 h at the 06:53Z snapshot or at pricelabs' 07:01Z read. EW13 / EW19 / P05 cross 24 h at 08:15:41 / 08:15:44 / 08:18:06Z today**; whether they pushed after 08:15Z: NOT CHECKED (re-read after 08:20Z). push_enabled True on all 23 listings.
5. **Process.** PriceLabs call discipline: see Data gaps, item 18 (stated once there).
   - **Booking.com live: AWS WAF challenge (HTTP 202) at 07:03:29Z (channel)**; not retried, not bypassed. **Vrbo was refused by the network (403, 07:03:29Z).** Agoda is not live. Direct has no URL.
   - `get_listing_neighborhood_market` was used by market (10 calls incl. EW19, byte-identical to EW13), comp-east (P04, P12, P20), comp-central (P05, SEG, P11, P06, EW13 1-bed, new) and comp-west (P13, P20, P02, P03), so market figures are like-for-like with 31 Dec. Market 30-day occupancy fell 1-3 points everywhere as the window rolled past New Year; P50 moved £3 or less except Canary Wharf (-£6).
   - **Comp sets: no replacement today in any section** (east 43 of 43 pages, central 80 of 80, west 23 of 23 kept + 3 own returned HTTP 200). The P20 replacement still differs between comp-east (1268820598406826590) and comp-west (1400776055994877540) (t-comps).
   - Events: WebSearch summaries of official domains (market §3).
6. **Smoobu pagination fault, day 36.** The full pull missed the same 3 old ids; month pulls recovered them; every affected record is outside every window (occupancy).

## 1. Reyhan's 31 Dec saves (a-reyhan-0101, new): 26 deeper PriceLabs cuts, -£1,650 on open nights, none of yesterday's proposals applied (CRITICAL)

**Source:** pricelabs C1, H1; market §2a-§2b; comp-west headline; comp-central Overnight and call 1; comp-east headline 3; occupancy. **All five sections agree on every fact below.**

**Why a new id.** a-reyhan-3012 is the container for Reyhan's 31 saves of **29 Dec**; it stays open for the rows the 31 Dec saves did not replace (P06 min 185, P05 January / February, P04 February, P20 3-7 / 15-23 Jan, P13 Fri-Sat and February rows, SEG February / March, EW13 / EW19). The 31 Dec wave is a separate set (26 rows on seven listings, one session, one IP address on one login), needs its own line-by-line answer, and on every overlapping night it replaced a 29 Dec row with a deeper one. **New id: a-reyhan-0101** (checked against the 206-id list: 0 matches).

**What was saved (31 Dec 16:43:53-16:50:12Z; all "Added Date Specific Override"; nearly all Sun-Thu weeknight blocks at -15% min 3)**

| Listing | Saved (Z) | Rows | Was | Effect on open nights (31 Dec -> 1 Jan, logged dates) |
|---|---|---|---|---|
| P12 2699998 (+Vrbo x5) | 16:43:53-16:44:42 | 6-7, 10-14, 17-21, 24-28 Jan, 31 Jan-4 Feb: -15% min 3 | -10% / -5%, min 2 on 10-14 / 17-21 Jan | **-£358 on 10 n** (6-7 Jan £392 -> £334); 12 of the 31 reopened nights now carry a -15% row (£1,976; about +£349 without them, estimate) |
| P11 3064196 (+Vrbo x4) | 16:45:15-16:45:43 | 11-14 Jan -15%; 18-21 Jan -10%; 22 Jan-28 Feb -5%; 24-28 Jan -10%; all min 3 | 11-14 Jan -10% min 2; -2% from 15 Jan | **-£280 on 37-40 n**; 13 Jan becomes an unsellable arrival |
| P13 3064856 (**copied to 3090701** and Vrbo) | 16:46:14-16:46:43 | 3-7, 10-14, 17-21, 24-28 Jan, 31 Jan-4 Feb: -15% min 3 | -10% (1-4 Feb -8%) | **-£243 (3064856) / -£279 (3090701) on 25 n each**; twins identical on 16 open nights |
| P06 3288517 | 16:47:28-16:47:39 | 4-7 Jan -15%; 24-28 Jan -15%; min 3 | -8% / -5% | **-£179 on 9 n**; £185 floor now binds on 6, 7, 25 Jan |
| P20 3547481 | 16:48:12-16:48:23 | 24-28 Jan -15% min 3 (28 Jan min 2 -> 3); 7-11 Feb -15% min 3 | -10% (28 Jan none); -8% min 4 | **-£145 on 10 n**; 24 Jan £183, £3 over the £180 floor |
| P04 3562176 | 16:48:44-16:49:20 | 4-7 Jan -15% then **-20%** (14 s later; live); 10-12 Jan -20% min 3; **18-20 Jan -10% min 2** | -15%; -15%; -5% min 2 | **-£82 on 10 n**; 4-7 Jan £97 a night, 32% under P25 (£143), £7 over the £90 floor |
| SEG 3588993 | 16:49:40-16:50:12 | 3-7, 10-14, 24-28 Jan, 31 Jan-4 Feb: -15% min 3 (17-21 Jan skipped: booked) | -8% / -6% | **-£84 on 20 n**, net of an OBA rise after the booking (section 4) |

- **Total: -£1,650 list on logged open nights** (pricelabs C1; the P12 reopened nights are not counted, as they were Booked yesterday).
- **They caused the 16:45-16:53Z push wave** (section 0, item 4b).
- **Against the market** (market §2a): P13 on 20 of 25 nights (SB 10-14 Jan +10.4, 17-21 Jan +13.4, 24-28 Jan +6.2, 31 Jan-4 Feb **+16.0** vs STLY); SEG on every window (NW8 +3.3 to +6.6); P11 except 18-21 Jan (Camden 24-28 Jan +7.4; 22 Jan-28 Feb +6.8). P20 neutral on market data, but 7-11 Feb cuts through Cisco Live (whole of ExCeL). P04 price with the market (Barking -3.5 / -8.4 on 4-12 Jan).
- **Against the comps:** comp-west (P13 20 of 23 January cards 10-44% under the median; same-id market flat or up), comp-central (SEG kept P0 on all but one stay; P11 18-21 Jan P12 / -20%), comp-east (P12 January P0; P20 25-28 Jan P0 / -26%; P04 4-7 Jan -22%).

**The three that conflict with standing decisions: confirm or revert today**

| Setting live (saved 31 Dec) | Standing decision | Today's evidence | Call |
|---|---|---|---|
| **P04 3562176 18-20 Jan -10% min 2** (re-saved 16:49:20Z) | `listing_facts.P04.min_stay_rule`: never fewer than 3 | Smoobu 18 / 19 / 20 Jan **min 2 at £150 / £150 / £153** (31 Dec £158 / £158 / £162; channel §2); `get_listing_date_overrides` updated 31 Dec 16:49:20Z (pricelabs C1); 20 Jan still unsellable as an arrival; comp-east: 18-21 Jan all-in +11.6% vs £177.67 (n 5), market P42; Booking.com display NOT CHECKED (WAF) | **Confirm or revert the min 2 (revert = min 3, which still sells the 3-night gap whole). Hold the -10% price** (comp-east supports it). This is the second time the same row was saved at min 2 (29 and 31 Dec) |
| **P13 3064856 rows copied to 3090701 ("copy to children")** | `listing_facts.P13.twin_listings`: keep slightly different prices | **10 copy-from-parent rows (5 on 3090701, 5 on Vrbo); DSO rows match on every date 1 Jan-28 Feb; 16 open nights identical (16-30 Jan, 2 Mar)**; Airbnb cards identical 25-28 Jan £471.30 each (fourth day, channel §5) and on 16-19, 21-24, 25-28, 26-29, 27-30 Jan (comp-west); 85 identical open Smoobu nights | **Revert the copies on 3090701 (untick copy to children) and give 3090701 its own rows one point apart** (t-p13-parent-2712). The only twin split left is the engine: 15 Jan OBA -30% on 3064856 vs -20% on 3090701 (comp-west reason reads) |
| **P06 3288517 4-7 / 24-28 Jan -15%** under the min 185 (29 Dec) | `intentional_blocks` P06; reopening undecided (a-p06-reopen-0912, day 24) | **Min £185 now binds on 6, 7 and 25 Jan** (3 of 19 open nights, 15.8%; 25 Jan chain 218 x 0.85 = £185.3, "Your Min Price is being applied"; comp-central); **11 nights list under £200** (4 Jan £190, 5 Jan £189, 6-7 Jan £185, 10 Jan £189, 11 Jan £193, 12 Jan £198, 25 Jan £185, 26-27 Jan £186, 28 Jan £193): **a £200 floor lifts them by +£121** (yesterday 5 nights, £18) | **Confirm or revert** (revert = min 200 and the pre-save -8% / -5%; back to the prior DSOs +£175, comp-central). No P06 price is proposed (numbers only) |

- **All 26 rows also run against "keep Booking.com discounts, cut PriceLabs discounts".** Today's call per range is in the property sections and rows 6-17 (P12, P11, P13, P20, P04, SEG; P06 numbers only).
- **Whether you approved any of these saves:** NOT CHECKED (nothing recorded). A rule for who may save PriceLabs discounts and when is in Growth plays.

**Yesterday's Top 5: applied or not** (pricelabs H1; occupancy; channel; comp sections)

| Yesterday's item | Status 1 Jan | Evidence | Day count |
|---|---|---|---|
| 1a. 1455: block 2-4, 14-20, 21-26 Jan | **Not done; totals identical to the penny for an eleventh day; 2-4 Jan checks in tomorrow** | channel §2; comp-east headline 2 | day 63 |
| 1b. Why 1657 is gone; relist; then unlist or map 1455 | **Not done; 1657 still HTTP 410 (fifth day)** | channel 07:03:11Z; comp-east 06:58:00Z / 06:58:02Z | day 5 |
| 2. P12 decision | **Undecided; no block from 6 Jan; five new -15% rows instead** (the rows imply continuing) | occupancy; pricelabs C2 | day 29 |
| 3a. a-reyhan-3012: P06 min 185; P04 18-20 Jan min 2 | **Neither reverted; P04 min 2 re-saved; P06 floor now binds** | pricelabs C1 | - |
| 3b. P06 reopening and floor | **Not decided; unsold; two new -15% rows** | occupancy; comp-central call 3 | day 24 |
| 4. Undo the cuts the comps reject | **None undone; deepened on SEG, P04, P20, P13, P11, P12 and P06.** P05 and EW13 untouched (no row) | pricelabs H1 | - |
| 5a. OBA question to PriceLabs; OBA Market Driven on P05 / P20 / P04 | **No answer recorded; all three still "Aggressive"**; SEG now Market Driven (change date NOT CHECKED) | `get_customizations` (pricelabs H2) | - |
| 5b. P05 Apr / P20 17-22 Jan Airbnb breakdowns; Smoobu Airbnb rules | **NOT CHECKED**; a new stay (SEG) landed at 0.648 | channel §1, §12 | day 64 |
| 5c. Both P13 Monthly 25% -> 20% | **Not done** (-£189.10 / -£200.50 per 3-31 Jan stay) | channel §5 | day 12 on 3090701 |
| 5d. Untick copy-to-children on 3090701 | **Not done; 5 more copied rows** | pricelabs C1; comp-west | - |
| P11 3-14 Jan -10% -> -5% | **Not applied:** 3-10 Jan now blocked; 11-14 Jan deepened to -15% min 3 | pricelabs H3 | - |

## 2. P04 Barking: 1455 still sells tomorrow's check-in; 1657 still gone (day 5) (CRITICAL)

**Source:** channel §2; comp-east headline 1-2; occupancy (P04); pricelabs H1, M8.

**What the sections found (channel and comp-east agree on every fact):**
- **Airbnb 1657859794156786222 (synced to Smoobu 3562176) still returns HTTP 410**: channel 07:03:11Z; comp-east 06:58:00Z and 06:58:02Z. Fifth day gone. **In 0 of 23 channel P04 searches, 0 of 25 targeted and 0 of 144 wide comp-east searches.** Who removed it and why: NOT CHECKED. PriceLabs prices for 3562176 reach Booking.com only (no `channel_listing_details`, pricelabs H1).
- **1455876748739910219 (unsynced) returns HTTP 200** (07:03:13Z; 4.69 from 26 reviews; sleeps 6; not Superhost). P04's only live Airbnb listing.
- In Smoobu the P04 stays 27 Dec-4 Jan, 15-18 Jan and 21-26 Jan are intact; no P04 block was added (occupancy). **The in-house Airbnb stay's booked nights are 1, 2 and 3 Jan (checkout 4 Jan)** (comp-east, from reservations.csv).

**1455 on sale over all three booked windows (t-p04-doublebook, day 63): totals identical to 31 Dec and 30 Dec**

| Stay | channel (2 and 4 search guests, incl. cleaning; 07:00:13-07:01:03Z) | comp-east (0.15 km box, 4 adults; 06:57:20-06:57:54Z) | Booked nights it overlaps |
|---|---|---|---|
| **2-4 Jan (check-in TOMORROW)** / 2-5 / 3-5 Jan | **£451.77** / £599.41 / £419.64 | **£452** / £600 / £420 | **2-3 Jan: the in-house stay's last two nights; a sale made today arrives tomorrow into an occupied flat** |
| 15-18 / 14-17 / 15-17 / 16-18 Jan | £543.57 / £542.80 / £402.81 / £404.34 | £544 / £543 / £403 / £405; 16-19 / 17-20 £544 / £540 | 15, 16, 17 Jan (Airbnb stay) |
| **21-26 Jan (the Booking.com stay)** | **£828.90** | **£829** | 21-25 Jan (Booking.com, room £443.81) |
| 21-24 / 22-25 / 23-26 / 24-27 Jan; 21-23 / 22-24 / 24-26 Jan | £548.92 / £547.39 / £543.56 / £541.27 | £544 (23-26); £405 / £408 / £399 | inside or touching 21-25 Jan |
| 18-21 Jan (gap) / 19-22 / 20-22 / 25-28 Jan | £541.28 | £542; £544 / £403 / £543 | 18-20 Jan open (Smoobu £453 at min 2) |
| 4-7 / 26-29 Jan (open; control) | £561.16 / £542.80 | £562 / £543 | none |

- **Checkout was not run, so the double sale is NOT VERIFIED** (search cards plus a room page that loads). 1455 still sells 2-night stays (2-4, 3-5, 15-17, 16-18 Jan) against the P04 minimum of 3.
- **Call (row 1, unchanged, now time-critical):** block 1455 on **2-4 Jan first, now**, then **14-20 Jan and 21-26 Jan** (nights 2, 3, 14-19, 21-25 Jan); then find why 1657 is gone, check its stays are intact on Airbnb, relist it if that was a mistake and confirm the Smoobu link to 3562176; then unlist 1455 or map it (row 2).
- **P04 `rate_leak` -31.8% is not real** (no booking; roll plus `booked_price` moves; -26.5% incl. VAT; channel §7).

## 3. P12 Mile End: PriceLabs has re-read the calendar (t-p12-plcal-3112 done); the reopened January nights are now at P0; still no handback decision (day 29)

**Source:** pricelabs C2; occupancy; channel §4; comp-east headline 4 and P12 calls; market §2d.

- **t-p12-plcal-3112 is fixed (done today).** The save-triggered refresh at **31 Dec 16:44:59Z** (push 16:45:00Z) reopened all 31 nights 20 Jan-19 Feb (`booking_status` blank, `available` True, min 3). **next_30 53% -> 20%, next_60 63% -> 10%** (the real Smoobu figures; the Vrbo copy agrees). **PriceLabs = Smoobu £5,928 on the 31 nights** (£147-£231, average £191.23), was £7,017 in Smoobu yesterday (-£1,089, -15.5%). `prices.csv` no longer counts the cancelled nights as booked (P12 14 -> 4 booked nights, the 2-5 Jan Booking.com stay; channel §7).
- **Nothing holds P12 after the 6 Jan checkout.** 6-30 Jan: 25 open nights, £4,155 (continuing, occupancy). 60-day window: **54 open nights, £10,228** (comp-east; was £11,956: -£1,728 from the re-read, OBA and Recency, and the new -15% rows).
- **What now cuts the reopened nights** (pricelabs C2 reason reads 22-25 Jan; comp-east 15 Jan): P12's OBA profile is **"Custom"** (-10% at 10-20% occupancy for 16-30 days out; -5% at 31-60 days) plus **Booking Recency -9%**, plus the DSO (-5% older rows, or Reyhan's new -15%). 24-25 Jan: £220 -> £153 (0.70x).
- **Where they sit (comp-east, Airbnb card vs the 5-comp median):** **20-23 Jan £174.67 vs £225 (-22%, P0); 26-29 Jan £169 vs £225 (-25%, P0)**; 6-9 Jan £181.33 vs £242.50 (-25%, P0); 10-13 Jan £173 vs £217.50 (-20%, P17). February is inside the line (1-4 Feb -6.5% P40; half term 15-19 Feb -7.5% P50). Yesterday's worry (nights over-priced while PriceLabs thought them booked) is gone; **January is now under-priced.** pricelabs: 7 reopened nights under the Mile End 2-BR P25 (£163).
- **Airbnb Monthly still 25% (t-p12-monthly25-3112):** 20 Jan-20 Feb card £5,928 Smoobu, Monthly -£1,482.00 (25.0%), **host side £4,446.00 (0.750) vs £4,742.40 at 20%: -£296.40**; 28 n -£262.60 (channel §4). Short cards 0.765.
- Market (numbers only): Mile End 2-BR over the reopened nights 17.8% (+0.5 vs STLY), P25 £148, P50 £178 (market §2d); 4-31 Jan -7.0 vs STLY.

| View | Next 30 (1-30 Jan) | Next 60 | Pace 30 / 90 vs STLY |
|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory (unchanged)** | no inventory | n/a |
| **Continuing** | **5/30 = 16.7%, £1,029.48** (was 6/30 = 20.0%; roll) | **5/60 = 8.3%** | **-16 n / -£1,785.90 / -63.4%; 90 d -78.5%** (was -50.6% / -73.1%; roll only) |

**The call (row 4; a-p12-handback-0412, day 29): decide today.**
- **Why today:** the 31 Dec rows put every January weekday at P0 on Airbnb. That makes a new booking, which would commit the flat again, more likely, not less (comp-east). If the intention is to hand back, the saves push the wrong way.
- **(A) Hand back:** record the date in `policy.json handbacks.P12`; **block every night from 6 Jan in Smoobu (2699998, "Blocked channel", all channels, including the P12 Vrbo copy) before a new booking commits it**; honour 2-6 Jan.
- **(B) Continue:** update `policy.json handbacks.P12`, then row 16 (comp-east's set, **about +£518 list on 24 nights**, estimate): 6-7 Jan -15% -> 0% (+£59); 8-9 Jan -10% -> 0% (+£40); 10-14 Jan -15% -> -5% (+£95); hold 15-16 Jan -5%; **17-21 Jan -15% -> 0% (+£134)**; hold 22-23 Jan; **24-28 Jan -15% -> 0% (+£137)**; hold 29-30 Jan; **31 Jan-4 Feb -15% -> -10% (+£53)**; hold 5-28 Feb -5%. **Plus Airbnb Monthly 25% -> 20% (+£296.40 per 31-night stay).** `recommend` reads **fix-listing 0%** (20% / 10% vs 29% / 22% at P27): the issue is conversion (4.27 from 15 reviews), not price, and a P0 price does not fix it.
- **Reconciliation (conflict 6):** comp-east +£518 vs pricelabs "about +£349 without the new -15% rows". **Call: comp-east's +£518.** The pricelabs figure covers only the 12 reopened nights that carry a new -15% row and assumes they fall back to no DSO; comp-east sizes every P12 row from 6 Jan to 4 Feb against the same-date comp median, including the nights that were open before the cancellation (6-14 Jan). Both are estimates; neither models OBA or Recency.
- **Either way:** read the cancellation fee / payout on the 20 Jan-20 Feb Booking.com stay in the extranet (a-bcom-cancel).
- **18 Oct raised group (occupancy):** unchanged since 31 Dec; P12 continuing **+21 / +£3,681.84**, handback-aware +11 / +£1,639.74.

## 4. Scott Ellis Gardens (3588993, unmapped): first January sale, at 0.648 of PriceLabs; the £15 is a linen pass-through; the engine now lifts SEG

**Source:** occupancy; channel §1, §11; comp-central Summary, calls 5; pricelabs H2, H3; market §2a-§2c.

**The sale (Smoobu GET; no guest data)**
- **Airbnb, 17-23 Jan (6 nights), room £903.96 (ADR £150.66), lead 17 days**, created 31 Dec 17:37 (Smoobu). PriceLabs ADR 150.66 matches exactly. Not yet paid ("price-paid" No).
- **Paid vs price (channel §1):** PriceLabs `booked_price` 214 / 217 / 220 / 224 / 256 / 264 = **£1,395; paid 0.6480 = 0.9 x 0.8 x 0.9 exactly.** Against policy (6 nights, no stay discount) **-£491.04**; against policy with the 20% Special offer we keep (£1,116.00) **-£212.04**. The second 0.9 is new (yesterday's 7-night 17-24 Jan card was 0.720); it fits a Smoobu 5+ night -10% rule (the Shepherd's Bush "listing B" pattern in policy). **Inference: SEG's Smoobu rule screen and this stay's Airbnb breakdown are NOT CHECKED.**
- **Net:** host fee £165.69 = 15.5% of £1,068.96 (room + cleaning + linen); room net about £763.85 = **£54.76 per £100 of PriceLabs price**, the lowest paid figure in the book (channel §10).
- **Comps, same dates (comp-central):** £178.16 / n host side incl. cleaning = **wider P18 / -35%** (£275, n 11), kept -38% (£289, n 2).
- **a-airbnb-rules ledger, day 64: £8,277.52 confirmed / £10,876.38 including estimates; 16 of 17 post-21 Oct Airbnb bookings below policy** (+£491.04 today; of it £279.00 is the visible Special offer we keep and £212.04 the hidden layers).

**Is the stay live? Yes on today's evidence (conflict 9).** comp-central flags that the price lines read "Cancellation Host Fee / Payout" on a "modification of booking" record. channel shows **the same labels on every Airbnb record in Smoobu (121 confirmed bookings carry them)**, and the nights are closed in Smoobu rates and in PriceLabs (Booked, ADR 150.66); occupancy reads the same. **Call: treat it as live**; the Airbnb breakdown read in row 8 confirms it at no extra cost.

**t-seg-fee-1312 is answered (done today; replaced by t-seg-linen-0101).** The extra £15 on the SEG Airbnb card (£165 vs £150 cleaning) is a **"PASS_THROUGH_LINEN_FEE - GBP 15"** line in this booking's Smoobu price details (channel §1, §11; comp-central; occupancy). The finding task is complete. **New id t-seg-linen-0101 (checked, 0 matches): confirm the £15 linen fee is intended, or remove it at Airbnb > SEG 1823298025501355473 > Pricing > Fees.** Airbnb also charges its 15.5% host fee on it.

**What the engine did (pricelabs H2-H3; comp-central)**
- **SEG OBA is now "Market Driven"** (the only listing on that profile; whether it changed since 30-31 Dec is NOT CHECKED, OBA changes are not a logged action). The booking took SEG next_30 10% -> 27%; **OBA moved from -20% (4-8 Jan yesterday) to +3%** (16 Jan reason: seasonality -27% £327, demand +3% £337, OBA +3% £348, DSO -8% £320).
- **PriceLabs raised the neighbours:** 16 Jan £250 -> £320; 23 Jan £266 -> £340; 29-30 Jan +£75 / +£72; 24-28 Jan +£39 to +£45 a night **even under the new -15% row**. Reyhan's rows took 3-7 / 10-14 Jan -£12 to -£19 and 31 Jan-4 Feb -£23 to -£26 a night. **SEG net on open nights: +£259** (+£343 unlogged, -£84 logged).
- **4 Jan (market reason read):** 344 -> OBA -20% 275 -> DSO -15% **234**, £67 under the 3-BR P50 (301) on a night NW8 is **+12.7** vs STLY. The OBA relief has not reached the first week.

**Where SEG sits**
- **Next 30 (1-30 Jan): 7/30 = 23.3%, £1,305.39** vs NW8 27% (was 2/30 = 6.7%). Next 60 7/60 = 11.7%. Still open: 2-16 Jan (15 n, £3,610, min 3) and 23-30 Jan (8 n, £2,389).
- **First review: 5.0 (1)** (comp-central; `quality_premium` applied as 0 on one review). `recommend(0.27, 0.27, P0-P43)` **changed from fix-listing to raise +5% on every January stay**; February (next 60) fix-listing.
- Own cards kept P0 on every open stay except 23-26 Jan (P20 / -18%); NL 3-bed under P25 on 8 of 12 nights 3-14 Jan. Airbnb cards still exactly 0.720 of Smoobu on every short and 7-night stay; **28-night 24 Jan-21 Feb host side £6,060.00 = 0.800, exactly policy** (channel §1).
- 15-16 Jan are new unsellable arrivals (min 3, 2 and 1 nights before the 17 Jan arrival; £248 / £320) (occupancy).

**SEG, one call (reconciliation; row 7):** comp-central (-15% -> prior -8% / -6%, +£401; or 0% on every SEG DSO in January-February, about +£1,461) vs market (0% on January and 31 Jan-13 Feb, +£1,191; keep -6% from 14 Feb).
- **January and 31 Jan-13 Feb: 0% (market, +£1,191 list):** the four 31 Dec -15% windows -> 0% (+£818); other January -8% -> 0% (+£215); 5-13 Feb -6% -> 0% (+£158). Why 0%, not comp-central's -8% / -6%: `recommend` now reads **raise +5%** (next 30 at market); SEG is kept P0 on all but one stay; NW8 runs +3.3 to +6.6 on the windows and **+15.4 on 7 Feb** (Chinese New Year); and 0% is the level this report asked for on 29-31 Dec. comp-central's -8% / -6% is the minimum revert; its own 0% alternative is larger (+£1,461).
- **14-28 Feb: keep -6%** (market): NW8 14-18 Feb -7.1 to -10.9 and comp-central's February reading is fix-listing (0% move). **Changed from yesterday's 0%.**
- **March -2%: recognised** (outside the 60-day files; no evidence either way).
- **Base: hold 450; do not accept the recommended 433** (unchanged; about -3.8% on every night).
- **Keep the 20% Special offer; add no offer or cut.** The hidden layers (0.9 and the new 0.9) are row 8.
- Booking.com: NOT CHECKED (WAF). Expected Standard = ceil(Smoobu x 1.15): **3-6 Jan £280 / £270 / £258** (was £302 / £291 / £280; t-bcom-markup-2511). SEG Booking.com 3-24 Jan cancellation fee / payout: NOT CHECKED.

## 5. P11 Camden: a Smoobu block on 3-10 Jan (author NOT CHECKED); PriceLabs' Vrbo copy still shows it open; 11-14 Jan is the last Masters stock

**Source:** occupancy; channel §3; pricelabs H3, M6; comp-central call 4; market §3-§4.

**The block (new id t-p11-block-0101; checked, 0 matches)**
- Smoobu "Blocked channel", `is-blocked-booking` true, arrival 3 Jan / departure 11 Jan (nights 3-10 Jan), £0, no label, no notice; **created 31 Dec 17:39 (Smoobu)**, two minutes after the SEG booking. **Who made it and why (owner stay, handback, repair): NOT CHECKED.** It is not in policy's intentional blocks. It took **8 nights listed at £1,161 (min 2-3) off sale**.
- **Closed in Smoobu rates and in PriceLabs 3064196** ("Blocked", refresh 31 Dec 16:46:10Z; next_7 43% -> 100%, next_30 20% -> 47%).
- **PriceLabs' P11 Vrbo copy (`_units_0001_7fd3a4c7-…`) still shows 3-10 Jan open at £140 / £135 / £145 / £140 / £150 / £150 / £155 / £140 = £1,155** (occupancy 0, "Normal Demand"), refreshed 31 Dec 16:46:29Z, pushed 16:47:27Z; its next_30 is 20% vs 47% on 3064196 (channel §3, pricelabs M6). PriceLabs reads the Vrbo calendar from Vrbo, so either Vrbo has not received the Smoobu block or Vrbo is not fed by Smoobu. **Whether Vrbo actually sells 3-10 Jan: NOT CHECKED (proxy 403).**
- Airbnb: P11's Airbnb listing id is not confirmed (candidate 1571116366722196727 HTTP 410 at 07:03:20Z; no P11 card in 5 Camden searches). Booking.com NOT CHECKED (WAF).
- **Reporting:** occupancy excludes the 8 blocked nights (P11 next 30 **5/22 = 22.7%**; 16.7% of 30 if counted as unsold). PriceLabs' 47% counts the block as occupied. comp-central's booked-only estimate is about 23% vs 31%.
- **Gate:** if the block means Camden is going back to its owner (t-p11-block2029-2311), the P11 price rows below stop. **Confirm who set the block and whether Camden stays with us before applying row 14.**

**What is left, and Masters (10-17 Jan)**
- Open to 28 Feb: **11-14 Jan (4 n, £558), 18-31 Jan (14 n, £2,209), 7-28 Feb (22 n, £4,261): 40 nights, £7,028** (comp-central). 15-17 Jan and 1-6 Feb are booked.
- **11-14 Jan is the only Masters stock left**, now **-15% and min 3** (was -10%, min 2). Prices held at £133 / £141 / £141 / £143 only because the block lifted OBA from -20% to -15% (11 Jan reason: seasonality -28% £205, demand -10% £185, OBA -15% £157, DSO -15% £133). **13 Jan is a new unsellable arrival** (min 3, 2 nights to the 15 Jan check-in); 14 Jan too. Two-night stays 11-13, 12-14, 13-15 are closed.
- **market:** Camden 12 Jan 35.3% (+4.1) vs fortnight 34.0: **missed compression £14.4** (141 vs F £155.4); all four nights under the 2-BR P25 (£149-£156). **comp-central:** 11-14 Jan list £209 = kept P43 / -3% (the gap narrowed because the comps cut Masters 10% overnight, not us); NL under P25; `recommend` fix-listing in January (booked-only basis), **raise +5% in February**. On PriceLabs' own 47%, `recommend` reads raise +10%: no reading supports the new cuts.

**Reconciliation (row 14; conflict 3):** comp-central (+£449: 11-14 Jan -> -10%, the rest -> 0%; min 3 -> 2 on 11-14 Jan) vs market (+£419: 12-13 Jan 0%, 11 / 14 Jan -10%, 24-28 Jan 0%, 22-23 Jan and 29 Jan-28 Feb 0%; recognise 18-21 Jan -10%).
- **11-14 Jan: -15% -> -5% (+£66) and min 3 -> 2.** comp-central offers -5% as its alternative (its 30-31 Dec call). At -10% 12 Jan would be about £149, still £6 under F (£155.4); at -5% it is about £158, which clears the missed compression without the 0% that comp-central's comps (kept P43, no Masters premium) do not support. Min 2 lets the 4-night gap sell as 2 + 2 (t-gapfill-2012).
- **18-21 Jan: -10% -> -2% (the pre-31 Dec level; about +£52, estimate).** Neither section's figure: comp-central's 0% (P12 / -20%, NL now under P25) would be a raise over the pre-save level; market's "recognise -10%" (Camden -0.6 vs STLY) keeps a cut `recommend` does not support. -2% is where the night stood before 31 Dec.
- **22-23 Jan, 24-28 Jan and 29 Jan-28 Feb: 0%** (both sections: +£80 on 24-28 Jan, +£47 on 22-23 / 29-31 Jan, +£225 in February). Camden 24-28 Jan +7.4, 22 Jan-28 Feb +6.8 vs STLY; 7 Feb Chinese New Year +11.0 (P11 £0.4 under F).
- **Total about +£470 list** (estimate); EV in row 14.
- **Unsellable arrivals also asked (row 21):** 30 Jan (min 3, £188) -> min 2; 31 Jan (min 3, £171) -> min 1 (eleventh day asked).
- **Vrbo:** check P11 on Vrbo for 3-10 Jan; block there if open, and check the Smoobu > Vrbo connection (row 5).

## 6. PriceLabs refresh (t-pl-push-1811, day 45): the 16:45Z wave was saves; the 08:15Z wave is unexplained; none over 24 h

**Source:** pricelabs waves, M1, M2, morning wave; occupancy; market §2a; comp-east; comp-central.

| Item | Today | Reading |
|---|---|---|
| 31 Dec 16:44:59-16:53:16Z wave | each listing refreshed 13-17 s after its last save, pushed 1 s later | **Save-triggered** (pricelabs, market, comp-east, comp-central, comp-west agree). Yesterday's question "does a save trigger a push?" is answered: yes, within about 15 s |
| 31 Dec 08:15-08:18Z wave (EW13, EW19, P05) | refresh + push, **no log entry** | **Not saves; trigger (scheduled job or reservation sync) NOT CHECKED** (row 22 question to PriceLabs) |
| P05 16:46:59Z | refresh with **no save and no push** | trigger NOT CHECKED; Smoobu = PriceLabs on all 40 open nights anyway |
| 1 Jan early job | P02 00:12:59 to P14 06:39:07Z (blocked / handback listings and P14) | ran only on listings not pushed since the previous morning; a roughly 24-hour interval per listing (inference) |
| **P14** | pushed **1 Jan 06:39:07Z** | **not stale**; Smoobu £536 = PriceLabs on 60 of 60 open nights |
| Over 24 h | **none at 06:53Z or at the 07:01Z read; EW13 / EW19 / P05 cross 24 h at 08:15:41 / 08:15:44 / 08:18:06Z today** | re-read after 08:20Z (NOT CHECKED); **P02 Vrbo last push 24 Feb 2026 (about 311 days)**, intentional block (t-p02-vrbo) |

- **Sync is clean everywhere checkable:** 0 open nights over £2 on P12 (56, incl. all 31 reopened), P11 (42), P13 3064856 (59), P05 (40), P14 (60), P06 (19), P20 (33), P04 (50) (pricelabs M1); channel: Smoobu = PriceLabs on every open night of all 18 Smoobu apartments. Unverifiable: 3090701, SEG, EW13, EW19 (no Smoobu column), P03 (Channex).
- **Vrbo copies push separately and receive copied DSOs** (P12 16:46:03, P11 16:47:27, P13 16:53:16Z); **the P11 Vrbo copy does not carry the Smoobu block** (section 5).
- **What to ask PriceLabs support (row 22):** what triggered the 31 Dec 08:15-08:18Z refresh + push on EW13, EW19 and P05 with no save; why P05 refreshed at 16:46:59Z without pushing; each listing's scheduled refresh time; whether Sync Now / Refresh All are logged. Yesterday's "what triggered the 30 Dec 08:32Z wave" stays open with it.

## 7. Engine layers (t-pl-1819dec-0412): the OBA profiles are now known; SEG turned positive after a sale; P11 eased after a block; P13's twins split on OBA

**Source:** pricelabs H2, H4; market §2b; comp-west (P13 15 Jan, P20 24 Jan reasons); comp-east (P04 4 Jan, P12 15 Jan); comp-central (SEG 23-24 Jan, P11 11 Jan, P06 25 Jan, EW19 22 Feb).

**OBA profiles (`get_customizations`, pricelabs H2):**
- **"Aggressive"** (0-15 days: -30% at 10% occupancy to 0% at 100%; 16-30 days: -20% to +10%; 31-60 days: -15% to +20%): **P11, P04, P13 3064856 (plus Booking Recency "default" 5-15%), P20, P06, EW13, P05**.
- **"Market Driven" ("recommended"): SEG only.** When it changed: NOT CHECKED.
- **"Custom"** (milder): P12 (plus Booking Recency, -9% on the reopened nights).

| Listing / night | Chain (`reason`) | Market on the night | Reading |
|---|---|---|---|
| **SEG 4 Jan / 16 Jan / 23-24 Jan** | 4 Jan 344 -> **OBA -20%** 275 -> DSO -15% **234**; 16 Jan OBA **+3%** -> £320; 23-24 Jan OBA +3% | NW8 4 Jan **+12.7** | **The sale lifted OBA -20% -> +3% on the later nights; the first week is still at -20%** |
| **P11 11 / 12 Jan** | 11 Jan OBA **-15%** (was -20%) -> DSO -15% -> £133; 12 Jan 195 -> OBA -15% 165 -> DSO -15% **141** | Camden 12 Jan **+4.1** (Masters) | **The block's OBA relief went straight into Reyhan's deeper DSO**; £13 under P25 |
| **P13 3064856 5 Jan** | 213 -> **OBA -30%** 149 -> Recency -6% 140 -> DSO -15% **119** (min 110) | SB 5 Jan -0.7; **10 Jan-4 Feb +6.2 to +16.0** | £9 over the listing minimum |
| **P13 15 Jan, twins** | both 224 after seasonality / demand; **OBA -30% (3064856) vs -20% (3090701)**, Recency -6%, DSO -10% -> **132 vs 151** | SB 15 Jan 26% (STLY 16%) | **The only twin split is the engine** (3064856 fell 152 -> 132 overnight) |
| P04 4 Jan | 158 -> last-minute -4% -> **OBA -20%** 122 -> DSO -20% **97** | Barking -3.5 | at or below P25; £7 over the £90 floor |
| P12 15 / 22-25 Jan | OBA -5% / -10%, **Recency -9%**, DSO -5% or -15% (24-25 Jan £220 -> £153) | Mile End -7.0 (January) | numbers for a-p12-handback-0412 |
| P20 24 Jan / 9 Feb | 24 Jan 239 -> **OBA -10%** 215 -> DSO -15% **183** (£3 over £180 floor); **9 Feb OBA 0%**, DSO -15% -> 208 | CW 24 Jan -0.1; 9 Feb +2.2 | OBA is no longer a factor on P20 February; the cut there is all DSO |
| P06 25 Jan | 357 base -> £242 -> **OBA -10%** 218 -> DSO -15% 185.3 -> **min £185 applied** | Marylebone 24-28 Jan +4.1 | numbers only |
| EW19 22 Feb | 218 -> **OBA +5%** 229 -> DSO -5% 218 | N1 Feb -15.1 | EW19's OBA is a premium |

- **Unlogged engine moves 31 Dec -> 1 Jan** (pricelabs H4): **SEG +£343**; P12 -£290; P03 -£131 (intentional block); P13 -£106 / -£99 (3064856 15 Jan £152 -> £132); EW19 -£67; P05 -£52; P04 +£13; P20 +£12; EW13 -£9; P06, P11, P14 £0. 1 Mar fell on most listings (far-edge step; inference).
- **Reading (unchanged):** the OBA reads our own occupancy, not our lead over the market. It cuts P13 by 30% in the strongest forward market in the book and P04 / P20 / EW13 where we lead the market. **Ask PriceLabs why** (row 9); set **OBA Market Driven (or off) on P05, P20 and P04 first** (booked 47% / 50% / 37% vs market 31% / 24% / 14%), then EW13, P13 3064856 (or match it to 3090701), P06 (part of row 5). SEG shows what the Market Driven profile does after a sale.

## 8. P05 St John's Wood: no save, no sale; still kept P0 on every January stay; market support for the first week weaker

**Source:** occupancy; pricelabs H1, H4; comp-central Summary and call 2; market §2b, §3-§4.
- **Forward:** next 30 **14/30 = 46.7%** vs 31% (+16). Next 60 21/60 = 35.0%. `quality_premium` **+0.096** (4.74 (43) vs 4.50 (17)). `recommend` **raise +19.6% on every stay from 7 Jan, +5% on 4-7 Jan**, capped at the +9.6% quality line. Base 580 = recommended 580. 40 open nights to 2 Mar, £14,368 (-£51, engine only). No booking, no save since 29 Dec.
- **Reyhan's 29 Dec rows still live:** 4-7 Jan -20%; 10-11 Jan -10%; 21-28 Jan -20%; 2-3 Feb -12%; 11-25 Feb -8%.
- **comp-central:** 4-7 Jan £285 = **kept P0 / -22%** (n 2), wider P17 / -28%; 10-12 Jan P0 / -14%; 21-29 Jan P0 / -13% to -19%; 2-5 Feb P0 / -13%; **Valentine 12-16 Feb P0 / -33% (n 2), wider P17 / -10%**; half term 15-18 / 15-19 Feb P20 / -22%. NL 4-bed under P25 on 4-7, 11 and 26 Jan and 2-3 Feb.
- **market:** SJW 4 / 6 / 7 Jan **+1.9 / +0.5 / +1.3** (31 Dec +3.2 / +1.7 / +1.3); P05 **£35-£41 under the 4-BR P25** on those nights; 25-28 Jan -1.9 / +2.2 / +4.4 / -4.0; 22-24 Jan weak; **SJW 11-12 Feb +17.0 / +18.0, 13 / 14 Feb +15.8 / +7.9**; 15 Feb +0.8 (was +2.0). **Missed compression 14 Feb £13.4** (372 vs F £385.4; England v France and Valentine).

**Reconciliation (one call per range; rows 10, 13; conflict 2):** comp-central (carried: revert the 29 Dec cuts +£402; supported January +£1,098; Valentine / February +£537) vs market (4 / 6 / 7 Jan -20% -> -8%, not 0%; 26-27 Jan -8%; hold 25 / 28 Jan; 11-12 Feb 0%; 13-14 Feb +10%; hold 15 Feb; £445 total; April hold).

| Range | DSO today -> proposed | £ list | Which figure and why |
|---|---|---|---|
| **4-7 Jan** | -20% -> **0%** | **+£287** | **comp-central (stated override of market's -8%).** The market figures are weaker but still above STLY (+0.5 to +1.9); P05 sits £35-£41 under the 4-BR P25 and kept P0 / -22%; at 0% the card stays just under the kept median and inside the +9.6% line; next 7 57% vs 49%. market's -8% would be +£129 |
| 8-9 Jan | -10% -> **0%** | +£73 | comp-central (P0 / -14% to -18%); no contrary call |
| 10-11 Jan | -10% -> **0%** | +£70 | comp-central 10-12 Jan P0 / -14% |
| **21-28 Jan** | -20% -> **-8%** | **+£409** (21-23 +£160, 24-28 +£249) | **market's compromise, as on 31 Dec:** SJW 22-24 Jan weak and 25 / 28 Jan at or below STLY; comp-central's 0% (kept P0 / -13% to -19%) not taken. Still a +15% list move under the kept median |
| 2-3 Feb | -12% -> **0%** | +£92 | comp-central (P0 / -13%, wider P17); no contrary call |
| 11-12 Feb | -8% -> **0%** | +£66 | both (SJW +17.0 / +18.0) |
| **13-14 Feb** | -8% -> **+10%** | **+£150** | both (SJW +15.8 / +7.9; England v France 14 Feb, verified; missed compression 14 Feb £13.4; kept P0 / -33%) |
| **15 Feb** | -8% -> **-1%** | **+£28** (estimate) | **changed from yesterday's +3%:** SJW 15 Feb fell to +0.8 (market holds); comp-central half term P20 / -22% still rejects -8%. It joins the 16-25 Feb level |
| 16-25 Feb | -8% -> **-1%** | +£285 | comp-central (half term P20 / -22%; NL P25-P50; `recommend` raise). market's hold at -8% is not taken: -8% is a move against `recommend` |
| **Total** | | **about +£1,460 list** | every proposed card stays inside the +9.6% quality line |

- **April:** 24 / 25 Apr £897 / £833 sit over the SJW 4-BR P75 (£878 / £788) and under P90 (market §3-§4); they fell £21 / £15 in the 16:46:59Z refresh (no save). **Hold; do not discount; only the exact 24-29 Apr stay (min 5) can sell.**
- **Unsellable arrivals:** 11 Jan (min 2, £310), 27-28 Jan (min 3, £336 / £346), 5 Feb (min 2, £411) (row 21).
- kpi_pack paid-vs-price -9% (£301 vs £330 on 11 nights): roll and `booked_price` moves, not real (channel §7).

## 9. P13 Shepherd's Bush: every Sun-Thu to 4 Feb now -15% on top of OBA -30%; 3064856 at P0 / -26% on 3-6 Jan; twins identical again

**Source:** comp-west P13; pricelabs C1, H4; channel §5; occupancy; market §1-§4.
- **Forward:** next 30 **2/30 = 6.7%** (market 23%), Soft. **Pace -52.4%** (-6 n / -£554.81; was -40.1%: roll; STLY incomplete). Next 60 2/60 = 3.3%.
- **Market:** Shepherd's Bush 2-BR **January +9.0 vs STLY**; 10 Jan-4 Feb windows +6.2 to +16.0; SB 7-9 Feb +2.9 to +3.0 overnight (Chinese New Year weekend). Still the strongest forward market in the book.
- **Rows live (both twins, identical; comp-west `get_listing_date_overrides`):** 3-7, 10-14, 17-21, 24-28 Jan and 31 Jan-4 Feb **-15% min 3** (31 Dec); 8-9, 15-16, 22-23, 29-30 Jan -10% min 3; 5-28 Feb -8% min 3. **Engine on top: OBA -30% on 3064856 (-20% on 3090701 on 15 Jan) and Booking Recency -6%** (5 Jan 213 -> 119, £9 over the £110 minimum).
- **comp-west** (fix-listing on every priced stay; lead -14 points at 60 days): **3064856 3-6 Jan £141.67 = P0 / -25.8%** (n 9), 3090701 £155.33 P22 / -18.7%; 10-13 Jan 3090701 P43 / -2.3%; 15-18 Jan P25 / -44% (n 4, thin); **16-19 Jan P17 / -27.4%; 21-24 Jan both £165.33 = P0 / -29.8%**; 24-27 Jan P22 / -25.1%; 27-30 Jan P20 / -19.5%; **31 Jan-3 Feb P50 / -1.1% / -2.1% already at -15%**; February P30-P56 (-6% to +3%). Same-id medians flat or up (21 of 29 flat, 7 +1% to +4%, one -2.1%).
- Min 3 still shuts out every 2-night stay: 2-4, 3-5, **5-7 Jan Tue-Thu**, 6-8 and **8-10 Jan**, 13-15 Feb (Six Nations).

**Reconciliation (twins distinct, one call per block; rows 17, 18, 20; conflict 1):** comp-west (3-14 Jan -8% / -10% with min 3 -> 2; 15-20 Jan -4% / -5%; 21-23 Jan 0% / -1%; 24-30 Jan -8%; 31 Jan-4 Feb -10%; February hold -8%; EV £29) vs market (0% / -1% on the 31 Dec windows and the -10% Jan nights, 3-7 Jan -10% only, 5-12 Feb 0% / -1%, 14-15 Feb +5% / +4%; about +£1,626 summed over both twins incl. February).
- **3-14 Jan: comp-west.** 3064856 -> **-8%**, 3090701 -> **-10%** (from -15% / -10%), **min 3 -> 2**. market's 0% / -1% on 10-14 Jan is not taken: 3090701 10-13 Jan is already P43 / -2.3% and SB 3-7 Jan is -1.2 (3 Jan -12.3).
- **15-23 Jan: 3064856 -> 0%, 3090701 -> -1%** (market; **stated override of comp-west's -4% / -5% on 15-20 Jan, unchanged from 29-31 Dec**): SB 17-21 Jan +13.4 vs STLY; 16-19 Jan P17 / -27.4% and 21-24 Jan P0 / -29.8%, where comp-west itself asks 0% / -1%.
- **24-30 Jan: 3064856 -> -8%, 3090701 -> -9%** (comp-west's level; one point apart keeps them distinct).
- **31 Jan-4 Feb: 3064856 -> -10%, 3090701 -> -11%** (comp-west): at -15% the stay is already P50 / -1% and 11-16% over the quality lines. market's 0% / -1% is not taken.
- **5-12 Feb: hold -8% (changed from yesterday's -5%):** today's comp-west cards at -8% are already P50 / +0.5% (7-10 Feb) and P56 / +3.3% (8-11 Feb). market's 0% / -1% is not taken.
- **14-15 Feb: +5% (3064856) / +4% (3090701)** (market and comp-west: SB 14 / 15 Feb +5.2 / +4.8; England v France; half-term Monday; half-term 15 Feb missed £3.1 / £3.2). **13 and 16-28 Feb: recognise -8%.**
- **Total on 3064856 about +£458 list** (one flat; sized on 3064856; 3090701 about +£395 at its distinct levels). **Then untick "copy to children" on 3090701** (row 18).
- **Airbnb Monthly still 25% on both (day 12 on 3090701):** 3-31 Jan **3064856 -£189.10, 3090701 -£200.50** vs policy 20%; 4 Jan-1 Feb -£191.00 / -£201.40 (channel §5). One flat: about £189-£201 per 28-night stay; none on the books (row 19).
- **a-p13-base-0312: keep base 270** (twenty-second day; rec 254 / 258 unchanged; the 15 Jan reason confirms base 270, min 110).

## 10. P20 Waterford Court: 50% booked vs 24%; Reyhan cut 24-28 Jan and 7-11 Feb; hold 16 Jan

**Source:** occupancy; comp-east; comp-west; market §2b, §3-§4; pricelabs H4.
- **Forward: 15/30 = 50.0%** vs 24% (Soft); next 60 28/60 = 46.7% vs 17%. No P20 booking change.
- **Rows live:** 3-5 Jan -15% min 3; 6-7 Jan -10% min 2; 15 Jan -8%; 16 Jan +50% min 1; 17-23 Jan -10% min 3; **24-28 Jan -15% min 3 (31 Dec; 28 Jan had none)**; 29-30 Jan min 2; 1-6 Feb and 12-17 Feb -8% min 4; **7-11 Feb -15% min 3 (31 Dec; was -8% min 4)**; 18-19 Feb min 3; 20-21 Feb min 2; 22-28 Feb -2% min 4 (booked).
- **Cards:** 3-6 Jan £202.67 = P0 / -14.3% (comp-west, n 8) and P11 vs £227.67 (comp-east, n 9); **24-27 Jan £191.33 = P0 / -26.9%**, 25-28 Jan P0 / -25.9% (n 9); 7-10 Feb £245.67 = P40 / -9.5% (now purchasable); 15-19 Feb P50 / -4.2%; 16 Jan £356 for 1 night (P38 of a 1-night sample of n 13, comp-west; band n 2, market P75, comp-east). `recommend` raise +18.4% to +21.8% (+29 to +31 points vs market).
- **market:** CW 3-5 Jan **+10.4 / +6.6 / +7.7** vs STLY (stronger than 31 Dec); **3 Jan darts final missed compression £2.9 (new)**; 16 Jan £269 vs F £206.2 at the 2-BR P75 (£268) with aespa at The O2; 24-28 Jan CW +0.6; 7-11 Feb CW does not compress (-0.5) though Cisco Live takes the whole of ExCeL.

**Reconciliation (one 16 Jan call, one 3-5 Jan call; row 11; conflict 4):** comp-east (3-5 Jan -5% +£70; 6-7 Jan -5%; 16 Jan +50% -> 0% min 1 to the £180 floor -£89; 22-28 Jan 0% +£212; 7-11 Feb -5% keep min 3 +£125; 12-17 Feb 0% +£124) vs comp-west (3-5 Jan 0% min 3 -> 2; 6-7 Jan -5%; 22-28 Jan 0%; 7-11 Feb -2% keep min 3; 12-17 Feb -2%; HOLD 16 Jan; EV £248 upper bound) vs market (3-5 Jan 0% +£106; 7-11 Feb back to -8% +£87).
- **16 Jan: HOLD +50% at £269, min 1** (market and comp-west; unchanged from 31 Dec). At 0% the night falls to the £180 floor (comp-east's -£89) because 0% also removes the Orphan -20% / OBA -10% offset; £269 sits at the CW 2-BR P75 with aespa at The O2 (verified). comp-east's 0% rests on a 1-night band of n 2. Not a missed night.
- **3-5 Jan: -15% -> -5%, min 3 -> 2** (202 / 198 / 198 -> about 226 / 221 / 221, **+£70**; comp-east's size, comp-west's min 2). At -5% 3 Jan is about £226, over its fortnight F (£204.9), so the missed compression clears; the card lands inside comp-east's "x0.85 line to the median" range (6 reviews) and at about comp-west's P25-P50. comp-west's and market's 0% (+£106) would put the card at or just over comp-east's 9-comp median. Check-in is in 2 days.
- **6-7 Jan -10% -> -5% (+£23):** all three agree.
- **22-28 Jan -> 0% (+£212: 22-23 Jan +£47, 24-28 Jan +£165):** both comp sections (P0 / -26%; at 0% still P11 / -17.5%). market's "back to -10%" on 24-28 Jan (CW +0.6) is not taken: P20 is 26 points ahead of its market and `recommend` reads raise.
- **7-11 Feb: -15% -> -5%, keep min 3 (+£125; comp-east).** comp-west's -2% lands P50 / +1.5% (over its median); market's -8% (+£87) keeps a cut neither comp set needs. **The min 4 -> 3 is recognised** (it opened 7-10 Feb).
- **12-17 Feb: -8% -> -2% (about +£93, estimate; comp-west).** comp-east's 0% (+£124) is not taken: at 0% the half-term stay would sit over comp-west's median, and **min 4 is the binding issue** (12-15, 13-15, 15-18 Feb not purchasable; t-p20-minstay-2711).
- **Hold:** 29-31 Jan (P80), 18-21 Feb (19-22 Feb P55), 20-21 Feb min 2 recognised; 21 Feb min 1 (row 21).
- **Base: recommended 335 -> 342 vs 330 (your 350). Corentin's call** (a-reyhan-1312); whether 342 fits after the DSO reverts: NOT CHECKED (comp-east).
- kpi_pack paid-vs-price -15% (£162 vs £191 on 12 nights): hidden Airbnb layers and the 22-28 Feb Booking.com stack (carried; rows 8, 29); `booked_price` fell with the saves (channel §7).
- Status: 5.0 (6) vs comp median 4.79 (19) (comp-west) / 4.705 (22) (comp-east); Airbnb capacity 6 vs policy 4 (day 44).

## 11. P06 Marylebone (reopening, day 24, numbers only), P14, P01, P02 / P03 / P07 / P09

**P06 source:** pricelabs C1, M4; comp-central call 3; occupancy; market §2a.
- Smoobu "Blocked channel" record still starts 31 Jan 2027; policy lists P06 as blocked with no date. **Nothing sold.** 19 open nights (4-12 and 21-30 Jan) list at **£3,879 (was £4,058, -£179)**, all from Reyhan's 31 Dec -15% rows (4-7 Jan -8% -> -15%, 24-28 Jan -5% -> -15%).
- **Floor:** min 185 (Reyhan, 29 Dec) **now binds on 6, 7 and 25 Jan** (15.8% of open nights, under the 20% line); **11 nights under £200; a £200 floor lifts them +£121.** Back to the prior DSOs: +£175; at 0%: +£301 (comp-central).
- Own cards kept P11-P33 (4-7 Jan £207 = P33 / -50%, n 3); NL under P25 on 17 of 19 nights; Marylebone 24-28 Jan +4.1, 4-7 Jan +6.7; `recommend` reads raise +5%; next 30 11/30 = 36.7% vs 32%. Unsellable arrivals: 12 Jan (min 2, £198), 29-30 Jan (min 3, £242 / £239).
- **Decision (row 5):** **(A) Confirm the reopening:** record that P06 is blocked from 31 Jan 2027 only; **state the guest-paid floor (confirm 185 or restore 200)**; confirm or revert Reyhan's -15% pair (31 Dec), the -8% / -5% and 11-12 Jan min 2 (29 Dec); say whether OBA (-10% on 21-30 Jan) should act. **(B) Revert:** re-block the unsold 4-12 and 21-30 Jan in Smoobu and restore min 200. No P06 price is proposed.

| Ref | Item | Today | Evidence | Call |
|---|---|---|---|---|
| P14 | all nights | **NYE lapsed unsold at £536; tonight (1 Jan) the only unsold night in the account (£536, min 4)**; 60 of 60 open at £536; pushed 06:39:07Z (not stale); 0% booked vs market 20-39%; Primrose Hill comps cut January 16-27% overnight, so 11-15 Jan is kept P100 / +227% and Masters 14-17 Jan P100 / +151% | occupancy; pricelabs M4; comp-central call 8 | **numbers only; confirm or revert the £536 minimum (a-reyhan-2312, row 14)** |
| P01 | handed back | pushed 1 Jan 06:16:47Z with no save | policy | off the agenda |
| P02 / P03 / P07 | blocked | no save; P02 1-BR below P25 on 15 of 60 dates; P03 below the 3-BR P25 on **58 of 60** (n 28, indicative); P07 1-BR band £169-£215.50 | intentional blocks (comp-west, comp-east) | numbers only; **P02 Vrbo copy last push 24 Feb 2026 (about 311 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5) vs 4.545 (25.5); comps 49956451 / 52679401 / 1501211872839579235 unpriced | comp-east | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H4, M2; channel §6; market §1-§4; comp-central EW and calls 6-7.

- **EW13:** in residence to 3 Jan; **3 Jan still a Smoobu "Blocked channel" record** (created 27 Dec 10:15 (Smoobu); author NOT CHECKED); the 4 Jan-8 Feb stay arrives in 3 days, intact. **EW19:** the 31 Dec-21 Feb (52 n) stay is in residence, intact.
- Next 30 (1-30 Jan): **EW13 29/29 = 100%** (3 Jan blocked), **EW19 30/30 = 100%**: Compressed by class. Next 60: EW13 37/59 = 62.7%, EW19 51/60 = 85.0%.
- **Market:** N1 1-BR 1 Jan 72.3% (-0.5); **February 20.9% (-15.1 vs STLY)**, the weakest cell; March -3.4. New NL 1-bed read (comp-central): EW13 P50-P90 on every February night (P75-P90 on 11 of 21), EW19 21-28 Feb P75-P90+.
- **Long stays: the next 28-night windows now land on policy (channel §6):** EW13 8 Feb-8 Mar £4,461.60, 9 Feb-9 Mar £4,480.00, 21 Feb-21 Mar £4,840.00; EW19 21 Feb-21 Mar £4,954.40, **all exactly 0.800 of Smoobu host side (Special offer 20% only; Airbnb adds its own savings). The 0.68 layer does not apply to new long stays.** The booked losses stand (EW13 -£750.24 exact, EW19 -£1,183.20 estimate; payouts fixed; in the a-airbnb-rules ledger). **t-ew-longstay-1812: done (moot)**: nothing left to change for 28+ night EW stays. (The 2-guest searches for 8 / 21 Feb did not return the flats; the 1-guest and 9 Feb 2-guest searches did.)
- **Engine:** EW13 February no save, no move (21 open nights £4,039; OBA -10%, DSO -5%); EW19 21-28 Feb 8 open nights £1,794 (-£79, demand factor; 22 Feb OBA +5%, DSO -5%). EW13 / EW19 last pushed 31 Dec 08:15:41 / 08:15:44Z (cross 24 h at those times today).

**Reconciliation (rows 15, 24; conflict 8):** comp-central (EW13 8-28 Feb -5% -> 0% +£213, backed by own pace 65% vs 26%, not by the market; EW19 21-28 Feb revert +£94) vs market (N1 February -15.1: recognise the EW February / March cuts).
- **EW13 8-28 Feb: -5% -> 0% (£4,039 -> about £4,252, +£213)** (comp-central): EW13 is kept P0-P22 / -25% to -31% on every February stay, wider P33-P49; the OBA -10% took £253 off these nights on 30 Dec with no booking reason. **It ranks below P05 and SEG** because the 1-bed NL read (P50-P90) and N1 -15.1 do not back it; market's figure is why nothing above 0% is asked.
- **EW19 21-28 Feb: -5% recognised (market), comp-central's revert (+£94) not taken** (unchanged from 31 Dec): EW19 sits P75-P90+ among 1-beds on NL and wider P38-P49 with 1-bed +17% to +30%; N1 21-28 Feb decides.
- **EW13 March -2% and EW19 March -5%: recognised** (N1 March -3.4; outside the comp window).

**Recommended setup (rows 15, 24; a-eaglewharf-0212, day 31)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 3 Jan | blocked in Smoobu | **confirm the block; no price ask** | comp-central call 6 |
| 2 | EW13 8-28 Feb | -5% (Reyhan 27 Dec); OBA -10% | **0%** (+£213); ask PriceLabs about the OBA | comp-central kept P0-P22, wider P33-P49 |
| 3 | EW19 21 Feb-31 Mar -5%; EW13 March -2% | Reyhan 29 Dec | **recognised** | market N1 Feb -15.1, March -3.4; EW19 NL P75-P90+ |
| 4 | Minimum price | 150 (Reyhan 16 Dec) | **165** on both (confirm or revert) | no open EW night is under £165 (EW13 1 Mar £189) |
| 5 | 20% Special offer | on (both) | **end on short stays (your call; visible discount)**; keep on 28+ night stays (they land at 0.800 = policy) | every short EW card 0.720 (carried); 28-night cards 0.800 (channel §6) |
| 6 | Hidden Airbnb layers | 0.9 on short stays | **remove** (row 8); the 28+ night layer is gone | channel §6, §8 |
| 7 | Occupancy profile / recency | OBA -10% February (EW13); +5% (EW19) | **OBA Market Driven or off on EW13** (row 9) | pricelabs H2; comp-central EW19 22 Feb reason |
| 8 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

**`base_price`, min and max changed on no listing** (`listings.csv` 1 Jan = 31 Dec; P06 min still 185). PriceLabs recommended base moved on **P20 335 -> 342** only (pricelabs M3).
- Base vs bedroom-matched P50 uses the 31 Dec `market.csv` (pricelabs M3; today's market.csv P50 moved £3 or less except CW -£6). Open-night average vs P50 is over the open nights 2-31 Jan.

| Ref | Base / PL rec (1 Jan) | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 199 | next 30 36.7% vs 14%; **+14.3% vs 2-BR P50 £175**; open average £120.70, -31.0% vs P50 (4-7 Jan £97); OBA -20%; no Airbnb listing carries the price | **Confirm 200 and record, or revert to 220.** Fix the Airbnb listing first (rows 1-2); the levers are the DSOs and the OBA (rows 9, 12) |
| **P05** | **580 / 580** | next 30 46.7% vs 31%; q +0.096; **+2.8% vs 4-BR P50 £564**; open average £321.44, -43.0% vs P50 | **Hold 580 and record it** (a-reyhan-1312). The levers are the -20% DSOs and the OBA (rows 9, 10, 13) |
| P06 | 357 / 357; **min 185** | reopening unconfirmed; **-15.2% vs P50 £421**; open average £204.16, -51.5% vs P50; floor binds on 3 nights | **Hold** (numbers only); min 185 vs 200 is part of a-p06-reopen-0912 |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 284 | booked 22.7% (of 22) vs 31%; **-1.4% vs P50 £290**; open average £153.72, -47.0% vs P50; fix-listing in January, raise +5% in February | **Hold 286** (rec 284 is within 1%); gate on the block (row 5) |
| P12 | 299 / 299 | **+45.1% vs 2-BR P50 £206**; real occupancy 20% / 10% vs 29% / 22%; open January average £166.65 (-19.1%), 13 nights under P25 | **Hold; handback decision first (row 4)** |
| **P13** | **270** / 254 (3064856), 258 (3090701) | 6.7% vs 23%; **+25.6% vs P50 £215**; open average £135.86 / £143.66, -36.8% / -33.2%; 29 of 29 January nights under P25 | **Keep 270 and record it (twenty-second day); a cut to the rec is not supported** (the gap is the DSO + OBA -30% stack) |
| P14 | **565 / min 536** / rec 531 | 0% vs 23%; 60 of 60 at the minimum (special setup) | **Numbers only** |
| P20 | 330 (your 350) / **342 (was 335)** | 50.0% vs 24%; **+32.5% vs P50 £249**; open average £207.47, -16.7% vs P50; `recommend` raise +18-22% | **Conflict: confirm 350, record 330, or take 342.** Your call; the DSO reverts come first (row 11) and whether 342 fits after them is NOT CHECKED |
| Scott Ellis | 450 / 433 | **+15.7% vs 3-BR P50 £389**; next 30 **23.3% vs 27%**; open average £259.38, -33.3%; `recommend` raise +5% (January) | **Hold 450; do not accept 433** (section 4) |
| Eagle Wharf 13 | 295 / 301 | +69.5% vs 1-BR P50 £174; next 30 100% (long stay); NL P50-P90 in February; 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 307 | +69.5% vs P50 £174; next 30 100% (long stay); NL P75-P90+ 21-28 Feb | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **P13 (twins distinct; section 9).** comp-west (3-14 Jan -8% / -10% min 3 -> 2; 15-20 Jan -4% / -5%; 21-23 Jan 0% / -1%; 24-30 Jan -8%; 31 Jan-4 Feb -10%; February hold -8%; EV £29) vs market (0% / -1% on most January nights and 5-12 Feb; 3-7 Jan -10%; 14-15 Feb +5% / +4%; about +£1,626 incl. February, summed over both twins).
   - **3-14 Jan: comp-west** (3090701 10-13 Jan already P43 / -2.3%; SB 3-7 Jan -1.2).
   - **15-23 Jan 0% / -1%: market, stated override of comp-west's -4% / -5% on 15-20 Jan** (SB 17-21 Jan +13.4; 16-19 Jan P17 / -27.4%; 21-24 Jan P0 / -29.8%).
   - **24-30 Jan -8% / -9% and 31 Jan-4 Feb -10% / -11%: comp-west** (31 Jan-3 Feb already P50 / -1% at -15%).
   - **5-12 Feb hold -8%: comp-west** (changed from yesterday's -5%; 7-11 Feb cards P50-P56 today). **14-15 Feb +5% / +4%: both.** 13 and 16-28 Feb -8% recognised.
   - **Which figure:** +£458 list on 3064856 (EV £21), not market's £1,626, which adds both twins of one flat.
2. **P05 (one call per range; section 8).** comp-central (+£402 revert / +£1,098 January / +£537 Valentine, carried estimates) vs market (4 / 6 / 7 Jan -8%, not 0%; £445 total).
   - **4-11 Jan 0% (+£430): comp-central, stated override of market's -8%** (SJW still +0.5 to +1.9 over STLY; P05 £35-£41 under the 4-BR P25; kept P0 / -22%).
   - **21-28 Jan -8% (+£409): market's compromise, as on 31 Dec.**
   - **2-3 Feb 0%, 11-12 Feb 0%, 13-14 Feb +10%: both / no contrary call. 15 Feb -1% (changed from +3%: SJW +0.8). 16-25 Feb -1%: comp-central.**
   - **Total about +£1,460 list (EV £495).**
3. **P11 (section 5).** comp-central (+£449: 11-14 Jan -10%, the rest 0%; min 3 -> 2 on 11-14 Jan) vs market (+£419; 12 Jan missed compression £14.4; recognise 18-21 Jan -10%). **Call: 11-14 Jan -5% with min 2 (comp-central's alternative; clears the £14.4 gap); 18-21 Jan -2% (pre-31 Dec level; neither section's figure); 22 Jan-28 Feb 0% (both).** About +£470 list. Gated by the block question (row 5).
4. **P20 (section 10; row 11).** **16 Jan: hold +50% at £269, min 1** (market and comp-west; at 0% the night falls to the £180 floor). **3-5 Jan: -5% with min 2** (comp-east's size; comp-west's min 2; clears the 3 Jan missed compression; 0% would sit at or over comp-east's median). 6-7 Jan -5% (all). **22-28 Jan 0%** (both comp sections). **7-11 Feb -5% keep min 3** (comp-east). **12-17 Feb -2%** (comp-west; min 4 binds). Recommended base 342 vs 330: **your call**.
5. **P04 (section 2; row 12).** comp-east (4-14 Jan 0% +£247; 18-20 Jan price supported, min for you; 26-31 Jan -15% supported; 1-17 Feb -2% +£202; 18-20 Feb +5% +£77; 21-28 Feb 0% +£118) vs market (recognise 4-7 / 10-12 Jan -20% with Barking -3.5 / -8.4; event nights £173: 14 Jan 0%, 8-10 Feb 0%, 18-20 Feb +5%, 26-27 Feb 0%). **Call: comp-east's full set (+£644 list).** It contains every market event night. market's "recognise -20%" is not taken: comp-east puts 4-7 Jan at -22% vs the comp median and at £97, 32% under the Barking P25 (pricelabs M8); even 0% lands 4-7 Jan about -9% all-in.
6. **P12 reverts (section 3).** comp-east +£518 (if continuing) vs pricelabs about +£349. **Call: comp-east's +£518**: it sizes every row 6 Jan-4 Feb against same-date comps; pricelabs' figure covers only the 12 reopened nights with a new -15% row returning to no DSO. Conditional on continuing.
7. **SEG (section 4; row 7).** comp-central (-15% -> -8% / -6%, +£401) vs market (January and 31 Jan-13 Feb 0%, +£1,191). **Call: market's +£1,191**: `recommend` now reads raise +5%, SEG is kept P0 on all but one stay, NW8 is above STLY on every window; **14-28 Feb keep -6%** (market; changed from yesterday's 0%).
8. **EW13 / EW19.** comp-central: EW13 8-28 Feb 0% (+£213, own pace), EW19 21-28 Feb revert (+£94). market: N1 February -15.1. **Call: EW13 0% (EW13 below the kept median on every February stay; OBA cut with no booking reason), ranked low; EW19 -5% recognised** (NL P75-P90+; N1 decides).
9. **SEG stay live?** comp-central: price lines read "Cancellation Host Fee / Payout" on a "modification of booking" record; confirm live. channel: the same labels are on every Airbnb record in Smoobu (121 confirmed bookings); nights closed in Smoobu and PriceLabs; occupancy agrees. **Call: live;** the Airbnb breakdown read (row 8) confirms it.
10. **P06 (numbers only).** comp-central and pricelabs: floor binds on 6, 7, 25 Jan; 11 nights under £200; +£121 at £200. occupancy: the same 11 nights. **Same fact; no price proposed** (a-p06-reopen-0912: confirm the floor or revert).
11. **P11 forward occupancy.** PriceLabs 47% (counts the block as occupied); kpi_pack 0.138 (own window; 0.191 ex blocks); occupancy 5/22 = 22.7% (block excluded); comp-central about 23% (booked-only estimate). **Occupancy's 22.7% is used**; `recommend` is read on the booked-only basis, as comp-central does.
12. **The in-house P04 stay.** The brief says its last night is 2 Jan; comp-east reads 27 Dec-4 Jan from reservations.csv, so the booked nights are 1-3 Jan and the last night is 3 Jan. **comp-east's reading is used** (it matches yesterday's "2-3 Jan: the last two nights"); either way a 1455 sale of 2-4 Jan collides tomorrow.
13. **P12 open-night value.** comp-east: 54 open nights in 60 days, £10,228. market: 56 open nights 2 Jan-2 Mar, £10,678. occupancy: 25 open 6-30 Jan, £4,155. **Same calendar, different windows;** section 3 uses comp-east's 60-day figure.

## Executive summary

1. **Barking: a double booking can arrive tomorrow (critical).** The unsynced Airbnb 1455 still sells 2-4 Jan (£451.77), where the in-house stay runs to 4 Jan, plus the booked 15-17 Jan and the Booking.com 21-25 Jan stay, at totals unchanged to the penny for eleven days. The synced 1657 is gone for a fifth day. **Block 1455 on 2-4 Jan now, then 14-20 and 21-26 Jan.**
2. **Reyhan saved 26 new PriceLabs cuts on 31 Dec 16:43-16:50Z (critical; new id a-reyhan-0101).** Sun-Thu blocks at -15% min 3 on P12, P13 (copied to 3090701 and Vrbo), SEG, P06, P20, P04 and P11: **-£1,650 on open nights**, against the comps and the market on almost every night, and none of yesterday's proposals was applied. **Three need your answer today:** P04 18-20 Jan min 2 (re-saved against the 3-night rule), P13 copy-to-children (twins identical on 16 nights), and P06's £185 floor, which now binds on 6, 7 and 25 Jan (11 nights under £200, +£121 at a £200 floor).
3. **P12: PriceLabs has re-read the cancellation (t-p12-plcal-3112 done)**, and with OBA, Recency and the new -15% rows the reopened January nights now sit at P0 (-22% / -25% vs £225). **Decide the handback today (day 29):** hand back = block from 6 Jan on all channels; continue = comp-east's reverts (+£518 list) and Airbnb Monthly 25% -> 20% (+£296.40 per 31-night stay).
4. **Scott Ellis sold its first January stay (17-22 Jan, £903.96)** at 0.648 of PriceLabs (0.9 x 0.8 x 0.9), -£491.04 vs policy and -£212.04 beyond the offer we keep; the hidden-layer ledger is now **£8,277.52 confirmed, 16 of 17 bookings below policy (day 64)**. The sale turned SEG's OBA from -20% to +3%; SEG now has its first review (5.0). Take January and 31 Jan-13 Feb back to 0% (+£1,191 list); keep base 450. The £15 on the card is a linen pass-through (t-seg-fee-1312 done; confirm or remove it).
5. **P11 Camden: 3-10 Jan is now a Smoobu block of unknown origin**, which took 8 nights (£1,161) off sale; PriceLabs' Vrbo copy still shows them open at £1,155. Confirm who set it and why, and that Vrbo is closed. The last Masters nights (11-14 Jan) were cut to -15% min 3: back to -5% min 2 (clears a £14.4 missed-compression night).
6. **Undo the cuts the comps reject (about +£4,960 list across P05 £1,460, SEG £1,191, P04 £644, P20 £523, P11 £470, P13 £458 and EW13 £213; EV about £1,250, upper bound)**, plus P12 +£518 only if it continues.
7. **Long Eagle Wharf stays now land exactly on policy (0.800)**: t-ew-longstay-1812 closes. **Decisions still open:** P06 reopening (day 24), the Airbnb hidden layers (day 64), both P13 Monthly 25% (day 12), the OBA question to PriceLabs, and the 08:15Z push wave's trigger.

**Last 30 nights (2-31 Dec, 14 units with Smoobu history):** occupancy **34.8%**, ADR **£249.09**, RevPAR **£86.59**, revenue **£36,367.43**, **146 nights** (kpi_pack `portfolio_last30`; 31 Dec: 142 / £34,834.26 / 33.8% / £245.31 / £82.94).
- **Reconciliation (occupancy): window roll only.**
  - **1 Dec out: 3 n / £496.27** (P04 £150.99, P06 £171.01, P20 £174.27).
  - **31 Dec in: 7 n / £2,029.43** (P04 £134.59, P05 £637.74, P06 £260.62, P11 £280.61, P12 £205.90, P13 £252.29, P20 £257.68).
  - 142 - 3 + 7 = 146; £34,834.26 - £496.27 + £2,029.43 = £36,367.42 (pack £36,367.43, 1p).
  - **Lapsed unsold 31 Dec (NYE):** P14 only (£536, min 3).
- **Last 365 (1 Jan-31 Dec 2026): 2,338 n, £445,322.47**, occupancy 49.3%, ADR £190.47, RevPAR £93.85 (31 Dec: 2,335 / £444,023.35 / 49.2% / £190.16 / £93.58).
  - 31 Dec 2025 out: 3 n / £595.70 (P11 £229.60, P12 £162.10, P13 £204.00). 31 Dec 2026 in (excl. P04, null in the pack): 6 n / £1,894.84. 2,335 - 3 + 6 = 2,338; £444,023.35 - £595.70 + £1,894.84 = £445,322.49 (pack £445,322.47, 2p).

**Next 30 (1-30 Jan), handback-aware: 58/202 = 28.7%, £11,398.38; ADR £196.52, RevPAR £56.43** (31 Dec: 63/210 = 30.0%, £12,891.82).
- **Moves = window roll plus the P11 block (-8 inventory).** 63 - 6 (31 Dec booked rolled out) + 1 (P05 30 Jan) = 58; 210 - 7 + 7 - 8 = 202; £12,891.82 - £1,823.53 + £330.10 = £11,398.39 (computed £11,398.38, 1p).
- **Continuing: 63/232 = 27.2%, £12,427.86** (31 Dec 69/240 = 28.7%, £14,127.20).
- If the P11 block were counted as unsold inventory: 58/210 = 27.6%.

**Next 60 (1 Jan-1 Mar), handback-aware: 84/382 = 22.0%, £16,402.74; ADR £195.27, RevPAR £42.94** (31 Dec: 90/391 = 23.0%, £18,226.27).
- 90 - 6 = 84; 391 - 7 + 6 - 8 = 382; £18,226.27 - £1,823.53 = £16,402.74.
- **Continuing: 89/442 = 20.1%, £17,432.22** (31 Dec 96/451 = 21.3%, £19,461.65).
- **Unmapped, not in these totals:** Scott Ellis next 30 7/30 = 23.3% (£1,305.39); EW13 29/29 = 100%; EW19 30/30 = 100%.

**Pickup since 31 Dec: no mapped booking or cancellation** (reservations.csv identical). **Unmapped: SEG sold 17-22 Jan on Airbnb** (6 n, room £903.96, ADR £150.66, made 31 Dec 17:37 (Smoobu), lead 17 d). **P11 3-10 Jan is a Smoobu "Blocked channel" block** (£0, created 31 Dec 17:39 (Smoobu)); author / reason NOT CHECKED; it took 8 nights listed at £1,161 off sale. `total_gbp` is room only; cleaning is on top.
- **7 days (made 26 Dec-1 Jan, mapped, confirmed): 5 bookings / 25 n / £5,588.82** (was 6 / 33 / £6,619.70): P06 13-21 Jan (made 25 Dec, 8 n, £1,030.88) left the window. Per unit: P04 1 / 5 / £443.81; P05 1 / 6 / £2,858.79; P11 1 / 3 / £370.32; P20 2 / 11 / £1,915.90. Handback-aware the same. Cancelled in the window: P12 20 Jan-20 Feb (31 n, £3,051.13). Unmapped SEG gross 2 / 10 n / £2,509.70; net of the 3-24 Jan cancellation -11 n / -£1,318.98.
- **Pace (kpi_pack `pace_30`, roll only):** **P11 -17 n / -£1,842.31 / -66.4%** (was -59.6%; pace_90 -55.4%); **P12 continuing -16 n / -£1,785.90 / -63.4%** (was -50.6%; pace_90 -78.5%); **P13 -6 n / -£554.81 / -52.4%** (was -40.1%). STLY incomplete for all three. No STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.
- **New Year's Day: the only unsold night is P14 (£536, min 4; numbers only). P06 and P14 sold nothing.**

## What changed since 31 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged since 31 Dec

**Method (unchanged, occupancy):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33; room `total_gbp` from `data/snapshots/2027-01-01/reservations.csv`, joined to the 1 Jan Smoobu pull; cumulative; handback-aware counts only nights up to each unit's policy handback date. No mapped booking was made, changed or cancelled, so nothing moved.

| Group | Net since the rise (1 Jan) | 31 Dec | Change |
|---|---|---|---|
| **Raised group, continuing** | **+114 n / +£28,705.56** | same | none |
| **Raised group, handback-aware** | **+104 n / +£26,663.46** | same | none |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 42 n / £8,986.55) | **+62 n / +£17,676.91** | same | none |
| Raised, like-for-like, continuing | **+72 n / +£19,719.01** | same | none |
| Unraised (P02, P08, P10, P14, P20) | **+81 n / +£14,615.47** | same | none |
| P04 (comparison) | **+68 n / +£8,169.09** | same | none |
| P13 (comparison) | +31 n / +£4,992.51 | same | none |

| Ref | Net since 18 Oct (1 Jan) | Change vs 31 Dec |
|---|---|---|
| P01 | 0 / £0 | none; handed back after 20 Dec |
| P05 | +42 / +£15,258.86 | none |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | -3 / -£244.70 | none (handed back) |
| P11 | +6 / -£322.76 | none (the 3-10 Jan block does not enter the tracker) |
| P12 | continuing **+21 / +£3,681.84**; handback-aware +11 / +£1,639.74 | none |

- **Reading: hold the bases.** P11's net £ is still negative (-£322.76). The SEG sale and the P11 block are unmapped / blocks and do not enter the tracker.
- **Context only (occupancy; 75-day windows by `booked_on`, current status):** raised group 49 made / 253 n / £53,345.50 on 19 Oct-1 Jan (34 / 163 n / £37,736.80 still confirmed) vs 98 / 564 n / £119,911.31 on 5 Aug-18 Oct (75 / 421 n / £92,536.82). Different stay seasons, so this does not isolate the price rise.

### Per property
| Ref | Change since 31 Dec |
|---|---|
| P01 | Handed back; pushed 1 Jan 06:16:47Z with no save |
| P02 | Intentional block; push 1 Jan 00:12:59Z (no save); Vrbo copy last push 24 Feb 2026 (about 311 days) |
| P03 | Intentional block; Channex push 04:10:31Z (no save); engine -£131; below the 3-BR P25 on 58 of 60 dates |
| P04 | No booking change; **1657 still HTTP 410 (day 5); 1455 still sells booked 2-3 Jan (check-in tomorrow), 15-17 Jan and 21-25 Jan (day 63)**; Reyhan's 31 Dec rows: 4-7 Jan -20% (£97 a night), 10-12 Jan -20%, **18-20 Jan -10% min 2 re-saved** (-£82); next 30 36.7% |
| P05 | No sale, no save; 29 Dec cuts still live; engine -£52 (16:46:59Z refresh, no push); still kept P0 on every January stay; market support for 4-7 Jan weaker; next 30 46.7% |
| P06 | No sale; **Reyhan's -15% on 4-7 / 24-28 Jan (-£179); £185 floor now binds on 6, 7, 25 Jan; 11 nights under £200 (+£121 at £200)**; next 30 36.7% |
| P07 | Intentional block; pushed 1 Jan 06:16:36Z; numbers only |
| P08 | Handed back; pushed 1 Jan 05:46:21Z |
| P09 | Handed back; pushed 1 Jan 06:09:13Z |
| P10 | Handed back; pushed 1 Jan 06:16:43Z |
| P11 | **3-10 Jan Smoobu block (created 31 Dec 17:39 (Smoobu), author NOT CHECKED; £1,161 off sale); Vrbo copy still open 3-10 Jan (£1,155)**; 11-14 Jan -15% min 3 (13 Jan unsellable); 18-31 Jan / February cut -5% to -10% (-£280); OBA -20% -> -15%; pace -66.4%; next 30 5/22 = 22.7% |
| P12 | **Day 29; PriceLabs re-read the cancellation (t-p12-plcal-3112 done): 20 Jan-19 Feb open at £5,928 (Smoobu = PriceLabs; was £7,017); 53% / 63% -> 20% / 10%; five new -15% rows; January at P0 on Airbnb**; Airbnb Monthly 25% (-£296.40); continuing pace -63.4% |
| P13 | No sale; **every Sun-Thu 3 Jan-4 Feb -15% min 3 (both twins, copied from parent); twins identical on 16 nights (16-30 Jan, 2 Mar); 3064856 3-6 Jan P0 / -25.8%; 15 Jan OBA -30% vs -20% (the only split)**; Monthly 25% on both (day 12); next 30 6.7%, pace -52.4% |
| P14 | NYE lapsed unsold (£536); **tonight the only unsold night in the account**; pushed 1 Jan 06:39:07Z (not stale); comps cut January 16-27% |
| P15 | Not connected (t-unmapped); comps 1371771992549776701 / 1528442618668335413 unpriced |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £130-£204 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | No sale; **Reyhan's 24-28 Jan -15% and 7-11 Feb -15% min 3 (-£145); 24 Jan £183, £3 over the floor; 7-10 Feb now purchasable**; rec base 335 -> 342; 3 Jan missed compression £2.9 (new); next 30 50.0% |
| Scott Ellis | **Sold 17-22 Jan on Airbnb (6 n, £903.96, 0.648 of PriceLabs); first review 5.0 (1); OBA -20% -> +3% (Market Driven); neighbours raised (+£343 engine); Reyhan's four -15% windows (-£84 net)**; £15 = linen pass-through; next 30 23.3% |
| Eagle Wharf 13 | In residence to 3 Jan; 3 Jan still blocked; long stay arrives 4 Jan; **next 28-night windows land at 0.800 (policy)**; next 30 100% |
| Eagle Wharf 19 | 52-night stay in residence; **21 Feb-21 Mar 28-night card 0.800 (policy)**; engine -£67 on 21-28 Feb; next 30 100% |

### Open plan items: status today
| Item | Status 1 Jan (evidence) |
|---|---|
| t-p04-doublebook | **Not fixed, day 63:** 1455 on sale over booked 2-3 Jan (**check-in tomorrow**), 15-17 Jan and 21-25 Jan; identical totals for an eleventh day |
| t-p04-1657gone-2812 | **Not fixed, day 5:** HTTP 410 in two sections; 0 of 192 searches; cause NOT CHECKED |
| **a-reyhan-0101 (new)** | **26 new DSO rows (45 entries) on 31 Dec 16:43:53-16:50:12Z; -£1,650 on open nights; three conflict with standing decisions** |
| a-reyhan-3012 | **Not answered; overlapping rows replaced by deeper 31 Dec rows; P06 min 185 now binds; P04 18-20 Jan min 2 re-saved** |
| a-p12-handback-0412 | **Day 29; no decision; the 31 Dec rows imply continuing;** 54 nights (£10,228) on sale at P0 in January |
| **t-p12-plcal-3112** | **Done (fixed):** refresh 31 Dec 16:44:59Z reopened 20 Jan-19 Feb; next_30 20%, next_60 10%; PriceLabs = Smoobu £5,928 |
| t-p12-monthly25-3112 | Unchanged: Monthly 25% (-£296.40 on the 31-night card); only if continuing |
| a-p06-reopen-0912 | **Day 24, unconfirmed; floor now binds on 3 nights (+£121 at £200)** |
| **t-p11-block-0101 (new)** | **P11 3-10 Jan Smoobu block: author and reason NOT CHECKED; PriceLabs Vrbo copy still shows it open (£1,155)** |
| t-p11-block2029-2311 | **More pressing:** confirm Camden is not going back to its owner (a new unexplained block) |
| t-seg-cancel-2712 | **First January sale (17-22 Jan);** OBA +3%; next 30 23.3% vs 27%; reverts to 0% (+£1,191); base 450 kept |
| **t-seg-fee-1312** | **Done (explained):** the extra £15 is `PASS_THROUGH_LINEN_FEE - GBP 15` (Smoobu price details); the decision moves to t-seg-linen-0101 |
| **t-seg-linen-0101 (new)** | Confirm the £15 linen fee is intended, or remove it in Airbnb SEG fees |
| a-airbnb-rules | **Day 64:** ledger **£8,277.52 confirmed / £10,876.38 incl. estimates; 16 of 17** (+£491.04 SEG 17-22 Jan at 0.648) |
| **t-ew-longstay-1812** | **Done (moot):** EW13 8 Feb-8 Mar / 21 Feb-21 Mar and EW19 21 Feb-21 Mar 28-night cards = 0.800 of Smoobu (policy); no 0.68 layer on new long stays; booked losses fixed and kept in the ledger |
| t-pl-1819dec-0412 | **OBA profiles now read:** Aggressive on P11, P04, P13, P20, P06, EW13, P05; Market Driven on SEG; Custom on P12; P13 15 Jan -30% vs -20% twin split; question to PriceLabs open |
| t-pl-push-1811 | **Day 45: the 16:45Z wave was save-triggered (answered); the 08:15Z wave (EW13, EW19, P05) and P05's 16:46:59Z refresh-without-push unexplained; none over 24 h at the snapshot** |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (day 12 on 3090701) |
| t-p13-parent-2712 | **Not done; worse:** 5 more copied rows; DSO rows identical to 28 Feb; 16 identical open nights |
| a-eaglewharf-0212 / a-reyhan-2112 | Day 31; EW13 8-28 Feb 0% (+£213); floor / offer / mapping; P11 30-31 Jan min stay (eleventh day) |
| a-p20-dec-0212 / a-reyhan-1912 / a-reyhan-2011 / a-reyhan-2812 | 31 Dec rows added; 16 Jan held; 3-5 Jan -5% min 2; 22-28 Jan 0%; 7-11 Feb -5% (min 3 recognised); 12-17 Feb -2% |
| a-reyhan-2012 / a-reyhan-1612 | Not reverted; P05 / P04 / P13 rows as sized today |
| a-discount-cut | **No cut removed; P11 deepened.** P11 11-14 Jan -5% min 2; 18-21 Jan -2%; 22 Jan-28 Feb 0% (+£470) |
| t-feb-compression-2312 | P13 14-15 Feb +5% / +4% kept; P05 / P04 / P20 February inside rows 10-13 |
| t-gapfill-2012 | **New unsellable: P11 13 Jan (min 3), SEG 15-16 Jan (before the new stay);** others carried |
| t-rateleak-vat-3012 | P12 cancelled nights now gone from prices.csv; add: freeze the reference at the booking-date price (channel §7) |
| t-comps | No replacement today; P20's two different replacements still to agree |
| a-bcom-cancel | P12 20 Jan-20 Feb and SEG 3-24 Jan fee / payout still NOT CHECKED (WAF) |
| a-tidy | **Smoobu clock: today's SEG / P11 records support UTC+1 (inference);** P06 min 185 vs info pack 200; pagination fault day 36 |

- **Closed today: 3** (t-p12-plcal-3112 fixed; t-seg-fee-1312 explained; t-ew-longstay-1812 moot). No other open item is fully fixed or moot.
- **New today: 3.** **a-reyhan-0101** (the 31 Dec saves, confirm or revert), **t-p11-block-0101** (the P11 3-10 Jan block and the open Vrbo copy) and **t-seg-linen-0101** (confirm or remove the £15 linen pass-through). Every other new fact belongs to an open item: the SEG sale to **a-airbnb-rules** and **t-seg-cancel-2712**; the OBA profiles to **t-pl-1819dec-0412**; the push waves to **t-pl-push-1811**; P12's reopened prices to **a-p12-handback-0412 / a-p12-hold**; the clock to **a-tidy**. No done, dismissed or dropped id was reused; all three new ids were checked against the 206-id list (0 matches).
- **Open: 69** (69 - 3 + 3).

## Actions - 2027-01-01

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (the P04 double-booking exposure that can arrive tomorrow and the missing listing, Reyhan's 31 Dec saves, P12, the P11 block, P06, Scott Ellis, the hidden layers, the OBA). The rest follow by expected monthly £, then questions.

**Expected effect** = £ list change on open nights x the observed channel factor x the flat's booked share (Smoobu 1 Jan, handback-aware). These are upper bounds; elasticity is not measured. Formula and figures: `/tmp/claude-0/s/091863761857/scratchpad/strategy01/ev.py`.
- **Channel factors** (channel §8; comp-west 46 of 46 card fits):
  - Airbnb **0.765** with the night at lead 1-28 (to 29 Jan) and **0.900** at lead 29+;
  - Scott Ellis and Eagle Wharf **0.720** (short stays; SEG's new stay paid 0.648, so 0.720 is itself an upper bound);
  - **P11 (Booking.com only) 0.756** (15-18 Jan booking);
  - **P04: booked share only, Booking.com only until an Airbnb listing carries our prices again** (rows 1-2).
- **Booked shares** (occupancy 1 Jan):
  - next 30: P04 0.367, P05 0.467, P11 0.227 (5/22), P13 0.067, P20 0.500, Scott Ellis 0.233, P12 continuing 0.167;
  - next 60: P04 0.183, P05 0.350, P11 0.212, P13 0.033, P20 0.467, Scott Ellis 0.117, EW13 0.627 (EW13's share is its long stay, so its February figure is a loose upper bound).

**Bounds** (`listings.csv` 1 Jan, unchanged): P04 £90-2,000; P05 £150-3,500; **P06 £185-800 (min was 200)**; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; **P14 £536-2,000**; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 15 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P04 | **t-p04-doublebook (critical, day 63): NOW, block 2-4 Jan on 1455; then 14-20 Jan and 21-26 Jan** (nights 2, 3, 14-19, 21-25 Jan). **A sale of 2-4 Jan made today checks in tomorrow into the in-house stay (booked 1-3 Jan, checkout 4 Jan).** 15-17 Jan is an Airbnb stay; 21-25 Jan the Booking.com stay. Then **unlist 1455, or map it to 3562176** (26 reviews at 4.69). 1455's 2-night stays break the 3-night rule. | Airbnb host > listing 1455876748739910219 > Calendar; Smoobu > Channel Manager > Airbnb (mapping) | **channel: 2-4 / 2-5 / 3-5 Jan £451.77 / £599.41 / £419.64; 15-18 Jan £543.57; 21-26 Jan £828.90 (07:00:13-07:01:03Z); comp-east £452 / £600 / £420, £403-£544, 21-26 Jan £829 (06:57:20-06:57:54Z)**; identical to 31 Dec and 30 Dec; Smoobu 27 Dec-4 Jan, 15-18 Jan, 21-26 Jan intact (occupancy); checkout not run | Not quantified (exposure: relocation on three booked, paid stays, one with the guest in residence; the first collision tomorrow) | Corentin | 2027-01-01 |
| 2 | P04 | **t-p04-1657gone-2812 (critical, day 5): find out why Airbnb 1657859794156786222 is gone; check the 27 Dec-4 Jan (in residence) and 15-18 Jan reservations are intact on Airbnb; if it was removed by mistake, relist it and confirm the Smoobu Channel Manager link to 3562176.** Then row 1's last step. | Airbnb hosting dashboard > Listings; Airbnb > Reservations; Smoobu > Channel Manager > Airbnb > 3562176 | **channel: HTTP 410 at 07:03:11Z, 0 of 23 P04 searches; comp-east: HTTP 410 at 06:58:00Z / 06:58:02Z, 0 of 25 targeted and 0 of 144 wide**; pricelabs: 3562176 has no `channel_listing_details` | Not quantified (Airbnb was 77.6% of P04's room revenue; no Airbnb listing carries our prices) | Corentin | 2027-01-01 |
| 3 | P12 P11 P13 P06 P20 P04 SEG | **a-reyhan-0101 (new, critical) + a-reyhan-3012: Reyhan's 31 Dec saves, confirm or revert line by line (section 1 table). Answer today the three that conflict with standing decisions: (a) P04 18-20 Jan min 2 (revert = min 3; hold the -10% price £150 / £150 / £153); (b) P13 copy-to-children on 3090701 (revert the 5 copied rows; row 18); (c) P06 -15% on 4-7 / 24-28 Jan under min 185, now binding on 6, 7, 25 Jan (revert = min 200 and the prior -8% / -5%; row 6).** The rest are discount depth, answered in rows 7, 10-17. Recognised: P20 7-11 Feb min 4 -> 3. Also: **set a rule for who may save PriceLabs DSOs and when** (26 rows in 7 minutes, none recorded as approved). | PriceLabs 3562176 / 3064856 / 3090701 / 3288517 / 2699998 / 3064196 / 3547481 / 3588993 > Date-specific overrides; 3288517 > Min price | **pricelabs C1: 45 entries 31 Dec 16:43:53-16:50:12Z (one IP address on one login), -£1,650 on open nights; P04 18-20 Jan min 2 updated 16:49:20Z; P13 16 identical open nights; P06 3 / 19 at £185, 11 under £200 (£121)**; market §2a (against the market on P13 20 of 25 nights, SEG every window, P11 most); comp-west / comp-central / comp-east (cards P0 to P50) | Inside rows 7, 10-17 (together about +£4,960 list, EV about £1,250); P06 floor +£121 list | Corentin | 2027-01-01 |
| 4 | P12 | **a-p12-handback-0412 (critical, day 29): decide today; nothing holds P12 after the 6 Jan checkout and January now sells at P0.** **(A) Hand back:** record it in `policy.json handbacks.P12`; **block every night from 6 Jan** (Smoobu "Blocked channel" on 2699998, all channels, incl. the Vrbo copy) **before a new booking commits it**; honour 2-6 Jan. **(B) Continue:** update `policy.json`, then row 16. Either way read the 20 Jan-20 Feb cancellation fee / payout (row 30). | `policy.json`; Smoobu > Calendar > 2699998; Booking.com extranet > Reservations | occupancy: **continuing next 30 5/30 = 16.7%, pace -63.4%**; comp-east: **54 open nights in 60 days, £10,228; 20-23 Jan £174.67 / 26-29 Jan £169 vs £225 (P0)**; pricelabs C2: **Custom OBA -10%, Recency -9%, 12 reopened nights under a new -15% row**; `recommend` fix-listing | Not quantified (a decision). Continuing, the 54 open nights list at £10,228 | Corentin | 2027-01-01 |
| 5 | P11 | **t-p11-block-0101 (new, high) + t-p11-block2029-2311: (a) record who made the P11 3-10 Jan "Blocked channel" record (31 Dec 17:39 (Smoobu)) and why (owner stay, handback, repair); (b) Vrbo > P11 > Calendar: confirm 3-10 Jan is closed; if open, block it and check the Smoobu > Vrbo connection for P11; (c) confirm Camden is not going back to its owner and record it in `policy.json`.** Gates row 14. | Smoobu > Calendar > 3064196 (record history); Vrbo > P11 > Calendar; Smoobu > Channel Manager > Vrbo; `policy.json` | occupancy: block £0, no label / notice, 8 n listed £1,161 on 31 Dec; **channel §3: PriceLabs Vrbo copy `_units_0001_7fd3a4c7-…` shows 3-10 Jan open at £1,155 (refresh 16:46:29Z, pushed 16:47:27Z; next_30 20% vs 47% on 3064196)**; Vrbo live NOT CHECKED (403) | Not quantified (double-sale exposure on Vrbo if it is live; 8 nights off sale at £1,161) | Corentin | 2027-01-01 |
| 6 | P06 | **a-p06-reopen-0912 (critical, day 24) + a-reyhan-3012 / a-reyhan-0101 (P06): confirm or revert the reopening.** (A) Confirm: record that P06 is blocked from 31 Jan 2027 only; **state the guest-paid floor (confirm 185 or restore 200)**; confirm or revert the 31 Dec -15% (4-7 / 24-28 Jan), the 29 Dec -8% / -5% and 11-12 Jan min 2; say whether OBA (-10% on 21-30 Jan) acts on these nights. (B) Revert: re-block the unsold 4-12 and 21-30 Jan in Smoobu and restore min 200. | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > DSO / Min price / Customizations | comp-central call 3: **19 open nights £4,058 -> £3,879 (-£179); 25 Jan 218 x 0.85 = £185.3, min applied; floor binds on 6, 7, 25 Jan; £200 floor +£121 on 11 nights; prior DSOs +£175**; own cards kept P11-P33; occupancy next 30 11/30 = 36.7% vs 32% | Not quantified (numbers only, policy); restoring 200 lets £121 back | Corentin | 2027-01-01 |
| 7 | SEG | **t-seg-cancel-2712 (critical) + a-reyhan-0101 / a-reyhan-3012 / a-reyhan-2812 (SEG).** (a) **DSO 3-7, 10-14, 24-28 Jan and 31 Jan-4 Feb -15% -> 0%**; (b) **other January nights -8% -> 0%**; (c) **5-13 Feb -6% -> 0%**; (d) **14-28 Feb keep -6%** (changed from yesterday's 0%); (e) March -2% recognised; (f) **base: hold 450, do not accept 433**. Keep the 20% Special offer; add no offer or cut; min 3 kept (15-16 Jan min stay in row 21). | PriceLabs 3588993 > Date-specific overrides / Base | occupancy: **sold 17-22 Jan (6 n, £903.96); next 30 7/30 = 23.3% vs NW8 27%**; comp-central: **kept P0 on every open stay but 23-26 Jan; `recommend(0.27, 0.27)` raise +5%; first review 5.0 (1)**; market: **4 Jan 234 (OBA -20%, DSO -15%) £67 under P50 on NW8 +12.7; windows NW8 +3.3 to +6.6; 7 Feb +15.4; 14-18 Feb -7.1 to -10.9** (why -6% stays); pricelabs H3: OBA now +3% after the sale (conflict 7) | £1,033 x 0.720 x 0.233 + £158 x 0.720 x 0.117 = **about £187** (upper bound) | Corentin | 2027-01-08 |
| 8 | SEG P04 P05 P06 P12 P13 P20 EW | **a-airbnb-rules (critical, day 64).** (a) **Read the Airbnb breakdown of the new SEG 17-22 Jan stay first** (0.648 = 0.9 x 0.8 x 0.9; confirms it is live), then P05 18-24 Apr (0.765) and P20 17-22 Jan (0.850). (b) Read the Smoobu Airbnb Default pricing rules on 3588993, 3166592, 3547481, 3562176, 3288517, 2699998, 3064856, 3090701, 3593000, 3593001. (c) Then remove the hidden -10%, the Last-minute 15% within 28 days, the 60+ day early-bird 15% and **any 5+ night -10%** (the new SEG layer). Keep visible weekly 15% / monthly 20% and the SEG / EW Special offer. Change nothing until (a) is read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules | channel §1, §8, §12: **SEG paid £903.96 vs £1,395 PriceLabs (-£491.04; -£212.04 beyond the kept offer); ledger £8,277.52 confirmed / £10,876.38 incl. estimates; 16 of 17 post-21 Oct bookings below policy**; every synced card today 0.765 within 28 days, 0.900 beyond; SEG short cards 0.720; 28+ night SEG / EW cards 0.800 (policy) | **£8,277.52 confirmed leak to date** (not a monthly figure); SEG's new stay nets £54.76 per £100 of PriceLabs price | Corentin | 2027-01-04 |
| 9 | P05 P20 P04 EW13 P13 P06 P11 SEG P12 | **t-pl-1819dec-0412 (engine layers).** (a) **OBA -> Market Driven (or off) on 3166592 first, then 3547481 and 3562176** (booked 47% / 50% / 37% vs market 31% / 24% / 14%), then 3593000 (EW13 February -10% at 63% vs 26%), 3064856 (or set it to match 3090701; 15 Jan -30% vs -20%), 3288517 (part of row 6). (b) **Ask PriceLabs support** why the OBA holds -30% on P13 3064856 and -20% on P04 / SEG's first week while those markets run above STLY; why the twins differ; which occupancy it reads (P11's 3-10 Jan block counted as occupied lifted OBA -20% -> -15%); when SEG became Market Driven. (c) Booking Recency off on 3064856 / 3090701 (-6%) and P12 (-9%, if continuing). (d) Orphan factor off on EW; on P20 16 Jan it is offset by the +50% (row 11). | PriceLabs > each listing > Customizations > Occupancy-based adjustment / Booking recency; PriceLabs support | **pricelabs H2: Aggressive on P11, P04, P13, P20, P06, EW13, P05; Market Driven on SEG; Custom on P12**; `reason`: **P13 5 Jan 213 -> OBA -30% 149 -> recency 140 -> 119; P04 4 Jan 158 -> OBA -20% 122 -> 97; SEG 4 Jan 344 -> 275 -> 234 (NW8 +12.7); SEG 16 Jan OBA +3% after the sale; P13 15 Jan 132 vs 151 (twin OBA split)** (market §2b, comp-west, comp-east, comp-central) | Not quantified separately (overlaps rows 7, 10-17; P13 5 Jan alone: the OBA is £64 a night) | Corentin | 2027-01-04 |
| 10 | P05 | **a-reyhan-2812 + a-reyhan-2012 (P05 January): DSO 4-7 Jan -20% -> 0%** (£1,148 -> **about £1,435**); **8-9 Jan -10% -> 0%** (+£73); **10-11 Jan -10% -> 0%** (+£70); **21-28 Jan -20% -> -8%** (+£409: 21-23 Jan £1,067 -> about £1,227; 24-28 Jan about +£249). Min 3 kept (10 Jan min 2 kept). With row 9 (OBA). | PriceLabs 3166592 > DSO | comp-central: **kept P0 on every January stay (-13% to -22%); 4-7 Jan £285 = P0 / -22%; `recommend` raise +19.6%, capped at +9.6%; next 30 47% vs 31%**; market: **4 / 6 / 7 Jan £35-£41 under the 4-BR P25; SJW +1.9 / +0.5 / +1.3** (market asks -8%: stated override, conflict 2); SJW 22-24 Jan weak, 25 / 28 Jan at or below STLY (why -8% on 21-28 Jan) | List **+£839** x 0.765 x 0.467 = **£300** (upper bound) | Corentin | 2027-01-02 |
| 11 | P20 | **a-p20-dec-0212 + a-reyhan-0101 (P20) + a-reyhan-3012 + a-reyhan-1912 + a-reyhan-2011 (P20): DSO 3-5 Jan -15% -> -5% and min 3 -> 2** (202 / 198 / 198 -> **about 226 / 221 / 221**); **6-7 Jan -10% -> -5%** (+£23); **16 Jan: hold +50% at £269, min 1**; **22-23 Jan -10% -> 0% and 24-28 Jan -15% -> 0%** (+£212); **7-11 Feb -15% -> -5%, keep min 3** (+£125); **12-17 Feb -8% -> -2%** (about +£93); 29-31 Jan hold; 20-21 Feb min 2 recognised. Base 330 / 342 / 350: your call (row 47). | PriceLabs 3547481 > DSO / min stay | comp-east: **3-6 Jan card P11 vs £227.67 (n 9); 25-28 Jan £194 = P0 vs £261.67 (n 9); 7-10 Feb £245.67 = -12.6% vs £281**; comp-west: **3-6 Jan P0 / -14.3%; 24-27 Jan P0 / -26.9%; at 0% 24-27 Jan still P11 / -17.5%; `recommend` raise +18.4%**; market: **CW 3-5 Jan +10.4 / +6.6 / +7.7; 3 Jan missed compression £2.9; 16 Jan £269 at P75 (aespa)**; 24 Jan £183, £3 over the floor (conflict 4) | (3-7 Jan £93 + 22-28 Jan £212) x 0.765 x 0.500 + (7-17 Feb £218) x 0.900 x 0.467 = **£208** (upper bound) | Corentin | 2027-01-02 |
| 12 | P04 | **a-p04-dec-0912 + a-reyhan-0101 / a-reyhan-3012 / a-reyhan-1912 / a-reyhan-2012 (P04): DSO 4-14 Jan -> 0%** (11 n £1,116 -> **about £1,363**: 4-7 Jan -20% +£97, 8-9 Jan -15% +£36, 10-12 Jan -20% +£74, 13-14 Jan -15% +£40; includes **14 Jan EAG360**); **18-20 Jan: hold the price** (min stay in row 3); **26-31 Jan: -15% recognised**; **1-17 Feb -10% -> -2%** (£2,274 -> about £2,476); **18-20 Feb -10% -> +5%** (£463 -> **about £540**); **21-28 Feb -10% -> 0%** (£1,065 -> about £1,183). **February and March min 4 -> 3** (P04 rule). | PriceLabs 3562176 > DSO / min stay | comp-east: **4-7 Jan all-in £144.33 vs £185.50 = -22%; 8-11 Jan -22%; 12-15 Jan -19%; market at or below P25; 26-31 Jan -4% to +10%; 8-11 Feb (Cisco Live) -4.8%; 16-20 Feb -13.2%; 23-26 Feb -10.4%; `recommend` raise +5%**; pricelabs M8: **4-7 Jan £97, 32% under P25 (£143)**; market: **14 Jan Barking +10.6, missed £8.1; 18-20 Feb +24.4 / +24.0 / +22.4 (half term + Charli XCX); 26-27 Feb missed £17.0 / £15.0** (conflict 5) | £247 x 0.367 + £397 x 0.183 = **£163 upper bound, Booking.com only** until row 2 | Corentin | 2027-01-02 |
| 13 | P05 | **t-p05-valentine-2211 (day 41) + a-reyhan-3012 / a-reyhan-2812 (P05 February): DSO 2-3 Feb -12% -> 0%** (£679 -> about £771); **11-12 Feb -8% -> 0%** (+£66); **13-14 Feb -8% -> +10%** (395 / 372 -> **about 472 / 445**); **15-25 Feb -8% -> -1%** (+£313). Min 3 kept. | PriceLabs 3166592 > DSO | market: **SJW 11-12 Feb +17.0 / +18.0, 13 / 14 Feb +15.8 / +7.9; England v France 14 Feb (verified); missed compression 14 Feb £13.4 (372 vs F £385.4); P05 £60 under the 4-BR P50 on 13 Feb**; comp-central: **Valentine 12-16 Feb kept P0 / -33% (n 2), wider P17 / -10%; half term P20 / -22%; NL P25-P50 11-25 Feb** | £621 x 0.900 x 0.350 = **£196** (upper bound) | Corentin | 2027-01-04 |
| 14 | P11 P14 | **a-discount-cut (P11) + a-reyhan-0101 / a-reyhan-2312 (P11, P14), gated by row 5: DSO 11-14 Jan -15% -> -5% and min 3 -> 2** (£558 -> about £624); **18-21 Jan -10% -> -2%** (about +£52); **22-23 Jan and 29 Jan-28 Feb -5% -> 0%** (+£272); **24-28 Jan -10% -> 0%** (+£80). **P14 minimum 565 -> 536 (25 Dec): confirm or revert** (special setup: numbers only); login question (25 Dec: two different IP addresses on one login). | PriceLabs 3064196 (+Vrbo copy) > DSO; PriceLabs 3267077 > Min price; PriceLabs account users | comp-central: **11-14 Jan list £209 = kept P43 / -3%; 18-21 Jan P12 / -20%; 24-27 Jan P25 / -16%; February P12-P17; `recommend` fix-listing in January, raise +5% in February**; market: **12 Jan missed compression £14.4 (Masters; Camden +4.1); 24-28 Jan +7.4; 22 Jan-28 Feb +6.8; 7 Feb CNY +11.0** (conflict 3); P14 £536 on 60 of 60 | (£245 Jan) x 0.756 x 0.227 + (£225 Feb) x 0.756 x 0.212 = **£78** (upper bound) | Corentin | 2027-01-02 |
| 15 | EW13 EW19 | **a-eaglewharf-0212 (day 31) + a-reyhan-2112 / a-reyhan-2812 (EW13 Feb): EW13 DSO 8-28 Feb -5% -> 0%** (21 n £4,039 -> **about £4,252**). **EW19 21 Feb-31 Mar -5% and EW13 March -2%: recognised.** Rest of the setup: EW13 3 Jan block confirm; **minimum price 150 -> 165 on both**; end the 20% offer on short stays (your call; keep it on 28+ nights, which land at policy); map 3593000 / 3593001 as P21 / P22. | PriceLabs 3593000 > DSO 8-28 Feb; 3593000 / 3593001 > Min price; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts; `id_map.json` | comp-central: **EW13 February kept P0-P22 / -25% to -31%, wider P33-P49; own pace 65% vs 26%**; NL 1-bed P50-P90, market N1 February -15.1 (why it ranks low and why EW19 is held; conflict 8); channel §6: 28-night cards 0.800 | £213 x 0.720 x 0.627 = **£96** (loose upper bound: the share is the long stay) | Corentin | 2027-01-04 |
| 16 | P12 | **a-p12-hold + t-p12-monthly25-3112 (only if row 4 = continuing).** **6-7 Jan -15% -> 0%** (+£59); **8-9 Jan -10% -> 0%** (+£40); **10-14 Jan -15% -> -5%** (+£95); hold 15-16 Jan -5%; **17-21 Jan -15% -> 0%** (+£134); hold 22-23 Jan; **24-28 Jan -15% -> 0%** (+£137); hold 29-30 Jan; **31 Jan-4 Feb -15% -> -10%** (+£53); hold 5-28 Feb -5%. **Airbnb Monthly 25% -> 20%.** | PriceLabs 2699998 (+Vrbo copy) > DSO; Airbnb 1414703602412646285 > Pricing > Discounts > Monthly | comp-east: **6-9 Jan £181.33 = P0 vs £242.50; 10-13 Jan -20%, P17; 20-23 Jan -22%, 26-29 Jan -25% (P0); 1-4 Feb -6.5%, P40; `recommend` fix-listing**; channel §4: **20 Jan-20 Feb host side £4,446.00 = Monthly 25.0% vs £4,742.40 at 20% (-£296.40)**; pricelabs C2 about +£349 on the 12 rows (conflict 6) | Conditional: £518 x 0.765 x 0.167 = **£66**; **+£296.40 per 31-night Airbnb stay** (none on the books) | Corentin | 2027-01-02 |
| 17 | P13 | **a-reyhan-1612 + a-reyhan-0101 / a-reyhan-3012 / a-reyhan-2012 (P13), twins distinct.** **3-14 Jan: 3064856 -> -8%, 3090701 -> -10%, min 3 -> 2.** **15-23 Jan: 3064856 -> 0%, 3090701 -> -1%.** **24-30 Jan: -8% / -9%.** **31 Jan-4 Feb: -10% / -11%.** **5-12 Feb: hold -8%.** (14-15 Feb in row 20; 13 and 16-28 Feb hold -8%.) Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | market: **SB January +9.0 vs STLY; 10-14 Jan +10.4, 17-21 Jan +13.4, 31 Jan-4 Feb +16.0; OBA -30%**; comp-west: **3064856 3-6 Jan £141.67 = P0 / -25.8% (n 9); 16-19 Jan P17 / -27.4%; 21-24 Jan P0 / -29.8%; 31 Jan-3 Feb P50 / -1.1% at -15%; February P30-P56; fix-listing on every stay** (conflict 1) | £358 x 0.765 x 0.067 + £101 x 0.900 x 0.033 = **£21** (upper bound; one flat, sized on 3064856: +£458 list) | Corentin | 2027-01-02 |
| 18 | P13 | **t-p13-parent-2712 (high): untick "copy to children" for DSOs on 3090701 and give it its own rows**, then set the row 17 values with 3090701 one point lower than 3064856 where they would otherwise match. Also decide the Vrbo P13 copy's parent link. | PriceLabs 3090701 > Date-specific overrides / parent link | pricelabs C1: **10 copy-from-parent rows on 31 Dec**; comp-west: **DSO rows identical on every date 1 Jan-28 Feb; 16 open nights identical (16-30 Jan, 2 Mar); cards identical on 5 stays (21-24 Jan £496 / £496)**; channel §5: 25-28 Jan £471.30 each (fourth day), 85 identical open Smoobu nights; policy `twin_listings` | Not quantified (policy risk: Airbnb may block duplicates; visible on the cards) | Corentin / Reyhan | 2027-01-01 |
| 19 | P13 | **t-p13-monthly25-0512 (high, day 12 on 3090701): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25%. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §5: 3-31 Jan **3064856 -£189.10, 3090701 -£200.50 vs 20%**; 4 Jan-1 Feb -£191.00 / -£201.40 | **About -£189 to -£201 per 28-night stay (one flat; none on the books)** | Corentin | 2027-01-01 |
| 20 | P13 | **t-feb-compression-2312: P13 14-15 Feb +5% (3064856) / +4% (3090701)** (3064856 176 / 174 -> about 201 / 199). P05 13-15 Feb is row 13; P04 18-20 / 26-27 Feb is row 12. | PriceLabs 3064856 / 3090701 > DSO | market §3-§4: **SB 14 / 15 Feb +5.2 / +4.8 (England v France, verified; half-term Monday); 15 Feb half-term missed £3.1 / £3.2**; comp-west: +5% supported | £50 x 0.900 x 0.033 = **£1** (upper bound) | Corentin | 2027-01-04 |
| 21 | P11 SEG P20 P05 | **t-gapfill-2012 + a-reyhan-2112 (P11).** Min stay on the last open nights of a run before a check-in (price unchanged): **P11 13 Jan min 2 / 14 Jan min 1 (or row 14's min 2 on 11-14 Jan); P11 30 Jan min 2 / 31 Jan min 1 (eleventh day); SEG 15 Jan min 2 / 16 Jan min 1 (new); P20 7 Jan, 30 Jan and 21 Feb min 1; P05 11 Jan, 28 Jan and 5 Feb min 1; P05 27 Jan min 3 -> 2.** Not on P04 (policy; 13-14 and 20 Jan), P06 (numbers only; 12, 29, 30 Jan) or P14. Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy unsellable-arrival table (16 nights in the next 30); pricelabs M5 | Not quantified (at most the list of each night: P11 13 / 14 / 30 / 31 Jan £643; SEG 15 / 16 Jan £568; P20 7 / 30 Jan, 21 Feb £702; P05 11 / 27 / 28 Jan, 5 Feb £1,403) | Corentin | 2027-01-02 |
| 22 | Portfolio | **t-pl-push-1811 (high, day 45).** (a) **Ask PriceLabs support** what triggered the 31 Dec 08:15-08:18Z refresh + push on EW13, EW19 and P05 (0 log entries); why P05 refreshed at 16:46:59Z without a push; each listing's scheduled refresh time; whether Sync Now / Refresh All are logged. (b) State the rule: fixed time, within 24 h, or once per calendar day. **Answered today: a DSO save triggers refresh + push within about 15 s** (the 16:45Z wave). **Re-read EW13 / EW19 / P05 after 08:20Z today** (they cross 24 h at 08:15:41 / 08:15:44 / 08:18:06Z). | PriceLabs support; `policy.json`; PriceLabs > listing_data | pricelabs waves (a)-(c), M1, M2, morning wave: none over 24 h at 06:53Z / 07:01Z; sync 0 nights over £2 everywhere checkable | Not quantified (process) | Corentin | 2027-01-01 |
| 23 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; carried) | Corentin | 2027-01-04 |
| 24 | P12 | **t-p12-plcal-3112: DONE (fixed).** PriceLabs refreshed P12 at 31 Dec 16:44:59Z (triggered by the save); **20 Jan-19 Feb open (`booking_status` blank, min 3); next_30 53% -> 20%, next_60 63% -> 10%; PriceLabs = Smoobu £5,928 on the 31 nights** (was £7,017). The cancelled nights are also gone from `prices.csv`. | PriceLabs 2699998 > Calendar (read only) | pricelabs C2; occupancy; channel §4; comp-east headline 4; market §2d | None (closed) | Corentin | 2027-01-01 |
| 25 | EW13 EW19 | **t-ew-longstay-1812: DONE (moot).** The next 28-night windows land exactly on policy: **EW13 8 Feb-8 Mar £4,461.60, 9 Feb-9 Mar £4,480.00, 21 Feb-21 Mar £4,840.00; EW19 21 Feb-21 Mar £4,954.40 host side = 0.800 of Smoobu** (Special offer 20% only). No 0.68 layer on new long stays; nothing left to change for 28+ night EW stays. The booked losses (EW13 -£750.24 exact, EW19 -£1,183.20 est.) are fixed payouts and stay in the a-airbnb-rules ledger. | Airbnb EW listings (read only) | channel §6 (ew1t_* 07:02:55-07:02:58Z, ew2_02-09_03-09 07:02:50Z) | None (closed) | Corentin | 2027-01-01 |
| 26 | SEG | **t-seg-fee-1312: DONE (explained).** The extra £15 on the SEG Airbnb card (£165 vs £150 cleaning) is **"PASS_THROUGH_LINEN_FEE - GBP 15"** in the new booking's Smoobu price details. The decision moves to row 27. | Smoobu reservation price details (read only) | channel §1, §11; comp-central; occupancy | None (closed) | Corentin | 2027-01-01 |
| 27 | SEG | **t-seg-linen-0101 (new, medium): confirm the £15 linen pass-through fee on the SEG Airbnb listing is intended, or remove it.** Airbnb's 15.5% host fee is charged on it too. | Airbnb 1823298025501355473 > Pricing > Fees (linen / pass-through) | channel §1: host fee £165.69 = 15.5% of £1,068.96 (room + cleaning + linen); every SEG card = Smoobu + £165 | £15 per Airbnb stay on the guest total; not quantified on conversion | Corentin | 2027-01-04 |
| 28 | Portfolio | **t-rateleak-vat-3012 (medium; code task, not made):** in `rm/audit.py` `rate_leak`, gross up Booking.com `booked_adr` by 1.2 (or compare ex-VAT with ex-VAT), drop stays Smoobu marks cancelled, **and freeze the reference at the price on the booking date**. Until then read the P04 / P06 / P11 / P20 lines as overstated. | `seeker-estates/revenue/rm/audit.py` | channel §7: **P04 -31.8% with no booking (-26.5% incl. VAT); P06 -46.3% -> -43.0% and P20 -27.0% -> -23.8% "improve" only because `booked_price` fell -£198 / -£113 with the 31 Dec saves; P11 -22.2% = -6.6% incl. VAT** | Not quantified (reporting accuracy) | Corentin | 2027-01-06 |
| 29 | P04 | **a-p04-monthly + t-bcom-minstay-1811.** The P04 21-26 Jan stay (5 n) was priced on the Monthly plan: ask Booking.com why the Monthly plan's 28-night minimum does not bind; confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat; whether Booking.com shows P04 18-20 Jan at min 2. **No Booking.com discount proposed for change.** | Booking.com extranet > Rates & availability > Barking Monthly rate > restrictions; Booking.com support | channel (carried): paid £443.81 = 0.616 of Standard; WAF 07:03:29Z | **About £144 on this stay** (the Monthly -20% part; size only) | Corentin | 2027-01-04 |
| 30 | P12 P11 P04 P20 P06 SEG | **a-p11-bcom-stack + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the **P12 20 Jan-20 Feb cancellation** (who cancelled, fee kept, payout) and the **SEG 3-24 Jan cancellation**; price breakdowns of P11 15-18 Jan (0.655) and P04 21-26 Jan; carried: P20 22-28 Feb (0.754 of Smoobu), SEG 29 Dec-2 Jan (0.713), P06 13-21 Jan, P11 1-7 Feb. **Ask whether the Camden January Visibility Booster is on** (15-18 Jan charged 15.0%, policy records 18%). **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Promotions; Rate plans | channel §10: P11 £64.24 / P04 £60.45 net per £100 Smoobu; WAF 07:03:29Z | Not quantified (size only, policy); P12 payout £0-£3,051.13 at stake (NOT CHECKED) | Corentin | 2027-01-04 |
| 31 | SEG P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 3-6 Jan £280 / £270 / £258** (yesterday's £302 / £291 / £280 are stale after the 31 Dec saves); P06 13-20 Jan. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §1: 0 evidenced (WAF 07:03:29Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2027-01-04 |
| 32 | SEG | **t-seg-bcom-1112.** Read Room 1770470801 rate-plan restrictions (min stay, min stay from arrival, max stay, min advance, CTA / CTD). | Booking.com extranet > Rates & Availability > Room 1770470801 | carried; WAF | Not quantified | Corentin | 2027-01-04 |
| 33 | P20 | **t-p20-guests-1911 (confirm or revert, day 44).** Capacity 6 on Airbnb vs policy max 4. | Airbnb 1791529331262420081 > Guests | comp-west / comp-east: Airbnb capacity 6 | Not quantified | Corentin | 2027-01-04 |
| 34 | P11 P20 P13 P04 P12 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec; P20 base 330 vs policy 350 (rec now 342); P13 base 270 (rec 254 / 258) not in policy; the twins-distinct rule now needs "no copy to children". | `policy.json` | pricelabs C1, M3; comp-west | Not quantified (record) | Corentin | 2027-01-04 |
| 35 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule. Live: 3-5 Jan min 3 (row 11 asks 2); 6-7 Jan min 2; 15-27 Jan min 3; **28 Jan min 3 (31 Dec; 28-30 Jan no longer purchasable)**; 29-30 Jan min 2; 1-6 Feb min 4; **7-11 Feb min 3 (31 Dec; recognised)**; 12-17 Feb min 4; 18-19 Feb min 3; 20-21 Feb min 2; 22-28 Feb min 4. **5-7 Jan, 12-15, 13-15 and 15-18 Feb are not purchasable** while the comps sell them. | `policy.json`; PriceLabs 3547481 | comp-east / comp-west: stays not returned (medians £255.50-£277); pricelabs M5: P20 7 open nights at min 4+ inside two months | Not quantified | Corentin | 2027-01-04 |
| 36 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (twenty-second day); the rec 254 / 258 is not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 15 Jan reason confirms base 270, min 110; 21-24 Jan P0 at 270 with DSOs and OBA -30%; +25.6% vs P50 £215 | Not quantified | Corentin | 2027-01-04 |
| 37 | P06 P13 P20 SEG | **t-p06-review-2711 / t-p13-review-2311 / a-p20-conversion.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)** and **3090701 4.46 (13)**; read P20's sixth review (5.0 from 6); **thank SEG's first reviewer (5.0)**; send review requests after the December / New Year stays (SEG 29 Dec-2 Jan, EW13 to 3 Jan, P04 to 4 Jan, P06 to 4 Jan). | Airbnb > Reviews | comp-central / comp-west / comp-east: comp medians 4.675 / 4.75 / 4.705-4.79; SEG 5.0 (1) new | Not quantified | Corentin | 2027-01-04 |
| 38 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); P20 17-22 Jan (0.850) and P05 18-24 Apr (0.765 = 0.90 x 0.85) show the same 15% layer; Flexible-test comparison overdue. | Airbnb > Reservations | channel (carried) | **£318.33** identified (inside row 8) | Corentin | 2027-01-04 |
| 39 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? P05 18-24 Apr paid 0.765 = 0.90 x 0.85. | Airbnb P05 > Discounts; Smoobu > Channel Manager > Airbnb > 3166592 | channel (carried) | inside row 8 | Corentin | 2027-01-04 |
| 40 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 8, confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 46 of 46 cards fit 0.765 / 0.900 + £150 | About £87 per 5-night stay (carried) | Corentin | 2027-01-04 |
| 41 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy); last-minute 15%: keep and record, or 0%. Apply the answer to whichever P04 Airbnb listing is live after row 2. | Airbnb > P04 listing > Discounts | channel (carried) | **£244.33 realised** (carried) | Corentin | 2027-01-04 |
| 42 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, about 311 days): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M2, M6 | Not quantified (P02 blocked on purpose) | Corentin | 2027-01-04 |
| 43 | Portfolio P20 | **t-comps.** No replacement today. **P20: comp-west uses 1400776055994877540, comp-east 1268820598406826590** as the replacement for the delisted 813089760121939738; agree one (differentiators of 1268820598406826590 NOT READ). P09 49956451 / 52679401 / 1501211872839579235 and P15 1371771992549776701 / 1528442618668335413 unpriced. P04 comp 1561622457725657732 differentiators not read. Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-east; comp-west; comp-central (0 replaced); kpi_pack RGI null | Not quantified | Corentin / comp agents | 2027-01-04 |
| 44 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2027-01-04 |
| 45 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried | **£260.30 at stake (not verified)** | Corentin | 2027-01-04 |
| 46 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2027-01-04 |
| 47 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-reyhan-1312 (P05 base 580 = rec; P04 200 vs 220; P20 330 vs 350, rec now 342), t-p20-delivery, a-amenities, a-tidy (Smoobu clock: today's SEG / P11 records support UTC+1; P06 min 185 vs info pack 200; block authors; SEG / EW not in `id_map`; pagination fault day 36), a-titles, t-p05-0609, t-p13-commission, t-unmapped:** carried questions (see JSON for today's status). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried; occupancy; pricelabs M3, M6, M7 | Not quantified | Corentin | 2027-01-04 |

## Top 5 for today
1. **Barking: block 2-4 Jan on the unsynced 1455 now; a sale made today checks in tomorrow into the in-house stay** (day 63). Then block 14-20 and 21-26 Jan (the Airbnb 15-18 and Booking.com 21-26 stays), find out why the synced 1657 is gone (HTTP 410, day 5), check its stays, relist it if that was a mistake, and unlist 1455 or map it to 3562176.
2. **Reyhan's 31 Dec saves (a-reyhan-0101): 26 deeper cuts, -£1,650, against the comps and your direction. Answer the three that break standing decisions today:** P04 18-20 Jan min 2 (revert = min 3; keep the -10% price), P13 copy-to-children (untick on 3090701; twins identical on 16 nights), P06 -15% under the £185 floor now binding on 6, 7, 25 Jan (revert = min 200, +£121). Set a rule for who may save PriceLabs discounts.
3. **P12: decide the handback today (day 29).** PriceLabs now prices the reopened nights (t-p12-plcal-3112 done), and January sits at P0 on Airbnb. Hand back = block from 6 Jan on all channels incl. Vrbo. Continue = comp-east's reverts (+£518 list) and Airbnb Monthly 25% -> 20% (+£296.40 per 31-night stay). Read the cancellation / payout.
4. **Camden 3-10 Jan block: say who set it and why, and close 3-10 Jan on Vrbo if the PriceLabs copy's "open at £1,155" is real;** confirm Camden stays with us. Then P11 11-14 Jan -5% min 2 (the last Masters nights; clears the £14.4 missed-compression night).
5. **Undo the cuts the comps reject, largest first:** P05 4-11 Jan 0%, 21-28 Jan -8%, February 0% / +10% / -1% (+£1,460 list, EV £495); Scott Ellis January and 31 Jan-13 Feb 0%, base 450 (+£1,191); P20 3-5 Jan -5% min 2, 22-28 Jan 0%, 7-11 Feb -5% (+£523); P04 4-14 Jan 0%, February -2% / +5% / 0% with min 3 (+£644); P13 15-23 Jan 0% / -1% and the rest per row 17 (+£458). In parallel: read the SEG 17-22 Jan Airbnb breakdown (0.648) and the Smoobu Airbnb rules (a-airbnb-rules, day 64, £8,277.52 confirmed), and ask PriceLabs about the OBA (Market Driven on P05 / P20 / P04).

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (channel §1, §4-§6, §8; comp-west 46 of 46 card fits): **0.765** with every night inside 28 days (P05, P06, P12, P13 x2, P20); **0.900** at lead 29+; **0.750 on 28+ night stays at Monthly 25%** (P13 both, P12); **0.720** Scott Ellis and Eagle Wharf short and 7-night stays; **0.800 on 28+ night SEG and EW cards** (policy, no leak; new for EW today); **0.648 paid on the new SEG 17-22 Jan stay** (0.9 x 0.8 x 0.9).
  - **Owner net per £100** (channel §10): Airbnb model £84.50; **the new SEG stay nets £54.76 per £100 of PriceLabs price**, the lowest in the book; Booking.com paid on the latest stays £64.24 (P11) / £60.45 (P04); Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, weekly stays at exactly 0.85 and monthly at 0.80, by 2027-01-15** (rows 8, 16, 19, 23, 38-41).
- **Engine-side and manual discounts (your direction).**
  - **Manual:** Reyhan's 26 new rows of 31 Dec (-£1,650 on open nights) sit on top of the 29 Dec set; none of either set has been confirmed or reverted. **Engine:** OBA "Aggressive" on seven listings (-30% P13 3064856, -20% P04 first week and SEG 4-8 Jan, -15% P11, -10% P20 / P06 / EW13 February); Booking Recency -6% P13, -9% P12. **SEG shows what the Market Driven profile does after a sale (OBA -20% -> +3%).**
  - **KPI:** open-night price lost with no recorded reason. **Target:** only your recorded overrides, Market Driven bands and recency off, by 2027-01-07; **a written rule for who may save PriceLabs discounts and when, with your approval recorded** (rows 3, 7, 9-17).
- **Distribution (the biggest risk in the book).**
  - **P04 has no synced Airbnb listing for a fifth day,** and 1455 sells three booked stays, the first collision tomorrow (rows 1-2). Airbnb was 77.6% of P04's room revenue.
  - **P11 3-10 Jan: an unexplained block, with PriceLabs' Vrbo copy still showing the nights open** (row 5). **P12: 54 nights on sale at P0 with no handback decision** (row 4); P06: 19 reopened nights unconfirmed, floor now binding (row 6).
  - **Unsellable arrivals** (row 21): P11 13, 14, 30, 31 Jan; SEG 15-16 Jan; P20 7 / 30 Jan, 21 Feb; P05 11 Jan, 27-28 Jan, 5 Feb; policy / numbers only: P04 20 Jan (and 13-14 Jan at min 3), P06 12, 29, 30 Jan. **Target: 0 outside policy by 2027-01-07.**
- **Mid-term (28+ nights) pipeline.**
  - **Today's good news:** the next 28-night EW windows land exactly at 0.800 (policy), and SEG 24 Jan-21 Feb is 0.800. **Still at 0.750:** P13 (both) and P12 (Monthly 25%).
  - Open holes for a long stay: **SEG 23 Jan-21 Feb**, P04 4-14 Jan, P11 18-31 Jan and February, P13 3-29 Jan (27 open n), P05 21-28 Jan, EW13 8 Feb-8 Mar, EW19 21 Feb-21 Mar, **P06 4-12 / 21-30 Jan if confirmed**, **P12 6 Jan-4 Feb if continuing**.
  - **Play:** remove the hidden Airbnb layers (row 8), set P13 (and P12 if continuing) Monthly to 20% (rows 16, 19), get Booking.com to enforce the Monthly plan's 28-night minimum (row 29). Add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on SEG, P13 or P04 at 0.80 or better by 2027-01-15. 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.** No Booking.com booking since 29 Dec. Policy keeps the promotions; **the play is the extranet: the P12 20 Jan-20 Feb and SEG 3-24 Jan cancellation payouts, the remaining breakdowns and the Monthly-plan minimum (rows 29-32)**. **Target:** cancellations under 20% by 2027-01-31; every Booking.com stay matched to its documented promotions.
- **Airbnb monitoring** (made 19 Dec-1 Jan vs 5-18 Dec; channel §12): **mapped 5 / 26 n / £314.50 per night vs 5 / 39 / £176.69** (nights -33.3%; per night +78.0% from the P05 April mix). **Excluding P05: £136.28 vs £165.78 per night (-17.8%).** Unmapped SEG 1 / 6 n / £903.96. No drop of more than half in bookings (5 vs 5).
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median. **Today:** SEG kept P0 on every open stay except 23-26 Jan (P20 / -18%), and its first sale landed at wider P18 / -35%; EW13 February kept P0-P22, wider P33-P49 (NL 1-bed P50-P90); EW19 21-28 Feb wider P38-P49 (NL P75-P90+).
  - **Target:** -10% or better by 2027-01-07 (rows 7, 15). **Reviews: SEG has its first (5.0).** Next review chances: the SEG New Year stay (checks out 2 Jan), EW13 (checks out 3 Jan), EW13 4 Jan-8 Feb and EW19 to 21 Feb. **Target 3 reviews each by 2027-01-31.**
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.80 (25) |
  | P13 3090701 / 3064856 | 4.46 (13) / 4.21 (14) | 4.75 (17) |
  | P06 | 4.36 (14) | 4.675 (37) |
  | P04 unsynced 1455 (synced 1657 gone) | 4.69 (26) | 4.83 (30) |
  | **P05** | **4.74 (43)** | 4.50 (17) |
  | **P20** | **5.0 (6)** | 4.79 (19) comp-west / 4.705 (22) comp-east |
  | **Scott Ellis** | **5.0 (1), new** | 4.84 (36) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.815 (36) |

  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **The -0.15 quality cap binds** on P12 and 3064856; 3090701 -0.116; P06 -0.126; P04 1455 -0.056; SEG 0 (one review, applied as 0). **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its reverts stop at 0% (+10% only on 13-14 Feb). **P13, P11 January and P12 (on its real occupancy) read fix-listing: the rating gap and conversion are what the tool says to fix, and deeper cuts do not address them.**
  - **Fixes:** read and answer the recent reviews (row 37); if 1657 cannot come back, map 1455 to keep its 26 reviews at 4.69 (rows 1-2); send review requests after the December / New Year stays.
  - **Target:** P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - P13: twins identical on 16 nights and on five Airbnb stays (row 18); min 3 shuts out 2-night stays like 5-7 Jan and 13-15 Feb (row 17). No lift / view amenity is listed (a-amenities).
  - P20: capacity 6 vs policy 4 (row 33); 12-15 / 13-15 / 15-18 Feb not purchasable at min 4 (row 35); 28-30 Jan no longer purchasable at min 3.
  - SEG: £15 linen pass-through on every card (row 27).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60** (occupancy). Unsellable arrivals are in row 21. P04 February / March min 4 -> 3 (row 12).
  - **P05's April:** at min 5 the only sellable stay around the London Marathon is 24-29 Apr; 24 / 25 Apr £897 / £833 sit over P75. Hold the price.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). **Target:** 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £60.45-£64.24 on the latest Booking.com stays and £54.76 on the new SEG Airbnb stay.
- **Event compression** (market §3-§4).
  - **Missed compression** (verified event + compressed night + our price at or below its fortnight): **£82.3 over 12 unit-nights** (31 Dec £86.5 / 10); **£74.2 over 9 excluding nights below STLY**. Largest: **P04 26 Feb £17.0 and 27 Feb £15.0** (ExCeL motor shows, 100% Optical; row 12 takes 21-28 Feb to 0%), **P11 12 Jan £14.4** (Masters; row 14 takes 11-14 Jan to -5%), **P05 14 Feb £13.4** (row 13), **P04 14 Jan £8.1** (EAG360; row 12), **P20 3 Jan £2.9** (darts final, new; row 11 takes 3-5 Jan to -5%). **Cleared since 31 Dec:** P11 3 Jan (now blocked) and P13 14 Feb.
  - **Half term (same test): £12.4 over 5** (£10.2 over 3 market-backed).
  - **Higher-than-default list (market): about £4,101**, before occupancy and channel factors; **not an expected-revenue figure.** The rows above take more on P05 and SEG, comp-east's set on P04, and less on P13 (£458 on 3064856, not both twins) and P11 12-13 Jan (-5%, not 0%), for the reasons in conflicts 1-5.
  - **Verified event changes today:** **BLOK3 (29 Jan) and Jack Whitehall (30 Jan) at The O2 now verified; 100% Optical (27 Feb-1 Mar) and the Event Production Show (3-4 Mar) verified at ExCeL.** The "London AI Forum" (8-12 Feb) is not at ExCeL and is not used.
  - **Next:** darts final Sun 3 Jan; Masters snooker 10-17 Jan; EAG360 ExCeL 12-14 Jan; aespa O2 16 Jan; Chinese New Year Sun 7 Feb; Cisco Live 8-12 Feb; England v France 14 Feb; **half term 15-19 Feb**; Charli XCX O2 19-20 Feb; ExCeL motor shows and 100% Optical 26 Feb-1 Mar; Event Production Show 3-4 Mar; **TCS London Marathon 24-25 Apr**.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (2-31 Dec, 14 units) | **34.8%** (146 n; 31 Dec 33.8%, 142 n) | at least 68% while ADR rises | 2027-01-31 |
| ADR, last 30 | **£249.09** (31 Dec £245.31) | £205 (met; hold) | 2027-01-31 |
| RevPAR, last 30 | **£86.59** (31 Dec £82.94) | £129 | 2027-01-31 |
| Revenue, last 30 | **£36,367.43** (146 n; roll: 1 Dec out 3 n / £496.27, 31 Dec in 7 n / £2,029.43) | - | - |
| Last 365 (1 Jan-31 Dec 2026) | **2,338 n / £445,322.47** / 49.3%, ADR £190.47, RevPAR £93.85 (31 Dec 2,335 / £444,023.35 / 49.2% / £190.16 / £93.58) | - | - |
| Booked next 30 (Smoobu, occupancy) | **28.7%** (58/202, £11,398.38) handback-aware (31 Dec 30.0%); continuing **27.2% (63/232, £12,427.86)** | each unit at least market + 10 pts | 2027-01-15 |
| Booked next 60 (Smoobu) | **22.0%** (84/382, £16,402.74; 31 Dec 23.0%); continuing **20.1% (89/442, £17,432.22)** | at least market + 10 pts | 2027-01-31 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£196.52 / £56.43**; next 60 £195.27 / £42.94 | RevPAR up with occupancy held | 2027-01-15 |
| Pickup | **0 mapped bookings or cancellations since 31 Dec; unmapped SEG 1 / 6 n / £903.96**; 7-day mapped **5 / 25 n / £5,588.82** (31 Dec 6 / 33 / £6,619.70) | at least 10 bookings a week, net positive | 2027-01-07 |
| P04 forward | **36.7% (11/30)** vs market 14%; no synced Airbnb listing (day 5) | 60%+ | 2027-01-15 |
| P05 forward | **46.7% (14/30)** vs 31% | 65%+ | 2027-01-15 |
| P11 forward | **22.7% (5/22; 16.7% of 30)** vs 31%; pace 30 **-66.4%** (STLY incomplete); 3-10 Jan blocked (author NOT CHECKED) | at least market + 10 pts | 2027-01-15 |
| P13 forward | **6.7% (2/30)** vs 23%; pace **-52.4%**; SB January +9.0 vs STLY | 3-29 Jan at least market + 10 pts | 2027-01-15 |
| P20 forward | **50.0% (15/30)** vs 24%; next 60 46.7% | 60%+ at ADR not below P25 | 2027-01-15 |
| P06 (reopened) | **11/30 = 36.7%** vs 32%; 19 open nights £3,879; **min 185 binds on 3 nights**; 11 nights under £200 (£121); unconfirmed (day 24) | decision recorded | 2027-01-01 |
| P12 (handback decision) | **handback-aware: no inventory; continuing 16.7% (5/30), pace -63.4% (30 d) / -78.5% (90 d)**; PriceLabs re-read (20% / 10%); 54 nights (£10,228) on sale at P0 in January | decision recorded | 2027-01-01 |
| Scott Ellis forward (unmapped) | **23.3% (7/30, £1,305.39)** vs NW8 27%; first January sale at 0.648 | 2-16 Jan sold without a further cut | 2027-01-08 |
| Eagle Wharf forward (unmapped) | **EW13 100% (29/29); EW19 100% (30/30)**; next 28-night cards 0.800 (policy) | next 28+ night stay at 0.80 | 2027-02-08 |
| Lapsed unsold | 31 Dec (NYE): P14 £536. **Tonight (1 Jan) open: P14 £536 (min 4) only** | 0 avoidable | 2027-01-07 |
| 18 Oct raised flats, net since rise | **+114 n / +£28,705.56 continuing; +104 / +£26,663.46 handback-aware** (unchanged); like-for-like +62 / +£17,676.91 and +72 / +£19,719.01; P04 +68 / +£8,169.09; P13 +31 / +£4,992.51; unraised +81 / +£14,615.47 | positive without P05 and reopened P06 | 2027-01-31 |
| Booking.com since 24 Oct | **37 / 20 / 17** (carried; recount NOT CHECKED) + P12 20 Jan-20 Feb and SEG 3-24 Jan cancelled | under 20% cancelled | 2027-01-31 |
| Booking.com paid vs Smoobu (latest stays) | **P04 0.711 (£60.45 net per £100); P11 0.756 (£64.24)** (carried) | size recorded per promotion | 2027-01-07 |
| Booking.com markup applied | **NOT CHECKED (WAF 07:03:29Z); 0 evidenced** | x1.15 on every flat | 2027-01-07 |
| Airbnb hidden layers | **£8,277.52 confirmed / £10,876.38 incl. estimates, day 64; 16 of 17 post-21 Oct bookings below policy** (+£491.04 SEG) | 1.00x before visible discounts; weekly 0.85; monthly 0.80 | 2027-01-15 |
| Airbnb Monthly discount | **25% on both P13 listings (day 12 on 3090701) and on P12** | 20% (policy) | 2027-01-01 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2027-01-07 |
| Manual saves since 31 Dec 00:00Z | **45 entries / 26 new DSO rows (Reyhan, 31 Dec 16:43:53-16:50:12Z), -£1,650 on open nights; none confirmed or reverted** | each confirmed or reverted; approval recorded | 2027-01-01 |
| Engine layers | **OBA Aggressive on P11, P04, P13, P20, P06, EW13, P05; Market Driven SEG; Custom P12; P13 OBA -30%; Recency -6% P13 / -9% P12; unlogged engine SEG +£343, P12 -£290** | £0 where the flat is ahead of its market | 2027-01-07 |
| PriceLabs refresh | **t-pl-push-1811 day 45: none over 24 h at the snapshot; 16:45Z wave = saves; 08:15Z wave trigger NOT CHECKED; EW13 / EW19 / P05 cross 24 h at 08:15-08:18Z today** | rule decided; trigger explained; 3 clean mornings | 2027-01-07 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights over £2 anywhere checkable** (incl. all 31 reopened P12 nights); 3090701 / SEG / EW / P03 unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 16 open nights (16-30 Jan, 2 Mar); DSO rows identical to 28 Feb; identical Airbnb cards 25-28 Jan (£471.30) and on five stays** | always different (policy) | 2027-01-01 |
| Unsellable nights (next 60) | **0 orphans; 15 unsellable arrivals outside policy / numbers-only nights** (P11 13, 14, 30, 31 Jan; SEG 15, 16 Jan; P20 7 / 30 Jan, 21 Feb; P05 11 / 27 / 28 Jan, 5 Feb) (+ P04 20 Jan policy; P06 12, 29, 30 Jan numbers only) | 0 outside policy | 2027-01-07 |
| Barking listing risk | **Synced 1657 gone (HTTP 410, day 5); unsynced 1455 sells booked 2-3 Jan (collision tomorrow), 15-17 Jan and 21-25 Jan (day 63)** | one synced P04 Airbnb listing; 0 booked nights on sale | 2027-01-01 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2027-01-07 |
| Missed compression | **£82.3 / 12 unit-nights** (£74.2 / 9 market-backed); half term £12.4 / 5 (£10.2 / 3) | under 5 nights and under £30 | 2027-01-15 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2027-01-15; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.84; P20 5.0 (6); SEG 5.0 (1); EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2027-01-31 |

## Data gaps (get the data)
1. **P11 3-10 Jan block:** who created it (31 Dec 17:39 (Smoobu)) and why: NOT CHECKED (Smoobu has no author field; no label or notice). Whether Vrbo sells 3-10 Jan (PriceLabs' Vrbo copy shows it open): NOT CHECKED (Vrbo 403). Source: you / Reyhan; Smoobu record history; Vrbo > P11 > Calendar (row 5).
2. **Reyhan's 31 Dec saves:** whether you approved any of them, and whether they responded to the SEG sale and the P11 block (about 6 minutes later on the UTC+1 reading): NOT CHECKED. Which of the overlapping P11 rows wins (22 Jan-28 Feb -5% vs 24-28 Jan -10%): taken as the later save, NOT CHECKED. Source: you / Reyhan; PriceLabs 3064196 > DSO (rows 3, 14).
3. **P04 Airbnb:** why 1657859794156786222 returns HTTP 410 and whether the in-house (to 4 Jan) and 15-18 Jan reservations are intact on Airbnb: NOT CHECKED. 1455's checkout step was not run, so bookability is NOT VERIFIED; its own bookings (not in Smoobu): NOT CHECKED. Source: Airbnb hosting dashboard > Listings and Reservations; Smoobu > Channel Manager (rows 1-2).
4. **SEG 17-22 Jan:** the Airbnb price breakdown (which layers make 0.648) and the SEG Smoobu Airbnb rules: NOT CHECKED. When SEG's OBA became Market Driven: NOT CHECKED. Source: Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > 3588993; PriceLabs support (rows 8, 9).
5. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 07:03:29Z; not retried, not bypassed). Unverified: Standard vs Smoobu (+15%), plan minimums, rate-plan restrictions (Room 1770470801), the P11 15-18 Jan and P04 21-26 Jan stacks, the Camden January Visibility Booster, P04 18-20 Jan at min 2, and the P12 20 Jan-20 Feb / SEG 3-24 Jan cancellation fees and payouts. Source: Booking.com extranet (rows 29-32).
6. **Push triggers:** the 31 Dec 08:15-08:18Z wave on EW13, EW19 and P05 (no log entry), P05's 16:46:59Z refresh with no push, and whether EW13 / EW19 / P05 pushed after 08:15Z today: NOT CHECKED. Source: PriceLabs support; listing_data after 08:20Z (row 22).
7. **OBA:** why it holds -30% on P13 3064856 and -20% on the P04 / SEG first week in markets above STLY; why the twins differ on 15 Jan; which occupancy it reads (the P11 block counted as occupied). `reason` reads cover a few nights per listing. Source: PriceLabs support; `get_listing_prices` with `reason` (row 9).
8. **P12:** the cancellation fee / payout (NOT CHECKED); comp-east's and pricelabs' OBA reads differ on the reopened nights (-5% vs -10%, by lead band). Source: Booking.com extranet; PriceLabs 2699998 > Customizations (rows 4, 16, 30).
9. **Reyhan's March rows** (P04, SEG and EW13 -2%; EW19 -5% to 31 Mar) are outside the 60-night price files and comp windows: effect NOT CHECKED.
10. **Smoobu blocks:** who made the EW13 3 Jan "Blocked channel" record (27 Dec 10:15 (Smoobu)) and why: NOT CHECKED. **Smoobu clock:** today's records support UTC+1 (inference); not confirmed by Smoobu (a-tidy).
11. **Other authors not in the data:** who changed 3090701 Monthly 20% -> 25%; whether anyone besides Reyhan uses the PriceLabs login (31 Dec: one IP address on one login). Source: Airbnb host activity; PriceLabs account users / you (rows 14, 19).
12. **Vrbo** (refused by the network, 403), **Agoda** (not live) and **Direct** (no URL): NOT CHECKED. Whether the P11 / P12 / P13 Vrbo copies are live on Vrbo: NOT CHECKED.
13. **Comps:** thin samples (P05 Valentine kept n 2; P04 18-21 Jan n 5; P20 16 Jan 1-night band n 2; P13 15-18 Jan n 4). **P20's replacement comp differs between comp-east (1268820598406826590, differentiators NOT READ) and comp-west (1400776055994877540).** P09 / P15 comps unpriced. Booking.com comps NOT CHECKED.
14. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace is usable only for P11, P12 (continuing) and P13, where STLY is incomplete.
15. **Events:** WebSearch summaries of official domains, not full page reads.
16. **Window coverage:** `prices.csv` starts 2 Jan in the overlap; the 180-night floor / ceiling share is NOT CHECKED (60-night files); no SEG / 3090701 / EW / P11 March prices.
17. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped).
18. **Process note:** no write, sync or refresh was made anywhere, and this strategy step made no call to PriceLabs, Smoobu or any OTA. Every PriceLabs call went one per message except one slip: **comp-east sent the group-level and account-level `get_user_logs` reads in one message** (both read-only, 0 entries). Booking.com hit a bot check (not bypassed); Vrbo is refused by the network.

```json
{
 "scoreboard": {
  "note": "Last 30 = 2-31 Dec (kpi_pack); forward from Smoobu 1 Jan (occupancy); handback-aware unless stated; unmapped SEG / EW excluded",
  "items": [
   {
    "label": "Occupancy, last 30 (2-31 Dec, 14 units)",
    "value": "34.8% (146 n; 31 Dec 33.8%, 142 n)"
   },
   {
    "label": "ADR, last 30",
    "value": "£249.09 (31 Dec £245.31)"
   },
   {
    "label": "RevPAR, last 30",
    "value": "£86.59 (31 Dec £82.94)"
   },
   {
    "label": "Revenue, last 30",
    "value": "£36,367.43 (146 n; roll: 1 Dec out 3 n / £496.27, 31 Dec in 7 n / £2,029.43)"
   },
   {
    "label": "Last 365 (1 Jan-31 Dec 2026)",
    "value": "2,338 n / £445,322.47 / 49.3%, ADR £190.47, RevPAR £93.85 (31 Dec 2,335 / £444,023.35 / 49.2% / £190.16 / £93.58)"
   },
   {
    "label": "Booked next 30 (Smoobu, occupancy)",
    "value": "28.7% (58/202, £11,398.38) handback-aware (31 Dec 30.0%); continuing 27.2% (63/232, £12,427.86)"
   },
   {
    "label": "Booked next 60 (Smoobu)",
    "value": "22.0% (84/382, £16,402.74; 31 Dec 23.0%); continuing 20.1% (89/442, £17,432.22)"
   },
   {
    "label": "Forward ADR / RevPAR on the books (next 30, handback-aware)",
    "value": "£196.52 / £56.43; next 60 £195.27 / £42.94"
   },
   {
    "label": "Pickup",
    "value": "0 mapped bookings or cancellations since 31 Dec; unmapped SEG 1 / 6 n / £903.96; 7-day mapped 5 / 25 n / £5,588.82 (31 Dec 6 / 33 / £6,619.70)"
   },
   {
    "label": "P04 forward",
    "value": "36.7% (11/30) vs market 14%; no synced Airbnb listing (day 5)"
   },
   {
    "label": "P05 forward",
    "value": "46.7% (14/30) vs 31%"
   },
   {
    "label": "P11 forward",
    "value": "22.7% (5/22; 16.7% of 30) vs 31%; pace 30 -66.4% (STLY incomplete); 3-10 Jan blocked (author NOT CHECKED)"
   },
   {
    "label": "P13 forward",
    "value": "6.7% (2/30) vs 23%; pace -52.4%; SB January +9.0 vs STLY"
   },
   {
    "label": "P20 forward",
    "value": "50.0% (15/30) vs 24%; next 60 46.7%"
   },
   {
    "label": "P06 (reopened)",
    "value": "11/30 = 36.7% vs 32%; 19 open nights £3,879; min 185 binds on 3 nights; 11 nights under £200 (£121); unconfirmed (day 24)"
   },
   {
    "label": "P12 (handback decision)",
    "value": "handback-aware: no inventory; continuing 16.7% (5/30), pace -63.4% (30 d) / -78.5% (90 d); PriceLabs re-read (20% / 10%); 54 nights (£10,228) on sale at P0 in January"
   },
   {
    "label": "Scott Ellis forward (unmapped)",
    "value": "23.3% (7/30, £1,305.39) vs NW8 27%; first January sale at 0.648"
   },
   {
    "label": "Eagle Wharf forward (unmapped)",
    "value": "EW13 100% (29/29); EW19 100% (30/30); next 28-night cards 0.800 (policy)"
   },
   {
    "label": "Lapsed unsold",
    "value": "31 Dec (NYE): P14 £536. Tonight (1 Jan) open: P14 £536 (min 4) only"
   },
   {
    "label": "18 Oct raised flats, net since rise",
    "value": "+114 n / +£28,705.56 continuing; +104 / +£26,663.46 handback-aware (unchanged); like-for-like +62 / +£17,676.91 and +72 / +£19,719.01; P04 +68 / +£8,169.09; P13 +31 / +£4,992.51; unraised +81 / +£14,615.47"
   },
   {
    "label": "Booking.com since 24 Oct",
    "value": "37 / 20 / 17 (carried; recount NOT CHECKED) + P12 20 Jan-20 Feb and SEG 3-24 Jan cancelled"
   },
   {
    "label": "Booking.com paid vs Smoobu (latest stays)",
    "value": "P04 0.711 (£60.45 net per £100); P11 0.756 (£64.24) (carried)"
   },
   {
    "label": "Booking.com markup applied",
    "value": "NOT CHECKED (WAF 07:03:29Z); 0 evidenced"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£8,277.52 confirmed / £10,876.38 incl. estimates, day 64; 16 of 17 post-21 Oct bookings below policy (+£491.04 SEG)"
   },
   {
    "label": "Airbnb Monthly discount",
    "value": "25% on both P13 listings (day 12 on 3090701) and on P12"
   },
   {
    "label": "Airbnb gaps beyond the public card",
    "value": "£1,637.68 (partly estimates; carried)"
   },
   {
    "label": "Manual saves since 31 Dec 00:00Z",
    "value": "45 entries / 26 new DSO rows (Reyhan, 31 Dec 16:43:53-16:50:12Z), -£1,650 on open nights; none confirmed or reverted"
   },
   {
    "label": "Engine layers",
    "value": "OBA Aggressive on P11, P04, P13, P20, P06, EW13, P05; Market Driven SEG; Custom P12; P13 OBA -30%; Recency -6% P13 / -9% P12; unlogged engine SEG +£343, P12 -£290"
   },
   {
    "label": "PriceLabs refresh",
    "value": "t-pl-push-1811 day 45: none over 24 h at the snapshot; 16:45Z wave = saves; 08:15Z wave trigger NOT CHECKED; EW13 / EW19 / P05 cross 24 h at 08:15-08:18Z today"
   },
   {
    "label": "PriceLabs = Smoobu (mapped open nights)",
    "value": "0 nights over £2 anywhere checkable (incl. all 31 reopened P12 nights); 3090701 / SEG / EW / P03 unverifiable"
   },
   {
    "label": "P13 twins distinct",
    "value": "Identical on 16 open nights (16-30 Jan, 2 Mar); DSO rows identical to 28 Feb; identical Airbnb cards 25-28 Jan (£471.30) and on five stays"
   },
   {
    "label": "Unsellable nights (next 60)",
    "value": "0 orphans; 15 unsellable arrivals outside policy / numbers-only nights (P11 13, 14, 30, 31 Jan; SEG 15, 16 Jan; P20 7 / 30 Jan, 21 Feb; P05 11 / 27 / 28 Jan, 5 Feb) (+ P04 20 Jan policy; P06 12, 29, 30 Jan numbers only)"
   },
   {
    "label": "Barking listing risk",
    "value": "Synced 1657 gone (HTTP 410, day 5); unsynced 1455 sells booked 2-3 Jan (collision tomorrow), 15-17 Jan and 21-25 Jan (day 63)"
   },
   {
    "label": "Unmapped live listings",
    "value": "3 (Scott Ellis; Eagle Wharf 13 / 19)"
   },
   {
    "label": "Missed compression",
    "value": "£82.3 / 12 unit-nights (£74.2 / 9 market-backed); half term £12.4 / 5 (£10.2 / 3)"
   },
   {
    "label": "RGI",
    "value": "UNKNOWN (no comp occupancy; kpi_pack RGI null)"
   },
   {
    "label": "Rating (Airbnb, 9+ reviews)",
    "value": "4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.84; P20 5.0 (6); SEG 5.0 (1); EW 0 reviews"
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
   "title": "Carried (row 47): before Agoda goes live, size its commission against the Booking.com net (£60.45-£64.24 per £100 Smoobu) and the new SEG Airbnb net (£54.76 per £100)",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 64 (row 8): ledger £8,277.52 confirmed / £10,876.38 incl. estimates; 16 of 17 below policy; new SEG 17-22 Jan stay at 0.648 (0.9 x 0.8 x 0.9, -£491.04); read its breakdown first, then the Smoobu Default pricing rules",
   "gbp": 8277.52
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Carried (row 47): free Airbnb fixes (lift P13 / P04 / P12; view / balcony)",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Row 30: P12 20 Jan-20 Feb and SEG 3-24 Jan cancellation fee / payout still NOT CHECKED (WAF 07:03:29Z)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Carried (row 47): deadline passed (20 Nov); no decision recorded",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Row 14: no PriceLabs cut removed; P11 deepened on 31 Dec. P11 11-14 Jan -15% -> -5% min 2; 18-21 Jan -2%; 22 Jan-28 Feb 0% (+£470 list, EV £78); gated on the block (row 5)",
   "gbp": 78
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 31 (row 15): EW13 3 Jan block confirm; EW13 8-28 Feb -5% -> 0% (+£213 list, EV £96); EW19 21 Feb-31 Mar -5% recognised; floor 150 -> 165; offer on short stays; mapping",
   "gbp": 96
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Carried (row 47): extra-guest fee setup unanswered",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Row 12: P04 4-14 Jan -> 0% (4-7 Jan now -20%, £97 a night, 32% under P25); 18-20 Jan hold price; 1-17 Feb -2%; 18-20 Feb +5%; 21-28 Feb 0%; Feb / Mar min 4 -> 3 (+£644 list, EV £163, Booking.com only)",
   "gbp": 163
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Row 29: P04 21-26 Jan on the Monthly plan (about £144 from the Monthly -20%): ask why the 28-night minimum does not bind",
   "gbp": 144
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Row 39: visible 12% early booking and 10% long stay on P05: yours or 0%?",
   "gbp": null
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 24 (row 6): reopening unconfirmed; Reyhan's 31 Dec -15% on 4-7 / 24-28 Jan (-£179); min 185 now binds on 6, 7, 25 Jan; 11 nights under £200 (+£121 at £200); confirm or revert; numbers only",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 30: read the P12 / SEG cancellations and the P11 15-18 Jan (0.655) and P04 21-26 Jan breakdowns; ask whether the Camden January Booster is on",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 29 (row 4): decide today; PriceLabs re-read the cancellation; 54 open nights (£10,228) on sale at P0 in January after Reyhan's five -15% rows; hand back = block from 6 Jan incl. Vrbo",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Row 16 (only if continuing): comp-east's reverts 6 Jan-4 Feb (+£518 list, conditional EV £66) plus Airbnb Monthly 25% -> 20%",
   "gbp": 66
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 36: keep base 270 on both twins and record it (twenty-second day; rec 254 / 258 not supported)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Row 34: record darts_override_24oct scope, P20 base 330 vs 350 (rec 342), P13 base 270, twins distinct = no copy to children",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Row 37: P20 5.0 (6) vs 4.79 / 4.705; read the sixth review; capacity 6 vs policy 4 (row 33)",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 11: P20 3-5 Jan -15% -> -5% min 2; 6-7 Jan -5%; 16 Jan hold +50%; 22-28 Jan 0%; 7-11 Feb -5% (min 3 recognised); 12-17 Feb -2% (+£523 list, EV £208)",
   "gbp": 208
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Row 47: P05 base 580 = rec (record); P04 200 vs 220; P20 330 vs 350, rec now 342: your call",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Row 17: P13 twins distinct: 3-14 Jan -8% / -10% min 2; 15-23 Jan 0% / -1%; 24-30 Jan -8% / -9%; 31 Jan-4 Feb -10% / -11%; Feb hold -8% (+£458 list on 3064856, EV £21)",
   "gbp": 21
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Rows 11-12: P04 / P20 rows resized today over the 31 Dec saves",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Row 11: P20 rows resized today (3-5 Jan -5% min 2; 22-28 Jan 0%)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Rows 10, 12, 17: P05 / P04 / P13 rows as sized today; none reverted",
   "gbp": null
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Rows 15, 21: EW13 February 0%; P11 30 Jan min 2 / 31 Jan min 1 (eleventh day)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2312",
   "status": "open",
   "prop": "P12 SEG EW13 P20 P06 P11",
   "priority": "high",
   "title": "Row 14: P14 minimum 565 -> 536: confirm or revert (numbers only); P11 rows resized",
   "gbp": null
  },
  {
   "id": "a-reyhan-2812",
   "status": "open",
   "prop": "P05 P06 P20 SEG EW13",
   "priority": "high",
   "title": "Rows 7, 10, 13, 15: P05 / SEG / EW13 rows as sized today",
   "gbp": null
  },
  {
   "id": "a-reyhan-3012",
   "status": "open",
   "prop": "P05 SEG P13 P06 P04 P20 EW13 EW19",
   "priority": "critical",
   "title": "Row 3: the 29 Dec rows not replaced on 31 Dec stay open (P06 min 185 now binds; P05 January / February; P04 February; P20 3-7 / 15-23 Jan; P13 Fri-Sat / February; SEG February / March; EW); confirm or revert",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 47: Smoobu clock: today's SEG / P11 records support UTC+1 (inference); P06 min 185 vs info pack 200; block authors; SEG / EW not in id_map; pagination fault day 36",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Carried (row 47): title fixes unanswered",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Row 38: the extra-15% layer (P20 27 Dec-3 Jan £318.33; P20 17-22 Jan 0.850; P05 18-24 Apr 0.765); Flexible-test comparison overdue",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Row 30: Booking.com breakdowns still unread (WAF)",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "Row 31: screenshot Standard: SEG 3-6 Jan expected £280 / £270 / £258; 0 evidenced (WAF)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Row 29: confirm NR 3 / Weekly 7 / Monthly 28 minimums on every flat; whether Booking.com shows P04 18-20 Jan at min 2",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Carried (row 47): commission on cleaning unanswered",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 43: no replacement today; P20 replacement differs (comp-east 1268820598406826590 vs comp-west 1400776055994877540); enable Competitor Listings for RGI",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "done",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "DONE (moot, row 25): next 28-night EW windows land at exactly 0.800 of Smoobu (EW13 8 Feb-8 Mar £4,461.60; EW19 21 Feb-21 Mar £4,954.40); no 0.68 layer on new long stays; booked losses stay in the a-airbnb-rules ledger",
   "gbp": null
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "Row 20: P13 14-15 Feb +5% / +4%; P05 / P04 / P20 February inside rows 11-13",
   "gbp": 1
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Row 21: unsellable arrivals incl. new P11 13 Jan and SEG 15-16 Jan; P11 30-31 Jan (eleventh day); P20 7 / 30 Jan, 21 Feb; P05 11 / 27 / 28 Jan, 5 Feb",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Row 42: P02 Vrbo copy last push 24 Feb 2026 (about 311 days): keep or remove",
   "gbp": null
  },
  {
   "id": "t-p04-1657gone-2812",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 5 (row 2): 1657 HTTP 410 (channel 07:03:11Z; comp-east 06:58:00Z / 06:58:02Z), 0 of 192 searches; find why, check stays, relist, confirm the Smoobu link",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 63 (row 1): 1455 sells booked 2-3 Jan (check-in TOMORROW into the in-house stay), 15-17 Jan and 21-25 Jan at identical totals (£451.77 / £543.57 / £828.90); block 2-4 Jan now, then 14-20 and 21-26 Jan",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Row 41: Weekly 18% -> 15% (policy) on whichever P04 Airbnb listing is live after row 2",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Carried (row 47)",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Row 23: check the P05 / P20 / P06 / EW19 Airbnb breakdowns (£1,637.68 beyond the cards, partly estimates)",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Row 39: P05 long-stay 10% from 5 nights: yours or 0%?",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 41 (row 13): P05 2-3 Feb 0%; 11-12 Feb 0%; 13-14 Feb +10%; 15-25 Feb -1% (+£621 list, EV £196)",
   "gbp": 196
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Row 37: read and answer the reviews behind P06 4.36 (14) vs 4.675",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 5: more pressing: an unexplained Smoobu block on 3-10 Jan; confirm Camden is not going back to its owner and record it in policy.json",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 46: payout on the cancelled 9-14 Dec stay (£863.61 at stake)",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 44: 9-14 Dec reservation price for 12-13 Dec and any modification charge (about £345-£521 at stake, estimate)",
   "gbp": null
  },
  {
   "id": "t-p12-monthly25-3112",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Row 16 (only if continuing): Airbnb Monthly 25% -> 20% (+£296.40 per 31-night stay; 20 Jan-20 Feb host side £4,446.00 vs £4,742.40)",
   "gbp": 296.4
  },
  {
   "id": "t-p12-plcal-3112",
   "status": "done",
   "prop": "P12",
   "priority": "high",
   "title": "DONE (fixed, row 24): refresh 31 Dec 16:44:59Z reopened 20 Jan-19 Feb; next_30 20%, next_60 10%; PriceLabs = Smoobu £5,928 on the 31 nights",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 45: Airbnb transaction history for P13 28 Nov-1 Dec (£260.30 at stake, not verified)",
   "gbp": 260.3
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Carried (row 47)",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Row 40: long stay 10% on 5+ nights on both twins: keep and record, or 0%",
   "gbp": 87
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 19 (day 12 on 3090701): both P13 listings Monthly 25% -> 20% (-£189.10 / -£200.50 per 3-31 Jan stay)",
   "gbp": 189.1
  },
  {
   "id": "t-p13-parent-2712",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 18: not done and worse: 10 more copy-from-parent rows on 31 Dec; twins identical on 16 open nights (16-30 Jan, 2 Mar); untick copy to children on 3090701",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Row 37: read and answer the reviews behind 3064856 4.21 (14) / 3090701 4.46 (13) vs 4.75",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Carried (row 47)",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 33 (day 44): Airbnb capacity 6 vs policy 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 35: state the P20 min-stay rule; 28-30 Jan no longer purchasable (min 3); 12-15 / 13-15 / 15-18 Feb not purchasable at min 4; 7-11 Feb min 3 recognised",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Row 9: OBA profiles read (Aggressive on P11, P04, P13, P20, P06, EW13, P05; Market Driven SEG; Custom P12); OBA Market Driven on P05 / P20 / P04 first; ask PriceLabs why",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 45 (row 22): 16:45Z wave = save-triggered (answered); 08:15Z wave (EW13, EW19, P05) trigger NOT CHECKED; none over 24 h at the snapshot; re-read after 08:20Z",
   "gbp": null
  },
  {
   "id": "t-rateleak-vat-3012",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 28: code task: gross up Booking.com ADR by 1.2, drop cancelled stays, freeze the reference at the booking-date price",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Row 32: read Room 1770470801 rate-plan restrictions (WAF)",
   "gbp": null
  },
  {
   "id": "t-seg-cancel-2712",
   "status": "open",
   "prop": "SEG",
   "priority": "critical",
   "title": "Row 7: first January sale (17-22 Jan); OBA -20% -> +3%; SEG January and 31 Jan-13 Feb 0%, 14-28 Feb keep -6%, base hold 450 (+£1,191 list, EV £187)",
   "gbp": 187
  },
  {
   "id": "t-seg-fee-1312",
   "status": "done",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "DONE (explained, row 26): the extra £15 is PASS_THROUGH_LINEN_FEE - GBP 15 in the booking's Smoobu price details; decision moved to t-seg-linen-0101",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Carried (row 47): P15-P19 second accounts not connected",
   "gbp": null
  },
  {
   "id": "a-reyhan-0101",
   "status": "open",
   "prop": "P12 P11 P13 P06 P20 P04 SEG",
   "priority": "critical",
   "title": "NEW (row 3): Reyhan's 26 DSO rows (45 entries) of 31 Dec 16:43:53-16:50:12Z, -£1,650 on open nights; confirm or revert; today the three that break standing decisions: P04 18-20 Jan min 2, P13 copy to children, P06 -15% under min 185",
   "gbp": 1650
  },
  {
   "id": "t-p11-block-0101",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "NEW (row 5): P11 3-10 Jan Smoobu 'Blocked channel' (31 Dec 17:39 (Smoobu)); author and reason NOT CHECKED; PriceLabs Vrbo copy still shows 3-10 Jan open at £1,155: confirm Vrbo is closed",
   "gbp": null
  },
  {
   "id": "t-seg-linen-0101",
   "status": "open",
   "prop": "SEG (3588993, unmapped)",
   "priority": "medium",
   "title": "NEW (row 27): confirm the £15 PASS_THROUGH_LINEN_FEE on the SEG Airbnb listing is intended, or remove it",
   "gbp": 15
  }
 ],
 "finds": [
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12 P11 P13 P06 P20 P04 SEG",
   "title": "Reyhan saved 26 new DSO rows (plus 19 copies) on 31 Dec 16:43:53-16:50:12Z (one IP address on one login, web): Sun-Thu weeknights mostly -15% min 3 on P12 (6-7, 10-14, 17-21, 24-28 Jan, 31 Jan-4 ...",
   "evidence": "get_user_logs listing 2026-12-31 (45 entries; group/account 0); get_listing_date_overrides 3562176; raw/prices_*.json 31 Dec vs 1 Jan | Reyhan saved 26 new DSO rows (plus 19 copies) on 31 Dec 16:43:53-16:50:12Z (one IP address on one login, web): Sun-Thu weeknights mostly -15% min 3 on P12 (6-7, 10-14, 17-21, 24-28 Jan, 31 Jan-4 Feb), P13 (3-7, 10-14, 17-21, 24-28 Jan, 31 Jan-4 Feb, copied to 3090701 and Vrbo), SEG (3-7, 10-14, 24-28 Jan, 31 Jan-4 Feb), P06 (4-7, 24-28 Jan), P20 (24-28 Jan, 7-11 Feb), P04 (4-7 Jan -20%, 10-12 Jan -20%, 18-20 Jan -10% min 2), P11 (11-14 Jan -15%, 18-21 and 24-28 Jan -10%, 22 Jan-28 Feb -5%). -£1,650 list on logged open nights. Confirm or revert, for Corentin: P04 18-20 Jan min 2 re-saved against the P04 3-night rule (£150/£150/£153); P13 copy-to-children makes the twins identical on 16 nights (16-30 Jan, 2 Mar) against policy; P06 (intentional block, reopening undecided) now 3/19 nights at £185 (6, 7, 25 Jan) and 11 under £200 (£121 short); all rows deepen PriceLabs discounts against the open proposals"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "t-p12-plcal-3112 fixed: the 31 Dec 16:44:59Z refresh (triggered by the saves) re-opened 20 Jan-19 Feb; next_30 53%->20%, next_60 63%->10%. PriceLabs and Smoobu both now hold £5,928 on the 31 ...",
   "evidence": "raw/prices_2699998.json; prices.csv; get_listing_prices reason 22-25 Jan; get_customizations 2699998; listing_data; market.csv 2026-12-31 | t-p12-plcal-3112 fixed: the 31 Dec 16:44:59Z refresh (triggered by the saves) re-opened 20 Jan-19 Feb; next_30 53%->20%, next_60 63%->10%. PriceLabs and Smoobu both now hold £5,928 on the 31 nights (avg £191.23; £147-£231) vs £7,017 in Smoobu yesterday (-£1,089, -15.5%). Vs 2-bed market P50 206 the average is -7.2%; 7 nights under P25 £163 (20-21, 24-28 Jan). OBA cut them: Custom profile -10%, booking recency -9%, plus DSO -5% (22-23 Jan) or the new -15% (24-25 Jan: £220 -> £153, 0.70x). 12 of the 31 nights carry the new -15% rows (£1,976; about +£349 without them, estimate). Unlogged -£290 on 14 other nights (15-16 Jan -£30/-£39). No handback or hold decision recorded; the rows imply continuing"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Proposals not applied: 1455/1657 not in PriceLabs (P04 no channel_listing_details; 2-3, 15-17, 21-25 Jan Booked); P06 min still 185; P04 18-20 Jan min 2 re-saved, not reverted; cuts not undone but ...",
   "evidence": "get_user_logs; get_customizations; listings.csv; listing_data | Proposals not applied: 1455/1657 not in PriceLabs (P04 no channel_listing_details; 2-3, 15-17, 21-25 Jan Booked); P06 min still 185; P04 18-20 Jan min 2 re-saved, not reverted; cuts not undone but deepened on SEG/P04/P20/P13 (P05, EW13 untouched); OBA Market Driven not set on P05/P20/P04 (all Aggressive); P11 3-14 Jan -10% -> -5% not applied (11-14 Jan now -15%, 3-10 Jan Blocked); t-p13-parent-2712 not applied (5 more copied rows)"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "SEG P11 P04 P13 P20 P06 EW13 P05 P12",
   "title": "OBA profiles now: Aggressive on P11, P04, P13 3064856 (+ booking recency default), P20, P06, EW13, P05; Market Driven on SEG (whether it changed since 30 Dec NOT CHECKED); Custom on P12. Live ...",
   "evidence": "get_customizations x9; get_listing_prices reason | OBA profiles now: Aggressive on P11, P04, P13 3064856 (+ booking recency default), P20, P06, EW13, P05; Market Driven on SEG (whether it changed since 30 Dec NOT CHECKED); Custom on P12. Live steps: SEG 16 Jan +3% (was -20% on 5 Jan yesterday), P11 11 Jan -15% (was -20%), P12 22-25 Jan -10%"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P11 SEG",
   "title": "Neighbours: P11 3-10 Jan Blocked (author NOT CHECKED); 11-14 Jan held at £133/£141/£141/£143 (£558) because OBA eased -20% -> -15% while Reyhan's DSO deepened -10% -> -15%; min 2 -> 3; 18-31 Jan ...",
   "evidence": "raw/prices_3064196.json, prices_3588993.json; reason P11 11 Jan, SEG 16 Jan | Neighbours: P11 3-10 Jan Blocked (author NOT CHECKED); 11-14 Jan held at £133/£141/£141/£143 (£558) because OBA eased -20% -> -15% while Reyhan's DSO deepened -10% -> -15%; min 2 -> 3; 18-31 Jan -£5 to -£14 a night from the new rows. SEG 17-22 Jan Booked (booked 31 Dec, ADR £150.66 = £903.96 vs £1,400 listed on 31 Dec); PriceLabs raised 16 Jan £250->£320, 23 Jan £266->£340, 29-30 Jan +£75/+£72 and 24-28 Jan +£39 to +£45 even under the new -15% row (OBA now +3%); SEG net +£259 on open nights"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Push waves: 31 Dec 16:44:59-16:53:16Z were save-triggered (each listing refreshed 13-17 s after its own last save, pushed 1 s later; Vrbo copies followed). 31 Dec 08:15-08:18Z (EW13, EW19, P05): ...",
   "evidence": "listing_data 31 Dec/1 Jan; get_user_logs; raw/prices_*.json | Push waves: 31 Dec 16:44:59-16:53:16Z were save-triggered (each listing refreshed 13-17 s after its own last save, pushed 1 s later; Vrbo copies followed). 31 Dec 08:15-08:18Z (EW13, EW19, P05): no log entry, not saves; trigger NOT CHECKED. P05 refreshed 16:46:59Z with no save and no push (last push 08:18:06Z). Unlogged engine moves: SEG +£343, P12 -£290, P03 -£131 (intentional block), P13 -£106/-£99 (3064856 15 Jan £152->£132), EW19 -£67, P05 -£52, P04 +£13, P20 +£12, EW13 -£9"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Sync: 0 open nights over £2 on every checkable listing (P12 56 incl. all 31 re-opened, P11 42, P13 59, P05 40, P14 60, P06 19, P20 33, P04 50). Freshness: none over 24 h at 06:53Z or at the 07:01Z ...",
   "evidence": "prices.csv; listing_data; listings.csv | Sync: 0 open nights over £2 on every checkable listing (P12 56 incl. all 31 re-opened, P11 42, P13 59, P05 40, P14 60, P06 19, P20 33, P04 50). Freshness: none over 24 h at 06:53Z or at the 07:01Z read; EW13 / EW19 / P05 cross 24 h at 08:15:41 / 08:15:44 / 08:18:06Z today. P02 Vrbo about 311 d (intentional block). push_enabled True on all 23"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Floor: P14 60/60 at £536 (special setup); P06 3/19 at £185; none at max. Avg open 2-31 Jan vs P50 (31 Dec market.csv): P06 -51.5%, P11 -47.0%, P05 -43.0%, P13 -36.8%/-33.2%, SEG -33.3%, P04 -31.0% ...",
   "evidence": "raw; listings.csv; data/snapshots/2026-12-31/market.csv; kpi_pack bounds | Floor: P14 60/60 at £536 (special setup); P06 3/19 at £185; none at max. Avg open 2-31 Jan vs P50 (31 Dec market.csv): P06 -51.5%, P11 -47.0%, P05 -43.0%, P13 -36.8%/-33.2%, SEG -33.3%, P04 -31.0% (4-7 Jan £97, 32% under P25), P12 -19.1%, P20 -16.7%. Base vs P50: EW +69.5%, P12 +45.1%, P20 +32.5%, P13 +25.6%, SEG +15.7%, P04 +14.3%, P05 +2.8%, P11 -1.4%, P06 -15.2%. P20 rec base 335 -> 342"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P04 P20 P06 P05 P11 SEG",
   "title": "Unsellable arrivals: P04 20 Jan £153 min 2; P20 7 Jan, 30 Jan, 21 Feb min 2; P06 12 Jan min 2, 29/30 Jan min 3; P05 11 Jan, 27/28 Jan, 5 Feb; P11 13/14 Jan min 3 (new), 30/31 Jan; SEG 15/16 Jan ...",
   "evidence": "raw/prices_*.json 2027-01-01 | Unsellable arrivals: P04 20 Jan £153 min 2; P20 7 Jan, 30 Jan, 21 Feb min 2; P06 12 Jan min 2, 29/30 Jan min 3; P05 11 Jan, 27/28 Jan, 5 Feb; P11 13/14 Jan min 3 (new), 30/31 Jan; SEG 15/16 Jan min 3 (new, before the booking). P12 19 Jan cleared. Min stay changes: P11 11-14 Jan, P12 10-14 / 17-21 Jan 2 -> 3, P20 7-11 Feb 4 -> 3. Min 4+ inside 2 months: P04 28, P14 26, SEG 12, P20 7, P05 3, EW19 2"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P02 P11 P12 P13 _unmatched SEG EW13 EW19 P15-P19 P04 P03",
   "title": "Hygiene: 23 listings, push on; P02 Vrbo stale; Vrbo copies receive copied DSOs and push separately; the Vrbo P11 copy shows 43%/20% vs 100%/47% on 3064196, so it does not carry the 3-10 Jan block ...",
   "evidence": "listing_data; data/id_map.json; build/properties.py | Hygiene: 23 listings, push on; P02 Vrbo stale; Vrbo copies receive copied DSOs and push separately; the Vrbo P11 copy shows 43%/20% vs 100%/47% on 3064196, so it does not carry the 3-10 Jan block (live on Vrbo NOT CHECKED); 3090701 DSO child; EW13/EW19 same coordinates; P03 via Channex; 3 _unmatched and 7 pricelabs_other ids absent; SEG/EW13/EW19 not in id_map; P15-P19 no listing; 1455 day 63 and 1657 not in PriceLabs. Info pack (3 Nov) out of date: P06 min 185 vs 200, P14 536 vs 400 (special), P04 base 200 vs 220"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "SEG (3588993, unmapped)",
   "title": "New Airbnb booking 17-23 Jan (6 n, 17-22 Jan), created 31 Dec 17:37 Smoobu clock (lead 17): Smoobu price £1,068.96 = host fee £165.69 (15.5%, on room + cleaning + linen) + payout £903.27, incl. ...",
   "evidence": "Smoobu reservations modifiedFrom 31 Dec and all-reservations diff 2027-01-01T06:57:18Z; data/snapshots/2027-01-01/raw/prices_3588993.json (refresh 31 Dec 16:50:28Z); data/snapshots/2026-12-31 Smoobu rates 06:57:56Z | New Airbnb booking 17-23 Jan (6 n, 17-22 Jan), created 31 Dec 17:37 Smoobu clock (lead 17): Smoobu price £1,068.96 = host fee £165.69 (15.5%, on room + cleaning + linen) + payout £903.27, incl. £150 cleaning and a £15 PASS_THROUGH_LINEN_FEE; room £903.96 (£150.66/n = PriceLabs ADR) = 0.648 of PriceLabs booked_price £1,395 = 0.9 x 0.8 x 0.9 exactly; -£491.04 vs policy (6 n, no stay discount), -£212.04 beyond the kept 20% Special offer, -£100.44 vs the 0.720 card pattern; the second 0.9 fits a Smoobu 5+ night -10% rule (inference; breakdown NOT CHECKED). a-airbnb-rules ledger day 64: £8,277.52 confirmed / £10,876.38 incl. estimates; 16 of 17 post-21 Oct Airbnb bookings below policy"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Unsynced Airbnb 1455876748739910219 (HTTP 200 07:03:13Z) still sells booked nights at prices identical to the penny to 31 Dec, incl. cleaning, 2 and 4 search guests: 2-4 Jan £451.77 (check-in ...",
   "evidence": "airbnb.co.uk p04t2_*/p04t4_* 2027-01-01T07:00:13Z-07:01:03Z, p04x_* 07:01:06Z-07:01:11Z; /rooms/1657859794156786222 HTTP 410 07:03:11Z; /rooms/1455876748739910219 HTTP 200 07:03:13Z; Smoobu rates 06:57:17Z; data/snapshots/2027-01-01/channel_checks.csv | Unsynced Airbnb 1455876748739910219 (HTTP 200 07:03:13Z) still sells booked nights at prices identical to the penny to 31 Dec, incl. cleaning, 2 and 4 search guests: 2-4 Jan £451.77 (check-in TOMORROW while the in-house stay runs to 4 Jan), 2-5 £599.41, 3-5 £419.64, 15-18 £543.57, 14-17 £542.80, 15-17 £402.81, 16-18 £404.34, Booking.com 21-26 £828.90, 21-24 £548.92, 22-25 £547.39, 23-26 £543.56, 24-27 £541.27; still sells 2-night stays vs min 3; checkout not run = NOT VERIFIED. Synced 1657859794156786222 still HTTP 410 (07:03:11Z, day 5) and in 0 of 23 P04 searches. Block 2-4 Jan on 1455 now, then 14-20 and 21-26 Jan"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P11",
   "title": "3-10 Jan is a Smoobu 'Blocked channel' block (arrival 3 Jan, departure 11 Jan, £0), created 31 Dec 17:39 Smoobu clock; who/why NOT CHECKED. Closed in Smoobu rates and in PriceLabs 3064196, but ...",
   "evidence": "Smoobu reservations modifiedFrom 31 Dec 2027-01-01T06:57:18Z; Smoobu rates 06:57:17Z; PriceLabs get_listing_prices _units_0001_7fd3a4c7-bb3d-42f3-8f6c-8571115a102f (vrbo) 2-15 Jan; airbnb.co.uk p11_* 07:01:41Z-07:01:52Z, /rooms/1571116366722196727 HTTP 410 07:03:20Z | 3-10 Jan is a Smoobu 'Blocked channel' block (arrival 3 Jan, departure 11 Jan, £0), created 31 Dec 17:39 Smoobu clock; who/why NOT CHECKED. Closed in Smoobu rates and in PriceLabs 3064196, but PriceLabs' P11 Vrbo copy shows 3-10 Jan open (occupancy 0) at £140/£135/£145/£140/£150/£150/£155/£140 (£1,155), refreshed 31 Dec 16:46:29Z and pushed 16:47:27Z; Vrbo live NOT CHECKED (proxy 403); Airbnb id unconfirmed (candidate 1571116366722196727 HTTP 410); Booking.com NOT CHECKED (WAF). Confirm/block 3-10 Jan on Vrbo"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P12",
   "title": "PriceLabs re-read the cancellation (t-p12-plcal-3112 fixed): 20 Jan-19 Feb open, PriceLabs = Smoobu £5,928 (was £7,017), £153-£231, min 3; nothing blocks P12 after 6 Jan (handback day 29). Airbnb ...",
   "evidence": "data/snapshots/2027-01-01/raw/prices_2699998.json (refresh 31 Dec 16:44:59Z); Smoobu rates 2027-01-01T06:57:17Z; airbnb.co.uk p12_* 07:01:55Z-07:02:12Z | PriceLabs re-read the cancellation (t-p12-plcal-3112 fixed): 20 Jan-19 Feb open, PriceLabs = Smoobu £5,928 (was £7,017), £153-£231, min 3; nothing blocks P12 after 6 Jan (handback day 29). Airbnb 1414703602412646285 still applies Monthly 25.0%: 20 Jan-20 Feb -£1,482.00 on £5,928, host side £4,446.00 vs policy £4,742.40 (-£296.40); 28 n -£262.60; short cards 0.765; 1-8 Feb 0.765 with Weekly 15%; Booking.com NOT CHECKED (WAF)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Both Airbnb listings still Monthly 25% (day 12 on 3090701): 3-31 Jan host side £2,836.50 (3064856, -£189.10) / £3,007.50 (3090701, -£200.50) vs policy 20%; identical cards 25-28 Jan £471.30 each ...",
   "evidence": "airbnb.co.uk p13n_01-03_01-31 2027-01-01T07:02:15Z, p13n_01-04_02-01 07:02:17Z, p13n_01-25_01-28 07:02:23Z; Smoobu rates 06:57:17Z | Both Airbnb listings still Monthly 25% (day 12 on 3090701): 3-31 Jan host side £2,836.50 (3064856, -£189.10) / £3,007.50 (3090701, -£200.50) vs policy 20%; identical cards 25-28 Jan £471.30 each (fourth day); 85 open Smoobu nights priced identically on both twins (16-30 Jan and 70 from 1 Mar)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG (3588993, unmapped)",
   "title": "January short / 7-night Airbnb cards still exactly 0.720 of Smoobu (3-10 Jan £1,177.20 vs £1,635; 10-17 Jan £1,150.56 vs £1,598; 23-27 Jan £809.28 vs £1,124); 24 Jan-21 Feb (28 n) host side ...",
   "evidence": "airbnb.co.uk se4_* 2027-01-01T07:01:14Z-07:01:38Z; Smoobu rates 06:57:17Z vs 2026-12-31T06:57:56Z | January short / 7-night Airbnb cards still exactly 0.720 of Smoobu (3-10 Jan £1,177.20 vs £1,635; 10-17 Jan £1,150.56 vs £1,598; 23-27 Jan £809.28 vs £1,124); 24 Jan-21 Feb (28 n) host side £6,060.00 = policy 0.800; 17-20 / 20-23 Jan correctly not returned; after the 31 Dec 16:50:29Z push 16 Jan rose £250->£320 and 23-30 Jan +£39-£75; Booking.com expected Standard 3-6 Jan £280/£270/£258 NOT CHECKED (WAF)"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "EW13 / EW19 (unmapped)",
   "title": "Next 28-night windows now tested: EW13 8 Feb-8 Mar £4,461.60, 9 Feb-9 Mar £4,480.00, 21 Feb-21 Mar £4,840.00 and EW19 21 Feb-21 Mar £4,954.40 host side = exactly 0.800 of Smoobu (Special offer 20% ...",
   "evidence": "airbnb.co.uk ew1t_* 2027-01-01T07:02:55Z-07:02:58Z, ew2_02-09_03-09 07:02:50Z; Smoobu rates 06:57:17Z | Next 28-night windows now tested: EW13 8 Feb-8 Mar £4,461.60, 9 Feb-9 Mar £4,480.00, 21 Feb-21 Mar £4,840.00 and EW19 21 Feb-21 Mar £4,954.40 host side = exactly 0.800 of Smoobu (Special offer 20% only; Airbnb adds its own savings): no 0.68 layer on new long stays; booked losses EW13 -£750.24 exact / EW19 -£1,183.20 est. stand; 2-guest searches for 8 and 21 Feb did not return the flats, 1-guest searches did"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P04 (min stay)",
   "title": "18-20 Jan still min 2 in Smoobu at £150/£150/£153 (31 Dec £158/£158/£162), re-saved 31 Dec as -10% min 2, against policy P04 min 3; confirm or revert to Corentin",
   "evidence": "Smoobu rates 2027-01-01T06:57:17Z; reports/2027-01-01/sections/pricelabs.md | 18-20 Jan still min 2 in Smoobu at £150/£150/£153 (31 Dec £158/£158/£162), re-saved 31 Dec as -10% min 2, against policy P04 min 3; confirm or revert to Corentin"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "SEG (fee)",
   "title": "t-seg-fee-1312 explained: the extra £15 on the SEG Airbnb card (£165 vs £150 cleaning) is a 'PASS_THROUGH_LINEN_FEE - GBP 15' line in the new booking's Smoobu price details; confirm it is intended ...",
   "evidence": "Smoobu reservations 2027-01-01T06:57:18Z; airbnb.co.uk se4_* cards (Smoobu + £165) | t-seg-fee-1312 explained: the extra £15 on the SEG Airbnb card (£165 vs £150 cleaning) is a 'PASS_THROUGH_LINEN_FEE - GBP 15' line in the new booking's Smoobu price details; confirm it is intended or remove it in Airbnb SEG fees"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio (rate_leak_next_30)",
   "title": "No real change: P04 -29.5% -> -31.8% (roll dropped 1 Jan near parity; booked_price -£21; -26.5% incl. VAT); P05 -15.2% -> -18.4% (roll: 1 Jan out, 30 Jan in; booked_price -£147); P06 -46.3% -> ...",
   "evidence": "reports/2026-12-31 and 2027-01-01 kpi_pack.json; data/snapshots/2026-12-31 and 2027-01-01 prices.csv and reservations.csv | No real change: P04 -29.5% -> -31.8% (roll dropped 1 Jan near parity; booked_price -£21; -26.5% incl. VAT); P05 -15.2% -> -18.4% (roll: 1 Jan out, 30 Jan in; booked_price -£147); P06 -46.3% -> -43.0% and P20 -27.0% -> -23.8% 'improve' only because booked_price fell (-£198 / -£113) with no booking; P11 -22.2% (-6.6% incl. VAT); P12 cancelled nights now gone from prices.csv"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio (Airbnb bookings 14 d)",
   "title": "Made 19 Dec-1 Jan vs 5-18 Dec: mapped 5 / 26 n / £8,176.96 / £314.50 per night vs 5 / 39 / £6,891.00 / £176.69 (nights -33.3%, per night +78.0% from P05 April mix; excl. P05 £136.28 vs £165.78, ...",
   "evidence": "data/snapshots/2027-01-01/reservations.csv; Smoobu all reservations 2027-01-01T06:57:18Z | Made 19 Dec-1 Jan vs 5-18 Dec: mapped 5 / 26 n / £8,176.96 / £314.50 per night vs 5 / 39 / £6,891.00 / £176.69 (nights -33.3%, per night +78.0% from P05 April mix; excl. P05 £136.28 vs £165.78, -17.8%); SEG +1 / 6 / £903.96 / £150.66; all incl. unmapped 6 / 32 / £9,080.92 vs 9 / 137 / £19,658.32; prior window lost 4 Dec P05 and EW13 bookings to the roll"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio (channel_economics)",
   "title": "Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100; warnings empty); paid Airbnb SEG nets £54.76 per £100 PriceLabs, paid Booking.com £60.45-£64.24; Direct not the ...",
   "evidence": "reports/2027-01-01/kpi_pack.json; rm/config.py CHANNELS; Smoobu rates 2027-01-01T06:57:17Z vs data/snapshots/2027-01-01/raw/prices_*.json | Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100; warnings empty); paid Airbnb SEG nets £54.76 per £100 PriceLabs, paid Booking.com £60.45-£64.24; Direct not the cheapest; Smoobu = PriceLabs on every open night of all 18 apartments; Vrbo +8% / Direct -10% unconfirmed defaults"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "Day 63: the unsynced Airbnb copy 1455876748739910219 is still bookable over all three booked stays, at totals identical to 31 Dec. The in-house Airbnb stay runs 27 Dec-4 Jan (last night 3 Jan), so ...",
   "evidence": "Airbnb public search, 0.15 km box, 4 adults, 1 Jan 06:57:20-06:57:54Z; reservations.csv 1 Jan | Day 63: the unsynced Airbnb copy 1455876748739910219 is still bookable over all three booked stays, at totals identical to 31 Dec. The in-house Airbnb stay runs 27 Dec-4 Jan (last night 3 Jan), so a booking of 2-4 Jan made tonight would arrive TOMORROW into an occupied flat. Cards: 2-4 Jan £452 (06:57:20Z), 2-5 £600, 3-5 £420; booked 15-17 Jan: 15-18 £544 (06:57:32Z), 15-17 £403, 16-18 £405; Booking.com 21-26 Jan stay: 21-26 £829 (06:57:40Z), 21-23 £405, 22-24 £408, 23-26 £544, 24-26 £399. Block 1455 today on 2-4, 14-20 and 21-26 Jan."
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "Day 5: the synced Airbnb listing 1657859794156786222 is still gone (HTTP 410 at 06:58:00Z and 06:58:02Z; absent from 25 targeted and 144 wide searches). PriceLabs 3562176 prices reach Booking.com ...",
   "evidence": "Airbnb room page and searches, 1 Jan | Day 5: the synced Airbnb listing 1657859794156786222 is still gone (HTTP 410 at 06:58:00Z and 06:58:02Z; absent from 25 targeted and 144 wide searches). PriceLabs 3562176 prices reach Booking.com only."
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P12",
   "title": "Day 29. PriceLabs re-read the calendar (refresh 31 Dec 16:44:59Z; t-p12-plcal-3112 fixed: next_30 20%, next_60 10%). With Reyhan's five new -15% min-3 blocks (31 Dec 16:43:53-16:44:42Z), plus OBA ...",
   "evidence": "get_user_logs; get_listing_date_overrides; get_listing_prices reason 15 Jan; listing_data and prices.csv 1 Jan; comp-east Airbnb comp set (7 comps) | Day 29. PriceLabs re-read the calendar (refresh 31 Dec 16:44:59Z; t-p12-plcal-3112 fixed: next_30 20%, next_60 10%). With Reyhan's five new -15% min-3 blocks (31 Dec 16:43:53-16:44:42Z), plus OBA -5% and Booking Recency -9%, the reopened January nights now sit at P0 on Airbnb: 20-23 Jan £174.67, 26-29 Jan £169 vs a £225 comp median (-22% / -25%, under the quality line). 6-16 Jan is -17% to -27%; February is inside the line. The 54 open nights fell from £11,956 to £10,228. If handing back, block from 6 Jan before a cheap booking commits the flat again. If continuing: 6-7 Jan -15% -> 0% (+£59), 8-9 Jan -10% -> 0% (+£40), 10-14 Jan -15% -> -5% (+£95), 17-21 and 24-28 Jan -15% -> 0% (+£134 / +£137), 31 Jan-4 Feb -15% -> -10% (+£53); about +£518 in total. recommend = fix-listing (behind market at P27), not a cut."
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "Reyhan made 4 new P04 saves on 31 Dec 16:48:44-16:49:20Z, all from one IP address on one login: 4-7 Jan -15% then -20%; 10-12 Jan -20%; 18-20 Jan -10% with min 2 re-saved. The 16:49:34Z push was ...",
   "evidence": "get_user_logs; get_listing_date_overrides; get_listing_prices reason 4 Jan; comp-east Airbnb comp set (7 comps); prices.csv 1 Jan; policy.json price_changes 24 Oct | Reyhan made 4 new P04 saves on 31 Dec 16:48:44-16:49:20Z, all from one IP address on one login: 4-7 Jan -15% then -20%; 10-12 Jan -20%; 18-20 Jan -10% with min 2 re-saved. The 16:49:34Z push was save-triggered. 4-14 Jan all-in is now -13% to -22% vs the comp median (market at or below P25, OBA -20% underneath): revert 4-14 Jan to 0% (+£247). 18-20 Jan: the price is supported (+11.6% vs £177.67 after a comp rose £16), but min 2 breaks the P04 3-night standing minimum, so Corentin should confirm or revert it. Other calls: 26-31 Jan -15% supported; 1-17 Feb -> -2% (+£202, incl. Cisco Live 8-11 Feb -4.8%); 18-20 Feb -> +5% (+£77); 21-28 Feb -> 0% (+£118)."
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P20",
   "title": "Reyhan made 2 new P20 saves on 31 Dec: 24-28 Jan -15% min 3 (16:48:12Z) and 7-11 Feb -15% min 3 (16:48:23Z; min was 4). 25-28 Jan card £201.33 -> £194 = P0 vs £261.67 (n 9); 28-30 Jan no longer ...",
   "evidence": "get_user_logs; get_listing_date_overrides; listing_data 1 Jan; comp-east Airbnb comp set (12 comps); neighbourhood market 1 Jan | Reyhan made 2 new P20 saves on 31 Dec: 24-28 Jan -15% min 3 (16:48:12Z) and 7-11 Feb -15% min 3 (16:48:23Z; min was 4). 25-28 Jan card £201.33 -> £194 = P0 vs £261.67 (n 9); 28-30 Jan no longer purchasable. 7-10 Feb is now purchasable at £245.67 = -12.6% vs £281. Calls: 3-5 Jan -15% -> -5% (+£70); 6-7 Jan -> -5% (+£23); 16 Jan +50% -> 0% min 1 (-£89, £180 floor; card £356, market P75); 22-28 Jan -> 0% (+£212); 7-11 Feb -> -5% keeping min 3 (+£125); 12-17 Feb -8% -> 0% (+£124). Recommended base 335 -> 342 vs base 330: recommend says raise (+29% / +31% vs market at P22); the base is Corentin's call (a-reyhan-1312)."
  },
  {
   "agent": "comp-west",
   "severity": "critical",
   "ref": "P13",
   "title": "Reyhan saved 45 listing DSOs on 31 Dec 16:43:53-16:50:12Z (one login, one IP address; group / account logs empty). On P13 3064856 (copied to 3090701 and the Vrbo child in the same second) every ...",
   "evidence": "get_user_logs listing / group / account 31 Dec-1 Jan; get_listing_date_overrides 3064856 / 3090701; prices.csv 31 Dec / 1 Jan; pl_kpis.csv 1 Jan; Airbnb searches 1 Jan 06:57-07:00Z; comps.csv 1 Jan | Reyhan saved 45 listing DSOs on 31 Dec 16:43:53-16:50:12Z (one login, one IP address; group / account logs empty). On P13 3064856 (copied to 3090701 and the Vrbo child in the same second) every Sun-Thu night from 3 Jan to 4 Feb is now -15% min 3: 3-7, 10-14, 17-21 and 24-28 Jan and 31 Jan-4 Feb (was -10%; 1-4 Feb was -8%). Fri/Sat stay at -10%, and 5-28 Feb at -8%. PriceLabs fell 5-8% on those nights (3 Jan 128 -> 120, 21 Jan 154 -> 144). The comps reject it: the same-id market is flat or up (21 of 29 stays flat, 7 +1% to +4%, one -2.1%). 20 of 23 January cards are now 10-44% under the median: 3064856 3-6 Jan £141.67 = P0 / -25.8% (n 9); both twins 21-24 Jan £165.33 = P0 / -29.8%; 24-27 Jan P22 / -25.1%. recommend (next_60 5% vs 19%) = fix-listing 0% everywhere, never lower. Calls: 3-14 Jan -> -8% (3064856) / -10% (3090701) with min 3 -> 2; 15-20 Jan -> -4% / -5%; 21-23 Jan -> 0% / -1%; 24-30 Jan -> -8%; 31 Jan-4 Feb -15% -> -10%; February hold -8%. EV £29 (estimate, next_30 10%). Confirm or revert (a-reyhan-3012 / a-reyhan-1612)"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "The twins are still identical, and the 31 Dec saves made it worse (t-p13-parent-2712 not done): the new rows were copied from 3064856 to 3090701 again (add_custom_pricing_from_parent), so the DSO ...",
   "evidence": "get_user_logs listing 31 Dec; get_listing_date_overrides 3064856 / 3090701; get_listing_prices 3064856 and 3090701 2027-01-15 reason=true; prices.csv 1 Jan; Airbnb searches 1 Jan | The twins are still identical, and the 31 Dec saves made it worse (t-p13-parent-2712 not done): the new rows were copied from 3064856 to 3090701 again (add_custom_pricing_from_parent), so the DSO rows match on every date 1 Jan-28 Feb. 16 open nights carry the same PriceLabs price (16-30 Jan plus 2 Mar), and the Airbnb cards are identical on 5 stays (16-19, 21-24, 25-28, 26-29, 27-30 Jan; e.g. 21-24 Jan £496 / £496). The only split is OBA: on 15 Jan, 3064856 has OBA -30% and 3090701 -20% (both seasonality -19%, demand +2%, Booking Recency -6%, DSO -10%, base 270, min 110), giving 132 vs 151. 3064856 fell 152 -> 132 overnight"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "31 Dec 16:48Z saves on P20: 24-28 Jan -10% (28 Jan none) -> -15% min 3, and 7-11 Feb -8% min 4 -> -15% min 3. The 24 Jan reason: uncustomized 239 (seasonality -25%, demand -3%), then OBA -10% -> ...",
   "evidence": "get_user_logs listing 31 Dec; get_listing_date_overrides 3547481; get_listing_prices 3547481 2027-01-24 reason=true; prices.csv 31 Dec / 1 Jan; pl_kpis.csv 1 Jan; Airbnb searches 1 Jan; comps.csv 1 Jan | 31 Dec 16:48Z saves on P20: 24-28 Jan -10% (28 Jan none) -> -15% min 3, and 7-11 Feb -8% min 4 -> -15% min 3. The 24 Jan reason: uncustomized 239 (seasonality -25%, demand -3%), then OBA -10% -> 215, then DSO -15% -> 183, £3 over the £180 minimum (base 330). Airbnb 24-27 Jan £574 = P0 / -26.9% vs £261.67 (n 9, same-id flat); 25-28 and 26-29 Jan P0 / -26%. 7-10 Feb £245.67 = P40 / -9.5%. recommend (48% vs 17%) = raise +18.4%. Calls: 3-5 Jan -15% -> 0% min 3 -> 2 (3-6 Jan P0 / -14.3% -> about P50 / -3.0%; check-in in 2 days); 6-7 Jan -10% -> -5%; 22-28 Jan -> 0% (24-27 Jan still P11 / -17.5% at 0%); 7-11 Feb -15% -> -2%, keeping the new min 3 (7-10 Feb P50 / +1.5%); 12-17 Feb -8% -> -2%; hold 16 Jan +50% min 1 (£356, P38 of the 1-night sample, median £443) and 29-31 Jan (P80). EV £248 (estimate, upper bound). Confirm or revert (a-reyhan-3012 / a-p20-dec-0212)"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P13 P20",
   "title": "The comp sets are stable: all 23 kept comps and our 3 listings returned HTTP 200 (06:58:46-06:59:00Z), with no rating, review-count or capacity change. Each comp was returned on 7-37 of 41 stays. ...",
   "evidence": "Airbnb listing pages and searches 1 Jan | The comp sets are stable: all 23 kept comps and our 3 listings returned HTTP 200 (06:58:46-06:59:00Z), with no rating, review-count or capacity change. Each comp was returned on 7-37 of 41 stays. No replacement today. 1400776055994877540 (added 31 Dec) was returned on 34 of 41 stays. Comp medians: P13 4.75 from 17 reviews (ours 4.46 (13) / 4.21 (14)); P20 4.79 from 19 (ours 5.0 (6))"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P02 P03",
   "title": "There was no save on P02 or P03 since 31 Dec 06:00Z. Their pushes (P02 1 Jan 00:12Z, P03 04:10Z) were engine-only. P02 is below the 1-BR P25 on 15 of 60 dates, and P03 below the 3-BR P25 on 58 of ...",
   "evidence": "get_user_logs 31 Dec-1 Jan; get_listing_neighborhood_market P02 / P03; prices.csv 1 Jan | There was no save on P02 or P03 since 31 Dec 06:00Z. Their pushes (P02 1 Jan 00:12Z, P03 04:10Z) were engine-only. P02 is below the 1-BR P25 on 15 of 60 dates, and P03 below the 3-BR P25 on 58 of 60 (n 28). Both are intentional blocks (0 of 60 open). Numbers only, no move"
  },
  {
   "agent": "comp-central",
   "severity": "critical",
   "ref": "P11",
   "title": "31 Dec 16:45Z saves (Reyhan, one IP address on one login) deepened P11: 11-14 Jan -10% -> -15% and min 2 -> 3, 18-21 Jan -10%, 24-28 Jan -10%, 22 Jan-28 Feb -5%. 3-10 Jan is now a Smoobu block ...",
   "evidence": "get_user_logs listing 31 Dec-1 Jan; get_listing_prices P11 11 Jan reason; Smoobu GET reservations/rates 1 Jan; Airbnb search 1 Jan 06:59-07:12Z; NL P11 1 Jan | 31 Dec 16:45Z saves (Reyhan, one IP address on one login) deepened P11: 11-14 Jan -10% -> -15% and min 2 -> 3, 18-21 Jan -10%, 24-28 Jan -10%, 22 Jan-28 Feb -5%. 3-10 Jan is now a Smoobu block (created 31 Dec 17:39 Smoobu time; who/why NOT CHECKED), so 11-14 Jan is the only Masters stock left: 4-night gap, list £209 = kept P43 / -3% (comps cut Masters 10%), NL under P25. recommend fix-listing in January (booked-only 23% vs 31%), raise +5% in February. Confirm or revert: about +£449 list (11-14 Jan to -10%, the rest to 0%), min 3 -> 2 on 11-14 Jan."
  },
  {
   "agent": "comp-central",
   "severity": "critical",
   "ref": "SEG",
   "title": "New Airbnb stay 17-23 Jan (6 n, created 31 Dec 17:37 Smoobu time): £1,068.96 total = £178.16/n incl. cleaning = wider P18 / -35% vs comps for the same dates; room about £150.66/n = 0.646 of the 31 ...",
   "evidence": "Smoobu GET reservations 1 Jan (non-guest fields); get_listing_prices SEG 23-24 Jan reason; get_user_logs; Airbnb search; NL SEG 1 Jan | New Airbnb stay 17-23 Jan (6 n, created 31 Dec 17:37 Smoobu time): £1,068.96 total = £178.16/n incl. cleaning = wider P18 / -35% vs comps for the same dates; room about £150.66/n = 0.646 of the 31 Dec list (estimate). Its price lines are labelled 'Cancellation Host Fee / Payout' on a 'modification of booking' record: confirm the stay is live. The booking moved OBA -20% -> +3%, but the 31 Dec -15% saves on 3-7, 10-14, 24-28 Jan and 31 Jan-4 Feb cut those windows. 24 January nights still open (£6,225), kept P0 on all but 23-26 Jan. recommend now raise +5% (next 30 27% vs 27%). Confirm or revert: -15% -> -8% / -6%, +£401."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "No save since 29 Dec; the 16:46:59Z refresh was engine only (-£51 on 40 open nights). Kept P0 on every January stay (-13% to -22%), Valentine 12-16 Feb kept P0 / -33% (wider P17 / -10%), NL 11-25 ...",
   "evidence": "get_user_logs; Smoobu GET rates 1 Jan vs 31 Dec; Airbnb search; NL P05 1 Jan | No save since 29 Dec; the 16:46:59Z refresh was engine only (-£51 on 40 open nights). Kept P0 on every January stay (-13% to -22%), Valentine 12-16 Feb kept P0 / -33% (wider P17 / -10%), NL 11-25 Feb P25-P50 with market 24-29% vs STLY 8-16% on 11-14 Feb; next 30 47% vs 31%; recommend raise (q +0.096). Calls unchanged (estimates): revert the 29 Dec cuts about +£402; supported January about +£1,098; Valentine about +£537."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P06",
   "title": "Numbers only (policy). 31 Dec saves: 4-7 Jan -8% -> -15%, 24-28 Jan -5% -> -15%. Min £185 now binds on 6, 7 and 25 Jan (25 Jan: 218 x 0.85 = £185.3, min applied). 19 open nights £4,058 -> £3,879 ...",
   "evidence": "get_user_logs; get_listing_prices P06 25 Jan reason; Smoobu GET rates; NL P06; Airbnb search | Numbers only (policy). 31 Dec saves: 4-7 Jan -8% -> -15%, 24-28 Jan -5% -> -15%. Min £185 now binds on 6, 7 and 25 Jan (25 Jan: 218 x 0.85 = £185.3, min applied). 19 open nights £4,058 -> £3,879 (-£179). A £200 floor would add +£121 on 11 nights. Kept P11-P33, NL under P25 on 17 of 19 nights. a-p06-reopen-0912: confirm (state the floor) or revert."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "Portfolio",
   "title": "The 31 Dec 16:45-16:53Z push wave was 45 listing-level saves (16:43:53-16:50:12Z, Reyhan, one IP address on one login; 0 group/account), made about 6 minutes after the SEG booking and the P11 ...",
   "evidence": "get_user_logs listing/group/account 31 Dec-1 Jan; listing_data 1 Jan last_date_pushed; Smoobu created-at | The 31 Dec 16:45-16:53Z push wave was 45 listing-level saves (16:43:53-16:50:12Z, Reyhan, one IP address on one login; 0 group/account), made about 6 minutes after the SEG booking and the P11 block reached Smoobu. On my listings: P11 4 (+4 Vrbo copies), P06 2, SEG 4, every one a deeper cut against the comp evidence."
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "EW13",
   "title": "3 Jan block unchanged (confirm). February no save, no move (21 open nights £4,039). Airbnb wider P33-P49, 1-bed +3% to +21%; new NL read: 1-bed P50-P90 (P75-P90 on 11 of 21 nights), market 17-28% ...",
   "evidence": "Smoobu GET; NL EW13 1 Jan (1-bed); Airbnb search | 3 Jan block unchanged (confirm). February no save, no move (21 open nights £4,039). Airbnb wider P33-P49, 1-bed +3% to +21%; new NL read: 1-bed P50-P90 (P75-P90 on 11 of 21 nights), market 17-28% vs STLY 32-42%. 8-28 Feb -5% -> 0% (+£213) still supported by our own pace (65% vs 26%), not by the market."
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "EW19",
   "title": "In residence to 21 Feb. 21-28 Feb 8 open nights £1,794 (-£79, demand factor; 22 Feb chain OBA +5%, DSO -5%). Wider P38-P49, 1-bed +17% to +30%, NL P75-P90+; next 60 87% vs 26%: revert -5% (+£94).",
   "evidence": "get_listing_prices EW19 22 Feb reason; Smoobu GET; NL EW13 (same site); Airbnb search | In residence to 21 Feb. 21-28 Feb 8 open nights £1,794 (-£79, demand factor; 22 Feb chain OBA +5%, DSO -5%). Wider P38-P49, 1-bed +17% to +30%, NL P75-P90+; next 60 87% vs 26%: revert -5% (+£94)."
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "SEG",
   "title": "t-seg-fee-1312 answered by the new record: the extra £15 on the SEG Airbnb card is 'PASS_THROUGH_LINEN_FEE - GBP 15' (card £165 = £150 cleaning + £15 linen). SEG also has its first Airbnb review, ...",
   "evidence": "Smoobu GET reservations 1 Jan (price-details); Airbnb listing page 1 Jan 07:01-07:03Z | t-seg-fee-1312 answered by the new record: the extra £15 on the SEG Airbnb card is 'PASS_THROUGH_LINEN_FEE - GBP 15' (card £165 = £150 cleaning + £15 linen). SEG also has its first Airbnb review, 5.0 (1)."
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P14",
   "title": "Numbers only. Pushed 1 Jan 06:39:07Z; 60 of 60 nights open at £536; Primrose Hill comps cut January 16-27% overnight, so 11-15 Jan is kept P100 / +227% and Masters 14-17 Jan P100 / +151%.",
   "evidence": "listing_data 1 Jan; Smoobu GET rates; Airbnb search | Numbers only. Pushed 1 Jan 06:39:07Z; 60 of 60 nights open at £536; Primrose Hill comps cut January 16-27% overnight, so 11-15 Jan is kept P100 / +227% and Masters 14-17 Jan P100 / +151%."
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "P11",
   "title": "3-10 Jan Smoobu 'Blocked channel' record (created 31 Dec 17:39 (Smoobu), £0, no label); 8 nights listed £1,161 off sale; next 30 5/22 = 22.7% vs 31%",
   "evidence": "Smoobu GET 06:57:18Z; reservations.csv 31 Dec vs 1 Jan identical (725 rows); occupancy section"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "SEG (unmapped)",
   "title": "SEG sold 17-22 Jan on Airbnb (6 n, room £903.96, ADR £150.66, lead 17 d); next 30 7/30 = 23.3% vs NW8 27%",
   "evidence": "Smoobu GET; occupancy section"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "No mapped booking or cancellation since 31 Dec; next 30 handback-aware 58/202 = 28.7% (£11,398.38), moves = roll plus the P11 block; pace P11 -66.4%, P12 -63.4%, P13 -52.4% (roll only)",
   "evidence": "reservations.csv diff; kpi_pack pace_30; occupancy section"
  },
  {
   "agent": "occupancy",
   "severity": "low",
   "ref": "Portfolio (clock)",
   "title": "Smoobu times fit UTC+1: SEG stay 17:37 (Smoobu) and P11 block 17:39 (Smoobu) were already counted by PriceLabs at 16:50:28Z / 16:46:10Z (inference)",
   "evidence": "Smoobu created times vs PriceLabs refresh times; occupancy section"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P13 SEG P11",
   "title": "Reyhan's 31 Dec cuts run against the market: P13 on 20 of 25 nights (SB +6.2 to +16.0 vs STLY), SEG on every window (NW8 +3.3 to +6.6), P11 on most (Camden +6.8 to +7.4)",
   "evidence": "market.csv 1 Jan; get_listing_neighborhood_market; market §2a"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P04 P11 P05 P20",
   "title": "Missed compression £82.3 over 12 unit-nights (£74.2 over 9 market-backed): P04 26-27 Feb £17.0 / £15.0, P11 12 Jan £14.4, P05 14 Feb £13.4, P04 14 Jan £8.1, P20 3 Jan £2.9 (new)",
   "evidence": "market §3-§4; prices.csv 1 Jan"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "SEG",
   "title": "SEG 4 Jan priced 234 (OBA -20%, DSO -15%), £67 under the 3-BR P50 on a night NW8 is +12.7 vs STLY",
   "evidence": "get_listing_prices reason SEG 4 Jan; market §2b"
  },
  {
   "agent": "market",
   "severity": "low",
   "ref": "Events",
   "title": "BLOK3 (29 Jan) and Jack Whitehall (30 Jan) verified at The O2; 100% Optical (27 Feb-1 Mar) and Event Production Show (3-4 Mar) verified at ExCeL; London AI Forum not at ExCeL, not used",
   "evidence": "WebSearch of official domains; market §3"
  }
 ],
 "top5": [
  "Barking: block 2-4 Jan on the unsynced 1455 now; a sale made today checks in tomorrow into the in-house stay (day 63). Then block 14-20 and 21-26 Jan (the Airbnb 15-18 and Booking.com 21-26 stays), find out why the synced 1657 is gone (HTTP 410, day 5), check its stays, relist it if that was a mistake, and unlist 1455 or map it to 3562176.",
  "Reyhan's 31 Dec saves (a-reyhan-0101): 26 deeper cuts, -£1,650, against the comps and your direction. Answer the three that break standing decisions today: P04 18-20 Jan min 2 (revert = min 3; keep the -10% price), P13 copy-to-children (untick on 3090701; twins identical on 16 nights), P06 -15% under the £185 floor now binding on 6, 7, 25 Jan (revert = min 200, +£121). Set a rule for who may save PriceLabs discounts.",
  "P12: decide the handback today (day 29). PriceLabs now prices the reopened nights (t-p12-plcal-3112 done), and January sits at P0 on Airbnb. Hand back = block from 6 Jan on all channels incl. Vrbo. Continue = comp-east's reverts (+£518 list) and Airbnb Monthly 25% -> 20% (+£296.40 per 31-night stay). Read the cancellation / payout.",
  "Camden 3-10 Jan block: say who set it and why, and close 3-10 Jan on Vrbo if the PriceLabs copy's \"open at £1,155\" is real; confirm Camden stays with us. Then P11 11-14 Jan -5% min 2 (the last Masters nights; clears the £14.4 missed-compression night).",
  "Undo the cuts the comps reject, largest first: P05 4-11 Jan 0%, 21-28 Jan -8%, February 0% / +10% / -1% (+£1,460 list, EV £495); Scott Ellis January and 31 Jan-13 Feb 0%, base 450 (+£1,191); P20 3-5 Jan -5% min 2, 22-28 Jan 0%, 7-11 Feb -5% (+£523); P04 4-14 Jan 0%, February -2% / +5% / 0% with min 3 (+£644); P13 15-23 Jan 0% / -1% and the rest per row 17 (+£458). In parallel: read the SEG 17-22 Jan Airbnb breakdown (0.648) and the Smoobu Airbnb rules (a-airbnb-rules, day 64, £8,277.52 confirmed), and ask PriceLabs about the OBA (Market Driven on P05 / P20 / P04)."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed 1 Jan 06:16:47Z with no save"
  },
  {
   "ref": "P02",
   "change": "Intentional block; push 1 Jan 00:12:59Z (no save); Vrbo copy last push 24 Feb 2026 (about 311 days)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 04:10:31Z (no save); engine -£131; below the 3-BR P25 on 58 of 60 dates"
  },
  {
   "ref": "P04",
   "change": "No booking change; 1657 still HTTP 410 (day 5); 1455 still sells booked 2-3 Jan (check-in tomorrow), 15-17 Jan and 21-25 Jan (day 63); Reyhan's 31 Dec rows: 4-7 Jan -20% (£97 a night), 10-12 Jan -20%, 18-20 Jan -10% min 2 re-saved (-£82); next 30 36.7%"
  },
  {
   "ref": "P05",
   "change": "No sale, no save; 29 Dec cuts still live; engine -£52 (16:46:59Z refresh, no push); still kept P0 on every January stay; market support for 4-7 Jan weaker; next 30 46.7%"
  },
  {
   "ref": "P06",
   "change": "No sale; Reyhan's -15% on 4-7 / 24-28 Jan (-£179); £185 floor now binds on 6, 7, 25 Jan; 11 nights under £200 (+£121 at £200); next 30 36.7%"
  },
  {
   "ref": "P07",
   "change": "Intentional block; pushed 1 Jan 06:16:36Z; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 1 Jan 05:46:21Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; pushed 1 Jan 06:09:13Z"
  },
  {
   "ref": "P10",
   "change": "Handed back; pushed 1 Jan 06:16:43Z"
  },
  {
   "ref": "P11",
   "change": "3-10 Jan Smoobu block (created 31 Dec 17:39 (Smoobu), author NOT CHECKED; £1,161 off sale); Vrbo copy still open 3-10 Jan (£1,155); 11-14 Jan -15% min 3 (13 Jan unsellable); 18-31 Jan / February cut -5% to -10% (-£280); OBA -20% -> -15%; pace -66.4%; next 30 5/22 = 22.7%"
  },
  {
   "ref": "P12",
   "change": "Day 29; PriceLabs re-read the cancellation (t-p12-plcal-3112 done): 20 Jan-19 Feb open at £5,928 (Smoobu = PriceLabs; was £7,017); 53% / 63% -> 20% / 10%; five new -15% rows; January at P0 on Airbnb; Airbnb Monthly 25% (-£296.40); continuing pace -63.4%"
  },
  {
   "ref": "P13",
   "change": "No sale; every Sun-Thu 3 Jan-4 Feb -15% min 3 (both twins, copied from parent); twins identical on 16 nights (16-30 Jan, 2 Mar); 3064856 3-6 Jan P0 / -25.8%; 15 Jan OBA -30% vs -20% (the only split); Monthly 25% on both (day 12); next 30 6.7%, pace -52.4%"
  },
  {
   "ref": "P14",
   "change": "NYE lapsed unsold (£536); tonight the only unsold night in the account; pushed 1 Jan 06:39:07Z (not stale); comps cut January 16-27%"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped); comps 1371771992549776701 / 1528442618668335413 unpriced"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped); reference kept medians £130-£204"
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
   "change": "No sale; Reyhan's 24-28 Jan -15% and 7-11 Feb -15% min 3 (-£145); 24 Jan £183, £3 over the floor; 7-10 Feb now purchasable; rec base 335 -> 342; 3 Jan missed compression £2.9 (new); next 30 50.0%"
  },
  {
   "ref": "Scott Ellis",
   "change": "Sold 17-22 Jan on Airbnb (6 n, £903.96, 0.648 of PriceLabs); first review 5.0 (1); OBA -20% -> +3% (Market Driven); neighbours raised (+£343 engine); Reyhan's four -15% windows (-£84 net); £15 = linen pass-through; next 30 23.3%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "In residence to 3 Jan; 3 Jan still blocked; long stay arrives 4 Jan; next 28-night windows land at 0.800 (policy); next 30 100%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "52-night stay in residence; 21 Feb-21 Mar 28-night card 0.800 (policy); engine -£67 on 21-28 Feb; next 30 100%"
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
   "recommendation": "Confirm 200 and record, or revert to 220. Fix the Airbnb listing first (rows 1-2); the levers are the DSOs and the OBA (rows 9, 12)",
   "reason": "next 30 36.7% vs 14%; +14.3% vs 2-BR P50 £175; open average £120.70, -31.0% vs P50 (4-7 Jan £97); OBA -20%; no Airbnb listing carries the price"
  },
  {
   "ref": "P05",
   "base": "580 / 580",
   "recommendation": "Hold 580 and record it (a-reyhan-1312). The levers are the -20% DSOs and the OBA (rows 9, 10, 13)",
   "reason": "next 30 46.7% vs 31%; q +0.096; +2.8% vs 4-BR P50 £564; open average £321.44, -43.0% vs P50"
  },
  {
   "ref": "P06",
   "base": "357 / 357; min 185",
   "recommendation": "Hold (numbers only); min 185 vs 200 is part of a-p06-reopen-0912",
   "reason": "reopening unconfirmed; -15.2% vs P50 £421; open average £204.16, -51.5% vs P50; floor binds on 3 nights"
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
   "recommendation": "Hold 286 (rec 284 is within 1%); gate on the block (row 5)",
   "reason": "booked 22.7% (of 22) vs 31%; -1.4% vs P50 £290; open average £153.72, -47.0% vs P50; fix-listing in January, raise +5% in February"
  },
  {
   "ref": "P12",
   "base": "299 / 299",
   "recommendation": "Hold; handback decision first (row 4)",
   "reason": "+45.1% vs 2-BR P50 £206; real occupancy 20% / 10% vs 29% / 22%; open January average £166.65 (-19.1%), 13 nights under P25"
  },
  {
   "ref": "P13",
   "base": "270 / 254 (3064856), 258 (3090701)",
   "recommendation": "Keep 270 and record it (twenty-second day); a cut to the rec is not supported (the gap is the DSO + OBA -30% stack)",
   "reason": "6.7% vs 23%; +25.6% vs P50 £215; open average £135.86 / £143.66, -36.8% / -33.2%; 29 of 29 January nights under P25"
  },
  {
   "ref": "P14",
   "base": "565 / min 536 / rec 531",
   "recommendation": "Numbers only",
   "reason": "0% vs 23%; 60 of 60 at the minimum (special setup)"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 342 (was 335)",
   "recommendation": "Conflict: confirm 350, record 330, or take 342. Your call; the DSO reverts come first (row 11) and whether 342 fits after them is NOT CHECKED",
   "reason": "50.0% vs 24%; +32.5% vs P50 £249; open average £207.47, -16.7% vs P50; `recommend` raise +18-22%"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 433",
   "recommendation": "Hold 450; do not accept 433 (section 4)",
   "reason": "+15.7% vs 3-BR P50 £389; next 30 23.3% vs 27%; open average £259.38, -33.3%; `recommend` raise +5% (January)"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 301",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs 1-BR P50 £174; next 30 100% (long stay); NL P50-P90 in February; 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / 307",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs P50 £174; next 30 100% (long stay); NL P75-P90+ 21-28 Feb"
  }
 ]
}
```
