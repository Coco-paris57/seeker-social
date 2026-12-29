# Seeker Estates - Daily revenue report, 2026-12-29 (Tuesday)

Prepared by: Revenue strategy (Claude) for Corentin. **Status: PROPOSALS ONLY. Nothing has been changed in PriceLabs, Smoobu, Airbnb, Booking.com, Vrbo or Agoda. Every setting below needs your explicit approval. PriceLabs refreshes, Sync Now, calendar blocks, relisting and mapping are for you or Reyhan to do. Claude does none of them, and this strategy step made no call to PriceLabs, Smoobu or any OTA.**

**Inputs**
- `reports/2026-12-29/kpi_pack.json` and `kpi_summary.md`. Headline last 30: 140 n / £33,095.22 / 33.3% / ADR £236.39 / RevPAR £78.80.
  - **Failing check lines:** paid-vs-price on **P06 (-36%)** and **P20 (-20%)**; "not in PriceLabs" on P15-P19. Warnings: P11 booked vs market (14% vs 32%), P11 paid-vs-price (-6%), P13 booked vs market (14% vs 28%). P14 100% at its £536 minimum (special setup: numbers only).
  - The paid-vs-price lines use today's `booked_price`, which PriceLabs moves daily (channel §1). **P11's `rate_leak_next_30` -23.6% -> -19.7% is not a gain:** the window rolled and PriceLabs lowered `booked_price` on nights already sold (30 Dec-2 Jan, -£47).
  - kpi_pack still lists `market.csv`, `comps.csv` and `channel_checks.csv` as "empty" (built before the agents wrote them). ARI, RGI and price percentiles are null; `direct_share`, `channel_mix` and `pickup_7d` are null in the pack (pickup is taken from occupancy). kpi_pack `forward_occ_30` uses its own window and denominator (P04 0.276, P05 0.483, P06 0.448, P11 0.138, P13 0.138, P20 0.586); this report uses occupancy's Smoobu figures.
- All seven sections in `reports/2026-12-29/sections/`: occupancy, pricelabs, channel, market, comp-east, comp-central, comp-west.
- `reports/2026-12-28/daily-report.md` (yesterday; same structure used here), the dashboard action list (29 Dec, before this step: **66 open**), the full id list (**201 ids**; every id not in the open list is closed), the shared brief, and `data/policy.json` and `data/id_map.json` (read first).
- **Snapshots for 18-29 Dec are available** (nothing older). Day-over-day figures are true file diffs:
  - `reservations.csv` 28 -> 29 Dec: **724 -> 723 data rows.** No row was added and no status changed. The row that left is a past P13 Booking.com stay of 26-28 Dec 2025 (£320.11), which rolled out of the 365-day export window; it is still in the live Smoobu GET (936 ids on both days). comp-west's "724 today against 725 yesterday" counts the header line; it is the same diff.
  - `prices.csv` 28 vs 29 Dec on the 30 Dec-26 Feb overlap. **`prices.csv` starts 30 Dec**: tonight (29 Dec) comes from the Smoobu live pull (occupancy, channel).
- Written by the agents after the kpi_pack was built: `market.csv` (10 rows, market), `comps.csv` (comp-west 2,729 + comp-central 4,192 + comp-east 2,533 = 9,454 data rows) and `channel_checks.csv` (54 Airbnb rows, channel).
- No guest data, no reservation guest counts and no booking or reservation reference numbers appear here. "Search guests 2 / 4", "adults" and "sleeps" are search parameters or listing capacity; Airbnb listing ids are listing ids. No staff IP address or email address appears anywhere in this report. Anything the sections did not read is NOT CHECKED.

**Policy respected**
- **Blocks.** P02 / P03 / P07 are intentional: numbers only.
  - **P06** is listed under `intentional_blocks` with no date. Its Smoobu block still starts **31 Jan 2027**. The reopened 4-30 Jan stays with you as "confirm or revert" (day 21). No P06 price is proposed; Reyhan's 27 Dec P06 -2% rows are reported as numbers.
- **P14** gets numbers only (special setup). Today's P14 item is a correction: it was never stuck (section 4).
- **P13 is one flat (3064856 + 3090701).** The twins must differ slightly and never be identical (`listing_facts.P13.twin_listings`). They are identical on 16 open nights (13-27 Jan and 27 Feb; pricelabs, comp-west), and **Airbnb now shows identical cards on both listings for 25-28 Jan (£548.79 each; channel)**. Every P13 row below keeps them distinct.
- **P04 is never open for fewer than 3 nights (`listing_facts.P04.min_stay_rule`).** No min 1 or 2 is proposed on any P04 night (13-14 Jan stay as they are). **The unsynced copy 1455 still accepts 2-night stays** (channel, comp-east; row 1).
- **`darts_override_24oct`: not re-raised.**
- **Not raised again:** the Booking.com +15% markup and derived plans; the Visibility Booster; the 15% weekly / 20% monthly stay discounts (only the gaps beyond them); Booking.com promotion stacking (size only).
- **Handbacks.** P01, P08, P09 and P10 are out. **P12 is out after 13 Dec per policy and is shown both ways.** Portfolio KPIs stay handback-aware until you decide.
- **Your direction: keep Booking.com discounts, cut PriceLabs discounts.** No proposal touches a Booking.com promotion.
  - **No PriceLabs save at any level since 27 Dec 20:03:06Z** (pricelabs, market, comp-west, comp-central agree: listing, group and account logs from 28 Dec return 0 entries; a control read from 27 Dec still returns the 12 known entries). Reyhan's 27 Dec saves are all still live and stay with you under **a-reyhan-2812** as "confirm or revert"; the ones that follow the evidence are recognised as such (P05 11-25 Feb -1%; P20 16 Jan min 1; P20 18-21 Feb min 3; EW13 23-28 Feb -5%).
- **Eagle Wharf 13 / 19 and Scott Ellis Gardens are not in `id_map.json` or `policy.json`.** They are reported separately and are in no portfolio KPI.

**DSO sizing method used in every row:**
- New price = today's live price x (1 + new DSO) / (1 + current DSO), rounded per night. P11 3-14 Jan is from the PriceLabs `reason` pre-DSO prices x 0.95 (comp-central).
- Live price = PriceLabs `price` in `prices.csv` 29 Dec. It equals Smoobu on every mapped open night with a Smoobu column (pricelabs M1: 0 nights over £2). `price` and "Your Price" (`user_price`) still differ on some open nights (market: P04 27 Feb 149 / 176; 3064856 12 Jan 138 / 157; 3090701 12 Jan 167 / 157; P05 27 Jan 358 / 325; P20 16 Jan 299 / 303; channel: SEG 2-23 Jan £5,303 / £5,490). The Smoobu match points to `price` as what is on sale (inference; NOT CHECKED by a direct read).
- Direction and size come from `rm/positioning.py` (`quality_premium`, `recommend`), as run by the comp sections. Any override is stated with its reason.
- Scratch arithmetic: `/tmp/claude-0/s/091863761857/scratchpad/strategy29/ev.py`.
- Bounds: `listings.csv` 29 Dec. Base, min, max and sync are unchanged on all 23 listings (pricelabs; `listings.csv` 28 vs 29 Dec differs only in push times and in the P13 recommended base, 250 -> 254 / 254 -> 258).

**Clock:** UTC (Z). Smoobu times are marked "(Smoobu)".
- **One record suggests Smoobu displays UTC+1** (shared brief). Today one record points the other way: the PriceLabs feed (`get_pms_reservations`, occupancy) shows the P05 18-24 Apr booking at 28 Dec 03:08Z, the same digits as Smoobu's 03:08 (Smoobu). That fits Smoobu = UTC unless PriceLabs copies the Smoobu string unchanged: NOT CHECKED.
- **Where it could matter today, it does not:** no booking was made, and the one touched record (P20 19-26 Dec, `modifiedAt` 29 Dec 04:37:05 (Smoobu), no field change) is 03:37Z or 04:37Z, with no PriceLabs save or push near it on either reading. The EW13 3 Jan block (27 Dec 10:15 (Smoobu)) has no PriceLabs save near it on either reading.
- London is on GMT in December, so "tonight" = 29 Dec, 23:00 London = 23:00Z.

## 0. Data reconciliation and process notes (read first)

1. **Snapshots.** 18-29 Dec are in the container; nothing older.
   - **Smoobu availability: no change on any of the 18 apartments** (occupancy, channel). No night opened or closed; no new block.
   - Min-stay changes on open nights are all at the far end of the calendar (P05 26 Apr 7 -> 5; P12 26 Feb 4 -> 3; P14 26 Feb 5 -> 4 and 27 Apr; P13 both, P20 and SEG 28 Mar / 27 Apr 5 -> 4; EW13 28 Mar 4 -> 3; EW19 29 Mar 4 -> 3). Who made them: NOT CHECKED (no PriceLabs log entry; they fit the min-stay profile rolling forward, inference).
2. **Pickup since 28 Dec 06:56Z: 0 bookings / 0 n / £0. No new, changed or cancelled reservation anywhere, mapped or unmapped** (occupancy: CSV diff and live Smoobu GET 06:57:19Z, 936 ids both days; PriceLabs feed for bookings made 28-29 Dec shows only the P05 18-24 Apr stay counted yesterday; channel `modifiedFrom` 28 Dec returns only the two records read yesterday; comp-central and comp-east agree on their listings).
   - Unmapped: Scott Ellis 5, EW13 4, EW19 3 non-block records, all unchanged. **The SEG 29 Dec-2 Jan Booking.com stay arrives today and is not cancelled.** The EW19 31 Dec-21 Feb stay is intact.
3. **PriceLabs activity log since 28 Dec 06:00Z: 0 listing, 0 group and 0 account entries** (pricelabs, market, comp-west; comp-central on its 7 listings). The control read from 27 Dec returns the same 12 entries (27 Dec 19:59:07-20:03:06Z, one IP address on one login), so the empty result is real. Reads leave no log entry; this run made no write.
4. **Push waves since yesterday's pull (pricelabs): all automatic, no save behind any of them.**
   - **(a) 28 Dec 06:57:06-06:59:09Z:** Vrbo P11 06:57:06; **P14 06:59:09** (see the correction in section 4).
   - **(b) 28 Dec 07:43:29-08:37:35Z:** Vrbo P13 07:43:29; P13 3090701 / 3064856 07:55:03 / 07:55:05; P12 07:55:14; **P05 / P06 / P20 / SEG / EW13 08:15:52-08:16:21 as one 29-second block** (the five that skipped the 27 Dec job came back into the job); Vrbo P12 08:37:35.
   - **(c) 29 Dec 00:07:47-07:00:53Z:** P02 00:07:47; P03 Channex 05:06:52; EW19 06:23:53; P04 06:24:52; P09 06:33:58; P08 06:45:59; P07 / P10 / P01 06:47:34-06:47:44; P11 06:51:27; **P14 07:00:53**.
   - **Not yet pushed today at the 07:02Z read:** P13 x2 and P12 (due 07:55Z), P05, P06, P20, SEG and EW13 (due 08:16Z), Vrbo P11 (about 24h05m at 07:02Z), Vrbo P12 and Vrbo P13. Smoobu = PriceLabs on every open night, so this is delay, not wrong prices.
5. **Process.**
   - **Every PriceLabs call went one per message EXCEPT one slip by comp-west: two read-only `get_listing_date_overrides` calls (3090701 and 3064856) in one message; both returned 200.** No write, sync or refresh was made by any agent.
   - The occupancy analyst used one read-only `get_pms_reservations` call (bookings made 28-29 Dec; no guest data copied).
   - **Booking.com live: AWS WAF challenge (HTTP 202) at 07:01:58Z (channel)**; not retried, not bypassed. Vrbo was refused by the proxy (403, 07:01:58Z). Agoda is not live. Direct has no URL.
   - `get_listing_neighborhood_market` was used by market (10 calls), comp-central (5), comp-east and comp-west (4), so daily market figures are like-for-like with 28 Dec. **No comp was replaced today** (39 of 39 east, 80 of 80 central, 26 of 26 west pages HTTP 200). **The only failed page is our own: Airbnb 1657859794156786222 (P04), HTTP 410** (section 3).
   - Event pages could not be fetched (`ENOTFOUND` on pdc.tv, wst.tv, sixnationsrugby.com, theo2.co.uk, camden.gov.uk); event dates rest on search summaries of official domains (market §3).
6. **Smoobu pagination fault, day 33.** The full pull missed the same 3 old ids; month pulls recovered them; every affected record is outside every window (occupancy).

## 1. Overnight: nothing sold, nothing saved; the engine cut SEG, P11 and P04 through an OBA at -20%; P04's Airbnb problem is unchanged

| Change | Detail | View |
|---|---|---|
| **No pickup** | **0 bookings / 0 n / £0** since 28 Dec, mapped and unmapped; no cancellation; **0 PriceLabs saves at any level** | section 0 |
| **P04 (critical, unchanged)** | **Synced 1657 still HTTP 410** (channel 07:01:38Z; comp-east 06:57:22Z, 07:00:39Z, 07:00:43Z), in **0 of 28 channel and 0 of 130 comp-east searches**, no relist within 0.25 km. **Unsynced 1455 still sells booked 2-3 Jan and 15-17 Jan at the same totals since 22 Dec.** **New fact: booked 2-3 Jan are the last two nights of the in-house 27 Dec-4 Jan Airbnb stay**, so a 1455 sale over 2 Jan puts two parties in the flat on 2 Jan, 4 days away | section 3 |
| **Engine cuts, no save** | **SEG -£388** on open nights (2-11 Jan -£182; 2-25 Jan £6,205 -> £6,027); **P11 -£150** (3-14 Jan -£83); **P05 -£105**; **P04 -£84** (6-8% on 30 Dec-12 Jan); 3064856 12 Jan £157 -> £138. **The `reason` reads show OBA at -20% on SEG (2-6 Jan), P11 (3-14 Jan) and P04 (12 Jan)** (comp-central, comp-east) | section 5 |
| SEG | **Airbnb 3-24 Jan card now £3,745.44, £83.24 below the cancelled stay's £3,828.68 room** (yesterday £124.12 above it); 29 of 29 nights 2-30 Jan open; next 30 **13.3% (4/30) vs NW8 31%** | section 6 |
| PriceLabs refresh | **Correction: P14 was never stuck.** It pushed 28 Dec 06:59:09Z, 14 s after yesterday's 06:58:55Z check time, and again 29 Dec 07:00:53Z (24h01m44s). Vrbo P11 copy about 24h05m at 07:02Z; seven listings due 07:55-08:16Z | section 4 |
| P05 April | **18-24 Apr now registered in PriceLabs** (refresh 28 Dec 08:15:51Z; ADR £476.46 x 6 = £2,858.76 vs room £2,858.79; paid 0.765 of `booked_price` £3,737, unchanged) | section 9 |
| P13 | Twins identical on 16 open nights (13-27 Jan + 27 Feb); **Airbnb cards identical on 25-28 Jan (£548.79 each)**; Shepherd's Bush 2-BR **+5.0 to +5.1 pts overnight on 15-20 Jan**, January **+10.2 vs STLY** | section 10 |
| Reyhan's 27 Dec saves | **All still live** (P05 4-7 Jan £1,229; 24-28 Jan £1,733; 2-3 Feb £712; SEG 2-30 Jan £7,337 / 29 n; EW13 8-25 Feb £3,654; P20 16 Jan £299 min 1; P06 10 Jan on the £200 floor) | section 2 |

