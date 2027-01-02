# Seeker Estates - Daily revenue report, 2027-01-02 (Saturday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks, relisting and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2027-01-02/kpi_pack.json` and `kpi_summary.md`. Headline last 30 (3 Dec-1 Jan): **151 n / £38,043.45 / 36.0% / ADR £251.94 / RevPAR £90.58** (1 Jan: 146 / £36,367.43 / 34.8% / £249.09 / £86.59). Window roll only.
  - **Failing check lines:** paid-vs-price on **P04 (-27%)**, **P06 (-34%)**, **P11 (-37%)** and **P20 (-18%)**; P13 booked 0% vs market 22%; "not in PriceLabs" on P15-P19. Warnings: P05 paid-vs-price (-14%); P11 calendar 28% of the next 30 blocked "reason unknown" (the 3-10 Jan block, section 5) and booked 10% vs 30%. P14 100% of open nights at its £536 minimum (special setup: numbers only).
  - **The rate-leak lines are still not real moves** (channel §7): P04 "improves" -31.8% -> -28.7% with no booking (-21.9% incl. VAT); P05 -18.4% -> -23.3% and P11 -22.2% -> -36.9% are the window roll; P06 -43.5% is numbers only. **The only real move, the new P12 stay, is invisible to the pack:** `policy.json handbacks.P12` (last night 13 Dec) makes `rm/analyse.py` drop P12, so `rate_leak_next_30` is null; manually **-44.1% ex VAT / -32.9% incl. VAT** on its 28 booked nights (channel §7).
  - kpi_pack lists `market.csv`, `comps.csv` and `channel_checks.csv` as "empty" (built before the agents wrote them); ARI, RGI, price percentiles, `direct_share` and `channel_mix` are null. kpi_pack `forward_occ_30` uses its own window and denominator (P04 0.31, P05 0.448, P06 0.31, P11 0.103, P13 0.0, P20 0.483; P12 null); this report uses occupancy's Smoobu figures.
- All seven sections in `reports/2027-01-02/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2027-01-01/daily-report.md` (yesterday; same structure used here), the dashboard action list (2 Jan, before this step: **69 open**), the full id list (**209 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18 Dec-2 Jan are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 1 Jan -> 2 Jan: **725 -> 724 rows. One row only in 2 Jan: the P12 Booking.com stay 7 Jan-4 Feb.** Two rows only in 1 Jan: P11 26 Dec 2025-1 Jan 2026 and P13 28 Dec 2025-1 Jan 2026 (left the export window; roll only) (occupancy).
  - Live Smoobu GET (06:57:18Z occupancy; 06:57:31-06:57:32Z channel): **2 new records, 0 gone, 0 value changes**: the P12 stay and the **Scott Ellis Airbnb stay 6-14 Feb**; three records had only `modifiedAt` touched (SEG 29 Dec-2 Jan, EW13 4 Jan-8 Feb, EW19 22-30 Dec) (occupancy, channel, comp-central agree).
  - `prices.csv` 1 Jan vs 2 Jan on the 3 Jan-2 Mar overlap (pricelabs, market `dod.py`).
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (created by comp-west with 4,164 rows; comp-central +5,960; comp-east +3,614) and `channel_checks.csv` (33 Airbnb rows, channel).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4", "adults" and "sleeps" are search parameters or listing capacity; Airbnb listing ids are listing ids. No staff IP address, email address or account identifier appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02 / P03 / P07 are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date; its Smoobu block still starts 31 Jan 2027 and the reopened 4-12 / 21-30 Jan stay with you as "confirm or revert" (**day 25**). No P06 price is proposed. Reyhan's new 1 Jan P06 rows and the £185 floor, **which now binds on 25, 26 and 27 Jan**, go to you as "confirm or revert" (sections 1, 11).
- **P14** gets numbers only (special setup). It pushed 2 Jan 06:27:42Z: not stale. 1 Jan lapsed unsold at £536.
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). **Reyhan's 1 Jan rows were copied from parent to child again: the twins are identical on 16 open nights (17-31 Jan and 3 Mar)** and on six Airbnb stays (comp-west). Every P13 row below keeps them distinct.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`). Reyhan saved a new min 2 on 13-14 Jan (1 Jan 20:14:58Z) and left 18-20 Jan at min 2 (31 Dec):** "confirm or revert" (section 1). No min 1 or 2 is proposed on any P04 night. **The unsynced copy 1455 still sells 2-night stays** (channel, comp-east).
- **`darts_override_24oct`: not re-raised.**
- **Not raised again:** the Booking.com +15% markup and derived plans; the Visibility Booster; the 15% weekly / 20% monthly stay discounts (only the gaps beyond them); Booking.com promotion stacking (size only). The new P12 Booking.com stay's promotion stack is reported as a size (section 3).
- **Handbacks.** P01, P08, P09 and P10 are out. **P12: `policy.json` still says last night 13 Dec, but a confirmed 28-night stay now commits the flat to 4 Feb.** Portfolio KPIs are shown handback-aware (policy as written, the new stay excluded) and continuing (stay included); **the policy entry needs your update** (section 3).
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **Reyhan saved 44 new PriceLabs DSO rows (62 log entries with 18 copies) on 1 Jan 20:09:05-20:17:25Z, one IP address on one login; group and account logs empty** (pricelabs, market, comp-west, comp-central, comp-east agree). **Most soften Reyhan's own 31 Dec -15% rows to -10% / -8% / -5% (+£2,182 list on logged open nights); none reached 0%.** They go to you under a **new id, a-reyhan-0201**, as "confirm or revert" (section 1). a-reyhan-0101 keeps only the 31 Dec rows still live; a-reyhan-3012 keeps the 29 Dec rows not replaced.
  - **Recognised as following the evidence:** P11 13-14 Jan -5% min 2 (applies part of yesterday's ask; 13 Jan sellable again); P04 February min 4 -> 3 (applies a-p04-dec-0912); P20 24-28 Jan -10% (market's ask); P13 3-14 / 24-28 Jan -8% and 31 Jan-28 Feb -5% (comp-west's call, February now P50-P71); SEG 15-16 Jan -5% min 2 (15 Jan sellable again; comp-central hold); P06 29-30 Jan min 2 (numbers only); EW13 March -5% (N1 March -3.7, market). From the 29 Dec set (unchanged): EW19 21 Feb-31 Mar -5%; P20 20-21 Feb min 2; P13 13 and 16-28 Feb now inside the -5% row.
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), summed over open nights (`prices.csv` 2 Jan; script `/tmp/claude-0/s/091863761857/scratchpad/strategy02/ev.py`). My totals reproduce the section figures (P04 £611 vs comp-east £610; SEG £188 vs comp-central £187; EW13 £214 vs £213; P12 6 Jan -£56).
- Live price = PriceLabs `price` in `prices.csv` 2 Jan. **It equals Smoobu on every open night of all 18 Smoobu apartments** (channel; pricelabs M1: 0 nights over £2 on every checkable listing).
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Current DSOs: the 29 Dec, 31 Dec and 1 Jan log entries, confirmed by `get_listing_date_overrides` on P04, P12, P13 (both twins) and P20 (pricelabs, comp-east, comp-west). Where two 1 Jan windows overlap (P13 31 Jan-4 Feb -8% vs 31 Jan-28 Feb -5%; P04 13-17 Jan vs 13-14 Jan; SEG 31 Jan-4 Feb vs 4-5 Feb), the later save wins (comp-west confirmed it on P13 from the override list; the others NOT CHECKED).
- Bounds: `listings.csv` 2 Jan. **No bound changed** (P06 min still 185). Recommended base unchanged everywhere (P20 342).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **One record suggests Smoobu runs at UTC+1 (inference, carried from 31 Dec-1 Jan).** Where it matters today: the **P12 stay was created 1 Jan 19:19 (Smoobu)**, about 18:19Z on the UTC+1 reading; Reyhan's first P12 save came at **20:09:05Z**, about 1 h 50 min later (50 min if Smoobu is UTC). The **SEG stay was created 1 Jan 10:06 (Smoobu)**, about 09:06Z; the SEG saves came at 20:16Z, about 11 hours later. PriceLabs `booked_date` copies the Smoobu time with a Z (occupancy). Not confirmed by Smoobu (a-tidy).
- London is on GMT in January: "tonight" = 2 Jan, 23:00 London = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18 Dec-2 Jan are in the container; nothing older.
   - **Smoobu availability: only two changes. P12 7 Jan-3 Feb closed (28 n) and SEG 6-13 Feb closed (8 n). No night opened anywhere** (occupancy).
   - Min-stay changes on open nights all come from the 1 Jan saves: P04 13-14 Jan 3 -> 2 and 1-28 Feb 4 -> 3; P11 13-14 Jan 3 -> 2; SEG 15-16 Jan 3 -> 2, 4 Feb 3 -> 2, 5 Feb 4 -> 2; P06 29-30 Jan 3 -> 2; P12 6 Jan 3 -> 1; P05 April / May minimums (pricelabs M5, channel §11).
2. **Pickup since 1 Jan 06:57Z: mapped +1 booking / +28 n / +£2,809.76 (P12, Booking.com), 0 cancellations; unmapped SEG +1 / +8 n / +£1,579.00** (occupancy: CSV row-set diff; live GET 943 ids, 2 new, 0 gone; `modifiedFrom=2027-01-01` returns the 2 new stays plus 2 stamp-only touches; `modifiedFrom=2027-01-02` returns 0; PriceLabs `get_pms_reservations` for bookings made 1-2 Jan shows the same two).

   | Unit | Record | Nights | Room | Made | Reading |
   |---|---|---|---|---|---|
   | **P12 (Booking.com, mapped)** | stay 7 Jan-4 Feb | **28 (7 Jan-3 Feb)** | **£2,809.76 incl. VAT (£100.35 a night; ex VAT £2,341.47 = £83.62 = PriceLabs ADR)** + £150 cleaning; commission £443.96 (15.0% of room + cleaning) | 1 Jan 19:19 (Smoobu), lead 6 d | **0.598 of the £4,701 list in force (Smoobu = PriceLabs); 0.520 of the Booking.com list** (Smoobu x 1.15; 0.518 against ceil(Smoobu x 1.15) per night); fits Monthly x Last Minute 15% x Mobile 10% x Genius 15% (inference; breakdown NOT CHECKED, WAF) |
   | **SEG (Airbnb, unmapped)** | stay 6-14 Feb | **8 (6-13 Feb)** | **£1,579.00 (ADR £197.38)** + £165 fees; host fee £270.32 (15.5%) | 1 Jan 10:06 (Smoobu), lead 36 d | **0.720 of the £2,193 list = 0.9 x 0.8 exactly**; -£285.05 vs policy (weekly 15%); kept P0 / -24% vs comps |

   - Handback-aware mapped pickup: 0 / 0 n / £0 (the P12 stay falls after the policy handback date).
   - Unmapped: **SEG 7 non-block records (was 6): 5 live, 2 cancelled**; EW13 4, EW19 3, unchanged. The brief's "about 6-11 Feb" is **6-13 Feb (8 nights, departs 14 Feb)** (occupancy, channel, comp-central agree).
3. **PriceLabs activity log since 1 Jan 00:00Z: 62 listing entries, 0 group, 0 account** (pricelabs, market, comp-east, comp-central, comp-west). All are Reyhan's "Added Date Specific Override" (44 saves on primary listings + 18 "copied from parent" rows: Vrbo P12 x2, Vrbo P11 x4, 3090701 x6, Vrbo P13 x6), 1 Jan 20:09:05-20:17:25Z, one IP address on one login, web. No base, min, max or push change was logged; nothing between 06:00Z and 20:09Z and nothing after 20:17:25Z.
4. **Push waves since yesterday's pull (pricelabs):**
   - **(a) 1 Jan 20:09:43-20:18:20Z, 14 listings: save-triggered, except EW19.** Each listing refreshed and pushed 16-85 s after its own last save: P12 20:09:43; P11 20:10:31; P13 x2 20:11:30; P05 20:12:55; P06 20:14:03; P20 20:14:31; P04 20:16:07; SEG 20:18:11; EW13 20:18:12. Vrbo copies followed (P12 20:14:15, P11 20:15:13, P13 20:17:27). **EW19 refreshed 20:18:19Z and pushed 20:18:20Z with no log entry**, 8 s after its twin EW13 (linked refresh, inference; trigger NOT CHECKED).
   - **These saves are what brought both bookings into the prices:** PriceLabs had not refreshed P12 or SEG since the 31 Dec 16:4x saves (`last_refreshed_at`).
   - **(b) 2 Jan early job:** P02 00:09:55; P03 Channex 04:02:17; P08 05:49:02; P09 06:01:20; P07 06:11:10; P10 06:11:11; P01 06:11:23; **P14 06:27:42Z**. No log entries; only the listings not pushed since the previous morning (roughly 24-hour interval per listing, inference).
   - **No listing was over 24 h at the 07:01Z read** except the P02 Vrbo copy (intentional block). The wave (a) listings cross 24 h at **2 Jan 20:09-20:18Z** if nothing else triggers them. Yesterday's 08:15Z wave (EW13, EW19, P05) can no longer be seen (`last_date_pushed` keeps only the latest push).
5. **Process.** PriceLabs call discipline: see the last Data gaps item (stated once there).
   - **Booking.com live: AWS WAF challenge (HTTP 202) at 07:03:13Z (channel)**; not retried, not bypassed. **Vrbo was refused by the network (403, 07:03:13Z).** Agoda is not live. Direct has no URL.
   - `get_listing_neighborhood_market` was used by market (10 calls incl. EW19, byte-identical to EW13 again), comp-east (P04, P12, P20), comp-central (SEG, P05, P11, P06, EW13 1-bed) and comp-west (P13, P20, P02, P03): like-for-like with 1 Jan. Market 30-day occupancy fell by up to 1 point as the window rolled; P50 moved £3 or less.
   - **Comp sets: no replacement today in any section** (east 43 of 43 pages, central 80 of 80, west 23 of 23 + 3 own returned HTTP 200). The P20 replacement still differs between comp-east (1268820598406826590) and comp-west (t-comps).
   - Events: WebSearch summaries of official domains (market §3).
6. **Smoobu pagination fault, day 37.** The full pull missed 3 old ids; the month pulls recovered them but missed 1 the full pull had; every affected record is outside every window (occupancy). `modifiedFrom=2026-12-31` omitted the EW19 22-30 Dec touch stamped 2 Jan 04:37 (filter semantics NOT CHECKED).

## 1. Reyhan's 1 Jan saves (a-reyhan-0201, new): 44 softer PriceLabs rows, +£2,182 on logged open nights, still short of the evidence (CRITICAL)

**Source:** pricelabs (activity log, C1, H1); market §2a-§2b; comp-west headline; comp-central Overnight and call 1; comp-east headline 3; occupancy. **All five sections agree on every fact below.**

**Why a new id.** comp-central: these saves are **not covered by a-reyhan-0101** (the 31 Dec set) or a-reyhan-3012 (29 Dec). They are a separate session (1 Jan 20:09-20:17Z, one IP address on one login), they replaced most of the 31 Dec rows with shallower ones, and they add new items (P04 13-14 Jan min 2, P04 / P05 spring minimums, SEG 15-16 Jan and 4-5 Feb, EW13 March, P12 6 Jan +25%). **New id: a-reyhan-0201** (checked against the 209-id list: 0 matches).

**What was saved (1 Jan 20:09:05-20:17:25Z; all "Added Date Specific Override")**

| Listing | Saved (Z) | Rows | Was | Effect on open nights (1 Jan -> 2 Jan file) |
|---|---|---|---|---|
| P12 2699998 (+Vrbo x2) | 20:09:05-20:09:22 | **6 Jan +25% min 1**; 4 Feb -5% | -15% min 3 | **+£135 on 2 n** (6 Jan £166 -> **£281**, £60 over the Mile End 2-BR P75 on a night -5.8 vs STLY; 4 Feb £182 -> £202) |
| P11 3064196 (+Vrbo x4) | 20:09:48-20:10:13 | 11-14 Jan -10% min 3, then **13-14 Jan -5% min 2**; 18-21 Jan -8%; 24-28 Jan -8% | -15%; -10%; -10% | +£78 on 13 n; 13 Jan sellable again |
| P13 3064856 (**copied to 3090701** and Vrbo) | 20:10:34-20:11:02 | 3-7, 10-14, 17-21, 24-28 Jan -8% min 3; 31 Jan-28 Feb -5% min 3 | -15%; Feb -8% | **+£452 (3064856) / +£500 (3090701) on 49 n each**; twins identical on 16 open nights |
| P05 3166592 | 20:11:27-20:12:37 | 4-7 Jan -12%; 21-28 Jan -12%; 2-3 Feb -8%; 11-25 Feb -5% (min 3); min stay only: 1-17 Apr 4, 25 Apr 4, 26 Apr 3, 8-29 May 5 | about -20%; -12%; -8% | **+£583 on 29 n** |
| P06 3288517 | 20:13:02-20:13:24 | 4-7 Jan -10%; 24-28 Jan -10% (min 3); 29-30 Jan min 2 | -15% | +£37 on 11 n; **OBA deepened -10% -> -15% on 24-28 Jan, so the £185 floor still binds on 25-27 Jan** |
| P20 3547481 | 20:13:47-20:14:07 | 3-5 Jan -10% min 3; 24-28 Jan -10%; 7-11 Feb -10% min 3; **12-17 Feb -5% min 4** | -15%; -15%; -15%; -8% min 4 | +£76 on 19 n |
| P04 3562176 | 20:14:31-20:15:50 | 4-7, 8-9, 10-12, 13-17 Jan -10% min 3, then **13-14 Jan -10% min 2**; 21-31 Jan -10%; **1-28 Feb -12% min 3**; 1-31 Mar -5% min 4; April min 5; May min 6 | -20% / -15%; Feb -10% min 4 | **-£103 on 47 n** (February -£3 to -£6 a night) |
| SEG 3588993 | 20:16:10-20:16:46 | 3-7, 10-14, 24-28 Jan, 31 Jan-4 Feb -10% min 3; **15-16 Jan -5% min 2**; **4-5 Feb -5% min 2** | -15% / -8% | +£461 on 23 n |
| EW13 3593000 | 20:17:25 | **1-31 Mar -5%** | -2% | -£37 on 2 n |

- **Total: +£2,182 list on logged open nights** (pricelabs; P13 counted on both twins). **Net on all open nights about +£1,932 with P13 counted once** (market; +£2,376 with 3090701). Leaving P12 out, the 31 Dec refresh moved open nights by -£879 and this one by about +£1,797: **the 1 Jan saves more than reversed the 31 Dec cuts on nights still open** (market).
- **They caused the 20:09-20:18Z push wave** (section 0, item 4a). The saves came **after** both bookings (section 0, Clock); the P12 6 Jan and SEG 4-5 Feb rows fill exactly the nights in front of the new arrivals.
- **Against the market and comps still** (market §2a, comp sections): P13 on 10 Jan-12 Feb (SB +9.2 to +16.0 vs STLY; 3064856 under the 2-BR P25 on all of 3-14 Jan); SEG on the -10% windows (NW8 +3.4 to +6.6); P11 on 12-13 Jan and 24 Jan-28 Feb (Camden +6.7); **P04 February -12% runs against Cisco Live and half term / Charli XCX (Barking 8-9 Feb +10.3 / +10.5, 18-20 Feb +22.3)**; P20 3-5 Jan (CW +11.2).

**The three that conflict with standing decisions again: confirm or revert today**

| Setting live | Standing decision | Today's evidence | Call |
|---|---|---|---|
| **P04 3562176 13-14 Jan -10% min 2 (new, 1 Jan 20:14:58Z) and 18-20 Jan -10% min 2 (31 Dec 16:49:20Z, still live)** | `listing_facts.P04.min_stay_rule`: never fewer than 3 | `get_listing_date_overrides` 3562176 (pricelabs C1); Smoobu 13-14 Jan **£115 / £117 min 2**, 18-20 Jan **£133 / £133 / £136 min 2** (channel §4, §11); 14 and 20 Jan still cannot be arrivals; comp-east: 12-15 Jan all-in -13.1% vs £186.50, 18-21 Jan +2.1% vs £177.67 (n 5) | **Confirm or revert both min 2 (revert = min 3).** Price: 13-14 Jan -10% -> 0% (EAG360, row 10); **hold the 18-20 Jan -10% price** (comp-east +2.1%, market P26). This is the third save of a P04 min 2 (29 Dec, 31 Dec, 1 Jan) |
| **P13 3064856 rows copied to 3090701 ("copy to children"), 6 more rows** | `listing_facts.P13.twin_listings`: keep slightly different prices | **DSO rows identical on every date 2 Jan-28 Feb; 16 open nights identical (17-31 Jan, 3 Mar; e.g. 24-28 Jan £150 / £150 / £151 / £153 / £154 on both)**; Airbnb cards identical on 21-24, 24-27, 25-28, 26-29, 27-30, 28-31 Jan (21-24 Jan £505 / £505) (comp-west, pricelabs C1); 84 identical open Smoobu nights (channel §6) | **Untick copy to children on 3064856 and give 3090701 its own rows one point apart** (t-p13-parent-2712, row 18). The only twin split is the engine: 16 Jan OBA -30% on 3064856 (£131) vs £149 on 3090701 |
| **P06 3288517 4-7 / 24-28 Jan -10% under min 185; 29-30 Jan min 2** | `intentional_blocks` P06; reopening undecided (a-p06-reopen-0912, day 25) | **Min £185 binds on 25, 26, 27 Jan** (3 of 19 open nights, 15.8%): 25 Jan 240 x 0.85 (OBA, deepened from 0.90) x 0.90 (DSO) = £184 -> min applied (comp-central reason read); **9 nights under £200, £86 short** (6 Jan £196, 7 Jan £194, 10 Jan £189, 11 Jan £192, 12 Jan £197, 25-27 Jan £185, 28 Jan £191); yesterday 11 nights, £121 | **Confirm or revert** (revert = min 200 and the pre-save DSOs). No P06 price is proposed (numbers only) |

**The other new items, one call each**

