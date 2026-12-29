# Seeker Estates - Daily revenue report, 2026-12-28 (Monday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks, relisting and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-28/kpi_pack.json` and `kpi_summary.md`. Headline last 30: 141 n / £32,824.90 / 33.6% / ADR £232.80 / RevPAR £78.15.
  - **Failing check lines:** paid-vs-price on **P06 (-36%)** and **P20 (-20%)**; "not in PriceLabs" on P15-P19. Warnings: **P05 calendar 3% blocked "reason unknown"** (the new 29 Dec Smoobu block, section 9), P11 paid-vs-price (-10%), P11 booked vs market (17% vs 34%), P13 booked vs market (17% vs 30%). P14 100% at its £536 minimum (special setup: numbers only).
  - The paid-vs-price lines use today's `booked_price`, which PriceLabs moves daily (channel §10). P20's move from -16% to -20% is PriceLabs registering 18-21 Jan, not a new leak.
  - kpi_pack still lists `market.csv`, `comps.csv` and `channel_checks.csv` as "empty" (built at 06:54Z, before the agents wrote them). ARI, RGI and price percentiles are null; `direct_share`, `channel_mix` and `pickup_7d` are null in the pack (pickup is taken from occupancy).
- All seven sections in `reports/2026-12-28/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-27/daily-report.md` (yesterday; same structure used here), the dashboard action list (28 Dec, before this step: **65 open**), the full id list (**199 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18-28 Dec are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 27 -> 28 Dec: **+2 rows (724)**: P20 Booking.com 22-28 Feb and P05 Airbnb 18-24 Apr. No row dropped out. Scott Ellis, EW13 and EW19 are not in the file: read by Smoobu GET (occupancy, channel, comp-central).
  - `prices.csv` 27 vs 28 Dec on the 29 Dec-25 Feb overlap. **`prices.csv` starts 29 Dec**: tonight comes from the Smoobu live pull (occupancy, channel) or `get_listing_prices` (pricelabs, EW13 28-29 Dec).
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (comp-west 2,546 + comp-central 3,481 + comp-east 2,480 = 8,507 data rows) and `channel_checks.csv` (52 Airbnb rows, channel).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4" and "adults" are search parameters; Airbnb listing ids are listing ids. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02 / P03 / P07 are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date. Its Smoobu block still starts **31 Jan 2027**. The reopened 4-30 Jan stays with you as "confirm or revert" (day 20). No P06 price is proposed; Reyhan's new P06 -2% saves are reported as numbers.
- **P14** gets numbers only (special setup). Today it is the one listing with a stale push (section 4); that is a refresh question, not a price proposal.
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). They are still identical on 16 open nights 12-26 Jan (pricelabs, comp-west). Every P13 row below keeps them distinct.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).** No min 1 or 2 is proposed on any P04 night, including the unsellable 13-14 Jan. **The unsynced copy 1455 still accepts 2-night stays** (channel, comp-east; row 1).
- **`darts_override_24oct`: not re-raised.**
- **Not raised again:** the Booking.com +15% markup and derived plans; the Visibility Booster (today's P20 Booking.com commission is exactly 15% of room plus cleaning, so there is no booster question: conflict 6); the 15% weekly / 20% monthly stay discounts (only the gaps beyond them); Booking.com promotion stacking (size only: the P20 22-28 Feb stay is sized, not called unexplained).
- **Handbacks.** P01, P08, P09 and P10 are out. **P12 is out after 13 Dec per policy and is shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **Reyhan saved 12 listing-level entries on 27 Dec, 19:59:07-20:03:06Z, from one IP address on one login** (pricelabs; 0 group / account entries). No base, min, max or sync change.
  - The new entries go to you as **"confirm or revert"** under a new id, **a-reyhan-2812** (no done id reused). Where the evidence supports the edit it is recognised as such (P20 16 Jan min 1; P20 18-21 Feb min 3 with the -2% removed; P05 11-25 Feb -2% -> -1%; EW13 23-28 Feb -5%). The 26 Dec entries stay under a-reyhan-2712.
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night. P05 4-9 Jan is exact from the PriceLabs `reason` (comp-central).
- Live price = PriceLabs `price` in `prices.csv` 28 Dec. It equals Smoobu on every mapped open night with a Smoobu column (pricelabs M1: 0 nights over £2). market notes that the `price` field and "Your Price" (`user_price` / `booked_price`) differ on 120 open nights; the evidence that `price` is what is on sale is the Smoobu match and the P20 16 Jan Airbnb card (£382 = 0.765 x £303 + £150; comp-east, comp-west). That is an inference; the live value is NOT CHECKED by a direct read.
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Scratch arithmetic: `/tmp/claude-0/s/091863761857/scratchpad/strategy28/ev.py`.
- Bounds: `listings.csv` 28 Dec. Base, min, max and sync are unchanged on all 23 listings (pricelabs: `listings.csv` 27 vs 28 Dec differs only in push times).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **Two records suggest Smoobu displays UTC+1** (the P11 block, 20 Dec; the SEG cancellation, 26 Dec). channel converts Smoobu `created-at` on that basis today: P20 22-28 Feb made 27 Dec 17:02 (Smoobu) = 16:02Z; P05 18-24 Apr made 28 Dec 03:08 (Smoobu) = 02:08Z.
- **Where it could matter today, it does not:** the P20 sale falls between the 26 Dec 07:25:21Z and 27 Dec 20:01:46Z P20 pushes on either reading, so the price in force was the Smoobu rate read at 27 Dec 06:57:37Z (£1,388). The P05 sale falls after the 27 Dec 20:00:11Z P05 push on either reading (£3,737). The two Smoobu blocks (27 Dec 10:15 and 12:33 Smoobu) have no PriceLabs save near them on either reading.
- London is on GMT in December, so "tonight" = 28 Dec, 23:00 London = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-28 Dec are in the container; nothing older.
   - Smoobu availability changes (occupancy): **P20 22-25 Feb closed (the sale; 26-27 Feb were outside yesterday's pull); P05 29 Dec closed (block); EW13 3 Jan closed (block).** No other unit changed availability.
   - Min-stay changes on open nights: **P20 16 Jan 3 -> 1 (and £213 -> £303)**; **SEG 2 Jan 2 -> 3** (£391 -> £404; every SEG open night 2-26 Jan now min 3); 4 -> 3 on P06 8-10 / 22-24 / 29-30 Jan, P05 2 Feb and 11-25 Feb, P20 18-21 Feb, EW13 12-13 and 19-20 Feb; window edge P12 25 Feb. All of these are Reyhan's 27 Dec saves except the window edge (pricelabs log).
2. **Gross pickup: 2 bookings / 12 n / £3,905.99 room, both mapped, no cancellation anywhere** (occupancy; channel, comp-central and comp-east agree):
   - **P20 Booking.com 22-28 Feb (6 n, lead 57), £1,047.20 room = £174.53 / n incl. VAT, made 27 Dec 17:02 (Smoobu).** Cleaning £150 on top; commission £179.58.
   - **P05 Airbnb 18-24 Apr (6 n, lead 111), £2,858.79 room = £476.47 / n, made 28 Dec 03:08 (Smoobu).** Cleaning £195 and an additional-guest fee of £120 on top; host fee £491.94.
   - Unmapped: Scott Ellis, EW13 and EW19 unchanged (no new, changed or cancelled stay). **Nothing sold into Scott Ellis 2-26 Jan.**
3. **PriceLabs activity log since 27 Dec 06:00Z: 12 listing-level entries, all on Reyhan's login, one IP address on one login, 27 Dec 19:59:07-20:03:06Z. 0 group-level and 0 account-level entries** (pricelabs, market, comp-west agree; comp-central and comp-east see the subsets on their listings).
   - Reads leave no log entry; this run made no write.
4. **Push waves since yesterday's pull (pricelabs):**
   - **(a) 27 Dec 07:30:06-08:55:38Z: automatic, no save at any level:** P11 07:30:06; P13 3090701 08:10:35, P12 08:10:36, P13 3064856 08:10:37; Vrbo P11 07:46:43, Vrbo P12 08:26:52, Vrbo P13 08:55:38. **The P13 3-11 Jan engine cut came in this wave** (comp-west, market).
   - **(b) 27 Dec 20:00:11-20:03:25Z: a person.** Each push came 16-32 s after Reyhan's last save on that listing (P05, P06, P20, SEG, EW13).
   - **(c) 28 Dec 00:12:39-06:57:06Z: automatic, no save.** P02 00:12:39, P03 Channex 04:59:43, EW19 06:31:54, P04 06:32:59, P08 06:38:23, P07 / P10 / P01 / P09 06:39:45-06:40:06, Vrbo P11 06:57:06.
   - **P20, EW13, P05 and P06 were not in the 27 Dec automatic job;** they were pushed only by the evening saves. **P14 is not in today's job so far** (section 4).
5. **Process.**
   - **Every PriceLabs call today went one per message (all seven specialists).** No write, sync or refresh was made by any agent.
   - The occupancy analyst used the read-only `get_pms_reservations` only to confirm the two new bookings (status and dates; no guest data copied).
   - **Booking.com live: AWS WAF challenge at 06:59:59Z (channel)**; not retried, not bypassed. Vrbo was refused by the proxy (403, 06:59:59Z). Agoda is not live. Direct has no URL.
   - `get_listing_neighborhood_market` (bedroom-matched daily bands) was used by market (10 calls), comp-central, comp-east and comp-west, so daily market figures are like-for-like with 27 Dec. **No comp was replaced today** (43 of 43 east, 80 of 80 central, 26 of 26 west pages HTTP 200). **The only failed page is our own: Airbnb 1657859794156786222 (P04), HTTP 410** (section 3).
   - **PriceLabs ADR basis (inference, pricelabs H2):** PriceLabs shows Booking.com ADR net of 20% VAT (P20 22-28 Feb £145.44 = £174.53 / 1.20 exactly). Room figures here are Smoobu `basePrice` (incl. VAT on Booking.com).
6. **Smoobu pagination fault, day 32.** The full pull missed 3 ids; month pulls recovered them; every affected record is outside every window (occupancy).

## 1. Overnight: P04's synced Airbnb listing is gone; P05 and P20 each sold six nights below price; Reyhan saved 12 more entries

| Change | Detail | View |
|---|---|---|
| **P04 synced Airbnb listing gone (new, critical)** | **Airbnb 1657859794156786222 returns HTTP 410** (channel 07:02:22Z / 07:02:31Z; comp-east 07:04:31Z / 07:05:06Z / 07:05:10Z); **in 0 of 23 channel and 0 of 41 comp-east P04 searches**; HTTP 200 and bookable on 13 stays on 27 Dec. **The unsynced 1455 (HTTP 200) is now the only live P04 Airbnb listing** | section 3 |
| 1455 | **still on sale over booked 2-3 Jan and 15-17 Jan, identical totals a seventh day** (channel and comp-east agree; day 59); the 2-4 Jan stay arrives in 5 days | section 3 |
| P05 sale | **Airbnb 18-24 Apr, £2,858.79 = exactly 0.765 of the £3,737 pushed 27 Dec 20:00:11Z (-£878.21)**; 6 n, so policy gives 0%; 0.765 = 0.90 x 0.85; sold under the SJW 4-BR P25 on 22-23 Apr, the nights before the London Marathon weekend | section 9 |
| P20 sale | **Booking.com 22-28 Feb, £1,047.20 = 0.754 of the Smoobu £1,388 in force**; stacked Booking.com promotions (kept); commission 15.0% of room + cleaning; **the week after half term**, not in it | section 11 |
| PriceLabs log | **12 saves by Reyhan, 27 Dec 19:59:07-20:03:06Z**: P05 4-7 and 24-28 Jan -15%, 2-3 Feb -8%, 11-25 Feb -1%; P06 4-10 / 21-30 Jan -2%; P20 16 Jan +50% min 1, 18-21 Feb min 3; SEG 2-30 Jan -5% min 3; EW13 27-28 Dec -15% min 2, 8-28 Feb -5%; one IP address on one login | section 2 |
| Push waves | **P14 stale (24h06m at 06:58:55Z)**; P20 (36h36m), EW13 (36h20m), P05, P06 skipped the 27 Dec job; P20's two sales reached PriceLabs only through Reyhan's save push | section 4 |
| Smoobu blocks | **P05 29 Dec (the +300% gap-blocker night) and EW13 3 Jan blocked in Smoobu on 27 Dec** ("Blocked channel", 12:33 / 10:15 Smoobu; author NOT CHECKED) | sections 9, Eagle Wharf |
| Engine, no setting change | **P20 +£277 on 23 nights** (after its sales registered); **P13 3064856 3-11 Jan -£112**, 3090701 -£61 on 3-11 Jan; P03 -£160 (blocked); EW19 -£93; P04 -£55; P05 -£49 (11 Jan £392 -> £333); P06 -£33 | section 5 |
| Airbnb | ledger of hidden layers **£7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16** (+£878.21, P05); P13 Monthly still 25% on both (eighth day on 3090701); SEG / EW offer still on (card 0.720) | sections 9, 10, 6 |

- **Lapsed unsold, 27 Dec:** P14 £536 (min 4); unmapped **EW13 £180** (min 2); continuing adds **P12 £334 (min 1, Reyhan's +15%)**. Stored price is the after-the-fact Smoobu read (occupancy).
- **Tonight (28 Dec): open and unsold:** **P14 £536 (min 3)** and **EW13 £229 (min 2; one night before the 29 Dec check-in, so unsellable as set)**. P12 is booked tonight (Booking.com 28 Dec-6 Jan, made 3 Dec). SEG, P05, P11, P06, P13, P20, P04 and EW19 are booked tonight.
- **No sale on 27 or 28 Dec at EW13, SEG, P12, P11, P06 or P14** (occupancy, Smoobu GET 06:56:28Z; pricelabs M8 agrees). The only bookings made on those days are P20 22-28 Feb and P05 18-24 Apr.
- **`listing_data` occupancy moves** (occupancy, pricelabs M8 agree):
  - **calendar change (block, not a sale):** P05 next_7 86% -> 100% (29 Dec blocked); EW13 next_30 87% -> 93% (roll +1 and the 3 Jan block +1);
  - **sale registered:** P20 next_30 53% -> 67% and next_60 38% -> 50% (17-22 Jan made 26 Dec, and 22-28 Feb made 27 Dec, both registered at the 27 Dec 20:01:45Z save-driven refresh);
  - **window roll, no sale:** P06 next_7 86% -> 100%, P12 71% -> 86%, EW13 next_7 57% -> 71%, SEG next_7 100% -> 86% (2 Jan open entered); next_30 P11 27% -> 23%, P13 27% -> 23%, P04 37% -> 33%.
- **Orphans: none between two bookings in the next 60 days** (P20 16 Jan is now min 1). **Unsellable arrivals, next 60:** EW13 28 Dec (tonight); P20 7 Jan, 30 Jan and **20-21 Feb (new, created by the 22 Feb arrival)**; P05 11 Jan, 27-28 Jan, 5 Feb; P11 30-31 Jan; policy / numbers only: P04 13-14 Jan, P06 11-12 and 29-30 Jan. **Gone since 27 Dec:** P20 16 Jan (min 1), P06 10 Jan (min 3, now a 3-night arrival).

## 2. Reyhan's 27 Dec saves: the call on each. Yesterday's Top 5: what was applied

**Source:** pricelabs (activity log, H1, H3); market §2, §4; comp-central (overnight, calls 1-5); comp-east (P20); comp-west (P20). All under the new **a-reyhan-2812**.

| Time (27 Dec, Z) | Listing | Saved (was) | Price effect (27 -> 28 Dec files) | Evidence | **Call** |
|---|---|---|---|---|---|
| 19:59:07 | **P05** 3166592 | 4-7 Jan **-15% min 3** (-10%, 26 Dec) | 4-9 Jan **£1,995 -> £1,914**; 4-7 Jan 319 / 310 / 308 / 308 | comp-central: **kept P0 on every 4-12 Jan stay (-11% to -17%)**; `recommend` raise, capped at the +9.6% quality line; market: **P05 under the 4-BR P25 on all four nights** (SJW +0.7 / -8.9 / -0.7 / +2.7 vs STLY) | **Conflicts with a-reyhan-2712 / a-reyhan-2012 and your direction: revert. Recommended 4-9 Jan 0%** (£1,914 -> £2,207, +£293 exact) (row 10; conflict 2) |
| 19:59:19 | **P05** | 24-28 Jan **-15% min 3** (-10%) | £1,761 -> £1,698 (-£63) | comp-central: 24-27 Jan kept P0 / -10%, 25-28 Jan P25 / -11%; market: SJW -8.6 on 24 Jan, +3.2 / +7.6 / +8.3 / +2.1 on 25-28 Jan | **Revert. Recommended 24 Jan -8%, 25-28 Jan 0%** (+£267) |
| 19:59:31 | **P05** | 2-3 Feb **-8% min 3** (-2%) | £762 -> £717 (-£45) | comp-central: 2-6 Feb P50 / -2% kept (n 2), wider P25 / -8%; market: -3.4 / +2.0 vs STLY (neutral) | **Revert. Recommended 0%** (+£62) |
| 19:59:49 | P05 | 11-25 Feb **-1% min 3** (-2% min 4) | £6,103 -> £6,129 (+£26); 13-16 Feb £1,636; 17-18 Feb £811 | market: right direction but small (P05 £29-£59 under the 4-BR P50 on 13-18 Feb); min 3 fits policy (2-3 nights inside 2 months) | **Recognised (follows the evidence).** Valentine +10% and 17-18 Feb +3% still asked (rows 14, 19) |
| 20:00:15 / 20:00:24 | P06 3288517 | 4-10 Jan and 21-30 Jan **-2% min 3** | 4-10 Jan £1,516 -> £1,480; **10 Jan £205 -> £200, the floor** | policy intentional block | **Numbers only: confirm or revert inside a-p06-reopen-0912 (row 5)** |
| 20:01:02, 20:01:14 | **P20** 3547481 | 16 Jan **+25%, then +50%, min 1** (-8% min 3) | **£213 -> £303**; Airbnb card £382 for the one night | comp-east: band n 2 (THIN) at P100 / +53.4%, market P80; market: **£28 over the CW 2-BR P75 (£275) on a 16.2% night**; comp-west: wider 1-night P33 (n 12, mostly new or unrated) | **Min 1 recognised (the gap-fill asked). +50% conflicts with your direction's mirror (a premium on an orphan): revert to 0% (about £202)** (row 12; conflict 5) |
| 20:01:25 | P20 | 18-21 Feb **min 3, no price** (-2% min 4) | £923 -> £997 (+£74, mostly engine) | comp-east: 19-22 Feb card P36 / -2.5%, inside the range; comp-west: P40 / -0.1%, hold; Charli XCX O2 19-20 Feb | **Recognised (follows the evidence).** It makes 20-21 Feb unsellable before the 22 Feb arrival: 20 Feb min 2, 21 Feb min 1 (row 21) |
| 20:02:19 | **SEG** 3588993 | 2-30 Jan **-5% min 3** | 2-25 Jan **£6,265 -> £6,205** (24 n); 2 Jan min 2 -> 3 at £404 | comp-central: `recommend` **fix-listing on every stay**; NL 3-bed 22 of 24 nights P25-P50; market: NW8 above STLY on 19 of 29 nights, picking up +2.1 to +2.2 | **Conflicts with t-seg-cancel-2712 ("hold, add nothing"): revert the -5% to the pre-save DSOs (+£79 est.). Keep 2 Jan min 3** (row 6; conflict 3) |
| 20:02:51 | **EW13** 3593000 | 27-28 Dec **-15% min 2** (-10% min 2) | **28 Dec £270 -> £229, still min 2** | comp-central: est. min-1 card £314.88 vs wider £359 (n 5); 29 Dec is a check-in | **The cut cannot sell at min 2. Set 28 Dec min 1 now at £229** (row 3) |
| 20:03:06 | **EW13** | 8-28 Feb **-5% min 3** (-3%) | 8-22 Feb **£3,261 -> £3,036**; 8-25 Feb £3,909 -> £3,638 | comp-central: kept P10-P43 (-23% to -27%), wider P44-P48 (-3% to -6%); market: N1 -8 to -18 vs STLY, EW13 still over the 1-BR P75 | **8-22 Feb: revert to 0% (+£160). 23-28 Feb: recognised (no comp stay priced; N1 below STLY)** (row 13; conflict 7) |

- **Login (for you; no names or addresses needed):** today's 12 entries came from **one IP address on one login**. The 25 Dec question (two different IP addresses on one login) is still open under a-reyhan-2312.
- **Net effect of the 27 Dec saves on open nights (pricelabs H1):** P05 -£191 (4-7 Jan, 24-28 Jan, 2-3 Feb) and +£26 (11-25 Feb); SEG -£60 on 2-25 Jan (-£190 on 24-30 Jan); EW13 -£225 on 8-22 Feb and -£41 tonight; P06 -£36; P20 16 Jan +£90.

**Yesterday's Top 5: applied or not** (pricelabs H3; occupancy; channel; comp sections)

| Yesterday's item | Status 28 Dec | Evidence | Day count |
|---|---|---|---|
| 1. 1455: close 2-4 and 15-18 Jan, then unlist or map | **Not done; same totals for a seventh day. And the synced 1657 is now gone** | channel §6; comp-east | day 59 |
| 2a. SEG: cancellation fee / payout | **NOT CHECKED** | channel §3 | - |
| 2b. SEG: hold prices, keep the offer, add nothing | **Not held: -5% on 2-30 Jan (Reyhan); offer still on (cards 0.720)** | pricelabs log; channel §3 | - |
| 2c. SEG 2 Jan min 1 | **Not applied (went 2 -> 3); ask withdrawn today** (2 Jan is no longer an orphan) | occupancy; comp-central call 2 | - |
| 3a. P12 handback decision | **Undecided, day 25**; 27 Dec +15% night lapsed unsold at £334 | occupancy; comp-east | day 25 |
| 3b. P06 reopening | **Not decided, day 20**; new -2% cuts; 10 Jan on the £200 floor | pricelabs log | day 20 |
| 3c. P20 17-22 Jan Airbnb breakdown; a-airbnb-rules | **NOT CHECKED**; the record was touched 28 Dec 01:49:14 with no field change; the new P05 sale shows the same 15% layer | channel; occupancy | day 60 |
| 3d. Both P13 Monthly 25% -> 20% | **Not done** (-£219.70 / -£232.70 per 3-31 Jan stay) | channel §7 | eighth day on 3090701 |
| 4a. P05 January back to 0% / -8% / 0% | **Not applied; cut further** (-15% on 4-7 and 24-28 Jan; new -8% on 2-3 Feb) | pricelabs log | - |
| 4b. P13 twins distinct; break the parent link | **Not done:** 16 open nights 12-26 Jan identical; 3090701's DSO rows still carry the parent's 26 Dec save times | pricelabs H3; comp-west | - |
| 4c. EW13 28 Dec min 1 | **Not applied** (min 2; price cut to £229); lapses tonight | pricelabs C2; channel §5 | seventh day |
| 4d. P11 3-14 Jan back to -5% | **Not applied** (no P11 log entry; £1,782, engine +£17) | pricelabs H3 | - |
| 4e. P11 30 Jan min 2 / 31 Jan min 1 | **Not applied** (min 3 / 3) | pricelabs H3 | seventh day |
| 4f. P20 16 Jan min 1 | **Applied, with +50%** (£303) | pricelabs log | done (min part) |
| 4g. Ask PriceLabs why P12 / P06 skipped the 26 Dec job | **Not answered;** today P20, EW13, P05 and P06 skipped the 27 Dec job and P14 is stale | section 4 | day 41 |
| 5. Undo the discounts the comps reject; OBA Market Driven on P05 / P20 | **No cut removed; 9 new or deeper DSO rows; OBA still "Aggressive" on both** (`get_customizations`) | pricelabs H3 | - |

## 3. P04 Barking: the synced Airbnb listing 1657 is gone; the unsynced 1455 is the only live P04 Airbnb listing (CRITICAL, new today)

**Source:** channel §6 and "what changed" 6; comp-east headline and Priority 1; occupancy (P04); pricelabs M5.

**What the sections found (channel and comp-east agree):**
- **Airbnb 1657859794156786222, the listing whose cards matched Smoobu 3562176 at 0.765 every day up to 27 Dec, returns HTTP 410 ("404 Page Not Found")**: channel at 07:02:22Z and 07:02:31Z; comp-east at 07:04:31Z (page reader) and 07:05:06Z / 07:05:10Z (direct GET).
- It was in **0 of 23 channel P04 searches and 0 of 41 comp-east P04 searches** (25 wide and 16 targeted 0.15 km boxes), including 4-7 Jan, which is open in Smoobu and where 1657 showed at £422 on 27 Dec. On 27 Dec its page returned HTTP 200 (4.33 from 12 reviews) and it was bookable on 13 stays.
- **The unsynced 1455876748739910219 returns HTTP 200** (4.69 from 26 reviews; bookable on 21 of 25 wide P04 stays).
- Smoobu still shows 3562176 4-14 Jan open at £121-£128 and both Airbnb reservations (27 Dec-4 Jan, in residence; 15-18 Jan) as `confirmed` at the 28 Dec pull.

**What it means (inference; not verified in Airbnb or Smoobu):**
- PriceLabs / Smoobu prices for 3562176 now reach **no P04 Airbnb listing**. P04's open nights sell on Airbnb only through 1455's own static prices, and on Booking.com through Smoobu.
- Smoobu does not see 1455, so **every open P04 night is now exposed to a 1455 vs Booking.com double booking**, not only 2-3 and 15-17 Jan.
- **Who removed 1657 (unlisted, snoozed, suspended or deleted), and whether its two Airbnb stays are intact on Airbnb: NOT CHECKED.** Ask Corentin to check Airbnb > Listings and those two reservations first.

**1455 on sale over both booked windows (t-p04-doublebook, day 59)**

| Stay | channel (06:57:56-06:58:40Z, 2 and 4 search guests; incl. cleaning) | comp-east targeted 0.15 km (06:56:45-06:56:59Z) | Booked nights it overlaps |
|---|---|---|---|
| 2-5 / 2-4 / 3-5 Jan | £599.41 / £451.77 / £419.64 | £600 / £452 / £420 | 2-3 Jan (Airbnb 27 Dec-4 Jan) |
| **15-18 Jan** | **£543.57** | **£544** | **15, 16, 17 Jan** |
| 14-17 / 15-17 / 16-18 / 17-20 Jan | £542.80 / £402.81 / £404.34 / £539.75 | £543 / £403 / £405 / £540 (+ 16-19 Jan £544) | 15-17 Jan |
| 4-7 / 12-15 Jan (open; control) | £561.16 / £545.10 | £562 | none; Smoobu £364 / £375 |

- **The two sections agree to the penny (rounding only), and the totals are identical to 22-27 Dec** (a seventh day). 1455 also takes 2-night stays (2-4, 3-5, 15-17, 16-18 Jan; 19-21, 24-26, 26-28 and 27-29 Jan in the wide searches), against the P04 3-night rule.
- **The 2-4 Jan stay arrives in 5 days.** Checkout: NOT RUN, so NOT VERIFIED. 1455 has no PriceLabs listing, so PriceLabs cannot close it (pricelabs M5).

**Call: one fix order, two ids.** The 1657 removal is a different cause from the 1455 duplicate (a listing that disappeared vs a copy that never synced) and needs its own check, so it gets a **new id, t-p04-1657gone-2812 (critical)**; the 1455 steps stay under **t-p04-doublebook** (day 59). No closed id is reused.
1. **Today, t-p04-doublebook:** Airbnb 1455876748739910219 > Calendar: **block 2-4 Jan and 15-18 Jan** (closes the booked 2-3 and 15-17 Jan).
2. **Today, t-p04-1657gone-2812:** Airbnb hosting dashboard > Listings: **find out why 1657859794156786222 is gone**; check that the 27 Dec-4 Jan and 15-18 Jan reservations are intact on Airbnb; **if it was removed by mistake, relist it and confirm its Smoobu Channel Manager link to 3562176.**
3. **Then, t-p04-doublebook:** **unlist 1455, or map it to 3562176** (it carries 26 reviews at 4.69 and is the listing with demand today). Until 1 and 3 are done, block every night that sells on Booking.com on 1455 by hand.

**P04 prices (comp-east, room basis; market):**
- **Forward:** next 30 **10/30 = 33.3%** vs market 18% (window roll; no sale or cancellation). `recommend` 30 d **raise +10%** (median stored-comp percentile P40, n 16), 60 d hold.
- **Positioning:** comp-east now prices P04 on the Smoobu room plus £142 cleaning (1.00x, an upper bound; 1657 is no longer a card). 4-15 and 22-25 Jan sit at P25-P29 of their comp ranges; **11 of 12 open nights 4-18 Jan and 13 of 13 on 19-31 Jan are under market P25.** Two comps cut £10-£17 a night (comp median -£6 to -£8 on 4-15 Jan stays).
- **Calls (row 11), from comp-east:** **4-14 Jan and 18 Jan -10% -> 0%** (12 n £1,479 -> £1,644, **+£165**); **19-31 Jan -10% -> 0%** (13 n £1,657 -> £1,841, **+£184**); **1-17 Feb -5% -> -2%** (£2,425 -> £2,502, +£77); **18-20 Feb -5% -> +5%** (£501 -> £554, +£53; Barking 31.2 / 31.2 / 29.9% (+24.4 / +24.0 / +22.4 vs STLY), half term and Charli XCX, P04 under the 2-BR P50). Yesterday's +5% on 4-14 / 18 Jan is now the **upper step, only once an Airbnb listing sells our prices again** (comp-east).
- **With 1657 gone these DSOs reach Booking.com only** (via Smoobu). They do not change what 1455 charges.
- **Min 4 on 1-25 Feb (Reyhan, 20 Dec):** 25 open nights at min 4+ inside two months, against the 3-night rule; 12-15 Feb cannot sell as a Fri-Mon. **Confirm or revert to min 3** (row 11). market notes P04 1-28 Mar is min 7 on every night (for the min-stay owner; outside the 60-day file).
- `rate_leak_next_30` -14.1% -> -9.5% is the window roll plus PriceLabs lowering `booked_price` on 29 Dec-3 Jan by £58: **not a gain** (channel §10).

## 4. PriceLabs refresh (t-pl-push-1811, day 41): P14 is stale; P20, EW13, P05 and P06 skipped the 27 Dec job

**Source:** pricelabs (waves, refresh rule, C1, morning wave check).

| Wave | Listings | Push (Z) | Since previous push | Trigger |
|---|---|---|---|---|
| **(a) 27 Dec** | P11; P13 3090701, P12, P13 3064856; Vrbo P11 / P12 / P13 | 07:30:06; 08:10:35-08:10:37; 07:46:43 / 08:26:52 / 08:55:38 | P11 23h47m00s; P12 / P13 about 12h14m after their 26 Dec save pushes | **no save at any level** (the P13 3-11 Jan cut came here) |
| skipped (a) | **P20, EW13, P05, P06** | next push 27 Dec 20:01:46 / 20:03:25 / 20:00:11 / 20:00:56 | **P20 36h36m25s; EW13 36h20m17s**; P05 24h03m10s; P06 24h03m31s | pushed only because Reyhan saved. **Without the 20:01Z save, P20 would still lack both new bookings** |
| **(b) 27 Dec** | P05, P06, P20, SEG, EW13 | 20:00:11-20:03:25 | SEG 13h05m45s | **Reyhan's saves, 16-32 s before each push** |
| **(c) 28 Dec** | P02, P03 Channex, EW19, P04, P08, P07, P10, P01, P09, Vrbo P11 | 00:12:39; 04:59:43; 06:31:54-06:40:06; 06:57:06 | P02 24h00m45s; P04 24h00m08s; EW19 24h00m00s; P08 23h59m26s; P07-P09 23h41m47s-23h41m58s | no save |
| **not yet today** | **P14** | last 27 Dec 06:52:31 | **24h06m24s at 06:58:55Z** | **CRITICAL (pricelabs C1)** |
| P02 Vrbo `_ca1c…` | - | 24 Feb 2026 07:31:33 | **307 days** | push on, not pushing (t-p02-vrbo) |

- **Rule today:** interval test **13 of 19 at or under 24 h** (27 Dec: 16/19). Failures: P20, EW13, P05, P06 (skipped job), P02 (+45 s), P04 (+8 s); EW19 exactly 24h00m00s. **Age test at 06:58:55Z: P14 is the one listing over 24 h.** Due next at read time: P11 07:30:06Z, P13 x2 and P12 08:10:35-37Z.
- **P14 (C1):** Smoobu still equals PriceLabs (60 of 60 open nights at £536), so nothing is mispriced, but any sale or calendar change since 27 Dec 06:52Z is not in PriceLabs. **Check: PriceLabs > P14 > Sync status after 07:00Z.** P14 sales on 27-28 Dec in PriceLabs: NOT CHECKED (Smoobu shows none; occupancy).
- **The job start is fixed for a second day at 06:31:54Z (EW19)**, same order as 27 Dec (EW19, P04, P08, then P07 / P10 / P01 / P09).
- **Effect of the skips:** the P20 17-22 Jan booking (26 Dec) and 22-28 Feb booking (27 Dec) reached PriceLabs only at 27 Dec 20:01:45Z (about 36 h for the first). **The P05 18-24 Apr sale (28 Dec 03:08 Smoobu) is still not in PriceLabs** (last refresh 27 Dec 20:00:09Z; live `get_listing_prices` shows 18-23 Apr open, min 5). P20 17 Jan (check-in row) has no `booked_price` yet (channel).
- **Read coincidence (evidence, not a conclusion):** the job pushed P07, P10, P01, P09, P04, P08 and EW19, which the auditor did not read today; other agents' call times are NOT CHECKED.
- **Sync is clean:** 0 open nights with a gap over £2 on P12 (52), P11 (49), P13 3064856 (55), P05 (36), P14 (60), P06 (19), P20 (30), P04 (51) (pricelabs M1). Unverifiable: 3090701, SEG, EW13, EW19 (no Smoobu column), P03 (Channex).
- **What to ask (row 9):**
  - **PriceLabs support:** "Why did 3547481, 3593000, 3166592 and 3288517 skip the 27 Dec morning job (P20 36h36m between pushes), why is 3267077 not in the 28 Dec job by 06:59Z, and why did 2699998 / 3288517 skip the 26 Dec job? What schedules the job (now 06:31:54Z two days running)? Are Sync Now / Refresh All logged anywhere we can read?"
  - **You:** state the rule: (a) a fixed nightly time, or (b) every listing pushed within 24 h, and (c) whether a booking or cancellation should trigger a push.

## 5. Engine moves overnight (not edits): what to check

**Source:** pricelabs H4 (engine only: open nights on both days, outside the ranges saved on 27 Dec); occupancy (Smoobu list diff); comp-east `reason` (P20 23 Jan); comp-central `reason` (P05 4-9 Jan); market §2; comp-west.

| Listing | Engine-only move (pricelabs) | Notable nights | Check |
|---|---|---|---|
| **P20** | **+£277 on 23 nights** (occupancy, all open nights: +£441 incl. 16 Jan and the 18-21 Feb re-mins) | 22-30 Jan +£11 to +£20 a night (22 Jan £222 -> £241); 7-17 Feb +£10 to +£17. 23 Jan `reason`: **OBA +0%** (uncustomized 266, DSO -8% -> 245). Fits the OBA cut lifting once the two bookings registered (next_30 53% -> 67%; inference) | rows 12, 20 |
| **P13 3064856** | **-£193** | **3-11 Jan £1,348 -> £1,236 (-£112)**: 3 Jan £149 -> £138, 11 Jan £155 -> £135; uncustomized only -£2 to -£4 a night; DSOs unchanged since 21 / 26 Dec. Fits OBA Aggressive's 0-15-day band and Booking Recency (inference; `reason` not pulled) | row 15 |
| **P13 3090701** | -£163 | 3-11 Jan £1,584 -> £1,523 (but 11 Jan £155 -> £166). **Twins 3 Jan £138 vs £170 (gap £32)** | rows 15, 16 |
| P03 (blocked) | -£160 | 29 Dec-2 Jan -£10 to -£16 a night | numbers only |
| EW19 | -£93 | 21-25 Feb -£19 to -£20 a night | Eagle Wharf |
| P04 | -£55 | -£1 to -£3 on most nights; 12 Jan +£7 | row 11 |
| P05 | -£49 | 11 Jan £392 -> £333 (no DSO on 11 Jan; SJW -2.5 vs STLY) | row 10 |
| P06 | -£33 | 11 Jan £240 -> £205 | numbers only |
| SEG (31 Jan-25 Feb) | -£33 | 25 Feb £338 -> £296 (far edge) | section 6 |
| P12 / P11 | -£17 / -£17 | P12 11 Jan £176 -> £197, 26 Jan £200 -> £190; P11 26 Jan £176 -> £156 (lead step) | section 7; row 18 |

- **The pattern (pricelabs, market; inference):** 25 Feb fell on most listings (the far edge of yesterday's file); 26 Jan is today's lead-29 step on P11 / P12.
- **Unlogged cuts on sellable open nights today: about £440** (P13 -£193 on 3064856, sized on one twin; EW19 -£93; P04 -£55; P05 -£49; SEG -£33; P11 -£17), against **P20 +£277**. Not counted: P03 -£160 (blocked), P06 -£33 (numbers only), P12 -£17 (handback). Yesterday about £457.
- **The OBA is still "Aggressive" on P05 and P20** (`get_customizations`: custom 0-15 / 16-30 / 31-60-day tables, -30% at 10% occupancy in 0-15 days). On P20 it has stopped cutting now that the bookings are counted; on P05 the 4-9 Jan `reason` still shows **OBA -15% at 57% booked vs 36%** (comp-central). t-pl-1819dec-0412 (row 20).

## 6. Scott Ellis Gardens (3588993, unmapped): nothing sold into January; Reyhan cut 2-30 Jan by 5%

**Source:** occupancy (SEG); channel §3; pricelabs log, H5; comp-central SEG and call 2; market §1-§2, §4.

- **No sale and no cancellation since 27 Dec** (occupancy, channel, comp-central agree). Nothing has sold into 2-26 Jan since the 3-24 Jan Booking.com stay was cancelled on 26 Dec. Tomorrow's 29 Dec-2 Jan Booking.com arrival is still confirmed.
- **Next 30 (28 Dec-26 Jan): 5/30 = 16.7%, £1,999.34** vs NW8 32% (window roll: 27 Dec booked left). Next 60 5/60 = 8.3%. PriceLabs next_30 20% (its window starts 27 Dec) matches Smoobu.
- **Price:** Reyhan saved **2-30 Jan -5% min 3** at 20:02:19Z. 2-25 Jan open **£6,265 -> £6,205** (24 n; occupancy's full run 2-26 Jan is 25 n, £6,435). 2 Jan went min 2 -> 3 at £404; every open night 2-26 Jan is now min 3. Smoobu = PriceLabs on every night and every min stay (channel).
- **Airbnb: open at 0.720 on all 9 test stays** (Special offer 20% on the 0.9 card; 4 search guests): 2-6 Jan £900.72 on £1,251; 3-7 Jan £814.32 on £1,131; **2-23 Jan (21 n) £3,952.80 on £5,490**, only £124.12 above the cancelled £3,828.68. 2-4 Jan is not offered (min 3). Booking.com: NOT CHECKED (WAF); expected Standard 3-6 Jan £333 / £329 / £313 / £327.
- **Where we sit (comp-central):** NL 3-bed 2-25 Jan: 22 nights between P25 and P50, 1 under P25 (25 Jan), 1 between P50 and P75 (2 Jan). Airbnb own cards kept P0-P50 (-1% to -45%), wider P0-P56. 0 reviews vs a kept median of 4.84 (36). **`recommend(0.20, 0.32)` -> fix-listing on every January and February stay, every set.**
- **market:** NW8 3-BR above STLY on 19 of 29 January nights (4 Jan +15.0, 14 Jan +12.4, 30 Jan +11.0) and picked up +2.1 to +2.2 on 13, 15, 24, 29 and 30 Jan; SEG under P50 on every night 3-28 Jan.

**SEG January, one call (t-seg-cancel-2712 + a-reyhan-2812, conflict 3):**
- **Revert Reyhan's 27 Dec -5% to the DSOs that were live before it** (yesterday's record shows -4% on 4 Jan-28 Feb; only the 12 Jan -4% is confirmed by a `reason` read). That is **about +£79 list on 2-30 Jan** (comp-central, estimate). **No further cut, no new or deeper offer; keep the existing 20% Special offer.** Reason: the sizing rule reads fix-listing on every stay, which supports no move either way; the -5% is a move.
- **2 Jan: keep min 3; the min-1 ask is withdrawn.** 2 Jan is no longer an orphan: since the cancellation it opens the 2-30 Jan run, and it sells as 2-5 Jan with our card at kept P50 (comp-central). Min 3 is the policy 2-3 night minimum.
- **Cancellation fee or payout on the 3-24 Jan stay: NOT CHECKED** (Smoobu still carries £3,978.68 on the cancelled record). Read it in the Booking.com extranet.
- **Re-read on 30 Dec. If 3-9 Jan is still unsold, the case is visibility (first review, Booking.com and Airbnb ranking), not price** (comp-central).
- Cleaning on the Airbnb cards is still £165 vs £150 (t-seg-fee-1312, day 16).

## 7. P12 Mile End (handback, day 25) and P06 Marylebone (reopening, day 20): both still undecided (CRITICAL)

**P12** (occupancy; comp-east Priority 3; pricelabs H3; channel)
- **Policy:** last night 13 Dec. Day 25, undecided. **No PriceLabs action since 26 Dec** (base 299 / min 100 unchanged; no new DSO). Reyhan's 27 Dec +15% min 1 night **lapsed unsold at £334**.
- **Still on Airbnb:** listing 1414703602412646285, 4.27 (15), bookable on **11 of 20 stays** (6 Jan onward except 23-29 Jan at min 3); 10-13 Jan card £439.87 on £575 (0.765). Tonight is booked (Booking.com 28 Dec-6 Jan, made 3 Dec).
- **Open inventory: 52 nights 6 Jan-26 Feb, £10,577** (comp-east), all above market P50.

| View | Next 30 (28 Dec-26 Jan) | Next 60 | Pace 30 vs STLY |
|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a |
| **Continuing** | **9/30 = 30.0%, £1,853.07** | 9/60 = 15.0% | **-8 n / -£975.74 / -34.5%** (was -42.0%: STLY 27 Dec 2025, £366.98, left the window; our books unchanged) |

- **Decision (row 4):** **(A) Handed back:** revert Reyhan's P12 saves (24 Dec 2-9 Jan -10%; 25 Dec 10-14 Jan -10%; 26 Dec 27 Dec +15% min 1, moot) and close P12 everywhere except the booked 28 Dec-6 Jan (Smoobu "Blocked channel" on 2699998; Airbnb and Booking.com calendars; PriceLabs 2699998 and `_386e…` > Sync off). **(B) Continuing:** update `policy.json handbacks.P12`, then row 24 (comp-east: 6-9 Jan 0% +£90, 10-14 Jan -5% +£52; `recommend` 30 d raise +5%, 60 d fix-listing).

**P06** (pricelabs log, M2; comp-central call 3; occupancy)
- The Smoobu "Blocked channel" record still starts 31 Jan 2027; policy lists P06 as blocked with no date. **Day 20, unconfirmed.**
- **New: Reyhan saved -2% min 3 on 4-10 and 21-30 Jan** (27 Dec 20:00:15Z / 20:00:24Z). 19 open nights **£4,465 -> £4,392**; **10 Jan now on the £200 floor** (5.3% of open nights). 11-12 Jan -£33 (engine).
- Comps (numbers only): own cards kept P0-P29 (-9% to -29%), wider P27-P47; **NL 2-bed 12 of 19 open nights under P25**; `recommend` reads raise +10% on every open January stay. Next 30 **15/30 = 50.0%** vs 37%.
- Unsellable arrivals: 11-12 Jan (min 3 on a 2-night and a 1-night run, £205 / £243) and 29-30 Jan (£244 / £243) before the 31 Jan block. Numbers only.
- **Decision (row 5):** **(A) Confirm the reopening:** record that P06 is blocked from 31 Jan 2027 only; state a guest-paid floor (the £200 Smoobu floor sold at £128.86 room on Booking.com on 13-21 Jan); say whether OBA ("Aggressive") and Booking Recency act on these nights; confirm or revert Reyhan's 27 Dec -2% (moot if the floor rises); answer the Visibility Booster question on 13-21 Jan (18.0% of room plus cleaning). **(B) Revert:** re-block the unsold 4-12 and 21-30 Jan in Smoobu. No P06 price is proposed (policy).

## 8. P11 Camden: still -10% on 3-14 Jan; revert to -5%; the February raise is withdrawn

**Source:** occupancy (P11); comp-central P11 and call 4; market §3-§4; pricelabs H3.

- **Forward:** next 30 **6/30 = 20.0%** vs market 34% (Soft; -1 n window roll). Next 60 12/60 = 20.0%. **Pace 30: -20 n / -£2,008.61 / -54.4%** (27 Dec -49.9%; our 27 Dec £280.61 and STLY £229.60 both left; STLY incomplete). Pace 90 -48.4%. No P11 booking since 21 Dec.
- **No P11 save since 25 Dec.** The -10% DSOs are still live: **3-7 Jan £741, 8-9 Jan £322, 10-14 Jan £719** (engine +£5 / +£2 / +£10; comp-central). These cuts have run three days with no sale.
- **3-14 Jan, one call per range (conflict 4): back to -5%:** 3-7 Jan £741 -> **about £782 (+£41)**; 8-9 Jan £322 -> **about £340 (+£18)**; 10-14 Jan £719 -> **about £759 (+£40)**.
  - Evidence: comp-central `recommend` **fix-listing on every January stay, both sets** (kept P0-P50, wider P21-P53); NL 2-bed **12 of 12 nights 3-14 Jan under P25**; market below STLY on 3-9 Jan. market adds the Masters snooker, Alexandra Palace 10-17 Jan (verified): **12 Jan is again the largest missed-compression gap (£15.1)**, and asks 10-13 Jan -10% -> 0% (+£64).
  - market's 0% is **not taken** (same reason as yesterday): fix-listing supports nothing above the pre-save setting, and P11 is 14 points behind its market on the next 30. The Masters gap is why the revert is safe.
- **February: the +3% raise (7-16 Feb, +£100) is withdrawn; hold.** comp-central downgraded it: next 60 22% vs 27% puts the lead exactly on `recommend`'s boundary, which now reads fix-listing on both sets.
- **30-31 Jan (unsellable arrivals before the 1-7 Feb stay):** min 3 on a 2-night run (£218 / £177). **Set 30 Jan min 2 and 31 Jan min 1** (seventh day asked; a-reyhan-2112 / t-gapfill-2012).
- Gate: t-p11-block2029-2311 (Camden not handed back) is still unrecorded (row 28). Booking.com live NOT CHECKED (WAF).

## 9. P05 St John's Wood: new Airbnb stay 18-24 Apr at 0.765; January cut deeper; 29 Dec blocked

**Source:** occupancy; channel §1; pricelabs H2; comp-central calls 5-6; market §2, §4.

**The new Airbnb booking, 18-24 Apr (6 n, lead 111; made 28 Dec 03:08 Smoobu)**

| Basis (18-23 Apr nights) | £ (6 n) | Paid £2,858.79 as share |
|---|---|---|
| PriceLabs `uncustomized_price` (refresh 27 Dec 20:00:09Z): 550 / 528 / 538 / 571 / 788 / 1,418 | £4,393 | 0.651 |
| **PriceLabs `price` = Smoobu stored, pushed 27 Dec 20:00:11Z (no P05 push since): 526 / 527 / 532 / 547 / 656 / 949** | **£3,737** | **0.7650 (-£878.21)** |
| Policy expectation (6 n: weekly 15% starts at 7; no other policy discount) | £3,737 | 1.000 |

- **0.765 = 0.90 x 0.85 to the penny** (£3,737 x 0.765 = £2,858.81 vs paid £2,858.79). The 0.90 fits **P05's long-stay 10% from 5 nights** (t-p05-los, not in policy) or the hidden -10%; the 0.85 fits a 15% layer of the same size as P20 17-22 Jan (0.850), most likely the 60+ day early bird at lead 111. P05 29 Apr-8 May (9 n) paid 0.7225 = 0.85 x 0.85, which reads as weekly 15% replacing the 5-night 10% (channel). **Which layers applied: NOT CHECKED (no Airbnb breakdown).**
- **Policy reading:** no policy discount applies at 6 nights, and after 21 Oct a gap like this is unexplained. **It goes to a-airbnb-rules: ledger now £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct Airbnb bookings below policy** (channel §1, §4).
- **Fees and commission:** cleaning £195 = Smoobu; **plus a £120 additional-guest fee** (a-extra-guest); host fee £491.94 = **15.5% of £3,173.79** (room + cleaning + fee). Net to owner £64.64 per £100 Smoobu (channel).
- **Against market and comps:** SJW 4-BR 18-24 Apr is **+16.3 vs STLY**; single nights reach **22 Apr 31.7% (+22.4), 23 Apr 46.2% (+34.1), 24 Apr 42.7% (+29.3)** before the **TCS London Marathon Double** (Mini Marathon Fri 23 Apr; races Sat 24 / Sun 25 Apr; organiser: "100,000 People"; market, verified). **The stay sold under the 4-BR P25 on 22 Apr (£466.0) and 23 Apr (£501.1).** List was at about the NL P50 (+2%); the layers took the paid room between P25 and P50 (-22% vs P50) (comp-central). Paying only the long-stay 10% would have given about £3,363 (+£505, estimate).
- **PriceLabs: not registered yet** (last refresh 27 Dec 20:00:09Z; live read shows 18-23 Apr open, min 5). Min 5 at 111 days fits policy (5 from 2+ months).
- **24-28 Apr is now a 5-night gap** (24 Apr min 5 at £946, 26-28 Apr min 7, 29 Apr booked). **Do not discount it:** SJW is +29.3 / +11.4 / +11.3 / +7.1 / +5.1 vs STLY on those nights (market). Min 5 already lets it sell as one stay.

**January and February (Reyhan's 27 Dec saves, a-reyhan-2812 / a-reyhan-2712 / a-reyhan-2012):**
- Forward: next 30 **15/29 = 51.7%** vs 36% (Smoobu; 29 Dec block removes one night; PriceLabs 57%). `quality_premium` **+0.096** (4.74 (43) vs 4.50 (17)). `recommend` **raise +19.6% on every January and February stay, capped at the +9.6% quality line** (comp-central).
- **4-9 Jan `reason` (refresh 27 Dec 20:00:09Z):** seasonality -24/-25%, demand -2% to +1%, **OBA -15%**, DSO -15% (4-7 Jan) / -10% (8-9 Jan) -> 319 / 310 / 308 / 308 / 332 / 337 = **£1,914**; before the DSO 375 / 364 / 363 / 362 / 369 / 374 = **£2,207**.
- **Calls (row 10; conflict 2):** 4-9 Jan **0%** (+£293, exact); 21-23 Jan -10% -> **-8%** (+£27); 24 Jan -15% -> **-8%** (347 -> about 376, +£29); 25-28 Jan -15% -> **0%** (339 / 350 / 325 / 337 -> about 399 / 412 / 382 / 396, +£238); 2-3 Feb -8% -> **0%** (358 / 359 -> about 389 / 390, +£62). **Total about +£649 list.** Every 0% stay stays inside the +9.6% line (card +1% to +3% vs kept).
- **Valentine 13-16 Feb -1% -> +10%** (£1,636 -> about £1,818, **+£182**; comp-central: kept P0 / -28% to -29% (n 2), wider P17-P33; NL 4 of 4 nights under P50; market: SJW 13 / 14 Feb +17.2 / +11.8 vs STLY, **P05 14 Feb £3.4 under F**) (row 14). **17-18 Feb -1% -> +3%** (£811 -> about £844, +£33; market) (row 19).
- **29 Dec: blocked in Smoobu** ("Blocked channel", 27 Dec 12:33 Smoobu; author NOT CHECKED). It was the open +300% min-1 gap-blocker (£1,788); Airbnb returns 0 results for 29-30 Dec. **a-reyhan-0912's last open question ("confirm intent" of the open blocker) is moot: closed today as done (moot).** The block itself is a calendar fact for you to confirm (a-tidy).
- Unsellable arrivals: 11 Jan (min 2, 1 night to the check-in, £333), 27-28 Jan (min 3 on a 2-night run, £325 / £337), 5 Feb (min 2, £418) (row 21).
- **P05 min-stay profile:** 10 nights beyond 180 days vs policy 7 (pricelabs M4). For the min-stay owner.

## 10. P13 Shepherd's Bush: engine cut 3-11 Jan with no save; twins still identical on 12-26 Jan; 15-18 Jan at P0 for a twelfth day

**Source:** comp-west P13; pricelabs H3, H4, M5, M7; channel §7; occupancy; market §2, §4.
- **No P13 save since 27 Dec 06:00Z.** Next 30 **6/30 = 20.0%** (market 30%), Soft. Pace **-19.3%** (-6 n / -£361.67; was -13.2%: our 27 Dec £252.29 and STLY £160.06 left; STLY incomplete).
- **Engine, no save (wave a, 27 Dec 08:10Z):** 3064856 3-11 Jan **£1,348 -> £1,236 (-£112)**, 3 Jan £149 -> £138; 3090701 about -5%. Twins 3 Jan **£138 vs £170**. market: 3064856 is now **under the SB 2-BR P25 on every night 3-11 Jan** (134-140 vs 141-152), while SB is **+4.8 to +10.2 vs STLY on 5-11 Jan** and picked up +4.0 overnight. Cause NOT CHECKED (no `reason` pull).
- **Twins identical: 16 open nights 12-26 Jan** (e.g. 12 Jan £157 / £157, 15 Jan £163 / £163). 3090701's DSO rows still carry the parent's 26 Dec 19:56:12Z / 19:56:16Z save times: **t-p13-parent-2712 not done.**
- **comp-west (fix-listing on every priced stay; lead -10 points at 60 days):**
  - **15-18 Jan: both £175.00 = P0 / -25.7%** vs £235.67 (n 5, same-id flat), 12.6% / 15.6% under the quality lines, **twelfth day at P0**.
  - **21-24 Jan: P14 / -24.2%** vs £235.67 (n 7; same-id flat), 10.8% / 13.8% under the lines.
  - **10-13 Jan: 3064856 P22 / -9.2%, 3090701 P44 / 0.0%,** 7-14% above the lines (yesterday's median included a £347.67 comp that dropped out): the 10-14 Jan revert is **withdrawn**.
  - 3-9 Jan: 3090701 P50-P67; 3064856 P33 on 5-7 Jan, +6.3% over its line: **hold**. 25-31 Jan P44-P60: **hold**.
- **Stated override of fix-listing (conflict 8, unchanged in kind):** the moves below only undo PriceLabs discounts on stays that sit under their quality lines on a flat same-id set; nothing above 0% in January.
  - **15-20 Jan: 3064856 -8% -> 0%; 3090701 -8% -> -1%** (+£85.65 list on 3064856). At 0% 15-18 Jan is about £185.82 / n, P20 / -21.2%, still under the line.
  - **21-24 Jan: 3064856 -8% -> 0%; 3090701 -8% -> -1%** (raised from -5% today: at -5% the twins would still be 8.8% under the line; +£57.83 list).
  - **12-14 Jan and 25-26 Jan: keep 3064856 at -8%, set 3090701 to -9%** so the twins are not identical (both stays are at or above the median for 3090701: P44 / 0.0% and P56 / +3.2%, inside the supported range). This is the "own DSO rows, one point lower" fix (row 16).
  - **3-11 Jan: hold the DSOs; read `reason` on 3064856 first.** market's ask (floor or 0-to-+5% DSO to about £145-£155, +£112) is not taken: comp-west has both twins inside or above their lines on 3-9 Jan, and the cause of the cut is not read. If the `reason` shows OBA or Booking Recency, that is t-pl-1819dec-0412 (row 20), not a DSO.
- **February / March (t-feb-compression-2312; market §4; comp-west):** **15-16 Feb +5% on both twins** (3064856 179 / 180 -> about 188 / 189; 3090701 173 / 173 -> about 182 / 182; +£36; SB +6.4 / +2.0 vs STLY; comp-west: 3090701 15-18 Feb P33 / -1.3%, at +5% P56 / +1.2%); **20 Feb +3% on both** (England v Italy; 3064856 188 vs F 188.6, 3090701 181 vs 182.8; +£11); 14 Mar +2% optional (+£9; outside the 60-day file). The twins stay apart.
- **Airbnb Monthly is still 25% on both listings** (eighth day on 3090701): 3-31 Jan **3064856 -£219.70, 3090701 -£232.70 vs policy 20%** (channel §7). One flat: about £220-£233 per 28-night stay; none on the books (row 17).
- **Reviews:** 3090701 4.46 (13), 3064856 4.21 (14); comp median 4.76 (17). **a-p13-base-0312: keep base 270** (eighteenth day; 15-18 Jan P0 at today's base leaves no room for 250).

## 11. P20, P01, P14, P02 / P03 / P07 / P09

**P20 Waterford Court: the new Booking.com stay 22-28 Feb** (occupancy; channel §2; pricelabs H2; comp-east Priority 2; comp-west P20; market §2)

| Basis (22-27 Feb, 6 n) | £ | Paid £1,047.20 as share |
|---|---|---|
| PriceLabs `uncustomized_price` (refresh 27 Dec 20:01:45Z): 244 / 246 / 248 / 254 / 263 / 267 | £1,522 | 0.688 |
| PriceLabs now (after the OBA lift): 227 / 229 / 231 / 237 / 257 / 261 | £1,442 | 0.726 |
| PriceLabs `booked_price` (price at booking): 215 / 216 / 219 / 224 / 256 / 260 | £1,390 | 0.753 |
| **Smoobu stored at booking (27 Dec 06:57:37Z read; last P20 push before the sale 26 Dec 07:25:21Z, next 20:01:46Z): 210 / 212 / 215 / 241 / 252 / 258** | **£1,388** | **0.754** |
| Booking.com Standard = ceil(Smoobu x 1.15) (estimate; not seen) | £1,599 | 0.655 |

- **Ratio used: 0.754 of the Smoobu rate in force (-£340.80)** (conflict 6). Booking.com prices are derived from the Smoobu stored rate, and channel read that rate before the sale. The 0.753 on PriceLabs `booked_price` is the same price within £2; 0.726 uses today's price, which was not in force.
- **Booking.com layers (policy: keep them):** -34.5% vs the estimated Standard (-£551.80). comp-east's fit NR -10% x Mobile 10% x Genius 15% x a -5% NR step = 0.6541 of Standard is an **inference; the stack is NOT CHECKED** (extranet not reached). Explained under `booking_stacked_promotions`; size only. 6 nights: no Weekly plan; lead 57: no Last Minute.
- **Commission: £179.58 = exactly 15.0% of £1,197.20 (room £1,047.20 + £150 cleaning)** (channel; comp-east). comp-west's "17.1%" is the same £179.58 as a share of room only. **It is not above 15% of what Booking.com charges on, so there is no Visibility Booster question**; it is commission on cleaning (t-cleaning-commission).
- **Not half term:** 22-28 Feb is the week **after** the 15-19 Feb half term (market verified on Camden, LBBD, Tower Hamlets and Westminster pages; comp-east on Tower Hamlets). The shared brief was wrong.
- **Against market and comps:** room £174.53 / n is **£7.4 a night under the CW 2-BR P25** (P25 mean £181.9, P50 £214.0) in a 6.0% market (STLY 7.7%); with an assumed £150 cleaning, **P8 / -27.6% vs the comp median £275.59 (n 12)**, 14.8% under the x0.85 line (comp-east, comp-west). Selling 57 days out into that market is a demand win; the price is mostly Booking.com's own stack.
- **Net to owner: £890.12 = £64.13 per £100 Smoobu**, about **£165 less than the same 6 nights at today's 0.900 Airbnb card** (estimate, channel). "Booking.com nets at least Airbnb" fails on this stay, as it did on P06.
- **PriceLabs registered both P20 bookings** at the 27 Dec 20:01:45Z save-driven refresh (17 Jan check-in row has no `booked_price` yet). The -2% February DSO on these nights cost about £28-£29 list (comp-east, comp-west).
- **New unsellable arrivals: 20 Feb (min 3, 2 nights to the check-in, £252) and 21 Feb (min 3, 1, £239)** (row 21). Half-term nights 7-21 Feb: 15 n still open, £3,599.

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P20 | **3-7 Jan** | £1,047 (-10%, Reyhan 23 Dec) | comp-east 3-6 Jan card £212.67 vs £276 (n 10): **P20 / -22.9%**, range starts at +10.3%; comp-west P25 / -24.6%, 11.3% under the line; market CW 3 Jan +7.8 vs STLY (compressed, darts final) | **Row 12: -10% -> 0% (about £1,163, +£116)** |
| P20 | **16 Jan (orphan, min 1)** | **£303 (+50%)**; card £382 for 1 n | comp-east band n 2 P100; market £28 over P75 on a 16.2% night; comp-west wider 1-night P33 (weak sample) | **Row 12: +50% -> 0% (about £202); keep min 1** (conflict 5) |
| P20 | 22-23 Jan | 241 / 245 (-8%) after the engine +£19-£20 | comp-east 22-25 Jan P50 / -9.9%, inside; comp-west 22-24 Jan card at 0% would be P62 / +6.4%, above the median | **Hold -8% (withdrawn)** |
| P20 | **24-27 Jan** | -8% | comp-west 25-28 Jan P43 / -15.7%, 0.8% under the line; comp-east 25-28 Jan P50 / -7.1% | **Row 12: -8% -> -4% (+£38)** |
| P20 | 28-31 Jan | 0% | P50-P80 | hold |
| P20 | **7-17 Feb** | -2% min 4 | comp-east: the -2% (a-reyhan-2011) stays unsupported; comp-west 15-18 Feb card est. P36 / -7.4% (inside) | **Row 12: -2% -> 0% (+£55)** |
| P20 | 18-21 Feb | min 3, 0% (Reyhan 27 Dec) | comp-east P36 / -2.5%; comp-west P40 / -0.1%; Charli XCX O2 19-20 Feb | **recognised** |
| P20 | status | next 30 **19/30 = 63.3%** vs 27% (PriceLabs 67%); next 60 30/60 = 50.0%; 5.0 (6); Airbnb capacity 6 (day 40); `recommend` raise +21.8% (x0.85 line kept: 6 reviews) | occupancy; comp-east; comp-west | rows 25, 34, 36 |
| P01 | handed back | pushed 28 Dec 06:39:52Z with no save | policy | off the agenda |
| P14 | all nights | **Smoobu £536 = PriceLabs on 60 of 60 open nights**; 0% booked next 7 / 30 / 60; 27 Dec and tonight unsold; only bookable searched stay 11-15 Jan = P100 / +132% vs kept (£230, n 8); **push stale 24h06m (section 4)** | occupancy; pricelabs C1, M2; comp-central | **numbers only; confirm or revert the £536 minimum (a-reyhan-2312, row 8)** |
| P02 / P03 / P07 | blocked | P02 1-BR below P25 on 15 of 60 dates (29 Dec-10 Jan -25% to -32% vs P50); P03 below the 3-BR P25 on 56 of 60 (n 28, indicative); P07 1-BR band £169-£241.50 | intentional blocks | numbers only; **P02 Vrbo copy push on, last push 24 Feb 2026 (307 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5); comps 49956451 / 52679401 / 1501211872839579235 unpriced | numbers only | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs C2, log; channel §5; market §1-§2, §4; comp-central EW and call 1.

**EW13 did not sell on 27 or 28 Dec.** 27 Dec lapsed unsold (£180 after the fact, min 2). **Tonight (28 Dec) is open at £229 (Reyhan's 27 Dec -15%, was £270), still min 2, with a 29 Dec check-in: it cannot sell as set.** 28-29 and 28-30 Dec are not returned on Airbnb (channel). The min 1 asked since 22 Dec (a-reyhan-2112, a-eaglewharf-0212) is not applied (seventh day).
- Next 30: EW13 **28/29 = 96.6%** (3 Jan blocked), EW19 **29/30 = 96.7%** (Compressed by class), both on long stays sold at 0.68, not short-stay demand (occupancy). **EW19's 52-night stay arrives 31 Dec (in 3 days) and EW13's 35-night stay 4 Jan (in 7).**
- Market: N1 1-BR tonight 75.9% (-1.1 vs STLY); **February 19.4% (-12.1 vs STLY)**, still the weakest cell.

**Long stays: the 0.68 leak is unchanged** (channel §5): EW13 4 Jan-8 Feb **-£750.24 exact** (0.6800 of £6,252); EW19 31 Dec-21 Feb **-£1,183.20 estimate**. Both payouts are fixed; the rule matters for the next long stay (t-ew-longstay-1812).

**Tonight (conflict 7, part 1): set 28 Dec min 2 -> 1 at £229 this morning.** comp-central: `recommend(0.57, 0.66)` fix-listing; an estimated min-1 card of £314.88 (0.72 x £229 + £150) sits 12% under the wider 1-night median £359 (n 5) and 5% under the 1-bed median £330 (n 2). market raises no objection (N1 1-BR P50 £190, P75 £250). It is worth doing only if someone acts before the evening; otherwise the night lapses.

**3 Jan: blocked in Smoobu since 27 Dec 10:15 (Smoobu), author NOT CHECKED.** It was the one bookable night between the 29 Dec-3 Jan and 4 Jan-8 Feb stays (£200, min 1). PriceLabs now shows £267 (cause NOT CHECKED; no save). **Confirm the block is intended.** The +26% DSO and the £150-floor problem are **withdrawn**: at £267 the card's room part would be £192. If the block is not meant, open it at min 1 near yesterday's £200 (comp-central: £267 would be wider P100 / +75%).

**February (conflict 7, part 2):** Reyhan moved 8-28 Feb from -3% to -5% (8-22 Feb **£3,261 -> £3,036**).
- comp-central: own cards 8-11 Feb kept P33 / -25%, wider P47 / -5% (n 97); 12-16 Feb P10 / -27%, P44 / -6%; half term 15-18 Feb P43 / -23%, P48 / -3%. NL 1-bed £191-£231, between P75 and P90 on 18 of 21 nights. `recommend(0.68, 0.27)` raise +10%, which the 1-bed evidence does not carry. **Supported: undo the -5% on 8-22 Feb (+£160).**
- market: recognise the -5% (N1 -8.3 to -17.6 vs STLY on every night; EW13 still over P75).
- **Call: 8-22 Feb -5% -> 0% (£3,036 -> about £3,196, +£160); 23-28 Feb: recognise the -5%** (no comp stay priced there; N1 below STLY). The rule is the comp positioning; 0% puts the cards at about the wider median, while market's STLY reading is why the call stops at 0% and not +10%.

**EW19 30 Dec:** £341 min 1 (card £245.52, 0.720): **hold** (comp-central: wider P75 / +30% (n 4) on the observed £396 card incl. cleaning; one-night orphan; cleaning-led card). EW19 21-25 Feb engine -£93.

**Recommended setup (rows 3, 13, 23; a-reyhan-2112 / a-eaglewharf-0212, day 27)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 28 Dec | -15% min 2 (Reyhan 27 Dec), £229, one night before a check-in | **min 1; price held at £229** | comp-central est. £314.88 vs wider £359 (n 5) |
| 2 | EW13 3 Jan | blocked in Smoobu; PriceLabs £267 | **confirm the block; no price ask** | comp-central call 1 |
| 3 | EW13 8-22 Feb | -5% (Reyhan 27 Dec) | **0%** | comp-central kept P10-P43, wider P44-P48 |
| 4 | EW13 23-28 Feb | -5% | **hold (recognised)** | market N1 below STLY; no comp stay priced |
| 5 | Minimum price | 150 (Reyhan 16 Dec) | **165** on both (confirm or revert) | the lowest open EW night is above £165 |
| 6 | 20% Special offer | on (both) | **end on short stays (your call; visible discount)** | every short EW card 0.720 |
| 7 | Hidden Airbnb layers | 0.9 on short stays; extra 15% on 28+ night stays (0.68) | **remove** (row 7) | channel §4-§5 |
| 8 | Occupancy profile / recency | recency on; OBA; orphan factor | **recency off; Orphan factor off; OBA Market Driven** (row 20) | 26 Dec `reason` (carried) |
| 9 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

**`base_price` changed on no listing; min, max and sync did not change either** (`listings.csv` 27 vs 28 Dec; pricelabs). PriceLabs recommended bases were not re-read today: the "rec" values below are the 27 Dec read (labelled).
- Base vs bedroom-matched P50 uses **today's `market.csv`** (market §1; P50 moved -£1 to +£4). The open-night average vs P50 is pricelabs M3 (29 Dec-27 Jan, on the 27 Dec P50).

| Ref | Base / PL rec (27 Dec) | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 199 | next 30 33.3% vs 18%; **+14.3% vs 2-BR P50 £175**; open average £123.95, -29.2% vs P50; 24 of 25 open January nights under market P25; **no Airbnb listing carries the price today** | **Confirm 200 and record, or revert to 220.** Fix the Airbnb listing first (rows 1-2); the levers are the DSOs and the OBA (rows 11, 20) |
| **P05** | **580** / 546 | next 30 51.7% vs 36%; q +0.096; **+3.6% vs 4-BR P50 £560**; the April stay sold at list about P50 | **Hold 580 and record it** (a-reyhan-1312). The levers are Reyhan's -15% / -10% and the OBA -15% (rows 10, 20) |
| P06 | 357 / 357 | reopening unconfirmed; **-14.8% vs P50 £419**; open average £230.62, -44.8% vs P50; 10 Jan on the floor | **Hold** (numbers only; the floor is part of a-p06-reopen-0912) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 277 | 20.0% vs 34%; **-0.3% vs P50 £287**; open average £156.84, -44.6% vs P50; January `recommend` fix-listing | **Hold 286**; the rec 277 cut is not supported (fix-listing = no price move) |
| P12 | 299 / 290 | **+45.1% vs 2-BR P50 £206**; continuing 30.0% vs 33%; open average £194.23 (-5.7%) | **Hold; handback decision first** |
| **P13** | **270** / 250 (3064856), 254 (3090701) | 20.0% vs 30%; **+26.8% vs P50 £213**; open average £154.44 / £165.64, -27.8% / -22.6%; 15-18 Jan P0 | **Keep 270 and record it (eighteenth day). 250 not supported** |
| P14 | **565 / min 536** / rec 524 | 0% vs 27%; 60 of 60 at the minimum (special setup) | **Numbers only** |
| P20 | 330 (your 350) / 335 | 63.3% vs 27%; **+31.5% vs P50 £251**; open average £225.83, -10.0% vs P50 | **Conflict: confirm 350 or record 330.** The levers are the DSOs and the OBA (rows 12, 20) |
| Scott Ellis | 450 / 450 | **+15.7% vs 3-BR P50 £389**; next 30 **16.7% vs 32%**; 22 of 24 open nights between P25 and P50; comps fix-listing | **Hold 450; record it.** No base cut (section 6) |
| Eagle Wharf 13 | 295 / 301 | +70.5% vs 1-BR P50 £173; next 30 96.6% (long stay); 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 307 | +70.5% vs P50 £173; next 30 96.7% (long stay) | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **P04: one fix order, and where the price moves land.** channel and comp-east agree on every fact (1657 HTTP 410, absent from 64 searches; 1455 HTTP 200, identical totals over the booked windows). **Call: close 2-4 and 15-18 Jan on 1455 today (t-p04-doublebook); check why 1657 is gone and whether its two stays are intact, relist if a mistake (new t-p04-1657gone-2812); then unlist 1455 or map it to 3562176.** comp-east's P04 price calls (4-14 + 18 Jan 0% +£165; 19-31 Jan 0% +£184; 1-17 Feb -2% +£77; 18-20 Feb +5% +£53) and market's 18-20 Feb +5% (+£53) agree and are adopted (row 11); yesterday's +5% on 4-14 / 18 Jan becomes conditional on an Airbnb listing selling our prices again. **With 1657 gone these DSOs reach Booking.com only.**
2. **P05 January (one call per range).** comp-central: 4-9 Jan 0% (+£293 exact), 24-28 Jan 0% (+£300), 21-23 Jan -8% (+£27), 2-3 Feb 0% (+£62): about +£682. market: 4 / 6 / 7 Jan and 25-28 Jan 0% (+£402); hold 5 Jan and 22-24 Jan.
   - **4-9 Jan -> 0% (+£293), including 5 Jan.** market's hold on 5 Jan rests on SJW -8.9 vs STLY, but market's own table puts P05 under the 4-BR P25 on all four nights at -15%, and comp-central's stays (4-7, 4-10, 4-11) are kept P0. The sizing rule is the comp positioning; 0% on 5 Jan stays inside the +9.6% line.
   - **24 Jan -15% -> -8% (+£29); 25-28 Jan -15% -> 0% (+£238, market's figure).** 24 Jan takes market's hold back to yesterday's accepted -8% (SJW -8.6 vs STLY); comp-central's 0% on 24 Jan is not taken for that reason.
   - **21-23 Jan -10% -> -8% (+£27):** comp-central; market's 22-23 Jan hold band includes -8%.
   - **2-3 Feb -8% -> 0% (+£62):** comp-central; market reads the nights as neutral (-3.4 / +2.0), so nothing contradicts it.
   - **Total about +£649 list (row 10).** Valentine 13-16 Feb +10%: comp-central +£182 and market +£180 agree; **£182 is used** (sized on today's £1,636). 17-18 Feb +3% (+£33, market) (row 19).
3. **SEG (one 2 Jan call).** comp-central: revert the -5% (+£79 est.), 2 Jan min 1 withdrawn. market: revert to 0% (+£327), 2 Jan min 1.
   - **Revert the -5% to the pre-save DSOs (+£79 est.), not to 0%.** market's +£327 assumes no DSO was live before the save; yesterday's record shows -4% from 4 Jan, and fix-listing supports nothing above the pre-save setting.
   - **2 Jan: keep min 3 (comp-central).** 2 Jan is no longer an orphan (the 3-23 Jan reopening joined it to a 2-30 Jan run; pricelabs M4 agrees), it sells as 2-5 Jan at kept P50, and min 3 is the policy minimum. market's min 1 would split the first night off the run.
4. **P11 3-14 Jan.** comp-central: back to -5% (+£41 / +£40 / +£18); February raise downgraded to hold. market: 10-13 Jan -10% -> 0% (+£64). **Call: -5% on all three ranges; February hold (row 18).** Fix-listing on every January stay supports returning to the pre-save -5%, not a raise past it; the Masters compression is why the revert is safe. The February +3% is withdrawn because `recommend` now sits on its boundary (comp-central).
5. **P20 (one 16 Jan call).** comp-west: 3-7 Jan 0%, 24-27 Jan -4%, 22-23 Jan withdrawn, 16 Jan hold the +50% (EV £76). comp-east: 3-7 Jan 0% (+£116), 22-23 Jan 0% (+£42), 24-26 Jan -4% (+£29), 27 Jan 0% (+£19), 16 Jan -8% (about £186), 7-17 Feb -2% -> 0% (+£55). market: 16 Jan 0% (about £202), keep min 1.
   - **16 Jan: +50% -> 0% (about £202), min 1 kept.** The gap-fill rule is min 1 with the price unchanged; £303 is £28 over the CW 2-BR P75 on a 16.2% night (market) and P100 of the band (comp-east). comp-west's "hold" rests on a 1-night sample it calls mostly new or unrated; comp-east's -8% rests on a band of n 2. 0% sits between them, at market P50 (£203).
   - **3-7 Jan 0% (+£116):** all three agree.
   - **22-23 Jan: hold -8% (comp-west).** After the engine's +£19-£20, comp-west's 22-24 Jan card at 0% would sit above the median (P62 / +6.4%), outside the supported range; comp-east's 22-25 Jan reading is inside at today's price, so no move is required.
   - **24-27 Jan -8% -> -4% (+£38, comp-west's sizing):** both sections take -4% on 24-26 Jan; 27 Jan stays with -4% as yesterday (its 0% rested on an event market has withdrawn).
   - **7-17 Feb -2% -> 0% (+£55, comp-east):** comp-west makes no February call that contradicts it (15-18 Feb card est. P36 / -7.4%).
   - **18-21 Feb (Reyhan): recognised** (both). It creates unsellable 20-21 Feb: 20 Feb min 2, 21 Feb min 1 (row 21).
6. **P20 22-28 Feb: one ratio and one commission reading.** The share is **0.754 of the Smoobu £1,388 in force** (channel): Booking.com is fed from the Smoobu rate, which channel read before the sale; 0.753 (PriceLabs `booked_price` £1,390, comp-east / comp-west) is the same price within £2; 0.726 uses today's price (market, comp-west), which was not in force; occupancy's 0.795 covers only 22-25 Feb. **Commission:** channel "15.0% of £1,197.20", comp-east "15% of room + £150" and comp-west "17.1% of room" are one number on two bases (£179.58 = 0.15 x (£1,047.20 + £150) = 17.1% of £1,047.20). **No booster question.** The shared brief's "half term" was wrong: 15-19 Feb is half term (market, comp-east verified).
7. **EW13 (one call).** comp-central: tonight min 2 -> 1 at £229; 8-22 Feb undo -5% (+£160); 3 Jan confirm the block. market: recognise the February -5% (N1 -8 to -18 vs STLY; EW13 still over P75). **Call: tonight min 1 at £229; 3 Jan confirm the block, no price ask; 8-22 Feb back to 0% (+£160); 23-28 Feb recognise the -5% (rows 3, 13).** The rule is the comp positioning (0% puts the cards at about the wider median, kept P10-P43 below it); market's STLY weakness is why nothing above 0% is taken, and why 23-28 Feb, with no comp stay priced, keeps the cut.
8. **P13 (twins distinct).** comp-west: 15-24 Jan -8% -> 0% on 3064856 / -1% on 3090701; 10-14 Jan withdrawn (hold -8%); 25-31 Jan hold; EV about £25. market: 3064856 3-11 Jan back to about £145-£155 (+£112); half term / 20 Feb / 14 Mar rises (+£56).
   - **Call: comp-west's January set; 3-11 Jan hold and read `reason`; 12-14 and 25-26 Jan 3090701 one point lower; February 15-16 Feb +5% and 20 Feb +3% on both; 14 Mar optional (rows 15, 16, 19).**
   - Why: the sizing rule is the comp positioning, which has both twins inside or above their lines on 3-11 Jan; market's raise would undo an engine cut whose cause is not read (if it is OBA or recency, the fix is the setting, row 20). market's February rises are compatible with comp-west (15-18 Feb at +5% is P56 / +1.2%).
9. **P12 continuing.** comp-east: 6-9 Jan 0% (+£90), 10-14 Jan -5% (+£52), hold from 15 Jan. Handback-aware: nothing. **Handback-aware: nothing; Reyhan's 24-26 Dec P12 saves go to you as confirm or revert (row 4). If you confirm P12 continues, comp-east's list applies (row 24).**
10. **P05 18-24 Apr layers.** channel: 0.765 = 0.90 x 0.85 exactly (£2,858.81 vs £2,858.79). pricelabs and market: 12% early booking x 10% long stay = 0.792, leaving about £100.91 (0.966) unexplained. **The exact fit (0.90 x 0.85) is used;** the 0.88 x 0.90 split needs an unexplained residual, so it is not. Either way the breakdown is NOT CHECKED (row 7).
11. **Unlogged engine totals.** pricelabs H4 gives engine-only moves outside the saved ranges (P20 +£277, P13 -£193 / -£163); occupancy gives all Smoobu list moves on open nights (P20 +£441, P13 -£193 / -£163, P05 -£214, SEG -£75). **Both are right on their bases;** section 5 uses pricelabs for "engine" and occupancy for "all moves".
12. **Smoobu time of the P20 sale.** The shared brief and occupancy write 27 Dec 17:02 (Smoobu); channel converts it to 16:02Z (UTC+1). The price in force is the same on either reading (section 0, Clock).

## Executive summary

1. **Barking's synced Airbnb listing has disappeared (new, critical).**
   - Airbnb 1657859794156786222 returns HTTP 410 and is in none of 64 P04 searches (channel, comp-east). **The unsynced copy 1455 is now P04's only live Airbnb listing**, so our PriceLabs / Smoobu prices reach no P04 Airbnb listing and every open P04 night can double-book against Booking.com (inference).
   - 1455 still sells the booked 2-3 Jan and 15-17 Jan at identical totals for a seventh day; the 2-4 Jan stay arrives in 5 days.
   - **Today: block 2-4 and 15-18 Jan on 1455; check Airbnb > Listings for why 1657 is gone and that its two stays are intact; relist it if that was a mistake; then unlist 1455 or map it to 3562176.**
2. **Two six-night sales, both well below our price.**
   - **P05 Airbnb 18-24 Apr: £2,858.79 = exactly 0.765 of £3,737 (-£878.21)** where policy gives 0%; 0.90 x 0.85 (the 5-night long-stay 10% and a 15% layer). It sold under the 4-BR P25 on 22-23 Apr, the nights before the London Marathon weekend. Hidden-layer ledger: **£7,786.48 confirmed, 15 of 16 bookings**.
   - **P20 Booking.com 22-28 Feb: £1,047.20 = 0.754 of the Smoobu £1,388** (Booking.com promotions, kept); commission exactly 15% of room plus cleaning. It is the week after half term, not in it.
3. **Reyhan cut again on 27 Dec (12 entries, one IP address on one login)**, mostly against the comps: P05 4-7 and 24-28 Jan to -15% and 2-3 Feb to -8%; SEG 2-30 Jan -5%; EW13 8-28 Feb -5%; EW13 tonight -15% but still min 2; P20 16 Jan +50%. Confirm or revert under **a-reyhan-2812**: P05 back to 0% / -8% / 0% (**+£649 list**), SEG back to the pre-save DSOs, EW13 8-22 Feb 0%, P20 16 Jan 0% with min 1. Recognised: P20 18-21 Feb, P05 11-25 Feb -1%, EW13 23-28 Feb.
4. **Tonight: EW13 28 Dec is open at £229 with min 2 before a 29 Dec check-in.** Set min 1 this morning or it lapses (seventh day asked). EW13 3 Jan is now blocked in Smoobu: confirm it is meant.
5. **Scott Ellis: nothing sold into January since the cancellation** (next 30 16.7% vs 32%). Comps read fix-listing on every stay: revert the -5%, keep the existing 20% offer, add nothing, keep 2 Jan at min 3; read the cancellation fee; re-read 30 Dec.
6. **Decisions still open:** P12 handback (day 25), P06 reopening (day 20; new -2% cuts, 10 Jan on the floor), both P13 Monthly 25% -> 20% (eighth day), P13 twins identical on 12-26 Jan.
7. **PriceLabs refresh:** P14 is 24h06m stale; P20, EW13, P05 and P06 skipped the 27 Dec job and P20's two bookings reached PriceLabs only through a manual save. The P05 April sale is still not in PriceLabs.

**Last 30 nights (28 Nov-27 Dec, 14 units with Smoobu history):** occupancy **33.6%**, ADR **£232.80**, RevPAR **£78.15**, revenue **£32,824.90**, **141 nights** (kpi_pack `portfolio_last30`; 27 Dec: 142 / £32,690.45 / 33.8% / £230.21 / £77.83).
- **Reconciliation (occupancy): window roll only.**
  - **27 Nov out: 7 n / £1,698.20** (P01 £152.13, P04 £150.99, P05 £621.47, P06 £201.96, P11 £179.58, P12 £217.80, P20 £174.27).
  - **27 Dec in: 6 n / £1,832.64** (P04 £134.59, P05 £646.85, P06 £260.62, P11 £280.61, P13 £252.29, P20 £257.68).
  - 142 - 7 + 6 = 141; £32,690.45 - £1,698.20 + £1,832.64 = £32,824.89 (pack £32,824.90, 1p rounding).
  - Lapsed unsold 27 Dec: P14 £536; continuing P12 £334 (min 1); unmapped EW13 £180.
- **Last 365 (28 Dec 2025-27 Dec 2026): 2,326 n, £441,002.22**, occupancy 49.0%, ADR £189.60, RevPAR £92.94 (27 Dec: 2,324 / £440,060.80 / 49.0% / £189.35 / £92.74).
  - 27 Dec 2025 out: 3 n / £756.64. 27 Dec 2026 in (excl. P04, null in the pack): 5 n / £1,698.05.
  - 2,324 - 3 + 5 = 2,326; £440,060.80 - £756.64 + £1,698.05 = £441,002.21 (pack £441,002.22, 1p).

**Next 30 (28 Dec-26 Jan), handback-aware: 71/209 = 34.0%, £16,589.55; ADR £233.66, RevPAR £79.38** (27 Dec: 77/210 = 36.7%, £18,422.19).
- 77 - 6 (27 Dec booked rolled out) = 71; 210 - 7 + 7 - 1 (P05 29 Dec block) = 209; £18,422.19 - £1,832.64 = £16,589.55.
- **Continuing: 80/239 = 33.5%, £18,442.62** (27 Dec 86/240 = 35.8%).

**Next 60 (28 Dec-25 Feb), handback-aware: 97/393 = 24.7%, £21,905.03; ADR £225.83, RevPAR £55.74** (27 Dec: 99/395 = 25.1%).
- 99 - 6 + 4 (P20 22-25 Feb) = 97; 395 - 7 + 6 - 1 = 393; £23,039.54 - £1,832.64 + £698.13 = £21,905.03.
- **Continuing: 106/453 = 23.4%, £23,758.10** (27 Dec 108/455 = 23.7%).
- **Unmapped, not in these totals:** Scott Ellis next 30 5/30 = 16.7% (£1,999.34); EW13 28/29 = 96.6%; EW19 29/30 = 96.7%.

**Pickup since 27 Dec (mapped): +2 bookings / +12 n / +£3,905.99 room, no cancellation anywhere:** P20 Booking.com 22-28 Feb (made 27 Dec 17:02 Smoobu, 6 n, £1,047.20 = £174.53 / n, lead 57) and P05 Airbnb 18-24 Apr (made 28 Dec 03:08 Smoobu, 6 n, £2,858.79 = £476.47 / n, lead 111). `total_gbp` is room only; cleaning is on top.
- **7 days (made 22-28 Dec, mapped): 6 bookings / 37 n / £9,911.56** (P04 1 / 3 / £286.87; **P05 2 / 15 / £6,677.91**; P06 1 / 8 / £1,030.88; **P20 2 / 11 / £1,915.90**). Dropped off: P11 1-7 Feb (made 21 Dec, 6 n, £834.47). 5 - 1 + 2 = 6; 31 - 6 + 12 = 37; £6,840.04 - £834.47 + £3,905.99 = £9,911.56. No mapped cancellation in the window.
- **Pace (kpi_pack):** **P11 pace_30 -20 n / -£2,008.61 / -54.4%** (was -49.9%); **P13 -19.3%** (was -13.2%); P12 continuing -34.5% (was -42.0%). All three moved by the window roll alone. No STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.

## What changed since 27 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): one new P05 stay

**Method (unchanged, occupancy):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33; room `total_gbp` from `data/snapshots/2026-12-28/reservations.csv`, joined to the 28 Dec Smoobu pull; cumulative; handback-aware counts only nights up to each unit's policy handback date.

| Group | Net since the rise (28 Dec) | 27 Dec |
|---|---|---|
| **Raised group, continuing** | **+111 n / +£28,335.24** | +105 / +£25,476.45 |
| **Raised group, handback-aware** | **+101 n / +£26,293.14** | +95 / +£23,434.35 |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 42 n / £8,986.55) | **+59 n / +£17,306.59** | +53 / +£14,447.80 |
| Raised, like-for-like, continuing | **+69 n / +£19,348.69** | +63 / +£16,489.90 |
| Unraised (P02, P08, P10, P14, P20) | **+81 n / +£14,615.47** (P20 +72 / +£13,413.87, P08 +9 / +£1,201.60) | +75 / +£13,568.27 |
| P04 (comparison) | +63 n / +£7,725.28 | same |
| P13 (comparison) | +31 n / +£4,992.51 | same |
| **Change since 27 Dec** | **raised +6 n / +£2,858.79 (P05 18-24 Apr); unraised +6 n / +£1,047.20 (P20 22-28 Feb)** | - |

| Ref | Net since 18 Oct (28 Dec) | Change vs 27 Dec |
|---|---|---|
| P01 | 0 / £0 | none; handed back after 20 Dec |
| **P05** | **+42 / +£15,258.86** | **+6 / +£2,858.79 (18-24 Apr)** (27 Dec +36 / +£12,400.07) |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | -3 / -£244.70 | none (handed back) |
| P11 | +3 / -£693.08 | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Reading: hold the bases.** Each group gained one 6-night booking; P04, P13 and P06's like-for-like are flat. The raised-group gain still sits mostly on P05 and on reopened P06 nights, and P11's net £ is still negative.
- **Context only (occupancy; before / after windows now 71 days each, including 28 Dec, by `booked_on`, current status):** raised group made 47 bookings / 219 n / £49,924.05 on 19 Oct-28 Dec (33 / 160 n / £37,366.48 still confirmed), vs 95 / 535 n / £115,993.08 on 9 Aug-18 Oct (72 / 392 n / £88,618.59). Unraised 19 / 93 n / £16,887.23 (15 / 81 n / £14,615.47 confirmed) vs 26 / 194 n / £24,941.62. Not handback-aware and different seasons, so this does not isolate the price rise.

### Per property
| Ref | Change since 27 Dec |
|---|---|
| P01 | Handed back; pushed 28 Dec 06:39:52Z with no save |
| P02 | Intentional block; push 28 Dec 00:12:39Z (24h00m45s); Vrbo copy last push 24 Feb 2026 (307 days) |
| P03 | Intentional block; Channex push 04:59:43Z (no save); engine -£160 (29 Dec-2 Jan); below the 3-BR P25 on 56 of 60 dates |
| P04 | **Synced Airbnb 1657 gone (HTTP 410); 1455 the only live P04 Airbnb listing**; 1455 still on sale over booked 2-3 and 15-17 Jan (day 59); no save; engine -£55; next 30 33.3% (roll) |
| P05 | **Sold 18-24 Apr on Airbnb at 0.765 of £3,737 (-£878.21)**; **Reyhan 4-7 / 24-28 Jan -15%, 2-3 Feb -8%, 11-25 Feb -1%**; 4-9 Jan £1,995 -> £1,914; **29 Dec blocked in Smoobu**; April sale not in PriceLabs; next 30 51.7% |
| P06 | **Reyhan 4-10 / 21-30 Jan -2%**; 19 open nights £4,392; **10 Jan on the £200 floor**; skipped the 27 Dec job; next 30 50.0% |
| P07 | Intentional block; pushed 28 Dec 06:39:45Z; numbers only |
| P08 | Handed back; pushed 28 Dec 06:38:23Z |
| P09 | Handed back; pushed 28 Dec 06:40:06Z; three comps unpriced |
| P10 | Handed back; pushed 28 Dec 06:39:49Z |
| P11 | No save; 3-14 Jan still -10% (£1,782 open); 30-31 Jan still min 3; next 30 20.0%, pace -54.4% |
| P12 | Day 25; 27 Dec +15% min 1 lapsed unsold (£334); no PriceLabs action; 52 open nights £10,577 |
| P13 | No save; **engine 3064856 3-11 Jan -£112**, twins 3 Jan £138 vs £170; **identical on 16 nights 12-26 Jan**; 15-18 Jan P0 twelfth day; Monthly 25% on both; pace -19.3% |
| P14 | Smoobu £536 on every open night; **push stale 24h06m at 06:58:55Z**; 27 Dec and tonight unsold |
| P15 | Not connected (t-unmapped); comp 1528442618668335413 unpriced |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £142-£235 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | **Sold 22-28 Feb on Booking.com at 0.754 of Smoobu (£174.53 / n)**; PriceLabs registered 17-22 Jan and 22-28 Feb; **Reyhan 16 Jan +50% min 1 (£303)**, 18-21 Feb min 3; engine +£277; new unsellable 20-21 Feb; next 30 63.3% |
| Scott Ellis | No sale into 2-26 Jan; **Reyhan 2-30 Jan -5% min 3** (2-25 Jan £6,205); 2 Jan min 3; next 30 16.7%; offer still on |
| Eagle Wharf 13 | 27 Dec lapsed unsold (£180); **tonight £229 min 2 (unsellable)**; **3 Jan blocked in Smoobu**; Reyhan 8-28 Feb -5%; next 30 96.6% |
| Eagle Wharf 19 | 30 Dec £341 min 1; engine 21-25 Feb -£93; 52-night stay arrives 31 Dec; next 30 96.7% |

### Open plan items: status today
| Item | Status 28 Dec (evidence) |
|---|---|
| t-p04-doublebook | **Not fixed, day 59:** 1455 on sale over booked 2-3 Jan and 15-17 Jan, identical totals (channel and comp-east agree); now the only live P04 Airbnb listing |
| **t-p04-1657gone-2812 (new)** | **Synced P04 Airbnb listing 1657 HTTP 410, in 0 of 64 searches; cause and the two stays NOT CHECKED** |
| a-p12-handback-0412 | **Day 25, undecided;** 27 Dec +15% night lapsed unsold |
| a-p06-reopen-0912 | **Day 20, unconfirmed;** Reyhan -2% on 4-10 / 21-30 Jan; 10 Jan at the floor |
| t-seg-cancel-2712 | **No sale into 2-26 Jan; -5% saved (against the hold); fee / payout NOT CHECKED;** 2 Jan min-1 ask withdrawn |
| a-airbnb-rules | **Day 60;** P05 18-24 Apr at 0.765 added; ledger £7,786.48 / £10,385.34; 15 of 16 |
| **a-reyhan-2812 (new)** | **12 entries on 27 Dec (P05, P06, P20, SEG, EW13); one IP address on one login** |
| a-reyhan-2712 | Not reverted; P05 4-7 and 24-28 Jan now superseded by the 27 Dec -15% (a-reyhan-2812); P13 26 Dec saves still live; P12 27 Dec moot (lapsed) |
| a-reyhan-2312 | P11 3-14 Jan -10% still live; P14 £536 confirmation yours; login question open |
| a-reyhan-2112 / a-eaglewharf-0212 | **Not applied (seventh day / day 27):** EW13 28 Dec min 1 (tonight); 3 Jan part moot (blocked); February went to -5%; P11 30-31 Jan min |
| **a-reyhan-0912** | **Closed today (done, moot):** P05 29 Dec is blocked in Smoobu and not on sale on Airbnb (0 results), so the open gap-blocker's "confirm intent" no longer applies; the P20 26 Dec part was already moot |
| a-p20-dec-0212 / a-reyhan-1912 | 16 Jan min 1 applied (with +50%); 3-7 Jan -10% still live; 22-23 Jan withdrawn; 24-27 Jan -4% kept |
| a-reyhan-2012 / a-reyhan-1612 | **Not reverted; P05 deepened again on 27 Dec**; P13 15-18 Jan P0 twelfth day |
| a-discount-cut | **No cut removed; 9 new or deeper DSO rows on 27 Dec;** P11 February raise withdrawn |
| t-pl-push-1811 | **Day 41: P14 stale (24h06m); P20 / EW13 / P05 / P06 skipped the 27 Dec job; interval 13/19** |
| t-pl-1819dec-0412 | OBA still "Aggressive" on P05 and P20 (`get_customizations`); P05 4-9 Jan OBA -15% at 57% vs 36%; P20 OBA +0% now its sales are counted |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (eighth day on 3090701) |
| t-p13-parent-2712 | **Not done:** 3090701's DSO rows still the parent's copy; 16 identical nights 12-26 Jan |
| t-feb-compression-2312 | **Not applied (sixth day);** P05 17-18 Feb now £811 after the -1% |
| t-gapfill-2012 | P20 16 Jan min 1 applied (by Reyhan's save); **new: P20 20-21 Feb**; EW13 28 Dec tonight; P05 24-28 Apr is a 5-night gap (do not discount) |
| a-tidy | **P20 17-21 Jan now in PriceLabs (fixed);** new: P05 18-24 Apr not yet in PriceLabs; two Smoobu blocks of unknown author; pack built before market / comps / channel_checks |

- **Closed today: 1.** **a-reyhan-0912** (done, moot: the P05 29 Dec gap-blocker is now blocked in Smoobu and off sale on Airbnb; nothing in it is left to confirm). Closed on today's data only.
- **New today: 2**, neither in the 199 used ids: **t-p04-1657gone-2812** (critical) and **a-reyhan-2812** (high). The P05 0.765 goes to **a-airbnb-rules**; P14's stale push to **t-pl-push-1811**; P20 20-21 Feb to **t-gapfill-2012**; the EW13 3 Jan block to **a-eaglewharf-0212**; the P05 £120 fee to **a-extra-guest**; P20's commission on cleaning to **t-cleaning-commission**. No done, dismissed or dropped id was reused.
- **Open: 66** (65 - 1 + 2).

## Actions - 2026-12-28

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (the P04 double-booking exposure and the missing listing, EW13 tonight, P12, P06, SEG, hidden layers, Reyhan's saves, the push job). The rest follow by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 28 Dec, handback-aware). These are upper bounds; elasticity is not measured. Formula and figures: `/tmp/claude-0/s/091863761857/scratchpad/strategy28/ev.py`.
- **Channel factors** (channel §4, §8; comp-west 22 of 22 card fits):
  - Airbnb **0.765** with the night at lead 1-28 (to 25 Jan) and **0.900** at lead 29+ (from 26 Jan);
  - Scott Ellis and Eagle Wharf **0.720**;
  - **P11 (Booking.com only) 0.844** (the 1-7 Feb booking);
  - **P04: booked share only, and Booking.com only until an Airbnb listing carries our prices again** (rows 1-2).
- **Booked shares** (occupancy 28 Dec):
  - next 30: P04 0.333, P05 0.517, P11 0.200, P13 0.200, P20 0.633, Scott Ellis 0.167, EW13 0.966;
  - next 60: P04 0.167, P05 0.407, P11 0.200, P13 0.100, P20 0.500, Scott Ellis 0.083, EW13 0.678 (EW13's share is its long stay, so its February figure is a loose upper bound).

**Bounds** (`listings.csv` 28 Dec, unchanged): P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; **P14 £536-2,000**; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 23 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P04 | **t-p04-doublebook (critical, day 59): today, block 2-4 Jan and 15-18 Jan on 1455** (closes the booked 2-3 and 15-17 Jan; the 2-4 Jan stay arrives in 5 days). **After row 2: unlist 1455, or map it to 3562176** (it has 26 reviews at 4.69). Until then, block on 1455 every night that sells on Booking.com. 1455's 2-night stays break the 3-night rule. | Airbnb host > listing 1455876748739910219 > Calendar; Smoobu > Channel Manager > Airbnb (mapping) | **channel: 2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64 and 15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan £543.57 / £542.80 / £402.81 / £404.34 / £539.75 (06:57:56-06:58:40Z); comp-east: the same stays at £600 / £452 / £420 and £403-£544 (06:56:45-06:56:59Z)**, identical for a seventh day; Smoobu booked 27 Dec-4 Jan and 15-18 Jan; checkout not run | Not quantified (exposure: relocation on two booked, paid stays, and now on every open P04 night) | Corentin | 2026-12-28 |
| 2 | P04 | **t-p04-1657gone-2812 (new, critical): find out why Airbnb 1657859794156786222 is gone; check the 27 Dec-4 Jan and 15-18 Jan reservations are intact on Airbnb; if it was removed by mistake, relist it and confirm the Smoobu Channel Manager link to 3562176.** Then row 1's last step. | Airbnb hosting dashboard > Listings; Airbnb > Reservations; Smoobu > Channel Manager > Airbnb > 3562176 | **channel: room page HTTP 410 at 07:02:22Z / 07:02:31Z, in 0 of 23 P04 searches; comp-east: HTTP 410 at 07:04:31Z / 07:05:06Z / 07:05:10Z, in 0 of 41 P04 searches (25 wide, 16 targeted); HTTP 200 and bookable on 13 stays on 27 Dec**; Smoobu still `confirmed` on both stays | Not quantified (P04 had Airbnb 84.1% of its last-365 revenue; no Airbnb listing carries our prices today) | Corentin | 2026-12-28 |
| 3 | EW13 P11 | **a-reyhan-2112 + a-eaglewharf-0212 + a-reyhan-2812 (EW13 tonight), seventh day: this morning, EW13 28 Dec min 2 -> 1, price £229 held.** **EW13 3 Jan: confirm the Smoobu block is intended** (no price ask; the +26% / floor ask is withdrawn). **P11: 30 Jan min 2, 31 Jan min 1.** | PriceLabs 3593000 > DSO 27-28 Dec > min stay; Smoobu > Calendar > 3593000 (3 Jan); PriceLabs 3064196 (+Vrbo copy) > DSO 30-31 Jan | pricelabs C2: **28 Dec open £229, min 2, 29 Dec "Booked (Check-In)"**; channel: 28-29 / 28-30 Dec not returned; comp-central: est. min-1 card £314.88 vs wider £359 (n 5), 1-bed £330 (n 2); **3 Jan "Blocked channel" created 27 Dec 10:15 (Smoobu)**, PriceLabs £267 (room part £192 > £150); P11 30-31 Jan min 3 on a 2-night run (£218 / £177) | Not quantified (EW13 tonight at most £164.88 room = 0.72 x £229 if it sells; P11 30-31 Jan at most £395 list) | Corentin / Reyhan | 2026-12-28 |
| 4 | P12 | **a-p12-handback-0412 (critical, day 25): decide today.** (A) Handed back: revert Reyhan's 2-9 Jan -10% (24 Dec), 10-14 Jan -10% (25 Dec) and 27 Dec +15% min 1 (26 Dec; lapsed); block 2699998 except the booked 28 Dec-6 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; Sync off on 2699998 and `_386e…`. (B) Continuing: update `policy.json handbacks.P12`, then row 24. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs 2699998 / `_386e…`; `policy.json` | occupancy: 27 Dec lapsed unsold at £334 (min 1); continuing 9/30 = 30.0%, pace -34.5%; comp-east: **bookable on 11 of 20 stays; 52 open nights £10,577**; pricelabs: no P12 save since 26 Dec | Not quantified (a decision). Continuing adds +9 booked / +30 inventory / +£1,853.07 to next 30 | Corentin | 2026-12-28 |
| 5 | P06 | **a-p06-reopen-0912 (critical, day 20) + a-reyhan-2812 (P06): confirm or revert the reopening.** (A) Confirm: record that P06 is blocked from 31 Jan 2027 only; **state a guest-paid floor for 4-12 and 21-30 Jan** (the £200 Smoobu floor sold at £128.86 room on Booking.com; 10 Jan is now on it); confirm or revert Reyhan's 27 Dec -2% on 4-10 / 21-30 Jan; say whether OBA ("Aggressive") and Booking Recency act on these nights; answer the Visibility Booster question on 13-21 Jan (18.0% of room + cleaning). (B) Revert: re-block the unsold 4-12 and 21-30 Jan in Smoobu, honour 13-21 Jan. | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > DSO / Min price / Customizations; Booking.com extranet | pricelabs log 20:00:15Z / 20:00:24Z: **4-10 Jan £1,516 -> £1,480, 10 Jan £205 -> £200**; pricelabs M2: 1 of 19 open nights at the floor; comp-central: own cards kept P0-P29, **NL 12 of 19 nights under P25**; occupancy: next 30 15/30 = 50.0% vs 37% | Not quantified (numbers only, policy) | Corentin | 2026-12-28 |
| 6 | SEG | **t-seg-cancel-2712 (critical) + a-reyhan-2812 (SEG).** (a) **Read the cancelled Booking.com 3-24 Jan reservation: cancellation fee or payout.** (b) **Revert Reyhan's 2-30 Jan -5% to the DSOs live before it** (yesterday's record: -4% from 4 Jan; read the DSO history first). (c) **No further cut, no new or deeper offer; keep the existing 20% Special offer.** (d) **2 Jan: keep min 3** (the min-1 ask is withdrawn: 2 Jan now opens the 2-30 Jan run). (e) Re-read 30 Dec: if 3-9 Jan is still unsold, the fix is visibility (first review, ranking), not price. | Booking.com extranet > Reservations (Scott Ellis); PriceLabs 3588993 > Date-specific overrides 2-30 Jan; Airbnb 1823298025501355473 > Special offer | occupancy: **no sale into 2-26 Jan; next 30 5/30 = 16.7% vs NW8 32%**; pricelabs log 20:02:19Z: 2-25 Jan £6,265 -> £6,205, 2 Jan min 2 -> 3; comp-central: **`recommend` fix-listing on every stay; NL 22 of 24 nights P25-P50; 2-5 Jan card kept P50 / -1%**; channel: Airbnb 0.720 on 9 of 9 stays, 2-23 Jan £3,952.80 | Revert: £79 x 0.720 x 0.167 = **about £9** (estimate; prior DSOs not read) | Corentin | 2026-12-30 |
| 7 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 60) + t-ew-longstay-1812.** (a) **Read the Airbnb breakdowns of P05 18-24 Apr (paid 0.765 = 0.90 x 0.85 at lead 111) and P20 17-22 Jan (0.850) first**, then P05 29 Apr-8 May, P04 15-18 Jan, EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan. (b) Read the Smoobu Airbnb Default pricing rules on 3166592, 3547481, 3562176, 3288517, 2699998, 3064856, 3090701, 3588993, 3593000, 3593001. (c) Then remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%; on EW13 / EW19 stop any last-minute rule on 28+ night stays. Keep visible weekly 15% / monthly 20%. Change nothing until (a) is read. | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules | channel §1, §4: **P05 18-24 Apr £2,858.79 = 0.7650 of £3,737 (-£878.21; policy 0% at 6 n); ledger £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy**; today's cards 0.765 inside 28 days, 0.900 beyond, 0.720 SEG / EW; EW long stays -£750.24 exact / -£1,183.20 est. | **£7,786.48 confirmed leak to date** (not a monthly figure); P05 alone -£878.21 on one stay | Corentin | 2026-12-29 |
| 8 | P05 SEG EW13 P06 P20 P13 P12 P11 P14 | **a-reyhan-2812 (new) + a-reyhan-2712 + a-reyhan-2312: Reyhan's saves, confirm or revert.** **27 Dec (12 entries, one IP address on one login):** P05 4-7 / 24-28 Jan -15%, 2-3 Feb -8% (row 10); P05 11-25 Feb -1% (recognised); P06 4-10 / 21-30 Jan -2% (row 5); P20 16 Jan +50% min 1 (row 12: min 1 recognised, +50% revert) and 18-21 Feb min 3 (recognised); SEG 2-30 Jan -5% (row 6); EW13 27-28 Dec -15% min 2 (row 3) and 8-28 Feb -5% (row 13: 8-22 Feb revert, 23-28 Feb recognised). **26 Dec (carried):** P13 8-9 and 15-31 Jan -8% copied to the twin (rows 15, 16); P12 27 Dec (lapsed). **25 Dec (carried):** P11 3-14 Jan -10% (row 18); **P14 minimum 565 -> 536 (special setup: confirm or revert)**; the login question (25 Dec: two different IP addresses on one login). | PriceLabs > each listing > Date-specific overrides; PriceLabs account users | pricelabs log and H1; market §2; comp-central overnight; comp-east / comp-west (P20) | Inside rows 3, 5, 6, 10, 12, 13, 15, 18 | Corentin | 2026-12-28 |
| 9 | Portfolio | **t-pl-push-1811 (high, day 41).** (a) **Check P14 > Sync status after 07:00Z** (last push 27 Dec 06:52:31Z, 24h06m24s at 06:58:55Z). (b) **Ask PriceLabs support** why 3547481, 3593000, 3166592 and 3288517 skipped the 27 Dec job (P20 36h36m25s), why 3267077 is not in today's job, why 2699998 / 3288517 skipped the 26 Dec job, what schedules the job (06:31:54Z two days running), and whether Sync Now / Refresh All are logged. (c) State the rule: fixed nightly time, or every listing within 24 h, and whether a booking should trigger a push. (d) Refresh 3166592 so 18-23 Apr reads booked. | PriceLabs > P14 > Sync status; PriceLabs support; `policy.json` | pricelabs C1, refresh rule: **13 of 19 at or under 24 h; P20 / EW13 pushed only by the 20:01-20:03Z saves; P20's two bookings registered only then**; P05 18-23 Apr still open in PriceLabs (live read) | Not quantified (P14 unmispriced so far: Smoobu = PriceLabs on 60 of 60) | Corentin | 2026-12-28 |
| 10 | P05 | **a-reyhan-2812 (P05) + a-reyhan-2712 (P05) + a-reyhan-2012 (P05 January): DSO 4-9 Jan -> 0%** (319 / 310 / 308 / 308 / 332 / 337 -> **375 / 364 / 363 / 362 / 369 / 374**; £1,914 -> £2,207, exact); **21-23 Jan -10% -> -8%** (+£27); **24 Jan -15% -> -8%** (347 -> about 376); **25-28 Jan -15% -> 0%** (339 / 350 / 325 / 337 -> **about 399 / 412 / 382 / 396**); **2-3 Feb -8% -> 0%** (358 / 359 -> about 389 / 390). Min 3 kept. With row 20 (OBA -15%). | PriceLabs 3166592 > DSO | comp-central: **4-12 Jan kept P0 on every stay (-11% to -17%) at today's DSOs; 24-27 Jan P0 / -10%; 2-6 Feb P50 / -2%; `recommend` raise +19.6%, capped at the +9.6% line; every 0% stay inside it**; 4-9 Jan `reason` (exact); market: **P05 under the 4-BR P25 on 4-7 Jan**; SJW 25-28 Jan +3.2 / +7.6 / +8.3 / +2.1; 24 Jan -8.6 (conflict 2) | List +£649: 4-9 Jan £293 x 0.765 x 0.517 + 21-24 Jan £56 x 0.765 x 0.517 + 25 Jan £60 x 0.765 x 0.517 + 26 Jan £62 x 0.900 x 0.517 + 27-28 Jan £116 x 0.900 x 0.407 + 2-3 Feb £62 x 0.900 x 0.407 = **£256** (upper bound) | Corentin | 2026-12-29 |
| 11 | P04 | **a-p04-dec-0912 + a-reyhan-1912 + a-reyhan-2012 (P04): DSO 4-14 Jan and 18 Jan -10% -> 0%** (12 n £1,479 -> **about £1,644**); **19-31 Jan -10% -> 0%** (13 n £1,657 -> **about £1,841**); **1-17 Feb -5% -> -2%** (£2,425 -> about £2,502); **18-20 Feb -5% -> +5%** (£501 -> **about £554**); min 3 kept in January. **1-25 Feb min 4 -> 3: confirm or revert Reyhan's min 4.** +5% on 4-14 / 18 Jan only once an Airbnb listing sells our prices again (row 2). | PriceLabs 3562176 > DSO / min stay | comp-east: **11 of 12 open nights 4-18 Jan and 13 of 13 on 19-31 Jan under market P25; 4-15 and 22-25 Jan at P25-P29 of their comp ranges (room + £142 estimate); `recommend` 30 d raise +10%**; market: **Barking 18-20 Feb 31.2 / 31.2 / 29.9% (+24.4 / +24.0 / +22.4 vs STLY)**, P04 under the 2-BR P50; pricelabs M4: 25 open nights at min 4+ inside two months | (£165 + £184) x 0.333 + (£77 + £53) x 0.167 = **£138 upper bound, Booking.com only** until row 2 | Corentin | 2026-12-29 |
| 12 | P20 | **a-p20-dec-0212 + a-reyhan-1912 (P20) + a-reyhan-2011 (P20 Feb) + a-reyhan-2812 (P20): DSO 3-7 Jan -10% -> 0%** (£1,047 -> **about £1,163**); **16 Jan +50% -> 0%, min 1 kept** (£303 -> **about £202**); **24-27 Jan -8% -> -4%**; **7-17 Feb -2% -> 0%** (+£55); 22-23 Jan hold -8% (withdrawn); 18-21 Feb Reyhan's min 3 / 0% recognised. | PriceLabs 3547481 > DSO / min stay | comp-east: **3-6 Jan card P20 / -22.9% (n 10); 16-17 Jan card £382, band P100 (n 2)**; comp-west: 3-6 Jan P25 / -24.6%, 11.3% under the line; 25-28 Jan P43 / -15.7%; market: **16 Jan £303 is £28 over the CW P75 on a 16.2% night**; CW 3 Jan +7.8 vs STLY (conflict 5) | 3-7 Jan £116 x 0.765 x 0.633 + 24-27 Jan £38 (split 0.765 / 0.900, shares 0.633 / 0.500) + Feb £55 x 0.900 x 0.500 = **£100** (upper bound); 16 Jan is a -£101 list cut to make the night sellable (not quantified) | Corentin | 2026-12-29 |
| 13 | EW13 | **a-reyhan-2812 (EW13 Feb) + a-reyhan-2112 (EW13 Feb): DSO 8-22 Feb -5% -> 0%** (£3,036 -> **about £3,196**); **23-28 Feb hold -5% (recognised).** | PriceLabs 3593000 > DSO 8-28 Feb | comp-central: **8-11 Feb kept P33 / -25%, 12-16 Feb P10 / -27%, 15-18 Feb P43 / -23%; wider P44-P48 (-3% to -6%)**; market: N1 -8 to -18 vs STLY, EW13 over P75 (why not +10%; conflict 7) | £160 x 0.720 x 0.678 = **£78** (loose upper bound: the share is the long stay) | Corentin | 2026-12-29 |
| 14 | P05 | **t-p05-valentine-2211 (stage 1, day 37): DSO 13-16 Feb -1% -> +10%** (£1,636 -> **about £1,818**). Min 3 kept. | PriceLabs 3166592 > DSO 13-16 Feb | comp-central: **kept P0 / -28% to -29% (n 2), wider P17-P33; NL 4 of 4 nights under P50**; market: SJW 13 / 14 Feb +17.2 / +11.8 vs STLY; **P05 14 Feb £3.4 under F** | £182 x 0.900 x 0.407 = **£67** (upper bound) | Corentin | 2026-12-29 |
| 15 | P13 | **a-reyhan-2712 (P13) + a-reyhan-2012 (P13) + a-reyhan-1612 (P13), twins distinct.** **15-24 Jan: 3064856 -8% -> 0%; 3090701 -8% -> -1%.** **3-11 Jan: hold; read `reason` on 3064856 first.** 10-14 and 25-31 Jan hold at -8% (row 16 separates 12-14 and 25-26 Jan). Keep base 270. **Stated override of fix-listing:** conflict 8. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO; `get_listing_prices` reason 3064856 3-11 Jan | comp-west: **15-18 Jan both £175.00 = P0 / -25.7% (twelfth day), 12.6% / 15.6% under the lines; 21-24 Jan P14 / -24.2%, 10.8% / 13.8% under**; 10-13 Jan P22 / P44 (withdrawn); market: 3064856 3-11 Jan under the SB P25 after an unlogged -£112 | (£85.65 + £57.83) x 0.765 x 0.200 = **£22** (upper bound; one flat, sized on 3064856) | Corentin | 2026-12-29 |
| 16 | P13 | **t-p13-parent-2712 (high): give 3090701 its own DSO rows** (remove "copied from parent" for DSOs), then **12-14 Jan and 25-26 Jan: 3064856 -8%, 3090701 -9%**; 15-24 Jan as in row 15. | PriceLabs 3090701 > Date-specific overrides / parent link | pricelabs H3: **16 open nights 12-26 Jan priced identically (12 Jan £157 / £157; 15 Jan £163 / £163); 3090701's rows carry the parent's 26 Dec 19:56:12Z / 19:56:16Z save times**; comp-west agrees; policy `twin_listings` | Not quantified (policy risk: Airbnb may block duplicates) | Corentin / Reyhan | 2026-12-29 |
| 17 | P13 | **t-p13-monthly25-0512 (high, eighth day on 3090701): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25%. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §7: 3-31 Jan **3064856 -£219.70, 3090701 -£232.70 vs 20%**; 4 Jan-1 Feb -£221.40 / -£232.50 | **About -£220 to -£233 per 28-night stay (one flat; none on the books)** | Corentin | 2026-12-28 |
| 18 | P11 | **a-discount-cut (P11) + a-reyhan-2312 (P11): DSO 3-7 Jan -10% -> -5%** (£741 -> about £782); **8-9 Jan -10% -> -5%** (£322 -> about £340); **10-14 Jan -10% -> -5%** (£719 -> about £759). **February 7-16 Feb: hold (the +3% raise is withdrawn).** Gated by row 28. | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: **3-28 Jan `recommend` fix-listing on every stay (next 30 23% vs 34%); NL 12 of 12 nights 3-14 Jan under P25; February now on `recommend`'s boundary (next 60 22% vs 27%)**; market: **Masters snooker 10-17 Jan, 12 Jan £15.1 under F** (conflict 4) | £99 x 0.844 x 0.200 = **£17** (upper bound) | Corentin | 2026-12-29 |
| 19 | P05 P13 | **t-feb-compression-2312 (sixth day): P05 17-18 Feb -1% -> +3%** (£811 -> about £844); **P13 15-16 Feb +5% on both twins** (3064856 179 / 180 -> about 188 / 189; 3090701 173 / 173 -> about 182 / 182); **P13 20 Feb +3% on both** (3064856 188 -> about 194; 3090701 181 -> about 186); 14 Mar +2% optional. P04 18-20 Feb is in row 11. | PriceLabs 3166592 / 3064856 / 3090701 > DSO | market §4: **SJW 17-18 Feb +1.9 / +0.4 vs STLY, P05 £29-£59 under the 4-BR P50; SB 15-16 Feb +6.4 / +2.0; 20 Feb England v Italy, SB +3.1, both twins under F**; comp-west: 3090701 15-18 Feb at +5% P56 / +1.2% | £33 x 0.900 x 0.407 + £47 x 0.900 x 0.100 = **£16** (upper bound) | Corentin | 2026-12-30 |
| 20 | P05 P20 SEG EW13 EW19 P11 P13 P04 P06 | **t-pl-1819dec-0412 (engine layers).** (a) **OBA -> Market Driven (or off) on 3166592 first** (OBA -15% on 4-9 Jan at 57% booked vs 36%), then 3547481 (now +0% after its sales, still "Aggressive"), 3593000 / 3593001, 3064196, 3064856, 3090701, 3562176, 3288517 (P06 part of row 5). **Leave the SEG OBA as is** (it reacts to a real fall). (b) Booking Recency off on SEG (prevention), EW13, EW19, P11, 3064856, 3090701. (c) Orphan factor off on EW. | PriceLabs > each listing > Customizations > Occupancy-based adjustment / Booking recency | pricelabs H3: **P05 and P20 still "Aggressive" (custom 0-15 / 16-30 / 31-60 tables, -30% at 10% occupancy in 0-15 days)**; comp-central 4-9 Jan `reason` OBA -15%; comp-east 23 Jan `reason` OBA +0%; section 5: P13 3-11 Jan -£112 with no save | Not quantified separately (P05 4-9 Jan OBA alone is about £330 of list; overlaps row 10) | Corentin | 2026-12-30 |
| 21 | P20 P11 EW13 P05 | **t-gapfill-2012.** Min stay 1 on the last open night of a run before a check-in (price unchanged): **EW13 28 Dec (tonight; row 3); P20 7 Jan and 30 Jan; P20 20 Feb min 3 -> 2 and 21 Feb min 3 -> 1 (new); P11 30 Jan min 2 / 31 Jan min 1 (row 3); P05 11 Jan, 28 Jan and 5 Feb min 1; P05 27 Jan min 3 -> 2.** P20 16 Jan min 1 is done. Not on P04 (policy min 3; 13-14 Jan), P06 (numbers only; 11-12 and 29-30 Jan), P12 or P14. **P05 24-28 Apr (5-night gap, min 5): do not discount** (SJW +29.3 to +5.1 vs STLY). Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy unsellable-arrival table; pricelabs H2, M4; market §2 (April) | Not quantified (at most the list of each night: P20 20-21 Feb £491; P05 11 / 27-28 Jan / 5 Feb £1,413) | Corentin | 2026-12-29 |
| 22 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan (now in residence); EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; carried) | Corentin | 2026-12-29 |
| 23 | EW13 EW19 | **a-eaglewharf-0212 (day 27), rest of the setup.** Minimum price 150 -> 165 on both; end the 20% offer on short stays (your call); EW19 30 Dec £341 min 1: hold; map 3593000 / 3593001 as P21 / P22. | PriceLabs 3593000 / 3593001 > Min price; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts; `id_map.json` | channel §5: every short EW card 0.720; EW19 30-31 Dec £245.52 on £341; comp-central: EW19 30 Dec wider P75 / +30% (n 4) | Not quantified (setup) | Corentin | 2026-12-29 |
| 24 | P12 | **a-p12-hold (only if row 4 = continuing).** **6-9 Jan -10% -> 0%** (£807 -> about £897); **10-14 Jan -10% -> -5%** (£935 -> about £987); from 15 Jan hold. | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: **6-9 Jan P0 / -19.4% (range +5.5% to +24.1%); 10-13 Jan P33 / -9.6% (inside); `recommend` 30 d raise +5%, 60 d fix-listing** (conflict 9) | Not quantified (conditional; if continuing, (£90 + £52) x 0.765 x 0.300 = £33 upper bound) | Corentin | 2026-12-28 |
| 25 | P20 | **t-p20-guests-1911 (confirm or revert, day 40).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | comp-east / comp-west: Airbnb capacity 6 | Not quantified | Corentin | 2026-12-29 |
| 26 | P11 P20 P13 P04 P12 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec; P20 base 330 vs policy 350; P13 base 250 not in policy; the engine prices the twins apart on 3-11 Jan (3 Jan £138 vs £170). | `policy.json` | pricelabs H4; comp-west | Not quantified (record) | Corentin | 2026-12-29 |
| 27 | SEG | **t-seg-bcom-1112 + t-seg-fee-1312 (day 16).** Read Room 1770470801 rate-plan restrictions (min stay, min stay from arrival, max stay, min advance, CTA / CTD). Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | channel §3, §11: SEG cards fit 0.720 only with £165 | £15 per Airbnb stay (fee); restrictions not quantified | Corentin | 2026-12-29 |
| 28 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 18. | `policy.json` | 1-7 Feb booking; 3-26 Jan 24 open nights | Not quantified (decision) | Corentin | 2026-12-29 |
| 29 | P20 P11 P12 P04 P06 SEG | **a-p11-bcom-stack + t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the **P20 22-28 Feb** (0.754 of Smoobu, about 0.655 of Standard; which plan and promotions stacked), SEG 29 Dec-2 Jan (about 0.620), P06 13-21 Jan and P11 1-7 Feb reservations; the cancelled SEG 3-24 Jan and P12 20-28 Dec records (fee or payout); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans | channel §2, §10: **P20 nets £64.13 per £100 Smoobu, about £165 below the same nights at the Airbnb 0.900 card (estimate)**; SEG £60.63; P06 £52.64; P11 £71.72; WAF 06:59:59Z | Not quantified (size only, policy) | Corentin | 2026-12-29 |
| 30 | SEG P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 3-6 Jan £333 / £329 / £313 / £327**; P06 13-20 Jan (the reservation's per-night Standard). | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §3: **0 of 5 evidenced** (WAF 06:59:59Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-29 |
| 31 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-29 |
| 32 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried | **£260.30 at stake (not verified)** | Corentin | 2026-12-29 |
| 33 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-29 |
| 34 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule (live: 3-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; 1-17 and 22-28 Feb min 4, 18-21 Feb min 3; profile weekday 3 / weekend 4 within 90 days vs policy 2-3; 3-4 at 2-3 months vs policy 5). | `policy.json`; PriceLabs 3547481 | pricelabs M4: P20 11 open nights at min 4+ inside two months; comp-west: half term 15-18 Feb not offered | Not quantified | Corentin | 2026-12-29 |
| 35 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (eighteenth day); 250 not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 15-18 Jan P0 and 21-24 Jan P14 at 270 with DSOs; +26.8% vs P50 £213 | Not quantified | Corentin | 2026-12-29 |
| 36 | P06 P13 P20 | **t-p06-review-2711 / t-p13-review-2311 / a-p20-conversion.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)** and **3090701 4.46 (13)**; read **P20's sixth review (5.0 from 6)**; send review requests after the December stays. | Airbnb > Reviews | comp-central / comp-west / comp-east: comp medians 4.68 / 4.76 / 4.705 | Not quantified | Corentin | 2026-12-29 |
| 37 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); P20 17-22 Jan (0.850) and today's P05 (0.765 = 0.90 x 0.85) show the same 15% layer; Flexible-test comparison overdue. | Airbnb > Reservations | channel §1, §4 | **£318.33** identified (inside row 7) | Corentin | 2026-12-29 |
| 38 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? **P05 18-24 Apr (6 n) paid 0.765 = 0.90 x 0.85, which fits the 5-night 10% stacked with a 15% layer**; 29 Apr-8 May paid 0.7225. If the long stay stays, it stacks with any early bird. | Airbnb P05 > Discounts; Smoobu > Channel Manager > Airbnb > 3166592 | channel §1; comp-central call 6: long-stay-only would have given about £3,363 (+£505, estimate) | inside row 7 | Corentin | 2026-12-29 |
| 39 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 7, confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 22 of 22 cards fit 0.765 / 0.900 + £150; 22-28 Feb card shows the LOS 5+ rule | About £87 per 5-night stay (carried) | Corentin | 2026-12-29 |
| 40 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy); last-minute 15%: keep and record, or 0%. **Today 1657 (where these were seen) is gone; apply the answer to whichever P04 Airbnb listing is live after row 2** (1455's own discounts: NOT CHECKED). | Airbnb > P04 listing > Discounts | channel §6 | **£244.33 realised** (carried) | Corentin | 2026-12-29 |
| 41 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, 307 days): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M5 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-29 |
| 42 | Portfolio | **t-comps.** No replacement today (all stored comp pages HTTP 200). P09 49956451 / 52679401 / 1501211872839579235 and P15 1528442618668335413 unpriced (no inventory, not replaced). Our own P04 1657 is gone (row 2). Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-central; comp-east; comp-west; kpi_pack RGI null | Not quantified | Corentin / comp agents | 2026-12-29 |
| 43 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest (new: P05 18-24 Apr carries a £120 additional-guest fee), t-cleaning-commission (new: P20 22-28 Feb commission = 15% of room + £150 cleaning = 17.1% of room), a-reyhan-1312 (P05 base 580; P04 200 vs 220; P20 330 vs 350), t-p20-delivery, a-p04-monthly, a-amenities, a-tidy (P05 18-24 Apr not yet in PriceLabs; who made the P05 29 Dec and EW13 3 Jan Smoobu blocks; pack timing; SEG / EW not in `id_map`), a-titles, t-p05-0609, t-p13-commission, t-unmapped:** carried questions (see JSON for today's status). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried; occupancy; channel §1, §2; pricelabs H2, H5 | Not quantified | Corentin | 2026-12-29 |
| 44 | P05 | **Closed today (done, moot): a-reyhan-0912.** The P05 29 Dec +300% gap-blocker is now blocked in Smoobu ("Blocked channel", 27 Dec 12:33 Smoobu) and not on sale on Airbnb (0 results for 29-30 Dec), so its "confirm intent" no longer applies; the P20 26 Dec part was already moot. | - | occupancy; channel; pricelabs H5 | - | - | - |

## Top 5 for today
1. **Barking: block 2-4 Jan and 15-18 Jan on the unsynced 1455 now** (day 59; the 2-4 Jan stay arrives in 5 days), and **check Airbnb > Listings for why the synced 1657 is gone (HTTP 410) and that its two stays are intact; relist it if that was a mistake, then unlist 1455 or map it to 3562176.** Until then every open P04 night can double-book.
2. **EW13 tonight: set 28 Dec min 1 at £229 this morning** (one night before a check-in; seventh day asked), and confirm the EW13 3 Jan Smoobu block is intended.
3. **Decide the critical items:** P12 handback (day 25); P06 reopening (day 20; now with -2% cuts and 10 Jan on the £200 floor); read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns, then the Smoobu Airbnb rules (a-airbnb-rules, day 60, £7,786.48 confirmed); set both P13 Monthly discounts to 20%; ask PriceLabs why P14 is stale and four listings skipped the 27 Dec job.
4. **Reyhan's 27 Dec saves (a-reyhan-2812): confirm or revert.** P05 4-9 Jan 0%, 21-24 Jan -8%, 25-28 Jan 0%, 2-3 Feb 0% (+£649 list); SEG back to the pre-save DSOs with the offer kept and nothing added; EW13 8-22 Feb 0%; P20 16 Jan +50% -> 0% with min 1. Recognise P20 18-21 Feb, P05 11-25 Feb -1% and EW13 23-28 Feb.
5. **Undo the PriceLabs discounts the comps reject, and stop the OBA cutting P05:** P04 January 0% and February -2% / +5% (Booking.com only until Airbnb is fixed); P20 3-7 Jan 0%, 24-27 Jan -4%, February 0%; P05 Valentine +10%; P11 3-14 Jan back to -5%; P13 15-24 Jan 0% / -1% with 3090701 given its own DSOs; half term P05 17-18 Feb and P13 15-16 / 20 Feb; OBA Market Driven on P05 and P20.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (channel §4, §8; comp-west 22 of 22 card fits):
    - **0.765** with every night inside 28 days;
    - **0.811-0.857** on stays that cross the 28-day line (P05 24-27 / 24-28 Jan, P20 25-28 Jan, P13 25-28 Jan);
    - **0.900** at lead 29-60;
    - **0.765 paid on P05 18-24 Apr (new, lead 111, 6 n) = 0.90 x 0.85:** the first paid booking to show a 15% layer at full size on a sub-7-night stay far out;
    - **0.850 paid on P20 17-22 Jan** (one 15% layer, no hidden 0.9); **0.7225** on P05 29 Apr-8 May;
    - **0.720** Scott Ellis and both Eagle Wharf flats; **0.680** paid on the EW long stays; **0.750** on P13 28-night stays (Monthly 25%).
  - **Owner net per £100 Smoobu** (channel §10): Airbnb model £84.50; observed £76.05 / £71.83 / **£64.64 (P05 paid 0.765)** / £60.84 at 0.900 / 0.850 / 0.765 / 0.720; EW long stays £57.46; Booking.com model £97.75, **paid on P20 22-28 Feb £64.13**, SEG £60.63, P06 £52.64, P11 £71.72; Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, weekly stays at exactly 0.85 and monthly at 0.80, by 2026-12-31** (rows 7, 17, 22, 37-39).
- **Engine-side and manual discounts (your direction).**
  - Overnight, with no setting change, the engine took **about £440** off sellable open nights (P13 3064856 -£193, EW19 -£93, P04 -£55, P05 -£49, SEG -£33, P11 -£17) and added £277 on P20. Reyhan's 27 Dec saves cut a further **£191 on P05**, **£60 on SEG 2-25 Jan** and **£225 on EW13 8-22 Feb**.
  - **Live PriceLabs cuts:** -15% P05 4-7 and 24-28 Jan; EW13 27-28 Dec; -10% P04 4-31 Jan, P20 3-7 Jan, P12 2-9 / 10-14 Jan, P11 3-14 Jan, P05 8-9 and 12-23 Jan; -8% P13 3-31 Jan (both twins), P20 15 and 17-27 Jan, P05 2-3 Feb; -5% SEG 2-30 Jan, EW13 8-28 Feb, P04 1-23 Feb, P12 15 Jan-28 Feb, P13 1-28 Feb; -2% P06 4-10 / 21-30 Jan, P11 15 Jan-28 Feb, P20 1-17 / 22-28 Feb; -1% P05 11-25 Feb. OBA -15% on P05; "Aggressive" on P05, P20 and P06.
  - **KPI:** open-night price lost with no recorded reason. **Target:** only your recorded overrides, Market Driven bands and recency off, by 2026-12-31 (rows 8-20).
- **Distribution (new today: the biggest risk in the book).**
  - **P04 has no synced Airbnb listing.** In the last 365 days Airbnb carried 84.1% of P04's room revenue (occupancy booking profile). Until 1657 is back or 1455 is mapped, P04's Airbnb demand books on a calendar Smoobu cannot see (rows 1-2).
  - **1455 sells two booked stays (2-3 Jan and 15-17 Jan) and takes 2-night stays.**
  - P12: 52 open nights on Airbnb (11 of 20 stays bookable), still undecided (row 4); P06 19 reopened nights unconfirmed (row 5).
  - **P05 18-24 Apr is not yet in PriceLabs** (row 9); P20's two sales reached PriceLabs only through a manual save.
  - **Unsellable arrivals** (row 21): EW13 28 Dec (tonight), P20 7 / 30 Jan and **20-21 Feb (new)**, P11 30-31 Jan, P05 11 Jan, 27-28 Jan, 5 Feb; policy / numbers only: P04 13-14 Jan, P06 11-12 and 29-30 Jan.
  - **Target: 0 by 2026-12-29.**
- **Mid-term (28+ nights) pipeline.**
  - **Scott Ellis 2-23 Jan (21 n) is still open; its whole Airbnb card is £3,952.80, only £124.12 above the stay that cancelled.** It is the largest single hole in the portfolio today.
  - The same holes exist on **P04 4-14 / 18-31 Jan, P11 3-26 Jan (24 open n), P13 3-26 Jan (24 open n), P05 21-28 Jan**, and **P06 4-12 / 21-30 Jan if confirmed (19 n)**.
  - **Play:** once row 7 stops the inside-28-days and early-bird layers and row 17 sets both P13 Monthly discounts to 20%, keep the policy weekly 15% / monthly 20% visible and add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on P04, P13 or SEG by 2027-01-15.
  - 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.**
  - **New: P20 22-28 Feb at 0.754 of Smoobu (about 0.655 of Standard, estimate), netting £64.13 per £100, about £165 below the Airbnb 0.900 card on the same nights.** Policy keeps the promotions; **the play is the extranet breakdown (row 29)**: which stack takes about 35% off Standard 57 days out.
  - **Cancellations:** 37 / 20 / 17 since 24 Oct (carried; recount NOT CHECKED), plus the unmapped SEG 21-night cancellation. **Target:** cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 27-30).
- **Airbnb monitoring** (made in the last 14 days vs the 14 before; channel §12): **mapped 6 / 34 n / £274.02 per n vs 5 / 36 / £201.06 (+36.3%).** The rise is mix (two April P05 stays). **Excluding P05: £138.89 vs £174.25 per night (-20.3%).** All flats incl. EW: £167.55 vs £181.82 (-7.9%). **No drop of more than half in bookings.** The new P20 stay is Booking.com and not counted; 1455's bookings are not in Smoobu (NOT CHECKED).
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median.
  - **Today:** SEG 2-5 Jan kept P50 / -1%; 3-24 Jan wider P0 / -33%; late January / February kept P0 (-21% to -45%); EW13 February kept P10-P43, wider P44-P48; EW19 30 Dec wider P75 / +30%; EW monthly sold at 0.68.
  - **Target:** -10% or better by 2026-12-31 (rows 6, 13, 23). Then 3 reviews each by 2027-01-31: **the SEG New Year stay (checks out 2 Jan) and the EW long stays are the first review chances.**
- **Review score** (Airbnb, ours vs comp median; no rating of ours changed today):

  | Ref | Ours (reviews) | Comp median |
  |---|---|---|
  | P12 | 4.27 (15) | 4.80 (25) |
  | P13 3090701 / 3064856 | 4.46 (13) / 4.21 (14) | 4.76 (17) |
  | P06 | 4.36 (14) | 4.68 (36.5) |
  | P04 unsynced 1455 (synced 1657 gone; was 4.33 (12)) | 4.69 (26) | 4.83 (30) |
  | **P05** | **4.74 (43)** | 4.50 (17) |
  | **P20** | **5.0 (6)** | 4.705 (20) |
  | Scott Ellis | 0 reviews | 4.84 (36) |
  | Eagle Wharf 13 / 19 | 0 / 0 | 4.81 (35.5) |

  - Booking.com (policy): P11 8.0, P12 9.1, P13 8.4.
  - **The -0.15 quality cap binds** on P12 and 3064856; 3090701 -0.12; P06 -0.128; P04 is priced at -0.15 (1657's rating; 1455 alone would give -0.056). **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its January reverts stop at 0%. **P13, P11 and SEG read fix-listing on every January stay: the rating gap and conversion, not price, is what the tool says to fix.**
  - **Fixes:** read and answer the recent reviews (row 36); if 1657 cannot come back, map 1455 to keep its 26 reviews at 4.69 (rows 1-2); send review requests after the December stays (P13, P04, EW13, P06, P05, P11, P20, SEG New Year from 2 Jan, EW19 from 31 Dec).
  - **Target:** P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - SEG January / February, P11 January, P13 every stay and EW13 tonight are fix-listing in `recommend`; for SEG comp-central's read is visibility (0 reviews, ranking), not price. Re-read SEG 3-9 Jan on 30 Dec.
  - P13: twins identical on 12-26 Jan (row 16) and £31-£32 apart on 3-11 Jan from the engine (row 26). No lift / view amenity is listed (a-amenities).
  - P20: capacity 6 vs policy 4 (row 25); P20 / P04 February weekends not offered at min 4 (rows 11, 34).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60** (P20 16 Jan is min 1 now).
  - **Min 4+ on open nights inside 2 months** (pricelabs M4): **P04 25 (1-25 Feb; row 11)**, P14 24 (special setup), P20 11, SEG 10, P13 9 each; P05 and P06 now 0. On 26 Feb (60 days out) min is 3-5 on every open listing against the policy's 5.
  - **P05's April lesson (market):** at min 5 a 6-night stay absorbed the 23 Apr spike (£949) at a blended £476.47. With row 7's early-bird layer removed, the same stay would have paid about £3,363-£3,737.
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). **Target:** 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £64.13 on today's P20 Booking.com stay and £64.64 on today's P05 Airbnb stay.
- **Event compression** (market §3-§4).
  - **Missed compression** (verified event + compressed night + our price at or below its fortnight): **£66.1 over 15 unit-nights** (27 Dec £61.9 / 15); market-backed about £47 over 11 excluding nights below STLY, and **about £33 over 10 without the P04 26 Feb price-field artefact** (`price` 148 vs Your Price 174). Largest: **P11 12 Jan Masters snooker £15.1 (row 18 restores -5%)**, P04 26 Feb £14.6 (artefact likely), P20 6 Mar £6.4 (UNVERIFIED, below STLY: no raise), EW13 14 Feb £5.9 (N1 -13.0: no raise), P11 3 Jan £4.7 (below STLY), P13 14 Mar £4.1 / £4.1 (optional, row 19), **P05 14 Feb £3.4 (row 14)**, P04 13 Jan £2.0 (below STLY), 3090701 20 Feb £1.8 (row 19), P04 10 Mar / 8-10 Feb £0-£1.6 (row 11).
  - **Half term (same test): £96.4 over 14 unit-nights** (27 Dec £88.2 / 15); largest P05 15 / 16 Feb £9.8 / £6.8, P13 15 / 16 Feb £7.2 / £6.2, 3090701 £6.9 / £6.9 (rows 14, 19).
  - **Higher-than-default list (market): about £1,228** (P05 Jan £402 + SEG £327 + P13 Jan £113 + P11 £64 + P04 £53 + P05 Feb £213 + P13 Feb / Mar £56), before occupancy and channel factors; **not an expected-revenue figure.** The rows above take more on P05 January (2-3 Feb and 5 Jan, £649) and less on SEG (pre-save revert, about £79), P13 3-11 Jan (hold) and P11 10-13 Jan (-5%, not 0%), for the reasons in conflicts 2-4 and 8.
  - **New: TCS London Marathon Double 23-25 Apr** (verified; "100,000 People"): SJW 4-BR 22-24 Apr +22.4 / +34.1 / +29.3 vs STLY. P05 sold 18-23 Apr into it at 0.765; **24-28 Apr must not be discounted** (row 21).
  - **Next (verified 28 Dec):** darts R4 29-30 Dec and Disney On Ice (O2, to 3 Jan); NYE fireworks 31 Dec (all tested units booked); darts QF / SF 1-2 Jan and Arsenal v Ipswich 2 Jan; **darts final 3 Jan (CW +7.8 vs STLY)**; Arsenal v Brentford 5 Jan (time conflicts); **Masters snooker 10-17 Jan**; EAG360 ExCeL 12-14 Jan; Anirudh / aespa O2 15-16 Jan; MegaCon and Arsenal v Newcastle 23 Jan; Festival of Genomics 27-28 Jan (no compression); Cisco Live 8-12 Feb; England v France 14 Feb; **half term 15-19 Feb**; Charli XCX O2 19-20 Feb; England v Italy 20 Feb; ExCeL motoring shows 26-28 Feb and 100% Optical; Event Production Show 3-4 Mar; Tech Show 10-11 Mar; **C2C O2 12-14 Mar and England v Scotland 13 Mar**; London Book Fair 16-18 Mar; MOVE IT 19-21 Mar; Carabao Cup final 21 Mar; Easter holidays 26 Mar-9 Apr.
  - **UNVERIFIED today (dropped):** BLOK3 / Jack Whitehall, Sarkodie, N-Dubz, ENHYPEN, RUSH, UFC Fight Night, the 25-27 Mar O2 acts, St Patrick's Festival (verified 27 Dec, not re-checked), Arsenal v Liverpool (6 vs 7 Feb), Lunar New Year, UCL knockouts, Five Finger Death Punch, Two Door Cinema Club.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (28 Nov-27 Dec, 14 units) | **33.6%** (141 n; 27 Dec 33.8%, 142 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£232.80** (27 Dec £230.21) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£78.15** (27 Dec £77.83) | £129 | 2026-12-31 |
| Revenue, last 30 | **£32,824.90** (141 n; window roll: 27 Nov out 7 n / £1,698.20, 27 Dec in 6 n / £1,832.64) | - | - |
| Last 365 | **2,326 n / £441,002.22** / 49.0%, ADR £189.60, RevPAR £92.94 (27 Dec 2,324 / £440,060.80 / 49.0% / £189.35 / £92.74) | - | - |
| Booked next 30 (Smoobu, occupancy) | **34.0%** (71/209, £16,589.55) handback-aware (27 Dec 36.7%); continuing **33.5% (80/239, £18,442.62)** | each unit at least market + 10 pts | 2026-12-31 |
| Booked next 60 (Smoobu) | **24.7%** (97/393, £21,905.03; 27 Dec 25.1%); continuing **23.4% (106/453, £23,758.10)** | at least market + 10 pts | 2026-12-31 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£233.66 / £79.38**; next 60 £225.83 / £55.74 | RevPAR up with occupancy held | 2026-12-31 |
| Pickup | **Mapped +2 bookings / +12 n / +£3,905.99 room since 27 Dec** (P20 Booking.com +6 / +£1,047.20; P05 Airbnb +6 / +£2,858.79); no cancellation; 7-day mapped **6 bookings / 37 n / £9,911.56** | at least 10 bookings a week, net positive | 2026-12-30 |
| P04 forward | **33.3% (10/30), Soft** vs market 18%; no synced Airbnb listing | 60%+ | 2026-12-31 |
| P05 forward | **51.7% (15/29), Soft** vs 36% | 65%+ | 2026-12-31 |
| P11 forward | **20.0% (6/30), Soft** vs 34%; pace 30 **-54.4%** (STLY incomplete) | at least market + 10 pts | 2026-12-31 |
| P13 forward | **20.0% (6/30), Soft** vs 30%; 15-18 Jan P0 (twelfth day); pace -19.3% | 3-26 Jan at least market + 10 pts | 2026-12-31 |
| P20 forward | **63.3% (19/30)** vs 27%; next 60 50.0% | 60%+ at ADR not below P25 (occupancy met; the 22-28 Feb stay sold £7.4 / n under P25) | 2026-12-31 |
| P06 (reopened) | **15/30 = 50.0%** vs 37%; 19 open nights £4,392, 1 at £200; unconfirmed | decision recorded | 2026-12-28 |
| Scott Ellis forward (unmapped) | **16.7% (5/30, £1,999.34)** vs NW8 32%; no sale into 2-26 Jan | 3-9 Jan sold without a further cut; fee / payout read | 2026-12-30 |
| Eagle Wharf forward (unmapped) | **EW13 96.6% (28/29); EW19 96.7% (29/30)** (both on long stays at 0.68) | EW13 28 Dec sold or closed | 2026-12-28 |
| Lapsed unsold | 27 Dec: mapped P14 £536; continuing P12 £334; unmapped EW13 £180. Tonight open: EW13 £229 (min 2, unsellable), P14 £536 | 0 avoidable | 2026-12-28 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -34.5% (30 d)** | decision recorded | 2026-12-28 |
| 18 Oct raised flats, net since rise | **+111 n / +£28,335.24 continuing; +101 / +£26,293.14 handback-aware** (+6 / +£2,858.79, P05); like-for-like +59 / +£17,306.59 and +69 / +£19,348.69; P04 +63 / +£7,725.28; P13 +31 / +£4,992.51; **unraised +81 / +£14,615.47** (+6 / +£1,047.20, P20) | positive without P05 and reopened P06 | 2026-12-31 |
| Booking.com since 24 Oct | **37 / 20 / 17** (carried; recount NOT CHECKED) | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com paid vs Smoobu | **P20 22-28 Feb 0.754 (about 0.655 of Standard, £64.13 net per £100)**; SEG 29 Dec-2 Jan 0.713 (£60.63); P06 13-21 Jan 0.642 (£52.64); P11 1-7 Feb 0.844 (£71.72) | size recorded per promotion | 2026-12-29 |
| Booking.com markup applied | **NOT CHECKED (WAF 06:59:59Z); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-29 |
| Airbnb hidden layers | **£7,786.48 confirmed / £10,385.34 incl. estimates, day 60** (+£878.21, P05 18-24 Apr at 0.765); 15 of 16 post-21 Oct bookings below policy | 1.00x before visible discounts; weekly 0.85; monthly 0.80 | 2026-12-31 |
| P13 Monthly discount | **25% on both listings** (eighth day on 3090701) | 20% (policy) | 2026-12-28 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-29 |
| Engine cuts with no setting change (overnight) | **about £440** on sellable open nights (P13 -£193, EW19 -£93, P04 -£55, P05 -£49, SEG -£33, P11 -£17); P20 +£277 | £0 where the flat is ahead of its market (Market Driven, recency off) | 2026-12-31 |
| Manual cuts saved 27 Dec (a-reyhan-2812) | **12 entries**: P05 -£191 (+£26 on 11-25 Feb), SEG -£60, EW13 -£225 (8-22 Feb) and -£41 (tonight), P06 -£36; P20 16 Jan +£90 | each confirmed or reverted | 2026-12-28 |
| PriceLabs refresh | **t-pl-push-1811 day 41: P14 stale 24h06m; interval 13/19; P20 / EW13 / P05 / P06 skipped the 27 Dec job; P05 April sale not registered** | rule decided; trigger explained; 3 clean mornings | 2026-12-29 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights over £2**; 3090701 / SEG / EW unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 16 nights 12-26 Jan (copied-from-parent DSO); £31-£32 apart on 3-11 Jan (engine)** | always different (policy) | 2026-12-29 |
| Unsellable nights (next 60) | **0 orphans; 11 unsellable arrivals outside policy / numbers-only nights** (EW13 28 Dec; P20 7 / 30 Jan, 20-21 Feb; P05 11 / 27 / 28 Jan, 5 Feb; P11 30-31 Jan) (+ P04 13-14 Jan policy; P06 11-12 and 29-30 Jan numbers only) | 0 outside policy | 2026-12-29 |
| Barking listing risk | **Synced 1657 gone (HTTP 410); unsynced 1455 the only live P04 Airbnb listing and still sells booked 2-3 Jan and 15-17 Jan (day 59)** | one synced P04 Airbnb listing; 0 booked nights on sale | 2026-12-28 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-31 |
| Eagle Wharf / SEG card vs like-for-like | **SEG 2-5 Jan kept P50 / -1%; 3-24 Jan wider P0 / -33%; February kept P0; EW13 February kept P10-P43, wider P44-P48; EW monthly 0.68** | -10% or better; no card under the floor | 2026-12-31 |
| Missed compression | **£66.1 / 15 unit-nights** (about £33 / 10 without the P04 26 Feb artefact); half term £96.4 / 14 | under 5 nights and under £30 | 2026-12-31 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-31; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.83; P20 5.0 (6); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **P04 Airbnb:** why 1657859794156786222 returns HTTP 410 (unlisted, snoozed, suspended or removed, and by whom), and whether the 27 Dec-4 Jan and 15-18 Jan reservations are intact on Airbnb: NOT CHECKED. 1455's checkout step was not run, so its bookability is NOT VERIFIED; its fees, discounts and own bookings (not in Smoobu): NOT CHECKED. Source: Airbnb hosting dashboard > Listings and Reservations; 1455 calendar (rows 1-2).
2. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 06:59:59Z; not retried, not bypassed). Unverified: Standard vs Smoobu (+15%), plan minimums and rate-plan restrictions (Room 1770470801), the stacks behind the P20 22-28 Feb, SEG, P06 and P11 stays, the SEG cancellation fee or payout, whether the Visibility Booster is on for P06 in January. Source: Booking.com extranet (rows 5, 6, 27-30).
3. **Airbnb breakdowns:** which layers make P05 18-24 Apr exactly 0.765 and P20 17-22 Jan exactly 0.850: NOT CHECKED; the content of the 28 Dec 01:49:14 touch on P20 17-22 Jan: NOT CHECKED. Source: Airbnb > Reservations > price details (row 7).
4. **PriceLabs registration and schedule:** P05 18-24 Apr not yet in PriceLabs (refresh 27 Dec 20:00:09Z); P20 17 Jan check-in row has no `booked_price`; P14 not pushed since 27 Dec 06:52:31Z, and its 27-28 Dec state in PriceLabs is NOT CHECKED; why four listings skipped the 27 Dec job: UNKNOWN. `last_date_pushed` keeps only the latest push, so every interval is an upper bound. Source: PriceLabs support; PriceLabs > Sync status (row 9).
5. **`price` vs Your Price:** they differ on 120 open nights (market). Which is on the channels is NOT CHECKED by a direct read; the Smoobu match and the P20 16 Jan card point to `price` (inference). Source: `get_listing_prices` with both fields next to a Smoobu GET on the same nights.
6. **Engine causes:** no `reason` pull on P13 3064856 3-11 Jan (-£112), P20's +£277 (one 23 Jan read: OBA +0%), P05 11 Jan (-£59) or EW13 3 Jan (£200 -> £267). Customizations read only on P20, P05 and 3064856. Source: `get_listing_prices` with `reason`; Customizations (rows 15, 20).
7. **SEG DSO history:** only the -4% on 12 Jan is confirmed before Reyhan's -5%; the +£79 revert value is an estimate. Source: PriceLabs 3588993 > Date-specific overrides (row 6).
8. **Smoobu blocks:** who made the P05 29 Dec and EW13 3 Jan "Blocked channel" records (27 Dec 12:33 / 10:15 Smoobu) and why: NOT CHECKED (no PriceLabs log entry). Source: Smoobu > Calendar > record history; you (rows 3, 43).
9. **Other authors not in the data:** who changed 3090701 Monthly 20% -> 25%; whether anyone besides Reyhan uses the PriceLabs login (25 Dec: two different IP addresses on one login; 26-27 Dec: one IP address on one login). Source: Airbnb host activity; PriceLabs account users / you (rows 8, 17).
10. **EW long stays and the Airbnb layer:** EW19's -£1,183.20 is an estimate; the 0.765 / 0.811-0.857 / 0.900 / 0.7225 tiers are inferred from exact fits, not read as settings. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb > Default pricing rules (row 7).
11. **P12:** owner agreement on the handback date; Booking.com and Vrbo status. NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (row 4).
12. **Vrbo** (proxy refused, 403), **Agoda** (not live) and **Direct** (no URL): NOT CHECKED. The Vrbo +8% and Direct -10% figures are unconfirmed defaults; same-date "direct is cheapest" cannot be tested.
13. **Comps:** thin samples: EW13 tonight kept n 1, wider n 5; EW19 30 Dec wider n 4; SEG kept n 1 on 3-10 and 3-24 Jan; P05 Valentine kept n 2; P20 16 Jan band n 2 / wider sample mostly unrated; P04 16-20 Feb comp n 2 (band used); P05 April kept n 1, wider n 3. P04 is now positioned on a room + £142 estimate (1.00x), an upper bound, not like-for-like with 27 Dec's card percentiles. P09 / P15 comps unpriced.
14. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace is usable only for P11, P12 (continuing) and P13, where STLY is incomplete; no STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.
15. **Events:** search-result summaries from official domains; no full page reads; attendance used only where the organiser states it (London Marathon). UNVERIFIED list in Growth plays. Conflicting or unset: Arsenal v Brentford time, Carabao Cup finalists and kick-off, Charli XCX O2 pages. London half-term dates verified on four borough pages; other boroughs NOT CHECKED.
16. **Window coverage:** `prices.csv` starts 29 Dec (tonight comes from Smoobu and one live read); the 180-night floor / ceiling share is NOT CHECKED (60-night files); after 26 Feb own prices exist only for P20, both P13 twins, P04 and EW13 (market ^ pulls), and for P05 11 Apr-1 May.
17. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped).
18. **Process note:** every PriceLabs call went one per message today (all seven specialists); no write, sync or refresh was made. The occupancy analyst used the read-only `get_pms_reservations` only to confirm the two new bookings (status and dates; no guest data copied).
19. **Data hygiene:** kpi_pack `missing` lists market / comps / channel_checks as "empty" (built before those files were written); `direct_share`, `channel_mix` and `pickup_7d` are null in the pack; `booked_price` moves daily, so the paid-vs-price and `rate_leak_next_30` lines drift without a booking (P04's -14.1% -> -9.5% is not a gain); Smoobu pagination fault day 32; the Smoobu UTC+1 offset rests on two records; the Booking.com 37 / 20 / 17 count is carried, not recounted (a-tidy).

```json
{
 "scoreboard": {
  "note": "28 Dec 2026. Last 30 nights = 28 Nov-27 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 142 - 7 + 6 = 141; £32,690.45 - £1,698.20 + £1,832.64 = £32,824.89, pack £32,824.90). Last 365 from kpi_pack portfolio_last365 (2,324 - 3 + 5 = 2,326; £440,060.80 - £756.64 + £1,698.05 = £441,002.21, pack £441,002.22). Forward figures from Smoobu 28 Dec, handback-aware unless stated; total_gbp is room only; SEG / EW unmapped and not in the portfolio totals. Proposals only: nothing was changed in PriceLabs, Smoobu or any OTA.",
  "items": [
   {
    "label": "Occupancy, last 30 (28 Nov-27 Dec, 14 units)",
    "value": "33.6% (141 n; 27 Dec 33.8%, 142 n)"
   },
   {
    "label": "ADR, last 30",
    "value": "£232.80 (27 Dec £230.21)"
   },
   {
    "label": "RevPAR, last 30",
    "value": "£78.15 (27 Dec £77.83)"
   },
   {
    "label": "Revenue, last 30",
    "value": "£32,824.90"
   },
   {
    "label": "Last 365",
    "value": "2,326 n / £441,002.22 / 49.0% / ADR £189.60 / RevPAR £92.94"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "34.0% (71/209, £16,589.55); continuing 33.5% (80/239, £18,442.62)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "24.7% (97/393, £21,905.03); continuing 23.4% (106/453, £23,758.10)"
   },
   {
    "label": "Forward ADR / RevPAR next 30",
    "value": "£233.66 / £79.38; next 60 £225.83 / £55.74"
   },
   {
    "label": "Pickup since 27 Dec",
    "value": "mapped +2 bookings / +12 n / +£3,905.99 room (P20 Booking.com 22-28 Feb; P05 Airbnb 18-24 Apr); no cancellation"
   },
   {
    "label": "Pickup 7 days (mapped)",
    "value": "6 bookings / 37 n / £9,911.56"
   },
   {
    "label": "Scott Ellis next 30",
    "value": "16.7% (5/30) vs NW8 32%"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16"
   },
   {
    "label": "Engine cuts overnight",
    "value": "about £440 (P20 +£277)"
   },
   {
    "label": "PriceLabs refresh interval",
    "value": "13/19; P14 stale 24h06m"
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
   "title": "Unchanged 28 Dec (row 43): before Agoda goes live, size its commission against the Booking.com net (today's P20 Booking.com stay netted £64.13 per £100 Smoobu)",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 60 (row 7): P05 18-24 Apr paid £2,858.79 = exactly 0.765 (0.90 x 0.85) of £3,737 (-£878.21), 6 n, lead 111, no policy discount; ledger £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy. Read the P05 18-24 Apr and P20 17-22 Jan breakdowns first, then the Smoobu Default pricing rules; change nothing until read",
   "gbp": 7786.48
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 43): free Airbnb fixes (lift P13 / P04 / P12; view / balcony)",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Updated 28 Dec (row 29): Booking.com 37 / 20 / 17 since 24 Oct carried (recount NOT CHECKED); SEG 3-24 Jan cancellation fee or payout still NOT CHECKED; no new cancellation",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 43): deadline passed (20 Nov); no decision recorded",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 28 Dec (row 18): no cut removed and 9 new or deeper DSO rows on 27 Dec; P11 3-14 Jan -10% -> -5% (£741 -> £782, £322 -> £340, £719 -> £759; +£99 list); February +3% withdrawn (hold); EV £17",
   "gbp": 17.0
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 27 (rows 3, 13, 23): EW13 28 Dec (tonight) min 2 -> 1 at £229; 3 Jan now blocked in Smoobu (confirm; +26% ask withdrawn); 8-22 Feb -5% -> 0% (+£160); 23-28 Feb -5% recognised; floor 150 -> 165; offer and mapping your call; EW19 30 Dec £341 hold",
   "gbp": 78.0
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Updated 28 Dec (row 43): new: P05 18-24 Apr carries a £120 additional-guest fee; confirm or record",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 28 Dec (row 11): 4-14 + 18 Jan -10% -> 0% (£1,479 -> about £1,644); 19-31 Jan -10% -> 0% (£1,657 -> about £1,841); 1-17 Feb -5% -> -2%; 18-20 Feb -5% -> +5%; +5% on January only once an Airbnb listing sells our prices; reaches Booking.com only while 1657 is gone; EV £138 upper bound",
   "gbp": 138.0
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 43): Booking.com Monthly-plan 28-night minimum not evidenced as enforced (WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Updated 28 Dec (row 38): visible 12% early booking not in policy: yours, or 0%; P05 18-24 Apr paid 0.765 = 0.90 x 0.85 at lead 111 (layers NOT CHECKED)",
   "gbp": null
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 20 (row 5): Reyhan saved -2% on 4-10 and 21-30 Jan (27 Dec); 19 open nights £4,465 -> £4,392, 10 Jan on the £200 floor; confirm (with a guest-paid floor and the Visibility Booster answer) or revert",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Updated 28 Dec (row 29): no Booking.com discount change proposed (policy); open the P20 22-28 Feb (0.754 of Smoobu, about 0.655 of Standard), SEG 29 Dec-2 Jan, P06 13-21 Jan and P11 1-7 Feb reservations to see which plans stacked",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 25, decide today (row 4): 27 Dec +15% min 1 lapsed unsold at £334; no PriceLabs action since 26 Dec; Airbnb bookable on 11 of 20 stays; 52 open nights £10,577; handed back or continuing",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (row 24): 6-9 Jan -10% -> 0% (£807 -> about £897, +£90); 10-14 Jan -10% -> -5% (£935 -> about £987, +£52); hold from 15 Jan; conditional EV £33",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Eighteenth day (row 35): keep base 270 on both twins and record it; 250 not supported (+26.8% vs P50 £213; 15-18 Jan P0 at today's base)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Updated 28 Dec (row 26): record darts_override_24oct scope; P20 base 330 vs policy 350; P13 base; the engine prices the twins apart on 3-11 Jan (3 Jan £138 vs £170)",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 36): 5.0 (6) vs comp median 4.705 (20); read and answer the sixth review",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Re-sized 28 Dec (row 12): 3-7 Jan -10% -> 0% (£1,047 -> about £1,163); 16 Jan +50% -> 0% (about £202) with min 1 kept; 22-23 Jan hold -8% (withdrawn); 24-27 Jan -8% -> -4% (+£38); EV £100 with row 12's February part",
   "gbp": 100.0
  },
  {
   "id": "a-reyhan-0912",
   "status": "done",
   "prop": "P04 P12 EW19 EW13 SEG P11 P05 P06",
   "priority": "high",
   "title": "DONE 28 Dec (moot): the P05 29 Dec +300% min-1 gap-blocker is now blocked in Smoobu ('Blocked channel', 27 Dec 12:33 Smoobu) and not on sale on Airbnb (0 results for 29-30 Dec), so 'confirm intent' no longer applies; the P20 26 Dec part was already moot. The block itself is a calendar fact under a-tidy",
   "gbp": null
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Unchanged 28 Dec (row 43 / Base review): P05 base 580 record it; P04 base 200 vs your 220; P20 330 vs your 350",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 28 Dec (row 15): P13 15-18 Jan both £175.00 = P0 / -25.7% for a twelfth day; recommended 15-24 Jan 0% on 3064856 / -1% on 3090701 (twins distinct)",
   "gbp": null
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Updated 28 Dec (rows 11, 12): P04 4-31 Jan -10% still live (row 11); P20 3-7 Jan -10% / 15-27 Jan -8% still live (row 12)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Updated 28 Dec (row 12): P20 7-17 Feb -2% -> 0% (+£55; comp-east: the -2% stays unsupported); P05 February -2% superseded by Reyhan's 27 Dec -1% on 11-25 Feb (recognised); SEG part withdrawn (27 Dec)",
   "gbp": 25.0
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Eighth day, not reverted and deepened again on 27 Dec (rows 10, 11, 15): P05 January now -15% on 4-7 and 24-28 Jan (row 10), P04 January (row 11), P13 January (row 15)",
   "gbp": 256.0
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Seventh day, not applied (rows 3, 13): EW13 28 Dec min 1 (tonight); 3 Jan part moot (blocked in Smoobu); February now -5% (8-22 Feb back to 0%); P11 30 Jan min 2 / 31 Jan min 1",
   "gbp": null
  },
  {
   "id": "a-reyhan-2312",
   "status": "open",
   "prop": "P12 SEG EW13 P20 P06 P11",
   "priority": "high",
   "title": "Updated 28 Dec (row 8): 25 Dec saves still open: P11 3-14 Jan -10% (row 18); P14 minimum 565 -> 536 (Smoobu £536 on 60 of 60 open nights; confirm or revert); login question open (25 Dec: two different IP addresses on one login)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2712",
   "status": "open",
   "prop": "P05 P13 P12 P06",
   "priority": "high",
   "title": "Updated 28 Dec (rows 8, 10, 15, 16): P05 4-7 and 24-28 Jan superseded by the 27 Dec -15% (a-reyhan-2812); P13 8-9 and 15-31 Jan -8% copied to the twin still live (recommend comp-west's distinct set); P12 27 Dec +15% lapsed (moot); P06 26 Dec moot",
   "gbp": 22.0
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 28 Dec (row 43): P20 17-21 Jan now in PriceLabs (fixed); new: P05 18-24 Apr not yet in PriceLabs; who made the P05 29 Dec and EW13 3 Jan Smoobu blocks (NOT CHECKED); SEG / EW not in id_map; Smoobu pagination fault day 32; pack built before market / comps / channel_checks",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 43): titles for Barking and Camden; P05 Airbnb title",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Updated 28 Dec (row 37): extra 15% £318.33 on P20 27 Dec-3 Jan; P20 17-22 Jan (0.850) and P05 18-24 Apr (0.765 = 0.90 x 0.85) show the same 15% layer; Flexible-test comparison overdue",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Updated 28 Dec (row 29): open the P20 22-28 Feb breakdown (0.754 of Smoobu; stack NOT CHECKED) and the SEG 29 Dec-2 Jan breakdown (0.713)",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com WAF 06:59:59Z) (row 30): screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 3-6 Jan £333 / £329 / £313 / £327; P06 13-20 Jan",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 28 Dec (row 29): not verified (WAF 06:59:59Z); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Updated 28 Dec (row 43): new: P20 22-28 Feb commission £179.58 = 15.0% of room + £150 cleaning = 17.1% of room (no Visibility Booster question); P06 13-21 Jan 18.0% of room + cleaning carried",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 28 Dec (row 42): no replacement (all stored comp pages HTTP 200); P09 three and P15 one comp unpriced; our own P04 1657 is gone (row 2); enable PriceLabs Competitor Listings for RGI",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Unchanged 28 Dec (row 7): EW13 4 Jan-8 Feb 0.6800 of £6,252 (-£750.24 exact, arrives in 7 days); EW19 31 Dec-21 Feb -£1,183.20 estimate (arrives in 3 days); stop last-minute rules on 28+ night stays",
   "gbp": 750.24
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "Sixth day, not applied (row 19): P05 17-18 Feb -1% -> +3% (£811 -> about £844); P13 15-16 Feb +5% and 20 Feb +3% on both twins (+£36 / +£11); 14 Mar +2% optional; EV £16",
   "gbp": 16.0
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Updated 28 Dec (row 21): P20 16 Jan min 1 done (by Reyhan's save); new P20 20 Feb min 2 / 21 Feb min 1; EW13 28 Dec tonight (row 3); P11 30-31 Jan; P05 11 / 27-28 Jan / 5 Feb; P05 24-28 Apr 5-night gap: do not discount; record the rule",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 41): Notting Hill Vrbo copy push on, last push 24 Feb 2026 (307 days): keep or remove",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 59, not fixed (row 1): unsynced 1455 on sale over booked 2-3 Jan and 15-17 Jan at identical totals (channel 2-5 Jan £599.41; comp-east £600); now the only live P04 Airbnb listing; the 2-4 Jan stay starts in 5 days; block today, then unlist or map",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Updated 28 Dec (row 40): Barking Weekly 18% -> 15% (policy); last-minute 15% keep or 0%; 1657 (where seen) is gone, so apply to whichever P04 listing is live after row 2",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 43): St John's Wood 6-9 Nov paid 0.639x PriceLabs: send the price breakdown",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 28 Dec (row 22): check only: Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb, 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Updated 28 Dec (row 38): long stay 10% from 5 nights live; P05 18-24 Apr (6 n) paid 0.765 = 0.90 x 0.85, which fits it stacked with a 15% layer; keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 37, stage 1 (row 14): DSO 13-16 Feb -1% -> +10% (£1,636 -> about £1,818, +£182); comp-central kept P0 / -28% to -29% (n 2), NL 4 of 4 under P50; SJW 13 / 14 Feb +17.2 / +11.8 vs STLY; EV £67",
   "gbp": 67.0
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 36): P06 4.36 (14) vs comp median 4.68 (36.5)",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 28 Dec (row 28): confirm Camden is not handed back and record it; gates row 18",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 28 Dec (row 33): payout on the cancelled 9-14 Dec stay and Standard terms NOT CHECKED; stricter terms inside 14 days your call",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 28 Dec (row 31): Booking.com 9-14 Dec stay, £502.80 for 5 n: open the reservation (about £345-£521 at stake, estimate)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 28 Dec (row 32): Airbnb 28 Nov-1 Dec reduced after check-out; check Earnings > Transaction history (£260.30 not verified)",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 43): Shepherd's Bush 12-16 Oct commission 26.3%: re-test",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 39): long stay 10% on 5+ nights on both twins: keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 28 Dec (eighth day on 3090701) (row 17): Airbnb Monthly 25% on both P13 listings -> 20% (policy); 3-31 Jan -£219.70 / -£232.70 vs 20%",
   "gbp": null
  },
  {
   "id": "t-p13-parent-2712",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Not done 28 Dec (row 16): 3090701's DSO rows still carry the parent's 26 Dec 19:56:12Z / 19:56:16Z save times; 16 open nights 12-26 Jan priced identically (12 Jan £157 / £157); give 3090701 its own rows, then 12-14 and 25-26 Jan -9%",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 36): 3090701 4.46 (13), 3064856 4.21 (14) vs comp median 4.76 (17)",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 28 Dec (row 43): delivery date (or cancelled) not given; update policy",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 40 (row 25): Airbnb capacity 6 vs policy max 4 guests: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Updated 28 Dec (row 34): live 3-7 Jan min 2, 15-27 Jan min 3, 28-30 Jan min 2, 1-17 and 22-28 Feb min 4, 18-21 Feb min 3 (11 open nights at min 4+ inside two months); state the rule",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 28 Dec (row 20): OBA still 'Aggressive' on P05 and P20; OBA Market Driven on P05 first (OBA -15% on 4-9 Jan at 57% vs 36%), then P20; leave SEG OBA; recency off; about £440 unlogged engine cuts overnight (P13 3064856 3-11 Jan -£112 with no save)",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 41 (row 9): P14 last push 27 Dec 06:52:31Z, stale 24h06m at 06:58:55Z; interval 13/19; P20, EW13, P05 and P06 skipped the 27 Dec job; P20's two bookings registered only via the 20:01Z save; P05 18-24 Apr not yet in PriceLabs; ask support",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 28 Dec (row 27): read Room 1770470801 rate-plan restrictions (min stay, min stay from arrival, max stay, min advance, CTA / CTD)",
   "gbp": null
  },
  {
   "id": "t-seg-cancel-2712",
   "status": "open",
   "prop": "SEG",
   "priority": "critical",
   "title": "Day 2 (row 6): no sale into 2-26 Jan; next 30 5/30 = 16.7% vs NW8 32%; Reyhan saved 2-30 Jan -5% (27 Dec 20:02:19Z): revert to the pre-save DSOs (+£79 est.); keep the 20% offer, add nothing; 2 Jan keep min 3 (min-1 ask withdrawn); fee / payout NOT CHECKED; re-read 30 Dec; EV £9",
   "gbp": 9.0
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 16 (row 27): every Scott Ellis Airbnb card = 0.720 x Smoobu + £165 per stay vs £150 cleaning; find the £15",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Unchanged 28 Dec (row 43): connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  },
  {
   "id": "t-p04-1657gone-2812",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "New 28 Dec (row 2): synced Barking Airbnb listing 1657859794156786222 returns HTTP 410 and is in 0 of 64 P04 searches (channel, comp-east); 1455 (unsynced) is the only live P04 Airbnb listing; check why it is gone and that the 27 Dec-4 Jan and 15-18 Jan stays are intact; relist if a mistake; confirm the Smoobu link to 3562176",
   "gbp": null
  },
  {
   "id": "a-reyhan-2812",
   "status": "open",
   "prop": "P05 P06 P20 SEG EW13",
   "priority": "high",
   "title": "New 28 Dec (rows 3, 5, 6, 8, 10, 12, 13): Reyhan's 12 saves on 27 Dec (one IP address on one login): P05 4-7 / 24-28 Jan -15%, 2-3 Feb -8% (revert: +£649 list, EV £256); P05 11-25 Feb -1% recognised; P06 4-10 / 21-30 Jan -2% (row 5); P20 16 Jan +50% min 1 (0%, min 1 kept), 18-21 Feb min 3 recognised; SEG 2-30 Jan -5% (revert to pre-save); EW13 tonight -15% still min 2 (min 1), 8-22 Feb -5% (0%), 23-28 Feb recognised: confirm or revert",
   "gbp": 256.0
  }
 ],
 "finds": [
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Synced Barking Airbnb listing 1657859794156786222 returns HTTP 410 (07:02:22Z / 07:02:31Z) and is in 0 of 23 P04 searches; comp-east agrees (HTTP 410, 0 of 41 searches); 1455 is the only live P04 Airbnb listing",
   "evidence": "Airbnb room page and searches 28 Dec; comp-east"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Unsynced 1455 still sells over booked 2-3 Jan and 15-17 Jan at identical totals (2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64; 15-18 Jan £543.57), day 59; the 2-4 Jan stay arrives in 5 days",
   "evidence": "Airbnb searches 06:57:56-06:58:40Z; comp-east 06:56:45-06:56:59Z"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P05",
   "title": "P05 Airbnb 18-24 Apr paid £2,858.79 = exactly 0.765 (0.90 x 0.85) of the £3,737 in force (-£878.21), 6 n, lead 111, no policy discount; ledger £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16",
   "evidence": "Smoobu 28 Dec; prices.csv push 27 Dec 20:00:11Z"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P05",
   "title": "P05 18-24 Apr sold under the SJW 4-BR P25 on 22 Apr (£466.0) and 23 Apr (£501.1) before the TCS London Marathon Double (23-25 Apr, verified); SJW 22-24 Apr +22.4 / +34.1 / +29.3 vs STLY; 24-28 Apr gap must not be discounted",
   "evidence": "market.csv; events"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P20",
   "title": "P20 Booking.com 22-28 Feb £1,047.20 = 0.754 of the Smoobu £1,388 in force (about 0.655 of Standard, estimate); commission £179.58 = 15.0% of room + £150 cleaning (17.1% of room): no booster question; nets about £165 below the Airbnb 0.900 card",
   "evidence": "Smoobu 27 Dec 06:57:37Z read; reservation; channel §2, §10"
  },
  {
   "agent": "comp-east",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 22-28 Feb room £174.53 / n is £7.4 a night under the CW 2-BR P25 in a 6.0% market; with assumed cleaning P8 / -27.6% vs comp median £275.59 (n 12); week after half term (15-19 Feb verified), not half term",
   "evidence": "comps; market.csv; borough pages"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P05",
   "title": "Reyhan 27 Dec: P05 4-7 and 24-28 Jan -15%, 2-3 Feb -8%, 11-25 Feb -1%; 4-9 Jan reason OBA -15% + DSO -15% / -10% -> £1,914 vs £2,207 before the DSO",
   "evidence": "get_user_logs; get_listing_prices reason (refresh 27 Dec 20:00:09Z)"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "P05 4-12 Jan kept P0 on every stay (-11% to -17%) at today's DSOs; recommend raise +19.6% capped at the +9.6% quality line; 0% on every January stay stays inside it",
   "evidence": "comps; recommend()"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "SEG",
   "title": "Reyhan 27 Dec 20:02:19Z: SEG 2-30 Jan -5% min 3; 2-25 Jan £6,265 -> £6,205; 2 Jan min 2 -> 3",
   "evidence": "get_user_logs; prices.csv"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG no sale into 2-26 Jan; next 30 5/30 = 16.7% vs NW8 32%; NL 22 of 24 nights P25-P50; recommend(0.20, 0.32) fix-listing on every stay: revert the -5%, keep the offer, add nothing",
   "evidence": "comps; market.csv; Smoobu"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "EW13",
   "title": "EW13 28 Dec (tonight) open at £229 with min 2 before a 29 Dec check-in (seventh day asked); est. min-1 card £314.88 vs wider 1-night median £359 (n 5)",
   "evidence": "pricelabs C2; Airbnb searches; comps"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "EW13",
   "title": "EW13 3 Jan blocked in Smoobu ('Blocked channel', 27 Dec 10:15 Smoobu), author NOT CHECKED; PriceLabs now £267 with no save",
   "evidence": "Smoobu 28 Dec; prices.csv"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "EW13",
   "title": "EW13 8-22 Feb at Reyhan's -5% (27 Dec): kept P10-P43, wider P44-P48 (-3% to -6%); undo to 0% (+£160); market N1 below STLY so 23-28 Feb kept at -5%",
   "evidence": "comps; market.csv"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P05",
   "title": "P05 29 Dec blocked in Smoobu (27 Dec 12:33 Smoobu; author NOT CHECKED): the open +300% gap-blocker is gone and Airbnb returns 0 results for 29-30 Dec (a-reyhan-0912 moot)",
   "evidence": "Smoobu; Airbnb search"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P14",
   "title": "P14 last push 27 Dec 06:52:31Z, stale 24h06m24s at 06:58:55Z; Smoobu £536 = PriceLabs on 60 of 60 open nights",
   "evidence": "last_date_pushed; prices.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "Portfolio",
   "title": "Refresh interval 13/19 at or under 24 h; P20, EW13, P05 and P06 skipped the 27 Dec job (P20 36h36m25s before its save); P05 18-24 Apr not yet registered",
   "evidence": "last_date_pushed; listings.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P13",
   "title": "Engine cut P13 3064856 3-11 Jan £1,348 -> £1,236 (-£112) with no save (wave 27 Dec 08:10Z); twins 3 Jan £138 vs £170; 3064856 now under the SB 2-BR P25 on every night 3-11 Jan",
   "evidence": "prices.csv; market.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P13",
   "title": "Twins identical on 16 open nights 12-26 Jan; 3090701's DSO rows still carry the parent's 26 Dec save times (t-p13-parent-2712 not done)",
   "evidence": "prices.csv; DSO rows"
  },
  {
   "agent": "comp-west",
   "severity": "high",
   "ref": "P13",
   "title": "15-18 Jan both £175.00 = P0 / -25.7% for a twelfth day; 21-24 Jan P14 / -24.2%; 10-13 Jan P22 / P44 (revert withdrawn)",
   "evidence": "comps; recommend()"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Monthly 25% on both listings (eighth day on 3090701): 3-31 Jan -£219.70 / -£232.70 vs policy 20%",
   "evidence": "Airbnb cards"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P12",
   "title": "P12 day 25 undecided; 27 Dec +15% min 1 lapsed unsold at £334; Airbnb bookable on 11 of 20 stays; 52 open nights £10,577",
   "evidence": "Smoobu; comp-east; get_user_logs"
  },
  {
   "agent": "pricelabs",
   "severity": "critical",
   "ref": "P06",
   "title": "Reyhan 27 Dec -2% on P06 4-10 and 21-30 Jan; 19 open nights £4,465 -> £4,392; 10 Jan on the £200 floor; reopening unconfirmed day 20",
   "evidence": "get_user_logs; prices.csv"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "P11",
   "title": "P11 3-14 Jan still -10% (three days unsold); recommend fix-listing on every January stay; NL 12 of 12 nights under P25; February +3% downgraded to hold (on recommend's boundary)",
   "evidence": "comps; market.csv"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P11",
   "title": "Masters snooker 10-17 Jan: P11 12 Jan £15.1 under F, the largest missed-compression gap; missed compression £66.1 / 15 unit-nights (about £33 / 10 without the P04 26 Feb artefact)",
   "evidence": "market.csv; events"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 11 of 12 open nights 4-18 Jan and 13 of 13 on 19-31 Jan under market P25; Barking 18-20 Feb +22 to +24 vs STLY; with 1657 gone the DSOs reach Booking.com only",
   "evidence": "comps; market.csv"
  },
  {
   "agent": "comp-east",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 3-6 Jan card P20 / -22.9% (n 10); 16 Jan +50% (£303) is £28 over the CW P75 on a 16.2% night (market), band P100 (n 2)",
   "evidence": "comps; market.csv"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P20",
   "title": "New unsellable arrivals P20 20 Feb (min 3, 2 nights to the check-in, £252) and 21 Feb (min 3, 1 night, £239)",
   "evidence": "Smoobu; prices.csv"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "price vs Your Price differ on 120 open nights; which is on the channels NOT CHECKED (evidence points to price)",
   "evidence": "prices.csv"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Airbnb 14-day monitor (mapped) 6 / 34 n / £274.02 vs 5 / 36 / £201.06 (+36.3%, mix); excluding P05 £138.89 vs £174.25 (-20.3%); all flats -7.9%; no drop of more than half",
   "evidence": "Smoobu"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Booking.com live NOT CHECKED (AWS WAF 06:59:59Z); markup 0 of 5 evidenced",
   "evidence": "Booking.com attempt"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Last 30 33.6% / ADR £232.80 / RevPAR £78.15 (141 n, £32,824.90): window roll only; next 30 handback-aware 34.0% (71/209); next 60 24.7% (97/393); pickup +2 / +12 n / +£3,905.99",
   "evidence": "kpi_pack; Smoobu"
  },
  {
   "agent": "market",
   "severity": "low",
   "ref": "Portfolio",
   "title": "UNVERIFIED events dropped: BLOK3 / Jack Whitehall, Sarkodie, N-Dubz, ENHYPEN, RUSH, UFC Fight Night, 25-27 Mar O2 acts, Arsenal v Liverpool date, Lunar New Year, UCL, Five Finger Death Punch, Two Door Cinema Club",
   "evidence": "web search summaries"
  },
  {
   "agent": "pricelabs",
   "severity": "low",
   "ref": "Portfolio",
   "title": "Process: every PriceLabs call went one per message today (all seven specialists); no write, sync or refresh was made",
   "evidence": "agent logs"
  }
 ],
 "top5": [
  "Barking: block 2-4 Jan and 15-18 Jan on the unsynced 1455 now (day 59; the 2-4 Jan stay arrives in 5 days), and check why the synced 1657 is gone (HTTP 410) and that its two stays are intact; relist if a mistake, then unlist 1455 or map it to 3562176",
  "EW13 tonight: set 28 Dec min 1 at £229 this morning (seventh day asked) and confirm the EW13 3 Jan Smoobu block is intended",
  "Decide P12 (day 25) and P06 (day 20; -2% cuts, 10 Jan on the £200 floor); read the P05 18-24 Apr (0.765) and P20 17-22 Jan (0.850) Airbnb breakdowns then the Smoobu Airbnb rules (a-airbnb-rules, day 60, £7,786.48 confirmed); set both P13 Monthly discounts to 20%; ask PriceLabs why P14 is 24h06m stale",
  "Confirm or revert Reyhan's 27 Dec saves (a-reyhan-2812): P05 4-9 Jan 0%, 21-24 Jan -8%, 25-28 Jan 0%, 2-3 Feb 0% (+£649 list); SEG back to the pre-save DSOs, offer kept, nothing added; EW13 8-22 Feb 0%; P20 16 Jan +50% -> 0% with min 1",
  "Undo the PriceLabs discounts the comps reject: P04 January 0% / February (Booking.com only until Airbnb is fixed); P20 3-7 Jan 0%, 24-27 Jan -4%, February 0%; P05 Valentine +10%; P11 3-14 Jan -5%; P13 15-24 Jan 0% / -1% with 3090701 given its own DSOs; OBA Market Driven on P05 and P20"
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed 28 Dec 06:39:52Z with no save"
  },
  {
   "ref": "P02",
   "change": "Intentional block; push 28 Dec 00:12:39Z (24h00m45s); Vrbo copy last push 24 Feb 2026 (307 days)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 04:59:43Z (no save); engine -£160; below the 3-BR P25 on 56 of 60 dates"
  },
  {
   "ref": "P04",
   "change": "Synced Airbnb 1657 gone (HTTP 410); unsynced 1455 the only live P04 Airbnb listing and still on sale over booked 2-3 and 15-17 Jan (day 59); engine -£55; next 30 33.3%"
  },
  {
   "ref": "P05",
   "change": "Sold 18-24 Apr on Airbnb at 0.765 of £3,737 (-£878.21); Reyhan 4-7 / 24-28 Jan -15%, 2-3 Feb -8%, 11-25 Feb -1%; 29 Dec blocked in Smoobu; April sale not in PriceLabs; next 30 51.7%"
  },
  {
   "ref": "P06",
   "change": "Reyhan 4-10 / 21-30 Jan -2%; 19 open nights £4,392; 10 Jan on the £200 floor; skipped the 27 Dec job; next 30 50.0%"
  },
  {
   "ref": "P07",
   "change": "Intentional block; pushed 28 Dec 06:39:45Z; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 28 Dec 06:38:23Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; three comps unpriced"
  },
  {
   "ref": "P10",
   "change": "Handed back; pushed 28 Dec 06:39:49Z"
  },
  {
   "ref": "P11",
   "change": "No save; 3-14 Jan still -10%; 30-31 Jan still min 3; next 30 20.0%, pace -54.4%"
  },
  {
   "ref": "P12",
   "change": "Day 25; 27 Dec +15% min 1 lapsed unsold (£334); no PriceLabs action; 52 open nights £10,577"
  },
  {
   "ref": "P13",
   "change": "Engine 3064856 3-11 Jan -£112 with no save; twins identical on 16 nights 12-26 Jan; 15-18 Jan P0 twelfth day; Monthly 25% on both; pace -19.3%"
  },
  {
   "ref": "P14",
   "change": "Smoobu £536 on every open night; push stale 24h06m at 06:58:55Z; 27 Dec and tonight unsold"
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
   "change": "Sold 22-28 Feb on Booking.com at 0.754 of Smoobu (£174.53 / n); PriceLabs registered 17-22 Jan and 22-28 Feb; Reyhan 16 Jan +50% min 1, 18-21 Feb min 3; engine +£277; new unsellable 20-21 Feb; next 30 63.3%"
  },
  {
   "ref": "Scott Ellis",
   "change": "No sale into 2-26 Jan; Reyhan 2-30 Jan -5% min 3 (2-25 Jan £6,205); 2 Jan min 3; next 30 16.7%; offer still on"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "27 Dec lapsed unsold (£180); tonight £229 min 2 (unsellable); 3 Jan blocked in Smoobu; Reyhan 8-28 Feb -5%; next 30 96.6%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "30 Dec £341 min 1; engine 21-25 Feb -£93; 52-night stay arrives 31 Dec; next 30 96.7%"
  }
 ],
 "base_review": [
  {
   "ref": "P01",
   "base": "253 / 253 (rec 27 Dec)",
   "recommendation": "Off the agenda",
   "reason": "handed back"
  },
  {
   "ref": "P04",
   "base": "200 (your 220) / 199 (rec 27 Dec)",
   "recommendation": "Confirm 200 and record, or revert to 220",
   "reason": "next 30 33.3% vs 18%; +14.3% vs 2-BR P50 £175; no Airbnb listing carries the price today; levers are DSOs and OBA"
  },
  {
   "ref": "P05",
   "base": "580 / 546 (rec 27 Dec)",
   "recommendation": "Hold 580 and record it",
   "reason": "next 30 51.7% vs 36%; q +0.096; +3.6% vs 4-BR P50 £560"
  },
  {
   "ref": "P06",
   "base": "357 / 357 (rec 27 Dec)",
   "recommendation": "Hold (numbers only)",
   "reason": "reopening unconfirmed; -14.8% vs P50 £419; 10 Jan on the floor"
  },
  {
   "ref": "P09",
   "base": "176 / 176 (rec 27 Dec)",
   "recommendation": "Off the agenda",
   "reason": "handed back"
  },
  {
   "ref": "P11",
   "base": "286 / 277 (rec 27 Dec)",
   "recommendation": "Hold 286",
   "reason": "20.0% vs 34%; -0.3% vs P50 £287; recommend fix-listing"
  },
  {
   "ref": "P12",
   "base": "299 / 290 (rec 27 Dec)",
   "recommendation": "Hold; handback decision first",
   "reason": "+45.1% vs 2-BR P50 £206; continuing 30.0% vs 33%"
  },
  {
   "ref": "P13",
   "base": "270 / 250 and 254 (rec 27 Dec)",
   "recommendation": "Keep 270 and record it (eighteenth day)",
   "reason": "20.0% vs 30%; +26.8% vs P50 £213; 15-18 Jan P0"
  },
  {
   "ref": "P14",
   "base": "565 / min 536 / rec 524 (27 Dec)",
   "recommendation": "Numbers only",
   "reason": "0% vs 27%; 60 of 60 at the minimum (special setup)"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 335 (rec 27 Dec)",
   "recommendation": "Confirm 350 or record 330",
   "reason": "63.3% vs 27%; +31.5% vs P50 £251"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450 (rec 27 Dec)",
   "recommendation": "Hold 450; record it",
   "reason": "+15.7% vs 3-BR P50 £389; next 30 16.7% vs 32%; 22 of 24 open nights P25-P50; comps fix-listing"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 301 (rec 27 Dec)",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs 1-BR P50 £173; next 30 96.6% (long stay); 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / 307 (rec 27 Dec)",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+70.5% vs P50 £173; next 30 96.7% (long stay)"
  }
 ]
}
```
