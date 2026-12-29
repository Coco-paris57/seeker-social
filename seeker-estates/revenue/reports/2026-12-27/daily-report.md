# Seeker Estates - Daily revenue report, 2026-12-27 (Sunday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-27/kpi_pack.json` and `kpi_summary.md`. Headline last 30: 142 n / £32,690.45 / 33.8% / ADR £230.21 / RevPAR £77.83.
  - **Failing check lines:** paid-vs-price on **P06 (-35%)** and **P20 (-16%)**; "not in PriceLabs" on P15-P19. Warnings: P11 paid-vs-price (-9%), P11 booked vs market (21% vs 34%), P13 booked vs market (21% vs 30%). **The P14 sync line is clear today** (yesterday 60 nights £29 apart): Smoobu took the £536 minimum. P06 is no longer "at the £200 minimum" (0%).
  - The paid-vs-price lines use today's `booked_price`, which PriceLabs moves daily (channel §10). P06's jump from -20% to -35% is the late registration of the 13-21 Jan stay, not a new leak.
  - kpi_pack still lists `market.csv`, `comps.csv` and `channel_checks.csv` as "empty" (built before the agents wrote them). ARI, RGI and price percentiles are null.
- All seven sections in `reports/2026-12-27/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-26/daily-report.md` (yesterday; same structure used here), the dashboard action list (27 Dec, before this step: **64 open**), the full id list (**196 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18-27 Dec are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 26 -> 27 Dec: **+1 row, -2 rows (722)**: the P20 Airbnb stay 17-22 Jan in; P13 22-26 Dec 2025 and P11 24-26 Dec 2025 out of the 365-day file window (occupancy). Scott Ellis, EW13 and EW19 are not in the file: read by Smoobu GET.
  - `prices.csv` 26 vs 27 Dec on the 28 Dec-24 Feb overlap. **`prices.csv` starts 28 Dec**: tonight comes from the Smoobu live pull (occupancy, channel) or `get_listing_prices` (comp-east for P12).
  - **The 27 Dec SEG snapshot is stale:** `pl_kpis.csv` and `raw/prices_3588993.json` come from the 26 Dec 09:56:41Z refresh, 17 s before the SEG cancellation. PriceLabs re-read SEG at 27 Dec 06:56:49Z (pricelabs C1; occupancy). SEG figures below use Smoobu and that live read.
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (comp-west 2,262 + comp-central 3,396 + comp-east 2,233 rows = 7,891 data rows) and `channel_checks.csv` (55 Airbnb rows, channel).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4" and "adults" are search parameters. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02 / P03 / P07 are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date. Its Smoobu block still starts **31 Jan 2027** (`modifiedAt` 23 Dec 16:33:57 Smoobu, unchanged). The reopened 4-30 Jan stays with you as "confirm or revert" (day 19). No P06 price is proposed.
  - **P14** gets numbers only (special setup). Smoobu now holds the £536 minimum on every open night; whether you want it is yours to confirm.
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). They are identical on 11-25 Jan today because Reyhan's 26 Dec DSO was copied from 3064856 to 3090701 (pricelabs H1, M5). Every P13 row below keeps them distinct.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).** No min 1 or 2 is proposed on any P04 night, including the unsellable 13-14 Jan. **The unsynced copy 1455 still accepts 2-night stays** (channel, comp-east; row 1).
- **`darts_override_24oct`: not re-raised.**
- **Not raised again:** the Booking.com +15% markup and derived plans; the Visibility Booster; the 15% weekly / 20% monthly stay discounts (only the gaps beyond them); Booking.com promotion stacking (size only: the SEG New Year stay is sized, not called unexplained); P20 max 4 guests.
- **Handbacks.** P01, P08, P09 and P10 are out. **P12 is out after 13 Dec per policy and is shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **Reyhan saved 11 listing-level entries on 26 Dec, 19:55:46-19:57:03Z, from one IP address on one login** (pricelabs; 0 group / account entries). No base, min, max or sync change.
  - The new entries go to you as **"confirm or revert"** under a new id, **a-reyhan-2712** (no done id reused). Where the evidence supports the edit it is recognised as such (the P12 27 Dec min 1 as a gap-fill; the P06 26 Dec min 1, moot).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night.