| Item | Call | Evidence |
|---|---|---|
| **P12 6 Jan +25% min 1** (£281) | **+25% -> 0%, keep min 1 (-£56 list)**; the min 1 is right (it turns an orphan into a bookable night) | market §4: £60 over the Mile End 2-BR P75 (£221), £106 over P50, Mile End 6 Jan -5.8 vs STLY; comp-east: card £340 vs 1-night band £244 (n 7, highest £315), market P90, "the dearest 2-bed within 1.3 km"; at 0% the card is still about £284 |
| **P04 1-28 Feb -10% -> -12% min 3** | **Revert the depth (row 10: 1-17 Feb -2%, 18-20 Feb +5%, 21-28 Feb 0%); recognise min 4 -> 3** | comp-east February -7% to -15% vs comps (half term 15-18 Feb P0 / -14.2%); market Cisco Live, half term + Charli XCX, motor shows |
| **P04 March -5% min 4; April min 5; May min 6** | **Confirm or revert (outside the 60-day files; no evidence either way).** The minimums are at or above the P04 3-night floor | pricelabs M5: April min 5 matches the audit 5 / 7 rule, May min 6 is under its 7 (the rule is the audit brief's, not in `policy.json`) |
| **P05 1-17 Apr min 4, 25 Apr min 4, 26 Apr min 3, 8-29 May min 5** | **Confirm or revert; the 25 / 26 Apr minimums are useful** (they make 25-29 and 26-29 Apr sellable around the Marathon) | market §2d; pricelabs M5 (under the audit 5 / 7 rule); prices in section 8 |
| **SEG 15-16 Jan -5% min 2** | **Recognise (hold)**; 15 Jan sellable again; 16 Jan still cannot be an arrival | comp-central 15-17 Jan wider P60 / +20%; market NW8 15-16 Jan -2.4 |
| **SEG 4-5 Feb -5% min 2** | **Hold** (5 Feb is the last night before the 6 Feb arrival; min 1 on 5 Feb in row 20) | pricelabs H3; market +6.3 (only +£33 at 0%) |
| **EW13 1-31 Mar -5%** | **Recognise** (market) | N1 March -3.7 vs STLY (1-3 Mar -12.1); comp-central: no comp evidence inside the window, pace 63% |
| **P20 12-17 Feb min 4 re-saved** | **Min 4 -> 3** (t-p20-minstay-2711, row 30) | comp-east / comp-west: 12-15 and 15-18 Feb not purchasable; comps sell them (£276.33 / £271.34) |

**What remains of a-reyhan-0101 (31 Dec) after today's saves:** (1) **P04 18-20 Jan -10% min 2** (above); (2) **P11 22 Jan-28 Feb -5%** (row 13 asks 0%); (3) **P12 -15% rows still stored on the now-booked 7 Jan-3 Feb nights**: no effect unless the stay cancels, when they would re-open those nights at -15% (pricelabs M8) - **remove them**. Every other 31 Dec row was replaced on 1 Jan. a-reyhan-0101 stays open for these three.

- **Whether you approved any of these saves:** NOT CHECKED (nothing recorded). The rule for who may save PriceLabs discounts and when (Growth plays) is still unset.

**Yesterday's Top 5: applied or not** (pricelabs H1; occupancy; channel; comp sections)

| Yesterday's item | Status 2 Jan | Evidence | Day count |
|---|---|---|---|
| 1a. 1455: block 2-4, 14-20, 21-26 Jan | **Not done; 2-4 Jan (tonight) still on sale at £488.75 / £489**; 15-17 and 21-25 Jan identical to the penny | channel §4; comp-east headline 2 | day 64 |
| 1b. Why 1657 is gone; relist | **Not done; HTTP 410 (sixth day)** | channel 07:02:59Z; comp-east 06:57:31Z / 06:57:34Z | day 6 |
| 2. a-reyhan-0101: P04 18-20 Jan min 2; P13 copy-to-children; P06 floor | **None reverted; a second P04 min 2 block added (13-14 Jan); 6 more copied P13 rows; P06 floor now binds on 25-27 Jan** | pricelabs C1 | - |
| 3. P12 decision | **Overtaken by a sale:** the 7 Jan-4 Feb stay commits the flat to 4 Feb; `policy.json` not updated; no block | occupancy; pricelabs C2 | day 30 |
| 4. P11 block: author / Vrbo | **Vrbo copy now closed in PriceLabs** (refresh 1 Jan 20:14:36Z); author, reason and live Vrbo NOT CHECKED; **11-14 Jan partly applied** (13-14 Jan -5% min 2; 11-12 Jan -10% min 3) | channel §3; pricelabs H1 | - |
| 5a. Undo the cuts the comps reject | **Shallower, not undone** on P20, P04 (February deepened), SEG, P13, P05, P11, P06; **none at 0%** | pricelabs H1; market §2a | - |
| 5b. SEG Airbnb breakdown; Smoobu Airbnb rules | **NOT CHECKED**; a new SEG stay landed at 0.720 | channel §2 | day 65 |
| 5c. OBA Market Driven on P05 / P20 / P04; question to PriceLabs | **Not done; all three still "Aggressive"**; no answer recorded | `get_customizations` (pricelabs H2) | - |

## 2. P04 Barking: 1455 is on sale for tonight over the in-house stay; 1657 still gone (day 6) (CRITICAL)

**Source:** channel §4; comp-east headline 1-2; occupancy (P04); pricelabs H1, M8.

**What the sections found (channel and comp-east agree on every fact):**
- **Airbnb 1657859794156786222 (synced to Smoobu 3562176) still returns HTTP 410**: channel 07:02:59Z; comp-east 06:57:31Z and 06:57:34Z. **Sixth day gone.** In 0 of 19 channel P04 searches, 0 of 23 targeted and 0 of 154 wide comp-east searches. Who removed it and why: NOT CHECKED. PriceLabs prices for 3562176 reach Booking.com only (no `channel_listing_details`).
- **1455876748739910219 (unsynced) returns HTTP 200** (channel 07:03:01Z; 4.69 from 26 reviews; sleeps 6; not Superhost). P04's only live Airbnb listing.
- In Smoobu the P04 stays 27 Dec-4 Jan (in residence; 2 and 3 Jan booked), 15-18 Jan and 21-26 Jan are intact; **no P04 block was added and no new P04 booking exists, including none for 2-4 Jan** (occupancy).

**1455 on sale over all three booked windows (t-p04-doublebook, day 64)**

| Stay | channel (2 and 4 search guests, incl. cleaning) | comp-east (0.15 km box, 4 adults) | Booked nights it overlaps |
|---|---|---|---|
| **2-4 Jan (arrival TODAY)** / 2-5 / 3-5 / 3-6 Jan | **£488.75** (07:00:37Z, 07:01:14Z) / £652.80 / £419.64 / £566.52 | **£489** (06:57:44Z) / £653 / £420 / £567 | **2-3 Jan: the in-house stay's last two nights; a sale made today arrives tonight into an occupied flat** |
| 15-18 / 14-17 / 15-17 / 16-18 Jan | £543.57 / £542.80 / £402.81 / £404.34 | £544 / £543 / £403 / £405 | 15, 16, 17 Jan (Airbnb stay) |
| **21-26 Jan (the Booking.com stay)** | **£828.90** | **£829** | 21-25 Jan (Booking.com, room £443.81) |
| 21-24 / 23-26 / 24-27 Jan | £548.92 / £543.56 / £541.27 | £405-£544 | inside 21-25 Jan |
| 4-7 / 26-29 Jan (open; control) | £561.16 / £542.80 | £562 / £543 | none |

- **The two stays arriving today went up about 8%** (2-4 Jan £451.77 -> £488.75; 2-5 Jan £599.41 -> £652.80); every other total is identical to the penny for a twelfth day. Cause NOT CHECKED (1455 takes no Smoobu / PriceLabs prices).
- **No 2-4 Jan collision is visible:** 1455 still offered those nights at 07:01:14Z, so it had not been sold through 1455 by then (search cards; checkout NOT RUN, so NOT VERIFIED; 1455's own bookings are not in Smoobu).
- 1455 still sells 2-night stays (2-4, 3-5, 15-17, 16-18 Jan) against the P04 minimum of 3.
- **Call (row 1, unchanged, time-critical): block 1455 on 2-4 Jan now**, then **14-20 Jan and 21-26 Jan** (nights 2, 3, 14-19, 21-25 Jan); then find why 1657 is gone, check its stays on Airbnb, relist it if that was a mistake and confirm the Smoobu link to 3562176; then unlist 1455 or map it (row 2).
- **P04 `rate_leak` -28.7% is not real** (no booking; roll and `booked_price` moves; -21.9% incl. VAT; channel §7).

## 3. P12 Mile End: a 28-night Booking.com stay settles January; the handback question is now only about nights from 4 Feb (day 30)

**Source:** occupancy; channel §1, §5, §7, §10; pricelabs C2; comp-east headline 4 and P12 calls; market §2c, §4.

**The stay (Smoobu GET and PriceLabs; no guest data):** Booking.com, confirmed, **7 Jan-4 Feb (28 n)**, room **£2,809.76 incl. VAT = £100.35 a night** (ex VAT £2,341.47 = £83.62, equal to PriceLabs ADR, confirming PriceLabs stores Booking.com revenue ex VAT), cleaning £150 on top, commission £443.96 (15.0% of room + cleaning, same as earlier P12 stays), made **1 Jan 19:19 (Smoobu)**, lead 6 days.

| Basis (28 nights) | Value | Paid ratio | Source |
|---|---|---|---|
| **Smoobu = PriceLabs list in force** (1 Jan 06:57Z; no P12 push until 20:09:43Z) | **£4,701** | **0.598** | occupancy, channel §1 |
| Booking.com list = Smoobu x 1.15 | £5,406 (ceil per night £5,422) | **0.520** (0.518) | comp-east; channel |
| Policy (Monthly 20% only) | £4,337.60 (channel) / £3,760.80 on Smoobu x 0.80 (comp-east) | - | Booking.com promotions stack (policy): size only |
| **Monthly x Last Minute 15% x Mobile 10% x Genius 15%** | £2,820.55 | within £10.79 | **inference; breakdown NOT CHECKED (WAF)** |

- **20 of the 28 nights carried Reyhan's 31 Dec -15% rows** (7, 10-14, 17-21, 24-28 Jan, 31 Jan-3 Feb; £3,222 of the £4,701). **The PriceLabs-side cuts cost about £192 (vs the pre-31 Dec DSOs) to £399 (vs 0% DSOs) on this stay** (comp-east and pricelabs; estimate, assumes the booking still happens).
- **Against the comps (comp-east):** the Airbnb 28-night comp median for 7 Jan-4 Feb is **£171.86 a night all-in (n 4; cheapest £157.64)**: the stay sold **-42% vs the median** and 31% under the quality line (£146.08). Even net of cleaning and guest fees the gap stays over 30% (estimate).
- **Against Airbnb (channel §10):** it nets **£50.80 per £100 Smoobu** (ex VAT £42.34), against **£63.38 on today's P12 Airbnb 28-night card** (0.750 host side): about **-£591** over the stay. **On long stays Booking.com now nets below Airbnb**, the reverse of the channel model (£97.75 vs £84.50). Booking.com discounts are kept (policy); the levers are the PriceLabs-side cuts on windows that can sell as 28-night stays, and the question to you in row 26 (does Last Minute 15% / Genius 15% belong on 28+ night stays on P12?).
- It replaces the cancelled 20 Jan-20 Feb stay (31 n, £98.42 a night) at £100.35 a night, slightly better on the overlap; **15 of the reopened nights resold** (occupancy).

**What is open now:** **6 Jan** (one night between the 28 Dec-6 Jan stay and the new arrival; Reyhan's **+25% min 1, £281**) and **4 Feb onward** (4 Feb-3 Mar: 28 nights, **£6,044**, min 3; cards -15% to +2% vs the comp median, P33-P50, inside the quality line; comp-east). 3-5 Jan is booked, not open (comp-east correction of the brief).

| View | Next 30 (2-31 Jan) | Next 60 | Pace 30 / 90 vs STLY |
|---|---|---|---|
| **Handback-aware (policy as written, KPI totals)** | **no inventory; the stay is excluded** | no inventory | n/a |
| **Continuing** | **29/30 = 96.7%, £3,332.30** (was 5/30 = 16.7%) | **32/60 = 53.3%, £3,633.35** | **+6 n / +£381.94 / +12.9%** (was -63.4%); 90 d -24.1% (was -78.5%). **Class Soft -> Compressed** |

**The call (row 4; a-p12-handback-0412, day 30): January is settled in practice; decide what happens from 4 Feb.**
- **First, update `policy.json handbacks.P12`** (record: managed to at least 3 Feb). As written it makes the handback-aware KPIs exclude a confirmed 28-night stay and makes `rm/analyse.py` drop P12 from the KPI pack (`rate_leak` null; manual -44.1% ex VAT / -32.9% incl. VAT).
- **(A) Hand back after this stay:** block every night from 4 Feb in Smoobu (2699998, "Blocked channel", all channels, **including the P12 Vrbo copy**, which already carries the stay: next_30 97%).
- **(B) Continue:** hold the February -5% DSO (comp-east: every February stay inside the quality line; `recommend` +10% rests on one £100-a-night stay, so a hold, not a raise); **Airbnb Monthly 25% -> 20%** (4 Feb-4 Mar host side £4,533.00 vs £4,835.20: **-£302.20**); **Airbnb Weekly 18% -> 15%** (new today: 4-11 Feb £1,065.67 vs £1,227.40, **-£161.73**; yesterday's 1-8 Feb card showed 15.0%; where it is set NOT CHECKED) (channel §5; rows 16).
- **Either way:** 6 Jan +25% -> 0%, keep min 1 (-£56 list; section 1); remove the dormant 31 Dec -15% rows on 7 Jan-3 Feb; read the old 20 Jan-20 Feb cancellation fee / payout (a-bcom-cancel).
- **a-p12-hold is moot (done today):** 28 of its 29 nights (6 Jan-4 Feb) are sold; the one open night, 6 Jan, now carries a new row handled under a-reyhan-0201.
- **18 Oct raised group (occupancy):** P12 continuing **+49 n / +£6,491.60** (was +21 / +£3,681.84); handback-aware +11 / +£1,639.74 (unchanged).

## 4. Scott Ellis Gardens (3588993, unmapped): a second sale (6-14 Feb, CNY and Valentine) at 0.720; the 17-22 Jan stay is live; the engine lifts February

**Source:** occupancy; channel §2, §8, §11; comp-central Overnight, Summary, call 5; pricelabs H3, H4; market §2a-§2b, §4.

**The sale (Smoobu GET; no guest data)**
- **Airbnb, 6-14 Feb (8 nights, 6-13 Feb), room £1,579.00 (ADR £197.38), lead 36 days**, created 1 Jan 10:06 (Smoobu). It covers **Chinese New Year (7 Feb) and Valentine Saturday (13 Feb)**. Host fee £270.32 (15.5%); payout £1,473.68; not yet paid.
- **Paid vs price (channel §2):** Smoobu / PriceLabs list at booking **£2,193 (£274 a night)**; paid **0.720 = 0.9 x 0.8 exactly**. Against policy (8 nights: weekly 15%, £1,864.05) **-£285.05**; against policy with the 20% Special offer we keep (£1,754.40) **-£175.40 (the hidden 0.9)**. **No second 0.9 this time** (the 17-22 Jan stay's extra 0.9 does not appear on an 8-night stay, so yesterday's "5+ night -10%" reading is not supported). SEG's Smoobu rule screen and this stay's Airbnb breakdown: NOT CHECKED.
- **Comps, same dates (comp-central):** £218.00 a night host side incl. cleaning = **kept P0 / -24%** (£285, n 4), **wider P20 / -24%** (£287.50, n 15); room under NL P25 on all 8 nights (£229-£252), NL P50 £290-£297. The stay sold at the bottom of the set.
- **Net:** about £1,334.26 on the room = **£60.84 per £100 Smoobu** (channel §10).
- **a-airbnb-rules ledger, day 65: £8,562.57 confirmed / £11,161.43 including estimates; 17 of 18 post-21 Oct Airbnb bookings below policy** (+£285.05 today: £109.65 is the visible Special offer beyond the weekly, £175.40 the hidden layer).

**Is the 17-22 Jan stay live? Yes (closes yesterday's doubt).** comp-central: the "Cancellation Host Fee / Payout" labels appear on **21 of 21** Airbnb records in the window, including completed stays (P05 15-21 Dec, SEG 21-26 Dec) and the two real cancellations, so they are a generic Smoobu label; Smoobu and PriceLabs hold 17-22 Jan Booked. Live status inside Airbnb: NOT CHECKED.

**t-seg-linen-0101 stays open:** the card fees are still £165 (£150 cleaning + £15 linen) on every SEG card; the new record lists no PASS_THROUGH_LINEN_FEE line, but PriceLabs ADR implies £165 of fees (channel §11). Whether it was charged: inference.

**What the engine did (pricelabs H3-H4; comp-central)**
- **Before the booking (31 Jan-5 Feb, logged rows):** 31 Jan £226 -> £298; 1-3 Feb £219 / £219 / £217 -> £264 / £264 / £262; 4 Feb £226 -> £290; 5 Feb £288 -> £332 (min 4 -> 2). Reyhan's -15% -> -10% explains about 6% of these rises; the rest is the engine (uncustomized 266 -> 331 on 31 Jan).
- **After the booking (14 Feb-1 Mar, no log row): +£32 to +£46 a night, +£598 on 16 nights (unlogged).** The 14 Feb reason: seasonality -24% (£342), demand 0%, **OBA -6%** (£321), the older DSO -6% (£302); comp-central reads OBA -6% on 15 Feb. OBA eased as the booking lifted 31-60-day occupancy (inference; yesterday's OBA on these dates NOT CHECKED).
- **16 Jan £320 -> £257** under the new -5% min 2 (OBA -20% there).
- **SEG net on open nights: +£1,023** (+£461 logged, +£562 unlogged).

**Where SEG sits**
- **Next 30 (2-31 Jan): 6/30 = 20.0%, £903.96** vs NW8 26% (the sale is outside the window; PriceLabs' 23% uses a 1 Jan window). **Next 60: 14/60 = 23.3%, £2,482.96** vs 21% (+2; was 7/60). Still open: 2-16 Jan (15 n, £3,662, min 2-3) and 23-31 Jan (9 n, £2,757, min 3). **Tonight (2 Jan) is unsold at £367 (min 3).**
- Rating 5.0 (1); `quality_premium` applied as 0 (one review). `recommend(0.23, 0.26)`: **raise +5% on January stays at kept P0-P40 / wider P14-P47; hold 23-27 Jan (wider P50-P53, NL P50-P75) and 15-17 Jan (wider P60); February raise +5%** (next 60 +4).
- Open cards still exactly 0.720 of Smoobu (3-7 Jan £704.16 vs £978; 24-28 Jan £809.28 vs £1,124; 14-18 Feb £858.96 vs £1,193) (channel §2, §9).
- Unsellable arrivals: 16 Jan (min 2, £257) and **5 Feb (min 2, £332; new, before the 6 Feb arrival)** (occupancy).

**SEG, one call (reconciliation; row 14):** comp-central (3-7, 10-14 Jan and 31 Jan-3 Feb -10% -> -5%, +£187; hold 24-28 Jan and 15-16 Jan; February -6% -> 0%, +£299; about +£486) vs market (+£699: the -10% windows -> 0% +£535; 4-5 Feb 0% +£33; other January -8% -> 0% +£131; keep -6% on 14-28 Feb).
- **3-7, 10-14 Jan and 31 Jan-3 Feb: -10% -> -5% (+£188 list; comp-central).** This is the `rm/positioning.py` size (`recommend` +5%). market's 0% is larger than the rule and not taken: NW8 4-31 Jan is only +2.0 vs STLY and SEG is wider P43-P50 on several of these stays.
- **24-28 Jan: hold -10%; 15-16 Jan: hold -5% min 2** (comp-central: wider P44-P60, NL P50-P75; market recognises 15-16 Jan).
- **14-28 Feb: keep -6% (market; stated override of comp-central's 0%)**: NW8 15-18 Feb -7 to -11 vs STLY, NL already P50-P75 on most February nights, and the engine lifted these nights +£598 overnight on its own. Unchanged from yesterday.
- **8-9, 23, 29-30 Jan -8% and 4-5 Feb -5%: hold** (no comp call; market's +£164 to 0% is not taken for the same reason as above).
- **Base: hold 450; do not accept the recommended 433.** Keep the 20% Special offer; add no offer or cut. The hidden 0.9 is row 7.
- Booking.com: NOT CHECKED (WAF).

## 5. P11 Camden: the Vrbo copy now carries the 3-10 Jan block; author still unknown; the Masters gap now sits above the comps

**Source:** occupancy; channel §3; pricelabs H1, M6; comp-central call 4; market §3-§4.

**The block (t-p11-block-0101)**
- Smoobu "Blocked channel", arrival 3 Jan / departure 11 Jan (nights 3-10 Jan), £0, created and last modified 31 Dec 17:39:09 (Smoobu); **unchanged**. **Who made it and why: NOT CHECKED** (Smoobu has no author field).
- **PriceLabs' P11 Vrbo copy now shows 3-10 Jan unavailable** (`get_listing_prices`: occupancy 1, "Unavailable", `user_price` -1; refresh **1 Jan 20:14:36Z**, push 20:15:13Z; listing_data next_7 100%, next_30 43%, the same as 3064196). **Yesterday's Vrbo-copy flag is resolved on the PriceLabs side** (channel, pricelabs H1). occupancy notes the copy's price fields still list £140-£155 (£1,155) on those nights; the availability flag is what counts. **Live Vrbo: NOT CHECKED (proxy 403).** Booking.com: NOT CHECKED (WAF).
- **Still open:** the author and reason, live Vrbo, and whether Camden stays with us (t-p11-block2029-2311). The id stays open.
- **Reporting:** occupancy excludes the 8 blocked nights: **next 30 4/22 = 18.2%** (13.3% of 30) vs 30%; pace 30 **-18 n / -£2,122.92 / -76.5%** (was -66.4%; roll only; STLY incomplete). PriceLabs' 43% counts the block as occupied; comp-central's booked-only estimate is about 23%.

**Masters (10-17 Jan) after the 1 Jan saves**
- 11-14 Jan now **£142 / £149 / £157 / £159, min 3 / 3 / 2 / 2** (11-12 Jan -10%, 13-14 Jan -5%; Smoobu). **13 Jan is sellable again; the gap sells as 11-14, 11-15, 12-15 or 13-15; 11-13 and 12-14 stay closed** (min 3 on arrival 11-12 Jan).
- comp-central: **11-14 Jan list £221 = kept P75 / +5%** (£211, n 8); **13-15 Jan £256 = kept P80 / +8%** (n 5). The comps added no Masters premium (kept £215 -> £211). market: 12 Jan now £149, still £6.3 under F, but Camden 35.3% is only +0.7 over the fortnight mean, so it **drops out of missed compression on the market test**, not on price.

**Reconciliation (row 13; one call):** comp-central (hold 11-14 Jan; 11-12 Jan min 3 -> 2; 18-31 Jan -> 0% +£163; February -> 0% +£224; about +£387) vs market (+£361: 12 Jan -> 0% +£17, 13 Jan -> 0% +£8, 24-28 Jan -> 0%, 22-23 Jan and 29 Jan-28 Feb -> 0%; recognise 11 / 14 Jan and 18-21 Jan -8%).
- **11-14 Jan: hold the price (comp-central); 11-12 Jan min 3 -> 2** (gap fill, row 20). market's 0% on 12-13 Jan is not taken: the list is already kept P75-P80 / +4% to +8%.
- **18-21 Jan: -8% -> -2% (+£38; neither section's figure, as yesterday):** comp-central's 0% rests on P17 / -19%; market's "recognise -8%" on Camden -0.4 vs STLY. -2% is where the nights stood before 31 Dec.
- **22-31 Jan and 7-28 Feb: -> 0%** (both sections; +£112 on 22-31 Jan, +£224 on February). Camden 24-28 Jan +6.7, February +6.7 vs STLY; CNY 7 Feb +11.0; comp-central kept P0-P43, NL under P25 on 9 of 14 January nights; February `recommend` raise +5%.
- **Total about +£375 list** (estimate). **Gated on the block question (row 5):** if Camden is going back to its owner, these rows stop.
- Unsellable arrivals (row 20): 14 Jan (min 2, £159), 30 Jan (min 3, £191), 31 Jan (min 3, £155; twelfth day asked).

## 6. PriceLabs refresh (t-pl-push-1811, day 46): the 20:09Z wave was saves; EW19's push had no save; none over 24 h

**Source:** pricelabs waves, M1, M2, morning wave; occupancy; market §2a; comp-east; comp-central; comp-west.

| Item | Today | Reading |
|---|---|---|
| 1 Jan 20:09:43-20:18:20Z wave | each listing refreshed and pushed 16-85 s after its own last save | **Save-triggered** (all five sections agree) |
| **EW19 20:18:19Z refresh / 20:18:20Z push** | **no log entry**, 8 s after EW13 | trigger NOT CHECKED; a linked refresh with EW13 (same address) fits (inference) |
| 2 Jan early job | P02 00:09:55 to P14 06:27:42Z (blocked / handback listings and P14), no log entries | the listings not pushed since the previous morning; roughly 24-hour interval (inference) |
| Yesterday's 08:15Z wave (EW13, EW19, P05) | no longer visible (`last_date_pushed` keeps only the latest push) | whether it repeated on 1 Jan: NOT CHECKED |
| **P14** | pushed **2 Jan 06:27:42Z** | **not stale**; £536 = Smoobu on 60 of 60 |
| Over 24 h | **none at the 07:01Z read** (P02 Vrbo copy excepted: last push 24 Feb 2026, about 312 days; intentional block, t-p02-vrbo) | **the wave (a) listings cross 24 h at 2 Jan 20:09-20:18Z** unless a save or job triggers them first (re-read after 20:20Z, NOT CHECKED) |

- **Sync is clean everywhere checkable:** 0 open nights over £2 on P12 (29), P11 (43), P13 3064856 (60), P05 (41), P14 (60), P06 (19), P20 (34), P04 (51) (pricelabs M1); the 1 Jan file also matched on all 28 P12 stay nights (£4,701 both sides). Unverifiable: 3090701, SEG, EW13, EW19 (no Smoobu column), P03 (Channex).
- **Refresh rule so far (answered by the logs):** a DSO save triggers refresh + push on that listing within about 15-85 s, and on its Vrbo copy within about 1-5 minutes. **Still for PriceLabs support (row 21):** each listing's scheduled refresh time; why EW19 refreshed with EW13 without a save; whether Sync Now / Refresh All are logged.

## 7. Engine layers (t-pl-1819dec-0412): OBA profiles unchanged; SEG eased after its sale; P06 deepened; P20 February slid

**Source:** pricelabs H2, H4; comp-central (SEG 15 Feb / 16 Jan, P06 25 Jan reasons); comp-west (P13 16 Jan, P20 18 Feb reasons); comp-east (P20 16 Jan, P04 27 Jan); market (P05 24 Apr).

**OBA profiles (`get_customizations`, no change since 1 Jan):** **"Aggressive"** on P11, P04, P13 3064856, P20, P06, EW13, P05; **"Market Driven"** on SEG only; **"Custom"** on P12 (plus Booking Recency "default").

| Listing / night | Chain (`reason`) | Market on the night | Reading |
|---|---|---|---|
| **SEG 14-15 Feb** | seasonality -24% £342 -> **OBA -6%** £321 -> DSO -6% £302 | NW8 15-18 Feb -7 to -11 | **eased after the 6-14 Feb sale**; February non-DSO nights +£32-£46 |
| **P06 25 Jan** | 240 -> **OBA -15% (was -10%)** -> DSO -10% = £184 -> **min £185 applied** | Marylebone 24-28 Jan +5.2 | **OBA cancelled Reyhan's ease** (numbers only) |
| **P13 3064856 16 Jan** | seasonality -19% 218 -> demand +1% 222 -> **OBA -30%** 155 -> Recency -6% 145 -> DSO -10% **131** | SB 15-16 Jan +8 to +13 | fell £154 -> £131 overnight; 3090701 £149: **the only twin split is the engine** |
| **P20 18 Feb** | seasonality -23% 254 -> demand +9% 276 -> **OBA -5%** 263 | CW February -0.9 | **February slid 5-7% with no DSO change** (OBA turning on at this lead, inference; only 18 Feb read) |
| P20 16 Jan | 330 -> 244 -> 250 -> Orphan -20% 200 -> **OBA -5% (was -10%)** 190 -> DSO +50% **285** | CW 16 Jan +1.4 | rose £269 -> £285 under the same row |
| P04 18 Jan / 27 Jan | seasonality -18% £164 -> **OBA -10%** £147 -> DSO -10% **£133**; 27 Jan OBA -10% now applied | Barking 18-20 Jan weak | 18-20 Jan fell £17 a night with no save |
| P12 6 Jan | seasonality -26%, demand +1% (£225), **OBA 0%**, DSO +25% -> **£281** | Mile End -5.8 | the price is all the DSO |
| **P05 24 Apr** | base 580 -> seasonality -3% 561 -> **Demand Factor (Conservative) +45%** -> **£814**; no DSO; PriceLabs `optimal_price` £874 | SJW 24 Apr 43.2% (+27.3), P75 £914 | **fell from £897 while the market rose** (section 8) |

- **Unlogged engine moves 1 Jan -> 2 Jan** (pricelabs H4): **SEG +£562** (14 Feb-1 Mar +£598); **P03 -£140** (intentional block, numbers only); **P20 -£83** (18-21 Feb -£13 to -£17; 16 Jan +£16); **P13 -£72 / -£56** (3064856 16 Jan £154 -> £131, OBA -30%; 30 Jan £165 -> £153 on both); **P04 -£51** (18-20 Jan); **P05 -£50** (2 Mar); **P06 -£41** (21-23 Jan); **P11 -£38** (31 Jan £171 -> £155); EW19 +£33; EW13 +£17; P12 -£27; P14 £0. 2 Mar fell on most listings (far-edge step; inference).
- **Reading (unchanged):** the OBA reads our own occupancy, not our lead over the market. It holds -30% on P13 3064856 in the strongest forward market in the book, -15% on P06 and -10% on P04 / P20 where we lead the market; SEG shows what Market Driven does after a sale. **Ask PriceLabs why** (row 17); set **OBA Market Driven (or off) on P05, P20 and P04 first** (booked 47% / 50% / 33% vs market 30% / 24% / 13%), then EW13, P13 3064856 (or match it to 3090701), P06 (part of row 6).

## 8. P05 St John's Wood: Reyhan eased January and February; still kept P0 on most stays; Marathon nights fell under P75

**Source:** occupancy; pricelabs H1, H4; comp-central Summary and call 2; market §2a, §3-§4.
- **Forward:** next 30 **14/30 = 46.7%** vs 30% (+17). Next 60 20/60 = 33.3%. `quality_premium` **+0.096** (4.74 (43) vs 4.50 (17)). `recommend`: raise +5% on 4-7 Jan (next 7 level with the market), **raise +19.6% on 8-28 Jan**, raise +5% in February. Base 580 = recommended. No booking, no cancellation.
- **Rows live after 1 Jan:** 4-7 Jan -12%; 8-9 and 10-11 Jan -10% (29 Dec); 21-28 Jan -12%; 2-3 Feb -8%; 11-25 Feb -5%.
- **comp-central:** 4-7 Jan £306 = kept P0 / -16% (n 2); 8-11 Jan P0 / -14%; 10-12 Jan P0 / -15%; **21-24 Jan P33 / -6%** (was P0); 24-27 Jan P0 / -12%; 2-5 Feb P33 / -10%; **Valentine 12-16 Feb kept P0 / -22% (n 1), wider P20 / -6%**; half term 15-18 Feb kept P20 / -21%. NL under P25 on 4-7, 10, 11 Jan; P25-P50 elsewhere; market 24-31% on 11-14 Feb vs STLY 8-16%.
- **market:** SJW 4-7 Jan -2.2 and 21-28 Jan -3.8 vs STLY (below); **11-14 Feb +17.9 / +12.8**; **14 Feb is the largest missed compression night, £14.5** (381 vs F £395.5; England v France and Valentine); P05 Tue 16 Feb half-term calendar night £4.3 under F.
- **London Marathon (24-25 Apr): 24 / 25 Apr fell to £814 / £762** (1 Jan £897 / £833) through the engine's demand factor (no DSO), while SJW 24 Apr is at 43.2% (+27.3) and the 4-BR **P75 rose £878 -> £914** (25 Apr P75 £792). **Both nights are now under P75.** Only a 24-29, 25-29 or 26-29 Apr stay can sell (min 5 / 4 / 3 after the 1 Jan saves).

**Reconciliation (rows 8, 9, 22; conflict 4):** comp-central (+£920: 21-28 Jan -12% -> 0% +£406; 4-7 Jan +5% +£63; 11-25 Feb -5% -> 0% +£307; 13-14 Feb +10% +£83; 2-3 Feb -8% -> 0% +£61) vs market (+£316: 11-12 Feb 0%; 13-14 Feb +10%; 24 Apr +10%, 25 Apr +9%; recognise the January -12%).

| Range | DSO today -> proposed | £ list | Which figure and why |
|---|---|---|---|
| **4-7 Jan** | -12% -> **-8%** | **+£57** | **comp-central's +5% (`recommend` on next 7, level with the market).** market's "recognise -12%" (SJW -2.2) is not taken: kept P0 / -16% and NL under P25 |
| 8-9 Jan | -10% -> **0%** | +£73 | carried (comp-central 1 Jan); today 8-11 Jan P0 / -14%, `recommend` +19.6%; no contrary call |
| 10-11 Jan | -10% -> **0%** | +£70 | carried; 10-12 Jan P0 / -15%, NL under P25 |
| **21-28 Jan** | -12% -> **-8%** | **+£136** | **the compromise level, as on 31 Dec and 1 Jan:** SJW 21-28 Jan -3.8 vs STLY (market) and 21-24 Jan already P33 / -6%; but 24-29 Jan kept P0 / -11% to -12% and next 30 is +17 points (comp-central's 0%, +£406, not taken) |
| 2-3 Feb | -8% -> **0%** | +£61 | comp-central (P33 / -10%); no contrary call |
| 11-12 Feb | -5% -> **0%** | +£41 | both (SJW +17.9) |
| **13-14 Feb** | -5% -> **+10%** | **+£125** | both (SJW +17.4 / +8.2; 14 Feb missed £14.5; P05 £52-£60 under the 4-BR P50; Valentine kept P0 / -22%) |
| 15-25 Feb | -5% -> **0%** | +£224 | comp-central (half term kept P20 / -21%; `recommend` raise +5%; 16 Feb £4.3 under F) |
| **24 / 25 Apr** | no DSO -> **+10% / +9%** | **+£150** (to about £895 / £831) | market (SJW 24 Apr +27.3, P75 £914; PriceLabs `optimal_price` £874): **new id t-p05-marathon-0201**; no comp evidence (outside the comp window) |
| **Total** | | **about +£787 list to 25 Feb + £150 April** | every proposed card stays inside the +9.6% quality line |

- **Unsellable arrivals** (row 20): 11 Jan (min 2, £309), 27-28 Jan (min 3, £371 / £379), 5 Feb (min 2, £414).
- kpi_pack paid-vs-price -14% / rate_leak -23.3%: roll (2 Jan £637.74 out, 31 Jan £330.10 in) and `booked_price` moves, not real (channel §7).

## 9. P13 Shepherd's Bush: Reyhan took the weeknights to -8% and February to -5%; 21-24 Jan still P0; twins identical again

**Source:** comp-west P13; pricelabs C1, H4; channel §6; occupancy; market §1-§4.
- **Forward:** next 30 **1/30 = 3.3%** (market 22%), Soft. **Pace -71.9%** (-6 n / -£647.03; was -52.4%: roll only; STLY incomplete). Next 60 1/60 = 1.7%.
- **Market:** Shepherd's Bush 2-BR **4-31 Jan +8.1 vs STLY; 17-21 Jan +13.4; 31 Jan-4 Feb +16.0**; Sun 3 Jan -14.3. Still the strongest forward market in January. comp-west's same-id medians are flat to slightly softer in January (16-19 Jan -5.2%, 15-17 Jan -8.2% n 3).
- **Rows live (both twins, identical; `get_listing_date_overrides`):** 3-7, 10-14, 17-21, 24-28 Jan **-8% min 3** (1 Jan); 8-9, 15-16, 22-23, 29-30 Jan -10% min 3 (29 Dec); **31 Jan-28 Feb -5% min 3** (1 Jan; the later save replaced a -8% on 31 Jan-4 Feb). Engine on top: OBA -30% on 3064856 and Booking Recency -6%.
- **comp-west:** 3-6 Jan 3064856 £149 = P11 / -22.0%, 3090701 P33 / -14.5%; 10-13 Jan P17 / -15.2% (at the quality line); 15-18 / 16-19 Jan P17-P20 / -22% to -27%; **21-24 Jan £168.33 on both = P0 / -31.3% (n 6)**; 24-30 Jan P20-P27 / -8% to -16%; **February P50-P71 (-8% to +7%), +8% to +25% over the quality lines**. `recommend` (next 60 3% vs 19%): **fix-listing (0%) on every stay; it never says lower.**
- Min 3 shuts out every 2-night stay: 2-4, 3-5, **5-7 Jan Tue-Thu**, 6-8, **8-10 Jan**, 13-15 Feb (Six Nations).

**Reconciliation (twins distinct; rows 15, 18; conflict 1):** comp-west (hold -8% on 3-14 Jan with min 3 -> 2; 8-9 Jan -8%; 15-20 Jan -4% / -5%; 21-23 Jan 0% / -1%; 24-30 Jan -7% / -8%; accept -5% on 31 Jan-28 Feb; 14-15 Feb +5%; EV £6) vs market (+£900 over both twins: 10-28 Jan -> 0% / -1%; gap nights 0% / -1%; 31 Jan-12 Feb -> 0% / -1%; 14-15 Feb +5% / +4%).
- **3-14 Jan: hold -8% on both (comp-west; Reyhan's save matches the call); min 3 -> 2.** market's 0% on 10-14 Jan is not taken: 10-13 Jan is already at the quality line. Prices differ on these nights, so the twins stay distinct.
- **8-9 Jan: -10% -> -8%** (comp-west; +£6).
- **15-23 Jan: 3064856 -> 0%, 3090701 -> -1%** (market; **stated override of comp-west's -4% / -5% on 15-20 Jan, as on 31 Dec and 1 Jan**): SB 17-21 Jan +13.4; 16-19 Jan P17 / -24.5% and 21-24 Jan P0 / -31.3%, where comp-west itself asks 0% / -1%. **+£129 on 3064856.**
- **24-28 Jan: 3064856 -8% -> -7%, 3090701 hold -8%; 29-30 Jan -10% -> -7% / -8%** (comp-west; the split exists so the twins stop being identical). +£18.
- **31 Jan-28 Feb: accept -5%** (comp-west; P50-P71 already); **31 Jan on 3090701 -6%** (the only identical night in that block). market's 0% / -1% on 31 Jan-12 Feb is not taken: the cards already sit over the median.
- **14-15 Feb: +5% (3064856) / +4% (3090701)** (both; SB 14 / 15 Feb +5.2 / +4.8; England v France; 14 Feb now £0.7 / £1.1 under F). +£38.
- **Total on 3064856 about +£191 list** (one flat; 3090701 about +£164 at its distinct levels). **Then untick "copy to children"** (row 18).
- **Airbnb Monthly still 25% on both (day 13 on 3090701):** 4 Jan-1 Feb **3064856 -£198.45, 3090701 -£210.45** vs policy 20% (channel §6; row 19).
- **a-p13-base-0312: keep base 270** (twenty-third day; the 16 Jan reason confirms base 270, min 110; rec 254 / 258 not supported).

## 10. P20 Waterford Court: 50% booked vs 24%; Reyhan eased to -10%; late January still P0; February slid on OBA

**Source:** occupancy; comp-east; comp-west; market §2a, §3-§4; pricelabs H4.
- **Forward: 15/30 = 50.0%** vs 24% (Soft by class); next 60 27/60 = 45.0% vs 17%. No P20 booking change. `recommend` raise +18.4% (comp-west) / +21.8% (comp-east).
- **Rows live:** 3-5 Jan **-10% min 3** (1 Jan); 6-7 Jan -10% min 2; 8-9 Jan -5%; 10-14 Jan -6%; 15 Jan -8%; **16 Jan +50% min 1**; 17-23 Jan -10% min 3; **24-28 Jan -10%** (1 Jan); 29-30 Jan min 2; 31 Jan -5%; 1-6 Feb -8% min 4; **7-11 Feb -10% min 3** (1 Jan); **12-17 Feb -5% min 4** (1 Jan, re-saved); 18-19 Feb min 3; 20-21 Feb min 2; 22-28 Feb -2% min 4.
- **Cards:** 3-6 Jan (check-in tomorrow) P12 / -10.2% (comp-west) / P22 / -6.7% (comp-east); **24-27 Jan £200 = P0 / -23.6%; all five stays 24-31 Jan P0**; 22-25 Jan P0 / -20% (comp-east); 7-10 Feb P33-P40 / -9% to -12%; half term 15-19 Feb P30-P36 / -10%; **16-17 Jan £369 card (room £285)**: comp-east band £242 (n 2, thin), comp-west P42 of the wider 1-night sample (median £429, n 12).
- **market:** CW 3-5 Jan **+11.2** (3 Jan darts final +13.4); **3 Jan cleared** (216 vs F £208.4 after the 1 Jan -10%); 16 Jan £285 vs F £207.3, now **£25 over the 2-BR P75 (£260)** with CW +1.4; **8 Feb (Cisco Live) new missed compression £1.5**; 12-17 Feb CW -3.8.

**Reconciliation (one 16 Jan call, one 3-5 Jan call; row 11; conflict 6):** comp-east (3-5 Jan -5% +£35; 6-7 Jan -5% +£23; 16 Jan +50% -> 0% min 1 -£95; 22-28 Jan 0% +£157; 7-11 Feb -5% +£59; 12-17 Feb 0% +£74; base 342 fits after the reverts, about +£265) vs comp-west (3-5 Jan 0% min 2; 6-7 Jan -5%; 22-28 Jan 0%; 7-11 Feb -2%; 12-17 Feb -2%; hold 16 Jan at £369 = P42; EV £155) vs market (3-5 Jan 0%; 7-11 Feb -8%; 16 Jan hold, trim first if still open on 9 Jan).
- **16 Jan: HOLD +50% min 1 (£285)** (comp-west and market): comp-east's 0% rests on a 1-night band of n 2; comp-west's wider 1-night sample (n 12) puts the card at P42. **Review on 9 Jan:** if still unsold, it is the first night to trim (market).
- **3-5 Jan: -10% -> -5%, min 3 -> 2** (comp-east's size, comp-west's min 2; **+£35**). The 3 Jan missed compression has cleared at -10%, and at -5% the card stays under both comp medians; comp-west's and market's 0% would put 3-6 Jan at about P50 / -2.7%. Check-in tomorrow, so this is the last chance for 3 Jan.
- **6-7 Jan -10% -> -5% (+£23):** all three agree.
- **22-28 Jan -> 0% (+£157: 22-23 Jan +£47, 24-28 Jan +£110):** both comp sections (P0 / -20% to -24%; at 0% 24-27 Jan still P11 / -17%). market's "recognise 24-28 Jan -10%" (CW +1.5) is not taken: P20 is 26 points ahead of its market and `recommend` reads raise.
- **7-11 Feb: -10% -> -5%, keep min 3 (+£59; comp-east)**: comp-west's -2% lands 7-10 Feb at P50 / -2.8%; market's -8% keeps a cut neither comp set needs; OBA -5% already takes part of the price down.
- **12-17 Feb: -5% -> -2% (+£44; comp-west)**: comp-east's 0% is not taken because CW 12-17 Feb is -3.8 vs STLY (market) and **min 4 is the binding issue** (row 30).
- **Base: recommended 342 vs 330 (your 350). comp-east estimates that 342 fits after the reverts** (every priced stay inside the x0.85 line and at most 2% over the median; linear scaling; floor and OBA not modelled). **Your call** (a-reyhan-1312).
- kpi_pack paid-vs-price -18% / rate_leak -25.8%: roll only (channel §7).
- Status: 5.0 (6) vs comp median 4.79 (19) / 4.705 (22); Airbnb capacity 6 vs policy 4 (day 45).

## 11. P06 Marylebone (reopening, day 25, numbers only), P14, P01, P02 / P03 / P07 / P09

**P06 source:** pricelabs C1, M4; comp-central call 3; occupancy; market §2a.
- Smoobu "Blocked channel" still starts 31 Jan 2027; policy lists P06 as blocked with no date. **Nothing sold.** 19 open nights (4-12 and 21-30 Jan) list at **£3,875 (was £3,879, -£4)**.
- **Floor:** min 185 **now binds on 25, 26 and 27 Jan** (no longer on 6-7 Jan, now £196 / £194); 15.8% of open nights. **9 nights under £200; a £200 floor lifts them +£86.** At 0% DSO on 24-28 Jan about +£100 (comp-central, estimate).
- **Why the ease did nothing on 24-28 Jan:** OBA deepened -10% -> -15% over the same nights (25 Jan 240 x 0.85 x 0.90 = £184 -> min £185).
- Own cards kept P0-P20 (4-7 Jan £216 = P20 / -37%); NL under P25 on all 19 open nights; Marylebone 24-28 Jan +5.2, 4-7 Jan +7.0; `recommend` raise +5%; next 30 10/29 = 34.5% vs 31%. Unsellable arrivals: 12 Jan (min 2, £197), 30 Jan (min 2, £237); 29 Jan cleared by the 1 Jan min 2.
- **Decision (row 6):** **(A) Confirm the reopening:** record that P06 is blocked from 31 Jan 2027 only; **state the guest-paid floor (confirm 185 or restore 200)**; confirm or revert Reyhan's 1 Jan -10% pair and 29-30 Jan min 2 (and the 29 Dec rows); say whether OBA (-15% on 24-28 Jan) should act. **(B) Revert:** re-block the unsold 4-12 and 21-30 Jan in Smoobu and restore min 200. No P06 price is proposed.

| Ref | Item | Today | Evidence | Call |
|---|---|---|---|---|
| P14 | all nights | 1 Jan lapsed unsold; **tonight (2 Jan) unsold at £536 (min 4)**; 60 of 60 open at £536; pushed 06:27:42Z (not stale); 0% booked vs market 19-33%; Primrose Hill comps cut Masters again, so 11-15 Jan is kept P100 / +254% and 14-17 Jan P100 / +192% | occupancy; pricelabs M4; comp-central call 8 | **numbers only; confirm or revert the £536 minimum (a-reyhan-2312, row 45)** |
| P01 | handed back | pushed 2 Jan 06:11:23Z with no save | policy | off the agenda |
| P02 / P03 / P07 | blocked | no save; P02 1-BR below P25 on 15 of 60 dates; P03 below the 3-BR P25 on **56 of 60** (n 28, indicative); engine P03 -£140; P07 band £169-£191 | intentional blocks (comp-west, comp-east) | numbers only; **P02 Vrbo copy last push 24 Feb 2026 (about 312 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5) vs 4.545 (25.5); comps 49956451 / 52679401 / 1501211872839579235 unpriced | comp-east | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H4, M2, M6; market §1-§4; comp-central EW and calls 6-7.

- **EW13:** in residence to 3 Jan; **3 Jan still a Smoobu "Blocked channel" record** (created 27 Dec 10:15 (Smoobu); author NOT CHECKED); the 4 Jan-8 Feb stay arrives in 2 days, intact (its record was re-stamped 1 Jan 18:36 with no value change). **EW19:** the 31 Dec-21 Feb stay is in residence, intact.
- Next 30 (2-31 Jan): **EW13 29/29 = 100%** (3 Jan blocked), **EW19 30/30 = 100%**: Compressed by class. Next 60: EW13 36/59 = 61.0%, EW19 50/60 = 83.3%.
- **Market:** N1 1-BR **February 20.9% (-15.5 vs STLY)**, the weakest cell; March 16.1% (-3.7). NL 1-bed (comp-central): EW13 P50-P90 on every February night (P75-P90 on 15 of 21); EW19 21-28 Feb P75-P90, at or above P90 on 23 and 26 Feb.
- **Saves:** **EW13 new 1-31 Mar -5%** (1 Jan 20:17:25Z); no EW19 save; EW19's 20:18:20Z push had no save (section 6).
- **Engine:** EW13 February no save (21 open nights £4,056, +£17); EW19 21-28 Feb 8 open nights £1,820 (+£26); EW13 2 Mar £220 -> £189 (the March -5%).
- 13 EW 14 Feb is in the missed-compression list (£5.6) but N1 is -16.8 vs STLY that night: **no raise** (market).

**Reconciliation (row 12; conflict 7):** comp-central (EW13 8-28 Feb -5% -> 0% +£213, backed by own pace 63% vs 25%; EW19 21-28 Feb -5% -> 0% +£96; EW13 March -5% has no comp evidence: confirm or revert) vs market (N1 February -15.5 and March -3.7: recognise).
- **EW13 8-28 Feb: -5% -> 0% (£4,056 -> about £4,270, +£214)** (comp-central): kept P10-P30 / -27% to -31%, wider P34-P48 on every February stay; the OBA cut these nights with no booking reason. **It ranks low** because the 1-bed NL read (P50-P90) and N1 -15.5 do not back it; that is why nothing above 0% is asked.
- **EW19 21-28 Feb: -5% recognised (market); comp-central's revert (+£96) not taken** (unchanged): EW19 sits 1-bed P62-P73 / +20% to +38% and NL P75-P90+; N1 February decides.
- **EW13 March -5% (new) and EW19 March -5%: recognised** (N1 March -3.7; outside the comp window), as "confirm or revert" under a-reyhan-0201.

**Recommended setup (row 12; a-eaglewharf-0212, day 32)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 3 Jan | blocked in Smoobu | **confirm the block; no price ask** | comp-central call 6 |
| 2 | EW13 8-28 Feb | -5% (Reyhan 27 Dec); OBA -10% | **0%** (+£214); ask PriceLabs about the OBA | comp-central kept P10-P30, wider P34-P48 |
| 3 | EW13 March -5% (1 Jan); EW19 21 Feb-31 Mar -5% | Reyhan | **recognised** | market N1 Feb -15.5, March -3.7 |
| 4 | Minimum price | 150 (Reyhan 16 Dec) | **165** on both (confirm or revert) | no open EW night is under £165 |
| 5 | 20% Special offer | on (both) | **end on short stays (your call; visible discount)**; keep on 28+ night stays (they land at 0.800 = policy) | short EW cards 0.720 (carried) |
| 6 | Hidden Airbnb layers | 0.9 on short stays | **remove** (row 7) | channel §8 |
| 7 | Occupancy profile | OBA -10% February (EW13) | **OBA Market Driven or off on EW13** (row 17) | pricelabs H2 |
| 8 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

**`base_price`, min and max changed on no listing** (`listings.csv` 2 Jan = 1 Jan; P06 min still 185). PriceLabs recommended base moved on no listing (P20 still 342) (pricelabs M3).
- Base vs bedroom-matched P50 uses today's `market.csv` (P50 moved £3 or less). Open-night averages are over the open nights in the next 30.

| Ref | Base / PL rec (2 Jan) | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 199 | next 30 33.3% vs 13%; +14.3% vs 2-BR P50 £175; open average -30.8% vs P50 (4-7 Jan £107-£109, 24-25% under P25 £143); OBA -10%; no Airbnb listing carries the price | **Confirm 200 and record, or revert to 220.** Fix the Airbnb listing first (rows 1-2); the levers are the DSOs and the OBA (rows 10, 17) |
| **P05** | **580 / 580** | next 30 46.7% vs 30%; q +0.096; +2.3% vs 4-BR P50 £567; kept P0 on most stays | **Hold 580 and record it** (a-reyhan-1312). The levers are the DSOs and the OBA (rows 8, 9, 17) |
| P06 | 357 / 357; **min 185** | reopening unconfirmed; -15.4% vs P50 £422; floor binds on 25-27 Jan | **Hold** (numbers only); min 185 vs 200 is part of a-p06-reopen-0912 |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 284 | booked 18.2% (of 22) vs 30%; -1.4% vs P50 £290; Masters list now kept P75-P80 | **Hold 286** (rec 284 is within 1%); gate on the block (row 5) |
| P12 | 299 / 299 | +45.1% vs 2-BR P50 £206; continuing 96.7% of next 30 (the new stay); open 4 Feb-3 Mar at P33-P50 | **Hold; update policy.json and decide post-4 Feb (row 4)** |
| **P13** | **270** / 254 (3064856), 258 (3090701) | 3.3% vs 22%; +25.6% vs P50 £215; February P50-P71 at -5% | **Keep 270 and record it (twenty-third day); a cut to the rec is not supported** (the gap is the DSO + OBA -30% stack) |
| P14 | **565 / min 536** / rec 531 | 0% vs 22%; 60 of 60 at the minimum (special setup) | **Numbers only** |
| P20 | 330 (your 350) / **342** | 50.0% vs 24%; +35.8% vs P50 £243; `recommend` raise +18-22%; comp-east estimates 342 fits after the reverts | **Conflict: confirm 350, record 330, or take 342.** Your call; the DSO reverts come first (row 11) |
| Scott Ellis | 450 / 433 | +16.0% vs 3-BR P50 £388; next 30 20.0% vs 26%, next 60 23.3% vs 21%; two sales at 0.648 / 0.720 | **Hold 450; do not accept 433** (section 4) |
| Eagle Wharf 13 | 295 / 301 | +69.5% vs 1-BR P50 £174; next 30 100% (long stay); NL P50-P90 in February; 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 307 | +69.5% vs P50 £174; next 30 100% (long stay); NL P75-P90+ 21-28 Feb | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **P13 (twins distinct; section 9).** comp-west (hold -8% on 3-14 Jan, min 3 -> 2; 15-20 Jan -4% / -5%; 21-23 Jan 0% / -1%; 24-30 Jan -7% / -8%; accept -5% in February; 14-15 Feb +5%; EV £6) vs market (+£900 over both twins; 10-28 Jan and 31 Jan-12 Feb to 0% / -1%).
   - **3-14 Jan hold -8%, 24-30 Jan -7% / -8%, February -5%: comp-west** (10-13 Jan at the quality line; February P50-P71). **15-23 Jan 0% / -1%: market, stated override of comp-west's -4% / -5% on 15-20 Jan** (SB 17-21 Jan +13.4; 16-19 Jan P17 / -24.5%; 21-24 Jan P0 / -31.3%). **14-15 Feb +5% / +4%: both.**
   - **Which figure:** +£191 list on 3064856 (one flat), not market's £900, which adds both twins and asks 0% where the cards are already at or over the median.
2. **SEG (section 4; row 14).** comp-central (+£486) vs market (+£699). **Call: comp-central's -10% -> -5% on 3-7 / 10-14 Jan and 31 Jan-3 Feb (+£188, the `recommend` +5% size); hold 24-28 Jan and 15-16 Jan; keep -6% on 14-28 Feb (market, stated override of comp-central's 0%: NW8 15-18 Feb -7 to -11 and the engine already lifted February +£598).** market's 0% on the January windows is larger than the rule supports (NW8 4-31 Jan +2.0).
3. **P11 (section 5; row 13).** comp-central (+£387) vs market (+£361). **Call: hold 11-14 Jan price (comp-central; list kept P75-P80), 11-12 Jan min 3 -> 2; 18-21 Jan -2% (pre-31 Dec level; neither section's figure); 22 Jan-28 Feb 0% (both).** About +£375 list.
4. **P05 (section 8; rows 8-9, 22).** comp-central (+£920) vs market (+£316). **Call: 4-7 Jan -8% (comp-central's +5%, not market's recognise); 8-11 Jan 0% (carried, no contrary call); 21-28 Jan -8% (compromise: SJW -3.8 vs 21-24 Jan P33 but 24-29 Jan P0); 2-3 / 11-12 / 15-25 Feb 0% and 13-14 Feb +10% (both or no contrary call); 24 / 25 Apr +10% / +9% (market).** About +£787 list to 25 Feb plus +£150 in April.
5. **P04 (section 2; row 10).** comp-east (+£610) vs market (+£189; recognise 4-12 Jan -10% with Barking -1.0 / -12.3 / -7.1). **Call: comp-east's set (+£611 list on today's prices).** It contains every market event night (14 Jan, 8-10 / 18-20 / 26-27 Feb). market's "recognise" on 4-12 Jan is not taken: 4-7 Jan sits at £107-£109, 24-25% under the Barking P25 (£143), -13.3% vs comps all-in.
6. **P20 (section 10; row 11).** **16 Jan: hold +50% min 1 (£285)** (comp-west n 12, P42; market trim-first on 9 Jan) over comp-east's 0% (n 2). **3-5 Jan: -5% with min 2** (comp-east's size, comp-west's min) over comp-west / market 0%. 6-7 Jan -5% (all). **22-28 Jan 0%** (both comp sections; over market's recognise). **7-11 Feb -5% keep min 3** (comp-east). **12-17 Feb -2%** (comp-west; CW -3.8). Base 342: your call.
7. **EW13 / EW19 (row 12).** comp-central: EW13 8-28 Feb 0% (+£213), EW19 21-28 Feb 0% (+£96). market: N1 February -15.5. **Call (unchanged): EW13 0% (kept P10-P30 / -27% to -31%, own pace 63%), ranked low; EW19 -5% recognised; EW13's new March -5% recognised (N1 March -3.7).**
8. **P06 (numbers only).** comp-central, pricelabs and occupancy: floor binds on 25-27 Jan; 9 nights under £200; +£86 at £200. **Same fact; no price proposed** (a-p06-reopen-0912: confirm the floor or revert).
9. **P12 6 Jan.** market and comp-east both say +25% -> 0% (-£56; card £340 vs band £244, n 7; £60 over P75). No contrary call. **Call: 0%, keep min 1.**
10. **P11 forward occupancy.** PriceLabs 43% (counts the block as occupied); kpi_pack 0.103 (own window); occupancy 4/22 = 18.2% (block excluded); comp-central about 23% (booked-only estimate). **Occupancy's 18.2% is used.**
11. **SEG 17-22 Jan live?** comp-central: the "Cancellation Host Fee / Payout" labels are on 21 of 21 Airbnb records, including completed stays; Smoobu and PriceLabs hold it Booked. **Call: live** (closes yesterday's conflict 9).
12. **P12 occupancy view.** policy.json (handback 13 Dec) vs the confirmed 7 Jan-4 Feb stay. **Both views are shown; the headline figures are handback-aware because the policy file has not been changed; the policy entry needs your update** (row 4).

## Executive summary

1. **Barking: 1455 is on sale for tonight (critical, day 64).** The unsynced Airbnb 1455 sells 2-4 Jan at £488.75 while the in-house stay runs 27 Dec-4 Jan, plus the booked 15-17 Jan and the Booking.com 21-26 Jan stay at totals identical to the penny. No 2-4 Jan sale is visible yet (search cards; checkout NOT VERIFIED). The synced 1657 is HTTP 410 for a sixth day. **Block 1455 on 2-4 Jan now, then 14-20 and 21-26 Jan.**
2. **Reyhan saved 44 new PriceLabs rows on 1 Jan 20:09-20:17Z (critical; new id a-reyhan-0201).** Most soften the 31 Dec -15% rows to -10% / -8% / -5% (+£2,182 list on logged open nights); none reached 0%, and they triggered the 20:09-20:18Z push wave. **Three need your answer today:** P04 min 2 on 13-14 Jan (new) and 18-20 Jan (still live) against the 3-night rule; P13 copy-to-children again (twins identical on 16 nights); P06's £185 floor, now binding on 25-27 Jan because the OBA deepened to -15%. Also new: P12 6 Jan +25% min 1 (£281, £60 over P75) and P04 February -10% -> -12% against the comps.
3. **P12 sold 7 Jan-4 Feb on Booking.com (28 n, £2,809.76, £100.35 a night)** at 0.598 of the list in force and -42% vs the Airbnb 28-night comp median; it nets £50.80 per £100 vs £63.38 on Airbnb (about -£591). January is settled. **Update `policy.json handbacks.P12` (it still says 13 Dec and drops P12 from the KPI pack) and decide what happens from 4 Feb**: block from 4 Feb incl. Vrbo, or continue with the -5% hold and Airbnb Monthly 25% -> 20% / Weekly 18% -> 15%. **a-p12-hold is moot (done).**
4. **Scott Ellis sold 6-14 Feb on Airbnb (8 n, £1,579, CNY and Valentine) at 0.720 (0.9 x 0.8)**, kept P0 / -24% vs comps; -£285.05 vs policy. The hidden-layer ledger is now **£8,562.57 confirmed, 17 of 18 bookings below policy (day 65)**. The 17-22 Jan stay is live. The engine raised 31 Jan-5 Feb and 14 Feb-1 Mar (+£1,023 on open nights). Take the January -10% windows and 31 Jan-3 Feb to -5% (+£188); keep base 450.
5. **P11: PriceLabs' Vrbo copy now shows 3-10 Jan closed; the block's author is still unknown.** Reyhan's 13-14 Jan -5% min 2 applies part of yesterday's ask; the Masters list is now kept P75-P80, so hold it and take late January and February to 0% (+£375 list).
6. **Undo the cuts the comps still reject (about +£2,685 list: P05 £787, P04 £611, P11 £375, P20 £319, EW13 £214, P13 £191, SEG £188; EV about £683, upper bound)**, plus **P05 Marathon 24 / 25 Apr +10% / +9% (+£150)**, which fell under P75 on an engine move.
7. **Still open:** P06 reopening (day 25), the Airbnb hidden layers (day 65), both P13 Monthly 25% (day 13), the OBA question to PriceLabs and EW19's save-less push.

**Last 30 nights (3 Dec-1 Jan, 14 units with Smoobu history):** occupancy **36.0%**, ADR **£251.94**, RevPAR **£90.58**, revenue **£38,043.45**, **151 nights** (kpi_pack `portfolio_last30`; 1 Jan: 146 / £36,367.43 / 34.8% / £249.09 / £86.59).
- **Reconciliation (occupancy): window roll only.**
  - **2 Dec out: 2 n / £353.42** (P13 £179.15, P20 £174.27).
  - **1 Jan in: 7 n / £2,029.43** (P04 £134.59, P05 £637.74, P06 £260.62, P11 £280.61, P12 £205.90, P13 £252.29, P20 £257.68).
  - 146 - 2 + 7 = 151; £36,367.43 - £353.42 + £2,029.43 = £38,043.44 (pack £38,043.45, 1p).
  - **Lapsed unsold 1 Jan:** P14 only (£536, min 4).
- **Last 365 (2 Jan 2026-1 Jan 2027): 2,341 n, £446,775.86**, occupancy 49.3%, ADR £190.85, RevPAR £94.16 (1 Jan: 2,338 / £445,322.47 / 49.3% / £190.47 / £93.85).
  - 1 Jan 2026 out: 3 n / £441.46 (P02 £119.30, P12 £162.10, P13 £160.06). 1 Jan 2027 in (excl. P04, null in the pack): 6 n / £1,894.84. 2,338 - 3 + 6 = 2,341; £445,322.47 - £441.46 + £1,894.84 = £446,775.85 (pack £446,775.86, 1p).

**Next 30 (2-31 Jan), handback-aware: 54/201 = 26.9%, £10,044.27; ADR £186.00, RevPAR £49.97** (1 Jan: 58/202 = 28.7%).
- **Moves = window roll only** (the P12 stay is outside the policy handback date). 58 - 6 (1 Jan booked rolled out) + 2 (31 Jan: P05 £330.10, P20 £139.34) = 54; 202 - 7 + 6 (31 Jan inventory, P06 blocked from 31 Jan) = 201.
- **Continuing: 83/231 = 35.9%, £13,376.57; ADR £161.16, RevPAR £57.91** (1 Jan 63/232 = 27.2%). 63 - 7 + 3 + 24 (the P12 stay in the window) = 83; 232 - 8 + 7 = 231.

**Next 60 (2 Jan-2 Mar), handback-aware: 78/381 = 20.5%, £14,579.20; ADR £186.91, RevPAR £38.27** (1 Jan: 84/382 = 22.0%).
- 84 - 6 = 78; 382 - 7 + 6 = 381.
- **Continuing: 110/441 = 24.9%, £18,212.55; ADR £165.57, RevPAR £41.30** (1 Jan 89/442 = 20.1%). 89 - 7 + 28 = 110.
- **Unmapped, not in these totals:** Scott Ellis next 30 6/30 = 20.0% (£903.96), next 60 14/60 = 23.3% (£2,482.96); EW13 29/29 = 100% (£3,577.92), next 60 36/59 = 61.0%; EW19 30/30 = 100% (£3,868.15), next 60 50/60 = 83.3%.

**Pickup since 1 Jan: 2 new stays, 0 cancellations, no new block, no night reopened.** **P12 Booking.com 7 Jan-4 Feb** (28 n, room £2,809.76, made 1 Jan 19:19 (Smoobu), lead 6 d) and **SEG Airbnb 6-14 Feb** (8 n, room £1,579.00, made 1 Jan 10:06 (Smoobu), lead 36 d). `total_gbp` is room only; cleaning is on top.
- **7 days (made 27 Dec-2 Jan, mapped, confirmed): 5 bookings / 48 n / £7,529.88** (was 5 / 25 / £5,588.82): the P12 stay entered; P20 17-22 Jan (£868.70) left the window. Per unit: P04 1 / 5 / £443.81; P05 1 / 6 / £2,858.79; P11 1 / 3 / £370.32; P12 1 / 28 / £2,809.76; P20 1 / 6 / £1,047.20. **Handback-aware 4 / 20 / £4,720.12.** Unmapped SEG 2 / 14 n / £2,482.96.
- **Pace (kpi_pack `pace_30`):** **P12 continuing +6 n / +£381.94 / +12.9%** (was -63.4%; pace_90 -24.1%; class Soft -> Compressed); **P11 -18 n / -£2,122.92 / -76.5%** (was -66.4%; pace_90 -62.5%; roll only); **P13 -6 n / -£647.03 / -71.9%** (was -52.4%; roll only). STLY incomplete for all three. No STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.
- **Tonight (2 Jan): only P14 (£536, min 4) and Scott Ellis (£367, min 3) are unsold. P06 and P14 sold nothing.**

## What changed since 1 Jan

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): the P12 stay lifts the continuing view only

**Method (unchanged, occupancy):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33; room `total_gbp` from `data/snapshots/2027-01-02/reservations.csv`, joined to the 2 Jan Smoobu pull; cumulative; handback-aware counts only nights up to each unit's policy handback date.

| Group | Net since the rise (2 Jan) | 1 Jan | Change |
|---|---|---|---|
| **Raised group, continuing** | **+142 n / +£31,515.32** | +114 / +£28,705.56 | **+28 n / +£2,809.76 (the P12 stay)** |
| **Raised group, handback-aware** | **+104 n / +£26,663.46** | same | none (the stay is after the policy handback date) |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays) | **+62 n / +£17,676.91** | same | none |
| Raised, like-for-like, continuing | **+100 n / +£22,528.77** | +72 / +£19,719.01 | +28 / +£2,809.76 |
| Unraised (P02, P08, P10, P14, P20) | **+81 n / +£14,615.47** | same | none |
| P04 (comparison) | **+68 n / +£8,169.09** | same | none |
| P13 (comparison) | +31 n / +£4,992.51 | same | none |

| Ref | Net since 18 Oct (2 Jan) | Change vs 1 Jan |
|---|---|---|
| P01 | 0 / £0 | none; handed back after 20 Dec |
| P05 | +42 / +£15,258.86 | none |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | -3 / -£244.70 | none (handed back) |
| P11 | +6 / -£322.76 | none |
| P12 | continuing **+49 / +£6,491.60** (was +21 / +£3,681.84); handback-aware +11 / +£1,639.74 | **+28 / +£2,809.76 continuing** |

- **Reading: hold the bases.** The P12 stay sold at £100.35 a night (0.598 of list), so it supports occupancy, not the price rise. P11's net £ is still negative.
- **Context only (occupancy; 75-day windows by `booked_on`, current status):** raised group 50 made / 281 n / £56,155.26 on 19 Oct-2 Jan (35 / 191 n / £40,546.56 still confirmed). Different stay seasons, so this does not isolate the price rise.

### Per property
| Ref | Change since 1 Jan |
|---|---|
| P01 | Handed back; pushed 2 Jan 06:11:23Z with no save |
| P02 | Intentional block; push 2 Jan 00:09:55Z (no save); Vrbo copy last push 24 Feb 2026 (about 312 days) |
| P03 | Intentional block; Channex push 04:02:17Z (no save); engine -£140; below the 3-BR P25 on 56 of 60 dates |
| P04 | No booking change; **1657 still HTTP 410 (day 6); 1455 on sale for tonight 2-4 Jan (£488.75, was £451.77), 15-17 Jan and 21-26 Jan (day 64)**; Reyhan's 1 Jan rows: 4-17 Jan and 21-31 Jan -10%, **13-14 Jan min 2 (new)**, **February -10% -> -12% min 3**; 18-20 Jan min 2 still live; -£103 logged, -£51 engine; next 30 33.3% |
| P05 | No sale; **Reyhan eased 4-7 / 21-28 Jan to -12%, 2-3 Feb -8%, 11-25 Feb -5% (+£583)**; April / May minimums set; **Marathon 24 / 25 Apr fell to £814 / £762 (engine), under P75 £914**; next 30 46.7% |
| P06 | No sale; Reyhan's 4-7 / 24-28 Jan -10% and 29-30 Jan min 2 (+£37); **OBA deepened to -15% on 24-28 Jan; floor binds on 25-27 Jan; 9 nights under £200 (+£86 at £200)**; 19 open nights £3,875; next 30 34.5% |
| P07 | Intentional block; pushed 2 Jan 06:11:10Z; numbers only |
| P08 | Handed back; pushed 2 Jan 05:49:02Z |
| P09 | Handed back; pushed 2 Jan 06:01:20Z |
| P10 | Handed back; pushed 2 Jan 06:11:11Z |
| P11 | 3-10 Jan block unchanged (author NOT CHECKED); **PriceLabs Vrbo copy now shows 3-10 Jan closed**; Reyhan: 11-12 Jan -10% min 3, **13-14 Jan -5% min 2 (13 Jan sellable again)**, 18-21 / 24-28 Jan -8% (+£78); pace -76.5% (roll); next 30 4/22 = 18.2% |
| P12 | **Sold 7 Jan-4 Feb on Booking.com (28 n, £2,809.76, 0.598 of list, -42% vs comps)**; continuing next 30 96.7%, pace +12.9%; **6 Jan +25% min 1 (£281)**; 4 Feb -5%; Airbnb Weekly 18% (new) and Monthly 25%; `policy.json` still says handed back 13 Dec; **a-p12-hold moot** |
| P13 | No sale; **Reyhan: weeknights 3-28 Jan -8%, 31 Jan-28 Feb -5% (+£452 / +£500), copied to 3090701 again; twins identical on 16 nights (17-31 Jan, 3 Mar)**; 3064856 16 Jan £131 (OBA -30%); 21-24 Jan P0 / -31.3%; next 30 3.3%, pace -71.9% |
| P14 | 1 Jan lapsed unsold; **tonight unsold at £536**; pushed 2 Jan 06:27:42Z (not stale); comps cut Masters, kept P100 |
| P15 | Not connected (t-unmapped) |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped) |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | No sale; Reyhan eased 3-5 / 24-28 Jan / 7-11 Feb to -10%, 12-17 Feb -5% min 4 (+£76); **February slid on OBA -5% (-£83 engine)**; 16 Jan £285 (£25 over P75); 3 Jan missed compression cleared; next 30 50.0% |
| Scott Ellis | **Sold 6-14 Feb on Airbnb (8 n, £1,579, 0.720 of list, kept P0 / -24%)**; 17-22 Jan confirmed live; Reyhan's -10% / -5% rows (+£461); engine +£562 (14 Feb-1 Mar +£598, OBA -6%); 5 Feb new unsellable arrival; next 30 20.0%, next 60 23.3% |
| Eagle Wharf 13 | In residence to 3 Jan; 3 Jan still blocked; long stay arrives 4 Jan (intact); **new March -5% (Reyhan)**; next 30 100% |
| Eagle Wharf 19 | 52-night stay in residence; **pushed 1 Jan 20:18:20Z with no save** (trigger NOT CHECKED); engine +£33; next 30 100% |

### Open plan items: status today
| Item | Status 2 Jan (evidence) |
|---|---|
| t-p04-doublebook | **Not fixed, day 64:** 1455 on sale over booked 2-3 Jan (**arrival tonight**; £488.75), 15-17 Jan and 21-25 Jan |
| t-p04-1657gone-2812 | **Not fixed, day 6:** HTTP 410 in two sections; 0 of 196 searches; cause NOT CHECKED |
| **a-reyhan-0201 (new)** | **44 saves + 18 copies on 1 Jan 20:09:05-20:17:25Z; +£2,182 on logged open nights; three conflict with standing decisions** |
| a-reyhan-0101 | **Partly replaced:** remaining live are P04 18-20 Jan min 2, P11 22 Jan-28 Feb -5%, and P12 -15% rows on the now-booked 7 Jan-3 Feb nights |
| a-reyhan-3012 | Not answered; 29 Dec rows not replaced (P05 8-11 Jan -10%; P13 gap nights -10%; the P20 rows not re-saved on 1 Jan; P06 min 185) stay live |
| a-p12-handback-0412 | **Day 30; January settled by the new stay; decide from 4 Feb; `policy.json` to update** |
| **a-p12-hold** | **Done (moot):** 28 of its 29 nights (6 Jan-4 Feb) sold on 1 Jan; 6 Jan is handled under a-reyhan-0201 |
| t-p12-monthly25-3112 | Unchanged: Monthly 25% (-£302.20 on 4 Feb-4 Mar); only if continuing |
| **t-p12-weekly18-0201 (new)** | P12 Airbnb Weekly line 18% on 4-11 Feb (£1,065.67 vs £1,227.40 at 15%; -£161.73); yesterday 15.0%; source NOT CHECKED |
| a-p06-reopen-0912 | **Day 25, unconfirmed; floor binds on 25-27 Jan (+£86 at £200)** |
| t-p11-block-0101 | **Vrbo copy in PriceLabs now closed 3-10 Jan (refresh 1 Jan 20:14:36Z);** author, reason and live Vrbo still NOT CHECKED: stays open |
| t-p11-block2029-2311 | Confirm Camden is not going back to its owner |
| t-seg-cancel-2712 | **Second sale (6-14 Feb) at 0.720; 17-22 Jan confirmed live;** OBA eased to -6% on 14-15 Feb; January -10% -> -5% (+£188); base 450 kept |
| t-seg-linen-0101 | Open: cards still £165 (£150 + £15); the new record lists no linen line |
| a-airbnb-rules | **Day 65:** ledger **£8,562.57 confirmed / £11,161.43 incl. estimates; 17 of 18** (+£285.05 SEG 6-14 Feb at 0.720) |
| t-pl-1819dec-0412 | OBA profiles unchanged; SEG eased after the sale; P06 deepened to -15%; P20 February -5%; question to PriceLabs open |
| t-pl-push-1811 | **Day 46: the 20:09Z wave was save-triggered; EW19's 20:18:20Z push had no save; none over 24 h at 07:01Z** |
| **t-p05-marathon-0201 (new)** | 24 / 25 Apr fell to £814 / £762 (engine demand factor) under SJW P75 £914: +10% / +9% |
| t-p05-valentine-2211 | Day 42: Reyhan eased to -8% / -5%; 0% / +10% still asked (row 9) |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (day 13 on 3090701) |
| t-p13-parent-2712 | **Not done; worse:** 6 more copied rows; 16 identical open nights |
| a-eaglewharf-0212 / a-reyhan-2112 | Day 32; EW13 8-28 Feb 0% (+£214); new EW13 March -5% recognised; floor / offer / mapping |
| a-p20-dec-0212 / a-reyhan-1912 / a-reyhan-2011 / a-reyhan-2812 | Eased to -10% on 1 Jan; 16 Jan held; 3-5 Jan -5% min 2; 22-28 Jan 0%; 7-11 Feb -5%; 12-17 Feb -2% |
| a-reyhan-2012 / a-reyhan-1612 | Not reverted; P05 / P04 / P13 rows as sized today |
| a-discount-cut | **Cuts eased, none removed.** P11 18-21 Jan -2%; 22 Jan-28 Feb 0% (+£375) |
| t-feb-compression-2312 | P13 14-15 Feb +5% / +4% kept; P05 / P04 / P20 February inside rows 9-11 |
| t-gapfill-2012 | **Cleared: P04 13 Jan, P11 13 Jan, SEG 15 Jan, P06 29 Jan; new: SEG 5 Feb;** others carried |
| t-rateleak-vat-3012 | Add: the P12 handback entry drops P12 from the pack (`rate_leak` null while the real P12 leak is -44.1% ex VAT) |
| t-comps | No replacement today; P20's two different replacements still to agree |
| a-bcom-cancel | P12 20 Jan-20 Feb and SEG 3-24 Jan fee / payout still NOT CHECKED (WAF) |
| a-tidy | Smoobu clock (UTC+1 inference) still unconfirmed; EW19 touch not returned by `modifiedFrom`; pagination fault day 37 |

- **Closed today: 1** (a-p12-hold, moot: its nights are sold). No other open item is fully fixed or moot: t-p11-block-0101's Vrbo-copy part is resolved on the PriceLabs side, but its author / reason and live Vrbo are still NOT CHECKED.
- **New today: 3.** **a-reyhan-0201** (the 1 Jan saves, confirm or revert), **t-p05-marathon-0201** (P05 24 / 25 Apr under P75 after an engine move) and **t-p12-weekly18-0201** (P12 Airbnb Weekly 18% vs policy 15%). Every other new fact belongs to an open item: the SEG sale to **a-airbnb-rules** and **t-seg-cancel-2712**; the P12 stay to **a-p12-handback-0412**, **a-bcom-cancel / a-p11-bcom-stack** and **t-rateleak-vat-3012**; the push waves to **t-pl-push-1811**; the OBA moves to **t-pl-1819dec-0412**. No done, dismissed or dropped id was reused; all three new ids were checked against the 209-id list (0 matches).
- **Open: 71** (69 - 1 + 3).

## Actions - 2027-01-02

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (the P04 double-booking exposure tonight and the missing listing, Reyhan's 1 Jan saves, P12, the P11 block, P06, the hidden layers). The rest follow by expected monthly £, then questions.

**Expected effect** = £ list change on open nights x the observed channel factor x the flat's booked share (Smoobu 2 Jan, handback-aware). These are **upper bounds, labelled estimates**; elasticity is not measured. List changes: `/tmp/claude-0/s/091863761857/scratchpad/strategy02/ev.py` (today's price x (1 + new DSO) / (1 + current DSO) per open night).
- **Channel factors** (comp-west 49 of 49 card fits; channel §8):
  - Airbnb **0.765** with the night at lead 1-28 (to 30 Jan) and **0.900** at lead 29+;
  - Scott Ellis and Eagle Wharf **0.720** (short stays; both SEG sales paid 0.720 or less, so this is itself an upper bound);
  - **P11 (Booking.com only) 0.756** (15-18 Jan booking);
  - **P04: booked share only, Booking.com only until an Airbnb listing carries our prices again** (rows 1-2).
- **Booked shares** (occupancy 2 Jan):
  - next 30: P04 0.333, P05 0.467, P11 0.182 (4/22), P13 0.033, P20 0.500, Scott Ellis 0.200, P12 continuing 0.967;
  - next 60: P04 0.167, P05 0.333, P11 0.192, P13 0.017, P20 0.450, Scott Ellis 0.233, EW13 0.610 (EW13's share is its long stay, so its February figure is a loose upper bound).

**Bounds** (`listings.csv` 2 Jan, unchanged): P04 £90-2,000; P05 £150-3,500; **P06 £185-800 (min was 200)**; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; **P14 £536-2,000**; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 12 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P04 | **t-p04-doublebook (critical, day 64): NOW, block 2-4 Jan on 1455; then 14-20 Jan and 21-26 Jan** (nights 2, 3, 14-19, 21-25 Jan). **A sale of 2-4 Jan made today arrives tonight into the in-house stay (27 Dec-4 Jan).** Then **unlist 1455, or map it to 3562176** (26 reviews at 4.69). 1455's 2-night stays break the 3-night rule. | Airbnb host > listing 1455876748739910219 > Calendar; Smoobu > Channel Manager > Airbnb (mapping) | **channel: 2-4 / 2-5 / 3-6 Jan £488.75 / £652.80 / £566.52 (07:00:37-07:01:14Z); 15-18 Jan £543.57; 21-26 Jan £828.90; comp-east £489 / £653 / £567, 21-26 Jan £829 (06:57:44Z)**; Smoobu 27 Dec-4 Jan, 15-18 Jan, 21-26 Jan intact (occupancy); checkout not run | Not quantified (exposure: relocation on three booked, paid stays, one in residence; the first collision tonight) | Corentin | 2027-01-02 |
| 2 | P04 | **t-p04-1657gone-2812 (critical, day 6): find out why Airbnb 1657859794156786222 is gone; check the 27 Dec-4 Jan (in residence) and 15-18 Jan reservations are intact on Airbnb; if it was removed by mistake, relist it and confirm the Smoobu Channel Manager link to 3562176.** Then row 1's last step. | Airbnb hosting dashboard > Listings; Airbnb > Reservations; Smoobu > Channel Manager > Airbnb > 3562176 | **channel: HTTP 410 at 07:02:59Z, 0 of 19 P04 searches; comp-east: HTTP 410 at 06:57:31Z / 06:57:34Z, 0 of 23 targeted and 0 of 154 wide**; 3562176 has no `channel_listing_details` | Not quantified (no Airbnb listing carries our P04 prices) | Corentin | 2027-01-02 |
| 3 | P04 P13 P06 P12 P11 P05 P20 SEG EW13 | **a-reyhan-0201 (new, critical) + a-reyhan-0101 + a-reyhan-3012: Reyhan's 1 Jan saves, confirm or revert line by line (section 1). Answer today the three that conflict with standing decisions: (a) P04 13-14 Jan min 2 (new) and 18-20 Jan min 2 (31 Dec): revert = min 3; (b) P13 copy-to-children on 3090701: revert the 6 copied rows (row 18); (c) P06 4-7 / 24-28 Jan -10% and 29-30 Jan min 2 under min 185, now binding on 25-27 Jan (row 6).** Also: **P12 6 Jan +25% -> 0%, keep min 1**; **P04 1-28 Feb -12% -> row 10's values (min 3 recognised)**; P04 March -5% / April min 5 / May min 6 and P05 April / May minimums: confirm or revert; remove the dormant P12 -15% rows on 7 Jan-3 Feb. Recognised: P11 13-14 Jan -5% min 2; P20 24-28 Jan -10%; P13 3-14 / 24-28 Jan -8% and February -5%; SEG 15-16 Jan; EW13 March -5%. **Set a rule for who may save PriceLabs DSOs and when.** | PriceLabs 3562176 / 3064856 / 3090701 / 3288517 / 2699998 / 3064196 / 3166592 / 3547481 / 3588993 / 3593000 > Date-specific overrides; 3288517 > Min price | **pricelabs C1, H1: 62 entries (44 saves + 18 copies) 1 Jan 20:09:05-20:17:25Z, one IP address on one login; +£2,182 list on logged open nights (P05 +£583, 3090701 +£500, 3064856 +£452, SEG +£461, P12 +£135, P11 +£78, P20 +£76, P06 +£37, EW13 -£37, P04 -£103); P04 13-14 Jan £115 / £117 min 2, 18-20 Jan £133 / £133 / £136 min 2; P13 16 identical open nights; P06 3 of 19 at £185**; market §2a, §4 (P12 6 Jan £60 over P75); comp-east (P12 6 Jan card £340 vs £244 n 7) | Inside rows 8-15 (together about +£2,685 list, EV about £683); P12 6 Jan -£56 list (aim: sell the night); P06 floor +£86 list | Corentin | 2027-01-02 |
| 4 | P12 | **a-p12-handback-0412 (critical, day 30): (i) update `policy.json handbacks.P12` today** (record: managed at least to the 4 Feb checkout); as written it excludes a confirmed 28-night stay from the handback-aware KPIs and makes `rm/analyse.py` drop P12 from the KPI pack. **(ii) Decide from 4 Feb. (A) Hand back:** block every night from 4 Feb (Smoobu "Blocked channel" on 2699998, all channels, incl. the Vrbo copy). **(B) Continue:** hold February -5% DSO (no change), then row 16. | `policy.json`; Smoobu > Calendar > 2699998; PriceLabs 2699998 | occupancy: **7 Jan-4 Feb Booking.com, 28 n, £2,809.76; continuing next 30 29/30 = 96.7%, pace +12.9%**; comp-east: **4 Feb-3 Mar 28 open nights £6,044, cards -15% to +2% vs median, P33-P50, inside the quality line; `recommend` +10% rests on one £100 stay, so hold**; channel §7 (P12 dropped from the pack) | Not quantified (a decision). Continuing, the 28 open nights list at £6,044 | Corentin | 2027-01-02 |
| 5 | P11 | **t-p11-block-0101 (high) + t-p11-block2029-2311: (a) record who made the P11 3-10 Jan "Blocked channel" record (31 Dec 17:39 (Smoobu)) and why; (b) Vrbo > P11 > Calendar: confirm 3-10 Jan is closed on live Vrbo (the PriceLabs copy now shows it closed); (c) confirm Camden is not going back to its owner and record it in `policy.json`.** Gates row 13. | Smoobu > Calendar > 3064196 (record history); Vrbo > P11 > Calendar; `policy.json` | occupancy: block unchanged; **channel §3: PriceLabs Vrbo copy 3-10 Jan unavailable (occupancy 1, `user_price` -1; refresh 1 Jan 20:14:36Z; next_30 43%, = 3064196)**; live Vrbo NOT CHECKED (403) | Not quantified (8 nights off sale; double-sale risk on Vrbo now low on the PriceLabs side) | Corentin | 2027-01-04 |
| 6 | P06 | **a-p06-reopen-0912 (critical, day 25) + a-reyhan-0201 / a-reyhan-3012 (P06): confirm or revert the reopening.** (A) Confirm: record that P06 is blocked from 31 Jan 2027 only; **state the guest-paid floor (confirm 185 or restore 200)**; confirm or revert the 1 Jan -10% (4-7 / 24-28 Jan) and 29-30 Jan min 2 and the 29 Dec rows; say whether OBA (-15% on 24-28 Jan) acts on these nights. (B) Revert: re-block the unsold 4-12 and 21-30 Jan in Smoobu and restore min 200. | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > DSO / Min price / Customizations | comp-central call 3: **19 open nights £3,875; 25 Jan 240 x 0.85 x 0.90 = £184, min applied; floor binds on 25-27 Jan; 9 nights under £200, +£86 at £200**; own cards kept P0-P20; occupancy next 30 10/29 = 34.5% vs 31% | Not quantified (numbers only, policy); restoring 200 lets £86 back | Corentin | 2027-01-02 |
| 7 | SEG P04 P05 P06 P12 P13 P20 EW | **a-airbnb-rules (critical, day 65).** (a) **Read the Airbnb breakdowns of the SEG 6-14 Feb (0.720 = 0.9 x 0.8) and 17-22 Jan (0.648) stays first**, then P05 18-24 Apr (0.765) and P20 17-22 Jan (0.850). (b) Read the Smoobu Airbnb Default pricing rules on 3588993, 3166592, 3547481, 3562176, 3288517, 2699998, 3064856, 3090701, 3593000, 3593001. (c) Then remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%. Keep visible weekly 15% / monthly 20% and the SEG / EW Special offer. Change nothing until (a) is read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules | channel §2, §8: **SEG 6-14 Feb paid £1,579 vs £2,193 list (-£285.05 vs policy; -£175.40 beyond the kept offer); ledger £8,562.57 confirmed / £11,161.43 incl. estimates; 17 of 18 post-21 Oct bookings below policy**; every synced card 0.765 within 28 days, 0.900 beyond (comp-west 49 of 49) | **£8,562.57 confirmed leak to date** (not a monthly figure) | Corentin | 2027-01-04 |
| 8 | P05 | **a-reyhan-2812 + a-reyhan-2012 (P05 January): DSO 4-7 Jan -12% -> -8%** (+£57); **8-9 Jan -10% -> 0%** (+£73); **10-11 Jan -10% -> 0%** (+£70); **21-28 Jan -12% -> -8%** (+£136). Min 3 kept. With row 17 (OBA). | PriceLabs 3166592 > DSO | comp-central: **4-7 Jan £306 = kept P0 / -16%; 8-11 Jan P0 / -14%; 21-24 Jan P33 / -6%; 24-27 Jan P0 / -12%; `recommend` +5% (next 7) / +19.6% (8-28 Jan); next 30 47% vs 30%**; market: SJW 4-7 Jan -2.2, 21-28 Jan -3.8 (why -8%, not 0%; conflict 4) | List **+£336** x 0.765 x 0.467 = **£120** (upper bound) | Corentin | 2027-01-03 |
| 9 | P05 | **t-p05-valentine-2211 (day 42) + a-reyhan-3012 / a-reyhan-0201 (P05 February): DSO 2-3 Feb -8% -> 0%** (+£61); **11-12 Feb -5% -> 0%** (+£41); **13-14 Feb -5% -> +10%** (+£125); **15-25 Feb -5% -> 0%** (+£224). Min 3 kept. | PriceLabs 3166592 > DSO | market: **SJW 11-14 Feb +17.9 / +12.8; 14 Feb missed compression £14.5 (381 vs F £395.5); P05 £52-£60 under the 4-BR P50**; comp-central: **Valentine 12-16 Feb kept P0 / -22% (n 1), wider P20 / -6%; half term P20 / -21%; 2-5 Feb P33 / -10%** | £451 x 0.900 x 0.333 = **£135** (upper bound) | Corentin | 2027-01-04 |
| 10 | P04 | **a-p04-dec-0912 + a-reyhan-0201 / a-reyhan-1912 / a-reyhan-2012 (P04): DSO 4-12 Jan -10% -> 0%** (+£108); **13-14 Jan -10% -> 0%** (+£26; EAG360 14 Jan; min stay in row 3); **15-17 Jan -10%: hold** (booked on Airbnb 15-18; no open night); **18-20 Jan: hold the -10% price** (min in row 3); **21-31 Jan -10%: recognised**; **1-17 Feb -12% -> -2%** (+£250); **18-20 Feb -12% -> +5%** (+£86); **21-28 Feb -12% -> 0%** (+£140). **February min 3 recognised.** | PriceLabs 3562176 > DSO | comp-east: **4-7 Jan -13.3% vs comps, £107-£109 (24-25% under P25 £143); 12-15 Jan -13.1%; 18-21 Jan +2.1%; half term 15-18 Feb P0 / -14.2%; February -7% to -15%; `recommend` raise**; market: **14 Jan missed £2.0; 26 / 27 Feb £13.6 / £11.6; Barking 8-9 Feb +10.3 / +10.5, 18-20 Feb +22.3** (conflict 5) | £134 x 0.333 + £476 x 0.167 = **£124 upper bound, Booking.com only** until row 2 | Corentin | 2027-01-03 |
| 11 | P20 | **a-p20-dec-0212 + a-reyhan-0201 / a-reyhan-1912 / a-reyhan-2011 (P20): DSO 3-5 Jan -10% -> -5% and min 3 -> 2** (+£35; check-in from tomorrow); **6-7 Jan -10% -> -5%** (+£23); **16 Jan: hold +50% min 1 (£285); trim first if unsold on 9 Jan**; **22-23 Jan -10% -> 0%** (+£47) **and 24-28 Jan -10% -> 0%** (+£110); **7-11 Feb -10% -> -5%, keep min 3** (+£59); **12-17 Feb -5% -> -2%** (+£44). Base 330 / 342 / 350: your call (row 46). | PriceLabs 3547481 > DSO / min stay | comp-east: **3-6 Jan P22 / -6.7%; 22-25 Jan P0 / -20%; 7-10 Feb -9% to -12%; base 342 fits after the reverts**; comp-west: **3-6 Jan P12 / -10.2%; 24-27 Jan £200 = P0 / -23.6%; 16 Jan P42 of n 12; `recommend` +18.4%**; market: **CW 3-5 Jan +11.2; 16 Jan £25 over P75; 12-17 Feb -3.8; 8 Feb missed £1.5** (conflict 6) | £215 x 0.765 x 0.500 + £103 x 0.900 x 0.450 = **£124** (upper bound) | Corentin | 2027-01-02 |
| 12 | EW13 EW19 | **a-eaglewharf-0212 (day 32) + a-reyhan-2112 / a-reyhan-2812 / a-reyhan-0201 (EW): EW13 DSO 8-28 Feb -5% -> 0%** (21 n £4,056 -> **about £4,270**). **EW19 21 Feb-31 Mar -5% and EW13 March -5% (new): recognised.** Rest of the setup: EW13 3 Jan block confirm; **minimum price 150 -> 165 on both**; end the 20% offer on short stays (your call; keep it on 28+ nights); map 3593000 / 3593001 as P21 / P22. | PriceLabs 3593000 > DSO 8-28 Feb; 3593000 / 3593001 > Min price; Airbnb EW listings > Discounts; `id_map.json` | comp-central: **EW13 February kept P10-P30 / -27% to -31%, wider P34-P48; own pace 63% vs 25%**; NL 1-bed P50-P90, market N1 February -15.5, March -3.7 (why it ranks low and why EW19 is held; conflict 7) | £214 x 0.720 x 0.610 = **£94** (loose upper bound: the share is the long stay) | Corentin | 2027-01-04 |
| 13 | P11 | **a-discount-cut (P11) + a-reyhan-0101 / a-reyhan-0201 (P11), gated by row 5: 11-14 Jan hold price; 11-12 Jan min 3 -> 2**; **18-21 Jan -8% -> -2%** (+£38); **22-23 Jan -5% -> 0%** (+£19); **24-28 Jan -8% -> 0%** (+£66); **29-31 Jan -5% -> 0%** (+£28); **1-28 Feb -5% -> 0%** (+£224). | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: **11-14 Jan list £221 = kept P75 / +5%; 13-15 Jan P80 / +8%; 18-21 Jan P17 / -19%; January kept P0-P43, NL under P25 on 9 of 14 nights; February `recommend` +5%**; market: **Camden 24-28 Jan +6.7, February +6.7, CNY 7 Feb +11.0; 12 Jan out of missed compression** (conflict 3) | (£151 Jan) x 0.756 x 0.182 + (£224 Feb) x 0.756 x 0.192 = **£53** (upper bound) | Corentin | 2027-01-04 |
| 14 | SEG | **t-seg-cancel-2712 (critical) + a-reyhan-2812 / a-reyhan-0201 (SEG): DSO 3-7 and 10-14 Jan -10% -> -5%** (+£128); **31 Jan-3 Feb -10% -> -5%** (+£60); **hold 24-28 Jan -10%, 15-16 Jan -5% min 2, 8-9 / 23 / 29-30 Jan -8%, 4-5 Feb -5%**; **14-28 Feb keep -6%**; **base: hold 450, do not accept 433.** Keep the 20% Special offer; add no offer or cut. | PriceLabs 3588993 > Date-specific overrides / Base | occupancy: **sold 6-14 Feb (8 n, £1,579); next 30 6/30 = 20.0% vs NW8 26%; next 60 23.3% vs 21%; tonight unsold £367**; comp-central: **January kept P0-P40, wider P14-P47; `recommend(0.23, 0.26)` raise +5%; 24-27 Jan wider P50-P53; 15-17 Jan P60**; market: NW8 4-31 Jan +2.0; 15-18 Feb -7 to -11 (why -6% stays; conflict 2); pricelabs H3: engine +£562 | £127.6 x 0.720 x 0.200 + £60.4 x 0.720 x 0.233 = **£28** (upper bound) | Corentin | 2027-01-04 |
| 15 | P13 | **a-reyhan-1612 + t-feb-compression-2312 + a-reyhan-0201 / a-reyhan-3012 / a-reyhan-2012 (P13), twins distinct: 3-14 Jan hold -8%, min 3 -> 2 (both)**; **8-9 Jan -10% -> -8%**; **15-23 Jan: 3064856 -> 0%, 3090701 -> -1%**; **24-28 Jan: 3064856 -8% -> -7%, 3090701 hold -8%**; **29-30 Jan -10% -> -7% / -8%**; **31 Jan-28 Feb -5% accepted; 31 Jan on 3090701 -6%**; **14-15 Feb +5% (3064856) / +4% (3090701).** Keep base 270. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | market: **SB January +8.1 vs STLY; 17-21 Jan +13.4; 31 Jan-4 Feb +16.0; 14 / 15 Feb +5.2 / +4.8; OBA -30% on 3064856**; comp-west: **3-6 Jan P11 / -22.0%; 10-13 Jan P17 / -15.2%; 16-19 Jan P17-P20 / -22% to -27%; 21-24 Jan P0 / -31.3%; February P50-P71; fix-listing on every stay** (conflict 1) | £153 x 0.765 x 0.033 + £38 x 0.900 x 0.017 = **£5** (upper bound; one flat, sized on 3064856: +£191 list) | Corentin | 2027-01-03 |
| 16 | P12 | **t-p12-monthly25-3112 + t-p12-weekly18-0201 (new) (only if row 4 = continuing): Airbnb Monthly 25% -> 20%; Airbnb Weekly 18% -> 15%** (policy). Say who changed the Weekly line. | Airbnb 1414703602412646285 > Pricing > Discounts | channel §5: **4 Feb-4 Mar host side £4,533.00 = Monthly 25% vs £4,835.20 at 20% (-£302.20); 4-11 Feb £1,065.67 = Weekly 18% vs £1,227.40 at 15% (-£161.73); yesterday's 1-8 Feb card 15.0%** | Conditional: **+£302.20 per 28-night and +£161.73 per 7-night Airbnb stay** (none on the books) | Corentin | 2027-01-04 |
| 17 | P05 P20 P04 EW13 P13 P06 P11 SEG P12 | **t-pl-1819dec-0412 (engine layers).** (a) **OBA -> Market Driven (or off) on 3166592 first, then 3547481 and 3562176** (booked 47% / 50% / 33% vs market 30% / 24% / 13%), then 3593000 (EW13 February), 3064856 (or match 3090701; 16 Jan -30%), 3288517 (part of row 6). (b) **Ask PriceLabs support** why the OBA holds -30% on P13 3064856, deepened P06 to -15% on 24-28 Jan and turned P20 February to -5%, while those markets run above STLY; why P05's demand factor cut the Marathon nights while SJW rose +27.3. (c) Booking Recency off on 3064856 / 3090701 (-6%). | PriceLabs > each listing > Customizations; PriceLabs support | **pricelabs H2: Aggressive on P11, P04, P13, P20, P06, EW13, P05; Market Driven SEG; Custom P12**; `reason`: **P13 16 Jan 222 -> OBA -30% 155 -> 131; P06 25 Jan OBA -15% -> £184 -> min; P20 18 Feb OBA -5%; SEG 14 Feb OBA -6% after the sale; P05 24 Apr £814 vs optimal £874** | Not quantified separately (overlaps rows 8-15; P13 16 Jan alone: the OBA is £67 a night) | Corentin | 2027-01-04 |
| 18 | P13 | **t-p13-parent-2712 (high): untick "copy to children" for DSOs on 3064856 / 3090701 and give 3090701 its own rows**, then set the row 15 values. Also decide the Vrbo P13 copy's parent link. | PriceLabs 3090701 > Date-specific overrides / parent link | pricelabs C1: **6 more copy-from-parent rows on 1 Jan**; comp-west: **DSO rows identical on every date 2 Jan-28 Feb; 16 open nights identical (17-31 Jan, 3 Mar); cards identical on 6 stays (21-24 Jan £505 / £505)**; channel §6: 84 identical open Smoobu nights; policy `twin_listings` | Not quantified (policy risk: duplicate listings; visible on the cards) | Corentin / Reyhan | 2027-01-02 |
| 19 | P13 | **t-p13-monthly25-0512 (high, day 13 on 3090701): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25%. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §6: 4 Jan-1 Feb **3064856 -£198.45, 3090701 -£210.45 vs 20%** | **About -£198 to -£210 per 28-night stay (one flat; none on the books)** | Corentin | 2027-01-02 |
| 20 | P11 SEG P20 P05 | **t-gapfill-2012 + a-reyhan-2112 (P11).** Min stay on the last open nights of a run before a check-in (price unchanged): **P11 14 Jan min 1 (with 11-12 Jan min 2 in row 13); P11 30 Jan min 2 / 31 Jan min 1 (twelfth day); SEG 16 Jan min 1; SEG 5 Feb min 1 (new); P20 7 Jan, 30 Jan and 21 Feb min 1; P05 11 Jan, 28 Jan and 5 Feb min 1; P05 27 Jan min 3 -> 2.** Not on P04 (policy; 14 and 20 Jan), P06 (numbers only; 12, 30 Jan) or P14. Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy unsellable-arrival table (cleared today: P04 13 Jan, P11 13 Jan, SEG 15 Jan, P06 29 Jan); prices.csv 2 Jan | Not quantified (at most each night's list: P11 14 / 30 / 31 Jan £505; SEG 16 Jan / 5 Feb £589; P20 7 Jan £208; P05 11 / 27 / 28 Jan, 5 Feb £1,473) | Corentin | 2027-01-04 |
| 21 | Portfolio | **t-pl-push-1811 (high, day 46).** (a) **Ask PriceLabs support** why EW19 refreshed and pushed at 1 Jan 20:18:19-20Z with no save (8 s after EW13); each listing's scheduled refresh time; whether Sync Now / Refresh All are logged. (b) State the rule: fixed time, within 24 h, or once per calendar day. **Answered: a DSO save triggers refresh + push within about 15-85 s (Vrbo copies 1-5 min).** **Re-read the wave (a) listings after 20:20Z today** (they cross 24 h at 20:09-20:18Z). | PriceLabs support; `policy.json`; PriceLabs > listing_data | pricelabs waves (a)-(b), M1, M2: none over 24 h at 07:01Z (P02 Vrbo excepted); sync 0 nights over £2 everywhere checkable | Not quantified (process) | Corentin | 2027-01-02 |
| 22 | P05 | **t-p05-marathon-0201 (new, medium): P05 DSO 24 Apr +10%, 25 Apr +9%** (£814 / £762 -> about £895 / £831). Min 5 / 4 kept. | PriceLabs 3166592 > DSO | market §2d, §4: **SJW 24 Apr 43.2% (+27.3 vs STLY); 4-BR P75 rose £878 -> £914 (25 Apr P75 £792); engine Demand Factor cut 24 / 25 Apr from £897 / £833; PriceLabs `optimal_price` £874**; no comp evidence (outside the comp window) | List **+£150**; EV not quantified (April booked share not measured) | Corentin | 2027-01-04 |
| 23 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; carried) | Corentin | 2027-01-04 |
| 24 | P12 | **a-p12-hold: DONE (moot).** The 7 Jan-4 Feb Booking.com stay sold 28 of its 29 nights (6 Jan-4 Feb); the one open night (6 Jan) now carries Reyhan's +25% row, handled in row 3. What remains of the idea after 4 Feb is the -5% hold in row 4 (B). | PriceLabs 2699998 (read only) | occupancy (Smoobu: 7 Jan-3 Feb closed); pricelabs C2; comp-east | None (closed) | Corentin | 2027-01-02 |
| 25 | SEG | **t-seg-linen-0101 (medium): confirm the £15 linen pass-through fee on the SEG Airbnb listing is intended, or remove it.** | Airbnb 1823298025501355473 > Pricing > Fees | channel §11: every SEG card still £165 (£150 + £15); the 6-14 Feb record has no linen line, but PriceLabs ADR implies £165 of fees (inference) | £15 per Airbnb stay on the guest total; not quantified on conversion | Corentin | 2027-01-04 |
| 26 | P12 P11 P04 P20 P06 SEG | **a-p11-bcom-stack + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the **P12 7 Jan-4 Feb breakdown** (inferred Monthly x Last Minute 15% x Mobile 10% x Genius 15%, 0.520 of the Booking.com list); ask whether **Last Minute 15% and Genius 15% should apply to 28+ night stays on P12** (size only; Booking.com discounts are kept). Open the **P12 20 Jan-20 Feb and SEG 3-24 Jan cancellations** (fee kept, payout); P11 15-18 Jan (0.655) and P04 21-26 Jan breakdowns; ask whether the Camden January Visibility Booster is on. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Promotions; Rate plans | channel §1, §10: **P12 nets £50.80 per £100 Smoobu vs £63.38 on today's Airbnb 28-night card (about -£591 over the stay); -£1,527.84 vs the Monthly plan alone**; WAF 07:03:13Z | Not quantified (size only, policy); P12 20 Jan-20 Feb payout NOT CHECKED | Corentin | 2027-01-04 |
| 27 | Portfolio P12 | **t-rateleak-vat-3012 (medium; code task, not made):** in `rm/audit.py` `rate_leak`, gross up Booking.com `booked_adr` by 1.2, drop cancelled stays, freeze the reference at the booking-date price; **and stop `rm/analyse.py` dropping a handed-back unit that has confirmed stays after the handback date** (P12 today). Until then read the P04 / P05 / P06 / P11 / P20 lines as roll. | `seeker-estates/revenue/rm/audit.py`, `rm/analyse.py` | channel §7: **P04 -28.7% with no booking (-21.9% incl. VAT); P05 -23.3%, P11 -36.9% roll; P12 `rate_leak` null while the real figure is -44.1% ex VAT / -32.9% incl. VAT** | Not quantified (reporting accuracy) | Corentin | 2027-01-06 |
| 28 | P04 | **a-p04-monthly + t-bcom-minstay-1811.** The P04 21-26 Jan stay (5 n) was priced on the Monthly plan: ask Booking.com why the 28-night minimum does not bind; confirm NR 3 / Weekly 7 / Monthly 28 minimums on every flat; whether Booking.com shows P04 13-14 and 18-20 Jan at min 2. **No Booking.com discount proposed for change.** | Booking.com extranet > Rates & availability; Booking.com support | channel (carried): paid £443.81 = 0.616 of Standard; WAF 07:03:13Z | **About £144 on this stay** (size only, carried) | Corentin | 2027-01-04 |
| 29 | SEG P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)) on Scott Ellis 3-6 Jan and P06 13-20 Jan. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §1: 0 evidenced (WAF 07:03:13Z); the P12 stay fits Smoobu x 1.15 within 0.518 / 0.520 | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2027-01-04 |
| 30 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule. **12-17 Feb min 4 (re-saved 1 Jan) -> 3**; 1-6 Feb min 4; 22-28 Feb min 4. 12-15 and 15-18 Feb are not purchasable while the comps sell them. | `policy.json`; PriceLabs 3547481 | comp-east / comp-west: 12-15 / 15-18 Feb not returned (comp medians £276.33 / £271.34); pricelabs M5 | Not quantified | Corentin | 2027-01-04 |
| 31 | SEG | **t-seg-bcom-1112.** Read Room 1770470801 rate-plan restrictions. | Booking.com extranet > Rates & Availability > Room 1770470801 | carried; WAF | Not quantified | Corentin | 2027-01-04 |
| 32 | P20 | **t-p20-guests-1911 (confirm or revert, day 45).** Capacity 6 on Airbnb vs policy max 4. | Airbnb 1791529331262420081 > Guests | comp-west / comp-east: Airbnb capacity 6 | Not quantified | Corentin | 2027-01-04 |
| 33 | P11 P20 P13 P04 P12 | **a-p13-record (record).** `darts_override_24oct` scope; P20 base 330 vs policy 350 (rec 342); P13 base 270 not in policy; twins distinct = no copy to children; **P12 handback entry (row 4)**. | `policy.json` | pricelabs C1, M3; comp-west | Not quantified (record) | Corentin | 2027-01-04 |
| 34 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (twenty-third day); rec 254 / 258 not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 16 Jan reason confirms base 270, min 110; February P50-P71 at base 270 with -5% | Not quantified | Corentin | 2027-01-04 |
| 35 | P06 P13 P20 SEG P12 | **t-p06-review-2711 / t-p13-review-2311 / a-p20-conversion.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)** and **3090701 4.46 (13)**, P12 **4.27 (15)**; read P20's sixth review (5.0 from 6); send review requests after the New Year stays (SEG 29 Dec-2 Jan, EW13 to 3 Jan, P04 to 4 Jan). | Airbnb > Reviews | comp medians 4.675 / 4.75 / 4.80 / 4.705-4.79 | Not quantified | Corentin | 2027-01-04 |
| 36 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); P20 17-22 Jan (0.850), P05 18-24 Apr (0.765); Flexible-test comparison overdue. | Airbnb > Reservations | channel (carried) | **£318.33** identified (inside row 7) | Corentin | 2027-01-04 |
| 37 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? | Airbnb P05 > Discounts; Smoobu > Channel Manager > Airbnb > 3166592 | channel (carried) | inside row 7 | Corentin | 2027-01-04 |
| 38 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%. | Airbnb P13 > Discounts | comp-west: 49 of 49 cards fit 0.765 / 0.900 | About £87 per 5-night stay (carried) | Corentin | 2027-01-04 |
| 39 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy) on whichever P04 Airbnb listing is live after row 2. | Airbnb > P04 listing > Discounts | channel (carried) | **£244.33 realised** (carried) | Corentin | 2027-01-04 |
| 40 | P02 | **t-p02-vrbo.** Vrbo copy (last push 24 Feb 2026, about 312 days): keep or remove. | PriceLabs > P02 Vrbo copy > Sync | pricelabs M2 | Not quantified (P02 blocked on purpose) | Corentin | 2027-01-04 |
| 41 | Portfolio P20 | **t-comps.** No replacement today. **P20: comp-west uses 1400776055994877540, comp-east 1268820598406826590**; agree one. Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-east; comp-west; comp-central (0 replaced); kpi_pack RGI null | Not quantified | Corentin / comp agents | 2027-01-04 |
| 42 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried | **About £345-£521 at stake** (estimate, carried) | Corentin | 2027-01-04 |
| 43 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried | **£260.30 at stake (not verified)** | Corentin | 2027-01-04 |
| 44 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2027-01-04 |
| 45 | P14 P11 | **a-reyhan-2312.** P14 minimum 565 -> 536 (25 Dec): confirm or revert (special setup: numbers only); P11 rows as sized in row 13. | PriceLabs 3267077 > Min price | P14 £536 on 60 of 60; tonight unsold; comps cut Masters (kept P100) | Not quantified (numbers only) | Corentin | 2027-01-04 |
| 46 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-reyhan-1312 (P05 base 580 = rec; P04 200 vs 220; P20 330 vs 350, rec 342), t-p20-delivery, a-amenities, a-tidy (Smoobu clock UTC+1 inference; P06 min 185 vs info pack 200; block authors; SEG / EW not in `id_map`; pagination fault day 37), a-titles, t-p05-0609, t-p13-commission, t-unmapped:** carried questions (see JSON for today's status). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried; occupancy; pricelabs M3 | Not quantified | Corentin | 2027-01-04 |

## Top 5 for today
1. **Barking: block 2-4 Jan on the unsynced 1455 now; it is on sale for tonight (£488.75) over the in-house stay** (day 64). Then block 14-20 and 21-26 Jan, find out why the synced 1657 is gone (HTTP 410, day 6), relist it if that was a mistake, and unlist 1455 or map it to 3562176.
2. **Reyhan's 1 Jan saves (new a-reyhan-0201): 44 rows, +£2,182, softer but still short of the evidence. Answer the three that break standing decisions today:** P04 min 2 on 13-14 and 18-20 Jan (revert = min 3), P13 copy-to-children (untick; twins identical on 16 nights), P06 -10% under the £185 floor now binding on 25-27 Jan (revert = min 200, +£86). Set a rule for who may save PriceLabs discounts.
3. **P12: update `policy.json handbacks.P12` for the new 7 Jan-4 Feb stay and decide what happens from 4 Feb** (block incl. Vrbo, or hold -5% with Airbnb Monthly 25% -> 20% and Weekly 18% -> 15%); **take 6 Jan +25% back to 0% (keep min 1).**
4. **Scott Ellis and the Airbnb hidden layers (a-airbnb-rules, day 65, £8,562.57 confirmed):** read the 6-14 Feb (0.720) and 17-22 Jan (0.648) breakdowns and the Smoobu Airbnb rules; take SEG's January -10% windows and 31 Jan-3 Feb to -5% (+£188), keep -6% on 14-28 Feb and base 450.
5. **Undo the remaining cuts the comps reject, largest first:** P05 (+£787 list, EV £255; plus Marathon 24 / 25 Apr +10% / +9%, +£150), P04 (+£611, EV £124), P11 (+£375, EV £53), P20 (+£319, EV £124), EW13 (+£214), P13 (+£191 on 3064856) - all per rows 8-15 and 22.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (comp-west 49 of 49 card fits; channel §2, §5, §6, §8): **0.765** with every night inside 28 days; **0.900** at lead 29+; **0.750 on 28+ night stays at Monthly 25%** (P13 both, P12); **0.738 on the P12 7-night card (Weekly 18%, new)**; **0.720** Scott Ellis and Eagle Wharf short stays; **0.720 paid on the new SEG 6-14 Feb stay** (0.9 x 0.8) and 0.648 on 17-22 Jan.
  - **Owner net per £100 Smoobu** (channel §10): Airbnb model £84.50; SEG 6-14 Feb £60.84; **P12 Booking.com 7 Jan-4 Feb £50.80** (vs £63.38 on today's P12 Airbnb 28-night card); Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, weekly stays at exactly 0.85 and monthly at 0.80, by 2027-01-15** (rows 7, 16, 19, 23, 36-39).
- **Engine-side and manual discounts (your direction).**
  - **Manual:** Reyhan's 1 Jan rows (+£2,182 on logged open nights) replaced most of the 31 Dec set at shallower depths, but none reached 0% and three conflict with standing decisions. **Engine:** OBA "Aggressive" on seven listings (-30% P13 3064856; -15% P06 24-28 Jan; -10% P04 / P20 January; -5% P20 February); Booking Recency -6% on P13. SEG (Market Driven) eased to -6% after its sale.
  - **KPI:** open-night price lost with no recorded reason. **Target:** only your recorded overrides, Market Driven bands and recency off, by 2027-01-07; **a written rule for who may save PriceLabs discounts and when, with your approval recorded** (rows 3, 8-15, 17).
- **Distribution (the biggest risk in the book).**
  - **P04 has no synced Airbnb listing for a sixth day,** and 1455 sells three booked stays, the first collision tonight (rows 1-2).
  - **P11 3-10 Jan:** the PriceLabs Vrbo copy now shows the block; author and live Vrbo unknown (row 5). **P12:** January settled; post-4 Feb decision and the policy entry (row 4). **P06:** 19 reopened nights unconfirmed, floor binding (row 6).
  - **Unsellable arrivals** (row 20): P11 14, 30, 31 Jan; SEG 16 Jan, 5 Feb; P20 7 / 30 Jan, 21 Feb; P05 11 / 27 / 28 Jan, 5 Feb; policy / numbers only: P04 14 / 20 Jan, P06 12 / 30 Jan. **Target: 0 outside policy by 2027-01-07.**
- **Mid-term (28+ nights) pipeline.**
  - **Today's sale:** P12 sold 28 nights on Booking.com, but at 0.520 of the Booking.com list, -42% vs the Airbnb 28-night comp median, netting below Airbnb. **Long stays sell; the issue is the stack and the PriceLabs cuts under it** (20 of 28 nights under -15% rows; about £192-£399 of the gap, estimate).
  - Open holes for a long stay: **SEG 14 Feb-14 Mar**, P04 4-14 Jan, P11 18 Jan-28 Feb, P13 3-30 Jan, P05 21-28 Jan, EW13 8 Feb-8 Mar, EW19 21 Feb-21 Mar, **P12 4 Feb-3 Mar if continuing**, **P06 if confirmed**.
  - **Play:** remove the hidden Airbnb layers (row 7); P13 and P12 Monthly to 20% (rows 16, 19); ask whether Last Minute / Genius should stack on 28+ nights (row 26); get Booking.com to enforce the Monthly plan's 28-night minimum (row 28). Add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on SEG, P13 or P04 at 0.80 or better by 2027-01-15. 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.** **First Booking.com booking since 29 Dec (P12).** Policy keeps the promotions; the play is the extranet: the P12 stack (row 26), the P12 20 Jan-20 Feb and SEG 3-24 Jan cancellation payouts, the Monthly-plan minimum (rows 26-31). **Target:** cancellations under 20% by 2027-01-31; every Booking.com stay matched to its documented promotions.
- **Airbnb monitoring** (made 20 Dec-2 Jan vs 6-19 Dec; channel §12): **mapped 5 / 26 n / £314.50 per night vs 5 / 39 / £176.69** (the P05 April mix); **no mapped Airbnb booking since 28 Dec**. Unmapped SEG 2 / 14 n. No drop of more than half in bookings.
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median. **Today:** SEG January kept P0-P40 (wider P14-P47), its 6-14 Feb sale at kept P0 / -24%; EW13 February kept P10-P30 (NL 1-bed P50-P90); EW19 21-28 Feb 1-bed P62-P73 (NL P75-P90+).
  - **Target:** -10% or better by 2027-01-07 (rows 12, 14). **Reviews: SEG 5.0 (1); EW 0.** Next review chances: SEG New Year stay (checked out 2 Jan), EW13 (checks out 3 Jan). **Target 3 reviews each by 2027-01-31.**
- **Review score** (Airbnb, ours vs comp median):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.80 |
  | P13 3090701 / 3064856 | 4.46 (13) / 4.21 (14) | 4.75 |
  | P06 | 4.36 (14) | 4.675 |
  | P04 unsynced 1455 (synced 1657 gone) | 4.69 (26) | 4.83 |
  | **P05** | **4.74 (43)** | 4.50 |
  | **P20** | **5.0 (6)** | 4.79 comp-west / 4.705 comp-east |
  | **Scott Ellis** | **5.0 (1)** | 4.84 |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.815 |

  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **The -0.15 quality cap binds** on P12 and 3064856; 3090701 -0.116; P06 -0.126; P04 1455 -0.056; SEG 0 (one review). **P05 at +0.096 is the only flat where the rating supports a premium**, which is why +10% is asked only on 13-14 Feb and the Marathon. P13 reads fix-listing on every stay: the rating gap and conversion are the fix, not deeper cuts.
  - **Fixes:** read and answer the recent reviews (row 35); map 1455 if 1657 cannot come back (rows 1-2); send review requests after the New Year stays.
  - **Target:** P13 twins and P06 4.6, P12 4.5 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - P13: twins identical on 16 nights and on six Airbnb stays (row 18); min 3 shuts out 2-night stays like 5-7 Jan and 13-15 Feb (row 15). No lift / view amenity is listed (a-amenities).
  - P20: capacity 6 vs policy 4 (row 32); 12-15 / 15-18 Feb not purchasable at min 4 (row 30).
  - SEG: £15 linen pass-through on every card (row 25).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60** (occupancy). P12 6 Jan and P20 16 Jan are bookable min-1 single nights. Unsellable arrivals in row 20.
  - **P05's April:** only 24-29, 25-29 or 26-29 Apr can sell around the Marathon; raise 24 / 25 Apr back over P75 (row 22).
- **Direct share:** 1.47% of room revenue (carried; kpi_pack `direct_share` null). **Target:** 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £50.80 on today's P12 Booking.com stay and £60.84 on the SEG Airbnb stay.
- **Event compression** (market §3-§4).
  - **Missed compression** (verified event + compressed night + our price at or below its fortnight): **£60.2 over 12 unit-nights** (1 Jan £82.3 / 12); **£54.6 over 11 excluding EW13 14 Feb; £49.4 over 10 excluding P12**. Largest: **P05 14 Feb £14.5** (row 9), **P04 26 / 27 Feb £13.6 / £11.6** (row 10 takes 21-28 Feb to 0%), EW13 14 Feb £5.6 (N1 -16.8: no raise), P12 14 Feb £5.2, P04 10 Mar £2.9, P04 14 Jan £2.0 (row 10), P20 8 Feb £1.5 (row 11), P04 10 Feb £1.2, 3090701 14 Feb £1.1, P13 14 Feb £0.7 (row 15), P04 9 Feb £0.2. **Cleared since 1 Jan:** P20 3 Jan, P13 3 Jan, P11 7 Feb; P11 12 Jan dropped out on the market test.
  - **Half term / Easter (same test): £21.7 over 7.**
  - **Higher-than-default list (market): about £2,560** (P13 £900, SEG £699, P11 £361, P05 £316, P04 £189, P20 £94), before occupancy and channel factors; **not an expected-revenue figure.** The rows above take more on P05 and P04 and less on P13 and SEG, for the reasons in conflicts 1-5.
  - **Next:** darts final Sun 3 Jan; Masters snooker 10-17 Jan; EAG360 ExCeL 12-14 Jan; aespa O2 16 Jan; Chinese New Year 7 Feb; Cisco Live 8-12 Feb; England v France 14 Feb; half term 15-19 Feb; Charli XCX O2 19-20 Feb; ExCeL motor shows 26-28 Feb; C2C 12-14 Mar; England v Scotland 13 Mar; **TCS London Marathon 24-25 Apr**.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (3 Dec-1 Jan, 14 units) | **36.0%** (151 n; 1 Jan 34.8%, 146 n) | at least 68% while ADR rises | 2027-01-31 |
| ADR, last 30 | **£251.94** (1 Jan £249.09) | £205 (met; hold) | 2027-01-31 |
| RevPAR, last 30 | **£90.58** (1 Jan £86.59) | £129 | 2027-01-31 |
| Revenue, last 30 | **£38,043.45** (151 n; roll: 2 Dec out 2 n / £353.42, 1 Jan in 7 n / £2,029.43) | - | - |
| Last 365 (2 Jan 2026-1 Jan 2027) | **2,341 n / £446,775.86** / 49.3%, ADR £190.85, RevPAR £94.16 (1 Jan 2,338 / £445,322.47 / 49.3% / £190.47 / £93.85) | - | - |
| Booked next 30 (Smoobu, occupancy) | **26.9%** (54/201, £10,044.27) handback-aware (1 Jan 28.7%); continuing **35.9% (83/231, £13,376.57)** (1 Jan 27.2%) | each unit at least market + 10 pts | 2027-01-15 |
| Booked next 60 (Smoobu) | **20.5%** (78/381, £14,579.20; 1 Jan 22.0%); continuing **24.9% (110/441, £18,212.55)** (1 Jan 20.1%) | at least market + 10 pts | 2027-01-31 |
| Forward ADR / RevPAR on the books (next 30) | **handback-aware £186.00 / £49.97; continuing £161.16 / £57.91**; next 60 £186.91 / £38.27 and £165.57 / £41.30 | RevPAR up with occupancy held | 2027-01-15 |
| Pickup | **2 new stays since 1 Jan, 0 cancellations: P12 28 n / £2,809.76 (mapped), SEG 8 n / £1,579.00 (unmapped)**; 7-day mapped **5 / 48 n / £7,529.88** (1 Jan 5 / 25 / £5,588.82); handback-aware 4 / 20 / £4,720.12 | at least 10 bookings a week, net positive | 2027-01-07 |
| P04 forward | **33.3% (10/30)** vs market 13%; no synced Airbnb listing (day 6) | 60%+ | 2027-01-15 |
| P05 forward | **46.7% (14/30)** vs 30%; next 60 33.3% | 65%+ | 2027-01-15 |
| P11 forward | **18.2% (4/22; 13.3% of 30)** vs 30%; pace 30 **-76.5%** (STLY incomplete); 3-10 Jan blocked (author NOT CHECKED) | at least market + 10 pts | 2027-01-15 |
| P13 forward | **3.3% (1/30)** vs 22%; pace **-71.9%**; SB January +8.1 vs STLY | 3-30 Jan at least market + 10 pts | 2027-01-15 |
| P20 forward | **50.0% (15/30)** vs 24%; next 60 45.0% | 60%+ at ADR not below P25 | 2027-01-15 |
| P06 (reopened) | **10/29 = 34.5%** vs 31%; 19 open nights £3,875; **min 185 binds on 25-27 Jan**; 9 nights under £200 (£86); unconfirmed (day 25) | decision recorded | 2027-01-02 |
| P12 (handback decision) | **handback-aware: no inventory; continuing 96.7% (29/30), pace +12.9% (30 d) / -24.1% (90 d)**; 7 Jan-4 Feb sold at 0.598 of list; 4 Feb-3 Mar open (£6,044); `policy.json` not updated | policy updated; post-4 Feb decision recorded | 2027-01-02 |
| Scott Ellis forward (unmapped) | **20.0% (6/30, £903.96)** vs NW8 26%; next 60 23.3% vs 21%; 6-14 Feb sold at 0.720 | 2-16 Jan sold without a further cut | 2027-01-08 |
| Eagle Wharf forward (unmapped) | **EW13 100% (29/29); EW19 100% (30/30)**; next 60 61.0% / 83.3% | next 28+ night stay at 0.80 | 2027-02-08 |
| Lapsed unsold | 1 Jan: P14 £536. **Tonight (2 Jan) open: P14 £536 (min 4) and Scott Ellis £367 (min 3)** | 0 avoidable | 2027-01-07 |
| 18 Oct raised flats, net since rise | **+142 n / +£31,515.32 continuing (+28 / +£2,809.76, the P12 stay); +104 / +£26,663.46 handback-aware** (unchanged); like-for-like +62 / +£17,676.91 and +100 / +£22,528.77; P04 +68 / +£8,169.09; P13 +31 / +£4,992.51; unraised +81 / +£14,615.47 | positive without P05 and reopened P06 | 2027-01-31 |
| Booking.com paid vs list (latest stays) | **P12 0.598 of Smoobu / 0.520 of the Booking.com list (£50.80 net per £100)**; P04 0.711 (£60.45); P11 0.756 (£64.24) (carried) | size recorded per promotion | 2027-01-07 |
| Booking.com markup applied | **NOT CHECKED (WAF 07:03:13Z); 0 evidenced**; the P12 stay fits Smoobu x 1.15 (inference) | x1.15 on every flat | 2027-01-07 |
| Airbnb hidden layers | **£8,562.57 confirmed / £11,161.43 incl. estimates, day 65; 17 of 18 post-21 Oct bookings below policy** (+£285.05 SEG 6-14 Feb) | 1.00x before visible discounts; weekly 0.85; monthly 0.80 | 2027-01-15 |
| Airbnb Monthly / Weekly discount | **Monthly 25% on both P13 listings (day 13 on 3090701) and on P12; P12 Weekly 18% (new)** | 20% / 15% (policy) | 2027-01-04 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2027-01-07 |
| Manual saves since 1 Jan 00:00Z | **62 entries / 44 saves (Reyhan, 1 Jan 20:09:05-20:17:25Z), +£2,182 on logged open nights; none confirmed or reverted; 3 conflict with standing decisions** | each confirmed or reverted; approval recorded | 2027-01-02 |
| Engine layers | **OBA Aggressive on P11, P04, P13, P20, P06, EW13, P05; Market Driven SEG; Custom P12; P13 OBA -30%; P06 -15% on 24-28 Jan; unlogged engine SEG +£562, P03 -£140, P20 -£83** | £0 where the flat is ahead of its market | 2027-01-07 |
| PriceLabs refresh | **t-pl-push-1811 day 46: none over 24 h at 07:01Z; 20:09Z wave = saves; EW19 20:18:20Z push trigger NOT CHECKED; wave (a) listings cross 24 h at 20:09-20:18Z today** | rule decided; trigger explained; 3 clean mornings | 2027-01-07 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights over £2 anywhere checkable**; 3090701 / SEG / EW / P03 unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 16 open nights (17-31 Jan, 3 Mar); DSO rows identical to 28 Feb; identical Airbnb cards on six stays** | always different (policy) | 2027-01-02 |
| Unsellable nights (next 60) | **0 orphans; 13 unsellable arrivals outside policy / numbers-only nights** (P11 14, 30, 31 Jan; SEG 16 Jan, 5 Feb; P20 7 / 30 Jan, 21 Feb; P05 11 / 27 / 28 Jan, 5 Feb) (+ P04 14 / 20 Jan policy; P06 12 / 30 Jan numbers only) | 0 outside policy | 2027-01-07 |
| Barking listing risk | **Synced 1657 gone (HTTP 410, day 6); unsynced 1455 sells booked 2-3 Jan (arrival tonight), 15-17 Jan and 21-25 Jan (day 64)** | one synced P04 Airbnb listing; 0 booked nights on sale | 2027-01-02 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2027-01-07 |
| Missed compression | **£60.2 / 12 unit-nights** (£49.4 / 10 excl. P12); half term / Easter £21.7 / 7 | under 5 nights and under £30 | 2027-01-15 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2027-01-15; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.84; P20 5.0 (6); SEG 5.0 (1); EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried; kpi_pack null) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2027-01-31 |

## Data gaps (get the data)
1. **P04 Airbnb:** why 1657859794156786222 returns HTTP 410 and whether the in-house (to 4 Jan) and 15-18 Jan reservations are intact on Airbnb: NOT CHECKED. 1455's checkout step was not run, so bookability is NOT VERIFIED; its own bookings (not in Smoobu): NOT CHECKED. Why 1455's 2-4 / 2-5 Jan totals rose about 8%: NOT CHECKED. Source: Airbnb hosting dashboard > Listings and Reservations; Smoobu > Channel Manager (rows 1-2).
2. **Reyhan's 1 Jan saves:** whether you approved any of them, and whether they responded to the P12 and SEG bookings (the saves came about 1 h 50 min and about 11 h after them on the UTC+1 reading): NOT CHECKED. Overlap resolution (P04 13-17 vs 13-14 Jan; SEG 31 Jan-4 Feb vs 4-5 Feb): taken as the later save, confirmed on P13 only. Source: you / Reyhan; PriceLabs > DSO lists (row 3).
3. **P12 7 Jan-4 Feb:** the Booking.com promotion breakdown (the Monthly x Last Minute x Mobile x Genius stack is an inference); the 20 Jan-20 Feb cancellation fee / payout. Source: Booking.com extranet > Reservations (rows 4, 26).
4. **P12 Airbnb Weekly 18%:** where it is set (Airbnb discount or Smoobu rule) and who changed it from 15%: NOT CHECKED. Source: Airbnb 1414703602412646285 > Discounts; Smoobu > Channel Manager > Airbnb > 2699998 (row 16).
5. **P11 3-10 Jan block:** who created it (31 Dec 17:39 (Smoobu)) and why: NOT CHECKED. Live Vrbo 3-10 Jan: NOT CHECKED (403). Source: you / Reyhan; Smoobu record history; Vrbo > P11 > Calendar (row 5).
6. **SEG 6-14 Feb and 17-22 Jan:** the Airbnb price breakdowns (which layers make 0.720 / 0.648) and the SEG Smoobu Airbnb rules: NOT CHECKED. Whether the £15 linen fee was charged on 6-14 Feb: inference. SEG's OBA before the booking on 14 Feb-1 Mar: NOT CHECKED. Source: Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > 3588993 (rows 7, 25).
7. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 07:03:13Z; not retried, not bypassed). Unverified: Standard vs Smoobu (+15%), plan minimums, rate-plan restrictions, the P11 / P04 / P12 stacks, the Camden Visibility Booster, P04 13-14 / 18-20 Jan at min 2, the cancellation payouts. Source: Booking.com extranet (rows 26-31).
8. **Push triggers:** the EW19 1 Jan 20:18:20Z push with no save; each listing's scheduled refresh; whether the wave (a) listings repush after 20:18Z today: NOT CHECKED. Source: PriceLabs support; listing_data after 20:20Z (row 21).
9. **OBA / demand factor:** why the OBA holds -30% on P13 3064856, deepened P06 to -15% and turned on at -5% on P20 February; why P05's Demand Factor cut 24 / 25 Apr while SJW rose. `reason` reads cover a few nights per listing. Source: PriceLabs support; `get_listing_prices` with `reason` (rows 17, 22).
10. **Reyhan's March-May rows** (P04 March -5% min 4, April min 5, May min 6; P05 April / May minimums; EW13 March -5%) are outside the 60-night price files and comp windows: effect NOT CHECKED.
11. **P12 policy entry:** `policy.json handbacks.P12` (last night 13 Dec) vs the confirmed stay to 4 Feb; until you update it, `rm/analyse.py` drops P12 from the KPI pack. Source: you (rows 4, 27).
12. **Smoobu:** who made the EW13 3 Jan "Blocked channel" record and why: NOT CHECKED. **Clock:** UTC+1 inference not confirmed by Smoobu. `modifiedFrom` did not return the EW19 touch stamped 2 Jan 04:37 (filter semantics NOT CHECKED). Pagination fault day 37 (a-tidy).
13. **Other authors not in the data:** who changed 3090701 Monthly 20% -> 25%; whether anyone besides Reyhan uses the PriceLabs login (1 Jan: one IP address on one login). Source: Airbnb host activity; you (rows 3, 19).
14. **Vrbo** (refused by the network, 403), **Agoda** (not live) and **Direct** (no URL): NOT CHECKED.
15. **Comps:** thin samples (P05 Valentine kept n 1; P20 16 Jan 1-night band n 2; P12 28-night comps n 4; SEG 6-14 Feb kept n 4). **P20's replacement comp differs between comp-east and comp-west.** Booking.com comps NOT CHECKED. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace is usable only for P11, P12 (continuing) and P13, where STLY is incomplete.
16. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped). Events: WebSearch summaries of official domains, not full page reads.
17. **Process note:** no write, sync or refresh was made anywhere, and this strategy step made no call to PriceLabs, Smoobu or any OTA. Every PriceLabs call went one per message except one slip: **comp-east sent the group-level and account-level `get_user_logs` reads in one message** (both read-only, 0 entries). Booking.com hit a bot check (not bypassed); Vrbo is refused by the network.

```json
{
 "scoreboard": {
  "note": "Last 30 = 3 Dec-1 Jan (kpi_pack); forward from Smoobu 2 Jan (occupancy); handback-aware unless stated (policy.json still lists P12 as handed back; continuing view shown alongside); unmapped SEG / EW excluded",
  "items": [
   {
    "label": "Occupancy, last 30 (3 Dec-1 Jan, 14 units)",
    "value": "36.0% (151 n; 1 Jan 34.8%, 146 n)"
   },
   {
    "label": "ADR, last 30",
    "value": "£251.94 (1 Jan £249.09)"
   },
   {
    "label": "RevPAR, last 30",
    "value": "£90.58 (1 Jan £86.59)"
   },
   {
    "label": "Revenue, last 30",
    "value": "£38,043.45 (151 n; roll: 2 Dec out 2 n / £353.42, 1 Jan in 7 n / £2,029.43)"
   },
   {
    "label": "Last 365 (2 Jan 2026-1 Jan 2027)",
    "value": "2,341 n / £446,775.86 / 49.3%, ADR £190.85, RevPAR £94.16 (1 Jan 2,338 / £445,322.47 / 49.3% / £190.47 / £93.85)"
   },
   {
    "label": "Booked next 30 (Smoobu, occupancy)",
    "value": "26.9% (54/201, £10,044.27) handback-aware (1 Jan 28.7%); continuing 35.9% (83/231, £13,376.57) (1 Jan 27.2%)"
   },
   {
    "label": "Booked next 60 (Smoobu)",
    "value": "20.5% (78/381, £14,579.20; 1 Jan 22.0%); continuing 24.9% (110/441, £18,212.55) (1 Jan 20.1%)"
   },
   {
    "label": "Forward ADR / RevPAR on the books (next 30)",
    "value": "handback-aware £186.00 / £49.97; continuing £161.16 / £57.91; next 60 £186.91 / £38.27 and £165.57 / £41.30"
   },
   {
    "label": "Pickup",
    "value": "2 new stays since 1 Jan, 0 cancellations: P12 28 n / £2,809.76 (mapped), SEG 8 n / £1,579.00 (unmapped); 7-day mapped 5 / 48 n / £7,529.88 (1 Jan 5 / 25 / £5,588.82); handback-aware 4 / 20 / £4,720.12"
   },
   {
    "label": "P04 forward",
    "value": "33.3% (10/30) vs market 13%; no synced Airbnb listing (day 6)"
   },
   {
    "label": "P05 forward",
    "value": "46.7% (14/30) vs 30%; next 60 33.3%"
   },
   {
    "label": "P11 forward",
    "value": "18.2% (4/22; 13.3% of 30) vs 30%; pace 30 -76.5% (STLY incomplete); 3-10 Jan blocked (author NOT CHECKED)"
   },
   {
    "label": "P13 forward",
    "value": "3.3% (1/30) vs 22%; pace -71.9%; SB January +8.1 vs STLY"
   },
   {
    "label": "P20 forward",
    "value": "50.0% (15/30) vs 24%; next 60 45.0%"
   },
   {
    "label": "P06 (reopened)",
    "value": "10/29 = 34.5% vs 31%; 19 open nights £3,875; min 185 binds on 25-27 Jan; 9 nights under £200 (£86); unconfirmed (day 25)"
   },
   {
    "label": "P12 (handback decision)",
    "value": "handback-aware: no inventory; continuing 96.7% (29/30), pace +12.9% (30 d) / -24.1% (90 d); 7 Jan-4 Feb sold at 0.598 of list; 4 Feb-3 Mar open (£6,044); `policy.json` not updated"
   },
   {
    "label": "Scott Ellis forward (unmapped)",
    "value": "20.0% (6/30, £903.96) vs NW8 26%; next 60 23.3% vs 21%; 6-14 Feb sold at 0.720"
   },
   {
    "label": "Eagle Wharf forward (unmapped)",
    "value": "EW13 100% (29/29); EW19 100% (30/30); next 60 61.0% / 83.3%"
   },
   {
    "label": "Lapsed unsold",
    "value": "1 Jan: P14 £536. Tonight (2 Jan) open: P14 £536 (min 4) and Scott Ellis £367 (min 3)"
   },
   {
    "label": "18 Oct raised flats, net since rise",
    "value": "+142 n / +£31,515.32 continuing (+28 / +£2,809.76, the P12 stay); +104 / +£26,663.46 handback-aware (unchanged); like-for-like +62 / +£17,676.91 and +100 / +£22,528.77; P04 +68 / +£8,169.09; P13 +31 / +£4,992.51; unraised +81 / +£14,615.47"
   },
   {
    "label": "Booking.com paid vs list (latest stays)",
    "value": "P12 0.598 of Smoobu / 0.520 of the Booking.com list (£50.80 net per £100); P04 0.711 (£60.45); P11 0.756 (£64.24) (carried)"
   },
   {
    "label": "Booking.com markup applied",
    "value": "NOT CHECKED (WAF 07:03:13Z); 0 evidenced; the P12 stay fits Smoobu x 1.15 (inference)"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£8,562.57 confirmed / £11,161.43 incl. estimates, day 65; 17 of 18 post-21 Oct bookings below policy (+£285.05 SEG 6-14 Feb)"
   },
   {
    "label": "Airbnb Monthly / Weekly discount",
    "value": "Monthly 25% on both P13 listings (day 13 on 3090701) and on P12; P12 Weekly 18% (new)"
   },
   {
    "label": "Airbnb gaps beyond the public card",
    "value": "£1,637.68 (partly estimates; carried)"
   },
   {
    "label": "Manual saves since 1 Jan 00:00Z",
    "value": "62 entries / 44 saves (Reyhan, 1 Jan 20:09:05-20:17:25Z), +£2,182 on logged open nights; none confirmed or reverted; 3 conflict with standing decisions"
   },
   {
    "label": "Engine layers",
    "value": "OBA Aggressive on P11, P04, P13, P20, P06, EW13, P05; Market Driven SEG; Custom P12; P13 OBA -30%; P06 -15% on 24-28 Jan; unlogged engine SEG +£562, P03 -£140, P20 -£83"
   },
   {
    "label": "PriceLabs refresh",
    "value": "t-pl-push-1811 day 46: none over 24 h at 07:01Z; 20:09Z wave = saves; EW19 20:18:20Z push trigger NOT CHECKED; wave (a) listings cross 24 h at 20:09-20:18Z today"
   },
   {
    "label": "PriceLabs = Smoobu (mapped open nights)",
    "value": "0 nights over £2 anywhere checkable; 3090701 / SEG / EW / P03 unverifiable"
   },
   {
    "label": "P13 twins distinct",
    "value": "Identical on 16 open nights (17-31 Jan, 3 Mar); DSO rows identical to 28 Feb; identical Airbnb cards on six stays"
   },
   {
    "label": "Unsellable nights (next 60)",
    "value": "0 orphans; 13 unsellable arrivals outside policy / numbers-only nights (P11 14, 30, 31 Jan; SEG 16 Jan, 5 Feb; P20 7 / 30 Jan, 21 Feb; P05 11 / 27 / 28 Jan, 5 Feb) (+ P04 14 / 20 Jan policy; P06 12 / 30 Jan numbers only)"
   },
   {
    "label": "Barking listing risk",
    "value": "Synced 1657 gone (HTTP 410, day 6); unsynced 1455 sells booked 2-3 Jan (arrival tonight), 15-17 Jan and 21-25 Jan (day 64)"
   },
   {
    "label": "Unmapped live listings",
    "value": "3 (Scott Ellis; Eagle Wharf 13 / 19)"
   },
   {
    "label": "Missed compression",
    "value": "£60.2 / 12 unit-nights (£49.4 / 10 excl. P12); half term / Easter £21.7 / 7"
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
    "value": "1.47% (carried; kpi_pack null)"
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
   "title": "Carried (row 46): before Agoda goes live, size its commission against the Booking.com net (P12 £50.80, P04 £60.45, P11 £64.24 per £100 Smoobu)",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 65 (row 7): ledger £8,562.57 confirmed / £11,161.43 incl. estimates; 17 of 18 below policy; new SEG 6-14 Feb stay at 0.720 (0.9 x 0.8, -£285.05 vs policy); read its and the 17-22 Jan breakdowns first, then the Smoobu Default pricing rules",
   "gbp": 8562.57
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Carried (row 46): free Airbnb fixes (lift P13 / P04 / P12; view / balcony)",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Row 26: P12 20 Jan-20 Feb and SEG 3-24 Jan cancellation fee / payout still NOT CHECKED (WAF 07:03:13Z)",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Carried (row 46): deadline passed (20 Nov); no decision recorded",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Row 13: cuts eased on 1 Jan, none removed. P11 11-14 Jan hold (kept P75-P80), 11-12 Jan min 2; 18-21 Jan -2%; 22 Jan-28 Feb 0% (+£375 list, EV £53); gated on the block (row 5)",
   "gbp": 53
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 32 (row 12): EW13 3 Jan block confirm; EW13 8-28 Feb -5% -> 0% (+£214 list, EV £94); EW19 21 Feb-31 Mar and EW13 March -5% recognised; floor 150 -> 165; offer on short stays; mapping",
   "gbp": 94
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Carried (row 46): extra-guest fee setup unanswered",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Row 10: P04 4-14 Jan -10% -> 0% (4-7 Jan £107-£109, 24-25% under P25); 18-20 Jan hold price; 21-31 Jan -10% recognised; 1-17 Feb -12% -> -2%; 18-20 Feb +5%; 21-28 Feb 0%; Feb min 3 recognised (+£611 list, EV £124, Booking.com only)",
   "gbp": 124
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Row 28: P04 21-26 Jan on the Monthly plan (about £144 from the Monthly -20%): ask why the 28-night minimum does not bind",
   "gbp": 144
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Row 37: visible 12% early booking and 10% long stay on P05: yours or 0%?",
   "gbp": null
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 25 (row 6): reopening unconfirmed; Reyhan's 1 Jan -10% on 4-7 / 24-28 Jan and 29-30 Jan min 2; OBA -15% makes min 185 bind on 25-27 Jan; 9 nights under £200 (+£86 at £200); confirm or revert; numbers only",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 26: read the P12 7 Jan-4 Feb stack (0.520 of the Booking.com list, nets £50.80 vs £63.38 on Airbnb), the P11 15-18 Jan and P04 21-26 Jan breakdowns; ask whether Last Minute / Genius should apply to 28+ nights and whether the Camden Booster is on",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 30 (row 4): January settled by the new 7 Jan-4 Feb Booking.com stay (28 n, £2,809.76); update policy.json handbacks.P12 today; decide from 4 Feb: block incl. Vrbo, or hold -5% and row 16",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "done",
   "prop": "P12",
   "priority": "high",
   "title": "DONE (moot, row 24): 28 of its 29 nights (6 Jan-4 Feb) sold on 1 Jan (Booking.com 7 Jan-4 Feb); the one open night, 6 Jan, now carries Reyhan's +25% row, handled under a-reyhan-0201; the post-4 Feb hold sits in a-p12-handback-0412",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 34: keep base 270 on both twins and record it (twenty-third day; rec 254 / 258 not supported)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Row 33: record darts_override_24oct scope, P20 base 330 vs 350 (rec 342), P13 base 270, twins distinct = no copy to children, P12 handback entry",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Row 35: P20 5.0 (6) vs 4.79 / 4.705; read the sixth review; capacity 6 vs policy 4 (row 32)",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 11: P20 3-5 Jan -10% -> -5% min 2; 6-7 Jan -5%; 16 Jan hold +50% (trim first 9 Jan); 22-28 Jan 0%; 7-11 Feb -5% (min 3); 12-17 Feb -2% (+£319 list, EV £124)",
   "gbp": 124
  },
  {
   "id": "a-reyhan-0101",
   "status": "open",
   "prop": "P12 P11 P13 P06 P20 P04 SEG",
   "priority": "critical",
   "title": "Row 3: partly replaced by the 1 Jan saves; still live: P04 18-20 Jan min 2 (revert = min 3), P11 22 Jan-28 Feb -5% (row 13 asks 0%), P12 -15% rows on the now-booked 7 Jan-3 Feb nights (remove)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Row 46: P05 base 580 = rec (record); P04 200 vs 220; P20 330 vs 350, rec 342 (comp-east: fits after the reverts): your call",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Row 15: P13 twins distinct: 3-14 Jan hold -8% min 2; 8-9 Jan -8%; 15-23 Jan 0% / -1%; 24-30 Jan -7% / -8%; February -5% accepted (+£191 list on 3064856, EV £5)",
   "gbp": 5
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Rows 10-11: P04 / P20 rows resized today over the 1 Jan saves",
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
   "title": "Rows 8, 10, 15: P05 / P04 / P13 rows as sized today; eased on 1 Jan, none reverted",
   "gbp": null
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Rows 12, 20: EW13 February 0%; P11 30 Jan min 2 / 31 Jan min 1 (twelfth day)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2312",
   "status": "open",
   "prop": "P12 SEG EW13 P20 P06 P11",
   "priority": "high",
   "title": "Row 45: P14 minimum 565 -> 536: confirm or revert (numbers only); tonight unsold at £536",
   "gbp": null
  },
  {
   "id": "a-reyhan-2812",
   "status": "open",
   "prop": "P05 P06 P20 SEG EW13",
   "priority": "high",
   "title": "Rows 8, 12, 14: P05 / EW13 / SEG rows as sized today",
   "gbp": null
  },
  {
   "id": "a-reyhan-3012",
   "status": "open",
   "prop": "P05 SEG P13 P06 P04 P20 EW13 EW19",
   "priority": "critical",
   "title": "Row 3: the 29 Dec rows not replaced on 31 Dec or 1 Jan stay open (P05 8-11 Jan -10%; P13 gap nights -10%; P06 min 185, now binding on 25-27 Jan; EW19 21 Feb-31 Mar -5% recognised); confirm or revert",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 46: Smoobu clock UTC+1 inference still unconfirmed; P06 min 185 vs info pack 200; block authors; SEG / EW not in id_map; EW19 touch not returned by modifiedFrom; pagination fault day 37",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Carried (row 46): title fixes unanswered",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Row 36: the extra-15% layer (P20 27 Dec-3 Jan £318.33; P20 17-22 Jan 0.850; P05 18-24 Apr 0.765); Flexible-test comparison overdue",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Row 26: Booking.com breakdowns still unread (WAF 07:03:13Z); add the P12 7 Jan-4 Feb stay (stack inferred)",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "Row 29: screenshot Standard on SEG 3-6 Jan and P06 13-20 Jan; 0 evidenced (WAF); the P12 stay fits Smoobu x 1.15 (inference)",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Row 28: confirm NR 3 / Weekly 7 / Monthly 28 minimums on every flat; whether Booking.com shows P04 13-14 / 18-20 Jan at min 2",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Carried (row 46): commission on cleaning unanswered (P12 stay: 15.0% charged on room plus cleaning)",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 41: no replacement today; P20 replacement differs (comp-east 1268820598406826590 vs comp-west 1400776055994877540); enable Competitor Listings for RGI",
   "gbp": null
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "Row 15: P13 14-15 Feb +5% / +4%; P05 13-14 Feb +10% (row 9); P04 / P20 February inside rows 10-11",
   "gbp": 1
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Row 20: cleared P04 13 Jan, P11 13 Jan, SEG 15 Jan, P06 29 Jan; new SEG 5 Feb; P11 14 / 30-31 Jan (twelfth day); P20 7 / 30 Jan, 21 Feb; P05 11 / 27 / 28 Jan, 5 Feb",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Row 40: P02 Vrbo copy last push 24 Feb 2026 (about 312 days): keep or remove",
   "gbp": null
  },
  {
   "id": "t-p04-1657gone-2812",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 6 (row 2): 1657 HTTP 410 (channel 07:02:59Z; comp-east 06:57:31Z / 06:57:34Z), 0 of 196 searches; find why, check stays, relist, confirm the Smoobu link",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 64 (row 1): 1455 on sale for tonight 2-4 Jan (£488.75) over the in-house stay, plus booked 15-17 Jan and 21-25 Jan at identical totals; block 2-4 Jan now, then 14-20 and 21-26 Jan",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Row 39: Weekly 18% -> 15% (policy) on whichever P04 Airbnb listing is live after row 2",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Carried (row 46)",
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
   "title": "Row 37: P05 long-stay 10% from 5 nights: yours or 0%?",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 42 (row 9): Reyhan eased to -8% / -5% on 1 Jan; P05 2-3 Feb 0%; 11-12 Feb 0%; 13-14 Feb +10%; 15-25 Feb 0% (+£451 list, EV £135)",
   "gbp": 135
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Row 35: read and answer the reviews behind P06 4.36 (14) vs 4.675",
   "gbp": null
  },
  {
   "id": "t-p11-block-0101",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 5: PriceLabs Vrbo copy now shows 3-10 Jan unavailable (refresh 1 Jan 20:14:36Z): that part is resolved on the PriceLabs side; author, reason and live Vrbo still NOT CHECKED, so it stays open",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 5: confirm Camden is not going back to its owner and record it in policy.json (the 3-10 Jan block is still unexplained)",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 44: payout on the cancelled 9-14 Dec stay (£863.61 at stake)",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Row 42: 9-14 Dec reservation price for 12-13 Dec and any modification charge (about £345-£521 at stake, estimate)",
   "gbp": null
  },
  {
   "id": "t-p12-monthly25-3112",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Row 16 (only if continuing): Airbnb Monthly 25% -> 20% (+£302.20 per 28-night stay; 4 Feb-4 Mar host side £4,533.00 vs £4,835.20)",
   "gbp": 302.2
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 43: Airbnb transaction history for P13 28 Nov-1 Dec (£260.30 at stake, not verified)",
   "gbp": 260.3
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Carried (row 46)",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Row 38: long stay 10% on 5+ nights on both twins: keep and record, or 0%",
   "gbp": 87
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 19 (day 13 on 3090701): both P13 listings Monthly 25% -> 20% (-£198.45 / -£210.45 per 4 Jan-1 Feb stay)",
   "gbp": 198.45
  },
  {
   "id": "t-p13-parent-2712",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Row 18: not done and worse: 6 more copy-from-parent rows on 1 Jan; twins identical on 16 open nights (17-31 Jan, 3 Mar) and six Airbnb stays; untick copy to children",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Row 35: read and answer the reviews behind 3064856 4.21 (14) / 3090701 4.46 (13) vs 4.75",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Carried (row 46)",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 32 (day 45): Airbnb capacity 6 vs policy 4: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Row 30: state the P20 min-stay rule; 12-17 Feb min 4 re-saved on 1 Jan -> 3; 12-15 / 15-18 Feb not purchasable while comps sell them",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Row 17: OBA profiles unchanged (Aggressive on P11, P04, P13, P20, P06, EW13, P05; Market Driven SEG; Custom P12); P06 deepened to -15%, P20 February -5%, SEG eased to -6% after its sale; OBA Market Driven on P05 / P20 / P04 first; ask PriceLabs why",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 46 (row 21): 20:09Z wave = save-triggered; EW19 20:18:20Z push had no save (trigger NOT CHECKED); none over 24 h at 07:01Z; re-read after 20:20Z",
   "gbp": null
  },
  {
   "id": "t-rateleak-vat-3012",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Row 27: code task: gross up Booking.com ADR by 1.2, drop cancelled stays, freeze the reference at the booking-date price; stop rm/analyse.py dropping P12 (real leak -44.1% ex VAT)",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Row 31: read Room 1770470801 rate-plan restrictions (WAF)",
   "gbp": null
  },
  {
   "id": "t-seg-cancel-2712",
   "status": "open",
   "prop": "SEG",
   "priority": "critical",
   "title": "Row 14: second sale (6-14 Feb, 0.720); 17-22 Jan confirmed live; January -10% windows and 31 Jan-3 Feb -> -5% (+£188 list, EV £28); hold 24-28 / 15-16 Jan; 14-28 Feb keep -6%; base hold 450",
   "gbp": 28
  },
  {
   "id": "t-seg-linen-0101",
   "status": "open",
   "prop": "SEG (3588993, unmapped)",
   "priority": "medium",
   "title": "Row 25: cards still £165 (£150 + £15 linen); the 6-14 Feb record has no linen line; confirm the fee is intended or remove it",
   "gbp": 15
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Carried (row 46): P15-P19 second accounts not connected",
   "gbp": null
  },
  {
   "id": "a-reyhan-0201",
   "status": "open",
   "prop": "P04 P13 P06 P12 P11 P05 P20 SEG EW13",
   "priority": "critical",
   "title": "NEW (row 3): Reyhan's 44 DSO saves (62 entries incl. 18 copies) of 1 Jan 20:09:05-20:17:25Z, +£2,182 on logged open nights, none to 0%; confirm or revert; today the three that break standing decisions: P04 13-14 / 18-20 Jan min 2, P13 copy to children, P06 under min 185; also P12 6 Jan +25% -> 0% and P04 February -12%",
   "gbp": 2182
  },
  {
   "id": "t-p05-marathon-0201",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "NEW (row 22): P05 24 / 25 Apr fell to £814 / £762 on the engine demand factor while SJW 24 Apr is +27.3 and P75 £914: DSO +10% / +9% (+£150 list; EV not quantified)",
   "gbp": 150
  },
  {
   "id": "t-p12-weekly18-0201",
   "status": "open",
   "prop": "P12",
   "priority": "medium",
   "title": "NEW (row 16, only if continuing): P12 Airbnb Weekly line 18% on 4-11 Feb (£1,065.67 vs £1,227.40 at policy 15%, -£161.73); yesterday 15.0%; find where it is set and restore 15%",
   "gbp": 161.73
  }
 ],
 "finds": [
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "SEG (3588993, unmapped)",
   "title": "New Airbnb booking 6-14 Feb (8 n, 6-13 Feb), created 1 Jan 10:06 Smoobu clock (lead 36): Smoobu price £1,744.00 = host fee £270.32 (15.5%) + payout £1,473.68; room £1,579.00 (PriceLabs ADR 197.38 ...",
   "evidence": "Smoobu reservations modifiedFrom 1 Jan and all-reservations diff 2027-01-02T06:57:32Z; Smoobu rates 2027-01-01T06:57:17Z; data/snapshots/2027-01-02/raw/prices_3588993.json (refresh 1 Jan 20:18:10Z) | New Airbnb booking 6-14 Feb (8 n, 6-13 Feb), created 1 Jan 10:06 Smoobu clock (lead 36): Smoobu price £1,744.00 = host fee £270.32 (15.5%) + payout £1,473.68; room £1,579.00 (PriceLabs ADR 197.38 x 8; £165 fees, no linen line itemised) = exactly 0.720 of Smoobu at booking £2,193 (0.9 hidden x 0.8 Special offer; no weekly line, no second 0.9); -£285.05 vs policy (weekly 15%, £1,864.05), -£175.40 beyond the kept Special offer. a-airbnb-rules ledger day 65: £8,562.57 confirmed / £11,161.43 incl. estimates; 17 of 18 post-21 Oct Airbnb bookings below policy"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Unsynced Airbnb 1455876748739910219 (HTTP 200 07:03:01Z) still sells booked nights incl. TONIGHT, prices incl. cleaning, 2 and 4 search guests: 2-4 Jan £488.75 (was £451.77; in-house stay to 4 ...",
   "evidence": "airbnb.co.uk p04t2_*/p04t4_* 2027-01-02T07:00:37Z-07:01:20Z, p04x_* 07:01:22Z-07:01:25Z; /rooms/1657859794156786222 HTTP 410 07:02:59Z; /rooms/1455876748739910219 HTTP 200 07:03:01Z; Smoobu rates 06:57:31Z; data/snapshots/2027-01-02/channel_checks.csv | Unsynced Airbnb 1455876748739910219 (HTTP 200 07:03:01Z) still sells booked nights incl. TONIGHT, prices incl. cleaning, 2 and 4 search guests: 2-4 Jan £488.75 (was £451.77; in-house stay to 4 Jan), 2-5 £652.80 (was £599.41), 3-5 £419.64, 3-6 £566.52, 15-18 £543.57, 14-17 £542.80, 15-17 £402.81, 16-18 £404.34, Booking.com 21-26 £828.90, 21-24 £548.92, 23-26 £543.56, 24-27 £541.27 (all but 2-4/2-5 identical to the penny); still sells 2-night stays vs min 3; no 2-4 Jan 1455 sale visible (still offered at 07:01:14Z); checkout not run = NOT VERIFIED. Synced 1657859794156786222 HTTP 410 (07:02:59Z, day 6), in 0 of 19 P04 searches. None of yesterday's blocks done"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P12",
   "title": "New Booking.com 7 Jan-4 Feb (28 n), created 1 Jan 19:19 Smoobu clock: room £2,809.76 incl. VAT (VAT £468.29 = 1/6; ex VAT £2,341.47 = £83.62/n = PriceLabs ADR) + £150 cleaning; commission £443.96 ...",
   "evidence": "Smoobu reservations 2027-01-02T06:57:32Z; Smoobu rates 2027-01-01T06:57:17Z; data/snapshots/2027-01-02/raw/prices_2699998.json (refresh 1 Jan 20:09:42Z); rm/analyse.py handback filter; reports/2026-12-30 and 2026-12-31 sections/channel.md | New Booking.com 7 Jan-4 Feb (28 n), created 1 Jan 19:19 Smoobu clock: room £2,809.76 incl. VAT (VAT £468.29 = 1/6; ex VAT £2,341.47 = £83.62/n = PriceLabs ADR) + £150 cleaning; commission £443.96 = 15.0% of room + cleaning. 0.598 of Smoobu at booking £4,701 (0.601 of booked_price £4,673; -49.9% ex VAT), 0.518 of Standard £5,422; -£1,527.84 vs Monthly plan £4,337.60, of which the kept P12 stack Monthly x Last Minute 15% x Mobile 10% x Genius 15% explains all but £10.79 (best fit, lines NOT CHECKED; no occupancy step). Same +15% markup and 15.0% commission as earlier P12 stays but a different effective rate: 0.645 (28 Dec-6 Jan) / 0.416 (cancelled 20 Jan-20 Feb) / 0.518 of Standard. Nets £50.80 per £100 Smoobu vs £63.38 on today's P12 Airbnb 28-night card (about -£591 over the stay): Booking.com nets below Airbnb. P12 committed to 3 Feb; policy.json handbacks.P12 (13 Dec) now excludes P12 from the pack"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P12 (Airbnb)",
   "title": "Left open after the new stay: 6 Jan (1 n, £281, min 1) and every night 4 Feb-10 May (4 Feb-3 Mar 28 n £6,044). Airbnb 1414703602412646285 Monthly still 25.0%: 4 Feb-4 Mar -£1,511.00, host side ...",
   "evidence": "airbnb.co.uk p12_* 2027-01-02T07:01:27Z-07:01:44Z; airbnb.co.uk p12_02-01_02-08 2027-01-01T07:02:06Z; Smoobu rates 06:57:31Z; raw/listing_data.json | Left open after the new stay: 6 Jan (1 n, £281, min 1) and every night 4 Feb-10 May (4 Feb-3 Mar 28 n £6,044). Airbnb 1414703602412646285 Monthly still 25.0%: 4 Feb-4 Mar -£1,511.00, host side £4,533.00 vs £4,835.20 (-£302.20); NEW Weekly line 18.0% (4-11 Feb -£233.93 on £1,299.60; 15.0% on 1 Jan): £1,065.67 vs £1,227.40 (-£161.73); 6-7 Jan 0.765; 10-13 Feb 0.900; 4-7 Feb open but not returned (cause NOT CHECKED); Vrbo copy next_30 97% (stay reached Vrbo calendar)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Both Airbnb listings still Monthly 25% (day 13 on 3090701): 4 Jan-1 Feb host side £2,976.75 (3064856, -£198.45) / £3,156.75 (3090701, -£210.45) vs policy 20%; 5 Jan-2 Feb -£200.95 / -£211.90; ...",
   "evidence": "airbnb.co.uk p13n_* 2027-01-02T07:01:46Z-07:01:52Z; Smoobu rates 06:57:31Z | Both Airbnb listings still Monthly 25% (day 13 on 3090701): 4 Jan-1 Feb host side £2,976.75 (3064856, -£198.45) / £3,156.75 (3090701, -£210.45) vs policy 20%; 5 Jan-2 Feb -£200.95 / -£211.90; short stays 0.765; 84 open Smoobu nights identical on both twins (17-31 Jan and 69 from 1 Mar)"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P04 (min stay)",
   "title": "Smoobu P04 13-14 Jan went min 3 -> 2 today (£115/£117) and 18-20 Jan stays min 2 (£133/£133/£136), against policy P04 min 3: confirm or revert to Corentin; 1-12 Feb 4 -> 3 matches a-p04-dec-0912 ...",
   "evidence": "Smoobu rates 2027-01-02T06:57:31Z vs 2027-01-01T06:57:17Z | Smoobu P04 13-14 Jan went min 3 -> 2 today (£115/£117) and 18-20 Jan stays min 2 (£133/£133/£136), against policy P04 min 3: confirm or revert to Corentin; 1-12 Feb 4 -> 3 matches a-p04-dec-0912 (author NOT CHECKED)"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "P11",
   "title": "3-10 Jan block now closed in PriceLabs' Vrbo copy too (occupancy 1, Unavailable, user_price -1; refresh 1 Jan 20:14:36Z, push 20:15:13Z; listing_data next_7 100%) - the 1 Jan flag is resolved in ...",
   "evidence": "PriceLabs get_listing_prices _units_0001_7fd3a4c7-... (P11 Vrbo copy) (vrbo) 2-15 Jan; Smoobu reservations and rates 2027-01-02T06:57:31Z-06:57:32Z | 3-10 Jan block now closed in PriceLabs' Vrbo copy too (occupancy 1, Unavailable, user_price -1; refresh 1 Jan 20:14:36Z, push 20:15:13Z; listing_data next_7 100%) - the 1 Jan flag is resolved in PriceLabs; Smoobu block unchanged (created 31 Dec 17:39 Smoobu clock); Vrbo live and Booking.com NOT CHECKED; block author/reason NOT CHECKED; 11-14 Jan £142-£159, min 3/3/2/2"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG (3588993, unmapped)",
   "title": "Open Airbnb cards still exactly 0.720 of Smoobu (3-7 Jan £704.16 vs £978; 24-28 Jan £809.28 vs £1,124; 14-18 Feb £858.96 vs £1,193); 6-9 / 8-11 Feb correctly not returned; card fees £165 (£150 + ...",
   "evidence": "airbnb.co.uk se4_* 2027-01-02T07:01:54Z-07:02:05Z; Smoobu rates 06:57:31Z | Open Airbnb cards still exactly 0.720 of Smoobu (3-7 Jan £704.16 vs £978; 24-28 Jan £809.28 vs £1,124; 14-18 Feb £858.96 vs £1,193); 6-9 / 8-11 Feb correctly not returned; card fees £165 (£150 + £15 linen) though the new record lists no linen line (t-seg-linen-0101)"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio (rate_leak_next_30)",
   "title": "No real move except P12, which the pack cannot see: P04 -31.8% -> -28.7% (roll dropped 2 Jan above reference; booked_price -£113; -21.9% incl. VAT); P05 -18.4% -> -23.3% (roll: 2 Jan £637.74 out, ...",
   "evidence": "reports/2027-01-01 and 2027-01-02 kpi_pack.json; data/snapshots/2027-01-01 and 2027-01-02 prices.csv and reservations.csv; rm/analyse.py | No real move except P12, which the pack cannot see: P04 -31.8% -> -28.7% (roll dropped 2 Jan above reference; booked_price -£113; -21.9% incl. VAT); P05 -18.4% -> -23.3% (roll: 2 Jan £637.74 out, 31 Jan £330.10 in; booked_price -£83); P06 -43.5% (-35.2% incl. VAT); P11 -22.2% -> -36.9% (roll only; -24.3% incl. VAT); P20 -25.8% (roll); P12 null because policy handback 13 Dec filters it: manual -44.1% ex VAT / -32.9% incl. VAT on 28 n; prices.csv drops booked_price on P12 7 Jan"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio (Airbnb bookings 14 d)",
   "title": "Made 20 Dec-2 Jan vs 6-19 Dec: mapped 5 / 26 n / £8,176.96 / £314.50 per night vs 5 / 39 / £6,891.00 / £176.69 (nights -33.3%, per night +78.0% from P05 April mix; excl. P05 £136.28 vs £165.78, ...",
   "evidence": "data/snapshots/2027-01-02/reservations.csv; Smoobu all reservations 2027-01-02T06:57:32Z | Made 20 Dec-2 Jan vs 6-19 Dec: mapped 5 / 26 n / £8,176.96 / £314.50 per night vs 5 / 39 / £6,891.00 / £176.69 (nights -33.3%, per night +78.0% from P05 April mix; excl. P05 £136.28 vs £165.78, -17.8%); SEG 2 / 14 / £2,482.96 / £177.35 (new 6-13 Feb); all incl. unmapped 7 / 40 / £10,659.92 / £266.50 vs 9 / 137 / £19,658.32 / £143.49; no mapped Airbnb booking since 28 Dec"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio (channel_economics)",
   "title": "Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100; warnings empty) but paid data reverses it: P12 Booking.com nets £50.80 per £100 Smoobu (ex VAT £42.34) vs ...",
   "evidence": "reports/2027-01-02/kpi_pack.json; rm/config.py CHANNELS; Smoobu rates 2027-01-02T06:57:31Z vs data/snapshots/2027-01-02/raw/prices_*.json | Model unchanged (Booking £97.75, Airbnb £84.50, Vrbo £99.36, Direct £90.00 per £100; warnings empty) but paid data reverses it: P12 Booking.com nets £50.80 per £100 Smoobu (ex VAT £42.34) vs Airbnb paid £54.76-£60.84 and cards £60.84-£76.05; Direct not the cheapest; Smoobu = PriceLabs on every open night of all 18 apartments; Vrbo +8% / Direct -10% unconfirmed defaults"
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "Day 64: the unsynced Airbnb copy 1455876748739910219 is still bookable over all three booked stays, and the collision night is TONIGHT. The in-house Airbnb stay runs 27 Dec-4 Jan (2 and 3 Jan ...",
   "evidence": "Airbnb public search, 0.15 km box, 4 adults, 2 Jan 06:57:44-06:58:17Z; reservations.csv 2 Jan | Day 64: the unsynced Airbnb copy 1455876748739910219 is still bookable over all three booked stays, and the collision night is TONIGHT. The in-house Airbnb stay runs 27 Dec-4 Jan (2 and 3 Jan booked). Cards: 2-4 Jan £489 (strike £554; was £452) at 06:57:44Z, 2-5 Jan £653 (was £600), 3-5 Jan £420, 3-6 Jan £567. No 2-4 Jan sale is visible yet (still bookable at 06:57:44Z). Booked 15-17 Jan: 15-18 £544 (06:57:54Z), 15-17 £403, 16-18 £405. Booking.com 21-26 Jan stay: 21-26 £829 (06:58:03Z), 21-23 £405, 22-24 £408, 23-26 £544, 24-26 £399. Block 1455 now on 2-4 Jan, then 14-20 and 21-26 Jan."
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P04",
   "title": "Day 6: the synced Airbnb listing 1657859794156786222 is still gone (HTTP 410 at 06:57:31Z and 06:57:34Z; absent from 23 targeted and 154 wide searches). PriceLabs 3562176 prices reach Booking.com ...",
   "evidence": "Airbnb room page and searches, 2 Jan | Day 6: the synced Airbnb listing 1657859794156786222 is still gone (HTTP 410 at 06:57:31Z and 06:57:34Z; absent from 23 targeted and 154 wide searches). PriceLabs 3562176 prices reach Booking.com only."
  },
  {
   "agent": "comp-east",
   "severity": "critical",
   "ref": "P12",
   "title": "The new Booking.com stay 7 Jan-4 Feb (28 n, booked 1 Jan) paid room £2,809.76 = £100.35 a night. That is -42% vs the Airbnb 28-night comp median of £171.86 (n 4; cheapest £157.64), and 31% under ...",
   "evidence": "reservations.csv 2 Jan; prices.csv 1 and 2 Jan; get_listing_date_overrides; get_user_logs; Airbnb 28-night search 7 Jan-4 Feb 07:02:01Z; comp-east comp set (7 comps) | The new Booking.com stay 7 Jan-4 Feb (28 n, booked 1 Jan) paid room £2,809.76 = £100.35 a night. That is -42% vs the Airbnb 28-night comp median of £171.86 (n 4; cheapest £157.64), and 31% under the quality line (£146.08). On sale were £4,701 Smoobu = PriceLabs (£167.89 a night, already after the 31 Dec -15% blocks, OBA -5% and Recency -9%). Paid = 0.598x Smoobu = 0.520x the Booking.com list, consistent with Monthly -20% x Last Minute 15% x Mobile 10% x Genius 15% (not verified, WAF). That is £951 under the policy's 20%-only expectation (Booking.com promotion stack, reported as a size). The PriceLabs-side cuts cost about £192 (vs the pre-31 Dec DSOs) to £399 (vs 0%) on this stay (estimate). P12 is now committed to 4 Feb. 3-5 Jan is booked (28 Dec-6 Jan), not open. Open: 6 Jan (1 n, +25% min 1, £281, card £340 vs band £244, P90: revert to 0%, -£56) and 4 Feb-3 Mar (28 n, £6,044; cards -15% to +2% vs median, inside the line: hold -5% if continuing; hand back = block from 4 Feb)."
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "Reyhan's 1 Jan 20:14:31-20:15:50Z P04 saves (one IP address on one login): 4-17 Jan -20%/-15% eased to -10%, a NEW 13-14 Jan min 2 (20:14:58Z), 21-31 Jan -10%, February -10% deepened to -12%, ...",
   "evidence": "get_user_logs; get_listing_date_overrides; get_listing_prices reason 27 Jan; comp-east Airbnb comp set (7 comps); prices.csv 2 Jan; policy.json price_changes 24 Oct | Reyhan's 1 Jan 20:14:31-20:15:50Z P04 saves (one IP address on one login): 4-17 Jan -20%/-15% eased to -10%, a NEW 13-14 Jan min 2 (20:14:58Z), 21-31 Jan -10%, February -10% deepened to -12%, March -5% min 4, April min 5, May min 6. The 20:16:07Z push was save-triggered. Min 2 on 13-14 Jan and on 18-20 Jan (31 Dec) both break the P04 3-night standing minimum: confirm or revert. Evidence: 4-12 Jan all-in -13% to -15% vs comps (market at or below P25) -> 0% (+£108); 13-14 Jan (EAG360) -13% -> 0% (+£26); 18-21 Jan +2% hold; 21-31 Jan -2% to 0% supported; February -7% to -15% (Cisco Live 8-11 Feb -7%, half term 15-18 Feb -14%, P0): 1-17 Feb -> -2% (+£250), 18-20 Feb -> +5% (+£86), 21-28 Feb -> 0% (+£140). About +£610 list in total."
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P20",
   "title": "Reyhan eased four P20 blocks on 1 Jan 20:13:47-20:14:07Z: 3-5 Jan, 24-28 Jan and 7-11 Feb from -15% to -10%, and 12-17 Feb from -8% to -5% with min 4 re-saved. The late-January cards are still P0: ...",
   "evidence": "get_user_logs; get_listing_date_overrides; get_listing_prices reason 16 Jan; listing_data 2 Jan; comp-east Airbnb comp set (12 comps) | Reyhan eased four P20 blocks on 1 Jan 20:13:47-20:14:07Z: 3-5 Jan, 24-28 Jan and 7-11 Feb from -15% to -10%, and 12-17 Feb from -8% to -5% with min 4 re-saved. The late-January cards are still P0: 22-25 Jan £208.67 and 25-28 Jan £202 vs £261.67 (n 9), -20% / -23%, under the x0.85 line. Calls: 3-5 Jan -> -5% (+£35); 6-7 Jan -> -5% (+£23); 16 Jan +50% -> 0% keeping min 1 (-£95; now £285 after OBA -10% -> -5%, card £369, market P79); 22-28 Jan -> 0% (+£157); 7-11 Feb -> -5% (+£59); 12-17 Feb -> 0% (+£74). Recommended base 342 vs 330: after the reverts, +3.6% lands every priced stay inside the line, at most 2% over the median (estimate, about +£265); recommend says raise (+26% / +30% vs market at P22). The base is Corentin's call."
  },
  {
   "agent": "comp-west",
   "severity": "critical",
   "ref": "P13",
   "title": "Reyhan saved new P13 rows on 1 Jan 20:10:34-20:11:02Z (62-entry wave 20:09:05-20:17:25Z, one IP address on one login; group / account logs empty). 3064856 went -15% -> -8% min 3 on 3-7, 10-14, ...",
   "evidence": "get_user_logs listing / group / account 2027-01-01..02; get_listing_date_overrides 3064856 / 3090701; prices.csv 1 Jan / 2 Jan; pl_kpis.csv 2 Jan; Airbnb searches 2 Jan 06:59:30-07:00:50Z; comps.csv 2 Jan | Reyhan saved new P13 rows on 1 Jan 20:10:34-20:11:02Z (62-entry wave 20:09:05-20:17:25Z, one IP address on one login; group / account logs empty). 3064856 went -15% -> -8% min 3 on 3-7, 10-14, 17-21 and 24-28 Jan, and to -5% min 3 on 31 Jan-28 Feb (31 Jan-4 Feb was -15%, Feb -8%). Each row was copied to 3090701 and the Vrbo child. This explains the 20:11:30Z push. PriceLabs rose 7-9% on those January nights (3 Jan 120 -> 129) and 4-13% in February. Still open: the Fri/Sat -10% rows (8-9, 15-16, 22-23, 29-30 Jan), 17-23 Jan at -8% / -10%, and min 3 everywhere. 21-24 Jan is still P0 / -31.3% on both twins (£505, n 6); 15-18 and 16-19 Jan are P17-P20 / -22% to -27%; February is P50-P71 (-8% to +7%). recommend (next_60 3% vs 19%) = fix-listing 0% everywhere. Calls: hold -8% on 3-14 Jan with min 3 -> 2; 8-9 Jan -> -8%; 15-20 Jan -> -4% (3064856) / -5% (3090701); 21-23 Jan -> 0% / -1%; 24-30 Jan -> -7% / -8%; accept -5% for 31 Jan-28 Feb; Six Nations 14-15 Feb +5%. EV £6 (estimate, next_30 7%). Confirm or revert (a-reyhan-0101 / a-reyhan-3012 / a-reyhan-1612)"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "The twins are still identical (t-p13-parent-2712 not done): the 1 Jan rows were copied from parent again (add_custom_pricing_from_parent), so the DSO rows of 3064856 and 3090701 match on every ...",
   "evidence": "get_user_logs listing 1 Jan; get_listing_date_overrides 3064856 / 3090701; get_listing_prices 3064856 2027-01-16 reason=true; prices.csv 2 Jan; Airbnb searches 2 Jan | The twins are still identical (t-p13-parent-2712 not done): the 1 Jan rows were copied from parent again (add_custom_pricing_from_parent), so the DSO rows of 3064856 and 3090701 match on every date 2 Jan-28 Feb. 16 open nights carry the same PriceLabs price (17-31 Jan plus 3 Mar), and the Airbnb cards are identical on 6 stays (21-24, 24-27, 25-28, 26-29, 27-30, 28-31 Jan; e.g. 21-24 Jan £505 / £505). This breaks policy twin_listings. The twins differ only where OBA differs: on 16 Jan, 3064856 fell 154 -> 131 with no DSO change (seasonality -19% 218, demand +1% 222, OBA -30% 155, Booking Recency -6% 145, DSO -10% 131; base 270, min 110), while 3090701 went 154 -> 149"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P20",
   "title": "1 Jan 20:13:47-20:14:07Z saves on P20: 3-5 Jan -15% -> -10% min 3; 24-28 Jan -15% -> -10%; 7-11 Feb -15% -> -10% min 3; 12-17 Feb -8% -> -5% min 4. These explain the 20:14:31Z push. Still below ...",
   "evidence": "get_user_logs listing 1 Jan; get_listing_date_overrides 3547481; get_listing_prices 3547481 2027-02-18 reason=true; prices.csv 1 / 2 Jan; pl_kpis.csv 2 Jan; Airbnb searches 2 Jan; comps.csv 2 Jan | 1 Jan 20:13:47-20:14:07Z saves on P20: 3-5 Jan -15% -> -10% min 3; 24-28 Jan -15% -> -10%; 7-11 Feb -15% -> -10% min 3; 12-17 Feb -8% -> -5% min 4. These explain the 20:14:31Z push. Still below the evidence: 24-27 Jan £600 = P0 / -23.6% vs £261.67 (n 9, same-id flat), and all five stays from 24 to 31 Jan are P0; 3-6 Jan (check-in tomorrow) is P12 / -10.2%. February slid with no DSO change: 18-21 Feb -5% to -7% (the 18 Feb reason shows seasonality -23% 254, demand +9% 276, OBA -5% 263; reading this as OBA turning on is inference), so 7-11 Feb rose only 0-1%. recommend (47% vs 17%) = raise +18.4%. Calls: 3-5 Jan -> 0% min 2 (3-6 Jan about P50 / -2.7%); 6-7 Jan -> -5%; 22-28 Jan -> 0% (24-27 Jan P11 / -17.2%); 7-11 Feb -> -2% (7-10 Feb P50 / -2.8%); 12-17 Feb -> -2%; hold 16 Jan +50% min 1 (£369, P42 of the 1-night sample, median £429) and 29-31 Jan. EV £155 (estimate, upper bound). Confirm or revert (a-p20-dec-0212 / a-reyhan-0101)"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P13 P20",
   "title": "The comp sets are stable: all 23 kept comps and our 3 listings returned HTTP 200 (06:59:12-06:59:29Z), with no change in rating, review count, capacity, Superhost or bedrooms. Each comp was ...",
   "evidence": "Airbnb listing pages and searches 2 Jan; comps.csv 1 Jan vs 2 Jan (528 id-stay pairs) | The comp sets are stable: all 23 kept comps and our 3 listings returned HTTP 200 (06:59:12-06:59:29Z), with no change in rating, review count, capacity, Superhost or bedrooms. Each comp was returned on 6-38 of 42 stays; no replacement today. The same-id market is flat for P20 (37 of 39 stays; 8-10 Jan +2.3%). For P13 it is flat to softer in January (22 of 39 flat; 5-7 Jan -2.8%, 6-8 Jan -4.7%, 16-19 Jan -5.2%, 15-17 Jan -8.2% n 3). Comp medians: P13 4.75 from 17 reviews (ours 4.46 (13) / 4.21 (14)); P20 4.79 from 19 (ours 5.0 (6))"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P02 P03",
   "title": "There was no save on P02 or P03 since 1 Jan. Their pushes (P02 2 Jan 00:09Z, P03 04:02Z) were engine-only. P02 is below the 1-BR P25 on 15 of 60 dates (3 Jan £99 vs P25 136.9), and P03 below the ...",
   "evidence": "get_user_logs 1-2 Jan; get_listing_neighborhood_market P02 / P03; prices.csv 2 Jan | There was no save on P02 or P03 since 1 Jan. Their pushes (P02 2 Jan 00:09Z, P03 04:02Z) were engine-only. P02 is below the 1-BR P25 on 15 of 60 dates (3 Jan £99 vs P25 136.9), and P03 below the 3-BR P25 on 56 of 60 (n 28; was 58, window roll). Both are intentional blocks (0 of 60 open). Numbers only, no move"
  },
  {
   "agent": "comp-central",
   "severity": "critical",
   "ref": "SEG",
   "title": "New Airbnb stay 6-14 Feb (8 n, created 1 Jan 10:06 Smoobu time, 36 days' lead; covers CNY 7 Feb and Valentine Sat 13 Feb): £1,744.00 host-side = £218.00/n incl. cleaning = kept P0 / -24% (£285, n ...",
   "evidence": "Smoobu GET /api/reservations 2 Jan (non-guest fields); prices.csv 1-2 Jan; Airbnb search 2 Jan 06:59-07:14Z; get_listing_neighborhood_market SEG 2 Jan | New Airbnb stay 6-14 Feb (8 n, created 1 Jan 10:06 Smoobu time, 36 days' lead; covers CNY 7 Feb and Valentine Sat 13 Feb): £1,744.00 host-side = £218.00/n incl. cleaning = kept P0 / -24% (£285, n 4) and wider P20 / -24% (£287.50, n 15) for the same dates. Room £1,579 (PriceLabs booked ADR £197.38) = 0.720 of the £2,193 list (0.9 x 0.8 to 4p; breakdown NOT CHECKED) vs policy 0.85 (about -£285, estimate); room under NL P25 on all 8 nights. The record is 6-14 Feb, not 6-11 Feb."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05 P06 P11 SEG EW13",
   "title": "1 Jan 20:09:05-20:17:25Z: 62 listing-level DSO entries (Reyhan, one IP address on one login; 0 group/account). On my listings 22 saves, mostly partial reverts: P05 about -20% -> -12% (4-7, 21-28 ...",
   "evidence": "get_user_logs listing/group/account 1-2 Jan; ctx02 last_date_pushed; prices.csv 1 vs 2 Jan | 1 Jan 20:09:05-20:17:25Z: 62 listing-level DSO entries (Reyhan, one IP address on one login; 0 group/account). On my listings 22 saves, mostly partial reverts: P05 about -20% -> -12% (4-7, 21-28 Jan), -12% -> -8% (2-3 Feb), -8% -> -5% (11-25 Feb) +£583; SEG -15% -> -10% (3-7, 10-14, 24-28 Jan, 31 Jan-4 Feb) plus new -5% min 2 on 15-16 Jan and 4-5 Feb; P11 11-12 Jan -10%, 13-14 Jan -5% min 2, 18-21 / 24-28 Jan -8%; P06 -15% -> -10% (4-7, 24-28 Jan), 29-30 Jan min 2; EW13 new 1-31 Mar -5%. They explain the 20:10-20:18Z pushes except EW19 (20:18:20Z, no save). Not covered by a-reyhan-0101: new id, confirm or revert as a set."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "After the saves P05 is still kept P0 / -11% to -21% on most January stays (21-25 Jan now P33 / -6%), Valentine 12-16 Feb kept P0 / -22% (n 1), wider P20 / -6%, half term kept P20 / -21%; NL ...",
   "evidence": "Airbnb search 2 Jan; NL P05 2 Jan; pl_kpis 2 Jan; rm/positioning recommend | After the saves P05 is still kept P0 / -11% to -21% on most January stays (21-25 Jan now P33 / -6%), Valentine 12-16 Feb kept P0 / -22% (n 1), wider P20 / -6%, half term kept P20 / -21%; NL P25-P50 with market 24-31% vs STLY 8-16% on 11-14 Feb; next 30 47% vs 30%, q +0.096. Supported (estimates): 21-28 Jan -12% -> 0% +£406; 4-7 Jan +5% +£63; 11-25 Feb -5% -> 0% +£307; 13-14 Feb +10% +£83; 2-3 Feb -8% -> 0% +£61; about +£920."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "Masters gap after the 1 Jan saves: 11-14 Jan list £221 = kept P75 / +5%, 13-15 Jan (newly sellable at min 2) kept P80 / +8%; comps added no Masters premium (kept £215 -> £211). Hold 11-14 Jan (no ...",
   "evidence": "get_user_logs; Smoobu GET rates/reservations 2 Jan; Airbnb search 2 Jan; NL P11 2 Jan | Masters gap after the 1 Jan saves: 11-14 Jan list £221 = kept P75 / +5%, 13-15 Jan (newly sellable at min 2) kept P80 / +8%; comps added no Masters premium (kept £215 -> £211). Hold 11-14 Jan (no further revert supported); 11-12 Jan min 3 -> 2 is the only open gap-fill lever. 18-31 Jan kept P0-P43, NL under P25 on 9 of 14 nights, fix-listing (booked-only 23% vs 30%): -8% / -5% -> 0% +£163; February -5% -> 0% +£224 (raise +5%). About +£387 list."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "Rest of January still open: 23 nights £6,052; kept P0 on 3-14 Jan (-11% to -50%), wider P14-P50; 23-27 Jan wider P50-P53 / NL P50-P75; next 30 23% vs 26%, next 60 25% vs 21% (was 13%). OBA eased ...",
   "evidence": "get_listing_prices SEG 15 Feb / 16 Jan reason; Airbnb search; NL SEG; prices.csv | Rest of January still open: 23 nights £6,052; kept P0 on 3-14 Jan (-11% to -50%), wider P14-P50; 23-27 Jan wider P50-P53 / NL P50-P75; next 30 23% vs 26%, next 60 25% vs 21% (was 13%). OBA eased after the booking (15 Feb -6%; February non-DSO nights +£32-46). New -5% on 15-16 Jan cut 16 Jan by £63. Calls: 3-7, 10-14 Jan and 31 Jan-3 Feb -10% -> -5% (+£187); hold 24-28 Jan and 15-16 Jan; February -6% -> 0% (+£299, estimate); about +£486."
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P06",
   "title": "Numbers only (policy). 1 Jan save eased 4-7 / 24-28 Jan -15% -> -10%; 4-7 Jan +£46 (min no longer binds on 6-7 Jan), but on 24-28 Jan OBA deepened -10% -> -15% so nothing changed: 25 Jan 240 x ...",
   "evidence": "get_listing_prices P06 25 Jan reason; get_user_logs; NL P06; Airbnb search | Numbers only (policy). 1 Jan save eased 4-7 / 24-28 Jan -15% -> -10%; 4-7 Jan +£46 (min no longer binds on 6-7 Jan), but on 24-28 Jan OBA deepened -10% -> -15% so nothing changed: 25 Jan 240 x 0.85 x 0.90 = £184 -> min £185 applied; floor binds 25-27 Jan. 19 open nights £3,875; NL under P25 on all 19; kept P0-P20. £200 floor +£86 on 9 nights. a-p06-reopen-0912: confirm or revert."
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "SEG",
   "title": "'Cancellation Host Fee / Payout' price-detail labels appear on 21 of 21 Airbnb records in Smoobu (incl. completed stays), so they are a generic label and not evidence that SEG 17-23 Jan was ...",
   "evidence": "Smoobu GET /api/reservations 2 Jan (price-details field) | 'Cancellation Host Fee / Payout' price-detail labels appear on 21 of 21 Airbnb records in Smoobu (incl. completed stays), so they are a generic label and not evidence that SEG 17-23 Jan was cancelled; Smoobu and PriceLabs hold 17-22 Jan Booked."
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "EW13 EW19",
   "title": "EW13 3 Jan block unchanged (confirm). EW13 February no save (21 open nights £4,056): wider P34-P48, 1-bed P53-P71 / +2% to +23%, NL P75-P90 on 15 of 21, market 16-28% vs STLY 32-42%; 8-28 Feb -5% ...",
   "evidence": "Airbnb search; NL EW13 1-bed 2 Jan; get_user_logs; Smoobu GET | EW13 3 Jan block unchanged (confirm). EW13 February no save (21 open nights £4,056): wider P34-P48, 1-bed P53-P71 / +2% to +23%, NL P75-P90 on 15 of 21, market 16-28% vs STLY 32-42%; 8-28 Feb -5% -> 0% (+£213) rests on pace 63% vs 25%. EW19 21-28 Feb 1-bed +20% to +38%, NL P75-P90+, pace 85% vs 25%: -5% -> 0% (+£96). New EW13 1-31 Mar -5% has no comp evidence (outside window): confirm or revert."
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P14",
   "title": "Numbers only. 60 of 60 nights open at £536; pushed 2 Jan 06:27:42Z; Primrose Hill comps cut Masters again, so 11-15 Jan is kept P100 / +254% (£151) and 14-17 Jan P100 / +192% (£183).",
   "evidence": "prices.csv 2 Jan; Airbnb search 2 Jan | Numbers only. 60 of 60 nights open at £536; pushed 2 Jan 06:27:42Z; Primrose Hill comps cut Masters again, so 11-15 Jan is kept P100 / +254% (£151) and 14-17 Jan P100 / +192% (£183)."
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P04 P13 P06 P12 P11 P05 P20 SEG EW13",
   "title": "62 listing log entries (44 saves + 18 copied-from-parent), 1 Jan 20:09:05-20:17:25Z, one IP address on one login; +£2,182 list on logged open nights; P04 13-14 Jan min 2 new; P13 copied to 3090701 again",
   "evidence": "get_user_logs (listing level; group and account 0 entries); prices.csv 1 Jan vs 2 Jan; pricelabs C1, H1"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "The 1 Jan 20:09:43-20:18:20Z push wave was save-triggered (each listing 16-85 s after its last save); EW19 pushed 20:18:20Z with no save; none over 24 h at 07:01Z except the P02 Vrbo copy",
   "evidence": "listing_data last_refreshed_at / last_date_pushed; pricelabs waves, M2"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P06",
   "title": "OBA deepened -10% -> -15% on 24-28 Jan, cancelling Reyhan's ease; min 185 binds on 25-27 Jan (240 x 0.85 x 0.90 = £184)",
   "evidence": "get_listing_prices reason 3288517 25 Jan; pricelabs C1, M4"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "SEG P03 P20 P13",
   "title": "Unlogged engine moves on open nights: SEG +£562 (14 Feb-1 Mar +£598), P03 -£140, P20 -£83 (February OBA -5%), P13 -£72 / -£56 (3064856 16 Jan £154 -> £131)",
   "evidence": "prices.csv 1 Jan vs 2 Jan on nights with no log entry; pricelabs H4"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P12",
   "title": "31 Dec -15% rows remain stored on the now-booked 7 Jan-3 Feb nights; no effect unless the stay cancels",
   "evidence": "get_listing_date_overrides 2699998; pricelabs M8"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "P12",
   "title": "P12 sold 7 Jan-4 Feb on Booking.com (28 n, room £2,809.76, £100.35 a night, lead 6 d); continuing next 30 29/30 = 96.7%, pace +12.9%; policy.json still lists P12 as handed back 13 Dec",
   "evidence": "reservations.csv 1 Jan vs 2 Jan (one new row); Smoobu GET 06:57:18Z; kpi_pack pace_30; occupancy section"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "SEG (unmapped)",
   "title": "SEG sold 6-14 Feb on Airbnb (8 n, room £1,579.00, ADR £197.38, lead 36 d); next 60 14/60 = 23.3% vs NW8 21%; next 30 6/30 = 20.0% vs 26%",
   "evidence": "Smoobu GET; occupancy section"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Next 30 handback-aware 54/201 = 26.9% (£10,044.27); continuing 83/231 = 35.9% (£13,376.57); 7-day mapped pickup 5 / 48 n / £7,529.88; pace P11 -76.5%, P13 -71.9% (roll only)",
   "evidence": "Smoobu 2 Jan; kpi_pack pace_30; occupancy section"
  },
  {
   "agent": "occupancy",
   "severity": "low",
   "ref": "Portfolio (clock)",
   "title": "P12 stay created 1 Jan 19:19 (Smoobu) and SEG stay 10:06 (Smoobu); on the UTC+1 reading Reyhan saved about 1 h 50 min and about 11 h later (inference)",
   "evidence": "Smoobu created times vs PriceLabs log times; occupancy section"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P13 SEG P11 P04",
   "title": "Reyhan's 1 Jan rows still run against the market: P13 10 Jan-12 Feb (SB +9.2 to +16.0 vs STLY), SEG -10% windows (NW8 +3.4 to +6.6), P11 late January / February (Camden +6.7), P04 February -12% (Barking 18-20 Feb +22.3)",
   "evidence": "market.csv 2 Jan; get_listing_neighborhood_market; market §2a"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P05 P04 EW13 P12",
   "title": "Missed compression £60.2 over 12 unit-nights: P05 14 Feb £14.5, P04 26 / 27 Feb £13.6 / £11.6, EW13 14 Feb £5.6, P12 14 Feb £5.2; cleared P20 3 Jan, P13 3 Jan, P11 7 Feb",
   "evidence": "market §3-§4; prices.csv 2 Jan"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P05",
   "title": "P05 London Marathon 24 / 25 Apr fell to £814 / £762 on the engine demand factor while SJW 24 Apr is 43.2% (+27.3) and the 4-BR P75 rose to £914",
   "evidence": "get_listing_prices reason 3166592; market §2d, §4"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P12",
   "title": "P12 6 Jan +25% min 1 at £281 is £60 over the Mile End 2-BR P75 (£221) on a night -5.8 vs STLY: back to 0%",
   "evidence": "market.csv; prices.csv 2 Jan; market §4"
  }
 ],
 "top5": [
  "Barking: block 2-4 Jan on the unsynced 1455 now; it is on sale for tonight (£488.75) over the in-house stay (day 64). Then block 14-20 and 21-26 Jan, find out why the synced 1657 is gone (HTTP 410, day 6), relist it if that was a mistake, and unlist 1455 or map it to 3562176.",
  "Reyhan's 1 Jan saves (new a-reyhan-0201): 44 rows, +£2,182, softer but still short of the evidence. Answer the three that break standing decisions today: P04 min 2 on 13-14 and 18-20 Jan (revert = min 3), P13 copy-to-children (untick; twins identical on 16 nights), P06 -10% under the £185 floor now binding on 25-27 Jan (revert = min 200, +£86). Set a rule for who may save PriceLabs discounts.",
  "P12: update `policy.json handbacks.P12` for the new 7 Jan-4 Feb stay and decide what happens from 4 Feb (block incl. Vrbo, or hold -5% with Airbnb Monthly 25% -> 20% and Weekly 18% -> 15%); take 6 Jan +25% back to 0% (keep min 1).",
  "Scott Ellis and the Airbnb hidden layers (a-airbnb-rules, day 65, £8,562.57 confirmed): read the 6-14 Feb (0.720) and 17-22 Jan (0.648) breakdowns and the Smoobu Airbnb rules; take SEG's January -10% windows and 31 Jan-3 Feb to -5% (+£188), keep -6% on 14-28 Feb and base 450.",
  "Undo the remaining cuts the comps reject, largest first: P05 (+£787 list, EV £255; plus Marathon 24 / 25 Apr +10% / +9%, +£150), P04 (+£611, EV £124), P11 (+£375, EV £53), P20 (+£319, EV £124), EW13 (+£214), P13 (+£191 on 3064856) - all per rows 8-15 and 22."
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed 2 Jan 06:11:23Z with no save"
  },
  {
   "ref": "P02",
   "change": "Intentional block; push 2 Jan 00:09:55Z (no save); Vrbo copy last push 24 Feb 2026 (about 312 days)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 04:02:17Z (no save); engine -£140; below the 3-BR P25 on 56 of 60 dates"
  },
  {
   "ref": "P04",
   "change": "No booking change; 1657 still HTTP 410 (day 6); 1455 on sale for tonight 2-4 Jan (£488.75, was £451.77), 15-17 Jan and 21-26 Jan (day 64); Reyhan's 1 Jan rows: 4-17 Jan and 21-31 Jan -10%, 13-14 Jan min 2 (new), February -10% -> -12% min 3; 18-20 Jan min 2 still live; -£103 logged, -£51 engine; next 30 33.3%"
  },
  {
   "ref": "P05",
   "change": "No sale; Reyhan eased 4-7 / 21-28 Jan to -12%, 2-3 Feb -8%, 11-25 Feb -5% (+£583); April / May minimums set; Marathon 24 / 25 Apr fell to £814 / £762 (engine), under P75 £914; next 30 46.7%"
  },
  {
   "ref": "P06",
   "change": "No sale; Reyhan's 4-7 / 24-28 Jan -10% and 29-30 Jan min 2 (+£37); OBA deepened to -15% on 24-28 Jan; floor binds on 25-27 Jan; 9 nights under £200 (+£86 at £200); 19 open nights £3,875; next 30 34.5%"
  },
  {
   "ref": "P07",
   "change": "Intentional block; pushed 2 Jan 06:11:10Z; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 2 Jan 05:49:02Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; pushed 2 Jan 06:01:20Z"
  },
  {
   "ref": "P10",
   "change": "Handed back; pushed 2 Jan 06:11:11Z"
  },
  {
   "ref": "P11",
   "change": "3-10 Jan block unchanged (author NOT CHECKED); PriceLabs Vrbo copy now shows 3-10 Jan closed; Reyhan: 11-12 Jan -10% min 3, 13-14 Jan -5% min 2 (13 Jan sellable again), 18-21 / 24-28 Jan -8% (+£78); pace -76.5% (roll); next 30 4/22 = 18.2%"
  },
  {
   "ref": "P12",
   "change": "Sold 7 Jan-4 Feb on Booking.com (28 n, £2,809.76, 0.598 of list, -42% vs comps); continuing next 30 96.7%, pace +12.9%; 6 Jan +25% min 1 (£281); 4 Feb -5%; Airbnb Weekly 18% (new) and Monthly 25%; `policy.json` still says handed back 13 Dec; a-p12-hold moot"
  },
  {
   "ref": "P13",
   "change": "No sale; Reyhan: weeknights 3-28 Jan -8%, 31 Jan-28 Feb -5% (+£452 / +£500), copied to 3090701 again; twins identical on 16 nights (17-31 Jan, 3 Mar); 3064856 16 Jan £131 (OBA -30%); 21-24 Jan P0 / -31.3%; next 30 3.3%, pace -71.9%"
  },
  {
   "ref": "P14",
   "change": "1 Jan lapsed unsold; tonight unsold at £536; pushed 2 Jan 06:27:42Z (not stale); comps cut Masters, kept P100"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped); NOT CHECKED"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped)"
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
   "change": "No sale; Reyhan eased 3-5 / 24-28 Jan / 7-11 Feb to -10%, 12-17 Feb -5% min 4 (+£76); February slid on OBA -5% (-£83 engine); 16 Jan £285 (£25 over P75); 3 Jan missed compression cleared; next 30 50.0%"
  },
  {
   "ref": "Scott Ellis",
   "change": "Sold 6-14 Feb on Airbnb (8 n, £1,579, 0.720 of list, kept P0 / -24%); 17-22 Jan confirmed live; Reyhan's -10% / -5% rows (+£461); engine +£562 (14 Feb-1 Mar +£598, OBA -6%); 5 Feb new unsellable arrival; next 30 20.0%, next 60 23.3%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "In residence to 3 Jan; 3 Jan still blocked; long stay arrives 4 Jan (intact); new March -5% (Reyhan); next 30 100%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "52-night stay in residence; pushed 1 Jan 20:18:20Z with no save (trigger NOT CHECKED); engine +£33; next 30 100%"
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
   "recommendation": "Confirm 200 and record, or revert to 220. Fix the Airbnb listing first (rows 1-2); the levers are the DSOs and the OBA (rows 10, 17)",
   "reason": "next 30 33.3% vs 13%; +14.3% vs 2-BR P50 £175; open average -30.8% vs P50 (4-7 Jan £107-£109, 24-25% under P25 £143); OBA -10%; no Airbnb listing carries the price"
  },
  {
   "ref": "P05",
   "base": "580 / 580",
   "recommendation": "Hold 580 and record it (a-reyhan-1312). The levers are the DSOs and the OBA (rows 8, 9, 17)",
   "reason": "next 30 46.7% vs 30%; q +0.096; +2.3% vs 4-BR P50 £567; kept P0 on most stays"
  },
  {
   "ref": "P06",
   "base": "357 / 357; min 185",
   "recommendation": "Hold (numbers only); min 185 vs 200 is part of a-p06-reopen-0912",
   "reason": "reopening unconfirmed; -15.4% vs P50 £422; floor binds on 25-27 Jan"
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
   "reason": "booked 18.2% (of 22) vs 30%; -1.4% vs P50 £290; Masters list now kept P75-P80"
  },
  {
   "ref": "P12",
   "base": "299 / 299",
   "recommendation": "Hold; update policy.json and decide post-4 Feb (row 4)",
   "reason": "+45.1% vs 2-BR P50 £206; continuing 96.7% of next 30 (the new stay); open 4 Feb-3 Mar at P33-P50"
  },
  {
   "ref": "P13",
   "base": "270 / 254 (3064856), 258 (3090701)",
   "recommendation": "Keep 270 and record it (twenty-third day); a cut to the rec is not supported (the gap is the DSO + OBA -30% stack)",
   "reason": "3.3% vs 22%; +25.6% vs P50 £215; February P50-P71 at -5%"
  },
  {
   "ref": "P14",
   "base": "565 / min 536 / rec 531",
   "recommendation": "Numbers only",
   "reason": "0% vs 22%; 60 of 60 at the minimum (special setup)"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 342",
   "recommendation": "Conflict: confirm 350, record 330, or take 342. Your call; the DSO reverts come first (row 11)",
   "reason": "50.0% vs 24%; +35.8% vs P50 £243; `recommend` raise +18-22%; comp-east estimates 342 fits after the reverts"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 433",
   "recommendation": "Hold 450; do not accept 433 (section 4)",
   "reason": "+16.0% vs 3-BR P50 £388; next 30 20.0% vs 26%, next 60 23.3% vs 21%; two sales at 0.648 / 0.720"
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