- **Lapsed unsold, 28 Dec:** mapped **P14 £536** (min 3); unmapped **EW13 £235 stored after the fact** (£229 at 06:56Z yesterday; min 2, one night before the 29 Dec check-in, so it could not sell as set; the min 1 asked under a-reyhan-2112 / a-eaglewharf-0212 was never applied).
- **Tonight (29 Dec): open and unsold: P14 £536 (min 3)** only. Every other unit is booked or blocked tonight (SEG's Booking.com New Year stay arrives today; EW13's Airbnb 29 Dec-3 Jan stay arrives today).
- **No sale on 28 or 29 Dec at EW13, SEG, P12, P11, P06 or P14** (occupancy, Smoobu GET 06:57:19Z).
- **`listing_data` occupancy moves are all window roll, none is a sale or a calendar change** (occupancy, pricelabs H3 agree; no date changed booking status on the 30 Dec-26 Feb overlap):
  - next_7: P12 86% -> 100% (27 Dec open left), P11 100% -> 71% (3-4 Jan open entered; P11's previous refresh was 27 Dec, so two days rolled), P13 / P20 100% -> 86% (3 Jan open entered), P04 100% -> 86% (4 Jan), SEG 86% -> 71% (2-3 Jan open), EW13 71% -> 86% (27 Dec open left; the 3 Jan block counts as occupied).
  - next_30: P11 23% -> 17%, P13 23% -> 20%, P05 57% -> 53%, P06 53% -> 50%, P20 67% -> 63%, P04 33% -> 30%, SEG 20% -> 17%, EW13 93% -> 97% (28 Dec open and unsold left).
  - Seven listings were refreshed only once, at 28 Dec 07:55-08:16Z, so their "29 Dec" figures are the 28 Dec window.
- **Orphans: none between two bookings in the next 60.** **Unsellable arrivals, next 60** (occupancy; pricelabs M4): P20 7 Jan (min 2, £196), 30 Jan (min 2, £244), 20-21 Feb (min 3, £252 / £241); P05 11 Jan (min 2, £331), 27-28 Jan (min 3, £358 / £336), 5 Feb (min 2, £416); P11 30-31 Jan (min 3, £218 / £175); numbers / policy only: P06 11-12 and 29-30 Jan, P04 13-14 Jan. **Gone since 28 Dec:** EW13 28 Dec (lapsed). **Single bookable nights (min 1):** P20 16 Jan £299; EW19 30 Dec £338 (tomorrow).

## 2. Reyhan's 27 Dec saves: still live, the call on each. Yesterday's Top 5: what was applied

**Source:** pricelabs (logs, H1); market §2, §4; comp-central (calls 1-5); comp-east (P04, P20); comp-west (P20). No entry was removed or added since yesterday, so each row below is still **confirm or revert** under **a-reyhan-2812**.

| Saved 27 Dec (Z) | Listing | Setting live today | Price today (29 Dec) | Today's evidence | **Call** |
|---|---|---|---|---|---|
| 19:59:07 | **P05** 3166592 | 4-7 Jan **-15% min 3** | **£1,229** (316 / 305 / 303 / 305; £1,245 yesterday, engine) | comp-central: **4-7 Jan card £301 = kept P0 / -16% (n 3)**, P0 on every 4-12 Jan stay; `recommend` raise +19.6%, capped at the +9.6% quality line; market: 4 / 6 / 7 Jan under the 4-BR P25 (333 / 333 / 320), SJW +1.9 / -0.7 / +1.5 vs STLY | **Revert. Recommended 4-7 Jan 0%** (about 372 / 359 / 356 / 359, **+£217**), with 8-9 Jan -10% -> 0% (+£74) (row 9; conflict 2) |
| 19:59:19 | **P05** | 24-28 Jan **-15% min 3** | **£1,733** (349 / 341 / 349 / 358 / 336) | comp-central: 24-27 Jan kept P0 / -14%, 25-28 Jan P0 / -12%; market: SJW 24 Jan **-9.8**, 25-28 Jan +2.0 / +6.4 / +8.3 / +0.9 | **Revert. Recommended 24 Jan -8% (about 378, +£29), 25-28 Jan 0%** (about 401 / 411 / 421 / 395, +£244) |
| 19:59:31 | **P05** | 2-3 Feb **-8% min 3** | **£712** (355 / 357) | comp-central: 2-6 Feb kept P50 / -2% (n 2), wider P25 / -8% | **Revert. Recommended 0%** (about 386 / 388, +£62) |
| 19:59:49 | P05 | 11-25 Feb **-1% min 3** | 13-16 Feb £1,627 | market: SJW 13-14 Feb +17.2 / +10.6, but **15-16 Feb fell 2.3-2.4 pts overnight** (now +3.6 / +0.1) | **Recognised (follows the evidence).** Valentine narrowed (row 13) |
| 20:00:15 / 20:00:24 | P06 3288517 | 4-10 and 21-30 Jan **-2% min 3** | 19 open nights **£4,398**; **10 Jan on the £200 floor** | policy intentional block | **Numbers only: confirm or revert inside a-p06-reopen-0912 (row 5)** |
| 20:01:02, 20:01:14 | **P20** 3547481 | 16 Jan **+50% min 1** | **£299** (`user_price` £303, uncustomized £274); Airbnb card £379 for the one night | comp-east: **room = market P80** (P50 £204.30), thin band £248 (n 2); market: **£26 over the CW 2-BR P75 (£273) on a 16.1% night (+1.1 vs STLY)**; comp-west: P36 of a wider 1-night sample (n 11, mostly new or unrated) | **Min 1 recognised. +50% -> 0% (about £199), min 1 kept** (row 12; conflict 5) |
| 20:01:25 | P20 | 18-21 Feb **min 3, no price** | 19-22 Feb card £274.67 = P36 vs £286 (comp-east); P40 / -0.1% (comp-west) | Charli XCX O2 19-20 Feb | **Recognised.** It leaves 20-21 Feb unsellable before the 22 Feb arrival: 20 Feb min 2, 21 Feb min 1 (row 20) |
| 20:02:19 | **SEG** 3588993 | 2-30 Jan **-5% min 3** | **29 open nights £7,337**; 2 Jan £378 min 3 | comp-central: **`recommend(0.17, 0.31)` fix-listing on every stay**; NL 3-bed all 24 nights 2-25 Jan between P25 and P50; channel: **3-24 Jan Airbnb card £3,745.44 is now £83.24 below the cancelled stay's room**; market: NW8 +4.0 / +5.7 / +13.7 / +6.3 / +3.3 vs STLY on 2-6 Jan | **Revert to the pre-save DSOs (+£79 est.); keep 2 Jan min 3; add nothing** (row 3; conflict 3) |
| 20:02:51 | EW13 3593000 | 27-28 Dec -15% min 2 | **lapsed; 28 Dec did not sell** | occupancy, channel | **Moot** (the night has passed) |
| 20:03:06 | **EW13** | 8-28 Feb **-5% min 3** | 8-22 Feb **£3,046**; 8-25 Feb £3,654 | comp-central: 8-11 Feb kept P30 / -28%, 12-16 Feb P9 / -30%, half term 15-18 Feb P30 / -29%; wider P41-P51; **23-28 Feb priced for the first time: 22-25 Feb wider P50 / +0%, 1-bed +20-28%**; market: N1 -11 to -16.5 vs STLY, EW13 over P75 on every open night | **8-22 Feb: revert to 0% (+£160). 23-28 Feb: recognised** (row 11; conflict 7) |

- **Net effect still on sale (vs pre-save, pricelabs and comp-central):** P05 about -£191 (4-7 Jan, 24-28 Jan, 2-3 Feb); SEG about -£386 if no DSO stood before (or about -£79 against the pre-save rows, estimate); EW13 about -£160 on 8-22 Feb; P20 16 Jan about +£100 over 0%.
- **Login (for you; no names or addresses needed):** the 27 Dec entries came from **one IP address on one login**. The 25 Dec question (two different IP addresses on one login) is still open under a-reyhan-2312.

**Yesterday's Top 5: applied or not** (pricelabs H1; occupancy; channel; comp sections)

| Yesterday's item | Status 29 Dec | Evidence | Day count |
|---|---|---|---|
| 1a. 1455: close 2-4 and 15-18 Jan | **Not done; same totals for an eighth day** (channel and comp-east agree) | channel §3; comp-east | day 60 |
| 1b. Why 1657 is gone; relist; then unlist or map 1455 | **Not done; 1657 still HTTP 410 (second day)** | channel §3; comp-east headline | day 2 |
| 2a. EW13 28 Dec min 1 | **Not applied; the night lapsed unsold** (£235 stored after the fact, min 2) | occupancy; pricelabs H1 | moot |
| 2b. EW13 3 Jan block: confirm | **Still blocked in Smoobu and PriceLabs; author NOT CHECKED; no answer recorded** | occupancy; pricelabs H1 | - |
| 3a. P12 handback decision | **Undecided, day 26**; still on sale 6-27 Jan (22 n, £4,282); 53 open nights £10,828 to 27 Feb | occupancy; comp-east | day 26 |
| 3b. P06 reopening | **Not decided, day 21**; -2% rows still live; 10 Jan on the floor | pricelabs H1 | day 21 |
| 3c. P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns; a-airbnb-rules | **NOT CHECKED** (no breakdown read; ledger unchanged) | channel §4 | day 61 |
| 3d. Both P13 Monthly 25% -> 20% | **Not done** (-£219.15 / -£232.70 per 3-31 Jan stay) | channel §6 | ninth day on 3090701 |
| 3e. Ask PriceLabs about P14 pushes | **Moot: P14 pushed 28 Dec 06:59:09Z and 29 Dec 07:00:53Z** (yesterday's stale reading was a timing artefact) | pricelabs (a), C1 | closed inside t-pl-push-1811 |
| 4a. P05 January back to 0% / -8% / 0% | **Not applied** | pricelabs H1 | - |
| 4b. SEG back to the pre-save DSOs | **Not applied; the engine then cut a further £187 on 2-30 Jan (OBA -20%)** | comp-central overnight | - |
| 4c. EW13 8-22 Feb 0% | **Not applied** (£3,046) | pricelabs H1 | - |
| 4d. P20 16 Jan +50% -> 0%, min 1 | **Not applied** (£299, min 1) | pricelabs H1 | - |
| 5a. Undo the PriceLabs discounts the comps reject | **No cut removed; no new cut** (P04 Jan -10%, P20 3-7 Jan -10%, P11 3-14 Jan -10%, P13 15-24 Jan -8% all live) | pricelabs H1 | - |
| 5b. OBA Market Driven on P05 / P20 | **Not applied; both still "Aggressive"** (0-15 days -30% at 10% occupancy to 0% at 100%; 16-30 days -20% to +10%; 31-60 days -15% to +20%) | `get_customizations` 3166592 / 3547481 | - |
| 5c. 3090701 its own DSOs (t-p13-parent-2712) | **Not done:** rows still carry the 26 Dec 19:56:12Z / 19:56:16Z and 21 Dec save times | `get_listing_date_overrides` 3090701 (pricelabs, comp-west) | - |

## 3. P04 Barking: 1657 still gone; 1455 still sells booked 2-3 Jan and 15-17 Jan, and 2-3 Jan belong to the guest in the flat now (CRITICAL)

**Source:** channel §3; comp-east headline; occupancy (P04); pricelabs M5.

**What the sections found (channel and comp-east agree on every fact):**
- **Airbnb 1657859794156786222 (the listing synced to Smoobu 3562176) still returns HTTP 410**: channel 07:01:38Z; comp-east 06:57:22Z, 07:00:39Z and 07:00:43Z. Second day gone.
- It was in **0 of 28 channel P04 searches** (5 wide, 23 tight) and **0 of 130 comp-east searches** (16 targeted 0.15 km boxes, 114 wide). A 0.25 km scan around the flat found **no listing that looks like a relist** (hosts NOT CHECKED).
- **1455876748739910219 (unsynced) returns HTTP 200** (4.69 from 26 reviews; sleeps 6; not Superhost). It is P04's only live Airbnb listing.
- `listing_data` shows no channel field on 3562176, so whether 1657 is still linked in PriceLabs / Smoobu is NOT CHECKED (pricelabs M5).

**1455 on sale over both booked windows (t-p04-doublebook, day 60)**

| Stay | channel (2 and 4 search guests, incl. cleaning; 06:59:19-07:00:05Z) | comp-east (0.15 km box, 4 adults; 06:57:36-06:57:51Z) | Booked nights it overlaps |
|---|---|---|---|
| 2-5 / 2-4 / 3-5 Jan | £599.41 / £451.77 / £419.64 | £600 / £452 / £420 | **2-3 Jan (the last two nights of the in-house 27 Dec-4 Jan Airbnb stay)** |
| **15-18 Jan** | **£543.57** | **£544** | **15, 16, 17 Jan** (Airbnb 15-18 Jan, `confirmed`) |
| 14-17 / 15-17 / 16-18 / 17-20 Jan (+ 16-19 Jan, comp-east) | £542.80 / £402.81 / £404.34 / £539.75 | £543 / £403 / £405 / £540 / £544 | 15-17 Jan |
| 4-7 / 12-15 Jan (open; control) | £561.16 / £545.10 | £562 | none; Smoobu £343 / £361 |
| 30 Dec-2 Jan / 31 Dec-3 Jan / 1-4 Jan | not returned | not returned (29-31 Dec, 31 Dec-2 Jan, 1-3 Jan, 3-4 Jan) | closed or minimum stay: NOT CHECKED |

- **The totals are identical to 22-28 Dec to the penny** (an eighth day), at 2 and 4 guests.
- **New fact (channel; comp-east checked it against `reservations.csv`):** booked 2-3 Jan are not a separate arrival. They are the last two nights of the Airbnb stay that runs **27 Dec-4 Jan**, still `confirmed`, with the guest in residence. **If 1455 sells any stay that includes 2 or 3 Jan, two parties are booked into the flat on the night of 2 Jan, 4 days from now.** Yesterday's wording ("the 2-4 Jan stay arrives in 5 days") was wrong in kind; the exposure is the same nights.
- 1455 is not returned for 30 Dec-1 Jan (closed or at a minimum stay, NOT CHECKED) and is returned from 2 Jan. 1455 also sells 2-night stays against the P04 3-night rule.
- **Checkout: NOT RUN, so NOT VERIFIED.** The evidence is search-card availability and a room page that loads.

**Call: the blocks are the minimum that closes the booked nights.** comp-east asks to block 1455 on 2-4 Jan and **14-20 Jan**. Blocking nights 2-3 Jan and 15-17 Jan (calendar 2-4 and 15-18 Jan) already removes every stay in the table that overlaps a booked night (14-17, 16-19 and 17-20 Jan all include 15, 16 or 17 Jan). 14 Jan and 18-19 Jan are open in Smoobu and are sold on Booking.com too; closing them on 1455 removes P04's only live Airbnb inventory on those nights. They fall under the standing rule "block on 1455 every night that sells on Booking.com", not under today's emergency block.
1. **Today, t-p04-doublebook:** Airbnb 1455876748739910219 > Calendar: **block 2-4 Jan and 15-18 Jan** (nights 2, 3, 15, 16, 17 Jan).
2. **Today, t-p04-1657gone-2812 (day 2):** Airbnb hosting dashboard > Listings: **find out why 1657859794156786222 is gone** (unlisted, snoozed, suspended or removed, and by whom); check that the 27 Dec-4 Jan and 15-18 Jan reservations are intact on Airbnb; **if it was removed by mistake, relist it and confirm the Smoobu Channel Manager link to 3562176.**
3. **Then, t-p04-doublebook:** **unlist 1455, or map it to 3562176** (26 reviews at 4.69). Until 1 and 3 are done, block by hand on 1455 every night that sells on Booking.com.

**P04 prices (comp-east, all-in estimate = room + £142 cleaning at 1.00x Smoobu; market):**
- **Forward:** next 30 **9/30 = 30.0%** vs market 18% (window roll; 29 Dec booked left). `recommend` 30 d **raise +5%** (P75 on the 1455 card), 60 d hold.
- **Engine cut with no save:** 3562176 fell **6-8% on 30 Dec-12 Jan** (4-7 Jan £121 / 121 / 122 -> £114 / 114 / 115; 12 Jan £128 -> £118) and on 28 Jan. **The 12 Jan `reason`: seasonality -15%, demand -4%, last-minute 0%, Occupancy Based Adjustment -20%, DSO -10%; £118 against an uncustomized £167** (comp-east). No P04 DSO has been touched since 20 Dec.
- **Positioning:** 4-15 Jan stays all-in -13% to -15% vs the comp median (P25-P29) and at or below market P25 on every January stay; **19-31 Jan now about at the median** (24-28 Jan comp medians fell £9-£14).
- **Calls (row 10), from comp-east; market agrees on 18-20 Feb:**
  - **4-14 Jan and 18 Jan -10% -> 0%:** 12 n **£1,399 -> about £1,554 (+£155)**. Lands about -3% to -5% vs the median, inside the supported -5.6% to 0%.
  - **19-31 Jan -10% -> -5% (revised from 0% today):** 13 n **£1,645 -> about £1,736 (+£91)**. 0% would sit about +11% over the median.
  - **1-17 Feb -5% -> -2%** (£2,443 -> about £2,520, +£77); **18-20 Feb -5% -> +5%** (164 / 164 / 167 -> about 181 / 181 / 185, +£52; Barking 31.2 / 31.2 / 29.9% = +24.4 / +24.0 / +22.4 vs STLY; half term and Charli XCX; P04 under the 2-BR P50).
  - **The OBA at -20% is the larger cut on these nights**; OBA Market Driven on P04 is added to row 19 (P04 is booked 12 points ahead of its market).
- **With 1657 gone these DSOs reach Booking.com only** (via Smoobu at +15% less its stacked promotions). They do not change what 1455 charges.
- **Min 4 on 1-25 Feb (Reyhan, 20 Dec):** P04 has 27 open nights at min 4+ inside two months against its own 3-night rule (pricelabs M4); confirm or revert to min 3 (row 10). P04 1-29 Mar is min 7 on every night (market ^ pull; for the min-stay owner).

## 4. PriceLabs refresh (t-pl-push-1811, day 42): P14 was never stuck; the open questions are the Vrbo P11 copy, P11's missing 28 Dec push and a drifting job

**Source:** pricelabs (waves, refresh rule, C1, morning wave).

| Item | Today | Reading |
|---|---|---|
| **P14 (correction)** | Pushed **28 Dec 06:59:09Z** (refresh 06:59:08Z), **14 s after yesterday's 06:58:55Z check time**; interval from 27 Dec 06:52:31Z 24h06m38s. Pushed again **29 Dec 07:00:53Z** (24h01m44s) | **Yesterday's "P14 stale 24h06m" (critical) was a timing artefact: late by minutes, not stuck.** Smoobu = PriceLabs on 60 of 60 open nights at £536. comp-central read P14 earlier today and still saw 28 Dec 06:59:09Z; **pricelabs (read 07:02Z) is used** |
| **Vrbo P11 copy** | last push 28 Dec 06:57:06Z, about **24h05m at 07:02Z** | over 24 h at the read; check its Sync status |
| **P11** | 29 Dec 06:51:27Z; previous value seen 27 Dec 07:30:06Z | **47h21m21s is an upper bound**: `last_date_pushed` keeps only the latest push, so whether P11 pushed on 28 Dec after 06:53Z is NOT CHECKED |
| Seven listings | P13 x2 / P12 last 28 Dec 07:55:03-07:55:14Z; P05 / P06 / P20 / SEG / EW13 08:15:52-08:16:21Z | not yet due at the read (cross 24 h at 07:55Z / 08:16Z); **re-read after 08:30Z** |
| Over 24 h by minutes (28 -> 29 Dec) | P14 24h06m38s, P03 24h07m09s, P08 24h07m36s, P07 24h07m49s, P10 24h07m50s, P01 24h07m52s, Vrbo P12 24h10m43s | the job runs 6-8 minutes later each day on these |
| Job start | EW19 06:31:54Z on 27 and 28 Dec, **06:23:53Z today**; order changed (EW19, P04, then P09 ahead of P08 / P07 / P10 / P01) | drifts |
| P02 Vrbo `_ca1c…` | last push 24 Feb 2026 | **308 days** (intentional block; t-p02-vrbo) |

- **Sync is clean:** 0 open nights with a gap over £2 on P12 (53), P11 (50), P13 3064856 (56), P05 (37), P14 (60), P06 (19), P20 (30), P04 (52). Unverifiable: 3090701, SEG, EW13, EW19 (no Smoobu column), P03 (Channex). **Equal is not current:** seven listings are selling on prices computed 28 Dec 07:55-08:16Z, and any sale since then is not in their PriceLabs occupancy (or OBA).
- **The P05 18-24 Apr sale is now registered** (28 Dec 08:15:51Z refresh): 18 Apr Check-In, 19-23 Apr Booked, ADR £476.46. That part of a-tidy is fixed.
- **Read coincidence (evidence, not a conclusion):** none of the auditor's calls touched P14, yet P14 pushed at 07:00:53Z. Other agents' call times are NOT CHECKED.
- **What to ask (row 8):**
  - **PriceLabs support:** "What is the scheduled refresh time of each listing? Why does the job drift (06:31:54Z on 27-28 Dec, 06:23:53Z on 29 Dec) and run 6-8 minutes later each day on P01 / P03 / P07 / P08 / P10 / P14? Did 3064196 push on 28 Dec? Why did 3547481, 3593000, 3166592 and 3288517 skip the 27 Dec job, and 2699998 / 3288517 the 26 Dec job? Are Sync Now / Refresh All logged anywhere we can read?"
  - **You:** state the rule: (a) a fixed nightly time, (b) every listing within 24 h, or (c) once per calendar day; and whether a booking or cancellation should trigger a push.

## 5. Engine moves overnight (not edits): the OBA at -20% is the common cause

**Source:** pricelabs H2 (open nights on both days, 30 Dec-26 Feb; no setting changed); comp-central `reason` (SEG 2-6 Jan, refresh 28 Dec 08:16:14Z; P11 3-14 Jan, refresh 29 Dec 06:51:26Z); comp-east `reason` (P04 12 Jan); market §2; occupancy (all Smoobu open nights to 30 Apr).

| Listing | Engine-only move (pricelabs) | Notable nights | `reason` / market | Check |
|---|---|---|---|---|
| **SEG** | **-£388 on 57 nights** (market: 55) | **2-11 Jan -£182** (404 -> 378, 289 -> 270, 286 -> 264, 272 -> 253, 284 -> 255 ...); 26 Feb £379 -> £305 | **seasonality -26/-27%, demand +1% to +50%, OBA -20%, DSO -5%**; the OBA step is what moved it (yesterday's level back-solves to about -14/-15%, estimate). **Against the market:** NW8 3-BR +4.0 / +5.7 / +13.7 / +6.3 / +3.3 vs STLY on 2-6 Jan | section 6; row 19 |
| **P11** | **-£150** | **3-14 Jan -£83** (3-7 Jan £741 -> £709; 8-9 Jan £322 -> £304; 10-14 Jan £719 -> £686); 27-28 Jan -£37 | **seasonality -28/-30%, demand -11% to +4%, OBA -20%, DSO -10%**; pre-OBA £182-£213 a night. With the market on 3-9 Jan (Camden -2.7 to -10.1 vs STLY); **against it on 12-13 Jan (Masters, +2.8 / +3.1)** | section 8 |
| **P05** | -£105 | mostly -£2 to -£5; 26 Feb £469 -> £418; 27 Jan £325 -> £358 (lead step; Your Price 325) | no `reason` pull; SJW January +2.3 | section 9 |
| **P04** | **-£84** | **4-12 Jan -£75** (-£7 to -£10 a night); 28 Jan -£7 | **12 Jan: OBA -20% on DSO -10%** (uncustomized £167 -> £118) | section 3 |
| P13 3064856 | -£24 | **12 Jan £157 -> £138** (uncustomized +£1); 27 Jan -£10; 26 Feb -£33 | SB 12 Jan **+11.8 vs STLY**; 3064856 12 Jan now under P25 (145.6) on the `price` field | section 10 |
| P13 3090701 | +£46 | 12 Jan £157 -> £167; February +£2 to +£6 | twins 3 Jan £139 vs £167 (gap £28; yesterday £32) | section 10 |
| P20 | -£14 | 16 Jan £303 -> £299; 7 Jan £204 -> £196; 27 Jan £217 -> £232 | CW 7 Jan -6.0 vs STLY | section 11 |
| EW19 / P06 / EW13 / P12 | +£13 / +£6 / +£5 / +£3 | P06 12 Jan £243 -> £206, 27 Jan £207 -> £244 | numbers only for P06 / P12 | - |
| P03 (blocked) | -£265 | blocked nights only | **correction to yesterday: P03's -£160 was on blocked nights too** (`user_price` -1 on all 60) | numbers only |

- **The pattern (pricelabs, comp-central; inference):** the same dates moved on most listings (12-13 Jan, 27-28 Jan, 26 Feb), which fits the lead-time buckets rolling one day (D+14 / D+29 / D+59) plus a market or seasonality refresh. The size on SEG, P11 and P04 is the OBA at -20%.
- **Unlogged cuts on sellable open nights today: about £751** (SEG -£388, P11 -£150, P05 -£105, P04 -£84, 3064856 -£24) against +£46 on 3090701 and small rises elsewhere. Yesterday about £440.
- **Reading:** the OBA is built on our own occupancy, not on our lead over the market. On P04 (booked 30% vs market 18%) it cuts a flat that is ahead of its market. On SEG and P11 (behind their markets) it reacts to a real shortfall, but the comps read fix-listing there, so price cuts do not address the cause. **The OBA -20% question goes to PriceLabs (row 19).**

## 6. Scott Ellis Gardens (3588993, unmapped): nothing sold into January; the Airbnb card is now below the stay that cancelled

**Source:** occupancy (SEG); channel §2; pricelabs H1-H2; comp-central SEG and call 2; market §1-§2, §4.

- **No sale and no cancellation since 26 Dec** (occupancy, channel, comp-central agree). **29 of 29 nights 2-30 Jan are open.** The 29 Dec-2 Jan Booking.com stay arrives today (still `modification of booking`, not cancelled).
- **Next 30 (29 Dec-27 Jan): 4/30 = 13.3%, £1,605.74** vs NW8 31% (window roll: 28 Dec booked left, -£393.60). Next 60 4/60 = 6.7%.
- **Price:** Reyhan's 2-30 Jan -5% min 3 is still live; the engine then cut **2-25 Jan £6,205 -> £6,027** (2-30 Jan £7,524 -> £7,337). Every open night is min 3. 2 Jan £378 (was £404), min 3.
- **Airbnb: 0.720 on all 10 test stays** (hidden 0.9 x the 20% Special offer; 4 search guests): 2-6 Jan £838.80 on £1,165; 3-7 Jan £750.24 on £1,042; **2-23 Jan (21 n) £3,818.16 on £5,303**; **3-24 Jan (21 n) £3,745.44 on £5,202 = £83.24 BELOW the cancelled 3-24 Jan stay's £3,828.68 room** (yesterday the 2-23 Jan card was £124.12 above it). Booking.com: NOT CHECKED (WAF); expected Standard 3-6 Jan £311 / £304 / £291 / £294 (channel).
- **Where we sit (comp-central):** NL 3-bed 2-25 Jan **all 24 nights between P25 and P50** (P25 sum £5,481, P50 sum £7,286). Own Airbnb cards: 2-5 Jan kept P50 / -6% (n 2); 3-7 Jan P0 / -10%; 3-24 Jan P0 / -35%; late January / February kept P0 (-22% to -41%). 0 reviews vs a kept median of 4.84 (36). **`recommend(0.17, 0.31)` -> fix-listing on every January and February stay, every set.**
- **market:** NW8 3-BR above STLY on 2-6 Jan (+4.0 to +13.7) and January +1.7 overall; SEG under P50 on every night 3-28 Jan.

**SEG January, one call (t-seg-cancel-2712 + a-reyhan-2812, conflict 3):**
- **Revert Reyhan's 27 Dec -5% to the DSO rows that stood before it.** Only the 12 Jan -4% is confirmed by a `reason` read; restoring the pre-save rows is **about +£79 list** (estimate). **If the DSO history cannot show the pre-save rows, remove the row (0%): £7,337 -> about £7,723, +£386 list** (exact arithmetic, comp-central / market). Reason: fix-listing supports no move either way, and the -5% is a move; it now prices the 21-night Airbnb card under what the cancelled guest had agreed to pay.
- **No further cut; no new or deeper offer; keep the existing 20% Special offer.** 2 Jan stays at min 3 (it sells as 2-5 Jan, kept P50).
- **Ask PriceLabs why the OBA stepped to -20% overnight with no booking** (row 19). Leave the SEG OBA setting itself as is until that answer: SEG is 18 points behind NW8.
- **Cancellation fee or payout on the 3-24 Jan stay: NOT CHECKED** (Booking.com extranet).
- **Re-read 30 Dec. If 3-9 Jan is still unsold, the case is visibility (first review after the New Year stay checks out 2 Jan; Booking.com and Airbnb ranking), not price** (comp-central).
- Cleaning on the Airbnb cards is still £165 vs £150 (t-seg-fee-1312, day 17).

## 7. P12 Mile End (handback, day 26) and P06 Marylebone (reopening, day 21): both still undecided (CRITICAL)

**P12** (occupancy; comp-east; pricelabs H1)
- **Policy:** last night 13 Dec. Day 26, undecided. **No PriceLabs action since 26 Dec** (base 299 / min 100 unchanged; last DSO save 25 Dec 12:25:38Z).
- **Still on sale:** Airbnb 1414703602412646285 (4.27 from 15) returned on **11 of 21 stays**; 10-13 Jan card £453.63 on £593 (0.765). Tonight is booked (Booking.com 28 Dec-6 Jan, made 3 Dec).
- **Open inventory: 53 nights 30 Dec-27 Feb, £10,828** (pricelabs; comp-east); 6-27 Jan 22 n, £4,282 (occupancy).

| View | Next 30 (29 Dec-27 Jan) | Next 60 | Pace 30 vs STLY |
|---|---|---|---|
| **Handback-aware (policy, KPI totals)** | **no inventory** | no inventory | n/a |
| **Continuing** | **8/30 = 26.7%, £1,647.17** | 8/60 = 13.3% | **-9 n / -£949.21 / -36.6%** (was -34.5%: window roll) |

- **Decision (row 4):** **(A) Handed back:** revert Reyhan's P12 saves (24 Dec 2-9 Jan -10%; 25 Dec 10-14 Jan -10%) and close P12 everywhere except the booked 28 Dec-6 Jan (Smoobu "Blocked channel" on 2699998; Airbnb and Booking.com calendars; PriceLabs 2699998 and `_386e…` > Sync off). **(B) Continuing:** update `policy.json handbacks.P12`, then row 23 (comp-east: 6-9 Jan 0% +£90, 10-14 Jan -5% +£53; hold from 15 Jan; `recommend` 30 d raise +5%, 60 d fix-listing).

**P06** (pricelabs H1, M2; comp-central call 3; occupancy)
- The Smoobu "Blocked channel" record still starts 31 Jan 2027; policy lists P06 as blocked with no date. **Day 21, unconfirmed.**
- Reyhan's 27 Dec -2% min 3 on 4-10 and 21-30 Jan still live. **19 open nights £4,398** (+£6, engine); **10 Jan on the £200 floor** (1 of 19, 5.3%). 12 Jan £243 -> £206 and 27 Jan £207 -> £244 (engine).
- Comps (numbers only): own cards kept P11-P40 (-7% to -31%), wider P24-P45; **NL 2-bed 12 of 19 open nights under P25**; `recommend` reads raise +10% on every open January stay. Next 30 **14/30 = 46.7%** vs 37%.
- Unsellable arrivals: 11-12 Jan (min 3, £205 / £206) and 29-30 Jan (£244 / £241) before the 31 Jan block. Numbers only.
- kpi_pack paid-vs-price -36% (£171 vs £267 on 12 nights): the reopened-night stays sold on the £200-floor era and through Booking.com stacking (carried); numbers only.
- **Decision (row 5):** **(A) Confirm the reopening:** record that P06 is blocked from 31 Jan 2027 only; state a guest-paid floor (the £200 Smoobu floor sold at £128.86 room on Booking.com on 13-21 Jan, carried); say whether OBA ("Aggressive") and Booking Recency act on these nights; confirm or revert Reyhan's -2%; answer the Visibility Booster question on 13-21 Jan (18.0% of room plus cleaning, carried). **(B) Revert:** re-block the unsold 4-12 and 21-30 Jan in Smoobu. No P06 price is proposed (policy).

## 8. P11 Camden: still -10% on 3-14 Jan, and the OBA took another £83; back to -5%

**Source:** occupancy (P11); comp-central P11 and call 4; market §2-§4; pricelabs H1-H2.

- **Forward:** next 30 **5/30 = 16.7%** vs market 32% (Soft; window roll: 28 Dec booked left). Next 60 11/60 = 18.3%. **Pace 30: -20 n / -£2,059.61 / -59.5%** (28 Dec -54.4%; our 28 Dec £280.61 and STLY £229.60 both left; STLY incomplete). Pace 90 -51.9%. No P11 booking since 21 Dec.
- **No P11 save since 25 Dec.** The -10% DSOs are still live and the engine cut **3-14 Jan £1,782 -> £1,699** (OBA -20%; section 5): 3-7 Jan **£709**, 8-9 Jan **£304**, 10-14 Jan **£686**. Five days at -10% with no sale.
- **3-14 Jan, one call per range (conflict 4): back to -5%:** 3-7 Jan £709 -> **about £748 (+£39)**; 8-9 Jan £304 -> **about £321 (+£17)**; 10-14 Jan £686 -> **about £726 (+£40)** (from the `reason` pre-DSO prices £787 / £338 / £764 x 0.95).
  - Evidence: comp-central `recommend` **fix-listing on every stay to 19 Feb, both sets** (list basis: 3-8 Jan P12 / -11% kept, 10-15 Jan P29 / -14%); **NL 2-bed 12 of 12 nights 3-14 Jan under P25** (£273 under the P25 sum). market: **Masters snooker, Alexandra Palace 10-17 Jan (verified): 12 Jan is again the largest missed-compression gap (£16.1)**; market asks 12-13 Jan 0% and 10 / 11 / 14 Jan -5% (+£54).
  - market's 0% on 12-13 Jan is **not taken**: fix-listing supports nothing above the pre-save -5%, and P11 is 15 points behind its market on the next 30. The Masters gap is why the revert is safe.
- **February: hold** (next 60 -8 points; fix-listing).
- **30-31 Jan (unsellable arrivals before the 1-7 Feb stay):** min 3 on a 2-night run (£218 / £175). **Set 30 Jan min 2 and 31 Jan min 1** (eighth day asked; a-reyhan-2112 / t-gapfill-2012).
- Gate: t-p11-block2029-2311 (Camden not handed back) is still unrecorded (row 27). Booking.com live NOT CHECKED (WAF).

## 9. P05 St John's Wood: January still at Reyhan's -15%; April sale now in PriceLabs; Valentine narrowed

**Source:** occupancy; pricelabs H1; comp-central calls 5-6; market §1-§4; channel §4.

- **Forward:** next 30 **14/29 = 48.3%** vs 36% (29 Dec still blocked; PriceLabs 53% counts the block). Next 60 23/59 = 39.0%. `quality_premium` **+0.096** (4.74 (43) vs 4.50 (17)). `recommend` **raise +19.6% on every January and February stay, capped at the +9.6% quality line** (comp-central).
- **18-24 Apr registered** at the 28 Dec 08:15:51Z refresh (ADR £476.46 x 6 = £2,858.76; `booked_price` £3,737; paid 0.765, unchanged; a-airbnb-rules). **24-28 Apr is open at 914 / 851 / 621 / 528 / 526 (Your Price 946 / 872 / 623 / 532 / 529), min 5 on 24-26 Apr and 7 on 27-28 Apr, 29 Apr booked: the only stay that can sell is exactly 24-29 Apr.** SJW 4-BR 22-25 Apr 31.7 / 46.8 / 43.2 / 25.3% (+20.1 / +32.2 / +27.7 / +11.7 vs STLY; London Marathon Double, verified). **Do not discount** (t-gapfill-2012).

**January (Reyhan's 27 Dec saves; a-reyhan-2812 / a-reyhan-2712 / a-reyhan-2012), one call per range (conflict 2; row 9):**

| Range | DSO today -> proposed | Price today -> proposed | £ list | Evidence |
|---|---|---|---|---|
| **4-7 Jan** | -15% -> **0%** | 316 / 305 / 303 / 305 (£1,229) -> about 372 / 359 / 356 / 359 (£1,446) | **+£217** | comp-central: 4-7 Jan card £301 = kept P0 / -16%; at 0% about -5% vs kept; market: under the 4-BR P25 on 4 / 6 / 7 Jan |
| **8-9 Jan** | -10% -> **0%** | 329 / 334 -> about 366 / 371 | **+£74** | comp-central: every 4-12 Jan stay kept P0 (-10% to -17%) |
| 21-23 Jan | -10% -> **-8%** | 400 / 401 / 410 -> about 409 / 410 / 419 | +£27 | comp-central: 21-24 Jan P33 / -2%; market's 22-23 Jan hold band includes -8% |
| **24 Jan** | -15% -> **-8%** | 349 -> about 378 | +£29 | market: SJW **-9.8** vs STLY (why not 0%) |
| **25-28 Jan** | -15% -> **0%** | 341 / 349 / 358 / 336 -> about 401 / 411 / 421 / 395 | **+£244** | comp-central 25-28 Jan P0 / -12%; market SJW +2.0 / +6.4 / +8.3 / +0.9 |
| 2-3 Feb | -8% -> **0%** | 355 / 357 -> about 386 / 388 | +£62 | comp-central 2-6 Feb kept P50 / -2% (n 2), wider P25 / -8% |
| **Total** | | | **about +£653 list** | every 0% card stays under the kept median (-2% to -5%) and inside the +9.6% line |

- The OBA "Aggressive" underneath (-15% on 4-9 Jan on 27 Dec's `reason`) stays in row 19.
- **Valentine (t-p05-valentine-2211, conflict 2; row 13):** **13-14 Feb -1% -> +10%** (425 / 401 -> about 472 / 446, **+£92**); **15 Feb -1% -> +3%** (399 -> about 415, +£16); **16 Feb: hold -1%**. comp-central supports +10% on the 13-16 Feb stay (kept P0 / -29% to -30%, n 2; wider P17-P33; NL 4 of 4 nights under P50), but **SJW fell 2.3-2.4 pts on 15-16 Feb overnight (15 Feb now +3.6, 16 Feb +0.1 vs STLY)**; 13 / 14 Feb stand at +17.2 / +10.6 (market). **P05 17-18 Feb +3% (t-feb-compression-2312) is withdrawn** (SJW +0.7 / -0.8).
- **Unsellable arrivals:** 11 Jan (min 2, 1 night to the check-in, £331), 27-28 Jan (min 3 on a 2-night run, £358 / £336), 5 Feb (min 2, £416) (row 20).
- kpi_pack paid-vs-price -3% (£355 vs £367 on 12 nights): inside noise; no new booking.

## 10. P13 Shepherd's Bush: the market picked up 5 points on 15-20 Jan; the twins are identical on 16 nights and on the Airbnb cards for 25-28 Jan

**Source:** comp-west P13; pricelabs H1-H2, M7; channel §6; occupancy; market §1-§4.
- **No P13 save since 27 Dec.** Next 30 **5/30 = 16.7%** (market 28%), Soft. Pace **-24.5%** (-6 n / -£409.95; was -19.3%: window roll; STLY incomplete). Next 60 5/60 = 8.3%.
- **Market (new):** Shepherd's Bush 2-BR **+5.0 to +5.1 pts on every night 15-20 Jan in one day**; January **+10.2 vs STLY**; 5-26 Jan +5.6 to +17.1 (17 Jan 27.1%, +17.1). The strongest forward market in the book.
- **Twins identical: 16 of 56 open nights** (13-27 Jan and 27 Feb; e.g. 15 Jan £164 / £164). The engine split 12 Jan (3064856 157 -> 138; 3090701 157 -> 167) and joined 27 Jan (both 166). **3090701's DSO rows are still an exact copy of 3064856's** (same values and `updated_at`: 26 Dec 19:56:12Z / 19:56:16Z on 8-9 and 15-31 Jan; 21 Dec 00:15-00:16Z on 3-7 and 10-14 Jan). **Airbnb now shows identical cards on both listings for 25-28 Jan: £548.79 (3 x £182.93)** (channel 06:59:03Z; yesterday £500 / £493). Policy warns Airbnb blocks identical twins as duplicates: **t-p13-parent-2712 is now visible to guests (row 15).**
- **comp-west (fix-listing on every priced stay; lead -11 points at 60 days):**
  - **3-12 Jan:** yesterday's engine cut held; twins £28-£29 apart (3064856 cheaper). 3090701 3-6 Jan P38 / -0.6%; 10-13 Jan P30 / -10.5% and P60 / +2.1%, 5-16% above their quality lines.
  - **15-18 Jan:** both £175.33 = **P25 / -9.9%** vs £194.50 (n 4), down from P0 / -25.7%, because one comp (£235.67) was not returned and another shows a -51% promotion (£361, "originally £751"); same-id median -14.3%. 16-19 Jan P20 / -16.1%.
  - **21-24 Jan:** 3064856 £179.33 = **P0 / -23.9%** vs £235.67 (n 7; same-id flat £245.00), 10.5% under its line.
  - 24-31 Jan P36-P57: hold.
- **Calls, one per date block, twins kept distinct (conflict 8; rows 14, 15):**
  - **3-12 Jan: hold the DSOs; read `reason` on 3064856 3-12 Jan first.** market's restore to about £145-£155 (+£105) is not taken: comp-west has 3064856 at P29-P30, 5-6% above its line, and the cause of the cut is not read (if it is the OBA or Booking Recency, the fix is row 19, not a DSO).
  - **15-20 Jan: 3064856 -8% -> 0%; 3090701 -8% -> -1%** (3064856 164 / 167 / 160 / 162 / 166 / 167 = £986 -> about £1,072, +£86). **comp-west's cut-back to -4% / -5% is not taken:** its median fell on n 4, on one comp not returned (which, with the market's +5 pts overnight, reads as a booking, not a price fall) and on a -51% promotion. At 0% the 15-18 Jan card is about £186, still about -4% under the n 4 median and above both quality lines, so inside the supported line-to-median range. **Stated override, reason: market pickup +5.0 to +5.1 on every night 15-20 Jan and +9.3 to +17.1 vs STLY.**
  - **21-24 Jan: 3064856 -8% -> 0%; 3090701 -8% -> -1%** (168 / 169 / 169 / 161 = £667 -> about £725, +£58). comp-west and market agree.
  - **13-14 Jan and 25-27 Jan: keep 3064856 at -8%, set 3090701 to -9%** (13 Jan 159 -> about 157; 25-27 Jan 162 / 164 / 166 -> about 160 / 162 / 164). **27 Feb: 3090701 -5% -> -6%** (219 -> about 217). These are the remaining identical nights after the 15-24 Jan split.
  - **24 Jan and 28-31 Jan: hold -8%** (P36-P57).
- **February (t-feb-compression-2312, row 18):** **14-15 Feb +5% on both twins** (3064856 183 / 182 -> about 192 / 191; 3090701 178 / 178 -> about 187 / 187; +£36; SB +4.5 / +7.0 vs STLY; England v France 14 Feb, verified); **20 Feb +3% on both** (188 -> about 194; 184 -> about 190; +£11; England v Italy; cleared the fortnight test today, so it is a small hedge only); **16 Feb: hold** (SB +2.7); **14 Mar dropped** (no longer passes the test). comp-west: 15-18 Feb at +5% is P56 / +3.6% to +5.4%, still supported.
- **Airbnb Monthly is still 25% on both listings** (ninth day on 3090701): 3-31 Jan **3064856 -£219.15, 3090701 -£232.70 vs policy 20%**; 4 Jan-1 Feb -£220.80 / -£232.75 (channel §6). One flat: about £219-£233 per 28-night stay; none on the books (row 16).
- **Reviews:** 3090701 4.46 (13), 3064856 4.21 (14); comp median 4.76 (17). **a-p13-base-0312: keep base 270** (nineteenth day). PriceLabs recommended base moved 250 -> 254 (3064856) and 254 -> 258 (3090701); still below 270, and 21-24 Jan sits at P0 at today's base.

## 11. P20, P01, P14, P02 / P03 / P07 / P09

**P20 Waterford Court** (occupancy; comp-east; comp-west; market §2, §4)
- **Forward: 18/30 = 60.0%** vs 27% (window roll; exactly on the Soft line: one more booked night leaving without replacement makes it Soft); next 60 30/60 = 50.0%. No P20 save or booking change since 27 Dec; overrides unchanged.
- kpi_pack paid-vs-price -20% (£182 vs £227 on 15 nights): the hidden Airbnb layers and the 22-28 Feb Booking.com stack (carried; rows 6, 28).
- Comp 789954794593691037 cut its January cards about 11% (3-6 Jan £325 -> £288), the main reason the comp-east 3-6 Jan median fell £276 -> £262.33.

| Ref | Item | Today | Evidence | Sized here |
|---|---|---|---|---|
| P20 | **3-5 Jan** | 215 / 214 / 204 (-10%) | comp-east 3-6 Jan card £211.67 = **P18** vs £262.33 (n 11); comp-west P20 / -22.1% vs £271.67 (n 10), 8.3% under the x0.85 line; market CW +10.0 / +4.6 / +7.1 vs STLY | **Row 12: -10% -> 0% (about 239 / 238 / 227, +£71)** |
| P20 | **6-7 Jan** | 202 / 196 (-10%) | comp-east 5-7 Jan card £230.50 = P29 vs £243.50; 0% would be about £256, over the median; comp-west 5-7 Jan at 0% P75 / +1.6%; market CW 7 Jan -6.0 | **Row 12: -10% -> -5% (about 213 / 207, +£22)** (conflict 5) |
| P20 | **16 Jan (orphan, min 1)** | **£299 (+50%)**; card £379 for 1 n | comp-east **market P80**; market £26 over P75 (£273) on a 16.1% night; comp-west P36 of a mostly unrated 1-night sample | **Row 12: +50% -> 0% (about £199); keep min 1** |
| P20 | 22-23 Jan | 238 / 241 (-8%) | not offered alone (min 3); comp-east 22-25 Jan P30 (inside) | hold |
| P20 | **24-27 Jan** | 216 / 221 / 219 / 232 (-8%) | comp-east 25-28 Jan card £232 = P50 vs £245.34; comp-west 24-27 Jan £217.33 = P22 / -5.1% (n 9), 11.7% over the line (weaker) | **Row 12: -8% -> -4% (+£39)** |
| P20 | 28-31 Jan | 0% | comp-east 3-night card at the median; comp-west P38 / -2.9% | hold |
| P20 | **7-17 Feb** | -2% min 4 | comp-east: 12-15 / 15-18 Feb all-in estimate **+5% to +8% over** comp medians £271-£276 (not purchasable at min 4); comp-west half term card estimate P56 / +13.8%, 19-21 Feb P40 / -0.1% | **Hold -2% (withdrawn today; conflict 5).** The binding issue is min 4 (row 33) |
| P20 | 18-21 Feb | min 3, 0% (Reyhan 27 Dec) | comp-east P36 / -2.5%; comp-west P40 / -0.1% | recognised |
| P20 | status | 5.0 (6) vs 4.705 (20); Airbnb capacity 6 (day 41); `recommend` raise +21.8% (x0.85 line kept: 6 reviews) | comp-east; comp-west | rows 24, 33, 35 |
| P01 | handed back | pushed 29 Dec 06:47:44Z with no save | policy | off the agenda |
| P14 | all nights | **Smoobu £536 = PriceLabs on 60 of 60 open nights** (comp-central: 61 of 61 to 27 Feb, min 3-5); 0% booked next 7 / 30 / 60 vs market 61 / 26 / 22%; 28 Dec and tonight unsold; only bookable searched stay 11-15 Jan = **kept P100 / +142%** (£221, n 9); **pushed 28 Dec 06:59:09Z and 29 Dec 07:00:53Z (not stuck)**; PriceLabs recommended base 531 (yesterday's report said 524; `listings.csv` 27-29 Dec all show 531) | occupancy; pricelabs; comp-central | **numbers only; confirm or revert the £536 minimum (a-reyhan-2312, row 7)** |
| P02 / P03 / P07 | blocked | P02 1-BR below P25 on 15 of 60 dates (31 Dec-10 Jan -27% to -31% vs P50); P03 below the 3-BR P25 on 57 of 60 (n 28, indicative); P07 1-BR band £146.50-£241.50 | intentional blocks | numbers only; **P02 Vrbo copy push on, last push 24 Feb 2026 (308 days)** (t-p02-vrbo) |
| P09 | handed back | 5.0 (5) vs 4.545 (25.5); comps 49956451 / 52679401 / 1501211872839579235 unpriced | numbers only | off the agenda (t-comps) |

## Eagle Wharf 13 / 19 (N1 7EH)

**Source:** occupancy; pricelabs H1; channel §5; market §1-§4; comp-central EW and call 1.

- **EW13 28 Dec did not sell.** It lapsed at min 2 (stored after the fact £235; it was £229 at 06:56Z yesterday), one night before the 29 Dec check-in, so it could not sell as set. The min 1 asked since 22 Dec (a-reyhan-2112, a-eaglewharf-0212) was never applied. **That part is now moot.**
- Next 30: **EW13 29/29 = 100%** (3 Jan blocked), **EW19 29/30 = 96.7%**: Compressed by class, both on long stays sold at 0.68, not short-stay demand (occupancy). **EW19's 52-night stay arrives 31 Dec (in 2 days); EW13's 35-night stay 4 Jan (in 6).**
- Market: N1 1-BR tonight 79.1% (-6.7 vs STLY); **February 20.2% (-12.0 vs STLY)**, still the weakest cell.

**Long stays: the 0.68 leak is unchanged** (channel §5): EW13 4 Jan-8 Feb **-£750.24 exact**; EW19 31 Dec-21 Feb **-£1,183.20 estimate**. Both payouts are fixed; the rule matters for the next long stay (t-ew-longstay-1812).

**EW13 3 Jan:** still a Smoobu "Blocked channel" record (created 27 Dec 10:15 (Smoobu)), still Blocked in PriceLabs (£266, min 1). Author NOT CHECKED. **Confirm the block is intended; no price ask.**

**February (conflict 7):** 8-22 Feb **£3,046** at Reyhan's -5%.
- comp-central: own cards 8-11 Feb kept P30 / -28%, wider P50 / -2% (n 98); 12-16 Feb P9 / -30%, wider P41 / -12%; half term 15-18 Feb P30 / -29%, wider P51 / +3%; 19-22 Feb P10 / -28%, wider P41 / -6%. NL 1-bed 8-28 Feb: 19 of 21 nights between P75 and P90. `recommend(0.68, 0.27)` raise +10%, which the 1-bed evidence does not carry. **Supported: undo the -5% on 8-22 Feb (+£160).** **23-28 Feb (priced for the first time):** 22-25 Feb wider P50 / +0%, 24-28 Feb P40 / -7%, 1-bed +20-28%: **hold the -5%.**
- market: recognise the -5% (N1 -11 to -16.5 vs STLY on 13-20 Feb; EW13 over P75 on every open night).
- **Call: 8-22 Feb -5% -> 0% (£3,046 -> about £3,206, +£160); 23-28 Feb: recognise the -5%.** The rule is the comp positioning (0% puts the cards at about the wider median); market's STLY weakness is why nothing above 0% is taken and why 23-28 Feb keeps the cut.

**EW19 30 Dec (tomorrow, the one-night gap before the 31 Dec long stay):** £338 min 1 (was £341); Airbnb card £243.36 room (0.720).
- comp-central: **hold** (observed card £394 incl. cleaning = kept -10% (£437, n 1), wider P83 / +41% (n 6), 1-bed £230 (n 3); cleaning-led card).
- market: **£65 over the N1 P75 (£273) with one day to go**; N1 78.0% but -7.4 vs STLY. Optional: about P75.
- **Call: hold £338, min 1** (the gap-fill rule is min 1 with the price unchanged, and the kept comparison is n 1). **Your call** if you want market's P75 (about £273) for the last day; not quantified. If unsold, it lapses tomorrow night.

**Recommended setup (rows 11, 22; a-reyhan-2112 / a-eaglewharf-0212, day 28)**

| # | Setting | Today | Proposed | Evidence |
|---|---|---|---|---|
| 1 | EW13 28 Dec | lapsed unsold at min 2 | **moot** | occupancy |
| 2 | EW13 3 Jan | blocked in Smoobu; PriceLabs £266 | **confirm the block; no price ask** | comp-central call 1 |
| 3 | EW13 8-22 Feb | -5% (Reyhan 27 Dec) | **0%** | comp-central kept P9-P30, wider P41-P51 |
| 4 | EW13 23-28 Feb | -5% | **hold (recognised)** | comp-central wider P40-P50, 1-bed +20-28%; market N1 below STLY |
| 5 | EW19 30 Dec | £338 min 1 | **hold** (your call: about £273) | comp-central hold; market £65 over P75 |
| 6 | Minimum price | 150 (Reyhan 16 Dec) | **165** on both (confirm or revert) | the lowest open EW night is above £165 |
| 7 | 20% Special offer | on (both) | **end on short stays (your call; visible discount)** | every short EW card 0.720 |
| 8 | Hidden Airbnb layers | 0.9 on short stays; extra 15% on 28+ night stays (0.68) | **remove** (row 6) | channel §4-§5 |
| 9 | Occupancy profile / recency | recency on; OBA; orphan factor | **recency off; Orphan factor off; OBA Market Driven** (row 19) | 26 Dec `reason` (carried) |
| 10 | Mapping | not in `id_map` / policy | 3593000 = P21, 3593001 = P22 (your call) | a-tidy |

## Base review

**`base_price` changed on no listing; min, max and sync did not change either** (`listings.csv` 28 vs 29 Dec; pricelabs). PriceLabs recommended bases moved only on P13 (3064856 250 -> 254; 3090701 254 -> 258).
- Base vs bedroom-matched P50 uses **today's `market.csv`** (market §1; P50 moved -£2 to +£2). The open-night average vs P50 is pricelabs M3 (30 Dec-28 Jan, on the 28 Dec P50).

| Ref | Base / PL rec (29 Dec) | Today's evidence | **Recommendation** |
|---|---|---|---|
| P01 | 253 / 253 | handed back (last night 20 Dec) | **Off the agenda** |
| P04 | **200 (your 220)** / 199 | next 30 30.0% vs 18%; **+14.9% vs 2-BR P50 £174**; open average £120.05, -31.4% vs P50; OBA -20% on January; **no Airbnb listing carries the price today** | **Confirm 200 and record, or revert to 220.** Fix the Airbnb listing first (rows 1-2); the levers are the DSOs and the OBA (rows 10, 19) |
| **P05** | **580** / 546 | next 30 48.3% vs 36%; q +0.096; **+3.2% vs 4-BR P50 £562**; open average £344.12, -38.5% vs P50 | **Hold 580 and record it** (a-reyhan-1312). The levers are Reyhan's -15% / -10% and the OBA (rows 9, 19) |
| P06 | 357 / 357 | reopening unconfirmed; **-14.6% vs P50 £418**; open average £230.18, -45.1% vs P50; 10 Jan on the floor | **Hold** (numbers only; the floor is part of a-p06-reopen-0912) |
| P09 | 176 / 176 | handed back | **Off the agenda** |
| P11 | 286 / 277 | 16.7% vs 32%; **-0.7% vs P50 £288**; open average £152.81, -46.8% vs P50; January `recommend` fix-listing | **Hold 286**; the rec 277 cut is not supported (fix-listing = no price move) |
| P12 | 299 / 290 | **+46.6% vs 2-BR P50 £204**; continuing 26.7% vs 32%; open average £195.09 (-5.3%) | **Hold; handback decision first** |
| **P13** | **270** / 254 (3064856), 258 (3090701) | 16.7% vs 28%; **+26.2% vs P50 £214**; open average £154.69 / £165.46, -27.4% / -22.3%; 21-24 Jan P0 | **Keep 270 and record it (nineteenth day). The rec rose 4 points; a cut to it is not supported** |
| P14 | **565 / min 536** / rec **531** | 0% vs 26%; 60 of 60 at the minimum (special setup). **Correction: yesterday's table gave rec 524; `listings.csv` 27-29 Dec shows 531** | **Numbers only** |
| P20 | 330 (your 350) / 335 | 60.0% vs 27%; **+32.5% vs P50 £249**; open average £224.85, -10.4% vs P50 | **Conflict: confirm 350 or record 330.** The levers are the DSOs and the OBA (rows 12, 19) |
| Scott Ellis | 450 / 450 | **+15.7% vs 3-BR P50 £389**; next 30 **13.3% vs 31%**; all 24 open nights 2-25 Jan between P25 and P50; comps fix-listing | **Hold 450; record it.** No base cut (section 6) |
| Eagle Wharf 13 | 295 / 301 | +69.5% vs 1-BR P50 £174; next 30 100% (long stay); 0 reviews | **Hold 295; floor back to 165** |
| Eagle Wharf 19 | 295 / 307 | +69.5% vs P50 £174; next 30 96.7% (long stay) | **Hold 295; floor back to 165** |

## Conflicts resolved between sections

1. **P04: which nights to block on 1455.** comp-east: block 2-4 Jan and 14-20 Jan. channel / yesterday: 2-4 Jan and 15-18 Jan. **Call: 2-4 and 15-18 Jan today** (nights 2, 3, 15, 16, 17): that closes every listed 1455 stay that overlaps a booked night; 14 and 18-19 Jan are open in Smoobu and fall under the standing "block on 1455 whatever sells on Booking.com" rule (section 3). comp-east's P04 price calls are adopted (4-14 + 18 Jan 0% +£155; **19-31 Jan -5% +£91, revised today**; 1-17 Feb -2% +£77; 18-20 Feb +5% +£52; market agrees on 18-20 Feb). Booking.com only while 1657 is gone.
2. **P05 January and Valentine (one call per range).** comp-central: 4-7 Jan 0% (+£217), 8-9 Jan 0% (+£74), 24-28 Jan 0% (+£306), 21-23 Jan -8% (+£27), 2-3 Feb 0% (+£62) = +£686. market: 4 / 6 / 7 and 25-28 Jan 0% (+£407); hold 5 and 22-24 Jan.
   - **4-9 Jan -> 0% including 5 Jan (+£291).** market's hold on 5 Jan rests on SJW -8.9 vs STLY, but comp-central has every 4-12 Jan stay at kept P0 and market's own table has P05 under the 4-BR P25 on the neighbouring nights. The sizing rule is the comp positioning; 0% on 5 Jan stays inside the +9.6% line.
   - **24 Jan -15% -> -8% (+£29); 25-28 Jan -15% -> 0% (+£244, market's sizing).** 24 Jan takes market's hold (SJW -9.8) back to the -8% accepted earlier; comp-central's 0% on 24 Jan is not taken for that reason.
   - **21-23 Jan -10% -> -8% (+£27):** comp-central; market's hold band includes -8%. **22-23 Jan market hold:** -8% is the hold-compatible step.
   - **2-3 Feb -8% -> 0% (+£62):** comp-central; market makes no contrary call.
   - **Total about +£653 list (row 9).**
   - **Valentine:** comp-central 13-16 Feb +10% (+£181) vs market 13-14 Feb +10%, 15 Feb +3% (+£108), withdraw 16-18 Feb. **Call: market's narrower set (+£108; row 13).** The comp evidence is a 4-night stay at kept n 2; the per-night demand fell overnight on 15-16 Feb (SJW -2.3 / -2.4 pts, now +3.6 / +0.1 vs STLY). P05 17-18 Feb +3% is withdrawn.
3. **SEG (one call).** comp-central: hold; confirm or revert the -5% (full removal +£386; pre-save DSOs about +£79, estimate). market: revert to 0% (+£386) and ask PriceLabs why the engine cut. **Call: revert to the pre-save DSO rows (+£79 est.); if the history cannot show them, remove the row (0%, +£386). Add nothing; keep the offer; ask PriceLabs about the OBA -20% (row 19), leaving the SEG OBA setting as is meanwhile.** fix-listing supports no move either way; the -5% was a move, and it now prices the 3-24 Jan card £83.24 under the cancelled stay.
4. **P11 3-14 Jan.** comp-central: 3-7 and 10-14 Jan -10% -> -5% (+£39 / +£40); 8-9 Jan confirm or revert (+£17); February hold. market: 12-13 Jan -> 0%, 10 / 11 / 14 Jan -> -5% (+£54). **Call: -5% on all three ranges including 8-9 Jan (+£96 list); February hold (row 17).** Fix-listing on every January stay supports the pre-save -5%, not a raise past it; the Masters compression (12 Jan £16.1 gap) is why the revert is safe, and P11 is 15 points behind its market, which is why 0% is not.
5. **P20 (one 16 Jan call).** comp-west: 3-7 Jan 0% (EV £55), 24-27 Jan -4% (weaker, EV £15), 16 Jan hold +50%, February hold. comp-east: 3-5 Jan 0% (+£70), 6-7 Jan -5% (+£22), 16 Jan 0% min 1 (room £299 = market P80), 24-27 Jan -4% (+£39), 7-17 Feb 0% (+£53). market: 3-6 Jan 0% (+£93), hold 7 Jan, 16 Jan 0% (about £199).
   - **16 Jan: +50% -> 0% (about £199), min 1 kept.** The gap-fill rule is min 1 with the price unchanged; £299 is market P80 (comp-east) and £26 over P75 on a 16.1% night (market). comp-west's P36 rests on a 1-night sample it calls mostly new or unrated.
   - **3-5 Jan 0% (+£71); 6-7 Jan -5% (+£22).** All three take 0% on 3-5 Jan. On 6-7 Jan both comp sets put a 0% 5-7 Jan card over the median (comp-east about £256 vs £243.50; comp-west P75 / +1.6%), and market holds 7 Jan (CW -6.0); -5% sits inside the supported range.
   - **24-27 Jan -8% -> -4% (+£39):** both comp sections keep it (comp-west calls it weaker).
   - **7-17 Feb: hold -2% (comp-west; withdrawn today).** comp-east's own estimate puts 12-15 / 15-18 Feb all-in +5% to +8% over the comp medians, and comp-west has the half-term card at P56 / +13.8%: at or above the median, outside the supported range for a further rise. The binding problem is min 4 (row 33).
6. **P13 (twins distinct, one call per block).** comp-west: 15-20 Jan -4% / -5% (cut back), 21-24 Jan 0% / -1%, 3-12 Jan hold, EV £16. market: 3064856 3-11 Jan back to about £145-£155 (+£105); 15-24 Jan 0% / -1% (+£144 / +£126).
   - **3-12 Jan: hold, read `reason` first** (comp-west: 3064856 P29-P30, 5-6% above its line).
   - **15-20 Jan: 0% / -1% (market), stated override of comp-west's -4% / -5%:** comp-west's median fell on n 4, on a comp not returned and on a -51% promotion, while the market picked up +5.0 to +5.1 on every one of those nights; at 0% the card is still about 4% under the median and above both lines.
   - **21-24 Jan: 0% / -1%** (both agree).
   - **13-14, 25-27 Jan and 27 Feb: 3090701 one point lower** (the remaining identical nights).
   - **February: market's 14-15 Feb +5% and 20 Feb +3%; 16 Feb hold; 14 Mar dropped.** comp-west's 15-16 Feb reading is compatible (P56).
7. **EW13 (one call).** comp-central: 8-22 Feb undo -5% (+£160); 23-28 Feb hold -5%; 3 Jan confirm the block. market: recognise the February -5% (N1 -11 to -16.5 vs STLY). **Call: 8-22 Feb 0% (+£160); 23-28 Feb recognise; 3 Jan confirm, no price ask (rows 11, 22).** The rule is the comp positioning; market's STLY reading is why nothing above 0% is taken.
8. **EW19 30 Dec.** comp-central hold (n 1 kept, cleaning-led); market about P75. **Call: hold, min 1; P75 is your call** (Eagle Wharf section).
9. **P12 continuing.** comp-east: 6-9 Jan 0% (+£90), 10-14 Jan -5% (+£53), hold from 15 Jan. Handback-aware: nothing. **Handback-aware: nothing; if you confirm P12 continues, comp-east's list applies (row 23).**
10. **P14 push.** comp-central (read earlier) still saw 28 Dec 06:59:09Z and called it over 24 h; pricelabs (read 07:02Z) saw the 07:00:53Z push. **pricelabs is used.** The shared brief's "about 3 minutes" after yesterday's check is 14 s against the 06:58:55Z timestamp (pricelabs); the exact time of yesterday's read is NOT CHECKED.
11. **Engine totals.** pricelabs H2 (30 Dec-26 Feb overlap, open both days): SEG -£388 on 57 nights, P11 -£150; market: SEG -£388 on 55; occupancy (all Smoobu open nights 29 Dec-30 Apr): SEG -£723, P11 -£139, P05 -£446, P04 -£141. **All right on their bases;** section 5 uses pricelabs.
12. **P13 identical nights.** pricelabs / comp-west: 16 of 56 open nights at the same PriceLabs price (13-27 Jan, 27 Feb); channel: 17 open nights in Smoobu (13-27 Jan, 27-28 Feb; Smoobu range reaches 28 Feb). **Same fact, different window end.**
13. **`reservations.csv` row count.** occupancy 724 -> 723 data rows; comp-west 725 -> 724 lines (header included). Same diff.

## Executive summary

1. **Barking is still exposed, and the 2 Jan nights belong to the guest in the flat now (critical).**
   - The synced Airbnb 1657 is gone for a second day (HTTP 410; 0 of 158 searches across channel and comp-east). The unsynced 1455 still sells booked 2-3 Jan and 15-17 Jan at the same totals for an eighth day.
   - **New today:** booked 2-3 Jan are the last two nights of the in-house 27 Dec-4 Jan stay. A 1455 sale over 2 Jan would put two parties in the flat on 2 Jan, 4 days away.
   - **Today: block 2-4 and 15-18 Jan on 1455; find out why 1657 is gone and that its two stays are intact; relist it if that was a mistake; then unlist 1455 or map it to 3562176.**
2. **Nothing sold, nothing was saved, and the engine cut about £751 off sellable open nights.** The `reason` reads show the occupancy-based adjustment (OBA) at -20% on SEG, P11 and P04. Ask PriceLabs what moved it; set OBA Market Driven on P05, P20 and P04, which are ahead of their markets.
3. **Scott Ellis: still nothing sold into January (13.3% vs NW8 31%), and the Airbnb 3-24 Jan card is now £83.24 below the stay that cancelled.** Revert Reyhan's -5% to the pre-save rows, keep the 20% offer, add nothing, read the cancellation fee; the comps say visibility, not price.
4. **Reyhan's 27 Dec saves are all still live; confirm or revert under a-reyhan-2812:** P05 January back to 0% / -8% (**+£653 list, EV £243**), EW13 8-22 Feb 0% (+£160), P20 16 Jan 0% with min 1, SEG as above. Recognised: P05 11-25 Feb -1%, P20 18-21 Feb min 3, EW13 23-28 Feb -5%.
5. **Shepherd's Bush demand jumped +5 points on 15-20 Jan overnight (January +10.2 vs STLY), and our twins are now identical on the Airbnb cards for 25-28 Jan.** Take 15-24 Jan to 0% / -1%, give 3090701 its own DSO rows, and set both Monthly discounts to 20% (ninth day).
6. **Decisions still open:** P12 handback (day 26), P06 reopening (day 21), the Airbnb hidden layers (day 61, £7,786.48 confirmed).
7. **Correction:** yesterday's "P14 stale" critical was a timing artefact; P14 pushed 14 s after the check and again today. The refresh question is now the drifting job, the Vrbo P11 copy and whether P11 pushed on 28 Dec.

**Last 30 nights (29 Nov-28 Dec, 14 units with Smoobu history):** occupancy **33.3%**, ADR **£236.39**, RevPAR **£78.80**, revenue **£33,095.22**, **140 nights** (kpi_pack `portfolio_last30`; 28 Dec: 141 / £32,824.90 / 33.6% / £232.80 / £78.15).
- **Reconciliation (occupancy): window roll only.**
  - **28 Nov out: 8 n / £1,768.21** (P01 £152.13, P04 £150.99, P05 £621.47, P06 £201.96, P11 £179.58, P12 £217.80, P13 £70.02, P20 £174.27).
  - **28 Dec in: 7 n / £2,038.54** (P04 £134.59, P05 £646.85, P06 £260.62, P11 £280.61, P12 £205.90, P13 £252.29, P20 £257.68).
  - 141 - 8 + 7 = 140; £32,824.90 - £1,768.21 + £2,038.54 = £33,095.23 (pack £33,095.22, 1p rounding).
  - Lapsed unsold 28 Dec: P14 £536; unmapped EW13 £235 (stored after the fact).
- **Last 365 (29 Dec 2025-28 Dec 2026): 2,329 n, £442,105.60**, occupancy 49.1%, ADR £189.83, RevPAR £93.17 (28 Dec: 2,326 / £441,002.22 / 49.0% / £189.60 / £92.94).
  - 28 Dec 2025 out: 3 n / £800.58 (P11 £229.60, P12 £366.98, P13 £204.00). 28 Dec 2026 in (excl. P04, null in the pack): 6 n / £1,903.95.
  - 2,326 - 3 + 6 = 2,329; £441,002.22 - £800.58 + £1,903.95 = £442,105.59 (pack £442,105.60, 1p).

**Next 30 (29 Dec-27 Jan), handback-aware: 65/209 = 31.1%, £14,756.90; ADR £227.03, RevPAR £70.61** (28 Dec: 71/209 = 34.0%, £16,589.55).
- 71 - 6 (28 Dec booked rolled out) = 65; 209 - 7 + 7 = 209; £16,589.55 - £1,832.64 = £14,756.91 (computed £14,756.90, 1p). Pure window roll.
- **Continuing: 73/239 = 30.5%, £16,404.07** (28 Dec 80/239 = 33.5%).

**Next 60 (29 Dec-26 Feb), handback-aware: 92/392 = 23.5%, £20,246.92; ADR £220.08, RevPAR £51.65** (28 Dec: 97/393 = 24.7%).
- 97 - 6 + 1 (P20 26 Feb, part of the 22-28 Feb stay) = 92; 393 - 7 + 6 = 392; £21,905.03 - £1,832.64 + £174.53 = £20,246.92.
- **Continuing: 100/452 = 22.1%, £21,894.09** (28 Dec 106/453 = 23.4%).
- **Unmapped, not in these totals:** Scott Ellis next 30 4/30 = 13.3% (£1,605.74); EW13 29/29 = 100%; EW19 29/30 = 96.7%.

**Pickup since 28 Dec: 0 bookings / 0 n / £0, mapped and unmapped; no cancellation.** `total_gbp` is room only; cleaning is on top.
- **7 days (made 23-29 Dec, mapped): 6 bookings / 37 n / £9,911.56** (same as 28 Dec; no booking was made on 22 Dec, so nothing dropped out): P04 1 / 3 / £286.87; **P05 2 / 15 / £6,677.91**; P06 1 / 8 / £1,030.88; **P20 2 / 11 / £1,915.90**. No mapped cancellation in the window. Unmapped SEG 1 / 4 / £1,605.74 gross, -£2,222.94 net of the 3-24 Jan cancellation.
- **Pace (kpi_pack):** **P11 pace_30 -20 n / -£2,059.61 / -59.5%** (was -54.4%); **P13 -6 n / -£409.95 / -24.5%** (was -19.3%); P12 continuing -9 n / -£949.21 / -36.6% (was -34.5%). **Roll only.** No STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.

## What changed since 28 Dec

### 18 Oct base rises (P01, P05, P06, P09, P11, P12): unchanged

**Method (unchanged, occupancy):** stays made from 19 Oct, minus stays cancelled after 18 Oct 20:33; room `total_gbp` from `data/snapshots/2026-12-29/reservations.csv`, joined to the 29 Dec Smoobu pull; cumulative; handback-aware counts only nights up to each unit's policy handback date.

| Group | Net since the rise (29 Dec) | 28 Dec |
|---|---|---|
| **Raised group, continuing** | **+111 n / +£28,335.24** | same |
| **Raised group, handback-aware** | **+101 n / +£26,293.14** | same |
| Raised, like-for-like, handback-aware (excl. the P06 reopened-night stays, 42 n / £8,986.55) | **+59 n / +£17,306.59** | same |
| Raised, like-for-like, continuing | **+69 n / +£19,348.69** | same |
| Unraised (P02, P08, P10, P14, P20) | **+81 n / +£14,615.47** (P20 +72 / +£13,413.87, P08 +9 / +£1,201.60) | same |
| P04 (comparison) | +63 n / +£7,725.28 | same |
| P13 (comparison) | +31 n / +£4,992.51 | same |
| **Change since 28 Dec** | **none: nothing was booked or cancelled in any group** | - |

| Ref | Net since 18 Oct (29 Dec) | Change vs 28 Dec |
|---|---|---|
| P01 | 0 / £0 | none; handed back after 20 Dec |
| P05 | +42 / +£15,258.86 | none |
| P06 | +48 / +£10,332.32 (like-for-like +6 / +£1,345.77) | none |
| P09 | -3 / -£244.70 | none (handed back) |
| P11 | +3 / -£693.08 | none |
| P12 | continuing +21 / +£3,681.84; handback-aware +11 / +£1,639.74 | none |

- **Reading: hold the bases.** No new evidence today; the raised-group gain still sits mostly on P05 and on reopened P06 nights, and P11's net £ is still negative.
- **Context only (occupancy; 72-day windows by `booked_on`, current status):** raised group made 47 bookings / 219 n / £49,924.05 on 19 Oct-29 Dec (33 / 160 n / £37,366.48 still confirmed), vs 97 / 559 n / £118,860.98 on 8 Aug-18 Oct (74 / 416 n / £91,486.49; 8 Aug entered today, +2 bookings / +24 n / +£2,867.90). Unraised 19 / 93 n / £16,887.23 vs 26 / 194 n / £24,941.62. Not handback-aware and different stay seasons, so this does not isolate the price rise.

### Per property
| Ref | Change since 28 Dec |
|---|---|
| P01 | Handed back; pushed 29 Dec 06:47:44Z with no save |
| P02 | Intentional block; push 29 Dec 00:07:47Z (23h55m08s); Vrbo copy last push 24 Feb 2026 (308 days) |
| P03 | Intentional block; Channex push 05:06:52Z (24h07m09s, no save); engine -£265 on blocked nights (yesterday's -£160 was also blocked nights); below the 3-BR P25 on 57 of 60 dates |
| P04 | **1657 still HTTP 410 (day 2); 1455 still on sale over booked 2-3 and 15-17 Jan (day 60); 2-3 Jan are the in-house stay's last nights**; engine -£84 (OBA -20%); next 30 30.0% (roll) |
| P05 | No sale, no save; **18-24 Apr now registered in PriceLabs**; Reyhan's -15% / -8% still live (4-7 Jan £1,229); engine -£105; next 30 48.3% |
| P06 | No save; -2% rows live; 19 open nights £4,398; 10 Jan on the £200 floor; next 30 46.7% |
| P07 | Intentional block; pushed 29 Dec 06:47:34Z; numbers only |
| P08 | Handed back; pushed 29 Dec 06:45:59Z |
| P09 | Handed back; pushed 29 Dec 06:33:58Z; three comps unpriced |
| P10 | Handed back; pushed 29 Dec 06:47:39Z |
| P11 | No save; **engine 3-14 Jan -£83 (OBA -20%)**, now £1,699 at -10%; 30-31 Jan still min 3; next 30 16.7%, pace -59.5%; no 28 Dec push seen (upper bound 47h21m) |
| P12 | Day 26; no PriceLabs action; 53 open nights £10,828 to 27 Feb; continuing 26.7% |
| P13 | No save; **SB +5 pts overnight on 15-20 Jan**; twins identical on 16 nights (13-27 Jan + 27 Feb) and **identical Airbnb cards on 25-28 Jan**; 3064856 12 Jan £157 -> £138; Monthly 25% on both (ninth day); pace -24.5% |
| P14 | Smoobu £536 on every open night; **pushed 28 Dec 06:59:09Z and 29 Dec 07:00:53Z (yesterday's stale reading corrected)**; 28 Dec and tonight unsold |
| P15 | Not connected (t-unmapped); comp 1528442618668335413 unpriced |
| P16 | Not connected (t-unmapped); NOT CHECKED |
| P17 | Not connected (t-unmapped); reference kept medians £142-£236 |
| P18 | Not connected (t-unmapped); NOT CHECKED |
| P19 | Not connected (t-unmapped); NOT CHECKED |
| P20 | No sale, no save; engine -£14 (16 Jan £303 -> £299); next 30 **60.0%** (on the Soft line); 19-26 Dec record touched 29 Dec 04:37:05 (Smoobu) with no field change |
| Scott Ellis | No sale into 2-30 Jan; **engine -£388 (OBA -20%)**; **3-24 Jan Airbnb card £83.24 below the cancelled stay**; New Year Booking.com stay arrives today; next 30 13.3% |
| Eagle Wharf 13 | **28 Dec lapsed unsold** (£235 stored, min 2); 29 Dec-3 Jan stay arrives today; 3 Jan still blocked; next 30 100% |
| Eagle Wharf 19 | 30 Dec £338 min 1 (market: £65 over P75); 52-night stay arrives 31 Dec; next 30 96.7% |

### Open plan items: status today
| Item | Status 29 Dec (evidence) |
|---|---|
| t-p04-doublebook | **Not fixed, day 60:** 1455 on sale over booked 2-3 Jan and 15-17 Jan, identical totals for an eighth day; **2-3 Jan are the in-house stay's last nights** |
| t-p04-1657gone-2812 | **Not fixed, day 2:** HTTP 410 four times across two sections; 0 of 158 searches; no relist nearby; cause and the two stays NOT CHECKED |
| a-p12-handback-0412 | **Day 26, undecided;** 53 open nights £10,828 |
| a-p06-reopen-0912 | **Day 21, unconfirmed;** -2% rows live; 10 Jan at the floor |
| t-seg-cancel-2712 | **No sale into 2-30 Jan; -5% still live; engine -£187 more; 3-24 Jan card £83.24 below the cancelled stay;** fee / payout NOT CHECKED |
| a-airbnb-rules | **Day 61;** ledger unchanged £7,786.48 / £10,385.34; 15 of 16; no breakdown read |
| a-reyhan-2812 | **All 27 Dec saves still live;** EW13 27-28 Dec part moot (lapsed) |
| a-reyhan-2712 | P13 26 Dec -8% rows (copied to the twin) still live; P05 parts superseded by a-reyhan-2812 |
| a-reyhan-2312 | P11 3-14 Jan -10% still live; P14 £536 confirmation yours; login question open |
| a-reyhan-2112 / a-eaglewharf-0212 | **EW13 28 Dec part moot (lapsed unsold, eighth day asked); 3 Jan moot while blocked;** remaining: P11 30-31 Jan min stay, EW floor / offer / mapping (day 28) |
| a-p20-dec-0212 / a-reyhan-1912 / a-reyhan-2011 | 3-7 Jan -10% still live (re-sized: 3-5 Jan 0%, 6-7 Jan -5%); 16 Jan +50% still live; **7-17 Feb -2% recognised today (hold)** |
| a-reyhan-2012 / a-reyhan-1612 | **Not reverted;** P13 15-18 Jan now P25 (was P0 for twelve days) on a comp-median fall |
| a-discount-cut | **No cut removed; no new cut** |
| t-pl-push-1811 | **Day 42: P14 corrected (not stuck); Vrbo P11 copy about 24h05m; P11 28 Dec push NOT CHECKED; job drifting** |
| t-pl-1819dec-0412 | OBA still "Aggressive" on P05 and P20; **new: OBA -20% on SEG, P11 and P04 in the `reason` reads**; about £751 unlogged engine cuts overnight |
| t-p13-monthly25-0512 | **Unchanged: 25% on both** (ninth day on 3090701) |
| t-p13-parent-2712 | **Not done;** 16 identical nights; **now identical Airbnb cards on 25-28 Jan** |
| t-feb-compression-2312 | **Not applied (seventh day); re-scoped today:** P13 14-15 Feb +5% / 20 Feb +3%; P05 17-18 Feb withdrawn; 14 Mar dropped |
| t-gapfill-2012 | EW13 28 Dec lapsed (moot); P20 7 / 30 Jan, 20-21 Feb; P11 30-31 Jan; P05 11 / 27-28 Jan / 5 Feb still unsellable; P05 24-29 Apr is the only sellable stay there |
| a-tidy | **P05 18-24 Apr now in PriceLabs (fixed);** new: P20 19-26 Dec Smoobu touch with no field change; P14 rec base 531 (report correction); block authors NOT CHECKED; SEG / EW not in `id_map` |

- **Closed today: 0.** No open item is fully fixed or moot on today's data. Parts that became moot are recorded inside their items (EW13 28 Dec in a-reyhan-2112 / a-eaglewharf-0212 / a-reyhan-2812 / t-gapfill-2012; P14 "stale" in t-pl-push-1811; P05 April registration in a-tidy).
- **New today: 0.** Every new fact belongs to an open item: the OBA -20% to **t-pl-1819dec-0412**; the 2 Jan in-house collision to **t-p04-doublebook**; the SEG card below the cancelled stay to **t-seg-cancel-2712**; the identical Airbnb cards to **t-p13-parent-2712**; the P14 correction and the Vrbo P11 copy to **t-pl-push-1811**. No done, dismissed or dropped id was reused.
- **Open: 66** (66 - 0 + 0).

## Actions - 2026-12-29

**Ranking (same rule as yesterday):** critical decisions and today's time-bound items come first (the P04 double-booking exposure and the missing listing, Scott Ellis, P12, P06, the hidden layers, Reyhan's saves, the push job). The rest follow by expected monthly £, then questions.

**Expected effect** = £ change on open nights x the observed channel factor x the flat's booked share (Smoobu 29 Dec, handback-aware). These are upper bounds; elasticity is not measured. Formula and figures: `/tmp/claude-0/s/091863761857/scratchpad/strategy29/ev.py`.
- **Channel factors** (channel §4; comp-west 28 of 28 card fits):
  - Airbnb **0.765** with the night at lead 1-28 (to 26 Jan) and **0.900** at lead 29+ (from 27 Jan);
  - Scott Ellis and Eagle Wharf **0.720**;
  - **P11 (Booking.com only) 0.844** (the 1-7 Feb booking);
  - **P04: booked share only, Booking.com only until an Airbnb listing carries our prices again** (rows 1-2).
- **Booked shares** (occupancy 29 Dec):
  - next 30: P04 0.300, P05 0.483, P11 0.167, P13 0.167, P20 0.600, Scott Ellis 0.133, P12 continuing 0.267;
  - next 60: P04 0.150, P05 0.390, P11 0.183, P13 0.083, P20 0.500, Scott Ellis 0.067, EW13 0.678 (EW13's share is its long stay, so its February figure is a loose upper bound).

**Bounds** (`listings.csv` 29 Dec, unchanged): P04 £90-2,000; P05 £150-3,500; P06 £200-800; P11 £120-1,200; P12 £100-2,000; P13 £110-2,000; **P14 £536-2,000**; P20 £180-1,800; Scott Ellis £170-4,000; Eagle Wharf £150-850 (row 22 asks to restore 165; no open EW night is under 165). **Every proposed price is inside its bounds.**

| # | Ref | Action (exact setting + value) | Where | Evidence | Expected effect | Owner | Review date |
|---|---|---|---|---|---|---|---|
| 1 | P04 | **t-p04-doublebook (critical, day 60): today, block 2-4 Jan and 15-18 Jan on 1455** (nights 2, 3, 15, 16, 17 Jan). **Booked 2-3 Jan are the last two nights of the in-house 27 Dec-4 Jan stay: a 1455 sale over 2 Jan puts two parties in the flat on 2 Jan.** After row 2: **unlist 1455, or map it to 3562176** (26 reviews at 4.69). Until then block on 1455 every night that sells on Booking.com. 1455's 2-night stays break the 3-night rule. | Airbnb host > listing 1455876748739910219 > Calendar; Smoobu > Channel Manager > Airbnb (mapping) | **channel: 2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64 and 15-18 / 14-17 / 15-17 / 16-18 / 17-20 Jan £543.57 / £542.80 / £402.81 / £404.34 / £539.75 (06:59:19-07:00:05Z); comp-east: £452 / £600 / £420 and £403-£544 (06:57:36-06:57:51Z)**, identical since 22 Dec; Smoobu 27 Dec-4 Jan and 15-18 Jan `confirmed`; checkout not run | Not quantified (exposure: relocation on two booked, paid stays, one with the guest in residence; and every open P04 night) | Corentin | 2026-12-29 |
| 2 | P04 | **t-p04-1657gone-2812 (critical, day 2): find out why Airbnb 1657859794156786222 is gone; check the 27 Dec-4 Jan and 15-18 Jan reservations are intact on Airbnb; if it was removed by mistake, relist it and confirm the Smoobu Channel Manager link to 3562176.** Then row 1's last step. | Airbnb hosting dashboard > Listings; Airbnb > Reservations; Smoobu > Channel Manager > Airbnb > 3562176 | **channel: HTTP 410 at 07:01:38Z, 0 of 28 P04 searches; comp-east: HTTP 410 at 06:57:22Z / 07:00:39Z / 07:00:43Z, 0 of 16 targeted and 0 of 114 wide searches, no relist within 0.25 km**; `listing_data` has no channel field on 3562176 | Not quantified (P04 had Airbnb 84.1% of its last-365 revenue; no Airbnb listing carries our prices today) | Corentin | 2026-12-29 |
| 3 | SEG | **t-seg-cancel-2712 (critical) + a-reyhan-2812 (SEG).** (a) **Read the cancelled Booking.com 3-24 Jan reservation: cancellation fee or payout.** (b) **Revert Reyhan's 2-30 Jan -5% to the DSO rows live before it** (read the DSO history first; only 12 Jan -4% is confirmed); **if the history cannot show them, remove the row (0%: £7,337 -> about £7,723).** (c) **No further cut, no new or deeper offer; keep the existing 20% Special offer; 2 Jan stays min 3.** (d) The OBA -20% question goes to PriceLabs (row 19). (e) Re-read 30 Dec: if 3-9 Jan is still unsold, the fix is visibility (first review after 2 Jan, ranking), not price. | Booking.com extranet > Reservations (Scott Ellis); PriceLabs 3588993 > Date-specific overrides 2-30 Jan; Airbnb 1823298025501355473 > Special offer | occupancy: **29 of 29 nights 2-30 Jan open; next 30 4/30 = 13.3% vs NW8 31%**; channel: **3-24 Jan card £3,745.44 = £83.24 below the cancelled stay's £3,828.68 room**; comp-central: **`recommend(0.17, 0.31)` fix-listing on every stay; NL all 24 nights 2-25 Jan P25-P50**; `reason` OBA -20%, engine -£187 on 2-30 Jan | Pre-save revert: £79 x 0.720 x 0.133 = **about £8** (estimate); full removal £386 x 0.720 x 0.133 = about £37 (upper bound) | Corentin | 2026-12-30 |
| 4 | P12 | **a-p12-handback-0412 (critical, day 26): decide today.** (A) Handed back: revert Reyhan's 2-9 Jan -10% (24 Dec) and 10-14 Jan -10% (25 Dec); block 2699998 except the booked 28 Dec-6 Jan; close Airbnb 1414703602412646285 and the Booking.com calendar; Sync off on 2699998 and `_386e…`. (B) Continuing: update `policy.json handbacks.P12`, then row 23. | Smoobu > Calendar > 2699998; Airbnb > Calendar; Booking.com extranet > Mile End > Calendar; PriceLabs 2699998 / `_386e…`; `policy.json` | occupancy: continuing 8/30 = 26.7%, pace -36.6%; comp-east: **Airbnb card returned on 11 of 21 stays; 53 open nights £10,828**; pricelabs: no P12 save since 25 Dec | Not quantified (a decision). Continuing adds +8 booked / +30 inventory / +£1,647.17 to next 30 | Corentin | 2026-12-29 |
| 5 | P06 | **a-p06-reopen-0912 (critical, day 21) + a-reyhan-2812 (P06): confirm or revert the reopening.** (A) Confirm: record that P06 is blocked from 31 Jan 2027 only; **state a guest-paid floor for 4-12 and 21-30 Jan** (10 Jan is on the £200 Smoobu floor); confirm or revert Reyhan's -2% on 4-10 / 21-30 Jan; say whether OBA ("Aggressive") and Booking Recency act on these nights; answer the Visibility Booster question on 13-21 Jan. (B) Revert: re-block the unsold 4-12 and 21-30 Jan in Smoobu, honour 13-21 Jan. | `policy.json`; Smoobu > Calendar > 3288517; PriceLabs 3288517 > DSO / Min price / Customizations; Booking.com extranet | pricelabs M2: **1 of 19 open nights at the £200 floor (10 Jan)**; 19 open nights £4,398; comp-central: own cards kept P11-P40, **NL 12 of 19 nights under P25**; occupancy: next 30 14/30 = 46.7% vs 37%; kpi_pack paid-vs-price -36% | Not quantified (numbers only, policy) | Corentin | 2026-12-29 |
| 6 | P04 P05 P06 P12 P13 P20 EW SEG | **a-airbnb-rules (critical, day 61) + t-ew-longstay-1812.** (a) **Read the Airbnb breakdowns of P05 18-24 Apr (paid 0.765 = 0.90 x 0.85 at lead 111) and P20 17-22 Jan (0.850) first**, then P05 29 Apr-8 May, P04 15-18 Jan, EW13 4 Jan-8 Feb, EW19 31 Dec-21 Feb, P20 8-16 Jan. (b) Read the Smoobu Airbnb Default pricing rules on 3166592, 3547481, 3562176, 3288517, 2699998, 3064856, 3090701, 3588993, 3593000, 3593001. (c) Then remove the hidden -10%, the Last-minute 15% within 28 days and the 60+ day early-bird 15%; on EW13 / EW19 stop any last-minute rule on 28+ night stays. Keep visible weekly 15% / monthly 20%. Change nothing until (a) is read. **EW19 arrives in 2 days, EW13 in 6: their payouts are fixed; the rule is for the next long stay.** | Airbnb > Reservations > price details; Smoobu > Channel Manager > Airbnb > each flat > Default pricing rules | channel §4: **ledger £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy (unchanged; no new booking)**; today's synced cards 0.765 inside 28 days (P05, P06, P12, P13 x2, P20), 0.800-0.812 straddling, 0.900 beyond, 0.720 SEG / EW19; EW long stays -£750.24 exact / -£1,183.20 est. | **£7,786.48 confirmed leak to date** (not a monthly figure) | Corentin | 2026-12-30 |
| 7 | P05 SEG EW13 P06 P20 P13 P12 P11 P14 | **a-reyhan-2812 + a-reyhan-2712 + a-reyhan-2312: Reyhan's saves, confirm or revert.** **27 Dec (12 entries, one IP address on one login; all still live):** P05 4-7 / 24-28 Jan -15%, 2-3 Feb -8% (row 9); P05 11-25 Feb -1% (recognised); P06 4-10 / 21-30 Jan -2% (row 5); P20 16 Jan +50% min 1 (row 12: min 1 recognised, +50% revert) and 18-21 Feb min 3 (recognised); SEG 2-30 Jan -5% (row 3); EW13 27-28 Dec -15% min 2 (moot: lapsed) and 8-28 Feb -5% (row 11: 8-22 Feb revert, 23-28 Feb recognised). **26 Dec (carried):** P13 8-9 and 15-31 Jan -8% copied to the twin (rows 14, 15). **25 Dec (carried):** P11 3-14 Jan -10% (row 17); **P14 minimum 565 -> 536 (special setup: confirm or revert)**; the login question (25 Dec: two different IP addresses on one login). | PriceLabs > each listing > Date-specific overrides; PriceLabs account users | pricelabs logs (0 entries since 28 Dec 06:00Z; control read 12 entries 27 Dec 19:59:07-20:03:06Z) and H1; market §2; comp-central overnight | Inside rows 3, 5, 9, 11, 12, 14, 17 | Corentin | 2026-12-29 |
| 8 | Portfolio | **t-pl-push-1811 (high, day 42).** (a) **Re-read after 08:30Z** that P13 x2, P12 (due 07:55Z) and P05, P06, P20, SEG, EW13 (due 08:16Z) pushed; **check Vrbo P11 > Sync status** (about 24h05m at 07:02Z). (b) **Ask PriceLabs support** for each listing's scheduled refresh time, why the job start drifts (06:31:54Z on 27-28 Dec, 06:23:53Z today) and runs 6-8 min later each day on P01 / P03 / P07 / P08 / P10 / P14, **whether 3064196 pushed on 28 Dec**, why 3547481 / 3593000 / 3166592 / 3288517 skipped the 27 Dec job, and whether Sync Now / Refresh All are logged. (c) State the rule: fixed time, within 24 h, or once per calendar day; and whether a booking should trigger a push. **Yesterday's P14 "stale" is withdrawn** (pushed 28 Dec 06:59:09Z and 29 Dec 07:00:53Z). | PriceLabs > Sync status; PriceLabs support; `policy.json` | pricelabs C1, refresh rule: **P14 24h01m44s today; 7 listings 6-8 min over 24 h on 28 -> 29 Dec; P11 47h21m21s upper bound**; Smoobu = PriceLabs on every open night with a Smoobu column | Not quantified (lag, not mispricing) | Corentin | 2026-12-29 |
| 9 | P05 | **a-reyhan-2812 (P05) + a-reyhan-2712 (P05) + a-reyhan-2012 (P05 January): DSO 4-7 Jan -15% -> 0%** (316 / 305 / 303 / 305 -> **about 372 / 359 / 356 / 359**; £1,229 -> £1,446); **8-9 Jan -10% -> 0%** (329 / 334 -> about 366 / 371); **21-23 Jan -10% -> -8%** (+£27); **24 Jan -15% -> -8%** (349 -> about 378); **25-28 Jan -15% -> 0%** (341 / 349 / 358 / 336 -> **about 401 / 411 / 421 / 395**); **2-3 Feb -8% -> 0%** (355 / 357 -> about 386 / 388). Min 3 kept. With row 19 (OBA). | PriceLabs 3166592 > DSO | comp-central: **4-12 Jan kept P0 on every stay (-10% to -17%); 24-27 Jan P0 / -14%; 25-28 Jan P0 / -12%; 2-6 Feb P50 / -2%; `recommend` raise +19.6%, capped at the +9.6% line; every 0% card -2% to -5% under kept**; market: **4 / 6 / 7 Jan under the 4-BR P25**; SJW 25-28 Jan +2.0 / +6.4 / +8.3 / +0.9; 24 Jan -9.8 (conflict 2) | List **+£653**: (4-9 Jan £291 + 21-24 Jan £56 + 25-26 Jan £122) x 0.765 x 0.483 + 27 Jan £63 x 0.900 x 0.483 + (28 Jan £59 + 2-3 Feb £62) x 0.900 x 0.390 = **£243** (upper bound) | Corentin | 2026-12-30 |
| 10 | P04 | **a-p04-dec-0912 + a-reyhan-1912 + a-reyhan-2012 (P04): DSO 4-14 Jan and 18 Jan -10% -> 0%** (12 n £1,399 -> **about £1,554**); **19-31 Jan -10% -> -5%** (13 n £1,645 -> **about £1,736**; revised from 0%); **1-17 Feb -5% -> -2%** (£2,443 -> about £2,520); **18-20 Feb -5% -> +5%** (164 / 164 / 167 -> **about 181 / 181 / 185**); min 3 kept in January. **1-25 Feb min 4 -> 3: confirm or revert Reyhan's min 4.** | PriceLabs 3562176 > DSO / min stay | comp-east: **4-15 Jan all-in -13% to -15% vs comp median (P25-P29), at or below market P25 on every January stay; 19-31 Jan about at the median; `recommend` 30 d raise +5%**; 12 Jan `reason` OBA -20% on DSO -10%; market: **Barking 18-20 Feb 31.2 / 31.2 / 29.9% (+24.4 / +24.0 / +22.4 vs STLY)**; pricelabs M4: 27 open nights at min 4+ inside two months | (£155 + £91) x 0.300 + (£77 + £52) x 0.150 = **£93 upper bound, Booking.com only** until row 2 | Corentin | 2026-12-30 |
| 11 | EW13 | **a-reyhan-2812 (EW13 Feb) + a-reyhan-2112 (EW13 Feb): DSO 8-22 Feb -5% -> 0%** (£3,046 -> **about £3,206**); **23-28 Feb hold -5% (recognised).** | PriceLabs 3593000 > DSO 8-28 Feb | comp-central: **8-11 Feb kept P30 / -28%, 12-16 Feb P9 / -30%, 15-18 Feb P30 / -29%; wider P41-P51; 22-25 Feb wider P50 / +0%, 1-bed +20-28%**; market: N1 -11 to -16.5 vs STLY, EW13 over P75 (why not +10%; conflict 7) | £160 x 0.720 x 0.678 = **£78** (loose upper bound: the share is the long stay) | Corentin | 2026-12-30 |
| 12 | P20 | **a-p20-dec-0212 + a-reyhan-1912 (P20) + a-reyhan-2812 (P20) + a-reyhan-2011 (P20 Feb): DSO 3-5 Jan -10% -> 0%** (215 / 214 / 204 -> **about 239 / 238 / 227**); **6-7 Jan -10% -> -5%** (202 / 196 -> about 213 / 207); **16 Jan +50% -> 0%, min 1 kept** (£299 -> **about £199**); **24-27 Jan -8% -> -4%** (216 / 221 / 219 / 232 -> about 225 / 231 / 229 / 242); 22-23 Jan hold -8%; **7-17 Feb hold -2% (withdrawn today; recognised)**; 18-21 Feb Reyhan's min 3 recognised. | PriceLabs 3547481 > DSO / min stay | comp-east: **3-6 Jan card P18 vs £262.33 (n 11); 5-7 Jan P29 vs £243.50 (0% would be over the median); 16 Jan room = market P80**; comp-west: 3-6 Jan P20 / -22.1%, 8.3% under the line; 24-27 Jan P22 / -5.1%; market: **16 Jan £26 over the CW P75 on a 16.1% night**; CW 3-6 Jan +10.0 / +4.6 / +7.1 / +2.0, 7 Jan -6.0 (conflict 5) | (3-7 Jan £93 + 24-26 Jan £29) x 0.765 x 0.600 + 27 Jan £10 x 0.900 x 0.500 = **£60** (upper bound); 16 Jan is a -£100 list cut to make the orphan sellable (not quantified) | Corentin | 2026-12-30 |
| 13 | P05 | **t-p05-valentine-2211 (stage 1, day 38), narrowed: DSO 13-14 Feb -1% -> +10%** (425 / 401 -> **about 472 / 446**); **15 Feb -1% -> +3%** (399 -> about 415); **16 Feb hold -1%.** Min 3 kept. | PriceLabs 3166592 > DSO 13-15 Feb | market: **SJW 13 / 14 Feb +17.2 / +10.6 vs STLY; 15-16 Feb fell 2.3-2.4 pts overnight (now +3.6 / +0.1)**; P05 14 Feb £3.4 under F; comp-central: 13-16 Feb kept P0 / -29% to -30% (n 2), wider P17-P33; NL 4 of 4 under P50 (conflict 2) | £108 x 0.900 x 0.390 = **£38** (upper bound) | Corentin | 2026-12-30 |
| 14 | P13 | **a-reyhan-2712 (P13) + a-reyhan-2012 (P13) + a-reyhan-1612 (P13), twins distinct.** **15-20 Jan: 3064856 -8% -> 0%; 3090701 -8% -> -1%** (3064856 £986 -> about £1,072). **21-24 Jan: 3064856 -8% -> 0%; 3090701 -8% -> -1%** (£667 -> about £725). **3-12 Jan: hold; read `reason` on 3064856 first.** 24 Jan and 28-31 Jan hold -8%. Keep base 270. **Stated override of comp-west's 15-20 Jan -4% / -5%:** conflict 6. | PriceLabs 3064856 / 3090701 (+Vrbo copy) > DSO; `get_listing_prices` reason 3064856 3-12 Jan | market: **SB 2-BR +5.0 to +5.1 pts on every night 15-20 Jan overnight; +9.3 to +17.1 vs STLY**; comp-west: **15-18 Jan P25 / -9.9% vs £194.50 (n 4, one comp not returned, one at -51%); 21-24 Jan P0 / -23.9% vs £235.67 (n 7; same-id flat), 10.5% under the line**; fix-listing on every stay | (£86 + £58) x 0.765 x 0.167 = **£18** (upper bound; one flat, sized on 3064856) | Corentin | 2026-12-30 |
| 15 | P13 | **t-p13-parent-2712 (high): give 3090701 its own DSO rows** (remove "copied from parent" for DSOs), then **13-14 Jan and 25-27 Jan: 3064856 -8%, 3090701 -9%; 27 Feb: 3090701 -5% -> -6%**; 15-24 Jan as in row 14. | PriceLabs 3090701 > Date-specific overrides / parent link | pricelabs H1 / comp-west: **16 of 56 open nights identical (13-27 Jan, 27 Feb; 15 Jan £164 / £164); 3090701 rows carry the parent's 26 Dec 19:56:12Z / 19:56:16Z and 21 Dec save times**; channel: **identical Airbnb cards 25-28 Jan, £548.79 each**; policy `twin_listings` | Not quantified (policy risk: Airbnb may block duplicates; now visible on the cards) | Corentin / Reyhan | 2026-12-29 |
| 16 | P13 | **t-p13-monthly25-0512 (high, ninth day on 3090701): both listings Monthly 25% -> 20% (policy).** Ask who changed 3090701 from 20% to 25%. | Airbnb 1571600691689064213 and 1587576514709814818 > Pricing > Discounts > Monthly | channel §6: 3-31 Jan **3064856 -£219.15, 3090701 -£232.70 vs 20%**; 4 Jan-1 Feb -£220.80 / -£232.75 | **About -£219 to -£233 per 28-night stay (one flat; none on the books)** | Corentin | 2026-12-29 |
| 17 | P11 | **a-discount-cut (P11) + a-reyhan-2312 (P11): DSO 3-7 Jan -10% -> -5%** (£709 -> about £748); **8-9 Jan -10% -> -5%** (£304 -> about £321); **10-14 Jan -10% -> -5%** (£686 -> about £726). **February: hold.** Gated by row 27. | PriceLabs 3064196 (+Vrbo copy) > DSO | comp-central: **`recommend` fix-listing on every stay to 19 Feb (next 30 17% vs 32%); NL 12 of 12 nights 3-14 Jan under P25; `reason` OBA -20% on DSO -10%**; market: **Masters snooker 10-17 Jan, 12 Jan £16.1 under F** (conflict 4) | £96 x 0.844 x 0.167 = **£14** (upper bound) | Corentin | 2026-12-30 |
| 18 | P13 P05 | **t-feb-compression-2312 (seventh day), re-scoped: P13 14-15 Feb +5% on both twins** (3064856 183 / 182 -> about 192 / 191; 3090701 178 / 178 -> about 187 / 187); **P13 20 Feb +3% on both** (188 -> about 194; 184 -> about 190); 16 Feb hold. **Withdrawn: P05 17-18 Feb +3%; P13 14 Mar +2%.** P04 18-20 Feb is in row 10. | PriceLabs 3064856 / 3090701 > DSO | market §3-§4: **SB 14 / 15 Feb +4.5 / +7.0 vs STLY (England v France 14 Feb, verified)**, 16 Feb +2.7; 20 Feb England v Italy (cleared the test today: hedge only); SJW 17-18 Feb +0.7 / -0.8; 14 Mar under the test; comp-west 15-18 Feb at +5% P56 | £47 x 0.900 x 0.083 = **£4** (upper bound) | Corentin | 2026-12-30 |
| 19 | P05 P20 P04 SEG P11 EW13 EW19 P13 P06 | **t-pl-1819dec-0412 (engine layers).** (a) **OBA -> Market Driven (or off) on 3166592 first, then 3547481 and 3562176** (all three are booked ahead of their markets: 48% / 60% / 30% vs 36% / 27% / 18%), then 3593000 / 3593001, 3064856, 3090701, 3288517 (P06 part of row 5). (b) **Ask PriceLabs support** what moved the OBA to -20% on SEG (2-6 Jan; yesterday about -14/-15%, estimate), P11 (3-14 Jan) and P04 (12 Jan) with no booking, and which occupancy it reads (are blocked nights counted?). **Leave the SEG and P11 OBA settings until the answer** (both are behind their markets). (c) Booking Recency off on SEG (prevention), EW13, EW19, P11, 3064856, 3090701. (d) Orphan factor off on EW. | PriceLabs > each listing > Customizations > Occupancy-based adjustment / Booking recency; PriceLabs support | **`reason`: SEG OBA -20% (comp-central), P11 OBA -20% (comp-central), P04 OBA -20% (comp-east)**; pricelabs H1: **P05 and P20 still "Aggressive" (0-15 days -30% at 10% occupancy)**; section 5: **about £751 unlogged engine cuts on sellable open nights** | Not quantified separately (overlaps rows 3, 9, 10, 17; on P04 alone the OBA is about -£49 a night on 12 Jan: £167 x 0.85 x 0.96 ... -> £118) | Corentin | 2026-12-30 |
| 20 | P20 P11 P05 | **t-gapfill-2012 + a-reyhan-2112 (P11).** Min stay 1 on the last open night of a run before a check-in (price unchanged): **P20 7 Jan and 30 Jan min 1; P20 20 Feb min 3 -> 2 and 21 Feb min 3 -> 1; P11 30 Jan min 2 / 31 Jan min 1 (eighth day); P05 11 Jan, 28 Jan and 5 Feb min 1; P05 27 Jan min 3 -> 2.** EW13 28 Dec lapsed (moot). Not on P04 (policy min 3; 13-14 Jan), P06 (numbers only; 11-12 and 29-30 Jan), P12 or P14. **P05 24-28 Apr: do not discount; the only stay that can sell is 24-29 Apr** (SJW +27.7 / +11.7 / +11.5 / +7.3 / +5.2 vs STLY). Record the rule in `policy.json`. | PriceLabs > each listing > DSO min stay | occupancy unsellable-arrival table; pricelabs M4; market §4 (April) | Not quantified (at most the list of each night: P20 7 / 30 Jan, 20-21 Feb £933; P11 30-31 Jan £393; P05 11 / 27-28 Jan / 5 Feb £1,441) | Corentin | 2026-12-30 |
| 21 | P05 P20 P06 EW19 | **t-p05-0611feb-0412 (critical): check, never change.** Open the Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb and 8-16 Jan; P06 27 Dec-4 Jan (in residence); EW19 22 Dec; read the Smoobu Airbnb rules on 3166592 / 3547481 / 3288517. | Airbnb > Reservations; Smoobu > Channel Manager > Airbnb | carried: P05 -£589.17, P20 -£172.14, P06 -£368.36 beyond the cards; P20 8-16 Jan 0.854 (-£195.51) | **£1,637.68 realised beyond the public cards** (partly estimates; carried) | Corentin | 2026-12-30 |
| 22 | EW13 EW19 | **a-eaglewharf-0212 (day 28), rest of the setup.** EW13 3 Jan: confirm the Smoobu block is intended (no price ask). **EW19 30 Dec (tomorrow): hold £338 min 1 (your call: about £273 = N1 P75).** Minimum price 150 -> 165 on both; end the 20% offer on short stays (your call); map 3593000 / 3593001 as P21 / P22. | Smoobu > Calendar > 3593000; PriceLabs 3593000 / 3593001 > Min price / DSO 30 Dec; Airbnb 1830618525454456201 / 1831296715867275872 > Discounts; `id_map.json` | channel §5: EW19 30-31 Dec £243.36 on £338 (0.720); comp-central: EW19 30 Dec kept -10% (n 1), wider P83 / +41% (n 6); market: £65 over the N1 P75 (£273), N1 -7.4 vs STLY; EW13 3 Jan "Blocked channel" 27 Dec 10:15 (Smoobu), PriceLabs £266 | Not quantified (setup; EW19 30 Dec at most £243.36 room if it sells) | Corentin | 2026-12-29 |
| 23 | P12 | **a-p12-hold (only if row 4 = continuing).** **6-9 Jan -10% -> 0%** (£812 -> about £902); **10-14 Jan -10% -> -5%** (£953 -> about £1,006); from 15 Jan hold. | PriceLabs 2699998 (+Vrbo copy) > DSO | comp-east: **6-9 Jan card P0 vs £253.50 (n 4); 10-13 Jan P33 vs £217.50 (inside); `recommend` 30 d raise +5%, 60 d fix-listing** (conflict 9) | Not quantified (conditional; if continuing, (£90 + £53) x 0.765 x 0.267 = £29 upper bound) | Corentin | 2026-12-29 |
| 24 | P20 | **t-p20-guests-1911 (confirm or revert, day 41).** Capacity 6 on Airbnb vs policy 4. | Airbnb 1791529331262420081 > Guests | comp-west: Airbnb capacity 6 | Not quantified | Corentin | 2026-12-30 |
| 25 | P11 P20 P13 P04 P12 | **a-p13-record (record).** Whether `darts_override_24oct` was meant to cover 23-25 Dec; P20 base 330 vs policy 350; P13 base 270 (rec 254 / 258) not in policy; the engine prices the twins £28-£29 apart on 3-12 Jan. | `policy.json` | pricelabs H2; comp-west | Not quantified (record) | Corentin | 2026-12-30 |
| 26 | SEG | **t-seg-bcom-1112 + t-seg-fee-1312 (day 17).** Read Room 1770470801 rate-plan restrictions (min stay, min stay from arrival, max stay, min advance, CTA / CTD). Find the per-stay £165 on the Airbnb card (£150 cleaning + £15). | Booking.com extranet > Rates & Availability > Room 1770470801; Airbnb 1823298025501355473 > Pricing > Fees | channel §10: SEG Airbnb still £165 (+£15) | £15 per Airbnb stay (fee); restrictions not quantified | Corentin | 2026-12-30 |
| 27 | P11 | **t-p11-block2029-2311 (confirm).** Confirm Camden is not handed back; record it. Gates row 17. | `policy.json` | 1-7 Feb booking; 3-27 Jan 25 open nights | Not quantified (decision) | Corentin | 2026-12-30 |
| 28 | P20 P11 P12 P04 P06 SEG | **a-p11-bcom-stack + t-bcom-minstay-1811 + t-bcom-breakdown-1511 + a-bcom-cancel.** Open the P20 22-28 Feb (0.754 of Smoobu), SEG 29 Dec-2 Jan (0.713; arrives today), P06 13-21 Jan and P11 1-7 Feb reservations; the cancelled SEG 3-24 Jan and P12 20-28 Dec records (fee or payout); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums on every flat. **No Booking.com discount proposed for change.** | Booking.com extranet > Reservations; Rate plans | channel §7, §9: **P20 nets £64.13 per £100 Smoobu vs £76.05 at the Airbnb 0.900 card** (carried); SEG £60.63; P06 £52.64; P11 £71.72; WAF 07:01:58Z | Not quantified (size only, policy) | Corentin | 2026-12-30 |
| 29 | SEG P06 | **t-bcom-markup-2511.** Screenshot Standard (= ceil(today's Smoobu x 1.15)): **Scott Ellis 3-6 Jan £311 / £304 / £291 / £294** (yesterday's £333 / £329 / £313 / £327 are stale); P06 13-20 Jan. | Smoobu > Channel Manager > Booking.com; extranet > Rates | channel §2: 0 of 5 evidenced (WAF 07:01:58Z) | About £136.02 room (estimate, carried) | Corentin / Reyhan | 2026-12-30 |
| 30 | P11 | **t-p11-ext-0912 (high).** Open the Booking.com reservation 9-14 Dec: price for 12-13 Dec, any modification charge. | Booking.com extranet > Reservations | carried: £502.80 for 5 n | **About £345-£521 at stake** (estimate, carried) | Corentin | 2026-12-30 |
| 31 | P13 | **t-p13-alt-0212 (carried).** Check Airbnb Earnings > Transaction history for P13 28 Nov-1 Dec. | Airbnb host > Earnings | carried | **£260.30 at stake (not verified)** | Corentin | 2026-12-30 |
| 32 | P11 | **t-p11-cancel-0612 (carried).** Payout on the cancelled 9-14 Dec stay; Standard terms; your call on stricter terms inside 14 days. | Booking.com extranet | carried | Not quantified (£863.61 at stake) | Corentin | 2026-12-30 |
| 33 | P20 | **t-p20-minstay-2711 (decide).** State the min-stay rule. Live: 3-7 Jan min 2; 15-27 Jan min 3; 28-30 Jan min 2; 1-17 and 22-28 Feb min 4; 18-21 Feb min 3; profile weekend 4 within 90 days vs policy 2-3. **12-15 and 15-18 Feb (3-night stays the comps sell) are not purchasable at min 4.** | `policy.json`; PriceLabs 3547481 | pricelabs M4: P20 11 open nights at min 4+ inside two months; comp-east / comp-west: half term 15-18 Feb not offered | Not quantified | Corentin | 2026-12-30 |
| 34 | P13 | **a-p13-base-0312 (record).** **Keep base 270 on both and record it** (nineteenth day); the rec 254 / 258 is not supported. | `policy.json`; PriceLabs 3064856 / 3090701 | comp-west: 21-24 Jan P0 at 270 with DSOs; +26.2% vs P50 £214 | Not quantified | Corentin | 2026-12-30 |
| 35 | P06 P13 P20 | **t-p06-review-2711 / t-p13-review-2311 / a-p20-conversion.** Read and answer the reviews behind P06 **4.36 (14)**, P13 **3064856 4.21 (14)** and **3090701 4.46 (13)**; read P20's sixth review (5.0 from 6); send review requests after the December stays. | Airbnb > Reviews | comp-central / comp-west / comp-east: comp medians 4.68 / 4.76 / 4.705 (no rating of ours changed) | Not quantified | Corentin | 2026-12-30 |
| 36 | P06 P20 P05 | **t-airbnb-flex15-1611.** The extra-15% question on P20 27 Dec-3 Jan (£318.33); P20 17-22 Jan (0.850) and P05 18-24 Apr (0.765 = 0.90 x 0.85) show the same 15% layer; Flexible-test comparison overdue. | Airbnb > Reservations | channel §4 (carried) | **£318.33** identified (inside row 6) | Corentin | 2026-12-30 |
| 37 | P05 | **a-p05-earlybird / t-p05-los.** Visible 12% early booking and 10% long stay from 5 nights: yours, or 0%? P05 18-24 Apr (6 n) paid 0.765 = 0.90 x 0.85 (now confirmed against PriceLabs `booked_price` £3,737). If the long stay stays, it stacks with any early bird. | Airbnb P05 > Discounts; Smoobu > Channel Manager > Airbnb > 3166592 | channel §4; pricelabs H1 (April registration) | inside row 6 | Corentin | 2026-12-30 |
| 38 | P13 | **t-p13-los5.** Long stay 10% on 5+ nights on both twins: keep and record, or 0%; with row 6, confirm the Smoobu last-minute rule (cards 0.765 inside 28 days vs policy 21 Oct -10% within 14 days). | Airbnb P13 > Discounts; Smoobu > Channel Manager > Airbnb > 3064856 / 3090701 | comp-west: 28 of 28 cards fit 0.765 / 0.900 + £150 | About £87 per 5-night stay (carried) | Corentin | 2026-12-30 |
| 39 | P04 | **t-p04-weekly.** Weekly 18% -> 15% (policy); last-minute 15%: keep and record, or 0%. Apply the answer to whichever P04 Airbnb listing is live after row 2 (1455's own discounts: NOT CHECKED; it shows a Last-minute line on some stays). | Airbnb > P04 listing > Discounts | channel §3, §7 | **£244.33 realised** (carried) | Corentin | 2026-12-30 |
| 40 | P02 | **t-p02-vrbo.** Vrbo copy (push on, last push 24 Feb 2026, 308 days): keep or remove. | PriceLabs > Vrbo `_ca1c…` > Sync | pricelabs M5 | Not quantified (P02 blocked on purpose) | Corentin | 2026-12-30 |
| 41 | Portfolio | **t-comps.** No replacement today (all stored comp pages HTTP 200). P09 49956451 / 52679401 / 1501211872839579235 and P15 1528442618668335413 unpriced (no inventory, not replaced). EW peer 1737611669891687343 reached 10 reviews but the kept set is full. Our own P04 1657 is gone (row 2). Enable PriceLabs Competitor Listings / Market Dashboard so RGI can be measured. | comps config; PriceLabs | comp-central; comp-east; comp-west; kpi_pack RGI null | Not quantified | Corentin / comp agents | 2026-12-30 |
| 42 | Portfolio | **a-agoda-0112, a-deposit, a-extra-guest, t-cleaning-commission, a-reyhan-1312 (P05 base 580; P04 200 vs 220; P20 330 vs 350), t-p20-delivery, a-p04-monthly, a-amenities, a-tidy (P05 18-24 Apr now in PriceLabs: fixed part; new: P20 19-26 Dec Smoobu touch 29 Dec 04:37:05 (Smoobu), no field change, content NOT CHECKED; P14 rec base 531, yesterday's 524 corrected; who made the EW13 3 Jan and P05 29 Dec blocks and the far-edge min-stay changes; SEG / EW not in `id_map`; pagination fault day 33), a-titles, t-p05-0609, t-p13-commission, t-unmapped:** carried questions (see JSON for today's status). | Airbnb / Booking.com extranet / Smoobu / PriceLabs | carried; occupancy; pricelabs H1, M5 | Not quantified | Corentin | 2026-12-30 |

## Top 5 for today
1. **Barking: block 2-4 Jan and 15-18 Jan on the unsynced 1455 now** (day 60). Booked 2-3 Jan are the last two nights of the guest already in the flat, so a sale over 2 Jan (4 days away) would double-book an occupied flat. Then **find out why the synced 1657 is gone (HTTP 410, day 2) and that its two stays are intact; relist it if that was a mistake, then unlist 1455 or map it to 3562176.**
2. **Scott Ellis: revert Reyhan's 2-30 Jan -5% to the pre-save rows** (the 3-24 Jan Airbnb card is now £83.24 below the cancelled stay), keep the 20% offer, add nothing, read the cancellation fee; **ask PriceLabs why the OBA went to -20% overnight** (SEG -£388, P11 -£150, P04 -£84 with no booking and no save).
3. **Decide the critical items:** P12 handback (day 26); P06 reopening (day 21; 10 Jan on the £200 floor); read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns, then the Smoobu Airbnb rules (a-airbnb-rules, day 61, £7,786.48 confirmed); set both P13 Monthly discounts to 20% (ninth day) and give 3090701 its own DSO rows (Airbnb now shows identical cards on 25-28 Jan).
4. **Reyhan's 27 Dec saves (a-reyhan-2812): confirm or revert.** P05 4-9 Jan 0%, 21-24 Jan -8%, 25-28 Jan 0%, 2-3 Feb 0% (+£653 list); EW13 8-22 Feb 0%; P20 16 Jan +50% -> 0% with min 1. Recognise P05 11-25 Feb -1%, P20 18-21 Feb min 3 and EW13 23-28 Feb -5%.
5. **Undo the PriceLabs discounts the comps reject and stop the OBA cutting flats that are ahead of their market:** OBA Market Driven on P05, P20 and P04; P04 4-14 + 18 Jan 0%, 19-31 Jan -5%, February -2% / +5% (Booking.com only until Airbnb is fixed); P20 3-5 Jan 0%, 6-7 Jan -5%, 24-27 Jan -4%; P13 15-24 Jan 0% / -1% (Shepherd's Bush +5 pts overnight); P11 3-14 Jan -5%; P05 Valentine 13-14 Feb +10%, 15 Feb +3%.

## Growth plays

- **Airbnb net rate (Airbnb room / Smoobu rate).**
  - **Tiers today** (channel §4, §7; comp-west 28 of 28 card fits): **0.765** with every night inside 28 days; **0.800-0.812** on stays that cross the 28-day line (P13 / P20 / P05 25-28 or 24-28 Jan); **0.900** at lead 29+; **0.765 paid on P05 18-24 Apr** (now confirmed against PriceLabs `booked_price` £3,737); 0.850 paid on P20 17-22 Jan; 0.7225 on P05 29 Apr-8 May; **0.720** Scott Ellis and EW19; **0.680** paid on the EW long stays; **0.750** on P13 28-night stays (Monthly 25%).
  - **Owner net per £100 Smoobu** (channel §9): Airbnb model £84.50; observed £76.05 / £64.64 / £60.84 at 0.900 / 0.765 / 0.720; EW long stays £57.46; Booking.com model £97.75, paid P20 22-28 Feb £64.13, SEG £60.63, P06 £52.64, P11 £71.72; Direct model £90.00.
  - **KPI:** paid / PriceLabs after the policy stay discounts. **Target: Airbnb 1.00x before visible discounts, weekly stays at exactly 0.85 and monthly at 0.80, by 2026-12-31** (rows 6, 16, 21, 36-38).
- **Engine-side and manual discounts (your direction).**
  - Overnight, with no setting change, the engine took **about £751** off sellable open nights (SEG -£388, P11 -£150, P05 -£105, P04 -£84, 3064856 -£24). **The OBA at -20% is the common cause on SEG, P11 and P04.** No manual save since 27 Dec.
  - **Live PriceLabs cuts:** -15% P05 4-7 and 24-28 Jan; -10% P04 4-31 Jan, P20 3-7 Jan, P12 2-9 / 10-14 Jan, P11 3-14 Jan, P05 8-9 and 12-23 Jan; -8% P13 3-31 Jan (both twins), P20 15 and 17-27 Jan, P05 2-3 Feb; -5% SEG 2-30 Jan, EW13 8-28 Feb, P04 1-28 Feb, P12 15 Jan-28 Feb, P13 1-28 Feb; -2% P06 4-10 / 21-30 Jan, P11 15 Jan-28 Feb, P20 1-17 / 22-28 Feb; -1% P05 11-25 Feb. OBA -20% on SEG / P11 / P04 January; "Aggressive" on P05, P20 and P06.
  - **KPI:** open-night price lost with no recorded reason. **Target:** only your recorded overrides, Market Driven bands and recency off, by 2026-12-31 (rows 7-19).
- **Distribution (the biggest risk in the book).**
  - **P04 has no synced Airbnb listing for a second day.** In the last 365 days Airbnb carried 84.1% of P04's room revenue (occupancy booking profile). Until 1657 is back or 1455 is mapped, P04's Airbnb demand books on a calendar Smoobu cannot see (rows 1-2). **1455 sells the in-house guest's last two nights and the 15-17 Jan stay.**
  - P12: still on sale on Airbnb (11 of 21 stays), undecided (row 4); P06 19 reopened nights unconfirmed (row 5).
  - **Unsellable arrivals** (row 20): P20 7 / 30 Jan and 20-21 Feb, P11 30-31 Jan, P05 11 Jan, 27-28 Jan, 5 Feb; policy / numbers only: P04 13-14 Jan, P06 11-12 and 29-30 Jan. EW13 28 Dec lapsed for want of min 1. **Target: 0 by 2026-12-30.**
- **Mid-term (28+ nights) pipeline.**
  - **Scott Ellis 2-30 Jan (29 n) is still entirely open; its 3-24 Jan Airbnb card (£3,745.44) is now below the stay that cancelled.** It is the largest single hole in the portfolio.
  - The same holes exist on **P04 4-14 / 18-31 Jan, P11 3-27 Jan (25 open n), P13 3-27 Jan (25 open n), P05 21-28 Jan**, and **P06 4-12 / 21-30 Jan if confirmed (19 n)**.
  - **Play:** once row 6 stops the inside-28-days and early-bird layers and row 16 sets both P13 Monthly discounts to 20%, keep the policy weekly 15% / monthly 20% visible and add no PriceLabs cut on top.
  - **KPI:** monthly stays paid at 0.80 x PriceLabs. **Target:** one 28+ night stay on P04, P13 or SEG by 2027-01-15. 91+ nights: NOT CHECKED (no listing is set up for it).
- **Booking.com.** P20 22-28 Feb nets £64.13 per £100 Smoobu, about £12 per £100 below the Airbnb 0.900 card on the same lead (carried). Policy keeps the promotions; **the play is the extranet breakdown (row 28)**. Cancellations 37 / 20 / 17 since 24 Oct (carried; recount NOT CHECKED), plus the unmapped SEG 21-night cancellation. **Target:** cancellations under 20% by 2026-12-31; every open night sellable on the Standard plan (rows 26-29).
- **Airbnb monitoring** (made in the last 14 days vs the 14 before; channel §11): **mapped 5 / 26 n / £314.50 per n vs 6 / 44 / £190.41.** The per-night rise is mix (two April P05 stays). **Excluding P05: £136.28 vs £165.78 per night (-17.8%).** All flats incl. EW: £169.32 vs £177.56 (-4.6%). **No drop of more than half in bookings** (5 vs 6). Moves today are the windows rolling one day; 1455's bookings are not in Smoobu (NOT CHECKED).
- **New listings (Eagle Wharf 13 / 19, Scott Ellis).**
  - **KPI:** card vs the like-for-like median. **Today:** SEG 2-5 Jan kept P50 / -6%; 3-24 Jan kept P0 / -35%; late January / February kept P0 (-22% to -41%); EW13 February kept P9-P30, wider P41-P51; EW19 30 Dec wider P83 / +41% (n 6); EW monthly sold at 0.68.
  - **Target:** -10% or better by 2026-12-31 (rows 3, 11, 22). Then 3 reviews each by 2027-01-31: **the SEG New Year stay (arrives today, checks out 2 Jan) and the EW long stays (EW19 from 31 Dec, EW13 from 4 Jan) are the first review chances.**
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
  - **The -0.15 quality cap binds** on P12 and 3064856; 3090701 -0.12; P06 -0.128; P04 1455 -0.056. **P05 at +0.096 is the only flat where the rating supports a premium**, which is why its January reverts stop at 0%. **P13, P11 and SEG read fix-listing on every January stay: the rating gap and conversion, not price, is what the tool says to fix.**
  - **Fixes:** read and answer the recent reviews (row 35); if 1657 cannot come back, map 1455 to keep its 26 reviews at 4.69 (rows 1-2); send review requests after the December stays (P13, P04, P06, P05, P11, P20, EW13 from 3 Jan, SEG from 2 Jan, EW19 from 21 Feb).
  - **Target:** P13 twins and P06 4.6 by 2027-01-31; P20 8 reviews; Scott Ellis and each Eagle Wharf flat 3 reviews by 2027-01-31.
- **Listing conversion.**
  - SEG January / February, P11 January and P13 every stay are fix-listing in `recommend`; for SEG comp-central's read is visibility (0 reviews, ranking), not price. Re-read SEG 3-9 Jan on 30 Dec.
  - P13: twins identical on 16 nights and on the 25-28 Jan Airbnb cards (row 15). No lift / view amenity is listed (a-amenities).
  - P20: capacity 6 vs policy 4 (row 24); P20 / P04 February stays not offered at min 4 (rows 10, 33).
- **Gap fill and length of stay.**
  - **0 orphan nights between bookings in the next 60.** Min 4+ on open nights inside 2 months (pricelabs M4): **P04 27 (row 10)**, P14 26 (special setup), SEG 12, P13 11 each, P20 11, P05 2, EW19 2, P12 1.
  - **P05's April lesson (market):** at min 5 / 7 the only sellable stay left around the London Marathon is 24-29 Apr. Hold the price (row 20).
- **Direct share:** 1.47% of room revenue (carried; kpi_pack has no direct-share field). **Target:** 5% by 2027-06-30. A direct guest at -10% nets £90 per £100, against £64.13 on the latest Booking.com stay and £64.64 on the latest Airbnb stay.
- **Event compression** (market §3-§4).
  - **Missed compression** (verified event + compressed night + our price at or below its fortnight): **£64.5 over 10 unit-nights** (28 Dec £66.1 / 15); **£49.9 over 7** excluding nights below STLY; **about £36.5 over 6** without the P04 27 Feb `price`-field artefact. Largest: **P11 12 Jan Masters £16.1 (row 17 restores -5%)**, P04 26 Feb £15.4 (motor shows; £1.7 against the preceding week alone), P04 27 Feb £13.4 (artefact), EW13 14 Feb £6.4 (N1 -13.5: no raise), P11 3 Jan £4.1 (below STLY), P20 6 Mar £4.1 (below STLY: no raise), **P05 14 Feb £3.4 (row 13)**, P04 10 Mar / 10 Feb £0.5-£0.6, 3090701 14 Feb £0.5.
  - **Half term (same test): £29.0 over 8 unit-nights** (28 Dec £96.4 / 14; mostly the SJW 15-16 Feb drop); market-backed remainder £7.6 over 5.
  - **Higher-than-default list (market): about £1,522** (P13 Jan £375 + SEG £386 + P05 Jan £407 + P11 £54 + P20 £93 + P04 £52 + P05 Feb £108 + P13 Feb £47), before occupancy and channel factors; **not an expected-revenue figure.** The rows above take more on P05 January (£653: 5 Jan, 8-9 Jan, 21-24 Jan and 2-3 Feb too) and less on SEG (pre-save revert, about £79), P13 3-12 Jan (hold) and P11 12-13 Jan (-5%, not 0%), for the reasons in conflicts 2-6.
  - **Next (verified 29 Dec unless stated):** darts to 3 Jan (final Sun 3 Jan 20:00; CW 3 Jan +10.0 vs STLY); Arsenal v Ipswich 2 Jan; Masters snooker 10-17 Jan; EAG360 ExCeL 12-14 Jan (homepage listing only); Anirudh / aespa O2 15-16 Jan; MegaCon and Arsenal v Newcastle 23 Jan; Festival of Genomics 27-28 Jan (no compression); Jack Whitehall O2 30 Jan; Cisco Live 8-12 Feb; England v France 14 Feb; **half term 15-19 Feb**; Charli XCX O2 19-20 Feb; England v Italy and Arsenal v Fulham 20 Feb; ExCeL motoring shows 26-28 Feb; N-Dubz O2 3-5 Mar; Sarkodie O2 6 Mar; ENHYPEN O2 8-9 Mar; Tech Show 10-11 Mar; **C2C O2 12-14 Mar, England v Scotland 13 Mar, St Patrick's Festival 14 Mar**; London Book Fair 16-18 Mar; Carabao Cup final 21 Mar; Easter holidays 26 Mar-9 Apr; **TCS London Marathon Double 23-25 Apr**.
  - **UNVERIFIED (dropped):** BLOK3, Arsenal v Liverpool (6 vs 7 Feb), Lunar New Year programme, UCL knockout dates, UFC Fight Night, the 25-27 Mar O2 acts.

## KPI scoreboard

| KPI | Today (source) | Target | Date |
|---|---|---|---|
| Occupancy, last 30 (29 Nov-28 Dec, 14 units) | **33.3%** (140 n; 28 Dec 33.6%, 141 n) | at least 68% while ADR rises | 2026-12-31 |
| ADR, last 30 | **£236.39** (28 Dec £232.80) | £205 (met; hold) | 2026-12-31 |
| RevPAR, last 30 | **£78.80** (28 Dec £78.15) | £129 | 2026-12-31 |
| Revenue, last 30 | **£33,095.22** (140 n; window roll: 28 Nov out 8 n / £1,768.21, 28 Dec in 7 n / £2,038.54) | - | - |
| Last 365 | **2,329 n / £442,105.60** / 49.1%, ADR £189.83, RevPAR £93.17 (28 Dec 2,326 / £441,002.22 / 49.0% / £189.60 / £92.94) | - | - |
| Booked next 30 (Smoobu, occupancy) | **31.1%** (65/209, £14,756.90) handback-aware (28 Dec 34.0%); continuing **30.5% (73/239, £16,404.07)** | each unit at least market + 10 pts | 2026-12-31 |
| Booked next 60 (Smoobu) | **23.5%** (92/392, £20,246.92; 28 Dec 24.7%); continuing **22.1% (100/452, £21,894.09)** | at least market + 10 pts | 2026-12-31 |
| Forward ADR / RevPAR on the books (next 30, handback-aware) | **£227.03 / £70.61**; next 60 £220.08 / £51.65 | RevPAR up with occupancy held | 2026-12-31 |
| Pickup | **0 bookings / 0 n / £0 since 28 Dec** (mapped and unmapped); no cancellation; 7-day mapped **6 bookings / 37 n / £9,911.56** | at least 10 bookings a week, net positive | 2026-12-30 |
| P04 forward | **30.0% (9/30), Soft** vs market 18%; no synced Airbnb listing (day 2) | 60%+ | 2026-12-31 |
| P05 forward | **48.3% (14/29), Soft** vs 36% | 65%+ | 2026-12-31 |
| P11 forward | **16.7% (5/30), Soft** vs 32%; pace 30 **-59.5%** (STLY incomplete) | at least market + 10 pts | 2026-12-31 |
| P13 forward | **16.7% (5/30), Soft** vs 28%; pace -24.5%; SB +5 pts on 15-20 Jan overnight | 3-26 Jan at least market + 10 pts | 2026-12-31 |
| P20 forward | **60.0% (18/30)** vs 27% (on the Soft line); next 60 50.0% | 60%+ at ADR not below P25 | 2026-12-31 |
| P06 (reopened) | **14/30 = 46.7%** vs 37%; 19 open nights £4,398, 1 at £200; unconfirmed (day 21) | decision recorded | 2026-12-29 |
| Scott Ellis forward (unmapped) | **13.3% (4/30, £1,605.74)** vs NW8 31%; no sale into 2-30 Jan | 3-9 Jan sold without a further cut; fee / payout read | 2026-12-30 |
| Eagle Wharf forward (unmapped) | **EW13 100% (29/29); EW19 96.7% (29/30)** (both on long stays at 0.68) | EW19 30 Dec sold or closed | 2026-12-30 |
| Lapsed unsold | 28 Dec: mapped P14 £536; unmapped EW13 £235 (min 2). Tonight open: P14 £536 | 0 avoidable | 2026-12-30 |
| P12 pace vs STLY | **handback-aware: no inventory; continuing -36.6% (30 d)** | decision recorded | 2026-12-29 |
| 18 Oct raised flats, net since rise | **+111 n / +£28,335.24 continuing; +101 / +£26,293.14 handback-aware** (unchanged); like-for-like +59 / +£17,306.59 and +69 / +£19,348.69; P04 +63 / +£7,725.28; P13 +31 / +£4,992.51; **unraised +81 / +£14,615.47** | positive without P05 and reopened P06 | 2026-12-31 |
| Booking.com since 24 Oct | **37 / 20 / 17** (carried; recount NOT CHECKED) | under 20% cancelled; every open night sellable | 2026-12-31 |
| Booking.com paid vs Smoobu | **P20 22-28 Feb 0.754 (£64.13 net per £100)**; SEG 29 Dec-2 Jan 0.713 (£60.63); P06 13-21 Jan 0.642 (£52.64); P11 1-7 Feb 0.844 (£71.72) (carried) | size recorded per promotion | 2026-12-30 |
| Booking.com markup applied | **NOT CHECKED (WAF 07:01:58Z); 0 of 5 evidenced** | x1.15 on every flat | 2026-12-30 |
| Airbnb hidden layers | **£7,786.48 confirmed / £10,385.34 incl. estimates, day 61** (unchanged); 15 of 16 post-21 Oct bookings below policy | 1.00x before visible discounts; weekly 0.85; monthly 0.80 | 2026-12-31 |
| P13 Monthly discount | **25% on both listings** (ninth day on 3090701) | 20% (policy) | 2026-12-29 |
| Airbnb gaps beyond the public card | **£1,637.68** (partly estimates; carried) | breakdowns received | 2026-12-30 |
| Engine cuts with no setting change (overnight) | **about £751** on sellable open nights (SEG -£388, P11 -£150, P05 -£105, P04 -£84, 3064856 -£24); 3090701 +£46; **OBA -20% on SEG / P11 / P04** | £0 where the flat is ahead of its market (Market Driven, recency off) | 2026-12-31 |
| Manual saves since 28 Dec 06:00Z | **0** (Reyhan's 27 Dec 12 entries all still live) | each confirmed or reverted | 2026-12-29 |
| PriceLabs refresh | **t-pl-push-1811 day 42: P14 not stuck (24h01m44s; yesterday's stale reading corrected); 7 listings 6-8 min over 24 h; Vrbo P11 copy about 24h05m; P11 47h21m21s upper bound; job drifting** | rule decided; trigger explained; 3 clean mornings | 2026-12-30 |
| PriceLabs = Smoobu (mapped open nights) | **0 nights over £2**; 3090701 / SEG / EW / P03 unverifiable | 0 | daily |
| P13 twins distinct | **Identical on 16 nights (13-27 Jan, 27 Feb); identical Airbnb cards 25-28 Jan (£548.79)** | always different (policy) | 2026-12-29 |
| Unsellable nights (next 60) | **0 orphans; 10 unsellable arrivals outside policy / numbers-only nights** (P20 7 / 30 Jan, 20-21 Feb; P05 11 / 27 / 28 Jan, 5 Feb; P11 30-31 Jan) (+ P04 13-14 Jan policy; P06 11-12 and 29-30 Jan numbers only) | 0 outside policy | 2026-12-30 |
| Barking listing risk | **Synced 1657 gone (HTTP 410, day 2); unsynced 1455 still sells booked 2-3 Jan (the in-house stay's last nights) and 15-17 Jan (day 60)** | one synced P04 Airbnb listing; 0 booked nights on sale | 2026-12-29 |
| Unmapped live listings | **3** (Scott Ellis; Eagle Wharf 13 / 19) | 0 | 2026-12-31 |
| Eagle Wharf / SEG card vs like-for-like | **SEG 2-5 Jan kept P50 / -6%; 3-24 Jan kept P0 / -35% and £83.24 below the cancelled stay; February kept P0; EW13 February kept P9-P30, wider P41-P51; EW monthly 0.68** | -10% or better; no card under the floor | 2026-12-31 |
| Missed compression | **£64.5 / 10 unit-nights** (£49.9 / 7 excluding below-STLY nights; about £36.5 / 6 without the P04 27 Feb artefact); half term £29.0 / 8 | under 5 nights and under £30 | 2026-12-31 |
| RGI | **UNKNOWN** (no comp occupancy; kpi_pack RGI null) | above 1.10 on every property | data by 2026-12-31; target 2027-03-31 |
| Rating (Airbnb, 9+ reviews) | 4.21-4.74 (P05 4.74 from 43); comp medians 4.50-4.83; P20 5.0 (6); SEG / EW 0 reviews | 4.8 / Booking.com 9.3, then top decile | 2027-01-31 |
| Direct share | **1.47%** (carried) | 5% | 2027-06-30 |
| Search placement (Booking.com, 24 Oct, policy) | P12 1/937, P13 23/69, P20 49/103, P11 91/313 (not re-measured) | page 1 on area search | 2026-12-31 |

## Data gaps (get the data)
1. **P04 Airbnb:** why 1657859794156786222 returns HTTP 410 (unlisted, snoozed, suspended or removed, and by whom), and whether the 27 Dec-4 Jan (in residence) and 15-18 Jan reservations are intact on Airbnb: NOT CHECKED. 1455's checkout step was not run, so its bookability is NOT VERIFIED. Why 1455 is not returned for 30 Dec-1 Jan (closed or minimum stay): NOT CHECKED. Its fees, discounts and own bookings (not in Smoobu): NOT CHECKED. Whether 1657 is still linked in PriceLabs / Smoobu (no channel field in `listing_data`): NOT CHECKED. Source: Airbnb hosting dashboard > Listings and Reservations; 1455 calendar; Smoobu > Channel Manager (rows 1-2).
2. **Booking.com live:** NOT CHECKED (AWS WAF challenge at 07:01:58Z; not retried, not bypassed). Unverified: Standard vs Smoobu (+15%), plan minimums and rate-plan restrictions (Room 1770470801), the stacks behind the P20 22-28 Feb, SEG, P06 and P11 stays, the SEG 3-24 Jan cancellation fee or payout, and whether the Visibility Booster is on for P06 in January. Source: Booking.com extranet (rows 3, 5, 26-29).
3. **Airbnb breakdowns:** which layers make P05 18-24 Apr exactly 0.765 and P20 17-22 Jan exactly 0.850: NOT CHECKED. Source: Airbnb > Reservations > price details (row 6).
4. **PriceLabs schedule:** `last_date_pushed` keeps only the latest push, so every interval is an upper bound; whether P11 (3064196) pushed on 28 Dec is NOT CHECKED; the scheduled refresh time per listing and the cause of the drift are UNKNOWN; the seven listings due at 07:55Z / 08:16Z were not re-read. Source: PriceLabs support; PriceLabs > Sync status (row 8).
5. **OBA:** why the occupancy-based adjustment stepped to -20% on SEG, P11 and P04 with no booking (SEG yesterday about -14/-15% is back-solved, an estimate), and which occupancy it reads (blocked nights counted?): UNKNOWN. No `reason` pull on 3064856 3-12 Jan or on P05's -£105. Source: PriceLabs support; `get_listing_prices` with `reason`; Customizations (rows 14, 19).
6. **SEG DSO history:** only the -4% on 12 Jan is confirmed before Reyhan's -5%; the +£79 revert value is an estimate. Source: PriceLabs 3588993 > Date-specific overrides (row 3).
7. **Smoobu blocks and touches:** who made the P05 29 Dec and EW13 3 Jan "Blocked channel" records (27 Dec 12:33 / 10:15 (Smoobu)) and why; the content of the P20 19-26 Dec record touch at 29 Dec 04:37:05 (Smoobu): NOT CHECKED. Source: Smoobu > Calendar > record history; you (rows 22, 42).
8. **Other authors not in the data:** who changed 3090701 Monthly 20% -> 25%; whether anyone besides Reyhan uses the PriceLabs login (25 Dec: two different IP addresses on one login; 26-27 Dec: one IP address on one login; no log entry since 28 Dec 06:00Z). Source: Airbnb host activity; PriceLabs account users / you (rows 7, 16).
9. **EW long stays and the Airbnb layer:** EW19's -£1,183.20 is an estimate; the 0.765 / 0.800-0.812 / 0.900 / 0.7225 tiers are inferred from exact fits, not read as settings. Source: Airbnb host > Reservations; Smoobu > Channel Manager > Airbnb > Default pricing rules (row 6).
10. **P12:** owner agreement on the handback date; Booking.com and Vrbo status. NOT CHECKED. Source: you; Vrbo host dashboard; Booking.com extranet (row 4).
11. **Vrbo** (proxy refused, 403), **Agoda** (not live) and **Direct** (no URL): NOT CHECKED. The Vrbo +8% and Direct -10% figures are unconfirmed defaults; same-date "direct is cheapest" cannot be tested.
12. **Comps:** thin samples: EW19 30 Dec kept n 1, wider n 6; SEG 2-5 Jan kept n 2; P05 Valentine kept n 2; P05 2-6 Feb kept n 2; P13 15-18 Jan n 4 (one comp not returned, one at a -51% promotion); P20 16 Jan wider sample mostly unrated. P04 is positioned on a room + £142 estimate (1.00x), an upper bound. P09 / P15 comps unpriced.
13. **RGI** needs comp occupancy (PriceLabs Competitor Listings / Market Dashboard). Pace is usable only for P11, P12 (continuing) and P13, where STLY is incomplete; no STLY for P01, P04, P05, P06, P14, P20, SEG, EW13, EW19.
14. **Events:** search-result summaries from official domains; no full page reads; attendance used only where the organiser states it (London Marathon). UNVERIFIED list in Growth plays. London half-term dates verified on four borough pages; other boroughs NOT CHECKED.
15. **Window coverage:** `prices.csv` starts 30 Dec (tonight comes from Smoobu and one live read); the 180-night floor / ceiling share is NOT CHECKED (60-night files); after 26 Feb own prices exist only for some listings (market ^ pulls) and for P05 in April.
16. **P15-P19:** the second Smoobu and PriceLabs accounts are not connected (t-unmapped).
17. **Process note:** every PriceLabs call went one per message today **except one slip by comp-west: two read-only `get_listing_date_overrides` calls (3090701 and 3064856) in one message; both returned 200.** No write, sync or refresh was made. The occupancy analyst used one read-only `get_pms_reservations` call (bookings made 28-29 Dec; no guest data copied).
18. **Data hygiene:** kpi_pack `direct_share`, `channel_mix` and `pickup_7d` are null; `booked_price` moves daily, so paid-vs-price lines drift without a booking; Smoobu pagination fault day 33; **the Smoobu UTC+1 offset rests on one or two records, and today the PriceLabs feed shows 03:08Z for the P05 booking with the same digits as Smoobu's 03:08 (Smoobu), which fits Smoobu = UTC unless PriceLabs copies the string: NOT CHECKED**; the Booking.com 37 / 20 / 17 count is carried, not recounted (a-tidy).

```json
{
 "scoreboard": {
  "note": "29 Dec 2026. Last 30 nights = 29 Nov-28 Dec, 14 Smoobu units (kpi_pack portfolio_last30: 141 - 8 + 7 = 140; £32,824.90 - £1,768.21 + £2,038.54 = £33,095.23, pack £33,095.22). Last 365 from kpi_pack portfolio_last365 (2,326 - 3 + 6 = 2,329; £441,002.22 - £800.58 + £1,903.95 = £442,105.59, pack £442,105.60). Forward figures from Smoobu 29 Dec, handback-aware unless stated; total_gbp is room only; SEG / EW unmapped and not in the portfolio totals. Proposals only: nothing was changed in PriceLabs, Smoobu or any OTA.",
  "items": [
   {
    "label": "Occupancy, last 30 (29 Nov-28 Dec, 14 units)",
    "value": "33.3% (140 n; 28 Dec 33.6%, 141 n)"
   },
   {
    "label": "ADR, last 30",
    "value": "£236.39 (28 Dec £232.80)"
   },
   {
    "label": "RevPAR, last 30",
    "value": "£78.80 (28 Dec £78.15)"
   },
   {
    "label": "Revenue, last 30",
    "value": "£33,095.22"
   },
   {
    "label": "Last 365",
    "value": "2,329 n / £442,105.60 / 49.1% / ADR £189.83 / RevPAR £93.17"
   },
   {
    "label": "Booked next 30 (handback-aware)",
    "value": "31.1% (65/209, £14,756.90); continuing 30.5% (73/239, £16,404.07)"
   },
   {
    "label": "Booked next 60 (handback-aware)",
    "value": "23.5% (92/392, £20,246.92); continuing 22.1% (100/452, £21,894.09)"
   },
   {
    "label": "Forward ADR / RevPAR next 30",
    "value": "£227.03 / £70.61; next 60 £220.08 / £51.65"
   },
   {
    "label": "Pickup since 28 Dec",
    "value": "0 bookings / 0 n / £0; no cancellation"
   },
   {
    "label": "Pickup 7 days (mapped)",
    "value": "6 bookings / 37 n / £9,911.56"
   },
   {
    "label": "Scott Ellis next 30",
    "value": "13.3% (4/30, £1,605.74) vs NW8 31%"
   },
   {
    "label": "Airbnb hidden layers",
    "value": "£7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16; day 61"
   },
   {
    "label": "Engine cuts overnight",
    "value": "about £751 (OBA -20% on SEG / P11 / P04)"
   },
   {
    "label": "PriceLabs refresh",
    "value": "P14 not stuck (24h01m44s; correction); job drifting; P11 47h21m21s upper bound"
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
   "title": "Unchanged 29 Dec (row 42): before Agoda goes live, size its commission against the Booking.com net (P20 22-28 Feb netted £64.13 per £100 Smoobu)",
   "gbp": null
  },
  {
   "id": "a-airbnb-rules",
   "status": "open",
   "prop": "P20 P12 P13 P05 P06 P08 P04 EW13 EW19 SEG",
   "priority": "critical",
   "title": "Day 61 (row 6): ledger unchanged £7,786.48 confirmed / £10,385.34 incl. estimates; 15 of 16 post-21 Oct bookings below policy; no new booking. Read the P05 18-24 Apr (0.765) and P20 17-22 Jan (0.850) breakdowns first, then the Smoobu Default pricing rules; change nothing until read",
   "gbp": 7786.48
  },
  {
   "id": "a-amenities",
   "status": "open",
   "prop": "P04 P09 P12 P13 P20",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 42): free Airbnb fixes (lift P13 / P04 / P12; view / balcony)",
   "gbp": null
  },
  {
   "id": "a-bcom-cancel",
   "status": "open",
   "prop": "P12 P11 P04",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 28): Booking.com 37 / 20 / 17 since 24 Oct carried (recount NOT CHECKED); SEG 3-24 Jan cancellation fee or payout still NOT CHECKED (WAF 07:01:58Z); no new cancellation",
   "gbp": null
  },
  {
   "id": "a-deposit",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 42): deadline passed (20 Nov); no decision recorded",
   "gbp": null
  },
  {
   "id": "a-discount-cut",
   "status": "open",
   "prop": "P04 P05 P09 P11 P12 P20 P06",
   "priority": "high",
   "title": "Updated 29 Dec (row 17): no cut removed, no new cut; P11 3-14 Jan -10% -> -5% (£709 -> about £748, £304 -> about £321, £686 -> about £726; +£96 list); February hold; EV £14",
   "gbp": 14.0
  },
  {
   "id": "a-eaglewharf-0212",
   "status": "open",
   "prop": "Eagle Wharf 13 (3593000) / 19 (3593001), unmapped",
   "priority": "high",
   "title": "Day 28 (rows 11, 22): EW13 28 Dec lapsed unsold at min 2 (part moot); 3 Jan confirm the Smoobu block (no price ask); 8-22 Feb -5% -> 0% (+£160); 23-28 Feb -5% recognised; EW19 30 Dec hold £338 min 1 (about £273 your call); floor 150 -> 165; offer and mapping your call",
   "gbp": 78.0
  },
  {
   "id": "a-extra-guest",
   "status": "open",
   "prop": "P11 P13 P05 P04",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 42): P05 18-24 Apr £120 additional-guest fee: confirm or record",
   "gbp": null
  },
  {
   "id": "a-p04-dec-0912",
   "status": "open",
   "prop": "P04",
   "priority": "high",
   "title": "Updated 29 Dec (row 10): 4-14 + 18 Jan -10% -> 0% (£1,399 -> about £1,554); 19-31 Jan -10% -> -5% (£1,645 -> about £1,736; revised from 0%); 1-17 Feb -5% -> -2% (+£77); 18-20 Feb -5% -> +5% (+£52); OBA -20% on 12 Jan; Booking.com only while 1657 is gone; EV £93 upper bound",
   "gbp": 93.0
  },
  {
   "id": "a-p04-monthly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 42): Booking.com Monthly-plan 28-night minimum not evidenced as enforced (WAF)",
   "gbp": null
  },
  {
   "id": "a-p05-earlybird",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 37): visible 12% early booking not in policy: yours, or 0%; P05 18-24 Apr paid 0.765 = 0.90 x 0.85 (now matched to PriceLabs booked_price £3,737)",
   "gbp": null
  },
  {
   "id": "a-p06-reopen-0912",
   "status": "open",
   "prop": "P06",
   "priority": "critical",
   "title": "Day 21 (row 5): -2% on 4-10 and 21-30 Jan still live; 19 open nights £4,398, 10 Jan on the £200 floor; confirm (with a guest-paid floor and the Visibility Booster answer) or revert",
   "gbp": null
  },
  {
   "id": "a-p11-bcom-stack",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 28): no Booking.com discount change proposed (policy); open the P20 22-28 Feb (0.754), SEG 29 Dec-2 Jan (0.713, arrives today), P06 13-21 Jan and P11 1-7 Feb reservations to see which plans stacked",
   "gbp": null
  },
  {
   "id": "a-p12-handback-0412",
   "status": "open",
   "prop": "P12",
   "priority": "critical",
   "title": "Day 26, decide today (row 4): no PriceLabs action since 26 Dec; Airbnb returned on 11 of 21 stays; 53 open nights £10,828 to 27 Feb; continuing 8/30 = 26.7%, pace -36.6%; handed back or continuing",
   "gbp": null
  },
  {
   "id": "a-p12-hold",
   "status": "open",
   "prop": "P12",
   "priority": "high",
   "title": "Only if P12 continues (row 23): 6-9 Jan -10% -> 0% (+£90); 10-14 Jan -10% -> -5% (+£53); hold from 15 Jan; conditional EV £29",
   "gbp": null
  },
  {
   "id": "a-p13-base-0312",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Nineteenth day (row 34): keep base 270 on both twins and record it; rec rose to 254 / 258, a cut not supported (+26.2% vs P50 £214; 21-24 Jan P0 at today's base)",
   "gbp": null
  },
  {
   "id": "a-p13-record",
   "status": "open",
   "prop": "P20 P04 P12 P11 P13",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 25): record darts_override_24oct scope; P20 base 330 vs policy 350; P13 base; the engine prices the twins £28-£29 apart on 3-12 Jan",
   "gbp": null
  },
  {
   "id": "a-p20-conversion",
   "status": "open",
   "prop": "P20",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 35): 5.0 (6) vs comp median 4.705 (20); read and answer the sixth review",
   "gbp": null
  },
  {
   "id": "a-p20-dec-0212",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Re-sized 29 Dec (row 12): 3-5 Jan -10% -> 0% (about 239 / 238 / 227, +£71); 6-7 Jan -10% -> -5% (+£22); 16 Jan +50% -> 0% (about £199) with min 1 kept; 22-23 Jan hold; 24-27 Jan -8% -> -4% (+£39); EV £60",
   "gbp": 60.0
  },
  {
   "id": "a-reyhan-1312",
   "status": "open",
   "prop": "P05 P04 P20 P06 EW13",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 42 / Base review): P05 base 580 record it; P04 base 200 vs your 220; P20 330 vs your 350",
   "gbp": null
  },
  {
   "id": "a-reyhan-1612",
   "status": "open",
   "prop": "P12 P11 P13 P20 P04 SEG EW13 EW19",
   "priority": "high",
   "title": "Updated 29 Dec (row 14): P13 15-18 Jan both £175.33 = P25 / -9.9% (was P0 for twelve days) on a comp-median fall (n 4); recommended 15-24 Jan 0% on 3064856 / -1% on 3090701",
   "gbp": null
  },
  {
   "id": "a-reyhan-1912",
   "status": "open",
   "prop": "P04 P20 SEG EW13 EW19 P12 P11",
   "priority": "high",
   "title": "Updated 29 Dec (rows 10, 12): P04 4-31 Jan -10% still live (row 10); P20 3-7 Jan -10% / 15-27 Jan -8% still live (row 12)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2011",
   "status": "open",
   "prop": "P04 P13 P11 P05 P06",
   "priority": "high",
   "title": "Updated 29 Dec (row 12): P20 7-17 Feb -2% recognised (hold; withdrawn today: comp-east's own estimate puts 12-18 Feb +5% to +8% over medians; min 4 binds); P05 February superseded; SEG part withdrawn",
   "gbp": null
  },
  {
   "id": "a-reyhan-2012",
   "status": "open",
   "prop": "P05 P04 P13 EW13 SEG P11 P06 P12 EW19",
   "priority": "high",
   "title": "Ninth day, not reverted (rows 9, 10, 14): P05 January -15% / -10% (row 9), P04 January (row 10), P13 January (row 14)",
   "gbp": 243.0
  },
  {
   "id": "a-reyhan-2112",
   "status": "open",
   "prop": "EW13 P11",
   "priority": "high",
   "title": "Eighth day (rows 11, 20): EW13 28 Dec part moot (lapsed unsold at min 2); 3 Jan part moot while blocked; still open: P11 30 Jan min 2 / 31 Jan min 1; EW13 February in row 11",
   "gbp": null
  },
  {
   "id": "a-reyhan-2312",
   "status": "open",
   "prop": "P12 SEG EW13 P20 P06 P11",
   "priority": "high",
   "title": "Updated 29 Dec (row 7): 25 Dec saves still open: P11 3-14 Jan -10% (row 17); P14 minimum 565 -> 536 (Smoobu £536 on 60 of 60 open nights; confirm or revert); login question open (25 Dec: two different IP addresses on one login)",
   "gbp": null
  },
  {
   "id": "a-reyhan-2712",
   "status": "open",
   "prop": "P05 P13 P12 P06",
   "priority": "high",
   "title": "Updated 29 Dec (rows 7, 14, 15): P13 8-9 and 15-31 Jan -8% copied to the twin still live (rows 14-15); P05 parts superseded by a-reyhan-2812",
   "gbp": 18.0
  },
  {
   "id": "a-reyhan-2812",
   "status": "open",
   "prop": "P05 P06 P20 SEG EW13",
   "priority": "high",
   "title": "Updated 29 Dec (rows 3, 5, 7, 9, 11, 12): all 12 saves of 27 Dec still live, none since: P05 4-7 / 24-28 Jan -15%, 2-3 Feb -8% (revert: +£653 list, EV £243); P05 11-25 Feb -1% recognised; P06 -2% (row 5); P20 16 Jan +50% -> 0% (min 1 kept), 18-21 Feb min 3 recognised; SEG -5% revert to pre-save; EW13 27-28 Dec moot (lapsed); EW13 8-22 Feb 0%, 23-28 Feb recognised: confirm or revert",
   "gbp": 243.0
  },
  {
   "id": "a-tidy",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Updated 29 Dec (row 42): P05 18-24 Apr now in PriceLabs (fixed part); new: P20 19-26 Dec record touched 29 Dec 04:37:05 (Smoobu) with no field change; P14 rec base is 531 (28 Dec report said 524); who made the P05 29 Dec and EW13 3 Jan blocks NOT CHECKED; SEG / EW not in id_map; pagination fault day 33",
   "gbp": null
  },
  {
   "id": "a-titles",
   "status": "open",
   "prop": "P20 P04 P12 P05 P11 P13",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 42): titles for Barking and Camden; P05 Airbnb title",
   "gbp": null
  },
  {
   "id": "t-airbnb-flex15-1611",
   "status": "open",
   "prop": "P06 P20 P05",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 36): extra 15% £318.33 on P20 27 Dec-3 Jan; P20 17-22 Jan (0.850) and P05 18-24 Apr (0.765) show the same 15% layer; Flexible-test comparison overdue",
   "gbp": 318.33
  },
  {
   "id": "t-bcom-breakdown-1511",
   "status": "open",
   "prop": "P13 P12",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 28): open the P20 22-28 Feb breakdown (0.754 of Smoobu) and the SEG 29 Dec-2 Jan breakdown (0.713)",
   "gbp": null
  },
  {
   "id": "t-bcom-markup-2511",
   "status": "open",
   "prop": "P12 3588993 P11",
   "priority": "high",
   "title": "0 of 5 (Booking.com WAF 07:01:58Z) (row 29): screenshot Standard = ceil(Smoobu x 1.15): Scott Ellis 3-6 Jan now £311 / £304 / £291 / £294 (28 Dec figures stale); P06 13-20 Jan",
   "gbp": 136.02
  },
  {
   "id": "t-bcom-minstay-1811",
   "status": "open",
   "prop": "P04 (check all)",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 28): not verified (WAF 07:01:58Z); confirm NR 3 / Weekly 7 / Monthly 28 / NR Weekly 7 minimums",
   "gbp": null
  },
  {
   "id": "t-cleaning-commission",
   "status": "open",
   "prop": "P11 P12",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 42): P20 22-28 Feb commission 15.0% of room + £150 cleaning (17.1% of room); P06 13-21 Jan 18.0% of room + cleaning carried",
   "gbp": null
  },
  {
   "id": "t-comps",
   "status": "open",
   "prop": "Portfolio",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 41): no replacement (all stored comp pages HTTP 200); P09 three and P15 one comp unpriced; our own P04 1657 is gone (row 2); enable PriceLabs Competitor Listings for RGI",
   "gbp": null
  },
  {
   "id": "t-ew-longstay-1812",
   "status": "open",
   "prop": "EW13 EW19 (unmapped)",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 6): EW13 4 Jan-8 Feb -£750.24 exact (arrives in 6 days); EW19 31 Dec-21 Feb -£1,183.20 estimate (arrives in 2 days); payouts fixed; stop last-minute rules on 28+ night stays",
   "gbp": 750.24
  },
  {
   "id": "t-feb-compression-2312",
   "status": "open",
   "prop": "P05 P11 P13 P20",
   "priority": "medium",
   "title": "Seventh day, re-scoped (row 18): P13 14-15 Feb +5% (+£36) and 20 Feb +3% (+£11) on both twins; 16 Feb hold; P05 17-18 Feb withdrawn (SJW +0.7 / -0.8); 14 Mar dropped; EV £4",
   "gbp": 4.0
  },
  {
   "id": "t-gapfill-2012",
   "status": "open",
   "prop": "SEG EW19 EW13 P11 P20 P05",
   "priority": "medium",
   "title": "Updated 29 Dec (row 20): EW13 28 Dec lapsed (moot); still: P20 7 / 30 Jan min 1, 20 Feb min 2 / 21 Feb min 1; P11 30-31 Jan; P05 11 / 27-28 Jan / 5 Feb; P05 24-28 Apr: do not discount (only 24-29 Apr can sell); record the rule",
   "gbp": null
  },
  {
   "id": "t-p02-vrbo",
   "status": "open",
   "prop": "P02",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 40): Notting Hill Vrbo copy push on, last push 24 Feb 2026 (308 days): keep or remove",
   "gbp": null
  },
  {
   "id": "t-p04-1657gone-2812",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 2, not fixed (row 2): 1657859794156786222 still HTTP 410 (channel 07:01:38Z; comp-east 06:57:22Z / 07:00:39Z / 07:00:43Z); 0 of 158 searches; no relist within 0.25 km; find why, check the 27 Dec-4 Jan and 15-18 Jan stays, relist if a mistake, confirm the Smoobu link to 3562176",
   "gbp": null
  },
  {
   "id": "t-p04-doublebook",
   "status": "open",
   "prop": "P04",
   "priority": "critical",
   "title": "Day 60, not fixed (row 1): unsynced 1455 on sale over booked 2-3 Jan and 15-17 Jan at identical totals (2-4 Jan £451.77; 15-18 Jan £543.57); 2-3 Jan are the last nights of the in-house 27 Dec-4 Jan stay; block 2-4 and 15-18 Jan today, then unlist or map",
   "gbp": null
  },
  {
   "id": "t-p04-weekly",
   "status": "open",
   "prop": "P04",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 39): Barking Weekly 18% -> 15% (policy); last-minute 15% keep or 0%; apply to whichever P04 listing is live after row 2",
   "gbp": 244.33
  },
  {
   "id": "t-p05-0609",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 42): St John's Wood 6-9 Nov paid 0.639x PriceLabs: send the price breakdown",
   "gbp": null
  },
  {
   "id": "t-p05-0611feb-0412",
   "status": "open",
   "prop": "P05",
   "priority": "critical",
   "title": "Unchanged 29 Dec (row 21): check only: Airbnb guest breakdowns of P05 12-21 Jan, 6-11 Feb, 1 Feb; P20 31 Jan-7 Feb, 8-16 Jan; P06 27 Dec-4 Jan; EW19 22 Dec",
   "gbp": 1637.68
  },
  {
   "id": "t-p05-los",
   "status": "open",
   "prop": "P05",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 37): long stay 10% from 5 nights live; P05 18-24 Apr paid 0.765 = 0.90 x 0.85; keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p05-valentine-2211",
   "status": "open",
   "prop": "P05",
   "priority": "high",
   "title": "Day 38, stage 1 narrowed (row 13): 13-14 Feb -1% -> +10% (425 / 401 -> about 472 / 446, +£92); 15 Feb -1% -> +3% (+£16); 16 Feb hold (SJW fell 2.3-2.4 pts on 15-16 Feb); EV £38",
   "gbp": 38.0
  },
  {
   "id": "t-p06-review-2711",
   "status": "open",
   "prop": "P06",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 35): P06 4.36 (14) vs comp median 4.68 (36.5)",
   "gbp": null
  },
  {
   "id": "t-p11-block2029-2311",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 27): confirm Camden is not handed back and record it; gates row 17",
   "gbp": null
  },
  {
   "id": "t-p11-cancel-0612",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 32): payout on the cancelled 9-14 Dec stay and Standard terms NOT CHECKED; stricter terms inside 14 days your call",
   "gbp": null
  },
  {
   "id": "t-p11-ext-0912",
   "status": "open",
   "prop": "P11",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 30): Booking.com 9-14 Dec stay, £502.80 for 5 n: open the reservation (about £345-£521 at stake, estimate)",
   "gbp": null
  },
  {
   "id": "t-p13-alt-0212",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 31): Airbnb 28 Nov-1 Dec reduced after check-out; check Earnings > Transaction history (£260.30 not verified)",
   "gbp": null
  },
  {
   "id": "t-p13-commission",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 42): Shepherd's Bush 12-16 Oct commission 26.3%: re-test",
   "gbp": null
  },
  {
   "id": "t-p13-los5",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 38): long stay 10% on 5+ nights on both twins: keep and record, or 0%",
   "gbp": null
  },
  {
   "id": "t-p13-monthly25-0512",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Ninth day on 3090701 (row 16): Airbnb Monthly 25% on both P13 listings -> 20% (policy); 3-31 Jan -£219.15 / -£232.70 vs 20%; 4 Jan-1 Feb -£220.80 / -£232.75",
   "gbp": null
  },
  {
   "id": "t-p13-parent-2712",
   "status": "open",
   "prop": "P13",
   "priority": "high",
   "title": "Not done 29 Dec (row 15): 3090701's DSO rows still copy the parent (26 Dec 19:56:12Z / 19:56:16Z save times); 16 identical open nights (13-27 Jan, 27 Feb); identical Airbnb cards 25-28 Jan £548.79; give 3090701 its own rows, then 13-14 and 25-27 Jan -9%, 27 Feb -6%",
   "gbp": null
  },
  {
   "id": "t-p13-review-2311",
   "status": "open",
   "prop": "P13",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 35): 3090701 4.46 (13), 3064856 4.21 (14) vs comp median 4.76 (17)",
   "gbp": null
  },
  {
   "id": "t-p20-delivery",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 42): delivery date (or cancelled) not given; update policy",
   "gbp": null
  },
  {
   "id": "t-p20-guests-1911",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Day 41 (row 24): Airbnb capacity 6 vs policy max 4 guests: confirm or revert",
   "gbp": null
  },
  {
   "id": "t-p20-minstay-2711",
   "status": "open",
   "prop": "P20",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 33): live 3-7 Jan min 2, 15-27 Jan min 3, 28-30 Jan min 2, 1-17 and 22-28 Feb min 4, 18-21 Feb min 3; 12-15 / 15-18 Feb not purchasable at min 4; state the rule",
   "gbp": null
  },
  {
   "id": "t-pl-1819dec-0412",
   "status": "open",
   "prop": "P13 SEG EW13 P11 P20 P12",
   "priority": "high",
   "title": "Updated 29 Dec (row 19): OBA at -20% in the reason reads on SEG (2-6 Jan), P11 (3-14 Jan) and P04 (12 Jan) with no booking; about £751 unlogged engine cuts overnight; OBA Market Driven on P05, P20 and P04 (ahead of market); ask PriceLabs about the -20%; leave SEG / P11 OBA until answered; recency off",
   "gbp": null
  },
  {
   "id": "t-pl-push-1811",
   "status": "open",
   "prop": "P04 P05 P06 P11 P13 P20",
   "priority": "high",
   "title": "Day 42 (row 8): correction: P14 pushed 28 Dec 06:59:09Z (14 s after the 28 Dec check) and 29 Dec 07:00:53Z (24h01m44s), not stuck; Vrbo P11 copy about 24h05m; P11 47h21m21s upper bound (28 Dec push NOT CHECKED); 7 listings 6-8 min over 24 h; job start drifted to 06:23:53Z; P05 18-24 Apr now registered; ask support",
   "gbp": null
  },
  {
   "id": "t-seg-bcom-1112",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "high",
   "title": "Unchanged 29 Dec (row 26): read Room 1770470801 rate-plan restrictions (min stay, min stay from arrival, max stay, min advance, CTA / CTD)",
   "gbp": null
  },
  {
   "id": "t-seg-cancel-2712",
   "status": "open",
   "prop": "SEG",
   "priority": "critical",
   "title": "Day 3 (row 3): no sale into 2-30 Jan (29 of 29 open); next 30 4/30 = 13.3% vs NW8 31%; engine 2-30 Jan -£187 (OBA -20%); 3-24 Jan Airbnb card £3,745.44 = £83.24 below the cancelled stay; revert Reyhan's -5% to the pre-save DSOs (+£79 est.; else 0%, +£386); keep the offer, add nothing; fee / payout NOT CHECKED; EV £8",
   "gbp": 8.0
  },
  {
   "id": "t-seg-fee-1312",
   "status": "open",
   "prop": "3588993 (unmapped)",
   "priority": "medium",
   "title": "Day 17 (row 26): every Scott Ellis Airbnb card = 0.720 x Smoobu + £165 per stay vs £150 cleaning; find the £15",
   "gbp": null
  },
  {
   "id": "t-unmapped",
   "status": "open",
   "prop": "P15-P19",
   "priority": "medium",
   "title": "Unchanged 29 Dec (row 42): connect the second Smoobu and PriceLabs accounts (P15-P19)",
   "gbp": null
  }
 ],
 "finds": [
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Synced Barking Airbnb listing 1657859794156786222 still returns HTTP 410 (07:01:38Z), second day; 0 of 28 P04 searches; comp-east agrees (HTTP 410 at 06:57:22Z / 07:00:39Z / 07:00:43Z; 0 of 130 searches; no relist within 0.25 km)",
   "evidence": "Airbnb room page and searches 29 Dec; comp-east"
  },
  {
   "agent": "channel",
   "severity": "critical",
   "ref": "P04",
   "title": "Unsynced 1455 still sells over booked 2-3 Jan and 15-17 Jan at identical totals for an eighth day (2-5 / 2-4 / 3-5 Jan £599.41 / £451.77 / £419.64; 15-18 Jan £543.57); 2-3 Jan are the last two nights of the in-house 27 Dec-4 Jan stay, so a sale over 2 Jan double-books an occupied flat",
   "evidence": "Airbnb searches 06:59:19-07:00:05Z; comp-east 06:57:36-06:57:51Z; reservations.csv"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG engine 2-30 Jan -£187 overnight with no save; reason: seasonality -26/-27%, demand +1% to +50%, OBA -20%, DSO -5%; 2 Jan £404 -> £378",
   "evidence": "get_listing_prices reason (refresh 28 Dec 08:16:14Z); prices.csv"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG Airbnb 3-24 Jan card £3,745.44 (0.720 of £5,202) is £83.24 below the cancelled 3-24 Jan stay's £3,828.68 room; 0.720 on 10 of 10 test stays",
   "evidence": "Airbnb cards 29 Dec"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "SEG",
   "title": "SEG no sale into 2-30 Jan; next 30 4/30 = 13.3% vs NW8 31%; NL 3-bed all 24 nights 2-25 Jan between P25 and P50; recommend(0.17, 0.31) fix-listing on every stay: revert the -5%, keep the offer, add nothing",
   "evidence": "comps; market.csv; Smoobu"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P11",
   "title": "P11 3-14 Jan engine -£83 (OBA -20% on DSO -10%; now £1,699); recommend fix-listing on every stay to 19 Feb; NL 12 of 12 nights under P25; revert to -5%",
   "evidence": "get_listing_prices reason (refresh 29 Dec 06:51:26Z); comps"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 12 Jan reason: seasonality -15%, demand -4%, OBA -20%, DSO -10%; £118 vs uncustomized £167; engine -£84 on 4-12 Jan with no save; P04 booked 30% vs market 18%",
   "evidence": "get_listing_prices reason; prices.csv"
  },
  {
   "agent": "comp-east",
   "severity": "high",
   "ref": "P04",
   "title": "P04 4-15 Jan all-in -13% to -15% vs comp median (P25-P29) and at or below market P25; 19-31 Jan now about at the median (19-31 Jan revised to -5%); Barking 18-20 Feb +22 to +24 vs STLY",
   "evidence": "comps; market.csv"
  },
  {
   "agent": "comp-central",
   "severity": "high",
   "ref": "P05",
   "title": "P05 4-12 Jan kept P0 on every stay (-10% to -17%); 25-28 Jan P0 / -12%; recommend raise +19.6% capped at the +9.6% line; 0% on January stays sits -2% to -5% under kept",
   "evidence": "comps; recommend()"
  },
  {
   "agent": "market",
   "severity": "high",
   "ref": "P13",
   "title": "Shepherd's Bush 2-BR +5.0 to +5.1 pts on every night 15-20 Jan in one day; January +10.2 vs STLY; 5-26 Jan +5.6 to +17.1",
   "evidence": "market.csv 28 vs 29 Dec"
  },
  {
   "agent": "comp-west",
   "severity": "medium",
   "ref": "P13",
   "title": "P13 15-18 Jan £175.33 now P25 / -9.9% vs £194.50 (n 4) because one comp was not returned and one shows a -51% promotion; 21-24 Jan P0 / -23.9% vs £235.67 (n 7)",
   "evidence": "comps; recommend()"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Twins show identical Airbnb cards on 25-28 Jan (£548.79 each); 16 open nights identical in PriceLabs (13-27 Jan, 27 Feb); 3090701 DSO rows still copy the parent",
   "evidence": "Airbnb cards 06:59:03Z; prices.csv; DSO rows"
  },
  {
   "agent": "channel",
   "severity": "high",
   "ref": "P13",
   "title": "Monthly 25% on both listings (ninth day on 3090701): 3-31 Jan -£219.15 / -£232.70 vs policy 20%",
   "evidence": "Airbnb cards"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P14",
   "title": "Correction: P14 pushed 28 Dec 06:59:09Z (14 s after the 28 Dec 06:58:55Z check) and 29 Dec 07:00:53Z (24h01m44s); yesterday's stale critical was a timing artefact",
   "evidence": "last_date_pushed 28 and 29 Dec"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Refresh job drifts: start 06:31:54Z on 27-28 Dec, 06:23:53Z today; P01 / P03 / P07 / P08 / P10 / P14 and Vrbo P12 6-8 min over 24 h; Vrbo P11 copy about 24h05m; P11 47h21m21s upper bound",
   "evidence": "last_date_pushed"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P05",
   "title": "P05 18-24 Apr now registered in PriceLabs (refresh 28 Dec 08:15:51Z; ADR £476.46; booked_price £3,737); paid 0.765",
   "evidence": "listings / prices.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "P14",
   "title": "P14 PriceLabs recommended base is 531 in listings.csv 27-29 Dec; the 28 Dec report's 524 is corrected",
   "evidence": "listings.csv"
  },
  {
   "agent": "pricelabs",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "About £751 unlogged engine cuts on sellable open nights overnight (SEG -£388, P11 -£150, P05 -£105, P04 -£84, 3064856 -£24); 0 log entries since 28 Dec 06:00Z",
   "evidence": "prices.csv 28 vs 29 Dec; get_user_logs"
  },
  {
   "agent": "pricelabs",
   "severity": "low",
   "ref": "P03",
   "title": "P03 engine -£265 is on blocked nights only; the 28 Dec -£160 was also on blocked nights (user_price -1 on all 60)",
   "evidence": "prices.csv"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "EW13",
   "title": "EW13 28 Dec lapsed unsold at min 2 (£235 stored after the fact); the min 1 asked since 22 Dec was never applied (now moot)",
   "evidence": "Smoobu; prices.csv"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "EW19",
   "title": "EW19 30 Dec £338 min 1 is £65 over the N1 1-BR P75 (£273) with one day to go; N1 -7.4 vs STLY; comp-central reads hold (kept n 1)",
   "evidence": "market.csv; comps"
  },
  {
   "agent": "comp-central",
   "severity": "medium",
   "ref": "EW13",
   "title": "EW13 8-22 Feb at -5%: kept P9-P30, wider P41-P51; undo to 0% (+£160); 23-28 Feb wider P40-P50: hold -5%",
   "evidence": "comps; market.csv"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P05",
   "title": "SJW 4-BR fell 2.3-2.4 pts on 15-16 Feb overnight (now +3.6 / +0.1 vs STLY); 13 / 14 Feb +17.2 / +10.6: Valentine narrowed to 13-15 Feb; 17-18 Feb +3% withdrawn",
   "evidence": "market.csv"
  },
  {
   "agent": "market",
   "severity": "medium",
   "ref": "P11",
   "title": "Masters snooker 10-17 Jan: P11 12 Jan £16.1 under F, the largest missed-compression gap; missed compression £64.5 / 10 unit-nights (about £36.5 / 6 without the P04 27 Feb artefact)",
   "evidence": "market.csv; events"
  },
  {
   "agent": "comp-east",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 3-6 Jan card P18 vs £262.33 (n 11); 16 Jan +50% room £299 = market P80; February 12-18 Feb all-in estimate +5% to +8% over comp medians (rise withdrawn; min 4 binds)",
   "evidence": "comps"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "P20",
   "title": "P20 next 30 18/30 = 60.0%, exactly on the Soft line (window roll); 19-26 Dec record touched 29 Dec 04:37:05 (Smoobu) with no field change",
   "evidence": "Smoobu"
  },
  {
   "agent": "occupancy",
   "severity": "high",
   "ref": "P12",
   "title": "P12 day 26 undecided; no PriceLabs action since 26 Dec; Airbnb returned on 11 of 21 stays; 53 open nights £10,828 to 27 Feb; continuing pace -36.6%",
   "evidence": "Smoobu; comp-east; pricelabs"
  },
  {
   "agent": "pricelabs",
   "severity": "high",
   "ref": "P06",
   "title": "P06 reopening unconfirmed day 21; -2% on 4-10 and 21-30 Jan live; 19 open nights £4,398; 10 Jan on the £200 floor",
   "evidence": "prices.csv; Smoobu"
  },
  {
   "agent": "occupancy",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Last 30 33.3% / ADR £236.39 / RevPAR £78.80 (140 n, £33,095.22): window roll only; next 30 handback-aware 31.1% (65/209); next 60 23.5% (92/392); pickup 0 since 28 Dec",
   "evidence": "kpi_pack; Smoobu"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Airbnb 14-day monitor (mapped) 5 / 26 n / £314.50 vs 6 / 44 / £190.41 (mix); excluding P05 -17.8%; all flats -4.6%; no drop of more than half",
   "evidence": "Smoobu"
  },
  {
   "agent": "channel",
   "severity": "medium",
   "ref": "Portfolio",
   "title": "Booking.com live NOT CHECKED (AWS WAF 07:01:58Z); markup 0 of 5 evidenced",
   "evidence": "Booking.com attempt"
  },
  {
   "agent": "market",
   "severity": "low",
   "ref": "Portfolio",
   "title": "UNVERIFIED events dropped: BLOK3, Arsenal v Liverpool date, Lunar New Year programme, UCL knockout dates, UFC Fight Night, 25-27 Mar O2 acts",
   "evidence": "web search summaries"
  },
  {
   "agent": "comp-west",
   "severity": "low",
   "ref": "Portfolio",
   "title": "Process: one slip: two read-only get_listing_date_overrides calls (3090701, 3064856) in one message, both 200; every other PriceLabs call went one per message; no write, sync or refresh",
   "evidence": "agent logs"
  },
  {
   "agent": "occupancy",
   "severity": "low",
   "ref": "Portfolio",
   "title": "reservations.csv 724 -> 723 data rows (a Dec 2025 P13 stay left the window); comp-west's 725 -> 724 counts the header line",
   "evidence": "reservations.csv"
  }
 ],
 "top5": [
  "Barking: block 2-4 Jan and 15-18 Jan on the unsynced 1455 now (day 60; booked 2-3 Jan are the last nights of the guest already in the flat), then find why the synced 1657 is gone (HTTP 410, day 2) and that its two stays are intact; relist if a mistake, then unlist 1455 or map it to 3562176",
  "Scott Ellis: revert Reyhan's 2-30 Jan -5% to the pre-save DSOs (3-24 Jan Airbnb card now £83.24 below the cancelled stay), keep the 20% offer, add nothing, read the cancellation fee; ask PriceLabs why the OBA went to -20% overnight (SEG -£388, P11 -£150, P04 -£84 with no booking or save)",
  "Decide P12 (day 26) and P06 (day 21; 10 Jan on the £200 floor); read the P05 18-24 Apr and P20 17-22 Jan Airbnb breakdowns then the Smoobu Airbnb rules (a-airbnb-rules, day 61, £7,786.48 confirmed); set both P13 Monthly discounts to 20% and give 3090701 its own DSO rows (identical Airbnb cards on 25-28 Jan)",
  "Confirm or revert Reyhan's 27 Dec saves (a-reyhan-2812): P05 4-9 Jan 0%, 21-24 Jan -8%, 25-28 Jan 0%, 2-3 Feb 0% (+£653 list); EW13 8-22 Feb 0%; P20 16 Jan +50% -> 0% with min 1; recognise P05 11-25 Feb -1%, P20 18-21 Feb min 3, EW13 23-28 Feb -5%",
  "Undo the PriceLabs discounts the comps reject and set OBA Market Driven on P05, P20 and P04: P04 4-14 + 18 Jan 0%, 19-31 Jan -5%, Feb -2% / +5% (Booking.com only until Airbnb is fixed); P20 3-5 Jan 0%, 6-7 Jan -5%, 24-27 Jan -4%; P13 15-24 Jan 0% / -1%; P11 3-14 Jan -5%; P05 13-14 Feb +10%, 15 Feb +3%"
 ],
 "per_property": [
  {
   "ref": "P01",
   "change": "Handed back; pushed 29 Dec 06:47:44Z with no save"
  },
  {
   "ref": "P02",
   "change": "Intentional block; push 29 Dec 00:07:47Z (23h55m08s); Vrbo copy last push 24 Feb 2026 (308 days)"
  },
  {
   "ref": "P03",
   "change": "Intentional block; Channex push 05:06:52Z (no save); engine -£265 on blocked nights only; below the 3-BR P25 on 57 of 60 dates"
  },
  {
   "ref": "P04",
   "change": "1657 still HTTP 410 (day 2); 1455 still on sale over booked 2-3 and 15-17 Jan (day 60), and 2-3 Jan are the in-house stay's last nights; engine -£84 (OBA -20%); next 30 30.0%"
  },
  {
   "ref": "P05",
   "change": "No sale, no save; 18-24 Apr now registered in PriceLabs; Reyhan's -15% / -8% still live; engine -£105; SJW 15-16 Feb fell 2.3-2.4 pts; next 30 48.3%"
  },
  {
   "ref": "P06",
   "change": "No save; -2% rows live; 19 open nights £4,398; 10 Jan on the £200 floor; next 30 46.7%"
  },
  {
   "ref": "P07",
   "change": "Intentional block; pushed 29 Dec 06:47:34Z; numbers only"
  },
  {
   "ref": "P08",
   "change": "Handed back; pushed 29 Dec 06:45:59Z"
  },
  {
   "ref": "P09",
   "change": "Handed back; pushed 29 Dec 06:33:58Z; three comps unpriced"
  },
  {
   "ref": "P10",
   "change": "Handed back; pushed 29 Dec 06:47:39Z"
  },
  {
   "ref": "P11",
   "change": "No save; engine 3-14 Jan -£83 (OBA -20%), now £1,699 at -10%; 30-31 Jan still min 3; next 30 16.7%, pace -59.5%; 28 Dec push NOT CHECKED"
  },
  {
   "ref": "P12",
   "change": "Day 26; no PriceLabs action; 53 open nights £10,828 to 27 Feb; continuing 26.7%, pace -36.6%"
  },
  {
   "ref": "P13",
   "change": "No save; SB +5 pts on 15-20 Jan overnight; twins identical on 16 nights and on Airbnb cards 25-28 Jan; 3064856 12 Jan £157 -> £138; Monthly 25% on both; pace -24.5%"
  },
  {
   "ref": "P14",
   "change": "Smoobu £536 on every open night; pushed 28 Dec 06:59:09Z and 29 Dec 07:00:53Z (stale reading corrected); rec base 531 (not 524); 28 Dec and tonight unsold"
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
   "change": "No sale, no save; engine -£14 (16 Jan £303 -> £299); next 30 60.0% (on the Soft line); February rise withdrawn (hold -2%)"
  },
  {
   "ref": "Scott Ellis",
   "change": "No sale into 2-30 Jan; engine -£388 (OBA -20%); 3-24 Jan Airbnb card £83.24 below the cancelled stay; New Year Booking.com stay arrives today; next 30 13.3%"
  },
  {
   "ref": "Eagle Wharf 13",
   "change": "28 Dec lapsed unsold (£235, min 2); 29 Dec-3 Jan stay arrives today; 3 Jan still blocked; next 30 100%"
  },
  {
   "ref": "Eagle Wharf 19",
   "change": "30 Dec £338 min 1 (£65 over N1 P75); 52-night stay arrives 31 Dec; next 30 96.7%"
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
   "reason": "next 30 30.0% vs 18%; +14.9% vs 2-BR P50 £174; no Airbnb listing carries the price today; levers are DSOs and OBA"
  },
  {
   "ref": "P05",
   "base": "580 / 546",
   "recommendation": "Hold 580 and record it",
   "reason": "next 30 48.3% vs 36%; q +0.096; +3.2% vs 4-BR P50 £562"
  },
  {
   "ref": "P06",
   "base": "357 / 357",
   "recommendation": "Hold (numbers only)",
   "reason": "reopening unconfirmed; -14.6% vs P50 £418; 10 Jan on the floor"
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
   "reason": "16.7% vs 32%; -0.7% vs P50 £288; recommend fix-listing"
  },
  {
   "ref": "P12",
   "base": "299 / 290",
   "recommendation": "Hold; handback decision first",
   "reason": "+46.6% vs 2-BR P50 £204; continuing 26.7% vs 32%"
  },
  {
   "ref": "P13",
   "base": "270 / 254 and 258",
   "recommendation": "Keep 270 and record it (nineteenth day)",
   "reason": "16.7% vs 28%; +26.2% vs P50 £214; 21-24 Jan P0 at today's base"
  },
  {
   "ref": "P14",
   "base": "565 / min 536 / rec 531",
   "recommendation": "Numbers only",
   "reason": "0% vs 26%; 60 of 60 at the minimum (special setup); rec corrected from 524"
  },
  {
   "ref": "P20",
   "base": "330 (your 350) / 335",
   "recommendation": "Confirm 350 or record 330",
   "reason": "60.0% vs 27%; +32.5% vs P50 £249"
  },
  {
   "ref": "Scott Ellis",
   "base": "450 / 450",
   "recommendation": "Hold 450; record it",
   "reason": "+15.7% vs 3-BR P50 £389; next 30 13.3% vs 31%; all 24 open nights P25-P50; comps fix-listing"
  },
  {
   "ref": "Eagle Wharf 13",
   "base": "295 / 301",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs 1-BR P50 £174; next 30 100% (long stay); 0 reviews"
  },
  {
   "ref": "Eagle Wharf 19",
   "base": "295 / 307",
   "recommendation": "Hold 295; floor back to 165",
   "reason": "+69.5% vs P50 £174; next 30 96.7% (long stay)"
  }
 ]
}
```