- Live price = PriceLabs `pricelabs_price` in `prices.csv` 27 Dec. It equals Smoobu on every mapped open night (pricelabs M1; P14 now included). Exceptions: **P20 17-21 Jan** (sold, still open in PriceLabs), and **SEG**, where the live Smoobu / PriceLabs read after the 06:56:50Z push is used.
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Scratch arithmetic: `/tmp/claude-0/s/091863761857/scratchpad/strategy27/ev.py`.
- Bounds: `listings.csv` 27 Dec. Base, min, max and sync are unchanged on all 23 listings; PriceLabs recommended base moved only on EW13 (292 -> 301) and EW19 (308 -> 307).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **One record suggested Smoobu displays UTC+1** (P11 block, 20 Dec). **Today a second record agrees:** the SEG cancellation is `cancelled_on` 26 Dec 09:56:58Z in PriceLabs and `modifiedAt` 10:56:57 (Smoobu).
- **Where it matters today: the SEG New Year booking was created 26 Dec 08:00 (Smoobu).** Read as UTC it came 27 min after the 07:33:19Z SEG push (price in force £2,251-£2,295, channel). **Read as UTC+1 (07:00Z) it came before that push, so the price in force was the £2,251 read at 06:57Z** and the paid ratio is exactly 0.713. The P20 booking (12:00 Smoobu = 11:00Z or 12:00Z) came after the 07:25:21Z P20 push either way, so the price in force was £1,022.
- London is on GMT in December, so "23:00 London" = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-27 Dec are in the container; nothing older.
   - Smoobu availability changes (occupancy): **P20 17-21 Jan closed (the sale); SEG 29 Dec-1 Jan closed (the sale) and 3-23 Jan reopened (the cancellation).** No other unit changed availability.
   - Min-stay changes on open nights: **P12 27 Dec 2 -> 1** (£262 -> £336; Reyhan's 19:55:46Z save); P06 26 Dec 2 -> 1 (after the fact); window-edge P12 24 Feb and P14 24-25 Feb 4 -> 3.
   - P20 26 Dec has passed; its +100% min 1 DSO has lapsed (pricelabs M7).
2. **Gross pickup: 2 bookings / 9 n / £2,474.44 room, and 1 cancellation** (occupancy; channel and comp-central agree):
   - **Mapped: P20 Airbnb 17-22 Jan (5 n, lead 22), £868.70 room = £173.74 / n, made 26 Dec 12:00 (Smoobu).** Cleaning £150 on top; Airbnb host fee £157.90.
   - **Unmapped: SEG Booking.com 29 Dec-2 Jan (4 n, lead 3), £1,605.74 room = £401.44 / n incl. VAT, made 26 Dec 08:00 (Smoobu).** Commission £263.36 = 15.0% of room plus cleaning.
   - **Unmapped: SEG Booking.com 3-24 Jan (21 n), £3,828.68 room, CANCELLED** (PriceLabs `cancelled_on` 26 Dec 09:56:58Z; Smoobu `modifiedAt` 10:56:57 Smoobu clock), 8 days before arrival.
   - Net: mapped +5 n / +£868.70; SEG -17 n / -£2,222.94; account -12 n / -£1,354.24.
3. **PriceLabs activity log since 26 Dec 07:00Z: 11 listing-level entries, all on Reyhan's login, one IP address on one login, 26 Dec 19:55:46-19:57:03Z. 0 group-level and 0 account-level entries** (pricelabs, market, comp-west agree; comp-central and comp-east see the subsets on their listings).
   - Reads leave no log entry; this run made no write.
4. **Push waves since yesterday's pull (pricelabs):**
   - **(a) 26 Dec 07:00:57-07:43:08Z: automatic, no save at any level** (first log entry 19:55:46Z): the tail of the 06:44Z job (P07, P10, P01, P09), then P20 07:25:21, SEG 07:33:19, P11 07:43:06, EW13 07:43:08; Vrbo P11 08:33:12. **P12 and P06 were not in it.** SEG refreshed again at 09:56:41Z without a push (the New Year sale registered; the cancellation followed 17 s later).
   - **(b) 26 Dec 19:56:13-20:03:05Z: a person.** Each push came 20-81 s after Reyhan's last save on that listing (Vrbo P13 copy 6m49s).
   - **(c) 27 Dec 00:11:54-06:58:11Z: automatic, no save.** P02 00:11:54, P03 Channex 05:16:47, EW19 06:31:54, P04 06:32:51, P08 06:38:57, P14 06:52:31, **SEG 06:56:50 (refresh 06:56:49Z: the cancellation registered)**, P07 / P10 / P01 / P09 06:57:47-06:58:11.
5. **Process.**
   - **Every PriceLabs call today went one per message, with one exception: the market analyst sent two read-only `get_user_logs` calls (group and account) in one message; both returned 0 rows.** No write, sync or refresh was made by any agent.
   - **The occupancy analyst used the read-only `get_pms_reservations` only to confirm the new bookings and the SEG cancellation (status and dates; no guest data copied).**
   - **SEG figures, two bases (reconciled once):** the 27 Dec snapshot still counts 3-23 Jan as booked (next_30 93%, next_60 47%); Smoobu and the 06:56:49Z PriceLabs read give **6/30 = 20.0% and 6/60 = 10.0%**. **This report uses 20.0% / 10.0%.**
   - **SEG open-night price, two bases:** channel gives 3-23 Jan **£5,429** (21 n); occupancy and comp-central give 2-25 Jan **£6,265** (24 n, incl. 2 Jan £391 and 24-25 Jan). Same Smoobu read, different ranges. Both are used with their ranges.
   - **PriceLabs ADR basis (inference, pricelabs H2):** PriceLabs shows Booking.com ADR net of 20% VAT (P06 £107.38 = £128.86 / 1.20; SEG £334.53 = £401.44 / 1.20). Room figures here are Smoobu `basePrice` (incl. VAT on Booking.com).
   - **Booking.com live: AWS WAF challenge at 07:03:19Z (channel)**; not retried, not bypassed. Vrbo was refused by the proxy (403, 07:03:19Z). Agoda is not live. Direct has no URL.
   - `get_listing_neighborhood_market` (bedroom-matched daily bands) was used by market (10 calls), comp-central, comp-east and comp-west, so daily market figures are like-for-like with 26 Dec. **Two comps were replaced** (comp-central: P06 1700204078606711134 -> 1445115792508046593, SEG 40810873 -> 1154509025835388096; both old pages HTTP 410). East 44/44 and west 26/26 pages HTTP 200.
6. **Smoobu pagination fault, day 31.** The full pull missed 4 ids; month pulls recovered them; every affected record is outside every window (occupancy).

## 1. Overnight: Scott Ellis sold New Year on Booking.com and lost its 21-night January stay; P20 sold 17-22 Jan at 0.850; Reyhan saved 11 more entries

| Change | Detail | View |
|---|---|---|
| **SEG cancellation (new, critical)** | **Booking.com 3-24 Jan, 21 n, £3,828.68 room, cancelled 26 Dec 09:56:58Z**; 2-23 Jan back on sale; Smoobu / PriceLabs 2-25 Jan **£6,265** (engine cut from £8,329: OBA +9% -> -20%, DSO -4%); next 30 **24/30 -> 6/30 = 20.0%** | section 6 |
| SEG New Year sale | **Booking.com 29 Dec-2 Jan, £1,605.74 room = £401.44 / n = 0.713 of Smoobu £2,251, about 0.620 of Standard £2,590 (estimate)**; commission 15.0%; nets £60.63 per £100 vs £60.84 on the Airbnb card | section 6 |
| P20 sale | **Airbnb 17-22 Jan, £868.70 = exactly 0.850 of the £1,022 pushed 26 Dec 07:25:21Z (-£153.30)**; no policy discount at 5 n / lead 22; PriceLabs has not registered it; new orphan 16 Jan | section 11 |
| PriceLabs log | **11 saves by Reyhan, 26 Dec 19:55:46-19:57:03Z**: P05 4-9 Jan -8% -> -10% and 12-31 Jan -10%; P13 8-9 and 15-31 Jan -8% (copied to 3090701 and the Vrbo copy); P12 27 Dec +15% min 1; P06 26 Dec +15% min 1; one IP address on one login | section 2 |
| Push waves | **P12 and P06 missed the 26 Dec job (31h30m)**, pushed only by Reyhan's saves; SEG 09:56:41Z refresh not pushed until 06:56:50Z today; today's job from 06:31:54Z | section 4 |
| P06 in PriceLabs | **13-20 Jan now Booked (refresh 26 Dec 19:57:24Z)**; engine raised the 19 open nights **£4,015 -> £4,465, 0 at the £200 floor** (was 5) | section 7 |
| P14 | **Smoobu now £536 on every open night** (= PriceLabs; kpi sync line clear) | section 11 |
| 1455 | **still on sale over booked 2-3 Jan and booked 15-17 Jan, same totals as 22-26 Dec** (channel and comp-east agree; day 58) | section 9 |
| Engine, no setting change | **P05 -£306** (29 Dec blocker £1,979 -> £1,788; 10 Jan £402 -> £341); P13 3064856 -£77 / 3090701 -£50; P20 -£37; P11 -£30; P06 +£450 (after registration); SEG +£33 (before the cancellation re-price) | section 5 |
| Airbnb | **P20 paid 0.850 where today's cards show 0.765** (ledger now £6,908.27 confirmed); P13 Monthly still 25% on both (seventh day on 3090701); SEG / EW offer still on (card 0.720, day 36); **EW13 3-4 Jan card room £144.00, £6.00 under the £150 floor** | sections 6, 10, Eagle Wharf |

- **Lapsed unsold, 26 Dec (handback-aware): P06 £219 -> £293 (min 2 -> 1 after the fact), P14 £565 -> £536; unmapped EW13 £221 -> £228.** Continuing adds P12 £259 -> £262. P20 26 Dec was blocked (never on sale). Stored price "before -> after" is the 26 Dec pull vs the after-the-fact read (occupancy).
- **Tonight (27 Dec): nothing sold where open** (occupancy, channel agree; Smoobu 06:56-06:57Z): **P14 £536 (min 4), EW13 £232 (min 2; sells only as 27-29 Dec, room £502)**; continuing adds **P12 £336 (min 1; Airbnb card £411 at 07:00:36Z, comp-east)**. SEG, P05, P11, P06, P13, P20, P04, EW19 are booked tonight.
- **No sale on 26 or 27 Dec at EW13, P12 or P14** (occupancy, pricelabs M8, comp-east agree). P11, P06 and SEG nights tonight are older bookings (P11 made 21 Sep; P06 made 8 Dec; SEG 26-29 Dec Airbnb made 29 Nov). No booking was made on 27 Dec by 07:04Z.
- **`listing_data` occupancy moves** (occupancy, pricelabs M8 agree):
  - **sale:** SEG next_7 57% -> 100% (29 Dec-1 Jan); **calendar change:** P06 next_30 27% -> 53% (13-21 Jan registered);
  - **stale:** SEG next_30 83% -> 93% was the snapshot read 17 s before the cancellation; **after the 06:56:49Z refresh it is 20%** (next_60 10%);
  - **window roll, no sale:** P11 next_7 86% -> 100%, P12 57% -> 71%, P06 71% -> 86%, EW13 43% -> 57%; next_30 EW13 83% -> 87%, P04 40% -> 37%, P13 30% -> 27%, P05 60% -> 57%;
  - **sale not counted:** P20 next_30 57% -> 53% (refreshed before its 17-22 Jan sale; with it 21/30 = 70%).
- **Orphans: one new orphan between two bookings, P20 16 Jan** (1 n, min 3, £213; also in kpi_pack `gaps`). **Unsellable arrivals** (run shorter than its min, next 60): EW13 28 Dec; P20 7 / 16 / 30 Jan; P05 11 Jan, 27-28 Jan, 5 Feb; P11 30-31 Jan; policy / numbers only: P04 13-14 Jan, **P06 10-12 Jan and 29-30 Jan**. **Gone since 26 Dec:** SEG 2 Jan (now the first night of the reopened 2-25 Jan run; it sells only at min 1 or inside a 2-night arrival), P12 27 Dec (min 1 now), P06 26 Dec (lapsed).

## 2. Reyhan's 26 Dec saves: the call on each. Yesterday's Top 5: what was applied

**Source:** pricelabs (activity log, H1, H2, H4); market §2; comp-central; comp-west; comp-east. All under the new **a-reyhan-2712**.

| Time (26 Dec, Z) | Listing | Saved (was) | Price effect | Evidence | **Call** |
|---|---|---|---|---|---|
| 19:55:46 | **P12** 2699998 + Vrbo copy `_386e…` | 27 Dec (tonight) **+15% min 1** (-10% min 2, 25 Dec) | 27 Dec **£262 -> £336, min 2 -> 1** (Airbnb card £411); unsold at 07:00Z | comp-east: no stored comp on sale, band n 1 (£360), **market P88**; market: Mile End tonight 60.2% (**-22.1 vs STLY**) | **Conflicts with a standing decision (handback): confirm or revert with row 2. The min 1 is the gap-fill we asked for (recognised); the +15% is not supported by the comps. Moot after tonight** |
| 19:56:12 | **P13** 3064856, copied to 3090701 + Vrbo `_3d48…` | 8-9 Jan **-8% min 3** (prior level not in the log; 0% by inference) | 3064856 £167 / £165 -> **£152 / £151**; 3090701 £193 / £192 -> £182 / £181 | market: SB 8-9 Jan **+8.2 / +5.6 vs STLY**; comp-west: no call (min 3; 8-10 Jan +11.7% over the line at -8%) | **Confirm or revert; recommended: -5% on 3064856, -6% on 3090701** (row 14) |
| 19:56:16 | **P13** 3064856, copied to 3090701 + Vrbo | 15-31 Jan **-8% min 3** (15-20 Jan was -5%) | 17 open nights **£2,969 -> £2,878 (-£91)** on 3064856, **£2,930 -> £2,844 (-£86)** on 3090701; **twins now identical on 11-25 Jan** | comp-west: **15-18 Jan P0 / -27.1%, 14.3% / 17.2% under the quality lines, eleventh day at P0**; market: SB +2.2 to +14.0 vs STLY on every night | **Confirm or revert; recommended: 15-20 Jan 0% / -1%, 21-24 Jan -5% / -6%, 25-31 Jan hold -8%; give 3090701 its own DSO** (rows 14, 24) |
| 19:56:35 | **P05** 3166592 | 4-9 Jan **-8% -> -10% min 3** | **£2,168 -> £1,995 (-£173**: DSO step about -£45, the rest engine; OBA still -15%) | comp-central: **kept P0 on every 4-12 Jan stay (-7% to -16%)**, every 0% stay inside the +9.6% quality line; market: SJW 4-9 Jan +3.8 / -5.9 / +3.8 / +5.6 / +2.3 / +2.0 vs STLY, P05 £41-£74 under P50 | **Confirm or revert; recommended: 0%** (opposite of a-reyhan-2012; row 10) |
| 19:56:41 | **P05** 3166592 | 12-31 Jan **-10% min 3** (was -8% / -6% on the open nights) | open 21-28 Jan £2,977 (engine +£13 offset the deeper DSO; 12-20 and 29-31 Jan booked) | comp-central: 21-29 Jan P25-P33 / -2% to -7%; market: 22-24 Jan -11.5 / -6.4 / -8.6, 25-28 Jan +3.2 / +8.8 / +9.5 / +3.2 vs STLY | **Confirm or revert; recommended: 21-24 Jan back to -8%, 25-28 Jan 0%** (conflict 2; row 10) |
| 19:57:03 | **P06** 3288517 | 26 Dec **+15% min 1** (-10% min 2) | lapsed unsold (£293 after the fact) | policy intentional block | **Moot (numbers only)** |

- **Login (for you; no names or addresses needed):** today's 11 entries came from **one IP address on one login**. Yesterday's question (25 Dec: two different IP addresses on one login) is still open under a-reyhan-2312.
- **Net effect of the 26 Dec saves on open nights:** P05 4-9 Jan -£173 (incl. engine); P13 -£91 / -£86 on 15-31 Jan and -£29 / -£22 on 8-9 Jan; P12 tonight +£74 (moot after tonight).

**Yesterday's Top 5: applied or not** (pricelabs H4; occupancy; channel)

| Yesterday's item | Status 27 Dec | Evidence | Day count |
|---|---|---|---|
| 1. 1455: close 2-4 and 15-18 Jan | **Not done; same totals as 22-26 Dec** | channel §6; comp-east | day 58 |
| 2a. P12 handback decision | **Undecided, day 24; re-priced tonight by hand** (+15% min 1) | section 3 | day 24 |
| 2b. P06 reopening | **Not decided.** PriceLabs now shows 13-20 Jan booked (done, 19:57:24Z); no guest-paid floor stated | section 7 | day 19 |
| 2c. Hidden Airbnb layers | **Not changed; P20 sold at 0.850** | channel §1, §3 | day 59 |
| 2d. Both P13 Monthly 25% -> 20% | **Not done** (-£226.55 / -£236.90) | channel §5 | seventh day on 3090701 |
| 3. SEG NYE one call (29 Dec -5% only) | **Not applied; moot: the nights sold on Booking.com at the 24 Dec settings** | occupancy; channel §2 | closed today (t-scott-ellis-2011) |
| 3. SEG offer | **Still on, day 36** (card 0.720), now over 21 reopened January nights | channel §2 | day 36 |
| 4a. P11 3-14 Jan back to -5% | **Not applied** (still -10%; 3-7 Jan £736) | pricelabs H4 | - |
| 4b. EW13 28 Dec min 1 | **Not applied** (min 2, £270; one-night run before the 29 Dec check-in) | pricelabs H4; channel §11 | sixth day |
| 4c. P14 £536 minimum: check Smoobu | **Applied: Smoobu holds £536 on every open night** (confirmation still yours) | occupancy; pricelabs M1 | done (check part) |
| 4d. P11 30 Jan min 2 / 31 Jan min 1 | **Not applied** (min 3 / 3) | pricelabs H4 | sixth day |
| 4e. Who else uses the login; why EW19 / P04 / P08 skipped the 25 Dec job | **Not answered**; today P12 and P06 skipped the 26 Dec job | section 4 | day 40 |
| 5. a-discount-cut | **No cut removed; deeper cuts on P05 (4-9 and 12-31 Jan) and P13 (8-9 and 15-31 Jan)** | pricelabs H4 | - |
| 5. a-p12-hold | **Not applied** (2-9 and 10-14 Jan still -10%) | pricelabs H4 | - |
| 5. t-feb-compression-2312 | **Not applied** (P05 17-18 Feb £402 / £401; P13 15-16 Feb £181 / £181 and £175 / £175; 20 Feb £189 / £182) | pricelabs H4 | fifth day |
| 5. a-reyhan-2112 EW13 February 0% | **Not applied** (8-22 Feb £3,261 at -3%) | pricelabs H4 | sixth day |
| 5. a-p04-dec-0912, a-p20-dec-0212, t-p05-valentine-2211 | **Not applied** (P04 4-14 Jan £1,353 open; P20 3-7 Jan £1,053 at -10%; P05 13-16 Feb -2%) | pricelabs H4 | - |

## 3. P12 Mile End: post-handback day 24, re-priced tonight by hand (CRITICAL)

**Source:** pricelabs (log, H4); occupancy (P12); comp-east Priority 3; channel §9; market §2.

- **Policy:** last night 13 Dec, "blocked 14 Dec 2026-21 Oct 2027". Smoobu still has no such block. Day 24, undecided. Owner agreement NOT CHECKED.
- **26 Dec: someone priced the flat again.** Reyhan saved **27 Dec +15% min 1 (19:55:46Z)**, copied to the Vrbo copy `_386e…`; the 19:56:13Z P12 push followed 27 s later. Tonight is now sellable as a single night at **£336** (Airbnb card £411 incl. cleaning). Unsold at 07:00Z. **The 2-9 Jan -10% (24 Dec) and 10-14 Jan -10% (25 Dec) are still live** (pricelabs H4).
- **Open inventory (comp-east): 51 nights 6 Jan-25 Feb, £10,348**, plus tonight £336. Smoobu = PriceLabs on all 51 (pricelabs M1). **P12 missed the 26 Dec automatic job** (31h30m12s between pushes): it was pushed only because Reyhan saved (section 4).
- **On sale:** Airbnb 1414703602412646285 is bookable on **12 of 19 stays** (comp-east), incl. tonight; 10-13 Jan card £420.75 room = 0.765 x £550 (channel). Booking.com and Vrbo: NOT CHECKED.

| View | Next 30 (27 Dec-25 Jan) | Next 60 | Pace 30 vs STLY | Open to sell |
|---|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a | nothing |
| **Continuing** | **9/30 = 30.0%, £1,853.07** (unchanged) | 9/60 = 15.0% | **-9 n / -£1,342.72 / -42.0%** (26 Dec -48.0%: STLY 26 Dec 2025 £366.98 left the window; our books unchanged) | 27 Dec 1 n £336; 6-25 Jan 20 n £3,837 |

- **Decision (row 2, critical, day 24):**
  - **(A) Handed back:** revert Reyhan's P12 saves (24 Dec 2-9 Jan -10%; 25 Dec 10-14 Jan -10%; 26 Dec 27 Dec +15% min 1, moot after tonight) and close P12 everywhere except the booked 28 Dec-6 Jan: Smoobu "Blocked channel" on 2699998; Airbnb calendar; Booking.com calendar; PriceLabs 2699998 and `_386e…` > Sync off.
  - **(B) Continuing:** update `policy.json handbacks.P12` (that confirms or replaces Reyhan's saves), then row 22.
- **If continuing (comp-east; conflict 6):** **6-9 Jan -10% -> 0% (£803 -> about £892, +£89; P0 / -19.5% vs comps, range +6% to +24%)**; **10-14 Jan -10% -> -5% (£906 -> about £952, +£50)**: the engine raised 10 Jan £177 -> £198, so 10-13 Jan sits inside its range (178-210) at P33 and the minimum supported move is -5% (`recommend` 30 d raise +5%, 60 d fix-listing). 15 Jan onwards hold (inside the range).
- **If the handback stands: nothing is proposed for P12.**

## 4. PriceLabs refresh (t-pl-push-1811, day 40): 16/19 on the interval; P12 and P06 missed the 26 Dec job

**Source:** pricelabs (waves, refresh rule, morning wave check).

| Wave | Listings | Push (Z) | Since previous push | Trigger |
|---|---|---|---|---|
| **(a) 26 Dec** | tail P07, P10, P01, P09; then P20, SEG, P11, EW13; Vrbo P11 | 07:00:57-07:01:27; P20 07:25:21; SEG 07:33:19; P11 07:43:06; EW13 07:43:08; Vrbo 08:33:12 | P20 23h23m06s; SEG 23h15m38s; P11 19h16m18s / EW13 19h14m51s after their 25 Dec save pushes | **no save at any level** |
| skipped (a) | **P12, P06** | next push 26 Dec 19:56:13 / 19:57:25 | **31h30m12s / 31h29m59s** | pushed only because Reyhan saved; **without the saves P06 would still lack the 13-21 Jan booking** (pricelabs H2) |
| SEG refresh | SEG | 09:56:41 (refresh, no push); next push 27 Dec 06:56:50 | about 21 h between refresh and push | booking-driven refresh (inference): the New Year sale registered; the cancellation came 17 s later and waited for the next job |
| **(b) 26 Dec** | P12, P13 x2, P05, Vrbo P12, P06, Vrbo P13 | 19:56:13-20:03:05 | - | **Reyhan's saves, 20-81 s before each push** (Vrbo P13 6m49s) |
| **(c) 27 Dec** | P02, P03 Channex, EW19, P04, P08, P14, SEG, P07, P10, P01, P09 | 00:11:54; 05:16:47; 06:31:54-06:58:11 | P02 24h00m10s; P03 23h47m45s; EW19 / P04 / P08 about 23h47m; P14 23h52m07s; P07-P09 23h56m44s-23h56m51s | no save |
| P02 Vrbo `_ca1c…` | - | 24 Feb 2026 07:31:33 | **306 days** | push on, not pushing (t-p02-vrbo) |

- **Rule today:** at about 07:01Z **all 19 non-Vrbo listings were pushed within 24 h** (closest: P20 26 Dec 07:25:21Z, P11 07:43:06Z, EW13 07:43:08Z). **Interval test: 16 of 19 pass** (26 Dec: 8/19). Failures: **P12 31h30m12s, P06 31h29m59s, P02 24h00m10s (10 s over)**; Vrbo P12 31h30m42s, Vrbo P13 33h33m31s.
- **The job start keeps drifting earlier:** 24 Dec 07:16Z, 25 Dec 07:31Z, 26 Dec 06:44:22Z, **27 Dec 06:31:54Z** (EW19); same order as 26 Dec.
- **Effect of the gaps:** P06's 25 Dec booking reached PriceLabs only at 26 Dec 19:57:24Z (about 31 h, via a save); the SEG cancellation (26 Dec 09:56:58Z) reached it only at 27 Dec 06:56:49Z (about 21 h); **the P20 17-22 Jan booking (26 Dec, 11:00-12:00Z) is still not in PriceLabs** (last refresh 26 Dec 07:25:20Z), so P20's OBA reads 53% instead of about 70%.
- **Read coincidence (evidence, not a conclusion):** the job pushed P07, P10, P01, P09, P04, P08, EW19 and P14, which the auditor did not read today. Evidence against read-triggered pushes; other agents' call times NOT CHECKED.
- **Sync is clean:** 0 open nights with a gap over £2 on P12 (51), P11 (48), P13 3064856 (54), P05 (36), **P14 (60, fixed)**, P06 (19), P20 (39), P04 (50) (pricelabs M1). Exception: P20 17-21 Jan sold in Smoobu, open in PriceLabs. Unverifiable: 3090701, SEG, EW13, EW19 (no Smoobu column), P03 (Channex).
- **What to ask (row 8):**
  - **PriceLabs support:** "Why did 2699998 and 3288517 skip the 26 Dec morning job (about 31 h between pushes), and EW19, P04 and P08 the 25 Dec job (about 47 h)? Why did the 3588993 refresh at 26 Dec 09:56:41Z not push, so a cancellation 17 s later waited about 21 h? What schedules the morning job, now starting at 06:31:54Z? Are Sync Now / Refresh All logged anywhere we can read?"
  - **You:** state the rule: (a) a fixed nightly time, or (b) every listing pushed within 24 h, and (c) whether a booking or cancellation should trigger a push.

## 5. Engine moves overnight (not edits): what to check

**Source:** pricelabs H5 (engine only: open nights on both days, 28 Dec-24 Feb, excluding the ranges saved on 26 Dec); occupancy (Smoobu list diff on all open nights); comp-central `reason` (P05 4 Jan, SEG 12 Jan); market §2.

| Listing | Engine-only move (pricelabs) | All moves on open nights (occupancy, Smoobu) | Notable nights | Check |
|---|---|---|---|---|
| **P05** | **-£306 on 15 nights** | -£503 (incl. the saved ranges) | **29 Dec blocker £1,979 -> £1,788**; 10 Jan £402 -> £341 (no DSO on 10 Jan; lead step); 4-9 Jan `reason`: seasonality -24/-25%, **OBA -15%, DSO -10%** -> £1,995 (£2,607 before OBA and DSO) | rows 10, 17, 18 |
| **SEG** | +£33 on 30 nights (before the cancellation re-price) | **2-25 Jan £8,329 -> £6,265 (-£2,064) after the cancellation** | 12 Jan `reason`: seasonality -26%, demand -9%, **OBA -20% (was +9% while the 21-night stay held the calendar)**, DSO -4% -> £231 (was £321) | section 6 |
| **P06** | **+£450 on 19 nights** | +£450 | after the 13-21 Jan registration: 11 / 12 Jan £200 -> £240 / £241; 21-25 Jan -> £263 / £283 / £275 / £262 / £246; 0 at the floor | section 7 (numbers only) |
| P13 | 3064856 -£77; 3090701 -£50 | -£196 / -£157 (incl. saves) | 3-7 Jan -£9 to -£11 a night under the unchanged -8% (3 Jan £160 -> £149); 3090701 10 Jan £153 -> £174; **twins 3 Jan £149 vs £179 (gap £30, was £25)** | rows 14, 24 |
| P20 | -£37 | -£26 | 3-4 Jan -£5 / -£7 (219 / 221) | row 11 |
| P11 | -£30 | -£28 | within ±£5 on most nights | row 13 |
| P04 | +£5 | -£18 | 4-10 Jan -£6 to -£9 a night (122-124); 11 Jan +£8 | row 9 |
| P12 / EW13 / EW19 | +£17 / +£4 / -£7 | +£92 / +£14 / +£38 | P12 10 Jan £177 -> £198 under the unchanged -10% | section 3; Eagle Wharf |
| P03 (blocked) | -£100 | - | 11 Jan £238 -> £216 | numbers only |

- **The pattern (market, pricelabs; inference):** the lead-14 step is now 10 Jan and the lead-29 step 25 Jan (SEG 224 -> 303, P05 331 -> 360, EW13 215 -> 235; P11 166 -> 146, P13 178 -> 162); 24 Feb drops are the far edge of yesterday's file.
- **Unlogged cuts on sellable open nights today: about £457** (P05 -£306, P13 -£77 on one twin, P20 -£37, P11 -£30, EW19 -£7; sum of pricelabs H5), against small rises (SEG +£33, P12 +£17, P04 +£5, EW13 +£4). Yesterday about £681. **Not counted in that sum:** SEG's -£2,064 re-price after the cancellation (the OBA reacting to a real fall in occupancy) and P06's +£450 (numbers only).
- **The OBA is still a discount on two flats ahead of their market** (t-pl-1819dec-0412): P05 OBA -15% on 4-9 Jan with P05 next 30 at 53.3% vs 38%, and P20 OBA about -8% to -10% on the 17-21 Jan nights it sold (channel §1: £1,212 uncustomized -> £1,022 with the -8% DSO). **On SEG the OBA is now doing what it is for** (-20% at 20% booked vs 34%).

## 6. Scott Ellis Gardens (3588993, unmapped): New Year sold, the 21-night January stay cancelled (CRITICAL, new today)

**Source:** occupancy (SEG); channel §2; pricelabs C1, H3; comp-central SEG (incl. `reason` 12 Jan and the live 2-25 Jan read); market §1-§2.

**What happened on 26 Dec (Smoobu clock in brackets; four sections agree: occupancy, channel, comp-central, pricelabs C1):**
- **New Year SOLD on Booking.com at 08:00 (Smoobu):** 29 Dec-2 Jan, 4 n, lead 3; room **£1,605.74 = £401.44 / n incl. VAT** (ex VAT £334.53 / n = PriceLabs ADR); cleaning £150; commission £263.36 = 15.0% of room plus cleaning (no booster question).
- **The Booking.com 3-24 Jan stay (21 n, made 10 Dec, room £3,828.68 = £182.32 / n) was CANCELLED at 09:56:58Z (10:56:57 Smoobu),** 8 days before arrival. **Cancellation fee or payout: NOT CHECKED; ask Corentin** (Booking.com extranet > Reservations; Smoobu still carries the original £3,978.68 incl. cleaning, which does not show what was retained).
- PriceLabs refreshed SEG at 09:56:41Z (the sale registered) **17 s before the cancellation**, so `listing_data` next_30 93% and the snapshot's 3-23 Jan "Booked" were stale until the 27 Dec 06:56:49Z refresh.

| SEG New Year 29 Dec-2 Jan (4 n) | £ | £ / n | Ratio |
|---|---|---|---|
| Smoobu / PriceLabs, 26 Dec 06:57Z read (589 / 545 / 593 / 524) | £2,251 | £562.75 | 1.000 |
| PriceLabs `booked_price` (09:56:41Z) | £2,295 | £573.75 | 1.020 |
| Booking.com Standard = ceil(Smoobu x 1.15) (estimate; not seen) | £2,590 | £647.50 | 1.150 |
| Airbnb card, same 4 nights (26 Dec, 0.720) | £1,620.72 | £405.18 | 0.720 |
| **Paid room (`basePrice`, incl. VAT £267.62)** | **£1,605.74** | **£401.44** | **0.713 of Smoobu; about 0.620 of Standard (estimate)** |

- **Against policy:** -38.0% under the estimated Standard, from stacked Booking.com promotions at lead 3 (Last Minute territory), which policy keeps: size only. Which promotions stacked: NOT CHECKED (WAF).
- **Net:** £1,605.74 x 0.85 = **£1,364.88 = £60.63 per £100 Smoobu**, against about **£60.84** on the 0.720 Airbnb card for the same nights (estimate; channel). The two channels netted the same on this stay.
- **Against comps:** room £401.44 / n sat **between the NL 3-bed P25 (£372.50) and P50 (£504), -20% vs P50**, with market 73-75% (comp-central). It sold at the low end of the band with 0 reviews: no evidence the price was too high.
- **t-scott-ellis-2011 is closed today as done (moot):** its NYE question (29 Dec -8% -> -5%) is answered by the sale: the nights sold on 26 Dec at the 24 Dec settings, before any change, at £401.44 / n, netting the same as the Airbnb card. Nothing on that stay is left to price. The January offer question it carried moves to **t-seg-cancel-2712** (new).

**The reopened January: 2-23 Jan (22 nights) open again, then 24 Jan onward as before.**

| Item | Today | Evidence |
|---|---|---|
| Open nights, Smoobu = PriceLabs live (06:56:49Z) | **2-25 Jan 24 n £6,265** (3-23 Jan 21 n £5,429 = £258.52 / n); 2 Jan £391 (min 2), 3 Jan £304, 4 Jan £289 | occupancy; comp-central call 8; channel §2 |
| Engine re-price | **£8,329 -> £6,265 (-£2,064)**: OBA +9% -> **-20%**, demand -9%, DSO -4% (12 Jan `reason`) | comp-central call 9 |
| vs market | **NL 3-bed: 24 of 24 nights between P25 and P50; 0 under P25** (P25 sum £5,468, P50 £7,193); NW8 2-31 Jan 29.2% (+1.6 vs STLY) | comp-central; market §1 |
| vs comps (own Airbnb cards, 0.720) | 2-4 Jan £333 = P50 / -12%; **3-7 Jan £249.25 = kept P50 / -2% (n 4)**; 3-10 Jan P0 / -25% (n 1); **3-24 Jan £194.00 / n = wider P0 / -35% (n 4)**; 11-14 Jan P0 / -24% kept, P47 / -11% wider | comp-central |
| `recommend` | **(0.20, 0.34, P0-P50): fix-listing on every stay, every set** | comp-central |
| Sold in full at the card ratio | 3-23 Jan about **£3,908.88 room** (estimate), barely above the cancelled £3,828.68 | channel §2 |
| Occupancy | **next 30 6/30 = 20.0% (£2,392.94) vs NW8 34%; next 60 6/60 = 10.0% vs 24%** | occupancy; comp-central |

**SEG January, one call (t-seg-cancel-2712, conflict 1): hold every price, no further cut, no new offer, no DSO; set 2 Jan min 2 -> 1.**
- **Why hold:** the sizing rule reads fix-listing on every stay (behind market while already at P0-P50), and the engine has already cut the run by £2,064 (OBA -20%). Prices sit at the NL P25-P50 band with 0 reviews. A further cut is not supported; comp-central's read is that the case is visibility (reviews, ranking), not price. **Re-read on 30 Dec: if 3-9 Jan has not sold, the fix is visibility, not price.**
- **The 20% Special offer (day 36): keep it on 2-23 Jan; do not add or deepen anything.** Ending it would lift every card by a quarter (0.720 -> 0.900 of Smoobu). On 3-7 Jan that is about £301 / n vs the kept median £255 (n 4), about +18% (estimate): a raise that fix-listing does not support, with arrival from 2 Jan in 6 days and no review. Policy prefers visible discounts to invisible PriceLabs cuts (`airbnb_visible_discounts`). For 24 Jan-16 Feb the offer stays your call: even at 0.900 the cards would sit under the kept medians (24-28 Jan about £248 vs £326, estimate).
- **2 Jan min 2 -> 1:** 2 Jan is a one-night gap between the New Year check-out and the reopened 3 Jan run (min 4 on 3 Jan); at min 1 it sells as a single (£391) or as 2-4 Jan (card £333 / n, P50 / -12%).
- **24 Jan-16 Feb (a-reyhan-2011): yesterday's DSO -4% -> +5% (+£605) is withdrawn.** With the cancellation, next 30 / 60 run 14 points behind market and `recommend` turned from raise to fix-listing on 24-28 Jan, 29 Jan-2 Feb, 12-16 and 15-18 Feb. Hold £6,464 (comp-central).
- **Booking Recency (t-pl-1819dec-0412):** the 26 Dec Booking.com sale reset the 27-day no-booking run, so recency off on 3588993 is now prevention only.
- **Booking.com:** Scott Ellis **is bookable on Booking.com** (two reservations created on 10 and 26 Dec; channel), which closes the bookability question in **t-seg-bcom-1812** (closed today as done, moot) and the bookability part of t-seg-bcom-1112 (rate-plan restrictions still NOT CHECKED). For the reopened nights, expected Standard 3-6 Jan = ceil(304 / 289 / 275 / 287 x 1.15) = **£350 / £333 / £317 / £331** (t-bcom-markup-2511). Airbnb cleaning £165 vs £150 elsewhere (t-seg-fee-1312, day 15).

## 7. P06 Marylebone: PriceLabs registered 13-21 Jan; the engine raised the open nights by £450; still unconfirmed (CRITICAL, day 19)

**Source:** pricelabs H2; occupancy (P06); channel §7, §10; comp-central call 3; market §2.

- **The block is unchanged:** the Smoobu "Blocked channel" record on 3288517 still starts **31 Jan 2027** (`modifiedAt` 23 Dec 16:33:57 Smoobu). Policy `intentional_blocks` lists P06 with no date, so the reopened 4-30 Jan stays unconfirmed.
- **PriceLabs registered the 13-21 Jan Booking.com stay at 26 Dec 19:57:24Z** (13 Jan "Booked (Check-In)", 14-20 Jan "Booked"), about 31 h after it was made, and only because Reyhan's 19:57:03Z save on P06 triggered a refresh (section 4). **The a-tidy part "P06 13-20 Jan sold but open in PriceLabs" is fixed.**
- **Then the engine raised the open nights (no save): 19 n £4,015 -> £4,465 (+£450)**: 4-12 Jan £1,997 (+£147), 21-30 Jan £2,468 (+£303); **0 nights at the £200 minimum** (yesterday 5). This fits OBA "Aggressive" and Booking Recency resetting once the booking was counted (inference; customizations not re-read).
- **The stay itself is unchanged:** room £1,030.88 = £128.86 / n = 0.642 of the £1,606 Smoobu / PriceLabs price; commission £208.78 = 18.0% of room plus cleaning; booster question open (a-p06-reopen-0912).
- **Against comps (comp-central):** Airbnb cards kept P12-P33 (-10% to -25%), wider P23-P42; **NL 2-bed 11 of 19 open nights under P25** (4-10, 26-28, 30 Jan), 8 between P25 and P50 (yesterday 19 of 19 under P25). `recommend` reads raise +10% on every open January stay. **Numbers only (policy).**
- **Unsellable arrivals now that the booking is in:** 10 Jan (min 4 on a 3-night run, £205), 11 Jan (min 3 on 2, £240), 12 Jan (min 3 on 1, £241); 29-30 Jan (min 4 into the 31 Jan block, £249 / £248). Gap-fill would sell 10-12 Jan as one 3-night stay at min 3 (£686) (pricelabs H2). Numbers only.
- Next 30 (Smoobu): **16/30 = 53.3%**, £3,115.88, vs market 37%. Class Soft.
- **Decision (row 3):**
  - **(A) Confirm the reopening:** record in `policy.json intentional_blocks` that P06 is blocked from 31 Jan 2027 only; **state the floor you want for 4-12 and 21-30 Jan as a guest-paid floor** (the £200 Smoobu floor became £128.86 room on Booking.com); say whether OBA ("Aggressive") and Booking Recency should act on these nights; answer the Visibility Booster question (18.0% commission); confirm or revert Reyhan's 25-26 Dec saves (moot now) and the 10-12 Jan min stays.
  - **(B) Revert:** re-block the unsold 4-12 and 21-30 Jan in Smoobu, honour the 13-21 Jan stay.
  - Numbers only: no P06 price is proposed (policy).

## 8. P11 Camden: still -10% on 3-14 Jan; revert to -5%; February stays a raise

**Source:** occupancy (P11); comp-central P11 and call 4; market §3-§4; pricelabs H4, M4.

- **Forward:** next 30 **7/30 = 23.3%** vs market 34% (Soft; -1 n window roll). Next 60 13/60 = 21.7%. **Pace 30: -20 n / -£1,957.60 / -49.9%** (26 Dec -44.4%; STLY incomplete). No P11 booking since 21 Dec; tonight booked by an older stay (26 Dec-3 Jan, made 21 Sep).
- **No new save.** Reyhan's 25 Dec -10% is still live on all three ranges: **3-7 Jan £736, 8-9 Jan £320, 10-14 Jan £709** (comp-central; pricelabs H4). These cuts have run two days with no sale.
- **3-14 Jan, one call per range (conflict 3): revert to -5% on all three ranges.**
  - **3-7 Jan:** £736 -> **about £777 (+£41)**.
  - **8-9 Jan:** £320 -> **about £338 (+£18)** (prior DSO -5% per the 26 Dec pricelabs read; comp-central has it as NOT CHECKED).
  - **10-14 Jan:** £709 -> **about £748 (+£39)**.
  - Evidence: comp-central `recommend` fix-listing on every January stay (next 30 27% vs 34%) supports no price move, and the 25 Dec cuts are moves; list positions kept P14-P43 (3-8 Jan £199.08 = P29 / -21%); NL 2-bed **12 of 12 nights on 3-14 Jan under P25**. market adds the Masters snooker (Camden 10-13 Jan +3.8 / +1.4 / +3.8 / +3.3 vs STLY; **12 Jan is the largest missed-compression gap, £14.1**).
  - market's 10-13 Jan to 0% (+£63) is **not taken** (same reason as yesterday): under fix-listing nothing above the pre-save setting is supported, and P11 is now 10.7 points behind its market on the next 30.
- **February: DSO 7-16 Feb -2% -> +3%** (10 n **£1,950 -> about £2,050, +£100**). comp-central: 7-10 Feb P12 / -25% kept (wider P51 / +1%), 12-15 Feb P14 / -15%, half term 15-18 Feb P25 / -22%; `recommend` raise +5%; market: Camden February +5.5 vs STLY.
- **30-31 Jan (unsellable arrivals):** min 3 on a 2-night run (£217 / £176) before the 1-7 Feb stay. **Set 30 Jan min 2 and 31 Jan min 1** (sixth day asked; a-reyhan-2112 / t-gapfill-2012).
- Closest to the floor: 11 Jan £134 vs £120 (1.12x). Booking.com live NOT CHECKED (WAF). Gate: t-p11-block2029-2311 (Camden not handed back) is still unrecorded (row 25).

## 9. P04 Barking: no save; the engine cut 4-10 Jan again; 1455 still sells both booked windows (day 58)

**Source:** occupancy; channel §6; comp-east Priority 2 and 1455; market §1, §3, §4; pricelabs H4, M4.

- **No P04 save since 20 Dec 11:22:09Z** (comp-east log and overrides). The 27 Dec 06:32:51Z push had no P04 save behind it.
- **Forward:** next 30 **11/30 = 36.7%** vs market 19% (-1 n: window roll). `recommend` 30 d raise +10%, 60 d raise +5% (median comp percentile P25, n 10). Quality -0.15 (cap; 4.33 (12) vs 4.83 (30)).
- **Engine:** 4-10 Jan another -£6 to -£9 a night (131 / 130 / 130 / 131 / 129 / 130 / 131 -> 122 / 121 / 123 / 123 / 123 / 124 / 124); 1657's 4-7 Jan card £442 -> £422. **4-18 Jan is now 12 of 12 open nights under market P25** (26 Dec 10 of 12); 19-31 Jan 11 of 13.
- 13-14 Jan stay unsellable arrivals (min 3 on a 2-night run before 15 Jan; £122 / £125). **No change proposed** (policy 3-night rule).

| Open stay | Today (DSO) | comp-east | Market | Sized here |
|---|---|---|---|---|
| **4-14 Jan and 18 Jan** | 12 n **£1,476** (-10% min 3) | 4-7 Jan P25 / **-28.3%** (range +19% to +40%); 8-11 Jan P29 / -26.6% (+16% to +36%); 12-15 Jan P25 / -30.9% (+23% to +45%); 18-21 Jan P20 / -11.5% (-4% to +13%) | Barking 4-18 Jan 12.0% vs STLY 14.3%; **EAG360 14 Jan 20.7% (+9.4 vs STLY)**; 13 Jan £2.5 under F (below STLY) | **DSO -10% -> +5%: £1,476 -> about £1,722 (+£246)** |
| **19-31 Jan** | 13 n **£1,682** (-10%) | 21-24 Jan P33 / -26.8% (+16% to +37%); 22-25 Jan P25 / -29.0% (+20% to +41%); 25-28 Jan P29 / -12.4% (-3% to +14%); 29 Jan-1 Feb P29 / -12.4% (-3% to +14%) | 19-31 Jan 11.5% vs STLY 12.0% (gap 0.5 points) | **DSO -10% -> 0%: £1,682 -> about £1,869 (+£187)** |
| **1-17 Feb** | 17 n **£2,450** (-5% min 4, Reyhan 20 Dec) | 5-9 Feb **P20 / -11.5%** (n 5), range -4% to +13% | Cisco Live ExCeL 8-12 Feb: Barking compressed 8-10 / 12 Feb; 9 / 10 Feb £0.4 / £1.4 under F | **DSO -5% -> -2%: £2,450 -> about £2,527 (+£77)** |
| **18-20 Feb** | 168 / 168 / 169 (-5%) | 16-20 Feb **-23.8% vs band (n 14; comp n 1, thin)**, range +12% to +31% | **Barking 30.8 / 30.8 / 29.5% (+24.1 / +23.8 / +22.2 vs STLY): half term + Charli XCX (O2)**; P04 under the 2-BR P50 (182 / 184 / 177) | **DSO -5% -> +5%: £505 -> about £558 (+£53)** (186 / 186 / 187), still under P75 (227 / 226 / 221) |

- **Stated override (unchanged):** positioning supports +16% to +45% on 4-15 Jan; I stop at **+5% DSO on 4-14 / 18 Jan and 0% on 19-31 Jan**, because Barking January is still below STLY (12.0% vs 14.3%; 11.5% vs 12.0%), the 4.0-rated comp prices at £109-£124 / n, and P04's quality line is at the -15% cap. At +5%, 4-7 Jan is about £142 / n room, still just under its range (comp-east).
- **February (compatible, comp-east and market):** -2% on 1-17 Feb and +5% on 18-20 Feb.
- **Min 4 on 1-23 Feb (Reyhan, 20 Dec): P04 has 25 open nights at min 4+ inside two months** (pricelabs M4), above the P04 3-night floor; 12-15 Feb (half-term weekend, comp median £205.67, n 4) cannot sell as a Fri-Mon. **Confirm or revert to min 3** (row 9). market notes 1-27 Mar min 7 on every night (outside the 60-day window; for the min-stay owner).
- `rate_leak_next_30` -19.0% -> -14.1% is PriceLabs lowering `booked_price` on sold nights by £81: **not a gain** (channel §10).

### Unsynced 1455: on sale over both booked windows (t-p04-doublebook, CRITICAL, day 58)

| Stay | channel (07:01:28-07:02:14Z, 2 and 4 search guests) | comp-east targeted 0.15 km (06:57:32-06:57:47Z) | Booked nights it overlaps |
|---|---|---|---|
| 2-5 / 2-4 / 3-5 Jan | £599.41 / £451.77 / £419.64 | £600 / £452 / £420 | 2-3 Jan (Airbnb 27 Dec-4 Jan) |
| **15-18 Jan** | **£543.57** | **£544** | **15, 16, 17 Jan** |
| 14-17 / 15-17 / 16-18 / 17-20 Jan | £542.80 / £402.81 / £404.34 / £539.75 | £543 / £403 / £405 / £540 (+ 16-19 Jan £544) | 15-17 Jan |

- **The two sections agree** (rounding only; conflict 8). Totals identical to 22-26 Dec: 1455 does not follow Smoobu. **The synced 1657 is correctly closed on every stay touching 2-3 and 15-17 Jan.** 1455 also accepts 2-night stays (2-4, 3-5, 15-17, 16-18 Jan) against the 3-night rule, and double-lists open dates (4-7 Jan £561.16 on 1455 vs £421.98 on 1657; 12-15 Jan £545.10 vs £423.51).
- **Checkout: NOT VERIFIED** (not run today; the evidence is search-card availability).
- 1455 has no PriceLabs listing, so PriceLabs cannot close it (pricelabs M5).
- **Fix (row 1):** block **2-4 Jan and 15-18 Jan today** on Airbnb 1455876748739910219 (**the 2-4 Jan stay starts in 6 days**); then block every night booked on 3562176; then unlist 1455 or map it to 3562176 so Barking has one calendar (it keeps its 26 reviews, 4.69).

## 10. P13 Shepherd's Bush: Reyhan deepened 8-9 and 15-31 Jan to -8% and copied it to the twin; 15-18 Jan at P0 for an eleventh day

**Source:** comp-west P13; channel §5; occupancy; market §2-§4; pricelabs H1, H5, M5.
- **Booked to 2 Jan; no booking change.** Next 30 **7/30 = 23.3%** (market 30%), Soft. Pace **-13.2%** (-6 n / -£269.44; STLY incomplete).
- **Reyhan's 26 Dec saves (section 2):** 8-9 Jan -8% min 3 and 15-31 Jan -8% min 3 on 3064856, **copied from parent to 3090701** and the Vrbo copy. 3090701 is a DSO child of 3064856 (pricelabs M5), which is **why the twins are priced identically on 11-25 Jan** (policy: never identical). Engine: 3064856 3-7 Jan -£9 to -£11 a night; twins 3 Jan £149 vs £179.
- **`recommend` is fix-listing on every priced stay (lead -9 points, 13% vs 22% at 60 days).** The one exception, "lower -7%" on 3090701 5-7 Jan (P86), **is rejected**: the same flat is on sale at P29 through 3064856 on that stay, so a cut would only undercut our own twin (comp-west).
- **Stated override (comp-west, conflict 4):** fix-listing means no price move, but the moves below only undo PriceLabs discounts (your direction) and leave every changed stay under or near its quality line on flat same-id comps. Nothing above 0% is proposed in January.
  - **3-7 Jan: hold** (P22 / P67, 9-19% over the lines).
  - **8-9 Jan: -8% -> -5% on 3064856** (152 / 151 -> about 157 / 156) **and -8% -> -6% on 3090701** (182 / 181 -> about 186 / 185). market: SB +8.2 / +5.6 vs STLY; comp-west raises no objection (no call; not sellable alone at min 3).
  - **10-14 Jan: DSO -8% -> -5% on 3064856** (10-13 Jan P25 / -16.0%, 1.2% under the line) **and -8% -> -6% on 3090701**: **+£25** list.
  - **15-20 Jan: 3064856 -8% -> 0%; 3090701 -8% -> -1%**: **+£86** list on 3064856. 15-18 Jan is **P0 / -27.1% for an eleventh day**, 14.3% / 17.2% under the lines; at 0% it is about £186 / n, P17 / -22.6%, still 9.0% under the line.
  - **21-24 Jan: -8% -> -5% on 3064856 and -6% on 3090701** (P14 / -14.1%; at -5% about £183 / n, +3.3% over the 3064856 line): **+£22**.
  - **25-31 Jan: hold at -8%** (25-28 Jan P43, 26-29 Jan P55-P64, 9-31% over the lines). market's revert of 25-31 Jan is not taken (conflict 4).
  - **Break the parent link:** give 3090701 its own DSO rows so the twins stay distinct (row 24, new t-p13-parent-2712).
- **February / March events (market):** half term 15-16 Feb **+5% on both twins** (3064856 181 / 181 -> about 190 / 190; 3090701 175 / 175 -> about 184 / 184; **+£36**; SB +6.4 / +2.0 vs STLY; comp-west: neither twin returned today, cause NOT CHECKED; +5% not contradicted). **20 Feb (England v Italy): +5% on both twins** (3064856 189 -> about 198; 3090701 182 -> about 191; +£18; SB 13.8 vs 11.8, +3.1 vs STLY; gaps £2.6 / £4.8 under F). The twins stay £7 apart. 14 Mar (+£10) is optional and outside the 60-day window.
- **Airbnb Monthly is still 25% on both listings** (seventh day on 3090701): 3-31 Jan **3064856 -£226.55, 3090701 -£236.90 vs policy 20%** (channel §5). One flat: about £230 per 28-night stay; none on the books (row 15).
- **Reviews:** 3090701 4.46 (13), 3064856 4.21 (14); comp median 4.76 (17). `quality_premium` -0.12 / -0.15 (cap).
- **a-p13-base-0312: keep base 270 (seventeenth day).** 10-13 Jan P25 and 15-18 Jan P0 at today's base leave no room for 250.

## 11. P20, P05, P01, P14, P02 / P03 / P07 / P09

**P20 Waterford Court: the new Airbnb stay 17-22 Jan** (occupancy; channel §1; pricelabs C2; comp-east Priority 1; comp-west P20)

| Basis (17-21 Jan, 5 n) | £ | Paid £868.70 as share |
|---|---|---|
| PriceLabs `uncustomized_price` (26 Dec 07:25:20Z): 233 / 230 / 243 / 253 / 253 | £1,212 | 0.717 |
| Smoobu stored at the 26 Dec 06:57Z read (198 / 196 / 207 / 215 / 215) | £1,031 | 0.843 |
| **Smoobu = PriceLabs `price` pushed 26 Dec 07:25:21Z, in force at booking** (196 / 194 / 205 / 214 / 213) | **£1,022** | **0.850 exactly (-£153.30)** |
| Policy expectation (5 n, lead 22: no weekly 15%; the P20 last-minute 15% covers 0-14 days) | £1,022 | 1.000 |
| Today's Airbnb card pattern inside 28 days (0.765) | £781.83 | - |

- **The 15% is unexplained by policy** (`listing_facts.P20.airbnb_discounts_22oct`). It matches one 15% layer and **no hidden 0.9**, where today's P20 cards inside 28 days still read 0.765 (3-6 Jan £493.41, 3-7 Jan £649.47, 22-25 Jan £494.95; channel). Which layer it is: NOT CHECKED (no Airbnb breakdown). **It goes to a-airbnb-rules (row 5): ledger now £6,908.27 confirmed / £9,507.13 incl. estimates; 14 of 15 post-21 Oct Airbnb bookings below policy.** The PriceLabs layers above Smoobu (Reyhan's -8% DSO plus the engine OBA, about -8%) took a further -£190 (pricelabs C2).
- **Against comps:** guest-paid all-in £203.74 / n = **P20 / -18.6% vs the like-for-like 17-22 Jan median £250.40 (n 10), 4.3% under the x0.85 line** (comp-east); comp-west's overlapping 2-night medians give P29-P40 / -16.3% to -16.9%. Both put it at the bottom of its comps (conflict 9). At the policy price it would have been P50 / -6.4%.
- **Net to owner:** £868.70 x 0.845 = £734.05 = **£71.83 per £100 Smoobu** (channel).
- **Closed everywhere?** Smoobu closed; Airbnb closed (17-22 and 16-19 Jan not returned at 07:00:46-07:00:49Z); **PriceLabs still open** (not registered; a-tidy); Booking.com NOT CHECKED.
- **New orphan: 16 Jan** (1 n between the 8-16 Jan check-out and the 17 Jan arrival, min 3, £213): unsellable as set.

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P20 | **3-7 Jan** | £1,053 (-10%, Reyhan 23 Dec 21:02:46Z) | comp-east: **3-6 Jan P30 / -21.8% (n 10), range +8.6% to +27.8%**; comp-west 7.9% under the x0.85 line; market: **CW 3-6 Jan +7.8 / +3.8 / +4.9 / +2.7 vs STLY, 3 Jan compressed** | **Row 11: -10% -> 0%: about £1,170 (+£117)** |
| P20 | **16 Jan (orphan)** | £213, -8%, min 3 | comp-east and market (CW 16 Jan +2.7, aespa O2) | **Row 11: min 3 -> 1 and -8% -> 0% (about £232, +£19)** |
| P20 | **22-23 Jan** | 222 / 226 (-8%) | comp-east 22-25 Jan P20 / -15.7%, range +0.8% to +18.6%; comp-west range -4% to 0%; market: no case either way | **Row 11: -8% -> 0% (about 241 / 246, +£39)** |
| P20 | **24-27 Jan** | -8% | comp-west range -8% to 0% (25-28 Jan P50 / -8.5%; 26-29 Jan on the line); **market drops 27 Jan** (CW -0.5 vs STLY, no compression; Arsenal v Sabah UNVERIFIED) | **Row 11: -8% -> -4% on all four nights (+£35)** (conflict 5) |
| P20 | 28-30 Jan | 0% | comp-east / comp-west P56-P83, 32-37% over the line | hold |
| P20 | status | next 30 **20/30 = 66.7%** vs 28% (Smoobu, sale counted; PriceLabs 53% without it); class Unclassifiable (no STLY); 5.0 (6); Airbnb capacity 6 (day 39); `recommend` raise +21.8% (x0.85 line kept: 6 reviews) | occupancy; comp-east; comp-west | rows 11, 23, 35 |
| P05 | **January after Reyhan's 26 Dec -10%** | 4-9 Jan **£1,995** (6 n); open 21-28 Jan **£2,977** (8 n); 4 Jan `reason` OBA -15% + DSO -10% | comp-central (own cards): **4-12 Jan kept P0 on every stay (-7% to -16%)**; 21-29 Jan P25-P33 / -2% to -7%; every 0% stay inside the **+9.6% quality line** (4.74 (43) vs 4.50 (17)); market SJW 4-9 Jan above STLY on 4, 6-9 Jan, 22-24 Jan below, 25-28 Jan above | **Row 10: 4-9 Jan -10% -> 0% (£1,995 -> £2,216, +£221, exact from the `reason`); 21-24 Jan -10% -> -8% (+£35); 25-28 Jan -10% -> 0% (£1,394 -> about £1,549, +£155)** (conflict 2) |
| P05 | Valentine 13-16 Feb | £1,612 (-2%) | comp-central: **12-16 Feb £417.25 = P0 / -29% kept (n 2), P17 / -3% wider (n 6)**; NL 4 of 4 nights under P50; market SJW 13 / 14 Feb +17.2 / +11.8 vs STLY; **P05 14 Feb £5.3 under F** | **Row 12: -2% -> +10%: about £1,809 (+£197)** |
| P05 | Half term 17-18 Feb | 402 / 401 (-2%) | market: SJW 4-BR +1.9 / +0.4 vs STLY, 6-13% under P50 | **Row 16: -2% -> +3%: about 423 / 422 (+£41)** |
| P05 | 29 Dec gap-blocker | **£1,788** (+300%, min 1; engine -£191); card £1,367.82 (0.765) | kept n 0 | confirm intent (row 17) |
| P05 | Base 580 | +3.8% vs 4-BR P50 £559 (today); next 30 53.3% vs 38% | - | record it (a-reyhan-1312; Base review) |
| P01 | handed back | pushed 26 Dec 07:01:15Z and 27 Dec 06:58:05Z with no save | policy | off the agenda |
| P14 | all nights | **Smoobu £536 = PriceLabs on every open night (61 in Smoobu, 60 of 60 in the PriceLabs window)**; 0% booked next 7 / 30 / 60; 26 Dec and tonight unsold; only bookable searched stay 11-15 Jan = P100 / +118% vs kept (£246, n 4) | occupancy; pricelabs M1, M2; comp-central | **numbers only; confirm or revert the £536 (row 7)** |
| P02 / P03 / P07 | blocked | P02 1-BR below P25 on 28 Dec-10 Jan (-24% to -34% vs P50); P03 below the 3-BR P25 on 56 of 60 dates (n 28, indicative); P07 1-BR band £161-£230.75 | intentional blocks | numbers only; **P02 Vrbo copy push on, last push 24 Feb 2026 (306 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5); comps 49956451 / 52679401 / 1501211872839579235 unpriced | numbers only | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H4, M4; channel §4, §11; market §1, §3-§4; comp-central EW.

**EW13 did not sell on 26 or 27 Dec (Smoobu 06:56Z).** 26 Dec lapsed unsold (£228 after the fact, min 2). **Tonight £232, min 2, open; the run is 27-28 Dec (2 n, room £502) before the 29 Dec arrival.** It sells only as 27-29 Dec (card £401.60 room at lead 0, 0.800). **28 Dec is unsellable as an arrival (min 2, one night to the 29 Dec check-in): the min 1 asked since 22 Dec is still not applied (sixth day).**
- Next 30: EW13 **27/30 = 90.0%**, EW19 **29/30 = 96.7%** (Compressed by class), both on long stays sold at 0.68, not short-stay demand (occupancy). **EW19's 52-night stay arrives 31 Dec (in 4 days) and EW13's 35-night stay 4 Jan (in 8).**
- Market: N1 1-BR tonight 64.5% (-14.3 vs STLY); 28 Dec-1 Jan 72.5% (-1.3); **February 18.9% (-11.9 vs STLY)**, the weakest cell.

**Long stays: the 0.68 leak is unchanged** (channel §4)

| Flat | Stay (Smoobu) | Room | Per night | Paid / 18 Dec reference | Gap vs policy 0.80 |
|---|---|---|---|---|---|
| **EW13** | 4 Jan-8 Feb, 35 n (arrives in 8 days) | £4,251.36 | £121.47 | **0.6800 of £6,252** | **-£750.24, exact** |
| **EW19** | 31 Dec-21 Feb, 52 n (arrives in 4 days) | £6,704.80 | £128.94 | 0.68 (estimate) | -£1,183.20, estimate |

- Both payouts are fixed. Short EW cards: 0.720 at lead 1-28 (hidden 0.9 x Special offer 20%), 0.800 at lead 0.
- **EW13 3-4 Jan (min 1): Smoobu £200 (was £199), card room part 0.72 x £200 = £144.00: £6.00 under the £150 floor** (yesterday £6.72).

**28 Dec (conflict 7): hold the price, set min 1.**
- **comp-central:** `recommend(0.57, 0.67)` fix-listing on 27-29 Dec at both adult counts; **28 Dec min 2 -> 1 at today's £270, no price change** (est. 1-night card £344.40 vs wider median £337, n 6, +2%); yesterday's -2% undo (+£45) **withdrawn**.
- **market:** hold 28 Dec £270 (over F and over the 1-BR P75 £249; N1 -1.8 vs STLY).
- **Call: 28 Dec min 2 -> 1, price held at £270.** The two sections agree; it is the last day the change can matter (the night is tomorrow). Tonight (27 Dec): hold.
- **EW19 30 Dec £338 min 1: hold** (wider P83 / +26%, n 6; one-night orphan; cleaning-led).
- **EW13 3 Jan: DSO +20% -> +26% (£200 -> about £210), the smallest step that puts the card's room part over the £150 floor (£151.20; +£10 list).** `recommend(0.87, 0.37, P95-P100)` raise +5% (comp-central). The floor itself (150 -> 165) stays in row 21.

**EW13 February (conflict 7):** Reyhan's -3% on 8-28 Feb is still live (21 Dec 11:15:55Z).
- comp-central: 8-11 Feb P27 / -24% kept, P50 / -0% wider; 12-16 Feb P30 / -24%; half term 15-18 Feb P25 / -25%, P55 / +5% wider; `recommend(0.67, 0.28)` raise +10% on the mixed set, not carried by the 1-bed evidence (NL P75-P90 on 15 of 15 nights).
- market: N1 February -11.9 vs STLY; "do not raise on event grounds" (13-20 Feb). Undoing a PriceLabs cut to 0% is not an event raise, so market does not contradict it.
- **Call: revert to 0% only: 8-22 Feb, 15 open nights, £3,261 -> about £3,362 (+£101).** +10% is not taken.

**Recommended setup (rows 6 and 21, a-reyhan-2112 / a-eaglewharf-0212, day 26)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 25-29 Dec price | -10% min 2 (Reyhan 25 Dec 12:27:55Z) | **hold (recognised; no further cut, no raise)** | market: 28 Dec over P75, N1 below STLY; comp-central fix-listing |
| 2 | EW13 28 Dec | -10% min 2 (one-night run before 29 Dec, £270) | **min 1; price hold** | comp-central est. £344.40 vs wider £337 (n 6) |
| 3 | EW13 3 Jan | +20% min 1 (£200; card room £144.00) | **+26% (about £210)** | comp-central raise +5%; floor |
| 4 | EW13 8-28 Feb | -3% (Reyhan 21 Dec) | **0%** | comp-central P25-P30 kept |
| 5 | Minimum price | 150 (Reyhan 16 Dec) | **165** on both (confirm or revert) | lowest open EW night is £200; the floor never protects the card |
| 6 | 20% Special offer | on (both) | **End** on short stays (your call; visible discount) | every short EW card 0.720; EW13 3-4 Jan card under the floor |
| 7 | Hidden Airbnb layers | 0.9 on short stays; extra 15% on 28+ night stays (0.68) | **Remove** (row 5) | channel §3-§4 |
| 8 | Occupancy profile / recency | recency on; OBA -5%; orphan -20% on 3 Jan (26 Dec `reason`) | **recency off; Orphan factor off; OBA Market Driven** (row 18) | comp-central `reason` (26 Dec) |
| 9 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

**`base_price` changed on no listing; min, max and sync did not change either** (`listings.csv` 26 vs 27 Dec). PriceLabs recommended base moved only on **EW13 (292 -> 301) and EW19 (308 -> 307)** (pricelabs).
- Base vs bedroom-matched P50 uses **today's `market.csv`** (market §1; P50 moved -£4 to +£1). The open-night average vs P50 is pricelabs M3 (28 Dec-26 Jan, on the 26 Dec P50, carried).

| Ref | Base / PL rec | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 199 | next 30 36.7% vs 19%; **+14.3% vs 2-BR P50 £175**; open average £124.35, -28.9% vs P50; January P20-P33 vs comps; 4-18 Jan 12 of 12 nights under market P25 | **Confirm 200 and record, or revert to 220.** The levers are the DSOs and the OBA (rows 9, 18) |
| **P05** | **580** / 546 | next 30 53.3% vs 38%; q +0.096; **+3.8% vs 4-BR P50 £559**; first stay made at 580 (29 Apr-8 May) | **Hold 580 and record it** (a-reyhan-1312). The rec 546 cut is not supported: at -10% the comps sit kept P0 / -7% to -16% and every 0% stay is inside the +9.6% line. The levers are Reyhan's -10% and the OBA -15% (rows 10, 18) |
| P06 | 357 / 357 | reopening unconfirmed; **-14.6% vs today's P50 £418**; open average £235.80, -43.7% vs the 26 Dec P50 (after the +£450 engine rise) | **Hold** (numbers only; the floor is part of the a-p06-reopen-0912 decision) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 277 | 23.3% vs 34% (next 60 21.7% vs 27%); **+1.1% vs P50 £283**; open average £155.96, -45.3% vs P50; January `recommend` fix-listing | **Hold 286**; the rec 277 cut is not supported (fix-listing = no price move) |
| P12 | 299 / 290 | **+45.1% vs 2-BR P50 £206**; continuing 30.0% vs 33%; open average £192.24 (-6.2%) | **Hold; handback decision first** |
| **P13** | **270** / 250 (3064856), 254 (3090701) | 23.3% vs 30%; **+26.2% vs P50 £214**; open average £159.04 / £168.62, -25.3% / -20.8%; January P0-P86 | **Keep 270 and record it (seventeenth day). 250 not supported** |
| P14 | **565 / min 536** / rec 524 | 0% vs 27%; 60 of 60 at the minimum (special setup) | **Numbers only** |
| P20 | 330 (your 350) / 335 | 66.7% vs 28% (sale counted); **+31.5% vs P50 £251**; open average £208.50, -17.3% vs P50 (with Reyhan's cuts and the OBA); January P20-P83 | **Conflict: confirm 350 or record 330.** The January levers are the DSOs and the OBA (rows 11, 18) |
| Scott Ellis | 450 / 450 | **+16.0% vs 3-BR P50 £388**; next 30 **20.0% vs 34%** after the cancellation; 2-25 Jan 24 of 24 nights between P25 and P50 at OBA -20% | **Hold 450; record it.** No base cut: the engine already cut the open run by £2,064 and the comps read fix-listing (section 6) |
| Eagle Wharf 13 | 295 / **301** | +70.5% vs 1-BR P50 £173; next 30 90.0% (long stay); 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / **307** | +70.5% vs P50 £173; next 30 96.7% (long stay) | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **SEG January (one call).**
   - comp-central: hold today's live prices, no further cut, **no added offer**, no DSO; 2 Jan min 2 -> 1; 24 Jan-16 Feb +5% (+£605) withdrawn.
   - channel: "Special offer 20%: keep or end" (no recommendation); pricelabs: "review the 3-23 Jan prices the engine just cut", numbers only.
   - **Call: hold every price, keep the existing 20% offer on 2-23 Jan (no new or deeper discount), 2 Jan min 1; the +£605 is withdrawn (row 4).** The sizing rule reads fix-listing on every stay, which supports no move either way; ending the offer is a +25% card move (3-7 Jan about +18% over the kept median, estimate) that the rule does not support six days before the first open arrival. channel's open question is answered by the same reading.
2. **P05 January (one call per range).** comp-central: 4-9 Jan 0% (+£221, exact from the `reason`), 24-28 Jan 0% (+£196), 21-23 Jan -8% (+£27): about +£444. market: 4-9 and 25-28 Jan 0% (about +£377), hold 22-24 Jan (-11.5 / -6.4 / -8.6 vs STLY), 21 Jan optional.
   - **4-9 Jan -10% -> 0% (+£221):** both agree; comp-central's figure is exact.
   - **25-28 Jan -10% -> 0% (+£155, market's figure on 25-28 Jan):** both agree.
   - **21-24 Jan -10% -> -8% (+£27 on 21-23 Jan, +£8 on 24 Jan):** this undoes only Reyhan's 26 Dec deepening and returns to the level both sections accepted yesterday. comp-central's 24 Jan at 0% is not taken because market reads 24 Jan -8.6 vs STLY, and its 21-23 Jan -8% sits inside market's "hold" band (a 2-point step on nights the comps price at P33 / -2% to -4%).
   - **Total about +£411 list (row 10).** The 21 Jan raise to 0% (market, optional) is not taken.
   - Valentine 13-16 Feb +10% (+£197) agreed (row 12); 17-18 Feb +3% (+£41, market; row 16).
3. **P11 3-14 Jan (one call per range).** comp-central: 3-7 and 10-14 Jan back to -5% (+£41 / +£39), 8-9 Jan confirm or revert (+£18 at -5%), February 7-16 -2% -> +3% (+£100). market: 10-13 Jan -10% -> 0% (+£63, Masters snooker), hold 14 Jan; 3-9 Jan not supported on occupancy.
   - **3-7 Jan -5% (+£41); 8-9 Jan -5% (+£18); 10-14 Jan -5% (+£39), not 0%; February +3% (+£100) (row 13).**
   - Why: `recommend` is fix-listing on every January stay, which supports no move in either direction; the 25 Dec cuts are moves, so they go back to the pre-save -5%. market's 0% on 10-13 Jan would be a raise past the pre-save setting while P11 is 10.7 points behind its market. The Masters compression (12 Jan £14.1 under F) and the 12-of-12-under-P25 reading are why the revert is safe. The below-STLY reading on 3-9 Jan is why it stays "confirm or revert" for you.
4. **P13 January (twins distinct).** comp-west: 15-20 Jan 0% / -1%, 10-14 Jan -5% / -6%, 21-24 Jan -5%, 25-31 Jan hold (EV about £27). market: 8-9 and 15-31 Jan back to -5% / -6% (about +£174 list).
   - **Call: comp-west's set, plus market's 8-9 Jan: 8-9 Jan -5% / -6%; 10-14 Jan -5% / -6%; 15-20 Jan 0% / -1%; 21-24 Jan -5% / -6%; 25-31 Jan hold at -8% (row 14).**
   - Why: the sizing rule is the comp positioning, and comp-west prices 25-31 Jan at P43-P64, 9-31% over the quality lines: a revert there is not supported, whatever STLY says (absolute occupancy 13%). On 15-20 Jan comp-west goes further than market because 15-18 Jan has been P0 for eleven days and is 14-17% under the lines. On 8-9 Jan comp-west makes no call (not sellable alone) and market's STLY reading (+8.2 / +5.6) supports undoing the cut. 3090701 is always one point lower, so the twins are never identical.
5. **P20 January.** comp-west: 3-7 Jan 0%, 22-23 Jan 0%, 24-27 Jan -4% (EV £75). comp-east: 3-7 Jan 0% (+£117), 16 Jan min 1 and 0% (+£19), 22-23 Jan 0% (+£39), 24-26 Jan -4% (+£26), 27 Jan 0% (+£18): about £200 list / £81 EV. market: 3-6 Jan 0% (+£94), 16 Jan 0% (+£19), 27 Jan dropped (CW -0.5 vs STLY, no compression); 7 and 22-23 Jan "no case, comp decides".
   - **Call: 3-7 Jan 0% (+£117), 16 Jan min 3 -> 1 and 0% (+£19), 22-23 Jan 0% (+£39), 24-27 Jan -4% (+£35): list about +£210 (row 11).**
   - Why: all three agree on 3-6 Jan; 7 Jan and 22-23 Jan are left to the comps by market, and both comp sections take them. 16 Jan: comp-east and market agree, and the orphan cannot sell at min 3. **27 Jan takes comp-west's -4%, not comp-east's 0%:** the extra step rested on the Genomics / Arsenal v Sabah event, and market withdrew the compression reading today (Sabah UNVERIFIED).
6. **P12 continuing.** comp-east: 6-9 Jan -10% -> 0% (+£89), 10-14 Jan -10% -> -5% minimum (+£50), hold from 15 Jan; tonight's +15% not supported (P88, band n 1). Handback-aware: nothing.
   - **Handback-aware: nothing; Reyhan's 24-26 Dec P12 saves go to you as confirm or revert (row 2).** If you confirm P12 continues, comp-east's list applies (row 22): the sizing rule is the comp positioning (`recommend` 30 d raise +5%).
7. **EW13.** comp-central: 28 Dec min 2 -> 1 at £270 (yesterday's -2% undo withdrawn); 3 Jan DSO +20% -> +26% (+£10); 8-22 Feb -3% -> 0% (+£101). market: hold 28 Dec £270; no event raise in February (N1 -10 to -15 vs STLY). **Adopted (row 6):** no section contradicts; market's February caution is about event premiums, and 0% only undoes a PriceLabs cut.
8. **1455 (P04 unsynced copy):** channel £599.41 / £451.77 / £419.64 and £543.57 / £542.80 / £402.81 / £404.34 / £539.75 vs comp-east £600 / £452 / £420 and £544 / £543 / £403 / £405 / £540 (+ 16-19 Jan £544). **Same stays, same prices (rounding only): they agree.** Critical, day 58 (row 1).
9. **P20 paid ratio and position.** 0.850 of £1,022 (pricelabs, channel, comp-east, occupancy) vs 0.843 of £1,031 (comp-west, 26 Dec file). **0.850 is used:** £1,022 was the price in force (pushed 07:25:21Z, before the booking on either clock reading) and Smoobu still holds it. Comp position: comp-east P20 / -18.6% on the like-for-like 17-22 Jan stay (n 10) is used; comp-west's P29-P40 on overlapping 2-night stays says the same thing (bottom of the comps, under the line).
10. **P05 21-28 Jan open total.** pricelabs H1 "£2,800 -> £2,777"; comp-central "£2,977". The nightly prices in market §2 (403 / 403 / 410 / 367 / 360 / 333 / 344 / 357) sum to **£2,977**, which is used.
11. **SEG open price.** channel 3-23 Jan £5,429 (21 n); occupancy / comp-central 2-25 Jan £6,265 (24 n). Same read, different ranges: both are right.
12. **P14 open nights at £536.** occupancy 61 (all open nights in the Smoobu pull) vs pricelabs 60 of 60 (the 28 Dec-25 Feb file). Both are right on their windows.
13. **`rate_leak_next_30`.** kpi_pack P04 -19.0% -> -14.1%, P05 -13.0% -> -10.7%, P20 -31.3% -> -28.5% are PriceLabs lowering `booked_price` on sold nights (-£81 / -£292 / -£145); P06 -31.7% -> -44.6% is the late registration of 13-21 Jan (channel §10). **Not gains or losses.**

## Executive summary

1. **Scott Ellis lost its 21-night January stay the morning it sold New Year (new, critical).**
   - **Booking.com 3-24 Jan (21 n, £3,828.68 room) cancelled 26 Dec 09:56:58Z, 8 days before arrival.** Next 30 fell from 24/30 to **6/30 = 20.0%** (vs NW8 34%). 2-23 Jan is open again at **£6,265 for 2-25 Jan** after the engine cut it from £8,329 (OBA +9% -> -20%). Cancellation fee or payout: NOT CHECKED, please read it in the extranet.
   - **New Year sold on Booking.com, 29 Dec-2 Jan, at £401.44 / n = 0.713 of Smoobu** (about 0.620 of Standard, estimate), netting £60.63 per £100, the same as the Airbnb card (£60.84). The NYE price question (t-scott-ellis-2011) is closed as moot.
   - **Call: hold every SEG price, no new cut or offer, 2 Jan min 1; the 24 Jan-16 Feb raise is withdrawn** (comps read fix-listing: 24 of 24 nights between the NL P25 and P50).
2. **The unsynced Barking copy 1455 still sells over two paid stays:** 2-3 Jan and 15-17 Jan, same totals as 22-26 Dec (channel and comp-east agree). Block 2-4 and 15-18 Jan on 1455 today (critical, day 58; the 2-4 Jan stay starts in 6 days).
3. **P20 sold 17-22 Jan on Airbnb at exactly 0.850 of our £1,022 (-£153.30), a 15% that no policy discount explains** (5 nights, lead 22). The ledger of hidden Airbnb layers is now **£6,908.27 confirmed (14 of 15 bookings)**. PriceLabs has not registered the stay, and 16 Jan is a new unsellable orphan. Read this booking's breakdown first (a-airbnb-rules, day 59).
4. **Reyhan deepened the cuts the comps reject (11 entries, 26 Dec, one IP address on one login):** P05 4-9 Jan -8% -> -10% (-£173 incl. engine) and 12-31 Jan -10%; P13 8-9 and 15-31 Jan -8%, copied to the twin, so the twins are identical on 11-25 Jan. Confirm or revert under **a-reyhan-2712**: P05 back to 0% / -8% / 0% (+£411 list); P13 to comp-west's distinct set.
5. **Decisions still open:** P12 handback (day 24; re-priced tonight +15% min 1); P06 reopening (day 19; PriceLabs now has 13-21 Jan and the engine lifted the open nights by £450, none at the floor); both P13 Monthly 25% -> 20%; EW13 28 Dec min 1 (tomorrow night).
6. **PriceLabs refresh:** P12 and P06 missed the 26 Dec job (31h30m), SEG's cancellation waited about 21 h, and P20's sale is still not in PriceLabs. Ask PriceLabs support (row 8).
7. **The comps still reject the PriceLabs discounts.** List, today's prices: **P04 January +£246 / +£187** and February +£77 / +£53; **P05 January +£411** and Valentine +£197; **P20 +£210**; P11 3-14 Jan +£98 and February +£100; EW13 February +£101 and 3 Jan +£10; P13 January (twins distinct); half term P05 17-18 Feb and P13 15-16 / 20 Feb.

**Last 30 nights (27 Nov-26 Dec, 14 units with Smoobu history):** occupancy **33.8%**, ADR **£230.21**, RevPAR **£77.83**, revenue **£32,690.45**, **142 nights** (kpi_pack `portfolio_last30`; 26 Dec: 146 / £33,150.78 / 34.8% / £227.06 / £78.93).
- **Reconciliation (occupancy): window roll only.**
  - **26 Nov out: 8 n / £1,670.95** (P01 £152.13, P04 £150.99, P05 £621.47, P06 £201.96, P09 £102.71, P11 £140.34, P13 £127.08, P20 £174.27).
  - **26 Dec in: 4 n / £1,210.61** (P04 £115.00, P05 £646.85, P11 £280.61, P13 £168.15).
  - 146 - 8 + 4 = 142; £33,150.78 - £1,670.95 + £1,210.61 = £32,690.44 (pack £32,690.45, 1p rounding).
  - Lapsed unsold 26 Dec: P06 £293, P14 £536 (continuing P12 £262; unmapped EW13 £228).
- **Last 365 (27 Dec 2025-26 Dec 2026): 2,324 n, £440,060.80**, occupancy 49.0%, ADR £189.35, RevPAR £92.74 (26 Dec: 2,324 / £439,721.83 / 49.0% / £189.21 / £92.67).
  - 26 Dec 2025 out: 3 n / £756.64. 26 Dec 2026 in (excl. P04, null in the pack): 3 n / £1,095.61.
  - 2,324 - 3 + 3 = 2,324; £439,721.83 - £756.64 + £1,095.61 = £440,060.80 (exact).

**Next 30 (27 Dec-25 Jan), handback-aware: 77/210 = 36.7%, £18,422.19; ADR £239.25, RevPAR £87.72** (26 Dec: 76/209 = 36.4%, £18,764.09).
- 76 - 4 (26 Dec booked rolled out) + 5 (P20 sale) = 77; 209 - 6 + 7 = 210; £18,764.09 - £1,210.61 + £868.70 = £18,422.18 (1p rounding).
- **Continuing: 86/240 = 35.8%, £20,275.26** (26 Dec 85/239 = 35.6%).

**Next 60 (27 Dec-24 Feb), handback-aware: 99/395 = 25.1%, £23,039.54; ADR £232.72, RevPAR £58.33** (26 Dec: 98/395 = 24.8%).
- 98 - 4 + 5 = 99; 395 - 6 + 6 = 395.
- **Continuing: 108/455 = 23.7%, £24,892.61** (26 Dec 107/455 = 23.5%).
- **SEG is unmapped and not in these totals: SEG next 30 fell 24/30 -> 6/30 = 20.0% (£5,009.48 -> £2,392.94).**

**Pickup since 26 Dec (mapped): +1 booking / +5 n / +£868.70 room, no mapped cancellation:** P20 Airbnb 17-22 Jan (made 26 Dec, lead 22). `total_gbp` is room only; cleaning (£150) is on top.
- **Unmapped:** SEG Booking.com 29 Dec-2 Jan (+4 n, £1,605.74 room = £401.44 / n, made 26 Dec 08:00 Smoobu) and **SEG Booking.com 3-24 Jan CANCELLED (-21 n, -£3,828.68 room, cancelled 26 Dec 09:56:58Z; Smoobu `modifiedAt` 10:56:57 Smoobu clock)**. Net SEG -17 n / -£2,222.94.
- **7 days (made 21-27 Dec, mapped): 5 bookings / 31 n / £6,840.04** (P04 1 / 3 / £286.87; P05 1 / 9 / £3,819.12; P06 1 / 8 / £1,030.88; P11 1 / 6 / £834.47; P20 1 / 5 / £868.70), = kpi_pack `pickup_7d`. No mapped cancellation in the window.

## What changed since 26 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged today

**Method (unchanged, occupancy):**
- Stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33.
- Room `total_gbp` from `data/snapshots/2026-12-27/reservations.csv`, joined to the 27 Dec Smoobu pull.
- Cumulative. Handback-aware counts only nights up to each unit's policy handback date.

| Group | Net since the rise (27 Dec) | 26 Dec |
|---|---|---|
| **Raised group, continuing** | **+105 n / +£25,476.45** | same |
| **Raised group, handback-aware** | **+95 n / +£23,434.35** | same |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 42 n / £8,986.55) | +53 n / +£14,447.80 (unchanged) | same |
| Raised, like-for-like, continuing | +63 n / +£16,489.90 (unchanged) | same |
| Unraised (P02, P08, P10, P14, P20) | **+75 n / +£13,568.27** (P20 +66 / +£12,366.67, P08 +9 / +£1,201.60) | +70 n / +£12,699.57 |
| P04 (comparison) | +63 n / +£7,725.28 | same |
| P13 (comparison) | +31 n / +£4,992.51 | same |
| **Change since 26 Dec** | **raised group none; unraised +5 n / +£868.70 (the P20 sale)** | - |

| Ref | Net since 18 Oct (27 Dec) | Change vs 26 Dec |
|---|---|---|
| P01 | 0 / £0 | none; handed back after 20 Dec |
| P05 | +36 / +£12,400.07 | none |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | -3 / -£244.70 | none (handed back) |
| P11 | +3 / -£693.08 | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Reading: hold the bases.** No raised unit booked or cancelled today; most of the raised-group gain still sits on P05 and reopened P06 nights, and P11's net £ is still negative.
- **Context only (occupancy; 69 days each, by `booked_on`, current status):** raised group made 46 bookings / 213 n / £47,065.26 on 19 Oct-26 Dec (32 / 154 n / £34,507.69 still confirmed), vs 93 / 525 n / £113,374.99 on 11 Aug-18 Oct (70 / 382 n / £86,000.50). Not handback-aware and different seasons, so this does not isolate the price rise.

### Per property
| Ref | Change since 26 Dec |
|---|---|
| P01 | Handed back; pushed 26 Dec 07:01:15Z and 27 Dec 06:58:05Z with no save |
| P02 | Intentional block; nightly push 27 Dec 00:11:54Z (24h00m10s, 10 s over); engine 11 Jan 135 -> 123, 26 Jan 155 -> 140; **Vrbo copy last push 24 Feb 2026 (306 days)** |
| P03 | Intentional block; Channex push 05:16:47Z (no save); engine -£100 (11 Jan 238 -> 216); below the 3-BR P25 on 56 of 60 dates (n 28, indicative) |
| P04 | No save since 20 Dec; engine 4-10 Jan -£6 to -£9 a night; 4-18 Jan 12 of 12 nights under market P25; **1455 still on sale over booked 2-3 Jan and 15-17 Jan (day 58)**; next 30 36.7% (roll) |
| P05 | **Reyhan 4-9 Jan -8% -> -10% and 12-31 Jan -10% (26 Dec 19:56:35-19:56:41Z)**; 4-9 Jan £2,168 -> £1,995; engine -£306 elsewhere (29 Dec blocker £1,979 -> £1,788; 10 Jan £402 -> £341); next 30 53.3% (roll) |
| P06 | **PriceLabs registered 13-21 Jan (26 Dec 19:57:24Z)**; engine raised 19 open nights £4,015 -> £4,465, 0 at £200; missed the 26 Dec job (31h29m59s); Reyhan 26 Dec +15% min 1 (lapsed); next 30 53.3% |
| P07 | Intentional block; pushed 27 Dec 06:57:47Z; numbers only |
| P08 | Handed back; pushed 27 Dec 06:38:57Z |
| P09 | Handed back; pushed 27 Dec 06:58:11Z; three comps unpriced |
| P10 | Handed back; pushed 27 Dec 06:58:01Z |
| P11 | No save; 3-14 Jan still -10% (£1,765 open); 30-31 Jan still min 3; next 30 23.3%, pace -49.9% |
| P12 | Day 24; **Reyhan 27 Dec +15% min 1 (19:55:46Z), £336 tonight, unsold**; missed the 26 Dec job (31h30m12s); 26 Dec lapsed (£262); 51 open nights £10,348 |
| P13 | **Reyhan 8-9 and 15-31 Jan -8% min 3, copied to 3090701 and the Vrbo copy: twins identical on 11-25 Jan**; engine 3064856 -£77 / 3090701 -£50; 15-18 Jan P0 eleventh day; Monthly 25% on both (seventh day on 3090701) |
| P14 | **Smoobu now £536 on every open night (= PriceLabs)**; pushed 27 Dec 06:52:31Z; 26 Dec and tonight unsold |
| P15 | Not connected (t-unmapped); comp 1528442618668335413 unpriced 11 of 11 |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £152-£214 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | **Sold 17-22 Jan on Airbnb at 0.850 of £1,022 (-£153.30)**; not registered in PriceLabs; **new orphan 16 Jan**; 26 Dec block passed (DSO lapsed); next 30 66.7% (Smoobu) |
| Scott Ellis | **New Year sold on Booking.com (£401.44 / n, 0.713); 3-24 Jan Booking.com stay cancelled (-21 n, -£3,828.68)**; 2-25 Jan reopened at £6,265 (engine -£2,064, OBA -20%); next 30 20.0%; offer day 36 |
| Eagle Wharf 13 | 26 Dec lapsed unsold; tonight £232 open (min 2); **28 Dec still min 2 (sixth day)**; 3-4 Jan card room £144.00 (< floor by £6.00); rec base 292 -> 301; next 30 90.0% |
| Eagle Wharf 19 | Pushed 27 Dec 06:31:54Z (first in the job); 30 Dec £338 (min 1); rec base 308 -> 307; next 30 96.7%; 52-night stay arrives 31 Dec |

### Open plan items: status today
| Item | Status 27 Dec (evidence) |
|---|---|
| t-p04-doublebook | **Not fixed, day 58:** 1455 on sale over booked 2-3 Jan and 15-17 Jan, same totals (channel and comp-east agree) |
| a-p12-handback-0412 | **Day 24, undecided; re-priced tonight by hand** (+15% min 1); 51 open nights £10,348 |
| a-p06-reopen-0912 | **Day 19, unconfirmed;** PriceLabs now has 13-21 Jan; open nights £4,465, 0 at the floor |
| **t-seg-cancel-2712 (new)** | **SEG 3-24 Jan cancelled; hold prices, no new offer, 2 Jan min 1; fee / payout NOT CHECKED** |
| a-airbnb-rules | **Day 59;** P20 17-22 Jan at 0.850 added; ledger £6,908.27 / £9,507.13; 14 of 15 |
| **a-reyhan-2712 (new)** | **11 entries on 26 Dec (P05, P13, P12, P06); one IP address on one login** |
| a-reyhan-2312 | P14 £536 now in Smoobu (check done; confirmation yours); P11 3-14 Jan -10% still live; login question open |
| a-reyhan-2112 / a-eaglewharf-0212 | **Not applied (sixth day / day 26):** EW13 28 Dec min 1, 3 Jan +26%, February 0%, floor 165; P11 30-31 Jan min |
| **t-scott-ellis-2011** | **Closed today (done, moot):** NYE sold on Booking.com on 26 Dec before any change, £401.44 / n, net equal to the Airbnb card; the January offer question moves to t-seg-cancel-2712 |
| **t-seg-bcom-1812** | **Closed today (done, moot):** the 29 Dec-2 Jan test stay sold on Booking.com, and two Booking.com reservations (10 and 26 Dec) show Scott Ellis is bookable there; rate-plan restrictions stay under t-seg-bcom-1112 |
| a-reyhan-2011 | **SEG part withdrawn** (+£605 no longer supported after the cancellation); P05 / P20 February -2% and P20 min 180 carried |
| a-p20-dec-0212 / a-reyhan-1912 | **Re-sized:** 16-21 Jan part moot (sold at the cut); 3-7 Jan 0%, 16 Jan 0% + min 1, 22-23 Jan 0%, 24-27 Jan -4% (+£210 list) |
| a-reyhan-2012 / a-reyhan-1612 | **Not reverted and deepened on 26 Dec** (P05 -10%, P13 -8%) |
| a-discount-cut | **No cut removed; deeper cuts on P05 and P13** |
| t-pl-push-1811 | **Day 40: 16/19 on the interval; P12 / P06 31h30m; SEG refresh not pushed for about 21 h** |
| t-pl-1819dec-0412 | OBA still -15% on P05 and about -8% to -10% on P20; SEG OBA now -20% (reacting to the cancellation); recency question on SEG now prevention only |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (seventh day on 3090701) |
| **t-p13-parent-2712 (new)** | 3090701 inherits 3064856's DSOs ("copied from parent"): twins identical on 11-25 Jan |
| t-feb-compression-2312 | **Not applied (fifth day)** |
| t-gapfill-2012 | Not applied; **new: P20 16 Jan (orphan), SEG 2 Jan now the start of the reopened run**; P12 27 Dec min 1 (applied, by Reyhan's save) |
| a-p12-hold | 6-9 Jan 0% (+£89); **10-14 Jan now -5% minimum (+£50)** after an engine +£21 |
| a-tidy | **P06 13-20 Jan in PriceLabs (fixed); P14 PriceLabs = Smoobu (fixed)**; new: P20 17-21 Jan sold but open in PriceLabs; stale SEG snapshot |

- **Closed today: 2.** **t-scott-ellis-2011** (done: the NYE question is moot, the nights sold on Booking.com at the stored price before any change) and **t-seg-bcom-1812** (done: the stay it was to test sold on Booking.com, so Scott Ellis is bookable there). Both are closed on today's data only.
- **New today: 3**, none in the 196 used ids: **t-seg-cancel-2712** (critical), **a-reyhan-2712** (high), **t-p13-parent-2712** (high). The P20 0.850 goes to **a-airbnb-rules**; the P20 orphan to **t-gapfill-2012**; the P12 / P06 skipped job to **t-pl-push-1811**. No done, dismissed or dropped id was reused.
- **Open: 65** (64 - 2 + 3).

## Actions - 2026-12-27

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (the double booking, P12, P06, the SEG cancellation, hidden layers, EW13 tomorrow night, Reyhan's saves, the push job). The rest follow by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 27 Dec, handback-aware). These are upper bounds; elasticity is not measured.
- **Channel factors** (channel §3, §8; comp-west 22 of 22 card fits):
  - Airbnb **0.765** with the night at lead 1-28 (to 24 Jan) and **0.900** at lead 29+ (from 25 Jan);
  - Scott Ellis and Eagle Wharf **0.720**;
  - **P11 (Booking.com only) 0.844** (the 1-7 Feb booking);
  - P04 sells on both channels, so it gets the booked share only.
- **Booked shares** (occupancy 27 Dec):
  - next 30: P04 0.367, P05 0.533, P11 0.233, P13 0.233, P20 0.667, Scott Ellis 0.200, EW13 0.900;
  - next 60: P04 0.183, P05 0.417, P11 0.217, P13 0.117, P20 0.450, Scott Ellis 0.100, EW13 0.667.

**Bounds** (`listings.csv` 27 Dec): P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; **P14 £536-2,000**; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 21 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P04 | **t-p04-doublebook (critical, day 58): block 2-4 Jan and 15-18 Jan on 1455 today** (the 2-4 Jan stay starts in 6 days), then every night booked on 3562176, then unlist 1455 (or block every night) and map it to 3562176. Its 2-night stays break the 3-night rule. | Airbnb host > listing 1455876748739910219 > Calendar | **channel: 2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64 and 15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan £543.57 / £542.80 / £402.81 / £404.34 / £539.75 (07:01:28-07:02:14Z); comp-east: the same stays at £600 / £452 / £420 and £544 / £543 / £403 / £405 / £540 (06:57:32-06:57:47Z)** (conflict 8); Smoobu booked 27 Dec-4 Jan and 15-18 Jan; checkout not run | Not quantified (exposure: relocation on two booked, paid stays) | Corentin | 2026-12-27 |
| 2 | P12 | **a-p12-handback-0412 (critical, day 24) + a-reyhan-2712 (P12 part): decide today.** (A) Handed back: revert Reyhan's 2-9 Jan -10% (24 Dec), 10-14 Jan -10% (25 Dec) and 27 Dec +15% min 1 (26 Dec; moot after tonight); block 2699998 except the booked 28 Dec-6 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; Sync off on 2699998 and `_386e…`. (B) Continuing: update `policy.json handbacks.P12`, then row 22. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs 2699998 / `_386e…` > DSO / Sync; `policy.json` | pricelabs log: **27 Dec +15% min 1 (26 Dec 19:55:46Z), £262 -> £336, unsold at 07:00Z**; comp-east: market P88 tonight (Mile End 60.2%, -22.1 vs STLY), bookable on 12 of 19 stays; occupancy continuing pace -42.0% | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 to next 30 | Corentin | 2026-12-27 |
| 3 | P06 | **a-p06-reopen-0912 (critical, day 19): confirm or revert the reopening.** (A) Confirm: record in `policy.json intentional_blocks` that P06 is blocked from 31 Jan 2027 only; **state a guest-paid floor for 4-12 and 21-30 Jan** (the £200 Smoobu floor sold at £128.86 room on Booking.com); say whether OBA ("Aggressive") and Booking Recency act on these nights; **answer: is the Visibility Booster on for P06 in January?** (commission 18.0% of gross). (B) Revert: re-block the unsold 4-12 and 21-30 Jan in Smoobu, honour 13-21 Jan. | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > Min price / Customizations; Booking.com extranet > Opportunities (booster) | pricelabs H2: **13-21 Jan registered 26 Dec 19:57:24Z (31 h late, via a save); engine +£450 on 19 open nights (£4,015 -> £4,465), 0 at £200**; comp-central: NL 11 of 19 under P25, cards kept P12-P33; unsellable 10-12 and 29-30 Jan | Not quantified (a decision; P06 numbers only). At stake: 19 open nights, £4,465 list | Corentin | 2026-12-27 |
| 4 | SEG | **t-seg-cancel-2712 (new, critical) + a-reyhan-2011 (SEG part, withdrawn).** (a) **Read the cancelled Booking.com 3-24 Jan reservation: cancellation fee or payout** (NOT CHECKED). (b) **Hold every SEG price 2 Jan-16 Feb: no further cut, no DSO, no new or deeper offer; keep the existing 20% Special offer on 2-23 Jan.** (c) **2 Jan min 2 -> 1** (price £391 held). (d) The 24 Jan-16 Feb DSO -4% -> +5% (+£605) is **withdrawn**. (e) Re-read 30 Dec: if 3-9 Jan has not sold, the fix is visibility, not price. | Booking.com extranet > Reservations (Scott Ellis); PriceLabs 3588993 > DSO 2 Jan min stay; Airbnb 1823298025501355473 > Pricing > Discounts | occupancy / channel / comp-central / pricelabs C1: **21 n £3,828.68 cancelled 26 Dec 09:56:58Z; next 30 6/30 = 20.0% vs 34%**; comp-central: **2-25 Jan £6,265 after the engine cut from £8,329 (OBA +9% -> -20%); 24 of 24 nights between NL P25 and P50; 3-7 Jan kept P50 / -2%; `recommend(0.20, 0.34)` fix-listing on every stay**; channel: cards 0.720; full sale at card ratio about £3,908.88 (estimate) (conflict 1) | Not quantified (hold; the fee is unknown). At stake: 24 open nights, £6,265 list | Corentin | 2026-12-28 |
| 5 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 59) + t-ew-longstay-1812.** (a) **Read the Airbnb breakdown of P20 17-22 Jan first** (paid 0.850 with no hidden 0.9), then P05 29 Apr-8 May, P04 15-18 Jan, EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan. (b) Read the Smoobu Airbnb Default pricing rules on 3593000, 3593001, 3562176, 3588993, 3288517, 2699998, 3547481, 3166592, 3064856, 3090701. (c) Then remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%; on EW13 / EW19 stop any last-minute rule on 28+ night stays (EW19 arrives 31 Dec). Keep visible weekly / monthly discounts. Change nothing until read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each apartment > Default pricing rules | channel §1, §3: **P20 17-22 Jan £868.70 = 0.850 of £1,022 (-£153.30), 5 n, lead 22: no policy discount applies**; today's cards 0.765 inside 28 days, 0.853 / 0.865 straddling, 0.900 at lead 29+; 14 of 15 post-21 Oct bookings below policy | **Realised £6,908.27 confirmed; £9,507.13 incl. estimates** (+£153.30 today) | Corentin | 2026-12-28 |
| 6 | EW13 P11 | **a-reyhan-2112 + a-eaglewharf-0212 (sixth day): today.** **EW13: 28 Dec min 2 -> 1 (price £270 held); hold 25-29 Dec at -10% (recognised); 3 Jan DSO +20% -> +26% (£200 -> about £210); 8-28 Feb -3% -> 0%** (8-22 Feb £3,261 -> about £3,362). **P11: 30 Jan min 2, 31 Jan min 1.** | PriceLabs 3593000 > DSO 28 Dec / 3 Jan / 8-28 Feb; PriceLabs 3064196 (+Vrbo copy) > DSO 30-31 Jan | comp-central: **28-29 Dec est. £344.40 vs wider £337 (n 6); 3 Jan raise +5%, card room £144.00 under the £150 floor; February P25-P30 kept, 0% only**; market: hold 28 Dec £270 (over P75, N1 -1.8), N1 February -11.9; occupancy: 28 Dec, P11 30-31 Jan unsellable (conflict 7) | **£101 x 0.720 x 0.667 = £48** (February) + **£10 x 0.720 x 0.900 = £6** (3 Jan); min stays not quantified (28 Dec £270 list) | Corentin / Reyhan | 2026-12-27 |
| 7 | P05 P13 P12 P06 P11 P14 EW13 SEG P20 | **a-reyhan-2712 (new) + a-reyhan-2312: Reyhan's saves, confirm or revert.** **26 Dec (11 entries, one IP address on one login):** P05 4-9 Jan -10% and 12-31 Jan -10% (row 10); P13 8-9 and 15-31 Jan -8% copied to 3090701 and the Vrbo copy (rows 14, 24); P12 27 Dec +15% min 1 (row 2; moot after tonight); P06 26 Dec +15% min 1 (moot). **25 Dec (carried):** P11 3-14 Jan -10% (row 13); EW13 25-29 Dec -10% (recognised); **P14 minimum 565 -> 536 (special setup: confirm or revert; Smoobu now holds £536)**; P12 10-14 Jan -10% (row 2). **24 / 23 Dec (carried):** P12 2-9 Jan; P20 3-7 Jan -10% / 15-27 Jan -8% (row 11). **Still open: who else uses Reyhan's login (25 Dec: two different IP addresses on one login).** | PriceLabs 3166592 / 3064856 / 3090701 / 2699998 / 3288517 / 3064196 / 3267077 / 3547481 > DSO / Min price; PriceLabs account users | pricelabs log (11 entries 26 Dec 19:55:46-19:57:03Z; 0 group / account); each save preceded its listing's push by 20-81 s; market §2: P05 and P13 saves "against the market" on STLY | Sized in rows 10, 11, 13 and 14 (P05 £167, P20 £106, P11 £38, P13 £25) | Corentin | 2026-12-27 |
| 8 | Portfolio | **t-pl-push-1811 (high, day 40).** (a) **Ask PriceLabs support why 2699998 and 3288517 skipped the 26 Dec job (31h30m), EW19 / P04 / P08 the 25 Dec job (about 47 h), and why the 3588993 refresh at 26 Dec 09:56:41Z did not push** (the cancellation 17 s later waited about 21 h); what schedules the job (start now 06:31:54Z); whether Sync Now / Refresh All are logged. (b) State the rule: fixed nightly time, or every listing within 24 h, and whether a booking or cancellation should trigger a push. (c) Refresh 3547481 so 17-21 Jan read booked. | PriceLabs support; PriceLabs > Account > Sync settings; PriceLabs 3547481; `policy.json` | pricelabs: **16/19 on the interval; P12 31h30m12s, P06 31h29m59s, P02 24h00m10s**; P20 last refresh 26 Dec 07:25:20Z (before its sale); SEG 09:56:41Z refresh -> 06:56:50Z push | Not quantified (P20 OBA reads 53% instead of about 70% until refreshed) | Corentin / Reyhan | 2026-12-28 |
| 9 | P04 | **a-p04-dec-0912 + a-reyhan-1912 + a-reyhan-2012 (P04).** **(a) DSO 4-14 Jan and 18 Jan -10% -> +5%** (12 n £1,476 -> **about £1,722**; e.g. 4 Jan 122 -> 142); **19-31 Jan -10% -> 0%** (13 n £1,682 -> **about £1,869**); min 3 kept. **(b) February: 1-17 Feb -5% -> -2%** (£2,450 -> about £2,527), **18-20 Feb -5% -> +5%** (168 / 168 / 169 -> **about 186 / 186 / 187**). **(c) 1-23 Feb min 4 -> 3: confirm or revert Reyhan's min 4.** **Stated override:** positioning supports +16% to +45% on 4-15 Jan; I stop at +5% / 0% (Barking January below STLY, 12.0% vs 14.3% and 11.5% vs 12.0%; the 4.0-rated comp at £109-£124 / n; quality line at the -15% cap). | PriceLabs 3562176 > DSO / min stay | comp-east: **4-15 Jan P25-P29, -26.6% to -30.9% vs comp median, ranges +16% to +45%; 21-25 Jan P25-P33 (+16% to +41%); 4-18 Jan 12 of 12 nights under market P25; 5-9 Feb P20 / -11.5%; 16-20 Feb -23.8% vs band**; `recommend` +10% / +5%; market: **Barking 18-20 Feb 30.8 / 30.8 / 29.5% (+24.1 / +23.8 / +22.2 vs STLY); EAG360 14 Jan +9.4**; pricelabs M4: 25 open nights at min 4+ | £246 x 0.367 + £187 x (7/13 x 0.367 + 6/13 x 0.183) + (£77 + £53) x 0.183 = **£167** (upper bound) | Corentin / Reyhan | 2026-12-28 |
| 10 | P05 | **a-reyhan-2712 (P05) + a-reyhan-2012 (P05 January): DSO 4-9 Jan -10% -> 0%** (344 / 330 / 328 / 326 / 331 / 336 -> **382 / 366 / 365 / 362 / 368 / 373**; £1,995 -> £2,216); **21-24 Jan -10% -> -8%** (£1,583 -> about £1,618); **25-28 Jan -10% -> 0%** (360 / 333 / 344 / 357 -> **about 400 / 370 / 382 / 397**; £1,394 -> about £1,549). Min stays as set. With row 18 (OBA -15%). | PriceLabs 3166592 > DSO | comp-central (own cards): **4-12 Jan kept P0 on every stay (-7% to -16%); 21-29 Jan P25-P33 / -2% to -7%; at 0% every stay inside the +9.6% line (4.74 (43) vs 4.50 (17))**; 4 Jan `reason` OBA -15%, DSO -10%; market: SJW 4-9 Jan above STLY on 5 of 6 nights, **22-24 Jan -11.5 / -6.4 / -8.6**, 25-28 Jan +3.2 to +9.5 (conflict 2) | (£221 + £27 + £8) x 0.765 x 0.533 + £40 x 0.900 x 0.533 + £115 x 0.900 x 0.417 = **£167** (upper bound) | Corentin | 2026-12-28 |
| 11 | P20 | **a-p20-dec-0212 + a-reyhan-1912 (P20) + t-gapfill-2012 (16 Jan): DSO 3-7 Jan -10% -> 0%** (£1,053 -> **about £1,170**); **16 Jan min 3 -> 1 and -8% -> 0%** (213 -> **about 232**); **22-23 Jan -8% -> 0%** (222 / 226 -> **about 241 / 246**); **24-27 Jan -8% -> -4%** (+£35). 28-30 Jan hold. List about +£210. The OBA layer goes to row 18, not a DSO. | PriceLabs 3547481 > DSO / min stay | comp-east: **3-6 Jan P30 / -21.8% (n 10), range +8.6% to +27.8%; 22-25 Jan P20 / -15.7%, range +0.8% to +18.6%; 17-22 Jan sold at P20 / -18.6%, 4.3% under the x0.85 line**; comp-west: 3-6 Jan 7.9% under the line, 24-27 Jan range -8% to 0%; market: **CW 3-6 Jan +7.8 / +3.8 / +4.9 / +2.7 vs STLY; 16 Jan +2.7; 27 Jan no compression (CW -0.5)** (conflict 5) | (£117 + £19 + £39) x 0.765 x 0.667 + £35 split (24 Jan 0.765, 25 Jan 0.900 at 0.667; 26-27 Jan 0.900 at 0.450) = **£106** (upper bound) | Corentin | 2026-12-28 |
| 12 | P05 | **t-p05-valentine-2211 (stage 1, day 36): DSO 13-16 Feb -2% -> +10%** (£1,612 -> **about £1,809**). Min 4 kept. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central: **12-16 Feb £417.25 = P0 / -29% kept (n 2), P17 / -3% wider (n 6); 13-17 Feb P0 / -30%, P33 / -4%**; NL 4 of 4 nights under P50; market: SJW 13 / 14 Feb +17.2 / +11.8 vs STLY, **P05 14 Feb £5.3 under F** | £197 x 0.900 x 0.417 = **£74** (upper bound) | Corentin | 2026-12-28 |
| 13 | P11 | **a-discount-cut (P11) + a-reyhan-2312 (P11): DSO 3-7 Jan -10% -> -5%** (£736 -> about £777); **8-9 Jan -10% -> -5%** (£320 -> about £338); **10-14 Jan -10% -> -5%** (£709 -> about £748); **7-16 Feb -2% -> +3%** (£1,950 -> **about £2,050**). Gated by row 25. | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: **3-28 Jan `recommend` fix-listing (next 30 27% vs 34%): the 25 Dec cuts are not supported; 3-8 Jan list P29 / -21% kept; NL 12 of 12 nights 3-14 Jan under P25; 7-10 Feb P12 / -25%, 12-15 Feb P14 / -15%, 15-18 Feb P25 / -22%; raise +5%**; market: **Masters snooker 10-17 Jan, 12 Jan £14.1 under F (largest missed-compression gap)**; Camden 3-9 Jan below STLY (conflict 3) | (£41 + £18 + £39) x 0.844 x 0.233 + £100 x 0.844 x 0.217 = **£38** (upper bound) | Corentin | 2026-12-28 |
| 14 | P13 | **a-reyhan-2712 (P13) + a-reyhan-2012 (P13) + a-reyhan-1612 (P13), twins distinct.** **3064856: 8-9 Jan -8% -> -5%; 10-14 Jan -8% -> -5%; 15-20 Jan -8% -> 0%; 21-24 Jan -8% -> -5%.** **3090701: 8-9 Jan -8% -> -6%; 10-14 Jan -8% -> -6%; 15-20 Jan -8% -> -1%; 21-24 Jan -8% -> -6%.** Both: 3-7 Jan hold; 25-31 Jan hold at -8%. Keep base 270. **Reject the tool's "lower -7%" on 3090701 5-7 Jan.** Needs row 24 (own DSO on 3090701). **Stated override of fix-listing:** see conflict 4. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO | comp-west: **15-18 Jan P0 / -27.1% (eleventh day), 14.3% / 17.2% under the lines; 10-13 Jan P25 / -16.0%, 1.2% under; 21-24 Jan P14 / -14.1%; 25-28 Jan P43, 26-29 Jan P55-P64 (hold)**; market: SB 8-9 Jan +8.2 / +5.6, 15-31 Jan +2.2 to +14.0 vs STLY; pricelabs: twins identical on 11-25 Jan (policy `twin_listings`) | (£86 + £25 + £22 + £10) x 0.765 x 0.233 = **£25** (upper bound; one flat, sized on 3064856) | Corentin | 2026-12-28 |
| 15 | P13 | **t-p13-monthly25-0512 (high): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25%. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §5: 3-31 Jan **3064856 -£226.55, 3090701 -£236.90 vs 20%** (both 25.0%; seventh day on 3090701) | **About -£230 per 28-night stay (one flat; none on the books)** | Corentin | 2026-12-27 |
| 16 | P05 P13 | **t-feb-compression-2312 (fifth day): price the compressed February nights only.** **P05 17-18 Feb DSO -2% -> +3%** (402 / 401 -> about 423 / 422); **P13 15-16 Feb +5% on both twins** (3064856 181 / 181 -> about 190 / 190; 3090701 175 / 175 -> about 184 / 184); **P13 20 Feb +5% on both twins** (3064856 189 -> about 198; 3090701 182 -> about 191). P04 18-20 Feb is in row 9. | PriceLabs 3166592 / 3064856 / 3090701 > DSO | market §4: **SJW 4-BR 17-18 Feb +1.9 / +0.4 vs STLY, 6-13% under the 4-BR P50; SB 15-16 Feb 17.9 / 14.7% vs F 11.3 (+6.4 / +2.0); SB 20 Feb 13.8 vs 11.8 (compressed), 3090701 £4.8 / 3064856 £2.6 under F**; half term £88.2 over 15 unit-nights; comp-west: +5% not contradicted | £41 x 0.900 x 0.417 + (£36 + £18) x 0.900 x 0.117 = **£21** (upper bound) | Corentin / Reyhan | 2026-12-28 |
| 17 | P05 | **a-reyhan-0912 (P05 part). P05 29 Dec (£1,788) +300% min 1 gap-blocker: confirm intent** (open on Airbnb at £1,367.82 room, 0.765). The P20 26 Dec block part is moot (the night passed; the DSO lapsed). | PriceLabs 3166592 > DSO 29 Dec | channel §9: P05 29-30 Dec card £1,367.82; pricelabs M7: P20 26 Dec DSO lapsed; comp-central: kept n 0 | Not quantified | Corentin | 2026-12-28 |
| 18 | P05 P20 SEG EW13 EW19 P11 P13 P04 P06 | **t-pl-1819dec-0412 (engine layers).** (a) **OBA -> Market Driven (or off) on 3166592 and 3547481 first: P05 OBA -15% on 4-9 Jan (53.3% vs 38%) and P20 OBA about -8% to -10% on January nights (66.7% vs 28% once the sale is counted)**, then 3593000 / 3593001, 3064196, 3064856, 3090701, 3562176, 3288517 (P06 "Aggressive", part of row 3). **Leave the SEG OBA as is** (-20% at 20% booked vs 34%: the OBA is doing its job). (b) Booking Recency off on SEG (prevention), EW13, EW19, P11, 3064856, 3090701. (c) Orphan factor off on EW. | PriceLabs > each listing > Customizations | comp-central `reason` P05 4 Jan (OBA -15%) and SEG 12 Jan (OBA -20%); channel §1 (P20 £1,212 -> £1,022 with the -8% DSO); pricelabs H5: **about £457 of unlogged cuts on sellable open nights overnight** (P05 -£306) | Not quantified (removes engine cuts the comps reject) | Corentin / Reyhan | 2026-12-28 |
| 19 | P20 P11 EW13 SEG P05 | **t-gapfill-2012.** Min stay 1 on the last open night of a run when the next night is a check-in (price unchanged): **P20 16 Jan (orphan, row 11), 7 Jan and 30 Jan; P11 30 Jan min 2 / 31 Jan min 1 (row 6); EW13 28 Dec (row 6); SEG 2 Jan (row 4); P05 11 Jan, 28 Jan and 5 Feb; P05 27 Jan min 3 -> 2.** Not on P04 (policy min 3; 13-14 Jan), P06 (numbers only; 10-12 and 29-30 Jan), P12 (handback; 27 Dec min 1 already saved) or P14. Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy unsellable-arrival table; **new orphan P20 16 Jan (kpi_pack `gaps`)**; pricelabs M4 | Not quantified (each night sells only as a single; e.g. P20 16 Jan £213, 7 Jan £204, SEG 2 Jan £391, P05 11 Jan £392) | Corentin / Reyhan | 2026-12-28 |
| 20 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan (record carries cancellation price elements while typed as a booking; it is the stay checking in tonight); EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; inside row 5) | Corentin | 2026-12-28 |
| 21 | EW13 EW19 | **a-eaglewharf-0212 (day 26), rest of the setup.** Minimum price 150 -> 165 on both; end the 20% offer on short stays (your call); EW19 30 Dec £338 min 1: hold; map 3593000 / 3593001 as P21 / P22. | PriceLabs 3593000 / 3593001 > Min price; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts; `id_map.json` | channel §4: **EW13 3-4 Jan card room £144.00, £6.00 under the floor**; comp-central EW19 30 Dec wider P83 / +26% (n 6) | Not quantified (setup; DSO effect in row 6) | Corentin | 2026-12-28 |
| 22 | P12 | **a-p12-hold (only if row 2 = continuing), updated.** **6-9 Jan -10% -> 0%** (£803 -> about £892; +£89); **10-14 Jan -10% -> -5%** (£906 -> about £952; +£50); 27 Dec and from 15 Jan hold. | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: **6-9 Jan P0 / -19.5% (range +6% to +24%); 10-13 Jan P33 / -12.5%, now inside 178-210 after the engine +£21; `recommend` 30 d raise +5%, 60 d fix-listing** (conflict 6) | Not quantified (conditional; if continuing, (£89 + £50) x 0.765 x 0.300 = £32 upper bound) | Corentin | 2026-12-27 |
| 23 | P20 | **t-p20-guests-1911 (confirm or revert, day 39).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | comp-east / comp-west: Airbnb capacity 6 | Not quantified | Corentin | 2026-12-28 |
| 24 | P13 | **t-p13-parent-2712 (new, high): give 3090701 its own DSO rows** (remove "copied from parent" for DSOs, or keep the link and set 3090701 one point lower on every changed range, as in row 14). | PriceLabs 3090701 > Date-specific overrides / parent link | pricelabs H1, M5: **3090701 is a DSO child of 3064856; the 26 Dec saves were copied; 15 open nights 11-25 Jan priced identically (e.g. 15 Jan £164 / £164)**; market: identical on every night 26 Feb-27 Mar; policy `twin_listings` | Not quantified (policy risk: Airbnb may block duplicates) | Corentin / Reyhan | 2026-12-28 |
| 25 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 13. | `policy.json` | 1-7 Feb booking; 3-25 Jan 23 open nights | Not quantified (decision) | Corentin | 2026-12-28 |
| 26 | P11 P20 P13 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec; P20 base 330 vs policy 350; P13 base 250 not in policy; the OBA prices the P13 twins as separate listings (3 Jan £149 vs £179, gap £30). | `policy.json` | pricelabs M3; comp-west | Not quantified (record) | Corentin | 2026-12-28 |
| 27 | SEG | **t-seg-bcom-1112 + t-seg-fee-1312 (day 15).** Bookability is now shown (two Booking.com reservations); read Room 1770470801 rate-plan restrictions (min stay, min stay from arrival, max stay, min advance, CTA / CTD), since 3 Jan carries min 4 and 2-4 Jan only sells at min 2. Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | channel §2, §11: SEG card cleaning £165 vs £150 on the Booking.com stay; WAF 07:03:19Z | £15 per Airbnb stay (fee); restrictions not quantified | Corentin | 2026-12-28 |
| 28 | P11 P12 P04 P06 SEG | **a-p11-bcom-stack + t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the **SEG 29 Dec-2 Jan** (0.620 of Standard, estimate), P06 13-21 Jan (about 0.558) and P11 1-7 Feb (0.733) reservations to see which plan and promotions stacked; the cancelled SEG 3-24 Jan and P12 20-28 Dec records (fee or payout); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans | channel §2, §13: **SEG £60.63 net per £100**; P06 £52.64; P11 £71.72; Booking.com since 24 Oct 37 / 20 / 17 carried (recount NOT CHECKED; SEG's sale and cancellation not yet in it) | Not quantified | Corentin | 2026-12-28 |
| 29 | SEG P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 3-6 Jan £350 / £333 / £317 / £331** (replaces the sold New Year nights); P06 13-20 Jan £230 x 7 + £237 (the reservation's per-night Standard). | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §13: **0 of 5** (WAF 07:03:19Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-28 |
| 30 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-28 |
| 31 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried | **£260.30 at stake (not verified)** | Corentin | 2026-12-28 |
| 32 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days (today's SEG cancellation came 8 days out). | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-28 |
| 33 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (seventeenth day); 250 not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 10-13 Jan P25, 15-18 Jan P0 at 270 with DSOs; +26.2% vs P50 £214 | Not quantified | Corentin | 2026-12-28 |
| 34 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule after 30 Nov (live: 3-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; **1-24 Feb min 4**, 19 open nights at min 4+ inside two months; half term 15-18 Feb not offered, comp median £271.34 (n 12)). | `policy.json`; PriceLabs 3547481 | pricelabs M4; comp-west | Not quantified | Corentin | 2026-12-28 |
| 35 | P06 P13 P20 | **t-p06-review-2711 / t-p13-review-2311 / a-p20-conversion.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)** and **3090701 4.46 (13)**; read **P20's sixth review (5.0 from 6)**; send review requests after the December stays. | Airbnb > Reviews | comp-central / comp-west / comp-east: comp medians 4.68 / 4.76 / 4.705 | Not quantified | Corentin | 2026-12-28 |
| 36 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); today's P20 0.850 is the same size of layer; Flexible-test comparison overdue. | Airbnb > Reservations | channel §1 | **£318.33** identified (inside row 5) | Corentin | 2026-12-28 |
| 37 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? The P05 29 Apr-8 May booking paid 0.7225 (hidden early-bird 15% fit). | Airbnb P05 > Discounts; Smoobu > Channel Manager > Airbnb > 3166592 | channel §12: -£673.98 on that booking (carried) | carried per stay (inside row 5) | Corentin | 2026-12-28 |
| 38 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 5, confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 22 of 22 cards fit 0.765 / 0.900 + £150 | About £87 per 5-night stay (carried) | Corentin | 2026-12-28 |
| 39 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy). Last-minute 15% on 1657: keep and record, or 0% (it took £88.13 off the 15-18 Jan booking). | Airbnb > 1657859794156786222 > Discounts | channel §3: 1657 4-7 / 12-15 / 19-22 Jan 0.765 | **£244.33 realised** (carried) | Corentin | 2026-12-28 |
| 40 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, 306 days): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M5 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-28 |
| 41 | Portfolio | **t-comps.** Two replacements today (P06 1700204078606711134 -> 1445115792508046593; SEG 40810873 -> 1154509025835388096, both HTTP 410); P09 49956451 / 52679401 / 1501211872839579235 and P15 1528442618668335413 unpriced (no inventory, not replaced). Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-central; comp-east; comp-west; kpi_pack RGI null | Not quantified | Corentin / comp agents | 2026-12-28 |
| 42 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-reyhan-1312 (P05 base 580; P04 200 vs 220; P20 330 vs 350), t-p20-delivery, a-p04-monthly, a-amenities, a-tidy (P20 17-21 Jan sold but open in PriceLabs; stale SEG snapshot; pack timing; SEG / EW not in `id_map`), a-titles, t-p05-0609, t-p13-commission, t-unmapped:** carried questions (see JSON for today's status). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried; occupancy; pricelabs C2, M5 (a-tidy) | Not quantified | Corentin | 2026-12-28 |
| 43 | SEG | **Closed today (done, moot): t-scott-ellis-2011** (NYE sold on Booking.com 26 Dec at the stored price, £401.44 / n; net £60.63 vs £60.84 per £100 on the Airbnb card) and **t-seg-bcom-1812** (its test stay sold on Booking.com; Scott Ellis is bookable there). | - | occupancy; channel §2 | - | - | - |

- **a-tidy:** P06 13-20 Jan now in PriceLabs (fixed); P14 PriceLabs = Smoobu (fixed); **new: P20 17-21 Jan sold but open in PriceLabs** (`occupancy_next_30` 53% understated; `rate_leak_next_30` misses it); the 27 Dec SEG snapshot predates the cancellation; kpi_pack P12 check still says "no PriceLabs prices pulled"; the pack was built before market / comps / channel_checks were written; Smoobu pagination fault day 31; SEG / EW13 / EW19 still not in `id_map` / `reservations.csv`; seven `pricelabs_other` ids in `id_map` no longer exist in PriceLabs.

## Top 5 for today
1. **Close the double booking now: block 2-4 Jan and 15-18 Jan on the unsynced Barking listing 1455** (day 58; both sections found it bookable at the same totals as 22-26 Dec; the 2-4 Jan stay starts in 6 days), then unlist or map it.
2. **Scott Ellis lost its 21-night January stay (3-24 Jan, -£3,828.68 room, cancelled 26 Dec 09:56:58Z): read the cancellation fee or payout in the Booking.com extranet; hold every SEG price (the engine already cut 2-25 Jan from £8,329 to £6,265 and the comps read fix-listing), keep the existing 20% offer, add nothing; set 2 Jan min 1.** The NYE question is closed: it sold on Booking.com at £401.44 / n.
3. **Decide the critical items:** P12 day 24 (re-priced tonight by hand: +15% min 1; continues or close); P06 day 19 (PriceLabs now has 13-21 Jan; confirm with a guest-paid floor, or revert); read the P20 17-22 Jan Airbnb breakdown (paid 0.850 with no policy discount), then the Smoobu Airbnb rules (a-airbnb-rules, day 59); set both P13 Monthly discounts to 20%.
4. **Reyhan's saves (a-reyhan-2712 / a-reyhan-2312): confirm or revert.** 26 Dec: P05 4-9 Jan and 12-31 Jan -10% (recommended 0% / -8% / 0%, +£411 list); P13 8-9 and 15-31 Jan -8% copied to the twin (recommended comp-west's distinct set; give 3090701 its own DSO). Still open from 25 Dec: P11 3-14 Jan back to -5% (+£98); **EW13 28 Dec min 1 (tomorrow night)**; P11 30 Jan min 2 / 31 Jan min 1; P20 16 Jan min 1. Ask PriceLabs why P12 and P06 skipped the 26 Dec job and why the SEG cancellation waited about 21 h.
5. **Undo the PriceLabs discounts the comps reject, and stop the OBA cutting flats ahead of their market:** P04 January +5% / 0% (+£246 / +£187) and February -2% / +5% on 18-20 Feb; P20 3-7 / 16 / 22-23 Jan 0% and 24-27 Jan -4% (+£210); P05 Valentine +10% (+£197); EW13 February 0% (+£101) and 3 Jan +26%; P11 February +3% (+£100); half term P05 17-18 Feb and P13 15-16 / 20 Feb; OBA Market Driven on P05 and P20.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (channel §3, §8; comp-west 22 of 22 card fits):
    - **0.765** with every night inside 28 days;
    - **0.853 / 0.865** on stays that cross the 28-day line (P05 24-27 / 24-28 Jan);
    - **0.900** at lead 29-60;
    - **0.850 paid on P20 17-22 Jan (new):** one 15% layer and no hidden 0.9, where the card model predicts 0.765. **This is the first paid booking that shows the 0.9 is not on every booking; its breakdown is the cheapest way to learn what the layers are (row 5);**
    - **0.7225** at lead 126 on a 9-night stay (carried);
    - **0.800 at lead 0** (EW13 27-29 Dec);
    - **0.720** Scott Ellis and both Eagle Wharf flats (hidden 0.9 x Special offer 20%);
    - **0.680** paid on the EW long stays; **0.750** on P13 28-night stays (Monthly 25%).
  - **Owner net per £100 Smoobu** (channel §10): Airbnb model £84.50; observed £76.05 / £73.09 / £72.08 / **£71.83 (P20 paid 0.850)** / £67.60 / £64.64 / £60.84 at 0.900 / 0.865 / 0.853 / 0.850 / 0.800 / 0.765 / 0.720; EW long stays £57.46; Booking.com model £97.75, **paid on SEG New Year £60.63**, P06 13-21 Jan £52.64, P11 1-7 Feb £71.72; Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, weekly stays at exactly 0.85 and monthly at 0.80, by 2026-12-31** (rows 5, 15, 20, 36-39).
- **Engine-side and manual discounts (your direction).**
  - Overnight, with no setting change, the engine took **about £457** off sellable open nights (P05 -£306, P13 -£77, P20 -£37, P11 -£30, EW19 -£7). Reyhan's 26 Dec saves cut a further **£173 on P05 4-9 Jan** and **£91 / £86 on P13 15-31 Jan** (plus 8-9 Jan). **The OBA is still a discount on P05 (-15%) and P20, both ahead of their market;** on SEG it is now a fair reaction to a real fall (-20% at 20% vs 34%).
  - **Live PriceLabs cuts:** -10% P04 4-31 Jan, P20 3-7 Jan, P12 2-9 / 10-14 Jan, P11 3-14 Jan, EW13 25-29 Dec, **P05 4-9 and 12-31 Jan**; -8% **P13 3-7 / 8-9 / 10-14 / 15-31 Jan** (both twins), P20 15-27 Jan; -6% P20 10-14 Jan; -5% P04 1-23 Feb, P12 15 Jan-28 Feb, P13 1-28 Feb, P05 10 Jan; -4% SEG 4 Jan-28 Feb; -3% EW13 8-28 Feb; -2% P11 15 Jan-28 Feb, P05 / P20 February. OBA -15% on P05; OBA "Aggressive" on P06; Booking Recency ON on SEG and P06.
  - **KPI:** open-night price lost with no recorded reason. **Target:** only your recorded overrides, Market Driven bands and recency off, by 2026-12-31 (rows 6-18).
- **Mid-term (28+ nights) pipeline.**
  - **Scott Ellis just lost a 21-night stay and has 22 open nights on 2-23 Jan; at the card ratio the whole run would bring about £3,908.88 room (estimate), barely above the £3,828.68 that cancelled.** It is the largest single hole in the portfolio today.
  - The same holes exist on **P04 4-14 / 18-31 Jan (Barking January 11.5-12.0%), P11 3-25 Jan (23 open n), P13 3-25 Jan (23 open n), P05 21-28 Jan**, and **P06 4-12 / 21-30 Jan if confirmed (19 n)**.
  - **Play:** once row 5 stops the inside-28-days and early-bird layers and row 15 sets both P13 Monthly discounts to 20%, keep the policy weekly 15% / monthly 20% visible and add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on P04, P13 or SEG by 2027-01-15.
  - **Cancellation risk on long stays:** the SEG stay cancelled 8 days out; t-p11-cancel-0612 (row 32) asks for stricter terms inside 14 days. Your call; size it once the SEG fee is known.
  - 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.**
  - **New: SEG New Year at 0.713 of Smoobu (about 0.620 of Standard), netting £60.63 per £100, equal to the Airbnb card.** Policy keeps the promotions. **The play is the extranet breakdown (row 28):** which stack takes 38% off Standard at lead 3.
  - **Cancellations:** 37 / 20 / 17 since 24 Oct (carried; 46% cancelled), now plus the SEG 21-night cancellation (unmapped). **Target:** cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 27-29).
- **Distribution.** Nights offered that are not ours or not sellable:
  - **1455 sells two booked stays (2-3 Jan and 15-17 Jan) and takes 2-night stays (row 1)**;
  - P12: 51 open nights on Airbnb (12 of 19 stays bookable, tonight at £411), still priced by hand (row 2);
  - **P20 17-21 Jan sold but open in PriceLabs (row 8)**; P06 19 reopened nights unconfirmed (row 3);
  - **unsellable arrivals** (row 19): **P20 16 Jan (orphan, new)**, 7 / 30 Jan; P11 30-31 Jan; EW13 28 Dec; P05 11 Jan, 27-28 Jan, 5 Feb; policy / numbers only: P04 13-14 Jan, P06 10-12 and 29-30 Jan.
  - **Target: 0 by 2026-12-28.**
- **Airbnb monitoring** (made in the last 14 days vs the 14 before, mapped; channel §12): **6 / 35 n / £206.60 per n vs 6 / 36 / £201.33 (+2.6%).** The rise is mix (one 9-night April P05 stay). **Excluding P05: £131.23 vs £174.68 per night (-24.9%).** All flats incl. SEG and EW: £149.08 vs £191.31 (-22.1%). The new Scott Ellis stay came through Booking.com, so it is not counted. Unsynced 1455: NOT CHECKED (its bookings are not in Smoobu).
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median.
  - **Today:** SEG New Year sold between the NL P25 and P50 (-20% vs P50); SEG reopened January 3-7 Jan kept P50 / -2%, 3-24 Jan wider P0 / -35%; SEG late January / February P0 kept (-27% to -37%); EW13 27-29 Dec wider P50 / +9%; EW13 3-4 Jan wider P95 / +47% but room part under the floor; EW February P25-P30 kept; EW monthly sold at 0.68.
  - **Target:** -10% or better and no card under the floor, by 2026-12-31 (rows 4, 6, 21). Then 3 reviews each by 2027-01-31: **the SEG New Year stay (checks out 2 Jan) and the EW long stays are the first review chances.**
- **Review score** (Airbnb, ours vs comp median; no rating of ours changed today):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.80 (25) |
  | P13 3090701 / 3064856 | 4.46 (13) / 4.21 (14) | 4.76 (17) |
  | P06 | 4.36 (14) | 4.68 (36.5) |
  | P04 synced 1657 | 4.33 (12) | 4.83 (30) (unsynced 1455: 4.69 (26)) |
  | **P05** | **4.74 (43)** | 4.50 (17) |
  | **P20** | **5.0 (6)** | 4.705 (20) |
  | Scott Ellis | 0 reviews | 4.84 (36) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.81 (35.5) |

  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **The -0.15 quality cap binds** on P12, synced P04 and 3064856; 3090701 -0.12; P06 -0.128. **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its January reverts stop at 0% and 21-24 Jan stays at -8% (row 10). **P13, P11 and SEG read fix-listing on every January stay: the rating gap and conversion, not price, is what the tool says to fix.**
  - **Fixes:** read and answer the recent reviews (row 35); map 1455 to keep its 26 reviews (row 1); send review requests after the December stays (P13, P04, EW13, P06, P05, P11, P20, SEG New Year from 2 Jan, EW19 from 31 Dec).
  - **Target:** P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - SEG January, P11 January, P13 every stay and EW13 Christmas are fix-listing in `recommend`; for SEG comp-central's read is visibility (0 reviews, ranking), not price. Re-read SEG 3-9 Jan on 30 Dec.
  - P13: twin visibility rotation continues (neither twin returned on 15-18 Feb today; cause NOT CHECKED), the twins are now priced identically on 11-25 Jan (row 24), and the OBA prices them apart on 3 Jan (row 26). No lift / view amenity is listed (a-amenities).
  - P20: capacity 6 vs policy 4 (row 23); P04 / P20 February weekends not offered at min 4 (rows 9, 34).
- **Gap fill and length of stay.**
  - **1 orphan night between bookings in the next 60: P20 16 Jan** (occupancy; kpi_pack `gaps`).
  - **Min 4+ on open nights inside 2 months** (pricelabs M4): **P04 25 (1-23 Feb; row 9)**, P14 24 (special setup), P20 19, P05 16, SEG 13, P13 9 each, P06 8, EW13 4; 25 Feb min 3-4 vs the policy's 5 from 2+ months ahead.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). **Target:** 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £60.63 on today's SEG Booking.com stay and £71.83 on today's P20 Airbnb stay.
- **Event compression** (market §3-§4).
  - **Missed compression** (verified event + compressed night + our price at or below its fortnight): **£61.9 over 15 unit-nights** (26 Dec £73.7 / 14); **market-backed £39.0 over 10 excluding nights below STLY.** Largest: **P11 12 Jan Masters snooker £14.1 (row 13 restores -5%)**, P20 6 Mar Sarkodie £7.8 (below STLY, proximity: no raise), EW13 14 Feb £7.7 (N1 -12.8: no raise), **P05 14 Feb £5.3 (row 12)**, **3090701 20 Feb £4.8 (row 16)**, P11 3 Jan £4.7 (below STLY), P13 14 Mar £4.6 / £4.6 (optional), 3064856 20 Feb £2.6 (row 16), P04 13 Jan / 9-10 Feb / 10 Mar £0.4-£2.5 (row 9).
  - **Half term (same test): £88.2 over 15 unit-nights** (26 Dec £96.2 / 13); rows 9, 12, 16 price the compressed ones.
  - **Higher-than-default list (market): about £875** (P05 Jan £377 + P13 Jan £174 + P11 £63 + P04 £53 + P20 £113 + P05 Feb £41 + P13 Feb £54), before occupancy and channel factors; **not an expected-revenue figure.** The rows above take less on P13 January (25-31 Jan held) and P11 10-13 Jan (-5%, not 0%), and more on P05 21-24 Jan (-8%), for the reasons in conflicts 2-4.
  - **Next (verified 27 Dec):** darts R3-R4 28-30 Dec; **Disney On Ice, O2 (to 3 Jan; re-found today)**; NYE fireworks 31 Dec (all tested units booked); darts QF / SF 1-2 Jan and Arsenal v Ipswich 2 Jan; **darts final 3 Jan (CW +7.8 vs STLY)**; Arsenal v Brentford 5 Jan (time conflicts: 19:15 / 19:30); **Masters snooker, Alexandra Palace 10-17 Jan**; EAG360 ExCeL 12-14 Jan; Anirudh / aespa O2 15-16 Jan; MegaCon 23-24 Jan and Arsenal v Newcastle 23 Jan (time conflicts); Festival of Genomics ExCeL 27-28 Jan (no compression now); Cisco Live 8-12 Feb; England v France 14 Feb; half term 15-19 Feb; Charli XCX O2 19-20 Feb; England v Italy 20 Feb; ExCeL motoring launches 26-28 Feb and 100% Optical 27 Feb-1 Mar; Tech Show 10-11 Mar; **C2C O2 12-14 Mar; England v Scotland 13 Mar; St Patrick's Festival 14 Mar**; London Book Fair 16-18 Mar; Carabao Cup final 21 Mar; Easter holidays from 26 Mar. Listed from search summaries only (no proposal): N-Dubz, Sarkodie, ENHYPEN, RUSH, MOVE IT, UFC Fight Night (20 Mar), Olamide / Sub Focus / Sonny Fodera.
  - **UNVERIFIED (dropped):** Jack Whitehall and BLOK3 (O2 dates conflict), Arsenal v Liverpool (6 vs 7 Feb), Arsenal v Sabah 27 Jan, Arsenal 3 / 20 Mar, Lunar New Year 2027, UCL knockouts, Five Finger Death Punch, Two Door Cinema Club. www.theo2.co.uk is outside the network allowlist (search summaries only).

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (27 Nov-26 Dec, 14 units) | **33.8%** (142 n; 26 Dec 34.8%, 146 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£230.21** (26 Dec £227.06) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£77.83** (26 Dec £78.93) | £129 | 2026-12-31 |
| Revenue, last 30 | **£32,690.45** (142 n; window roll: 26 Nov out 8 n / £1,670.95, 26 Dec in 4 n / £1,210.61) | - | - |
| Last 365 | **2,324 n / £440,060.80** / 49.0%, ADR £189.35, RevPAR £92.74 (26 Dec 2,324 / £439,721.83 / 49.0% / £189.21 / £92.67) | - | - |
| Booked next 30 (Smoobu, occupancy) | **36.7%** (77/210, £18,422.19) handback-aware (26 Dec 36.4%); continuing **35.8% (86/240, £20,275.26)** | each unit at least market + 10 pts | 2026-12-31 |
| Booked next 60 (Smoobu) | **25.1%** (99/395, £23,039.54; 26 Dec 24.8%); continuing **23.7% (108/455, £24,892.61)** | at least market + 10 pts | 2026-12-31 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£239.25 / £87.72**; next 60 £232.72 / £58.33 | RevPAR up with occupancy held | 2026-12-31 |
| Pickup | **Mapped +1 booking / +5 n / +£868.70 room since 26 Dec (P20 Airbnb)**; unmapped SEG +4 n / +£1,605.74 and -21 n / -£3,828.68 cancelled (net -17 n / -£2,222.94); 7-day mapped **5 bookings / 31 n / £6,840.04** | at least 10 bookings a week, net positive | 2026-12-30 |
| P04 forward | **36.7% (11/30), Soft** vs market 19% | 60%+ | 2026-12-31 |
| P05 forward | **53.3% (16/30), Soft** vs 38% | 65%+ | 2026-12-31 |
| P11 forward | **23.3% (7/30), Soft** vs 34%; next 60 21.7%; pace 30 **-49.9%** (STLY incomplete) | at least market + 10 pts | 2026-12-31 |
| P13 forward | **23.3% (7/30), Soft** vs 30%; 15-18 Jan P0 (eleventh day); pace -13.2% | 3-25 Jan at least market + 10 pts | 2026-12-31 |
| P20 forward | **66.7% (20/30)** vs 28% (Smoobu; PriceLabs 53% without the new sale) | 60%+ at ADR not below P25 (met on occupancy; the new stay sold at comp P20) | 2026-12-31 |
| P06 (reopened) | **16/30 = 53.3%** vs market 37%; 13-21 Jan sold at 0.642; 19 open nights £4,465, 0 at £200; unconfirmed | decision recorded | 2026-12-27 |
| Scott Ellis forward (unmapped) | **20.0% (6/30, £2,392.94)** vs NW8 34% (26 Dec 80.0%); New Year sold at £401.44 / n; 3-24 Jan cancelled; 2-25 Jan open £6,265 | 3-9 Jan sold without a further cut; fee / payout read | 2026-12-30 |
| Eagle Wharf forward (unmapped) | **EW13 90.0% (27/30); EW19 96.7% (29/30)** (both on long stays at 0.68) | EW13 27-29 Dec run sold | 2026-12-28 |
| Lapsed unsold | 26 Dec: mapped P06 £293, P14 £536; continuing P12 £262; unmapped EW13 £228. Tonight open: EW13 £232 (min 2), P14 £536; P12 £336 (continuing, min 1) | 0 avoidable | 2026-12-28 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -42.0% (30 d)** | decision recorded | 2026-12-27 |
| 18 Oct raised flats, net since rise | **+105 n / +£25,476.45 continuing; +95 / +£23,434.35 handback-aware (unchanged)**; like-for-like +53 / +£14,447.80 and +63 / +£16,489.90; P04 +63 / +£7,725.28; P13 +31 / +£4,992.51; **unraised +75 / +£13,568.27** (+5 / +£868.70, P20) | positive without P05 and reopened P06 | 2026-12-31 |
| Booking.com since 24 Oct | **37 / 20 / 17** (carried; recount NOT CHECKED; SEG's 26 Dec sale and cancellation are unmapped and not in it) | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com paid vs Smoobu | **SEG 29 Dec-2 Jan 0.713 (about 0.620 of Standard, £60.63 net per £100)**; P06 13-21 Jan 0.642 (£52.64); P11 1-7 Feb 0.844 (£71.72) | size recorded per promotion | 2026-12-28 |
| Booking.com markup applied | **NOT CHECKED (WAF 07:03:19Z); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-28 |
| Airbnb hidden layers | **£6,908.27 confirmed / £9,507.13 incl. estimates, day 59** (+£153.30, P20 17-22 Jan at 0.850); 14 of 15 post-21 Oct bookings below policy | 1.00x before visible discounts; weekly 0.85; monthly 0.80 | 2026-12-31 |
| P13 Monthly discount | **25% on both listings** (seventh day on 3090701) | 20% (policy) | 2026-12-27 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-28 |
| Engine cuts with no setting change (overnight) | **about £457** on sellable open nights (P05 -£306, P13 -£77, P20 -£37, P11 -£30, EW19 -£7); not counted: SEG -£2,064 after the cancellation, P06 +£450 | £0 where the flat is ahead of its market (Market Driven, recency off) | 2026-12-31 |
| Manual cuts saved 26 Dec (a-reyhan-2712) | **11 entries**: P05 4-9 Jan -£173 (incl. engine), P13 15-31 Jan -£91 / -£86 and 8-9 Jan; P12 27 Dec +15% min 1; P06 26 Dec (moot) | each confirmed or reverted | 2026-12-27 |
| PriceLabs refresh | **t-pl-push-1811 day 40: all 19 under 24 h at about 07:01Z; interval 16/19; P12 / P06 31h30m; SEG refresh not pushed for about 21 h** | rule decided; trigger explained; 3 clean mornings | 2026-12-28 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights over £2 (P14 fixed)**; P20 17-21 Jan booked in Smoobu, open in PriceLabs; 3090701 / SEG / EW unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 11-25 Jan (copied-from-parent DSO); £30 apart on 3 Jan (OBA)**; rows 14 and 24 make them distinct | always different (policy) | 2026-12-28 |
| Unsellable nights (next 60) | **1 orphan (P20 16 Jan); 9 unsellable arrivals outside policy / numbers-only nights** (+ P04 13-14 Jan policy; P06 10-12 and 29-30 Jan numbers only) | 0 outside policy | 2026-12-28 |
| Barking two-listing risk | **1455 sells booked 2-3 Jan and 15-17 Jan and takes 2-night stays (day 58; two sections agree)** | 0 | 2026-12-27 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-31 |
| Eagle Wharf / SEG card vs like-for-like | **SEG New Year sold P25-P50 band (-20% vs P50); SEG 3-7 Jan kept P50 / -2%, 3-24 Jan wider P0 / -35%; EW13 27-29 Dec wider P50 / +9%; EW13 3-4 Jan room part £144.00 (< floor); EW February P25-P30 kept; EW monthly 0.68** | -10% or better; no card under the floor | 2026-12-31 |
| Missed compression | **£61.9 / 15 unit-nights** (market-backed £39.0 / 10); half term £88.2 / 15 | under 5 nights and under £30 | 2026-12-31 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-31; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.83; P20 5.0 (6); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **SEG cancellation:** the fee or payout on the cancelled 3-24 Jan Booking.com stay is NOT CHECKED (Smoobu keeps the original £3,978.68 incl. cleaning). Which promotions made the New Year stay about 0.620 of Standard, and the Standard rate itself: NOT CHECKED. A night-by-night Smoobu = PriceLabs check on SEG 2-25 Jan after the 06:56:50Z push: inferred from timing and one live read (comp-central), not from a file. Source: Booking.com extranet > Reservations (Scott Ellis); `get_listing_prices` 3588993 next run (rows 4, 28).
2. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 07:03:19Z; not retried, not bypassed). Unverified: Standard vs Smoobu (+15%), plan minimums and rate-plan restrictions (Room 1770470801), the stacks behind the SEG, P06 and P11 stays, whether the Visibility Booster is on for P06, how the reopened SEG and P06 nights display. Source: Booking.com extranet (rows 3, 27-29).
3. **P20 17-22 Jan:** which Airbnb layer made exactly 0.850 (and why no hidden 0.9) is NOT CHECKED. PriceLabs has not registered the stay (last refresh 26 Dec 07:25:20Z), so P20 `occupancy_next_30` 53% and `rate_leak_next_30` exclude it. Source: Airbnb > Reservations > price details; PriceLabs 3547481 after the next refresh (rows 5, 8).
4. **Schedule of the morning job and its skips:** why P12 and P06 missed the 26 Dec job (about 31 h), why EW19 / P04 / P08 missed the 25 Dec job, why the SEG 09:56:41Z refresh did not push: UNKNOWN. `get_user_logs` does not list Sync Now / Refresh All. `last_date_pushed` keeps only the latest push, so every interval is an upper bound. Source: PriceLabs support (row 8).
5. **Engine causes:** `reason` was pulled only on P05 4-9 Jan and SEG 12 Jan. The P06 +£450 (OBA / recency resetting), P05 10 Jan -£61 and 29 Dec -£191, P13 3-7 Jan -£9 to -£11, the SEG DSO range behind the -4% on 12 Jan, and customizations (OBA, Booking Recency) were not read today. Source: PriceLabs `get_listing_prices` with `reason`; Customizations (row 18).
6. **P13:** the DSO level before the 26 Dec saves on 8-9 and 15-31 Jan is not in the log ("-5% -> -8%" and "0% -> -8%" are inferences from price ratios); 3090701's overrides were not re-read; whether the parent link is intended: NOT CHECKED; neither twin was returned on 15-18 Feb (rotation cause NOT CHECKED). Source: PriceLabs 3090701 > Date-specific overrides; you (rows 14, 24).
7. **Other authors not in the data:** who changed P13 3090701 Monthly 20% -> 25%; whether anyone besides Reyhan uses the PriceLabs login (25 Dec: two different IP addresses on one login; 26 Dec: one IP address on one login). Source: Airbnb host activity; PriceLabs account users / you (rows 7, 15).
8. **1455:** checkout step not run, so bookability is NOT VERIFIED; its fees and its own bookings (not in Smoobu): NOT CHECKED. Source: Airbnb host > 1455 calendar (a one-line screenshot of 2-5 and 15-18 Jan settles it) (row 1).
9. **EW long stays and the Airbnb layer:** EW19's -£1,183.20 is an estimate; the 0.765 / 0.853 / 0.900 / 0.800 / 0.7225 tiers are inferred from exact fits, not read as settings. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb > Default pricing rules (row 5).
10. **P12:** owner agreement on the handback date; Booking.com and Vrbo status. NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (row 2).
11. **Vrbo** (proxy refused, 403), **Agoda** (not live) and **Direct** (no URL): NOT CHECKED. The Vrbo +8% and Direct -10% figures are unconfirmed defaults. Whether the Vrbo copies are live: NOT CHECKED.
12. **Comps:** thin samples: SEG kept n 0 on New Year, n 1 on 3-10 and 3-24 Jan; EW13 27-29 Dec kept n 1, wider n 6; P05 kept n 2-4 (Valentine n 2); P04 16-20 Feb comp n 1 (band used); P12 tonight band n 1. Survivor bias matters most for SEG and EW Christmas. P09 49956451 / 52679401 / 1501211872839579235 and P15 1528442618668335413 unpriced.
13. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace is usable only for P11, P12 (continuing) and P13, where STLY is incomplete; no STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.
14. **Events:** search-result summaries from official domains; www.theo2.co.uk could not be fetched (outside the network allowlist); no attendance figures. UNVERIFIED events dropped (list in Growth plays). Kick-offs TBC or conflicting: Carabao Cup, Arsenal v Brentford, Arsenal v Newcastle, Arsenal 20 Feb.
15. **Tonight's prices:** `prices.csv` starts 28 Dec; 27 Dec prices come from Smoobu (occupancy, channel) and `get_listing_prices` (P12). The 180-night floor / ceiling share is NOT CHECKED (60-night files). After 25 Feb own prices exist only for P20, both P13 twins, P04 and EW13 (market ^ pulls).
16. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped).
17. **Process note:** every PriceLabs call today went one per message **except one slip by the market analyst: two read-only `get_user_logs` calls (group and account) in one message; both returned 0 rows.** No write, sync or refresh was made. The occupancy analyst used the read-only `get_pms_reservations` only to confirm the new bookings and the SEG cancellation (status and dates; no guest data copied).
18. **Data hygiene:** kpi_pack `missing` lists market / comps / channel_checks as "empty" (built before those files were written); the 27 Dec SEG snapshot predates the cancellation; P12 check still says "no PriceLabs prices pulled"; `booked_price` moves daily, so the paid-vs-price and `rate_leak_next_30` lines drift without a booking; Smoobu pagination fault day 31; the Smoobu UTC+1 offset now rests on two records; the Booking.com 37 / 20 / 17 count is carried, not recounted (a-tidy).

```json
{
 "scoreboard": {
  "note": "27 Dec 2026. Last 30 nights = 27 Nov-26 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 146 - 8 + 4 = 142; £33,150.78 - £1,670.95 + £1,210.61 = £32,690.44, pack £32,690.45). Last 365 from kpi_pack portfolio_last365 (2,324 - 3 + 3 = 2,324; £439,721.83 - £756.64 + £1,095.61 = £440,060.80). Forward figures from Smoobu 27 Dec, handback-aware unless stated; SEG / EW unmapped and not in the portfolio totals. Proposals only: nothing was changed in PriceLabs, Smoobu or any OTA.",
  "items": [
   {
    "label": "Occupancy, last 30 (27 Nov-26 Dec, 14 units)",
    "value": "33.8% (142 n; 26 Dec 34.8%, 146 n)"
   },
   {
    "label": "ADR, last 30",
    "value": "£230.21 (26 Dec £227.06)"
   },
   {
    "label": "RevPAR, last 30",
    "value": "£77.83 (26 Dec £78.93)"
   },
   {
    "label": "Revenue, last 30",
    "value": "£32,690.45"
   },
   {
    "label": "Last 365",
    "value": "2,324 n / £440,060.80 / 49.0% / ADR £189.35 / RevPAR £92.74"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "36.7% (77/210, £18,422.19); continuing 35.8% (86/240)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "25.1% (99/395, £23,039.54); continuing 23.7% (108/455)"
   },
   {
    "label": "Forward ADR / RevPAR next 30",
    "value": "£239.25 / £87.72"
   },
   {
    "label": "Pickup since 26 Dec",
    "value": "mapped +1 booking / +5 n / +£868.70; SEG net -17 n / -£2,222.94 (unmapped)"
   },
   {
    "label": "Pickup 7 days (mapped)",
    "value": "5 bookings / 31 n / £6,840.04"
   },
   {
    "label": "Scott Ellis next 30",
    "value": "20.0% (6/30) vs 34% (26 Dec 80.0%)"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£6,908.27 confirmed / £9,507.13 incl. estimates; 14 of 15"
   },
   {
    "label": "Engine cuts overnight",
    "value": "about £457"
   },
   {
    "label": "PriceLabs refresh interval",
    "value": "16/19; P12 / P06 31h30m"
   },
   {
    "label": "RGI",
    "value": "UNKNOWN (no comp occupancy)"
   },
   {
    "label": "Rating (Airbnb)",
    "value": "4.21-4.74 vs comp medians 4.50-4.83; P20 5.0 (6)"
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
   "title": "Unchanged 27 Dec (row 42): before Agoda goes live, size its commission against the Booking.com net (today's SEG Booking.com stay netted £60.63 per £100 Smoobu)",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 59 (row 5): P20 17-22 Jan paid exactly 0.850 of £1,022 (-£153.30), 5 n, lead 22, no policy discount and no hidden 0.9; ledger £6,908.27 confirmed / £9,507.13 incl. estimates; 14 of 15 post-21 Oct bookings below policy. Read the P20 breakdown first, then the Smoobu Default pricing rules; change nothing until read",
   "gbp": 6908.27
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 42): free Airbnb fixes (lift P13 / P04 / P12; view / balcony); P13 twin rotation continues (neither twin returned on 15-18 Feb; cause NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Updated 27 Dec (row 28): Booking.com 37 / 20 / 17 since 24 Oct carried (recount NOT CHECKED); plus the unmapped SEG 3-24 Jan 21-night cancellation (26 Dec 09:56:58Z, 8 days out); read fee or payout",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 42): deadline passed (20 Nov); no decision recorded",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 27 Dec (row 13): no cut removed; deeper cuts saved 26 Dec on P05 and P13 (rows 10, 14); P11 3-14 Jan -10% -> -5% (+£98 list), February 7-16 -2% -> +3% (+£100); EV £38",
   "gbp": 38.0
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 26 (rows 6, 21): EW13 28 Dec min 2 -> 1 at £270 (price held); 3 Jan +20% -> +26% (card room £144.00 under the £150 floor); 8-22 Feb -3% -> 0% (+£101); floor 150 -> 165; offer and mapping your call; EW19 30 Dec £338 hold",
   "gbp": 6.0
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 42): extra-guest fees carried; confirm or record",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 27 Dec (row 9): 4-14 + 18 Jan -10% -> +5% (£1,476 -> about £1,722); 19-31 Jan -10% -> 0% (£1,682 -> about £1,869); 1-17 Feb -5% -> -2%; 18-20 Feb -5% -> +5%; comp-east P25-P33 with ranges +16% to +45%; 4-18 Jan 12 of 12 under market P25; EV £167 (stated override cap)",
   "gbp": 167.0
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 42): Booking.com Monthly-plan 28-night minimum not evidenced as enforced (WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 37): visible 12% early booking not in policy: yours, or 0%; P05 29 Apr-8 May paid 0.7225",
   "gbp": null
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 19 (row 3): PriceLabs registered 13-21 Jan on 26 Dec 19:57:24Z; engine raised 19 open nights £4,015 -> £4,465, 0 at the £200 floor; confirm (with a guest-paid floor and the Visibility Booster answer) or revert",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Updated 27 Dec (row 28): no Booking.com discount change proposed (policy); open the SEG 29 Dec-2 Jan (about 0.620 of Standard, estimate), P06 13-21 Jan and P11 1-7 Feb reservations to see which plans stacked",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 24, decide today (row 2): Reyhan saved 27 Dec +15% min 1 (26 Dec 19:55:46Z), £262 -> £336, unsold at 07:00Z; missed the 26 Dec job (31h30m12s); 51 open nights £10,348; handed back or continuing",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (row 22): 6-9 Jan -10% -> 0% (£803 -> about £892, +£89); 10-14 Jan -10% -> -5% (£906 -> about £952, +£50); hold 27 Dec and from 15 Jan; conditional EV £32",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Seventeenth day (row 33): keep base 270 on both twins and record it; 250 not supported (+26.2% vs P50 £214; January P0-P86 with DSOs)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Updated 27 Dec (row 26): record darts_override_24oct scope; P20 base 330 vs policy 350; P13 base; the OBA prices the twins apart on 3 Jan (£149 vs £179)",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 35): 5.0 (6) vs comp median 4.705 (20); read and answer the sixth review",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Re-sized 27 Dec (row 11): 16-21 Jan part moot (17-22 Jan sold at the cut, 0.850); 3-7 Jan -10% -> 0% (+£117); 16 Jan min 3 -> 1 and -8% -> 0% (+£19); 22-23 Jan 0% (+£39); 24-27 Jan -4% (+£35); EV £106",
   "gbp": 106.0
  },
  {
   "id": "a-reyhan-0912",
   "status": "open",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "Updated 27 Dec (row 17): P05 29 Dec +300% min 1 gap-blocker £1,788 (engine -£191) open on Airbnb at £1,367.82: confirm intent; P20 26 Dec block part moot (night passed)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Unchanged 27 Dec (row 42 / Base review): P05 base 580 record it; P04 base 200 vs your 220; P20 330 vs your 350",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 27 Dec (row 14): P13 15-18 Jan P0 / -27.1% for an eleventh day; deepened to -8% on 26 Dec; recommended 15-20 Jan 0% / -1% (twins distinct)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Updated 27 Dec (rows 9, 11): P04 4-31 Jan -10% still live (row 9); P20 3-7 Jan -10% / 15-27 Jan -8% still live (row 11)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Updated 27 Dec (row 4): SEG part WITHDRAWN (24 Jan-16 Feb +£605 no longer supported after the 3-24 Jan cancellation; comps fix-listing); P05 / P20 February -2% and P20 min 180 carried",
   "gbp": null
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Seventh day, not reverted and deepened on 26 Dec (rows 9, 10, 14): P05 4-9 Jan now -10% (row 10), P04 January (row 9), P13 January (row 14)",
   "gbp": 167.0
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Sixth day, not applied (row 6): EW13 28 Dec min 1 (tomorrow night), 3 Jan +26%, 8-28 Feb 0%; P11 30 Jan min 2 / 31 Jan min 1",
   "gbp": 48.0
  },
  {
   "id": "a-reyhan-2312",
   "status": "open",
   "prop": "P12 SEG EW13 P20 P06 P11",
   "priority": "high",
   "title": "Updated 27 Dec (row 7): 25 Dec saves still open: P11 3-14 Jan -10% (row 13); P14 minimum 565 -> 536 (Smoobu now £536 on every open night; confirm or revert); EW13 25-29 Dec -10% recognised; still open: who else uses the login (25 Dec: two different IP addresses on one login)",
   "gbp": null
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 27 Dec (row 42): P06 13-20 Jan now in PriceLabs (fixed); P14 PriceLabs = Smoobu (fixed); new: P20 17-21 Jan sold but open in PriceLabs; 27 Dec SEG snapshot predates the cancellation; SEG / EW not in id_map; Smoobu pagination fault day 31; pack built before market / comps / channel_checks",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 42): titles for Barking and Camden; P05 Airbnb title",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 27 Dec (row 36): extra 15% £318.33 on P20 27 Dec-3 Jan; today's P20 17-22 Jan 0.850 is the same size of layer; Flexible-test comparison overdue",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Updated 27 Dec (row 28): open the SEG 29 Dec-2 Jan breakdown (0.713 of Smoobu, about 0.620 of Standard)",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com WAF 07:03:19Z) (row 29): screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 3-6 Jan £350 / £333 / £317 / £331; P06 13-20 Jan",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 27 Dec (row 28): not verified (WAF 07:03:19Z); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 42): commission on cleaning carried (P06 13-21 Jan 18.0% of room + cleaning)",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 27 Dec (row 41): two replacements (P06 1700204078606711134 -> 1445115792508046593; SEG 40810873 -> 1154509025835388096, both HTTP 410); P09 three and P15 one comp unpriced; enable PriceLabs Competitor Listings for RGI",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Unchanged 27 Dec (row 5): EW13 4 Jan-8 Feb 35 n £4,251.36 = 0.6800 of £6,252 (-£750.24 exact, arrives in 8 days); EW19 31 Dec-21 Feb -£1,183.20 estimate (arrives in 4 days); stop last-minute rules on 28+ night stays",
   "gbp": 750.24
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "Fifth day, not applied (row 16): P05 17-18 Feb -2% -> +3% (+£41); P13 15-16 Feb and 20 Feb +5% on both twins (+£36 / +£18); EV £21",
   "gbp": 21.0
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Updated 27 Dec (row 19): new orphan P20 16 Jan (min 3 -> 1, row 11); SEG 2 Jan min 1 (row 4); EW13 28 Dec (row 6); P11 30-31 Jan; P05 11 / 27-28 Jan / 5 Feb; record the rule",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 40): Notting Hill Vrbo copy push on, last push 24 Feb 2026 (306 days): keep or remove",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 58, not fixed (row 1): unsynced 1455 on sale over booked 2-3 Jan and 15-17 Jan, same totals in channel and comp-east (e.g. 2-5 Jan £599.41 / £600); the 2-4 Jan stay starts in 6 days; block today, then unlist or map",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 39): Barking 1657 Weekly 18% -> 15% (policy); last-minute 15% keep or 0%",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 42): St John's Wood 6-9 Nov paid 0.639x PriceLabs: send the price breakdown",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 27 Dec (row 20): check only: Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb, 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 37): long stay 10% from 5 nights live; keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 36, stage 1 (row 12): DSO 13-16 Feb -2% -> +10% (£1,612 -> about £1,809, +£197); comp-central 12-16 Feb P0 / -29% kept (n 2); SJW 13 / 14 Feb +17.2 / +11.8 vs STLY; EV £74",
   "gbp": 74.0
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 35): P06 4.36 (14) vs comp median 4.68 (36.5)",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 27 Dec (row 25): confirm Camden is not handed back and record it; gates row 13",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 27 Dec (row 32): payout on the cancelled 9-14 Dec stay and Standard terms NOT CHECKED; stricter terms inside 14 days your call (SEG cancelled 8 days out)",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 27 Dec (row 30): Booking.com 9-14 Dec stay, £502.80 for 5 n: open the reservation (about £345-£521 at stake, estimate)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 27 Dec (row 31): Airbnb 28 Nov-1 Dec reduced after check-out; check Earnings > Transaction history (£260.30 not verified)",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 42): Shepherd's Bush 12-16 Oct commission 26.3%: re-test",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 38): long stay 10% on 5+ nights on both twins: keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 27 Dec (seventh day on 3090701) (row 15): Airbnb Monthly 25% on both P13 listings -> 20% (policy); 3-31 Jan -£226.55 / -£236.90 vs 20%",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 35): 3090701 4.46 (13), 3064856 4.21 (14) vs comp median 4.76 (17)",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 27 Dec (row 42): delivery date (or cancelled) not given; update policy",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 39 (row 23): Airbnb capacity 6 vs policy max 4 guests: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 27 Dec (row 34): live 3-7 Jan min 2, 15-27 Jan min 3, 28-30 Jan min 2, 1-24 Feb min 4 (19 open nights at min 4+); state the rule",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 27 Dec (row 18): OBA Market Driven on P05 (-15% at 53.3% vs 38%) and P20 first; leave SEG OBA (-20% at 20% vs 34%); recency off; about £457 unlogged engine cuts overnight",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 40 (row 8): all 19 under 24 h at about 07:01Z; interval 16/19; P12 31h30m12s and P06 31h29m59s skipped the 26 Dec job; SEG refresh 26 Dec 09:56:41Z not pushed for about 21 h; P20 sale not registered",
   "gbp": null
  },
  {
   "id": "t-scott-ellis-2011",
   "status": "done",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "DONE 27 Dec (moot): NYE 29 Dec-2 Jan sold on Booking.com 26 Dec at the stored price, £401.44 / n (0.713 of Smoobu), netting £60.63 vs £60.84 per £100 on the Airbnb card; the January offer question moves to t-seg-cancel-2712",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Updated 27 Dec (row 27): bookability shown by two Booking.com reservations (10 and 26 Dec); read Room 1770470801 rate-plan restrictions (3 Jan min 4; 2-4 Jan sells only at min 2)",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1812",
   "status": "done",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "DONE 27 Dec (moot): the 29 Dec-2 Jan test stay sold on Booking.com; Scott Ellis is bookable there; restrictions stay under t-seg-bcom-1112",
   "gbp": null
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 15 (row 27): every Scott Ellis Airbnb card = 0.720 x Smoobu + £165 per stay vs £150 cleaning; find the £15",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Unchanged 27 Dec (row 42): connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  },
  {
   "id": "t-seg-cancel-2712",
   "status": "open",
   "prop": "SEG",
   "priority": "critical",
   "title": "New 27 Dec (row 4): Booking.com 3-24 Jan (21 n, £3,828.68 room) cancelled 26 Dec 09:56:58Z; next 30 24/30 -> 6/30 = 20.0% vs NW8 34%; read the cancellation fee or payout (NOT CHECKED); hold every price 2 Jan-16 Feb (engine already cut 2-25 Jan £8,329 -> £6,265; comps fix-listing); keep the existing 20% offer on 2-23 Jan, add nothing; 2 Jan min 2 -> 1; re-read 30 Dec",
   "gbp": null
  },
  {
   "id": "a-reyhan-2712",
   "status": "open",
   "prop": "P05 P13 P12 P06",
   "priority": "high",
   "title": "New 27 Dec (rows 7, 10, 14): Reyhan's 11 saves on 26 Dec (one IP address on one login): P05 4-9 Jan -8% -> -10% and 12-31 Jan -10% (recommend 0% / -8% / 0%, +£411 list, EV £167); P13 8-9 and 15-31 Jan -8% copied to the twin (recommend comp-west's distinct set, EV £25); P12 27 Dec +15% min 1 (row 2); P06 26 Dec +15% (moot): confirm or revert",
   "gbp": 192.0
  },
  {
   "id": "t-p13-parent-2712",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "New 27 Dec (row 24): 3090701 is a DSO child of 3064856 ('copied from parent'); the 26 Dec saves copied, so 15 open nights 11-25 Jan are priced identically (e.g. 15 Jan £164 / £164), against policy twin_listings; give 3090701 its own DSO rows, one point lower",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "occupancy",
   "severity": "critical",
   "ref": "SEG",
   "title": "Booking.com 3-24 Jan (21 n, £3,828.68 room) cancelled 26 Dec 09:56:58Z (Smoobu modifiedAt 10:56:57); next 30 24/30 -> 6/30 = 20.0% (£5,009.48 -> £2,392.94) vs NW8 34%",
   "evidence": "Smoobu 27 Dec; read-only get_pms_reservations (status and dates only)"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "SEG",
   "title": "New Year 29 Dec-2 Jan sold on Booking.com 26 Dec (08:00 Smoobu), 4 n £1,605.74 room = £401.44 / n, 0.713 of Smoobu; on a UTC+1 Smoobu clock it predates the 07:33:19Z push (price in force £2,251)",
   "evidence": "Smoobu 27 Dec; pricelabs push log"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "SEG",
   "title": "Engine cut 2-25 Jan from £8,329 to £6,265 (-£2,064; OBA +9% -> -20%) after the cancellation; the 09:56:41Z refresh did not push for about 21 h",
   "evidence": "prices.csv; get_listing_prices reason (12 Jan); last_date_pushed"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "2-25 Jan 24 of 24 nights between the NL P25 and P50; 3-7 Jan kept P50 / -2%; recommend(0.20, 0.34) fix-listing on every stay: hold prices, keep the offer, add nothing; 24 Jan-16 Feb +£605 withdrawn",
   "evidence": "comps; market.csv; recommend()"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Unsynced 1455 still sells over booked 2-3 Jan and 15-17 Jan: 2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64 and 15-18 Jan £543.57 etc. (day 58); comp-east finds the same totals",
   "evidence": "Airbnb search 07:01:28-07:02:14Z; comp-east 06:57:32-06:57:47Z"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P20",
   "title": "P20 17-22 Jan Airbnb paid £868.70 = 0.850 exactly of the £1,022 in force (-£153.30), 5 n, lead 22: no policy discount applies and no hidden 0.9; ledger £6,908.27 confirmed / £9,507.13 incl. estimates; 14 of 15",
   "evidence": "Smoobu 27 Dec; prices.csv 26 Dec 07:25:21Z push"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P20",
   "title": "P20 17-22 Jan sold at guest-paid £203.74 / n = P20 / -18.6% vs like-for-like median £250.40 (n 10), 4.3% under the x0.85 line",
   "evidence": "comps 17-22 Jan"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P20",
   "title": "New orphan 16 Jan (1 n, min 3, £213) between the 8-16 Jan check-out and the 17 Jan arrival; P20 next 30 20/30 = 66.7% vs 28%",
   "evidence": "Smoobu 27 Dec; kpi_pack gaps"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P20",
   "title": "17-21 Jan sold in Smoobu but still open in PriceLabs (last refresh 26 Dec 07:25:20Z); P20 occupancy_next_30 53% understated",
   "evidence": "prices.csv; listings.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P05",
   "title": "Reyhan 26 Dec 19:56:35-19:56:41Z: 4-9 Jan -8% -> -10% and 12-31 Jan -10%; 4-9 Jan £2,168 -> £1,995 (incl. engine); 4 Jan reason OBA -15% + DSO -10%",
   "evidence": "get_user_logs; get_listing_prices reason"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "At -10% P05 4-12 Jan is kept P0 on every stay (-7% to -16%); 21-29 Jan P25-P33; every 0% stay inside the +9.6% quality line (4.74 (43) vs 4.50 (17))",
   "evidence": "comps; recommend()"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P13",
   "title": "Reyhan 26 Dec: 8-9 and 15-31 Jan -8% min 3 copied to 3090701 (DSO child of 3064856) and the Vrbo copy: twins identical on 15 open nights 11-25 Jan (policy twin_listings)",
   "evidence": "get_user_logs; prices.csv"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "15-18 Jan P0 / -27.1% for an eleventh day (14.3% / 17.2% under the quality lines); 10-13 Jan P25; 25-31 Jan P43-P64 (hold)",
   "evidence": "comps; recommend()"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Monthly 25% on both listings (seventh day on 3090701): 3-31 Jan -£226.55 / -£236.90 vs policy 20%",
   "evidence": "Airbnb cards"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "Reyhan 27 Dec +15% min 1 (26 Dec 19:55:46Z), £262 -> £336, unsold; P12 skipped the 26 Dec job (31h30m12s); handback day 24",
   "evidence": "get_user_logs; last_date_pushed; Smoobu"
  },
  {
   "agent": "comp-east",
   "severity": "medium",
   "ref": "P12",
   "title": "If continuing: 6-9 Jan P0 / -19.5% (range +6% to +24%), 10-13 Jan P33 / -12.5%; tonight's +15% P88 (band n 1) not supported",
   "evidence": "comps; recommend()"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P06",
   "title": "PriceLabs registered 13-21 Jan on 26 Dec 19:57:24Z (31 h late, via a save); engine +£450 on 19 open nights (£4,015 -> £4,465), 0 at £200; reopening still unconfirmed (day 19)",
   "evidence": "prices.csv; get_user_logs"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Refresh interval 16/19; P12 31h30m12s, P06 31h29m59s, P02 24h00m10s; job start 06:31:54Z; t-pl-push-1811 day 40",
   "evidence": "last_date_pushed"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "About £457 of unlogged engine cuts on sellable open nights overnight (P05 -£306, P13 -£77, P20 -£37, P11 -£30, EW19 -£7)",
   "evidence": "prices.csv 26 vs 27 Dec"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P14",
   "title": "Smoobu now £536 on every open night (= PriceLabs); 60 of 60 at the minimum; 0% booked next 60; the 565 -> 536 minimum still awaits confirm or revert",
   "evidence": "prices.csv; Smoobu"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "EW13",
   "title": "28 Dec unsellable at min 2 (sixth day); min 1 at £270 est. card £344.40 vs wider median £337 (n 6); 3-4 Jan card room £144.00, £6.00 under the £150 floor (3 Jan +26%)",
   "evidence": "comps; Airbnb cards"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "EW13",
   "title": "8-28 Feb -3% (Reyhan 21 Dec) prices EW13 at P25-P30 kept; revert to 0% (8-22 Feb +£101)",
   "evidence": "comps"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "EW13 EW19",
   "title": "Long stays paid 0.68: EW13 4 Jan-8 Feb -£750.24 exact (arrives in 8 days), EW19 31 Dec-21 Feb -£1,183.20 estimate (arrives in 4 days)",
   "evidence": "Smoobu; channel §4"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P11",
   "title": "3-28 Jan recommend fix-listing (27% vs 34%): the 25 Dec -10% cuts are not supported; NL 12 of 12 nights 3-14 Jan under P25; February 7-16 P12-P25",
   "evidence": "comps; market.csv"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P11",
   "title": "Masters snooker 10-17 Jan: P11 12 Jan £14.1 under F, the largest missed-compression gap; missed compression £61.9 / 15 unit-nights (market-backed £39.0 / 10)",
   "evidence": "market.csv; events"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "January P25-P33 with ranges +16% to +45%; 4-18 Jan 12 of 12 nights under market P25; 16-20 Feb -23.8% vs band; Barking 18-20 Feb +22 to +24 vs STLY",
   "evidence": "comps; market.csv"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P05",
   "title": "SJW 13 / 14 Feb +17.2 / +11.8 vs STLY; P05 14 Feb £5.3 under F; half term £88.2 over 15 unit-nights",
   "evidence": "market.csv"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P20",
   "title": "CW 3-6 Jan +7.8 / +3.8 / +4.9 / +2.7 vs STLY (3 Jan compressed); 27 Jan compression withdrawn (CW -0.5; Arsenal v Sabah UNVERIFIED)",
   "evidence": "market.csv; events"
  },
  {
   "agent": "market",
   "severity": "low",
   "ref": "Portfolio",
   "title": "UNVERIFIED events dropped: Jack Whitehall, BLOK3, Arsenal v Liverpool date, Arsenal 27 Jan / 3 Mar / 20 Mar, Lunar New Year, UCL, Five Finger Death Punch, Two Door Cinema Club; theo2.co.uk outside the allowlist",
   "evidence": "web search summaries"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Airbnb 14-day monitor (mapped) 6 / 35 n / £206.60 vs 6 / 36 / £201.33 (+2.6%, mix); excluding P05 -24.9%; all flats -22.1%",
   "evidence": "Smoobu"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "SEG",
   "title": "Booking.com live NOT CHECKED (AWS WAF 07:03:19Z); markup 0 of 5 evidenced; SEG Standard for 3-6 Jan £350 / £333 / £317 / £331",
   "evidence": "Booking.com attempt"
  },
  {
   "agent": "comp-central",
   "severity": "low",
   "ref": "Portfolio",
   "title": "Comp replacements: P06 1700204078606711134 -> 1445115792508046593, SEG 40810873 -> 1154509025835388096 (HTTP 410)",
   "evidence": "comps config"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Last 30 33.8% / ADR £230.21 / RevPAR £77.83 (142 n, £32,690.45): window roll only; next 30 handback-aware 36.7% (77/210); next 60 25.1%",
   "evidence": "kpi_pack; Smoobu"
  },
  {
   "agent": "pricelabs",
   "severity": "low",
   "ref": "Portfolio",
   "title": "rate_leak_next_30 moves (P04 -19.0 -> -14.1, P05 -13.0 -> -10.7, P20 -31.3 -> -28.5) are booked_price drift; P06 -31.7 -> -44.6 is the late registration: not gains or losses",
   "evidence": "kpi_pack"
  },
  {
   "agent": "occupancy",
   "severity": "low",
   "ref": "Portfolio",
   "title": "Process: one slip by the market analyst (two read-only get_user_logs calls in one message, both 0 rows); no write, sync or refresh",
   "evidence": "agent logs"
  }
 ],
 "top5": [
  "Block 2-4 Jan and 15-18 Jan on the unsynced Barking listing 1455 today (day 58; the 2-4 Jan stay starts in 6 days), then unlist or map it",
  "Scott Ellis: read the fee or payout on the cancelled 3-24 Jan Booking.com stay (-21 n, -£3,828.68); hold every price (engine already cut 2-25 Jan to £6,265; comps fix-listing), keep the existing offer, add nothing; 2 Jan min 1; re-read 30 Dec",
  "Decide P12 (day 24) and P06 (day 19); read the P20 17-22 Jan Airbnb breakdown (0.850 with no policy discount) then the Smoobu Airbnb rules (a-airbnb-rules, day 59); set both P13 Monthly discounts to 20%",
  "Confirm or revert Reyhan's 26 Dec saves (a-reyhan-2712): P05 back to 0% / -8% / 0% (+£411 list); P13 to comp-west's distinct set and break the parent link; plus EW13 28 Dec min 1 (tomorrow), P11 3-14 Jan -5%, P11 30-31 Jan, P20 16 Jan min 1",
  "Undo the PriceLabs discounts the comps reject: P04 January +£246 / +£187 and February; P20 +£210; P05 Valentine +£197; EW13 February +£101 and 3 Jan +26%; P11 February +£100; half term; OBA Market Driven on P05 and P20"
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed 26 Dec 07:01:15Z and 27 Dec 06:58:05Z with no save"
  },
  {
   "ref": "P02",
   "change": "Intentional block; push 27 Dec 00:11:54Z (24h00m10s); Vrbo copy last push 24 Feb 2026 (306 days)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; engine -£100; below the 3-BR P25 on 56 of 60 dates"
  },
  {
   "ref": "P04",
   "change": "No save; 1455 still on sale over booked 2-3 and 15-17 Jan (day 58); next 30 36.7%"
  },
  {
   "ref": "P05",
   "change": "Reyhan 4-9 Jan -10% and 12-31 Jan -10% (26 Dec); 4-9 Jan £2,168 -> £1,995; engine -£306; next 30 53.3%"
  },
  {
   "ref": "P06",
   "change": "PriceLabs registered 13-21 Jan; engine +£450 on 19 open nights, 0 at £200; skipped the 26 Dec job; next 30 53.3%"
  },
  {
   "ref": "P07",
   "change": "Intentional block; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back"
  },
  {
   "ref": "P09",
   "change": "Handed back; three comps unpriced"
  },
  {
   "ref": "P10",
   "change": "Handed back"
  },
  {
   "ref": "P11",
   "change": "No save; 3-14 Jan still -10%; 30-31 Jan still min 3; next 30 23.3%, pace -49.9%"
  },
  {
   "ref": "P12",
   "change": "Day 24; Reyhan 27 Dec +15% min 1, £336 unsold; skipped the 26 Dec job; 26 Dec lapsed £262"
  },
  {
   "ref": "P13",
   "change": "Reyhan 8-9 and 15-31 Jan -8% copied to 3090701: twins identical 11-25 Jan; 15-18 Jan P0 eleventh day; Monthly 25% on both"
  },
  {
   "ref": "P14",
   "change": "Smoobu now £536 on every open night (= PriceLabs); 26 Dec and tonight unsold"
  },
  {
   "ref": "P15",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P16",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P17",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P18",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P19",
   "change": "Not connected (t-unmapped)"
  },
  {
   "ref": "P20",
   "change": "Sold 17-22 Jan on Airbnb at 0.850 of £1,022 (-£153.30); not in PriceLabs; new orphan 16 Jan; next 30 66.7%"
  },
  {
   "ref": "Scott Ellis",
   "change": "New Year sold on Booking.com (£401.44 / n, 0.713); 3-24 Jan Booking.com stay cancelled (-21 n, -£3,828.68); 2-25 Jan open £6,265 after engine -£2,064; next 30 20.0%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "26 Dec lapsed unsold; tonight £232 open; 28 Dec still min 2 (sixth day); 3-4 Jan card room £144.00 under the floor; rec base 292 -> 301; next 30 90.0%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "30 Dec £338 min 1; rec base 308 -> 307; next 30 96.7%; 52-night stay arrives 31 Dec"
  }
 ],
 "base_review": [
  {
   "ref": "P01",
   "base": "253 / 253",
   "recommendation": "Off the agenda",
   "reason": "handed back"
  },
  {
   "ref": "P04",
   "base": "200 (your 220) / 199",
   "recommendation": "Confirm 200 and record, or revert to 220",
   "reason": "next 30 36.7% vs 19%; +14.3% vs 2-BR P50 £175; levers are DSOs and OBA"
  },
  {
   "ref": "P05",
   "base": "580 / 546",
   "recommendation": "Hold 580 and record it",
   "reason": "next 30 53.3% vs 38%; q +0.096; +3.8% vs 4-BR P50 £559"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only)",
   "reason": "reopening unconfirmed; -14.6% vs P50 £418"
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
   "recommendation": "Hold 286",
   "reason": "23.3% vs 34%; +1.1% vs P50 £283; recommend fix-listing"
  },
  {
   "ref": "P12",
   "base": "299 / 290",
   "recommendation": "Hold; handback decision first",
   "reason": "+45.1% vs 2-BR P50 £206; continuing 30.0% vs 33%"
  },
  {
   "ref": "P13",
   "base": "270 / 250 and 254",
   "recommendation": "Keep 270 and record it (seventeenth day)",
   "reason": "23.3% vs 30%; +26.2% vs P50 £214"
  },
  {
   "ref": "P14",
   "base": "565 / min 536 / rec 524",
   "recommendation": "Numbers only",
   "reason": "0% vs 27%; 60 of 60 at the minimum (special setup)"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 335",
   "recommendation": "Confirm 350 or record 330",
   "reason": "66.7% vs 28%; +31.5% vs P50 £251"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+16.0% vs 3-BR P50 £388; next 30 20.0% vs 34% after the cancellation; engine already cut the open run £2,064; comps fix-listing"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 301",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs 1-BR P50 £173; next 30 90.0% (long stay); 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / 307",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs P50 £173; next 30 96.7% (long stay)"
  }
 ]
}
```
